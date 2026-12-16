# Switches

*Every branch of the product's code (each if, conditional expression, switch, logical operator outside a condition and catch), classed by what decides it, as of 16 December 2026. A word of a decision compared is a way of doing chosen inside a body: a strategy hidden there, refused until it is a strategy of a port that a binding chooses. The others are catalogued, the classes the product's scenarios must run both ways first.*

> **433 branches in 23 bodies; 0 strategies hidden**

| Class | What decides it | Branches |
|---|---|---|
| Word of a decision | A decided value compared with a word: a way of doing chosen inside the body, refused | 0 |
| Rule | A decided value against what the body receives or is answered: a rule of the product | 17 |
| Data | What the body receives, or what a port answers with it: the product's data | 314 |
| Decided | A decided value alone: a flag, a threshold | 7 |
| Answer | What a port answers alone, or a failure caught | 3 |
| Own workings | Nothing the graph passes: the body's constants and its own values | 92 |

<a id="rule"></a>

## Rule

A decided value against what the body receives or is answered: a rule of the product

| Node | Place | Test | Condition | Decided by | Run by the scenarios |
|---|---|---|---|---|---|
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:166` | a truth | `x && el` | [The explorer of a graph](markup.md#ExplorerMarkup) | not measured |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:199` | a truth | `key \|\| svg.getAttribute(ea.selected)` | [The explorer of a graph](markup.md#ExplorerMarkup) | not measured |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:203` | a truth | `top` | [The explorer of a graph](markup.md#ExplorerMarkup) | not measured |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:207` | a truth | `!!k` | [The explorer of a graph](markup.md#ExplorerMarkup) | not measured |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:209` | a truth | `!on` | [The explorer of a graph](markup.md#ExplorerMarkup) | not measured |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:211` | an equality | `a === k` | [The explorer of a graph](markup.md#ExplorerMarkup) | not measured |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:626` | a truth | `step` | [The explorer of a graph](markup.md#ExplorerMarkup) | not measured |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:631` | a truth | `box` | [The explorer of a graph](markup.md#ExplorerMarkup) | not measured |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:633` | a presence | `box.getAttribute(ea.place)` | [The explorer of a graph](markup.md#ExplorerMarkup) | not measured |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:635` | a truth | `x` | [The explorer of a graph](markup.md#ExplorerMarkup) | not measured |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:635` | an equality | `x.box === place` | [The explorer of a graph](markup.md#ExplorerMarkup) | not measured |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:641` | a truth | `more` | [The explorer of a graph](markup.md#ExplorerMarkup) | not measured |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:694` | a truth | `activate(t)` | [Drawing of the explorer](appearance.md#ExplorerDrawing), [The explorer of a graph](markup.md#ExplorerMarkup), [The language of the documents](language.md#DocumentLanguage) | not measured |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:699` | a truth | `t.matches(activated) && activate(t)` | [Drawing of the explorer](appearance.md#ExplorerDrawing), [The explorer of a graph](markup.md#ExplorerMarkup), [The language of the documents](language.md#DocumentLanguage) | not measured |
| [Values with their units](language.md#Units) | `src/language.ts:154` | a truth | `Number.isInteger(written)` | [How a number is written](language.md#NumberDisplay) | not measured |
| [Page](page.md#Page) | `src/code/page/page.ts:98` | a truth | `missing.length` | [Motion](appearance.md#Motion), [Opacities](appearance.md#Opacities), [Page layout](appearance.md#PageLayout), [Radii](appearance.md#Radii), [The page's style sheets](page.md#PageSheets), [Spacing](appearance.md#Spacing), [Style of the standalone document](page.md#StandaloneStyle), [Strokes](appearance.md#Strokes), [Type scale](appearance.md#TypeScale) | not measured |
| [HTML writer](rendering.md#HtmlSyntax) | `src/code/rendering/html.ts:102` | a threshold | `depth > headings.section` | [Documents in the page](markup.md#DocumentMarkup) | not measured |

<a id="business"></a>

## Data

What the body receives, or what a port answers with it: the product's data

| Node | Branches | Run both ways |
|---|---|---|
| [Explorer of a graph](browser.md#ExplorerFigures) | 40 | 30 |
| [Show the graph](browser.md#ShowGraph) | 68 | 0 |
| [Attributes](html.md#HtmlAttributes) | 1 | 0 |
| [Path data](html.md#PathData) | 2 | 0 |
| [Values with their units](language.md#Units) | 3 | 0 |
| [Backtick string](markdown.md#BacktickString) | 1 | 0 |
| [Blank line](markdown.md#BlankLine) | 1 | 0 |
| [Code span](markdown.md#CodeSpan) | 1 | 0 |
| [Relative reference](markdown.md#RelativeReference) | 2 | 0 |
| [Page](page.md#Page) | 3 | 0 |
| [Document of the page](page.md#PageDocument) | 1 | 0 |
| [Common rendering](rendering.md#Common) | 37 | 0 |
| [HTML writer](rendering.md#HtmlSyntax) | 30 | 0 |
| [Markdown writer](rendering.md#MarkdownSyntax) | 22 | 0 |
| [Mermaid diagrams](rendering.md#MermaidDiagrams) | 13 | 0 |
| [Plain text writer](rendering.md#PlainTextSyntax) | 9 | 0 |
| [The renderer](rendering.md#Rendering) | 15 | 0 |
| [Figures in SVG](rendering.md#SvgFigures) | 45 | 0 |
| [Figures as text](rendering.md#TextFigures) | 15 | 0 |
| [Columns](text.md#Columns) | 3 | 0 |
| [Tree branch](text.md#TreeBranch) | 2 | 0 |

<a id="decided"></a>

## Decided

A decided value alone: a flag, a threshold

| Node | Place | Test | Condition | Decided by | Run by the scenarios |
|---|---|---|---|---|---|
| [The globals of the page, and trame dev](browser.md#BrowserFeed) | `src/code/browser/feed.ts:12` | a truth | `values.isText(packed)` | [The page](page.md#ThePage) | not measured |
| [The globals of the page, and trame dev](browser.md#BrowserFeed) | `src/code/browser/feed.ts:16` | a truth | `r.ok` | [What trame dev serves](page.md#DevService) | not measured |
| [The globals of the page, and trame dev](browser.md#BrowserFeed) | `src/code/browser/feed.ts:16` | a truth | `b` | [What trame dev serves](page.md#DevService) | not measured |
| [Local storage](browser.md#BrowserMemory) | `src/code/browser/memory.ts:10` | a presence | `localStorage.getItem(page.memory)` | [The page](page.md#ThePage) | not measured |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:707` | a truth | `box && svg` | [The explorer of a graph](markup.md#ExplorerMarkup) | not measured |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:714` | a truth | `id` | [The explorer of a graph](markup.md#ExplorerMarkup) | not measured |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:716` | a truth | `id && n` | [The explorer of a graph](markup.md#ExplorerMarkup) | not measured |

<a id="answer"></a>

## Answer

What a port answers alone, or a failure caught

| Node | Branches | Run both ways |
|---|---|---|
| [Local storage](browser.md#BrowserMemory) | 2 | 0 |
| [Show the graph](browser.md#ShowGraph) | 1 | 0 |

<a id="internal"></a>

## Own workings

Nothing the graph passes: the body's constants and its own values

| Node | Branches | Run both ways |
|---|---|---|
| [Explorer of a graph](browser.md#ExplorerFigures) | 4 | 2 |
| [Show the graph](browser.md#ShowGraph) | 80 | 0 |
| [Page](page.md#Page) | 1 | 0 |
| [Figures in SVG](rendering.md#SvgFigures) | 7 | 0 |
