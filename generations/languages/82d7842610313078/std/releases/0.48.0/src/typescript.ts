/** Standard library · TypeScript */

import { refines } from "#trame/kernel"
import { standard } from "#trame/kinds/standard"
import { syntax } from "#trame/kinds/syntax"
import { EcmaScriptReservedWords } from "./ecmascript"
import { TypeScript } from "./languages"
import { TextFile } from "./text"
import { Counts } from "./algebra"

// What is written in TypeScript (0.34.0, Trame's before): the syntax elements of a program, each one construct of
// ECMAScript or of TypeScript, its examples read back by the engine as the fragment they claim to be. Trame's assembly
// writes its programs with them, a page its scripts.

/**
 * The syntax of the programs written in TypeScript
 * ECMAScript's grammar, and the few constructs of TypeScript an assembled program uses (a type assertion, an object
 * type, a union). The marks that several constructs share are here, with the layout of the programs: a space between
 * tokens where it reads better, two spaces before an element on a line of its own.
 */
export const TypeScriptSyntax = standard({
  owner: "trame",
  source: "ECMA-262, ECMAScript 2024 (§ 12 lexical grammar, § 13 expressions, § 14 statements, § 16 modules); TypeScript 5.6 handbook (type assertions, object types, union types)",
  url: "https://tc39.es/ecma262/2024/",
  constants: {
    endOfLine: refines(TextFile, "endOfLine", "Ends each line of a program"),
    space: { value: " ", meaning: "Separates two tokens where the layout wants it (§ 12.2: U+0020)" },
    indent: { value: "  ", meaning: "Begins an element written on a line of its own: two spaces" },
    comma: { value: ",", meaning: "Separates the elements of a list: arguments, properties, elements of an array (§ 12.8)" },
    openParenthesis: { value: "(", meaning: "Opens arguments, a condition, a group (§ 12.8)" },
    closeParenthesis: { value: ")", meaning: "Closes what ( opened" },
    openBrace: { value: "{", meaning: "Opens an object, the names of an import, an object type (§ 12.8)" },
    closeBrace: { value: "}", meaning: "Closes what { opened" },
    equals: { value: "=", meaning: "Gives a value: the initializer of a declaration, an assignment (§ 12.8)" },
    colon: { value: ":", meaning: "Separates a property's name from its value or its type (§ 12.8)" },
    importKeyword: { value: "import", meaning: "Opens an import declaration (§ 16.2.2), or, called, imports a module when the code runs (§ 13.3.10)" },
    moduleUrl: { value: "import.meta.url", meaning: "The URL of the module itself (§ 13.3.12; the host gives import.meta its url)" },
    fromKeyword: { value: "from", meaning: "Introduces the module an import reads (§ 16.2.2)" },
    undefined: { value: "undefined", meaning: "The value of what is not there (§ 19.1.4), and its type" },
    stringType: { value: "string", meaning: "The type of texts (TypeScript)" },
    numberType: { value: "number", meaning: "The type of numbers (TypeScript)" },
    docComment: { value: "/**", meaning: "Opens a documentation comment: a multi-line comment whose first character is an asterisk (JSDoc)" },
    commentEnd: { value: "*/", meaning: "Closes a multi-line comment (§ 12.4)" },
  },
})

/** Read as an expression: in parentheses. */
const expression = { before: "(", after: ")" }
/** Read as a property: in an object, in parentheses. */
const inObject = { before: "({ ", after: " })" }
/** Read as a type: in a type alias. */
const asType = { before: "type T = ", after: "" }

/**
 * Comment
 * Two slashes, a space, then the text, to the end of the line.
 */
export const LineComment = syntax({
  owner: "trame",
  standard: TypeScriptSyntax,
  section: "12.4 Comments (SingleLineComment)",
  url: "https://tc39.es/ecma262/2024/#sec-comments",
  language: TypeScript,
  constants: {
    opener: { value: "//", meaning: "Opens a comment that runs to the end of the line" },
  },
  write: ({ standard: { space }, opener }) => (text: string) => opener + space + text,
  examples: [{ input: ["Frozen program."], output: "// Frozen program." }],
})

