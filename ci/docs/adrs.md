# Architecture decisions

*The choices that shape the product without being values, in force on 30 November 2026: why each was taken, what was rejected, and the nodes that apply it.*

> **1 architecture decision, 1 held by the nodes that apply them**

| Decision | Status | Applied by |
|---|---|---|
| [Taken from the libraries](taken.md#TakenFromTheLibraries) | **held** | [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken), [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken) |

## Continuous integration · What it takes

<a id="TakenFromTheLibraries"></a>

### Taken from the libraries

`TakenFromTheLibraries` · `src/taken.ts:57` · status: **held**

The commands every project runs and its page, as the libraries compose them, taken whole.

Context: Every project runs the commands of libs/commands and shows its graph in libs/documents' page: the libraries compose what these need, with their reasons.

Consequences: The project takes each composition whole in its environments; what a release of a library adds reaches it with the release.

- Decided by: trame
- Serves: [A shipment runs elsewhere as it runs here](product.md#RunsElsewhere)
- Applied by: [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken), [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken)
- Adopts: [The commands, taken whole](../.trame/commands/docs/compositions.md#CommandsTakenWhole), [The documents' choices, taken whole](../.trame/documents/docs/compositions.md#DocumentsTakenWhole)
