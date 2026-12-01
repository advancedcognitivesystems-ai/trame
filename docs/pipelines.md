# Pipelines

*What trame ship runs for each shipment on 1 December 2026, in order, as the engine computes it: its artefacts produced, the checks a program makes, the obligations to prove, the programs that deploy it, the dossier.*

<a id="IntoMain"></a>

## Into the main branch

> **Into the main branch does not ship yet: 0 of 4 obligations hold.**

For the target main; its programs are assembled for [Local](architecture.md#Local).

Run elsewhere by [The pull requests' workflow](sdlc.md#PullRequestWorkflow), written from this pipeline by trame ship.

```mermaid
flowchart TB
  n0["The engine<br/><small>Artefact</small>"]:::unknown
  n1["The machine has what Trame needs<br/><small>Check</small>"]:::unknown
  n2["trame plan runs in the engine<br/><small>Check</small>"]:::unknown
  n3["Plan<br/><small>Entry point</small>"]:::held
  n4["Into the main branch<br/><small>Shipment</small>"]:::unknown
  n4 -->|Ships| n0
  n4 -->|Requires| n1
  n4 -->|Requires| n2
  n2 -->|Run by| n3
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | produce | [The engine](sdlc.md#TheEngine) · `src` | — | — | **unknown** | 26 November 2026 by claude  |
| 2 | check | [The machine has what Trame needs](sdlc.md#MachineAsked) | `trame doctor`, signed by [Trame's maintainers](sdlc.md#Maintainers) | — | **unknown** | passed, 26 November 2026 by claude  |
| 3 | check | [trame plan runs in the engine](sdlc.md#PlanRunsInTheEngine) | [Plan](../libs/commands/releases/0.6.2/docs/commands.md#Plan), signed by [Trame's maintainers](sdlc.md#Maintainers) | — | **unknown** | passed, 26 November 2026 by claude  |
| 4 | prove | The foundations (3 problems) | itself | every shipment: no literal in a body, a sound graph | **violated** |  |
| 5 | prove | [The engine](sdlc.md#TheEngine) | — | the shipment | **unknown** | 26 November 2026 by claude  |
| 6 | prove | [The machine has what Trame needs](sdlc.md#MachineAsked) | by hand, signed by [Trame's maintainers](sdlc.md#Maintainers) | the shipment | **unknown** | passed, 26 November 2026 by claude  |
| 7 | prove | [trame plan runs in the engine](sdlc.md#PlanRunsInTheEngine) | [Plan](../libs/commands/releases/0.6.2/docs/commands.md#Plan), signed by [Trame's maintainers](sdlc.md#Maintainers) | the shipment | **unknown** | passed, 26 November 2026 by claude  |
| 8 | record | [Into the main branch](sdlc.md#IntoMain) | — | — | **unknown** | 19 November 2026 by claude `evidence/shipments/IntoMain-2026-11-19-6a9aa3c4.json` |

`trame ship IntoMain --by <name>`

<a id="NextGeneration"></a>

## The next generation

> **The next generation ships: every obligation holds.**

For the target generation; its programs are assembled for [Local](architecture.md#Local).

```mermaid
flowchart TB
  n0["The candidate engine<br/><small>Artefact</small>"]:::held
  n1["Trame on the command line<br/><small>Component</small>"]:::neutral
  n2["The graph page<br/><small>Artefact</small>"]:::held
  n3["Export<br/><small>Entry point</small>"]:::held
  n4["Advance<br/><small>Entry point</small>"]:::held
  n5["The next generation<br/><small>Shipment</small>"]:::held
  n4 -->|Part of| n1
  n0 -->|Produced by| n1
  n2 -->|Produced by| n3
  n5 -->|Ships| n0
  n5 -->|Ships| n2
  n5 -->|Deployed by| n4
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | produce | [The candidate engine](sdlc.md#EngineCandidate) · `out/local/trame-cli.ts` | [Trame on the command line](architecture.md#TrameCli) | — | **held** | 1 December 2026 by claude  |
| 2 | produce | [The graph page](sdlc.md#GraphPage) · `trame-page.html` | [Export](../libs/commands/releases/0.6.2/docs/commands.md#Export) | — | **held** | 1 December 2026 by claude  |
| 3 | prove | The foundations (3 problems) | itself | every shipment: no literal in a body, a sound graph | **violated** |  |
| 4 | prove | [The candidate engine](sdlc.md#EngineCandidate) | — | the shipment | **held** | 1 December 2026 by claude  |
| 5 | prove | [The graph page](sdlc.md#GraphPage) | — | the shipment | **held** | 1 December 2026 by claude  |
| 6 | deploy | [Advance](commands.md#Advance) | itself | — | **held** | 1 December 2026 by claude  |
| 7 | record | [The next generation](sdlc.md#NextGeneration) | — | — | **held** | 1 December 2026 by claude `evidence/shipments/NextGeneration-2026-12-01-7b16803a.json` |

`trame ship NextGeneration --by <name>`

<a id="RepositorySet"></a>

## The repository as decided

> **The repository as decided does not ship yet: 0 of 2 obligations hold.**

For the target github; its programs are assembled for [Local](architecture.md#Local).

```mermaid
flowchart TB
  n0["The repository is read from GitHub<br/><small>Check</small>"]:::unknown
  n1["Read the repository's settings<br/><small>Entry point</small>"]:::held
  n2["Set the repository's settings<br/><small>Entry point</small>"]:::held
  n3["The repository as decided<br/><small>Shipment</small>"]:::unknown
  n0 -->|Run by| n1
  n3 -->|Requires| n0
  n3 -->|Deployed by| n2
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | check | [The repository is read from GitHub](sdlc.md#RepositoryRead) | [Read the repository's settings](sdlc.md#ReadTheRepositorySettings), signed by [Trame's maintainers](sdlc.md#Maintainers) | — | **unknown** | passed, 20 November 2026 by claude  |
| 2 | prove | The foundations (3 problems) | itself | every shipment: no literal in a body, a sound graph | **violated** |  |
| 3 | prove | [The repository is read from GitHub](sdlc.md#RepositoryRead) | [Read the repository's settings](sdlc.md#ReadTheRepositorySettings), signed by [Trame's maintainers](sdlc.md#Maintainers) | the shipment | **unknown** | passed, 20 November 2026 by claude  |
| 4 | deploy | [Set the repository's settings](sdlc.md#ApplyTheRepositorySettings) | itself | — | **held** |  |
| 5 | record | [The repository as decided](sdlc.md#RepositorySet) | — | — | **unknown** |  |

`trame ship RepositorySet --by <name>`

<a id="RunnersWritten"></a>

## The files that run it elsewhere

> **The files that run it elsewhere does not ship yet: 0 of 2 obligations hold.**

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
| 1 | produce | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) · `.github/workflows/trame-pull-request.yml` | [A workflow of GitHub Actions](../ci/releases/0.9.0/docs/github.md#GitHubWorkflow) | — | **unknown** | 26 November 2026 by claude  |
| 2 | prove | The foundations (3 problems) | itself | every shipment: no literal in a body, a sound graph | **violated** |  |
| 3 | prove | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | — | the shipment | **unknown** | 26 November 2026 by claude  |
| 4 | record | [The files that run it elsewhere](sdlc.md#RunnersWritten) | — | — | **unknown** | 26 November 2026 by claude `evidence/shipments/RunnersWritten-2026-11-26-95660d5b.json` |

`trame ship RunnersWritten --by <name>`
