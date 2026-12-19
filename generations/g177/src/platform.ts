/** Trame · Platform */

import { code } from "../trame/kernel"
import { MachineTimers, NodeHttpServing, ServerInMemory } from "#std/running"
import { decision } from "../kinds/decision"
import { implementation } from "../kinds/implementation"
import { fn } from "../kinds/function"
import { binding } from "../kinds/binding"
import { adr } from "../kinds/adr"
import { Prelude, FileReading, FileWriting, Paths, ModuleLoader, TypeScriptCompiler, TypeChecking, SyntaxTrees, Hashing, KeptResults, Process, Terminal, Clock, Bundler, CommandLine, WriteLog, TerminalLog, ProcessLog, Programs, FileTrees, PackageReports, PackageInstalls, Local, Test, Browser, RunStore, ReadingStore, AmendmentPlace, CodeCoverage } from "./architecture"
import { TypeScriptSyntax, DocBlock, ExportDeclaration, ConstDeclaration, Call, ObjectLiteral, Property, StringLiteral, InlineArray, NamedImport } from "#std/typescript"
import { EngineFingerprint, KeptRunsScope, ProjectRuns, Positions } from "./engine"
import { PageLoading } from "#std/platform"
import { PackageSources, PackageOrigins, OriginSources } from "#std/tooling"
import { NpmRegistry, NpmOnTheMachine, NamesOfTrame } from "#npm/registry"
import { Http } from "#std/web"
import { TsxPackage, TypeScriptPackage, TypeScriptSevenPackage, NodeTypes, WebTreeSitterPackage, TypeScriptGrammar, HtmlGrammar, CssGrammar, BashGrammar, YamlGrammar, EsbuildPackage, NpmLockfile, NpmCleanInstall } from "./packages"
import { ExitStatus, NodeArguments, NodeCli, NodeEvents, Posix, NpmCli, NodeModuleSpecifiers, NodeEncodings, NpmManifest } from "#std/system"
import { Iso8601 } from "#std/measures"
import { UnifiedDiff, TextFile } from "#std/text"
import { InspectorProtocol, SourceMaps } from "./standards"
import { Punctuation } from "#documents/language"
import { PlatformMessages } from "./messages"
import { Counts, Sequences, Texts, ValueTypes } from "#std/algebra"
import { TrameCommands, TrameEnvironment, Layout, LanguageNames, KeptCommands } from "./conventions"
import { TypeScript, TypeScriptConfiguration } from "#std/languages"
import { Adapter, AbstractFactory, Strategy, Plugin } from "#std/patterns"
import { ReplaceableTechnology } from "./product"

/**
 * Example project
 * The project on which the scenarios run the engine, relative to Trame's root.
 */
export const ExampleRoot = decision<string>({ owner: "trame", value: "examples/reservations" })

/**
 * Where the engine's own files are
 * From the code of the platform: the prelude's internal module (its extension aside, as a program imports it), and the
 * root of the engine, where its generation records what it is.
 */
export const EngineFiles = decision<{ prelude: string; preludeExtension: string; root: string }>({
  owner: "trame",
  value: { prelude: "../../../trame/internal", preludeExtension: ".ts", root: "../../../" },
})

/**
 * Runner of TypeScript
 * The module Node imports first to run a program written in TypeScript, as the engine itself runs (tsx).
 */
export const TypeScriptRunner = decision<string>({ owner: "trame", value: "tsx" })

/**
 * Day of the scenarios
 * The date the engine sees in test: the one on which the expected documents of the example were built, and on which
 * the projects the scenarios enter have the evidence they read (evidence counts from the day it was given, g75).
 */
export const TestDay = decision<string>({ owner: "trame", value: "2026-10-30" })

// The platform's realizations: the implementations touch Node, TypeScript, esbuild or tree-sitter; the functions, used
// in the scenarios, touch nothing. None of them says where it serves: the technical choices at the end of the module do.

// Used on a machine and in the scenarios ---------------------------------------------------

/**
 * Trame's prelude
 */
export const TramePrelude = implementation({
  owner: "trame", implements: [Prelude],
  deps: { files: EngineFiles },
  body: code.file("./code/platform/prelude.ts"),
})

/**
 * System files, for reading
 */
export const DiskReading = implementation({
  owner: "trame", implements: [FileReading],
  body: code.file("./code/platform/disk-reading.ts"),
})

/**
 * Node paths
 */
export const NodePaths = implementation({
  owner: "trame", implements: [Paths],
  body: code.file("./code/platform/paths.ts"),
})

/**
 * tsx loader
 * Runs the TypeScript modules of the project as they are; the language they name is the engine's own (since g91), as
 * a peer dependency: a library published once runs with whichever generation reads it.
 */
