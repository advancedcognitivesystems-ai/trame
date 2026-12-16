// Trame kernel · public API.
// It is all that kinds (kinds/), views (views/) and the product graph (src/) see.
// The kernel knows no node kind and no view: it only knows what a kind is and what a view is.
// Kinds and views read the graph only through this API: Graph, Q and View (and Compilation for views).

import {
  HOLE, REMOVE as REMOVE_SYMBOL, isHole as isHoleImpl, isNode, isPlain, refOf, Hole, kinds, views,
  instantiate, patchLeaves, getPath, fileBody, isFileBody, meta, type FileBody,
} from "./internal"
import type {
  Block, Card, Document, FigureEdge, FigureNode, Figure, Inline, IssueItem, Json, NodeRef, ResolutionBlock, ViewScope,
} from "./ir"
import {
  OPEN_KEY, DateRole, FieldType, JsonMark, Openness, RuleState, Severity, Stage, Status, Outcome, Validity, ViewGroup,
  Moment, Origin, ClaimOutcome, ClaimSide, ResolutionOutcome, WireMode, LiteralKind, PipelineStage, ChangeWay,
  PublicationState, type BranchClass, type BranchForm, type BranchTest, type BranchRun, type BranchRan, TypeShapeKind,
} from "./ir"

export { Hole, patchLeaves, getPath, isFileBody, isNode, isPlain }
export type { FileBody }
export * from "./format"
export * from "./ir"
export * from "./engine"

// Commands -------------------------------------------------------------------

/**
 * The property that marks a text another system interprets (a SQL statement, a shell line, a URL) with what it may do:
 * a type only, no value carries it. A text is not a command; only the module that declares the command's type makes
 * one (std's Commands). Since g84.
 */
export const CommandMark = "commandIntent"

// Units ----------------------------------------------------------------------

/** The property that marks a number with the quantity it measures: a type only, no value carries it. Since g80. */
export const QuantityMark = "quantity"
/**
 * A number that measures a quantity of the graph: `type Duration = Quantity<typeof Time>`. A plain number is one, as an
 * operation gives it; a value of another quantity is not. Since g80.
 */
export type Quantity<Q> = number & { readonly [K in typeof QuantityMark]?: Q }
/**
 * Where the names of packages lead for a program Node.js runs (since g99): the table its launcher gives the prelude's
 * module leading, each path from the program's directory (absolute in an assembly, before it is written).
 */
export interface Leading {
  /** Each name of the language, a pattern or a module (`#trame/kinds/*`), and the file it leads to (`…/kinds/*.ts`). */
  language: Record<string, string>
  /** Each library's name and the directory of its sources. */
  libraries: Record<string, string>
  /** The directories whose files a library's name is led for: the project's and its libraries'. */
  within: readonly string[]
  /** What a name is written with: the mark of an import map's names, the separator, the pattern, the extension. */
  names: { imports: string; separator: string; pattern: string; extension: string }
}

/** A value in each unit of a quantity (`const { minute: min } = unitsOf(Time)`), read from its declaration. */
export function unitsOf<Q extends { readonly units: Record<string, number> }>(q: Q): { readonly [K in keyof Q["units"]]: (n: number) => Quantity<Q> } {
  const units = (meta(q).data.units ?? {}) as Record<string, number>
  return Object.fromEntries(Object.entries(units).map(([name, factor]) => [name, (n: number) => n * factor])) as never
}


/** The type of the keys of a record, from the text of its TypeScript type: `Tier` for `Record<Tier, Duration>`. */
export function recordKeyOf(shape?: TypeShape): string | undefined {
  // A record by its structure (B3, since g162): an object written by a name with two arguments, its key and its value,
  // each member (or what it holds under any key) of the value's shape. Its key is named by its alias, or its primitive.
  const [key, value] = shape?.alias?.args ?? []
  if (!shape || shape.kind !== TypeShapeKind.object || !key || !value) return undefined
  const held = [...Object.values(shape.members ?? {}), ...(shape.index ? [shape.index] : [])]
  return held.length && held.every((m) => sameShape(m, value)) ? key.alias?.name ?? key.name : undefined
}

/**
 * Whether two types have the same structure (B3, since g162), whatever names they are written by: the same kind, the
 * same primitive, literal or name where reading stopped, the same members (and which may be left out), the same
 * parameters and answer; a union or an intersection in any order.
 */
export function sameShape(a: TypeShape, b: TypeShape): boolean {
  return canonicalShape(a) === canonicalShape(b)
}

/** A type's structure as one text, its names aside, a union's and an intersection's parts in order. */
function canonicalShape(s: TypeShape): string {
  const parts = (xs: readonly TypeShape[] | undefined) => (xs ?? []).map(canonicalShape)
  const unordered = s.kind === TypeShapeKind.union || s.kind === TypeShapeKind.intersection
  return JSON.stringify([
    s.kind, s.name ?? null,
    unordered ? parts(s.of).sort() : parts(s.of),
    Object.keys(s.members ?? {}).sort().map((k) => [k, canonicalShape((s.members ?? {})[k])]),
    [...(s.optional ?? [])].sort(),
    s.index ? canonicalShape(s.index) : null,
    parts(s.params),
    s.returns ? canonicalShape(s.returns) : null,
  ])
}

// Undecided values, removals -------------------------------------------------

/** A value not decided yet. Compiles everywhere; reading it throws a `Hole`. */
export const TODO = HOLE as unknown as never
export const isHole = isHoleImpl
/** The value of a claim that removes a whole node (a repeal). */
export const REMOVE: unknown = REMOVE_SYMBOL

// Nodes ----------------------------------------------------------------------

declare const BRAND: unique symbol
export type BrandKey = typeof BRAND

/** A node of the graph, branded with the name of its kind. */
export type Node<N extends string = string> = { readonly [BRAND]: N }
export type AnyNode = Node<string>

// Fields ---------------------------------------------------------------------

export interface FieldSpec<T = unknown, O extends boolean = boolean> {
  type: FieldType
  label?: string
  optional: O
  owner?: boolean
  /** For a date: what it marks (start, end, deadline, review). Meaning, not form. */
  role?: DateRole
  /** For dependencies and a body: do they serve at run time, or to provision the infrastructure? */
  stage?: Stage
  min?: number
  max?: number
  /** A value the laws try the kind on, made with what the engine gives the language. */
  sample?: (lib: Lib) => T
  readonly __type?: T
}

function mk<T>(type: FieldType, label?: string, extra: Partial<FieldSpec<T, false>> = {}): FieldSpec<T, false> {
  return { type, label, optional: false, ...extra }
}

export const field = {
  owner: (label = "Owner") => mk<string>(FieldType.person, label, { owner: true }),
  person: (label: string) => mk<string>(FieldType.person, label),
  text: (label: string) => mk<string>(FieldType.text, label),
  date: (label: string, role: DateRole = DateRole.deadline) => mk<string>(FieldType.date, label, { role }),
  number: (label: string, o: { min?: number; max?: number } = {}) => mk<number>(FieldType.number, label, o),
  range: (label: string) => mk<[number, number]>(FieldType.range, label),
  value: <T = unknown>(label?: string) => mk<T>(FieldType.value, label),
  map: (label: string) => mk<Record<string, string>>(FieldType.map, label),
  /** A function (a rule, criteria). Never shown as is. `sample` serves the laws. */
  fn: <F>(sample?: (lib: Lib) => F) => mk<F>(FieldType.fn, undefined, { sample }),
  /** What a node claims on another one. */
  patch: <T = Record<string, unknown>>() => mk<T>(FieldType.patch),
  /** Named dependencies on other nodes. */
  deps: (label = "Parameters", stage: Stage = Stage.execution) =>
    mk<Record<string, AnyNode>>(FieldType.deps, label, { stage }),
  /** A function body, which receives the dependencies as parameters. */
  body: <F = unknown>(stage: Stage = Stage.execution) =>
    mk<F | FileBody>(FieldType.body, undefined, { stage }),
  /** Constants the node declares. Its body, if it has one, receives them as parameters. */
  constants: (label = "Constants") => mk<Record<string, Constant>>(FieldType.constants, label),
}