/**
 * Text
 * A text, between double quotes, escaped as JSON escapes it: since ECMAScript 2019, every JSON text is an ECMAScript
 * expression.
 */
export const StringLiteral = syntax({
  owner: "trame",
  standard: TypeScriptSyntax,
  section: "12.9.4 String literals; 25.5.2 JSON.stringify",
  url: "https://tc39.es/ecma262/2024/#sec-literals-string-literals",
  language: TypeScript,
  fragment: expression,
  constants: {},
  write: () => (text: string) => JSON.stringify(text),
  examples: [
    { input: ["Build"], output: "\"Build\"" },
    { input: ["\"Trame\" · Local ·"], output: "\"\\\"Trame\\\" · Local ·\"" },
  ],
})

/**
 * Property access
 * An object, a dot, then the name of the property.
 */
export const MemberAccess = syntax({
  owner: "trame",
  standard: TypeScriptSyntax,
  section: "13.3.2 Property accessors",
  url: "https://tc39.es/ecma262/2024/#sec-property-accessors",
  language: TypeScript,
  fragment: expression,
  constants: {
    dot: { value: ".", meaning: "Separates an object from the name of its property" },
  },
  write: ({ dot }) => (object: string, property: string) => object + dot + property,
  examples: [{ input: ["frozen", "value"], output: "frozen.value" }],
})

/**
 * Optional property access
 * An object that may be absent, a question mark and a dot, then the name of the property: nothing when the object is
 * not there.
 */
export const OptionalAccess = syntax({
  owner: "trame",
  standard: TypeScriptSyntax,
  section: "13.3.9 Optional chains",
  url: "https://tc39.es/ecma262/2024/#sec-optional-chains",
  language: TypeScript,
  fragment: expression,
  constants: {
    mark: { value: "?.", meaning: "Reads a property only if the object is there" },
  },
  write: ({ mark }) => (object: string, property: string) => object + mark + property,
  examples: [{ input: ["started", "code"], output: "started?.code" }],
})

/**
 * Call
 * What is called, then its arguments in parentheses, separated by commas.
 */
export const Call = syntax({
  owner: "trame",
  standard: TypeScriptSyntax,
  section: "13.3.6 Function calls",
  url: "https://tc39.es/ecma262/2024/#sec-function-calls",
  language: TypeScript,
  fragment: expression,
  constants: {},
  write: ({ standard: { openParenthesis, closeParenthesis, comma, space } }) => (callee: string, args: readonly string[]) =>
    callee + openParenthesis + args.join(comma + space) + closeParenthesis,
  examples: [
    { input: ["frozen.data", ["Rule", "\"m.Rule\"", "{}"]], output: "frozen.data(Rule, \"m.Rule\", {})" },
    { input: ["f", []], output: "f()" },
  ],
})

/**
 * Waiting
 * The keyword await, a space, then the promise waited for.
 */
export const Await = syntax({
  owner: "trame",
  standard: TypeScriptSyntax,
  section: "15.8 Async function definitions (AwaitExpression)",
  url: "https://tc39.es/ecma262/2024/#sec-async-function-definitions",
  language: TypeScript,
  fragment: { before: "async () => ", after: "" },
  constants: {
    keyword: { value: "await", meaning: "Waits for a promise, and gives its value" },
  },
  write: ({ standard: { space }, keyword }) => (expression: string) => keyword + space + expression,
  examples: [{ input: ["body_counts({})"], output: "await body_counts({})" }],
})

/**
 * Group
 * An expression in parentheses: what follows applies to all of it.
 */
