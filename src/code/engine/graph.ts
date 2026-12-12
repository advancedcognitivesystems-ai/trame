// The traversal API: the only way to read the graph.
// The kernel builds a Graph at each moment of the compilation (frozen, then consolidated)
// and passes it to the functions of the kinds. Every read goes through a view, and can be recorded.

import type { Prelude } from "../../architecture"
import type { Hole } from "#trame/internal"
import { Direction, EdgeMode, Moment, Stage, Status } from "../../../trame/kernel"
import type { AnyNode, View, Q, Graph, EdgeInfo, StaticInfo, Evidence, Reach, SelfOf, Fields, Edges, ProvidedBy, WireMode, Lib, Noun, PartPublication, BranchInfo } from "../../../trame/kernel"
import type { CodeCoverage, CodePlace } from "../../architecture"
import type { CompilerMessages } from "../../messages"
import type { Dates, Lists } from "#documents/language"
import type { Layout } from "../../architecture"
import type { ReferenceSyntax } from "#std/engine"
import type { Counts, Sequences, Texts, ValueTypes } from "#std/algebra"
import type { LanguageSettings } from "../../documents"
import type { Punctuation } from "#documents/language"
import type { StructureDraws } from "../../product"
import type { Iso8601 } from "#std/measures"
import type { TextFile } from "#std/text"
import type { Api as GeneratorApi } from "./generator"
import type { Fingerprints, References } from "../../engine"
import type { VersionOrder } from "../../packages"
import type { VisibleText } from "../../documents"
import type { Units } from "#documents/language"

export interface Edge {
  from: AnyNode
  to: AnyNode
  name: string
  label: string
  inverse: string
  /** Inferred from the code (a reference), not declared. */
  inferred: boolean
  /** Computed by the kernel (two claims that overlap). */
  derived: boolean
  /** False for an edge that leaves a node not in force. */
  active: boolean
  /** For a named dependency: the name of the parameter, and what it serves (execution or provisioning). */
  param?: string
  stage?: Stage
}

/** A branch of a body, classed (since g155): the nodes whose values decide it, before they are views. */
export type Branch = Omit<BranchInfo, "node" | "reads"> & { reads: AnyNode[] }

