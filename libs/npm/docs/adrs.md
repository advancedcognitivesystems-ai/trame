# Architecture decisions

*The choices that shape the product without being values, in force on 17 December 2026: why each was taken, what was rejected, and the nodes that apply it.*

> **8 architecture decisions, 4 held by the nodes that apply them**

| Decision | Status | Applied by |
|---|---|---|
| [Published from a machine, taken whole, under Trame's names](publication.md#PublishedUnderTrameNames) | unknown | [Published on npm, from a machine](publication.md#PublishedFromAMachine) |
| [npm, a source among the others](registry.md#NpmAnOrigin) | **held** | [npm's command line](registry.md#NpmCli), [The names on npm](registry.md#NpmNames), [Packages from npm](registry.md#NpmRegistry) |
| [In the project's modules](registry.md#InTheProjectsModules) | unknown | [npm on the machine](registry.md#NpmOnTheMachine), [Where npm's versions go, now](registry.md#NpmPlacement), [Installed in the project's modules](registry.md#NpmPlaceRepealed) |
| [The repository's programs, in memory](scenarios.md#RepositoryRunInMemory) | **held** | [The repository's projects, run in memory](scenarios.md#RepositoryInMemory) |
| [How the scenarios run](scenarios.md#HowTheScenariosRun) | **unknown** | [The command, on a real graph](scenarios.md#CompiledByTheEngine), [npm, in memory](scenarios.md#NpmOfTheScenarios), [npm's source, the one origin of the scenarios](scenarios.md#NpmSourceOfTheScenarios), [Played on the small project](scenarios.md#PlayedOnTheReleasedProject) |
| [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided) | **held** | [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging) |
| [Taken from the libraries](taken.md#TakenFromTheLibraries) | **unknown** | [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken), [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken), [What libs/npm offers, taken: PublishedFromAMachine](taken.md#PublishedTaken) |
| [The library judges its own build](taken.md#JudgedWhereItIsMade) | **held** | [Judged as the language says](taken.md#LanguageJudgment) |

## npm · Publication

<a id="PublishedUnderTrameNames"></a>

### Published from a machine, taken whole, under Trame's names

`PublishedUnderTrameNames` · `src/publication.ts:206` · published

A project takes the command with npm's source, npm's command line, Trame's names on npm and a library's releases, as the library composes them (since 0.2.0).

Context: Every project of Trame that publishes on npm chooses the same command, the same realizations and the same names: written in each, the list would be copied, and the names kept where no engine installed from npm reads them.

Consequences: A project takes PublishedFromAMachine by a choice of its own and adopts this decision: it publishes its releases under the names of libs/npm's catalog, TrameOnNpm.

| Rejected | Why |
|---|---|
| The choices written by each project | the same list everywhere, copied, to keep in step with the library by hand |
| Names of its own, answered by a function of its own | they came from the company's catalog of its people, never published: an engine installed from npm could not read them |

- Decided by: trame
- Serves: [Reached from npm](product.md#ReachedFromNpm)
- Applied by: [Published on npm, from a machine](publication.md#PublishedFromAMachine)

## npm · The registry

<a id="NpmAnOrigin"></a>

### npm, a source among the others

`NpmAnOrigin` · `src/registry.ts:278` · status: **held** · published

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

<a id="InTheProjectsModules"></a>

### In the project's modules

`InTheProjectsModules` · `src/registry.ts:294` · published

The versions npm installs in a project are its exact dev dependencies, in its node_modules (libs/npm 0.2.0).

Context: A project outside the repository runs the engine its graph pins, and npx runs the one its manifest names: placed apart from the project's modules, the engine would be installed twice, and npm could not check a library's peers against the language the project pins.

Consequences: npm's source installs each version in the project's node_modules as an exact dev dependency (NpmOnTheMachine, as NpmPlacement says); npm keeps it there as the manifest says, and the engine's launcher is the project's command (npx trame). NpmPlace is repealed.

| Rejected | Why |
|---|---|
| Under the project's directory of links, one directory per version | the engine installed twice, and no check of a library's peers |
| Installed without saving it | npm takes away, at the next installation, what the manifest does not name |

- Decided by: trame
- Serves: [Reached from npm](product.md#ReachedFromNpm)
- Applied by: [Where npm's versions go, now](registry.md#NpmPlacement), [npm on the machine](registry.md#NpmOnTheMachine), [Installed in the project's modules](registry.md#NpmPlaceRepealed)

## npm · Scenarios

<a id="RepositoryRunInMemory"></a>

### The repository's programs, in memory

`RepositoryRunInMemory` · `src/scenarios.ts:240` · status: **held** · published

The repository's publication runs each project's command as a program the scenario keeps (since 0.3.0).

Context: trame npm-publish-all runs npm-publish in each project of the repository: run for real, each would publish on npm, with a person's identity.

Consequences: The scenarios run the programs in memory (std's ProgramRunsInMemory), in a repository of their own whose projects they decide (RepositoryOfTheScenarios): what ran, in which order and with which words, is read back.

| Rejected | Why |
|---|---|
| The repository's own projects | each would publish for real, and the scenario would depend on what npm holds |

- Decided by: trame
- Serves: [Reached from npm](product.md#ReachedFromNpm)
- Applied by: [The repository's projects, run in memory](scenarios.md#RepositoryInMemory)

<a id="HowTheScenariosRun"></a>

### How the scenarios run

`HowTheScenariosRun` · `src/scenarios.ts:253` · status: **unknown** · published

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

`TakenFromTheLibraries` · `src/taken.ts:61` · status: **unknown** · published

The commands every project runs and its page, as the libraries compose them, taken whole.

Context: Every project runs the commands of libs/commands and shows its graph in libs/documents' page: the libraries compose what these need, with their reasons.

Consequences: The project takes each composition whole in its environments; what a release of a library adds reaches it with the release.

- Decided by: trame
- Serves: [Reached from npm](product.md#ReachedFromNpm)
- Applied by: [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken), [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken), [What libs/npm offers, taken: PublishedFromAMachine](taken.md#PublishedTaken)
- Adopts: [The commands, taken whole](../.trame/commands/docs/compositions.md#CommandsTakenWhole), [The documents' choices, taken whole](../.trame/documents/docs/compositions.md#DocumentsTakenWhole)

<a id="JudgedWhereItIsMade"></a>

### The library judges its own build

`JudgedWhereItIsMade` · `src/taken.ts:83` · status: **held** · published

How the library judges itself is part of how it makes its versions, which a version leaves out.

Context: A library's warnings are often what its projects decide; how it judges its own build concerns that build, never a project that imports a version of it.

Consequences: The library chooses judgment's way AsTheLanguageSays where its build evaluates, beside what else makes its versions.

| Rejected | Why |
|---|---|
| Strict judgment for the library itself | a library's warnings are often what its projects decide |

- Decided by: trame
- Serves: [Reached from npm](product.md#ReachedFromNpm)
- Applied by: [Judged as the language says](taken.md#LanguageJudgment)
