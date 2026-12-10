# Technical choices

*What answers each port in each environment on 10 December 2026: a technical choice says what it chooses, where, the patterns it follows, why, and what it rejected. The code that uses a port never names what answers it.*

> **8 technical choices for 31 ports, in 4 environments**

| Port | Test | On the machine | Local | Browser |
|---|---|---|---|---|
| [Signatures](seals.md#Signatures) | [Attribution](seals.md#Attribution), [Signed by SSH key](seals.md#SshSignatures) | — | — | — |
| [The checks of seals](seals.md#SealChecks) | [Attribution, checked](seals.md#AttributionCheck), [SSH signatures, checked](seals.md#SshSignatureCheck) | — | — | — |
| [The key at hand](seals.md#SigningKeys) | [The key at hand, in memory](seals.md#KeyInMemory) | [Git's key for signing](seals.md#GitSigningKey) | — | — |
| [The key a scenario gives](seals.md#KeysKept) | [The key at hand, in memory](seals.md#KeyInMemory) | — | — | — |
| [Window of the page](../.trame/documents/docs/browser.md#PageWindow) | — | — | — | [The browser's window](../.trame/documents/docs/browser.md#BrowserWindow) |
| [Memory of the page](../.trame/documents/docs/browser.md#PageMemory) | — | — | — | [Local storage](../.trame/documents/docs/browser.md#BrowserMemory) |
| [Feed of the graph](../.trame/documents/docs/browser.md#GraphFeed) | — | — | — | [The globals of the page, and trame dev](../.trame/documents/docs/browser.md#BrowserFeed) |
| [Amendments from the page](../.trame/documents/docs/browser.md#PageAmendments) | — | — | — | [Amendments sent to trame dev](../.trame/documents/docs/browser.md#BrowserAmendments) |
| [Evidence from the page](../.trame/documents/docs/browser.md#PageEvidence) | — | — | — | [Evidence sent to trame dev](../.trame/documents/docs/browser.md#BrowserEvidence) |
| [Decompression](../.trame/documents/docs/browser.md#Decompression) | — | — | — | [The browser's gzip](../.trame/documents/docs/browser.md#BrowserDecompression) |
| [The language of the documents](../.trame/documents/docs/language.md#DocumentLanguage) | — | — | [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage) | [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage) |
| [Packing the graph](../.trame/documents/docs/page.md#GraphPacking) | — | — | [gzip, in base64](../.trame/documents/docs/page.md#GzipInBase64) | — |
| [The page's style sheets](../.trame/documents/docs/page.md#PageSheets) | — | — | [Style sheets beside the library](../.trame/documents/docs/page.md#SheetsBesideTheLibrary) | — |
| [Syntax of the documents written as files](../.trame/documents/docs/rendering.md#FileSyntax) | — | — | [Markdown writer](../.trame/documents/docs/rendering.md#MarkdownSyntax) | — |
| [Syntax of the terminal](../.trame/documents/docs/rendering.md#TerminalSyntax) | — | — | [Plain text writer](../.trame/documents/docs/rendering.md#PlainTextSyntax) | — |
| [Figures of the documents written as files](../.trame/documents/docs/rendering.md#FileFigures) | — | — | [Mermaid diagrams](../.trame/documents/docs/rendering.md#MermaidDiagrams) | — |
| [Figures of the terminal](../.trame/documents/docs/rendering.md#TerminalFigures) | — | — | [Figures as text](../.trame/documents/docs/rendering.md#TextFigures) | — |
| [Syntax of the page](../.trame/documents/docs/rendering.md#PageSyntax) | — | — | [HTML writer](../.trame/documents/docs/rendering.md#HtmlSyntax) | — |
| [Figures of the page](../.trame/documents/docs/rendering.md#PageFigures) | — | — | [Figures in SVG](../.trame/documents/docs/rendering.md#SvgFigures) | — |
| [Hardening](../.trame/judgment/docs/hardening.md#Hardening) | [As the language says](../.trame/judgment/docs/hardening.md#AsTheLanguageSays) | — | — | — |
| [The project at hand](../.trame/std/docs/engine.md#TheProject) | — | — | [The project the engine prepared](../.trame/std/docs/engine.md#ProjectInTheEngine) | — |
| [Reading a language](../.trame/std/docs/engine.md#LanguageReading) | — | — | [Read by the engine](../.trame/std/docs/engine.md#ReadByTheEngine) | — |
| [Loading of a page](../.trame/std/docs/platform.md#PageLoading) | — | — | — | [The browser loads the page](../.trame/std/docs/platform.md#BrowserLoading) |
| [How a pull request is merged](../.trame/std/docs/repository.md#Merging) | — | — | [Merged once it holds, unless people decided](../.trame/std/docs/repository.md#MergedUnlessDecided) | — |
| [The clock](../.trame/std/docs/running.md#TheClock) | — | — | [The machine's clock](../.trame/std/docs/running.md#MachineClock) | — |
| [Timers](../.trame/std/docs/running.md#Waiting) | — | — | [The machine's timers](../.trame/std/docs/running.md#MachineTimers) | — |
| [Serving HTTP](../.trame/std/docs/running.md#HttpServing) | — | — | [A server of Node.js](../.trame/std/docs/running.md#NodeHttpServing) | — |
| [Printing as it goes](../.trame/std/docs/running.md#LinesPrinted) | — | — | [The standard output](../.trame/std/docs/running.md#StandardOutput) | — |
| [Commands of a program](../.trame/std/docs/tooling.md#ProgramCommands) | — | — | [Commands run in the engine](../.trame/std/docs/tooling.md#CommandsInTheEngine) | — |
| [Formats of an answer](../.trame/std/docs/tooling.md#AnswerFormats) | — | — | [Documents at a terminal](../.trame/documents/docs/rendering.md#AnswersAtATerminal), [Documents in Markdown](../.trame/documents/docs/rendering.md#AnswersInMarkdown), [Documents in JSON](../.trame/std/docs/tooling.md#AnswersInJson) | — |
| [Project files](../.trame/std/docs/tooling.md#Files) | — | — | [The machine's files](../.trame/std/docs/tooling.md#MachineFiles) | — |

| Pattern | Status | Followed by |
|---|---|---|
| [Strategy](../.trame/std/docs/patterns.md#Strategy) | **held** | [Judged as the language says](scenarios.md#LanguageJudgment), [The key at hand, in memory](scenarios.md#KeyOfTheScenarios), [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging), [Merged once it holds, unless people decided](../.trame/ci/docs/sdlc.md#OurWayOfMerging), [Played on a small project](../.trame/commands/docs/scenarios.md#PlayedOnASmallProject), [Files in Markdown, the terminal in text](../.trame/commands/docs/scenarios.md#DocumentsAsFiles), [Figures in Mermaid and in text](../.trame/commands/docs/scenarios.md#FiguresOfTheDocuments), [In the language libs/documents decided](../.trame/commands/docs/scenarios.md#DocumentsLanguage), [The page, as a project makes it](../.trame/commands/docs/scenarios.md#PageAsAProjectMakesIt), [Where the small project is, on GitHub](../.trame/commands/docs/scenarios.md#TheSmallProjectPlaced), [Merged once it holds, unless people decided](../.trame/commands/docs/sdlc.md#OurWayOfMerging), [In the language decided](../.trame/documents/docs/compositions.md#DocumentsInTheirLanguage), [Documents in their syntaxes](../.trame/documents/docs/compositions.md#DocumentsInTheirSyntaxes), [The scenarios' language](../.trame/documents/docs/scenarios.md#InTheScenariosLanguage), [Files in Markdown](../.trame/documents/docs/scenarios.md#FilesInMarkdown), [Figures in Mermaid](../.trame/documents/docs/scenarios.md#FiguresInMermaid), [The terminal in text](../.trame/documents/docs/scenarios.md#TerminalInText), [Figures at a terminal, as text](../.trame/documents/docs/scenarios.md#TerminalFiguresAsText), [The page in HTML](../.trame/documents/docs/scenarios.md#PageInHtml), [The page's figures in SVG](../.trame/documents/docs/scenarios.md#PageFiguresDrawn), [Merged once it holds, unless people decided](../.trame/documents/docs/sdlc.md#OurWayOfMerging), [Judged as the language says](../.trame/judgment/docs/scenarios.md#LanguageJudgment), [Judged strictly](../.trame/judgment/docs/scenarios.md#StrictJudgment), [Merged once it holds, unless people decided](../.trame/judgment/docs/sdlc.md#OurWayOfMerging), [In memory](../.trame/std/docs/scenarios.md#InMemory), [Judged as the language says](../.trame/std/docs/scenarios.md#LanguageJudgment), [The scenarios' settings](../.trame/std/docs/scenarios.md#ScenarioSettings), [Each way of merging where it is played](../.trame/std/docs/scenarios.md#ByAPersonPlayed), [Merged when it holds, where it is played](../.trame/std/docs/scenarios.md#WhenItHoldsPlayed), [Merged once it holds, unless people decided](../.trame/std/docs/sdlc.md#OurWayOfMerging) |
| [Adapter](../.trame/std/docs/patterns.md#Adapter) | **held** | [Git's key, read on the machine](scenarios.md#GitsKeyRead), [Compiled by the engine that plays them](../.trame/commands/docs/scenarios.md#CompiledByTheEngine), [The page's files and its reading, as on a machine](../.trame/commands/docs/scenarios.md#PageFilesAsOnAMachine), [Waiting as a person would](../.trame/commands/docs/scenarios.md#WaitingOnTheMachine), [The small project, served](../.trame/commands/docs/scenarios.md#ServedFromTheSmallProject), [The page made on a machine](../.trame/documents/docs/compositions.md#ThePageOnAMachine), [The page in a browser](../.trame/documents/docs/compositions.md#ThePageInABrowser), [Read by the engine](../.trame/documents/docs/scenarios.md#LanguagesRead), [Style sheets read beside the library](../.trame/documents/docs/scenarios.md#SheetsRead), [Sealed by attribution](../.trame/judgment/docs/scenarios.md#SealedInTheScenarios), [Waiting on the machine](../.trame/std/docs/scenarios.md#WaitingAsAPersonWould), [Read by the engine that builds](../.trame/std/docs/scenarios.md#ReadInTheEngine) |
| [Plugin](../.trame/std/docs/patterns.md#Plugin) | **held** | [Sealed as a project would](scenarios.md#SealedInOrder), [Every way checked](scenarios.md#EveryWayChecked), [The small project's history, on GitHub](../.trame/commands/docs/scenarios.md#HistoryOfTheSmallProject), [Answers in every format](../.trame/documents/docs/compositions.md#AnswersInEveryFormat), [The formats of the answers](../.trame/documents/docs/scenarios.md#FormatsOfTheAnswers), [The formats of the scenarios](../.trame/std/docs/scenarios.md#FormatsOfTheScenarios), [The scenarios' history, on GitHub](../.trame/std/docs/scenarios.md#HistoryOfTheScenarios) |

## Signatures · Scenarios

<a id="LanguageJudgment"></a>

### Judged as the language says

`LanguageJudgment` · `src/scenarios.ts:33` · status: **held**

Where the library's build evaluates, it raises nothing.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Hardening](../.trame/judgment/docs/hardening.md#Hardening) | [As the language says](../.trame/judgment/docs/hardening.md#AsTheLanguageSays) | a function |

Context: The library raises nothing the language does not.

- Decided by: trame
- Chooses: [As the language says](../.trame/judgment/docs/hardening.md#AsTheLanguageSays)
- In: [Test](scenarios.md#Test)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [Evidence sealed as its project chooses](product.md#SealedAsChosen)
- Applies: [Played on what a project runs](scenarios.md#PlayedAsAProjectRuns)

<a id="SealedInOrder"></a>

### Sealed as a project would

`SealedInOrder` · `src/scenarios.ts:42` · status: **held**

The SSH way first, attribution after, as a project that signs by key chooses them; both checked.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Signatures](seals.md#Signatures) | [Attribution](seals.md#Attribution) | an implementation |
| [Signatures](seals.md#Signatures) | [Signed by SSH key](seals.md#SshSignatures) | an implementation |

Context: A project chooses its ways in order: the scenarios play the order a project that signs by key would choose.

- Decided by: trame
- Chooses: [Signed by SSH key](seals.md#SshSignatures), [Attribution](seals.md#Attribution)
- In: [Test](scenarios.md#Test)
- Follows: [Plugin](../.trame/std/docs/patterns.md#Plugin)
- Serves: [Evidence sealed as its project chooses](product.md#SealedAsChosen)
- Applies: [Played on what a project runs](scenarios.md#PlayedAsAProjectRuns)

<a id="EveryWayChecked"></a>

### Every way checked

`EveryWayChecked` · `src/scenarios.ts:51` · status: **held**

The checks of each way the library offers.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [The checks of seals](seals.md#SealChecks) | [Attribution, checked](seals.md#AttributionCheck) | an implementation |
| [The checks of seals](seals.md#SealChecks) | [SSH signatures, checked](seals.md#SshSignatureCheck) | an implementation |

Context: The engine knows every way: the scenarios check each one.

- Decided by: trame
- Chooses: [Attribution, checked](seals.md#AttributionCheck), [SSH signatures, checked](seals.md#SshSignatureCheck)
- In: [Test](scenarios.md#Test)
- Follows: [Plugin](../.trame/std/docs/patterns.md#Plugin)
- Serves: [Evidence sealed as its project chooses](product.md#SealedAsChosen)
- Applies: [Played on what a project runs](scenarios.md#PlayedAsAProjectRuns)

<a id="KeyOfTheScenarios"></a>

### The key at hand, in memory

`KeyOfTheScenarios` · `src/scenarios.ts:60` · status: **held**

In the scenarios, the key at hand is the one a scenario gives.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [The key a scenario gives](seals.md#KeysKept), [The key at hand](seals.md#SigningKeys) | [The key at hand, in memory](seals.md#KeyInMemory) | a function |

Context: Signing for real takes ssh-keygen and a person's key: the scenarios say which key is at hand.

- Decided by: trame
- Chooses: [The key at hand, in memory](seals.md#KeyInMemory)
- In: [Test](scenarios.md#Test)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [Evidence sealed as its project chooses](product.md#SealedAsChosen)
- Applies: [Played on what a project runs](scenarios.md#PlayedAsAProjectRuns)

<a id="GitsKeyRead"></a>

### Git's key, read on the machine

`GitsKeyRead` · `src/scenarios.ts:155` · status: **held**

Where the scenarios read the machine, the key at hand is git's.

In [On the machine](scenarios.md#OnTheMachine):

| Port | Answered by | Which is |
|---|---|---|
| [The key at hand](seals.md#SigningKeys) | [Git's key for signing](seals.md#GitSigningKey) | an implementation |

Context: What git says of the key it signs with differs from one machine to the next: the scenario reads it as it is.

- Decided by: trame
- Chooses: [Git's key for signing](seals.md#GitSigningKey)
- In: [On the machine](scenarios.md#OnTheMachine)
- Follows: [Adapter](../.trame/std/docs/patterns.md#Adapter)
- Serves: [Evidence sealed as its project chooses](product.md#SealedAsChosen)
- Applies: [Played on what a project runs](scenarios.md#PlayedAsAProjectRuns)

## Signatures · SDLC

<a id="OurWayOfMerging"></a>

### Merged once it holds, unless people decided

`OurWayOfMerging` · `src/sdlc.ts:95` · status: **held**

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

## Signatures · What it takes

<a id="CommandsTaken"></a>

### What the libraries offer, taken: CommandsOnAMachine

`CommandsTaken` · `src/taken.ts:26` · status: **held**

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

`PageTaken` · `src/taken.ts:32` · status: **held**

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