/** A constant declared in the graph: its value, and what it means. */
export interface Constant {
  value: string | number
  meaning: string
  /** The constant of another node that this one refines: the same value, a meaning of its own, in another domain. */
  refines?: ConstantRef
}
/** Is this a declared constant (an object with its value)? */
export const isConstant = (v: unknown): v is Constant => !!v && typeof v === "object" && "value" in v
/** A constant of a node, designated by the node and the constant's name. */
export interface ConstantRef {
  node: AnyNode
  name: string
}
/** The values of declared constants, typed down to the literal: `{ ok: { value: 200, … } }` gives `{ ok: 200 }`. */
export type Values<C> = { readonly [K in keyof C]: C[K] extends { value: infer V } ? V : never }

declare const DECLARES: unique symbol
/** Type brand: the constants a node declares, so that another node can refine one of them. */
export type Declares<C> = { readonly [DECLARES]?: C }

/**
 * A constant that refines a constant of another node: `blank: refines(Texts, "empty", "A line containing no characters")`.
 * Its value is the other one's, written nowhere else; its meaning is its own. The compiler draws the edge "refines".
 */
export function refines<C extends Record<string, Constant>, K extends keyof C & string>(
  node: Declares<C>, name: K, meaning: string,
): { value: C[K]["value"]; meaning: string; refines: ConstantRef } {
  const m = meta(node)
  const field = m && Object.keys(m.def.fields).find((k) => m.def.fields[k].type === FieldType.constants)
  const target = field ? (m.data[field] as Record<string, Constant> | undefined)?.[name] : undefined
  if (!target) throw new Error(`refines: the node declares no constant "${name}"`)
  return { value: target.value, meaning, refines: { node: node as AnyNode, name } }
}

/** The body of a node written in a file. The path is relative to the module that declares the node. */
export const code = {
  /** `code.file<typeof import("./code/x").default>("./code/x.ts")`: the body is typed, and checked against the dependencies. */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  file: <F = any>(path: string, language = "typescript"): FileBody<NoInfer<F>> => fileBody(path, language),
}

// What a node gives when injected -------------------------------------------------

declare const PROVIDES: unique symbol
declare const DEPS: unique symbol
declare const REALIZES: unique symbol
/** Type brand: what this node gives when another one receives it as a parameter. */
export type Provides<T> = { readonly [PROVIDES]?: T }
/** Type brand: the declared dependencies of a code node. */
export type HasDeps<D> = { readonly [DEPS]?: D }
export type ProvidedBy<N> = N extends { readonly [PROVIDES]?: infer T } ? T : unknown
/**
 * Type brand of an extension point (since g120): the contract each of its realizations gives, while what depends on it
 * receives the list of them.
 */
export type Realizes<T> = { readonly [REALIZES]?: T }
/** What a realization of this port gives: its contract, one realization's for an extension point. */
export type RealizedBy<N> = N extends { readonly [REALIZES]?: infer T } ? (unknown extends T ? ProvidedBy<N> : T) : ProvidedBy<N>
/** The parameters of a body: each dependency replaced by what it gives. */
export type Provided<D> = { [K in keyof D]: ProvidedBy<D[K]> }

declare const OWN_CODE: unique symbol
/** What {@link OwnCode} is among the dependencies: a body receives a text in its place. */
export type OwnCodeMark = AnyNode & Provides<string> & { readonly [OWN_CODE]?: true }
/**
 * Its own code (since g169): named among a body's dependencies (`deps: { code: OwnCode }`), the engine gives the body
 * the fingerprint of the code that runs when the node is wired: its own and that of all it wires, as written and as the
 * amendments in force make it, the values a run decides for itself, the language and the prelude. What a body keeps
 * beyond its process it keeps under it: once that code changes, nothing kept before is given back; while it does not,
 * another process, another build or the next generation finds it.
 */
export const OwnCode = Object.freeze({}) as unknown as OwnCodeMark
/** Is this the dependency on its own code? */
export const isOwnCode = (v: unknown): v is OwnCodeMark => v === OwnCode
/** The type of a body written in a file, deduced from the node that declares it. */
export type BodyOf<N> = N extends HasDeps<infer D> & Provides<infer T> ? (deps: Provided<D>) => T | Promise<T> : never
/** A signature declared without an inline body (for a body in a file). */
export type Signature<F> = { readonly __signature?: F }
export const signature = <F>(): Signature<F> => ({})

export const optional = <T>(spec: FieldSpec<T, false>): FieldSpec<T, true> => ({ ...spec, optional: true })

// Edges ----------------------------------------------------------------------

/** How many nodes an edge leads to: one, or a list. */
export const EdgeMode = { one: "one", many: "many" } as const
export type EdgeMode = (typeof EdgeMode)[keyof typeof EdgeMode]

/** The way an edge is followed: from the node that declares it (out), or back to it (in). */
export const Direction = { out: "out", in: "in" } as const
export type Direction = (typeof Direction)[keyof typeof Direction]

/** The target of an edge that leads to a node of any kind. */
export const AnyTarget = "*"

/**
 * The edges the engine itself draws, or reads by name (a dependency, a use, a refinement, an overlap, a part of a
 * component), and those several kinds declare alike: what a node serves, the port a realization implements, the
 * environments it is for, the standard or decision that defines it, the language it is written in, the packages it uses.
 */
export const EdgeName = {
  deps: "deps", uses: "uses", refines: "refines", overlaps: "overlaps", partOf: "in",
  serves: "serves", implements: "implements", environments: "environments", standard: "standard", language: "language", packages: "packages",
  delivers: "delivers", environment: "environment", styles: "styles", applies: "applies", verifies: "verifies", appliedBy: "appliedBy",
  accepts: "accepts", constrains: "constrains",
} as const

/**
 * The effects the language itself reads: a function that must stay synchronous may not depend on what is asynchronous.
 * The other effects are words of a project's vocabulary.
 */
export const LanguageEffect = { asynchronous: "asynchronous" } as const

/**
 * The kinds of the language, in the order documents show them: a kind is named by its key, and placed by its position
 * (a kind outside this list is placed by its own order, or after them).
 */
export const KindName = {
  goal: "goal", requirement: "requirement", slo: "slo", standard: "standard", vocabulary: "vocabulary", structure: "structure",
  syntax: "syntax", language: "language", pattern: "pattern", decision: "decision", adr: "adr", assumption: "assumption",
  acceptance: "acceptance", amendment: "amendment", removal: "removal", repeal: "repeal", approval: "approval", component: "component", port: "port",
  release: "release", rule: "rule", function: "function", stylesheet: "stylesheet", entry: "entry", catalog: "catalog",
  implementation: "implementation", package: "package", binding: "binding", environment: "environment", scenario: "scenario",
  delivery: "delivery", dataset: "dataset", role: "role", artifact: "artifact", check: "check", review: "review", shipment: "shipment",
  obligation: "obligation", policy: "policy", quantity: "quantity", audience: "audience", actor: "actor",
} as const

/** The views of the language, in the order documents list them within their group: named and placed like the kinds. */
export const ViewName = {
  module: "module", index: "index", snapshot: "snapshot", adrs: "adrs", choices: "choices", versions: "versions", owners: "owners",
  schedule: "schedule", review: "review", literals: "literals", layers: "layers", timeline: "timeline", overlaps: "overlaps",
  summary: "summary", impact: "impact", why: "why", history: "history", assembly: "assembly", pipelines: "pipelines",
  journal: "journal", callers: "callers", explain: "explain", switches: "switches",
} as const