export interface GraphState {
  moment: Moment
  today: string
  nodes: AnyNode[]
  edges: Edge[]
  infos: Map<AnyNode, StaticInfo>
  inactive: Set<AnyNode>
  /** Frozen graph: the claimed paths, hence being resolved. */
  claimed?: Map<AnyNode, string[]>
  results?: Map<AnyNode, unknown>
  evidence?: Map<string, Evidence[]>
  /** The versions of the packages installed in the project, by name (its lockfile). */
  installed?: Map<string, string>
  /** The libraries the project imports, by name, with the version each is frozen at (none: imported as it is). */
  libraries?: Map<string, string | undefined>
  /** The versions the origin of each package reference holds, by the reference (since g100). */
  versions?: Map<string, readonly string[]>
  /** The fingerprint of each node's code: its declaration as it runs, and the files its bodies are written in. */
  code?: Map<AnyNode, string>
  /** The fingerprint of the kinds and views the project writes itself (since g105). */
  languageCode?: string
  /** The fingerprint of the prelude the kinds run on (since g169): part of a body's own code. */
  preludeCode?: string
  /** Where the frozen parts of each node of the project stand against trame.lock (since g108). */
  publication?: Map<AnyNode, readonly PartPublication[]>
  /** The fingerprint of the engine the project pins, when its generation records it. */
  engine?: string
  /** The branches of each node's bodies, classed (since g155): filled as the bodies are checked. */
  branches?: Map<AnyNode, Branch[]>
  /**
   * What measures the code a scenario runs, the places it counts (each by its key: its file from the root, its line,
   * its column), what the scenarios counted there so far, and whether anything measured (since g156); the places each
   * scenario counted (since g158), and each node that played a rule's cases (since g164). Only where the project is
   * measured (since g158: the engine's measure).
   */
  coverage?: {
    measure: CodeCoverage; places: readonly CodePlace[]; keys: readonly string[]; counted: Map<string, number>; measured: boolean
    byScenario: Map<AnyNode, ReadonlySet<string>>
  }
  /** The node being evaluated, while it is (since g158): a scenario played is told apart by it, a rule's cases too (g164). */
  evaluating?: AnyNode
  /** The fingerprint each scenario's run is kept under, once played (since g158): what a measure of it holds for. */
  runKeys?: Map<AnyNode, string>
  /** Where the runs of the project are kept: in the process, or beyond it while its files are as they were. */
  kept?: { get(key: string): unknown; set(key: string, value: unknown): void }
  /** Compiled at a day before today: evidence is judged as it was given. */
  asGiven?: boolean
  /** The quantities of the graph, filled once compiled (their catalogs are wired then): how a value is written. */
  quantities?: Map<string, { units: [string, number][]; words: Record<string, unknown> }>
  onBlocked?: (hole: Hole, what: Noun, of: View) => void
  onStatusError?: (n: AnyNode, e: Error) => void
  /** Consolidated graph: the effects of each node (its own and those of its dependencies). */
  effects?: Map<AnyNode, string[]>
  /** What each node's bodies reach outside them, and what each may do (since g83). */
  reaches?: Map<AnyNode, Reach[]>
  /**
   * What each node may use of each port it depends on, by parameter (since g83): the methods its bodies call, or all
   * those of the contract. Wiring hands it an object that has only those.
   */
  capabilities?: Map<AnyNode, Record<string, string[]>>
  /** Consolidated graph: wires dependencies in an environment. */
  wire?: (deps: { name: string; node: AnyNode }[], env: AnyNode | undefined, given?: readonly { node: AnyNode; value: unknown }[]) => Promise<Record<string, unknown>>
  plan?: (entries: AnyNode[], env: AnyNode | undefined) => { steps: { name: string; node: AnyNode; how: WireMode; deps: { param: string; name: string }[]; via: AnyNode[] }[]; errors: string[] }
}

export type AnySelf = SelfOf<Fields, Edges>

export interface Tracked<T> {
  value?: T
  error?: unknown
  reads: Set<AnyNode>
}

/** What the kernel sees in addition to the public API. */
export interface GraphImpl extends Graph {
  readonly state: GraphState
  self(n: AnyNode): AnySelf
  status(n: AnyNode): Status | undefined
  /** Runs `fn` and records each node it reads. */
  track<T>(fn: () => T): Tracked<T>
}

export interface Deps {
  prelude: Prelude
  syntax: ProvidedBy<typeof ReferenceSyntax>
  counts: ProvidedBy<typeof Counts>
  sequences: ProvidedBy<typeof Sequences>
  texts: ProvidedBy<typeof Texts>
  messages: ProvidedBy<typeof CompilerMessages>
  // What the graph gives the kinds and the views.
  values: ProvidedBy<typeof ValueTypes>
  lists: ProvidedBy<typeof Lists>
  punctuation: ProvidedBy<typeof Punctuation>
  positions: { reference(file: string, line: number): string }
  references: ProvidedBy<typeof References>
  iso: ProvidedBy<typeof Iso8601>
  dates: ProvidedBy<typeof Dates>
  file: ProvidedBy<typeof TextFile>
  settings: ProvidedBy<typeof LanguageSettings>
  generator: GeneratorApi
  structureDraws: ProvidedBy<typeof StructureDraws>
  layout: Layout
  typescript: { tag: string }
  versions: ProvidedBy<typeof VersionOrder>
  units: ProvidedBy<typeof Units>
  visible: ProvidedBy<typeof VisibleText>
  fingerprints: ProvidedBy<typeof Fingerprints>
}

