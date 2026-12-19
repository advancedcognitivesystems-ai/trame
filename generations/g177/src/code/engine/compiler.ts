// Compiling the graph, in layers:
// 1. Read and run the code: each export becomes a node.
// 2. Frozen graph: who is in force, and what each one claims on the others.
// 3. Resolution: overlapping claims are settled by their kind, or contested.
// 4. Consolidated graph: the values in force, evaluated, then checked.
// Nothing here knows a particular kind: everything goes through the definitions of kinds/.

import type { Api as JudgedApi, Judge } from "./judged-harder"
import type { FileReading, KeptRuns, Layout, ModuleLoader, Paths, Prelude } from "../../architecture"
import type { SealChecking } from "#signatures/seals"
import type { Api as EnginesApi } from "./engine-fingerprint"
import type { Api as AnalysisApi } from "./static-analysis"
import type { Api as ProjectApi } from "./project"
import type { Api as GraphApi } from "./graph"
import type { Edge, GraphImpl, GraphState } from "./graph"
import type { Api as WiringApi } from "./wiring"
import type { Api as CyclesApi } from "./cycles"
import type { Api as DriversApi, LiteralFound, LiteralSource } from "../languages/drivers"
import { BranchClass, BranchRun, EvidenceSource, ParameterRead, AnyTarget, ArtifactField, ChangeWay, DeclarationPart, DeliveryField, EdgeMode, EdgeName, FieldType, KindHook, KindName, Moment, Origin, PackageField, PublicationState, QuantityEdge, QuantityField, ResolutionKind, ResolutionOutcome, Severity, Stage, HoleCode, JudgmentPort, PublishedFamily, ObligationField, WriterArgument, ArtifactEdge, EnvironmentField, BindingEdge, ActorField, BodyCheck, CheckAnswer, LanguageField, DecisionField, isOwnCode } from "../../../trame/kernel"
import type { AnyNode, AnyKind, BranchRan, Constant, Evidence, HoleSpec, LanguageDescription, MeasuredBranch, MeasuredNode, Noun, PartPublication, ProvidedBy, Reach, Resolution, StaticInfo, View } from "../../../trame/kernel"
import type { Driver } from "../languages/drivers"
import type { AnalysesOfTheEngine, AnsweredByQueries, Captures } from "../../syntax"
import type { PackageSource } from "#std/tooling"
import type { Reached, BranchFound, Spot } from "./static-analysis"
import type { CodeCoverage, CodePlace } from "../../architecture"
import type { Api as ClassingApi } from "./branch-classes"
import type { Branch } from "./graph"
import type { PlatformEffects, MayDo } from "#judgment/effects"
import type { PartPublished, PublishedParts } from "#judgment/obligations"
import type { LanguageNames } from "../../conventions"
import type { Fingerprints, References } from "../../engine"
import type { Counts, Sequences, Texts, ValueTypes } from "#std/algebra"
import type { CompilerMessages } from "../../messages"
import type { NodeEncodings, NodeModuleSpecifiers } from "#std/system"
// To port: export type { Edge }

export interface Diag {
  severity: Severity
  /** The severity the language gave it, when the project's way of judging raised it (C4, since g112). */
  raisedFrom?: Severity
  /** What is wrong, by its code (C4, since g111): a word of HoleCode, or of the library whose kind raised it. */
  code?: string
  /** Where the problem comes from: a value to decide, a resolution of claims, a kind, the structure of the graph, publication, code. */
  origin?: Origin
  node?: AnyNode
  /** The node whose kind raised it, when it is not the node it is on (a rule that judges another node). */
  by?: AnyNode
  /** For a diagnostic without a node (a published declaration that was deleted): its module and its reference. */
  module?: string
  where?: string
  what: string
  owner?: string
  effect?: string
}

/** A claim as declared, in force or not. */
export interface ClaimRecord {
  by: AnyNode
  target: AnyNode
  path: string
  value: unknown
  active: boolean
}

/** What the resolution did with a group of claims that overlap on a target. */
export interface ResolutionRecord {
  target: AnyNode
  paths: string[]
  claimants: AnyNode[]
  outcome: ResolutionOutcome
  /** In the order of application. */
  applied: AnyNode[]
  /** [who replaces, who is replaced] */
  replaced: [AnyNode, AnyNode][]
  reason: string
  arbiter?: string
  /** The nodes read to settle, apart from the target and the claimants. */
  because: AnyNode[]
}

export interface Compiled {
  today: string
  modules: string[]
  moduleTitle: Map<string, string>
  nodes: AnyNode[]
  edges: Edge[]
  diags: Diag[]
  claims: ClaimRecord[]
  resolutions: ResolutionRecord[]
  graph: GraphImpl
  /** The references frozen in trame.lock (filled in by the command line). */
  published?: Set<string>
  /** The parts of each node of the project a publication freezes, with their fingerprint (since g108). */
  parts?: Map<AnyNode, readonly FrozenPart[]>
  /** Where each of those parts stands against trame.lock, as it was when the graph was compiled (since g108). */
  publication?: Map<AnyNode, readonly PartPublication[]>
  /** What the code does to the published declarations (filled in by the command line). */
  lockIssues?: Diag[]
  /** The type errors: the compilation reports them, the command line refuses. */
  typeErrors: string[]
  /** The quantities mixed in the code (since g80): the command line refuses them as it refuses type errors. */
  quantityErrors?: string[]
  /** Code made of a text (since g82): the command line refuses it as it refuses type errors. */
  textAsCode?: string[]
  /** Commands made by a cast (since g84): refused as well. */
  forgedCommands?: string[]
  /** The quantities of the graph, by reference: their units from the largest, and the messages that write them (g80). */
  quantities?: Map<string, CompiledQuantity>
  literals: Map<AnyNode, { file: string; items: LiteralFound[] }[]>
  /** The literals of the language the project writes (its kinds and views): each file that holds one is an error. */
  language: { file: string; items: LiteralFound[] }[]
  /**
   * The libraries the project imports: their nodes are in the graph (the project's depend on them, the kinds read them),
   * but not among the project's nodes, edges and issues; each library keeps its own.
   */
  libraries: CompiledLibrary[]
  /** What the scenarios ran of each node of the project's code a scenario verifies, where the project is measured (since g158). */
  measured?: MeasuredNode[]
}

/** A part of a declaration a publication freezes (since g108): a field, or its statement; how it changes; its fingerprint. */
export interface FrozenPart {
  part: string
  way: ChangeWay
  fingerprint: string
}

/**
 * What trame.lock says of a declaration: the fingerprint of each frozen part (since g108), or a text, the fingerprint of
 * the whole declaration, published before its parts were.
 */
export type LockEntry = string | Readonly<Record<string, string>>

/** A quantity of the graph, as documents write its values: its units from the largest, and the words of each one. */
export interface CompiledQuantity {
  units: [string, number][]
  words: Record<string, unknown>
}

/** A library imported by the project: its modules (their names in the project's graph), its nodes, its edges, its issues. */
export interface CompiledLibrary extends LoadedLibrary {
  nodes: AnyNode[]
  edges: Edge[]
  diags: Diag[]
}

/** A library as loaded: its name, its root (absolute) and its path from the project's root, its modules. */
export interface LoadedLibrary {
  name: string
  root: string
  path: string
  /** The version imported, when it is a frozen one. */
  version?: string
  modules: string[]
}

/** The loaded graph: the code read and run once. It can then be compiled at as many dates as wanted. */
export interface Loaded {
  root: string
  /** The modules of the project; those of its libraries are in `libraries`. */
  modules: string[]
  libraries: LoadedLibrary[]
  moduleTitle: Map<string, string>
  nodes: AnyNode[]
  /** The nodes created by the modules of the project without being exported. */
  anonymous: AnyNode[]
  infos: Map<AnyNode, StaticInfo>
  /** What each module holds besides its nodes, by its file (from the project's root). */
  rests: Map<string, string>
  typeErrors: string[]
  /** The quantities mixed in the code (since g80). */
  quantityErrors?: string[]
  /** Code made of a text (since g82). */
  textAsCode?: string[]
  /** Commands made by a cast (since g84). */
  forgedCommands?: string[]
  /** What each node's bodies use of their parameters, by the property holding the body (since g82). */
  uses?: Map<AnyNode, Record<string, Record<string, string[]>>>
  /** The parameters each node's bodies refer to, by the property holding the body (since g144). */
  referenced?: Map<AnyNode, Record<string, string[]>>
  /** What each node's bodies reach outside them (since g83). */
  reaches?: Map<AnyNode, Reached[]>
  /** The branches of each node's bodies, by the property holding the body (since g155). */
  branches?: Map<AnyNode, Record<string, BranchFound[]>>
  evidence: Map<string, Evidence[]>
  /** The records of evidence whose seal no longer matches what they say: not counted, each an error. */
  broken?: (Evidence & { node: string })[]
  /**
   * The measures of what the scenarios ran of each node's code (since g158), kept apart from the evidence a node's kind
   * reads: the engine says how each branch ran from the one that speaks of the code as it is.
   */
  measures?: (Evidence & { node: string })[]
  /** The fingerprint of the engine the project pins, when its generation records it. */
  engine?: string
  /** The versions of the packages installed in the project, by name, as its lockfile says. */
  installed: Map<string, string>
  /** The versions the origin of each package of Trame the project references holds, by the reference (since g100). */
  versions: Map<string, readonly string[]>
  /** The bodies of the graph, by language: a file, or an inline property of a declaration. A shared body is listed once. */
  bodies: Map<string, LiteralSource[]>
  /** The literals of each code body, found by the driver of its language. */
  literals: Map<AnyNode, { file: string; items: LiteralFound[] }[]>
  /** The literals of the language the project writes: its kinds and views inside its root, but the files that are bodies. */
  language: { file: string; items: LiteralFound[] }[]
  /** The fingerprint of each node's code: its declaration as it runs, and the files its bodies are written in. */
  code: Map<AnyNode, string>
  /** The parts of each node of the project a publication freezes, with their fingerprint (since g108). */
  parts: Map<AnyNode, readonly FrozenPart[]>
  /** The fingerprint of the kinds and views the project writes itself, inside its root (since g105). */
  languageCode: string
  /** The fingerprint of the prelude its kinds run on (since g169): part of a body's own code. */
  preludeCode: string
}

