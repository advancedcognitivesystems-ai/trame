/** Standard library · Languages */

// The languages the engine reads for every project (since 0.29.0, g128): their grammars, the queries that say what the
// engine sees in their code, and examples of what its reader must find, played at every compilation. Reading is a
// primitive of the engine, as compiling is (ADR "The engine is a provider"): a language here is read through the port
// LanguageReading, which the engine realizes; a syntax element of any library may then name it, and what it writes is
// read back by the engine. HTML and CSS came from Trame's graph, whose documents and page write them, and TypeScript
// (0.34.0), the language of every graph and of the programs assembled from it, whose syntax is the module typescript;
// the grammars are the engine's packages, whose versions the engine's graph names (one source: a language here names
// only the module).

import { language } from "#trame/kinds/language"
import { standard } from "#trame/kinds/standard"
import { vocabulary } from "#trame/kinds/vocabulary"
import { Html, Css } from "./html"
import { LanguageReading } from "./engine"
import { EcmaScript } from "./ecmascript"
import { CitedNotCopied } from "./product"

/**
 * tree-sitter queries
 * The language the queries of a language node are written in: patterns of S-expressions, captures named with @, and
 * predicates that filter the captures by their text. web-tree-sitter evaluates the predicates below itself; any other
 * one would be kept aside, and its pattern would catch too much: tree-sitter says which, when it parses the query. A code
 * block names the queries "scheme", the S-expressions they are written in: no package yet gives their own grammar, which
 * would let Trame read them as a language.
 */
export const TreeSitterQueries = standard({
  owner: "trame",
  source: "tree-sitter, Query Syntax: Predicates and Directives; the predicates evaluated by web-tree-sitter 0.27 (Query.matches, Query.captures)",
  url: "https://tree-sitter.github.io/tree-sitter/using-parsers/queries/3-predicates-and-directives.html",
  tag: "scheme",
  constants: {
    eq: { value: "#eq?", meaning: "The capture's text equals a string, or another capture's text" },
    notEq: { value: "#not-eq?", meaning: "The capture's text differs from a string, or from another capture's text" },
    anyEq: { value: "#any-eq?", meaning: "One of the quantified capture's nodes equals the string" },
    anyNotEq: { value: "#any-not-eq?", meaning: "One of the quantified capture's nodes differs from the string" },
    match: { value: "#match?", meaning: "The capture's text matches a regular expression" },
    notMatch: { value: "#not-match?", meaning: "The capture's text does not match a regular expression" },
    anyMatch: { value: "#any-match?", meaning: "One of the quantified capture's nodes matches the regular expression" },
    anyNotMatch: { value: "#any-not-match?", meaning: "One of the quantified capture's nodes does not match the regular expression" },
    anyOf: { value: "#any-of?", meaning: "The capture's text is one of the strings that follow" },
    notAnyOf: { value: "#not-any-of?", meaning: "The capture's text is none of the strings that follow" },
    is: { value: "#is?", meaning: "Asserts a property of the match (kept aside for the reader)" },
    isNot: { value: "#is-not?", meaning: "Refutes a property of the match (kept aside for the reader)" },
    set: { value: "#set!", meaning: "Sets a property on the match: a directive, not a filter" },
  },
})

/**
 * HTML markup
 * HTML as Trame reads it, with tree-sitter's HTML grammar: the values written in markup are the values of its
 * attributes and the texts of its elements, character references decoded. A class, an identifier, and the attributes
 * that refer to an identifier name something that the style sheets and the scripts share with the markup: they are
 * names. What a style or a script element holds is read in its own language. Named "html" in the graph.
 */
