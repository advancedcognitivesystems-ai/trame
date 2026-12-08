# Standard library

The nodes every product described with Trame needs and none should write again: the algebraic structures bodies share
instead of writing `0`, `1` or `""`, the values published texts fix (HTTP, URIs, ECMAScript, POSIX, Node.js, ISO 8601,
units of measure, algorithms), and the design patterns technical choices follow.

It is a Trame project of its own (ADR "A library is a Trame project, imported by path", in Trame's principles): its
graph is `src/`, its bodies `src/code/`, it pins a generation in `trame.json` and writes its own documents in `docs/`.

## Importing it

A project names it in its `trame.json`, by a name and a path, and if it wants a frozen version, by that version:

```json
{ "libraries": { "std": "../std" } }
{ "libraries": { "std": { "path": "../std", "version": "0.1.0" } } }
```

It imports its nodes by the library's name (`import { Counts } from "#std/algebra"`); `trame manifest` writes where the
name leads in its `package.json`. In the project's graph, the library's modules take its name (`std/algebra`,
`std/algebra.Counts`); the project's documents link to the library's (the frozen ones for a version), its index counts
the library's issues apart, its lock freezes only its own declarations.

## Versions

`../trame.sh release 0.1.0 "what changes"`, run here, freezes a version under `releases/0.1.0/`: the graph, the code
and the documents as they are; since 0.12.0 it names the language by its names (`#trame/kinds/…`), so a copy needs no
import written again. The version is
recorded in `src/releases.ts`. A version is refused while something is left to decide or in error.

Its own `package.json` installs Playwright for `tooling` (`npm install` here) and says `"type": "module"`: without it,
the files of a release are read as CommonJS, and the projects that import it find nodes without a name.

## Building it

```
cd std && ../trame.sh build
```

`trame advance`, run from Trame's root, builds it with the example and Trame's graph, and each generation keeps a copy
of it beside the engine's graph: the engine's bodies import its structures.

| Module | Holds |
|---|---|
| `product` | What the library is for: shared operations, published values cited, known designs |
| `algebra` | `Counts`, `Sequences`, `Texts`, `ValueTypes`: the structures, with their laws |
| `ecmascript` | What ECMA-262 fixes: first index, `typeof`, reserved words, Unicode escapes |
| `text` | Lines of a text file, characters that do not show, places in a file, unified differences |
| `web` | HTTP, media types, URIs, server-sent events, UI and pointer events, CSSOM View, media queries, Screen Wake Lock, Web Speech (its errors), Web Audio (its latency) |
| `html` | HTML, WAI-ARIA, SVG and CSS: the elements, attributes, roles and marks a page and its style sheets write, the class selector and the descendant combinator |
| `algorithms` | Mulberry32, multiplicative hashing, depth-first search, SHA-256; seeded draws (a number, an integer between bounds, an element by its weight, the same from the same seed) |
| `measures` | Units of measure (Time from the millisecond to the hour, Ratio), ISO 8601 dates, semantic versioning, language tags (BCP 47, and the underscore form of Java and Android) |
| `system` | Exit status, POSIX signals and the current directory, Node.js process, events, command line, modules and encodings, npm |
| `patterns` | Strategy, Adapter, Bridge, Abstract Factory, Repository |
| `platform` | The loading of a page, and the device's services as ports (preferences, languages, a voice that says whether the device can speak, picks a voice of the language asked and keeps what it last failed with, the screen awake, the frames of the screen), with their browser realizations and, for scenarios, realizations kept in memory (what a voice said, whether the screen is awake, time turned by hand) |
| `obligations` | Gone since 0.37.0: the families of obligations left for the judgment library at 0.35.0 (`#judgment/obligations`, P4) with the rules, the ways of judging, the effects and the seal of evidence; a module that led the generations frozen with std 0.34.0 to them stayed until every project ran a generation frozen with 0.35.0 |
| `access` | Who may call an entry point (C6): the audiences that carry no identity, `Anyone` (whoever reaches it: a network, a machine, a device), `TheSystem` (nobody calls: a schedule, a message), `TheOperators` (those who run the machines and the deployments, who reach every owner's records); the ADR "An entry point says who may call it". Since 0.42.0 who calls while a body runs (C7): the port `TheCaller` (`current`, `within`), its scope (the caller, whether their audience reaches every owner's records), realized on a machine by `CallerOfTheRequest` (Node.js's AsyncLocalStorage) and in memory (`CallerInMemory`); what keeps records reads it, and keeps each caller to their own (ADR "Each caller is kept to their own records") |
| `running` | What a command that keeps running asks of the machine (0.32.0, trame dev's): the clock, timers, a server of HTTP, lines printed as it goes; Node.js's realizations and, for scenarios, a clock stopped, a server asked in memory, the lines kept |
| `typescript` | What is written in TypeScript (0.34.0, Trame's before): `TypeScriptSyntax` and the syntax elements of a program (a comment, a text, a property access, a call, an import, an assignment…), read back by the engine; Trame's assembly writes its programs with them, libs/documents' page its scripts |
| `tooling` | The ports of a project's SDLC: `ProgramCommands` (a program whose first argument names the command; `NodeProgramCommands` writes out the lines it answers), `Files` (machine and memory), `HeadlessBrowser` (Chromium driven by Playwright 1.56.0, WebGL drawn by SwiftShader; a browser in memory that shows what a scenario writes), `PackageSources` (where a package a project uses comes from: a local path, a registry; its realizations are the tools'); Playwright's node says what it asks once installed (its Chromium), which the plan of a run elsewhere carries |
| `repository` | A repository on GitHub, as a project's graph decides it (std 0.20.0): its settings (`RepositorySettings`: the branch, the checks a pull request passes, up to date or not, the approvals, the merge method, the automatic merge, merged branches deleted, the pages), the port `RepositoryApi` that applies them and reads them back, realized by GitHub's command line (`GitHubCliRepository`, gh api with the token of whoever runs it) and in memory (`RepositoryInMemory`, with `RepositoryKept` for a scenario); `RepositoryCompared` says the parts (`RepositoryParts`) a repository read back does not hold; GitHub's REST API cited (`GitHubRepositoryApi`); the ADR "A repository is set by its project's graph". Since 0.38.0 a deployment environment too (`EnvironmentSettings`: its reviewers, the one branch it deploys from; `EnvironmentCompared`, `IdentityPlaces`). Since 0.40.0 `GitHubPagesSite`, what GitHub Pages serves a directory by. Since 0.39.0 the runs of a workflow (D2): `EvidenceArtefacts` (how a workflow names the artefact that keeps a shipment's evidence, which ci's writer reads), the port `Runs` (what a run kept, each file with whether GitHub attests it for the repository), realized by `GitHubCliRuns` (gh run download, gh attestation verify) and in memory (`RunsInMemory`, `RunsKept`); the ADR "What a run kept comes back by a pull request". Since 0.44.0 the way a pull request merges is a strategy (the primary rule): the port `Merging` (whether a person merges it, given the locks it changes; which of the lines a workflow offers keep GitHub from merging it), realized by `MergedByAPerson`, `MergedWhenItHolds` and `MergedUnlessDecided`, which a project chooses by a binding (ADR "How a pull request merges is a strategy"); `pull-request` asks it, as ci's writer does since ci 0.13.0 |
| `engine` | The engine as a provider (E3, 0.28.0): the port `TheProject` (the project a command runs for, compiled at the day its line says: what a view receives, the graph as a build writes it, where its files are), realized by `ProjectInTheEngine` (the project the engine prepared for the command, read through the API the language defines, g124) and, in a scenario, by `ProjectCompiledHere` (the project the scenario names through `ProjectOfTheScenario`, compiled by the engine that plays it); the port `LanguageReading` and its adapter `ReadByTheEngine` (a language read by the engine that compiles, g128); the port `ProjectEvidence` (0.39.0: what the engine records of the project, so far what a run elsewhere kept, brought back), realized by `EvidenceInTheEngine` (g149) and in memory (`EvidenceInMemory`, `EvidenceKept`); the ADR "The engine is a provider" |
| `commands` | The commands the library offers, which a project chooses by a binding of its own (`LibraryCommands`, E3): `pull-request`, `merge` (0.23.0), `propagate`, and since 0.39.0 `bring-back <run>` (D2: the evidence a run of the project's workflows kept on GitHub, each stage's artefact left while one of its files is not attested for the repository (0.41.0; each distinct content checked once), the others handed to the engine, which adds what the project does not hold; a pull request brings it into main); since 0.40.0 `make-site --by <name> [--for <name>]` (the repository's site: each project's graph exported into it, then each app delivered again and given to the site by its own project's shipment for the same person, its file served where the settings say; a shipment that publishes the site runs it, given who ships since g150). Their settings are ports a project answers with its own decisions (`PullRequestSettings`, `PropagationSettings`, `BringingBackSettings`, `SiteSettings`) |
| `languages` | The languages the engine reads for every project (0.29.0): `HtmlMarkup`, `CssStyleSheets` and `TypeScript` (0.34.0, with `WorldGlobals`, the globals that reach outside, and `TypeScriptLibraries`) (their grammars, queries and examples), read through std's port `LanguageReading` (module `engine`), which `ReadByTheEngine` realizes with the engine's reader (g128); the standard `TreeSitterQueries` their queries are written in. A syntax element of any library may name them: what it writes is read back. Since 0.35.0 each says how its driver answers the checks every body owes (`answers`, P4); since 0.36.0 `YamlDocuments` and `BashScriptsRead`, with their standards `Yaml` and `BashScripts` (ci's until then), in which ci's writers' files are read back |
| `scenarios` | Where the library plays what it offers to the scenarios of its projects: an environment `Test` (where it also evaluates its examples), its realizations kept in memory chosen there (`InMemory`, following Strategy), and its scenarios: the seeded draws keep their promise, the device in memory (preferences, voice, screen awake, frames turned by hand), the tooling in memory (files, a scripted browser), the repository in memory (left by hand, then set); it judges itself as the language says (`LanguageJudgment`, choosing the judgment library's `AsTheLanguageSays`). Its realizations on a device or a machine are chosen, and verified, by the projects that run them: offered here and chosen nowhere, they have no status, nor has the decision only they apply ("A component in a browser starts with its page"), judged where it is chosen. Nothing in std's graph is left unknown (0.11.0); `Verified` obliges only what a machine runs, a check made by hand being `Checked`'s business (0.11.1) |
| `releases` | The versions frozen under `releases/`: 0.1.0, 0.2.0, 0.3.0, 0.4.0, 0.5.0, 0.6.0, 0.7.0, 0.8.0, 0.9.0, 0.10.0, 0.11.0, 0.11.1, 0.12.0 (the language named by its names, rules as bodies, quantities, effects and commands, `PackageSources`) |
