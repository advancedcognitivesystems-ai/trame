# Owners

*What each person must decide, settle or watch on 11 December 2026, and what they own.*

| Owner | To decide or settle | Errors | To watch | Owns |
|---|---|---|---|---|
| trame | 0 | 0 | 7 | 241 |

<a id="trame"></a>

## trame

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `check-unanswered` | Its language, css, leaves unanswered what every body owes: imports, effects, parameters, gives, types, text-as-code, branches | [Style sheet of a narrow screen](page.md#NarrowScreenStyle) | trame |  |
| warning | `check-unanswered` | Its language, css, leaves unanswered what every body owes: imports, effects, parameters, gives, types, text-as-code, branches | [Style sheet of the page](page.md#PageStyle) | trame |  |
| warning | `adoption-stale` | What it adopts has changed since it was adopted on 30 November 2026: to adopt again (trame evidence scenarios.HowTheScenariosRender adopted --by trame), or to decide otherwise | [The scenarios render as a project does](scenarios.md#HowTheScenariosRender) | trame |  |
| warning | `shipment-awaits` | To ship: The renderers of documents is unknown | [The next version](sdlc.md#NextVersion) | trame |  |
| warning | `artifact-stale` | Built from code that has changed since, or by another engine than the one pinned: trame ship builds it again | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | trame |  |
| warning | `shipment-awaits` | To ship: The pull requests' workflow is unknown | [The files that run it elsewhere](sdlc.md#RunnersWritten) | trame |  |
| warning | `artifact-stale` | Built from code that has changed since, or by another engine than the one pinned: trame ship builds it again | [The renderers of documents](sdlc.md#TheLibrary) | trame |  |

### Owns

| Node | Kind | State |
|---|---|---|
| [Drawing of the explorer](appearance.md#ExplorerDrawing) | Decision |  |
| [Drawing of a graph](appearance.md#GraphDrawing) | Decision |  |
| [Legend of a graph](appearance.md#LegendDrawing) | Decision |  |
| [Motion](appearance.md#Motion) | Decision |  |
| [Narrow screen](appearance.md#NarrowScreen) | Decision |  |
| [Opacities](appearance.md#Opacities) | Decision |  |
| [Page layout](appearance.md#PageLayout) | Decision |  |
| [Palette](appearance.md#Palette) | Decision |  |
| [Radii](appearance.md#Radii) | Decision |  |
| [Spacing](appearance.md#Spacing) | Decision |  |
| [Strokes](appearance.md#Strokes) | Decision |  |
| [Drawing of a timeline](appearance.md#TimelineDrawing) | Decision |  |
| [Type scale](appearance.md#TypeScale) | Decision |  |
| [Typography](appearance.md#Typography) | Decision |  |
| [Amendments sent to trame dev](browser.md#BrowserAmendments) | Implementation |  |
| [The browser's gzip](browser.md#BrowserDecompression) | Implementation |  |
| [Evidence sent to trame dev](browser.md#BrowserEvidence) | Implementation |  |
| [The globals of the page, and trame dev](browser.md#BrowserFeed) | Implementation |  |
| [Local storage](browser.md#BrowserMemory) | Implementation |  |
| [The browser's window](browser.md#BrowserWindow) | Implementation |  |
| [Decompression](browser.md#Decompression) | Port |  |
| [Explorer of a graph](browser.md#ExplorerFigures) | Function | **held** |
| [Feed of the graph](browser.md#GraphFeed) | Port |  |
| [Amendments from the page](browser.md#PageAmendments) | Port |  |
| [The page in a browser](browser.md#PageApp) | Component |  |
| [Evidence from the page](browser.md#PageEvidence) | Port |  |
| [Memory of the page](browser.md#PageMemory) | Port |  |
| [Window of the page](browser.md#PageWindow) | Port |  |
| [Show the graph](browser.md#ShowGraph) | Entry point | **unknown** |
| [The page is assembled](browser.md#ThePageIsAssembled) | Architecture decision | **held** |
| [Answers in every format](compositions.md#AnswersInEveryFormat) | Technical choice |  |
| [In the language decided](compositions.md#DocumentsInTheirLanguage) | Technical choice |  |
| [Documents in their syntaxes](compositions.md#DocumentsInTheirSyntaxes) | Technical choice |  |
| [The documents' choices, taken whole](compositions.md#DocumentsTakenWhole) | Architecture decision |  |
| [The page in a browser](compositions.md#ThePageInABrowser) | Technical choice |  |
| [The page made on a machine](compositions.md#ThePageOnAMachine) | Technical choice |  |
| [Attribute presence](html.md#AttributePresence) | Syntax element | **held** |
| [Attribute selector](html.md#AttributeSelector) | Syntax element | **held** |
| [Class selector](html.md#ClassSelector) | Syntax element | **held** |
| [Declaration](html.md#CssDeclaration) | Syntax element | **held** |
| [Rule](html.md#CssRule) | Syntax element | **held** |
| [Variable](html.md#CssVariable) | Syntax element | **held** |
| [Custom property](html.md#CustomProperty) | Syntax element | **held** |
| [DOCTYPE](html.md#Doctype) | Syntax element | **held** |
| [Escaped text](html.md#EscapedText) | Syntax element | **held** |
| [Attributes](html.md#HtmlAttributes) | Syntax element | **held** |
| [Element over several lines](html.md#HtmlBlock) | Syntax element | **held** |
| [HTML element](html.md#HtmlElement) | Syntax element | **held** |
| [End tag](html.md#HtmlEndTag) | Syntax element | **held** |
| [Heading of a rank](html.md#HtmlHeading) | Syntax element | **held** |
| [Start tag](html.md#HtmlStartTag) | Syntax element | **held** |
| [JSON in a script](html.md#JsonInScript) | Syntax element | **held** |
| [Media feature](html.md#MediaFeature) | Syntax element | **held** |
| [Media rule](html.md#MediaRule) | Syntax element | **held** |
| [Negation](html.md#NegationSelector) | Syntax element | **held** |
| [Path data](html.md#PathData) | Syntax element | **held** |
| [Script](html.md#ScriptElement) | Syntax element | **held** |
| [Selector list](html.md#SelectorList) | Syntax element | **held** |
| [Self-closing tag](html.md#SelfClosingTag) | Syntax element | **held** |
| [Dates](language.md#Dates) | Function | **held** |
| [The language of the documents](language.md#DocumentLanguage) | Port |  |
| [The language the documents are written in](language.md#DocumentsWrittenIn) | Decision |  |
| [In the language decided](language.md#InTheDecidedLanguage) | Function | **held** |
| [Lists](language.md#Lists) | Function | **held** |
| [How a number is written](language.md#NumberDisplay) | Decision |  |
| [Punctuation](language.md#Punctuation) | Function | **held** |
| [The documents speak the views' language](language.md#TheViewsLanguage) | Architecture decision | **held** |
| [Values with their units](language.md#Units) | Function | **held** |
| [The language of the library's words](language.md#WordsLanguage) | Decision |  |
| [Anchor](markdown.md#Anchor) | Syntax element | **held** |
| [Backtick string](markdown.md#BacktickString) | Syntax element | **held** |
| [Blank line](markdown.md#BlankLine) | Syntax element | **held** |
| [Block quote](markdown.md#BlockQuote) | Syntax element | **held** |
| [Sequence of blocks](markdown.md#Blocks) | Syntax element | **held** |
| [Code block](markdown.md#CodeBlock) | Syntax element | **held** |
| [Code span](markdown.md#CodeSpan) | Syntax element | **held** |
| [CommonMark](markdown.md#CommonMark) | Standard |  |
| [Collapsible block](markdown.md#Details) | Syntax element | **held** |
| [Emphasis](markdown.md#Emphasis) | Syntax element | **held** |
| [GitHub Flavored Markdown](markdown.md#Gfm) | Standard |  |
| [Heading](markdown.md#Heading) | Syntax element | **held** |
| [Link](markdown.md#Link) | Syntax element | **held** |
| [List item](markdown.md#ListItem) | Syntax element | **held** |
| [Relative reference](markdown.md#RelativeReference) | Syntax element | **held** |
| [Small text](markdown.md#Small) | Syntax element | **held** |
| [Strong emphasis](markdown.md#StrongEmphasis) | Syntax element | **held** |
| [Table](markdown.md#Table) | Syntax element | **held** |
| [Table cell](markdown.md#TableCell) | Syntax element | **held** |
| [Delimiter row](markdown.md#TableDelimiterRow) | Syntax element | **held** |
| [Table row](markdown.md#TableRow) | Syntax element | **held** |
| [Around the documents](markup.md#AroundMarkup) | Decision |  |
| [Documents in the page](markup.md#DocumentMarkup) | Decision |  |
| [The explorer of a graph](markup.md#ExplorerMarkup) | Decision |  |
| [Figures in the page](markup.md#FigureMarkup) | Decision |  |
| [Class definition](mermaid.md#ClassDefinition) | Syntax element | **held** |
| [Flowchart](mermaid.md#Flowchart) | Syntax element | **held** |
| [Gantt chart](mermaid.md#Gantt) | Syntax element | **held** |
| [Name in a Gantt chart](mermaid.md#GanttName) | Syntax element | **held** |
| [Section](mermaid.md#GanttSection) | Syntax element | **held** |
| [Task](mermaid.md#GanttTask) | Syntax element | **held** |
| [Mermaid](mermaid.md#Mermaid) | Standard |  |
| [Label](mermaid.md#MermaidLabel) | Syntax element | **held** |
| [Link](mermaid.md#MermaidLink) | Syntax element | **held** |
| [Node](mermaid.md#MermaidNode) | Syntax element | **held** |
| [Milestone](mermaid.md#Milestone) | Syntax element | **held** |
| [Node style](mermaid.md#NodeStyle) | Syntax element | **held** |
| [Style properties](mermaid.md#StyleProperties) | Syntax element | **held** |
| [Subgraph](mermaid.md#Subgraph) | Syntax element | **held** |
| [The library of continuous integration](packages.md#ContinuousIntegration) | Package |  |
| [The judgment](packages.md#Judgment) | Package |  |
| [Trame](packages.md#Language) | Package |  |
| [The people of the repository](packages.md#People) | Package |  |
| [std](packages.md#StandardLibrary) | Package |  |
| [Banner](page.md#Banner) | Syntax element | **held** |
| [Brand](page.md#Brand) | Syntax element | **held** |
| [State of the compilation](page.md#CompilationState) | Syntax element | **held** |
| [Dates](page.md#DatePicker) | Syntax element | **held** |
| [What trame dev serves](page.md#DevService) | Decision |  |
| [Head of the document](page.md#DocumentHead) | Syntax element | **held** |
| [Document picker](page.md#DocumentPicker) | Syntax element | **held** |
| [Arrowheads of the figures](page.md#FigureMarkers) | Syntax element | **held** |
| [Fonts](page.md#FontLinks) | Syntax element | **held** |
| [Packing the graph](page.md#GraphPacking) | Port |  |
| [gzip, in base64](page.md#GzipInBase64) | Implementation | **held** |
| [Logo](page.md#Logo) | Syntax element | **held** |
| [Files for tools in the page](page.md#MachineHighlighting) | Decision |  |
| [Main area](page.md#MainArea) | Syntax element | **held** |
| [Rules of a narrow screen](page.md#NarrowScreenRule) | Syntax element | **held** |
| [Style sheet of a narrow screen](page.md#NarrowScreenStyle) | Style sheet |  |
| [Navigation](page.md#Navigation) | Syntax element | **held** |
| [A page carries its graph compressed](page.md#PackedGraph) | Decision |  |
| [Page](page.md#Page) | Function | **held** |
| [Document of the page](page.md#PageDocument) | Syntax element | **held** |
| [Regions of the page](page.md#PageRegions) | Decision |  |
| [Scripts of the page](page.md#PageScripts) | Syntax element | **held** |
| [Where the page's style sheets are](page.md#PageSheetFiles) | Decision |  |
| [The page's style sheets](page.md#PageSheets) | Port |  |
| [Style sheet of the page](page.md#PageStyle) | Style sheet |  |
| [Words of the page](page.md#PageWords) | Message catalog |  |
| [The renderings of a document](page.md#RenderingModes) | Vocabulary |  |
| [Choice of rendering](page.md#RenderingToggle) | Syntax element | **held** |
| [Style sheets beside the library](page.md#SheetsBesideTheLibrary) | Implementation | **held** |
| [Shell](page.md#Shell) | Syntax element | **held** |
| [Side bar](page.md#SideBar) | Syntax element | **held** |
| [Style of the standalone document](page.md#StandaloneStyle) | Decision |  |
| [Colours of a status](page.md#StatusStyle) | Syntax element | **held** |
| [A style sheet writes no value](page.md#StyleThroughVariables) | Architecture decision | **held** |
| [Theme](page.md#Theme) | Syntax element | **held** |
| [The page](page.md#ThePage) | Decision |  |
| [Documents rendered once, for every project](product.md#RenderedOnce) | Goal |  |
| [A graph shown in a page, for every project](product.md#ShownInAPage) | Goal |  |
| [Version 0.1.0](releases.md#R0_1_0) | Release |  |
| [Version 0.1.1](releases.md#R0_1_1) | Release |  |
| [Version 0.2.0](releases.md#R0_2_0) | Release |  |
| [Version 0.3.0](releases.md#R0_3_0) | Release |  |
| [Version 0.4.0](releases.md#R0_4_0) | Release |  |
| [Version 0.5.0](releases.md#R0_5_0) | Release |  |
| [Version 0.5.1](releases.md#R0_5_1) | Release |  |
| [Version 0.5.2](releases.md#R0_5_2) | Release |  |
| [Version 0.6.0](releases.md#R0_6_0) | Release |  |
| [Version 0.6.1](releases.md#R0_6_1) | Release |  |
| [Version 0.6.2](releases.md#R0_6_2) | Release |  |
| [Version 0.7.0](releases.md#R0_7_0) | Release |  |
| [Version 0.8.0](releases.md#R0_8_0) | Release |  |
| [Documents at a terminal](rendering.md#AnswersAtATerminal) | Function | **held** |
| [Documents in Markdown](rendering.md#AnswersInMarkdown) | Function | **held** |
| [Common rendering](rendering.md#Common) | Function | **held** |
| [Names of the documents](rendering.md#DocumentIds) | Standard |  |
| [Figures of the documents written as files](rendering.md#FileFigures) | Port |  |
| [Rendering of the files](rendering.md#FileRendering) | Function | **held** |
| [Syntax of the documents written as files](rendering.md#FileSyntax) | Port |  |
| [HTML writer](rendering.md#HtmlSyntax) | Function | **held** |
| [Markdown writer](rendering.md#MarkdownSyntax) | Function | **held** |
| [Mermaid diagrams](rendering.md#MermaidDiagrams) | Function | **held** |
| [How Mermaid figures are drawn](rendering.md#MermaidFigures) | Decision |  |
| [One renderer, its syntax a choice](rendering.md#OneRendererManySyntaxes) | Architecture decision | **held** |
| [Figures of the page](rendering.md#PageFigures) | Port |  |
| [Rendering in the page](rendering.md#PageRendering) | Function | **held** |
| [Syntax of the page](rendering.md#PageSyntax) | Port |  |
| [Plain text writer](rendering.md#PlainTextSyntax) | Function | **held** |
| [The renderer](rendering.md#Rendering) | Function | **held** |
| [Words of the renderers](rendering.md#RenderingMessages) | Message catalog |  |
| [Places in a sentence](rendering.md#SentenceSlots) | Decision |  |
| [Figures in SVG](rendering.md#SvgFigures) | Function | **held** |
| [Figures of the terminal](rendering.md#TerminalFigures) | Port |  |
| [Rendering in the terminal](rendering.md#TerminalRendering) | Function | **held** |
| [Syntax of the terminal](rendering.md#TerminalSyntax) | Port |  |
| [Figures as text](rendering.md#TextFigures) | Function | **held** |
| [Heading levels of Markdown documents](rendering.md#TextRendering) | Decision |  |
| [The documents the scenarios render](samples.md#SampleDocuments) | Decision |  |
| [Answers written in their formats](scenarios.md#AnswersWritten) | Scenario | **held** |
| [The documents in the page](scenarios.md#DocumentsInThePage) | Scenario | **held** |
| [The documents, rendered](scenarios.md#DocumentsRendered) | Scenario | **held** |
| [What the scenarios read and expect](scenarios.md#Expected) | Decision |  |
| [What the scenarios expect](scenarios.md#ExpectedDocuments) | Decision |  |
| [What the page expects](scenarios.md#ExpectedPage) | Decision |  |
| [Figures in Mermaid](scenarios.md#FiguresInMermaid) | Technical choice | **held** |
| [Files in Markdown](scenarios.md#FilesInMarkdown) | Technical choice | **held** |
| [The formats of the answers](scenarios.md#FormatsOfTheAnswers) | Technical choice | **held** |
| [The scenarios render as a project does](scenarios.md#HowTheScenariosRender) | Architecture decision | **held** |
| [The scenarios' language](scenarios.md#InTheScenariosLanguage) | Technical choice | **held** |
| [Read by the engine](scenarios.md#LanguagesRead) | Technical choice | **held** |
| [The language of the documents, written](scenarios.md#LanguageWritten) | Scenario | **held** |
| [A page asked for](scenarios.md#PageAsked) | Decision |  |
| [The page's figures in SVG](scenarios.md#PageFiguresDrawn) | Technical choice | **held** |
| [The page in HTML](scenarios.md#PageInHtml) | Technical choice | **held** |
| [What the scenarios check](scenarios.md#ScenarioWords) | Message catalog |  |
| [Style sheets read beside the library](scenarios.md#SheetsRead) | Technical choice | **held** |
| [Figures at a terminal, as text](scenarios.md#TerminalFiguresAsText) | Technical choice | **held** |
| [The terminal in text](scenarios.md#TerminalInText) | Technical choice | **held** |
| [Test](scenarios.md#Test) | Environment |  |
| [The explorer of a large graph](scenarios.md#TheExplorerDraws) | Scenario | **held** |
| [A page made](scenarios.md#ThePageIsMade) | Scenario | **held** |
| [Its code verified](sdlc.md#CodeVerified) | Obligation |  |
| [Its decisions applied](sdlc.md#DecisionsApplied) | Obligation |  |
| [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided) | Architecture decision | **held** |
| [The next version](sdlc.md#NextVersion) | Shipment | **unknown** |
| [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging) | Technical choice | **held** |
| [Its packages safe](sdlc.md#PackagesSafe) | Obligation |  |
| [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | Decision |  |
| [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | Artefact | **unknown** |
| [Its requirements held](sdlc.md#RequirementsServed) | Obligation |  |
| [The files that run it elsewhere](sdlc.md#RunnersWritten) | Shipment | **unknown** |
| [The renderers of documents](sdlc.md#TheLibrary) | Artefact | **unknown** |
| [How a version is made](sdlc.md#VersionMode) | Policy |  |
| [Browser](taken.md#Browser) | Environment |  |
| [commands](taken.md#commandsLibrary) | Package |  |
| [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken) | Technical choice | **held** |
| [Local](taken.md#Local) | Environment |  |
| [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken) | Technical choice | **held** |
| [Taken from the libraries](taken.md#TakenFromTheLibraries) | Architecture decision | **held** |
| [Box drawing](text.md#BoxDrawing) | Standard |  |
| [Code lines](text.md#CodeLines) | Syntax element | **held** |
| [Columns](text.md#Columns) | Syntax element | **held** |
| [Item line](text.md#ItemLine) | Syntax element | **held** |
| [Padded cell](text.md#PaddedCell) | Syntax element | **held** |
| [Path step](text.md#PathStep) | Syntax element | **held** |
| [Columns in the terminal](text.md#TerminalColumns) | Decision |  |
| [Lines of the terminal](text.md#TerminalLines) | Syntax element | **held** |
| [Terminal text](text.md#TerminalText) | Decision |  |
| [Tree branch](text.md#TreeBranch) | Syntax element | **held** |

## unassigned

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `branch-untested` | 34 branches the scenarios do not run each way: play the case that takes the way left: joined.length > max && current (src/code/rendering/explorer.ts:102, never the way at line 103), current (src/code/rendering/explorer.ts:107, never the way not written), out.length <= lines (src/code/rendering/explorer.ts:108, never the way not written), n.status (src/code/rendering/explorer.ts:122, never the way not written), n.history (src/code/rendering/explorer.ts:122, never the way at line 122), !n.active (src/code/rendering/explorer.ts:122, never the way at line 122), n.status (src/code/rendering/explorer.ts:123, never the way at line 123), any(trail) (src/code/rendering/explorer.ts:143, never the way at line 144), g.label.includes(parts) (src/code/rendering/explorer.ts:172, never the way at line 172), heads.get(first) (src/code/rendering/explorer.ts:172, never run), labels.get(m) (src/code/rendering/explorer.ts:176, never the way at line 176), project !== undefined && name.startsWith(project + parts) (src/code/rendering/explorer.ts:177, never the way at line 177), open (src/code/rendering/explorer.ts:192, never the way at line 192), open (src/code/rendering/explorer.ts:194, never the way at line 194), at === x.box (src/code/rendering/explorer.ts:219, never the way at line 219), open (src/code/rendering/explorer.ts:228, never the way at line 229), n.open (src/code/rendering/explorer.ts:241, never run), places.get(k) (src/code/rendering/explorer.ts:250, never the way at line 250), !from \|\| !to \|\| from === to (src/code/rendering/explorer.ts:254, never the way at line 254), place(p).y - place(q).y (src/code/rendering/explorer.ts:255, never the way at line 255), pairs.get(key) (src/code/rendering/explorer.ts:257, never the way not written), x.box !== undefined (src/code/rendering/explorer.ts:261, never the way at line 261), x.box (src/code/rendering/explorer.ts:277, never the way at line 277), !centre (src/code/rendering/explorer.ts:295, never the way at line 295), e.from !== centre.ref && e.to !== centre.ref (src/code/rendering/explorer.ts:299, never the way at line 299), e.from === centre.ref (src/code/rendering/explorer.ts:300, never the way at line 300), !other \|\| other.ref === centre.ref (src/code/rendering/explorer.ts:301, never the way at line 301), e.from === centre.ref (src/code/rendering/explorer.ts:302, never the way at line 302), e.active (src/code/rendering/explorer.ts:303, never the way at line 303), links.get(other.ref) (src/code/rendering/explorer.ts:304, never the way not written), !l.relations.includes(relation) (src/code/rendering/explorer.ts:305, never the way not written), x.all.has(layer) (src/code/rendering/explorer.ts:333, never the way at line 333), rest > zero (src/code/rendering/explorer.ts:335, never the way at line 335), rest > zero (src/code/rendering/explorer.ts:343, never the way at line 344) | [Explorer of a graph](browser.md#ExplorerFigures) | to be assigned |  |
| warning | `branch-untested` | 3 branches the scenarios do not run each way: play the case that takes the way left: values.isNumber(v) (src/language.ts:145, never the way at line 145), !chosen (src/language.ts:157, never the way at line 157), values.isFunction(write) (src/language.ts:160, never the way at line 160) | [Values with their units](language.md#Units) | to be assigned |  |
| warning | `branch-untested` | 3 branches the scenarios do not run each way: play the case that takes the way left: r.errors.length (src/code/page/page.ts:84, never the way at line 84), missing.length (src/code/page/page.ts:98, never the way at line 98), o.earlier (src/code/page/page.ts:103, never the way at line 103) | [Page](page.md#Page) | to be assigned |  |
| warning | `branch-untested` | 26 branches the scenarios do not run each way: play the case that takes the way left: key (src/code/rendering/common.ts:39, never the way at line 39), v === null (src/code/rendering/common.ts:49, never the way at line 49), values.isObject(v) && !Array.isArray(v) && OPEN_KEY in v (src/code/rendering/common.ts:50, never the way at line 50), type === ValueType.range && Array.isArray(v) (src/code/rendering/common.ts:52, never the way at line 53), Array.isArray(v) (src/code/rendering/common.ts:57, never the way at line 57), i.open === Openness.contested (src/code/rendering/common.ts:65, never the way at line 65), i.rule (src/code/rendering/common.ts:66, never the way at line 66), i.rule === RuleState.redefined (src/code/rendering/common.ts:66, never run), Array.isArray(v) (src/code/rendering/common.ts:76, never the way at line 76), OPEN_KEY in v (src/code/rendering/common.ts:76, never the way not written), values.isText(i) (src/code/rendering/common.ts:82, never the way at line 82), i.t (src/code/rendering/common.ts:83, never the way at line 84, 85, 86, 87, 88, 90, 91, 92, never the way not written), values.isText(piece) (src/code/rendering/common.ts:112, never run), i (src/code/rendering/common.ts:112, never run), text (src/code/rendering/common.ts:112, never run), p (src/code/rendering/common.ts:118, never run), r.outcome === ResolutionOutcome.contested (src/code/rendering/common.ts:121, never run), r.arbiter (src/code/rendering/common.ts:122, never run), r.applied.length === r.claimants.length (src/code/rendering/common.ts:127, never run), r.reason (src/code/rendering/common.ts:130, never run), r.because.length (src/code/rendering/common.ts:131, never run), b.from (src/code/rendering/common.ts:138, never the way at line 138), b.until (src/code/rendering/common.ts:139, never the way at line 139), !map.has(b.ref) (src/code/rendering/common.ts:171, never the way not written), !map.has(ch.ref) (src/code/rendering/common.ts:173, never the way not written), identifier(ref) (src/code/rendering/common.ts:180, never the way at line 180) | [Common rendering](rendering.md#Common) | to be assigned |  |
| warning | `branch-untested` | 17 branches the scenarios do not run each way: play the case that takes the way left: n === Nature.declared (src/code/rendering/html.ts:69, never the way at line 69), n === Nature.inferred (src/code/rendering/html.ts:69, never run), rule (src/code/rendering/html.ts:74, never the way at line 74), title !== undefined (src/code/rendering/html.ts:94, never the way at line 94), x.whereRef (src/code/rendering/html.ts:108, never the way at line 108), x.owner (src/code/rendering/html.ts:109, never the way at line 109), c.active (src/code/rendering/html.ts:118, never the way at line 118), c.published (src/code/rendering/html.ts:122, never the way at line 122), a.units (src/code/rendering/html.ts:136, never the way not written), l.active (src/code/rendering/html.ts:147, never the way at line 147), l.active (src/code/rendering/html.ts:149, never the way at line 149), c.history (src/code/rendering/html.ts:152, never the way at line 152), c.repealedBy (src/code/rendering/html.ts:152, never the way at line 152), c.repealedBy (src/code/rendering/html.ts:153, never the way at line 153), c.description (src/code/rendering/html.ts:155, never the way at line 155), w.repealedBy !== undefined (src/code/rendering/html.ts:156, never the way at line 157), any(facts) (src/code/rendering/html.ts:162, never the way at line 162) | [HTML writer](rendering.md#HtmlSyntax) | to be assigned |  |
| warning | `branch-untested` | 13 branches the scenarios do not run each way: play the case that takes the way left: target (src/code/rendering/markdown.ts:56, never the way at line 56), file (src/code/rendering/markdown.ts:57, never the way at line 57), title !== undefined (src/code/rendering/markdown.ts:74, never the way not written), x.detail !== undefined (src/code/rendering/markdown.ts:77, never the way at line 77), x.whereRef (src/code/rendering/markdown.ts:88, never the way at line 88), x.owner (src/code/rendering/markdown.ts:89, never the way at line 89), l.active (src/code/rendering/markdown.ts:99, never the way at line 99), c.repealedBy (src/code/rendering/markdown.ts:103, never the way at line 103), c.source (src/code/rendering/markdown.ts:106, never the way not written), c.published (src/code/rendering/markdown.ts:108, never the way at line 108), c.description (src/code/rendering/markdown.ts:110, never the way not written), w.repealedBy !== undefined (src/code/rendering/markdown.ts:111, never the way at line 111), any(facts) (src/code/rendering/markdown.ts:114, never the way not written) | [Markdown writer](rendering.md#MarkdownSyntax) | to be assigned |  |
| warning | `branch-untested` | 11 branches the scenarios do not run each way: play the case that takes the way left: f.shape === Shape.layers && several(f.groups) (src/code/rendering/mermaid.ts:56, never the way at line 57), members.length (src/code/rendering/mermaid.ts:59, never run), !ids.has(e.from) \|\| !ids.has(e.to) (src/code/rendering/mermaid.ts:66, never the way at line 66), e.role (src/code/rendering/mermaid.ts:68, never the way at line 68), nature === Nature.computed \|\| nature === Nature.inferred (src/code/rendering/mermaid.ts:69, never the way at line 69), role === EdgeRole.winner \|\| role === EdgeRole.support (src/code/rendering/mermaid.ts:70, never the way at line 70), e.active (src/code/rendering/mermaid.ts:72, never the way at line 72), historical.length (src/code/rendering/mermaid.ts:78, never the way at line 78), key !== undefined (src/code/rendering/mermaid.ts:88, never the way not written), p.from (src/code/rendering/mermaid.ts:93, never the way at line 93), p.until (src/code/rendering/mermaid.ts:93, never the way at line 93) | [Mermaid diagrams](rendering.md#MermaidDiagrams) | to be assigned |  |
| warning | `branch-untested` | 6 branches the scenarios do not run each way: play the case that takes the way left: title !== undefined (src/code/rendering/text.ts:66, never the way at line 66), l.active (src/code/rendering/text.ts:89, never the way at line 89), c.repealedBy (src/code/rendering/text.ts:92, never the way at line 92), c.published (src/code/rendering/text.ts:98, never the way at line 98), w.repealedBy !== undefined (src/code/rendering/text.ts:100, never the way at line 100), any(rows) (src/code/rendering/text.ts:103, never the way at line 103) | [Plain text writer](rendering.md#PlainTextSyntax) | to be assigned |  |
| warning | `branch-untested` | 5 branches the scenarios do not run each way: play the case that takes the way left: loc.file (src/code/rendering/document.ts:37, never the way at line 37), i.t (src/code/rendering/document.ts:42, never the way not written), c.repealedBy (src/code/rendering/document.ts:62, never the way at line 62), b.type (src/code/rendering/document.ts:72, never the way at line 96, 103), b.title (src/code/rendering/document.ts:79, never the way not written) | [The renderer](rendering.md#Rendering) | to be assigned |  |
| warning | `branch-untested` | 30 branches the scenarios do not run each way: play the case that takes the way left: current (src/code/rendering/svg-figures.ts:87, never the way not written), out.length <= lines (src/code/rendering/svg-figures.ts:88, never the way not written), (groupIndex.get(a.module) ?? zero) - (groupIndex.get(b.module) ?? zero) (src/code/rendering/svg-figures.ts:102, never the way not written), neighbours.get(n.ref) (src/code/rendering/svg-figures.ts:115, never the way at line 115), e.nature === Nature.computed (src/code/rendering/svg-figures.ts:133, never the way at line 133), e.role === EdgeRole.winner \|\| e.role === EdgeRole.support (src/code/rendering/svg-figures.ts:134, never the way at line 134), e.role === EdgeRole.discarded \|\| e.role === EdgeRole.replaced (src/code/rendering/svg-figures.ts:135, never the way at line 135), e.role === EdgeRole.contested (src/code/rendering/svg-figures.ts:136, never the way at line 136), !a \|\| !b (src/code/rendering/svg-figures.ts:147, never the way at line 147), a.layer !== b.layer (src/code/rendering/svg-figures.ts:150, never the way at line 158), e.active (src/code/rendering/svg-figures.ts:164, never the way at line 164), !e.active (src/code/rendering/svg-figures.ts:165, never the way at line 165), e.role (src/code/rendering/svg-figures.ts:165, never the way at line 165), marker (src/code/rendering/svg-figures.ts:167, never the way at line 167), !n.active (src/code/rendering/svg-figures.ts:174, never the way at line 174), n.history (src/code/rendering/svg-figures.ts:176, never the way at line 176), !n.active (src/code/rendering/svg-figures.ts:176, never the way at line 176), dash (src/code/rendering/svg-figures.ts:205, never the way at line 205), e.nature === Nature.declared (src/code/rendering/svg-figures.ts:216, never the way not written), e.role === EdgeRole.discarded (src/code/rendering/svg-figures.ts:220, never the way not written), f.nodes.some((n) => n.history) (src/code/rendering/svg-figures.ts:221, never the way at line 221), f.nodes.some((n) => !n.active) (src/code/rendering/svg-figures.ts:222, never the way at line 222), p.from (src/code/rendering/svg-figures.ts:252, never the way at line 252), p.until (src/code/rendering/svg-figures.ts:253, never the way at line 253), p.from (src/code/rendering/svg-figures.ts:254, never the way at line 254), p.until (src/code/rendering/svg-figures.ts:254, never the way at line 254), !l.active (src/code/rendering/svg-figures.ts:256, never the way at line 256), mk.role === DateRole.deadline (src/code/rendering/svg-figures.ts:260, never the way not written), mk.role === DateRole.review (src/code/rendering/svg-figures.ts:264, never the way at line 266), f.type === FigureType.graph && f.nodes.length > gd.explored (src/code/rendering/svg-figures.ts:292, never the way at line 293) | [Figures in SVG](rendering.md#SvgFigures) | to be assigned |  |
| warning | `branch-untested` | 6 branches the scenarios do not run each way: play the case that takes the way left: p.from (src/code/rendering/text-figures.ts:48, never the way not written), p.until (src/code/rendering/text-figures.ts:49, never the way not written), m.role !== DateRole.start && m.role !== DateRole.end (src/code/rendering/text-figures.ts:51, never the way not written), e (src/code/rendering/text-figures.ts:65, never the way at line 65), e.to === ref (src/code/rendering/text-figures.ts:81, never the way at line 81), e.active (src/code/rendering/text-figures.ts:82, never the way at line 82) | [Figures as text](rendering.md#TextFigures) | to be assigned |  |
