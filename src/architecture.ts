/** Trame · Architecture */

import { LanguageEffect } from "../trame/kernel"
import { port, portKind } from "../kinds/port"
import { component, type Exposure } from "../kinds/component"
import { environment } from "../kinds/environment"
import { rule } from "../kinds/rule"
import { fieldsOf, KindName, EdgeName } from "../trame/kernel"
import { NeverReaches, WithoutEffects, WordsOf } from "#judgment/rules"
import { Effects, type Effect } from "#judgment/effects"
import type { Grammar } from "../trame/kernel"

// The contracts: what the engine asks of the platform. Types, not implementations.
// When Node already has the right type, the contract reuses it (a part of node:fs, node:path…).

/** Where a project keeps its files. */
export interface Layout {
  sources: string
  documents: string
  documentExtension: string
  output: string
  /** Under the output of an assembly, where the infrastructure of the provisioned implementations is written. */
  provision: string
  evidence: string
  /** The extension of the files of evidence. */
  evidenceExtension: string
  /** Joins the words of a node's name in the name of a file (kebab-case: trame-cli). */
  wordJoint: string
  kinds: string
  views: string
  configuration: string
  lock: string
  graph: string
  snapshot: string
  page: string
  /** Where the prelude is, in Trame's repository. */
  prelude: string
  /** Where the frozen generations of the engine are, each named by the prefix and its number. */
  generations: string
  generation: string
  /** What a generation says of itself. */
  origin: string
  /** What a generation says of its engine for the machines: the fingerprint of its program and its code. */
  engine: string
  /** The differences an advance shows, and a generation keeps when they were accepted. */
  differences: string
  /** Under the generations, where the languages they were released with are archived, each under its fingerprint. */
  languages: string
  /** The packages a project depends on, and the versions installed: a generation keeps both. */
  manifest: string
  lockfile: string
  /** Under a library, where its versions are frozen, each under its version. */
  releases: string
  /** Under a project, the links to its libraries outside its package, which its import map leads to. */
  libraryLinks: string
  /** Under the library links, where the runs kept beyond the process are written (one directory per engine). */
  runs: string
  /** Under the runs, where the readings are written, for every engine (since g170): each under the code that read it. */
  readings: string
  /** What a run kept on disk is written in. */
  runExtension: string
  /** At the root of Trame's repository, the script that runs the generation a project pins. */
  launcher: string
  /** The launcher's program, which the launcher runs and each generation is frozen with: a package's command (since g172). */
  launcherScript: string
}

