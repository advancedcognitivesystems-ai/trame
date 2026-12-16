# Snapshot

*The exact state expected on 16 December 2026, without history: the values in force, without the amendments that produced them.*

## Documents · Appearance

### Drawing of the explorer

Decision · `ExplorerDrawing`

- Decided by: trame
- Value: { width: 976, margin: 6, narrowest: 620, charWidth: 7.4, radius: { frame: 9, box: 7 }, layer: { head: 30, pad: 14, rankBaseline: 19 }, map: { columns: 5, height: 72, across: 16, down: 16, gap: 22, kindBottom: 22, nodes: { columns: 4, height: 46, gap: 16, kindBottom: 9 } }, focus: { columns: 4, height: 62, across: 16, down: 16, gap: 24, left: 30, rail: 14, tie: 15, kindBottom: 9 }, text: { inset: 10, firstLine: 19, lineHeight: 15, lines: 2, kindExtra: 4 }, strip: { inset: 10, bottom: 12, height: 4 }, open: { radius: 5, inset: 10 }, link: { curve: 26, base: 1, widest: 6, precision: 1 }, more: { baseline: 4 }, neighbours: 15, trail: 8 }

### Drawing of a graph

Decision · `GraphDrawing`

- Decided by: trame
- Value: { box: { width: 178, height: 60, radius: 7, inset: 10, firstLine: 19, lineHeight: 15, kindBottom: 9 }, open: { radius: 5, inset: 10 }, gaps: { across: 22, down: 62 }, margin: 10, head: 30, title: { chars: 24, lines: 2, cut: 2 }, kind: { chars: 27 }, passes: 8, arch: { rise: 34, label: 26 }, labelBaseline: 4, narrowest: 0.62, marker: { box: 10, tip: 9, size: 7 }, explored: 40 }

### Legend of a graph

Decision · `LegendDrawing`

- Decided by: trame
- Value: { line: { width: 26, height: 8, stroke: 2 }, box: { width: 18, height: 12, inset: 1, radius: 2, faded: 0.45 }, dot: { size: 12, radius: 5 }, dashes: { inferred: 2 3, computed: 6 4, discarded: 5 4, history: 3 2 } }

### Motion

Decision · `Motion`

- Decided by: trame
- Value: { duration-pulse: 1s, duration-flash: 1.6s }

### Narrow screen

Decision · `NarrowScreen`

- Decided by: trame
- Value: 920px

### Opacities

Decision · `Opacities`

- Decided by: trame
- Value: { opacity-full: 1, opacity-strong: 0.85, opacity-medium: 0.6, opacity-muted: 0.45, opacity-faint: 0.35, opacity-faintest: 0.3, opacity-link: 0.1, opacity-link-dimmed: 0 }

### Page layout

Decision · `PageLayout`

- Decided by: trame
- Value: { side-width: 300px, page-width: 1320px, measure: 80ch, date-min: 62px, dot-size: 8px, badge-min: 20px, screen-height: 100vh, full: 100%, fraction: 1fr, track-fill: minmax(0, 1fr), indent-compact: 1.1em, indent-doc: 1.2em, date-mark-line: 1.2em }

### Palette

Decision · `Palette`

