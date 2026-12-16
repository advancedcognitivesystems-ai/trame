/** Trame · Syntax */

import { code, OwnCode, type BodyCheck, type HoleCode, type LiteralKind, type ProvidedBy, type Severity } from "../trame/kernel"
import { standard } from "../kinds/standard"
import { decision } from "../kinds/decision"
import { catalog } from "../kinds/catalog"
import { fn } from "../kinds/function"
import { adr } from "../kinds/adr"
import { ExecutableSpecification, SingleSource } from "./product"
import { SyntaxTrees, FileReading, KeptResults, ReadingStore, Paths, Hashing, Local, Test } from "./architecture"
import { binding } from "../kinds/binding"
import { ReadByTheEngine } from "#std/engine"
import { Adapter } from "#std/patterns"
import { TreeSitterApi } from "./standards"
import { GnuPositions, TextFile } from "#std/text"
import { EcmaScript } from "#std/ecmascript"
import { Sha256 } from "#std/algorithms"
import { NodeEncodings, NodeModuleSpecifiers } from "#std/system"
import { PreludeApi, Layout } from "./conventions"
import { Counts, Sequences, Texts } from "#std/algebra"
import { Language, DriverMessages } from "./messages"
import type { Shortening } from "#std/code/algebra/texts"

// What is true of every language Trame reads. A language node (module languages) declares its grammar and its queries;
// the queries name what they catch with the captures below; the reader knows these names, and no node type of any
// grammar. Reading is generic: the language declares, the reader reads.

/** A literal found in a body, as the catalogue shows it. */
export interface LiteralRead {
  line: number
  /** As written, shortened; a template shows each substitution as an ellipsis. */
  value: string
  kind: LiteralKind
  category: string
  /** The line it appears on, trimmed and shortened. */
  context: string
  /** What it does, from its place in the code: index, comparison, argument of a call… */
  role: string
  /** The same role, without what names its place: an argument, whatever the function called. */
  family: string
  /** Its value: a number, or the text its parts and escape sequences make. */
  raw: string | number
}

/** A module a body imports. */
export interface ImportRead {
  module: string
  typeOnly: boolean
  /** Its path is computed: `module` is the expression, as written. */
  computed: boolean
  line: number
}

/** What may reach outside a body, and that nothing in the body defines. */
export interface GlobalRead {
  name: string
  line: number
}

/** A name a body declares: a parameter, an output. */
export interface NameRead {
  name: string
  line: number
  /** The type it declares, as written, when it is a parameter that declares one (since g144). */
  type?: string
}

/** What the reader finds in a body. */
export interface Reading {
  literals: LiteralRead[]
  imports: ImportRead[]
  globals: GlobalRead[]
  /** It gives something (an entry). */
  entry: boolean
  /** The parameters it declares itself (Terraform's variables). */
  parameters: NameRead[]
  /** What it gives back by name (Terraform's outputs). */
  outputs: NameRead[]
  /** What it asks a platform to make or read, by its type (Terraform's resources and data sources, since g144). */
  effects: NameRead[]
  /** Code made of a text (a shell's eval, since g144). */
  textAsCode: NameRead[]
  /** The places where the text does not follow the language's grammar. */
  errors: { line: number; column: number }[]
}

/** A body to read: a file, or an inline property of a declaration (the file of the declaration, its line, the field). */
export interface BodySource {
  key: string
  file: string
  inline?: { line: number; field: string }
}

/** What a check finds wrong in a body. */
export interface DriverIssue {
  severity: typeof Severity.error | typeof Severity.warning
  /** What is wrong, by its code (C4). */
  code: HoleCode
  what: string
}

/** What a driver knows of the node of the body it checks. */
export interface CheckContext {
  /** The kind of the node may touch the platform. */
  ambient: boolean
  /** The names of the dependencies declared for this body. */
  deps: string[]
  /** What the graph passes each of them, when it is a value (a module's variables, since g144). */
  passed?: Readonly<Record<string, unknown>>
  root: string
}

/** A pattern, as a regular expression's source and flags. */
export interface Pattern {
  source: string
  flags?: string
}

/** When a literal falls into a category: its kinds, patterns its text matches (all of them), a pattern of its line. */
export interface CategoryRule {
  kinds?: LiteralKind[]
  text?: Pattern[]
  near?: Pattern
}

/** The name of a category of literals. */
type Category = string

/** What is shown of a literal, each text cut at its own length. */
export interface LiteralShown {
  /** The literal, as written. */
  value: Shortening
  /** The line it appears on. */
  context: Shortening
}

/** The label of a role; the argument of a call names the function called, and is only an argument without it. */
type RoleLabel = (callee?: string) => string

