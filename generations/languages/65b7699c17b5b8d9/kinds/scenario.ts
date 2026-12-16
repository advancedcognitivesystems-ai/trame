import {
  defineKind, field, edge, hole, doc, Hole, Outcome, Status, KindName, EdgeName, BranchClass, BranchTest, BranchRun,
  type AnyNode, type Node, type Provided, type Provides, type FileBody, type Inline, type View, type Graph, type Block, HoleCode, keysOf,
} from "../trame/kernel"
import words from "./words"

const say = words()

/** Each class of branch, in its words (since g155): its name and what decides it. */
export const branchClassWords: Record<BranchClass, { name: () => string; meaning: () => string }> = {
  [BranchClass.word]: { name: say.branchWord, meaning: say.branchWordMeaning },
  [BranchClass.rule]: { name: say.branchRule, meaning: say.branchRuleMeaning },
  [BranchClass.business]: { name: say.branchBusiness, meaning: say.branchBusinessMeaning },
  [BranchClass.decided]: { name: say.branchDecided, meaning: say.branchDecidedMeaning },
  [BranchClass.answer]: { name: say.branchAnswer, meaning: say.branchAnswerMeaning },
  [BranchClass.internal]: { name: say.branchInternal, meaning: say.branchInternalMeaning },
}

/** How the scenarios ran a branch, in words (since g156). */
export const branchRunWords: Record<BranchRun, () => string> = {
  [BranchRun.both]: say.branchRunBoth, [BranchRun.oneWay]: say.branchRunOneWay, [BranchRun.never]: say.branchRunNever,
}

/** What a branch's condition tests, in words (since g155). */
export const branchTestWords: Record<BranchTest, () => string> = {
  [BranchTest.word]: say.branchTestWord, [BranchTest.equality]: say.branchTestEquality, [BranchTest.presence]: say.branchTestPresence,
  [BranchTest.threshold]: say.branchTestThreshold, [BranchTest.membership]: say.branchTestMembership, [BranchTest.truth]: say.branchTestTruth,
}

/**
 * The branches of a node's bodies, counted by class (since g155): what the code's card shows. Nothing from an engine
 * before g155, nor while the language of its bodies leaves them unread.
 */
export const branchesShown = (self: View, g: Graph): Block[] => {
  const found = g.branches?.(self) ?? []
  const counted = Object.values(BranchClass).map((cls) => ({ cls, n: found.filter((b) => b.class === cls).length })).filter(({ n }) => n > g.lib.counts.zero)
  const measured = found.filter((b) => b.run !== undefined)
  const both = measured.filter((b) => b.run === BranchRun.both)
  return g.lib.counts.isEmpty(found) ? [] : [
    doc.para(say.codeBranches(found.length)),
    doc.facts(counted.map(({ cls, n }) => ({ label: branchClassWords[cls].name(), value: [String(n)] }))),
    ...(g.lib.counts.any(measured) ? [doc.para(say.codeBranchesRunBothWays(both.length, measured.length))] : []),
  ]
}

/** The classes of branch a node's value decides: a word compared, a rule, a flag or a threshold (since g155). */
const decidedClasses = new Set<BranchClass>([BranchClass.word, BranchClass.rule, BranchClass.decided])

/**
 * The branches of the code a node decides (since g155): those whose condition reads its value (a decision, a port's
 * settings) and that its value decides; a port only asked (the product's data, an answer) decides none.
 */
export const decidingShown = (self: View, g: Graph): Block[] => {
  const { counts, positions, punctuation } = g.lib
  const deciding = (g.branches?.() ?? []).filter((b) => decidedClasses.has(b.class) && b.reads.some((r) => r.ref === self.ref))
  return counts.isEmpty(deciding) ? [] : [
    doc.para(say.decisionDecidesBranches(deciding.length)),
    doc.list(deciding.map((b): Inline[] => [
      doc.ref(b.node), punctuation.items, doc.ident(positions.reference(b.file, b.line)), punctuation.items,
      branchClassWords[b.class].name(), punctuation.items, doc.ident(b.condition),
    ])),
  ]
}

/**
 * The status of code from what verifies it: the scenarios, and the checks whose program runs it on a machine. Violated
 * or blocked as soon as one is; held when all hold; unknown while nothing verifies it, or one has not held yet.
 */