export const Parenthesized = syntax({
  owner: "trame",
  standard: TypeScriptSyntax,
  section: "13.2.9 The grouping operator",
  url: "https://tc39.es/ecma262/2024/#sec-grouping-operator",
  language: TypeScript,
  fragment: expression,
  constants: {},
  write: ({ standard: { openParenthesis, closeParenthesis } }) => (expression: string) => openParenthesis + expression + closeParenthesis,
  examples: [{ input: ["a ?? b"], output: "(a ?? b)" }],
})

/**
 * Property
 * A name, a colon, a space, then the value; only the name when the value is a variable of that name. A name that is
 * not an identifier is written as a text.
 */
export const Property = syntax({
  owner: "trame",
  standard: TypeScriptSyntax,
  section: "13.2.5 Object initializer (PropertyDefinition)",
  url: "https://tc39.es/ecma262/2024/#sec-object-initializer",
  language: TypeScript,
  fragment: inObject,
  constants: {
    identifier: { value: "^[\\p{ID_Start}_$][\\p{ID_Continue}$\\u200C\\u200D]*$", meaning: "An IdentifierName (§ 12.7): a name that needs no quotes" },
    unicode: { value: "u", meaning: "The flag that lets the pattern read Unicode properties" },
  },
  deps: { text: StringLiteral },
  write: ({ standard: { colon, space }, identifier, unicode, text }) => {
    const name = new RegExp(identifier, unicode)
    return (key: string, value: string) => (key === value && name.test(key) ? key : (name.test(key) ? key : text(key)) + colon + space + value)
  },
  examples: [
    { input: ["layout", "layout"], output: "layout" },
    { input: ["terminal", "nodeTerminal"], output: "terminal: nodeTerminal" },
    { input: ["content-type", "\"text/html\""], output: "\"content-type\": \"text/html\"" },
  ],
})

/**
 * Object
 * Its properties between braces, separated by commas, a space inside each brace; two braces for no property.
 */
export const ObjectLiteral = syntax({
  owner: "trame",
  standard: TypeScriptSyntax,
  section: "13.2.5 Object initializer",
  url: "https://tc39.es/ecma262/2024/#sec-object-initializer",
  language: TypeScript,
  fragment: expression,
  constants: {},
  deps: { counts: Counts },
  write: ({ standard: { openBrace, closeBrace, comma, space }, counts }) => (properties: readonly string[]) =>
    counts.any(properties) ? openBrace + space + properties.join(comma + space) + space + closeBrace : openBrace + closeBrace,
  examples: [
    { input: [["exposure: nodeCommandLine"]], output: "{ exposure: nodeCommandLine }" },
    { input: [["a", "b: c"]], output: "{ a, b: c }" },
    { input: [[]], output: "{}" },
  ],
})

/**
 * List on one line
 * Its elements between brackets, separated by commas: a short list, a property's value.
 */
export const InlineArray = syntax({
  owner: "trame",
  standard: TypeScriptSyntax,
  section: "13.2.4 Array initializer",
  url: "https://tc39.es/ecma262/2024/#sec-array-initializer",
  language: TypeScript,
  fragment: expression,
  constants: {
    open: { value: "[", meaning: "Opens the list" },
    close: { value: "]", meaning: "Closes the list" },
  },
  write: ({ standard: { comma, space }, open, close }) => (elements: readonly string[]) => open + elements.join(comma + space) + close,
  examples: [
    { input: [["Foundations", "Answers"]], output: "[Foundations, Answers]" },
    { input: [[]], output: "[]" },
  ],
})

/**
 * List on several lines
 * An opening bracket, then each element on a line of its own, indented and followed by a comma, then the closing
 * bracket on a line of its own.
 */
export const ArrayLiteral = syntax({
  owner: "trame",
  standard: TypeScriptSyntax,
  section: "13.2.4 Array initializer",
  url: "https://tc39.es/ecma262/2024/#sec-array-initializer",
  language: TypeScript,
  fragment: expression,
  constants: {
    open: { value: "[", meaning: "Opens the list" },
    close: { value: "]", meaning: "Closes the list" },
  },
  write: ({ standard: { endOfLine, indent, comma }, open, close }) => (elements: readonly string[]) =>
    [open, ...elements.map((e) => indent + e + comma), close].join(endOfLine),
  examples: [
    { input: [["a", "b"]], output: "[\n  a,\n  b,\n]" },
    { input: [[]], output: "[\n]" },
  ],
})

