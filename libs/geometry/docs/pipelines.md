# Pipelines

*What trame ship runs for each shipment on 16 December 2026, in order, as the engine computes it: its artefacts produced, the checks a program makes, the obligations to prove, the programs that deploy it, the dossier.*

<a id="NextVersion"></a>

## The next version

> **The next version does not ship yet: 3 of 4 obligations hold.**

For the target version.

```mermaid
flowchart TB
  n0["The library of geometry<br/><small>Artefact</small>"]:::unknown
  n1["A vector is three numbers<br/><small>Architecture decision</small>"]:::held
  n2["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  n3["The next version<br/><small>Shipment</small>"]:::unknown
  n3 -->|Ships| n0
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | produce | [The library of geometry](sdlc.md#TheLibrary) · `src` | — | — | **unknown** | 16 December 2026 by claude  |
| 2 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 3 | prove | [The library of geometry](sdlc.md#TheLibrary) | — | the shipment | **unknown** | 16 December 2026 by claude  |
| 4 | prove | [A vector is three numbers](vectors.md#VectorsAsTriples) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Angle](angles.md#Angle) | **held** |  |
| 5 | prove | [Taken from the libraries](taken.md#TakenFromTheLibraries) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken) | **held** | 16 December 2026 by claude  |
| 6 | record | [The next version](sdlc.md#NextVersion) | — | — | **unknown** | 16 December 2026 by claude `evidence/shipments/NextVersion-2026-12-16-35197c4e.json` |

`trame ship NextVersion --by <name>`