export interface Deps {
  encodings: ProvidedBy<typeof NodeEncodings>
  /** Whether a project publishes a part of a declaration, by its choice (since g165). */
  partPublished: ProvidedBy<typeof PartPublished>
  /** Where a project's packages are installed: the lockfile names each one by its path there. */
  specifiers: ProvidedBy<typeof NodeModuleSpecifiers>
  values: ProvidedBy<typeof ValueTypes>
  layout: Layout
  /** The rank of a severity: the rule of the requirement "Sort problems by severity". */
  severityOrder: (severity: Severity) => number
  cycles: CyclesApi
  references: ProvidedBy<typeof References>
  positions: { reference(file: string, line: number): string }
  loader: ModuleLoader
  reading: FileReading
  paths: Paths
  analysis: AnalysisApi
  project: ProjectApi
  graph: GraphApi
  wiring: WiringApi
  drivers: DriversApi
  prelude: Prelude
  counts: ProvidedBy<typeof Counts>
  sequences: ProvidedBy<typeof Sequences>
  texts: ProvidedBy<typeof Texts>
  messages: ProvidedBy<typeof CompilerMessages>
  fingerprints: ProvidedBy<typeof Fingerprints>
  /**
   * Every way of sealing the engine knows (C4, since g161): a record is checked by the way it names, and not counted
   * when its seal no longer holds what it says, or holds a key its signer never declared.
   */
  checks: readonly SealChecking[]
  /** The fingerprint a generation records of its engine. */
  engines: EnginesApi
  /** Where the runs of a project (its scenarios played) are kept, and for as long as what they read is as it was. */
  runs: KeptRuns
  /** What the platform's modules and globals may do (since g83): an implementation may do what what it reaches may do. */
  platform: ProvidedBy<typeof PlatformEffects>
  /** Where each package of Trame comes from: asked which versions it holds, for a reference to warn of a newer one. */
  packages: PackageSource
  /** How a project judges harder than the language (C4, since g112). */
  judged: JudgedApi
  /** The captures a language's queries must hold to answer each check by a query (P4, since g144). */
  answeredByQueries: ProvidedBy<typeof AnsweredByQueries>
  /** The checks each analysis of the engine answers, by the tag of its language (P4, since g144). */
  analyses: ProvidedBy<typeof AnalysesOfTheEngine>
  /** The names a language's queries capture with. */
  captures: ProvidedBy<typeof Captures>
  /** How a branch of a body is classed, and which classes are refused (since g155). */
  classing: ClassingApi
  /** The kinds whose bodies are the product's code: their branches are classed (since g155). */
  code: { kinds: readonly string[] }
  /** What measures the code a scenario runs (since g156). */
  coverage: CodeCoverage
}

