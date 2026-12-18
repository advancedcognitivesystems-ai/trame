/** Trame · Scenarios of the commands */

import { AnswerFormats, LongOptions, StandardOptions } from "#std/tooling"
import { MediaTypes } from "#std/web"
import type { Bundle, Evidence, Measure as MeasureGiven, Payload, Pipeline } from "../trame/kernel"
import { ActorField, AmendmentField, DeclarationPart, DecisionField, BundleMode, EvidenceSource, HoleCode, KindName, PipelineStage, Severity, ShipmentEdge, Status, TriggerType, ViewName } from "../trame/kernel"
import { scenario } from "../kinds/scenario"
import { decision } from "../kinds/decision"
import { amend } from "../kinds/amendment"
import { Process, WriteLog, TerminalLog, ProcessLog, Test, Clock, FileReading, FileWriting, FileTrees, Paths, CommandLine, AmendmentPlace } from "./architecture"
import { Signatures, SealChecks, Attribution, AttributionCheck, type EvidenceRecord, type SealChecking, type SealWay } from "#signatures/seals"
import { ReadAsTheRepositorySays } from "./sdlc"
import { PayloadBuilder, Assembly, Project, PackagesWhereTheyLie, Compiler, Lock, References, DateBundle, Watching, ShipmentPipeline, Views, EngineFingerprint, ProjectRuns, FreshMeasure, Relaunched } from "./engine"
import {
  CommandOrView, RenderView, Assemble, Assembler, TestKinds, Publish, Audit, Release, WriteManifest, Run,
  Deliver, Ship, RecordEvidence, EvidenceGiving, EvidenceBringing, Doctor, Advance, Amend, Amending, Init, ReferencesModule, Registry, Upgrade,
  ProjectCommands, Help, Examples, ExampleRewriting, Preparation, AddOns, Taking, ProjectPage, Measure, ProjectActs, EvidenceSealing, Install,
} from "./commands"
import { DoctorProbe, Asking, ClockAnswers, FilesAnswer, TreesAnswer, ProgramsAnswer, RunsAnswer, ServerAnswers, TimerAnswers, RegistryAnswers, InstallerAnswers } from "./doctor"
import { SyntaxReader, BodyChecks } from "./syntax"
import { TypeScriptWriter } from "./typescript"
import { TypeScript, TypeScriptConfiguration } from "#std/languages"
import { StringLiteral } from "#std/typescript"
import { TerraformWriter, TerraformChecks, Terraform } from "./terraform"
import { BuildComparison, PayloadDifferences, CommandWords, DevDebounce } from "#commands/commands"
import { ServerKept, Waiting, ServerInMemory, MachineTimers } from "#std/running"
import { Drivers } from "./languages"
import { Page, GraphPacking, GzipInBase64, PageWords, SheetsBesideTheLibrary } from "#documents/page"
import { DevService } from "#documents/page"
import { Doctype } from "#documents/html"
import { NamesLed } from "./delivery"
import { TerminalRendering, PlainTextSyntax, TextFigures } from "#documents/rendering"
import { PageRendering, HtmlSyntax, SvgFigures } from "#documents/rendering"
import { WebTreeSitter, Esbuild, StoppedClock, NoReportsInTest, NoInstallsInTest, NodeCommandLine, MemoryTerminal, NodeHashing, RunsInTheProcess, InPlaceSources } from "./platform"
import { ReleaseRecords, EnginePin } from "./generations"
import { PackageAudit } from "./packages"
import { SdlcEvidence, ShipmentRunPlan, ShippingRecords, ProgramPerson, MeasureRecording, MeasureRecords } from "./shipping"
import { ExitStatus, NodeEncodings, NodeModuleSpecifiers } from "#std/system"
import { Counts, Sequences, Texts, ValueTypes } from "#std/algebra"
import { ServerSentEvents, Http } from "#std/web"
import { TrameCommands, Layout, LanguageNames, ProjectStart, FrozenApi, WhatAProjectTakes, KeptCommands, InstallCommand } from "./conventions"
import { LocalPaths, PackagesByOrigin, LocalRegistry } from "./platform"
import { ScenarioMessages, DriverMessages, OutputMessages, CommandMessages, PlatformMessages, AdvanceMessages, CompilerMessages } from "./messages"
import { GnuPositions, TextFile } from "#std/text"

// The commands run by the described engine on the example, in memory: what they print, what they write, what they
// refuse. Each scenario says what it verifies, and runs it (a node it does not wire, it may not claim).


/** Whether a record's seal holds, checked by the way the record names (C4, since g161). */
const sealHolds = (checks: readonly SealChecking[], e: object & { seal?: unknown; signature?: unknown }): boolean =>
  typeof e.seal === typeof String() && !!checks.find((c) => c.way === e.signature)?.check({ ...e } as EvidenceRecord, String(e.seal)).holds

/** A record sealed by the first way that seals it for who it is by, as the engine seals it. */
const sealWith = <R extends EvidenceRecord>(ways: readonly SealWay[], record: R): R & { signature: string; seal: string } => {
  const sealed = ways.map((w) => w.seal(record, { by: String(record.by), keys: [] })).find((x) => x !== undefined)
  return { ...record, signature: String(sealed?.way), seal: String(sealed?.seal) }
}

/**
 * Bodies the reader is given
 * A body with a literal, and what the reader finds in it; a body that imports a module of the project; one that reaches
 * the network through a global; a file body that exports nothing; a text that is not TypeScript.
 */
export const BodySamples = decision<{
  literal: { code: string; literals: string[]; roles: string[] }
  hidden: { code: string; module: string }
  global: { code: string; name: string }
  silent: string
  broken: string
}>({
  owner: "trame",
  value: {
    literal: { code: "export default (o: O) => ({ owner: \"trame\", at: o.list[2] })", literals: ["\"trame\"", "2"], roles: ["property value", "index"] },
    hidden: { code: "import { limit } from \"./limits\"\nexport default () => limit", module: "./limits" },
    global: { code: "export default (url: string) => fetch(url)", name: "fetch" },
    silent: "const body = () => undefined",
    broken: "export default ( =>",
  },
})

/**
 * A body is read and checked
 * The reader finds the literals of a body with their roles, through tree-sitter; the checks refuse a body that imports
 * a module of the project (a hidden dependency), one that reaches the platform through a global unless its kind may, a
 * file body that exports nothing, and a text that does not follow the grammar.
 */
export const BodiesReadAndChecked = scenario({
  owner: "trame",
  verifies: [SyntaxReader, BodyChecks, WebTreeSitter],
  env: Test,
  deps: {
    reader: SyntaxReader, checks: BodyChecks, typescript: TypeScript, samples: BodySamples, driver: DriverMessages, gnu: GnuPositions, counts: Counts,
    messages: ScenarioMessages,
  },
  body: ({ reader, checks, typescript, samples, driver, gnu, counts, messages }) => async (check) => {
    await reader.load(typescript)
    const found = reader.example(typescript, samples.literal.code)
    check(messages.literalsFound(samples.literal.literals.length),
      found.literals.join() === samples.literal.literals.join() && found.roles.join() === samples.literal.roles.join())
    const body = { language: typescript.name, ambient: false, entry: true }
    const whats = (code: string, ambient: boolean) => checks.check(reader.read(typescript, code), { ...body, ambient }).map((i) => i.what)
    check(messages.hiddenDependencyRefused(samples.hidden.module), whats(samples.hidden.code, false).join() === driver.hiddenDependency(samples.hidden.module))
    check(messages.globalRefusedUnlessAmbient(samples.global.name),
      whats(samples.global.code, false).join() === driver.platformAccess(samples.global.name) && counts.isEmpty(whats(samples.global.code, true)))
    check(messages.silentBodyRefused(), whats(samples.silent, false).join() === driver.noDefaultExport())
    const broken = reader.read(typescript, samples.broken)
    const [first] = checks.check(broken, body)
    check(messages.brokenBodyRefused(), counts.any(broken.errors) && first?.severity === Severity.error &&
      first.what === driver.notTheLanguage(typescript.name, broken.errors.map((e) => e.line + gnu.separator + e.column)))
  },
})

/**
 * Terraform modules to check
 * A module whose variables declare their types, and which asks for a resource the table describes and one it does not;
 * values that have those types, then a value that has not one of them; a type Trame does not read.
 */
export const TerraformSamples = decision<{
  module: string; described: string; undescribed: string; passed: Record<string, unknown>
  wrong: { name: string; value: unknown }; unread: string
}>({
  owner: "trame",
  value: {
    module: "variable \"size\" {\n  type = object({ cpu = number, disk = optional(number, 10) })\n}\n\nvariable \"tags\" {\n  type = map(string)\n}\n\nvariable \"zones\" {\n  type = tuple([string, bool])\n}\n\nvariable \"later\" {\n  type = function(string)\n}\n\nresource \"terraform_data\" \"a\" {\n  input = var.size\n}\n\nresource \"cloud_thing\" \"b\" {\n  input = var.tags\n}\n",
    described: "terraform_data",
    undescribed: "cloud_thing",
    passed: { size: { cpu: 2 }, tags: { team: "trame" }, zones: ["north", true], later: "x" },
    wrong: { name: "size", value: { disk: 4 } },
    unread: "later",
  },
})

/**
 * A Terraform module is checked
 * What a module asks a platform for may do what the table of Terraform's resources says, and nothing is known of a type
 * the table does not describe; the values the graph passes its variables have the types they declare, an object's
 * optional attribute left out; a value of another type is refused, and a type Trame does not read is said.
 */
export const TerraformModulesChecked = scenario({
  owner: "trame",
  verifies: [TerraformChecks],
  env: Test,
  deps: { reader: SyntaxReader, terraform: Terraform, checks: TerraformChecks, samples: TerraformSamples, counts: Counts, messages: ScenarioMessages },
  body: ({ reader, terraform, checks, samples, counts, messages }) => async (check) => {
    await reader.load(terraform)
    const read = reader.read(terraform, samples.module)
    const asked = checks.asked(read)
    const described = asked.find((a) => a.name === samples.described)
    const undescribed = asked.find((a) => a.name === samples.undescribed)
    check(messages.resourcesAsked(), described?.effects !== undefined && counts.isEmpty(described.effects) && undescribed !== undefined && undescribed.effects === undefined)
    const issues = checks.types(read, samples.passed)
    check(messages.typesHeld(), issues.every((i) => i.code === HoleCode.parameterTypeUnread))
    check(messages.typeUnread(samples.unread), issues.some((i) => i.code === HoleCode.parameterTypeUnread && i.severity === Severity.warning))
    const refused = checks.types(read, { ...samples.passed, [samples.wrong.name]: samples.wrong.value })
    check(messages.typeRefused(samples.wrong.name), refused.some((i) => i.code === HoleCode.parameterTypeMismatch && i.severity === Severity.error))
  },
})

/**
 * Views asked of the example
 * A view of the whole project and what it shows; a view of one module, with a figure, and a node the figure draws; a
 * word that names neither a command nor a view.
 */
export const ViewSamples = decision<{ project: { view: string; shows: string }; module: { view: string; module: string; draws: string }; unknown: string }>({
  owner: "trame",
  value: {
    project: { view: "adrs", shows: "Secrets stay out of the graph" },
    module: { view: "module", module: "architecture", draws: "Reservations API" },
    unknown: "nothing-named-so",
  },
})

/**
 * What the example is assembled for
 * Its component, an environment where it runs on a machine, and one that provisions its infrastructure.
 */
export const AssemblySamples = decision<{
  component: string; machine: string; provisioned: string; program: string; launcher: string; provision: string; switches: readonly string[]; dated: string
}>({
  owner: "trame",
  value: {
    component: "ReservationsApi", machine: "Local", provisioned: "Production", program: ".ts", launcher: ".node.ts", provision: ".tf",
    switches: ["2026-11-01", "2027-01-01"], dated: "cancelReservation",
  },
})

/**
 * A component assembled
 * trame assemble writes the example's component for an environment: a program in TypeScript, frozen, read back before
 * it is written, and its launcher, which leads the names of packages before it runs the program (since g99); for the
 * environment that provisions it, its infrastructure in Terraform too. Without an environment, it is refused. Its graph
 * changes after the day of the scenarios (the launch of the ultra chargers starts, then ends): the program holds a period
 * for each, and the cancellation, which the launch changes, answers by the day (since g106).
 */