/**
 * Object on several lines
 * An opening brace, then each property on a line of its own, indented and followed by a comma, then the closing brace
 * on a line of its own.
 */
export const ObjectBlock = syntax({
  owner: "trame",
  standard: TypeScriptSyntax,
  section: "13.2.5 Object initializer",
  url: "https://tc39.es/ecma262/2024/#sec-object-initializer",
  language: TypeScript,
  fragment: expression,
  constants: {},
  write: ({ standard: { endOfLine, indent, comma, openBrace, closeBrace } }) => (properties: readonly string[]) =>
    [openBrace, ...properties.map((p) => indent + p + comma), closeBrace].join(endOfLine),
  examples: [
    { input: [["owner: \"trame\"", "version: \"g38\""]], output: "{\n  owner: \"trame\",\n  version: \"g38\",\n}" },
    { input: [[]], output: "{\n}" },
  ],
})

/**
 * Export
 * The keyword export, then a declaration: what the module gives to those who import it.
 */
export const ExportDeclaration = syntax({
  owner: "trame",
  standard: TypeScriptSyntax,
  section: "16.2.3 Exports",
  url: "https://tc39.es/ecma262/2024/#sec-exports",
  language: TypeScript,
  constants: {
    keyword: { value: "export", meaning: "Makes a declaration part of what the module gives" },
  },
  write: ({ standard: { space }, keyword }) => (declaration: string) => keyword + space + declaration,
  examples: [{ input: ["const G38 = 1"], output: "export const G38 = 1" }],
})

/**
 * Documentation comment
 * The opening of a documentation comment on its line, then each line of the text after a space, an asterisk and a
 * space, then the end of the comment after a space: the comment Trame reads a node's title and description from.
 */
export const DocBlock = syntax({
  owner: "trame",
  standard: TypeScriptSyntax,
  section: "12.4 Comments (MultiLineComment), as JSDoc writes them",
  url: "https://tc39.es/ecma262/2024/#sec-comments",
  language: TypeScript,
  constants: {
    star: { value: "*", meaning: "Begins each line inside a documentation comment" },
  },
  write: ({ standard: { endOfLine, space, docComment, commentEnd }, star }) => (lines: readonly string[]) =>
    [docComment, ...lines.map((l) => space + star + space + l), space + commentEnd].join(endOfLine),
  examples: [{ input: [["Generation 38"]], output: "/**\n * Generation 38\n */" }],
})

/**
 * Title of a module
 * A documentation comment on one line, at the very start of a module of the graph: the title its documents take.
 */
export const ModuleTitle = syntax({
  owner: "trame",
  standard: TypeScriptSyntax,
  section: "12.4 Comments (MultiLineComment), as JSDoc writes them",
  url: "https://tc39.es/ecma262/2024/#sec-comments",
  language: TypeScript,
  constants: {},
  write: ({ standard: { space, docComment, commentEnd } }) => (title: string) => docComment + space + title + space + commentEnd,
  examples: [{ input: ["Trame · Releases"], output: "/** Trame · Releases */" }],
})

/**
 * Constant
 * The keyword const, the name, an equals sign, then the value.
 */
export const ConstDeclaration = syntax({
  owner: "trame",
  standard: TypeScriptSyntax,
  section: "14.3.1 Let and const declarations",
  url: "https://tc39.es/ecma262/2024/#sec-let-and-const-declarations",
  language: TypeScript,
  constants: {
    keyword: { value: "const", meaning: "Declares a name whose value does not change" },
  },
  write: ({ standard: { space, equals }, keyword }) => (name: string, value: string) => keyword + space + name + space + equals + space + value,
  examples: [{ input: ["severityOrder", "frozen.value(SeverityOrder)"], output: "const severityOrder = frozen.value(SeverityOrder)" }],
})

