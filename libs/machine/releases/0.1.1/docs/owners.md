# Owners

*What each person must decide, settle or watch on 1 December 2026, and what they own.*

| Owner | To decide or settle | Errors | To watch | Owns |
|---|---|---|---|---|
| trame | 0 | 0 | 6 | 28 |

<a id="trame"></a>

## trame

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `port-unrealized` | No realization, in any environment | [What the machine runs](machine.md#WhatTheMachineRuns) | trame |  |
| warning | `package-newer` | trame 143 is out, the reference names 142: trame upgrade trame moves it | [Trame](packages.md#Language) | trame |  |
| warning | `shipment-awaits` | To ship: The questions of the machine is unknown | [The next version](sdlc.md#NextVersion) | trame |  |
| warning | `artifact-stale` | Built from code that has changed since, or by another engine than the one pinned: trame ship builds it again | [The questions of the machine](sdlc.md#TheLibrary) | trame |  |
| warning | `package-newer` | commands 0.6.2 is out, the reference names 0.6.1: trame upgrade commands moves it | [commands](taken.md#commandsLibrary) | trame |  |
| warning | `package-newer` | documents 0.6.2 is out, the reference names 0.6.1: trame upgrade documents moves it | [documents](taken.md#documentsLibrary) | trame |  |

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
| [The next version](sdlc.md#NextVersion) | Shipment | **unknown** |
| [Its packages safe](sdlc.md#PackagesSafe) | Obligation |  |
| [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | Decision |  |
| [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | Artefact | **held** |
| [The files that run it elsewhere](sdlc.md#RunnersWritten) | Shipment | **held** |
| [The questions of the machine](sdlc.md#TheLibrary) | Artefact | **unknown** |
| [How a version is made](sdlc.md#VersionMode) | Policy |  |
| [Browser](taken.md#Browser) | Environment |  |
| [commands](taken.md#commandsLibrary) | Package |  |
| [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken) | Technical choice | **held** |
| [documents](taken.md#documentsLibrary) | Package |  |
| [Local](taken.md#Local) | Environment |  |
| [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken) | Technical choice | **held** |
| [Taken from the libraries](taken.md#TakenFromTheLibraries) | Architecture decision | **held** |
