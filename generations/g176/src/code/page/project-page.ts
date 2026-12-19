// The page's program as a project assembles it (since g139): libs/documents' component, assembled from the project's
// graph for the first of its environments where it can be (the one where its build evaluates last: its scenarios'),
// then bundled by esbuild from the program as the assembly writes it, with the names of packages led as the engine
// leads them; nothing is written. Made once per project in a process. Where no environment assembles it, it says so.
// In the library that offers it (libs/documents), the component is named as its own graph names it (since g151).

import { EnvironmentField, KindName, type ProvidedBy } from "../../../trame/kernel"
import type { Bundler, Paths } from "../../architecture"
import type { PageBundle, PageProgram } from "../../page"
import type { CommandMessages } from "../../messages"
import type { Api as AssemblerApi } from "../commands/assembler"
import type { Api as AssemblyApi } from "../engine/assembly"
import type { Options, Ctx } from "../commands/preparation"
import type { NodeModuleSpecifiers } from "#std/system"
import type { ReferenceSyntax } from "#std/engine"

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
  specifiers: ProvidedBy<typeof NodeModuleSpecifiers>
  /** How a library's node is named in the graph that imports it: what the library's own graph leaves out. */
  references: ProvidedBy<typeof ReferenceSyntax>
}

const body = (deps: Deps) => {
  const { program, pageBundle, messages, specifiers } = deps
  const made = new Map<string, Promise<string>>()

  async function make(o: Options, ctx: Ctx): Promise<string> {
    const own = ctx.comp.all(KindName.environment).nodes().filter((e) => e.library === undefined)
    const evaluating = (e: (typeof own)[number]) => e.field(EnvironmentField.evaluates) === true
    const environments = [...own.filter((e) => !evaluating(e)), ...own.filter(evaluating)]
    // The component as this graph names it: the library that offers it names its own nodes without its name.
    const component = ctx.comp.node(program.component).first() !== undefined
      ? program.component
      : ctx.comp.all(KindName.component).nodes().find((c) => c.library === undefined && program.component.endsWith(deps.references.library + c.ref))?.ref ??
        program.component
    for (const env of environments) {
      const { assembly } = await deps.assembler.prepared(o, ctx, component, env.ref)
      if (!assembly) continue
      const { files, errors } = deps.assembly.emitAssembly(assembly)
      if (errors.length) throw new Error(messages.pageUnassembled(program.component, errors))
      // The program itself, for the browser: its launcher is for Node.js (since g99). Bundled from its text, where it
      // would be written.
      const [first] = files
      const entry = files.find((f) => !f.launches) ?? first
      // What the program imports by a relative path is found from where it would be written (a directory esbuild
      // cannot start from while it does not exist): through the directory of what it imports, which does.
      const dir = deps.paths.resolve(deps.paths.dirname(entry.path))
      const name = deps.paths.basename(entry.path)
      const fromTheProgram: import("esbuild").Plugin = {
        name: pageBundle.program.plugin,
        setup: (bundling) => {
          bundling.onResolve({ filter: new RegExp(pageBundle.program.relative) }, async (args) => {
            if (args.importer !== deps.paths.join(dir, name)) return undefined
            const target = deps.paths.resolve(args.resolveDir, args.path)
            const found = await bundling.resolve(specifiers.current + deps.paths.basename(target), { resolveDir: deps.paths.dirname(target), kind: args.kind })
            return found.errors.length ? undefined : { path: found.path }
          })
        },
      }
      const out = await deps.bundler.build({
        stdin: { contents: entry.content, resolveDir: dir, sourcefile: name, loader: pageBundle.loader },
        bundle: true, write: false, format: pageBundle.format, target: pageBundle.target, plugins: [fromTheProgram, deps.led],
        minify: true, legalComments: pageBundle.legalComments, charset: pageBundle.charset,
      })
      const [bundle] = out.outputFiles
      return bundle.text
    }
    throw new Error(messages.pageUnassembled(program.component, environments.map((e) => e.id)))
  }

  /** The page's program of the project the dispatch prepared, bundled once. */
  const script = (o: Options, ctx: Ctx): Promise<string> => {
    const known = made.get(o.root)
    if (known) return known
    const making = make(o, ctx)
    made.set(o.root, making)
    return making
  }

  return { script }
}

export type Api = ReturnType<typeof body>
export default body