/** The place of a word in a vocabulary, from 1: the order of a kind or a view that does not give its own. */
const placeIn = (vocabulary: Record<string, string>, word: string): number | undefined => {
  const i = Object.values(vocabulary).indexOf(word)
  return i < 0 ? undefined : i + 1
}

/**
 * The names of an object's properties, as values: `keysOf({ a: …, b: … }).a` is "a". A kind names its own fields and
 * edges with it, and a kind or a view those of another kind (fieldsOf, edgesOf), without writing them again.
 */
export const keysOf = <T extends object>(o: T): { readonly [K in keyof T & string]: K } =>
  Object.fromEntries(Object.keys(o).map((k) => [k, k])) as never
/** The names of a kind's fields. */
export const fieldsOf = <F extends object>(kind: { def: { fields: F } }) => keysOf(kind.def.fields)
/** The names of a kind's edges. */
export const edgesOf = <E extends object>(kind: { def: { edges: E } }) => keysOf(kind.def.edges)

/** The functions a kind may define, which the engine calls by name (and names when one fails). */
export const KindHook = {
  activeAt: "activeAt", claims: "claims", resolve: "resolve", status: "status", effects: "effects", evaluate: "evaluate", holes: "holes", render: "render",
} as const

export interface EdgeSpec<N extends string = string, M extends EdgeMode = EdgeMode, O extends boolean = boolean> {
  /** Target kinds; `*` (AnyTarget) = any kind. */
  targets: readonly N[]
  mode: M
  optional: O
  label: string
  inverse: string
  acyclic?: boolean
}

interface EdgeOptions {
  label: string
  inverse: string
  acyclic?: boolean
}

export const edge = {
  many: <const N extends string>(targets: readonly N[], o: EdgeOptions): EdgeSpec<N, typeof EdgeMode.many, false> =>
    ({ targets, mode: EdgeMode.many, optional: false, ...o }),
  one: <const N extends string>(targets: readonly N[], o: EdgeOptions): EdgeSpec<N, typeof EdgeMode.one, false> =>
    ({ targets, mode: EdgeMode.one, optional: false, ...o }),
  /** An edge to a node of any kind, without cycles (amendments, repeals). */
  amends: (o: Omit<EdgeOptions, "acyclic">): EdgeSpec<string, typeof EdgeMode.one, false> =>
    ({ targets: [AnyTarget], mode: EdgeMode.one, optional: false, acyclic: true, ...o }),
}

export const optionalEdge = <N extends string, M extends EdgeMode>(e: EdgeSpec<N, M, false>): EdgeSpec<N, M, true> =>
  ({ ...e, optional: true })

// Derived types --------------------------------------------------------------

/* eslint-disable @typescript-eslint/no-explicit-any */
export type Fields = Record<string, FieldSpec<any, boolean>>
export type Edges = Record<string, EdgeSpec<string, EdgeMode, boolean>>
type AnyFn = (...args: any[]) => any
/* eslint-enable @typescript-eslint/no-explicit-any */

type FieldValue<S> = S extends FieldSpec<infer T, boolean> ? T : never
/** When read, an optional field may be absent. */
type ReadField<S> = S extends FieldSpec<infer T, infer O> ? (O extends true ? T | undefined : T) : never
type EdgeValue<S> = S extends EdgeSpec<infer N, infer M, boolean>
  ? M extends "many" ? readonly Node<N>[] : Node<N>
  : never
type EdgeView<S> = S extends EdgeSpec<string, infer M, infer O>
  ? M extends "many" ? readonly View[] : O extends true ? View | undefined : View
  : never
type RequiredKeys<T> = { [K in keyof T]: T[K] extends { optional: false } ? K : never }[keyof T]
type OptionalKeys<T> = { [K in keyof T]: T[K] extends { optional: true } ? K : never }[keyof T]

export type InputOf<F extends Fields, E extends Edges> =
  { [K in RequiredKeys<F>]: FieldValue<F[K]> } &
  { [K in OptionalKeys<F>]?: FieldValue<F[K]> } &
  { [K in RequiredKeys<E>]: EdgeValue<E[K]> } &
  { [K in OptionalKeys<E>]?: EdgeValue<E[K]> }

/** What product code sees of a node (src/). */
export type NodeOf<N extends string, F extends Fields, E extends Edges> = Node<N> &
  { readonly [K in keyof F]: ReadField<F[K]> } &
  { readonly [K in keyof E]: EdgeValue<E[K]> }

/** What a kind sees of its own nodes: a view, plus its typed fields and its edges as views. */
export type SelfOf<F extends Fields, E extends Edges> = View &
  { readonly [K in keyof F]: ReadField<F[K]> } &
  { readonly [K in keyof E]: EdgeView<E[K]> }

type PatchValue<V> = V extends AnyFn ? (previous: V) => V
  : V extends AnyNode ? V
  : V extends number | string | boolean ? V // a quantity too: a number its mark does not open
  : V extends readonly unknown[] ? V
  : V extends object ? { [K in keyof V]?: PatchValue<V[K]> }
  : V

/** What can be redefined on a node: each value in part, a function from the previous one. */
export type PatchOf<T> = { [K in Exclude<keyof T, BrandKey>]?: PatchValue<T[K]> }

// Holes ----------------------------------------------------------------------

export interface HoleSpec {
  severity: Severity
  /** What is wrong, by its code (C4): a word of HoleCode, or of the library whose kind raises it. */
  code: string
  what: string
  owner?: string
  effect?: string
  /** The node concerned, when it is not the one reporting (an architecture rule reports another node). */
  on?: View
}

export const hole = {
  blocking: (code: string, what: string, owner?: string, effect?: string): HoleSpec => ({ severity: Severity.blocking, code, what, owner, effect }),
  error: (code: string, what: string, owner?: string, effect?: string): HoleSpec => ({ severity: Severity.error, code, what, owner, effect }),
  warning: (code: string, what: string, owner?: string, effect?: string): HoleSpec => ({ severity: Severity.warning, code, what, owner, effect }),
  /** The same hole, put on another node. */
  on: (v: View, h: HoleSpec): HoleSpec => ({ ...h, on: v }),
}

export interface Evidence {
  value: number
  at: string
  source?: string
  /** What the measure found, in words (a vulnerability's title, the latest version of a package). */
  note?: string
  /** Where to read more. */
  url?: string
  /** For a review: what was reviewed (a row of data, by its key), in which language, by whom, and the fingerprint of what was seen. */
  subject?: string
  language?: string
  by?: string
  /**
   * The actors who gave it for `by`, nearest first (C4, since g115): an agent acting under a delegation of the role, as
   * OAuth's token exchange names who acts (RFC 8693, act). Sealed with the rest.
   */
  through?: string[]
  fingerprint?: string
  /**
   * For what was built or checked by a program: the fingerprint of the code that made it (what produced the artefact, the
   * program a check ran), as the graph gave it then. Evidence recorded by an engine before g70 has none.
   */
  code?: string
  /** How it is signed, as the graph asks (an attribution: who, when, on which fingerprint). */
  signature?: string
  /**
   * The seal of the record, computed from everything else it says when it is recorded: changed afterwards, it no longer
   * matches, and the record is not counted. An attribution's seal anyone may compute again; a key's, only its holder.
   */
  seal?: string
  /** For what a program of the engine built or checked: the fingerprint of that engine (its program and its code). */
  engine?: string
  /**
   * For a deployment: what it keeps of a node it reached, as the node's kind says it in its result (`deployed`): an
   * entity's description, which the next deployment migrates from (since g104). Its fingerprint is that of this value.
   */
  kept?: unknown
  /**
   * For a measure of what the scenarios ran of a node's code (since g158): the scenarios that ran it, by their references,
   * and how they ran each branch of its bodies, in their order. Its fingerprint is that of the node's code and of what
   * each of those scenarios wires: it speaks of the code as it is while both are as they were.
   */
  scenarios?: readonly string[]
  ran?: readonly BranchRan[]
}