export const ComponentAssembled = scenario({
  owner: "trame",
  verifies: [Assemble, Assembler, Assembly, TypeScriptWriter, TerraformWriter, Drivers, StoppedClock],
  env: Test,
  deps: {
    assemble: Assemble, writeLog: WriteLog, terminalLog: TerminalLog, line: TrameCommands, exitStatus: ExitStatus, layout: Layout, samples: AssemblySamples,
    frozen: FrozenApi, commands: CommandMessages, counts: Counts, messages: ScenarioMessages,
  },
  body: ({ assemble, writeLog, terminalLog, line, exitStatus, layout, samples, frozen, commands, counts, messages }) => async (check) => {
    const written = () => [...writeLog.written().keys()]
    const local = await assemble({ params: { command: line.assemble }, body: { args: [samples.component, line.env, samples.machine] } })
    const out = written().filter((path) => path.includes(layout.output))
    const launchers = out.filter((path) => path.endsWith(samples.launcher))
    const programs = out.filter((path) => path.endsWith(samples.program) && !path.endsWith(samples.launcher))
    check(messages.programWritten(samples.machine), local.status === exitStatus.success && programs.length === counts.one && launchers.length === counts.one
      && written().every((p) => !p.endsWith(samples.provision)))
    const [content] = programs.map((path) => writeLog.written().get(path) ?? String())
    check(messages.programSwitches(samples.switches, samples.dated), !!content?.includes(frozen.periods) &&
      samples.switches.every((day) => content.includes(day)) && content.includes(frozen.dated) && content.includes(samples.dated))
    await assemble({ params: { command: line.assemble }, body: { args: [samples.component, line.env, samples.provisioned] } })
    check(messages.infrastructureWritten(samples.provisioned), written().some((path) => path.endsWith(samples.provision)))
    let refused = false
    try {
      await assemble({ params: { command: line.assemble }, body: { args: [samples.component] } })
    } catch {
      refused = terminalLog.lines().includes(commands.assembleUsage(line.assemble))
    }
    check(messages.assemblyWithoutEnvironmentRefused(), refused)
  },
})

/**
 * The laws, tested by their command
 * trame test-kinds plays the laws of every kind of the example's language on drawn values, and says each one holds.
 */
export const LawsTested = scenario({
  owner: "trame",
  verifies: [TestKinds],
  env: Test,
  deps: {
    testKinds: TestKinds, compiler: Compiler, views: Views, currentProcess: Process, terminalLog: TerminalLog, line: TrameCommands, exitStatus: ExitStatus,
    commands: CommandMessages, messages: ScenarioMessages,
  },
  body: ({ testKinds, compiler, views, currentProcess, terminalLog, line, exitStatus, commands, messages }) => async (check) => {
    const kinds = await compiler.loadKinds(currentProcess.cwd())
    await views.loadViews(currentProcess.cwd())
    const r = await testKinds({ params: { command: line.testKinds }, body: { args: [] } })
    const holding = terminalLog.lines().filter((l) => l.endsWith(commands.lawsHold()))
    check(messages.everyKindHolds(kinds.length, views.sortedViews().length), r.status === exitStatus.success && holding.length === kinds.length + views.sortedViews().length)
  },
})

/**
 * What an amendment is checked with
 * In the example: a late fee lowered, which a criterion of the refund refuses; a free period moved a minute on a fast
 * charger, which its owner writes; a rule's body, which changes in the code only.
 */
export const AmendmentSamples = decision<{
  refused: { node: string; path: string; value: string }
  recorded: { node: string; path: string; value: string; name: string; module: string }
  code: { node: string; path: string; value: string }
  why: string
  by: string
}>({
  owner: "trame",
  value: {
    refused: { node: "LateFee", path: "value", value: "0.4" },
    recorded: { node: "FreeCancellationPeriod", path: "value.fast", value: "360", name: "FreeCancellationPeriodAmendment", module: "src/cancellation.ts" },
    code: { node: "Refund", path: "body", value: "0" },
    why: "A scenario amends the example",
    by: "lea",
  },
})

/**
 * A value amended
 * trame amend first says what an amendment would change: lowering the example's late fee makes a criterion of the
 * refund fail, so nothing is recorded; a rule's body changes in the code only. Moving the free period of a fast charger
 * by a minute raises no error: with --dry-run nothing is written, then the amendment is recorded at the end of the
 * module of the period, with the import of amendments.
 */
export const ValueAmended = scenario({
  owner: "trame",
  verifies: [Amend, Amending, BuildComparison, InPlaceSources],
  env: Test,
  deps: {
    amend: Amend, writeLog: WriteLog, currentProcess: Process, paths: Paths, line: TrameCommands, exitStatus: ExitStatus, samples: AmendmentSamples,
    messages: ScenarioMessages,
  },
  body: (d) => async (check) => {
    const { line, samples, messages, writeLog } = d
    const run = (s: { node: string; path: string; value: string }, extra: readonly string[]) =>
      d.amend({ params: { command: line.amend }, body: { args: [s.node, s.path, s.value, line.why, samples.why, line.by, samples.by, ...extra] } })
        .then((r) => r.status, () => d.exitStatus.failure)
    const module = d.paths.join(d.currentProcess.cwd(), samples.recorded.module)
    check(messages.amendmentRefusedByACriterion(), (await run(samples.refused, [])) === d.exitStatus.failure && !writeLog.written().has(module))
    check(messages.amendmentOfCodeRefused(), (await run(samples.code, [])) === d.exitStatus.failure)
    check(messages.amendmentSaidFirst(), (await run(samples.recorded, [line.dryRun])) === d.exitStatus.success && !writeLog.written().has(module))
    const recorded = await run(samples.recorded, [])
    const text = writeLog.written().get(module) ?? String()
    check(messages.amendmentRecordedInPlace(samples.recorded.module),
      recorded === d.exitStatus.success && text.includes(samples.recorded.name) && text.includes(AmendmentField.facade))
  },
})

/**
 * Declarations published
 * trame publish freezes the example's declarations not yet published in trame.lock, with their fingerprints; published
 * again, nothing is new.
 */
export const DeclarationsPublished = scenario({
  owner: "trame",
  verifies: [Publish],
  env: Test,
  deps: {
    publish: Publish, writeLog: WriteLog, terminalLog: TerminalLog, currentProcess: Process, paths: Paths, layout: Layout, line: TrameCommands,
    exitStatus: ExitStatus, commands: CommandMessages, messages: ScenarioMessages,
  },
  body: ({ publish, writeLog, terminalLog, currentProcess, paths, layout, line, exitStatus, commands, messages }) => async (check) => {
    const lock = paths.join(currentProcess.cwd(), layout.lock)
    const first = await publish({ params: { command: line.publish }, body: { args: [] } })
    const added = first.body as string[]
    const published = Object.keys((JSON.parse(writeLog.written().get(lock) ?? JSON.stringify({ published: {} })) as { published: Record<string, string> }).published)
    check(messages.declarationsFrozen(added.length), first.status === exitStatus.success && added.every((ref) => published.includes(ref)))
    await publish({ params: { command: line.publish }, body: { args: [] } })
    check(messages.nothingNewThen(), terminalLog.lines().includes(commands.nothingToPublish()))
  },
})

/**
 * A published value changed
 * The example's late fee, as if its value had been written otherwise after it was published: trame publish refuses it
 * and says to amend it; with a migration too, which publishes again a form, never a value (D1, since g108).
 */
export const PublishedValueChanged = scenario({
  owner: "trame",
  verifies: [Publish, Lock],
  env: Test,
  deps: {
    publish: Publish, writing: FileWriting, reading: FileReading, terminalLog: TerminalLog, currentProcess: Process, paths: Paths, layout: Layout,
    line: TrameCommands, exitStatus: ExitStatus, references: References, encodings: NodeEncodings, samples: AmendmentSamples, output: OutputMessages,
    messages: ScenarioMessages,
  },
  body: (d) => async (check) => {
    const { line, samples, messages } = d
    const lock = d.paths.join(d.currentProcess.cwd(), d.layout.lock)
    const was = JSON.parse(String(d.reading.readFileSync(lock, d.encodings.utf8))) as { published: Record<string, Record<string, string>> }
    const ref = Object.keys(was.published).find((r) => d.references.identifier(r) === samples.refused.node) ?? samples.refused.node
    const parts = was.published[ref] ?? {}
    const fingerprint = parts[samples.refused.path] ?? String()
    d.writing.writeFileSync(lock, JSON.stringify({ ...was, published: { ...was.published, [ref]: { ...parts, [samples.refused.path]: fingerprint + fingerprint } } }))
    const run = (args: readonly string[]) => d.publish({ params: { command: line.publish }, body: { args } }).then((r) => r.status, () => d.exitStatus.failure)
    const said = () => d.terminalLog.lines().some((l) => l.includes(d.output.publishedChanged(samples.refused.path)))
    check(messages.publishedValueRefused(samples.refused.node), (await run([])) === d.exitStatus.failure && said())
    check(messages.migrationKeepsAValue(), (await run([line.migrate, samples.why])) === d.exitStatus.failure)
  },
})

/**
 * The projects of the repository the scenarios enter
 * A library, which ships and releases versions (the library of writers: the engine of the scenarios has the standard
 * library's modules loaded already, so its graph would be read empty there); an application, which imports libraries
 * outside its package and ships.
 */
export const ScenarioProjects = decision<{ library: string; application: string; started: string; carrier: string; chosen: string }>({
  owner: "trame",
  value: { library: "ci", application: "apps/poselia", started: "examples/started", carrier: "examples/kept", chosen: "examples/chosen" },
})

/**
 * What the scenarios ask of those projects
 * A version to release and what it changes; a library the application imports, and the name it imports it by; the
 * delivery of its page; its shipments (the files that run it elsewhere, a preview); a check by hand, someone of its role
 * and someone who is not.
 */
export const ProjectSamples = decision<{
  release: { version: string; what: string; by: string }
  imported: { library: string; specifier: string; module: string }
  delivery: string
  shipments: { runners: string; preview: string; publicVersion: string }
  /** A node of a kind a library carries, in the project that imports it. */
  carried: string
  /**
   * Two descriptions of it a deployment might have kept: one its changes migrate from (a field renamed, another dropped),
   * one they do not (a field stored otherwise).
   */
  kept: { decided: unknown; undecided: unknown; changed: string; subject: string; by: string }
  handCheck: { check: string; tester: string; stranger: string }
  /**
   * A check by hand of the example, which an agent signs for one of the role's people (C4): a day within its delegation,
   * once what it checks was built, and a day the delegation is over.
   */
  delegated: { check: string; agent: string; person: string; within: string; after: string }
  /**
   * A command of the example (E3): the word typed, a word after it the program receives, the environment the dispatch
   * reads, and the title of the component that runs it.
   */
  command: { name: string; argument: string; environment: string; component: string }
  /** A command of a library the example chooses (E3, since g117): the word typed, a word after it, its component's title. */
  libraryCommand: { name: string; argument: string; component: string }
  started: { title: string; owner: string }
  registry: { home: string; generation: string }
}>({
  owner: "trame",
  value: {
    release: { version: "99.0.0", what: "A version released in memory, by a scenario", by: "claude" },
    imported: { library: "std", specifier: "#std/*", module: "src/algebra.ts" },
    delivery: "PoseliaPage",
    shipments: { runners: "RunnersWritten", preview: "Preview", publicVersion: "PublicVersion" },
    carried: "Note",
    kept: {
      decided: { fields: { heading: { type: "text" }, written: { type: "date" }, tags: { type: "list", of: { type: "text" } }, mood: { type: "text" } }, key: "heading" },
      undecided: { fields: { title: { type: "text" }, written: { type: "text" }, tags: { type: "list", of: { type: "text" } } }, key: "title" },
      changed: "written",
      subject: "Somewhere",
      by: "tester",
    },
    handCheck: { check: "OnAPhone", tester: "ghalaax", stranger: "someone-else" },
    delegated: { check: "OnALaptop", agent: "lea", person: "karim", within: "2026-12-01", after: "2027-01-05" },
    command: { name: "prepare-storage", argument: "--dry-run", environment: "Local", component: "The service's SDLC" },
    libraryCommand: { name: "pull-request", argument: "A change", component: "The library's commands" },
    started: { title: "Started in memory", owner: "ghalaax" },
    registry: { home: ".", generation: "g93" },
  },
})

