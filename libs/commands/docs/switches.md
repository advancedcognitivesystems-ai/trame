# Switches

*Every branch of the product's code (each if, conditional expression, switch, logical operator outside a condition and catch), classed by what decides it, as of 8 December 2026. A word of a decision compared is a way of doing chosen inside a body: a strategy hidden there, refused until it is a strategy of a port that a binding chooses. The others are catalogued, the classes the product's scenarios must run both ways first.*

> **64 branches in 11 bodies; 0 strategies hidden**

| Class | What decides it | Branches |
|---|---|---|
| Word of a decision | A decided value compared with a word: a way of doing chosen inside the body, refused | 0 |
| Rule | A decided value against what the body receives or is answered: a rule of the product | 0 |
| Data | What the body receives, or what a port answers with it: the product's data | 45 |
| Decided | A decided value alone: a flag, a threshold | 0 |
| Answer | What a port answers alone, or a failure caught | 6 |
| Own workings | Nothing the graph passes: the body's constants and its own values | 13 |

<a id="business"></a>

## Data

What the body receives, or what a port answers with it: the product's data

| Node | Place | Test | Condition | Decided by |
|---|---|---|---|---|
| [Two builds compared](commands.md#BuildComparison) | `src/code/comparison.ts:45` | a presence | `of.get(e.from)` | — |
| [Two builds compared](commands.md#BuildComparison) | `src/code/comparison.ts:46` | a presence | `of.get(id)` | — |
| [Two builds compared](commands.md#BuildComparison) | `src/code/comparison.ts:53` | a presence | `(n.result as { derived?: { node: string }[] } \| undefined)?.derived` | — |
| [Two builds compared](commands.md#BuildComparison) | `src/code/comparison.ts:54` | an equality | `e.from === n.id` | — |
| [Two builds compared](commands.md#BuildComparison) | `src/code/comparison.ts:60` | a presence | `n.diagnostics` | — |
| [Two builds compared](commands.md#BuildComparison) | `src/code/comparison.ts:61` | a presence | `b.diagnostics` | — |
| [Two builds compared](commands.md#BuildComparison) | `src/code/comparison.ts:80` | a truth | `x.fields \|\| x.result` | — |
| [Two builds compared](commands.md#BuildComparison) | `src/code/comparison.ts:86` | a truth | `!hasIssue.has(key(i))` | — |
| [Two builds compared](commands.md#BuildComparison) | `src/code/comparison.ts:89` | a presence | `i.node === undefined` | — |
| [Two builds compared](commands.md#BuildComparison) | `src/code/comparison.ts:93` | a truth | `touched.has(s)` | — |
| [Two builds compared](commands.md#BuildComparison) | `src/code/comparison.ts:93` | a presence | `o.get(s)` | — |
| [Two builds compared](commands.md#BuildComparison) | `src/code/comparison.ts:101` | a presence | `nodes.get(id)?.title` | — |
| [Two builds compared](commands.md#BuildComparison) | `src/code/comparison.ts:103` | a presence | `i.node === undefined` | — |
| [Two builds compared](commands.md#BuildComparison) | `src/code/comparison.ts:117` | a presence | `nodes.get(id)?.title` | — |
| [Dev](commands.md#Dev) | `src/code/dev.ts:20` | a presence | `(req as CommandRequest).body` | — |
| [Dev](commands.md#Dev) | `src/code/dev.ts:22` | a presence | `asked === undefined \|\| asked === true` | — |
| [Dev](commands.md#Dev) | `src/code/dev.ts:72` | a truth | `service.page.includes(url)` | — |
| [Dev](commands.md#Dev) | `src/code/dev.ts:76` | an equality | `url === service.bundle` | — |
| [Dev](commands.md#Dev) | `src/code/dev.ts:80` | an equality | `url === service.amend && request.method === h.post && compiled.amend` | — |
| [Dev](commands.md#Dev) | `src/code/dev.ts:97` | an equality | `url === service.evidence && request.method === h.post && compiled.evidence` | — |
| [Dev](commands.md#Dev) | `src/code/dev.ts:113` | an equality | `url === service.events` | — |
| [Export](commands.md#Export) | `src/code/export.ts:11` | a presence | `(req as CommandRequest).body` | — |
| [Export](commands.md#Export) | `src/code/export.ts:15` | a presence | `given?.file` | — |
| [Payload](commands.md#Payload) | `src/code/payload.ts:12` | a presence | `(req as CommandRequest).body?.options` | — |
| [Payload](commands.md#Payload) | `src/code/payload.ts:18` | a presence | `all === undefined` | — |
| [Payload](commands.md#Payload) | `src/code/payload.ts:26` | an equality | `doc.id !== DocumentName.snapshot` | — |
| [Payload](commands.md#Payload) | `src/code/payload.ts:27` | a truth | `historyOnly` | — |
| [What the last change changed](commands.md#PayloadDifferences) | `src/code/differences.ts:19` | a presence | `next.nodes.find((n) => n.ref === ref)?.title ?? prev.nodes.find((n) => n.ref === ref)?.title` | — |
| [What the last change changed](commands.md#PayloadDifferences) | `src/code/differences.ts:25` | a truth | `!before.has(r)` | — |
| [What the last change changed](commands.md#PayloadDifferences) | `src/code/differences.ts:26` | a truth | `!after.has(r)` | — |
| [What the last change changed](commands.md#PayloadDifferences) | `src/code/differences.ts:30` | a membership | `r in prev.state.statuses && old !== s` | — |
| [What the last change changed](commands.md#PayloadDifferences) | `src/code/differences.ts:32` | a truth | `old` | — |
| [What the last change changed](commands.md#PayloadDifferences) | `src/code/differences.ts:33` | a truth | `s` | — |
| [What the last change changed](commands.md#PayloadDifferences) | `src/code/differences.ts:40` | a truth | `!oldIssues.has(i.key)` | — |
| [What the last change changed](commands.md#PayloadDifferences) | `src/code/differences.ts:40` | a truth | `i.owner` | — |
| [What the last change changed](commands.md#PayloadDifferences) | `src/code/differences.ts:43` | a truth | `!newIssues.has(i.key)` | — |
| [What the last change changed](commands.md#PayloadDifferences) | `src/code/differences.ts:49` | a truth | `!o` | — |
| [What the last change changed](commands.md#PayloadDifferences) | `src/code/differences.ts:50` | an equality | `o.outcome !== r.outcome \|\| o.applied.join() !== r.applied.join()` | — |
| [What the last change changed](commands.md#PayloadDifferences) | `src/code/differences.ts:53` | an equality | `r.outcome === ResolutionOutcome.contested` | — |
| [View](commands.md#View) | `src/code/view.ts:10` | a presence | `(req as CommandRequest).body?.arguments` | — |
| [View](commands.md#View) | `src/code/view.ts:12` | a presence | `view` | — |
| [View](commands.md#View) | `src/code/view.ts:13` | a presence | `answer.refused !== undefined` | [The project at hand](../.trame/std/docs/engine.md#TheProject) |
| [Why a view gives no document, said](commands.md#ViewRefused) | `src/code/view-refused.ts:15` | an equality | `a.refused` | — |
| [Why a view gives no document, said](commands.md#ViewRefused) | `src/code/view-refused.ts:18` | a presence | `a.view` | — |
| [Why a view gives no document, said](commands.md#ViewRefused) | `src/code/view-refused.ts:18` | a presence | `a.asked` | — |

<a id="answer"></a>

## Answer

What a port answers alone, or a failure caught

| Node | Branches |
|---|---|
| [Build](commands.md#Build) | 1 |
| [Export](commands.md#Export) | 1 |
| [Payload](commands.md#Payload) | 1 |
| [Plan](commands.md#Plan) | 2 |
| [Snapshot](commands.md#Snapshot) | 1 |

<a id="internal"></a>

## Own workings

Nothing the graph passes: the body's constants and its own values

| Node | Branches |
|---|---|
| [Dev](commands.md#Dev) | 10 |
| [What the last change changed](commands.md#PayloadDifferences) | 1 |
| [The small project, served](scenarios.md#TheSmallProjectServed) | 2 |
