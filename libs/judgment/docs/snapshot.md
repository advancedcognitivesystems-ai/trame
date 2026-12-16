# Snapshot

*The exact state expected on 16 December 2026, without history: the values in force, without the amendments that produced them.*

## Judgment · Effects

### Effects

Vocabulary · `Effects`

- Owner: trame
- Words: { read: Reads a state (files, a database), write: Changes a state, execution: Runs loaded code, process: Starts or controls processes, terminal: Reads the arguments, writes on the outputs, time: Reads the time, or waits, network: Talks to another machine, display: Shows a page to a person, and hears what they do on it, keeps: Keeps what was computed, to give it back the same: what it writes, only it reads, random: Draws what nobody can foresee }
- Serves: What code may do, said once

### What the platform may do

Decision · `PlatformEffects`

- Decided by: trame
- Value: { modules: { node:path: , node:url: , node:util: , node:events: , node:buffer: , node:zlib: , node:fs: { existsSync: read, readFileSync: read, readdirSync: read, statSync: read, lstatSync: read, realpathSync: read, readlinkSync: read, accessSync: read, watch: read, time, writeFileSync: write, appendFileSync: write, mkdirSync: write, mkdtempSync: write, rmSync: write, unlinkSync: write, renameSync: write, symlinkSync: write, copyFileSync: read, write, cpSync: read, write }, node:fs/promises: read, write, asynchronous, node:os: { tmpdir: read, homedir: read, platform: , EOL:  }, node:crypto: { createHash: , randomUUID: random, randomBytes: random, scrypt: asynchronous, scryptSync: , timingSafeEqual: , createPublicKey: , verify:  }, node:async_hooks: { AsyncLocalStorage:  }, node:child_process: process, node:http: network, asynchronous, node:https: network, asynchronous, node:net: network, asynchronous, node:sqlite: read, write, node:module: { createRequire: execution, registerHooks: execution, findSourceMap: execution }, node:inspector/promises: execution, asynchronous, node:readline: terminal, asynchronous, node:timers: time, node:timers/promises: time, asynchronous }, hosts: { process: { argv: terminal, stdout: terminal, stderr: terminal, stdin: terminal, env: read, cwd: read, execPath: read, execArgv: read, pid: read, platform: , versions: , on: process, emit: process, exit: process, kill: process, exitCode: process, nextTick: asynchronous, hrtime: time, setSourceMapsEnabled: execution }, Buffer: , Response: , DecompressionStream: , CompressionStream: , CSS: { escape:  }, matchMedia: display, scrollTo: display, console: terminal, fetch: network, asynchronous, XMLHttpRequest: network, asynchronous, WebSocket: network, asynchronous, EventSource: network, asynchronous, setTimeout: time, clearTimeout: time, setInterval: time, clearInterval: time, setImmediate: time, queueMicrotask: asynchronous, performance: time, crypto: { randomUUID: random, getRandomValues: random, subtle: asynchronous }, localStorage: read, write, sessionStorage: read, write, indexedDB: read, write, asynchronous, document: display, window: display, getComputedStyle: display, scrollX: display, scrollY: display, innerWidth: display, innerHeight: display, devicePixelRatio: display, ResizeObserver: display, IntersectionObserver: display, location: read, history: display, navigator: { languages: read, language: read, wakeLock: display, asynchronous, userAgent: read }, requestAnimationFrame: time, display, cancelAnimationFrame: time, display, speechSynthesis: display, SpeechSynthesisUtterance: , AudioContext: display, Audio: display, URL: , URLSearchParams: , TextEncoder: , TextDecoder: , structuredClone: , AbortController: , Blob: , atob: , btoa:  }, ecmaScript: { Math: { random: random }, Date: { now: time } }, constructed: { Date: time }, globalObjects: globalThis, self }

### Commands

Function · `Commands` · **held**

- Owner: trame
- Parameters: { effects: effects.Effects }
- Serves: What code may do, said once
- Depends on: Effects

