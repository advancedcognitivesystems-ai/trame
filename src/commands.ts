/** Trame · Commands */

import { ReferenceSyntax } from "#std/engine"
import { code } from "../trame/kernel"
import { fn } from "../kinds/function"
import { entryPoint, command } from "../kinds/entry-point"
import { ExecutableSpecification, SingleSource, SeverityOrder, StrategiesOfTheirDomain } from "./product"
import { decision } from "../kinds/decision"
import { adr } from "../kinds/adr"
import { TrameCli, Terminal, Process, Clock, FileReading, FileWriting, Paths, Hashing, Programs, FileTrees, PackageReports, PackageInstalls, Bundler, KeptRuns, AmendmentPlace, Prelude, TypeScriptCompiler, CodeCoverage } from "./architecture"
import { Signatures, SealChecks } from "#signatures/seals"
import { PackagesWhereTheyLie, Compiler, CompilationApi, Laws, Views, Lock, MachineOutputs, PayloadBuilder, DateBundle, FreshMeasure, Watching, Assembly, Fingerprint, References, Project, EngineFingerprint, Wiring, ShipmentPipeline, JudgedHarder, Fingerprints, TypeScriptOptions } from "./engine"
import { SyntaxReader } from "./syntax"
import { BuildComparison, ViewRefused, SameAsToday, DevPort } from "#commands/commands"
import { PageBundle, PageProgram } from "./page"
import { Page, PageDocument, GraphPacking } from "#documents/page"
import { Html } from "#std/html"
import { ScriptElement } from "#documents/html"
import { DeliveredStyle, NamesLed } from "./delivery"
import { Common, FileRendering, TerminalRendering } from "#documents/rendering"
import { PageRendering } from "#documents/rendering"
import { Counts, Sequences, Texts, ValueTypes } from "#std/algebra"
import { Layout, TrameCommands, TrameEnvironment, commandNames, AmendmentNaming, LanguageNames, ProjectStart, KeptCommands, WhatAProjectTakes } from "./conventions"
import { PackageSources, AnswerFormats, LineWords, LongOptions, StandardOptions } from "#std/tooling"
import { ExitStatus, NodeEvents, Posix, NodeEncodings, NodeModuleSpecifiers, NpmManifest } from "#std/system"
import { Sha256 } from "#std/algorithms"
import { SemanticVersioning, Iso8601 } from "#std/measures"
import { ReleaseIsSettled, LibraryReleaseNames } from "./libraries"
import { UnifiedDiff, TextFile, JsonFormatting, GnuPositions } from "#std/text"
import { Uri } from "#std/web"
import { PackageAudit, VersionOrder, NpmLockfile } from "./packages"
import { CommandMessages, AdvanceMessages, OutputMessages } from "./messages"
import { TerminalText, TerminalColumns, PaddedCell, Columns } from "#documents/text"
import { ExampleRoot, TestDay } from "./platform"
import { TypeScript, TypeScriptConfiguration } from "#std/languages"
import { StringLiteral, TypeScriptSyntax, ModuleTitle, DocBlock, ExportDeclaration, ConstDeclaration, Call, ObjectLiteral, ObjectBlock, Property, NamedImport, InlineArray, MemberAccess } from "#std/typescript"
import { Drivers } from "./languages"
import { Advancement, AcceptCandidate, EnginePin, LanguageSharing, Releases, ReleaseRecords } from "./generations"
import { Punctuation } from "#documents/language"
import { ShipOnlyWhatHolds, SdlcEvidence, ShipmentRunPlan, ProgramBundle, ProgramPerson, MeasureRecording, MeasureRecords } from "./shipping"
import { EngineNeeds } from "./doctor"
import { Anyone } from "#std/access"

/**
 * The project's commands
 * The commands of a project (E3): the entry points a command triggers in the components of its own graph that std's
 * ProgramCommands exposes; and those of them that never run, which a command of the engine or a view answers first, or
 * another command of the project has the name of.
 */
export const ProjectCommands = fn({
  owner: "trame",
  serves: [ExecutableSpecification],
  deps: { wiring: Wiring, counts: Counts, messages: CommandMessages },
  body: code.file<typeof import("./code/commands/project-commands").default>("./code/commands/project-commands.ts"),
})

/**
 * The add-ons of a command the engine keeps
 * The realizations of one of its extension points (std's) that a choice of the project makes, wired in the project's
 * graph in the engine's process, in the order chosen (since g120); each run whatever the others did, what failed said.
 */
export const AddOns = fn({
  owner: "trame",
  serves: [ExecutableSpecification],
  deps: { wiring: Wiring, counts: Counts, messages: CommandMessages },
  body: code.file<typeof import("./code/commands/add-ons").default>("./code/commands/add-ons.ts"),
})

