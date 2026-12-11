# Pipelines

*What trame ship runs for each shipment on 10 December 2026, in order, as the engine computes it: its artefacts produced, the checks a program makes, the obligations to prove, the programs that deploy it, the dossier.*

<a id="NextVersion"></a>

## The next version

> **The next version does not ship yet: 12 of 13 obligations hold.**

For the target version.

Run elsewhere by [The pull requests' workflow](sdlc.md#PullRequestWorkflow), written from this pipeline by trame ship.

```mermaid
flowchart TB
  n0["The library of signatures<br/><small>Artefact</small>"]:::unknown
  n1["Keys as their people publish them<br/><small>Scenario</small>"]:::held
  n2["Keys not as published<br/><small>Scenario</small>"]:::held
  n3["Records sealed in the project's order<br/><small>Scenario</small>"]:::held
  n4["Signatures checked by Node.js<br/><small>Scenario</small>"]:::held
  n5["Git's key, as the machine has it<br/><small>Scenario</small>"]:::held
  n6["Played on a graph, published in memory<br/><small>Architecture decision</small>"]:::held
  n7["Keys checked where their people publish them<br/><small>Architecture decision</small>"]:::held
  n8["Played on what a project runs<br/><small>Architecture decision</small>"]:::held
  n9["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
  n10["Evidence sealed as its project chooses<br/><small>Architecture decision</small>"]:::held
  n11["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  n12["The next version<br/><small>Shipment</small>"]:::unknown
  n12 -->|Ships| n0
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | produce | [The library of signatures](sdlc.md#TheLibrary) · `src` | — | — | **unknown** | 10 December 2026 by claude  |
| 2 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 3 | prove | [The library of signatures](sdlc.md#TheLibrary) | — | the shipment | **unknown** | 10 December 2026 by claude  |
| 4 | prove | [Keys as their people publish them](keys.md#KeysAsTheirPeoplePublish) | — | [Its code verified](sdlc.md#CodeVerified) via [Keys published in memory](keys.md#KeysPublishedHere) | **held** |  |
| 5 | prove | [Keys not as published](keys.md#KeysNotAsPublished) | — | [Its code verified](sdlc.md#CodeVerified) via [Keys published in memory](keys.md#KeysPublishedHere) | **held** |  |
| 6 | prove | [Records sealed in the project's order](scenarios.md#SealedInTheProjectsOrder) | — | [Its code verified](sdlc.md#CodeVerified) via [Attribution](seals.md#Attribution) | **held** |  |
| 7 | prove | [Signatures checked by Node.js](scenarios.md#SignaturesChecked) | — | [Its code verified](sdlc.md#CodeVerified) via [What a seal covers](seals.md#CanonicalRecord) | **held** |  |
| 8 | prove | [Git's key, as the machine has it](scenarios.md#GitsKeyAsTheMachineHasIt) | — | [Its code verified](sdlc.md#CodeVerified) via [Git's key for signing](seals.md#GitSigningKey) | **held** |  |
| 9 | prove | [Played on a graph, published in memory](keys.md#KeysPlayedOnAGraph) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Compiled by the engine that plays them](keys.md#KeysCompiledByTheEngine) | **held** |  |
| 10 | prove | [Keys checked where their people publish them](published.md#KeysCheckedWherePublished) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [The library's keys command](published.md#KeysCheckedHere) | **held** |  |
| 11 | prove | [Played on what a project runs](scenarios.md#PlayedAsAProjectRuns) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Every way checked](scenarios.md#EveryWayChecked) | **held** |  |
| 12 | prove | [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging) | **held** |  |
| 13 | prove | [Evidence sealed as its project chooses](seals.md#SealedByTheWaysChosen) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Attribution](seals.md#Attribution) | **held** |  |
| 14 | prove | [Taken from the libraries](taken.md#TakenFromTheLibraries) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken) | **held** | 10 December 2026 by claude  |
| 15 | record | [The next version](sdlc.md#NextVersion) | — | — | **unknown** | 10 December 2026 by claude `evidence/shipments/NextVersion-2026-12-10-87d9c210.json` |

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
| 1 | produce | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) · `../../.github/workflows/signatures-pull-request.yml` | [A workflow of GitHub Actions](../.trame/ci/docs/github.md#GitHubWorkflow) | — | **unknown** | 10 December 2026 by claude  |
| 2 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 3 | prove | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | — | the shipment | **unknown** | 10 December 2026 by claude  |
| 4 | record | [The files that run it elsewhere](sdlc.md#RunnersWritten) | — | — | **unknown** | 10 December 2026 by claude `evidence/shipments/RunnersWritten-2026-12-10-993e974b.json` |

`trame ship RunnersWritten --by <name>`
