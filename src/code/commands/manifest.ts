// trame manifest: writes the packages of the graph, each at the version its node declares, as the dependencies of the
// project's manifest; npm install then installs them, and the lockfile says what it installed, which each package
// checks. The graph decides the versions: the manifest is written from it. It also writes the import map: where the
// name of each library the project imports leads (#std/* to its sources, or to the version it froze), and since g87
// where the language's names lead (#trame/kernel, #trame/kinds/*: the generation the project pins); where each package
// comes from is the port "Where a package comes from" (a link under the project, for a local path).

import { KindName, PackageField, PackageJoins, type ProvidedBy } from "../../../trame/kernel"
import type { EnginePin } from "../../generations"
import type { Counts, ValueTypes } from "#std/algebra"
import type { Handler } from "../../../kinds/entry-point"
import type { FileReading, FileWriting, Layout, PackageInstalls, Paths, Prelude, Process, Terminal } from "../../architecture"
import type { NpmLockfile } from "../../packages"
import type { CommandMessages } from "../../messages"
import type { NodeEncodings, NodeEvents, NodeModuleSpecifiers, NpmManifest } from "#std/system"
import type { TypeScriptConfiguration } from "#std/languages"
import type { TypeScriptOptions } from "../../engine"
import type { Texts } from "#std/algebra"
import type { TrameCommands } from "../../conventions"
import type { TextFile } from "#std/text"
import type { PackageSource } from "#std/tooling"
import type { LanguageNames } from "../../conventions"
import type { LanguageDescription } from "../../../trame/kernel"
import type { Api as PreparationApi } from "./preparation"
import type { Api as ProjectApi } from "../engine/project"

export interface Deps {
  /** The status the command returns to the system (POSIX). */
  exitStatus: { success: number; failure: number }
  preparation: PreparationApi
  npm: ProvidedBy<typeof NpmManifest>
  layout: Layout
  project: ProjectApi
  specifiers: ProvidedBy<typeof NodeModuleSpecifiers>
  reading: FileReading
  writing: FileWriting
  /** Where each package comes from: it places the package, and says where the import map leads. */
  packages: PackageSource
  /** What installs the packages the manifest names, and keeps the lockfile with them (since g100). */
  installs: PackageInstalls
  lock: ProvidedBy<typeof NpmLockfile>
  names: ProvidedBy<typeof LanguageNames>
  /** Where the language the engine speaks is: for a project that pins no generation. */
  prelude: Prelude
  /** The key under which a project names the generation it pins: the configuration, derived from its references. */
  pin: ProvidedBy<typeof EnginePin>
  values: ProvidedBy<typeof ValueTypes>
  counts: ProvidedBy<typeof Counts>
  paths: Paths
  encodings: ProvidedBy<typeof NodeEncodings>
  file: ProvidedBy<typeof TextFile>
  json: { indentation: number }
  /** The language of the graph: the extension of a library's modules. */
  language: LanguageDescription
  terminal: Terminal
  messages: ProvidedBy<typeof CommandMessages>
  /** Relaunches the engine when the import map changed. */
  currentProcess: Process
  events: ProvidedBy<typeof NodeEvents>
  line: ProvidedBy<typeof TrameCommands>
  texts: ProvidedBy<typeof Texts>
  /** The options the engine reads and checks a project with (since g162), which its tsconfig.json says to an editor. */
  typeScript: ProvidedBy<typeof TypeScriptOptions>
  configuration: ProvidedBy<typeof TypeScriptConfiguration>
}