/**
 * How the evidence a command writes is sealed
 * By the ways the project chooses, in their order (libs/signatures' Signatures, wired in its graph where its commands
 * run), then by the engine's own: the first that seals a record for its signer (the agent who gives it for someone, or
 * who it is by), with the public keys the graph declares for them. A record already sealed keeps its seal (C4, g161).
 */
export const EvidenceSealing = fn({
  owner: "trame",
  serves: [ExecutableSpecification],
  deps: { ways: Signatures, addOns: AddOns, values: ValueTypes, messages: CommandMessages },
  body: code.file<typeof import("./code/commands/sealing").default>("./code/commands/sealing.ts"),
})

/**
 * Preparation
 * Reads the options, checks and compiles the project, refuses cleanly: what all commands share. It gives the engine's
 * API (since g124), which the language defines: the project as the dispatch prepared it for a command, another project
 * compiled at a date, each with what a view receives and the graph as a build writes it, where a project's files
 * are, and the engine's reader of languages (since g128). The engine is the running one while it compiles: a library's
 * scenario it plays, or a language of a library it reads, reaches the API then.
 */
export const Preparation = fn({
  owner: "trame",
  serves: [ExecutableSpecification],
  deps: { line: TrameCommands,
    compiler: Compiler, compilationApi: CompilationApi, laws: Laws, views: Views, lock: Lock, common: Common,
    terminal: Terminal, currentProcess: Process, clock: Clock, severityOrder: SeverityOrder, devPort: DevPort, exitStatus: ExitStatus,
    layout: TerminalText, columns: TerminalColumns, cell: PaddedCell,
    counts: Counts, sequences: Sequences, texts: Texts, messages: CommandMessages, projectLayout: Layout, uri: Uri, references: References,
    projectCommands: ProjectCommands, kept: KeptCommands, machine: MachineOutputs, paths: Paths, reading: FileReading, specifiers: NodeModuleSpecifiers, reader: SyntaxReader,
    long: LongOptions, standard: StandardOptions, payload: PayloadBuilder, dateBundle: DateBundle, freshMeasure: FreshMeasure, watching: Watching, project: Project,
  },
  body: code.file<typeof import("./code/commands/preparation").default>("./code/commands/preparation.ts"),
})

/**
 * Render a view
 * A view, rendered for the terminal, in Markdown or in JSON.
 */
export const RenderView = fn({
  owner: "trame",
  serves: [ExecutableSpecification],
  deps: { preparation: Preparation, views: Views, formats: AnswerFormats, refused: ViewRefused, terminal: Terminal, lineWords: LineWords },
  body: code.file<typeof import("./code/commands/render-view").default>("./code/commands/render-view.ts"),
})

/**
 * Assembler
 * The program of a component for an environment, and its infrastructure, ready to write.
 */
export const Assembler = fn({
  owner: "trame",
  serves: [ExecutableSpecification],
  deps: { preparation: Preparation, assembly: Assembly, layout: TerminalText, punctuation: Punctuation, texts: Texts, counts: Counts, messages: CommandMessages },
  body: code.file<typeof import("./code/commands/assembler").default>("./code/commands/assembler.ts"),
})

/**
 * The project's page
 * The page's program as the project assembles it, for the first of its environments where it can be (its environment
 * of a browser, with the realizations it chooses there), bundled as a delivery is: what the engine's API gives a command
 * that writes a page (since g139).
 */
export const ProjectPage = fn({
  owner: "trame",
  serves: [ExecutableSpecification],
  deps: {
    program: PageProgram, assembler: Assembler, assembly: Assembly, bundler: Bundler, led: NamesLed, pageBundle: PageBundle, paths: Paths, messages: CommandMessages,
    specifiers: NodeModuleSpecifiers, references: ReferenceSyntax,
  },
  body: code.file<typeof import("./code/page/project-page").default>("./code/page/project-page.ts"),
})

/**
 * Advance
 * The generation in place builds Trame's libraries, the example and Trame's graph, assembles the candidate; the
 * candidate builds them all as it did, reassembles itself to a fixed point, and the laws hold. The requirement "Accept a
 * candidate" decides; with --promote, the candidate becomes the next generation, with a copy of the graph it was
 * assembled from and of its libraries'.
 */