/**
 * Import of names
 * The keyword import, the names between braces, the keyword from, then the module as a text.
 */
export const NamedImport = syntax({
  owner: "trame",
  standard: TypeScriptSyntax,
  section: "16.2.2 Imports (NamedImports)",
  url: "https://tc39.es/ecma262/2024/#sec-imports",
  language: TypeScript,
  constants: {},
  deps: { text: StringLiteral },
  write: ({ standard: { importKeyword, fromKeyword, openBrace, closeBrace, comma, space }, text }) => (names: readonly string[], module: string) =>
    importKeyword + space + openBrace + space + names.join(comma + space) + space + closeBrace + space + fromKeyword + space + text(module),
  examples: [{ input: [["Positions", "References"], "../../src/engine.ts"], output: "import { Positions, References } from \"../../src/engine.ts\"" }],
})

/**
 * Default import
 * The keyword import, a name for what the module exports by default, the keyword from, then the module as a text.
 */
export const DefaultImport = syntax({
  owner: "trame",
  standard: TypeScriptSyntax,
  section: "16.2.2 Imports (ImportedDefaultBinding)",
  url: "https://tc39.es/ecma262/2024/#sec-imports",
  language: TypeScript,
  constants: {},
  deps: { text: StringLiteral },
  write: ({ standard: { importKeyword, fromKeyword, space }, text }) => (name: string, module: string) =>
    importKeyword + space + name + space + fromKeyword + space + text(module),
  examples: [{ input: ["body_counts", "../../std/src/code/algebra/counts.ts"], output: "import body_counts from \"../../std/src/code/algebra/counts.ts\"" }],
})

/**
 * Type assertion
 * An expression, the keyword as, then the type the program asserts it has.
 */
export const AsExpression = syntax({
  owner: "trame",
  standard: TypeScriptSyntax,
  section: "TypeScript: type assertions",
  url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-assertions",
  language: TypeScript,
  fragment: expression,
  constants: {
    keyword: { value: "as", meaning: "Asserts the type of what precedes it" },
  },
  write: ({ standard: { space }, keyword }) => (expression: string, type: string) => expression + space + keyword + space + type,
  examples: [{ input: ["(start())", "{ code?: number } | undefined"], output: "(start()) as { code?: number } | undefined" }],
})

/**
 * Optional property of a type
 * A name, a question mark, a colon, a space, then the type: the property may be missing.
 */
export const OptionalPropertySignature = syntax({
  owner: "trame",
  standard: TypeScriptSyntax,
  section: "TypeScript: optional properties",
  url: "https://www.typescriptlang.org/docs/handbook/2/objects.html#optional-properties",
  language: TypeScript,
  fragment: { before: "type T = { ", after: " }" },
  constants: {
    question: { value: "?", meaning: "Marks a property that may be missing" },
  },
  write: ({ standard: { colon, space }, question }) => (name: string, type: string) => name + question + colon + space + type,
  examples: [{ input: ["code", "number"], output: "code?: number" }],
})

/**
 * Object type
 * Its properties between braces, separated by semicolons, a space inside each brace.
 */
export const ObjectType = syntax({
  owner: "trame",
  standard: TypeScriptSyntax,
  section: "TypeScript: object types",
  url: "https://www.typescriptlang.org/docs/handbook/2/objects.html",
  language: TypeScript,
  fragment: asType,
  constants: {
    separator: { value: ";", meaning: "Separates the properties of an object type" },
  },
  write: ({ standard: { openBrace, closeBrace, space }, separator }) => (properties: readonly string[]) =>
    openBrace + space + properties.join(separator + space) + space + closeBrace,
  examples: [{ input: [["address?: string", "code?: number"]], output: "{ address?: string; code?: number }" }],
})