/** The prelude: the part of the language that kinds, views and the engine share (the registry of nodes and kinds). */
/** An amendment to record (since g85): what it amends, where that is declared, what it changes, who, why, from when. */
export interface AmendmentToRecord {
  /** The file the node it amends is declared in. */
  file: string
  /** The name the node it amends is declared under, and the name the amendment takes. */
  target: string
  name: string
  /** What it changes, path by path: a value as JSON writes it. */
  patch: Record<string, unknown>
  owner: string
  why: string
  from: string
  until?: string
  /** The module that declares amendments, as that file imports it. */
  kind: string
}
export interface AmendmentPlace {
  /** Records the amendment where the strategy puts it; gives the file it went to. */
  record(a: AmendmentToRecord): { file: string }
}
export interface Prelude {
  internal: typeof import("#trame/internal")
  /** The path of the module, so that a frozen program imports it. */
  path: string
  /** The directory of the language the engine speaks: its prelude, its kinds and its views (since g87). */
  root: string
  /** The directory of the engine that runs: a generation's, or the repository's for the candidate (since g88). */
  engine: string
}
export type FileReading = Pick<typeof import("node:fs"), "readFileSync" | "existsSync" | "readdirSync" | "statSync" | "watch" | "realpathSync">
export type FileWriting = Pick<typeof import("node:fs"), "writeFileSync" | "mkdirSync">
export type Paths = Pick<typeof import("node:path"), "join" | "resolve" | "relative" | "dirname" | "basename" | "sep">
export interface ModuleLoader {
  /** Runs a TypeScript module and returns what it exports. */
  import(file: string): Promise<Record<string, unknown>>
  /**
   * Leads the names of the libraries a project imports (#std/algebra) to their sources, for the files of the project and
   * of its libraries (since g92): a library published once reaches the libraries of whoever imports it, as a peer.
   */
  lead(libraries: Readonly<Record<string, string>>, within: readonly string[]): void
  /**
   * Runs `work`, then leads the names as they were led before it (since g177): what is led for a project read inside
   * stays inside. What the last project read leads is the process's own state, which nothing else gives back.
   */
  apart<T>(work: () => Promise<T>): Promise<T>
  /**
   * Where a name leads for the files of a directory, as the engine leads it (the language, the libraries of the project
   * read last), or nothing when it leads as Node.js would: a bundler asks it too (since g95).
   */
  resolve(specifier: string, from: string): string | undefined
}
export type TypeScriptCompiler = typeof import("typescript")
/** The compiler's options as a tsconfig.json writes them (B3, since g162), with where each name leads. */
export interface CompilerOptions {
  readonly target: string
  readonly module: string
  readonly moduleResolution: string
  readonly strict: boolean
  readonly noEmit: boolean
  readonly skipLibCheck: boolean
  readonly types: readonly string[]
  readonly typeRoots?: readonly string[]
  readonly paths?: Readonly<Record<string, readonly string[]>>
}
/** A program to check: the files of a project, from its root, and the options it is read with. */
export interface TypeCheckAsked {
  readonly root: string
  readonly files: readonly string[]
  readonly options: CompilerOptions
}
/** An error of the compiler: what it says first, the file it is in and its line, from one, when it has a place. */
export interface TypeError {
  readonly message: string
  readonly file?: string
  readonly line?: number
}
export interface TypeCheck {
  /** The errors of the program these files make, read with these options. */
  errors(asked: TypeCheckAsked): readonly TypeError[]
}
export type Hashing = Pick<typeof import("node:crypto"), "createHash">
export interface KeptResults {
  /** What was kept under this key, if anything. */
  get(key: string): unknown
  /** Keeps a result under its key, in place of what was there. */
  set(key: string, value: unknown): void
}
export interface PackageInstalls {
  /**
   * Installs the packages a project's manifest names, in its directory, and writes what it installed into its lockfile
   * (since g100): the exit status of the installer.
   */
  install(root: string): Promise<number>
  /**
   * Installs the packages a directory's lockfile names, as it names them, writing neither its manifest nor its lockfile
   * (since g174): what a repository just cloned lacks. The exit status of the installer.
   */
  restore(root: string): Promise<number>
}
export interface Programs {
  /** Runs a TypeScript program (another engine) in a directory: its standard output comes back, its errors go to the terminal. */
  run(program: string, args: readonly string[], cwd: string, env: Readonly<Record<string, string>>): Promise<{ status: number; output: string }>
}
export interface FileTrees {
  /** A new empty directory, for what is kept only while a command runs. */
  temporary(): string
  /** Copies a file or a directory and everything under it. */
  copy(from: string, to: string): void
  /** A symbolic link at path, to target. */
  link(target: string, path: string): void
  /** Removes a file or a directory and everything under it. */
  remove(path: string): void
  /** The files under a directory, as paths relative to it, in the order of their code points. */
  files(dir: string): string[]
  /** The differences between two files or two trees, named relative to dir, in the unified format; nothing if they are the same. */
  differences(dir: string, a: string, b: string): Promise<string>
}
export interface Process {
  cwd(): string
  /** The program this process runs: the engine's own, where it is. */
  program(): string
  env: Record<string, string | undefined>
  /** Relaunches this program (the engine itself) with other arguments, in another directory. */
  relaunch(args: string[], cwd: string): import("node:child_process").ChildProcess
  /**
   * Starts the engine the project pins now, through the launcher that started this one (since g118): once an upgrade
   * moved the pin, the new engine reads the graph, its packages installed first. This same program when no launcher
   * started it.
   */
  restart(args: string[], cwd: string): import("node:child_process").ChildProcess
  /** Runs a TypeScript program; its outputs are those of the terminal. */
  runTs(file: string, args: string[]): import("node:child_process").ChildProcess
  /**
   * Runs a command of a program in this process (E3, since g119): the program, imported once, offers its commands to
   * the engine; the first argument names the command, which receives the others, the engine running with its API while
   * it does (since g124). What it answers in lines of text is written out; the status it answers comes back.
   */
  runHere(program: string, args: readonly string[], api: import("../trame/kernel").EngineApi): Promise<number>
  onSignal(signal: "SIGINT" | "SIGTERM", f: () => void): void
}
export interface Terminal {
  args: string[]
  /** A line on the standard output. */
  write(line: string): void
  /** Text as it is on the standard output. */
  writeRaw(text: string): void
  /** A line on the standard error. */
  error(line: string): void
  exit(code: number): never
}
export interface Clock {
  now(): Date
  /** Today's date, or the one TRAME_TODAY sets. */
  today(): string
}
export type Bundler = Pick<typeof import("esbuild"), "build">
/** A vulnerability the registry knows in a package installed: how many advisories, the worst severity, the first one's title. */
export interface AuditFinding {
  name: string
  count: number
  severity: string
  title: string
  url?: string
}
/** A package installed that is not the latest version. */
export interface OutdatedFinding {
  name: string
  current: string
  latest: string
}
export interface PackageReports {
  /** What the registry knows of the vulnerabilities of the packages a project installs. */
  audit(root: string): Promise<AuditFinding[]>
  /** The packages a project installs that are not at their latest version. */
  outdated(root: string): Promise<OutdatedFinding[]>
}
/** A place in a text, as tree-sitter gives it: a row and a column counted from its first, and an offset. */
export interface SyntaxPoint {
  row: number
  column: number
  offset: number
}
/**
 * A node that a query caught, as a record: the capture's name, the node's type in the grammar, its text, its place, and
 * the match it belongs to (the captures of one match of one pattern share it: a call and its arguments, a key and its value).
 */