## Judgment · Hardening

### Raising

Algebraic structure · `Raising` · **held**

- Owner: trame
- Laws: { says: Each way raises a problem or leaves it, never lowers it, holds: (rule) }, { says: As the language says changes nothing, holds: (rule) }, { says: Every warning becomes an error; an error and a blocking problem stay as they are, holds: (rule) }, { says: Raising codes makes the warnings of those codes errors, and leaves the others, holds: (rule) }, { says: The harder of two severities is one of them, at least as serious as both, holds: (rule) }
- Serves: Each project judges as hard as it wants

### A project judges harder than the language, never softer

Architecture decision · `HarderNeverSofter` · **held**

- Decided by: trame
- Context: The language judges every project alike; a project that wants no missing owner, or no warning at all, has no way to say so, and a way to lower a problem would let it hide what the language guarantees.
- Consequences: A project chooses a realization of Hardening by a binding where its build evaluates: AsTheLanguageSays, EveryWarning, or one of its own built on Raising (the codes it lists in a decision of its own); the engine keeps the harder of the two severities, and a way that would lower one is an error of the project (hardening-lowers).
- Rejected: A decision the engine reads, one way only, the codes listed; a project that wants every warning raised, or to raise by kind, would wait for the engine; A rule of std, Raised, a broken rule is one error for all, not each problem raised where it is, with its owner
- Serves: Each project judges as hard as it wants
- Applied by: Raising, Hardening, As the language says, Every warning an error

### Hardening

Port · `Hardening`

- Owner: trame
- Declared effects: 

### As the language says

Function · `AsTheLanguageSays` · **held**

- Owner: trame
- Parameters: { raising: hardening.Raising }
- Serves: Each project judges as hard as it wants
- Implements: Hardening
- Depends on: Raising

### Every warning an error

Function · `EveryWarning` · **held**

- Owner: trame
- Parameters: { raising: hardening.Raising }
- Serves: Each project judges as hard as it wants
- Implements: Hardening
- Depends on: Raising

## Judgment · Obligations

### The decisions a shipment applies hold

Requirement · `Applied` · **held**

- Owner: trame
- Refines: Rules applied, not written again

### The artefacts a shipment ships are checked

Requirement · `Checked` · **held**

- Owner: trame
- Parameters: { counts: std/algebra.Counts }
- Constants: { every: { value: all, meaning: The word of CheckWays that takes every check of the artefacts, those made by hand too } }
- Refines: Rules applied, not written again

### Who calls a shipment's programs is identified

Requirement · `Identified` · **held**

- Owner: trame
- Refines: Rules applied, not written again

### Whether a project publishes a part

Requirement · `PartPublished` · **held**

- Owner: trame
- Refines: Rules applied, not written again

### The artefacts a shipment ships were shipped first by those that precede it

Requirement · `Preceded` · **held**

- Owner: trame
- Refines: Rules applied, not written again

### What people decided is published

Requirement · `Published` · **held**

- Owner: trame
- Parameters: { publishes: (rule) }
- Refines: Rules applied, not written again
- Depends on: Whether a project publishes a part

### The data a shipment carries is reviewed

Requirement · `Reviewed` · **held**

- Owner: trame
- Parameters: { counts: std/algebra.Counts }
- Refines: Rules applied, not written again

### The project's rules hold

Requirement · `Ruled` · **held**

- Owner: trame
- Refines: Rules applied, not written again

### The packages a shipment uses are safe

Requirement · `Safe` · **held**

- Owner: trame
- Refines: Rules applied, not written again

### The product a shipment serves holds

Requirement · `Served` · **held**

- Owner: trame
- Refines: Rules applied, not written again

### The code a shipment ships is verified

Requirement · `Verified` · **held**

- Owner: trame
- Parameters: { counts: std/algebra.Counts }
- Refines: Rules applied, not written again

### Ways of checking

Vocabulary · `CheckWays`

