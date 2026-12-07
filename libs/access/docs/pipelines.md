# Pipelines

*What trame ship runs for each shipment on 7 December 2026, in order, as the engine computes it: its artefacts produced, the checks a program makes, the obligations to prove, the programs that deploy it, the dossier.*

<a id="NextVersion"></a>

## The next version

> **The next version does not ship yet: 6 of 7 obligations hold.**

For the target version.

Run elsewhere by [The pull requests' workflow](sdlc.md#PullRequestWorkflow), written from this pipeline by trame ship.

```mermaid
flowchart TB
  n0["The library of access<br/><small>Artefact</small>"]:::unknown
  n1["Who calls is checked before the body<br/><small>Architecture decision</small>"]:::held
  n2["Played on what a product runs<br/><small>Architecture decision</small>"]:::held
  n3["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  n4["Accounts identify their people<br/><small>Scenario</small>"]:::held
  n5["A provider identifies its people<br/><small>Scenario</small>"]:::held
  n6["The next version<br/><small>Shipment</small>"]:::unknown
  n6 -->|Ships| n0
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | produce | [The library of access](sdlc.md#TheLibrary) · `src` | — | — | **unknown** | 7 December 2026 by claude  |
| 2 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 3 | prove | [The library of access](sdlc.md#TheLibrary) | — | the shipment | **unknown** | 7 December 2026 by claude  |
| 4 | prove | [Who calls is checked before the body](admission.md#CheckedBeforeTheBody) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Admitted by identity and roles](admission.md#AdmittedByRoles) | **held** |  |
| 5 | prove | [Played on what a product runs](scenarios.md#PlayedAsAProductRuns) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Accounts on a database in memory](scenarios.md#AccountsInMemory) | **held** |  |
| 6 | prove | [Taken from the libraries](taken.md#TakenFromTheLibraries) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken) | **held** | 7 December 2026 by claude  |
| 7 | prove | [Accounts identify their people](scenarios.md#AccountsIdentifyTheirPeople) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Accounts as records](accounts.md#AccountsAsRecords) | **held** |  |
| 8 | prove | [A provider identifies its people](scenarios.md#ProviderIdentifiesItsPeople) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Admitted by identity and roles](admission.md#AdmittedByRoles) | **held** |  |
| 9 | record | [The next version](sdlc.md#NextVersion) | — | — | **unknown** | 7 December 2026 by claude `evidence/shipments/NextVersion-2026-12-07-54508e80.json` |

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
| 1 | produce | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) · `../../.github/workflows/access-pull-request.yml` | [A workflow of GitHub Actions](../.trame/ci/docs/github.md#GitHubWorkflow) | — | **held** | 7 December 2026 by claude  |
| 2 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 3 | prove | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | — | the shipment | **held** | 7 December 2026 by claude  |
| 4 | record | [The files that run it elsewhere](sdlc.md#RunnersWritten) | — | — | **held** | 7 December 2026 by claude `evidence/shipments/RunnersWritten-2026-12-07-377a29e3.json` |

`trame ship RunnersWritten --by <name>`
