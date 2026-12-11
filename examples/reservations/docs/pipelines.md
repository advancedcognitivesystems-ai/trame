# Pipelines

*What trame ship runs for each shipment on 30 October 2026, in order, as the engine computes it: its artefacts produced, the checks a program makes, the obligations to prove, the programs that deploy it, the dossier.*

<a id="IntoMain"></a>

## Into the main branch

> **Into the main branch does not ship yet: 0 of 2 obligations hold.**

For the target main.

Run elsewhere by [The pull requests' workflow](sdlc.md#PullRequestWorkflow), written from this pipeline by trame ship.

```mermaid
flowchart TB
  n0["The service<br/><small>Artefact</small>"]:::unknown
  n1["Into the main branch<br/><small>Shipment</small>"]:::unknown
  n1 -->|Ships| n0
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | produce | [The service](sdlc.md#TheService) · `src` | — | — | **unknown** |  |
| 2 | prove | The foundations (1 problem) | itself | every shipment: no literal in a body, a sound graph | **violated** |  |
| 3 | prove | [The service](sdlc.md#TheService) | — | the shipment | **unknown** |  |
| 4 | record | [Into the main branch](sdlc.md#IntoMain) | — | — | **unknown** |  |

`trame ship IntoMain --by <name>`

<a id="OnThisMachine"></a>

## On this machine

> **On this machine does not ship yet: 38 of 40 obligations hold.**

For the target local; its programs are assembled for [Local](infra.md#Local).

```mermaid
flowchart TB
  n0["The program for a laptop<br/><small>Artefact</small>"]:::unknown
  n1["Reservations API<br/><small>Component</small>"]:::neutral
  n2["Accounts identify their people<br/><small>Scenario</small>"]:::held
  n3["A provider identifies its people<br/><small>Scenario</small>"]:::held
  n4["Who signs in, and what they may read<br/><small>Scenario</small>"]:::held
  n5["Commands are made for each effect<br/><small>Scenario</small>"]:::held
  n6["Every kind of field<br/><small>Scenario</small>"]:::held
  n7["Records kept in SQL<br/><small>Scenario</small>"]:::held
  n8["Each caller kept to their own records<br/><small>Scenario</small>"]:::held
  n9["Records read by their fields, and removed<br/><small>Scenario</small>"]:::held
  n10["Read a reservation<br/><small>Scenario</small>"]:::held
  n11["Records seeded<br/><small>Scenario</small>"]:::held
  n12["Documents kept in the preferences<br/><small>Scenario</small>"]:::held
  n13["What guards a reservation<br/><small>Scenario</small>"]:::held
  n14["Deny overrides, played<br/><small>Scenario</small>"]:::held
  n15["Rules that guard a call<br/><small>Scenario</small>"]:::held
  n16["A provider identifies its people alone<br/><small>Scenario</small>"]:::held
  n17["Cancelling twice refunds only once<br/><small>Scenario</small>"]:::held
  n18["Every reservation is refunded according to the rule<br/><small>Scenario</small>"]:::held
  n19["The root account made at a deployment<br/><small>Scenario</small>"]:::held
  n20["Administered through the API<br/><small>Scenario</small>"]:::held
  n21["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
  n22["Documents without a format<br/><small>Scenario</small>"]:::held
  n23["The language of the documents, written<br/><small>Scenario</small>"]:::held
  n24["The documents, rendered<br/><small>Scenario</small>"]:::held
  n25["What a view may leave out, rendered<br/><small>Scenario</small>"]:::held
  n26["Answers written in their formats<br/><small>Scenario</small>"]:::held
  n27["The storage is prepared<br/><small>Scenario</small>"]:::held
  n28["Relations of a model read from its JSON<br/><small>Scenario</small>"]:::held
  n29["Relations follow the model<br/><small>Scenario</small>"]:::held
  n30["An account<br/><small>Entity</small>"]:::held
  n31["The roles a person holds<br/><small>Entity</small>"]:::held
  n32["A session<br/><small>Entity</small>"]:::held
  n33["A relationship<br/><small>Entity</small>"]:::held
  n34["A support agent's limit<br/><small>Entity</small>"]:::held
  n35["The refund of a cancelled reservation<br/><small>Entity</small>"]:::held
  n36["A reservation<br/><small>Entity</small>"]:::held
  n37["A read writes nothing<br/><small>Architecture rule</small>"]:::held
  n38["Every call to a third party is verified<br/><small>Architecture rule</small>"]:::held
  n39["Utilities do not touch the world<br/><small>Architecture rule</small>"]:::held
  n40["Prepare the root account<br/><small>Entry point</small>"]:::held
  n41["Prepare the storage<br/><small>Entry point</small>"]:::held
  n42["On this machine<br/><small>Shipment</small>"]:::unknown
  n20 -->|Verifies| n40
  n20 -->|Depends on| n40
  n18 -->|Depends on| n36
  n13 -->|Depends on| n36
  n10 -->|Depends on| n36
  n17 -->|Depends on| n36
  n4 -->|Depends on| n36
  n27 -->|Verifies| n41
  n27 -->|Depends on| n41
  n27 -->|Depends on| n36
  n27 -->|Depends on| n35
  n0 -->|Produced by| n1
  n42 -->|Ships| n0
  n42 -->|Deployed by| n41
  n42 -->|Deployed by| n40
  n41 -->|Depends on| n36
  n41 -->|Depends on| n35
  n41 -->|Depends on| n30
  n41 -->|Depends on| n32
  n41 -->|Depends on| n31
  n41 -->|Depends on| n33
  n41 -->|Depends on| n34
  n35 -.->|Depends on| n36
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | produce | [The program for a laptop](sdlc.md#LocalProgram) · `out/local/reservations-api.ts` | [Reservations API](architecture.md#ReservationsApi) | — | **unknown** |  |
| 2 | prove | The foundations (1 problem) | itself | every shipment: no literal in a body, a sound graph | **violated** |  |
| 3 | prove | [The program for a laptop](sdlc.md#LocalProgram) | — | the shipment | **unknown** |  |
| 4 | prove | [Accounts identify their people](../../../libs/access/docs/scenarios.md#AccountsIdentifyTheirPeople) | — | [The code is verified](sdlc.md#CodeVerified) via [The token a request carries](../../../libs/access/docs/identification.md#BearerToken) | **held** |  |
| 5 | prove | [A provider identifies its people](../../../libs/access/docs/scenarios.md#ProviderIdentifiesItsPeople) | — | [The code is verified](sdlc.md#CodeVerified) via [The token a request carries](../../../libs/access/docs/identification.md#BearerToken) | **held** |  |
| 6 | prove | [Who signs in, and what they may read](scenarios.md#SignedInDrivers) | — | [The code is verified](sdlc.md#CodeVerified) via [The token a request carries](../../../libs/access/docs/identification.md#BearerToken) | **held** |  |
| 7 | prove | [Commands are made for each effect](../../../libs/judgment/docs/scenarios.md#CommandsMade) | — | [The code is verified](sdlc.md#CodeVerified) via [Commands](../../../libs/judgment/docs/effects.md#Commands) | **held** |  |
| 8 | prove | [Every kind of field](../../../libs/data/docs/scenarios.md#EveryKindKept) | — | [The code is verified](sdlc.md#CodeVerified) via [SQLite's tables](../../../libs/data/docs/records.md#SqliteTables) | **held** |  |
| 9 | prove | [Records kept in SQL](../../../libs/data/docs/scenarios.md#RecordsKept) | — | [The code is verified](sdlc.md#CodeVerified) via [SQLite's tables](../../../libs/data/docs/records.md#SqliteTables) | **held** |  |
| 10 | prove | [Each caller kept to their own records](../../../libs/data/docs/scenarios.md#RecordsKeptToTheirOwner) | — | [The code is verified](sdlc.md#CodeVerified) via [SQLite's tables](../../../libs/data/docs/records.md#SqliteTables) | **held** |  |
| 11 | prove | [Records read by their fields, and removed](../../../libs/data/docs/scenarios.md#RecordsReadByFields) | — | [The code is verified](sdlc.md#CodeVerified) via [SQLite's tables](../../../libs/data/docs/records.md#SqliteTables) | **held** |  |
| 12 | prove | [Read a reservation](scenarios.md#ReadScenario) | — | [The code is verified](sdlc.md#CodeVerified) via [SQLite's tables](../../../libs/data/docs/records.md#SqliteTables) | **held** |  |
| 13 | prove | [Records seeded](../../../libs/data/docs/scenarios.md#RecordsSeeded) | — | [The code is verified](sdlc.md#CodeVerified) via [The records its entity starts with](../../../libs/data/docs/records.md#SeedOfTheEntity) | **held** |  |
| 14 | prove | [Documents kept in the preferences](../../../libs/data/docs/scenarios.md#DocumentsKept) | — | [The code is verified](sdlc.md#CodeVerified) via [A value of the description it is of](../../../libs/data/docs/documents.md#Conforms) | **held** |  |
| 15 | prove | [What guards a reservation](scenarios.md#GuardedByRules) | — | [The code is verified](sdlc.md#CodeVerified) via [An agent's limit, carried](rules.md#LimitOfAnAgent) | **held** |  |
| 16 | prove | [Deny overrides, played](../../../libs/access/docs/scenarios.md#CombinedDenyOverrides) | — | [The code is verified](sdlc.md#CodeVerified) via [Deny overrides](../../../libs/access/docs/combining.md#DenyOverrides) | **held** |  |
| 17 | prove | [Rules that guard a call](../../../libs/access/docs/scenarios.md#GuardsDecideTheCall) | — | [The code is verified](sdlc.md#CodeVerified) via [Deny overrides](../../../libs/access/docs/combining.md#DenyOverrides) | **held** |  |
| 18 | prove | [A provider identifies its people alone](../../../libs/access/docs/scenarios.md#ProviderGivesThePersonAlone) | — | [The code is verified](sdlc.md#CodeVerified) via [Admitted by identity and roles](../../../libs/access/docs/admission.md#AdmittedByRoles) | **held** |  |
| 19 | prove | [Cancelling twice refunds only once](scenarios.md#RepeatedCancellationScenario) | — | [The code is verified](sdlc.md#CodeVerified) via [Cancellations as records](infra.md#CancellationRecords) | **held** |  |
| 20 | prove | [Every reservation is refunded according to the rule](scenarios.md#ComplianceScenario) | — | [The code is verified](sdlc.md#CodeVerified) via [Refund on cancellation](cancellation.md#Refund) | **held** |  |
| 21 | prove | [The root account made at a deployment](../../../libs/access/docs/scenarios.md#RootAccountPrepared) | — | [The code is verified](sdlc.md#CodeVerified) via [Accounts as records](../../../libs/access/docs/accounts.md#AccountsAsRecords) | **held** |  |
| 22 | prove | [Administered through the API](scenarios.md#AdministeredThroughTheApi) | — | [The code is verified](sdlc.md#CodeVerified) via [Change one's password](api.md#ChangePassword) | **held** |  |
| 23 | prove | [A command's line read, its answer written](../../../std/docs/scenarios.md#LinesReadAnswersWritten) | — | [The code is verified](sdlc.md#CodeVerified) via [A command's line, read](../../../std/docs/tooling.md#CommandLineRead) | **held** |  |
| 24 | prove | [Documents without a format](../../../std/docs/scenarios.md#NoFormatChosen) | — | [The code is verified](sdlc.md#CodeVerified) via [A command's line, read](../../../std/docs/tooling.md#CommandLineRead) | **held** |  |
| 25 | prove | [The language of the documents, written](../../../libs/documents/docs/scenarios.md#LanguageWritten) | — | [The code is verified](sdlc.md#CodeVerified) via [In the language decided](../../../libs/documents/docs/language.md#InTheDecidedLanguage) | **held** |  |
| 26 | prove | [The documents, rendered](../../../libs/documents/docs/scenarios.md#DocumentsRendered) | — | [The code is verified](sdlc.md#CodeVerified) via [Common rendering](../../../libs/documents/docs/rendering.md#Common) | **held** |  |
| 27 | prove | [What a view may leave out, rendered](../../../libs/documents/docs/scenarios.md#VariantsRendered) | — | [The code is verified](sdlc.md#CodeVerified) via [Common rendering](../../../libs/documents/docs/rendering.md#Common) | **held** |  |
| 28 | prove | [Answers written in their formats](../../../libs/documents/docs/scenarios.md#AnswersWritten) | — | [The code is verified](sdlc.md#CodeVerified) via [Documents at a terminal](../../../libs/documents/docs/rendering.md#AnswersAtATerminal) | **held** |  |
| 29 | prove | [The storage is prepared](scenarios.md#StoragePrepared) | — | [The code is verified](sdlc.md#CodeVerified) via [Prepare the storage](sdlc.md#PrepareStorage) | **held** |  |
| 30 | prove | [Relations of a model read from its JSON](../../../libs/access/docs/scenarios.md#ModelWithoutItsParts) | — | [The code is verified](sdlc.md#CodeVerified) via [Relations checked here](../../../libs/access/docs/relations.md#RelationsHere) | **held** |  |
| 31 | prove | [Relations follow the model](../../../libs/access/docs/scenarios.md#RelationsFollowTheModel) | — | [The code is verified](sdlc.md#CodeVerified) via [Relations checked here](../../../libs/access/docs/relations.md#RelationsHere) | **held** |  |
| 32 | prove | [An account](../../../libs/access/docs/accounts.md#Account) | — | [What the service keeps, migrated](sdlc.md#KeptMigrates) | **held** |  |
| 33 | prove | [The roles a person holds](../../../libs/access/docs/accounts.md#Holder) | — | [What the service keeps, migrated](sdlc.md#KeptMigrates) | **held** |  |
| 34 | prove | [A session](../../../libs/access/docs/accounts.md#Session) | — | [What the service keeps, migrated](sdlc.md#KeptMigrates) | **held** |  |
| 35 | prove | [A relationship](../../../libs/access/docs/relations.md#Relationship) | — | [What the service keeps, migrated](sdlc.md#KeptMigrates) | **held** |  |
| 36 | prove | [A support agent's limit](data.md#AgentLimit) | — | [What the service keeps, migrated](sdlc.md#KeptMigrates) | **held** |  |
| 37 | prove | [The refund of a cancelled reservation](data.md#KeptRefund) | — | [What the service keeps, migrated](sdlc.md#KeptMigrates) | **held** |  |
| 38 | prove | [A reservation](data.md#KeptReservation) | — | [What the service keeps, migrated](sdlc.md#KeptMigrates) | **held** |  |
| 39 | prove | [A read writes nothing](architecture.md#ReadWithoutWrite) | — | [The rules hold](sdlc.md#RulesHeld) | **held** |  |
| 40 | prove | [Every call to a third party is verified](architecture.md#ThirdPartiesVerified) | — | [The rules hold](sdlc.md#RulesHeld) | **held** |  |
| 41 | prove | [Utilities do not touch the world](architecture.md#UtilitiesWithoutWorld) | — | [The rules hold](sdlc.md#RulesHeld) | **held** |  |
| 42 | deploy | [Prepare the root account](sdlc.md#PrepareRoot) | itself | — | **held** |  |
| 43 | deploy | [Prepare the storage](sdlc.md#PrepareStorage) | itself | — | **held** |  |
| 44 | record | [On this machine](sdlc.md#OnThisMachine) | — | — | **unknown** |  |

`trame ship OnThisMachine --by <name>`

<a id="Release"></a>

## A release

> **A release does not ship yet: 37 of 45 obligations hold.**

For the target production; its programs are assembled for [Production](infra.md#Production).

```mermaid
flowchart TB
  n0["The program for a laptop<br/><small>Artefact</small>"]:::unknown
  n1["Reservations API<br/><small>Component</small>"]:::neutral
  n2["The program for production<br/><small>Artefact</small>"]:::unknown
  n3["Accounts identify their people<br/><small>Scenario</small>"]:::held
  n4["A provider identifies its people<br/><small>Scenario</small>"]:::held
  n5["Who signs in, and what they may read<br/><small>Scenario</small>"]:::held
  n6["Commands are made for each effect<br/><small>Scenario</small>"]:::held
  n7["PostgreSQL's statements<br/><small>Scenario</small>"]:::held
  n8["Records kept in SQL<br/><small>Scenario</small>"]:::held
  n9["Documents kept in the preferences<br/><small>Scenario</small>"]:::held
  n10["Every kind of field<br/><small>Scenario</small>"]:::held
  n11["Read a reservation<br/><small>Scenario</small>"]:::held
  n12["Each caller kept to their own records<br/><small>Scenario</small>"]:::held
  n13["Records read by their fields, and removed<br/><small>Scenario</small>"]:::held
  n14["What guards a reservation<br/><small>Scenario</small>"]:::held
  n15["Deny overrides, played<br/><small>Scenario</small>"]:::held
  n16["Rules that guard a call<br/><small>Scenario</small>"]:::held
  n17["A provider identifies its people alone<br/><small>Scenario</small>"]:::held
  n18["Cancelling twice refunds only once<br/><small>Scenario</small>"]:::held
  n19["Every reservation is refunded according to the rule<br/><small>Scenario</small>"]:::held
  n20["The root account made at a deployment<br/><small>Scenario</small>"]:::held
  n21["Administered through the API<br/><small>Scenario</small>"]:::held
  n22["An entity is described once<br/><small>Architecture decision</small>"]:::held
  n23["Each caller is kept to their own records<br/><small>Architecture decision</small>"]:::unknown
  n24["The store keeps each caller to their own records<br/><small>Architecture decision</small>"]:::held
  n25["A command that keeps running asks the machine through ports<br/><small>Architecture decision</small>"]:::unknown
  n26["Who calls carries their attributes<br/><small>Architecture decision</small>"]:::held
  n27["How rules combine is the product's strategy<br/><small>Architecture decision</small>"]:::held
  n28["Who calls is checked before the body<br/><small>Architecture decision</small>"]:::held
  n29["Secrets stay out of the graph<br/><small>Architecture decision</small>"]:::unknown
  n30["A cancellation refunds once<br/><small>Architecture decision</small>"]:::held
  n31["On a laptop<br/><small>Check</small>"]:::unknown
  n32["On staging<br/><small>Check</small>"]:::unknown
  n33["What a shipment stores migrates<br/><small>Requirement</small>"]:::held
  n34["Refund on cancellation<br/><small>Requirement</small>"]:::held
  n35["A day ahead, a full refund<br/><small>Requirement</small>"]:::held
  n36["An account<br/><small>Entity</small>"]:::held
  n37["The roles a person holds<br/><small>Entity</small>"]:::held
  n38["A session<br/><small>Entity</small>"]:::held
  n39["A support agent's limit<br/><small>Entity</small>"]:::held
  n40["The refund of a cancelled reservation<br/><small>Entity</small>"]:::held
  n41["A reservation<br/><small>Entity</small>"]:::held
  n42["A read writes nothing<br/><small>Architecture rule</small>"]:::held
  n43["Every call to a third party is verified<br/><small>Architecture rule</small>"]:::held
  n44["Utilities do not touch the world<br/><small>Architecture rule</small>"]:::held
  n45["A release<br/><small>Shipment</small>"]:::unknown
  n35 -->|Constrains| n34
  n30 -->|Applied by| n18
  n19 -->|Verifies| n34
  n19 -->|Depends on| n34
  n19 -->|Depends on| n41
  n14 -->|Depends on| n41
  n11 -->|Depends on| n41
  n18 -->|Depends on| n34
  n18 -->|Depends on| n41
  n5 -->|Depends on| n41
  n0 -->|Produced by| n1
  n31 -->|Checks| n0
  n32 -->|Checks| n2
  n2 -->|Produced by| n1
  n45 -->|Ships| n2
  n45 -->|Ships| n0
  n40 -.->|Depends on| n41
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | produce | [The program for a laptop](sdlc.md#LocalProgram) · `out/local/reservations-api.ts` | [Reservations API](architecture.md#ReservationsApi) | — | **unknown** |  |
| 2 | produce | [The program for production](sdlc.md#ProductionProgram) · `out/production/reservations-api.ts` | [Reservations API](architecture.md#ReservationsApi) | — | **unknown** |  |
| 3 | prove | The foundations (1 problem) | itself | every shipment: no literal in a body, a sound graph | **violated** |  |
| 4 | prove | [The program for a laptop](sdlc.md#LocalProgram) | — | the shipment | **unknown** |  |
| 5 | prove | [The program for production](sdlc.md#ProductionProgram) | — | the shipment | **unknown** |  |
| 6 | prove | [Accounts identify their people](../../../libs/access/docs/scenarios.md#AccountsIdentifyTheirPeople) | — | [The code is verified](sdlc.md#CodeVerified) via [The token a request carries](../../../libs/access/docs/identification.md#BearerToken) | **held** |  |
| 7 | prove | [A provider identifies its people](../../../libs/access/docs/scenarios.md#ProviderIdentifiesItsPeople) | — | [The code is verified](sdlc.md#CodeVerified) via [The token a request carries](../../../libs/access/docs/identification.md#BearerToken) | **held** |  |
| 8 | prove | [Who signs in, and what they may read](scenarios.md#SignedInDrivers) | — | [The code is verified](sdlc.md#CodeVerified) via [The token a request carries](../../../libs/access/docs/identification.md#BearerToken) | **held** |  |
| 9 | prove | [Commands are made for each effect](../../../libs/judgment/docs/scenarios.md#CommandsMade) | — | [The code is verified](sdlc.md#CodeVerified) via [Commands](../../../libs/judgment/docs/effects.md#Commands) | **held** |  |
| 10 | prove | [PostgreSQL's statements](../../../libs/data/docs/scenarios.md#PostgresStatements) | — | [The code is verified](sdlc.md#CodeVerified) via [PostgreSQL's tables](../../../libs/data/docs/records.md#PostgresTables) | **held** |  |
| 11 | prove | [Records kept in SQL](../../../libs/data/docs/scenarios.md#RecordsKept) | — | [The code is verified](sdlc.md#CodeVerified) via [No records to start with](../../../libs/data/docs/records.md#StartEmpty) | **held** |  |
| 12 | prove | [Documents kept in the preferences](../../../libs/data/docs/scenarios.md#DocumentsKept) | — | [The code is verified](sdlc.md#CodeVerified) via [A value of the description it is of](../../../libs/data/docs/documents.md#Conforms) | **held** |  |
| 13 | prove | [Every kind of field](../../../libs/data/docs/scenarios.md#EveryKindKept) | — | [The code is verified](sdlc.md#CodeVerified) via [A value of the description it is of](../../../libs/data/docs/documents.md#Conforms) | **held** |  |
| 14 | prove | [Read a reservation](scenarios.md#ReadScenario) | — | [The code is verified](sdlc.md#CodeVerified) via [A value of the description it is of](../../../libs/data/docs/documents.md#Conforms) | **held** |  |
| 15 | prove | [Each caller kept to their own records](../../../libs/data/docs/scenarios.md#RecordsKeptToTheirOwner) | — | [The code is verified](sdlc.md#CodeVerified) via [Records in SQL](../../../libs/data/docs/records.md#RecordsInSql) | **held** |  |
| 16 | prove | [Records read by their fields, and removed](../../../libs/data/docs/scenarios.md#RecordsReadByFields) | — | [The code is verified](sdlc.md#CodeVerified) via [Records in SQL](../../../libs/data/docs/records.md#RecordsInSql) | **held** |  |
| 17 | prove | [What guards a reservation](scenarios.md#GuardedByRules) | — | [The code is verified](sdlc.md#CodeVerified) via [An agent's limit, carried](rules.md#LimitOfAnAgent) | **held** |  |
| 18 | prove | [Deny overrides, played](../../../libs/access/docs/scenarios.md#CombinedDenyOverrides) | — | [The code is verified](sdlc.md#CodeVerified) via [Deny overrides](../../../libs/access/docs/combining.md#DenyOverrides) | **held** |  |
| 19 | prove | [Rules that guard a call](../../../libs/access/docs/scenarios.md#GuardsDecideTheCall) | — | [The code is verified](sdlc.md#CodeVerified) via [Deny overrides](../../../libs/access/docs/combining.md#DenyOverrides) | **held** |  |
| 20 | prove | [A provider identifies its people alone](../../../libs/access/docs/scenarios.md#ProviderGivesThePersonAlone) | — | [The code is verified](sdlc.md#CodeVerified) via [Admitted by identity and roles](../../../libs/access/docs/admission.md#AdmittedByRoles) | **held** |  |
| 21 | prove | [Cancelling twice refunds only once](scenarios.md#RepeatedCancellationScenario) | — | [The code is verified](sdlc.md#CodeVerified) via [Cancellations as records](infra.md#CancellationRecords) | **held** |  |
| 22 | prove | [Every reservation is refunded according to the rule](scenarios.md#ComplianceScenario) | — | [The code is verified](sdlc.md#CodeVerified) via [Refund on cancellation](cancellation.md#Refund) | **held** |  |
| 23 | prove | [The root account made at a deployment](../../../libs/access/docs/scenarios.md#RootAccountPrepared) | — | [The code is verified](sdlc.md#CodeVerified) via [Accounts as records](../../../libs/access/docs/accounts.md#AccountsAsRecords) | **held** |  |
| 24 | prove | [Administered through the API](scenarios.md#AdministeredThroughTheApi) | — | [The code is verified](sdlc.md#CodeVerified) via [Change one's password](api.md#ChangePassword) | **held** |  |
| 25 | prove | [An entity is described once](../../../libs/data/docs/principles.md#DescribedOnce) | — | [The decisions hold](sdlc.md#DecisionsApplied) via [A value of the description it is of](../../../libs/data/docs/documents.md#Conforms) | **held** |  |
| 26 | prove | [Each caller is kept to their own records](../../../std/docs/access.md#KeptToTheirOwn) | — | [The decisions hold](sdlc.md#DecisionsApplied) via [The caller of the request](../../../std/docs/access.md#CallerOfTheRequest) | **unknown** |  |
| 27 | prove | [The store keeps each caller to their own records](../../../libs/data/docs/records.md#KeptByTheStore) | — | [The decisions hold](sdlc.md#DecisionsApplied) via [Records in SQL](../../../libs/data/docs/records.md#RecordsInSql) | **held** |  |
| 28 | prove | [A command that keeps running asks the machine through ports](../../../std/docs/running.md#RunningThroughPorts) | — | [The decisions hold](sdlc.md#DecisionsApplied) via [The machine's clock](../../../std/docs/running.md#MachineClock) | **unknown** |  |
| 29 | prove | [Who calls carries their attributes](../../../libs/access/docs/admission.md#AttributesOfTheCaller) | — | [The decisions hold](sdlc.md#DecisionsApplied) via [The attributes of who calls](../../../libs/access/docs/attributes.md#SubjectAttributes) | **held** |  |
| 30 | prove | [How rules combine is the product's strategy](../../../libs/access/docs/combining.md#CombiningChosenByTheProduct) | — | [The decisions hold](sdlc.md#DecisionsApplied) via [Deny overrides](../../../libs/access/docs/combining.md#DenyOverrides) | **held** |  |
| 31 | prove | [Who calls is checked before the body](../../../libs/access/docs/admission.md#CheckedBeforeTheBody) | — | [The decisions hold](sdlc.md#DecisionsApplied) via [Admitted by identity and roles](../../../libs/access/docs/admission.md#AdmittedByRoles) | **held** |  |
| 32 | prove | [Secrets stay out of the graph](principles.md#SecretsOutOfTheGraph) | — | [The decisions hold](sdlc.md#DecisionsApplied) via [Real payment provider](infra.md#HttpPayment) | **unknown** |  |
| 33 | prove | [A cancellation refunds once](principles.md#RefundOnce) | — | [The decisions hold](sdlc.md#DecisionsApplied) via [Key of a cancellation's refund](architecture.md#CancellationKey) | **held** |  |
| 34 | prove | [On a laptop](sdlc.md#OnALaptop) | by hand, signed by [The operators](sdlc.md#Operators) | [Every check is signed](sdlc.md#EveryCheck) via [The program for a laptop](sdlc.md#LocalProgram) | **unknown** |  |
| 35 | prove | [On staging](sdlc.md#OnStaging) | by hand, signed by [The operators](sdlc.md#Operators) | [Every check is signed](sdlc.md#EveryCheck) via [The program for production](sdlc.md#ProductionProgram) | **unknown** |  |
| 36 | prove | [What a shipment stores migrates](../../../libs/data/docs/obligations.md#Migrated) | — | [The requirements of the goal hold](sdlc.md#GoalServed) via [PostgreSQL's dialect](../../../libs/data/docs/sql.md#PostgresSql) | **held** |  |
| 37 | prove | [Refund on cancellation](cancellation.md#Refund) | — | [The requirements of the goal hold](sdlc.md#GoalServed) via [A support agent's limit](data.md#AgentLimit) | **held** |  |
| 38 | prove | [A day ahead, a full refund](consumer.md#FullRefundAhead) | — | [The requirements of the goal hold](sdlc.md#GoalServed) via [A support agent's limit](data.md#AgentLimit) | **held** |  |
| 39 | prove | [An account](../../../libs/access/docs/accounts.md#Account) | — | [What the service keeps, migrated](sdlc.md#KeptMigrates) | **held** |  |
| 40 | prove | [The roles a person holds](../../../libs/access/docs/accounts.md#Holder) | — | [What the service keeps, migrated](sdlc.md#KeptMigrates) | **held** |  |
| 41 | prove | [A session](../../../libs/access/docs/accounts.md#Session) | — | [What the service keeps, migrated](sdlc.md#KeptMigrates) | **held** |  |
| 42 | prove | [A support agent's limit](data.md#AgentLimit) | — | [What the service keeps, migrated](sdlc.md#KeptMigrates) | **held** |  |
| 43 | prove | [The refund of a cancelled reservation](data.md#KeptRefund) | — | [What the service keeps, migrated](sdlc.md#KeptMigrates) | **held** |  |
| 44 | prove | [A reservation](data.md#KeptReservation) | — | [What the service keeps, migrated](sdlc.md#KeptMigrates) | **held** |  |
| 45 | prove | [A read writes nothing](architecture.md#ReadWithoutWrite) | — | [The rules hold](sdlc.md#RulesHeld) | **held** |  |
| 46 | prove | [Every call to a third party is verified](architecture.md#ThirdPartiesVerified) | — | [The rules hold](sdlc.md#RulesHeld) | **held** |  |
| 47 | prove | [Utilities do not touch the world](architecture.md#UtilitiesWithoutWorld) | — | [The rules hold](sdlc.md#RulesHeld) | **held** |  |
| 48 | record | [A release](sdlc.md#Release) | — | — | **unknown** |  |

`trame ship Release --by <name>`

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
| 1 | produce | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) · `../../.github/workflows/reservations-pull-request.yml` | [A workflow of GitHub Actions](../../../ci/releases/0.13.0/docs/github.md#GitHubWorkflow) | — | **unknown** |  |
| 2 | prove | The foundations (1 problem) | itself | every shipment: no literal in a body, a sound graph | **violated** |  |
| 3 | prove | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | — | the shipment | **unknown** |  |
| 4 | record | [The files that run it elsewhere](sdlc.md#RunnersWritten) | — | — | **unknown** |  |

`trame ship RunnersWritten --by <name>`
