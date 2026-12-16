# Pipelines

*What trame ship runs for each shipment on 16 December 2026, in order, as the engine computes it: its artefacts produced, the checks a program makes, the obligations to prove, the programs that deploy it, the dossier.*

<a id="NextVersion"></a>

## The next version

> **The next version does not ship yet: 16 of 17 obligations hold.**

For the target version.

Run elsewhere by [The pull requests' workflow](sdlc.md#PullRequestWorkflow), written from this pipeline by trame ship.

```mermaid
flowchart TB
  n0["The renderers of documents<br/><small>Artefact</small>"]:::unknown
  n1["The explorer of a large graph<br/><small>Scenario</small>"]:::held
  n2["What a view may leave out, rendered<br/><small>Scenario</small>"]:::held
  n3["The language of the documents, written<br/><small>Scenario</small>"]:::held
  n4["A page exported<br/><small>Scenario</small>"]:::held
  n5["A page made<br/><small>Scenario</small>"]:::held
  n6["trame dev serves the page<br/><small>Scenario</small>"]:::held
  n7["Answers written in their formats<br/><small>Scenario</small>"]:::held
  n8["The documents, rendered<br/><small>Scenario</small>"]:::held
  n9["A payload of the graph<br/><small>Scenario</small>"]:::held
  n10["The documents in the page<br/><small>Scenario</small>"]:::held
  n11["The page is assembled<br/><small>Architecture decision</small>"]:::held
  n12["The documents speak the views' language<br/><small>Architecture decision</small>"]:::held
  n13["A style sheet writes no value<br/><small>Architecture decision</small>"]:::held
  n14["One renderer, its syntax a choice<br/><small>Architecture decision</small>"]:::held
  n15["The scenarios render as a project does<br/><small>Architecture decision</small>"]:::held
  n16["The next version<br/><small>Shipment</small>"]:::unknown
  n16 -->|Ships| n0
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | produce | [The renderers of documents](sdlc.md#TheLibrary) · `src` | — | — | **unknown** | 16 December 2026 by claude  |
| 2 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 3 | prove | [The renderers of documents](sdlc.md#TheLibrary) | — | the shipment | **unknown** | 16 December 2026 by claude  |
| 4 | prove | [The explorer of a large graph](scenarios.md#TheExplorerDraws) | — | [Its code verified](sdlc.md#CodeVerified) via [Explorer of a graph](browser.md#ExplorerFigures) | **held** |  |
| 5 | prove | [What a view may leave out, rendered](scenarios.md#VariantsRendered) | — | [Its code verified](sdlc.md#CodeVerified) via [Explorer of a graph](browser.md#ExplorerFigures) | **held** |  |
| 6 | prove | [The language of the documents, written](scenarios.md#LanguageWritten) | — | [Its code verified](sdlc.md#CodeVerified) via [Dates](language.md#Dates) | **held** |  |
| 7 | prove | [A page exported](../.trame/commands/docs/scenarios.md#PageExported) | — | [Its code verified](sdlc.md#CodeVerified) via [gzip, in base64](page.md#GzipInBase64) | **held** |  |
| 8 | prove | [A page made](scenarios.md#ThePageIsMade) | — | [Its code verified](sdlc.md#CodeVerified) via [Page](page.md#Page) | **held** |  |
| 9 | prove | [trame dev serves the page](../.trame/commands/docs/scenarios.md#DevServesThePage) | — | [Its code verified](sdlc.md#CodeVerified) via [Style sheets beside the library](page.md#SheetsBesideTheLibrary) | **held** |  |
| 10 | prove | [Answers written in their formats](scenarios.md#AnswersWritten) | — | [Its code verified](sdlc.md#CodeVerified) via [Documents at a terminal](rendering.md#AnswersAtATerminal) | **held** |  |
| 11 | prove | [The documents, rendered](scenarios.md#DocumentsRendered) | — | [Its code verified](sdlc.md#CodeVerified) via [Common rendering](rendering.md#Common) | **held** |  |
| 12 | prove | [A payload of the graph](../.trame/commands/docs/scenarios.md#PayloadOfTheSmallProject) | — | [Its code verified](sdlc.md#CodeVerified) via [HTML writer](rendering.md#HtmlSyntax) | **held** |  |
| 13 | prove | [The documents in the page](scenarios.md#DocumentsInThePage) | — | [Its code verified](sdlc.md#CodeVerified) via [HTML writer](rendering.md#HtmlSyntax) | **held** |  |
| 14 | prove | [The page is assembled](browser.md#ThePageIsAssembled) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Explorer of a graph](browser.md#ExplorerFigures) | **held** |  |
| 15 | prove | [The documents speak the views' language](language.md#TheViewsLanguage) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Dates](language.md#Dates) | **held** |  |
| 16 | prove | [A style sheet writes no value](page.md#StyleThroughVariables) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Rules of a narrow screen](page.md#NarrowScreenRule) | **held** |  |
| 17 | prove | [One renderer, its syntax a choice](rendering.md#OneRendererManySyntaxes) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Rendering of the files](rendering.md#FileRendering) | **held** |  |
| 18 | prove | [The scenarios render as a project does](scenarios.md#HowTheScenariosRender) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Figures in Mermaid](scenarios.md#FiguresInMermaid) | **held** | 16 December 2026 by claude  |
| 19 | record | [The next version](sdlc.md#NextVersion) | — | — | **unknown** | 16 December 2026 by claude `evidence/shipments/NextVersion-2026-12-16-be866553.json` |

`trame ship NextVersion --by <name>`

<a id="OnNpm"></a>

## On npm

> **On npm does not ship yet: 1 of 2 obligations holds.**

For the target npm; its programs are assembled for [Local](taken.md#Local).

Run elsewhere by [The npm workflow](sdlc.md#NpmWorkflow), written from this pipeline by trame ship.

```mermaid
flowchart TB
  n0["The renderers of documents<br/><small>Artefact</small>"]:::unknown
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
| 1 | produce | [The renderers of documents](sdlc.md#TheLibrary) · `src` | — | — | **unknown** | 16 December 2026 by claude  |
| 2 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 3 | prove | [The renderers of documents](sdlc.md#TheLibrary) | — | the shipment | **unknown** | 16 December 2026 by claude  |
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
| 1 | produce | [The npm workflow](sdlc.md#NpmWorkflow) · `../../.github/workflows/documents-npm.yml` | [A workflow of GitHub Actions](../.trame/ci/docs/github.md#GitHubWorkflow) | — | **unknown** | 16 December 2026 by claude  |
| 2 | produce | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) · `../../.github/workflows/documents-pull-request.yml` | [A workflow of GitHub Actions](../.trame/ci/docs/github.md#GitHubWorkflow) | — | **unknown** | 16 December 2026 by claude  |
| 3 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 4 | prove | [The npm workflow](sdlc.md#NpmWorkflow) | — | the shipment | **unknown** | 16 December 2026 by claude  |
| 5 | prove | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | — | the shipment | **unknown** | 16 December 2026 by claude  |
| 6 | record | [The files that run it elsewhere](sdlc.md#RunnersWritten) | — | — | **unknown** | 16 December 2026 by claude `evidence/shipments/RunnersWritten-2026-12-16-2b171bc5.json` |

`trame ship RunnersWritten --by <name>`