/**
 * What a node's result may say a deployment keeps of it (since g104): trame ship records it on the node once the
 * shipment that reached it is deployed, with that shipment as its subject (an entity keeps its description).
 */
export interface DeployedResult {
  readonly deployed?: unknown
}

// The intermediate format, for authors -----------------------------------------
// Kinds and views describe what they say. They never choose the appearance.

/** A raw value as JSON: an undecided value becomes `{ [OPEN_KEY]: Openness.undecided }`. */
function toJson(v: unknown): Json {
  if (isHole(v)) return { [OPEN_KEY]: Openness.undecided }
  if (v === REMOVE_SYMBOL) return JsonMark.removed
  if (typeof v === "function") return JsonMark.rule
  if (isNode(v)) return refOf(v)
  if (Array.isArray(v)) return v.map(toJson)
  if (isPlain(v)) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, toJson(x)]))
  if (v === undefined) return null
  return v as Json
}

export const doc = {
  // In a sentence.
  /** A value with its unit. An undecided value, a rule, a contested value are said as such. */
  value: (v: unknown, unit?: string, o: { type?: "date" | "range" | "map"; contested?: boolean; rule?: RuleState } = {}): Inline => {
    if (o.contested) return { t: "value", value: null, unit, open: Openness.contested }
    if (isHole(v)) return { t: "value", value: null, unit, open: Openness.undecided }
    if (typeof v === "function" || o.rule) return { t: "value", value: null, rule: o.rule ?? RuleState.original }
    return { t: "value", value: toJson(v), unit, ...(o.type ? { type: o.type } : {}) }
  },
  ref: (v: View): Inline => ({ t: "ref", ref: v.ref, title: v.title }),
  /** A node kept by its reference and title (in a result, say). */
  refTo: (r: NodeRef): Inline => ({ t: "ref", ref: r.ref, title: r.title }),
  docLink: (id: string, title: string): Inline => ({ t: "doc", id, title }),
  status: (status: Status): Inline => ({ t: "status", status }),
  severity: (severity: Severity): Inline => ({ t: "severity", severity }),
  date: (date: string): Inline => ({ t: "date", date }),
  person: (name: string): Inline => ({ t: "person", name }),
  ident: (text: string): Inline => ({ t: "ident", text }),
  /** A file of the project outside its documents, by its path from the project's root. */
  fileLink: (path: string, title: string): Inline => ({ t: "file", path, title }),

  // Blocks.
  para: (...content: Inline[]): Block => ({ type: "para", content }),
  facts: (items: { label: string; value: Inline[] }[]): Block => ({ type: "facts", items }),
  list: (items: Inline[][]): Block => ({ type: "list", items }),
  table: (head: string[], rows: Inline[][][]): Block => ({ type: "table", head, rows }),
  code: (lang: string, text: string, source?: string): Block => ({ type: "code", lang, text, source }),
  checks: (items: { name: string; outcome: Outcome; detail?: Inline[] }[], title?: Inline[]): Block => ({ type: "checks", title, items }),
  validity: (state: Validity, from?: string, until?: string): Block => ({ type: "validity", state, from, until }),
  details: (summary: string, blocks: Block[]): Block => ({ type: "details", summary, blocks }),
  section: (title: string, blocks: Block[], id?: string): Block => ({ type: "section", title, id, blocks }),
  summary: (...content: Inline[]): Block => ({ type: "summary", content }),
  issues: (items: IssueItem[]): Block => ({ type: "issues", items }),
  figure: (figure: Figure, caption?: string): Block => ({ type: "figure", figure, caption }),
}

/**
 * What a body reaches outside itself (since g83): a module it imports a value from (and the name it imports), or a
 * global (and the member read of it); what that may do, nothing when nobody says (the platform's table in std, or the
 * package of the graph that names the module); the place it is reached at.
 */
export interface Reach {
  module?: string
  name?: string
  global?: string
  member?: string
  effects?: readonly string[]
  where: string
}

/**
 * A type as the compiler reads it, by its structure (B3, since g162): what two declarations are compared by, whatever
 * names or order they write it with. A text is what TypeScript writes of it, for people.
 */
export interface TypeShape {
  readonly kind: TypeShapeKind
  /** A primitive's name (string, number…), a literal's value as written, the name of a type whose reading stops. */
  readonly name?: string
  /** What a union, an intersection or a tuple holds, in TypeScript's order; an array's element. */
  readonly of?: readonly TypeShape[]
  /** An object's members, by name, and those it may leave out. */
  readonly members?: Readonly<Record<string, TypeShape>>
  readonly optional?: readonly string[]
  /** What an object holds under any key (an index signature): Record<string, T>. */
  readonly index?: TypeShape
  /** A function's parameters, in order, and its answer. */
  readonly params?: readonly TypeShape[]
  readonly returns?: TypeShape
  /** The name it is written by (an alias, an interface: Record, Reservation), with its arguments. */
  readonly alias?: { readonly name: string; readonly args?: readonly TypeShape[] }
}

/** What reading the source code knows about a node. */
export interface StaticInfo {
  file: string
  line: number
  title?: string
  description?: string
  typeArgs: string[]
  /** The type arguments of its declaration by their structure, in order (B3, since g162). */
  typeShapes?: TypeShape[]
  args: string[]
  props: Record<string, string>
  refs: { target: string; prop?: string }[]
  sourceText: string
  /** The quantity each property measures, by the reference of its node, as the types say (since g80). */
  quantities?: Record<string, string>
  /**
   * How a node that is called is called (a rule, a function): the types of its arguments and of its answer, as the
   * compiler writes them, and whether that answer is true or false. Since g81.
   */
  signature?: {
    params: string[]
    returns: string
    decides: boolean
    /** The same by their structure (B3, since g162). */
    shapes?: { params: TypeShape[]; returns: TypeShape }
  }
  /** The members of the type its declaration names first (a port's contract: its methods). Since g83. */
  members?: string[]
}

// The traversal API: the only way to read the graph ----------------------------

/** A read-only node. The kernel records every read. */
export interface View {
  readonly node: AnyNode
  readonly ref: string
  readonly id: string
  readonly kind: string
  readonly module: string
  /** The library the node comes from; nothing for a node of the project. */
  readonly library?: string
  readonly title: string
  readonly owner?: string
  /** False for a node that is not (or no longer) in force at the date of the graph. */
  readonly active: boolean
  /** The computed status. Not available in the frozen graph. */
  readonly status: Status | undefined
  /** What reading the source code knows about the node. */
  readonly decl: StaticInfo | undefined
  readonly evidence: Evidence[]
  /** The claims applied to this node, and what each one redefined. */
  readonly amendedBy: { by: View; paths: string[] }[]
  readonly repealedBy: View | undefined
  /** The paths whose value is contested (no claim could win). */
  readonly contested: string[]
  /** The raw value (an undecided value is returned as is). In the frozen graph, reading a value being resolved throws. */
  field(path: string): unknown
  /** The declared value, before any claim. */
  base(path: string): unknown
  /** The type, label and role of one of this node's fields. */
  fieldInfo(name: string): { type: FieldType; label?: string; role?: DateRole; stage?: string; changes?: ChangeWay } | undefined
  /** Its named dependencies (the parameters of its body). */
  readonly dependencies: { name: string; node: View; stage: string }[]
  /** Its effects: its own, and those of everything it depends on. Computed in the consolidated graph. */
  readonly effects: string[]
  /** The result of the evaluation (for instance criteria that were run). */
  result<T = unknown>(): T | undefined
  /** The quantity a field measures (the reference of its node), as the type of its value says. Since g80. */
  quantityOf?(field: string): string | undefined
  /** What its bodies reach outside them, and what each may do (since g83). */
  reaches?(): Reach[]
  /**
   * What the node gives once wired, when its kind's callable field is a body (a requirement's rule called with its
   * dependencies): undefined otherwise. It throws what wiring met (a value nobody decided). Since g79.
   */
  given?(): unknown
}

