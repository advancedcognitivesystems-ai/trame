# Owners

*What each person must decide, settle or watch on 16 December 2026, and what they own.*

| Owner | To decide or settle | Errors | To watch | Owns |
|---|---|---|---|---|
| trame | 0 | 0 | 7 | 32 |

<a id="trame"></a>

## trame

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `port-unrealized` | No realization, in any environment | [What the machine runs](machine.md#WhatTheMachineRuns) | trame |  |
| warning | `package-newer` | ci 0.15.0 is out, the reference names 0.14.0: trame upgrade ci moves it | [The library of continuous integration](packages.md#ContinuousIntegration) | trame |  |
| warning | `package-newer` | judgment 0.8.0 is out, the reference names 0.7.0: trame upgrade judgment moves it | [The judgment](packages.md#Judgment) | trame |  |
| warning | `package-newer` | team 0.2.0 is out, the reference names 0.1.0: trame upgrade team moves it | [The people of the repository](packages.md#People) | trame |  |
| warning | `package-newer` | std 0.51.0 is out, the reference names 0.50.0: trame upgrade std moves it | [std](packages.md#StandardLibrary) | trame |  |
| warning | `shipment-awaits` | To ship: The questions of the machine is unknown | [The next version](sdlc.md#NextVersion) | trame |  |
| warning | `artifact-stale` | Built from code that has changed since, or by another engine than the one pinned: trame ship builds it again | [The questions of the machine](sdlc.md#TheLibrary) | trame |  |

### Owns

| Node | Kind | State |
|---|---|---|
| [Git, installed](machine.md#GitInstalled) | Implementation |  |
| [The language the questions speak in.](machine.md#MachineLanguage) | Decision |  |
| [What the questions say](machine.md#MachineWords) | Message catalog |  |
| [Node's platforms](machine.md#NodePlatforms) | Standard |  |
| [Node, recent enough](machine.md#NodeRecentEnough) | Implementation |  |
| [The system, one the project runs on](machine.md#SystemSupported) | Implementation |  |
| [What the machine runs](machine.md#WhatTheMachineRuns) | Port |  |
| [The library of continuous integration](packages.md#ContinuousIntegration) | Package |  |
| [The judgment](packages.md#Judgment) | Package |  |
| [Trame](packages.md#Language) | Package |  |
| [The people of the repository](packages.md#People) | Package |  |
| [std](packages.md#StandardLibrary) | Package |  |
| [The machine is asked once](product.md#AskedOnce) | Goal |  |
| [Version 0.1.0](releases.md#R0_1_0) | Release |  |
| [Version 0.1.1](releases.md#R0_1_1) | Release |  |
| [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided) | Architecture decision | **held** |
| [The next version](sdlc.md#NextVersion) | Shipment | **unknown** |
| [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging) | Technical choice | **held** |
| [Its packages safe](sdlc.md#PackagesSafe) | Obligation |  |
| [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | Decision |  |
| [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | Artefact | **held** |
| [The files that run it elsewhere](sdlc.md#RunnersWritten) | Shipment | **held** |
| [What it states, published](sdlc.md#StatementsPublished) | Obligation |  |
| [The questions of the machine](sdlc.md#TheLibrary) | Artefact | **unknown** |
| [How a version is made](sdlc.md#VersionMode) | Policy |  |
| [Browser](taken.md#Browser) | Environment |  |
| [commands](taken.md#commandsLibrary) | Package |  |
| [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken) | Technical choice | **held** |
| [documents](taken.md#documentsLibrary) | Package |  |
| [Local](taken.md#Local) | Environment |  |
| [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken) | Technical choice | **held** |
| [Taken from the libraries](taken.md#TakenFromTheLibraries) | Architecture decision | **held** |
