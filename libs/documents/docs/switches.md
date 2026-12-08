# Switches

*Every branch of the product's code (each if, conditional expression, switch, logical operator outside a condition and catch), classed by what decides it, as of 8 December 2026. A word of a decision compared is a way of doing chosen inside a body: a strategy hidden there, refused until it is a strategy of a port that a binding chooses. The others are catalogued, the classes the product's scenarios must run both ways first.*

> **418 branches in 14 bodies; 0 strategies hidden**

| Class | What decides it | Branches |
|---|---|---|
| Word of a decision | A decided value compared with a word: a way of doing chosen inside the body, refused | 0 |
| Rule | A decided value against what the body receives or is answered: a rule of the product | 17 |
| Data | What the body receives, or what a port answers with it: the product's data | 299 |
| Decided | A decided value alone: a flag, a threshold | 7 |
| Answer | What a port answers alone, or a failure caught | 3 |
| Own workings | Nothing the graph passes: the body's constants and its own values | 92 |

<a id="rule"></a>

## Rule

A decided value against what the body receives or is answered: a rule of the product

| Node | Place | Test | Condition | Decided by |
|---|---|---|---|---|
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:166` | a truth | `x && el` | [The explorer of a graph](markup.md#ExplorerMarkup) |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:199` | a truth | `key \|\| svg.getAttribute(ea.selected)` | [The explorer of a graph](markup.md#ExplorerMarkup) |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:203` | a truth | `top` | [The explorer of a graph](markup.md#ExplorerMarkup) |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:207` | a truth | `!!k` | [The explorer of a graph](markup.md#ExplorerMarkup) |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:209` | a truth | `!on` | [The explorer of a graph](markup.md#ExplorerMarkup) |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:211` | an equality | `a === k` | [The explorer of a graph](markup.md#ExplorerMarkup) |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:626` | a truth | `step` | [The explorer of a graph](markup.md#ExplorerMarkup) |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:631` | a truth | `box` | [The explorer of a graph](markup.md#ExplorerMarkup) |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:633` | a presence | `box.getAttribute(ea.place)` | [The explorer of a graph](markup.md#ExplorerMarkup) |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:635` | a truth | `x` | [The explorer of a graph](markup.md#ExplorerMarkup) |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:635` | an equality | `x.box === place` | [The explorer of a graph](markup.md#ExplorerMarkup) |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:641` | a truth | `more` | [The explorer of a graph](markup.md#ExplorerMarkup) |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:694` | a truth | `activate(t)` | [Drawing of the explorer](appearance.md#ExplorerDrawing), [The explorer of a graph](markup.md#ExplorerMarkup), [The language of the documents](language.md#DocumentLanguage) |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:699` | a truth | `t.matches(activated) && activate(t)` | [Drawing of the explorer](appearance.md#ExplorerDrawing), [The explorer of a graph](markup.md#ExplorerMarkup), [The language of the documents](language.md#DocumentLanguage) |
| [Values with their units](language.md#Units) | `src/language.ts:154` | a truth | `Number.isInteger(written)` | [How a number is written](language.md#NumberDisplay) |
| [Page](page.md#Page) | `src/code/page/page.ts:95` | a truth | `missing.length` | [Motion](appearance.md#Motion), [Opacities](appearance.md#Opacities), [Page layout](appearance.md#PageLayout), [Radii](appearance.md#Radii), [The page's style sheets](page.md#PageSheets), [Spacing](appearance.md#Spacing), [Style of the standalone document](page.md#StandaloneStyle), [Strokes](appearance.md#Strokes), [Type scale](appearance.md#TypeScale) |
| [HTML writer](rendering.md#HtmlSyntax) | `src/code/rendering/html.ts:102` | a threshold | `depth > headings.section` | [Documents in the page](markup.md#DocumentMarkup) |

<a id="business"></a>

## Data

What the body receives, or what a port answers with it: the product's data

| Node | Place | Test | Condition | Decided by |
|---|---|---|---|---|
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:76` | a presence | `x !== undefined` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:76` | a presence | `y !== undefined` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:77` | a presence | `radius !== undefined` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:102` | a threshold | `joined.length > max && current` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:107` | a truth | `current` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:108` | a threshold | `out.length <= lines` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:122` | a truth | `n.status` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:122` | a truth | `n.history` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:122` | a truth | `!n.active` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:123` | a truth | `n.status` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:142` | a truth | `x.focus` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:143` | a truth | `any(trail)` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:172` | a truth | `g.label.includes(parts)` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:172` | a presence | `heads.get(first)` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:176` | a presence | `labels.get(m)` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:177` | a presence | `project !== undefined && name.startsWith(project + parts)` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:192` | a truth | `open` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:194` | a truth | `open` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:219` | an equality | `at === x.box` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:228` | a truth | `open` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:241` | a truth | `n.open` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:250` | a presence | `places.get(k)` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:254` | an equality | `!from \|\| !to \|\| from === to` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:255` | a truth | `place(p).y - place(q).y` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:257` | a presence | `pairs.get(key)` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:261` | a presence | `x.box !== undefined` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:277` | a truth | `x.box` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:295` | a truth | `!centre` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:299` | an equality | `e.from !== centre.ref && e.to !== centre.ref` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:300` | an equality | `e.from === centre.ref` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:301` | an equality | `!other \|\| other.ref === centre.ref` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:302` | an equality | `e.from === centre.ref` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:303` | a truth | `e.active` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:304` | a presence | `links.get(other.ref)` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:305` | a truth | `!l.relations.includes(relation)` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:316` | a truth | `n.open` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:333` | a truth | `x.all.has(layer)` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:335` | a threshold | `rest > zero` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:343` | a threshold | `rest > zero` | — |
| [Explorer of a graph](browser.md#ExplorerFigures) | `src/code/rendering/explorer.ts:368` | a truth | `x.focus` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:101` | a truth | `p?.language` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:135` | a truth | `!m` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:139` | a presence | `p.documents.find((d) => d.group === ViewGroup.document)` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:174` | an equality | `f?.type !== FigureType.graph` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:177` | a truth | `f.focus` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:180` | a truth | `place.parentElement` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:188` | a truth | `!x \|\| !el` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:189` | a truth | `node` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:191` | a truth | `node` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:194` | a threshold | `el.getBoundingClientRect().top < zero` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:210` | a truth | `key` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:237` | a truth | `next?.hasAttribute(around.attributes.amendForm)` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:241` | a truth | `any(units)` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:251` | a truth | `any(units)` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:255` | a truth | `cited` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:270` | a presence | `units.find(([u]) => u === read(fields.unit))` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:273` | a presence | `factor === undefined` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:275` | a truth | `out` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:282` | a truth | `answer.heading` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:284` | a truth | `answer.heading && !any(answer.lines)` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:285` | a truth | `answer.refused` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:286` | a truth | `answer.file` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:287` | a truth | `answer.awaits` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:289` | a truth | `out` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:302` | a truth | `next?.hasAttribute(around.attributes.giveForm)` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:306` | a presence | `givable.subjects` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:315` | a truth | `any(subjects)` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:318` | a presence | `s.language === undefined` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:335` | a truth | `out` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:345` | a truth | `answer.refused` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:345` | a truth | `answer.file` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:346` | a truth | `out` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:353` | a truth | `str` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:353` | a truth | `colon` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:354` | a truth | `literal` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:361` | an equality | `d.group === ViewGroup.summary` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:362` | an equality | `d.group === ViewGroup.node` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:363` | an equality | `d.group === ViewGroup.module` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:399` | an equality | `e.role === DateRole.end` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:424` | a presence | `badge === undefined` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:425` | a truth | `!badge` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:426` | an equality | `id === state.doc` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:433` | a truth | `chosen` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:443` | an equality | `g === ViewGroup.module` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:542` | an equality | `anchor && state.mode === rendered` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:544` | a truth | `target` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:569` | a truth | `to.includes(ids.ofNode) && !to.startsWith(machinePrefix)` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:581` | a truth | `loc` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:582` | a truth | `findDoc(p, page.nodeView + ids.ofNode + ref)` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:592` | a truth | `p?.same` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:593` | a truth | `!p?.same \|\| !from` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:598` | a truth | `!own.has(id)` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:599` | a presence | `own.get(id)` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:599` | a truth | `theirs.has(id)` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:600` | a truth | `from.renders?.[id]` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:612` | a presence | `(ok.find((d) => d.date === b.today) ?? head(ok))?.payload?.machine` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:612` | a presence | `ok.find((d) => d.date === b.today)` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:613` | a truth | `!ok.some((d) => d.date === state.date)` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:613` | a presence | `ok.find((d) => d.date === b.today)?.date ?? head(ok)?.date` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:648` | a truth | `amend` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:653` | a truth | `give` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:657` | a presence | `near(target, around.attributes.preview)` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:659` | a truth | `asked && form` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:664` | a truth | `asked && giving` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:672` | a truth | `toView` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:675` | a truth | `ref` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:676` | a truth | `toDoc` | — |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:677` | a truth | `date && !(date as HTMLButtonElement).disabled` | — |
| [Values with their units](language.md#Units) | `src/language.ts:145` | a truth | `values.isNumber(v)` | — |
| [Values with their units](language.md#Units) | `src/language.ts:157` | a truth | `!chosen` | — |
| [Values with their units](language.md#Units) | `src/language.ts:160` | a truth | `values.isFunction(write)` | — |
| [Page](page.md#Page) | `src/code/page/page.ts:81` | a truth | `r.errors.length` | — |
| [Page](page.md#Page) | `src/code/page/page.ts:90` | a truth | `o.fragment` | — |
| [Common rendering](rendering.md#Common) | `src/code/rendering/common.ts:39` | a truth | `key` | — |
| [Common rendering](rendering.md#Common) | `src/code/rendering/common.ts:49` | a presence | `v === null` | — |
| [Common rendering](rendering.md#Common) | `src/code/rendering/common.ts:50` | a membership | `values.isObject(v) && !Array.isArray(v) && OPEN_KEY in v` | — |
| [Common rendering](rendering.md#Common) | `src/code/rendering/common.ts:51` | an equality | `type === ValueType.date && values.isText(v)` | — |
| [Common rendering](rendering.md#Common) | `src/code/rendering/common.ts:52` | an equality | `type === ValueType.range && Array.isArray(v)` | — |
| [Common rendering](rendering.md#Common) | `src/code/rendering/common.ts:56` | an equality | `type === ValueType.map && values.isObject(v) && !Array.isArray(v)` | — |
| [Common rendering](rendering.md#Common) | `src/code/rendering/common.ts:57` | a truth | `Array.isArray(v)` | — |
| [Common rendering](rendering.md#Common) | `src/code/rendering/common.ts:58` | a truth | `values.isObject(v)` | — |
| [Common rendering](rendering.md#Common) | `src/code/rendering/common.ts:59` | a truth | `values.isNumber(v)` | — |
| [Common rendering](rendering.md#Common) | `src/code/rendering/common.ts:65` | a truth | `i.open` | — |
| [Common rendering](rendering.md#Common) | `src/code/rendering/common.ts:65` | an equality | `i.open === Openness.contested` | — |
| [Common rendering](rendering.md#Common) | `src/code/rendering/common.ts:66` | a truth | `i.rule` | — |
| [Common rendering](rendering.md#Common) | `src/code/rendering/common.ts:66` | an equality | `i.rule === RuleState.redefined` | — |
| [Common rendering](rendering.md#Common) | `src/code/rendering/common.ts:68` | a presence | `i.shownAs !== undefined` | — |
| [Common rendering](rendering.md#Common) | `src/code/rendering/common.ts:74` | a truth | `i.open` | — |
| [Common rendering](rendering.md#Common) | `src/code/rendering/common.ts:76` | a presence | `v !== null && values.isObject(v)` | — |
| [Common rendering](rendering.md#Common) | `src/code/rendering/common.ts:76` | a truth | `Array.isArray(v)` | — |
| [Common rendering](rendering.md#Common) | `src/code/rendering/common.ts:76` | a membership | `OPEN_KEY in v` | — |
| [Common rendering](rendering.md#Common) | `src/code/rendering/common.ts:82` | a truth | `values.isText(i)` | — |
| [Common rendering](rendering.md#Common) | `src/code/rendering/common.ts:83` | an equality | `i.t` | — |
| [Common rendering](rendering.md#Common) | `src/code/rendering/common.ts:112` | a truth | `values.isText(piece)` | — |
| [Common rendering](rendering.md#Common) | `src/code/rendering/common.ts:112` | a truth | `i` | — |
| [Common rendering](rendering.md#Common) | `src/code/rendering/common.ts:112` | a truth | `text` | — |
| [Common rendering](rendering.md#Common) | `src/code/rendering/common.ts:118` | a truth | `p` | — |
| [Common rendering](rendering.md#Common) | `src/code/rendering/common.ts:121` | an equality | `r.outcome === ResolutionOutcome.contested` | — |
| [Common rendering](rendering.md#Common) | `src/code/rendering/common.ts:122` | a truth | `r.arbiter` | — |
| [Common rendering](rendering.md#Common) | `src/code/rendering/common.ts:127` | an equality | `r.applied.length === r.claimants.length` | — |
| [Common rendering](rendering.md#Common) | `src/code/rendering/common.ts:130` | a truth | `r.reason` | — |
| [Common rendering](rendering.md#Common) | `src/code/rendering/common.ts:131` | a truth | `r.because.length` | — |
| [Common rendering](rendering.md#Common) | `src/code/rendering/common.ts:138` | a truth | `b.from` | — |
| [Common rendering](rendering.md#Common) | `src/code/rendering/common.ts:139` | a truth | `b.until` | — |
| [Common rendering](rendering.md#Common) | `src/code/rendering/common.ts:155` | an equality | `b.type === BlockType.section \|\| b.type === BlockType.details` | — |
| [Common rendering](rendering.md#Common) | `src/code/rendering/common.ts:156` | an equality | `b.type === BlockType.card` | — |
| [Common rendering](rendering.md#Common) | `src/code/rendering/common.ts:170` | an equality | `b.type !== BlockType.card` | — |
| [Common rendering](rendering.md#Common) | `src/code/rendering/common.ts:171` | a truth | `!map.has(b.ref)` | — |
| [Common rendering](rendering.md#Common) | `src/code/rendering/common.ts:173` | a truth | `!map.has(ch.ref)` | — |
| [Common rendering](rendering.md#Common) | `src/code/rendering/common.ts:180` | a truth | `identifier(ref)` | — |
| [HTML writer](rendering.md#HtmlSyntax) | `src/code/rendering/html.ts:69` | an equality | `n === Nature.declared` | — |
| [HTML writer](rendering.md#HtmlSyntax) | `src/code/rendering/html.ts:69` | an equality | `n === Nature.inferred` | — |
| [HTML writer](rendering.md#HtmlSyntax) | `src/code/rendering/html.ts:74` | a truth | `open` | — |
| [HTML writer](rendering.md#HtmlSyntax) | `src/code/rendering/html.ts:74` | a truth | `rule` | — |
| [HTML writer](rendering.md#HtmlSyntax) | `src/code/rendering/html.ts:85` | an equality | `block === BlockType.section` | — |
| [HTML writer](rendering.md#HtmlSyntax) | `src/code/rendering/html.ts:85` | an equality | `block === BlockType.card` | — |
| [HTML writer](rendering.md#HtmlSyntax) | `src/code/rendering/html.ts:94` | a presence | `title !== undefined` | — |
| [HTML writer](rendering.md#HtmlSyntax) | `src/code/rendering/html.ts:96` | a presence | `x.detail !== undefined` | — |
| [HTML writer](rendering.md#HtmlSyntax) | `src/code/rendering/html.ts:101` | a truth | `id` | — |
| [HTML writer](rendering.md#HtmlSyntax) | `src/code/rendering/html.ts:107` | a presence | `x.code === undefined` | — |
| [HTML writer](rendering.md#HtmlSyntax) | `src/code/rendering/html.ts:108` | a presence | `x.whereText !== undefined` | — |
| [HTML writer](rendering.md#HtmlSyntax) | `src/code/rendering/html.ts:108` | a presence | `x.whereRef` | — |
| [HTML writer](rendering.md#HtmlSyntax) | `src/code/rendering/html.ts:109` | a truth | `x.owner` | — |
| [HTML writer](rendering.md#HtmlSyntax) | `src/code/rendering/html.ts:118` | a truth | `c.active` | — |
| [HTML writer](rendering.md#HtmlSyntax) | `src/code/rendering/html.ts:121` | a truth | `c.status && w.status` | — |
| [HTML writer](rendering.md#HtmlSyntax) | `src/code/rendering/html.ts:122` | a truth | `c.published` | — |
| [HTML writer](rendering.md#HtmlSyntax) | `src/code/rendering/html.ts:125` | a presence | `c.amendable` | — |
| [HTML writer](rendering.md#HtmlSyntax) | `src/code/rendering/html.ts:128` | a presence | `any(c.views) \|\| any(amendable) \|\| givable !== undefined` | — |
| [HTML writer](rendering.md#HtmlSyntax) | `src/code/rendering/html.ts:136` | a presence | `a.value` | — |
| [HTML writer](rendering.md#HtmlSyntax) | `src/code/rendering/html.ts:136` | a presence | `a.units` | — |
| [HTML writer](rendering.md#HtmlSyntax) | `src/code/rendering/html.ts:147` | a truth | `l.active` | — |
| [HTML writer](rendering.md#HtmlSyntax) | `src/code/rendering/html.ts:149` | a truth | `l.active` | — |
| [HTML writer](rendering.md#HtmlSyntax) | `src/code/rendering/html.ts:152` | a truth | `c.history` | — |
| [HTML writer](rendering.md#HtmlSyntax) | `src/code/rendering/html.ts:152` | a truth | `c.repealedBy` | — |
| [HTML writer](rendering.md#HtmlSyntax) | `src/code/rendering/html.ts:153` | a truth | `c.repealedBy` | — |
| [HTML writer](rendering.md#HtmlSyntax) | `src/code/rendering/html.ts:155` | a truth | `c.description` | — |
| [HTML writer](rendering.md#HtmlSyntax) | `src/code/rendering/html.ts:156` | a presence | `w.repealedBy !== undefined` | — |
| [HTML writer](rendering.md#HtmlSyntax) | `src/code/rendering/html.ts:162` | a truth | `any(facts)` | — |
| [HTML writer](rendering.md#HtmlSyntax) | `src/code/rendering/html.ts:168` | a truth | `caption` | — |
| [HTML writer](rendering.md#HtmlSyntax) | `src/code/rendering/html.ts:172` | a presence | `intro !== undefined` | — |
| [Markdown writer](rendering.md#MarkdownSyntax) | `src/code/rendering/markdown.ts:55` | a truth | `open` | — |
| [Markdown writer](rendering.md#MarkdownSyntax) | `src/code/rendering/markdown.ts:56` | a truth | `target` | — |
| [Markdown writer](rendering.md#MarkdownSyntax) | `src/code/rendering/markdown.ts:57` | a truth | `file` | — |
| [Markdown writer](rendering.md#MarkdownSyntax) | `src/code/rendering/markdown.ts:66` | an equality | `block === BlockType.details` | — |
| [Markdown writer](rendering.md#MarkdownSyntax) | `src/code/rendering/markdown.ts:74` | a presence | `title !== undefined` | — |
| [Markdown writer](rendering.md#MarkdownSyntax) | `src/code/rendering/markdown.ts:76` | an equality | `x.outcome === Outcome.passed` | — |
| [Markdown writer](rendering.md#MarkdownSyntax) | `src/code/rendering/markdown.ts:77` | a presence | `x.detail !== undefined` | — |
| [Markdown writer](rendering.md#MarkdownSyntax) | `src/code/rendering/markdown.ts:82` | a truth | `id` | — |
| [Markdown writer](rendering.md#MarkdownSyntax) | `src/code/rendering/markdown.ts:87` | a presence | `x.code === undefined` | — |
| [Markdown writer](rendering.md#MarkdownSyntax) | `src/code/rendering/markdown.ts:88` | a presence | `x.whereText !== undefined` | — |
| [Markdown writer](rendering.md#MarkdownSyntax) | `src/code/rendering/markdown.ts:88` | a presence | `x.whereRef` | — |
| [Markdown writer](rendering.md#MarkdownSyntax) | `src/code/rendering/markdown.ts:89` | a presence | `x.owner` | — |
| [Markdown writer](rendering.md#MarkdownSyntax) | `src/code/rendering/markdown.ts:99` | a truth | `l.active` | — |
| [Markdown writer](rendering.md#MarkdownSyntax) | `src/code/rendering/markdown.ts:103` | a truth | `c.repealedBy` | — |
| [Markdown writer](rendering.md#MarkdownSyntax) | `src/code/rendering/markdown.ts:106` | a truth | `c.source` | — |
| [Markdown writer](rendering.md#MarkdownSyntax) | `src/code/rendering/markdown.ts:107` | a truth | `w.status` | — |
| [Markdown writer](rendering.md#MarkdownSyntax) | `src/code/rendering/markdown.ts:108` | a truth | `c.published` | — |
| [Markdown writer](rendering.md#MarkdownSyntax) | `src/code/rendering/markdown.ts:110` | a truth | `c.description` | — |
| [Markdown writer](rendering.md#MarkdownSyntax) | `src/code/rendering/markdown.ts:111` | a presence | `w.repealedBy !== undefined` | — |
| [Markdown writer](rendering.md#MarkdownSyntax) | `src/code/rendering/markdown.ts:114` | a truth | `any(facts)` | — |
| [Markdown writer](rendering.md#MarkdownSyntax) | `src/code/rendering/markdown.ts:121` | a truth | `caption` | — |
| [Markdown writer](rendering.md#MarkdownSyntax) | `src/code/rendering/markdown.ts:126` | a presence | `intro !== undefined` | — |
| [Mermaid diagrams](rendering.md#MermaidDiagrams) | `src/code/rendering/mermaid.ts:52` | a truth | `(n.status && keyOf(Status, n.status))` | — |
| [Mermaid diagrams](rendering.md#MermaidDiagrams) | `src/code/rendering/mermaid.ts:56` | an equality | `f.shape === Shape.layers && several(f.groups)` | — |
| [Mermaid diagrams](rendering.md#MermaidDiagrams) | `src/code/rendering/mermaid.ts:59` | a truth | `members.length` | — |
| [Mermaid diagrams](rendering.md#MermaidDiagrams) | `src/code/rendering/mermaid.ts:66` | a truth | `!ids.has(e.from) \|\| !ids.has(e.to)` | — |
| [Mermaid diagrams](rendering.md#MermaidDiagrams) | `src/code/rendering/mermaid.ts:68` | a truth | `e.role` | — |
| [Mermaid diagrams](rendering.md#MermaidDiagrams) | `src/code/rendering/mermaid.ts:69` | an equality | `nature === Nature.computed \|\| nature === Nature.inferred` | — |
| [Mermaid diagrams](rendering.md#MermaidDiagrams) | `src/code/rendering/mermaid.ts:70` | an equality | `role === EdgeRole.winner \|\| role === EdgeRole.support` | — |
| [Mermaid diagrams](rendering.md#MermaidDiagrams) | `src/code/rendering/mermaid.ts:72` | a truth | `e.active` | — |
| [Mermaid diagrams](rendering.md#MermaidDiagrams) | `src/code/rendering/mermaid.ts:78` | a truth | `historical.length` | — |
| [Mermaid diagrams](rendering.md#MermaidDiagrams) | `src/code/rendering/mermaid.ts:88` | a presence | `key !== undefined` | — |
| [Mermaid diagrams](rendering.md#MermaidDiagrams) | `src/code/rendering/mermaid.ts:93` | a presence | `p.from` | — |
| [Mermaid diagrams](rendering.md#MermaidDiagrams) | `src/code/rendering/mermaid.ts:93` | a presence | `p.until` | — |
| [Mermaid diagrams](rendering.md#MermaidDiagrams) | `src/code/rendering/mermaid.ts:102` | an equality | `f.type === FigureType.graph` | — |
| [Plain text writer](rendering.md#PlainTextSyntax) | `src/code/rendering/text.ts:66` | a presence | `title !== undefined` | — |
| [Plain text writer](rendering.md#PlainTextSyntax) | `src/code/rendering/text.ts:67` | a presence | `x.detail !== undefined` | — |
| [Plain text writer](rendering.md#PlainTextSyntax) | `src/code/rendering/text.ts:89` | a truth | `l.active` | — |
| [Plain text writer](rendering.md#PlainTextSyntax) | `src/code/rendering/text.ts:92` | a truth | `c.repealedBy` | — |
| [Plain text writer](rendering.md#PlainTextSyntax) | `src/code/rendering/text.ts:97` | a truth | `w.status` | — |
| [Plain text writer](rendering.md#PlainTextSyntax) | `src/code/rendering/text.ts:98` | a truth | `c.published` | — |
| [Plain text writer](rendering.md#PlainTextSyntax) | `src/code/rendering/text.ts:100` | a presence | `w.repealedBy !== undefined` | — |
| [Plain text writer](rendering.md#PlainTextSyntax) | `src/code/rendering/text.ts:103` | a truth | `any(rows)` | — |
| [Plain text writer](rendering.md#PlainTextSyntax) | `src/code/rendering/text.ts:111` | a presence | `intro !== undefined` | — |
| [The renderer](rendering.md#Rendering) | `src/code/rendering/document.ts:35` | a truth | `!loc` | — |
| [The renderer](rendering.md#Rendering) | `src/code/rendering/document.ts:36` | an equality | `loc.doc === d?.id` | — |
| [The renderer](rendering.md#Rendering) | `src/code/rendering/document.ts:37` | a truth | `loc.file` | — |
| [The renderer](rendering.md#Rendering) | `src/code/rendering/document.ts:41` | a truth | `values.isText(i)` | — |
| [The renderer](rendering.md#Rendering) | `src/code/rendering/document.ts:42` | an equality | `i.t` | — |
| [The renderer](rendering.md#Rendering) | `src/code/rendering/document.ts:61` | a truth | `c.status` | — |
| [The renderer](rendering.md#Rendering) | `src/code/rendering/document.ts:62` | a truth | `c.repealedBy` | — |
| [The renderer](rendering.md#Rendering) | `src/code/rendering/document.ts:72` | an equality | `b.type` | — |
| [The renderer](rendering.md#Rendering) | `src/code/rendering/document.ts:79` | a truth | `b.title` | — |
| [The renderer](rendering.md#Rendering) | `src/code/rendering/document.ts:80` | a truth | `x.detail` | — |
| [The renderer](rendering.md#Rendering) | `src/code/rendering/document.ts:91` | a presence | `x.raisedFrom === undefined` | — |
| [The renderer](rendering.md#Rendering) | `src/code/rendering/document.ts:91` | a presence | `x.code === undefined` | — |
| [The renderer](rendering.md#Rendering) | `src/code/rendering/document.ts:92` | a truth | `values.isText(x.where)` | — |
| [The renderer](rendering.md#Rendering) | `src/code/rendering/document.ts:93` | a truth | `x.where && !values.isText(x.where)` | — |
| [The renderer](rendering.md#Rendering) | `src/code/rendering/document.ts:116` | a truth | `d.intro` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:82` | a threshold | `joined.length > max && current` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:87` | a truth | `current` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:88` | a threshold | `out.length <= lines` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:102` | a truth | `(groupIndex.get(a.module) ?? zero) - (groupIndex.get(b.module) ?? zero)` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:105` | a presence | `neighbours.get(e.from)` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:106` | a presence | `neighbours.get(e.to)` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:115` | a presence | `neighbours.get(n.ref)` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:116` | a truth | `ns.length` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:133` | an equality | `e.nature === Nature.computed` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:134` | an equality | `e.role === EdgeRole.winner \|\| e.role === EdgeRole.support` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:135` | an equality | `e.role === EdgeRole.discarded \|\| e.role === EdgeRole.replaced` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:136` | an equality | `e.role === EdgeRole.contested` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:147` | a truth | `!a \|\| !b` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:150` | an equality | `a.layer !== b.layer` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:152` | a truth | `down` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:153` | a truth | `down` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:164` | a truth | `e.active` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:165` | a truth | `!e.active` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:165` | a truth | `e.role` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:167` | a truth | `marker` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:168` | a truth | `labelled` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:173` | a truth | `n.status` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:174` | a truth | `!n.active` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:174` | a truth | `n.open` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:176` | a truth | `n.status` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:176` | a truth | `n.history` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:176` | a truth | `!n.active` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:176` | an equality | `n.ref === f.focus` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:187` | a truth | `n.open` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:205` | a truth | `dash` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:216` | an equality | `e.nature === Nature.declared` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:220` | an equality | `e.role === EdgeRole.discarded` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:221` | a truth | `f.nodes.some((n) => n.history)` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:222` | a truth | `f.nodes.some((n) => !n.active)` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:223` | a truth | `f.nodes.some((n) => n.open)` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:225` | a truth | `items.length` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:252` | a presence | `p.from` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:253` | a presence | `p.until` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:254` | a truth | `p.from` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:254` | a truth | `p.until` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:256` | a truth | `!l.active` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:260` | an equality | `mk.role === DateRole.deadline` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:264` | an equality | `mk.role === DateRole.review` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:292` | a threshold | `f.type === FigureType.graph && f.nodes.length > gd.explored` | — |
| [Figures in SVG](rendering.md#SvgFigures) | `src/code/rendering/svg-figures.ts:295` | an equality | `f.type === FigureType.graph` | — |
| [Figures as text](rendering.md#TextFigures) | `src/code/rendering/text-figures.ts:44` | an equality | `f.type === FigureType.timeline` | — |
| [Figures as text](rendering.md#TextFigures) | `src/code/rendering/text-figures.ts:48` | a truth | `p.from` | — |
| [Figures as text](rendering.md#TextFigures) | `src/code/rendering/text-figures.ts:49` | a truth | `p.until` | — |
| [Figures as text](rendering.md#TextFigures) | `src/code/rendering/text-figures.ts:51` | an equality | `m.role !== DateRole.start && m.role !== DateRole.end` | — |
| [Figures as text](rendering.md#TextFigures) | `src/code/rendering/text-figures.ts:58` | an equality | `f.shape === Shape.path` | — |
| [Figures as text](rendering.md#TextFigures) | `src/code/rendering/text-figures.ts:62` | a truth | `isFirst(i)` | — |
| [Figures as text](rendering.md#TextFigures) | `src/code/rendering/text-figures.ts:64` | an equality | `(x.from === prev.ref && x.to === n.ref)` | — |
| [Figures as text](rendering.md#TextFigures) | `src/code/rendering/text-figures.ts:65` | a truth | `e` | — |
| [Figures as text](rendering.md#TextFigures) | `src/code/rendering/text-figures.ts:65` | an equality | `e.from === prev.ref` | — |
| [Figures as text](rendering.md#TextFigures) | `src/code/rendering/text-figures.ts:69` | an equality | `f.shape === Shape.tree && f.focus` | — |
| [Figures as text](rendering.md#TextFigures) | `src/code/rendering/text-figures.ts:75` | an equality | `e.to === ref` | — |
| [Figures as text](rendering.md#TextFigures) | `src/code/rendering/text-figures.ts:76` | an equality | `e.to === ref` | — |
| [Figures as text](rendering.md#TextFigures) | `src/code/rendering/text-figures.ts:77` | an equality | `byRef.get(other)?.layer === next(n.layer)` | — |
| [Figures as text](rendering.md#TextFigures) | `src/code/rendering/text-figures.ts:81` | an equality | `e.to === ref` | — |
| [Figures as text](rendering.md#TextFigures) | `src/code/rendering/text-figures.ts:82` | a truth | `e.active` | — |

<a id="decided"></a>

## Decided

A decided value alone: a flag, a threshold

| Node | Place | Test | Condition | Decided by |
|---|---|---|---|---|
| [The globals of the page, and trame dev](browser.md#BrowserFeed) | `src/code/browser/feed.ts:12` | a truth | `values.isText(packed)` | [The page](page.md#ThePage) |
| [The globals of the page, and trame dev](browser.md#BrowserFeed) | `src/code/browser/feed.ts:16` | a truth | `r.ok` | [What trame dev serves](page.md#DevService) |
| [The globals of the page, and trame dev](browser.md#BrowserFeed) | `src/code/browser/feed.ts:16` | a truth | `b` | [What trame dev serves](page.md#DevService) |
| [Local storage](browser.md#BrowserMemory) | `src/code/browser/memory.ts:10` | a presence | `localStorage.getItem(page.memory)` | [The page](page.md#ThePage) |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:707` | a truth | `box && svg` | [The explorer of a graph](markup.md#ExplorerMarkup) |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:714` | a truth | `id` | [The explorer of a graph](markup.md#ExplorerMarkup) |
| [Show the graph](browser.md#ShowGraph) | `src/code/page/show.ts:716` | a truth | `id && n` | [The explorer of a graph](markup.md#ExplorerMarkup) |

<a id="answer"></a>

## Answer

What a port answers alone, or a failure caught

| Node | Branches |
|---|---|
| [Local storage](browser.md#BrowserMemory) | 2 |
| [Show the graph](browser.md#ShowGraph) | 1 |

<a id="internal"></a>

## Own workings

Nothing the graph passes: the body's constants and its own values

| Node | Branches |
|---|---|
| [Explorer of a graph](browser.md#ExplorerFigures) | 4 |
| [Show the graph](browser.md#ShowGraph) | 80 |
| [Page](page.md#Page) | 1 |
| [Figures in SVG](rendering.md#SvgFigures) | 7 |