/** A query: finite, sorted, without side effects. */
export interface Q {
  out(edge?: string): Q
  in(edge?: string): Q
  /** Transitive closure, without loops. */
  closure(edge: string, dir?: Direction): Q
  where(test: (v: View) => boolean): Q
  nodes(): View[]
  first(): View | undefined
  exists(): boolean
  count(): number
  /** The shortest path, following edges both ways. */
  path(to: View | AnyNode, via?: string[]): View[] | undefined
  /** The shortest path to each of these nodes, in their order, from one search: as `path` gives each (g77 on). */
  paths?(to: readonly (View | AnyNode)[], via?: string[]): (View[] | undefined)[]
}

export interface EdgeInfo {
  name: string
  label: string
  inverse: string
  other: View
  inferred: boolean
  derived: boolean
  /** False for an edge that leaves a node not in force. */
  active: boolean
  /** For a named dependency: the name of the parameter. */
  param?: string
}

/** A value a decision takes in one wiring only: what a scenario decides for itself (since g164). */
export interface GivenValue {
  node: View
  value: unknown
}

/** What a kind receives when a node is wired. */
export interface WireContext {
  /** The environment the node is wired for (test, production…). */
  env: View | undefined
  date: string
  g: Graph
  /** What another node gives, wired in the same environment. */
  wire(v: View): Promise<unknown>
  /** A node's run-time dependencies, wired. */
  wireDeps(v: View): Promise<Record<string, unknown>>
}

export interface Graph {
  /** Frozen: before resolution, declared values. Consolidated: after resolution, the values in force. */
  readonly moment: Moment
  readonly today: string
  node(ref: string): Q
  all(kind?: string): Q
  from(start: View | AnyNode): Q
  view(n: AnyNode): View
  edges(v: View, dir: Direction): EdgeInfo[]
  /** During evaluation: reports that an undecided value blocks something (a criterion, a scenario: its noun). */
  blocked(hole: Hole, what: Noun, of: View): void
  /**
   * Consolidated graph: wires these dependencies in an environment, in a fresh session; each decision given takes there
   * the value given (a scenario that decides for itself, since g164).
   */
  wire(deps: { name: string; node: View }[], env: View | undefined, given?: readonly GivenValue[]): Promise<Record<string, unknown>>
  /** Consolidated graph: the wiring plan of these nodes in an environment, without running anything. */
  plan(entries: View[], env: View | undefined): WirePlan
  /** The version of a package installed in the project, as its lockfile says; absent from an engine that does not read it. */
  installed?(pkg: string): string | undefined
  /** The version a library is imported at, nothing when it is imported as it is (an engine before g68 does not say). */
  libraryVersion?(library: string): string | undefined
  /**
   * The versions the origin of a package reference holds (the language's generations, a library's versions), by the
   * reference: what tells it a newer one is out (an engine before g100 does not say).
   */
  packageVersions?(ref: string): readonly string[] | undefined
  /**
   * The fingerprint of the code these nodes are: each one's declaration as it runs (its values, the nodes it names, its
   * bodies) and the files its bodies are written in. It changes when one of them does (an engine before g70 does not say).
   * With the language, also the kinds and views the project writes itself (a library that carries kinds, since g105).
   */
  code?(nodes: readonly View[], language?: boolean): string | undefined
  /**
   * The branches of the bodies of the project's code (since g155), of a node or of all: where each one is, its form,
   * what its condition tests, its class, the nodes whose values decide it. None while the language of a body leaves the
   * check of branches unanswered; absent from an engine before g155.
   */
  branches?(v?: View): readonly BranchInfo[]
  /**
   * A scenario played: as kept runs are (`kept`), and inside a measure of the code it runs, alone, what it counted kept
   * with its run (since g156). Absent from an engine before g156.
   */
  played?<T>(parts: readonly unknown[], compute: () => Promise<T>, keep: (result: T) => boolean): Promise<T>
  /**
   * The cases of a rule played (its criteria, the examples of a rule that constrains another): inside a measure of the
   * code they run where the project is measured, what they counted added to what the scenarios counted, and never kept;
   * the parts say the code they run (since g164). Absent from an engine before g164.
   */
  measured?<T>(parts: readonly unknown[], compute: () => T): Promise<T>
  /**
   * The parts of a node of the project a publication freezes, each where it stands against trame.lock (since g108):
   * none for a node whose kind freezes nothing, a library's node, or an engine before g108.
   */
  publication?(v: View): readonly PartPublication[] | undefined
  /** The fingerprint of the engine the project pins (its program and its code), when its generation says it (g72 on). */
  engine?(): string | undefined
  /**
   * A run kept under the fingerprint of these parts: given back while the engine keeps it (in the process; beyond it,
   * while the files the project reads are as they were), computed and kept otherwise when `keep` says it may be (g74 on).
   */
  kept?<T>(parts: readonly unknown[], compute: () => Promise<T>, keep: (result: T) => boolean): Promise<T>
  /**
   * Compiled at a day before today: evidence is judged as it was given (the code and the engine of that day are not
   * known), not against the code as it is and the engine the project pins (g76 on).
   */
  asGiven?(): boolean
  /** A number of a quantity of the graph (its reference), written in its units: undefined for another. Since g80. */
  inUnits?(value: number, quantity: string): string | undefined
  /** What the engine gives the kinds and the views, from the graph that describes it. */
  readonly lib: Lib
}

/** A node as a rule of a library reads it: what it is, where it is, its effects, its fields. */
export interface SketchNode {
  readonly ref: string
  readonly kind: string
  readonly module: string
  /** The library the node comes from; nothing for a node of the project. */
  readonly library?: string
  readonly title: string
  readonly owner?: string
  readonly effects: readonly string[]
  /** Its frozen parts against trame.lock (since g108): none when its kind freezes nothing or the engine does not say. */
  readonly publication?: readonly PartPublication[]
  field(path: string): unknown
}

/**
 * A part of a declaration a publication freezes (since g108): a field its kind says is chosen, cited or stated, or its
 * statement; how it changes; where it stands against trame.lock.
 */
export interface PartPublication {
  readonly part: string
  readonly way: ChangeWay
  readonly state: PublicationState
}

/** The graph as a rule of a library reads it: its nodes, and its edges in force, by name, from one node to another. */
export interface GraphSketch {
  readonly nodes: readonly SketchNode[]
  readonly edges: readonly { readonly from: string; readonly to: string; readonly name: string }[]
}

/** What a rule finds wrong: a node, and what it is about (the nodes it reaches or misses, the words it should not use). */
export interface RuleFinding {
  readonly on: string
  readonly nodes?: readonly string[]
  readonly words?: readonly string[]
}

/**
 * What a shipment reaches, as a family of obligations reads it: the artefacts it ships, and every node it reaches (the
 * artefacts, what produces them, what its programs wire in their environments), each by its reference. The nodes of a
 * library frozen at a version are left out: its release covers them.
 */
export interface ObligationReach {
  readonly shipped: readonly string[]
  readonly reached: readonly string[]
}

