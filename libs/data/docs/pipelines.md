# Pipelines

*What trame ship runs for each shipment on 12 December 2026, in order, as the engine computes it: its artefacts produced, the checks a program makes, the obligations to prove, the programs that deploy it, the dossier.*

<a id="NextVersion"></a>

## The next version

> **The next version does not ship yet: 14 of 15 obligations hold.**

For the target version.

Run elsewhere by [The pull requests' workflow](sdlc.md#PullRequestWorkflow), written from this pipeline by trame ship.

```mermaid
flowchart TB
  n0["The library of data<br/><small>Artefact</small>"]:::unknown
  n1["An entity is described once<br/><small>Architecture decision</small>"]:::held
  n2["The store keeps each caller to their own records<br/><small>Architecture decision</small>"]:::held
  n3["The library's scenarios keep what they write as a product would<br/><small>Architecture decision</small>"]:::held
  n4["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
  n5["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  n6["Documents kept in the preferences<br/><small>Scenario</small>"]:::held
  n7["Every kind of field<br/><small>Scenario</small>"]:::held
  n8["Records kept in SQL<br/><small>Scenario</small>"]:::held
  n9["PostgreSQL's statements<br/><small>Scenario</small>"]:::held
  n10["Each caller kept to their own records<br/><small>Scenario</small>"]:::held
  n11["Records read by their fields, and removed<br/><small>Scenario</small>"]:::held
  n12["Records seeded<br/><small>Scenario</small>"]:::held
  n13["What a shipment stores migrates<br/><small>Requirement</small>"]:::held
  n14["The next version<br/><small>Shipment</small>"]:::unknown
  n1 -->|Applied by| n13
  n14 -->|Ships| n0
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | produce | [The library of data](sdlc.md#TheLibrary) · `src` | — | — | **unknown** | 7 December 2026 by claude  |
| 2 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 3 | prove | [The library of data](sdlc.md#TheLibrary) | — | the shipment | **unknown** | 7 December 2026 by claude  |
| 4 | prove | [An entity is described once](principles.md#DescribedOnce) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [A value of the description it is of](documents.md#Conforms) | **held** |  |
| 5 | prove | [The store keeps each caller to their own records](records.md#KeptByTheStore) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Records in SQL](records.md#RecordsInSql) | **held** |  |
| 6 | prove | [The library's scenarios keep what they write as a product would](scenarios.md#KeptAsAProductWould) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Documents, in memory](scenarios.md#InMemory) | **held** |  |
| 7 | prove | [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging) | **held** |  |
| 8 | prove | [Taken from the libraries](taken.md#TakenFromTheLibraries) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken) | **held** | 30 November 2026 by claude  |
| 9 | prove | [Documents kept in the preferences](scenarios.md#DocumentsKept) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A value of the description it is of](documents.md#Conforms) | **held** |  |
| 10 | prove | [Every kind of field](scenarios.md#EveryKindKept) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A value of the description it is of](documents.md#Conforms) | **held** |  |
| 11 | prove | [Records kept in SQL](scenarios.md#RecordsKept) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A value of the description it is of](documents.md#Conforms) | **held** |  |
| 12 | prove | [PostgreSQL's statements](scenarios.md#PostgresStatements) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [PostgreSQL's tables](records.md#PostgresTables) | **held** |  |
| 13 | prove | [Each caller kept to their own records](scenarios.md#RecordsKeptToTheirOwner) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Records in SQL](records.md#RecordsInSql) | **held** |  |
| 14 | prove | [Records read by their fields, and removed](scenarios.md#RecordsReadByFields) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Records in SQL](records.md#RecordsInSql) | **held** |  |
| 15 | prove | [Records seeded](scenarios.md#RecordsSeeded) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [The records its entity starts with](records.md#SeedOfTheEntity) | **held** |  |
| 16 | prove | [What a shipment stores migrates](obligations.md#Migrated) | — | [Its requirements held](sdlc.md#RequirementsServed) via [A value of the description it is of](documents.md#Conforms) | **held** |  |
| 17 | record | [The next version](sdlc.md#NextVersion) | — | — | **unknown** | 7 December 2026 by claude `evidence/shipments/NextVersion-2026-12-07-f3e9e767.json` |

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
| 1 | produce | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) · `../../.github/workflows/data-pull-request.yml` | [A workflow of GitHub Actions](../.trame/ci/docs/github.md#GitHubWorkflow) | — | **held** | 12 December 2026 by claude  |
| 2 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 3 | prove | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | — | the shipment | **held** | 12 December 2026 by claude  |
| 4 | record | [The files that run it elsewhere](sdlc.md#RunnersWritten) | — | — | **held** | 12 December 2026 by claude `evidence/shipments/RunnersWritten-2026-12-12-daf0c5bd.json` |

`trame ship RunnersWritten --by <name>`
