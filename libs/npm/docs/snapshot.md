# Snapshot

*The exact state expected on 19 December 2026, without history: the values in force, without the amendments that produced them.*

## npm · Packages

### The library of continuous integration

Package · `ContinuousIntegration`

- Owner: trame
- Name: ci
- Version: 0.16.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../../ci/releases/0.16.0
- Serves: Reached from npm

### The judgment

Package · `Judgment`

- Owner: trame
- Name: judgment
- Version: 0.8.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../judgment/releases/0.8.0
- Serves: Reached from npm

### Trame

Package · `Language`

- Owner: trame
- Name: trame
- Version: 177
- How it joins the graph: language
- Its path: ../../generations/g177
- Serves: Reached from npm

### The people of the repository

Package · `People`

- Owner: trame
- Name: team
- Version: 0.4.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../team/releases/0.4.0
- Serves: Reached from npm

### std

Package · `StandardLibrary`

- Owner: trame
- Name: std
- Version: 0.53.0
- How it joins the graph: library
- Its path: ../../std/releases/0.53.0
- Serves: Reached from npm

## npm · Product

### Reached from npm

Goal · `ReachedFromNpm`

- Owner: trame

## npm · Publication

### The line of the library's commands

Standard · `PublicationLine`

- Maintained by: trame
- Source: libs/npm, its command line (the entry points of the module publication)
- Constants: { one: { value: npm-publish, meaning: Publishes on npm the newest version of the project at hand }, all: { value: npm-publish-all, meaning: Publishes on npm the newest version of every project of the repository npm names }, first: { value: first, meaning: The option that says a package's first version is published, and its workflow attached } }
- Serves: Reached from npm

### Published from a machine, taken whole, under Trame's names

Architecture decision · `PublishedUnderTrameNames`

- Decided by: trame
- Context: Every project of Trame that publishes on npm chooses the same command, the same realizations and the same names: written in each, the list would be copied, and the names kept where no engine installed from npm reads them.
- Consequences: A project takes PublishedFromAMachine by a choice of its own and adopts this decision: it publishes its releases under the names of libs/npm's catalog, TrameOnNpm.
- Rejected: The choices written by each project, the same list everywhere, copied, to keep in step with the library by hand; Names of its own, answered by a function of its own, they came from the company's catalog of its people, never published: an engine installed from npm could not read them
- Serves: Reached from npm
- Applied by: Published on npm, from a machine

### The library's commands

Component · `NpmPublication`

- Owner: trame
- Language: typescript
- Startup: { exposure: std/tooling.ProgramCommands }

### The versions a project froze

Port · `FrozenVersions`

- Owner: trame
- Declared effects: { frozen: read, asynchronous, published: read, write, asynchronous }

### A library's releases

Function · `ReleasesOfALibrary` · **unknown**

- Owner: trame
- Parameters: { project: std/engine.TheProject, placement: registry.NpmPlacement, posix: std/system.Posix, values: std/algebra.ValueTypes }
- Serves: Reached from npm
- Implements: The versions a project froze
- Depends on: Where npm's versions go, now

### Every project of the repository, published on npm

Entry point · `PublishAllOnNpm` · **held**

- Owner: trame
- Trigger: { type: command, name: npm-publish-all, help: Publishes on npm the newest version of every project of the repository npm names, unless npm holds it, options: { name: first, meaning: a person's, from a machine: each package's first version, and its workflow attached as its publisher of trust } }
- Parameters: { settings: std/commands.PropagationSettings, names: registry.NpmNames, programs: std/tooling.ProgramRuns, line: publication.PublicationLine, long: std/tooling.LongOptions, say: publication.PublicationWords, exit: std/system.ExitStatus, posix: std/system.Posix, texts: std/algebra.Texts }
- Serves: Reached from npm
- Part of: The library's commands
- Depends on: The names on npm, The line of the library's commands, What the publication says

### Published on npm

Entry point · `PublishOnNpm` · **held**

- Owner: trame
- Trigger: { type: command, name: npm-publish, help: Publishes on npm the newest version the project froze, unless npm holds it, options: { name: first, meaning: a person's, from a machine: the package's first version, which npm holds none of yet, and its workflow attached as its publisher of trust } }
- Parameters: { project: std/engine.TheProject, sources: std/tooling.OriginSources, origins: std/tooling.PackageOrigins, names: registry.NpmNames, frozen: publication.FrozenVersions, cli: registry.NpmCli, say: publication.PublicationWords, exit: std/system.ExitStatus, posix: std/system.Posix, versions: std/measures.SemanticVersioning, counts: std/algebra.Counts, sequences: std/algebra.Sequences, texts: std/algebra.Texts }
- Serves: Reached from npm
- Part of: The library's commands
- Depends on: The names on npm, The versions a project froze, npm's command line, What the publication says

### What the publication says

Message catalog · `PublicationWords`

- Owner: trame
- Written in: The language of the library's words

### Published on npm, from a machine

Technical choice · `PublishedFromAMachine`

- Decided by: trame
- Context: Each project publishes its own versions: the command reads the project at hand, and asks npm through the source of its origin, npm itself on a machine.
- Consequences: A project takes it where its commands run, beside libs/commands' CommandsOnAMachine (the engine's project, the commands in the engine's process): a library publishes its releases under Trame's names on npm.
- Rejected: The choices written by each project, the same list everywhere, copied, to keep in step with the library by hand
- Chooses: Published on npm, Packages from npm, npm on the machine, Trame's names, A library's releases
- Serves: Reached from npm

## npm · The registry

### npm's dev dependencies and Node's package fields

Standard · `NpmPackaging`

- Maintained by: trame
- Source: npm documentation: npm install (--save-dev, --save-exact); package.json (bin, devDependencies); Node.js documentation, Packages: "exports", "imports", subpath patterns
- Address: https://nodejs.org/api/packages.html#subpath-patterns
- Constants: { saveDev: { value: --save-dev, meaning: Written in the manifest's devDependencies: what the project builds with, not what its product runs with }, saveExact: { value: --save-exact, meaning: At the very version installed, not a range from it }, devDependencies: { value: devDependencies, meaning: In a project's manifest: what it builds with, by name, each at its version }, exports: { value: exports, meaning: What the package offers by name: each subpath, opened by ./, and the file it leads to }, bin: { value: bin, meaning: The programs the package gives a command to run: each name and its file } }
- Serves: Reached from npm

### npm's publishers of trust

Standard · `NpmTrust`

- Maintained by: trame
- Source: npm documentation: npm trust (github, list; --file, --repo, --allow-publish, --yes, --json)
- Address: https://docs.npmjs.com/cli/v11/commands/npm-trust
- Constants: { trust: { value: trust, meaning: Manages the publishers npm trusts for a package }, github: { value: github, meaning: A publisher of trust that is a workflow of GitHub Actions }, list: { value: list, meaning: The publishers npm trusts for a package }, file: { value: --file, meaning: The workflow's file, in the repository's .github/workflows }, repo: { value: --repo, meaning: The repository, owner/name }, allowPublish: { value: --allow-publish, meaning: The workflow may publish the package }, yes: { value: --yes, meaning: Answers yes to npm's questions } }
- Serves: Reached from npm

### npm's command line and manifest

Standard · `NpmWords`

- Maintained by: trame
- Source: npm documentation: npm view, npm install (--prefix, --no-save, --legacy-peer-deps, --ignore-scripts), npm publish (--access); package.json (name, version, files, repository, peerDependencies); node-semver ranges
- Address: https://docs.npmjs.com/cli/commands
- Constants: { program: { value: npm, meaning: npm's command line }, view: { value: view, meaning: What the registry says of a package }, versions: { value: versions, meaning: Its versions, the field npm view gives }, json: { value: --json, meaning: What npm view gives, written as JSON }, install: { value: install, meaning: Installs a package }, prefix: { value: --prefix, meaning: Where it installs: the packages go in node_modules under it }, noSave: { value: --no-save, meaning: Without writing a manifest }, peers: { value: --legacy-peer-deps, meaning: Without the packages it is read with (its peers), which the project installs }, scripts: { value: --ignore-scripts, meaning: Without running the scripts a package declares }, publish: { value: publish, meaning: Publishes the package of the directory it runs in }, access: { value: --access, meaning: Who may install what is published }, everyone: { value: public, meaning: Anyone: a package of a scope is private unless published so }, modules: { value: node_modules, meaning: Where npm installs packages, under a prefix }, at: { value: @, meaning: Between a package and its version }, manifest: { value: package.json, meaning: The manifest of a package, at its root }, name: { value: name, meaning: The manifest's name of the package }, version: { value: version, meaning: Its version }, files: { value: files, meaning: What the package holds besides its manifest }, repository: { value: repository, meaning: Where its code comes from: what provenance is checked against }, kind: { value: type, meaning: In the repository's field: what kind of repository it is }, git: { value: git, meaning: A repository of Git }, url: { value: url, meaning: In the repository's field: where it is }, peerDependencies: { value: peerDependencies, meaning: The packages it is read with, which the project that installs it installs }, least: { value: >=, meaning: Before a version: that one or any after it } }
- Serves: Reached from npm

### Where npm's versions go, now

Decision · `NpmPlacement`

- Decided by: trame
- Value: { staging: trame-npm-, library: { carries: src, offers: { *: src/*.ts } } }
- Rejected: Under the project's directory of links, one directory per version, the engine would be installed twice, once to run and once for npx, and npm could not check a library against the language the project pins; Its documents too, they name the people who decide what each node says, and the repository's site serves them

### Trame on npm

Decision · `TrameOnNpm`

- Decided by: ghalaax
- Value: { names: { trame: @acsai/trame, std: @acsai/trame-std, ci: @acsai/trame-ci, judgment: @acsai/trame-judgment, documents: @acsai/trame-documents, commands: @acsai/trame-commands, data: @acsai/trame-data, access: @acsai/trame-access, signatures: @acsai/trame-signatures, machine: @acsai/trame-machine, geometry: @acsai/trame-geometry, npm: @acsai/trame-npm }, language: trame, generations: { before: 0., after: .0 }, repository: https://github.com/advancedcognitivesystems-ai/trame }
- Rejected: Each package under a scope of its own, @trame and its kin may be taken; the company's scope says who publishes; The generation as the major (172.0.0), it would say each generation is stable, which no generation promises yet; The people of the repository on npm too, who works on the company's projects is the company's to keep; In the company's catalog of its people (libs/team), never published: an engine installed from npm could not name the packages it installs

### In the project's modules

Architecture decision · `InTheProjectsModules`

- Decided by: trame
- Context: A project outside the repository runs the engine its graph pins, and npx runs the one its manifest names: placed apart from the project's modules, the engine would be installed twice, and npm could not check a library's peers against the language the project pins.
- Consequences: npm's source installs each version in the project's node_modules as an exact dev dependency (NpmOnTheMachine, as NpmPlacement says); npm keeps it there as the manifest says, and the engine's launcher is the project's command (npx trame). NpmPlace is repealed.
- Rejected: Under the project's directory of links, one directory per version, the engine installed twice, and no check of a library's peers; Installed without saving it, npm takes away, at the next installation, what the manifest does not name
- Serves: Reached from npm
- Applied by: Where npm's versions go, now, npm on the machine

### npm, a source among the others

Architecture decision · `NpmAnOrigin` · **held**

- Decided by: trame
- Context: A project outside Trame's repository has none of its paths, and no registry of the machine holds what it never published: it installs Trame from npm's registry, where each version must be published once.
- Consequences: The source of the origin npm is an add-on of std's OriginSources (NpmRegistry), chosen beside the others; it asks npm's command line through NpmCli, npm itself on a machine. A project names its packages on npm (NpmNames): what it does not name never leaves it.
- Rejected: npm's command line in the source, the source would touch the machine, and no scenario could play it; Every package of the project on npm, a company's people and what it keeps for itself would leave with its libraries
- Serves: Reached from npm
- Applied by: Packages from npm, npm's command line, The names on npm

### npm's command line

Port · `NpmCli`

- Owner: trame
- Declared effects: { versions: process, install: process, read, write, installed: read, publish: process, read, write, trusted: process, trust: process }

### The names on npm

Port · `NpmNames`

- Owner: trame
- Declared effects: 

### Trame's names

Function · `NamesOfTrame` · **unknown**

- Owner: trame
- Parameters: { names: registry.TrameOnNpm }
- Serves: Reached from npm
- Implements: The names on npm
- Depends on: Trame on npm

### npm on the machine

Implementation · `NpmOnTheMachine`

- Owner: trame
- Parameters: { words: registry.NpmWords, packaging: registry.NpmPackaging, trusting: registry.NpmTrust, place: registry.NpmPlacement, node: std/system.NodeCli, encodings: std/system.NodeEncodings, json: std/text.JsonFormatting }
- Implements: npm's command line
- Depends on: npm's command line and manifest, npm's dev dependencies and Node's package fields, npm's publishers of trust, Where npm's versions go, now

### Packages from npm

Implementation · `NpmRegistry` · **held**

- Owner: trame
- Parameters: { cli: registry.NpmCli, names: registry.NpmNames, origins: std/tooling.PackageOrigins, words: registry.NpmWords, packaging: registry.NpmPackaging, manifest: std/system.NpmManifest, specifiers: std/system.NodeModuleSpecifiers, texts: std/algebra.Texts, counts: std/algebra.Counts }
- Depends on: npm's command line, The names on npm, npm's command line and manifest, npm's dev dependencies and Node's package fields

## npm · Releases

### Version 0.1.0

Release · `R0_1_0`

- Released by: trame
- Version: 0.1.0
- Released on: 2026-12-16
- What changes: npm's source of Trame's packages (an add-on of std's OriginSources) and the command npm-publish, which publishes the newest version a project froze with what it is read with
- Fingerprint: 51f6cb2c68adbe06
- Language: shared
- Serves: Reached from npm

### Version 0.1.1

Release · `R0_1_1`

- Released by: trame
- Version: 0.1.1
- Released on: 2026-12-16
- What changes: A package npm holds no version of is published only with --first: a person publishes the first, from a machine
- Fingerprint: 4013d03bdea0d30f
- Language: shared
- Serves: Reached from npm

### Version 0.2.0

Release · `R0_2_0`

- Released by: trame
- Version: 0.2.0
- Released on: 2026-12-16
- What changes: Trame's names on npm, published with the library; versions installed as exact dev dependencies; manifests Node resolves by name; which versions a project froze and what each publishes, a strategy
- Fingerprint: d8debc1d902a9ea1
- Language: shared
- Serves: Reached from npm

### Version 0.3.0

Release · `R0_3_0`

- Released by: trame
- Version: 0.3.0
- Released on: 2026-12-17
- What changes: trame npm-publish-all: every project of the repository published with one command at its root, the first time with --first, which attaches each package's workflow as its publisher of trust
- Fingerprint: 1069489c1f4e213d
- Language: shared
- Serves: Reached from npm

### Version 0.4.0

Release · `R0_4_0`

- Released by: trame
- Version: 0.4.0
- Released on: 2026-12-17
- What changes: Trame's packages under the scope acsai on npm: acs belongs to someone else
- Fingerprint: d18c16e23ed9a97d
- Language: shared
- Serves: Reached from npm

## npm · Scenarios

### The small project

Decision · `ReleasedProject`

- Decided by: trame
- Value: { root: #npm/samples/released, today: 2026-12-16 }

### The names of the scenarios

Decision · `ScenarioNames`

- Decided by: trame
- Value: { names: { trame: @acme/trame, std: @acme/trame-std, released: @acme/released, by-hand: @acme/by-hand }, language: trame, generations: { before: 0., after: .0 }, repository: https://github.com/acme/trame }

### What the scenarios use

Decision · `ScenarioPackages`

- Decided by: trame
- Value: { project: /projects/released, under: .trame, library: { name: released, held: 0.1.0, 0.2.0, version: 0.2.0, from: /projects/released/releases/0.2.0, offers: { *: src/*.ts }, carries: src }, reads: std, language: { name: trame, held: 0.171.0, 0.172.0, generations: 171, 172, version: 172, onNpm: 0.172.0, from: /projects/trame/generations/g172, offers: { kernel: trame/kernel.ts, kinds/*: kinds/*.ts }, commands: { trame: trame.mjs } }, unnamed: team, stranger: { at: /projects/released/node_modules/left-pad, name: left-pad, version: 1.3.0 }, peers: { trame: 171, std: 0.52.0, team: 0.2.0 }, runsWith: { std: 0.53.0 }, dependencies: { playwright: 1.63.0 }, generation: 0.171.0, trust: { repository: acme/trame, workflow: released-npm.yml, byHand: @acme/by-hand }, repository: { engine: { launcher: trame.sh, upgrade: upgrade, ship: ship, build: build, by: --by, today: TRAME_TODAY }, configuration: trame.json, references: trame.json, projects: { name: trame, dir: . }, { name: released, dir: libs/released }, { name: team, dir: libs/team }, { name: std, dir: std } } }

### How the scenarios run

Architecture decision · `HowTheScenariosRun` · **unknown**

- Decided by: trame
- Context: npm answers only on the network, with an identity, and what it holds changes; a command proved on a graph written by hand proves only what its author thought.
- Consequences: The source and the command are played over npm kept in memory; the command reads a small project of the library's own, compiled by the engine. npm itself is proved where a project publishes.
- Rejected: npm's registry in the scenarios, a build would need the network and an identity, and would publish
- Serves: Reached from npm
- Applied by: npm, in memory, npm's source, the one origin of the scenarios, The command, on a real graph, Played on the small project

### The repository's programs, in memory

Architecture decision · `RepositoryRunInMemory` · **held**

- Decided by: trame
- Context: trame npm-publish-all runs npm-publish in each project of the repository: run for real, each would publish on npm, with a person's identity.
- Consequences: The scenarios run the programs in memory (std's ProgramRunsInMemory), in a repository of their own whose projects they decide (RepositoryOfTheScenarios): what ran, in which order and with which words, is read back.
- Rejected: The repository's own projects, each would publish for real, and the scenario would depend on what npm holds
- Serves: Reached from npm
- Applied by: The repository's projects, run in memory

### npm's command line, as a scenario keeps it.

Port · `NpmKept`

- Owner: trame
- Declared effects: { holds: , lies: , installs: , published: , trusts: , refuses:  }

### Names, as the scenarios decide them

Function · `NamesOfTheScenarios` · **unknown**

- Owner: trame
- Parameters: { names: scenarios.ScenarioNames }
- Serves: Reached from npm
- Implements: The names on npm
- Depends on: The names of the scenarios

### npm in memory

Function · `NpmInMemory` · **unknown**

- Owner: trame
- Parameters: { words: registry.NpmWords, posix: std/system.Posix }
- Serves: Reached from npm
- Implements: npm's command line, npm's command line, as a scenario keeps it.
- Depends on: npm's command line and manifest

### The scenarios' repository

Function · `RepositoryOfTheScenarios` · **held**

- Owner: trame
- Parameters: { packages: scenarios.ScenarioPackages }
- Serves: Reached from npm
- Depends on: What the scenarios use

### The small project, chosen

Function · `TheReleasedProject` · **unknown**

- Owner: trame
- Parameters: { released: scenarios.ReleasedProject }
- Serves: Reached from npm
- Depends on: The small project

### What the scenarios check

Message catalog · `NpmChecks`

- Owner: trame
- Written in: The language of the library's words

### The command, on a real graph

Technical choice · `CompiledByTheEngine` · **held**

- Decided by: trame
- Context: The command reads the project the engine compiled: a graph a scenario wrote by hand would check it against what its author thought the engine gives.
- In: Test
- Serves: Reached from npm

### npm, in memory

Technical choice · `NpmOfTheScenarios` · **unknown**

- Decided by: trame
- Context: npm answers only on the network, with a person's or a workflow's identity, and what it holds changes with each publication.
- Chooses: npm in memory, Names, as the scenarios decide them, A library's releases
- In: Test
- Serves: Reached from npm

### npm's source, the one origin of the scenarios

Technical choice · `NpmSourceOfTheScenarios` · **held**

- Decided by: trame
- Context: The scenarios play the source the library offers; the path and the registry of the machine are Trame's.
- Chooses: Packages from npm
- In: Test
- Serves: Reached from npm

### Played on the small project

Technical choice · `PlayedOnTheReleasedProject` · **unknown**

- Decided by: trame
- Context: The library's own project is the one being compiled when its scenarios play: they compile another, small and of the library's own.
- Chooses: The small project, chosen
- In: Test
- Serves: Reached from npm

### The repository's projects, run in memory

Technical choice · `RepositoryInMemory` · **held**

- Decided by: trame
- Context: A program the command runs would publish for real; the repository is the scenarios' own.
- Chooses: The scenarios' repository
- In: Test
- Serves: Reached from npm

### Test

Environment · `Test`

- Owner: trame
- The build evaluates here: true

### A project published by hand

Scenario · `ByHandLeftUntrusted` · **held**

- Owner: trame
- Parameters: { publish: publication.PublishOnNpm, kept: scenarios.NpmKept, packages: scenarios.ScenarioPackages, words: registry.NpmWords, exit: std/system.ExitStatus, counts: std/algebra.Counts, say: scenarios.NpmChecks }
- Verifies: Published on npm
- In: Test
- Decides for itself: The small project
- Depends on: Published on npm, npm's command line, as a scenario keeps it., What the scenarios use, npm's command line and manifest, What the scenarios check

### The newest version, published once

Scenario · `NewestPublishedOnce` · **held**

- Owner: trame
- Parameters: { publish: publication.PublishOnNpm, kept: scenarios.NpmKept, names: scenarios.ScenarioNames, packages: scenarios.ScenarioPackages, words: registry.NpmWords, manifest: std/system.NpmManifest, exit: std/system.ExitStatus, counts: std/algebra.Counts, say: scenarios.NpmChecks }
- Verifies: Published on npm
- In: Test
- Depends on: Published on npm, npm's command line, as a scenario keeps it., The names of the scenarios, What the scenarios use, npm's command line and manifest, What the scenarios check

### The repository, published

Scenario · `RepositoryPublished` · **held**

- Owner: trame
- Parameters: { all: publication.PublishAllOnNpm, runs: std/tooling.ProgramRunsKept, names: scenarios.ScenarioNames, packages: scenarios.ScenarioPackages, line: publication.PublicationLine, words: publication.PublicationWords, exit: std/system.ExitStatus, sequences: std/algebra.Sequences, say: scenarios.NpmChecks }
- Verifies: Every project of the repository, published on npm, The scenarios' repository
- In: Test
- Depends on: Every project of the repository, published on npm, The names of the scenarios, What the scenarios use, The line of the library's commands, What the publication says, What the scenarios check

### npm's source answers for the names

Scenario · `SourceAnswersForTheNames` · **held**

- Owner: trame
- Parameters: { sources: std/tooling.OriginSources, origins: std/tooling.PackageOrigins, kept: scenarios.NpmKept, names: scenarios.ScenarioNames, packages: scenarios.ScenarioPackages, words: registry.NpmWords, packaging: registry.NpmPackaging, manifest: std/system.NpmManifest, specifiers: std/system.NodeModuleSpecifiers, posix: std/system.Posix, counts: std/algebra.Counts, say: scenarios.NpmChecks }
- Verifies: Packages from npm
- In: Test
- Depends on: npm's command line, as a scenario keeps it., The names of the scenarios, What the scenarios use, npm's command line and manifest, npm's dev dependencies and Node's package fields, What the scenarios check

### A workflow npm refuses to attach

Scenario · `TrustRefusedSaid` · **held**

- Owner: trame
- Parameters: { publish: publication.PublishOnNpm, kept: scenarios.NpmKept, exit: std/system.ExitStatus, counts: std/algebra.Counts, say: scenarios.NpmChecks }
- Verifies: Published on npm
- In: Test
- Depends on: Published on npm, npm's command line, as a scenario keeps it., What the scenarios check

### A project npm does not name

Scenario · `UnnamedProjectLeft` · **held**

- Owner: trame
- Parameters: { publish: publication.PublishOnNpm, kept: scenarios.NpmKept, exit: std/system.ExitStatus, counts: std/algebra.Counts, say: scenarios.NpmChecks }
- Verifies: Published on npm
- In: Test
- Decides for itself: The names of the scenarios
- Depends on: Published on npm, npm's command line, as a scenario keeps it., What the scenarios check

## npm · SDLC

### How a version is published on npm

Decision · `NpmSettings`

- Decided by: trame
- Value: { on: { branches: main }, job: npm-npm, runsOn: ubuntu-24.04, node: 24, artefacts: { days: 1 }, runner: github-actions, packages: true }
- Rejected: Published from a person's machine at each version, a token would live on a machine, and nothing would say which workflow published; Published by hand, on demand, a version merged would wait for someone to remember it

### How a pull request is checked on GitHub

Decision · `PullRequestsOnGitHub`

- Decided by: trame
- Value: { on: { pullRequests: main }, job: npm, runsOn: ubuntu-24.04, node: 22, artefacts: { days: 30 }, runner: github-actions, pullRequest: { review: false } }
- Rejected: Only when a pull request touches the project, GitHub keeps a pull request waiting for a check it requires and that never ran; Merged by GitHub whatever it changes, what people decided would reach main without a person

### What people decided is merged by a person

Architecture decision · `MergedByPeopleWhenTheyDecided` · **held**

- Decided by: trame
- Context: Most pull requests change code, which its checks prove; a few change what people decided (a lock), which a check cannot approve for them.
- Consequences: The project chooses std's way MergedUnlessDecided: GitHub merges a pull request once it holds, unless it changes a lock; the workflow keeps it from merging then, and pull-request says why.
- Rejected: Merged by GitHub whatever it changes, what people decided would reach main without a person; Merged by a person, always, each pull request would wait for a person, even one that changes nothing people decided
- Serves: Reached from npm
- Applied by: Merged once it holds, unless people decided

### Merged once it holds, unless people decided

Technical choice · `OurWayOfMerging` · **held**

- Decided by: trame
- In: Local

### The npm workflow

Artefact · `NpmWorkflow` · **held**

- Owner: trame
- Path: ../../.github/workflows/npm-npm.yml
- Media type: application/yaml
- Runs elsewhere: On npm
- Its writer's settings: How a version is published on npm

### The pull requests' workflow

Artefact · `PullRequestWorkflow` · **held**

- Owner: trame
- Path: ../../.github/workflows/npm-pull-request.yml
- Media type: application/yaml
- Runs elsewhere: The next version
- Its writer's settings: How a pull request is checked on GitHub

### The library of npm

Artefact · `TheLibrary` · **unknown**

- Owner: trame
- Path: src
- A version of the project: true
- Leaves out the modules: packages, releases, sdlc, taken

### The next version

Shipment · `NextVersion` · **unknown**

- Owner: trame
- Target: version
- Ships: The library of npm
- Follows the policy: How a version is made

### On npm

Shipment · `OnNpm` · **unknown**

- Owner: trame
- Target: npm
- Ships: The library of npm
- Deployed by: Published on npm
- Programs assembled for: Local

### The files that run it elsewhere

Shipment · `RunnersWritten` · **held**

- Owner: trame
- Target: repository
- Ships: The pull requests' workflow, The npm workflow

### Its packages safe

Obligation · `PackagesSafe`

- Owner: trame
- Serves: Reached from npm

### What it states, published

Obligation · `StatementsPublished`

- Owner: trame
- A gap weighs: error
- Serves: Reached from npm

### How a version is made

Policy · `VersionMode`

- Owner: trame
- Its obligations: Its packages safe, What it states, published

## npm · What it takes

### The library judges its own build

Architecture decision · `JudgedWhereItIsMade` · **held**

- Decided by: trame
- Context: A library's warnings are often what its projects decide; how it judges its own build concerns that build, never a project that imports a version of it.
- Consequences: The library chooses judgment's way AsTheLanguageSays where its build evaluates, beside what else makes its versions.
- Rejected: Strict judgment for the library itself, a library's warnings are often what its projects decide
- Serves: Reached from npm
- Applied by: Judged as the language says

### Taken from the libraries

Architecture decision · `TakenFromTheLibraries` · **unknown**

- Decided by: trame
- Context: Every project runs the commands of libs/commands and shows its graph in libs/documents' page: the libraries compose what these need, with their reasons.
- Consequences: The project takes each composition whole in its environments; what a release of a library adds reaches it with the release.
- Serves: Reached from npm
- Applied by: What the libraries offer, taken: CommandsOnAMachine, What the libraries offer, taken: ThePageInABrowser, What libs/npm offers, taken: PublishedFromAMachine

### commands

Package · `commandsLibrary`

- Owner: trame
- Name: commands
- Version: 0.10.0
- How it joins the graph: library
- Its path: ../commands/releases/0.10.0
- Serves: Reached from npm

### documents

Package · `documentsLibrary`

- Owner: trame
- Name: documents
- Version: 0.9.0
- How it joins the graph: library
- Its path: ../documents/releases/0.9.0
- Serves: Reached from npm

### What the libraries offer, taken: CommandsOnAMachine

Technical choice · `CommandsTaken` · **held**

- Decided by: trame
- Context: Every project runs the same commands on its own graph: the engine's own reached its modules, out of reach of any project's choice.
- In: Local

### Judged as the language says

Technical choice · `LanguageJudgment` · **held**

- Decided by: trame
- Context: The library raises nothing the language does not: its warnings are points to watch, as in any project that says nothing.
- In: Test
- Serves: Reached from npm

### What the libraries offer, taken: ThePageInABrowser

Technical choice · `PageTaken` · **held**

- Decided by: trame
- Context: A project assembles the library's page for its own environment of a browser: what the program asks of the browser is what every browser has.
- In: Browser

### What libs/npm offers, taken: PublishedFromAMachine

Technical choice · `PublishedTaken` · **unknown**

- Decided by: trame
- Context: Each project publishes its own versions: the command reads the project at hand, and asks npm through the source of its origin, npm itself on a machine.
- Chooses: Published on npm, Packages from npm, npm on the machine, Trame's names, A library's releases
- Takes: Published on npm, from a machine
- In: Local

### Browser

Environment · `Browser`

- Owner: trame

### Local

Environment · `Local`

- Owner: trame

## npm · Words

### The language of the library's words

Decision · `WordsLanguage`

- Decided by: trame
- Value: { tag: en-GB }
