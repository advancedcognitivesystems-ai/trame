# Pipelines

*What trame ship runs for each shipment on 5 December 2026, in order, as the engine computes it: its artefacts produced, the checks a program makes, the obligations to prove, the programs that deploy it, the dossier.*

<a id="NextVersion"></a>

## The next version

> **The next version does not ship yet: 33 of 34 obligations hold.**

For the target version.

Run elsewhere by [The pull requests' workflow](sdlc.md#PullRequestWorkflow), written from this pipeline by trame ship.

```mermaid
flowchart TB
  n0["The standard library<br/><small>Artefact</small>"]:::unknown
  n1["A library offers commands, a project chooses them<br/><small>Architecture decision</small>"]:::held
  n2["The engine is a provider<br/><small>Architecture decision</small>"]:::held
  n3["The device's services, as ports<br/><small>Architecture decision</small>"]:::held
  n4["A repository is set by its project's graph<br/><small>Architecture decision</small>"]:::held
  n5["What a run kept comes back by a pull request<br/><small>Architecture decision</small>"]:::held
  n6["A command that keeps running asks the machine through ports<br/><small>Architecture decision</small>"]:::held
  n7["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
  n8["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  n9["The SDLC's tooling is realized once<br/><small>Architecture decision</small>"]:::held
  n10["Seeded draws keep their promise<br/><small>Scenario</small>"]:::held
  n11["A run brought back only when GitHub attests it<br/><small>Scenario</small>"]:::held
  n12["A site made from its projects<br/><small>Scenario</small>"]:::held
  n13["A pull request merged once it holds<br/><small>Scenario</small>"]:::held
  n14["A pull request opened<br/><small>Scenario</small>"]:::held
  n15["A version carried across the projects<br/><small>Scenario</small>"]:::held
  n16["A build writes the documents and the graph<br/><small>Scenario</small>"]:::held
  n17["A payload of the graph<br/><small>Scenario</small>"]:::held
  n18["After a build, nothing changes<br/><small>Scenario</small>"]:::held
  n19["A plan says what a build would change<br/><small>Scenario</small>"]:::held
  n20["Without a build, a plan says so<br/><small>Scenario</small>"]:::held
  n21["A snapshot writes the graph in force<br/><small>Scenario</small>"]:::held
  n22["A view answers its document<br/><small>Scenario</small>"]:::held
  n23["A page exported<br/><small>Scenario</small>"]:::held
  n24["The languages read by the engine<br/><small>Scenario</small>"]:::held
  n25["The device, in memory<br/><small>Scenario</small>"]:::held
  n26["An environment kept in memory<br/><small>Scenario</small>"]:::held
  n27["A repository kept in memory<br/><small>Scenario</small>"]:::held
  n28["trame dev serves the page<br/><small>Scenario</small>"]:::held
  n29["Running, in memory<br/><small>Scenario</small>"]:::held
  n30["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
  n31["The tooling, in memory<br/><small>Scenario</small>"]:::held
  n32["Playwright<br/><small>Package</small>"]:::held
  n33["The next version<br/><small>Shipment</small>"]:::unknown
  n33 -->|Ships| n0
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | produce | [The standard library](sdlc.md#TheLibrary) · `src` | — | — | **unknown** | 5 December 2026 by claude  |
| 2 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 3 | prove | [The standard library](sdlc.md#TheLibrary) | — | the shipment | **unknown** | 5 December 2026 by claude  |
| 4 | prove | [A library offers commands, a project chooses them](commands.md#CommandsOfALibrary) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [The library's commands](commands.md#LibraryCommands) | **held** |  |
| 5 | prove | [The engine is a provider](engine.md#EngineAsAProvider) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Evidence kept in memory](engine.md#EvidenceInMemory) | **held** |  |
| 6 | prove | [The device's services, as ports](platform.md#DeviceAsPorts) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Animation frames](platform.md#AnimationFrames) | **held** |  |
| 7 | prove | [A repository is set by its project's graph](repository.md#RepositoryThroughItsApi) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [An environment compared with its settings](repository.md#EnvironmentCompared) | **held** |  |
| 8 | prove | [What a run kept comes back by a pull request](repository.md#RunsBroughtBack) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [The artefact that keeps a shipment's evidence](repository.md#EvidenceArtefacts) | **held** |  |
| 9 | prove | [A command that keeps running asks the machine through ports](running.md#RunningThroughPorts) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [A clock stopped](running.md#ClockStopped) | **held** |  |
| 10 | prove | [How the library's scenarios run](scenarios.md#HowTheScenariosRun) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [The formats of the scenarios](scenarios.md#FormatsOfTheScenarios) | **held** |  |
| 11 | prove | [Taken from the libraries](taken.md#TakenFromTheLibraries) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken) | **held** | 30 November 2026 by claude  |
| 12 | prove | [The SDLC's tooling is realized once](tooling.md#ToolingAsPorts) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [A browser kept in memory](tooling.md#BrowserInMemory) | **held** |  |
| 13 | prove | [Seeded draws keep their promise](scenarios.md#DrawsKeepTheirPromise) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Seeded draws](algorithms.md#SeededDraws) | **held** |  |
| 14 | prove | [A run brought back only when GitHub attests it](scenarios.md#RunsBroughtBackWhenAttested) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Bring a run back](commands.md#BringBack) | **held** |  |
| 15 | prove | [A site made from its projects](scenarios.md#SiteMadeFromItsProjects) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Make the repository's site](commands.md#MakeSite) | **held** |  |
| 16 | prove | [A pull request merged once it holds](scenarios.md#MergedOnceItHolds) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Merge a pull request](commands.md#MergePullRequest) | **held** |  |
| 17 | prove | [A pull request opened](scenarios.md#PullRequestOpened) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Open a pull request](commands.md#OpenPullRequest) | **held** |  |
| 18 | prove | [A version carried across the projects](scenarios.md#PropagatedInOrder) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Propagate](commands.md#Propagate) | **held** |  |
| 19 | prove | [A build writes the documents and the graph](../.trame/commands/docs/scenarios.md#BuildWritesTheDocuments) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A project compiled by the engine that plays the scenario](engine.md#ProjectCompiledHere) | **held** |  |
| 20 | prove | [A payload of the graph](../.trame/commands/docs/scenarios.md#PayloadOfTheSmallProject) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A project compiled by the engine that plays the scenario](engine.md#ProjectCompiledHere) | **held** |  |
| 21 | prove | [After a build, nothing changes](../.trame/commands/docs/scenarios.md#PlanAfterTheSameBuild) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A project compiled by the engine that plays the scenario](engine.md#ProjectCompiledHere) | **held** |  |
| 22 | prove | [A plan says what a build would change](../.trame/commands/docs/scenarios.md#PlanSaysWhatChanges) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A project compiled by the engine that plays the scenario](engine.md#ProjectCompiledHere) | **held** |  |
| 23 | prove | [Without a build, a plan says so](../.trame/commands/docs/scenarios.md#PlanWithoutABuild) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A project compiled by the engine that plays the scenario](engine.md#ProjectCompiledHere) | **held** |  |
| 24 | prove | [A snapshot writes the graph in force](../.trame/commands/docs/scenarios.md#SnapshotTaken) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A project compiled by the engine that plays the scenario](engine.md#ProjectCompiledHere) | **held** |  |
| 25 | prove | [A view answers its document](../.trame/commands/docs/scenarios.md#ViewAnswersItsDocument) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A project compiled by the engine that plays the scenario](engine.md#ProjectCompiledHere) | **held** |  |
| 26 | prove | [A page exported](../.trame/commands/docs/scenarios.md#PageExported) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Read by the engine](engine.md#ReadByTheEngine) | **held** |  |
| 27 | prove | [The languages read by the engine](scenarios.md#LanguagesRead) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Read by the engine](engine.md#ReadByTheEngine) | **held** |  |
| 28 | prove | [The device, in memory](scenarios.md#DeviceInMemory) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [The screen kept awake, in memory](platform.md#AwakeInMemory) | **held** |  |
| 29 | prove | [An environment kept in memory](scenarios.md#EnvironmentInMemoryKeeps) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [An environment compared with its settings](repository.md#EnvironmentCompared) | **held** |  |
| 30 | prove | [A repository kept in memory](scenarios.md#RepositoryInMemoryKeeps) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A repository compared with its settings](repository.md#RepositoryCompared) | **held** |  |
| 31 | prove | [trame dev serves the page](../.trame/commands/docs/scenarios.md#DevServesThePage) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A clock stopped](running.md#ClockStopped) | **held** |  |
| 32 | prove | [Running, in memory](scenarios.md#RunningInMemory) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A clock stopped](running.md#ClockStopped) | **held** |  |
| 33 | prove | [A command's line read, its answer written](scenarios.md#LinesReadAnswersWritten) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Documents in JSON](tooling.md#AnswersInJson) | **held** |  |
| 34 | prove | [The tooling, in memory](scenarios.md#ToolingInMemory) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A browser kept in memory](tooling.md#BrowserInMemory) | **held** |  |
| 35 | prove | [Playwright](tooling.md#PlaywrightPackage) | — | [Its packages safe](sdlc.md#PackagesSafe) via [Chromium, driven by Playwright](tooling.md#PlaywrightBrowser) | **held** | 1 December 2026 by   |
| 36 | record | [The next version](sdlc.md#NextVersion) | — | — | **unknown** | 5 December 2026 by claude `evidence/shipments/NextVersion-2026-12-05-c533e7a6.json` |

`trame ship NextVersion --by <name>`

<a id="RunnersWritten"></a>

## The files that run it elsewhere

> **The files that run it elsewhere does not ship yet: 1 of 2 obligations holds.**

For the target repository.

```mermaid
flowchart TB
  n0["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
  n1["A workflow of GitHub Actions<br/><small>Syntax element</small>"]:::held
  n2["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
  n0 -->|Produced by| n1
  n2 -->|Ships| n0
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | produce | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) · `../.github/workflows/std-pull-request.yml` | [A workflow of GitHub Actions](../.trame/ci/docs/github.md#GitHubWorkflow) | — | **unknown** | 5 December 2026 by claude  |
| 2 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 3 | prove | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | — | the shipment | **unknown** | 5 December 2026 by claude  |
| 4 | record | [The files that run it elsewhere](sdlc.md#RunnersWritten) | — | — | **unknown** | 5 December 2026 by claude `evidence/shipments/RunnersWritten-2026-12-05-40150e19.json` |

`trame ship RunnersWritten --by <name>`