export const Advance = entryPoint({
  owner: "trame", in: TrameCli, for: Anyone, serves: [ExecutableSpecification],
  trigger: command(commandNames.promotion),
  deps: {
    exitStatus: ExitStatus, preparation: Preparation, engines: EngineFingerprint, line: TrameCommands, layout: Layout, advancement: Advancement, accept: AcceptCandidate,
    example: ExampleRoot, day: TestDay, environment: TrameEnvironment, language: TypeScript,
    programs: Programs, trees: FileTrees, reading: FileReading, writing: FileWriting, paths: Paths, hashing: Hashing,
    sha256: Sha256, fingerprint: Fingerprint, encodings: NodeEncodings, diff: UnifiedDiff, file: TextFile,
    terminal: Terminal, table: Columns, columns: TerminalText, laws: CommandMessages,
    counts: Counts, sequences: Sequences, texts: Texts, values: ValueTypes, messages: AdvanceMessages,
    pin: EnginePin, sharing: LanguageSharing, releases: Releases, records: ReleaseRecords, json: JsonFormatting,
    specifiers: NodeModuleSpecifiers, references: ReferenceSyntax, clock: Clock, project: Project, packages: PackageSources, names: LanguageNames,
    drivers: Drivers, start: ProjectStart,
  },
  body: code.file<typeof import("./code/commands/advance").default>("./code/commands/advance.ts"),
})

/**
 * Test the laws
 * The laws of kinds and views, and the imports.
 */
export const TestKinds = entryPoint({
  owner: "trame", in: TrameCli, for: Anyone, serves: [ExecutableSpecification],
  trigger: command(commandNames.testKinds),
  deps: {
    exitStatus: ExitStatus, preparation: Preparation, compiler: Compiler, views: Views, laws: Laws, terminal: Terminal,
    layout: TerminalText, columns: TerminalColumns, cell: PaddedCell, messages: CommandMessages,
  },
  body: code.file<typeof import("./code/commands/test-kinds").default>("./code/commands/test-kinds.ts"),
})

/**
 * Publish
 * The current declarations enter trame.lock and no longer change.
 */
export const Publish = entryPoint({
  owner: "trame", in: TrameCli, for: Anyone, serves: [SingleSource],
  trigger: command(commandNames.publish),
  deps: {
    exitStatus: ExitStatus, preparation: Preparation, lock: Lock, writing: FileWriting, terminal: Terminal,
    layout: TerminalText, columns: TerminalColumns, cell: PaddedCell, texts: Texts, messages: CommandMessages,
  },
  body: code.file<typeof import("./code/commands/publish").default>("./code/commands/publish.ts"),
})

/**
 * Audit the packages
 * Asks the registry about each package of the graph: its known vulnerabilities, its latest version.
 */
export const Audit = entryPoint({
  owner: "trame", in: TrameCli, for: Anyone, serves: [SingleSource],
  trigger: command(commandNames.audit),
  deps: {
    exitStatus: ExitStatus, preparation: Preparation, reports: PackageReports, audit: PackageAudit, layout: Layout,
    reading: FileReading, writing: FileWriting, paths: Paths, versions: VersionOrder, encodings: NodeEncodings, json: JsonFormatting,
    terminal: Terminal, table: Columns, columns: TerminalText, counts: Counts, values: ValueTypes, messages: CommandMessages,
  },
  body: code.file<typeof import("./code/commands/audit").default>("./code/commands/audit.ts"),
})

/**
 * Write the manifest
 * The packages of the graph, at the versions their nodes declare, written as the dependencies of package.json: the
 * graph decides the versions, npm installs them. And the import map: where the name of each library the project imports
 * leads (#std/* to its sources, or to a version it froze), and where the language's names lead (#trame/kernel,
 * #trame/kinds/*: the generation it pins), each package placed by where it comes from.
 */
export const WriteManifest = entryPoint({
  owner: "trame", in: TrameCli, for: Anyone, serves: [SingleSource],
  trigger: command(commandNames.manifest),
  deps: {
    exitStatus: ExitStatus, preparation: Preparation, npm: NpmManifest, layout: Layout, project: Project, specifiers: NodeModuleSpecifiers,
    reading: FileReading, writing: FileWriting, packages: PackageSources, names: LanguageNames, prelude: Prelude, pin: EnginePin, values: ValueTypes, counts: Counts,
    paths: Paths, encodings: NodeEncodings, installs: PackageInstalls, lock: NpmLockfile,
    file: TextFile, json: JsonFormatting, language: TypeScript, terminal: Terminal, messages: CommandMessages, currentProcess: Process, events: NodeEvents,
    line: TrameCommands, texts: Texts, typeScript: TypeScriptOptions, configuration: TypeScriptConfiguration,
  },
  body: code.file<typeof import("./code/commands/manifest").default>("./code/commands/manifest.ts"),
})

/**
 * Deliver
 * Writes the deliveries of the project, or the one named: for a page, the component assembled for its environment, its
 * program bundled into one script with the bundler's settings of the page, its style sheets after the variables they
 * use, in one document a browser opens as it is. Refused while the graph is in error.
 */