export const HtmlMarkup = language({
  owner: "trame",
  tag: "html",
  standard: Html,
  queryLanguage: TreeSitterQueries,
  reader: LanguageReading,
  // How its driver answers each check every body owes (P4): what the reader catches; the rest it leaves unanswered.
  answers: { grammar: "query", literals: "query", "read-back": "query" },
  grammar: { module: "tree-sitter-html/tree-sitter-html.wasm" },
  extensions: [".html"],
  queries: {
    values: {
      value: String.raw`
(quoted_attribute_value) @literal.text
(attribute (attribute_value) @literal.text)
(text) @literal.text
(entity) @literal.text`,
      meaning: "The values written in markup: the value of an attribute, quoted or not; a text; a character reference on its own, between two texts",
    },
    parts: {
      value: String.raw`
(attribute_value) @literal.part
(text) @literal.part
(entity) @literal.escape`,
      meaning: "What a value is made of: an attribute's value as written (its character references included: the grammar does not catch them apart there), a text, a character reference",
    },
    names: {
      value: String.raw`
((attribute (attribute_name) @_name) @name (#any-of? @_name "class" "id" "for" "aria-labelledby" "aria-describedby" "aria-controls"))`,
      meaning: "What is written like a value but names something: a class, an identifier, an attribute that refers to an identifier",
    },
    roles: {
      value: String.raw`
(attribute (quoted_attribute_value) @role.attribute)
(attribute (attribute_value) @role.attribute)
(element (text) @role.content)
(element (entity) @role.content)`,
      meaning: "The places that give a literal its role (the engine's roles of a literal): the value of an attribute, the content of an element",
    },
  },
  escapes: {
    mark: "&",
    single: { "amp;": "&", "lt;": "<", "gt;": ">", "quot;": "\"", "apos;": "'", "nbsp;": " " },
    numeric: [{ prefix: "#x", radix: 16, close: ";" }, { prefix: "#X", radix: 16, close: ";" }, { prefix: "#", radix: 10, close: ";" }],
    keepUnknown: true,
  },
  examples: [
    { code: "<a id=\"Goal\" href=\"#Goal\">Goal</a>", literals: ["\"#Goal\"", "Goal"], values: ["#Goal", "Goal"], roles: ["attribute value", "content of an element"] },
    { code: "<p title=\"a &amp; b &eacute;\">T &lt; U &#x2192; V</p>", literals: ["\"a &amp; b &eacute;\"", "T", "&lt;", "U", "&#x2192;", "V"], values: ["a & b &eacute;", "T", "<", "U", "→", "V"] },
    { code: "<button class=\"chip\" aria-pressed=\"true\" hidden>x</button>", literals: ["\"true\"", "x"], roles: ["attribute value", "content of an element"] },
    { code: "<!DOCTYPE html>\n<style>.a { margin: 0 }</style>\n<script>const x = 1</script>\n", literals: [] },
  ],
})

/**
 * CSS style sheets
 * CSS as Trame reads it, with tree-sitter's CSS grammar: the values written in a style sheet are its numbers, with
 * their units, its colours and its texts. A property, a class, a keyword (flex, none), a variable are names, and so is
 * the value an attribute selector matches, which the markup shares with the sheet as it shares a class. A url() and an
 * @import reach outside the sheet. What a sheet receives are the variables it uses, and it may declare its own. Named
 * "css" in the graph.
 */
