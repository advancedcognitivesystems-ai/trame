# Technical choices

*What answers each port in each environment on 17 December 2026: a technical choice says what it chooses, where, the patterns it follows, why, and what it rejected. The code that uses a port never names what answers it.*

> **16 technical choices for 36 ports, in 4 environments**

| Port | Test | Served | Local | Browser |
|---|---|---|---|---|
| [Window of the page](../.trame/documents/docs/browser.md#PageWindow) | — | — | — | [The browser's window](../.trame/documents/docs/browser.md#BrowserWindow) |
| [Memory of the page](../.trame/documents/docs/browser.md#PageMemory) | — | — | — | [Local storage](../.trame/documents/docs/browser.md#BrowserMemory) |
| [Feed of the graph](../.trame/documents/docs/browser.md#GraphFeed) | — | — | — | [The globals of the page, and trame dev](../.trame/documents/docs/browser.md#BrowserFeed) |
| [Amendments from the page](../.trame/documents/docs/browser.md#PageAmendments) | — | — | — | [Amendments sent to trame dev](../.trame/documents/docs/browser.md#BrowserAmendments) |
| [Evidence from the page](../.trame/documents/docs/browser.md#PageEvidence) | — | — | — | [Evidence sent to trame dev](../.trame/documents/docs/browser.md#BrowserEvidence) |
| [Decompression](../.trame/documents/docs/browser.md#Decompression) | — | — | — | [The browser's gzip](../.trame/documents/docs/browser.md#BrowserDecompression) |
| [The language of the documents](../.trame/documents/docs/language.md#DocumentLanguage) | [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage) | [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage) | [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage) | [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage) |
| [Packing the graph](../.trame/documents/docs/page.md#GraphPacking) | [gzip, in base64](../.trame/documents/docs/page.md#GzipInBase64) | [gzip, in base64](../.trame/documents/docs/page.md#GzipInBase64) | [gzip, in base64](../.trame/documents/docs/page.md#GzipInBase64) | — |
| [The page's style sheets](../.trame/documents/docs/page.md#PageSheets) | [Style sheets beside the library](../.trame/documents/docs/page.md#SheetsBesideTheLibrary) | [Style sheets beside the library](../.trame/documents/docs/page.md#SheetsBesideTheLibrary) | [Style sheets beside the library](../.trame/documents/docs/page.md#SheetsBesideTheLibrary) | — |
| [Syntax of the documents written as files](../.trame/documents/docs/rendering.md#FileSyntax) | [Markdown writer](../.trame/documents/docs/rendering.md#MarkdownSyntax) | [Markdown writer](../.trame/documents/docs/rendering.md#MarkdownSyntax) | [Markdown writer](../.trame/documents/docs/rendering.md#MarkdownSyntax) | — |
| [Syntax of the terminal](../.trame/documents/docs/rendering.md#TerminalSyntax) | [Plain text writer](../.trame/documents/docs/rendering.md#PlainTextSyntax) | [Plain text writer](../.trame/documents/docs/rendering.md#PlainTextSyntax) | [Plain text writer](../.trame/documents/docs/rendering.md#PlainTextSyntax) | — |
| [Figures of the documents written as files](../.trame/documents/docs/rendering.md#FileFigures) | [Mermaid diagrams](../.trame/documents/docs/rendering.md#MermaidDiagrams) | [Mermaid diagrams](../.trame/documents/docs/rendering.md#MermaidDiagrams) | [Mermaid diagrams](../.trame/documents/docs/rendering.md#MermaidDiagrams) | — |
| [Figures of the terminal](../.trame/documents/docs/rendering.md#TerminalFigures) | [Figures as text](../.trame/documents/docs/rendering.md#TextFigures) | [Figures as text](../.trame/documents/docs/rendering.md#TextFigures) | [Figures as text](../.trame/documents/docs/rendering.md#TextFigures) | — |
| [Syntax of the page](../.trame/documents/docs/rendering.md#PageSyntax) | [HTML writer](../.trame/documents/docs/rendering.md#HtmlSyntax) | [HTML writer](../.trame/documents/docs/rendering.md#HtmlSyntax) | [HTML writer](../.trame/documents/docs/rendering.md#HtmlSyntax) | — |
| [Figures of the page](../.trame/documents/docs/rendering.md#PageFigures) | [Figures in SVG](../.trame/documents/docs/rendering.md#SvgFigures) | [Figures in SVG](../.trame/documents/docs/rendering.md#SvgFigures) | [Figures in SVG](../.trame/documents/docs/rendering.md#SvgFigures) | — |
| [The versions a project froze](../.trame/npm/docs/publication.md#FrozenVersions) | — | — | [A library's releases](../.trame/npm/docs/publication.md#ReleasesOfALibrary) | — |
| [The names on npm](../.trame/npm/docs/registry.md#NpmNames) | — | — | [Trame's names](../.trame/npm/docs/registry.md#NamesOfTrame) | — |
| [npm's command line](../.trame/npm/docs/registry.md#NpmCli) | — | — | [npm on the machine](../.trame/npm/docs/registry.md#NpmOnTheMachine) | — |
| [The project at hand](../.trame/std/docs/engine.md#TheProject) | [A project compiled by the engine that plays the scenario](../.trame/std/docs/engine.md#ProjectCompiledHere) | [The small project, served](scenarios.md#TheSmallProjectServed) | [The project the engine prepared](../.trame/std/docs/engine.md#ProjectInTheEngine) | — |
| [The project of a scenario](../.trame/std/docs/engine.md#ProjectOfTheScenario) | [Which project the scenarios compile](scenarios.md#TheSmallProject) | [Which project the scenarios compile](scenarios.md#TheSmallProject) | — | — |
| [Reading a language](../.trame/std/docs/engine.md#LanguageReading) | [Read by the engine](../.trame/std/docs/engine.md#ReadByTheEngine) | [Read by the engine](../.trame/std/docs/engine.md#ReadByTheEngine) | [Read by the engine](../.trame/std/docs/engine.md#ReadByTheEngine) | — |
| [Loading of a page](../.trame/std/docs/platform.md#PageLoading) | — | — | — | [The browser loads the page](../.trame/std/docs/platform.md#BrowserLoading) |
| [How a pull request is merged](../.trame/std/docs/repository.md#Merging) | — | — | [Merged once it holds, unless people decided](../.trame/std/docs/repository.md#MergedUnlessDecided) | — |
| [Where a project is on GitHub](../.trame/std/docs/repository.md#PlaceOnGitHubSettings) | — | [Where the small project is on GitHub](scenarios.md#SmallProjectOnGitHub) | — | — |
| [The clock](../.trame/std/docs/running.md#TheClock) | [A clock stopped](../.trame/std/docs/running.md#ClockStopped) | [A clock stopped](../.trame/std/docs/running.md#ClockStopped) | [The machine's clock](../.trame/std/docs/running.md#MachineClock) | — |
| [Timers](../.trame/std/docs/running.md#Waiting) | [The machine's timers](../.trame/std/docs/running.md#MachineTimers) | [The machine's timers](../.trame/std/docs/running.md#MachineTimers) | [The machine's timers](../.trame/std/docs/running.md#MachineTimers) | — |
| [Serving HTTP](../.trame/std/docs/running.md#HttpServing) | [A server in memory](../.trame/std/docs/running.md#ServerInMemory) | [A server in memory](../.trame/std/docs/running.md#ServerInMemory) | [A server of Node.js](../.trame/std/docs/running.md#NodeHttpServing) | — |
| [Printing as it goes](../.trame/std/docs/running.md#LinesPrinted) | [Lines kept](../.trame/std/docs/running.md#LinesInMemory) | [Lines kept](../.trame/std/docs/running.md#LinesInMemory) | [The standard output](../.trame/std/docs/running.md#StandardOutput) | — |
| [The server asked](../.trame/std/docs/running.md#ServerKept) | [A server in memory](../.trame/std/docs/running.md#ServerInMemory) | [A server in memory](../.trame/std/docs/running.md#ServerInMemory) | — | — |
| [The lines printed](../.trame/std/docs/running.md#LinesKept) | [Lines kept](../.trame/std/docs/running.md#LinesInMemory) | [Lines kept](../.trame/std/docs/running.md#LinesInMemory) | — | — |
| [Commands of a program](../.trame/std/docs/tooling.md#ProgramCommands) | — | — | [Commands run in the engine](../.trame/std/docs/tooling.md#CommandsInTheEngine) | — |
| [Formats of an answer](../.trame/std/docs/tooling.md#AnswerFormats) | — | — | [Documents at a terminal](../.trame/documents/docs/rendering.md#AnswersAtATerminal), [Documents in Markdown](../.trame/documents/docs/rendering.md#AnswersInMarkdown), [Documents in JSON](../.trame/std/docs/tooling.md#AnswersInJson) | — |
| [Where the earlier versions are read](../.trame/std/docs/tooling.md#EarlierVersions) | — | [A project's history on GitHub](../.trame/std/docs/repository.md#HistoryOnGitHub) | — | — |
| [Project files](../.trame/std/docs/tooling.md#Files) | [Files kept in memory](../.trame/std/docs/tooling.md#FilesInMemory) | [Files kept in memory](../.trame/std/docs/tooling.md#FilesInMemory) | [The machine's files](../.trame/std/docs/tooling.md#MachineFiles) | — |
| [Files written](../.trame/std/docs/tooling.md#FilesKept) | [Files kept in memory](../.trame/std/docs/tooling.md#FilesInMemory) | [Files kept in memory](../.trame/std/docs/tooling.md#FilesInMemory) | — | — |
| [The sources of each origin](../.trame/std/docs/tooling.md#OriginSources) | — | — | [Packages from npm](../.trame/npm/docs/registry.md#NpmRegistry) | — |

| Pattern | Status | Followed by |
|---|---|---|
| [Strategy](../.trame/std/docs/patterns.md#Strategy) | **held** | [Played on a small project](scenarios.md#PlayedOnASmallProject), [Files in Markdown, the terminal in text](scenarios.md#DocumentsAsFiles), [Figures in Mermaid and in text](scenarios.md#FiguresOfTheDocuments), [In the language libs/documents decided](scenarios.md#DocumentsLanguage), [The page, as a project makes it](scenarios.md#PageAsAProjectMakesIt), [Where the small project is, on GitHub](scenarios.md#TheSmallProjectPlaced), [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging), [In the language decided](../.trame/documents/docs/compositions.md#DocumentsInTheirLanguage), [Documents in their syntaxes](../.trame/documents/docs/compositions.md#DocumentsInTheirSyntaxes), [The scenarios' language](../.trame/documents/docs/scenarios.md#InTheScenariosLanguage), [Files in Markdown](../.trame/documents/docs/scenarios.md#FilesInMarkdown), [Figures in Mermaid](../.trame/documents/docs/scenarios.md#FiguresInMermaid), [The terminal in text](../.trame/documents/docs/scenarios.md#TerminalInText), [Figures at a terminal, as text](../.trame/documents/docs/scenarios.md#TerminalFiguresAsText), [The page in HTML](../.trame/documents/docs/scenarios.md#PageInHtml), [The page's figures in SVG](../.trame/documents/docs/scenarios.md#PageFiguresDrawn), [Judged as the language says](../.trame/judgment/docs/scenarios.md#LanguageJudgment), [Judged strictly](../.trame/judgment/docs/scenarios.md#StrictJudgment), [npm, in memory](../.trame/npm/docs/scenarios.md#NpmOfTheScenarios), [Played on the small project](../.trame/npm/docs/scenarios.md#PlayedOnTheReleasedProject), [The repository's projects, run in memory](../.trame/npm/docs/scenarios.md#RepositoryInMemory), [In memory](../.trame/std/docs/scenarios.md#InMemory), [The scenarios' settings](../.trame/std/docs/scenarios.md#ScenarioSettings), [Each way of merging where it is played](../.trame/std/docs/scenarios.md#ByAPersonPlayed), [Merged when it holds, where it is played](../.trame/std/docs/scenarios.md#WhenItHoldsPlayed) |
| [Adapter](../.trame/std/docs/patterns.md#Adapter) | **held** | [Compiled by the engine that plays them](scenarios.md#CompiledByTheEngine), [The page's files and its reading, as on a machine](scenarios.md#PageFilesAsOnAMachine), [Waiting as a person would](scenarios.md#WaitingOnTheMachine), [The small project, served](scenarios.md#ServedFromTheSmallProject), [The page made on a machine](../.trame/documents/docs/compositions.md#ThePageOnAMachine), [The page in a browser](../.trame/documents/docs/compositions.md#ThePageInABrowser), [Read by the engine](../.trame/documents/docs/scenarios.md#LanguagesRead), [Style sheets read beside the library](../.trame/documents/docs/scenarios.md#SheetsRead), [The command, on a real graph](../.trame/npm/docs/scenarios.md#CompiledByTheEngine), [Waiting on the machine](../.trame/std/docs/scenarios.md#WaitingAsAPersonWould), [Read by the engine that builds](../.trame/std/docs/scenarios.md#ReadInTheEngine) |
| [Bridge](../.trame/std/docs/patterns.md#Bridge) | **held** | [Files in Markdown, the terminal in text](scenarios.md#DocumentsAsFiles), [Files in Markdown](../.trame/documents/docs/scenarios.md#FilesInMarkdown), [The terminal in text](../.trame/documents/docs/scenarios.md#TerminalInText), [The page in HTML](../.trame/documents/docs/scenarios.md#PageInHtml) |
| [Command](../.trame/std/docs/patterns.md#Command) | **held** | [The commands on a machine](compositions.md#CommandsOnAMachine), [Published on npm, from a machine](../.trame/npm/docs/publication.md#PublishedFromAMachine) |
| [Plugin](../.trame/std/docs/patterns.md#Plugin) | **held** | [The small project's history, on GitHub](scenarios.md#HistoryOfTheSmallProject), [Answers in every format](../.trame/documents/docs/compositions.md#AnswersInEveryFormat), [The formats of the answers](../.trame/documents/docs/scenarios.md#FormatsOfTheAnswers), [npm's source, the one origin of the scenarios](../.trame/npm/docs/scenarios.md#NpmSourceOfTheScenarios), [The formats of the scenarios](../.trame/std/docs/scenarios.md#FormatsOfTheScenarios), [The scenarios' history, on GitHub](../.trame/std/docs/scenarios.md#HistoryOfTheScenarios) |

## Commands · Compositions

<a id="CommandsOnAMachine"></a>

### The commands on a machine

`CommandsOnAMachine` · `src/compositions.ts:24`

The commands every project runs (plan, build, snapshot, view, payload, export, dev, coverage), in the engine's process, on the project the engine prepared: the machine's files, its clock and its timers, a server of Node.js, the standard output, what the page writes read back by the engine; the documents in their syntaxes and in every format of an answer, the page made on the machine (libs/documents' compositions, taken).

A composition offered: it names no environment, and holds where a choice takes it.

Takes [Answers in every format](../.trame/documents/docs/compositions.md#AnswersInEveryFormat), [Documents in their syntaxes](../.trame/documents/docs/compositions.md#DocumentsInTheirSyntaxes), [The page made on a machine](../.trame/documents/docs/compositions.md#ThePageOnAMachine), and what it chooses:

| Port | Answered by | Which is |
|---|---|---|
| the command build | [Build](commands.md#Build) | a command of a library |
| the command coverage | [Coverage](commands.md#Coverage) | a command of a library |
| the command dev | [Dev](commands.md#Dev) | a command of a library |
| the command export | [Export](commands.md#Export) | a command of a library |
| the command payload | [Payload](commands.md#Payload) | a command of a library |
| the command plan | [Plan](commands.md#Plan) | a command of a library |
| the command snapshot | [Snapshot](commands.md#Snapshot) | a command of a library |
| the command view | [View](commands.md#View) | a command of a library |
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

Consequences: The commands run in the engine's process, which imports their program once; the dispatch asks for no environment when a project takes them in one. trame dev prints as it goes on the standard output and reads the machine's clock.

| Rejected | Why |
|---|---|
| The engine's own commands, kept | they would stay out of reach of every project's choice, and the engine the only one to reach its modules |

- Decided by: trame
- Chooses: [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage), [Markdown writer](../.trame/documents/docs/rendering.md#MarkdownSyntax), [Mermaid diagrams](../.trame/documents/docs/rendering.md#MermaidDiagrams), [Plain text writer](../.trame/documents/docs/rendering.md#PlainTextSyntax), [Figures as text](../.trame/documents/docs/rendering.md#TextFigures), [HTML writer](../.trame/documents/docs/rendering.md#HtmlSyntax), [Figures in SVG](../.trame/documents/docs/rendering.md#SvgFigures), [Documents at a terminal](../.trame/documents/docs/rendering.md#AnswersAtATerminal), [Documents in Markdown](../.trame/documents/docs/rendering.md#AnswersInMarkdown), [Documents in JSON](../.trame/std/docs/tooling.md#AnswersInJson), [Style sheets beside the library](../.trame/documents/docs/page.md#SheetsBesideTheLibrary), [gzip, in base64](../.trame/documents/docs/page.md#GzipInBase64), [Plan](commands.md#Plan), [Build](commands.md#Build), [Snapshot](commands.md#Snapshot), [View](commands.md#View), [Payload](commands.md#Payload), [Export](commands.md#Export), [Dev](commands.md#Dev), [Coverage](commands.md#Coverage), [Commands run in the engine](../.trame/std/docs/tooling.md#CommandsInTheEngine), [The project the engine prepared](../.trame/std/docs/engine.md#ProjectInTheEngine), [The machine's files](../.trame/std/docs/tooling.md#MachineFiles), [The machine's clock](../.trame/std/docs/running.md#MachineClock), [The machine's timers](../.trame/std/docs/running.md#MachineTimers), [A server of Node.js](../.trame/std/docs/running.md#NodeHttpServing), [The standard output](../.trame/std/docs/running.md#StandardOutput), [Read by the engine](../.trame/std/docs/engine.md#ReadByTheEngine)
- Takes: [Documents in their syntaxes](../.trame/documents/docs/compositions.md#DocumentsInTheirSyntaxes), [Answers in every format](../.trame/documents/docs/compositions.md#AnswersInEveryFormat), [The page made on a machine](../.trame/documents/docs/compositions.md#ThePageOnAMachine)
- Follows: [Command](../.trame/std/docs/patterns.md#Command)
- Serves: [Commands every project runs, written once](product.md#WrittenOnce)
- Applies: [The commands, taken whole](compositions.md#CommandsTakenWhole)
- Taken by: [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken)

## Commands · Scenarios

<a id="CompiledByTheEngine"></a>

### Compiled by the engine that plays them

`CompiledByTheEngine` · `src/scenarios.ts:77` · status: **held**

In the library's scenarios, the project at hand is compiled by the engine that plays them, as on a machine it is compiled by the engine that runs the command.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [The project at hand](../.trame/std/docs/engine.md#TheProject) | [A project compiled by the engine that plays the scenario](../.trame/std/docs/engine.md#ProjectCompiledHere) | an implementation |

Context: A command computes from a graph the engine compiled: a graph a scenario wrote by hand would check the command against what its author thought the engine gives.

| Rejected | Why |
|---|---|
| A graph written by the scenario | it proves nothing of what the engine gives, which is what the command reads on a machine |

- Decided by: trame
- Chooses: [A project compiled by the engine that plays the scenario](../.trame/std/docs/engine.md#ProjectCompiledHere)
- In: [Test](scenarios.md#Test)
- Follows: [Adapter](../.trame/std/docs/patterns.md#Adapter)
- Serves: [Commands every project runs, written once](product.md#WrittenOnce)
- Applies: [A command is played on a real graph](scenarios.md#PlayedOnARealGraph)

<a id="PlayedOnASmallProject"></a>

### Played on a small project

`PlayedOnASmallProject` · `src/scenarios.ts:91` · status: **held**

In the library's scenarios, the project at hand is the small project, and the project's files are kept in memory.

In [Served](scenarios.md#Served), [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [The project of a scenario](../.trame/std/docs/engine.md#ProjectOfTheScenario) | [Which project the scenarios compile](scenarios.md#TheSmallProject) | a function |
| [Project files](../.trame/std/docs/tooling.md#Files), [Files written](../.trame/std/docs/tooling.md#FilesKept) | [Files kept in memory](../.trame/std/docs/tooling.md#FilesInMemory) | a function |

Context: The library's own project is the one being compiled when its scenarios play: they compile another, small and of the library's own, whose files are read again when they change.

- Decided by: trame
- Chooses: [Which project the scenarios compile](scenarios.md#TheSmallProject), [Files kept in memory](../.trame/std/docs/tooling.md#FilesInMemory)
- In: [Test](scenarios.md#Test), [Served](scenarios.md#Served)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [Commands every project runs, written once](product.md#WrittenOnce)
- Applies: [A command is played on a real graph](scenarios.md#PlayedOnARealGraph)

<a id="DocumentsAsFiles"></a>

### Files in Markdown, the terminal in text

`DocumentsAsFiles` · `src/scenarios.ts:230` · status: **held**

In the library's scenarios, the documents a command writes as files are in Markdown with Mermaid figures, and what it prints is plain text with figures as text, as libs/documents plays them.

In [Served](scenarios.md#Served), [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Syntax of the documents written as files](../.trame/documents/docs/rendering.md#FileSyntax) | [Markdown writer](../.trame/documents/docs/rendering.md#MarkdownSyntax) | a function |
| [Syntax of the terminal](../.trame/documents/docs/rendering.md#TerminalSyntax) | [Plain text writer](../.trame/documents/docs/rendering.md#PlainTextSyntax) | a function |

Context: A command writes its documents with the renderers of libs/documents, in the syntaxes a project chooses.

- Decided by: trame
- Chooses: [Markdown writer](../.trame/documents/docs/rendering.md#MarkdownSyntax), [Plain text writer](../.trame/documents/docs/rendering.md#PlainTextSyntax)
- In: [Test](scenarios.md#Test), [Served](scenarios.md#Served)
- Follows: [Bridge](../.trame/std/docs/patterns.md#Bridge), [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [Commands every project runs, written once](product.md#WrittenOnce)
- Applies: [A command writes documents as a project does](scenarios.md#WrittenAsAProjectDoes)

<a id="FiguresOfTheDocuments"></a>

### Figures in Mermaid and in text

`FiguresOfTheDocuments` · `src/scenarios.ts:243` · status: **held**

In the library's scenarios, the figures of the files are Mermaid diagrams, those of the terminal lines of text.

In [Served](scenarios.md#Served), [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Figures of the documents written as files](../.trame/documents/docs/rendering.md#FileFigures) | [Mermaid diagrams](../.trame/documents/docs/rendering.md#MermaidDiagrams) | a function |
| [Figures of the terminal](../.trame/documents/docs/rendering.md#TerminalFigures) | [Figures as text](../.trame/documents/docs/rendering.md#TextFigures) | a function |

Context: Each syntax reaches its figures through a port of its own, chosen apart.

- Decided by: trame
- Chooses: [Mermaid diagrams](../.trame/documents/docs/rendering.md#MermaidDiagrams), [Figures as text](../.trame/documents/docs/rendering.md#TextFigures)
- In: [Test](scenarios.md#Test), [Served](scenarios.md#Served)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [Commands every project runs, written once](product.md#WrittenOnce)
- Applies: [A command writes documents as a project does](scenarios.md#WrittenAsAProjectDoes)

<a id="DocumentsLanguage"></a>

### In the language libs/documents decided

`DocumentsLanguage` · `src/scenarios.ts:256` · status: **held**

In the library's scenarios, the documents are written in the language libs/documents decides, as in every project.

In [Served](scenarios.md#Served), [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [The language of the documents](../.trame/documents/docs/language.md#DocumentLanguage) | [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage) | a function |

Context: The documents speak the views' language, which libs/documents decides (since its 0.6.0): the scenarios write in it as every project does.

- Decided by: trame
- Chooses: [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage)
- In: [Test](scenarios.md#Test), [Served](scenarios.md#Served)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [Commands every project runs, written once](product.md#WrittenOnce)
- Applies: [A command writes documents as a project does](scenarios.md#WrittenAsAProjectDoes)

<a id="PageAsAProjectMakesIt"></a>

### The page, as a project makes it

`PageAsAProjectMakesIt` · `src/scenarios.ts:274` · status: **held**

In the library's scenarios, a document in the page is written in HTML with its figures in SVG; the page's style sheets are read beside libs/documents, the graph it carries packed with gzip, what it writes read back by the engine that plays the scenarios; the server, the clock and the lines a command prints as it goes are kept in memory, a wait is the machine's.

In [Served](scenarios.md#Served), [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Syntax of the page](../.trame/documents/docs/rendering.md#PageSyntax) | [HTML writer](../.trame/documents/docs/rendering.md#HtmlSyntax) | a function |
| [Figures of the page](../.trame/documents/docs/rendering.md#PageFigures) | [Figures in SVG](../.trame/documents/docs/rendering.md#SvgFigures) | a function |
| [The clock](../.trame/std/docs/running.md#TheClock) | [A clock stopped](../.trame/std/docs/running.md#ClockStopped) | a function |
| [The lines printed](../.trame/std/docs/running.md#LinesKept), [Printing as it goes](../.trame/std/docs/running.md#LinesPrinted) | [Lines kept](../.trame/std/docs/running.md#LinesInMemory) | a function |
| [Serving HTTP](../.trame/std/docs/running.md#HttpServing), [The server asked](../.trame/std/docs/running.md#ServerKept) | [A server in memory](../.trame/std/docs/running.md#ServerInMemory) | a function |

Context: The page's commands write with libs/documents' page, and run with what std offers a command that keeps running.

- Decided by: trame
- Chooses: [HTML writer](../.trame/documents/docs/rendering.md#HtmlSyntax), [Figures in SVG](../.trame/documents/docs/rendering.md#SvgFigures), [A server in memory](../.trame/std/docs/running.md#ServerInMemory), [Lines kept](../.trame/std/docs/running.md#LinesInMemory), [A clock stopped](../.trame/std/docs/running.md#ClockStopped)
- In: [Test](scenarios.md#Test), [Served](scenarios.md#Served)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [Commands every project runs, written once](product.md#WrittenOnce)
- Applies: [A command writes documents as a project does](scenarios.md#WrittenAsAProjectDoes)

<a id="PageFilesAsOnAMachine"></a>

### The page's files and its reading, as on a machine

`PageFilesAsOnAMachine` · `src/scenarios.ts:288` · status: **held**

In the library's scenarios, the page's style sheets are read beside libs/documents, the graph it carries is packed with gzip, and what it writes is read back by the engine that plays the scenarios.

In [Served](scenarios.md#Served), [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Packing the graph](../.trame/documents/docs/page.md#GraphPacking) | [gzip, in base64](../.trame/documents/docs/page.md#GzipInBase64) | an implementation |
| [The page's style sheets](../.trame/documents/docs/page.md#PageSheets) | [Style sheets beside the library](../.trame/documents/docs/page.md#SheetsBesideTheLibrary) | an implementation |
| [Reading a language](../.trame/std/docs/engine.md#LanguageReading) | [Read by the engine](../.trame/std/docs/engine.md#ReadByTheEngine) | an implementation |

Context: The page's commands write with libs/documents' page, and run with what std offers a command that keeps running.

- Decided by: trame
- Chooses: [Style sheets beside the library](../.trame/documents/docs/page.md#SheetsBesideTheLibrary), [gzip, in base64](../.trame/documents/docs/page.md#GzipInBase64), [Read by the engine](../.trame/std/docs/engine.md#ReadByTheEngine)
- In: [Test](scenarios.md#Test), [Served](scenarios.md#Served)
- Follows: [Adapter](../.trame/std/docs/patterns.md#Adapter)
- Serves: [Commands every project runs, written once](product.md#WrittenOnce)
- Applies: [A command writes documents as a project does](scenarios.md#WrittenAsAProjectDoes)

<a id="WaitingOnTheMachine"></a>

### Waiting as a person would

`WaitingOnTheMachine` · `src/scenarios.ts:301` · status: **held**

In the library's scenarios, a wait is the machine's: trame dev waits before it compiles again.

In [Served](scenarios.md#Served), [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Timers](../.trame/std/docs/running.md#Waiting) | [The machine's timers](../.trame/std/docs/running.md#MachineTimers) | an implementation |

Context: A wait kept in memory would call at once what trame dev waits for.

- Decided by: trame
- Chooses: [The machine's timers](../.trame/std/docs/running.md#MachineTimers)
- In: [Test](scenarios.md#Test), [Served](scenarios.md#Served)
- Follows: [Adapter](../.trame/std/docs/patterns.md#Adapter)
- Serves: [Commands every project runs, written once](product.md#WrittenOnce)
- Applies: [A command writes documents as a project does](scenarios.md#WrittenAsAProjectDoes)

<a id="HistoryOfTheSmallProject"></a>

### The small project's history, on GitHub

`HistoryOfTheSmallProject` · `src/scenarios.ts:354` · status: **held**

In the scenarios of the page's commands, the small project's earlier days and versions are read on GitHub, where the sample says it is.

In [Served](scenarios.md#Served):

| Port | Answered by | Which is |
|---|---|---|
| [Where the earlier versions are read](../.trame/std/docs/tooling.md#EarlierVersions) | [A project's history on GitHub](../.trame/std/docs/repository.md#HistoryOnGitHub) | a function |

Context: An exported page links to where its earlier days are read: the scenario sees the link the project's choice gives.

- Decided by: trame
- Chooses: [A project's history on GitHub](../.trame/std/docs/repository.md#HistoryOnGitHub)
- In: [Served](scenarios.md#Served)
- Follows: [Plugin](../.trame/std/docs/patterns.md#Plugin)
- Serves: [Commands every project runs, written once](product.md#WrittenOnce)
- Applies: [A command writes documents as a project does](scenarios.md#WrittenAsAProjectDoes)

<a id="TheSmallProjectPlaced"></a>

### Where the small project is, on GitHub

`TheSmallProjectPlaced` · `src/scenarios.ts:367` · status: **held**

In the scenarios of the page's commands, the place the small project's history is read at is the sample's.

In [Served](scenarios.md#Served):

| Port | Answered by | Which is |
|---|---|---|
| [Where a project is on GitHub](../.trame/std/docs/repository.md#PlaceOnGitHubSettings) | [Where the small project is on GitHub](scenarios.md#SmallProjectOnGitHub) | a function |

Context: 

- Decided by: trame
- Chooses: [Where the small project is on GitHub](scenarios.md#SmallProjectOnGitHub)
- In: [Served](scenarios.md#Served)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [Commands every project runs, written once](product.md#WrittenOnce)
- Applies: [A command writes documents as a project does](scenarios.md#WrittenAsAProjectDoes)

<a id="ServedFromTheSmallProject"></a>

### The small project, served

`ServedFromTheSmallProject` · `src/scenarios.ts:379` · status: **held**

In the scenarios of the page's commands, the project at hand is the small project made for a page.

In [Served](scenarios.md#Served):

| Port | Answered by | Which is |
|---|---|---|
| [The project at hand](../.trame/std/docs/engine.md#TheProject) | [The small project, served](scenarios.md#TheSmallProjectServed) | an implementation |

Context: A bundle is compiled in a fresh process of the engine on a machine: a scenario makes it in its own.

- Decided by: trame
- Chooses: [The small project, served](scenarios.md#TheSmallProjectServed)
- In: [Served](scenarios.md#Served)
- Follows: [Adapter](../.trame/std/docs/patterns.md#Adapter)
- Serves: [Commands every project runs, written once](product.md#WrittenOnce)
- Applies: [A command writes documents as a project does](scenarios.md#WrittenAsAProjectDoes)

## Commands · SDLC

<a id="OurWayOfMerging"></a>

### Merged once it holds, unless people decided

`OurWayOfMerging` · `src/sdlc.ts:111` · status: **held**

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

## Commands · What it takes

<a id="CommandsTaken"></a>

### What the libraries offer, taken: CommandsOnAMachine

`CommandsTaken` · `src/taken.ts:28` · status: **held**

Taken whole in Local, written by trame init.

In [Local](taken.md#Local):

Takes [The commands on a machine](compositions.md#CommandsOnAMachine), and what it chooses:

| Port | Answered by | Which is |
|---|---|---|
| the command build | [Build](commands.md#Build) | a command of a library |
| the command coverage | [Coverage](commands.md#Coverage) | a command of a library |
| the command dev | [Dev](commands.md#Dev) | a command of a library |
| the command export | [Export](commands.md#Export) | a command of a library |
| the command payload | [Payload](commands.md#Payload) | a command of a library |
| the command plan | [Plan](commands.md#Plan) | a command of a library |
| the command snapshot | [Snapshot](commands.md#Snapshot) | a command of a library |
| the command view | [View](commands.md#View) | a command of a library |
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
- Chooses: [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage), [Markdown writer](../.trame/documents/docs/rendering.md#MarkdownSyntax), [Mermaid diagrams](../.trame/documents/docs/rendering.md#MermaidDiagrams), [Plain text writer](../.trame/documents/docs/rendering.md#PlainTextSyntax), [Figures as text](../.trame/documents/docs/rendering.md#TextFigures), [HTML writer](../.trame/documents/docs/rendering.md#HtmlSyntax), [Figures in SVG](../.trame/documents/docs/rendering.md#SvgFigures), [Documents at a terminal](../.trame/documents/docs/rendering.md#AnswersAtATerminal), [Documents in Markdown](../.trame/documents/docs/rendering.md#AnswersInMarkdown), [Documents in JSON](../.trame/std/docs/tooling.md#AnswersInJson), [Style sheets beside the library](../.trame/documents/docs/page.md#SheetsBesideTheLibrary), [gzip, in base64](../.trame/documents/docs/page.md#GzipInBase64), [Plan](commands.md#Plan), [Build](commands.md#Build), [Snapshot](commands.md#Snapshot), [View](commands.md#View), [Payload](commands.md#Payload), [Export](commands.md#Export), [Dev](commands.md#Dev), [Coverage](commands.md#Coverage), [Commands run in the engine](../.trame/std/docs/tooling.md#CommandsInTheEngine), [The project the engine prepared](../.trame/std/docs/engine.md#ProjectInTheEngine), [The machine's files](../.trame/std/docs/tooling.md#MachineFiles), [The machine's clock](../.trame/std/docs/running.md#MachineClock), [The machine's timers](../.trame/std/docs/running.md#MachineTimers), [A server of Node.js](../.trame/std/docs/running.md#NodeHttpServing), [The standard output](../.trame/std/docs/running.md#StandardOutput), [Read by the engine](../.trame/std/docs/engine.md#ReadByTheEngine)
- Takes: [The commands on a machine](compositions.md#CommandsOnAMachine)
- In: [Local](taken.md#Local)
- Applies: [Taken from the libraries](taken.md#TakenFromTheLibraries)

<a id="PageTaken"></a>

### What the libraries offer, taken: ThePageInABrowser

`PageTaken` · `src/taken.ts:34` · status: **held**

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

`PublishedTaken` · `src/taken.ts:46` · status: **unknown**

Taken whole where the commands run: trame npm-publish publishes the newest version the project froze.

In [Local](taken.md#Local):

Takes [Published on npm, from a machine](../.trame/npm/docs/publication.md#PublishedFromAMachine), and what it chooses:

| Port | Answered by | Which is |
|---|---|---|
| the command npm-publish | [Published on npm](../.trame/npm/docs/publication.md#PublishOnNpm) | a command of a library |
| [The versions a project froze](../.trame/npm/docs/publication.md#FrozenVersions) | [A library's releases](../.trame/npm/docs/publication.md#ReleasesOfALibrary) | a function |
| [The names on npm](../.trame/npm/docs/registry.md#NpmNames) | [Trame's names](../.trame/npm/docs/registry.md#NamesOfTrame) | a function |
| [npm's command line](../.trame/npm/docs/registry.md#NpmCli) | [npm on the machine](../.trame/npm/docs/registry.md#NpmOnTheMachine) | an implementation |
| [The sources of each origin](../.trame/std/docs/tooling.md#OriginSources) | [Packages from npm](../.trame/npm/docs/registry.md#NpmRegistry) | an implementation |

Context: Each project publishes its own versions: the command reads the project at hand, and asks npm through the source of its origin, npm itself on a machine.

- Decided by: trame
- Chooses: [Published on npm](../.trame/npm/docs/publication.md#PublishOnNpm), [Packages from npm](../.trame/npm/docs/registry.md#NpmRegistry), [npm on the machine](../.trame/npm/docs/registry.md#NpmOnTheMachine), [Trame's names](../.trame/npm/docs/registry.md#NamesOfTrame), [A library's releases](../.trame/npm/docs/publication.md#ReleasesOfALibrary)
- Takes: [Published on npm, from a machine](../.trame/npm/docs/publication.md#PublishedFromAMachine)
- In: [Local](taken.md#Local)
- Applies: [Taken from the libraries](taken.md#TakenFromTheLibraries)