/** What a family of obligations finds: the nodes to prove, each with the reached node that brought it in; the gaps. */
export interface ObligationFinding {
  readonly obliged: readonly { readonly node: string; readonly via: string }[]
  /** Reached nodes that something should prove and nothing does (shipped code no scenario verifies). */
  readonly gaps: readonly string[]
}

/** An obligation a shipment derives from its policy: the node to prove, the reached node that brought it in, the obligation. */
export interface DerivedObligation {
  readonly node: string
  readonly via: string
  readonly obligation: string
}

/**
 * A shipment that precedes another (C2, since g103), as the one that follows judges it: held when it shipped first each
 * artefact both ship, at the fingerprint that artefact was last built with; each such artefact, with that fingerprint.
 */
export interface Preceding {
  readonly node: string
  readonly status: Status
  readonly artifacts: readonly { readonly node: string; readonly fingerprint?: string }[]
}

/**
 * The paths into a value of type T, as the references of the graph write them: a field, then a field of it, joined by
 * the separator of ReferenceSyntax; an element of a list is gone through (marks.label: the label of each mark).
 */
export type PathOf<T> = T extends readonly (infer X)[] ? PathOf<X>
  : T extends (...args: never[]) => unknown ? never
  : T extends object ? { [K in keyof T & string]: K | `${K}.${PathOf<NonNullable<T[K]>>}` }[keyof T & string]
  : never

/** A noun, in the singular and in the plural: what a count counts. */
export interface Noun {
  one: string
  many: string
}

/** Something whose elements can be counted: a list, a text, a set, a map. */
export type Countable = { readonly length: number } | { readonly size: number }

/**
 * What the engine gives the kinds and the views, which receive nothing else: the algebraic structures the bodies of the
 * graph receive (ValueTypes, Counts, Sequences, Texts), the lists and the punctuation of the language the documents are
 * written in, positions in a file and the paths of a value, the calendar dates, the settings of the documents, the
 * draws of the laws, the layout of a project. Through it, the values a kind or a view uses are the graph's.
 */
export interface Lib {
  values: {
    isText(v: unknown): v is string
    isNumber(v: unknown): v is number
    isBoolean(v: unknown): v is boolean
    isFunction(v: unknown): v is (...args: never[]) => unknown
    isObject(v: unknown): v is object
  }
  counts: {
    zero: number
    one: number
    next(n: number): number
    previous(n: number): number
    isEmpty(xs: Countable): boolean
    any(xs: Countable): boolean
    single(xs: Countable): boolean
    several(xs: Countable): boolean
    largest(ns: readonly number[]): number
  }
  sequences: {
    head<T>(xs: ArrayLike<T> | undefined): T | undefined
    rest<T>(xs: readonly T[]): T[]
    last<T>(xs: ArrayLike<T> | undefined): T | undefined
    take: { (xs: string, n: number): string; <T>(xs: readonly T[], n: number): T[] }
    takeLast<T>(xs: readonly T[], n: number): T[]
    isFirst(i: number): boolean
    times<T>(n: number, f: (i: number) => T): T[]
  }
  texts: {
    empty: string
    space: string
    ellipsis: string
    concat(parts: readonly string[]): string
    optional<T>(x: T | null | undefined, show?: (x: T) => string | null | undefined): string
    when<T>(condition: T, show: (x: Exclude<T, false | 0 | 0n | "" | null | undefined>) => string): string
  }
  /** Lists as the language of the documents writes them: "A, B and C", or "A, B, C". */
  lists: {
    conjunction<T>(items: readonly T[]): (T | string)[]
    enumeration<T>(items: readonly T[]): (T | string)[]
  }
  /**
   * The marks of the language the documents are written in: between parts, between items, from a name to what gives it,
   * around an aside, between clauses, after a label, between a name and its value; what stands for nothing.
   */
  punctuation: {
    parts: string; items: string; givenBy: string; opensAside: string; closesAside: string
    clauses: string; introduces: string; equals: string; absent: string
  }
  /** "file:line". */
  positions: { reference(file: string, line: number): string }
  /** The paths of a value in a node: their steps, the field they start at, the whole node (no step). */
  references: {
    segments(path: string): string[]
    depth(path: string): number
    isWholeNode(path: string): boolean
    firstSegment(path: string): string
    join(steps: string[]): string
    within(path: string, prefix: string): boolean
    /** A value without what these paths reach, an element of a list gone through (since g104). */
    without?(value: unknown, paths: readonly string[]): unknown
  }
  /** A calendar date, as ISO 8601 writes it; written as the language of the documents writes it. */
  dates: { isCalendarDate(text: string): boolean; format(iso: string): string }
  /** What ends a line of a text file. */
  file: { endOfLine: string }
  /** The settings of the documents, decided in the graph. */
  settings: LanguageSettings
  /** The draws of the laws: a generator seeded by a text, a whole number between two bounds, and what the laws of a structure draw. */
  draws: {
    generator(seed: string): () => number
    integer(rnd: () => number, lo: number, hi: number): number
    structures: StructureDraws
  }
  /** The files of a project the documents name. */
  layout: { lock: string }
  /** The language the graph's declarations are written in, as a body names it: what their code is shown in. */
  declarations: { language: string }
  /** The order of two versions, part by part from the major: negative, zero or positive; and whether one is below another. */
  versions: { compare(a: string, b: string): number; below(a: string, b: string): boolean }
  /** A value with its unit, in the words of the decided language: "15 min", "50%". */
  units: { format(v: unknown): string }
  /** A text shown so that every character can be seen: in quotes, its hidden characters escaped; or as it is. */
  shown: { quoted(text: string): string; visible(text: string): string }
  /** The fingerprint of a value, enough to see that it changed (an engine before g58 has none). */
  fingerprint?(value: unknown): string
}

/**
 * The settings of the documents: how far the timeline reaches, what the catalogue of literals shows, when an assumption
 * warns, which percentiles an objective may hold.
 */
export interface LanguageSettings {
  timeline: { before: number; after: number }
  catalogue: { examples: number; frequent: number; repeated: number; unrepeated: readonly string[] }
  assumption: { warnWithin: number }
  /** How many days before its end an amendment warns its owner (since g106; an engine before says nothing). */
  amendment?: { warnWithin: number }
  slo: { percentile: readonly [number, number] }
}

/** What the laws of a structure draw: how many times, and from what. */
export interface StructureDraws {
  draws: number
  integers: readonly [number, number]
  naturals: readonly [number, number]
  alphabet: readonly string[]
  textLength: readonly [number, number]
  listLength: readonly [number, number]
  chance: number
  /** What joins a structure's reference and a law's place, in the seed of the law's draws. */
  seed: string
}

/** What will be built, in which order, with what. */
export interface WirePlan {
  steps: {
    node: View
    /** body: its body called with its dependencies; value: what its kind gives (a decision, a rule). */
    how: WireMode
    deps: { param: string; node: View }[]
    /** The ports that delegated to this node. */
    via: View[]
  }[]
  errors: string[]
}

// Claims ---------------------------------------------------------------------

export interface ClaimSpec {
  target: View
  /** The claimed path; "" = the whole node. */
  path: string
  value: unknown
}

export interface Claim extends ClaimSpec {
  by: View
}

/** How a kind settles overlapping claims: it applies them in an order, or declares them contested. */
export const ResolutionKind = { apply: "apply", contested: "contested" } as const
export type ResolutionKind = (typeof ResolutionKind)[keyof typeof ResolutionKind]

export type Resolution =
  | { kind: typeof ResolutionKind.apply; order: View[]; reason: string; replaced?: [View, View][] }
  | { kind: typeof ResolutionKind.contested; reason: string; arbiter?: string }

// Node kinds -----------------------------------------------------------------

export type HoleList = ReadonlyArray<HoleSpec | false | null | undefined>