export const CssStyleSheets = language({
  owner: "trame",
  tag: "css",
  standard: Css,
  queryLanguage: TreeSitterQueries,
  reader: LanguageReading,
  // How its driver answers each check every body owes (P4): what the reader catches (an @import reaches outside, as a
  // url() does); the rest it leaves unanswered.
  answers: { grammar: "query", literals: "query", platform: "query", "read-back": "query" },
  grammar: { module: "tree-sitter-css/tree-sitter-css.wasm" },
  extensions: [".css"],
  queries: {
    values: {
      value: String.raw`
(integer_value) @literal.number
(float_value) @literal.number
(color_value) @literal.text
(string_value) @literal.text
((plain_value) @literal.text (#match? @literal.text "[0-9]") (#not-match? @literal.text "^--"))`,
      meaning: "The values written in a style sheet: a number with its unit, a colour, a text; a plain value that holds a digit, which is the rest of a number the grammar cut (12.5px/1.4 reads 12.5, then px/1.4), a variable aside",
    },
    parts: {
      value: String.raw`
(color_value) @literal.part
((plain_value) @literal.part (#match? @literal.part "[0-9]") (#not-match? @literal.part "^--"))
(string_value (string_content) @literal.part)
(string_value (escape_sequence) @literal.escape)`,
      meaning: "What a text is made of: a colour, a plain value as written, the content of a quoted text and its escape sequences",
    },
    names: {
      value: String.raw`
(attribute_selector (string_value) @name)`,
      meaning: "What is written like a value but names something: the value an attribute selector matches",
    },
    declarations: {
      value: String.raw`
((call_expression (function_name) @_function (arguments . (plain_value) @parameter)) (#eq? @_function "var"))
((declaration (property_name) @output) (#match? @output "^--"))`,
      meaning: "What a sheet receives and gives: each variable it uses (var(--x)), each variable it declares (--x: …)",
    },
    globals: {
      value: String.raw`
((call_expression (function_name) @global) (#eq? @global "url"))
(import_statement "@import" @global)`,
      meaning: "What reaches outside the sheet: a resource loaded by its address, another sheet imported",
    },
    roles: {
      value: String.raw`
(declaration (_) @role.property)
(call_expression (function_name) @callee (arguments (_) @role.argument))
(call_expression (arguments (binary_expression (_) @role.arithmetic)))
(feature_query (_) @role.condition)`,
      meaning: "The places that give a literal its role (the engine's roles of a literal): the value of a property, an argument of a function, an operand of a calculation, a condition of a media query",
    },
  },
  escapes: {
    mark: "\\",
    single: {},
    numeric: [{ prefix: "", radix: 16, most: 6, trailing: ["\r\n", " ", "\t", "\n", "\r", "\f"] }],
  },
  examples: [
    { code: ".a { margin: 0 -2px; color: #fff; }", literals: ["0", "-2px", "#fff"], values: [0, "-2px", "#fff"], roles: ["property value", "property value", "property value"] },
    { code: ".b[aria-pressed=\"true\"] { top: calc(env(x, 0px) + 20px); }", literals: ["0px", "20px"], roles: ["argument of env", "arithmetic"] },
    { code: ".c { font: 12.5px/1.4 var(--font, \"A \\\"B\\\" \\2014 C\"); width: var(--w); }", literals: ["12.5", "px/1.4", "\"A \\\"B\\\" \\2014 C\""], values: [12.5, "px/1.4", "A \"B\" —C"] },
    { code: "@import url(theme.css);\n@media (max-width: 920px) { .d { flex: none; } }\n", literals: ["920px"], roles: ["condition"], globals: ["@import", "url"] },
    { code: ".e { --gap: var(--space-md); margin: var(--gap) var(--edge, var(--gap)); }", literals: [], parameters: ["--space-md", "--gap", "--edge", "--gap"], outputs: ["--gap"] },
  ],
})

// TypeScript (0.34.0) ---------------------------------------------------------------------------------------------

/** A literal as a role capture catches it: a value written, a negative number. */
const bare = String.raw`(number) (string) (template_string) (regex) (unary_expression operator: "-")`
/** Where a literal gets its role: a literal itself, or in parentheses. */
const literal = String.raw`[${bare} (parenthesized_expression [${bare}])]`

/**
 * TypeScript's libraries of types
 * The declaration files TypeScript ships with its compiler: those of ECMAScript are named lib.es5.d.ts, lib.es2015.core.d.ts
 * and so on; the others declare what a host gives (lib.dom.d.ts, a browser's; lib.webworker.d.ts, a worker's). A global
 * declared only by ECMAScript's does nothing outside, but for a few members (Math.random, Date.now).
 */
export const TypeScriptLibraries = standard({
  owner: "trame",
  serves: [CitedNotCopied],
  source: "TypeScript, the lib option and the declaration files under src/lib of the compiler",
  url: "https://www.typescriptlang.org/tsconfig/#lib",
  constants: {
    ecmaScript: { value: "lib.es", meaning: "How the file of an ECMAScript library of types starts its name" },
    typeRoots: { value: "@types", meaning: "Where the packages of types are, under a directory of packages: the roots TypeScript looks in (typeRoots)" },
  },
})

/**
 * TypeScript's configuration of a project
 * The file in a project's directory that tells the compiler, and the editors that run it, what to read and how (std
 * 0.47.0): its options, the directories and files it reads.
 */
export const TypeScriptConfiguration = standard({
  owner: "trame",
  serves: [CitedNotCopied],
  source: "TypeScript, What is a tsconfig.json (compilerOptions, include, files)",
  url: "https://www.typescriptlang.org/docs/handbook/tsconfig-json.html",
  constants: {
    file: { value: "tsconfig.json", meaning: "Its name, in the project's directory" },
    options: { value: "compilerOptions", meaning: "The compiler's options" },
    include: { value: "include", meaning: "The directories and files it reads, from the project's directory" },
    files: { value: "files", meaning: "The files it reads, named one by one" },
  },
})