export interface SyntaxCapture {
  name: string
  type: string
  text: string
  start: SyntaxPoint
  end: SyntaxPoint
  match: number
}
/** What the queries caught in a text, and the places where the text does not follow the grammar. */
export interface SyntaxReading {
  captures: SyntaxCapture[]
  errors: SyntaxPoint[]
}
export interface SyntaxTrees {
  /** Loads a grammar, once for the process. */
  load(grammar: Grammar): Promise<void>
  /** Parses the text with a loaded grammar and runs the queries: what each match caught, as records. No tree leaves. */
  read(grammar: Grammar, text: string, queries: readonly string[]): SyntaxReading
  /** The predicates of a query that tree-sitter does not evaluate (it keeps them aside: they filter nothing), as it parsed them. */
  aside(grammar: Grammar, query: string): string[]
  /** The names a query captures, as tree-sitter parsed it (since g144): what a language's queries can give. */
  captures(grammar: Grammar, query: string): string[]
}

/** The effects of a port, checked by TypeScript against the vocabulary. */
const effects = (...e: Effect[]): Effect[] => e

/**
 * Prelude
 * The registry of nodes and kinds, and the tooling of frozen programs: what the language shares with the engine.
 */
export const Prelude = port<Prelude>({ owner: "trame", declaredEffects: effects("read") })

/**
 * Where an amendment goes
 * An amendment written by trame amend or from the page is recorded where the project keeps its amendments: a concept,
 * with its strategies. The first writes it in place, in the sources, beside the node it amends; a pull request will be
 * another.
 */
export const AmendmentPlace = port<AmendmentPlace>({ owner: "trame", declaredEffects: { record: effects("read", "write") } })

/**
 * File reading
 */
export const FileReading = port<FileReading>({ owner: "trame", declaredEffects: effects("read") })

/**
 * File writing
 */
export const FileWriting = port<FileWriting>({ owner: "trame", declaredEffects: effects("write") })

/**
 * Paths
 * Computations on file paths, without touching the files.
 */
