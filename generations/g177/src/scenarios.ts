/** Trame · Scenarios */

import { EntryField, HoleCode, Identity, KindName, Severity, Status, BranchClass, BranchForm, BranchRun, BranchTest, DependencyGives, ParameterRead, type Admitted } from "../trame/kernel"
import type { BranchFound } from "./code/engine/static-analysis"
import { BranchClassing, TwoWays, TwoWaysPlaces } from "./branches"
import { V8Coverage } from "./platform"
import { UnitSymbols } from "#std/measures"
import { scenario } from "../kinds/scenario"
import { decision } from "../kinds/decision"
import { fn } from "../kinds/function"
import { binding } from "../kinds/binding"
import { extensionPoint } from "../kinds/port"
import { Plugin } from "#std/patterns"
import { Process, Clock, FileReading, Paths, WriteLog, TerminalLog, Test, CodeCoverage, TypeChecking, ModuleLoader } from "./architecture"
import {
  Compiler, Laws, Project, StaticAnalysis, Wiring, GraphApi, CompilationApi, Views, MachineOutputs, Lock, Cycles, Generator, Fingerprints,
  References, Positions, JudgedHarder,
} from "./engine"
import { Preparation } from "./commands"
import { Assembly, TypeScriptOptions } from "./engine"
import { TypeScriptWriter } from "./typescript"
import { FrozenApi } from "./conventions"
import { ExitStatus, NodeEncodings } from "#std/system"
import { CommandMessages, ScenarioMessages } from "./messages"
import { Lists, Dates } from "#documents/language"
import { Counts, Texts } from "#std/algebra"
import { TrameCommands, Layout } from "./conventions"
import { RealTypeScript, TsxLoader, TramePrelude, NodePaths, ExampleProcess, MemoryFiles, MemoryTerminal, StoppedClock, ResultsInTheProcess, ReadingsOnDisk, AcrossEngines, CheckedByTypeScriptSix, CheckedByTypeScriptSeven } from "./platform"
import { FileRendering, Common, MarkdownSyntax, MermaidDiagrams } from "#documents/rendering"
import { VisibleText } from "./documents"
import { Punctuation, Units, DocumentsWrittenIn, InTheDecidedLanguage } from "#documents/language"
import { VersionOrder } from "./packages"
import { amend } from "../kinds/amendment"

/**
 * Shape of the example
 * How many scenarios the example project holds: the described engine must find them all.
 */
export const ExampleShape = decision<{ scenarios: number }>({ owner: "trame", value: { scenarios: 6 } })

/**
 * A name read apart
 * The name of a library the example imports, and a project beside it that leads that name elsewhere: examples/staged,
 * which reads std at a released version where the example reads std as it is.
 */
export const NameReadApart = decision<{ specifier: string; elsewhere: string }>({
  owner: "trame",
  value: { specifier: "#std/algebra", elsewhere: "../staged" },
})

/**
 * Another project read apart
 * The example read, then examples/staged read apart (since g177): inside, the example's names no longer lead its files
 * where the example leads them; once it is left, they lead them as before. Until g177 the last project read kept them,
 * and std's page, bundled after its scenarios had read another project, found no #documents/browser on a runner.
 */
export const ReadApart = scenario({
  owner: "trame",
  verifies: [Compiler, TsxLoader],
  env: Test,
  deps: { compiler: Compiler, loader: ModuleLoader, currentProcess: Process, paths: Paths, given: NameReadApart, messages: ScenarioMessages },
  body: ({ compiler, loader, currentProcess, paths, given, messages }) => async (check) => {
    const root = currentProcess.cwd()
    await compiler.load(root)
    const before = loader.resolve(given.specifier, root)
    const inside = await compiler.apart(async () => {
      await compiler.load(paths.resolve(root, given.elsewhere))
      return loader.resolve(given.specifier, root)
    })
    check(messages.readApartLeadsInside(given.specifier), before !== undefined && inside !== before)
    check(messages.readApartGivesBack(given.specifier), loader.resolve(given.specifier, root) === before)
  },
})

/**
 * The described engine compiles the example
 * The compiler assembled from this graph loads the reservations project (its files read from the disk, its TypeScript
 * run by tsx and checked by the compiler of TypeScript, its declarations read statically) and compiles it at the date of
 * the scenarios: every scenario of the example found, wired and held. Loaded again in the same process, it reads the
 * same: the reading the compiler of TypeScript made is kept, its files unchanged, beside the example too (since g170).
 */