/**
 * Globals that reach outside
 * The globals through which a body would touch the world: the network, the process, the time, randomness, storage.
 * Only the kinds that may touch the platform (implementations) use them; the TypeScript queries watch each one.
 */
export const WorldGlobals = vocabulary({
  owner: "trame",
  words: {
    fetch: "The network (WHATWG Fetch)",
    process: "The running process: its arguments, its environment, its exit",
    require: "Loads a module that no import declares",
    globalThis: "The global object, and through it everything else",
    setTimeout: "The time: runs code later",
    setInterval: "The time: runs code again and again",
    setImmediate: "The event loop: runs code after the current turn",
    crypto: "Randomness, and the platform's cryptography",
    performance: "The time, measured by the platform",
    XMLHttpRequest: "The network, the older way",
    WebSocket: "The network, a connection kept open",
    localStorage: "The browser's storage",
    "Date.now": "The time: the current instant",
    "Math.random": "Randomness",
    "new Date()": "The time: a date made of the current instant",
  },
})

/**
 * TypeScript
 * The language of the graph, its kinds and its bodies, and of the programs assembled from them (JavaScript is read as
 * it, a script of a page included). Read with the tree-sitter grammar for TypeScript: literals, names, imports, roles,
 * the globals that reach outside, the default export, and the inline bodies of declarations.
 */