export const Deliver = entryPoint({
  owner: "trame", in: TrameCli, for: Anyone, serves: [ExecutableSpecification],
  trigger: command(commandNames.deliver),
  deps: {
    exitStatus: ExitStatus, preparation: Preparation, assembly: Assembly, assembler: Assembler, bundler: Bundler, led: NamesLed, bundle: PageBundle, document: PageDocument,
    html: Html, script: ScriptElement, style: DeliveredStyle, reading: FileReading, writing: FileWriting, paths: Paths, encodings: NodeEncodings,
    terminal: Terminal, sequences: Sequences, texts: Texts, values: ValueTypes, messages: CommandMessages,
  },
  body: code.file<typeof import("./code/commands/deliver").default>("./code/commands/deliver.ts"),
})

/**
 * Evidence given
 * What a person gives, attributed to them, on what is there now: a check made by hand (for the artefacts as last built),
 * a review (each row of a dataset in each language, or a node as it is written), where an artefact was deployed, an
 * adoption of a library's decisions by their owner. Refused to someone not of the role that signs it, or who reviews
 * their own work when the role forbids it. It writes nothing: trame evidence and the page, through trame dev, record
 * what it gives (since g146).
 */
export const EvidenceGiving = fn({
  owner: "trame",
  serves: [ShipOnlyWhatHolds],
  deps: { line: TrameCommands, sdlc: SdlcEvidence, sequences: Sequences, counts: Counts, values: ValueTypes, messages: CommandMessages },
  body: code.file<typeof import("./code/commands/giving").default>("./code/commands/giving.ts"),
})

/**
 * Evidence brought back
 * What a run elsewhere recorded and sealed (a runner of GitHub, D2), which a command downloaded and whose attestation it
 * verified: the records the project does not hold yet, refused whole when a seal does not match what a record says, and
 * the dossiers of its shipments not there yet. It writes nothing: the command that asks records what it gives (since
 * g149).
 */
export const EvidenceBringing = fn({
  owner: "trame",
  serves: [ShipOnlyWhatHolds],
  deps: { sdlc: SdlcEvidence, reading: FileReading, paths: Paths, encodings: NodeEncodings, checks: SealChecks, values: ValueTypes, messages: CommandMessages },
  body: code.file<typeof import("./code/commands/bringing").default>("./code/commands/bringing.ts"),
})

/**
 * Record evidence
 * trame evidence <node> passed|failed|adopted --by <name>: records what a person gives, as the function that gives
 * evidence says it.
 */
export const RecordEvidence = entryPoint({
  owner: "trame", in: TrameCli, for: Anyone, serves: [ShipOnlyWhatHolds],
  trigger: command(commandNames.evidence),
  deps: {
    exitStatus: ExitStatus, line: TrameCommands, preparation: Preparation, giving: EvidenceGiving, sdlc: SdlcEvidence, sealing: EvidenceSealing, writing: FileWriting,
    paths: Paths, terminal: Terminal, messages: CommandMessages,
  },
  body: code.file<typeof import("./code/commands/evidence").default>("./code/commands/evidence.ts"),
})

/**
 * Ask the machine
 * trame doctor: does this machine run Trame? It says the day, writes a file and reads it back, copies a directory and
 * compares the copy, runs a program with the engine's loader, keeps a run until a file changes, serves HTTP on a port
 * the system gives, waits, and asks
 * the registry about the project's packages: one line for each, and the status of the whole. Run on a machine by a
 * check of Trame's shipment, it proves the realizations no scenario in memory can run.
 */
export const Doctor = entryPoint({
  owner: "trame", in: TrameCli, for: Anyone, serves: [ExecutableSpecification],
  trigger: command(commandNames.doctor),
  deps: {
    exitStatus: ExitStatus, preparation: Preparation, engine: EngineNeeds, terminal: Terminal, messages: CommandMessages, addOns: AddOns,
  },
  body: code.file<typeof import("./code/commands/doctor").default>("./code/commands/doctor.ts"),
})

/**
 * Measure what the scenarios run
 * The project compiled in a process V8 counts from before its code is read, each scenario inside a measure of the code
 * it runs; what the scenarios ran of each node of its code that a scenario verifies, printed as JSON (since g158). The
 * engine's API starts it in a fresh process for trame coverage: a build counts nothing.
 */
export const Measure = entryPoint({
  owner: "trame", in: TrameCli, for: Anyone, serves: [ExecutableSpecification],
  trigger: command(commandNames.measure),
  deps: { exitStatus: ExitStatus, preparation: Preparation, coverage: CodeCoverage, terminal: Terminal },
  body: code.file<typeof import("./code/commands/measure").default>("./code/commands/measure.ts"),
})

