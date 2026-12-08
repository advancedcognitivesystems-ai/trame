import {
  defineKind, field, optional, edge, optionalEdge, doc, hole, keysOf, edgesOf, Status, KindName, EdgeName, TriggerType, EntryField, EntryEdge,
  OwnedField, Identity, isPlain, isNode, GuardEffect, type Caller, type AnyNode, type Node, type Provides, type HasDeps, type Provided, type FileBody, type Signature, type View, type Graph, HoleCode,
} from "../trame/kernel"
import { verifiedStatus, branchesShown } from "./scenario"
import { carriedBy, bySystem, overEveryOwner } from "./audience"
import words from "./words"

const say = words()

/** A word a command reads in its place on its line, before any option: what it is, whether it may be left out. */
export interface CommandArgument {
  name: string
  meaning: string
  optional?: boolean
}

/** An option a command reads after its flag (the long option of its name): what it means, and what follows it when it takes a value. */
export interface CommandOption {
  name: string
  meaning: string
  /** What follows the flag, in words, when the option takes a value; none for a switch. */
  takes?: string
}

/** What a command declares of its line (since 28 November): its help, its arguments in their order, its options. */
export interface CommandLine {
  help?: string
  arguments?: readonly CommandArgument[]
  options?: readonly CommandOption[]
}

/** What a command receives: its line as typed, and, read by what exposes it, its arguments and its options by name. */
export interface CommandRequest {
  params: Record<string, string>
  body?: {
    args: readonly string[]
    arguments?: Readonly<Record<string, string>>
    options?: Readonly<Record<string, string | true>>
  }
}

/** What triggers an entry point. An HTTP request or a command today; a message or a schedule tomorrow. */
export type Trigger =
  | { type: typeof TriggerType.http; method: "GET" | "POST" | "PUT" | "DELETE"; path: string }
  | ({ type: typeof TriggerType.command; name: string } & CommandLine)
  | { type: typeof TriggerType.message; queue: string }
  | { type: typeof TriggerType.scheduled; when: string }
  | { type: typeof TriggerType.load }

export const http = (method: "GET" | "POST" | "PUT" | "DELETE", path: string): Trigger => ({ type: TriggerType.http, method, path })
/** `command("plan")`, `command("plan", "help")`, or `command("view", { help, arguments: [{ name, meaning }], options: [{ name, meaning, takes }] })`. */
export const command = (name: string, line?: string | CommandLine): Trigger =>
  ({ type: TriggerType.command, name, ...(isPlain(line) ? line : line ? { help: line } : {}) })
/** The loading of the page that runs the component: a page shown in a browser. */
export const load = (): Trigger => ({ type: TriggerType.load })

/** What an entry point triggered by a request receives and returns. */
export interface Request {
  params: Record<string, string>
  body?: unknown
  /**
   * The request's headers, by their names in lower case, as the exposure read them (since g153): what tells who calls
   * (Authorization), which the program's admission reads.
   */
  headers?: Readonly<Record<string, string>>
  /** Who calls, once the program admitted them (C7, since g153): for an entry point whose audience carries an identity. */
  caller?: Caller
}
export interface Response {
  status?: number
  body: unknown
}
export type Handler = (request: Request) => Promise<Response>

/**
 * What a rule that guards an entry point is asked (C7, since g154): who calls, and their request. It answers whether it
 * applies; a rule that fails is indeterminate, as XACML 3.0 says.
 */
export interface Guarded {
  readonly caller: Caller
  readonly request: Request
}
/**
 * A rule that guards an entry point: code of the graph that answers whether it applies to a call. A requirement, whose
 * criteria play it, when it answers at once; a function, which scenarios verify, when it reads what it needs (a
 * relation, a record).
 */
export type GuardRule = (asked: Guarded) => boolean | Promise<boolean>
/** A guard: a rule of the graph, and what it does when it applies (it permits the call, or denies it). */
export interface Guard {
  readonly effect: GuardEffect
  readonly rule: Node<typeof KindName.requirement | typeof KindName.function> & Provides<GuardRule>
}
/** A guard that permits the call when its rule applies. */
export const permit = (rule: Guard["rule"]): Guard => ({ effect: GuardEffect.permit, rule })
/** A guard that denies the call when its rule applies. */
export const deny = (rule: Guard["rule"]): Guard => ({ effect: GuardEffect.deny, rule })

const fields = {
  owner: field.owner(),
  [EntryField.trigger]: field.value<Trigger>(say.entryPointTrigger()),
  [EntryField.guards]: optional(field.value<readonly Guard[]>(say.entryPointGuards())),
  deps: optional(field.deps()),
  body: field.body(),
}
const F = keysOf(fields)

