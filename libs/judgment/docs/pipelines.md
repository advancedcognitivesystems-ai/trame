# Pipelines

*What trame ship runs for each shipment on 17 December 2026, in order, as the engine computes it: its artefacts produced, the checks a program makes, the obligations to prove, the programs that deploy it, the dossier.*

<a id="NextVersion"></a>

## The next version

> **The next version does not ship yet: 23 of 24 obligations hold.**

For the target version.

Run elsewhere by [The pull requests' workflow](sdlc.md#PullRequestWorkflow), written from this pipeline by trame ship.

```mermaid
flowchart TB
  n0["The judgment<br/><small>Artefact</small>"]:::unknown
  n1["Commands are made for each effect<br/><small>Scenario</small>"]:::held
  n2["Judged as the language says<br/><small>Scenario</small>"]:::held
  n3["Judged strictly<br/><small>Scenario</small>"]:::held
  n4["A project judges harder than the language, never softer<br/><small>Architecture decision</small>"]:::held
  n5["An entry point says who may call it<br/><small>Architecture decision</small>"]:::held
  n6["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
  n7["The decisions a shipment applies hold<br/><small>Requirement</small>"]:::held
  n8["The artefacts a shipment ships are checked<br/><small>Requirement</small>"]:::held
  n9["Who calls a shipment's programs is identified<br/><small>Requirement</small>"]:::held
  n10["Whether a project publishes a part<br/><small>Requirement</small>"]:::held
  n11["The artefacts a shipment ships were shipped first by those that precede it<br/><small>Requirement</small>"]:::held
  n12["What people decided is published<br/><small>Requirement</small>"]:::held
  n13["The data a shipment carries is reviewed<br/><small>Requirement</small>"]:::held
  n14["The project's rules hold<br/><small>Requirement</small>"]:::held
  n15["The packages a shipment uses are safe<br/><small>Requirement</small>"]:::held
  n16["The product a shipment serves holds<br/><small>Requirement</small>"]:::held
  n17["The code a shipment ships is verified<br/><small>Requirement</small>"]:::held
  n18["As many links as asked<br/><small>Requirement</small>"]:::held
  n19["A node never reaches what it must not<br/><small>Requirement</small>"]:::held
  n20["A node reaches what it must<br/><small>Requirement</small>"]:::held
  n21["Effects a node may not have<br/><small>Requirement</small>"]:::held
  n22["Words of a vocabulary<br/><small>Requirement</small>"]:::held
  n23["The next version<br/><small>Shipment</small>"]:::unknown
  n12 -->|Depends on| n10
  n5 -->|Applied by| n9
  n23 -->|Ships| n0
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | produce | [The judgment](sdlc.md#TheLibrary) · `src` | — | — | **unknown** | 16 December 2026 by claude  |
| 2 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 3 | prove | [The judgment](sdlc.md#TheLibrary) | — | the shipment | **unknown** | 16 December 2026 by claude  |
| 4 | prove | [Commands are made for each effect](scenarios.md#CommandsMade) | — | [Its code verified](sdlc.md#CodeVerified) via [Commands](effects.md#Commands) | **held** |  |
| 5 | prove | [Judged as the language says](scenarios.md#JudgedAsTheLanguage) | — | [Its code verified](sdlc.md#CodeVerified) via [As the language says](hardening.md#AsTheLanguageSays) | **held** |  |
| 6 | prove | [Judged strictly](scenarios.md#JudgedStrictly) | — | [Its code verified](sdlc.md#CodeVerified) via [Every warning an error](hardening.md#EveryWarning) | **held** |  |
| 7 | prove | [A project judges harder than the language, never softer](hardening.md#HarderNeverSofter) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [As the language says](hardening.md#AsTheLanguageSays) | **held** |  |
| 8 | prove | [An entry point says who may call it](obligations.md#SaysItsAudience) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Who calls a shipment's programs is identified](obligations.md#Identified) | **held** |  |
| 9 | prove | [How the library's scenarios run](scenarios.md#HowTheScenariosRun) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Judged as the language says](scenarios.md#LanguageJudgment) | **held** |  |
| 10 | prove | [The decisions a shipment applies hold](obligations.md#Applied) | — | [Its requirements held](sdlc.md#RequirementsServed) | **held** |  |
| 11 | prove | [The artefacts a shipment ships are checked](obligations.md#Checked) | — | [Its requirements held](sdlc.md#RequirementsServed) via [The decisions a shipment applies hold](obligations.md#Applied) | **held** |  |
| 12 | prove | [Who calls a shipment's programs is identified](obligations.md#Identified) | — | [Its requirements held](sdlc.md#RequirementsServed) via [The decisions a shipment applies hold](obligations.md#Applied) | **held** |  |
| 13 | prove | [Whether a project publishes a part](obligations.md#PartPublished) | — | [Its requirements held](sdlc.md#RequirementsServed) via [The decisions a shipment applies hold](obligations.md#Applied) | **held** |  |
| 14 | prove | [The artefacts a shipment ships were shipped first by those that precede it](obligations.md#Preceded) | — | [Its requirements held](sdlc.md#RequirementsServed) via [The decisions a shipment applies hold](obligations.md#Applied) | **held** |  |
| 15 | prove | [What people decided is published](obligations.md#Published) | — | [Its requirements held](sdlc.md#RequirementsServed) via [The decisions a shipment applies hold](obligations.md#Applied) | **held** |  |
| 16 | prove | [The data a shipment carries is reviewed](obligations.md#Reviewed) | — | [Its requirements held](sdlc.md#RequirementsServed) via [The decisions a shipment applies hold](obligations.md#Applied) | **held** |  |
| 17 | prove | [The project's rules hold](obligations.md#Ruled) | — | [Its requirements held](sdlc.md#RequirementsServed) via [The decisions a shipment applies hold](obligations.md#Applied) | **held** |  |
| 18 | prove | [The packages a shipment uses are safe](obligations.md#Safe) | — | [Its requirements held](sdlc.md#RequirementsServed) via [The decisions a shipment applies hold](obligations.md#Applied) | **held** |  |
| 19 | prove | [The product a shipment serves holds](obligations.md#Served) | — | [Its requirements held](sdlc.md#RequirementsServed) via [The decisions a shipment applies hold](obligations.md#Applied) | **held** |  |
| 20 | prove | [The code a shipment ships is verified](obligations.md#Verified) | — | [Its requirements held](sdlc.md#RequirementsServed) via [The decisions a shipment applies hold](obligations.md#Applied) | **held** |  |
| 21 | prove | [As many links as asked](rules.md#Linked) | — | [Its requirements held](sdlc.md#RequirementsServed) via [The decisions a shipment applies hold](obligations.md#Applied) | **held** |  |
| 22 | prove | [A node never reaches what it must not](rules.md#NeverReaches) | — | [Its requirements held](sdlc.md#RequirementsServed) via [The decisions a shipment applies hold](obligations.md#Applied) | **held** |  |
| 23 | prove | [A node reaches what it must](rules.md#Reaches) | — | [Its requirements held](sdlc.md#RequirementsServed) via [The decisions a shipment applies hold](obligations.md#Applied) | **held** |  |
| 24 | prove | [Effects a node may not have](rules.md#WithoutEffects) | — | [Its requirements held](sdlc.md#RequirementsServed) via [The decisions a shipment applies hold](obligations.md#Applied) | **held** |  |
| 25 | prove | [Words of a vocabulary](rules.md#WordsOf) | — | [Its requirements held](sdlc.md#RequirementsServed) via [The decisions a shipment applies hold](obligations.md#Applied) | **held** |  |
| 26 | record | [The next version](sdlc.md#NextVersion) | — | — | **unknown** | 16 December 2026 by claude `evidence/shipments/NextVersion-2026-12-16-5ba031d3.json` |

`trame ship NextVersion --by <name>`

<a id="OnNpm"></a>

## On npm

> **On npm does not ship yet: 1 of 2 obligations holds.**

For the target npm; its programs are assembled for [Local](taken.md#Local).

Run elsewhere by [The npm workflow](sdlc.md#NpmWorkflow), written from this pipeline by trame ship.

```mermaid
flowchart TB
  n0["The judgment<br/><small>Artefact</small>"]:::unknown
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
| 1 | produce | [The judgment](sdlc.md#TheLibrary) · `src` | — | — | **unknown** | 16 December 2026 by claude  |
| 2 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 3 | prove | [The judgment](sdlc.md#TheLibrary) | — | the shipment | **unknown** | 16 December 2026 by claude  |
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
| 1 | produce | [The npm workflow](sdlc.md#NpmWorkflow) · `../../.github/workflows/judgment-npm.yml` | [A workflow of GitHub Actions](../.trame/ci/docs/github.md#GitHubWorkflow) | — | **unknown** | 16 December 2026 by claude  |
| 2 | produce | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) · `../../.github/workflows/judgment-pull-request.yml` | [A workflow of GitHub Actions](../.trame/ci/docs/github.md#GitHubWorkflow) | — | **unknown** | 16 December 2026 by claude  |
| 3 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 4 | prove | [The npm workflow](sdlc.md#NpmWorkflow) | — | the shipment | **unknown** | 16 December 2026 by claude  |
| 5 | prove | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | — | the shipment | **unknown** | 16 December 2026 by claude  |
| 6 | record | [The files that run it elsewhere](sdlc.md#RunnersWritten) | — | — | **unknown** | 16 December 2026 by claude `evidence/shipments/RunnersWritten-2026-12-16-9c706820.json` |

`trame ship RunnersWritten --by <name>`
