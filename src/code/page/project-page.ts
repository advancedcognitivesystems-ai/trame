// The page's program as a project assembles it (since g139): libs/documents' component, assembled from the project's
// graph for the first of its environments where it can be (the one where its build evaluates last: its scenarios'),
// written as trame assemble writes it, then bundled by esbuild as a delivery is, with the names of packages led as the
// engine leads them. Made once per project in a process. Where no environment assembles it, it says so.

import { EnvironmentField, KindName, type ProvidedBy } from "../../../trame/kernel"
import type { Bundler, FileWriting, Paths } from "../../architecture"
import type { PageBundle, PageProgram } from "../../page"
import type { CommandMessages } from "../../messages"
import type { Api as AssemblerApi } from "../commands/assembler"
import type { Api as AssemblyApi } from "../engine/assembly"
import type { Options, Ctx } from "../commands/preparation"

export interface Deps {
  program: ProvidedBy<typeof PageProgram>
  assembler: Pick<AssemblerApi, "prepared">
  assembly: Pick<AssemblyApi, "emitAssembly">
  bundler: Bundler
  /** What leads the bundler by the names of packages, as the engine leads Node.js (since g95). */
  led: import("esbuild").Plugin
  pageBundle: ProvidedBy<typeof PageBundle>
  paths: Paths
  messages: ProvidedBy<typeof CommandMessages>
}

const body = (deps: Deps) => {
  const { program, pageBundle, messages } = deps
  const made = new Map<string, Promise<string>>()

  async function make(o: Options, ctx: Ctx, writing: FileWriting): Promise<string> {
    const own = ctx.comp.all(KindName.environment).nodes().filter((e) => e.library === undefined)
    const evaluating = (e: (typeof own)[number]) => e.field(EnvironmentField.evaluates) === true
    const environments = [...own.filter((e) => !evaluating(e)), ...own.filter(evaluating)]
    for (const env of environments) {
      const { assembly } = await deps.assembler.prepared(o, ctx, program.component, env.ref)
      if (!assembly) continue
      const { files, errors } = deps.assembly.emitAssembly(assembly)
      if (errors.length) throw new Error(messages.pageUnassembled(program.component, errors))
      for (const f of files) {
        writing.mkdirSync(deps.paths.dirname(f.path), { recursive: true })
        writing.writeFileSync(f.path, f.content)
      }
      // The program itself, for the browser: its launcher is for Node.js (since g99).
      const [first] = files
      const entry = files.find((f) => !f.launches) ?? first
      const out = await deps.bundler.build({
        entryPoints: [entry.path], bundle: true, write: false, format: pageBundle.format, target: pageBundle.target, plugins: [deps.led],
        minify: true, legalComments: pageBundle.legalComments, charset: pageBundle.charset,
      })
      const [bundle] = out.outputFiles
      return bundle.text
    }
    throw new Error(messages.pageUnassembled(program.component, environments.map((e) => e.id)))
  }

  /** The page's program of the project the dispatch prepared, bundled once, its files written with what the command writes with. */
  const script = (o: Options, ctx: Ctx, writing: FileWriting): Promise<string> => {
    const known = made.get(o.root)
    if (known) return known
    const making = make(o, ctx, writing)
    made.set(o.root, making)
    return making
  }

  return { script }
}

export type Api = ReturnType<typeof body>
export default body