const body = (deps: Deps) => {
  const { meta, isNode, refOf, ownerOf, guard, getPath, overlaps, Hole, Contested, RESERVED } = deps.prelude.internal
  const { messages } = deps
  const { wholeNode } = deps.syntax
  const { any, several, zero } = deps.counts
  const { head } = deps.sequences
  const { optional } = deps.texts

  const toNode = (x: View | AnyNode): AnyNode => (isNode(x) ? x : (x as View).node)

  /** What every graph gives the kinds and the views: the graph's structures, lists, punctuation and settings. */
  const calendarDate = new RegExp(deps.iso.calendarDate)
  const lib: Lib = {
    values: deps.values,
    counts: deps.counts,
    sequences: deps.sequences,
    texts: deps.texts,
    lists: deps.lists,
    punctuation: deps.punctuation,
    positions: deps.positions,
    references: deps.references,
    dates: { isCalendarDate: (text) => calendarDate.test(text), format: deps.dates.format },
    file: deps.file,
    settings: deps.settings,
    draws: { generator: deps.generator.prng, integer: deps.generator.integer, structures: deps.structureDraws },
    layout: deps.layout,
    declarations: { language: deps.typescript.tag },
    versions: { compare: deps.versions.compare, below: deps.versions.below },
    units: deps.units,
    shown: deps.visible,
    fingerprint: deps.fingerprints.of,
  }

  function makeGraph(st: GraphState): GraphImpl {
    /** A run kept: given back as it was kept, computed and kept otherwise (when what it found may be kept). */
    const keptRun = async <T,>(parts: readonly unknown[], compute: () => Promise<T>, keep: (result: T) => boolean): Promise<T> => {
      const store = st.kept
      if (!store) return compute()
      const key = deps.fingerprints.of(parts)
      const known = store.get(key)
      if (known !== undefined) return known as T
      const found = await compute()
      if (keep(found)) store.set(key, found)
      return found
    }
    const frozen = st.moment === Moment.frozen
    let reads: Set<AnyNode> | undefined
    const touch = (n: AnyNode) => reads?.add(n)

    // The edges each node leaves, reaches and touches, in the order of the graph: a query steps through a node's own
    // edges instead of reading them all. Made once, again only if the list of edges grew.
    let indexed: number | undefined
    const leaving = new Map<AnyNode, Edge[]>()
    const reaching = new Map<AnyNode, Edge[]>()
    const touching = new Map<AnyNode, Edge[]>()
    const index = () => {
      if (indexed === st.edges.length) return
      for (const m of [leaving, reaching, touching]) m.clear()
      const add = (m: Map<AnyNode, Edge[]>, n: AnyNode, e: Edge) => void (m.get(n)?.push(e) ?? m.set(n, [e]))
      for (const e of st.edges) {
        add(leaving, e.from, e)
        add(reaching, e.to, e)
        add(touching, e.from, e)
        if (e.to !== e.from) add(touching, e.to, e)
      }
      indexed = st.edges.length
    }
    const leaves = (n: AnyNode): Edge[] => (index(), leaving.get(n) ?? [])
    const reaches = (n: AnyNode): Edge[] => (index(), reaching.get(n) ?? [])
    const touches = (n: AnyNode): Edge[] => (index(), touching.get(n) ?? [])

    const ownerKey = (n: AnyNode) => {
      const fields = meta(n).def.fields
      return Object.keys(fields).find((k) => fields[k].owner)
    }
    const checkClaimed = (n: AnyNode, path: string) => {
      if (frozen && st.claimed?.get(n)?.some((p) => overlaps(p, path))) throw new Contested(n, path)
    }

    // Views ----------------------------------------------------------------------

    const views = new Map<AnyNode, View>()
    const view = (n: AnyNode): View => {
      const cached = views.get(n)
      if (cached) return cached
      const m = meta(n)
      const t = () => touch(n)
      const v: View = {
        get node() { t(); return n },
        get ref() { t(); return refOf(n) },
        get id() { t(); return optional(m.id) },
        get kind() { t(); return m.def.name },
        get module() { t(); return optional(m.module) },
        get library() { t(); return deps.references.library(optional(m.module)) },
        get title() { t(); return st.infos.get(n)?.title ?? m.id ?? m.def.label.one },
        get owner() {
          t()
          const k = ownerKey(n)
          if (k) checkClaimed(n, k)
          return ownerOf(n)
        },
        get active() { t(); return !st.inactive.has(n) },
        get status() { t(); return status(n) },
        get decl() { t(); return st.infos.get(n) },
        get evidence() { t(); return st.evidence?.get(refOf(n)) ?? [] },
        get amendedBy() {
          t()
          return frozen ? [] : (m.amendedBy ?? []).map((a) => ({ by: view(a.by), paths: [...a.paths] }))
        },
        get repealedBy() { t(); return !frozen && m.repealedBy ? view(m.repealedBy) : undefined },
        get contested() { t(); return frozen ? [] : [...(m.contested ?? [])] },
        field(path: string) {
          t()
          checkClaimed(n, path)
          return getPath(m.data, path)
        },
        base(path: string) {
          t()
          return getPath(m.base ?? m.data, path)
        },
        fieldInfo(name: string) {
          const f = m.def.fields[name]
          return f ? { type: f.type, label: f.label, role: f.role, stage: f.stage, changes: m.def.changes?.[name] } : undefined
        },
        get dependencies() {
          t()
          return leaves(n)
            .filter((e) => e.param !== undefined)
            .map((e) => (touch(e.to), { name: e.param!, node: view(e.to), stage: e.stage ?? Stage.execution }))
        },
        get effects() { t(); return [...(st.effects?.get(n) ?? [])] },
        reaches() {
          t()
          return [...(st.reaches?.get(n) ?? [])]
        },
        result<T>() {
          t()
          return st.results?.get(n) as T | undefined
        },
        given() {
          t()
          return m.give?.()
        },
        quantityOf(field: string) {
          t()
          return st.infos.get(n)?.quantities?.[field]
        },
      }
      Object.freeze(v)
      views.set(n, v)
      return v
    }

    // What a kind sees of its own nodes: the view, plus its fields and its edges.
    const selves = new Map<AnyNode, AnySelf>()
    const self = (n: AnyNode): AnySelf => {
      const cached = selves.get(n)
      if (cached) return cached
      const m = meta(n)
      const s = Object.create(view(n)) as Record<string, unknown>
      for (const k of Object.keys(m.def.fields)) {
        if (RESERVED.has(k)) continue // refused by the laws
        Object.defineProperty(s, k, {
          get: () => {
            touch(n)
            checkClaimed(n, k)
            if (!frozen && m.repealedBy) throw new Hole(n, wholeNode)
            return guard(m.data[k], n, k)
          },
          enumerable: true,
        })
      }
      for (const [k, e] of Object.entries(m.def.edges)) {
        if (RESERVED.has(k) || Object.hasOwn(s, k)) continue // a field of the same name (the owner) comes first
        Object.defineProperty(s, k, {
          get: () => {
            touch(n)
            checkClaimed(n, k)
            const v = m.data[k]
            if (e.mode === EdgeMode.many) return (Array.isArray(v) ? v : []).filter(isNode).map(view)
            return isNode(v) ? view(v) : undefined
          },
          enumerable: true,
        })
      }
      Object.freeze(s)
      selves.set(n, s as unknown as AnySelf)
      return s as unknown as AnySelf
    }

    // Statuses -------------------------------------------------------------------

    const memo = new Map<AnyNode, Status | undefined>()
    const computing = new Set<AnyNode>()
    const status = (n: AnyNode): Status | undefined => {
      if (frozen) return undefined
      if (memo.has(n)) return memo.get(n)
      const m = meta(n)
      if (!m.def.status || m.repealedBy) {
        memo.set(n, undefined)
        return undefined
      }
      if (computing.has(n)) return Status.unknown // circular dependency: we do not know
      computing.add(n)
      let s: Status | undefined
      try {
        s = m.def.status(self(n) as never, g)
      } catch (e) {
        if (e instanceof Hole) s = Status.blocked
        else {
          st.onStatusError?.(n, e as Error)
          s = Status.unknown
        }
      }
      computing.delete(n)
      memo.set(n, s)
      return s
    }

    // Queries --------------------------------------------------------------------

    /**
     * The shortest path from these nodes to each goal, following edges both ways (derived edges aside, and only those
     * named when some are): one breadth-first search, whose tree is the one a search stopping at each goal would build.
     */
    function searchFrom(set: AnyNode[], goals: AnyNode[], via?: string[]): (View[] | undefined)[] {
      const prev = new Map<AnyNode, AnyNode | null>(set.map((n) => [n, null]))
      const queue = [...set]
      const wanted = new Set(goals)
      let found = zero
      for (let at = zero; at < queue.length && found < wanted.size; at++) {
        const n = queue[at]
        if (wanted.has(n)) found++
        for (const e of touches(n)) {
          if (e.derived || (via && !via.includes(e.name))) continue
          const next = e.from === n ? e.to : e.to === n ? e.from : undefined
          if (next && !prev.has(next)) {
            prev.set(next, n)
            queue.push(next)
          }
        }
      }
      return goals.map((goal) => {
        if (!prev.has(goal)) return undefined
        const out: AnyNode[] = []
        for (let c: AnyNode | null = goal; c; c = prev.get(c) ?? null) out.unshift(c)
        return out.map((x) => (touch(x), view(x)))
      })
    }

    // The references the queries sort by, each made once (since g168): a query sorts its nodes at each step.
    const refs = new Map<AnyNode, string>()
    const refKey = (n: AnyNode): string => {
      const known = refs.get(n)
      if (known !== undefined) return known
      const made = refOf(n)
      refs.set(n, made)
      return made
    }
    // As localeCompare compares, with one collator for every comparison.
    const collator = new Intl.Collator()
    const byRef = (a: AnyNode, b: AnyNode) => collator.compare(refKey(a), refKey(b))
    /** A query's nodes: each once, sorted by their reference; one node, or none, as they are. */
    const sorted = (list: AnyNode[]): AnyNode[] => {
      if (!several(list)) return list
      const set = [...new Set(list)]
      return several(set) ? set.sort(byRef) : set
    }

    /**
     * A query: its methods are shared by every query of the graph (since g168). A query is made at each step of what a
     * kind reads, and one made of closures cost a build as much as what it read.
     */
    class Query implements Q {
      constructor(private readonly set: AnyNode[]) {}

      private step(dir: Direction, name?: string): Q {
        const found: AnyNode[] = []
        for (const n of this.set) {
          for (const e of dir === Direction.out ? leaves(n) : reaches(n)) {
            if (name ? e.name === name : !e.derived) found.push(dir === Direction.out ? e.to : e.from)
          }
        }
        return q(found)
      }

      out(name?: string): Q {
        return this.step(Direction.out, name)
      }

      in(name?: string): Q {
        return this.step(Direction.in, name)
      }

      closure(name: string, dir: Direction = Direction.out): Q {
        const seen = new Set<AnyNode>()
        let frontier = new Set(this.set)
        while (frontier.size) {
          const next = new Set<AnyNode>()
          for (const a of frontier) {
            for (const e of dir === Direction.out ? leaves(a) : reaches(a)) {
              if (e.name !== name) continue
              const b = dir === Direction.out ? e.to : e.from
              if (!seen.has(b)) {
                seen.add(b)
                next.add(b)
              }
            }
          }
          frontier = next
        }
        return q([...seen])
      }

      where(test: (v: View) => boolean): Q {
        return new Query(this.set.filter((n) => test(view(n))))
      }

      nodes(): View[] {
        return this.set.map((n) => (touch(n), view(n)))
      }

      first(): View | undefined {
        const n = head(this.set)
        if (n === undefined) return undefined
        touch(n)
        return view(n)
      }

      exists(): boolean {
        this.set.forEach(touch)
        return any(this.set)
      }

      count(): number {
        this.set.forEach(touch)
        return this.set.length
      }

      path(to: View | AnyNode, via?: string[]): View[] | undefined {
        return head(searchFrom(this.set, [toNode(to)], via))
      }

      paths(to: readonly (View | AnyNode)[], via?: string[]): (View[] | undefined)[] {
        return searchFrom(this.set, to.map(toNode), via)
      }
    }
    const q = (list: AnyNode[]): Q => new Query(sorted(list))

    // The nodes of each kind, and of each reference or name, sorted once (since g168); again only if the nodes grew.
    let catalogued: number | undefined
    const ofKind = new Map<string, AnyNode[]>()
    const named = new Map<string, AnyNode[]>()
    let everyNode: AnyNode[] = []
    const catalogue = () => {
      if (catalogued === st.nodes.length) return
      ofKind.clear()
      named.clear()
      const add = (m: Map<string, AnyNode[]>, k: string, n: AnyNode) => void (m.get(k)?.push(n) ?? m.set(k, [n]))
      for (const n of st.nodes) {
        add(ofKind, meta(n).def.name, n)
        add(named, refKey(n), n)
        const id = meta(n).id
        if (id !== undefined && id !== refKey(n)) add(named, id, n)
      }
      for (const [k, list] of ofKind) ofKind.set(k, sorted(list))
      everyNode = sorted(st.nodes)
      catalogued = st.nodes.length
    }

    // The graph ------------------------------------------------------------------

    const g: GraphImpl = {
      moment: st.moment,
      today: st.today,
      state: st,
      node: (ref) => (catalogue(), q(named.get(ref) ?? [])),
      all: (kind) => (catalogue(), new Query(kind ? ofKind.get(kind) ?? [] : everyNode)),
      from: (start) => q([toNode(start)]),
      view,
      edges: (v, dir): EdgeInfo[] => {
        const n = v.node
        return (dir === Direction.out ? leaves(n) : reaches(n))
          .map((e) => {
            const other = dir === Direction.out ? e.to : e.from
            touch(other)
            return {
              name: e.name, label: e.label, inverse: e.inverse, other: view(other),
              inferred: e.inferred, derived: e.derived, active: e.active, param: e.param,
            }
          })
      },
      blocked: (hole, what, of) => st.onBlocked?.(hole, what, of),
      lib,
      installed: (pkg) => st.installed?.get(pkg),
      libraryVersion: (library) => st.libraries?.get(library),
      packageVersions: (ref) => st.versions?.get(ref),
      // The code of several nodes: each one's, by its reference, whatever order they are given in.
      // With the language: the kinds and views the project writes itself, under no reference a node can have.
      code: (vs, language) => {
        if (!st.code) return undefined
        const nodes = Object.fromEntries(vs.map((v) => [v.ref, st.code?.get(v.node)]))
        return deps.fingerprints.of(language && st.languageCode !== undefined ? [nodes, st.languageCode] : nodes)
      },
      engine: () => st.engine,
      branches: (v) => [...(st.branches ?? [])].filter(([n]) => !v || n === v.node)
        .flatMap(([n, found]) => found.map((b): BranchInfo => ({ ...b, node: view(n), reads: b.reads.map(view) }))),
      publication: (v) => st.publication?.get(v.node),
      asGiven: () => st.asGiven === true,
      inUnits: (value: number, quantity: string) => {
        const q = st.quantities?.get(quantity)
        return q && deps.units.inUnits(value, q.units, q.words)
      },
      // A run kept: given back as it was kept, computed and kept otherwise (when what it found may be kept).
      kept: async <T>(parts: readonly unknown[], compute: () => Promise<T>, keep: (result: T) => boolean): Promise<T> => keptRun(parts, compute, keep),
      // A scenario played inside a measure of the code it runs, alone (since g156): what it counted is kept with its run,
      // and added to what the scenarios counted.
      // Since g158 only where the project is measured; everywhere, the fingerprint its run is kept under is kept.
      played: async <T>(parts: readonly unknown[], compute: () => Promise<T>, keep: (result: T) => boolean): Promise<T> => {
        const scenario = st.evaluating
        if (scenario !== undefined) st.runKeys?.set(scenario, deps.fingerprints.of(parts))
        const coverage = st.coverage
        if (!coverage) return keptRun(parts, compute, keep)
        interface Counted { result: T; counted?: Record<string, number> }
        const measured = async (): Promise<Counted> => {
          const m = await coverage.measure.measured(compute, coverage.places)
          if (m.counts === undefined) return { result: m.result }
          const counted: Record<string, number> = {}
          m.counts.forEach((n, i) => {
            const key = coverage.keys[i]
            if (n > zero && key !== undefined) counted[key] = n
          })
          return { result: m.result, counted }
        }
        // Kept apart from the run of a build, which counted nothing (under its parts, nested), and only once it counted.
        const run = await keptRun<Counted>([parts], measured, (r) => r.counted !== undefined && keep(r.result))
        if (run.counted !== undefined) coverage.measured = true
        for (const [key, n] of Object.entries(run.counted ?? {})) coverage.counted.set(key, (coverage.counted.get(key) ?? zero) + n)
        if (scenario !== undefined) coverage.byScenario.set(scenario, new Set(Object.keys(run.counted ?? {})))
        return run.result
      },
      // A rule's cases played inside a measure of the code they run, where the project is measured (since g164): what
      // they counted is added to what the scenarios counted, under the node that plays them; nothing is kept.
      measured: async <T>(parts: readonly unknown[], compute: () => T): Promise<T> => {
        const cases = st.evaluating
        if (cases !== undefined) st.runKeys?.set(cases, deps.fingerprints.of(parts))
        const coverage = st.coverage
        if (!coverage) return compute()
        const m = await coverage.measure.measured(async () => compute(), coverage.places)
        const counted = new Set<string>()
        m.counts?.forEach((n, i) => {
          const key = coverage.keys[i]
          if (n <= zero || key === undefined) return
          coverage.counted.set(key, (coverage.counted.get(key) ?? zero) + n)
          counted.add(key)
        })
        if (m.counts !== undefined) coverage.measured = true
        if (cases !== undefined) coverage.byScenario.set(cases, counted)
        return m.result
      },
      wire: (deps, env, given) => {
        if (!st.wire) return Promise.reject(new Error(messages.wiringNeedsConsolidatedGraph()))
        return st.wire(deps.map((d) => ({ name: d.name, node: d.node.node })), env?.node, given?.map((x) => ({ node: x.node.node, value: x.value })))
      },
      plan: (entries, env) => {
        if (!st.plan) return { steps: [], errors: [messages.planNeedsConsolidatedGraph()] }
        const p = st.plan(entries.map((v) => v.node), env?.node)
        const byName = new Map(p.steps.map((s) => [s.name, s.node]))
        return {
          steps: p.steps.map((s) => (touch(s.node), {
            node: view(s.node), how: s.how,
            deps: s.deps.map((d) => ({ param: d.param, node: view(byName.get(d.name)!) })),
            via: s.via.map((x) => view(x)),
          })),
          errors: [...p.errors],
        }
      },
      self,
      status,
      track<T>(fn: () => T): Tracked<T> {
        const outer = reads
        const mine = new Set<AnyNode>()
        reads = mine
        const out: Tracked<T> = { reads: mine }
        try {
          out.value = fn()
        } catch (e) {
          out.error = e
        } finally {
          reads = outer
          if (outer) for (const n of mine) outer.add(n)
        }
        return out
      },
    }
    return g
  }

  function emptyGraph(today: string, moment: Moment, nodes: AnyNode[] = []): GraphImpl {
    return makeGraph({
      moment, today, nodes, edges: [], infos: new Map(), inactive: new Set(), results: new Map(), evidence: new Map(),
    })
  }

  return { makeGraph, emptyGraph }
}

export type Api = ReturnType<typeof body>
export default body