/**
 * What a project publishes, in a scenario
 * The declarations of the sample that chooses its parts: a goal, a decision, the actor who decides.
 */
export const ChosenSamples = decision<{ goal: string; decision: string; actor: string; removed: { decision: string; gone: string; kept: string } }>({
  owner: "trame",
  value: {
    goal: "product.NotesKept", decision: "product.KeptFor", actor: "product.Tester",
    removed: { decision: "product.Keeping", gone: "archive", kept: "days" },
  },
})

/**
 * Only the parts a project chooses are published
 * trame publish, in a project whose obligation that applies Published names the goals whole and a decision's statement
 * (since g165, judgment 0.6.0): the goal and the decision's statement enter trame.lock; the decision's value and the
 * actor, of a kind it does not name, do not, and change freely.
 */
export const PartsChosenPublished = scenario({
  owner: "trame",
  verifies: [Publish, Lock, Compiler],
  env: Test,
  deps: {
    publish: Publish, processLog: ProcessLog, writeLog: WriteLog, currentProcess: Process, paths: Paths, layout: Layout, line: TrameCommands,
    exitStatus: ExitStatus, projects: ScenarioProjects, samples: ChosenSamples, messages: ScenarioMessages,
  },
  body: ({ publish, processLog, writeLog, currentProcess, paths, layout, line, exitStatus, projects, samples, messages }) => async (check) => {
    processLog.enter(projects.chosen)
    const r = await publish({ params: { command: line.publish }, body: { args: [] } })
    const lock = JSON.parse(writeLog.written().get(paths.join(currentProcess.cwd(), layout.lock)) ?? JSON.stringify({ published: {} })) as { published: Record<string, Record<string, string>> }
    const parts = (ref: string) => JSON.stringify(Object.keys(lock.published[ref] ?? {}))
    const statement = JSON.stringify([DeclarationPart.statement])
    check(messages.onlyChosenPartsPublished(), r.status === exitStatus.success && parts(samples.goal) === statement && parts(samples.decision) === statement &&
      lock.published[samples.actor] === undefined)
  },
})

/**
 * A part of a value removed
 * The sample's decision of how notes are kept says whether they go to an archive; a removal takes that part out (since
 * g166): compiled, the value holds its days and no word of an archive.
 */
export const PartRemoved = scenario({
  owner: "trame",
  verifies: [Compiler],
  env: Test,
  deps: {
    compiler: Compiler, processLog: ProcessLog, currentProcess: Process, clock: Clock, projects: ScenarioProjects, samples: ChosenSamples,
    messages: ScenarioMessages,
  },
  body: ({ compiler, processLog, currentProcess, clock, projects, samples, messages }) => async (check) => {
    processLog.enter(projects.chosen)
    const c = await compiler.compileAt(await compiler.load(currentProcess.cwd()), clock.today())
    const keeping = c.nodes.map((n) => c.graph.view(n)).find((v) => v.ref === samples.removed.decision)
    const value = keeping?.field(DecisionField.value) as Record<string, unknown> | undefined
    check(messages.partRemovedFromTheValue(samples.removed.gone), value !== undefined && !(samples.removed.gone in value) && samples.removed.kept in value)
  },
})

/**
 * The registry filled
 * trame registry, in Trame's repository, publishes a generation it names to the registry of this machine (in memory),
 * with its language copied: the kernel is there, a file and not a link.
 */
export const RegistryFilled = scenario({
  owner: "trame",
  verifies: [Registry, LocalRegistry],
  env: Test,
  deps: {
    registry: Registry, processLog: ProcessLog, writeLog: WriteLog, line: TrameCommands, exitStatus: ExitStatus, messages: ScenarioMessages,
    names: LanguageNames, language: TypeScript, samples: ProjectSamples,
  },
  body: ({ registry, processLog, writeLog, line, exitStatus, messages, names, language, samples }) => async (check) => {
    processLog.enter(samples.registry.home)
    const r = await registry({ params: { command: line.registry }, body: { args: [samples.registry.generation] } })
    const [extension] = language.extensions
    const [kernel] = Object.values(names.modules)
    check(messages.registryPublished(), r.status === exitStatus.success && [...writeLog.written().keys()].some((p) => p.endsWith(kernel + extension)))
    // Published again, the version the registry holds stays as it is: the same files, the same count said.
    const held = JSON.stringify([...writeLog.written().keys()].sort())
    const again = await registry({ params: { command: line.registry }, body: { args: [samples.registry.generation] } })
    check(messages.registryKeepsWhatItHolds(), again.status === exitStatus.success && again.body === r.body && JSON.stringify([...writeLog.written().keys()].sort()) === held)
  },
})

/**
 * A project started
 * trame init, in a directory where no project is, writes the configuration (the generation that runs, std as the
 * language's home uses it), the first module (the goal, owned by whoever started the project, the language named by
 * its name), the guide for agents; then a fresh engine writes the manifest.
 */
export const ProjectStarted = scenario({
  owner: "trame",
  verifies: [Init, ReferencesModule, Taking],
  env: Test,
  deps: {
    init: Init, processLog: ProcessLog, writeLog: WriteLog, currentProcess: Process, paths: Paths, layout: Layout, projects: ScenarioProjects,
    samples: ProjectSamples, start: ProjectStart, pin: EnginePin, line: TrameCommands, exitStatus: ExitStatus, messages: ScenarioMessages,
    names: LanguageNames, specifiers: NodeModuleSpecifiers, language: TypeScript, texts: Texts, what: WhatAProjectTakes,
  },
  body: ({ init, processLog, writeLog, currentProcess, paths, layout, projects, samples, start, pin, line, exitStatus, messages, names, specifiers, language, texts, what }) =>
    async (check) => {
      processLog.enter(projects.started)
      processLog.answer(texts.empty, exitStatus.success)
      const home = currentProcess.cwd()
      const r = await init({ params: { command: line.init }, body: { args: [samples.started.title, line.by, samples.started.owner] } })
      const written = writeLog.written()
      const configuration = JSON.parse(written.get(paths.join(home, layout.configuration)) ?? JSON.stringify({})) as Record<string, unknown>
      check(messages.startedConfiguration(), r.status === exitStatus.success && configuration[pin.key] !== undefined && configuration.libraries !== undefined)
      const [extension] = language.extensions
      const module = written.get(paths.join(home, layout.sources, start.module + extension)) ?? texts.empty
      check(messages.startedModule(), module.includes(specifiers.imports + names.name + specifiers.separator) && module.includes(samples.started.owner) &&
        module.includes(start.actor) && module.includes(start.actorSorts))
      const references = written.get(paths.join(home, layout.sources, start.references + extension)) ?? texts.empty
      check(messages.startedReferences(), references.includes(start.language) && references.includes(names.name))
      const [guide] = start.guides
      check(messages.startedGuide(), written.has(paths.join(home, guide)) && written.has(paths.join(home, start.pointer)))
      // What it takes from the libraries (since g139): each composition, in an environment of its own.
      const taken = written.get(paths.join(home, layout.sources, what.module + extension)) ?? texts.empty
      check(messages.startedTakes(), what.places.every((place) => taken.includes(place.choice) && taken.includes(place.environment)) && taken.includes(what.decision))
      check(messages.startedManifest(), processLog.started().some((s) => s.args.includes(line.manifest)))
      // Run again (since g120): everything is found, nothing written.
      const before = JSON.stringify([...writeLog.written()])
      processLog.answer(texts.empty, exitStatus.success)
      const again = await init({ params: { command: line.init }, body: { args: [line.by, samples.started.owner] } })
      check(messages.startedAgainWritesNothing(), again.status === exitStatus.success && JSON.stringify([...writeLog.written()]) === before)
    },
})

/**
 * A project repaired
 * In the example, which has its configuration and its goals, trame init writes only what it lacks (the guide for
 * agents, the skill, the file that points to them: it takes the libraries' compositions already), then has the
 * manifest written; run a second time, it writes nothing.
 */
export const ProjectRepaired = scenario({
  owner: "trame",
  verifies: [Init, AddOns, Taking],
  env: Test,
  deps: {
    init: Init, processLog: ProcessLog, writeLog: WriteLog, currentProcess: Process, paths: Paths, start: ProjectStart, samples: ProjectSamples,
    line: TrameCommands, exitStatus: ExitStatus, texts: Texts, messages: ScenarioMessages, what: WhatAProjectTakes, layout: Layout, language: TypeScript,
  },
  body: ({ init, processLog, writeLog, currentProcess, paths, start, samples, line, exitStatus, texts, messages, what, layout, language }) => async (check) => {
    const home = currentProcess.cwd()
    processLog.answer(texts.empty, exitStatus.success)
    const r = await init({ params: { command: line.init }, body: { args: [line.by, samples.handCheck.tester] } })
    const written = [...writeLog.written().keys()].map((p) => paths.relative(home, p)).sort()
    // What it takes from the libraries, it takes already (since g139): init writes nothing of it.
    const [extension] = language.extensions
    const lacked = [...start.guides, start.pointer].sort()
    check(messages.repairedTakesAlready(), !written.includes(paths.join(layout.sources, what.module + extension)))
    check(messages.repairedGuides(), r.status === exitStatus.success && JSON.stringify(written) === JSON.stringify(lacked))
    const before = JSON.stringify([...writeLog.written()])
    processLog.answer(texts.empty, exitStatus.success)
    const again = await init({ params: { command: line.init }, body: { args: [line.by, samples.handCheck.tester] } })
    check(messages.repairedTwiceWritesNothing(), again.status === exitStatus.success && JSON.stringify([...writeLog.written()]) === before)
  },
})

/**
 * The packages audited
 * trame audit, in the application, asks the registry about each package of its graph (in memory, the registry knows of
 * no advisory and no later version) and keeps its answers as evidence: two pieces for each package, none vulnerable.
 */
export const PackagesAudited = scenario({
  owner: "trame",
  verifies: [Audit, NoReportsInTest],
  env: Test,
  deps: {
    audit: Audit, processLog: ProcessLog, writeLog: WriteLog, terminalLog: TerminalLog, projects: ScenarioProjects, line: TrameCommands,
    exitStatus: ExitStatus, counts: Counts, messages: ScenarioMessages, report: PackageAudit,
  },
  body: ({ audit, processLog, writeLog, terminalLog, projects, line, exitStatus, counts, messages, report }) => async (check) => {
    processLog.enter(projects.application)
    const r = await audit({ params: { command: line.audit }, body: { args: [] } })
    const [file, text] = [...writeLog.written()].find(([path]) => path.includes(report.evidence)) ?? []
    const entries = JSON.parse(text ?? JSON.stringify([])) as { value: number; at: string }[]
    check(messages.packagesAudited(entries.length), r.status === exitStatus.success && file !== undefined && counts.any(entries) &&
      entries.every((e) => e.value === counts.zero) && terminalLog.lines().some((l) => l.includes(file)))
  },
})

/**
 * A library released
 * trame release, in the library, freezes a version: its graph, its code and its documents under releases/, its record
 * written in its module of releases; refused in the example, where a value is still to decide. The library ships its
 * versions through its graph (C1): the version is shipped first, attributed to who releases, and its dossier written.
 */
export const LibraryReleased = scenario({
  owner: "trame",
  verifies: [Release, ReleaseRecords, LocalRegistry],
  env: Test,
  deps: {
    release: Release, processLog: ProcessLog, writeLog: WriteLog, terminalLog: TerminalLog, currentProcess: Process, paths: Paths, layout: Layout,
    projects: ScenarioProjects, samples: ProjectSamples, line: TrameCommands, exitStatus: ExitStatus, text: StringLiteral, messages: ScenarioMessages,
    shipping: ShippingRecords,
  },
  body: ({ release, processLog, writeLog, terminalLog, currentProcess, paths, layout, projects, samples, line, exitStatus, text, messages, shipping }) => async (check) => {
    let refused = false
    try {
      await release({ params: { command: line.release }, body: { args: [samples.release.version, samples.release.what] } })
    } catch {
      refused = true
    }
    check(messages.releaseRefusedUnsettled(), refused)
    processLog.enter(projects.library)
    const home = currentProcess.cwd()
    const r = await release({ params: { command: line.release }, body: { args: [samples.release.version, samples.release.what, line.by, samples.release.by] } })
    const frozen = paths.join(home, layout.releases, samples.release.version)
    const written = [...writeLog.written().keys()]
    check(messages.versionShippedFirst(), written.some((p) => p.startsWith(paths.join(home, layout.evidence, shipping.dossiers))))
    check(messages.versionFrozen(samples.release.version),
      r.status === exitStatus.success && written.some((p) => p.startsWith(frozen + paths.sep + layout.sources)) && written.some((p) => p.startsWith(frozen + paths.sep + layout.documents)))
    const [, records] = [...writeLog.written()].find(([p]) => p.startsWith(paths.join(home, layout.sources)) && !p.startsWith(frozen)) ?? []
    check(messages.releaseRecorded(), records?.includes(text(samples.release.version)) === true && terminalLog.lines().some((l) => l.includes(samples.release.version)))
  },
})