export const CompileExample = scenario({
  owner: "trame",
  verifies: [
    Compiler, Project, StaticAnalysis, Wiring, GraphApi, RealTypeScript, TsxLoader, TramePrelude, MemoryFiles, NodePaths, ExampleProcess,
    ResultsInTheProcess, ReadingsOnDisk, AcrossEngines,
  ],
  env: Test,
  deps: { compiler: Compiler, currentProcess: Process, clock: Clock, shape: ExampleShape, counts: Counts, messages: ScenarioMessages },
  body: ({ compiler, currentProcess, clock, shape, counts, messages }) => async (check) => {
    const root = currentProcess.cwd()
    await compiler.loadKinds(root)
    const l = await compiler.load(root)
    check(messages.typeScriptAcceptsTheExample(), counts.isEmpty(l.typeErrors))
    const c = await compiler.compileAt(l, clock.today())
    const scenarios = c.nodes.filter((n) => c.graph.view(n).kind === KindName.scenario)
    check(messages.exampleNodes(c.nodes.length, scenarios.length), scenarios.length === shape.scenarios)
    check(messages.noErrorInTheExample(), c.diags.every((d) => d.severity !== Severity.error))
    check(messages.exampleScenariosHold(), scenarios.every((n) => c.graph.view(n).status === Status.held))
    const again = await compiler.load(root)
    const same = (a: typeof l, b: typeof l) => JSON.stringify([...a.infos.values()]) === JSON.stringify([...b.infos.values()]) &&
      JSON.stringify(a.typeErrors) === JSON.stringify(b.typeErrors)
    check(messages.loadedAgainReadsTheSame(), same(l, again))
  },
})

/**
 * A day an amendment of a body is in force
 * A day of the launch of the example's ultra chargers, when an amendment makes the rule of its refunds otherwise: the
 * rule, its criteria and the amendment, by their references; a reservation on an ultra charger cancelled at the last
 * moment (its price, the lead time in seconds); the component and the environment it is assembled for.
 */
export const AmendedDay = decision<{
  day: string; rule: string; criteria: string; amendment: string; reservation: { charger: string; price: number }; lead: number
  component: string; environment: string
}>({
  owner: "trame",
  value: {
    day: "2026-11-15", rule: "cancellation.Refund", criteria: "cancellation.RefundCriteria", amendment: "committee.UltraLaunch",
    reservation: { charger: "ultra", price: 40 }, lead: 0, component: "ReservationsApi", environment: "Local",
  },
})

/**
 * An entry point for callers to identify, in the example
 * The example's component, the environment it is assembled for, and an entry point whose audience carries a person
 * (a driver reading their reservation).
 */
export const AdmittedEntry = decision<{ component: string; environment: string; entry: string }>({
  owner: "trame",
  value: { component: "ReservationsApi", environment: "Local", entry: "api.ReadReservation" },
})

/**
 * What an audience asks is written before the body
 * The example's API assembled: the entry point whose audience carries a person is written into the program with what
 * its audience asks of its callers (the person it carries, no role, not every owner's records), which the program's
 * admission reads before its body (C7, since g153).
 */
export const AdmissionWrittenBeforeTheBody = scenario({
  owner: "trame",
  verifies: [Assembly, TypeScriptWriter],
  env: Test,
  deps: { compiler: Compiler, currentProcess: Process, assembly: Assembly, clock: Clock, given: AdmittedEntry, counts: Counts, messages: ScenarioMessages },
  body: ({ compiler, currentProcess, assembly, clock, given, counts, messages }) => async (check) => {
    const root = currentProcess.cwd()
    const c = await compiler.compileAt(await compiler.load(root), clock.today())
    const { assembly: a, errors } = assembly.prepareAssembly(c, root, given.component, given.environment)
    const entry = a?.entries.find((e) => c.graph.view(e).ref === given.entry)
    const asked = entry ? (a?.entryFields.get(entry)?.[EntryField.admitted] as Admitted | undefined) : undefined
    const expected: Admitted = { carries: [Identity.person], admits: [], everyOwner: false }
    const program = a ? assembly.emitAssembly(a).files.find((f) => !f.launches)?.content : undefined
    check(messages.admissionWritten(given.entry), counts.isEmpty(errors) && JSON.stringify(asked) === JSON.stringify(expected) &&
      !!program?.includes(JSON.stringify({ [EntryField.admitted]: expected }).slice(counts.one, -counts.one)))
  },
})

/**
 * An entry point guarded by rules, in the example
 * The example's entry point whose guards permit by one rule and deny by another, in that order, with the rules by
 * their references.
 */