export const TsxLoader = implementation({
  owner: "trame", implements: [ModuleLoader],
  packages: [TsxPackage],
  deps: { prelude: Prelude, names: LanguageNames, specifiers: NodeModuleSpecifiers, language: TypeScript },
  body: code.file("./code/platform/tsx-loader.ts"),
})

/**
 * TypeScript compiler
 */
export const RealTypeScript = implementation({
  owner: "trame", implements: [TypeScriptCompiler],
  packages: [TypeScriptPackage, NodeTypes],
  body: code.file("./code/platform/typescript.ts"),
})

/**
 * Checked by TypeScript 6
 * The program the files make, read with the options the engine decides, checked in the engine's process by the
 * compiler that reads the declarations: its errors, each with its first line of text and its place.
 */
export const CheckedByTypeScriptSix = implementation({
  owner: "trame", implements: [TypeChecking],
  deps: { ts: TypeScriptCompiler, positions: Positions, file: TextFile },
  body: code.file("./code/platform/checked-by-typescript-six.ts"),
})

/**
 * Checked by TypeScript 7
 * The program the files make, read with the options the engine decides, checked by TypeScript 7 (the compiler rewritten
 * in Go) in a process of its own: the options and the files given as the project's configuration, served in place of
 * its tsconfig.json and written nowhere, the project opened, then its errors, each with its first line of text and its
 * place. A process for each check: what it read is read again at the next.
 */
export const CheckedByTypeScriptSeven = implementation({
  owner: "trame", implements: [TypeChecking],
  packages: [TypeScriptSevenPackage, NodeTypes],
  deps: { configuration: TypeScriptConfiguration, positions: Positions, file: TextFile, paths: Paths },
  body: code.file("./code/platform/checked-by-typescript-seven.ts"),
})

/**
 * tree-sitter in WebAssembly
 * The syntax trees of the bodies, with web-tree-sitter and the grammars that the languages name.
 */
export const WebTreeSitter = implementation({
  owner: "trame", implements: [SyntaxTrees],
  // The grammars of the languages std declares, which the engine reads for every project (since g129).
  packages: [WebTreeSitterPackage, TypeScriptGrammar, HtmlGrammar, CssGrammar, BashGrammar, YamlGrammar],
  deps: { messages: PlatformMessages },
  body: code.file("./code/platform/web-tree-sitter.ts"),
})

/**
 * SHA-256 hashes
 */
export const NodeHashing = implementation({
  owner: "trame", implements: [Hashing],
  body: code.file("./code/platform/hashing.ts"),
})

/**
 * npm installs
 * The packages a project's manifest names, installed by npm's command line in the project's directory, which writes
 * what it installed into the lockfile; without the registry's audit, which trame audit asks. Those a lockfile names,
 * installed as it names them by npm's clean install, which writes nothing (since g174).
 */
export const NpmInstall = implementation({
  owner: "trame", implements: [PackageInstalls],
  deps: { npm: NpmCli, clean: NpmCleanInstall, node: NodeCli, events: NodeEvents, exitStatus: ExitStatus },
  body: code.file("./code/platform/npm-install.ts"),
})

/**
 * npm's reports
 * The registry's reports on the packages a project installs, asked of npm's command line.
 */
export const NpmReports = implementation({
  owner: "trame", implements: [PackageReports],
  deps: { npm: NpmCli, values: ValueTypes, counts: Counts, punctuation: Punctuation },
  body: code.file("./code/platform/npm-reports.ts"),
})

/**
 * esbuild
 */
export const Esbuild = implementation({
  owner: "trame", implements: [Bundler],
  packages: [EsbuildPackage],
  body: code.file("./code/platform/esbuild.ts"),
})

// Used on a machine ----------------------------------------------------------------------

/**
 * System files, for writing
 */
export const DiskWriting = implementation({
  owner: "trame", implements: [FileWriting],
  body: code.file("./code/platform/disk-writing.ts"),
})

/**
 * Node process
 */
export const NodeProcess = implementation({
  owner: "trame", implements: [Process],
  deps: { argv: NodeArguments, node: NodeCli, runner: TypeScriptRunner, variables: TrameEnvironment, exit: ExitStatus, values: ValueTypes },
  body: code.file("./code/platform/process.ts"),
})

/**
 * Node programs
 * Another engine, run with the same loader; what it prints on its standard output is read, its errors reach the terminal.
 */
export const NodePrograms = implementation({
  owner: "trame", implements: [Programs],
  deps: { node: NodeCli, runner: TypeScriptRunner, events: NodeEvents },
  body: code.file("./code/platform/programs.ts"),
})

/**
 * Trees on disk
 * Copies, links and removes with Node's file system; compares with GNU diff.
 */