/**
 * The manifest written
 * trame manifest, in the application, writes the packages of its graph into package.json, and the import map of the
 * libraries it imports from outside its package: each name leads to a link, and the link to the version it pins. The
 * language's names lead to the generation it pins (since g87); the import map changed, a fresh engine reads the graph.
 */
export const ManifestWritten = scenario({
  owner: "trame",
  verifies: [WriteManifest, PackagesByOrigin, LocalPaths, NoInstallsInTest],
  env: Test,
  deps: {
    manifest: WriteManifest, processLog: ProcessLog, writeLog: WriteLog, reading: FileReading, currentProcess: Process, paths: Paths, layout: Layout,
    projects: ScenarioProjects, samples: ProjectSamples, line: TrameCommands, exitStatus: ExitStatus, messages: ScenarioMessages,
    names: LanguageNames, specifiers: NodeModuleSpecifiers, language: TypeScript, texts: Texts,
    writing: FileWriting, encodings: NodeEncodings, typeScript: TypeScriptConfiguration, file: TextFile,
  },
  body: ({ manifest, processLog, writeLog, reading, currentProcess, paths, layout, projects, samples, line, exitStatus, messages, names, specifiers, language, texts, writing, encodings, typeScript, file }) => async (check) => {
    processLog.enter(projects.application)
    processLog.answer(texts.empty, exitStatus.success)
    const home = currentProcess.cwd()
    const r = await manifest({ params: { command: line.manifest }, body: { args: [] } })
    const written = JSON.parse(writeLog.written().get(paths.join(home, layout.manifest)) ?? JSON.stringify({})) as { imports?: Record<string, string> }
    const leads = written.imports?.[samples.imported.specifier]
    check(messages.importMapWritten(samples.imported.specifier), r.status === exitStatus.success && leads !== undefined)
    const linked = paths.join(home, layout.libraryLinks, samples.imported.library, samples.imported.module)
    check(messages.linkLeadsToTheLibrary(samples.imported.library), reading.existsSync(linked))
    const [[first, module]] = Object.entries(names.modules)
    const [extension] = language.extensions
    const named = specifiers.imports + names.name + specifiers.separator + first
    check(messages.languageNamed(named), written.imports?.[named] !== undefined && reading.existsSync(paths.join(home, layout.libraryLinks, names.name, module + extension)))
    // Its tsconfig.json written by hand, its configuration's libraries in another order: both written again, and a
    // fresh engine reads the graph.
    const tsconfig = paths.join(home, typeScript.file)
    const configurationFile = paths.join(home, layout.configuration)
    const configuration = JSON.parse(String(reading.readFileSync(configurationFile, encodings.utf8))) as { libraries?: Record<string, unknown> }
    writing.writeFileSync(tsconfig, JSON.stringify({}))
    writing.writeFileSync(configurationFile, JSON.stringify({ ...configuration, libraries: Object.fromEntries(Object.entries(configuration.libraries ?? {}).reverse()) }))
    processLog.answer(texts.empty, exitStatus.success)
    const before = processLog.started().length
    const again = await manifest({ params: { command: line.manifest }, body: { args: [] } })
    const derived = String(reading.readFileSync(configurationFile, encodings.utf8))
    check(messages.configurationWrittenAgain(), again.status === exitStatus.success && String(reading.readFileSync(tsconfig, encodings.utf8)) !== JSON.stringify({}) &&
      derived.endsWith(file.endOfLine) && processLog.started().length > before)
  },
})

/**
 * The packages upgraded
 * trame upgrade, in the application, asks the origin of each package of Trame it references which versions it holds:
 * a reference behind the newest is written again with it, in its module, and the manifest runs in a fresh engine; a
 * project whose references are all at their newest is told so, and nothing is written (C1, since g100).
 */
export const PackagesUpgraded = scenario({
  owner: "trame",
  verifies: [Upgrade, PackagesByOrigin, LocalPaths],
  env: Test,
  deps: {
    upgrade: Upgrade, processLog: ProcessLog, writeLog: WriteLog, currentProcess: Process, paths: Paths, layout: Layout,
    projects: ScenarioProjects, line: TrameCommands, exitStatus: ExitStatus, texts: Texts, counts: Counts, messages: ScenarioMessages,
  },
  body: ({ upgrade, processLog, writeLog, currentProcess, paths, layout, projects, line, exitStatus, texts, counts, messages }) => async (check) => {
    processLog.enter(projects.application)
    processLog.answer(texts.empty, exitStatus.success)
    const home = currentProcess.cwd()
    const r = await upgrade({ params: { command: line.upgrade }, body: { args: [] } })
    const modules = [...writeLog.written().keys()].filter((p) => p.startsWith(paths.join(home, layout.sources)))
    const relaunched = processLog.started().some((s) => s.args.includes(line.manifest))
    // Moved, its module is written and the manifest runs; at the newest already, nothing is written.
    check(messages.packagesUpgraded(), r.status === exitStatus.success && relaunched === counts.any(modules))
  },
})

/**
 * What a program run in a scenario answers
 */
export const RunSamples = decision<{ output: string; status: number }>({ owner: "trame", value: { output: "listening", status: 3 } })

/**
 * A component run
 * trame run assembles the example's component, runs the program it wrote, and exits with the program's status.
 */
export const ComponentRun = scenario({
  owner: "trame",
  verifies: [Run],
  env: Test,
  deps: {
    run: Run, processLog: ProcessLog, writeLog: WriteLog, line: TrameCommands, samples: AssemblySamples, data: RunSamples, messages: ScenarioMessages,
  },
  body: ({ run, processLog, writeLog, line, samples, data, messages }) => async (check) => {
    processLog.answer(data.output, data.status)
    const r = await run({ params: { command: line.run }, body: { args: [samples.component, line.env, samples.machine] } })
    const [program] = processLog.started()
    check(messages.programRun(), program !== undefined && writeLog.written().has(program.program))
    check(messages.statusOfTheProgram(data.status), r.status === data.status)
  },
})

/**
 * The command line
 * The first word typed chooses the command: none, or an option, is the build; a word that names no command goes to the
 * command that takes any word, with the names of the others; without such a command, it is refused.
 */
export const CommandLineChooses = scenario({
  owner: "trame",
  verifies: [NodeCommandLine, MemoryTerminal],
  env: Test,
  deps: {
    commandLine: CommandLine, terminalLog: TerminalLog, line: TrameCommands, exitStatus: ExitStatus, samples: ViewSamples, platform: PlatformMessages,
    kept: KeptCommands, sequences: Sequences, messages: ScenarioMessages,
  },
  body: ({ commandLine, terminalLog, line, exitStatus, samples, platform, kept, sequences, messages }) => async (check) => {
    const asked: { command: string; commands?: string; args: string[]; builtIn?: string }[] = []
    // A command answers success, or no status when it leaves the code to the system (a server that keeps running).
    const quiet = {}
    const route = (name: string, answer: { status?: number } = { status: exitStatus.success }) => ({
      trigger: { type: TriggerType.command, name },
      handler: async (req: { params: Record<string, string>; body?: unknown }) => {
        asked.push({ command: req.params.command, commands: req.params.commands, args: (req.body as { args: string[] }).args, builtIn: req.params.builtIn })
        return { status: answer.status, body: undefined }
      },
    })
    const routes = [route(line.build), route(line.view), route(line.fallback)]
    terminalLog.type([])
    await commandLine.serve(routes as never)
    terminalLog.type([line.at, samples.unknown])
    await commandLine.serve(routes as never)
    const [none, option] = asked
    check(messages.buildByDefault(), none?.command === line.build && option?.command === line.build && option.args.includes(samples.unknown))
    terminalLog.type([samples.project.view])
    await commandLine.serve(routes as never)
    const fallback = sequences.last(asked)
    check(messages.anyWordToTheFallback(samples.project.view), fallback?.command === samples.project.view && fallback.commands?.split(line.separator).includes(line.view) === true)
    terminalLog.type([samples.unknown])
    const refused = await commandLine.serve([route(line.build)] as never)
    check(messages.unknownWithoutFallback(samples.unknown), refused.code === exitStatus.failure && terminalLog.lines().includes(platform.unknownCommand(samples.unknown)))
    // A command the engine keeps runs itself, the project never asked: its status, or none.
    const [keptOne] = kept
    terminalLog.type([keptOne])
    const keptQuiet = await commandLine.serve([route(keptOne, quiet), route(line.fallback)] as never)
    const unsaid = sequences.last(asked)
    const keptAnswering = await commandLine.serve([route(keptOne), route(line.fallback)] as never)
    const answering = sequences.last(asked)
    check(messages.keptRunsItself(keptOne), unsaid?.command === keptOne && unsaid.builtIn === undefined && answering?.builtIn === undefined &&
      keptQuiet.code === undefined && keptAnswering.code === exitStatus.success)
    // Another command of the engine: the project asked first, answering nothing, the engine's runs; a word nobody answers
    // is left to the system.
    terminalLog.type([line.view])
    const before = asked.length
    const engineRan = await commandLine.serve([route(line.view), route(line.fallback, quiet)] as never)
    const [askedFirst, ranThen] = asked.slice(before)
    terminalLog.type([samples.unknown])
    const unanswered = await commandLine.serve([route(line.view), route(line.fallback, quiet)] as never)
    check(messages.engineRunsWhenTheProjectHasNone(line.view), askedFirst?.builtIn === line.view && ranThen?.command === line.view && ranThen.builtIn === undefined &&
      engineRan.code === exitStatus.success && unanswered.code === undefined)
  },
})

/**
 * The page delivered
 * trame deliver, in the application, writes its page: the component assembled for the browser, its program bundled into
 * one script, its style sheets, in one document a browser opens as it is. The libraries it reads at their versions are
 * bundled with the language and the std of the application, as they run.
 */
export const PageDelivered = scenario({
  owner: "trame",
  verifies: [Deliver, NamesLed],
  env: Test,
  deps: {
    deliver: Deliver, processLog: ProcessLog, writeLog: WriteLog, projects: ScenarioProjects, samples: ProjectSamples,
    doctype: Doctype, line: TrameCommands, exitStatus: ExitStatus, counts: Counts, messages: ScenarioMessages,
  },
  body: ({ deliver, processLog, writeLog, projects, samples, doctype, line, exitStatus, counts, messages }) => async (check) => {
    processLog.enter(projects.application)
    const r = await deliver({ params: { command: line.deliver }, body: { args: [samples.delivery] } })
    const pages = [...writeLog.written()].filter(([, text]) => text.startsWith(doctype()))
    check(messages.pageDelivered(samples.delivery), r.status === exitStatus.success && pages.length === counts.one)
  },
})

/**
 * Shipments run, evidence given
 * In the application, its evidence of the SDLC set aside (the scenario's day is before it): trame ship writes the files
 * that run its preview elsewhere (each by its writer, from the plan the engine computes), records that they were built
 * and from which code, each record sealed, compiles again with that evidence, ships, and writes the dossier; a record
 * changed by hand afterwards is not counted, an error;
 * the preview, in a dry run, is delivered, the machine asked by trame doctor and its page checked by its program (each
 * answers it passed), and would ship, with nothing deployed and no dossier. trame evidence records a check made by hand by someone of its role, attributed to
 * them; someone who is not of it is refused.
 */