export interface KindDef<N extends string, F extends Fields, E extends Edges> {
  name: N
  label: { one: string; many: string }
  fields: F
  edges: E
  /** The nodes of this kind are roots: everything else must be connected to one. */
  root?: boolean
  /** Order of the sections in documents. */
  order?: number
  /** The field that carries the decision itself (to name holes). */
  main?: keyof F & string
  /** The node is a function that calls this field. */
  callable?: keyof F & string
  /** The node is shown inside the target of this edge. */
  inline?: keyof E & string
  /** Fields that `render` says itself (they are not repeated in the list of facts). */
  renderOwns?: (keyof F & string)[]
  /** The nodes of this kind are history: absent from the consolidated snapshot. */
  history?: boolean
  /** The body of its nodes may touch the platform (files, network, database). Otherwise it receives the world through its parameters only. */
  ambient?: boolean
  /**
   * The literals written in the body of its nodes are what these nodes declare (a message catalog holds the text of
   * messages): they are not literals left to specify.
   */
  declaresLiterals?: boolean
  /** For an assembled component: the language of its program (a driver must know how to write it). */
  language?(self: SelfOf<F, E>, g: Graph): string

  /** Frozen graph. In force at the date of the graph? By default, always. */
  activeAt?(self: SelfOf<F, E>, g: Graph): boolean
  /** Frozen graph. What this node claims on others. */
  claims?(self: SelfOf<F, E>, g: Graph): ReadonlyArray<ClaimSpec>
  /** Frozen graph. Settles overlapping claims of this kind. */
  resolve?(target: View, claims: Claim[], g: Graph): Resolution
  /** Consolidated graph. */
  evaluate?(self: SelfOf<F, E>, g: Graph): unknown
  /** Consolidated graph. Nothing: the node has no status of its own (it depends on what it relates to, and there is none). */
  status?(self: SelfOf<F, E>, g: Graph): Status | undefined
  holes?(self: SelfOf<F, E>, g: Graph): HoleList
  /** What the kind says about a node, as blocks of the intermediate format. */
  render?(self: SelfOf<F, E>, g: Graph): Block[]
  /**
   * How each of its fields changes once declared (since g85): chosen, cited, stated or code (ChangeWay). A field it does
   * not name changes in the code only. A publication freezes all but code (since g108); an edge may be named too (the
   * node an amendment amends), which a publication then freezes as the reference of the node it leads to.
   */
  changes?: Readonly<Partial<Record<(keyof F | keyof E) & string, ChangeWay>>>
  /**
   * How its statement (the title and description its documentation comment gives it) changes once declared (since
   * g108): stated for what people state (a goal, an ADR); in the code when it says nothing.
   */
  statement?: ChangeWay
  /**
   * Its own effects (the effects of its dependencies are added). `uses`: the operations a node that depends on it uses
   * (the methods of a port), when the engine can tell (since g82); without it, all of them.
   */
  effects?(self: SelfOf<F, E>, uses?: readonly string[]): readonly string[]
  /**
   * When wiring: the node that replaces it in this environment (a port delegates to its implementation); for an
   * extension point (since g120), every realization chosen there, in order, whose values it gives as a list.
   */
  delegate?(self: SelfOf<F, E>, ctx: WireContext): View | readonly View[] | undefined
  /** When wiring: what this node gives (a decision gives its value, a rule its function). By default: its body called with its dependencies. */
  provide?(self: SelfOf<F, E>, ctx: WireContext): unknown
  /** When an assembled component starts: what it does with its entry points. */
  start?(self: SelfOf<F, E>, entries: { node: View; value: unknown; guards?: readonly unknown[] }[], ctx: WireContext): Promise<unknown>
  summary?(selves: SelfOf<F, E>[], g: Graph): string | undefined
}

export type AnyKind = KindDef<string, Fields, Edges>

export type Ctor<N extends string, F extends Fields, E extends Edges> =
  ({} extends InputOf<F, E>
    ? (input?: InputOf<F, E>) => NodeOf<N, F, E>
    : (input: InputOf<F, E>) => NodeOf<N, F, E>) & { readonly def: KindDef<N, F, E> }

export function defineKind<const N extends string, F extends Fields, E extends Edges>(
  def: KindDef<N, F, E>,
): Ctor<N, F, E> {
  if (def.order === undefined) def.order = placeIn(KindName, def.name)
  const anyDef = def as unknown as AnyKind
  kinds.push(anyDef)
  const ctor = (input: Record<string, unknown> = {}) => instantiate(anyDef, input)
  return Object.assign(ctor, { def }) as unknown as Ctor<N, F, E>
}

// Views ----------------------------------------------------------------------
// A view asks the compiled graph a question and answers with blocks (a document, a figure).

export interface KindInfo {
  name: string
  label: { one: string; many: string }
  order: number
  root: boolean
  history: boolean
  inline?: string
  fields: { name: string; type: FieldType; label?: string; role?: DateRole }[]
}

/** A hole, an error, something to watch. */
export interface Issue {
  severity: Severity
  /** What is wrong, by its code (C4); an engine before g111 gives none. */
  code?: string
  /** The severity the language gave it, when the project's way of judging raised it (C4, since g112). */
  raisedFrom?: Severity
  /** Where the problem comes from. */
  origin?: Origin
  what: string
  node?: View
  /** For a problem without a node (a published declaration that was deleted). */
  module?: string
  where?: string
  owner?: string
  effect?: string
}

/** A claim, and what became of it. */
export interface ClaimInfo {
  by: View
  target: View
  path: string
  active: boolean
  before: Inline
  after: Inline
  outcome: ClaimOutcome
  reason?: string
  winners: View[]
  replacedBy?: View
  arbiter?: string
}

/** A set of overlapping claims, and how it was settled. */
export interface ResolutionInfo {
  target: View
  paths: string[]
  claimants: View[]
  outcome: ResolutionOutcome
  applied: View[]
  replaced: [View, View][]
  reason: string
  arbiter?: string
  because: View[]
}

export interface DateInfo {
  date: string
  label: string
  role: DateRole
  node: View
}

/** A literal written in the body of a code node, found by the driver of its language. */
export interface LiteralInfo {
  node: View
  /** The file of the body (relative to the root), or the node's module for an inline body. */
  file: string
  line: number
  /** As written. */
  value: string
  kind: LiteralKind
  /** What it looks like: colour, file, media type, sentence, number, identifier, separator… */
  category: string
  /** The line it appears on. */
  context: string
  /** What declares it: the message catalog whose text it is. */
  declaredBy?: string
  /** What it does, from its place in the code: index, arithmetic, comparison, initial value, argument of… */
  role: string
  /** Its value: a number, or the text its parts and escape sequences make (absent from an engine that does not read it). */
  raw?: string | number
  /** Its role without what names its place: an argument, whatever the function called (absent from an older engine). */
  family?: string
}

/**
 * A branch of a body (since g155): an if, a conditional expression, a switch, a logical operator outside a condition, a
 * catch; classed by what decides it, from what its condition reads of the body's parameters and what each one is.
 */
export interface BranchInfo {
  node: View
  /** The file of the body (relative to the root), or the node's module for an inline body. */
  file: string
  line: number
  form: BranchForm
  test: BranchTest
  class: BranchClass
  /** The condition, as written. */
  condition: string
  /** The nodes the graph passes the body whose values decide it: the decisions and settings it reads, the ports it asks. */
  reads: readonly View[]
  /** How the scenarios ran it, once what they run is measured (since g156): none while nothing measures it. */
  run?: BranchRun
}

/** A literal written in a kind or a view of the project: the same record, without a node. */
export type LanguageLiteral = Omit<LiteralInfo, "node" | "declaredBy">

