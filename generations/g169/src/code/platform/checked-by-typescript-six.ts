// The errors of a program checked by TypeScript 6, in the engine's process: the options in tsconfig's form converted
// as tsc converts them, the program the files make, then what the compiler finds before it would emit (the options,
// the syntax, the globals, the types), the errors alone, each with its first line of text and its place.

import type { BodyOf } from "../../../trame/kernel"
import type { CheckedByTypeScriptSix } from "../../platform"

const body: BodyOf<typeof CheckedByTypeScriptSix> = ({ ts, positions, file }) => ({
  errors: (asked) => {
    const read = ts.convertCompilerOptionsFromJson(asked.options, asked.root)
    const program = ts.createProgram([...asked.files], read.options)
    return ts.getPreEmitDiagnostics(program)
      .filter((d) => d.category === ts.DiagnosticCategory.Error)
      .map((d) => {
        const [message] = ts.flattenDiagnosticMessageText(d.messageText, file.endOfLine).split(file.endOfLine)
        const place = d.file && d.start !== undefined ? positions.lineNumber(d.file.getLineAndCharacterOfPosition(d.start).line) : undefined
        return { message: String(message), file: d.file?.fileName, line: place }
      })
  },
})

export default body