- Owner: trame
- Words: { programs: The checks a program of the SDLC runs: what a machine proves alone, all: Every check of the artefacts, those made by hand and signed by a role too }
- Serves: Rules applied, not written again

### An entry point says who may call it

Architecture decision · `SaysItsAudience` · **held**

- Decided by: trame
- Context: Who may call an entry point decides whose records it may touch. Left unsaid, an entry point is open to whoever reaches it, and nothing tells a reader or a review that it is.
- Consequences: Every entry point names its audience (an error otherwise); an audience nobody calls is for no trigger a person calls; an entry point that reaches records owned by a person or a tenant has an audience that carries one, or that reaches every owner's. A shipment whose policy applies Identified proves that each audience carrying an identity is identified where it runs (C7).
- Rejected: Anyone by default, whatever is forgotten would be open, the classic hole; A role, as the SDLC's, a role names the people who sign evidence; an audience is a kind of caller, its members known only at run time; A word of a vocabulary, a word cannot say what its callers carry, nor be read against what an entry point reaches
- Applied by: Who calls a shipment's programs is identified

### Criteria of the decisions applied

Acceptance criteria · `AppliedCriteria` · **held**

- Owner: trame
- Accepts: The decisions a shipment applies hold

### Criteria of the artefacts checked

Acceptance criteria · `CheckedCriteria` · **held**

- Owner: trame
- Accepts: The artefacts a shipment ships are checked

### Criteria of who calls

Acceptance criteria · `IdentifiedCriteria` · **held**

- Owner: trame
- Accepts: Who calls a shipment's programs is identified

### Criteria of the parts a project publishes

Acceptance criteria · `PartPublishedCriteria` · **held**

- Owner: trame
- Accepts: Whether a project publishes a part

### Criteria of the stages

Acceptance criteria · `PrecededCriteria` · **held**

- Owner: trame
- Accepts: The artefacts a shipment ships were shipped first by those that precede it

### Criteria of what is published

Acceptance criteria · `PublishedCriteria` · **held**

- Owner: trame
- Accepts: What people decided is published

### Criteria of the data reviewed

Acceptance criteria · `ReviewedCriteria` · **held**

- Owner: trame
- Accepts: The data a shipment carries is reviewed

### Criteria of the rules held

Acceptance criteria · `RuledCriteria` · **held**

- Owner: trame
- Accepts: The project's rules hold

### Criteria of the packages safe

Acceptance criteria · `SafeCriteria` · **held**

- Owner: trame
- Accepts: The packages a shipment uses are safe

### Criteria of the product served

Acceptance criteria · `ServedCriteria` · **held**

- Owner: trame
- Accepts: The product a shipment serves holds

### Criteria of the code verified

Acceptance criteria · `VerifiedCriteria` · **held**

- Owner: trame
- Accepts: The code a shipment ships is verified

## Judgment · Packages

### commands

Package · `commandsLibrary`

- Owner: trame
- Name: commands
- Version: 0.10.0
- How it joins the graph: library
- Its path: ../commands/releases/0.10.0
- Serves: Versions that hold

### The library of continuous integration

Package · `ContinuousIntegration`

- Owner: trame
- Name: ci
- Version: 0.16.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../../ci/releases/0.16.0
- Serves: Versions that hold

### documents

Package · `documentsLibrary`

- Owner: trame
- Name: documents
- Version: 0.9.0
- How it joins the graph: library
- Its path: ../documents/releases/0.9.0
- Serves: Versions that hold

### Trame

Package · `Language`

- Owner: trame
- Name: trame
- Version: 171
- How it joins the graph: language
- Its path: ../../generations/g171
- Serves: Versions that hold

### The people of the repository

Package · `People`

- Owner: trame
- Name: team
- Version: 0.3.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../team/releases/0.3.0
- Serves: Versions that hold

### std

Package · `StandardLibrary`

- Owner: trame
- Name: std
- Version: 0.52.0
- How it joins the graph: library
- Its path: ../../std/releases/0.52.0
- Serves: Versions that hold