/**
 * Union type
 * Its types, separated by a vertical bar between spaces: a value of any of them.
 */
export const UnionType = syntax({
  owner: "trame",
  standard: TypeScriptSyntax,
  section: "TypeScript: union types",
  url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types",
  language: TypeScript,
  fragment: asType,
  constants: {
    bar: { value: "|", meaning: "Separates the types of a union" },
  },
  write: ({ standard: { space }, bar }) => (types: readonly string[]) => types.join(space + bar + space),
  examples: [{ input: [["{ code?: number }", "undefined"]], output: "{ code?: number } | undefined" }],
})

/**
 * Condition
 * The keyword if, the condition in parentheses, then the statement it guards.
 */
export const IfStatement = syntax({
  owner: "trame",
  standard: TypeScriptSyntax,
  section: "14.6 The if statement",
  url: "https://tc39.es/ecma262/2024/#sec-if-statement",
  language: TypeScript,
  constants: {
    keyword: { value: "if", meaning: "Runs a statement only when its condition holds" },
  },
  write: ({ standard: { space, openParenthesis, closeParenthesis }, keyword }) => (condition: string, statement: string) =>
    keyword + space + openParenthesis + condition + closeParenthesis + space + statement,
  examples: [{ input: ["started?.address", "console.log(started.address)"], output: "if (started?.address) console.log(started.address)" }],
})

/**
 * Strict inequality
 * Two values, and between them the operator that holds when they differ, without conversion.
 */
export const StrictInequality = syntax({
  owner: "trame",
  standard: TypeScriptSyntax,
  section: "13.11 Equality operators",
  url: "https://tc39.es/ecma262/2024/#sec-equality-operators",
  language: TypeScript,
  fragment: expression,
  constants: {
    operator: { value: "!==", meaning: "Holds when the two values differ, without converting them" },
  },
  write: ({ standard: { space }, operator }) => (left: string, right: string) => left + space + operator + space + right,
  examples: [{ input: ["started?.code", "undefined"], output: "started?.code !== undefined" }],
})

/**
 * Assignment
 * A place, an equals sign, then the value it receives.
 */
export const Assignment = syntax({
  owner: "trame",
  standard: TypeScriptSyntax,
  section: "13.15 Assignment operators",
  url: "https://tc39.es/ecma262/2024/#sec-assignment-operators",
  language: TypeScript,
  constants: {},
  write: ({ standard: { space, equals } }) => (place: string, value: string) => place + space + equals + space + value,
  examples: [{ input: ["process.exitCode", "started.code"], output: "process.exitCode = started.code" }],
})

/**
 * Async function of a block
 * The keyword async, no parameter, an arrow, then a block: each statement on a line of its own, indented, and last the
 * keyword return with the value it gives.
 */
export const AsyncBlockFunction = syntax({
  owner: "trame",
  standard: TypeScriptSyntax,
  section: "15.9 Async arrow function definitions",
  url: "https://tc39.es/ecma262/2024/#sec-async-arrow-function-definitions",
  language: TypeScript,
  fragment: expression,
  constants: {
    asyncKeyword: { value: "async", meaning: "Makes a function that gives a promise, in which await may wait" },
    arrow: { value: "=>", meaning: "Separates the parameters of an arrow function from its body" },
    returnKeyword: { value: "return", meaning: "Ends the function with the value it gives (§ 14.10)" },
  },
  write: ({ standard: { endOfLine, indent, space, openParenthesis, closeParenthesis, openBrace, closeBrace }, asyncKeyword, arrow, returnKeyword }) =>
    (statements: readonly string[], result: string) => [
      asyncKeyword + space + openParenthesis + closeParenthesis + space + arrow + space + openBrace,
      ...statements.map((s) => indent + s),
      indent + returnKeyword + space + result,
      closeBrace,
    ].join(endOfLine),
  examples: [{ input: [["const a = await f({})"], "{ a }"], output: "async () => {\n  const a = await f({})\n  return { a }\n}" }],
})
