# Owners

*What each person must decide, settle or watch on 16 December 2026, and what they own.*

| Owner | To decide or settle | Errors | To watch | Owns |
|---|---|---|---|---|
| ghalaax | 0 | 1 | 0 | 5 |
| trame | 0 | 0 | 4 | 23 |

<a id="ghalaax"></a>

## ghalaax

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| error | `shipment-gap` | Our names on npm ships, and nothing proves it (What it states, published) | [Our names on npm](npm.md#OurNamesOnNpm) | ghalaax |  |

### Owns

| Node | Kind | State |
|---|---|---|
| [Our names on npm](npm.md#OurNamesOnNpm) | Decision |  |
| [Claude](people.md#Claude) | Actor |  |
| [ghalaax](people.md#Ghalaax) | Actor |  |
| [The runner of GitHub Actions](people.md#GitHubRunner) | Actor |  |
| [Trame's team](people.md#Trame) | Actor |  |

<a id="trame"></a>

## trame

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `package-newer` | ci 0.16.0 is out, the reference names 0.15.0: trame upgrade ci moves it | [The library of continuous integration](packages.md#ContinuousIntegration) | trame |  |
| warning | `shipment-awaits` | To ship: The people of the repository is unknown | [The next version](sdlc.md#NextVersion) | trame |  |
| warning | `artifact-stale` | Built from code that has changed since, or by another engine than the one pinned: trame ship builds it again | [The people of the repository](sdlc.md#TheLibrary) | trame |  |
| warning | `package-newer` | std 0.52.0 is out, the reference names 0.51.0: trame upgrade std moves it | [std](taken.md#stdLibrary) | trame |  |

### Owns

| Node | Kind | State |
|---|---|---|
| [The library of continuous integration](packages.md#ContinuousIntegration) | Package |  |
| [The judgment](packages.md#Judgment) | Package |  |
| [Trame](packages.md#Language) | Package |  |
| [Who acts is declared once](product.md#DeclaredOnce) | Goal |  |
| [Version 0.1.0](releases.md#R0_1_0) | Release |  |
| [Version 0.2.0](releases.md#R0_2_0) | Release |  |
| [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided) | Architecture decision | **held** |
| [The next version](sdlc.md#NextVersion) | Shipment | **unknown** |
| [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging) | Technical choice | **held** |
| [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | Decision |  |
| [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | Artefact | **held** |
| [The files that run it elsewhere](sdlc.md#RunnersWritten) | Shipment | **held** |
| [What it states, published](sdlc.md#StatementsPublished) | Obligation |  |
| [The people of the repository](sdlc.md#TheLibrary) | Artefact | **unknown** |
| [How a version is made](sdlc.md#VersionMode) | Policy |  |
| [Browser](taken.md#Browser) | Environment |  |
| [commands](taken.md#commandsLibrary) | Package |  |
| [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken) | Technical choice | **held** |
| [documents](taken.md#documentsLibrary) | Package |  |
| [Local](taken.md#Local) | Environment |  |
| [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken) | Technical choice | **held** |
| [std](taken.md#stdLibrary) | Package |  |
| [Taken from the libraries](taken.md#TakenFromTheLibraries) | Architecture decision | **held** |

## unassigned

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `not-connected-to-root` | Connected to no root (goal, architecture rule) | [Our names on npm](npm.md#OurNamesOnNpm) | to be assigned |  |
