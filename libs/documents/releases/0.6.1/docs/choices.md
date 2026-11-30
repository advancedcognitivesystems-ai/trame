# Technical choices

*What answers each port in each environment on 29 November 2026: a technical choice says what it chooses, where, the patterns it follows, why, and what it rejected. The code that uses a port never names what answers it.*

> **15 technical choices for 17 ports, in 1 environment**

| Port | Test |
|---|---|
| [Window of the page](browser.md#PageWindow) | — |
| [Memory of the page](browser.md#PageMemory) | — |
| [Feed of the graph](browser.md#GraphFeed) | — |
| [Amendments from the page](browser.md#PageAmendments) | — |
| [Decompression](browser.md#Decompression) | — |
| [The language of the documents](language.md#DocumentLanguage) | [In the language decided](language.md#InTheDecidedLanguage) |
| [Packing the graph](page.md#GraphPacking) | — |
| [The page's style sheets](page.md#PageSheets) | [Style sheets beside the library](page.md#SheetsBesideTheLibrary) |
| [Syntax of the documents written as files](rendering.md#FileSyntax) | [Markdown writer](rendering.md#MarkdownSyntax) |
| [Syntax of the terminal](rendering.md#TerminalSyntax) | [Plain text writer](rendering.md#PlainTextSyntax) |
| [Figures of the documents written as files](rendering.md#FileFigures) | [Mermaid diagrams](rendering.md#MermaidDiagrams) |
| [Figures of the terminal](rendering.md#TerminalFigures) | [Figures as text](rendering.md#TextFigures) |
| [Syntax of the page](rendering.md#PageSyntax) | [HTML writer](rendering.md#HtmlSyntax) |
| [Figures of the page](rendering.md#PageFigures) | [Figures in SVG](rendering.md#SvgFigures) |
| [Reading a language](../.trame/std/docs/engine.md#LanguageReading) | [Read by the engine](../.trame/std/docs/engine.md#ReadByTheEngine) |
| [Loading of a page](../.trame/std/docs/platform.md#PageLoading) | — |
| [Formats of an answer](../.trame/std/docs/tooling.md#AnswerFormats) | [Documents at a terminal](rendering.md#AnswersAtATerminal), [Documents in Markdown](rendering.md#AnswersInMarkdown) |

| Pattern | Status | Followed by |
|---|---|---|
| [Strategy](../.trame/std/docs/patterns.md#Strategy) | **held** | [In the language decided](compositions.md#DocumentsInTheirLanguage), [Documents in their syntaxes](compositions.md#DocumentsInTheirSyntaxes), [The scenarios' language](scenarios.md#InTheScenariosLanguage), [Files in Markdown](scenarios.md#FilesInMarkdown), [Figures in Mermaid](scenarios.md#FiguresInMermaid), [The terminal in text](scenarios.md#TerminalInText), [Figures at a terminal, as text](scenarios.md#TerminalFiguresAsText), [The page in HTML](scenarios.md#PageInHtml), [The page's figures in SVG](scenarios.md#PageFiguresDrawn), [In memory](../.trame/std/docs/scenarios.md#InMemory), [Judged as the language says](../.trame/std/docs/scenarios.md#LanguageJudgment), [Judged strictly](../.trame/std/docs/scenarios.md#StrictJudgment), [The scenarios' settings](../.trame/std/docs/scenarios.md#ScenarioSettings) |
| [Adapter](../.trame/std/docs/patterns.md#Adapter) | **held** | [The page made on a machine](compositions.md#ThePageOnAMachine), [The page in a browser](compositions.md#ThePageInABrowser), [Read by the engine](scenarios.md#LanguagesRead), [Style sheets read beside the library](scenarios.md#SheetsRead), [Waiting on the machine](../.trame/std/docs/scenarios.md#WaitingAsAPersonWould), [Read by the engine that builds](../.trame/std/docs/scenarios.md#ReadInTheEngine) |
| [Bridge](../.trame/std/docs/patterns.md#Bridge) | **held** | [Files in Markdown](scenarios.md#FilesInMarkdown), [The terminal in text](scenarios.md#TerminalInText), [The page in HTML](scenarios.md#PageInHtml) |
| [Plugin](../.trame/std/docs/patterns.md#Plugin) | **held** | [Answers in every format](compositions.md#AnswersInEveryFormat), [The formats of the answers](scenarios.md#FormatsOfTheAnswers), [The formats of the scenarios](../.trame/std/docs/scenarios.md#FormatsOfTheScenarios) |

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
- Applies: [The documents' choices, taken whole](compositions.md#DocumentsTakenWhole)

<a id="ThePageInABrowser"></a>

### The page in a browser

`ThePageInABrowser` · `src/compositions.ts:78`

What the page's program needs in a browser: the browser loads it, writes in its window, keeps the person's place, receives the graph and makes it whole again, sends what the page amends; and the documents speak the language decided.

A composition offered: it names no environment, and holds where a choice takes it.

Takes [In the language decided](compositions.md#DocumentsInTheirLanguage), and what it chooses:

| Port | Answered by | Which is |
|---|---|---|
| [Amendments from the page](browser.md#PageAmendments) | [Amendments sent to trame dev](browser.md#BrowserAmendments) | an implementation |
| [Decompression](browser.md#Decompression) | [The browser's gzip](browser.md#BrowserDecompression) | an implementation |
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
- Chooses: [In the language decided](language.md#InTheDecidedLanguage), [The browser loads the page](../.trame/std/docs/platform.md#BrowserLoading), [The browser's window](browser.md#BrowserWindow), [Local storage](browser.md#BrowserMemory), [The globals of the page, and trame dev](browser.md#BrowserFeed), [Amendments sent to trame dev](browser.md#BrowserAmendments), [The browser's gzip](browser.md#BrowserDecompression)
- Takes: [In the language decided](compositions.md#DocumentsInTheirLanguage)
- Follows: [Adapter](../.trame/std/docs/patterns.md#Adapter)
- Serves: [A graph shown in a page, for every project](product.md#ShownInAPage)
- Applies: [The documents' choices, taken whole](compositions.md#DocumentsTakenWhole)

## Documents · Scenarios

<a id="InTheScenariosLanguage"></a>

### The scenarios' language

`InTheScenariosLanguage` · `src/scenarios.ts:35` · status: **held**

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

`FilesInMarkdown` · `src/scenarios.ts:113` · status: **held**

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

`FiguresInMermaid` · `src/scenarios.ts:126` · status: **held**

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

`TerminalInText` · `src/scenarios.ts:139` · status: **held**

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

`TerminalFiguresAsText` · `src/scenarios.ts:152` · status: **held**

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

`LanguagesRead` · `src/scenarios.ts:165` · status: **held**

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

`FormatsOfTheAnswers` · `src/scenarios.ts:350` · status: **held**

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

`PageInHtml` · `src/scenarios.ts:385` · status: **held**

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

`PageFiguresDrawn` · `src/scenarios.ts:398` · status: **held**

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

`SheetsRead` · `src/scenarios.ts:411` · status: **held**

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
