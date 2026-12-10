/** Trame · Standards */

import { standard } from "../kinds/standard"

/**
 * TypeScript compiler API
 * What the API returns when asked where a node is: a line and a character, counted from zero.
 */
export const TypeScriptApi = standard({
  owner: "trame",
  source: "TypeScript, compiler API: ts.LineAndCharacter (getLineAndCharacterOfPosition)",
  url: "https://github.com/microsoft/TypeScript/wiki/Using-the-Compiler-API",
  constants: {
    firstLine: { value: 0, meaning: "The number the API gives to the first line" },
  },
})

/**
 * tree-sitter API
 * Where tree-sitter says a node is: a point, made of a row and a column counted from zero, and an offset in the text.
 */
export const TreeSitterApi = standard({
  owner: "trame",
  source: "tree-sitter, Using Parsers: Point (row, column), counted from zero; web-tree-sitter 0.27, Node.startPosition and startIndex",
  url: "https://tree-sitter.github.io/tree-sitter/using-parsers/",
  constants: {
    firstRow: { value: 0, meaning: "The row tree-sitter gives to the first line of a text" },
    firstColumn: { value: 0, meaning: "The column tree-sitter gives to the first character of a line" },
  },
})


/**
 * The inspector protocol
 * The methods Node.js's inspector answers, as the Chrome DevTools Protocol names them: the profiler's precise coverage
 * (each block of code counted as it runs), the debugger's text of a script, and never a pause.
 */
export const InspectorProtocol = standard({
  owner: "trame",
  source: "Chrome DevTools Protocol, domains Profiler (enable, startPreciseCoverage, takePreciseCoverage, stopPreciseCoverage) and Debugger (enable, disable, setSkipAllPauses, getScriptSource), which Node.js's inspector answers",
  url: "https://chromedevtools.github.io/devtools-protocol/v8/Profiler/",
  constants: {
    profilerEnable: { value: "Profiler.enable", meaning: "Enables the profiler" },
    startPreciseCoverage: { value: "Profiler.startPreciseCoverage", meaning: "Counts each block of code as it runs, with callCount and detailed" },
    takePreciseCoverage: { value: "Profiler.takePreciseCoverage", meaning: "Gives the counts of each script, and starts them again from none" },
    stopPreciseCoverage: { value: "Profiler.stopPreciseCoverage", meaning: "Counts nothing more: the code runs optimized again, and what it counted is dropped" },
    debuggerEnable: { value: "Debugger.enable", meaning: "Enables the debugger, which keeps the text of each script" },
    debuggerDisable: { value: "Debugger.disable", meaning: "Disables the debugger" },
    skipAllPauses: { value: "Debugger.setSkipAllPauses", meaning: "Never pauses, whatever the code says" },
    getScriptSource: { value: "Debugger.getScriptSource", meaning: "The text of a script, as it runs" },
  },
})

/**
 * Source maps
 * How a source map says where the code that runs was written: Source Map Revision 3, its mappings in Base64 VLQ (a
 * line of the code that runs after another, a segment after another, each value in digits of five bits).
 */
export const SourceMaps = standard({
  owner: "trame",
  source: "Source Map Revision 3 Proposal (2011), standardized as ECMA-426 (2024): the mappings, Base64 VLQ",
  url: "https://tc39.es/ecma426/",
  constants: {
    alphabet: { value: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", meaning: "The Base64 digits, each worth its position" },
    lines: { value: ";", meaning: "Separates the lines of the code that runs" },
    segments: { value: ",", meaning: "Separates the segments of a line" },
    digit: { value: 31, meaning: "The bits of a digit that hold value: five" },
    continuation: { value: 32, meaning: "The bit of a digit that says another follows" },
    shift: { value: 5, meaning: "How many bits each digit adds" },
    sign: { value: 1, meaning: "The lowest bit of a value: set, the value is negative; shifted away, what is left is its size" },
  },
})
