# Pipelines

*What trame ship runs for each shipment on 10 December 2026, in order, as the engine computes it: its artefacts produced, the checks a program makes, the obligations to prove, the programs that deploy it, the dossier.*

<a id="NextVersion"></a>

## The next version

> **The next version does not ship yet: 8 of 9 obligations hold.**

For the target version.

Run elsewhere by [The pull requests' workflow](sdlc.md#PullRequestWorkflow), written from this pipeline by trame ship.

```mermaid
flowchart TB
  n0["The library of signatures<br/><small>Artefact</small>"]:::unknown
  n1["Records sealed in the project's order<br/><small>Scenario</small>"]:::held
  n2["Signatures checked by Node.js<br/><small>Scenario</small>"]:::held
  n3["Git's key, as the machine has it<br/><small>Scenario</small>"]:::held
  n4["Played on what a project runs<br/><small>Architecture decision</small>"]:::held
  n5["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
  n6["Evidence sealed as its project chooses<br/><small>Architecture decision</small>"]:::held
  n7["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  n8["The next version<br/><small>Shipment</small>"]:::unknown
  n8 -->|Ships| n0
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
| 4 | prove | [Records sealed in the project's order](scenarios.md#SealedInTheProjectsOrder) | — | [Its code verified](sdlc.md#CodeVerified) via [Attribution](seals.md#Attribution) | **held** |  |
| 5 | prove | [Signatures checked by Node.js](scenarios.md#SignaturesChecked) | — | [Its code verified](sdlc.md#CodeVerified) via [What a seal covers](seals.md#CanonicalRecord) | **held** |  |
| 6 | prove | [Git's key, as the machine has it](scenarios.md#GitsKeyAsTheMachineHasIt) | — | [Its code verified](sdlc.md#CodeVerified) via [Git's key for signing](seals.md#GitSigningKey) | **held** |  |
| 7 | prove | [Played on what a project runs](scenarios.md#PlayedAsAProjectRuns) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Every way checked](scenarios.md#EveryWayChecked) | **held** |  |
| 8 | prove | [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging) | **held** |  |
| 9 | prove | [Evidence sealed as its project chooses](seals.md#SealedByTheWaysChosen) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Attribution](seals.md#Attribution) | **held** |  |
| 10 | prove | [Taken from the libraries](taken.md#TakenFromTheLibraries) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken) | **held** | 10 December 2026 by claude  |
| 11 | record | [The next version](sdlc.md#NextVersion) | — | — | **unknown** | 10 December 2026 by claude `evidence/shipments/NextVersion-2026-12-10-86310020.json` |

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
| 1 | produce | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) · `../../.github/workflows/signatures-pull-request.yml` | [A workflow of GitHub Actions](../.trame/ci/docs/github.md#GitHubWorkflow) | — | **held** | 10 December 2026 by claude  |
| 2 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 3 | prove | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | — | the shipment | **held** | 10 December 2026 by claude  |
| 4 | record | [The files that run it elsewhere](sdlc.md#RunnersWritten) | — | — | **held** | 10 December 2026 by claude `evidence/shipments/RunnersWritten-2026-12-10-993e974b.json` |

`trame ship RunnersWritten --by <name>`
