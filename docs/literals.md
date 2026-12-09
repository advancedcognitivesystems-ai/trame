# Literals

*The values written in code bodies, found by the syntax reader with the queries of each language, on 9 December 2026.*

> **1 literal to declare in 1 body, 0 of them already declared by a constant · 2056 declared by a catalog**

A literal written in a body is an error of its node: its value belongs in the graph, with its meaning (a standard, a decision, a structure, a catalog), and the body receives it as a parameter. The text of a message catalog is what the catalog declares.

## By category

| Category | To declare | Examples |
|---|---|---|
| number | 1 | `0` |

## By role

What each literal does, from its place in the code. The same 0 can be an index, a starting value or a status: the role says what has to be declared.

| Role | To declare | Most frequent values |
|---|---|---|
| property value | 1 | `0` |

## Repeated values

The same value written in several places: a single declaration would replace all of them.

| Value | Times | In |
|---|---|---|

## Values that a constant already declares

The graph already declares these texts, with their meaning: the body could receive the constant as a parameter instead of writing it again. One value can have several meanings ("/" separates the segments of an address, and it also closes a tag): the meaning chooses the constant, or calls for a new one.

| Value | Times | Constants | In |
|---|---|---|---|

## Declared by a catalog

The text written in a message catalog is what the catalog declares: words said to people, in one language.

| Catalog | Literals | Examples |
|---|---|---|
| [Words of the kinds](messages.md#KindWords) | 772 | `"en-GB"` `"Acceptance criteria"` `"Accepts"` |
| [Words of the views](messages.md#ViewWords) | 392 | `"en-GB"` `"Architecture decisions"` `"The graph records no architecture decision."` |
| [Messages of the commands](messages.md#CommandMessages) | 292 | `` `On ${…}: ${…}` `` `` `written: ${…}` `` `", "` |
| [Messages of the scenarios](messages.md#ScenarioMessages) | 164 | `"TypeScript accepts the example"` `` `The example has ${…}, ${…} among them` `` `"node"` |
| [Messages of the compiler](messages.md#CompilerMessages) | 133 | `` `${…} without a name: export it` `` `` `The required edge "${…}" is missing` `` `` `"${…}" must point to ${…}, not ${…}` `` |
| [Messages of an advance](messages.md#AdvanceMessages) | 76 | `` `No generation in ${…}: see its README` `` `` `Generation in place: ${…}` `` `` `1. ${…} builds the library ${…}: the reference` `` |
| [Words of Trame's views](messages.md#EngineViewWords) | 72 | `"en-GB"` `"Literals"` `"This engine does not record literals."` |
| [Messages of the views](messages.md#ViewMessages) | 37 | `"?"` `"Complete declaration"` `"Answers on this graph, without crashing"` |
| [Messages of the drivers](messages.md#DriverMessages) | 36 | `` `Access to the platform ("${…}"): reserved for implementations; go … `` `` `Hidden dependency: the body imports "${…}"; declare it as a parame… `` `"import() of a computed path"` |
| [Messages of the laws](messages.md#LawMessages) | 27 | `"Complete declaration"` `"Answers on any value, without crashing"` `"A blocking hole has an owner"` |
| [Roles of a literal](syntax.md#LiteralRoles) | 21 | `"index"` `"concatenation"` `"arithmetic"` |
| [What the programs of Trame's SDLC say](sdlc.md#SdlcWords) | 17 | `` `Say who advances: trame advance ${…} <name> [${…}] [${…} "what cha… `` `` `The generation in place assembles ${…}` `` `` `The advance stopped: ${…} could not be assembled` `` |
| [Messages of the outputs](messages.md#OutputMessages) | 9 | `"(function)"` `` `${…}: ${…}` `` `"Published element deleted: repeal it instead of removing it from t…` |
| [Messages of the platform](messages.md#PlatformMessages) | 8 | `` `Unknown command: ${…}` `` `` `warning: a promise was rejected without being awaited (${…})` `` `` `In test, ${…} was started, and the scenario did not say what it an… `` |

## By body

<details><summary>src/code/platform/v8-coverage.ts · 1 literal</summary>

Body of [V8's coverage](platform.md#V8Coverage).

| Line | Value | Role | Category | Context |
|---|---|---|---|---|
| 40 | `0` | property value | number | `const inspector = { session: undefined as Session \| undefined, on: false, held: 0 }` |

</details>

## In the language

The kinds and the views the project writes hold no literal: what they need, the engine gives them from the graph, and their words are in catalogs.
