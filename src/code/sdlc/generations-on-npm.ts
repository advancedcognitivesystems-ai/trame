// The language's generations, as npm publishes them (since g172): the versions frozen are the generations its records
// of releases name, by their number. A generation publishes its program and what its program reaches of the engine's
// sources (as its record says), its record, its launcher (the package's command) and the guides a project receives,
// with the language it was frozen with (as archived beside the generations); it offers the language's modules by the
// names its own manifest gives them (the kernel, the kinds, the prelude's internals its sources import), and runs with
// the libraries its program reaches, at the very versions it was made with, and the packages it
// was frozen with. A generation that records no reach (before g172) is never published.

import type { ProvidedBy } from "../../../trame/kernel"
import type { TheProject } from "#std/engine"
import type { NodeEncodings, NodeModuleSpecifiers } from "#std/system"
import type { VersionsFrozen } from "#npm/publication"
import type { FileReading, FileTrees, Layout, Paths } from "../../architecture"
import type { LanguageNames, ProjectStart } from "../../conventions"
import type { Api as RecordsApi, GraphRecords } from "../commands/releases"

export interface Deps {
  project: ProvidedBy<typeof TheProject>
  records: RecordsApi
  reading: FileReading
  trees: FileTrees
  paths: Paths
  layout: Layout
  names: ProvidedBy<typeof LanguageNames>
  start: ProvidedBy<typeof ProjectStart>
  specifiers: ProvidedBy<typeof NodeModuleSpecifiers>
  encodings: ProvidedBy<typeof NodeEncodings>
}

/** What a generation records of itself, as its package reads it. */
interface EngineRecord {
  libraries?: Readonly<Record<string, string>>
  reaches?: { sources: readonly string[]; libraries: readonly string[] }
}

const body = ({ project, records, reading, trees, paths, layout, names, start, specifiers, encodings }: Deps): VersionsFrozen => {
  const { join } = paths
  /** The releases of the engine, as the graph's record holds them. */
  const released = (root: string) => records.read(JSON.parse(reading.readFileSync(join(root, layout.graph), encodings.utf8)) as GraphRecords)
  const numbered = (version: string) => version.startsWith(layout.generation)
  return {
    frozen: async () => {
      const { root } = await project.compiled()
      return released(root).map((r) => r.version).filter(numbered).map((v) => v.slice(layout.generation.length))
    },
    published: async (version) => {
      const { root } = await project.compiled()
      const name = layout.generation + version
      const generation = join(root, layout.generations, name)
      const [record] = released(root).filter((r) => r.version === name)
      const engine = JSON.parse(reading.readFileSync(join(generation, layout.engine), encodings.utf8)) as EngineRecord
      if (record?.archive === undefined || engine.reaches === undefined) throw new RangeError(name)
      const language = join(root, layout.generations, layout.languages, record.archive)
      const staging = trees.temporary()
      trees.copy(join(generation, layout.output), join(staging, layout.output))
      for (const file of [...engine.reaches.sources, layout.engine, layout.launcherScript, ...start.guides]) {
        if (reading.existsSync(join(generation, file))) trees.copy(join(generation, file), join(staging, file))
      }
      for (const dir of [layout.prelude, layout.kinds, layout.views]) trees.copy(join(language, dir), join(staging, dir))
      const { dependencies, imports } = JSON.parse(reading.readFileSync(join(generation, layout.manifest), encodings.utf8)) as {
        dependencies?: Record<string, string>
        imports?: Record<string, string>
      }
      // The language's own names, as its manifest leads them within the generation.
      const own = specifiers.imports + names.name + specifiers.separator
      const offered = Object.entries(imports ?? {}).filter(([as, to]) => as.startsWith(own) && to.startsWith(specifiers.current))
      const made = engine.libraries ?? {}
      return {
        from: staging,
        runsWith: Object.fromEntries(engine.reaches.libraries.flatMap((library) => (made[library] === undefined ? [] : [[library, made[library]]]))),
        dependencies,
        offers: Object.fromEntries(offered.map(([as, to]) => [as.slice(own.length), to.slice(specifiers.current.length)])),
        commands: { [names.name]: layout.launcherScript },
      }
    },
  }
}

export default body