export const ShipmentsRun = scenario({
  owner: "trame",
  verifies: [Ship, RecordEvidence, EvidenceGiving, SdlcEvidence, EvidenceSealing, ShipmentPipeline, ShipmentRunPlan, NodeHashing, Attribution, EngineFingerprint],
  env: Test,
  deps: {
    ship: Ship, evidence: RecordEvidence, processLog: ProcessLog, writeLog: WriteLog, terminalLog: TerminalLog, currentProcess: Process, paths: Paths, trees: FileTrees,
    checks: SealChecks, writing: FileWriting, compiler: Compiler, clock: Clock, compilerMessages: CompilerMessages,
    layout: Layout, records: ShippingRecords, projects: ScenarioProjects, samples: ProjectSamples, line: TrameCommands, exitStatus: ExitStatus,
    texts: Texts, counts: Counts, values: ValueTypes, messages: ScenarioMessages,
  },
  body: (d) => async (check) => {
    const { processLog, writeLog, terminalLog, paths, layout, records, samples, line, exitStatus, messages } = d
    processLog.enter(d.projects.application)
    const home = d.currentProcess.cwd()
    const dossiers = paths.join(home, layout.evidence, records.dossiers)
    const file = paths.join(home, layout.evidence, records.evidence + layout.evidenceExtension)
    const recorded = () =>
      JSON.parse(writeLog.written().get(file) ?? JSON.stringify([])) as { node: string; at: string; source?: string; by?: string; code?: unknown; seal?: unknown }[]
    // What was recorded on later days would be the latest: the shipment must be judged on what it records itself.
    d.trees.remove(file)
    const by = [line.by, samples.handCheck.tester]
    const runners = await d.ship({ params: { command: line.ship }, body: { args: [samples.shipments.runners, ...by] } })
    const dossiersOf = () => [...writeLog.written().keys()].filter((p) => p.startsWith(dossiers + paths.sep))
    check(messages.runnersShipped(samples.shipments.runners), runners.status === exitStatus.success && dossiersOf().length === d.counts.one)
    const built = recorded().filter((e) => e.source === EvidenceSource.built)
    check(messages.builtWithItsCode(), d.counts.any(built) && built.every((e) => d.values.isText(e.code)))
    const sealed = recorded()
    check(messages.recordsSealed(), d.counts.any(sealed) && sealed.every((e) => d.values.isText(e.seal) && sealHolds(d.checks, e)))
    // A record changed by hand: the compiler no longer counts it, and says which.
    const [first, ...rest] = sealed
    const before = writeLog.written().get(file) ?? JSON.stringify(sealed)
    if (first) d.writing.writeFileSync(file, JSON.stringify([{ ...first, by: samples.handCheck.stranger }, ...rest]))
    const changed = await d.compiler.compileAt(await d.compiler.load(home), d.clock.today())
    const refusal = first && d.compilerMessages.sealBroken(first.source ?? d.texts.empty, first.at, samples.handCheck.stranger)
    check(messages.changedRecordRefused(), changed.diags.some((x) => x.severity === Severity.error && x.what === refusal))
    d.writing.writeFileSync(file, before)
    // The preview starts the engine again for trame doctor, which asks the machine, then the program that checks its page.
    processLog.answer(d.texts.empty, exitStatus.success)
    processLog.answer(d.texts.empty, exitStatus.success)
    const preview = await d.ship({ params: { command: line.ship }, body: { args: [samples.shipments.preview, ...by, line.dryRun] } })
    check(messages.previewWouldShip(samples.shipments.preview),
      preview.status === exitStatus.success && d.counts.any(processLog.started()) && dossiersOf().length === d.counts.one)
    await d.evidence({ params: { command: line.evidence }, body: { args: [samples.handCheck.check, line.passed, ...by] } })
    const given = recorded().filter((e) => e.node.endsWith(samples.handCheck.check) && e.by === samples.handCheck.tester)
    check(messages.handEvidenceRecorded(samples.handCheck.check), d.counts.any(given))
    let refused = false
    try {
      await d.evidence({ params: { command: line.evidence }, body: { args: [samples.handCheck.check, line.passed, line.by, samples.handCheck.stranger] } })
    } catch {
      refused = terminalLog.lines().some((l) => l.startsWith(samples.handCheck.stranger))
    }
    check(messages.strangerRefused(samples.handCheck.stranger), refused)
  },
})

/**
 * Who a program is given, in the scenarios
 * A program and the options it declares (those of the engine that name who ships and whom for, by their names), the
 * agent who ships, and the person they ship for.
 */
export const PersonSamples = decision<{ program: string; declares: readonly string[]; agent: string; person: string }>({
  owner: "trame",
  value: { program: "make-site", declares: ["by", "for"], agent: "a-runner", person: "someone" },
})

/**
 * A program given the person who ships
 * A program whose line declares the options that name who ships and whom for is given both; given for nobody, only who
 * ships; a program that declares none is given nothing, which its line would refuse.
 */
export const ProgramsGivenThePerson = scenario({
  owner: "trame",
  verifies: [ProgramPerson],
  env: Test,
  deps: { person: ProgramPerson, samples: PersonSamples, line: TrameCommands, counts: Counts, messages: ScenarioMessages },
  body: ({ person, samples, line, counts, messages }) => async (check) => {
    const { program, declares, agent, person: principal } = samples
    const declaring = { type: TriggerType.command, name: program, options: declares.map((name) => ({ name, meaning: name })) }
    const silent = { type: TriggerType.command, name: program }
    const both = person.given(declaring, agent, principal)
    const alone = person.given(declaring, agent)
    check(messages.personGivenWhenDeclared(),
      JSON.stringify(both) === JSON.stringify([line.by, agent, line.for, principal]) && JSON.stringify(alone) === JSON.stringify([line.by, agent]) &&
      counts.isEmpty(person.given(silent, agent, principal)) && counts.isEmpty(person.given(undefined, agent, principal)))
  },
})

/**
 * What an adoption is checked with
 * The example's decision that adopts the libraries' (written by trame init), its owner, and someone else.
 */
export const AdoptionSamples = decision<{ decision: string; owner: string; stranger: string }>({
  owner: "trame",
  value: { decision: "taken.TakenFromTheLibraries", owner: "karim", stranger: "lea" },
})

/**
 * An adoption recorded
 * In the example, Karim adopts the libraries' decisions his decision adopts: the evidence is his, tied to what they say
 * now, sealed; Léa, who does not own it, is refused (since g141).
 */
export const AdoptionRecorded = scenario({
  owner: "trame",
  verifies: [RecordEvidence, EvidenceGiving],
  env: Test,
  deps: {
    evidence: RecordEvidence, writeLog: WriteLog, currentProcess: Process, paths: Paths, layout: Layout, records: ShippingRecords,
    samples: AdoptionSamples, line: TrameCommands, exitStatus: ExitStatus, checks: SealChecks, counts: Counts, messages: ScenarioMessages,
  },
  body: (d) => async (check) => {
    const { writeLog, paths, layout, records, line, messages, counts, samples } = d
    const file = paths.join(d.currentProcess.cwd(), layout.evidence, records.evidence + layout.evidenceExtension)
    const recorded = () => (JSON.parse(writeLog.written().get(file) ?? JSON.stringify([])) as { node: string; source?: string; by?: string; fingerprint?: string; seal?: string }[])
      .filter((e) => e.node === samples.decision)
    const refused = await d.evidence({ params: { command: line.evidence }, body: { args: [samples.decision, line.adopted, line.by, samples.stranger] } })
      .then(() => false, () => counts.isEmpty(recorded()))
    check(messages.adoptionByAnotherRefused(samples.stranger), refused)
    const given = await d.evidence({ params: { command: line.evidence }, body: { args: [samples.decision, line.adopted, line.by, samples.owner] } })
    const [entry] = recorded()
    check(messages.adoptionRecorded(samples.owner), given.status === d.exitStatus.success && entry?.by === samples.owner &&
      entry.fingerprint !== undefined && sealHolds(d.checks, entry))
  },
})

/**
 * Who a measure is recorded for
 * In the example, an owner who asks a measure, and a name the example declares nowhere.
 */
export const MeasureSamples = decision<{ by: string; undeclared: string }>({
  owner: "trame",
  value: { by: "karim", undeclared: "mallory" },
})

/**
 * Measured on demand
 * In the example (since g158), its measures set aside: a build that no measure speaks of says once to each owner that one is awaited; the
 * engine's measure prints what the scenarios ran of each node of its code a scenario verifies; recorded as the evidence
 * of someone the example does not declare, it is refused; recorded as its owner's, it is sealed, and the next build
 * reads from it how the scenarios ran each branch and awaits none. The API's measure starts the engine again and gives
 * what it prints, or why it failed.
 */
export const MeasuredOnDemand = scenario({
  owner: "trame",
  verifies: [Measure, Preparation, FreshMeasure, Relaunched, MeasureRecording, ProjectActs, Compiler],
  env: Test,
  deps: {
    measure: Measure, preparation: Preparation, acts: ProjectActs, place: AmendmentPlace, terminalLog: TerminalLog, processLog: ProcessLog,
    writing: FileWriting, reading: FileReading, paths: Paths, layout: Layout, records: MeasureRecords, line: TrameCommands, exitStatus: ExitStatus,
    samples: MeasureSamples, checks: SealChecks, encodings: NodeEncodings, texts: Texts, values: ValueTypes, counts: Counts, messages: ScenarioMessages,
  },
  body: (d) => async (check) => {
    const { preparation, line, messages, counts, samples } = d
    const o = preparation.options(line.build, [], line.build)
    const awaited = (ctx: { c: { diags: { code?: string }[] } }) => ctx.c.diags.filter((x) => x.code === HoleCode.coverageAwaited)
    const write = (file: string, text: string) => {
      d.writing.mkdirSync(d.paths.dirname(file), { recursive: true })
      d.writing.writeFileSync(file, text)
    }
    // From the example as no measure speaks of it: its file of measures emptied, in memory.
    const file = d.paths.join(o.root, d.layout.evidence, d.records.file + d.layout.evidenceExtension)
    write(file, JSON.stringify([]))
    const before = await preparation.prepare(o)
    check(messages.measureAwaited(), counts.any(awaited(before)))
    // The engine's measure, as a person never types it: what it prints is the measure.
    const printed = d.terminalLog.lines().length
    const measured = await d.measure({ params: { command: line.measure, commands: line.build }, body: { args: [] } })
    const [text] = d.terminalLog.lines().slice(printed)
    const measure = JSON.parse(text ?? JSON.stringify({ nodes: [] })) as MeasureGiven
    check(messages.measureGivesEachNode(), measured.status === d.exitStatus.success && counts.any(measure.nodes) && measure.nodes.every((n) => d.values.isText(n.fingerprint)))
    // Recorded through what a command may do to the project, as the evidence of someone the example does not declare:
    // refused; as its owner's: sealed, and read by the next build.
    const acts = d.acts.actsFor(o, before, d.place, write)
    const refused = await acts.recordMeasure?.(measure, { by: samples.undeclared })
    check(messages.measureByUndeclaredRefused(samples.undeclared), d.values.isText(refused?.refused))
    const recorded = await acts.recordMeasure?.(measure, { by: samples.by })
    const entries = JSON.parse(String(d.reading.readFileSync(file, d.encodings.utf8))) as (Evidence & { node: string })[]
    const after = await preparation.prepare(o)
    const read = after.c.graph.branches?.() ?? []
    check(messages.measureRecordedAndRead(samples.by), recorded?.recorded === entries.length && counts.any(entries) &&
      entries.every((e) => e.by === samples.by && e.source === EvidenceSource.measured && sealHolds(d.checks, e)) &&
      counts.isEmpty(awaited(after)) && read.some((b) => b.run !== undefined))
    // The API's measure: the engine started again, what it prints given back; a process that fails, why.
    const given = preparation.api({ o, ctx: after }).prepared()
    d.processLog.answer(JSON.stringify(measure), d.exitStatus.success)
    const fresh = await given?.measure?.()
    d.processLog.answer(d.texts.empty, d.exitStatus.failure)
    const failed = await given?.measure?.()
    check(messages.measureInAFreshProcess(), JSON.stringify(fresh) === JSON.stringify(measure) && d.values.isText(failed?.error) && counts.isEmpty(failed?.nodes ?? []) &&
      d.processLog.started().some((s) => s.args.includes(line.measure)))
  },
})