export const verifiedStatus = (self: View, g: Graph): Status => {
  const all = g.from(self).in(EdgeName.verifies).nodes().map((s) => s.status)
  if (g.lib.counts.isEmpty(all)) return Status.unknown
  if (all.includes(Status.violated)) return Status.violated
  if (all.includes(Status.blocked)) return Status.blocked
  return all.every((s) => s === Status.held) ? Status.held : Status.unknown
}

/**
 * What runs when these nodes are wired in an environment: each node the wiring builds, and what those nodes use
 * directly in their code (a rule that calls another rule, a value read in the code), as far as it goes.
 */
export const wiredBy = (g: Graph, nodes: View[], env: View | undefined): View[] => {
  const runs = new Map(g.plan(nodes, env).steps.map((s) => [s.node.ref, s.node]))
  const pending = [...runs.values()]
  for (let v = pending.pop(); v !== undefined; v = pending.pop()) {
    for (const used of g.from(v).out(EdgeName.uses).nodes()) {
      if (runs.has(used.ref)) continue
      runs.set(used.ref, used)
      pending.push(used)
    }
  }
  return [...runs.values()]
}

/** What a scenario receives to say what it checks. */
export type Check = (name: string, ok: boolean) => void
export type Run = (check: Check) => Promise<void>

interface Result {
  name: string
  status: Outcome
  waiting?: { ref: string; title: string; suffix: string }
  error?: string
}

/** Plays a scenario: wires it in its environment and runs it, each check it makes with its outcome. */
const play = async (self: View, verifies: readonly View[], env: View | undefined, g: Graph): Promise<Result[]> => {
  const out: Result[] = []
  const fail = (name: string, e: unknown) => {
    if (e instanceof Hole) {
      for (const v of verifies) g.blocked(e, { one: say.scenarioNoun(), many: say.scenarioNouns() }, v)
      const v = g.view(e.node)
      out.push({ name, status: Outcome.blocked, waiting: { ref: v.ref, title: v.title, suffix: e.label.startsWith(v.id) ? e.label.slice(v.id.length) : g.lib.texts.empty } })
    } else out.push({ name, status: Outcome.error, error: (e as Error).message })
  }
  let run: Run
  try {
    run = (await g.wire([{ name: self.ref, node: self }], env, givenOf(self, g)))[self.ref] as Run
  } catch (e) {
    fail(say.scenarioWiring(), e)
    return out
  }
  try {
    await run((name, ok) => out.push({ name, status: ok ? Outcome.passed : Outcome.failed }))
  } catch (e) {
    fail(g.lib.counts.any(out) ? say.scenarioRestOfTheScenario() : say.scenarioRun(), e)
  }
  return out
}

const fields = {
  owner: field.owner(),
  deps: field.deps(),
  body: field.body(),
  /** The values it gives the decisions it decides for itself, in their order (since g164). */
  values: field.value<readonly unknown[]>(),
}
const F = keysOf(fields)

const edges = {
  [EdgeName.verifies]: edge.many([KindName.entry, KindName.function, KindName.implementation, KindName.requirement, KindName.component], { label: say.scenarioVerifies(), inverse: say.scenarioVerifiedBy() }),
  env: edge.one([KindName.environment], { label: say.bindingIn(), inverse: say.scenarioScenarios() }),
  /** The decisions it gives a value of its own, wired so in its run only (since g164). */
  gives: edge.many([KindName.decision], { label: say.scenarioGives(), inverse: say.scenarioGivenBy() }),
}
const E = keysOf(edges)

/** The values a scenario gives its decisions, each with its decision (since g164): what its run is wired with. */
const givenOf = (self: View, g: Graph): { node: View; value: unknown }[] => {
  const values = self.field(F.values)
  const list: readonly unknown[] = Array.isArray(values) ? values : []
  return g.from(self).out(E.gives).nodes().map((node, i) => ({ node, value: list[i] }))
}

/**
 * A scenario: real code, wired in an environment (often "Test"), that checks an entry point or a requirement.
 * It runs at compile time, like acceptance criteria. It may decide a value for itself, in its run only (since g164).
 */
