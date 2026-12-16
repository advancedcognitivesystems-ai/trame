# Owners

*What each person must decide, settle or watch on 16 December 2026, and what they own.*

| Owner | To decide or settle | Errors | To watch | Owns |
|---|---|---|---|---|
| trame | 0 | 0 | 4 | 52 |

<a id="trame"></a>

## trame

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `coverage-awaited` | 2 nodes of code a scenario or a rule's cases check, with branches they must run each way, and no measure of what they run that speaks of the code as it is: trame coverage measures it | evidence | trame |  |
| warning | `artifact-not-built` | Not built yet: trame ship builds it | [The npm workflow](sdlc.md#NpmWorkflow) | trame |  |
| warning | `shipment-awaits` | To ship: The npm workflow is unknown | [The files that run it elsewhere](sdlc.md#RunnersWritten) | trame |  |
| warning | `adoption-stale` | What it adopts has changed since it was adopted on 30 November 2026: to adopt again (trame evidence taken.TakenFromTheLibraries adopted --by trame), or to decide otherwise | [Taken from the libraries](taken.md#TakenFromTheLibraries) | trame |  |

### Owns

| Node | Kind | State |
|---|---|---|
| [GitHub Actions](github.md#GitHubActions) | Standard |  |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | Syntax element | **held** |
| [The actions that publish a site](github.md#PagesActions) | Decision |  |
| [The actions a workflow uses](github.md#PinnedActions) | Decision |  |
| [npm](npm.md#Npm) | Standard |  |
| [The judgment](packages.md#Judgment) | Package |  |
| [Trame](packages.md#Language) | Package |  |
| [The people of the repository](packages.md#People) | Package |  |
| [Each place is a writer](product.md#OneWriterPerPlace) | Goal |  |
| [A shipment runs elsewhere as it runs here](product.md#RunsElsewhere) | Goal |  |
| [Version 0.1.0](releases.md#R0_1_0) | Release |  |
| [Version 0.10.0](releases.md#R0_10_0) | Release |  |
| [Version 0.11.0](releases.md#R0_11_0) | Release |  |
| [Version 0.12.0](releases.md#R0_12_0) | Release |  |
| [Version 0.13.0](releases.md#R0_13_0) | Release |  |
| [Version 0.14.0](releases.md#R0_14_0) | Release |  |
| [Version 0.15.0](releases.md#R0_15_0) | Release |  |
| [Version 0.16.0](releases.md#R0_16_0) | Release |  |
| [Version 0.2.0](releases.md#R0_2_0) | Release |  |
| [Version 0.3.0](releases.md#R0_3_0) | Release |  |
| [Version 0.4.0](releases.md#R0_4_0) | Release |  |
| [Version 0.5.0](releases.md#R0_5_0) | Release |  |
| [Version 0.6.0](releases.md#R0_6_0) | Release |  |
| [Version 0.7.0](releases.md#R0_7_0) | Release |  |
| [Version 0.8.0](releases.md#R0_8_0) | Release |  |
| [Version 0.9.0](releases.md#R0_9_0) | Release |  |
| [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided) | Architecture decision | **held** |
| [The next version](sdlc.md#NextVersion) | Shipment | **held** |
| [How a version is published on npm](sdlc.md#NpmSettings) | Decision |  |
| [The npm workflow](sdlc.md#NpmWorkflow) | Artefact | **unknown** |
| [On npm](sdlc.md#OnNpm) | Shipment | **held** |
| [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging) | Technical choice | **held** |
| [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | Decision |  |
| [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | Artefact | **held** |
| [The files that run it elsewhere](sdlc.md#RunnersWritten) | Shipment | **unknown** |
| [What it states, published](sdlc.md#StatementsPublished) | Obligation |  |
| [The library of writers](sdlc.md#TheLibrary) | Artefact | **held** |
| [How a version is made](sdlc.md#VersionMode) | Policy |  |
| [A script of Bash](shell.md#ShellScript) | Syntax element | **held** |
| [Browser](taken.md#Browser) | Environment |  |
| [commands](taken.md#commandsLibrary) | Package |  |
| [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken) | Technical choice | **held** |
| [documents](taken.md#documentsLibrary) | Package |  |
| [Local](taken.md#Local) | Environment |  |
| [The company's names on npm, chosen](taken.md#NamesChosen) | Technical choice | **unknown** |
| [Our names on npm, here](taken.md#NamesOnNpmHere) | Function | **unknown** |
| [npm](taken.md#npmLibrary) | Package |  |
| [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken) | Technical choice | **held** |
| [What libs/npm offers, taken: PublishedFromAMachine](taken.md#PublishedTaken) | Technical choice | **held** |
| [std](taken.md#stdLibrary) | Package |  |
| [Taken from the libraries](taken.md#TakenFromTheLibraries) | Architecture decision | **unknown** |
| [A YAML document](yaml.md#YamlDocument) | Syntax element | **held** |