export const GuardedEntry = decision<{ component: string; environment: string; entry: string; guards: { effect: string; rule: string }[] }>({
  owner: "trame",
  value: {
    component: "ReservationsApi", environment: "Local", entry: "api.CancelForADriver",
    guards: [{ effect: "permit", rule: "rules.NotStartedYet" }, { effect: "deny", rule: "rules.OnAnUltraCharger" }],
  },
})

/**
 * The rules that guard an entry point are built with it
 * The example's API assembled: the guards of an entry point are written before its body with what its audience admits,
 * each rule by its reference and its effect, in their order; the program builds each rule and hands them to the
 * component in the same order (C7, since g154).
 */
export const GuardsBuiltWithTheEntry = scenario({
  owner: "trame",
  verifies: [Assembly, TypeScriptWriter],
  env: Test,
  deps: { compiler: Compiler, currentProcess: Process, assembly: Assembly, clock: Clock, given: GuardedEntry, frozen: FrozenApi, counts: Counts, messages: ScenarioMessages },
  body: ({ compiler, currentProcess, assembly, clock, given, frozen, counts, messages }) => async (check) => {
    const root = currentProcess.cwd()
    const c = await compiler.compileAt(await compiler.load(root), clock.today())
    const { assembly: a, errors } = assembly.prepareAssembly(c, root, given.component, given.environment)
    const entry = a?.entries.find((e) => c.graph.view(e).ref === given.entry)
    const asked = entry ? (a?.entryFields.get(entry)?.[EntryField.admitted] as Admitted | undefined) : undefined
    const built = entry ? (a?.entryGuards.get(entry) ?? []) : []
    const names = built.map((n) => a?.plan.names.get(n))
    const program = a ? assembly.emitAssembly(a).files.find((f) => !f.launches)?.content : undefined
    check(messages.guardsBuilt(given.entry), counts.isEmpty(errors) && JSON.stringify(asked?.guards) === JSON.stringify(given.guards) &&
      JSON.stringify(built.map((n) => c.graph.view(n).ref)) === JSON.stringify(given.guards.map((g) => g.rule)) &&
      names.every((n) => !!n && !!program?.includes(n)) && !!program?.includes(frozen.guards))
  },
})

/**
 * A body amended runs amended
 * The example compiled on a day an amendment of a rule's body is in force: the rule called is the rule as amended (a
 * cancellation at the last moment on an ultra charger refunds the whole price) and holds its criteria; its component,
 * assembled that day, composes the rule with that amendment in the program (since g105).
 */
export const AmendedBodiesRun = scenario({
  owner: "trame",
  verifies: [Compiler, Wiring, Assembly, TypeScriptWriter],
  env: Test,
  deps: { compiler: Compiler, currentProcess: Process, assembly: Assembly, frozen: FrozenApi, given: AmendedDay, counts: Counts, messages: ScenarioMessages },
  body: ({ compiler, currentProcess, assembly, frozen, given, counts, messages }) => async (check) => {
    const root = currentProcess.cwd()
    const c = await compiler.compileAt(await compiler.load(root), given.day)
    const view = (ref: string) => c.nodes.map((n) => c.graph.view(n)).find((v) => v.ref === ref)
    const rule = view(given.rule)
    const refunded = rule ? (rule.node as unknown as (r: unknown, lead: number) => number)(given.reservation, given.lead) : undefined
    check(messages.amendedRuleRuns(given.rule, given.day), refunded === given.reservation.price && view(given.criteria)?.status === Status.held)
    const { assembly: a, errors } = assembly.prepareAssembly(c, root, given.component, given.environment)
    const composed = a && rule ? a.bodies.get(rule.node)?.amendments.map((n) => c.graph.view(n).ref) : undefined
    const program = a ? assembly.emitAssembly(a).files.find((f) => !f.launches)?.content : undefined
    check(messages.amendedBodyAssembled(given.component, given.environment), counts.isEmpty(errors) && composed?.join() === given.amendment &&
      !!program?.includes(frozen.amended))
  },
})

/**
 * Branches to class
 * Two branches as TypeScript reads them, and what their parameters bring: the word of a setting compared with a constant
 * (`settings.mode === Modes.fast`), a decided limit against what the body receives (`fee > limit.value`); and a node of
 * the example whose branch reads what a port answers for the request it receives (its guard rule NotStartedYet).
 */
