// trame advance: the generation in place (the one Trame's configuration pins) assembles the described engine and checks
// it, and replays the older generations that share the language; the requirement "Accept a candidate" decides. With
// --promote, the candidate is frozen into the next generation with its packages, its language is archived, an older
// generation that no longer runs receives its own copy, the release is written in the graph, and the pins move to it.
// Each build keeps what it wrote (the documents, graph.json, snapshot.json) and what it printed, under the name of whose
// build it is; two builds are compared with the differences of their trees.

import { KindName, LanguageUse, Status } from "../../../trame/kernel"
import type { ProvidedBy } from "../../../trame/kernel"
import type { Handler } from "../../../kinds/entry-point"
import type { Clock, FileReading, FileTrees, FileWriting, Hashing, Layout, Paths, Programs, Terminal } from "../../architecture"
import type { AdvanceMessages, CommandMessages } from "../../messages"
import type { NodeEncodings, NodeModuleSpecifiers } from "#std/system"
import type { Sha256 } from "#std/algorithms"
import type { TextFile, UnifiedDiff } from "#std/text"
import type { LanguageNames, TrameCommands, TrameEnvironment } from "../../conventions"
import type { ReferenceSyntax } from "#std/engine"
import type { PackageSource } from "#std/tooling"
import type { Advancement, AdvanceReport, EnginePin, LanguageSharing, Releases } from "../../generations"
import type { Columns, TerminalText } from "#documents/text"
import type { Counts, Sequences, Texts, ValueTypes } from "#std/algebra"
import type { LanguageDescription } from "../../../trame/kernel"
import type { Api as PreparationApi } from "./preparation"
import type { Api as RecordsApi, GraphRecords, ReleaseRecord } from "./releases"
import type { Api as ProjectApi } from "../engine/project"
import type { Api as EnginesApi } from "../engine/engine-fingerprint"

export interface Deps {
  /** The status the command returns to the system (POSIX). */
  exitStatus: { success: number; failure: number }
  preparation: PreparationApi
  /** The fingerprint of an engine: a generation frozen records its own. */
  engines: EnginesApi
  line: ProvidedBy<typeof TrameCommands>
  layout: Layout
  advancement: ProvidedBy<typeof Advancement>
  /** The rule of the requirement "Accept a candidate". */
  accept: (report: AdvanceReport) => boolean
  /** The example project, relative to Trame's root. */
  example: string
  /** The date both engines compile at: documents that do not change from one day to the next. */
  day: string
  environment: ProvidedBy<typeof TrameEnvironment>
  /** The language of the engine's program: its extension. */
  language: LanguageDescription
  programs: Programs
  trees: FileTrees
  reading: FileReading
  writing: FileWriting
  paths: Paths
  hashing: Hashing
  sha256: ProvidedBy<typeof Sha256>
  fingerprint: number
  encodings: ProvidedBy<typeof NodeEncodings>
  diff: ProvidedBy<typeof UnifiedDiff>
  file: ProvidedBy<typeof TextFile>
  terminal: Terminal
  table: ProvidedBy<typeof Columns>
  columns: ProvidedBy<typeof TerminalText>
  /** What test-kinds prints after a kind or a view whose laws hold. */
  laws: ProvidedBy<typeof CommandMessages>
  counts: ProvidedBy<typeof Counts>
  sequences: ProvidedBy<typeof Sequences>
  texts: ProvidedBy<typeof Texts>
  values: ProvidedBy<typeof ValueTypes>
  messages: ProvidedBy<typeof AdvanceMessages>
  /** The key under which a project's configuration pins the generation it runs. */
  pin: ProvidedBy<typeof EnginePin>
  /** Which older generations an advance replays on the language of today. */
  sharing: ProvidedBy<typeof LanguageSharing>
  releases: ProvidedBy<typeof Releases>
  records: RecordsApi
  json: { indentation: number }
  specifiers: ProvidedBy<typeof NodeModuleSpecifiers>
  references: ProvidedBy<typeof ReferenceSyntax>
  /** The day a release is frozen. */
  clock: Clock
  /** The libraries Trame imports: each is built like the example, and a generation keeps a copy of it. */
  project: ProjectApi
  /** Where the language a project pins comes from: its link follows the pin. */
  packages: PackageSource
  names: ProvidedBy<typeof LanguageNames>
}

