# Pipelines

*What trame ship runs for each shipment on 11 December 2026, in order, as the engine computes it: its artefacts produced, the checks a program makes, the obligations to prove, the programs that deploy it, the dossier.*

<a id="NextVersion"></a>

## The next version

> **The next version does not ship yet: 16 of 17 obligations hold.**

For the target version.

Run elsewhere by [The pull requests' workflow](sdlc.md#PullRequestWorkflow), written from this pipeline by trame ship.

```mermaid
flowchart TB
  n0["The commands of every project<br/><small>Artefact</small>"]:::unknown
  n1["A build writes the documents and the graph<br/><small>Scenario</small>"]:::held
  n2["After a build, nothing changes<br/><small>Scenario</small>"]:::held
  n3["A plan says what a build would change<br/><small>Scenario</small>"]:::held
  n4["What the scenarios run, measured<br/><small>Scenario</small>"]:::held
  n5["trame dev serves the page<br/><small>Scenario</small>"]:::held
  n6["A page exported<br/><small>Scenario</small>"]:::held
  n7["A payload of the graph<br/><small>Scenario</small>"]:::held
  n8["Without a build, a plan says so<br/><small>Scenario</small>"]:::held
  n9["A snapshot writes the graph in force<br/><small>Scenario</small>"]:::held
  n10["A view answers its document<br/><small>Scenario</small>"]:::held
  n11["An exported page carries its day<br/><small>Architecture decision</small>"]:::held
  n12["A command is played on a real graph<br/><small>Architecture decision</small>"]:::held
  n13["A command writes documents as a project does<br/><small>Architecture decision</small>"]:::held
  n14["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
  n15["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  n16["The next version<br/><small>Shipment</small>"]:::unknown
  n16 -->|Ships| n0
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | produce | [The commands of every project](sdlc.md#TheLibrary) · `src` | — | — | **unknown** | 10 December 2026 by claude  |
| 2 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 3 | prove | [The commands of every project](sdlc.md#TheLibrary) | — | the shipment | **unknown** | 10 December 2026 by claude  |
| 4 | prove | [A build writes the documents and the graph](scenarios.md#BuildWritesTheDocuments) | — | [Its code verified](sdlc.md#CodeVerified) via [Build](commands.md#Build) | **held** |  |
| 5 | prove | [After a build, nothing changes](scenarios.md#PlanAfterTheSameBuild) | — | [Its code verified](sdlc.md#CodeVerified) via [Two builds compared](commands.md#BuildComparison) | **held** |  |
| 6 | prove | [A plan says what a build would change](scenarios.md#PlanSaysWhatChanges) | — | [Its code verified](sdlc.md#CodeVerified) via [Two builds compared](commands.md#BuildComparison) | **held** |  |
| 7 | prove | [What the scenarios run, measured](scenarios.md#CoverageOfTheSmallProject) | — | [Its code verified](sdlc.md#CodeVerified) via [Coverage](commands.md#Coverage) | **held** |  |
| 8 | prove | [trame dev serves the page](scenarios.md#DevServesThePage) | — | [Its code verified](sdlc.md#CodeVerified) via [Dev](commands.md#Dev) | **held** |  |
| 9 | prove | [A page exported](scenarios.md#PageExported) | — | [Its code verified](sdlc.md#CodeVerified) via [Export](commands.md#Export) | **held** |  |
| 10 | prove | [A payload of the graph](scenarios.md#PayloadOfTheSmallProject) | — | [Its code verified](sdlc.md#CodeVerified) via [Payload](commands.md#Payload) | **held** |  |
| 11 | prove | [Without a build, a plan says so](scenarios.md#PlanWithoutABuild) | — | [Its code verified](sdlc.md#CodeVerified) via [Plan](commands.md#Plan) | **held** |  |
| 12 | prove | [A snapshot writes the graph in force](scenarios.md#SnapshotTaken) | — | [Its code verified](sdlc.md#CodeVerified) via [Snapshot](commands.md#Snapshot) | **held** |  |
| 13 | prove | [A view answers its document](scenarios.md#ViewAnswersItsDocument) | — | [Its code verified](sdlc.md#CodeVerified) via [View](commands.md#View) | **held** |  |
| 14 | prove | [An exported page carries its day](commands.md#ExportedForItsDay) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Export](commands.md#Export) | **held** | 10 December 2026 by claude  |
| 15 | prove | [A command is played on a real graph](scenarios.md#PlayedOnARealGraph) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Compiled by the engine that plays them](scenarios.md#CompiledByTheEngine) | **held** | 30 November 2026 by claude  |
| 16 | prove | [A command writes documents as a project does](scenarios.md#WrittenAsAProjectDoes) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Files in Markdown, the terminal in text](scenarios.md#DocumentsAsFiles) | **held** | 30 November 2026 by claude  |
| 17 | prove | [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging) | **held** |  |
| 18 | prove | [Taken from the libraries](taken.md#TakenFromTheLibraries) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken) | **held** | 30 November 2026 by claude  |
| 19 | record | [The next version](sdlc.md#NextVersion) | — | — | **unknown** | 10 December 2026 by claude `evidence/shipments/NextVersion-2026-12-10-43f898bb.json` |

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
| 1 | produce | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) · `../../.github/workflows/commands-pull-request.yml` | [A workflow of GitHub Actions](../.trame/ci/docs/github.md#GitHubWorkflow) | — | **unknown** | 11 December 2026 by claude  |
| 2 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 3 | prove | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | — | the shipment | **unknown** | 11 December 2026 by claude  |
| 4 | record | [The files that run it elsewhere](sdlc.md#RunnersWritten) | — | — | **unknown** | 11 December 2026 by claude `evidence/shipments/RunnersWritten-2026-12-11-16df023f.json` |

`trame ship RunnersWritten --by <name>`