export const BranchSamples = decision<{ hidden: BranchFound; rule: BranchFound; brings: Record<string, DependencyGives>; data: string; counted: Record<string, number> }>({
  owner: "trame",
  value: {
    hidden: {
      form: BranchForm.if, file: "sample.ts", line: 1, condition: "settings.mode === Modes.fast",
      reads: { reads: [{ parameter: "settings", by: ParameterRead.member }], input: false, fixed: false },
      comparisons: [{ test: BranchTest.equality, sides: [
        { reads: [{ parameter: "settings", by: ParameterRead.member }], input: false, fixed: false },
        { reads: [], input: false, fixed: true },
      ] }],
    },
    rule: {
      form: BranchForm.conditional, file: "sample.ts", line: 2, condition: "fee > limit.value",
      reads: { reads: [{ parameter: "limit", by: ParameterRead.member }], input: true, fixed: false },
      comparisons: [{ test: BranchTest.threshold, sides: [
        { reads: [], input: true, fixed: false },
        { reads: [{ parameter: "limit", by: ParameterRead.member }], input: false, fixed: false },
      ] }],
      reached: { line: 1, column: 2 }, ways: [{ line: 1, column: 10 }, { line: 1, column: 20 }], unwritten: false,
    },
    brings: { settings: DependencyGives.decided, limit: DependencyGives.decided },
    data: "rules.NotStartedYet",
    counted: { "[1,2]": 3, "[1,10]": 3 },
  },
})

/**
 * Each branch classed by what decides it
 * The classing played on the samples: the word of a setting compared with a constant is a strategy hidden in the body,
 * which the language refuses; a decided limit against what the body receives is a rule, a threshold. Then the example
 * compiled: its guard rule branches on the product's data (what a port answers for the request), and no strategy is
 * hidden anywhere in its code (since g155).
 */
export const BranchesClassed = scenario({
  owner: "trame",
  verifies: [BranchClassing, Compiler, StaticAnalysis],
  env: Test,
  deps: { classing: BranchClassing, given: BranchSamples, compiler: Compiler, currentProcess: Process, clock: Clock, counts: Counts, messages: ScenarioMessages },
  body: ({ classing, given, compiler, currentProcess, clock, counts, messages }) => async (check) => {
    const brings = (parameter: string) => given.brings[parameter]
    const hidden = classing.classed(given.hidden, brings)
    check(messages.hiddenStrategyRefused(given.hidden.condition), hidden.class === BranchClass.word && hidden.test === BranchTest.word &&
      classing.refusal(hidden.class) === Severity.error)
    const rule = classing.classed(given.rule, brings)
    check(messages.decidedLimitIsARule(given.rule.condition), rule.class === BranchClass.rule && rule.test === BranchTest.threshold && classing.refusal(rule.class) === undefined)
    const [, otherWay] = given.rule.ways ?? []
    const ran = classing.ran(given.rule, (s) => given.counted[JSON.stringify([s.line, s.column])] ?? counts.zero)
    check(messages.ruleRunOneWay(given.rule.condition), ran?.run === BranchRun.oneWay && JSON.stringify(ran.left) === JSON.stringify([otherWay]) &&
      classing.untested(rule.class) === Severity.warning)
    const c = await compiler.compileAt(await compiler.load(currentProcess.cwd()), clock.today())
    const data = c.nodes.map((n) => c.graph.view(n)).find((v) => v.ref === given.data)
    const found = data ? c.graph.branches?.(data) ?? [] : []
    check(messages.exampleBranchesOnData(given.data), counts.any(found) && found.every((b) => b.class === BranchClass.business))
    check(messages.noStrategyHiddenInTheExample(), c.diags.every((d) => d.code !== HoleCode.strategyHidden))
  },
})

/**
 * V8 counts each way
 * The sample of two ways played on each side of its limit inside V8's measure: its condition reached twice, each way
 * once, found through the source map tsx gives (since g157). Its file is said from where its project is; the
 * engine's own measure of the scenario stays whole around it.
 */
export const CountedEachWay = scenario({
  owner: "trame",
  verifies: [V8Coverage, TwoWays],
  env: Test,
  deps: { coverage: CodeCoverage, twoWays: TwoWays, given: TwoWaysPlaces, messages: ScenarioMessages },
  body: ({ coverage, twoWays, given, messages }) => async (check) => {
    const places = [given.reached, ...given.ways].map((s) => ({ file: given.file, ...s }))
    const measured = await coverage.measured(async () => [twoWays(given.below), twoWays(given.above)], places)
    check(messages.v8CountsEachWay(given.file), JSON.stringify(measured.counts) === JSON.stringify(given.expected))
  },
})

/**
 * The laws of the kinds hold
 */