export const DiskTrees = implementation({
  owner: "trame", implements: [FileTrees],
  deps: { diff: UnifiedDiff, node: NodeCli, events: NodeEvents },
  body: code.file("./code/platform/trees.ts"),
})

/**
 * Node terminal
 */
export const NodeTerminal = implementation({
  owner: "trame", implements: [Terminal],
  deps: { argv: NodeArguments, exitStatus: ExitStatus, events: NodeEvents, posix: Posix, messages: PlatformMessages },
  body: code.file("./code/platform/terminal.ts"),
})

/**
 * System clock
 */
export const SystemClock = implementation({
  owner: "trame", implements: [Clock],
  deps: { iso: Iso8601, environment: TrameEnvironment, sequences: Sequences },
  body: code.file("./code/platform/system-clock.ts"),
})

/**
 * Command line
 * The first argument chooses the command; the following ones are passed to it as they are. A command the engine does
 * not keep is the project's first (since g119): the "*" command answers it, or answers no status, and the engine's runs.
 */
export const NodeCommandLine = implementation({
  owner: "trame", implements: [CommandLine],
  deps: { terminal: Terminal, exitStatus: ExitStatus, line: TrameCommands, kept: KeptCommands, messages: PlatformMessages },
  body: code.file("./code/platform/command-line.ts"),
})

// Used in the scenarios: functions that touch nothing --------------------------------------

/**
 * Example process
 * The current directory is the example project's, or the project of the repository a scenario enters, resolved by the
 * paths of the platform. A program it starts (the engine relaunched, a program run, another engine) runs nothing: it
 * prints what the scenario said it answers and exits with that status; what was started is kept for the scenario.
 */
export const ExampleProcess = fn({
  owner: "trame", implements: [Process, Programs, ProcessLog],
  deps: { root: ExampleRoot, paths: Paths, line: TrameCommands, events: NodeEvents, messages: PlatformMessages },
  body: code.file("./code/platform/example-process.ts"),
})

/**
 * No registry in test
 * The scenarios ask no registry: no package is reported on.
 */
export const NoReportsInTest = fn({
  owner: "trame", implements: [PackageReports],
  body: () => ({ audit: async () => [], outdated: async () => [] }),
})

/**
 * No installer in test
 * The scenarios install nothing: an installation asked succeeds and writes, in memory, a lockfile that names nothing
 * installed; packages restored from a lockfile are a directory of packages made in memory (since g174).
 */
export const NoInstallsInTest = implementation({
  owner: "trame", implements: [PackageInstalls],
  deps: { exitStatus: ExitStatus, writing: FileWriting, paths: Paths, layout: Layout, lock: NpmLockfile, specifiers: NodeModuleSpecifiers },
  body: ({ exitStatus, writing, paths, layout, lock, specifiers }) => ({
    install: async (root: string) => {
      writing.writeFileSync(paths.join(root, layout.lockfile), JSON.stringify({ [lock.packages]: { [lock.root]: {} } }))
      return exitStatus.success
    },
    restore: async (root: string) => {
      writing.mkdirSync(paths.join(root, specifiers.packages))
      return exitStatus.success
    },
  }),
})

/**
 * Temporary directories in memory
 * What a temporary directory in memory is named after, in the current directory, with its number.
 */
export const MemoryTemporary = decision<{ prefix: string }>({ owner: "trame", value: { prefix: ".scenario-" } })

/**
 * Files in memory, over the disk
 * What the engine writes stays in memory and is read back first; the disk underneath is read, never written. Trees are
 * copied, linked and removed in memory and compared in the unified format; a watch is told of each file written under
 * it. The scenario reads what was written.
 */
export const MemoryFiles = implementation({
  owner: "trame", implements: [FileReading, FileWriting, FileTrees, WriteLog],
  deps: {
    paths: Paths, temporary: MemoryTemporary, diff: UnifiedDiff, file: TextFile, events: NodeEvents, encodings: NodeEncodings,
    texts: Texts, counts: Counts, sequences: Sequences, values: ValueTypes, messages: PlatformMessages,
  },
  body: code.file("./code/platform/memory-files.ts"),
})

/**
 * Lines shown on an exit in test
 * When the engine exits during a scenario, the error says the last lines it printed: enough to see why.
 */
export const LinesOnExit = decision<number>({ owner: "trame", value: 3 })

/**
 * Time of the scenarios
 * The time of day the stopped clock shows on the day of the scenarios, in UTC: in the morning, the same date in every
 * time zone of Europe.
 */
export const TestTime = decision<string>({ owner: "trame", value: "08:00:00.000Z" })

/**
 * Terminal in memory
 * Keeps each line. Exiting throws an error instead of stopping the process. The scenario types the arguments the next
 * command line reads.
 */