/**
 * Evidence brought back
 * In the example, a record a run sealed elsewhere (an adoption by its owner) and the dossier of its shipment are added
 * once: the record keeps its seal; brought back again, nothing more is added. A record changed since it was sealed, or a
 * dossier from deeper than where dossiers are, refuses the whole (D2).
 */
export const EvidenceBroughtBack = scenario({
  owner: "trame",
  verifies: [EvidenceBringing, SdlcEvidence, Attribution],
  env: Test,
  deps: {
    bringing: EvidenceBringing, sdlc: SdlcEvidence, writing: FileWriting, currentProcess: Process, paths: Paths, layout: Layout, ways: Signatures, checks: SealChecks,
    clock: Clock, samples: AdoptionSamples, projects: ProjectSamples, counts: Counts, messages: ScenarioMessages,
  },
  body: (d) => async (check) => {
    const { bringing, sdlc, paths, layout, samples, projects, counts, messages } = d
    const root = d.currentProcess.cwd()
    const said = { node: samples.decision, source: EvidenceSource.adopted, at: d.clock.today(), value: counts.one, by: samples.owner }
    const sealed = sealWith(d.ways, said)
    const { seal: _, ...record } = sealed
    // The files of the evidence a run kept, by their paths from that directory.
    const evidence = (records: readonly unknown[]) => ({ path: paths.basename(sdlc.file(root)), text: JSON.stringify(records) })
    const dossier = { path: paths.join(paths.basename(sdlc.dossiers(root)), projects.shipments.preview + layout.evidenceExtension), text: JSON.stringify(record) }
    const first = bringing.bring(root, { files: [evidence([sealed]), dossier] })
    const [entry] = first.entries ?? []
    // A record from before seals, which the project holds as it is written (since g152).
    const old = { ...record, value: counts.zero }
    if (first.entries?.length) {
      const { file, text } = sdlc.added(root, first.entries, (e) => e)
      d.writing.writeFileSync(file, JSON.stringify([...(JSON.parse(text) as unknown[]), old]))
    }
    const again = bringing.bring(root, { files: [evidence([sealed])] })
    check(messages.broughtBackAdded(), counts.single(first.entries ?? []) && counts.single(first.dossiers ?? []) && entry?.by === samples.owner &&
      entry?.seal === sealed.seal && sealHolds(d.checks, entry) && counts.isEmpty(again.entries ?? [sealed]))
    const held = bringing.bring(root, { files: [evidence([old, sealed])] })
    check(messages.broughtBackHeldLeft(), held.refused === undefined && counts.isEmpty(held.entries ?? [old]))
    const broken = bringing.bring(root, { files: [evidence([{ ...sealed, by: samples.stranger, seal: sealWith(d.ways, old).seal }])] })
    check(messages.broughtBackBrokenRefused(), counts.single(broken.refused ?? []))
    const misnamed = bringing.bring(root, { files: [{ ...dossier, path: paths.join(paths.dirname(dossier.path), layout.evidence, paths.basename(dossier.path)) }] })
    check(messages.broughtBackMisnamedRefused(), counts.single(misnamed.refused ?? []))
  },
})

/**
 * Evidence given for someone
 * In the example, Léa is not an operator: the check she signs alone is refused. A delegation of the role lets her act
 * for Karim until the last day of December: the check she signs for him, on the first of December, is his, she is named
 * with it, sealed with the rest. Once the delegation is over, the same is refused.
 */
export const EvidenceForSomeone = scenario({
  owner: "trame",
  verifies: [RecordEvidence, EvidenceGiving],
  env: Test,
  deps: {
    evidence: RecordEvidence, writeLog: WriteLog, currentProcess: Process, paths: Paths, layout: Layout, records: ShippingRecords,
    samples: ProjectSamples, line: TrameCommands, exitStatus: ExitStatus, checks: SealChecks, counts: Counts, messages: ScenarioMessages,
  },
  body: (d) => async (check) => {
    const { writeLog, paths, layout, records, line, messages, counts } = d
    const { check: node, agent, person, within, after } = d.samples.delegated
    const file = paths.join(d.currentProcess.cwd(), layout.evidence, records.evidence + layout.evidenceExtension)
    const recorded = () => (JSON.parse(writeLog.written().get(file) ?? JSON.stringify([])) as { node: string; by?: string; through?: string[]; seal?: string }[])
      .filter((e) => e.node.endsWith(node))
    /** Whether the evidence is refused: the command stops, and nothing more is recorded on the check. */
    const refused = async (args: string[]) => {
      const before = recorded().length
      try {
        await d.evidence({ params: { command: line.evidence }, body: { args } })
        return false
      } catch {
        return recorded().length === before
      }
    }
    check(messages.agentAloneRefused(agent), await refused([node, line.passed, line.by, agent, line.at, within]))
    const given = await d.evidence({ params: { command: line.evidence }, body: { args: [node, line.passed, line.by, agent, line.for, person, line.at, within] } })
    const mine = recorded()
    const [entry] = mine
    check(messages.givenForSomeone(agent, person), given.status === d.exitStatus.success && counts.single(mine) && entry?.by === person &&
      JSON.stringify(entry?.through) === JSON.stringify([agent]) && !!entry && sealHolds(d.checks, entry))
    check(messages.delegationOverRefused(agent), await refused([node, line.passed, line.by, agent, line.for, person, line.at, after]))
  },
})

/**
 * A command of the project
 * trame prepare-storage, in the example (E3): neither the engine nor a view answers that word, the example's graph says
 * it is an entry point of its SDLC; its component is assembled for its environment, then run with the rest of the line,
 * the environment left out, and its status is the command's. trame help lists it with its component. Had the engine a
 * command of that name, the project's would never run: an error of the graph, which refuses to assemble it.
 */
export const ProjectCommandRun = scenario({
  owner: "trame",
  verifies: [CommandOrView, ProjectCommands, Help, RenderView],
  env: Test,
  deps: {
    byName: CommandOrView, help: Help, commands: ProjectCommands, preparation: Preparation, processLog: ProcessLog, terminalLog: TerminalLog,
    line: TrameCommands, exitStatus: ExitStatus, samples: ProjectSamples, texts: Texts, said: CommandMessages, messages: ScenarioMessages,
  },
  body: (d) => async (check) => {
    const { line, exitStatus, texts, messages } = d
    const { name, argument, environment, component } = d.samples.command
    const printed = (from: number) => texts.concat(d.terminalLog.lines().slice(from))
    d.processLog.answer(texts.empty, exitStatus.success)
    const ran = await d.byName({ params: { command: name, commands: line.build }, body: { args: [argument, line.env, environment] } })
    const started = d.processLog.started().find((s) => s.args.includes(name))
    check(messages.projectCommandRun(name), ran.status === exitStatus.success && JSON.stringify(started?.args) === JSON.stringify([name, argument]))
    const from = d.terminalLog.lines().length
    await d.help({ params: { command: line.help, commands: line.build }, body: { args: [] } })
    check(messages.helpListsTheProject(name), printed(from).includes(name) && printed(from).includes(component))
    // A command of the engine (since g119): the project's of that name runs instead; one it has none of is the engine's.
    const before = d.processLog.started().length
    d.processLog.answer(texts.empty, exitStatus.success)
    const replaced = await d.byName({ params: { command: name, commands: name, builtIn: name }, body: { args: [argument, line.env, environment] } })
    check(messages.engineCommandReplaced(name), replaced.status === exitStatus.success && d.processLog.started().length > before)
    const after = d.processLog.started().length
    const kept = await d.byName({ params: { command: line.audit, commands: line.audit, builtIn: line.audit }, body: { args: [] } })
    check(messages.engineCommandKept(line.audit), kept.status === undefined && d.processLog.started().length === after)
    // A view by its name, which no command of the project takes (since g139: asked after the project's commands).
    const viewed = d.terminalLog.lines().length
    const shown = await d.byName({ params: { command: ViewName.summary, commands: line.build }, body: { args: [] } })
    check(messages.viewByItsName(ViewName.summary), shown.status === exitStatus.success && d.terminalLog.lines().length > viewed)
    // Named like a command the engine keeps, it would never run: an error of the graph.
    const { c } = await d.preparation.prepare(d.preparation.options(name, [], line.build))
    check(messages.hiddenCommandRefused(name), d.commands.hidden(c, [name]).some((x) => x.what === d.said.commandHiddenByEngine(name)))
    // Named like a view, it is asked first (since g139): nothing hides it but a command the engine keeps.
    check(messages.commandBeforeView(name), d.commands.hidden(c, []).every((x) => x.what !== d.said.commandHiddenByEngine(name)))
  },
})

/**
 * The engine's API
 * What a command reaches of the engine (since g124): the project as the dispatch prepared it, with what a view receives
 * and the graph as a build writes it; the same project compiled again at a date, as another would be; the engine's
 * reader of languages; a directory that holds no project, refused; what a page receives of it, and what its build
 * reads, watched.
 */
export const EngineApiGiven = scenario({
  owner: "trame",
  verifies: [Preparation, PayloadBuilder, DateBundle, Watching],
  env: Test,
  deps: { preparation: Preparation, line: TrameCommands, layout: Layout, typescript: TypeScript, counts: Counts, messages: ScenarioMessages },
  body: (d) => async (check) => {
    const { preparation, line, messages } = d
    const o = preparation.options(line.build, [], line.build)
    const ctx = await preparation.prepare(o)
    const given = preparation.api({ o, ctx }).prepared()
    const nodes = (text: string | undefined) => (JSON.parse(text ?? JSON.stringify({ nodes: [] })) as { nodes: unknown[] }).nodes.length
    // graph.json holds every node, the snapshot what is in force: never more.
    check(messages.apiGivesThePrepared(), given?.root === o.root && given.today === o.today && nodes(given.written()) >= nodes(given.snapshot()) && given.graph.all().exists())
    const again = await preparation.api().compile(o.root, o.today)
    check(messages.apiCompilesAProject(), again.today === o.today && nodes(again.written()) === nodes(given?.written()) && preparation.api().prepared() === undefined)
    // The engine's reader of languages (since g128): it loads a language the engine reads, and reads its queries.
    const reader = preparation.api().reader
    const reads = await reader.load(d.typescript).then(() => Array.isArray(reader.aside(d.typescript)), () => false)
    check(messages.apiReadsALanguage(d.typescript.name), reads)
    // A directory without a configuration is no project (since g125).
    const refused = await preparation.api().compile(d.layout.documents, o.today).then(() => false, () => true)
    check(messages.apiRefusesWhatIsNoProject(d.layout.documents), refused)
    // What a page receives of it (since g136; asked of the API only since g139, the engine's own page commands gone):
    // the graph with its documents, the dates it offers, what its build reads, watched.
    const documents = await given!.documents({ perNode: false })
    const payload = await given!.payload(documents.documents)
    check(messages.apiGivesThePayload(), payload.nodes.length > d.counts.zero && d.counts.any(given!.candidates()))
    const watched = given!.watch(() => undefined)
    check(messages.apiWatchesTheSources(), watched.some((dir) => dir.startsWith(d.layout.sources)))
  },
})

/**
 * The example's page, as it assembles it
 * The example takes libs/documents' page in its environment of a browser: the page's program is assembled from its
 * graph there and bundled, once in a process (since g139).
 */
export const PageAsTheProjectAssemblesIt = scenario({
  owner: "trame",
  verifies: [ProjectPage],
  env: Test,
  deps: { page: ProjectPage, preparation: Preparation, line: TrameCommands, counts: Counts, messages: ScenarioMessages },
  body: (d) => async (check) => {
    const o = d.preparation.options(d.line.build, [], d.line.build)
    const ctx = await d.preparation.prepare(o)
    const script = await d.page.script(o, ctx)
    const again = await d.page.script(o, ctx)
    check(d.messages.pageAssembledByTheProject(), script.length > d.counts.zero && again === script)
  },
})

/** A declaration of a syntax element, and what writing an example's output again makes of it. */
export interface RewritingSample {
  name: string
  declared: string
  /** The first example's output written as a text. */
  text: string
  asText: string
  /** The second example's output, lines joined. */
  lines: string
  asLines: string
}

/**
 * Declarations rewritten
 * An element with two examples, a text and lines joined; their outputs written again.
 */
