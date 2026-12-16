# Snapshot

*The exact state expected on 16 December 2026, without history: the values in force, without the amendments that produced them.*

## Commands · Commands

### Debouncing of saves

Decision · `DevDebounce`

- Decided by: trame
- Value: 150
- Allowed range: from 50 to 2000

### The port of trame dev

Decision · `DevPort`

- Decided by: trame
- Value: 4170

### The language the commands speak

Decision · `WordsLanguage`

- Decided by: trame
- Value: { tag: en-GB }
- Rejected: std's language of its commands, a choice of std's, which may change for std's reasons

### An exported page carries its day

Architecture decision · `ExportedForItsDay` · **held**

- Decided by: trame
- Context: An exported page carried each date its graph changes at and the last days something was given, each compiled in a fresh process of the engine and packed: Trame's reached 20 MB, more than a hosted page holds.
- Consequences: trame export renders the project of the command at its day, once (RenderedPayload, which trame payload uses too), and the page links to each place an add-on of std's EarlierVersions gives, as the project chooses. A page made for every date is trame dev's, on a machine.
- Rejected: Every date packed in the page, the page grows with the history, and compiles the graph again at each date it carries; Fewer documents on each date, a day of history already carried only its documents and figures, and the page still weighed more than a host takes
- Serves: Commands every project runs, written once
- Applied by: Export, The graph rendered for a page

### The library's commands

Component · `Commands`

- Owner: trame
- Language: typescript
- Startup: { exposure: std/tooling.ProgramCommands }

### Two builds compared

Function · `BuildComparison` · **held**

- Owner: trame
- Parameters: { say: commands.CommandWords }
- Serves: Commands every project runs, written once
- Depends on: What the commands say

### What the last change changed

Function · `PayloadDifferences` · **held**

- Owner: trame
- Parameters: { punctuation: documents/language.Punctuation, say: commands.CommandWords }
- Serves: Commands every project runs, written once
- Depends on: What the commands say

### The graph rendered for a page

Function · `RenderedPayload` · **held**

- Owner: trame
- Parameters: { written: documents/rendering.FileRendering, printed: documents/rendering.TerminalRendering, page: documents/rendering.PageRendering }
- Serves: Commands every project runs, written once

### A date's documents as today's

Function · `SameAsToday` · **held**

- Owner: trame
- Serves: Commands every project runs, written once

### Why a view gives no document, said

Function · `ViewRefused` · **held**

- Owner: trame
- Parameters: { say: commands.CommandWords, texts: std/algebra.Texts }
- Serves: Commands every project runs, written once
- Depends on: What the commands say

### Build

Entry point · `Build` · **held**

- Owner: trame
- Trigger: { type: command, name: build }
- Parameters: { project: std/engine.TheProject, files: std/tooling.Files, written: documents/rendering.FileRendering, printed: documents/rendering.TerminalRendering, say: commands.CommandWords, exit: std/system.ExitStatus }
- Serves: Commands every project runs, written once
- Part of: The library's commands
- Depends on: What the commands say

### Coverage

Entry point · `Coverage` · **held**

- Owner: trame
- Trigger: { type: command, name: coverage, help: What the scenarios run, measured in a process of its own and recorded as evidence, options: { name: by, meaning: who asks the measure: it is recorded as their evidence, takes: a handle } }
- Parameters: { project: std/engine.TheProject, lines: documents/text.TerminalText, say: commands.CommandWords, exit: std/system.ExitStatus, counts: std/algebra.Counts, values: std/algebra.ValueTypes }
- Serves: Commands every project runs, written once
- Part of: The library's commands
- Depends on: What the commands say

### Dev

Entry point · `Dev` · **held**

- Owner: trame
- Trigger: { type: command, name: dev, help: The page, compiled again at each save, options: { name: port, meaning: the port it is served on, takes: port } }
- Parameters: { project: std/engine.TheProject, page: documents/page.Page, rendering: documents/rendering.PageRendering, differences: commands.PayloadDifferences, service: documents/page.DevService, port: commands.DevPort, debounce: commands.DevDebounce, earlier: std/tooling.EarlierVersions, server: std/running.HttpServing, waiting: std/running.Waiting, clock: std/running.TheClock, printing: std/running.LinesPrinted, http: std/web.Http, media: std/web.MediaTypes, events: std/web.ServerSentEvents, node: std/system.NodeEvents, uri: std/web.Uri, codeLines: documents/text.CodeLines, dates: documents/language.Dates, lists: documents/language.Lists, language: documents/language.DocumentLanguage, file: std/text.TextFile, say: commands.CommandWords, exit: std/system.ExitStatus, counts: std/algebra.Counts, sequences: std/algebra.Sequences, texts: std/algebra.Texts }
- Serves: Commands every project runs, written once
- Part of: The library's commands
- Depends on: What the last change changed, The port of trame dev, Debouncing of saves, What the commands say