/**
 * What the scenarios run is measured on demand, and kept as evidence
 * A build counts nothing; a measure is made when asked, in a process of its own, and recorded as sealed evidence that
 * every build reads while it speaks of the code as it is.
 */
export const MeasureAsEvidence = adr({
  owner: "trame",
  context: "Measured at every build (g157), what the scenarios run cost every build of every project twice its time: while V8 counts, no code of the process runs optimized, the check of TypeScript included, and a function compiled before V8 counts has no counter for its blocks, so the counting cannot be turned on for the scenarios alone in a process that has already read the project.",
  consequences: "A build counts nothing, as before g156. The engine's API measures a project on demand (measure): the engine starts again with its command measure, kept by the engine, which counts throughout from before the project's code is read, plays each scenario inside a measure (a run kept with its counts is given back) and prints what the scenarios ran of each node of the code a scenario verifies. A command records it (libs/commands' coverage, which every project takes): sealed evidence of the actor who asked it, each node's in place of the one before (MeasureRecords). Every build reads the measure that speaks of a node's code and of the runs of the scenarios that ran it as they are: how each branch ran, and branch-untested; code no measure speaks of awaits one, one warning to each owner (coverage-awaited). A project that wants it at each shipment requires a check that runs the command.",
  rejected: {
    "Measure at every build": "every build twice as long, for warnings most builds do not need",
    "Measure in the build's process when asked": "the project's code is read before a command runs, and what was compiled then has no counter for its blocks",
    "A report only": "nothing would judge with it, and a shipment could not require it",
    "Kept with the runs": "the runs are a cache of a machine, never committed: the documents would differ from one machine to the next",
  },
  serves: [StrategiesOfTheirDomain],
  appliedBy: [Measure, FreshMeasure, MeasureRecording, MeasureRecords],
})

/**
 * An amendment prepared
 * A chosen value of a node changed by an amendment, compiled first with the graph in memory, the day it comes into
 * force: what it would change, or why it is refused (a value code is built on, a cited one without its source, a value
 * of another type, an error raised). It writes nothing: trame amend and trame dev record it, through the port "Where an
 * amendment goes".
 */
export const Amending = fn({
  owner: "trame",
  serves: [SingleSource],
  deps: {
    preparation: Preparation, machine: MachineOutputs, comparison: BuildComparison, prelude: Prelude, references: References, project: Project,
    specifiers: NodeModuleSpecifiers, layout: Layout, values: ValueTypes, paths: Paths, messages: CommandMessages, naming: AmendmentNaming, counts: Counts,
  },
  body: code.file<typeof import("./code/commands/amending").default>("./code/commands/amending.ts"),
})

/**
 * Amend
 * Changes a chosen value of a node by an amendment: who, why, from when, the value. What it would change is said first
 * (statuses, issues raised, a criterion or a scenario that would fail); unless it raises an error (or --accept), it is
 * recorded where the project's amendments go, and its owner's approval awaited when someone else wrote it. --dry-run
 * only says. A cited value changes only with its source (--source); a value code is built on, never from here.
 */
export const Amend = entryPoint({
  owner: "trame", in: TrameCli, for: Anyone, serves: [SingleSource],
  trigger: command(commandNames.amend),
  deps: {
    exitStatus: ExitStatus, preparation: Preparation, amending: Amending, place: AmendmentPlace, text: TerminalText, texts: Texts, terminal: Terminal,
    messages: CommandMessages,
  },
  body: code.file<typeof import("./code/commands/amend").default>("./code/commands/amend.ts"),
})

/**
 * Upgrade
 * Moves each package of Trame the project references, or those named, to the newest version its origin holds: the
 * reference written again in its module, then the manifest (C1, since g100).
 */
export const Upgrade = entryPoint({
  owner: "trame", in: TrameCli, for: Anyone, serves: [SingleSource],
  trigger: command(commandNames.upgrade),
  deps: {
    exitStatus: ExitStatus, preparation: Preparation, reading: FileReading, writing: FileWriting, paths: Paths, versions: VersionOrder, text: StringLiteral,
    file: TextFile, encodings: NodeEncodings, events: NodeEvents, currentProcess: Process, line: TrameCommands, values: ValueTypes, sequences: Sequences,
    counts: Counts, texts: Texts, terminal: Terminal, messages: CommandMessages,
  },
  body: code.file<typeof import("./code/commands/upgrade").default>("./code/commands/upgrade.ts"),
})

/**
 * Install the packages the project reads
 * The packages the project reads, installed where they lie from each lockfile, as the run plan installs them on a
 * runner (PackagesWhereTheyLie): those of a directory whose packages are not there yet; nothing when all are (since
 * g174). Kept: it runs before the graph can load, and the launcher asks it when the project's packages are missing.
 */
