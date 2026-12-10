# Technical choices

*What answers each port in each environment on 10 December 2026: a technical choice says what it chooses, where, the patterns it follows, why, and what it rejected. The code that uses a port never names what answers it.*

> **11 technical choices for 51 ports, in 3 environments**

| Port | Browser | Test | A machine |
|---|---|---|---|
| [Bowl](architecture.md#Bowl) | [The browser's bowl](sound.md#BrowserBowl) | [A bowl that counts](scenarios.md#RecordedBowl) | — |
| [Bowl rung](architecture.md#BowlRung) | — | [A bowl that counts](scenarios.md#RecordedBowl) | — |
| [Stage](architecture.md#Stage) | [The browser's stage](stage.md#BrowserStage) | — | — |
| [Screen](architecture.md#Screen) | [The browser's screen](app.md#BrowserScreen) | [A screen that records](scenarios.md#RecordedScreen) | — |
| [Content](architecture.md#ContentSource) | [The content the app carries](app.md#CarriedContent) | [The content the app carries](app.md#CarriedContent) | — |
| [Views shown](architecture.md#ViewsShown) | — | [A screen that records](scenarios.md#RecordedScreen) | — |
| [Documents](../.trame/data/docs/documents.md#Documents) | [Documents kept in the preferences](../.trame/data/docs/documents.md#DocumentsInPreferences) | [Documents kept in the preferences](../.trame/data/docs/documents.md#DocumentsInPreferences) | — |
| [Window of the page](../.trame/documents/docs/browser.md#PageWindow) | [The browser's window](../.trame/documents/docs/browser.md#BrowserWindow) | — | — |
| [Memory of the page](../.trame/documents/docs/browser.md#PageMemory) | [Local storage](../.trame/documents/docs/browser.md#BrowserMemory) | — | — |
| [Feed of the graph](../.trame/documents/docs/browser.md#GraphFeed) | [The globals of the page, and trame dev](../.trame/documents/docs/browser.md#BrowserFeed) | — | — |
| [Amendments from the page](../.trame/documents/docs/browser.md#PageAmendments) | [Amendments sent to trame dev](../.trame/documents/docs/browser.md#BrowserAmendments) | — | — |
| [Evidence from the page](../.trame/documents/docs/browser.md#PageEvidence) | [Evidence sent to trame dev](../.trame/documents/docs/browser.md#BrowserEvidence) | — | — |
| [Decompression](../.trame/documents/docs/browser.md#Decompression) | [The browser's gzip](../.trame/documents/docs/browser.md#BrowserDecompression) | — | — |
| [The language of the documents](../.trame/documents/docs/language.md#DocumentLanguage) | [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage) | — | [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage) |
| [Packing the graph](../.trame/documents/docs/page.md#GraphPacking) | — | — | [gzip, in base64](../.trame/documents/docs/page.md#GzipInBase64) |
| [The page's style sheets](../.trame/documents/docs/page.md#PageSheets) | — | — | [Style sheets beside the library](../.trame/documents/docs/page.md#SheetsBesideTheLibrary) |
| [Syntax of the documents written as files](../.trame/documents/docs/rendering.md#FileSyntax) | — | — | [Markdown writer](../.trame/documents/docs/rendering.md#MarkdownSyntax) |
| [Syntax of the terminal](../.trame/documents/docs/rendering.md#TerminalSyntax) | — | — | [Plain text writer](../.trame/documents/docs/rendering.md#PlainTextSyntax) |
| [Figures of the documents written as files](../.trame/documents/docs/rendering.md#FileFigures) | — | — | [Mermaid diagrams](../.trame/documents/docs/rendering.md#MermaidDiagrams) |
| [Figures of the terminal](../.trame/documents/docs/rendering.md#TerminalFigures) | — | — | [Figures as text](../.trame/documents/docs/rendering.md#TextFigures) |
| [Syntax of the page](../.trame/documents/docs/rendering.md#PageSyntax) | — | — | [HTML writer](../.trame/documents/docs/rendering.md#HtmlSyntax) |
| [Figures of the page](../.trame/documents/docs/rendering.md#PageFigures) | — | — | [Figures in SVG](../.trame/documents/docs/rendering.md#SvgFigures) |
| [What the machine runs](../.trame/machine/docs/machine.md#WhatTheMachineRuns) | — | — | [What the machine runs, for Poselia](sdlc.md#OurMachineSettings) |
| [How runs are brought back](../.trame/std/docs/commands.md#BringingBackSettings) | — | — | [Where Poselia's runs are brought back from](sdlc.md#OurBringingBack) |
| [The project at hand](../.trame/std/docs/engine.md#TheProject) | — | — | [The project the engine prepared](../.trame/std/docs/engine.md#ProjectInTheEngine) |
| [The project's evidence](../.trame/std/docs/engine.md#ProjectEvidence) | — | — | [Recorded by the engine](../.trame/std/docs/engine.md#EvidenceInTheEngine) |
| [Reading a language](../.trame/std/docs/engine.md#LanguageReading) | — | — | [Read by the engine](../.trame/std/docs/engine.md#ReadByTheEngine) |
| [Loading of a page](../.trame/std/docs/platform.md#PageLoading) | [The browser loads the page](../.trame/std/docs/platform.md#BrowserLoading) | — | — |
| [Preferences](../.trame/std/docs/platform.md#PreferencesStore) | [The browser keeps the preferences](../.trame/std/docs/platform.md#BrowserPreferences) | [Preferences kept in memory](../.trame/std/docs/platform.md#MemoryPreferences) | — |
| [Languages of the device](../.trame/std/docs/platform.md#DeviceLanguages) | [The browser's languages](../.trame/std/docs/platform.md#BrowserLanguages) | [The device's languages, given](scenarios.md#GivenLanguages) | — |
| [Speech](../.trame/std/docs/platform.md#SpeechVoice) | [The browser's voice](../.trame/std/docs/platform.md#BrowserSpeech) | [A voice that writes down](../.trame/std/docs/platform.md#WrittenSpeech) | — |
| [What was said](../.trame/std/docs/platform.md#SpeechHeard) | — | [A voice that writes down](../.trame/std/docs/platform.md#WrittenSpeech) | — |
| [Screen kept awake](../.trame/std/docs/platform.md#ScreenAwake) | [The browser keeps the screen awake](../.trame/std/docs/platform.md#BrowserWakeLock) | [The screen kept awake, in memory](../.trame/std/docs/platform.md#AwakeInMemory) | — |
| [Whether the screen is kept awake](../.trame/std/docs/platform.md#ScreenKeptAwake) | — | [The screen kept awake, in memory](../.trame/std/docs/platform.md#AwakeInMemory) | — |
| [Animation frames](../.trame/std/docs/platform.md#AnimationFrames) | [The browser's frames](../.trame/std/docs/platform.md#BrowserFrames) | [Frames turned by hand](../.trame/std/docs/platform.md#FramesByHand) | — |
| [Time turned by hand](../.trame/std/docs/platform.md#TimeTurned) | — | [Frames turned by hand](../.trame/std/docs/platform.md#FramesByHand) | — |
| [How a pull request is merged](../.trame/std/docs/repository.md#Merging) | — | — | [Merged once it holds, unless people decided](../.trame/std/docs/repository.md#MergedUnlessDecided) |
| [A repository on GitHub](../.trame/std/docs/repository.md#RepositoryApi) | — | [A repository kept in memory](../.trame/std/docs/repository.md#RepositoryInMemory) | [GitHub's command line](../.trame/std/docs/repository.md#GitHubCliRepository) |
| [The repositories a scenario keeps](../.trame/std/docs/repository.md#RepositoryKept) | — | [A repository kept in memory](../.trame/std/docs/repository.md#RepositoryInMemory) | — |
| [The runs of a repository](../.trame/std/docs/repository.md#Runs) | — | — | [GitHub's command line, for runs](../.trame/std/docs/repository.md#GitHubCliRuns) |
| [The clock](../.trame/std/docs/running.md#TheClock) | — | — | [The machine's clock](../.trame/std/docs/running.md#MachineClock) |
| [Timers](../.trame/std/docs/running.md#Waiting) | — | — | [The machine's timers](../.trame/std/docs/running.md#MachineTimers) |
| [Serving HTTP](../.trame/std/docs/running.md#HttpServing) | — | — | [A server of Node.js](../.trame/std/docs/running.md#NodeHttpServing) |
| [Printing as it goes](../.trame/std/docs/running.md#LinesPrinted) | — | — | [The standard output](../.trame/std/docs/running.md#StandardOutput) |
| [Commands of a program](../.trame/std/docs/tooling.md#ProgramCommands) | — | — | [Commands run in the engine](../.trame/std/docs/tooling.md#CommandsInTheEngine) |
| [Formats of an answer](../.trame/std/docs/tooling.md#AnswerFormats) | — | — | [Documents at a terminal](../.trame/documents/docs/rendering.md#AnswersAtATerminal), [Documents in Markdown](../.trame/documents/docs/rendering.md#AnswersInMarkdown), [Documents in JSON](../.trame/std/docs/tooling.md#AnswersInJson) |
| [What the machine must also have](../.trame/std/docs/tooling.md#MachineNeeds) | — | — | [Git, installed](../.trame/machine/docs/machine.md#GitInstalled), [Node, recent enough](../.trame/machine/docs/machine.md#NodeRecentEnough), [The system, one the project runs on](../.trame/machine/docs/machine.md#SystemSupported), [Playwright's browser, installed](../.trame/std/docs/tooling.md#PlaywrightBrowserInstalled) |
| [Project files](../.trame/std/docs/tooling.md#Files) | — | [Files kept in memory](../.trame/std/docs/tooling.md#FilesInMemory) | [The machine's files](../.trame/std/docs/tooling.md#MachineFiles) |
| [Files written](../.trame/std/docs/tooling.md#FilesKept) | — | [Files kept in memory](../.trame/std/docs/tooling.md#FilesInMemory) | — |
| [Headless browser](../.trame/std/docs/tooling.md#HeadlessBrowser) | — | [A browser kept in memory](../.trame/std/docs/tooling.md#BrowserInMemory) | [Chromium, driven by Playwright](../.trame/std/docs/tooling.md#PlaywrightBrowser) |
| [Browser script](../.trame/std/docs/tooling.md#BrowserScripted) | — | [A browser kept in memory](../.trame/std/docs/tooling.md#BrowserInMemory) | — |

| Pattern | Status | Followed by |
|---|---|---|
| [Strategy](../.trame/std/docs/patterns.md#Strategy) | **held** | [Content carried by the app](app.md#ContentCarried), [The app in memory](scenarios.md#InMemory), [The SDLC in memory](sdlc.md#SdlcInMemory), [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging), [Kept in the preferences of the device](settings.md#KeptOnTheDevice), [Merged once it holds, unless people decided](../.trame/ci/docs/sdlc.md#OurWayOfMerging), [Played on a small project](../.trame/commands/docs/scenarios.md#PlayedOnASmallProject), [Files in Markdown, the terminal in text](../.trame/commands/docs/scenarios.md#DocumentsAsFiles), [Figures in Mermaid and in text](../.trame/commands/docs/scenarios.md#FiguresOfTheDocuments), [In the language libs/documents decided](../.trame/commands/docs/scenarios.md#DocumentsLanguage), [The page, as a project makes it](../.trame/commands/docs/scenarios.md#PageAsAProjectMakesIt), [Where the small project is, on GitHub](../.trame/commands/docs/scenarios.md#TheSmallProjectPlaced), [Merged once it holds, unless people decided](../.trame/commands/docs/sdlc.md#OurWayOfMerging), [Documents, in memory](../.trame/data/docs/scenarios.md#InMemory), [Tables seeded, in memory](../.trame/data/docs/scenarios.md#SeededForScenarios), [PostgreSQL's dialect, read](../.trame/data/docs/scenarios.md#PostgresForScenarios), [In the language decided](../.trame/documents/docs/compositions.md#DocumentsInTheirLanguage), [Documents in their syntaxes](../.trame/documents/docs/compositions.md#DocumentsInTheirSyntaxes), [The scenarios' language](../.trame/documents/docs/scenarios.md#InTheScenariosLanguage), [Files in Markdown](../.trame/documents/docs/scenarios.md#FilesInMarkdown), [Figures in Mermaid](../.trame/documents/docs/scenarios.md#FiguresInMermaid), [The terminal in text](../.trame/documents/docs/scenarios.md#TerminalInText), [Figures at a terminal, as text](../.trame/documents/docs/scenarios.md#TerminalFiguresAsText), [The page in HTML](../.trame/documents/docs/scenarios.md#PageInHtml), [The page's figures in SVG](../.trame/documents/docs/scenarios.md#PageFiguresDrawn), [Merged once it holds, unless people decided](../.trame/documents/docs/sdlc.md#OurWayOfMerging), [Judged as the language says](../.trame/judgment/docs/scenarios.md#LanguageJudgment), [Judged strictly](../.trame/judgment/docs/scenarios.md#StrictJudgment), [Merged once it holds, unless people decided](../.trame/judgment/docs/sdlc.md#OurWayOfMerging), [In memory](../.trame/std/docs/scenarios.md#InMemory), [Judged as the language says](../.trame/std/docs/scenarios.md#LanguageJudgment), [The scenarios' settings](../.trame/std/docs/scenarios.md#ScenarioSettings), [Each way of merging where it is played](../.trame/std/docs/scenarios.md#ByAPersonPlayed), [Merged when it holds, where it is played](../.trame/std/docs/scenarios.md#WhenItHoldsPlayed), [Merged once it holds, unless people decided](../.trame/std/docs/sdlc.md#OurWayOfMerging) |
| [Adapter](../.trame/std/docs/patterns.md#Adapter) | **held** | [The browser's realizations](app.md#InTheBrowser), [On the machine](sdlc.md#OnTheMachine), [Compiled by the engine that plays them](../.trame/commands/docs/scenarios.md#CompiledByTheEngine), [The page's files and its reading, as on a machine](../.trame/commands/docs/scenarios.md#PageFilesAsOnAMachine), [Waiting as a person would](../.trame/commands/docs/scenarios.md#WaitingOnTheMachine), [The small project, served](../.trame/commands/docs/scenarios.md#ServedFromTheSmallProject), [SQLite, in memory](../.trame/data/docs/scenarios.md#SqliteForScenarios), [The page made on a machine](../.trame/documents/docs/compositions.md#ThePageOnAMachine), [The page in a browser](../.trame/documents/docs/compositions.md#ThePageInABrowser), [Read by the engine](../.trame/documents/docs/scenarios.md#LanguagesRead), [Style sheets read beside the library](../.trame/documents/docs/scenarios.md#SheetsRead), [Sealed by attribution](../.trame/judgment/docs/scenarios.md#SealedInTheScenarios), [Waiting on the machine](../.trame/std/docs/scenarios.md#WaitingAsAPersonWould), [Read by the engine that builds](../.trame/std/docs/scenarios.md#ReadInTheEngine) |
| [Abstract Factory](../.trame/std/docs/patterns.md#AbstractFactory) | **held** | [The app in memory](scenarios.md#InMemory) |
| [Command](../.trame/std/docs/patterns.md#Command) | **held** | [What a run on GitHub recorded, brought back](sdlc.md#BringingBackOnTheMachine), [The commands on a machine](../.trame/commands/docs/compositions.md#CommandsOnAMachine) |
| [Plugin](../.trame/std/docs/patterns.md#Plugin) | **held** | [What the machine must have](sdlc.md#WhatTheMachineMustHave), [The small project's history, on GitHub](../.trame/commands/docs/scenarios.md#HistoryOfTheSmallProject), [Answers in every format](../.trame/documents/docs/compositions.md#AnswersInEveryFormat), [The formats of the answers](../.trame/documents/docs/scenarios.md#FormatsOfTheAnswers), [The formats of the scenarios](../.trame/std/docs/scenarios.md#FormatsOfTheScenarios), [The scenarios' history, on GitHub](../.trame/std/docs/scenarios.md#HistoryOfTheScenarios) |

## Poselia · The app in a browser

<a id="InTheBrowser"></a>

### The browser's realizations

`InTheBrowser` · `src/app.ts:95` · status: **unknown**

In a browser, the page loads, keeps the person's choices, reads the device's languages, speaks, keeps the screen awake and moves with the screen's frames as the standard library's realizations do; the screen is the document, the stage a scene of three.js in it, the bowl a sound made with Web Audio.

In [Browser](architecture.md#Browser):

| Port | Answered by | Which is |
|---|---|---|
| [Screen](architecture.md#Screen) | [The browser's screen](app.md#BrowserScreen) | an implementation |
| [Bowl](architecture.md#Bowl) | [The browser's bowl](sound.md#BrowserBowl) | an implementation |
| [Stage](architecture.md#Stage) | [The browser's stage](stage.md#BrowserStage) | an implementation |
| [Animation frames](../.trame/std/docs/platform.md#AnimationFrames) | [The browser's frames](../.trame/std/docs/platform.md#BrowserFrames) | an implementation |
| [Languages of the device](../.trame/std/docs/platform.md#DeviceLanguages) | [The browser's languages](../.trame/std/docs/platform.md#BrowserLanguages) | an implementation |
| [Loading of a page](../.trame/std/docs/platform.md#PageLoading) | [The browser loads the page](../.trame/std/docs/platform.md#BrowserLoading) | an implementation |
| [Preferences](../.trame/std/docs/platform.md#PreferencesStore) | [The browser keeps the preferences](../.trame/std/docs/platform.md#BrowserPreferences) | an implementation |
| [Speech](../.trame/std/docs/platform.md#SpeechVoice) | [The browser's voice](../.trame/std/docs/platform.md#BrowserSpeech) | an implementation |
| [Screen kept awake](../.trame/std/docs/platform.md#ScreenAwake) | [The browser keeps the screen awake](../.trame/std/docs/platform.md#BrowserWakeLock) | an implementation |

Context: The first delivery is a page a browser opens as it is; the phones come later, with their own realizations.

- Decided by: ghalaax
- Chooses: [The browser loads the page](../.trame/std/docs/platform.md#BrowserLoading), [The browser's screen](app.md#BrowserScreen), [The browser's stage](stage.md#BrowserStage), [The browser's bowl](sound.md#BrowserBowl), [The browser keeps the preferences](../.trame/std/docs/platform.md#BrowserPreferences), [The browser's languages](../.trame/std/docs/platform.md#BrowserLanguages), [The browser's voice](../.trame/std/docs/platform.md#BrowserSpeech), [The browser keeps the screen awake](../.trame/std/docs/platform.md#BrowserWakeLock), [The browser's frames](../.trame/std/docs/platform.md#BrowserFrames)
- In: [Browser](architecture.md#Browser)
- Follows: [Adapter](../.trame/std/docs/patterns.md#Adapter)
- Applies: [A page first, the phones after](principles.md#PageFirst)

<a id="ContentCarried"></a>

### Content carried by the app

`ContentCarried` · `src/app.ts:118` · status: **held**

Until updates are downloaded, the app reads the content it was delivered with.

In [Browser](architecture.md#Browser), [Test](architecture.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Content](architecture.md#ContentSource) | [The content the app carries](app.md#CarriedContent) | a function |

Context: An app on the mat works offline; the content is small enough to travel with it.

| Rejected | Why |
|---|---|
| Downloading the content at the first start | nothing to practise until the network answers |

- Decided by: ghalaax
- Chooses: [The content the app carries](app.md#CarriedContent)
- In: [Browser](architecture.md#Browser), [Test](architecture.md#Test)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Applies: [The content is data, behind a port](principles.md#ContentAsData)

## Poselia · Scenarios

<a id="InMemory"></a>

### The app in memory

`InMemory` · `src/scenarios.ts:109` · status: **held**

In the scenarios, the screen records, the person's choices are kept while the app runs, the device's languages are given, time moves only when the scenario turns it, the voice writes down what it says, the bowl counts its strikes and the screen only says whether it is kept awake.

In [Test](architecture.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Languages of the device](../.trame/std/docs/platform.md#DeviceLanguages) | [The device's languages, given](scenarios.md#GivenLanguages) | a function |
| [Bowl](architecture.md#Bowl), [Bowl rung](architecture.md#BowlRung) | [A bowl that counts](scenarios.md#RecordedBowl) | a function |
| [Screen](architecture.md#Screen), [Views shown](architecture.md#ViewsShown) | [A screen that records](scenarios.md#RecordedScreen) | a function |
| [Screen kept awake](../.trame/std/docs/platform.md#ScreenAwake), [Whether the screen is kept awake](../.trame/std/docs/platform.md#ScreenKeptAwake) | [The screen kept awake, in memory](../.trame/std/docs/platform.md#AwakeInMemory) | a function |
| [Animation frames](../.trame/std/docs/platform.md#AnimationFrames), [Time turned by hand](../.trame/std/docs/platform.md#TimeTurned) | [Frames turned by hand](../.trame/std/docs/platform.md#FramesByHand) | a function |
| [Preferences](../.trame/std/docs/platform.md#PreferencesStore) | [Preferences kept in memory](../.trame/std/docs/platform.md#MemoryPreferences) | a function |
| [What was said](../.trame/std/docs/platform.md#SpeechHeard), [Speech](../.trame/std/docs/platform.md#SpeechVoice) | [A voice that writes down](../.trame/std/docs/platform.md#WrittenSpeech) | a function |

Context: A scenario reads what the app would show and keeps, the same every time, without a browser.

Consequences: The screen and what records it are chosen together: a scenario reads the views the app showed.

- Decided by: ghalaax
- Chooses: [A screen that records](scenarios.md#RecordedScreen), [A bowl that counts](scenarios.md#RecordedBowl), [Preferences kept in memory](../.trame/std/docs/platform.md#MemoryPreferences), [The device's languages, given](scenarios.md#GivenLanguages), [Frames turned by hand](../.trame/std/docs/platform.md#FramesByHand), [A voice that writes down](../.trame/std/docs/platform.md#WrittenSpeech), [The screen kept awake, in memory](../.trame/std/docs/platform.md#AwakeInMemory)
- In: [Test](architecture.md#Test)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy), [Abstract Factory](../.trame/std/docs/patterns.md#AbstractFactory)
- Applies: [The app is played in memory first](principles.md#PlayedInMemoryFirst)

## Poselia · SDLC

<a id="OnTheMachine"></a>

### On the machine

`OnTheMachine` · `src/sdlc.ts:105` · status: **unknown**

On a machine, the programs of the SDLC run in the engine's process (std's CommandsInTheEngine, beside the commands every project runs), read the project's files from the disk, open the page in Chromium driven by Playwright, and set the repository's environment with GitHub's command line, as the standard library realizes them.

In [A machine](sdlc.md#Machine):

| Port | Answered by | Which is |
|---|---|---|
| [A repository on GitHub](../.trame/std/docs/repository.md#RepositoryApi) | [GitHub's command line](../.trame/std/docs/repository.md#GitHubCliRepository) | an implementation |
| [Commands of a program](../.trame/std/docs/tooling.md#ProgramCommands) | [Commands run in the engine](../.trame/std/docs/tooling.md#CommandsInTheEngine) | an implementation |
| [Project files](../.trame/std/docs/tooling.md#Files) | [The machine's files](../.trame/std/docs/tooling.md#MachineFiles) | an implementation |
| [Headless browser](../.trame/std/docs/tooling.md#HeadlessBrowser) | [Chromium, driven by Playwright](../.trame/std/docs/tooling.md#PlaywrightBrowser) | an implementation |

Context: A check must open the page a person opens: the file delivered, in a real browser; the environment the public version waits behind is set on GitHub as it is, with the token of whoever sets it.

- Decided by: ghalaax
- Chooses: [Commands run in the engine](../.trame/std/docs/tooling.md#CommandsInTheEngine), [The machine's files](../.trame/std/docs/tooling.md#MachineFiles), [Chromium, driven by Playwright](../.trame/std/docs/tooling.md#PlaywrightBrowser), [GitHub's command line](../.trame/std/docs/repository.md#GitHubCliRepository)
- In: [A machine](sdlc.md#Machine)
- Follows: [Adapter](../.trame/std/docs/patterns.md#Adapter)
- Applies: [The SDLC is in the graph](sdlc.md#SdlcInTheGraph)

<a id="SdlcInMemory"></a>

### The SDLC in memory

`SdlcInMemory` · `src/sdlc.ts:118` · status: **held**

In the scenarios, the files are kept in memory, the browser shows the page a scenario writes, and the repository's environments are kept in memory.

In [Test](architecture.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [A repository on GitHub](../.trame/std/docs/repository.md#RepositoryApi), [The repositories a scenario keeps](../.trame/std/docs/repository.md#RepositoryKept) | [A repository kept in memory](../.trame/std/docs/repository.md#RepositoryInMemory) | a function |
| [Browser script](../.trame/std/docs/tooling.md#BrowserScripted), [Headless browser](../.trame/std/docs/tooling.md#HeadlessBrowser) | [A browser kept in memory](../.trame/std/docs/tooling.md#BrowserInMemory) | a function |
| [Project files](../.trame/std/docs/tooling.md#Files), [Files written](../.trame/std/docs/tooling.md#FilesKept) | [Files kept in memory](../.trame/std/docs/tooling.md#FilesInMemory) | a function |

Context: A program of the SDLC is code like the app's: its scenarios play it before it runs on a machine.

- Decided by: ghalaax
- Chooses: [Files kept in memory](../.trame/std/docs/tooling.md#FilesInMemory), [A browser kept in memory](../.trame/std/docs/tooling.md#BrowserInMemory), [A repository kept in memory](../.trame/std/docs/repository.md#RepositoryInMemory)
- In: [Test](architecture.md#Test)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Applies: [The SDLC is in the graph](sdlc.md#SdlcInTheGraph)

<a id="WhatTheMachineMustHave"></a>

### What the machine must have

`WhatTheMachineMustHave` · `src/sdlc.ts:157` · status: **unknown**

trame doctor asks, besides what the engine asks, what Poselia needs of the machine it ships from: the browser the version of Playwright std uses drives, installed (std's add-on, with its adapter); a system Poselia runs on, Node recent enough and Git installed (libs/machine), as Poselia's decision about its machines says.

In [A machine](sdlc.md#Machine):

| Port | Answered by | Which is |
|---|---|---|
| [What the machine must also have](../.trame/std/docs/tooling.md#MachineNeeds) | [Git, installed](../.trame/machine/docs/machine.md#GitInstalled) | an implementation |
| [What the machine must also have](../.trame/std/docs/tooling.md#MachineNeeds) | [Node, recent enough](../.trame/machine/docs/machine.md#NodeRecentEnough) | an implementation |
| [What the machine must also have](../.trame/std/docs/tooling.md#MachineNeeds) | [The system, one the project runs on](../.trame/machine/docs/machine.md#SystemSupported) | an implementation |
| [What the machine runs](../.trame/machine/docs/machine.md#WhatTheMachineRuns) | [What the machine runs, for Poselia](sdlc.md#OurMachineSettings) | a function |
| [What the machine must also have](../.trame/std/docs/tooling.md#MachineNeeds) | [Playwright's browser, installed](../.trame/std/docs/tooling.md#PlaywrightBrowserInstalled) | an implementation |

Context: The check of the page opens it in Chromium, which Playwright must find where its version expects it; trame.sh and the engine's loader need a POSIX system and Node 22, the repository Git.

- Decided by: ghalaax
- Chooses: [Playwright's browser, installed](../.trame/std/docs/tooling.md#PlaywrightBrowserInstalled), [The system, one the project runs on](../.trame/machine/docs/machine.md#SystemSupported), [Node, recent enough](../.trame/machine/docs/machine.md#NodeRecentEnough), [Git, installed](../.trame/machine/docs/machine.md#GitInstalled), [What the machine runs, for Poselia](sdlc.md#OurMachineSettings)
- In: [A machine](sdlc.md#Machine)
- Follows: [Plugin](../.trame/std/docs/patterns.md#Plugin)
- Applies: [The machine is asked first](sdlc.md#MachineAskedFirst)

<a id="OurWayOfMerging"></a>

### Merged once it holds, unless people decided

`OurWayOfMerging` · `src/sdlc.ts:714` · status: **held**

GitHub merges a pull request once its checks hold, unless it changes what people decided (a lock of the repository's projects): a person merges it then. std's way of merging, chosen where the project's commands run and its workflows are written (std 0.44.0, ci 0.13.0).

In [A machine](sdlc.md#Machine):

| Port | Answered by | Which is |
|---|---|---|
| [How a pull request is merged](../.trame/std/docs/repository.md#Merging) | [Merged once it holds, unless people decided](../.trame/std/docs/repository.md#MergedUnlessDecided) | a function |

Context: 

- Decided by: ghalaax
- Chooses: [Merged once it holds, unless people decided](../.trame/std/docs/repository.md#MergedUnlessDecided)
- In: [A machine](sdlc.md#Machine)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Applies: [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided)

<a id="BringingBackOnTheMachine"></a>

### What a run on GitHub recorded, brought back

`BringingBackOnTheMachine` · `src/sdlc.ts:799` · status: **unknown**

std's bring-back, on the machine: the evidence a run of Poselia's workflow kept, each file attested by GitHub, recorded by the engine in Poselia's evidence; a pull request brings it into main.

In [A machine](sdlc.md#Machine):

| Port | Answered by | Which is |
|---|---|---|
| [How runs are brought back](../.trame/std/docs/commands.md#BringingBackSettings) | [Where Poselia's runs are brought back from](sdlc.md#OurBringingBack) | a function |
| the command bring-back | [Bring a run back](../.trame/std/docs/commands.md#BringBack) | a command of a library |
| [The project's evidence](../.trame/std/docs/engine.md#ProjectEvidence) | [Recorded by the engine](../.trame/std/docs/engine.md#EvidenceInTheEngine) | an implementation |
| [The runs of a repository](../.trame/std/docs/repository.md#Runs) | [GitHub's command line, for runs](../.trame/std/docs/repository.md#GitHubCliRuns) | an implementation |

Context: The public version is approved and shipped on GitHub, by a runner Poselia's graph never sees.

- Decided by: ghalaax
- Chooses: [Bring a run back](../.trame/std/docs/commands.md#BringBack), [Where Poselia's runs are brought back from](sdlc.md#OurBringingBack), [GitHub's command line, for runs](../.trame/std/docs/repository.md#GitHubCliRuns), [Recorded by the engine](../.trame/std/docs/engine.md#EvidenceInTheEngine)
- In: [A machine](sdlc.md#Machine)
- Follows: [Command](../.trame/std/docs/patterns.md#Command)
- Applies: [The evidence of a run on GitHub comes back](sdlc.md#RunsComeBack)

## Poselia · Settings

<a id="KeptOnTheDevice"></a>

### Kept in the preferences of the device

`KeptOnTheDevice` · `src/settings.ts:50` · status: **held**

What the app keeps whole (the person's breath) lives in the preferences of the device, in the browser as in the scenarios: read back migrated and checked by the library of data.

In [Browser](architecture.md#Browser), [Test](architecture.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Documents](../.trame/data/docs/documents.md#Documents) | [Documents kept in the preferences](../.trame/data/docs/documents.md#DocumentsInPreferences) | a function |

Context: The app keeps a little on the device, under names of its own: its preferences are where.

- Decided by: ghalaax
- Chooses: [Documents kept in the preferences](../.trame/data/docs/documents.md#DocumentsInPreferences)
- In: [Browser](architecture.md#Browser), [Test](architecture.md#Test)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Applies: [What the app keeps stays on the device](principles.md#KeptOnThePhone)

## Poselia · What it takes

<a id="CommandsTaken"></a>

### What the libraries offer, taken: CommandsOnAMachine

`CommandsTaken` · `src/taken.ts:28` · status: **unknown**

Taken whole in Machine, written by trame init.

In [A machine](sdlc.md#Machine):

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

- Decided by: ghalaax
- Chooses: [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage), [Markdown writer](../.trame/documents/docs/rendering.md#MarkdownSyntax), [Mermaid diagrams](../.trame/documents/docs/rendering.md#MermaidDiagrams), [Plain text writer](../.trame/documents/docs/rendering.md#PlainTextSyntax), [Figures as text](../.trame/documents/docs/rendering.md#TextFigures), [HTML writer](../.trame/documents/docs/rendering.md#HtmlSyntax), [Figures in SVG](../.trame/documents/docs/rendering.md#SvgFigures), [Documents at a terminal](../.trame/documents/docs/rendering.md#AnswersAtATerminal), [Documents in Markdown](../.trame/documents/docs/rendering.md#AnswersInMarkdown), [Documents in JSON](../.trame/std/docs/tooling.md#AnswersInJson), [Style sheets beside the library](../.trame/documents/docs/page.md#SheetsBesideTheLibrary), [gzip, in base64](../.trame/documents/docs/page.md#GzipInBase64), [Plan](../.trame/commands/docs/commands.md#Plan), [Build](../.trame/commands/docs/commands.md#Build), [Snapshot](../.trame/commands/docs/commands.md#Snapshot), [View](../.trame/commands/docs/commands.md#View), [Payload](../.trame/commands/docs/commands.md#Payload), [Export](../.trame/commands/docs/commands.md#Export), [Dev](../.trame/commands/docs/commands.md#Dev), [Coverage](../.trame/commands/docs/commands.md#Coverage), [Commands run in the engine](../.trame/std/docs/tooling.md#CommandsInTheEngine), [The project the engine prepared](../.trame/std/docs/engine.md#ProjectInTheEngine), [The machine's files](../.trame/std/docs/tooling.md#MachineFiles), [The machine's clock](../.trame/std/docs/running.md#MachineClock), [The machine's timers](../.trame/std/docs/running.md#MachineTimers), [A server of Node.js](../.trame/std/docs/running.md#NodeHttpServing), [The standard output](../.trame/std/docs/running.md#StandardOutput), [Read by the engine](../.trame/std/docs/engine.md#ReadByTheEngine)
- Takes: [The commands on a machine](../.trame/commands/docs/compositions.md#CommandsOnAMachine)
- In: [A machine](sdlc.md#Machine)
- Applies: [Taken from the libraries](taken.md#TakenFromTheLibraries)

<a id="PageTaken"></a>

### What the libraries offer, taken: ThePageInABrowser

`PageTaken` · `src/taken.ts:34` · status: **unknown**

Taken whole in Browser, written by trame init.

In [Browser](architecture.md#Browser):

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

- Decided by: ghalaax
- Chooses: [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage), [The browser loads the page](../.trame/std/docs/platform.md#BrowserLoading), [The browser's window](../.trame/documents/docs/browser.md#BrowserWindow), [Local storage](../.trame/documents/docs/browser.md#BrowserMemory), [The globals of the page, and trame dev](../.trame/documents/docs/browser.md#BrowserFeed), [Amendments sent to trame dev](../.trame/documents/docs/browser.md#BrowserAmendments), [Evidence sent to trame dev](../.trame/documents/docs/browser.md#BrowserEvidence), [The browser's gzip](../.trame/documents/docs/browser.md#BrowserDecompression)
- Takes: [The page in a browser](../.trame/documents/docs/compositions.md#ThePageInABrowser)
- In: [Browser](architecture.md#Browser)
- Applies: [Taken from the libraries](taken.md#TakenFromTheLibraries)