const body = (deps: Deps) => {
  const { encodings } = deps
  const { values } = deps
  const { loader, references, positions, messages } = deps
  const { zero, any, isEmpty, several, tally } = deps.counts
  const { head, pairs } = deps.sequences
  const { empty, optional } = deps.texts
  const { readdirSync, readFileSync, existsSync } = deps.reading
  const { join, basename, dirname, relative, resolve } = deps.paths
  const { analyze } = deps.analysis
  const { projectDirs } = deps.project
  const { makeGraph } = deps.graph
  const { wireDeps, bodyPath, bodyOf, depsOf, plan, constantsOf } = deps.wiring
  const { driverFor, graphDriver } = deps.drivers
  const { kinds, allNodes, meta, isNode, isHole, refOf, ownerOf, Hole, Contested, HOLE, REMOVE, getPath, setPath, unsetPath, cloneData, overlaps, isFileBody } = deps.prelude.internal

  const moduleOf = (d: Diag): string | undefined => (d.node ? meta(d.node).module : d.module)

  /** The extension of the modules of the graph: that of the language it is written in. */
  const moduleExtension = () => optional(head(graphDriver().extensions))
  const tsFiles = (dir: string) =>
    existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(moduleExtension())).sort().map((f) => join(dir, f)) : []

  const bodyFiles = (dir: string): string[] =>
    existsSync(dir)
      ? readdirSync(dir, { withFileTypes: true }).filter((e) => e.isDirectory()).sort((a, b) => a.name.localeCompare(b.name)).flatMap((e) => {
          const sub = join(dir, e.name)
          return [...tsFiles(sub), ...bodyFiles(sub)]
        })
      : []

  /** Loads the whole vocabulary of the project, even the kinds that no node uses yet. */
  async function loadKinds(root: string): Promise<AnyKind[]> {
    for (const dir of projectDirs(root).kinds) for (const f of tsFiles(dir)) await loader.import(f)
    return kinds
  }

  /** The modules of a directory of sources, each with its name in the graph: a library's carry the library's name. */
  const modulesIn = (dir: string, library?: string) =>
    tsFiles(dir).map((file) => {
      const own = basename(file, moduleExtension())
      return { file, module: library === undefined ? own : references.inLibrary(library, own) }
    })

  /** The packages installed in the project, as its lockfile lists them: each under the directory of the packages. */
  function loadInstalled(root: string): Map<string, string> {
    const file = join(root, deps.layout.lockfile)
    if (!existsSync(file)) return new Map()
    const lock = JSON.parse(readFileSync(file, encodings.utf8)) as { packages?: Record<string, { version?: string }> }
    const under = deps.specifiers.packages + deps.specifiers.separator
    return new Map(Object.entries(lock.packages ?? {})
      .filter(([path, p]) => path.startsWith(under) && p.version !== undefined)
      .map(([path, p]): [string, string] => [path.slice(path.lastIndexOf(under) + under.length), p.version!]))
  }

  /** The public keys each actor declares, by its handle, among the nodes loaded (C4, since g161). */
  function keysOf(nodes: readonly AnyNode[]): Map<string, readonly string[]> {
    const keys = new Map<string, readonly string[]>()
    for (const n of nodes) {
      const { def, data } = meta(n)
      const handle = data[ActorField.handle]
      if (def.name !== KindName.actor || !deps.values.isText(handle)) continue
      const declared = data[ActorField.keys]
      keys.set(handle, Array.isArray(declared) ? declared.filter(deps.values.isText) : [])
    }
    return keys
  }

  /**
   * The evidence of a project, by node; and the records whose seal no longer holds what they say (changed after they
   * were recorded), or holds a key its signer never declared, which are not counted. Each record is checked by the way
   * it names (since g161). A record without a seal was written before evidence was sealed (g72).
   */
  function readEvidence(root: string, nodes: readonly AnyNode[]): { evidence: Map<string, Evidence[]>; broken: (Evidence & { node: string })[]; measures: (Evidence & { node: string })[] } {
    const keys = keysOf(nodes)
    /** Whether a seal holds: by the way the record names, with a key, when it holds one, its signer declares. */
    const holds = (e: Evidence, seal: string) => {
      const checked = deps.checks.find((c) => c.way === e.signature)?.check({ ...e }, seal)
      const [agent] = e.through ?? []
      return !!checked?.holds && (checked.key === undefined || !!keys.get(agent ?? String(e.by))?.includes(checked.key))
    }
    const out = new Map<string, Evidence[]>()
    const broken: (Evidence & { node: string })[] = []
    const measures: (Evidence & { node: string })[] = []
    const dir = join(root, deps.layout.evidence)
    if (!existsSync(dir)) return { evidence: out, broken, measures }
    for (const f of readdirSync(dir)) {
      if (!f.endsWith(deps.layout.evidenceExtension)) continue
      const list = JSON.parse(readFileSync(join(dir, f), encodings.utf8)) as (Evidence & { node: string })[]
      for (const e of list) {
        if (e.seal !== undefined && !holds(e, e.seal)) {
          broken.push(e)
          continue
        }
        if (e.source === EvidenceSource.measured) {
          measures.push(e)
          continue
        }
        out.set(e.node, [...(out.get(e.node) ?? []), e].sort((a, b) => a.at.localeCompare(b.at)))
      }
    }
    return { evidence: out, broken, measures }
  }
  const loadEvidence = (root: string, nodes: readonly AnyNode[]): Map<string, Evidence[]> => readEvidence(root, nodes).evidence

  const byRef = (a: AnyNode, b: AnyNode) => refOf(a).localeCompare(refOf(b))
  const uniq = <T>(list: T[]) => [...new Set(list)]
  const depth = references.depth
  const message = (e: unknown) => (e instanceof Error ? e.message : String(e))

  /** The claims on a target, grouped: two claims whose paths overlap are in the same group. */
  function groupsOf(list: ClaimRecord[]): ClaimRecord[][] {
    let groups: ClaimRecord[][] = []
    for (const c of list) {
      const hit = groups.filter((gr) => gr.some((x) => overlaps(x.path, c.path)))
      groups = [...groups.filter((gr) => !hit.includes(gr)), [...hit.flat(), c]]
    }
    return groups
      .map((gr) => gr.sort((a, b) => byRef(a.by, b.by) || a.path.localeCompare(b.path)))
      .sort(([a], [b]) => a.path.localeCompare(b.path))
  }

  /** The paths that cover all the others (without `value.ultra` if `value` is there). */
  const covering = (paths: string[]) =>
    uniq(paths).filter((p, _, all) => !all.some((q) => q !== p && overlaps(q, p) && depth(q) < depth(p))).sort()

  /** 1. Read and run the modules; the name of the export becomes the identifier of the node. */
  async function load(root: string): Promise<Loaded> {
    await loadKinds(root)
    const sources = deps.layout.sources
    const own = modulesIn(join(root, sources))
    const dirs = projectDirs(root)
    // The libraries' modules join the graph under their library's name; their bodies are checked with the rest.
    const libraries = dirs.libraries.map((lib) => ({ ...lib, path: relative(root, lib.root), files: modulesIn(join(lib.root, sources), lib.name) }))
    const modules = [...libraries.flatMap((lib) => lib.files), ...own]
    // The bodies written in files (subdirectories of src/) are checked by TypeScript with the rest, as the kinds and the
    // views a project or a library carries there (src/kinds), each file once.
    const extra = [...new Set([
      ...dirs.kinds.flatMap(tsFiles), ...dirs.views.flatMap(tsFiles), ...bodyFiles(join(root, sources)),
      ...libraries.flatMap((lib) => bodyFiles(join(lib.root, sources))),
    ])]
    // Where each name leads for the TypeScript compiler: the libraries', the project's own (since g114), the language's
    // (since g88), as the project's configuration says (since g162).
    const paths = deps.project.typeScriptPaths(root, dirs)
    // The project's own name leads to its own sources (since g114): a library it imports may name it, as team names the
    // ci that writes its workflow, and ci imports team.
    const ownSources = dirs.name === undefined ? {} : { [dirs.name]: join(root, sources) }
    // Node.js is led the same way, for the files of the project and of its libraries (since g92).
    loader.lead({ ...Object.fromEntries(libraries.map((lib) => [lib.name, join(lib.root, sources)])), ...ownSources }, [root, ...libraries.map((lib) => lib.root)])
    const { infos: analysis, moduleTitle, rests, typeErrors, quantityErrors, uses: used, referenced: named, textAsCode, reaches: reachedBy, forgedCommands, branches: branchedBy } = analyze(modules, extra, root, paths)
    // The nodes of the project and of its libraries: those their modules export. The registry of the kernel is shared
    // by the whole process (another project may be loaded into it): it is not read in full.
    const before = allNodes().length
    const mine = new Set<AnyNode>()
    for (const { file, module } of modules) {
      const mod: Record<string, unknown> = await loader.import(file)
      for (const [name, v] of Object.entries(mod)) {
        if (!isNode(v)) continue
        if (!meta(v).id) {
          meta(v).id = name
          meta(v).module = module
        }
        mine.add(v)
      }
    }
    const anonymous = allNodes().slice(before).filter((n) => !meta(n).id)
    const nodes = [...mine].sort(byRef)
    const infos = new Map<AnyNode, StaticInfo>()
    const uses = new Map<AnyNode, Record<string, Record<string, string[]>>>()
    const referenced = new Map<AnyNode, Record<string, string[]>>()
    const reaches = new Map<AnyNode, Reached[]>()
    const branches = new Map<AnyNode, Record<string, BranchFound[]>>()
    for (const n of nodes) {
      const i = analysis.get(refOf(n))
      if (i) infos.set(n, i)
      const u = used.get(refOf(n))
      if (u) uses.set(n, u)
      const named_ = named.get(refOf(n))
      if (named_) referenced.set(n, named_)
      const r = reachedBy.get(refOf(n))
      if (r) reaches.set(n, r)
      const b = branchedBy.get(refOf(n))
      if (b) branches.set(n, b)
    }
    const bodies = bodiesOf(root, nodes, infos)
    // The versions each origin holds of the packages of Trame the project references (since g100): the language at a
    // generation, a library at a version. A reference reads them to say that a newer one is out.
    const versions = new Map<string, readonly string[]>()
    for (const n of nodes) {
      const { def, data } = meta(n)
      if (def.name !== KindName.package || !deps.values.isText(data[PackageField.joins])) continue
      const text = (k: string) => (deps.values.isText(data[k]) ? data[k] : undefined)
      const at = text(PackageField.at)
      try {
        versions.set(refOf(n), deps.packages.versions({
          project: root, under: deps.layout.libraryLinks, name: String(data[PackageField.name]), version: text(PackageField.version),
          from: text(PackageField.from), at: at === undefined ? undefined : resolve(root, at),
        }))
      } catch {
        // An origin that cannot be read says nothing: no version is known there.
      }
    }
    return {
      versions,
      code: codeOf(root, nodes, infos),
      parts: partsOf(root, nodes, infos),
      root, modules: own.map((m) => m.module), moduleTitle, nodes, anonymous, infos, rests, typeErrors, quantityErrors, textAsCode, forgedCommands, uses, referenced, reaches, branches, ...readEvidence(root, nodes), installed: loadInstalled(root),
      engine: dirs.engine === undefined ? undefined : deps.engines.recorded(dirs.engine),
      libraries: libraries.map(({ name, root: at, path, version, files }) => ({ name, root: at, path, version, modules: files.map((m) => m.module) })),
      bodies: new Map([...bodies].map(([language, { sources }]) => [language, sources])),
      literals: readLiterals(root, bodies, infos),
      language: readLanguage(root, new Set([...bodies.values()].flatMap((b) => b.sources.map((x) => x.file)))),
      languageCode: deps.fingerprints.of(ownLanguage(root).map((file) => [relative(root, file), String(readFileSync(file, encodings.utf8))])),
      preludeCode: deps.fingerprints.of(dirs.kinds.flatMap((k) => tsFiles(join(dirname(k), deps.layout.prelude))).map((file) => String(readFileSync(file, encodings.utf8)))),
    }
  }

  /** The files of the kinds and views a project writes itself: inside its root (a project that takes Trame's does not). */
  function ownLanguage(root: string): string[] {
    const dirs = projectDirs(root)
    // Inside the project, and not the engine's own, installed inside it (since g172).
    const inside = (dir: string) => !relative(root, dir).startsWith(deps.specifiers.parent) && !deps.project.ofTheEngine(root, dir)
    return [...dirs.kinds, ...dirs.views].filter(inside).flatMap((d) => [...tsFiles(d), ...bodyFiles(d)])
  }

  /**
   * The literals of the language a project writes: its kinds and views, when they are inside its root (a project that
   * takes Trame's language does not write it). A file that is a body (a catalog of words) is read as a body already.
   * The kinds and views are files, not nodes: an error on one belongs to no node, it names the file.
   */
  function readLanguage(root: string, bodies: Set<string>): Loaded["language"] {
    const driver = graphDriver()
    if (!driver.literals) return []
    const files = ownLanguage(root).filter((f) => !bodies.has(f))
    const found = driver.literals(files.map((file) => ({ key: file, file })))
    return files.map((file) => ({ file: relative(root, file), items: found.get(file) ?? [] })).filter((x) => any(x.items))
  }

  /**
   * The literals of all the bodies, in one pass per language. A shared body is read once.
   * The literals of a node whose kind declares them (a message catalog) are its declarations: they are not left to specify.
   */
  type Sources = { sources: LiteralSource[]; owners: Map<string, { node: AnyNode; file: string }[]> }

  /** A body written inline: the property of the node's declaration, in the module of the graph that declares it. */
  const inlineSource = (root: string, info: StaticInfo, field: string): LiteralSource =>
    ({ key: JSON.stringify([info.file, info.line, field]), file: join(root, info.file), inline: { line: info.line, field } })

  /**
   * The code of each node, fingerprinted: its declaration as it is written, its values as it runs (the nodes it names, by
   * their reference; an undecided value left out) and the content of the files its bodies are written in. Evidence of
   * what a program built or checked carries the code that made it: when the code changes, it no longer holds.
   */
  function codeOf(root: string, nodes: AnyNode[], infos: Map<AnyNode, StaticInfo>): Map<AnyNode, string> {
    const code = new Map<AnyNode, string>()
    for (const n of nodes) {
      const info = infos.get(n)
      // The declared data: a compilation earlier in the process may have left a claim applied (it undoes it only when
      // the next one starts), and the code of a node is what is written, not what a claim made of it.
      code.set(n, deps.fingerprints.of([info?.sourceText, writtenOf(root, info)(meta(n).base ?? meta(n).data)]))
    }
    return code
  }

  /** A value as it is written: a node by its reference, a body in a file by the file's content. */
  function writtenOf(root: string, info: StaticInfo | undefined): (v: unknown) => unknown {
    const written = (v: unknown): unknown => {
      if (isNode(v)) return refOf(v)
      if (isFileBody(v)) {
        const path = info ? join(root, dirname(info.file), v.file) : v.file
        const file = driverFor(v.language)?.bodyFile?.(path) ?? path
        return existsSync(file) ? String(readFileSync(file, encodings.utf8)) : v.file
      }
      if (Array.isArray(v)) return v.map(written)
      if (v !== null && values.isObject(v)) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, written(x)]))
      return v
    }
    return written
  }

  /**
   * The parts of each node of the project a publication freezes (D1, since g108): each field its kind says changes
   * otherwise than in the code, and its statement when its kind says it is stated; each with the fingerprint of what is
   * written (a value, a body in a file by its content, a body written in place by its text with normalised spaces). A
   * field left out is a part too: writing it later changes what was published.
   */
  function partsOf(root: string, nodes: AnyNode[], infos: Map<AnyNode, StaticInfo>): Map<AnyNode, readonly FrozenPart[]> {
    const parts = new Map<AnyNode, readonly FrozenPart[]>()
    const { squeeze } = deps.texts
    // The parts the project publishes (since g165): those the parameters of its obligations that apply Published name,
    // by kind; every part when none does, or one gives no parameters.
    const family = new Set<string>(Object.values(PublishedFamily))
    const own = (n: AnyNode) => references.library(optional(meta(n).module)) === undefined
    const applying = nodes.filter((n) => own(n) && meta(n).def.name === KindName.obligation && family.has(refOf(meta(n).data[EdgeName.applies] as AnyNode)))
    const chosen = applying.map((o) => (meta(o).data[ObligationField.params] as { parts?: PublishedParts } | undefined)?.parts)
    const publishes = (kind: string, part: string) => deps.counts.isEmpty(chosen) || chosen.some((c) => deps.partPublished(c, kind, part))
    for (const n of nodes) {
      if (references.library(optional(meta(n).module)) !== undefined) continue
      const { def } = meta(n)
      const info = infos.get(n)
      const data = meta(n).base ?? meta(n).data
      const written = writtenOf(root, info)
      const frozen = (way: ChangeWay | undefined): way is ChangeWay => way !== undefined && way !== ChangeWay.code
      const fields = Object.entries(def.changes ?? {}).flatMap(([part, way]) => {
        if (!frozen(way) || !publishes(def.name, part)) return []
        const value = data[part]
        const text = info?.props[part]
        const as = values.isFunction(value) && text !== undefined ? squeeze(text) : written(value)
        return [{ part, way, fingerprint: deps.fingerprints.of(as) }]
      })
      const statement = frozen(def.statement) && publishes(def.name, DeclarationPart.statement)
        ? [{ part: DeclarationPart.statement, way: def.statement, fingerprint: deps.fingerprints.of([info?.title, info?.description]) }]
        : []
      const all = [...statement, ...fields]
      if (all.length) parts.set(n, all)
    }
    return parts
  }

  /**
   * Where each frozen part stands against what trame.lock says of its declaration (since g108): not published when it
   * says nothing; published in an earlier form when it holds the whole declaration's fingerprint, or not this part;
   * changed when the fingerprints differ.
   */
  function publicationOf(parts: readonly FrozenPart[], entry: LockEntry | undefined): PartPublication[] {
    return parts.map(({ part, way, fingerprint }) => {
      if (entry === undefined) return { part, way, state: PublicationState.unpublished }
      if (values.isText(entry)) return { part, way, state: PublicationState.outdated }
      const was = entry[part]
      const state = was === undefined ? PublicationState.outdated : was === fingerprint ? PublicationState.published : PublicationState.changed
      return { part, way, state }
    })
  }

  /** What trame.lock says of each declaration, by its reference: nothing when the project has no lock. */
  function lockOf(root: string): Record<string, LockEntry> | undefined {
    const file = join(root, deps.layout.lock)
    if (!existsSync(file)) return undefined
    return (JSON.parse(String(readFileSync(file, encodings.utf8))) as { published: Record<string, LockEntry> }).published
  }

  /** The bodies of the graph, by language: a file, or an inline property of a declaration. A shared body is listed once. */
  function bodiesOf(root: string, nodes: AnyNode[], infos: Map<AnyNode, StaticInfo>): Map<string, Sources> {
    const byLanguage = new Map<string, Sources>()
    for (const n of nodes) {
      const info = infos.get(n)
      if (!info) continue
      for (const [k, f] of Object.entries(meta(n).def.fields)) {
        if (f.type !== FieldType.body) continue
        const v = meta(n).data[k]
        let language: string, source: LiteralSource, file: string
        if (values.isFunction(v)) {
          language = graphDriver().language
          file = info.file
          source = inlineSource(root, info, k)
        } else if (isFileBody(v)) {
          language = v.language
          const path = join(root, dirname(info.file), v.file)
          const abs = driverFor(language)?.bodyFile?.(path) ?? path
          file = relative(root, abs)
          source = { key: abs, file: abs }
        } else continue
        const entry: Sources = byLanguage.get(language) ?? { sources: [], owners: new Map() }
        if (!entry.owners.has(source.key)) entry.sources.push(source)
        entry.owners.set(source.key, [...(entry.owners.get(source.key) ?? []), { node: n, file }])
        byLanguage.set(language, entry)
      }
    }
    return byLanguage
  }

  function readLiterals(root: string, byLanguage: Map<string, Sources>, infos: Map<AnyNode, StaticInfo>): Loaded["literals"] {
    const declaredBy = (n: AnyNode) => {
      const def = meta(n).def
      return def.declaresLiterals ? messages.literalDeclaredBy(def.label.one, infos.get(n)?.title ?? meta(n).id ?? def.label.one) : undefined
    }
    const out: Loaded["literals"] = new Map()
    for (const [language, { sources, owners }] of byLanguage) {
      const driver = driverFor(language)
      if (!driver?.literals) continue
      for (const [key, items] of driver.literals(sources)) {
        for (const { node, file } of owners.get(key) ?? []) {
          // A shared body may belong to a node that declares nothing: the items are copied, not changed.
          const by = declaredBy(node)
          const mineItems = by ? items.map((i) => (i.declaredBy ? i : { ...i, declaredBy: by })) : items
          out.set(node, [...(out.get(node) ?? []), { file, items: mineItems }])
        }
      }
    }
    return out
  }

  /**
   * What each node's bodies reach, and what each may do: a module as the platform's table says (all of it, or the name
   * imported), or as the package of the graph that names it declares; a host's global as the table says (all of it, or
   * the member read); an ECMAScript global nothing, but for the members and the constructions the table names. Nothing
   * known when nobody says.
   */
  function reachesOf(l: Loaded, nodes: readonly AnyNode[]): Map<AnyNode, Reach[]> {
    const { platform } = deps
    const part = (x: MayDo | undefined, name: string | undefined): readonly string[] | undefined =>
      x === undefined ? undefined : Array.isArray(x) ? x : name === undefined ? undefined : (x as Readonly<Record<string, readonly string[]>>)[name]
    const packages = new Map<string, readonly string[] | undefined>()
    for (const n of nodes) {
      if (meta(n).def.name !== KindName.package) continue
      // A package installed under another name (npm's alias, since g162) is imported by that name.
      const name = meta(n).data[PackageField.installedAs] ?? meta(n).data[PackageField.name]
      const declared = meta(n).data[PackageField.effects]
      if (values.isText(name)) packages.set(name, Array.isArray(declared) ? declared : undefined)
    }
    const ofPackage = (module: string): readonly string[] | undefined => {
      const name = [...packages.keys()].find((p) => module === p || module.startsWith(p + deps.specifiers.separator))
      return name === undefined ? undefined : packages.get(name)
    }
    const effectsOf = (r: Reached): readonly string[] | undefined => {
      if (r.module !== undefined) return part(platform.modules[r.module], r.name) ?? ofPackage(r.module)
      if (r.global === undefined) return undefined
      // A member of the global object is that global; the global object whole is everything, which nobody can promise.
      if (platform.globalObjects.includes(r.global)) return r.member === undefined ? undefined : part(platform.hosts[r.member], undefined)
      if (r.ecmaScript) return (r.constructed ? platform.constructed[r.global] : r.member === undefined ? undefined : platform.ecmaScript[r.global]?.[r.member]) ?? []
      return part(platform.hosts[r.global], r.member)
    }
    const out = new Map<AnyNode, Reach[]>()
    for (const [n, reached] of l.reaches ?? []) {
      out.set(n, reached.map((r) => ({ module: r.module, name: r.name, global: r.global, member: r.member, effects: effectsOf(r), where: r.where })))
    }
    return out
  }

  async function compile(root: string, today: string): Promise<Compiled> {
    return await compileAt(await load(root), today)
  }

  /**
   * Compiles the loaded graph at a date. Always starts again from the declarations: what a previous compilation
   * applied (claims, contests, repeals) is undone first.
   * Only one compilation lives at a time: its views read the nodes as it left them.
   * `evaluate: false`: without running the criteria or the scenarios (when only the values count). `keep: false`: what
   * its scenarios find is kept for this compilation only, nothing written beside the project (a project a library's
   * scenario compiles through the engine's API, which may sit in a frozen version, since g125).
   */
  async function compileAt(l: Loaded, today: string, opts: { evaluate?: boolean; asGiven?: boolean; keep?: boolean; measure?: boolean } = {}): Promise<Compiled> {
    const { modules, moduleTitle, nodes, infos, typeErrors, quantityErrors } = l
    for (const n of nodes) {
      const m = meta(n)
      if (m.base) m.data = cloneData(m.base)
      m.base = undefined
      m.amendedBy = undefined
      m.repealedBy = undefined
      m.contested = undefined
    }
    const diags: Diag[] = []
    const title = (n: AnyNode) => infos.get(n)?.title ?? meta(n).id ?? meta(n).def.label.one
    const error = (node: AnyNode, code: HoleCode, what: string, owner?: string) => diags.push({ severity: Severity.error, code, origin: Origin.graph, node, what, owner })

    for (const n of l.anonymous) {
      error(n, HoleCode.nodeUnnamed, messages.unnamedNode(meta(n).def.label.one))
    }

    /** Declared edges (read in the current data), then edges inferred from the code ("depends on"). */
    const buildEdges = (inactive: Set<AnyNode>, check: boolean): Edge[] => {
      const edges: Edge[] = []
      for (const n of nodes) {
        const { def, data } = meta(n)
        const active = !inactive.has(n)
        for (const [name, spec] of Object.entries(def.edges)) {
          const v = data[name]
          const targets = spec.mode === EdgeMode.many ? (Array.isArray(v) ? v : []) : v ? [v] : []
          if (check && !spec.optional && isEmpty(targets) && spec.mode === EdgeMode.one) {
            error(n, HoleCode.edgeMissing, messages.missingEdge(spec.label))
          }
          for (const t of targets) {
            if (!isNode(t)) continue
            edges.push({ from: n, to: t, name, label: spec.label, inverse: spec.inverse, inferred: false, derived: false, active })
            if (!check) continue
            const tk = meta(t).def.name
            if (!spec.targets.includes(tk) && !spec.targets.includes(AnyTarget)) {
              error(n, HoleCode.edgeWrongTarget, messages.wrongEdgeTarget(spec.label, [...spec.targets], tk))
            }
            if (!meta(t).id) error(n, HoleCode.edgeToUnnamed, messages.edgeToUnnamedNode(spec.label))
          }
        }
        // The named dependencies: one edge per parameter.
        for (const [k, f] of Object.entries(def.fields)) {
          if (f.type !== FieldType.deps) continue
          const v = data[k]
          if (!v || !values.isObject(v)) continue
          for (const [param, t] of Object.entries(v as Record<string, unknown>)) {
            // Its own code (since g169): the wiring gives it, no node does.
            if (isOwnCode(t)) continue
            if (!isNode(t)) {
              if (check) error(n, HoleCode.dependencyNotANode, messages.parameterNotANode(param))
              continue
            }
            edges.push({
              from: n, to: t, name: EdgeName.deps, label: messages.dependsOn(), inverse: messages.usedBy(),
              inferred: false, derived: false, active, param, stage: f.stage ?? Stage.execution,
            })
            if (check && !meta(t).id) error(n, HoleCode.dependencyUnnamed, messages.parameterToUnnamedNode(param))
          }
        }
      }
      for (const n of nodes) {
        const def = meta(n).def
        for (const r of infos.get(n)?.refs ?? []) {
          if (r.prop && r.prop in def.edges) continue // already declared
          // A body that names another node instead of receiving it as a parameter: a hidden dependency.
          if (check && r.prop && def.fields[r.prop]?.type === FieldType.body) {
            diags.push({ severity: Severity.error, code: HoleCode.dependencyHidden, origin: Origin.code, node: n, what: messages.hiddenDependency(references.identifier(r.target)) })
          }
          const target = nodes.find((x) => refOf(x) === r.target)
          if (!target || target === n) continue
          if (edges.some((e) => e.from === n && e.to === target)) continue
          // Named in a constant: the constant refines one of the target's.
          const refining = r.prop !== undefined && def.fields[r.prop]?.type === FieldType.constants
          edges.push({
            from: n, to: target, name: refining ? EdgeName.refines : EdgeName.uses,
            label: refining ? messages.refines() : messages.dependsOn(), inverse: refining ? messages.refinedBy() : messages.usedBy(),
            inferred: true, derived: false, active: !inactive.has(n),
          })
        }
      }
      return edges
    }

    // 2. Frozen graph: in force or not, then claims. -----------------------------------------
    const frozen = { moment: Moment.frozen, today, nodes, infos, installed: l.installed }
    const g0 = makeGraph({ ...frozen, edges: buildEdges(new Set(), false), inactive: new Set() })
    const inactive = new Set<AnyNode>()
    for (const n of nodes) {
      const def = meta(n).def
      if (!def.activeAt) continue
      const r = g0.track(() => def.activeAt!(g0.self(n) as never, g0))
      if (r.error instanceof Hole) continue // date not decided: it is considered in force
      if (r.error) error(n, HoleCode.kindHookFailed, messages.hookFailed(KindHook.activeAt, message(r.error)))
      else if (!r.value) inactive.add(n)
    }
    const frozenEdges = buildEdges(inactive, false)
    const g1 = makeGraph({ ...frozen, edges: frozenEdges, inactive })

    const claims: ClaimRecord[] = []
    for (const n of nodes) {
      const def = meta(n).def
      if (!def.claims) continue
      const r = g1.track(() => def.claims!(g1.self(n) as never, g1))
      if (r.error) {
        if (!(r.error instanceof Hole)) error(n, HoleCode.kindHookFailed, messages.hookFailed(KindHook.claims, message(r.error)))
        continue
      }
      for (const c of r.value ?? []) {
        if (!c.target) continue // missing edge: reported below
        const target = c.target.node
        if (!nodes.includes(target)) {
          error(n, HoleCode.claimOutsideGraph, messages.claimOutsideGraph())
          continue
        }
        const tdef = meta(target).def
        if (references.isWholeNode(c.path)) {
          if (c.value !== REMOVE) {
            error(n, HoleCode.claimWholeNode, messages.wholeNodeClaim(title(target)))
            continue
          }
        } else {
          const first = references.firstSegment(c.path)
          if (!(first in tdef.fields) && !(first in tdef.edges)) {
            error(n, HoleCode.claimUnknownPath, messages.unknownClaimPath(c.path, title(target)))
            continue
          }
        }
        claims.push({ by: n, target, path: c.path, value: c.value, active: !inactive.has(n) })
      }
    }

    // 3. Resolution, on the frozen graph: nothing is applied until everything is settled. ------
    const live = claims.filter((c) => c.active)
    const claimed = new Map<AnyNode, string[]>()
    for (const c of live) claimed.set(c.target, [...(claimed.get(c.target) ?? []), c.path])
    const g2 = makeGraph({ ...frozen, edges: frozenEdges, inactive, claimed })

    const plans: { group: ClaimRecord[]; record: ResolutionRecord }[] = []
    const derived: Edge[] = []
    for (const target of [...claimed.keys()].sort(byRef)) {
      for (const group of groupsOf(live.filter((c) => c.target === target))) {
        const claimants = uniq(group.map((c) => c.by)).sort(byRef)
        const record: ResolutionRecord = {
          target, paths: covering(group.map((c) => c.path)), claimants,
          outcome: ResolutionOutcome.applied, applied: claimants, replaced: [], reason: empty, because: [],
        }
        plans.push({ group, record })
        if (!several(claimants)) continue

        for (const [a, b] of pairs(claimants)) {
          if (!derived.some((e) => e.from === a && e.to === b)) {
            derived.push({ from: a, to: b, name: EdgeName.overlaps, label: messages.overlaps(), inverse: messages.overlappedBy(), inferred: false, derived: true, active: true })
          }
        }
        const contest = (reason: string, arbiter?: string) => {
          record.outcome = ResolutionOutcome.contested
          record.applied = []
          record.reason = reason
          record.arbiter = arbiter ?? ownerOf(target)
        }

        const defs = uniq(claimants.map((c) => meta(c).def))
        const [def] = defs
        if (several(defs) || !def.resolve) {
          contest(several(defs) ? messages.claimsOfSeveralKinds() : messages.kindCannotResolve(def.name))
          continue
        }
        const tv = g2.view(target)
        const sorted = [...group]
        const asClaims = (list: ClaimRecord[]) =>
          list.map((c) => ({ by: g2.view(c.by), target: tv, path: c.path, value: c.value }))
        // Law 6: the answer does not depend on the order of the claims. Both orders are tried.
        const runs = [sorted, [...sorted].reverse()].map((list) => g2.track(() => def.resolve!(tv, asClaims(list), g2)))
        const [first, second] = runs
        const reporter = head(claimants)!
        const failed = runs.find((r) => r.error)
        if (failed) {
          const e = failed.error
          if (e instanceof Hole) contest(messages.decisionMissingToResolve(e.label))
          else {
            if (e instanceof Contested) error(reporter, HoleCode.resolutionReadsContested, messages.resolutionReadsContested(def.name, e.message))
            else error(reporter, HoleCode.kindHookFailed, messages.hookFailed(KindHook.resolve, message(e)))
            contest(messages.resolutionFailed())
          }
          continue
        }
        const norm = (r: Resolution) => JSON.stringify(r.kind === ResolutionKind.apply
          ? { kind: r.kind, order: r.order.map((v) => v.ref), replaced: (r.replaced ?? []).map(([a, b]) => JSON.stringify([a.ref, b.ref])).sort() }
          : { kind: r.kind, arbiter: r.arbiter })
        if (norm(first.value!) !== norm(second.value!)) {
          error(reporter, HoleCode.resolutionOrderLaw, messages.orderLawBroken(def.name))
          contest(messages.resolutionDependsOnOrder())
          continue
        }
        const res = first.value!
        if (res.kind === ResolutionKind.apply) {
          // Law 7: the resolution returns only claims it was given.
          const outside = [...res.order, ...(res.replaced ?? []).flat()].filter((v) => !claimants.includes(v.node))
          const outsider = head(outside)
          if (outsider) {
            error(reporter, HoleCode.resolutionGivenLaw, messages.givenLawBroken(def.name, outsider.title))
            contest(messages.resolutionReturnedOutsider())
            continue
          }
          record.applied = uniq(res.order.map((v) => v.node))
          record.replaced = (res.replaced ?? []).map(([a, b]) => [a.node, b.node])
          record.reason = res.reason
        } else {
          contest(res.reason, res.arbiter)
        }
        record.because = [...first.reads].filter((n) => n !== target && !claimants.includes(n)).sort(byRef)
      }
    }

    // Application: the winners in the order returned; a contest leaves a hole.
    const apply = (c: ClaimRecord) => {
      const tm = meta(c.target)
      if (references.isWholeNode(c.path)) {
        tm.repealedBy = c.by
        return
      }
      tm.base ??= cloneData(tm.data)
      const previous = getPath(tm.data, c.path)
      let value = c.value
      const type = tm.def.fields[references.firstSegment(c.path)]?.type
      if (type === FieldType.fn && values.isFunction(value)) {
        const before = isHole(previous) ? () => { throw new Hole(c.target, c.path) } : previous
        value = (c.value as (p: unknown) => unknown)(before)
      }
      // A body stays as declared (inline, or in its file): wiring, and the program assembled, compose it with the
      // amendments of it, in the order they are applied here (since g105).
      // A part removed is gone from the value, not set to a mark (since g166: a removal).
      if (type !== FieldType.body) {
        if (value === REMOVE) unsetPath(tm.data, c.path)
        else setPath(tm.data, c.path, value)
      }
      const entry = (tm.amendedBy ??= []).find((a) => a.by === c.by)
      if (entry) entry.paths.push(c.path)
      else tm.amendedBy.push({ by: c.by, paths: [c.path] })
    }
    for (const { group, record } of plans) {
      const tm = meta(record.target)
      if (record.outcome === ResolutionOutcome.contested) {
        tm.contested ??= new Set()
        for (const p of record.paths) {
          tm.contested.add(p)
          if (references.isWholeNode(p)) continue // the repeal is contested: the node stays
          tm.base ??= cloneData(tm.data)
          setPath(tm.data, p, HOLE)
        }
        continue
      }
      for (const by of record.applied) {
        group.filter((c) => c.by === by).sort((a, b) => depth(a.path) - depth(b.path) || a.path.localeCompare(b.path)).forEach(apply)
      }
    }
    const resolutions = plans.map((p) => p.record)

    // 4. Consolidated graph. -------------------------------------------------------------------
    const edges = [...buildEdges(inactive, true), ...derived]
    const repealed = (n: AnyNode) => !!meta(n).repealedBy

    // Laws of the graph: no cycles, everything is connected to a root.
    const acyclic = new Set(kinds.flatMap((k) => Object.entries(k.edges).filter(([, e]) => e.acyclic).map(([name]) => name)))
    for (const name of acyclic) {
      const sub = edges.filter((e) => e.name === name)
      const [first] = sub
      const starts = deps.cycles.cycleStarts(nodes, (n) => sub.filter((e) => e.from === n).map((e) => e.to))
      for (const n of starts) error(n, HoleCode.edgeCycle, messages.cycleOnEdge(first.label))
    }
    if (kinds.some((k) => k.root)) {
      const reached = new Set(nodes.filter((n) => meta(n).def.root))
      const queue = [...reached]
      while (queue.length) {
        const n = queue.shift()!
        for (const e of edges) {
          if (e.derived) continue
          const next = e.from === n ? e.to : e.to === n ? e.from : undefined
          if (next && !reached.has(next)) {
            reached.add(next)
            queue.push(next)
          }
        }
      }
      for (const n of nodes) {
        if (!reached.has(n) && !repealed(n)) {
          diags.push({ severity: Severity.warning, code: HoleCode.notConnectedToRoot, origin: Origin.graph, node: n, what: messages.notConnectedToRoot(kinds.filter((k) => k.root).map((k) => k.label.one)) })
        }
      }
    }

    const blocked = new Map<string, Map<string, { what: Noun; of: AnyNode; count: number }>>()
    const results = new Map<AnyNode, unknown>()
    const effects = new Map<AnyNode, string[]>()
    const capabilities = new Map<AnyNode, Record<string, string[]>>()
    // Filled after the bodies are checked, before anything is run.
    const refused = new Set<AnyNode>()
    // The runs of the project: those of its scenarios already played, given back while what they read is as it was.
    // Left out of what they read: the files that are bodies of its nodes and the declarations of its nodes, told apart
    // by the code each run wires (of each module, what it holds besides its nodes is read in its place), and what the
    // project writes itself (its documents, its graph and snapshot, its programs, its evidence, its artefacts and
    // deliveries), which none of its runs reads. The prelude beside its kinds is read with them.
    const read = projectDirs(l.root)
    const { documents, graph, snapshot, output, evidence, prelude } = deps.layout
    const written = (kind: string, field: string) =>
      nodes.filter((n) => meta(n).def.name === kind).map((n) => meta(n).data[field]).filter(values.isText).map((path) => join(l.root, path))
    const left = new Set([
      ...[...l.bodies.values()].flat().filter((b) => !b.inline).map((b) => b.file),
      ...[documents, graph, snapshot, output, evidence].map((p) => join(l.root, p)),
      ...written(KindName.artifact, ArtifactField.path), ...written(KindName.delivery, DeliveryField.output),
      ...[...l.rests.keys()].map((file) => join(l.root, file)),
    ])
    const preludes = read.kinds.map((k) => join(dirname(k), prelude))
    const forgotten = new Map<string, unknown>()
    const kept = opts.keep === false
      ? { get: (key: string) => forgotten.get(key), set: (key: string, value: unknown) => void forgotten.set(key, value) }
      : deps.runs.open(l.root, [l.root, ...l.libraries.map((lib) => lib.root), ...read.kinds, ...read.views, ...preludes], left, l.rests)
    // Evidence counts from the day it was given: the graph compiled at an earlier date has not seen it yet.
    const given = new Map([...l.evidence].map(([ref, records]) => [ref, records.filter((e) => e.at <= today || e.at.startsWith(today))]))
    // The quantities of the graph, filled once their catalogs are wired (below): kinds write a value in its units.
    const quantities = new Map<string, CompiledQuantity>()
    // Where the frozen parts of each node stand against trame.lock, read again at each compilation (since g108).
    const lock = lockOf(l.root)
    const publication = new Map([...l.parts].map(([n, parts]) => [n, publicationOf(parts, lock?.[refOf(n)])]))
    // What each node's bodies reach: what the analysis of TypeScript found, and what a module asks a platform for when
    // its language says it by a query (Terraform's resources, since g144), added as its bodies are checked below.
    const reaches = reachesOf(l, nodes)
    // The branches of the product's code, classed as its bodies are checked below (since g155), each with what the
    // analysis found of it.
    const classedBranches = new Map<AnyNode, Branch[]>()
    const foundOf = new Map<Branch, BranchFound>()
    // Where the scenarios' measure counts, where the project is measured (since g156; since g158 the engine's measure
    // only): where each branch of the project's own code is reached and where each of its ways starts, each place once,
    // by its key.
    const ownCode = (n: AnyNode) => references.library(optional(meta(n).module)) === undefined && deps.code.kinds.includes(meta(n).def.name)
    const spotKey = (file: string, s: Spot) => JSON.stringify([file, s.line, s.column])
    const coverage = opts.measure
      ? { measure: deps.coverage, places: [] as CodePlace[], keys: [] as string[], counted: new Map<string, number>(), measured: false, byScenario: new Map<AnyNode, ReadonlySet<string>>() }
      : undefined
    const spotted = new Set<string>()
    for (const [n, byField] of coverage ? l.branches ?? [] : []) {
      if (!ownCode(n)) continue
      for (const b of Object.values(byField).flat()) {
        for (const s of [...(b.reached ? [b.reached] : []), ...(b.ways ?? [])]) {
          const key = spotKey(b.file, s)
          if (spotted.has(key)) continue
          spotted.add(key)
          coverage?.keys.push(key)
          coverage?.places.push({ file: resolve(l.root, b.file), line: s.line, column: s.column })
        }
      }
    }
    // The fingerprint each scenario's run is kept under, as it plays (since g158): what a measure holds for.
    const runKeys = new Map<AnyNode, string>()
    const state: GraphState = {
      moment: Moment.consolidated, today, nodes, edges, infos, inactive, results, effects, kept, asGiven: opts.asGiven, quantities, reaches,
      capabilities,
      wire: (deps, env, given) => wireDeps({ graph: g, root: l.root, today, refused }, deps, env, given),
      plan: (entries, env) => plan({ graph: g, root: l.root, today, refused }, entries, env),
      evidence: given, installed: l.installed, versions: l.versions, libraries: new Map(l.libraries.map((lib) => [lib.name, lib.version])), code: l.code,
      publication,
      languageCode: l.languageCode,
      preludeCode: l.preludeCode,
      engine: l.engine,
      branches: classedBranches,
      coverage,
      runKeys,
      onBlocked: (hole, what, of) => {
        const byKey = blocked.get(hole.key) ?? new Map()
        const k = JSON.stringify([what, of.ref])
        const cur = byKey.get(k) ?? { what, of: of.node, count: zero }
        cur.count++
        byKey.set(k, cur)
        blocked.set(hole.key, byKey)
      },
      onStatusError: (n, e) => error(n, HoleCode.kindHookFailed, messages.hookFailed(KindHook.status, e.message)),
    }
    const g: GraphImpl = makeGraph(state)
    // Effects: those of the node, plus those of everything it depends on at run time; of a dependency, what the node
    // uses of it when the engine can tell (the methods of a port its bodies call, since g82), all of it otherwise.
    const own = new Map<AnyNode, readonly string[]>()
    for (const n of nodes) {
      const def = meta(n).def
      try {
        own.set(n, def.effects ? def.effects(g.self(n) as never) : [])
      } catch (e) {
        if (!(e instanceof Hole)) error(n, HoleCode.kindHookFailed, messages.hookFailed(KindHook.effects, message(e)))
        own.set(n, [])
      }
    }
    /** What a node's bodies use of the dependency named `param`: nothing known when one body cannot tell. */
    const usedOf = (n: AnyNode, param: string): string[] | undefined => {
      const byProperty = l.uses?.get(n)
      if (!byProperty) return undefined
      const bodies = Object.entries(meta(n).def.fields).filter(([, f]) => f.type === FieldType.body && f.stage !== Stage.provisioning).map(([k]) => k)
      const lists = bodies.filter((k) => meta(n).data[k] !== undefined).map((k) => byProperty[k]?.[param])
      if (!lists.length || lists.some((x) => x === undefined)) return undefined
      return [...new Set(lists.flatMap((x) => x ?? []))]
    }
    /** Its own effects for these uses only. */
    const ownFor = (n: AnyNode, uses: readonly string[]): readonly string[] => {
      const def = meta(n).def
      try {
        return def.effects ? def.effects(g.self(n) as never, uses) : []
      } catch {
        return own.get(n) ?? []
      }
    }
    const visiting = new Set<AnyNode>()
    const throughDeps = new Map<AnyNode, string[]>()
    /** The effects that reach a node through its dependencies. */
    const depsEffectsOf = (n: AnyNode): string[] => {
      const known = throughDeps.get(n)
      if (known) return known
      if (visiting.has(n)) return []
      visiting.add(n)
      const set = new Set<string>()
      for (const e of edges) {
        if (e.from !== n || e.param === undefined || e.stage !== Stage.execution) continue
        const uses = usedOf(n, e.param)
        for (const x of uses === undefined ? effectsOf(e.to) : [...ownFor(e.to, uses), ...depsEffectsOf(e.to)]) set.add(x)
      }
      visiting.delete(n)
      const out = [...set]
      throughDeps.set(n, out)
      return out
    }
    const effectsOf = (n: AnyNode): string[] => {
      const known = effects.get(n)
      if (known) return known
      const out = [...new Set([...(own.get(n) ?? []), ...depsEffectsOf(n)])].sort()
      effects.set(n, out)
      return out
    }
    for (const n of nodes) effectsOf(n)
    // What each node may use of each port it depends on: the methods its bodies call, or all those of the contract.
    for (const e of edges) {
      if (e.param === undefined || e.stage !== Stage.execution || meta(e.to).def.name !== KindName.port) continue
      const members = usedOf(e.from, e.param) ?? l.infos.get(e.to)?.members
      if (!members) continue
      capabilities.set(e.from, { ...capabilities.get(e.from), [e.param]: members })
    }

    // Constants: each one has a value (a text or a number) and a meaning, and does not bear the name of a dependency.
    for (const n of nodes) {
      const { def, data } = meta(n)
      for (const [k, f] of Object.entries(def.fields)) {
        const v = data[k]
        if (f.type !== FieldType.constants || v === undefined) continue
        if (!v || !values.isObject(v) || isHole(v)) {
          error(n, HoleCode.constantsExpected, messages.constantsExpected(f.label ?? k))
          continue
        }
        const params = new Set(depsOf(n).map(([p]) => p))
        for (const [name, c] of Object.entries(v as Record<string, { value?: unknown; meaning?: unknown }>)) {
          const value = c && values.isObject(c) ? c.value : undefined
          const meaning = c && values.isObject(c) ? c.meaning : undefined
          if ((!values.isText(value) && !values.isNumber(value)) || !values.isText(meaning) || !meaning.trim()) {
            error(n, HoleCode.constantIncomplete, messages.constantNeedsValueAndMeaning(name))
          }
          if (params.has(name)) error(n, HoleCode.constantShadowsDependency, messages.constantNamedLikeDependency(name))
          // A refinement has the value of the constant it refines.
          const refined = c && values.isObject(c) ? (c as Constant).refines : undefined
          if (refined && constantsOf(refined.node)[refined.name] !== value) {
            error(n, HoleCode.refinementDiffers, messages.refinementDiffers(name, references.join([meta(refined.node).id ?? refined.name, refined.name])))
          }
        }
      }
    }

    // The body's contract (P4, since g144): how each language answers the checks every body owes, as the engine can keep
    // it. The language's own node says it where the project's graph holds one (a library's, at its version), or else the
    // engine's; an answer the engine cannot keep is an error of that node, and answers nothing.
    const everyCheck: readonly string[] = Object.values(BodyCheck)
    const contracts = new Map<string, { answered: ReadonlySet<string>; tag: string; owner?: string }>()
    const contractOf = (driver: Driver) => {
      const known = contracts.get(driver.language)
      if (known) return known
      const node = nodes.find((n) => meta(n).def.name === KindName.language && !repealed(n) && meta(n).data[LanguageField.tag] === driver.language)
      // The node's own queries and answers, read as declared; the grammar is the driver's, which reads the language.
      const data = node ? meta(node).data : undefined
      const declared = data?.[LanguageField.queries]
      const queries = values.isObject(declared)
        ? Object.fromEntries(Object.entries(declared as Record<string, unknown>).flatMap(([k, c]): [string, string][] => (values.isObject(c) && values.isText((c as Constant).value) ? [[k, String((c as Constant).value)]] : [])))
        : driver.description.queries
      const answers = data ? (values.isObject(data[LanguageField.answers]) ? (data[LanguageField.answers] as Record<string, unknown>) : {}) : (driver.description.answers ?? {})
      const description: LanguageDescription = { ...driver.description, queries, owner: node ? ownerOf(node) : driver.description.owner }
      // A grammar that does not load fails the language's examples, which the kind says: its queries are then not judged.
      let captured: ReadonlySet<string> | undefined
      try {
        captured = new Set(deps.drivers.captures(description))
      } catch {
        captured = undefined
      }
      const unkept = (check: string, way: unknown): string | undefined => {
        if (way === CheckAnswer.query) {
          const needed = (deps.answeredByQueries[check as BodyCheck] ?? []).map((key) => deps.captures[key])
          return captured === undefined || isEmpty(needed) || needed.some((name) => captured.has(name)) ? undefined : messages.answerByQueryUnkept(check, needed)
        }
        if (way === CheckAnswer.analysis) return deps.analyses[description.tag]?.includes(check as BodyCheck) ? undefined : messages.answerByAnalysisUnkept(check, description.tag)
        return messages.answerByToolUnkept(check)
      }
      const answered = new Set<string>()
      for (const [check, way] of Object.entries(answers)) {
        if (!everyCheck.includes(check)) continue
        const why = unkept(check, way)
        if (why === undefined) answered.add(check)
        else if (node) diags.push({ severity: Severity.error, code: HoleCode.answerUnkept, origin: Origin.code, node, what: why, owner: description.owner })
      }
      const contract = { answered, tag: description.tag, owner: description.owner }
      contracts.set(driver.language, contract)
      return contract
    }
    /** What a body's language leaves unanswered, on that body, to the language's owner. */
    const unanswered = (n: AnyNode, driver: Driver) => {
      const { answered, tag, owner } = contractOf(driver)
      const left = everyCheck.filter((c) => !answered.has(c))
      if (any(left)) diags.push({ severity: Severity.warning, code: HoleCode.checkUnanswered, origin: Origin.code, node: n, what: messages.checksUnanswered(tag, left), owner })
    }
    /**
     * The branches of a body of the product's code, classed by what the graph passes it (since g155), when its language
     * answers the check of branches: what each parameter brings, by the kind of its node and how the body reads it.
     */
    const branched = (n: AnyNode, driver: Driver, field: string, given: readonly [string, AnyNode][]) => {
      const found = l.branches?.get(n)?.[field]
      if (found === undefined || !deps.code.kinds.includes(meta(n).def.name) || !contractOf(driver).answered.has(BodyCheck.branches)) return
      const passed = new Map(given)
      // A writer (a syntax element an artefact is produced by) is given the settings of each artefact it writes, a
      // decision: what it reads of them is decided (since g167), and those decisions decide its branches.
      const settings = meta(n).def.name === KindName.syntax
        ? nodes.filter((a) => meta(a).def.name === KindName.artifact && meta(a).data[ArtifactEdge.producedBy] === n).flatMap((a) => {
          const s = meta(a).data[ArtifactEdge.settings]
          return isNode(s) ? [s] : []
        })
        : []
      const decidedArguments = new Set<number>(any(settings) ? [WriterArgument.settings] : [])
      const brings = (parameter: string, by: ParameterRead) => {
        const node = passed.get(parameter)
        if (node === undefined) return undefined
        const kind = meta(node).def.name
        return deps.classing.brought(kind, kind === KindName.port && isEmpty(own.get(node) ?? []), by)
      }
      const classed = found.map((b): Branch => {
        const { class: cls, test, decidedBy, byArguments } = deps.classing.classed(b, brings, decidedArguments)
        const branch: Branch = {
          file: b.file, line: b.line, form: b.form, test, class: cls, condition: b.condition,
          reads: [...decidedBy.flatMap((p) => passed.get(p) ?? []), ...(byArguments ? settings : [])],
        }
        foundOf.set(branch, b)
        return branch
      })
      classedBranches.set(n, [...(classedBranches.get(n) ?? []), ...classed])
    }
    /** What the graph passes a TypeScript body and it never refers to, when its language answers its parameters (since g144). */
    const neverUsed = (n: AnyNode, driver: Driver, field: string, passed: readonly string[]) => {
      const named = l.referenced?.get(n)?.[field]
      if (named === undefined || !contractOf(driver).answered.has(BodyCheck.parameters)) return
      // An edge of its kind passed with the dependencies (a syntax element's standard) is the kind's, not a choice to undo.
      for (const p of passed.filter((x) => !named.includes(x) && !(x in meta(n).def.edges))) {
        diags.push({ severity: Severity.warning, code: HoleCode.dependencyUnused, origin: Origin.code, node: n, what: messages.dependencyNeverUsed(p) })
      }
    }

    // Bodies: the driver of their language checks them, whether inline (TypeScript, the language of the graph) or in a file.
    for (const n of nodes) {
      const { def, data } = meta(n)
      for (const [k, f] of Object.entries(def.fields)) {
        const v = data[k]
        if (f.type === FieldType.body && values.isFunction(v)) {
          const info = l.infos.get(n)
          const deps = depsOf(n, f.stage ?? Stage.execution).map(([p]) => p)
          if (info) {
            for (const issue of graphDriver().check(inlineSource(l.root, info, k), { ambient: !!def.ambient, deps, root: l.root })) {
              diags.push({ severity: issue.severity, code: issue.code, origin: Origin.code, node: n, what: messages.inlineBodyIssue(issue.what) })
            }
            unanswered(n, graphDriver())
            neverUsed(n, graphDriver(), k, deps)
            branched(n, graphDriver(), k, depsOf(n, f.stage ?? Stage.execution))
          }
          continue
        }
        if (f.type !== FieldType.body || !isFileBody(v)) continue
        const driver = driverFor(v.language)
        if (!driver) {
          diags.push({ severity: Severity.warning, code: HoleCode.languageWithoutDriver, origin: Origin.code, node: n, what: messages.noDriverForLanguage(v.language) })
          continue
        }
        const file = bodyPath({ graph: g, root: l.root, today }, n, v)
        const given = depsOf(n, f.stage ?? Stage.execution)
        const deps = given.map(([p]) => p)
        // What the graph passes a body as values (a module's variables: decisions), for the types they declare (since g144).
        // Read as compiled, nothing wired: a check runs no code.
        const passed = Object.fromEntries(given.filter(([, node]) => meta(node).def.name === KindName.decision && !isHole(meta(node).data[DecisionField.value]))
          .map(([name, node]) => [name, meta(node).data[DecisionField.value]]))
        for (const issue of driver.check({ key: file, file }, { ambient: !!def.ambient, deps, passed, root: l.root })) {
          diags.push({ severity: issue.severity, code: issue.code, origin: Origin.code, node: n, what: messages.fileBodyIssue(v.file, issue.what) })
        }
        // What a module asks a platform for is what its node reaches, with what each may do (since g144).
        const asked = driver.asked?.({ key: file, file }) ?? []
        if (any(asked)) {
          reaches.set(n, [...(reaches.get(n) ?? []), ...asked.map((a): Reach => ({ global: a.name, effects: a.effects, where: positions.reference(relative(l.root, file), a.line) }))])
        }
        unanswered(n, driver)
        neverUsed(n, driver, k, deps)
        branched(n, driver, k, given)
      }
    }

    // A refused body (hidden dependency, access to the platform…) is never run, neither by a scenario nor at assembly.
    for (const d of diags) if (d.origin === Origin.code && d.severity === Severity.error && d.node) refused.add(d.node)

    // A node of a kind that is called (a requirement) and that has a body (its rule written as a body, which receives
    // its dependencies as parameters, since g79): wired here, in no environment, so that the node called (by acceptance
    // criteria, by a kind through its view) is the rule its dependencies make. What wiring meets (a value nobody decided,
    // a body refused) is thrown where the node is called, as reading that value would.
    for (const n of nodes) meta(n).give = undefined
    for (const n of nodes) {
      if (meta(n).def.callable === undefined || bodyOf(n) === undefined || repealed(n)) continue
      const name = refOf(n)
      let value: unknown
      let failure: unknown
      try {
        value = (await wireDeps({ graph: g, root: l.root, today, refused }, [{ name, node: n }], undefined))[name]
      } catch (e) {
        failure = e
      }
      meta(n).give = () => {
        if (failure !== undefined) throw failure
        return value
      }
    }

    // The quantities of the graph (since g80): each one's units, the largest first, and the messages of the catalog that
    // writes them, wired here; a document writes a value of a quantity in its units.
    for (const n of nodes) {
      if (meta(n).def.name !== KindName.quantity || repealed(n)) continue
      const v = g.view(n)
      const raw = v.field(QuantityField.units)
      const units = (values.isObject(raw) ? Object.entries(raw as Record<string, unknown>) : [])
        .flatMap(([name, factor]): [string, number][] => (values.isNumber(factor) ? [[name, factor]] : []))
        .sort(([, a], [, b]) => b - a)
      const catalog = g.from(v).out(QuantityEdge.written).first()
      let words: Record<string, unknown> = {}
      try {
        if (catalog) words = (await wireDeps({ graph: g, root: l.root, today, refused }, [{ name: catalog.ref, node: catalog.node }], undefined))[catalog.ref] as Record<string, unknown>
      } catch {
        // A catalog that cannot be wired writes nothing: the numbers are written alone, and its node says why.
      }
      quantities.set(v.ref, { units, words })
    }

    // A literal written in a body is an error: its value belongs in the graph, with its meaning (a standard, a decision,
    // a structure, a catalog). The text of a catalog is what the catalog declares. One error per node, with each place.
    // The body still runs: a literal hides a meaning, it does not reach the platform.
    for (const n of nodes) {
      const literals = (l.literals.get(n) ?? []).flatMap((x) => x.items.map((i) => ({ ...i, file: x.file }))).filter((i) => !i.declaredBy)
      if (any(literals)) diags.push({ severity: Severity.error, code: HoleCode.literalInBody, origin: Origin.code, node: n, what: messages.literalsInBody(literals.map((i) => ({ value: i.value, where: positions.reference(i.file, i.line) }))) })
    }
    // A branch that hides a strategy (since g155): one problem per node, with each place, as its class is refused. The body
    // still runs: a strategy hidden in it reaches nothing more.
    for (const [n, found] of classedBranches) {
      const byClass = new Map<string, Branch[]>()
      for (const b of found) byClass.set(b.class, [...(byClass.get(b.class) ?? []), b])
      for (const [cls, places] of byClass) {
        const severity = deps.classing.refusal(cls as Branch["class"])
        if (severity === undefined) continue
        diags.push({ severity, code: HoleCode.strategyHidden, origin: Origin.code, node: n, what: messages.strategyHidden(places.map((b) => ({ condition: b.condition, where: positions.reference(b.file, b.line) }))) })
      }
    }
    // A record of evidence changed after it was recorded is not counted: an error on the node it speaks of.
    for (const e of l.broken ?? []) {
      const n = nodes.find((x) => refOf(x) === e.node)
      const what = messages.sealBroken(e.source ?? empty, e.at, e.by)
      if (n) error(n, HoleCode.sealBroken, what)
      else diags.push({ severity: Severity.error, code: HoleCode.sealBroken, origin: Origin.graph, where: deps.layout.evidence, what })
    }
    // The same rule for the language the project writes: a value a kind or a view needs comes from the graph, through the
    // engine, and its words from its catalog. One error per file, with each place.
    for (const x of l.language) {
      diags.push({ severity: Severity.error, code: HoleCode.literalInLanguage, origin: Origin.code, where: x.file, what: messages.literalsInLanguage(x.file, x.items.map((i) => ({ value: i.value, where: positions.reference(x.file, i.line) }))) })
    }

    for (const n of nodes) {
      const def = meta(n).def
      if (!def.evaluate || repealed(n) || opts.evaluate === false) continue
      state.evaluating = n
      try {
        results.set(n, await def.evaluate(g.self(n) as never, g))
      } catch (e) {
        if (!(e instanceof Hole)) error(n, HoleCode.kindHookFailed, messages.hookFailed(KindHook.evaluate, message(e)))
      }
      state.evaluating = undefined
    }
    for (const n of nodes) g.status(n)

    // How the scenarios ran each branch of the project's own code that a scenario verifies (since g156), and the cases of
    // a rule (its criteria, the examples of a rule that constrains another, since g164) ran each branch of the rules they
    // play: as this compilation counted it, where the project is measured; elsewhere as the measure recorded of the code
    // as it is says it (since g158). A way nothing took, of a branch of a class the project asks it of, warns its owner;
    // code of such branches that no measure speaks of as it is waits for one, one warning to each owner.
    const measured: MeasuredNode[] = []
    const awaiting = new Map<string | undefined, AnyNode[]>()
    const nodeOf = new Map(nodes.map((n) => [refOf(n), n]))
    /** The fingerprint a measure of a node holds for: its code, and the run of each scenario that ran it, as it is kept. */
    const measuredCode = (n: AnyNode, scenarios: readonly string[]) => {
      const run = (ref: string) => {
        const s = nodeOf.get(ref)
        return s === undefined ? undefined : runKeys.get(s)
      }
      return deps.fingerprints.of([l.code.get(n), scenarios.map((ref) => [ref, run(ref)])])
    }
    /** The latest measure recorded of a node at the day compiled, when it speaks of its code as it is. */
    const recorded = (n: AnyNode) => {
      const ref = refOf(n)
      const last = deps.sequences.last((l.measures ?? []).filter((e) => e.node === ref && e.at <= today).sort((a, b) => a.at.localeCompare(b.at)))
      if (last === undefined) return undefined
      return opts.asGiven || last.fingerprint === measuredCode(n, last.scenarios ?? []) ? last.ran ?? [] : undefined
    }
    const placeOf = (r: { line: number; column: number }) => JSON.stringify([r.line, r.column])
    /** Whether something runs a node of code to check it: a scenario that verifies it, or the cases of a rule it is. */
    const runToCheck = (v: View) =>
      g.from(v).in(EdgeName.verifies).where((s) => s.kind === KindName.scenario).exists() || g.from(v).in(EdgeName.accepts).exists()
      || g.from(v).in(EdgeName.constrains).where((c) => c.kind === KindName.requirement).exists()
      || (v.kind === KindName.requirement && g.from(v).out(EdgeName.constrains).exists())
      // A syntax element plays its examples, its cases (since g167).
      || v.kind === KindName.syntax
    for (const [n, found] of classedBranches) {
      if (!ownCode(n) || !runToCheck(g.view(n))) continue
      // As this compilation counted it: each branch whose places are known, and the scenarios that counted one of them.
      let ran: readonly BranchRan[] | undefined
      if (coverage?.measured) {
        const fresh: MeasuredBranch[] = []
        const keys = new Set<string>()
        for (const b of found) {
          const f = foundOf.get(b)
          if (!f?.reached) continue
          const r = deps.classing.ran(f, (s) => coverage.counted.get(spotKey(f.file, s)) ?? zero)
          for (const s of [f.reached, ...(f.ways ?? [])]) keys.add(spotKey(f.file, s))
          if (!r) continue
          fresh.push({
            line: f.reached.line, column: f.reached.column, run: r.run, left: r.left.map((s) => deps.counts.next(s.line)), ...(r.unwrittenLeft ? { unwrittenLeft: r.unwrittenLeft } : {}),
            condition: b.condition, file: b.file, at: b.line, class: b.class, asked: deps.classing.untested(b.class) !== undefined,
          })
        }
        const scenarios = [...coverage.byScenario].filter(([, counted]) => [...keys].some((k) => counted.has(k))).map(([s]) => refOf(s)).sort()
        measured.push({ node: refOf(n), title: title(n), ...(values.isText(ownerOf(n)) ? { owner: ownerOf(n) } : {}), fingerprint: measuredCode(n, scenarios), scenarios, branches: fresh })
        ran = fresh
      } else ran = recorded(n)
      const asked = found.filter((b) => deps.classing.untested(b.class) !== undefined)
      if (ran === undefined) {
        if (any(asked)) awaiting.set(ownerOf(n), [...(awaiting.get(ownerOf(n)) ?? []), n])
        continue
      }
      const byPlace = new Map(ran.map((r) => [placeOf(r), r]))
      const left: { condition: string; where: string; left: string }[] = []
      let severity: Severity | undefined
      for (const b of found) {
        const reached = foundOf.get(b)?.reached
        const r = reached && byPlace.get(placeOf(reached))
        if (!r) continue
        b.run = r.run
        const severityAsked = deps.classing.untested(b.class)
        if (r.run === BranchRun.both || severityAsked === undefined) continue
        severity = severityAsked
        left.push({
          condition: b.condition, where: positions.reference(b.file, b.line),
          left: r.run === BranchRun.never ? messages.branchNeverRun() : messages.branchWaysLeft([...r.left], r.unwrittenLeft === true),
        })
      }
      if (severity !== undefined && any(left)) diags.push({ severity, code: HoleCode.branchUntested, origin: Origin.code, node: n, what: messages.branchUntested(left) })
    }
    for (const [owner, waiting] of awaiting) {
      const [first] = waiting
      const severity = deps.classing.untested(head(classedBranches.get(first!) ?? [])?.class ?? BranchClass.rule)
      if (severity === undefined) continue
      diags.push({ severity, code: HoleCode.coverageAwaited, origin: Origin.code, where: deps.layout.evidence, what: messages.coverageAwaited(waiting.length), ...(owner === undefined ? {} : { owner }) })
    }

    // Holes: values to decide, contested claims, then those of each kind. ---------------------
    const effectOf = (n: AnyNode, paths: string[]): string | undefined => {
      const keys = paths.map((p) => (references.isWholeNode(p) ? refOf(n) : references.join([refOf(n), p])))
      const hits = [...blocked].filter(([k]) => keys.some((x) => references.within(k, x))).flatMap(([, m]) => [...m.values()])
      if (hits.length) return messages.blocks(hits.map((b) => ({ count: b.count, what: b.what, of: title(b.of) })))
      const dependents = uniq(edges.filter((e) => e.to === n && !e.derived).map((e) => e.from))
      return dependents.length ? messages.concerns(dependents.map(title)) : undefined
    }

    for (const n of nodes) {
      const { def, data, contested } = meta(n)
      if (repealed(n)) continue
      const isContested = (path: string) => [...(contested ?? [])].some((p) => overlaps(p, path))
      const todo: string[] = []
      const scan = (v: unknown, path: string) => {
        if (isHole(v)) {
          if (!isContested(path)) todo.push(path)
        } else if (v !== null && values.isObject(v) && !isNode(v) && !Array.isArray(v)) {
          for (const [k, x] of Object.entries(v)) scan(x, references.join([path, k]))
        }
      }
      for (const [k, f] of Object.entries(def.fields)) if (f.type !== FieldType.patch) scan(data[k], k)
      for (const path of todo) {
        const [first, ...rest] = references.segments(path)
        const forCase = rest.length ? references.join(rest) : undefined
        const what = first === def.main || first === def.callable
          ? messages.decide(title(n), undefined, forCase)
          : messages.decide(title(n), def.fields[first]?.label ?? first, forCase)
        diags.push({ severity: Severity.blocking, code: HoleCode.valueUndecided, origin: Origin.value, node: n, what, owner: ownerOf(n), effect: effectOf(n, [path]) })
      }
    }

    for (const r of resolutions.filter((x) => x.outcome === ResolutionOutcome.contested)) {
      const paths = r.paths.map((p) => (references.isWholeNode(p) ? messages.wholeNode() : p))
      diags.push({
        severity: Severity.blocking,
        code: HoleCode.claimsContested,
        origin: Origin.resolution,
        node: r.target,
        what: messages.settle(title(r.target), paths, r.claimants.map((c) => ({ title: title(c), owner: ownerOf(c) }))),
        owner: r.arbiter ?? ownerOf(r.target),
        effect: effectOf(r.target, r.paths) ?? r.reason,
      })
    }

    for (const n of nodes) {
      const def = meta(n).def
      if (!def.holes || repealed(n)) continue
      let list: HoleSpec[] = []
      try {
        list = def.holes(g.self(n) as never, g).filter((x): x is HoleSpec => !!x)
      } catch (e) {
        if (!(e instanceof Hole)) error(n, HoleCode.kindHookFailed, messages.hookFailed(KindHook.holes, message(e)))
      }
      for (const x of list) {
        const on = x.on ? x.on.node : n
        diags.push({ severity: x.severity, code: x.code, origin: Origin.kind, node: on, by: n, what: x.what, owner: x.owner ?? ownerOf(on) ?? ownerOf(n), effect: x.effect })
      }
    }

    // What is the project's own, and what each library keeps: its nodes, the edges that leave them, their issues.
    const libraryOf = (n: AnyNode) => references.library(optional(meta(n).module))
    // An issue belongs to whoever raised it: a rule of the project that judges a library's node raises the project's.
    const ofDiag = (d: Diag) => {
      const module = d.by ? meta(d.by).module : moduleOf(d)
      return module === undefined ? undefined : references.library(module)
    }

    // Who acts is declared (C4, since g113): each owner of the project's nodes names an actor the graph declares, its own
    // or a library's; a project that declares none is told so once, and its owners are not checked.
    const handles = new Set(g.all(KindName.actor).nodes().map((v) => v.field(ActorField.handle)).filter(deps.values.isText))
    const ownNodes = nodes.filter((n) => libraryOf(n) === undefined)
    if (deps.counts.isEmpty(handles)) {
      if (deps.counts.any(ownNodes)) diags.push({ severity: Severity.warning, code: HoleCode.actorsUndeclared, origin: Origin.graph, where: deps.layout.configuration, what: messages.actorsUndeclared() })
    } else {
      for (const n of ownNodes) {
        const owner = ownerOf(n)
        if (deps.values.isText(owner) && !handles.has(owner)) {
          diags.push({ severity: Severity.error, code: HoleCode.ownerUndeclared, origin: Origin.graph, node: n, what: messages.ownerUndeclared(owner), owner })
        }
      }
    }

    // A project judges harder than the language, never softer (C4, since g112): the realization of std's port Hardening
    // a binding chooses where the project's build evaluates gives each of its own problems a severity; the engine keeps
    // the harder of the two, and says when a way would have lowered one. Without such a choice, the language judges.
    // The project's own choice only: a realization of the port that a binding of the project chooses where its build
    // evaluates (a library's choices are its own, in its own environments).
    const evaluating = g.all(KindName.environment).where((e) => e.library === undefined && e.field(EnvironmentField.evaluates) === true).first()
    // The port wherever the project's graph holds it (since g143): std's until 0.35.0, the judgment library's since.
    const hardening = new Set<string>(Object.values(JudgmentPort))
    const chosen = evaluating ? g.all(KindName.binding)
      .where((b) => b.library === undefined && g.from(b).out(EdgeName.environments).where((e) => e.ref === evaluating.ref).exists()).nodes()
      .flatMap((b) => g.from(b).out(BindingEdge.chooses).where((r) => g.from(r).out(EdgeName.implements).where((p) => hardening.has(p.ref)).exists()).nodes())
      : []
    // What goes wrong with the way a project judges is the project's: on no node of the library that offers the port.
    const misjudged = (code: HoleCode, what: string) =>
      diags.push({ severity: Severity.error, code, origin: Origin.graph, where: JudgmentPort.hardening, what })
    const [strategy] = chosen
    if (evaluating && strategy) {
      let judge: Judge | undefined
      try {
        judge = (await g.wire([{ name: JudgmentPort.hardening, node: strategy }], evaluating))[JudgmentPort.hardening] as Judge
      } catch (e) {
        misjudged(HoleCode.hardeningFailed, messages.hardeningFailed(message(e)))
      }
      const own = diags.filter((d) => ofDiag(d) === undefined)
      const found = judge ? deps.judged(own, judge, (d) => ({ kind: d.node && meta(d.node).def.name, module: moduleOf(d) })) : []
      for (const m of found) misjudged(m.code, m.what)
    }

    diags.sort((a, b) => deps.severityOrder(a.severity) - deps.severityOrder(b.severity))
    const isOwn = (n: AnyNode) => libraryOf(n) === undefined
    return {
      today, modules, moduleTitle, graph: g, typeErrors, quantityErrors, quantities, language: l.language, parts: l.parts, publication,
      ...(coverage ? { measured } : {}),
      nodes: nodes.filter(isOwn),
      edges: edges.filter((e) => isOwn(e.from)),
      diags: diags.filter((d) => ofDiag(d) === undefined),
      claims: claims.filter((x) => isOwn(x.by) || isOwn(x.target)),
      resolutions: resolutions.filter((r) => isOwn(r.target)),
      literals: new Map([...l.literals].filter(([n]) => isOwn(n))),
      libraries: l.libraries.map((lib) => ({
        ...lib,
        nodes: nodes.filter((n) => libraryOf(n) === lib.name),
        edges: edges.filter((e) => libraryOf(e.from) === lib.name),
        diags: diags.filter((d) => ofDiag(d) === lib.name),
      })),
    }
  }

  /**
   * Another project read apart (since g177): what reading it leads Node.js by, its names, is given back after `work`, so
   * that the project being compiled keeps its own (std's page, bundled after its scenarios read another project, found no
   * #documents/browser on a runner).
   */
  const apart = <T>(work: () => Promise<T>): Promise<T> => loader.apart(work)

  return { moduleOf, loadKinds, load, apart, loadEvidence, readEvidence, compile, compileAt }
}

export type Api = ReturnType<typeof body>
export default body