export const Install = entryPoint({
  owner: "trame", in: TrameCli, for: Anyone, serves: [SingleSource],
  trigger: command(commandNames.install, { help: "installs, from their lockfiles, the packages the project reads where they lie: the repository's, its libraries', its own" }),
  deps: {
    exitStatus: ExitStatus, preparation: Preparation, lying: PackagesWhereTheyLie, installs: PackageInstalls, reading: FileReading, paths: Paths,
    specifiers: NodeModuleSpecifiers, counts: Counts, terminal: Terminal, messages: CommandMessages,
  },
  body: code.file<typeof import("./code/commands/install").default>("./code/commands/install.ts"),
})

/**
 * A project's packages installed by the engine, from the graph
 * The packages a project reads are installed where they lie by the engine, by the rule the run plan follows on a
 * runner (since g174).
 */
export const InstalledByTheEngine = adr({
  owner: "trame",
  context: "A repository just cloned holds no packages, and a project's libraries and the engine's check of its types need them. A runner of GitHub installs what the run plan says, from the graph; on a person's machine nothing did, and the launcher, written outside the graph, guessed the directories by walking up the files.",
  consequences: "The run plan and trame install read one rule (PackagesWhereTheyLie): the repository's packages, each library's where it lies, the project's, each from its lockfile. The engine keeps trame install; the launcher installs the engine's own packages only, then asks trame install of the engine it belongs to, or its home pins, when the project's packages are missing.",
  rejected: {
    "The launcher walks the directories above the project": "a second rule beside the engine's, guessed from the files, which the graph never sees",
    "Every command installs first": "a function cannot write, and a command a project replaces could not load its graph to say so",
    "A person runs npm ci in each project": "walking the repository by hand, which a command of Trame is for",
  },
  serves: [SingleSource],
  appliedBy: [PackagesWhereTheyLie, Install],
})

/**
 * Fill the registry
 * Publishes to the registry of this machine the generations frozen in the language's home (each with its language)
 * and the releases of its libraries; after a clone, what fills the registry again.
 */
export const Registry = entryPoint({
  owner: "trame", in: TrameCli, for: Anyone, serves: [SingleSource],
  trigger: command(commandNames.registry),
  deps: {
    exitStatus: ExitStatus, preparation: Preparation, layout: Layout, project: Project, packages: PackageSources, names: LanguageNames,
    reading: FileReading, trees: FileTrees, paths: Paths, terminal: Terminal, messages: CommandMessages,
  },
  body: code.file<typeof import("./code/commands/registry").default>("./code/commands/registry.ts"),
})

/**
 * A module of references
 * Writes the packages of Trame a project uses as package nodes, as a person would: trame init writes the first, an
 * advance the example's language.
 */
export const ReferencesModule = fn({
  owner: "trame", serves: [SingleSource],
  deps: {
    syntax: TypeScriptSyntax, title: ModuleTitle, doc: DocBlock, exported: ExportDeclaration, constant: ConstDeclaration, call: Call, object: ObjectLiteral,
    property: Property, text: StringLiteral, list: InlineArray, imports: NamedImport, texts: Texts,
  },
  body: code.file<typeof import("./code/commands/references").default>("./code/commands/references.ts"),
})

/**
 * What a project takes, written
 * What trame init writes into a project that does not take the libraries' compositions yet (since g139): in a module of
 * its own, a choice that takes each in the project's environment where it belongs (or a new one), the packages of the
 * libraries it lacks, and the decision that adopts the libraries' and applies the choices; never over a file.
 */
export const Taking = fn({
  owner: "trame",
  serves: [SingleSource],
  deps: {
    what: WhatAProjectTakes, start: ProjectStart, layout: Layout, project: Project, references: ReferencesModule, refs: ReferenceSyntax, specifiers: NodeModuleSpecifiers,
    reading: FileReading, paths: Paths, encodings: NodeEncodings, file: TextFile, json: JsonFormatting, language: TypeScript,
    syntax: TypeScriptSyntax, title: ModuleTitle, doc: DocBlock, exported: ExportDeclaration, constant: ConstDeclaration, call: Call, object: ObjectLiteral,
    block: ObjectBlock, property: Property, text: StringLiteral, imports: NamedImport, list: InlineArray, messages: CommandMessages, texts: Texts, counts: Counts,
    values: ValueTypes,
  },
  body: code.file<typeof import("./code/commands/taking").default>("./code/commands/taking.ts"),
})