export const Paths = port<Paths>({ owner: "trame", declaredEffects: effects() })

/**
 * Module loader
 * Runs a module of the graph, of a kind or of a view, and reads what it exports.
 */
export const ModuleLoader = port<ModuleLoader>({
  owner: "trame",
  declaredEffects: { import: effects("read", "execution"), lead: effects("read"), apart: effects("read"), resolve: effects() },
})

/**
 * Syntax trees
 * Parses a text with a tree-sitter grammar, and gives back what queries catch in it, as records. The only place that
 * touches tree-sitter: no node of a tree crosses it.
 */
export const SyntaxTrees = port<SyntaxTrees>({ owner: "trame", declaredEffects: effects("read", "execution") })

/**
 * TypeScript compiler
 * Reads the code of the graph and checks it.
 */
export const TypeScriptCompiler = port<TypeScriptCompiler>({ owner: "trame", declaredEffects: effects("read") })

/**
 * Type checking
 * The errors of a project's program, as a compiler of TypeScript finds them (B3, since g162): a strategy the engine's
 * graph chooses, TypeScript 6 in the engine's process or TypeScript 7 in a process of its own. Reading the declarations
 * stays with the TypeScript compiler, in the engine's process.
 */
export const TypeChecking = port<TypeCheck>({ owner: "trame", declaredEffects: effects("read", "process") })

/**
 * Hashing
 */
export const Hashing = port<Hashing>({ owner: "trame", declaredEffects: effects() })

/** What runs kept for a project give: what was kept under a key, and a way to keep it. */
export interface RunsOfAProject {
  get(key: string): unknown
  set(key: string, value: unknown): void
}
export interface KeptRuns {
  /**
   * The runs kept for a project, its root and the directories it reads given, and what is left out of them (files or
   * directories: those the code of its nodes covers, whose fingerprints already tell their runs apart, and what the
   * project writes itself), and what is read in place of some of them (of a module, what it holds besides its nodes).
   * Opened again once files have changed, it gives back only what was kept for them as they are.
   */
  open(root: string, read: readonly string[], left: ReadonlySet<string>, instead?: ReadonlyMap<string, string>): RunsOfAProject
}
/** A place in a file of code (since g156): the file, its line and its column from zero. */
export interface CodePlace {
  file: string
  line: number
  column: number
}
/** What a piece of work gave, and how many times the code at each place asked ran while it did, in their order. */
export interface Measured<T> {
  result: T
  /** None where nothing measures the code. */
  counts?: readonly number[]
}
export interface CodeCoverage {
  /**
   * Runs the work, alone, measuring the code it runs: how many times the code at each place ran (since g156). Outside a
   * process that measures from its start, only code first run during the work is counted (since g158).
   */
  measured<T>(work: () => Promise<T>, places: readonly CodePlace[]): Promise<Measured<T>>
  /**
   * Counts while the work runs (since g158): the code first compiled meanwhile is counted, which a measure inside it
   * gives; nothing runs as fast. The engine's measure reads a project inside it, in a process of its own.
   */
  throughout<T>(work: () => Promise<T>): Promise<T>
}
export interface RunStore {
  /** The runs kept for a project, by the key that already tells them apart (what each ran, the files as they were). */
  at(root: string): RunsOfAProject
}

/**
 * Results kept
 * What a computation found, kept under its key while the process runs. Asked again, the computation finds it there and
 * checks that what it read is as it was before giving it: the reading of a program by the compiler of TypeScript, the
 * parsing of a file by tree-sitter. The scenarios load the same projects again and again; each is read once.
 */
export const KeptResults = port<KeptResults>({ owner: "trame", declaredEffects: effects() })

/**
 * Runs kept
 * What a run found (a scenario played), kept under the fingerprint of what it ran: given back while the code it runs is
 * as it was and, beyond the process, while the engine and the files the project reads are as they were. A build played
 * Poselia's scenarios eleven times and the example's thirty-six; a shipment compiles Trame's graph a dozen times with
 * the same code.
 */
export const KeptRuns = port<KeptRuns>({ owner: "trame", declaredEffects: effects("read", "keeps") })

