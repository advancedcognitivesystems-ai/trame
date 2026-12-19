# Technical choices

*What answers each port in each environment on 19 December 2026: a technical choice says what it chooses, where, the patterns it follows, why, and what it rejected. The code that uses a port never names what answers it.*

> **11 technical choices for 37 ports, in 3 environments**

| Port | Test | Local | Browser |
|---|---|---|---|
| [The versions a project froze](publication.md#FrozenVersions) | [A library's releases](publication.md#ReleasesOfALibrary) | [A library's releases](publication.md#ReleasesOfALibrary) | — |
| [The names on npm](registry.md#NpmNames) | [Names, as the scenarios decide them](scenarios.md#NamesOfTheScenarios) | [Trame's names](registry.md#NamesOfTrame) | — |
| [npm's command line](registry.md#NpmCli) | [npm in memory](scenarios.md#NpmInMemory) | [npm on the machine](registry.md#NpmOnTheMachine) | — |
| [npm's command line, as a scenario keeps it.](scenarios.md#NpmKept) | [npm in memory](scenarios.md#NpmInMemory) | — | — |
| [Window of the page](../.trame/documents/docs/browser.md#PageWindow) | — | — | [The browser's window](../.trame/documents/docs/browser.md#BrowserWindow) |
| [Memory of the page](../.trame/documents/docs/browser.md#PageMemory) | — | — | [Local storage](../.trame/documents/docs/browser.md#BrowserMemory) |
| [Feed of the graph](../.trame/documents/docs/browser.md#GraphFeed) | — | — | [The globals of the page, and trame dev](../.trame/documents/docs/browser.md#BrowserFeed) |
| [Amendments from the page](../.trame/documents/docs/browser.md#PageAmendments) | — | — | [Amendments sent to trame dev](../.trame/documents/docs/browser.md#BrowserAmendments) |
| [Evidence from the page](../.trame/documents/docs/browser.md#PageEvidence) | — | — | [Evidence sent to trame dev](../.trame/documents/docs/browser.md#BrowserEvidence) |
| [Decompression](../.trame/documents/docs/browser.md#Decompression) | — | — | [The browser's gzip](../.trame/documents/docs/browser.md#BrowserDecompression) |
| [The language of the documents](../.trame/documents/docs/language.md#DocumentLanguage) | — | [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage) | [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage) |
| [Packing the graph](../.trame/documents/docs/page.md#GraphPacking) | — | [gzip, in base64](../.trame/documents/docs/page.md#GzipInBase64) | — |
| [The page's style sheets](../.trame/documents/docs/page.md#PageSheets) | — | [Style sheets beside the library](../.trame/documents/docs/page.md#SheetsBesideTheLibrary) | — |
| [Syntax of the documents written as files](../.trame/documents/docs/rendering.md#FileSyntax) | — | [Markdown writer](../.trame/documents/docs/rendering.md#MarkdownSyntax) | — |
| [Syntax of the terminal](../.trame/documents/docs/rendering.md#TerminalSyntax) | — | [Plain text writer](../.trame/documents/docs/rendering.md#PlainTextSyntax) | — |
| [Figures of the documents written as files](../.trame/documents/docs/rendering.md#FileFigures) | — | [Mermaid diagrams](../.trame/documents/docs/rendering.md#MermaidDiagrams) | — |
| [Figures of the terminal](../.trame/documents/docs/rendering.md#TerminalFigures) | — | [Figures as text](../.trame/documents/docs/rendering.md#TextFigures) | — |
| [Syntax of the page](../.trame/documents/docs/rendering.md#PageSyntax) | — | [HTML writer](../.trame/documents/docs/rendering.md#HtmlSyntax) | — |
| [Figures of the page](../.trame/documents/docs/rendering.md#PageFigures) | — | [Figures in SVG](../.trame/documents/docs/rendering.md#SvgFigures) | — |
| [Hardening](../.trame/judgment/docs/hardening.md#Hardening) | [As the language says](../.trame/judgment/docs/hardening.md#AsTheLanguageSays) | — | — |
| [How a version is carried](../.trame/std/docs/commands.md#PropagationSettings) | [The scenarios' repository](scenarios.md#RepositoryOfTheScenarios) | — | — |
| [The project at hand](../.trame/std/docs/engine.md#TheProject) | [A project compiled by the engine that plays the scenario](../.trame/std/docs/engine.md#ProjectCompiledHere) | [The project the engine prepared](../.trame/std/docs/engine.md#ProjectInTheEngine) | — |
| [The project of a scenario](../.trame/std/docs/engine.md#ProjectOfTheScenario) | [The small project, chosen](scenarios.md#TheReleasedProject) | — | — |
| [Reading a language](../.trame/std/docs/engine.md#LanguageReading) | — | [Read by the engine](../.trame/std/docs/engine.md#ReadByTheEngine) | — |
| [Loading of a page](../.trame/std/docs/platform.md#PageLoading) | — | — | [The browser loads the page](../.trame/std/docs/platform.md#BrowserLoading) |
| [How a pull request is merged](../.trame/std/docs/repository.md#Merging) | — | [Merged once it holds, unless people decided](../.trame/std/docs/repository.md#MergedUnlessDecided) | — |
| [The clock](../.trame/std/docs/running.md#TheClock) | — | [The machine's clock](../.trame/std/docs/running.md#MachineClock) | — |
| [Timers](../.trame/std/docs/running.md#Waiting) | — | [The machine's timers](../.trame/std/docs/running.md#MachineTimers) | — |
| [Serving HTTP](../.trame/std/docs/running.md#HttpServing) | — | [A server of Node.js](../.trame/std/docs/running.md#NodeHttpServing) | — |
| [Printing as it goes](../.trame/std/docs/running.md#LinesPrinted) | — | [The standard output](../.trame/std/docs/running.md#StandardOutput) | — |
| [Commands of a program](../.trame/std/docs/tooling.md#ProgramCommands) | — | [Commands run in the engine](../.trame/std/docs/tooling.md#CommandsInTheEngine) | — |
| [Formats of an answer](../.trame/std/docs/tooling.md#AnswerFormats) | — | [Documents at a terminal](../.trame/documents/docs/rendering.md#AnswersAtATerminal), [Documents in Markdown](../.trame/documents/docs/rendering.md#AnswersInMarkdown), [Documents in JSON](../.trame/std/docs/tooling.md#AnswersInJson) | — |
| [Project files](../.trame/std/docs/tooling.md#Files) | [Files kept in memory](../.trame/std/docs/tooling.md#FilesInMemory) | [The machine's files](../.trame/std/docs/tooling.md#MachineFiles) | — |
| [Files written](../.trame/std/docs/tooling.md#FilesKept) | [Files kept in memory](../.trame/std/docs/tooling.md#FilesInMemory) | — | — |
| [Programs run](../.trame/std/docs/tooling.md#ProgramRuns) | [Programs run in memory](../.trame/std/docs/tooling.md#ProgramRunsInMemory) | — | — |
| [The programs a scenario keeps: the file it says a program writes is written when that program runs.](../.trame/std/docs/tooling.md#ProgramRunsKept) | [Programs run in memory](../.trame/std/docs/tooling.md#ProgramRunsInMemory) | — | — |
| [The sources of each origin](../.trame/std/docs/tooling.md#OriginSources) | [Packages from npm](registry.md#NpmRegistry) | [Packages from npm](registry.md#NpmRegistry) | — |

| Pattern | Status | Followed by |
|---|---|---|
| [Strategy](../.trame/std/docs/patterns.md#Strategy) | **held** | [npm, in memory](scenarios.md#NpmOfTheScenarios), [Played on the small project](scenarios.md#PlayedOnTheReleasedProject), [The repository's projects, run in memory](scenarios.md#RepositoryInMemory), [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging), [Judged as the language says](taken.md#LanguageJudgment), [Played on a small project](../.trame/commands/docs/scenarios.md#PlayedOnASmallProject), [Files in Markdown, the terminal in text](../.trame/commands/docs/scenarios.md#DocumentsAsFiles), [Figures in Mermaid and in text](../.trame/commands/docs/scenarios.md#FiguresOfTheDocuments), [In the language libs/documents decided](../.trame/commands/docs/scenarios.md#DocumentsLanguage), [The page, as a project makes it](../.trame/commands/docs/scenarios.md#PageAsAProjectMakesIt), [Where the small project is, on GitHub](../.trame/commands/docs/scenarios.md#TheSmallProjectPlaced), [In the language decided](../.trame/documents/docs/compositions.md#DocumentsInTheirLanguage), [Documents in their syntaxes](../.trame/documents/docs/compositions.md#DocumentsInTheirSyntaxes), [The scenarios' language](../.trame/documents/docs/scenarios.md#InTheScenariosLanguage), [Files in Markdown](../.trame/documents/docs/scenarios.md#FilesInMarkdown), [Figures in Mermaid](../.trame/documents/docs/scenarios.md#FiguresInMermaid), [The terminal in text](../.trame/documents/docs/scenarios.md#TerminalInText), [Figures at a terminal, as text](../.trame/documents/docs/scenarios.md#TerminalFiguresAsText), [The page in HTML](../.trame/documents/docs/scenarios.md#PageInHtml), [The page's figures in SVG](../.trame/documents/docs/scenarios.md#PageFiguresDrawn), [Judged as the language says](../.trame/judgment/docs/scenarios.md#LanguageJudgment), [Judged strictly](../.trame/judgment/docs/scenarios.md#StrictJudgment), [In memory](../.trame/std/docs/scenarios.md#InMemory), [The scenarios' settings](../.trame/std/docs/scenarios.md#ScenarioSettings), [Each way of merging where it is played](../.trame/std/docs/scenarios.md#ByAPersonPlayed), [Merged when it holds, where it is played](../.trame/std/docs/scenarios.md#WhenItHoldsPlayed) |
| [Adapter](../.trame/std/docs/patterns.md#Adapter) | **held** | [The command, on a real graph](scenarios.md#CompiledByTheEngine), [Compiled by the engine that plays them](../.trame/commands/docs/scenarios.md#CompiledByTheEngine), [The page's files and its reading, as on a machine](../.trame/commands/docs/scenarios.md#PageFilesAsOnAMachine), [Waiting as a person would](../.trame/commands/docs/scenarios.md#WaitingOnTheMachine), [The small project, served](../.trame/commands/docs/scenarios.md#ServedFromTheSmallProject), [The page made on a machine](../.trame/documents/docs/compositions.md#ThePageOnAMachine), [The page in a browser](../.trame/documents/docs/compositions.md#ThePageInABrowser), [Read by the engine](../.trame/documents/docs/scenarios.md#LanguagesRead), [Style sheets read beside the library](../.trame/documents/docs/scenarios.md#SheetsRead), [Waiting on the machine](../.trame/std/docs/scenarios.md#WaitingAsAPersonWould), [Read by the engine that builds](../.trame/std/docs/scenarios.md#ReadInTheEngine) |
| [Command](../.trame/std/docs/patterns.md#Command) | **held** | [Published on npm, from a machine](publication.md#PublishedFromAMachine), [The commands on a machine](../.trame/commands/docs/compositions.md#CommandsOnAMachine) |
| [Plugin](../.trame/std/docs/patterns.md#Plugin) | **held** | [npm's source, the one origin of the scenarios](scenarios.md#NpmSourceOfTheScenarios), [The small project's history, on GitHub](../.trame/commands/docs/scenarios.md#HistoryOfTheSmallProject), [Answers in every format](../.trame/documents/docs/compositions.md#AnswersInEveryFormat), [The formats of the answers](../.trame/documents/docs/scenarios.md#FormatsOfTheAnswers), [The formats of the scenarios](../.trame/std/docs/scenarios.md#FormatsOfTheScenarios), [The scenarios' history, on GitHub](../.trame/std/docs/scenarios.md#HistoryOfTheScenarios) |

## npm · Publication

<a id="PublishedFromAMachine"></a>

### Published on npm, from a machine

`PublishedFromAMachine` · `src/publication.ts:178`

The command, with npm's source of the packages: a project takes it where its commands run, with npm's command line there (NpmOnTheMachine), Trame's names on npm and a library's releases (since 0.2.0).

A composition offered: it names no environment, and holds where a choice takes it.

| Port | Answered by | Which is |
|---|---|---|
| the command npm-publish | [Published on npm](publication.md#PublishOnNpm) | a command of a library |
| [The versions a project froze](publication.md#FrozenVersions) | [A library's releases](publication.md#ReleasesOfALibrary) | a function |
| [The names on npm](registry.md#NpmNames) | [Trame's names](registry.md#NamesOfTrame) | a function |
| [npm's command line](registry.md#NpmCli) | [npm on the machine](registry.md#NpmOnTheMachine) | an implementation |
| [The sources of each origin](../.trame/std/docs/tooling.md#OriginSources) | [Packages from npm](registry.md#NpmRegistry) | an implementation |

Context: Each project publishes its own versions: the command reads the project at hand, and asks npm through the source of its origin, npm itself on a machine.

Consequences: A project takes it where its commands run, beside libs/commands' CommandsOnAMachine (the engine's project, the commands in the engine's process): a library publishes its releases under Trame's names on npm.

| Rejected | Why |
|---|---|
| The choices written by each project | the same list everywhere, copied, to keep in step with the library by hand |

- Decided by: trame
- Chooses: [Published on npm](publication.md#PublishOnNpm), [Packages from npm](registry.md#NpmRegistry), [npm on the machine](registry.md#NpmOnTheMachine), [Trame's names](registry.md#NamesOfTrame), [A library's releases](publication.md#ReleasesOfALibrary)
- Follows: [Command](../.trame/std/docs/patterns.md#Command)
- Serves: [Reached from npm](product.md#ReachedFromNpm)
- Applies: [Published from a machine, taken whole, under Trame's names](publication.md#PublishedUnderTrameNames)
- Taken by: [What libs/npm offers, taken: PublishedFromAMachine](taken.md#PublishedTaken)

## npm · Scenarios

<a id="NpmOfTheScenarios"></a>

### npm, in memory

`NpmOfTheScenarios` · `src/scenarios.ts:143` · status: **unknown**

npm answers only on the network, with an identity: the scenarios say what it holds and read what was published.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [The versions a project froze](publication.md#FrozenVersions) | [A library's releases](publication.md#ReleasesOfALibrary) | a function |
| [The names on npm](registry.md#NpmNames) | [Names, as the scenarios decide them](scenarios.md#NamesOfTheScenarios) | a function |
| [npm's command line](registry.md#NpmCli), [npm's command line, as a scenario keeps it.](scenarios.md#NpmKept) | [npm in memory](scenarios.md#NpmInMemory) | a function |

Context: npm answers only on the network, with a person's or a workflow's identity, and what it holds changes with each publication.

- Decided by: trame
- Chooses: [npm in memory](scenarios.md#NpmInMemory), [Names, as the scenarios decide them](scenarios.md#NamesOfTheScenarios), [A library's releases](publication.md#ReleasesOfALibrary)
- In: [Test](scenarios.md#Test)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [Reached from npm](product.md#ReachedFromNpm)
- Applies: [How the scenarios run](scenarios.md#HowTheScenariosRun)

<a id="NpmSourceOfTheScenarios"></a>

### npm's source, the one origin of the scenarios

`NpmSourceOfTheScenarios` · `src/scenarios.ts:151` · status: **held**

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [The sources of each origin](../.trame/std/docs/tooling.md#OriginSources) | [Packages from npm](registry.md#NpmRegistry) | an implementation |

Context: The scenarios play the source the library offers; the path and the registry of the machine are Trame's.

- Decided by: trame
- Chooses: [Packages from npm](registry.md#NpmRegistry)
- In: [Test](scenarios.md#Test)
- Follows: [Plugin](../.trame/std/docs/patterns.md#Plugin)
- Serves: [Reached from npm](product.md#ReachedFromNpm)
- Applies: [How the scenarios run](scenarios.md#HowTheScenariosRun)

<a id="CompiledByTheEngine"></a>

### The command, on a real graph

`CompiledByTheEngine` · `src/scenarios.ts:161` · status: **held**

The command reads the project the engine compiled: a graph a scenario wrote by hand would check it against what its author thought the engine gives.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [The project at hand](../.trame/std/docs/engine.md#TheProject) | [A project compiled by the engine that plays the scenario](../.trame/std/docs/engine.md#ProjectCompiledHere) | an implementation |

Context: The command reads the project the engine compiled: a graph a scenario wrote by hand would check it against what its author thought the engine gives.

- Decided by: trame
- Chooses: [A project compiled by the engine that plays the scenario](../.trame/std/docs/engine.md#ProjectCompiledHere)
- In: [Test](scenarios.md#Test)
- Follows: [Adapter](../.trame/std/docs/patterns.md#Adapter)
- Serves: [Reached from npm](product.md#ReachedFromNpm)
- Applies: [How the scenarios run](scenarios.md#HowTheScenariosRun)

<a id="PlayedOnTheReleasedProject"></a>

### Played on the small project

`PlayedOnTheReleasedProject` · `src/scenarios.ts:169` · status: **unknown**

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [The project of a scenario](../.trame/std/docs/engine.md#ProjectOfTheScenario) | [The small project, chosen](scenarios.md#TheReleasedProject) | a function |

Context: The library's own project is the one being compiled when its scenarios play: they compile another, small and of the library's own.

- Decided by: trame
- Chooses: [The small project, chosen](scenarios.md#TheReleasedProject)
- In: [Test](scenarios.md#Test)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [Reached from npm](product.md#ReachedFromNpm)
- Applies: [How the scenarios run](scenarios.md#HowTheScenariosRun)

<a id="RepositoryInMemory"></a>

### The repository's projects, run in memory

`RepositoryInMemory` · `src/scenarios.ts:231` · status: **held**

Each project's command runs as a program the scenario keeps, in a repository whose files are in memory.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [How a version is carried](../.trame/std/docs/commands.md#PropagationSettings) | [The scenarios' repository](scenarios.md#RepositoryOfTheScenarios) | a function |
| [Project files](../.trame/std/docs/tooling.md#Files), [Files written](../.trame/std/docs/tooling.md#FilesKept) | [Files kept in memory](../.trame/std/docs/tooling.md#FilesInMemory) | a function |
| [Programs run](../.trame/std/docs/tooling.md#ProgramRuns), [The programs a scenario keeps: the file it says a program writes is written when that program runs.](../.trame/std/docs/tooling.md#ProgramRunsKept) | [Programs run in memory](../.trame/std/docs/tooling.md#ProgramRunsInMemory) | a function |

Context: A program the command runs would publish for real; the repository is the scenarios' own.

- Decided by: trame
- Chooses: [Programs run in memory](../.trame/std/docs/tooling.md#ProgramRunsInMemory), [Files kept in memory](../.trame/std/docs/tooling.md#FilesInMemory), [The scenarios' repository](scenarios.md#RepositoryOfTheScenarios)
- In: [Test](scenarios.md#Test)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [Reached from npm](product.md#ReachedFromNpm)
- Applies: [The repository's programs, in memory](scenarios.md#RepositoryRunInMemory)

## npm · SDLC

<a id="OurWayOfMerging"></a>

### Merged once it holds, unless people decided

`OurWayOfMerging` · `src/sdlc.ts:83` · status: **held**

GitHub merges a pull request once its checks hold, unless it changes what people decided (a lock of the repository's projects): a person merges it then. std's way of merging, chosen where the project's commands run and its workflows are written (std 0.44.0, ci 0.13.0).

In [Local](taken.md#Local):

| Port | Answered by | Which is |
|---|---|---|
| [How a pull request is merged](../.trame/std/docs/repository.md#Merging) | [Merged once it holds, unless people decided](../.trame/std/docs/repository.md#MergedUnlessDecided) | a function |

Context: 

- Decided by: trame
- Chooses: [Merged once it holds, unless people decided](../.trame/std/docs/repository.md#MergedUnlessDecided)
- In: [Local](taken.md#Local)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Applies: [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided)

## npm · What it takes

<a id="CommandsTaken"></a>

### What the libraries offer, taken: CommandsOnAMachine

`CommandsTaken` · `src/taken.ts:43` · status: **held**

Taken whole in Local, written by trame init.

In [Local](taken.md#Local):

Takes [The commands on a machine](../.trame/commands/docs/compositions.md#CommandsOnAMachine), and what it chooses:

| Port | Answered by | Which is |
|---|---|---|
| the command build | [Build](../.trame/commands/docs/commands.md#Build) | a command of a library |
| the command coverage | [Coverage](../.trame/commands/docs/commands.md#Coverage) | a command of a library |
| the command dev | [Dev](../.trame/commands/docs/commands.md#Dev) | a command of a library |
| the command export | [Export](../.trame/commands/docs/commands.md#Export) | a command of a library |
| the command payload | [Payload](../.trame/commands/docs/commands.md#Payload) | a command of a library |
| the command plan | [Plan](../.trame/commands/docs/commands.md#Plan) | a command of a library |
| the command snapshot | [Snapshot](../.trame/commands/docs/commands.md#Snapshot) | a command of a library |
| the command view | [View](../.trame/commands/docs/commands.md#View) | a command of a library |
| [The language of the documents](../.trame/documents/docs/language.md#DocumentLanguage) | [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage) | a function |
| [Packing the graph](../.trame/documents/docs/page.md#GraphPacking) | [gzip, in base64](../.trame/documents/docs/page.md#GzipInBase64) | an implementation |
| [The page's style sheets](../.trame/documents/docs/page.md#PageSheets) | [Style sheets beside the library](../.trame/documents/docs/page.md#SheetsBesideTheLibrary) | an implementation |
| [Formats of an answer](../.trame/std/docs/tooling.md#AnswerFormats) | [Documents at a terminal](../.trame/documents/docs/rendering.md#AnswersAtATerminal) | a function |
| [Formats of an answer](../.trame/std/docs/tooling.md#AnswerFormats) | [Documents in Markdown](../.trame/documents/docs/rendering.md#AnswersInMarkdown) | a function |
| [Syntax of the page](../.trame/documents/docs/rendering.md#PageSyntax) | [HTML writer](../.trame/documents/docs/rendering.md#HtmlSyntax) | a function |
| [Syntax of the documents written as files](../.trame/documents/docs/rendering.md#FileSyntax) | [Markdown writer](../.trame/documents/docs/rendering.md#MarkdownSyntax) | a function |
| [Figures of the documents written as files](../.trame/documents/docs/rendering.md#FileFigures) | [Mermaid diagrams](../.trame/documents/docs/rendering.md#MermaidDiagrams) | a function |
| [Syntax of the terminal](../.trame/documents/docs/rendering.md#TerminalSyntax) | [Plain text writer](../.trame/documents/docs/rendering.md#PlainTextSyntax) | a function |
| [Figures of the page](../.trame/documents/docs/rendering.md#PageFigures) | [Figures in SVG](../.trame/documents/docs/rendering.md#SvgFigures) | a function |
| [Figures of the terminal](../.trame/documents/docs/rendering.md#TerminalFigures) | [Figures as text](../.trame/documents/docs/rendering.md#TextFigures) | a function |
| [The project at hand](../.trame/std/docs/engine.md#TheProject) | [The project the engine prepared](../.trame/std/docs/engine.md#ProjectInTheEngine) | an implementation |
| [Reading a language](../.trame/std/docs/engine.md#LanguageReading) | [Read by the engine](../.trame/std/docs/engine.md#ReadByTheEngine) | an implementation |
| [The clock](../.trame/std/docs/running.md#TheClock) | [The machine's clock](../.trame/std/docs/running.md#MachineClock) | an implementation |
| [Timers](../.trame/std/docs/running.md#Waiting) | [The machine's timers](../.trame/std/docs/running.md#MachineTimers) | an implementation |
| [Serving HTTP](../.trame/std/docs/running.md#HttpServing) | [A server of Node.js](../.trame/std/docs/running.md#NodeHttpServing) | an implementation |
| [Printing as it goes](../.trame/std/docs/running.md#LinesPrinted) | [The standard output](../.trame/std/docs/running.md#StandardOutput) | an implementation |
| [Formats of an answer](../.trame/std/docs/tooling.md#AnswerFormats) | [Documents in JSON](../.trame/std/docs/tooling.md#AnswersInJson) | a function |
| [Commands of a program](../.trame/std/docs/tooling.md#ProgramCommands) | [Commands run in the engine](../.trame/std/docs/tooling.md#CommandsInTheEngine) | an implementation |
| [Project files](../.trame/std/docs/tooling.md#Files) | [The machine's files](../.trame/std/docs/tooling.md#MachineFiles) | an implementation |

Context: Every project runs the same commands on its own graph: the engine's own reached its modules, out of reach of any project's choice.

- Decided by: trame
- Chooses: [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage), [Markdown writer](../.trame/documents/docs/rendering.md#MarkdownSyntax), [Mermaid diagrams](../.trame/documents/docs/rendering.md#MermaidDiagrams), [Plain text writer](../.trame/documents/docs/rendering.md#PlainTextSyntax), [Figures as text](../.trame/documents/docs/rendering.md#TextFigures), [HTML writer](../.trame/documents/docs/rendering.md#HtmlSyntax), [Figures in SVG](../.trame/documents/docs/rendering.md#SvgFigures), [Documents at a terminal](../.trame/documents/docs/rendering.md#AnswersAtATerminal), [Documents in Markdown](../.trame/documents/docs/rendering.md#AnswersInMarkdown), [Documents in JSON](../.trame/std/docs/tooling.md#AnswersInJson), [Style sheets beside the library](../.trame/documents/docs/page.md#SheetsBesideTheLibrary), [gzip, in base64](../.trame/documents/docs/page.md#GzipInBase64), [Plan](../.trame/commands/docs/commands.md#Plan), [Build](../.trame/commands/docs/commands.md#Build), [Snapshot](../.trame/commands/docs/commands.md#Snapshot), [View](../.trame/commands/docs/commands.md#View), [Payload](../.trame/commands/docs/commands.md#Payload), [Export](../.trame/commands/docs/commands.md#Export), [Dev](../.trame/commands/docs/commands.md#Dev), [Coverage](../.trame/commands/docs/commands.md#Coverage), [Commands run in the engine](../.trame/std/docs/tooling.md#CommandsInTheEngine), [The project the engine prepared](../.trame/std/docs/engine.md#ProjectInTheEngine), [The machine's files](../.trame/std/docs/tooling.md#MachineFiles), [The machine's clock](../.trame/std/docs/running.md#MachineClock), [The machine's timers](../.trame/std/docs/running.md#MachineTimers), [A server of Node.js](../.trame/std/docs/running.md#NodeHttpServing), [The standard output](../.trame/std/docs/running.md#StandardOutput), [Read by the engine](../.trame/std/docs/engine.md#ReadByTheEngine)
- Takes: [The commands on a machine](../.trame/commands/docs/compositions.md#CommandsOnAMachine)
- In: [Local](taken.md#Local)
- Applies: [Taken from the libraries](taken.md#TakenFromTheLibraries)

<a id="PageTaken"></a>

### What the libraries offer, taken: ThePageInABrowser

`PageTaken` · `src/taken.ts:49` · status: **held**

Taken whole in Browser, written by trame init.

In [Browser](taken.md#Browser):

Takes [The page in a browser](../.trame/documents/docs/compositions.md#ThePageInABrowser), and what it chooses:

| Port | Answered by | Which is |
|---|---|---|
| [Amendments from the page](../.trame/documents/docs/browser.md#PageAmendments) | [Amendments sent to trame dev](../.trame/documents/docs/browser.md#BrowserAmendments) | an implementation |
| [Decompression](../.trame/documents/docs/browser.md#Decompression) | [The browser's gzip](../.trame/documents/docs/browser.md#BrowserDecompression) | an implementation |
| [Evidence from the page](../.trame/documents/docs/browser.md#PageEvidence) | [Evidence sent to trame dev](../.trame/documents/docs/browser.md#BrowserEvidence) | an implementation |
| [Feed of the graph](../.trame/documents/docs/browser.md#GraphFeed) | [The globals of the page, and trame dev](../.trame/documents/docs/browser.md#BrowserFeed) | an implementation |
| [Memory of the page](../.trame/documents/docs/browser.md#PageMemory) | [Local storage](../.trame/documents/docs/browser.md#BrowserMemory) | an implementation |
| [Window of the page](../.trame/documents/docs/browser.md#PageWindow) | [The browser's window](../.trame/documents/docs/browser.md#BrowserWindow) | an implementation |
| [The language of the documents](../.trame/documents/docs/language.md#DocumentLanguage) | [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage) | a function |
| [Loading of a page](../.trame/std/docs/platform.md#PageLoading) | [The browser loads the page](../.trame/std/docs/platform.md#BrowserLoading) | an implementation |

Context: A project assembles the library's page for its own environment of a browser: what the program asks of the browser is what every browser has.

- Decided by: trame
- Chooses: [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage), [The browser loads the page](../.trame/std/docs/platform.md#BrowserLoading), [The browser's window](../.trame/documents/docs/browser.md#BrowserWindow), [Local storage](../.trame/documents/docs/browser.md#BrowserMemory), [The globals of the page, and trame dev](../.trame/documents/docs/browser.md#BrowserFeed), [Amendments sent to trame dev](../.trame/documents/docs/browser.md#BrowserAmendments), [Evidence sent to trame dev](../.trame/documents/docs/browser.md#BrowserEvidence), [The browser's gzip](../.trame/documents/docs/browser.md#BrowserDecompression)
- Takes: [The page in a browser](../.trame/documents/docs/compositions.md#ThePageInABrowser)
- In: [Browser](taken.md#Browser)
- Applies: [Taken from the libraries](taken.md#TakenFromTheLibraries)

<a id="PublishedTaken"></a>

### What libs/npm offers, taken: PublishedFromAMachine

`PublishedTaken` · `src/taken.ts:55` · status: **unknown**

Taken whole where the commands run: trame npm-publish publishes the newest version the project froze.

In [Local](taken.md#Local):

Takes [Published on npm, from a machine](publication.md#PublishedFromAMachine), and what it chooses:

| Port | Answered by | Which is |
|---|---|---|
| the command npm-publish | [Published on npm](publication.md#PublishOnNpm) | a command of a library |
| [The versions a project froze](publication.md#FrozenVersions) | [A library's releases](publication.md#ReleasesOfALibrary) | a function |
| [The names on npm](registry.md#NpmNames) | [Trame's names](registry.md#NamesOfTrame) | a function |
| [npm's command line](registry.md#NpmCli) | [npm on the machine](registry.md#NpmOnTheMachine) | an implementation |
| [The sources of each origin](../.trame/std/docs/tooling.md#OriginSources) | [Packages from npm](registry.md#NpmRegistry) | an implementation |

Context: Each project publishes its own versions: the command reads the project at hand, and asks npm through the source of its origin, npm itself on a machine.

- Decided by: trame
- Chooses: [Published on npm](publication.md#PublishOnNpm), [Packages from npm](registry.md#NpmRegistry), [npm on the machine](registry.md#NpmOnTheMachine), [Trame's names](registry.md#NamesOfTrame), [A library's releases](publication.md#ReleasesOfALibrary)
- Takes: [Published on npm, from a machine](publication.md#PublishedFromAMachine)
- In: [Local](taken.md#Local)
- Applies: [Taken from the libraries](taken.md#TakenFromTheLibraries)

<a id="LanguageJudgment"></a>

### Judged as the language says

`LanguageJudgment` · `src/taken.ts:74` · status: **held**

Where the library's build evaluates, it raises nothing: each problem as the language judges it.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Hardening](../.trame/judgment/docs/hardening.md#Hardening) | [As the language says](../.trame/judgment/docs/hardening.md#AsTheLanguageSays) | a function |

Context: The library raises nothing the language does not: its warnings are points to watch, as in any project that says nothing.

- Decided by: trame
- Chooses: [As the language says](../.trame/judgment/docs/hardening.md#AsTheLanguageSays)
- In: [Test](scenarios.md#Test)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [Reached from npm](product.md#ReachedFromNpm)
- Applies: [The library judges its own build](taken.md#JudgedWhereItIsMade)
