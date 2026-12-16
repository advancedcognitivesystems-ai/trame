# Architecture decisions

*The choices that shape the product without being values, in force on 16 December 2026: why each was taken, what was rejected, and the nodes that apply it.*

> **6 architecture decisions, 4 held by the nodes that apply them**

| Decision | Status | Applied by |
|---|---|---|
| [An exported page carries its day](commands.md#ExportedForItsDay) | **held** | [Export](commands.md#Export), [The graph rendered for a page](commands.md#RenderedPayload) |
| [The commands, taken whole](compositions.md#CommandsTakenWhole) | unknown | [The commands on a machine](compositions.md#CommandsOnAMachine) |
| [A command is played on a real graph](scenarios.md#PlayedOnARealGraph) | **held** | [Compiled by the engine that plays them](scenarios.md#CompiledByTheEngine), [Played on a small project](scenarios.md#PlayedOnASmallProject) |
| [A command writes documents as a project does](scenarios.md#WrittenAsAProjectDoes) | **held** | [Files in Markdown, the terminal in text](scenarios.md#DocumentsAsFiles), [In the language libs/documents decided](scenarios.md#DocumentsLanguage), [Figures in Mermaid and in text](scenarios.md#FiguresOfTheDocuments), [The small project's history, on GitHub](scenarios.md#HistoryOfTheSmallProject), [The page, as a project makes it](scenarios.md#PageAsAProjectMakesIt), [The page's files and its reading, as on a machine](scenarios.md#PageFilesAsOnAMachine), [The small project, served](scenarios.md#ServedFromTheSmallProject), [Where the small project is, on GitHub](scenarios.md#TheSmallProjectPlaced), [Waiting as a person would](scenarios.md#WaitingOnTheMachine) |
| [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided) | **held** | [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging) |
| [Taken from the libraries](taken.md#TakenFromTheLibraries) | **unknown** | [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken), [The company's names on npm, chosen](taken.md#NamesChosen), [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken), [What libs/npm offers, taken: PublishedFromAMachine](taken.md#PublishedTaken) |

## Commands · Commands

<a id="ExportedForItsDay"></a>

### An exported page carries its day

`ExportedForItsDay` · `src/commands.ts:355` · status: **held** · published

An exported page carries the project at the day its line says, and links to where its earlier days and versions are read (0.9.0); trame dev, on a machine, still offers every date the graph changes at.

Context: An exported page carried each date its graph changes at and the last days something was given, each compiled in a fresh process of the engine and packed: Trame's reached 20 MB, more than a hosted page holds.

Consequences: trame export renders the project of the command at its day, once (RenderedPayload, which trame payload uses too), and the page links to each place an add-on of std's EarlierVersions gives, as the project chooses. A page made for every date is trame dev's, on a machine.

| Rejected | Why |
|---|---|
| Every date packed in the page | the page grows with the history, and compiles the graph again at each date it carries |
| Fewer documents on each date | a day of history already carried only its documents and figures, and the page still weighed more than a host takes |

- Decided by: trame
- Serves: [Commands every project runs, written once](product.md#WrittenOnce)
- Applied by: [Export](commands.md#Export), [The graph rendered for a page](commands.md#RenderedPayload)
- Adopts: [A page carries its day; its history is where the repository keeps it](../.trame/std/docs/repository.md#HistoryWhereTheRepositoryKeepsIt)

## Commands · Compositions

<a id="CommandsTakenWhole"></a>

### The commands, taken whole

`CommandsTakenWhole` · `src/compositions.ts:44` · published

The commands every project runs, and what they need on a machine, are chosen once, here, with their reasons: a project takes the composition whole in the environment where its commands run, and adopts this decision for the choice that takes it.

Context: Every project chooses the same commands and the same realizations for them: written in each, the list would be copied, and fall out of step with each release.

Consequences: A project takes the composition by a choice of its own and adopts this decision; trame init writes both. A command added to the library reaches every project with a release.

| Rejected | Why |
|---|---|
| The choices written by each project | the same list everywhere, copied, to keep in step with the library by hand |

- Decided by: trame
- Serves: [Commands every project runs, written once](product.md#WrittenOnce)
- Applied by: [The commands on a machine](compositions.md#CommandsOnAMachine)

## Commands · Scenarios

<a id="PlayedOnARealGraph"></a>

### A command is played on a real graph

`PlayedOnARealGraph` · `src/scenarios.ts:213` · status: **held** · published

What a command computes from a graph is played on one the engine compiles: a small project the library carries in its sources, compiled by the engine that plays the scenarios, only the platform kept in memory. The library adopts std's decision that the engine is a provider, reached through std's ports.

Context: A command reads what the engine gives (the graph as a build writes it, what a view receives): written by hand, a graph would check the command against what its author thought the engine gives.

Consequences: The small project travels with each version, named by the library's package; a project that imports the library plays the scenarios on it there.

| Rejected | Why |
|---|---|
| A graph written by the scenario | it proves nothing of what the engine gives, which is what the command reads on a machine |

- Decided by: trame
- Serves: [Commands every project runs, written once](product.md#WrittenOnce)
- Applied by: [Compiled by the engine that plays them](scenarios.md#CompiledByTheEngine), [Played on a small project](scenarios.md#PlayedOnASmallProject)
- Adopts: [The engine is a provider](../.trame/std/docs/engine.md#EngineAsAProvider)

<a id="WrittenAsAProjectDoes"></a>

### A command writes documents as a project does

`WrittenAsAProjectDoes` · `src/scenarios.ts:552` · status: **held** · published

The library's commands write the documents the views give with the renderers of libs/documents: one renderer, its syntax a choice per audience. Its scenarios choose the syntaxes a project chooses, and where its history is read.

Context: A command that wrote its documents itself would be a second renderer, whose words and layout could drift from the others'.

Consequences: What a build writes is what the engine's build wrote, character for character: the same views, the same renderer, the same places.

| Rejected | Why |
|---|---|
| A renderer of the commands' own | the walk and the words of the documents repeated |

- Decided by: trame
- Serves: [Commands every project runs, written once](product.md#WrittenOnce)
- Applied by: [Files in Markdown, the terminal in text](scenarios.md#DocumentsAsFiles), [Figures in Mermaid and in text](scenarios.md#FiguresOfTheDocuments), [In the language libs/documents decided](scenarios.md#DocumentsLanguage), [The page, as a project makes it](scenarios.md#PageAsAProjectMakesIt), [The page's files and its reading, as on a machine](scenarios.md#PageFilesAsOnAMachine), [Waiting as a person would](scenarios.md#WaitingOnTheMachine), [The small project, served](scenarios.md#ServedFromTheSmallProject), [The small project's history, on GitHub](scenarios.md#HistoryOfTheSmallProject), [Where the small project is, on GitHub](scenarios.md#TheSmallProjectPlaced)
- Adopts: [One renderer, its syntax a choice](../.trame/documents/docs/rendering.md#OneRendererManySyntaxes)

## Commands · SDLC

<a id="MergedByPeopleWhenTheyDecided"></a>

### What people decided is merged by a person

`MergedByPeopleWhenTheyDecided` · `src/sdlc.ts:117` · status: **held** · published

A pull request that changes a lock waits for a person; any other is merged by GitHub once it holds.

Context: Most pull requests change code, which its checks prove; a few change what people decided (a lock), which a check cannot approve for them.

Consequences: The project chooses std's way MergedUnlessDecided: GitHub merges a pull request once it holds, unless it changes a lock; the workflow keeps it from merging then, and pull-request says why.

| Rejected | Why |
|---|---|
| Merged by GitHub whatever it changes | what people decided would reach main without a person |
| Merged by a person, always | each pull request would wait for a person, even one that changes nothing people decided |

- Decided by: trame
- Serves: [Commands every project runs, written once](product.md#WrittenOnce)
- Applied by: [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging)

## Commands · What it takes

<a id="TakenFromTheLibraries"></a>

### Taken from the libraries

`TakenFromTheLibraries` · `src/taken.ts:68` · status: **unknown** · published

The commands every project runs and its page, as the libraries compose them, taken whole.

Context: Every project runs the commands of libs/commands and shows its graph in libs/documents' page: the libraries compose what these need, with their reasons.

Consequences: The project takes each composition whole in its environments; what a release of a library adds reaches it with the release.

- Decided by: trame
- Serves: [Commands every project runs, written once](product.md#WrittenOnce)
- Applied by: [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken), [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken), [The company's names on npm, chosen](taken.md#NamesChosen), [What libs/npm offers, taken: PublishedFromAMachine](taken.md#PublishedTaken)
- Adopts: [The documents' choices, taken whole](../.trame/documents/docs/compositions.md#DocumentsTakenWhole), [Published from a machine, taken whole](../.trame/npm/docs/publication.md#PublishedTakenWhole)