### Export

Entry point · `Export` · **held**

- Owner: trame
- Trigger: { type: command, name: export, help: A page a browser opens as it is, arguments: { name: file, meaning: where the page goes, from the project's root (the layout's page by default), optional: true }, options: { name: fragment, meaning: without the skeleton of a document, for a host that gives its own } }
- Parameters: { project: std/engine.TheProject, files: std/tooling.Files, page: documents/page.Page, packing: documents/page.GraphPacking, rendered: commands.RenderedPayload, earlier: std/tooling.EarlierVersions, clock: std/running.TheClock, say: commands.CommandWords, exit: std/system.ExitStatus }
- Serves: Commands every project runs, written once
- Part of: The library's commands
- Depends on: The graph rendered for a page, What the commands say

### Payload

Entry point · `Payload` · **held**

- Owner: trame
- Trigger: { type: command, name: payload, help: The graph in the intermediate format, for a page, options: { name: all, meaning: at each date a page offers, not only the day of the line }, { name: history, meaning: with --all, the last days something was given too } }
- Parameters: { project: std/engine.TheProject, rendered: commands.RenderedPayload, same: commands.SameAsToday, exit: std/system.ExitStatus }
- Serves: Commands every project runs, written once
- Part of: The library's commands
- Depends on: The graph rendered for a page, A date's documents as today's

### Plan

Entry point · `Plan` · **held**

- Owner: trame
- Trigger: { type: command, name: plan }
- Parameters: { project: std/engine.TheProject, files: std/tooling.Files, comparison: commands.BuildComparison, lines: documents/text.TerminalText, say: commands.CommandWords, exit: std/system.ExitStatus, counts: std/algebra.Counts }
- Serves: Commands every project runs, written once
- Part of: The library's commands
- Depends on: Two builds compared, What the commands say

### Snapshot

Entry point · `Snapshot` · **held**

- Owner: trame
- Trigger: { type: command, name: snapshot }
- Parameters: { project: std/engine.TheProject, files: std/tooling.Files, written: documents/rendering.FileRendering, say: commands.CommandWords, exit: std/system.ExitStatus }
- Serves: Commands every project runs, written once
- Part of: The library's commands
- Depends on: What the commands say

### View

Entry point · `View` · **held**

- Owner: trame
- Trigger: { type: command, name: view, help: One view of the project at hand, arguments: { name: view, meaning: the view, by its name }, { name: subject, meaning: the node or the module a view of a node or of a module is for, optional: true } }
- Parameters: { project: std/engine.TheProject, refused: commands.ViewRefused, exit: std/system.ExitStatus }
- Serves: Commands every project runs, written once
- Part of: The library's commands
- Depends on: Why a view gives no document, said

### What the commands say

Message catalog · `CommandWords`

- Owner: trame
- Parameters: { language: commands.WordsLanguage }
- Written in: The language the commands speak
- Depends on: The language the commands speak

## Commands · Compositions

### The commands, taken whole

Architecture decision · `CommandsTakenWhole`

- Decided by: trame
- Context: Every project chooses the same commands and the same realizations for them: written in each, the list would be copied, and fall out of step with each release.
- Consequences: A project takes the composition by a choice of its own and adopts this decision; trame init writes both. A command added to the library reaches every project with a release.
- Rejected: The choices written by each project, the same list everywhere, copied, to keep in step with the library by hand
- Serves: Commands every project runs, written once
- Applied by: The commands on a machine

### The commands on a machine

Technical choice · `CommandsOnAMachine`

- Decided by: trame
- Context: Every project runs the same commands on its own graph: the engine's own reached its modules, out of reach of any project's choice.
- Consequences: The commands run in the engine's process, which imports their program once; the dispatch asks for no environment when a project takes them in one. trame dev prints as it goes on the standard output and reads the machine's clock.
- Rejected: The engine's own commands, kept, they would stay out of reach of every project's choice, and the engine the only one to reach its modules
- Chooses: Plan, Build, Snapshot, View, Payload, Export, Dev, Coverage
- Serves: Commands every project runs, written once

## Commands · Packages

### The library of continuous integration

Package · `ContinuousIntegration`

- Owner: trame
- Name: ci
- Version: 0.16.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../../ci/releases/0.16.0
- Serves: Commands every project runs, written once