const body = (deps: Deps): Handler => async (req) => {
  const { options, prepare } = deps.preparation
  const { npm, layout, specifiers } = deps
  const { join, sep, resolve } = deps.paths
  const { empty } = deps.texts
  const o = options(req.params.command, (req.body as { args: string[] }).args, req.params.commands)
  const file = join(o.root, layout.manifest)
  const read = () => (deps.reading.existsSync(file) ? (JSON.parse(deps.reading.readFileSync(file, deps.encodings.utf8)) as Record<string, unknown>) : {})
  const write = (manifest: Record<string, unknown>) => deps.writing.writeFileSync(file, JSON.stringify(manifest, undefined, deps.json.indentation) + deps.file.endOfLine)

  // First where each library's name leads, from the configuration: the graph cannot be read before its imports resolve.
  // As a path of the package: the library's sources, through a link if it is outside.
  const manifest = read()
  const before = JSON.stringify(manifest[npm.imports] ?? {})
  const asSpecifier = (path: string) => path.split(sep).join(specifiers.separator)
  const [extension] = deps.language.extensions
  const dirs = deps.project.projectDirs(o.root)
  const libraries = dirs.libraries
  const imports = { ...((manifest[npm.imports] ?? {}) as Record<string, string>) }
  const place = (name: string, at: string, version?: string) =>
    deps.packages.place({ project: o.root, under: layout.libraryLinks, name, at, version })
  for (const lib of libraries) {
    const base = place(lib.name, lib.root, lib.version)
    const name = specifiers.imports + lib.name + specifiers.separator + specifiers.pattern
    imports[name] = specifiers.current + asSpecifier(join(base, layout.sources)) + specifiers.separator + specifiers.pattern + extension
  }
  // The project's own name, to its own sources (since g114): what a library it imports may name it by.
  if (dirs.name !== undefined) {
    imports[specifiers.imports + dirs.name + specifiers.separator + specifiers.pattern] =
      specifiers.current + asSpecifier(layout.sources) + specifiers.separator + specifiers.pattern + extension
  }
  // The language: the generation the project pins, each module by its name; its home reaches it where it is.
  const { names } = deps
  const language = place(names.name, deps.project.isHome(o.root) ? o.root : dirs.engine ?? deps.prelude.root)
  for (const [name, module] of Object.entries(names.modules)) {
    imports[specifiers.imports + names.name + specifiers.separator + name] = specifiers.current + asSpecifier(join(language, module)) + extension
  }
  manifest[npm.imports] = Object.fromEntries(Object.entries(imports).sort(([a], [b]) => a.localeCompare(b)))
  // TypeScript's configuration of the project (since g162): the options the engine decides, and where each name leads as
  // the engine leads it, from the project's directory; what it reads: its sources, and the kinds, the views and the
  // prelude it carries. An editor then reads the project as the engine does.
  const { relative } = deps.paths
  const fromRoot = (path: string) => {
    const r = asSpecifier(relative(o.root, path))
    return r.startsWith(specifiers.parent) ? r : specifiers.current + r
  }
  // Within the project, and not the engine's own, installed inside it (since g172).
  const within = (path: string) => !relative(o.root, path).startsWith(specifiers.parent) && !deps.project.ofTheEngine(o.root, path)
  const leads = deps.project.typeScriptPaths(o.root, dirs)
  const carried = [...dirs.kinds, ...dirs.views, ...(deps.project.isHome(o.root) ? [deps.paths.dirname(deps.prelude.path)] : [])].filter(within).map((d) => asSpecifier(relative(o.root, d)))
  const configured = JSON.stringify({
    [deps.configuration.options]: { ...deps.typeScript, paths: Object.fromEntries(Object.entries(leads).map(([name, to]) => [name, to.map(fromRoot)])) },
    [deps.configuration.include]: [...new Set([layout.sources, ...carried])],
  }, undefined, deps.json.indentation) + deps.file.endOfLine
  const tsconfig = join(o.root, deps.configuration.file)
  if (!deps.reading.existsSync(tsconfig) || deps.reading.readFileSync(tsconfig, deps.encodings.utf8) !== configured) {
    deps.writing.writeFileSync(tsconfig, configured)
    deps.terminal.write(deps.messages.typeScriptConfigured(deps.configuration.file))
  }
  // A Trame project is written in ES modules: without it, Node.js would read the files of a release as CommonJS.
  manifest[npm.type] ??= npm.module
  write(manifest)
  deps.terminal.write(deps.messages.librariesNamed(libraries.length, layout.manifest))
  // Node.js read the manifest when this process started: if the import map changed, a fresh process reads the graph.
  const relaunch = () => new Promise<number>((done) => {
    const child = deps.currentProcess.restart([deps.line.manifest], o.root)
    const chunks: string[] = []
    child.stdout!.setEncoding(deps.encodings.utf8)
    child.stdout!.on(deps.events.data, (d: string) => chunks.push(d))
    child.on(deps.events.close, (code: number | null) => {
      deps.terminal.writeRaw(chunks.join(empty))
      done(code ?? deps.exitStatus.failure)
    })
  })
  if (JSON.stringify(manifest[npm.imports]) !== before) return { status: await relaunch(), body: undefined }

  // Then the graph: the packages of Trame it references (since g91), each placed where its reference says it comes
  // from, make the configuration the engine starts from (derived: the language as the engine to run, the libraries as
  // placed). If it changed, a fresh process reads the graph with it.
  const { c, comp } = await prepare(o)
  const text = (v: { field(name: string): unknown }, name: string) => {
    const x = v.field(name)
    return deps.values.isText(x) ? x : undefined
  }
  const references = comp.all(KindName.package).nodes().filter((v) => text(v, PackageField.joins) !== undefined)
  if (deps.counts.any(references)) {
    const file = join(o.root, layout.configuration)
    const configuration = JSON.parse(deps.reading.readFileSync(file, deps.encodings.utf8)) as Record<string, unknown>
    const libraries: Record<string, { at: string; version?: string }> = {}
    let engine: string | undefined
    // The language first (since g172): a library an origin resolves with what it is read with (npm's peers) finds it.
    const isLanguage = (v: (typeof references)[number]) => text(v, PackageField.joins) === PackageJoins.language
    for (const v of [...references.filter(isLanguage), ...references.filter((v) => !isLanguage(v))]) {
      const atPath = text(v, PackageField.at)
      const name = String(v.field(PackageField.name))
      const version = text(v, PackageField.version)
      const base = deps.packages.place({
        project: o.root, under: layout.libraryLinks, name, version, from: text(v, PackageField.from),
        at: atPath === undefined ? undefined : resolve(o.root, atPath),
      })
      if (text(v, PackageField.joins) === PackageJoins.language) engine = base
      else libraries[name] = { at: base, version }
    }
    const derived = { ...configuration, libraries, ...(engine === undefined ? {} : { [deps.pin.key]: engine }) }
    if (JSON.stringify(derived) !== JSON.stringify(configuration)) {
      deps.writing.writeFileSync(file, JSON.stringify(derived, undefined, deps.json.indentation) + deps.file.endOfLine)
      deps.terminal.write(deps.messages.configurationDerived(references.length, layout.configuration))
      return { status: await relaunch(), body: undefined }
    }
  }
  // Its packages from npm, and those of every library it imports, frozen or not, whose code its programs run: it
  // installs them all. A package of Trame is placed above, never installed by npm.
  const all = c.libraries.flatMap((lib) => lib.nodes.map((n) => c.graph.view(n)))
  const versions = [...comp.all(KindName.package).nodes(), ...all.filter((v) => v.kind === KindName.package)]
    .filter((v) => text(v, PackageField.joins) === undefined)
    .map((v): [string, string] => {
      // A package installed under another name beside another version of it (since g162): npm's alias names both.
      const as = text(v, PackageField.installedAs)
      const name = String(v.field(PackageField.name))
      const version = String(v.field(PackageField.version))
      return as === undefined ? [name, version] : [as, deps.texts.concat([npm.alias, name, npm.at, version])]
    })
    .sort(([a], [b]) => a.localeCompare(b))
  write({ ...read(), [npm.dependencies]: Object.fromEntries(versions) })
  deps.terminal.write(deps.messages.manifestWritten(versions.length, layout.manifest))
  // The lockfile follows (since g100): when what it locked is not what the manifest names, the packages are installed,
  // and the installer writes what it installed. A runner that installs from the lockfile installs what the graph says.
  const lockfile = join(o.root, layout.lockfile)
  type Locked = Record<string, { [k: string]: Record<string, string> | undefined }>
  const locked = deps.reading.existsSync(lockfile)
    ? (JSON.parse(deps.reading.readFileSync(lockfile, deps.encodings.utf8)) as Record<string, Locked | undefined>)[deps.lock.packages]?.[deps.lock.root]?.[npm.dependencies]
    : undefined
  const sorted = (x: Record<string, string>) => JSON.stringify(Object.fromEntries(Object.entries(x).sort(([a], [b]) => a.localeCompare(b))))
  if (sorted(locked ?? {}) === sorted(Object.fromEntries(versions))) return { status: deps.exitStatus.success, body: versions.length }
  deps.terminal.write(deps.messages.lockfileFollows(layout.lockfile))
  const installed = await deps.installs.install(o.root)
  if (installed !== deps.exitStatus.success) deps.terminal.write(deps.messages.lockfileNotWritten(layout.lockfile))
  return { status: installed === deps.exitStatus.success ? deps.exitStatus.success : deps.exitStatus.failure, body: versions.length }
}

export default body