/**
 * Start a project
 * In an empty directory: its configuration (the generation that runs, the libraries the language's home uses), a
 * first module with the goal it serves, the guide for agents and the skill, then its manifest, by a fresh engine.
 */
export const Init = entryPoint({
  owner: "trame", in: TrameCli, for: Anyone, serves: [SingleSource],
  trigger: command(commandNames.init),
  deps: {
    exitStatus: ExitStatus, preparation: Preparation, layout: Layout, project: Project, prelude: Prelude, start: ProjectStart, pin: EnginePin,
    reading: FileReading, writing: FileWriting, paths: Paths, encodings: NodeEncodings, file: TextFile, json: JsonFormatting, language: TypeScript,
    syntax: TypeScriptSyntax, title: ModuleTitle, doc: DocBlock, exported: ExportDeclaration, constant: ConstDeclaration, call: Call, object: ObjectLiteral,
    property: Property, text: StringLiteral, imports: NamedImport, terminal: Terminal, messages: CommandMessages, currentProcess: Process,
    events: NodeEvents, line: TrameCommands, texts: Texts, references: ReferencesModule, names: LanguageNames, specifiers: NodeModuleSpecifiers,
    member: MemberAccess, list: InlineArray, addOns: AddOns, projectCommands: ProjectCommands, values: ValueTypes, counts: Counts, taking: Taking,
    engines: EngineFingerprint, packages: PackageSources,
  },
  body: code.file<typeof import("./code/commands/init").default>("./code/commands/init.ts"),
})

/**
 * Assemble a component
 */
export const Assemble = entryPoint({
  owner: "trame", in: TrameCli, for: Anyone, serves: [ExecutableSpecification],
  trigger: command(commandNames.assemble),
  deps: { exitStatus: ExitStatus, preparation: Preparation, assembler: Assembler, writing: FileWriting, paths: Paths, terminal: Terminal, messages: CommandMessages },
  body: code.file<typeof import("./code/commands/assemble").default>("./code/commands/assemble.ts"),
})

/**
 * Run a component
 * Assembles, then runs the program and exits with its code.
 */
export const Run = entryPoint({
  owner: "trame", in: TrameCli, for: Anyone, serves: [ExecutableSpecification],
  trigger: command(commandNames.run),
  deps: { exitStatus: ExitStatus, assemble: Assemble, currentProcess: Process, posix: Posix, events: NodeEvents },
  body: code.file<typeof import("./code/commands/run").default>("./code/commands/run.ts"),
})

/**
 * What a person may do to a project, through the API
 * On the project a command runs for: amend a value, give evidence, bring back what a run elsewhere recorded, record a
 * measure of what the scenarios run; each refused with what refuses it, or recorded with the writer of the command that
 * gives them (since g159, the dispatch's until then). The dispatch gives them to a command of the project, trame ship
 * to a check whose program runs in the engine.
 */
export const ProjectActs = fn({
  owner: "trame",
  serves: [ExecutableSpecification],
  deps: {
    amending: Amending, giving: EvidenceGiving, bringing: EvidenceBringing, sdlc: SdlcEvidence, measures: MeasureRecording, sealing: EvidenceSealing, paths: Paths,
    values: ValueTypes, file: TextFile,
  },
  body: code.file<typeof import("./code/commands/acts").default>("./code/commands/acts.ts"),
})

/**
 * Ship
 * trame ship <shipment> --by <name>: runs the shipment's pipeline as the engine computes it (the one the view of the
 * pipelines shows): builds its artefacts (and those its checks read), runs the checks a program of the SDLC makes,
 * records what they found as evidence attributed to the person who ships; compiles again, and refuses while an
 * obligation does not hold, saying which and whose (requirement "Ship only what holds"); then runs the programs that
 * deploy it, in order, and writes its dossier. --dry-run stops before deploying. The programs of the SDLC are assembled
 * for the shipment's environment.
 */
export const Ship = entryPoint({
  owner: "trame", in: TrameCli, for: Anyone, serves: [ShipOnlyWhatHolds],
  trigger: command(commandNames.ship),
  deps: {
    exitStatus: ExitStatus, line: TrameCommands, preparation: Preparation, deliver: Deliver, assembly: Assembly, assembler: Assembler, sdlc: SdlcEvidence, sealing: EvidenceSealing,
    runPlan: ShipmentRunPlan,
    holds: ShipOnlyWhatHolds, bundler: Bundler, led: NamesLed, programBundle: ProgramBundle,
    currentProcess: Process, projectCommands: ProjectCommands, events: NodeEvents, reading: FileReading, writing: FileWriting, paths: Paths, encodings: NodeEncodings, terminal: Terminal,
    sequences: Sequences, counts: Counts, values: ValueTypes, engines: EngineFingerprint, messages: CommandMessages, page: ProjectPage,
    reader: SyntaxReader, gnu: GnuPositions, person: ProgramPerson, acts: ProjectActs, place: AmendmentPlace,
  },
  body: code.file<typeof import("./code/commands/ship").default>("./code/commands/ship.ts"),
})

