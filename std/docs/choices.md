# Technical choices

*What answers each port in each environment on 17 December 2026: a technical choice says what it chooses, where, the patterns it follows, why, and what it rejected. The code that uses a port never names what answers it.*

> **13 technical choices for 62 ports, in 6 environments**

| Port | Test | Without formats | Merged by a person | Merged when it holds | Local | Browser |
|---|---|---|---|---|---|---|
| [Who calls](access.md#TheCaller) | [The caller kept in memory](access.md#CallerInMemory) | — | — | — | — | — |
| [How pull requests are opened](commands.md#PullRequestSettings) | [How the scenarios' pull requests are opened](scenarios.md#ScenarioPullRequests) | — | — | — | — | — |
| [How a version is carried](commands.md#PropagationSettings) | [How the scenarios' versions are carried](scenarios.md#ScenarioPropagation) | — | — | — | — | — |
| [How runs are brought back](commands.md#BringingBackSettings) | [Where the scenarios' runs are brought back from](scenarios.md#ScenarioBringingBack) | — | — | — | — | — |
| [How a site is made](commands.md#SiteSettings) | [How the scenarios' site is made](scenarios.md#ScenarioSite) | — | — | — | — | — |
| [The project at hand](engine.md#TheProject) | — | — | — | — | [The project the engine prepared](engine.md#ProjectInTheEngine) | — |
| [The project's evidence](engine.md#ProjectEvidence) | [Evidence kept in memory](engine.md#EvidenceInMemory) | — | — | — | — | — |
| [The evidence a scenario keeps](engine.md#EvidenceKept) | [Evidence kept in memory](engine.md#EvidenceInMemory) | — | — | — | — | — |
| [Reading a language](engine.md#LanguageReading) | [Read by the engine](engine.md#ReadByTheEngine) | — | — | — | [Read by the engine](engine.md#ReadByTheEngine) | — |
| [Loading of a page](platform.md#PageLoading) | — | — | — | — | — | [The browser loads the page](platform.md#BrowserLoading) |
| [Preferences](platform.md#PreferencesStore) | [Preferences kept in memory](platform.md#MemoryPreferences) | — | — | — | — | — |
| [Speech](platform.md#SpeechVoice) | [A voice that writes down](platform.md#WrittenSpeech) | — | — | — | — | — |
| [What was said](platform.md#SpeechHeard) | [A voice that writes down](platform.md#WrittenSpeech) | — | — | — | — | — |
| [Screen kept awake](platform.md#ScreenAwake) | [The screen kept awake, in memory](platform.md#AwakeInMemory) | — | — | — | — | — |
| [Whether the screen is kept awake](platform.md#ScreenKeptAwake) | [The screen kept awake, in memory](platform.md#AwakeInMemory) | — | — | — | — | — |
| [Animation frames](platform.md#AnimationFrames) | [Frames turned by hand](platform.md#FramesByHand) | — | — | — | — | — |
| [Time turned by hand](platform.md#TimeTurned) | [Frames turned by hand](platform.md#FramesByHand) | — | — | — | — | — |
| [How a pull request is merged](repository.md#Merging) | [Merged once it holds, unless people decided](repository.md#MergedUnlessDecided) | — | [Merged by a person](repository.md#MergedByAPerson) | [Merged when it holds](repository.md#MergedWhenItHolds) | [Merged once it holds, unless people decided](repository.md#MergedUnlessDecided) | — |
| [A repository on GitHub](repository.md#RepositoryApi) | [A repository kept in memory](repository.md#RepositoryInMemory) | — | — | — | — | — |
| [The repositories a scenario keeps](repository.md#RepositoryKept) | [A repository kept in memory](repository.md#RepositoryInMemory) | — | — | — | — | — |
| [The branches](repository.md#Branches) | [Branches kept in memory](repository.md#BranchesInMemory) | — | — | — | — | — |
| [The branches a scenario keeps](repository.md#BranchesKept) | [Branches kept in memory](repository.md#BranchesInMemory) | — | — | — | — | — |
| [Pull requests](repository.md#PullRequests) | [Pull requests kept in memory](repository.md#PullRequestsInMemory) | — | — | — | — | — |
| [The pull requests a scenario keeps](repository.md#PullRequestsKept) | [Pull requests kept in memory](repository.md#PullRequestsInMemory) | — | — | — | — | — |
| [The runs of a repository](repository.md#Runs) | [Runs kept in memory](repository.md#RunsInMemory) | — | — | — | — | — |
| [The runs a scenario keeps](repository.md#RunsKept) | [Runs kept in memory](repository.md#RunsInMemory) | — | — | — | — | — |
| [Where a project is on GitHub](repository.md#PlaceOnGitHubSettings) | [Where the scenarios' project is on GitHub](scenarios.md#ScenarioPlaceOnGitHub) | — | — | — | — | — |
| [The clock](running.md#TheClock) | [A clock stopped](running.md#ClockStopped) | — | — | — | [The machine's clock](running.md#MachineClock) | — |
| [Timers](running.md#Waiting) | [The machine's timers](running.md#MachineTimers) | — | — | — | [The machine's timers](running.md#MachineTimers) | — |
| [Serving HTTP](running.md#HttpServing) | [A server in memory](running.md#ServerInMemory) | — | — | — | [A server of Node.js](running.md#NodeHttpServing) | — |
| [Printing as it goes](running.md#LinesPrinted) | [Lines kept](running.md#LinesInMemory) | — | — | — | [The standard output](running.md#StandardOutput) | — |
| [The server asked](running.md#ServerKept) | [A server in memory](running.md#ServerInMemory) | — | — | — | — | — |
| [The lines printed](running.md#LinesKept) | [Lines kept](running.md#LinesInMemory) | — | — | — | — | — |
| [Commands of a program](tooling.md#ProgramCommands) | — | — | — | — | [Commands run in the engine](tooling.md#CommandsInTheEngine) | — |
| [Formats of an answer](tooling.md#AnswerFormats) | [Documents in JSON](tooling.md#AnswersInJson) | — | — | — | [Documents at a terminal](../.trame/documents/docs/rendering.md#AnswersAtATerminal), [Documents in Markdown](../.trame/documents/docs/rendering.md#AnswersInMarkdown), [Documents in JSON](tooling.md#AnswersInJson) | — |
| [Where the earlier versions are read](tooling.md#EarlierVersions) | [A project's history on GitHub](repository.md#HistoryOnGitHub) | — | — | — | — | — |
| [Project files](tooling.md#Files) | [Files kept in memory](tooling.md#FilesInMemory) | — | — | — | [The machine's files](tooling.md#MachineFiles) | — |
| [Files written](tooling.md#FilesKept) | [Files kept in memory](tooling.md#FilesInMemory) | — | — | — | — | — |
| [Programs run](tooling.md#ProgramRuns) | [Programs run in memory](tooling.md#ProgramRunsInMemory) | — | — | — | — | — |
| [The programs a scenario keeps: the file it says a program writes is written when that program runs.](tooling.md#ProgramRunsKept) | [Programs run in memory](tooling.md#ProgramRunsInMemory) | — | — | — | — | — |
| [Headless browser](tooling.md#HeadlessBrowser) | [A browser kept in memory](tooling.md#BrowserInMemory) | — | — | — | — | — |
| [Browser script](tooling.md#BrowserScripted) | [A browser kept in memory](tooling.md#BrowserInMemory) | — | — | — | — | — |
| [The sources of each origin](tooling.md#OriginSources) | — | — | — | — | [Packages from npm](../.trame/npm/docs/registry.md#NpmRegistry) | — |
| [Window of the page](../.trame/documents/docs/browser.md#PageWindow) | — | — | — | — | — | [The browser's window](../.trame/documents/docs/browser.md#BrowserWindow) |
| [Memory of the page](../.trame/documents/docs/browser.md#PageMemory) | — | — | — | — | — | [Local storage](../.trame/documents/docs/browser.md#BrowserMemory) |
| [Feed of the graph](../.trame/documents/docs/browser.md#GraphFeed) | — | — | — | — | — | [The globals of the page, and trame dev](../.trame/documents/docs/browser.md#BrowserFeed) |
| [Amendments from the page](../.trame/documents/docs/browser.md#PageAmendments) | — | — | — | — | — | [Amendments sent to trame dev](../.trame/documents/docs/browser.md#BrowserAmendments) |
| [Evidence from the page](../.trame/documents/docs/browser.md#PageEvidence) | — | — | — | — | — | [Evidence sent to trame dev](../.trame/documents/docs/browser.md#BrowserEvidence) |
| [Decompression](../.trame/documents/docs/browser.md#Decompression) | — | — | — | — | — | [The browser's gzip](../.trame/documents/docs/browser.md#BrowserDecompression) |
| [The language of the documents](../.trame/documents/docs/language.md#DocumentLanguage) | — | — | — | — | [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage) | [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage) |
| [Packing the graph](../.trame/documents/docs/page.md#GraphPacking) | — | — | — | — | [gzip, in base64](../.trame/documents/docs/page.md#GzipInBase64) | — |
| [The page's style sheets](../.trame/documents/docs/page.md#PageSheets) | — | — | — | — | [Style sheets beside the library](../.trame/documents/docs/page.md#SheetsBesideTheLibrary) | — |
| [Syntax of the documents written as files](../.trame/documents/docs/rendering.md#FileSyntax) | — | — | — | — | [Markdown writer](../.trame/documents/docs/rendering.md#MarkdownSyntax) | — |
| [Syntax of the terminal](../.trame/documents/docs/rendering.md#TerminalSyntax) | — | — | — | — | [Plain text writer](../.trame/documents/docs/rendering.md#PlainTextSyntax) | — |
| [Figures of the documents written as files](../.trame/documents/docs/rendering.md#FileFigures) | — | — | — | — | [Mermaid diagrams](../.trame/documents/docs/rendering.md#MermaidDiagrams) | — |
| [Figures of the terminal](../.trame/documents/docs/rendering.md#TerminalFigures) | — | — | — | — | [Figures as text](../.trame/documents/docs/rendering.md#TextFigures) | — |
| [Syntax of the page](../.trame/documents/docs/rendering.md#PageSyntax) | — | — | — | — | [HTML writer](../.trame/documents/docs/rendering.md#HtmlSyntax) | — |
| [Figures of the page](../.trame/documents/docs/rendering.md#PageFigures) | — | — | — | — | [Figures in SVG](../.trame/documents/docs/rendering.md#SvgFigures) | — |
| [Hardening](../.trame/judgment/docs/hardening.md#Hardening) | [As the language says](../.trame/judgment/docs/hardening.md#AsTheLanguageSays) | — | — | — | — | — |
| [The versions a project froze](../.trame/npm/docs/publication.md#FrozenVersions) | — | — | — | — | [A library's releases](../.trame/npm/docs/publication.md#ReleasesOfALibrary) | — |
| [The names on npm](../.trame/npm/docs/registry.md#NpmNames) | — | — | — | — | [Trame's names](../.trame/npm/docs/registry.md#NamesOfTrame) | — |
| [npm's command line](../.trame/npm/docs/registry.md#NpmCli) | — | — | — | — | [npm on the machine](../.trame/npm/docs/registry.md#NpmOnTheMachine) | — |

| Pattern | Status | Followed by |
|---|---|---|
| [Strategy](patterns.md#Strategy) | **held** | [In memory](scenarios.md#InMemory), [The scenarios' settings](scenarios.md#ScenarioSettings), [Each way of merging where it is played](scenarios.md#ByAPersonPlayed), [Merged when it holds, where it is played](scenarios.md#WhenItHoldsPlayed), [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging), [Judged as the language says](taken.md#LanguageJudgment), [Played on a small project](../.trame/commands/docs/scenarios.md#PlayedOnASmallProject), [Files in Markdown, the terminal in text](../.trame/commands/docs/scenarios.md#DocumentsAsFiles), [Figures in Mermaid and in text](../.trame/commands/docs/scenarios.md#FiguresOfTheDocuments), [In the language libs/documents decided](../.trame/commands/docs/scenarios.md#DocumentsLanguage), [The page, as a project makes it](../.trame/commands/docs/scenarios.md#PageAsAProjectMakesIt), [Where the small project is, on GitHub](../.trame/commands/docs/scenarios.md#TheSmallProjectPlaced), [In the language decided](../.trame/documents/docs/compositions.md#DocumentsInTheirLanguage), [Documents in their syntaxes](../.trame/documents/docs/compositions.md#DocumentsInTheirSyntaxes), [The scenarios' language](../.trame/documents/docs/scenarios.md#InTheScenariosLanguage), [Files in Markdown](../.trame/documents/docs/scenarios.md#FilesInMarkdown), [Figures in Mermaid](../.trame/documents/docs/scenarios.md#FiguresInMermaid), [The terminal in text](../.trame/documents/docs/scenarios.md#TerminalInText), [Figures at a terminal, as text](../.trame/documents/docs/scenarios.md#TerminalFiguresAsText), [The page in HTML](../.trame/documents/docs/scenarios.md#PageInHtml), [The page's figures in SVG](../.trame/documents/docs/scenarios.md#PageFiguresDrawn), [Judged as the language says](../.trame/judgment/docs/scenarios.md#LanguageJudgment), [Judged strictly](../.trame/judgment/docs/scenarios.md#StrictJudgment), [npm, in memory](../.trame/npm/docs/scenarios.md#NpmOfTheScenarios), [Played on the small project](../.trame/npm/docs/scenarios.md#PlayedOnTheReleasedProject), [The repository's projects, run in memory](../.trame/npm/docs/scenarios.md#RepositoryInMemory) |
| [Adapter](patterns.md#Adapter) | **held** | [Waiting on the machine](scenarios.md#WaitingAsAPersonWould), [Read by the engine that builds](scenarios.md#ReadInTheEngine), [Compiled by the engine that plays them](../.trame/commands/docs/scenarios.md#CompiledByTheEngine), [The page's files and its reading, as on a machine](../.trame/commands/docs/scenarios.md#PageFilesAsOnAMachine), [Waiting as a person would](../.trame/commands/docs/scenarios.md#WaitingOnTheMachine), [The small project, served](../.trame/commands/docs/scenarios.md#ServedFromTheSmallProject), [The page made on a machine](../.trame/documents/docs/compositions.md#ThePageOnAMachine), [The page in a browser](../.trame/documents/docs/compositions.md#ThePageInABrowser), [Read by the engine](../.trame/documents/docs/scenarios.md#LanguagesRead), [Style sheets read beside the library](../.trame/documents/docs/scenarios.md#SheetsRead), [The command, on a real graph](../.trame/npm/docs/scenarios.md#CompiledByTheEngine) |
| [Bridge](patterns.md#Bridge) | **held** | [Files in Markdown, the terminal in text](../.trame/commands/docs/scenarios.md#DocumentsAsFiles), [Files in Markdown](../.trame/documents/docs/scenarios.md#FilesInMarkdown), [The terminal in text](../.trame/documents/docs/scenarios.md#TerminalInText), [The page in HTML](../.trame/documents/docs/scenarios.md#PageInHtml) |
| [Abstract Factory](patterns.md#AbstractFactory) | unknown | — |
| [Repository](patterns.md#Repository) | unknown | — |
| [Command](patterns.md#Command) | **held** | [The commands on a machine](../.trame/commands/docs/compositions.md#CommandsOnAMachine), [Published on npm, from a machine](../.trame/npm/docs/publication.md#PublishedFromAMachine) |
| [Plugin](patterns.md#Plugin) | **held** | [The formats of the scenarios](scenarios.md#FormatsOfTheScenarios), [The scenarios' history, on GitHub](scenarios.md#HistoryOfTheScenarios), [The small project's history, on GitHub](../.trame/commands/docs/scenarios.md#HistoryOfTheSmallProject), [Answers in every format](../.trame/documents/docs/compositions.md#AnswersInEveryFormat), [The formats of the answers](../.trame/documents/docs/scenarios.md#FormatsOfTheAnswers), [npm's source, the one origin of the scenarios](../.trame/npm/docs/scenarios.md#NpmSourceOfTheScenarios) |

## Standard library · Scenarios

<a id="InMemory"></a>

### In memory

`InMemory` · `src/scenarios.ts:54` · status: **held**

In the library's scenarios, each port of a device or of the tooling is answered by its realization kept in memory.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Who calls](access.md#TheCaller) | [The caller kept in memory](access.md#CallerInMemory) | a function |
| [The evidence a scenario keeps](engine.md#EvidenceKept), [The project's evidence](engine.md#ProjectEvidence) | [Evidence kept in memory](engine.md#EvidenceInMemory) | a function |
| [Screen kept awake](platform.md#ScreenAwake), [Whether the screen is kept awake](platform.md#ScreenKeptAwake) | [The screen kept awake, in memory](platform.md#AwakeInMemory) | a function |
| [Animation frames](platform.md#AnimationFrames), [Time turned by hand](platform.md#TimeTurned) | [Frames turned by hand](platform.md#FramesByHand) | a function |
| [Preferences](platform.md#PreferencesStore) | [Preferences kept in memory](platform.md#MemoryPreferences) | a function |
| [What was said](platform.md#SpeechHeard), [Speech](platform.md#SpeechVoice) | [A voice that writes down](platform.md#WrittenSpeech) | a function |
| [The branches](repository.md#Branches), [The branches a scenario keeps](repository.md#BranchesKept) | [Branches kept in memory](repository.md#BranchesInMemory) | a function |
| [How a pull request is merged](repository.md#Merging) | [Merged once it holds, unless people decided](repository.md#MergedUnlessDecided) | a function |
| [Pull requests](repository.md#PullRequests), [The pull requests a scenario keeps](repository.md#PullRequestsKept) | [Pull requests kept in memory](repository.md#PullRequestsInMemory) | a function |
| [A repository on GitHub](repository.md#RepositoryApi), [The repositories a scenario keeps](repository.md#RepositoryKept) | [A repository kept in memory](repository.md#RepositoryInMemory) | a function |
| [The runs of a repository](repository.md#Runs), [The runs a scenario keeps](repository.md#RunsKept) | [Runs kept in memory](repository.md#RunsInMemory) | a function |
| [The clock](running.md#TheClock) | [A clock stopped](running.md#ClockStopped) | a function |
| [The lines printed](running.md#LinesKept), [Printing as it goes](running.md#LinesPrinted) | [Lines kept](running.md#LinesInMemory) | a function |
| [Serving HTTP](running.md#HttpServing), [The server asked](running.md#ServerKept) | [A server in memory](running.md#ServerInMemory) | a function |
| [Browser script](tooling.md#BrowserScripted), [Headless browser](tooling.md#HeadlessBrowser) | [A browser kept in memory](tooling.md#BrowserInMemory) | a function |
| [Project files](tooling.md#Files), [Files written](tooling.md#FilesKept) | [Files kept in memory](tooling.md#FilesInMemory) | a function |
| [Programs run](tooling.md#ProgramRuns), [The programs a scenario keeps: the file it says a program writes is written when that program runs.](tooling.md#ProgramRunsKept) | [Programs run in memory](tooling.md#ProgramRunsInMemory) | a function |

Context: A realization kept in memory is what a project's scenarios run in place of the device: it must keep its port's promise.

- Decided by: trame
- Chooses: [Preferences kept in memory](platform.md#MemoryPreferences), [A voice that writes down](platform.md#WrittenSpeech), [The screen kept awake, in memory](platform.md#AwakeInMemory), [Frames turned by hand](platform.md#FramesByHand), [Files kept in memory](tooling.md#FilesInMemory), [A browser kept in memory](tooling.md#BrowserInMemory), [A repository kept in memory](repository.md#RepositoryInMemory), [Branches kept in memory](repository.md#BranchesInMemory), [Pull requests kept in memory](repository.md#PullRequestsInMemory), [Programs run in memory](tooling.md#ProgramRunsInMemory), [A clock stopped](running.md#ClockStopped), [A server in memory](running.md#ServerInMemory), [Lines kept](running.md#LinesInMemory), [Runs kept in memory](repository.md#RunsInMemory), [Evidence kept in memory](engine.md#EvidenceInMemory), [The caller kept in memory](access.md#CallerInMemory), [Merged once it holds, unless people decided](repository.md#MergedUnlessDecided)
- In: [Test](scenarios.md#Test)
- Follows: [Strategy](patterns.md#Strategy)
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applies: [How the library's scenarios run](scenarios.md#HowTheScenariosRun)

<a id="WaitingAsAPersonWould"></a>

### Waiting on the machine

`WaitingAsAPersonWould` · `src/scenarios.ts:70` · status: **held**

In the library's scenarios, a function waited for is called by Node.js's timers: a scenario waits as a person would.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Timers](running.md#Waiting) | [The machine's timers](running.md#MachineTimers) | an implementation |

Context: A wait kept in memory would call at once what a person waits for: the scenario would no longer wait.

- Decided by: trame
- Chooses: [The machine's timers](running.md#MachineTimers)
- In: [Test](scenarios.md#Test)
- Follows: [Adapter](patterns.md#Adapter)
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applies: [How the library's scenarios run](scenarios.md#HowTheScenariosRun)

<a id="ReadInTheEngine"></a>

### Read by the engine that builds

`ReadInTheEngine` · `src/scenarios.ts:84` · status: **held**

Where the library's build evaluates, its languages (HTML, CSS) are read by the engine that compiles it: their examples, and what the syntax elements of a library write in them.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Reading a language](engine.md#LanguageReading) | [Read by the engine](engine.md#ReadByTheEngine) | an implementation |

Context: Reading a language is the engine's: the grammar and its reader are the engine's packages, which no library carries.

- Decided by: trame
- Chooses: [Read by the engine](engine.md#ReadByTheEngine)
- In: [Test](scenarios.md#Test)
- Follows: [Adapter](patterns.md#Adapter)
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applies: [How the library's scenarios run](scenarios.md#HowTheScenariosRun)

<a id="ScenarioSettings"></a>

### The scenarios' settings

`ScenarioSettings` · `src/scenarios.ts:364` · status: **held**

Where the library's scenarios run, its commands read the settings the scenarios give.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [How runs are brought back](commands.md#BringingBackSettings) | [Where the scenarios' runs are brought back from](scenarios.md#ScenarioBringingBack) | a function |
| [Where a project is on GitHub](repository.md#PlaceOnGitHubSettings) | [Where the scenarios' project is on GitHub](scenarios.md#ScenarioPlaceOnGitHub) | a function |
| [How a version is carried](commands.md#PropagationSettings) | [How the scenarios' versions are carried](scenarios.md#ScenarioPropagation) | a function |
| [How pull requests are opened](commands.md#PullRequestSettings) | [How the scenarios' pull requests are opened](scenarios.md#ScenarioPullRequests) | a function |
| [How a site is made](commands.md#SiteSettings) | [How the scenarios' site is made](scenarios.md#ScenarioSite) | a function |

Context: A command of the library reads its settings through its ports: a scenario answers them with its own.

- Decided by: trame
- Chooses: [How the scenarios' pull requests are opened](scenarios.md#ScenarioPullRequests), [How the scenarios' versions are carried](scenarios.md#ScenarioPropagation), [Where the scenarios' runs are brought back from](scenarios.md#ScenarioBringingBack), [How the scenarios' site is made](scenarios.md#ScenarioSite), [Where the scenarios' project is on GitHub](scenarios.md#ScenarioPlaceOnGitHub)
- In: [Test](scenarios.md#Test)
- Follows: [Strategy](patterns.md#Strategy)
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applies: [How the library's scenarios run](scenarios.md#HowTheScenariosRun)

<a id="FormatsOfTheScenarios"></a>

### The formats of the scenarios

`FormatsOfTheScenarios` · `src/scenarios.ts:954` · status: **held**

In the library's scenarios, a command's documents are written in JSON, the format the library offers.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Formats of an answer](tooling.md#AnswerFormats) | [Documents in JSON](tooling.md#AnswersInJson) | a function |

Context: The library offers one format of its own; Markdown and text are libs/documents', which projects choose beside it.

- Decided by: trame
- Chooses: [Documents in JSON](tooling.md#AnswersInJson)
- In: [Test](scenarios.md#Test)
- Follows: [Plugin](patterns.md#Plugin)
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applies: [How the library's scenarios run](scenarios.md#HowTheScenariosRun)

<a id="HistoryOfTheScenarios"></a>

### The scenarios' history, on GitHub

`HistoryOfTheScenarios` · `src/scenarios.ts:967` · status: **held**

In the library's scenarios, a project's earlier versions are read on GitHub, where the scenarios say it is.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Where the earlier versions are read](tooling.md#EarlierVersions) | [A project's history on GitHub](repository.md#HistoryOnGitHub) | a function |

Context: The library offers one place a project's history is read at, GitHub: its scenario plays it on the place the scenarios give.

- Decided by: trame
- Chooses: [A project's history on GitHub](repository.md#HistoryOnGitHub)
- In: [Test](scenarios.md#Test)
- Follows: [Plugin](patterns.md#Plugin)
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applies: [How the library's scenarios run](scenarios.md#HowTheScenariosRun)

<a id="ByAPersonPlayed"></a>

### Each way of merging where it is played

`ByAPersonPlayed` · `src/scenarios.ts:1174` · status: **held**

The ways of merging by a person and once it holds, each chosen in an environment of its own; the way unless people decided is chosen where the other scenarios run.

In [Merged by a person](scenarios.md#MergingByAPerson):

| Port | Answered by | Which is |
|---|---|---|
| [How a pull request is merged](repository.md#Merging) | [Merged by a person](repository.md#MergedByAPerson) | a function |

Context: 

- Decided by: trame
- Chooses: [Merged by a person](repository.md#MergedByAPerson)
- In: [Merged by a person](scenarios.md#MergingByAPerson)
- Follows: [Strategy](patterns.md#Strategy)
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applies: [Every way of merging is played](scenarios.md#EachWayOfMergingPlayed)

<a id="WhenItHoldsPlayed"></a>

### Merged when it holds, where it is played

`WhenItHoldsPlayed` · `src/scenarios.ts:1176` · status: **held**

In [Merged when it holds](scenarios.md#WhenItHolds):

| Port | Answered by | Which is |
|---|---|---|
| [How a pull request is merged](repository.md#Merging) | [Merged when it holds](repository.md#MergedWhenItHolds) | a function |

Context: 

- Decided by: trame
- Chooses: [Merged when it holds](repository.md#MergedWhenItHolds)
- In: [Merged when it holds](scenarios.md#WhenItHolds)
- Follows: [Strategy](patterns.md#Strategy)
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applies: [Every way of merging is played](scenarios.md#EachWayOfMergingPlayed)

## Standard library · SDLC

<a id="OurWayOfMerging"></a>

### Merged once it holds, unless people decided

`OurWayOfMerging` · `src/sdlc.ts:130` · status: **held**

GitHub merges a pull request once its checks hold, unless it changes what people decided (a lock of the repository's projects): a person merges it then. std's way of merging, chosen where the project's commands run and its workflows are written (std 0.44.0, ci 0.13.0).

In [Local](taken.md#Local):

| Port | Answered by | Which is |
|---|---|---|
| [How a pull request is merged](repository.md#Merging) | [Merged once it holds, unless people decided](repository.md#MergedUnlessDecided) | a function |

Context: 

- Decided by: trame
- Chooses: [Merged once it holds, unless people decided](repository.md#MergedUnlessDecided)
- In: [Local](taken.md#Local)
- Follows: [Strategy](patterns.md#Strategy)
- Applies: [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided)

## Standard library · What it takes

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
| [Formats of an answer](tooling.md#AnswerFormats) | [Documents at a terminal](../.trame/documents/docs/rendering.md#AnswersAtATerminal) | a function |
| [Formats of an answer](tooling.md#AnswerFormats) | [Documents in Markdown](../.trame/documents/docs/rendering.md#AnswersInMarkdown) | a function |
| [Syntax of the page](../.trame/documents/docs/rendering.md#PageSyntax) | [HTML writer](../.trame/documents/docs/rendering.md#HtmlSyntax) | a function |
| [Syntax of the documents written as files](../.trame/documents/docs/rendering.md#FileSyntax) | [Markdown writer](../.trame/documents/docs/rendering.md#MarkdownSyntax) | a function |
| [Figures of the documents written as files](../.trame/documents/docs/rendering.md#FileFigures) | [Mermaid diagrams](../.trame/documents/docs/rendering.md#MermaidDiagrams) | a function |
| [Syntax of the terminal](../.trame/documents/docs/rendering.md#TerminalSyntax) | [Plain text writer](../.trame/documents/docs/rendering.md#PlainTextSyntax) | a function |
| [Figures of the page](../.trame/documents/docs/rendering.md#PageFigures) | [Figures in SVG](../.trame/documents/docs/rendering.md#SvgFigures) | a function |
| [Figures of the terminal](../.trame/documents/docs/rendering.md#TerminalFigures) | [Figures as text](../.trame/documents/docs/rendering.md#TextFigures) | a function |
| [The project at hand](engine.md#TheProject) | [The project the engine prepared](engine.md#ProjectInTheEngine) | an implementation |
| [Reading a language](engine.md#LanguageReading) | [Read by the engine](engine.md#ReadByTheEngine) | an implementation |
| [The clock](running.md#TheClock) | [The machine's clock](running.md#MachineClock) | an implementation |
| [Timers](running.md#Waiting) | [The machine's timers](running.md#MachineTimers) | an implementation |
| [Serving HTTP](running.md#HttpServing) | [A server of Node.js](running.md#NodeHttpServing) | an implementation |
| [Printing as it goes](running.md#LinesPrinted) | [The standard output](running.md#StandardOutput) | an implementation |
| [Formats of an answer](tooling.md#AnswerFormats) | [Documents in JSON](tooling.md#AnswersInJson) | a function |
| [Commands of a program](tooling.md#ProgramCommands) | [Commands run in the engine](tooling.md#CommandsInTheEngine) | an implementation |
| [Project files](tooling.md#Files) | [The machine's files](tooling.md#MachineFiles) | an implementation |

Context: Every project runs the same commands on its own graph: the engine's own reached its modules, out of reach of any project's choice.

- Decided by: trame
- Chooses: [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage), [Markdown writer](../.trame/documents/docs/rendering.md#MarkdownSyntax), [Mermaid diagrams](../.trame/documents/docs/rendering.md#MermaidDiagrams), [Plain text writer](../.trame/documents/docs/rendering.md#PlainTextSyntax), [Figures as text](../.trame/documents/docs/rendering.md#TextFigures), [HTML writer](../.trame/documents/docs/rendering.md#HtmlSyntax), [Figures in SVG](../.trame/documents/docs/rendering.md#SvgFigures), [Documents at a terminal](../.trame/documents/docs/rendering.md#AnswersAtATerminal), [Documents in Markdown](../.trame/documents/docs/rendering.md#AnswersInMarkdown), [Documents in JSON](tooling.md#AnswersInJson), [Style sheets beside the library](../.trame/documents/docs/page.md#SheetsBesideTheLibrary), [gzip, in base64](../.trame/documents/docs/page.md#GzipInBase64), [Plan](../.trame/commands/docs/commands.md#Plan), [Build](../.trame/commands/docs/commands.md#Build), [Snapshot](../.trame/commands/docs/commands.md#Snapshot), [View](../.trame/commands/docs/commands.md#View), [Payload](../.trame/commands/docs/commands.md#Payload), [Export](../.trame/commands/docs/commands.md#Export), [Dev](../.trame/commands/docs/commands.md#Dev), [Coverage](../.trame/commands/docs/commands.md#Coverage), [Commands run in the engine](tooling.md#CommandsInTheEngine), [The project the engine prepared](engine.md#ProjectInTheEngine), [The machine's files](tooling.md#MachineFiles), [The machine's clock](running.md#MachineClock), [The machine's timers](running.md#MachineTimers), [A server of Node.js](running.md#NodeHttpServing), [The standard output](running.md#StandardOutput), [Read by the engine](engine.md#ReadByTheEngine)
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
| [Loading of a page](platform.md#PageLoading) | [The browser loads the page](platform.md#BrowserLoading) | an implementation |

Context: A project assembles the library's page for its own environment of a browser: what the program asks of the browser is what every browser has.

- Decided by: trame
- Chooses: [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage), [The browser loads the page](platform.md#BrowserLoading), [The browser's window](../.trame/documents/docs/browser.md#BrowserWindow), [Local storage](../.trame/documents/docs/browser.md#BrowserMemory), [The globals of the page, and trame dev](../.trame/documents/docs/browser.md#BrowserFeed), [Amendments sent to trame dev](../.trame/documents/docs/browser.md#BrowserAmendments), [Evidence sent to trame dev](../.trame/documents/docs/browser.md#BrowserEvidence), [The browser's gzip](../.trame/documents/docs/browser.md#BrowserDecompression)
- Takes: [The page in a browser](../.trame/documents/docs/compositions.md#ThePageInABrowser)
- In: [Browser](taken.md#Browser)
- Applies: [Taken from the libraries](taken.md#TakenFromTheLibraries)

<a id="PublishedTaken"></a>

### What libs/npm offers, taken: PublishedFromAMachine

`PublishedTaken` · `src/taken.ts:61` · status: **unknown**

Taken whole where the commands run: trame npm-publish publishes the newest version the project froze.

In [Local](taken.md#Local):

Takes [Published on npm, from a machine](../.trame/npm/docs/publication.md#PublishedFromAMachine), and what it chooses:

| Port | Answered by | Which is |
|---|---|---|
| the command npm-publish | [Published on npm](../.trame/npm/docs/publication.md#PublishOnNpm) | a command of a library |
| [The versions a project froze](../.trame/npm/docs/publication.md#FrozenVersions) | [A library's releases](../.trame/npm/docs/publication.md#ReleasesOfALibrary) | a function |
| [The names on npm](../.trame/npm/docs/registry.md#NpmNames) | [Trame's names](../.trame/npm/docs/registry.md#NamesOfTrame) | a function |
| [npm's command line](../.trame/npm/docs/registry.md#NpmCli) | [npm on the machine](../.trame/npm/docs/registry.md#NpmOnTheMachine) | an implementation |
| [The sources of each origin](tooling.md#OriginSources) | [Packages from npm](../.trame/npm/docs/registry.md#NpmRegistry) | an implementation |

Context: Each project publishes its own versions: the command reads the project at hand, and asks npm through the source of its origin, npm itself on a machine.

- Decided by: trame
- Chooses: [Published on npm](../.trame/npm/docs/publication.md#PublishOnNpm), [Packages from npm](../.trame/npm/docs/registry.md#NpmRegistry), [npm on the machine](../.trame/npm/docs/registry.md#NpmOnTheMachine), [Trame's names](../.trame/npm/docs/registry.md#NamesOfTrame), [A library's releases](../.trame/npm/docs/publication.md#ReleasesOfALibrary)
- Takes: [Published on npm, from a machine](../.trame/npm/docs/publication.md#PublishedFromAMachine)
- In: [Local](taken.md#Local)
- Applies: [Taken from the libraries](taken.md#TakenFromTheLibraries)

<a id="LanguageJudgment"></a>

### Judged as the language says

`LanguageJudgment` · `src/taken.ts:80` · status: **held**

Where the library's build evaluates, it raises nothing: each problem as the language judges it.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Hardening](../.trame/judgment/docs/hardening.md#Hardening) | [As the language says](../.trame/judgment/docs/hardening.md#AsTheLanguageSays) | a function |

Context: The library raises nothing the language does not: its warnings are points to watch, as in any project that says nothing.

- Decided by: trame
- Chooses: [As the language says](../.trame/judgment/docs/hardening.md#AsTheLanguageSays)
- In: [Test](scenarios.md#Test)
- Follows: [Strategy](patterns.md#Strategy)
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applies: [The library judges its own build](taken.md#JudgedWhereItIsMade)