export const MemoryTerminal = fn({
  owner: "trame", implements: [Terminal, TerminalLog],
  deps: { kept: LinesOnExit, sequences: Sequences, messages: PlatformMessages },
  body: code.file("./code/platform/memory-terminal.ts"),
})

/**
 * Stopped clock
 */
export const StoppedClock = fn({
  owner: "trame", implements: [Clock],
  deps: { day: TestDay, time: TestTime, iso: Iso8601 },
  body: code.file("./code/platform/stopped-clock.ts"),
})

// Technical choices ---------------------------------------------------------------------

/**
 * The engine runs on Node.js
 * Everywhere the engine runs, Node.js reads the files, resolves the paths, hashes, waits, serves HTTP and reads the
 * command line: a family of adapters that would change together.
 */
/**
 * Results kept in the process
 * One map for the whole process, whatever the number of sessions that wire it: the program assembled and every session
 * of the scenarios share it, and it goes with the process.
 */
export const ResultsInTheProcess = implementation({
  owner: "trame", implements: [KeptResults],
  body: code.file("./code/platform/kept-results.ts"),
})

/**
 * Runs kept in the process
 * One map for the whole process, by keys that already tell the projects and the states of their files apart: the
 * scenarios of a scenario's project, compiled again and again in memory, are played once while nothing they read
 * changed.
 */
export const RunsInTheProcess = implementation({
  owner: "trame", implements: [RunStore],
  body: code.file("./code/platform/runs-in-the-process.ts"),
})

/**
 * Runs kept on disk
 * Under the project's library links, one directory per engine (found from where its code is), one file per run: the
 * next build, the assembly after a build and the generation that builds the same graph again find what was played.
 */
export const RunsOnDisk = implementation({
  owner: "trame", implements: [RunStore],
  deps: { layout: Layout, files: EngineFiles, partition: EngineFingerprint, scope: KeptRunsScope, encodings: NodeEncodings },
  body: code.file<typeof import("./code/platform/runs-on-disk").default>("./code/platform/runs-on-disk.ts"),
})

/**
 * One place for every engine
 * What is kept under the code that computed it is kept in one place, whichever engine asks (since g170).
 */
export const AcrossEngines = fn({
  owner: "trame",
  deps: { layout: Layout },
  body: ({ layout }) => ({ identityOf: (_path: string): string | undefined => layout.readings }),
})

/**
 * Readings kept on disk
 * Beside the project, under its runs, in one place for every engine: each reading under the code that read it and the
 * files as they were (since g170). The disk's own body, which keeps the runs by engine.
 */
export const ReadingsOnDisk = implementation({
  owner: "trame", implements: [ReadingStore],
  deps: { layout: Layout, files: EngineFiles, partition: AcrossEngines, scope: KeptRunsScope, encodings: NodeEncodings },
  body: code.file<typeof import("./code/platform/runs-on-disk").default>("./code/platform/runs-on-disk.ts"),
})

export const NodePlatform = binding({
  owner: "trame",
  chooses: [NodePaths, NodeHashing, MachineTimers, NodeCommandLine, ResultsInTheProcess],
  environments: [Local, Test],
  follows: [Adapter, AbstractFactory],
  serves: [ReplaceableTechnology],
  context: "The bootstrap ran on Node.js, and the tools Trame uses are npm packages that resolve the Node way: the TypeScript compiler, esbuild, tsx, the tree-sitter grammars.",
  consequences: "Node's built-in modules appear only in these implementations; moving to another runtime is a new family of adapters and this choice changed, the engine untouched.",
  rejected: {
    "Deno": "its module resolution and its permissions would change how every package above loads",
    "Bun": "faster to start, but the WebAssembly grammars and the TypeScript compiler were not tried on it",
  },
})

/**
 * On a machine, Node.js reads, writes and runs
 * On the machine where trame is started, Node.js reads and writes the files, copies and compares trees, starts
 * processes and other engines, serves HTTP, shows the terminal and gives the time.
 */
export const NodeMachine = binding({
  owner: "trame",
  chooses: [DiskReading, DiskWriting, DiskTrees, NodeProcess, NodePrograms, NodeTerminal, SystemClock, NpmReports, NpmInstall, NodeHttpServing],
  environments: [Local],
  follows: [Adapter, AbstractFactory],
  serves: [ReplaceableTechnology],
  context: "What changes the world (files written, processes, the terminal, the clock) is real only on a machine; the scenarios keep it in memory.",
  consequences: "Writing goes through FileWriting and FileTrees only, which the rule \"Only commands write\" checks; comparing trees uses GNU diff, through a process.",
  rejected: { "A library to compare trees": "GNU diff writes the unified format the advance keeps, and is on every machine that runs it" },
})