/** An entry point: a function a component exposes to the world. */
const kind = defineKind({
  name: KindName.entry,
  label: { one: say.entryPointEntryPoint(), many: say.entryPointEntryPoints() },
  renderOwns: [F.trigger, F.guards],
  fields,
  edges: {
    [EdgeName.serves]: optionalEdge(edge.many([KindName.requirement, KindName.goal], { label: say.adrServes(), inverse: say.adrServedBy() })),
    [EdgeName.partOf]: edge.one([KindName.component], { label: say.entryPointPartOf(), inverse: say.entryPointExposes() }),
    [EntryEdge.audience]: edge.one([KindName.audience], { label: say.audienceFor(), inverse: say.audienceCalls() }),
  },

  /** Its status: that of the scenarios and the checks that verify it. */
  status: (self, g) => verifiedStatus(self, g),

  /**
   * Who may call it (C6): it says its audience. One nobody calls (a schedule, a message) is for nothing a person
   * triggers; and the records it reaches, in each environment its component runs in, are those its audience may be
   * scoped to: records that belong to a person or a tenant ask an audience that carries one, or reaches every owner's.
   */
  holes: (self, g) => {
    const audience = g.from(self).out(EntryEdge.audience).first()
    if (!audience) return [hole.error(HoleCode.entryWithoutAudience, say.entryPointWithoutAudience(), self.owner)]
    const t = self.field(F.trigger) as Trigger | undefined
    const called = !!t && g.lib.values.isObject(t) && t.type !== TriggerType.scheduled && t.type !== TriggerType.message
    // Its guards (since g154): each names a rule of the graph, and only an admission runs them, for callers it identifies.
    const guards = guardsOf(self, g)
    return [
      ...guards.filter((x) => x.rule?.kind !== KindName.requirement && x.rule?.kind !== KindName.function).map((x) =>
        hole.error(HoleCode.guardNotARule, say.entryPointGuardNotARule(x.rule?.title ?? String(x.said)), self.owner)),
      g.lib.counts.any(guards) && !g.lib.counts.any(carriedBy(audience)) &&
        hole.error(HoleCode.guardsWithoutCaller, say.entryPointGuardsWithoutCaller(audience.title), self.owner),
      bySystem(audience) && called && hole.error(HoleCode.systemCalledByPeople, say.entryPointSystemCalled(audience.title, triggerWords(t)), self.owner),
      ...ownedUnreached(self, audience, g).map((u) => hole.error(HoleCode.ownerNotCarried, say.entryPointOwnedUnreached(
        audience.title, u.data.title, g.lib.texts.concat(g.lib.lists.conjunction(u.identities.map(identityWord)).map(String)),
        g.lib.texts.concat(g.lib.lists.conjunction(u.environments.map((e) => e.title)).map(String)),
      ), self.owner)),
    ]
  },

  render(self, g) {
    const t = self.field(F.trigger) as Trigger | undefined
    if (!t || !g.lib.values.isObject(t)) return branchesShown(self, g)
    const blocks = [doc.para(say.entryPointTriggeredBy(), doc.ident(triggerWords(t)))]
    // Its guards, in their order: what each does when its rule applies.
    const guards = guardsOf(self, g).filter((x) => x.rule)
    if (g.lib.counts.any(guards)) {
      blocks.push(doc.table([say.entryPointGuardEffect(), say.entryPointGuardRule()],
        guards.map((x) => [[x.effect === GuardEffect.permit ? say.entryPointPermits() : say.entryPointDenies()], [doc.ref(x.rule!)]])))
    }
    if (t.type !== TriggerType.command) return [...blocks, ...branchesShown(self, g)]
    // What the command reads on its line (since 28 November): its arguments in their order, then its options.
    const args = t.arguments ?? []
    const options = t.options ?? []
    if (g.lib.counts.any(args)) {
      blocks.push(doc.table([say.entryPointArgument(), say.entryPointMeaning()],
        args.map((a) => [[doc.ident(a.name)], [a.optional ? say.entryPointMayBeLeftOut(a.meaning) : a.meaning]])))
    }
    if (g.lib.counts.any(options)) {
      blocks.push(doc.table([say.entryPointOption(), say.entryPointMeaning()],
        options.map((o) => [[doc.ident(o.name)], [o.takes ? say.entryPointOptionTakes(o.meaning, o.takes) : o.meaning]])))
    }
    return [...blocks, ...branchesShown(self, g)]
  },
})