/**
 * What the code ran
 * A piece of work (a scenario played) run alone and measured: how many times the code at each place asked ran, which
 * says the ways each branch took (since g156). Measuring is a strategy: V8's coverage of the process, or nothing. A
 * process measures from its start when it is started to (since g158: the engine's measure, which trame coverage asks).
 */
export const CodeCoverage = port<CodeCoverage>({ owner: "trame", declaredEffects: { measured: effects("execution", "asynchronous"), throughout: effects("execution", "asynchronous") } })

/**
 * Where runs are kept
 * The runs of a project under their keys: in the process (the scenarios of the scenarios, the engine in memory), or on
 * disk beyond it, where the next build, the assembly after it and the generation that rebuilds the same graph find them.
 */
export const RunStore = port<RunStore>({ owner: "trame", declaredEffects: effects("read", "keeps") })

/**
 * Where readings are kept
 * What a reader found of a project (the reading of its program by TypeScript, of a body by tree-sitter), under a key that
 * names the code that read and the files as they were (since g170): whatever process, build or engine reads with the
 * same code finds it, the scenarios too.
 */
export const ReadingStore = port<RunStore>({ owner: "trame", declaredEffects: effects("read", "keeps") })

/**
 * Process
 * The current directory, the environment, and starting other processes.
 */
export const Process = port<Process>({
  owner: "trame",
  declaredEffects: {
    cwd: effects("read"), program: effects("read", "terminal"), env: effects("read"),
    relaunch: effects("process", "read", "terminal"), restart: effects("process", "read", "terminal"), runTs: effects("process", "read"),
    runHere: effects("execution", "read", "terminal"), onSignal: effects("process"),
  },
})

/**
 * Terminal
 * The arguments, the outputs, the exit code.
 */
export const Terminal = port<Terminal>({
  owner: "trame",
  declaredEffects: { args: effects("terminal"), write: effects("terminal"), writeRaw: effects("terminal"), error: effects("terminal"), exit: effects("process") },
})

/**
 * Clock
 */
export const Clock = port<Clock>({ owner: "trame", declaredEffects: effects("time", "read") })

/**
 * Bundler
 * Gathers the page's program and what it imports into a single module for the browser.
 */
export const Bundler = port<Bundler>({ owner: "trame", declaredEffects: effects("read") })

/**
 * Reports on packages
 * What the registry says of the packages a project installs: their known vulnerabilities, their latest versions.
 */
export const PackageReports = port<PackageReports>({ owner: "trame", declaredEffects: effects("process", "network") })

/**
 * Packages installed
 * Installs the packages a project's manifest names and keeps its lockfile with them, so that what a runner installs
 * from the lockfile is what the manifest says (since g100). A choice of installer: npm first.
 */
export const PackageInstalls = port<PackageInstalls>({ owner: "trame", declaredEffects: effects("process", "network", "write") })

export interface ProjectsRead {
  /** The directories of the projects a project reads besides its libraries, from the repository it lies in: none when it reads none. */
  of(repository: string, root: string): readonly string[]
}

/**
 * What a project reads besides its libraries
 * The other projects whose files a project's build reads (its scenarios compile them), by their directories: their
 * packages are installed with the project's, on a machine and on a runner (since g175).
 */
export const ProjectsRead = port<ProjectsRead>({ owner: "trame", declaredEffects: effects() })

/**
 * Programs
 * Runs another engine (a frozen generation, a candidate) and reads what it prints.
 */
export const Programs = port<Programs>({ owner: "trame", declaredEffects: effects("process", "execution", "read") })

/**
 * File trees
 * Copies, links, removes and compares files and directories: what an advance does with documents and generations.
 */
export const FileTrees = port<FileTrees>({
  owner: "trame",
  declaredEffects: {
    temporary: effects("write"), copy: effects("read", "write"), link: effects("write"), remove: effects("write"),
    files: effects("read"), differences: effects("read", "process"),
  },
})

/**
 * Command line
 * Exposes Trame's commands: reads the arguments, calls the command, exits with its code.
 */
