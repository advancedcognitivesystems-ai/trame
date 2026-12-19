# Pipelines

*What trame ship runs for each shipment on 19 December 2026, in order, as the engine computes it: its artefacts produced, the checks a program makes, the obligations to prove, the programs that deploy it, the dossier.*

<a id="IntoMain"></a>

## Into the main branch

> **Into the main branch does not ship yet: 60 of 65 obligations hold.**

For the target main; its programs are assembled for [Local](architecture.md#Local).

Run elsewhere by [The pull requests' workflow](sdlc.md#PullRequestWorkflow), written from this pipeline by trame ship.

```mermaid
flowchart TB
  n0["The candidate engine<br/><small>Artefact</small>"]:::unknown
  n1["Trame on the command line<br/><small>Component</small>"]:::neutral
  n2["The engine<br/><small>Artefact</small>"]:::unknown
  n3["The keys our people declare are those GitHub publishes<br/><small>Check</small>"]:::unknown
  n4["Keys<br/><small>Entry point</small>"]:::held
  n5["The machine has what Trame needs<br/><small>Check</small>"]:::unknown
  n6["trame plan runs in the engine<br/><small>Check</small>"]:::unknown
  n7["Plan<br/><small>Entry point</small>"]:::held
  n8["The candidate runs on the machine<br/><small>Check</small>"]:::unknown
  n9["Ask the machine<br/><small>Entry point</small>"]:::held
  n10["Effects come from the vocabulary<br/><small>Architecture rule</small>"]:::held
  n11["Only commands write<br/><small>Architecture rule</small>"]:::held
  n12["Rendering does not read the graph<br/><small>Architecture rule</small>"]:::held
  n13["Each branch classed by what decides it<br/><small>Scenario</small>"]:::held
  n14["V8 counts each way<br/><small>Scenario</small>"]:::held
  n15["A project repaired<br/><small>Scenario</small>"]:::held
  n16["An advance, in memory<br/><small>Scenario</small>"]:::held
  n17["An advance that stops, or refuses its candidate<br/><small>Scenario</small>"]:::held
  n18["A value amended<br/><small>Scenario</small>"]:::held
  n19["A component assembled<br/><small>Scenario</small>"]:::held
  n20["The packages audited<br/><small>Scenario</small>"]:::held
  n21["A command of a library the project chooses<br/><small>Scenario</small>"]:::held
  n22["A command of the project<br/><small>Scenario</small>"]:::held
  n23["The page delivered<br/><small>Scenario</small>"]:::held
  n24["The doctor<br/><small>Scenario</small>"]:::held
  n25["Evidence brought back<br/><small>Scenario</small>"]:::held
  n26["An adoption recorded<br/><small>Scenario</small>"]:::held
  n27["Evidence given for someone<br/><small>Scenario</small>"]:::held
  n28["Shipments run, evidence given<br/><small>Scenario</small>"]:::held
  n29["An example's output written again<br/><small>Scenario</small>"]:::held
  n30["The examples of a project, met<br/><small>Scenario</small>"]:::held
  n31["A project started<br/><small>Scenario</small>"]:::held
  n32["A project's packages installed where they lie<br/><small>Scenario</small>"]:::held
  n33["Measured on demand<br/><small>Scenario</small>"]:::held
  n34["The engine's API<br/><small>Scenario</small>"]:::held
  n35["The graph as before<br/><small>Scenario</small>"]:::held
  n36["The example's page, as it assembles it<br/><small>Scenario</small>"]:::held
  n37["Declarations published<br/><small>Scenario</small>"]:::held
  n38["Only the parts a project chooses are published<br/><small>Scenario</small>"]:::held
  n39["A published value changed<br/><small>Scenario</small>"]:::held
  n40["The registry filled<br/><small>Scenario</small>"]:::held
  n41["A library released<br/><small>Scenario</small>"]:::held
  n42["A component run<br/><small>Scenario</small>"]:::held
  n43["Stages shipped in order<br/><small>Scenario</small>"]:::held
  n44["The laws, tested by their command<br/><small>Scenario</small>"]:::held
  n45["The packages upgraded<br/><small>Scenario</small>"]:::held
  n46["The manifest written<br/><small>Scenario</small>"]:::held
  n47["The documents write in the decided language<br/><small>Scenario</small>"]:::held
  n48["What an audience asks is written before the body<br/><small>Scenario</small>"]:::held
  n49["A body amended runs amended<br/><small>Scenario</small>"]:::held
  n50["The rules that guard an entry point are built with it<br/><small>Scenario</small>"]:::held
  n51["A library carries kinds<br/><small>Scenario</small>"]:::held
  n52["A part of a value removed<br/><small>Scenario</small>"]:::held
  n53["The described engine compiles the example<br/><small>Scenario</small>"]:::held
  n54["Another project read apart<br/><small>Scenario</small>"]:::held
  n55["EngineReckons<br/><small>Scenario</small>"]:::held
  n56["A project judges harder, never softer<br/><small>Scenario</small>"]:::held
  n57["The laws of the kinds hold<br/><small>Scenario</small>"]:::held
  n58["TypeScript 7 checks as TypeScript 6 does<br/><small>Scenario</small>"]:::held
  n59["The command line<br/><small>Scenario</small>"]:::held
  n60["A body is read and checked<br/><small>Scenario</small>"]:::held
  n61["Add-ons, in the order chosen<br/><small>Scenario</small>"]:::held
  n62["A generation advanced in one command<br/><small>Scenario</small>"]:::held
  n63["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
  n64["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
  n65["Trame's history is read on GitHub<br/><small>Scenario</small>"]:::held
  n66["Trame's settings, as std's commands read them<br/><small>Scenario</small>"]:::held
  n67["A program given the person who ships<br/><small>Scenario</small>"]:::held
  n68["A Terraform module is checked<br/><small>Scenario</small>"]:::held
  n69["Into the main branch<br/><small>Shipment</small>"]:::unknown
  n24 -->|Verifies| n9
  n24 -->|Depends on| n9
  n9 -->|Part of| n1
  n8 -->|Checks| n0
  n8 -->|Run by| n9
  n0 -->|Produced by| n1
  n69 -->|Ships| n2
  n69 -->|Requires| n5
  n69 -->|Requires| n6
  n69 -->|Requires| n3
  n3 -->|Run by| n4
  n6 -->|Run by| n7
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | produce | [The candidate engine](sdlc.md#EngineCandidate) · `out/local/trame-cli.ts` | [Trame on the command line](architecture.md#TrameCli) | — | **unknown** | 19 December 2026 by claude  |
| 2 | produce | [The engine](sdlc.md#TheEngine) · `src` | — | — | **unknown** | 10 December 2026 by claude  |
| 3 | check | [The keys our people declare are those GitHub publishes](sdlc.md#KeysAsPublished) | [Keys](../libs/signatures/releases/0.3.0/docs/published.md#KeysOfTheActors), signed by [Trame's maintainers](sdlc.md#Maintainers) | — | **unknown** |  |
| 4 | check | [The machine has what Trame needs](sdlc.md#MachineAsked) | `trame doctor`, signed by [Trame's maintainers](sdlc.md#Maintainers) | — | **unknown** | passed, 10 December 2026 by claude  |
| 5 | check | [trame plan runs in the engine](sdlc.md#PlanRunsInTheEngine) | [Plan](../libs/commands/releases/0.10.0/docs/commands.md#Plan), signed by [Trame's maintainers](sdlc.md#Maintainers) | — | **unknown** | passed, 10 December 2026 by claude  |
| 6 | check | [The candidate runs on the machine](sdlc.md#CandidateRunsOnTheMachine) | [Ask the machine](commands.md#Doctor), signed by [Trame's maintainers](sdlc.md#Maintainers) | — | **unknown** | passed, 19 December 2026 by claude  |
| 7 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 8 | prove | [The engine](sdlc.md#TheEngine) | — | the shipment | **unknown** | 10 December 2026 by claude  |
| 9 | prove | [The keys our people declare are those GitHub publishes](sdlc.md#KeysAsPublished) | [Keys](../libs/signatures/releases/0.3.0/docs/published.md#KeysOfTheActors), signed by [Trame's maintainers](sdlc.md#Maintainers) | the shipment | **unknown** |  |
| 10 | prove | [The machine has what Trame needs](sdlc.md#MachineAsked) | `trame doctor`, signed by [Trame's maintainers](sdlc.md#Maintainers) | the shipment | **unknown** | passed, 10 December 2026 by claude  |
| 11 | prove | [trame plan runs in the engine](sdlc.md#PlanRunsInTheEngine) | [Plan](../libs/commands/releases/0.10.0/docs/commands.md#Plan), signed by [Trame's maintainers](sdlc.md#Maintainers) | the shipment | **unknown** | passed, 10 December 2026 by claude  |
| 12 | prove | [Effects come from the vocabulary](architecture.md#KnownEffects) | — | [The rules of the architecture hold](sdlc.md#ArchitectureRuled) | **held** |  |
| 13 | prove | [Only commands write](architecture.md#OnlyCommandsWrite) | — | [The rules of the architecture hold](sdlc.md#ArchitectureRuled) | **held** |  |
| 14 | prove | [Rendering does not read the graph](architecture.md#RenderingWithoutGraph) | — | [The rules of the architecture hold](sdlc.md#ArchitectureRuled) | **held** |  |
| 15 | prove | [Each branch classed by what decides it](scenarios.md#BranchesClassed) | — | [The engine is verified](sdlc.md#EngineVerified) via [How a branch is classed](branches.md#BranchClassing) | **held** |  |
| 16 | prove | [V8 counts each way](scenarios.md#CountedEachWay) | — | [The engine is verified](sdlc.md#EngineVerified) via [A sample of two ways](branches.md#TwoWays) | **held** |  |
| 17 | prove | [A project repaired](command-scenarios.md#ProjectRepaired) | — | [The engine is verified](sdlc.md#EngineVerified) via [The add-ons of a command the engine keeps](commands.md#AddOns) | **held** |  |
| 18 | prove | [An advance, in memory](command-scenarios.md#AdvanceInMemory) | — | [The engine is verified](sdlc.md#EngineVerified) via [Advance](commands.md#Advance) | **held** |  |
| 19 | prove | [An advance that stops, or refuses its candidate](command-scenarios.md#AdvanceStopsOrRefuses) | — | [The engine is verified](sdlc.md#EngineVerified) via [Advance](commands.md#Advance) | **held** |  |
| 20 | prove | [A value amended](command-scenarios.md#ValueAmended) | — | [The engine is verified](sdlc.md#EngineVerified) via [Amend](commands.md#Amend) | **held** |  |
| 21 | prove | [A component assembled](command-scenarios.md#ComponentAssembled) | — | [The engine is verified](sdlc.md#EngineVerified) via [Assemble a component](commands.md#Assemble) | **held** |  |
| 22 | prove | [The packages audited](command-scenarios.md#PackagesAudited) | — | [The engine is verified](sdlc.md#EngineVerified) via [Audit the packages](commands.md#Audit) | **held** |  |
| 23 | prove | [A command of a library the project chooses](command-scenarios.md#LibraryCommandRun) | — | [The engine is verified](sdlc.md#EngineVerified) via [A command of the project, or a view](commands.md#CommandOrView) | **held** |  |
| 24 | prove | [A command of the project](command-scenarios.md#ProjectCommandRun) | — | [The engine is verified](sdlc.md#EngineVerified) via [A command of the project, or a view](commands.md#CommandOrView) | **held** |  |
| 25 | prove | [The page delivered](command-scenarios.md#PageDelivered) | — | [The engine is verified](sdlc.md#EngineVerified) via [Deliver](commands.md#Deliver) | **held** |  |
| 26 | prove | [The doctor](command-scenarios.md#DoctorAsks) | — | [The engine is verified](sdlc.md#EngineVerified) via [Ask the machine](commands.md#Doctor) | **held** |  |
| 27 | prove | [Evidence brought back](command-scenarios.md#EvidenceBroughtBack) | — | [The engine is verified](sdlc.md#EngineVerified) via [Evidence brought back](commands.md#EvidenceBringing) | **held** |  |
| 28 | prove | [An adoption recorded](command-scenarios.md#AdoptionRecorded) | — | [The engine is verified](sdlc.md#EngineVerified) via [Evidence given](commands.md#EvidenceGiving) | **held** |  |
| 29 | prove | [Evidence given for someone](command-scenarios.md#EvidenceForSomeone) | — | [The engine is verified](sdlc.md#EngineVerified) via [Evidence given](commands.md#EvidenceGiving) | **held** |  |
| 30 | prove | [Shipments run, evidence given](command-scenarios.md#ShipmentsRun) | — | [The engine is verified](sdlc.md#EngineVerified) via [Evidence given](commands.md#EvidenceGiving) | **held** |  |
| 31 | prove | [An example's output written again](command-scenarios.md#ExampleOutputRewritten) | — | [The engine is verified](sdlc.md#EngineVerified) via [Rewriting an example](commands.md#ExampleRewriting) | **held** |  |
| 32 | prove | [The examples of a project, met](command-scenarios.md#ExamplesMet) | — | [The engine is verified](sdlc.md#EngineVerified) via [Examples](commands.md#Examples) | **held** |  |
| 33 | prove | [A project started](command-scenarios.md#ProjectStarted) | — | [The engine is verified](sdlc.md#EngineVerified) via [Start a project](commands.md#Init) | **held** |  |
| 34 | prove | [A project's packages installed where they lie](command-scenarios.md#PackagesInstalledWhereTheyLie) | — | [The engine is verified](sdlc.md#EngineVerified) via [Install the packages the project reads](commands.md#Install) | **held** |  |
| 35 | prove | [Measured on demand](command-scenarios.md#MeasuredOnDemand) | — | [The engine is verified](sdlc.md#EngineVerified) via [Measure what the scenarios run](commands.md#Measure) | **held** |  |
| 36 | prove | [The engine's API](command-scenarios.md#EngineApiGiven) | — | [The engine is verified](sdlc.md#EngineVerified) via [Preparation](commands.md#Preparation) | **held** |  |
| 37 | prove | [The graph as before](scenarios.md#GraphLikeBefore) | — | [The engine is verified](sdlc.md#EngineVerified) via [Preparation](commands.md#Preparation) | **held** |  |
| 38 | prove | [The example's page, as it assembles it](command-scenarios.md#PageAsTheProjectAssemblesIt) | — | [The engine is verified](sdlc.md#EngineVerified) via [The project's page](commands.md#ProjectPage) | **held** |  |
| 39 | prove | [Declarations published](command-scenarios.md#DeclarationsPublished) | — | [The engine is verified](sdlc.md#EngineVerified) via [Publish](commands.md#Publish) | **held** |  |
| 40 | prove | [Only the parts a project chooses are published](command-scenarios.md#PartsChosenPublished) | — | [The engine is verified](sdlc.md#EngineVerified) via [Publish](commands.md#Publish) | **held** |  |
| 41 | prove | [A published value changed](command-scenarios.md#PublishedValueChanged) | — | [The engine is verified](sdlc.md#EngineVerified) via [Publish](commands.md#Publish) | **held** |  |
| 42 | prove | [The registry filled](command-scenarios.md#RegistryFilled) | — | [The engine is verified](sdlc.md#EngineVerified) via [Fill the registry](commands.md#Registry) | **held** |  |
| 43 | prove | [A library released](command-scenarios.md#LibraryReleased) | — | [The engine is verified](sdlc.md#EngineVerified) via [Release a version](commands.md#Release) | **held** |  |
| 44 | prove | [A component run](command-scenarios.md#ComponentRun) | — | [The engine is verified](sdlc.md#EngineVerified) via [Run a component](commands.md#Run) | **held** |  |
| 45 | prove | [Stages shipped in order](command-scenarios.md#StagesShipped) | — | [The engine is verified](sdlc.md#EngineVerified) via [Ship](commands.md#Ship) | **held** |  |
| 46 | prove | [The laws, tested by their command](command-scenarios.md#LawsTested) | — | [The engine is verified](sdlc.md#EngineVerified) via [Test the laws](commands.md#TestKinds) | **held** |  |
| 47 | prove | [The packages upgraded](command-scenarios.md#PackagesUpgraded) | — | [The engine is verified](sdlc.md#EngineVerified) via [Upgrade](commands.md#Upgrade) | **held** |  |
| 48 | prove | [The manifest written](command-scenarios.md#ManifestWritten) | — | [The engine is verified](sdlc.md#EngineVerified) via [Write the manifest](commands.md#WriteManifest) | **held** |  |
| 49 | prove | [The documents write in the decided language](scenarios.md#DocumentWords) | — | [The engine is verified](sdlc.md#EngineVerified) via [Visible text](documents.md#VisibleText) | **held** |  |
| 50 | prove | [What an audience asks is written before the body](scenarios.md#AdmissionWrittenBeforeTheBody) | — | [The engine is verified](sdlc.md#EngineVerified) via [Assembly](engine.md#Assembly) | **held** |  |
| 51 | prove | [A body amended runs amended](scenarios.md#AmendedBodiesRun) | — | [The engine is verified](sdlc.md#EngineVerified) via [Assembly](engine.md#Assembly) | **held** |  |
| 52 | prove | [The rules that guard an entry point are built with it](scenarios.md#GuardsBuiltWithTheEntry) | — | [The engine is verified](sdlc.md#EngineVerified) via [Assembly](engine.md#Assembly) | **held** |  |
| 53 | prove | [A library carries kinds](command-scenarios.md#KindsCarried) | — | [The engine is verified](sdlc.md#EngineVerified) via [Compiler](engine.md#Compiler) | **held** |  |
| 54 | prove | [A part of a value removed](command-scenarios.md#PartRemoved) | — | [The engine is verified](sdlc.md#EngineVerified) via [Compiler](engine.md#Compiler) | **held** |  |
| 55 | prove | [The described engine compiles the example](scenarios.md#CompileExample) | — | [The engine is verified](sdlc.md#EngineVerified) via [Compiler](engine.md#Compiler) | **held** |  |
| 56 | prove | [Another project read apart](scenarios.md#ReadApart) | — | [The engine is verified](sdlc.md#EngineVerified) via [Compiler](engine.md#Compiler) | **held** |  |
| 57 | prove | [EngineReckons](scenarios.md#EngineReckons) | — | [The engine is verified](sdlc.md#EngineVerified) via [Cycles](engine.md#Cycles) | **held** |  |
| 58 | prove | [A project judges harder, never softer](scenarios.md#JudgingHarder) | — | [The engine is verified](sdlc.md#EngineVerified) via [Judged harder](engine.md#JudgedHarder) | **held** |  |
| 59 | prove | [The laws of the kinds hold](scenarios.md#KindLaws) | — | [The engine is verified](sdlc.md#EngineVerified) via [Laws](engine.md#Laws) | **held** |  |
| 60 | prove | [TypeScript 7 checks as TypeScript 6 does](scenarios.md#TypesCheckedAsTypeScriptSixChecks) | — | [The engine is verified](sdlc.md#EngineVerified) via [Checked by TypeScript 7](platform.md#CheckedByTypeScriptSeven) | **held** |  |
| 61 | prove | [The candidate runs on the machine](sdlc.md#CandidateRunsOnTheMachine) | [Ask the machine](commands.md#Doctor), signed by [Trame's maintainers](sdlc.md#Maintainers) | [The engine is verified](sdlc.md#EngineVerified) via [System files, for reading](platform.md#DiskReading) | **unknown** | passed, 19 December 2026 by claude  |
| 62 | prove | [The command line](command-scenarios.md#CommandLineChooses) | — | [The engine is verified](sdlc.md#EngineVerified) via [Terminal in memory](platform.md#MemoryTerminal) | **held** |  |
| 63 | prove | [A body is read and checked](command-scenarios.md#BodiesReadAndChecked) | — | [The engine is verified](sdlc.md#EngineVerified) via [tree-sitter in WebAssembly](platform.md#WebTreeSitter) | **held** |  |
| 64 | prove | [Add-ons, in the order chosen](scenarios.md#AddOnsInOrder) | — | [The engine is verified](sdlc.md#EngineVerified) via [The first sample add-on](scenarios.md#FirstSampleAddOn) | **held** |  |
| 65 | prove | [A generation advanced in one command](sdlc.md#AdvancedInOneCommand) | — | [The engine is verified](sdlc.md#EngineVerified) via [Advance](sdlc.md#AdvanceAGeneration) | **held** |  |
| 66 | prove | [The repository is set as the graph decides](sdlc.md#SettingTheRepository) | — | [The engine is verified](sdlc.md#EngineVerified) via [Set the repository's settings](sdlc.md#ApplyTheRepositorySettings) | **held** |  |
| 67 | prove | [The graph page is opened as a person would](sdlc.md#OpeningTheGraphPage) | — | [The engine is verified](sdlc.md#EngineVerified) via [What the graph page is asked](sdlc.md#GraphPageSelectors) | **held** |  |
| 68 | prove | [Trame's history is read on GitHub](sdlc.md#OurHistoryLinked) | — | [The engine is verified](sdlc.md#EngineVerified) via [Where Trame is on GitHub](sdlc.md#OurPlaceOnGitHub) | **held** |  |
| 69 | prove | [Trame's settings, as std's commands read them](sdlc.md#OurCommandsSettled) | — | [The engine is verified](sdlc.md#EngineVerified) via [How a version is carried across Trame's repository](sdlc.md#OurPropagation) | **held** |  |
| 70 | prove | [A program given the person who ships](command-scenarios.md#ProgramsGivenThePerson) | — | [The engine is verified](sdlc.md#EngineVerified) via [Who a program is given](shipping.md#ProgramPerson) | **held** |  |
| 71 | prove | [A Terraform module is checked](command-scenarios.md#TerraformModulesChecked) | — | [The engine is verified](sdlc.md#EngineVerified) via [Checks of a Terraform module](terraform.md#TerraformChecks) | **held** |  |
| 72 | record | [Into the main branch](sdlc.md#IntoMain) | — | — | **unknown** | 19 November 2026 by claude `evidence/shipments/IntoMain-2026-11-19-6a9aa3c4.json` |

`trame ship IntoMain --by <name>`

<a id="NextGeneration"></a>

## The next generation

> **The next generation does not ship yet: 131 of 134 obligations hold.**

For the target generation; its programs are assembled for [Local](architecture.md#Local).

```mermaid
flowchart TB
  n0["The candidate engine<br/><small>Artefact</small>"]:::unknown
  n1["Trame on the command line<br/><small>Component</small>"]:::neutral
  n2["The graph page<br/><small>Artefact</small>"]:::held
  n3["Export<br/><small>Entry point</small>"]:::held
  n4["What the scenarios run is measured<br/><small>Check</small>"]:::held
  n5["Coverage<br/><small>Entry point</small>"]:::held
  n6["The candidate plays the laws<br/><small>Check</small>"]:::unknown
  n7["Test the laws<br/><small>Entry point</small>"]:::held
  n8["The candidate runs on the machine<br/><small>Check</small>"]:::unknown
  n9["Ask the machine<br/><small>Entry point</small>"]:::held
  n10["The graph page opens<br/><small>Check</small>"]:::held
  n11["Open the graph page<br/><small>Entry point</small>"]:::held
  n12["The engine: a graph like any product's<br/><small>Architecture decision</small>"]:::held
  n13["The words are in catalogs<br/><small>Architecture decision</small>"]:::held
  n14["A library is a Trame project, imported by path<br/><small>Architecture decision</small>"]:::held
  n15["Types checked by TypeScript 7<br/><small>Architecture decision</small>"]:::held
  n16["The graph is written in TypeScript<br/><small>Architecture decision</small>"]:::held
  n17["The punctuation is the language's<br/><small>Architecture decision</small>"]:::held
  n18["A catalog counts in its language<br/><small>Architecture decision</small>"]:::held
  n19["The prelude: the runtime of the language<br/><small>Architecture decision</small>"]:::held
  n20["A key is made of its parts<br/><small>Architecture decision</small>"]:::held
  n21["A library is imported by its name<br/><small>Architecture decision</small>"]:::held
  n22["The prelude and the compiler know no kind of node<br/><small>Architecture decision</small>"]:::held
  n23["A package is used by its name<br/><small>Architecture decision</small>"]:::held
  n24["Kinds and views: the vocabulary, as reviewed files<br/><small>Architecture decision</small>"]:::held
  n25["The data a product carries is a dataset<br/><small>Architecture decision</small>"]:::held
  n26["The language receives the graph's values<br/><small>Architecture decision</small>"]:::held
  n27["The traversal API is the only way to read the graph<br/><small>Architecture decision</small>"]:::held
  n28["A rule's cases are measured<br/><small>Architecture decision</small>"]:::held
  n29["A scenario decides for itself<br/><small>Architecture decision</small>"]:::held
  n30["A literal in a body is an error<br/><small>Architecture decision</small>"]:::held
  n31["A literal in a kind or a view is an error<br/><small>Architecture decision</small>"]:::held
  n32["tree-sitter says what it keeps aside<br/><small>Architecture decision</small>"]:::held
  n33["Every language is read alike, with tree-sitter<br/><small>Architecture decision</small>"]:::held
  n34["Code holds no hidden decision<br/><small>Architecture decision</small>"]:::held
  n35["What a writer writes is read back before it is written<br/><small>Architecture decision</small>"]:::held
  n36["An undecided value blocks; it does not crash<br/><small>Architecture decision</small>"]:::held
  n37["The sources of the origins are chosen<br/><small>Architecture decision</small>"]:::held
  n38["Every branch is classed by what decides it<br/><small>Architecture decision</small>"]:::held
  n39["The scenarios run each branch both ways<br/><small>Architecture decision</small>"]:::held
  n40["What the scenarios run is measured by V8<br/><small>Architecture decision</small>"]:::held
  n41["Who acts is declared<br/><small>Architecture decision</small>"]:::held
  n42["A change to a node is a claim<br/><small>Architecture decision</small>"]:::held
  n43["The graph: the description of a product<br/><small>Architecture decision</small>"]:::held
  n44["A project chooses the parts it publishes<br/><small>Architecture decision</small>"]:::held
  n45["A part of a value is removed by a removal<br/><small>Architecture decision</small>"]:::held
  n46["The laws are requirements<br/><small>Architecture decision</small>"]:::held
  n47["Without evidence, a status is unknown<br/><small>Architecture decision</small>"]:::held
  n48["The source carries the history<br/><small>Architecture decision</small>"]:::held
  n49["One output for each reader<br/><small>Architecture decision</small>"]:::held
  n50["What the scenarios run is measured on demand, and kept as evidence<br/><small>Architecture decision</small>"]:::held
  n51["Generations: frozen engines<br/><small>Architecture decision</small>"]:::held
  n52["Trame builds Trame<br/><small>Architecture decision</small>"]:::held
  n53["A product is delivered by a node of the graph<br/><small>Architecture decision</small>"]:::held
  n54["A project's packages installed by the engine, from the graph<br/><small>Architecture decision</small>"]:::held
  n55["Effects come from the vocabulary<br/><small>Architecture rule</small>"]:::held
  n56["Only commands write<br/><small>Architecture rule</small>"]:::held
  n57["Rendering does not read the graph<br/><small>Architecture rule</small>"]:::held
  n58["tsx<br/><small>Package</small>"]:::held
  n59["TypeScript<br/><small>Package</small>"]:::held
  n60["Types of Node.js<br/><small>Package</small>"]:::held
  n61["TypeScript 7<br/><small>Package</small>"]:::held
  n62["web-tree-sitter<br/><small>Package</small>"]:::held
  n63["Grammar of TypeScript<br/><small>Package</small>"]:::held
  n64["Grammar of HTML<br/><small>Package</small>"]:::held
  n65["Grammar of CSS<br/><small>Package</small>"]:::held
  n66["Grammar of Bash<br/><small>Package</small>"]:::held
  n67["Grammar of YAML<br/><small>Package</small>"]:::held
  n68["Grammar of HCL<br/><small>Package</small>"]:::held
  n69["esbuild<br/><small>Package</small>"]:::held
  n70["The command line<br/><small>Scenario</small>"]:::held
  n71["EngineReckons<br/><small>Scenario</small>"]:::held
  n72["The described engine compiles the example<br/><small>Scenario</small>"]:::held
  n73["Another project read apart<br/><small>Scenario</small>"]:::held
  n74["TypeScript 7 checks as TypeScript 6 does<br/><small>Scenario</small>"]:::held
  n75["Shipments run, evidence given<br/><small>Scenario</small>"]:::held
  n76["Each branch classed by what decides it<br/><small>Scenario</small>"]:::held
  n77["A library carries kinds<br/><small>Scenario</small>"]:::held
  n78["The documents write in the decided language<br/><small>Scenario</small>"]:::held
  n79["A body is read and checked<br/><small>Scenario</small>"]:::held
  n80["A component assembled<br/><small>Scenario</small>"]:::held
  n81["What an audience asks is written before the body<br/><small>Scenario</small>"]:::held
  n82["A body amended runs amended<br/><small>Scenario</small>"]:::held
  n83["The rules that guard an entry point are built with it<br/><small>Scenario</small>"]:::held
  n84["A Terraform module is checked<br/><small>Scenario</small>"]:::held
  n85["An advance, in memory<br/><small>Scenario</small>"]:::held
  n86["The doctor<br/><small>Scenario</small>"]:::held
  n87["The manifest written<br/><small>Scenario</small>"]:::held
  n88["The packages upgraded<br/><small>Scenario</small>"]:::held
  n89["A library released<br/><small>Scenario</small>"]:::held
  n90["The registry filled<br/><small>Scenario</small>"]:::held
  n91["A project judges harder, never softer<br/><small>Scenario</small>"]:::held
  n92["V8 counts each way<br/><small>Scenario</small>"]:::held
  n93["Measured on demand<br/><small>Scenario</small>"]:::held
  n94["A part of a value removed<br/><small>Scenario</small>"]:::held
  n95["Only the parts a project chooses are published<br/><small>Scenario</small>"]:::held
  n96["Stages shipped in order<br/><small>Scenario</small>"]:::held
  n97["The graph as before<br/><small>Scenario</small>"]:::held
  n98["The laws of the kinds hold<br/><small>Scenario</small>"]:::held
  n99["A published value changed<br/><small>Scenario</small>"]:::held
  n100["A command of a library the project chooses<br/><small>Scenario</small>"]:::held
  n101["A command of the project<br/><small>Scenario</small>"]:::held
  n102["The engine's API<br/><small>Scenario</small>"]:::held
  n103["An advance that stops, or refuses its candidate<br/><small>Scenario</small>"]:::held
  n104["A value amended<br/><small>Scenario</small>"]:::held
  n105["The packages audited<br/><small>Scenario</small>"]:::held
  n106["The page delivered<br/><small>Scenario</small>"]:::held
  n107["The example's page, as it assembles it<br/><small>Scenario</small>"]:::held
  n108["Evidence brought back<br/><small>Scenario</small>"]:::held
  n109["An adoption recorded<br/><small>Scenario</small>"]:::held
  n110["Evidence given for someone<br/><small>Scenario</small>"]:::held
  n111["A project repaired<br/><small>Scenario</small>"]:::held
  n112["An example's output written again<br/><small>Scenario</small>"]:::held
  n113["The examples of a project, met<br/><small>Scenario</small>"]:::held
  n114["A project started<br/><small>Scenario</small>"]:::held
  n115["A project's packages installed where they lie<br/><small>Scenario</small>"]:::held
  n116["Declarations published<br/><small>Scenario</small>"]:::held
  n117["A program given the person who ships<br/><small>Scenario</small>"]:::held
  n118["A component run<br/><small>Scenario</small>"]:::held
  n119["The laws, tested by their command<br/><small>Scenario</small>"]:::held
  n120["Trame's history is read on GitHub<br/><small>Scenario</small>"]:::held
  n121["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
  n122["A generation advanced in one command<br/><small>Scenario</small>"]:::held
  n123["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
  n124["Accept a candidate<br/><small>Requirement</small>"]:::held
  n125["Sort problems by severity<br/><small>Requirement</small>"]:::held
  n126["Ship only what holds<br/><small>Requirement</small>"]:::held
  n127["What belongs to a library<br/><small>Requirement</small>"]:::held
  n128["A release is settled<br/><small>Requirement</small>"]:::held
  n129["Answers without crashing<br/><small>Requirement</small>"]:::held
  n130["A blocking hole has an owner<br/><small>Requirement</small>"]:::held
  n131["The resolution returns only what it is given<br/><small>Requirement</small>"]:::held
  n132["Complete declaration<br/><small>Requirement</small>"]:::held
  n133["Complete declaration of a view<br/><small>Requirement</small>"]:::held
  n134["A hole says what is wrong by its code<br/><small>Requirement</small>"]:::held
  n135["Produces only the intermediate format<br/><small>Requirement</small>"]:::held
  n136["Same input, same answer<br/><small>Requirement</small>"]:::held
  n137["The resolution does not depend on the order<br/><small>Requirement</small>"]:::held
  n138["Without evidence, the status is unknown<br/><small>Requirement</small>"]:::held
  n139["Advance<br/><small>Entry point</small>"]:::held
  n140["The next generation<br/><small>Shipment</small>"]:::unknown
  n85 -->|Verifies| n139
  n85 -->|Depends on| n139
  n103 -->|Verifies| n139
  n103 -->|Depends on| n139
  n86 -->|Verifies| n9
  n86 -->|Depends on| n9
  n119 -->|Verifies| n7
  n119 -->|Depends on| n7
  n139 -->|Part of| n1
  n139 -->|Depends on| n124
  n9 -->|Part of| n1
  n7 -->|Part of| n1
  n137 -->|Refines| n136
  n137 -->|Depends on| n136
  n12 -->|Applied by| n1
  n12 -->|Applied by| n57
  n12 -->|Applied by| n56
  n12 -->|Applied by| n55
  n51 -->|Applied by| n139
  n51 -->|Applied by| n124
  n51 -->|Applied by| n97
  n14 -->|Applied by| n127
  n14 -->|Applied by| n139
  n21 -->|Applied by| n128
  n34 -->|Applied by| n55
  n34 -->|Applied by| n56
  n27 -->|Applied by| n57
  n23 -->|Applied by| n139
  n52 -->|Applied by| n139
  n52 -->|Applied by| n124
  n52 -->|Applied by| n72
  n52 -->|Applied by| n97
  n52 -->|Applied by| n98
  n15 -->|Applied by| n61
  n47 -->|Applied by| n98
  n6 -->|Checks| n0
  n6 -->|Run by| n7
  n8 -->|Checks| n0
  n8 -->|Run by| n9
  n4 -->|Run by| n5
  n4 -->|Verifies| n5
  n0 -->|Produced by| n1
  n2 -->|Produced by| n3
  n10 -->|Checks| n2
  n10 -->|Run by| n11
  n140 -->|Ships| n0
  n140 -->|Ships| n2
  n140 -->|Requires| n4
  n140 -->|Deployed by| n139
  n121 -->|Verifies| n11
  n121 -->|Depends on| n11
  n121 -->|Depends on| n2
  n11 -->|Depends on| n2
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | produce | [The candidate engine](sdlc.md#EngineCandidate) · `out/local/trame-cli.ts` | [Trame on the command line](architecture.md#TrameCli) | — | **unknown** | 19 December 2026 by claude  |
| 2 | produce | [The graph page](sdlc.md#GraphPage) · `trame-page.html` | [Export](../libs/commands/releases/0.10.0/docs/commands.md#Export) | — | **held** | 19 December 2026 by claude  |
| 3 | check | [What the scenarios run is measured](sdlc.md#CoverageMeasured) | [Coverage](../libs/commands/releases/0.10.0/docs/commands.md#Coverage), signed by [Trame's maintainers](sdlc.md#Maintainers) | — | **held** | passed, 19 December 2026 by claude  |
| 4 | check | [The candidate plays the laws](sdlc.md#CandidateKeepsTheLaws) | [Test the laws](commands.md#TestKinds), signed by [Trame's maintainers](sdlc.md#Maintainers) | — | **unknown** | passed, 19 December 2026 by claude  |
| 5 | check | [The candidate runs on the machine](sdlc.md#CandidateRunsOnTheMachine) | [Ask the machine](commands.md#Doctor), signed by [Trame's maintainers](sdlc.md#Maintainers) | — | **unknown** | passed, 19 December 2026 by claude  |
| 6 | check | [The graph page opens](sdlc.md#GraphPageOpens) | [Open the graph page](sdlc.md#OpenTheGraphPage), signed by [Trame's maintainers](sdlc.md#Maintainers) | — | **held** | passed, 19 December 2026 by claude  |
| 7 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 8 | prove | [The candidate engine](sdlc.md#EngineCandidate) | — | the shipment | **unknown** | 19 December 2026 by claude  |
| 9 | prove | [The graph page](sdlc.md#GraphPage) | — | the shipment | **held** | 19 December 2026 by claude  |
| 10 | prove | [What the scenarios run is measured](sdlc.md#CoverageMeasured) | [Coverage](../libs/commands/releases/0.10.0/docs/commands.md#Coverage), signed by [Trame's maintainers](sdlc.md#Maintainers) | the shipment | **held** | passed, 19 December 2026 by claude  |
| 11 | prove | [The engine: a graph like any product's](principles.md#EngineLayer) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Trame on the command line](architecture.md#TrameCli) | **held** |  |
| 12 | prove | [The words are in catalogs](principles.md#WordsInCatalogs) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Messages of the platform](messages.md#PlatformMessages) | **held** |  |
| 13 | prove | [A library is a Trame project, imported by path](principles.md#LibrariesAreProjects) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [What belongs to a library](libraries.md#LibraryOfAModule) | **held** |  |
| 14 | prove | [Types checked by TypeScript 7](principles.md#TypesCheckedByTypeScriptSeven) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Checked by TypeScript 7](platform.md#CheckedByTypeScriptSeven) | **held** |  |
| 15 | prove | [The graph is written in TypeScript](principles.md#GraphInTypeScript) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Documentation comment](conventions.md#DocComment) | **held** |  |
| 16 | prove | [The punctuation is the language's](documents.md#PunctuationOfTheLanguage) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Language](messages.md#Language) | **held** | 30 November 2026 by claude  |
| 17 | prove | [A catalog counts in its language](messages.md#CountsInTheLanguage) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Messages of the compiler](messages.md#CompilerMessages) | **held** |  |
| 18 | prove | [The prelude: the runtime of the language](principles.md#PreludeLayer) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [The prelude's public API](conventions.md#PreludeApi) | **held** |  |
| 19 | prove | [A key is made of its parts](principles.md#KeysOfParts) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Static reading](engine.md#StaticAnalysis) | **held** |  |
| 20 | prove | [A library is imported by its name](principles.md#LibrariesByName) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Project](engine.md#Project) | **held** |  |
| 21 | prove | [The prelude and the compiler know no kind of node](principles.md#NoKindInTheCore) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Project](engine.md#Project) | **held** |  |
| 22 | prove | [A package is used by its name](principles.md#PackagesByName) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Project](engine.md#Project) | **held** |  |
| 23 | prove | [Kinds and views: the vocabulary, as reviewed files](principles.md#VocabularyLayer) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Project](engine.md#Project) | **held** |  |
| 24 | prove | [The data a product carries is a dataset](principles.md#DataAsDatasets) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Fingerprints](engine.md#Fingerprints) | **held** |  |
| 25 | prove | [The language receives the graph's values](engine.md#TheLanguageReceivesTheGraph) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Graph](engine.md#GraphApi) | **held** |  |
| 26 | prove | [The traversal API is the only way to read the graph](principles.md#OneWayToRead) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Graph](engine.md#GraphApi) | **held** |  |
| 27 | prove | [A rule's cases are measured](principles.md#RulesCasesMeasured) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Graph](engine.md#GraphApi) | **held** |  |
| 28 | prove | [A scenario decides for itself](principles.md#ScenariosDecideForThemselves) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Graph](engine.md#GraphApi) | **held** |  |
| 29 | prove | [A literal in a body is an error](principles.md#EveryLiteralDeclared) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Syntax reader](syntax.md#SyntaxReader) | **held** |  |
| 30 | prove | [A literal in a kind or a view is an error](principles.md#NoLiteralInTheLanguage) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Syntax reader](syntax.md#SyntaxReader) | **held** |  |
| 31 | prove | [tree-sitter says what it keeps aside](syntax.md#PredicatesAsTreeSitterReadsThem) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Syntax reader](syntax.md#SyntaxReader) | **held** |  |
| 32 | prove | [Every language is read alike, with tree-sitter](syntax.md#ReadLanguagesAlike) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Syntax reader](syntax.md#SyntaxReader) | **held** |  |
| 33 | prove | [Code holds no hidden decision](principles.md#NoHiddenDecision) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Checks of a body](syntax.md#BodyChecks) | **held** |  |
| 34 | prove | [What a writer writes is read back before it is written](languages.md#ReadBackWhatIsWritten) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Drivers](languages.md#Drivers) | **held** |  |
| 35 | prove | [An undecided value blocks; it does not crash](principles.md#UndecidedBlocks) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Wiring](engine.md#Wiring) | **held** |  |
| 36 | prove | [The sources of the origins are chosen](platform.md#OriginsChosen) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Packages by their origin](platform.md#PackagesByOrigin) | **held** |  |
| 37 | prove | [Every branch is classed by what decides it](branches.md#EveryBranchClassed) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [What a dependency brings a branch](branches.md#WhatADependencyGives) | **held** |  |
| 38 | prove | [The scenarios run each branch both ways](branches.md#BranchesRunBothWays) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Which branches the scenarios run both ways](branches.md#BranchesTested) | **held** |  |
| 39 | prove | [What the scenarios run is measured by V8](platform.md#MeasuredByV8OnTheMachine) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [V8's coverage](platform.md#V8Coverage) | **held** |  |
| 40 | prove | [Who acts is declared](principles.md#ActorsDeclared) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Compiler](engine.md#Compiler) | **held** |  |
| 41 | prove | [A change to a node is a claim](principles.md#ChangesAreClaims) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Compiler](engine.md#Compiler) | **held** |  |
| 42 | prove | [The graph: the description of a product](principles.md#GraphLayer) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Compiler](engine.md#Compiler) | **held** |  |
| 43 | prove | [A project chooses the parts it publishes](principles.md#PublicationChosen) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Compiler](engine.md#Compiler) | **held** |  |
| 44 | prove | [A part of a value is removed by a removal](principles.md#RemovedByARemoval) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Compiler](engine.md#Compiler) | **held** |  |
| 45 | prove | [The laws are requirements](engine.md#LawsAreRequirements) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Laws](engine.md#Laws) | **held** |  |
| 46 | prove | [Without evidence, a status is unknown](principles.md#UnknownWithoutEvidence) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Laws](engine.md#Laws) | **held** |  |
| 47 | prove | [The source carries the history](principles.md#HistoryInTheSource) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Lock](engine.md#Lock) | **held** |  |
| 48 | prove | [One output for each reader](principles.md#OneOutputPerReader) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Machine outputs](engine.md#MachineOutputs) | **held** |  |
| 49 | prove | [What the scenarios run is measured on demand, and kept as evidence](commands.md#MeasureAsEvidence) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [A measure in a fresh process](engine.md#FreshMeasure) | **held** |  |
| 50 | prove | [Generations: frozen engines](principles.md#GenerationLayer) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Accept a candidate](generations.md#AcceptCandidate) | **held** |  |
| 51 | prove | [Trame builds Trame](principles.md#TrameBuildsTrame) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Accept a candidate](generations.md#AcceptCandidate) | **held** |  |
| 52 | prove | [A product is delivered by a node of the graph](principles.md#DeliveredByTheGraph) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Style of a delivered page](delivery.md#DeliveredStyle) | **held** |  |
| 53 | prove | [A project's packages installed by the engine, from the graph](commands.md#InstalledByTheEngine) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Where the packages a project reads lie](engine.md#PackagesWhereTheyLie) | **held** |  |
| 54 | prove | [Effects come from the vocabulary](architecture.md#KnownEffects) | — | [The rules of the architecture hold](sdlc.md#ArchitectureRuled) | **held** |  |
| 55 | prove | [Only commands write](architecture.md#OnlyCommandsWrite) | — | [The rules of the architecture hold](sdlc.md#ArchitectureRuled) | **held** |  |
| 56 | prove | [Rendering does not read the graph](architecture.md#RenderingWithoutGraph) | — | [The rules of the architecture hold](sdlc.md#ArchitectureRuled) | **held** |  |
| 57 | prove | [The candidate plays the laws](sdlc.md#CandidateKeepsTheLaws) | [Test the laws](commands.md#TestKinds), signed by [Trame's maintainers](sdlc.md#Maintainers) | [The candidate is checked by programs](sdlc.md#CandidateChecked) via [The candidate engine](sdlc.md#EngineCandidate) | **unknown** | passed, 19 December 2026 by claude  |
| 58 | prove | [The candidate runs on the machine](sdlc.md#CandidateRunsOnTheMachine) | [Ask the machine](commands.md#Doctor), signed by [Trame's maintainers](sdlc.md#Maintainers) | [The candidate is checked by programs](sdlc.md#CandidateChecked) via [The candidate engine](sdlc.md#EngineCandidate) | **unknown** | passed, 19 December 2026 by claude  |
| 59 | prove | [The graph page opens](sdlc.md#GraphPageOpens) | [Open the graph page](sdlc.md#OpenTheGraphPage), signed by [Trame's maintainers](sdlc.md#Maintainers) | [The candidate is checked by programs](sdlc.md#CandidateChecked) via [The graph page](sdlc.md#GraphPage) | **held** | passed, 19 December 2026 by claude  |
| 60 | prove | [tsx](packages.md#TsxPackage) | — | [The packages are safe](sdlc.md#EnginePackagesSafe) via [tsx loader](platform.md#TsxLoader) | **held** | 11 December 2026 by   |
| 61 | prove | [TypeScript](packages.md#TypeScriptPackage) | — | [The packages are safe](sdlc.md#EnginePackagesSafe) via [TypeScript compiler](platform.md#RealTypeScript) | **held** | 11 December 2026 by   |
| 62 | prove | [Types of Node.js](packages.md#NodeTypes) | — | [The packages are safe](sdlc.md#EnginePackagesSafe) via [TypeScript compiler](platform.md#RealTypeScript) | **held** | 11 December 2026 by   |
| 63 | prove | [TypeScript 7](packages.md#TypeScriptSevenPackage) | — | [The packages are safe](sdlc.md#EnginePackagesSafe) via [Checked by TypeScript 7](platform.md#CheckedByTypeScriptSeven) | **held** | 11 December 2026 by   |
| 64 | prove | [web-tree-sitter](packages.md#WebTreeSitterPackage) | — | [The packages are safe](sdlc.md#EnginePackagesSafe) via [tree-sitter in WebAssembly](platform.md#WebTreeSitter) | **held** | 11 December 2026 by   |
| 65 | prove | [Grammar of TypeScript](packages.md#TypeScriptGrammar) | — | [The packages are safe](sdlc.md#EnginePackagesSafe) via [tree-sitter in WebAssembly](platform.md#WebTreeSitter) | **held** | 11 December 2026 by   |
| 66 | prove | [Grammar of HTML](packages.md#HtmlGrammar) | — | [The packages are safe](sdlc.md#EnginePackagesSafe) via [tree-sitter in WebAssembly](platform.md#WebTreeSitter) | **held** | 11 December 2026 by   |
| 67 | prove | [Grammar of CSS](packages.md#CssGrammar) | — | [The packages are safe](sdlc.md#EnginePackagesSafe) via [tree-sitter in WebAssembly](platform.md#WebTreeSitter) | **held** | 11 December 2026 by   |
| 68 | prove | [Grammar of Bash](packages.md#BashGrammar) | — | [The packages are safe](sdlc.md#EnginePackagesSafe) via [tree-sitter in WebAssembly](platform.md#WebTreeSitter) | **held** | 11 December 2026 by   |
| 69 | prove | [Grammar of YAML](packages.md#YamlGrammar) | — | [The packages are safe](sdlc.md#EnginePackagesSafe) via [tree-sitter in WebAssembly](platform.md#WebTreeSitter) | **held** | 11 December 2026 by   |
| 70 | prove | [Grammar of HCL](packages.md#HclGrammar) | — | [The packages are safe](sdlc.md#EnginePackagesSafe) via [Terraform](terraform.md#Terraform) | **held** | 11 December 2026 by   |
| 71 | prove | [esbuild](packages.md#EsbuildPackage) | — | [The packages are safe](sdlc.md#EnginePackagesSafe) via [esbuild](platform.md#Esbuild) | **held** | 11 December 2026 by   |
| 72 | prove | [The command line](command-scenarios.md#CommandLineChooses) | — | [The engine is verified](sdlc.md#EngineVerified) via [Command line](platform.md#NodeCommandLine) | **held** |  |
| 73 | prove | [EngineReckons](scenarios.md#EngineReckons) | — | [The engine is verified](sdlc.md#EngineVerified) via [Cycles](engine.md#Cycles) | **held** |  |
| 74 | prove | [The described engine compiles the example](scenarios.md#CompileExample) | — | [The engine is verified](sdlc.md#EngineVerified) via [Trame's prelude](platform.md#TramePrelude) | **held** |  |
| 75 | prove | [Another project read apart](scenarios.md#ReadApart) | — | [The engine is verified](sdlc.md#EngineVerified) via [tsx loader](platform.md#TsxLoader) | **held** |  |
| 76 | prove | [TypeScript 7 checks as TypeScript 6 does](scenarios.md#TypesCheckedAsTypeScriptSixChecks) | — | [The engine is verified](sdlc.md#EngineVerified) via [Checked by TypeScript 7](platform.md#CheckedByTypeScriptSeven) | **held** |  |
| 77 | prove | [Shipments run, evidence given](command-scenarios.md#ShipmentsRun) | — | [The engine is verified](sdlc.md#EngineVerified) via [SHA-256 hashes](platform.md#NodeHashing) | **held** |  |
| 78 | prove | [Each branch classed by what decides it](scenarios.md#BranchesClassed) | — | [The engine is verified](sdlc.md#EngineVerified) via [Static reading](engine.md#StaticAnalysis) | **held** |  |
| 79 | prove | [A library carries kinds](command-scenarios.md#KindsCarried) | — | [The engine is verified](sdlc.md#EngineVerified) via [Project](engine.md#Project) | **held** |  |
| 80 | prove | [The documents write in the decided language](scenarios.md#DocumentWords) | — | [The engine is verified](sdlc.md#EngineVerified) via [Order of versions](packages.md#VersionOrder) | **held** |  |
| 81 | prove | [A body is read and checked](command-scenarios.md#BodiesReadAndChecked) | — | [The engine is verified](sdlc.md#EngineVerified) via [tree-sitter in WebAssembly](platform.md#WebTreeSitter) | **held** |  |
| 82 | prove | [A component assembled](command-scenarios.md#ComponentAssembled) | — | [The engine is verified](sdlc.md#EngineVerified) via [TypeScript writer](typescript.md#TypeScriptWriter) | **held** |  |
| 83 | prove | [What an audience asks is written before the body](scenarios.md#AdmissionWrittenBeforeTheBody) | — | [The engine is verified](sdlc.md#EngineVerified) via [TypeScript writer](typescript.md#TypeScriptWriter) | **held** |  |
| 84 | prove | [A body amended runs amended](scenarios.md#AmendedBodiesRun) | — | [The engine is verified](sdlc.md#EngineVerified) via [TypeScript writer](typescript.md#TypeScriptWriter) | **held** |  |
| 85 | prove | [The rules that guard an entry point are built with it](scenarios.md#GuardsBuiltWithTheEntry) | — | [The engine is verified](sdlc.md#EngineVerified) via [TypeScript writer](typescript.md#TypeScriptWriter) | **held** |  |
| 86 | prove | [A Terraform module is checked](command-scenarios.md#TerraformModulesChecked) | — | [The engine is verified](sdlc.md#EngineVerified) via [Checks of a Terraform module](terraform.md#TerraformChecks) | **held** |  |
| 87 | prove | [An advance, in memory](command-scenarios.md#AdvanceInMemory) | — | [The engine is verified](sdlc.md#EngineVerified) via [The fingerprint of an engine](engine.md#EngineFingerprint) | **held** |  |
| 88 | prove | [The doctor](command-scenarios.md#DoctorAsks) | — | [The engine is verified](sdlc.md#EngineVerified) via [The runs of a project](engine.md#ProjectRuns) | **held** |  |
| 89 | prove | [The manifest written](command-scenarios.md#ManifestWritten) | — | [The engine is verified](sdlc.md#EngineVerified) via [Packages by their local path](platform.md#LocalPaths) | **held** |  |
| 90 | prove | [The packages upgraded](command-scenarios.md#PackagesUpgraded) | — | [The engine is verified](sdlc.md#EngineVerified) via [Packages by their local path](platform.md#LocalPaths) | **held** |  |
| 91 | prove | [A library released](command-scenarios.md#LibraryReleased) | — | [The engine is verified](sdlc.md#EngineVerified) via [Packages from the local registry](platform.md#LocalRegistry) | **held** |  |
| 92 | prove | [The registry filled](command-scenarios.md#RegistryFilled) | — | [The engine is verified](sdlc.md#EngineVerified) via [Packages from the local registry](platform.md#LocalRegistry) | **held** |  |
| 93 | prove | [A project judges harder, never softer](scenarios.md#JudgingHarder) | — | [The engine is verified](sdlc.md#EngineVerified) via [Judged harder](engine.md#JudgedHarder) | **held** |  |
| 94 | prove | [V8 counts each way](scenarios.md#CountedEachWay) | — | [The engine is verified](sdlc.md#EngineVerified) via [V8's coverage](platform.md#V8Coverage) | **held** |  |
| 95 | prove | [Measured on demand](command-scenarios.md#MeasuredOnDemand) | — | [The engine is verified](sdlc.md#EngineVerified) via [Compiler](engine.md#Compiler) | **held** |  |
| 96 | prove | [A part of a value removed](command-scenarios.md#PartRemoved) | — | [The engine is verified](sdlc.md#EngineVerified) via [Compiler](engine.md#Compiler) | **held** |  |
| 97 | prove | [Only the parts a project chooses are published](command-scenarios.md#PartsChosenPublished) | — | [The engine is verified](sdlc.md#EngineVerified) via [Compiler](engine.md#Compiler) | **held** |  |
| 98 | prove | [Stages shipped in order](command-scenarios.md#StagesShipped) | — | [The engine is verified](sdlc.md#EngineVerified) via [A shipment's pipeline](engine.md#ShipmentPipeline) | **held** |  |
| 99 | prove | [The graph as before](scenarios.md#GraphLikeBefore) | — | [The engine is verified](sdlc.md#EngineVerified) via [Compilation API](engine.md#CompilationApi) | **held** |  |
| 100 | prove | [The laws of the kinds hold](scenarios.md#KindLaws) | — | [The engine is verified](sdlc.md#EngineVerified) via [Laws](engine.md#Laws) | **held** |  |
| 101 | prove | [A published value changed](command-scenarios.md#PublishedValueChanged) | — | [The engine is verified](sdlc.md#EngineVerified) via [Lock](engine.md#Lock) | **held** |  |
| 102 | prove | [A command of a library the project chooses](command-scenarios.md#LibraryCommandRun) | — | [The engine is verified](sdlc.md#EngineVerified) via [The project's commands](commands.md#ProjectCommands) | **held** |  |
| 103 | prove | [A command of the project](command-scenarios.md#ProjectCommandRun) | — | [The engine is verified](sdlc.md#EngineVerified) via [The project's commands](commands.md#ProjectCommands) | **held** |  |
| 104 | prove | [The engine's API](command-scenarios.md#EngineApiGiven) | — | [The engine is verified](sdlc.md#EngineVerified) via [Payload](engine.md#PayloadBuilder) | **held** |  |
| 105 | prove | [An advance that stops, or refuses its candidate](command-scenarios.md#AdvanceStopsOrRefuses) | — | [The engine is verified](sdlc.md#EngineVerified) via [Advance](commands.md#Advance) | **held** |  |
| 106 | prove | [A value amended](command-scenarios.md#ValueAmended) | — | [The engine is verified](sdlc.md#EngineVerified) via [An amendment prepared](commands.md#Amending) | **held** |  |
| 107 | prove | [The packages audited](command-scenarios.md#PackagesAudited) | — | [The engine is verified](sdlc.md#EngineVerified) via [Audit the packages](commands.md#Audit) | **held** |  |
| 108 | prove | [The page delivered](command-scenarios.md#PageDelivered) | — | [The engine is verified](sdlc.md#EngineVerified) via [The names a bundle is led by](delivery.md#NamesLed) | **held** |  |
| 109 | prove | [The example's page, as it assembles it](command-scenarios.md#PageAsTheProjectAssemblesIt) | — | [The engine is verified](sdlc.md#EngineVerified) via [The project's page](commands.md#ProjectPage) | **held** |  |
| 110 | prove | [Evidence brought back](command-scenarios.md#EvidenceBroughtBack) | — | [The engine is verified](sdlc.md#EngineVerified) via [Evidence of the SDLC](shipping.md#SdlcEvidence) | **held** |  |
| 111 | prove | [An adoption recorded](command-scenarios.md#AdoptionRecorded) | — | [The engine is verified](sdlc.md#EngineVerified) via [Evidence given](commands.md#EvidenceGiving) | **held** |  |
| 112 | prove | [Evidence given for someone](command-scenarios.md#EvidenceForSomeone) | — | [The engine is verified](sdlc.md#EngineVerified) via [Evidence given](commands.md#EvidenceGiving) | **held** |  |
| 113 | prove | [A project repaired](command-scenarios.md#ProjectRepaired) | — | [The engine is verified](sdlc.md#EngineVerified) via [The add-ons of a command the engine keeps](commands.md#AddOns) | **held** |  |
| 114 | prove | [An example's output written again](command-scenarios.md#ExampleOutputRewritten) | — | [The engine is verified](sdlc.md#EngineVerified) via [Rewriting an example](commands.md#ExampleRewriting) | **held** |  |
| 115 | prove | [The examples of a project, met](command-scenarios.md#ExamplesMet) | — | [The engine is verified](sdlc.md#EngineVerified) via [Examples](commands.md#Examples) | **held** |  |
| 116 | prove | [A project started](command-scenarios.md#ProjectStarted) | — | [The engine is verified](sdlc.md#EngineVerified) via [A module of references](commands.md#ReferencesModule) | **held** |  |
| 117 | prove | [A project's packages installed where they lie](command-scenarios.md#PackagesInstalledWhereTheyLie) | — | [The engine is verified](sdlc.md#EngineVerified) via [What a project of Trame's repository reads](sdlc.md#ReadAsTheRepositorySays) | **held** |  |
| 118 | prove | [Declarations published](command-scenarios.md#DeclarationsPublished) | — | [The engine is verified](sdlc.md#EngineVerified) via [Publish](commands.md#Publish) | **held** |  |
| 119 | prove | [A program given the person who ships](command-scenarios.md#ProgramsGivenThePerson) | — | [The engine is verified](sdlc.md#EngineVerified) via [Who a program is given](shipping.md#ProgramPerson) | **held** |  |
| 120 | prove | [A component run](command-scenarios.md#ComponentRun) | — | [The engine is verified](sdlc.md#EngineVerified) via [Run a component](commands.md#Run) | **held** |  |
| 121 | prove | [The laws, tested by their command](command-scenarios.md#LawsTested) | — | [The engine is verified](sdlc.md#EngineVerified) via [Test the laws](commands.md#TestKinds) | **held** |  |
| 122 | prove | [Trame's history is read on GitHub](sdlc.md#OurHistoryLinked) | — | [The engine is verified](sdlc.md#EngineVerified) via [Where Trame is on GitHub](sdlc.md#OurPlaceOnGitHub) | **held** |  |
| 123 | prove | [The graph page is opened as a person would](sdlc.md#OpeningTheGraphPage) | — | [The engine is verified](sdlc.md#EngineVerified) via [Open the graph page](sdlc.md#OpenTheGraphPage) | **held** |  |
| 124 | prove | [A generation advanced in one command](sdlc.md#AdvancedInOneCommand) | — | [The engine is verified](sdlc.md#EngineVerified) via [Advance](sdlc.md#AdvanceAGeneration) | **held** |  |
| 125 | prove | [The repository is set as the graph decides](sdlc.md#SettingTheRepository) | — | [The engine is verified](sdlc.md#EngineVerified) via [Set the repository's settings](sdlc.md#ApplyTheRepositorySettings) | **held** |  |
| 126 | prove | [Accept a candidate](generations.md#AcceptCandidate) | — | [The language serves what it says](sdlc.md#LanguageServed) via [Sort problems by severity](product.md#SeverityOrder) | **held** |  |
| 127 | prove | [Sort problems by severity](product.md#SeverityOrder) | — | [The language serves what it says](sdlc.md#LanguageServed) | **held** |  |
| 128 | prove | [Ship only what holds](shipping.md#ShipOnlyWhatHolds) | — | [The language serves what it says](sdlc.md#LanguageServed) via [Sort problems by severity](product.md#SeverityOrder) | **held** |  |
| 129 | prove | [What belongs to a library](libraries.md#LibraryOfAModule) | — | [The language serves what it says](sdlc.md#LanguageServed) | **held** |  |
| 130 | prove | [A release is settled](libraries.md#ReleaseIsSettled) | — | [The language serves what it says](sdlc.md#LanguageServed) via [What belongs to a library](libraries.md#LibraryOfAModule) | **held** |  |
| 131 | prove | [Answers without crashing](laws.md#AnswersWithoutCrashing) | — | [The language serves what it says](sdlc.md#LanguageServed) via [Complete declaration](laws.md#CompleteDeclaration) | **held** |  |
| 132 | prove | [A blocking hole has an owner](laws.md#BlockingHoleHasOwner) | — | [The language serves what it says](sdlc.md#LanguageServed) via [Complete declaration](laws.md#CompleteDeclaration) | **held** |  |
| 133 | prove | [The resolution returns only what it is given](laws.md#ClosedResolution) | — | [The language serves what it says](sdlc.md#LanguageServed) via [Complete declaration](laws.md#CompleteDeclaration) | **held** |  |
| 134 | prove | [Complete declaration](laws.md#CompleteDeclaration) | — | [The language serves what it says](sdlc.md#LanguageServed) | **held** |  |
| 135 | prove | [Complete declaration of a view](laws.md#CompleteViewDeclaration) | — | [The language serves what it says](sdlc.md#LanguageServed) via [Complete declaration](laws.md#CompleteDeclaration) | **held** |  |
| 136 | prove | [A hole says what is wrong by its code](laws.md#HoleHasCode) | — | [The language serves what it says](sdlc.md#LanguageServed) via [Complete declaration](laws.md#CompleteDeclaration) | **held** |  |
| 137 | prove | [Produces only the intermediate format](laws.md#IntermediateFormatOnly) | — | [The language serves what it says](sdlc.md#LanguageServed) via [Complete declaration](laws.md#CompleteDeclaration) | **held** |  |
| 138 | prove | [Same input, same answer](laws.md#SameInputSameAnswer) | — | [The language serves what it says](sdlc.md#LanguageServed) via [Complete declaration](laws.md#CompleteDeclaration) | **held** |  |
| 139 | prove | [The resolution does not depend on the order](laws.md#OrderFree) | — | [The language serves what it says](sdlc.md#LanguageServed) via [Complete declaration](laws.md#CompleteDeclaration) | **held** |  |
| 140 | prove | [Without evidence, the status is unknown](laws.md#UnknownWithoutEvidence) | — | [The language serves what it says](sdlc.md#LanguageServed) via [Complete declaration](laws.md#CompleteDeclaration) | **held** |  |
| 141 | deploy | [Advance](commands.md#Advance) | itself | — | **held** | 19 December 2026 by claude  |
| 142 | record | [The next generation](sdlc.md#NextGeneration) | — | — | **unknown** | 19 December 2026 by claude `evidence/shipments/NextGeneration-2026-12-19-75006669.json` |

`trame ship NextGeneration --by <name>`

<a id="OnNpm"></a>

## On npm

> **On npm does not ship yet: 1 of 2 obligations holds.**

For the target npm; its programs are assembled for [Local](architecture.md#Local).

Run elsewhere by [The npm workflow](sdlc.md#NpmWorkflow), written from this pipeline by trame ship.

```mermaid
flowchart TB
  n0["The engine<br/><small>Artefact</small>"]:::unknown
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
| 1 | produce | [The engine](sdlc.md#TheEngine) · `src` | — | — | **unknown** | 10 December 2026 by claude  |
| 2 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 3 | prove | [The engine](sdlc.md#TheEngine) | — | the shipment | **unknown** | 10 December 2026 by claude  |
| 4 | deploy | [Published on npm](../libs/npm/releases/0.4.0/docs/publication.md#PublishOnNpm) | itself | — | **held** |  |
| 5 | record | [On npm](sdlc.md#OnNpm) | — | — | **unknown** |  |

`trame ship OnNpm --by <name>`

<a id="RepositorySet"></a>

## The repository as decided

> **The repository as decided does not ship yet: 7 of 9 obligations hold.**

For the target github; its programs are assembled for [Local](architecture.md#Local).

```mermaid
flowchart TB
  n0["The candidate engine<br/><small>Artefact</small>"]:::unknown
  n1["Trame on the command line<br/><small>Component</small>"]:::neutral
  n2["The repository is read from GitHub<br/><small>Check</small>"]:::unknown
  n3["Read the repository's settings<br/><small>Entry point</small>"]:::held
  n4["The candidate runs on the machine<br/><small>Check</small>"]:::unknown
  n5["Ask the machine<br/><small>Entry point</small>"]:::held
  n6["Effects come from the vocabulary<br/><small>Architecture rule</small>"]:::held
  n7["Only commands write<br/><small>Architecture rule</small>"]:::held
  n8["Rendering does not read the graph<br/><small>Architecture rule</small>"]:::held
  n9["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
  n10["A generation advanced in one command<br/><small>Scenario</small>"]:::held
  n11["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
  n12["Set the repository's settings<br/><small>Entry point</small>"]:::held
  n13["The repository as decided<br/><small>Shipment</small>"]:::unknown
  n5 -->|Part of| n1
  n4 -->|Checks| n0
  n4 -->|Run by| n5
  n0 -->|Produced by| n1
  n2 -->|Run by| n3
  n13 -->|Requires| n2
  n13 -->|Deployed by| n12
  n9 -->|Verifies| n3
  n9 -->|Verifies| n12
  n9 -->|Depends on| n3
  n9 -->|Depends on| n12
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | produce | [The candidate engine](sdlc.md#EngineCandidate) · `out/local/trame-cli.ts` | [Trame on the command line](architecture.md#TrameCli) | — | **unknown** | 19 December 2026 by claude  |
| 2 | check | [The repository is read from GitHub](sdlc.md#RepositoryRead) | [Read the repository's settings](sdlc.md#ReadTheRepositorySettings), signed by [Trame's maintainers](sdlc.md#Maintainers) | — | **unknown** | passed, 20 November 2026 by claude  |
| 3 | check | [The candidate runs on the machine](sdlc.md#CandidateRunsOnTheMachine) | [Ask the machine](commands.md#Doctor), signed by [Trame's maintainers](sdlc.md#Maintainers) | — | **unknown** | passed, 19 December 2026 by claude  |
| 4 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 5 | prove | [The repository is read from GitHub](sdlc.md#RepositoryRead) | [Read the repository's settings](sdlc.md#ReadTheRepositorySettings), signed by [Trame's maintainers](sdlc.md#Maintainers) | the shipment | **unknown** | passed, 20 November 2026 by claude  |
| 6 | prove | [Effects come from the vocabulary](architecture.md#KnownEffects) | — | [The rules of the architecture hold](sdlc.md#ArchitectureRuled) | **held** |  |
| 7 | prove | [Only commands write](architecture.md#OnlyCommandsWrite) | — | [The rules of the architecture hold](sdlc.md#ArchitectureRuled) | **held** |  |
| 8 | prove | [Rendering does not read the graph](architecture.md#RenderingWithoutGraph) | — | [The rules of the architecture hold](sdlc.md#ArchitectureRuled) | **held** |  |
| 9 | prove | [The repository is set as the graph decides](sdlc.md#SettingTheRepository) | — | [The engine is verified](sdlc.md#EngineVerified) via [Set the repository's settings](sdlc.md#ApplyTheRepositorySettings) | **held** |  |
| 10 | prove | [The candidate runs on the machine](sdlc.md#CandidateRunsOnTheMachine) | [Ask the machine](commands.md#Doctor), signed by [Trame's maintainers](sdlc.md#Maintainers) | [The engine is verified](sdlc.md#EngineVerified) via [Node process](platform.md#NodeProcess) | **unknown** | passed, 19 December 2026 by claude  |
| 11 | prove | [A generation advanced in one command](sdlc.md#AdvancedInOneCommand) | — | [The engine is verified](sdlc.md#EngineVerified) via [Advance](sdlc.md#AdvanceAGeneration) | **held** |  |
| 12 | prove | [The graph page is opened as a person would](sdlc.md#OpeningTheGraphPage) | — | [The engine is verified](sdlc.md#EngineVerified) via [What the graph page is asked](sdlc.md#GraphPageSelectors) | **held** |  |
| 13 | deploy | [Set the repository's settings](sdlc.md#ApplyTheRepositorySettings) | itself | — | **held** |  |
| 14 | record | [The repository as decided](sdlc.md#RepositorySet) | — | — | **unknown** |  |

`trame ship RepositorySet --by <name>`

<a id="RunnersWritten"></a>

## The files that run it elsewhere

> **The files that run it elsewhere ships: every obligation holds.**

For the target repository.

```mermaid
flowchart TB
  n0["The npm workflow<br/><small>Artefact</small>"]:::held
  n1["A workflow of GitHub Actions<br/><small>Syntax element</small>"]:::held
  n2["The pull requests' workflow<br/><small>Artefact</small>"]:::held
  n3["The site's workflow<br/><small>Artefact</small>"]:::held
  n4["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
  n0 -->|Produced by| n1
  n2 -->|Produced by| n1
  n4 -->|Ships| n2
  n4 -->|Ships| n3
  n4 -->|Ships| n0
  n3 -->|Produced by| n1
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | produce | [The npm workflow](sdlc.md#NpmWorkflow) · `.github/workflows/trame-npm.yml` | [A workflow of GitHub Actions](../ci/releases/0.16.0/docs/github.md#GitHubWorkflow) | — | **held** | 19 December 2026 by claude  |
| 2 | produce | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) · `.github/workflows/trame-pull-request.yml` | [A workflow of GitHub Actions](../ci/releases/0.16.0/docs/github.md#GitHubWorkflow) | — | **held** | 19 December 2026 by claude  |
| 3 | produce | [The site's workflow](sdlc.md#SiteWorkflow) · `.github/workflows/trame-site.yml` | [A workflow of GitHub Actions](../ci/releases/0.16.0/docs/github.md#GitHubWorkflow) | — | **held** | 19 December 2026 by claude  |
| 4 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 5 | prove | [The npm workflow](sdlc.md#NpmWorkflow) | — | the shipment | **held** | 19 December 2026 by claude  |
| 6 | prove | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | — | the shipment | **held** | 19 December 2026 by claude  |
| 7 | prove | [The site's workflow](sdlc.md#SiteWorkflow) | — | the shipment | **held** | 19 December 2026 by claude  |
| 8 | record | [The files that run it elsewhere](sdlc.md#RunnersWritten) | — | — | **held** | 19 December 2026 by claude `evidence/shipments/RunnersWritten-2026-12-19-b883c5f9.json` |

`trame ship RunnersWritten --by <name>`

<a id="SiteOnPages"></a>

## The site on GitHub Pages

> **The site on GitHub Pages does not ship yet: 4 of 5 obligations hold.**

For the target pages; its programs are assembled for [Local](architecture.md#Local).

Run elsewhere by [The site's workflow](sdlc.md#SiteWorkflow), written from this pipeline by trame ship.

```mermaid
flowchart TB
  n0["The repository's site<br/><small>Artefact</small>"]:::unknown
  n1["Make the repository's site<br/><small>Entry point</small>"]:::held
  n2["Effects come from the vocabulary<br/><small>Architecture rule</small>"]:::held
  n3["Only commands write<br/><small>Architecture rule</small>"]:::held
  n4["Rendering does not read the graph<br/><small>Architecture rule</small>"]:::held
  n5["The site on GitHub Pages<br/><small>Shipment</small>"]:::unknown
  n0 -->|Produced by| n1
  n5 -->|Ships| n0
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | produce | [The repository's site](sdlc.md#SiteFiles) · `site` | [Make the repository's site](../std/releases/0.53.0/docs/commands.md#MakeSite) | — | **unknown** |  |
| 2 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 3 | prove | [The repository's site](sdlc.md#SiteFiles) | — | the shipment | **unknown** |  |
| 4 | prove | [Effects come from the vocabulary](architecture.md#KnownEffects) | — | [The rules of the architecture hold](sdlc.md#ArchitectureRuled) | **held** |  |
| 5 | prove | [Only commands write](architecture.md#OnlyCommandsWrite) | — | [The rules of the architecture hold](sdlc.md#ArchitectureRuled) | **held** |  |
| 6 | prove | [Rendering does not read the graph](architecture.md#RenderingWithoutGraph) | — | [The rules of the architecture hold](sdlc.md#ArchitectureRuled) | **held** |  |
| 7 | record | [The site on GitHub Pages](sdlc.md#SiteOnPages) | — | — | **unknown** |  |

`trame ship SiteOnPages --by <name>`