## Judgment · Product

### What code may do, said once

Goal · `EffectsSaidOnce`

- Owner: trame

### Evidence holds what it says

Goal · `EvidenceHolds`

- Owner: trame

### Each project judges as hard as it wants

Goal · `JudgedAsAProjectWants`

- Owner: trame

### Rules applied, not written again

Goal · `SharedRules`

- Owner: trame

### Versions that hold

Goal · `VersionsThatHold`

- Owner: trame

## Judgment · Releases

### Version 0.1.0

Release · `R0_1_0`

- Released by: trame
- Version: 0.1.0
- Released on: 2026-12-01
- What changes: Everything that judges, out of std (P4): the families of obligations, the rules, the ways of judging harder (Hardening, Raising), the effects (Effects, PlatformEffects, Commands) and the seal of evidence (Signatures, Attribution)
- Fingerprint: 0b873adac2fa8bc0
- Language: shared
- Serves: What code may do, said once, Evidence holds what it says, Each project judges as hard as it wants, Rules applied, not written again, Versions that hold

### Version 0.2.0

Release · `R0_2_0`

- Released by: trame
- Version: 0.2.0
- Released on: 2026-12-06
- What changes: The platform: scrypt, timingSafeEqual, public keys and signatures of node:crypto, and node:async_hooks's AsyncLocalStorage, which access needs (C7)
- Fingerprint: c938ecab4d82b779
- Language: shared
- Serves: What code may do, said once, Evidence holds what it says, Each project judges as hard as it wants, Rules applied, not written again, Versions that hold

### Version 0.3.0

Release · `R0_3_0`

- Released by: trame
- Version: 0.3.0
- Released on: 2026-12-07
- What changes: Identified counts an audience identified when the component of its entry points asks an admission before the body (C7)
- Fingerprint: 87c56a9afca5f984
- Language: shared
- Serves: What code may do, said once, Evidence holds what it says, Each project judges as hard as it wants, Rules applied, not written again, Versions that hold

### Version 0.4.0

Release · `R0_4_0`

