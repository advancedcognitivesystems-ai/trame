# Pipelines

*What trame ship runs for each shipment on 11 December 2026, in order, as the engine computes it: its artefacts produced, the checks a program makes, the obligations to prove, the programs that deploy it, the dossier.*

<a id="NextVersion"></a>

## The next version

> **The next version does not ship yet: 22 of 23 obligations hold.**

For the target version.

Run elsewhere by [The pull requests' workflow](sdlc.md#PullRequestWorkflow), written from this pipeline by trame ship.

```mermaid
flowchart TB
  n0["The library of access<br/><small>Artefact</small>"]:::unknown
  n1["The root account is made at a deployment<br/><small>Architecture decision</small>"]:::held
  n2["Who calls carries their attributes<br/><small>Architecture decision</small>"]:::held
  n3["Who calls is checked before the body<br/><small>Architecture decision</small>"]:::held
  n4["How rules combine is the product's strategy<br/><small>Architecture decision</small>"]:::held
  n5["Relations as Zanzibar keeps them<br/><small>Architecture decision</small>"]:::held
  n6["Played on what a product runs<br/><small>Architecture decision</small>"]:::held
  n7["Every algorithm is played<br/><small>Architecture decision</small>"]:::held
  n8["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
  n9["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  n10["Accounts identify their people<br/><small>Scenario</small>"]:::held
  n11["The root account made at a deployment<br/><small>Scenario</small>"]:::held
  n12["Rules that guard a call<br/><small>Scenario</small>"]:::held
  n13["A provider identifies its people alone<br/><small>Scenario</small>"]:::held
  n14["A provider identifies its people<br/><small>Scenario</small>"]:::held
  n15["Deny overrides, played<br/><small>Scenario</small>"]:::held
  n16["Deny unless permit, played<br/><small>Scenario</small>"]:::held
  n17["First applicable, played<br/><small>Scenario</small>"]:::held
  n18["Permit overrides, played<br/><small>Scenario</small>"]:::held
  n19["Permit unless deny, played<br/><small>Scenario</small>"]:::held
  n20["Relations of a model read from its JSON<br/><small>Scenario</small>"]:::held
  n21["Relations follow the model<br/><small>Scenario</small>"]:::held
  n22["The next version<br/><small>Shipment</small>"]:::unknown
  n22 -->|Ships| n0
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | produce | [The library of access](sdlc.md#TheLibrary) · `src` | — | — | **unknown** | 10 December 2026 by claude  |
| 2 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 3 | prove | [The library of access](sdlc.md#TheLibrary) | — | the shipment | **unknown** | 10 December 2026 by claude  |
| 4 | prove | [The root account is made at a deployment](accounts.md#RootMadeAtDeployment) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [The secrets of a deployment](accounts.md#DeploymentSecrets) | **held** |  |
| 5 | prove | [Who calls carries their attributes](admission.md#AttributesOfTheCaller) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Admitted by identity and roles](admission.md#AdmittedByRoles) | **held** |  |
| 6 | prove | [Who calls is checked before the body](admission.md#CheckedBeforeTheBody) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Admitted by identity and roles](admission.md#AdmittedByRoles) | **held** |  |
| 7 | prove | [How rules combine is the product's strategy](combining.md#CombiningChosenByTheProduct) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [How rules combine](combining.md#Combining) | **held** |  |
| 8 | prove | [Relations as Zanzibar keeps them](relations.md#RelationsAsZanzibar) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Relations](relations.md#Relations) | **held** |  |
| 9 | prove | [Played on what a product runs](scenarios.md#PlayedAsAProductRuns) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Accounts on a database in memory](scenarios.md#AccountsInMemory) | **held** |  |
| 10 | prove | [Every algorithm is played](scenarios.md#EachAlgorithmPlayed) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Deny unless permit, where it is played](scenarios.md#DenyUnlessPermitPlayed) | **held** |  |
| 11 | prove | [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging) | **held** |  |
| 12 | prove | [Taken from the libraries](taken.md#TakenFromTheLibraries) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken) | **held** | 7 December 2026 by claude  |
| 13 | prove | [Accounts identify their people](scenarios.md#AccountsIdentifyTheirPeople) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Accounts as records](accounts.md#AccountsAsRecords) | **held** |  |
| 14 | prove | [The root account made at a deployment](scenarios.md#RootAccountPrepared) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Accounts as records](accounts.md#AccountsAsRecords) | **held** |  |
| 15 | prove | [Rules that guard a call](scenarios.md#GuardsDecideTheCall) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Admitted by identity and roles](admission.md#AdmittedByRoles) | **held** |  |
| 16 | prove | [A provider identifies its people alone](scenarios.md#ProviderGivesThePersonAlone) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Admitted by identity and roles](admission.md#AdmittedByRoles) | **held** |  |
| 17 | prove | [A provider identifies its people](scenarios.md#ProviderIdentifiesItsPeople) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Admitted by identity and roles](admission.md#AdmittedByRoles) | **held** |  |
| 18 | prove | [Deny overrides, played](scenarios.md#CombinedDenyOverrides) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Deny overrides](combining.md#DenyOverrides) | **held** |  |
| 19 | prove | [Deny unless permit, played](scenarios.md#CombinedDenyUnlessPermit) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Deny unless permit](combining.md#DenyUnlessPermit) | **held** |  |
| 20 | prove | [First applicable, played](scenarios.md#CombinedFirstApplicable) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [First applicable](combining.md#FirstApplicable) | **held** |  |
| 21 | prove | [Permit overrides, played](scenarios.md#CombinedPermitOverrides) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Permit overrides](combining.md#PermitOverrides) | **held** |  |
| 22 | prove | [Permit unless deny, played](scenarios.md#CombinedPermitUnlessDeny) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Permit unless deny](combining.md#PermitUnlessDeny) | **held** |  |
| 23 | prove | [Relations of a model read from its JSON](scenarios.md#ModelWithoutItsParts) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Relations checked here](relations.md#RelationsHere) | **held** |  |
| 24 | prove | [Relations follow the model](scenarios.md#RelationsFollowTheModel) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Relations checked here](relations.md#RelationsHere) | **held** |  |
| 25 | record | [The next version](sdlc.md#NextVersion) | — | — | **unknown** | 10 December 2026 by claude `evidence/shipments/NextVersion-2026-12-10-28715f9c.json` |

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
| 1 | produce | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) · `../../.github/workflows/access-pull-request.yml` | [A workflow of GitHub Actions](../.trame/ci/docs/github.md#GitHubWorkflow) | — | **held** | 11 December 2026 by claude  |
| 2 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 3 | prove | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | — | the shipment | **held** | 11 December 2026 by claude  |
| 4 | record | [The files that run it elsewhere](sdlc.md#RunnersWritten) | — | — | **held** | 11 December 2026 by claude `evidence/shipments/RunnersWritten-2026-12-11-bbc3057b.json` |

`trame ship RunnersWritten --by <name>`