/**
 * A step of a shipment's pipeline: its stage, the node it is about (an artefact, a check, an obligation, an entry point
 * that deploys, the shipment), what runs it (a delivery, an entry point, a component assembled), the artefacts a check
 * reads, where an artefact lives.
 */
export interface PipelineStep {
  readonly stage: PipelineStage
  readonly node: View
  readonly runs?: View
  /** A check a command the engine keeps runs (since g122): the command, which trame ship runs in its process. */
  readonly command?: string
  readonly on?: readonly View[]
  readonly path?: string
  /**
   * Why it is to prove: the foundations every shipment proves (no literal, a sound graph; the problems that break them),
   * an obligation of its policy and the reached node that brought it in, or nothing (it ships it, or requires it).
   */
  readonly origin?: { readonly foundations?: { readonly problems: number }; readonly obligation?: View; readonly via?: View }
  /**
   * What a step to prove is judged by when it is not its node's own status: a shipment that precedes this one holds for
   * it when it shipped first, as they are now, the artefacts both ship (C2, since g103).
   */
  readonly standing?: Status
  /**
   * An artefact a shipment that precedes this one shipped first: it is not built again, but taken as it was shipped, the
   * same file (C2, since g103).
   */
  readonly promoted?: readonly View[]
}

/** A shipment's pipeline, as trame ship runs it: the environment its programs are assembled for, its steps in order, and what keeps it from running. */
export interface Pipeline {
  readonly shipment: View
  readonly environment?: View
  readonly steps: readonly PipelineStep[]
  readonly errors: readonly string[]
}

/**
 * What a runner elsewhere (a service of continuous integration, a script) needs to run a shipment as trame ship runs it
 * here, computed by the engine from the graph and the project; a writer only gives it a form. Paths are from the root of
 * Trame's repository, where the launcher is.
 */
export interface RunPlan {
  /** The shipment, by the name trame ship takes, and its title. */
  readonly shipment: string
  readonly title: string
  /** The project, from the repository's root (the current directory for Trame itself). */
  readonly project: string
  /** The words that ship it, run from the project's directory, up to the option the person's name follows. */
  readonly command: readonly string[]
  /**
   * The option the name of whom the shipment is given for follows (since g148): a runner gives it as itself, for the
   * person who started it, under a delegation of the role that signs what it records (C4, D2).
   */
  readonly for?: string
  /** The words that install the packages the pinned generation was frozen with, when they are not Trame's. */
  readonly restore?: readonly string[]
  /** The file the writer writes, and the way from its directory back to the repository's root. */
  readonly file: string
  readonly toRoot: string
  /** The directories whose packages are installed from their lockfile, in order: Trame's, the libraries', the project's. */
  readonly installs: readonly string[]
  /** What a package the shipment's programs use asks once installed (Playwright: its browser), and where. */
  readonly prepares: readonly { readonly dir: string; readonly run: string }[]
  /**
   * What the place makes available once the shipment shipped, as the file the writer writes says (publishes): each
   * artefact by the name trame evidence takes, and where it is. Nothing unless the graph says so.
   */
  readonly delivers: readonly { readonly artifact: string; readonly path: string }[]
  /** Where the evidence is (the SDLC's file and the dossiers), for a place whose settings keep it. */
  readonly evidence: string
  /**
   * The words that record where an artefact was made available, run from the project's directory: the command, then the
   * artefact's name, the verdict, the option the person's name follows, the option the address follows.
   */
  readonly deployed: { readonly command: readonly string[]; readonly verdict: string; readonly by: string; readonly url: string }
  /**
   * The review of a branch (since g109): the words that write in Markdown, run from the project's directory, what its
   * declarations not yet published add to those published (the view review), and the project's lock, from its directory.
   * A place that reviews a pull request puts there the lock of the branch it merges into, then writes the review.
   */
  readonly review: { readonly command: readonly string[]; readonly lock: string }
  /**
   * Where the file written comes from in the graph (since g110): the artefact it is and the decision of its settings,
   * by their references, and the file that declares the artefact, from the repository's root. A writer says it at the
   * top of the file: to change what it says, change those nodes, then ship.
   */
  readonly from: { readonly artefact: string; readonly settings?: string; readonly declared?: string }
  /** The stages that follow (D2, since g148), in order: each runs once the one before shipped, with its own plan. */
  readonly then?: readonly RunPlan[]
}

/** The compiled graph, as a view sees it: the traversal API, plus what the compilation found. */

export interface Compilation extends Graph {
  modules(): { id: string; title: string }[]
  kinds(): KindInfo[]
  kindOf(v: View): KindInfo
  issues(scope?: { node?: View; module?: string }): Issue[]
  claims(v: View, side: ClaimSide): ClaimInfo[]
  /** The id of a module's document (the one where its nodes' cards live). */
  moduleDoc(module: string): string
  /** The resolutions (several claims on the same value) where this node is target or party. */
  resolutions(v?: View): ResolutionInfo[]
  /** Published in trame.lock? `undefined` when there is no lock. */
  published(v: View): boolean | undefined
  /** What the code does to published declarations. */
  lockIssues(): Issue[]
  /** A node's standard card. */
  card(v: View): Card
  /** One of a node's values, with the unit of its field. */
  value(target: View, path: string, raw: unknown): Inline
  resolution(r: ResolutionInfo): ResolutionBlock
  issueItem(i: Issue): IssueItem
  figureNode(v: View, layer: number): FigureNode
  /** The edges between these nodes. */
  figureEdges(nodes: View[]): FigureEdge[]
  /** The line that sums up a set: decisions to take, errors, the kinds' summaries. */
  summary(issues: Issue[], nodes: View[]): Inline[]
  /** All the dates that fields carry, with their role. */
  dates(): DateInfo[]
  counts(): { edges: number; inferred: number; derived: number }
  /** The literals written in code bodies (an engine that does not find them has no such method). */
  literals?(v?: View): LiteralInfo[]
  /**
   * A value of a quantity of the graph as written in its units, each number in words ("15 min"): undefined for a
   * quantity the graph does not have. Since g80.
   */
  shown?(value: Json, quantity: string): Json | undefined
  /** The literals of the language the project writes, its kinds and views: reported, they belong to no node. */
  languageLiterals?(): LanguageLiteral[]
  /** The libraries the project imports (an engine that imports none has no such method). */
  libraries?(): LibraryInfo[]
  /** A shipment's pipeline, the one trame ship runs (an engine before g63 has none). */
  pipeline?(shipment: View): Pipeline
}

/**
 * A library the project imports: its name, its version when frozen, its path from the project's root, the path of its index document, its
 * modules (their names in the project's graph), how many nodes it holds and its issues, which are its own.
 */
export interface LibraryInfo {
  name: string
  /** The version imported, when it is a frozen one. */
  version?: string
  path: string
  index: string
  modules: { id: string; title: string }[]
  nodes: number
  issues: Issue[]
}

export interface ViewArg {
  module?: string
  node?: View
}

export interface ViewOutput {
  title: string
  intro?: Inline[]
  blocks: Block[]
}

export interface ViewDef {
  name: string
  label: string
  /** Where the view files itself: one document per module, a document, a figure, a per-node view, the summary. */
  group: ViewGroup
  order?: number
  /** One instance per module, per node, or a single one. */
  per?: ViewScope
  /** For a per-node view: the nodes where it makes sense. */
  applies?(node: View, c: Compilation): boolean
  /** Written to docs/ by `trame build` (by default: everything except per-node views and the summary). */
  file?: boolean
  run(c: Compilation, arg: ViewArg): ViewOutput
}

export function defineView(def: ViewDef): ViewDef {
  if (def.order === undefined) def.order = placeIn(ViewName, def.name)
  views.push(def)
  return def
}

export type { Document }
