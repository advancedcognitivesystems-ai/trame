// The errors of a program checked by TypeScript 7, the compiler rewritten in Go, in a process of its own (B3, since
// g163): the engine's options and files given as the project's configuration, served in place of its tsconfig.json and
// written nowhere; the project opened, then what the compiler finds (the options, the globals, the syntax, the types),
// the errors alone, each with its first line of text and its place; a file it could not read, an error of the program.
// A process for each check, closed once it answered: what it read is read again at the next.

import { API, DiagnosticCategory } from "typescript7/sync"
import { serverFS } from "typescript7/fs"
import type { BodyOf } from "../../../trame/kernel"
import type { CheckedByTypeScriptSeven } from "../../platform"

const body: BodyOf<typeof CheckedByTypeScriptSeven> = ({ configuration, positions, file, paths }) => ({
  errors: (asked) => {
    const project = paths.join(asked.root, configuration.file)
    const configured = JSON.stringify({ [configuration.options]: asked.options, [configuration.files]: asked.files })
    const os: typeof serverFS.useOS = serverFS.useOS
    const api = new API({
      cwd: asked.root,
      fs: {
        directoryExists: os, getAccessibleEntries: os, realpath: os, stat: os, writeFile: os, removeFile: os,
        fileExists: (name) => (name === project ? true : os),
        readFile: (name) => (name === project ? configured : os),
      },
    })
    try {
      const program = api.createSnapshot({ openProjects: [project] }).getConfiguredProject(project)?.program
      if (!program) return []
      // A file the program could not read is an error of the program (not found); only those it read are asked of.
      const present = new Set<string>(program.getSourceFileNames())
      const read = asked.files.filter((name) => present.has(name))
      const found = [
        ...program.getProgramDiagnostics(), ...program.getGlobalDiagnostics(),
        ...program.getSyntacticDiagnostics(read), ...program.getSemanticDiagnostics(read),
      ]
      return found.filter((d) => d.category === DiagnosticCategory.Error).map((d) => {
        const [message] = d.text.split(file.endOfLine)
        return { message: String(message), file: d.fileName, line: d.startPosition && positions.lineNumber(d.startPosition.line) }
      })
    } finally {
      api.close()
    }
  },
})

export default body