const kind = defineKind({
  name: KindName.scenario,
  label: { one: say.scenarioScenario(), many: say.scenarioScenarios() },
  fields,
  edges,

  async evaluate(self, g): Promise<Result[]> {
    // Played once for what it wires and the files its project reads: kept while they are as they were, when it held.
    const played = () => play(self, self.verifies, self.env, g)
    if (!g.kept) return played()
    const code = g.code?.([self, ...wiredBy(g, self.dependencies.map((d) => d.node), self.env)])
    const held = (r: Result[]) => g.lib.counts.any(r) && r.every((x) => x.status === Outcome.passed)
    // Inside a measure of the code it runs, when the engine measures (since g156).
    const run = g.played ?? g.kept
    return code === undefined ? played() : run([self.ref, self.env?.ref, code], played, held)
  },

  status(self, g) {
    const r = self.result<Result[]>()
    if (!r || g.lib.counts.isEmpty(r)) return Status.unknown
    if (r.some((x) => x.status === Outcome.failed || x.status === Outcome.error)) return Status.violated
    if (r.some((x) => x.status === Outcome.blocked)) return Status.blocked
    return Status.held
  },

  holes: (self, g) => {
    // What it says it verifies, it runs: a node its dependencies do not wire in its environment is a claim nothing backs.
    const wired = new Set(wiredBy(g, self.dependencies.map((d) => d.node), self.env).map((v) => v.ref))
    return [
      ...(self.result<Result[]>() ?? [])
        .filter((r) => r.status === Outcome.failed || r.status === Outcome.error)
        .map((r) => hole.error(HoleCode.scenarioFailed, r.error ? say.scenarioScenarioFailed(r.name, r.error) : say.scenarioCheckNotMet(r.name))),
      ...g.from(self).out(EdgeName.verifies).where((v) => !wired.has(v.ref)).nodes().map((v) => hole.error(HoleCode.verifiesUnrun, say.scenarioVerifiesUnwired(v.title))),
      // A decision it decides for itself that nothing it runs reads decides nothing (since g164).
      ...g.from(self).out(E.gives).where((d) => !wired.has(d.ref)).nodes().map((d) => hole.warning(HoleCode.givenUnread, say.scenarioGivenUnread(d.title))),
    ]
  },

  render(self, g) {
    const r = self.result<Result[]>() ?? []
    const detail = (x: Result): Inline[] | undefined =>
      x.waiting ? [...say.acceptanceWaitingFor(doc.refTo(x.waiting)), x.waiting.suffix] : x.error ? [x.error] : undefined
    // The code it runs, as its environment wires it: what it may say it verifies.
    const code = new Set<string>([KindName.entry, KindName.function, KindName.implementation])
    const runs = wiredBy(g, self.dependencies.map((d) => d.node), self.env).filter((v) => code.has(v.kind))
    const given = givenOf(self, g)
    return [
      doc.checks(r.map((x) => ({ name: x.name, outcome: x.status, detail: detail(x) })), [self.title, say.scenarioIn(), doc.ref(self.env)]),
      ...(g.lib.counts.any(given) ? [doc.para(say.scenarioDecidesItself()), doc.facts(given.map((x) => ({ label: x.node.title, value: [doc.value(x.value)] })))] : []),
      ...(g.lib.counts.any(runs) ? [doc.details(say.scenarioRuns(runs.length), [doc.para(...g.lib.lists.enumeration(runs.map(doc.ref)))])] : []),
    ]
  },

  summary(selves, g) {
    const all = selves.flatMap((s) => s.result<Result[]>() ?? [])
    if (g.lib.counts.isEmpty(all)) return undefined
    return say.scenarioPassedOutOf(all.filter((r) => r.status === Outcome.passed).length, all.length)
  },
})

type Deps = Record<string, AnyNode>

/** A value a scenario gives a decision, in its run only (since g164): made by decides. */
export interface Given {
  readonly decision: Node<"decision">
  readonly value: unknown
}

/** A decision given a value of the scenario's own, in its run only, typed as the decision's value (since g164). */
export const decides = <T>(decision: Node<"decision"> & Provides<T>, value: NoInfer<T>): Given => ({ decision, value })

interface ScenarioInput<D extends Deps> {
  owner: string
  /** What it verifies: code it wires (entry points, functions, implementations, components) or requirements it calls. */
  verifies: readonly Node<"entry" | "function" | "implementation" | "requirement" | "component">[]
  env: Node<"environment">
  deps: D
  body: ((deps: Provided<D>) => Run) | FileBody<(deps: Provided<D>) => Run>
  /** The decisions it decides for itself, wired so in its run only (since g164): each made by decides. */
  given?: readonly Given[]
}

export function scenario<D extends Deps>(input: ScenarioInput<D>): Node<"scenario"> {
  const { given, ...rest } = input
  return kind((given ? { ...rest, [E.gives]: given.map((x) => x.decision), [F.values]: given.map((x) => x.value) } : rest) as never) as never
}

export const scenarioKind = kind
