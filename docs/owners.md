# Owners

*What each person must decide, settle or watch on 11 December 2026, and what they own.*

| Owner | To decide or settle | Errors | To watch | Owns |
|---|---|---|---|---|
| Trame's maintainers | 0 | 0 | 4 | 0 |
| claude | 0 | 0 | 0 | 9 |
| trame | 0 | 0 | 22 | 703 |

<a id="Trame's maintainers"></a>

## Trame's maintainers

- Held by: ghalaax and claude

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `check-awaited` | To run: trame ship runs it on the artefacts it checks | [The keys our people declare are those GitHub publishes](sdlc.md#KeysAsPublished) | Trame's maintainers |  |
| warning | `check-stale` | Checked on another build of its artefacts, by another version of its program or another engine: to check again | [The machine has what Trame needs](sdlc.md#MachineAsked) | Trame's maintainers |  |
| warning | `check-stale` | Checked on another build of its artefacts, by another version of its program or another engine: to check again | [trame plan runs in the engine](sdlc.md#PlanRunsInTheEngine) | Trame's maintainers |  |
| warning | `check-stale` | Checked on another build of its artefacts, by another version of its program or another engine: to check again | [The repository is read from GitHub](sdlc.md#RepositoryRead) | Trame's maintainers |  |

<a id="claude"></a>

## claude

- Holds the roles: [Trame's maintainers](sdlc.md#Maintainers)

Nothing to decide or watch.

### Owns

| Node | Kind | State |
|---|---|---|
| [C7: the example plays signing in and being admitted (SignedInDrivers), the rules that guard a reservation](scenarios.md#ExampleShapeAmendment) | Amendment | in force |
| [C7, the end: the example's support cancels only up to the agent's limit, a third rule that guards (AboveTheirLimit)](scenarios.md#GuardedEntryLimited) | Amendment | in force |
| [D2, decided on 4 and 5 December: the repository's site is published on GitHub Pages by its workflow (SiteWorkflow)](sdlc.md#MainBranchAmendment) | Amendment | in force |
| [C7: libs/access is a project of the repository; its check is required on each pull request](sdlc.md#MainBranchAmendment2) | Amendment | in force |
| [C4: libs/signatures is a project of the repository; its check is required on each pull request](sdlc.md#MainBranchAmendment3) | Amendment | in force |
| [C7: libs/access is a project of the repository, carried after the libraries it imports](sdlc.md#RepositoryProjectsAmendment) | Amendment | in force |
| [C4: libs/signatures is a project of the repository, carried after the libraries it imports](sdlc.md#RepositoryProjectsAmendment2) | Amendment | in force |
| [C7: libs/access is a project of the repository, whose graph the site exports](sdlc.md#SiteOnGitHubAmendment) | Amendment | in force |
| [C4: libs/signatures is a project of the repository, whose graph the site exports](sdlc.md#SiteOnGitHubAmendment2) | Amendment | in force |

<a id="trame"></a>

## trame

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `package-behind` | 1 breaking release behind the latest (7.0.2), reported on 2026-12-11 | [TypeScript 7](packages.md#TypeScriptSevenPackage) | trame |  |
| warning | `amendment-awaits-approval` | Awaits the approval of trame, who answers for “Shape of the example” | [C7: the example plays signing in and being admitted (SignedInDrivers), the rules that guard a reservation](scenarios.md#ExampleShapeAmendment) | trame |  |
| warning | `amendment-awaits-approval` | Awaits the approval of trame, who answers for “An entry point guarded by rules, in the example” | [C7, the end: the example's support cancels only up to the agent's limit, a third rule that guards (AboveTheirLimit)](scenarios.md#GuardedEntryLimited) | trame |  |
| warning | `shipment-awaits` | To ship: The engine is unknown | [Into the main branch](sdlc.md#IntoMain) | trame |  |
| warning | `shipment-awaits` | To ship: The keys our people declare are those GitHub publishes is unknown | [Into the main branch](sdlc.md#IntoMain) | trame |  |
| warning | `shipment-awaits` | To ship: The machine has what Trame needs is unknown | [Into the main branch](sdlc.md#IntoMain) | trame |  |
| warning | `shipment-awaits` | To ship: trame plan runs in the engine is unknown | [Into the main branch](sdlc.md#IntoMain) | trame |  |
| warning | `amendment-awaits-approval` | Awaits the approval of trame, who answers for “How the repository merges into main” | [D2, decided on 4 and 5 December: the repository's site is published on GitHub Pages by its workflow (SiteWorkflow)](sdlc.md#MainBranchAmendment) | trame |  |
| warning | `amendment-awaits-approval` | Awaits the approval of trame, who answers for “How the repository merges into main” | [C7: libs/access is a project of the repository; its check is required on each pull request](sdlc.md#MainBranchAmendment2) | trame |  |
| warning | `amendment-awaits-approval` | Awaits the approval of trame, who answers for “How the repository merges into main” | [C4: libs/signatures is a project of the repository; its check is required on each pull request](sdlc.md#MainBranchAmendment3) | trame |  |
| warning | `artifact-stale` | Built from code that has changed since, or by another engine than the one pinned: trame ship builds it again | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | trame |  |
| warning | `amendment-awaits-approval` | Awaits the approval of trame, who answers for “The repository's projects” | [C7: libs/access is a project of the repository, carried after the libraries it imports](sdlc.md#RepositoryProjectsAmendment) | trame |  |
| warning | `amendment-awaits-approval` | Awaits the approval of trame, who answers for “The repository's projects” | [C4: libs/signatures is a project of the repository, carried after the libraries it imports](sdlc.md#RepositoryProjectsAmendment2) | trame |  |
| warning | `shipment-awaits` | To ship: The repository is read from GitHub is unknown | [The repository as decided](sdlc.md#RepositorySet) | trame |  |
| warning | `shipment-awaits` | To ship: The pull requests' workflow is unknown | [The files that run it elsewhere](sdlc.md#RunnersWritten) | trame |  |
| warning | `shipment-awaits` | To ship: The site's workflow is unknown | [The files that run it elsewhere](sdlc.md#RunnersWritten) | trame |  |
| warning | `artifact-not-built` | Not built yet: trame ship builds it | [The repository's site](sdlc.md#SiteFiles) | trame |  |
| warning | `amendment-awaits-approval` | Awaits the approval of trame, who answers for “When the site is made on GitHub” | [C7: libs/access is a project of the repository, whose graph the site exports](sdlc.md#SiteOnGitHubAmendment) | trame |  |
| warning | `amendment-awaits-approval` | Awaits the approval of trame, who answers for “When the site is made on GitHub” | [C4: libs/signatures is a project of the repository, whose graph the site exports](sdlc.md#SiteOnGitHubAmendment2) | trame |  |
| warning | `shipment-awaits` | To ship: The repository's site is unknown | [The site on GitHub Pages](sdlc.md#SiteOnPages) | trame |  |
| warning | `artifact-stale` | Built from code that has changed since, or by another engine than the one pinned: trame ship builds it again | [The site's workflow](sdlc.md#SiteWorkflow) | trame |  |
| warning | `artifact-stale` | Built from code that has changed since, or by another engine than the one pinned: trame ship builds it again | [The engine](sdlc.md#TheEngine) | trame |  |

### Owns

| Node | Kind | State |
|---|---|---|
| [Where an amendment goes](architecture.md#AmendmentPlace) | Port |  |
| [Browser](architecture.md#Browser) | Environment |  |
| [Bundler](architecture.md#Bundler) | Port |  |
| [Clock](architecture.md#Clock) | Port |  |
| [What the code ran](architecture.md#CodeCoverage) | Port |  |
| [Command line](architecture.md#CommandLine) | Port |  |
| [File reading](architecture.md#FileReading) | Port |  |
| [File trees](architecture.md#FileTrees) | Port |  |
| [File writing](architecture.md#FileWriting) | Port |  |
| [Hashing](architecture.md#Hashing) | Port |  |
| [Results kept](architecture.md#KeptResults) | Port |  |
| [Runs kept](architecture.md#KeptRuns) | Port |  |
| [Effects come from the vocabulary](architecture.md#KnownEffects) | Architecture rule | **held** |
| [Local](architecture.md#Local) | Environment |  |
| [Module loader](architecture.md#ModuleLoader) | Port |  |
| [Only commands write](architecture.md#OnlyCommandsWrite) | Architecture rule | **held** |
| [Packages installed](architecture.md#PackageInstalls) | Port |  |
| [Reports on packages](architecture.md#PackageReports) | Port |  |
| [Paths](architecture.md#Paths) | Port |  |
| [Prelude](architecture.md#Prelude) | Port |  |
| [Process](architecture.md#Process) | Port |  |
| [Process log](architecture.md#ProcessLog) | Port |  |
| [Programs](architecture.md#Programs) | Port |  |
| [Rendering does not read the graph](architecture.md#RenderingWithoutGraph) | Architecture rule | **held** |
| [Where runs are kept](architecture.md#RunStore) | Port |  |
| [A session of Claude Code](architecture.md#Session) | Environment |  |
| [Syntax trees](architecture.md#SyntaxTrees) | Port |  |
| [Terminal](architecture.md#Terminal) | Port |  |
| [Terminal log](architecture.md#TerminalLog) | Port |  |
| [Test](architecture.md#Test) | Environment |  |
| [Trame on the command line](architecture.md#TrameCli) | Component |  |
| [Type checking](architecture.md#TypeChecking) | Port |  |
| [TypeScript compiler](architecture.md#TypeScriptCompiler) | Port |  |
| [Write log](architecture.md#WriteLog) | Port |  |
| [How a branch is classed](branches.md#BranchClassing) | Function | **held** |
| [The branches of code](branches.md#BranchesOfCode) | Decision |  |
| [Which branches are refused](branches.md#BranchesRefused) | Decision |  |
| [The scenarios run each branch both ways](branches.md#BranchesRunBothWays) | Architecture decision | **held** |
| [Which branches the scenarios run both ways](branches.md#BranchesTested) | Decision |  |
| [Every branch is classed by what decides it](branches.md#EveryBranchClassed) | Architecture decision | **held** |
| [A sample of two ways](branches.md#TwoWays) | Function | **held** |
| [The limit of the sample of two ways](branches.md#TwoWaysLimit) | Decision |  |
| [Where the sample's branch is](branches.md#TwoWaysPlaces) | Decision |  |
| [What a dependency brings a branch](branches.md#WhatADependencyGives) | Decision |  |
| [Trame's page, assembled](browser.md#OurPageAssembled) | Architecture decision | **held** |
| [The browser runs the page](browser.md#TheBrowserRunsThePage) | Technical choice | **held** |
| [An adoption recorded](command-scenarios.md#AdoptionRecorded) | Scenario | **held** |
| [What an adoption is checked with](command-scenarios.md#AdoptionSamples) | Decision |  |
| [An advance, in memory](command-scenarios.md#AdvanceInMemory) | Scenario | **held** |
| [What the engines an advance starts answer in a scenario](command-scenarios.md#AdvanceSamples) | Decision |  |
| [What an amendment is checked with](command-scenarios.md#AmendmentSamples) | Decision |  |
| [What the example is assembled for](command-scenarios.md#AssemblySamples) | Decision |  |
| [A body is read and checked](command-scenarios.md#BodiesReadAndChecked) | Scenario | **held** |
| [Bodies the reader is given](command-scenarios.md#BodySamples) | Decision |  |
| [The command line](command-scenarios.md#CommandLineChooses) | Scenario | **held** |
| [A component assembled](command-scenarios.md#ComponentAssembled) | Scenario | **held** |
| [A component run](command-scenarios.md#ComponentRun) | Scenario | **held** |
| [Declarations published](command-scenarios.md#DeclarationsPublished) | Scenario | **held** |
| [The doctor](command-scenarios.md#DoctorAsks) | Scenario | **held** |
| [The engine's API](command-scenarios.md#EngineApiGiven) | Scenario | **held** |
| [Evidence brought back](command-scenarios.md#EvidenceBroughtBack) | Scenario | **held** |
| [Evidence given for someone](command-scenarios.md#EvidenceForSomeone) | Scenario | **held** |
| [An example's output written again](command-scenarios.md#ExampleOutputRewritten) | Scenario | **held** |
| [The examples of a project, met](command-scenarios.md#ExamplesMet) | Scenario | **held** |
| [A library carries kinds](command-scenarios.md#KindsCarried) | Scenario | **held** |
| [The laws, tested by their command](command-scenarios.md#LawsTested) | Scenario | **held** |
| [A command of a library the project chooses](command-scenarios.md#LibraryCommandRun) | Scenario | **held** |
| [A library released](command-scenarios.md#LibraryReleased) | Scenario | **held** |
| [The manifest written](command-scenarios.md#ManifestWritten) | Scenario | **held** |
| [Measured on demand](command-scenarios.md#MeasuredOnDemand) | Scenario | **held** |
| [Who a measure is recorded for](command-scenarios.md#MeasureSamples) | Decision |  |
| [The packages audited](command-scenarios.md#PackagesAudited) | Scenario | **held** |
| [The packages upgraded](command-scenarios.md#PackagesUpgraded) | Scenario | **held** |
| [The example's page, as it assembles it](command-scenarios.md#PageAsTheProjectAssemblesIt) | Scenario | **held** |
| [The page delivered](command-scenarios.md#PageDelivered) | Scenario | **held** |
| [Who a program is given, in the scenarios](command-scenarios.md#PersonSamples) | Decision |  |
| [A program given the person who ships](command-scenarios.md#ProgramsGivenThePerson) | Scenario | **held** |
| [A command of the project](command-scenarios.md#ProjectCommandRun) | Scenario | **held** |
| [A project repaired](command-scenarios.md#ProjectRepaired) | Scenario | **held** |
| [What the scenarios ask of those projects](command-scenarios.md#ProjectSamples) | Decision |  |
| [A project started](command-scenarios.md#ProjectStarted) | Scenario | **held** |
| [A published value changed](command-scenarios.md#PublishedValueChanged) | Scenario | **held** |
| [The registry filled](command-scenarios.md#RegistryFilled) | Scenario | **held** |
| [Declarations rewritten](command-scenarios.md#RewritingSamples) | Decision |  |
| [What a program run in a scenario answers](command-scenarios.md#RunSamples) | Decision |  |
| [The projects of the repository the scenarios enter](command-scenarios.md#ScenarioProjects) | Decision |  |
| [Shipments run, evidence given](command-scenarios.md#ShipmentsRun) | Scenario | **held** |
| [Stages shipped in order](command-scenarios.md#StagesShipped) | Scenario | **held** |
| [A Terraform module is checked](command-scenarios.md#TerraformModulesChecked) | Scenario | **held** |
| [Terraform modules to check](command-scenarios.md#TerraformSamples) | Decision |  |
| [A value amended](command-scenarios.md#ValueAmended) | Scenario | **held** |
| [Views asked of the example](command-scenarios.md#ViewSamples) | Decision |  |
| [The add-ons of a command the engine keeps](commands.md#AddOns) | Function | **held** |
| [Advance](commands.md#Advance) | Entry point | **held** |
| [Amend](commands.md#Amend) | Entry point | **held** |
| [An amendment prepared](commands.md#Amending) | Function | **held** |
| [Assemble a component](commands.md#Assemble) | Entry point | **held** |
| [Assembler](commands.md#Assembler) | Function | **held** |
| [Audit the packages](commands.md#Audit) | Entry point | **held** |
| [A command of the project, or a view](commands.md#CommandOrView) | Entry point | **held** |
| [Deliver](commands.md#Deliver) | Entry point | **held** |
| [Ask the machine](commands.md#Doctor) | Entry point | **held** |
| [Evidence brought back](commands.md#EvidenceBringing) | Function | **held** |
| [Evidence given](commands.md#EvidenceGiving) | Function | **held** |
| [How the evidence a command writes is sealed](commands.md#EvidenceSealing) | Function | **held** |
| [Rewriting an example](commands.md#ExampleRewriting) | Function | **held** |
| [Examples](commands.md#Examples) | Entry point | **held** |
| [Help](commands.md#Help) | Entry point | **held** |
| [Start a project](commands.md#Init) | Entry point | **held** |
| [Measure what the scenarios run](commands.md#Measure) | Entry point | **held** |
| [What the scenarios run is measured on demand, and kept as evidence](commands.md#MeasureAsEvidence) | Architecture decision | **held** |
| [Preparation](commands.md#Preparation) | Function | **held** |
| [What a person may do to a project, through the API](commands.md#ProjectActs) | Function | **held** |
| [The project's commands](commands.md#ProjectCommands) | Function | **held** |
| [The project's page](commands.md#ProjectPage) | Function | **held** |
| [Publish](commands.md#Publish) | Entry point | **held** |
| [Record evidence](commands.md#RecordEvidence) | Entry point | **held** |
| [A module of references](commands.md#ReferencesModule) | Function | **held** |
| [Fill the registry](commands.md#Registry) | Entry point | **held** |
| [Release a version](commands.md#Release) | Entry point | **held** |
| [Render a view](commands.md#RenderView) | Function | **held** |
| [Run a component](commands.md#Run) | Entry point | **held** |
| [Ship](commands.md#Ship) | Entry point | **held** |
| [What a project takes, written](commands.md#Taking) | Function | **held** |
| [Test the laws](commands.md#TestKinds) | Entry point | **held** |
| [Upgrade](commands.md#Upgrade) | Entry point | **held** |
| [Write the manifest](commands.md#WriteManifest) | Entry point | **held** |
| [How an amendment is named](conventions.md#AmendmentNaming) | Decision |  |
| [Default rank](conventions.md#DefaultRank) | Decision |  |
| [Documentation comment](conventions.md#DocComment) | Decision |  |
| [The frozen API](conventions.md#FrozenApi) | Standard |  |
| [The commands the engine keeps](conventions.md#KeptCommands) | Decision |  |
| [The language's names](conventions.md#LanguageNames) | Decision |  |
| [Project layout](conventions.md#Layout) | Decision |  |
| [The prelude's public API](conventions.md#PreludeApi) | Decision |  |
| [How a project starts](conventions.md#ProjectStart) | Decision |  |
| [Names of steps](conventions.md#StepNames) | Decision |  |
| [Trame's commands](conventions.md#TrameCommands) | Standard |  |
| [Trame's environment](conventions.md#TrameEnvironment) | Standard |  |
| [Order of the view groups](conventions.md#ViewGroupOrder) | Decision |  |
| [What a project takes](conventions.md#WhatAProjectTakes) | Decision |  |
| [How a bundle is led](delivery.md#BundlerLeading) | Decision |  |
| [Style of a delivered page](delivery.md#DeliveredStyle) | Syntax element | **held** |
| [The names a bundle is led by](delivery.md#NamesLed) | Function | **held** |
| [Asking](doctor.md#Asking) | Function | **held** |
| [The clock gives the day](doctor.md#ClockAnswers) | Implementation | **held** |
| [What the doctor writes, runs and waits for](doctor.md#DoctorProbe) | Decision |  |
| [What the engine needs of the machine](doctor.md#EngineNeeds) | Port |  |
| [What the engine asks the machine](doctor.md#EngineQuestions) | Technical choice | **held** |
| [A file written is read back](doctor.md#FilesAnswer) | Implementation | **held** |
| [The installer installs what a manifest names and writes its lockfile](doctor.md#InstallerAnswers) | Implementation | **held** |
| [A program runs with the engine's loader, and prints what it says](doctor.md#ProgramsAnswer) | Implementation | **held** |
| [The registry answers about the packages](doctor.md#RegistryAnswers) | Implementation | **held** |
| [A run is kept, and given back until a file it read changes](doctor.md#RunsAnswer) | Implementation | **held** |
| [A server listens on a port the system gives](doctor.md#ServerAnswers) | Implementation | **held** |
| [The time passes](doctor.md#TimerAnswers) | Implementation | **held** |
| [A directory copied is the same as the original](doctor.md#TreesAnswer) | Implementation | **held** |
| [Documents written in the library's language](documents.md#DocumentsInOurLanguage) | Technical choice | **held** |
| [Settings of the documents](documents.md#LanguageSettings) | Decision |  |
| [The punctuation is the language's](documents.md#PunctuationOfTheLanguage) | Architecture decision | **held** |
| [Visible text](documents.md#VisibleText) | Function | **held** |
| [Assembly](engine.md#Assembly) | Function | **held** |
| [Compilation API](engine.md#CompilationApi) | Function | **held** |
| [Compiler](engine.md#Compiler) | Function | **held** |
| [Cycles](engine.md#Cycles) | Function | **held** |
| [Date bundle](engine.md#DateBundle) | Function | **held** |
| [Files an editor leaves](engine.md#EditorLeftovers) | Decision |  |
| [The fingerprint of an engine](engine.md#EngineFingerprint) | Function | **held** |
| [Length of a fingerprint](engine.md#Fingerprint) | Decision |  |
| [Fingerprints](engine.md#Fingerprints) | Function | **held** |
| [A measure in a fresh process](engine.md#FreshMeasure) | Function | **held** |
| [Pseudo-random generator](engine.md#Generator) | Function | **held** |
| [Graph](engine.md#GraphApi) | Function | **held** |
| [Judged harder](engine.md#JudgedHarder) | Function | **held** |
| [What tells a project's runs apart](engine.md#KeptRunsScope) | Decision |  |
| [Laws](engine.md#Laws) | Function | **held** |
| [The laws are requirements](engine.md#LawsAreRequirements) | Architecture decision | **held** |
| [Lock](engine.md#Lock) | Function | **held** |
| [Machine outputs](engine.md#MachineOutputs) | Function | **held** |
| [The days of history a page offers](engine.md#PageHistory) | Decision |  |
| [Payload](engine.md#PayloadBuilder) | Function | **held** |
| [Positions](engine.md#Positions) | Function | **held** |
| [Project](engine.md#Project) | Function | **held** |
| [The runs of a project](engine.md#ProjectRuns) | Function | **held** |
| [References](engine.md#References) | Function | **held** |
| [The engine started again](engine.md#Relaunched) | Function | **held** |
| [A shipment's pipeline](engine.md#ShipmentPipeline) | Function | **held** |
| [Static reading](engine.md#StaticAnalysis) | Function | **held** |
| [The language receives the graph's values](engine.md#TheLanguageReceivesTheGraph) | Architecture decision | **held** |
| [Options of the static reading](engine.md#TypeScriptOptions) | Decision |  |
| [Views](engine.md#Views) | Function | **held** |
| [Watching a project](engine.md#Watching) | Function | **held** |
| [Wiring](engine.md#Wiring) | Function | **held** |
| [Accept a candidate](generations.md#AcceptCandidate) | Requirement | **held** |
| [What a candidate needs to be accepted](generations.md#AcceptCandidateCriteria) | Acceptance criteria | **held** |
| [What an advance assembles](generations.md#Advancement) | Decision |  |
| [The engine a project runs](generations.md#EnginePin) | Decision |  |
| [Generations that share the language](generations.md#LanguageSharing) | Decision |  |
| [Records of the releases](generations.md#ReleaseRecords) | Function | **held** |
| [Releases of the engine](generations.md#Releases) | Decision |  |
| [Drivers](languages.md#Drivers) | Function | **held** |
| [What a writer writes is read back before it is written](languages.md#ReadBackWhatIsWritten) | Architecture decision | **held** |
| [Answers without crashing](laws.md#AnswersWithoutCrashing) | Requirement | **held** |
| [Criteria of the answers without crashing](laws.md#AnswersWithoutCrashingCriteria) | Acceptance criteria | **held** |
| [A blocking hole has an owner](laws.md#BlockingHoleHasOwner) | Requirement | **held** |
| [Criteria of the owner of a blocking hole](laws.md#BlockingHoleHasOwnerCriteria) | Acceptance criteria | **held** |
| [The resolution returns only what it is given](laws.md#ClosedResolution) | Requirement | **held** |
| [Criteria of the closed resolution](laws.md#ClosedResolutionCriteria) | Acceptance criteria | **held** |
| [Complete declaration](laws.md#CompleteDeclaration) | Requirement | **held** |
| [Criteria of the complete declaration](laws.md#CompleteDeclarationCriteria) | Acceptance criteria | **held** |
| [Complete declaration of a view](laws.md#CompleteViewDeclaration) | Requirement | **held** |
| [Criteria of the declaration of a view](laws.md#CompleteViewDeclarationCriteria) | Acceptance criteria | **held** |
| [A hole says what is wrong by its code](laws.md#HoleHasCode) | Requirement | **held** |
| [Criteria of the code of a hole](laws.md#HoleHasCodeCriteria) | Acceptance criteria | **held** |
| [Produces only the intermediate format](laws.md#IntermediateFormatOnly) | Requirement | **held** |
| [Criteria of the intermediate format](laws.md#IntermediateFormatOnlyCriteria) | Acceptance criteria | **held** |
| [The resolution does not depend on the order](laws.md#OrderFree) | Requirement | **held** |
| [Criteria of the resolution in any order](laws.md#OrderFreeCriteria) | Acceptance criteria | **held** |
| [Same input, same answer](laws.md#SameInputSameAnswer) | Requirement | **held** |
| [Criteria of the same answer](laws.md#SameInputSameAnswerCriteria) | Acceptance criteria | **held** |
| [Kinds and views that can be trusted](laws.md#TrustedExtensions) | Goal |  |
| [Without evidence, the status is unknown](laws.md#UnknownWithoutEvidence) | Requirement | **held** |
| [Criteria of the status without evidence](laws.md#UnknownWithoutEvidenceCriteria) | Acceptance criteria | **held** |
| [What belongs to a library](libraries.md#LibraryOfAModule) | Requirement | **held** |
| [Criteria of what belongs to a library](libraries.md#LibraryOfAModuleCriteria) | Acceptance criteria | **held** |
| [Names of a library's releases](libraries.md#LibraryReleaseNames) | Decision |  |
| [A release is settled](libraries.md#ReleaseIsSettled) | Requirement | **held** |
| [Criteria of a settled release](libraries.md#ReleaseIsSettledCriteria) | Acceptance criteria | **held** |
| [Messages of an advance](messages.md#AdvanceMessages) | Message catalog |  |
| [Messages of the commands](messages.md#CommandMessages) | Message catalog |  |
| [Messages of the compiler](messages.md#CompilerMessages) | Message catalog |  |
| [A catalog counts in its language](messages.md#CountsInTheLanguage) | Architecture decision | **held** |
| [Messages of the drivers](messages.md#DriverMessages) | Message catalog |  |
| [Words of Trame's views](messages.md#EngineViewWords) | Message catalog |  |
| [Words of the kinds](messages.md#KindWords) | Message catalog |  |
| [Language](messages.md#Language) | Decision |  |
| [Messages of the laws](messages.md#LawMessages) | Message catalog |  |
| [Messages of the outputs](messages.md#OutputMessages) | Message catalog |  |
| [Messages of the platform](messages.md#PlatformMessages) | Message catalog |  |
| [Messages of the scenarios](messages.md#ScenarioMessages) | Message catalog |  |
| [Messages of the views](messages.md#ViewMessages) | Message catalog |  |
| [Words of the views](messages.md#ViewWords) | Message catalog |  |
| [Grammar of Bash](packages.md#BashGrammar) | Package | **held** |
| [The library of continuous integration](packages.md#ContinuousIntegration) | Package |  |
| [Grammar of CSS](packages.md#CssGrammar) | Package | **held** |
| [The renderers of documents](packages.md#DocumentRenderers) | Package |  |
| [esbuild](packages.md#EsbuildPackage) | Package | **held** |
| [The commands every project runs](packages.md#GenericCommands) | Package |  |
| [Grammar of HCL](packages.md#HclGrammar) | Package | **held** |
| [Grammar of HTML](packages.md#HtmlGrammar) | Package | **held** |
| [The judgment](packages.md#Judgment) | Package |  |
| [The questions of the machine](packages.md#Machine) | Package |  |
| [Types of Node.js](packages.md#NodeTypes) | Package | **held** |
| [npm's lockfile](packages.md#NpmLockfile) | Standard |  |
| [Audit of the packages](packages.md#PackageAudit) | Decision |  |
| [The people of the repository](packages.md#People) | Package |  |
| [The signatures](packages.md#SignaturesLibrary) | Package |  |
| [The standard library](packages.md#StandardLibrary) | Package |  |
| [tsx](packages.md#TsxPackage) | Package | **held** |
| [Grammar of TypeScript](packages.md#TypeScriptGrammar) | Package | **held** |
| [TypeScript](packages.md#TypeScriptPackage) | Package | **held** |
| [TypeScript 7](packages.md#TypeScriptSevenPackage) | Package | **held** |
| [Order of versions](packages.md#VersionOrder) | Function | **held** |
| [web-tree-sitter](packages.md#WebTreeSitterPackage) | Package | **held** |
| [Grammar of YAML](packages.md#YamlGrammar) | Package | **held** |
| [Bundle of the page](page.md#PageBundle) | Decision |  |
| [How the engine makes a page](page.md#PageMadeOnTheMachine) | Technical choice | **held** |
| [The page's program](page.md#PageProgram) | Decision |  |
| [The page is the library's](page.md#ThePageIsTheLibrarys) | Architecture decision | **held** |
| [Amendments go in the sources](platform.md#AmendmentsInPlace) | Technical choice | **held** |
| [Checked by TypeScript 7](platform.md#CheckedByTypeScriptSeven) | Implementation | **held** |
| [Checked by TypeScript 6](platform.md#CheckedByTypeScriptSix) | Implementation |  |
| [The TypeScript compiler reads the declarations](platform.md#CompilerReadsDeclarations) | Technical choice | **held** |
| [System files, for reading](platform.md#DiskReading) | Implementation | **held** |
| [Trees on disk](platform.md#DiskTrees) | Implementation | **held** |
| [System files, for writing](platform.md#DiskWriting) | Implementation | **held** |
| [Each origin its source](platform.md#EachOriginItsSource) | Technical choice | **held** |
| [Where the engine's own files are](platform.md#EngineFiles) | Decision |  |
| [The engine's own files sit beside its code](platform.md#EngineFilesBesideCode) | Technical choice | **held** |
| [esbuild](platform.md#Esbuild) | Implementation | **unknown** |
| [esbuild bundles the page's program](platform.md#EsbuildBundles) | Technical choice | **unknown** |
| [Example process](platform.md#ExampleProcess) | Function | **held** |
| [Example project](platform.md#ExampleRoot) | Decision |  |
| [Scenarios write in memory, over the disk](platform.md#FilesInMemoryOverTheDisk) | Technical choice | **held** |
| [Scenarios run in memory](platform.md#InMemoryScenarios) | Technical choice | **held** |
| [Amendments in place](platform.md#InPlaceSources) | Implementation | **held** |
| [Lines shown on an exit in test](platform.md#LinesOnExit) | Decision |  |
| [Packages by their local path](platform.md#LocalPaths) | Implementation | **held** |
| [Packages from the local registry](platform.md#LocalRegistry) | Implementation | **held** |
| [Where the local registry is](platform.md#LocalRegistryPlace) | Decision |  |
| [What the scenarios run is measured by V8](platform.md#MeasuredByV8) | Technical choice | **held** |
| [What the scenarios run is measured by V8](platform.md#MeasuredByV8OnTheMachine) | Architecture decision | **held** |
| [Files in memory, over the disk](platform.md#MemoryFiles) | Implementation | **held** |
| [Temporary directories in memory](platform.md#MemoryTemporary) | Decision |  |
| [Terminal in memory](platform.md#MemoryTerminal) | Function | **held** |
| [Command line](platform.md#NodeCommandLine) | Implementation | **held** |
| [SHA-256 hashes](platform.md#NodeHashing) | Implementation | **held** |
| [On a machine, Node.js reads, writes and runs](platform.md#NodeMachine) | Technical choice | **held** |
| [Node paths](platform.md#NodePaths) | Implementation | **held** |
| [NodePlatform](platform.md#NodePlatform) | Technical choice | **held** |
| [Node process](platform.md#NodeProcess) | Implementation | **held** |
| [Node programs](platform.md#NodePrograms) | Implementation | **held** |
| [Node terminal](platform.md#NodeTerminal) | Implementation | **held** |
| [No installer in test](platform.md#NoInstallsInTest) | Implementation | **held** |
| [No registry in test](platform.md#NoReportsInTest) | Function | **held** |
| [npm installs](platform.md#NpmInstall) | Implementation | **held** |
| [npm's reports](platform.md#NpmReports) | Implementation | **held** |
| [The sources of the origins are chosen](platform.md#OriginsChosen) | Architecture decision | **held** |
| [The sources of each origin](platform.md#OriginSources) | Port |  |
| [Packages by their origin](platform.md#PackagesByOrigin) | Implementation | **held** |
| [Each package comes from where its reference says](platform.md#PackagesByTheirOrigin) | Technical choice | **held** |
| [TypeScript compiler](platform.md#RealTypeScript) | Implementation | **held** |
| [Results kept in the process](platform.md#ResultsInTheProcess) | Implementation | **held** |
| [A run is kept while what it reads is as it was](platform.md#RunsByWhatTheyRead) | Technical choice | **held** |
| [Runs kept in the process](platform.md#RunsInTheProcess) | Implementation | **held** |
| [In the scenarios, runs are kept in the process](platform.md#RunsKeptInTheProcess) | Technical choice | **held** |
| [On a machine, runs are kept on disk](platform.md#RunsKeptOnDisk) | Technical choice | **held** |
| [Runs kept on disk](platform.md#RunsOnDisk) | Implementation | **held** |
| [Stopped clock](platform.md#StoppedClock) | Function | **held** |
| [System clock](platform.md#SystemClock) | Implementation | **held** |
| [Day of the scenarios](platform.md#TestDay) | Decision |  |
| [Time of the scenarios](platform.md#TestTime) | Decision |  |
| [Trame's prelude](platform.md#TramePrelude) | Implementation | **held** |
| [tree-sitter reads the bodies](platform.md#TreeSitterReads) | Technical choice | **held** |
| [tsx loader](platform.md#TsxLoader) | Implementation | **held** |
| [tsx runs TypeScript](platform.md#TsxRuns) | Technical choice | **held** |
| [Types checked by TypeScript 7](platform.md#TypesCheckedOutsideTheEngine) | Technical choice | **held** |
| [Runner of TypeScript](platform.md#TypeScriptRunner) | Decision |  |
| [V8's coverage](platform.md#V8Coverage) | Implementation | **held** |
| [tree-sitter in WebAssembly](platform.md#WebTreeSitter) | Implementation | **held** |
| [Who acts is declared](principles.md#ActorsDeclared) | Architecture decision | **held** |
| [An amendment sits beside the value it changes](principles.md#AmendmentsBesideTheirValue) | Architecture decision | **held** |
| [A change to a node is a claim](principles.md#ChangesAreClaims) | Architecture decision | **held** |
| [Trame runs the commands libraries offer](principles.md#CommandsFromLibraries) | Architecture decision | **unknown** |
| [The data a product carries is a dataset](principles.md#DataAsDatasets) | Architecture decision | **held** |
| [A product is delivered by a node of the graph](principles.md#DeliveredByTheGraph) | Architecture decision | **held** |
| [The engine: a graph like any product's](principles.md#EngineLayer) | Architecture decision | **held** |
| [The engine is a provider, for Trame too](principles.md#EngineProvidesForTrame) | Architecture decision | **unknown** |
| [Every choice is a strategy of its domain](principles.md#EveryChoiceAStrategy) | Architecture decision | **held** |
| [A literal in a body is an error](principles.md#EveryLiteralDeclared) | Architecture decision | **held** |
| [Evidence is sealed as its project chooses](principles.md#EvidenceSealed) | Architecture decision | **unknown** |
| [Generations: frozen engines](principles.md#GenerationLayer) | Architecture decision | **held** |
| [The graph is written in TypeScript](principles.md#GraphInTypeScript) | Architecture decision | **held** |
| [The graph: the description of a product](principles.md#GraphLayer) | Architecture decision | **held** |
| [The source carries the history](principles.md#HistoryInTheSource) | Architecture decision | **held** |
| [A key is made of its parts](principles.md#KeysOfParts) | Architecture decision | **held** |
| [A library is a Trame project, imported by path](principles.md#LibrariesAreProjects) | Architecture decision | **held** |
| [A library is imported by its name](principles.md#LibrariesByName) | Architecture decision | **held** |
| [Every question of the machine is an add-on](principles.md#MachineQuestionsAsAddOns) | Architecture decision | **unknown** |
| [Code holds no hidden decision](principles.md#NoHiddenDecision) | Architecture decision | **held** |
| [The prelude and the compiler know no kind of node](principles.md#NoKindInTheCore) | Architecture decision | **held** |
| [A literal in a kind or a view is an error](principles.md#NoLiteralInTheLanguage) | Architecture decision | **held** |
| [One output for each reader](principles.md#OneOutputPerReader) | Architecture decision | **held** |
| [The traversal API is the only way to read the graph](principles.md#OneWayToRead) | Architecture decision | **held** |
| [A package is used by its name](principles.md#PackagesByName) | Architecture decision | **held** |
| [What a command does is played in memory first](principles.md#PlayedInMemoryFirst) | Architecture decision | **held** |
| [The prelude: the runtime of the language](principles.md#PreludeLayer) | Architecture decision | **held** |
| [A rule's cases are measured](principles.md#RulesCasesMeasured) | Architecture decision | **held** |
| [A run is kept while what it reads is as it was](principles.md#RunsKept) | Architecture decision | **held** |
| [A scenario decides for itself](principles.md#ScenariosDecideForThemselves) | Architecture decision | **held** |
| [Trame's SDLC runs with std's tooling](principles.md#SdlcWithStdTooling) | Architecture decision | **unknown** |
| [A version ships through the graph](principles.md#ShippedThroughTheGraph) | Architecture decision | **held** |
| [A technology is chosen in one node](principles.md#TechnologyInOneNode) | Architecture decision | **unknown** |
| [Trame builds Trame](principles.md#TrameBuildsTrame) | Architecture decision | **held** |
| [Types checked by TypeScript 7](principles.md#TypesCheckedByTypeScriptSeven) | Architecture decision | **held** |
| [An undecided value blocks; it does not crash](principles.md#UndecidedBlocks) | Architecture decision | **held** |
| [Without evidence, a status is unknown](principles.md#UnknownWithoutEvidence) | Architecture decision | **held** |
| [Kinds and views: the vocabulary, as reviewed files](principles.md#VocabularyLayer) | Architecture decision | **held** |
| [The words are in catalogs](principles.md#WordsInCatalogs) | Architecture decision | **held** |
| [Candidate dates](product.md#CandidateDates) | Decision |  |
| [Claim sets](product.md#ClaimSets) | Decision |  |
| [A specification that runs](product.md#ExecutableSpecification) | Goal |  |
| [A technology is changed in one node](product.md#ReplaceableTechnology) | Goal |  |
| [Nodes drawn per kind](product.md#SampleCount) | Decision |  |
| [Owners drawn at random](product.md#SampledOwners) | Decision |  |
| [Values drawn by the laws](product.md#SampledValues) | Decision |  |
| [Sort problems by severity](product.md#SeverityOrder) | Requirement | **held** |
| [Criteria of the sort by severity](product.md#SeverityOrderCriteria) | Acceptance criteria | **held** |
| [A single source of truth](product.md#SingleSource) | Goal |  |
| [Every choice is a strategy of its domain](product.md#StrategiesOfTheirDomain) | Goal |  |
| [Values drawn by the laws of a structure](product.md#StructureDraws) | Decision |  |
| [What is generic is written once](product.md#WrittenOnce) | Goal |  |
| [Generation 1](releases.md#G1) | Release |  |
| [Generation 10](releases.md#G10) | Release |  |
| [Generation 100](releases.md#G100) | Release |  |
| [Generation 101](releases.md#G101) | Release |  |
| [Generation 102](releases.md#G102) | Release |  |
| [Generation 103](releases.md#G103) | Release |  |
| [Generation 104](releases.md#G104) | Release |  |
| [Generation 105](releases.md#G105) | Release |  |
| [Generation 106](releases.md#G106) | Release |  |
| [Generation 107](releases.md#G107) | Release |  |
| [Generation 108](releases.md#G108) | Release |  |
| [Generation 109](releases.md#G109) | Release |  |
| [Generation 11](releases.md#G11) | Release |  |
| [Generation 110](releases.md#G110) | Release |  |
| [Generation 111](releases.md#G111) | Release |  |
| [Generation 112](releases.md#G112) | Release |  |
| [Generation 113](releases.md#G113) | Release |  |
| [Generation 114](releases.md#G114) | Release |  |
| [Generation 115](releases.md#G115) | Release |  |
| [Generation 116](releases.md#G116) | Release |  |
| [Generation 117](releases.md#G117) | Release |  |
| [Generation 118](releases.md#G118) | Release |  |
| [Generation 119](releases.md#G119) | Release |  |
| [Generation 12](releases.md#G12) | Release |  |
| [Generation 120](releases.md#G120) | Release |  |
| [Generation 121](releases.md#G121) | Release |  |
| [Generation 122](releases.md#G122) | Release |  |
| [Generation 123](releases.md#G123) | Release |  |
| [Generation 124](releases.md#G124) | Release |  |
| [Generation 125](releases.md#G125) | Release |  |
| [Generation 126](releases.md#G126) | Release |  |
| [Generation 127](releases.md#G127) | Release |  |
| [Generation 128](releases.md#G128) | Release |  |
| [Generation 129](releases.md#G129) | Release |  |
| [Generation 13](releases.md#G13) | Release |  |
| [Generation 130](releases.md#G130) | Release |  |
| [Generation 131](releases.md#G131) | Release |  |
| [Generation 132](releases.md#G132) | Release |  |
| [Generation 133](releases.md#G133) | Release |  |
| [Generation 134](releases.md#G134) | Release |  |
| [Generation 135](releases.md#G135) | Release |  |
| [Generation 136](releases.md#G136) | Release |  |
| [Generation 137](releases.md#G137) | Release |  |
| [Generation 138](releases.md#G138) | Release |  |
| [Generation 139](releases.md#G139) | Release |  |
| [Generation 14](releases.md#G14) | Release |  |
| [Generation 140](releases.md#G140) | Release |  |
| [Generation 141](releases.md#G141) | Release |  |
| [Generation 142](releases.md#G142) | Release |  |
| [Generation 143](releases.md#G143) | Release |  |
| [Generation 144](releases.md#G144) | Release |  |
| [Generation 145](releases.md#G145) | Release |  |
| [Generation 146](releases.md#G146) | Release |  |
| [Generation 147](releases.md#G147) | Release |  |
| [Generation 148](releases.md#G148) | Release |  |
| [Generation 149](releases.md#G149) | Release |  |
| [Generation 15](releases.md#G15) | Release |  |
| [Generation 150](releases.md#G150) | Release |  |
| [Generation 151](releases.md#G151) | Release |  |
| [Generation 152](releases.md#G152) | Release |  |
| [Generation 153](releases.md#G153) | Release |  |
| [Generation 154](releases.md#G154) | Release |  |
| [Generation 155](releases.md#G155) | Release |  |
| [Generation 156](releases.md#G156) | Release |  |
| [Generation 157](releases.md#G157) | Release |  |
| [Generation 158](releases.md#G158) | Release |  |
| [Generation 159](releases.md#G159) | Release |  |
| [Generation 16](releases.md#G16) | Release |  |
| [Generation 160](releases.md#G160) | Release |  |
| [Generation 161](releases.md#G161) | Release |  |
| [Generation 162](releases.md#G162) | Release |  |
| [Generation 163](releases.md#G163) | Release |  |
| [Generation 164](releases.md#G164) | Release |  |
| [Generation 17](releases.md#G17) | Release |  |
| [Generation 18](releases.md#G18) | Release |  |
| [Generation 19](releases.md#G19) | Release |  |
| [Generation 2](releases.md#G2) | Release |  |
| [Generation 20](releases.md#G20) | Release |  |
| [Generation 21](releases.md#G21) | Release |  |
| [Generation 22](releases.md#G22) | Release |  |
| [Generation 23](releases.md#G23) | Release |  |
| [Generation 24](releases.md#G24) | Release |  |
| [Generation 25](releases.md#G25) | Release |  |
| [Generation 26](releases.md#G26) | Release |  |
| [Generation 27](releases.md#G27) | Release |  |
| [Generation 28](releases.md#G28) | Release |  |
| [Generation 29](releases.md#G29) | Release |  |
| [Generation 3](releases.md#G3) | Release |  |
| [Generation 30](releases.md#G30) | Release |  |
| [Generation 31](releases.md#G31) | Release |  |
| [Generation 32](releases.md#G32) | Release |  |
| [Generation 33](releases.md#G33) | Release |  |
| [Generation 34](releases.md#G34) | Release |  |
| [Generation 35](releases.md#G35) | Release |  |
| [Generation 36](releases.md#G36) | Release |  |
| [Generation 37](releases.md#G37) | Release |  |
| [Generation 38](releases.md#G38) | Release |  |
| [Generation 39](releases.md#G39) | Release |  |
| [Generation 4](releases.md#G4) | Release |  |
| [Generation 40](releases.md#G40) | Release |  |
| [Generation 41](releases.md#G41) | Release |  |
| [Generation 42](releases.md#G42) | Release |  |
| [Generation 43](releases.md#G43) | Release |  |
| [Generation 44](releases.md#G44) | Release |  |
| [Generation 45](releases.md#G45) | Release |  |
| [Generation 46](releases.md#G46) | Release |  |
| [Generation 47](releases.md#G47) | Release |  |
| [Generation 48](releases.md#G48) | Release |  |
| [Generation 49](releases.md#G49) | Release |  |
| [Generation 5](releases.md#G5) | Release |  |
| [Generation 50](releases.md#G50) | Release |  |
| [Generation 51](releases.md#G51) | Release |  |
| [Generation 52](releases.md#G52) | Release |  |
| [Generation 53](releases.md#G53) | Release |  |
| [Generation 54](releases.md#G54) | Release |  |
| [Generation 55](releases.md#G55) | Release |  |
| [Generation 56](releases.md#G56) | Release |  |
| [Generation 57](releases.md#G57) | Release |  |
| [Generation 58](releases.md#G58) | Release |  |
| [Generation 59](releases.md#G59) | Release |  |
| [Generation 6](releases.md#G6) | Release |  |
| [Generation 60](releases.md#G60) | Release |  |
| [Generation 61](releases.md#G61) | Release |  |
| [Generation 62](releases.md#G62) | Release |  |
| [Generation 63](releases.md#G63) | Release |  |
| [Generation 64](releases.md#G64) | Release |  |
| [Generation 65](releases.md#G65) | Release |  |
| [Generation 66](releases.md#G66) | Release |  |
| [Generation 67](releases.md#G67) | Release |  |
| [Generation 68](releases.md#G68) | Release |  |
| [Generation 69](releases.md#G69) | Release |  |
| [Generation 7](releases.md#G7) | Release |  |
| [Generation 70](releases.md#G70) | Release |  |
| [Generation 71](releases.md#G71) | Release |  |
| [Generation 72](releases.md#G72) | Release |  |
| [Generation 73](releases.md#G73) | Release |  |
| [Generation 74](releases.md#G74) | Release |  |
| [Generation 75](releases.md#G75) | Release |  |
| [Generation 76](releases.md#G76) | Release |  |
| [Generation 77](releases.md#G77) | Release |  |
| [Generation 78](releases.md#G78) | Release |  |
| [Generation 79](releases.md#G79) | Release |  |
| [Generation 8](releases.md#G8) | Release |  |
| [Generation 80](releases.md#G80) | Release |  |
| [Generation 81](releases.md#G81) | Release |  |
| [Generation 82](releases.md#G82) | Release |  |
| [Generation 83](releases.md#G83) | Release |  |
| [Generation 84](releases.md#G84) | Release |  |
| [Generation 85](releases.md#G85) | Release |  |
| [Generation 86](releases.md#G86) | Release |  |
| [Generation 87](releases.md#G87) | Release |  |
| [Generation 88](releases.md#G88) | Release |  |
| [Generation 89](releases.md#G89) | Release |  |
| [Generation 9](releases.md#G9) | Release |  |
| [Generation 90](releases.md#G90) | Release |  |
| [Generation 91](releases.md#G91) | Release |  |
| [Generation 92](releases.md#G92) | Release |  |
| [Generation 93](releases.md#G93) | Release |  |
| [Generation 94](releases.md#G94) | Release |  |
| [Generation 95](releases.md#G95) | Release |  |
| [Generation 96](releases.md#G96) | Release |  |
| [Generation 97](releases.md#G97) | Release |  |
| [Generation 98](releases.md#G98) | Release |  |
| [Generation 99](releases.md#G99) | Release |  |
| [The formats of a command's documents](rendering.md#AnswersAsChosen) | Technical choice | **held** |
| [Documents in Markdown](rendering.md#DocumentsInMarkdown) | Technical choice | **held** |
| [Figures in Mermaid](rendering.md#FiguresInMermaid) | Technical choice | **held** |
| [Kinds and views say what; renderers say how](rendering.md#MeaningThenLook) | Architecture decision | **held** |
| [The page's figures in SVG](rendering.md#PageFiguresDrawn) | Technical choice | **held** |
| [The page in HTML](rendering.md#PageInHtml) | Technical choice | **held** |
| [Trame's documents, rendered by the library of documents](rendering.md#RenderedByTheLibrary) | Architecture decision | **held** |
| [Figures in the terminal, as text](rendering.md#TerminalFiguresAsText) | Technical choice | **held** |
| [The terminal in plain text](rendering.md#TerminalInText) | Technical choice | **held** |
| [Add-ons, in the order chosen](scenarios.md#AddOnsInOrder) | Scenario | **held** |
| [What an audience asks is written before the body](scenarios.md#AdmissionWrittenBeforeTheBody) | Scenario | **held** |
| [An entry point for callers to identify, in the example](scenarios.md#AdmittedEntry) | Decision |  |
| [A body amended runs amended](scenarios.md#AmendedBodiesRun) | Scenario | **held** |
| [A day an amendment of a body is in force](scenarios.md#AmendedDay) | Decision |  |
| [Each branch classed by what decides it](scenarios.md#BranchesClassed) | Scenario | **held** |
| [Branches to class](scenarios.md#BranchSamples) | Decision |  |
| [The described engine compiles the example](scenarios.md#CompileExample) | Scenario | **held** |
| [V8 counts each way](scenarios.md#CountedEachWay) | Scenario | **held** |
| [The documents write in the decided language](scenarios.md#DocumentWords) | Scenario | **held** |
| [How the documents write what they show, checked](scenarios.md#DocumentWordsData) | Decision |  |
| [EngineReckons](scenarios.md#EngineReckons) | Scenario | **held** |
| [Shape of the example](scenarios.md#ExampleShape) | Decision |  |
| [Expected differences on the example](scenarios.md#ExpectedDifferences) | Decision |  |
| [The names the sample add-ons give, and the order a choice gives them in: the second first.](scenarios.md#ExtensionSamples) | Decision |  |
| [The first sample add-on](scenarios.md#FirstSampleAddOn) | Function | **held** |
| [The graph as before](scenarios.md#GraphLikeBefore) | Scenario | **held** |
| [An entry point guarded by rules, in the example](scenarios.md#GuardedEntry) | Decision |  |
| [The rules that guard an entry point are built with it](scenarios.md#GuardsBuiltWithTheEntry) | Scenario | **held** |
| [What the scenario of the judgment answers](scenarios.md#JudgingData) | Decision |  |
| [A project judges harder, never softer](scenarios.md#JudgingHarder) | Scenario | **held** |
| [The laws of the kinds hold](scenarios.md#KindLaws) | Scenario | **held** |
| [What the engine's reckoning is checked with](scenarios.md#ReckoningData) | Decision |  |
| [A sample extension point](scenarios.md#SampleAddOns) | Port |  |
| [The sample add-ons, second first](scenarios.md#SampleAddOnsInOrder) | Technical choice | **held** |
| [The second sample add-on](scenarios.md#SecondSampleAddOn) | Function | **held** |
| [A file with a type error](scenarios.md#TypedSamples) | Decision |  |
| [TypeScript 7 checks as TypeScript 6 does](scenarios.md#TypesCheckedAsTypeScriptSixChecks) | Scenario | **held** |
| [Advance](sdlc.md#AdvanceAGeneration) | Entry point | **held** |
| [A generation advanced in one command](sdlc.md#AdvancedInOneCommand) | Scenario | **held** |
| [Who advances, and what changes](sdlc.md#AdvanceSample) | Decision |  |
| [Set the repository's settings](sdlc.md#ApplyTheRepositorySettings) | Entry point | **held** |
| [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) | Obligation |  |
| [The rules of the architecture hold](sdlc.md#ArchitectureRuled) | Obligation |  |
| [GitHub merges once it holds, asked in a session](sdlc.md#AutoMergeInASession) | Technical choice | **unknown** |
| [GitHub merges once it holds, asked by its command line](sdlc.md#AutoMergeOnTheMachine) | Technical choice | **unknown** |
| [The candidate is checked by programs](sdlc.md#CandidateChecked) | Obligation |  |
| [The candidate plays the laws](sdlc.md#CandidateKeepsTheLaws) | Check | **held** |
| [The candidate runs on the machine](sdlc.md#CandidateRunsOnTheMachine) | Check | **held** |
| [The commands Trame takes from std](sdlc.md#CommandsOfStd) | Technical choice | **held** |
| [The commands Trame takes from libs/commands](sdlc.md#CommandsWrittenOnce) | Technical choice | **unknown** |
| [What the scenarios run is measured](sdlc.md#CoverageMeasured) | Check | **held** |
| [Its callers identified](sdlc.md#EngineCallersIdentified) | Obligation |  |
| [The candidate engine](sdlc.md#EngineCandidate) | Artefact | **held** |
| [The packages are safe](sdlc.md#EnginePackagesSafe) | Obligation |  |
| [The engine is verified](sdlc.md#EngineVerified) | Obligation |  |
| [How a generation is made](sdlc.md#GenerationMode) | Policy |  |
| [The graph page](sdlc.md#GraphPage) | Artefact | **held** |
| [How the graph page is opened](sdlc.md#GraphPageOpening) | Decision |  |
| [The graph page opens](sdlc.md#GraphPageOpens) | Check | **held** |
| [What the scenario of the graph page shows](sdlc.md#GraphPageScenarioData) | Decision |  |
| [What the graph page is asked](sdlc.md#GraphPageSelectors) | Function | **held** |
| [How a generation advances](sdlc.md#HowAGenerationAdvances) | Decision |  |
| [Into the main branch](sdlc.md#IntoMain) | Shipment | **unknown** |
| [The keys our people declare are those GitHub publishes](sdlc.md#KeysAsPublished) | Check | **unknown** |
| [The language serves what it says](sdlc.md#LanguageServed) | Obligation |  |
| [The machine has what Trame needs](sdlc.md#MachineAsked) | Check | **unknown** |
| [How the repository merges into main](sdlc.md#MainBranch) | Decision |  |
| [Trame's maintainers](sdlc.md#Maintainers) | Role |  |
| [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided) | Architecture decision | **held** |
| [How a change merges](sdlc.md#MergeMode) | Policy |  |
| [The next generation](sdlc.md#NextGeneration) | Shipment | **held** |
| [One site, made from the graphs](sdlc.md#OneSiteFromTheGraphs) | Architecture decision | **unknown** |
| [The graph page is opened as a person would](sdlc.md#OpeningTheGraphPage) | Scenario | **held** |
| [Open the graph page](sdlc.md#OpenTheGraphPage) | Entry point | **held** |
| [Trame's settings, as std's commands read them](sdlc.md#OurCommandsSettled) | Scenario | **held** |
| [Trame's history is read on GitHub](sdlc.md#OurHistoryLinked) | Scenario | **held** |
| [Trame's history, on GitHub](sdlc.md#OurHistoryOnGitHub) | Technical choice | **held** |
| [The machines Trame runs on](sdlc.md#OurMachines) | Decision |  |
| [What the machine runs, for Trame](sdlc.md#OurMachineSettings) | Function | **unknown** |
| [Trame's page carries its day, and links to its history](sdlc.md#OurPageLinksItsHistory) | Architecture decision | **held** |
| [Where Trame is, on the machine](sdlc.md#OurPlaceChosen) | Technical choice | **held** |
| [Where Trame is on GitHub](sdlc.md#OurPlaceOnGitHub) | Function | **held** |
| [How a version is carried across Trame's repository](sdlc.md#OurPropagation) | Function | **held** |
| [How Trame's pull requests are opened](sdlc.md#OurPullRequests) | Function | **held** |
| [Trame's settings in the scenarios](sdlc.md#OurSettingsInTheScenarios) | Technical choice | **held** |
| [How Trame's site is made](sdlc.md#OurSite) | Function | **held** |
| [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging) | Technical choice | **held** |
| [trame plan runs in the engine](sdlc.md#PlanRunsInTheEngine) | Check | **unknown** |
| [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | Decision |  |
| [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | Artefact | **unknown** |
| [Read the repository's settings](sdlc.md#ReadTheRepositorySettings) | Entry point | **held** |
| [The repository's projects](sdlc.md#RepositoryProjects) | Decision |  |
| [The repository is read from GitHub](sdlc.md#RepositoryRead) | Check | **unknown** |
| [The repository left by hand, in the scenario](sdlc.md#RepositoryScenarioData) | Decision |  |
| [The repository as decided](sdlc.md#RepositorySet) | Shipment | **unknown** |
| [The repository's work on a machine](sdlc.md#RepositoryWorkOnAMachine) | Technical choice | **unknown** |
| [The files that run it elsewhere](sdlc.md#RunnersWritten) | Shipment | **unknown** |
| [The SDLC in memory](sdlc.md#SdlcInMemory) | Technical choice | **held** |
| [The SDLC on the machine](sdlc.md#SdlcOnTheMachine) | Technical choice | **unknown** |
| [What the programs of Trame's SDLC say](sdlc.md#SdlcWords) | Message catalog |  |
| [How the repository is set](sdlc.md#SettingsMode) | Policy |  |
| [The repository is set as the graph decides](sdlc.md#SettingTheRepository) | Scenario | **held** |
| [The repository's site](sdlc.md#SiteFiles) | Artefact | **unknown** |
| [The way of the site](sdlc.md#SiteMode) | Policy |  |
| [The site Trame takes from std](sdlc.md#SiteOfStd) | Technical choice | **held** |
| [When the site is made on GitHub](sdlc.md#SiteOnGitHub) | Decision |  |
| [The site on GitHub Pages](sdlc.md#SiteOnPages) | Shipment | **unknown** |
| [What the repository's site holds](sdlc.md#SiteParts) | Decision |  |
| [The site's workflow](sdlc.md#SiteWorkflow) | Artefact | **unknown** |
| [The engine](sdlc.md#TheEngine) | Artefact | **unknown** |
| [Trame's repository](sdlc.md#TheRepository) | Decision |  |
| [Trame's SDLC](sdlc.md#TrameSdlc) | Component |  |
| [What the machine must also have](sdlc.md#WhatTheMachineMustHave) | Technical choice | **unknown** |
| [Every way, checked](shipping.md#EveryWayChecked) | Technical choice | **held** |
| [The key git signs with](shipping.md#GitsKeyAtHand) | Technical choice | **held** |
| [A measure recorded](shipping.md#MeasureRecording) | Function | **held** |
| [Where measures are kept](shipping.md#MeasureRecords) | Decision |  |
| [No key, in the scenarios](shipping.md#NoKeyInTheScenarios) | Technical choice | **held** |
| [Our keys, read on GitHub](shipping.md#OurKeysOnGitHub) | Technical choice | **unknown** |
| [Trame's ways of sealing](shipping.md#OurWaysOfSealing) | Technical choice | **held** |
| [The fingerprint of a program](shipping.md#ProgramBundle) | Decision |  |
| [Who a program is given](shipping.md#ProgramPerson) | Function | **held** |
| [Evidence of the SDLC](shipping.md#SdlcEvidence) | Function | **held** |
| [The ways of sealing, in the scenarios](shipping.md#SealedInTheScenarios) | Technical choice | **held** |
| [The plan of a run elsewhere](shipping.md#ShipmentRunPlan) | Function | **held** |
| [Ship only what holds](shipping.md#ShipOnlyWhatHolds) | Requirement | **held** |
| [Criteria of shipping only what holds](shipping.md#ShipOnlyWhatHoldsCriteria) | Acceptance criteria | **held** |
| [Where the SDLC's evidence is kept](shipping.md#ShippingRecords) | Decision |  |
| [The inspector protocol](standards.md#InspectorProtocol) | Standard |  |
| [Source maps](standards.md#SourceMaps) | Standard |  |
| [tree-sitter API](standards.md#TreeSitterApi) | Standard |  |
| [TypeScript compiler API](standards.md#TypeScriptApi) | Standard |  |
| [What the engine's analyses answer](syntax.md#AnalysesOfTheEngine) | Decision |  |
| [What a check answered by a query reads](syntax.md#AnsweredByQueries) | Decision |  |
| [Checks of a body](syntax.md#BodyChecks) | Function | **held** |
| [Captures](syntax.md#Captures) | Standard |  |
| [Categories of literals](syntax.md#LiteralCategories) | Decision |  |
| [How a literal is shown](syntax.md#LiteralDisplay) | Decision |  |
| [Roles of a literal](syntax.md#LiteralRoles) | Message catalog |  |
| [tree-sitter says what it keeps aside](syntax.md#PredicatesAsTreeSitterReadsThem) | Architecture decision | **held** |
| [Every language is read alike, with tree-sitter](syntax.md#ReadLanguagesAlike) | Architecture decision | **held** |
| [std's languages, read by the engine](syntax.md#StdLanguagesRead) | Technical choice | **held** |
| [Syntax reader](syntax.md#SyntaxReader) | Function | **held** |
| [Attribute](terraform.md#HclAttribute) | Syntax element | **held** |
| [Comment](terraform.md#HclComment) | Syntax element | **held** |
| [Text](terraform.md#HclString) | Syntax element | **held** |
| [HCL](terraform.md#HclSyntax) | Standard |  |
| [Value](terraform.md#HclValue) | Syntax element | **held** |
| [Module call](terraform.md#ModuleBlock) | Syntax element | **held** |
| [Terraform](terraform.md#Terraform) | Language | **held** |
| [Checks of a Terraform module](terraform.md#TerraformChecks) | Function | **held** |
| [What Terraform's resources may do](terraform.md#TerraformEffects) | Decision |  |
| [Terraform modules](terraform.md#TerraformModules) | Standard |  |
| [Terraform's types](terraform.md#TerraformTypes) | Standard |  |
| [Terraform writer](terraform.md#TerraformWriter) | Function | **held** |
| [Names of a program](typescript.md#ProgramNames) | Decision |  |
| [TypeScript writer](typescript.md#TypeScriptWriter) | Function | **held** |

## unassigned

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `branch-untested` | 2 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: found.reached === undefined \|\| found.ways === undefined (src/code/engine/branch-classes.ts:80, never the way not written), found.unwritten === true (src/code/engine/branch-classes.ts:85, never the way not written) | [How a branch is classed](branches.md#BranchClassing) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: x > limit (src/code/samples/two-ways.ts:8, never run) | [A sample of two ways](branches.md#TwoWays) | to be assigned |  |
| warning | `branch-untested` | 5 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: s.node === point.node (src/code/commands/add-ons.ts:43, never the way not written), e.id === envName (src/code/commands/add-ons.ts:58, never run), !others.every(same) (src/code/commands/add-ons.ts:64, never the way not written), first.chosen[i]?.title (src/code/commands/add-ons.ts:66, never run), !(await run(value)) (src/code/commands/add-ons.ts:74, never the way not written) | [The add-ons of a command the engine keeps](commands.md#AddOns) | to be assigned |  |
| warning | `branch-untested` | 43 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: existsSync(programIn(base)) (src/code/commands/advance.ts:105, never the way at line 105), existsSync(file) (src/code/commands/advance.ts:110, never the way at line 110), existsSync(generations) (src/code/commands/advance.ts:114, never the way at line 114), n === undefined (src/code/commands/advance.ts:116, never the way at line 117), deps.values.isText(pinned) (src/code/commands/advance.ts:121, never the way at line 121), outside (src/code/commands/advance.ts:131, never the way at line 132), existsSync(join(project, file)) (src/code/commands/advance.ts:157, never the way not written), !found (src/code/commands/advance.ts:166, never the way not written), l.startsWith(diff.header) (src/code/commands/advance.ts:172, never run), (l.startsWith(diff.added) && !l.startsWith(diff.newFile)) (src/code/commands/advance.ts:173, never run), built === undefined (src/code/commands/advance.ts:184, never run), self0 === undefined (src/code/commands/advance.ts:197, never the way at line 197), !scenariosHold (src/code/commands/advance.ts:205, never the way at line 205), assembled === undefined (src/code/commands/advance.ts:209, never the way at line 209), built === undefined (src/code/commands/advance.ts:217, never run), !(await compare(lib.root, join(tmp, saves.reference), join(tmp, saves.candidate))) (src/code/commands/advance.ts:219, never run), ex1 === undefined (src/code/commands/advance.ts:224, never the way at line 224), self1 === undefined (src/code/commands/advance.ts:230, never the way at line 230), reassembled === undefined (src/code/commands/advance.ts:236, never the way at line 236), second === first (src/code/commands/advance.ts:239, never the way at line 239), self2 === undefined (src/code/commands/advance.ts:243, never the way at line 243), secondDiffers (src/code/commands/advance.ts:247, never the way at line 247), secondAsFirst (src/code/commands/advance.ts:249, never the way at line 249), again === undefined (src/code/commands/advance.ts:253, never the way at line 253), fixedPoint (src/code/commands/advance.ts:255, never the way at line 255), x.trim() (src/code/commands/advance.ts:259, never the way not written), !sample.length (src/code/commands/advance.ts:267, never the way at line 267), ran.status === deps.exitStatus.success (src/code/commands/advance.ts:271, never the way at line 273), newestFailing (src/code/commands/advance.ts:280, never the way at line 280), !failing.includes(r) (src/code/commands/advance.ts:280, never run), inPlaceRelease?.archive !== undefined (src/code/commands/advance.ts:283, never the way at line 283), failing.length && !canGive (src/code/commands/advance.ts:285, never the way at line 285), !deps.accept(report) (src/code/commands/advance.ts:294, never the way at line 295), o.promote !== undefined (src/code/commands/advance.ts:300, never the way not written), existsSync(dest) (src/code/commands/advance.ts:303, never the way at line 304), deps.engines.of(dest, libraries.map((lib) => lib.path)) (src/code/commands/advance.ts:319, never the way at line 319), lib.version === undefined (src/code/commands/advance.ts:321, never the way at line 321), existsSync(join(root, file)) (src/code/commands/advance.ts:324, never the way not written), !existsSync(archived) (src/code/commands/advance.ts:332, never the way not written), existsSync(join(given!, lib.path)) (src/code/commands/advance.ts:361, never run), !existsSync(join(gen, layout.manifest)) (src/code/commands/advance.ts:365, never run), switched.has(r.id) (src/code/commands/advance.ts:387, never the way at line 387), component?.id (src/code/commands/advance.ts:388, never the way at line 388) | [Advance](commands.md#Advance) | to be assigned |  |
| warning | `branch-untested` | 7 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: node === undefined \|\| path === undefined \|\| value === undefined \|\| o.why === undefined \|\| o.by === undefined (src/code/commands/amend.ts:30, never the way not written), prepared.heading !== undefined (src/code/commands/amend.ts:33, never the way not written), prepared.heading !== undefined && !prepared.lines.length (src/code/commands/amend.ts:35, never the way not written), prepared.refused !== undefined \|\| !prepared.record (src/code/commands/amend.ts:36, never the way not written), prepared.refused (src/code/commands/amend.ts:36, never the way not written), o.dryRun (src/code/commands/amend.ts:37, never the way not written), prepared.awaits !== undefined (src/code/commands/amend.ts:42, never the way not written) | [Amend](commands.md#Amend) | to be assigned |  |
| warning | `branch-untested` | 16 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: c.graph.view(n).library === undefined (src/code/commands/amending.ts:58, never run), !target \|\| others.length (src/code/commands/amending.ts:59, never the way not written), view.fieldInfo(field)?.changes (src/code/commands/amending.ts:62, never the way not written), way === ChangeWay.code (src/code/commands/amending.ts:63, never the way not written), way === ChangeWay.stated (src/code/commands/amending.ts:64, never the way not written), type === FieldType.body \|\| type === FieldType.fn (src/code/commands/amending.ts:67, never the way not written), way === ChangeWay.cited && a.source === undefined (src/code/commands/amending.ts:68, never the way not written), current !== undefined && !isHole(current) && typeOf(current) !== typeOf(value) (src/code/commands/amending.ts:80, never the way not written), way === ChangeWay.cited && a.source !== undefined (src/code/commands/amending.ts:83, never the way not written), taken.has(base + n) (src/code/commands/amending.ts:89, never run), a.from (src/code/commands/amending.ts:91, never the way not written), d.node (src/code/commands/amending.ts:110, never the way not written), raised.length && !a.accept (src/code/commands/amending.ts:113, never the way not written), !info (src/code/commands/amending.ts:117, never the way not written), meta(target).id (src/code/commands/amending.ts:122, never the way not written), prepared.refused !== undefined \|\| !prepared.record \|\| a.dryRun (src/code/commands/amending.ts:134, never the way not written) | [An amendment prepared](commands.md#Amending) | to be assigned |  |
| warning | `branch-untested` | 4 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: x.plan.steps.length === previous.plan.steps.length (src/code/commands/assembler.ts:52, never the way not written), d.node (src/code/commands/assembler.ts:75, never run), d.node (src/code/commands/assembler.ts:85, never run), d.module !== undefined (src/code/commands/assembler.ts:85, never run) | [Assembler](commands.md#Assembler) | to be assigned |  |
| warning | `branch-untested` | 3 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: ceiling !== undefined && reaches(latest, ceiling) (src/code/commands/audit.ts:57, never run), a.node === b.node && a.source === b.source (src/code/commands/audit.ts:70, never the way not written), a.at.localeCompare(b.at) (src/code/commands/audit.ts:72, never the way not written) | [Audit the packages](commands.md#Audit) | to be assigned |  |
| warning | `branch-untested` | 6 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: e.id === o.envName (src/code/commands/command-or-view.ts:87, never run), named (src/code/commands/command-or-view.ts:94, never the way not written), at === undefined (src/code/commands/command-or-view.ts:109, never the way not written), deps.projectCommands.inTheEngine(ctx.c, assembly) (src/code/commands/command-or-view.ts:116, never the way not written), files.find((f) => f.launches) (src/code/commands/command-or-view.ts:127, never the way not written), c (src/code/commands/command-or-view.ts:130, never run) | [A command of the project, or a view](commands.md#CommandOrView) | to be assigned |  |
| warning | `branch-untested` | 10 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: errors.length (src/code/commands/deliver.ts:56, never the way not written), !name \|\| d.id === name (src/code/commands/deliver.ts:57, never run), !deliveries.length (src/code/commands/deliver.ts:58, never the way not written), d.field(DeliveryField.target) !== DeliveryTarget.page \|\| !component \|\| !environment (src/code/commands/deliver.ts:65, never the way not written), !assembly (src/code/commands/deliver.ts:69, never the way not written), emitErrors.length (src/code/commands/deliver.ts:71, never the way not written), files.find((f) => !f.launches) (src/code/commands/deliver.ts:78, never the way not written), f (src/code/commands/deliver.ts:92, never run), isFileBody(b) && s.decl (src/code/commands/deliver.ts:96, never run), values.isObject(x) (src/code/commands/deliver.ts:100, never run) | [Deliver](commands.md#Deliver) | to be assigned |  |
| warning | `branch-untested` | 2 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: ctx (src/code/commands/doctor.ts:48, never the way not written), refused (src/code/commands/doctor.ts:50, never the way at line 51) | [Ask the machine](commands.md#Doctor) | to be assigned |  |
| warning | `branch-untested` | 3 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: Array.isArray(found) (src/code/commands/bringing.ts:40, never the way at line 40), reading.existsSync(file) (src/code/commands/bringing.ts:42, never the way at line 42), values.isText(e.seal) (src/code/commands/bringing.ts:48, never the way not written) | [Evidence brought back](commands.md#EvidenceBringing) | to be assigned |  |
| warning | `branch-untested` | 26 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: verdict !== line.passed && verdict !== line.failed && verdict !== line.adopted (src/code/commands/giving.ts:57, never the way at line 57), !target (src/code/commands/giving.ts:59, never the way at line 59), verdict === line.failed (src/code/commands/giving.ts:64, never the way at line 64), asked.note === undefined (src/code/commands/giving.ts:65, never the way at line 65), asked.url === undefined (src/code/commands/giving.ts:65, never the way at line 65), !role (src/code/commands/giving.ts:75, never the way at line 75), Array.isArray(people) (src/code/commands/giving.ts:77, never the way at line 77), asked.for !== undefined (src/code/commands/giving.ts:79, never the way not written), Array.isArray(declared) (src/code/commands/giving.ts:81, never the way at line 81), d.agent === by (src/code/commands/giving.ts:82, never the way not written), !mine.length (src/code/commands/giving.ts:83, never the way at line 83), values.isText(d.until) (src/code/commands/giving.ts:84, never the way not written), role.field(RoleField.notAuthor) === true && (principal === author \|\| by === author) (src/code/commands/giving.ts:88, never the way at line 88), subject.kind === KindName.dataset (src/code/commands/giving.ts:93, never run), subject.result<{ reviews?: Row[] }>()?.reviews (src/code/commands/giving.ts:94, never run), (asked.subject === undefined \|\| r.row === asked.subject) (src/code/commands/giving.ts:95, never run), !rows.length (src/code/commands/giving.ts:96, never run), r.language === undefined (src/code/commands/giving.ts:98, never run), team !== undefined (src/code/commands/giving.ts:110, never the way not written), target.kind !== KindName.adr \|\| !out(comp, target, AdrEdge.adopts).length (src/code/commands/giving.ts:115, never the way at line 115), target.kind === KindName.check (src/code/commands/giving.ts:120, never the way not written), fingerprint === undefined (src/code/commands/giving.ts:123, never the way at line 123), target.kind === KindName.review (src/code/commands/giving.ts:126, never run), target.kind === KindName.artifact (src/code/commands/giving.ts:135, never run), asked.url === undefined (src/code/commands/giving.ts:136, never run), e instanceof Refused (src/code/commands/giving.ts:141, never the way not written) | [Evidence given](commands.md#EvidenceGiving) | to be assigned |  |
| warning | `branch-untested` | 3 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: values.isText(handle) (src/code/commands/sealing.ts:34, never the way at line 34), Array.isArray(keys) (src/code/commands/sealing.ts:34, never the way at line 34), sealed (src/code/commands/sealing.ts:55, never the way not written) | [How the evidence a command writes is sealed](commands.md#EvidenceSealing) | to be assigned |  |
| warning | `branch-untested` | 5 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: o && ts.isObjectLiteralExpression(o) (src/code/commands/example-rewriting.ts:33, never the way at line 35), ts.isPropertyAssignment(p) (src/code/commands/example-rewriting.ts:34, never the way not written), examples && ts.isArrayLiteralExpression(examples) (src/code/commands/example-rewriting.ts:46, never the way at line 46), !joint \|\| !ts.isStringLiteral(joint) (src/code/commands/example-rewriting.ts:59, never the way at line 59), first (src/code/commands/example-rewriting.ts:61, never the way at line 61) | [Rewriting an example](commands.md#ExampleRewriting) | to be assigned |  |
| warning | `branch-untested` | 8 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: v.result<Judged[]>() (src/code/commands/examples.ts:44, never run), r.held (src/code/commands/examples.ts:44, never run), counts.isEmpty(unmet) (src/code/commands/examples.ts:45, never the way not written), r.error (src/code/commands/examples.ts:50, never run), !o.accept (src/code/commands/examples.ts:52, never run), r.error !== undefined \|\| !v.decl (src/code/commands/examples.ts:60, never run), texts.get(file) (src/code/commands/examples.ts:62, never run), again === undefined (src/code/commands/examples.ts:63, never run) | [Examples](commands.md#Examples) | to be assigned |  |
| warning | `branch-untested` | 6 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: !one (src/code/commands/help.ts:40, never the way not written), trigger.arguments (src/code/commands/help.ts:46, never the way not written), trigger.options (src/code/commands/help.ts:50, never the way not written), args.length (src/code/commands/help.ts:52, never the way not written), trigger.options?.length (src/code/commands/help.ts:57, never the way not written), replaced.length (src/code/commands/help.ts:71, never the way not written) | [Help](commands.md#Help) | to be assigned |  |
| warning | `branch-untested` | 6 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: given (src/code/commands/init.ts:98, never the way not written), !title \|\| !owner (src/code/commands/init.ts:100, never the way not written), ctx (src/code/commands/init.ts:183, never the way not written), refused (src/code/commands/init.ts:186, never the way not written), refused !== undefined (src/code/commands/init.ts:192, never the way not written), code (src/code/commands/init.ts:205, never the way not written) | [Start a project](commands.md#Init) | to be assigned |  |
| warning | `branch-untested` | 14 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: at === undefined (src/code/commands/preparation.ts:173, never the way not written), !r.failures.length (src/code/commands/preparation.ts:212, never the way not written), !read (src/code/commands/preparation.ts:306, never the way not written), c.measured (src/code/commands/preparation.ts:308, never the way not written), !node (src/code/commands/preparation.ts:342, never the way not written), def.applies && !def.applies(node, comp) (src/code/commands/preparation.ts:343, never the way not written), !arg \|\| !comp.modules().some((m) => m.id === arg) (src/code/commands/preparation.ts:346, never the way not written), compiling (src/code/commands/preparation.ts:363, never the way not written), failures.length (src/code/commands/preparation.ts:379, never the way at line 379), elsewhere?.compiling (src/code/commands/preparation.ts:396, never the way not written), compiling (src/code/commands/preparation.ts:437, never the way not written), prepared?.page (src/code/commands/preparation.ts:452, never run), c.published (src/code/commands/preparation.ts:467, never the way not written), failures.length (src/code/commands/preparation.ts:483, never the way at line 483) | [Preparation](commands.md#Preparation) | to be assigned |  |
| warning | `branch-untested` | 4 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: gives.refused !== undefined (src/code/commands/acts.ts:47, never run), brings.refused !== undefined (src/code/commands/acts.ts:55, never run), brings.entries.length (src/code/commands/acts.ts:56, never run), r.refused !== undefined (src/code/commands/acts.ts:67, never the way not written) | [What a person may do to a project, through the API](commands.md#ProjectActs) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: first (src/code/commands/project-commands.ts:74, never the way not written) | [The project's commands](commands.md#ProjectCommands) | to be assigned |  |
| warning | `branch-untested` | 7 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: ctx.comp.all(KindName.component).nodes().find((c) => c.library === undefined && program.component.endsWith(deps.references.library + c.ref))?.ref (src/code/page/project-page.ts:43, never the way not written), c.library === undefined (src/code/page/project-page.ts:43, never run), !assembly (src/code/page/project-page.ts:47, never the way not written), errors.length (src/code/page/project-page.ts:49, never the way not written), files.find((f) => !f.launches) (src/code/page/project-page.ts:53, never the way not written), args.importer !== deps.paths.join(dir, name) (src/code/page/project-page.ts:62, never the way not written), known (src/code/page/project-page.ts:83, never the way not written) | [The project's page](commands.md#ProjectPage) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: file && text !== undefined (src/code/commands/publish.ts:40, never the way not written) | [Publish](commands.md#Publish) | to be assigned |  |
| warning | `branch-untested` | 6 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: o.by === undefined (src/code/commands/evidence.ts:35, never the way at line 35), verdict !== line.passed && verdict !== line.failed && verdict !== line.adopted (src/code/commands/evidence.ts:36, never the way at line 36), o.subject === undefined (src/code/commands/evidence.ts:40, never the way at line 40), o.language === undefined (src/code/commands/evidence.ts:41, never the way at line 41), o.note === undefined (src/code/commands/evidence.ts:41, never the way at line 41), o.url === undefined (src/code/commands/evidence.ts:41, never the way at line 41) | [Record evidence](commands.md#RecordEvidence) | to be assigned |  |
| warning | `branch-untested` | 3 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: r.from === undefined (src/code/commands/references.ts:46, never run), r.at === undefined (src/code/commands/references.ts:47, never run), served === undefined (src/code/commands/references.ts:48, never run) | [A module of references](commands.md#ReferencesModule) | to be assigned |  |
| warning | `branch-untested` | 4 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: !o.args.length (src/code/commands/registry.ts:35, never the way not written), !e.isDirectory() \|\| !named(e.name) \|\| !existsSync(join(gen, layout.engine)) (src/code/commands/registry.ts:39, never the way not written), !existsSync(source) (src/code/commands/registry.ts:45, never the way not written), o.args.length \|\| !existsSync(releases) (src/code/commands/registry.ts:53, never the way not written) | [Fill the registry](commands.md#Registry) | to be assigned |  |
| warning | `branch-untested` | 12 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: !version \|\| !what (src/code/commands/release.ts:82, never the way at line 82), existsSync(dest) (src/code/commands/release.ts:96, never the way at line 97), shipsVersion (src/code/commands/release.ts:104, never the way not written), o.by === undefined (src/code/commands/release.ts:105, never the way at line 105), shipped.status !== deps.exitStatus.success (src/code/commands/release.ts:107, never the way at line 107), path === dir (src/code/commands/release.ts:117, never the way not written), path.startsWith(specifiers.parent) (src/code/commands/release.ts:120, never run), graphDriver.read?.({ key: original, file: original }).imports (src/code/commands/release.ts:126, never the way at line 126), v.owner (src/code/commands/release.ts:145, never the way at line 145), y - x (src/code/commands/release.ts:146, never run), deps.counts.any(goals) (src/code/commands/release.ts:151, never the way at line 151), path.startsWith(specifiers.parent) (src/code/commands/release.ts:156, never the way at line 156) | [Release a version](commands.md#Release) | to be assigned |  |
| warning | `branch-untested` | 3 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: name === undefined (src/code/commands/render-view.ts:29, never the way not written), answer.refused !== undefined (src/code/commands/render-view.ts:32, never the way not written), !format (src/code/commands/render-view.ts:35, never the way not written) | [Render a view](commands.md#RenderView) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: c (src/code/commands/run.ts:21, never the way at line 21) | [Run a component](commands.md#Run) | to be assigned |  |
| warning | `branch-untested` | 31 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: s.id === name (src/code/commands/ship.ts:97, never the way at line 97), !role (src/code/commands/ship.ts:127, never the way not written), !listed.includes(o.for) (src/code/commands/ship.ts:130, never the way not written), d.agent === by && d.for === o.for && deps.values.isText(d.until) (src/code/commands/ship.ts:133, never run), !inForce.length (src/code/commands/ship.ts:134, never the way not written), known !== undefined (src/code/commands/ship.ts:150, never run), !where (src/code/commands/ship.ts:151, never run), !assembly (src/code/commands/ship.ts:156, never run), emitErrors.length (src/code/commands/ship.ts:158, never run), files.find((f) => f.launches) (src/code/commands/ship.ts:164, never run), files.find((f) => !f.launches) (src/code/commands/ship.ts:165, never run), !component (src/code/commands/ship.ts:182, never run), trigger?.type === TriggerType.command (src/code/commands/ship.ts:184, never run), made.inTheEngine (src/code/commands/ship.ts:188, never run), code (src/code/commands/ship.ts:197, never run), fingerprint === undefined \|\| fingerprint !== deps.sequences.last(last) (src/code/commands/ship.ts:216, never the way not written), head(out(step.node, EdgeName.environment)) (src/code/commands/ship.ts:223, never the way not written), code !== exitStatus.success (src/code/commands/ship.ts:226, never the way not written), !runs (src/code/commands/ship.ts:231, never the way not written), language (src/code/commands/ship.ts:243, never the way not written), errors.length (src/code/commands/ship.ts:247, never the way not written), command === line.init && o.by !== undefined (src/code/commands/ship.ts:271, never run), environment (src/code/commands/ship.ts:271, never run), code (src/code/commands/ship.ts:275, never run), step.on (src/code/commands/ship.ts:280, never the way not written), comp.node(ref).first()?.title (src/code/commands/ship.ts:302, never run), code !== exitStatus.success (src/code/commands/ship.ts:325, never the way not written), origin?.obligation (src/code/commands/ship.ts:342, never the way at line 342), v.kind === KindName.scenario (src/code/commands/ship.ts:344, never the way at line 344), shipment.result<{ reached?: readonly string[] }>()?.reached (src/code/commands/ship.ts:358, never the way not written), deployedAs === undefined (src/code/commands/ship.ts:361, never run) | [Ship](commands.md#Ship) | to be assigned |  |
| warning | `branch-untested` | 11 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: deps.reading.existsSync(join(p.root, file)) (src/code/commands/taking.ts:83, never the way not written), v.library === undefined (src/code/commands/taking.ts:85, never run), g (src/code/commands/taking.ts:96, never run), what.libraries.includes(lib.name) && !referenced.has(lib.name) (src/code/commands/taking.ts:120, never run), language === undefined (src/code/commands/taking.ts:127, never the way not written), c.found?.id (src/code/commands/taking.ts:144, never run), lib.version (src/code/commands/taking.ts:156, never run), deps.values.isText(origin) (src/code/commands/taking.ts:158, never run), placed (src/code/commands/taking.ts:158, never run), counts.any(missing) && deps.reading.existsSync(configuration) (src/code/commands/taking.ts:186, never the way not written), config.libraries (src/code/commands/taking.ts:188, never the way not written) | [What a project takes, written](commands.md#Taking) | to be assigned |  |
| warning | `branch-untested` | 3 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: failed.length \|\| imports.length (src/code/commands/test-kinds.ts:43, never the way at line 43), mine.length (src/code/commands/test-kinds.ts:51, never the way at line 51), viewFailures.length (src/code/commands/test-kinds.ts:53, never the way at line 53) | [Test the laws](commands.md#TestKinds) | to be assigned |  |
| warning | `branch-untested` | 9 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: !o.args.length (src/code/commands/upgrade.ts:52, never the way not written), current === undefined \|\| !decl (src/code/commands/upgrade.ts:59, never the way not written), c.graph.packageVersions?.(v.ref) (src/code/commands/upgrade.ts:60, never the way not written), newest === undefined (src/code/commands/upgrade.ts:63, never the way not written), edits.get(file) (src/code/commands/upgrade.ts:68, never the way not written), at !== undefined && before !== undefined (src/code/commands/upgrade.ts:70, never the way not written), v.decl && join(o.root, v.decl.file) === file (src/code/commands/upgrade.ts:84, never run), starts.find((l) => l > e.line) (src/code/commands/upgrade.ts:87, never the way not written), code (src/code/commands/upgrade.ts:102, never run) | [Upgrade](commands.md#Upgrade) | to be assigned |  |
| warning | `branch-untested` | 17 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: deps.reading.existsSync(file) (src/code/commands/manifest.ts:74, never the way at line 74), dirs.name !== undefined (src/code/commands/manifest.ts:94, never the way not written), deps.project.isHome(o.root) (src/code/commands/manifest.ts:100, never the way at line 100), dirs.engine (src/code/commands/manifest.ts:100, never the way at line 100), deps.project.isHome(o.root) (src/code/commands/manifest.ts:115, never the way at line 115), !deps.reading.existsSync(tsconfig) \|\| deps.reading.readFileSync(tsconfig, deps.encodings.utf8) !== configured (src/code/commands/manifest.ts:121, never the way at line 122), code (src/code/commands/manifest.ts:137, never run), deps.counts.any(references) (src/code/commands/manifest.ts:151, never the way not written), atPath === undefined (src/code/commands/manifest.ts:162, never the way at line 162), engine === undefined (src/code/commands/manifest.ts:167, never the way at line 167), JSON.stringify(derived) !== JSON.stringify(configuration) (src/code/commands/manifest.ts:168, never the way at line 169), as === undefined (src/code/commands/manifest.ts:184, never the way at line 184), deps.reading.existsSync(lockfile) (src/code/commands/manifest.ts:193, never the way at line 195), sorted(locked ?? {}) === sorted(Object.fromEntries(versions)) (src/code/commands/manifest.ts:197, never the way not written), locked (src/code/commands/manifest.ts:197, never the way at line 197), installed !== deps.exitStatus.success (src/code/commands/manifest.ts:200, never run), installed === deps.exitStatus.success (src/code/commands/manifest.ts:201, never run) | [Write the manifest](commands.md#WriteManifest) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: kept (src/doctor.ts:136, never the way not written) | [A run is kept, and given back until a file it read changes](doctor.md#RunsAnswer) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: trees.files(copy).includes(probe.file) (src/doctor.ts:97, never the way not written) | [A directory copied is the same as the original](doctor.md#TreesAnswer) | to be assigned |  |
| warning | `branch-untested` | 10 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: (proto === Object.prototype \|\| proto === null) (src/code/engine/assembly.ts:138, never the way not written), step.constants (src/code/engine/assembly.ts:156, never the way at line 156), v.kind === KindName.entry (src/code/engine/assembly.ts:188, never the way not written), values.isObject(x) (src/code/engine/assembly.ts:194, never the way at line 194), known && isNode(rule) (src/code/engine/assembly.ts:196, never the way at line 196), !def.provide (src/code/engine/assembly.ts:213, never the way at line 214), e.name !== EdgeName.uses \|\| frozenData.has(e.other.node) (src/code/engine/assembly.ts:247, never the way not written), read.amendedBy.length (src/code/engine/assembly.ts:250, never run), json !== undefined (src/code/engine/assembly.ts:273, never the way not written), byLanguage.get(p.language) (src/code/engine/assembly.ts:342, never the way not written) | [Assembly](engine.md#Assembly) | to be assigned |  |
| warning | `branch-untested` | 34 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: d.node (src/code/engine/compilation-api.ts:73, never the way not written), v.decl (src/code/engine/compilation-api.ts:85, never the way at line 85), fileA.localeCompare(fileB) (src/code/engine/compilation-api.ts:89, never the way at line 89), a.order (src/code/engine/compilation-api.ts:92, never the way at line 92), b.order (src/code/engine/compilation-api.ts:92, never the way at line 92), a.order (src/code/engine/compilation-api.ts:93, never run), b.order (src/code/engine/compilation-api.ts:93, never run), !q (src/code/engine/compilation-api.ts:98, never the way at line 98), x.path (src/code/engine/compilation-api.ts:127, never the way at line 127), !x.path (src/code/engine/compilation-api.ts:128, never the way at line 128), x.value === REMOVE (src/code/engine/compilation-api.ts:129, never the way at line 129), y.target === x.target && y.claimants.includes(x.by) (src/code/engine/compilation-api.ts:132, never the way not written), !r (src/code/engine/compilation-api.ts:133, never the way at line 133), r.outcome === ResolutionOutcome.contested (src/code/engine/compilation-api.ts:136, never the way at line 136), several(r.claimants) (src/code/engine/compilation-api.ts:137, never the way at line 137), replacedBy (src/code/engine/compilation-api.ts:138, never the way at line 138), e instanceof Hole (src/code/engine/compilation-api.ts:148, never the way not written), c.moduleTitle.get(id) (src/code/engine/compilation-api.ts:160, never the way at line 160), c.moduleTitle.get(id) (src/code/engine/compilation-api.ts:166, never the way at line 166), o.lockIssues (src/code/engine/compilation-api.ts:182, never the way at line 182), byLocation(a.by, b.by) (src/code/engine/compilation-api.ts:190, never the way at line 190), several(r.claimants) (src/code/engine/compilation-api.ts:193, never the way not written), c?.refines (src/code/engine/compilation-api.ts:221, never the way at line 222), rows.length (src/code/engine/compilation-api.ts:226, never the way not written), f.stage (src/code/engine/compilation-api.ts:248, never the way at line 248), JSON.stringify(raw) (src/code/engine/compilation-api.ts:271, never the way at line 271), f.label (src/code/engine/compilation-api.ts:274, never the way at line 274), v.library !== undefined (src/code/engine/compilation-api.ts:279, never the way at line 279), Array.isArray(people) (src/code/engine/compilation-api.ts:284, never the way at line 284), team === undefined (src/code/engine/compilation-api.ts:288, never the way at line 288), v.kind === KindName.review (src/code/engine/compilation-api.ts:297, never the way at line 298), !cur.targets.some((t) => t.ref === target.ref) (src/code/engine/compilation-api.ts:313, never the way not written), s (src/code/engine/compilation-api.ts:368, never the way not written), !v (src/code/engine/compilation-api.ts:391, never run) | [Compilation API](engine.md#CompilationApi) | to be assigned |  |
| warning | `branch-untested` | 57 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: !!checked?.holds (src/code/engine/compiler.ts:345, never the way not written), agent (src/code/engine/compiler.ts:345, never run), e instanceof Error (src/code/engine/compiler.ts:374, never run), byRef(a.by, b.by) (src/code/engine/compiler.ts:384, never the way at line 384), q !== p && overlaps(q, p) (src/code/engine/compiler.ts:390, never the way at line 390), i (src/code/engine/compiler.ts:440, never the way not written), found.get(file) (src/code/engine/compiler.ts:499, never the way at line 499), !frozen(way) (src/code/engine/compiler.ts:561, never the way at line 561), values.isText(entry) (src/code/engine/compiler.ts:584, never the way at line 584), was === undefined (src/code/engine/compiler.ts:586, never the way at line 586), was === fingerprint (src/code/engine/compiler.ts:586, never the way at line 586), i.declaredBy (src/code/engine/compiler.ts:641, never the way at line 641), name === undefined (src/code/engine/compiler.ts:658, never the way at line 658), meta(n).data[PackageField.installedAs] (src/code/engine/compiler.ts:663, never the way not written), r.global === undefined (src/code/engine/compiler.ts:673, never the way at line 673), platform.globalObjects.includes(r.global) (src/code/engine/compiler.ts:675, never the way at line 675), r.member === undefined (src/code/engine/compiler.ts:675, never run), r.member === undefined (src/code/engine/compiler.ts:676, never the way at line 676), check (src/code/engine/compiler.ts:746, never the way not written), !(r.error instanceof Hole) (src/code/engine/compiler.ts:801, never the way not written), c.value !== REMOVE (src/code/engine/compiler.ts:813, never the way not written), arbiter (src/code/engine/compiler.ts:855, never run), tm.base (src/code/engine/compiler.ts:918, never the way not written), isHole(previous) (src/code/engine/compiler.ts:923, never the way at line 923), tm.amendedBy (src/code/engine/compiler.ts:929, never the way not written), l.branches (src/code/engine/compiler.ts:1033, never the way not written), !ownCode(n) (src/code/engine/compiler.ts:1034, never the way not written), b.ways (src/code/engine/compiler.ts:1036, never the way not written), spotted.has(key) (src/code/engine/compiler.ts:1038, never the way not written), blocked.get(hole.key) (src/code/engine/compiler.ts:1060, never run), byKey.get(k) (src/code/engine/compiler.ts:1062, never run), !(e instanceof Hole) (src/code/engine/compiler.ts:1078, never the way not written), x (src/code/engine/compiler.ts:1089, never the way at line 1089), own.get(n) (src/code/engine/compiler.ts:1097, never the way not written), f.label (src/code/engine/compiler.ts:1142, never the way not written), meta(refined.node).id (src/code/engine/compiler.ts:1156, never the way not written), values.isObject(c) && values.isText((c as Constant).value) (src/code/engine/compiler.ts:1175, never the way at line 1175), deps.answeredByQueries[check as BodyCheck] (src/code/engine/compiler.ts:1188, never the way at line 1188), captured === undefined \|\| isEmpty(needed) \|\| needed.some((name) => captured.has(name)) (src/code/engine/compiler.ts:1189, never the way at line 1189), way === CheckAnswer.analysis (src/code/engine/compiler.ts:1191, never the way not written), deps.analyses[description.tag]?.includes(check as BodyCheck) (src/code/engine/compiler.ts:1191, never the way at line 1191), node (src/code/engine/compiler.ts:1199, never the way not written), passed.get(p) (src/code/engine/compiler.ts:1227, never the way at line 1227), classedBranches.get(n) (src/code/engine/compiler.ts:1231, never the way not written), info (src/code/engine/compiler.ts:1251, never the way not written), reaches.get(n) (src/code/engine/compiler.ts:1280, never the way not written), values.isNumber(factor) (src/code/engine/compiler.ts:1319, never the way at line 1319), e.source (src/code/engine/compiler.ts:1352, never the way not written), !(e instanceof Hole) (src/code/engine/compiler.ts:1369, never the way not written), s === undefined (src/code/engine/compiler.ts:1387, never the way at line 1387), coverage.counted.get(spotKey(f.file, s)) (src/code/engine/compiler.ts:1414, never run), references.isWholeNode(p) (src/code/engine/compiler.ts:1458, never the way at line 1458), contested (src/code/engine/compiler.ts:1468, never the way not written), !isContested(path) (src/code/engine/compiler.ts:1472, never the way not written), def.fields[first]?.label (src/code/engine/compiler.ts:1483, never the way not written), !(e instanceof Hole) (src/code/engine/compiler.ts:1508, never the way not written), deps.counts.any(ownNodes) (src/code/engine/compiler.ts:1529, never the way not written) | [Compiler](engine.md#Compiler) | to be assigned |  |
| warning | `branch-untested` | 4 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: mode === BundleMode.export (src/code/engine/date-bundle.ts:28, never run), status !== success (src/code/engine/date-bundle.ts:29, never run), (err \|\| out).trim() (src/code/engine/date-bundle.ts:29, never run), err (src/code/engine/date-bundle.ts:29, never run) | [Date bundle](engine.md#DateBundle) | to be assigned |  |
| warning | `branch-untested` | 5 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: existsSync(join(base, f)) (src/code/engine/engine-fingerprint.ts:50, never the way at line 50), existsSync(programIn(base)) (src/code/engine/engine-fingerprint.ts:60, never the way at line 60), kept !== undefined \|\| !existsSync(join(base, layout.configuration)) (src/code/engine/engine-fingerprint.ts:83, never the way not written), !existsSync(file) (src/code/engine/engine-fingerprint.ts:107, never run), deps.values.isObject(libraries) (src/code/engine/engine-fingerprint.ts:109, never run) | [The fingerprint of an engine](engine.md#EngineFingerprint) | to be assigned |  |
| warning | `branch-untested` | 3 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: status !== deps.exitStatus.success (src/code/engine/fresh-measure.ts:26, never the way not written), (err \|\| out).trim() (src/code/engine/fresh-measure.ts:26, never the way not written), err (src/code/engine/fresh-measure.ts:26, never the way not written) | [A measure in a fresh process](engine.md#FreshMeasure) | to be assigned |  |
| warning | `branch-untested` | 26 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: keep(found) (src/code/engine/graph.ts:195, never the way not written), e.to !== e.from (src/code/engine/graph.ts:216, never the way not written), k (src/code/engine/graph.ts:251, never the way not written), m.contested (src/code/engine/graph.ts:263, never the way not written), e.stage (src/code/engine/graph.ts:281, never the way at line 281), !prev.has(goal) (src/code/engine/graph.ts:396, never the way at line 396), prev.get(c) (src/code/engine/graph.ts:398, never the way not written), dir === Direction.out (src/code/engine/graph.ts:418, never run), e.name !== name (src/code/engine/graph.ts:419, never run), dir === Direction.out (src/code/engine/graph.ts:420, never run), !seen.has(b) (src/code/engine/graph.ts:421, never run), q (src/code/engine/graph.ts:487, never run), scenario !== undefined (src/code/engine/graph.ts:496, never the way not written), !coverage (src/code/engine/graph.ts:498, never the way not written), m.counts === undefined (src/code/engine/graph.ts:502, never the way not written), n > zero && key !== undefined (src/code/engine/graph.ts:506, never run), r.counted !== undefined (src/code/engine/graph.ts:511, never the way not written), run.counted !== undefined (src/code/engine/graph.ts:512, never the way not written), run.counted (src/code/engine/graph.ts:513, never the way not written), coverage.counted.get(key) (src/code/engine/graph.ts:513, never the way not written), scenario !== undefined (src/code/engine/graph.ts:514, never the way not written), run.counted (src/code/engine/graph.ts:514, never the way not written), !coverage (src/code/engine/graph.ts:523, never the way not written), n <= zero \|\| key === undefined (src/code/engine/graph.ts:528, never run), coverage.counted.get(key) (src/code/engine/graph.ts:529, never run), cases !== undefined (src/code/engine/graph.ts:533, never the way not written) | [Graph](engine.md#GraphApi) | to be assigned |  |
| warning | `branch-untested` | 25 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: f.type (src/code/engine/laws.ts:110, never the way not written), f.min (src/code/engine/laws.ts:114, never the way not written), f.max (src/code/engine/laws.ts:114, never the way not written), f.sample (src/code/engine/laws.ts:121, never the way at line 121), k !== def (src/code/engine/laws.ts:152, never the way not written), Object.keys(fields).find((k) => fields[k].type === FieldType.value) ?? head(Object.keys(fields)) (src/code/engine/laws.ts:154, never the way at line 154), !answers({ threw: true, undecided }, kindsMayStop) (src/code/engine/laws.ts:190, never run), e instanceof Contested (src/code/engine/laws.ts:191, never run), undecided (src/code/engine/laws.ts:193, never run), !a.r (src/code/engine/laws.ts:197, never the way at line 197), cur (src/code/engine/laws.ts:229, never run), !answers({ threw: true, undecided: e instanceof Hole }, kindsMayStop) (src/code/engine/laws.ts:248, never the way at line 248), !same([JSON.stringify(a), JSON.stringify(b)]) (src/code/engine/laws.ts:268, never the way at line 268), !owned(x, ownerOf(n)) (src/code/engine/laws.ts:270, never the way at line 270), !coded(x) (src/code/engine/laws.ts:271, never the way at line 271), !evidence(a.status, g !== bare) (src/code/engine/laws.ts:273, never the way at line 273), c.target && !isNode(c.target.node) (src/code/engine/laws.ts:276, never the way at line 276), path === dir (src/code/engine/laws.ts:310, never the way not written), !lib (src/code/engine/laws.ts:316, never the way not written), !within(target, languageRoot) (src/code/engine/laws.ts:328, never run), module.endsWith(specifiers.pattern) (src/code/engine/laws.ts:331, never run), prefix !== undefined && inside.startsWith(prefix) (src/code/engine/laws.ts:332, never run), inside === module (src/code/engine/laws.ts:332, never run), rest !== undefined (src/code/engine/laws.ts:333, never run), prefix !== undefined (src/code/engine/laws.ts:333, never run) | [Laws](engine.md#Laws) | to be assigned |  |
| warning | `branch-untested` | 10 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: c.nodes.some((x) => refOf(x) === ref) (src/code/engine/lock.ts:70, never the way not written), node !== undefined (src/code/engine/lock.ts:101, never the way not written), states.get(node) (src/code/engine/lock.ts:101, never the way not written), p.state !== PublicationState.changed (src/code/engine/lock.ts:102, never the way not written), migration === undefined (src/code/engine/lock.ts:103, never the way not written), c.parts?.get(node) (src/code/engine/lock.ts:106, never run), !node (src/code/engine/lock.ts:109, never the way not written), !node \|\| c.parts?.has(node) (src/code/engine/lock.ts:117, never the way not written), lock.migrations (src/code/engine/lock.ts:122, never the way not written), lock.published[ref] !== undefined \|\| !parts.length (src/code/engine/lock.ts:127, never the way not written) | [Lock](engine.md#Lock) | to be assigned |  |
| warning | `branch-untested` | 4 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: first && deps.counts.any(dates) (src/code/engine/payload.ts:42, never the way not written), isText(date) && isText(version) (src/code/engine/payload.ts:58, never run), a.date.localeCompare(b.date) (src/code/engine/payload.ts:61, never run), i.node?.ref (src/code/engine/payload.ts:81, never the way at line 81) | [Payload](engine.md#PayloadBuilder) | to be assigned |  |
| warning | `branch-untested` | 2 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: !isHome(root) (src/code/engine/project.ts:76, never the way not written), dirs.name !== undefined (src/code/engine/project.ts:131, never the way not written) | [Project](engine.md#Project) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: path === prefix (src/engine.ts:92, never run) | [References](engine.md#References) | to be assigned |  |
| warning | `branch-untested` | 8 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: node && obligation (src/code/engine/pipeline.ts:34, never the way at line 34), via (src/code/engine/pipeline.ts:34, never the way at line 34), !values.isText(path) (src/code/engine/pipeline.ts:54, never the way at line 54), promoted.length (src/code/engine/pipeline.ts:56, never the way at line 56), values.isText(path) (src/code/engine/pipeline.ts:57, never the way at line 57), runs (src/code/engine/pipeline.ts:63, never the way at line 63), values.isText(command) (src/code/engine/pipeline.ts:64, never the way at line 64), judged === undefined (src/code/engine/pipeline.ts:74, never the way at line 74) | [A shipment's pipeline](engine.md#ShipmentPipeline) | to be assigned |  |
| warning | `branch-untested` | 28 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: w (src/code/engine/static-analysis.ts:239, never the way at line 239), keptReading (src/code/engine/static-analysis.ts:275, never the way not written), keptCheck?.typeErrors (src/code/engine/static-analysis.ts:278, never the way not written), !e.file (src/code/engine/static-analysis.ts:279, never run), e.file && e.line !== undefined (src/code/engine/static-analysis.ts:280, never run), refs.length (src/code/engine/static-analysis.ts:389, never the way not written), symbol.declarations (src/code/engine/static-analysis.ts:486, never the way at line 486), d (src/code/engine/static-analysis.ts:487, never the way not written), ts.isNamespaceImport(d) (src/code/engine/static-analysis.ts:487, never the way at line 487), ts.isImportClause(d) (src/code/engine/static-analysis.ts:487, never run), !declaration \|\| !ts.isImportDeclaration(declaration) \|\| !ts.isStringLiteralLike(declaration.moduleSpecifier) (src/code/engine/static-analysis.ts:488, never the way at line 488), declaration.importClause?.isTypeOnly (src/code/engine/static-analysis.ts:489, never the way not written), s (src/code/engine/static-analysis.ts:571, never the way not written), s && !parameters.has(s) (src/code/engine/static-analysis.ts:591, never the way not written), !!up (src/code/engine/static-analysis.ts:686, never the way not written), head(c.statements) (src/code/engine/static-analysis.ts:697, never the way at line 697), declared.length (src/code/engine/static-analysis.ts:764, never the way not written), member \|\| named (src/code/engine/static-analysis.ts:771, never the way at line 772), member (src/code/engine/static-analysis.ts:772, never run), infos.get(q)?.title (src/code/engine/static-analysis.ts:859, never run), together.has(op) && a !== b (src/code/engine/static-analysis.ts:870, never the way at line 870), !isRatio(a) (src/code/engine/static-analysis.ts:871, never the way not written), product.has(op) && neither (src/code/engine/static-analysis.ts:872, never the way at line 872), quotient.has(op) && neither && a !== b (src/code/engine/static-analysis.ts:873, never the way at line 873), title (src/code/engine/static-analysis.ts:898, never the way not written), jsDoc (src/code/engine/static-analysis.ts:935, never the way not written), init && ts.isCallExpression(init) (src/code/engine/static-analysis.ts:943, never the way not written), ts.isShorthandPropertyAssignment(p) \|\| ts.isMethodDeclaration(p) (src/code/engine/static-analysis.ts:956, never the way not written) | [Static reading](engine.md#StaticAnalysis) | to be assigned |  |
| warning | `branch-untested` | 4 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: inWords === undefined (src/code/engine/views.ts:152, never the way at line 152), f.view === view (src/code/engine/views.ts:160, never run), !answers({ threw: true, undecided }, viewsMayStop) (src/code/engine/views.ts:170, never the way not written), !answers({ threw: true, undecided: e instanceof Hole }, viewsMayStop) (src/code/engine/views.ts:192, never the way not written) | [Views](engine.md#Views) | to be assigned |  |
| warning | `branch-untested` | 3 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: !deps.leftovers.endings.some((ending) => path.endsWith(ending)) (src/code/engine/watching.ts:27, never run), !existsSync(abs) (src/code/engine/watching.ts:34, never the way at line 34), existsSync(join(root, layout.lock)) (src/code/engine/watching.ts:38, never the way not written) | [Watching a project](engine.md#Watching) | to be assigned |  |
| warning | `branch-untested` | 7 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: !session (src/code/engine/wiring.ts:122, never run), !session (src/code/engine/wiring.ts:126, never run), step && !step.via.includes(n) (src/code/engine/wiring.ts:169, never the way not written), name (src/code/engine/wiring.ts:182, never the way not written), step && !step.via.includes(n) (src/code/engine/wiring.ts:185, never the way not written), def.provide (src/code/engine/wiring.ts:203, never the way not written), isFileBody(body) (src/code/engine/wiring.ts:231, never the way not written) | [Wiring](engine.md#Wiring) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: r.secondAsFirst && r.fixedPoint && r.lawsHold && r.olderRun (src/generations.ts:78, never the way not written) | [Accept a candidate](generations.md#AcceptCandidate) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: n.fields (src/code/commands/releases.ts:78, never the way at line 78) | [Records of the releases](generations.md#ReleaseRecords) | to be assigned |  |
| warning | `branch-untested` | 6 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: file.values (src/code/languages/drivers.ts:92, never the way not written), module.startsWith(modules.local) (src/code/languages/drivers.ts:123, never run), !i.computed (src/code/languages/drivers.ts:130, never run), r.module (src/code/languages/drivers.ts:131, never run), i.computed (src/code/languages/drivers.ts:134, never run), !i.computed && isLocal(i.module) (src/code/languages/drivers.ts:146, never run) | [Drivers](languages.md#Drivers) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: !end.threw (src/laws.ts:114, never the way not written) | [Answers without crashing](laws.md#AnswersWithoutCrashing) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: hole.owner (src/laws.ts:142, never the way not written) | [A blocking hole has an owner](laws.md#BlockingHoleHasOwner) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: values.isText(hole.code) (src/laws.ts:170, never the way not written) | [A hole says what is wrong by its code](laws.md#HoleHasCode) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: d.readBack !== d.text (src/laws.ts:350, never the way not written) | [Produces only the intermediate format](laws.md#IntermediateFormatOnly) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: d.startPosition (src/code/platform/checked-by-typescript-seven.ts:37, never run) | [Checked by TypeScript 7](platform.md#CheckedByTypeScriptSeven) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: listeners.get(event) (src/code/platform/example-process.ts:29, never the way not written) | [Example process](platform.md#ExampleProcess) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: l.startsWith(importKeyword) && l.includes(spec) (src/code/platform/in-place-sources.ts:21, never the way not written) | [Amendments in place](platform.md#InPlaceSources) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: at (src/code/platform/local-paths.ts:14, never the way at line 14) | [Packages by their local path](platform.md#LocalPaths) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: !reading.existsSync(at) (src/code/platform/local-registry.ts:25, never the way not written) | [Packages from the local registry](platform.md#LocalRegistry) | to be assigned |  |
| warning | `branch-untested` | 8 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: !gone(path) (src/code/platform/memory-files.ts:32, never the way not written), !gone(join(dir, f)) (src/code/platform/memory-files.ts:42, never the way not written), !gone(path) (src/code/platform/memory-files.ts:71, never the way not written), under(path, w.path) (src/code/platform/memory-files.ts:84, never the way not written), text === empty (src/code/platform/memory-files.ts:89, never run), !isDirectory(x) && !isDirectory(y) (src/code/platform/memory-files.ts:156, never the way at line 156), read(x) === read(y) (src/code/platform/memory-files.ts:156, never run), exists(path) (src/code/platform/memory-files.ts:158, never the way at line 158) | [Files in memory, over the disk](platform.md#MemoryFiles) | to be assigned |  |
| warning | `branch-untested` | 6 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: r.trigger.type === TriggerType.command (src/code/platform/command-line.ts:14, never the way not written), own && (kept.includes(name) \|\| !fallback) (src/code/platform/command-line.ts:20, never the way at line 21), response.status === undefined (src/code/platform/command-line.ts:22, never run), own && asked.status === undefined (src/code/platform/command-line.ts:30, never the way at line 31), response.status === undefined (src/code/platform/command-line.ts:32, never run), asked.status === undefined (src/code/platform/command-line.ts:34, never the way at line 34) | [Command line](platform.md#NodeCommandLine) | to be assigned |  |
| warning | `branch-untested` | 5 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: name.startsWith(before) (src/code/platform/tsx-loader.ts:20, never the way not written), dir === d (src/code/platform/tsx-loader.ts:36, never the way not written), parentURL === undefined (src/code/platform/tsx-loader.ts:46, never the way at line 46), existsSync(dir) (src/code/platform/tsx-loader.ts:54, never the way at line 54), existsSync(dir) (src/code/platform/tsx-loader.ts:56, never the way at line 56) | [tsx loader](platform.md#TsxLoader) | to be assigned |  |
| warning | `branch-untested` | 12 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: !map (src/code/platform/v8-coverage.ts:107, never the way not written), !sourceMap (src/code/platform/v8-coverage.ts:109, never the way not written), m.sourceLine === p.line (src/code/platform/v8-coverage.ts:122, never the way not written), found (src/code/platform/v8-coverage.ts:123, never the way not written), !isAbsolute(p.file) (src/code/platform/v8-coverage.ts:133, never the way not written), byUrl.get(url) (src/code/platform/v8-coverage.ts:135, never the way not written), byUrl.get(script.url) (src/code/platform/v8-coverage.ts:138, never the way not written), counts.isEmpty(asked) (src/code/platform/v8-coverage.ts:139, never the way not written), offset === undefined (src/code/platform/v8-coverage.ts:144, never the way not written), b.startOffset <= offset (src/code/platform/v8-coverage.ts:145, never the way not written), m.counts[i] (src/code/platform/v8-coverage.ts:147, never the way not written), sequences.head(holding)?.count (src/code/platform/v8-coverage.ts:147, never the way not written) | [V8's coverage](platform.md#V8Coverage) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: child (src/code/platform/web-tree-sitter.ts:36, never the way not written) | [tree-sitter in WebAssembly](platform.md#WebTreeSitter) | to be assigned |  |
| warning | `branch-untested` | 2 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: !person (src/code/sdlc/advance-a-generation.ts:13, never the way not written), code (src/code/sdlc/advance-a-generation.ts:28, never the way not written) | [Advance](sdlc.md#AdvanceAGeneration) | to be assigned |  |
| warning | `branch-untested` | 4 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: refused !== undefined (src/code/sdlc/apply-the-repository-settings.ts:10, never the way not written), state === undefined (src/code/sdlc/apply-the-repository-settings.ts:12, never the way not written), JSON.stringify(d.decided) (src/code/sdlc/apply-the-repository-settings.ts:18, never run), JSON.stringify(d.found) (src/code/sdlc/apply-the-repository-settings.ts:18, never run) | [Set the repository's settings](sdlc.md#ApplyTheRepositorySettings) | to be assigned |  |
| warning | `branch-untested` | 4 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: await none(selectors.documents) (src/code/sdlc/open-the-graph-page.ts:13, never the way not written), await none(selectors.shown) (src/code/sdlc/open-the-graph-page.ts:14, never the way not written), await none(selectors.nodes) (src/code/sdlc/open-the-graph-page.ts:15, never the way not written), await none(selectors.figure) (src/code/sdlc/open-the-graph-page.ts:21, never the way not written) | [Open the graph page](sdlc.md#OpenTheGraphPage) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: projects.find((p) => p.name === a.project)?.dir (src/sdlc.ts:720, never the way not written) | [How Trame's site is made](sdlc.md#OurSite) | to be assigned |  |
| warning | `branch-untested` | 3 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: state === undefined (src/code/sdlc/read-the-repository-settings.ts:10, never the way not written), JSON.stringify(d.decided) (src/code/sdlc/read-the-repository-settings.ts:16, never the way not written), JSON.stringify(d.found) (src/code/sdlc/read-the-repository-settings.ts:16, never the way not written) | [Read the repository's settings](sdlc.md#ReadTheRepositorySettings) | to be assigned |  |
| warning | `branch-untested` | 4 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: measure.error !== undefined (src/code/commands/measure-records.ts:36, never the way not written), counts.any(actors) && !actors.includes(by) (src/code/commands/measure-records.ts:37, never the way not written), b.asked (src/code/commands/measure-records.ts:43, never run), unwrittenLeft (src/code/commands/measure-records.ts:44, never run) | [A measure recorded](shipping.md#MeasureRecording) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: trigger.options (src/code/commands/program-person.ts:18, never the way not written) | [Who a program is given](shipping.md#ProgramPerson) | to be assigned |  |
| warning | `branch-untested` | 6 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: read(join(root, layout.configuration)) (src/code/commands/run-plan.ts:48, never the way not written), relative(base, to) (src/code/commands/run-plan.ts:56, never the way not written), component (src/code/commands/run-plan.ts:67, never the way not written), s.stage === PipelineStage.check (src/code/commands/run-plan.ts:75, never run), values.isText(run) (src/code/commands/run-plan.ts:86, never run), s.stage === PipelineStage.produce && s.path !== undefined (src/code/commands/run-plan.ts:95, never run) | [The plan of a run elsewhere](shipping.md#ShipmentRunPlan) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: counts.any(obligations) (src/shipping.ts:41, never the way not written) | [Ship only what holds](shipping.md#ShipOnlyWhatHolds) | to be assigned |  |
| warning | `branch-untested` | 4 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: !isNamed(rangeOf(c)) (src/code/syntax/reader.ts:267, never the way not written), r.start <= e.offset (src/code/syntax/reader.ts:295, never the way not written), !declaration (src/code/syntax/reader.ts:303, never the way at line 303), found (src/code/syntax/reader.ts:305, never the way not written) | [Syntax reader](syntax.md#SyntaxReader) | to be assigned |  |
| warning | `branch-untested` | 8 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: depth === counts.zero && w === hcl.closeParenthesis (src/code/terraform/checks.ts:61, never the way not written), w === hcl.openParenthesis \|\| w === hcl.openBrace \|\| w === hcl.openBracket (src/code/terraform/checks.ts:62, never the way not written), w === hcl.closeParenthesis \|\| w === hcl.closeBrace \|\| w === hcl.closeBracket (src/code/terraform/checks.ts:63, never the way not written), words[at] === hcl.comma (src/code/terraform/checks.ts:80, never the way not written), words[at] === hcl.comma (src/code/terraform/checks.ts:106, never the way not written), values.isObject(v) && !Array.isArray(v) (src/code/terraform/checks.ts:129, never the way not written), Array.isArray(v) (src/code/terraform/checks.ts:130, never the way not written), Array.isArray(v) && v.length === elements.length (src/code/terraform/checks.ts:131, never the way not written) | [Checks of a Terraform module](terraform.md#TerraformChecks) | to be assigned |  |
| warning | `branch-untested` | 3 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: path.startsWith(specifiers.current) \|\| path.startsWith(specifiers.parent) (src/code/terraform/writer.ts:40, never the way at line 40), meta(p.node).id (src/code/terraform/writer.ts:56, never the way at line 56), sequences.isFirst(i) (src/code/terraform/writer.ts:68, never the way at line 68) | [Terraform writer](terraform.md#TerraformWriter) | to be assigned |  |
| warning | `branch-untested` | 6 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: !file \|\| !id (src/code/typescript/writer.ts:99, never the way at line 99), unavailable.has(s.name) (src/code/typescript/writer.ts:107, never the way at line 107), meta(s.node).module (src/code/typescript/writer.ts:107, never run), idents.get(name) (src/code/typescript/writer.ts:108, never the way at line 108), step.constants (src/code/typescript/writer.ts:129, never the way at line 129), a.entryFields.get(e) (src/code/typescript/writer.ts:184, never the way at line 184) | [TypeScript writer](typescript.md#TypeScriptWriter) | to be assigned |  |