/**
 * Scenarios write in memory, over the disk
 * In the scenarios, the files are read from the disk and what the engine writes is kept in memory over them: one
 * adapter that reads Node's file system and never writes it; the installer writes its lockfile there too.
 */
export const FilesInMemoryOverTheDisk = binding({
  owner: "trame",
  chooses: [MemoryFiles, NoInstallsInTest],
  environments: [Test],
  follows: [Adapter],
  serves: [ReplaceableTechnology],
  context: "A scenario runs commands that write, then read what they wrote: a shipment rereads the evidence it recorded, a release reads the copy it froze.",
  consequences: "Reading and writing are one realization in the scenarios, so that what is written is read back; the disk is never written.",
  rejected: { "Reading the disk, writing in memory, apart": "what a command wrote could not be read back: the shipment, the release and the manifest would be verified nowhere" },
})

/**
 * Scenarios run in memory
 * In the scenarios, what the engine writes is kept in memory over the disk it reads, what it prints is kept, the clock
 * is stopped on the day of the scenarios, the current directory is the example's (or the project a scenario enters),
 * the programs it starts answer what the scenario says, and its server answers the scenario.
 */
export const InMemoryScenarios = binding({
  owner: "trame",
  chooses: [MemoryTerminal, StoppedClock, NoReportsInTest, ExampleProcess, ServerInMemory],
  environments: [Test],
  follows: [Strategy, AbstractFactory],
  serves: [ReplaceableTechnology],
  context: "A scenario runs the described engine on the example and reads what it wrote and printed; it must give the same result every day and leave nothing behind.",
  consequences: "These realizations touch nothing but the disk they read: the logs a scenario reads come with what writes them, chosen together. The disk, the processes and the server of a machine are verified by the checks the candidate runs on one.",
  rejected: {
    "A temporary directory": "slower, and a scenario could read what was written only through the platform",
    "The system clock": "the documents of the example would change every day",
    "Commands that refuse in test": "the advance, the release, the manifest, the shipment and trame dev would be verified nowhere",
  },
})

/**
 * A run is kept while what it reads is as it was
 * The runs of a project (its scenarios played) are told apart by the code they wire and the files the project reads;
 * on a machine they are kept on disk, in the scenarios in the process.
 */
export const RunsByWhatTheyRead = binding({
  owner: "trame",
  chooses: [ProjectRuns],
  environments: [Local, Test],
  follows: [Strategy],
  serves: [ReplaceableTechnology],
  context: "A build of Trame played its scenarios 2,030 times: Poselia's eleven times, the example's thirty-six, for a hundred seconds of the hundred and forty; a shipment compiles Trame's graph a dozen times with the same code.",
  consequences: "A scenario is played again only when the code it wires or a file its project reads has changed: a body or the declaration of a node changed plays again the scenarios that wire it, any other file (a kind, a helper in a module, a file of another project) all of them.",
  rejected: { "Playing every scenario at every compilation": "the same code on the same files gives the same result; a shipment took thirty-six minutes" },
})

/**
 * On a machine, runs are kept on disk
 */
export const RunsKeptOnDisk = binding({
  owner: "trame",
  chooses: [RunsOnDisk],
  environments: [Local],
  follows: [Adapter],
  serves: [ReplaceableTechnology],
  context: "The commands of a shipment and of an advance run as separate processes, each compiling the same graph: what one played, the next can find only on disk.",
  consequences: "Each project keeps its runs under .trame/runs, by engine; the oldest go. Deleting the directory loses nothing but time.",
  rejected: { "A server that keeps them": "one more process to start, for what files under the project do" },
})

/**
 * Readings are kept on disk, by the code that reads
 * On a machine and in the scenarios, what TypeScript and tree-sitter read of a project is kept beside it, in one place
 * for every engine, under the code that read it and the files as they were (since g170).
 */
export const ReadingsKeptOnDisk = binding({
  owner: "trame",
  chooses: [ReadingsOnDisk],
  environments: [Local, Test],
  follows: [Adapter],
  serves: [ReplaceableTechnology],
  context: "After a change to one body of the engine, a build of Trame read the example and Poselia again with TypeScript and tree-sitter: about seventy seconds of its four and a half minutes.",
  consequences: "The readings are written beside the projects the scenarios compile, under their library links, as the engine's runs are; a project a scenario makes in memory keeps nothing on disk.",
  rejected: { "In the process in the scenarios": "every build started from nothing reads again what the build before read with the same code" },
})

/**
 * In the scenarios, runs are kept in the process
 */
