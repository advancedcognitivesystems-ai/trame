# Architecture decisions

*The choices that shape the product without being values, in force on 16 December 2026: why each was taken, what was rejected, and the nodes that apply it.*

> **6 architecture decisions, 3 held by the nodes that apply them**

| Decision | Status | Applied by |
|---|---|---|
| [Published from a machine, taken whole](publication.md#PublishedTakenWhole) | unknown | [Published on npm, from a machine](publication.md#PublishedFromAMachine) |
| [npm, a source among the others](registry.md#NpmAnOrigin) | **held** | [npm's command line](registry.md#NpmCli), [The names on npm](registry.md#NpmNames), [Packages from npm](registry.md#NpmRegistry) |
| [How the scenarios run](scenarios.md#HowTheScenariosRun) | **unknown** | [The command, on a real graph](scenarios.md#CompiledByTheEngine), [npm, in memory](scenarios.md#NpmOfTheScenarios), [npm's source, the one origin of the scenarios](scenarios.md#NpmSourceOfTheScenarios), [Played on the small project](scenarios.md#PlayedOnTheReleasedProject) |
| [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided) | **held** | [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging) |
| [Taken from the libraries](taken.md#TakenFromTheLibraries) | **unknown** | [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken), [The company's names on npm, chosen](taken.md#NamesChosen), [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken), [What libs/npm offers, taken: PublishedFromAMachine](taken.md#PublishedTaken) |
| [The library judges its own build](taken.md#JudgedWhereItIsMade) | **held** | [Judged as the language says](taken.md#LanguageJudgment) |

## npm · Publication

<a id="PublishedTakenWhole"></a>

### Published from a machine, taken whole

`PublishedTakenWhole` · `src/publication.ts:100` · published

A project takes the command with npm's source and npm's command line, as the library composes them.

Context: Every project that publishes on npm chooses the same command and the same realizations for it: written in each, the list would be copied.

Consequences: A project takes PublishedFromAMachine by a choice of its own and adopts this decision; a project's names on npm stay its own.

| Rejected | Why |
|---|---|
| The choices written by each project | the same list everywhere, copied, to keep in step with the library by hand |

- Decided by: trame
- Serves: [Reached from npm](product.md#ReachedFromNpm)
- Applied by: [Published on npm, from a machine](publication.md#PublishedFromAMachine)

## npm · The registry

<a id="NpmAnOrigin"></a>

### npm, a source among the others

`NpmAnOrigin` · `src/registry.ts:140` · status: **held** · published

A package of Trame reached from npm is one more origin of std's PackageSources: its source answers OriginSources as the path and the registry of the machine do, and asks npm through a port of its own.

Context: A project outside Trame's repository has none of its paths, and no registry of the machine holds what it never published: it installs Trame from npm's registry, where each version must be published once.

Consequences: The source of the origin npm is an add-on of std's OriginSources (NpmRegistry), chosen beside the others; it asks npm's command line through NpmCli, npm itself on a machine. A project names its packages on npm (NpmNames): what it does not name never leaves it.

| Rejected | Why |
|---|---|
| npm's command line in the source | the source would touch the machine, and no scenario could play it |
| Every package of the project on npm | a company's people and what it keeps for itself would leave with its libraries |

- Decided by: trame
- Serves: [Reached from npm](product.md#ReachedFromNpm)
- Applied by: [Packages from npm](registry.md#NpmRegistry), [npm's command line](registry.md#NpmCli), [The names on npm](registry.md#NpmNames)

## npm · Scenarios

<a id="HowTheScenariosRun"></a>

### How the scenarios run

`HowTheScenariosRun` · `src/scenarios.ts:153` · status: **unknown** · published

npm in memory, its source as the library offers it, the command on a small project the engine compiles.

Context: npm answers only on the network, with an identity, and what it holds changes; a command proved on a graph written by hand proves only what its author thought.

Consequences: The source and the command are played over npm kept in memory; the command reads a small project of the library's own, compiled by the engine. npm itself is proved where a project publishes.

| Rejected | Why |
|---|---|
| npm's registry in the scenarios | a build would need the network and an identity, and would publish |

- Decided by: trame
- Serves: [Reached from npm](product.md#ReachedFromNpm)
- Applied by: [npm, in memory](scenarios.md#NpmOfTheScenarios), [npm's source, the one origin of the scenarios](scenarios.md#NpmSourceOfTheScenarios), [The command, on a real graph](scenarios.md#CompiledByTheEngine), [Played on the small project](scenarios.md#PlayedOnTheReleasedProject)

## npm · SDLC

<a id="MergedByPeopleWhenTheyDecided"></a>

### What people decided is merged by a person

`MergedByPeopleWhenTheyDecided` · `src/sdlc.ts:89` · status: **held** · published

A pull request that changes a lock waits for a person; any other is merged by GitHub once it holds.

Context: Most pull requests change code, which its checks prove; a few change what people decided (a lock), which a check cannot approve for them.

Consequences: The project chooses std's way MergedUnlessDecided: GitHub merges a pull request once it holds, unless it changes a lock; the workflow keeps it from merging then, and pull-request says why.

| Rejected | Why |
|---|---|
| Merged by GitHub whatever it changes | what people decided would reach main without a person |
| Merged by a person, always | each pull request would wait for a person, even one that changes nothing people decided |

- Decided by: trame
- Serves: [Reached from npm](product.md#ReachedFromNpm)
- Applied by: [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging)

## npm · What it takes

<a id="TakenFromTheLibraries"></a>

### Taken from the libraries

`TakenFromTheLibraries` · `src/taken.ts:76` · status: **unknown** · published

The commands every project runs and its page, as the libraries compose them, taken whole.

Context: Every project runs the commands of libs/commands and shows its graph in libs/documents' page: the libraries compose what these need, with their reasons.

Consequences: The project takes each composition whole in its environments; what a release of a library adds reaches it with the release.

- Decided by: trame
- Serves: [Reached from npm](product.md#ReachedFromNpm)
- Applied by: [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken), [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken), [The company's names on npm, chosen](taken.md#NamesChosen), [What libs/npm offers, taken: PublishedFromAMachine](taken.md#PublishedTaken)
- Adopts: [The commands, taken whole](../.trame/commands/docs/compositions.md#CommandsTakenWhole), [The documents' choices, taken whole](../.trame/documents/docs/compositions.md#DocumentsTakenWhole)

<a id="JudgedWhereItIsMade"></a>

### The library judges its own build

`JudgedWhereItIsMade` · `src/taken.ts:98` · status: **held** · published

How the library judges itself is part of how it makes its versions, which a version leaves out.

Context: A library's warnings are often what its projects decide; how it judges its own build concerns that build, never a project that imports a version of it.

Consequences: The library chooses judgment's way AsTheLanguageSays where its build evaluates, beside what else makes its versions.

| Rejected | Why |
|---|---|
| Strict judgment for the library itself | a library's warnings are often what its projects decide |

- Decided by: trame
- Serves: [Reached from npm](product.md#ReachedFromNpm)
- Applied by: [Judged as the language says](taken.md#LanguageJudgment)