export const KindLaws = scenario({
  owner: "trame",
  verifies: [Laws],
  env: Test,
  deps: { laws: Laws, compiler: Compiler, currentProcess: Process, clock: Clock, counts: Counts, messages: ScenarioMessages },
  body: ({ laws, compiler, currentProcess, clock, counts, messages }) => async (check) => {
    const kinds = await compiler.loadKinds(currentProcess.cwd())
    const reports = laws.checkKinds(clock.today())
    check(messages.kindsRespectTheirLaws(reports.length, kinds.length), reports.every((r) => counts.isEmpty(r.failures)))
  },
})

/**
 * Expected differences on the example
 * The files of the example that a wanted change of the engine writes differently, with the reason. The scenario "The
 * graph as before" lets them through, and only them; a difference that is not declared here makes it fail. Once the
 * generation that writes them is in place, the list is emptied.
 */
export const ExpectedDifferences = decision<Record<string, string>>({
  owner: "trame",
  value: {},
})

/**
 * The graph as before
 * The engine's API, asked for the example at the day the stopped clock shows, gives character for character the graph
 * the engine in place wrote: graph.json and snapshot.json, which trame build writes as it receives them (libs/commands',
 * since g139). Only the differences declared as expected pass. What gives them is verified so: the preparation and the
 * compilation the views read, the views, the machine outputs, trame.lock read for what is published.
 */
export const GraphLikeBefore = scenario({
  owner: "trame",
  verifies: [Preparation, CompilationApi, Views, MachineOutputs, Lock, StoppedClock],
  env: Test,
  deps: {
    preparation: Preparation, expected: ExpectedDifferences, layout: Layout, reading: FileReading, paths: Paths, currentProcess: Process,
    encodings: NodeEncodings, line: TrameCommands, messages: ScenarioMessages,
  },
  body: (d) => async (check) => {
    const root = d.currentProcess.cwd()
    const o = d.preparation.options(d.line.build, [], d.line.build)
    const ctx = await d.preparation.prepare(o)
    const given = d.preparation.api({ o, ctx }).prepared()
    const same = (file: string, text: string | undefined) => file in d.expected || d.reading.readFileSync(d.paths.join(root, file), d.encodings.utf8) === text
    check(d.messages.machineOutputsAsBefore(), given !== undefined && same(d.layout.graph, given.written()) && same(d.layout.snapshot, given.snapshot()))
  },
})


/**
 * What the engine's reckoning is checked with
 * A relation with one cycle, reached again from outside it; two seeds and how many numbers to draw, between which
 * bounds; a reference and a library's module; a value, the same written in another order, and a value changed; a place
 * in a file.
 */
export const ReckoningData = decision<{
  relation: Record<string, string[]>
  cycleStarts: string[]
  seeds: string[]
  draws: number
  bounds: { lo: number; hi: number }
  reference: { ref: string; module: string; identifier: string }
  library: { module: string; name: string; own: string }
  fingerprinted: { value: Record<string, number>; reordered: Record<string, number>; changed: Record<string, number> }
  without: { value: unknown; paths: string[]; left: unknown }
  place: { file: string; tsLine: number; line: number; written: string }
}>({
  owner: "trame",
  value: {
    relation: { a: ["b"], b: ["c"], c: ["a"], d: ["a"] },
    cycleStarts: ["a"],
    seeds: ["kind laws", "view laws"],
    draws: 20,
    bounds: { lo: 1, hi: 6 },
    reference: { ref: "engine.Compiler", module: "engine", identifier: "Compiler" },
    library: { module: "std/algebra", name: "std", own: "algebra" },
    fingerprinted: { value: { a: 1, b: 2 }, reordered: { b: 2, a: 1 }, changed: { a: 1, b: 3 } },
    without: {
      value: { name: "Mountain", marks: [{ title: "Feet", label: [1, 2] }, { title: "Crown", label: [3, 4] }], shape: { at: [0, 0], rests: ["feet"] } },
      paths: ["marks.label", "shape.at"],
      left: { name: "Mountain", marks: [{ title: "Feet" }, { title: "Crown" }], shape: { rests: ["feet"] } },
    },
    place: { file: "src/engine.ts", tsLine: 9, line: 10, written: "src/engine.ts:10" },
  },
})

/**
 * The engine reckons as it says
 * A cycle is found once, from the vertex where the search closes it, not again from a vertex that only reaches it; the
 * same seed draws the same numbers, another seed others, and an integer drawn stays within its bounds; a value has the
 * same fingerprint whatever the order of its keys, another once it changes; a reference gives its module and its
 * identifier, a library's module its library and its own name; a value without what paths reach keeps the rest, an
 * element of a list gone through; a line of the TypeScript API is written as messages
 * write it.
 */
/**
 * What the scenario of the judgment answers
 * What a way of judging that is no severity answers, and the words a way that fails throws.
 */