export const RunsKeptInTheProcess = binding({
  owner: "trame",
  chooses: [RunsInTheProcess],
  environments: [Test],
  follows: [Adapter],
  serves: [ReplaceableTechnology],
  context: "A scenario compiles its project again and again in memory: Poselia's scenarios were played eleven times in a build of Trame, the example's thirty-six.",
  consequences: "What a scenario of a scenario's project played is found again in the process while nothing it reads has changed; the disk is never written.",
  rejected: { "On disk, as on a machine": "a scenario must leave nothing behind" },
})

/**
 * esbuild bundles the page's program
 */
export const EsbuildBundles = binding({
  owner: "trame",
  chooses: [Esbuild],
  environments: [Local, Test],
  follows: [Adapter],
  serves: [ReplaceableTechnology],
  context: "The page's program is TypeScript in several modules, the graph's among them; a standalone page needs it as one script, built when the page is asked for.",
  rejected: {
    "tsc alone": "it compiles but does not bundle: the page would load its modules one by one",
    "Rollup or webpack": "plugins and configuration for what esbuild does in one call",
  },
})

/**
 * tree-sitter reads the bodies
 */
export const TreeSitterReads = binding({
  owner: "trame",
  chooses: [WebTreeSitter],
  environments: [Local, Test],
  follows: [Adapter],
  serves: [ReplaceableTechnology],
  context: "Bodies are written in several languages (TypeScript, Terraform, CSS) and read alike, by one reader and the queries of each language.",
  rejected: {
    "The TypeScript compiler's API": "it reads TypeScript only: every other language would need its own parser",
    "Regular expressions": "the old drivers; they missed what a grammar sees",
    "Native tree-sitter bindings": "a compiler at install time; WebAssembly runs wherever Node does",
  },
})

/**
 * tsx runs TypeScript
 */
export const TsxRuns = binding({
  owner: "trame",
  chooses: [TsxLoader],
  environments: [Local, Test],
  follows: [Adapter],
  serves: [ReplaceableTechnology],
  context: "The graph, its bodies and the generations are TypeScript, run as they are written.",
  consequences: "The processes the engine starts import the same runner (the decision TypeScriptRunner).",
  rejected: {
    "Compiling with tsc first": "one more step, and each generation would keep JavaScript beside its sources",
    "ts-node": "slower to start than tsx, which already runs the engine",
  },
})

/**
 * The TypeScript compiler reads the declarations
 */
export const CompilerReadsDeclarations = binding({
  owner: "trame",
  chooses: [RealTypeScript],
  environments: [Local, Test],
  follows: [Adapter],
  serves: [ReplaceableTechnology],
  context: "The static analysis needs what only types say: the type argument of a decision, the documentation comment of a declaration, the module a reference points to.",
  rejected: { "tree-sitter alone": "it sees the syntax, not the types" },
})

/**
 * Types checked by TypeScript 7
 * The errors of each project's program, as TypeScript 7 finds them in a process of its own (B3).
 */
export const TypesCheckedOutsideTheEngine = binding({
  owner: "trame",
  chooses: [CheckedByTypeScriptSeven],
  environments: [Local, Test],
  follows: [Adapter],
  serves: [ReplaceableTechnology],
})

/**
 * The engine's own files sit beside its code
 * The prelude is found from the code of the platform, wherever the engine is.
 */
export const EngineFilesBesideCode = binding({
  owner: "trame",
  chooses: [TramePrelude],
  environments: [Local, Test],
  follows: [Adapter],
  serves: [ReplaceableTechnology],
  context: "A frozen generation runs from its own directory, and reaches the shared language through links.",
  rejected: { "A path set in a configuration": "one more value to keep in step with where the generation is" },
})

/**
 * Amendments in place
 * The first strategy of where an amendment goes: written in the sources, at the end of the module that declares the node
 * it amends, as a person would write it (its title is why it was made), the import of amendments added when the module
 * lacks it. What the files of the project are, in each environment, the file ports say: the disk on a machine, memory
 * over the disk in the scenarios. It writes, so it is an implementation (the engine's functions never write).
 */
export const InPlaceSources = implementation({
  owner: "trame",
  implements: [AmendmentPlace],
  deps: {
    reading: FileReading, writing: FileWriting, encodings: NodeEncodings, syntax: TypeScriptSyntax, doc: DocBlock, exported: ExportDeclaration,
    constant: ConstDeclaration, call: Call, object: ObjectLiteral, property: Property, text: StringLiteral, list: InlineArray, imports: NamedImport,
    values: ValueTypes, texts: Texts, counts: Counts,
  },
  body: code.file("./code/platform/in-place-sources.ts"),
})

/**
 * Packages by their local path
 * A package on this machine (the generation a project pins, a library, a version it froze): reached where it is when it
 * lies inside the project, through a link under the project's directory of links otherwise.
 */
