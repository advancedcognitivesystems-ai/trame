# Owners

*What each person must decide, settle or watch on 16 December 2026, and what they own.*

| Owner | To decide or settle | Errors | To watch | Owns |
|---|---|---|---|---|
| trame | 0 | 0 | 6 | 61 |

<a id="trame"></a>

## trame

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `shipment-awaits` | To ship: The library of npm is unknown | [The next version](sdlc.md#NextVersion) | trame |  |
| warning | `artifact-not-built` | Not built yet: trame ship builds it | [The npm workflow](sdlc.md#NpmWorkflow) | trame |  |
| warning | `shipment-awaits` | To ship: The library of npm is unknown | [On npm](sdlc.md#OnNpm) | trame |  |
| warning | `shipment-awaits` | To ship: The npm workflow is unknown | [The files that run it elsewhere](sdlc.md#RunnersWritten) | trame |  |
| warning | `artifact-not-built` | Not built yet: trame ship builds it | [The library of npm](sdlc.md#TheLibrary) | trame |  |
| warning | `artifact-leaves-unknown` | Leaves out releases, which is no module of the project yet (a misspelt name would leave nothing out) | [The library of npm](sdlc.md#TheLibrary) | trame |  |

### Owns

| Node | Kind | State |
|---|---|---|
| [The library of continuous integration](packages.md#ContinuousIntegration) | Package |  |
| [The judgment](packages.md#Judgment) | Package |  |
| [Trame](packages.md#Language) | Package |  |
| [The people of the repository](packages.md#People) | Package |  |
| [std](packages.md#StandardLibrary) | Package |  |
| [Reached from npm](product.md#ReachedFromNpm) | Goal |  |
| [The library's commands](publication.md#NpmPublication) | Component |  |
| [What the publication says](publication.md#PublicationWords) | Message catalog |  |
| [Published on npm, from a machine](publication.md#PublishedFromAMachine) | Technical choice |  |
| [Published from a machine, taken whole](publication.md#PublishedTakenWhole) | Architecture decision |  |
| [Published on npm](publication.md#PublishOnNpm) | Entry point | **held** |
| [npm, a source among the others](registry.md#NpmAnOrigin) | Architecture decision | **held** |
| [npm's command line](registry.md#NpmCli) | Port |  |
| [The names on npm](registry.md#NpmNames) | Port |  |
| [npm on the machine](registry.md#NpmOnTheMachine) | Implementation |  |
| [Where npm's versions go](registry.md#NpmPlace) | Decision |  |
| [Packages from npm](registry.md#NpmRegistry) | Implementation | **held** |
| [npm's command line and manifest](registry.md#NpmWords) | Standard |  |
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
| [The names of the scenarios](scenarios.md#ScenarioNames) | Decision |  |
| [What the scenarios use](scenarios.md#ScenarioPackages) | Decision |  |
| [npm's source answers for the project's names](scenarios.md#SourceAnswersForTheNames) | Scenario | **held** |
| [Test](scenarios.md#Test) | Environment |  |
| [The small project, chosen](scenarios.md#TheReleasedProject) | Function | **unknown** |
| [A project npm does not name](scenarios.md#UnnamedProjectLeft) | Scenario | **held** |
| [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided) | Architecture decision | **held** |
| [The next version](sdlc.md#NextVersion) | Shipment | **unknown** |
| [How a version is published on npm](sdlc.md#NpmSettings) | Decision |  |
| [The npm workflow](sdlc.md#NpmWorkflow) | Artefact | **unknown** |
| [On npm](sdlc.md#OnNpm) | Shipment | **unknown** |
| [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging) | Technical choice | **held** |
| [Its packages safe](sdlc.md#PackagesSafe) | Obligation |  |
| [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | Decision |  |
| [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | Artefact | **held** |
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
| [The company's names on npm, chosen](taken.md#NamesChosen) | Technical choice | **unknown** |
| [Our names on npm, here](taken.md#NamesOnNpmHere) | Function | **unknown** |
| [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken) | Technical choice | **held** |
| [What libs/npm offers, taken: PublishedFromAMachine](taken.md#PublishedTaken) | Technical choice | **held** |
| [Taken from the libraries](taken.md#TakenFromTheLibraries) | Architecture decision | **unknown** |
| [The language of the library's words](words.md#WordsLanguage) | Decision |  |
