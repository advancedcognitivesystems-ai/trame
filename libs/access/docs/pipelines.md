# Pipelines

*What trame ship runs for each shipment on 17 December 2026, in order, as the engine computes it: its artefacts produced, the checks a program makes, the obligations to prove, the programs that deploy it, the dossier.*

<a id="NextVersion"></a>

## The next version

> **The next version does not ship yet: 20 of 21 obligations hold.**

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
  n8["Accounts identify their people<br/><small>Scenario</small>"]:::held
  n9["The root account made at a deployment<br/><small>Scenario</small>"]:::held
  n10["Rules that guard a call<br/><small>Scenario</small>"]:::held
  n11["A provider identifies its people alone<br/><small>Scenario</small>"]:::held
  n12["A provider identifies its people<br/><small>Scenario</small>"]:::held
  n13["Deny overrides, played<br/><small>Scenario</small>"]:::held
  n14["Deny unless permit, played<br/><small>Scenario</small>"]:::held
  n15["First applicable, played<br/><small>Scenario</small>"]:::held
  n16["Permit overrides, played<br/><small>Scenario</small>"]:::held
  n17["Permit unless deny, played<br/><small>Scenario</small>"]:::held
  n18["Relations of a model read from its JSON<br/><small>Scenario</small>"]:::held
  n19["Relations follow the model<br/><small>Scenario</small>"]:::held
  n20["The next version<br/><small>Shipment</small>"]:::unknown
  n20 -->|Ships| n0
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | produce | [The library of access](sdlc.md#TheLibrary) · `src` | — | — | **unknown** | 16 December 2026 by claude  |
| 2 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 3 | prove | [The library of access](sdlc.md#TheLibrary) | — | the shipment | **unknown** | 16 December 2026 by claude  |
| 4 | prove | [The root account is made at a deployment](accounts.md#RootMadeAtDeployment) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [The secrets of a deployment](accounts.md#DeploymentSecrets) | **held** |  |
| 5 | prove | [Who calls carries their attributes](admission.md#AttributesOfTheCaller) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Admitted by identity and roles](admission.md#AdmittedByRoles) | **held** |  |
| 6 | prove | [Who calls is checked before the body](admission.md#CheckedBeforeTheBody) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Admitted by identity and roles](admission.md#AdmittedByRoles) | **held** |  |
| 7 | prove | [How rules combine is the product's strategy](combining.md#CombiningChosenByTheProduct) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [How rules combine](combining.md#Combining) | **held** |  |
| 8 | prove | [Relations as Zanzibar keeps them](relations.md#RelationsAsZanzibar) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Relations](relations.md#Relations) | **held** |  |
| 9 | prove | [Played on what a product runs](scenarios.md#PlayedAsAProductRuns) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Accounts on a database in memory](scenarios.md#AccountsInMemory) | **held** |  |
| 10 | prove | [Every algorithm is played](scenarios.md#EachAlgorithmPlayed) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Deny unless permit, where it is played](scenarios.md#DenyUnlessPermitPlayed) | **held** |  |
| 11 | prove | [Accounts identify their people](scenarios.md#AccountsIdentifyTheirPeople) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Accounts as records](accounts.md#AccountsAsRecords) | **held** |  |
| 12 | prove | [The root account made at a deployment](scenarios.md#RootAccountPrepared) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Accounts as records](accounts.md#AccountsAsRecords) | **held** |  |
| 13 | prove | [Rules that guard a call](scenarios.md#GuardsDecideTheCall) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Admitted by identity and roles](admission.md#AdmittedByRoles) | **held** |  |
| 14 | prove | [A provider identifies its people alone](scenarios.md#ProviderGivesThePersonAlone) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Admitted by identity and roles](admission.md#AdmittedByRoles) | **held** |  |
| 15 | prove | [A provider identifies its people](scenarios.md#ProviderIdentifiesItsPeople) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Admitted by identity and roles](admission.md#AdmittedByRoles) | **held** |  |
| 16 | prove | [Deny overrides, played](scenarios.md#CombinedDenyOverrides) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Deny overrides](combining.md#DenyOverrides) | **held** |  |
| 17 | prove | [Deny unless permit, played](scenarios.md#CombinedDenyUnlessPermit) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Deny unless permit](combining.md#DenyUnlessPermit) | **held** |  |
| 18 | prove | [First applicable, played](scenarios.md#CombinedFirstApplicable) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [First applicable](combining.md#FirstApplicable) | **held** |  |
| 19 | prove | [Permit overrides, played](scenarios.md#CombinedPermitOverrides) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Permit overrides](combining.md#PermitOverrides) | **held** |  |
| 20 | prove | [Permit unless deny, played](scenarios.md#CombinedPermitUnlessDeny) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Permit unless deny](combining.md#PermitUnlessDeny) | **held** |  |
| 21 | prove | [Relations of a model read from its JSON](scenarios.md#ModelWithoutItsParts) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Relations checked here](relations.md#RelationsHere) | **held** |  |
| 22 | prove | [Relations follow the model](scenarios.md#RelationsFollowTheModel) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Relations checked here](relations.md#RelationsHere) | **held** |  |
| 23 | record | [The next version](sdlc.md#NextVersion) | — | — | **unknown** | 16 December 2026 by claude `evidence/shipments/NextVersion-2026-12-16-ee52fc79.json` |

`trame ship NextVersion --by <name>`

<a id="OnNpm"></a>

## On npm

> **On npm does not ship yet: 1 of 2 obligations holds.**

For the target npm; its programs are assembled for [Local](taken.md#Local).

Run elsewhere by [The npm workflow](sdlc.md#NpmWorkflow), written from this pipeline by trame ship.

```mermaid
flowchart TB
  n0["The library of access<br/><small>Artefact</small>"]:::unknown
  n1["Published on npm<br/><small>Entry point</small>"]:::held
  n2["On npm<br/><small>Shipment</small>"]:::unknown
  n2 -->|Ships| n0
  n2 -->|Deployed by| n1
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | produce | [The library of access](sdlc.md#TheLibrary) · `src` | — | — | **unknown** | 16 December 2026 by claude  |
| 2 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 3 | prove | [The library of access](sdlc.md#TheLibrary) | — | the shipment | **unknown** | 16 December 2026 by claude  |
| 4 | deploy | [Published on npm](../.trame/npm/docs/publication.md#PublishOnNpm) | itself | — | **held** |  |
| 5 | record | [On npm](sdlc.md#OnNpm) | — | — | **unknown** |  |

`trame ship OnNpm --by <name>`

<a id="RunnersWritten"></a>

## The files that run it elsewhere

> **The files that run it elsewhere does not ship yet: 1 of 3 obligations holds.**

For the target repository.

```mermaid
flowchart TB
  n0["The npm workflow<br/><small>Artefact</small>"]:::unknown
  n1["A workflow of GitHub Actions<br/><small>Syntax element</small>"]:::held
  n2["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
  n3["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
  n0 -->|Produced by| n1
  n2 -->|Produced by| n1
  n3 -->|Ships| n2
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
| 1 | produce | [The npm workflow](sdlc.md#NpmWorkflow) · `../../.github/workflows/access-npm.yml` | [A workflow of GitHub Actions](../.trame/ci/docs/github.md#GitHubWorkflow) | — | **unknown** | 16 December 2026 by claude  |
| 2 | produce | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) · `../../.github/workflows/access-pull-request.yml` | [A workflow of GitHub Actions](../.trame/ci/docs/github.md#GitHubWorkflow) | — | **unknown** | 16 December 2026 by claude  |
| 3 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 4 | prove | [The npm workflow](sdlc.md#NpmWorkflow) | — | the shipment | **unknown** | 16 December 2026 by claude  |
| 5 | prove | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | — | the shipment | **unknown** | 16 December 2026 by claude  |
| 6 | record | [The files that run it elsewhere](sdlc.md#RunnersWritten) | — | — | **unknown** | 16 December 2026 by claude `evidence/shipments/RunnersWritten-2026-12-16-1389b5e4.json` |

`trame ship RunnersWritten --by <name>`
