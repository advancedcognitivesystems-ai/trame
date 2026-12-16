# Snapshot

*The exact state expected on 16 December 2026, without history: the values in force, without the amendments that produced them.*

## Team · On npm

### Our names on npm

Decision · `OurNamesOnNpm`

- Decided by: ghalaax
- Value: { names: { trame: @acs/trame, std: @acs/trame-std, ci: @acs/trame-ci, judgment: @acs/trame-judgment, documents: @acs/trame-documents, commands: @acs/trame-commands, data: @acs/trame-data, access: @acs/trame-access, signatures: @acs/trame-signatures, machine: @acs/trame-machine, geometry: @acs/trame-geometry, npm: @acs/trame-npm }, generations: { before: 0., after: .0 }, repository: https://github.com/advancedcognitivesystems-ai/trame }
- Rejected: Each package under a scope of its own, @trame and its kin may be taken; the company's scope says who publishes; The generation as the major (171.0.0), it would say each generation is stable, which no generation promises yet; The people of the repository on npm too, who works on the company's projects is the company's to keep

## Team · Packages

### The library of continuous integration

Package · `ContinuousIntegration`

- Owner: trame
- Name: ci
- Version: 0.16.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../../ci/releases/0.16.0
- Serves: Who acts is declared once

### The judgment

Package · `Judgment`

- Owner: trame
- Name: judgment
- Version: 0.8.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../judgment/releases/0.8.0
- Serves: Who acts is declared once

### Trame

Package · `Language`

- Owner: trame
- Name: trame
- Version: 171
- How it joins the graph: language
- Where it comes from: path
- Its path: ../../generations/g171
- Serves: Who acts is declared once

## Team · People

### Claude

Actor · `Claude`

- Owner: ghalaax
- Handle: claude
- What it is: agent
- Serves: Who acts is declared once

### ghalaax

Actor · `Ghalaax`

- Owner: ghalaax
- Handle: ghalaax
- What it is: person
- Identities: github, ghalaax
- Serves: Who acts is declared once

### The runner of GitHub Actions

Actor · `GitHubRunner`

- Owner: ghalaax
- Handle: github-actions
- What it is: machine
- Identities: github, github-actions[bot]
- Serves: Who acts is declared once

### Trame's team

Actor · `Trame`

- Owner: ghalaax
- Handle: trame
- What it is: team
- Members: ghalaax, Claude
- Serves: Who acts is declared once

## Team · Product

### Who acts is declared once

Goal · `DeclaredOnce`

- Owner: trame

## Team · Releases

### Version 0.1.0

Release · `R0_1_0`

- Released by: trame
- Version: 0.1.0
- Released on: 2026-11-20
- What changes: Who works on Trame's repository, declared once (C4): ghalaax, a person; Claude, an agent; the runner of GitHub Actions, a machine; trame, the team of ghalaax and Claude
- Fingerprint: c5d2496591cc61d5
- Language: shared
- Serves: Who acts is declared once

### Version 0.2.0

Release · `R0_2_0`

- Released by: trame
- Version: 0.2.0
- Released on: 2026-12-16
- What changes: Its version leaves how it is made out: where its packages come from, its releases, its shipment, the commands it takes
- Fingerprint: d7a932f939a416a2
- Language: shared
- Serves: Who acts is declared once

### Version 0.3.0

Release · `R0_3_0`

- Released by: trame
- Version: 0.3.0
- Released on: 2026-12-16
- What changes: How the company calls its packages on npm: a catalog the projects read
- Fingerprint: ecffbf6f84ccd58f
- Language: shared
- Serves: Who acts is declared once

## Team · SDLC

### How a pull request is checked on GitHub

Decision · `PullRequestsOnGitHub`

- Decided by: trame
- Value: { on: { pullRequests: main }, job: team, runsOn: ubuntu-24.04, node: 22, artefacts: { days: 30 }, runner: github-actions, pullRequest: { review: false } }
- Rejected: Only when a pull request touches the project, GitHub keeps a pull request waiting for a check it requires and that never ran; Merged by GitHub whatever it changes, what people decided would reach main without a person

### What people decided is merged by a person

Architecture decision · `MergedByPeopleWhenTheyDecided` · **held**

- Decided by: trame
- Context: Most pull requests change code, which its checks prove; a few change what people decided (a lock), which a check cannot approve for them.
- Consequences: The project chooses std's way MergedUnlessDecided: GitHub merges a pull request once it holds, unless it changes a lock; the workflow keeps it from merging then, and pull-request says why.
- Rejected: Merged by GitHub whatever it changes, what people decided would reach main without a person; Merged by a person, always, each pull request would wait for a person, even one that changes nothing people decided
- Serves: Who acts is declared once
- Applied by: Merged once it holds, unless people decided

### Merged once it holds, unless people decided

Technical choice · `OurWayOfMerging` · **held**

- Decided by: trame
- In: Local

### The pull requests' workflow

Artefact · `PullRequestWorkflow` · **held**

- Owner: trame
- Path: ../../.github/workflows/team-pull-request.yml
- Media type: application/yaml
- Runs elsewhere: The next version
- Its writer's settings: How a pull request is checked on GitHub

### The people of the repository

Artefact · `TheLibrary` · **held**

- Owner: trame
- Path: src
- A version of the project: true
- Leaves out the modules: packages, releases, sdlc, taken

### The next version

Shipment · `NextVersion` · **held**

- Owner: trame
- Target: version
- Ships: The people of the repository
- Follows the policy: How a version is made

### The files that run it elsewhere

Shipment · `RunnersWritten` · **held**

- Owner: trame
- Target: repository
- Ships: The pull requests' workflow

### What it states, published

Obligation · `StatementsPublished`

- Owner: trame
- A gap weighs: error
- Serves: Who acts is declared once

### How a version is made

Policy · `VersionMode`

- Owner: trame
- Its obligations: What it states, published

## Team · What it takes

### Taken from the libraries

Architecture decision · `TakenFromTheLibraries` · **held**

- Decided by: trame
- Context: Every project runs the commands of libs/commands and shows its graph in libs/documents' page: the libraries compose what these need, with their reasons.
- Consequences: The project takes each composition whole in its environments; what a release of a library adds reaches it with the release.
- Serves: Who acts is declared once
- Applied by: What the libraries offer, taken: CommandsOnAMachine, What the libraries offer, taken: ThePageInABrowser

### commands

Package · `commandsLibrary`

- Owner: trame
- Name: commands
- Version: 0.10.0
- How it joins the graph: library
- Its path: ../commands/releases/0.10.0
- Serves: Who acts is declared once

### documents

Package · `documentsLibrary`

- Owner: trame
- Name: documents
- Version: 0.9.0
- How it joins the graph: library
- Its path: ../documents/releases/0.9.0
- Serves: Who acts is declared once

### std

Package · `stdLibrary`

- Owner: trame
- Name: std
- Version: 0.52.0
- How it joins the graph: library
- Its path: ../../std/releases/0.52.0
- Serves: Who acts is declared once

### What the libraries offer, taken: CommandsOnAMachine

Technical choice · `CommandsTaken` · **held**

- Decided by: trame
- Context: Every project runs the same commands on its own graph: the engine's own reached its modules, out of reach of any project's choice.
- In: Local

### What the libraries offer, taken: ThePageInABrowser

Technical choice · `PageTaken` · **held**

- Decided by: trame
- Context: A project assembles the library's page for its own environment of a browser: what the program asks of the browser is what every browser has.
- In: Browser

### Browser

Environment · `Browser`

- Owner: trame

### Local

Environment · `Local`

- Owner: trame
