# Technical choices

*What answers each port in each environment on 19 December 2026: a technical choice says what it chooses, where, the patterns it follows, why, and what it rejected. The code that uses a port never names what answers it.*

> **19 technical choices for 30 ports, in 3 environments**

| Port | Test | Local | Browser |
|---|---|---|---|
| [Window of the page](browser.md#PageWindow) | — | — | [The browser's window](browser.md#BrowserWindow) |
| [Memory of the page](browser.md#PageMemory) | — | — | [Local storage](browser.md#BrowserMemory) |
| [Feed of the graph](browser.md#GraphFeed) | — | — | [The globals of the page, and trame dev](browser.md#BrowserFeed) |
| [Amendments from the page](browser.md#PageAmendments) | — | — | [Amendments sent to trame dev](browser.md#BrowserAmendments) |
| [Evidence from the page](browser.md#PageEvidence) | — | — | [Evidence sent to trame dev](browser.md#BrowserEvidence) |
| [Decompression](browser.md#Decompression) | — | — | [The browser's gzip](browser.md#BrowserDecompression) |
| [The language of the documents](language.md#DocumentLanguage) | [In the language decided](language.md#InTheDecidedLanguage) | [In the language decided](language.md#InTheDecidedLanguage) | [In the language decided](language.md#InTheDecidedLanguage) |
| [Packing the graph](page.md#GraphPacking) | — | [gzip, in base64](page.md#GzipInBase64) | — |
| [The page's style sheets](page.md#PageSheets) | [Style sheets beside the library](page.md#SheetsBesideTheLibrary) | [Style sheets beside the library](page.md#SheetsBesideTheLibrary) | — |
| [Syntax of the documents written as files](rendering.md#FileSyntax) | [Markdown writer](rendering.md#MarkdownSyntax) | [Markdown writer](rendering.md#MarkdownSyntax) | — |
| [Syntax of the terminal](rendering.md#TerminalSyntax) | [Plain text writer](rendering.md#PlainTextSyntax) | [Plain text writer](rendering.md#PlainTextSyntax) | — |
| [Figures of the documents written as files](rendering.md#FileFigures) | [Mermaid diagrams](rendering.md#MermaidDiagrams) | [Mermaid diagrams](rendering.md#MermaidDiagrams) | — |
| [Figures of the terminal](rendering.md#TerminalFigures) | [Figures as text](rendering.md#TextFigures) | [Figures as text](rendering.md#TextFigures) | — |
| [Syntax of the page](rendering.md#PageSyntax) | [HTML writer](rendering.md#HtmlSyntax) | [HTML writer](rendering.md#HtmlSyntax) | — |
| [Figures of the page](rendering.md#PageFigures) | [Figures in SVG](rendering.md#SvgFigures) | [Figures in SVG](rendering.md#SvgFigures) | — |
| [The versions a project froze](../.trame/npm/docs/publication.md#FrozenVersions) | — | [A library's releases](../.trame/npm/docs/publication.md#ReleasesOfALibrary) | — |
| [The names on npm](../.trame/npm/docs/registry.md#NpmNames) | — | [Trame's names](../.trame/npm/docs/registry.md#NamesOfTrame) | — |
| [npm's command line](../.trame/npm/docs/registry.md#NpmCli) | — | [npm on the machine](../.trame/npm/docs/registry.md#NpmOnTheMachine) | — |
| [The project at hand](../.trame/std/docs/engine.md#TheProject) | — | [The project the engine prepared](../.trame/std/docs/engine.md#ProjectInTheEngine) | — |
| [Reading a language](../.trame/std/docs/engine.md#LanguageReading) | [Read by the engine](../.trame/std/docs/engine.md#ReadByTheEngine) | [Read by the engine](../.trame/std/docs/engine.md#ReadByTheEngine) | — |
| [Loading of a page](../.trame/std/docs/platform.md#PageLoading) | — | — | [The browser loads the page](../.trame/std/docs/platform.md#BrowserLoading) |
| [How a pull request is merged](../.trame/std/docs/repository.md#Merging) | — | [Merged once it holds, unless people decided](../.trame/std/docs/repository.md#MergedUnlessDecided) | — |
| [The clock](../.trame/std/docs/running.md#TheClock) | — | [The machine's clock](../.trame/std/docs/running.md#MachineClock) | — |
| [Timers](../.trame/std/docs/running.md#Waiting) | — | [The machine's timers](../.trame/std/docs/running.md#MachineTimers) | — |
| [Serving HTTP](../.trame/std/docs/running.md#HttpServing) | — | [A server of Node.js](../.trame/std/docs/running.md#NodeHttpServing) | — |
| [Printing as it goes](../.trame/std/docs/running.md#LinesPrinted) | — | [The standard output](../.trame/std/docs/running.md#StandardOutput) | — |
| [Commands of a program](../.trame/std/docs/tooling.md#ProgramCommands) | — | [Commands run in the engine](../.trame/std/docs/tooling.md#CommandsInTheEngine) | — |
| [Formats of an answer](../.trame/std/docs/tooling.md#AnswerFormats) | [Documents at a terminal](rendering.md#AnswersAtATerminal), [Documents in Markdown](rendering.md#AnswersInMarkdown) | [Documents at a terminal](rendering.md#AnswersAtATerminal), [Documents in Markdown](rendering.md#AnswersInMarkdown), [Documents in JSON](../.trame/std/docs/tooling.md#AnswersInJson) | — |
| [Project files](../.trame/std/docs/tooling.md#Files) | — | [The machine's files](../.trame/std/docs/tooling.md#MachineFiles) | — |
| [The sources of each origin](../.trame/std/docs/tooling.md#OriginSources) | — | [Packages from npm](../.trame/npm/docs/registry.md#NpmRegistry) | — |

| Pattern | Status | Followed by |
|---|---|---|
| [Strategy](../.trame/std/docs/patterns.md#Strategy) | **held** | [In the language decided](compositions.md#DocumentsInTheirLanguage), [Documents in their syntaxes](compositions.md#DocumentsInTheirSyntaxes), [The scenarios' language](scenarios.md#InTheScenariosLanguage), [Files in Markdown](scenarios.md#FilesInMarkdown), [Figures in Mermaid](scenarios.md#FiguresInMermaid), [The terminal in text](scenarios.md#TerminalInText), [Figures at a terminal, as text](scenarios.md#TerminalFiguresAsText), [The page in HTML](scenarios.md#PageInHtml), [The page's figures in SVG](scenarios.md#PageFiguresDrawn), [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging), [Played on a small project](../.trame/commands/docs/scenarios.md#PlayedOnASmallProject), [Files in Markdown, the terminal in text](../.trame/commands/docs/scenarios.md#DocumentsAsFiles), [Figures in Mermaid and in text](../.trame/commands/docs/scenarios.md#FiguresOfTheDocuments), [In the language libs/documents decided](../.trame/commands/docs/scenarios.md#DocumentsLanguage), [The page, as a project makes it](../.trame/commands/docs/scenarios.md#PageAsAProjectMakesIt), [Where the small project is, on GitHub](../.trame/commands/docs/scenarios.md#TheSmallProjectPlaced), [Judged as the language says](../.trame/judgment/docs/scenarios.md#LanguageJudgment), [Judged strictly](../.trame/judgment/docs/scenarios.md#StrictJudgment), [npm, in memory](../.trame/npm/docs/scenarios.md#NpmOfTheScenarios), [Played on the small project](../.trame/npm/docs/scenarios.md#PlayedOnTheReleasedProject), [The repository's projects, run in memory](../.trame/npm/docs/scenarios.md#RepositoryInMemory), [In memory](../.trame/std/docs/scenarios.md#InMemory), [The scenarios' settings](../.trame/std/docs/scenarios.md#ScenarioSettings), [Each way of merging where it is played](../.trame/std/docs/scenarios.md#ByAPersonPlayed), [Merged when it holds, where it is played](../.trame/std/docs/scenarios.md#WhenItHoldsPlayed) |
| [Adapter](../.trame/std/docs/patterns.md#Adapter) | **held** | [The page made on a machine](compositions.md#ThePageOnAMachine), [The page in a browser](compositions.md#ThePageInABrowser), [Read by the engine](scenarios.md#LanguagesRead), [Style sheets read beside the library](scenarios.md#SheetsRead), [Compiled by the engine that plays them](../.trame/commands/docs/scenarios.md#CompiledByTheEngine), [The page's files and its reading, as on a machine](../.trame/commands/docs/scenarios.md#PageFilesAsOnAMachine), [Waiting as a person would](../.trame/commands/docs/scenarios.md#WaitingOnTheMachine), [The small project, served](../.trame/commands/docs/scenarios.md#ServedFromTheSmallProject), [The command, on a real graph](../.trame/npm/docs/scenarios.md#CompiledByTheEngine), [Waiting on the machine](../.trame/std/docs/scenarios.md#WaitingAsAPersonWould), [Read by the engine that builds](../.trame/std/docs/scenarios.md#ReadInTheEngine) |
| [Bridge](../.trame/std/docs/patterns.md#Bridge) | **held** | [Files in Markdown](scenarios.md#FilesInMarkdown), [The terminal in text](scenarios.md#TerminalInText), [The page in HTML](scenarios.md#PageInHtml), [Files in Markdown, the terminal in text](../.trame/commands/docs/scenarios.md#DocumentsAsFiles) |
| [Plugin](../.trame/std/docs/patterns.md#Plugin) | **held** | [Answers in every format](compositions.md#AnswersInEveryFormat), [The formats of the answers](scenarios.md#FormatsOfTheAnswers), [The small project's history, on GitHub](../.trame/commands/docs/scenarios.md#HistoryOfTheSmallProject), [npm's source, the one origin of the scenarios](../.trame/npm/docs/scenarios.md#NpmSourceOfTheScenarios), [The formats of the scenarios](../.trame/std/docs/scenarios.md#FormatsOfTheScenarios), [The scenarios' history, on GitHub](../.trame/std/docs/scenarios.md#HistoryOfTheScenarios) |

## Documents · Compositions

<a id="DocumentsInTheirLanguage"></a>

### In the language decided

`DocumentsInTheirLanguage` · `src/compositions.ts:24`

The documents speak the language the library decided, wherever they are written or shown.

A composition offered: it names no environment, and holds where a choice takes it.

| Port | Answered by | Which is |
|---|---|---|
| [The language of the documents](language.md#DocumentLanguage) | [In the language decided](language.md#InTheDecidedLanguage) | a function |

Context: The views speak one language, which the library decides: every project writes and shows its documents in it.

- Decided by: trame
- Chooses: [In the language decided](language.md#InTheDecidedLanguage)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [Documents rendered once, for every project](product.md#RenderedOnce)
- Taken by: [Documents in their syntaxes](compositions.md#DocumentsInTheirSyntaxes), [The page in a browser](compositions.md#ThePageInABrowser)
- Applies: [The documents' choices, taken whole](compositions.md#DocumentsTakenWhole)

<a id="DocumentsInTheirSyntaxes"></a>

### Documents in their syntaxes

`DocumentsInTheirSyntaxes` · `src/compositions.ts:37`

The documents written as files are Markdown with Mermaid figures, at a terminal plain text with figures as text, in a page HTML with figures in SVG; all in the language decided.

A composition offered: it names no environment, and holds where a choice takes it.

Takes [In the language decided](compositions.md#DocumentsInTheirLanguage), and what it chooses:

| Port | Answered by | Which is |
|---|---|---|
| [The language of the documents](language.md#DocumentLanguage) | [In the language decided](language.md#InTheDecidedLanguage) | a function |
| [Syntax of the page](rendering.md#PageSyntax) | [HTML writer](rendering.md#HtmlSyntax) | a function |
| [Syntax of the documents written as files](rendering.md#FileSyntax) | [Markdown writer](rendering.md#MarkdownSyntax) | a function |
| [Figures of the documents written as files](rendering.md#FileFigures) | [Mermaid diagrams](rendering.md#MermaidDiagrams) | a function |
| [Syntax of the terminal](rendering.md#TerminalSyntax) | [Plain text writer](rendering.md#PlainTextSyntax) | a function |
| [Figures of the page](rendering.md#PageFigures) | [Figures in SVG](rendering.md#SvgFigures) | a function |
| [Figures of the terminal](rendering.md#TerminalFigures) | [Figures as text](rendering.md#TextFigures) | a function |

Context: A document is read in a file, at a terminal and in a page: one renderer writes it in the syntax of each place, which a project chooses.

| Rejected | Why |
|---|---|
| Another syntax for files | Markdown is what a repository shows, and Mermaid what it draws, without a tool of their own |

- Decided by: trame
- Chooses: [In the language decided](language.md#InTheDecidedLanguage), [Markdown writer](rendering.md#MarkdownSyntax), [Mermaid diagrams](rendering.md#MermaidDiagrams), [Plain text writer](rendering.md#PlainTextSyntax), [Figures as text](rendering.md#TextFigures), [HTML writer](rendering.md#HtmlSyntax), [Figures in SVG](rendering.md#SvgFigures)
- Takes: [In the language decided](compositions.md#DocumentsInTheirLanguage)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [Documents rendered once, for every project](product.md#RenderedOnce)
- Taken by: [The commands on a machine](../.trame/commands/docs/compositions.md#CommandsOnAMachine)
- Applies: [The documents' choices, taken whole](compositions.md#DocumentsTakenWhole)

<a id="AnswersInEveryFormat"></a>

### Answers in every format

`AnswersInEveryFormat` · `src/compositions.ts:52`

What a command answers in documents is written as text at the terminal unless its line names another format: Markdown, with where each card is, or JSON, the intermediate format.

A composition offered: it names no environment, and holds where a choice takes it.

| Port | Answered by | Which is |
|---|---|---|
| [Formats of an answer](../.trame/std/docs/tooling.md#AnswerFormats) | [Documents at a terminal](rendering.md#AnswersAtATerminal) | a function |
| [Formats of an answer](../.trame/std/docs/tooling.md#AnswerFormats) | [Documents in Markdown](rendering.md#AnswersInMarkdown) | a function |
| [Formats of an answer](../.trame/std/docs/tooling.md#AnswerFormats) | [Documents in JSON](../.trame/std/docs/tooling.md#AnswersInJson) | a function |

Context: --format is an option of every command (std's): a project offers the formats, its default first.

- Decided by: trame
- Chooses: [Documents at a terminal](rendering.md#AnswersAtATerminal), [Documents in Markdown](rendering.md#AnswersInMarkdown), [Documents in JSON](../.trame/std/docs/tooling.md#AnswersInJson)
- Follows: [Plugin](../.trame/std/docs/patterns.md#Plugin)
- Serves: [Documents rendered once, for every project](product.md#RenderedOnce)
- Taken by: [The commands on a machine](../.trame/commands/docs/compositions.md#CommandsOnAMachine)
- Applies: [The documents' choices, taken whole](compositions.md#DocumentsTakenWhole)

<a id="ThePageOnAMachine"></a>

### The page made on a machine

`ThePageOnAMachine` · `src/compositions.ts:65`

Where a page is made, its style sheets are read beside the library, which its versions carry, and the graph it carries is packed with gzip, as the browser unpacks it.

A composition offered: it names no environment, and holds where a choice takes it.

| Port | Answered by | Which is |
|---|---|---|
| [Packing the graph](page.md#GraphPacking) | [gzip, in base64](page.md#GzipInBase64) | an implementation |
| [The page's style sheets](page.md#PageSheets) | [Style sheets beside the library](page.md#SheetsBesideTheLibrary) | an implementation |

Context: The page's style sheets are files of the library; the graph a page carries is packed as every browser unpacks it.

- Decided by: trame
- Chooses: [Style sheets beside the library](page.md#SheetsBesideTheLibrary), [gzip, in base64](page.md#GzipInBase64)
- Follows: [Adapter](../.trame/std/docs/patterns.md#Adapter)
- Serves: [A graph shown in a page, for every project](product.md#ShownInAPage)
- Taken by: [The commands on a machine](../.trame/commands/docs/compositions.md#CommandsOnAMachine)
- Applies: [The documents' choices, taken whole](compositions.md#DocumentsTakenWhole)

<a id="ThePageInABrowser"></a>

### The page in a browser

`ThePageInABrowser` · `src/compositions.ts:79`

What the page's program needs in a browser: the browser loads it, writes in its window, keeps the person's place, receives the graph and makes it whole again, sends what the page amends and the evidence a person gives; and the documents speak the language decided.

A composition offered: it names no environment, and holds where a choice takes it.

Takes [In the language decided](compositions.md#DocumentsInTheirLanguage), and what it chooses:

| Port | Answered by | Which is |
|---|---|---|
| [Amendments from the page](browser.md#PageAmendments) | [Amendments sent to trame dev](browser.md#BrowserAmendments) | an implementation |
| [Decompression](browser.md#Decompression) | [The browser's gzip](browser.md#BrowserDecompression) | an implementation |
| [Evidence from the page](browser.md#PageEvidence) | [Evidence sent to trame dev](browser.md#BrowserEvidence) | an implementation |
| [Feed of the graph](browser.md#GraphFeed) | [The globals of the page, and trame dev](browser.md#BrowserFeed) | an implementation |
| [Memory of the page](browser.md#PageMemory) | [Local storage](browser.md#BrowserMemory) | an implementation |
| [Window of the page](browser.md#PageWindow) | [The browser's window](browser.md#BrowserWindow) | an implementation |
| [The language of the documents](language.md#DocumentLanguage) | [In the language decided](language.md#InTheDecidedLanguage) | a function |
| [Loading of a page](../.trame/std/docs/platform.md#PageLoading) | [The browser loads the page](../.trame/std/docs/platform.md#BrowserLoading) | an implementation |

Context: A project assembles the library's page for its own environment of a browser: what the program asks of the browser is what every browser has.

Consequences: The browser's globals appear only in these implementations.

| Rejected | Why |
|---|---|
| A framework for the page | a dependency, and its own way of writing the page, for a page that writes HTML strings and listens to a few events |
| Libraries for storage and decompression | every browser the page targets has local storage and gzip |

- Decided by: trame
- Chooses: [In the language decided](language.md#InTheDecidedLanguage), [The browser loads the page](../.trame/std/docs/platform.md#BrowserLoading), [The browser's window](browser.md#BrowserWindow), [Local storage](browser.md#BrowserMemory), [The globals of the page, and trame dev](browser.md#BrowserFeed), [Amendments sent to trame dev](browser.md#BrowserAmendments), [Evidence sent to trame dev](browser.md#BrowserEvidence), [The browser's gzip](browser.md#BrowserDecompression)
- Takes: [In the language decided](compositions.md#DocumentsInTheirLanguage)
- Follows: [Adapter](../.trame/std/docs/patterns.md#Adapter)
- Serves: [A graph shown in a page, for every project](product.md#ShownInAPage)
- Applies: [The documents' choices, taken whole](compositions.md#DocumentsTakenWhole)
- Taken by: [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken)

## Documents · Scenarios

<a id="InTheScenariosLanguage"></a>

### The scenarios' language

`InTheScenariosLanguage` · `src/scenarios.ts:38` · status: **held**

In the library's scenarios, the documents are written in the language the library decided, as in every project.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [The language of the documents](language.md#DocumentLanguage) | [In the language decided](language.md#InTheDecidedLanguage) | a function |

Context: The documents speak the views' language, which the library decides: its scenarios write in it as every project does.

- Decided by: trame
- Chooses: [In the language decided](language.md#InTheDecidedLanguage)
- In: [Test](scenarios.md#Test)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [Documents rendered once, for every project](product.md#RenderedOnce)
- Applies: [The scenarios render as a project does](scenarios.md#HowTheScenariosRender)

<a id="FilesInMarkdown"></a>

### Files in Markdown

`FilesInMarkdown` · `src/scenarios.ts:123` · status: **held**

In the library's scenarios, the documents written as files are in Markdown, as a project chooses them.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Syntax of the documents written as files](rendering.md#FileSyntax) | [Markdown writer](rendering.md#MarkdownSyntax) | a function |

Context: The scenarios play the syntax of files the library offers.

- Decided by: trame
- Chooses: [Markdown writer](rendering.md#MarkdownSyntax)
- In: [Test](scenarios.md#Test)
- Follows: [Bridge](../.trame/std/docs/patterns.md#Bridge), [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [Documents rendered once, for every project](product.md#RenderedOnce)
- Applies: [The scenarios render as a project does](scenarios.md#HowTheScenariosRender)

<a id="FiguresInMermaid"></a>

### Figures in Mermaid

`FiguresInMermaid` · `src/scenarios.ts:136` · status: **held**

In the library's scenarios, the figures of the files are Mermaid diagrams.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Figures of the documents written as files](rendering.md#FileFigures) | [Mermaid diagrams](rendering.md#MermaidDiagrams) | a function |

Context: The scenarios play the figures of files the library offers.

- Decided by: trame
- Chooses: [Mermaid diagrams](rendering.md#MermaidDiagrams)
- In: [Test](scenarios.md#Test)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [Documents rendered once, for every project](product.md#RenderedOnce)
- Applies: [The scenarios render as a project does](scenarios.md#HowTheScenariosRender)

<a id="TerminalInText"></a>

### The terminal in text

`TerminalInText` · `src/scenarios.ts:149` · status: **held**

In the library's scenarios, what a terminal prints is plain text.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Syntax of the terminal](rendering.md#TerminalSyntax) | [Plain text writer](rendering.md#PlainTextSyntax) | a function |

Context: The scenarios play the syntax of the terminal the library offers.

- Decided by: trame
- Chooses: [Plain text writer](rendering.md#PlainTextSyntax)
- In: [Test](scenarios.md#Test)
- Follows: [Bridge](../.trame/std/docs/patterns.md#Bridge), [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [Documents rendered once, for every project](product.md#RenderedOnce)
- Applies: [The scenarios render as a project does](scenarios.md#HowTheScenariosRender)

<a id="TerminalFiguresAsText"></a>

### Figures at a terminal, as text

`TerminalFiguresAsText` · `src/scenarios.ts:162` · status: **held**

In the library's scenarios, a figure printed at a terminal is drawn in lines of text.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Figures of the terminal](rendering.md#TerminalFigures) | [Figures as text](rendering.md#TextFigures) | a function |

Context: The scenarios play the figures of the terminal the library offers.

- Decided by: trame
- Chooses: [Figures as text](rendering.md#TextFigures)
- In: [Test](scenarios.md#Test)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [Documents rendered once, for every project](product.md#RenderedOnce)
- Applies: [The scenarios render as a project does](scenarios.md#HowTheScenariosRender)

<a id="LanguagesRead"></a>

### Read by the engine

`LanguagesRead` · `src/scenarios.ts:175` · status: **held**

Where the library's build evaluates, the HTML its syntax elements write is read back by the engine that builds it.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Reading a language](../.trame/std/docs/engine.md#LanguageReading) | [Read by the engine](../.trame/std/docs/engine.md#ReadByTheEngine) | an implementation |

Context: Reading a language is the engine's: the grammar and its reader are the engine's packages, which no library carries.

- Decided by: trame
- Chooses: [Read by the engine](../.trame/std/docs/engine.md#ReadByTheEngine)
- In: [Test](scenarios.md#Test)
- Follows: [Adapter](../.trame/std/docs/patterns.md#Adapter)
- Serves: [Documents rendered once, for every project](product.md#RenderedOnce)
- Applies: [The scenarios render as a project does](scenarios.md#HowTheScenariosRender)

<a id="FormatsOfTheAnswers"></a>

### The formats of the answers

`FormatsOfTheAnswers` · `src/scenarios.ts:360` · status: **held**

In the library's scenarios, the documents a command answers are printed as text first, written in Markdown on demand.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Formats of an answer](../.trame/std/docs/tooling.md#AnswerFormats) | [Documents at a terminal](rendering.md#AnswersAtATerminal) | a function |
| [Formats of an answer](../.trame/std/docs/tooling.md#AnswerFormats) | [Documents in Markdown](rendering.md#AnswersInMarkdown) | a function |

Context: The scenarios play the formats of std's answers the library offers, in the order a project chooses them.

- Decided by: trame
- Chooses: [Documents at a terminal](rendering.md#AnswersAtATerminal), [Documents in Markdown](rendering.md#AnswersInMarkdown)
- In: [Test](scenarios.md#Test)
- Follows: [Plugin](../.trame/std/docs/patterns.md#Plugin)
- Serves: [Documents rendered once, for every project](product.md#RenderedOnce)
- Applies: [The scenarios render as a project does](scenarios.md#HowTheScenariosRender)

<a id="PageInHtml"></a>

### The page in HTML

`PageInHtml` · `src/scenarios.ts:395` · status: **held**

In the library's scenarios, a document in the page is written in HTML, as a project chooses it.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Syntax of the page](rendering.md#PageSyntax) | [HTML writer](rendering.md#HtmlSyntax) | a function |

Context: The scenarios play the syntax of the page the library offers.

- Decided by: trame
- Chooses: [HTML writer](rendering.md#HtmlSyntax)
- In: [Test](scenarios.md#Test)
- Follows: [Bridge](../.trame/std/docs/patterns.md#Bridge), [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [A graph shown in a page, for every project](product.md#ShownInAPage)
- Applies: [The scenarios render as a project does](scenarios.md#HowTheScenariosRender)

<a id="PageFiguresDrawn"></a>

### The page's figures in SVG

`PageFiguresDrawn` · `src/scenarios.ts:408` · status: **held**

In the library's scenarios, a figure in the page is drawn in SVG.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Figures of the page](rendering.md#PageFigures) | [Figures in SVG](rendering.md#SvgFigures) | a function |

Context: The scenarios play the figures of the page the library offers.

- Decided by: trame
- Chooses: [Figures in SVG](rendering.md#SvgFigures)
- In: [Test](scenarios.md#Test)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [A graph shown in a page, for every project](product.md#ShownInAPage)
- Applies: [The scenarios render as a project does](scenarios.md#HowTheScenariosRender)

<a id="SheetsRead"></a>

### Style sheets read beside the library

`SheetsRead` · `src/scenarios.ts:421` · status: **held**

In the library's scenarios, the page's style sheets are read where the library's sources keep them.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [The page's style sheets](page.md#PageSheets) | [Style sheets beside the library](page.md#SheetsBesideTheLibrary) | an implementation |

Context: The style sheets are files of the library, which its versions carry.

- Decided by: trame
- Chooses: [Style sheets beside the library](page.md#SheetsBesideTheLibrary)
- In: [Test](scenarios.md#Test)
- Follows: [Adapter](../.trame/std/docs/patterns.md#Adapter)
- Serves: [A graph shown in a page, for every project](product.md#ShownInAPage)
- Applies: [The scenarios render as a project does](scenarios.md#HowTheScenariosRender)

## Documents · SDLC

<a id="OurWayOfMerging"></a>

### Merged once it holds, unless people decided

`OurWayOfMerging` · `src/sdlc.ts:104` · status: **held**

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

## Documents · What it takes

<a id="CommandsTaken"></a>

### What the libraries offer, taken: CommandsOnAMachine

`CommandsTaken` · `src/taken.ts:35` · status: **held**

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
| [The language of the documents](language.md#DocumentLanguage) | [In the language decided](language.md#InTheDecidedLanguage) | a function |
| [Packing the graph](page.md#GraphPacking) | [gzip, in base64](page.md#GzipInBase64) | an implementation |
| [The page's style sheets](page.md#PageSheets) | [Style sheets beside the library](page.md#SheetsBesideTheLibrary) | an implementation |
| [Formats of an answer](../.trame/std/docs/tooling.md#AnswerFormats) | [Documents at a terminal](rendering.md#AnswersAtATerminal) | a function |
| [Formats of an answer](../.trame/std/docs/tooling.md#AnswerFormats) | [Documents in Markdown](rendering.md#AnswersInMarkdown) | a function |
| [Syntax of the page](rendering.md#PageSyntax) | [HTML writer](rendering.md#HtmlSyntax) | a function |
| [Syntax of the documents written as files](rendering.md#FileSyntax) | [Markdown writer](rendering.md#MarkdownSyntax) | a function |
| [Figures of the documents written as files](rendering.md#FileFigures) | [Mermaid diagrams](rendering.md#MermaidDiagrams) | a function |
| [Syntax of the terminal](rendering.md#TerminalSyntax) | [Plain text writer](rendering.md#PlainTextSyntax) | a function |
| [Figures of the page](rendering.md#PageFigures) | [Figures in SVG](rendering.md#SvgFigures) | a function |
| [Figures of the terminal](rendering.md#TerminalFigures) | [Figures as text](rendering.md#TextFigures) | a function |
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
- Chooses: [In the language decided](language.md#InTheDecidedLanguage), [Markdown writer](rendering.md#MarkdownSyntax), [Mermaid diagrams](rendering.md#MermaidDiagrams), [Plain text writer](rendering.md#PlainTextSyntax), [Figures as text](rendering.md#TextFigures), [HTML writer](rendering.md#HtmlSyntax), [Figures in SVG](rendering.md#SvgFigures), [Documents at a terminal](rendering.md#AnswersAtATerminal), [Documents in Markdown](rendering.md#AnswersInMarkdown), [Documents in JSON](../.trame/std/docs/tooling.md#AnswersInJson), [Style sheets beside the library](page.md#SheetsBesideTheLibrary), [gzip, in base64](page.md#GzipInBase64), [Plan](../.trame/commands/docs/commands.md#Plan), [Build](../.trame/commands/docs/commands.md#Build), [Snapshot](../.trame/commands/docs/commands.md#Snapshot), [View](../.trame/commands/docs/commands.md#View), [Payload](../.trame/commands/docs/commands.md#Payload), [Export](../.trame/commands/docs/commands.md#Export), [Dev](../.trame/commands/docs/commands.md#Dev), [Coverage](../.trame/commands/docs/commands.md#Coverage), [Commands run in the engine](../.trame/std/docs/tooling.md#CommandsInTheEngine), [The project the engine prepared](../.trame/std/docs/engine.md#ProjectInTheEngine), [The machine's files](../.trame/std/docs/tooling.md#MachineFiles), [The machine's clock](../.trame/std/docs/running.md#MachineClock), [The machine's timers](../.trame/std/docs/running.md#MachineTimers), [A server of Node.js](../.trame/std/docs/running.md#NodeHttpServing), [The standard output](../.trame/std/docs/running.md#StandardOutput), [Read by the engine](../.trame/std/docs/engine.md#ReadByTheEngine)
- Takes: [The commands on a machine](../.trame/commands/docs/compositions.md#CommandsOnAMachine)
- In: [Local](taken.md#Local)
- Applies: [Taken from the libraries](taken.md#TakenFromTheLibraries)

<a id="PageTaken"></a>

### What the libraries offer, taken: ThePageInABrowser

`PageTaken` · `src/taken.ts:41` · status: **held**

Taken whole in Browser, written by trame init.

In [Browser](taken.md#Browser):

Takes [The page in a browser](compositions.md#ThePageInABrowser), and what it chooses:

| Port | Answered by | Which is |
|---|---|---|
| [Amendments from the page](browser.md#PageAmendments) | [Amendments sent to trame dev](browser.md#BrowserAmendments) | an implementation |
| [Decompression](browser.md#Decompression) | [The browser's gzip](browser.md#BrowserDecompression) | an implementation |
| [Evidence from the page](browser.md#PageEvidence) | [Evidence sent to trame dev](browser.md#BrowserEvidence) | an implementation |
| [Feed of the graph](browser.md#GraphFeed) | [The globals of the page, and trame dev](browser.md#BrowserFeed) | an implementation |
| [Memory of the page](browser.md#PageMemory) | [Local storage](browser.md#BrowserMemory) | an implementation |
| [Window of the page](browser.md#PageWindow) | [The browser's window](browser.md#BrowserWindow) | an implementation |
| [The language of the documents](language.md#DocumentLanguage) | [In the language decided](language.md#InTheDecidedLanguage) | a function |
| [Loading of a page](../.trame/std/docs/platform.md#PageLoading) | [The browser loads the page](../.trame/std/docs/platform.md#BrowserLoading) | an implementation |

Context: A project assembles the library's page for its own environment of a browser: what the program asks of the browser is what every browser has.

- Decided by: trame
- Chooses: [In the language decided](language.md#InTheDecidedLanguage), [The browser loads the page](../.trame/std/docs/platform.md#BrowserLoading), [The browser's window](browser.md#BrowserWindow), [Local storage](browser.md#BrowserMemory), [The globals of the page, and trame dev](browser.md#BrowserFeed), [Amendments sent to trame dev](browser.md#BrowserAmendments), [Evidence sent to trame dev](browser.md#BrowserEvidence), [The browser's gzip](browser.md#BrowserDecompression)
- Takes: [The page in a browser](compositions.md#ThePageInABrowser)
- In: [Browser](taken.md#Browser)
- Applies: [Taken from the libraries](taken.md#TakenFromTheLibraries)

<a id="PublishedTaken"></a>

### What libs/npm offers, taken: PublishedFromAMachine

`PublishedTaken` · `src/taken.ts:53` · status: **unknown**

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