### The renderers of documents

Package · `Documents`

- Owner: trame
- Name: documents
- Version: 0.9.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../documents/releases/0.9.0
- Serves: Commands every project runs, written once

### The judgment

Package · `Judgment`

- Owner: trame
- Name: judgment
- Version: 0.8.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../judgment/releases/0.8.0
- Serves: Commands every project runs, written once

### Trame

Package · `Language`

- Owner: trame
- Name: trame
- Version: 171
- How it joins the graph: language
- Its path: ../../generations/g171
- Serves: Commands every project runs, written once

### The people of the repository

Package · `People`

- Owner: trame
- Name: team
- Version: 0.3.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../team/releases/0.3.0
- Serves: Commands every project runs, written once

### std

Package · `StandardLibrary`

- Owner: trame
- Name: std
- Version: 0.52.0
- How it joins the graph: library
- Its path: ../../std/releases/0.52.0
- Serves: Commands every project runs, written once

## Commands · Product

### Commands every project runs, written once

Goal · `WrittenOnce`

- Owner: trame

## Commands · Releases

### Version 0.1.0

Release · `R0_1_0`

- Released by: trame
- Version: 0.1.0
- Released on: 2026-11-26
- What changes: the commands every project runs, written once on std's ports of the engine: plan
- Fingerprint: 492f7f0c05958db9
- Language: shared
- Serves: Commands every project runs, written once

### Version 0.1.1

Release · `R0_1_1`

- Released by: trame
- Version: 0.1.1
- Released on: 2026-11-26
- What changes: the small project the scenarios compile lies in the library's sources, named by its package: a version carries it
- Fingerprint: 7c152c7f2b91e089
- Language: shared
- Serves: Commands every project runs, written once

### Version 0.1.2

Release · `R0_1_2`

- Released by: trame
- Version: 0.1.2
- Released on: 2026-11-27
- What changes: its own language of words; the decision behind its choices, which adopts std's: the engine is a provider
- Fingerprint: 29350d242a13f4d9
- Language: shared
- Serves: Commands every project runs, written once

### Version 0.10.0

Release · `R0_10_0`

- Released by: trame
- Version: 0.10.0
- Released on: 2026-12-16
- What changes: Its version leaves how it is made out: where its packages come from, its releases, its shipment, the commands it takes
- Fingerprint: b84467d35eaa5cb6
- Language: shared
- Serves: Commands every project runs, written once

### Version 0.2.0

Release · `R0_2_0`

- Released by: trame
- Version: 0.2.0
- Released on: 2026-11-27
- What changes: Indents with libs/documents' terminal text, its own decision gone; std 0.30.0
- Fingerprint: 6700afbbbbfb0996
- Language: shared
- Serves: Commands every project runs, written once

### Version 0.3.0

Release · `R0_3_0`

- Released by: trame
- Version: 0.3.0
- Released on: 2026-11-27
- What changes: trame build and trame snapshot: the documents the engine's views give, written with libs/documents' renderers; documents 0.3.0, generation 133
- Fingerprint: f84eccb53ad7bbb8
- Language: shared
- Serves: Commands every project runs, written once

### Version 0.4.0

Release · `R0_4_0`

- Released by: trame
- Version: 0.4.0
- Released on: 2026-11-28
- What changes: trame view: one view of the project at hand, its arguments declared, its document written in the format the line names; the words of a refused view; std 0.31.0, documents 0.4.0
- Fingerprint: 752f80d70061f712
- Language: shared
- Serves: Commands every project runs, written once

### Version 0.5.0

Release · `R0_5_0`

- Released by: trame
- Version: 0.5.0
- Released on: 2026-11-28
- What changes: The page's commands, the engine's before: payload (the graph at each date a page offers, rendered for files, the terminal and the page), export (libs/documents' page, compiled at each date by the engine in a fresh process, its program the engine's) and dev (the page served, compiled again after each save, amendments prepared by the engine), with what the last change changed, moved here
- Fingerprint: fc96f093bda0ffe4
- Language: shared
- Serves: Commands every project runs, written once

### Version 0.6.0

Release · `R0_6_0`

- Released by: trame
- Version: 0.6.0
- Released on: 2026-11-29
- What changes: A composition offered whole: the commands every project runs, with what they need on a machine; documents 0.6.0
- Fingerprint: 0fddfa2555f5fcd8
- Language: shared
- Serves: Commands every project runs, written once

### Version 0.6.1

Release · `R0_6_1`