/**
 * Captures
 * The names a language's queries give to what they catch, each with what the reader does with it: the contract between
 * a language node and the reader. A capture whose name is not here is ignored (tree-sitter's convention: those that
 * start with _ only serve a predicate).
 */
export const Captures = standard({
  owner: "trame",
  source: "Trame, the contract between the language nodes and the syntax reader; local.definition follows tree-sitter's locals convention",
  url: "https://tree-sitter.github.io/tree-sitter/4-code-navigation.html",
  constants: {
    literalText: { value: "literal.text", meaning: "A text written as a value. Its value is its parts, escape sequences decoded" },
    literalNumber: { value: "literal.number", meaning: "A number, its minus sign included: -1 is one literal" },
    literalRegex: { value: "literal.regex", meaning: "A regular expression" },
    literalTemplate: { value: "literal.template", meaning: "A text with substitutions; without any, it is a text. What it substitutes is read on its own" },
    literalKey: { value: "literal.key", meaning: "A key that is not an identifier: a value written where a name goes. No name capture removes it" },
    literalPart: { value: "literal.part", meaning: "A fixed part of a text or a template, as written" },
    literalEscape: { value: "literal.escape", meaning: "An escape sequence of a text or a template, decoded as the language's escapes say" },
    literalSubstitution: { value: "literal.substitution", meaning: "What a template substitutes: shown as an ellipsis, read as code" },
    name: { value: "name", meaning: "Written like a value but names something (an identifier key, a module, a type): no literal, import or global inside it counts" },
    importValue: { value: "import.value", meaning: "A module imported as a value. It wins over import.type for the same module" },
    importType: { value: "import.type", meaning: "A module imported: for its types only, unless import.value names it too" },
    importComputed: { value: "import.computed", meaning: "An import whose path is computed: no reading can tell what it loads" },
    localDefinition: { value: "local.definition", meaning: "A name the body defines (tree-sitter's locals convention). It hides a global of the same name" },
    global: { value: "global", meaning: "What may reach outside the body: an identifier, a member, a construction" },
    globalName: { value: "global.name", meaning: "In the match of a global, the name a local definition would hide (Date, in Date.now)" },
    entry: { value: "entry", meaning: "What the body gives: its default export" },
    declaration: { value: "declaration", meaning: "A declaration of a module: an inline body is looked for in the one on its line" },
    body: { value: "body", meaning: "In a declaration, the value of a property: the body, when the property is the body's field" },
    bodyName: { value: "body.name", meaning: "In the match of a body, the name of its property" },
    rolePrefix: { value: "role.", meaning: "Opens the name of a role capture: role.index catches the place of an index. What follows is a role of LiteralRoles" },
    callee: { value: "callee", meaning: "In the match of a role.argument, the name of the function called" },
    parameter: { value: "parameter", meaning: "A parameter the body declares itself (a Terraform variable): the graph must pass it, and only it" },
    parameterType: { value: "parameter.type", meaning: "In the match of a parameter, the type it declares: what the graph passes must have it (since g144)" },
    output: { value: "output", meaning: "What the body gives back by name (a Terraform output)" },
    effect: { value: "effect", meaning: "What the body asks a platform to make or read, by its type (a Terraform resource, a data source): what it may do is its language's table's (since g144)" },
    codeText: { value: "code.text", meaning: "Code made of a text (a shell's eval): refused wherever it is (since g144)" },
    branch: { value: "branch", meaning: "A branch of a body, its condition: what a query must catch for its language to answer the check of branches (since g155)" },
  },
})

/**
 * Roles of a literal
 * What a literal does, from its place in the code, and how the catalogue says it. A language catches each place with a
 * capture named role.<role>. The role of a literal is the smallest role capture that holds it; between two of the same
 * size, the first role here. A literal that no role capture holds is "other".
 */