export const TypeScript = language({
  owner: "trame",
  tag: "typescript",
  standard: EcmaScript,
  queryLanguage: TreeSitterQueries,
  reader: LanguageReading,
  // How its driver answers each check every body owes (P4): what the reader catches, and what TypeScript's own
  // analysis tells (the types, the effects against the ports, code made of a text, what a body uses of its parameters,
  // what decides each branch: since std 0.45.0, with g155).
  answers: {
    grammar: "query", literals: "query", imports: "query", platform: "query", effects: "analysis", parameters: "analysis",
    gives: "query", types: "analysis", "text-as-code": "analysis", "read-back": "query", branches: "analysis",
  },
  globals: WorldGlobals,
  grammar: { module: "tree-sitter-typescript/tree-sitter-typescript.wasm" },
  extensions: [".ts"],
  queries: {
    values: {
      value: String.raw`
(unary_expression operator: "-" argument: (number)) @literal.number
(number) @literal.number
(string) @literal.text
(template_string) @literal.template
(regex) @literal.regex`,
      meaning: "The values written in the code: a negative number is the minus and its number",
    },
    parts: {
      value: String.raw`
(string (string_fragment) @literal.part)
(template_string (string_fragment) @literal.part)
(escape_sequence) @literal.escape
(template_substitution (_) @literal.substitution)`,
      meaning: "What a text is made of: its fragments, its escape sequences, what a template substitutes",
    },
    keys: {
      value: String.raw`
((pair key: (string) @literal.key) (#not-match? @literal.key "^[\"'][A-Za-z_$][A-Za-z0-9_$]*[\"']$"))`,
      meaning: "A key written as a text that is not an identifier (\"content-type\"): a value disguised as a name",
    },
    names: {
      value: String.raw`
(pair key: (string) @name)
(public_field_definition name: (string) @name)
(method_definition name: (string) @name)
(subscript_expression index: (string) @name)
(export_statement source: (string) @name)
((expression_statement (string) @name) (#eq? @name "\"use strict\""))
(literal_type) @name
(type_annotation) @name
(type_arguments) @name
(type_parameters) @name
(type_query) @name
(interface_declaration) @name
(type_alias_declaration) @name`,
      meaning: "What is written like a value but names something: a key, a property read by its name, a re-exported module, the directive, the types",
    },
    imports: {
      value: String.raw`
(import_statement source: (string) @import.type)
((import_statement (import_clause (identifier)) source: (string) @import.value) @_import (#not-match? @_import "^import\\s+type\\s"))
((import_statement (import_clause (namespace_import)) source: (string) @import.value) @_import (#not-match? @_import "^import\\s+type\\s"))
((import_statement (import_clause (named_imports (import_specifier) @_specifier)) source: (string) @import.value) @_import
  (#not-match? @_specifier "^type\\s") (#not-match? @_import "^import\\s+type\\s"))
((import_statement source: (string) @import.value) @_import (#match? @_import "^import\\s*[\"']"))
(call_expression function: (import) arguments: (arguments . (string) @import.value))
((call_expression function: (import) arguments: (arguments . (_) @import.computed)) (#not-match? @import.computed "^[\"']"))`,
      meaning: "The modules imported: for their types only, unless a default, a namespace, a name without type, a bare import or a load asks for the value",
    },
    locals: {
      value: String.raw`
(variable_declarator name: (identifier) @local.definition)
(required_parameter pattern: (identifier) @local.definition)
(optional_parameter pattern: (identifier) @local.definition)
(function_declaration name: (identifier) @local.definition)
(catch_clause parameter: (identifier) @local.definition)
(shorthand_property_identifier_pattern) @local.definition
(pair_pattern value: (identifier) @local.definition)
(array_pattern (identifier) @local.definition)
(assignment_pattern left: (identifier) @local.definition)
(import_clause (identifier) @local.definition)
(namespace_import (identifier) @local.definition)
(import_specifier name: (identifier) @local.definition)
(import_specifier alias: (identifier) @local.definition)`,
      meaning: "The names a body defines: variables, parameters, functions, what it imports. They hide a global of the same name",
    },
    globals: {
      value: String.raw`
((identifier) @global (#any-of? @global "fetch" "process" "require" "globalThis" "setTimeout" "setInterval" "setImmediate" "crypto" "performance" "XMLHttpRequest" "WebSocket" "localStorage"))
((shorthand_property_identifier) @global (#any-of? @global "fetch" "process" "require" "globalThis" "setTimeout" "setInterval" "setImmediate" "crypto" "performance" "XMLHttpRequest" "WebSocket" "localStorage"))
((member_expression object: (identifier) @global.name) @global (#any-of? @global "Date.now" "Math.random"))
((new_expression constructor: (identifier) @global.name) @global (#any-of? @global "new Date()"))`,
      meaning: "The globals that reach outside (WorldGlobals): an identifier, a member read, a date made of the current instant",
    },
    entry: {
      value: String.raw`(export_statement "default") @entry`,
      meaning: "What a body gives: its default export",
    },
    bodies: {
      value: String.raw`
(program (_) @declaration)
(pair key: (property_identifier) @body.name value: (_) @body)`,
      meaning: "Where an inline body is: the declarations of a module, and the properties of what they declare",
    },
    roles: {
      value: String.raw`
(subscript_expression index: ${literal} @role.index)
(binary_expression left: ${literal} @role.arithmetic operator: ["+" "-" "*" "/" "%" "**"])
(binary_expression operator: ["+" "-" "*" "/" "%" "**"] right: ${literal} @role.arithmetic)
(binary_expression left: [(string) (template_string)] @role.concatenation operator: ["+" "-" "*" "/" "%" "**"])
(binary_expression operator: ["+" "-" "*" "/" "%" "**"] right: [(string) (template_string)] @role.concatenation)
(augmented_assignment_expression operator: ["+=" "-="] right: ${literal} @role.arithmetic)
(augmented_assignment_expression operator: ["+=" "-="] right: [(string) (template_string)] @role.concatenation)
(binary_expression left: ${literal} @role.bitwise operator: ["&" "|" "^" "<<" ">>" ">>>"])
(binary_expression operator: ["&" "|" "^" "<<" ">>" ">>>"] right: ${literal} @role.bitwise)
(binary_expression left: ${literal} @role.comparison operator: ["===" "!==" "==" "!=" "<" "<=" ">" ">="])
(binary_expression operator: ["===" "!==" "==" "!=" "<" "<=" ">" ">="] right: ${literal} @role.comparison)
(binary_expression left: ${literal} @role.default operator: ["??" "||"])
(binary_expression operator: ["??" "||"] right: ${literal} @role.default)
(binary_expression left: ${literal} @role.condition operator: "&&")
(binary_expression operator: "&&" right: ${literal} @role.condition)
(assignment_expression right: ${literal} @role.assignment)
(ternary_expression condition: ${literal} @role.condition)
(ternary_expression consequence: ${literal} @role.branch)
(ternary_expression alternative: ${literal} @role.branch)
(call_expression arguments: (arguments ${literal} @role.argument))
(call_expression function: (identifier) @callee arguments: (arguments ${literal} @role.argument))
(call_expression function: (member_expression property: (_) @callee) arguments: (arguments ${literal} @role.argument))
(call_expression function: (await_expression (identifier) @callee) arguments: (arguments ${literal} @role.argument))
(call_expression function: (await_expression (member_expression property: (_) @callee)) arguments: (arguments ${literal} @role.argument))
(new_expression arguments: (arguments ${literal} @role.argument))
(new_expression constructor: (identifier) @callee arguments: (arguments ${literal} @role.argument))
(new_expression constructor: (member_expression property: (_) @callee) arguments: (arguments ${literal} @role.argument))
(variable_declarator value: ${literal} @role.initial)
(pair key: (string) @role.property)
(pair value: ${literal} @role.property)
(return_statement ${literal} @role.returned)
(arrow_function body: ${literal} @role.returned)
(array ${literal} @role.element)
(switch_case value: ${literal} @role.case)
(template_substitution ${literal} @role.template)
(required_parameter value: ${literal} @role.default)
(optional_parameter value: ${literal} @role.default)
(object_assignment_pattern right: ${literal} @role.default)
(assignment_pattern right: ${literal} @role.default)
(spread_element ${literal} @role.statement)
(expression_statement ${literal} @role.statement)`,
      meaning: "The places that give a literal its role (the engine names each role in its words), and the function an argument goes to (the grammar reads await f<T>(x) as a call of await f)",
    },
  },
  escapes: {
    mark: "\\",
    single: { n: "\n", t: "\t", r: "\r", b: "\b", f: "\f", v: "\v", "0": "\0", "\n": "", "\r\n": "", "\r": "", "\u2028": "", "\u2029": "" },
    numeric: [{ prefix: "u{", radix: 16, close: "}" }, { prefix: "u", radix: 16, digits: 4 }, { prefix: "x", radix: 16, digits: 2 }],
  },
  examples: [
    { code: "xs[0]", literals: ["0"], roles: ["index"], values: [0] },
    { code: `const o = { owner: "trame", "content-type": 1 }`, literals: [`"trame"`, `"content-type"`, "1"], roles: ["property value", "property value", "property value"] },
    { code: "const s = `${a} · ${b}` + \"\\u2192\"", literals: ["`${…} · ${…}`", `"\\u2192"`], values: ["… · …", "→"], roles: ["concatenation", "concatenation"] },
    { code: "const n = -1; f(x, 2); new Map([3]); o.m(4)", literals: ["-1", "2", "3", "4"], roles: ["initial value", "argument of f", "element of a list", "argument of m"] },
    { code: "const r = /ab+/g; const t = `${a} ${b}`; const u = `${`b${c}`}`", literals: ["/ab+/g", "`${…} ${…}`", "`${…}`", "`b${…}`"], roles: ["initial value", "initial value", "initial value", "in a template"] },
    { code: `type K = "a" | "b"; const x = y as "c"; z["key"] = 1; const f = (n: 2) => n`, literals: ["1"], roles: ["assignment"] },
    {
      code: `import type { T } from "./t"\nimport { readFileSync } from "node:fs"\nimport x, { type U } from "./x"\nimport { type V } from "./v"\nconst m = await import(name)`,
      literals: [], imports: [{ module: "./t", typeOnly: true }, { module: "node:fs", typeOnly: false }, { module: "./x", typeOnly: false }, { module: "./v", typeOnly: true }, { module: "name", typeOnly: false }],
    },
    { code: "function f(process: P) { return process.env }\nfetch(url); Date.now(); new Date(); new Date(t)", globals: ["fetch", "Date.now", "new Date()"] },
    { code: "export default body", literals: [], entry: true },
    // A gap of the grammar (tree-sitter-typescript 0.23.2, its latest version): a property named in, after a property whose
    // type is a name, without a separator, is not read; the literal of its type is then read as a value. With a separator,
    // or with a type that names no literal (Node<typeof KindName.component>), nothing is missed.
    { code: `interface E {\n  on: T\n  in: Node<"c">\n}`, literals: [`"c"`], errors: 2 },
    { code: `interface E {\n  on: T;\n  in: Node<"c">\n}`, literals: [] },
  ],
})

