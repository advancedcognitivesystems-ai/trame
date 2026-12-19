# Owners

*What each person must decide, settle or watch on 19 December 2026, and what they own.*

| Owner | To decide or settle | Errors | To watch | Owns |
|---|---|---|---|---|
| Trame's maintainers | 0 | 0 | 4 | 0 |
| claude | 0 | 0 | 0 | 16 |
| trame | 0 | 0 | 17 | 768 |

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
| [The application of the scenarios is Trame's own](command-scenarios.md#ScenarioApplicationOwned) | Amendment | in force |
| [The page the scenarios deliver](command-scenarios.md#ScenarioPageOwned) | Amendment | in force |
| [C7: the example plays signing in and being admitted (SignedInDrivers), the rules that guard a reservation](scenarios.md#ExampleShapeAmendment) | Amendment | in force |
| [C7, the end: the example's support cancels only up to the agent's limit, a third rule that guards (AboveTheirLimit)](scenarios.md#GuardedEntryLimited) | Amendment | in force |
| [D2, decided on 4 and 5 December: the repository's site is published on GitHub Pages by its workflow (SiteWorkflow)](sdlc.md#MainBranchAmendment) | Amendment | in force |
| [C7: libs/access is a project of the repository; its check is required on each pull request](sdlc.md#MainBranchAmendment2) | Amendment | in force |
| [C4: libs/signatures is a project of the repository; its check is required on each pull request](sdlc.md#MainBranchAmendment3) | Amendment | in force |
| [The workflow that publishes on npm installs nothing besides](sdlc.md#PoseliaNoLongerListedForNpm) | Removal | in force |
| [The pull requests' workflow installs nothing besides](sdlc.md#PoseliaNoLongerListedForPullRequests) | Removal | in force |
| [C7: libs/access is a project of the repository, carried after the libraries it imports](sdlc.md#RepositoryProjectsAmendment) | Amendment | in force |
| [C4: libs/signatures is a project of the repository, carried after the libraries it imports](sdlc.md#RepositoryProjectsAmendment2) | Amendment | in force |
| [Trame in public: libs/npm is a project of the repository, carried after the libraries it imports](sdlc.md#RepositoryProjectsAmendment3) | Amendment | in force |
| [Trame reads Poselia: its scenarios compile it](sdlc.md#RepositoryProjectsAmendment4) | Amendment | in force |
| [Trame reads the application of its scenarios, its own](sdlc.md#RepositoryProjectsAmendment5) | Amendment | in force |
| [C7: libs/access is a project of the repository, whose graph the site exports](sdlc.md#SiteOnGitHubAmendment) | Amendment | in force |
| [C4: libs/signatures is a project of the repository, whose graph the site exports](sdlc.md#SiteOnGitHubAmendment2) | Amendment | in force |

<a id="trame"></a>

## trame

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `package-behind` | 1 breaking release behind the latest (7.0.2), reported on 2026-12-11 | [TypeScript 7](packages.md#TypeScriptSevenPackage) | trame |  |
| warning | `adoption-stale` | What it adopts has changed since it was adopted on 10 December 2026: to adopt again (trame evidence principles.EvidenceSealed adopted --by trame), or to decide otherwise | [Evidence is sealed as its project chooses](principles.md#EvidenceSealed) | trame |  |
| warning | `shipment-awaits` | To ship: The engine is unknown | [Into the main branch](sdlc.md#IntoMain) | trame |  |
| warning | `shipment-awaits` | To ship: The keys our people declare are those GitHub publishes is unknown | [Into the main branch](sdlc.md#IntoMain) | trame |  |
| warning | `shipment-awaits` | To ship: The machine has what Trame needs is unknown | [Into the main branch](sdlc.md#IntoMain) | trame |  |
| warning | `shipment-awaits` | To ship: trame plan runs in the engine is unknown | [Into the main branch](sdlc.md#IntoMain) | trame |  |
| warning | `artifact-stale` | Built from code that has changed since, or by another engine than the one pinned: trame ship builds it again | [The npm workflow](sdlc.md#NpmWorkflow) | trame |  |
| warning | `shipment-awaits` | To ship: The engine is unknown | [On npm](sdlc.md#OnNpm) | trame |  |
| warning | `artifact-stale` | Built from code that has changed since, or by another engine than the one pinned: trame ship builds it again | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | trame |  |
| warning | `shipment-awaits` | To ship: The repository is read from GitHub is unknown | [The repository as decided](sdlc.md#RepositorySet) | trame |  |
| warning | `shipment-awaits` | To ship: The npm workflow is unknown | [The files that run it elsewhere](sdlc.md#RunnersWritten) | trame |  |
| warning | `shipment-awaits` | To ship: The pull requests' workflow is unknown | [The files that run it elsewhere](sdlc.md#RunnersWritten) | trame |  |
| warning | `shipment-awaits` | To ship: The site's workflow is unknown | [The files that run it elsewhere](sdlc.md#RunnersWritten) | trame |  |
| warning | `artifact-not-built` | Not built yet: trame ship builds it | [The repository's site](sdlc.md#SiteFiles) | trame |  |
| warning | `shipment-awaits` | To ship: The repository's site is unknown | [The site on GitHub Pages](sdlc.md#SiteOnPages) | trame |  |
| warning | `artifact-stale` | Built from code that has changed since, or by another engine than the one pinned: trame ship builds it again | [The site's workflow](sdlc.md#SiteWorkflow) | trame |  |
| warning | `artifact-stale` | Built from code that has changed since, or by another engine than the one pinned: trame ship builds it again | [The engine](sdlc.md#TheEngine) | trame |  |

### Owns

| Node | Kind | State |
|---|---|---|
| [Approval of the example's shape, which plays signing in](scenarios.md#ExampleShapeAmendmentApproval) | Approval |  |
| [Approval of the example's entry point guarded by an agent's limit](scenarios.md#GuardedEntryLimitedApproval) | Approval |  |
| [Approval of libs/access's check required on each pull request](sdlc.md#MainBranchAmendment2Approval) | Approval |  |
| [Approval of libs/signatures's check required on each pull request](sdlc.md#MainBranchAmendment3Approval) | Approval |  |
| [Approval of the repository's site on GitHub Pages](sdlc.md#MainBranchAmendmentApproval) | Approval |  |
| [Approval of the npm workflow installing nothing besides](sdlc.md#PoseliaNoLongerListedForNpmApproval) | Approval |  |
| [Approval of the pull requests' workflow installing nothing besides](sdlc.md#PoseliaNoLongerListedForPullRequestsApproval) | Approval |  |
| [Approval of libs/signatures as a project of the repository](sdlc.md#RepositoryProjectsAmendment2Approval) | Approval |  |
| [Approval of libs/npm as a project of the repository](sdlc.md#RepositoryProjectsAmendment3Approval) | Approval |  |
| [Approval of Trame reading Poselia, since replaced](sdlc.md#RepositoryProjectsAmendment4Approval) | Approval |  |
| [Approval of Trame reading examples/staged](sdlc.md#RepositoryProjectsAmendment5Approval) | Approval |  |
| [Approval of libs/access as a project of the repository](sdlc.md#RepositoryProjectsAmendmentApproval) | Approval |  |
| [Approval of the scenarios' application, Trame's own](command-scenarios.md#ScenarioApplicationOwnedApproval) | Approval |  |
| [Approval of the page the scenarios deliver](command-scenarios.md#ScenarioPageOwnedApproval) | Approval |  |
| [Approval of libs/signatures's graph on the site](sdlc.md#SiteOnGitHubAmendment2Approval) | Approval |  |
| [Approval of libs/access's graph on the site](sdlc.md#SiteOnGitHubAmendmentApproval) | Approval |  |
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
| [What a project reads besides its libraries](architecture.md#ProjectsRead) | Port |  |
| [Where readings are kept](architecture.md#ReadingStore) | Port |  |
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
| [An advance that stops, or refuses its candidate](command-scenarios.md#AdvanceStopsOrRefuses) | Scenario | **held** |
| [What an amendment is checked with](command-scenarios.md#AmendmentSamples) | Decision |  |
| [What the example is assembled for](command-scenarios.md#AssemblySamples) | Decision |  |
| [A body is read and checked](command-scenarios.md#BodiesReadAndChecked) | Scenario | **held** |
| [Bodies the reader is given](command-scenarios.md#BodySamples) | Decision |  |
| [What a project publishes, in a scenario](command-scenarios.md#ChosenSamples) | Decision |  |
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
| [A project's packages installed where they lie](command-scenarios.md#PackagesInstalledWhereTheyLie) | Scenario | **held** |
| [The packages upgraded](command-scenarios.md#PackagesUpgraded) | Scenario | **held** |
| [The example's page, as it assembles it](command-scenarios.md#PageAsTheProjectAssemblesIt) | Scenario | **held** |
| [The page delivered](command-scenarios.md#PageDelivered) | Scenario | **held** |
| [A part of a value removed](command-scenarios.md#PartRemoved) | Scenario | **held** |
| [Only the parts a project chooses are published](command-scenarios.md#PartsChosenPublished) | Scenario | **held** |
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
| [Install the packages the project reads](commands.md#Install) | Entry point | **held** |
| [A project's packages installed by the engine, from the graph](commands.md#InstalledByTheEngine) | Architecture decision | **held** |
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
| [trame install, on the command line](conventions.md#InstallCommand) | Standard |  |
| [Installing a project's packages, kept](conventions.md#InstallKept) | Amendment | in force |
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
| [Where the packages a project reads lie](engine.md#PackagesWhereTheyLie) | Function | **held** |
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
| [npm's clean install](packages.md#NpmCleanInstall) | Standard |  |
| [npm](packages.md#NpmLibrary) | Package |  |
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
| [One place for every engine](platform.md#AcrossEngines) | Function | **held** |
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
| [npm on this machine](platform.md#NpmOnThisMachine) | Technical choice | **unknown** |
| [npm's reports](platform.md#NpmReports) | Implementation | **held** |
| [The sources of the origins are chosen](platform.md#OriginsChosen) | Architecture decision | **held** |
| [The origins of the scenarios](platform.md#OriginsOfTheScenarios) | Technical choice | **held** |
| [Packages by their origin](platform.md#PackagesByOrigin) | Implementation | **held** |
| [Each package comes from where its reference says](platform.md#PackagesByTheirOrigin) | Technical choice | **held** |
| [A project reaches Trame from npm](platform.md#ProjectsFromNpm) | Architecture decision | **unknown** |
| [Readings are kept on disk, by the code that reads](platform.md#ReadingsKeptOnDisk) | Technical choice | **held** |
| [Readings kept on disk](platform.md#ReadingsOnDisk) | Implementation | **held** |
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
| [Trame's names on npm](platform.md#TrameNamesOnNpm) | Technical choice | **unknown** |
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
| [A project chooses the parts it publishes](principles.md#PublicationChosen) | Architecture decision | **held** |
| [A reading is kept by the code that reads](principles.md#ReadingsKeptByTheirCode) | Architecture decision | **held** |
| [A part of a value is removed by a removal](principles.md#RemovedByARemoval) | Architecture decision | **held** |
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
| [Generation 165](releases.md#G165) | Release |  |
| [Generation 166](releases.md#G166) | Release |  |
| [Generation 167](releases.md#G167) | Release |  |
| [Generation 168](releases.md#G168) | Release |  |
| [Generation 169](releases.md#G169) | Release |  |
| [Generation 17](releases.md#G17) | Release |  |
| [Generation 170](releases.md#G170) | Release |  |
| [Generation 171](releases.md#G171) | Release |  |
| [Generation 172](releases.md#G172) | Release |  |
| [Generation 173](releases.md#G173) | Release |  |
| [Generation 174](releases.md#G174) | Release |  |
| [Generation 175](releases.md#G175) | Release |  |
| [Generation 176](releases.md#G176) | Release |  |
| [Generation 177](releases.md#G177) | Release |  |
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
| [A name read apart](scenarios.md#NameReadApart) | Decision |  |
| [Another project read apart](scenarios.md#ReadApart) | Scenario | **held** |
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
| [The language's generations, on npm](sdlc.md#GenerationsOfTheLanguage) | Implementation | **unknown** |
| [Trame's generations published from a machine](sdlc.md#GenerationsPublished) | Technical choice | **unknown** |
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
| [How a generation is published on npm](sdlc.md#NpmSettings) | Decision |  |
| [The npm workflow](sdlc.md#NpmWorkflow) | Artefact | **unknown** |
| [One site, made from the graphs](sdlc.md#OneSiteFromTheGraphs) | Architecture decision | **unknown** |
| [On npm](sdlc.md#OnNpm) | Shipment | **unknown** |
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
| [The repository brought onto npm by one command](sdlc.md#PublishedFromTheRoot) | Architecture decision | **unknown** |
| [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | Decision |  |
| [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | Artefact | **unknown** |
| [What a project of Trame's repository reads](sdlc.md#ReadAsTheRepositorySays) | Function | **held** |
| [What a project reads, as the repository says](sdlc.md#ReadsOfTheRepository) | Technical choice | **held** |
| [What a project reads is said once](sdlc.md#ReadsSaidOnce) | Architecture decision | **held** |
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
| [What it states, published](sdlc.md#StatementsPublished) | Obligation |  |
| [The engine](sdlc.md#TheEngine) | Artefact | **unknown** |
| [The engine on npm](sdlc.md#TheEngineOnNpm) | Architecture decision | **unknown** |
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
| warning | `branch-untested` | 2 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: found.reached === undefined \|\| found.ways === undefined (src/code/engine/branch-classes.ts:90, never the way at line 90), !(reached > counts.zero) (src/code/engine/branch-classes.ts:96, never the way at line 96) | [How a branch is classed](branches.md#BranchClassing) | to be assigned |  |
| warning | `branch-untested` | 9 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: s.node === point.node (src/code/commands/add-ons.ts:43, never the way not written), gathered?.deps (src/code/commands/add-ons.ts:45, never the way at line 45), envName === undefined (src/code/commands/add-ons.ts:58, never the way at line 58), e.id === envName (src/code/commands/add-ons.ts:58, never run), envName !== undefined && !named (src/code/commands/add-ons.ts:59, never the way at line 59), named (src/code/commands/add-ons.ts:60, never the way at line 60), !others.every(same) (src/code/commands/add-ons.ts:64, never run), first.chosen[i]?.title (src/code/commands/add-ons.ts:66, never run), !(await run(value)) (src/code/commands/add-ons.ts:74, never run) | [The add-ons of a command the engine keeps](commands.md#AddOns) | to be assigned |  |
| warning | `branch-untested` | 24 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: existsSync(programIn(base)) (src/code/commands/advance.ts:110, never the way at line 110), existsSync(file) (src/code/commands/advance.ts:115, never the way at line 115), existsSync(generations) (src/code/commands/advance.ts:119, never the way at line 119), n === undefined (src/code/commands/advance.ts:121, never the way at line 122), outside (src/code/commands/advance.ts:136, never the way at line 137), existsSync(join(project, file)) (src/code/commands/advance.ts:162, never the way not written), l.startsWith(diff.header) (src/code/commands/advance.ts:177, never the way not written), second === first (src/code/commands/advance.ts:244, never the way at line 244), fixedPoint (src/code/commands/advance.ts:260, never the way at line 260), !sample.length (src/code/commands/advance.ts:272, never the way at line 272), !failing.includes(r) (src/code/commands/advance.ts:285, never the way at line 285), inPlaceRelease?.archive !== undefined (src/code/commands/advance.ts:288, never the way at line 288), failing.length && !canGive (src/code/commands/advance.ts:290, never the way at line 290), imports (src/code/commands/advance.ts:319, never the way at line 319), graphDriver.read?.({ key: file, file }).imports (src/code/commands/advance.ts:331, never the way at line 331), existsSync(dest) (src/code/commands/advance.ts:346, never the way at line 347), deps.engines.of(dest, libraries.map((lib) => lib.path)) (src/code/commands/advance.ts:362, never the way at line 362), lib.version === undefined (src/code/commands/advance.ts:364, never the way at line 364), existsSync(join(root, file)) (src/code/commands/advance.ts:367, never the way not written), !existsSync(archived) (src/code/commands/advance.ts:376, never the way at line 377), existsSync(join(given!, lib.path)) (src/code/commands/advance.ts:405, never run), !existsSync(join(gen, layout.manifest)) (src/code/commands/advance.ts:409, never run), switched.has(r.id) (src/code/commands/advance.ts:431, never the way at line 431), component?.id (src/code/commands/advance.ts:432, never the way at line 432) | [Advance](commands.md#Advance) | to be assigned |  |
| warning | `branch-untested` | 4 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: node === undefined \|\| path === undefined \|\| value === undefined \|\| o.why === undefined \|\| o.by === undefined (src/code/commands/amend.ts:30, never the way at line 30), prepared.heading !== undefined && !prepared.lines.length (src/code/commands/amend.ts:35, never the way at line 35), prepared.refused (src/code/commands/amend.ts:36, never the way at line 36), prepared.awaits !== undefined (src/code/commands/amend.ts:42, never the way at line 42) | [Amend](commands.md#Amend) | to be assigned |  |
| warning | `branch-untested` | 17 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: c.graph.view(n).library === undefined (src/code/commands/amending.ts:58, never the way not written), !target \|\| others.length (src/code/commands/amending.ts:59, never the way at line 59), view.fieldInfo(field)?.changes (src/code/commands/amending.ts:62, never the way at line 62), way === ChangeWay.code (src/code/commands/amending.ts:63, never the way at line 63), way === ChangeWay.stated (src/code/commands/amending.ts:64, never the way at line 64), way === ChangeWay.cited && a.source === undefined (src/code/commands/amending.ts:68, never the way at line 68), current !== undefined && !isHole(current) && typeOf(current) !== typeOf(value) (src/code/commands/amending.ts:80, never the way at line 80), way === ChangeWay.cited && a.source !== undefined (src/code/commands/amending.ts:83, never the way at line 83), taken.has(base + n) (src/code/commands/amending.ts:89, never run), taken.has(base) (src/code/commands/amending.ts:90, never the way at line 90), a.until === undefined (src/code/commands/amending.ts:96, never the way at line 96), from > o.today (src/code/commands/amending.ts:102, never the way at line 102), date === o.today (src/code/commands/amending.ts:103, never the way at line 103), d.node (src/code/commands/amending.ts:110, never the way not written), !info (src/code/commands/amending.ts:117, never the way at line 117), meta(target).id (src/code/commands/amending.ts:122, never the way at line 122), view.owner !== undefined && view.owner !== a.by (src/code/commands/amending.ts:123, never the way at line 123) | [An amendment prepared](commands.md#Amending) | to be assigned |  |
| warning | `branch-untested` | 9 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: !x (src/code/commands/assembler.ts:51, never the way at line 51), x.plan.steps.length === previous.plan.steps.length (src/code/commands/assembler.ts:52, never the way not written), same (src/code/commands/assembler.ts:54, never the way at line 54), errors.length (src/code/commands/assembler.ts:74, never the way at line 75), d.node (src/code/commands/assembler.ts:75, never run), !a (src/code/commands/assembler.ts:80, never the way at line 80), d.node (src/code/commands/assembler.ts:85, never run), d.module !== undefined (src/code/commands/assembler.ts:85, never run), emitErrors.length (src/code/commands/assembler.ts:88, never the way at line 88) | [Assembler](commands.md#Assembler) | to be assigned |  |
| warning | `branch-untested` | 13 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: deps.values.isText(ceiling) (src/code/commands/audit.ts:49, never the way at line 49), ceiling !== undefined && reaches(latest, ceiling) (src/code/commands/audit.ts:57, never run), v (src/code/commands/audit.ts:62, never the way at line 62), v (src/code/commands/audit.ts:62, never the way at line 62), l (src/code/commands/audit.ts:63, never the way at line 63), l (src/code/commands/audit.ts:64, never the way at line 64), p.ceiling !== undefined && reaches(l.latest, p.ceiling) (src/code/commands/audit.ts:64, never run), a.node === b.node && a.source === b.source (src/code/commands/audit.ts:70, never run), deps.reading.existsSync(file) (src/code/commands/audit.ts:71, never the way at line 71), a.at.localeCompare(b.at) (src/code/commands/audit.ts:72, never the way not written), !l (src/code/commands/audit.ts:78, never the way at line 78), p.ceiling !== undefined && reaches(l.latest, p.ceiling) (src/code/commands/audit.ts:78, never run), v (src/code/commands/audit.ts:79, never the way at line 79) | [Audit the packages](commands.md#Audit) | to be assigned |  |
| warning | `branch-untested` | 10 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: !ctx (src/code/commands/command-or-view.ts:68, never the way at line 68), !found (src/code/commands/command-or-view.ts:80, never the way at line 81), !only (src/code/commands/command-or-view.ts:86, never the way at line 86), e.id === o.envName (src/code/commands/command-or-view.ts:87, never the way at line 87), o.envName !== undefined && !named (src/code/commands/command-or-view.ts:88, never the way at line 89), o.envName === undefined && deps.counts.any(others) (src/code/commands/command-or-view.ts:91, never the way at line 92), deps.projectCommands.inTheEngine(ctx.c, assembly) (src/code/commands/command-or-view.ts:116, never the way not written), files.find((f) => !f.launches) (src/code/commands/command-or-view.ts:117, never the way at line 117), files.find((f) => f.launches) (src/code/commands/command-or-view.ts:127, never run), c (src/code/commands/command-or-view.ts:130, never run) | [A command of the project, or a view](commands.md#CommandOrView) | to be assigned |  |
| warning | `branch-untested` | 10 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: errors.length (src/code/commands/deliver.ts:56, never the way at line 56), !name \|\| d.id === name (src/code/commands/deliver.ts:57, never the way at line 57), !deliveries.length (src/code/commands/deliver.ts:58, never the way at line 58), d.field(DeliveryField.target) !== DeliveryTarget.page \|\| !component \|\| !environment (src/code/commands/deliver.ts:65, never the way at line 65), !assembly (src/code/commands/deliver.ts:69, never the way at line 69), emitErrors.length (src/code/commands/deliver.ts:71, never the way at line 71), files.find((f) => !f.launches) (src/code/commands/deliver.ts:78, never the way at line 78), f (src/code/commands/deliver.ts:92, never the way at line 92), isFileBody(b) && s.decl (src/code/commands/deliver.ts:96, never run), values.isObject(x) (src/code/commands/deliver.ts:100, never run) | [Deliver](commands.md#Deliver) | to be assigned |  |
| warning | `branch-untested` | 2 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: ctx (src/code/commands/doctor.ts:48, never the way not written), refused (src/code/commands/doctor.ts:50, never the way at line 51) | [Ask the machine](commands.md#Doctor) | to be assigned |  |
| warning | `branch-untested` | 3 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: Array.isArray(found) (src/code/commands/bringing.ts:40, never the way at line 40), reading.existsSync(file) (src/code/commands/bringing.ts:42, never the way at line 42), values.isText(e.seal) (src/code/commands/bringing.ts:48, never the way not written) | [Evidence brought back](commands.md#EvidenceBringing) | to be assigned |  |
| warning | `branch-untested` | 25 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: verdict !== line.passed && verdict !== line.failed && verdict !== line.adopted (src/code/commands/giving.ts:57, never the way at line 57), !target (src/code/commands/giving.ts:59, never the way at line 59), verdict === line.failed (src/code/commands/giving.ts:64, never the way at line 64), asked.note === undefined (src/code/commands/giving.ts:65, never the way at line 65), asked.url === undefined (src/code/commands/giving.ts:65, never the way at line 65), !role (src/code/commands/giving.ts:75, never the way at line 75), Array.isArray(people) (src/code/commands/giving.ts:77, never the way at line 77), Array.isArray(declared) (src/code/commands/giving.ts:81, never the way at line 81), d.agent === by (src/code/commands/giving.ts:82, never the way not written), !mine.length (src/code/commands/giving.ts:83, never the way at line 83), values.isText(d.until) (src/code/commands/giving.ts:84, never the way not written), role.field(RoleField.notAuthor) === true && (principal === author \|\| by === author) (src/code/commands/giving.ts:88, never the way at line 88), subject.kind === KindName.dataset (src/code/commands/giving.ts:93, never run), subject.result<{ reviews?: Row[] }>()?.reviews (src/code/commands/giving.ts:94, never run), (asked.subject === undefined \|\| r.row === asked.subject) (src/code/commands/giving.ts:95, never run), !rows.length (src/code/commands/giving.ts:96, never run), r.language === undefined (src/code/commands/giving.ts:98, never run), team !== undefined (src/code/commands/giving.ts:110, never the way not written), target.kind !== KindName.adr \|\| !out(comp, target, AdrEdge.adopts).length (src/code/commands/giving.ts:115, never the way at line 115), target.kind === KindName.check (src/code/commands/giving.ts:120, never the way not written), fingerprint === undefined (src/code/commands/giving.ts:123, never the way at line 123), target.kind === KindName.review (src/code/commands/giving.ts:126, never run), target.kind === KindName.artifact (src/code/commands/giving.ts:135, never run), asked.url === undefined (src/code/commands/giving.ts:136, never run), e instanceof Refused (src/code/commands/giving.ts:141, never the way not written) | [Evidence given](commands.md#EvidenceGiving) | to be assigned |  |
| warning | `branch-untested` | 5 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: values.isText(handle) (src/code/commands/sealing.ts:34, never the way at line 34), Array.isArray(keys) (src/code/commands/sealing.ts:34, never the way at line 34), e.seal !== undefined (src/code/commands/sealing.ts:49, never the way at line 49), keys.get(by) (src/code/commands/sealing.ts:51, never the way at line 51), sealed (src/code/commands/sealing.ts:55, never the way not written) | [How the evidence a command writes is sealed](commands.md#EvidenceSealing) | to be assigned |  |
| warning | `branch-untested` | 5 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: o && ts.isObjectLiteralExpression(o) (src/code/commands/example-rewriting.ts:33, never the way at line 35), ts.isPropertyAssignment(p) (src/code/commands/example-rewriting.ts:34, never the way not written), examples && ts.isArrayLiteralExpression(examples) (src/code/commands/example-rewriting.ts:46, never the way at line 46), !joint \|\| !ts.isStringLiteral(joint) (src/code/commands/example-rewriting.ts:59, never the way at line 59), first (src/code/commands/example-rewriting.ts:61, never the way at line 61) | [Rewriting an example](commands.md#ExampleRewriting) | to be assigned |  |
| warning | `branch-untested` | 8 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: v.result<Judged[]>() (src/code/commands/examples.ts:44, never run), r.held (src/code/commands/examples.ts:44, never run), counts.isEmpty(unmet) (src/code/commands/examples.ts:45, never the way not written), r.error (src/code/commands/examples.ts:50, never run), !o.accept (src/code/commands/examples.ts:52, never run), r.error !== undefined \|\| !v.decl (src/code/commands/examples.ts:60, never run), texts.get(file) (src/code/commands/examples.ts:62, never run), again === undefined (src/code/commands/examples.ts:63, never run) | [Examples](commands.md#Examples) | to be assigned |  |
| warning | `branch-untested` | 7 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: asked !== undefined (src/code/commands/help.ts:37, never the way at line 39), !one (src/code/commands/help.ts:40, never run), trigger.arguments (src/code/commands/help.ts:46, never run), trigger.options (src/code/commands/help.ts:50, never run), args.length (src/code/commands/help.ts:52, never run), trigger.options?.length (src/code/commands/help.ts:57, never run), replaced.length (src/code/commands/help.ts:71, never the way not written) | [Help](commands.md#Help) | to be assigned |  |
| warning | `branch-untested` | 13 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: deps.values.isText(configuration.title) (src/code/commands/init.ts:103, never the way at line 103), !title \|\| !owner (src/code/commands/init.ts:105, never the way at line 105), held?.from === undefined (src/code/commands/init.ts:121, never the way at line 121), held?.from !== undefined (src/code/commands/init.ts:134, never run), lib.version === undefined \|\| lib.home === lib.root (src/code/commands/init.ts:145, never the way at line 145), lib.version === undefined (src/code/commands/init.ts:145, never the way at line 145), held?.from === undefined (src/code/commands/init.ts:152, never the way at line 152), held?.version (src/code/commands/init.ts:158, never the way not written), lib.version (src/code/commands/init.ts:163, never the way at line 163), refused (src/code/commands/init.ts:208, never the way at line 208), refused !== undefined (src/code/commands/init.ts:214, never the way not written), code (src/code/commands/init.ts:227, never the way at line 227), repairsFailed (src/code/commands/init.ts:230, never the way at line 230) | [Start a project](commands.md#Init) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: (await installs.restore(dir)) !== exitStatus.success (src/code/commands/install.ts:38, never the way at line 39) | [Install the packages the project reads](commands.md#Install) | to be assigned |  |
| warning | `branch-untested` | 38 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: head(reports)?.samples (src/code/commands/preparation.ts:210, never the way at line 210), !r.failures.length (src/code/commands/preparation.ts:212, never the way not written), o.command === line.payload (src/code/commands/preparation.ts:228, never the way at line 228), imports.length \|\| kindsRefused.length \|\| viewsRefused.length (src/code/commands/preparation.ts:247, never the way at line 248), kindsRefused.length (src/code/commands/preparation.ts:253, never run), read.typeErrors.length (src/code/commands/preparation.ts:258, never the way at line 258), read.quantityErrors (src/code/commands/preparation.ts:259, never the way at line 259), mixed.length (src/code/commands/preparation.ts:260, never the way at line 260), read.textAsCode (src/code/commands/preparation.ts:261, never the way at line 261), madeOfText.length (src/code/commands/preparation.ts:262, never the way at line 262), read.forgedCommands (src/code/commands/preparation.ts:263, never the way at line 263), forged.length (src/code/commands/preparation.ts:264, never the way at line 264), !read (src/code/commands/preparation.ts:274, never the way at line 274), !read (src/code/commands/preparation.ts:286, never the way at line 286), !read (src/code/commands/preparation.ts:306, never the way at line 306), c.measured (src/code/commands/preparation.ts:308, never the way at line 308), arg (src/code/commands/preparation.ts:341, never the way at line 341), !node (src/code/commands/preparation.ts:342, never the way not written), def.applies && !def.applies(node, comp) (src/code/commands/preparation.ts:343, never run), !arg \|\| !comp.modules().some((m) => m.id === arg) (src/code/commands/preparation.ts:346, never run), compiling (src/code/commands/preparation.ts:363, never the way not written), title === undefined (src/code/commands/preparation.ts:376, never the way at line 376), failures.length (src/code/commands/preparation.ts:379, never the way at line 379), own === undefined (src/code/commands/preparation.ts:391, never the way at line 391), elsewhere?.compiling (src/code/commands/preparation.ts:396, never the way not written), acts.amend === undefined (src/code/commands/preparation.ts:399, never the way at line 399), acts.evidence === undefined (src/code/commands/preparation.ts:400, never the way at line 400), acts.bringBack === undefined (src/code/commands/preparation.ts:401, never the way at line 401), acts.recordMeasure === undefined (src/code/commands/preparation.ts:402, never the way at line 402), compiling === undefined (src/code/commands/preparation.ts:416, never the way at line 416), deps.paths.basename(compiling.root) === name (src/code/commands/preparation.ts:417, never the way at line 417), led === undefined (src/code/commands/preparation.ts:418, never the way at line 418), !read (src/code/commands/preparation.ts:434, never the way at line 434), compiling (src/code/commands/preparation.ts:440, never the way not written), prepared?.page (src/code/commands/preparation.ts:455, never run), c.published (src/code/commands/preparation.ts:470, never the way not written), failures.length (src/code/commands/preparation.ts:486, never the way at line 486), located.has(v.ref) (src/code/commands/preparation.ts:500, never the way at line 500) | [Preparation](commands.md#Preparation) | to be assigned |  |
| warning | `branch-untested` | 3 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: gives.refused !== undefined (src/code/commands/acts.ts:47, never run), brings.refused !== undefined (src/code/commands/acts.ts:55, never run), brings.entries.length (src/code/commands/acts.ts:56, never run) | [What a person may do to a project, through the API](commands.md#ProjectActs) | to be assigned |  |
| warning | `branch-untested` | 4 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: deps.counts.any(environments) (src/code/commands/project-commands.ts:61, never the way at line 61), first (src/code/commands/project-commands.ts:74, never the way not written), !first \|\| name === undefined (src/code/commands/project-commands.ts:75, never the way at line 75), same.length > deps.counts.one (src/code/commands/project-commands.ts:99, never the way at line 100) | [The project's commands](commands.md#ProjectCommands) | to be assigned |  |
| warning | `branch-untested` | 6 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: ctx.comp.node(program.component).first() !== undefined (src/code/page/project-page.ts:41, never the way at line 43), ctx.comp.all(KindName.component).nodes().find((c) => c.library === undefined && program.component.endsWith(deps.references.library + c.ref))?.ref (src/code/page/project-page.ts:43, never run), c.library === undefined (src/code/page/project-page.ts:43, never run), errors.length (src/code/page/project-page.ts:49, never the way at line 49), files.find((f) => !f.launches) (src/code/page/project-page.ts:53, never the way at line 53), found.errors.length (src/code/page/project-page.ts:65, never the way at line 65) | [The project's page](commands.md#ProjectPage) | to be assigned |  |
| warning | `branch-untested` | 2 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: file && text !== undefined (src/code/commands/publish.ts:40, never the way not written), migrated.length (src/code/commands/publish.ts:41, never the way at line 41) | [Publish](commands.md#Publish) | to be assigned |  |
| warning | `branch-untested` | 6 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: o.by === undefined (src/code/commands/evidence.ts:35, never the way at line 35), verdict !== line.passed && verdict !== line.failed && verdict !== line.adopted (src/code/commands/evidence.ts:36, never the way at line 36), o.subject === undefined (src/code/commands/evidence.ts:40, never the way at line 40), o.language === undefined (src/code/commands/evidence.ts:41, never the way at line 41), o.note === undefined (src/code/commands/evidence.ts:41, never the way at line 41), o.url === undefined (src/code/commands/evidence.ts:41, never the way at line 41) | [Record evidence](commands.md#RecordEvidence) | to be assigned |  |
| warning | `branch-untested` | 4 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: r.from === undefined (src/code/commands/references.ts:46, never the way at line 46), r.at === undefined (src/code/commands/references.ts:47, never the way at line 47), served === undefined (src/code/commands/references.ts:48, never the way at line 48), served === undefined (src/code/commands/references.ts:61, never the way at line 61) | [A module of references](commands.md#ReferencesModule) | to be assigned |  |
| warning | `branch-untested` | 4 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: !o.args.length (src/code/commands/registry.ts:35, never the way not written), own?.isSymbolicLink() (src/code/commands/registry.ts:44, never the way at line 44), !existsSync(source) (src/code/commands/registry.ts:45, never the way at line 45), o.args.length \|\| !existsSync(releases) (src/code/commands/registry.ts:53, never the way not written) | [Fill the registry](commands.md#Registry) | to be assigned |  |
| warning | `branch-untested` | 16 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: !version \|\| !what (src/code/commands/release.ts:82, never the way at line 82), existsSync(dest) (src/code/commands/release.ts:96, never the way at line 97), shipsVersion (src/code/commands/release.ts:108, never the way at line 108), Array.isArray(leaves) (src/code/commands/release.ts:110, never the way at line 110), graphDriver.read?.({ key: join(sourceDir, f), file: join(sourceDir, f) }).imports (src/code/commands/release.ts:114, never the way at line 114), deps.counts.any(reaching) (src/code/commands/release.ts:118, never the way at line 118), shipsVersion (src/code/commands/release.ts:120, never the way not written), o.by === undefined (src/code/commands/release.ts:121, never the way at line 121), shipped.status !== deps.exitStatus.success (src/code/commands/release.ts:123, never the way at line 123), path === dir (src/code/commands/release.ts:134, never the way not written), path.startsWith(specifiers.parent) (src/code/commands/release.ts:137, never run), graphDriver.read?.({ key: original, file: original }).imports (src/code/commands/release.ts:142, never the way at line 142), v.owner (src/code/commands/release.ts:161, never the way at line 161), y - x (src/code/commands/release.ts:162, never run), deps.counts.any(goals) (src/code/commands/release.ts:167, never the way at line 167), path.startsWith(specifiers.parent) (src/code/commands/release.ts:172, never the way at line 172) | [Release a version](commands.md#Release) | to be assigned |  |
| warning | `branch-untested` | 5 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: name === undefined (src/code/commands/render-view.ts:29, never the way at line 29), answer.refused !== undefined (src/code/commands/render-view.ts:32, never the way at line 32), o.format === undefined (src/code/commands/render-view.ts:34, never the way at line 34), !format (src/code/commands/render-view.ts:35, never the way at line 35), o.format === undefined (src/code/commands/render-view.ts:35, never run) | [Render a view](commands.md#RenderView) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: c (src/code/commands/run.ts:21, never the way at line 21) | [Run a component](commands.md#Run) | to be assigned |  |
| warning | `branch-untested` | 53 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: by === undefined (src/code/commands/ship.ts:94, never the way at line 94), !found (src/code/commands/ship.ts:98, never the way at line 98), o.for === undefined (src/code/commands/ship.ts:102, never the way at line 102), pipeline.errors.length (src/code/commands/ship.ts:119, never the way at line 119), o.for !== undefined (src/code/commands/ship.ts:124, never the way at line 125), !role (src/code/commands/ship.ts:127, never run), Array.isArray(people) (src/code/commands/ship.ts:129, never run), !listed.includes(o.for) (src/code/commands/ship.ts:130, never run), Array.isArray(declared) (src/code/commands/ship.ts:132, never run), d.agent === by && d.for === o.for && deps.values.isText(d.until) (src/code/commands/ship.ts:133, never run), !inForce.length (src/code/commands/ship.ts:134, never run), stepsOf(p, PipelineStage.prove).find((s) => s.origin?.foundations)?.origin?.foundations?.problems (src/code/commands/ship.ts:140, never the way at line 140), foundations(pipeline) > zero (src/code/commands/ship.ts:141, never the way at line 141), !where (src/code/commands/ship.ts:151, never the way at line 151), !assembly (src/code/commands/ship.ts:156, never the way at line 156), emitErrors.length (src/code/commands/ship.ts:158, never the way at line 158), files.find((f) => f.launches) (src/code/commands/ship.ts:164, never the way at line 164), files.find((f) => !f.launches) (src/code/commands/ship.ts:165, never the way at line 165), !component (src/code/commands/ship.ts:182, never the way at line 182), trigger?.type === TriggerType.command (src/code/commands/ship.ts:184, never the way at line 184), made.inTheEngine (src/code/commands/ship.ts:188, never the way not written), code (src/code/commands/ship.ts:197, never run), deps.values.isText(code) (src/code/commands/ship.ts:203, never the way at line 203), fingerprint === undefined \|\| fingerprint !== deps.sequences.last(last) (src/code/commands/ship.ts:216, never the way not written), producer?.kind === KindName.component (src/code/commands/ship.ts:223, never the way at line 223), head(out(step.node, EdgeName.environment)) (src/code/commands/ship.ts:223, never run), producer?.kind === KindName.entry (src/code/commands/ship.ts:224, never the way at line 225), code !== exitStatus.success (src/code/commands/ship.ts:226, never run), !runs (src/code/commands/ship.ts:231, never the way at line 231), settings (src/code/commands/ship.ts:233, never the way at line 233), then.length (src/code/commands/ship.ts:239, never the way at line 239), settings (src/code/commands/ship.ts:239, never the way at line 239), language (src/code/commands/ship.ts:243, never the way not written), errors.length (src/code/commands/ship.ts:247, never the way at line 247), producer?.kind === KindName.component && sdlc.built(path) !== undefined (src/code/commands/ship.ts:253, never the way at line 254), fingerprint === undefined (src/code/commands/ship.ts:256, never the way at line 256), command === line.init && o.by !== undefined (src/code/commands/ship.ts:271, never the way at line 271), environment (src/code/commands/ship.ts:271, never the way at line 271), code (src/code/commands/ship.ts:275, never the way at line 275), step.on (src/code/commands/ship.ts:280, never the way at line 280), passed (src/code/commands/ship.ts:282, never the way at line 282), s.standing ?? s.node.status (src/code/commands/ship.ts:295, never the way at line 295), shipment.result<{ gaps?: readonly { node: string; obligation: string; weight?: string }[] }>()?.gaps (src/code/commands/ship.ts:297, never the way at line 297), foundations(proven) > zero (src/code/commands/ship.ts:299, never the way at line 299), !deps.holds(obligations.map(statusOf)) \|\| blocking.length (src/code/commands/ship.ts:300, never the way at line 301), comp.node(ref).first()?.title (src/code/commands/ship.ts:302, never run), o.promote === undefined (src/code/commands/ship.ts:320, never the way at line 320), o.accept (src/code/commands/ship.ts:320, never the way at line 320), code !== exitStatus.success (src/code/commands/ship.ts:325, never the way at line 326), v.kind === KindName.review (src/code/commands/ship.ts:335, never the way at line 335), v.kind === KindName.scenario (src/code/commands/ship.ts:344, never the way at line 344), shipment.result<{ reached?: readonly string[] }>()?.reached (src/code/commands/ship.ts:358, never the way at line 358), deployedAs === undefined (src/code/commands/ship.ts:361, never the way at line 361) | [Ship](commands.md#Ship) | to be assigned |  |
| warning | `branch-untested` | 21 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: v.library === undefined (src/code/commands/taking.ts:85, never run), g (src/code/commands/taking.ts:86, never the way at line 86), g (src/code/commands/taking.ts:87, never the way at line 87), g (src/code/commands/taking.ts:88, never the way at line 88), g (src/code/commands/taking.ts:96, never the way at line 96), g (src/code/commands/taking.ts:115, never the way at line 115), what.libraries.includes(lib.name) && !referenced.has(lib.name) (src/code/commands/taking.ts:120, never the way at line 120), counts.any(packages) (src/code/commands/taking.ts:121, never the way at line 121), g (src/code/commands/taking.ts:125, never the way at line 125), language (src/code/commands/taking.ts:125, never run), language === undefined (src/code/commands/taking.ts:127, never the way at line 127), goal === undefined (src/code/commands/taking.ts:128, never the way at line 128), c.found?.id (src/code/commands/taking.ts:144, never the way not written), counts.any(declared) (src/code/commands/taking.ts:150, never the way at line 150), served !== undefined (src/code/commands/taking.ts:151, never the way at line 151), lib.version (src/code/commands/taking.ts:156, never run), deps.values.isText(origin) (src/code/commands/taking.ts:158, never run), placed (src/code/commands/taking.ts:158, never run), served === undefined (src/code/commands/taking.ts:175, never the way at line 175), counts.any(missing) && deps.reading.existsSync(configuration) (src/code/commands/taking.ts:186, never the way at line 187), config.libraries (src/code/commands/taking.ts:188, never run) | [What a project takes, written](commands.md#Taking) | to be assigned |  |
| warning | `branch-untested` | 3 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: failed.length \|\| imports.length (src/code/commands/test-kinds.ts:43, never the way at line 43), mine.length (src/code/commands/test-kinds.ts:51, never the way at line 51), viewFailures.length (src/code/commands/test-kinds.ts:53, never the way at line 53) | [Test the laws](commands.md#TestKinds) | to be assigned |  |
| warning | `branch-untested` | 11 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: deps.values.isText(x) (src/code/commands/upgrade.ts:48, never the way at line 48), !o.args.length (src/code/commands/upgrade.ts:52, never the way at line 52), current === undefined \|\| !decl (src/code/commands/upgrade.ts:59, never the way at line 59), c.graph.packageVersions?.(v.ref) (src/code/commands/upgrade.ts:60, never the way at line 60), newest === undefined (src/code/commands/upgrade.ts:63, never the way not written), at === undefined (src/code/commands/upgrade.ts:66, never run), edits.get(file) (src/code/commands/upgrade.ts:68, never the way at line 68), at !== undefined && before !== undefined (src/code/commands/upgrade.ts:70, never the way at line 70), v.decl && join(o.root, v.decl.file) === file (src/code/commands/upgrade.ts:84, never run), starts.find((l) => l > e.line) (src/code/commands/upgrade.ts:87, never run), code (src/code/commands/upgrade.ts:102, never run) | [Upgrade](commands.md#Upgrade) | to be assigned |  |
| warning | `branch-untested` | 15 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: deps.reading.existsSync(file) (src/code/commands/manifest.ts:74, never the way at line 74), dirs.name !== undefined (src/code/commands/manifest.ts:94, never the way not written), deps.project.isHome(o.root) (src/code/commands/manifest.ts:100, never the way at line 100), dirs.engine (src/code/commands/manifest.ts:100, never the way at line 100), !relative(o.root, path).startsWith(specifiers.parent) (src/code/commands/manifest.ts:114, never the way at line 114), deps.project.isHome(o.root) (src/code/commands/manifest.ts:116, never the way at line 116), code (src/code/commands/manifest.ts:138, never the way at line 138), deps.counts.any(references) (src/code/commands/manifest.ts:152, never the way not written), atPath === undefined (src/code/commands/manifest.ts:165, never the way at line 165), engine === undefined (src/code/commands/manifest.ts:170, never the way at line 170), as === undefined (src/code/commands/manifest.ts:187, never the way at line 187), deps.reading.existsSync(lockfile) (src/code/commands/manifest.ts:196, never the way at line 198), locked (src/code/commands/manifest.ts:200, never the way at line 200), installed !== deps.exitStatus.success (src/code/commands/manifest.ts:203, never run), installed === deps.exitStatus.success (src/code/commands/manifest.ts:204, never run) | [Write the manifest](commands.md#WriteManifest) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: path === undefined (src/code/delivery/names-led.ts:15, never the way at line 15) | [The names a bundle is led by](delivery.md#NamesLed) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: kept (src/doctor.ts:136, never the way not written) | [A run is kept, and given back until a file it read changes](doctor.md#RunsAnswer) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: trees.files(copy).includes(probe.file) (src/doctor.ts:97, never the way not written) | [A directory copied is the same as the original](doctor.md#TreesAnswer) | to be assigned |  |
| warning | `branch-untested` | 21 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: (proto === Object.prototype \|\| proto === null) (src/code/engine/assembly.ts:138, never the way not written), kind (src/code/engine/assembly.ts:144, never the way at line 144), step.constants (src/code/engine/assembly.ts:156, never the way at line 156), meta(n).def.claims?.(g.self(n) as never, g) (src/code/engine/assembly.ts:164, never the way at line 164), !component (src/code/engine/assembly.ts:174, never the way at line 174), !env (src/code/engine/assembly.ts:175, never the way at line 175), v.kind === KindName.entry (src/code/engine/assembly.ts:188, never the way not written), values.isObject(x) (src/code/engine/assembly.ts:194, never the way at line 194), known && isNode(rule) (src/code/engine/assembly.ts:196, never the way at line 196), !def.provide (src/code/engine/assembly.ts:213, never the way at line 214), v.amendedBy.length (src/code/engine/assembly.ts:234, never the way at line 234), e.name !== EdgeName.uses \|\| frozenData.has(e.other.node) (src/code/engine/assembly.ts:247, never the way not written), read.amendedBy.length (src/code/engine/assembly.ts:250, never run), json !== undefined (src/code/engine/assembly.ts:273, never the way not written), meta(env).id (src/code/engine/assembly.ts:297, never the way at line 297), fixed.length (src/code/engine/assembly.ts:318, never the way at line 318), read.length (src/code/engine/assembly.ts:321, never the way at line 321), refused.length (src/code/engine/assembly.ts:329, never the way at line 329), !program?.emitProgram (src/code/engine/assembly.ts:334, never the way at line 334), meta(a.component).id (src/code/engine/assembly.ts:337, never the way at line 337), byLanguage.get(p.language) (src/code/engine/assembly.ts:342, never the way not written) | [Assembly](engine.md#Assembly) | to be assigned |  |
| warning | `branch-untested` | 44 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: b.order (src/code/engine/compilation-api.ts:61, never the way at line 61), d.code === undefined (src/code/engine/compilation-api.ts:73, never the way at line 73), d.raisedFrom === undefined (src/code/engine/compilation-api.ts:73, never the way at line 73), v.decl (src/code/engine/compilation-api.ts:85, never the way at line 85), o.views (src/code/engine/compilation-api.ts:91, never the way at line 91), a.order (src/code/engine/compilation-api.ts:92, never the way at line 92), b.order (src/code/engine/compilation-api.ts:92, never the way at line 92), a.order (src/code/engine/compilation-api.ts:93, never run), b.order (src/code/engine/compilation-api.ts:93, never run), !q (src/code/engine/compilation-api.ts:98, never the way at line 98), values.isFunction(raw) (src/code/engine/compilation-api.ts:115, never the way at line 115), x.path (src/code/engine/compilation-api.ts:127, never the way at line 127), !x.path (src/code/engine/compilation-api.ts:128, never the way at line 128), y.target === x.target && y.claimants.includes(x.by) (src/code/engine/compilation-api.ts:132, never the way not written), !r (src/code/engine/compilation-api.ts:133, never the way at line 133), r.outcome === ResolutionOutcome.contested (src/code/engine/compilation-api.ts:136, never the way at line 136), several(r.claimants) (src/code/engine/compilation-api.ts:137, never the way at line 137), replacedBy (src/code/engine/compilation-api.ts:138, never the way at line 138), e instanceof Hole (src/code/engine/compilation-api.ts:148, never run), c.moduleTitle.get(id) (src/code/engine/compilation-api.ts:160, never the way at line 160), c.moduleTitle.get(id) (src/code/engine/compilation-api.ts:166, never the way at line 166), o.lockIssues (src/code/engine/compilation-api.ts:182, never the way at line 182), byLocation(a.by, b.by) (src/code/engine/compilation-api.ts:190, never the way at line 190), several(r.claimants) (src/code/engine/compilation-api.ts:193, never the way not written), i.code === undefined (src/code/engine/compilation-api.ts:203, never the way at line 203), i.raisedFrom === undefined (src/code/engine/compilation-api.ts:203, never the way at line 203), c?.refines (src/code/engine/compilation-api.ts:221, never the way at line 222), rows.length (src/code/engine/compilation-api.ts:226, never the way not written), f.stage (src/code/engine/compilation-api.ts:248, never the way at line 248), f.label (src/code/engine/compilation-api.ts:257, never the way at line 257), JSON.stringify(raw) (src/code/engine/compilation-api.ts:277, never the way at line 277), f.label (src/code/engine/compilation-api.ts:280, never the way at line 280), v.library !== undefined (src/code/engine/compilation-api.ts:285, never the way at line 285), Array.isArray(people) (src/code/engine/compilation-api.ts:290, never the way at line 290), team === undefined (src/code/engine/compilation-api.ts:294, never the way at line 294), v.kind === KindName.review (src/code/engine/compilation-api.ts:303, never the way at line 304), !cur.targets.some((t) => t.ref === target.ref) (src/code/engine/compilation-api.ts:319, never the way not written), v.decl (src/code/engine/compilation-api.ts:328, never the way at line 328), repealed (src/code/engine/compilation-api.ts:331, never the way at line 331), s (src/code/engine/compilation-api.ts:374, never the way not written), v.repealedBy (src/code/engine/compilation-api.ts:383, never the way at line 383), f.label (src/code/engine/compilation-api.ts:387, never the way at line 387), f.role (src/code/engine/compilation-api.ts:387, never the way at line 387), !v (src/code/engine/compilation-api.ts:397, never run) | [Compilation API](engine.md#CompilationApi) | to be assigned |  |
| warning | `branch-untested` | 116 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: existsSync(dir) (src/code/engine/compiler.ts:295, never the way at line 300), lock.packages (src/code/engine/compiler.ts:321, never the way at line 321), Array.isArray(declared) (src/code/engine/compiler.ts:334, never the way at line 334), agent (src/code/engine/compiler.ts:350, never run), e instanceof Error (src/code/engine/compiler.ts:379, never run), byRef(a.by, b.by) (src/code/engine/compiler.ts:389, never the way at line 389), q !== p && overlaps(q, p) (src/code/engine/compiler.ts:395, never the way at line 395), dirs.name === undefined (src/code/engine/compiler.ts:417, never the way at line 417), i (src/code/engine/compiler.ts:445, never the way not written), !relative(root, dir).startsWith(deps.specifiers.parent) (src/code/engine/compiler.ts:492, never the way at line 492), found.get(file) (src/code/engine/compiler.ts:506, never run), info (src/code/engine/compiler.ts:540, never the way at line 540), existsSync(file) (src/code/engine/compiler.ts:542, never the way at line 542), values.isText(entry) (src/code/engine/compiler.ts:598, never the way at line 598), was === undefined (src/code/engine/compiler.ts:600, never the way at line 600), !info (src/code/engine/compiler.ts:617, never the way at line 617), infos.get(n)?.title ?? meta(n).id (src/code/engine/compiler.ts:645, never the way at line 645), !driver?.literals (src/code/engine/compiler.ts:650, never the way at line 650), owners.get(key) (src/code/engine/compiler.ts:652, never the way at line 652), i.declaredBy (src/code/engine/compiler.ts:655, never the way at line 655), name === undefined (src/code/engine/compiler.ts:672, never the way at line 672), meta(n).data[PackageField.installedAs] (src/code/engine/compiler.ts:677, never the way not written), r.global === undefined (src/code/engine/compiler.ts:687, never the way at line 687), platform.globalObjects.includes(r.global) (src/code/engine/compiler.ts:689, never the way at line 689), r.member === undefined (src/code/engine/compiler.ts:689, never run), r.member === undefined (src/code/engine/compiler.ts:690, never the way at line 690), l.reaches (src/code/engine/compiler.ts:694, never the way at line 694), infos.get(n)?.title ?? meta(n).id (src/code/engine/compiler.ts:723, never the way at line 723), check && !spec.optional && isEmpty(targets) && spec.mode === EdgeMode.one (src/code/engine/compiler.ts:739, never the way at line 740), !isNode(t) (src/code/engine/compiler.ts:743, never the way at line 743), !spec.targets.includes(tk) && !spec.targets.includes(AnyTarget) (src/code/engine/compiler.ts:747, never the way at line 748), !meta(t).id (src/code/engine/compiler.ts:750, never the way at line 750), isOwnCode(t) (src/code/engine/compiler.ts:760, never the way at line 760), !isNode(t) (src/code/engine/compiler.ts:761, never the way at line 762), check (src/code/engine/compiler.ts:762, never run), f.stage (src/code/engine/compiler.ts:767, never the way at line 767), check && !meta(t).id (src/code/engine/compiler.ts:769, never the way at line 769), check && r.prop && def.fields[r.prop]?.type === FieldType.body (src/code/engine/compiler.ts:778, never the way at line 779), r.error instanceof Hole (src/code/engine/compiler.ts:804, never the way at line 804), r.error (src/code/engine/compiler.ts:805, never the way at line 805), r.error (src/code/engine/compiler.ts:816, never the way at line 817), !(r.error instanceof Hole) (src/code/engine/compiler.ts:817, never run), r.value (src/code/engine/compiler.ts:820, never the way at line 820), !c.target (src/code/engine/compiler.ts:821, never the way at line 821), !nodes.includes(target) (src/code/engine/compiler.ts:823, never the way at line 824), c.value !== REMOVE (src/code/engine/compiler.ts:829, never the way at line 830), !(first in tdef.fields) && !(first in tdef.edges) (src/code/engine/compiler.ts:835, never the way at line 836), arbiter (src/code/engine/compiler.ts:871, never run), r.kind === ResolutionKind.apply (src/code/engine/compiler.ts:899, never the way at line 901), r.replaced (src/code/engine/compiler.ts:900, never the way at line 900), tm.base (src/code/engine/compiler.ts:934, never the way not written), type === FieldType.fn && values.isFunction(value) (src/code/engine/compiler.ts:938, never the way at line 939), isHole(previous) (src/code/engine/compiler.ts:939, never run), tm.amendedBy (src/code/engine/compiler.ts:949, never the way not written), l.branches (src/code/engine/compiler.ts:1053, never the way at line 1053), b.reached (src/code/engine/compiler.ts:1056, never the way at line 1056), b.ways (src/code/engine/compiler.ts:1056, never the way at line 1056), blocked.get(hole.key) (src/code/engine/compiler.ts:1081, never run), byKey.get(k) (src/code/engine/compiler.ts:1083, never run), !(e instanceof Hole) (src/code/engine/compiler.ts:1099, never run), x (src/code/engine/compiler.ts:1110, never the way at line 1110), own.get(n) (src/code/engine/compiler.ts:1118, never run), visiting.has(n) (src/code/engine/compiler.ts:1127, never the way at line 1127), own.get(n) (src/code/engine/compiler.ts:1143, never the way at line 1143), !members (src/code/engine/compiler.ts:1152, never the way at line 1152), !v \|\| !values.isObject(v) \|\| isHole(v) (src/code/engine/compiler.ts:1162, never the way at line 1163), f.label (src/code/engine/compiler.ts:1163, never run), c && values.isObject(c) (src/code/engine/compiler.ts:1168, never the way at line 1168), c && values.isObject(c) (src/code/engine/compiler.ts:1169, never the way at line 1169), (!values.isText(value) && !values.isNumber(value)) \|\| !values.isText(meaning) \|\| !meaning.trim() (src/code/engine/compiler.ts:1170, never the way at line 1171), params.has(name) (src/code/engine/compiler.ts:1173, never the way at line 1173), c && values.isObject(c) (src/code/engine/compiler.ts:1175, never the way at line 1175), refined && constantsOf(refined.node)[refined.name] !== value (src/code/engine/compiler.ts:1176, never the way at line 1177), meta(refined.node).id (src/code/engine/compiler.ts:1177, never run), values.isObject(c) && values.isText((c as Constant).value) (src/code/engine/compiler.ts:1196, never the way at line 1196), values.isObject(data[LanguageField.answers]) (src/code/engine/compiler.ts:1198, never the way at line 1198), driver.description.answers (src/code/engine/compiler.ts:1198, never the way at line 1198), deps.answeredByQueries[check as BodyCheck] (src/code/engine/compiler.ts:1209, never the way at line 1209), captured === undefined \|\| isEmpty(needed) \|\| needed.some((name) => captured.has(name)) (src/code/engine/compiler.ts:1210, never the way at line 1210), way === CheckAnswer.analysis (src/code/engine/compiler.ts:1212, never the way not written), deps.analyses[description.tag]?.includes(check as BodyCheck) (src/code/engine/compiler.ts:1212, never the way at line 1212), !everyCheck.includes(check) (src/code/engine/compiler.ts:1217, never the way at line 1217), why === undefined (src/code/engine/compiler.ts:1219, never the way at line 1220), node (src/code/engine/compiler.ts:1220, never run), isNode(s) (src/code/engine/compiler.ts:1245, never the way at line 1245), passed.get(p) (src/code/engine/compiler.ts:1259, never the way at line 1259), f.stage (src/code/engine/compiler.ts:1283, never the way at line 1283), info (src/code/engine/compiler.ts:1284, never the way not written), f.stage (src/code/engine/compiler.ts:1290, never the way at line 1290), !driver (src/code/engine/compiler.ts:1296, never the way at line 1297), f.stage (src/code/engine/compiler.ts:1301, never the way at line 1301), reaches.get(n) (src/code/engine/compiler.ts:1313, never the way not written), failure !== undefined (src/code/engine/compiler.ts:1340, never the way at line 1340), values.isObject(raw) (src/code/engine/compiler.ts:1351, never the way at line 1351), values.isNumber(factor) (src/code/engine/compiler.ts:1352, never the way at line 1352), any(literals) (src/code/engine/compiler.ts:1369, never the way at line 1369), l.broken (src/code/engine/compiler.ts:1383, never the way at line 1383), e.source (src/code/engine/compiler.ts:1385, never the way at line 1385), n (src/code/engine/compiler.ts:1386, never the way at line 1387), !(e instanceof Hole) (src/code/engine/compiler.ts:1402, never run), s === undefined (src/code/engine/compiler.ts:1420, never the way at line 1420), l.measures (src/code/engine/compiler.ts:1427, never the way at line 1427), opts.asGiven \|\| last.fingerprint === measuredCode(n, last.scenarios ?? []) (src/code/engine/compiler.ts:1429, never the way at line 1429), last.scenarios (src/code/engine/compiler.ts:1429, never the way at line 1429), last.ran (src/code/engine/compiler.ts:1429, never the way at line 1429), references.isWholeNode(p) (src/code/engine/compiler.ts:1493, never the way at line 1493), contested (src/code/engine/compiler.ts:1503, never the way not written), !isContested(path) (src/code/engine/compiler.ts:1507, never the way not written), first === def.main \|\| first === def.callable (src/code/engine/compiler.ts:1516, never the way at line 1518), def.fields[first]?.label (src/code/engine/compiler.ts:1518, never run), !(e instanceof Hole) (src/code/engine/compiler.ts:1543, never run), x.on (src/code/engine/compiler.ts:1546, never the way at line 1546), x.owner ?? ownerOf(on) (src/code/engine/compiler.ts:1547, never the way at line 1547), deps.counts.any(ownNodes) (src/code/engine/compiler.ts:1564, never the way not written), deps.values.isText(owner) && !handles.has(owner) (src/code/engine/compiler.ts:1568, never the way at line 1569), judge (src/code/engine/compiler.ts:1598, never the way at line 1598) | [Compiler](engine.md#Compiler) | to be assigned |  |
| warning | `branch-untested` | 4 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: mode === BundleMode.export (src/code/engine/date-bundle.ts:28, never run), status !== success (src/code/engine/date-bundle.ts:29, never run), (err \|\| out).trim() (src/code/engine/date-bundle.ts:29, never run), err (src/code/engine/date-bundle.ts:29, never run) | [Date bundle](engine.md#DateBundle) | to be assigned |  |
| warning | `branch-untested` | 7 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: existsSync(dir) (src/code/engine/engine-fingerprint.ts:44, never the way at line 46), existsSync(join(base, f)) (src/code/engine/engine-fingerprint.ts:50, never the way at line 50), existsSync(programIn(base)) (src/code/engine/engine-fingerprint.ts:60, never the way at line 60), deps.values.isText(fingerprint) (src/code/engine/engine-fingerprint.ts:74, never the way at line 74), reaches === undefined (src/code/engine/engine-fingerprint.ts:104, never the way at line 104), !existsSync(file) (src/code/engine/engine-fingerprint.ts:108, never the way not written), deps.values.isObject(libraries) (src/code/engine/engine-fingerprint.ts:110, never run) | [The fingerprint of an engine](engine.md#EngineFingerprint) | to be assigned |  |
| warning | `branch-untested` | 2 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: (err \|\| out).trim() (src/code/engine/fresh-measure.ts:26, never the way not written), err (src/code/engine/fresh-measure.ts:26, never the way not written) | [A measure in a fresh process](engine.md#FreshMeasure) | to be assigned |  |
| warning | `branch-untested` | 34 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: !store (src/code/engine/graph.ts:192, never the way at line 192), keep(found) (src/code/engine/graph.ts:197, never the way not written), e.to !== e.from (src/code/engine/graph.ts:218, never the way not written), touching.get(n) (src/code/engine/graph.ts:224, never the way at line 224), frozen && st.claimed?.get(n)?.some((p) => overlaps(p, path)) (src/code/engine/graph.ts:231, never the way at line 231), k (src/code/engine/graph.ts:253, never the way not written), frozen (src/code/engine/graph.ts:262, never the way at line 262), frozen (src/code/engine/graph.ts:265, never the way at line 265), m.contested (src/code/engine/graph.ts:265, never the way not written), e.stage (src/code/engine/graph.ts:283, never the way at line 283), st.effects?.get(n) (src/code/engine/graph.ts:285, never the way at line 285), RESERVED.has(k) (src/code/engine/graph.ts:316, never the way at line 316), !frozen && m.repealedBy (src/code/engine/graph.ts:321, never the way at line 321), RESERVED.has(k) \|\| Object.hasOwn(s, k) (src/code/engine/graph.ts:328, never the way at line 328), frozen (src/code/engine/graph.ts:350, never the way at line 350), computing.has(n) (src/code/engine/graph.ts:357, never the way at line 357), e instanceof Hole (src/code/engine/graph.ts:363, never run), e.to === n (src/code/engine/graph.ts:390, never the way at line 390), !prev.has(goal) (src/code/engine/graph.ts:398, never the way at line 398), prev.get(c) (src/code/engine/graph.ts:400, never the way not written), several(set) (src/code/engine/graph.ts:421, never the way at line 421), dir === Direction.out (src/code/engine/graph.ts:455, never run), e.name !== name (src/code/engine/graph.ts:456, never run), dir === Direction.out (src/code/engine/graph.ts:457, never run), !seen.has(b) (src/code/engine/graph.ts:458, never run), q (src/code/engine/graph.ts:566, never run), scenario !== undefined (src/code/engine/graph.ts:575, never the way not written), m.counts === undefined (src/code/engine/graph.ts:581, never the way at line 581), r.counted !== undefined (src/code/engine/graph.ts:590, never the way not written), run.counted !== undefined (src/code/engine/graph.ts:591, never the way not written), run.counted (src/code/engine/graph.ts:592, never the way at line 592), scenario !== undefined (src/code/engine/graph.ts:593, never the way not written), run.counted (src/code/engine/graph.ts:593, never the way at line 593), cases !== undefined (src/code/engine/graph.ts:612, never the way not written) | [Graph](engine.md#GraphApi) | to be assigned |  |
| warning | `branch-untested` | 2 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: p.code === undefined (src/code/engine/judged-harder.ts:39, never the way at line 39), e instanceof Error (src/code/engine/judged-harder.ts:44, never the way at line 44) | [Judged harder](engine.md#JudgedHarder) | to be assigned |  |
| warning | `branch-untested` | 32 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: f.type (src/code/engine/laws.ts:110, never the way not written), f.min (src/code/engine/laws.ts:114, never the way not written), f.max (src/code/engine/laws.ts:114, never the way not written), f.sample (src/code/engine/laws.ts:121, never the way at line 121), k !== def (src/code/engine/laws.ts:152, never the way not written), Object.keys(fields).find((k) => fields[k].type === FieldType.value) ?? head(Object.keys(fields)) (src/code/engine/laws.ts:154, never the way at line 154), !answers({ threw: true, undecided }, kindsMayStop) (src/code/engine/laws.ts:190, never run), e instanceof Contested (src/code/engine/laws.ts:191, never run), undecided (src/code/engine/laws.ts:193, never run), !a.r (src/code/engine/laws.ts:197, never the way at line 197), cur (src/code/engine/laws.ts:229, never run), !answers({ threw: true, undecided: e instanceof Hole }, kindsMayStop) (src/code/engine/laws.ts:248, never the way at line 248), !same([JSON.stringify(a), JSON.stringify(b)]) (src/code/engine/laws.ts:268, never the way at line 268), !owned(x, ownerOf(n)) (src/code/engine/laws.ts:270, never the way at line 270), !coded(x) (src/code/engine/laws.ts:271, never the way at line 271), !evidence(a.status, g !== bare) (src/code/engine/laws.ts:273, never the way at line 273), c.target && !isNode(c.target.node) (src/code/engine/laws.ts:276, never the way at line 276), path === dir (src/code/engine/laws.ts:310, never the way not written), !lib (src/code/engine/laws.ts:316, never the way not written), within(file, languageRoot) (src/code/engine/laws.ts:323, never the way at line 323), !within(target, languageRoot) (src/code/engine/laws.ts:328, never run), module.endsWith(specifiers.pattern) (src/code/engine/laws.ts:331, never run), prefix !== undefined && inside.startsWith(prefix) (src/code/engine/laws.ts:332, never run), inside === module (src/code/engine/laws.ts:332, never run), rest !== undefined (src/code/engine/laws.ts:333, never run), prefix !== undefined (src/code/engine/laws.ts:333, never run), within(target, packageOf(file)) (src/code/engine/laws.ts:343, never the way at line 343), !existsSync(dir) (src/code/engine/laws.ts:346, never the way at line 346), language.read?.({ key: file, file }).imports (src/code/engine/laws.ts:351, never the way at line 351), i.module.includes(preludeApi.directory) && !preludeApi.endings.some((ending) => i.module.endsWith(ending)) (src/code/engine/laws.ts:352, never the way at line 353), byPath (src/code/engine/laws.ts:356, never the way at line 356), leaves (src/code/engine/laws.ts:359, never the way at line 359) | [Laws](engine.md#Laws) | to be assigned |  |
| warning | `branch-untested` | 16 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: p.way === ChangeWay.stated (src/code/engine/lock.ts:58, never the way at line 58), p.way === ChangeWay.cited (src/code/engine/lock.ts:59, never the way at line 59), c.nodes.some((x) => refOf(x) === ref) (src/code/engine/lock.ts:70, never the way not written), c.publication (src/code/engine/lock.ts:73, never the way at line 73), parts.some((p) => p.state === PublicationState.outdated) (src/code/engine/lock.ts:75, never the way at line 76), c.publication (src/code/engine/lock.ts:89, never the way at line 89), c.publication (src/code/engine/lock.ts:99, never the way at line 99), node !== undefined (src/code/engine/lock.ts:101, never the way not written), states.get(node) (src/code/engine/lock.ts:101, never the way at line 101), c.parts?.get(node) (src/code/engine/lock.ts:106, never the way at line 106), !node (src/code/engine/lock.ts:109, never run), migration (src/code/engine/lock.ts:113, never the way at line 115), !node \|\| c.parts?.has(node) (src/code/engine/lock.ts:117, never run), migration && migrated.length (src/code/engine/lock.ts:122, never the way at line 122), lock.migrations (src/code/engine/lock.ts:122, never run), migration (src/code/engine/lock.ts:125, never the way at line 125) | [Lock](engine.md#Lock) | to be assigned |  |
| warning | `branch-untested` | 4 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: values.isSymbol(v) (src/code/engine/machine.ts:31, never the way at line 31), v.contested.length (src/code/engine/machine.ts:57, never the way at line 57), r.replaced.length (src/code/engine/machine.ts:73, never the way at line 73), r.because.length (src/code/engine/machine.ts:76, never the way at line 76) | [Machine outputs](engine.md#MachineOutputs) | to be assigned |  |
| warning | `branch-untested` | 2 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: reading.existsSync(dir) (src/code/engine/packages-where-they-lie.ts:30, never the way at line 30), dirs.engine === undefined (src/code/engine/packages-where-they-lie.ts:31, never the way at line 31) | [Where the packages a project reads lie](engine.md#PackagesWhereTheyLie) | to be assigned |  |
| warning | `branch-untested` | 5 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: first && deps.counts.any(dates) (src/code/engine/payload.ts:42, never the way not written), withHistory (src/code/engine/payload.ts:43, never the way at line 44), isText(date) && isText(version) (src/code/engine/payload.ts:58, never run), a.date.localeCompare(b.date) (src/code/engine/payload.ts:61, never run), i.node?.ref (src/code/engine/payload.ts:81, never the way at line 81) | [Payload](engine.md#PayloadBuilder) | to be assigned |  |
| warning | `branch-untested` | 8 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: !isHome(root) (src/code/engine/project.ts:76, never the way not written), path.startsWith(specifiers.parent) (src/code/engine/project.ts:78, never run), existsSync(file) (src/code/engine/project.ts:87, never the way at line 91), entry.path (src/code/engine/project.ts:101, never the way at line 101), dirs.name !== undefined (src/code/engine/project.ts:131, never the way not written), existsSync(p) (src/code/engine/project.ts:141, never run), p === engine (src/code/engine/project.ts:143, never run), under(real(path)) (src/code/engine/project.ts:144, never run) | [Project](engine.md#Project) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: entry.isFile() (src/code/engine/kept-runs.ts:51, never the way at line 51) | [The runs of a project](engine.md#ProjectRuns) | to be assigned |  |
| warning | `branch-untested` | 5 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: path === wholeNode (src/engine.ts:57, never the way at line 57), step === undefined (src/engine.ts:61, never the way at line 61), v === null \|\| !values.isObject(v) (src/engine.ts:63, never the way at line 63), path === prefix (src/engine.ts:93, never run), name === undefined (src/engine.ts:101, never the way at line 101) | [References](engine.md#References) | to be assigned |  |
| warning | `branch-untested` | 8 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: shipment.result<{ derived?: readonly DerivedObligation[] }>()?.derived (src/code/engine/pipeline.ts:30, never the way at line 30), node && obligation (src/code/engine/pipeline.ts:34, never the way at line 34), via (src/code/engine/pipeline.ts:34, never the way at line 34), version (src/code/engine/pipeline.ts:39, never the way at line 39), shipment.result<{ preceded?: readonly Preceding[] }>()?.preceded (src/code/engine/pipeline.ts:44, never the way at line 44), !values.isText(path) (src/code/engine/pipeline.ts:54, never the way at line 54), values.isText(path) (src/code/engine/pipeline.ts:57, never the way at line 57), !environment && steps.some((s) => s.runs !== undefined && programs.includes(s.runs.kind)) (src/code/engine/pipeline.ts:80, never the way at line 80) | [A shipment's pipeline](engine.md#ShipmentPipeline) | to be assigned |  |
| warning | `branch-untested` | 62 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: ts.getLeadingCommentRanges(text, zero) (src/code/engine/static-analysis.ts:215, never the way at line 215), !first \|\| first.pos !== zero (src/code/engine/static-analysis.ts:216, never the way at line 216), !comment.startsWith(docComment) \|\| !comment.endsWith(commentEnd) (src/code/engine/static-analysis.ts:218, never the way at line 218), title !== empty && !title.includes(endOfLine) && !title.includes(optional(head(commentEnd))) (src/code/engine/static-analysis.ts:221, never the way at line 221), keptReading (src/code/engine/static-analysis.ts:280, never the way not written), keptCheck?.typeErrors (src/code/engine/static-analysis.ts:286, never the way not written), !e.file \|\| !e.file.includes(specifiers.packages) (src/code/engine/static-analysis.ts:287, never the way at line 287), e.file && e.line !== undefined (src/code/engine/static-analysis.ts:288, never the way at line 288), keptCheck?.uses && keptCheck.referenced (src/code/engine/static-analysis.ts:290, never the way at line 290), ts.isParenthesizedExpression(x) \|\| ts.isAsExpression(x) \|\| ts.isSatisfiesExpression(x) (src/code/engine/static-analysis.ts:320, never the way at line 320), d && ts.isFunctionDeclaration(d) (src/code/engine/static-analysis.ts:327, never the way at line 327), ts.isFunctionDeclaration(stmt) && stmt.modifiers?.some((m) => m.kind === ts.SyntaxKind.DefaultKeyword) (src/code/engine/static-analysis.ts:337, never the way at line 337), s (src/code/engine/static-analysis.ts:360, never the way at line 360), e.dotDotDotToken (src/code/engine/static-analysis.ts:389, never the way at line 390), refs.length (src/code/engine/static-analysis.ts:397, never the way not written), ts.isIdentifier(param.name) (src/code/engine/static-analysis.ts:407, never the way at line 417), !ts.isPropertyAssignment(p) (src/code/engine/static-analysis.ts:437, never the way at line 437), module.startsWith(specifiers.current) \|\| module.startsWith(specifiers.parent) (src/code/engine/static-analysis.ts:470, never the way not written), !ts.isPropertyAssignment(p) (src/code/engine/static-analysis.ts:482, never the way at line 482), symbol.declarations (src/code/engine/static-analysis.ts:502, never the way at line 502), d (src/code/engine/static-analysis.ts:503, never the way not written), ts.isImportSpecifier(d) (src/code/engine/static-analysis.ts:503, never the way at line 503), ts.isNamespaceImport(d) (src/code/engine/static-analysis.ts:503, never run), ts.isImportClause(d) (src/code/engine/static-analysis.ts:503, never run), !declaration \|\| !ts.isImportDeclaration(declaration) \|\| !ts.isStringLiteralLike(declaration.moduleSpecifier) (src/code/engine/static-analysis.ts:504, never the way at line 504), declaration.importClause?.isTypeOnly (src/code/engine/static-analysis.ts:505, never the way not written), d && ts.isImportSpecifier(d) (src/code/engine/static-analysis.ts:508, never the way at line 508), !ts.isPropertyAssignment(p) (src/code/engine/static-analysis.ts:536, never the way at line 536), s.declarations (src/code/engine/static-analysis.ts:573, never the way at line 573), s (src/code/engine/static-analysis.ts:589, never the way not written), s && !parameters.has(s) (src/code/engine/static-analysis.ts:609, never the way not written), el.dotDotDotToken (src/code/engine/static-analysis.ts:618, never the way at line 618), !!up (src/code/engine/static-analysis.ts:707, never the way not written), head(c.statements) (src/code/engine/static-analysis.ts:718, never the way at line 718), ts.isTryStatement(n.parent) (src/code/engine/static-analysis.ts:724, never the way at line 724), mark.declarations (src/code/engine/static-analysis.ts:751, never the way at line 751), declaredIn.some((file) => file !== sf) (src/code/engine/static-analysis.ts:764, never the way at line 765), checker.getSymbolAtLocation(n)?.declarations (src/code/engine/static-analysis.ts:784, never the way at line 784), declared.length (src/code/engine/static-analysis.ts:785, never the way not written), member \|\| named (src/code/engine/static-analysis.ts:792, never the way at line 793), member (src/code/engine/static-analysis.ts:793, never run), !named.has(t) (src/code/engine/static-analysis.ts:832, never run), candidates.find(([n]) => n === t \|\| (checker.isTypeAssignableTo(n, t) && checker.isTypeAssignableTo(t, n))) (src/code/engine/static-analysis.ts:833, never run), n === t (src/code/engine/static-analysis.ts:833, never run), mark (src/code/engine/static-analysis.ts:842, never the way at line 842), q (src/code/engine/static-analysis.ts:843, never the way at line 843), own !== undefined (src/code/engine/static-analysis.ts:853, never the way at line 853), written !== undefined (src/code/engine/static-analysis.ts:879, never run), infos.get(q)?.title (src/code/engine/static-analysis.ts:881, never run), a === undefined (src/code/engine/static-analysis.ts:891, never the way at line 891), a !== undefined && b !== undefined (src/code/engine/static-analysis.ts:892, never the way at line 893), together.has(op) && a !== b (src/code/engine/static-analysis.ts:894, never run), !isRatio(a) (src/code/engine/static-analysis.ts:895, never run), product.has(op) && neither (src/code/engine/static-analysis.ts:896, never run), quotient.has(op) && neither && a !== b (src/code/engine/static-analysis.ts:897, never run), title (src/code/engine/static-analysis.ts:922, never the way not written), jsDoc (src/code/engine/static-analysis.ts:959, never the way not written), ts.isPropertyAssignment(p) (src/code/engine/static-analysis.ts:979, never the way at line 980), ts.isShorthandPropertyAssignment(p) \|\| ts.isMethodDeclaration(p) (src/code/engine/static-analysis.ts:980, never run), !ts.isPropertyAssignment(p) (src/code/engine/static-analysis.ts:982, never the way at line 982), (expected && quantities.within(expected, p)) (src/code/engine/static-analysis.ts:984, never the way not written), q !== undefined (src/code/engine/static-analysis.ts:985, never the way at line 985) | [Static reading](engine.md#StaticAnalysis) | to be assigned |  |
| warning | `branch-untested` | 10 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: !existsSync(dir) (src/code/engine/views.ts:67, never the way at line 67), groupRank(a.group) - groupRank(b.group) \|\| (a.order ?? deps.rank) - (b.order ?? deps.rank) (src/code/engine/views.ts:81, never the way at line 81), inWords === undefined (src/code/engine/views.ts:152, never the way at line 152), f.view === view (src/code/engine/views.ts:160, never run), !answers({ threw: true, undecided }, viewsMayStop) (src/code/engine/views.ts:170, never run), undecided (src/code/engine/views.ts:171, never run), written.notSerial (src/code/engine/views.ts:185, never the way at line 185), written.unknownBlock !== undefined (src/code/engine/views.ts:186, never the way at line 186), opts.twice && !same([JSON.stringify({ ...document, ...run() }), JSON.stringify({ ...document, ...out })]) (src/code/engine/views.ts:188, never the way at line 189), !answers({ threw: true, undecided: e instanceof Hole }, viewsMayStop) (src/code/engine/views.ts:192, never run) | [Views](engine.md#Views) | to be assigned |  |
| warning | `branch-untested` | 3 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: !deps.leftovers.endings.some((ending) => path.endsWith(ending)) (src/code/engine/watching.ts:27, never run), !existsSync(abs) (src/code/engine/watching.ts:34, never the way at line 34), existsSync(join(root, layout.lock)) (src/code/engine/watching.ts:38, never the way not written) | [Watching a project](engine.md#Watching) | to be assigned |  |
| warning | `branch-untested` | 24 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: isNode(x) (src/code/engine/wiring.ts:81, never the way at line 81), k (src/code/engine/wiring.ts:87, never the way at line 87), !isConstant(c) (src/code/engine/wiring.ts:98, never the way at line 98), constantsOf(refines.node)[refines.name] (src/code/engine/wiring.ts:101, never the way at line 101), decl (src/code/engine/wiring.ts:114, never the way at line 114), meta(n).id (src/code/engine/wiring.ts:118, never the way at line 118), !session (src/code/engine/wiring.ts:133, never run), !session (src/code/engine/wiring.ts:137, never run), visiting.has(n) (src/code/engine/wiring.ts:155, never the way at line 156), host.refused?.has(n) (src/code/engine/wiring.ts:161, never the way at line 162), name === undefined (src/code/engine/wiring.ts:178, never the way at line 178), step && !step.via.includes(n) (src/code/engine/wiring.ts:180, never the way not written), name (src/code/engine/wiring.ts:193, never the way not written), step && !step.via.includes(n) (src/code/engine/wiring.ts:196, never the way not written), own.length (src/code/engine/wiring.ts:212, never the way at line 212), code === undefined (src/code/engine/wiring.ts:213, never the way at line 213), def.provide (src/code/engine/wiring.ts:218, never the way not written), byName.get(d.name) (src/code/engine/wiring.ts:243, never run), runs.has(s.node) (src/code/engine/wiring.ts:245, never run), byName.get(d.name) (src/code/engine/wiring.ts:247, never run), runs.has(u.node) (src/code/engine/wiring.ts:252, never run), k === undefined (src/code/engine/wiring.ts:267, never the way at line 267), isFileBody(body) (src/code/engine/wiring.ts:275, never the way not written), !driver?.load (src/code/engine/wiring.ts:277, never the way at line 277) | [Wiring](engine.md#Wiring) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: n.fields (src/code/commands/releases.ts:78, never the way at line 78) | [Records of the releases](generations.md#ReleaseRecords) | to be assigned |  |
| warning | `branch-untested` | 14 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: reading.errors.length (src/code/languages/drivers.ts:89, never the way at line 90), file.values (src/code/languages/drivers.ts:92, never the way not written), written !== read (src/code/languages/drivers.ts:95, never the way at line 95), written !== read (src/code/languages/drivers.ts:100, never the way at line 100), !reading.existsSync(source.file) (src/code/languages/drivers.ts:110, never the way at line 110), module.startsWith(modules.local) (src/code/languages/drivers.ts:123, never run), seen.has(file) \|\| !reading.existsSync(file) (src/code/languages/drivers.ts:127, never the way at line 127), !i.computed (src/code/languages/drivers.ts:130, never run), r.module (src/code/languages/drivers.ts:131, never run), i.computed (src/code/languages/drivers.ts:134, never run), !reading.existsSync(file) (src/code/languages/drivers.ts:142, never the way at line 142), !i.computed && isLocal(i.module) (src/code/languages/drivers.ts:146, never run), ctx.passed (src/code/languages/drivers.ts:148, never the way at line 148), !reading.existsSync(source.file) (src/code/languages/drivers.ts:165, never the way at line 165) | [Drivers](languages.md#Drivers) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: hole.owner (src/laws.ts:142, never the way not written) | [A blocking hole has an owner](laws.md#BlockingHoleHasOwner) | to be assigned |  |
| warning | `branch-untested` | 3 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: x[i] (src/packages.ts:138, never the way at line 138), y[i] (src/packages.ts:138, never the way at line 138), lm !== semver.initial (src/packages.ts:147, never the way at line 147) | [Order of versions](packages.md#VersionOrder) | to be assigned |  |
| warning | `branch-untested` | 2 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: name === project (src/code/platform/checked-by-typescript-seven.ts:21, never the way at line 21), !program (src/code/platform/checked-by-typescript-seven.ts:27, never the way at line 27) | [Checked by TypeScript 7](platform.md#CheckedByTypeScriptSeven) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: listeners.get(event) (src/code/platform/example-process.ts:29, never the way not written) | [Example process](platform.md#ExampleProcess) | to be assigned |  |
| warning | `branch-untested` | 6 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: Array.isArray(v) (src/code/platform/in-place-sources.ts:11, never the way at line 11), values.isText(v) (src/code/platform/in-place-sources.ts:12, never the way at line 12), l.startsWith(importKeyword) && l.includes(spec) (src/code/platform/in-place-sources.ts:21, never the way at line 21), imported (src/code/platform/in-place-sources.ts:23, never the way at line 23), a.until === undefined (src/code/platform/in-place-sources.ts:28, never the way at line 28), texts.concat(head).trimEnd() === texts.empty (src/code/platform/in-place-sources.ts:31, never the way at line 31) | [Amendments in place](platform.md#InPlaceSources) | to be assigned |  |
| warning | `branch-untested` | 3 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: at (src/code/platform/local-paths.ts:14, never the way at line 14), at === undefined \|\| version === undefined (src/code/platform/local-paths.ts:25, never the way at line 25), !here.endsWith(version) (src/code/platform/local-paths.ts:27, never the way at line 27) | [Packages by their local path](platform.md#LocalPaths) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: version === undefined \|\| versionOf(name, version) !== at (src/code/platform/local-registry.ts:35, never the way at line 35) | [Packages from the local registry](platform.md#LocalRegistry) | to be assigned |  |
| warning | `branch-untested` | 11 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: !gone(join(dir, f)) (src/code/platform/memory-files.ts:42, never the way not written), sequences.head(relative(dir, f).split(sep)) (src/code/platform/memory-files.ts:67, never the way at line 67), !gone(path) (src/code/platform/memory-files.ts:71, never the way not written), !onDisk(path) (src/code/platform/memory-files.ts:79, never the way at line 79), under(path, w.path) (src/code/platform/memory-files.ts:84, never run), text === empty (src/code/platform/memory-files.ts:89, never the way at line 89), onDisk(at(p)) (src/code/platform/memory-files.ts:102, never the way at line 102), !exists(path) (src/code/platform/memory-files.ts:106, never the way at line 106), !isDirectory(x) && !isDirectory(y) (src/code/platform/memory-files.ts:159, never the way at line 159), read(x) === read(y) (src/code/platform/memory-files.ts:159, never run), exists(path) (src/code/platform/memory-files.ts:161, never the way at line 161) | [Files in memory, over the disk](platform.md#MemoryFiles) | to be assigned |  |
| warning | `branch-untested` | 2 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: r.trigger.type === TriggerType.command (src/code/platform/command-line.ts:14, never the way not written), response.status === undefined (src/code/platform/command-line.ts:32, never the way at line 32) | [Command line](platform.md#NodeCommandLine) | to be assigned |  |
| warning | `branch-untested` | 2 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: wanted.at !== undefined (src/code/platform/packages-by-origin.ts:18, never the way at line 18), found === undefined (src/code/platform/packages-by-origin.ts:26, never the way at line 26) | [Packages by their origin](platform.md#PackagesByOrigin) | to be assigned |  |
| warning | `branch-untested` | 2 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: known.has(key) (src/code/platform/runs-on-disk.ts:65, never the way at line 65), file === undefined \|\| dir === undefined (src/code/platform/runs-on-disk.ts:75, never the way not written) | [Readings kept on disk](platform.md#ReadingsOnDisk) | to be assigned |  |
| warning | `branch-untested` | 4 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: name.startsWith(before) (src/code/platform/tsx-loader.ts:20, never the way not written), under(file, engine) (src/code/platform/tsx-loader.ts:36, never the way not written), sources === undefined (src/code/platform/tsx-loader.ts:42, never the way at line 42), parentURL === undefined (src/code/platform/tsx-loader.ts:51, never the way at line 51) | [tsx loader](platform.md#TsxLoader) | to be assigned |  |
| warning | `branch-untested` | 5 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: !sourceMap (src/code/platform/v8-coverage.ts:116, never the way at line 116), found (src/code/platform/v8-coverage.ts:130, never the way not written), found && start !== undefined (src/code/platform/v8-coverage.ts:131, never the way at line 131), offset === undefined (src/code/platform/v8-coverage.ts:151, never the way at line 151), m.counts[i] (src/code/platform/v8-coverage.ts:154, never the way at line 154) | [V8's coverage](platform.md#V8Coverage) | to be assigned |  |
| warning | `branch-untested` | 3 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: !language (src/code/platform/web-tree-sitter.ts:19, never the way at line 19), child (src/code/platform/web-tree-sitter.ts:36, never the way not written), !tree (src/code/platform/web-tree-sitter.ts:50, never the way at line 51) | [tree-sitter in WebAssembly](platform.md#WebTreeSitter) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: code (src/code/sdlc/advance-a-generation.ts:28, never the way at line 28) | [Advance](sdlc.md#AdvanceAGeneration) | to be assigned |  |
| warning | `branch-untested` | 5 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: refused !== undefined (src/code/sdlc/apply-the-repository-settings.ts:10, never the way at line 10), state === undefined (src/code/sdlc/apply-the-repository-settings.ts:12, never the way at line 12), counts.isEmpty(differences) (src/code/sdlc/apply-the-repository-settings.ts:14, never the way at line 16), JSON.stringify(d.decided) (src/code/sdlc/apply-the-repository-settings.ts:18, never run), JSON.stringify(d.found) (src/code/sdlc/apply-the-repository-settings.ts:18, never run) | [Set the repository's settings](sdlc.md#ApplyTheRepositorySettings) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: projects.find((p) => p.name === a.project)?.dir (src/sdlc.ts:796, never the way at line 796) | [How Trame's site is made](sdlc.md#OurSite) | to be assigned |  |
| warning | `branch-untested` | 2 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: state === undefined (src/code/sdlc/read-the-repository-settings.ts:10, never the way at line 10), JSON.stringify(d.decided) (src/code/sdlc/read-the-repository-settings.ts:16, never the way at line 16) | [Read the repository's settings](sdlc.md#ReadTheRepositorySettings) | to be assigned |  |
| warning | `branch-untested` | 3 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: measure.error !== undefined (src/code/commands/measure-records.ts:36, never the way at line 36), unwrittenLeft (src/code/commands/measure-records.ts:44, never the way at line 44), reading.existsSync(file) (src/code/commands/measure-records.ts:48, never the way at line 48) | [A measure recorded](shipping.md#MeasureRecording) | to be assigned |  |
| warning | `branch-untested` | 3 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: a.node === b.node && a.source === b.source && a.at === b.at && a.subject === b.subject && a.language === b.language && a.fingerprint === b.fingerprint (src/code/commands/sdlc-evidence.ts:35, never the way at line 36), !reading.existsSync(path) (src/code/commands/sdlc-evidence.ts:54, never the way at line 54), built.some((b) => b === undefined) (src/code/commands/sdlc-evidence.ts:67, never the way at line 67) | [Evidence of the SDLC](shipping.md#SdlcEvidence) | to be assigned |  |
| warning | `branch-untested` | 9 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: reading.existsSync(dir) (src/code/commands/run-plan.ts:53, never the way at line 53), relative(base, to) (src/code/commands/run-plan.ts:56, never the way at line 56), s.runs?.kind === KindName.component (src/code/commands/run-plan.ts:65, never the way at line 65), environment (src/code/commands/run-plan.ts:69, never the way at line 72), lib !== undefined && locked(lib.home) (src/code/commands/run-plan.ts:82, never the way at line 82), values.isText(run) (src/code/commands/run-plan.ts:86, never the way at line 86), generationLock !== undefined && generationLock !== repositoryLock (src/code/commands/run-plan.ts:103, never the way at line 103), settingsOf(written) (src/code/commands/run-plan.ts:117, never the way at line 117), written.decl (src/code/commands/run-plan.ts:118, never the way at line 118) | [The plan of a run elsewhere](shipping.md#ShipmentRunPlan) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: i.computed (src/code/syntax/checks.ts:47, never the way at line 47) | [Checks of a body](syntax.md#BodyChecks) | to be assigned |  |
| warning | `branch-untested` | 18 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: !r (src/code/syntax/reader.ts:130, never the way not written), p.matchesOf.get(idOf(c)) (src/code/syntax/reader.ts:134, never the way at line 134), p.byMatch.get(m) (src/code/syntax/reader.ts:134, never the way at line 134), sequence (src/code/syntax/reader.ts:157, never the way at line 158), numeric.most !== undefined (src/code/syntax/reader.ts:179, never the way at line 180), labels[without(best.name, names.rolePrefix)] (src/code/syntax/reader.ts:244, never the way at line 244), !isNamed(rangeOf(c)) (src/code/syntax/reader.ts:269, never the way not written), r.start <= e.offset (src/code/syntax/reader.ts:297, never the way not written), !declaration (src/code/syntax/reader.ts:305, never run), found (src/code/syntax/reader.ts:307, never run), known?.text === text (src/code/syntax/reader.ts:317, never the way at line 317), up === dir (src/code/syntax/reader.ts:328, never the way at line 328), !reading.existsSync(source.file) (src/code/syntax/reader.ts:339, never the way at line 339), project === undefined (src/code/syntax/reader.ts:343, never the way at line 343), source.inline (src/code/syntax/reader.ts:351, never the way at line 351), r (src/code/syntax/reader.ts:352, never the way at line 352), inline (src/code/syntax/reader.ts:361, never the way at line 361), r (src/code/syntax/reader.ts:362, never the way at line 362) | [Syntax reader](syntax.md#SyntaxReader) | to be assigned |  |
| warning | `branch-untested` | 2 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: rest.codePointAt(ecma.firstIndex) (src/terraform.ts:279, never the way at line 279), code < control (src/terraform.ts:281, never the way at line 281) | [Text](terraform.md#HclString) | to be assigned |  |
| warning | `branch-untested` | 12 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: next() !== mark (src/code/terraform/checks.ts:54, never the way at line 54), w === hcl.openParenthesis \|\| w === hcl.openBrace \|\| w === hcl.openBracket (src/code/terraform/checks.ts:62, never the way at line 62), w === hcl.closeParenthesis \|\| w === hcl.closeBrace \|\| w === hcl.closeBracket (src/code/terraform/checks.ts:63, never the way at line 63), words[at] === hcl.comma (src/code/terraform/checks.ts:80, never the way not written), at === words.length (src/code/terraform/checks.ts:116, never the way at line 116), name === types.any (src/code/terraform/checks.ts:125, never the way at line 125), values.isObject(v) && !Array.isArray(v) (src/code/terraform/checks.ts:129, never the way not written), element !== undefined (src/code/terraform/checks.ts:130, never the way at line 130), Array.isArray(v) (src/code/terraform/checks.ts:130, never run), Array.isArray(v) && v.length === elements.length (src/code/terraform/checks.ts:131, never the way not written), attributes === undefined \|\| !values.isObject(v) \|\| Array.isArray(v) (src/code/terraform/checks.ts:132, never the way at line 132), p.type === undefined \|\| !(p.name in passed) (src/code/terraform/checks.ts:145, never the way at line 145) | [Checks of a Terraform module](terraform.md#TerraformChecks) | to be assigned |  |
| warning | `branch-untested` | 3 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: path.startsWith(specifiers.current) \|\| path.startsWith(specifiers.parent) (src/code/terraform/writer.ts:40, never the way at line 40), meta(p.node).id (src/code/terraform/writer.ts:56, never the way at line 56), sequences.isFirst(i) (src/code/terraform/writer.ts:68, never the way at line 68) | [Terraform writer](terraform.md#TerraformWriter) | to be assigned |  |
| warning | `branch-untested` | 9 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: !file \|\| !id (src/code/typescript/writer.ts:111, never the way at line 111), unavailable.has(s.name) (src/code/typescript/writer.ts:119, never the way at line 119), meta(s.node).module (src/code/typescript/writer.ts:119, never run), idents.get(name) (src/code/typescript/writer.ts:120, never the way at line 120), step.constants (src/code/typescript/writer.ts:141, never the way at line 141), a.dated (src/code/typescript/writer.ts:167, never the way at line 167), a.frozenData (src/code/typescript/writer.ts:187, never the way at line 187), a.entryFields.get(e) (src/code/typescript/writer.ts:196, never the way at line 196), frozenData.length (src/code/typescript/writer.ts:227, never the way at line 227) | [TypeScript writer](typescript.md#TypeScriptWriter) | to be assigned |  |
