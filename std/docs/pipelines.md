# Pipelines

*What trame ship runs for each shipment on 30 November 2026, in order, as the engine computes it: its artefacts produced, the checks a program makes, the obligations to prove, the programs that deploy it, the dossier.*

<a id="NextVersion"></a>

## The next version

> **The next version does not ship yet: 49 of 50 obligations hold.**

For the target version.

Run elsewhere by [The pull requests' workflow](sdlc.md#PullRequestWorkflow), written from this pipeline by trame ship.

```mermaid
flowchart TB
  n0["The standard library<br/><small>Artefact</small>"]:::unknown
  n1["A library offers commands, a project chooses them<br/><small>Architecture decision</small>"]:::held
  n2["The engine is a provider<br/><small>Architecture decision</small>"]:::held
  n3["A project judges harder than the language, never softer<br/><small>Architecture decision</small>"]:::held
  n4["An entry point says who may call it<br/><small>Architecture decision</small>"]:::held
  n5["The device's services, as ports<br/><small>Architecture decision</small>"]:::held
  n6["A repository is set by its project's graph<br/><small>Architecture decision</small>"]:::held
  n7["A command that keeps running asks the machine through ports<br/><small>Architecture decision</small>"]:::held
  n8["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
  n9["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  n10["The SDLC's tooling is realized once<br/><small>Architecture decision</small>"]:::held
  n11["Seeded draws keep their promise<br/><small>Scenario</small>"]:::held
  n12["A pull request merged once it holds<br/><small>Scenario</small>"]:::held
  n13["A pull request opened<br/><small>Scenario</small>"]:::held
  n14["A version carried across the projects<br/><small>Scenario</small>"]:::held
  n15["Commands are made for each effect<br/><small>Scenario</small>"]:::held
  n16["A build writes the documents and the graph<br/><small>Scenario</small>"]:::held
  n17["A payload of the graph<br/><small>Scenario</small>"]:::held
  n18["After a build, nothing changes<br/><small>Scenario</small>"]:::held
  n19["A plan says what a build would change<br/><small>Scenario</small>"]:::held
  n20["Without a build, a plan says so<br/><small>Scenario</small>"]:::held
  n21["A snapshot writes the graph in force<br/><small>Scenario</small>"]:::held
  n22["A view answers its document<br/><small>Scenario</small>"]:::held
  n23["A page exported<br/><small>Scenario</small>"]:::held
  n24["The languages read by the engine<br/><small>Scenario</small>"]:::held
  n25["Judged as the language says<br/><small>Scenario</small>"]:::held
  n26["Judged strictly<br/><small>Scenario</small>"]:::held
  n27["The device, in memory<br/><small>Scenario</small>"]:::held
  n28["A repository kept in memory<br/><small>Scenario</small>"]:::held
  n29["trame dev serves the page<br/><small>Scenario</small>"]:::held
  n30["Running, in memory<br/><small>Scenario</small>"]:::held
  n31["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
  n32["The tooling, in memory<br/><small>Scenario</small>"]:::held
  n33["Playwright<br/><small>Package</small>"]:::held
  n34["The decisions a shipment applies hold<br/><small>Requirement</small>"]:::held
  n35["The artefacts a shipment ships are checked<br/><small>Requirement</small>"]:::held
  n36["Who calls a shipment's programs is identified<br/><small>Requirement</small>"]:::held
  n37["The artefacts a shipment ships were shipped first by those that precede it<br/><small>Requirement</small>"]:::held
  n38["What people decided is published<br/><small>Requirement</small>"]:::held
  n39["The data a shipment carries is reviewed<br/><small>Requirement</small>"]:::held
  n40["The project's rules hold<br/><small>Requirement</small>"]:::held
  n41["The packages a shipment uses are safe<br/><small>Requirement</small>"]:::held
  n42["The product a shipment serves holds<br/><small>Requirement</small>"]:::held
  n43["The code a shipment ships is verified<br/><small>Requirement</small>"]:::held
  n44["As many links as asked<br/><small>Requirement</small>"]:::held
  n45["A node never reaches what it must not<br/><small>Requirement</small>"]:::held
  n46["A node reaches what it must<br/><small>Requirement</small>"]:::held
  n47["Effects a node may not have<br/><small>Requirement</small>"]:::held
  n48["Words of a vocabulary<br/><small>Requirement</small>"]:::held
  n49["The next version<br/><small>Shipment</small>"]:::unknown
  n4 -->|Applied by| n36
  n49 -->|Ships| n0
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | produce | [The standard library](sdlc.md#TheLibrary) · `src` | — | — | **unknown** | 29 November 2026 by claude  |
| 2 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 3 | prove | [The standard library](sdlc.md#TheLibrary) | — | the shipment | **unknown** | 29 November 2026 by claude  |
| 4 | prove | [A library offers commands, a project chooses them](commands.md#CommandsOfALibrary) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [The library's commands](commands.md#LibraryCommands) | **held** |  |
| 5 | prove | [The engine is a provider](engine.md#EngineAsAProvider) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Reading a language](engine.md#LanguageReading) | **held** |  |
| 6 | prove | [A project judges harder than the language, never softer](judgment.md#HarderNeverSofter) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [As the language says](judgment.md#AsTheLanguageSays) | **held** |  |
| 7 | prove | [An entry point says who may call it](access.md#SaysItsAudience) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Who calls a shipment's programs is identified](obligations.md#Identified) | **held** |  |
| 8 | prove | [The device's services, as ports](platform.md#DeviceAsPorts) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Animation frames](platform.md#AnimationFrames) | **held** |  |
| 9 | prove | [A repository is set by its project's graph](repository.md#RepositoryThroughItsApi) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [GitHub's command line](repository.md#GitHubCliRepository) | **held** |  |
| 10 | prove | [A command that keeps running asks the machine through ports](running.md#RunningThroughPorts) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [A clock stopped](running.md#ClockStopped) | **held** |  |
| 11 | prove | [How the library's scenarios run](scenarios.md#HowTheScenariosRun) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [The formats of the scenarios](scenarios.md#FormatsOfTheScenarios) | **held** |  |
| 12 | prove | [Taken from the libraries](taken.md#TakenFromTheLibraries) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken) | **held** | 30 November 2026 by claude  |
| 13 | prove | [The SDLC's tooling is realized once](tooling.md#ToolingAsPorts) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [A browser kept in memory](tooling.md#BrowserInMemory) | **held** |  |
| 14 | prove | [Seeded draws keep their promise](scenarios.md#DrawsKeepTheirPromise) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Seeded draws](algorithms.md#SeededDraws) | **held** |  |
| 15 | prove | [A pull request merged once it holds](scenarios.md#MergedOnceItHolds) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Merge a pull request](commands.md#MergePullRequest) | **held** |  |
| 16 | prove | [A pull request opened](scenarios.md#PullRequestOpened) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Open a pull request](commands.md#OpenPullRequest) | **held** |  |
| 17 | prove | [A version carried across the projects](scenarios.md#PropagatedInOrder) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Propagate](commands.md#Propagate) | **held** |  |
| 18 | prove | [Commands are made for each effect](scenarios.md#CommandsMade) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Commands](effects.md#Commands) | **held** |  |
| 19 | prove | [A build writes the documents and the graph](../.trame/commands/docs/scenarios.md#BuildWritesTheDocuments) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A project compiled by the engine that plays the scenario](engine.md#ProjectCompiledHere) | **held** |  |
| 20 | prove | [A payload of the graph](../.trame/commands/docs/scenarios.md#PayloadOfTheSmallProject) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A project compiled by the engine that plays the scenario](engine.md#ProjectCompiledHere) | **held** |  |
| 21 | prove | [After a build, nothing changes](../.trame/commands/docs/scenarios.md#PlanAfterTheSameBuild) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A project compiled by the engine that plays the scenario](engine.md#ProjectCompiledHere) | **held** |  |
| 22 | prove | [A plan says what a build would change](../.trame/commands/docs/scenarios.md#PlanSaysWhatChanges) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A project compiled by the engine that plays the scenario](engine.md#ProjectCompiledHere) | **held** |  |
| 23 | prove | [Without a build, a plan says so](../.trame/commands/docs/scenarios.md#PlanWithoutABuild) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A project compiled by the engine that plays the scenario](engine.md#ProjectCompiledHere) | **held** |  |
| 24 | prove | [A snapshot writes the graph in force](../.trame/commands/docs/scenarios.md#SnapshotTaken) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A project compiled by the engine that plays the scenario](engine.md#ProjectCompiledHere) | **held** |  |
| 25 | prove | [A view answers its document](../.trame/commands/docs/scenarios.md#ViewAnswersItsDocument) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A project compiled by the engine that plays the scenario](engine.md#ProjectCompiledHere) | **held** |  |
| 26 | prove | [A page exported](../.trame/commands/docs/scenarios.md#PageExported) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Read by the engine](engine.md#ReadByTheEngine) | **held** |  |
| 27 | prove | [The languages read by the engine](scenarios.md#LanguagesRead) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Read by the engine](engine.md#ReadByTheEngine) | **held** |  |
| 28 | prove | [Judged as the language says](scenarios.md#JudgedAsTheLanguage) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [As the language says](judgment.md#AsTheLanguageSays) | **held** |  |
| 29 | prove | [Judged strictly](scenarios.md#JudgedStrictly) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Every warning an error](judgment.md#EveryWarning) | **held** |  |
| 30 | prove | [The device, in memory](scenarios.md#DeviceInMemory) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [The screen kept awake, in memory](platform.md#AwakeInMemory) | **held** |  |
| 31 | prove | [A repository kept in memory](scenarios.md#RepositoryInMemoryKeeps) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A repository compared with its settings](repository.md#RepositoryCompared) | **held** |  |
| 32 | prove | [trame dev serves the page](../.trame/commands/docs/scenarios.md#DevServesThePage) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A clock stopped](running.md#ClockStopped) | **held** |  |
| 33 | prove | [Running, in memory](scenarios.md#RunningInMemory) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A clock stopped](running.md#ClockStopped) | **held** |  |
| 34 | prove | [A command's line read, its answer written](scenarios.md#LinesReadAnswersWritten) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Documents in JSON](tooling.md#AnswersInJson) | **held** |  |
| 35 | prove | [The tooling, in memory](scenarios.md#ToolingInMemory) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A browser kept in memory](tooling.md#BrowserInMemory) | **held** |  |
| 36 | prove | [Playwright](tooling.md#PlaywrightPackage) | — | [Its packages safe](sdlc.md#PackagesSafe) via [Chromium, driven by Playwright](tooling.md#PlaywrightBrowser) | **held** | 27 October 2026 by   |
| 37 | prove | [The decisions a shipment applies hold](obligations.md#Applied) | — | [Its requirements held](sdlc.md#RequirementsServed) via [Anyone](access.md#Anyone) | **held** |  |
| 38 | prove | [The artefacts a shipment ships are checked](obligations.md#Checked) | — | [Its requirements held](sdlc.md#RequirementsServed) via [Anyone](access.md#Anyone) | **held** |  |
| 39 | prove | [Who calls a shipment's programs is identified](obligations.md#Identified) | — | [Its requirements held](sdlc.md#RequirementsServed) via [Anyone](access.md#Anyone) | **held** |  |
| 40 | prove | [The artefacts a shipment ships were shipped first by those that precede it](obligations.md#Preceded) | — | [Its requirements held](sdlc.md#RequirementsServed) via [Anyone](access.md#Anyone) | **held** |  |
| 41 | prove | [What people decided is published](obligations.md#Published) | — | [Its requirements held](sdlc.md#RequirementsServed) via [Anyone](access.md#Anyone) | **held** |  |
| 42 | prove | [The data a shipment carries is reviewed](obligations.md#Reviewed) | — | [Its requirements held](sdlc.md#RequirementsServed) via [Anyone](access.md#Anyone) | **held** |  |
| 43 | prove | [The project's rules hold](obligations.md#Ruled) | — | [Its requirements held](sdlc.md#RequirementsServed) via [Anyone](access.md#Anyone) | **held** |  |
| 44 | prove | [The packages a shipment uses are safe](obligations.md#Safe) | — | [Its requirements held](sdlc.md#RequirementsServed) via [Anyone](access.md#Anyone) | **held** |  |
| 45 | prove | [The product a shipment serves holds](obligations.md#Served) | — | [Its requirements held](sdlc.md#RequirementsServed) via [Anyone](access.md#Anyone) | **held** |  |
| 46 | prove | [The code a shipment ships is verified](obligations.md#Verified) | — | [Its requirements held](sdlc.md#RequirementsServed) via [Anyone](access.md#Anyone) | **held** |  |
| 47 | prove | [As many links as asked](rules.md#Linked) | — | [Its requirements held](sdlc.md#RequirementsServed) via [Anyone](access.md#Anyone) | **held** |  |
| 48 | prove | [A node never reaches what it must not](rules.md#NeverReaches) | — | [Its requirements held](sdlc.md#RequirementsServed) via [Anyone](access.md#Anyone) | **held** |  |
| 49 | prove | [A node reaches what it must](rules.md#Reaches) | — | [Its requirements held](sdlc.md#RequirementsServed) via [Anyone](access.md#Anyone) | **held** |  |
| 50 | prove | [Effects a node may not have](rules.md#WithoutEffects) | — | [Its requirements held](sdlc.md#RequirementsServed) via [Anyone](access.md#Anyone) | **held** |  |
| 51 | prove | [Words of a vocabulary](rules.md#WordsOf) | — | [Its requirements held](sdlc.md#RequirementsServed) via [Anyone](access.md#Anyone) | **held** |  |
| 52 | record | [The next version](sdlc.md#NextVersion) | — | — | **unknown** | 29 November 2026 by claude `evidence/shipments/NextVersion-2026-11-29-b0e0f1c6.json` |

`trame ship NextVersion --by <name>`

<a id="RunnersWritten"></a>

## The files that run it elsewhere

> **The files that run it elsewhere ships: every obligation holds.**

For the target repository.

```mermaid
flowchart TB
  n0["The pull requests' workflow<br/><small>Artefact</small>"]:::held
  n1["A workflow of GitHub Actions<br/><small>Syntax element</small>"]:::held
  n2["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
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
| 1 | produce | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) · `../.github/workflows/std-pull-request.yml` | [A workflow of GitHub Actions](../.trame/ci/docs/github.md#GitHubWorkflow) | — | **held** | 30 November 2026 by claude  |
| 2 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 3 | prove | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | — | the shipment | **held** | 30 November 2026 by claude  |
| 4 | record | [The files that run it elsewhere](sdlc.md#RunnersWritten) | — | — | **held** | 30 November 2026 by claude `evidence/shipments/RunnersWritten-2026-11-30-f9ef2aae.json` |

`trame ship RunnersWritten --by <name>`
