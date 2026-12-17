# Switches

*Every branch of the product's code (each if, conditional expression, switch, logical operator outside a condition and catch), classed by what decides it, as of 17 December 2026. A word of a decision compared is a way of doing chosen inside a body: a strategy hidden there, refused until it is a strategy of a port that a binding chooses. The others are catalogued, the classes the product's scenarios must run both ways first.*

> **40 branches in 6 bodies; 0 strategies hidden**

| Class | What decides it | Branches |
|---|---|---|
| Word of a decision | A decided value compared with a word: a way of doing chosen inside the body, refused | 0 |
| Rule | A decided value against what the body receives or is answered: a rule of the product | 10 |
| Data | What the body receives, or what a port answers with it: the product's data | 18 |
| Decided | A decided value alone: a flag, a threshold | 1 |
| Answer | What a port answers alone, or a failure caught | 10 |
| Own workings | Nothing the graph passes: the body's constants and its own values | 1 |

<a id="rule"></a>

## Rule

A decided value against what the body receives or is answered: a rule of the product

| Node | Place | Test | Condition | Decided by | Run by the scenarios |
|---|---|---|---|---|---|
| [Every project of the repository, published on npm](publication.md#PublishAllOnNpm) | `src/code/publish-all-on-npm.ts:18` | an equality | `(await programs.run({ program: launcher, args, dir: p.dir, said: say.publishing(p.name) })) !== exit.success` | [Programs run](../.trame/std/docs/tooling.md#ProgramRuns), [How a version is carried](../.trame/std/docs/commands.md#PropagationSettings) | both ways |
| [Published on npm](publication.md#PublishOnNpm) | `src/code/publish-on-npm.ts:21` | a presence | `onNpm === undefined` | [The names on npm](registry.md#NpmNames), [The project at hand](../.trame/std/docs/engine.md#TheProject) | both ways |
| [Published on npm](publication.md#PublishOnNpm) | `src/code/publish-on-npm.ts:44` | a truth | `cli.trusted(onNpm)` | [npm's command line](registry.md#NpmCli), [The names on npm](registry.md#NpmNames), [The project at hand](../.trame/std/docs/engine.md#TheProject) | both ways |
| [Published on npm](publication.md#PublishOnNpm) | `src/code/publish-on-npm.ts:48` | a truth | `attached` | [npm's command line](registry.md#NpmCli), [The names on npm](registry.md#NpmNames), [The project at hand](../.trame/std/docs/engine.md#TheProject) | both ways |
| [Packages from npm](registry.md#NpmRegistry) | `src/code/npm-registry.ts:18` | a presence | `found === undefined` | [The names on npm](registry.md#NpmNames) | both ways |
| [Packages from npm](registry.md#NpmRegistry) | `src/code/npm-registry.ts:22` | an equality | `name === names.language` | [The names on npm](registry.md#NpmNames) | both ways |
| [Packages from npm](registry.md#NpmRegistry) | `src/code/npm-registry.ts:25` | an equality | `name === names.language && version.startsWith(before) && version.endsWith(after)` | [The names on npm](registry.md#NpmNames) | both ways |
| [Packages from npm](registry.md#NpmRegistry) | `src/code/npm-registry.ts:30` | a presence | `onIt === undefined` | [The names on npm](registry.md#NpmNames) | both ways |
| [Packages from npm](registry.md#NpmRegistry) | `src/code/npm-registry.ts:59` | a presence | `names.names[name] === undefined` | [The names on npm](registry.md#NpmNames) | both ways |
| [Packages from npm](registry.md#NpmRegistry) | `src/code/npm-registry.ts:63` | a presence | `found === undefined \|\| name === undefined` | [npm's command line](registry.md#NpmCli), [The names on npm](registry.md#NpmNames) | both ways |

<a id="business"></a>

## Data

What the body receives, or what a port answers with it: the product's data

| Node | Branches | Run both ways |
|---|---|---|
| [Every project of the repository, published on npm](publication.md#PublishAllOnNpm) | 2 | 2 |
| [Published on npm](publication.md#PublishOnNpm) | 3 | 3 |
| [npm on the machine](registry.md#NpmOnTheMachine) | 4 | 0 |
| [Packages from npm](registry.md#NpmRegistry) | 7 | 7 |
| [npm in memory](scenarios.md#NpmInMemory) | 2 | 0 |

<a id="decided"></a>

## Decided

A decided value alone: a flag, a threshold

| Node | Place | Test | Condition | Decided by | Run by the scenarios |
|---|---|---|---|---|---|
| [Packages from npm](registry.md#NpmRegistry) | `src/code/npm-registry.ts:62` | a presence | `Object.entries(names.names).find(([, onIt]) => onIt === found?.name)` | [The names on npm](registry.md#NpmNames) | both ways |

<a id="answer"></a>

## Answer

What a port answers alone, or a failure caught

| Node | Branches | Run both ways |
|---|---|---|
| [Published on npm](publication.md#PublishOnNpm) | 6 | 2 |
| [A library's releases](publication.md#ReleasesOfALibrary) | 1 | 0 |
| [npm on the machine](registry.md#NpmOnTheMachine) | 3 | 0 |

<a id="internal"></a>

## Own workings

Nothing the graph passes: the body's constants and its own values

| Node | Branches | Run both ways |
|---|---|---|
| [npm in memory](scenarios.md#NpmInMemory) | 1 | 0 |