export const RewritingSamples = decision<RewritingSample>({
  owner: "trame",
  value: {
    name: "Heading",
    declared: [
      "export const Heading = syntax({",
      "  examples: [{ input: [\"a\"], output: \"# a\" }, { input: [\"b\"], output: [",
      "    \"x\",",
      "    \"y\",",
      "  ].join(\"\\n\") }],",
      "})",
    ].join("\n"),
    text: "## a",
    asText: [
      "export const Heading = syntax({",
      "  examples: [{ input: [\"a\"], output: \"## a\" }, { input: [\"b\"], output: [",
      "    \"x\",",
      "    \"y\",",
      "  ].join(\"\\n\") }],",
      "})",
    ].join("\n"),
    lines: "x\nz\nw",
    asLines: [
      "export const Heading = syntax({",
      "  examples: [{ input: [\"a\"], output: \"# a\" }, { input: [\"b\"], output: [",
      "    \"x\",",
      "    \"z\",",
      "    \"w\",",
      "  ].join(\"\\n\") }],",
      "})",
    ].join("\n"),
  },
})

/**
 * An example's output written again
 * In its element's declaration, where it is: a text as JSON; lines joined in the form they had, each on its line at
 * the indentation of the others; the rest of the declaration as it was. An element not declared there: nothing.
 */
export const ExampleOutputRewritten = scenario({
  owner: "trame",
  verifies: [ExampleRewriting],
  env: Test,
  deps: { rewriting: ExampleRewriting, samples: RewritingSamples, counts: Counts, messages: ScenarioMessages },
  body: ({ rewriting, samples, counts, messages }) => async (check) => {
    const { name, declared, text, asText, lines, asLines } = samples
    check(messages.outputWrittenAsText(), rewriting.rewrite(declared, name, counts.zero, text) === asText)
    check(messages.outputWrittenAsLines(), rewriting.rewrite(declared, name, counts.one, lines) === asLines)
    check(messages.outputOfNoElement(), rewriting.rewrite(declared, text, counts.zero, text) === undefined)
  },
})

/**
 * The examples of a project, met
 * trame examples, in the example: every example of its syntax elements is met, nothing is written.
 */
export const ExamplesMet = scenario({
  owner: "trame",
  verifies: [Examples],
  env: Test,
  deps: { examples: Examples, writeLog: WriteLog, line: TrameCommands, exitStatus: ExitStatus, messages: ScenarioMessages },
  body: (d) => async (check) => {
    const before = d.writeLog.written().size
    const ran = await d.examples({ params: { command: d.line.examples, commands: d.line.build }, body: { args: [] } })
    check(d.messages.examplesAllMet(), ran.status === d.exitStatus.success && d.writeLog.written().size === before)
  },
})

/**
 * A command of a library the project chooses
 * trame pull-request, in the example (E3, since g117): the example's graph does not declare it, a technical choice of
 * the example takes std's; its component, std's, is assembled for the environment of the choice with only the commands
 * the example chose (std's propagate, which nothing there could wire, is left out), then run with the rest of the line.
 * trame help lists it with std's component.
 */
export const LibraryCommandRun = scenario({
  owner: "trame",
  verifies: [CommandOrView, ProjectCommands, Help],
  env: Test,
  deps: {
    byName: CommandOrView, help: Help, processLog: ProcessLog, terminalLog: TerminalLog, line: TrameCommands, exitStatus: ExitStatus,
    samples: ProjectSamples, texts: Texts, messages: ScenarioMessages,
  },
  body: (d) => async (check) => {
    const { line, exitStatus, texts, messages } = d
    const { name, argument, component } = d.samples.libraryCommand
    d.processLog.answer(texts.empty, exitStatus.success)
    const ran = await d.byName({ params: { command: name, commands: line.build }, body: { args: [argument] } })
    const started = d.processLog.started().find((s) => s.args.includes(name))
    check(messages.libraryCommandRun(name), ran.status === exitStatus.success && JSON.stringify(started?.args) === JSON.stringify([name, argument]))
    const from = d.terminalLog.lines().length
    await d.help({ params: { command: line.help, commands: line.build }, body: { args: [] } })
    const printed = texts.concat(d.terminalLog.lines().slice(from))
    check(messages.helpListsTheLibrary(name), printed.includes(name) && printed.includes(component))
  },
})

/**
 * A library carries kinds
 * A project that imports a library carrying kinds in its sources (the library of data: its entities) writes nodes of
 * those kinds: the compiler loads them into the project's language, TypeScript accepts the project as it is written,
 * and a node of such a kind is read and holds no error. Then what deployments kept of the entity: a description its
 * changes migrate from (a rename, a field dropped) holds; one they do not (a field stored otherwise) blocks, on the
 * field it is about.
 */
export const KindsCarried = scenario({
  owner: "trame",
  verifies: [Compiler, Project],
  env: Test,
  deps: {
    compiler: Compiler, processLog: ProcessLog, currentProcess: Process, clock: Clock, projects: ScenarioProjects, samples: ProjectSamples,
    sdlc: SdlcEvidence, writing: FileWriting, counts: Counts, messages: ScenarioMessages,
  },
  body: (d) => async (check) => {
    d.processLog.enter(d.projects.carrier)
    const root = d.currentProcess.cwd()
    await d.compiler.loadKinds(root)
    const compiled = async () => {
      const loaded = await d.compiler.load(root)
      const c = await d.compiler.compileAt(loaded, d.clock.today())
      const language: readonly string[] = Object.values(KindName)
      const carried = c.nodes.map((n) => c.graph.view(n)).find((v) => !language.includes(v.kind) && v.id === d.samples.carried)
      return { loaded, c, carried }
    }
    const first = await compiled()
    check(d.messages.kindsCarried(d.projects.carrier, d.samples.carried),
      d.counts.isEmpty(first.loaded.typeErrors) && first.carried !== undefined && first.c.diags.every((x) => x.severity !== Severity.error))
    // What a deployment kept of the entity, recorded as trame ship records it.
    const { kept } = d.samples
    const keep = (description: unknown) => {
      if (!first.carried) return
      const { file, text } = d.sdlc.added(root, [{
        node: first.carried.ref, at: d.clock.today(), source: EvidenceSource.shipped, value: d.counts.one, fingerprint: d.sdlc.of(description),
        subject: kept.subject, by: kept.by, kept: description,
      }], (e) => e)
      d.writing.writeFileSync(file, text)
    }
    keep(kept.decided)
    const decided = await compiled()
    check(d.messages.migrationDecided(d.samples.carried), decided.carried?.status === Status.held)
    keep(kept.undecided)
    const undecided = await compiled()
    const blocking = undecided.c.diags.filter((x) => x.severity === Severity.blocking && x.node === undecided.carried?.node)
    check(d.messages.migrationUndecided(d.samples.carried, kept.changed),
      undecided.carried?.status === Status.blocked && blocking.some((x) => x.what.includes(kept.changed)))
  },
})

/**
 * Stages shipped in order
 * In the application, its evidence of the SDLC set aside: its public version waits for its preview to ship the page
 * first; once the preview shipped it (deployed: its programs answer they checked and placed it), the public version
 * takes the page as the preview shipped it, promoted rather than built again; a page changed since is refused, until
 * the preview ships it again.
 */
export const StagesShipped = scenario({
  owner: "trame",
  verifies: [Ship, ShipmentPipeline],
  env: Test,
  deps: {
    ship: Ship, processLog: ProcessLog, terminalLog: TerminalLog, currentProcess: Process, paths: Paths, trees: FileTrees, writing: FileWriting,
    compiler: Compiler, clock: Clock, pipeline: ShipmentPipeline, commands: CommandMessages, layout: Layout, records: ShippingRecords,
    projects: ScenarioProjects, samples: ProjectSamples, line: TrameCommands, exitStatus: ExitStatus, texts: Texts, counts: Counts, messages: ScenarioMessages,
  },
  body: (d) => async (check) => {
    const { processLog, terminalLog, paths, samples, line, exitStatus, messages } = d
    processLog.enter(d.projects.application)
    const home = d.currentProcess.cwd()
    d.trees.remove(paths.join(home, d.layout.evidence, d.records.evidence + d.layout.evidenceExtension))
    const { preview, publicVersion } = samples.shipments
    const pipelineOf = async (id: string): Promise<Pipeline | undefined> => {
      const c = await d.compiler.compileAt(await d.compiler.load(home), d.clock.today())
      const shipment = c.nodes.map((n) => c.graph.view(n)).find((v) => v.kind === KindName.shipment && v.id === id)
      return shipment && d.pipeline(c.graph, shipment, d.counts.zero)
    }
    const standing = (p: Pipeline | undefined) => p?.steps.find((s) => s.standing !== undefined)?.standing
    check(messages.stageWaits(publicVersion, preview), standing(await pipelineOf(publicVersion)) === Status.unknown)
    // Each program the preview starts (its check, its deployment) answers it did what it does.
    const started = (await pipelineOf(preview))?.steps.filter((s) => s.stage === PipelineStage.check || s.stage === PipelineStage.deploy) ?? []
    for (const _ of started) processLog.answer(d.texts.empty, exitStatus.success)
    const by = [line.by, samples.handCheck.tester]
    const shipped = await d.ship({ params: { command: line.ship }, body: { args: [preview, ...by] } })
    const after = await pipelineOf(publicVersion)
    const [page] = (after?.steps ?? []).filter((s) => d.counts.any(s.promoted ?? []))
    check(messages.stagePromotes(publicVersion, preview), shipped.status === exitStatus.success && standing(after) === Status.held && page !== undefined)
    // The page written again since, by hand: not the file the preview shipped.
    if (page?.path) d.writing.writeFileSync(paths.join(home, page.path), d.texts.empty)
    const refusal = page?.path && d.commands.promotedChanged(page.node.title, page.path, (page.promoted ?? []).map((s) => s.title))
    let refused = false
    try {
      await d.ship({ params: { command: line.ship }, body: { args: [publicVersion, ...by, line.dryRun] } })
    } catch {
      refused = terminalLog.lines().some((l) => l === refusal)
    }
    check(messages.stageRefusesAnother(publicVersion, preview), refused)
  },
})

/**
 * The doctor
 * trame doctor asks the machine (here, the one of the scenarios: files in memory, a server in memory, a program that
 * answers what the scenario says) whether it runs Trame, and answers each question on a line; a program that does not
 * print what it was given fails the doctor.
 */
export const DoctorAsks = scenario({
  owner: "trame",
  verifies: [Doctor, ProjectRuns, RunsInTheProcess, Asking, ClockAnswers, FilesAnswer, TreesAnswer, ProgramsAnswer, RunsAnswer, ServerAnswers, TimerAnswers, RegistryAnswers, InstallerAnswers],
  env: Test,
  deps: {
    doctor: Doctor, processLog: ProcessLog, terminalLog: TerminalLog, probe: DoctorProbe, line: TrameCommands, exitStatus: ExitStatus,
    commands: CommandMessages, file: TextFile, texts: Texts, counts: Counts, messages: ScenarioMessages,
  },
  body: ({ doctor, processLog, terminalLog, probe, line, exitStatus, commands, file, texts, counts, messages }) => async (check) => {
    processLog.answer(probe.text + file.endOfLine, exitStatus.success)
    const healthy = await doctor({ params: { command: line.doctor }, body: { args: [] } })
    const lines = terminalLog.lines()
    const answered = lines.filter((l) => l.startsWith(commands.doctorAnswers(texts.empty)))
    const failing = lines.filter((l) => l.startsWith(commands.doctorFails(texts.empty)))
    check(messages.doctorAllAnswered(answered.length),
      healthy.status === exitStatus.success && counts.isEmpty(failing) && lines.includes(commands.doctorSummary(answered.length, answered.length)))
    const from = terminalLog.lines().length
    processLog.answer(texts.empty, exitStatus.failure)
    const sick = await doctor({ params: { command: line.doctor }, body: { args: [] } })
    check(messages.doctorSaysWhatFails(), sick.status === exitStatus.failure && terminalLog.lines().slice(from).includes(commands.doctorFails(commands.doctorPrograms())))
  },
})

/**
 * A project's packages installed where they lie
 * trame install on the example as a repository just cloned has it (the directories of packages removed in memory):
 * each directory the run plan installs from its lockfile has its packages installed, in order, and says so; asked
 * again, it says they are (since g174).
 */
