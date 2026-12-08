# Switches

*Every branch of the product's code (each if, conditional expression, switch, logical operator outside a condition and catch), classed by what decides it, as of 8 December 2026. A word of a decision compared is a way of doing chosen inside a body: a strategy hidden there, refused until it is a strategy of a port that a binding chooses. The others are catalogued, the classes the product's scenarios must run both ways first.*

> **29 branches in 12 bodies; 0 strategies hidden**

| Class | What decides it | Branches |
|---|---|---|
| Word of a decision | A decided value compared with a word: a way of doing chosen inside the body, refused | 0 |
| Rule | A decided value against what the body receives or is answered: a rule of the product | 0 |
| Data | What the body receives, or what a port answers with it: the product's data | 29 |
| Decided | A decided value alone: a flag, a threshold | 0 |
| Answer | What a port answers alone, or a failure caught | 0 |
| Own workings | Nothing the graph passes: the body's constants and its own values | 0 |

<a id="business"></a>

## Data

What the body receives, or what a port answers with it: the product's data

| Node | Place | Test | Condition | Decided by |
|---|---|---|---|---|
| [The artefacts a shipment ships are checked](obligations.md#Checked) | `src/obligations.ts:139` | an equality | `kindOf(sketch, c) === KindName.check` | — |
| [Who calls a shipment's programs is identified](obligations.md#Identified) | `src/obligations.ts:183` | a presence | `sketch.nodes.find((n) => n.ref === component)?.field(FieldType.deps)` | — |
| [Who calls a shipment's programs is identified](obligations.md#Identified) | `src/obligations.ts:185` | an equality | `kindOf(sketch, r) === KindName.entry` | — |
| [Who calls a shipment's programs is identified](obligations.md#Identified) | `src/obligations.ts:189` | a truth | `Array.isArray(c)` | — |
| [What people decided is published](obligations.md#Published) | `src/obligations.ts:207` | a presence | `sketch.nodes.find((n) => n.ref === r)?.publication` | — |
| [The project's rules hold](obligations.md#Ruled) | `src/obligations.ts:153` | an equality | `n.kind === KindName.rule` | — |
| [The product a shipment serves holds](obligations.md#Served) | `src/obligations.ts:56` | a truth | `seen.has(to)` | — |
| [The product a shipment serves holds](obligations.md#Served) | `src/obligations.ts:64` | a truth | `seen.has(from)` | — |
| [The code a shipment ships is verified](obligations.md#Verified) | `src/obligations.ts:41` | a truth | `p.kinds.some((k) => k === kindOf(sketch, r))` | — |
| [As many links as asked](rules.md#Linked) | `src/rules.ts:134` | a presence | `p.way` | — |
| [As many links as asked](rules.md#Linked) | `src/rules.ts:136` | an equality | `e.name === p.edge` | — |
| [As many links as asked](rules.md#Linked) | `src/rules.ts:136` | a truth | `out` | — |
| [As many links as asked](rules.md#Linked) | `src/rules.ts:137` | a truth | `out` | — |
| [As many links as asked](rules.md#Linked) | `src/rules.ts:138` | a threshold | `others.length < (p.atLeast ?? counts.zero)` | — |
| [As many links as asked](rules.md#Linked) | `src/rules.ts:139` | a truth | `wrong` | — |
| [A node never reaches what it must not](rules.md#NeverReaches) | `src/rules.ts:116` | a presence | `p.way` | — |
| [A node never reaches what it must not](rules.md#NeverReaches) | `src/rules.ts:117` | a truth | `counts.any(hit)` | — |
| [A node reaches what it must](rules.md#Reaches) | `src/rules.ts:99` | a presence | `p.way` | — |
| [Effects a node may not have](rules.md#WithoutEffects) | `src/rules.ts:156` | a truth | `counts.isEmpty(bad)` | — |
| [Effects a node may not have](rules.md#WithoutEffects) | `src/rules.ts:159` | an equality | `e.from === n.ref` | — |
| [Effects a node may not have](rules.md#WithoutEffects) | `src/rules.ts:161` | a presence | `d !== undefined` | — |
| [Words of a vocabulary](rules.md#WordsOf) | `src/rules.ts:177` | a presence | `(p.vocabulary.field(VocabularyField.words) as Record<string, unknown> \| undefined)` | — |
| [Words of a vocabulary](rules.md#WordsOf) | `src/rules.ts:177` | a presence | `p.also` | — |
| [Words of a vocabulary](rules.md#WordsOf) | `src/rules.ts:180` | a truth | `Array.isArray(v)` | — |
| [Words of a vocabulary](rules.md#WordsOf) | `src/rules.ts:180` | a membership | `v instanceof Object` | — |
| [Words of a vocabulary](rules.md#WordsOf) | `src/rules.ts:180` | a truth | `Array.isArray(x)` | — |
| [Words of a vocabulary](rules.md#WordsOf) | `src/rules.ts:183` | a truth | `counts.any(words)` | — |
| [Attribution](seals.md#Attribution) | `src/code/seals/attribution.ts:10` | a truth | `Array.isArray(v)` | — |
| [Attribution](seals.md#Attribution) | `src/code/seals/attribution.ts:11` | a presence | `v !== null && values.isObject(v)` | — |