export const LiteralRoles = catalog({
  owner: "trame",
  language: Language,
  messages: () => ({
    /** The position in a list or a text. */
    index: () => "index",
    /** A text joined to another with + (before arithmetic: a text added is joined). */
    concatenation: () => "concatenation",
    /** An operand of + - * / % **, or of += and -=. */
    arithmetic: () => "arithmetic",
    /** An operand of & | ^ << >> >>>. */
    bitwise: () => "bitwise arithmetic",
    /** An operand of a comparison: === !== == != < <= > >=. */
    comparison: () => "comparison",
    /** What ?? and || fall back on, a parameter's default value. */
    default: () => "default value",
    /** An operand of &&, the condition of a choice. */
    condition: () => "condition",
    /** The value assigned with =. */
    assignment: () => "assignment",
    /** One of the two branches of a choice (a ? b : c). */
    branch: () => "branch of a condition",
    /** An argument of a call, or of a construction (new). */
    argument: (callee?: string) => (callee === undefined ? "argument" : `argument of ${callee}`),
    /** The value a variable starts with. */
    initial: () => "initial value",
    /** The value of a property of an object. */
    property: () => "property value",
    /** What a function returns. */
    returned: () => "returned value",
    /** An element of a list. */
    element: () => "element of a list",
    /** A case of a switch. */
    case: () => "case of a switch",
    /** A substitution of a template. */
    template: () => "in a template",
    /** A statement on its own, or a spread element. */
    statement: () => "statement",
    /** The value of an attribute of a markup element. */
    attribute: () => "attribute value",
    /** The content of a markup element: its text. */
    content: () => "content of an element",
    /** Any other place. */
    other: () => "other",
  }) satisfies Record<string, RoleLabel>,
})

/**
 * Categories of literals
 * How the catalogue sorts the literals it lists: the first category whose rule a literal meets is its own. A hint to
 * sort the catalogue, not a truth about the value. A rule may name the kinds of literal it takes, patterns its text must
 * all match (a number's text is its value), and a pattern of the line it appears on.
 */
export const LiteralCategories = decision<Record<Category, CategoryRule>>({
  owner: "trame",
  value: {
    "regular expression": { kinds: ["regex"] },
    "HTTP status": { kinds: ["number"], text: [{ source: "^[1-5]\\d\\d$" }], near: { source: "writeHead|status|code", flags: "i" } },
    "number": { kinds: ["number"] },
    "colour": { text: [{ source: "#[0-9a-fA-F]{3,8}\\b|rgba?\\(" }] },
    "media type": { text: [{ source: "^[a-z]+\\/[a-z0-9.+-]+(;|$)", flags: "i" }] },
    "address": { text: [{ source: "^https?:\\/\\/" }] },
    "file": { text: [{ source: "\\.(json|md|ts|tf|lock|html|css|db)$|^\\.{0,2}\\/" }] },
    "markup": { text: [{ source: "<[a-z]+[\\s>]", flags: "i" }] },
    "separator": { text: [{ source: "^[\\s\\p{P}\\p{S}]*$", flags: "u" }] },
    "sentence": { text: [{ source: "\\p{L}[\\s\\p{L}'\\u2019,]*\\s+\\p{L}", flags: "u" }, { source: "[a-z\\u00e0-\\u00ff]", flags: "i" }] },
    "identifier": { text: [{ source: "^[\\p{L}\\d_.:-]+$", flags: "u" }] },
    "template": { kinds: ["template"] },
    "text": {},
  },
})

/**
 * How a literal is shown
 * The catalogue shows a literal as written, and the line it appears on, cut when they are too long.
 */
export const LiteralDisplay = decision<LiteralShown>({
  owner: "trame",
  value: {
    value: { longest: 70, kept: 67 },
    context: { longest: 110, kept: 107 },
  },
})

/**
 * Syntax reader
 * Reads a body with the grammar and the queries of its language: the literals, the imports, what may reach outside,
 * whether it gives something, and where it does not follow the grammar. It parses each file once in the process, again
 * only when its text changed; an inline body is read in the property of its declaration. It knows the captures, and
 * nothing of any grammar.
 */
export const SyntaxReader = fn({
  owner: "trame",
  serves: [ExecutableSpecification, SingleSource],
  deps: {
    trees: SyntaxTrees, captures: Captures, roles: LiteralRoles, categories: LiteralCategories, display: LiteralDisplay,
    treeSitter: TreeSitterApi, gnu: GnuPositions, ecma: EcmaScript, textFile: TextFile, encodings: NodeEncodings, reading: FileReading,
    kept: KeptResults, readings: ReadingStore, code: OwnCode, layout: Layout, paths: Paths, hashing: Hashing, sha256: Sha256, counts: Counts, sequences: Sequences, texts: Texts,
  },
  body: code.file<typeof import("./code/syntax/reader").default>("./code/syntax/reader.ts"),
})

/**
 * Checks of a body
 * What a body may touch, read on its reading, the same for every language: the prelude's public API only as a value
 * import; no other module of the project (a hidden dependency: declare it as a parameter); the platform (a package, a
 * built-in module, a computed load, a global that reaches outside) only for the kinds that may touch it. A file body
 * exports what it gives; a body follows the grammar of its language. A refused body is never run.
 */