export const LocalPaths = implementation({
  owner: "trame",
  implements: [OriginSources],
  deps: { trees: FileTrees, writing: FileWriting, reading: FileReading, paths: Paths, specifiers: NodeModuleSpecifiers, sequences: Sequences, origins: PackageOrigins },
  body: code.file("./code/platform/local-paths.ts"),
})

/**
 * Where the local registry is
 * The directory, under the home of whoever runs Trame, where the versions published on this machine are kept side by
 * side: name, then version.
 */
export const LocalRegistryPlace = decision<{ directory: string }>({
  owner: "trame",
  value: { directory: ".trame/registry" },
  rejected: {
    "A directory of the repository, kept in git": "each version would be there twice, in its library's releases and in the registry",
    "npm's own cache": "npm owns it and empties it; a version published here must stay",
  },
})

/**
 * Packages from the local registry
 * A version published on this machine: reached through a link to it, published once by a release or the promotion of
 * a generation, its links followed so that it holds what it needs.
 */
export const LocalRegistry = implementation({
  owner: "trame",
  implements: [OriginSources],
  deps: { trees: FileTrees, writing: FileWriting, reading: FileReading, paths: Paths, place: LocalRegistryPlace, npm: NpmManifest, layout: Layout, origins: PackageOrigins },
  body: code.file("./code/platform/local-registry.ts"),
})

/**
 * Packages by their origin
 * Each reference says where its package comes from (by its path, from the registry): the source of that origin is
 * asked; a version is published to the registry.
 */
export const PackagesByOrigin = implementation({
  owner: "trame",
  implements: [PackageSources],
  deps: { sources: OriginSources, origins: PackageOrigins },
  body: code.file("./code/platform/packages-by-origin.ts"),
})

/**
 * Each package comes from where its reference says
 * The language, std, geometry and the projects that use them may be reached by their path (a package developed beside
 * the project) or from the registry of this machine (a version published); npm will be one more origin.
 */
export const PackagesByTheirOrigin = binding({
  owner: "trame",
  chooses: [PackagesByOrigin],
  environments: [Local, Test],
  follows: [Adapter],
  serves: [ReplaceableTechnology],
  context: "Each project names its packages by their names (E1); where a package comes from is the configuration the graph holds for each reference: a library developed beside the project is reached by its path, a version published from the registry (decided 1 November).",
  consequences: "The import map leads each name to where the strategy placed the package, through a link under .trame/; npm is one more origin, the code that uses a package untouched.",
  rejected: {
    "One origin for every package of a project": "a library developed beside the project and a version published elsewhere are both real cases",
    "A link under node_modules": "the TypeScript compiler refuses a module of TypeScript found there",
  },
})

/**
 * Each origin its source
 * The path, the local registry and npm (since g172) answer for their origins: every reference that names one of them
 * is placed by it.
 */
export const EachOriginItsSource = binding({
  owner: "trame",
  chooses: [LocalPaths, LocalRegistry, NpmRegistry],
  environments: [Local],
  follows: [Plugin],
})

/**
 * The origins of the scenarios
 * The path and the local registry, whose files the scenarios keep in memory: npm answers only on the network.
 */
export const OriginsOfTheScenarios = binding({
  owner: "trame",
  chooses: [LocalPaths, LocalRegistry],
  environments: [Test],
  follows: [Plugin],
})

/**
 * npm on this machine
 * The engine asks npm's command line itself where it runs, to install a project's packages from npm.
 */
export const NpmOnThisMachine = binding({
  owner: "trame",
  chooses: [NpmOnTheMachine],
  environments: [Local],
  follows: [Adapter],
})

/**
 * Trame's names on npm
 * The engine installs Trame's packages under the names libs/npm's catalog gives them.
 */
export const TrameNamesOnNpm = binding({
  owner: "trame",
  chooses: [NamesOfTrame],
  environments: [Local],
  follows: [Strategy],
})

/**
 * The sources of the origins are chosen
 * Where a package comes from is a strategy per origin, chosen with the others: never named by what dispatches to it.
 */
export const OriginsChosen = adr({
  owner: "trame",
  context: "The packages by their origin held their two strategies by name (the path, the registry) and dispatched to them: a choice made in a body, which no binding saw and no other origin could join without changing that body.",
  consequences: "Each strategy answers for its origin (a word of std's PackageOrigins) as an add-on of the extension point OriginSources; a choice takes them all (EachOriginItsSource, pattern Plugin), and PackagesByOrigin asks the one whose origin a reference names. npm will be one more add-on, chosen the same way (since g155).",
  rejected: {
    "Strategies named by the dispatch": "the dispatch chose them where no choice of the graph sees it",
    "One port per origin": "every user of the packages would have to know the origins",
  },
  serves: [ReplaceableTechnology],
  appliedBy: [OriginSources, EachOriginItsSource, OriginsOfTheScenarios, PackagesByOrigin],
})

