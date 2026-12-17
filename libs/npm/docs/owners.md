# Owners

*What each person must decide, settle or watch on 17 December 2026, and what they own.*

| Owner | To decide or settle | Errors | To watch | Owns |
|---|---|---|---|---|
| ghalaax | 0 | 0 | 0 | 2 |
| trame | 0 | 0 | 7 | 79 |

<a id="ghalaax"></a>

## ghalaax

Nothing to decide or watch.

### Owns

| Node | Kind | State |
|---|---|---|
| [Trame under the scope acsai](registry.md#NamesUnderAcsai) | Amendment | in force |
| [Trame on npm](registry.md#TrameOnNpm) | Decision |  |

<a id="trame"></a>

## trame

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `shipment-awaits` | To ship: The library of npm is unknown | [The next version](sdlc.md#NextVersion) | trame |  |
| warning | `artifact-stale` | Built from code that has changed since, or by another engine than the one pinned: trame ship builds it again | [The npm workflow](sdlc.md#NpmWorkflow) | trame |  |
| warning | `shipment-awaits` | To ship: The library of npm is unknown | [On npm](sdlc.md#OnNpm) | trame |  |
| warning | `artifact-stale` | Built from code that has changed since, or by another engine than the one pinned: trame ship builds it again | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | trame |  |
| warning | `shipment-awaits` | To ship: The npm workflow is unknown | [The files that run it elsewhere](sdlc.md#RunnersWritten) | trame |  |
| warning | `shipment-awaits` | To ship: The pull requests' workflow is unknown | [The files that run it elsewhere](sdlc.md#RunnersWritten) | trame |  |
| warning | `artifact-stale` | Built from code that has changed since, or by another engine than the one pinned: trame ship builds it again | [The library of npm](sdlc.md#TheLibrary) | trame |  |

### Owns

| Node | Kind | State |
|---|---|---|
| [The library of continuous integration](packages.md#ContinuousIntegration) | Package |  |
| [The judgment](packages.md#Judgment) | Package |  |
| [Trame](packages.md#Language) | Package |  |
| [The people of the repository](packages.md#People) | Package |  |
| [std](packages.md#StandardLibrary) | Package |  |
| [Reached from npm](product.md#ReachedFromNpm) | Goal |  |
| [The versions a project froze](publication.md#FrozenVersions) | Port |  |
| [The library's commands](publication.md#NpmPublication) | Component |  |
| [The line of the library's commands](publication.md#PublicationLine) | Standard |  |
| [What the publication says](publication.md#PublicationWords) | Message catalog |  |
| [Every project of the repository, published on npm](publication.md#PublishAllOnNpm) | Entry point | **held** |
| [Published on npm, from a machine](publication.md#PublishedFromAMachine) | Technical choice |  |
| [Taken whole, under Trame's names](publication.md#PublishedTakenWholeRepealed) | Repeal | in force |
| [Published from a machine, taken whole, under Trame's names](publication.md#PublishedUnderTrameNames) | Architecture decision |  |
| [Published on npm](publication.md#PublishOnNpm) | Entry point | **held** |
| [A library's releases](publication.md#ReleasesOfALibrary) | Function | **unknown** |
| [In the project's modules](registry.md#InTheProjectsModules) | Architecture decision |  |
| [Trame's names](registry.md#NamesOfTrame) | Function | **unknown** |
| [npm, a source among the others](registry.md#NpmAnOrigin) | Architecture decision | **held** |
| [npm's command line](registry.md#NpmCli) | Port |  |
| [The names on npm](registry.md#NpmNames) | Port |  |
| [npm on the machine](registry.md#NpmOnTheMachine) | Implementation |  |
| [npm's dev dependencies and Node's package fields](registry.md#NpmPackaging) | Standard |  |
| [Where npm's versions go, now](registry.md#NpmPlacement) | Decision |  |
| [Installed in the project's modules](registry.md#NpmPlaceRepealed) | Repeal | in force |
| [Packages from npm](registry.md#NpmRegistry) | Implementation | **held** |
| [npm's publishers of trust](registry.md#NpmTrust) | Standard |  |
| [npm's command line and manifest](registry.md#NpmWords) | Standard |  |
| [Version 0.1.0](releases.md#R0_1_0) | Release |  |
| [Version 0.1.1](releases.md#R0_1_1) | Release |  |
| [Version 0.2.0](releases.md#R0_2_0) | Release |  |
| [Version 0.3.0](releases.md#R0_3_0) | Release |  |
| [A project published by hand](scenarios.md#ByHandLeftUntrusted) | Scenario | **held** |
| [The command, on a real graph](scenarios.md#CompiledByTheEngine) | Technical choice | **held** |
| [How the scenarios run](scenarios.md#HowTheScenariosRun) | Architecture decision | **unknown** |
| [Names, as the scenarios decide them](scenarios.md#NamesOfTheScenarios) | Function | **unknown** |
| [The newest version, published once](scenarios.md#NewestPublishedOnce) | Scenario | **held** |
| [What the scenarios check](scenarios.md#NpmChecks) | Message catalog |  |
| [npm in memory](scenarios.md#NpmInMemory) | Function | **unknown** |
| [npm's command line, as a scenario keeps it.](scenarios.md#NpmKept) | Port |  |
| [npm, in memory](scenarios.md#NpmOfTheScenarios) | Technical choice | **unknown** |
| [npm's source, the one origin of the scenarios](scenarios.md#NpmSourceOfTheScenarios) | Technical choice | **held** |
| [Played on the small project](scenarios.md#PlayedOnTheReleasedProject) | Technical choice | **unknown** |
| [The small project](scenarios.md#ReleasedProject) | Decision |  |
| [The repository's projects, run in memory](scenarios.md#RepositoryInMemory) | Technical choice | **held** |
| [The scenarios' repository](scenarios.md#RepositoryOfTheScenarios) | Function | **held** |
| [The repository, published](scenarios.md#RepositoryPublished) | Scenario | **held** |
| [The repository's programs, in memory](scenarios.md#RepositoryRunInMemory) | Architecture decision | **held** |
| [The names of the scenarios](scenarios.md#ScenarioNames) | Decision |  |
| [What the scenarios use](scenarios.md#ScenarioPackages) | Decision |  |
| [npm's source answers for the names](scenarios.md#SourceAnswersForTheNames) | Scenario | **held** |
| [Test](scenarios.md#Test) | Environment |  |
| [The small project, chosen](scenarios.md#TheReleasedProject) | Function | **unknown** |
| [A workflow npm refuses to attach](scenarios.md#TrustRefusedSaid) | Scenario | **held** |
| [A project npm does not name](scenarios.md#UnnamedProjectLeft) | Scenario | **held** |
| [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided) | Architecture decision | **held** |
| [The next version](sdlc.md#NextVersion) | Shipment | **unknown** |
| [How a version is published on npm](sdlc.md#NpmSettings) | Decision |  |
| [The npm workflow](sdlc.md#NpmWorkflow) | Artefact | **unknown** |
| [On npm](sdlc.md#OnNpm) | Shipment | **unknown** |
| [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging) | Technical choice | **held** |
| [Its packages safe](sdlc.md#PackagesSafe) | Obligation |  |
| [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | Decision |  |
| [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | Artefact | **unknown** |
| [The files that run it elsewhere](sdlc.md#RunnersWritten) | Shipment | **unknown** |
| [What it states, published](sdlc.md#StatementsPublished) | Obligation |  |
| [The library of npm](sdlc.md#TheLibrary) | Artefact | **unknown** |
| [How a version is made](sdlc.md#VersionMode) | Policy |  |
| [Browser](taken.md#Browser) | Environment |  |
| [commands](taken.md#commandsLibrary) | Package |  |
| [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken) | Technical choice | **held** |
| [documents](taken.md#documentsLibrary) | Package |  |
| [The library judges its own build](taken.md#JudgedWhereItIsMade) | Architecture decision | **held** |
| [Judged as the language says](taken.md#LanguageJudgment) | Technical choice | **held** |
| [Local](taken.md#Local) | Environment |  |
| [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken) | Technical choice | **held** |
| [What libs/npm offers, taken: PublishedFromAMachine](taken.md#PublishedTaken) | Technical choice | **unknown** |
| [Taken from the libraries](taken.md#TakenFromTheLibraries) | Architecture decision | **unknown** |
| [The language of the library's words](words.md#WordsLanguage) | Decision |  |