export const JudgingData = decision<{ noSeverity: string; failure: string }>({
  owner: "trame",
  value: { noSeverity: "fatal", failure: "The way of judging broke" },
})

/**
 * A project judges harder, never softer
 * A way of judging that raises a missing owner to an error and would lower a literal in a body to a warning: the
 * missing owner is an error, raised from a warning; the literal stays an error, and the lowering is said; a problem
 * it leaves is as the language judged it. A way that answers what is no severity, or that fails, is said, and the
 * problems stay as they were.
 */
export const JudgingHarder = scenario({
  owner: "trame",
  verifies: [JudgedHarder],
  env: Test,
  deps: { judged: JudgedHarder, data: JudgingData, messages: ScenarioMessages },
  body: ({ judged, data, messages }) => async (check) => {
    const problems = (): { code: string; severity: Severity; raisedFrom?: Severity }[] => [
      { code: HoleCode.ownerMissing, severity: Severity.warning },
      { code: HoleCode.literalInBody, severity: Severity.error },
      { code: HoleCode.checkStale, severity: Severity.warning },
    ]
    const nowhere = () => ({})
    const [owner, literal, stale] = problems()
    const said = judged([owner, literal, stale], {
      severityOf: (p) => (p.code === HoleCode.ownerMissing ? Severity.error : p.code === HoleCode.literalInBody ? Severity.warning : p.severity),
    }, nowhere)
    check(messages.judgedHarder(), owner.severity === Severity.error && owner.raisedFrom === Severity.warning &&
      literal.severity === Severity.error && literal.raisedFrom === undefined && stale.severity === Severity.warning && stale.raisedFrom === undefined &&
      said.map((m) => m.code).join() === HoleCode.hardeningLowers)
    const [first] = problems()
    const answered = judged([first], { severityOf: () => data.noSeverity }, nowhere)
    const [second] = problems()
    const broken = judged([second], { severityOf: () => { throw new Error(data.failure) } }, nowhere)
    check(messages.misjudgedSaid(), first.severity === Severity.warning && second.severity === Severity.warning &&
      answered.map((m) => m.code).join() === HoleCode.hardeningFailed && broken.map((m) => m.code).join() === HoleCode.hardeningFailed &&
      broken.some((m) => m.what.includes(data.failure)))
  },
})

export const EngineReckons = scenario({
  owner: "trame",
  verifies: [Cycles, Generator, Fingerprints, References, Positions],
  env: Test,
  deps: {
    cycles: Cycles, generator: Generator, fingerprints: Fingerprints, references: References, positions: Positions, data: ReckoningData,
    messages: ScenarioMessages,
  },
  body: ({ cycles, generator, fingerprints, references, positions, data, messages }) => async (check) => {
    const { relation } = data
    const starts = cycles.cycleStarts(Object.keys(relation), (n) => relation[n] ?? [])
    check(messages.cycleFoundOnce(), starts.join() === data.cycleStarts.join())
    const [seed = data.reference.ref, other = data.reference.module] = data.seeds
    const draw = (from: string) => {
      const next = generator.prng(from)
      return Array.from({ length: data.draws }, () => next())
    }
    check(messages.sameSeedSameDraws(), draw(seed).join() === draw(seed).join())
    check(messages.otherSeedOtherDraws(), draw(seed).join() !== draw(other).join())
    const rnd = generator.prng(seed)
    const integers = Array.from({ length: data.draws }, () => generator.integer(rnd, data.bounds.lo, data.bounds.hi))
    check(messages.integersWithinBounds(data.bounds.lo, data.bounds.hi), integers.every((n) => Number.isInteger(n) && n >= data.bounds.lo && n <= data.bounds.hi))
    const { value, reordered, changed } = data.fingerprinted
    check(messages.fingerprintIgnoresOrder(), fingerprints.of(value) === fingerprints.of(reordered))
    check(messages.fingerprintSeesChange(), fingerprints.of(value) !== fingerprints.of(changed))
    check(messages.referenceRead(data.reference.ref),
      references.module(data.reference.ref) === data.reference.module && references.identifier(data.reference.ref) === data.reference.identifier)
    check(messages.pathsLeftOut(data.without.paths), JSON.stringify(references.without(data.without.value, data.without.paths)) === JSON.stringify(data.without.left))
    check(messages.libraryModuleRead(data.library.module),
      references.library(data.library.module) === data.library.name && references.ownName(data.library.module) === data.library.own &&
        references.inLibrary(data.library.name, data.library.own) === data.library.module)
    check(messages.placeWritten(data.place.written),
      positions.lineNumber(data.place.tsLine) === data.place.line && positions.reference(data.place.file, data.place.line) === data.place.written)
  },
})

