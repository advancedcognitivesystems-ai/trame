# Pipelines

*What trame ship runs for each shipment on 12 December 2026, in order, as the engine computes it: its artefacts produced, the checks a program makes, the obligations to prove, the programs that deploy it, the dossier.*

<a id="EnvironmentSet"></a>

## The public environment, set

> **The public environment, set does not ship yet: 1 of 2 obligations holds.**

For the target github; its programs are assembled for [A machine](sdlc.md#Machine).

```mermaid
flowchart TB
  n0["The public environment, read<br/><small>Check</small>"]:::unknown
  n1["Read the public environment<br/><small>Entry point</small>"]:::held
  n2["Set the public environment<br/><small>Entry point</small>"]:::held
  n3["The public environment, set<br/><small>Shipment</small>"]:::unknown
  n3 -->|Requires| n0
  n3 -->|Deployed by| n2
  n0 -->|Run by| n1
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | check | [The public environment, read](sdlc.md#PublicEnvironmentRead) | [Read the public environment](sdlc.md#ReadThePublicEnvironment) | — | **unknown** |  |
| 2 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 3 | prove | [The public environment, read](sdlc.md#PublicEnvironmentRead) | [Read the public environment](sdlc.md#ReadThePublicEnvironment) | the shipment | **unknown** |  |
| 4 | deploy | [Set the public environment](sdlc.md#SetThePublicEnvironment) | itself | — | **held** |  |
| 5 | record | [The public environment, set](sdlc.md#EnvironmentSet) | — | — | **unknown** |  |

`trame ship EnvironmentSet --by <name>`

<a id="IntoMain"></a>

## Into the main branch

> **Into the main branch does not ship yet: 1 of 2 obligations holds.**

For the target main.

Run elsewhere by [The pull requests' workflow](sdlc.md#PullRequestWorkflow), written from this pipeline by trame ship.

```mermaid
flowchart TB
  n0["Poselia<br/><small>Artefact</small>"]:::unknown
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
| 1 | produce | [Poselia](sdlc.md#ThePoseliaApp) · `src` | — | — | **unknown** | 19 November 2026 by claude  |
| 2 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 3 | prove | [Poselia](sdlc.md#ThePoseliaApp) | — | the shipment | **unknown** | 19 November 2026 by claude  |
| 4 | record | [Into the main branch](sdlc.md#IntoMain) | — | — | **unknown** | 19 November 2026 by claude `evidence/shipments/IntoMain-2026-11-19-b7ec005a.json` |

`trame ship IntoMain --by <name>`

<a id="OnTheSite"></a>

## On the repository's site

> **On the repository's site does not ship yet: 1 of 3 obligations holds.**

For the target site; its programs are assembled for [A machine](sdlc.md#Machine).

```mermaid
flowchart TB
  n0["Poselia's page<br/><small>Artefact</small>"]:::unknown
  n1["A public version<br/><small>Shipment</small>"]:::unknown
  n2["On the repository's site<br/><small>Shipment</small>"]:::unknown
  n2 -->|Ships| n0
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
| 1 | produce | [Poselia's page](sdlc.md#PageFile) · `dist/poselia.html` | promoted, as shipped first by [A public version](sdlc.md#PublicVersion) | — | **unknown** | 6 December 2026 by ghalaax, through github-actions `https://github.com/advancedcognitivesystems-ai/trame/actions/runs/47663083093/artifacts/15993393372` |
| 2 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 3 | prove | [Poselia's page](sdlc.md#PageFile) | — | the shipment | **unknown** | 6 December 2026 by ghalaax, through github-actions `https://github.com/advancedcognitivesystems-ai/trame/actions/runs/47663083093/artifacts/15993393372` |
| 4 | prove | [A public version](sdlc.md#PublicVersion) | — | [After the public version](sdlc.md#AfterThePublicVersion) via [Poselia's page](sdlc.md#PageFile) | **unknown** |  |
| 5 | record | [On the repository's site](sdlc.md#OnTheSite) | — | — | **unknown** |  |

`trame ship OnTheSite --by <name>`

<a id="Preview"></a>

## A preview

> **A preview does not ship yet: 19 of 22 obligations hold.**

For the target preview; its programs are assembled for [A machine](sdlc.md#Machine).

Run elsewhere by [The preview's script](sdlc.md#PreviewScript), [The preview's workflow](sdlc.md#PreviewWorkflow), written from this pipeline by trame ship.

```mermaid
flowchart TB
  n0["Poselia's page<br/><small>Artefact</small>"]:::unknown
  n1["Poselia's page<br/><small>Delivery</small>"]:::neutral
  n2["The machine has what Poselia needs<br/><small>Check</small>"]:::unknown
  n3["The page opens<br/><small>Check</small>"]:::unknown
  n4["Open the page<br/><small>Entry point</small>"]:::held
  n5["The language of the home page<br/><small>Scenario</small>"]:::held
  n6["At the edges<br/><small>Scenario</small>"]:::held
  n7["The body stays on the floor<br/><small>Scenario</small>"]:::held
  n8["Holding the poses<br/><small>Scenario</small>"]:::held
  n9["The person's breath and voice<br/><small>Scenario</small>"]:::held
  n10["Learning a sequence<br/><small>Scenario</small>"]:::held
  n11["Sequences drawn by lot<br/><small>Scenario</small>"]:::held
  n12["A practice follows the breath<br/><small>Scenario</small>"]:::held
  n13["Landmarks where nobody wants them<br/><small>Scenario</small>"]:::held
  n14["What was composed stays<br/><small>Scenario</small>"]:::held
  n15["The page is opened as a person would<br/><small>Scenario</small>"]:::held
  n16["The page is placed where it is served<br/><small>Scenario</small>"]:::held
  n17["The public environment is set as decided<br/><small>Scenario</small>"]:::held
  n18["The person's breath, kept<br/><small>Entity</small>"]:::held
  n19["three.js<br/><small>Package</small>"]:::held
  n20["three.js, its types<br/><small>Package</small>"]:::held
  n21["Each decision of architecture serves the product<br/><small>Architecture rule</small>"]:::held
  n22["Code serves the product<br/><small>Architecture rule</small>"]:::held
  n23["Place the page<br/><small>Entry point</small>"]:::held
  n24["A preview<br/><small>Shipment</small>"]:::unknown
  n15 -->|Verifies| n4
  n15 -->|Depends on| n4
  n15 -->|Depends on| n0
  n4 -->|Depends on| n0
  n0 -->|Produced by| n1
  n3 -->|Checks| n0
  n3 -->|Run by| n4
  n23 -->|Depends on| n0
  n16 -->|Verifies| n23
  n16 -->|Depends on| n23
  n16 -->|Depends on| n0
  n24 -->|Ships| n0
  n24 -->|Requires| n2
  n24 -->|Deployed by| n23
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | produce | [Poselia's page](sdlc.md#PageFile) · `dist/poselia.html` | [Poselia's page](app.md#PoseliaPage) | — | **unknown** | 6 December 2026 by ghalaax, through github-actions `https://github.com/advancedcognitivesystems-ai/trame/actions/runs/47663083093/artifacts/15993393372` |
| 2 | check | [The machine has what Poselia needs](sdlc.md#MachineAsked) | `trame doctor` | — | **unknown** | passed, 6 December 2026 by ghalaax, through github-actions  |
| 3 | check | [The page opens](sdlc.md#PageOpens) | [Open the page](sdlc.md#OpenThePage) | — | **unknown** | passed, 6 December 2026 by ghalaax, through github-actions  |
| 4 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 5 | prove | [Poselia's page](sdlc.md#PageFile) | — | the shipment | **unknown** | 6 December 2026 by ghalaax, through github-actions `https://github.com/advancedcognitivesystems-ai/trame/actions/runs/47663083093/artifacts/15993393372` |
| 6 | prove | [The machine has what Poselia needs](sdlc.md#MachineAsked) | `trame doctor` | the shipment | **unknown** | passed, 6 December 2026 by ghalaax, through github-actions  |
| 7 | prove | [The page opens](sdlc.md#PageOpens) | [Open the page](sdlc.md#OpenThePage) | [The code shown is verified, a gap said](sdlc.md#CodeVerifiedSaid) via [The browser's stage](stage.md#BrowserStage) | **unknown** | passed, 6 December 2026 by ghalaax, through github-actions  |
| 8 | prove | [The language of the home page](scenarios.md#HomeLanguage) | — | [The code shown is verified, a gap said](sdlc.md#CodeVerifiedSaid) via [The content the app carries](app.md#CarriedContent) | **held** |  |
| 9 | prove | [At the edges](scenarios.md#AtTheEdges) | — | [The code shown is verified, a gap said](sdlc.md#CodeVerifiedSaid) via [Words of the interface](language.md#InterfaceWords) | **held** |  |
| 10 | prove | [The body stays on the floor](scenarios.md#BodyStaysOnTheFloor) | — | [The code shown is verified, a gap said](sdlc.md#CodeVerifiedSaid) via [The space of the mat](body.md#MatSpace) | **held** |  |
| 11 | prove | [Holding the poses](scenarios.md#HoldThePoses) | — | [The code shown is verified, a gap said](sdlc.md#CodeVerifiedSaid) via [The voice the person chose](settings.md#VoiceChoice) | **held** |  |
| 12 | prove | [The person's breath and voice](scenarios.md#PersonSettings) | — | [The code shown is verified, a gap said](sdlc.md#CodeVerifiedSaid) via [The voice the person chose](settings.md#VoiceChoice) | **held** |  |
| 13 | prove | [Learning a sequence](scenarios.md#LearnTheSequence) | — | [The code shown is verified, a gap said](sdlc.md#CodeVerifiedSaid) via [The landmarks the person chose](settings.md#MarksChoice) | **held** |  |
| 14 | prove | [Sequences drawn by lot](scenarios.md#DrawnSequencesMakeSense) | — | [The code shown is verified, a gap said](sdlc.md#CodeVerifiedSaid) via [A practice](practice.md#PracticeOf) | **held** |  |
| 15 | prove | [A practice follows the breath](scenarios.md#PracticeFollowsTheBreath) | — | [The code shown is verified, a gap said](sdlc.md#CodeVerifiedSaid) via [A practice](practice.md#PracticeOf) | **held** |  |
| 16 | prove | [Landmarks where nobody wants them](scenarios.md#LandmarksDecidedOtherwise) | — | [The code shown is verified, a gap said](sdlc.md#CodeVerifiedSaid) via [The moment of a practice](practice.md#MomentOf) | **held** |  |
| 17 | prove | [What was composed stays](scenarios.md#ComposedStays) | — | [The code shown is verified, a gap said](sdlc.md#CodeVerifiedSaid) via [Show the composer](composing.md#ShowComposer) | **held** |  |
| 18 | prove | [The page is opened as a person would](sdlc.md#OpeningThePage) | — | [The code shown is verified, a gap said](sdlc.md#CodeVerifiedSaid) via [Open the page](sdlc.md#OpenThePage) | **held** |  |
| 19 | prove | [The page is placed where it is served](sdlc.md#PlacingThePage) | — | [The code shown is verified, a gap said](sdlc.md#CodeVerifiedSaid) via [Place the page](sdlc.md#PlaceThePage) | **held** |  |
| 20 | prove | [The public environment is set as decided](sdlc.md#SettingThePublicEnvironment) | — | [The code shown is verified, a gap said](sdlc.md#CodeVerifiedSaid) via [The environment, as decided](sdlc.md#EnvironmentDecided) | **held** |  |
| 21 | prove | [The person's breath, kept](settings.md#Breath) | — | [What the device keeps, migrated](sdlc.md#KeptMigrates) | **held** |  |
| 22 | prove | [three.js](stage.md#ThreePackage) | — | [The packages are safe](sdlc.md#PackagesSafe) via [The browser's stage](stage.md#BrowserStage) | **held** | 29 October 2026 by   |
| 23 | prove | [three.js, its types](stage.md#ThreeTypes) | — | [The packages are safe](sdlc.md#PackagesSafe) via [The browser's stage](stage.md#BrowserStage) | **held** | 29 October 2026 by   |
| 24 | prove | [Each decision of architecture serves the product](sdlc.md#AdrsServeTheProduct) | — | [The rules of the app hold](sdlc.md#RulesHeld) | **held** |  |
| 25 | prove | [Code serves the product](sdlc.md#CodeServesTheProduct) | — | [The rules of the app hold](sdlc.md#RulesHeld) | **held** |  |
| 26 | deploy | [Place the page](sdlc.md#PlaceThePage) | itself | — | **held** | 6 December 2026 by ghalaax, through github-actions  |
| 27 | record | [A preview](sdlc.md#Preview) | — | — | **unknown** | 6 December 2026 by ghalaax, through github-actions `evidence/shipments/Preview-2026-12-06-de38fda7.json` |

`trame ship Preview --by <name>`

<a id="PublicVersion"></a>

## A public version

> **A public version does not ship yet: 52 of 61 obligations hold.**

For the target public; its programs are assembled for [A machine](sdlc.md#Machine).

```mermaid
flowchart TB
  n0["Poselia's page<br/><small>Artefact</small>"]:::unknown
  n1["The machine has what Poselia needs<br/><small>Check</small>"]:::unknown
  n2["The page opens<br/><small>Check</small>"]:::unknown
  n3["Open the page<br/><small>Entry point</small>"]:::held
  n4["A preview<br/><small>Shipment</small>"]:::unknown
  n5["Approved for the public<br/><small>Check</small>"]:::unknown
  n6["On a phone<br/><small>Check</small>"]:::unknown
  n7["The language of the home page<br/><small>Scenario</small>"]:::held
  n8["At the edges<br/><small>Scenario</small>"]:::held
  n9["The body stays on the floor<br/><small>Scenario</small>"]:::held
  n10["Holding the poses<br/><small>Scenario</small>"]:::held
  n11["The person's breath and voice<br/><small>Scenario</small>"]:::held
  n12["Learning a sequence<br/><small>Scenario</small>"]:::held
  n13["Sequences drawn by lot<br/><small>Scenario</small>"]:::held
  n14["A practice follows the breath<br/><small>Scenario</small>"]:::held
  n15["Landmarks where nobody wants them<br/><small>Scenario</small>"]:::held
  n16["What was composed stays<br/><small>Scenario</small>"]:::held
  n17["The page is opened as a person would<br/><small>Scenario</small>"]:::held
  n18["The page is placed where it is served<br/><small>Scenario</small>"]:::held
  n19["The public environment is set as decided<br/><small>Scenario</small>"]:::held
  n20["The content, reviewed<br/><small>Review</small>"]:::unknown
  n21["A page first, the phones after<br/><small>Architecture decision</small>"]:::unknown
  n22["The content is data, behind a port<br/><small>Architecture decision</small>"]:::unknown
  n23["The person's language, among those offered<br/><small>Architecture decision</small>"]:::held
  n24["The breath is the clock<br/><small>Architecture decision</small>"]:::held
  n25["Said aloud, the screen awake<br/><small>Architecture decision</small>"]:::unknown
  n26["The person's breath, kept<br/><small>Entity</small>"]:::held
  n27["three.js<br/><small>Package</small>"]:::held
  n28["three.js, its types<br/><small>Package</small>"]:::held
  n29["The angle at a joint<br/><small>Requirement</small>"]:::held
  n30["The body between two poses<br/><small>Requirement</small>"]:::held
  n31["A foot on its way<br/><small>Requirement</small>"]:::held
  n32["A hand on its way<br/><small>Requirement</small>"]:::held
  n33["A pose ready to move<br/><small>Requirement</small>"]:::held
  n34["Legs apart<br/><small>Requirement</small>"]:::held
  n35["Every limb reaches<br/><small>Requirement</small>"]:::held
  n36["A leg on its foot<br/><small>Requirement</small>"]:::held
  n37["A pose rests on what it names<br/><small>Requirement</small>"]:::held
  n38["The legs in front and behind<br/><small>Requirement</small>"]:::held
  n39["Where a spot is<br/><small>Requirement</small>"]:::held
  n40["A leg that steps<br/><small>Requirement</small>"]:::held
  n41["The heights of the body's surface<br/><small>Requirement</small>"]:::held
  n42["The trunk from its angles<br/><small>Requirement</small>"]:::held
  n43["A limb reaches its end<br/><small>Requirement</small>"]:::held
  n44["Rising on a breath in<br/><small>Requirement</small>"]:::held
  n45["Where the leading leg goes<br/><small>Requirement</small>"]:::held
  n46["A sequence that makes sense<br/><small>Requirement</small>"]:::held
  n47["How long words take to say<br/><small>Requirement</small>"]:::held
  n48["A landmark on the body<br/><small>Requirement</small>"]:::held
  n49["The language of the app<br/><small>Requirement</small>"]:::held
  n50["Breaths to say a cue<br/><small>Requirement</small>"]:::held
  n51["A movement goes as a breath goes<br/><small>Requirement</small>"]:::held
  n52["A hold of whole breaths<br/><small>Requirement</small>"]:::held
  n53["How full the lungs are<br/><small>Requirement</small>"]:::held
  n54["Where a practice is<br/><small>Requirement</small>"]:::held
  n55["The breath of a moment<br/><small>Requirement</small>"]:::held
  n56["A phase set by the person<br/><small>Requirement</small>"]:::held
  n57["A breath within its bounds<br/><small>Requirement</small>"]:::held
  n58["A breath measured by tapping<br/><small>Requirement</small>"]:::held
  n59["Each decision of architecture serves the product<br/><small>Architecture rule</small>"]:::held
  n60["Code serves the product<br/><small>Architecture rule</small>"]:::held
  n61["Place the page<br/><small>Entry point</small>"]:::held
  n62["A public version<br/><small>Shipment</small>"]:::unknown
  n30 -->|Depends on| n42
  n30 -->|Depends on| n40
  n30 -->|Depends on| n31
  n30 -->|Depends on| n36
  n30 -->|Depends on| n32
  n30 -->|Depends on| n43
  n33 -->|Depends on| n42
  n35 -->|Depends on| n33
  n35 -->|Depends on| n30
  n36 -->|Depends on| n43
  n37 -->|Depends on| n33
  n37 -->|Depends on| n30
  n37 -->|Depends on| n41
  n40 -->|Depends on| n43
  n44 -->|Depends on| n33
  n44 -->|Depends on| n30
  n48 -->|Depends on| n39
  n48 -->|Depends on| n29
  n50 -->|Depends on| n47
  n24 -->|Applied by| n55
  n24 -->|Applied by| n52
  n23 -->|Applied by| n49
  n21 -->|Applied by| n2
  n8 -->|Depends on| n46
  n9 -->|Verifies| n30
  n9 -->|Verifies| n41
  n9 -->|Verifies| n40
  n9 -->|Verifies| n36
  n9 -->|Verifies| n32
  n9 -->|Verifies| n31
  n9 -->|Verifies| n33
  n9 -->|Verifies| n42
  n9 -->|Verifies| n43
  n9 -->|Depends on| n41
  n13 -->|Verifies| n46
  n13 -->|Verifies| n45
  n13 -->|Verifies| n44
  n13 -->|Depends on| n46
  n13 -->|Depends on| n41
  n10 -->|Verifies| n52
  n10 -->|Verifies| n50
  n12 -->|Verifies| n48
  n11 -->|Verifies| n58
  n11 -->|Verifies| n56
  n5 -->|Checks| n0
  n6 -->|Checks| n0
  n17 -->|Verifies| n3
  n17 -->|Depends on| n3
  n17 -->|Depends on| n0
  n3 -->|Depends on| n0
  n2 -->|Checks| n0
  n2 -->|Run by| n3
  n61 -->|Depends on| n0
  n18 -->|Verifies| n61
  n18 -->|Depends on| n61
  n18 -->|Depends on| n0
  n4 -->|Ships| n0
  n4 -->|Requires| n1
  n4 -->|Deployed by| n61
  n62 -->|Ships| n0
  n62 -->|Requires| n1
  n62 -->|Deployed by| n61
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | produce | [Poselia's page](sdlc.md#PageFile) · `dist/poselia.html` | promoted, as shipped first by [A preview](sdlc.md#Preview) | — | **unknown** | 6 December 2026 by ghalaax, through github-actions `https://github.com/advancedcognitivesystems-ai/trame/actions/runs/47663083093/artifacts/15993393372` |
| 2 | check | [The machine has what Poselia needs](sdlc.md#MachineAsked) | `trame doctor` | — | **unknown** | passed, 6 December 2026 by ghalaax, through github-actions  |
| 3 | check | [The page opens](sdlc.md#PageOpens) | [Open the page](sdlc.md#OpenThePage) | — | **unknown** | passed, 6 December 2026 by ghalaax, through github-actions  |
| 4 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 5 | prove | [Poselia's page](sdlc.md#PageFile) | — | the shipment | **unknown** | 6 December 2026 by ghalaax, through github-actions `https://github.com/advancedcognitivesystems-ai/trame/actions/runs/47663083093/artifacts/15993393372` |
| 6 | prove | [The machine has what Poselia needs](sdlc.md#MachineAsked) | `trame doctor` | the shipment | **unknown** | passed, 6 December 2026 by ghalaax, through github-actions  |
| 7 | prove | [A preview](sdlc.md#Preview) | — | [After the preview](sdlc.md#AfterThePreview) via [Poselia's page](sdlc.md#PageFile) | **held** | 6 December 2026 by ghalaax, through github-actions `evidence/shipments/Preview-2026-12-06-de38fda7.json` |
| 8 | prove | [Approved for the public](sdlc.md#ApprovedForThePublic) | by hand, signed by [Who publishes Poselia](sdlc.md#Publishers) | [The page is checked, by hand too](sdlc.md#AllChecks) via [Poselia's page](sdlc.md#PageFile) | **unknown** |  |
| 9 | prove | [On a phone](sdlc.md#OnAPhone) | by hand, signed by [People who try it on a phone](sdlc.md#PhoneTesters) | [The page is checked, by hand too](sdlc.md#AllChecks) via [Poselia's page](sdlc.md#PageFile) | **unknown** |  |
| 10 | prove | [The page opens](sdlc.md#PageOpens) | [Open the page](sdlc.md#OpenThePage) | [The page is checked, by hand too](sdlc.md#AllChecks) via [Poselia's page](sdlc.md#PageFile) | **unknown** | passed, 6 December 2026 by ghalaax, through github-actions  |
| 11 | prove | [The language of the home page](scenarios.md#HomeLanguage) | — | [The code shown is verified](sdlc.md#CodeVerified) via [The content the app carries](app.md#CarriedContent) | **held** |  |
| 12 | prove | [At the edges](scenarios.md#AtTheEdges) | — | [The code shown is verified](sdlc.md#CodeVerified) via [Words of the interface](language.md#InterfaceWords) | **held** |  |
| 13 | prove | [The body stays on the floor](scenarios.md#BodyStaysOnTheFloor) | — | [The code shown is verified](sdlc.md#CodeVerified) via [The space of the mat](body.md#MatSpace) | **held** |  |
| 14 | prove | [Holding the poses](scenarios.md#HoldThePoses) | — | [The code shown is verified](sdlc.md#CodeVerified) via [The voice the person chose](settings.md#VoiceChoice) | **held** |  |
| 15 | prove | [The person's breath and voice](scenarios.md#PersonSettings) | — | [The code shown is verified](sdlc.md#CodeVerified) via [The voice the person chose](settings.md#VoiceChoice) | **held** |  |
| 16 | prove | [Learning a sequence](scenarios.md#LearnTheSequence) | — | [The code shown is verified](sdlc.md#CodeVerified) via [The landmarks the person chose](settings.md#MarksChoice) | **held** |  |
| 17 | prove | [Sequences drawn by lot](scenarios.md#DrawnSequencesMakeSense) | — | [The code shown is verified](sdlc.md#CodeVerified) via [A practice](practice.md#PracticeOf) | **held** |  |
| 18 | prove | [A practice follows the breath](scenarios.md#PracticeFollowsTheBreath) | — | [The code shown is verified](sdlc.md#CodeVerified) via [A practice](practice.md#PracticeOf) | **held** |  |
| 19 | prove | [Landmarks where nobody wants them](scenarios.md#LandmarksDecidedOtherwise) | — | [The code shown is verified](sdlc.md#CodeVerified) via [The moment of a practice](practice.md#MomentOf) | **held** |  |
| 20 | prove | [What was composed stays](scenarios.md#ComposedStays) | — | [The code shown is verified](sdlc.md#CodeVerified) via [Show the composer](composing.md#ShowComposer) | **held** |  |
| 21 | prove | [The page is opened as a person would](sdlc.md#OpeningThePage) | — | [The code shown is verified](sdlc.md#CodeVerified) via [Open the page](sdlc.md#OpenThePage) | **held** |  |
| 22 | prove | [The page is placed where it is served](sdlc.md#PlacingThePage) | — | [The code shown is verified](sdlc.md#CodeVerified) via [Place the page](sdlc.md#PlaceThePage) | **held** |  |
| 23 | prove | [The public environment is set as decided](sdlc.md#SettingThePublicEnvironment) | — | [The code shown is verified](sdlc.md#CodeVerified) via [The environment, as decided](sdlc.md#EnvironmentDecided) | **held** |  |
| 24 | prove | [The content, reviewed](sdlc.md#ContentReviewed) | reviewed by [A teacher who practises](sdlc.md#Teachers) | [The content is reviewed by a teacher](sdlc.md#ContentSeen) via [Poses](content.md#Poses) | **unknown** |  |
| 25 | prove | [A page first, the phones after](principles.md#PageFirst) | — | [The decisions hold](sdlc.md#DecisionsApplied) via [Poselia's page](app.md#PoseliaPage) | **unknown** |  |
| 26 | prove | [The content is data, behind a port](principles.md#ContentAsData) | — | [The decisions hold](sdlc.md#DecisionsApplied) via [Poses](content.md#Poses) | **unknown** |  |
| 27 | prove | [The person's language, among those offered](principles.md#LanguageOffered) | — | [The decisions hold](sdlc.md#DecisionsApplied) via [Languages offered](content.md#Languages) | **held** |  |
| 28 | prove | [The breath is the clock](principles.md#BreathIsTheClock) | — | [The decisions hold](sdlc.md#DecisionsApplied) via [The breath of a moment](product.md#BreathOf) | **held** |  |
| 29 | prove | [Said aloud, the screen awake](principles.md#SaidAloud) | — | [The decisions hold](sdlc.md#DecisionsApplied) via [Play a practice](practice.md#PlayPractice) | **unknown** |  |
| 30 | prove | [The person's breath, kept](settings.md#Breath) | — | [What the device keeps, migrated](sdlc.md#KeptMigrates) | **held** |  |
| 31 | prove | [three.js](stage.md#ThreePackage) | — | [The packages are safe](sdlc.md#PackagesSafe) via [The browser's stage](stage.md#BrowserStage) | **held** | 29 October 2026 by   |
| 32 | prove | [three.js, its types](stage.md#ThreeTypes) | — | [The packages are safe](sdlc.md#PackagesSafe) via [The browser's stage](stage.md#BrowserStage) | **held** | 29 October 2026 by   |
| 33 | prove | [The angle at a joint](body.md#AngleBetween) | — | [The product holds](sdlc.md#ProductServed) via [Poselia's page](app.md#PoseliaPage) | **held** |  |
| 34 | prove | [The body between two poses](body.md#BodyAt) | — | [The product holds](sdlc.md#ProductServed) via [Poselia's page](app.md#PoseliaPage) | **held** |  |
| 35 | prove | [A foot on its way](body.md#FootOnItsWay) | — | [The product holds](sdlc.md#ProductServed) via [Poselia's page](app.md#PoseliaPage) | **held** |  |
| 36 | prove | [A hand on its way](body.md#HandOnItsWay) | — | [The product holds](sdlc.md#ProductServed) via [Poselia's page](app.md#PoseliaPage) | **held** |  |
| 37 | prove | [A pose ready to move](body.md#KeyOf) | — | [The product holds](sdlc.md#ProductServed) via [Poselia's page](app.md#PoseliaPage) | **held** |  |
| 38 | prove | [Legs apart](body.md#LegsApart) | — | [The product holds](sdlc.md#ProductServed) via [Poselia's page](app.md#PoseliaPage) | **held** |  |
| 39 | prove | [Every limb reaches](body.md#LimbsReach) | — | [The product holds](sdlc.md#ProductServed) via [Poselia's page](app.md#PoseliaPage) | **held** |  |
| 40 | prove | [A leg on its foot](body.md#PlantedLeg) | — | [The product holds](sdlc.md#ProductServed) via [Poselia's page](app.md#PoseliaPage) | **held** |  |
| 41 | prove | [A pose rests on what it names](body.md#RestsOnWhatItNames) | — | [The product holds](sdlc.md#ProductServed) via [Poselia's page](app.md#PoseliaPage) | **held** |  |
| 42 | prove | [The legs in front and behind](body.md#SidesOf) | — | [The product holds](sdlc.md#ProductServed) via [Poselia's page](app.md#PoseliaPage) | **held** |  |
| 43 | prove | [Where a spot is](body.md#SpotOn) | — | [The product holds](sdlc.md#ProductServed) via [Poselia's page](app.md#PoseliaPage) | **held** |  |
| 44 | prove | [A leg that steps](body.md#SteppingLeg) | — | [The product holds](sdlc.md#ProductServed) via [Poselia's page](app.md#PoseliaPage) | **held** |  |
| 45 | prove | [The heights of the body's surface](body.md#SurfaceHeights) | — | [The product holds](sdlc.md#ProductServed) via [Poselia's page](app.md#PoseliaPage) | **held** |  |
| 46 | prove | [The trunk from its angles](body.md#TrunkOf) | — | [The product holds](sdlc.md#ProductServed) via [Poselia's page](app.md#PoseliaPage) | **held** |  |
| 47 | prove | [A limb reaches its end](body.md#TwoBones) | — | [The product holds](sdlc.md#ProductServed) via [Poselia's page](app.md#PoseliaPage) | **held** |  |
| 48 | prove | [Rising on a breath in](composing.md#BreathOfMove) | — | [The product holds](sdlc.md#ProductServed) via [Poselia's page](app.md#PoseliaPage) | **held** |  |
| 49 | prove | [Where the leading leg goes](content.md#LeadingLegOf) | — | [The product holds](sdlc.md#ProductServed) via [Poselia's page](app.md#PoseliaPage) | **held** |  |
| 50 | prove | [A sequence that makes sense](content.md#MakesSense) | — | [The product holds](sdlc.md#ProductServed) via [Poselia's page](app.md#PoseliaPage) | **held** |  |
| 51 | prove | [How long words take to say](content.md#Spoken) | — | [The product holds](sdlc.md#ProductServed) via [Poselia's page](app.md#PoseliaPage) | **held** |  |
| 52 | prove | [A landmark on the body](marks.md#MarkOnBody) | — | [The product holds](sdlc.md#ProductServed) via [Poselia's page](app.md#PoseliaPage) | **held** |  |
| 53 | prove | [The language of the app](product.md#ChosenLanguage) | — | [The product holds](sdlc.md#ProductServed) | **held** |  |
| 54 | prove | [Breaths to say a cue](practice.md#BreathsToSay) | — | [The product holds](sdlc.md#ProductServed) via [The breath of a moment](product.md#BreathOf) | **held** |  |
| 55 | prove | [A movement goes as a breath goes](practice.md#Eased) | — | [The product holds](sdlc.md#ProductServed) via [The breath of a moment](product.md#BreathOf) | **held** |  |
| 56 | prove | [A hold of whole breaths](practice.md#HoldPhases) | — | [The product holds](sdlc.md#ProductServed) via [The breath of a moment](product.md#BreathOf) | **held** |  |
| 57 | prove | [How full the lungs are](practice.md#LungsFull) | — | [The product holds](sdlc.md#ProductServed) via [The breath of a moment](product.md#BreathOf) | **held** |  |
| 58 | prove | [Where a practice is](practice.md#MomentAt) | — | [The product holds](sdlc.md#ProductServed) via [The breath of a moment](product.md#BreathOf) | **held** |  |
| 59 | prove | [The breath of a moment](product.md#BreathOf) | — | [The product holds](sdlc.md#ProductServed) | **held** |  |
| 60 | prove | [A phase set by the person](settings.md#AdjustedBreath) | — | [The product holds](sdlc.md#ProductServed) via [The breath of a moment](product.md#BreathOf) | **held** |  |
| 61 | prove | [A breath within its bounds](settings.md#BreathWithinBounds) | — | [The product holds](sdlc.md#ProductServed) via [The breath of a moment](product.md#BreathOf) | **held** |  |
| 62 | prove | [A breath measured by tapping](settings.md#MeasuredBreath) | — | [The product holds](sdlc.md#ProductServed) via [The breath of a moment](product.md#BreathOf) | **held** |  |
| 63 | prove | [Each decision of architecture serves the product](sdlc.md#AdrsServeTheProduct) | — | [The rules of the app hold](sdlc.md#RulesHeld) | **held** |  |
| 64 | prove | [Code serves the product](sdlc.md#CodeServesTheProduct) | — | [The rules of the app hold](sdlc.md#RulesHeld) | **held** |  |
| 65 | deploy | [Place the page](sdlc.md#PlaceThePage) | itself | — | **held** | 6 December 2026 by ghalaax, through github-actions  |
| 66 | record | [A public version](sdlc.md#PublicVersion) | — | — | **unknown** |  |

`trame ship PublicVersion --by <name>`

<a id="RunnersWritten"></a>

## The files that run it elsewhere

> **The files that run it elsewhere does not ship yet: 1 of 4 obligations holds.**

For the target repository.

```mermaid
flowchart TB
  n0["The preview's script<br/><small>Artefact</small>"]:::unknown
  n1["A script of Bash<br/><small>Syntax element</small>"]:::held
  n2["The preview's workflow<br/><small>Artefact</small>"]:::unknown
  n3["A workflow of GitHub Actions<br/><small>Syntax element</small>"]:::held
  n4["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
  n5["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
  n0 -->|Produced by| n1
  n2 -->|Produced by| n3
  n4 -->|Produced by| n3
  n5 -->|Ships| n2
  n5 -->|Ships| n0
  n5 -->|Ships| n4
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | produce | [The preview's script](sdlc.md#PreviewScript) · `scripts/ship-preview.sh` | [A script of Bash](../.trame/ci/docs/shell.md#ShellScript) | — | **unknown** | 12 December 2026 by claude  |
| 2 | produce | [The preview's workflow](sdlc.md#PreviewWorkflow) · `../../.github/workflows/poselia-preview.yml` | [A workflow of GitHub Actions](../.trame/ci/docs/github.md#GitHubWorkflow) | — | **unknown** | 12 December 2026 by claude  |
| 3 | produce | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) · `../../.github/workflows/poselia-pull-request.yml` | [A workflow of GitHub Actions](../.trame/ci/docs/github.md#GitHubWorkflow) | — | **unknown** | 12 December 2026 by claude  |
| 4 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 5 | prove | [The preview's script](sdlc.md#PreviewScript) | — | the shipment | **unknown** | 12 December 2026 by claude  |
| 6 | prove | [The preview's workflow](sdlc.md#PreviewWorkflow) | — | the shipment | **unknown** | 12 December 2026 by claude  |
| 7 | prove | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | — | the shipment | **unknown** | 12 December 2026 by claude  |
| 8 | record | [The files that run it elsewhere](sdlc.md#RunnersWritten) | — | — | **unknown** | 12 December 2026 by claude `evidence/shipments/RunnersWritten-2026-12-12-d3cdce7e.json` |

`trame ship RunnersWritten --by <name>`