/**
 * Release a version
 * Freezes a version of a library under releases/<version>: its graph, its code, and its documents written at that
 * version; links the language at the same place, so that the copy reaches it as the library does; then writes the
 * release in the library's module of releases. Refused when something is left to decide or in error.
 */
export const Release = entryPoint({
  owner: "trame", in: TrameCli, for: Anyone, serves: [SingleSource],
  trigger: command(commandNames.release),
  deps: {
    packages: PackageSources,
    exitStatus: ExitStatus, preparation: Preparation, layout: Layout, project: Project, machine: MachineOutputs, files: FileRendering, settled: ReleaseIsSettled,
    names: LibraryReleaseNames, releases: Releases, records: ReleaseRecords, versions: SemanticVersioning, specifiers: NodeModuleSpecifiers,
    reading: FileReading, writing: FileWriting, trees: FileTrees, paths: Paths, hashing: Hashing, sha256: Sha256, fingerprint: Fingerprint,
    encodings: NodeEncodings, language: TypeScript, clock: Clock, terminal: Terminal, messages: CommandMessages, advance: AdvanceMessages, sequences: Sequences, counts: Counts,
    drivers: Drivers, text: StringLiteral, ship: Ship, line: TrameCommands,
  },
  body: code.file<typeof import("./code/commands/release").default>("./code/commands/release.ts"),
})

/**
 * A command of the project, or a view
 * Any other word: the name of a view, or of a command of the project (E3), whose component is assembled for its
 * environment and run with the rest of the line, as trame run would. A command of the engine it does not keep is asked
 * here first (since g119): the project's of that name replaces it. A program whose commands run in the engine is
 * imported in the engine's process, with the engine's modules.
 */
export const CommandOrView = entryPoint({
  owner: "trame", in: TrameCli, for: Anyone, serves: [ExecutableSpecification],
  trigger: command(commandNames.fallback),
  deps: {
    line: TrameCommands, exitStatus: ExitStatus, preparation: Preparation, renderView: RenderView, compiler: Compiler, views: Views,
    assembler: Assembler, projectCommands: ProjectCommands, writing: FileWriting, paths: Paths, currentProcess: Process, posix: Posix, events: NodeEvents,
    terminal: Terminal, counts: Counts, sequences: Sequences, messages: CommandMessages, place: AmendmentPlace, page: ProjectPage,
    acts: ProjectActs,
  },
  body: code.file<typeof import("./code/commands/command-or-view").default>("./code/commands/command-or-view.ts"),
})

/**
 * Rewriting an example
 * An example's output written again where its element's declaration has it: as JSON, or as the lines its array joins.
 */
export const ExampleRewriting = fn({
  owner: "trame",
  serves: [ExecutableSpecification],
  deps: { ts: TypeScriptCompiler, file: TextFile, sequences: Sequences, texts: Texts, syntax: TypeScriptSyntax, values: ValueTypes },
  body: code.file<typeof import("./code/commands/example-rewriting").default>("./code/commands/example-rewriting.ts"),
})

/**
 * Examples
 * trame examples [--accept]: the examples of the project's syntax elements not met, with what they write; written
 * again in their declarations with --accept.
 */
export const Examples = entryPoint({
  owner: "trame", in: TrameCli, for: Anyone, serves: [ExecutableSpecification],
  trigger: command(commandNames.examples),
  deps: {
    exitStatus: ExitStatus, preparation: Preparation, rewriting: ExampleRewriting, reading: FileReading, writing: FileWriting, paths: Paths, terminal: Terminal,
    line: TrameCommands, encodings: NodeEncodings, counts: Counts, messages: CommandMessages,
  },
  body: code.file<typeof import("./code/commands/examples").default>("./code/commands/examples.ts"),
})

/**
 * Help
 * What a person may type here: the commands of the engine, those of the project with the entry point and the component
 * each runs, and the views.
 */
export const Help = entryPoint({
  owner: "trame", in: TrameCli, for: Anyone, serves: [ExecutableSpecification],
  trigger: command(commandNames.help),
  deps: { exitStatus: ExitStatus, preparation: Preparation, projectCommands: ProjectCommands, views: Views, terminal: Terminal, cell: PaddedCell, columns: TerminalColumns, messages: CommandMessages, long: LongOptions, standard: StandardOptions },
  body: code.file<typeof import("./code/commands/help").default>("./code/commands/help.ts"),
})