/**
 * How the documents write what they show, checked
 * A day and how it is written in full, short and as its month; three items and the list they make; durations in
 * seconds, a ratio and an amount, with how each is written; a text with a character nobody sees and how it is shown, and
 * a text shown as it is; two versions in order, and a version behind the latest by two major releases, before and after
 * 1.0.
 */
export const DocumentWordsData = decision<{
  day: { iso: string; written: string; short: string; month: string }
  list: { items: string[]; conjunction: string }
  durations: { seconds: number; written: string }[]
  ratio: { value: number; written: string }
  units: { time: [string, number][]; ratio: [string, number][] }
  hidden: { text: string; shown: string }
  plain: string
  versions: { older: string; newer: string; behind: { current: string; latest: string; breaking: number }[] }
}>({
  owner: "trame",
  value: {
    day: { iso: "2026-10-17", written: "17 October 2026", short: "17 Oct", month: "Oct" },
    list: { items: ["kinds", "views", "the prelude"], conjunction: "kinds, views and the prelude" },
    durations: [{ seconds: 900, written: "15 min" }, { seconds: 7200, written: "2 h" }, { seconds: 45, written: "45 s" }],
    ratio: { value: 0.5, written: "50%" },
    units: { time: [["hour", 3600], ["minute", 60], ["second", 1], ["millisecond", 0.001]], ratio: [["percent", 0.01]] },
    hidden: { text: "a\u00a0b", shown: "\"a\\u00a0b\"" },
    plain: "a b",
    versions: {
      older: "1.9.0",
      newer: "1.10.0",
      behind: [{ current: "2.1.0", latest: "4.0.0", breaking: 2 }, { current: "0.3.1", latest: "0.5.0", breaking: 2 }],
    },
  },
})

/**
 * The documents write in the decided language
 * A day is written in full, short and as its month in the decided language; a list joins its items with the words of
 * the language; a value of a quantity takes the largest of its units it is a whole number of, in the words of that
 * unit (a duration in hours, minutes or seconds, a ratio as a percentage: the units of std's Time and Ratio); a text that hides a character is shown with it escaped, another as it is; the marks between parts are
 * those of the language decided; versions are ordered by their numbers, not as texts, and the releases that break what
 * uses a package are counted by major version, or by minor version before 1.0.
 */
export const DocumentWords = scenario({
  owner: "trame",
  verifies: [Dates, Lists, Units, VisibleText, Punctuation, VersionOrder, InTheDecidedLanguage],
  env: Test,
  deps: {
    dates: Dates, lists: Lists, units: Units, visible: VisibleText, punctuation: Punctuation, language: DocumentsWrittenIn, versions: VersionOrder,
    data: DocumentWordsData, symbols: UnitSymbols, texts: Texts, messages: ScenarioMessages,
  },
  body: ({ dates, lists, units, visible, punctuation, language, versions, data, symbols, texts, messages }) => async (check) => {
    const { day, list, ratio, hidden } = data
    check(messages.dayWritten(day.written),
      dates.format(day.iso) === day.written && dates.formatShort(day.iso) === day.short && dates.month(day.iso) === day.month)
    check(messages.listJoined(list.conjunction), texts.concat(lists.conjunction(list.items).map(String)) === list.conjunction)
    check(messages.durationsWritten(), data.durations.every((d) => units.inUnits(d.seconds, data.units.time, symbols) === d.written))
    check(messages.ratioWritten(ratio.written), units.inUnits(ratio.value, data.units.ratio, symbols) === ratio.written)
    check(messages.hiddenCharacterShown(), visible.visible(hidden.text) === hidden.shown && visible.visible(data.plain) === data.plain)
    check(messages.marksOfTheLanguage(language.tag), punctuation.parts === language.punctuation.parts && punctuation.items === language.punctuation.items)
    check(messages.versionsOrdered(data.versions.older, data.versions.newer), versions.below(data.versions.older, data.versions.newer))
    check(messages.breakingReleasesCounted(), data.versions.behind.every((b) => versions.breaking(b.current, b.latest) === b.breaking))
  },
})

/** What each add-on of the sample extension point says it is (since g120). */
export interface SampleAddOn {
  name(): string
}

/** The names the sample add-ons give, and the order a choice gives them in: the second first. */
export const ExtensionSamples = decision<{ first: string; second: string }>({ owner: "trame", value: { first: "first", second: "second" } })

/**
 * A sample extension point
 * What the scenario of extension points wires: every add-on one choice makes in the scenarios' environment, in order.
 */