export const BodyChecks = fn({
  owner: "trame",
  serves: [ExecutableSpecification],
  deps: { prelude: PreludeApi, specifiers: NodeModuleSpecifiers, gnu: GnuPositions, sequences: Sequences, messages: DriverMessages },
  body: code.file<typeof import("./code/syntax/checks").default>("./code/syntax/checks.ts"),
})

/**
 * What a check answered by a query reads
 * For each check every body owes (the prelude's BodyCheck), the captures a language's queries must hold for its driver
 * to answer it by a query: one of them at least (a check that needs none, the grammar, is answered by the grammar
 * alone). A language that says it answers a check by a query its queries cannot give is told so (P4, since g144).
 */
export const AnsweredByQueries = decision<Record<BodyCheck, (keyof ProvidedBy<typeof Captures>)[]>>({
  owner: "trame",
  value: {
    grammar: [],
    literals: ["literalText", "literalNumber"],
    imports: ["importValue", "importType", "importComputed"],
    platform: ["global", "effect"],
    effects: ["effect"],
    parameters: ["parameter"],
    gives: ["entry"],
    types: ["parameterType"],
    "text-as-code": ["codeText"],
    "read-back": ["literalText", "literalNumber"],
    branches: ["branch"],
  },
})

/**
 * What the engine's analyses answer
 * The languages the engine analyses beyond what their readers catch, by their tag, and the checks each analysis answers:
 * TypeScript's compiler gives the types, what a body reaches and may do against its ports, code made of a text, and
 * what a body uses of its parameters, what decides each branch (since g155). A language that says an analysis answers a
 * check that none here answers is told so (P4, since g144).
 */
export const AnalysesOfTheEngine = decision<Record<string, BodyCheck[]>>({
  owner: "trame",
  value: { typescript: ["effects", "parameters", "types", "text-as-code", "branches"] },
})

/**
 * Every language is read alike, with tree-sitter
 * A language is a node of the graph: its grammar, its queries, the escapes of its texts, examples of what must be found.
 * One reader reads every body with it, and knows the captures of the queries, not the node types of any grammar.
 */
export const ReadLanguagesAlike = adr({
  owner: "trame",
  context: "Trame reads bodies to check them and to find their literals, in every language a product's bodies are written in: TypeScript and Terraform today.",
  consequences: "The checks of a body are the same for every language; the queries of a language are checked against what tree-sitter evaluates, and its examples are played at every build; the port SyntaxTrees is the only place that touches tree-sitter, and no tree crosses it.",
  rejected: {
    "The TypeScript compiler API": "it reads one language, and each other one would need a reader of its own",
    "Regular expressions": "the old Terraform driver: blind to texts, comments and nesting",
  },
  serves: [ExecutableSpecification],
  appliedBy: [SyntaxReader, BodyChecks, SyntaxTrees],
})

/**
 * tree-sitter says what it keeps aside
 * The predicates of a query that tree-sitter does not evaluate are those tree-sitter itself keeps aside when it compiles
 * the query: no pattern of Trame's looks for them.
 */
export const PredicatesAsTreeSitterReadsThem = adr({
  owner: "trame",
  context: "The kind of a language looked for the predicates of its queries with a pattern of its own (a number sign, a name, a question or an exclamation mark): it said again what the grammar of queries says, a text inside a query could fool it, and it was a literal of the language.",
  consequences: "The port SyntaxTrees gives, for a query, the predicates tree-sitter keeps aside when it compiles it; the reader gives them by query; the kind of a language makes each one an error. The constants of TreeSitterQueries say which predicates tree-sitter evaluates; the standard names its highlighting, \"scheme\", until a package gives the grammar of queries, which would let Trame read them as a language.",
  rejected: {
    "A syntax element for a predicate": "it would say how a predicate is written, and still need a pattern to find one in a query",
    "A pattern among the standard's constants": "it would count as one more predicate tree-sitter evaluates",
    "The queries as a language now": "no maintained package gives their grammar in WebAssembly",
  },
  serves: [ExecutableSpecification],
  appliedBy: [SyntaxReader, SyntaxTrees],
})

/**
 * std's languages, read by the engine
 * Where Trame's build evaluates, the languages std declares for every project (HTML, CSS: their examples, and what
 * Trame's syntax elements write in them) are read by the engine that compiles Trame, through std's port (since g129):
 * the engine's reader, which its own languages name directly. On a machine, what the page writes is read back by the
 * engine that writes it (since g137), which runs while it does.
 */
export const StdLanguagesRead = binding({
  owner: "trame",
  chooses: [ReadByTheEngine],
  environments: [Local, Test],
  follows: [Adapter],
  serves: [ExecutableSpecification],
  context: "A language std declares names std's port as its reader: the engine that compiles answers it, here as in any project that imports std.",
})