- Decided by: trame
- Value: { light: { bg: #f3f5f6, panel: #ffffff, ink: #17202a, muted: #5a6672, line: #d9e0e5, accent: #34509a, accent-soft: #e5ebf7, ok: #26734a, ok-soft: #e1f1e7, warn: #9a6200, warn-soft: #fbf0d9, bad: #ad2a22, bad-soft: #f9e3e1, unk: #65707c, unk-soft: #e9edf0, term-bg: #121820, term-ink: #d8dee5, term-dim: #7f8b97 }, dark: { bg: #0e1217, panel: #151b22, ink: #e4e9ee, muted: #98a3ae, line: #29323c, accent: #93abef, accent-soft: #1e2a44, ok: #7fd19b, ok-soft: #173325, warn: #f2c063, warn-soft: #3a2d12, bad: #f08a80, bad-soft: #3d1c1a, unk: #a5afb9, unk-soft: #222a33, term-bg: #0a0e13, term-ink: #d8dee5, term-dim: #7f8b97 }, statuses: { held: { fill: ok-soft, stroke: ok }, blocked: { fill: warn-soft, stroke: warn }, violated: { fill: bad-soft, stroke: bad }, unknown: { fill: unk-soft, stroke: unk }, neutral: { fill: panel, stroke: muted } }, ink: ink }

### Radii

Decision · `Radii`

- Decided by: trame
- Value: { radius-2xs: 3px, radius-xs: 4px, radius-sm: 5px, radius-md: 6px, radius-lg: 7px, radius-xl: 8px, radius-2xl: 10px, radius-3xl: 14px, radius-round: 50% }

### Spacing

Decision · `Spacing`

- Decided by: trame
- Value: { space-none: 0, space-hairline: 1px, space-3xs: 2px, space-2xs: 4px, space-xs: 6px, space-sm: 8px, space-md: 10px, space-lg: 12px, space-xl: 14px, space-2xl: 16px, space-3xl: 18px, space-4xl: 20px, space-5xl: 40px, inset-toggle: 3px, stack-list-item: 3px, inset-control-block: 7px, inset-control-inline: 9px, inset-cell-block: 7px, inset-pill-inline: 7px, stack-h4: 22px, offset-anchor: 24px, page-inset-top: 28px, page-inset-bottom: 64px, page-inset-bottom-narrow: 48px, safe-area-default: 0px }

### Strokes

Decision · `Strokes`

- Decided by: trame
- Value: { line-width: 1px, focus-width: 2px, focus-offset: 2px, underline-offset: 2px, stroke-grid: 1, stroke-box: 1.2, stroke-edge: 1.3, stroke-today: 1.4, stroke-open: 1.5, stroke-strong: 2, stroke-winner: 2.2, stroke-focus: 2.4, stroke-halo: 4px, dash-history: 5 3, dash-inferred: 2 3, dash-computed: 6 4, dash-discarded: 5 4, dash-today: 4 3 }

### Drawing of a timeline

Decision · `TimelineDrawing`

- Decided by: trame
- Value: { width: 920, label: 240, row: 36, top: 40, pad: 18, narrowest: 640, titleChars: 32, period: { y: 10, height: 12, radius: 6, shortest: 4 }, mark: { centre: 16, top: 8, bottom: 24, half: 7, radius: 5 }, grid: { above: 8 }, tick: { x: 4, above: 12 }, lane: { title: 15, kind: 29 }, today: { above: 26, below: 4, label: 5 }, bottom: 12, shortestSpan: 1 }

### Type scale

Decision · `TypeScale`

- Decided by: trame
- Value: { text-2xs: 11px, text-xs: 11.5px, text-sm: 12px, text-md: 12.5px, text-lg: 13px, text-xl: 13.5px, text-2xl: 14px, text-3xl: 15px, text-date-mark: 10px, text-edge: 10.5px, text-doc: 16px, text-code: 0.82em, text-h1: 2rem, text-h1-narrow: 1.6rem, text-h3: 1.28rem, weight-regular: 400, weight-medium: 500, weight-semibold: 600, leading-h1: 1.15, leading-date: 1.2, leading-h3: 1.25, leading-table: 1.4, leading-ui: 1.5, leading-code: 1.55, leading-pre: 1.6, leading-doc: 1.62, tracking-tight: -0.01em, tracking-xs: 0.02em, tracking-sm: 0.03em, tracking-md: 0.06em, tracking-lg: 0.08em, tracking-xl: 0.09em }

### Typography

Decision · `Typography`

- Decided by: trame
- Value: { fonts: { font-doc: "Literata", "Iowan Old Style", Georgia, serif, font-ui: "Instrument Sans", "Segoe UI", system-ui, sans-serif, font-mono: "JetBrains Mono", ui-monospace, "SFMono-Regular", Menlo, monospace }, loading: https://fonts.googleapis.com, https://fonts.gstatic.com, https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Literata:opsz,wght@7..72,400;7..72,500;7..72,600&display=swap }

## Documents · The page in a browser

### The page is assembled

Architecture decision · `ThePageIsAssembled` · **held**

- Decided by: trame
- Context: The page's script built by hand what it shared with the engine and wrote its values (classes, identifiers, the explorer's geometry) as literals the catalogue could not see: a change in the graph did not reach it.
- Consequences: The page's program is written by the assembly, like the command line's: the values of the graph frozen in it, its bodies wired, the browser's implementations chosen for the project's environment of a browser. It carries the modules of the graph its bodies use, which makes it heavier. Offered by the library (since 0.5.0), it is assembled by each project with its own choices.
- Rejected: Values passed to the script in the page, the script would still build its functions by hand, outside the graph; The page drawn whole by the engine, the explorer's states are too many to draw in advance
- Serves: A graph shown in a page, for every project
- Applied by: The page in a browser, Explorer of a graph

### The page in a browser

Component · `PageApp`

- Owner: trame
- Language: typescript
- Startup: { exposure: std/platform.PageLoading }

### Decompression

Port · `Decompression`

- Owner: trame
- Declared effects: 

### Feed of the graph

Port · `GraphFeed`

- Owner: trame
- Declared effects: { packed: display, live: display, follow: network, asynchronous }

### Amendments from the page

Port · `PageAmendments`

- Owner: trame
- Declared effects: { available: display, send: network, asynchronous }

### Evidence from the page

Port · `PageEvidence`

- Owner: trame
- Declared effects: { available: display, give: network, asynchronous }

### Memory of the page

Port · `PageMemory`

- Owner: trame
- Declared effects: { recall: read, keep: write }

### Window of the page

Port · `PageWindow`

- Owner: trame
- Declared effects: display

### Explorer of a graph

Function · `ExplorerFigures` · **held**

- Owner: trame
- Parameters: { html: std/html.Html, svg: std/html.Svg, aria: std/html.Aria, css: std/html.Css, page: page.ThePage, markup: markup.DocumentMarkup, figures: markup.FigureMarkup, explorer: markup.ExplorerMarkup, drawing: appearance.ExplorerDrawing, element: html.HtmlElement, start: html.HtmlStartTag, empty: html.SelfClosingTag, path: html.PathData, declaration: html.CssDeclaration, escape: html.EscapedText, common: rendering.Common, words: page.PageWords, messages: rendering.RenderingMessages, punctuation: language.Punctuation, counts: std/algebra.Counts, sequences: std/algebra.Sequences, texts: std/algebra.Texts }
- Serves: A graph shown in a page, for every project
- Depends on: The page, Documents in the page, Figures in the page, The explorer of a graph, Drawing of the explorer, HTML element, Start tag, Self-closing tag, Path data, Declaration, Escaped text, Common rendering, Words of the page, Words of the renderers, Punctuation

### Show the graph

Entry point · `ShowGraph` · **unknown**

- Owner: trame
- Trigger: { type: load }
- Parameters: { window: browser.PageWindow, memory: browser.PageMemory, feed: browser.GraphFeed, unpacking: browser.Decompression, amendments: browser.PageAmendments, evidence: browser.PageEvidence, explorer: browser.ExplorerFigures, common: rendering.Common, page: page.ThePage, regions: page.PageRegions, modes: page.RenderingModes, highlighting: page.MachineHighlighting, markup: markup.DocumentMarkup, around: markup.AroundMarkup, explorerMarkup: markup.ExplorerMarkup, drawing: appearance.ExplorerDrawing, ids: rendering.DocumentIds, slots: rendering.SentenceSlots, punctuation: language.Punctuation, language: language.DocumentLanguage, html: std/html.Html, aria: std/html.Aria, events: std/web.UiEvents, view: std/web.CssomView, iso: std/measures.Iso8601, file: std/text.TextFile, element: html.HtmlElement, escape: html.EscapedText, attribute: html.AttributeSelector, presence: html.AttributePresence, selectors: html.SelectorList, classSelector: html.ClassSelector, words: page.PageWords, counts: std/algebra.Counts, sequences: std/algebra.Sequences, texts: std/algebra.Texts }
- Serves: A graph shown in a page, for every project
- Part of: The page in a browser
- Depends on: Window of the page, Memory of the page, Feed of the graph, Decompression, Amendments from the page, Evidence from the page, Explorer of a graph, Common rendering, The page, Regions of the page, The renderings of a document, Files for tools in the page, Documents in the page, Around the documents, The explorer of a graph, Drawing of the explorer, Names of the documents, Places in a sentence, Punctuation, The language of the documents, HTML element, Escaped text, Attribute selector, Attribute presence, Selector list, Class selector, Words of the page

### Amendments sent to trame dev

Implementation · `BrowserAmendments`

- Owner: trame
- Parameters: { page: page.ThePage, service: page.DevService, http: std/web.Http, media: std/web.MediaTypes }
- Implements: Amendments from the page
- Depends on: The page, What trame dev serves

### The browser's gzip

Implementation · `BrowserDecompression`

- Owner: trame
- Parameters: { packing: page.PackedGraph, ecma: std/ecmascript.EcmaScript }
- Implements: Decompression
- Depends on: A page carries its graph compressed

### Evidence sent to trame dev

Implementation · `BrowserEvidence`

- Owner: trame
- Parameters: { page: page.ThePage, service: page.DevService, http: std/web.Http, media: std/web.MediaTypes }
- Implements: Evidence from the page
- Depends on: The page, What trame dev serves

### The globals of the page, and trame dev

Implementation · `BrowserFeed`

- Owner: trame
- Parameters: { page: page.ThePage, service: page.DevService, values: std/algebra.ValueTypes }
- Implements: Feed of the graph
- Depends on: The page, What trame dev serves

### Local storage

Implementation · `BrowserMemory`

- Owner: trame
- Parameters: { page: page.ThePage }
- Implements: Memory of the page
- Depends on: The page

### The browser's window

Implementation · `BrowserWindow`

- Owner: trame
- Parameters: { motion: std/web.MediaQueries5, feature: html.MediaFeature, counts: std/algebra.Counts }
- Implements: Window of the page
- Depends on: Media feature

## Documents · Compositions

### The documents' choices, taken whole

Architecture decision · `DocumentsTakenWhole`

- Decided by: trame
- Context: Every project that writes, answers or shows documents makes the same choices of the library's realizations: written in each, they would be copied, and fall out of step with each release.
- Consequences: A project takes a composition by a choice of its own, in its environments, and adopts this decision; what a release of the library adds to a composition reaches it with the release.
- Rejected: The choices written by each project, the same list everywhere, copied, to keep in step with the library by hand
- Serves: Documents rendered once, for every project, A graph shown in a page, for every project
- Applied by: In the language decided, Documents in their syntaxes, Answers in every format, The page made on a machine, The page in a browser

### Answers in every format

Technical choice · `AnswersInEveryFormat`

- Decided by: trame
- Context: --format is an option of every command (std's): a project offers the formats, its default first.
- Chooses: Documents at a terminal, Documents in Markdown
- Serves: Documents rendered once, for every project

### In the language decided

Technical choice · `DocumentsInTheirLanguage`

- Decided by: trame
- Context: The views speak one language, which the library decides: every project writes and shows its documents in it.
- Chooses: In the language decided
- Serves: Documents rendered once, for every project

### Documents in their syntaxes

Technical choice · `DocumentsInTheirSyntaxes`

- Decided by: trame
- Context: A document is read in a file, at a terminal and in a page: one renderer writes it in the syntax of each place, which a project chooses.
- Rejected: Another syntax for files, Markdown is what a repository shows, and Mermaid what it draws, without a tool of their own
- Chooses: In the language decided, Markdown writer, Mermaid diagrams, Plain text writer, Figures as text, HTML writer, Figures in SVG
- Takes: In the language decided
- Serves: Documents rendered once, for every project

### The page in a browser

Technical choice · `ThePageInABrowser`

- Decided by: trame
- Context: A project assembles the library's page for its own environment of a browser: what the program asks of the browser is what every browser has.
- Consequences: The browser's globals appear only in these implementations.
- Rejected: A framework for the page, a dependency, and its own way of writing the page, for a page that writes HTML strings and listens to a few events; Libraries for storage and decompression, every browser the page targets has local storage and gzip
- Chooses: In the language decided, The browser's window, Local storage, The globals of the page, and trame dev, Amendments sent to trame dev, Evidence sent to trame dev, The browser's gzip
- Takes: In the language decided
- Serves: A graph shown in a page, for every project

### The page made on a machine

Technical choice · `ThePageOnAMachine`

- Decided by: trame
- Context: The page's style sheets are files of the library; the graph a page carries is packed as every browser unpacks it.
- Chooses: Style sheets beside the library, gzip, in base64
- Serves: A graph shown in a page, for every project

## Documents · HTML

### Attribute presence

Syntax element · `AttributePresence` · **held**

- Owner: trame
- Section: Selectors Level 4, § 6.1 Attribute presence and value selectors
- Address: https://www.w3.org/TR/selectors-4/#attribute-representation
- Marks: { openBracket: { value: [, meaning: Opens an attribute selector }, closeBracket: { value: ], meaning: Closes it } }
- Parameters: { standard: std/html.Css }
- Examples: { input: data-ref, output: [data-ref] }
- Read as: { before: , after:  {} }

### Attribute selector

Syntax element · `AttributeSelector` · **held**

- Owner: trame
- Section: Selectors Level 4, § 6.1 Attribute presence and value selectors
- Address: https://www.w3.org/TR/selectors-4/#attribute-representation
- Marks: { openBracket: { value: [, meaning: Opens an attribute selector }, closeBracket: { value: ], meaning: Closes it }, equals: { value: =, meaning: The attribute has exactly this value }, quote: { value: ", meaning: Surrounds the value } }
- Parameters: { standard: std/html.Css }
- Examples: { input: data-theme, dark, output: [data-theme="dark"] }
- Read as: { before: , after:  {} }

### Class selector

Syntax element · `ClassSelector` · **held**

- Owner: trame
- Section: Selectors Level 4, § 6.6 Class selectors
- Address: https://www.w3.org/TR/selectors-4/#class-html
- Marks: { dot: { value: ., meaning: Begins a class selector } }
- Parameters: { standard: std/html.Css }
- Examples: { input: st-held, output: .st-held }
- Read as: { before: , after:  {} }

### Declaration

Syntax element · `CssDeclaration` · **held**

- Owner: trame
- Section: 5.4.6 Consume a declaration
- Address: https://www.w3.org/TR/css-syntax-3/#consume-declaration
- Marks: {  }
- Parameters: { standard: std/html.Css }
- Examples: { input: color-scheme, dark, output: color-scheme: dark; }
- Read as: { before: a { , after:  } }

### Rule

Syntax element · `CssRule` · **held**

- Owner: trame
- Section: 5.4.3 Consume a qualified rule
- Address: https://www.w3.org/TR/css-syntax-3/#consume-qualified-rule
- Marks: {  }
- Parameters: { standard: std/html.Css }
- Examples: { input: body, margin: 0;, output: body { margin: 0; } }

### Variable

Syntax element · `CssVariable` · **held**

- Owner: trame
- Section: CSS Custom Properties for Cascading Variables Level 1, § 3 Using cascading variables: the var() notation
- Address: https://www.w3.org/TR/css-variables-1/#using-variables
- Marks: { notation: { value: var, meaning: The function that reads a custom property }, dashes: { value: --, meaning: Begins the name of a custom property } }
- Parameters: { standard: std/html.Css }
- Examples: { input: accent, output: var(--accent) }
- Read as: { before: a { color: , after: ; } }

### Custom property

Syntax element · `CustomProperty` · **held**

- Owner: trame
- Section: CSS Custom Properties for Cascading Variables Level 1, § 2 Defining custom properties
- Address: https://www.w3.org/TR/css-variables-1/#defining-variables
- Marks: { dashes: { value: --, meaning: Begins the name of a custom property } }
- Parameters: { standard: std/html.Css, declaration: html.CssDeclaration }
- Examples: { input: bg, #f3f5f6, output: --bg: #f3f5f6; }
- Read as: { before: :root { , after:  } }
- Depends on: Declaration

### DOCTYPE

Syntax element · `Doctype` · **held**

- Owner: trame
- Section: 13.1.1 The DOCTYPE
- Address: https://html.spec.whatwg.org/multipage/syntax.html#the-doctype
- Marks: { doctype: { value: <!doctype html>, meaning: The DOCTYPE, in lower case, which HTML allows } }
- Parameters: { standard: std/html.Html }
- Examples: { input: , output: <!doctype html> }

### Escaped text

Syntax element · `EscapedText` · **held**

- Owner: trame
- Section: 13.1.4 Character references
- Address: https://html.spec.whatwg.org/multipage/syntax.html#character-references
- Marks: { ampersand: { value: &, meaning: Opens a character reference }, quotationMark: { value: ", meaning: Closes the value of an attribute }, amp: { value: &amp;, meaning: The reference written for an ampersand }, lt: { value: &lt;, meaning: The reference written for a less-than sign }, gt: { value: &gt;, meaning: The reference written for a greater-than sign }, quot: { value: &quot;, meaning: The reference written for a quotation mark } }
- Parameters: { standard: std/html.Html }
- Examples: { input: a < b & "c" > d, output: a &lt; b &amp; &quot;c&quot; &gt; d }, { input: &lt;, output: &amp;lt; }
- Read as: { before: <p title=", after: "></p> }

### Attributes

Syntax element · `HtmlAttributes` · **held**

- Owner: trame
- Section: 13.1.2.3 Attributes
- Address: https://html.spec.whatwg.org/multipage/syntax.html#attributes-2
- Marks: { equals: { value: =, meaning: Separates the name of an attribute from its value }, quote: { value: ", meaning: Surrounds the value of an attribute } }
- Parameters: { standard: std/html.Html, texts: std/algebra.Texts }
- Examples: { input: { id: Goal }, output:  id="Goal" }, { input: { class: banner, hidden: true }, output:  class="banner" hidden }
- Read as: { before: <a, after: > }

### Element over several lines

Syntax element · `HtmlBlock` · **held**

- Owner: trame
- Section: 13.1.2 Elements
- Address: https://html.spec.whatwg.org/multipage/syntax.html#elements-2
- Marks: { indent: { value:   , meaning: Two spaces per level of nesting } }
- Parameters: { standard: std/html.Html, startTag: html.HtmlStartTag, endTag: html.HtmlEndTag }
- Examples: { input: main, {  }, <article class="doc" id="doc"></article>, output: <main>,   <article class="doc" id="doc"></article>, </main> }
- Depends on: Start tag, End tag

### HTML element

Syntax element · `HtmlElement` · **held**

- Owner: trame
- Section: 13.1.2 Elements
- Address: https://html.spec.whatwg.org/multipage/syntax.html#elements-2
- Marks: {  }
- Parameters: { standard: std/html.Html, startTag: html.HtmlStartTag, endTag: html.HtmlEndTag }
- Examples: { input: summary, {  }, The code, output: <summary>The code</summary> }
- Depends on: Start tag, End tag

### End tag

Syntax element · `HtmlEndTag` · **held**

- Owner: trame
- Section: 13.1.2.2 End tags
- Address: https://html.spec.whatwg.org/multipage/syntax.html#end-tags
- Marks: { slash: { value: /, meaning: After the less-than sign: the tag closes the element } }
- Parameters: { standard: std/html.Html }
- Examples: { input: details, output: </details> }
- Read as: { before: <details>, after:  }

### Heading of a rank

Syntax element · `HtmlHeading` · **held**

- Owner: trame
- Section: 4.3.6 The h1, h2, h3, h4, h5, and h6 elements
- Address: https://html.spec.whatwg.org/multipage/sections.html#the-h1,-h2,-h3,-h4,-h5,-and-h6-elements
- Marks: { prefix: { value: h, meaning: Before the rank of a heading: the name of its element } }
- Parameters: { standard: std/html.Html, element: html.HtmlElement }
- Examples: { input: 2, {  }, Cards, output: <h2>Cards</h2> }
- Depends on: HTML element

### Start tag

Syntax element · `HtmlStartTag` · **held**

- Owner: trame
- Section: 13.1.2.1 Start tags
- Address: https://html.spec.whatwg.org/multipage/syntax.html#start-tags
- Marks: {  }
- Parameters: { standard: std/html.Html, attributes: html.HtmlAttributes }
- Examples: { input: a, { id: Goal }, output: <a id="Goal"> }
- Depends on: Attributes

### JSON in a script

Syntax element · `JsonInScript` · **held**

- Owner: trame
- Section: 4.12.1.3 Restrictions for contents of script elements
- Address: https://html.spec.whatwg.org/multipage/scripting.html#restrictions-for-contents-of-script-elements
- Marks: { escape: { value: \u003c, meaning: The less-than sign, as a JSON escape (RFC 8259, § 7) } }
- Parameters: { standard: std/html.Html }
- Examples: { input: { title: </script> }, output: {"title":"\u003c/script>"} }
- Read as: { before: x = , after:  }

### Media feature

Syntax element · `MediaFeature` · **held**

- Owner: trame
- Section: Media Queries Level 4, § 2.4 Media features
- Address: https://www.w3.org/TR/mediaqueries-4/#mq-features
- Marks: {  }
- Parameters: { standard: std/html.Css }
- Examples: { input: prefers-color-scheme, dark, output: (prefers-color-scheme: dark) }
- Read as: { before: @media , after:  {} }

### Media rule

Syntax element · `MediaRule` · **held**

- Owner: trame
- Section: CSS Conditional Rules Level 3, § 6 Media-specific style sheets: the @media rule
- Address: https://www.w3.org/TR/css-conditional-3/#at-media
- Marks: { keyword: { value: @media, meaning: Opens a media rule } }
- Parameters: { standard: std/html.Css }
- Examples: { input: (prefers-color-scheme: dark), body { margin: 0; }, output: @media (prefers-color-scheme: dark) { body { margin: 0; } } }

### Negation

Syntax element · `NegationSelector` · **held**

- Owner: trame
- Section: Selectors Level 4, § 4.3 The negation pseudo-class
- Address: https://www.w3.org/TR/selectors-4/#negation
- Marks: { pseudoClass: { value: :not, meaning: The negation pseudo-class } }
- Parameters: { standard: std/html.Css }
- Examples: { input: [data-theme="light"], output: :not([data-theme="light"]) }
- Read as: { before: , after:  {} }

### Path data

Syntax element · `PathData` · **held**

- Owner: trame
- Section: 9.3 Path data
- Address: https://www.w3.org/TR/SVG2/paths.html#PathData
- Marks: { moveTo: { value: M, meaning: Starts the path at a point }, curveTo: { value: C, meaning: A cubic curve: two control points, then its end }, lineTo: { value: L, meaning: A straight line to a point }, close: { value: z, meaning: Closes the path, back to its start } }
- Parameters: { standard: std/html.Svg }
- Examples: { input: 89, 60, { via: 89, 91, 111, 91, to: 111, 122 }, false, output: M89,60 C89,91 111,91 111,122 }, { input: 5, 8, { to: 12, 16 }, { to: 5, 24 }, true, output: M5,8 L12,16 L5,24 z }

### Script

Syntax element · `ScriptElement` · **held**

- Owner: trame
- Section: 4.12.1.3 Restrictions for contents of script elements
- Address: https://html.spec.whatwg.org/multipage/scripting.html#restrictions-for-contents-of-script-elements
- Marks: { tag: { value: script, meaning: The element of code run by the page }, endTagOpen: { value: </script, meaning: What would end the element in its text }, escaped: { value: <\/script, meaning: The same text for the code, which no longer ends the element }, everyCase: { value: gi, meaning: Every occurrence, whatever its case }, commentOpen: { value: <!--, meaning: What would let a later start tag of a script swallow the end of the element }, commentEscaped: { value: <\!--, meaning: The same text for the code: a backslash before a character that needs none } }
- Parameters: { standard: std/html.Html, element: html.HtmlElement }
- Examples: { input: const s = "</SCRIPT>", output: <script>const s = "<\/script>"</script> }, { input: const s = "<!--", output: <script>const s = "<\!--"</script> }
- Depends on: HTML element

### Selector list

Syntax element · `SelectorList` · **held**

- Owner: trame
- Section: Selectors Level 4, § 4.1 Selector lists
- Address: https://www.w3.org/TR/selectors-4/#grouping
- Marks: {  }
- Parameters: { standard: std/html.Css }
- Examples: { input: [data-ref], [data-doc], output: [data-ref], [data-doc] }
- Read as: { before: , after:  {} }

### Self-closing tag

Syntax element · `SelfClosingTag` · **held**

- Owner: trame
- Section: 13.1.2.1 Start tags (the self-closing flag of foreign elements)
- Address: https://html.spec.whatwg.org/multipage/syntax.html#start-tags
- Marks: { slash: { value: /, meaning: Before the greater-than sign: the element has no content and no end tag } }
- Parameters: { standard: std/html.Html, attributes: html.HtmlAttributes }
- Examples: { input: path, { d: M7 5v16 }, output: <path d="M7 5v16"/> }
- Depends on: Attributes

## Documents · Language

### The language the documents are written in

Decision · `DocumentsWrittenIn`

- Decided by: trame
- Value: { tag: en-GB, punctuation: { parts:  · , items: , , givenBy:  ← , opensAside:  (, closesAside: ), clauses: ; , introduces: : , equals:  = , absent: — } }
- Rejected: Given by the engine, a value the page would have to carry in the graph it holds, and read at its start; Each project's own, the views speak one language: a project's documents would mix two

### How a number is written

Decision · `NumberDisplay`

- Decided by: trame
- Value: { base: 10, decimals: 2 }

### The language of the library's words

Decision · `WordsLanguage`

- Decided by: trame
- Value: { tag: en-GB }
- Rejected: std's language of its commands, a choice of std's, which may change for std's reasons

### The documents speak the views' language

Architecture decision · `TheViewsLanguage` · **held**

- Decided by: trame
- Context: A document says, in one line, what a view said and what a renderer wrote around it: two languages, or two ways of writing a date, would show in the same sentence.
- Consequences: The engine's g.lib, the renderers and the page read the same nodes, in every project: the library decides the language once (since 0.6.0), and Trame's own catalogs say the same.
- Rejected: The library's language, fixed in its code, a decision nobody could amend, outside the graph; Each project's decision of the language, the views' words are written once: a project that decided another would get documents in two languages
- Serves: Documents rendered once, for every project
- Applied by: Dates, Lists, Punctuation, Values with their units, In the language decided

### The language of the documents

Port · `DocumentLanguage`

- Owner: trame
- Declared effects: 

### Dates

Function · `Dates` · **held**

- Owner: trame
- Parameters: { language: language.DocumentLanguage }
- Serves: Documents rendered once, for every project
- Depends on: The language of the documents

### In the language decided

Function · `InTheDecidedLanguage` · **held**

- Owner: trame
- Parameters: { language: language.DocumentsWrittenIn }
- Serves: Documents rendered once, for every project
- Implements: The language of the documents
- Depends on: The language the documents are written in

### Lists

Function · `Lists` · **held**

- Owner: trame
- Parameters: { language: language.DocumentLanguage }
- Serves: Documents rendered once, for every project
- Depends on: The language of the documents

### Punctuation

Function · `Punctuation` · **held**

- Owner: trame
- Parameters: { language: language.DocumentLanguage }
- Serves: Documents rendered once, for every project
- Depends on: The language of the documents

### Values with their units

Function · `Units` · **held**

- Owner: trame
- Parameters: { display: language.NumberDisplay, counts: std/algebra.Counts, values: std/algebra.ValueTypes }
- Serves: Documents rendered once, for every project
- Depends on: How a number is written

## Documents · Markdown

### CommonMark

Standard · `CommonMark`

- Maintained by: trame
- Source: CommonMark Spec 0.31.2 (2024)
- Address: https://spec.commonmark.org/0.31.2/
- Constants: { endOfLine: { value: 
, meaning: Ends a line (§ 2.1: a line feed, U+000A) }, space: { value:  , meaning: Separates a mark from what it introduces (§ 2.1: U+0020) }, backtick: { value: `, meaning: Delimits code, inline or in a block (§ 4.5, § 6.1) }, asterisk: { value: *, meaning: Delimits emphasis (§ 6.2) } }

### GitHub Flavored Markdown

Standard · `Gfm`

- Maintained by: trame
- Source: GitHub Flavored Markdown Spec 0.29-gfm (2019)
- Address: https://github.github.com/gfm/
- Constants: { pipe: { value: |, meaning: Separates the cells of a table, and borders each row (§ 4.10) } }

### Anchor

Syntax element · `Anchor` · **held**

- Owner: trame
- Section: 4.5.1 The a element; 3.2.6 The id attribute
- Address: https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-a-element
- Marks: { tag: { value: a, meaning: The link element, here without content }, attribute: { value: id, meaning: The identifier that the fragment of an address targets } }
- Parameters: { standard: std/html.Html, element: html.HtmlElement, texts: std/algebra.Texts }
- Examples: { input: Goal, output: <a id="Goal"></a> }
- Depends on: HTML element

### Backtick string

Syntax element · `BacktickString` · **held**

- Owner: trame
- Section: 6.1 Code spans (backtick string); 4.5 Fenced code blocks
- Address: https://spec.commonmark.org/0.31.2/#backtick-string
- Marks: {  }
- Parameters: { standard: markdown.CommonMark, counts: std/algebra.Counts }
- Examples: { input: trame.json, 1, output: ` }, { input: a`b, 1, output: `` }, { input: const x = 1, 3, output: ``` }, { input: ```ts
x
```, 3, output: ```` }
- Defined by: CommonMark
- Depends on: CommonMark

### Blank line

Syntax element · `BlankLine` · **held**

- Owner: trame
- Section: 4.9 Blank lines
- Address: https://spec.commonmark.org/0.31.2/#blank-lines
- Marks: { blank: { value: , meaning: A line containing no characters, refines: { node: std/algebra.Texts, name: empty } } }
- Parameters: { standard: markdown.CommonMark }
- Examples: { input: # Title, Text, More text, output: # Title, , Text, More text,  }, { input: a, false, b, output: a, , b,  }
- Defined by: CommonMark
- Depends on: CommonMark

### Block quote

Syntax element · `BlockQuote` · **held**

- Owner: trame
- Section: 5.1 Block quotes
- Address: https://spec.commonmark.org/0.31.2/#block-quotes
- Marks: { marker: { value: >, meaning: Marks a line of a block quote } }
- Parameters: { standard: markdown.CommonMark }
- Examples: { input: All of them apply., output: > All of them apply. }
- Defined by: CommonMark
- Depends on: CommonMark

### Sequence of blocks

Syntax element · `Blocks` · **held**

- Owner: trame
- Section: 4.9 Blank lines
- Address: https://spec.commonmark.org/0.31.2/#blank-lines
- Marks: { maxBlankLines: { value: 1, meaning: The number of blank lines that separate two blocks, at most } }
- Parameters: { standard: markdown.CommonMark, blankLine: markdown.BlankLine, counts: std/algebra.Counts }
- Examples: { input: # Title, , Text, output: # Title

Text
 }, { input: a, b, output: a
b
 }
- Defined by: CommonMark
- Depends on: CommonMark, Blank line

### Code block

Syntax element · `CodeBlock` · **held**

- Owner: trame
- Section: 4.5 Fenced code blocks
- Address: https://spec.commonmark.org/0.31.2/#fenced-code-blocks
- Marks: { length: { value: 3, meaning: A fence has at least three backticks } }
- Parameters: { standard: markdown.CommonMark, backtickString: markdown.BacktickString }
- Examples: { input: ts, const x = 1, output: ```ts, const x = 1, ``` }, { input: md, ```ts, x, ```, output: ````md, ```ts, x, ```, ```` }
- Defined by: CommonMark
- Depends on: CommonMark, Backtick string

### Code span

Syntax element · `CodeSpan` · **held**

- Owner: trame
- Section: 6.1 Code spans
- Address: https://spec.commonmark.org/0.31.2/#code-spans
- Marks: { minLength: { value: 1, meaning: A single backtick is enough, if the text contains none } }
- Parameters: { standard: markdown.CommonMark, backtickString: markdown.BacktickString, texts: std/algebra.Texts }
- Examples: { input: trame.json, output: `trame.json` }, { input: a`b, output: ``a`b`` }, { input: `written: ${…}`, output: `` `written: ${…}` `` }, { input:  x , output: `  x  ` }
- Defined by: CommonMark
- Depends on: CommonMark, Backtick string

### Collapsible block

Syntax element · `Details` · **held**

- Owner: trame
- Section: 4.11.1 The details element; 4.11.2 The summary element
- Address: https://html.spec.whatwg.org/multipage/interactive-elements.html#the-details-element
- Marks: { tag: { value: details, meaning: The collapsible block }, summary: { value: summary, meaning: Its summary, always visible } }
- Parameters: { standard: std/html.Html, startTag: html.HtmlStartTag, endTag: html.HtmlEndTag, element: html.HtmlElement, blankLine: markdown.BlankLine }
- Examples: { input: The code, x, output: <details><summary>The code</summary>, , x, , </details> }
- Depends on: Start tag, End tag, HTML element, Blank line

### Emphasis

Syntax element · `Emphasis` · **held**

- Owner: trame
- Section: 6.2 Emphasis
- Address: https://spec.commonmark.org/0.31.2/#emphasis-and-strong-emphasis
- Marks: { count: { value: 1, meaning: One asterisk on each side } }
- Parameters: { standard: markdown.CommonMark }
- Examples: { input: The graph in force, output: *The graph in force* }
- Defined by: CommonMark
- Depends on: CommonMark

### Heading

Syntax element · `Heading` · **held**

- Owner: trame
- Section: 4.2 ATX headings
- Address: https://spec.commonmark.org/0.31.2/#atx-headings
- Marks: { hash: { value: #, meaning: Repeated as many times as the level of the heading }, maxLevel: { value: 6, meaning: The deepest level: beyond six hash signs, the line is no longer a heading } }
- Parameters: { standard: markdown.CommonMark }
- Examples: { input: 2, Goals, output: ## Goals }, { input: 9, Very deep, output: ###### Very deep }
- Defined by: CommonMark
- Depends on: CommonMark

### Link

Syntax element · `Link` · **held**

- Owner: trame
- Section: 6.3 Links
- Address: https://spec.commonmark.org/0.31.2/#links
- Marks: { openText: { value: [, meaning: Opens the text of the link }, closeText: { value: ], meaning: Closes the text of the link }, openDestination: { value: (, meaning: Opens the destination }, closeDestination: { value: ), meaning: Closes the destination } }
- Parameters: { standard: markdown.CommonMark }
- Examples: { input: Goal, product.md#Goal, output: [Goal](product.md#Goal) }
- Defined by: CommonMark
- Depends on: CommonMark

### List item

Syntax element · `ListItem` · **held**

- Owner: trame
- Section: 5.2 List items
- Address: https://spec.commonmark.org/0.31.2/#list-items
- Marks: { bullet: { value: -, meaning: Marks an item of an unordered list } }
- Parameters: { standard: markdown.CommonMark }
- Examples: { input: Owner: trame, output: - Owner: trame }
- Defined by: CommonMark
- Depends on: CommonMark

### Relative reference

Syntax element · `RelativeReference` · **held**

- Owner: trame
- Section: 4.2 Relative reference; 3.5 Fragment; 5.2.4 Remove dot segments
- Address: https://www.rfc-editor.org/rfc/rfc3986#section-4.2
- Marks: { segment: { value: /, meaning: Separates the segments of a path }, fragment: { value: #, meaning: Introduces the fragment: the anchor, in the target document }, parent: { value: .., meaning: The segment that goes up one level, out of a folder } }
- Parameters: { standard: std/web.Uri, texts: std/algebra.Texts, sequences: std/algebra.Sequences, counts: std/algebra.Counts }
- Examples: { input: docs/index.md, docs/product.md, Goal, output: product.md#Goal }, { input: docs/index.md, none, Graph, output: #Graph }, { input: docs/index.md, docs/product.md, output: product.md }, { input: docs/index.md, std/docs/algebra.md, Counts, output: ../std/docs/algebra.md#Counts }, { input: docs/index.md, ../std/docs/index.md, output: ../../std/docs/index.md }, { input: docs/index.md, src/product.ts, output: ../src/product.ts }

### Small text

Syntax element · `Small` · **held**

- Owner: trame
- Section: 4.5.4 The small element
- Address: https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-small-element
- Marks: { tag: { value: small, meaning: A side note, in small print } }
- Parameters: { standard: std/html.Html, element: html.HtmlElement }
- Examples: { input: Decision, output: <small>Decision</small> }
- Depends on: HTML element

### Strong emphasis

Syntax element · `StrongEmphasis` · **held**

- Owner: trame
- Section: 6.2 Strong emphasis
- Address: https://spec.commonmark.org/0.31.2/#emphasis-and-strong-emphasis
- Marks: { count: { value: 2, meaning: Two asterisks on each side } }
- Parameters: { standard: markdown.CommonMark }
- Examples: { input: held, output: **held** }
- Defined by: CommonMark
- Depends on: CommonMark

### Table

Syntax element · `Table` · **held**

- Owner: trame
- Section: 4.10 Tables
- Address: https://github.github.com/gfm/#tables-extension-
- Marks: {  }
- Parameters: { standard: markdown.Gfm, row: markdown.TableRow, delimiterRow: markdown.TableDelimiterRow }
- Examples: { input: Name, Role, Ada, author, output: | Name | Role |, |---|---|, | Ada | author | }
- Defined by: GitHub Flavored Markdown
- Depends on: GitHub Flavored Markdown, Table row, Delimiter row

### Table cell

Syntax element · `TableCell` · **held**

- Owner: trame
- Section: 4.10 Tables: a pipe in a cell
- Address: https://github.github.com/gfm/#tables-extension-
- Marks: { escape: { value: \, meaning: Comes before a pipe that belongs to the content } }
- Parameters: { standard: markdown.Gfm, commonMark: markdown.CommonMark }
- Examples: { input: a | b
c, output: a \| b c }
- Defined by: GitHub Flavored Markdown
- Depends on: GitHub Flavored Markdown, CommonMark

### Delimiter row

Syntax element · `TableDelimiterRow` · **held**

- Owner: trame
- Section: 4.10 Tables: the delimiter row
- Address: https://github.github.com/gfm/#tables-extension-
- Marks: { dash: { value: -, meaning: Fills the delimiter cell of a column }, length: { value: 3, meaning: The number of dashes per column } }
- Parameters: { standard: markdown.Gfm }
- Examples: { input: 3, output: |---|---|---| }
- Defined by: GitHub Flavored Markdown
- Depends on: GitHub Flavored Markdown

### Table row

Syntax element · `TableRow` · **held**

- Owner: trame
- Section: 4.10 Tables: a row
- Address: https://github.github.com/gfm/#tables-extension-
- Marks: {  }
- Parameters: { standard: markdown.Gfm, commonMark: markdown.CommonMark }
- Examples: { input: Name, Role, output: | Name | Role | }
- Defined by: GitHub Flavored Markdown
- Depends on: GitHub Flavored Markdown, CommonMark

## Documents · Documents in the page

### Around the documents

Decision · `AroundMarkup`

- Decided by: trame
- Value: { classes: { busy: busy, failed: failed, dot: dot, badge: badge, zero: zero, title: t, file: f, nodePick: node-pick, nodeViews: node-views, error: error, changes: changes, wide: wide, source: source, terminal: term, prompt: t-prompt, json: json, flash: flash }, json: { key: j-key, text: j-str, literal: j-lit, number: j-num }, attributes: { date: data-date, amendForm: data-amend-form, preview: data-preview, record: data-record, field: data-field, giveForm: data-give-form }, amend: { form: amend, result: amend-result, fields: { node: node, path: path, value: value, unit: unit, why: why, by: by, from: from, source: source, dryRun: dryRun } }, give: { fields: { node: node, verdict: verdict, by: by, for: for, subject: subject, language: language, note: note, signers: signers } } }

### Documents in the page

Decision · `DocumentMarkup`

- Decided by: trame
- Value: { classes: { reference: ref, open: open, rule: rule, pill: pill, published: pub, severity: sev, person: person, card: card, history: history, repealed: repealed, meta: meta, views: views, viewButton: chip-btn, nature: nature, inactive: inactive, facts: facts, resolution: resolution, child: child, tableWrap: table-wrap, code: code, codeSource: code-source, checksTitle: checks-title, validity: validity, summary: summary, intro: intro, figure: figure, figureScroll: figure-scroll, amendButton: amend-btn }, prefixes: { outcome: oc-, validity: va-, severity: sev- }, attributes: { reference: data-ref, doc: data-doc, view: data-view, node: data-node, figure: data-figure, amend: data-amend, value: data-value, way: data-way, units: data-units, give: data-give, givable: data-givable }, headings: { title: 1, section: 2, card: 3, nested: 4 } }
- Rejected: Inline styles, the page's themes and its narrow screen change the look, which a style sheet does once; One heading rank per level, below a card, the ranks run out, and the outline of a long document is unreadable

### The explorer of a graph

Decision · `ExplorerMarkup`

- Decided by: trame
- Value: { classes: { explorer: explorer, bar: explorer-bar, find: explorer-find, hint: explorer-hint, trail: trail, graph: explorer-graph, map: explorer-map, lighting: lighting, group: explorer-group, frame: frame, rank: rank, rail: explorer-rail, box: map-box, segment: map-seg, none: none, link: map-link, lit: lit, selected: selected, top: map-top, more: more }, attributes: { explore: data-explore, box: data-explore-box, place: data-box, more: data-explore-more, layer: data-layer, find: data-explore-find, from: data-a, to: data-b, selected: data-selected }, joints: { box: |, pair: > }, ids: { explorer: f, suggestions: -nodes } }

### Figures in the page

Decision · `FigureMarkup`

- Decided by: trame
- Value: { edge: fe, node: fn, nature: n-, role: r-, inactive: inactive, history: hist, focus: focus, box: box, kind: kind, open: open, arrows: { base: arrow, accent: arrow-accent, bad: arrow-bad, warn: arrow-warn }, markers: { base: arrow-base, accent: arrow-to-accent, bad: arrow-to-bad, warn: arrow-to-warn }, defs: figure-defs, legend: legend, samples: { base: lg-base, accent: lg-accent, bad: lg-bad, box: lg-box, open: lg-open }, timeline: tl, grid: grid, tick: tick, period: period, review: review, mark: mark, lane: lane-label, muted: muted, today: today }

## Documents · Mermaid

### Mermaid

Standard · `Mermaid`

- Maintained by: trame
- Source: Mermaid 11: flowcharts and Gantt charts
- Address: https://mermaid.js.org/intro/syntax-reference.html
- Constants: { indent: { value:   , meaning: Shifts a statement inside its block: Mermaid ignores it, it helps reading }, space: { value:  , meaning: Separates a keyword from what it introduces }, quote: { value: ", meaning: Surrounds a label }, language: { value: mermaid, meaning: The name of the language, in the info string of a code block that carries a diagram (GitHub, GitLab) } }

### Class definition

Syntax element · `ClassDefinition` · **held**

- Owner: trame
- Section: Flowcharts: classes
- Address: https://mermaid.js.org/syntax/flowchart.html#classes
- Marks: { keyword: { value: classDef, meaning: Defines a class } }
- Parameters: { standard: mermaid.Mermaid, styleProperties: mermaid.StyleProperties }
- Examples: { input: held, { fill: #e1f1e7, stroke: #26734a, textColour: #17202a }, output: classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a }
- Defined by: Mermaid
- Depends on: Mermaid, Style properties

### Flowchart

Syntax element · `Flowchart` · **held**

- Owner: trame
- Section: Flowcharts: direction
- Address: https://mermaid.js.org/syntax/flowchart.html#direction
- Marks: { keyword: { value: flowchart, meaning: Opens a flowchart }, down: { value: TB, meaning: From top to bottom }, right: { value: LR, meaning: From left to right }, up: { value: BT, meaning: From bottom to top }, left: { value: RL, meaning: From right to left } }
- Parameters: { standard: mermaid.Mermaid }
- Examples: { input: down, n0 --> n1, output: flowchart TB,   n0 --> n1 }
- Defined by: Mermaid
- Depends on: Mermaid

### Gantt chart

Syntax element · `Gantt` · **held**

- Owner: trame
- Section: Gantt: syntax, date format, axis format
- Address: https://mermaid.js.org/syntax/gantt.html#syntax
- Marks: { keyword: { value: gantt, meaning: Opens a Gantt chart }, dateFormat: { value: dateFormat, meaning: The format of the dates given to the tasks }, axisFormat: { value: axisFormat, meaning: The format of the dates on the axis }, title: { value: title, meaning: The title of the chart } }
- Parameters: { standard: mermaid.Mermaid }
- Examples: { input: YYYY-MM-DD, %d.%m, Around 17 October 2026, section Deadlines, output: gantt,   dateFormat YYYY-MM-DD,   axisFormat %d.%m,   title Around 17 October 2026,   section Deadlines }
- Defined by: Mermaid
- Depends on: Mermaid

### Name in a Gantt chart

Syntax element · `GanttName` · **held**

- Owner: trame
- Section: Gantt: syntax (the name of a task comes before the colon)
- Address: https://mermaid.js.org/syntax/gantt.html#syntax
- Marks: { colon: { value: :, meaning: Separates a name from its data: a name cannot contain one } }
- Parameters: { standard: mermaid.Mermaid }
- Examples: { input: Review: committee, output: Review  committee }
- Defined by: Mermaid
- Depends on: Mermaid

### Section

Syntax element · `GanttSection` · **held**

- Owner: trame
- Section: Gantt: sections
- Address: https://mermaid.js.org/syntax/gantt.html#syntax
- Marks: { keyword: { value: section, meaning: Opens a section } }
- Parameters: { standard: mermaid.Mermaid, name: mermaid.GanttName }
- Examples: { input: Period: free, In force : 2026-01-01, 2026-12-31, output: section Period  free,   In force : 2026-01-01, 2026-12-31 }
- Defined by: Mermaid
- Depends on: Mermaid, Name in a Gantt chart

### Task

Syntax element · `GanttTask` · **held**

- Owner: trame
- Section: Gantt: task syntax
- Address: https://mermaid.js.org/syntax/gantt.html#syntax
- Marks: { colon: { value: :, meaning: Separates the name of the task from its data }, comma: { value: ,, meaning: Separates the data } }
- Parameters: { standard: mermaid.Mermaid, name: mermaid.GanttName }
- Examples: { input: In force, 2026-01-01, 2026-12-31, output: In force : 2026-01-01, 2026-12-31 }
- Defined by: Mermaid
- Depends on: Mermaid, Name in a Gantt chart

### Label

Syntax element · `MermaidLabel` · **held**

- Owner: trame
- Section: Flowcharts: entity codes to escape characters
- Address: https://mermaid.js.org/syntax/flowchart.html#entity-codes-to-escape-characters
- Marks: { entity: { value: #quot;, meaning: Replaces a quotation mark in a label } }
- Parameters: { standard: mermaid.Mermaid }
- Examples: { input: The "graph", output: The #quot;graph#quot; }
- Defined by: Mermaid
- Depends on: Mermaid

### Link

Syntax element · `MermaidLink` · **held**

- Owner: trame
- Section: Flowcharts: links between nodes
- Address: https://mermaid.js.org/syntax/flowchart.html#links-between-nodes
- Marks: { solid: { value: -->, meaning: Solid stroke, with an arrowhead }, dotted: { value: -.->, meaning: Dotted stroke, with an arrowhead }, dottedOpen: { value: -.-, meaning: Dotted stroke, without an arrowhead }, thick: { value: ==>, meaning: Thick stroke, with an arrowhead }, bar: { value: |, meaning: Surrounds the text of the link } }
- Parameters: { standard: mermaid.Mermaid, label: mermaid.MermaidLabel }
- Examples: { input: n0, n1, dotted, Depends on, output: n0 -.->|Depends on| n1 }
- Defined by: Mermaid
- Depends on: Mermaid, Label

### Node

Syntax element · `MermaidNode` · **held**

- Owner: trame
- Section: Flowcharts: a node with text; styling: classes
- Address: https://mermaid.js.org/syntax/flowchart.html#a-node-with-text
- Marks: { open: { value: [, meaning: Opens the rectangle shape }, close: { value: ], meaning: Closes the rectangle shape }, lineBreak: { value: <br/>, meaning: Starts a new line in a label }, classMark: { value: :::, meaning: Attaches a class to the node } }
- Parameters: { standard: mermaid.Mermaid, label: mermaid.MermaidLabel }
- Examples: { input: n0, Palette, <small>Decision</small>, held, output: n0["Palette<br/><small>Decision</small>"]:::held }
- Defined by: Mermaid
- Depends on: Mermaid, Label

### Milestone

Syntax element · `Milestone` · **held**

- Owner: trame
- Section: Gantt: milestones
- Address: https://mermaid.js.org/syntax/gantt.html#milestones
- Marks: { tag: { value: milestone, meaning: Makes the task a milestone }, duration: { value: 0d, meaning: No duration } }
- Parameters: { standard: mermaid.Mermaid, ganttTask: mermaid.GanttTask }
- Examples: { input: Review, 2026-11-01, output: Review : milestone, 2026-11-01, 0d }
- Defined by: Mermaid
- Depends on: Mermaid, Task

### Node style

Syntax element · `NodeStyle` · **held**

- Owner: trame
- Section: Flowcharts: styling a node
- Address: https://mermaid.js.org/syntax/flowchart.html#styling-a-node
- Marks: { keyword: { value: style, meaning: Gives a style to nodes }, comma: { value: ,, meaning: Separates the identifiers of the nodes } }
- Parameters: { standard: mermaid.Mermaid, styleProperties: mermaid.StyleProperties }
- Examples: { input: n1, n2, { dashes: 4 3 }, output: style n1,n2 stroke-dasharray:4 3 }
- Defined by: Mermaid
- Depends on: Mermaid, Style properties

### Style properties

Syntax element · `StyleProperties` · **held**

- Owner: trame
- Section: Flowcharts: styling and classes
- Address: https://mermaid.js.org/syntax/flowchart.html#styling-and-classes
- Marks: { colon: { value: :, meaning: Separates the name of a property from its value }, comma: { value: ,, meaning: Separates two properties }, fill: { value: fill, meaning: The background colour }, stroke: { value: stroke, meaning: The outline colour }, textColour: { value: color, meaning: The colour of the text }, dashes: { value: stroke-dasharray, meaning: A dashed outline: the length of a dash, then of the gap }, opacity: { value: opacity, meaning: The opacity, from 0 (invisible) to 1 } }
- Parameters: { standard: mermaid.Mermaid }
- Examples: { input: { fill: #ffffff, stroke: #5a6672 }, output: fill:#ffffff,stroke:#5a6672 }
- Defined by: Mermaid
- Depends on: Mermaid

### Subgraph

Syntax element · `Subgraph` · **held**

- Owner: trame
- Section: Flowcharts: subgraphs
- Address: https://mermaid.js.org/syntax/flowchart.html#subgraphs
- Marks: { start: { value: subgraph, meaning: Opens the group }, end: { value: end, meaning: Closes the group }, open: { value: [, meaning: Opens the title }, close: { value: ], meaning: Closes the title } }
- Parameters: { standard: mermaid.Mermaid, label: mermaid.MermaidLabel }
- Examples: { input: engine, Trame · Engine, n0, output: subgraph engine["Trame · Engine"],   n0, end }
- Defined by: Mermaid
- Depends on: Mermaid, Label

## Documents · Packages

### The library of continuous integration

Package · `ContinuousIntegration`

- Owner: trame
- Name: ci
- Version: 0.16.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../../ci/releases/0.16.0
- Serves: Documents rendered once, for every project

### The judgment

Package · `Judgment`

- Owner: trame
- Name: judgment
- Version: 0.8.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../judgment/releases/0.8.0
- Serves: Documents rendered once, for every project

### Trame

Package · `Language`

- Owner: trame
- Name: trame
- Version: 171
- How it joins the graph: language
- Its path: ../../generations/g171
- Serves: Documents rendered once, for every project

### The people of the repository

Package · `People`

- Owner: trame
- Name: team
- Version: 0.3.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../team/releases/0.3.0
- Serves: Documents rendered once, for every project

### std

Package · `StandardLibrary`

- Owner: trame
- Name: std
- Version: 0.52.0
- How it joins the graph: library
- Its path: ../../std/releases/0.52.0
- Serves: Documents rendered once, for every project

## Documents · The page

### The renderings of a document

Vocabulary · `RenderingModes`

- Owner: trame
- Words: { rendered: The document as the page lays it out, in HTML, with its figures drawn, markdown: Its Markdown, as trame build writes it, text: Its plain text, as a command prints it in the terminal }

### Banner

Syntax element · `Banner` · **held**

- Owner: trame
- Section: Main area
- Marks: {  }
- Parameters: { standard: page.ThePage, regions: page.PageRegions, html: std/html.Html, element: html.HtmlElement, texts: std/algebra.Texts }
- Examples: { input: , output: <div class="banner" id="banner" hidden></div> }
- Defined by: The page
- Depends on: The page, Regions of the page, HTML element

### Brand

Syntax element · `Brand` · **held**

- Owner: trame
- Section: Side bar
- Marks: { brand: { value: brand, meaning: The class of the brand }, name: { value: brand-name, meaning: The class of the name and its subtitle } }
- Parameters: { standard: page.ThePage, html: std/html.Html, logo: page.Logo, block: html.HtmlBlock, element: html.HtmlElement }
- Examples: { input: trame, graph, output: <div class="brand">,   <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">,     <rect x="0" y="0" width="26" height="26" rx="6" fill="var(--accent-soft)"/>,     <g stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round" fill="none"><path d="M7 5v16M13 5v16M19 5v16"/></g>,     <g stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round" fill="none"><path d="M5 9h3M10 9h6M18 9h3M5 17h3M10 17h6M18 17h3"/></g>,   </svg>,   <div class="brand-name">trame <span>graph</span></div>, </div> }
- Defined by: The page
- Depends on: The page, Logo, Element over several lines, HTML element

### State of the compilation

Syntax element · `CompilationState` · **held**

- Owner: trame
- Section: Side bar
- Marks: {  }
- Parameters: { standard: page.ThePage, regions: page.PageRegions, html: std/html.Html, element: html.HtmlElement, texts: std/algebra.Texts }
- Examples: { input: , output: <div class="status" id="status"></div> }
- Defined by: The page
- Depends on: The page, Regions of the page, HTML element

### Dates

Syntax element · `DatePicker` · **held**

- Owner: trame
- Section: Side bar
- Marks: { paragraph: { value: p, meaning: The label is a paragraph }, labelId: { value: dates-label, meaning: The identifier of the label, which names the group } }
- Parameters: { standard: page.ThePage, regions: page.PageRegions, html: std/html.Html, aria: std/html.Aria, block: html.HtmlBlock, element: html.HtmlElement, texts: std/algebra.Texts }
- Examples: { input: Graph in force on, { said: Earlier days and versions:, places:  }, output: <div>,   <p class="label" id="dates-label">Graph in force on</p>,   <div class="dates" id="dates" role="group" aria-labelledby="dates-label"></div>,   <div class="date-note" id="date-note"></div>, </div> }, { input: Graph in force on, { said: Earlier days and versions:, places: { url: https://github.com/owner/project/commits/main/docs, name: GitHub } }, output: <div>,   <p class="label" id="dates-label">Graph in force on</p>,   <div class="dates" id="dates" role="group" aria-labelledby="dates-label"></div>,   <div class="date-note" id="date-note"></div>,   <p class="date-note">Earlier days and versions: <a href="https://github.com/owner/project/commits/main/docs" target="_blank">GitHub</a></p>, </div> }
- Defined by: The page
- Depends on: The page, Regions of the page, Element over several lines, HTML element

### Head of the document

Syntax element · `DocumentHead` · **held**

- Owner: trame
- Section: Main area
- Marks: { tag: { value: header, meaning: The head of the main content }, head: { value: doc-head, meaning: Its class }, path: { value: path, meaning: The class of the path } }
- Parameters: { standard: page.ThePage, regions: page.PageRegions, html: std/html.Html, block: html.HtmlBlock, element: html.HtmlElement, toggle: page.RenderingToggle, texts: std/algebra.Texts }
- Examples: { input: Rendering, Rendered, Markdown, Text, output: <header class="doc-head">,   <div class="path" id="doc-path"></div>,   <div class="toggle" id="toggle" role="group" aria-label="Rendering">,     <button type="button" id="view-rendered" aria-pressed="true">Rendered</button>,     <button type="button" id="view-markdown" aria-pressed="false">Markdown</button>,     <button type="button" id="view-text" aria-pressed="false">Text</button>,   </div>, </header> }
- Defined by: The page
- Depends on: The page, Regions of the page, Element over several lines, HTML element, Choice of rendering

### Document picker

Syntax element · `DocumentPicker` · **held**

- Owner: trame
- Section: Side bar
- Marks: { picker: { value: mobile-pick, meaning: The class of the picker, which the style sheet shows on small screens only }, labelTag: { value: label, meaning: The label of the select }, for: { value: for, meaning: The control a label names }, select: { value: select, meaning: The list of documents } }
- Parameters: { standard: page.ThePage, regions: page.PageRegions, html: std/html.Html, block: html.HtmlBlock, element: html.HtmlElement, texts: std/algebra.Texts }
- Examples: { input: Document, output: <div class="mobile-pick">,   <label class="label" for="doc-select">Document</label>,   <select id="doc-select"></select>, </div> }
- Defined by: The page
- Depends on: The page, Regions of the page, Element over several lines, HTML element

### Arrowheads of the figures

Syntax element · `FigureMarkers` · **held**

- Owner: trame
- Section: Figures
- Marks: {  }
- Parameters: { standard: page.ThePage, svg: std/html.Svg, aria: std/html.Aria, html: std/html.Html, figures: markup.FigureMarkup, drawing: appearance.GraphDrawing, counts: std/algebra.Counts, texts: std/algebra.Texts, block: html.HtmlBlock, element: html.HtmlElement, empty: html.SelfClosingTag, path: html.PathData }
- Examples: { input: , output: <svg class="figure-defs" width="0" height="0" aria-hidden="true">,   <defs><marker id="arrow-base" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="arrow" d="M0,0 L10,5 L0,10 z"/></marker><marker id="arrow-to-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="arrow-accent" d="M0,0 L10,5 L0,10 z"/></marker><marker id="arrow-to-bad" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="arrow-bad" d="M0,0 L10,5 L0,10 z"/></marker><marker id="arrow-to-warn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="arrow-warn" d="M0,0 L10,5 L0,10 z"/></marker></defs>, </svg> }
- Defined by: The page
- Depends on: The page, Figures in the page, Drawing of a graph, Element over several lines, HTML element, Self-closing tag, Path data

### Fonts

Syntax element · `FontLinks` · **held**

- Owner: trame
- Section: 4.6.7.11 Link type preconnect; 4.6.7.17 Link type stylesheet; 2.5.4 CORS settings attributes
- Address: https://html.spec.whatwg.org/multipage/links.html#link-type-preconnect
- Marks: { link: { value: link, meaning: A link from the page to a resource }, rel: { value: rel, meaning: What the resource is to the page }, href: { value: href, meaning: Its address }, preconnect: { value: preconnect, meaning: An origin to connect to before it is asked }, stylesheet: { value: stylesheet, meaning: A style sheet of the page }, crossorigin: { value: crossorigin, meaning: Fetched without credentials } }
- Parameters: { standard: std/html.Html, startTag: html.HtmlStartTag, texts: std/algebra.Texts }
- Examples: { input: https://fonts.example, https://files.example, https://fonts.example/css, output: <link rel="preconnect" href="https://fonts.example"><link rel="preconnect" href="https://files.example" crossorigin><link rel="stylesheet" href="https://fonts.example/css"> }
- Depends on: Start tag

### Logo

Syntax element · `Logo` · **held**

- Owner: trame
- Section: Brand
- Marks: { size: { value: 26, meaning: The side of the drawing, in pixels, and of the grid it is drawn on }, radius: { value: 6, meaning: The radius of the corners of the square }, thread: { value: 2.2, meaning: The width of a thread }, warp: { value: M7 5v16M13 5v16M19 5v16, meaning: The warp: three vertical threads }, weft: { value: M5 9h3M10 9h6M18 9h3M5 17h3M10 17h6M18 17h3, meaning: The weft: two horizontal threads, in pieces between the threads of warp }, background: { value: accent-soft, meaning: The colour of the square: the soft accent of the palette }, warpColour: { value: accent, meaning: The colour of the warp: the accent of the palette } }
- Parameters: { standard: page.ThePage, svg: std/html.Svg, aria: std/html.Aria, palette: appearance.Palette, counts: std/algebra.Counts, block: html.HtmlBlock, element: html.HtmlElement, empty: html.SelfClosingTag, variable: html.CssVariable }
- Examples: { input: , output: <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">,   <rect x="0" y="0" width="26" height="26" rx="6" fill="var(--accent-soft)"/>,   <g stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round" fill="none"><path d="M7 5v16M13 5v16M19 5v16"/></g>,   <g stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round" fill="none"><path d="M5 9h3M10 9h6M18 9h3M5 17h3M10 17h6M18 17h3"/></g>, </svg> }
- Defined by: The page
- Depends on: The page, Palette, Element over several lines, HTML element, Self-closing tag, Variable

### Main area

Syntax element · `MainArea` · **held**

- Owner: trame
- Section: Main area
- Marks: { tag: { value: main, meaning: The main content of the page }, article: { value: article, meaning: The document } }
- Parameters: { standard: page.ThePage, regions: page.PageRegions, html: std/html.Html, block: html.HtmlBlock, element: html.HtmlElement, banner: page.Banner, head: page.DocumentHead, texts: std/algebra.Texts }
- Examples: { input: { program: trame, subtitle: graph, dates: Dates, earlier: { said: Earlier:, places:  }, navigation: Views, document: Document, rendering: Rendering, renderings: Rendered, Markdown, Text }, output: <main>,   <div class="banner" id="banner" hidden></div>,   <header class="doc-head">,     <div class="path" id="doc-path"></div>,     <div class="toggle" id="toggle" role="group" aria-label="Rendering">,       <button type="button" id="view-rendered" aria-pressed="true">Rendered</button>,       <button type="button" id="view-markdown" aria-pressed="false">Markdown</button>,       <button type="button" id="view-text" aria-pressed="false">Text</button>,     </div>,   </header>,   <article class="doc" id="doc"></article>, </main> }
- Defined by: The page
- Depends on: The page, Regions of the page, Element over several lines, HTML element, Banner, Head of the document

### Rules of a narrow screen

Syntax element · `NarrowScreenRule` · **held**

- Owner: trame
- Section: Style
- Marks: { maxWidth: { value: max-width, meaning: The viewport is at most this wide (Media Queries Level 4, § 4.1 width) } }
- Parameters: { standard: page.ThePage, media: html.MediaRule, feature: html.MediaFeature }
- Examples: { input: 920px, .nav { display: none; }, output: @media (max-width: 920px) { .nav { display: none; } } }
- Defined by: The page
- Depends on: The page, Media rule, Media feature

### Navigation

Syntax element · `Navigation` · **held**

- Owner: trame
- Section: Side bar
- Marks: { tag: { value: nav, meaning: The region of navigation } }
- Parameters: { standard: page.ThePage, regions: page.PageRegions, html: std/html.Html, aria: std/html.Aria, element: html.HtmlElement, texts: std/algebra.Texts }
- Examples: { input: Documents and views, output: <nav class="nav" id="nav" aria-label="Documents and views"></nav> }
- Defined by: The page
- Depends on: The page, Regions of the page, HTML element

### Document of the page

Syntax element · `PageDocument` · **held**

- Owner: trame
- Section: Document
- Marks: { html: { value: html, meaning: The root element }, head: { value: head, meaning: What the document says of itself }, body: { value: body, meaning: What it shows }, title: { value: title, meaning: The title of the document }, style: { value: style, meaning: A style sheet written in the document }, meta: { value: meta, meaning: What the document says of itself, as a name and a content }, name: { value: name, meaning: The name of a meta element }, content: { value: content, meaning: Its content }, charset: { value: charset, meaning: The encoding of the document }, encoding: { value: utf-8, meaning: UTF-8, as the WHATWG Encoding standard labels it }, viewport: { value: viewport, meaning: How a mobile browser lays the page out (CSS Viewport Module Level 1) }, deviceWidth: { value: width=device-width, initial-scale=1, viewport-fit=cover, meaning: As wide as the device, not zoomed, drawn under the notch and the rounded corners }, hostFit: { value: claude:viewport-fit-sides, meaning: What the host that shows the page as an artifact (claude.ai) reads to draw it }, cover: { value: cover, meaning: To the edges of the screen } }
- Parameters: { standard: page.ThePage, htmlNames: std/html.Html, doctype: html.Doctype, startTag: html.HtmlStartTag, endTag: html.HtmlEndTag, element: html.HtmlElement, file: std/text.TextFile, texts: std/algebra.Texts }
- Examples: { input: { lang: en-GB, title: Trame graph, fonts: <link>, style: body { margin: 0; }, shell: <div class="app">, </div>, scripts: <script>start()</script> }, output: <!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="claude:viewport-fit-sides" content="cover">
<title>Trame graph</title>
<link>
<style>body { margin: 0; }</style>
</head>
<body>
<div class="app">
</div>
<script>start()</script>
</body>
</html>
 }, { input: { lang: en-GB, title: Trame graph, fonts: <link>, style: body { margin: 0; }, shell: <div class="app">, </div>, scripts: <script>start()</script>, fragment: true }, output: <title>Trame graph</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link>
<style>body { margin: 0; }</style>
<div class="app">
</div>
<script>start()</script>
 }
- Defined by: The page
- Depends on: The page, DOCTYPE, Start tag, End tag, HTML element

### Scripts of the page

Syntax element · `PageScripts` · **held**

- Owner: trame
- Section: Scripts
- Marks: {  }
- Parameters: { standard: page.ThePage, html: std/html.Html, script: html.ScriptElement, json: html.JsonInScript, member: std/typescript.MemberAccess, assignment: std/typescript.Assignment, texts: std/algebra.Texts }
- Examples: { input: start(), H4sIAAAA, true, output: <script>window.TRAME_DEV = true</script><script>window.TRAME_BUNDLE_GZIP = "H4sIAAAA"</script><script type="module">start()</script> }, { input: start(), none, none, output: <script type="module">start()</script> }
- Defined by: The page
- Depends on: The page, Script, JSON in a script

### Choice of rendering

Syntax element · `RenderingToggle` · **held**

- Owner: trame
- Section: Main area
- Marks: {  }
- Parameters: { standard: page.ThePage, modes: page.RenderingModes, regions: page.PageRegions, html: std/html.Html, aria: std/html.Aria, block: html.HtmlBlock, element: html.HtmlElement, sequences: std/algebra.Sequences }
- Examples: { input: Rendering, Rendered, Markdown, Text, output: <div class="toggle" id="toggle" role="group" aria-label="Rendering">,   <button type="button" id="view-rendered" aria-pressed="true">Rendered</button>,   <button type="button" id="view-markdown" aria-pressed="false">Markdown</button>,   <button type="button" id="view-text" aria-pressed="false">Text</button>, </div> }
- Defined by: The page
- Depends on: The page, The renderings of a document, Regions of the page, Element over several lines, HTML element

### Shell

Syntax element · `Shell` · **held**

- Owner: trame
- Section: Shell
- Marks: { app: { value: app, meaning: The class of the whole: a grid of the side bar and the main area } }
- Parameters: { standard: page.ThePage, html: std/html.Html, block: html.HtmlBlock, side: page.SideBar, main: page.MainArea, markers: page.FigureMarkers }
- Examples: { input: { program: trame, subtitle: graph, dates: Dates, earlier: { said: Earlier:, places:  }, navigation: Views, document: Document, rendering: Rendering, renderings: Rendered, Markdown, Text }, output: <div class="app">,   <aside class="side">,     <div class="brand">,       <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">,         <rect x="0" y="0" width="26" height="26" rx="6" fill="var(--accent-soft)"/>,         <g stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round" fill="none"><path d="M7 5v16M13 5v16M19 5v16"/></g>,         <g stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round" fill="none"><path d="M5 9h3M10 9h6M18 9h3M5 17h3M10 17h6M18 17h3"/></g>,       </svg>,       <div class="brand-name">trame <span>graph</span></div>,     </div>,     <div class="status" id="status"></div>,     <div>,       <p class="label" id="dates-label">Dates</p>,       <div class="dates" id="dates" role="group" aria-labelledby="dates-label"></div>,       <div class="date-note" id="date-note"></div>,     </div>,     <nav class="nav" id="nav" aria-label="Views"></nav>,     <div class="mobile-pick">,       <label class="label" for="doc-select">Document</label>,       <select id="doc-select"></select>,     </div>,   </aside>,   <main>,     <div class="banner" id="banner" hidden></div>,     <header class="doc-head">,       <div class="path" id="doc-path"></div>,       <div class="toggle" id="toggle" role="group" aria-label="Rendering">,         <button type="button" id="view-rendered" aria-pressed="true">Rendered</button>,         <button type="button" id="view-markdown" aria-pressed="false">Markdown</button>,         <button type="button" id="view-text" aria-pressed="false">Text</button>,       </div>,     </header>,     <article class="doc" id="doc"></article>,   </main>,   <svg class="figure-defs" width="0" height="0" aria-hidden="true">,     <defs><marker id="arrow-base" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="arrow" d="M0,0 L10,5 L0,10 z"/></marker><marker id="arrow-to-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="arrow-accent" d="M0,0 L10,5 L0,10 z"/></marker><marker id="arrow-to-bad" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="arrow-bad" d="M0,0 L10,5 L0,10 z"/></marker><marker id="arrow-to-warn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="arrow-warn" d="M0,0 L10,5 L0,10 z"/></marker></defs>,   </svg>, </div> }
- Defined by: The page
- Depends on: The page, Element over several lines, Side bar, Main area, Arrowheads of the figures

### Side bar

Syntax element · `SideBar` · **held**

- Owner: trame
- Section: Side bar
- Marks: { tag: { value: aside, meaning: The side bar is beside the main content }, side: { value: side, meaning: Its class } }
- Parameters: { standard: page.ThePage, html: std/html.Html, block: html.HtmlBlock, brand: page.Brand, state: page.CompilationState, dates: page.DatePicker, navigation: page.Navigation, picker: page.DocumentPicker }
- Examples: { input: { program: trame, subtitle: graph, dates: Dates, earlier: { said: Earlier:, places:  }, navigation: Views, document: Document, rendering: Rendering, renderings: Rendered, Markdown, Text }, output: <aside class="side">,   <div class="brand">,     <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">,       <rect x="0" y="0" width="26" height="26" rx="6" fill="var(--accent-soft)"/>,       <g stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round" fill="none"><path d="M7 5v16M13 5v16M19 5v16"/></g>,       <g stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round" fill="none"><path d="M5 9h3M10 9h6M18 9h3M5 17h3M10 17h6M18 17h3"/></g>,     </svg>,     <div class="brand-name">trame <span>graph</span></div>,   </div>,   <div class="status" id="status"></div>,   <div>,     <p class="label" id="dates-label">Dates</p>,     <div class="dates" id="dates" role="group" aria-labelledby="dates-label"></div>,     <div class="date-note" id="date-note"></div>,   </div>,   <nav class="nav" id="nav" aria-label="Views"></nav>,   <div class="mobile-pick">,     <label class="label" for="doc-select">Document</label>,     <select id="doc-select"></select>,   </div>, </aside> }
- Defined by: The page
- Depends on: The page, Element over several lines, Brand, State of the compilation, Dates, Navigation, Document picker

### Colours of a status

Syntax element · `StatusStyle` · **held**

- Owner: trame
- Section: Style
- Marks: { background: { value: background, meaning: The background of the pill (CSS Backgrounds Level 3) }, color: { value: color, meaning: The colour of its text (CSS Color Level 4) }, figureNode: { value: fn, meaning: The class of a node in a figure the script draws }, box: { value: box, meaning: The class of the box of that node } }
- Parameters: { standard: page.ThePage, css: std/html.Css, svg: std/html.Svg, rule: html.CssRule, declaration: html.CssDeclaration, variable: html.CssVariable, selector: html.ClassSelector }
- Examples: { input: held, ok-soft, ok, output: .st-held { background: var(--ok-soft); color: var(--ok); }, .fn.st-held rect.box { fill: var(--ok-soft); stroke: var(--ok); } }
- Defined by: The page
- Depends on: The page, Rule, Declaration, Variable, Class selector

### Theme

Syntax element · `Theme` · **held**

- Owner: trame
- Section: Style
- Marks: { root: { value: :root, meaning: The root element: its variables hold for the whole page }, colorScheme: { value: color-scheme, meaning: The scheme the browser draws its own controls in (CSS Color Adjustment Level 1) }, preference: { value: prefers-color-scheme, meaning: The scheme the system prefers (Media Queries Level 5) }, dark: { value: dark, meaning: The dark scheme, as both name it } }
- Parameters: { standard: page.ThePage, rule: html.CssRule, media: html.MediaRule, feature: html.MediaFeature, attribute: html.AttributeSelector, negation: html.NegationSelector, property: html.CustomProperty, declaration: html.CssDeclaration }
- Examples: { input: { bg: #fff }, { bg: #000 }, { font-ui: sans-serif }, { space-sm: 8px }, { radius-md: 6px }, output: :root { --bg: #fff; --font-ui: sans-serif; --space-sm: 8px; --radius-md: 6px; }, @media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { --bg: #000; color-scheme: dark; } }, :root[data-theme="dark"] { --bg: #000; color-scheme: dark; } }
- Defined by: The page
- Depends on: The page, Rule, Media rule, Media feature, Attribute selector, Negation, Custom property, Declaration

### What trame dev serves

Decision · `DevService`

- Decided by: trame
- Value: { page: /, /index.html, bundle: /bundle.json, events: /events, amend: /amend, evidence: /evidence, compiling: compiling, ready: bundle, host: localhost }

### Files for tools in the page

Decision · `MachineHighlighting`

- Decided by: trame
- Value: { pattern: (&quot;(?:[^&]|&(?!quot;))*?&quot;)(\s*:)?|\b(true|false|null)\b|(-?\d+(?:\.\d+)?), flags: g }

### A page carries its graph compressed

Decision · `PackedGraph`

- Decided by: trame
- Value: { format: gzip, encoding: base64 }
- Rejected: The graph in JSON, as it is, a page of 15 MB a date: slow to open, and too big for some hosts; Fewer dates in a page, reading the graph at another date is what an exported page is for; A compression library in the page, every browser decompresses gzip itself

### Regions of the page

Decision · `PageRegions`

- Decided by: trame
- Value: { status: status, dates: dates, dateNote: date-note, nav: nav, documents: doc-select, nodes: node-select, banner: banner, bannerClose: banner-close, toggle: toggle, rendering: view-, path: doc-path, doc: doc }

### Where the page's style sheets are

Decision · `PageSheetFiles`

- Decided by: trame
- Value: { style: ./page.css, narrow: ./narrow.css }

### Style of the standalone document

Decision · `StandaloneStyle`

- Decided by: trame
- Value: { :root: { padding-top: env(safe-area-inset-top,0px), padding-bottom: env(safe-area-inset-bottom,0px) }, body: { margin: 0 }, [hidden]: { display: none!important }, img: { max-width: 100% } }

### The page

Decision · `ThePage`

- Decided by: trame
- Value: { label: label, themeAttribute: data-theme, themes: { light: light, dark: dark }, statusClass: st-, globals: { packedBundle: TRAME_BUNDLE_GZIP, dev: TRAME_DEV }, memory: trame-page, machine: machine, nodeView: impact, prompt: $  }
- Rejected: A page per document, the page must work without a server (trame export): one file holds the graph at every date and all its documents; A front-end framework, one program, assembled from the graph like the command line, is enough to show the intermediate format

### A style sheet writes no value

Architecture decision · `StyleThroughVariables` · **held**

- Decided by: trame
- Context: A style sheet is a body like any other: a value written in it hides its meaning, and the sheet of the page held 355. CSS cannot import a value, but it reads a variable declared before it.
- Consequences: Each family of measures is a decision of appearance, and the theme writes them in :root with the colours and the fonts; the page refuses a style that uses a variable it does not write. A media query cannot read a variable: the width of a narrow screen is a decision, which the page writes in the media rule around the second sheet. The lines of a grid are named, not numbered. The scale was taken as it was, so the page looks as it did; folding it is a change of decisions.
- Rejected: Folding the values into a lighter scale first, the page would have changed at the same time as its sheet was brought into the graph; Writing the rules as syntax elements, the sheet is where the appearance is chosen; two hundred rules spread over elements would hide it; An exception for style sheets, a value without its meaning is the same problem in a sheet as in code
- Serves: A graph shown in a page, for every project
- Applied by: Style sheet of the page, Style sheet of a narrow screen, Theme, Rules of a narrow screen, Page

### Packing the graph

Port · `GraphPacking`

- Owner: trame
- Declared effects: 

### The page's style sheets

Port · `PageSheets`

- Owner: trame
- Declared effects: read

### Page

Function · `Page` · **held**

- Owner: trame
- Parameters: { standalone: page.StandaloneStyle, file: std/text.TextFile, palette: appearance.Palette, typography: appearance.Typography, narrowScreen: appearance.NarrowScreen, spacing: appearance.Spacing, radii: appearance.Radii, typeScale: appearance.TypeScale, opacities: appearance.Opacities, strokes: appearance.Strokes, motion: appearance.Motion, pageLayout: appearance.PageLayout, sheets: page.PageSheets, shell: page.Shell, theme: page.Theme, statusStyle: page.StatusStyle, narrow: page.NarrowScreenRule, fonts: page.FontLinks, scripts: page.PageScripts, document: page.PageDocument, rule: html.CssRule, declaration: html.CssDeclaration, words: page.PageWords, language: language.DocumentLanguage, reading: std/engine.LanguageReading, markup: std/languages.HtmlMarkup, css: std/languages.CssStyleSheets, gnu: std/text.GnuPositions }
- Serves: A graph shown in a page, for every project
- Depends on: Style of the standalone document, Palette, Typography, Narrow screen, Spacing, Radii, Type scale, Opacities, Strokes, Motion, Page layout, The page's style sheets, Shell, Theme, Colours of a status, Rules of a narrow screen, Fonts, Scripts of the page, Document of the page, Rule, Declaration, Words of the page, The language of the documents

### Style sheet of a narrow screen

Style sheet · `NarrowScreenStyle`

- Owner: trame
- Uses the variables of: Spacing, Type scale, Page layout
- Styles: Page

### Style sheet of the page

Style sheet · `PageStyle`

- Owner: trame
- Uses the variables of: Palette, Typography, Spacing, Radii, Type scale, Opacities, Strokes, Motion, Page layout
- Styles: Page

### Words of the page

Message catalog · `PageWords`

- Owner: trame
- Parameters: { language: language.WordsLanguage }
- Written in: The language of the library's words
- Depends on: The language of the library's words

### gzip, in base64

Implementation · `GzipInBase64` · **held**

- Owner: trame
- Parameters: { packing: page.PackedGraph }
- Implements: Packing the graph
- Depends on: A page carries its graph compressed

### Style sheets beside the library

Implementation · `SheetsBesideTheLibrary` · **held**

- Owner: trame
- Parameters: { files: page.PageSheetFiles, encodings: std/system.NodeEncodings }
- Implements: The page's style sheets
- Depends on: Where the page's style sheets are

## Documents · Product

### Documents rendered once, for every project

Goal · `RenderedOnce`

- Owner: trame

### A graph shown in a page, for every project

Goal · `ShownInAPage`

- Owner: trame

## Documents · Releases

### Version 0.1.0

Release · `R0_1_0`

- Released by: trame
- Version: 0.1.0
- Released on: 2026-11-26
- What changes: the language of the documents: the port DocumentLanguage, with Dates, Lists, Punctuation and Units over it
- Fingerprint: 1bba695ab87a7f69
- Language: shared
- Serves: Documents rendered once, for every project

### Version 0.1.1

Release · `R0_1_1`

- Released by: trame
- Version: 0.1.1
- Released on: 2026-11-27
- What changes: its own language of words; the decision behind its choices: the documents speak the engine's language
- Fingerprint: f0c7ad53400d19af
- Language: shared
- Serves: Documents rendered once, for every project

### Version 0.2.0

Release · `R0_2_0`

- Released by: trame
- Version: 0.2.0
- Released on: 2026-11-27
- What changes: The renderers: one walk given a syntax, Markdown with Mermaid for files, text for the terminal, the common rendering and its words, the syntax elements of Markdown, Mermaid, the terminal and HTML, the format decisions and the palette
- Fingerprint: 85e5bed88e2c5ef3
- Language: shared
- Serves: Documents rendered once, for every project

### Version 0.3.0

Release · `R0_3_0`

- Released by: trame
- Version: 0.3.0
- Released on: 2026-11-27
- What changes: The renderers' context is the kernel's places, which the engine's API gives (g132); generation 132
- Fingerprint: 70cc1beb5f8ab540
- Language: shared
- Serves: Documents rendered once, for every project

### Version 0.4.0

Release · `R0_4_0`

- Released by: trame
- Version: 0.4.0
- Released on: 2026-11-28
- What changes: The formats of std's answers: text at a terminal and Markdown with where each card is; std 0.31.0
- Fingerprint: 720a23669214f66a
- Language: shared
- Serves: Documents rendered once, for every project

### Version 0.5.0

Release · `R0_5_0`

- Released by: trame
- Version: 0.5.0
- Released on: 2026-11-28
- What changes: The page, Trame's before: its HTML, SVG and CSS, its syntax and figures, its look, its words, its shell and scripts, Page (given its program by the command, read back by std's reader), its style sheets read beside the library, the graph packed; its program, the component PageApp, offered: each project assembles it for its environment of a browser with the browser's realizations, which the library offers
- Fingerprint: 6548a54818c5140a
- Language: shared
- Serves: Documents rendered once, for every project, A graph shown in a page, for every project

### Version 0.5.1

Release · `R0_5_1`

- Released by: trame
- Version: 0.5.1
- Released on: 2026-11-28
- What changes: Page loads the languages it reads back in when a page is first asked, and gives the page as a promise: the reader may be the engine running a command, which runs none while a program is wired
- Fingerprint: c6a3d29f4adf38f8
- Language: shared
- Serves: Documents rendered once, for every project, A graph shown in a page, for every project

### Version 0.5.2

Release · `R0_5_2`

- Released by: trame
- Version: 0.5.2
- Released on: 2026-11-29
- What changes: The page's scripts in std's TypeScript (std 0.34.0): the global they assign written by its property access and assignment, the JSON they carry read back as an expression; GlobalAssignment is gone
- Fingerprint: d47ff3ee887516ca
- Language: shared
- Serves: Documents rendered once, for every project, A graph shown in a page, for every project

### Version 0.6.0

Release · `R0_6_0`

- Released by: trame
- Version: 0.6.0
- Released on: 2026-11-29
- What changes: The language the documents are written in decided by the library; compositions offered whole: the language, the syntaxes, the formats of an answer, the page on a machine and in a browser
- Fingerprint: 9217bf9a3d495434
- Language: shared
- Serves: Documents rendered once, for every project, A graph shown in a page, for every project

### Version 0.6.1

Release · `R0_6_1`

- Released by: trame
- Version: 0.6.1
- Released on: 2026-11-29
- What changes: The documents' choices, taken whole: the decision named apart from the commands'
- Fingerprint: ad3d7e0eae9154bb
- Language: shared
- Serves: Documents rendered once, for every project, A graph shown in a page, for every project

### Version 0.6.2

Release · `R0_6_2`

- Released by: trame
- Version: 0.6.2
- Released on: 2026-12-01
- What changes: Its versions are judged by the judgment library's families (P4), on std 0.35.0
- Fingerprint: dca8771fd500836d
- Language: shared
- Serves: Documents rendered once, for every project, A graph shown in a page, for every project

### Version 0.7.0

Release · `R0_7_0`

- Released by: trame
- Version: 0.7.0
- Released on: 2026-12-04
- What changes: Evidence given from the page in trame dev: a button on a check made by hand, a review or an adoption, a form whose verdicts and signers the card gives, sent to trame dev's address of evidence through the port Evidence from the page
- Fingerprint: 95821a7332efcba4
- Language: shared
- Serves: Documents rendered once, for every project, A graph shown in a page, for every project

### Version 0.8.0

Release · `R0_8_0`

- Released by: trame
- Version: 0.8.0
- Released on: 2026-12-10
- What changes: The page links to each place its earlier days and versions are read at
- Fingerprint: d661b6d1719398c8
- Language: shared
- Serves: Documents rendered once, for every project, A graph shown in a page, for every project

### Version 0.9.0

Release · `R0_9_0`

- Released by: trame
- Version: 0.9.0
- Released on: 2026-12-16
- What changes: Its version leaves how it is made out: where its packages come from, its releases, its shipment, the commands it takes
- Fingerprint: f3aa0c2c0f7e2ed7
- Language: shared
- Serves: Documents rendered once, for every project, A graph shown in a page, for every project

## Documents · Rendering

### Names of the documents

Standard · `DocumentIds`

- Maintained by: trame
- Source: Trame, the documents of its views (the engine names them, the page reads them)
- Constants: { ofModule: { value: ., meaning: Between the name of a view and the module it shows }, ofNode: { value: :, meaning: Between the name of a view and the reference of the node it shows } }
- Serves: A graph shown in a page, for every project

### How Mermaid figures are drawn

Decision · `MermaidFigures`

- Decided by: trame
- Value: { idPrefix: n, directions: { layers: down, tree: down, path: right }, strokes: { computed: dottedOpen, inferred: dotted, winner: thick, support: thick, other: solid }, defaultStatus: neutral, history: { dashes: 4 3 }, inactive: { opacity: 0.5 }, gantt: { dateFormat: YYYY-MM-DD, axisFormat: %d.%m, milestones: deadline, review } }

### Places in a sentence

Decision · `SentenceSlots`

- Decided by: trame
- Value: { delimiter:   }

### Heading levels of Markdown documents

Decision · `TextRendering`

- Decided by: trame
- Value: { titleLevel: 1, sectionLevel: 2 }

### One renderer, its syntax a choice

Architecture decision · `OneRendererManySyntaxes` · **held**

- Decided by: trame
- Context: Markdown, the terminal and the page each had their renderer: three walks of the same blocks, three ways of saying a status or an overlap, and the page's outside the graph.
- Consequences: The words of a document are said once, by the renderer; a new format is a realization of a syntax port and a choice, without touching the renderer. Syntax and figures vary apart: Markdown with figures as text is two choices, not a new renderer. A project that declares a port of its own for another audience gives the same renderer its syntax, as the page does (since 0.5.0).
- Rejected: A renderer per format, the walk and the words repeated, and drifting; Figures in each syntax, a syntax and a way of drawing tied together, which no longer vary apart
- Serves: Documents rendered once, for every project
- Applied by: The renderer, Rendering of the files, Rendering in the terminal, Rendering in the page, Markdown writer, Plain text writer, HTML writer, Mermaid diagrams, Figures as text, Figures in SVG

### Figures of the documents written as files

Port · `FileFigures`

- Owner: trame
- Declared effects: 

### Syntax of the documents written as files

Port · `FileSyntax`

- Owner: trame
- Declared effects: 

### Figures of the page

Port · `PageFigures`

- Owner: trame
- Declared effects: 

### Syntax of the page

Port · `PageSyntax`

- Owner: trame
- Declared effects: 

### Figures of the terminal

Port · `TerminalFigures`

- Owner: trame
- Declared effects: 

### Syntax of the terminal

Port · `TerminalSyntax`

- Owner: trame
- Declared effects: 

### Documents at a terminal

Function · `AnswersAtATerminal` · **held**

- Owner: trame
- Parameters: { printed: rendering.TerminalRendering, media: std/web.MediaTypes }
- Constants: { word: { value: text, meaning: The word of the format, after --format } }
- Serves: Documents rendered once, for every project
- Depends on: Rendering in the terminal

### Documents in Markdown

Function · `AnswersInMarkdown` · **held**

- Owner: trame
- Parameters: { written: rendering.FileRendering, media: std/web.MediaTypes }
- Constants: { word: { value: md, meaning: The word of the format, after --format } }
- Serves: Documents rendered once, for every project
- Depends on: Rendering of the files

### Common rendering

Function · `Common` · **held**

- Owner: trame
- Parameters: { values: std/algebra.ValueTypes, syntax: std/engine.ReferenceSyntax, slots: rendering.SentenceSlots, dates: language.Dates, lists: language.Lists, texts: std/algebra.Texts, messages: rendering.RenderingMessages, units: language.Units }
- Serves: Documents rendered once, for every project
- Depends on: Places in a sentence, Dates, Lists, Words of the renderers, Values with their units

### Rendering of the files

Function · `FileRendering` · **held**

- Owner: trame
- Parameters: { rendering: rendering.Rendering, syntax: rendering.FileSyntax }
- Serves: Documents rendered once, for every project
- Depends on: The renderer, Syntax of the documents written as files

### HTML writer

Function · `HtmlSyntax` · **held**

- Owner: trame
- Parameters: { figures: rendering.PageFigures, html: std/html.Html, markup: markup.DocumentMarkup, page: page.ThePage, element: html.HtmlElement, heading: html.HtmlHeading, escape: html.EscapedText, punctuation: language.Punctuation, slots: rendering.SentenceSlots, counts: std/algebra.Counts, texts: std/algebra.Texts, messages: rendering.RenderingMessages }
- Serves: A graph shown in a page, for every project
- Implements: Syntax of the page
- Depends on: Figures of the page, Documents in the page, The page, HTML element, Heading of a rank, Escaped text, Punctuation, Places in a sentence, Words of the renderers

### Markdown writer

Function · `MarkdownSyntax` · **held**

- Owner: trame
- Parameters: { figures: rendering.FileFigures, textRendering: rendering.TextRendering, punctuation: language.Punctuation, blocks: markdown.Blocks, heading: markdown.Heading, listItem: markdown.ListItem, blockQuote: markdown.BlockQuote, codeBlock: markdown.CodeBlock, emphasis: markdown.Emphasis, strong: markdown.StrongEmphasis, codeSpan: markdown.CodeSpan, link: markdown.Link, relativeReference: markdown.RelativeReference, tableCell: markdown.TableCell, table: markdown.Table, anchor: markdown.Anchor, details: markdown.Details, counts: std/algebra.Counts, texts: std/algebra.Texts, messages: rendering.RenderingMessages }
- Serves: Documents rendered once, for every project
- Implements: Syntax of the documents written as files
- Depends on: Figures of the documents written as files, Heading levels of Markdown documents, Punctuation, Sequence of blocks, Heading, List item, Block quote, Code block, Emphasis, Strong emphasis, Code span, Link, Relative reference, Table cell, Table, Anchor, Collapsible block, Words of the renderers

### Mermaid diagrams

Function · `MermaidDiagrams` · **held**

- Owner: trame
- Parameters: { mermaid: mermaid.Mermaid, figures: rendering.MermaidFigures, palette: appearance.Palette, small: markdown.Small, flowchart: mermaid.Flowchart, node: mermaid.MermaidNode, subgraph: mermaid.Subgraph, link: mermaid.MermaidLink, classDefinition: mermaid.ClassDefinition, nodeStyle: mermaid.NodeStyle, gantt: mermaid.Gantt, ganttSection: mermaid.GanttSection, ganttTask: mermaid.GanttTask, milestone: mermaid.Milestone, counts: std/algebra.Counts, dates: language.Dates, messages: rendering.RenderingMessages }
- Serves: Documents rendered once, for every project
- Implements: Figures of the documents written as files
- Depends on: Mermaid, How Mermaid figures are drawn, Palette, Small text, Flowchart, Node, Subgraph, Link, Class definition, Node style, Gantt chart, Section, Task, Milestone, Dates, Words of the renderers

### Rendering in the page

Function · `PageRendering` · **held**

- Owner: trame
- Parameters: { rendering: rendering.Rendering, syntax: rendering.PageSyntax }
- Serves: A graph shown in a page, for every project
- Depends on: The renderer, Syntax of the page

### Plain text writer

Function · `PlainTextSyntax` · **held**

- Owner: trame
- Parameters: { figures: rendering.TerminalFigures, layout: text.TerminalText, columns: text.TerminalColumns, punctuation: language.Punctuation, cell: text.PaddedCell, table: text.Columns, item: text.ItemLine, code: text.CodeLines, lines: text.TerminalLines, counts: std/algebra.Counts, texts: std/algebra.Texts, messages: rendering.RenderingMessages }
- Serves: Documents rendered once, for every project
- Implements: Syntax of the terminal
- Depends on: Figures of the terminal, Terminal text, Columns in the terminal, Punctuation, Padded cell, Columns, Item line, Code lines, Lines of the terminal, Words of the renderers

### The renderer

Function · `Rendering` · **held**

- Owner: trame
- Parameters: { common: rendering.Common, values: std/algebra.ValueTypes, texts: std/algebra.Texts, counts: std/algebra.Counts, messages: rendering.RenderingMessages }
- Serves: Documents rendered once, for every project
- Depends on: Common rendering, Words of the renderers

### Figures in SVG

Function · `SvgFigures` · **held**

- Owner: trame
- Parameters: { html: std/html.Html, svg: std/html.Svg, aria: std/html.Aria, css: std/html.Css, markup: markup.DocumentMarkup, figures: markup.FigureMarkup, page: page.ThePage, graph: appearance.GraphDrawing, timeline: appearance.TimelineDrawing, legend: appearance.LegendDrawing, element: html.HtmlElement, empty: html.SelfClosingTag, path: html.PathData, declaration: html.CssDeclaration, escape: html.EscapedText, common: rendering.Common, dates: language.Dates, words: page.PageWords, messages: rendering.RenderingMessages, punctuation: language.Punctuation, iso: std/measures.Iso8601, counts: std/algebra.Counts, sequences: std/algebra.Sequences, texts: std/algebra.Texts }
- Serves: A graph shown in a page, for every project
- Implements: Figures of the page
- Depends on: Documents in the page, Figures in the page, The page, Drawing of a graph, Drawing of a timeline, Legend of a graph, HTML element, Self-closing tag, Path data, Declaration, Escaped text, Common rendering, Dates, Words of the page, Words of the renderers, Punctuation

### Rendering in the terminal

Function · `TerminalRendering` · **held**

- Owner: trame
- Parameters: { rendering: rendering.Rendering, syntax: rendering.TerminalSyntax }
- Serves: Documents rendered once, for every project
- Depends on: The renderer, Syntax of the terminal

### Figures as text

Function · `TextFigures` · **held**

- Owner: trame
- Parameters: { common: rendering.Common, columns: text.TerminalColumns, punctuation: language.Punctuation, cell: text.PaddedCell, table: text.Columns, branch: text.TreeBranch, step: text.PathStep, dates: language.Dates, counts: std/algebra.Counts, sequences: std/algebra.Sequences, texts: std/algebra.Texts, messages: rendering.RenderingMessages }
- Serves: Documents rendered once, for every project
- Implements: Figures of the terminal
- Depends on: Common rendering, Columns in the terminal, Punctuation, Padded cell, Columns, Tree branch, Path step, Dates, Words of the renderers

### Words of the renderers

Message catalog · `RenderingMessages`

- Owner: trame
- Written in: The language of the library's words

## Documents · Samples

### The documents the scenarios render

Decision · `SampleDocuments`

- Decided by: trame
- Value: { id: index, view: index, group: summary, title: A small project, file: docs/index.md, intro: What the project is for: , { t: ref, ref: product.Fast, title: Reservations answered fast }, ., blocks: { type: summary, content: 1 goal, 1 requirement · , { t: status, status: held } }, { type: section, title: What it holds, id: holds, blocks: { type: para, content: Decided , { t: value, value: 15, unit: min, shownAs: 15 min }, , open , { t: value, value: none, open: undecided }, , by , { t: person, name: karim },  on , { t: date, date: 2026-11-26 }, , in , { t: ident, text: src/product.ts:12 }, ; see , { t: doc, id: product, title: Product },  and , { t: file, path: src/product.ts, title: its sources },  (, { t: severity, severity: warning }, ). }, { type: facts, items: { label: Owner, value: { t: person, name: karim } }, { label: Since, value: { t: date, date: 2026-10-30 } } }, { type: list, items: A goal, A requirement that refines it }, { type: table, head: Node, Status, rows: { t: ref, ref: product.Fast, title: Reservations answered fast }, { t: status, status: held } }, { type: code, lang: ts, text: export const Fast = goal({ owner: "karim" }), source: src/product.ts:3 }, { type: checks, title: Criteria of , { t: ref, ref: product.Answered, title: Answered in time }, items: { name: An answer within the minute, outcome: passed }, { name: A late answer refused, outcome: failed, detail: took 2 min } }, { type: validity, state: in force, from: 2026-10-01, until: 2026-12-31 }, { type: details, summary: The code, blocks: { type: code, lang: ts, text: const x = 1, source: src/product.ts:9 } } }, { type: issues, items: { severity: error, code: literal-in-body, what: A literal in a body, where: { ref: product.Answered, title: Answered in time }, source: src/product.ts:14, owner: karim }, { severity: error, raisedFrom: warning, what: Nothing applies it yet, where: the graph, owner: lea, effect: a wish } }, { type: figure, caption: The layers of the graph, figure: { type: graph, shape: layers, nodes: { ref: product.Fast, title: Reservations answered fast, kind: goal, kindLabel: Goal, module: product, status: held, active: true, history: false, root: true, repealed: false, open: false, layer: 0 }, { ref: product.Answered, title: Answered in time, kind: requirement, kindLabel: Requirement, module: product, status: violated, active: true, history: false, root: false, repealed: false, open: true, layer: 1 }, edges: { from: product.Answered, to: product.Fast, label: refines, inverse: refined by, nature: declared, active: true }, groups: { id: product, label: Product } } }, { type: figure, caption: When it holds, figure: { type: timeline, today: 2026-11-26, from: 2026-10-01, to: 2026-12-31, lanes: { ref: product.Answered, title: Answered in time, kindLabel: Requirement, module: product, active: true, periods: { from: 2026-10-01, until: 2026-12-31 }, marks: { date: 2026-12-15, label: Reviewed, role: review } } } } }, { id: product, view: module, group: module, title: Product, file: docs/product.md, blocks: { type: card, ref: product.Fast, id: Fast, title: Reservations answered fast, module: product, kind: goal, kindLabel: Goal, source: src/product.ts:3, status: held, history: false, active: true, description: A person who reserves knows at once., body: { type: para, content: Back to , { t: doc, id: index, title: the summary }, . }, facts: { label: Decided by, value: { t: person, name: karim } }, links: { label: refined by, nature: declared, active: true, targets: { ref: product.Answered, title: Answered in time } }, resolutions: , children: { ref: product.Answered, body: { type: para, content: Within the minute. } }, views:  } }

### What a view may leave out

Decision · `VariantDocument`

- Decided by: trame
- Value: **{ id: variants, view: module, group: module, title: What a view may leave out, blocks: { type: para, content: { t: value, value: none }, , , { t: value, value: to be decided }, , , { t: value, value: 1, 4, type: range }, , , { t: value, value: a, b }, , , { t: value, value: { a: 1 }, type: map }, , , { t: value, value: 2, open: contested }, , , { t: value, value: none, rule: original }, , , { t: value, value: none, rule: redefined }, , , { t: value, value: true }, , , { t: value, value: x, unit: min }, , , { t: value, value: 3, unit: furlongs }, , , { t: ref, ref: z.Nowhere, title: Nowhere }, , , { t: doc, id: nowhere, title: A document nobody wrote }, , , { t: file, path: src/none.ts, title: a file } }, { type: checks, items: { name: Without its detail, outcome: passed }, { name: Waiting, outcome: blocked, detail: { t: ref, ref: a.N1, title: Node 1 },  to decide } }, { type: checks, title: { t: status, status: held },  , { t: severity, severity: error },  , { t: date, date: 2026-11-26 },  , { t: person, name: ada },  , { t: ident, text: x },  , { t: doc, id: index, title: Index },  , { t: file, path: src/a.ts, title: a },  , { t: value, value: 1 }, items:  }, { type: validity, state: in force }, { type: issues, items: { severity: warning, what: Somewhere, where: the graph }, { severity: error, what: Nowhere at all } }, { type: table, head: Node, rows:  }, { type: facts, items:  }, { type: resolution, target: { ref: a.N1, title: Node 1 }, paths: value, claimants: { ref: a.N1, title: Node 1 }, { ref: a.N2, title: Node 2 }, outcome: contested, applied: , replaced: , reason: Nobody prevails, arbiter: karim, because: { ref: a.N2, title: Node 2 } }, { type: resolution, target: { ref: a.N1, title: Node 1 }, paths: value, until, claimants: { ref: a.N1, title: Node 1 }, { ref: a.N2, title: Node 2 }, outcome: applied, applied: { ref: a.N1, title: Node 1 }, { ref: a.N2, title: Node 2 }, replaced: { ref: a.N1, title: Node 1 }, { ref: a.N2, title: Node 2 }, reason: , because:  }, { type: card, ref: a.Old, id: Old, title: An old decision, module: a, kind: decision, kindLabel: Decision, history: true, active: false, published: true, repealedBy: { ref: a.New, title: A new decision }, body: , facts: , links: { label: refines, nature: inferred, active: false, targets: { ref: a.N1, title: Node 1 } }, { label: uses, nature: computed, active: true, targets:  }, resolutions: , children: { ref: a.Unknown, body:  }, views: , amendable: { field: value, label: Value, way: chosen, value: 1, units: min, 60 }, { field: note, label: Note, way: chosen } }, { type: card, ref: a.Bare, id: Bare, title: A bare node, module: a, kind: function, kindLabel: Function, history: false, active: true, body: , facts: , links: , resolutions: , children: , views:  }, { type: figure, figure: { type: graph, shape: tree, focus: b.N0, nodes: { ref: b.N0, title: A node with a title long enough to be cut across several lines of the map 0, kind: goal, kindLabel: Goal, module: b, active: true, history: false, root: true, repealed: false, open: false, layer: 0 }, { ref: a.N1, title: Node 1, kind: requirement, kindLabel: Requirement, module: a, status: held, active: false, history: false, root: false, repealed: false, open: true, layer: 1 }, { ref: a.N2, title: Node 2, kind: decision, kindLabel: Decision, module: a, status: held, active: true, history: true, root: false, repealed: false, open: false, layer: 2 }, { ref: b.N3, title: Node 3, kind: function, kindLabel: Function, module: b, status: held, active: true, history: false, root: false, repealed: true, open: false, layer: 3 }, { ref: a.N4, title: Node 4, kind: entry, kindLabel: Entry, module: a, active: true, history: false, root: false, repealed: false, open: false, layer: 4 }, { ref: a.N5, title: Node 5, kind: goal, kindLabel: Goal, module: a, status: held, active: true, history: false, root: false, repealed: false, open: true, layer: 5 }, { ref: b.N6, title: Node 6, kind: requirement, kindLabel: Requirement, module: b, status: held, active: false, history: false, root: false, repealed: false, open: false, layer: 0 }, { ref: a.N7, title: A node with a title long enough to be cut across several lines of the map 7, kind: decision, kindLabel: Decision, module: a, status: held, active: true, history: false, root: false, repealed: false, open: false, layer: 1 }, edges: { from: a.N1, to: b.N0, label: refines, inverse: refined by, nature: inferred, active: true, role: winner }, { from: a.N2, to: b.N0, label: refines, inverse: refined by, nature: computed, active: false, role: support }, { from: b.N3, to: b.N0, label: refines, inverse: refined by, nature: declared, active: true, role: discarded }, { from: a.N4, to: b.N0, label: refines, inverse: refined by, nature: inferred, active: true, role: replaced }, { from: a.N5, to: b.N0, label: refines, inverse: refined by, nature: computed, active: true, role: contested }, { from: b.N6, to: b.N0, label: refines, inverse: refined by, nature: declared, active: false }, { from: a.N7, to: b.N0, label: refines, inverse: refined by, nature: inferred, active: true, role: winner }, { from: a.N1, to: z.Nowhere, label: uses, inverse: used by, nature: declared, active: true }, { from: a.N2, to: a.N2, label: uses, inverse: used by, nature: declared, active: true }, { from: b.N0, to: b.N3, label: serves, inverse: served by, nature: declared, active: true }, { from: b.N0, to: b.N3, label: uses, inverse: used by, nature: declared, active: true }, { from: b.N3, to: b.N0, label: refines, inverse: refined by, nature: declared, active: true }, groups: { id: a, label: Small · Alpha }, { id: b, label: Beta } } }, { type: figure, figure: { type: graph, shape: layers, nodes: { ref: b.N0, title: A node with a title long enough to be cut across several lines of the map 0, kind: goal, kindLabel: Goal, module: b, active: true, history: false, root: true, repealed: false, open: false, layer: 0 }, { ref: a.N1, title: Node 1, kind: requirement, kindLabel: Requirement, module: a, status: held, active: false, history: false, root: false, repealed: false, open: true, layer: 1 }, { ref: a.N2, title: Node 2, kind: decision, kindLabel: Decision, module: a, status: held, active: true, history: true, root: false, repealed: false, open: false, layer: 2 }, { ref: b.N3, title: Node 3, kind: function, kindLabel: Function, module: b, status: held, active: true, history: false, root: false, repealed: true, open: false, layer: 3 }, { ref: a.N4, title: Node 4, kind: entry, kindLabel: Entry, module: a, active: true, history: false, root: false, repealed: false, open: false, layer: 4 }, { ref: a.N5, title: Node 5, kind: goal, kindLabel: Goal, module: a, status: held, active: true, history: false, root: false, repealed: false, open: true, layer: 5 }, edges: { from: a.N1, to: b.N0, label: refines, inverse: refined by, nature: inferred, active: true, role: winner }, { from: a.N2, to: b.N0, label: refines, inverse: refined by, nature: computed, active: false, role: support }, { from: b.N3, to: b.N0, label: refines, inverse: refined by, nature: declared, active: true, role: discarded }, { from: a.N4, to: b.N0, label: refines, inverse: refined by, nature: inferred, active: true, role: replaced }, { from: a.N5, to: b.N0, label: refines, inverse: refined by, nature: computed, active: true, role: contested }, { from: a.N2, to: a.N2, label: uses, inverse: used by, nature: declared, active: true }, { from: b.N0, to: b.N3, label: serves, inverse: served by, nature: declared, active: true }, { from: b.N0, to: b.N3, label: uses, inverse: used by, nature: declared, active: true }, { from: b.N3, to: b.N0, label: refines, inverse: refined by, nature: declared, active: true }, { from: a.N1, to: z.Nowhere, label: uses, inverse: used by, nature: declared, active: true }, groups: { id: a, label: Small · Alpha }, { id: b, label: Beta } } }, { type: figure, figure: { type: graph, shape: path, nodes: { ref: b.N0, title: A node with a title long enough to be cut across several lines of the map 0, kind: goal, kindLabel: Goal, module: b, active: true, history: false, root: true, repealed: false, open: false, layer: 0 }, { ref: a.N1, title: Node 1, kind: requirement, kindLabel: Requirement, module: a, status: held, active: false, history: false, root: false, repealed: false, open: true, layer: 1 }, { ref: a.N2, title: Node 2, kind: decision, kindLabel: Decision, module: a, status: held, active: true, history: true, root: false, repealed: false, open: false, layer: 2 }, edges: { from: a.N1, to: b.N0, label: refines, inverse: refined by, nature: inferred, active: true, role: winner }, { from: a.N2, to: b.N0, label: refines, inverse: refined by, nature: computed, active: false, role: support }, groups:  } }, { type: figure, caption: When nothing holds, figure: { type: timeline, today: 2026-11-26, from: 2026-10-01, to: 2026-12-31, lanes: { ref: a.N1, title: Node 1, kindLabel: Requirement, module: a, active: false, periods: {  }, { from: 2026-10-15 }, { until: 2026-11-15 }, marks: { date: 2026-10-01, label: Starts, role: start }, { date: 2026-12-31, label: Ends, role: end }, { date: 2026-12-01, label: Due, role: deadline }, { date: 2026-11-20, label: Reviewed, role: review } } } } }**

## Documents · Scenarios

### What the scenarios read and expect

Decision · `Expected`

- Decided by: trame
- Value: { day: 2026-10-17, long: 17 October 2026, short: 17 Oct, shortWithYear: 17 Oct 2026, month: Oct, items: A, B, C, joined: A, , , B,  and , C, number: 0.67, written: 0.67, units: min, 60, s, 1, whole: 120, inLarger: 2, notWhole: 90, inSmaller: 90 }

### What the scenarios expect

Decision · `ExpectedDocuments`

- Decided by: trame
- Value: { files: { index: # A small project, , *What the project is for: [Reservations answered fast](product.md#Fast).*, , > **1 goal, 1 requirement · **held****, , <a id="holds"></a>, , ## What it holds, , Decided 15 min, open **to be decided**, by karim on 26 November 2026, in `src/product.ts:12`; see [Product](product.md) and [its sources](../src/product.ts) (warning)., , - Owner: karim, - Since: 30 October 2026, , - A goal, - A requirement that refines it, , | Node | Status |, |---|---|, | [Reservations answered fast](product.md#Fast) | **held** |, , ```ts, export const Fast = goal({ owner: "karim" }), ```, , **Criteria of [Answered in time](product.md#Answered)**, , | Criterion | Result |, |---|---|, | An answer within the minute | passed |, | A late answer refused | **failed**: took 2 min |, , **In force** since 1 October 2026, until 31 December 2026, , <details><summary>The code</summary>, , ```ts, const x = 1, ```, , </details>, , | Severity | Code | What | Where | Owner | Consequence |, |---|---|---|---|---|---|, | error | `literal-in-body` | A literal in a body | [Answered in time](product.md#Answered) | karim |  |, | error, raised from warning |  | Nothing applies it yet | the graph | lea | a wish |, , ```mermaid, flowchart TB,   n0["Reservations answered fast<br/><small>Goal</small>"]:::held,   n1["Answered in time<br/><small>Requirement</small>"]:::violated,   n1 -->|refines| n0,   classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a,   classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a,   classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a,   classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a,   classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a, ```, , *The layers of the graph*, , ```mermaid, gantt,   dateFormat YYYY-MM-DD,   axisFormat %d.%m,   title Around 26 November 2026,   section Answered in time,     In force : 2026-10-01, 2026-12-31,     Reviewed : milestone, 2026-12-15, 0d,   section Date of the graph,     26 November 2026 : milestone, 2026-11-26, 0d, ```, , *When it holds*, , product: # Product, , <a id="Fast"></a>, , ## Reservations answered fast, , `Fast` · `src/product.ts:3` · status: **held**, , A person who reserves knows at once., , Back to [the summary](index.md)., , - Decided by: karim, - refined by: [Answered in time](#Answered), , <a id="Answered"></a>, , Within the minute.,  }, terminal: { index: A small project, What the project is for: Reservations answered fast., 1 goal, 1 requirement · held, , what it holds,   Decided 15 min, open to be decided, by karim on 26 November 2026, in src/product.ts:12; see Product and its sources (src/product.ts) (warning).,   Owner  karim,   Since  30 October 2026,   - A goal,   - A requirement that refines it,   NODE                        STATUS,   Reservations answered fast  held,       export const Fast = goal({ owner: "karim" }),   Criteria of Answered in time,     passed  An answer within the minute,     failed  A late answer refused (took 2 min),   In force since 1 October 2026, until 31 December 2026,   The code,         const x = 1, error          literal-in-body               src/product.ts:14     A literal in a body · karim, error, raised from warning Nothing applies it yet · lea · a wish, rank 0   Reservations answered fast, rank 1   Answered in time, 1 October 2026    start              Answered in time, 26 November 2026  date of the graph, 15 December 2026  reviewed           Answered in time, 31 December 2026  end                Answered in time, , product: Product, Reservations answered fast,   goal · Fast · src/product.ts:3 · status held,   Back to the summary.,   Decided by  karim,   refined by  Answered in time,   Within the minute.,  } }

### What the page expects

Decision · `ExpectedPage`

- Decided by: trame
- Value: { index: <h1>A small project</h1><p class="intro">What the project is for: <a class="ref" data-ref="product.Fast" tabindex="0">Reservations answered fast</a>.</p><div class="summary">1 goal, 1 requirement · <span class="pill st-held">held</span></div><section id="holds"><h2>What it holds</h2><p>Decided 15 min, open <mark class="open">to be decided</mark>, by <span class="person">karim</span> on <time datetime="2026-11-26">26 November 2026</time>, in <code>src/product.ts:12</code>; see <a data-doc="product" tabindex="0">Product</a> and <a href="src/product.ts">its sources</a> (<span class="sev sev-warning">warning</span>).</p><dl class="facts"><dt>Owner</dt><dd><span class="person">karim</span></dd><dt>Since</dt><dd><time datetime="2026-10-30">30 October 2026</time></dd></dl><ul><li>A goal</li><li>A requirement that refines it</li></ul><div class="table-wrap"><table><thead><tr><th>Node</th><th>Status</th></tr></thead><tbody><tr><td><a class="ref" data-ref="product.Fast" tabindex="0">Reservations answered fast</a></td><td><span class="pill st-held">held</span></td></tr></tbody></table></div><pre class="code"><code>export const Fast = goal({ owner: &quot;karim&quot; })</code></pre><p class="code-source">src/product.ts:3</p><p class="checks-title">Criteria of <a class="ref" data-ref="product.Answered" tabindex="0">Answered in time</a></p><div class="table-wrap"><table><thead><tr><th>Criterion</th><th>Result</th></tr></thead><tbody><tr><td>An answer within the minute</td><td><span class="pill oc-passed">passed</span></td></tr><tr><td>A late answer refused</td><td><span class="pill oc-failed">failed</span> took 2 min</td></tr></tbody></table></div><p class="validity"><span class="pill va-inForce">In force</span> since 1 October 2026, until 31 December 2026</p><details><summary>The code</summary><pre class="code"><code>const x = 1</code></pre><p class="code-source">src/product.ts:9</p></details></section><div class="table-wrap"><table><thead><tr><th>Severity</th><th>Code</th><th>What</th><th>Where</th><th>Owner</th><th>Consequence</th></tr></thead><tbody><tr><td><span class="sev sev-error">error</span></td><td><code>literal-in-body</code></td><td>A literal in a body</td><td><a class="ref" data-ref="product.Answered" tabindex="0">Answered in time</a></td><td><span class="person">karim</span></td><td></td></tr><tr><td><span class="sev sev-error">error, raised from warning</span></td><td></td><td>Nothing applies it yet</td><td><code>the graph</code></td><td><span class="person">lea</span></td><td>a wish</td></tr></tbody></table></div><figure class="figure"><div class="figure-scroll"><svg viewBox="-10 -40 198 232" width="198" style="width: 100%; min-width: 123px; max-width: 198px;" role="img" aria-label="Figure"><g class="fe n-declared"><title>refines</title><path d="M89,122 C89,91 89,91 89,60" marker-end="url(#arrow-base)"/></g><g class="fn st-held" data-ref="product.Fast" transform="translate(0,0)" tabindex="0" role="link" aria-label="Reservations answered fast · Goal · held"><title>Reservations answered fast · Goal · held</title><rect class="box" width="178" height="60" rx="7"/><text x="10" y="19">Reservations answered</text><text x="10" y="34">fast</text><text class="kind" x="10" y="51">Goal · held</text></g><g class="fn st-violated" data-ref="product.Answered" transform="translate(0,122)" tabindex="0" role="link" aria-label="Answered in time · Requirement · violated · a decision remains to be taken"><title>Answered in time · Requirement · violated · a decision remains to be taken</title><rect class="box" width="178" height="60" rx="7"/><text x="10" y="19">Answered in time</text><text class="kind" x="10" y="51">Requirement · violated</text><circle class="open" cx="168" cy="10" r="5"/></g></svg><div class="legend"><span><svg width="26" height="8" aria-hidden="true"><line x1="0" y1="4" x2="26" y2="4" class="lg-base" stroke-width="2"/></svg>declared edge</span><span><svg width="12" height="12" aria-hidden="true"><circle cx="6" cy="6" r="5" class="lg-open"/></svg>decision to take</span></div></div><figcaption>The layers of the graph</figcaption></figure><figure class="figure"><div class="figure-scroll"><svg class="tl" viewBox="0 0 920 88" width="920" style="width: 100%; min-width: 640px; max-width: 920px;" role="img" aria-label="Timeline"><line class="grid" x1="240" y1="32" x2="240" y2="76"/><text class="tick" x="244" y="28">Oct</text><line class="grid" x1="465.5164835164835" y1="32" x2="465.5164835164835" y2="76"/><text class="tick" x="469.5164835164835" y="28">Nov</text><line class="grid" x1="683.7582417582418" y1="32" x2="683.7582417582418" y2="76"/><text class="tick" x="687.7582417582418" y="28">Dec</text><g class="lane-label" data-ref="product.Answered" tabindex="0" role="link"><text x="0" y="55">Answered in time</text><text class="muted" x="0" y="69">Requirement</text></g><rect class="period" x="240" y="50" width="662" height="12" rx="6"><title>Answered in time · from 1 October 2026 until 31 December 2026</title></rect><circle class="review" cx="785.6043956043956" cy="56" r="5"><title>Reviewed: 15 December 2026</title></circle><line class="today" x1="647.3846153846155" y1="14" x2="647.3846153846155" y2="84"/><text class="muted" x="652.3846153846155" y="14">date of the graph · 26 Nov</text></svg></div><figcaption>When it holds</figcaption></figure>, product: <h1>Product</h1><article class="card" id="Fast"><h3>Reservations answered fast</h3><div class="meta"><span>Goal</span><code>Fast</code><code>src/product.ts:3</code><span class="pill st-held">held</span></div><p>A person who reserves knows at once.</p><p>Back to <a data-doc="index" tabindex="0">the summary</a>.</p><dl class="facts"><dt>Decided by</dt><dd><span class="person">karim</span></dd><dt class="">refined by</dt><dd class=""><a class="ref" data-ref="product.Answered" tabindex="0">Answered in time</a></dd></dl><div class="child" id="Answered"><p>Within the minute.</p></div></article> }

### A page asked for

Decision · `PageAsked`

- Decided by: trame
- Value: { script: start(), program: trame, project: Small, packed: H4sIAAAA, earlier: { url: https://github.com/owner/project/commits/main/docs, name: GitHub } }

### The scenarios render as a project does

Architecture decision · `HowTheScenariosRender` · **held**

- Decided by: trame
- Context: A renderer is held to the intermediate format, not to a graph: what a view gives, whatever the project.
- Consequences: A change of the renderers shows in the expected documents, line by line, as a review of the documents of a project would show it.
- Rejected: A project compiled and its documents rendered, the views would be played again here, and the API gives no documents yet
- Serves: Documents rendered once, for every project
- Applied by: The scenarios' language, Files in Markdown, Figures in Mermaid, The terminal in text, Figures at a terminal, as text, Read by the engine, The formats of the answers, The page in HTML, The page's figures in SVG, Style sheets read beside the library

### What the scenarios check

Message catalog · `ScenarioWords`

- Owner: trame
- Written in: The language of the library's words

### Figures in Mermaid

Technical choice · `FiguresInMermaid` · **held**

- Decided by: trame
- Context: The scenarios play the figures of files the library offers.
- Chooses: Mermaid diagrams
- In: Test
- Serves: Documents rendered once, for every project

### Files in Markdown

Technical choice · `FilesInMarkdown` · **held**

- Decided by: trame
- Context: The scenarios play the syntax of files the library offers.
- Chooses: Markdown writer
- In: Test
- Serves: Documents rendered once, for every project

### The formats of the answers

Technical choice · `FormatsOfTheAnswers` · **held**

- Decided by: trame
- Context: The scenarios play the formats of std's answers the library offers, in the order a project chooses them.
- Chooses: Documents at a terminal, Documents in Markdown
- In: Test
- Serves: Documents rendered once, for every project

### The scenarios' language

Technical choice · `InTheScenariosLanguage` · **held**

- Decided by: trame
- Context: The documents speak the views' language, which the library decides: its scenarios write in it as every project does.
- Chooses: In the language decided
- In: Test
- Serves: Documents rendered once, for every project

### Read by the engine

Technical choice · `LanguagesRead` · **held**

- Decided by: trame
- Context: Reading a language is the engine's: the grammar and its reader are the engine's packages, which no library carries.
- In: Test
- Serves: Documents rendered once, for every project

### The page's figures in SVG

Technical choice · `PageFiguresDrawn` · **held**

- Decided by: trame
- Context: The scenarios play the figures of the page the library offers.
- Chooses: Figures in SVG
- In: Test
- Serves: A graph shown in a page, for every project

### The page in HTML

Technical choice · `PageInHtml` · **held**

- Decided by: trame
- Context: The scenarios play the syntax of the page the library offers.
- Chooses: HTML writer
- In: Test
- Serves: A graph shown in a page, for every project

### Style sheets read beside the library

Technical choice · `SheetsRead` · **held**

- Decided by: trame
- Context: The style sheets are files of the library, which its versions carry.
- Chooses: Style sheets beside the library
- In: Test
- Serves: A graph shown in a page, for every project

### Figures at a terminal, as text

Technical choice · `TerminalFiguresAsText` · **held**

- Decided by: trame
- Context: The scenarios play the figures of the terminal the library offers.
- Chooses: Figures as text
- In: Test
- Serves: Documents rendered once, for every project

### The terminal in text

Technical choice · `TerminalInText` · **held**

- Decided by: trame
- Context: The scenarios play the syntax of the terminal the library offers.
- Chooses: Plain text writer
- In: Test
- Serves: Documents rendered once, for every project

### Test

Environment · `Test`

- Owner: trame
- The build evaluates here: true

### Answers written in their formats

Scenario · `AnswersWritten` · **held**

- Owner: trame
- Parameters: { formats: std/tooling.AnswerFormats, common: rendering.Common, samples: samples.SampleDocuments, expected: scenarios.ExpectedDocuments, text: std/text.TextFile, checks: scenarios.ScenarioWords }
- Verifies: Documents at a terminal, Documents in Markdown
- In: Test
- Depends on: Common rendering, The documents the scenarios render, What the scenarios expect, What the scenarios check

### The documents in the page

Scenario · `DocumentsInThePage` · **held**

- Owner: trame
- Parameters: { page: rendering.PageRendering, samples: samples.SampleDocuments, expected: scenarios.ExpectedPage, checks: scenarios.ScenarioWords }
- Verifies: Rendering in the page, HTML writer, Figures in SVG
- In: Test
- Depends on: Rendering in the page, The documents the scenarios render, What the page expects, What the scenarios check

### The documents, rendered

Scenario · `DocumentsRendered` · **held**

- Owner: trame
- Parameters: { files: rendering.FileRendering, terminal: rendering.TerminalRendering, common: rendering.Common, samples: samples.SampleDocuments, expected: scenarios.ExpectedDocuments, text: std/text.TextFile, checks: scenarios.ScenarioWords }
- Verifies: Common rendering, The renderer, Rendering of the files, Rendering in the terminal, Markdown writer, Plain text writer, Mermaid diagrams, Figures as text
- In: Test
- Depends on: Rendering of the files, Rendering in the terminal, Common rendering, The documents the scenarios render, What the scenarios expect, What the scenarios check

### The language of the documents, written

Scenario · `LanguageWritten` · **held**

- Owner: trame
- Parameters: { dates: language.Dates, lists: language.Lists, punctuation: language.Punctuation, units: language.Units, language: language.DocumentsWrittenIn, expected: scenarios.Expected, checks: scenarios.ScenarioWords }
- Verifies: Dates, Lists, Punctuation, Values with their units, In the language decided
- In: Test
- Depends on: Dates, Lists, Punctuation, Values with their units, The language the documents are written in, What the scenarios read and expect, What the scenarios check

### The explorer of a large graph

Scenario · `TheExplorerDraws` · **held**

- Owner: trame
- Parameters: { explorer: browser.ExplorerFigures, samples: samples.SampleDocuments, words: page.PageWords, escape: html.EscapedText, checks: scenarios.ScenarioWords }
- Verifies: Explorer of a graph
- In: Test
- Depends on: Explorer of a graph, The documents the scenarios render, Words of the page, Escaped text, What the scenarios check

### A page made

Scenario · `ThePageIsMade` · **held**

- Owner: trame
- Parameters: { page: page.Page, asked: scenarios.PageAsked, scripts: page.PageScripts, doctype: html.Doctype, words: page.PageWords, checks: scenarios.ScenarioWords }
- Verifies: Page, Style sheets beside the library
- In: Test
- Depends on: Page, A page asked for, Scripts of the page, DOCTYPE, Words of the page, What the scenarios check

### What a view may leave out, rendered

Scenario · `VariantsRendered` · **held**

- Owner: trame
- Parameters: { files: rendering.FileRendering, terminal: rendering.TerminalRendering, page: rendering.PageRendering, common: rendering.Common, explorer: browser.ExplorerFigures, variant: samples.VariantDocument, samples: samples.SampleDocuments, drawing: appearance.GraphDrawing, markup: markup.ExplorerMarkup, words: page.PageWords, escape: html.EscapedText, counts: std/algebra.Counts, checks: scenarios.ScenarioWords }
- Verifies: Common rendering, The renderer, Rendering of the files, Rendering in the terminal, Rendering in the page, Markdown writer, Plain text writer, HTML writer, Mermaid diagrams, Figures as text, Figures in SVG, Explorer of a graph
- In: Test
- Depends on: Rendering of the files, Rendering in the terminal, Rendering in the page, Common rendering, Explorer of a graph, What a view may leave out, The documents the scenarios render, Drawing of a graph, The explorer of a graph, Words of the page, Escaped text, What the scenarios check

## Documents · SDLC

### How a version is published on npm

Decision · `NpmSettings`

- Decided by: trame
- Value: { on: { branches: main }, job: documents-npm, runsOn: ubuntu-24.04, node: 24, artefacts: { days: 1 }, runner: github-actions, packages: true }
- Rejected: Published from a person's machine at each version, a token would live on a machine, and nothing would say which workflow published; Published by hand, on demand, a version merged would wait for someone to remember it

### How a pull request is checked on GitHub

Decision · `PullRequestsOnGitHub`

- Decided by: trame
- Value: { on: { pullRequests: main }, job: documents, runsOn: ubuntu-24.04, node: 22, artefacts: { days: 30 }, runner: github-actions, pullRequest: { review: false } }
- Rejected: Only when a pull request touches the project, GitHub keeps a pull request waiting for a check it requires and that never ran; Merged by GitHub whatever it changes, what people decided would reach main without a person

### What people decided is merged by a person

Architecture decision · `MergedByPeopleWhenTheyDecided` · **held**

- Decided by: trame
- Context: Most pull requests change code, which its checks prove; a few change what people decided (a lock), which a check cannot approve for them.
- Consequences: The project chooses std's way MergedUnlessDecided: GitHub merges a pull request once it holds, unless it changes a lock; the workflow keeps it from merging then, and pull-request says why.
- Rejected: Merged by GitHub whatever it changes, what people decided would reach main without a person; Merged by a person, always, each pull request would wait for a person, even one that changes nothing people decided
- Serves: Documents rendered once, for every project
- Applied by: Merged once it holds, unless people decided

### Merged once it holds, unless people decided

Technical choice · `OurWayOfMerging` · **held**

- Decided by: trame
- In: Local

### The npm workflow

Artefact · `NpmWorkflow` · **unknown**

- Owner: trame
- Path: ../../.github/workflows/documents-npm.yml
- Media type: application/yaml
- Runs elsewhere: On npm
- Its writer's settings: How a version is published on npm

### The pull requests' workflow

Artefact · `PullRequestWorkflow` · **held**

- Owner: trame
- Path: ../../.github/workflows/documents-pull-request.yml
- Media type: application/yaml
- Runs elsewhere: The next version
- Its writer's settings: How a pull request is checked on GitHub

### The renderers of documents

Artefact · `TheLibrary` · **held**

- Owner: trame
- Path: src
- A version of the project: true
- Leaves out the modules: packages, releases, sdlc, taken

### The next version

Shipment · `NextVersion` · **held**

- Owner: trame
- Target: version
- Ships: The renderers of documents
- Follows the policy: How a version is made

### On npm

Shipment · `OnNpm` · **held**

- Owner: trame
- Target: npm
- Ships: The renderers of documents
- Programs assembled for: Local

### The files that run it elsewhere

Shipment · `RunnersWritten` · **unknown**

- Owner: trame
- Target: repository
- Ships: The pull requests' workflow, The npm workflow

### Its code verified

Obligation · `CodeVerified`

- Owner: trame
- A gap weighs: error
- Serves: Documents rendered once, for every project

### Its decisions applied

Obligation · `DecisionsApplied`

- Owner: trame
- Serves: Documents rendered once, for every project

### Its packages safe

Obligation · `PackagesSafe`

- Owner: trame
- Serves: Documents rendered once, for every project

### Its requirements held

Obligation · `RequirementsServed`

- Owner: trame
- Serves: Documents rendered once, for every project

### What it states, published

Obligation · `StatementsPublished`

- Owner: trame
- A gap weighs: error
- Serves: Documents rendered once, for every project

### How a version is made

Policy · `VersionMode`

- Owner: trame
- Its obligations: Its code verified, Its requirements held, Its decisions applied, Its packages safe, What it states, published

## Documents · What it takes

### Taken from the libraries

Architecture decision · `TakenFromTheLibraries` · **unknown**

- Decided by: trame
- Context: Every project runs the commands of libs/commands and shows its graph in libs/documents' page: the libraries compose what these need, with their reasons.
- Consequences: The project takes each composition whole in its environments; what a release of a library adds reaches it with the release.
- Serves: Documents rendered once, for every project
- Applied by: What the libraries offer, taken: CommandsOnAMachine, What the libraries offer, taken: ThePageInABrowser, The company's names on npm, chosen, What libs/npm offers, taken: PublishedFromAMachine

### Our names on npm, here

Function · `NamesOnNpmHere` · **unknown**

- Owner: trame
- Parameters: { names: team/npm.OurNamesOnNpm }
- Serves: Documents rendered once, for every project

### commands

Package · `commandsLibrary`

- Owner: trame
- Name: commands
- Version: 0.10.0
- How it joins the graph: library
- Its path: ../commands/releases/0.10.0
- Serves: Documents rendered once, for every project

### npm

Package · `npmLibrary`

- Owner: trame
- Name: npm
- Version: 0.1.0
- How it joins the graph: library
- Its path: ../npm/releases/0.1.0
- Serves: Documents rendered once, for every project

### What the libraries offer, taken: CommandsOnAMachine

Technical choice · `CommandsTaken` · **held**

- Decided by: trame
- Context: Every project runs the same commands on its own graph: the engine's own reached its modules, out of reach of any project's choice.
- Chooses: In the language decided, Markdown writer, Mermaid diagrams, Plain text writer, Figures as text, HTML writer, Figures in SVG, Documents at a terminal, Documents in Markdown, Style sheets beside the library, gzip, in base64
- In: Local

### The company's names on npm, chosen

Technical choice · `NamesChosen` · **unknown**

- Decided by: trame
- Chooses: Our names on npm, here
- In: Local

### What the libraries offer, taken: ThePageInABrowser

Technical choice · `PageTaken` · **held**

- Decided by: trame
- Context: A project assembles the library's page for its own environment of a browser: what the program asks of the browser is what every browser has.
- Chooses: In the language decided, The browser's window, Local storage, The globals of the page, and trame dev, Amendments sent to trame dev, Evidence sent to trame dev, The browser's gzip
- Takes: The page in a browser
- In: Browser

### What libs/npm offers, taken: PublishedFromAMachine

Technical choice · `PublishedTaken` · **held**

- Decided by: trame
- Context: Each project publishes its own versions: the command reads the project at hand, and asks npm through the source of its origin, npm itself on a machine.
- In: Local

### Browser

Environment · `Browser`

- Owner: trame

### Local

Environment · `Local`

- Owner: trame

## Documents · Terminal text

### Box drawing

Standard · `BoxDrawing`

- Maintained by: trame
- Source: The Unicode Standard, Version 15.1, code chart Box Drawing (U+2500 to U+257F)
- Address: https://www.unicode.org/charts/PDF/U2500.pdf
- Constants: { vertical: { value: │, meaning: U+2502 BOX DRAWINGS LIGHT VERTICAL: a line that goes on below }, verticalAndRight: { value: ├, meaning: U+251C BOX DRAWINGS LIGHT VERTICAL AND RIGHT: a branch, with others below it }, upAndRight: { value: └, meaning: U+2514 BOX DRAWINGS LIGHT UP AND RIGHT: the last branch, or a step under the one before } }

### Code lines

Syntax element · `CodeLines` · **held**

- Owner: trame
- Section: Code
- Marks: { margin: { value:     , meaning: Four spaces before each line: two steps of indentation } }
- Parameters: { standard: text.TerminalText, file: std/text.TextFile }
- Examples: { input:   , const a = 1
export default a, output:       const a = 1,       export default a }
- Defined by: Terminal text
- Depends on: Terminal text

### Columns

Syntax element · `Columns` · **held**

- Owner: trame
- Section: Columns
- Marks: {  }
- Parameters: { standard: text.TerminalText, cell: text.PaddedCell, columns: text.TerminalColumns, texts: std/algebra.Texts, sequences: std/algebra.Sequences }
- Examples: { input: none, Owner, trame, Review planned, 1 March 2027,   , output:   Owner           trame,   Review planned  1 March 2027 }, { input: Name, Kind, Text, function, , output: NAME  KIND, Text  function }
- Defined by: Terminal text
- Depends on: Terminal text, Padded cell, Columns in the terminal

### Item line

Syntax element · `ItemLine` · **held**

- Owner: trame
- Section: Lists
- Marks: { bullet: { value: -, meaning: Marks an item of a list } }
- Parameters: { standard: text.TerminalText }
- Examples: { input:   , Owner: trame, output:   - Owner: trame }
- Defined by: Terminal text
- Depends on: Terminal text

### Padded cell

Syntax element · `PaddedCell` · **held**

- Owner: trame
- Section: Columns
- Marks: {  }
- Parameters: { standard: text.TerminalText, columns: text.TerminalColumns }
- Examples: { input: held, 8, output: held     }, { input: a long name, 4, output: a long name  }
- Defined by: Terminal text
- Depends on: Terminal text, Columns in the terminal

### Path step

Syntax element · `PathStep` · **held**

- Owner: trame
- Section: Paths
- Marks: { shift: { value:    , meaning: Three spaces per position: the corner of the step before, its space, and one more } }
- Parameters: { standard: text.TerminalText, box: text.BoxDrawing }
- Examples: { input: 0, serves, Bookings (goal), output: └ serves Bookings (goal) }, { input: 2, uses, Store (port), output:       └ uses Store (port) }
- Defined by: Terminal text
- Depends on: Terminal text, Box drawing

### Lines of the terminal

Syntax element · `TerminalLines` · **held**

- Owner: trame
- Section: Lines
- Marks: {  }
- Parameters: { standard: text.TerminalText, file: std/text.TextFile, counts: std/algebra.Counts }
- Examples: { input: Layers, , , , rank 1   Goals,   , output: Layers

rank 1   Goals
 }, { input: a, b, output: a
b
 }
- Defined by: Terminal text
- Depends on: Terminal text

### Tree branch

Syntax element · `TreeBranch` · **held**

- Owner: trame
- Section: Trees
- Marks: {  }
- Parameters: { standard: text.TerminalText, box: text.BoxDrawing }
- Examples: { input: , false, serves, Bookings (goal), output: { line: ├ serves Bookings (goal), under: │  } }, { input: │ , true, uses, Store (port), output: { line: │ └ uses Store (port), under: │    } }
- Defined by: Terminal text
- Depends on: Terminal text, Box drawing

### Columns in the terminal

Decision · `TerminalColumns`

- Decided by: trame
- Value: { gap: 2, minimumGap: 1, widths: { rank: 9, severity: 15, code: 30, source: 22, name: 14 } }

### Terminal text

Decision · `TerminalText`

- Decided by: trame
- Value: { space:  , indent:   , maxBlankLines: 1 }
- Rejected: Markdown, a terminal does not render it: its marks would be read as they are; Colours and control sequences, an output is not always a terminal (a file, a pipe, a test): the text must say everything without them, and it is compared line by line from one generation to the next; Tabs, their width depends on the terminal: columns would no longer line up
