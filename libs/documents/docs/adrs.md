# Architecture decisions

*The choices that shape the product without being values, in force on 16 December 2026: why each was taken, what was rejected, and the nodes that apply it.*

> **8 architecture decisions, 6 held by the nodes that apply them**

| Decision | Status | Applied by |
|---|---|---|
| [The page is assembled](browser.md#ThePageIsAssembled) | **held** | [Explorer of a graph](browser.md#ExplorerFigures), [The page in a browser](browser.md#PageApp) |
| [The documents' choices, taken whole](compositions.md#DocumentsTakenWhole) | unknown | [Answers in every format](compositions.md#AnswersInEveryFormat), [In the language decided](compositions.md#DocumentsInTheirLanguage), [Documents in their syntaxes](compositions.md#DocumentsInTheirSyntaxes), [The page in a browser](compositions.md#ThePageInABrowser), [The page made on a machine](compositions.md#ThePageOnAMachine) |
| [The documents speak the views' language](language.md#TheViewsLanguage) | **held** | [Dates](language.md#Dates), [In the language decided](language.md#InTheDecidedLanguage), [Lists](language.md#Lists), [Punctuation](language.md#Punctuation), [Values with their units](language.md#Units) |
| [A style sheet writes no value](page.md#StyleThroughVariables) | **held** | [Rules of a narrow screen](page.md#NarrowScreenRule), [Style sheet of a narrow screen](page.md#NarrowScreenStyle), [Page](page.md#Page), [Style sheet of the page](page.md#PageStyle), [Theme](page.md#Theme) |
| [One renderer, its syntax a choice](rendering.md#OneRendererManySyntaxes) | **held** | [Rendering of the files](rendering.md#FileRendering), [HTML writer](rendering.md#HtmlSyntax), [Markdown writer](rendering.md#MarkdownSyntax), [Mermaid diagrams](rendering.md#MermaidDiagrams), [Rendering in the page](rendering.md#PageRendering), [Plain text writer](rendering.md#PlainTextSyntax), [The renderer](rendering.md#Rendering), [Figures in SVG](rendering.md#SvgFigures), [Rendering in the terminal](rendering.md#TerminalRendering), [Figures as text](rendering.md#TextFigures) |
| [The scenarios render as a project does](scenarios.md#HowTheScenariosRender) | **held** | [Figures in Mermaid](scenarios.md#FiguresInMermaid), [Files in Markdown](scenarios.md#FilesInMarkdown), [The formats of the answers](scenarios.md#FormatsOfTheAnswers), [The scenarios' language](scenarios.md#InTheScenariosLanguage), [Read by the engine](scenarios.md#LanguagesRead), [The page's figures in SVG](scenarios.md#PageFiguresDrawn), [The page in HTML](scenarios.md#PageInHtml), [Style sheets read beside the library](scenarios.md#SheetsRead), [Figures at a terminal, as text](scenarios.md#TerminalFiguresAsText), [The terminal in text](scenarios.md#TerminalInText) |
| [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided) | **held** | [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging) |
| [Taken from the libraries](taken.md#TakenFromTheLibraries) | **unknown** | [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken), [The company's names on npm, chosen](taken.md#NamesChosen), [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken), [What libs/npm offers, taken: PublishedFromAMachine](taken.md#PublishedTaken) |

## Documents · The page in a browser

<a id="ThePageIsAssembled"></a>

### The page is assembled

`ThePageIsAssembled` · `src/browser.ts:235` · status: **held** · published

The page's script was the only code of Trame outside the graph: written by hand, wired by hand, its values written in it. It is now a component assembled for the browser, its entry point and its explorer bodies of the graph.

Context: The page's script built by hand what it shared with the engine and wrote its values (classes, identifiers, the explorer's geometry) as literals the catalogue could not see: a change in the graph did not reach it.

Consequences: The page's program is written by the assembly, like the command line's: the values of the graph frozen in it, its bodies wired, the browser's implementations chosen for the project's environment of a browser. It carries the modules of the graph its bodies use, which makes it heavier. Offered by the library (since 0.5.0), it is assembled by each project with its own choices.

| Rejected | Why |
|---|---|
| Values passed to the script in the page | the script would still build its functions by hand, outside the graph |
| The page drawn whole by the engine | the explorer's states are too many to draw in advance |

- Decided by: trame
- Serves: [A graph shown in a page, for every project](product.md#ShownInAPage)
- Applied by: [The page in a browser](browser.md#PageApp), [Explorer of a graph](browser.md#ExplorerFigures)

## Documents · Compositions

<a id="DocumentsTakenWhole"></a>

### The documents' choices, taken whole

`DocumentsTakenWhole` · `src/compositions.ts:98` · published

What the library's renderers and its page need is chosen once, here, with its reasons: a project takes each composition whole in its environments, and adopts this decision for the choices that take them.

Context: Every project that writes, answers or shows documents makes the same choices of the library's realizations: written in each, they would be copied, and fall out of step with each release.

Consequences: A project takes a composition by a choice of its own, in its environments, and adopts this decision; what a release of the library adds to a composition reaches it with the release.

| Rejected | Why |
|---|---|
| The choices written by each project | the same list everywhere, copied, to keep in step with the library by hand |

- Decided by: trame
- Serves: [Documents rendered once, for every project](product.md#RenderedOnce), [A graph shown in a page, for every project](product.md#ShownInAPage)
- Applied by: [In the language decided](compositions.md#DocumentsInTheirLanguage), [Documents in their syntaxes](compositions.md#DocumentsInTheirSyntaxes), [Answers in every format](compositions.md#AnswersInEveryFormat), [The page made on a machine](compositions.md#ThePageOnAMachine), [The page in a browser](compositions.md#ThePageInABrowser)

## Documents · Language

<a id="TheViewsLanguage"></a>

### The documents speak the views' language

`TheViewsLanguage` · `src/language.ts:182` · status: **held** · published

The views speak one language, the one their words are written in: what renders their documents writes its dates, its lists, its marks and its numbers in it, through a port every project realizes with the library's decision.

Context: A document says, in one line, what a view said and what a renderer wrote around it: two languages, or two ways of writing a date, would show in the same sentence.

Consequences: The engine's g.lib, the renderers and the page read the same nodes, in every project: the library decides the language once (since 0.6.0), and Trame's own catalogs say the same.

| Rejected | Why |
|---|---|
| The library's language, fixed in its code | a decision nobody could amend, outside the graph |
| Each project's decision of the language | the views' words are written once: a project that decided another would get documents in two languages |

- Decided by: trame
- Serves: [Documents rendered once, for every project](product.md#RenderedOnce)
- Applied by: [Dates](language.md#Dates), [Lists](language.md#Lists), [Punctuation](language.md#Punctuation), [Values with their units](language.md#Units), [In the language decided](language.md#InTheDecidedLanguage)

## Documents · The page

<a id="StyleThroughVariables"></a>

### A style sheet writes no value

`StyleThroughVariables` · `src/page.ts:992` · status: **held** · published

The values of the page's appearance are decisions of the graph: the page writes them as variables before its style sheets, which hold only variables, names and keywords.

Context: A style sheet is a body like any other: a value written in it hides its meaning, and the sheet of the page held 355. CSS cannot import a value, but it reads a variable declared before it.

Consequences: Each family of measures is a decision of appearance, and the theme writes them in :root with the colours and the fonts; the page refuses a style that uses a variable it does not write. A media query cannot read a variable: the width of a narrow screen is a decision, which the page writes in the media rule around the second sheet. The lines of a grid are named, not numbered. The scale was taken as it was, so the page looks as it did; folding it is a change of decisions.

| Rejected | Why |
|---|---|
| Folding the values into a lighter scale first | the page would have changed at the same time as its sheet was brought into the graph |
| Writing the rules as syntax elements | the sheet is where the appearance is chosen; two hundred rules spread over elements would hide it |
| An exception for style sheets | a value without its meaning is the same problem in a sheet as in code |

- Decided by: trame
- Serves: [A graph shown in a page, for every project](product.md#ShownInAPage)
- Applied by: [Style sheet of the page](page.md#PageStyle), [Style sheet of a narrow screen](page.md#NarrowScreenStyle), [Theme](page.md#Theme), [Rules of a narrow screen](page.md#NarrowScreenRule), [Page](page.md#Page)

## Documents · Rendering

<a id="OneRendererManySyntaxes"></a>

### One renderer, its syntax a choice

`OneRendererManySyntaxes` · `src/rendering.ts:449` · status: **held** · published

A document is rendered by one renderer, which says each piece in words and finds where references lead; the syntax it writes in is a port, chosen per audience, and the figures a second port, which the syntax reaches.

Context: Markdown, the terminal and the page each had their renderer: three walks of the same blocks, three ways of saying a status or an overlap, and the page's outside the graph.

Consequences: The words of a document are said once, by the renderer; a new format is a realization of a syntax port and a choice, without touching the renderer. Syntax and figures vary apart: Markdown with figures as text is two choices, not a new renderer. A project that declares a port of its own for another audience gives the same renderer its syntax, as the page does (since 0.5.0).

| Rejected | Why |
|---|---|
| A renderer per format | the walk and the words repeated, and drifting |
| Figures in each syntax | a syntax and a way of drawing tied together, which no longer vary apart |

- Decided by: trame
- Serves: [Documents rendered once, for every project](product.md#RenderedOnce)
- Applied by: [The renderer](rendering.md#Rendering), [Rendering of the files](rendering.md#FileRendering), [Rendering in the terminal](rendering.md#TerminalRendering), [Rendering in the page](rendering.md#PageRendering), [Markdown writer](rendering.md#MarkdownSyntax), [Plain text writer](rendering.md#PlainTextSyntax), [HTML writer](rendering.md#HtmlSyntax), [Mermaid diagrams](rendering.md#MermaidDiagrams), [Figures as text](rendering.md#TextFigures), [Figures in SVG](rendering.md#SvgFigures)
- Adopted by: [A command writes documents as a project does](../.trame/commands/docs/scenarios.md#WrittenAsAProjectDoes)

## Documents · Scenarios

<a id="HowTheScenariosRender"></a>

### The scenarios render as a project does

`HowTheScenariosRender` · `src/scenarios.ts:520` · status: **held** · published

The renderers are pure: they receive documents in the intermediate format, the contract of the views, and give text. The scenarios render documents written in it, with each syntax and each kind of figures the library offers, chosen as a project chooses them; what its syntax elements write in HTML is read back by the engine that builds the library.

Context: A renderer is held to the intermediate format, not to a graph: what a view gives, whatever the project.

Consequences: A change of the renderers shows in the expected documents, line by line, as a review of the documents of a project would show it.

| Rejected | Why |
|---|---|
| A project compiled and its documents rendered | the views would be played again here, and the API gives no documents yet |

- Decided by: trame
- Serves: [Documents rendered once, for every project](product.md#RenderedOnce)
- Applied by: [The scenarios' language](scenarios.md#InTheScenariosLanguage), [Files in Markdown](scenarios.md#FilesInMarkdown), [Figures in Mermaid](scenarios.md#FiguresInMermaid), [The terminal in text](scenarios.md#TerminalInText), [Figures at a terminal, as text](scenarios.md#TerminalFiguresAsText), [Read by the engine](scenarios.md#LanguagesRead), [The formats of the answers](scenarios.md#FormatsOfTheAnswers), [The page in HTML](scenarios.md#PageInHtml), [The page's figures in SVG](scenarios.md#PageFiguresDrawn), [Style sheets read beside the library](scenarios.md#SheetsRead)
- Adopts: [The engine is a provider](../.trame/std/docs/engine.md#EngineAsAProvider)

## Documents · SDLC

<a id="MergedByPeopleWhenTheyDecided"></a>

### What people decided is merged by a person

`MergedByPeopleWhenTheyDecided` · `src/sdlc.ts:110` · status: **held** · published

A pull request that changes a lock waits for a person; any other is merged by GitHub once it holds.

Context: Most pull requests change code, which its checks prove; a few change what people decided (a lock), which a check cannot approve for them.

Consequences: The project chooses std's way MergedUnlessDecided: GitHub merges a pull request once it holds, unless it changes a lock; the workflow keeps it from merging then, and pull-request says why.

| Rejected | Why |
|---|---|
| Merged by GitHub whatever it changes | what people decided would reach main without a person |
| Merged by a person, always | each pull request would wait for a person, even one that changes nothing people decided |

- Decided by: trame
- Serves: [Documents rendered once, for every project](product.md#RenderedOnce)
- Applied by: [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging)

## Documents · What it takes

<a id="TakenFromTheLibraries"></a>

### Taken from the libraries

`TakenFromTheLibraries` · `src/taken.ts:74` · status: **unknown** · published

The commands every project runs and its page, as the libraries compose them, taken whole.

Context: Every project runs the commands of libs/commands and shows its graph in libs/documents' page: the libraries compose what these need, with their reasons.

Consequences: The project takes each composition whole in its environments; what a release of a library adds reaches it with the release.

- Decided by: trame
- Serves: [Documents rendered once, for every project](product.md#RenderedOnce)
- Applied by: [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken), [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken), [The company's names on npm, chosen](taken.md#NamesChosen), [What libs/npm offers, taken: PublishedFromAMachine](taken.md#PublishedTaken)
- Adopts: [The commands, taken whole](../.trame/commands/docs/compositions.md#CommandsTakenWhole), [Published from a machine, taken whole](../.trame/npm/docs/publication.md#PublishedTakenWhole)