export const SampleAddOns = extensionPoint<SampleAddOn>({ owner: "trame", declaredEffects: { name: [] } })

/** The first sample add-on */
export const FirstSampleAddOn = fn({
  owner: "trame", implements: [SampleAddOns],
  deps: { samples: ExtensionSamples },
  body: ({ samples }) => ({ name: () => samples.first }),
})

/** The second sample add-on */
export const SecondSampleAddOn = fn({
  owner: "trame", implements: [SampleAddOns],
  deps: { samples: ExtensionSamples },
  body: ({ samples }) => ({ name: () => samples.second }),
})

/**
 * The sample add-ons, second first
 * In the scenarios, the sample extension point is answered by both add-ons, in the order this choice gives them.
 */
export const SampleAddOnsInOrder = binding({
  owner: "trame",
  chooses: [SecondSampleAddOn, FirstSampleAddOn],
  environments: [Test],
  follows: [Plugin],
  context: "An extension point is answered by every realization one choice makes, in its order: the scenario must see that order, not the order of the declarations.",
})

/**
 * Add-ons, in the order chosen
 * Wired in the scenarios' environment, the sample extension point gives what each add-on the choice makes gives, in the
 * order of the choice (the second first), each whole.
 */
export const AddOnsInOrder = scenario({
  owner: "trame",
  verifies: [FirstSampleAddOn, SecondSampleAddOn],
  env: Test,
  deps: { addOns: SampleAddOns, samples: ExtensionSamples, messages: ScenarioMessages },
  body: ({ addOns, samples, messages }) => async (check) => {
    check(messages.addOnsInOrder(), JSON.stringify(addOns.map((a) => a.name())) === JSON.stringify([samples.second, samples.first]))
  },
})

/**
 * C7: the example plays signing in and being admitted (SignedInDrivers), the rules that guard a reservation
 * (GuardedByRules), and its administration through its API (AdministeredThroughTheApi)
 */
export const ExampleShapeAmendment = amend(ExampleShape, { value: { scenarios: 9 } }, { owner: "claude", why: "C7: the example plays signing in and being admitted (SignedInDrivers), the rules that guard a reservation (GuardedByRules), and its administration through its API (AdministeredThroughTheApi)" })

/**
 * C7, the end: the example's support cancels only up to the agent's limit, a third rule that guards (AboveTheirLimit)
 */
export const GuardedEntryLimited = amend(GuardedEntry, {
  value: { guards: [{ effect: "permit", rule: "rules.NotStartedYet" }, { effect: "deny", rule: "rules.OnAnUltraCharger" }, { effect: "deny", rule: "rules.AboveTheirLimit" }] },
}, { owner: "claude", why: "C7, the end: the example's support cancels only up to the agent's limit, a third rule that guards (AboveTheirLimit)" })

/**
 * A file with a type error
 * The file of Trame's repository that holds one type error, which no project reads, and one that is not there: beside
 * the example, where the scenarios run.
 */
export const TypedSamples = decision<{ dir: string; broken: string; missing: string }>({
  owner: "trame",
  value: { dir: "../typed", broken: "broken.ts", missing: "missing.ts" },
})

/**
 * TypeScript 7 checks as TypeScript 6 does
 * The type check the graph chooses (TypeScript 7, in a process of its own) finds the error of a file as TypeScript 6
 * finds it in the engine's process: the same words, in the same file, at the same line; a file that is not there, an
 * error with no line for both (B3).
 */
export const TypesCheckedAsTypeScriptSixChecks = scenario({
  owner: "trame",
  verifies: [CheckedByTypeScriptSix, CheckedByTypeScriptSeven],
  env: Test,
  deps: { check: TypeChecking, six: CheckedByTypeScriptSix, options: TypeScriptOptions, samples: TypedSamples, currentProcess: Process, paths: Paths, counts: Counts, messages: ScenarioMessages },
  body: ({ check, six, options, samples, currentProcess, paths, counts, messages }) => async (it) => {
    const root = paths.join(currentProcess.cwd(), samples.dir)
    const broken = { root, files: [paths.join(root, samples.broken)], options }
    const seven = check.errors(broken)
    const [found] = seven
    it(messages.typesCheckedAlike(), counts.single(seven) && found?.line !== undefined && JSON.stringify(seven) === JSON.stringify(six.errors(broken)))
    const missing = { root, files: [paths.join(root, samples.missing)], options }
    const both = [...check.errors(missing), ...six.errors(missing)]
    it(messages.missingFileSaid(), counts.several(both) && both.every((e) => e.line === undefined))
  },
})
