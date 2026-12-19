# Snapshot

*The exact state expected on 19 December 2026, without history: the values in force, without the amendments that produced them.*

## Trame · Architecture

### Trame on the command line

Component · `TrameCli`

- Owner: trame
- Language: typescript
- Startup: { exposure: architecture.CommandLine }
- Deployed in: Local, Test
- Depends on: Command line

### Where an amendment goes

Port · `AmendmentPlace`

- Owner: trame
- Declared effects: { record: read, write }

### Bundler

Port · `Bundler`

- Owner: trame
- Declared effects: read

### Clock

Port · `Clock`

- Owner: trame
- Declared effects: time, read

### What the code ran

Port · `CodeCoverage`

- Owner: trame
- Declared effects: { measured: execution, asynchronous, throughout: execution, asynchronous }

### Command line

Port · `CommandLine`

- Owner: trame
- Declared effects: terminal

### File reading

Port · `FileReading`

- Owner: trame
- Declared effects: read

### File trees

Port · `FileTrees`

- Owner: trame
- Declared effects: { temporary: write, copy: read, write, link: write, remove: write, files: read, differences: read, process }

### File writing

Port · `FileWriting`

- Owner: trame
- Declared effects: write

### Hashing

Port · `Hashing`

- Owner: trame
- Declared effects: 

### Results kept

Port · `KeptResults`

- Owner: trame
- Declared effects: 

### Runs kept

Port · `KeptRuns`

- Owner: trame
- Declared effects: read, keeps

### Module loader

Port · `ModuleLoader`

- Owner: trame
- Declared effects: { import: read, execution, lead: read, apart: read, resolve:  }

### Packages installed

Port · `PackageInstalls`

- Owner: trame
- Declared effects: process, network, write

### Reports on packages

Port · `PackageReports`

- Owner: trame
- Declared effects: process, network

### Paths

Port · `Paths`

- Owner: trame
- Declared effects: 

### Prelude

Port · `Prelude`

- Owner: trame
- Declared effects: read

### Process

Port · `Process`

- Owner: trame
- Declared effects: { cwd: read, program: read, terminal, env: read, relaunch: process, read, terminal, restart: process, read, terminal, runTs: process, read, runHere: execution, read, terminal, onSignal: process }

### Process log

Port · `ProcessLog`

- Owner: trame
- Declared effects: 

### Programs

Port · `Programs`

- Owner: trame
- Declared effects: process, execution, read

### What a project reads besides its libraries

Port · `ProjectsRead`

- Owner: trame
- Declared effects: 

### Where readings are kept

Port · `ReadingStore`

- Owner: trame
- Declared effects: read, keeps
- Depends on: Where runs are kept

### Where runs are kept

Port · `RunStore`

- Owner: trame
- Declared effects: read, keeps

### Syntax trees

Port · `SyntaxTrees`

- Owner: trame
- Declared effects: read, execution

### Terminal

Port · `Terminal`

- Owner: trame
- Declared effects: { args: terminal, write: terminal, writeRaw: terminal, error: terminal, exit: process }

### Terminal log

Port · `TerminalLog`

- Owner: trame
- Declared effects: 

### Type checking

Port · `TypeChecking`

- Owner: trame
- Declared effects: read, process

### TypeScript compiler

Port · `TypeScriptCompiler`

- Owner: trame
- Declared effects: read

### Write log

Port · `WriteLog`

- Owner: trame
- Declared effects: 

### Effects come from the vocabulary

Architecture rule · `KnownEffects` · **held**

- Owner: trame

### Only commands write

Architecture rule · `OnlyCommandsWrite` · **held**

- Owner: trame

### Rendering does not read the graph

Architecture rule · `RenderingWithoutGraph` · **held**

- Owner: trame
- Depends on: Prelude

### Browser

Environment · `Browser`

- Owner: trame

### Local

Environment · `Local`

- Owner: trame

### A session of Claude Code

Environment · `Session`

- Owner: trame

### Test

Environment · `Test`

- Owner: trame
- The build evaluates here: true

## Trame · Branches

### The branches of code

Decision · `BranchesOfCode`

- Decided by: trame
- Value: { kinds: entry, function, implementation, requirement, syntax }
- Rejected: Every body, a scenario's branches are what verifies the code, a catalog's choose words: neither is a way of doing of the product; Code without the syntax elements, a writer is given the settings of the artefacts it writes, a decision: a word of it compared there was a way of doing nobody saw (until g167)

### Which branches are refused

Decision · `BranchesRefused`

- Decided by: trame
- Value: { classes: word, severity: error }
- Rejected: Every branch on a decided value, a flag or a threshold people decide is a value, not a way of doing; A warning, a strategy hidden in a body would stay where no choice sees it

### Which branches the scenarios run both ways

Decision · `BranchesTested`

- Decided by: trame
- Value: { classes: rule, business, decided, severity: warning }
- Rejected: The rules and the data only, a flag people decide switches code too: the way it is not set to is code nobody ran; A rule run one way, an error, a product would stop while its scenarios catch up, where a warning says what is left; Every branch, an answer of the world (a failure caught) and the body's own workings are not what a scenario chooses

### The limit of the sample of two ways

Decision · `TwoWaysLimit`

- Decided by: trame
- Value: 10

### Where the sample's branch is

Decision · `TwoWaysPlaces`

- Decided by: trame
- Value: { file: src/code/samples/two-ways.ts, reached: { line: 7, column: 58 }, ways: { line: 7, column: 70 }, { line: 7, column: 78 }, below: 3, above: 30, expected: 2, 1, 1 }

### What a dependency brings a branch

Decision · `WhatADependencyGives`

- Decided by: trame
- Value: { kinds: { decision: decided, dataset: decided, port: answer, implementation: answer, function: computed, requirement: computed }, settings: decided, otherwise: constant }
- Rejected: The names of the parameters, a name says nothing of what the graph passes under it; Every port's answer decided, a port that reads or writes answers what the world holds, not what people decided

### The scenarios run each branch both ways

Architecture decision · `BranchesRunBothWays` · **held**

- Decided by: trame
- Context: Classing a branch says what decides it, not whether anything ran it: a rule of the product whose scenarios take one way only holds a way nobody ever ran, and a code node's status (its scenarios hold) does not show it.
- Consequences: Every branch records where the code reaches it and where each of its ways starts. A scenario is played inside a measure of the code (CodeCoverage), alone, and what it counted is kept with its run, played again only when what it wires changes. The counts of every scenario are added; a branch of a class BranchesTested names, in code a scenario verifies, that a way of which no scenario ran is a warning (branch-untested), with the way left. The view switches and the cards say what ran. Measuring is a strategy (ADR MeasuredByV8OnTheMachine), made on demand and kept as evidence since g158 (ADR MeasureAsEvidence).
- Rejected: Coverage of a whole build, in a process apart (NODE_V8_COVERAGE, c8), two packages more, every scenario played again at each measure, nothing kept with a run; Count by line, a line holds both ways of a conditional expression, and a logical operator's short way
- Serves: Every choice is a strategy of its domain
- Applied by: Which branches the scenarios run both ways, How a branch is classed

### Every branch is classed by what decides it

Architecture decision · `EveryBranchClassed` · **held**

- Decided by: trame
- Context: A way of doing chosen inside a body (a switch on the word of a decision) is a strategy no binding sees; and most of a body's branches, on the product's data, are what its scenarios must run both ways. Whether a branch hides a choice or needs a scenario depends on what decides it, which the graph knows and the syntax alone does not.
- Consequences: Every body owes the check of branches: TypeScript's analysis reads each if, conditional expression, switch, logical operator and catch of a body, and what its condition reads of the body's parameters; the engine classes each branch of the product's code (BranchesOfCode) by what the graph passes under each parameter (WhatADependencyGives). A word of a decision compared is refused (strategy-hidden, BranchesRefused); the rest is catalogued by the view switches, and on each decision's card where it decides a branch. A later generation measures which branches the scenarios run both ways.
- Rejected: Detect only a switch on a word, the other branches would stay unseen, and nothing would say which ones the scenarios run; Class by the syntax alone, a parameter's name says nothing of what the graph passes under it: a decision, a port, a constant; Refuse every branch on a decided value, a flag or a threshold is a value people decide; refusing it would turn every setting into a strategy
- Serves: Every choice is a strategy of its domain
- Applied by: The branches of code, What a dependency brings a branch, Which branches are refused, How a branch is classed

### How a branch is classed

Function · `BranchClassing` · **held**

- Owner: trame
- Parameters: { gives: branches.WhatADependencyGives, refused: branches.BranchesRefused, tested: branches.BranchesTested, counts: std/algebra.Counts }
- Serves: Every choice is a strategy of its domain
- Depends on: What a dependency brings a branch, Which branches are refused, Which branches the scenarios run both ways

### A sample of two ways

Function · `TwoWays` · **held**

- Owner: trame
- Parameters: { limit: branches.TwoWaysLimit }
- Serves: A specification that runs
- Depends on: The limit of the sample of two ways

## Trame · The page in a browser

### Trame's page, assembled

Architecture decision · `OurPageAssembled` · **held**

- Decided by: trame
- Context: The page's program is libs/documents' component, which names no environment: a project assembles it where it chooses the browser's realizations.
- Consequences: Trame's environment Browser chooses the library's realizations; the page's program is assembled there with the engine, and bundled for every page the engine writes.
- Rejected: Realizations of Trame's own, the browser's are what every project's page needs, written once
- Serves: A specification that runs
- Applied by: The browser runs the page

### The browser runs the page

Technical choice · `TheBrowserRunsThePage` · **held**

- Decided by: trame
- Context: The page's script took what it needed from the browser itself, here and there: the graph could not say what the page asks of the browser, nor try it elsewhere.
- In: Browser
- Serves: A technology is changed in one node

## Trame · Scenarios of the commands

### What an adoption is checked with

Decision · `AdoptionSamples`

- Decided by: trame
- Value: { decision: taken.TakenFromTheLibraries, owner: karim, stranger: lea }

### What the engines an advance starts answer in a scenario

Decision · `AdvanceSamples`

- Decided by: trame
- Value: { output: an engine run by a scenario, runs: 40, what: A generation frozen in memory, by a scenario, shown: 3, live: { machine: libs/machine, team: libs/team }, beforeTheLaws: 8, reference: built by the generation in place, candidate: built by the candidate, second: built again by the candidate, law: a law broken in a scenario }

### What an amendment is checked with

Decision · `AmendmentSamples`

- Decided by: trame
- Value: { refused: { node: LateFee, path: value, value: 0.4 }, recorded: { node: FreeCancellationPeriod, path: value.fast, value: 360, name: FreeCancellationPeriodAmendment, module: src/cancellation.ts }, code: { node: Refund, path: body, value: 0 }, why: A scenario amends the example, by: lea }

### What the example is assembled for

Decision · `AssemblySamples`

- Decided by: trame
- Value: { component: ReservationsApi, machine: Local, provisioned: Production, program: .ts, launcher: .node.ts, provision: .tf, switches: 2026-11-01, 2027-01-01, dated: cancelReservation }

### Bodies the reader is given

Decision · `BodySamples`

- Decided by: trame
- Value: { literal: { code: export default (o: O) => ({ owner: "trame", at: o.list[2] }), literals: "trame", 2, roles: property value, index }, hidden: { code: import { limit } from "./limits"
export default () => limit, module: ./limits }, global: { code: export default (url: string) => fetch(url), name: fetch }, silent: const body = () => undefined, broken: export default ( => }

### What a project publishes, in a scenario

Decision · `ChosenSamples`

- Decided by: trame
- Value: { goal: product.NotesKept, decision: product.KeptFor, actor: product.Tester, removed: { decision: product.Keeping, gone: archive, kept: days } }

### Who a measure is recorded for

Decision · `MeasureSamples`

- Decided by: trame
- Value: { by: karim, undeclared: mallory }

### Who a program is given, in the scenarios

Decision · `PersonSamples`

- Decided by: trame
- Value: { program: make-site, declares: by, for, agent: a-runner, person: someone }

### What the scenarios ask of those projects

Decision · `ProjectSamples`

- Decided by: trame
- Value: { release: { version: 99.0.0, what: A version released in memory, by a scenario, by: claude }, imported: { library: std, specifier: #std/*, module: src/algebra.ts }, delivery: StagedPage, shipments: { runners: RunnersWritten, preview: Preview, publicVersion: PublicVersion }, carried: Note, kept: { decided: { fields: { heading: { type: text }, written: { type: date }, tags: { type: list, of: { type: text } }, mood: { type: text } }, key: heading }, undecided: { fields: { title: { type: text }, written: { type: text }, tags: { type: list, of: { type: text } } }, key: title }, changed: written, subject: Somewhere, by: tester }, handCheck: { check: OnAPhone, tester: ghalaax, stranger: someone-else }, delegated: { check: OnALaptop, agent: lea, person: karim, within: 2026-12-01, after: 2027-01-05 }, command: { name: prepare-storage, argument: --dry-run, environment: Local, component: The service's SDLC }, libraryCommand: { name: pull-request, argument: A change, component: The library's commands }, started: { title: Started in memory, owner: ghalaax }, registry: { home: ., generation: g93 } }

### Declarations rewritten

Decision · `RewritingSamples`

- Decided by: trame
- Value: { name: Heading, declared: export const Heading = syntax({
  examples: [{ input: ["a"], output: "# a" }, { input: ["b"], output: [
    "x",
    "y",
  ].join("\n") }],
}), text: ## a, asText: export const Heading = syntax({
  examples: [{ input: ["a"], output: "## a" }, { input: ["b"], output: [
    "x",
    "y",
  ].join("\n") }],
}), lines: x
z
w, asLines: export const Heading = syntax({
  examples: [{ input: ["a"], output: "# a" }, { input: ["b"], output: [
    "x",
    "z",
    "w",
  ].join("\n") }],
}) }

### What a program run in a scenario answers

Decision · `RunSamples`

- Decided by: trame
- Value: { output: listening, status: 3 }

### The projects of the repository the scenarios enter

Decision · `ScenarioProjects`

- Decided by: trame
- Value: { library: ci, application: examples/staged, started: examples/started, carrier: examples/kept, chosen: examples/chosen }

### Terraform modules to check

Decision · `TerraformSamples`

- Decided by: trame
- Value: { module: variable "size" {
  type = object({ cpu = number, disk = optional(number, 10) })
}

variable "tags" {
  type = map(string)
}

variable "zones" {
  type = tuple([string, bool])
}

variable "later" {
  type = function(string)
}

resource "terraform_data" "a" {
  input = var.size
}

resource "cloud_thing" "b" {
  input = var.tags
}
, described: terraform_data, undescribed: cloud_thing, passed: { size: { cpu: 2 }, tags: { team: trame }, zones: north, true, later: x }, wrong: { name: size, value: { disk: 4 } }, unread: later }

### Views asked of the example

Decision · `ViewSamples`

- Decided by: trame
- Value: { project: { view: adrs, shows: Secrets stay out of the graph }, module: { view: module, module: architecture, draws: Reservations API }, unknown: nothing-named-so }

### An adoption recorded

Scenario · `AdoptionRecorded` · **held**

- Owner: trame
- Parameters: { evidence: commands.RecordEvidence, writeLog: architecture.WriteLog, currentProcess: architecture.Process, paths: architecture.Paths, layout: conventions.Layout, records: shipping.ShippingRecords, samples: command-scenarios.AdoptionSamples, line: conventions.TrameCommands, exitStatus: std/system.ExitStatus, checks: signatures/seals.SealChecks, counts: std/algebra.Counts, messages: messages.ScenarioMessages }
- Verifies: Record evidence, Evidence given
- In: Test
- Depends on: Record evidence, Write log, Process, Paths, Project layout, Where the SDLC's evidence is kept, What an adoption is checked with, Trame's commands, Messages of the scenarios

### An advance, in memory

Scenario · `AdvanceInMemory` · **held**

- Owner: trame
- Parameters: { advance: commands.Advance, processLog: architecture.ProcessLog, writeLog: architecture.WriteLog, terminalLog: architecture.TerminalLog, currentProcess: architecture.Process, paths: architecture.Paths, layout: conventions.Layout, reading: architecture.FileReading, writing: architecture.FileWriting, encodings: std/system.NodeEncodings, line: conventions.TrameCommands, exitStatus: std/system.ExitStatus, advancing: messages.AdvanceMessages, data: command-scenarios.AdvanceSamples, texts: std/algebra.Texts, counts: std/algebra.Counts, sequences: std/algebra.Sequences, values: std/algebra.ValueTypes, messages: messages.ScenarioMessages }
- Verifies: Advance, The fingerprint of an engine
- In: Test
- Depends on: Advance, Process log, Write log, Terminal log, Process, Paths, Project layout, File reading, File writing, Trame's commands, Messages of an advance, What the engines an advance starts answer in a scenario, Messages of the scenarios

### An advance that stops, or refuses its candidate

Scenario · `AdvanceStopsOrRefuses` · **held**

- Owner: trame
- Parameters: { advance: commands.Advance, processLog: architecture.ProcessLog, writeLog: architecture.WriteLog, terminalLog: architecture.TerminalLog, currentProcess: architecture.Process, paths: architecture.Paths, layout: conventions.Layout, reading: architecture.FileReading, writing: architecture.FileWriting, encodings: std/system.NodeEncodings, line: conventions.TrameCommands, exitStatus: std/system.ExitStatus, advancing: messages.AdvanceMessages, data: command-scenarios.AdvanceSamples, pin: generations.EnginePin, commands: messages.CommandMessages, file: std/text.TextFile, texts: std/algebra.Texts, counts: std/algebra.Counts, sequences: std/algebra.Sequences, messages: messages.ScenarioMessages }
- Verifies: Advance
- In: Test
- Depends on: Advance, Process log, Write log, Terminal log, Process, Paths, Project layout, File reading, File writing, Trame's commands, Messages of an advance, What the engines an advance starts answer in a scenario, The engine a project runs, Messages of the commands, Messages of the scenarios

### A body is read and checked

Scenario · `BodiesReadAndChecked` · **held**

- Owner: trame
- Parameters: { reader: syntax.SyntaxReader, checks: syntax.BodyChecks, typescript: std/languages.TypeScript, samples: command-scenarios.BodySamples, driver: messages.DriverMessages, gnu: std/text.GnuPositions, counts: std/algebra.Counts, messages: messages.ScenarioMessages }
- Verifies: Syntax reader, Checks of a body, tree-sitter in WebAssembly
- In: Test
- Depends on: Syntax reader, Checks of a body, Bodies the reader is given, Messages of the drivers, Messages of the scenarios

### The command line

Scenario · `CommandLineChooses` · **held**

- Owner: trame
- Parameters: { commandLine: architecture.CommandLine, terminalLog: architecture.TerminalLog, line: conventions.TrameCommands, exitStatus: std/system.ExitStatus, samples: command-scenarios.ViewSamples, platform: messages.PlatformMessages, kept: conventions.KeptCommands, sequences: std/algebra.Sequences, messages: messages.ScenarioMessages }
- Verifies: Command line, Terminal in memory
- In: Test
- Depends on: Command line, Terminal log, Trame's commands, Views asked of the example, Messages of the platform, The commands the engine keeps, Messages of the scenarios

### A component assembled

Scenario · `ComponentAssembled` · **held**

- Owner: trame
- Parameters: { assemble: commands.Assemble, writeLog: architecture.WriteLog, terminalLog: architecture.TerminalLog, line: conventions.TrameCommands, exitStatus: std/system.ExitStatus, layout: conventions.Layout, samples: command-scenarios.AssemblySamples, frozen: conventions.FrozenApi, commands: messages.CommandMessages, counts: std/algebra.Counts, messages: messages.ScenarioMessages }
- Verifies: Assemble a component, Assembler, Assembly, TypeScript writer, Terraform writer, Drivers, Stopped clock
- In: Test
- Depends on: Assemble a component, Write log, Terminal log, Trame's commands, Project layout, What the example is assembled for, The frozen API, Messages of the commands, Messages of the scenarios

### A component run

Scenario · `ComponentRun` · **held**

- Owner: trame
- Parameters: { run: commands.Run, processLog: architecture.ProcessLog, writeLog: architecture.WriteLog, line: conventions.TrameCommands, samples: command-scenarios.AssemblySamples, data: command-scenarios.RunSamples, messages: messages.ScenarioMessages }
- Verifies: Run a component
- In: Test
- Depends on: Run a component, Process log, Write log, Trame's commands, What the example is assembled for, What a program run in a scenario answers, Messages of the scenarios

### Declarations published

Scenario · `DeclarationsPublished` · **held**

- Owner: trame
- Parameters: { publish: commands.Publish, writeLog: architecture.WriteLog, terminalLog: architecture.TerminalLog, currentProcess: architecture.Process, paths: architecture.Paths, layout: conventions.Layout, line: conventions.TrameCommands, exitStatus: std/system.ExitStatus, commands: messages.CommandMessages, messages: messages.ScenarioMessages }
- Verifies: Publish
- In: Test
- Depends on: Publish, Write log, Terminal log, Process, Paths, Project layout, Trame's commands, Messages of the commands, Messages of the scenarios

### The doctor

Scenario · `DoctorAsks` · **held**

- Owner: trame
- Parameters: { doctor: commands.Doctor, processLog: architecture.ProcessLog, terminalLog: architecture.TerminalLog, probe: doctor.DoctorProbe, line: conventions.TrameCommands, exitStatus: std/system.ExitStatus, commands: messages.CommandMessages, file: std/text.TextFile, texts: std/algebra.Texts, counts: std/algebra.Counts, messages: messages.ScenarioMessages }
- Verifies: Ask the machine, The runs of a project, Runs kept in the process, Asking, The clock gives the day, A file written is read back, A directory copied is the same as the original, A program runs with the engine's loader, and prints what it says, A run is kept, and given back until a file it read changes, A server listens on a port the system gives, The time passes, The registry answers about the packages, The installer installs what a manifest names and writes its lockfile
- In: Test
- Depends on: Ask the machine, Process log, Terminal log, What the doctor writes, runs and waits for, Trame's commands, Messages of the commands, Messages of the scenarios

### The engine's API

Scenario · `EngineApiGiven` · **held**

- Owner: trame
- Parameters: { preparation: commands.Preparation, line: conventions.TrameCommands, layout: conventions.Layout, typescript: std/languages.TypeScript, counts: std/algebra.Counts, messages: messages.ScenarioMessages }
- Verifies: Preparation, Payload, Date bundle, Watching a project
- In: Test
- Depends on: Preparation, Trame's commands, Project layout, Messages of the scenarios

### Evidence brought back

Scenario · `EvidenceBroughtBack` · **held**

- Owner: trame
- Parameters: { bringing: commands.EvidenceBringing, sdlc: shipping.SdlcEvidence, writing: architecture.FileWriting, currentProcess: architecture.Process, paths: architecture.Paths, layout: conventions.Layout, ways: signatures/seals.Signatures, checks: signatures/seals.SealChecks, clock: architecture.Clock, samples: command-scenarios.AdoptionSamples, projects: command-scenarios.ProjectSamples, counts: std/algebra.Counts, messages: messages.ScenarioMessages }
- Verifies: Evidence brought back, Evidence of the SDLC
- In: Test
- Depends on: Evidence brought back, Evidence of the SDLC, File writing, Process, Paths, Project layout, Clock, What an adoption is checked with, What the scenarios ask of those projects, Messages of the scenarios

### Evidence given for someone

Scenario · `EvidenceForSomeone` · **held**

- Owner: trame
- Parameters: { evidence: commands.RecordEvidence, writeLog: architecture.WriteLog, currentProcess: architecture.Process, paths: architecture.Paths, layout: conventions.Layout, records: shipping.ShippingRecords, samples: command-scenarios.ProjectSamples, line: conventions.TrameCommands, exitStatus: std/system.ExitStatus, checks: signatures/seals.SealChecks, counts: std/algebra.Counts, messages: messages.ScenarioMessages }
- Verifies: Record evidence, Evidence given
- In: Test
- Depends on: Record evidence, Write log, Process, Paths, Project layout, Where the SDLC's evidence is kept, What the scenarios ask of those projects, Trame's commands, Messages of the scenarios

### An example's output written again

Scenario · `ExampleOutputRewritten` · **held**

- Owner: trame
- Parameters: { rewriting: commands.ExampleRewriting, samples: command-scenarios.RewritingSamples, counts: std/algebra.Counts, messages: messages.ScenarioMessages }
- Verifies: Rewriting an example
- In: Test
- Depends on: Rewriting an example, Declarations rewritten, Messages of the scenarios

### The examples of a project, met

Scenario · `ExamplesMet` · **held**

- Owner: trame
- Parameters: { examples: commands.Examples, writeLog: architecture.WriteLog, line: conventions.TrameCommands, exitStatus: std/system.ExitStatus, messages: messages.ScenarioMessages }
- Verifies: Examples
- In: Test
- Depends on: Examples, Write log, Trame's commands, Messages of the scenarios

### A library carries kinds

Scenario · `KindsCarried` · **held**

- Owner: trame
- Parameters: { compiler: engine.Compiler, processLog: architecture.ProcessLog, currentProcess: architecture.Process, clock: architecture.Clock, projects: command-scenarios.ScenarioProjects, samples: command-scenarios.ProjectSamples, sdlc: shipping.SdlcEvidence, writing: architecture.FileWriting, counts: std/algebra.Counts, messages: messages.ScenarioMessages }
- Verifies: Compiler, Project
- In: Test
- Depends on: Compiler, Process log, Process, Clock, The projects of the repository the scenarios enter, What the scenarios ask of those projects, Evidence of the SDLC, File writing, Messages of the scenarios

### The laws, tested by their command

Scenario · `LawsTested` · **held**

- Owner: trame
- Parameters: { testKinds: commands.TestKinds, compiler: engine.Compiler, views: engine.Views, currentProcess: architecture.Process, terminalLog: architecture.TerminalLog, line: conventions.TrameCommands, exitStatus: std/system.ExitStatus, commands: messages.CommandMessages, messages: messages.ScenarioMessages }
- Verifies: Test the laws
- In: Test
- Depends on: Test the laws, Compiler, Views, Process, Terminal log, Trame's commands, Messages of the commands, Messages of the scenarios

### A command of a library the project chooses

Scenario · `LibraryCommandRun` · **held**

- Owner: trame
- Parameters: { byName: commands.CommandOrView, help: commands.Help, processLog: architecture.ProcessLog, terminalLog: architecture.TerminalLog, line: conventions.TrameCommands, exitStatus: std/system.ExitStatus, samples: command-scenarios.ProjectSamples, texts: std/algebra.Texts, messages: messages.ScenarioMessages }
- Verifies: A command of the project, or a view, The project's commands, Help
- In: Test
- Depends on: A command of the project, or a view, Help, Process log, Terminal log, Trame's commands, What the scenarios ask of those projects, Messages of the scenarios

### A library released

Scenario · `LibraryReleased` · **held**

- Owner: trame
- Parameters: { release: commands.Release, processLog: architecture.ProcessLog, writeLog: architecture.WriteLog, terminalLog: architecture.TerminalLog, currentProcess: architecture.Process, paths: architecture.Paths, layout: conventions.Layout, projects: command-scenarios.ScenarioProjects, samples: command-scenarios.ProjectSamples, line: conventions.TrameCommands, exitStatus: std/system.ExitStatus, text: std/typescript.StringLiteral, messages: messages.ScenarioMessages, shipping: shipping.ShippingRecords }
- Verifies: Release a version, Records of the releases, Packages from the local registry
- In: Test
- Depends on: Release a version, Process log, Write log, Terminal log, Process, Paths, Project layout, The projects of the repository the scenarios enter, What the scenarios ask of those projects, Trame's commands, Messages of the scenarios, Where the SDLC's evidence is kept

### The manifest written

Scenario · `ManifestWritten` · **held**

- Owner: trame
- Parameters: { manifest: commands.WriteManifest, processLog: architecture.ProcessLog, writeLog: architecture.WriteLog, reading: architecture.FileReading, currentProcess: architecture.Process, paths: architecture.Paths, layout: conventions.Layout, projects: command-scenarios.ScenarioProjects, samples: command-scenarios.ProjectSamples, line: conventions.TrameCommands, exitStatus: std/system.ExitStatus, messages: messages.ScenarioMessages, names: conventions.LanguageNames, specifiers: std/system.NodeModuleSpecifiers, language: std/languages.TypeScript, texts: std/algebra.Texts, writing: architecture.FileWriting, encodings: std/system.NodeEncodings, typeScript: std/languages.TypeScriptConfiguration, file: std/text.TextFile }
- Verifies: Write the manifest, Packages by their origin, Packages by their local path, No installer in test
- In: Test
- Depends on: Write the manifest, Process log, Write log, File reading, Process, Paths, Project layout, The projects of the repository the scenarios enter, What the scenarios ask of those projects, Trame's commands, Messages of the scenarios, The language's names, File writing

### Measured on demand

Scenario · `MeasuredOnDemand` · **held**

- Owner: trame
- Parameters: { measure: commands.Measure, preparation: commands.Preparation, acts: commands.ProjectActs, place: architecture.AmendmentPlace, terminalLog: architecture.TerminalLog, processLog: architecture.ProcessLog, writing: architecture.FileWriting, reading: architecture.FileReading, paths: architecture.Paths, layout: conventions.Layout, records: shipping.MeasureRecords, line: conventions.TrameCommands, exitStatus: std/system.ExitStatus, samples: command-scenarios.MeasureSamples, checks: signatures/seals.SealChecks, encodings: std/system.NodeEncodings, texts: std/algebra.Texts, values: std/algebra.ValueTypes, counts: std/algebra.Counts, messages: messages.ScenarioMessages }
- Verifies: Measure what the scenarios run, Preparation, A measure in a fresh process, The engine started again, A measure recorded, What a person may do to a project, through the API, Compiler
- In: Test
- Depends on: Measure what the scenarios run, Preparation, What a person may do to a project, through the API, Where an amendment goes, Terminal log, Process log, File writing, File reading, Paths, Project layout, Where measures are kept, Trame's commands, Who a measure is recorded for, Messages of the scenarios

### The packages audited

Scenario · `PackagesAudited` · **held**

- Owner: trame
- Parameters: { audit: commands.Audit, processLog: architecture.ProcessLog, writeLog: architecture.WriteLog, terminalLog: architecture.TerminalLog, projects: command-scenarios.ScenarioProjects, line: conventions.TrameCommands, exitStatus: std/system.ExitStatus, counts: std/algebra.Counts, messages: messages.ScenarioMessages, report: packages.PackageAudit }
- Verifies: Audit the packages, No registry in test
- In: Test
- Depends on: Audit the packages, Process log, Write log, Terminal log, The projects of the repository the scenarios enter, Trame's commands, Messages of the scenarios, Audit of the packages

### A project's packages installed where they lie

Scenario · `PackagesInstalledWhereTheyLie` · **held**

- Owner: trame
- Parameters: { install: commands.Install, lying: engine.PackagesWhereTheyLie, trees: architecture.FileTrees, reading: architecture.FileReading, paths: architecture.Paths, specifiers: std/system.NodeModuleSpecifiers, currentProcess: architecture.Process, terminalLog: architecture.TerminalLog, command: conventions.InstallCommand, exitStatus: std/system.ExitStatus, commands: messages.CommandMessages, counts: std/algebra.Counts, messages: messages.ScenarioMessages }
- Verifies: Install the packages the project reads, Where the packages a project reads lie, No installer in test, What a project of Trame's repository reads
- In: Test
- Depends on: Install the packages the project reads, Where the packages a project reads lie, File trees, File reading, Paths, Process, Terminal log, trame install, on the command line, Messages of the commands, Messages of the scenarios

### The packages upgraded

Scenario · `PackagesUpgraded` · **held**

- Owner: trame
- Parameters: { upgrade: commands.Upgrade, processLog: architecture.ProcessLog, writeLog: architecture.WriteLog, currentProcess: architecture.Process, paths: architecture.Paths, layout: conventions.Layout, projects: command-scenarios.ScenarioProjects, line: conventions.TrameCommands, exitStatus: std/system.ExitStatus, texts: std/algebra.Texts, counts: std/algebra.Counts, messages: messages.ScenarioMessages }
- Verifies: Upgrade, Packages by their origin, Packages by their local path
- In: Test
- Depends on: Upgrade, Process log, Write log, Process, Paths, Project layout, The projects of the repository the scenarios enter, Trame's commands, Messages of the scenarios

### The example's page, as it assembles it

Scenario · `PageAsTheProjectAssemblesIt` · **held**

- Owner: trame
- Parameters: { page: commands.ProjectPage, preparation: commands.Preparation, line: conventions.TrameCommands, counts: std/algebra.Counts, messages: messages.ScenarioMessages }
- Verifies: The project's page
- In: Test
- Depends on: The project's page, Preparation, Trame's commands, Messages of the scenarios

### The page delivered

Scenario · `PageDelivered` · **held**

- Owner: trame
- Parameters: { deliver: commands.Deliver, processLog: architecture.ProcessLog, writeLog: architecture.WriteLog, projects: command-scenarios.ScenarioProjects, samples: command-scenarios.ProjectSamples, doctype: documents/html.Doctype, line: conventions.TrameCommands, exitStatus: std/system.ExitStatus, counts: std/algebra.Counts, messages: messages.ScenarioMessages }
- Verifies: Deliver, The names a bundle is led by
- In: Test
- Depends on: Deliver, Process log, Write log, The projects of the repository the scenarios enter, What the scenarios ask of those projects, Trame's commands, Messages of the scenarios

### A part of a value removed

Scenario · `PartRemoved` · **held**

- Owner: trame
- Parameters: { compiler: engine.Compiler, processLog: architecture.ProcessLog, currentProcess: architecture.Process, clock: architecture.Clock, projects: command-scenarios.ScenarioProjects, samples: command-scenarios.ChosenSamples, messages: messages.ScenarioMessages }
- Verifies: Compiler
- In: Test
- Depends on: Compiler, Process log, Process, Clock, The projects of the repository the scenarios enter, What a project publishes, in a scenario, Messages of the scenarios

### Only the parts a project chooses are published

Scenario · `PartsChosenPublished` · **held**

- Owner: trame
- Parameters: { publish: commands.Publish, processLog: architecture.ProcessLog, writeLog: architecture.WriteLog, currentProcess: architecture.Process, paths: architecture.Paths, layout: conventions.Layout, line: conventions.TrameCommands, exitStatus: std/system.ExitStatus, projects: command-scenarios.ScenarioProjects, samples: command-scenarios.ChosenSamples, messages: messages.ScenarioMessages }
- Verifies: Publish, Lock, Compiler
- In: Test
- Depends on: Publish, Process log, Write log, Process, Paths, Project layout, Trame's commands, The projects of the repository the scenarios enter, What a project publishes, in a scenario, Messages of the scenarios

### A program given the person who ships

Scenario · `ProgramsGivenThePerson` · **held**

- Owner: trame
- Parameters: { person: shipping.ProgramPerson, samples: command-scenarios.PersonSamples, line: conventions.TrameCommands, counts: std/algebra.Counts, messages: messages.ScenarioMessages }
- Verifies: Who a program is given
- In: Test
- Depends on: Who a program is given, Who a program is given, in the scenarios, Trame's commands, Messages of the scenarios

### A command of the project

Scenario · `ProjectCommandRun` · **held**

- Owner: trame
- Parameters: { byName: commands.CommandOrView, help: commands.Help, commands: commands.ProjectCommands, preparation: commands.Preparation, processLog: architecture.ProcessLog, terminalLog: architecture.TerminalLog, line: conventions.TrameCommands, exitStatus: std/system.ExitStatus, samples: command-scenarios.ProjectSamples, texts: std/algebra.Texts, said: messages.CommandMessages, messages: messages.ScenarioMessages }
- Verifies: A command of the project, or a view, The project's commands, Help, Render a view
- In: Test
- Depends on: A command of the project, or a view, Help, The project's commands, Preparation, Process log, Terminal log, Trame's commands, What the scenarios ask of those projects, Messages of the commands, Messages of the scenarios

### A project repaired

Scenario · `ProjectRepaired` · **held**

- Owner: trame
- Parameters: { init: commands.Init, processLog: architecture.ProcessLog, writeLog: architecture.WriteLog, currentProcess: architecture.Process, paths: architecture.Paths, start: conventions.ProjectStart, samples: command-scenarios.ProjectSamples, line: conventions.TrameCommands, exitStatus: std/system.ExitStatus, texts: std/algebra.Texts, messages: messages.ScenarioMessages, what: conventions.WhatAProjectTakes, layout: conventions.Layout, language: std/languages.TypeScript }
- Verifies: Start a project, The add-ons of a command the engine keeps, What a project takes, written
- In: Test
- Depends on: Start a project, Process log, Write log, Process, Paths, How a project starts, What the scenarios ask of those projects, Trame's commands, Messages of the scenarios, What a project takes, Project layout

### A project started

Scenario · `ProjectStarted` · **held**

- Owner: trame
- Parameters: { init: commands.Init, processLog: architecture.ProcessLog, writeLog: architecture.WriteLog, currentProcess: architecture.Process, paths: architecture.Paths, layout: conventions.Layout, projects: command-scenarios.ScenarioProjects, samples: command-scenarios.ProjectSamples, start: conventions.ProjectStart, pin: generations.EnginePin, line: conventions.TrameCommands, exitStatus: std/system.ExitStatus, messages: messages.ScenarioMessages, names: conventions.LanguageNames, specifiers: std/system.NodeModuleSpecifiers, language: std/languages.TypeScript, texts: std/algebra.Texts, what: conventions.WhatAProjectTakes }
- Verifies: Start a project, A module of references, What a project takes, written
- In: Test
- Depends on: Start a project, Process log, Write log, Process, Paths, Project layout, The projects of the repository the scenarios enter, What the scenarios ask of those projects, How a project starts, The engine a project runs, Trame's commands, Messages of the scenarios, The language's names, What a project takes

### A published value changed

Scenario · `PublishedValueChanged` · **held**

- Owner: trame
- Parameters: { publish: commands.Publish, writing: architecture.FileWriting, reading: architecture.FileReading, terminalLog: architecture.TerminalLog, currentProcess: architecture.Process, paths: architecture.Paths, layout: conventions.Layout, line: conventions.TrameCommands, exitStatus: std/system.ExitStatus, references: engine.References, encodings: std/system.NodeEncodings, samples: command-scenarios.AmendmentSamples, output: messages.OutputMessages, messages: messages.ScenarioMessages }
- Verifies: Publish, Lock
- In: Test
- Depends on: Publish, File writing, File reading, Terminal log, Process, Paths, Project layout, Trame's commands, References, What an amendment is checked with, Messages of the outputs, Messages of the scenarios

### The registry filled

Scenario · `RegistryFilled` · **held**

- Owner: trame
- Parameters: { registry: commands.Registry, processLog: architecture.ProcessLog, writeLog: architecture.WriteLog, line: conventions.TrameCommands, exitStatus: std/system.ExitStatus, messages: messages.ScenarioMessages, names: conventions.LanguageNames, language: std/languages.TypeScript, samples: command-scenarios.ProjectSamples }
- Verifies: Fill the registry, Packages from the local registry
- In: Test
- Depends on: Fill the registry, Process log, Write log, Trame's commands, Messages of the scenarios, The language's names, What the scenarios ask of those projects

### Shipments run, evidence given

Scenario · `ShipmentsRun` · **held**

- Owner: trame
- Parameters: { ship: commands.Ship, evidence: commands.RecordEvidence, processLog: architecture.ProcessLog, writeLog: architecture.WriteLog, terminalLog: architecture.TerminalLog, currentProcess: architecture.Process, paths: architecture.Paths, trees: architecture.FileTrees, checks: signatures/seals.SealChecks, writing: architecture.FileWriting, compiler: engine.Compiler, clock: architecture.Clock, compilerMessages: messages.CompilerMessages, layout: conventions.Layout, records: shipping.ShippingRecords, projects: command-scenarios.ScenarioProjects, samples: command-scenarios.ProjectSamples, line: conventions.TrameCommands, exitStatus: std/system.ExitStatus, texts: std/algebra.Texts, counts: std/algebra.Counts, values: std/algebra.ValueTypes, messages: messages.ScenarioMessages }
- Verifies: Ship, Record evidence, Evidence given, Evidence of the SDLC, How the evidence a command writes is sealed, A shipment's pipeline, The plan of a run elsewhere, SHA-256 hashes, The fingerprint of an engine
- In: Test
- Depends on: Ship, Record evidence, Process log, Write log, Terminal log, Process, Paths, File trees, File writing, Compiler, Clock, Messages of the compiler, Project layout, Where the SDLC's evidence is kept, The projects of the repository the scenarios enter, What the scenarios ask of those projects, Trame's commands, Messages of the scenarios

### Stages shipped in order

Scenario · `StagesShipped` · **held**

- Owner: trame
- Parameters: { ship: commands.Ship, processLog: architecture.ProcessLog, terminalLog: architecture.TerminalLog, currentProcess: architecture.Process, paths: architecture.Paths, trees: architecture.FileTrees, writing: architecture.FileWriting, compiler: engine.Compiler, clock: architecture.Clock, pipeline: engine.ShipmentPipeline, commands: messages.CommandMessages, layout: conventions.Layout, records: shipping.ShippingRecords, projects: command-scenarios.ScenarioProjects, samples: command-scenarios.ProjectSamples, line: conventions.TrameCommands, exitStatus: std/system.ExitStatus, texts: std/algebra.Texts, counts: std/algebra.Counts, messages: messages.ScenarioMessages }
- Verifies: Ship, A shipment's pipeline
- In: Test
- Depends on: Ship, Process log, Terminal log, Process, Paths, File trees, File writing, Compiler, Clock, A shipment's pipeline, Messages of the commands, Project layout, Where the SDLC's evidence is kept, The projects of the repository the scenarios enter, What the scenarios ask of those projects, Trame's commands, Messages of the scenarios

### A Terraform module is checked

Scenario · `TerraformModulesChecked` · **held**

- Owner: trame
- Parameters: { reader: syntax.SyntaxReader, terraform: terraform.Terraform, checks: terraform.TerraformChecks, samples: command-scenarios.TerraformSamples, counts: std/algebra.Counts, messages: messages.ScenarioMessages }
- Verifies: Checks of a Terraform module
- In: Test
- Depends on: Syntax reader, Terraform, Checks of a Terraform module, Terraform modules to check, Messages of the scenarios

### A value amended

Scenario · `ValueAmended` · **held**

- Owner: trame
- Parameters: { amend: commands.Amend, writeLog: architecture.WriteLog, currentProcess: architecture.Process, paths: architecture.Paths, line: conventions.TrameCommands, exitStatus: std/system.ExitStatus, samples: command-scenarios.AmendmentSamples, messages: messages.ScenarioMessages }
- Verifies: Amend, An amendment prepared, Amendments in place
- In: Test
- Depends on: Amend, Write log, Process, Paths, Trame's commands, What an amendment is checked with, Messages of the scenarios

## Trame · Commands

### A project's packages installed by the engine, from the graph

Architecture decision · `InstalledByTheEngine` · **held**

- Decided by: trame
- Context: A repository just cloned holds no packages, and a project's libraries and the engine's check of its types need them. A runner of GitHub installs what the run plan says, from the graph; on a person's machine nothing did, and the launcher, written outside the graph, guessed the directories by walking up the files.
- Consequences: The run plan and trame install read one rule (PackagesWhereTheyLie): the repository's packages, each library's where it lies, the project's, each from its lockfile. The engine keeps trame install; the launcher installs the engine's own packages only, then asks trame install of the engine it belongs to, or its home pins, when the project's packages are missing.
- Rejected: The launcher walks the directories above the project, a second rule beside the engine's, guessed from the files, which the graph never sees; Every command installs first, a function cannot write, and a command a project replaces could not load its graph to say so; A person runs npm ci in each project, walking the repository by hand, which a command of Trame is for
- Serves: A single source of truth
- Applied by: Where the packages a project reads lie, Install the packages the project reads

### What the scenarios run is measured on demand, and kept as evidence

Architecture decision · `MeasureAsEvidence` · **held**

- Decided by: trame
- Context: Measured at every build (g157), what the scenarios run cost every build of every project twice its time: while V8 counts, no code of the process runs optimized, the check of TypeScript included, and a function compiled before V8 counts has no counter for its blocks, so the counting cannot be turned on for the scenarios alone in a process that has already read the project.
- Consequences: A build counts nothing, as before g156. The engine's API measures a project on demand (measure): the engine starts again with its command measure, kept by the engine, which counts throughout from before the project's code is read, plays each scenario inside a measure (a run kept with its counts is given back) and prints what the scenarios ran of each node of the code a scenario verifies. A command records it (libs/commands' coverage, which every project takes): sealed evidence of the actor who asked it, each node's in place of the one before (MeasureRecords). Every build reads the measure that speaks of a node's code and of the runs of the scenarios that ran it as they are: how each branch ran, and branch-untested; code no measure speaks of awaits one, one warning to each owner (coverage-awaited). A project that wants it at each shipment requires a check that runs the command.
- Rejected: Measure at every build, every build twice as long, for warnings most builds do not need; Measure in the build's process when asked, the project's code is read before a command runs, and what was compiled then has no counter for its blocks; A report only, nothing would judge with it, and a shipment could not require it; Kept with the runs, the runs are a cache of a machine, never committed: the documents would differ from one machine to the next
- Serves: Every choice is a strategy of its domain
- Applied by: Measure what the scenarios run, A measure in a fresh process, A measure recorded, Where measures are kept

### The add-ons of a command the engine keeps

Function · `AddOns` · **held**

- Owner: trame
- Parameters: { wiring: engine.Wiring, counts: std/algebra.Counts, messages: messages.CommandMessages }
- Serves: A specification that runs
- Depends on: Wiring, Messages of the commands

### An amendment prepared

Function · `Amending` · **held**

- Owner: trame
- Parameters: { preparation: commands.Preparation, machine: engine.MachineOutputs, comparison: commands/commands.BuildComparison, prelude: architecture.Prelude, references: engine.References, project: engine.Project, specifiers: std/system.NodeModuleSpecifiers, layout: conventions.Layout, values: std/algebra.ValueTypes, paths: architecture.Paths, messages: messages.CommandMessages, naming: conventions.AmendmentNaming, counts: std/algebra.Counts }
- Serves: A single source of truth
- Depends on: Preparation, Machine outputs, Prelude, References, Project, Project layout, Paths, Messages of the commands, How an amendment is named

### Assembler

Function · `Assembler` · **held**

- Owner: trame
- Parameters: { preparation: commands.Preparation, assembly: engine.Assembly, layout: documents/text.TerminalText, punctuation: documents/language.Punctuation, texts: std/algebra.Texts, counts: std/algebra.Counts, messages: messages.CommandMessages }
- Serves: A specification that runs
- Depends on: Preparation, Assembly, Messages of the commands

### Evidence brought back

Function · `EvidenceBringing` · **held**

- Owner: trame
- Parameters: { sdlc: shipping.SdlcEvidence, reading: architecture.FileReading, paths: architecture.Paths, encodings: std/system.NodeEncodings, checks: signatures/seals.SealChecks, values: std/algebra.ValueTypes, messages: messages.CommandMessages }
- Serves: Ship only what holds
- Depends on: Evidence of the SDLC, File reading, Paths, Messages of the commands

### Evidence given

Function · `EvidenceGiving` · **held**

- Owner: trame
- Parameters: { line: conventions.TrameCommands, sdlc: shipping.SdlcEvidence, sequences: std/algebra.Sequences, counts: std/algebra.Counts, values: std/algebra.ValueTypes, messages: messages.CommandMessages }
- Serves: Ship only what holds
- Depends on: Trame's commands, Evidence of the SDLC, Messages of the commands

### How the evidence a command writes is sealed

Function · `EvidenceSealing` · **held**

- Owner: trame
- Parameters: { ways: signatures/seals.Signatures, addOns: commands.AddOns, values: std/algebra.ValueTypes, messages: messages.CommandMessages }
- Serves: A specification that runs
- Depends on: The add-ons of a command the engine keeps, Messages of the commands

### Rewriting an example

Function · `ExampleRewriting` · **held**

- Owner: trame
- Parameters: { ts: architecture.TypeScriptCompiler, file: std/text.TextFile, sequences: std/algebra.Sequences, texts: std/algebra.Texts, syntax: std/typescript.TypeScriptSyntax, values: std/algebra.ValueTypes }
- Serves: A specification that runs
- Depends on: TypeScript compiler

### Preparation

Function · `Preparation` · **held**

- Owner: trame
- Parameters: { line: conventions.TrameCommands, compiler: engine.Compiler, compilationApi: engine.CompilationApi, laws: engine.Laws, views: engine.Views, lock: engine.Lock, common: documents/rendering.Common, terminal: architecture.Terminal, currentProcess: architecture.Process, clock: architecture.Clock, severityOrder: (rule), devPort: commands/commands.DevPort, exitStatus: std/system.ExitStatus, layout: documents/text.TerminalText, columns: documents/text.TerminalColumns, cell: documents/text.PaddedCell, counts: std/algebra.Counts, sequences: std/algebra.Sequences, texts: std/algebra.Texts, messages: messages.CommandMessages, projectLayout: conventions.Layout, uri: std/web.Uri, references: engine.References, projectCommands: commands.ProjectCommands, kept: conventions.KeptCommands, machine: engine.MachineOutputs, paths: architecture.Paths, reading: architecture.FileReading, specifiers: std/system.NodeModuleSpecifiers, reader: syntax.SyntaxReader, long: std/tooling.LongOptions, standard: std/tooling.StandardOptions, payload: engine.PayloadBuilder, dateBundle: engine.DateBundle, freshMeasure: engine.FreshMeasure, watching: engine.Watching, project: engine.Project }
- Serves: A specification that runs
- Depends on: Trame's commands, Compiler, Compilation API, Laws, Views, Lock, Terminal, Process, Clock, Sort problems by severity, Messages of the commands, Project layout, References, The project's commands, The commands the engine keeps, Machine outputs, Paths, File reading, Syntax reader, Payload, Date bundle, A measure in a fresh process, Watching a project, Project

### What a person may do to a project, through the API

Function · `ProjectActs` · **held**

- Owner: trame
- Parameters: { amending: commands.Amending, giving: commands.EvidenceGiving, bringing: commands.EvidenceBringing, sdlc: shipping.SdlcEvidence, measures: shipping.MeasureRecording, sealing: commands.EvidenceSealing, paths: architecture.Paths, values: std/algebra.ValueTypes, file: std/text.TextFile }
- Serves: A specification that runs
- Depends on: An amendment prepared, Evidence given, Evidence brought back, Evidence of the SDLC, A measure recorded, How the evidence a command writes is sealed, Paths

### The project's commands

Function · `ProjectCommands` · **held**

- Owner: trame
- Parameters: { wiring: engine.Wiring, counts: std/algebra.Counts, messages: messages.CommandMessages }
- Serves: A specification that runs
- Depends on: Wiring, Messages of the commands

### The project's page

Function · `ProjectPage` · **held**

- Owner: trame
- Parameters: { program: page.PageProgram, assembler: commands.Assembler, assembly: engine.Assembly, bundler: architecture.Bundler, led: delivery.NamesLed, pageBundle: page.PageBundle, paths: architecture.Paths, messages: messages.CommandMessages, specifiers: std/system.NodeModuleSpecifiers, references: std/engine.ReferenceSyntax }
- Serves: A specification that runs
- Depends on: The page's program, Assembler, Assembly, Bundler, The names a bundle is led by, Bundle of the page, Paths, Messages of the commands

### A module of references

Function · `ReferencesModule` · **held**

- Owner: trame
- Parameters: { syntax: std/typescript.TypeScriptSyntax, title: std/typescript.ModuleTitle, doc: std/typescript.DocBlock, exported: std/typescript.ExportDeclaration, constant: std/typescript.ConstDeclaration, call: std/typescript.Call, object: std/typescript.ObjectLiteral, property: std/typescript.Property, text: std/typescript.StringLiteral, list: std/typescript.InlineArray, imports: std/typescript.NamedImport, texts: std/algebra.Texts }
- Serves: A single source of truth

### Render a view

Function · `RenderView` · **held**

- Owner: trame
- Parameters: { preparation: commands.Preparation, views: engine.Views, formats: std/tooling.AnswerFormats, refused: commands/commands.ViewRefused, terminal: architecture.Terminal, lineWords: std/tooling.LineWords }
- Serves: A specification that runs
- Depends on: Preparation, Views, Terminal

### What a project takes, written

Function · `Taking` · **held**

- Owner: trame
- Parameters: { what: conventions.WhatAProjectTakes, start: conventions.ProjectStart, layout: conventions.Layout, project: engine.Project, references: commands.ReferencesModule, refs: std/engine.ReferenceSyntax, specifiers: std/system.NodeModuleSpecifiers, reading: architecture.FileReading, paths: architecture.Paths, encodings: std/system.NodeEncodings, file: std/text.TextFile, json: std/text.JsonFormatting, language: std/languages.TypeScript, syntax: std/typescript.TypeScriptSyntax, title: std/typescript.ModuleTitle, doc: std/typescript.DocBlock, exported: std/typescript.ExportDeclaration, constant: std/typescript.ConstDeclaration, call: std/typescript.Call, object: std/typescript.ObjectLiteral, block: std/typescript.ObjectBlock, property: std/typescript.Property, text: std/typescript.StringLiteral, imports: std/typescript.NamedImport, list: std/typescript.InlineArray, messages: messages.CommandMessages, texts: std/algebra.Texts, counts: std/algebra.Counts, values: std/algebra.ValueTypes }
- Serves: A single source of truth
- Depends on: What a project takes, How a project starts, Project layout, Project, A module of references, File reading, Paths, Messages of the commands

### Advance

Entry point · `Advance` · **held**

- Owner: trame
- Trigger: { type: command, name: promote }
- Parameters: { exitStatus: std/system.ExitStatus, preparation: commands.Preparation, engines: engine.EngineFingerprint, line: conventions.TrameCommands, layout: conventions.Layout, advancement: generations.Advancement, accept: (rule), example: platform.ExampleRoot, day: platform.TestDay, environment: conventions.TrameEnvironment, language: std/languages.TypeScript, programs: architecture.Programs, trees: architecture.FileTrees, reading: architecture.FileReading, writing: architecture.FileWriting, paths: architecture.Paths, hashing: architecture.Hashing, sha256: std/algorithms.Sha256, fingerprint: engine.Fingerprint, encodings: std/system.NodeEncodings, diff: std/text.UnifiedDiff, file: std/text.TextFile, terminal: architecture.Terminal, table: documents/text.Columns, columns: documents/text.TerminalText, laws: messages.CommandMessages, counts: std/algebra.Counts, sequences: std/algebra.Sequences, texts: std/algebra.Texts, values: std/algebra.ValueTypes, messages: messages.AdvanceMessages, pin: generations.EnginePin, sharing: generations.LanguageSharing, releases: generations.Releases, records: generations.ReleaseRecords, json: std/text.JsonFormatting, specifiers: std/system.NodeModuleSpecifiers, references: std/engine.ReferenceSyntax, clock: architecture.Clock, project: engine.Project, packages: std/tooling.PackageSources, names: conventions.LanguageNames, drivers: languages.Drivers, start: conventions.ProjectStart }
- Serves: A specification that runs
- Part of: Trame on the command line
- Depends on: Preparation, The fingerprint of an engine, Trame's commands, Project layout, What an advance assembles, Accept a candidate, Example project, Day of the scenarios, Trame's environment, Programs, File trees, File reading, File writing, Paths, Hashing, Length of a fingerprint, Terminal, Messages of the commands, Messages of an advance, The engine a project runs, Generations that share the language, Releases of the engine, Records of the releases, Clock, Project, The language's names, Drivers, How a project starts

### Amend

Entry point · `Amend` · **held**

- Owner: trame
- Trigger: { type: command, name: amend }
- Parameters: { exitStatus: std/system.ExitStatus, preparation: commands.Preparation, amending: commands.Amending, place: architecture.AmendmentPlace, text: documents/text.TerminalText, texts: std/algebra.Texts, terminal: architecture.Terminal, messages: messages.CommandMessages }
- Serves: A single source of truth
- Part of: Trame on the command line
- Depends on: Preparation, An amendment prepared, Where an amendment goes, Terminal, Messages of the commands

### Assemble a component

Entry point · `Assemble` · **held**

- Owner: trame
- Trigger: { type: command, name: assemble }
- Parameters: { exitStatus: std/system.ExitStatus, preparation: commands.Preparation, assembler: commands.Assembler, writing: architecture.FileWriting, paths: architecture.Paths, terminal: architecture.Terminal, messages: messages.CommandMessages }
- Serves: A specification that runs
- Part of: Trame on the command line
- Depends on: Preparation, Assembler, File writing, Paths, Terminal, Messages of the commands

### Audit the packages

Entry point · `Audit` · **held**

- Owner: trame
- Trigger: { type: command, name: audit }
- Parameters: { exitStatus: std/system.ExitStatus, preparation: commands.Preparation, reports: architecture.PackageReports, audit: packages.PackageAudit, layout: conventions.Layout, reading: architecture.FileReading, writing: architecture.FileWriting, paths: architecture.Paths, versions: packages.VersionOrder, encodings: std/system.NodeEncodings, json: std/text.JsonFormatting, terminal: architecture.Terminal, table: documents/text.Columns, columns: documents/text.TerminalText, counts: std/algebra.Counts, values: std/algebra.ValueTypes, messages: messages.CommandMessages }
- Serves: A single source of truth
- Part of: Trame on the command line
- Depends on: Preparation, Reports on packages, Audit of the packages, Project layout, File reading, File writing, Paths, Order of versions, Terminal, Messages of the commands

### A command of the project, or a view

Entry point · `CommandOrView` · **held**

- Owner: trame
- Trigger: { type: command, name: * }
- Parameters: { line: conventions.TrameCommands, exitStatus: std/system.ExitStatus, preparation: commands.Preparation, renderView: commands.RenderView, compiler: engine.Compiler, views: engine.Views, assembler: commands.Assembler, projectCommands: commands.ProjectCommands, writing: architecture.FileWriting, paths: architecture.Paths, currentProcess: architecture.Process, posix: std/system.Posix, events: std/system.NodeEvents, terminal: architecture.Terminal, counts: std/algebra.Counts, sequences: std/algebra.Sequences, messages: messages.CommandMessages, place: architecture.AmendmentPlace, page: commands.ProjectPage, acts: commands.ProjectActs }
- Serves: A specification that runs
- Part of: Trame on the command line
- Depends on: Trame's commands, Preparation, Render a view, Compiler, Views, Assembler, The project's commands, File writing, Paths, Process, Terminal, Messages of the commands, Where an amendment goes, The project's page, What a person may do to a project, through the API

### Deliver

Entry point · `Deliver` · **held**

- Owner: trame
- Trigger: { type: command, name: deliver }
- Parameters: { exitStatus: std/system.ExitStatus, preparation: commands.Preparation, assembly: engine.Assembly, assembler: commands.Assembler, bundler: architecture.Bundler, led: delivery.NamesLed, bundle: page.PageBundle, document: documents/page.PageDocument, html: std/html.Html, script: documents/html.ScriptElement, style: delivery.DeliveredStyle, reading: architecture.FileReading, writing: architecture.FileWriting, paths: architecture.Paths, encodings: std/system.NodeEncodings, terminal: architecture.Terminal, sequences: std/algebra.Sequences, texts: std/algebra.Texts, values: std/algebra.ValueTypes, messages: messages.CommandMessages }
- Serves: A specification that runs
- Part of: Trame on the command line
- Depends on: Preparation, Assembly, Assembler, Bundler, The names a bundle is led by, Bundle of the page, Style of a delivered page, File reading, File writing, Paths, Terminal, Messages of the commands

### Ask the machine

Entry point · `Doctor` · **held**

- Owner: trame
- Trigger: { type: command, name: doctor }
- Parameters: { exitStatus: std/system.ExitStatus, preparation: commands.Preparation, engine: doctor.EngineNeeds, terminal: architecture.Terminal, messages: messages.CommandMessages, addOns: commands.AddOns }
- Serves: A specification that runs
- Part of: Trame on the command line
- Depends on: Preparation, What the engine needs of the machine, Terminal, Messages of the commands, The add-ons of a command the engine keeps

### Examples

Entry point · `Examples` · **held**

- Owner: trame
- Trigger: { type: command, name: examples }
- Parameters: { exitStatus: std/system.ExitStatus, preparation: commands.Preparation, rewriting: commands.ExampleRewriting, reading: architecture.FileReading, writing: architecture.FileWriting, paths: architecture.Paths, terminal: architecture.Terminal, line: conventions.TrameCommands, encodings: std/system.NodeEncodings, counts: std/algebra.Counts, messages: messages.CommandMessages }
- Serves: A specification that runs
- Part of: Trame on the command line
- Depends on: Preparation, Rewriting an example, File reading, File writing, Paths, Terminal, Trame's commands, Messages of the commands

### Help

Entry point · `Help` · **held**

- Owner: trame
- Trigger: { type: command, name: help }
- Parameters: { exitStatus: std/system.ExitStatus, preparation: commands.Preparation, projectCommands: commands.ProjectCommands, views: engine.Views, terminal: architecture.Terminal, cell: documents/text.PaddedCell, columns: documents/text.TerminalColumns, messages: messages.CommandMessages, long: std/tooling.LongOptions, standard: std/tooling.StandardOptions }
- Serves: A specification that runs
- Part of: Trame on the command line
- Depends on: Preparation, The project's commands, Views, Terminal, Messages of the commands

### Start a project

Entry point · `Init` · **held**

- Owner: trame
- Trigger: { type: command, name: init }
- Parameters: { exitStatus: std/system.ExitStatus, preparation: commands.Preparation, layout: conventions.Layout, project: engine.Project, prelude: architecture.Prelude, start: conventions.ProjectStart, pin: generations.EnginePin, reading: architecture.FileReading, writing: architecture.FileWriting, paths: architecture.Paths, encodings: std/system.NodeEncodings, file: std/text.TextFile, json: std/text.JsonFormatting, language: std/languages.TypeScript, syntax: std/typescript.TypeScriptSyntax, title: std/typescript.ModuleTitle, doc: std/typescript.DocBlock, exported: std/typescript.ExportDeclaration, constant: std/typescript.ConstDeclaration, call: std/typescript.Call, object: std/typescript.ObjectLiteral, property: std/typescript.Property, text: std/typescript.StringLiteral, imports: std/typescript.NamedImport, terminal: architecture.Terminal, messages: messages.CommandMessages, currentProcess: architecture.Process, events: std/system.NodeEvents, line: conventions.TrameCommands, texts: std/algebra.Texts, references: commands.ReferencesModule, names: conventions.LanguageNames, specifiers: std/system.NodeModuleSpecifiers, member: std/typescript.MemberAccess, list: std/typescript.InlineArray, addOns: commands.AddOns, projectCommands: commands.ProjectCommands, values: std/algebra.ValueTypes, counts: std/algebra.Counts, taking: commands.Taking, engines: engine.EngineFingerprint, packages: std/tooling.PackageSources }
- Serves: A single source of truth
- Part of: Trame on the command line
- Depends on: Preparation, Project layout, Project, Prelude, How a project starts, The engine a project runs, File reading, File writing, Paths, Terminal, Messages of the commands, Process, Trame's commands, A module of references, The language's names, The add-ons of a command the engine keeps, The project's commands, What a project takes, written, The fingerprint of an engine

### Install the packages the project reads

Entry point · `Install` · **held**

- Owner: trame
- Trigger: { type: command, name: install, help: installs, from their lockfiles, the packages the project reads where they lie: the repository's, its libraries', its own }
- Parameters: { exitStatus: std/system.ExitStatus, preparation: commands.Preparation, lying: engine.PackagesWhereTheyLie, installs: architecture.PackageInstalls, reading: architecture.FileReading, paths: architecture.Paths, specifiers: std/system.NodeModuleSpecifiers, counts: std/algebra.Counts, terminal: architecture.Terminal, messages: messages.CommandMessages }
- Serves: A single source of truth
- Part of: Trame on the command line
- Depends on: Preparation, Where the packages a project reads lie, Packages installed, File reading, Paths, Terminal, Messages of the commands

### Measure what the scenarios run

Entry point · `Measure` · **held**

- Owner: trame
- Trigger: { type: command, name: measure }
- Parameters: { exitStatus: std/system.ExitStatus, preparation: commands.Preparation, coverage: architecture.CodeCoverage, terminal: architecture.Terminal }
- Serves: A specification that runs
- Part of: Trame on the command line
- Depends on: Preparation, What the code ran, Terminal

### Publish

Entry point · `Publish` · **held**

- Owner: trame
- Trigger: { type: command, name: publish }
- Parameters: { exitStatus: std/system.ExitStatus, preparation: commands.Preparation, lock: engine.Lock, writing: architecture.FileWriting, terminal: architecture.Terminal, layout: documents/text.TerminalText, columns: documents/text.TerminalColumns, cell: documents/text.PaddedCell, texts: std/algebra.Texts, messages: messages.CommandMessages }
- Serves: A single source of truth
- Part of: Trame on the command line
- Depends on: Preparation, Lock, File writing, Terminal, Messages of the commands

### Record evidence

Entry point · `RecordEvidence` · **held**

- Owner: trame
- Trigger: { type: command, name: evidence }
- Parameters: { exitStatus: std/system.ExitStatus, line: conventions.TrameCommands, preparation: commands.Preparation, giving: commands.EvidenceGiving, sdlc: shipping.SdlcEvidence, sealing: commands.EvidenceSealing, writing: architecture.FileWriting, paths: architecture.Paths, terminal: architecture.Terminal, messages: messages.CommandMessages }
- Serves: Ship only what holds
- Part of: Trame on the command line
- Depends on: Trame's commands, Preparation, Evidence given, Evidence of the SDLC, How the evidence a command writes is sealed, File writing, Paths, Terminal, Messages of the commands

### Fill the registry

Entry point · `Registry` · **held**

- Owner: trame
- Trigger: { type: command, name: registry }
- Parameters: { exitStatus: std/system.ExitStatus, preparation: commands.Preparation, layout: conventions.Layout, project: engine.Project, packages: std/tooling.PackageSources, names: conventions.LanguageNames, reading: architecture.FileReading, trees: architecture.FileTrees, paths: architecture.Paths, terminal: architecture.Terminal, messages: messages.CommandMessages }
- Serves: A single source of truth
- Part of: Trame on the command line
- Depends on: Preparation, Project layout, Project, The language's names, File reading, File trees, Paths, Terminal, Messages of the commands

### Release a version

Entry point · `Release` · **held**

- Owner: trame
- Trigger: { type: command, name: release }
- Parameters: { packages: std/tooling.PackageSources, exitStatus: std/system.ExitStatus, preparation: commands.Preparation, layout: conventions.Layout, project: engine.Project, machine: engine.MachineOutputs, files: documents/rendering.FileRendering, settled: (rule), names: libraries.LibraryReleaseNames, releases: generations.Releases, records: generations.ReleaseRecords, versions: std/measures.SemanticVersioning, specifiers: std/system.NodeModuleSpecifiers, reading: architecture.FileReading, writing: architecture.FileWriting, trees: architecture.FileTrees, paths: architecture.Paths, hashing: architecture.Hashing, sha256: std/algorithms.Sha256, fingerprint: engine.Fingerprint, encodings: std/system.NodeEncodings, language: std/languages.TypeScript, clock: architecture.Clock, terminal: architecture.Terminal, messages: messages.CommandMessages, advance: messages.AdvanceMessages, sequences: std/algebra.Sequences, counts: std/algebra.Counts, drivers: languages.Drivers, text: std/typescript.StringLiteral, ship: commands.Ship, line: conventions.TrameCommands }
- Serves: A single source of truth
- Part of: Trame on the command line
- Depends on: Preparation, Project layout, Project, Machine outputs, A release is settled, Names of a library's releases, Releases of the engine, Records of the releases, File reading, File writing, File trees, Paths, Hashing, Length of a fingerprint, Clock, Terminal, Messages of the commands, Messages of an advance, Drivers, Ship, Trame's commands

### Run a component

Entry point · `Run` · **held**

- Owner: trame
- Trigger: { type: command, name: run }
- Parameters: { exitStatus: std/system.ExitStatus, assemble: commands.Assemble, currentProcess: architecture.Process, posix: std/system.Posix, events: std/system.NodeEvents }
- Serves: A specification that runs
- Part of: Trame on the command line
- Depends on: Assemble a component, Process

### Ship

Entry point · `Ship` · **held**

- Owner: trame
- Trigger: { type: command, name: ship }
- Parameters: { exitStatus: std/system.ExitStatus, line: conventions.TrameCommands, preparation: commands.Preparation, deliver: commands.Deliver, assembly: engine.Assembly, assembler: commands.Assembler, sdlc: shipping.SdlcEvidence, sealing: commands.EvidenceSealing, runPlan: shipping.ShipmentRunPlan, holds: (rule), bundler: architecture.Bundler, led: delivery.NamesLed, programBundle: shipping.ProgramBundle, currentProcess: architecture.Process, projectCommands: commands.ProjectCommands, events: std/system.NodeEvents, reading: architecture.FileReading, writing: architecture.FileWriting, paths: architecture.Paths, encodings: std/system.NodeEncodings, terminal: architecture.Terminal, sequences: std/algebra.Sequences, counts: std/algebra.Counts, values: std/algebra.ValueTypes, engines: engine.EngineFingerprint, messages: messages.CommandMessages, page: commands.ProjectPage, reader: syntax.SyntaxReader, gnu: std/text.GnuPositions, person: shipping.ProgramPerson, acts: commands.ProjectActs, place: architecture.AmendmentPlace }
- Serves: Ship only what holds
- Part of: Trame on the command line
- Depends on: Trame's commands, Preparation, Deliver, Assembly, Assembler, Evidence of the SDLC, How the evidence a command writes is sealed, The plan of a run elsewhere, Ship only what holds, Bundler, The names a bundle is led by, The fingerprint of a program, Process, The project's commands, File reading, File writing, Paths, Terminal, The fingerprint of an engine, Messages of the commands, The project's page, Syntax reader, Who a program is given, What a person may do to a project, through the API, Where an amendment goes

### Test the laws

Entry point · `TestKinds` · **held**

- Owner: trame
- Trigger: { type: command, name: test-kinds }
- Parameters: { exitStatus: std/system.ExitStatus, preparation: commands.Preparation, compiler: engine.Compiler, views: engine.Views, laws: engine.Laws, terminal: architecture.Terminal, layout: documents/text.TerminalText, columns: documents/text.TerminalColumns, cell: documents/text.PaddedCell, messages: messages.CommandMessages }
- Serves: A specification that runs
- Part of: Trame on the command line
- Depends on: Preparation, Compiler, Views, Laws, Terminal, Messages of the commands

### Upgrade

Entry point · `Upgrade` · **held**

- Owner: trame
- Trigger: { type: command, name: upgrade }
- Parameters: { exitStatus: std/system.ExitStatus, preparation: commands.Preparation, reading: architecture.FileReading, writing: architecture.FileWriting, paths: architecture.Paths, versions: packages.VersionOrder, text: std/typescript.StringLiteral, file: std/text.TextFile, encodings: std/system.NodeEncodings, events: std/system.NodeEvents, currentProcess: architecture.Process, line: conventions.TrameCommands, values: std/algebra.ValueTypes, sequences: std/algebra.Sequences, counts: std/algebra.Counts, texts: std/algebra.Texts, terminal: architecture.Terminal, messages: messages.CommandMessages }
- Serves: A single source of truth
- Part of: Trame on the command line
- Depends on: Preparation, File reading, File writing, Paths, Order of versions, Process, Trame's commands, Terminal, Messages of the commands

### Write the manifest

Entry point · `WriteManifest` · **held**

- Owner: trame
- Trigger: { type: command, name: manifest }
- Parameters: { exitStatus: std/system.ExitStatus, preparation: commands.Preparation, npm: std/system.NpmManifest, layout: conventions.Layout, project: engine.Project, specifiers: std/system.NodeModuleSpecifiers, reading: architecture.FileReading, writing: architecture.FileWriting, packages: std/tooling.PackageSources, names: conventions.LanguageNames, prelude: architecture.Prelude, pin: generations.EnginePin, values: std/algebra.ValueTypes, counts: std/algebra.Counts, paths: architecture.Paths, encodings: std/system.NodeEncodings, installs: architecture.PackageInstalls, lock: packages.NpmLockfile, file: std/text.TextFile, json: std/text.JsonFormatting, language: std/languages.TypeScript, terminal: architecture.Terminal, messages: messages.CommandMessages, currentProcess: architecture.Process, events: std/system.NodeEvents, line: conventions.TrameCommands, texts: std/algebra.Texts, typeScript: engine.TypeScriptOptions, configuration: std/languages.TypeScriptConfiguration }
- Serves: A single source of truth
- Part of: Trame on the command line
- Depends on: Preparation, Project layout, Project, File reading, File writing, The language's names, Prelude, The engine a project runs, Paths, Packages installed, npm's lockfile, Terminal, Messages of the commands, Process, Trame's commands, Options of the static reading

## Trame · Conventions

### The frozen API

Standard · `FrozenApi`

- Maintained by: trame
- Source: Trame, the prelude (trame/internal.ts: frozen)
- Constants: { name: { value: frozen, meaning: What the prelude exports for frozen programs }, value: { value: value, meaning: The value of a node, read from its declaration (a rule) }, body: { value: body, meaning: The body of a node written inline in its declaration }, data: { value: data, meaning: Sets the data of a node as in force at the date of the assembly, for the rules that read it }, start: { value: start, meaning: Starts the component with its dependencies and its entry points }, limited: { value: limited, meaning: A capability: a realization limited to the methods its consumer uses (since g83) }, amended: { value: amended, meaning: A body as the amendments in force at the date of the assembly make it, in their order (since g105) }, periods: { value: periods, meaning: The periods of a program whose graph changes at known dates, each built when it starts, and the one of the day (since g106) }, dated: { value: dated, meaning: An entry point of such a program: each call answered by the entry of the period of the day (since g106) }, title: { value: title, meaning: The title of an entry point, given to start }, fields: { value: fields, meaning: The simple fields of an entry point, which the kind of the component reads }, entry: { value: value, meaning: What an entry point is, once built }, guards: { value: guards, meaning: The rules that guard an entry point, built, in the order of its guards (since g154) }, address: { value: address, meaning: What start gives back when the component answers somewhere }, code: { value: code, meaning: What start gives back when the component ends with an exit code }, leading: { value: leading, meaning: The prelude's module that leads the names of packages for a program Node.js runs (since g99) }, lead: { value: lead, meaning: What that module exports: given where the names lead and the launcher's URL, it leads them } }

### trame install, on the command line

Standard · `InstallCommand`

- Maintained by: trame
- Source: Trame, its command line: trame install (since g174)
- Constants: { install: { value: install, meaning: Installs, from their lockfiles, the packages the project reads where they lie: the repository's, its libraries', its own } }

### Trame's commands

Standard · `TrameCommands`

- Maintained by: trame
- Source: Trame, its command line (the entry points of commands, in the module commands)
- Constants: { program: { value: trame, meaning: The name a person types }, assemble: { value: assemble, meaning: Assembles a component for an environment }, build: { value: build, meaning: Builds the documents of the graph }, dev: { value: dev, meaning: Follows the graph live in the page }, payload: { value: payload, meaning: Writes the graph compiled at a date, for the page }, export: { value: export, meaning: Writes the page, standalone }, publish: { value: publish, meaning: Freezes the published declarations in the lock }, run: { value: run, meaning: Assembles a component, then runs it }, view: { value: view, meaning: Shows a view }, snapshot: { value: snapshot, meaning: Takes the snapshot of the graph }, testKinds: { value: test-kinds, meaning: Tests the laws of the kinds and of the views }, examples: { value: examples, meaning: The examples of the syntax elements not met, with what they write; written again with --accept (since g118) }, promotion: { value: promote, meaning: The step the next generation's shipment deploys: the candidate builds, compares, and with --promote becomes the next generation (since g118; trame advance, Trame's own command, runs the whole) }, audit: { value: audit, meaning: Asks the registry about the packages of the graph, and keeps its answers as evidence }, manifest: { value: manifest, meaning: Writes the packages of the graph, at their versions, and where each library's name leads, into the project's manifest }, release: { value: release, meaning: Freezes a version of the project, a library: its graph, its code and its documents }, deliver: { value: deliver, meaning: Writes the deliveries of the project: a page a browser opens as it is }, ship: { value: ship, meaning: Builds a shipment's artefacts, runs its checks, refuses while an obligation does not hold, deploys it }, evidence: { value: evidence, meaning: Records a piece of evidence a person gives: a check made by hand, a review, a deployment }, doctor: { value: doctor, meaning: Asks the machine whether it runs Trame: files, trees, programs, a server, the time, the registry }, plan: { value: plan, meaning: Says what a build would change against the last one, and writes nothing }, amend: { value: amend, meaning: Changes a chosen value by an amendment, said first, then recorded where the project's amendments go }, registry: { value: registry, meaning: Publishes to the registry of this machine the generations and the releases frozen in the language's home }, upgrade: { value: upgrade, meaning: Moves each package of Trame the project references to the newest version its origin holds, then writes its manifest }, init: { value: init, meaning: Starts a project in the current directory: its configuration, its first module, the guide for agents, its manifest }, help: { value: help, meaning: Says what may be typed: the commands of the engine, those of the project, the views }, measure: { value: measure, meaning: Compiles the project in a process V8 counts from its start, each scenario inside a measure, and prints what the scenarios ran, as JSON: the engine's API starts it for trame coverage (since g158) }, fallback: { value: *, meaning: The command that receives a word naming no other one: a view, or a command of the project }, optionPrefix: { value: -, meaning: Opens an option, not a command }, at: { value: --at, meaning: The date at which the graph is compiled }, port: { value: --port, meaning: The port trame dev listens on }, fragment: { value: --fragment, meaning: Writes the page as a fragment, without its document }, env: { value: --env, meaning: The environment a component is assembled for }, all: { value: --all, meaning: Every date, not only the one asked }, history: { value: --history, meaning: With --all, the last days of the project's history too: a version released, evidence given }, accept: { value: --accept, meaning: The differences an advance shows are wanted }, promote: { value: --promote, meaning: The candidate becomes the next generation, with what changes }, migrate: { value: --migrate, meaning: With publish: the published declarations that changed form, not meaning, as the language moved, are published again, with why }, by: { value: --by, meaning: Who gives the evidence, or writes the amendment: the person it is attributed to }, for: { value: --for, meaning: For whom: the person of the role the evidence is theirs, given by an agent (--by) a delegation of the role lets act for them (C4) }, why: { value: --why, meaning: Why an amendment changes the value }, from: { value: --from, meaning: The day an amendment comes into force }, until: { value: --until, meaning: The last day an amendment is in force }, source: { value: --source, meaning: The source that changed a cited value, which the amendment names }, subject: { value: --subject, meaning: What was reviewed: the key of a row of data }, language: { value: --language, meaning: The language a row was reviewed in }, note: { value: --note, meaning: What the evidence says, in words }, url: { value: --url, meaning: Where to read more, or where an artefact was deployed }, dryRun: { value: --dry-run, meaning: Builds and checks, records the evidence, but does not deploy }, restore: { value: --restore, meaning: Given to the launcher: installs, in the pinned generation's folder, the packages it was frozen with }, passed: { value: passed, meaning: The evidence says yes: the check passed, the review approves, the deployment is done }, failed: { value: failed, meaning: The evidence says no: the check failed, the review asks for changes }, adopted: { value: adopted, meaning: The evidence says a library's decisions are adopted as they say now: the owner of the decision that adopts them takes their reasons (since g141) }, separator: { value:  , meaning: Separates the words of a command, and the names of a list given as one parameter } }

### Trame's environment

Standard · `TrameEnvironment`

- Maintained by: trame
- Source: Trame, the variables of the environment it reads
- Constants: { today: { value: TRAME_TODAY, meaning: The date the engine takes for today (ISO 8601) instead of the clock's: documents that do not change from one day to the next }, launcher: { value: TRAME_LAUNCHER, meaning: The launcher that started the engine (trame.sh), which the engine starts again once an upgrade moved the pin (since g118) } }

### How an amendment is named

Decision · `AmendmentNaming`

- Decided by: trame
- Value: { suffix: Amendment, first: 2 }

### Default rank

Decision · `DefaultRank`

- Decided by: trame
- Value: 100

### Documentation comment

Decision · `DocComment`

- Decided by: trame
- Value: { titleLines: 1, joint:   }

### The commands the engine keeps

Decision · `KeptCommands`

- Decided by: trame
- Value: init, doctor, help, manifest, measure, install
- Rejected: Check, a command that compiles and judges, writing nothing, plan does it, a command like the others; Every command kept until a library offers it, a project could not replace a command of the engine, and the passage to commands the projects compose would need a second form of the rule; No command kept, a project whose graph does not load, or that does not exist yet, could not be repaired, asked about or started

### The language's names

Decision · `LanguageNames`

- Decided by: trame
- Value: { name: trame, modules: { kernel: trame/kernel, kinds/*: kinds/* } }

### Project layout

Decision · `Layout`

- Decided by: trame
- Value: { sources: src, documents: docs, documentExtension: .md, output: out, provision: provision, evidence: evidence, evidenceExtension: .json, wordJoint: -, kinds: kinds, views: views, configuration: trame.json, lock: trame.lock, graph: graph.json, snapshot: snapshot.json, page: trame-page.html, prelude: trame, generations: generations, generation: g, origin: ORIGIN.md, engine: engine.json, differences: differences.diff, languages: languages, manifest: package.json, lockfile: package-lock.json, releases: releases, libraryLinks: .trame, runs: runs, readings: readings, runExtension: .json, launcher: trame.sh, launcherScript: trame.mjs }

### The prelude's public API

Decision · `PreludeApi`

- Decided by: trame
- Value: { directory: /trame/, endings: /trame/kernel, /trame/kernel.ts, /trame/kernel.js, #trame/kernel }

### How a project starts

Decision · `ProjectStart`

- Decided by: trame
- Value: { module: product, goal: Purpose, goalKind: kinds/goal, owner: owner, actor: Owner, actorKind: kinds/actor, kernel: kernel, actorSorts: ActorSort, references: packages, packageKind: kinds/package, packageFacade: pkg, language: Language, library: Library, guides: AGENTS.md, .claude/skills/trame/SKILL.md, pointer: CLAUDE.md, pointerText: @AGENTS.md }
- Rejected: An empty project, nothing would say what the project is for, and the first build would have no goal to link anything to; A template project to copy, a second project to keep in step with the language; what init writes is in the graph

### Names of steps

Decision · `StepNames`

- Decided by: trame
- Value: { joint: _ }

### Order of the view groups

Decision · `ViewGroupOrder`

- Decided by: trame
- Value: module, document, figure, summary, node

### What a project takes

Decision · `WhatAProjectTakes`

- Decided by: trame
- Value: { module: taken, libraries: std, documents, commands, places: { environment: Local, realizes: std/tooling.ProgramCommands, choice: CommandsTaken, takes: commands/compositions.CommandsOnAMachine }, { environment: Browser, realizes: std/platform.PageLoading, choice: PageTaken, takes: documents/compositions.ThePageInABrowser }, decision: TakenFromTheLibraries, adopts: commands/compositions.CommandsTakenWhole, documents/compositions.DocumentsTakenWhole, kinds: { binding: kinds/binding, adr: kinds/adr, environment: kinds/environment } }
- Rejected: The choices written by init in full, the libraries' compositions say them once: a project takes them; The project's environments chosen by hand, where its commands and its page run, the graph already says: the environment that realizes their exposure

## Trame · Delivery

### Style of a delivered page

Syntax element · `DeliveredStyle` · **held**

- Owner: trame
- Section: Delivered page
- Marks: { root: { value: :root, meaning: The root element: its variables hold for the whole page } }
- Parameters: { standard: std/html.Css, rule: documents/html.CssRule, property: documents/html.CustomProperty, file: std/text.TextFile, counts: std/algebra.Counts }
- Examples: { input: { space-sm: 8px, leading: 1.5 }, body { margin: var(--space-sm); }, output: :root { --space-sm: 8px; --leading: 1.5; }
body { margin: var(--space-sm); } }, { input: , body { margin: 0; }, output: body { margin: 0; } }

### How a bundle is led

Decision · `BundlerLeading`

- Decided by: trame
- Value: { plugin: trame-names, names: ^# }
- Rejected: An import map written into each published package, a package published once would name one language and one version of each library, whoever bundles it

### The names a bundle is led by

Function · `NamesLed` · **held**

- Owner: trame
- Parameters: { loader: architecture.ModuleLoader, leading: delivery.BundlerLeading }
- Serves: A specification that runs
- Depends on: Module loader, How a bundle is led

## Trame · Doctor

### What the doctor writes, runs and waits for

Decision · `DoctorProbe`

- Decided by: trame
- Value: { file: probe.txt, text: trame doctor, program: probe.ts, source: console.log("trame doctor")
, pause: 10 }

### What the engine needs of the machine

Port · `EngineNeeds`

- Owner: trame
- Declared effects: { ask: read, write, process, execution, network, time, keeps, asynchronous }
- Extension point: true

### Asking

Function · `Asking` · **held**

- Owner: trame
- Parameters: { messages: messages.CommandMessages }
- Serves: A specification that runs
- Depends on: Messages of the commands

### The clock gives the day

Implementation · `ClockAnswers` · **held**

- Owner: trame
- Parameters: { clock: architecture.Clock, iso: std/measures.Iso8601, asking: doctor.Asking, messages: messages.CommandMessages }
- Implements: What the engine needs of the machine
- Depends on: Clock, Asking, Messages of the commands

### A file written is read back

Implementation · `FilesAnswer` · **held**

- Owner: trame
- Parameters: { trees: architecture.FileTrees, reading: architecture.FileReading, writing: architecture.FileWriting, paths: architecture.Paths, probe: doctor.DoctorProbe, encodings: std/system.NodeEncodings, asking: doctor.Asking, messages: messages.CommandMessages }
- Implements: What the engine needs of the machine
- Depends on: File trees, File reading, File writing, Paths, What the doctor writes, runs and waits for, Asking, Messages of the commands

### The installer installs what a manifest names and writes its lockfile

Implementation · `InstallerAnswers` · **held**

- Owner: trame
- Parameters: { trees: architecture.FileTrees, reading: architecture.FileReading, writing: architecture.FileWriting, installs: architecture.PackageInstalls, layout: conventions.Layout, paths: architecture.Paths, exitStatus: std/system.ExitStatus, asking: doctor.Asking, messages: messages.CommandMessages }
- Implements: What the engine needs of the machine
- Depends on: File trees, File reading, File writing, Packages installed, Project layout, Paths, Asking, Messages of the commands

### A program runs with the engine's loader, and prints what it says

Implementation · `ProgramsAnswer` · **held**

- Owner: trame
- Parameters: { trees: architecture.FileTrees, writing: architecture.FileWriting, programs: architecture.Programs, paths: architecture.Paths, probe: doctor.DoctorProbe, exitStatus: std/system.ExitStatus, asking: doctor.Asking, messages: messages.CommandMessages }
- Implements: What the engine needs of the machine
- Depends on: File trees, File writing, Programs, Paths, What the doctor writes, runs and waits for, Asking, Messages of the commands

### The registry answers about the packages

Implementation · `RegistryAnswers` · **held**

- Owner: trame
- Parameters: { reports: architecture.PackageReports, currentProcess: architecture.Process, asking: doctor.Asking, messages: messages.CommandMessages }
- Implements: What the engine needs of the machine
- Depends on: Reports on packages, Process, Asking, Messages of the commands

### A run is kept, and given back until a file it read changes

Implementation · `RunsAnswer` · **held**

- Owner: trame
- Parameters: { trees: architecture.FileTrees, writing: architecture.FileWriting, runs: architecture.KeptRuns, paths: architecture.Paths, probe: doctor.DoctorProbe, asking: doctor.Asking, messages: messages.CommandMessages }
- Implements: What the engine needs of the machine
- Depends on: File trees, File writing, Runs kept, Paths, What the doctor writes, runs and waits for, Asking, Messages of the commands

### A server listens on a port the system gives

Implementation · `ServerAnswers` · **held**

- Owner: trame
- Parameters: { httpServer: std/running.HttpServing, counts: std/algebra.Counts, asking: doctor.Asking, messages: messages.CommandMessages }
- Implements: What the engine needs of the machine
- Depends on: Asking, Messages of the commands

### The time passes

Implementation · `TimerAnswers` · **held**

- Owner: trame
- Parameters: { clock: architecture.Clock, timer: std/running.Waiting, probe: doctor.DoctorProbe, asking: doctor.Asking, messages: messages.CommandMessages }
- Implements: What the engine needs of the machine
- Depends on: Clock, What the doctor writes, runs and waits for, Asking, Messages of the commands

### A directory copied is the same as the original

Implementation · `TreesAnswer` · **held**

- Owner: trame
- Parameters: { trees: architecture.FileTrees, writing: architecture.FileWriting, currentProcess: architecture.Process, paths: architecture.Paths, probe: doctor.DoctorProbe, texts: std/algebra.Texts, asking: doctor.Asking, messages: messages.CommandMessages }
- Implements: What the engine needs of the machine
- Depends on: File trees, File writing, Process, Paths, What the doctor writes, runs and waits for, Asking, Messages of the commands

### What the engine asks the machine

Technical choice · `EngineQuestions` · **held**

- Decided by: trame
- Context: trame doctor answers in an empty directory and in a project whose graph does not load: what the engine needs to run is asked whatever the project says, as add-ons of its own, chosen here.
- Chooses: The clock gives the day, A file written is read back, A directory copied is the same as the original, A program runs with the engine's loader, and prints what it says, A run is kept, and given back until a file it read changes, A server listens on a port the system gives, The time passes, The registry answers about the packages, The installer installs what a manifest names and writes its lockfile
- In: Local, Test

## Trame · Documents

### Settings of the documents

Decision · `LanguageSettings`

- Decided by: trame
- Value: { timeline: { before: 14, after: 30 }, catalogue: { examples: 3, frequent: 5, repeated: 40, unrepeated: separator }, assumption: { warnWithin: 60 }, amendment: { warnWithin: 30 }, slo: { percentile: 50, 100 } }

### The punctuation is the language's

Architecture decision · `PunctuationOfTheLanguage` · **held**

- Decided by: trame
- Context: The marks were a decision of their own, the same whatever the language, and the kinds and the views wrote their own (a comma between items, a middle dot between parts, a dash for nothing, a semicolon between clauses): another language could not change them.
- Consequences: libs/documents' decision of the language the documents are written in holds the marks with its tag (since documents 0.6.0, decided 29 November); Punctuation gives them to the renderers, the page and, through the engine, to the kinds and the views. Trame's Language, the language of its catalogs, says the same tag. A sentence keeps its own punctuation: it is in a catalog, written in its language.
- Rejected: A decision of marks keyed by language tag, two places to change for one language, and a tag written twice; The marks in every catalog, the renderers, the page and the views share them: each catalog would repeat them
- Serves: A single source of truth
- Applied by: Documents written in the library's language, Language

### Visible text

Function · `VisibleText` · **held**

- Owner: trame
- Parameters: { escape: std/ecmascript.UnicodeEscape, invisible: std/text.InvisibleCharacters, ecma: std/ecmascript.EcmaScript, texts: std/algebra.Texts }
- Serves: A single source of truth

### Documents written in the library's language

Technical choice · `DocumentsInOurLanguage` · **held**

- Decided by: trame
- Context: The views speak one language: what renders their documents, on a machine, in the scenarios or in the page, writes its dates, lists and marks in the language libs/documents decides.
- In: Local, A session of Claude Code, Test, Browser
- Serves: A single source of truth

## Trame · Engine

### Files an editor leaves

Decision · `EditorLeftovers`

- Decided by: trame
- Value: { endings: ~, .swp, .tmp }

### Length of a fingerprint

Decision · `Fingerprint`

- Decided by: trame
- Value: 16

### What tells a project's runs apart

Decision · `KeptRunsScope`

- Decided by: trame
- Value: { skipped: node_modules, .git, .trame, generations, kept: 10000 }
- Rejected: The code each run wires, alone, a scenario reads files besides the code it runs (the example's documents, Poselia's evidence): kept by its code alone, it would say what the files no longer say; The time each file was changed, a build writes again files that do not change, and an advance rewrites the example's documents as they were: every run would be played again

### The days of history a page offers

Decision · `PageHistory`

- Decided by: trame
- Value: { days: 7 }
- Rejected: Every day since the first, a page of Trame's graph carries 3.7 MB a date; each day is a compilation of the export; Fourteen days, the page of Trame's graph came to 15.8 MB, at the edge of what a claude.ai artifact holds, and the export to four minutes; No day of history, the page showed the 16th and the 17th of October, two weeks of work later

### Options of the static reading

Decision · `TypeScriptOptions`

- Decided by: trame
- Value: { target: ES2022, module: ESNext, moduleResolution: Bundler, strict: true, noEmit: true, skipLibCheck: true, types: node }
- Rejected: Each project's own tsconfig.json, the engine would read a project otherwise than its editor, and a project could loosen what the engine checks; esModuleInterop, nothing the engine reads imports a module of CommonJS by default

### The laws are requirements

Architecture decision · `LawsAreRequirements` · **held**

- Decided by: trame
- Context: The laws were written in the engine's code only: the graph named them in a catalog of messages, without saying what each one demands, and nothing checked the checks.
- Consequences: A law reads in the graph as a requirement, refines the goal it serves, and is accepted on cases chosen by hand before it judges any kind. The engine keeps what only it can do: drawing nodes, calling the kind in a sandbox, catching what it throws.
- Rejected: Laws in the engine's code, what a kind must respect, invisible in the graph that describes the engine; A law as a scenario, a scenario plays the whole engine; a law is a judgement on one observation, pure, that a criterion shows
- Serves: Kinds and views that can be trusted
- Applied by: Laws, Views

### The language receives the graph's values

Architecture decision · `TheLanguageReceivesTheGraph` · **held**

- Decided by: trame
- Context: The kinds and the views are the vocabulary nodes are made of, not nodes: the values they wrote (the names of kinds and of fields, zero and the empty text, a comma, the pattern of a date, the file of the lock) belonged to no node, and repeated what the graph already declared.
- Consequences: The engine gives them the graph's values through the graph they read (Lib): its algebraic structures; the lists, punctuation and dates of the decided language; positions in a file and paths of a value; the settings of the documents and the draws of the laws; the layout of a project; the language its declarations are written in; the order of versions; values with their units and texts shown visibly, in the words of the decided language. The names they share with the engine are words of the prelude (KindName, ViewName, EdgeName, PackageReport, LanguageUse, PackageField, ReleaseEdge); a kind names its own fields and edges with keysOf, another kind's with fieldsOf and edgesOf; their words are in their catalogs. A feature of Lib serves the kinds from the generation that brings it on. The catalogue of literals lists what a file of the language writes, and since g53 each such file is an error (ADR "A literal in a kind or a view is an error").
- Rejected: Kinds and views as nodes, they are what nodes are made of: the graph cannot produce its own vocabulary; Each kind importing the nodes it needs, the example's graph is not Trame's: the kinds would read a graph that is not the one they compile
- Serves: A single source of truth
- Applied by: Graph, Views

### Assembly

Function · `Assembly` · **held**

- Owner: trame
- Parameters: { line: conventions.TrameCommands, values: std/algebra.ValueTypes, layout: conventions.Layout, paths: architecture.Paths, wiring: engine.Wiring, prelude: architecture.Prelude, drivers: languages.Drivers, texts: std/algebra.Texts, messages: messages.CompilerMessages, names: conventions.LanguageNames, specifiers: std/system.NodeModuleSpecifiers, language: std/languages.TypeScript }
- Serves: A specification that runs
- Depends on: Trame's commands, Project layout, Paths, Wiring, Prelude, Drivers, Messages of the compiler, The language's names

### Compilation API

Function · `CompilationApi` · **held**

- Owner: trame
- Parameters: { values: std/algebra.ValueTypes, rank: conventions.DefaultRank, positions: engine.Positions, references: engine.References, prelude: architecture.Prelude, counts: std/algebra.Counts, sequences: std/algebra.Sequences, texts: std/algebra.Texts, punctuation: documents/language.Punctuation, ids: documents/rendering.DocumentIds, layout: conventions.Layout, uri: std/web.Uri, messages: messages.ViewMessages, pipeline: engine.ShipmentPipeline, units: documents/language.Units, line: conventions.TrameCommands }
- Serves: A specification that runs
- Depends on: Default rank, Positions, References, Prelude, Project layout, Messages of the views, A shipment's pipeline, Trame's commands

### Compiler

Function · `Compiler` · **held**

- Owner: trame
- Parameters: { encodings: std/system.NodeEncodings, specifiers: std/system.NodeModuleSpecifiers, values: std/algebra.ValueTypes, layout: conventions.Layout, severityOrder: (rule), cycles: engine.Cycles, references: engine.References, positions: engine.Positions, loader: architecture.ModuleLoader, reading: architecture.FileReading, paths: architecture.Paths, analysis: engine.StaticAnalysis, project: engine.Project, graph: engine.GraphApi, wiring: engine.Wiring, drivers: languages.Drivers, prelude: architecture.Prelude, counts: std/algebra.Counts, sequences: std/algebra.Sequences, texts: std/algebra.Texts, messages: messages.CompilerMessages, fingerprints: engine.Fingerprints, checks: signatures/seals.SealChecks, engines: engine.EngineFingerprint, runs: architecture.KeptRuns, platform: judgment/effects.PlatformEffects, packages: std/tooling.PackageSources, judged: engine.JudgedHarder, answeredByQueries: syntax.AnsweredByQueries, analyses: syntax.AnalysesOfTheEngine, captures: syntax.Captures, classing: branches.BranchClassing, code: branches.BranchesOfCode, coverage: architecture.CodeCoverage, partPublished: (rule) }
- Serves: A specification that runs
- Depends on: Project layout, Sort problems by severity, Cycles, References, Positions, Module loader, File reading, Paths, Static reading, Project, Graph, Wiring, Drivers, Prelude, Messages of the compiler, Fingerprints, The fingerprint of an engine, Runs kept, Judged harder, What a check answered by a query reads, What the engine's analyses answer, Captures, How a branch is classed, The branches of code, What the code ran

### Cycles

Function · `Cycles` · **held**

- Owner: trame
- Parameters: { search: std/algorithms.DepthFirstSearch }
- Serves: A specification that runs

### Date bundle

Function · `DateBundle` · **held**

- Owner: trame
- Parameters: { line: conventions.TrameCommands, relaunch: engine.Relaunched, clock: architecture.Clock, exitStatus: std/system.ExitStatus, messages: messages.OutputMessages }
- Serves: A specification that runs
- Depends on: Trame's commands, The engine started again, Clock, Messages of the outputs

### The fingerprint of an engine

Function · `EngineFingerprint` · **held**

- Owner: trame
- Parameters: { layout: conventions.Layout, advancement: generations.Advancement, language: std/languages.TypeScript, project: engine.Project, reading: architecture.FileReading, paths: architecture.Paths, hashing: architecture.Hashing, sha256: std/algorithms.Sha256, encodings: std/system.NodeEncodings, fingerprint: engine.Fingerprint, json: std/text.JsonFormatting, sequences: std/algebra.Sequences, texts: std/algebra.Texts, values: std/algebra.ValueTypes }
- Serves: A specification that runs
- Depends on: Project layout, What an advance assembles, Project, File reading, Paths, Hashing, Length of a fingerprint

### Fingerprints

Function · `Fingerprints` · **held**

- Owner: trame
- Parameters: { hash: std/algorithms.MultiplicativeHash, ecma: std/ecmascript.EcmaScript, values: std/algebra.ValueTypes, texts: std/algebra.Texts }
- Constants: { radix: { value: 16, meaning: Hexadecimal: how a fingerprint is written }, digits: { value: 8, meaning: Eight digits: the 32 bits of the hash, padded on the left }, pad: { value: 0, meaning: What pads them on the left } }
- Serves: A specification that runs

### A measure in a fresh process

Function · `FreshMeasure` · **held**

- Owner: trame
- Parameters: { line: conventions.TrameCommands, relaunch: engine.Relaunched, exitStatus: std/system.ExitStatus, messages: messages.OutputMessages }
- Serves: A specification that runs
- Depends on: Trame's commands, The engine started again, Messages of the outputs

### Pseudo-random generator

Function · `Generator` · **held**

- Owner: trame
- Parameters: { mulberry: std/algorithms.Mulberry32, hash: std/algorithms.MultiplicativeHash, ecma: std/ecmascript.EcmaScript, counts: std/algebra.Counts }
- Serves: A specification that runs

### Graph

Function · `GraphApi` · **held**

- Owner: trame
- Parameters: { prelude: architecture.Prelude, syntax: std/engine.ReferenceSyntax, counts: std/algebra.Counts, sequences: std/algebra.Sequences, texts: std/algebra.Texts, messages: messages.CompilerMessages, values: std/algebra.ValueTypes, lists: documents/language.Lists, dates: documents/language.Dates, punctuation: documents/language.Punctuation, positions: engine.Positions, references: engine.References, iso: std/measures.Iso8601, file: std/text.TextFile, settings: documents.LanguageSettings, generator: engine.Generator, structureDraws: product.StructureDraws, layout: conventions.Layout, typescript: std/languages.TypeScript, versions: packages.VersionOrder, units: documents/language.Units, visible: documents.VisibleText, fingerprints: engine.Fingerprints }
- Serves: A specification that runs
- Depends on: Prelude, Messages of the compiler, Positions, References, Settings of the documents, Pseudo-random generator, Values drawn by the laws of a structure, Project layout, Order of versions, Visible text, Fingerprints

### Judged harder

Function · `JudgedHarder` · **held**

- Owner: trame
- Parameters: { severityOrder: (rule), messages: messages.CompilerMessages }
- Serves: A specification that runs
- Depends on: Sort problems by severity, Messages of the compiler

### Laws

Function · `Laws` · **held**

- Owner: trame
- Parameters: { kept: architecture.KeptResults, drivers: languages.Drivers, preludeApi: conventions.PreludeApi, specifiers: std/system.NodeModuleSpecifiers, layout: conventions.Layout, samples: product.SampleCount, claimSets: product.ClaimSets, generator: engine.Generator, owners: product.SampledOwners, sampled: product.SampledValues, iso: std/measures.Iso8601, references: engine.References, reading: architecture.FileReading, paths: architecture.Paths, project: engine.Project, graph: engine.GraphApi, prelude: architecture.Prelude, names: conventions.LanguageNames, counts: std/algebra.Counts, sequences: std/algebra.Sequences, texts: std/algebra.Texts, messages: messages.LawMessages, declaration: (rule), answers: (rule), owned: (rule), coded: (rule), evidence: (rule), same: (rule), orderFree: (rule), closed: (rule) }
- Serves: A specification that runs
- Depends on: Results kept, Drivers, The prelude's public API, Project layout, Nodes drawn per kind, Claim sets, Pseudo-random generator, Owners drawn at random, Values drawn by the laws, References, File reading, Paths, Project, Graph, Prelude, The language's names, Messages of the laws, Complete declaration, Answers without crashing, A blocking hole has an owner, A hole says what is wrong by its code, Without evidence, the status is unknown, Same input, same answer, The resolution does not depend on the order, The resolution returns only what it is given

### Lock

Function · `Lock` · **held**

- Owner: trame
- Parameters: { encodings: std/system.NodeEncodings, layout: conventions.Layout, json: std/text.JsonFormatting, textFile: std/text.TextFile, references: engine.References, codeSpan: documents/markdown.CodeSpan, reading: architecture.FileReading, paths: architecture.Paths, prelude: architecture.Prelude, messages: messages.OutputMessages }
- Serves: A single source of truth
- Depends on: Project layout, References, File reading, Paths, Prelude, Messages of the outputs

### Machine outputs

Function · `MachineOutputs` · **held**

- Owner: trame
- Parameters: { values: std/algebra.ValueTypes, json: std/text.JsonFormatting, positions: engine.Positions, prelude: architecture.Prelude, counts: std/algebra.Counts, messages: messages.OutputMessages }
- Serves: A single source of truth
- Depends on: Positions, Prelude, Messages of the outputs

### Where the packages a project reads lie

Function · `PackagesWhereTheyLie` · **held**

- Owner: trame
- Parameters: { project: engine.Project, reading: architecture.FileReading, paths: architecture.Paths, layout: conventions.Layout, reads: architecture.ProjectsRead }
- Serves: A specification that runs
- Depends on: Project, File reading, Paths, Project layout, What a project reads besides its libraries

### Payload

Function · `PayloadBuilder` · **held**

- Owner: trame
- Parameters: { layout: conventions.Layout, candidateDates: product.CandidateDates, history: engine.PageHistory, iso: std/measures.Iso8601, clock: architecture.Clock, machine: engine.MachineOutputs, views: engine.Views, language: messages.Language, texts: std/algebra.Texts, values: std/algebra.ValueTypes, counts: std/algebra.Counts, sequences: std/algebra.Sequences }
- Serves: A specification that runs
- Depends on: Project layout, Candidate dates, The days of history a page offers, Clock, Machine outputs, Views, Language

### Positions

Function · `Positions` · **held**

- Owner: trame
- Parameters: { gnu: std/text.GnuPositions, typeScriptApi: standards.TypeScriptApi }
- Serves: A specification that runs
- Depends on: TypeScript compiler API

### Project

Function · `Project` · **held**

- Owner: trame
- Parameters: { encodings: std/system.NodeEncodings, values: std/algebra.ValueTypes, layout: conventions.Layout, reading: architecture.FileReading, paths: architecture.Paths, pin: generations.EnginePin, prelude: architecture.Prelude, names: conventions.LanguageNames, specifiers: std/system.NodeModuleSpecifiers, language: std/languages.TypeScript }
- Serves: A specification that runs
- Depends on: Project layout, File reading, Paths, The engine a project runs, Prelude, The language's names

### The runs of a project

Function · `ProjectRuns` · **held**

- Owner: trame
- Parameters: { reading: architecture.FileReading, paths: architecture.Paths, hashing: architecture.Hashing, sha256: std/algorithms.Sha256, encodings: std/system.NodeEncodings, scope: engine.KeptRunsScope, store: architecture.RunStore }
- Serves: A specification that runs
- Implements: Runs kept
- Depends on: File reading, Paths, Hashing, What tells a project's runs apart, Where runs are kept

### References

Function · `References` · **held**

- Owner: trame
- Parameters: { syntax: std/engine.ReferenceSyntax, libraryOf: (rule), values: std/algebra.ValueTypes }
- Serves: A specification that runs
- Depends on: What belongs to a library

### The engine started again

Function · `Relaunched` · **held**

- Owner: trame
- Parameters: { encodings: std/system.NodeEncodings, events: std/system.NodeEvents, currentProcess: architecture.Process, texts: std/algebra.Texts }
- Serves: A specification that runs
- Depends on: Process

### A shipment's pipeline

Function · `ShipmentPipeline` · **held**

- Owner: trame
- Parameters: { sequences: std/algebra.Sequences, values: std/algebra.ValueTypes, messages: messages.CommandMessages }
- Serves: A specification that runs
- Depends on: Messages of the commands

### Static reading

Function · `StaticAnalysis` · **held**

- Owner: trame
- Parameters: { specifiers: std/system.NodeModuleSpecifiers, syntax: std/typescript.TypeScriptSyntax, references: engine.References, file: std/text.TextFile, options: engine.TypeScriptOptions, ts: architecture.TypeScriptCompiler, check: architecture.TypeChecking, kept: architecture.KeptResults, readings: architecture.ReadingStore, code: {  }, hashing: architecture.Hashing, sha256: std/algorithms.Sha256, encodings: std/system.NodeEncodings, paths: architecture.Paths, positions: engine.Positions, docComment: conventions.DocComment, counts: std/algebra.Counts, sequences: std/algebra.Sequences, texts: std/algebra.Texts, messages: messages.CompilerMessages, textAsCode: std/ecmascript.TextAsCode, libraries: std/languages.TypeScriptLibraries, prelude: conventions.PreludeApi, running: architecture.Prelude }
- Constants: { commandDepth: { value: 3, meaning: How deep the type of a cast is searched for a command: itself, a member or what a function gives, and one step further }, shapeDepth: { value: 4, meaning: How deep a type is read by its structure (B3): its members, theirs, and two steps further; deeper, it is named } }
- Serves: A specification that runs
- Depends on: References, Options of the static reading, TypeScript compiler, Type checking, Results kept, Where readings are kept, Hashing, Paths, Positions, Documentation comment, Messages of the compiler, The prelude's public API, Prelude

### Views

Function · `Views` · **held**

- Owner: trame
- Parameters: { drivers: languages.Drivers, rank: conventions.DefaultRank, groupOrder: conventions.ViewGroupOrder, ids: documents/rendering.DocumentIds, uri: std/web.Uri, layout: conventions.Layout, loader: architecture.ModuleLoader, reading: architecture.FileReading, paths: architecture.Paths, prelude: architecture.Prelude, project: engine.Project, output: messages.OutputMessages, messages: messages.ViewMessages, declaration: (rule), answers: (rule), same: (rule), serial: (rule) }
- Serves: A specification that runs
- Depends on: Drivers, Default rank, Order of the view groups, Project layout, Module loader, File reading, Paths, Prelude, Project, Messages of the outputs, Messages of the views, Complete declaration of a view, Answers without crashing, Same input, same answer, Produces only the intermediate format

### Watching a project

Function · `Watching` · **held**

- Owner: trame
- Parameters: { reading: architecture.FileReading, paths: architecture.Paths, layout: conventions.Layout, project: engine.Project, leftovers: engine.EditorLeftovers, texts: std/algebra.Texts }
- Serves: A specification that runs
- Depends on: File reading, Paths, Project layout, Project, Files an editor leaves

### Wiring

Function · `Wiring` · **held**

- Owner: trame
- Parameters: { steps: conventions.StepNames, references: std/engine.ReferenceSyntax, values: std/algebra.ValueTypes, layout: conventions.Layout, paths: architecture.Paths, prelude: architecture.Prelude, drivers: languages.Drivers, sequences: std/algebra.Sequences, texts: std/algebra.Texts, messages: messages.CompilerMessages, fingerprints: engine.Fingerprints }
- Serves: A specification that runs
- Depends on: Names of steps, Project layout, Paths, Prelude, Drivers, Messages of the compiler, Fingerprints

## Trame · Generations

### Accept a candidate

Requirement · `AcceptCandidate` · **held**

- Owner: trame
- Refines: A specification that runs

### What an advance assembles

Decision · `Advancement`

- Decided by: trame
- Value: { component: TrameCli, environment: Local, terminal: terminal.txt, saves: { reference: reference, candidate: candidate, second: second }, shown: 12 }

### The engine a project runs

Decision · `EnginePin`

- Decided by: trame
- Value: { key: engine }
- Rejected: The last generation, whatever it is, a project could neither stay on a generation nor go back to one; An npm package per generation, a registry to publish to, and a version beside the generation's number, for one project today; The candidate, run as it is, an engine that no advance accepted

### Generations that share the language

Decision · `LanguageSharing`

- Decided by: trame
- Value: { oldest: 1, newest: 1, view: index }
- Rejected: A copy of the language in every generation, a generation could then compile only its own graph: it would share no registry with today's projects; Replaying every generation, a minute each, at every advance

### Releases of the engine

Decision · `Releases`

- Decided by: trame
- Value: { module: releases, kind: release, prefix: G, owner: trame }
- Rejected: The history in the README, written by hand, and it drifted from the generations; A file of records beside the generations, data the graph would not hold, and no view could show

### What a candidate needs to be accepted

Acceptance criteria · `AcceptCandidateCriteria` · **held**

- Owner: trame
- Accepts: Accept a candidate

### Records of the releases

Function · `ReleaseRecords` · **held**

- Owner: trame
- Parameters: { releases: generations.Releases, syntax: std/typescript.TypeScriptSyntax, references: std/engine.ReferenceSyntax, positions: std/text.GnuPositions, doc: std/typescript.DocBlock, title: std/typescript.ModuleTitle, comment: std/typescript.LineComment, imports: std/typescript.NamedImport, exported: std/typescript.ExportDeclaration, constant: std/typescript.ConstDeclaration, call: std/typescript.Call, object: std/typescript.ObjectBlock, property: std/typescript.Property, text: std/typescript.StringLiteral, list: std/typescript.InlineArray, texts: std/algebra.Texts, values: std/algebra.ValueTypes }
- Serves: A specification that runs
- Depends on: Releases of the engine

## Trame · Languages

### What a writer writes is read back before it is written

Architecture decision · `ReadBackWhatIsWritten` · **held**

- Decided by: trame
- Context: A writer composes syntax elements whose examples are checked one by one; a program is more than its pieces, and a value badly escaped changes meaning silently.
- Consequences: Each language has its module (how Trame reads it, what Trame writes in it); languages binds them in Drivers, which reads back every file a writer gives before it reaches the disk. The page reads back its style and itself before it is given; a browser forgives what it cannot parse, so no one would see the fault.
- Rejected: Trusting the writer, a broken program would be found when it runs, an escaped value perhaps never
- Serves: A specification that runs
- Applied by: Drivers

### Drivers

Function · `Drivers` · **held**

- Owner: trame
- Parameters: { reader: syntax.SyntaxReader, checks: syntax.BodyChecks, graph: std/languages.TypeScript, sheets: std/languages.CssStyleSheets, typeScriptWriter: typescript.TypeScriptWriter, terraform: terraform.Terraform, modules: terraform.TerraformModules, terraformWriter: terraform.TerraformWriter, terraformChecks: terraform.TerraformChecks, loader: architecture.ModuleLoader, reading: architecture.FileReading, paths: architecture.Paths, values: std/algebra.ValueTypes, gnu: std/text.GnuPositions, messages: messages.DriverMessages }
- Serves: A specification that runs
- Depends on: Syntax reader, Checks of a body, TypeScript writer, Terraform, Terraform modules, Terraform writer, Checks of a Terraform module, Module loader, File reading, Paths, Messages of the drivers

## Trame · Laws

### Kinds and views that can be trusted

Goal · `TrustedExtensions`

- Owner: trame

### Answers without crashing

Requirement · `AnswersWithoutCrashing` · **held**

- Owner: trame
- Refines: Kinds and views that can be trusted

### A blocking hole has an owner

Requirement · `BlockingHoleHasOwner` · **held**

- Owner: trame
- Refines: Kinds and views that can be trusted

### The resolution returns only what it is given

Requirement · `ClosedResolution` · **held**

- Owner: trame
- Refines: Kinds and views that can be trusted

### Complete declaration

Requirement · `CompleteDeclaration` · **held**

- Owner: trame
- Parameters: { counts: std/algebra.Counts }
- Refines: Kinds and views that can be trusted

### Complete declaration of a view

Requirement · `CompleteViewDeclaration` · **held**

- Owner: trame
- Refines: Kinds and views that can be trusted

### A hole says what is wrong by its code

Requirement · `HoleHasCode` · **held**

- Owner: trame
- Parameters: { values: std/algebra.ValueTypes, counts: std/algebra.Counts }
- Refines: Kinds and views that can be trusted

### Produces only the intermediate format

Requirement · `IntermediateFormatOnly` · **held**

- Owner: trame
- Refines: Kinds and views that can be trusted

### The resolution does not depend on the order

Requirement · `OrderFree` · **held**

- Owner: trame
- Parameters: { same: (rule) }
- Refines: Same input, same answer
- Depends on: Same input, same answer

### Same input, same answer

Requirement · `SameInputSameAnswer` · **held**

- Owner: trame
- Parameters: { counts: std/algebra.Counts }
- Refines: Kinds and views that can be trusted

### Without evidence, the status is unknown

Requirement · `UnknownWithoutEvidence` · **held**

- Owner: trame
- Refines: Kinds and views that can be trusted

### Criteria of the answers without crashing

Acceptance criteria · `AnswersWithoutCrashingCriteria` · **held**

- Owner: trame
- Accepts: Answers without crashing

### Criteria of the owner of a blocking hole

Acceptance criteria · `BlockingHoleHasOwnerCriteria` · **held**

- Owner: trame
- Accepts: A blocking hole has an owner

### Criteria of the closed resolution

Acceptance criteria · `ClosedResolutionCriteria` · **held**

- Owner: trame
- Accepts: The resolution returns only what it is given

### Criteria of the complete declaration

Acceptance criteria · `CompleteDeclarationCriteria` · **held**

- Owner: trame
- Accepts: Complete declaration

### Criteria of the declaration of a view

Acceptance criteria · `CompleteViewDeclarationCriteria` · **held**

- Owner: trame
- Accepts: Complete declaration of a view

### Criteria of the code of a hole

Acceptance criteria · `HoleHasCodeCriteria` · **held**

- Owner: trame
- Accepts: A hole says what is wrong by its code

### Criteria of the intermediate format

Acceptance criteria · `IntermediateFormatOnlyCriteria` · **held**

- Owner: trame
- Accepts: Produces only the intermediate format

### Criteria of the resolution in any order

Acceptance criteria · `OrderFreeCriteria` · **held**

- Owner: trame
- Accepts: The resolution does not depend on the order

### Criteria of the same answer

Acceptance criteria · `SameInputSameAnswerCriteria` · **held**

- Owner: trame
- Accepts: Same input, same answer

### Criteria of the status without evidence

Acceptance criteria · `UnknownWithoutEvidenceCriteria` · **held**

- Owner: trame
- Accepts: Without evidence, the status is unknown

## Trame · Libraries

### What belongs to a library

Requirement · `LibraryOfAModule` · **held**

- Owner: trame
- Parameters: { counts: std/algebra.Counts }
- Refines: What is generic is written once

### A release is settled

Requirement · `ReleaseIsSettled` · **held**

- Owner: trame
- Parameters: { counts: std/algebra.Counts }
- Refines: What is generic is written once

### Names of a library's releases

Decision · `LibraryReleaseNames`

- Decided by: trame
- Value: { prefix: R, joint: _ }

### Criteria of what belongs to a library

Acceptance criteria · `LibraryOfAModuleCriteria` · **held**

- Owner: trame
- Accepts: What belongs to a library

### Criteria of a settled release

Acceptance criteria · `ReleaseIsSettledCriteria` · **held**

- Owner: trame
- Accepts: A release is settled

## Trame · Messages

### Language

Decision · `Language`

- Decided by: trame
- Value: { tag: en-GB }
- Rejected: French, the language of the first generations; the workspace and its documents moved to English; Several languages at once, nothing asks for it yet: each catalog is written in one language, and a second one would be a second set of catalogs

### A catalog counts in its language

Architecture decision · `CountsInTheLanguage` · **held**

- Decided by: trame
- Context: The catalogs counted with a helper of the prelude that took the English rule (one, otherwise the noun and an s), joined lists with an English and, and wrote dates in English when nobody said a language: a catalog in another language could not count, and the prelude, meant for every language, spoke one.
- Consequences: A catalog that counts receives the decided language and counts by its plural rules (CLDR, through the platform's Intl), with the forms it writes for each category (one, other, and few or many where a language has them); a catalog of the language written in a file says the language it is written in; lists are joined by Lists, in the decided language; the prelude takes a language wherever it writes words, and has none of its own. The page speaks the decided language until a payload says another.
- Rejected: The English rule in the prelude, a catalog in French or in Polish would count wrongly; A plural made by adding an s, irregular nouns, and every other language
- Serves: A single source of truth
- Applied by: Messages of the compiler, Messages of the views, Messages of the commands, Messages of the scenarios, Messages of an advance

### Messages of an advance

Message catalog · `AdvanceMessages`

- Owner: trame
- Parameters: { language: messages.Language }
- Written in: Language
- Depends on: Language

### Messages of the commands

Message catalog · `CommandMessages`

- Owner: trame
- Parameters: { language: messages.Language }
- Written in: Language
- Depends on: Language

### Messages of the compiler

Message catalog · `CompilerMessages`

- Owner: trame
- Parameters: { language: messages.Language, lists: documents/language.Lists }
- Written in: Language
- Depends on: Language

### Messages of the drivers

Message catalog · `DriverMessages`

- Owner: trame
- Written in: Language

### Words of Trame's views

Message catalog · `EngineViewWords`

- Owner: trame
- Written in: Language

### Words of the kinds

Message catalog · `KindWords`

- Owner: trame
- Written in: Language

### Messages of the laws

Message catalog · `LawMessages`

- Owner: trame
- Written in: Language

### Messages of the outputs

Message catalog · `OutputMessages`

- Owner: trame
- Written in: Language

### Messages of the platform

Message catalog · `PlatformMessages`

- Owner: trame
- Written in: Language

### Messages of the scenarios

Message catalog · `ScenarioMessages`

- Owner: trame
- Parameters: { language: messages.Language }
- Written in: Language
- Depends on: Language

### Messages of the views

Message catalog · `ViewMessages`

- Owner: trame
- Parameters: { language: messages.Language }
- Written in: Language
- Depends on: Language

### Words of the views

Message catalog · `ViewWords`

- Owner: trame
- Written in: Language

## Trame · Packages

### npm's clean install

Standard · `NpmCleanInstall`

- Maintained by: trame
- Source: npm documentation: npm ci
- Address: https://docs.npmjs.com/cli/commands/npm-ci
- Constants: { ci: { value: ci, meaning: Installs the packages the lockfile names, as it names them, and writes neither the manifest nor the lockfile } }
- Serves: A single source of truth

### npm's lockfile

Standard · `NpmLockfile`

- Maintained by: trame
- Source: npm documentation: package-lock.json (lockfileVersion 3: packages, the root project under the key "")
- Address: https://docs.npmjs.com/cli/configuring-npm/package-lock-json#packages
- Constants: { packages: { value: packages, meaning: What was installed, by its place: the project's own under the empty key }, root: { value: , meaning: The key of the project itself among the packages installed } }
- Serves: A single source of truth

### Audit of the packages

Decision · `PackageAudit`

- Decided by: trame
- Value: { evidence: packages, counted: moderate, high, critical }
- Rejected: Every severity, a low advisory would make the page red for what no one can act on; A report in a file of its own, the packages could not read it: the evidence reaches them

### Order of versions

Function · `VersionOrder` · **held**

- Owner: trame
- Parameters: { semver: std/measures.SemanticVersioning, counts: std/algebra.Counts }
- Serves: A single source of truth

### Grammar of Bash

Package · `BashGrammar` · **held**

- Owner: trame
- Name: tree-sitter-bash
- Version: 0.25.1
- In the registry: https://www.npmjs.com/package/tree-sitter-bash
- What it may do: 

### The library of continuous integration

Package · `ContinuousIntegration`

- Owner: trame
- Name: ci
- Version: 0.16.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ci/releases/0.16.0
- Serves: A single source of truth

### Grammar of CSS

Package · `CssGrammar` · **held**

- Owner: trame
- Name: tree-sitter-css
- Version: 0.25.0
- In the registry: https://www.npmjs.com/package/tree-sitter-css
- What it may do: 

### The renderers of documents

Package · `DocumentRenderers`

- Owner: trame
- Name: documents
- Version: 0.9.0
- How it joins the graph: library
- Where it comes from: path
- Its path: libs/documents/releases/0.9.0
- Serves: A single source of truth

### esbuild

Package · `EsbuildPackage` · **held**

- Owner: trame
- Name: esbuild
- Version: 0.28.2
- In the registry: https://www.npmjs.com/package/esbuild
- What it may do: read, write, process

### The commands every project runs

Package · `GenericCommands`

- Owner: trame
- Name: commands
- Version: 0.10.0
- How it joins the graph: library
- Where it comes from: path
- Its path: libs/commands/releases/0.10.0
- Serves: A single source of truth

### Grammar of HCL

Package · `HclGrammar` · **held**

- Owner: trame
- Name: @tree-sitter-grammars/tree-sitter-hcl
- Version: 1.2.0
- In the registry: https://www.npmjs.com/package/@tree-sitter-grammars/tree-sitter-hcl
- What it may do: 

### Grammar of HTML

Package · `HtmlGrammar` · **held**

- Owner: trame
- Name: tree-sitter-html
- Version: 0.23.2
- In the registry: https://www.npmjs.com/package/tree-sitter-html
- What it may do: 

### The judgment

Package · `Judgment`

- Owner: trame
- Name: judgment
- Version: 0.8.0
- How it joins the graph: library
- Where it comes from: path
- Its path: libs/judgment/releases/0.8.0
- Serves: A single source of truth

### The questions of the machine

Package · `Machine`

- Owner: trame
- Name: machine
- Version: 0.2.0
- How it joins the graph: library
- Where it comes from: path
- Its path: libs/machine/releases/0.2.0
- Serves: A single source of truth

### Types of Node.js

Package · `NodeTypes` · **held**

- Owner: trame
- Name: @types/node
- Version: 22.20.5
- In the registry: https://www.npmjs.com/package/@types/node
- Held below: 23.0.0
- Because: the declarations follow the Node.js that runs the engine, version 22: those of a later Node would let the code use what this one does not have
- What it may do: 

### npm

Package · `NpmLibrary`

- Owner: trame
- Name: npm
- Version: 0.4.0
- How it joins the graph: library
- Where it comes from: path
- Its path: libs/npm/releases/0.4.0
- Serves: A single source of truth

### The people of the repository

Package · `People`

- Owner: trame
- Name: team
- Version: 0.4.0
- How it joins the graph: library
- Where it comes from: path
- Its path: libs/team/releases/0.4.0
- Serves: A single source of truth

### The signatures

Package · `SignaturesLibrary`

- Owner: trame
- Name: signatures
- Version: 0.3.0
- How it joins the graph: library
- Where it comes from: path
- Its path: libs/signatures/releases/0.3.0
- Serves: A single source of truth

### The standard library

Package · `StandardLibrary`

- Owner: trame
- Name: std
- Version: 0.53.0
- How it joins the graph: library
- Where it comes from: path
- Its path: std/releases/0.53.0
- Serves: A single source of truth

### tsx

Package · `TsxPackage` · **held**

- Owner: trame
- Name: tsx
- Version: 4.23.15
- In the registry: https://www.npmjs.com/package/tsx
- What it may do: read, execution

### Grammar of TypeScript

Package · `TypeScriptGrammar` · **held**

- Owner: trame
- Name: tree-sitter-typescript
- Version: 0.23.2
- In the registry: https://www.npmjs.com/package/tree-sitter-typescript
- What it may do: 

### TypeScript

Package · `TypeScriptPackage` · **held**

- Owner: trame
- Name: typescript
- Version: 6.0.3
- In the registry: https://www.npmjs.com/package/typescript
- Held below: 7.0.0
- Because: TypeScript 7 is the compiler rewritten in Go: its package no longer gives the JavaScript API the engine reads the declarations with (a program, its type checker, its comments), only an unstable one
- What it may do: read

### TypeScript 7

Package · `TypeScriptSevenPackage` · **held**

- Owner: trame
- Name: typescript
- Version: 7.1.1-rc
- Installed as: typescript7
- In the registry: https://www.npmjs.com/package/typescript
- What it may do: read, process

### web-tree-sitter

Package · `WebTreeSitterPackage` · **held**

- Owner: trame
- Name: web-tree-sitter
- Version: 0.27.1
- In the registry: https://www.npmjs.com/package/web-tree-sitter
- What it may do: read, execution

### Grammar of YAML

Package · `YamlGrammar` · **held**

- Owner: trame
- Name: @tree-sitter-grammars/tree-sitter-yaml
- Version: 0.7.1
- In the registry: https://www.npmjs.com/package/@tree-sitter-grammars/tree-sitter-yaml
- What it may do: 

## Trame · The page

### Bundle of the page

Decision · `PageBundle`

- Decided by: trame
- Value: { format: esm, target: es2022, legalComments: none, charset: utf8, loader: ts, program: { plugin: trame-program, relative: ^\.\.?/ } }

### The page's program

Decision · `PageProgram`

- Decided by: trame
- Value: { component: documents/browser.PageApp }

### The page is the library's

Architecture decision · `ThePageIsTheLibrarys` · **held**

- Decided by: trame
- Context: The page was Trame's: a project could not make its own, nor change its look but by amending Trame's graph. Its HTML, its CSS and its program read nothing of the engine's but the intermediate format and what the page decides.
- Consequences: Page and the page's program are libs/documents'; the engine assembles the program from each project's graph for its environment of a browser, bundles it and gives it to Page, with the program's name, the graph packed, its title. A project chooses what the program runs on (trame init takes the library's composition); no generation freezes a page of its own.
- Rejected: The page left in Trame, the commands that write it (export, dev) could not leave the engine; The engine writing the whole page through its API, the page's look would stay out of reach of the projects
- Serves: A specification that runs
- Applied by: How the engine makes a page

### How the engine makes a page

Technical choice · `PageMadeOnTheMachine` · **held**

- Decided by: trame
- Context: The page's style sheets are files of libs/documents, which its versions carry; the graph a page carries is packed as the browser unpacks it.
- In: Local, Test
- Serves: A technology is changed in one node

## Trame · Platform

### Where the engine's own files are

Decision · `EngineFiles`

- Decided by: trame
- Value: { prelude: ../../../trame/internal, preludeExtension: .ts, root: ../../../ }

### Example project

Decision · `ExampleRoot`

- Decided by: trame
- Value: examples/reservations

### Lines shown on an exit in test

Decision · `LinesOnExit`

- Decided by: trame
- Value: 3

### Where the local registry is

Decision · `LocalRegistryPlace`

- Decided by: trame
- Value: { directory: .trame/registry }
- Rejected: A directory of the repository, kept in git, each version would be there twice, in its library's releases and in the registry; npm's own cache, npm owns it and empties it; a version published here must stay

### Temporary directories in memory

Decision · `MemoryTemporary`

- Decided by: trame
- Value: { prefix: .scenario- }

### Day of the scenarios

Decision · `TestDay`

- Decided by: trame
- Value: 2026-10-30

### Time of the scenarios

Decision · `TestTime`

- Decided by: trame
- Value: 08:00:00.000Z

### Runner of TypeScript

Decision · `TypeScriptRunner`

- Decided by: trame
- Value: tsx

### What the scenarios run is measured by V8

Architecture decision · `MeasuredByV8OnTheMachine` · **held**

- Decided by: trame
- Context: The scenarios of a project run in the engine's process, on Node.js, whose inspector counts each block of the code that runs (V8's precise coverage) and whose source maps lead back to the TypeScript as written; the engine's own scenarios compile projects whose own scenarios are measured inside them, and a build of a project and the engine's scenario that compiles it must find the same.
- Consequences: The engine measures with V8 (MeasuredByV8), on the machine and in its own scenarios. While V8 counts, no code of the process runs optimized (a build took twice as long, g157), and a function compiled before it counts has no counter for its blocks: a process counts from its start only when it is started to measure (since g158, the engine's measure, which trame coverage asks), and elsewhere a measure turns the counting on for itself and off after it. Each take of the counts, which starts them again from none for the whole process, adds what it counted to every measure open, so a measure inside another leaves the outer one whole. What V8 counts is the process's, and so is the state of its counting, shared by every copy of the realization through the prelude (processWide, since g165): the engine that measures Trame loads its generation's copy, Trame's scenario of this measure loads Trame's, and until g165 the second turned V8's counting off under the first when its measure closed, leaving every function compiled after it without a counter for its blocks. Each place is found through tsx's source map. A scenario plays V8's measure on a sample of two ways (CountedEachWay).
- Rejected: A process apart with NODE_V8_COVERAGE, converted by c8, two packages more, every scenario played again at each measure, nothing kept with a run; Counters written into the code as it is read (as Istanbul does), the code that runs would no longer be the code written, and every loader would have to do it
- Serves: A technology is changed in one node
- Applied by: V8's coverage, What the scenarios run is measured by V8

### The sources of the origins are chosen

Architecture decision · `OriginsChosen` · **held**

- Decided by: trame
- Context: The packages by their origin held their two strategies by name (the path, the registry) and dispatched to them: a choice made in a body, which no binding saw and no other origin could join without changing that body.
- Consequences: Each strategy answers for its origin (a word of std's PackageOrigins) as an add-on of the extension point OriginSources; a choice takes them all (EachOriginItsSource, pattern Plugin), and PackagesByOrigin asks the one whose origin a reference names. npm will be one more add-on, chosen the same way (since g155).
- Rejected: Strategies named by the dispatch, the dispatch chose them where no choice of the graph sees it; One port per origin, every user of the packages would have to know the origins
- Serves: A technology is changed in one node
- Applied by: Each origin its source, The origins of the scenarios, Packages by their origin

### A project reaches Trame from npm

Architecture decision · `ProjectsFromNpm` · **unknown**

- Decided by: trame
- Context: A project outside Trame's repository has none of its paths and no registry of a machine where Trame was published: it reaches the language and the libraries from npm, where each version is published, and an engine installed from npm starts it.
- Consequences: The engine chooses libs/npm's source of the origin npm beside the path and the local registry (EachOriginItsSource), npm's command line on the machine (NpmOnThisMachine) and Trame's names there (TrameNamesOnNpm); trame init references the language and the libraries from the origin that holds the engine, trame manifest installs them in the project's node_modules. The scenarios keep the path and the registry: npm answers only on the network.
- Rejected: A source of npm in the engine's own graph, libs/npm offers it to every project that publishes there, and keeps it with the names it publishes under; Trame's names on npm in the engine, the libraries that publish themselves could not read them: libs/npm's catalog is read by both
- Serves: A technology is changed in one node
- Applied by: Each origin its source, npm on this machine, Trame's names on npm

### One place for every engine

Function · `AcrossEngines` · **held**

- Owner: trame
- Parameters: { layout: conventions.Layout }
- Depends on: Project layout

### Example process

Function · `ExampleProcess` · **held**

- Owner: trame
- Parameters: { root: platform.ExampleRoot, paths: architecture.Paths, line: conventions.TrameCommands, events: std/system.NodeEvents, messages: messages.PlatformMessages }
- Implements: Process, Programs, Process log
- Depends on: Example project, Paths, Trame's commands, Messages of the platform

### Terminal in memory

Function · `MemoryTerminal` · **held**

- Owner: trame
- Parameters: { kept: platform.LinesOnExit, sequences: std/algebra.Sequences, messages: messages.PlatformMessages }
- Implements: Terminal, Terminal log
- Depends on: Lines shown on an exit in test, Messages of the platform

### No registry in test

Function · `NoReportsInTest` · **held**

- Owner: trame
- Implements: Reports on packages

### Stopped clock

Function · `StoppedClock` · **held**

- Owner: trame
- Parameters: { day: platform.TestDay, time: platform.TestTime, iso: std/measures.Iso8601 }
- Implements: Clock
- Depends on: Day of the scenarios, Time of the scenarios

### Checked by TypeScript 7

Implementation · `CheckedByTypeScriptSeven` · **held**

- Owner: trame
- Parameters: { configuration: std/languages.TypeScriptConfiguration, positions: engine.Positions, file: std/text.TextFile, paths: architecture.Paths }
- Implements: Type checking
- Uses: TypeScript 7, Types of Node.js
- Depends on: Positions, Paths

### Checked by TypeScript 6

Implementation · `CheckedByTypeScriptSix`

- Owner: trame
- Parameters: { ts: architecture.TypeScriptCompiler, positions: engine.Positions, file: std/text.TextFile }
- Implements: Type checking
- Depends on: TypeScript compiler, Positions

### System files, for reading

Implementation · `DiskReading` · **held**

- Owner: trame
- Implements: File reading

### Trees on disk

Implementation · `DiskTrees` · **held**

- Owner: trame
- Parameters: { diff: std/text.UnifiedDiff, node: std/system.NodeCli, events: std/system.NodeEvents }
- Implements: File trees

### System files, for writing

Implementation · `DiskWriting` · **held**

- Owner: trame
- Implements: File writing

### esbuild

Implementation · `Esbuild` · **unknown**

- Owner: trame
- Implements: Bundler
- Uses: esbuild

### Amendments in place

Implementation · `InPlaceSources` · **held**

- Owner: trame
- Parameters: { reading: architecture.FileReading, writing: architecture.FileWriting, encodings: std/system.NodeEncodings, syntax: std/typescript.TypeScriptSyntax, doc: std/typescript.DocBlock, exported: std/typescript.ExportDeclaration, constant: std/typescript.ConstDeclaration, call: std/typescript.Call, object: std/typescript.ObjectLiteral, property: std/typescript.Property, text: std/typescript.StringLiteral, list: std/typescript.InlineArray, imports: std/typescript.NamedImport, values: std/algebra.ValueTypes, texts: std/algebra.Texts, counts: std/algebra.Counts }
- Implements: Where an amendment goes
- Depends on: File reading, File writing

### Packages by their local path

Implementation · `LocalPaths` · **held**

- Owner: trame
- Parameters: { trees: architecture.FileTrees, writing: architecture.FileWriting, reading: architecture.FileReading, paths: architecture.Paths, specifiers: std/system.NodeModuleSpecifiers, sequences: std/algebra.Sequences, origins: std/tooling.PackageOrigins }
- Depends on: File trees, File writing, File reading, Paths

### Packages from the local registry

Implementation · `LocalRegistry` · **held**

- Owner: trame
- Parameters: { trees: architecture.FileTrees, writing: architecture.FileWriting, reading: architecture.FileReading, paths: architecture.Paths, place: platform.LocalRegistryPlace, npm: std/system.NpmManifest, layout: conventions.Layout, origins: std/tooling.PackageOrigins }
- Depends on: File trees, File writing, File reading, Paths, Where the local registry is, Project layout

### Files in memory, over the disk

Implementation · `MemoryFiles` · **held**

- Owner: trame
- Parameters: { paths: architecture.Paths, temporary: platform.MemoryTemporary, diff: std/text.UnifiedDiff, file: std/text.TextFile, events: std/system.NodeEvents, encodings: std/system.NodeEncodings, texts: std/algebra.Texts, counts: std/algebra.Counts, sequences: std/algebra.Sequences, values: std/algebra.ValueTypes, messages: messages.PlatformMessages }
- Implements: File reading, File writing, File trees, Write log
- Depends on: Paths, Temporary directories in memory, Messages of the platform

### Command line

Implementation · `NodeCommandLine` · **held**

- Owner: trame
- Parameters: { terminal: architecture.Terminal, exitStatus: std/system.ExitStatus, line: conventions.TrameCommands, kept: conventions.KeptCommands, messages: messages.PlatformMessages }
- Implements: Command line
- Depends on: Terminal, Trame's commands, The commands the engine keeps, Messages of the platform

### SHA-256 hashes

Implementation · `NodeHashing` · **held**

- Owner: trame
- Implements: Hashing

### Node paths

Implementation · `NodePaths` · **held**

- Owner: trame
- Implements: Paths

### Node process

Implementation · `NodeProcess` · **held**

- Owner: trame
- Parameters: { argv: std/system.NodeArguments, node: std/system.NodeCli, runner: platform.TypeScriptRunner, variables: conventions.TrameEnvironment, exit: std/system.ExitStatus, values: std/algebra.ValueTypes }
- Implements: Process
- Depends on: Runner of TypeScript, Trame's environment

### Node programs

Implementation · `NodePrograms` · **held**

- Owner: trame
- Parameters: { node: std/system.NodeCli, runner: platform.TypeScriptRunner, events: std/system.NodeEvents }
- Implements: Programs
- Depends on: Runner of TypeScript

### Node terminal

Implementation · `NodeTerminal` · **held**

- Owner: trame
- Parameters: { argv: std/system.NodeArguments, exitStatus: std/system.ExitStatus, events: std/system.NodeEvents, posix: std/system.Posix, messages: messages.PlatformMessages }
- Implements: Terminal
- Depends on: Messages of the platform

### No installer in test

Implementation · `NoInstallsInTest` · **held**

- Owner: trame
- Parameters: { exitStatus: std/system.ExitStatus, writing: architecture.FileWriting, paths: architecture.Paths, layout: conventions.Layout, lock: packages.NpmLockfile, specifiers: std/system.NodeModuleSpecifiers }
- Implements: Packages installed
- Depends on: File writing, Paths, Project layout, npm's lockfile

### npm installs

Implementation · `NpmInstall` · **held**

- Owner: trame
- Parameters: { npm: std/system.NpmCli, clean: packages.NpmCleanInstall, node: std/system.NodeCli, events: std/system.NodeEvents, exitStatus: std/system.ExitStatus }
- Implements: Packages installed
- Depends on: npm's clean install

### npm's reports

Implementation · `NpmReports` · **held**

- Owner: trame
- Parameters: { npm: std/system.NpmCli, values: std/algebra.ValueTypes, counts: std/algebra.Counts, punctuation: documents/language.Punctuation }
- Implements: Reports on packages

### Packages by their origin

Implementation · `PackagesByOrigin` · **held**

- Owner: trame
- Parameters: { sources: std/tooling.OriginSources, origins: std/tooling.PackageOrigins }

### Readings kept on disk

Implementation · `ReadingsOnDisk` · **held**

- Owner: trame
- Parameters: { layout: conventions.Layout, files: platform.EngineFiles, partition: platform.AcrossEngines, scope: engine.KeptRunsScope, encodings: std/system.NodeEncodings }
- Implements: Where readings are kept
- Depends on: Project layout, Where the engine's own files are, One place for every engine, What tells a project's runs apart

### TypeScript compiler

Implementation · `RealTypeScript` · **held**

- Owner: trame
- Implements: TypeScript compiler
- Uses: TypeScript, Types of Node.js

### Results kept in the process

Implementation · `ResultsInTheProcess` · **held**

- Owner: trame
- Implements: Results kept

### Runs kept in the process

Implementation · `RunsInTheProcess` · **held**

- Owner: trame
- Implements: Where runs are kept

### Runs kept on disk

Implementation · `RunsOnDisk` · **held**

- Owner: trame
- Parameters: { layout: conventions.Layout, files: platform.EngineFiles, partition: engine.EngineFingerprint, scope: engine.KeptRunsScope, encodings: std/system.NodeEncodings }
- Implements: Where runs are kept
- Depends on: Project layout, Where the engine's own files are, The fingerprint of an engine, What tells a project's runs apart

### System clock

Implementation · `SystemClock` · **held**

- Owner: trame
- Parameters: { iso: std/measures.Iso8601, environment: conventions.TrameEnvironment, sequences: std/algebra.Sequences }
- Implements: Clock
- Depends on: Trame's environment

### Trame's prelude

Implementation · `TramePrelude` · **held**

- Owner: trame
- Parameters: { files: platform.EngineFiles }
- Implements: Prelude
- Depends on: Where the engine's own files are

### tsx loader

Implementation · `TsxLoader` · **held**

- Owner: trame
- Parameters: { prelude: architecture.Prelude, names: conventions.LanguageNames, specifiers: std/system.NodeModuleSpecifiers, language: std/languages.TypeScript }
- Implements: Module loader
- Uses: tsx
- Depends on: Prelude, The language's names

### V8's coverage

Implementation · `V8Coverage` · **held**

- Owner: trame
- Parameters: { protocol: standards.InspectorProtocol, maps: standards.SourceMaps, text: std/text.TextFile, counts: std/algebra.Counts, sequences: std/algebra.Sequences }
- Implements: What the code ran
- Depends on: The inspector protocol, Source maps

### tree-sitter in WebAssembly

Implementation · `WebTreeSitter` · **held**

- Owner: trame
- Parameters: { messages: messages.PlatformMessages }
- Implements: Syntax trees
- Uses: web-tree-sitter, Grammar of TypeScript, Grammar of HTML, Grammar of CSS, Grammar of Bash, Grammar of YAML
- Depends on: Messages of the platform

### Amendments go in the sources

Technical choice · `AmendmentsInPlace` · **held**

- Decided by: trame
- Context: Every value the graph holds can be amended from the page or by trame amend (A4); where the amendment then goes is a choice that will change once the repository is the place work is published.
- Consequences: The amendment is a declaration in the module of the node it amends, read and built like any other; a pull request will be another realization of the same port.
- Rejected: A file of amendments apart, the amendment would sit far from the value it changes, where nobody reading the module sees it
- Chooses: Amendments in place
- In: Local, Test
- Serves: A technology is changed in one node

### The TypeScript compiler reads the declarations

Technical choice · `CompilerReadsDeclarations` · **held**

- Decided by: trame
- Context: The static analysis needs what only types say: the type argument of a decision, the documentation comment of a declaration, the module a reference points to.
- Rejected: tree-sitter alone, it sees the syntax, not the types
- Chooses: TypeScript compiler
- In: Local, Test
- Serves: A technology is changed in one node

### Each origin its source

Technical choice · `EachOriginItsSource` · **held**

- Decided by: trame
- Chooses: Packages by their local path, Packages from the local registry
- In: Local

### The engine's own files sit beside its code

Technical choice · `EngineFilesBesideCode` · **held**

- Decided by: trame
- Context: A frozen generation runs from its own directory, and reaches the shared language through links.
- Rejected: A path set in a configuration, one more value to keep in step with where the generation is
- Chooses: Trame's prelude
- In: Local, Test
- Serves: A technology is changed in one node

### esbuild bundles the page's program

Technical choice · `EsbuildBundles` · **unknown**

- Decided by: trame
- Context: The page's program is TypeScript in several modules, the graph's among them; a standalone page needs it as one script, built when the page is asked for.
- Rejected: tsc alone, it compiles but does not bundle: the page would load its modules one by one; Rollup or webpack, plugins and configuration for what esbuild does in one call
- Chooses: esbuild
- In: Local, Test
- Serves: A technology is changed in one node

### Scenarios write in memory, over the disk

Technical choice · `FilesInMemoryOverTheDisk` · **held**

- Decided by: trame
- Context: A scenario runs commands that write, then read what they wrote: a shipment rereads the evidence it recorded, a release reads the copy it froze.
- Consequences: Reading and writing are one realization in the scenarios, so that what is written is read back; the disk is never written.
- Rejected: Reading the disk, writing in memory, apart, what a command wrote could not be read back: the shipment, the release and the manifest would be verified nowhere
- Chooses: Files in memory, over the disk, No installer in test
- In: Test
- Serves: A technology is changed in one node

### Scenarios run in memory

Technical choice · `InMemoryScenarios` · **held**

- Decided by: trame
- Context: A scenario runs the described engine on the example and reads what it wrote and printed; it must give the same result every day and leave nothing behind.
- Consequences: These realizations touch nothing but the disk they read: the logs a scenario reads come with what writes them, chosen together. The disk, the processes and the server of a machine are verified by the checks the candidate runs on one.
- Rejected: A temporary directory, slower, and a scenario could read what was written only through the platform; The system clock, the documents of the example would change every day; Commands that refuse in test, the advance, the release, the manifest, the shipment and trame dev would be verified nowhere
- Chooses: Terminal in memory, Stopped clock, No registry in test, Example process
- In: Test
- Serves: A technology is changed in one node

### What the scenarios run is measured by V8

Technical choice · `MeasuredByV8` · **held**

- Decided by: trame
- Chooses: V8's coverage
- In: Local, Test

### On a machine, Node.js reads, writes and runs

Technical choice · `NodeMachine` · **held**

- Decided by: trame
- Context: What changes the world (files written, processes, the terminal, the clock) is real only on a machine; the scenarios keep it in memory.
- Consequences: Writing goes through FileWriting and FileTrees only, which the rule "Only commands write" checks; comparing trees uses GNU diff, through a process.
- Rejected: A library to compare trees, GNU diff writes the unified format the advance keeps, and is on every machine that runs it
- Chooses: System files, for reading, System files, for writing, Trees on disk, Node process, Node programs, Node terminal, System clock, npm's reports, npm installs
- In: Local
- Serves: A technology is changed in one node

### NodePlatform

Technical choice · `NodePlatform` · **held**

- Decided by: trame
- Context: The bootstrap ran on Node.js, and the tools Trame uses are npm packages that resolve the Node way: the TypeScript compiler, esbuild, tsx, the tree-sitter grammars.
- Consequences: Node's built-in modules appear only in these implementations; moving to another runtime is a new family of adapters and this choice changed, the engine untouched.
- Rejected: Deno, its module resolution and its permissions would change how every package above loads; Bun, faster to start, but the WebAssembly grammars and the TypeScript compiler were not tried on it
- Chooses: Node paths, SHA-256 hashes, Command line, Results kept in the process
- In: Local, Test
- Serves: A technology is changed in one node

### npm on this machine

Technical choice · `NpmOnThisMachine` · **unknown**

- Decided by: trame
- In: Local

### The origins of the scenarios

Technical choice · `OriginsOfTheScenarios` · **held**

- Decided by: trame
- Chooses: Packages by their local path, Packages from the local registry
- In: Test

### Each package comes from where its reference says

Technical choice · `PackagesByTheirOrigin` · **held**

- Decided by: trame
- Context: Each project names its packages by their names (E1); where a package comes from is the configuration the graph holds for each reference: a library developed beside the project is reached by its path, a version published from the registry (decided 1 November).
- Consequences: The import map leads each name to where the strategy placed the package, through a link under .trame/; npm is one more origin, the code that uses a package untouched.
- Rejected: One origin for every package of a project, a library developed beside the project and a version published elsewhere are both real cases; A link under node_modules, the TypeScript compiler refuses a module of TypeScript found there
- Chooses: Packages by their origin
- In: Local, Test
- Serves: A technology is changed in one node

### Readings are kept on disk, by the code that reads

Technical choice · `ReadingsKeptOnDisk` · **held**

- Decided by: trame
- Context: After a change to one body of the engine, a build of Trame read the example and Poselia again with TypeScript and tree-sitter: about seventy seconds of its four and a half minutes.
- Consequences: The readings are written beside the projects the scenarios compile, under their library links, as the engine's runs are; a project a scenario makes in memory keeps nothing on disk.
- Rejected: In the process in the scenarios, every build started from nothing reads again what the build before read with the same code
- Chooses: Readings kept on disk
- In: Local, Test
- Serves: A technology is changed in one node

### A run is kept while what it reads is as it was

Technical choice · `RunsByWhatTheyRead` · **held**

- Decided by: trame
- Context: A build of Trame played its scenarios 2,030 times: Poselia's eleven times, the example's thirty-six, for a hundred seconds of the hundred and forty; a shipment compiles Trame's graph a dozen times with the same code.
- Consequences: A scenario is played again only when the code it wires or a file its project reads has changed: a body or the declaration of a node changed plays again the scenarios that wire it, any other file (a kind, a helper in a module, a file of another project) all of them.
- Rejected: Playing every scenario at every compilation, the same code on the same files gives the same result; a shipment took thirty-six minutes
- Chooses: The runs of a project
- In: Local, Test
- Serves: A technology is changed in one node

### In the scenarios, runs are kept in the process

Technical choice · `RunsKeptInTheProcess` · **held**

- Decided by: trame
- Context: A scenario compiles its project again and again in memory: Poselia's scenarios were played eleven times in a build of Trame, the example's thirty-six.
- Consequences: What a scenario of a scenario's project played is found again in the process while nothing it reads has changed; the disk is never written.
- Rejected: On disk, as on a machine, a scenario must leave nothing behind
- Chooses: Runs kept in the process
- In: Test
- Serves: A technology is changed in one node

### On a machine, runs are kept on disk

Technical choice · `RunsKeptOnDisk` · **held**

- Decided by: trame
- Context: The commands of a shipment and of an advance run as separate processes, each compiling the same graph: what one played, the next can find only on disk.
- Consequences: Each project keeps its runs under .trame/runs, by engine; the oldest go. Deleting the directory loses nothing but time.
- Rejected: A server that keeps them, one more process to start, for what files under the project do
- Chooses: Runs kept on disk
- In: Local
- Serves: A technology is changed in one node

### Trame's names on npm

Technical choice · `TrameNamesOnNpm` · **unknown**

- Decided by: trame
- In: Local

### tree-sitter reads the bodies

Technical choice · `TreeSitterReads` · **held**

- Decided by: trame
- Context: Bodies are written in several languages (TypeScript, Terraform, CSS) and read alike, by one reader and the queries of each language.
- Rejected: The TypeScript compiler's API, it reads TypeScript only: every other language would need its own parser; Regular expressions, the old drivers; they missed what a grammar sees; Native tree-sitter bindings, a compiler at install time; WebAssembly runs wherever Node does
- Chooses: tree-sitter in WebAssembly
- In: Local, Test
- Serves: A technology is changed in one node

### tsx runs TypeScript

Technical choice · `TsxRuns` · **held**

- Decided by: trame
- Context: The graph, its bodies and the generations are TypeScript, run as they are written.
- Consequences: The processes the engine starts import the same runner (the decision TypeScriptRunner).
- Rejected: Compiling with tsc first, one more step, and each generation would keep JavaScript beside its sources; ts-node, slower to start than tsx, which already runs the engine
- Chooses: tsx loader
- In: Local, Test
- Serves: A technology is changed in one node

### Types checked by TypeScript 7

Technical choice · `TypesCheckedOutsideTheEngine` · **held**

- Decided by: trame
- Chooses: Checked by TypeScript 7
- In: Local, Test
- Serves: A technology is changed in one node

## Trame · Principles

### Who acts is declared

Architecture decision · `ActorsDeclared` · **held**

- Decided by: trame
- Context: An owner, a role's people and the evidence given were texts nobody checked: a typo made a new person, a team (trame) was no one in particular, and nothing could say that Claude acts for ghalaax, or a runner for whoever started it (C4).
- Consequences: The language holds the kind actor (its handle, what it is, a team's members, its identities elsewhere). The compiler checks each owner of the project's nodes against the actors its graph declares, its own and its libraries' (owner-undeclared); a role checks its people (person-undeclared); an actor declared twice must say the same thing (actor-declared-twice). A project that declares none is told once (actors-undeclared). Trame's repository declares its people once, in the library team, which every project of it imports; trame init declares whoever starts a project. Evidence given on someone's behalf comes next.
- Rejected: Composing: a vocabulary of the people, a word has no members, no identity elsewhere, and cannot say for whom it acts; Composing: the people of a role, a role says who may sign a kind of evidence; who owns a node is not a role, and a team is not a list of signatures; Owners as edges to actors, every node of every project would change its owner field at once; a text checked against the actors says the same
- Serves: A specification that runs
- Applied by: Compiler, Start a project

### An amendment sits beside the value it changes

Architecture decision · `AmendmentsBesideTheirValue` · **held**

- Decided by: trame
- Context: Every value of the graph can be amended from the page or the command line (A4); where the amendment goes decides who sees it.
- Consequences: Where amendments go is the port Amendments: in the sources now; once the repository is where work is published, another realization.
- Rejected: A file of amendments apart, the amendment would sit far from the value it changes, where nobody reading the module sees it
- Serves: A single source of truth
- Applied by: Amendments go in the sources

### A change to a node is a claim

Architecture decision · `ChangesAreClaims` · **held**

- Decided by: trame
- Context: Several people change the same decision: support asks for a longer period while legal caps it.
- Consequences: The compiler detects overlaps, always records them, and applies what the kind settles; the settlement names the nodes it read. It never depends on the value it settles, nor on the order of the claims.
- Rejected: The most recent wins, it hides disagreements; a kind may choose it where it makes sense
- Serves: A single source of truth
- Applied by: Compiler, Laws

### Trame runs the commands libraries offer

Architecture decision · `CommandsFromLibraries` · **unknown**

- Decided by: trame
- Context: Pull requests and propagations were done by hand, differently each time; the engine's commands reached its modules, out of every project's reach.
- Consequences: A command a library offers changes with a release of the library; Trame's settings stay Trame's decisions. Chosen in Local, plan asks for no environment.
- Rejected: Commands of Trame's own, any project of a repository opens pull requests and plans a build: written once, chosen by each
- Serves: What is generic is written once
- Applied by: The commands Trame takes from std, The commands Trame takes from libs/commands

### The data a product carries is a dataset

Architecture decision · `DataAsDatasets` · **held**

- Decided by: trame
- Context: An app carries content written by some and checked by others, in several languages: as nodes, each pose would have been code; as loose files, nothing would check a row, say which text lacks a language, or know that a validated row has changed since.
- Consequences: A dataset (kind dataset) holds its rows as a typed value, so the TypeScript compiler checks each row against its type; its rules run on each row at every build, and a broken one is an error naming the row; a text in several languages is an object keyed by the languages offered, and each must be there. A review is dated evidence on the dataset (the row, the language, who, and the fingerprint of what was seen): it holds while the row, in that language, still has that fingerprint, which the engine gives the kinds (lib.fingerprint). The dataset's status is held when every row is approved in every language. Wired as a dependency, it gives its rows, frozen into the program like any value.
- Rejected: A node per row, content would be code, and a person who checks a text would read the graph; JSON files read by the engine, no type checks the rows; TypeScript does for typed rows, and the same rules can check a downloaded update; A review as a field of the row, the content would change when it is reviewed, and the fingerprint with it
- Serves: A single source of truth
- Applied by: Fingerprints, Graph

### A product is delivered by a node of the graph

Architecture decision · `DeliveredByTheGraph` · **held**

- Decided by: trame
- Context: An application is opened in a browser, then installed on phones: the steps from the graph to what people open (assemble, bundle, wrap in a document, then a web application and Capacitor) were nowhere, and each product would have written them in a script.
- Consequences: The first target is a page a browser opens as it is: the component is assembled for its environment as trame assemble does, its program bundled with the page's bundler settings, its style sheets written after the variables they use, in one document with its language and its title. A delivery is refused while the graph is in error; its component must run in its environment.
- Rejected: A script beside the graph, each product would write its own, and nothing would say what reaches people; The page Trame writes for its graph, it carries a compiled graph and its explorer: a product's page carries the product
- Serves: A specification that runs
- Applied by: Deliver, Style of a delivered page

### The engine: a graph like any product's

Architecture decision · `EngineLayer` · **held**

- Decided by: trame
- Context: The engine follows the rules it imposes on products, or those rules are not credible.
- Consequences: The engine is a component (TrameCli) whose commands are entry points; its bodies pass the same checks as a product's; three architecture rules hold at every build.
- Serves: A specification that runs
- Applied by: Trame on the command line, Rendering does not read the graph, Only commands write, Effects come from the vocabulary

### The engine is a provider, for Trame too

Architecture decision · `EngineProvidesForTrame` · **unknown**

- Decided by: trame
- Context: Trame is the engine's home: its own commands could reach the engine's modules directly, which a project's command cannot.
- Consequences: What Trame's commands and std's languages reach of the engine is what any project's reach: the API the language defines.
- Rejected: Direct access for Trame, the commands written once would not run elsewhere as they run here
- Serves: What is generic is written once
- Applied by: The commands Trame takes from libs/commands, std's languages, read by the engine

### Every choice is a strategy of its domain

Architecture decision · `EveryChoiceAStrategy` · **held**

- Decided by: trame
- Context: Trame made technologies replaceable (a port, its realizations, a binding), but a way of doing chosen in a product's own domain (how authorization rules combine, which engine decides) could still be a decision read by a body, or a library's single answer: the same question, answered with other rules.
- Consequences: Whatever the domain, a choice is the same concept: the contract abstracted (a port, at the level where the choice is made), its strategies (its realizations, in a library when they are generic), and a binding of the project that says which one applies, with its reasons. A product starts with a standard format and a local engine; a remote engine is written as another strategy only when a product needs it. A body that switches on the word of a decision is a strategy hidden in it: a law will say so.
- Rejected: Strategies for technologies only, a choice of the business (how rules combine) would hide in a decision read by a body, which the graph cannot follow; The library decides for every product, a product that needs another way would fork the library
- Serves: Every choice is a strategy of its domain

### A literal in a body is an error

Architecture decision · `EveryLiteralDeclared` · **held**

- Decided by: trame
- Context: The checks of a body kept the platform out, but a value written in a body was still a decision nobody answered for: Trame's own bodies held 1,077 of them.
- Consequences: One error per node, with each place, in every language a driver reads; trame.json says nothing about literals. Trame's bodies and the example's went to none before the rule came (g27, g28).
- Rejected: A list of refused values (0, 1, -1, ""), it said which literals mattered, while every one hides a meaning; A baseline of tolerated literals, it would never shrink
- Serves: A single source of truth
- Applied by: Compiler, Syntax reader

### Evidence is sealed as its project chooses

Architecture decision · `EvidenceSealed` · **unknown**

- Decided by: trame
- Context: The evidence of the SDLC is a file anyone can edit: a record changed by hand would count as if the engine had written it (g72). An attribution tells it, and proves no one's identity; a person who signs their commits by key could not sign their evidence.
- Consequences: A record that no longer holds its seal, or holds a key its signer never declared, is an error naming it. Trame's people declare their public keys on their actors, each their own; an agent and a runner of GitHub seal by attribution. Each merge into main checks the keys declared against those GitHub publishes (KeysAsPublished).
- Rejected: Attribution alone, a law, how evidence is signed is a project's strategy; No seal, a rule in AGENTS.md, a rule nobody checks protects nothing
- Serves: A specification that runs
- Applied by: Trame's ways of sealing, The ways of sealing, in the scenarios, Every way, checked, The key git signs with, No key, in the scenarios, Our keys, read on GitHub

### Generations: frozen engines

Architecture decision · `GenerationLayer` · **held**

- Decided by: trame
- Context: A described engine needs an engine to build it; the one that builds it must not change while it does.
- Consequences: The language (prelude and kinds) stays shared through links until a change a generation cannot follow gives it its own copy. A wanted difference on the example is declared in the graph before it is accepted.
- Serves: A specification that runs
- Applied by: Advance, Accept a candidate, The graph as before, Expected differences on the example

### The graph is written in TypeScript

Architecture decision · `GraphInTypeScript` · **held**

- Decided by: trame
- Context: A product's description must be checked by a compiler, navigable in an editor, and written by an LLM together with the people who decide.
- Consequences: The static reading takes titles, lines, references and type errors from the TypeScript compiler; a body is TypeScript, or another language a node of the graph describes.
- Rejected: YAML or JSON, no types, no references between nodes, no code; A language of its own, no editor, no type checker, and an LLM writes it less well
- Serves: A specification that runs
- Applied by: Static reading, TypeScript compiler, Documentation comment

### The graph: the description of a product

Architecture decision · `GraphLayer` · **held**

- Decided by: trame
- Context: The description changes every day, live, while the people who decide talk with the LLM that writes it.
- Consequences: Every build checks the whole graph and says what is undecided, contested, violated or untested, and who must act.
- Serves: A specification that runs
- Applied by: Compiler, Compilation API

### The source carries the history

Architecture decision · `HistoryInTheSource` · **held**

- Decided by: trame
- Context: A decision is read by people who took it, people who apply it, and auditors who must know what was in force on a date.
- Consequences: trame publish freezes in trame.lock, part by part, what the kind of each declaration says people decide: a value chosen or cited, a statement (D1, since g108). Changing a frozen part is an error: an amendment changes a value, a new node that repeals it a statement, and a migration publishes again a form, never a value. Removing a published declaration is an error. Its code stays free, held by what verifies it. --at gives the graph of any date.
- Rejected: The history of Git, it records lines, not decisions, and it is not read by the build
- Serves: A single source of truth
- Applied by: Lock, Publish

### A key is made of its parts

Architecture decision · `KeysOfParts` · **held**

- Decided by: trame
- Context: Keys joined with a bar or a colon needed a separator nobody declared, which a part could contain, and which had to be split again.
- Consequences: A record that needs a part carries it (an overlap carries its target and its paths); nothing parses a key.
- Rejected: A declared separator, a part may still contain it, and the key must still be split
- Serves: A single source of truth
- Applied by: Compiler, Compilation API, Payload, Static reading, Laws

### A library is a Trame project, imported by path

Architecture decision · `LibrariesAreProjects` · **held**

- Decided by: trame
- Context: Trame's graph held generic nodes every product needs (the structures bodies share, published standards, design patterns); the example copied some of them, and the next product would have copied them again: copies drift, and their issues are counted twice.
- Consequences: A project names its libraries in its configuration (trame.json, under libraries), each by its name and its path. Their modules join its graph under the library's name (std/algebra); its nodes depend on theirs and its kinds read them. What a build shows as the project's own stops there: its documents link to the library's, which the library writes; its issues and its lock leave the library's out, and its index counts them apart. An advance builds Trame's libraries like the example, and a generation keeps a copy of each, which its program imports. A version of a library, frozen and released, comes with delivery.
- Rejected: Copying the generic nodes into each project, what the example did: the copies drift; A folder of shared modules, without a project, its nodes would have no documents, no owner and no laws of their own; An npm package from the start, a release at each change, while the library is still taking shape; it comes when a version can be frozen; Modules named alike across projects, two libraries, or a library and a project, have modules of the same name (standards): the library's name keeps them apart
- Serves: What is generic is written once
- Applied by: Project, Compiler, Compilation API, References, What belongs to a library, Advance

### A library is imported by its name

Architecture decision · `LibrariesByName` · **held**

- Decided by: trame
- Context: A project imported the standard library by paths (../std/src/algebra): moving to a frozen version would have meant rewriting every import, and nothing said which version the code was written against.
- Consequences: trame.json names each library by a path, or by a path and a version (frozen under releases/<version> by trame release, with its documents). trame manifest writes the import map of the project's manifest (package.json, imports): #<name>/* leads to the library's sources, inside the package, or through a link under .trame/ when the library is outside it. The engine gives the TypeScript compiler the same names, leading to the sources as they are on disk (it does not follow a link of the package as Node.js does). The laws refuse a file of the project that reaches into a library by a path. A release copies the library's graph, code and documents, writes again from the copy's place the imports that leave the library (the language), and is written in the library's module of releases, never in its own copy.
- Rejected: Paths into the library, every import changes with the version, and the code does not say which library it reads; An alias in the TypeScript configuration only, TypeScript would resolve it, Node.js and the bundler would not; An npm package at once, a registry and a publication for a library that changes with the product; it can come later, the import map then leads to the package; A link to the library under node_modules, the TypeScript compiler refuses a module of TypeScript found there; Links to the language beside the releases, the TypeScript compiler keeps the linked path, and would read the kinds twice
- Serves: What is generic is written once
- Applied by: Project, Laws, Write the manifest, Release a version, A release is settled, Names of a library's releases

### Every question of the machine is an add-on

Architecture decision · `MachineQuestionsAsAddOns` · **unknown**

- Decided by: trame
- Context: On 17 November a machine whose browsers had moved refused the check of the page, and trame doctor said nothing of it: what a project needs of its machine was not the engine's to know.
- Consequences: A question lives with what needs it: the engine's with the engine, a provider's with its adapter, a command's with the command, the others in libs/machine. A check that runs doctor proves the project's add-ons.
- Rejected: Every question in the engine, the engine would ask what only some projects need, and miss what a provider's version needs
- Serves: A specification that runs
- Applied by: What the engine asks the machine, What the machine must also have

### Code holds no hidden decision

Architecture decision · `NoHiddenDecision` · **held**

- Decided by: trame
- Context: A decision hidden in code is answered for by nobody, and nobody knows who else relies on it.
- Consequences: The checks of a body refuse a hidden dependency, an access to the platform outside an implementation, and since g28 a literal; effects come from a vocabulary; only commands write.
- Rejected: Code reviews alone, they find what a reader notices, not what the graph can check every time
- Serves: A single source of truth
- Applied by: Checks of a body, Drivers, Compiler, Effects come from the vocabulary, Only commands write

### The prelude and the compiler know no kind of node

Architecture decision · `NoKindInTheCore` · **held**

- Decided by: trame
- Context: The vocabulary of products differs from one to the next (a service level objective here, a regulation there) and keeps growing.
- Consequences: A new kind needs no change to the engine; each kind is tried on nodes drawn at random against seven laws. The assembly names only what it assembles: a component, an environment, an entry point.
- Rejected: A fixed metamodel, it would freeze the vocabulary of every product; Kinds as nodes, a node per kind would need a kind of kinds
- Serves: A specification that runs
- Applied by: Laws, Compiler, Project

### A literal in a kind or a view is an error

Architecture decision · `NoLiteralInTheLanguage` · **held**

- Decided by: trame
- Context: The kinds and the views are files, not nodes: from g44 the catalogue reported the 854 values they wrote, without errors, since no node could answer for them. From g48 the engine gave them the graph's values (Lib), and by g52 they wrote none.
- Consequences: Since g53 a file of the language that writes a literal is an error, one per file with each place, like a body: it belongs to no node, it names its file, and an assembly refuses it. A project that takes Trame's language does not write it, and is not checked for it.
- Rejected: A report, as before, nothing would stop the values from coming back; A law of the kinds, a law plays a kind on drawn values; a literal is read in the file, by the syntax reader, as in a body
- Serves: A single source of truth
- Applied by: Compiler, Syntax reader

### One output for each reader

Architecture decision · `OneOutputPerReader` · **held**

- Decided by: trame
- Context: People read the history and the reasons; an agent that writes code needs the exact expected state; a machine needs a program.
- Consequences: One source, several outputs, each from the same compilation: the documents in Markdown, the page, graph.json and snapshot.json, the frozen programs and their infrastructure.
- Serves: A single source of truth
- Applied by: Machine outputs, Assembly

### The traversal API is the only way to read the graph

Architecture decision · `OneWayToRead` · **held**

- Decided by: trame
- Context: Kinds and views are written by an LLM and reviewed by people: what they can read must be small, sorted, finite and read-only.
- Consequences: Two moments of the graph: the frozen one, where reading a value being settled throws, and the consolidated one. Results are sorted; traversals ignore cycles; views are frozen.
- Rejected: Access to the registry, a kind could read a value while it is being settled, or change it
- Serves: A specification that runs
- Applied by: Compilation API, Graph, Views, Rendering does not read the graph

### A package is used by its name

Architecture decision · `PackagesByName` · **held**

- Decided by: trame
- Context: Projects lived inside Trame's repository and reached its language by relative paths (../../kinds, ../../../trame/kernel): none could move out, a release had to write its imports again, and nothing in a project said which generation's language it was written in.
- Consequences: A project names the language as it names a library: its import map, written by trame manifest, leads #trame/kernel and #trame/kinds/* to the generation it pins, through a link under .trame/ that an advance moves with the pin. Its kinds and views are the language's, from the engine that reads it, and those it names besides. The language's home, Trame's repository, reaches them where they are; the engine leads TypeScript to the files where they are, never through a link (g88). A relative import that leaves its package refuses the build and says the name to write (g89). trame init starts a project already named so. Where a package comes from is std's port PackageSources: a local path now, a registry later.
- Rejected: Relative paths between packages, they hold only while the packages sit side by side, and a frozen copy reaches whatever is there then; A path mapping in each project's compiler options, the program that runs the graph would not read it; the import map is what Node.js and TypeScript both read; Trame installed from a registry at once, a publication at each generation while the language changes with each one; the registry is the second strategy of the same port
- Serves: What is generic is written once
- Applied by: Project, Write the manifest, Packages by their origin, Each package comes from where its reference says, Advance, Laws, Start a project

### What a command does is played in memory first

Architecture decision · `PlayedInMemoryFirst` · **held**

- Decided by: trame
- Context: A command writes files, starts programs and calls GitHub: checked only on a machine, a mistake would be met after it did its harm, and only by whoever runs it.
- Consequences: Each port a command touches has a realization in memory, chosen in the environment Test; a scenario reads back what a command wrote. What only a machine can show (a browser, GitHub, the machine's programs) is proven by a check of a shipment.
- Rejected: Scenarios on the disk, a scenario would leave files behind, and two scenarios would read each other's; Checks on a machine only, played at each shipment rather than at each build, by whoever has the machine
- Serves: A specification that runs
- Applied by: Scenarios write in memory, over the disk, The SDLC in memory, Trame's settings in the scenarios, The sample add-ons, second first

### The prelude: the runtime of the language

Architecture decision · `PreludeLayer` · **held**

- Decided by: trame
- Context: Kinds, views and the engine must share one registry and one format, as the runtime of a compiler is shared by what it compiles.
- Consequences: The graph describes the prelude as a port; a body imports only its public API; a frozen program calls only its frozen API. The laws of kinds and views, and every generation that runs on it, protect it.
- Rejected: The prelude as nodes, it is what nodes are made of: the graph cannot produce it
- Serves: A specification that runs
- Applied by: Prelude, The prelude's public API, The frozen API, Laws

### A project chooses the parts it publishes

Architecture decision · `PublicationChosen` · **held**

- Decided by: trame
- Context: A product publishes everything its kinds say people decide: each value and each statement is then changed by an approved amendment. Trame, std and the libraries change their catalogs of words, the data of their scenarios and the bodies of their rules at each generation: frozen, every word added to the engine would wait for an approval, while what people decide there (their goals, their ADRs, the statements of their requirements and decisions) would be the same as a product's.
- Consequences: The obligation of a project that applies Published says by kind the parts it publishes: every part its kind freezes (true), or those named (a field, or the statement); a kind not named publishes nothing, and without parameters every part is published, as before. The engine reads that choice from the project's own obligations: trame publish freezes those parts, trame.lock holds them still, and any other part changes freely, held by what verifies it. Whether a part is one is judgment's rule PartPublished, which Published applies too.
- Rejected: Everything, as a product publishes, each word the engine says, each sample of a scenario, each body of a rule would wait for an approval at each generation; By the way a part changes (stated, cited, chosen), a decision's value and a catalog's words change the same way: a project could not publish one and leave the other; Everything but the modules named, what a kind is does not follow from the module it is in, and a module moved would change what is published
- Serves: A single source of truth
- Applied by: Compiler, Lock, Publish

### A reading is kept by the code that reads

Architecture decision · `ReadingsKeptByTheirCode` · **held**

- Decided by: trame
- Context: After a change to one body of the engine, a build of Trame took about four and a half minutes, as long as a build from nothing: its scenarios read the example and Poselia again with TypeScript and tree-sitter, about seventy seconds, since the scenarios kept their readings in the process only, and the engine its own by engine (g168).
- Consequences: A reading is given back while the code that reads and the files it read are as they were, whichever process, build or engine asks: after an advance, the new engine reads only what its own code reads otherwise. A run (a scenario played) is still kept by engine on a machine and in the process in the scenarios: the code of the whole engine plays it, which its key does not name. The code that reads names its language and its prelude too: a change to a kind reads everything again.
- Rejected: Readings kept by engine, as runs are, every advance and every change to a body of the engine read everything again; Readings kept under the code of the whole engine, a change to any body of the engine is another engine: the scenarios would read everything again after each; The scenarios' runs kept on disk too, a scenario's run depends on the whole engine that plays it, which its key does not name
- Serves: A specification that runs
- Applied by: Readings are kept on disk, by the code that reads

### A part of a value is removed by a removal

Architecture decision · `RemovedByARemoval` · **held**

- Decided by: trame
- Context: A published value keeps a part nothing reads any more: the example's and Poselia's settings of their workflow still say a word of merging, which the way of merging, now a strategy of std, made useless. An amendment can only set a part to another value, a repeal only take the whole decision out; changing the declaration is an error of trame.lock.
- Consequences: A kind of its own, removal: removal(target, "value.pullRequest.merge", { owner, why, from, until }) claims the part at its path, and the engine takes it out of the value (the key gone, not set to a mark) while the removal is in force. Two removals of the same part are a duplicate; a removal and an amendment of overlapping parts are contested, for the target's owner to settle. A removal is a record, published whole; the target's owner approves it, as an amendment. A path that leads to nothing, or to the whole node, is an error of its owner.
- Rejected: Composing: a mark in an amendment's patch (removed, typed only on an optional key), one kind would then say two things, a new value and none, and its rules (the value's type, the same value twice, what its end leaves) would each need an exception; An amendment that rewrites the whole object around the part, it would carry again every value it does not change, and contest every other amendment of that object
- Serves: A single source of truth
- Applied by: Compiler

### A rule's cases are measured

Architecture decision · `RulesCasesMeasured` · **held**

- Decided by: trame
- Context: A rule's acceptance criteria and the examples of a rule that constrains another are the cases its owner wrote to play it, but only the scenarios were measured (g156): a way of a rule that only its criteria took was warned as untested, and its limits had to be written again as a scenario.
- Consequences: The cases of a rule are played inside a measure of the code they run where the project is measured (the graph's measured), and what they counted is added to what the scenarios counted, under the node that plays them; nothing is kept, since they are played at every build. A rule its cases play is judged as code a scenario verifies: a way of one of its branches nothing took warns its owner.
- Rejected: The scenarios only, a rule's limits written twice, as its criteria and again as a scenario; Kept as a scenario's run is, criteria are played at every build in no time, and nothing records the rules a criterion calls besides the one it accepts
- Serves: A specification that runs
- Applied by: Graph, Compiler

### A run is kept while what it reads is as it was

Architecture decision · `RunsKept` · **held**

- Decided by: trame
- Context: A build of Trame played its scenarios 2,030 times, a hundred of its hundred and forty seconds; a shipment compiled the same graph a dozen times with the same code (g74).
- Consequences: A build after a change to one body plays again only the scenarios that wire it. Where a project compiled for a scenario lies in another's sources, its runs are kept beside that other (g126). Deleting the runs only costs time.
- Rejected: Playing every scenario at every compilation, the same code on the same files gives the same result; a shipment took thirty-six minutes; A server that keeps them, one more process to start, for what files under the project do
- Serves: A specification that runs
- Applied by: A run is kept while what it reads is as it was, On a machine, runs are kept on disk, In the scenarios, runs are kept in the process

### A scenario decides for itself

Architecture decision · `ScenariosDecideForThemselves` · **held**

- Decided by: trame
- Context: A branch on a decided flag or threshold is code too (BranchesTested asks both its ways), but a decision has one value: no scenario could play the way it is not set to, and the code that way stayed code nobody ran.
- Consequences: A scenario names the decisions it gives a value of its own, each with that value, typed as the decision's (given, decides). Its run wires them so, in a fresh session, whatever depends on them receiving that value; the project's value is unchanged everywhere else. Its card and the decision's say it.
- Rejected: The flag passed as data, each caller would read the decision for the node that branches on it, node by node; Decided flags left out of BranchesTested, a flag people decide switches code too (g156); An amendment in force for a scenario, an amendment changes what people decided, at a date, and is approved by its owner: a scenario's value is a case, not a decision
- Serves: A specification that runs
- Applied by: Wiring, Graph, Compiler

### Trame's SDLC runs with std's tooling

Architecture decision · `SdlcWithStdTooling` · **unknown**

- Decided by: trame
- Context: Trame's SDLC opens pages, sets its repository and merges pull requests, as every project's does: std realizes each provider once.
- Consequences: A session of Claude Code merges through its proxy (AutoMergeInASession), a machine through GitHub's GraphQL (AutoMergeOnTheMachine): two realizations of one port, chosen per environment.
- Rejected: Adapters of Trame's own, each project would write them again, differently
- Serves: What is generic is written once
- Applied by: The SDLC on the machine, The repository's work on a machine, GitHub merges once it holds, asked by its command line, GitHub merges once it holds, asked in a session

### A version ships through the graph

Architecture decision · `ShippedThroughTheGraph` · **held**

- Decided by: trame
- Context: Two products ship differently (a page placed where it is served, an engine frozen into a generation) and their pipelines lived in scripts and in their authors' heads: nothing said what had been checked, by whom, on which version, nor why a version could go.
- Consequences: A shipment holds when each obligation holds; trame ship builds its artefacts, runs its checks, records the evidence (in the evidence directory, one file of the SDLC), refuses while an obligation does not hold and names its owner, deploys with the programs the graph names (assembled for the shipment's environment, tested in memory like any code), and writes a dossier. Evidence is an attribution today (who, when, on which fingerprint); a signature type in the graph can ask for more. Each project chooses its own obligations: the language gives the kinds, the project its SDLC.
- Rejected: A continuous integration service's configuration, the steps and their reasons would live outside the graph, which would not know what was checked; such a service can run trame ship; Checks as scenarios only, a scenario runs in memory; opening the page delivered in a browser, or a phone in a hand, is evidence of another kind; A review as an approval in a pull request, it names neither what was seen nor in which language, and a later change does not undo it
- Serves: A specification that runs
- Applied by: Ship, Record evidence, Evidence of the SDLC, Where the SDLC's evidence is kept, Ship only what holds, The next generation, The candidate plays the laws

### A technology is chosen in one node

Architecture decision · `TechnologyInOneNode` · **unknown**

- Decided by: trame
- Context: Each implementation said which environments it served: the choice of a technology was spread over its realizations, nothing said why, and a test double or a repository over a database port had to be declared as if it touched the platform.
- Consequences: A binding chooses the realizations of one or more ports in some environments, with its reasons and the options it rejected; changing a technology is writing its realization and changing that node. A realization is reached through its port only. Strategy, Adapter, Bridge, Abstract Factory and Repository are nodes: each says what shape it requires of a choice that follows it. A graph without bindings still works as before: an implementation that names its environments answers there.
- Rejected: Environments named by each implementation, the choice is spread, and replacing a technology means editing every realization; A decision whose value names the technology, read by the code, a strategy hidden in a body, which the graph cannot follow; One kind per pattern, five mechanics for one idea: a port, its realizations, the choice that binds them
- Serves: A technology is changed in one node
- Applied by: NodePlatform, On a machine, Node.js reads, writes and runs, Scenarios run in memory, esbuild bundles the page's program, tree-sitter reads the bodies, tsx runs TypeScript, The TypeScript compiler reads the declarations, The engine's own files sit beside its code, Documents in Markdown, Figures in Mermaid, The terminal in plain text, Figures in the terminal, as text, The page in HTML, The page's figures in SVG

### Trame builds Trame

Architecture decision · `TrameBuildsTrame` · **held**

- Decided by: trame
- Context: An engine that describes products must show that its description is enough to build a product, starting with itself.
- Consequences: A capability exists only once it is written in the graph, and serves from the next generation on. A candidate is accepted only if it builds everything as the generation in place did, reassembles itself to a fixed point, and keeps the laws.
- Rejected: Editing the engine by hand, the graph would describe an engine that does not exist
- Serves: A specification that runs
- Applied by: Advance, Accept a candidate, The described engine compiles the example, The graph as before, The laws of the kinds hold

### Types checked by TypeScript 7

Architecture decision · `TypesCheckedByTypeScriptSeven` · **held**

- Decided by: trame
- Context: Checking the types of Trame's graph took five seconds of TypeScript 6 at each build that changed its code, in the engine's process, which also reads the declarations. TypeScript 7 checks it in under a second, but in a process of its own: each question asked of its checker crosses to it (0.07 ms, against 0.015 ms in the engine's process), and the static reading asks its questions one by one.
- Consequences: The check is a port of its own (TypeChecking): TypeScript 6's strategy in the engine's process, TypeScript 7's in a process of its own, chosen in Local and Test. The reading stays with TypeScript 6 until it asks its questions together. TypeScript 7 is installed beside TypeScript 6 under a name of its own (typescript7, at its release candidate); it reads the engine's options and files as the project's configuration, which trame manifest writes into tsconfig.json for the editors.
- Rejected: Everything through TypeScript 7, behind a facade, the reading asks thousands of questions one by one: what the check saves, the crossings would spend; TypeScript 6 for the check, five seconds at each build that changes code; Waiting for TypeScript 7.1's release, its candidate checks Trame's projects as TypeScript 6 does, today; The project's own tsconfig.json, read from the disk, a project compiled in a scenario has none, and a file an editor changed would loosen what the engine checks
- Serves: A technology is changed in one node
- Applied by: Type checking, Checked by TypeScript 6, Checked by TypeScript 7, Types checked by TypeScript 7, TypeScript 7

### An undecided value blocks; it does not crash

Architecture decision · `UndecidedBlocks` · **held**

- Decided by: trame
- Context: A graph is written before everything is decided, and must still build, render and run what can run.
- Consequences: A criterion that reads an undecided value is blocked, a service that computes with one refuses with the name of the value, and the documents say who must decide.
- Rejected: A default value, the product would run on a decision nobody took
- Serves: A specification that runs
- Applied by: Compiler, Wiring

### Without evidence, a status is unknown

Architecture decision · `UnknownWithoutEvidence` · **held**

- Decided by: trame
- Context: A status read as held when nothing checked it gives a false confidence, worse than none.
- Consequences: One of the laws of the kinds: the first version of the service level objective, which declared itself held without a measurement, was refused by it.
- Serves: A specification that runs
- Applied by: Laws, The laws of the kinds hold

### Kinds and views: the vocabulary, as reviewed files

Architecture decision · `VocabularyLayer` · **held**

- Decided by: trame
- Context: The vocabulary changes less often than a product, and a mistake in it misleads every product that uses it.
- Consequences: A project names the directories of its kinds and views (trame.json), so that several share them; each kind and each view is tried against its laws before anything is built.
- Serves: A specification that runs
- Applied by: Laws, Views, Project

### The words are in catalogs

Architecture decision · `WordsInCatalogs` · **held**

- Decided by: trame
- Context: Words people read change for reasons code does not know (a clearer phrasing, another language), and they hold literals by nature.
- Consequences: A catalog's text is what it declares: it is not a literal to declare. The page, which runs where nothing is wired, calls the catalog of libs/documents' renderers directly. The reader and the checks of a body hold it: a sentence written in a body is a literal, an error.
- Rejected: Texts in the code, a sentence to change would mean code to change, and no language could replace another
- Serves: A single source of truth
- Applied by: Syntax reader, Checks of a body, Messages of the compiler, Messages of the drivers, Messages of the laws, Messages of the views, Messages of the outputs, Messages of the commands, Messages of an advance, Messages of the platform, Messages of the scenarios

## Trame · Product

### A specification that runs

Goal · `ExecutableSpecification`

- Owner: trame

### A technology is changed in one node

Goal · `ReplaceableTechnology`

- Owner: trame

### A single source of truth

Goal · `SingleSource`

- Owner: trame

### Every choice is a strategy of its domain

Goal · `StrategiesOfTheirDomain`

- Owner: trame

### What is generic is written once

Goal · `WrittenOnce`

- Owner: trame

### Sort problems by severity

Requirement · `SeverityOrder` · **held**

- Owner: trame
- Refines: A specification that runs

### Candidate dates

Decision · `CandidateDates`

- Decided by: trame
- Value: { afterAnEnd: 1, beforeTheFirstChange: -1 }

### Claim sets

Decision · `ClaimSets`

- Decided by: trame
- Value: 30
- Allowed range: from 5 to 200

### Nodes drawn per kind

Decision · `SampleCount`

- Decided by: trame
- Value: 50
- Allowed range: from 10 to 500

### Owners drawn at random

Decision · `SampledOwners`

- Decided by: trame
- Value: person-a, person-b

### Values drawn by the laws

Decision · `SampledValues`

- Decided by: trame
- Value: { numbers: 0, 100, rangeStart: 0, 50, rangeWidth: 1, 50, claimantsPerSet: 3, claimsPerClaimant: 1, 2, claimValues: 0, 99, shuffledOrders: 3, year: 2026, text: text, map: { x: y }, parts: a, b, wholeValue: value, chances: { number: 0.4, record: 0.8, undecidedPart: 0.5, emptyPatch: 0.2, patchNumber: 0.5, leftOut: 0.3, undecided: 0.15, linked: 0.4, shuffle: 0.5 }, names: { module: law, target: Target, trial: Trial, seed: :resolve } }

### Values drawn by the laws of a structure

Decision · `StructureDraws`

- Decided by: trame
- Value: { draws: 100, integers: -20, 20, naturals: 0, 12, alphabet: a, b,  , `, textLength: 0, 4, listLength: 0, 6, chance: 0.5, seed: # }

### Criteria of the sort by severity

Acceptance criteria · `SeverityOrderCriteria` · **held**

- Owner: trame
- Accepts: Sort problems by severity

## Trame · Releases

### Generation 1

Release · `G1`

- Released by: trame
- Version: g1
- Released on: 2026-10-17
- What changes: A node can declare its constants; its body receives them as parameters
- Fingerprint: be0e0abd65fe24ce
- Language: own
- Releases: Trame on the command line

### Generation 10

Release · `G10`

- Released by: trame
- Version: g10
- Released on: 2026-10-18
- What changes: The language's vocabulary values in English; the transitional aliases removed. Built as g9, character for character
- Fingerprint: d12448c3f1e4ff27
- Language: own
- Releases: Trame on the command line
- Assembled by: Generation 9

### Generation 100

Release · `G100`

- Released by: trame
- Version: g100
- Released on: 2026-11-03
- What changes: C1: trame upgrade moves each package of Trame a project references to the newest version its origin holds, and a reference behind is warned; the manifest keeps the lockfile with what it names (port PackageInstalls, npm first)
- Fingerprint: 0230ee2457e71187
- Language: own
- Language archived: edf977f48addb616
- Releases: Trame on the command line
- Assembled by: Generation 99

### Generation 101

Release · `G101`

- Released by: trame
- Version: g101
- Released on: 2026-11-04
- What changes: A library ships its versions through its own graph: trame release ships the version first and freezes nothing while it does not hold (C1)
- Fingerprint: 61ccef44eb3a4fe9
- Language: own
- Language archived: 9e3693eedd0bd609
- Releases: Trame on the command line
- Assembled by: Generation 100

### Generation 102

Release · `G102`

- Released by: trame
- Version: g102
- Released on: 2026-11-04
- What changes: Trame on std 0.16.0; the records of a library's releases are not part of what a version holds
- Fingerprint: 0331f6a9b921c466
- Language: own
- Language archived: 549bac6ef9c0c701
- Releases: Trame on the command line
- Assembled by: Generation 101

### Generation 103

Release · `G103`

- Released by: trame
- Version: g103
- Released on: 2026-11-08
- What changes: Stages: a shipment waits for those that precede it to ship first the same file, promoted rather than built again (C2)
- Fingerprint: 587be81cb34e0f66
- Language: own
- Language archived: a0de014b518441e2
- Releases: Trame on the command line
- Assembled by: Generation 102

### Generation 104

Release · `G104`

- Released by: trame
- Version: g104
- Released on: 2026-11-09
- What changes: A library carries kinds; what a review judges of a row; a deployment keeps what an entity's description is (C3a, C3b)
- Fingerprint: 89930b21acc7f015
- Language: own
- Language archived: 9638f5eb088605da
- Releases: Trame on the command line
- Assembled by: Generation 103

### Generation 105

Release · `G105`

- Released by: trame
- Version: g105
- Released on: 2026-11-10
- What changes: an amended body runs amended, assembled too; only a deployment keeps a description; a version's code holds the kinds it writes
- Fingerprint: b287b518746a2b3f
- Language: own
- Language archived: 09556b41ea46b0ac
- Releases: Trame on the command line
- Assembled by: Generation 104

### Generation 106

Release · `G106`

- Released by: trame
- Version: g106
- Released on: 2026-11-12
- What changes: a program switches at the dates its graph changes, each period built at startup; an amendment's end is announced
- Fingerprint: 27c84c5508a06037
- Language: own
- Language archived: 905de57a97b7019b
- Releases: Trame on the command line
- Assembled by: Generation 105

### Generation 107

Release · `G107`

- Released by: trame
- Version: g107
- Released on: 2026-11-18
- What changes: C6: every entry point says its audience (kind audience, edge for); the reach is derived from the trigger; an audience that does not carry the identity the data it reaches is owned by, or the system called by a person, is an error; the family Identified; a version holds only its own project's nodes
- Fingerprint: 365787978eff400e
- Language: own
- Language archived: 8a10289d172e9505
- Releases: Trame on the command line
- Assembled by: Generation 106

### Generation 108

Release · `G108`

- Released by: trame
- Version: g108
- Released on: 2026-11-18
- What changes: D1: a publication freezes, part by part, what the kind of each declaration says people decide (chosen, cited, stated), its code left free; a migration publishes again a form, never a value
- Fingerprint: 900fc84c2df0bdb5
- Language: own
- Language archived: f57520d042348d7c
- Accepted differences: differences.diff
- Releases: Trame on the command line
- Assembled by: Generation 107

### Generation 109

Release · `G109`

- Released by: trame
- Version: g109
- Released on: 2026-11-19
- What changes: D1: the run plan carries the review of a branch, written in Markdown, which a place that reviews a pull request writes against the lock of the branch it merges into
- Fingerprint: 1044691fc5b09d47
- Language: own
- Language archived: 48b53a6cd95905bc
- Releases: Trame on the command line
- Assembled by: Generation 108

### Generation 11

Release · `G11`

- Released by: trame
- Version: g11
- Released on: 2026-10-18
- What changes: Freezing writes only plain JSON data, checked at every depth; the program's variables avoid ECMAScript's reserved words
- Fingerprint: 4b677ea8158491d1
- Language: own
- Releases: Trame on the command line
- Assembled by: Generation 10

### Generation 110

Release · `G110`

- Released by: trame
- Version: g110
- Released on: 2026-11-19
- What changes: D1: the run plan says the nodes a file written comes from (the artefact, the decision of its settings, the file that declares them)
- Fingerprint: ea7f70d71823986b
- Language: own
- Language archived: b86153ccec9980c7
- Releases: Trame on the command line
- Assembled by: Generation 109

### Generation 111

Release · `G111`

- Released by: trame
- Version: g111
- Released on: 2026-11-20
- What changes: C4, the codes: every problem the language and the engine raise has its code (HoleCode, a vocabulary of the prelude), carried by the holes, the diagnostics and the issues, shown in the documents and the terminal; a law plays that every hole has one
- Fingerprint: 1d80bb2f140d4091
- Language: own
- Language archived: 7d8c76a685022809
- Accepted differences: differences.diff
- Releases: Trame on the command line
- Assembled by: Generation 110

### Generation 112

Release · `G112`

- Released by: trame
- Version: g112
- Released on: 2026-11-20
- What changes: C4, the judgment: a project judges harder than the language, never softer; the engine asks the realization of std's Hardening a binding of the project chooses where its build evaluates (JudgedHarder), keeps the harder severity with the one the language gave, and says when a way would lower one, answers no severity or fails
- Fingerprint: 46bcf9ff280e1d8a
- Language: own
- Language archived: 3dbc458ad3bb8f3f
- Releases: Trame on the command line
- Assembled by: Generation 111

### Generation 113

Release · `G113`

- Released by: trame
- Version: g113
- Released on: 2026-11-20
- What changes: C4, the actors: the language holds the kind actor (a person, a team, an agent, a machine; its handle, a team's members, its identities); the compiler checks each owner of the project's nodes against the actors the graph declares, a role its people; trame init declares whoever starts a project
- Fingerprint: a60ba2b9a14b062d
- Language: own
- Language archived: b0ead947077d2a4b
- Accepted differences: differences.diff
- Releases: Trame on the command line
- Assembled by: Generation 112

### Generation 114

Release · `G114`

- Released by: trame
- Version: g114
- Released on: 2026-11-21
- What changes: A project's own name leads to its own sources (in the engine and the manifest): a library it imports may name it, as team names the ci that writes its workflow, so ci imports team instead of declaring the same actors again
- Fingerprint: f9147dfc45d61df4
- Language: own
- Language archived: b0ead947077d2a4b
- Releases: Trame on the command line
- Assembled by: Generation 113

### Generation 115

Release · `G115`

- Released by: trame
- Version: g115
- Released on: 2026-11-21
- What changes: C4, on behalf of someone: a role says who may act for one of its people until a day (delegations); trame evidence and trame ship take --for, the evidence theirs and the agent named with it, sealed (through)
- Fingerprint: b020b81cbbc519f2
- Language: own
- Language archived: 90ba5b1d790e9acb
- Releases: Trame on the command line
- Assembled by: Generation 114

### Generation 116

Release · `G116`

- Released by: trame
- Version: g116
- Released on: 2026-11-21
- What changes: E3, part 1: trame <name> runs a command of the project (an entry point of a component std's ProgramCommands exposes, assembled for its environment); a name the engine or a view already answers is an error (command-hidden); trame help
- Fingerprint: 74156ba66627e032
- Language: own
- Language archived: 448ee554dabc9b98
- Releases: Trame on the command line
- Assembled by: Generation 115

### Generation 117

Release · `G117`

- Released by: trame
- Version: g117
- Released on: 2026-11-22
- What changes: E3, part 2a: a project runs the commands of a library it chooses by a binding (its component assembled for the choice's environment with only those commands); std's pull-request and propagate, taken by Trame and the example
- Fingerprint: 347b98a909d2510c
- Language: own
- Language archived: 1f89c7a53ffc47e7
- Releases: Trame on the command line
- Assembled by: Generation 116

### Generation 118

Release · `G118`

- Released by: trame
- Version: g118
- Released on: 2026-11-22
- What changes: E3, part 2b: trame examples [--accept]; the step the next generation deploys is named promote (trame advance becomes Trame's own command); after an upgrade moved the pin, the manifest runs on the engine the project pins now, through the launcher
- Fingerprint: 182c7edba5fb4066
- Language: own
- Language archived: 317984c94a100587
- Releases: Trame on the command line
- Assembled by: Generation 117

### Generation 119

Release · `G119`

- Released by: trame
- Version: g119
- Released on: 2026-11-24
- What changes: Commands run in the engine: a program whose exposure is std's CommandsInTheEngine is imported in the engine's process with the engine's modules; a command of the project replaces the engine's of the same name, only init, doctor, help and manifest are kept (E3, part 3)
- Fingerprint: 9a33b5635b7ae610
- Language: own
- Language archived: d93ba19ab02eaa48
- Releases: Trame on the command line
- Assembled by: Generation 118

### Generation 12

Release · `G12`

- Released by: trame
- Version: g12
- Released on: 2026-10-18
- What changes: The export command is the node `Export` again: g11 assembles it as `commands_export`
- Fingerprint: 3f6083e2d55c3d8d
- Language: own
- Releases: Trame on the command line
- Assembled by: Generation 11

### Generation 120

Release · `G120`

- Released by: trame
- Version: g120
- Released on: 2026-11-25
- What changes: Extension points: a port every realization of one choice answers, in order; trame doctor asks the project's add-ons, trame init repairs a project already there and calls its add-ons (E3, part 3)
- Fingerprint: 5c1c57f2bb2e666a
- Language: own
- Language archived: 0b29fd7d79d778bf
- Releases: Trame on the command line
- Assembled by: Generation 119

### Generation 121

Release · `G121`

- Released by: trame
- Version: g121
- Released on: 2026-11-25
- What changes: The language types a realization of an extension point by its one contract (Realizes, RealizedBy): published with the generation, for the projects run from the registry (E3, part 3)
- Fingerprint: ff10868da2067157
- Language: own
- Language archived: 896211f06bdb0fd1
- Releases: Trame on the command line
- Assembled by: Generation 120

### Generation 122

Release · `G122`

- Released by: trame
- Version: g122
- Released on: 2026-11-25
- What changes: A check runs a command the engine keeps and verifies the project's add-ons to it; trame doctor's questions are add-ons of the engine's own extension point (E3, part 3)
- Fingerprint: d5cd96fe091a0108
- Language: own
- Language archived: 0118572b49b3ed10
- Accepted differences: differences.diff
- Releases: Trame on the command line
- Assembled by: Generation 121

### Generation 123

Release · `G123`

- Released by: trame
- Version: g123
- Released on: 2026-11-25
- What changes: The engine reads std 0.26.0's table of the platform: Node's versions described, for the questions of the machine (E3, part 3)
- Fingerprint: 49458fb9c60cfe88
- Language: own
- Language archived: 0118572b49b3ed10
- Releases: Trame on the command line
- Assembled by: Generation 122

### Generation 124

Release · `G124`

- Released by: trame
- Version: g124
- Released on: 2026-11-26
- What changes: the engine gives its API: the project as the dispatch prepared it, another compiled at a date; it runs while it compiles and while a command runs
- Fingerprint: 0112be07f77af87b
- Language: own
- Language archived: 7bde1a1bb4e93030
- Releases: Trame on the command line
- Assembled by: Generation 123

### Generation 125

Release · `G125`

- Released by: trame
- Version: g125
- Released on: 2026-11-26
- What changes: the engine's API names a project by its package and a path in it, refuses a directory that is no project, and keeps nothing beside a project it compiles for a scenario
- Fingerprint: 302c35a5994d05a6
- Language: own
- Language archived: 83cab083efe384d2
- Releases: Trame on the command line
- Assembled by: Generation 124

### Generation 126

Release · `G126`

- Released by: trame
- Version: g126
- Released on: 2026-11-26
- What changes: a project that lies in the sources of another keeps its runs beside that other: nothing is written into sources
- Fingerprint: df7157abba49e884
- Language: own
- Language archived: 83cab083efe384d2
- Releases: Trame on the command line
- Assembled by: Generation 125

### Generation 127

Release · `G127`

- Released by: trame
- Version: g127
- Released on: 2026-11-26
- What changes: trame ship assembles a library's component for a check, by its reference, with the commands the project chose of it
- Fingerprint: 40a6114196329fb9
- Language: own
- Language archived: 83cab083efe384d2
- Releases: Trame on the command line
- Assembled by: Generation 126

### Generation 128

Release · `G128`

- Released by: trame
- Version: g128
- Released on: 2026-11-26
- What changes: the engine's API gives its reader of languages; a language's reader may be a port
- Fingerprint: 137d864134b2044b
- Language: own
- Language archived: 059fee84b1865ef7
- Releases: Trame on the command line
- Assembled by: Generation 127

### Generation 129

Release · `G129`

- Released by: trame
- Version: g129
- Released on: 2026-11-26
- What changes: std's languages read by the engine, the documents' language from libs/documents; a project compiled through the API gives the views back
- Fingerprint: 73e039b544e87476
- Language: own
- Language archived: 33f89a045e47daa4
- Releases: Trame on the command line
- Assembled by: Generation 128

### Generation 13

Release · `G13`

- Released by: trame
- Version: g13
- Released on: 2026-10-18
- What changes: The `structure` kind and the `algebra` module (Counts, Sequences, Texts), whose laws are played at every compilation; the engine's core writes no 0, 1 or `""` any more
- Fingerprint: 83bc969f0c085070
- Language: own
- Releases: Trame on the command line
- Assembled by: Generation 12

### Generation 130

Release · `G130`

- Released by: trame
- Version: g130
- Released on: 2026-11-27
- What changes: Every choice backed by an architecture decision of its project (choice-unbacked), which may adopt a library's; the engine's plan and amend compare builds with libs/commands' comparison, the copy gone
- Fingerprint: 15cd22e74cfcf32d
- Language: own
- Language archived: 59658b2c5f486d08
- Releases: Trame on the command line
- Assembled by: Generation 129

### Generation 131

Release · `G131`

- Released by: trame
- Version: g131
- Released on: 2026-11-27
- What changes: The renderers come from libs/documents 0.2.0 (one renderer given a syntax, Markdown with Mermaid, the terminal's text, their words and format decisions, the palette); the page gives the library's renderer its syntax; Trame's reference syntax is std's
- Fingerprint: c7a44d11238f242f
- Language: own
- Language archived: 59658b2c5f486d08
- Releases: Trame on the command line
- Assembled by: Generation 130

### Generation 132

Release · `G132`

- Released by: trame
- Version: g132
- Released on: 2026-11-27
- What changes: The engine's API gives a compiled project's documents (the views' documents with where each card is) and one view's document or why there is none; the engine's view answers through it
- Fingerprint: c8ae3abb70c8704d
- Language: own
- Language archived: c4eba3cff58c1b7b
- Releases: Trame on the command line
- Assembled by: Generation 131

### Generation 133

Release · `G133`

- Released by: trame
- Version: g133
- Released on: 2026-11-27
- What changes: A component that names no environment is offered to other projects: the project that declares it has nowhere to assemble it, and the engine's command of that name answers there
- Fingerprint: 03060a6259d03b8e
- Language: own
- Language archived: c4eba3cff58c1b7b
- Releases: Trame on the command line
- Assembled by: Generation 132

### Generation 134

Release · `G134`

- Released by: trame
- Version: g134
- Released on: 2026-11-27
- What changes: A project's command named like a command of the engine it does not keep is asked before a view of that name: libs/commands' snapshot replaces the engine's
- Fingerprint: a6aa5835fd172aa0
- Language: own
- Language archived: c4eba3cff58c1b7b
- Releases: Trame on the command line
- Assembled by: Generation 133

### Generation 135

Release · `G135`

- Released by: trame
- Version: g135
- Released on: 2026-11-28
- What changes: trame help <command> presents what a project's command reads on its line; the engine's view writes with the formats chosen on std's AnswerFormats and says a refusal in libs/commands' words; --format is std's option of every command; --at leaves the line forwarded to a project's command
- Fingerprint: 841d450c9bc4ca2f
- Language: own
- Language archived: 5c959e9d1badf723
- Releases: Trame on the command line
- Assembled by: Generation 134

### Generation 136

Release · `G136`

- Released by: trame
- Version: g136
- Released on: 2026-11-28
- What changes: The engine's API gives what a page and its commands need: a text read back (readText), a project's documents without those of each node, its payload, the dates a page offers, the project at another date, its title, compiled at each date in a fresh process, watched, amended; the page's program bundled
- Fingerprint: d3bef5611a8c90e5
- Language: own
- Language archived: df24f8b6168b2e25
- Releases: Trame on the command line
- Assembled by: Generation 135

### Generation 137

Release · `G137`

- Released by: trame
- Version: g137
- Released on: 2026-11-28
- What changes: The page is libs/documents' (documents 0.5.0): the engine wires the library's page, bundles the program it assembles for Browser from the library's component, makes a page with the engine running; payload, export and dev are libs/commands' (0.5.0), which Trame takes; the engine's own use the library's pieces and std's server and timers; the API says what a project's watch follows and the engine's name; a component whose exposure no environment of its project realizes is offered
- Fingerprint: 693b28fe1d81a5b9
- Language: own
- Language archived: f9f3c0209197cb7e
- Releases: Trame on the command line
- Assembled by: Generation 136

### Generation 138

Release · `G138`

- Released by: trame
- Version: g138
- Released on: 2026-11-29
- What changes: TypeScript is std's (std 0.34.0): the language and its syntax elements, which the engine's writer composes its programs with; the page's scripts read back again (documents 0.5.2)
- Fingerprint: 1cb6f74526bd7f10
- Language: own
- Language archived: f9f3c0209197cb7e
- Releases: Trame on the command line
- Assembled by: Generation 137

### Generation 139

Release · `G139`

- Released by: trame
- Version: g139
- Released on: 2026-11-29
- What changes: Compositions taken whole: init writes what a project takes; a command dispatched despite errors out of its reach, asked before a view of its name; the page assembled by each project
- Fingerprint: 65a071ec122ba4b6
- Language: own
- Language archived: 74f7f96426e79144
- Releases: Trame on the command line
- Assembled by: Generation 138

### Generation 14

Release · `G14`

- Released by: trame
- Version: g14
- Released on: 2026-10-18
- What changes: Documents as blocks: a `BlankLine` element closes each Markdown block; "A, B and C" comes from the language (Intl.ListFormat); the empty text shows as `""` in constant tables
- Fingerprint: 513aee60abaff3ed
- Language: own
- Accepted differences: differences.diff
- Releases: Trame on the command line
- Assembled by: Generation 13

### Generation 140

Release · `G140`

- Released by: trame
- Version: g140
- Released on: 2026-11-29
- What changes: The engine keeps none of plan, build, snapshot, view, payload, export and dev: every project runs libs/commands'
- Fingerprint: 9fc8f53a75fb7780
- Language: own
- Language archived: 74f7f96426e79144
- Releases: Trame on the command line
- Assembled by: Generation 139

### Generation 141

Release · `G141`

- Released by: trame
- Version: g141
- Released on: 2026-11-30
- What changes: An adoption is its owner's evidence, tied to what it adopts; a generation records the libraries it was made with
- Fingerprint: e89876dc34ea7ce4
- Language: own
- Language archived: cbbda95ca5e115af
- Releases: Trame on the command line
- Assembled by: Generation 140

### Generation 142

Release · `G142`

- Released by: trame
- Version: g142
- Released on: 2026-11-30
- What changes: One of the team that owns a decision adopts it, a library's team too; no generation freezes a page's program, each project assembles its own
- Fingerprint: 0122c331c02e4802
- Language: own
- Language archived: cbbda95ca5e115af
- Releases: Trame on the command line
- Assembled by: Generation 141

### Generation 143

Release · `G143`

- Released by: trame
- Version: g143
- Released on: 2026-12-01
- What changes: The engine reads the judgment library (P4): obligations, rules, effects and the seal from #judgment; Hardening found wherever the project's graph holds it; trame help lines its meanings up
- Fingerprint: a47d1536f620800b
- Language: own
- Language archived: a77025c524957559
- Releases: Trame on the command line
- Assembled by: Generation 142

### Generation 144

Release · `G144`

- Released by: trame
- Version: g144
- Released on: 2026-12-01
- What changes: A body's contract (P4): each language says how its driver answers the checks every body owes, the engine keeps what it can and warns on each body for the rest; Terraform's called modules, resources and variable types checked; a dependency passed and never used warned; the grammars of Bash and YAML
- Fingerprint: 941b6da88c5cb0aa
- Language: own
- Language archived: c26fd2dff0531a1e
- Accepted differences: differences.diff
- Releases: Trame on the command line
- Assembled by: Generation 143

### Generation 145

Release · `G145`

- Released by: trame
- Version: g145
- Released on: 2026-12-01
- What changes: trame ship reads back what a writer writes in the language it names (YAML, Bash: std's since 0.36.0) before writing it; Trame on std 0.36.1 and ci 0.9.0
- Fingerprint: ea41695685b31e27
- Language: own
- Language archived: c26fd2dff0531a1e
- Releases: Trame on the command line
- Assembled by: Generation 144

### Generation 146

Release · `G146`

- Released by: trame
- Version: g146
- Released on: 2026-12-04
- What changes: The engine's API records evidence a person gives from the page, as trame evidence does; each card says what evidence it takes
- Fingerprint: 91d9f0f2472f8805
- Language: own
- Language archived: ea8ac455a5f06264
- Releases: Trame on the command line
- Assembled by: Generation 145

### Generation 147

Release · `G147`

- Released by: trame
- Version: g147
- Released on: 2026-12-05
- What changes: The run plan prepares the machine for what a check that runs trame doctor verifies: Playwright's browser, for the question that asks it
- Fingerprint: 666e55baecb8f8ef
- Language: own
- Language archived: ea8ac455a5f06264
- Releases: Trame on the command line
- Assembled by: Generation 146

### Generation 148

Release · `G148`

- Released by: trame
- Version: g148
- Released on: 2026-12-05
- What changes: An artefact written by a writer runs stages after its shipment (thenRuns), each with its own plan; the plan says the option for whom; trame ship checks a delegation of the role for a check it records for someone
- Fingerprint: 43d6599415f11596
- Language: own
- Language archived: a4d3a00a3ace66b9
- Releases: Trame on the command line
- Assembled by: Generation 147

### Generation 149

Release · `G149`

- Released by: trame
- Version: g149
- Released on: 2026-12-05
- What changes: The engine's API brings back what a run elsewhere kept: the files of its evidence, the records not held yet, sealed as they were, and the dossiers
- Fingerprint: 6d84ab871951099e
- Language: own
- Language archived: 01254cf04a5f24ec
- Releases: Trame on the command line
- Assembled by: Generation 148

### Generation 15

Release · `G15`

- Released by: trame
- Version: g15
- Released on: 2026-10-18
- What changes: Commands, platform and scenarios: arguments named by destructuring, options taken by position, `NodeArguments`, `Iso8601`
- Fingerprint: c95a45534a5d0b1e
- Language: own
- Releases: Trame on the command line
- Assembled by: Generation 14

### Generation 150

Release · `G150`

- Released by: trame
- Version: g150
- Released on: 2026-12-05
- What changes: trame ship gives a program it runs the person who ships, and whom for, when its line declares --by and --for
- Fingerprint: 28179197376e6311
- Language: own
- Language archived: 01254cf04a5f24ec
- Releases: Trame on the command line
- Assembled by: Generation 149

### Generation 151

Release · `G151`

- Released by: trame
- Version: g151
- Released on: 2026-12-05
- What changes: the page's program is found in the library that offers it, as its own graph names it
- Fingerprint: 8ae303b26796fc27
- Language: own
- Language archived: 01254cf04a5f24ec
- Releases: Trame on the command line
- Assembled by: Generation 150

### Generation 152

Release · `G152`

- Released by: trame
- Version: g152
- Released on: 2026-12-06
- What changes: a record the project already holds, sealed or from before seals, is left as it is before a record brought back is checked against its seal
- Fingerprint: cdf91a9f32eb3974
- Language: own
- Language archived: 01254cf04a5f24ec
- Releases: Trame on the command line
- Assembled by: Generation 151

### Generation 153

Release · `G153`

- Released by: trame
- Version: g153
- Released on: 2026-12-06
- What changes: an audience admits roles; the program asks a component's admission before the body of an entry point whose audience carries an identity, and gives the body the caller (C7)
- Fingerprint: 5bc1afc069bc481e
- Language: own
- Language archived: 956ce63cc2ddaed6
- Releases: Trame on the command line
- Assembled by: Generation 152

### Generation 154

Release · `G154`

- Released by: trame
- Version: g154
- Released on: 2026-12-07
- What changes: An entry point's guards: its rules, in their order, each with its effect, built with the program and handed to the admission before the body (C7, part 2)
- Fingerprint: a6f8d1fa14e81725
- Language: own
- Language archived: 83b3407bcb9afc0c
- Releases: Trame on the command line
- Assembled by: Generation 153

### Generation 155

Release · `G155`

- Released by: trame
- Version: g155
- Released on: 2026-12-08
- What changes: Every branch of a body classed by what decides it (the check of branches): the word of a decision compared is a strategy hidden in the body, refused (strategy-hidden); a realization reached directly and a choice without its ADR are errors; the view switches catalogues the branches
- Fingerprint: 1362f55ab2e3364e
- Language: own
- Language archived: eecd797856b2bdf2
- Accepted differences: differences.diff
- Releases: Trame on the command line
- Assembled by: Generation 154

### Generation 156

Release · `G156`

- Released by: trame
- Version: g156
- Released on: 2026-12-08
- What changes: What the scenarios run is measured: each branch records where it is reached and where its ways start, a scenario is played inside a measure of the code it runs, and a branch of a rule, data or a decided flag a way of which no scenario took is warned (branch-untested); the platform's table describes Node.js's inspector
- Fingerprint: 4d1c27ce176b3bea
- Language: own
- Language archived: 9cd4ba24e3080334
- Releases: Trame on the command line
- Assembled by: Generation 155

### Generation 157

Release · `G157`

- Released by: trame
- Version: g157
- Released on: 2026-12-08
- What changes: V8 measures what the scenarios run: Node.js's inspector counts each block of code, each place found through tsx's source map, measures nesting whole; a rule, a data branch or a decided flag that the scenarios run one way only is warned
- Fingerprint: b5f60386c6ed6b94
- Language: own
- Language archived: 9cd4ba24e3080334
- Accepted differences: differences.diff
- Releases: Trame on the command line
- Assembled by: Generation 156

### Generation 158

Release · `G158`

- Released by: trame
- Version: g158
- Released on: 2026-12-09
- What changes: A build measures nothing: the engine's measure, in a process of its own, says what the scenarios run; recorded as sealed evidence, every build reads it while it speaks of the code as it is, and code no measure speaks of awaits one
- Fingerprint: fba7bdbdd023c482
- Language: own
- Language archived: 81bee72845596f1c
- Accepted differences: differences.diff
- Releases: Trame on the command line
- Assembled by: Generation 157

### Generation 159

Release · `G159`

- Released by: trame
- Version: g159
- Released on: 2026-12-10
- What changes: A generation ships with what its scenarios run measured: NextGeneration requires CoverageMeasured, and trame ship gives a check's program in the engine the acts a command of the project has, so the measure is recorded
- Fingerprint: e93aa520e95b30cf
- Language: own
- Language archived: 81bee72845596f1c
- Releases: Trame on the command line
- Assembled by: Generation 158

### Generation 16

Release · `G16`

- Released by: trame
- Version: g16
- Released on: 2026-10-18
- What changes: The laws draw from decided ranges (`SampledValues`); Trame's bodies write no 0, 1 or `""` any more
- Fingerprint: 2554e025a41c2360
- Language: own
- Releases: Trame on the command line
- Assembled by: Generation 15

### Generation 160

Release · `G160`

- Released by: trame
- Version: g160
- Released on: 2026-12-10
- What changes: A measure is made by the engine the project pins, through the launcher: during an advance the generation in place measures the candidate's graph, whose code it does not run
- Fingerprint: 5facbee554138ff9
- Language: own
- Language archived: 81bee72845596f1c
- Releases: Trame on the command line
- Assembled by: Generation 159

### Generation 161

Release · `G161`

- Released by: trame
- Version: g161
- Released on: 2026-12-10
- What changes: Evidence sealed by the ways a project chooses (C4): libs/signatures' extension point Signatures, chosen where the commands run (Trame: SSH signatures with the key git signs with, then attribution), each record checked by the way it names, a signature counted only by a key its signer's actor declares (the actor's new field keys)
- Fingerprint: 649e2f5301216eb5
- Language: shared
- Language archived: 15f948633a56e165
- Releases: Trame on the command line
- Assembled by: Generation 160

### Generation 162

Release · `G162`

- Released by: trame
- Version: g162
- Released on: 2026-12-11
- What changes: B3: types read by their structure (the prelude's TypeShape, given by the static reading), the type check a strategy of its own (TypeChecking, TypeScript 6 first), a package installed under another name (installedAs), the project's tsconfig.json written by trame manifest
- Fingerprint: e630f9830cb130f5
- Language: shared
- Language archived: 1a01498815abefd4
- Releases: Trame on the command line
- Assembled by: Generation 161

### Generation 163

Release · `G163`

- Released by: trame
- Version: g163
- Released on: 2026-12-11
- What changes: B3: TypeScript 7.1 checks the types of each project in a process of its own (CheckedByTypeScriptSeven, installed as typescript7), the reading staying with TypeScript 6
- Fingerprint: c681f13873e876ca
- Language: shared
- Language archived: 21c2da2863f33039
- Releases: Trame on the command line
- Assembled by: Generation 162

### Generation 164

Release · `G164`

- Released by: trame
- Version: g164
- Released on: 2026-12-11
- What changes: a rule's cases measured, a scenario that decides for itself
- Fingerprint: 3e5ae527f4ae0460
- Language: shared
- Language archived: b942966070e3c109
- Accepted differences: differences.diff
- Releases: Trame on the command line
- Assembled by: Generation 163

### Generation 165

Release · `G165`

- Released by: trame
- Version: g165
- Released on: 2026-12-11
- What changes: A project chooses the parts it publishes (the parameters of its obligation that applies Published, judgment 0.6.0), and V8's counting is the process's, shared by every copy of its body
- Fingerprint: 1e070bac8b92f476
- Language: shared
- Language archived: 8bfb7013379fbe61
- Releases: Trame on the command line
- Assembled by: Generation 164

### Generation 166

Release · `G166`

- Released by: trame
- Version: g166
- Released on: 2026-12-12
- What changes: A removal takes a part out of a published value (kind removal, ADR RemovedByARemoval): the engine takes the key out while it is in force
- Fingerprint: 2dafcd5bbe5ef565
- Language: shared
- Language archived: 72cbd8298b13c3d2
- Releases: Trame on the command line
- Assembled by: Generation 165

### Generation 167

Release · `G167`

- Released by: trame
- Version: g167
- Released on: 2026-12-12
- What changes: A writer's branches are classed and its settings decided; a syntax element's examples are its cases in the measure
- Fingerprint: 1f046437ed367077
- Language: shared
- Language archived: 82d7842610313078
- Accepted differences: differences.diff
- Releases: Trame on the command line
- Assembled by: Generation 166

### Generation 168

Release · `G168`

- Released by: trame
- Version: g168
- Released on: 2026-12-12
- What changes: The graph's queries share their methods and sort each list once; the nodes indexed by kind and by name
- Fingerprint: 32529169ceacae98
- Language: shared
- Language archived: 82d7842610313078
- Releases: Trame on the command line
- Assembled by: Generation 167

### Generation 169

Release · `G169`

- Released by: trame
- Version: g169
- Released on: 2026-12-12
- What changes: A body may receive its own code (OwnCode): the fingerprint of the code that runs when it is wired, which what it keeps beyond its process is kept under; the digests of the files a project reads are kept for the whole process, and the memory files of the scenarios say the size and time of the disk's
- Fingerprint: 2ccec50374f719e4
- Language: shared
- Language archived: 443311eb9298582d
- Releases: Trame on the command line
- Assembled by: Generation 168

### Generation 17

Release · `G17`

- Released by: trame
- Version: g17
- Released on: 2026-10-18
- What changes: The lock: `trame.json` refuses 0, 1, -1 and `""` in bodies unless something declares them; the assembly of a graph that writes one is refused
- Fingerprint: 0548196056128b46
- Language: own
- Accepted differences: differences.diff
- Releases: Trame on the command line
- Assembled by: Generation 16

### Generation 170

Release · `G170`

- Released by: trame
- Version: g170
- Released on: 2026-12-12
- What changes: The readings of TypeScript and tree-sitter are kept beside each project by the code that reads them (its own code), in one place for every engine and in the scenarios too: a build after a change to a body of the engine, or after an advance, reads again only what the new code reads otherwise
- Fingerprint: 3f00b05fd159ebab
- Language: shared
- Language archived: 443311eb9298582d
- Releases: Trame on the command line
- Assembled by: Generation 169

### Generation 171

Release · `G171`

- Released by: trame
- Version: g171
- Released on: 2026-12-16
- What changes: A version names the modules it leaves out, and trame release freezes only what it carries; the sources of each origin are std's (0.50.0)
- Fingerprint: 3673527746d0f5fc
- Language: shared
- Language archived: 1ea4bccc8169eba4
- Releases: Trame on the command line
- Assembled by: Generation 170

### Generation 172

Release · `G172`

- Released by: trame
- Version: g172
- Released on: 2026-12-16
- What changes: The engine on npm: a generation records what its program reaches, is frozen with its launcher in JavaScript (npx trame) and the guides; programs name a library's modules by its name; the engine installs a project's packages from npm, keeps its own files apart from the project's, and starts one from the origin it came from
- Fingerprint: c6549879ef4c6c88
- Language: shared
- Language archived: 65b7699c17b5b8d9
- Releases: Trame on the command line
- Assembled by: Generation 171

### Generation 173

Release · `G173`

- Released by: trame
- Version: g173
- Released on: 2026-12-17
- What changes: Trame's packages under the scope acsai on npm: the engine installs a project's packages by the names libs/npm 0.4.0 gives (@acsai/trame-<name>)
- Fingerprint: 3cbd618493542395
- Language: shared
- Language archived: 65b7699c17b5b8d9
- Releases: Trame on the command line
- Assembled by: Generation 172

### Generation 174

Release · `G174`

- Released by: trame
- Version: g174
- Released on: 2026-12-18
- What changes: trame install: the engine installs a project's packages where they lie, from the graph, by the run plan's rule (PackagesWhereTheyLie); the launcher asks it when they are missing
- Fingerprint: 9c72d5e65a666f66
- Language: shared
- Language archived: 65b7699c17b5b8d9
- Releases: Trame on the command line
- Assembled by: Generation 173

### Generation 175

Release · `G175`

- Released by: trame
- Version: g175
- Released on: 2026-12-18
- What changes: the packages of the projects a project reads are installed with its own, as the repository's projects say (port ProjectsRead); the quantities check asks the compiler only for the operators that mix
- Fingerprint: e4a5c5b7d1fd8dff
- Language: shared
- Language archived: 65b7699c17b5b8d9
- Releases: Trame on the command line
- Assembled by: Generation 174

### Generation 176

Release · `G176`

- Released by: trame
- Version: g176
- Released on: 2026-12-19
- What changes: g176: Trame's scenarios no longer read Poselia (RepositoryProjects reads examples/staged); trame install and the run plans no longer install it
- Fingerprint: 2c7dc565085f1242
- Language: shared
- Language archived: 65b7699c17b5b8d9
- Releases: Trame on the command line
- Assembled by: Generation 175

### Generation 177

Release · `G177`

- Released by: trame
- Version: g177
- Released on: 2026-12-19
- What changes: g177: a project read apart (ModuleLoader.apart): the names another project leads stay inside, and std's page is bundled with its own on a runner
- Fingerprint: 22833e6ce16eaeec
- Language: shared
- Language archived: 65b7699c17b5b8d9
- Releases: Trame on the command line
- Assembled by: Generation 176

### Generation 18

Release · `G18`

- Released by: trame
- Version: g18
- Released on: 2026-10-19
- What changes: A constant can refine a constant of another node: its value is written once, its meaning is its own, and an edge "Refines" links them
- Fingerprint: 3fbfb03eed17669a
- Language: own
- Accepted differences: differences.diff
- Releases: Trame on the command line
- Assembled by: Generation 17

### Generation 19

Release · `G19`

- Released by: trame
- Version: g19
- Released on: 2026-10-19
- What changes: The syntax layer, beside the TypeScript driver: tree-sitter behind the `SyntaxTrees` port, the `language` kind, the `syntax` and `languages` modules; `ReaderLikeBefore` finds every literal the driver finds, alike
- Fingerprint: 1eab6ff41875441e
- Language: own
- Releases: Trame on the command line
- Assembled by: Generation 18

### Generation 2

Release · `G2`

- Released by: trame
- Version: g2
- Released on: 2026-10-17
- What changes: The Markdown spec: 19 syntax elements; the Markdown renderer composes them; the page receives the engine's renderings
- Fingerprint: 7252e7e1678a47fa
- Language: own
- Releases: Trame on the command line
- Assembled by: Generation 1

### Generation 20

Release · `G20`

- Released by: trame
- Version: g20
- Released on: 2026-10-19
- What changes: The compiler reads every body through the syntax reader (`languages.Drivers`): checks and literals come from the reading, and a literal that a type expects is a literal; the old reading code leaves the engine
- Fingerprint: a96e5b4249e9af9b
- Language: own
- Accepted differences: differences.diff
- Releases: Trame on the command line
- Assembled by: Generation 19

### Generation 21

Release · `G21`

- Released by: trame
- Version: g21
- Released on: 2026-10-19
- What changes: What Trame writes in TypeScript is specified: the module `typescript` holds the language node, 20 syntax elements read back as TypeScript, and the writer that composes them; an assembled program is read back before it is written, and its values must come back
- Fingerprint: fcaaa2d5792337c4
- Language: own
- Releases: Trame on the command line
- Assembled by: Generation 20

### Generation 22

Release · `G22`

- Released by: trame
- Version: g22
- Released on: 2026-10-19
- What changes: Terraform is a language node: its queries replace the HCL driver's regular expressions, its variables are checked against the provisioning dependencies; the module `terraform` specifies what Trame writes (5 syntax elements read back as Terraform) and its writer. The old drivers are gone
- Fingerprint: cd3e2ae38cfb2714
- Language: own
- Releases: Trame on the command line
- Assembled by: Generation 21

### Generation 23

Release · `G23`

- Released by: trame
- Version: g23
- Released on: 2026-10-19
- What changes: The domains of the literals, first part: the vocabularies of the intermediate format and of the graph API in the prelude, the structure `ValueTypes`, the standards of Node and POSIX (450 → 232 literals)
- Fingerprint: c1372e9e4a3d7e33
- Language: own
- Releases: Trame on the command line
- Assembled by: Generation 22

### Generation 24

Release · `G24`

- Released by: trame
- Version: g24
- Released on: 2026-10-19
- What changes: Second part: Trame's commands and configuration, the files and paths of the engine, what `trame dev` serves (232 → 166)
- Fingerprint: 37b89a4fd821f778
- Language: own
- Releases: Trame on the command line
- Assembled by: Generation 23

### Generation 25

Release · `G25`

- Released by: trame
- Version: g25
- Released on: 2026-10-19
- What changes: Third part: the terminal text is a format of Trame's own, defined by a decision and written by 7 syntax elements (module `text`); the punctuation of documents; the words of values in the rendering catalog (166 → 82)
- Fingerprint: c2617affd59db26e
- Language: own
- Releases: Trame on the command line
- Assembled by: Generation 24

### Generation 26

Release · `G26`

- Released by: trame
- Version: g26
- Released on: 2026-10-19
- What changes: Fourth part: the page (module `page`: what it is made of, its shell, its theme and its document as 17 syntax elements) on the elements of HTML, ARIA, SVG and CSS (module `html`) (82 → 63)
- Fingerprint: 631d52d2a0370f2f
- Language: own
- Releases: Trame on the command line
- Assembled by: Generation 25

### Generation 27

Release · `G27`

- Released by: trame
- Version: g27
- Released on: 2026-10-19
- What changes: Last part: the laws' draws, keys as JSON, the names of documents, the places of a sentence, module titles read by the TypeScript API. No literal is left to specify (63 → 0)
- Fingerprint: f41aab14b09b9f7a
- Language: own
- Releases: Trame on the command line
- Assembled by: Generation 26

### Generation 28

Release · `G28`

- Released by: trame
- Version: g28
- Released on: 2026-10-19
- What changes: The rule of the language: a literal written in a body is an error, except in a catalog; no list of refused values, no setting. The example declares its standards, messages and statements
- Fingerprint: b3b3b169ec3b8d50
- Language: own
- Releases: Trame on the command line
- Assembled by: Generation 27

### Generation 29

Release · `G29`

- Released by: trame
- Version: g29
- Released on: 2026-10-19
- What changes: The graph explains Trame: the kind `adr` (architecture decisions) and the view `adrs`; the ten principles, the five layers and the decisions taken on the way are nodes, with what applies them
- Fingerprint: a2c2e4e00acd2eec
- Language: own
- Releases: Trame on the command line
- Assembled by: Generation 28

### Generation 3

Release · `G3`

- Released by: trame
- Version: g3
- Released on: 2026-10-17
- What changes: Code spans and code blocks follow CommonMark (the "backtick string" element)
- Fingerprint: e731437b5da9ad5e
- Language: own
- Accepted differences: ecarts.diff
- Releases: Trame on the command line
- Assembled by: Generation 2

### Generation 30

Release · `G30`

- Released by: trame
- Version: g30
- Released on: 2026-10-19
- What changes: `trame advance`, a command of the graph: the requirement "Accept a candidate" decides, its criteria say how; ports to run other engines and to compare trees of files
- Fingerprint: 2101e0c4e445e0bc
- Language: own
- Releases: Trame on the command line
- Assembled by: Generation 29

### Generation 31

Release · `G31`

- Released by: trame
- Version: g31
- Released on: 2026-10-19
- What changes: The first generation frozen by `trame advance`; `advance.sh` only finds the last generation and runs its command
- Fingerprint: 316cc1a13acbb87f
- Language: own
- Releases: Trame on the command line
- Assembled by: Generation 30

### Generation 32

Release · `G32`

- Released by: trame
- Version: g32
- Released on: 2026-10-20
- What changes: Trame reads HTML and CSS: two language nodes (`HtmlMarkup`, `CssStyleSheets`); the HTML, CSS and page elements are read in them, and the page reads back its style and itself
- Fingerprint: 8baaf8b55ca7fc40
- Language: own
- Releases: Trame on the command line
- Assembled by: Generation 31

### Generation 33

Release · `G33`

- Released by: trame
- Version: g33
- Released on: 2026-10-20
- What changes: The style sheets are bodies (kind `stylesheet`, a CSS driver): `page.css` and `narrow.css` write no value, only the variables of a design scale of seven decisions, taken as it was (355 → 0); the page refuses a variable it does not write
- Fingerprint: e37acd6e5fc36d65
- Language: own
- Accepted differences: differences.diff
- Releases: Trame on the command line
- Assembled by: Generation 32

### Generation 34

Release · `G34`

- Released by: trame
- Version: g34
- Released on: 2026-10-21
- What changes: Technical choices: a binding chooses what answers each port in each environment, with its reasons; a function may answer a port; five design patterns are nodes that check the shape of the choices following them (see "Technical choices and patterns")
- Fingerprint: d5e1dddea8128e50
- Language: own
- Releases: Trame on the command line
- Assembled by: Generation 33

### Generation 35

Release · `G35`

- Released by: trame
- Version: g35
- Released on: 2026-10-21
- What changes: The example's SQL behind a dialect port: each database is chosen with its dialect (Abstract Factory), SQLite and Postgres, and the repositories write no SQL; the page explores the layers of the graph step by step instead of drawing 42,000 px of them
- Fingerprint: a54fbdd07d1ce39c
- Language: own
- Releases: Trame on the command line
- Assembled by: Generation 34

### Generation 36

Release · `G36`

- Released by: trame
- Version: g36
- Released on: 2026-10-21
- What changes: One renderer, its syntax a choice (Bridge): Markdown, terminal text and the page's HTML are realizations of a syntax port per audience, the figures a second port; the page shows the HTML the engine writes, and carries its graph compressed (24 MB → 3.7 MB) (see "One renderer, its syntax a choice")
- Fingerprint: 171e1bd764c72030
- Language: own
- Releases: Trame on the command line
- Assembled by: Generation 35

### Generation 37

Release · `G37`

- Released by: trame
- Version: g37
- Released on: 2026-10-22
- What changes: The layers drawn as a map: a band per layer, a box per module with the share of each status, the edges gathered between boxes and lit with a box; a box opens on its nodes, a node on its neighbours
- Fingerprint: 27974ec4ee12c740
- Language: own
- Releases: Trame on the command line
- Assembled by: Generation 36

### Generation 38

Release · `G38`

- Released by: trame
- Version: g38
- Released on: 2026-10-23
- What changes: Generations and their deployment in the graph: each generation is a release (kind release, module releases) that trame advance writes; a project pins the generation it runs; a generation keeps its packages; its language is archived, and an older generation that no longer runs on today's receives it
- Fingerprint: 05e29ac9dd153995
- Language: own
- Releases: Trame on the command line
- Assembled by: Generation 37

### Generation 39

Release · `G39`

- Released by: trame
- Version: g39
- Released on: 2026-10-23
- What changes: The first generation deployed by trame advance: its release written in the graph by the command, its packages frozen beside it, its language archived, Trame and the example pinned to it
- Fingerprint: 6f13e4743c59aa7e
- Language: own
- Language archived: 0ff3c893800d8a56
- Releases: Trame on the command line
- Assembled by: Generation 38

### Generation 4

Release · `G4`

- Released by: trame
- Version: g4
- Released on: 2026-10-17
- What changes: A constant surrounded by spaces is shown between quotes
- Fingerprint: 5f1f31d75479e8c8
- Language: own
- Accepted differences: ecarts.diff
- Releases: Trame on the command line
- Assembled by: Generation 3

### Generation 40

Release · `G40`

- Released by: trame
- Version: g40
- Released on: 2026-10-23
- What changes: The words in catalogs: the page's script, the kinds and the views say nothing of their own; four catalogs of the language (the page, the kinds, the views, Trame's views) hold their 530 words, and the documents are the same, character for character
- Fingerprint: 9a51bae52cc202d2
- Language: own
- Language archived: 3f6b4e20cd4d0f8f
- Releases: Trame on the command line
- Assembled by: Generation 39

### Generation 41

Release · `G41`

- Released by: trame
- Version: g41
- Released on: 2026-10-23
- What changes: The page's figures drawn by the engine: graphs, their legends and timelines in SVG, from the geometry of three decisions of appearance and the words of the page's catalog; the arrowheads defined once in the page; only the explorer of a large graph is drawn by the page's script
- Fingerprint: 54ebe4248c16ef91
- Language: own
- Language archived: 4d61601a906bd372
- Releases: Trame on the command line
- Assembled by: Generation 40

### Generation 42

Release · `G42`

- Released by: trame
- Version: g42
- Released on: 2026-10-23
- What changes: Packages and their reports in the graph: a kind package, checked against the lockfile; implementations and languages name the packages they use, and implementations take their status; trame audit asks the registry and keeps its answers as dated evidence (vulnerabilities, breaking releases behind)
- Fingerprint: 0d8da7afe804a127
- Language: own
- Language archived: 753ce4f0022a96f2
- Accepted differences: differences.diff
- Releases: Trame on the command line
- Assembled by: Generation 41

### Generation 43

Release · `G43`

- Released by: trame
- Version: g43
- Released on: 2026-10-23
- What changes: The renderings of a document are a vocabulary the page script is typed by; the laws of kinds and views are requirements with acceptance criteria, applied by the engine as oracles
- Fingerprint: 8d9641685fa6927b
- Language: own
- Language archived: 753ce4f0022a96f2
- Releases: Trame on the command line
- Assembled by: Generation 42

### Generation 44

Release · `G44`

- Released by: trame
- Version: g44
- Released on: 2026-10-23
- What changes: The page is a component assembled for the browser: its entry point and its explorer are bodies of the graph, its values the graph's, the browser's globals in five implementations; the literals of the language are reported
- Fingerprint: a141a5848a796d6d
- Language: own
- Language archived: 446f44932abd9bbd
- Accepted differences: differences.diff
- Releases: Trame on the command line
- Assembled by: Generation 43

### Generation 45

Release · `G45`

- Released by: trame
- Version: g45
- Released on: 2026-10-23
- What changes: The page's program is found where the assembly writes it, named by the advancement; the releases module has a title of one line; the advance assembles and freezes both programs
- Fingerprint: ced728c24daf9348
- Language: own
- Language archived: 446f44932abd9bbd
- Releases: Trame on the command line
- Assembled by: Generation 44

### Generation 46

Release · `G46`

- Released by: trame
- Version: g46
- Released on: 2026-10-23
- What changes: The graph decides the packages' versions: trame manifest writes them into package.json; TypeScript 6.0.3 and the types of Node 22 are held below their next major, with the reason; esbuild 0.28.2, tsx 4.23.15, web-tree-sitter 0.27.1, tree-sitter-css 0.25.0; no known vulnerability, nothing behind
- Fingerprint: ff1b47202ca17d5e
- Language: own
- Language archived: 2d890e1dc7a46877
- Releases: Trame on the command line
- Assembled by: Generation 45

### Generation 47

Release · `G47`

- Released by: trame
- Version: g47
- Released on: 2026-10-24
- What changes: The engine gives the kinds and the views what they need from the graph (Lib: the algebraic structures, the lists of the language, punctuation, positions, references, dates, settings of the documents, draws, layout); the prelude names every kind, every view and the edges kinds share, and derives the names of fields and edges from their declarations
- Fingerprint: b645c7b95fecea45
- Language: own
- Language archived: 1646530513154c00
- Releases: Trame on the command line
- Assembled by: Generation 46

### Generation 48

Release · `G48`

- Released by: trame
- Version: g48
- Released on: 2026-10-24
- What changes: The lib gives the dates as the language of the documents writes them; a literal's value reaches the views
- Fingerprint: 2e61c45d55d07fe6
- Language: own
- Language archived: 9e403b58c51e8c7d
- Releases: Trame on the command line
- Assembled by: Generation 47

### Generation 49

Release · `G49`

- Released by: trame
- Version: g49
- Released on: 2026-10-24
- What changes: The punctuation is the language's: its marks are in the Language decision, and Punctuation gives those of the language decided. The kinds and the views receive the language of the declarations and the order of versions (VersionOrder, which trame audit uses too); the reports of a package and how a release reaches its language are words of the prelude; a kind names what an undecided value blocks with a noun; a literal's role has a family; the catalogue leaves the separators out of the repeated values; the seed of a law's draws is declared.
- Fingerprint: 0e3a4cfb886a5acd
- Language: own
- Language archived: 07ce4a08cc2b45a0
- Releases: Trame on the command line
- Assembled by: Generation 48

### Generation 5

Release · `G5`

- Released by: trame
- Version: g5
- Released on: 2026-10-17
- What changes: The style of history nodes is written `stroke-dasharray:4 3`, without a space; a wanted difference on the example is declared in the graph
- Fingerprint: bd17ecaa9fd4cdc7
- Language: own
- Accepted differences: ecarts.diff
- Releases: Trame on the command line
- Assembled by: Generation 4

### Generation 50

Release · `G50`

- Released by: trame
- Version: g50
- Released on: 2026-10-24
- What changes: The kinds and the views receive the graph's values: the 29 kinds, the 18 views and the 2 engine views take names from the prelude (KindName, ViewName, EdgeName, PackageReport, LanguageUse, LanguageEffect), their own fields and edges from their declarations, another kind's from it (fieldsOf, edgesOf), values, punctuation, lists, dates, positions, paths, settings, draws and versions from the lib, and their words from their catalogs: 775 literals in the language become 11. A kind names what an undecided value blocks with a noun only; the advance gives the archived language to every older generation that shares a language it cannot follow.
- Fingerprint: 0595bee532bb09c1
- Language: own
- Language archived: 0c25c647c34d39c4
- Releases: Trame on the command line
- Assembled by: Generation 49

### Generation 51

Release · `G51`

- Released by: trame
- Version: g51
- Released on: 2026-10-25
- What changes: Values with their units come from a node of the language (Units, UnitWords, UnitsOfMeasure, NumberDisplay); a text is shown visibly by a node (VisibleText, from the Unicode escape and the invisible characters); the percentiles an SLO may hold are a setting; the fields of a package and the edges of a release that the engine reads are words of the prelude (PackageField, ReleaseEdge); the catalogs count by the plural rules of their language and join with its lists; the page speaks the decided language until a payload says another; tree-sitter says which predicates of a query it keeps aside; a standard that is a language names its highlighting.
- Fingerprint: 5c678abe2b82acf4
- Language: own
- Language archived: 23d57e3cc11c9254
- Releases: Trame on the command line
- Assembled by: Generation 50

### Generation 52

Release · `G52`

- Released by: trame
- Version: g52
- Released on: 2026-10-25
- What changes: The language holds no literal: the kinds take values with their units, texts shown visibly and the percentiles of an objective from the graph, and declare under the prelude's names the fields and edges the engine reads. The prelude presumes no language: the English plural rule, joinList, formatUnit and the default language left it; dates and lists always say their language, and counts follow the plural rules of the catalog's language. The language kind reads the predicates tree-sitter keeps aside, and names the code block of its queries as their standard does.
- Fingerprint: 9f375468ee77a9d9
- Language: own
- Language archived: 4ecadc2e74354469
- Releases: Trame on the command line
- Assembled by: Generation 51

### Generation 53

Release · `G53`

- Released by: trame
- Version: g53
- Released on: 2026-10-25
- What changes: A literal in a kind or a view is an error: the language follows the rule of the bodies, one error per file with each place, which an assembly refuses.
- Fingerprint: 2d64787b40dd57e2
- Language: own
- Language archived: 4ecadc2e74354469
- Releases: Trame on the command line
- Assembled by: Generation 52

### Generation 54

Release · `G54`

- Released by: trame
- Version: g54
- Released on: 2026-10-26
- What changes: Libraries: a project imports Trame projects by name and path; their modules join its graph under the library's name, their documents, issues and lock stay their own; the index and the summary count them apart; an advance builds and keeps Trame's libraries
- Fingerprint: 56e47e707e793f47
- Language: own
- Language archived: 6939523836cb08ef
- Releases: Trame on the command line
- Assembled by: Generation 53

### Generation 55

Release · `G55`

- Released by: trame
- Version: g55
- Released on: 2026-10-26
- What changes: The standard library: std/, a Trame project of its own, holds the structures, the published standards and the design patterns; Trame and the example import it; standards, structures and vocabularies may serve a goal
- Fingerprint: 77532e277299fdaa
- Language: own
- Language archived: ecda5f73f142c24f
- Releases: Trame on the command line
- Assembled by: Generation 54

### Generation 56

Release · `G56`

- Released by: trame
- Version: g56
- Released on: 2026-10-26
- What changes: Libraries by name and at a version: code names a library #std/…, trame manifest writes the import map (through a link when the library is outside the package), the compiler is told where each name leads; trame release freezes a library's version with its documents; a project imports a library at a version
- Fingerprint: 50d7db4258ef07d0
- Language: own
- Language archived: c159d87e5a49cb9c
- Releases: Trame on the command line
- Assembled by: Generation 55

### Generation 57

Release · `G57`

- Released by: trame
- Version: g57
- Released on: 2026-10-26
- What changes: Delivery: the kind delivery names a component, its environment, a target and where it is written; trame deliver writes a page a browser opens as it is (the program bundled, the style sheets after their variables); the loading of a page and its browser realization move to the standard library
- Fingerprint: acf2864115f42aba
- Language: own
- Language archived: d00b74fb8945d994
- Releases: Trame on the command line
- Assembled by: Generation 56

### Generation 58

Release · `G58`

- Released by: trame
- Version: g58
- Released on: 2026-10-26
- What changes: Data: the kind dataset holds typed rows, the key that names them, the rules each keeps and the languages its texts are written in; a review is evidence tied to the fingerprint of what was seen, which the engine gives the kinds (lib.fingerprint)
- Fingerprint: 7a4c300ef140b947
- Language: own
- Language archived: cce6c5d4c43d02c8
- Releases: Trame on the command line
- Assembled by: Generation 57

### Generation 59

Release · `G59`

- Released by: trame
- Version: g59
- Released on: 2026-10-26
- What changes: HTML and CSS standards move to the standard library; a catalog may translate another (the same messages, in another language)
- Fingerprint: 78fc84b1b3538077
- Language: own
- Language archived: 9b0ab6f71de5af6b
- Releases: Trame on the command line
- Assembled by: Generation 58

### Generation 6

Release · `G6`

- Released by: trame
- Version: g6
- Released on: 2026-10-17
- What changes: The Mermaid spec: 14 elements; the display choices as decisions; a figure renderer that composes the spec
- Fingerprint: da2cb6aad88f9d95
- Language: own
- Releases: Trame on the command line
- Assembled by: Generation 5

### Generation 60

Release · `G60`

- Released by: trame
- Version: g60
- Released on: 2026-10-26
- What changes: An issue belongs to whoever raised it: a rule of the project that judges a library's node raises the project's issue; the rule on effects knows the language's own (asynchronous)
- Fingerprint: fb50c1bf7082eefe
- Language: own
- Language archived: 9b0ab6f71de5af6b
- Releases: Trame on the command line
- Assembled by: Generation 59

### Generation 61

Release · `G61`

- Released by: trame
- Version: g61
- Released on: 2026-10-26
- What changes: The graph's page names its project: Poselia graph, Standard library graph
- Fingerprint: 7925677d85e42bb0
- Language: own
- Language archived: 9b0ab6f71de5af6b
- Releases: Trame on the command line
- Assembled by: Generation 60

### Generation 62

Release · `G62`

- Released by: trame
- Version: g62
- Released on: 2026-10-27
- What changes: SDLC in the graph: trame ship and trame evidence, the shipment's environment, an artefact's path from its delivery
- Fingerprint: 160d8b1a169ba24e
- Language: own
- Language archived: 7f551646aaeefd4a
- Releases: Trame on the command line
- Assembled by: Generation 61

### Generation 63

Release · `G63`

- Released by: trame
- Version: g63
- Released on: 2026-10-27
- What changes: A shipment's pipeline computed once by the engine: trame ship runs it, the views can show it
- Fingerprint: def179a5fef839e8
- Language: own
- Language archived: a4237a44fc085b74
- Releases: Trame on the command line
- Assembled by: Generation 62

### Generation 64

Release · `G64`

- Released by: trame
- Version: g64
- Released on: 2026-10-27
- What changes: Two shipments of a day are two events: evidence replaced only for the same version, a dossier named by its fingerprint
- Fingerprint: 1e3bd4ce10b74b01
- Language: own
- Language archived: 5f58752909549014
- Releases: Trame on the command line
- Assembled by: Generation 63

### Generation 65

Release · `G65`

- Released by: trame
- Version: g65
- Released on: 2026-10-28
- What changes: The plan of a run elsewhere: what a runner prepares and the words that ship, computed from the graph; an artefact written by a writer of a library
- Fingerprint: a273888e24830957
- Language: own
- Language archived: cf4a8cc55357ac63
- Releases: Trame on the command line
- Assembled by: Generation 64

### Generation 66

Release · `G66`

- Released by: trame
- Version: g66
- Released on: 2026-10-28
- What changes: What a place makes available is what the graph says it publishes, never a default; the plan names what it delivers, where the evidence is, and the words that record a deployment
- Fingerprint: 19892031729e7faf
- Language: own
- Language archived: 88a097b017197d20
- Releases: Trame on the command line
- Assembled by: Generation 65

### Generation 67

Release · `G67`

- Released by: trame
- Version: g67
- Released on: 2026-10-28
- What changes: A program assembled is fingerprinted with everything it imports: a change in a body changes the candidate's fingerprint
- Fingerprint: 40fc2a709097506c
- Language: own
- Language archived: 88a097b017197d20
- Releases: Trame on the command line
- Assembled by: Generation 66

### Generation 68

Release · `G68`

- Released by: trame
- Version: g68
- Released on: 2026-10-28
- What changes: Derived obligations: a shipment follows a policy, one obligation per family (std/obligations), and derives what it must prove from what it reaches; the foundations (no literal, a sound graph) are proven by every shipment; a gap blocks or is said, as its obligation says
- Fingerprint: 53a6a93a88e4aea5
- Language: own
- Language archived: 4596818f4b19624e
- Accepted differences: differences.diff
- Releases: Trame on the command line
- Assembled by: Generation 67

### Generation 69

Release · `G69`

- Released by: trame
- Version: g69
- Released on: 2026-10-29
- What changes: What verifies code is backed by what runs it: a scenario verifies only what it wires (and what that code uses), a check what its program runs on a machine or what its artefacts carry; implementations are verified; trame doctor asks the machine; the graph page ships and is opened in Chromium; programs run with the loader resolved where the engine is installed; a failed check keeps the shipment but not the next build; the search of cycles no longer reports a vertex that only reaches a cycle; a live library's packages are the project's own
- Fingerprint: 5fd0249624d38496
- Language: own
- Language archived: 4be4b86ee3b6101e
- Releases: Trame on the command line
- Assembled by: Generation 68

### Generation 7

Release · `G7`

- Released by: trame
- Version: g7
- Released on: 2026-10-18
- What changes: No literal is let through any more: 0, 1 and `""` are recorded like the others; each literal carries its role
- Fingerprint: 83690982c0d0e95a
- Language: own
- Accepted differences: ecarts.diff
- Releases: Trame on the command line
- Assembled by: Generation 6

### Generation 70

Release · `G70`

- Released by: trame
- Version: g70
- Released on: 2026-10-29
- What changes: Evidence expires with the code: the engine fingerprints the code of each node (its declaration as written, its values, the files of its bodies) and gives it to the kinds; trame ship records with each artefact built the code it was made from and with each check the code of its program; an artefact holds while that code is the code as it is, a check while its artefacts do and its program is the one that ran
- Fingerprint: 74775e272a5487e4
- Language: own
- Language archived: f87346639e366b6d
- Accepted differences: differences.diff
- Releases: Trame on the command line
- Assembled by: Generation 69

### Generation 71

Release · `G71`

- Released by: trame
- Version: g71
- Released on: 2026-10-29
- What changes: Faster builds: the graph indexes its edges by node, so a query steps through a node's own edges (the view why, which looked for paths through every edge, took a third of a build); the reading of a program by the compiler of TypeScript and the parsing of a file by tree-sitter are kept while the process runs, given again while what they read is as it was. A build of Trame goes from about 460 to about 150 seconds
- Fingerprint: f6194e7caed45964
- Language: own
- Language archived: f87346639e366b6d
- Releases: Trame on the command line
- Assembled by: Generation 70

### Generation 72

Release · `G72`

- Released by: trame
- Version: g72
- Released on: 2026-10-29
- What changes: Evidence sealed and tied to its engine: each record of the SDLC carries a seal computed from what it says, and a record changed by hand afterwards is not counted, an error; what a program of the engine builds or checks carries the fingerprint of that engine, which a generation records beside itself (engine.json), and holds while the project pins it; a shipment assembles a program for the environment its artefact names, so the graph page carries the page's program of the engine shipped
- Fingerprint: 0daa44db2de1dd97
- Language: own
- Language archived: cb9186370639d1c6
- Releases: Trame on the command line
- Assembled by: Generation 71

### Generation 73

Release · `G73`

- Released by: trame
- Version: g73
- Released on: 2026-10-29
- What changes: trame plan says what a build would change, written nowhere; the engine evidence names is the fingerprint of its code, its prelude and its kinds (g72's carried the date of its assembled programs); trame ship judges what it just built by the engine that built it; a shipment builds first the artefacts its components produce (the page's program before the page); a node's code is fingerprinted from its declared data, whatever claim a compilation earlier in the process left applied
- Fingerprint: 66deff0d30098751
- Language: own
- Language archived: cb9186370639d1c6
- Accepted differences: differences.diff
- Releases: Trame on the command line
- Assembled by: Generation 72

### Generation 74

Release · `G74`

- Released by: trame
- Version: g74
- Released on: 2026-10-30
- What changes: A run is kept: a scenario played is given back while the code it wires and the files its project reads are as they were (in the process in the scenarios, on disk under .trame/runs on a machine, by engine); the reading of TypeScript and the syntax elements' readings are kept the same way, the kinds' laws in the process; the doctor asks that a run be kept until a file changes
- Fingerprint: 165c3268cf4619b8
- Language: own
- Language archived: 8181856b27439738
- Releases: Trame on the command line
- Assembled by: Generation 73

### Generation 75

Release · `G75`

- Released by: trame
- Version: g75
- Released on: 2026-10-30
- What changes: Dates are real: evidence counts from the day it was given; an export offers the last seven days of the project's history (a version released, evidence given), each with what had been proven by then and what was given that day, the documents that differ only by the date carried once; the day of the scenarios is the 30th of October; the view journal tells the project's history day by day
- Fingerprint: f34ec41fc249cf4c
- Language: own
- Language archived: 1deebd97967ac43b
- Releases: Trame on the command line
- Assembled by: Generation 74

### Generation 76

Release · `G76`

- Released by: trame
- Version: g76
- Released on: 2026-10-30
- What changes: A graph compiled at a day before today judges evidence as it was given (the code and the engine of that day are not known); a day of history in an export carries its documents and figures, not the views of each node
- Fingerprint: f1f5af94b6e4092f
- Language: own
- Language archived: 8115939989b9fc6b
- Releases: Trame on the command line
- Assembled by: Generation 75

### Generation 77

Release · `G77`

- Released by: trame
- Version: g77
- Released on: 2026-10-30
- What changes: A build does less: a view runs once (twice when the laws are played), one search finds a node's way to every goal, date formatters are kept, a directory listed in memory does not walk its tree, a file is hashed again only once changed; a run is told apart by the declarations of the nodes it wires as by their bodies; a day of history runs no view of a node
- Fingerprint: 18d8a17fa9d099a8
- Language: own
- Language archived: 9966fe46b969be85
- Releases: Trame on the command line
- Assembled by: Generation 76

### Generation 78

Release · `G78`

- Released by: trame
- Version: g78
- Released on: 2026-10-30
- What changes: The reading of a program by TypeScript is kept apart from its check: a body changed checks the program again but reads its modules again only when one of them changed; what a body says is kept for its text in its project, beyond the process
- Fingerprint: d2b150f6bb34c5fb
- Language: own
- Language archived: 9966fe46b969be85
- Releases: Trame on the command line
- Assembled by: Generation 77

### Generation 79

Release · `G79`

- Released by: trame
- Version: g79
- Released on: 2026-10-31
- What changes: A requirement's rule is code: written as a body (body, since g79), it receives what it reads as parameters and is held to what holds a body. The engine wires such a rule so that the node called is the rule its dependencies make (given to kinds through their views), builds a node from its body before what its kind gives from its declaration, and refuses to freeze a body amended in force
- Fingerprint: 7ce72f994d90a87d
- Language: own
- Language archived: 49119db4a1500f21
- Accepted differences: differences.diff
- Releases: Trame on the command line
- Assembled by: Generation 78

### Generation 8

Release · `G8`

- Released by: trame
- Version: g8
- Released on: 2026-10-18
- What changes: The domain behind those values: POSIX exit status, severity order, positions, depth-first search, Trame references…
- Fingerprint: df45bf57c8925c55
- Language: own
- Releases: Trame on the command line
- Assembled by: Generation 7

### Generation 80

Release · `G80`

- Released by: trame
- Version: g80
- Released on: 2026-10-31
- What changes: Units are quantities of the graph: the engine reads in the types what each declared value measures (Quantity<typeof Time>), refuses code that adds, subtracts or compares two quantities, or multiplies them when neither is a ratio, and writes every value of a quantity in its units with the words of its catalog. trame publish --migrate publishes again the declarations the language changed the form of, with why
- Fingerprint: 3ba22adcd7f03bfb
- Language: own
- Language archived: 0d666b812cb782bb
- Releases: Trame on the command line
- Assembled by: Generation 79

### Generation 81

Release · `G81`

- Released by: trame
- Version: g81
- Released on: 2026-10-31
- What changes: A3: a rule constrains another on examples; the engine says how each rule is called, and two rules that answer the same question for the same need are warned
- Fingerprint: 30942a8095e596ce
- Language: own
- Language archived: 8be4500a4d9aadd5
- Accepted differences: differences.diff
- Releases: Trame on the command line
- Assembled by: Generation 80

### Generation 82

Release · `G82`

- Released by: trame
- Version: g82
- Released on: 2026-10-31
- What changes: A2, first half: a port's effects method by method, a body has those of the methods it calls; code made of a text refuses the build
- Fingerprint: ae373c71659a40be
- Language: own
- Language archived: 99cd2acedf3b14ce
- Releases: Trame on the command line
- Assembled by: Generation 81

### Generation 83

Release · `G83`

- Released by: trame
- Version: g83
- Released on: 2026-10-31
- What changes: A2, second half: an implementation is held to what its body reaches (std's PlatformEffects, the packages' declared effects); wiring hands each node a capability limited to the methods it calls
- Fingerprint: e5498c43cb460e7d
- Language: own
- Language archived: d03618584d3ed6d9
- Releases: Trame on the command line
- Assembled by: Generation 82

### Generation 84

Release · `G84`

- Released by: trame
- Version: g84
- Released on: 2026-10-31
- What changes: A2 closed: a command another system interprets is typed by its intent (std's Command), made only by std's Commands; a cast that makes one refuses the build
- Fingerprint: e4b1b57bad050afa
- Language: own
- Language archived: 1a1128c9e4fd6ebb
- Releases: Trame on the command line
- Assembled by: Generation 83

### Generation 85

Release · `G85`

- Released by: trame
- Version: g85
- Released on: 2026-10-31
- What changes: A4a: each kind says how its values change (chosen, cited, code); trame amend says what an amendment would change, then records it where amendments go (the port, in place in the sources); an amendment awaits its owner's approval
- Fingerprint: d33961c1bb511390
- Language: own
- Language archived: 3bb158af0204c23b
- Releases: Trame on the command line
- Assembled by: Generation 84

### Generation 86

Release · `G86`

- Released by: trame
- Version: g86
- Released on: 2026-10-31
- What changes: A4b: every value amended from the page: in trame dev, a card's chosen and cited values carry an amend button and a form by their type; trame dev prepares the amendment as trame amend does, says what it would change, records it
- Fingerprint: 1b76dfe8c4e36cdd
- Language: own
- Language archived: c850998afbba6ca9
- Releases: Trame on the command line
- Assembled by: Generation 85

### Generation 87

Release · `G87`

- Released by: trame
- Version: g87
- Released on: 2026-11-01
- What changes: E1a: the language by name: a project imports #trame/kernel and #trame/kinds/* through its import map, which leads to the generation it pins (a link under .trame/ that an advance moves with the pin); its kinds and views are the language's, from the engine that reads it; where a package comes from is std's port PackageSources, realized by local paths
- Fingerprint: 1f14126f68927aac
- Language: own
- Language archived: c850998afbba6ca9
- Releases: Trame on the command line
- Assembled by: Generation 86

### Generation 88

Release · `G88`

- Released by: trame
- Version: g88
- Released on: 2026-11-01
- What changes: E1b: the compiler is led to the language's files by its names (#trame/* in TypeScript's paths, to the files where they are, never through a link); trame init starts a project: its configuration (the generation that runs, the libraries the language's home uses), its first module with its goal, the guide for agents and the skill, then its manifest
- Fingerprint: abbc9d8c61c5829e
- Language: own
- Language archived: c850998afbba6ca9
- Releases: Trame on the command line
- Assembled by: Generation 87

### Generation 89

Release · `G89`

- Released by: trame
- Version: g89
- Released on: 2026-11-01
- What changes: E1c: a relative import that leaves its package refuses the build and says the name to write (a version frozen of a library is its release's business); a library's release names the language by its name
- Fingerprint: 72ddb072c1a1b0d3
- Language: own
- Language archived: c850998afbba6ca9
- Releases: Trame on the command line
- Assembled by: Generation 88

### Generation 9

Release · `G9`

- Released by: trame
- Version: g9
- Released on: 2026-10-18
- What changes: The whole workspace in English; messages in catalog nodes, in the language the graph decides; assembly always frozen
- Fingerprint: 5e8f445aa20a896f
- Language: own
- Accepted differences: differences.diff
- Releases: Trame on the command line
- Assembled by: Generation 8

### Generation 90

Release · `G90`

- Released by: trame
- Version: g90
- Released on: 2026-11-01
- What changes: E1d: a project that installed no types is checked with those of the engine that reads it (a project outside the repository builds); std's table of the platform knows node:module's registerHooks, for the engine to lead the language's names to its own language
- Fingerprint: 196c3b0f7ac15496
- Language: own
- Language archived: c850998afbba6ca9
- Releases: Trame on the command line
- Assembled by: Generation 89

### Generation 91

Release · `G91`

- Released by: trame
- Version: g91
- Released on: 2026-11-01
- What changes: E1e: the engine leads the language's names to its own language (a peer dependency); a package node says how it joins the graph, where it comes from (by its path, from the registry of this machine) and its path; trame manifest places the packages of Trame the graph references and derives trame.json from them; npm installs the packages of every library imported
- Fingerprint: f501ff1b89e2784c
- Language: own
- Language archived: 3b7e0d08b54deb04
- Releases: Trame on the command line
- Assembled by: Generation 90

### Generation 92

Release · `G92`

- Released by: trame
- Version: g92
- Released on: 2026-11-01
- What changes: E1f: a version is published to the registry of this machine (a library's release; the promotion of a generation, its language copied for real); the engine leads the project's library names too, as peers; the launcher installs the packages of a published engine and runs it with its own tsx
- Fingerprint: 30caf57f98eafc15
- Language: own
- Language archived: 10418831c37c9ead
- Releases: Trame on the command line
- Assembled by: Generation 91

### Generation 93

Release · `G93`

- Released by: trame
- Version: g93
- Released on: 2026-11-01
- What changes: E1g: the names of a project's libraries are led to their real paths (through a link, a module would be read twice); a version published to the registry holds its manifest (ES modules); the launcher sees a published engine's missing packages as ES modules resolve them
- Fingerprint: 524fe0849917ff93
- Language: own
- Language archived: 10418831c37c9ead
- Releases: Trame on the command line
- Assembled by: Generation 92

### Generation 94

Release · `G94`

- Released by: trame
- Version: g94
- Released on: 2026-11-01
- What changes: E1h: trame init writes a project's references as package nodes of its graph; trame registry publishes the frozen generations (each with its language) and the releases of the home's libraries to the registry of this machine, which a clone elsewhere fills again with it
- Fingerprint: 619450edc36af16c
- Language: own
- Language archived: 10418831c37c9ead
- Releases: Trame on the command line
- Assembled by: Generation 93

### Generation 95

Release · `G95`

- Released by: trame
- Version: g95
- Released on: 2026-11-02
- What changes: the bundler is led by the names of packages as the engine leads Node.js: a library published once is bundled with the language and libraries of the project that delivers it
- Fingerprint: 805401dc53eb3a4a
- Language: own
- Language archived: 10418831c37c9ead
- Releases: Trame on the command line
- Assembled by: Generation 94

### Generation 96

Release · `G96`

- Released by: trame
- Version: g96
- Released on: 2026-11-03
- What changes: the engine no longer uses the prelude's units (a number of no quantity is written as it is) and reads the language through its real paths; a release holds no manifest; Trame on std 0.14.0
- Fingerprint: d4c7b4274e8a52a3
- Language: own
- Language archived: b4ae1cf9bc47d1f7
- Releases: Trame on the command line
- Assembled by: Generation 95

### Generation 97

Release · `G97`

- Released by: trame
- Version: g97
- Released on: 2026-11-03
- What changes: the language has one form: the prelude's units and the rule written as the function itself are gone; older generations that relied on them run on their archived language
- Fingerprint: f75cc6f9f159b789
- Language: own
- Language archived: f4872eb1ea3a5e35
- Releases: Trame on the command line
- Assembled by: Generation 96

### Generation 98

Release · `G98`

- Released by: trame
- Version: g98
- Released on: 2026-11-03
- What changes: the files that run a shipment elsewhere read a project's directories by their real paths, and prepare a package where it is installed
- Fingerprint: 39230ba992ae1fce
- Language: own
- Language archived: f4872eb1ea3a5e35
- Releases: Trame on the command line
- Assembled by: Generation 97

### Generation 99

Release · `G99`

- Released by: trame
- Version: g99
- Released on: 2026-11-03
- What changes: each program assembled has a launcher, what Node.js runs: it leads the names of packages as the engine does (the language, each library as the project reads it), then runs the program; a library published once runs as a peer wherever its program runs
- Fingerprint: 0e54a0035869c5d7
- Language: own
- Language archived: 20b57a86634eb57a
- Releases: Trame on the command line
- Assembled by: Generation 98

## Trame · Rendering

### Kinds and views say what; renderers say how

Architecture decision · `MeaningThenLook` · **held**

- Decided by: trame
- Context: The same answer is read in a review, in a terminal, in a page and by an agent; a kind written for one format would be wrong in the others.
- Consequences: Three points of extension: a kind says what a node is, a view which question is asked, a syntax in which format the answer comes. Renderers compose the syntax elements of their format and never read the graph.
- Rejected: Kinds that write Markdown, one format only, and the page would have to parse it back
- Serves: A specification that runs
- Applied by: Rendering does not read the graph

### Trame's documents, rendered by the library of documents

Architecture decision · `RenderedByTheLibrary` · **held**

- Decided by: trame
- Context: The renderers were the engine's: the commands of every project need them (build, view, snapshot), and a project's own command could not reach them (decided 26 November).
- Consequences: Trame's commands use the library's renderers as they use std's structures; the page's syntax and figures moved there with the page (documents 0.5.0).
- Rejected: Renderers kept in the engine, a command moved out of the engine would lose what writes its documents
- Serves: A technology is changed in one node
- Applied by: Documents in Markdown, Figures in Mermaid, The terminal in plain text, Figures in the terminal, as text, The page in HTML, The page's figures in SVG, The formats of a command's documents

### The formats of a command's documents

Technical choice · `AnswersAsChosen` · **held**

- Decided by: trame
- Context: --format is an option of every command (std's): the project chooses the formats it offers, its default first.
- In: Test
- Serves: A technology is changed in one node

### Documents in Markdown

Technical choice · `DocumentsInMarkdown` · **held**

- Decided by: trame
- Context: The documents are read in reviews, in editors, on forges, and compared line by line by the advance: their syntax must be text that every one of them displays.
- Consequences: Another syntax for the files is a realization of "Syntax of the documents written as files" and this choice changed: the renderer, the views and the kinds do not change; the figures stay a choice of their own.
- Rejected: HTML only, unreadable as plain text, and a review no longer compares lines; AsciiDoc or reStructuredText, less well displayed by forges and editors; Plain text, no links, no tables, no figures
- In: Local, Test
- Serves: A technology is changed in one node

### Figures in Mermaid

Technical choice · `FiguresInMermaid` · **held**

- Decided by: trame
- Context: A figure of a document must be drawn by the forges and editors that display the document, and stay text that a review compares.
- Consequences: The Markdown writer puts the lines of a figure in a code block, in the language the drawing says: figures as text in the documents would be the text figures answering "Figures of the documents written as files" too, and this choice changed; the writer does not change.
- Rejected: Images (SVG, PNG), to regenerate at every change, and silent in a text review; Graphviz (DOT), neither GitHub nor GitLab draws it; PlantUML, needs a rendering server
- In: Local, Test
- Serves: A technology is changed in one node

### The page's figures in SVG

Technical choice · `PageFiguresDrawn` · **held**

- Decided by: trame
- Context: The page's script drew the figures, outside the graph, with its own geometry and its own words; only the exploration of a large graph needs the browser, where it follows the reader's clicks.
- Consequences: Graphs, legends and timelines are written by the engine, with the geometry of the decisions of appearance; the place of an explored graph carries its index, and the page's script draws the explorer there.
- Rejected: Mermaid in the page, a library of several hundred kilobytes, and diagrams that cannot be explored; Everything drawn by the page's script, a renderer outside the graph, whose numbers no decision holds
- In: Local, Test
- Serves: A technology is changed in one node

### The page in HTML

Technical choice · `PageInHtml` · **held**

- Decided by: trame
- Context: The page wrote its own HTML from the intermediate format, in its script: a second renderer, outside the graph, whose words and layout could drift from the documents'.
- Consequences: The payload holds each document in Markdown, in text and in HTML; the page puts the HTML in place and draws the explorer of a large graph. A page in another markup would be another realization of "Syntax of the page".
- Rejected: HTML written by the page's script, a renderer outside the graph, with its own words; Markdown converted to HTML in the browser, a library in the page, and what Markdown cannot say (statuses, the views of a card) lost
- In: Local, Test
- Serves: A technology is changed in one node

### Figures in the terminal, as text

Technical choice · `TerminalFiguresAsText` · **held**

- Decided by: trame
- Context: A terminal draws no diagram: a figure must read as lines.
- Consequences: The terminal syntax indents the lines of a figure like any other content.
- Rejected: Mermaid in the terminal, its source does not read as a figure
- In: Local, Test
- Serves: A technology is changed in one node

### The terminal in plain text

Technical choice · `TerminalInText` · **held**

- Decided by: trame
- Context: A terminal shows characters: marks of a syntax (asterisks, pipes, tags) would be noise there.
- Consequences: A view printed in Markdown is the --format md option, which renders with the files' renderer; a terminal syntax with colours would be another realization of "Syntax of the terminal".
- Rejected: Markdown in the terminal, its marks are noise when they are not displayed; ANSI colours, lost in logs and pipes, and the scenarios compare text
- In: Local, Test
- Serves: A technology is changed in one node

## Trame · Scenarios

### An entry point for callers to identify, in the example

Decision · `AdmittedEntry`

- Decided by: trame
- Value: { component: ReservationsApi, environment: Local, entry: api.ReadReservation }

### A day an amendment of a body is in force

Decision · `AmendedDay`

- Decided by: trame
- Value: { day: 2026-11-15, rule: cancellation.Refund, criteria: cancellation.RefundCriteria, amendment: committee.UltraLaunch, reservation: { charger: ultra, price: 40 }, lead: 0, component: ReservationsApi, environment: Local }

### Branches to class

Decision · `BranchSamples`

- Decided by: trame
- Value: { hidden: { form: if, file: sample.ts, line: 1, condition: settings.mode === Modes.fast, reads: { reads: { parameter: settings, by: member }, input: false, fixed: false }, comparisons: { test: equality, sides: { reads: { parameter: settings, by: member }, input: false, fixed: false }, { reads: , input: false, fixed: true } } }, rule: { form: conditional, file: sample.ts, line: 2, condition: fee > limit.value, reads: { reads: { parameter: limit, by: member }, input: true, fixed: false }, comparisons: { test: threshold, sides: { reads: , input: true, fixed: false }, { reads: { parameter: limit, by: member }, input: false, fixed: false } }, reached: { line: 1, column: 2 }, ways: { line: 1, column: 10 }, { line: 1, column: 20 }, unwritten: false }, brings: { settings: decided, limit: decided }, data: rules.NotStartedYet, counted: { [1,2]: 3, [1,10]: 3 } }

### How the documents write what they show, checked

Decision · `DocumentWordsData`

- Decided by: trame
- Value: { day: { iso: 2026-10-17, written: 17 October 2026, short: 17 Oct, month: Oct }, list: { items: kinds, views, the prelude, conjunction: kinds, views and the prelude }, durations: { seconds: 900, written: 15 min }, { seconds: 7200, written: 2 h }, { seconds: 45, written: 45 s }, ratio: { value: 0.5, written: 50% }, units: { time: hour, 3600, minute, 60, second, 1, millisecond, 0, ratio: percent, 0.01 }, hidden: { text: a b, shown: "a\u00a0b" }, plain: a b, versions: { older: 1.9.0, newer: 1.10.0, behind: { current: 2.1.0, latest: 4.0.0, breaking: 2 }, { current: 0.3.1, latest: 0.5.0, breaking: 2 } } }

### Shape of the example

Decision · `ExampleShape`

- Decided by: trame
- Value: { scenarios: 9 }

### Expected differences on the example

Decision · `ExpectedDifferences`

- Decided by: trame
- Value: {  }

### The names the sample add-ons give, and the order a choice gives them in: the second first.

Decision · `ExtensionSamples`

- Decided by: trame
- Value: { first: first, second: second }

### An entry point guarded by rules, in the example

Decision · `GuardedEntry`

- Decided by: trame
- Value: { component: ReservationsApi, environment: Local, entry: api.CancelForADriver, guards: { effect: permit, rule: rules.NotStartedYet }, { effect: deny, rule: rules.OnAnUltraCharger }, { effect: deny, rule: rules.AboveTheirLimit } }

### What the scenario of the judgment answers

Decision · `JudgingData`

- Decided by: trame
- Value: { noSeverity: fatal, failure: The way of judging broke }

### A name read apart

Decision · `NameReadApart`

- Decided by: trame
- Value: { specifier: #std/algebra, elsewhere: ../staged }

### What the engine's reckoning is checked with

Decision · `ReckoningData`

- Decided by: trame
- Value: { relation: { a: b, b: c, c: a, d: a }, cycleStarts: a, seeds: kind laws, view laws, draws: 20, bounds: { lo: 1, hi: 6 }, reference: { ref: engine.Compiler, module: engine, identifier: Compiler }, library: { module: std/algebra, name: std, own: algebra }, fingerprinted: { value: { a: 1, b: 2 }, reordered: { b: 2, a: 1 }, changed: { a: 1, b: 3 } }, without: { value: { name: Mountain, marks: { title: Feet, label: 1, 2 }, { title: Crown, label: 3, 4 }, shape: { at: 0, 0, rests: feet } }, paths: marks.label, shape.at, left: { name: Mountain, marks: { title: Feet }, { title: Crown }, shape: { rests: feet } } }, place: { file: src/engine.ts, tsLine: 9, line: 10, written: src/engine.ts:10 } }

### A file with a type error

Decision · `TypedSamples`

- Decided by: trame
- Value: { dir: ../typed, broken: broken.ts, missing: missing.ts }

### A sample extension point

Port · `SampleAddOns`

- Owner: trame
- Declared effects: { name:  }
- Extension point: true

### The first sample add-on

Function · `FirstSampleAddOn` · **held**

- Owner: trame
- Parameters: { samples: scenarios.ExtensionSamples }
- Implements: A sample extension point
- Depends on: The names the sample add-ons give, and the order a choice gives them in: the second first.

### The second sample add-on

Function · `SecondSampleAddOn` · **held**

- Owner: trame
- Parameters: { samples: scenarios.ExtensionSamples }
- Implements: A sample extension point
- Depends on: The names the sample add-ons give, and the order a choice gives them in: the second first.

### The sample add-ons, second first

Technical choice · `SampleAddOnsInOrder` · **held**

- Decided by: trame
- Context: An extension point is answered by every realization one choice makes, in its order: the scenario must see that order, not the order of the declarations.
- Chooses: The second sample add-on, The first sample add-on
- In: Test

### Add-ons, in the order chosen

Scenario · `AddOnsInOrder` · **held**

- Owner: trame
- Parameters: { addOns: scenarios.SampleAddOns, samples: scenarios.ExtensionSamples, messages: messages.ScenarioMessages }
- Verifies: The first sample add-on, The second sample add-on
- In: Test
- Depends on: A sample extension point, The names the sample add-ons give, and the order a choice gives them in: the second first., Messages of the scenarios

### What an audience asks is written before the body

Scenario · `AdmissionWrittenBeforeTheBody` · **held**

- Owner: trame
- Parameters: { compiler: engine.Compiler, currentProcess: architecture.Process, assembly: engine.Assembly, clock: architecture.Clock, given: scenarios.AdmittedEntry, counts: std/algebra.Counts, messages: messages.ScenarioMessages }
- Verifies: Assembly, TypeScript writer
- In: Test
- Depends on: Compiler, Process, Assembly, Clock, An entry point for callers to identify, in the example, Messages of the scenarios

### A body amended runs amended

Scenario · `AmendedBodiesRun` · **held**

- Owner: trame
- Parameters: { compiler: engine.Compiler, currentProcess: architecture.Process, assembly: engine.Assembly, frozen: conventions.FrozenApi, given: scenarios.AmendedDay, counts: std/algebra.Counts, messages: messages.ScenarioMessages }
- Verifies: Compiler, Wiring, Assembly, TypeScript writer
- In: Test
- Depends on: Compiler, Process, Assembly, The frozen API, A day an amendment of a body is in force, Messages of the scenarios

### Each branch classed by what decides it

Scenario · `BranchesClassed` · **held**

- Owner: trame
- Parameters: { classing: branches.BranchClassing, given: scenarios.BranchSamples, compiler: engine.Compiler, currentProcess: architecture.Process, clock: architecture.Clock, counts: std/algebra.Counts, messages: messages.ScenarioMessages }
- Verifies: How a branch is classed, Compiler, Static reading
- In: Test
- Depends on: How a branch is classed, Branches to class, Compiler, Process, Clock, Messages of the scenarios

### The described engine compiles the example

Scenario · `CompileExample` · **held**

- Owner: trame
- Parameters: { compiler: engine.Compiler, currentProcess: architecture.Process, clock: architecture.Clock, shape: scenarios.ExampleShape, counts: std/algebra.Counts, messages: messages.ScenarioMessages }
- Verifies: Compiler, Project, Static reading, Wiring, Graph, TypeScript compiler, tsx loader, Trame's prelude, Files in memory, over the disk, Node paths, Example process, Results kept in the process, Readings kept on disk, One place for every engine
- In: Test
- Depends on: Compiler, Process, Clock, Shape of the example, Messages of the scenarios

### V8 counts each way

Scenario · `CountedEachWay` · **held**

- Owner: trame
- Parameters: { coverage: architecture.CodeCoverage, twoWays: branches.TwoWays, given: branches.TwoWaysPlaces, messages: messages.ScenarioMessages }
- Verifies: V8's coverage, A sample of two ways
- In: Test
- Depends on: What the code ran, A sample of two ways, Where the sample's branch is, Messages of the scenarios

### The documents write in the decided language

Scenario · `DocumentWords` · **held**

- Owner: trame
- Parameters: { dates: documents/language.Dates, lists: documents/language.Lists, units: documents/language.Units, visible: documents.VisibleText, punctuation: documents/language.Punctuation, language: documents/language.DocumentsWrittenIn, versions: packages.VersionOrder, data: scenarios.DocumentWordsData, symbols: std/measures.UnitSymbols, texts: std/algebra.Texts, messages: messages.ScenarioMessages }
- Verifies: Visible text, Order of versions
- In: Test
- Depends on: Visible text, Order of versions, How the documents write what they show, checked, Messages of the scenarios

### EngineReckons

Scenario · `EngineReckons` · **held**

- Owner: trame
- Parameters: { cycles: engine.Cycles, generator: engine.Generator, fingerprints: engine.Fingerprints, references: engine.References, positions: engine.Positions, data: scenarios.ReckoningData, messages: messages.ScenarioMessages }
- Verifies: Cycles, Pseudo-random generator, Fingerprints, References, Positions
- In: Test
- Depends on: Cycles, Pseudo-random generator, Fingerprints, References, Positions, What the engine's reckoning is checked with, Messages of the scenarios

### The graph as before

Scenario · `GraphLikeBefore` · **held**

- Owner: trame
- Parameters: { preparation: commands.Preparation, expected: scenarios.ExpectedDifferences, layout: conventions.Layout, reading: architecture.FileReading, paths: architecture.Paths, currentProcess: architecture.Process, encodings: std/system.NodeEncodings, line: conventions.TrameCommands, messages: messages.ScenarioMessages }
- Verifies: Preparation, Compilation API, Views, Machine outputs, Lock, Stopped clock
- In: Test
- Depends on: Preparation, Expected differences on the example, Project layout, File reading, Paths, Process, Trame's commands, Messages of the scenarios

### The rules that guard an entry point are built with it

Scenario · `GuardsBuiltWithTheEntry` · **held**

- Owner: trame
- Parameters: { compiler: engine.Compiler, currentProcess: architecture.Process, assembly: engine.Assembly, clock: architecture.Clock, given: scenarios.GuardedEntry, frozen: conventions.FrozenApi, counts: std/algebra.Counts, messages: messages.ScenarioMessages }
- Verifies: Assembly, TypeScript writer
- In: Test
- Depends on: Compiler, Process, Assembly, Clock, An entry point guarded by rules, in the example, The frozen API, Messages of the scenarios

### A project judges harder, never softer

Scenario · `JudgingHarder` · **held**

- Owner: trame
- Parameters: { judged: engine.JudgedHarder, data: scenarios.JudgingData, messages: messages.ScenarioMessages }
- Verifies: Judged harder
- In: Test
- Depends on: Judged harder, What the scenario of the judgment answers, Messages of the scenarios

### The laws of the kinds hold

Scenario · `KindLaws` · **held**

- Owner: trame
- Parameters: { laws: engine.Laws, compiler: engine.Compiler, currentProcess: architecture.Process, clock: architecture.Clock, counts: std/algebra.Counts, messages: messages.ScenarioMessages }
- Verifies: Laws
- In: Test
- Depends on: Laws, Compiler, Process, Clock, Messages of the scenarios

### Another project read apart

Scenario · `ReadApart` · **held**

- Owner: trame
- Parameters: { compiler: engine.Compiler, loader: architecture.ModuleLoader, currentProcess: architecture.Process, paths: architecture.Paths, given: scenarios.NameReadApart, messages: messages.ScenarioMessages }
- Verifies: Compiler, tsx loader
- In: Test
- Depends on: Compiler, Module loader, Process, Paths, A name read apart, Messages of the scenarios

### TypeScript 7 checks as TypeScript 6 does

Scenario · `TypesCheckedAsTypeScriptSixChecks` · **held**

- Owner: trame
- Parameters: { check: architecture.TypeChecking, six: platform.CheckedByTypeScriptSix, options: engine.TypeScriptOptions, samples: scenarios.TypedSamples, currentProcess: architecture.Process, paths: architecture.Paths, counts: std/algebra.Counts, messages: messages.ScenarioMessages }
- Verifies: Checked by TypeScript 6, Checked by TypeScript 7
- In: Test
- Depends on: Type checking, Checked by TypeScript 6, Options of the static reading, A file with a type error, Process, Paths, Messages of the scenarios

## Trame · SDLC

### Who advances, and what changes

Decision · `AdvanceSample`

- Decided by: trame
- Value: { person: claude, what: A change }

### How the graph page is opened

Decision · `GraphPageOpening`

- Decided by: trame
- Value: { settle: 2 }

### What the scenario of the graph page shows

Decision · `GraphPageScenarioData`

- Decided by: trame
- Value: { error: The page broke }

### How a generation advances

Decision · `HowAGenerationAdvances`

- Decided by: trame
- Value: { assembled: TrameCli, TrameSdlc, environment: Local, shipment: NextGeneration }
- Rejected: Each step typed by hand, three commands and the candidate called by its path, in an order nothing checked (until g118); Shipped by the generation in place, what it built would be judged by the engine that is leaving: evidence of another engine than the one pinned once it is deployed

### How the repository merges into main

Decision · `MainBranch`

- Decided by: trame
- Value: { branch: main, checks: trame, std, ci, data, team, machine, commands, documents, judgment, access, signatures, reservations, poselia, upToDate: false, approvals: 0, method: merge, autoMerge: true, deletesMerged: true, pages: true }
- Rejected: Squashed, a branch would merge as one commit, and the generations it advances are each a commit; An approval required, the person who opens a pull request with their own account cannot approve it; Up to date with main first, each pull request would merge main into itself again, and run its checks again, whenever another one merged; The check of geometry, geometry runs from the registry of a machine, which a runner of GitHub does not have yet; Pages now, the site that gathers Trame's graph and Poselia's preview is still to be decided

### How a generation is published on npm

Decision · `NpmSettings`

- Decided by: trame
- Value: { on: { branches: main }, job: trame-npm, runsOn: ubuntu-24.04, node: 24, artefacts: { days: 1 }, runner: github-actions, packages: true }
- Rejected: Published from a person's machine at each generation, a token would live on a machine, and nothing would say which workflow published; Published by the advance that promotes it, the promotion runs on a person's machine, before the pull request that brings it into main is reviewed

### The machines Trame runs on

Decision · `OurMachines`

- Decided by: trame
- Value: { systems: linux, darwin, node: 22 }
- Rejected: Windows too, trame.sh is a POSIX shell script, and the links under .trame are symbolic ones; Node 20, the engine's loader registers its hooks with module.registerHooks, which Node 22 brings

### How a pull request is checked on GitHub

Decision · `PullRequestsOnGitHub`

- Decided by: trame
- Value: { on: { pullRequests: main }, job: trame, runsOn: ubuntu-24.04, node: 22, artefacts: { days: 30 }, runner: github-actions, pullRequest: { review: false } }
- Rejected: Only when a pull request touches the project, GitHub keeps a pull request waiting for a check it requires and that never ran; Merged by GitHub whatever it changes, what people decided would reach main without a person; The review of the branch, Trame publishes nothing yet: its graph is published once the plan is done

### The repository's projects

Decision · `RepositoryProjects`

- Decided by: trame
- Value: { name: trame, dir: ., runners: RunnersWritten, reads: reservations, staged }, { name: std, dir: std, runners: RunnersWritten }, { name: ci, dir: ci, runners: RunnersWritten }, { name: team, dir: libs/team, runners: RunnersWritten }, { name: data, dir: libs/data, runners: RunnersWritten }, { name: machine, dir: libs/machine, runners: RunnersWritten }, { name: judgment, dir: libs/judgment, runners: RunnersWritten }, { name: commands, dir: libs/commands, runners: RunnersWritten }, { name: documents, dir: libs/documents, runners: RunnersWritten }, { name: npm, dir: libs/npm, runners: RunnersWritten }, { name: access, dir: libs/access, runners: RunnersWritten }, { name: signatures, dir: libs/signatures, runners: RunnersWritten }, { name: geometry, dir: libs/geometry }, { name: reservations, dir: examples/reservations, runners: RunnersWritten, scenarios: true }, { name: staged, dir: examples/staged }, { name: poselia, dir: apps/poselia, runners: RunnersWritten }
- Rejected: Found on the disk, by their trame.json, a generation keeps a copy of the example, which is not a project of the repository; In the order they are carried, the order follows from the libraries each one imports; what one reads besides is said

### The repository left by hand, in the scenario

Decision · `RepositoryScenarioData`

- Decided by: trame
- Value: { left: { methods: merge, squash, rebase, autoMerge: false, deletesMerged: false, protected: false, checks: trame, upToDate: false } }

### When the site is made on GitHub

Decision · `SiteOnGitHub`

- Decided by: trame
- Value: { on: { manual: true, branches: main }, runsOn: ubuntu-24.04, node: 22, artefacts: { days: 1 }, runner: github-actions, pages: true, alsoInstalls: std, ci, libs/team, libs/data, libs/machine, libs/judgment, libs/commands, libs/documents, libs/access, libs/signatures, examples/reservations }
- Rejected: On a schedule, the site would show main as it was hours before; The site kept as an artefact for days, GitHub serves it once deployed: the artefact is only how it reaches Pages

### Trame's repository

Decision · `TheRepository`

- Decided by: trame
- Value: { name: advancedcognitivesystems-ai/trame }

### What Trame's site holds

Decision · `TrameSiteParts`

- Decided by: trame
- Value: { root: trame, graphs: graphs, apart: poselia, apps:  }
- Rejected: A home page that lists every part, Trame's graph already leads to each project; Every graph under graphs/, Trame's too, the repository is Trame's: its address opens Trame's graph; Poselia's public page under poselia/, Poselia's public version waited for its own approval, and the whole site with it, from 10 to 19 December; Poselia's last public page, copied as it was, the site would still read Poselia's files, and show a page Poselia's own workflows no longer answer for

### A project that uses Trame keeps its own workflows

Architecture decision · `ApartFromTrame` · **held**

- Decided by: trame
- Context: The site gathered Trame's graphs and Poselia's public page: Poselia's public version waited for an approval in its own environment, and the whole site with it, refused from 10 to 19 December. Trame's scenarios had run on Poselia until 18 December for the same reason.
- Consequences: Trame's site shows Trame's graphs alone and installs nothing of Poselia's. Poselia's page is served where Poselia decides, once it has a place of its own; its shipment that gave its page to Trame's site gives nothing any more.
- Rejected: Poselia's page under poselia/, as its public version shipped it, the site waited for Poselia's approvals; Poselia's last public page, copied as it was, the site would still read Poselia's files, and show a page Poselia's own workflows no longer answer for; Poselia in a repository of its own now, the move is longer than the need; its workflows are already its own
- Serves: A specification that runs
- Applied by: How Trame's site is made, What Trame's site holds

### What people decided is merged by a person

Architecture decision · `MergedByPeopleWhenTheyDecided` · **held**

- Decided by: trame
- Context: Most pull requests change code, which its checks prove; a few change what people decided (a lock), which a check cannot approve for them.
- Consequences: The project chooses std's way MergedUnlessDecided: GitHub merges a pull request once it holds, unless it changes a lock; the workflow keeps it from merging then, and pull-request says why.
- Rejected: Merged by GitHub whatever it changes, what people decided would reach main without a person; Merged by a person, always, each pull request would wait for a person, even one that changes nothing people decided
- Serves: A specification that runs
- Applied by: Merged once it holds, unless people decided

### One site, made from the graphs

Architecture decision · `OneSiteFromTheGraphs` · **unknown**

- Decided by: trame
- Context: The graphs' pages and Poselia were shown by downloading an artefact of a run: nothing had an address, and nothing said which page of Poselia was public.
- Consequences: Trame's graph says what the site holds; std's make-site exports each graph and has each app given by its own project's shipment, which follows the shipment that made it public; GitHub Pages serves what the workflow deploys. A site refused while an app is not the file its public version shipped.
- Rejected: A branch the site is pushed to, every deployment would be a commit of what a build makes; The artefacts of the last runs, gathered, what GitHub keeps for thirty days would vanish from the site, and nothing would prove it is the approved file
- Serves: A specification that runs
- Applied by: How Trame's site is made, The site Trame takes from std, The site on GitHub Pages, The site's workflow

### Trame's page carries its day, and links to its history

Architecture decision · `OurPageLinksItsHistory` · **held**

- Decided by: trame
- Context: Trame's exported page carried every date its graph changes at and the last days something was given: it reached 20 MB, and its artifact could no longer be published.
- Consequences: The page weighs what one day weighs. Each commit of main keeps Trame's documents and graph as they were: the page links to the commits that changed them, and a generation is the commit that froze it.
- Rejected: Every date in the page, the page grows with the history, and a host refuses it past 16 MB; Its history on Trame's site, the site would keep a copy of each day the repository keeps already
- Serves: A specification that runs
- Applied by: Trame's history, on GitHub, Where Trame is, on the machine

### The repository brought onto npm by one command

Architecture decision · `PublishedFromTheRoot` · **unknown**

- Decided by: trame
- Context: npm attaches a publisher of trust only to a package it holds: the first version of each package of the repository is a person's to publish, logged in to npm, then its workflow attached with a second factor. Typed project by project, that is a path into each library and npm's own commands, outside the graph that says which workflow publishes each package.
- Consequences: Trame takes libs/npm's npm-publish-all with its npm-publish (GenerationsPublished): ./trame.sh npm-publish-all --first, at the repository's root, runs npm-publish in each project npm names, the language last, and attaches to each package the workflow its graph declares to run its shipment to npm. Run without --first, it publishes what npm does not hold yet.
- Rejected: npm-publish typed in each project, a person walks the repository by hand, a path into each library, never what Trame's commands are; npm-publish-all in place of npm-publish, a project's workflow publishes that project alone; The workflows attached by hand, on npm's site, the graph says which workflow publishes each package: attached by hand, the two could differ
- Serves: A specification that runs
- Applied by: Trame's generations published from a machine

### What a project reads is said once

Architecture decision · `ReadsSaidOnce` · **held**

- Decided by: trame
- Context: Trame's scenarios compile Poselia, whose code imports three. trame install, which installs the repository's packages, each library's and the project's, left Poselia's out: on a repository just cloned, six scenarios of Trame failed. Trame's workflows installed them only because their settings listed apps/poselia by hand, and the repository's projects said Trame read the example alone.
- Consequences: RepositoryProjects says what each project reads besides its libraries: a propagation carries those first, and the engine installs their packages with the project's, by trame install on a machine and by the plan of a run on a runner (PackagesWhereTheyLie, through the port ProjectsRead). A workflow's settings install nothing besides.
- Rejected: The directories listed in each workflow's settings, one list per workflow, which trame install never reads: a machine and a runner would install different things; Every project of the repository, a build would wait for the packages of projects it never reads; A package of the graph that joins as a project read, a word the manifest, the upgrade and npm's manifests would each have to leave aside
- Serves: A single source of truth
- Applied by: What a project reads, as the repository says

### The engine on npm

Architecture decision · `TheEngineOnNpm` · **unknown**

- Decided by: trame
- Context: A project outside Trame's repository installs the engine from npm: npm must hold each generation with its language and its launcher, and the libraries it runs with, without how Trame makes its versions nor the people who make them.
- Consequences: A generation records what its program reaches (engine.json, since g172); libs/npm's npm-publish publishes the newest one through GenerationsOfTheLanguage: its program, the sources it reaches, the language it was frozen with, its launcher as the package's command (npx trame), its libraries as dependencies at their very versions; from GitHub Actions at each push on main (OnNpm, NpmWorkflow).
- Rejected: One file, bundled with its libraries, the libraries copied into it, never shared with a project that reads the same version, and nothing npm could check; The whole generation as it is frozen, Trame's making and its people would leave with it
- Serves: A specification that runs
- Applied by: The language's generations, on npm, Trame's generations published from a machine, How a generation is published on npm

### Trame's SDLC

Component · `TrameSdlc`

- Owner: trame
- Language: typescript
- Startup: { exposure: std/tooling.ProgramCommands }
- Deployed in: Local

### What the graph page is asked

Function · `GraphPageSelectors` · **held**

- Owner: trame
- Parameters: { regions: documents/page.PageRegions, markup: documents/markup.DocumentMarkup, attribute: documents/html.AttributeSelector, html: std/html.Html, css: std/html.Css, svg: std/html.Svg }
- Serves: A specification that runs

### What the machine runs, for Trame

Function · `OurMachineSettings` · **unknown**

- Owner: trame
- Parameters: { machines: sdlc.OurMachines }
- Depends on: The machines Trame runs on

### Where Trame is on GitHub

Function · `OurPlaceOnGitHub` · **held**

- Owner: trame
- Parameters: { repository: sdlc.TheRepository, main: sdlc.MainBranch, layout: conventions.Layout }
- Serves: A specification that runs
- Depends on: Trame's repository, How the repository merges into main, Project layout

### How a version is carried across Trame's repository

Function · `OurPropagation` · **held**

- Owner: trame
- Parameters: { layout: conventions.Layout, start: conventions.ProjectStart, typescript: std/languages.TypeScript, posix: std/system.Posix, texts: std/algebra.Texts, line: conventions.TrameCommands, variables: conventions.TrameEnvironment, day: platform.TestDay, projects: sdlc.RepositoryProjects }
- Serves: A specification that runs
- Depends on: Project layout, How a project starts, Trame's commands, Trame's environment, Day of the scenarios, The repository's projects

### How Trame's pull requests are opened

Function · `OurPullRequests` · **held**

- Owner: trame
- Parameters: { repository: sdlc.TheRepository, main: sdlc.MainBranch, layout: conventions.Layout, projects: sdlc.RepositoryProjects }
- Serves: A specification that runs
- Depends on: Trame's repository, How the repository merges into main, Project layout, The repository's projects

### How Trame's site is made

Function · `OurSite` · **held**

- Owner: trame
- Parameters: { site: sdlc.SiteFiles, parts: sdlc.TrameSiteParts, projects: sdlc.RepositoryProjects, layout: conventions.Layout, line: conventions.TrameCommands, posix: std/system.Posix, texts: std/algebra.Texts }
- Serves: A specification that runs
- Depends on: The repository's site, What Trame's site holds, The repository's projects, Project layout, Trame's commands

### What a project of Trame's repository reads

Function · `ReadAsTheRepositorySays` · **held**

- Owner: trame
- Parameters: { projects: sdlc.RepositoryProjects, paths: architecture.Paths }
- Serves: A single source of truth
- Implements: What a project reads besides its libraries
- Depends on: The repository's projects, Paths

### Advance

Entry point · `AdvanceAGeneration` · **held**

- Owner: trame
- Trigger: { type: command, name: advance }
- Parameters: { runs: std/tooling.ProgramRuns, currentProcess: architecture.Process, events: std/system.NodeEvents, exit: std/system.ExitStatus, layout: conventions.Layout, line: conventions.TrameCommands, advancing: sdlc.HowAGenerationAdvances, candidate: sdlc.EngineCandidate, typescript: std/languages.TypeScript, names: typescript.ProgramNames, say: sdlc.SdlcWords, posix: std/system.Posix, texts: std/algebra.Texts, sequences: std/algebra.Sequences }
- Serves: A specification that runs
- Part of: Trame's SDLC
- Depends on: Process, Project layout, Trame's commands, How a generation advances, The candidate engine, Names of a program, What the programs of Trame's SDLC say

### Set the repository's settings

Entry point · `ApplyTheRepositorySettings` · **held**

- Owner: trame
- Trigger: { type: command, name: apply-repository-settings }
- Parameters: { repository: std/repository.RepositoryApi, name: sdlc.TheRepository, settings: sdlc.MainBranch, compared: std/repository.RepositoryCompared, say: sdlc.SdlcWords, exit: std/system.ExitStatus, counts: std/algebra.Counts }
- Serves: A specification that runs
- Part of: Trame's SDLC
- Depends on: Trame's repository, How the repository merges into main, What the programs of Trame's SDLC say

### Open the graph page

Entry point · `OpenTheGraphPage` · **held**

- Owner: trame
- Trigger: { type: command, name: open-graph-page }
- Parameters: { browser: std/tooling.HeadlessBrowser, page: sdlc.GraphPage, language: messages.Language, selectors: sdlc.GraphPageSelectors, opening: sdlc.GraphPageOpening, say: sdlc.SdlcWords, exit: std/system.ExitStatus, counts: std/algebra.Counts }
- Serves: A specification that runs
- Part of: Trame's SDLC
- Depends on: The graph page, Language, What the graph page is asked, How the graph page is opened, What the programs of Trame's SDLC say

### Read the repository's settings

Entry point · `ReadTheRepositorySettings` · **held**

- Owner: trame
- Trigger: { type: command, name: read-repository-settings }
- Parameters: { repository: std/repository.RepositoryApi, name: sdlc.TheRepository, settings: sdlc.MainBranch, compared: std/repository.RepositoryCompared, say: sdlc.SdlcWords, exit: std/system.ExitStatus, counts: std/algebra.Counts }
- Serves: A specification that runs
- Part of: Trame's SDLC
- Depends on: Trame's repository, How the repository merges into main, What the programs of Trame's SDLC say

### What the programs of Trame's SDLC say

Message catalog · `SdlcWords`

- Owner: trame
- Written in: Language

### The language's generations, on npm

Implementation · `GenerationsOfTheLanguage` · **unknown**

- Owner: trame
- Parameters: { project: std/engine.TheProject, records: generations.ReleaseRecords, reading: architecture.FileReading, trees: architecture.FileTrees, paths: architecture.Paths, layout: conventions.Layout, names: conventions.LanguageNames, start: conventions.ProjectStart, specifiers: std/system.NodeModuleSpecifiers, encodings: std/system.NodeEncodings }
- Depends on: Records of the releases, File reading, File trees, Paths, Project layout, The language's names, How a project starts

### GitHub merges once it holds, asked in a session

Technical choice · `AutoMergeInASession` · **unknown**

- Decided by: trame
- Context: A session's proxy refuses GitHub's GraphQL, and offers PUT on the pull request's ccr/auto_merge instead.
- In: A session of Claude Code

### GitHub merges once it holds, asked by its command line

Technical choice · `AutoMergeOnTheMachine` · **unknown**

- Decided by: trame
- Context: GitHub asks the automatic merge by GraphQL, which GitHub's command line calls with the token of the person.
- In: Local

### The commands Trame takes from std

Technical choice · `CommandsOfStd` · **held**

- Decided by: trame
- Context: Opening a pull request and carrying a version across the repository were done by hand, with gh and a loop of trame.sh, differently each time.
- Rejected: Commands of Trame's own, any project of a repository opens pull requests: std writes them once, Trame chooses them
- Chooses: How Trame's pull requests are opened, How a version is carried across Trame's repository
- In: Local, A session of Claude Code
- Serves: A specification that runs

### The commands Trame takes from libs/commands

Technical choice · `CommandsWrittenOnce` · **unknown**

- Decided by: trame
- Context: The engine's commands reached its modules directly: a project could neither choose them nor specialize them, and a command of its own could not compute what they computed.
- Consequences: Chosen for Local only: the dispatch asks for no environment. The engine's own commands stay until the generation that removes them.
- In: Local
- Serves: A specification that runs

### Trame's generations published from a machine

Technical choice · `GenerationsPublished` · **unknown**

- Decided by: trame
- Chooses: The language's generations, on npm
- In: Local
- Serves: A specification that runs

### Trame's history, on GitHub

Technical choice · `OurHistoryOnGitHub` · **held**

- Decided by: trame
- In: Local, Test
- Serves: A specification that runs

### Where Trame is, on the machine

Technical choice · `OurPlaceChosen` · **held**

- Decided by: trame
- Chooses: Where Trame is on GitHub
- In: Local
- Serves: A specification that runs

### Trame's settings in the scenarios

Technical choice · `OurSettingsInTheScenarios` · **held**

- Decided by: trame
- Context: What the settings give is played before a command of std reads them on the machine.
- Chooses: How Trame's pull requests are opened, How a version is carried across Trame's repository, How Trame's site is made, Where Trame is on GitHub
- In: Test

### Merged once it holds, unless people decided

Technical choice · `OurWayOfMerging` · **held**

- Decided by: trame
- In: Local, A session of Claude Code

### What a project reads, as the repository says

Technical choice · `ReadsOfTheRepository` · **held**

- Decided by: trame
- Chooses: What a project of Trame's repository reads
- In: Local, Test
- Serves: A single source of truth

### The repository's work on a machine

Technical choice · `RepositoryWorkOnAMachine` · **unknown**

- Decided by: trame
- Context: A pull request is opened, and a version carried, from the repository checked out, with the rights of whoever runs it.
- In: Local, A session of Claude Code

### The SDLC in memory

Technical choice · `SdlcInMemory` · **held**

- Decided by: trame
- Context: A program of the SDLC is code like the engine's: its scenarios play it before it runs on a machine.
- In: Test

### The SDLC on the machine

Technical choice · `SdlcOnTheMachine` · **unknown**

- Decided by: trame
- Context: The graph page must be opened as a person opens it: the file exported, in a real browser; the repository is set and read by GitHub's command line, with the token of whoever runs it.
- In: Local, A session of Claude Code

### The site Trame takes from std

Technical choice · `SiteOfStd` · **held**

- Decided by: trame
- Context: The pages of the graphs were exported by hand, one project at a time, and nothing served them.
- Rejected: A program of Trame's SDLC, any repository of Trame projects has a site: std writes it once, Trame chooses it
- Chooses: How Trame's site is made
- In: Local
- Serves: A specification that runs

### What the machine must also have

Technical choice · `WhatTheMachineMustHave` · **unknown**

- Decided by: trame
- Context: On 17 November a machine whose browsers had moved refused the check of the page, and trame doctor said nothing of it; the pull requests and the propagation need Git, and the engine's loader Node 22.
- Chooses: What the machine runs, for Trame
- In: Local, A session of Claude Code

### A generation advanced in one command

Scenario · `AdvancedInOneCommand` · **held**

- Owner: trame
- Parameters: { advance: sdlc.AdvanceAGeneration, runs: std/tooling.ProgramRunsKept, processLog: architecture.ProcessLog, line: conventions.TrameCommands, advancing: sdlc.HowAGenerationAdvances, sample: sdlc.AdvanceSample, names: typescript.ProgramNames, exit: std/system.ExitStatus, texts: std/algebra.Texts, messages: messages.ScenarioMessages }
- Verifies: Advance
- In: Test
- Depends on: Advance, Process log, Trame's commands, How a generation advances, Who advances, and what changes, Names of a program, Messages of the scenarios

### The graph page is opened as a person would

Scenario · `OpeningTheGraphPage` · **held**

- Owner: trame
- Parameters: { open: sdlc.OpenTheGraphPage, script: std/tooling.BrowserScripted, page: sdlc.GraphPage, selectors: sdlc.GraphPageSelectors, exit: std/system.ExitStatus, say: sdlc.SdlcWords, data: sdlc.GraphPageScenarioData, counts: std/algebra.Counts, messages: messages.ScenarioMessages }
- Verifies: Open the graph page, What the graph page is asked
- In: Test
- Depends on: Open the graph page, The graph page, What the graph page is asked, What the programs of Trame's SDLC say, What the scenario of the graph page shows, Messages of the scenarios

### Trame's settings, as std's commands read them

Scenario · `OurCommandsSettled` · **held**

- Owner: trame
- Parameters: { pulls: std/commands.PullRequestSettings, carried: std/commands.PropagationSettings, site: std/commands.SiteSettings, files: sdlc.SiteFiles, parts: sdlc.TrameSiteParts, repository: sdlc.TheRepository, main: sdlc.MainBranch, projects: sdlc.RepositoryProjects, layout: conventions.Layout, line: conventions.TrameCommands, day: platform.TestDay, texts: std/algebra.Texts, messages: messages.ScenarioMessages }
- Verifies: How Trame's pull requests are opened, How a version is carried across Trame's repository, How Trame's site is made
- In: Test
- Depends on: The repository's site, What Trame's site holds, Trame's repository, How the repository merges into main, The repository's projects, Project layout, Trame's commands, Day of the scenarios, Messages of the scenarios

### Trame's history is read on GitHub

Scenario · `OurHistoryLinked` · **held**

- Owner: trame
- Parameters: { earlier: std/tooling.EarlierVersions, repository: sdlc.TheRepository, main: sdlc.MainBranch, layout: conventions.Layout, posix: std/system.Posix, messages: messages.ScenarioMessages }
- Verifies: Where Trame is on GitHub
- In: Test
- Depends on: Trame's repository, How the repository merges into main, Project layout, Messages of the scenarios

### The repository is set as the graph decides

Scenario · `SettingTheRepository` · **held**

- Owner: trame
- Parameters: { read: sdlc.ReadTheRepositorySettings, apply: sdlc.ApplyTheRepositorySettings, kept: std/repository.RepositoryKept, name: sdlc.TheRepository, settings: sdlc.MainBranch, data: sdlc.RepositoryScenarioData, say: sdlc.SdlcWords, exit: std/system.ExitStatus, counts: std/algebra.Counts, messages: messages.ScenarioMessages }
- Verifies: Read the repository's settings, Set the repository's settings
- In: Test
- Depends on: Read the repository's settings, Set the repository's settings, Trame's repository, How the repository merges into main, The repository left by hand, in the scenario, What the programs of Trame's SDLC say, Messages of the scenarios

### Trame's maintainers

Role · `Maintainers`

- Owner: trame
- People: ghalaax, claude
- Delegations: { agent: github-actions, for: ghalaax, until: 2027-06-30 }, { agent: github-actions, for: claude, until: 2027-06-30 }

### The candidate engine

Artefact · `EngineCandidate` · **held**

- Owner: trame
- Path: out/local/trame-cli.ts
- Produced by: Trame on the command line

### The graph page

Artefact · `GraphPage` · **held**

- Owner: trame
- Path: trame-page.html
- Media type: text/html; charset=utf-8

### The npm workflow

Artefact · `NpmWorkflow` · **held**

- Owner: trame
- Path: .github/workflows/trame-npm.yml
- Media type: application/yaml
- Runs elsewhere: On npm
- Its writer's settings: How a generation is published on npm

### The pull requests' workflow

Artefact · `PullRequestWorkflow` · **held**

- Owner: trame
- Path: .github/workflows/trame-pull-request.yml
- Media type: application/yaml
- Runs elsewhere: Into the main branch
- Its writer's settings: How a pull request is checked on GitHub

### The repository's site

Artefact · `SiteFiles` · **unknown**

- Owner: trame
- Path: site

### The site's workflow

Artefact · `SiteWorkflow` · **held**

- Owner: trame
- Path: .github/workflows/trame-site.yml
- Media type: application/yaml
- Runs elsewhere: The site on GitHub Pages
- Its writer's settings: When the site is made on GitHub
- Makes available, once shipped: The repository's site

### The engine

Artefact · `TheEngine` · **unknown**

- Owner: trame
- Path: src
- A version of the project: true

### The candidate plays the laws

Check · `CandidateKeepsTheLaws` · **held**

- Owner: trame
- Checks: The candidate engine
- Run by: Test the laws
- Signed by: Trame's maintainers

### The candidate runs on the machine

Check · `CandidateRunsOnTheMachine` · **held**

- Owner: trame
- Checks: The candidate engine
- Run by: Ask the machine
- Signed by: Trame's maintainers
- Verifies: System files, for reading, System files, for writing, Trees on disk, Node process, Node programs, Node terminal, System clock, npm's reports, npm installs, Runs kept on disk

### What the scenarios run is measured

Check · `CoverageMeasured` · **held**

- Owner: trame
- Signed by: Trame's maintainers

### The graph page opens

Check · `GraphPageOpens` · **held**

- Owner: trame
- Checks: The graph page
- Run by: Open the graph page
- Signed by: Trame's maintainers

### The keys our people declare are those GitHub publishes

Check · `KeysAsPublished` · **unknown**

- Owner: trame
- Signed by: Trame's maintainers

### The machine has what Trame needs

Check · `MachineAsked` · **unknown**

- Owner: trame
- Run by the engine's command: doctor
- Signed by: Trame's maintainers
- Verifies: What the machine runs, for Trame

### trame plan runs in the engine

Check · `PlanRunsInTheEngine` · **unknown**

- Owner: trame
- Signed by: Trame's maintainers

### The repository is read from GitHub

Check · `RepositoryRead` · **unknown**

- Owner: trame
- Run by: Read the repository's settings
- Signed by: Trame's maintainers

### Into the main branch

Shipment · `IntoMain` · **unknown**

- Owner: trame
- Target: main
- Ships: The engine
- Requires: The machine has what Trame needs, trame plan runs in the engine, The keys our people declare are those GitHub publishes
- Programs assembled for: Local
- Follows the policy: How a change merges

### The next generation

Shipment · `NextGeneration` · **held**

- Owner: trame
- Target: generation
- Ships: The candidate engine, The graph page
- Requires: What the scenarios run is measured
- Deployed by: Advance
- Programs assembled for: Local
- Follows the policy: How a generation is made

### On npm

Shipment · `OnNpm` · **unknown**

- Owner: trame
- Target: npm
- Ships: The engine
- Programs assembled for: Local

### The repository as decided

Shipment · `RepositorySet` · **unknown**

- Owner: trame
- Target: github
- Requires: The repository is read from GitHub
- Deployed by: Set the repository's settings
- Programs assembled for: Local
- Follows the policy: How the repository is set

### The files that run it elsewhere

Shipment · `RunnersWritten` · **held**

- Owner: trame
- Target: repository
- Ships: The pull requests' workflow, The site's workflow, The npm workflow

### The site on GitHub Pages

Shipment · `SiteOnPages` · **unknown**

- Owner: trame
- Target: pages
- Ships: The repository's site
- Programs assembled for: Local
- Follows the policy: The way of the site

### The decisions of the architecture hold

Obligation · `ArchitectureApplied`

- Owner: trame
- Serves: A specification that runs

### The rules of the architecture hold

Obligation · `ArchitectureRuled`

- Owner: trame
- Serves: A specification that runs

### The candidate is checked by programs

Obligation · `CandidateChecked`

- Owner: trame
- Serves: A specification that runs

### Its callers identified

Obligation · `EngineCallersIdentified`

- Owner: trame
- A gap weighs: error
- Serves: A specification that runs

### The packages are safe

Obligation · `EnginePackagesSafe`

- Owner: trame
- Serves: A specification that runs

### The engine is verified

Obligation · `EngineVerified`

- Owner: trame
- A gap weighs: error
- Serves: A specification that runs

### The language serves what it says

Obligation · `LanguageServed`

- Owner: trame
- Serves: A specification that runs

### What it states, published

Obligation · `StatementsPublished`

- Owner: trame
- A gap weighs: error
- Serves: A single source of truth

### How a generation is made

Policy · `GenerationMode`

- Owner: trame
- Its obligations: The engine is verified, The language serves what it says, The decisions of the architecture hold, The candidate is checked by programs, The rules of the architecture hold, The packages are safe, Its callers identified

### How a change merges

Policy · `MergeMode`

- Owner: trame
- Its obligations: The engine is verified, The rules of the architecture hold, What it states, published

### How the repository is set

Policy · `SettingsMode`

- Owner: trame
- Its obligations: The engine is verified, The rules of the architecture hold, Its callers identified

### The way of the site

Policy · `SiteMode`

- Owner: trame
- Its obligations: The rules of the architecture hold

## Trame · Shipping

### Ship only what holds

Requirement · `ShipOnlyWhatHolds` · **held**

- Owner: trame
- Parameters: { counts: std/algebra.Counts }
- Refines: A specification that runs

### Where measures are kept

Decision · `MeasureRecords`

- Decided by: trame
- Value: { file: coverage }
- Rejected: In the SDLC's file, a measure of each node at each run would outweigh the rest, and the page carries that file's history

### The fingerprint of a program

Decision · `ProgramBundle`

- Decided by: trame
- Value: { platform: node, format: esm, packages: external, source: ts }
- Rejected: The program's file alone, its bodies are imported, not written in it: g65 and g66 differed in a body, and their candidates had the same fingerprint; Each file it imports, listed, a fingerprint per file says more, but the bundle already holds them all, in the order Node.js reads them

### Where the SDLC's evidence is kept

Decision · `ShippingRecords`

- Decided by: trame
- Value: { evidence: sdlc, dossiers: shipments }
- Rejected: A file per shipment, a check or a review serves several shipments: its evidence is read by all of them

### Criteria of shipping only what holds

Acceptance criteria · `ShipOnlyWhatHoldsCriteria` · **held**

- Owner: trame
- Accepts: Ship only what holds

### A measure recorded

Function · `MeasureRecording` · **held**

- Owner: trame
- Parameters: { layout: conventions.Layout, records: shipping.MeasureRecords, reading: architecture.FileReading, paths: architecture.Paths, encodings: std/system.NodeEncodings, json: std/text.JsonFormatting, counts: std/algebra.Counts, messages: messages.CommandMessages }
- Serves: A specification that runs
- Depends on: Project layout, Where measures are kept, File reading, Paths, Messages of the commands

### Who a program is given

Function · `ProgramPerson` · **held**

- Owner: trame
- Parameters: { line: conventions.TrameCommands, long: std/tooling.LongOptions }
- Serves: A specification that runs
- Depends on: Trame's commands

### Evidence of the SDLC

Function · `SdlcEvidence` · **held**

- Owner: trame
- Parameters: { layout: conventions.Layout, records: shipping.ShippingRecords, reading: architecture.FileReading, paths: architecture.Paths, hashing: architecture.Hashing, sha256: std/algorithms.Sha256, encodings: std/system.NodeEncodings, json: std/text.JsonFormatting, fingerprints: engine.Fingerprints }
- Serves: A specification that runs
- Depends on: Project layout, Where the SDLC's evidence is kept, File reading, Paths, Hashing, Fingerprints

### The plan of a run elsewhere

Function · `ShipmentRunPlan` · **held**

- Owner: trame
- Parameters: { line: conventions.TrameCommands, project: engine.Project, lying: engine.PackagesWhereTheyLie, layout: conventions.Layout, reading: architecture.FileReading, paths: architecture.Paths, encodings: std/system.NodeEncodings, values: std/algebra.ValueTypes, sequences: std/algebra.Sequences, posix: std/system.Posix, formats: std/tooling.AnswerFormats, media: std/web.MediaTypes, long: std/tooling.LongOptions, standard: std/tooling.StandardOptions }
- Serves: A specification that runs
- Depends on: Trame's commands, Project, Where the packages a project reads lie, Project layout, File reading, Paths

### Every way, checked

Technical choice · `EveryWayChecked` · **held**

- Decided by: trame
- In: Local, Test
- Serves: A specification that runs

### The key git signs with

Technical choice · `GitsKeyAtHand` · **held**

- Decided by: trame
- In: Local
- Serves: A specification that runs

### No key, in the scenarios

Technical choice · `NoKeyInTheScenarios` · **held**

- Decided by: trame
- In: Test
- Serves: A specification that runs

### Our keys, read on GitHub

Technical choice · `OurKeysOnGitHub` · **unknown**

- Decided by: trame
- Context: The repository's people are known on GitHub, which publishes the SSH keys each one signs with: a key declared on an actor is one of them.
- In: Local
- Serves: A specification that runs

### Trame's ways of sealing

Technical choice · `OurWaysOfSealing` · **held**

- Decided by: trame
- Context: A person who signs their commits with an SSH key signs their evidence with it; an agent or a runner holds no durable key.
- In: Local
- Serves: A specification that runs

### The ways of sealing, in the scenarios

Technical choice · `SealedInTheScenarios` · **held**

- Decided by: trame
- In: Test
- Serves: A specification that runs

## Trame · Standards

### The inspector protocol

Standard · `InspectorProtocol`

- Maintained by: trame
- Source: Chrome DevTools Protocol, domains Profiler (enable, startPreciseCoverage, takePreciseCoverage, stopPreciseCoverage) and Debugger (enable, disable, setSkipAllPauses, getScriptSource), which Node.js's inspector answers
- Address: https://chromedevtools.github.io/devtools-protocol/v8/Profiler/
- Constants: { profilerEnable: { value: Profiler.enable, meaning: Enables the profiler }, startPreciseCoverage: { value: Profiler.startPreciseCoverage, meaning: Counts each block of code as it runs, with callCount and detailed }, takePreciseCoverage: { value: Profiler.takePreciseCoverage, meaning: Gives the counts of each script, and starts them again from none }, stopPreciseCoverage: { value: Profiler.stopPreciseCoverage, meaning: Counts nothing more: the code runs optimized again, and what it counted is dropped }, debuggerEnable: { value: Debugger.enable, meaning: Enables the debugger, which keeps the text of each script }, debuggerDisable: { value: Debugger.disable, meaning: Disables the debugger }, skipAllPauses: { value: Debugger.setSkipAllPauses, meaning: Never pauses, whatever the code says }, getScriptSource: { value: Debugger.getScriptSource, meaning: The text of a script, as it runs } }

### Source maps

Standard · `SourceMaps`

- Maintained by: trame
- Source: Source Map Revision 3 Proposal (2011), standardized as ECMA-426 (2024): the mappings, Base64 VLQ
- Address: https://tc39.es/ecma426/
- Constants: { alphabet: { value: ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/, meaning: The Base64 digits, each worth its position }, lines: { value: ;, meaning: Separates the lines of the code that runs }, segments: { value: ,, meaning: Separates the segments of a line }, digit: { value: 31, meaning: The bits of a digit that hold value: five }, continuation: { value: 32, meaning: The bit of a digit that says another follows }, shift: { value: 5, meaning: How many bits each digit adds }, sign: { value: 1, meaning: The lowest bit of a value: set, the value is negative; shifted away, what is left is its size } }

### tree-sitter API

Standard · `TreeSitterApi`

- Maintained by: trame
- Source: tree-sitter, Using Parsers: Point (row, column), counted from zero; web-tree-sitter 0.27, Node.startPosition and startIndex
- Address: https://tree-sitter.github.io/tree-sitter/using-parsers/
- Constants: { firstRow: { value: 0, meaning: The row tree-sitter gives to the first line of a text }, firstColumn: { value: 0, meaning: The column tree-sitter gives to the first character of a line } }

### TypeScript compiler API

Standard · `TypeScriptApi`

- Maintained by: trame
- Source: TypeScript, compiler API: ts.LineAndCharacter (getLineAndCharacterOfPosition)
- Address: https://github.com/microsoft/TypeScript/wiki/Using-the-Compiler-API
- Constants: { firstLine: { value: 0, meaning: The number the API gives to the first line } }

## Trame · Syntax

### Captures

Standard · `Captures`

- Maintained by: trame
- Source: Trame, the contract between the language nodes and the syntax reader; local.definition follows tree-sitter's locals convention
- Address: https://tree-sitter.github.io/tree-sitter/4-code-navigation.html
- Constants: { literalText: { value: literal.text, meaning: A text written as a value. Its value is its parts, escape sequences decoded }, literalNumber: { value: literal.number, meaning: A number, its minus sign included: -1 is one literal }, literalRegex: { value: literal.regex, meaning: A regular expression }, literalTemplate: { value: literal.template, meaning: A text with substitutions; without any, it is a text. What it substitutes is read on its own }, literalKey: { value: literal.key, meaning: A key that is not an identifier: a value written where a name goes. No name capture removes it }, literalPart: { value: literal.part, meaning: A fixed part of a text or a template, as written }, literalEscape: { value: literal.escape, meaning: An escape sequence of a text or a template, decoded as the language's escapes say }, literalSubstitution: { value: literal.substitution, meaning: What a template substitutes: shown as an ellipsis, read as code }, name: { value: name, meaning: Written like a value but names something (an identifier key, a module, a type): no literal, import or global inside it counts }, importValue: { value: import.value, meaning: A module imported as a value. It wins over import.type for the same module }, importType: { value: import.type, meaning: A module imported: for its types only, unless import.value names it too }, importComputed: { value: import.computed, meaning: An import whose path is computed: no reading can tell what it loads }, localDefinition: { value: local.definition, meaning: A name the body defines (tree-sitter's locals convention). It hides a global of the same name }, global: { value: global, meaning: What may reach outside the body: an identifier, a member, a construction }, globalName: { value: global.name, meaning: In the match of a global, the name a local definition would hide (Date, in Date.now) }, entry: { value: entry, meaning: What the body gives: its default export }, declaration: { value: declaration, meaning: A declaration of a module: an inline body is looked for in the one on its line }, body: { value: body, meaning: In a declaration, the value of a property: the body, when the property is the body's field }, bodyName: { value: body.name, meaning: In the match of a body, the name of its property }, rolePrefix: { value: role., meaning: Opens the name of a role capture: role.index catches the place of an index. What follows is a role of LiteralRoles }, callee: { value: callee, meaning: In the match of a role.argument, the name of the function called }, parameter: { value: parameter, meaning: A parameter the body declares itself (a Terraform variable): the graph must pass it, and only it }, parameterType: { value: parameter.type, meaning: In the match of a parameter, the type it declares: what the graph passes must have it (since g144) }, output: { value: output, meaning: What the body gives back by name (a Terraform output) }, effect: { value: effect, meaning: What the body asks a platform to make or read, by its type (a Terraform resource, a data source): what it may do is its language's table's (since g144) }, codeText: { value: code.text, meaning: Code made of a text (a shell's eval): refused wherever it is (since g144) }, branch: { value: branch, meaning: A branch of a body, its condition: what a query must catch for its language to answer the check of branches (since g155) } }

### What the engine's analyses answer

Decision · `AnalysesOfTheEngine`

- Decided by: trame
- Value: { typescript: effects, parameters, types, text-as-code, branches }

### What a check answered by a query reads

Decision · `AnsweredByQueries`

- Decided by: trame
- Value: { grammar: , literals: literalText, literalNumber, imports: importValue, importType, importComputed, platform: global, effect, effects: effect, parameters: parameter, gives: entry, types: parameterType, text-as-code: codeText, read-back: literalText, literalNumber, branches: branch }
- Depends on: Captures

### Categories of literals

Decision · `LiteralCategories`

- Decided by: trame
- Value: { regular expression: { kinds: regex }, HTTP status: { kinds: number, text: { source: ^[1-5]\d\d$ }, near: { source: writeHead|status|code, flags: i } }, number: { kinds: number }, colour: { text: { source: #[0-9a-fA-F]{3,8}\b|rgba?\( } }, media type: { text: { source: ^[a-z]+\/[a-z0-9.+-]+(;|$), flags: i } }, address: { text: { source: ^https?:\/\/ } }, file: { text: { source: \.(json|md|ts|tf|lock|html|css|db)$|^\.{0,2}\/ } }, markup: { text: { source: <[a-z]+[\s>], flags: i } }, separator: { text: { source: ^[\s\p{P}\p{S}]*$, flags: u } }, sentence: { text: { source: \p{L}[\s\p{L}'\u2019,]*\s+\p{L}, flags: u }, { source: [a-z\u00e0-\u00ff], flags: i } }, identifier: { text: { source: ^[\p{L}\d_.:-]+$, flags: u } }, template: { kinds: template }, text: {  } }

### How a literal is shown

Decision · `LiteralDisplay`

- Decided by: trame
- Value: { value: { longest: 70, kept: 67 }, context: { longest: 110, kept: 107 } }

### tree-sitter says what it keeps aside

Architecture decision · `PredicatesAsTreeSitterReadsThem` · **held**

- Decided by: trame
- Context: The kind of a language looked for the predicates of its queries with a pattern of its own (a number sign, a name, a question or an exclamation mark): it said again what the grammar of queries says, a text inside a query could fool it, and it was a literal of the language.
- Consequences: The port SyntaxTrees gives, for a query, the predicates tree-sitter keeps aside when it compiles it; the reader gives them by query; the kind of a language makes each one an error. The constants of TreeSitterQueries say which predicates tree-sitter evaluates; the standard names its highlighting, "scheme", until a package gives the grammar of queries, which would let Trame read them as a language.
- Rejected: A syntax element for a predicate, it would say how a predicate is written, and still need a pattern to find one in a query; A pattern among the standard's constants, it would count as one more predicate tree-sitter evaluates; The queries as a language now, no maintained package gives their grammar in WebAssembly
- Serves: A specification that runs
- Applied by: Syntax reader, Syntax trees

### Every language is read alike, with tree-sitter

Architecture decision · `ReadLanguagesAlike` · **held**

- Decided by: trame
- Context: Trame reads bodies to check them and to find their literals, in every language a product's bodies are written in: TypeScript and Terraform today.
- Consequences: The checks of a body are the same for every language; the queries of a language are checked against what tree-sitter evaluates, and its examples are played at every build; the port SyntaxTrees is the only place that touches tree-sitter, and no tree crosses it.
- Rejected: The TypeScript compiler API, it reads one language, and each other one would need a reader of its own; Regular expressions, the old Terraform driver: blind to texts, comments and nesting
- Serves: A specification that runs
- Applied by: Syntax reader, Checks of a body, Syntax trees

### Checks of a body

Function · `BodyChecks` · **held**

- Owner: trame
- Parameters: { prelude: conventions.PreludeApi, specifiers: std/system.NodeModuleSpecifiers, gnu: std/text.GnuPositions, sequences: std/algebra.Sequences, messages: messages.DriverMessages }
- Serves: A specification that runs
- Depends on: The prelude's public API, Messages of the drivers

### Syntax reader

Function · `SyntaxReader` · **held**

- Owner: trame
- Parameters: { trees: architecture.SyntaxTrees, captures: syntax.Captures, roles: syntax.LiteralRoles, categories: syntax.LiteralCategories, display: syntax.LiteralDisplay, treeSitter: standards.TreeSitterApi, gnu: std/text.GnuPositions, ecma: std/ecmascript.EcmaScript, textFile: std/text.TextFile, encodings: std/system.NodeEncodings, reading: architecture.FileReading, kept: architecture.KeptResults, readings: architecture.ReadingStore, code: {  }, layout: conventions.Layout, paths: architecture.Paths, hashing: architecture.Hashing, sha256: std/algorithms.Sha256, counts: std/algebra.Counts, sequences: std/algebra.Sequences, texts: std/algebra.Texts }
- Serves: A specification that runs, A single source of truth
- Depends on: Syntax trees, Captures, Roles of a literal, Categories of literals, How a literal is shown, tree-sitter API, File reading, Results kept, Where readings are kept, Project layout, Paths, Hashing

### Roles of a literal

Message catalog · `LiteralRoles`

- Owner: trame
- Written in: Language

### std's languages, read by the engine

Technical choice · `StdLanguagesRead` · **held**

- Decided by: trame
- Context: A language std declares names std's port as its reader: the engine that compiles answers it, here as in any project that imports std.
- In: Local, Test
- Serves: A specification that runs

## Trame · Terraform

### HCL

Standard · `HclSyntax`

- Maintained by: trame
- Source: HCL Native Syntax Specification (hashicorp/hcl v2, hclsyntax/spec.md); Terraform: style conventions (terraform fmt)
- Address: https://github.com/hashicorp/hcl/blob/main/hclsyntax/spec.md
- Constants: { endOfLine: { value: 
, meaning: Ends each line of a file, refines: { node: std/text.TextFile, name: endOfLine } }, space: { value:  , meaning: Separates two tokens where the layout wants it }, indent: { value:   , meaning: Begins each line of a block's body: two spaces }, equals: { value: =, meaning: Gives an attribute, or an element of an object, its value }, comma: { value: ,, meaning: Separates the elements of a tuple or of an object written on one line }, openBrace: { value: {, meaning: Opens a block's body, an object }, closeBrace: { value: }, meaning: Closes what { opened }, quote: { value: ", meaning: Opens and closes a quoted template, a block's label }, openParenthesis: { value: (, meaning: Opens the arguments of a function, of a type constructor }, closeParenthesis: { value: ), meaning: Closes what ( opened }, openBracket: { value: [, meaning: Opens a tuple }, closeBracket: { value: ], meaning: Closes what [ opened } }

### Terraform modules

Standard · `TerraformModules`

- Maintained by: trame
- Source: Terraform: Standard Module Structure; Module Blocks (the source meta-argument, local paths)
- Address: https://developer.hashicorp.com/terraform/language/modules/develop/structure
- Constants: { main: { value: main.tf, meaning: The file of a module's main content: a module named by its directory is read there }, module: { value: module, meaning: The type of the block that calls a module }, source: { value: source, meaning: The meta-argument of a module block that says where the module is: a local path starts with ./ or ../ }, local: { value: ./, meaning: Opens a local path to a called module, from the directory of the module that calls it }, parent: { value: ../, meaning: Opens a local path to a called module above the directory of the module that calls it } }

### Terraform's types

Standard · `TerraformTypes`

- Maintained by: trame
- Source: Terraform: Type Constraints (primitive types, complex types, optional object type attributes)
- Address: https://developer.hashicorp.com/terraform/language/expressions/type-constraints
- Constants: { string: { value: string, meaning: A sequence of characters }, number: { value: number, meaning: A numeric value, whole or not }, bool: { value: bool, meaning: true or false }, any: { value: any, meaning: A value of any type, which Terraform decides when it is given }, list: { value: list, meaning: A sequence of values of one type: list(string) }, set: { value: set, meaning: A collection of unique values of one type, unordered: set(string) }, map: { value: map, meaning: Values of one type, each under a name: map(number) }, object: { value: object, meaning: Named attributes, each of its own type: object({ cpu = number }) }, tuple: { value: tuple, meaning: A sequence of values, each of its own type: tuple([string, number]) }, optional: { value: optional, meaning: An attribute of an object that may be left out: optional(number), or optional(number, 1) } }

### Attribute

Syntax element · `HclAttribute` · **held**

- Owner: trame
- Section: Structural Elements (attribute definitions); Terraform style conventions (aligned equals signs)
- Address: https://github.com/hashicorp/hcl/blob/main/hclsyntax/spec.md#attribute-definitions
- Marks: {  }
- Parameters: { standard: terraform.HclSyntax }
- Examples: { input: name, "reservations", 21, output: name                  = "reservations" }, { input: source, "./x", 3, output: source = "./x" }
- Defined by: HCL
- Read in: Terraform
- Depends on: HCL

### Comment

Syntax element · `HclComment` · **held**

- Owner: trame
- Section: Comments and Whitespace
- Address: https://github.com/hashicorp/hcl/blob/main/hclsyntax/spec.md#comments-and-whitespace
- Marks: { opener: { value: #, meaning: Opens a comment that runs to the end of the line } }
- Parameters: { standard: terraform.HclSyntax }
- Examples: { input: infra.DatabaseName, output: # infra.DatabaseName }
- Defined by: HCL
- Read in: Terraform
- Depends on: HCL

### Text

Syntax element · `HclString` · **held**

- Owner: trame
- Section: Template Expressions (quoted templates, escape sequences)
- Address: https://github.com/hashicorp/hcl/blob/main/hclsyntax/spec.md#template-expressions
- Marks: { control: { value: 32, meaning: The characters below this code are control characters: written as escape sequences }, fill: { value: 0, meaning: Fills a numeric escape sequence up to its number of digits } }
- Parameters: { standard: terraform.HclSyntax, terraform: terraform.Terraform, ecma: std/ecmascript.EcmaScript, counts: std/algebra.Counts, sequences: std/algebra.Sequences, texts: std/algebra.Texts }
- Examples: { input: reservations, output: "reservations" }, { input: a "b"
${c} %{d}, output: "a \"b\"\n$${c} %%{d}" }
- Read as: { before: x = , after:  }
- Defined by: HCL
- Read in: Terraform
- Depends on: HCL, Terraform

### Value

Syntax element · `HclValue` · **held**

- Owner: trame
- Section: Expressions (literal values, collection values)
- Address: https://github.com/hashicorp/hcl/blob/main/hclsyntax/spec.md#collection-values
- Marks: { openBracket: { value: [, meaning: Opens a tuple }, closeBracket: { value: ], meaning: Closes a tuple }, nothing: { value: null, meaning: The value of what is not there }, identifier: { value: ^[\p{ID_Start}_][\p{ID_Continue}_-]*$, meaning: An identifier (ID_Start, then ID_Continue or a hyphen): a key that needs no quotes }, unicode: { value: u, meaning: The flag that lets the pattern read Unicode properties } }
- Parameters: { standard: terraform.HclSyntax, text: terraform.HclString, values: std/algebra.ValueTypes, counts: std/algebra.Counts }
- Examples: { input: reservations, output: "reservations" }, { input: { cpu: 2, memory_gb: 4 }, output: { cpu = 2, memory_gb = 4 } }, { input: 1, a, -2.5, output: [1, "a", -2.5] }, { input: { content type: true, memory-gb: 4, empty: {  } }, output: { "content type" = true, memory-gb = 4, empty = {} } }, { input: none, output: null }
- Read as: { before: x = , after:  }
- Defined by: HCL
- Read in: Terraform
- Depends on: HCL, Text

### Module call

Syntax element · `ModuleBlock` · **held**

- Owner: trame
- Section: Structural Elements (blocks); Terraform: Module Blocks
- Address: https://developer.hashicorp.com/terraform/language/modules/syntax
- Marks: { joint: { value: _, meaning: Joins the words of a label (snake_case) } }
- Parameters: { standard: terraform.HclSyntax, modules: terraform.TerraformModules, text: terraform.HclString, texts: std/algebra.Texts }
- Examples: { input: PostgresDatabase, source = "./x", output: module "postgres_database" {
  source = "./x"
} }, { input: Cache2Db, , output: module "cache2_db" {
} }
- Defined by: HCL
- Read in: Terraform
- Depends on: HCL, Terraform modules, Text

### Terraform

Language · `Terraform` · **held**

- Owner: trame
- Named in bodies: hcl
- Grammar: { module: @tree-sitter-grammars/tree-sitter-hcl/tree-sitter-terraform.wasm }
- Extensions: .tf
- Queries: { values: { value: 
(unary_operation "-" (literal_value (numeric_lit))) @literal.number
(numeric_lit) @literal.number
(string_lit) @literal.text
(quoted_template) @literal.template, meaning: The values written in a module: a negative number is the minus and its number }, parts: { value: 
(string_lit (template_literal) @literal.part)
(quoted_template (template_literal) @literal.part)
(template_interpolation (expression) @literal.substitution), meaning: What a text is made of: its fixed parts (escape sequences included, the grammar does not catch them apart), what a template substitutes }, keys: { value: 
((object_elem key: (expression (literal_value (string_lit) @literal.key))) (#not-match? @literal.key "^\"[A-Za-z_][A-Za-z0-9_-]*\"$")), meaning: A key of an object written as a text that is not an identifier (an identifier may hold hyphens): a value disguised as a name }, names: { value: 
(block (string_lit) @name)
(object_elem key: (expression (literal_value (string_lit) @name))), meaning: What is written like a value but names something: the labels of a block, a key of an object }, declarations: { value: 
((block (identifier) @_type (string_lit (template_literal) @parameter)) (#eq? @_type "variable"))
((block (identifier) @_type (string_lit (template_literal) @parameter) (body (attribute (identifier) @_attribute (expression) @parameter.type)))
  (#eq? @_type "variable") (#eq? @_attribute "type"))
((block (identifier) @_type (string_lit (template_literal) @output)) (#eq? @_type "output")), meaning: What a module declares: its variables, the parameters the graph passes, each with the type it declares; its outputs, what it gives back }, imports: { value: 
((block (identifier) @_type (body (attribute (identifier) @_attribute (expression (literal_value (string_lit) @import.value)))))
  (#eq? @_type "module") (#eq? @_attribute "source")), meaning: The modules a module calls, by their source: a local path is read and checked with it, any other reaches outside }, effects: { value: 
((block (identifier) @_type . (string_lit (template_literal) @effect)) (#match? @_type "^(resource|data)$")), meaning: What a module asks the platform to make or read: the type of each resource and data source, whose effects the table of Terraform's resources says }, roles: { value: 
(attribute (expression (literal_value) @role.initial))
(attribute (expression (template_expr) @role.initial))
(object_elem val: (expression) @role.property)
(tuple (expression) @role.element)
(template_interpolation (expression) @role.template)
(function_call (identifier) @callee (function_arguments (expression) @role.argument)), meaning: The places that give a literal its role (syntax.LiteralRoles): the value of an attribute, of an object's element, an element of a tuple, an argument } }
- Escape sequences: { mark: \, single: { n: 
, r: , t: 	, ": ", \: \ }, numeric: { prefix: U, radix: 16, digits: 8 }, { prefix: u, radix: 16, digits: 4 }, literal: { $${: ${, %%{: %{ } }
- Examples: { code: variable "name" {
  type = string
}

output "url" {
  value = "x"
}
, parameters: name, outputs: url, literals: "x", roles: initial value }, { code: size = { cpu = 2, "memory gb" = -4.5, "ok-too" = true }
, literals: 2, "memory gb", -4.5, values: 2, memory gb, -4.5, roles: property value, other, property value }, { code: url = "postgres://${var.name}:5432 $${kept}"
, literals: "postgres://${…}:5432 $${kept}", values: postgres://…:5432 ${kept} }, { code: list = ["a\n\u00e9", 3]
, values: a
é, 3, roles: element of a list, element of a list }, { code: variable "size" {
  type = object({ cpu = number })
}
, parameters: size, literals:  }, { code: module "db" {
  source = "./db"
}
, imports: { module: ./db, typeOnly: false }, literals:  }, { code: resource "terraform_data" "x" {
  input = 1
}

data "local_file" "y" {
  filename = var.f
}
, effects: terraform_data, local_file, literals: 1 }
- How its driver answers each check every body owes: { grammar: query, literals: query, imports: query, platform: query, effects: query, parameters: query, types: query, read-back: query }
- Defined by: HCL
- Read by: Syntax reader
- Uses: Grammar of HCL

### What Terraform's resources may do

Decision · `TerraformEffects`

- Decided by: trame
- Value: { terraform_data: , null_resource: , local_file: read, write, local_sensitive_file: read, write, random_id: random, random_password: random, time_sleep: time }

### Checks of a Terraform module

Function · `TerraformChecks` · **held**

- Owner: trame
- Parameters: { types: terraform.TerraformTypes, hcl: terraform.HclSyntax, resources: terraform.TerraformEffects, texts: std/algebra.Texts, counts: std/algebra.Counts, values: std/algebra.ValueTypes, messages: messages.DriverMessages }
- Serves: A specification that runs
- Depends on: Terraform's types, HCL, What Terraform's resources may do, Messages of the drivers

### Terraform writer

Function · `TerraformWriter` · **held**

- Owner: trame
- Parameters: { syntax: terraform.HclSyntax, modules: terraform.TerraformModules, layout: conventions.Layout, specifiers: std/system.NodeModuleSpecifiers, comment: terraform.HclComment, text: terraform.HclString, value: terraform.HclValue, attribute: terraform.HclAttribute, block: terraform.ModuleBlock, paths: architecture.Paths, prelude: architecture.Prelude, counts: std/algebra.Counts, sequences: std/algebra.Sequences, texts: std/algebra.Texts, dates: documents/language.Dates, messages: messages.DriverMessages }
- Serves: A specification that runs
- Depends on: HCL, Terraform modules, Project layout, Comment, Text, Value, Attribute, Module call, Paths, Prelude, Messages of the drivers

## Trame · TypeScript

### Names of a program

Decision · `ProgramNames`

- Decided by: trame
- Value: { result: started, bodyPrefix: body_, launcher: .node, periods: periods, periodPrefix: period_ }
- Rejected: The leading written in the program itself, a program's imports are resolved before any line of it runs, and the same program is bundled for a browser, which has no module hooks

### TypeScript writer

Function · `TypeScriptWriter` · **held**

- Owner: trame
- Parameters: { language: std/languages.TypeScript, syntax: std/typescript.TypeScriptSyntax, frozen: conventions.FrozenApi, node: std/system.NodeProcessApi, specifiers: std/system.NodeModuleSpecifiers, names: typescript.ProgramNames, stepNames: conventions.StepNames, references: std/engine.ReferenceSyntax, comment: std/typescript.LineComment, text: std/typescript.StringLiteral, member: std/typescript.MemberAccess, optional: std/typescript.OptionalAccess, call: std/typescript.Call, wait: std/typescript.Await, group: std/typescript.Parenthesized, property: std/typescript.Property, object: std/typescript.ObjectLiteral, array: std/typescript.ArrayLiteral, constant: std/typescript.ConstDeclaration, namedImport: std/typescript.NamedImport, defaultImport: std/typescript.DefaultImport, assertion: std/typescript.AsExpression, optionalProperty: std/typescript.OptionalPropertySignature, objectType: std/typescript.ObjectType, union: std/typescript.UnionType, condition: std/typescript.IfStatement, differs: std/typescript.StrictInequality, assignment: std/typescript.Assignment, inline: std/typescript.InlineArray, block: std/typescript.AsyncBlockFunction, environment: conventions.TrameEnvironment, paths: architecture.Paths, prelude: architecture.Prelude, reservedWords: std/ecmascript.EcmaScriptReservedWords, sequences: std/algebra.Sequences, texts: std/algebra.Texts, dates: documents/language.Dates, messages: messages.DriverMessages }
- Serves: A specification that runs
- Depends on: The frozen API, Names of a program, Names of steps, Trame's environment, Paths, Prelude, Messages of the drivers