export const CommandLine = port<Exposure>({ owner: "trame", declaredEffects: effects("terminal") })

// Where Trame runs ----------------------------------------------------------------------------

/**
 * Local
 * The machine where `trame` is started: real files, real terminal, real clock.
 */
export const Local = environment({ owner: "trame" })

/**
 * A session of Claude Code
 * A machine in Anthropic's cloud where Claude works on Trame's repository: real files and terminal, like Local, but GitHub
 * is reached through a proxy that refuses its GraphQL and offers routes of its own (E3).
 */
export const Session = environment({ owner: "trame" })

/**
 * Test
 * The scenarios: the engine reads the real files of the example (or of the project a scenario enters), but what it
 * writes is kept in memory over them, what it prints too, and the programs it starts answer what the scenario says.
 * The build evaluates here what needs no environment of its own (the examples of syntax elements and languages):
 * in memory, as scenarios are.
 */
export const Test = environment({ owner: "trame", evaluates: true })


/**
 * Browser
 * The browser that opens a page Trame wrote: exported to a file, published, or served by trame dev.
 */
export const Browser = environment({ owner: "trame" })

/**
 * Trame on the command line
 * The `trame` program: build, views, laws, snapshot, publication, export, dev, assembly.
 */
export const TrameCli = component({
  owner: "trame",
  language: "typescript",
  environments: [Local, Test],
  deps: { exposure: CommandLine },
})

/**
 * Rendering does not read the graph
 * A renderer receives only the intermediate format: no function of the module rendering reaches the prelude, even from
 * afar through what it depends on.
 */
export const RenderingWithoutGraph = rule({
  owner: "trame",
  applies: NeverReaches,
  params: { nodes: { kinds: [KindName.function], modules: ["documents/rendering"] }, through: [EdgeName.deps], to: { nodes: [Prelude] } },
})

/**
 * Only commands write
 * The engine computes what to write; only a command writes it to disk: no function of the engine has the effect of
 * writing, its own or through what it depends on.
 */
export const OnlyCommandsWrite = rule({
  owner: "trame",
  applies: WithoutEffects,
  params: { nodes: { kinds: [KindName.function] }, effects: effects("write"), dependency: EdgeName.deps },
})

// Ports that exist only in test: what the scenarios observe.

export interface WriteLog {
  /** What was written, by absolute path. */
  written(): Map<string, string>
}
export interface TerminalLog {
  lines(): string[]
  /** The arguments the next command line reads, as a person would type them. */
  type(args: readonly string[]): void
}
export interface ProcessLog {
  /** Where the next commands run: another project of the repository, relative to its root. */
  enter(dir: string): void
  /** What the next program started (the engine relaunched, a program run) prints, and the status it exits with. */
  answer(output: string, status: number): void
  /** The programs started so far: what, with which arguments, in which directory. */
  started(): { program: string; args: readonly string[]; cwd: string }[]
}
/**
 * Write log
 * What the engine wrote, when writing is simulated.
 */
export const WriteLog = port<WriteLog>({ owner: "trame", declaredEffects: effects() })

/**
 * Terminal log
 * What the engine printed, when the terminal is simulated.
 */
export const TerminalLog = port<TerminalLog>({ owner: "trame", declaredEffects: effects() })

/**
 * Process log
 * In a scenario: where the next commands run, what the programs started answer, and which were started.
 */
export const ProcessLog = port<ProcessLog>({ owner: "trame", declaredEffects: effects() })

/**
 * Effects come from the vocabulary
 * A port that declares an effect outside the "Effects" vocabulary, or the effects the language itself reads
 * (LanguageEffect: what is asynchronous), is refused: the rules that read effects would miss it. Every port of the
 * graph is judged, a library's too: its effects reach the components that bind it.
 */
export const KnownEffects = rule({
  owner: "trame",
  applies: WordsOf,
  params: { nodes: { kinds: [KindName.port], libraries: true }, field: fieldsOf(portKind).declaredEffects, vocabulary: Effects, also: Object.values(LanguageEffect) },
})