- Released by: trame
- Version: 0.6.1
- Released on: 2026-11-29
- What changes: The commands, taken whole: the decision named apart from the documents'; documents 0.6.1
- Fingerprint: c2c8697989e35673
- Language: shared
- Serves: Commands every project runs, written once

### Version 0.6.2

Release · `R0_6_2`

- Released by: trame
- Version: 0.6.2
- Released on: 2026-12-01
- What changes: Its versions are judged by the judgment library's families (P4), on std 0.35.0
- Fingerprint: 1c6f5d14144a3f04
- Language: shared
- Serves: Commands every project runs, written once

### Version 0.7.0

Release · `R0_7_0`

- Released by: trame
- Version: 0.7.0
- Released on: 2026-12-04
- What changes: trame dev records the evidence the page gives, through the engine's API (g146), at its address of evidence
- Fingerprint: cae8a482c20f7588
- Language: shared
- Serves: Commands every project runs, written once

### Version 0.8.0

Release · `R0_8_0`

- Released by: trame
- Version: 0.8.0
- Released on: 2026-12-09
- What changes: trame coverage: what the scenarios run, measured by the engine in a process of its own and recorded as evidence every build reads (on g158)
- Fingerprint: 35b17b6fa85cf347
- Language: shared
- Serves: Commands every project runs, written once

### Version 0.8.1

Release · `R0_8_1`

- Released by: trame
- Version: 0.8.1
- Released on: 2026-12-10
- What changes: trame coverage's scenario starts no process: the small project, served, measures nothing and records nowhere, as an engine playing the library's scenarios in memory needs
- Fingerprint: 9144aef1d8a9dd3e
- Language: shared
- Serves: Commands every project runs, written once

### Version 0.9.0

Release · `R0_9_0`

- Released by: trame
- Version: 0.9.0
- Released on: 2026-12-10
- What changes: An exported page carries its day, rendered once, and links to where its earlier days are read
- Fingerprint: ae366e3009596b66
- Language: shared
- Serves: Commands every project runs, written once

## Commands · Scenarios

### Builds and payloads written by hand

Decision · `HandWritten`