/**
 * A project reaches Trame from npm
 * The engine installs from npm the language and the libraries a project references there (since g172).
 */
export const ProjectsFromNpm = adr({
  owner: "trame",
  context: "A project outside Trame's repository has none of its paths and no registry of a machine where Trame was published: it reaches the language and the libraries from npm, where each version is published, and an engine installed from npm starts it.",
  consequences: "The engine chooses libs/npm's source of the origin npm beside the path and the local registry (EachOriginItsSource), npm's command line on the machine (NpmOnThisMachine) and Trame's names there (TrameNamesOnNpm); trame init references the language and the libraries from the origin that holds the engine, trame manifest installs them in the project's node_modules. The scenarios keep the path and the registry: npm answers only on the network.",
  rejected: {
    "A source of npm in the engine's own graph": "libs/npm offers it to every project that publishes there, and keeps it with the names it publishes under",
    "Trame's names on npm in the engine": "the libraries that publish themselves could not read them: libs/npm's catalog is read by both",
  },
  serves: [ReplaceableTechnology],
  appliedBy: [EachOriginItsSource, NpmOnThisMachine, TrameNamesOnNpm],
})

/**
 * Amendments go in the sources
 * Until the repository takes them as pull requests, an amendment is written where the graph is: in its sources.
 */
export const AmendmentsInPlace = binding({
  owner: "trame",
  chooses: [InPlaceSources],
  environments: [Local, Test],
  follows: [Adapter],
  serves: [ReplaceableTechnology],
  context: "Every value the graph holds can be amended from the page or by trame amend (A4); where the amendment then goes is a choice that will change once the repository is the place work is published.",
  consequences: "The amendment is a declaration in the module of the node it amends, read and built like any other; a pull request will be another realization of the same port.",
  rejected: { "A file of amendments apart": "the amendment would sit far from the value it changes, where nobody reading the module sees it" },
})

/**
 * V8's coverage
 * What a scenario runs, counted block by block by V8 through Node.js's inspector (precise coverage), each place of the
 * TypeScript as written found through the source map tsx gives (since g157). Since g158 V8 counts from the start of a
 * process started to measure (the engine's measure), and elsewhere only while a measure is open.
 */
export const V8Coverage = implementation({
  owner: "trame",
  implements: [CodeCoverage],
  deps: { protocol: InspectorProtocol, maps: SourceMaps, text: TextFile, counts: Counts, sequences: Sequences },
  body: code.file("./code/platform/v8-coverage.ts"),
})

/**
 * What the scenarios run is measured by V8
 * Where the engine measures a project, on the machine, and in the engine's own scenarios: V8's coverage (since g157).
 */
export const MeasuredByV8 = binding({ owner: "trame", chooses: [V8Coverage], environments: [Local, Test], follows: [Adapter] })

/**
 * What the scenarios run is measured by V8
 * Node.js's inspector counts each block of the code as it runs; a measure inside another leaves it whole.
 */
export const MeasuredByV8OnTheMachine = adr({
  owner: "trame",
  context: "The scenarios of a project run in the engine's process, on Node.js, whose inspector counts each block of the code that runs (V8's precise coverage) and whose source maps lead back to the TypeScript as written; the engine's own scenarios compile projects whose own scenarios are measured inside them, and a build of a project and the engine's scenario that compiles it must find the same.",
  consequences: "The engine measures with V8 (MeasuredByV8), on the machine and in its own scenarios. While V8 counts, no code of the process runs optimized (a build took twice as long, g157), and a function compiled before it counts has no counter for its blocks: a process counts from its start only when it is started to measure (since g158, the engine's measure, which trame coverage asks), and elsewhere a measure turns the counting on for itself and off after it. Each take of the counts, which starts them again from none for the whole process, adds what it counted to every measure open, so a measure inside another leaves the outer one whole. What V8 counts is the process's, and so is the state of its counting, shared by every copy of the realization through the prelude (processWide, since g165): the engine that measures Trame loads its generation's copy, Trame's scenario of this measure loads Trame's, and until g165 the second turned V8's counting off under the first when its measure closed, leaving every function compiled after it without a counter for its blocks. Each place is found through tsx's source map. A scenario plays V8's measure on a sample of two ways (CountedEachWay).",
  rejected: {
    "A process apart with NODE_V8_COVERAGE, converted by c8": "two packages more, every scenario played again at each measure, nothing kept with a run",
    "Counters written into the code as it is read (as Istanbul does)": "the code that runs would no longer be the code written, and every loader would have to do it",
  },
  serves: [ReplaceableTechnology],
  appliedBy: [V8Coverage, MeasuredByV8],
})