// YAML and Bash (P4, std 0.36.0): their standards came from ci, whose writers write them; what those writers write is read
// back in them.

/**
 * YAML
 * The marks of a YAML document in the block style: what ends a key, opens an entry of a sequence, opens a literal block,
 * opens a comment, ends a line.
 */
export const Yaml = standard({
  owner: "trame",
  serves: [CitedNotCopied],
  source: "YAML Ain't Markup Language, version 1.2.2 (2021): § 5.4 line breaks, § 6.6 comments, § 8.1.2 literal style, § 8.2.1 block sequences, § 8.2.2 block mappings",
  url: "https://yaml.org/spec/1.2.2/",
  constants: {
    colon: { value: ":", meaning: "Ends the key of an entry of a mapping (§ 8.2.2)" },
    space: { value: " ", meaning: "Separates a key's colon, a sequence's dash or a comment's mark from what follows" },
    dash: { value: "-", meaning: "Opens an entry of a block sequence (§ 8.2.1)" },
    literal: { value: "|", meaning: "Opens a literal block: the lines under it, deeper, are kept as they are (§ 8.1.2)" },
    comment: { value: "#", meaning: "Opens a comment, to the end of the line (§ 6.6)" },
    endOfLine: { value: "\n", meaning: "Ends a line: a line feed (§ 5.4)" },
  },
})