- Released by: trame
- Version: 0.4.0
- Released on: 2026-12-08
- What changes: The platform's table describes Node.js's inspector (node:inspector/promises), its source maps (node:module's findSourceMap, process.setSourceMapsEnabled): what measures the code scenarios run
- Fingerprint: 85a909ba6095bc91
- Language: shared
- Serves: What code may do, said once, Evidence holds what it says, Each project judges as hard as it wants, Rules applied, not written again, Versions that hold

### Version 0.5.0

Release · `R0_5_0`

- Released by: trame
- Version: 0.5.0
- Released on: 2026-12-10
- What changes: The seal of evidence leaves for libs/signatures (C4): a project chooses how its evidence is sealed
- Fingerprint: 8188754c060b7ca3
- Language: shared
- Serves: What code may do, said once, Evidence holds what it says, Each project judges as hard as it wants, Rules applied, not written again, Versions that hold

### Version 0.6.0

Release · `R0_6_0`

- Released by: trame
- Version: 0.6.0
- Released on: 2026-12-11
- What changes: A project chooses the parts it publishes: Published takes them by kind, PartPublished says whether a part is one
- Fingerprint: 311a800b523f10f5
- Language: shared
- Serves: What code may do, said once, Evidence holds what it says, Each project judges as hard as it wants, Rules applied, not written again, Versions that hold

### Version 0.6.1

Release · `R0_6_1`

- Released by: trame
- Version: 0.6.1
- Released on: 2026-12-11
- What changes: What is stated and recorded, published: StatementsAndRecords, the parts Trame, std and the libraries publish; the judgment publishes its own
- Fingerprint: 80d0109515fa5ca5
- Language: shared
- Serves: What code may do, said once, Evidence holds what it says, Each project judges as hard as it wants, Rules applied, not written again, Versions that hold

### Version 0.6.2

Release · `R0_6_2`

- Released by: trame
- Version: 0.6.2
- Released on: 2026-12-12
- What changes: The sketch a family of obligations reads is indexed once: its nodes by reference, its edges by where they leave and arrive
- Fingerprint: 2561cbe4cd6dbc29
- Language: shared
- Serves: What code may do, said once, Evidence holds what it says, Each project judges as hard as it wants, Rules applied, not written again, Versions that hold

### Version 0.7.0

Release · `R0_7_0`

- Released by: trame
- Version: 0.7.0
- Released on: 2026-12-16
- What changes: The decision that an entry point says who may call it, stated beside the family Identified that proves it
- Fingerprint: 39d17777ff30a89d
- Language: shared
- Serves: What code may do, said once, Evidence holds what it says, Each project judges as hard as it wants, Rules applied, not written again, Versions that hold

### Version 0.8.0

Release · `R0_8_0`

- Released by: trame
- Version: 0.8.0
- Released on: 2026-12-16
- What changes: Its version leaves how it is made out: where its packages come from, its releases, its shipment, the commands it takes
- Fingerprint: 30251039d57d2b9a
- Language: shared
- Serves: What code may do, said once, Evidence holds what it says, Each project judges as hard as it wants, Rules applied, not written again, Versions that hold

## Judgment · Rules

### As many links as asked

Requirement · `Linked` · **held**

- Owner: trame
- Parameters: { counts: std/algebra.Counts }
- Refines: Rules applied, not written again

### A node never reaches what it must not

Requirement · `NeverReaches` · **held**

- Owner: trame
- Parameters: { counts: std/algebra.Counts }
- Refines: Rules applied, not written again

### A node reaches what it must

Requirement · `Reaches` · **held**

- Owner: trame
- Refines: Rules applied, not written again

### Effects a node may not have

Requirement · `WithoutEffects` · **held**

- Owner: trame
- Parameters: { counts: std/algebra.Counts }
- Refines: Rules applied, not written again

### Words of a vocabulary

Requirement · `WordsOf` · **held**

- Owner: trame
- Parameters: { counts: std/algebra.Counts }
- Refines: Rules applied, not written again

### Directions

Vocabulary · `Directions`

- Owner: trame
- Words: { out: From the node, along the edge: what it serves, what it depends on, in: Toward the node, against the edge: what serves it, what depends on it }
- Serves: Rules applied, not written again

### Criteria of as many links as asked

Acceptance criteria · `LinkedCriteria` · **held**

- Owner: trame
- Accepts: As many links as asked

### Criteria of a node that never reaches what it must not

Acceptance criteria · `NeverReachesCriteria` · **held**

- Owner: trame
- Accepts: A node never reaches what it must not

### Criteria of a node that reaches what it must

Acceptance criteria · `ReachesCriteria` · **held**

- Owner: trame
- Accepts: A node reaches what it must

### Criteria of effects a node may not have

Acceptance criteria · `WithoutEffectsCriteria` · **held**

- Owner: trame
- Accepts: Effects a node may not have

### Criteria of words of a vocabulary

Acceptance criteria · `WordsOfCriteria` · **held**

- Owner: trame
- Accepts: Words of a vocabulary

## Judgment · Scenarios

### What the library's scenarios are given

Decision · `ScenarioData`

- Decided by: trame
- Value: { command: SELECT 1 }

### The language the library speaks

Decision · `WordsLanguage`

- Decided by: trame
- Value: { tag: en-GB }
- Rejected: std's language of its scenarios, a choice of std's, which may change for std's reasons

### How the library's scenarios run

Architecture decision · `HowTheScenariosRun` · **held**

- Decided by: trame
- Context: The library offers ways of judging to every project: its own scenarios prove that they keep their ports' promises, before any project relies on them.
- Consequences: A project that judges harder chooses EveryWarning or one of its own (C4); the library leaves its warnings as points to watch.
- Rejected: Strict judgment for the library itself, a library's warnings are often what its projects decide (a port nobody realizes here)
- Serves: Each project judges as hard as it wants, What code may do, said once
- Applied by: Judged as the language says, Judged strictly

### What the library's scenarios check

Message catalog · `ScenarioChecks`

- Owner: trame
- Written in: The language the library speaks

### Judged as the language says

Technical choice · `LanguageJudgment` · **held**

- Decided by: trame
- Context: The library raises nothing the language does not: its warnings are points to watch, as in any project that says nothing.
- Chooses: As the language says
- In: Test
- Serves: Each project judges as hard as it wants

### Judged strictly

Technical choice · `StrictJudgment` · **held**

- Decided by: trame
- Context: A project that leaves nothing to watch chooses it; the library plays it here, through its port, as such a project would.
- Chooses: Every warning an error
- In: Strict
- Serves: Each project judges as hard as it wants

### Strict

Environment · `Strict`

- Owner: trame

### Test

Environment · `Test`

- Owner: trame
- The build evaluates here: true

### Commands are made for each effect

Scenario · `CommandsMade` · **held**

- Owner: trame
- Parameters: { commands: effects.Commands, effects: effects.Effects, data: scenarios.ScenarioData, checks: scenarios.ScenarioChecks }
- Verifies: Commands
- In: Test
- Depends on: Commands, Effects, What the library's scenarios are given, What the library's scenarios check

### Judged as the language says

Scenario · `JudgedAsTheLanguage` · **held**

- Owner: trame
- Parameters: { judge: hardening.Hardening, checks: scenarios.ScenarioChecks }
- Verifies: As the language says
- In: Test
- Depends on: Hardening, What the library's scenarios check

### Judged strictly

Scenario · `JudgedStrictly` · **held**

- Owner: trame
- Parameters: { judge: hardening.Hardening, checks: scenarios.ScenarioChecks }
- Verifies: Every warning an error
- In: Strict
- Depends on: Hardening, What the library's scenarios check

## Judgment · SDLC

### How a version is published on npm

Decision · `NpmSettings`

- Decided by: trame
- Value: { on: { branches: main }, job: judgment-npm, runsOn: ubuntu-24.04, node: 24, artefacts: { days: 1 }, runner: github-actions, packages: true }
- Rejected: Published from a person's machine at each version, a token would live on a machine, and nothing would say which workflow published; Published by hand, on demand, a version merged would wait for someone to remember it

### How a pull request is checked on GitHub

Decision · `PullRequestsOnGitHub`

- Decided by: trame
- Value: { on: { pullRequests: main }, job: judgment, runsOn: ubuntu-24.04, node: 22, artefacts: { days: 30 }, runner: github-actions, pullRequest: { review: false } }
- Rejected: Only when a pull request touches the project, GitHub keeps a pull request waiting for a check it requires and that never ran; Merged by GitHub whatever it changes, what people decided would reach main without a person

### What people decided is merged by a person

Architecture decision · `MergedByPeopleWhenTheyDecided` · **held**

- Decided by: trame
- Context: Most pull requests change code, which its checks prove; a few change what people decided (a lock), which a check cannot approve for them.
- Consequences: The project chooses std's way MergedUnlessDecided: GitHub merges a pull request once it holds, unless it changes a lock; the workflow keeps it from merging then, and pull-request says why.
- Rejected: Merged by GitHub whatever it changes, what people decided would reach main without a person; Merged by a person, always, each pull request would wait for a person, even one that changes nothing people decided
- Serves: Versions that hold
- Applied by: Merged once it holds, unless people decided

### Merged once it holds, unless people decided

Technical choice · `OurWayOfMerging` · **held**

- Decided by: trame
- In: Local

### The npm workflow

Artefact · `NpmWorkflow` · **unknown**

- Owner: trame
- Path: ../../.github/workflows/judgment-npm.yml
- Media type: application/yaml
- Runs elsewhere: On npm
- Its writer's settings: How a version is published on npm

### The pull requests' workflow

Artefact · `PullRequestWorkflow` · **held**

- Owner: trame
- Path: ../../.github/workflows/judgment-pull-request.yml
- Media type: application/yaml
- Runs elsewhere: The next version
- Its writer's settings: How a pull request is checked on GitHub

### The judgment

Artefact · `TheLibrary` · **held**

- Owner: trame
- Path: src
- A version of the project: true
- Leaves out the modules: packages, releases, sdlc, taken

### The next version

Shipment · `NextVersion` · **held**

- Owner: trame
- Target: version
- Ships: The judgment
- Follows the policy: How a version is made

### On npm

Shipment · `OnNpm` · **held**

- Owner: trame
- Target: npm
- Ships: The judgment
- Programs assembled for: Local

### The files that run it elsewhere

Shipment · `RunnersWritten` · **unknown**

- Owner: trame
- Target: repository
- Ships: The pull requests' workflow, The npm workflow

### Its code verified

Obligation · `CodeVerified`

- Owner: trame
- A gap weighs: error
- Applies the family: The code a shipment ships is verified
- Serves: Versions that hold

### Its decisions applied

Obligation · `DecisionsApplied`

- Owner: trame
- Applies the family: The decisions a shipment applies hold
- Serves: Versions that hold

### Its packages safe

Obligation · `PackagesSafe`

- Owner: trame
- Applies the family: The packages a shipment uses are safe
- Serves: Versions that hold

### Its requirements held

Obligation · `RequirementsServed`

- Owner: trame
- Applies the family: The product a shipment serves holds
- Serves: Versions that hold

### What it states, published

Obligation · `StatementsPublished`

- Owner: trame
- A gap weighs: error
- Applies the family: What people decided is published
- Serves: Versions that hold

### How a version is made

Policy · `VersionMode`

- Owner: trame
- Its obligations: Its code verified, Its requirements held, Its decisions applied, Its packages safe, What it states, published

## Judgment · What it takes

### Taken from the libraries

Architecture decision · `TakenFromTheLibraries` · **unknown**

- Decided by: trame
- Context: Every project runs the commands of libs/commands and shows its graph in libs/documents' page: the libraries compose what these need, with their reasons.
- Consequences: The project takes each composition whole in its environments; what a release of a library adds reaches it with the release.
- Serves: Versions that hold
- Applied by: What the libraries offer, taken: CommandsOnAMachine, What the libraries offer, taken: ThePageInABrowser, The company's names on npm, chosen, What libs/npm offers, taken: PublishedFromAMachine

### Our names on npm, here

Function · `NamesOnNpmHere` · **unknown**

- Owner: trame
- Parameters: { names: team/npm.OurNamesOnNpm }
- Serves: Versions that hold

### npm

Package · `npmLibrary`

- Owner: trame
- Name: npm
- Version: 0.1.0
- How it joins the graph: library
- Its path: ../npm/releases/0.1.0
- Serves: Versions that hold

### What the libraries offer, taken: CommandsOnAMachine

Technical choice · `CommandsTaken` · **held**

- Decided by: trame
- Context: Every project runs the same commands on its own graph: the engine's own reached its modules, out of reach of any project's choice.
- In: Local

### The company's names on npm, chosen

Technical choice · `NamesChosen` · **unknown**

- Decided by: trame
- Chooses: Our names on npm, here
- In: Local

### What the libraries offer, taken: ThePageInABrowser

Technical choice · `PageTaken` · **held**

- Decided by: trame
- Context: A project assembles the library's page for its own environment of a browser: what the program asks of the browser is what every browser has.
- In: Browser

### What libs/npm offers, taken: PublishedFromAMachine

Technical choice · `PublishedTaken` · **held**

- Decided by: trame
- Context: Each project publishes its own versions: the command reads the project at hand, and asks npm through the source of its origin, npm itself on a machine.
- In: Local

### Browser

Environment · `Browser`

- Owner: trame

### Local

Environment · `Local`

- Owner: trame