const body = (deps: Deps): Handler => async (req) => {
  const { line, layout, advancement, programs, trees, terminal, diff, messages } = deps
  const { saves } = advancement
  const { endOfLine } = deps.file
  const { readFileSync, readdirSync, existsSync } = deps.reading
  const { writeFileSync, mkdirSync } = deps.writing
  const { join, relative, basename, dirname } = deps.paths
  const { next } = deps.counts
  const { head, last, take } = deps.sequences
  const { concat, lowerWords, optional, empty } = deps.texts
  const o = deps.preparation.options(req.params.command, (req.body as { args: string[] }).args, req.params.commands)
  const root = o.root
  const write = (text: string) => terminal.write(text)
  const stop = () => ({ status: deps.exitStatus.failure, body: undefined })

  // The program of the engine under a directory: the component assembled for its environment, as the assembly names it.
  const kebab = (name: string) => lowerWords(name, layout.wordJoint)
  /** A component by its name, or by its reference (a library's: documents/browser.PageApp): the program is named by its name. */
  const named = (component: string) => deps.sequences.last(component.split(deps.references.separator))
  const programOf = (component: string, environment: string) => (base: string) =>
    join(base, layout.output, kebab(environment), kebab(optional(named(component))) + optional(head(deps.language.extensions)))
  const programIn = programOf(advancement.component, advancement.environment)
  // The page the engine writes: its own program, assembled for the browser, frozen with the engine.
  const pageIn = programOf(advancement.page.component, advancement.page.environment)
  /** Both programs of an assembly, as written: the engine's and the page's. */
  const bothPrograms = (base: string) => [programIn(base), pageIn(base)].map((p) => (existsSync(p) ? readFileSync(p, deps.encodings.utf8) : empty)).join(endOfLine)

  // The generation in place: the one Trame's configuration pins, or else the last one; the next one follows the last.
  const configuration = (project: string): Record<string, unknown> => {
    const file = join(project, layout.configuration)
    return existsSync(file) ? (JSON.parse(readFileSync(file, deps.encodings.utf8)) as Record<string, unknown>) : {}
  }
  const generations = join(root, layout.generations)
  const numberOf = (name: string) => (name.startsWith(layout.generation) ? Number(name.slice(layout.generation.length)) : Number.NaN)
  const numbers = (existsSync(generations) ? readdirSync(generations) : []).map(numberOf).filter(Number.isInteger).sort((a, b) => a - b)
  const n = last(numbers)
  if (n === undefined) {
    write(messages.noGeneration(relative(root, generations)))
    return stop()
  }
  const pinned = configuration(root)[deps.pin.key]
  const inPlaceDir = deps.values.isText(pinned) ? join(root, pinned) : join(generations, layout.generation + String(n))
  const inPlace = basename(inPlaceDir)
  const reference = programIn(inPlaceDir)
  const candidate = programIn(root)
  const example = join(root, deps.example)
  // Trame's libraries, inside its repository: a generation keeps a copy of each, which its program imports. Those Trame
  // imports as they are (no version) are projects the advance builds, and whose pins it moves; a frozen version is not.
  const libraries = deps.project.projectDirs(root).libraries.map((lib) => ({ ...lib, path: relative(root, lib.root) }))
  const live = libraries.filter((lib) => lib.version === undefined)
  const outside = libraries.find((lib) => lib.path.startsWith(deps.specifiers.parent))
  if (outside) {
    write(messages.failed(messages.libraryOutside(outside.name, outside.path)))
    return stop()
  }
  const env = { [deps.environment.today]: deps.day }
  const tmp = trees.temporary()

  /** Runs an engine on a project; a run that stops is reported, and stops the advance. */
  const run = async (program: string, args: string[], cwd: string, failed: (status: number) => string) => {
    const r = await programs.run(program, args, cwd, env)
    if (r.status !== deps.exitStatus.success) {
      write(r.output)
      write(messages.failed(failed(r.status)))
      return undefined
    }
    return r.output
  }
  const build = (program: string, cwd: string) => run(program, [line.build], cwd, messages.buildFailed)
  const assemble = async (program: string) => {
    const engine = await run(program, [line.assemble, advancement.component, line.env, advancement.environment], root, messages.assemblyFailed)
    if (engine === undefined) return undefined
    const shown = await run(program, [line.assemble, advancement.page.component, line.env, advancement.page.environment], root, messages.assemblyFailed)
    return shown === undefined ? undefined : engine + shown
  }

  /** What a build wrote and printed, kept under the name of whose build it is. */
  const save = (project: string, whose: string, output: string) => {
    const kept = join(tmp, whose, basename(project))
    mkdirSync(kept, { recursive: true })
    for (const file of [layout.documents, layout.graph, layout.snapshot]) if (existsSync(join(project, file))) trees.copy(join(project, file), join(kept, file))
    writeFileSync(join(kept, advancement.terminal), output)
  }
  const firstLine = (output: string) => optional(head(output.split(endOfLine)))
  const shown: string[] = []

  /** Compares two builds of a project: identical, or the differences, kept to be shown. */
  const compare = async (project: string, a: string, b: string): Promise<boolean> => {
    const found = await trees.differences(tmp, join(a, basename(project)), join(b, basename(project)))
    if (!found) {
      write(messages.done(messages.asBefore(inPlace)))
      return true
    }
    shown.push(found)
    const lines = found.split(endOfLine)
    const headers = lines.filter((l) => l.startsWith(diff.header) || l.startsWith(diff.onlyIn))
    const changed = lines.filter((l) => (l.startsWith(diff.added) && !l.startsWith(diff.newFile)) || (l.startsWith(diff.removed) && !l.startsWith(diff.oldFile)))
    write(messages.noted(messages.differences(inPlace, headers.length, changed.length)))
    for (const h of take(headers, advancement.shown)) write(messages.differingFile(h))
    return false
  }

  write(messages.inPlace(inPlace))

  for (const lib of live) {
    write(messages.referenceLibrary(inPlace, lib.name))
    const built = await build(reference, lib.root)
    if (built === undefined) return stop()
    save(lib.root, saves.reference, built)
    write(messages.done(firstLine(built)))
  }

  write(messages.referenceExample(inPlace))
  const ex0 = await build(reference, example)
  if (ex0 === undefined) return stop()
  save(example, saves.reference, ex0)
  write(messages.done(firstLine(ex0)))

  write(messages.referenceSelf(inPlace))
  const self0 = await build(reference, root)
  if (self0 === undefined) return stop()
  save(root, saves.reference, self0)
  write(messages.done(firstLine(self0)))
  // The scenarios of the graph, as the generation in place compiled them.
  const graph = JSON.parse(readFileSync(join(root, layout.graph), deps.encodings.utf8)) as { nodes: { id: string; kind: string; status?: string }[] }
  const scenarios = graph.nodes.filter((x) => x.kind === KindName.scenario)
  for (const r of deps.table(undefined, scenarios.map((x) => [x.id, optional(x.status)]), deps.columns.indent + deps.columns.indent)) write(r)
  const scenariosHold = scenarios.every((x) => x.status === Status.held)
  if (!scenariosHold) write(messages.noted(messages.scenarioNotHeld()))

  write(messages.assembleCandidate(inPlace))
  const assembled = await assemble(reference)
  if (assembled === undefined) return stop()
  write(assembled.trimEnd())
  const first = bothPrograms(root)

  let librariesAsBefore = true
  for (const lib of live) {
    write(messages.candidateLibrary(lib.name))
    const built = await build(candidate, lib.root)
    if (built === undefined) return stop()
    save(lib.root, saves.candidate, built)
    if (!(await compare(lib.root, join(tmp, saves.reference), join(tmp, saves.candidate)))) librariesAsBefore = false
  }

  write(messages.candidateExample())
  const ex1 = await build(candidate, example)
  if (ex1 === undefined) return stop()
  save(example, saves.candidate, ex1)
  const exampleAsBefore = await compare(example, join(tmp, saves.reference), join(tmp, saves.candidate))

  write(messages.candidateSelf())
  const self1 = await build(candidate, root)
  if (self1 === undefined) return stop()
  save(root, saves.candidate, self1)
  const selfAsBefore = await compare(root, join(tmp, saves.reference), join(tmp, saves.candidate))

  write(messages.candidateReassembles())
  const reassembled = await assemble(candidate)
  if (reassembled === undefined) return stop()
  write(reassembled.trimEnd())
  const second = bothPrograms(root)
  write(second === first ? messages.done(messages.identicalToCandidate()) : messages.noted(messages.differsFromCandidate()))

  write(messages.secondSelf())
  const self2 = await build(candidate, root)
  if (self2 === undefined) return stop()
  save(root, saves.second, self2)
  // What the second assembly writes differently is kept with the other differences, to be read (since g129).
  const secondDiffers = await trees.differences(tmp, join(saves.candidate, basename(root)), join(saves.second, basename(root)))
  if (secondDiffers) shown.push(secondDiffers)
  const secondAsFirst = !secondDiffers
  write(secondAsFirst ? messages.done(messages.identicalToCandidate()) : messages.failed(messages.secondDiffers()))

  write(messages.secondReassembles())
  const again = await assemble(candidate)
  if (again === undefined) return stop()
  const fixedPoint = bothPrograms(root) === second
  write(fixedPoint ? messages.done(messages.fixedPoint()) : messages.failed(messages.noFixedPoint()))

  write(messages.laws())
  const laws = await programs.run(candidate, [line.testKinds], root, env)
  for (const l of laws.output.split(endOfLine).filter((x) => x.trim() && !x.endsWith(deps.laws.lawsHold()))) write(messages.law(l))
  const lawsHold = laws.status === deps.exitStatus.success

  // The older generations that share the language: the oldest and the newest of them run a view on the example.
  write(messages.older())
  const known = deps.records.read(JSON.parse(readFileSync(join(root, layout.graph), deps.encodings.utf8)) as GraphRecords)
  const sharing = known.filter((r) => r.language === LanguageUse.shared && r.version !== inPlace && existsSync(programIn(join(generations, r.version))))
  const sample = [...new Set([...take(sharing, deps.sharing.oldest), ...sharing.slice(sharing.length - deps.sharing.newest)])]
  if (!sample.length) write(messages.done(messages.noOlder()))
  const failing: ReleaseRecord[] = []
  for (const r of sample) {
    const ran = await programs.run(programIn(join(generations, r.version)), [line.view, deps.sharing.view], example, env)
    if (ran.status === deps.exitStatus.success) write(messages.done(messages.olderRuns(r.version)))
    else {
      failing.push(r)
      write(messages.noted(messages.olderFails(r.version)))
    }
  }
  // A generation that no longer runs lacks what the language now asks; those before it, which share it, lack it too: all of
  // them, up to the newest that fails, receive the archive. The others still run.
  const newestFailing = last(sharing.filter((r) => failing.includes(r)))
  if (newestFailing) for (const r of take(sharing, next(sharing.indexOf(newestFailing)))) if (!failing.includes(r)) failing.push(r)
  // One that no longer runs receives the language archived with the generation in place: the last they all ran on.
  const inPlaceRelease = known.find((r) => r.version === inPlace)
  const given = inPlaceRelease?.archive !== undefined ? join(generations, layout.languages, inPlaceRelease.archive) : undefined
  const canGive = given !== undefined && existsSync(given)
  if (failing.length && !canGive) write(messages.failed(messages.noArchive(inPlace)))
  const olderRun = !failing.length || canGive

  const report: AdvanceReport = { scenariosHold, librariesAsBefore, exampleAsBefore, selfAsBefore, secondAsFirst, fixedPoint, olderRun, lawsHold, accepted: o.accept }
  const differences = join(root, layout.differences)
  if (shown.length) {
    writeFileSync(differences, concat(shown))
    write(messages.differencesWritten(inPlace, layout.differences))
  }
  if (!deps.accept(report)) {
    write(messages.notAccepted())
    trees.remove(tmp)
    return stop()
  }

  if (o.promote !== undefined) {
    const number = next(n)
    const dest = join(generations, layout.generation + String(number))
    if (existsSync(dest)) {
      write(messages.exists(relative(root, dest)))
      trees.remove(tmp)
      return stop()
    }
    const program = programIn(dest)
    mkdirSync(dirname(program), { recursive: true })
    trees.copy(candidate, program)
    mkdirSync(dirname(pageIn(dest)), { recursive: true })
    trees.copy(pageIn(root), pageIn(dest))
    trees.copy(join(root, layout.sources), join(dest, layout.sources))
    // The libraries' graph and code, at the same place from the generation: its program imports their bodies there.
    const librarySources = libraries.map((lib) => join(lib.path, layout.sources))
    for (const sources of librarySources) trees.copy(join(root, sources), join(dest, sources))
    for (const shared of [layout.prelude, layout.kinds, layout.views]) trees.link(relative(dest, join(root, shared)), join(dest, shared))
    // The fingerprint covers the program and the code it imports: two generations with the same program differ by their
    // bodies. The generation records it for the machines: evidence its engine records carries it.
    const hash = (text: string | Buffer) => deps.hashing.createHash(deps.sha256.algorithm).update(text).digest(deps.encodings.hex)
    const fingerprint = deps.engines.of(dest, libraries.map((lib) => lib.path)) ?? empty
    // With the libraries it was made with, at their versions: what init references where it runs from the registry.
    const made = Object.fromEntries(libraries.flatMap((lib) => (lib.version === undefined ? [] : [[lib.name, lib.version]])))
    writeFileSync(join(dest, layout.engine), deps.engines.record(deps.engines.codeOf(dest, libraries.map((lib) => lib.path)), made))
    // Its packages, as installed: the generation can be run again on them.
    for (const file of [layout.manifest, layout.lockfile]) if (existsSync(join(root, file))) trees.copy(join(root, file), join(dest, file))
    // The language it was released with, archived once per fingerprint, with the example written in it.
    const language = [layout.prelude, layout.kinds, layout.views]
    const languageFiles = language.flatMap((d) => trees.files(join(root, d)).map((f) => join(d, f)))
    const archive = take(hash(JSON.stringify(languageFiles.map((f) => [f, hash(readFileSync(join(root, f)))]))), deps.fingerprint)
    const archived = join(generations, layout.languages, archive)
    // The libraries the example may import go with it.
    const projects = [deps.example, ...libraries.map((lib) => lib.path)]
    if (!existsSync(archived)) {
      for (const d of [...language, ...projects]) trees.copy(join(root, d), join(archived, d))
      // The projects' sources only: what they write, a generation writes again; their links to packages, it places again.
      for (const project of projects) for (const written of [layout.documents, layout.graph, layout.snapshot, layout.libraryLinks]) trees.remove(join(archived, project, written))
      write(messages.archived(relative(root, archived)))
    }
    const by = messages.assembledBy(inPlace, !!shown.length, layout.differences)
    writeFileSync(join(dest, layout.origin), messages.origin(number, by, o.promote, fingerprint, relative(dest, program), relative(root, program), layout.sources, layout.prelude, layout.kinds, layout.manifest, archive, libraries.map((lib) => lib.path)))
    if (shown.length) trees.copy(differences, join(dest, layout.differences))
    write(messages.frozen(relative(root, dest), fingerprint))
    // Published where the strategy keeps versions (since g92), with its language copied for real: a project that runs
    // it from there runs on the language it was frozen with, whatever the repository's language becomes.
    const published = deps.packages.publish({ name: deps.names.name, version: String(number), from: dest })
    for (const d of [layout.prelude, layout.kinds, layout.views]) {
      trees.remove(join(published, d))
      trees.copy(join(root, d), join(published, d))
    }
    write(messages.published(published))

    // An older generation that no longer runs on the language receives its own copy, and the example to run on.
    const manifest = JSON.parse(readFileSync(join(root, layout.manifest), deps.encodings.utf8)) as { type?: string; imports?: Record<string, string> }
    for (const r of failing) {
      const gen = join(generations, r.version)
      for (const d of [layout.prelude, layout.kinds, layout.views]) {
        trees.remove(join(gen, d))
        trees.copy(join(given!, d), join(gen, d))
      }
      trees.copy(join(given!, deps.example), join(gen, deps.example))
      // The libraries archived with the example, if it imports them.
      for (const lib of libraries) if (existsSync(join(given!, lib.path))) trees.copy(join(given!, lib.path), join(gen, lib.path))
      // Its copy of the example runs it.
      const own = join(gen, deps.example)
      writeFileSync(join(own, layout.configuration), JSON.stringify({ ...configuration(own), [deps.pin.key]: relative(own, gen) }, undefined, deps.json.indentation) + endOfLine)
      if (!existsSync(join(gen, layout.manifest))) {
        writeFileSync(join(gen, layout.manifest), JSON.stringify({ type: manifest.type, imports: manifest.imports }, undefined, deps.json.indentation) + endOfLine)
      }
      write(messages.switched(r.version, basename(given!)))
    }

    // The release, written in the graph with those it already holds.
    const switched = new Set(failing.map((r) => r.id))
    const record: ReleaseRecord = {
      id: deps.releases.prefix + String(number), title: messages.releaseTitle(number), version: basename(dest), date: deps.clock.today(),
      what: o.promote, fingerprint, language: LanguageUse.shared, archive,
      differences: shown.length ? layout.differences : undefined, assembledBy: inPlaceRelease?.id,
    }
    const graph = JSON.parse(readFileSync(join(root, layout.graph), deps.encodings.utf8)) as GraphRecords
    const component = graph.nodes.find((x) => x.kind === KindName.component && x.id.endsWith(deps.references.separator + advancement.component))
    const sources = join(root, layout.sources)
    const specifier = (to: string) => {
      const path = relative(sources, to)
      return path.startsWith(deps.specifiers.parent) ? path : deps.specifiers.current + path
    }
    const moduleOf = (ref: string) => optional(head(ref.split(deps.references.separator)))
    const written = deps.records.module(
      [...known.map((r) => (switched.has(r.id) ? { ...r, language: LanguageUse.own } : r)), record],
      { name: advancement.component, from: specifier(join(sources, moduleOf(component?.id ?? advancement.component))) },
      specifier(join(root, layout.kinds, deps.releases.kind)),
      { title: messages.releasesTitle(), header: messages.releasesHeader() },
    )
    writeFileSync(join(sources, deps.releases.module + optional(head(deps.language.extensions))), written)

    // Deployed: Trame, its libraries and the example now run the new generation.
    for (const project of [...live.map((lib) => lib.root), root, example]) {
      const pinnedNow = { ...configuration(project), [deps.pin.key]: relative(project, dest) }
      writeFileSync(join(project, layout.configuration), JSON.stringify(pinnedNow, undefined, deps.json.indentation) + endOfLine)
      // The language it names leads to the generation it now pins.
      if (!deps.project.isHome(project)) deps.packages.place({ project, under: layout.libraryLinks, name: deps.names.name, at: dest })
      write(messages.pinned(basename(project), basename(dest)))
    }
  }
  write(messages.succeeded())
  trees.remove(tmp)
  return { status: deps.exitStatus.success, body: report }
}

export default body
