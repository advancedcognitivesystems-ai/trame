# Pipelines

*What trame ship runs for each shipment on 8 December 2026, in order, as the engine computes it: its artefacts produced, the checks a program makes, the obligations to prove, the programs that deploy it, the dossier.*

<a id="NextVersion"></a>

## The next version

> **The next version does not ship yet: 26 of 27 obligations hold.**

For the target version.

Run elsewhere by [The pull requests' workflow](sdlc.md#PullRequestWorkflow), written from this pipeline by trame ship.

```mermaid
flowchart TB
  n0["The judgment<br/><small>Artefact</small>"]:::unknown
  n1["Commands are made for each effect<br/><small>Scenario</small>"]:::held
  n2["Judged as the language says<br/><small>Scenario</small>"]:::held
  n3["Judged strictly<br/><small>Scenario</small>"]:::held
  n4["A record holds its seal<br/><small>Scenario</small>"]:::held
  n5["A project judges harder than the language, never softer<br/><small>Architecture decision</small>"]:::held
  n6["An entry point says who may call it<br/><small>Architecture decision</small>"]:::held
  n7["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
  n8["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
  n9["A record is sealed with what it says<br/><small>Architecture decision</small>"]:::held
  n10["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  n11["The decisions a shipment applies hold<br/><small>Requirement</small>"]:::held
  n12["The artefacts a shipment ships are checked<br/><small>Requirement</small>"]:::held
  n13["Who calls a shipment's programs is identified<br/><small>Requirement</small>"]:::held
  n14["The artefacts a shipment ships were shipped first by those that precede it<br/><small>Requirement</small>"]:::held
  n15["What people decided is published<br/><small>Requirement</small>"]:::held
  n16["The data a shipment carries is reviewed<br/><small>Requirement</small>"]:::held
  n17["The project's rules hold<br/><small>Requirement</small>"]:::held
  n18["The packages a shipment uses are safe<br/><small>Requirement</small>"]:::held
  n19["The product a shipment serves holds<br/><small>Requirement</small>"]:::held
  n20["The code a shipment ships is verified<br/><small>Requirement</small>"]:::held
  n21["As many links as asked<br/><small>Requirement</small>"]:::held
  n22["A node never reaches what it must not<br/><small>Requirement</small>"]:::held
  n23["A node reaches what it must<br/><small>Requirement</small>"]:::held
  n24["Effects a node may not have<br/><small>Requirement</small>"]:::held
  n25["Words of a vocabulary<br/><small>Requirement</small>"]:::held
  n26["The next version<br/><small>Shipment</small>"]:::unknown
  n26 -->|Ships| n0
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | produce | [The judgment](sdlc.md#TheLibrary) · `src` | — | — | **unknown** | 7 December 2026 by claude  |
| 2 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 3 | prove | [The judgment](sdlc.md#TheLibrary) | — | the shipment | **unknown** | 7 December 2026 by claude  |
| 4 | prove | [Commands are made for each effect](scenarios.md#CommandsMade) | — | [Its code verified](sdlc.md#CodeVerified) via [Commands](effects.md#Commands) | **held** |  |
| 5 | prove | [Judged as the language says](scenarios.md#JudgedAsTheLanguage) | — | [Its code verified](sdlc.md#CodeVerified) via [As the language says](hardening.md#AsTheLanguageSays) | **held** |  |
| 6 | prove | [Judged strictly](scenarios.md#JudgedStrictly) | — | [Its code verified](sdlc.md#CodeVerified) via [Every warning an error](hardening.md#EveryWarning) | **held** |  |
| 7 | prove | [A record holds its seal](scenarios.md#RecordsSealed) | — | [Its code verified](sdlc.md#CodeVerified) via [Attribution](seals.md#Attribution) | **held** |  |
| 8 | prove | [A project judges harder than the language, never softer](hardening.md#HarderNeverSofter) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [As the language says](hardening.md#AsTheLanguageSays) | **held** |  |
| 9 | prove | [An entry point says who may call it](../.trame/std/docs/access.md#SaysItsAudience) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Who calls a shipment's programs is identified](obligations.md#Identified) | **held** |  |
| 10 | prove | [How the library's scenarios run](scenarios.md#HowTheScenariosRun) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Judged as the language says](scenarios.md#LanguageJudgment) | **held** |  |
| 11 | prove | [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging) | **held** |  |
| 12 | prove | [A record is sealed with what it says](seals.md#SealedWithWhatItSays) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Attribution](seals.md#Attribution) | **held** |  |
| 13 | prove | [Taken from the libraries](taken.md#TakenFromTheLibraries) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken) | **held** | 1 December 2026 by claude  |
| 14 | prove | [The decisions a shipment applies hold](obligations.md#Applied) | — | [Its requirements held](sdlc.md#RequirementsServed) | **held** |  |
| 15 | prove | [The artefacts a shipment ships are checked](obligations.md#Checked) | — | [Its requirements held](sdlc.md#RequirementsServed) via [The decisions a shipment applies hold](obligations.md#Applied) | **held** |  |
| 16 | prove | [Who calls a shipment's programs is identified](obligations.md#Identified) | — | [Its requirements held](sdlc.md#RequirementsServed) via [The decisions a shipment applies hold](obligations.md#Applied) | **held** |  |
| 17 | prove | [The artefacts a shipment ships were shipped first by those that precede it](obligations.md#Preceded) | — | [Its requirements held](sdlc.md#RequirementsServed) via [The decisions a shipment applies hold](obligations.md#Applied) | **held** |  |
| 18 | prove | [What people decided is published](obligations.md#Published) | — | [Its requirements held](sdlc.md#RequirementsServed) via [The decisions a shipment applies hold](obligations.md#Applied) | **held** |  |
| 19 | prove | [The data a shipment carries is reviewed](obligations.md#Reviewed) | — | [Its requirements held](sdlc.md#RequirementsServed) via [The decisions a shipment applies hold](obligations.md#Applied) | **held** |  |
| 20 | prove | [The project's rules hold](obligations.md#Ruled) | — | [Its requirements held](sdlc.md#RequirementsServed) via [The decisions a shipment applies hold](obligations.md#Applied) | **held** |  |
| 21 | prove | [The packages a shipment uses are safe](obligations.md#Safe) | — | [Its requirements held](sdlc.md#RequirementsServed) via [The decisions a shipment applies hold](obligations.md#Applied) | **held** |  |
| 22 | prove | [The product a shipment serves holds](obligations.md#Served) | — | [Its requirements held](sdlc.md#RequirementsServed) via [The decisions a shipment applies hold](obligations.md#Applied) | **held** |  |
| 23 | prove | [The code a shipment ships is verified](obligations.md#Verified) | — | [Its requirements held](sdlc.md#RequirementsServed) via [The decisions a shipment applies hold](obligations.md#Applied) | **held** |  |
| 24 | prove | [As many links as asked](rules.md#Linked) | — | [Its requirements held](sdlc.md#RequirementsServed) via [The decisions a shipment applies hold](obligations.md#Applied) | **held** |  |
| 25 | prove | [A node never reaches what it must not](rules.md#NeverReaches) | — | [Its requirements held](sdlc.md#RequirementsServed) via [The decisions a shipment applies hold](obligations.md#Applied) | **held** |  |
| 26 | prove | [A node reaches what it must](rules.md#Reaches) | — | [Its requirements held](sdlc.md#RequirementsServed) via [The decisions a shipment applies hold](obligations.md#Applied) | **held** |  |
| 27 | prove | [Effects a node may not have](rules.md#WithoutEffects) | — | [Its requirements held](sdlc.md#RequirementsServed) via [The decisions a shipment applies hold](obligations.md#Applied) | **held** |  |
| 28 | prove | [Words of a vocabulary](rules.md#WordsOf) | — | [Its requirements held](sdlc.md#RequirementsServed) via [The decisions a shipment applies hold](obligations.md#Applied) | **held** |  |
| 29 | record | [The next version](sdlc.md#NextVersion) | — | — | **unknown** | 7 December 2026 by claude `evidence/shipments/NextVersion-2026-12-07-721de607.json` |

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
| 1 | produce | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) · `../../.github/workflows/judgment-pull-request.yml` | [A workflow of GitHub Actions](../.trame/ci/docs/github.md#GitHubWorkflow) | — | **unknown** | 7 December 2026 by claude  |
| 2 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 3 | prove | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | — | the shipment | **unknown** | 7 December 2026 by claude  |
| 4 | record | [The files that run it elsewhere](sdlc.md#RunnersWritten) | — | — | **unknown** | 7 December 2026 by claude `evidence/shipments/RunnersWritten-2026-12-07-5eddbeb4.json` |

`trame ship RunnersWritten --by <name>`
