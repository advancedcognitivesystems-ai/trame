# Architecture decisions

*The choices that shape the product without being values, in force on 12 December 2026: why each was taken, what was rejected, and the nodes that apply it.*

> **16 architecture decisions, 15 held by the nodes that apply them**

| Decision | Status | Applied by |
|---|---|---|
| [An entry point says who may call it](access.md#SaysItsAudience) | **held** | [Who calls a shipment's programs is identified](../.trame/judgment/docs/obligations.md#Identified) |
| [Each caller is kept to their own records](access.md#KeptToTheirOwn) | **held** | [The caller kept in memory](access.md#CallerInMemory), [The caller of the request](access.md#CallerOfTheRequest), [Who calls](access.md#TheCaller) |
| [A library offers commands, a project chooses them](commands.md#CommandsOfALibrary) | **held** | [The library's commands](commands.md#LibraryCommands), [Merge a pull request](commands.md#MergePullRequest), [Open a pull request](commands.md#OpenPullRequest), [Propagate](commands.md#Propagate), [Command](patterns.md#Command) |
| [The engine is a provider](engine.md#EngineAsAProvider) | **held** | [Evidence kept in memory](engine.md#EvidenceInMemory), [Recorded by the engine](engine.md#EvidenceInTheEngine), [The evidence a scenario keeps](engine.md#EvidenceKept), [Reading a language](engine.md#LanguageReading), [A project compiled by the engine that plays the scenario](engine.md#ProjectCompiledHere), [The project's evidence](engine.md#ProjectEvidence), [The project the engine prepared](engine.md#ProjectInTheEngine), [The project of a scenario](engine.md#ProjectOfTheScenario), [Read by the engine](engine.md#ReadByTheEngine), [The project at hand](engine.md#TheProject) |
| [A component in a browser starts with its page](platform.md#StartsWithThePage) | unknown | [The browser loads the page](platform.md#BrowserLoading), [Loading of a page](platform.md#PageLoading) |
| [The device's services, as ports](platform.md#DeviceAsPorts) | **held** | [Animation frames](platform.md#AnimationFrames), [The screen kept awake, in memory](platform.md#AwakeInMemory), [The browser's frames](platform.md#BrowserFrames), [The browser's languages](platform.md#BrowserLanguages), [The browser keeps the preferences](platform.md#BrowserPreferences), [The browser's voice](platform.md#BrowserSpeech), [The browser keeps the screen awake](platform.md#BrowserWakeLock), [Languages of the device](platform.md#DeviceLanguages), [Frames turned by hand](platform.md#FramesByHand), [Preferences kept in memory](platform.md#MemoryPreferences), [Preferences](platform.md#PreferencesStore), [Screen kept awake](platform.md#ScreenAwake), [Whether the screen is kept awake](platform.md#ScreenKeptAwake), [What was said](platform.md#SpeechHeard), [Speech](platform.md#SpeechVoice), [Time turned by hand](platform.md#TimeTurned), [A voice that writes down](platform.md#WrittenSpeech) |
| [How a pull request merges is a strategy](repository.md#MergingAsStrategies) | **held** | [Merged by a person](repository.md#MergedByAPerson), [Merged once it holds, unless people decided](repository.md#MergedUnlessDecided), [Merged when it holds](repository.md#MergedWhenItHolds), [How a pull request is merged](repository.md#Merging) |
| [A repository is set by its project's graph](repository.md#RepositoryThroughItsApi) | **held** | [An environment compared with its settings](repository.md#EnvironmentCompared), [The parts of an environment](repository.md#EnvironmentParts), [GitHub's command line](repository.md#GitHubCliRepository), [Where an identity is kept](repository.md#IdentityPlaces), [How GitHub merges a pull request](repository.md#MergeMethods), [A repository on GitHub](repository.md#RepositoryApi), [A repository compared with its settings](repository.md#RepositoryCompared), [A repository kept in memory](repository.md#RepositoryInMemory), [The repositories a scenario keeps](repository.md#RepositoryKept), [The parts of a repository's settings](repository.md#RepositoryParts) |
| [What a run kept comes back by a pull request](repository.md#RunsBroughtBack) | **held** | [The artefact that keeps a shipment's evidence](repository.md#EvidenceArtefacts), [GitHub's command line, for runs](repository.md#GitHubCliRuns), [The runs of a repository](repository.md#Runs), [Runs kept in memory](repository.md#RunsInMemory), [The runs a scenario keeps](repository.md#RunsKept) |
| [A page carries its day; its history is where the repository keeps it](repository.md#HistoryWhereTheRepositoryKeepsIt) | **held** | [A project's history on GitHub](repository.md#HistoryOnGitHub), [Where a project is on GitHub](repository.md#PlaceOnGitHubSettings), [Where the earlier versions are read](tooling.md#EarlierVersions) |
| [A command that keeps running asks the machine through ports](running.md#RunningThroughPorts) | **held** | [A clock stopped](running.md#ClockStopped), [Serving HTTP](running.md#HttpServing), [Lines kept](running.md#LinesInMemory), [Printing as it goes](running.md#LinesPrinted), [The machine's clock](running.md#MachineClock), [The machine's timers](running.md#MachineTimers), [A server of Node.js](running.md#NodeHttpServing), [A server in memory](running.md#ServerInMemory), [The standard output](running.md#StandardOutput), [The clock](running.md#TheClock), [Timers](running.md#Waiting) |
| [How the library's scenarios run](scenarios.md#HowTheScenariosRun) | **held** | [The formats of the scenarios](scenarios.md#FormatsOfTheScenarios), [The scenarios' history, on GitHub](scenarios.md#HistoryOfTheScenarios), [In memory](scenarios.md#InMemory), [Judged as the language says](scenarios.md#LanguageJudgment), [Read by the engine that builds](scenarios.md#ReadInTheEngine), [The scenarios' settings](scenarios.md#ScenarioSettings), [Waiting on the machine](scenarios.md#WaitingAsAPersonWould) |
| [Every way of merging is played](scenarios.md#EachWayOfMergingPlayed) | **held** | [Each way of merging where it is played](scenarios.md#ByAPersonPlayed), [Merged when it holds, where it is played](scenarios.md#WhenItHoldsPlayed) |
| [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided) | **held** | [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging) |
| [Taken from the libraries](taken.md#TakenFromTheLibraries) | **held** | [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken), [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken) |
| [The SDLC's tooling is realized once](tooling.md#ToolingAsPorts) | **held** | [A browser kept in memory](tooling.md#BrowserInMemory), [Browser script](tooling.md#BrowserScripted), [Commands run in the engine](tooling.md#CommandsInTheEngine), [Project files](tooling.md#Files), [Files kept in memory](tooling.md#FilesInMemory), [Files written](tooling.md#FilesKept), [Headless browser](tooling.md#HeadlessBrowser), [The machine's files](tooling.md#MachineFiles), [What the machine must also have](tooling.md#MachineNeeds), [Node's command line](tooling.md#NodeProgramCommands), [Where a package comes from](tooling.md#PackageSources), [Chromium, driven by Playwright](tooling.md#PlaywrightBrowser), [Playwright's browser, installed](tooling.md#PlaywrightBrowserInstalled), [Commands of a program](tooling.md#ProgramCommands), [What repairs a project](tooling.md#ProjectRepairs) |

## Standard library · Access

<a id="SaysItsAudience"></a>

### An entry point says who may call it

`SaysItsAudience` · `src/access.ts:43` · status: **held** · published

Each entry point names its audience, and the graph checks it against what the entry point reaches: records that belong to someone (a person, a tenant) ask an audience that carries that identity.

Context: Who may call an entry point decides whose records it may touch. Left unsaid, an entry point is open to whoever reaches it, and nothing tells a reader or a review that it is.

Consequences: Every entry point names its audience (an error otherwise); an audience nobody calls is for no trigger a person calls; an entry point that reaches records owned by a person or a tenant has an audience that carries one, or that reaches every owner's. A shipment whose policy applies Identified proves that each audience carrying an identity is identified where it runs (C7).

| Rejected | Why |
|---|---|
| Anyone by default | whatever is forgotten would be open, the classic hole |
| A role, as the SDLC's | a role names the people who sign evidence; an audience is a kind of caller, its members known only at run time |
| A word of a vocabulary | a word cannot say what its callers carry, nor be read against what an entry point reaches |

- Decided by: trame
- Serves: [Who calls, named once](product.md#CallersNamed)
- Applied by: [Who calls a shipment's programs is identified](../.trame/judgment/docs/obligations.md#Identified)

<a id="KeptToTheirOwn"></a>

### Each caller is kept to their own records

`KeptToTheirOwn` · `src/access.ts:118` · status: **held** · published

The body of an entry point whose audience carries an identity runs within its caller's scope, which what keeps records reads: a caller reaches only their own, unless their audience reaches every owner's (C7).

Context: An entity says whose its records are (ownedBy), and an entry point's audience says who calls it; nothing kept a caller from another's records once in the body.

Consequences: The admission runs the body within the caller's scope; what keeps records (libs/data) reads it, and answers, writes and changes only the caller's records, as PostgreSQL's row-level security does; outside any scope (a deployment, a command of the operators), every record.

| Rejected | Why |
|---|---|
| The body checks the owner | a body that forgets shows another's records |
| The scope as a parameter of every port | each port would carry what only the store reads, and a body could pass another's |

- Decided by: trame
- Serves: [Who calls, named once](product.md#CallersNamed)
- Applied by: [Who calls](access.md#TheCaller), [The caller of the request](access.md#CallerOfTheRequest), [The caller kept in memory](access.md#CallerInMemory)

## Standard library · Commands

<a id="CommandsOfALibrary"></a>

### A library offers commands, a project chooses them

`CommandsOfALibrary` · `src/commands.ts:293` · status: **held** · published

The commands any project of a repository needs (open a pull request, carry a version across) are written once, in the library; a project runs one when a technical choice of its own chooses it, with its decisions as settings.

Context: Opening a pull request, carrying a version across the projects, were done by hand or by a script of whoever worked: nothing in the graph said how, nor checked it.

Consequences: The library's component LibraryCommands holds the commands; a project chooses those it runs by a binding that follows Command, with a function of its own for each port of settings (its repository, its way of merging, its projects); trame <name> runs them as the project's own commands. A command reads no value of a project but through its settings.

| Rejected | Why |
|---|---|
| A command written by each project | the same pull request opened six ways, none of them checked |
| Settings named by the binding | a new concept in two kinds, and nothing checks that the decision has the type the command reads |

- Decided by: trame
- Serves: [Commands chosen, not written again](product.md#ChosenCommands)
- Applied by: [The library's commands](commands.md#LibraryCommands), [Open a pull request](commands.md#OpenPullRequest), [Merge a pull request](commands.md#MergePullRequest), [Propagate](commands.md#Propagate), [Command](patterns.md#Command)

## Standard library · The engine

<a id="EngineAsAProvider"></a>

### The engine is a provider

`EngineAsAProvider` · `src/engine.ts:189` · status: **held** · published

What a command needs of the engine (the project compiled at a date, with what a view receives; a language read; later the evidence, the assembly, the publication, the engine's identity) is a port of the library, realized by an adapter that reads the API the language defines; a command, or a language, of a library or a project reaches the engine only through them.

Context: The engine's commands reached its modules directly; a command of a library or a project could not, and a command moved out of the engine would have lost what it computed with.

Consequences: Every command reaches the engine the same way, through ports versioned with the library; the API they read is the language's, given by the engine, and it grows with a generation when a command needs more. A library's scenario compiles a project of its own through the engine that plays it.

| Rejected | Why |
|---|---|
| A library of contracts | a third place for types the language already defines (what a view receives) and the ports std already holds |
| The engine's modules, given as they are | what a command reads would change with each generation, unseen by the types |

- Decided by: trame
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applied by: [The project at hand](engine.md#TheProject), [The project of a scenario](engine.md#ProjectOfTheScenario), [The project the engine prepared](engine.md#ProjectInTheEngine), [A project compiled by the engine that plays the scenario](engine.md#ProjectCompiledHere), [The project's evidence](engine.md#ProjectEvidence), [Recorded by the engine](engine.md#EvidenceInTheEngine), [The evidence a scenario keeps](engine.md#EvidenceKept), [Evidence kept in memory](engine.md#EvidenceInMemory), [Reading a language](engine.md#LanguageReading), [Read by the engine](engine.md#ReadByTheEngine)
- Adopted by: [A command is played on a real graph](../.trame/commands/docs/scenarios.md#PlayedOnARealGraph), [The scenarios render as a project does](../.trame/documents/docs/scenarios.md#HowTheScenariosRender)

## Standard library · Platform

<a id="StartsWithThePage"></a>

### A component in a browser starts with its page

`StartsWithThePage` · `src/platform.ts:38` · published

A component that runs in a browser is exposed by the loading of its page: its entry points triggered by the loading run once the document is parsed, and the browser's realization is the one a product binds there.

Context: A page and the program it carries are opened together; the program must not reach for elements the browser has not parsed yet, and two products would write the same wait.

Consequences: The exposure of a browser's component is the port PageLoading; BrowserLoading runs the entry points triggered by the loading once the document is parsed (DOMContentLoaded, or at once when it already is).

| Rejected | Why |
|---|---|
| A script placed at the end of the body | the order of a document would decide when the program starts, and nothing would say it |

- Decided by: trame
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applied by: [Loading of a page](platform.md#PageLoading), [The browser loads the page](platform.md#BrowserLoading)

<a id="DeviceAsPorts"></a>

### The device's services, as ports

`DeviceAsPorts` · `src/platform.ts:283` · status: **held** · published

What a product needs of the device (its preferences, its languages, a voice, the screen awake, the frames of its screen) are ports, with the browser's realizations and, for scenarios, realizations that keep everything in memory.

Context: An app that runs in a browser, then on phones, reaches the same services through different platforms; and a scenario must run without any of them.

Consequences: Each service is a port with its effects; the browser's realizations are written here once, the phones' will be too; a product binds them by environment. A browser that refuses a service (no storage, no voice, no wake lock) leaves the product working without it.

| Rejected | Why |
|---|---|
| Each product calling the browser itself | every product would write the same guards, and none could run in a scenario |

- Decided by: trame
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applied by: [Preferences](platform.md#PreferencesStore), [The browser keeps the preferences](platform.md#BrowserPreferences), [Preferences kept in memory](platform.md#MemoryPreferences), [Languages of the device](platform.md#DeviceLanguages), [The browser's languages](platform.md#BrowserLanguages), [Speech](platform.md#SpeechVoice), [The browser's voice](platform.md#BrowserSpeech), [A voice that writes down](platform.md#WrittenSpeech), [What was said](platform.md#SpeechHeard), [Screen kept awake](platform.md#ScreenAwake), [The browser keeps the screen awake](platform.md#BrowserWakeLock), [The screen kept awake, in memory](platform.md#AwakeInMemory), [Whether the screen is kept awake](platform.md#ScreenKeptAwake), [Animation frames](platform.md#AnimationFrames), [The browser's frames](platform.md#BrowserFrames), [Frames turned by hand](platform.md#FramesByHand), [Time turned by hand](platform.md#TimeTurned)

## Standard library · Repositories on GitHub

<a id="MergingAsStrategies"></a>

### How a pull request merges is a strategy

`MergingAsStrategies` · `src/repository.ts:88` · status: **held** · published

Three ways of merging, each a strategy of one port, which a project chooses where its commands and its workflows are written: the command that opens a pull request and the writer of its workflow ask the way, never a word for it.

Context: A project's way of merging was a word of a decision (ci's MergeWays) that std's command pull-request and ci's writer of workflows each compared to decide what to do: a strategy hidden in two bodies.

Consequences: The port Merging answers whether a person merges a pull request, given the locks it changes, and which of the lines a workflow offers keep GitHub from merging it; a project chooses MergedByAPerson, MergedWhenItHolds or MergedUnlessDecided by a binding. A new way is one more strategy.

| Rejected | Why |
|---|---|
| The word kept in the settings, the bodies comparing it | the primary rule: a way of doing chosen by a word is a strategy hidden in each body that reads it |

- Decided by: trame
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applied by: [How a pull request is merged](repository.md#Merging), [Merged by a person](repository.md#MergedByAPerson), [Merged when it holds](repository.md#MergedWhenItHolds), [Merged once it holds, unless people decided](repository.md#MergedUnlessDecided)

<a id="RepositoryThroughItsApi"></a>

### A repository is set by its project's graph

`RepositoryThroughItsApi` · `src/repository.ts:828` · status: **held** · published

The settings of a repository are a decision of the project's graph, applied through a port of the library and read back: realized once for a machine (GitHub's command line) and once in memory. So are its deployment environments (std 0.38.0): who approves a job that deploys there, and from which branch.

Context: A repository's settings decide what reaches its main branch: set by hand in GitHub's pages, nothing says why, and nothing tells when they drift from what the project decided.

Consequences: A project decides its settings (RepositorySettings) and applies them by a program of its SDLC that a shipment deploys, which reads them back and compares them (RepositoryCompared); its scenarios play that program with the repository kept in memory, and a check reads the repository as it is.

| Rejected | Why |
|---|---|
| A script the graph writes, which an administrator runs | nothing reads the repository back, and nothing records who set it |
| A writer in ci | a program that calls GitHub is code a project runs and verifies, not a file a place runs |

- Decided by: trame
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applied by: [How GitHub merges a pull request](repository.md#MergeMethods), [The parts of a repository's settings](repository.md#RepositoryParts), [A repository compared with its settings](repository.md#RepositoryCompared), [The parts of an environment](repository.md#EnvironmentParts), [An environment compared with its settings](repository.md#EnvironmentCompared), [Where an identity is kept](repository.md#IdentityPlaces), [A repository on GitHub](repository.md#RepositoryApi), [GitHub's command line](repository.md#GitHubCliRepository), [The repositories a scenario keeps](repository.md#RepositoryKept), [A repository kept in memory](repository.md#RepositoryInMemory)

<a id="RunsBroughtBack"></a>

### What a run kept comes back by a pull request

`RunsBroughtBack` · `src/repository.ts:967` · status: **held** · published

The evidence a stage records on GitHub is kept there by its workflow and attested by GitHub; a command brings it back into the project, refused while a file is not attested for the repository, and the project's evidence reaches main by a pull request, as any change (D2).

Context: A stage shipped on GitHub records its evidence on a runner GitHub throws away: the graph never saw what shipped there, and a pull request a workflow opens starts no check.

Consequences: The workflow keeps the evidence as an artefact and has GitHub attest it; trame bring-back <run> verifies each file and hands it to the engine, which adds what the project does not hold, sealed as it was; a person opens the pull request.

| Rejected | Why |
|---|---|
| A branch only the runner writes | the engine would read evidence from two places, and nothing would review what it adds |
| A pull request the runner opens | a pull request a workflow's token opens starts no other workflow: its checks never run, unless a GitHub App's secret makes it |

- Decided by: trame
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applied by: [The artefact that keeps a shipment's evidence](repository.md#EvidenceArtefacts), [The runs of a repository](repository.md#Runs), [GitHub's command line, for runs](repository.md#GitHubCliRuns), [The runs a scenario keeps](repository.md#RunsKept), [Runs kept in memory](repository.md#RunsInMemory)

<a id="HistoryWhereTheRepositoryKeepsIt"></a>

### A page carries its day; its history is where the repository keeps it

`HistoryWhereTheRepositoryKeepsIt` · `src/repository.ts:1032` · status: **held** · published

An exported page carries the day it was exported; its earlier days and versions are read where the project's repository keeps them, which the page links to (std 0.46.0).

Context: An exported page carried each date its graph changes at and the last days something was given, each compiled and packed: Trame's reached 20 MB, more than a hosted page holds. A repository already keeps each of those days whole: a commit keeps the documents and the graph as they were.

Consequences: Each add-on of EarlierVersions a project chooses gives a place the page links to. On GitHub, HistoryOnGitHub gives the commits of the project's branch that changed its documents, from where the project says it is (PlaceOnGitHubSettings). Another forge is one more add-on.

| Rejected | Why |
|---|---|
| Every date packed in the page | the page grows with the history, and compiles the graph again at each date it carries |
| Each day's documents published beside the page | a second store of what the repository already keeps |

- Decided by: trame
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applied by: [Where the earlier versions are read](tooling.md#EarlierVersions), [Where a project is on GitHub](repository.md#PlaceOnGitHubSettings), [A project's history on GitHub](repository.md#HistoryOnGitHub)
- Adopted by: [An exported page carries its day](../.trame/commands/docs/commands.md#ExportedForItsDay)

## Standard library · Running

<a id="RunningThroughPorts"></a>

### A command that keeps running asks the machine through ports

`RunningThroughPorts` · `src/running.ts:186` · status: **held** · published

trame dev serves a page, waits before it compiles again, says when it compiled: what it asks of the machine is a port of the library, which a project realizes where its commands run.

Context: trame dev leaves the engine for a library of commands: the server, the timers, the clock and the terminal it used were the engine's own ports, which no library reaches.

Consequences: A library's command that keeps running is played in memory like any other: its server asked as a browser would, its clock stopped, its lines kept; on a machine, Node.js answers.

| Rejected | Why |
|---|---|
| The engine's API serving the page | the engine would serve HTTP for a command, a platform it has no reason to give |

- Decided by: trame
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applied by: [The clock](running.md#TheClock), [Timers](running.md#Waiting), [Serving HTTP](running.md#HttpServing), [Printing as it goes](running.md#LinesPrinted), [The machine's clock](running.md#MachineClock), [The machine's timers](running.md#MachineTimers), [A server of Node.js](running.md#NodeHttpServing), [The standard output](running.md#StandardOutput), [A clock stopped](running.md#ClockStopped), [A server in memory](running.md#ServerInMemory), [Lines kept](running.md#LinesInMemory)

## Standard library · Scenarios

<a id="HowTheScenariosRun"></a>

### How the library's scenarios run

`HowTheScenariosRun` · `src/scenarios.ts:1125` · status: **held** · published

Every port the library's code touches is played in memory, by the realizations the library offers for that (they keep their port's promise, as a project's scenarios need); a command's settings are the scenario's own; the library judges as the language says (a way the judgment library offers, since 1 December); its languages are read by the engine that builds it, whose grammars no library carries.

Context: The library offers realizations in memory to every project's scenarios: its own scenarios prove that they keep their ports' promises, before any project relies on them.

Consequences: A project that judges harder chooses EveryWarning or one of its own (C4); the library leaves its warnings as points to watch. Reading HTML and CSS needs an engine: the library's build has one.

| Rejected | Why |
|---|---|
| Scenarios on the machine | they would touch the disk, a browser and GitHub at each build of the library |
| Strict judgment for the library itself | a library's warnings are often what its projects decide (a port nobody realizes here) |

- Decided by: trame
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applied by: [In memory](scenarios.md#InMemory), [Waiting on the machine](scenarios.md#WaitingAsAPersonWould), [The scenarios' settings](scenarios.md#ScenarioSettings), [Judged as the language says](scenarios.md#LanguageJudgment), [Read by the engine that builds](scenarios.md#ReadInTheEngine), [The formats of the scenarios](scenarios.md#FormatsOfTheScenarios), [The scenarios' history, on GitHub](scenarios.md#HistoryOfTheScenarios)

<a id="EachWayOfMergingPlayed"></a>

### Every way of merging is played

`EachWayOfMergingPlayed` · `src/scenarios.ts:1235` · status: **held** · published

One environment chooses one way: the others are played in environments of the library's own.

Context: One environment chooses one realization of a port: three ways of merging cannot all be chosen where the other scenarios run.

Consequences: An environment of the library's own for the ways by a person and once it holds, with the binding that chooses each and its scenario; the way unless people decided is chosen where the others run.

| Rejected | Why |
|---|---|
| The ways wired directly by the scenarios | a project that chooses one by a binding would find it reached directly, not through its port |

- Decided by: trame
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applied by: [Each way of merging where it is played](scenarios.md#ByAPersonPlayed), [Merged when it holds, where it is played](scenarios.md#WhenItHoldsPlayed)

## Standard library · SDLC

<a id="MergedByPeopleWhenTheyDecided"></a>

### What people decided is merged by a person

`MergedByPeopleWhenTheyDecided` · `src/sdlc.ts:134` · status: **held** · published

A pull request that changes a lock waits for a person; any other is merged by GitHub once it holds.

Context: Most pull requests change code, which its checks prove; a few change what people decided (a lock), which a check cannot approve for them.

Consequences: The project chooses std's way MergedUnlessDecided: GitHub merges a pull request once it holds, unless it changes a lock; the workflow keeps it from merging then, and pull-request says why.

| Rejected | Why |
|---|---|
| Merged by GitHub whatever it changes | what people decided would reach main without a person |
| Merged by a person, always | each pull request would wait for a person, even one that changes nothing people decided |

- Decided by: trame
- Serves: [Versions that hold](product.md#VersionsThatHold)
- Applied by: [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging)

## Standard library · What it takes

<a id="TakenFromTheLibraries"></a>

### Taken from the libraries

`TakenFromTheLibraries` · `src/taken.ts:51` · status: **held** · published

The commands every project runs and its page, as the libraries compose them, taken whole.

Context: Every project runs the commands of libs/commands and shows its graph in libs/documents' page: the libraries compose what these need, with their reasons.

Consequences: The project takes each composition whole in its environments; what a release of a library adds reaches it with the release.

- Decided by: trame
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applied by: [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken), [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken)
- Adopts: [The commands, taken whole](../.trame/commands/docs/compositions.md#CommandsTakenWhole), [The documents' choices, taken whole](../.trame/documents/docs/compositions.md#DocumentsTakenWhole)

## Standard library · Tooling

<a id="ToolingAsPorts"></a>

### The SDLC's tooling is realized once

`ToolingAsPorts` · `src/tooling.ts:586` · status: **held** · published

The files of a project and a headless browser are ports of the library, each realized for a machine and in memory: every project's checks and deployments use them, and play them in scenarios, rather than calling the machine itself.

Context: The code that builds, checks and deploys a product is code like the product's: written once, tested before it runs.

Consequences: A check opens the delivered page through HeadlessBrowser, a deployment copies through Files, a project reaches the packages it uses through PackageSources wherever they come from; scenarios play them with the realizations kept in memory.

- Decided by: trame
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applied by: [Commands of a program](tooling.md#ProgramCommands), [Node's command line](tooling.md#NodeProgramCommands), [Commands run in the engine](tooling.md#CommandsInTheEngine), [What the machine must also have](tooling.md#MachineNeeds), [Playwright's browser, installed](tooling.md#PlaywrightBrowserInstalled), [What repairs a project](tooling.md#ProjectRepairs), [Project files](tooling.md#Files), [Files written](tooling.md#FilesKept), [The machine's files](tooling.md#MachineFiles), [Files kept in memory](tooling.md#FilesInMemory), [Headless browser](tooling.md#HeadlessBrowser), [Chromium, driven by Playwright](tooling.md#PlaywrightBrowser), [Browser script](tooling.md#BrowserScripted), [A browser kept in memory](tooling.md#BrowserInMemory), [Where a package comes from](tooling.md#PackageSources)