/**
 * Bash scripts
 * The marks of a script of Bash: the line that names its interpreter, the options that stop it at the first failure (an
 * unset variable, a failing command, a failing pipe), quoting, a subshell, the parameter that refuses to be missing,
 * the directory of the script.
 */
export const BashScripts = standard({
  owner: "trame",
  serves: [CitedNotCopied],
  source: "GNU Bash Reference Manual (5.2): § 3.1.2 Quoting, § 3.2.5 Compound Commands (subshell), § 3.5.3 Shell Parameter Expansion (${parameter:?word}), § 4.3.1 The Set Builtin; env(1) for the #! line",
  url: "https://www.gnu.org/software/bash/manual/bash.html",
  constants: {
    interpreter: { value: "#!/usr/bin/env bash", meaning: "The first line: the script is run by Bash, wherever it is installed" },
    strict: { value: "set -euo pipefail", meaning: "Stops at an unset variable, a command that fails, a pipe whose part fails" },
    comment: { value: "#", meaning: "Opens a comment, to the end of the line" },
    space: { value: " ", meaning: "Separates the words of a command" },
    quote: { value: "\"", meaning: "Around a word that must stay one word" },
    and: { value: "&&", meaning: "Runs the next command only when the one before succeeded" },
    open: { value: "(", meaning: "Opens a subshell: a change of directory in it stays in it" },
    close: { value: ")", meaning: "Closes the subshell" },
    cd: { value: "cd", meaning: "Changes the directory" },
    assign: { value: "=", meaning: "Gives a variable its value" },
    dollar: { value: "$", meaning: "Reads a variable" },
    required: { value: "${1:?", meaning: "Opens the expansion of the first argument that stops the script, saying the rest, when it is missing" },
    closeBrace: { value: "}", meaning: "Closes an expansion" },
    here: { value: "$(dirname \"$0\")", meaning: "The directory of the script, wherever it is run from" },
    separator: { value: "/", meaning: "Between the steps of a path" },
    endOfLine: { value: "\n", meaning: "Ends a line" },
  },
})

/**
 * YAML documents
 * YAML as Trame reads it, with tree-sitter's YAML grammar: the values written in a document are its scalars, quoted or
 * plain, its numbers and its literal blocks; a key of a mapping names something. What ci's writers write in it (the
 * workflows of GitHub Actions) is read back before it is written (P4, since std 0.36.0). Named "yaml" in the graph.
 */