/** The guards an entry point declares, in their order: each effect, and the rule it names as the graph has it (if a node). */
const guardsOf = (self: View, g: Graph): { effect: GuardEffect; rule?: View; said: unknown }[] => {
  const said = self.field(F.guards)
  if (!Array.isArray(said)) return []
  return said.flatMap((x: unknown) => {
    if (!g.lib.values.isObject(x)) return []
    const { effect, rule } = x as { effect?: unknown; rule?: unknown }
    const known = Object.values(GuardEffect).find((w) => w === effect)
    return known ? [{ effect: known, rule: isNode(rule) ? g.view(rule as AnyNode) : undefined, said: rule }] : []
  })
}

/** A trigger, in words. */
const triggerWords = (t: Trigger | undefined): string =>
  !t ? String() : t.type === TriggerType.http ? say.entryPointRequest(t.method, t.path)
    : t.type === TriggerType.command ? say.entryPointCommand(t.name)
      : t.type === TriggerType.message ? say.entryPointMessageOn(t.queue)
        : t.type === TriggerType.load ? say.entryPointThePageLoads() : say.entryPointScheduled(t.when)

/** An identity, in words. */
const identityWord = (i: Identity): string => (i === Identity.person ? say.audiencePerson() : say.audienceTenant())

/** The identities a node's records belong to, as its kind says (an entity of data: `ownedBy`); none for anything else. */
const ownersOf = (v: View, g: Graph): Identity[] => {
  const owned = v.field(OwnedField.ownedBy)
  return owned && g.lib.values.isObject(owned) ? Object.values(Identity).filter((i) => i in owned) : []
}

/** Records an entry point reaches: the node that holds them, the identities they belong to, where it reaches them. */
export interface Owned {
  data: View
  identities: Identity[]
  environments: View[]
}

/**
 * The records an entry point reaches that belong to someone (a person, a tenant), in each environment its component
 * runs in: what it wires there, through its ports, to the data.
 */
export const ownedReached = (self: View, g: Graph): Owned[] => {
  const component = g.from(self).out(EdgeName.partOf).first()
  if (!component) return []
  const named = g.from(component).out(EdgeName.environments).nodes()
  const envs = named.length ? named : g.all(KindName.environment).nodes().filter((v) => v.library === component.library)
  const found = new Map<AnyNode, Owned>()
  for (const env of envs) {
    for (const step of g.plan([self], env).steps) {
      const identities = ownersOf(step.node, g)
      if (!identities.length) continue
      const known = found.get(step.node.node) ?? { data: step.node, identities, environments: [] }
      known.environments.push(env)
      found.set(step.node.node, known)
    }
  }
  return [...found.values()]
}

/**
 * The records an entry point reaches that belong to an identity its audience does not carry, with those identities. An
 * audience that reaches every owner's records reaches them all.
 */
export const ownedUnreached = (self: View, audience: View, g: Graph): Owned[] => {
  if (overEveryOwner(audience)) return []
  const carried = carriedBy(audience)
  return ownedReached(self, g).map((o) => ({ ...o, identities: o.identities.filter((i) => !carried.includes(i)) })).filter((o) => o.identities.length)
}

/** Where an entry point is called from, by its trigger: a network, a machine, a device; nobody, for a schedule or a message. */
export const ReachFrom = keysOf({
  network: say.entryPointFromNetwork(), machine: say.entryPointFromMachine(), device: say.entryPointFromDevice(), nobody: say.entryPointFromNobody(),
})
export const reachOf = (t: Trigger | undefined): (typeof ReachFrom)[keyof typeof ReachFrom] =>
  t?.type === TriggerType.http ? ReachFrom.network : t?.type === TriggerType.command ? ReachFrom.machine
    : t?.type === TriggerType.load ? ReachFrom.device : ReachFrom.nobody

type Deps = Record<string, AnyNode>

interface EntryPointInput<D extends Deps> {
  owner: string
  trigger: Trigger
  in: Node<typeof KindName.component>
  /** Who may call it (C6): an audience of std (Anyone, TheSystem, TheOperators) or of the product. */
  for: Node<typeof KindName.audience>
  serves?: readonly Node<typeof KindName.requirement | typeof KindName.goal>[]
  deps?: D
  /** The rules that guard it, in their order, each with its effect (C7, since g154): `[permit(Rule), deny(Other)]`. */
  guards?: readonly Guard[]
  body: ((deps: Provided<D>) => Handler | Promise<Handler>) | FileBody<(deps: Provided<D>) => Handler | Promise<Handler>>
  signature?: Signature<Handler>
}

export function entryPoint<D extends Deps = {}>(input: EntryPointInput<D>): Node<"entry"> & Provides<Handler> & HasDeps<D> {
  const { signature: _s, ...rest } = input
  return kind(rest as never) as never
}

export const entryKind = kind
export const entryFields = F
