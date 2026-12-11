# Owners

*What each person must decide, settle or watch on 11 December 2026, and what they own.*

| Owner | To decide or settle | Errors | To watch | Owns |
|---|---|---|---|---|
| trame | 0 | 0 | 5 | 93 |

<a id="trame"></a>

## trame

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `adoption-stale` | What it adopts has changed since it was adopted on 30 November 2026: to adopt again (trame evidence scenarios.PlayedOnARealGraph adopted --by trame), or to decide otherwise | [A command is played on a real graph](scenarios.md#PlayedOnARealGraph) | trame |  |
| warning | `shipment-awaits` | To ship: The commands of every project is unknown | [The next version](sdlc.md#NextVersion) | trame |  |
| warning | `artifact-stale` | Built from code that has changed since, or by another engine than the one pinned: trame ship builds it again | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | trame |  |
| warning | `shipment-awaits` | To ship: The pull requests' workflow is unknown | [The files that run it elsewhere](sdlc.md#RunnersWritten) | trame |  |
| warning | `artifact-stale` | Built from code that has changed since, or by another engine than the one pinned: trame ship builds it again | [The commands of every project](sdlc.md#TheLibrary) | trame |  |

### Owns

| Node | Kind | State |
|---|---|---|
| [Build](commands.md#Build) | Entry point | **held** |
| [Two builds compared](commands.md#BuildComparison) | Function | **held** |
| [The library's commands](commands.md#Commands) | Component |  |
| [What the commands say](commands.md#CommandWords) | Message catalog |  |
| [Coverage](commands.md#Coverage) | Entry point | **held** |
| [Dev](commands.md#Dev) | Entry point | **held** |
| [Debouncing of saves](commands.md#DevDebounce) | Decision |  |
| [The port of trame dev](commands.md#DevPort) | Decision |  |
| [Export](commands.md#Export) | Entry point | **held** |
| [An exported page carries its day](commands.md#ExportedForItsDay) | Architecture decision | **held** |
| [Payload](commands.md#Payload) | Entry point | **held** |
| [What the last change changed](commands.md#PayloadDifferences) | Function | **held** |
| [Plan](commands.md#Plan) | Entry point | **held** |
| [The graph rendered for a page](commands.md#RenderedPayload) | Function | **held** |
| [A date's documents as today's](commands.md#SameAsToday) | Function | **held** |
| [Snapshot](commands.md#Snapshot) | Entry point | **held** |
| [View](commands.md#View) | Entry point | **held** |
| [Why a view gives no document, said](commands.md#ViewRefused) | Function | **held** |
| [The language the commands speak](commands.md#WordsLanguage) | Decision |  |
| [The commands on a machine](compositions.md#CommandsOnAMachine) | Technical choice |  |
| [The commands, taken whole](compositions.md#CommandsTakenWhole) | Architecture decision |  |
| [The library of continuous integration](packages.md#ContinuousIntegration) | Package |  |
| [The renderers of documents](packages.md#Documents) | Package |  |
| [The judgment](packages.md#Judgment) | Package |  |
| [Trame](packages.md#Language) | Package |  |
| [The people of the repository](packages.md#People) | Package |  |
| [std](packages.md#StandardLibrary) | Package |  |
| [Commands every project runs, written once](product.md#WrittenOnce) | Goal |  |
| [Version 0.1.0](releases.md#R0_1_0) | Release |  |
| [Version 0.1.1](releases.md#R0_1_1) | Release |  |
| [Version 0.1.2](releases.md#R0_1_2) | Release |  |
| [Version 0.2.0](releases.md#R0_2_0) | Release |  |
| [Version 0.3.0](releases.md#R0_3_0) | Release |  |
| [Version 0.4.0](releases.md#R0_4_0) | Release |  |
| [Version 0.5.0](releases.md#R0_5_0) | Release |  |
| [Version 0.6.0](releases.md#R0_6_0) | Release |  |
| [Version 0.6.1](releases.md#R0_6_1) | Release |  |
| [Version 0.6.2](releases.md#R0_6_2) | Release |  |
| [Version 0.7.0](releases.md#R0_7_0) | Release |  |
| [Version 0.8.0](releases.md#R0_8_0) | Release |  |
| [Version 0.8.1](releases.md#R0_8_1) | Release |  |
| [Version 0.9.0](releases.md#R0_9_0) | Release |  |
| [A build writes the documents and the graph](scenarios.md#BuildWritesTheDocuments) | Scenario | **held** |
| [Compiled by the engine that plays them](scenarios.md#CompiledByTheEngine) | Technical choice | **held** |
| [What the scenarios run, measured](scenarios.md#CoverageOfTheSmallProject) | Scenario | **held** |
| [trame dev serves the page](scenarios.md#DevServesThePage) | Scenario | **held** |
| [Files in Markdown, the terminal in text](scenarios.md#DocumentsAsFiles) | Technical choice | **held** |
| [In the language libs/documents decided](scenarios.md#DocumentsLanguage) | Technical choice | **held** |
| [Figures in Mermaid and in text](scenarios.md#FiguresOfTheDocuments) | Technical choice | **held** |
| [The small project's history, on GitHub](scenarios.md#HistoryOfTheSmallProject) | Technical choice | **held** |
| [The page, as a project makes it](scenarios.md#PageAsAProjectMakesIt) | Technical choice | **held** |
| [A page exported](scenarios.md#PageExported) | Scenario | **held** |
| [The page's files and its reading, as on a machine](scenarios.md#PageFilesAsOnAMachine) | Technical choice | **held** |
| [The small project's page](scenarios.md#PageSample) | Decision |  |
| [A payload of the graph](scenarios.md#PayloadOfTheSmallProject) | Scenario | **held** |
| [After a build, nothing changes](scenarios.md#PlanAfterTheSameBuild) | Scenario | **held** |
| [A plan says what a build would change](scenarios.md#PlanSaysWhatChanges) | Scenario | **held** |
| [Without a build, a plan says so](scenarios.md#PlanWithoutABuild) | Scenario | **held** |
| [A command is played on a real graph](scenarios.md#PlayedOnARealGraph) | Architecture decision | **held** |
| [Played on a small project](scenarios.md#PlayedOnASmallProject) | Technical choice | **held** |
| [Views the scenarios ask for](scenarios.md#ScenarioViews) | Decision |  |
| [What the scenarios check](scenarios.md#ScenarioWords) | Message catalog |  |
| [Served](scenarios.md#Served) | Environment |  |
| [The small project, served](scenarios.md#ServedFromTheSmallProject) | Technical choice | **held** |
| [Who owns the small project](scenarios.md#SmallOwner) | Decision |  |
| [The small project](scenarios.md#SmallProject) | Decision |  |
| [Where the small project is on GitHub](scenarios.md#SmallProjectOnGitHub) | Function | **held** |
| [A snapshot writes the graph in force](scenarios.md#SnapshotTaken) | Scenario | **held** |
| [Test](scenarios.md#Test) | Environment |  |
| [Which project the scenarios compile](scenarios.md#TheSmallProject) | Function | **held** |
| [Where the small project is, on GitHub](scenarios.md#TheSmallProjectPlaced) | Technical choice | **held** |
| [The small project, served](scenarios.md#TheSmallProjectServed) | Implementation | **held** |
| [A view answers its document](scenarios.md#ViewAnswersItsDocument) | Scenario | **held** |
| [Waiting as a person would](scenarios.md#WaitingOnTheMachine) | Technical choice | **held** |
| [A command writes documents as a project does](scenarios.md#WrittenAsAProjectDoes) | Architecture decision | **held** |
| [Its callers identified](sdlc.md#CallersIdentified) | Obligation |  |
| [Its code verified](sdlc.md#CodeVerified) | Obligation |  |
| [Its decisions applied](sdlc.md#DecisionsApplied) | Obligation |  |
| [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided) | Architecture decision | **held** |
| [The next version](sdlc.md#NextVersion) | Shipment | **unknown** |
| [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging) | Technical choice | **held** |
| [Its packages safe](sdlc.md#PackagesSafe) | Obligation |  |
| [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | Decision |  |
| [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | Artefact | **unknown** |
| [Its requirements held](sdlc.md#RequirementsServed) | Obligation |  |
| [The files that run it elsewhere](sdlc.md#RunnersWritten) | Shipment | **unknown** |
| [The commands of every project](sdlc.md#TheLibrary) | Artefact | **unknown** |
| [How a version is made](sdlc.md#VersionMode) | Policy |  |
| [Browser](taken.md#Browser) | Environment |  |
| [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken) | Technical choice | **held** |
| [Local](taken.md#Local) | Environment |  |
| [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken) | Technical choice | **held** |
| [Taken from the libraries](taken.md#TakenFromTheLibraries) | Architecture decision | **held** |

## unassigned

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `branch-untested` | 12 branches the scenarios do not run each way: play the case that takes the way left: (n.result as { derived?: { node: string }[] } \| undefined)?.derived (src/code/comparison.ts:53, never run), e.from === n.id (src/code/comparison.ts:54, never run), n.diagnostics (src/code/comparison.ts:60, never the way at line 60), b.diagnostics (src/code/comparison.ts:61, never the way at line 61), x.fields \|\| x.result (src/code/comparison.ts:80, never the way not written), !hasIssue.has(key(i)) (src/code/comparison.ts:86, never the way at line 86), i.node === undefined (src/code/comparison.ts:89, never run), touched.has(s) (src/code/comparison.ts:93, never run), o.get(s) (src/code/comparison.ts:93, never run), nodes.get(id)?.title (src/code/comparison.ts:101, never the way at line 101), i.node === undefined (src/code/comparison.ts:103, never run), nodes.get(id)?.title (src/code/comparison.ts:117, never run) | [Two builds compared](commands.md#BuildComparison) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios do not run each way: play the case that takes the way left: b.asked (src/code/coverage.ts:21, never run) | [Coverage](commands.md#Coverage) | to be assigned |  |
| warning | `branch-untested` | 3 branches the scenarios do not run each way: play the case that takes the way left: (req as CommandRequest).body (src/code/dev.ts:20, never the way at line 20), asked === undefined \|\| asked === true (src/code/dev.ts:22, never the way at line 22), url === service.events (src/code/dev.ts:113, never the way not written) | [Dev](commands.md#Dev) | to be assigned |  |
| warning | `branch-untested` | 2 branches the scenarios do not run each way: play the case that takes the way left: (req as CommandRequest).body (src/code/export.ts:12, never the way at line 12), given?.file (src/code/export.ts:16, never the way not written) | [Export](commands.md#Export) | to be assigned |  |
| warning | `branch-untested` | 2 branches the scenarios do not run each way: play the case that takes the way left: doc.id !== DocumentName.snapshot (src/code/payload.ts:24, never run), historyOnly (src/code/payload.ts:25, never the way at line 25) | [Payload](commands.md#Payload) | to be assigned |  |
| warning | `branch-untested` | 11 branches the scenarios do not run each way: play the case that takes the way left: next.nodes.find((n) => n.ref === ref)?.title ?? prev.nodes.find((n) => n.ref === ref)?.title (src/code/differences.ts:19, never the way at line 19), !before.has(r) (src/code/differences.ts:25, never the way at line 25), r in prev.state.statuses && old !== s (src/code/differences.ts:30, never the way at line 31), old (src/code/differences.ts:32, never run), s (src/code/differences.ts:33, never run), !oldIssues.has(i.key) (src/code/differences.ts:40, never the way at line 40), i.owner (src/code/differences.ts:40, never run), !newIssues.has(i.key) (src/code/differences.ts:43, never the way at line 43), !o (src/code/differences.ts:49, never run), o.outcome !== r.outcome \|\| o.applied.join() !== r.applied.join() (src/code/differences.ts:50, never run), r.outcome === ResolutionOutcome.contested (src/code/differences.ts:53, never run) | [What the last change changed](commands.md#PayloadDifferences) | to be assigned |  |
| warning | `branch-untested` | 2 branches the scenarios do not run each way: play the case that takes the way left: (req as CommandRequest).body?.arguments (src/code/view.ts:10, never the way at line 10), view (src/code/view.ts:12, never the way at line 12) | [View](commands.md#View) | to be assigned |  |
| warning | `branch-untested` | 3 branches the scenarios do not run each way: play the case that takes the way left: a.refused (src/code/view-refused.ts:15, never the way at line 18, 19, never the way not written), a.view (src/code/view-refused.ts:18, never run), a.asked (src/code/view-refused.ts:18, never run) | [Why a view gives no document, said](commands.md#ViewRefused) | to be assigned |  |