- Decided by: trame
- Value: { before: { generated: 2026-11-25, nodes: { id: m.Ship, kind: shipment, title: Ship, status: held, result: { derived: { node: m.Code } } }, { id: m.Old, kind: shipment, status: held }, { id: m.Code, kind: function, title: Code, status: held, fields: { a: 1 } }, { id: m.Gone, kind: function, title: Gone, status: held, diagnostics: a gap }, { id: m.Kept, kind: function, title: Kept, status: held, diagnostics: an old issue }, edges: { from: m.Ship, to: m.Code, kind: ships }, { from: m.Code, to: m.Kept, kind: deps }, diagnostics: { severity: warning, what: a graph's issue } }, now: { generated: 2026-11-26, nodes: { id: m.Ship, kind: shipment, title: Ship, status: held, result: { derived: { node: m.Code } } }, { id: m.Code, kind: function, title: Code, status: held, fields: { a: 2 } }, { id: m.Kept, kind: function, title: Kept, status: held }, { id: m.New, kind: function, status: held }, edges: { from: m.Ship, to: m.Code, kind: ships }, { from: m.Code, to: m.Kept, kind: deps } }, prev: { nodes: { ref: m.A, title: A }, { ref: m.B, title: B }, state: { statuses: { m.A: held, m.B: none, m.C: held }, issues: { key: k1, severity: warning, what: resolved }, { key: k4, severity: warning, what: stays }, resolutions: { key: r1, target: m.A, paths: value, outcome: applied, applied: m.X }, { key: r2, target: m.A, paths: until, outcome: applied, applied: m.X }, { key: r4, target: m.A, paths: from, outcome: applied, applied: m.X } } }, next: { nodes: { ref: m.A, title: A }, { ref: m.C, title: C }, state: { statuses: { m.A: none, m.B: held, m.C: held, m.D: held }, issues: { key: k2, severity: error, what: raised, owner: ada }, { key: k3, severity: warning, what: raised too }, { key: k4, severity: warning, what: stays }, resolutions: { key: r1, target: m.A, paths: value, outcome: contested, applied:  }, { key: r2, target: m.A, paths: until, outcome: applied, applied: m.X }, { key: r3, target: m.Z, paths: value, outcome: applied, applied: m.Y }, { key: r4, target: m.A, paths: from, outcome: applied, applied: m.Y } } }, items: 10, refusals: { refused: unknown node, asked: m.Nothing, known:  }, { refused: not applicable, known:  }, { refused: not applicable, view: impact, asked: m.A, known:  }, { refused: unknown module, asked: nowhere, known: m }, file: elsewhere.html, unknownPath: /nothing-served-here }

### The small project's page

Decision · `PageSample`

- Decided by: trame
- Value: { program: trame, script: start(), instant: 2026-11-26T08:00:00.000Z, watched: src/, trame.lock, refused: amended nowhere in a scenario, unrecorded: recorded nowhere in a scenario, port: 4171, place: { repository: owner/small, branch: main, path: docs }, history: https://github.com/owner/small/commits/main/docs }

### Views the scenarios ask for

Decision · `ScenarioViews`

- Decided by: trame
- Value: { unknown: nothing }

### Who owns the small project

Decision · `SmallOwner`

- Decided by: trame
- Value: ada

### The small project

Decision · `SmallProject`

- Decided by: trame
- Value: { root: #commands/samples/small, today: 2026-11-26 }

### A command is played on a real graph

Architecture decision · `PlayedOnARealGraph` · **held**

- Decided by: trame
- Context: A command reads what the engine gives (the graph as a build writes it, what a view receives): written by hand, a graph would check the command against what its author thought the engine gives.
- Consequences: The small project travels with each version, named by the library's package; a project that imports the library plays the scenarios on it there.
- Rejected: A graph written by the scenario, it proves nothing of what the engine gives, which is what the command reads on a machine
- Serves: Commands every project runs, written once
- Applied by: Compiled by the engine that plays them, Played on a small project

### A command writes documents as a project does

Architecture decision · `WrittenAsAProjectDoes` · **held**

- Decided by: trame
- Context: A command that wrote its documents itself would be a second renderer, whose words and layout could drift from the others'.
- Consequences: What a build writes is what the engine's build wrote, character for character: the same views, the same renderer, the same places.
- Rejected: A renderer of the commands' own, the walk and the words of the documents repeated
- Serves: Commands every project runs, written once
- Applied by: Files in Markdown, the terminal in text, Figures in Mermaid and in text, In the language libs/documents decided, The page, as a project makes it, The page's files and its reading, as on a machine, Waiting as a person would, The small project, served, The small project's history, on GitHub, Where the small project is, on GitHub

### Where the small project is on GitHub

Function · `SmallProjectOnGitHub` · **held**

- Owner: trame
- Parameters: { sample: scenarios.PageSample }
- Serves: Commands every project runs, written once
- Depends on: The small project's page

### Which project the scenarios compile

Function · `TheSmallProject` · **held**

- Owner: trame
- Parameters: { small: scenarios.SmallProject }
- Depends on: The small project

### What the scenarios check

Message catalog · `ScenarioWords`

- Owner: trame
- Written in: The language the commands speak

### The small project, served

Implementation · `TheSmallProjectServed` · **held**

- Owner: trame
- Parameters: { chosen: std/engine.ProjectOfTheScenario, sample: scenarios.PageSample, say: std/engine.EngineWords }
- Depends on: The small project's page

### Compiled by the engine that plays them

Technical choice · `CompiledByTheEngine` · **held**

- Decided by: trame
- Context: A command computes from a graph the engine compiled: a graph a scenario wrote by hand would check the command against what its author thought the engine gives.
- Rejected: A graph written by the scenario, it proves nothing of what the engine gives, which is what the command reads on a machine
- In: Test
- Serves: Commands every project runs, written once

### Files in Markdown, the terminal in text

Technical choice · `DocumentsAsFiles` · **held**

- Decided by: trame
- Context: A command writes its documents with the renderers of libs/documents, in the syntaxes a project chooses.
- In: Test, Served
- Serves: Commands every project runs, written once

### In the language libs/documents decided

Technical choice · `DocumentsLanguage` · **held**

- Decided by: trame
- Context: The documents speak the views' language, which libs/documents decides (since its 0.6.0): the scenarios write in it as every project does.
- In: Test, Served
- Serves: Commands every project runs, written once

### Figures in Mermaid and in text

Technical choice · `FiguresOfTheDocuments` · **held**

- Decided by: trame
- Context: Each syntax reaches its figures through a port of its own, chosen apart.
- In: Test, Served
- Serves: Commands every project runs, written once

### The small project's history, on GitHub

Technical choice · `HistoryOfTheSmallProject` · **held**

- Decided by: trame
- Context: An exported page links to where its earlier days are read: the scenario sees the link the project's choice gives.
- In: Served
- Serves: Commands every project runs, written once

### The page, as a project makes it

Technical choice · `PageAsAProjectMakesIt` · **held**

- Decided by: trame
- Context: The page's commands write with libs/documents' page, and run with what std offers a command that keeps running.
- In: Test, Served
- Serves: Commands every project runs, written once

### The page's files and its reading, as on a machine

Technical choice · `PageFilesAsOnAMachine` · **held**

- Decided by: trame
- Context: The page's commands write with libs/documents' page, and run with what std offers a command that keeps running.
- In: Test, Served
- Serves: Commands every project runs, written once

### Played on a small project

Technical choice · `PlayedOnASmallProject` · **held**

- Decided by: trame
- Context: The library's own project is the one being compiled when its scenarios play: they compile another, small and of the library's own, whose files are read again when they change.
- Chooses: Which project the scenarios compile
- In: Test, Served
- Serves: Commands every project runs, written once

### The small project, served

Technical choice · `ServedFromTheSmallProject` · **held**

- Decided by: trame
- Context: A bundle is compiled in a fresh process of the engine on a machine: a scenario makes it in its own.
- Chooses: The small project, served
- In: Served
- Serves: Commands every project runs, written once

### Where the small project is, on GitHub

Technical choice · `TheSmallProjectPlaced` · **held**

- Decided by: trame
- Chooses: Where the small project is on GitHub
- In: Served
- Serves: Commands every project runs, written once

### Waiting as a person would

Technical choice · `WaitingOnTheMachine` · **held**

- Decided by: trame
- Context: A wait kept in memory would call at once what trame dev waits for.
- In: Test, Served
- Serves: Commands every project runs, written once

### Served

Environment · `Served`

- Owner: trame

### Test

Environment · `Test`

- Owner: trame
- The build evaluates here: true

### A build writes the documents and the graph

Scenario · `BuildWritesTheDocuments` · **held**

- Owner: trame
- Parameters: { build: commands.Build, project: std/engine.TheProject, files: std/tooling.Files, written: documents/rendering.FileRendering, printed: documents/rendering.TerminalRendering, say: commands.CommandWords, checks: scenarios.ScenarioWords, exit: std/system.ExitStatus }
- Verifies: Build, Which project the scenarios compile
- In: Test
- Depends on: Build, What the commands say, What the scenarios check

### Compared and differed by hand

Scenario · `ComparedByHand` · **held**

- Owner: trame
- Parameters: { comparison: commands.BuildComparison, differences: commands.PayloadDifferences, refused: commands.ViewRefused, written: scenarios.HandWritten, counts: std/algebra.Counts, checks: scenarios.ScenarioWords }
- Verifies: Two builds compared, What the last change changed, Why a view gives no document, said
- In: Test
- Depends on: Two builds compared, What the last change changed, Why a view gives no document, said, Builds and payloads written by hand, What the scenarios check

### What the scenarios run, measured

Scenario · `CoverageOfTheSmallProject` · **held**

- Owner: trame
- Parameters: { coverage: commands.Coverage, owner: scenarios.SmallOwner, sample: scenarios.PageSample, say: commands.CommandWords, exit: std/system.ExitStatus, checks: scenarios.ScenarioWords }
- Verifies: Coverage, The small project, served, Which project the scenarios compile
- In: Served
- Depends on: Coverage, Who owns the small project, The small project's page, What the commands say, What the scenarios check

### trame dev serves the page

Scenario · `DevServesThePage` · **held**

- Owner: trame
- Parameters: { dev: commands.Dev, project: std/engine.TheProject, server: std/running.ServerKept, printed: std/running.LinesKept, service: documents/page.DevService, sample: scenarios.PageSample, words: documents/page.PageWords, say: commands.CommandWords, http: std/web.Http, exit: std/system.ExitStatus, counts: std/algebra.Counts, checks: scenarios.ScenarioWords, written: scenarios.HandWritten, devPort: commands.DevPort }
- Verifies: Dev, The small project, served, Which project the scenarios compile
- In: Served
- Depends on: Dev, The small project's page, What the commands say, What the scenarios check, Builds and payloads written by hand, The port of trame dev

### A page exported

Scenario · `PageExported` · **held**

- Owner: trame
- Parameters: { exported: commands.Export, project: std/engine.TheProject, kept: std/tooling.FilesKept, words: documents/page.PageWords, sample: scenarios.PageSample, say: commands.CommandWords, exit: std/system.ExitStatus, checks: scenarios.ScenarioWords, written: scenarios.HandWritten }
- Verifies: Export, The graph rendered for a page, The small project, served, Which project the scenarios compile, Where the small project is on GitHub
- In: Served
- Depends on: Export, The small project's page, What the commands say, What the scenarios check, Builds and payloads written by hand

### A payload of the graph

Scenario · `PayloadOfTheSmallProject` · **held**

- Owner: trame
- Parameters: { payload: commands.Payload, differences: commands.PayloadDifferences, say: commands.CommandWords, exit: std/system.ExitStatus, counts: std/algebra.Counts, checks: scenarios.ScenarioWords }
- Verifies: Payload, A date's documents as today's, What the last change changed, Which project the scenarios compile
- In: Test
- Depends on: Payload, What the last change changed, What the commands say, What the scenarios check

### After a build, nothing changes

Scenario · `PlanAfterTheSameBuild` · **held**

- Owner: trame
- Parameters: { plan: commands.Plan, project: std/engine.TheProject, files: std/tooling.Files, say: commands.CommandWords, checks: scenarios.ScenarioWords, exit: std/system.ExitStatus, counts: std/algebra.Counts }
- Verifies: Plan, Two builds compared
- In: Test
- Depends on: Plan, What the commands say, What the scenarios check

### A plan says what a build would change

Scenario · `PlanSaysWhatChanges` · **held**

- Owner: trame
- Parameters: { plan: commands.Plan, project: std/engine.TheProject, files: std/tooling.Files, say: commands.CommandWords, lines: documents/text.TerminalText, checks: scenarios.ScenarioWords, exit: std/system.ExitStatus, counts: std/algebra.Counts }
- Verifies: Plan, Two builds compared, Which project the scenarios compile
- In: Test
- Depends on: Plan, What the commands say, What the scenarios check

### Without a build, a plan says so

Scenario · `PlanWithoutABuild` · **held**

- Owner: trame
- Parameters: { plan: commands.Plan, project: std/engine.TheProject, say: commands.CommandWords, checks: scenarios.ScenarioWords, exit: std/system.ExitStatus }
- Verifies: Plan
- In: Test
- Depends on: Plan, What the commands say, What the scenarios check

### A snapshot writes the graph in force

Scenario · `SnapshotTaken` · **held**

- Owner: trame
- Parameters: { snapshot: commands.Snapshot, project: std/engine.TheProject, files: std/tooling.Files, written: documents/rendering.FileRendering, say: commands.CommandWords, checks: scenarios.ScenarioWords, exit: std/system.ExitStatus }
- Verifies: Snapshot, Which project the scenarios compile
- In: Test
- Depends on: Snapshot, What the commands say, What the scenarios check

### A view answers its document

Scenario · `ViewAnswersItsDocument` · **held**

- Owner: trame
- Parameters: { view: commands.View, project: std/engine.TheProject, refused: commands.ViewRefused, views: scenarios.ScenarioViews, checks: scenarios.ScenarioWords, exit: std/system.ExitStatus }
- Verifies: View, Why a view gives no document, said, Which project the scenarios compile
- In: Test
- Depends on: View, Why a view gives no document, said, Views the scenarios ask for, What the scenarios check

## Commands · SDLC

### How a version is published on npm

Decision · `NpmSettings`

- Decided by: trame
- Value: { on: { branches: main }, job: commands-npm, runsOn: ubuntu-24.04, node: 24, artefacts: { days: 1 }, runner: github-actions, packages: true }
- Rejected: Published from a person's machine at each version, a token would live on a machine, and nothing would say which workflow published; Published by hand, on demand, a version merged would wait for someone to remember it

### How a pull request is checked on GitHub

Decision · `PullRequestsOnGitHub`

- Decided by: trame
- Value: { on: { pullRequests: main }, job: commands, runsOn: ubuntu-24.04, node: 22, artefacts: { days: 30 }, runner: github-actions, pullRequest: { review: false } }
- Rejected: Only when a pull request touches the project, GitHub keeps a pull request waiting for a check it requires and that never ran; Merged by GitHub whatever it changes, what people decided would reach main without a person

### What people decided is merged by a person

Architecture decision · `MergedByPeopleWhenTheyDecided` · **held**

- Decided by: trame
- Context: Most pull requests change code, which its checks prove; a few change what people decided (a lock), which a check cannot approve for them.
- Consequences: The project chooses std's way MergedUnlessDecided: GitHub merges a pull request once it holds, unless it changes a lock; the workflow keeps it from merging then, and pull-request says why.
- Rejected: Merged by GitHub whatever it changes, what people decided would reach main without a person; Merged by a person, always, each pull request would wait for a person, even one that changes nothing people decided
- Serves: Commands every project runs, written once
- Applied by: Merged once it holds, unless people decided

### Merged once it holds, unless people decided

Technical choice · `OurWayOfMerging` · **held**

- Decided by: trame
- In: Local

### The npm workflow

Artefact · `NpmWorkflow` · **unknown**

- Owner: trame
- Path: ../../.github/workflows/commands-npm.yml
- Media type: application/yaml
- Runs elsewhere: On npm
- Its writer's settings: How a version is published on npm

### The pull requests' workflow

Artefact · `PullRequestWorkflow` · **held**

- Owner: trame
- Path: ../../.github/workflows/commands-pull-request.yml
- Media type: application/yaml
- Runs elsewhere: The next version
- Its writer's settings: How a pull request is checked on GitHub

### The commands of every project

Artefact · `TheLibrary` · **held**

- Owner: trame
- Path: src
- A version of the project: true
- Leaves out the modules: packages, releases, sdlc, taken

### The next version

Shipment · `NextVersion` · **held**

- Owner: trame
- Target: version
- Ships: The commands of every project
- Follows the policy: How a version is made

### On npm

Shipment · `OnNpm` · **held**

- Owner: trame
- Target: npm
- Ships: The commands of every project
- Programs assembled for: Local

### The files that run it elsewhere

Shipment · `RunnersWritten` · **unknown**

- Owner: trame
- Target: repository
- Ships: The pull requests' workflow, The npm workflow

### Its callers identified

Obligation · `CallersIdentified`

- Owner: trame
- A gap weighs: error
- Serves: Commands every project runs, written once

### Its code verified

Obligation · `CodeVerified`

- Owner: trame
- A gap weighs: error
- Serves: Commands every project runs, written once

### Its decisions applied

Obligation · `DecisionsApplied`

- Owner: trame
- Serves: Commands every project runs, written once

### Its packages safe

Obligation · `PackagesSafe`

- Owner: trame
- Serves: Commands every project runs, written once

### Its requirements held

Obligation · `RequirementsServed`

- Owner: trame
- Serves: Commands every project runs, written once

### What it states, published

Obligation · `StatementsPublished`

- Owner: trame
- A gap weighs: error
- Serves: Commands every project runs, written once

### How a version is made

Policy · `VersionMode`

- Owner: trame
- Its obligations: Its code verified, Its requirements held, Its decisions applied, Its packages safe, Its callers identified, What it states, published

## Commands · What it takes

### Taken from the libraries

Architecture decision · `TakenFromTheLibraries` · **unknown**

- Decided by: trame
- Context: Every project runs the commands of libs/commands and shows its graph in libs/documents' page: the libraries compose what these need, with their reasons.
- Consequences: The project takes each composition whole in its environments; what a release of a library adds reaches it with the release.
- Serves: Commands every project runs, written once
- Applied by: What the libraries offer, taken: CommandsOnAMachine, What the libraries offer, taken: ThePageInABrowser, The company's names on npm, chosen, What libs/npm offers, taken: PublishedFromAMachine

### Our names on npm, here

Function · `NamesOnNpmHere` · **unknown**

- Owner: trame
- Parameters: { names: team/npm.OurNamesOnNpm }
- Serves: Commands every project runs, written once

### npm

Package · `npmLibrary`

- Owner: trame
- Name: npm
- Version: 0.1.0
- How it joins the graph: library
- Its path: ../npm/releases/0.1.0
- Serves: Commands every project runs, written once

### What the libraries offer, taken: CommandsOnAMachine

Technical choice · `CommandsTaken` · **held**

- Decided by: trame
- Context: Every project runs the same commands on its own graph: the engine's own reached its modules, out of reach of any project's choice.
- Chooses: Plan, Build, Snapshot, View, Payload, Export, Dev, Coverage
- Takes: The commands on a machine
- In: Local

### The company's names on npm, chosen

Technical choice · `NamesChosen` · **unknown**

- Decided by: trame
- Chooses: Our names on npm, here
- In: Local

### What the libraries offer, taken: ThePageInABrowser

Technical choice · `PageTaken` · **held**

- Decided by: trame
- Context: A project assembles the library's page for its own environment of a browser: what the program asks of the browser is what every browser has.
- In: Browser

### What libs/npm offers, taken: PublishedFromAMachine

Technical choice · `PublishedTaken` · **held**

- Decided by: trame
- Context: Each project publishes its own versions: the command reads the project at hand, and asks npm through the source of its origin, npm itself on a machine.
- In: Local

### Browser

Environment · `Browser`

- Owner: trame

### Local

Environment · `Local`

- Owner: trame