export const PackagesInstalledWhereTheyLie = scenario({
  owner: "trame",
  verifies: [Install, PackagesWhereTheyLie, NoInstallsInTest, ReadAsTheRepositorySays],
  env: Test,
  deps: {
    install: Install, lying: PackagesWhereTheyLie, trees: FileTrees, reading: FileReading, paths: Paths, specifiers: NodeModuleSpecifiers,
    currentProcess: Process, terminalLog: TerminalLog, command: InstallCommand, exitStatus: ExitStatus, commands: CommandMessages, counts: Counts,
    messages: ScenarioMessages,
  },
  body: ({ install, lying, trees, reading, paths, specifiers, currentProcess, terminalLog, command, exitStatus, commands, counts, messages }) => async (check) => {
    const { installs } = lying(currentProcess.cwd())
    for (const dir of installs) trees.remove(paths.join(dir, specifiers.packages))
    const first = await install({ params: { command: command.install }, body: { args: [] } })
    const said = [...terminalLog.lines()]
    check(messages.installedWhereTheyLie(), first.status === exitStatus.success && !counts.isEmpty(installs)
      && installs.every((dir) => reading.existsSync(paths.join(dir, specifiers.packages)) && said.includes(commands.installing(dir))))
    const again = await install({ params: { command: command.install }, body: { args: [] } })
    check(messages.installedOnce(), again.status === exitStatus.success && terminalLog.lines().slice(said.length).includes(commands.installedAlready()))
    // The project at the repository's root reads the example besides its libraries: its packages are installed with Trame's.
    const { repository } = lying(currentProcess.cwd())
    check(messages.installsWhatItReads(), lying(repository).installs.includes(currentProcess.cwd()))
  },
})

/**
 * What the engines an advance starts answer in a scenario
 * What each prints (a build, an assembly, the laws), how many may be started at most, what the promotion says. An
 * advance that stops or refuses its candidate: the libraries Trame imports as they are there (by their path), the runs
 * of an engine an advance makes besides theirs before the laws (the generation in place builds the example and Trame
 * and assembles the candidate; the candidate builds them, reassembles itself, builds Trame again and reassembles
 * itself again), what the generation in place, the candidate and its second build print, and the law that breaks.
 */
export const AdvanceSamples = decision<{
  output: string; runs: number; what: string; shown: number
  live: Record<string, string>; beforeTheLaws: number; reference: string; candidate: string; second: string; law: string
}>({
  owner: "trame",
  value: {
    output: "an engine run by a scenario", runs: 40, what: "A generation frozen in memory, by a scenario", shown: 3,
    live: { machine: "libs/machine", team: "libs/team" }, beforeTheLaws: 8,
    reference: "built by the generation in place", candidate: "built by the candidate", second: "built again by the candidate",
    law: "a law broken in a scenario",
  },
})

/**
 * An advance, in memory
 * trame advance, in Trame's repository: the generation in place builds the libraries, the example and Trame, and
 * assembles the candidate; the candidate builds them as it did, reassembles itself to a fixed point, plays the laws;
 * the older generations run. Here each engine it starts answers what the scenario says, and what it compares is what
 * the disk holds: a build that fails stops it; otherwise the candidate is accepted and, with --promote, frozen as the
 * next generation (its program, its graph, its origin, the fingerprint of its engine for the machines), the pins moved,
 * all in memory.
 */
export const AdvanceInMemory = scenario({
  owner: "trame",
  verifies: [Advance, EngineFingerprint],
  env: Test,
  deps: {
    advance: Advance, processLog: ProcessLog, writeLog: WriteLog, terminalLog: TerminalLog, currentProcess: Process, paths: Paths, layout: Layout,
    reading: FileReading, writing: FileWriting, encodings: NodeEncodings, line: TrameCommands, exitStatus: ExitStatus, advancing: AdvanceMessages, data: AdvanceSamples, texts: Texts, counts: Counts, sequences: Sequences,
    values: ValueTypes, messages: ScenarioMessages,
  },
  body: ({ advance, processLog, writeLog, terminalLog, currentProcess, paths, layout, reading, writing, encodings, line, exitStatus, advancing, data, texts, counts, sequences, values, messages }) => async (check) => {
    processLog.enter(texts.empty)
    const root = currentProcess.cwd()
    processLog.answer(data.output, exitStatus.failure)
    const stopped = await advance({ params: { command: line.promotion }, body: { args: [] } })
    check(messages.failedBuildStops(), stopped.status === exitStatus.failure && processLog.started().length === counts.one)
    Array.from({ length: data.runs }, () => processLog.answer(data.output, exitStatus.success))
    // What the build of Trame's graph writes, the engines answering here write nothing: graph.json is as the last build
    // wrote it, its scenarios held, as a build that the advance accepts writes it.
    const graphFile = paths.join(root, layout.graph)
    const graph = JSON.parse(String(reading.readFileSync(graphFile, encodings.utf8))) as { nodes: { kind: string; status?: string }[] }
    writing.writeFileSync(graphFile, JSON.stringify({ ...graph, nodes: graph.nodes.map((n) => (n.kind === KindName.scenario ? { ...n, status: Status.held } : n)) }))
    const r = await advance({ params: { command: line.promotion }, body: { args: [line.promote, data.what] } })
    const [inPlace] = processLog.started().slice(counts.one)
    check(messages.inPlaceBuildsFirst(), inPlace?.program.startsWith(paths.join(root, layout.generations)) === true)
    const origins = [...writeLog.written().keys()].filter((p) => p.startsWith(paths.join(root, layout.generations)) && p.endsWith(layout.origin))
    const pinned = JSON.parse(writeLog.written().get(paths.join(root, layout.configuration)) ?? JSON.stringify({})) as Record<string, unknown>
    check(messages.advanceAccepted(sequences.takeLast(terminalLog.lines(), data.shown)), r.status === exitStatus.success && terminalLog.lines().includes(advancing.succeeded()))
    check(messages.candidateFrozen(), counts.one === origins.length && Object.values(pinned).some((v) => origins.some((o) => o.startsWith(paths.join(root, String(v)) + paths.sep))))
    const engines = [...writeLog.written()].filter(([p]) => p.startsWith(paths.join(root, layout.generations)) && p.endsWith(paths.sep + layout.engine))
    const [[, record] = [texts.empty, texts.empty]] = engines
    check(messages.engineRecorded(), counts.one === engines.length && values.isText((JSON.parse(record) as { fingerprint?: unknown }).fingerprint))
  },
})

/**
 * An advance that stops, or refuses its candidate
 * trame advance where Trame imports two libraries as they are and pins no generation: the last one builds first. Each
 * run of an engine that fails stops the advance there, whichever it is. A candidate that builds differently and breaks
 * a law, while an older generation no longer runs, is refused, the differences written to be read; one accepted with
 * --accept and no --promote freezes nothing.
 */
export const AdvanceStopsOrRefuses = scenario({
  owner: "trame",
  verifies: [Advance],
  env: Test,
  deps: {
    advance: Advance, processLog: ProcessLog, writeLog: WriteLog, terminalLog: TerminalLog, currentProcess: Process, paths: Paths, layout: Layout,
    reading: FileReading, writing: FileWriting, encodings: NodeEncodings, line: TrameCommands, exitStatus: ExitStatus, advancing: AdvanceMessages,
    data: AdvanceSamples, pin: EnginePin, commands: CommandMessages, file: TextFile, texts: Texts, counts: Counts, sequences: Sequences, messages: ScenarioMessages,
  },
  body: ({ advance, processLog, writeLog, terminalLog, currentProcess, paths, layout, reading, writing, encodings, line, exitStatus, advancing, data, pin, commands, file, texts, counts, sequences, messages }) => async (check) => {
    processLog.enter(texts.empty)
    const root = currentProcess.cwd()
    // Trame's configuration in memory: the libraries named imported by their path, and no generation pinned.
    const configurationFile = paths.join(root, layout.configuration)
    const configuration = JSON.parse(String(reading.readFileSync(configurationFile, encodings.utf8))) as Record<string, unknown> & { libraries?: Record<string, unknown> }
    const unpinned = Object.fromEntries(Object.entries(configuration).filter(([key]) => key !== pin.key))
    const libraries = { ...configuration.libraries, ...Object.fromEntries(Object.entries(data.live).map(([name, path]) => [name, { path }])) }
    writing.writeFileSync(configurationFile, JSON.stringify({ ...unpinned, libraries }))
    const live = Object.values(data.live).map((path) => paths.join(root, path))

    // A run of an engine that fails, at each place: the advance stops there, having started that one last.
    const runs = live.length + live.length + data.beforeTheLaws
    let stops = true
    for (let k: number = counts.zero; k < runs; k = counts.next(k)) {
      Array.from({ length: k }, () => processLog.answer(data.output, exitStatus.success))
      processLog.answer(data.output, exitStatus.failure)
      const before = processLog.started().length
      const stopped = await advance({ params: { command: line.promotion }, body: { args: [] } })
      stops = stops && stopped.status === exitStatus.failure && processLog.started().length - before === counts.next(k)
    }
    check(messages.eachFailedRunStops(runs), stops)
    const [first] = processLog.started()
    check(messages.lastGenerationWithoutPin(), first?.program.startsWith(paths.join(root, layout.generations)) === true && live.some((l) => first.cwd === l))

    // A candidate that builds a library, the example and Trame differently, then Trame again differently, breaks a law
    // and leaves an older generation that no longer runs: refused, the differences written.
    const graphFile = paths.join(root, layout.graph)
    const graph = JSON.parse(String(reading.readFileSync(graphFile, encodings.utf8))) as { nodes: { kind: string; status?: string }[] }
    const [scenarioOf] = graph.nodes.filter((n) => n.kind === KindName.scenario)
    writing.writeFileSync(graphFile, JSON.stringify({ ...graph, nodes: graph.nodes.map((n) => (n === scenarioOf ? { ...n, status: Status.violated } : n)) }))
    // The first library built by the candidate as before, the others differently.
    const [one] = live
    const answered = [
      ...live.map(() => data.reference), data.reference, data.reference, data.reference,
      ...live.map((l) => (l === one ? data.reference : data.candidate)),
      data.candidate, data.candidate, data.candidate, data.second, data.second,
    ]
    for (const output of answered) processLog.answer(output, exitStatus.success)
    processLog.answer([data.output + commands.lawsHold(), texts.empty, data.law].join(file.endOfLine), exitStatus.failure)
    processLog.answer(data.output, exitStatus.failure)
    processLog.answer(data.output, exitStatus.success)
    const from = terminalLog.lines().length
    const refused = await advance({ params: { command: line.promotion }, body: { args: [] } })
    const said = terminalLog.lines().slice(from)
    check(messages.refusedWithItsDifferences(sequences.takeLast(said, data.shown)),
      refused.status === exitStatus.failure && said.includes(advancing.notAccepted()) && said.includes(advancing.law(data.law)) &&
      writeLog.written().has(paths.join(root, layout.differences)))

    // Accepted with --accept, without --promote: nothing frozen.
    Array.from({ length: data.runs }, () => processLog.answer(data.output, exitStatus.success))
    const origins = () => [...writeLog.written().keys()].filter((p) => p.startsWith(paths.join(root, layout.generations)) && p.endsWith(layout.origin))
    const accepted = await advance({ params: { command: line.promotion }, body: { args: [line.accept] } })
    check(messages.acceptedWithoutPromoting(), accepted.status === exitStatus.success && terminalLog.lines().includes(advancing.succeeded()) && counts.isEmpty(origins()))
  },
})

/**
 * The application of the scenarios is Trame's own
 * Poselia uses Trame and is not part of it: the scenarios run an application's commands on examples/staged, a page
 * shipped in stages that Trame keeps for them.
 */
export const ScenarioApplicationOwned = amend(ScenarioProjects, { value: { application: "examples/staged" } }, {
  owner: "claude",
  why: "Trame's verification no longer depends on one of its users: Poselia keeps its own versions and its own pace",
})

/**
 * The page the scenarios deliver
 * The page of examples/staged, the application of the scenarios.
 */
export const ScenarioPageOwned = amend(ProjectSamples, { value: { delivery: "StagedPage" } }, {
  owner: "claude",
  why: "The application of the scenarios is examples/staged, whose page is StagedPage",
})