export const YamlDocuments = language({
  owner: "trame",
  tag: "yaml",
  standard: Yaml,
  queryLanguage: TreeSitterQueries,
  reader: LanguageReading,
  // How its driver answers each check every body owes (P4): what the reader catches; a document makes no code of a text
  // and imports nothing, and nothing else is read of it yet: unanswered.
  answers: { grammar: "query", literals: "query", "read-back": "query" },
  grammar: { module: "@tree-sitter-grammars/tree-sitter-yaml/tree-sitter-yaml.wasm" },
  extensions: [".yml", ".yaml"],
  queries: {
    values: {
      value: String.raw`
(double_quote_scalar) @literal.text
(single_quote_scalar) @literal.text
(plain_scalar (string_scalar) @literal.text)
(integer_scalar) @literal.number
(float_scalar) @literal.number
(block_scalar) @literal.text`,
      meaning: "The values written in a document: a text, quoted or not, a number, a literal block",
    },
    parts: {
      value: String.raw`
(double_quote_scalar (escape_sequence) @literal.escape)`,
      meaning: "What a quoted text holds that is not written as it is: its escape sequences",
    },
    names: {
      value: String.raw`
(block_mapping_pair key: (flow_node (plain_scalar (string_scalar) @name)))
(flow_pair key: (flow_node (plain_scalar (string_scalar) @name)))`,
      meaning: "What is written like a value but names something: the key of an entry of a mapping",
    },
  },
  escapes: {
    mark: "\\",
    single: { "0": "\u0000", a: "\u0007", b: "\b", t: "\t", n: "\n", v: "\v", f: "\f", r: "\r", e: "\u001b", " ": " ", "\"": "\"", "/": "/", "\\": "\\", N: "\u0085", _: " ", L: " ", P: " " },
    numeric: [{ prefix: "x", radix: 16, digits: 2 }, { prefix: "u", radix: 16, digits: 4 }, { prefix: "U", radix: 16, digits: 8 }],
  },
  examples: [
    { code: "name: judgment\non:\n  pull_request:\n    branches: [main]\n", literals: ["judgment", "main"] },
    { code: "timeout: 30\nrun: |\n  npm ci\n", literals: ["30", "|\n  npm ci\n"] },
    { code: "text: 'single'\nother: \"a \\\"b\\\"\"\n", literals: ["'single'", "\"a \\\"b\\\"\""] },
  ],
})

/**
 * Bash
 * Bash as Trame reads it, with tree-sitter's Bash grammar: the values written in a script are its texts, quoted or not,
 * and its numbers; a text in double quotes is a template, what it expands read on its own; a variable is a name. eval
 * makes code of a text, which nobody can read. What ci's writers write in it (the scripts that run a shipment
 * elsewhere) is read back before it is written (P4, since std 0.36.0). Named "bash" in the graph.
 */
export const BashScriptsRead = language({
  owner: "trame",
  tag: "bash",
  standard: BashScripts,
  queryLanguage: TreeSitterQueries,
  reader: LanguageReading,
  // How its driver answers each check every body owes (P4): what the reader catches, eval among it; what a command it
  // runs reaches or does nobody reads yet: unanswered.
  answers: { grammar: "query", literals: "query", "text-as-code": "query", "read-back": "query" },
  grammar: { module: "tree-sitter-bash/tree-sitter-bash.wasm" },
  extensions: [".sh"],
  queries: {
    values: {
      value: String.raw`
(string) @literal.template
(raw_string) @literal.text
(number) @literal.number`,
      meaning: "The values written in a script: a text in double quotes (a template: what it expands is read on its own), a text in single quotes, a number",
    },
    parts: {
      value: String.raw`
(string (string_content) @literal.part)
(string (expansion) @literal.substitution)
(string (simple_expansion) @literal.substitution)
(string (command_substitution) @literal.substitution)`,
      meaning: "What a text in double quotes is made of: its fixed parts, what it expands",
    },
    names: {
      value: String.raw`
(variable_name) @name`,
      meaning: "What is written like a value but names something: a variable",
    },
    code: {
      value: String.raw`
((command name: (command_name (word) @code.text)) (#eq? @code.text "eval"))`,
      meaning: "Code made of a text: eval runs what a text says, which nobody can read",
    },
  },
  escapes: {
    mark: "\\",
    single: { "\"": "\"", "\\": "\\", "$": "$", "`": "`" },
    numeric: [],
    keepUnknown: true,
  },
  examples: [
    { code: "set -euo pipefail\nby=\"${1:?the name}\"\necho 'raw' 42\n", literals: ["\"…\"", "'raw'", "42"] },
    { code: "cd \"$(dirname \"$0\")/..\"\n", literals: ["\"…/..\"", "\"…\""] },
    { code: "eval \"$command\"\n", literals: ["\"…\""] },
  ],
})
