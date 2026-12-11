# Owners

*What each person must decide, settle or watch on 11 December 2026, and what they own.*

| Owner | To decide or settle | Errors | To watch | Owns |
|---|---|---|---|---|
| trame | 0 | 0 | 5 | 377 |

<a id="trame"></a>

## trame

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `shipment-awaits` | To ship: The standard library is unknown | [The next version](sdlc.md#NextVersion) | trame |  |
| warning | `artifact-stale` | Built from code that has changed since, or by another engine than the one pinned: trame ship builds it again | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | trame |  |
| warning | `shipment-awaits` | To ship: The pull requests' workflow is unknown | [The files that run it elsewhere](sdlc.md#RunnersWritten) | trame |  |
| warning | `artifact-stale` | Built from code that has changed since, or by another engine than the one pinned: trame ship builds it again | [The standard library](sdlc.md#TheLibrary) | trame |  |
| warning | `port-unrealized` | No realization, in any environment | [Where a package comes from](tooling.md#PackageSources) | trame |  |

### Owns

| Node | Kind | State |
|---|---|---|
| [Anyone](access.md#Anyone) | Audience |  |
| [The caller kept in memory](access.md#CallerInMemory) | Function | **held** |
| [The caller of the request](access.md#CallerOfTheRequest) | Implementation |  |
| [Each caller is kept to their own records](access.md#KeptToTheirOwn) | Architecture decision | **held** |
| [An entry point says who may call it](access.md#SaysItsAudience) | Architecture decision | **held** |
| [Who calls](access.md#TheCaller) | Port |  |
| [The operators](access.md#TheOperators) | Audience |  |
| [The system](access.md#TheSystem) | Audience |  |
| [Counts](algebra.md#Counts) | Algebraic structure | **held** |
| [Sequences](algebra.md#Sequences) | Algebraic structure | **held** |
| [Texts](algebra.md#Texts) | Algebraic structure | **held** |
| [Types of values](algebra.md#ValueTypes) | Algebraic structure | **held** |
| [Depth-first search](algorithms.md#DepthFirstSearch) | Standard |  |
| [Mulberry32](algorithms.md#Mulberry32) | Standard |  |
| [Multiplicative hashing](algorithms.md#MultiplicativeHash) | Standard |  |
| [Seeded draws](algorithms.md#SeededDraws) | Function | **held** |
| [SHA-256](algorithms.md#Sha256) | Standard |  |
| [Bring a run back](commands.md#BringBack) | Entry point | **held** |
| [How runs are brought back](commands.md#BringingBackSettings) | Port |  |
| [A library offers commands, a project chooses them](commands.md#CommandsOfALibrary) | Architecture decision | **held** |
| [What the library's commands say](commands.md#CommandWords) | Message catalog |  |
| [The library's commands](commands.md#LibraryCommands) | Component |  |
| [Make the repository's site](commands.md#MakeSite) | Entry point | **held** |
| [Merge a pull request](commands.md#MergePullRequest) | Entry point | **held** |
| [Open a pull request](commands.md#OpenPullRequest) | Entry point | **held** |
| [Propagate](commands.md#Propagate) | Entry point | **held** |
| [How a version is carried](commands.md#PropagationSettings) | Port |  |
| [How pull requests are opened](commands.md#PullRequestSettings) | Port |  |
| [How a site is made](commands.md#SiteSettings) | Port |  |
| [ECMAScript](ecmascript.md#EcmaScript) | Standard |  |
| [ECMAScript reserved words](ecmascript.md#EcmaScriptReservedWords) | Vocabulary |  |
| [ECMAScript types](ecmascript.md#EcmaScriptTypes) | Standard |  |
| [Text run as code](ecmascript.md#TextAsCode) | Vocabulary |  |
| [Unicode escape of a text](ecmascript.md#UnicodeEscape) | Standard |  |
| [The engine is a provider](engine.md#EngineAsAProvider) | Architecture decision | **held** |
| [What the engine's adapters say](engine.md#EngineWords) | Message catalog |  |
| [Evidence kept in memory](engine.md#EvidenceInMemory) | Function | **held** |
| [Recorded by the engine](engine.md#EvidenceInTheEngine) | Implementation |  |
| [The evidence a scenario keeps](engine.md#EvidenceKept) | Port |  |
| [Reading a language](engine.md#LanguageReading) | Port |  |
| [A project compiled by the engine that plays the scenario](engine.md#ProjectCompiledHere) | Implementation | **held** |
| [The project's evidence](engine.md#ProjectEvidence) | Port |  |
| [The project the engine prepared](engine.md#ProjectInTheEngine) | Implementation |  |
| [The project of a scenario](engine.md#ProjectOfTheScenario) | Port |  |
| [Read by the engine](engine.md#ReadByTheEngine) | Implementation | **held** |
| [Trame references](engine.md#ReferenceSyntax) | Standard |  |
| [The project at hand](engine.md#TheProject) | Port |  |
| [WAI-ARIA](html.md#Aria) | Standard |  |
| [CSS](html.md#Css) | Standard |  |
| [HTML](html.md#Html) | Standard |  |
| [SVG](html.md#Svg) | Standard |  |
| [Bash scripts](languages.md#BashScripts) | Standard |  |
| [Bash](languages.md#BashScriptsRead) | Language | **held** |
| [CSS style sheets](languages.md#CssStyleSheets) | Language | **held** |
| [HTML markup](languages.md#HtmlMarkup) | Language | **held** |
| [tree-sitter queries](languages.md#TreeSitterQueries) | Standard |  |
| [TypeScript](languages.md#TypeScript) | Language | **held** |
| [TypeScript's configuration of a project](languages.md#TypeScriptConfiguration) | Standard |  |
| [TypeScript's libraries of types](languages.md#TypeScriptLibraries) | Standard |  |
| [Globals that reach outside](languages.md#WorldGlobals) | Vocabulary |  |
| [YAML](languages.md#Yaml) | Standard |  |
| [YAML documents](languages.md#YamlDocuments) | Language | **held** |
| [ISO 8601 dates](measures.md#Iso8601) | Standard |  |
| [Language tags](measures.md#LanguageTags) | Standard |  |
| [Ratio](measures.md#Ratio) | Quantity |  |
| [Semantic versioning](measures.md#SemanticVersioning) | Standard |  |
| [The language the symbols of units are written in: the same in most languages, as the SI writes them.](measures.md#SymbolsLanguage) | Decision |  |
| [Time](measures.md#Time) | Quantity |  |
| [Units of measure](measures.md#UnitsOfMeasure) | Standard |  |
| [Symbols of units](measures.md#UnitSymbols) | Message catalog |  |
| [The library of continuous integration](packages.md#ContinuousIntegration) | Package |  |
| [The judgment](packages.md#Judgment) | Package |  |
| [Trame](packages.md#Language) | Package |  |
| [The people of the repository](packages.md#People) | Package |  |
| [Abstract Factory](patterns.md#AbstractFactory) | Design pattern |  |
| [Adapter](patterns.md#Adapter) | Design pattern | **held** |
| [Bridge](patterns.md#Bridge) | Design pattern | **held** |
| [Command](patterns.md#Command) | Design pattern | **held** |
| [Plugin](patterns.md#Plugin) | Design pattern | **held** |
| [Repository](patterns.md#Repository) | Design pattern |  |
| [Strategy](patterns.md#Strategy) | Design pattern | **held** |
| [Animation frames](platform.md#AnimationFrames) | Port |  |
| [The screen kept awake, in memory](platform.md#AwakeInMemory) | Function | **held** |
| [The browser's frames](platform.md#BrowserFrames) | Implementation |  |
| [The browser's languages](platform.md#BrowserLanguages) | Implementation |  |
| [The browser loads the page](platform.md#BrowserLoading) | Implementation |  |
| [The browser keeps the preferences](platform.md#BrowserPreferences) | Implementation |  |
| [The browser's voice](platform.md#BrowserSpeech) | Implementation |  |
| [The browser keeps the screen awake](platform.md#BrowserWakeLock) | Implementation |  |
| [The device's services, as ports](platform.md#DeviceAsPorts) | Architecture decision | **held** |
| [Languages of the device](platform.md#DeviceLanguages) | Port |  |
| [Frames turned by hand](platform.md#FramesByHand) | Function | **held** |
| [Preferences kept in memory](platform.md#MemoryPreferences) | Function | **held** |
| [Loading of a page](platform.md#PageLoading) | Port |  |
| [Preferences](platform.md#PreferencesStore) | Port |  |
| [Screen kept awake](platform.md#ScreenAwake) | Port |  |
| [Whether the screen is kept awake](platform.md#ScreenKeptAwake) | Port |  |
| [What was said](platform.md#SpeechHeard) | Port |  |
| [Speech](platform.md#SpeechVoice) | Port |  |
| [A component in a browser starts with its page](platform.md#StartsWithThePage) | Architecture decision |  |
| [Time turned by hand](platform.md#TimeTurned) | Port |  |
| [A voice that writes down](platform.md#WrittenSpeech) | Function | **held** |
| [Who calls, named once](product.md#CallersNamed) | Goal |  |
| [Commands chosen, not written again](product.md#ChosenCommands) | Goal |  |
| [A published value is cited, not copied](product.md#CitedNotCopied) | Goal |  |
| [Known designs, named](product.md#KnownDesigns) | Goal |  |
| [Ports of the platform, realized once](product.md#RealizedOnce) | Goal |  |
| [Shared operations instead of literals](product.md#SharedOperations) | Goal |  |
| [Rules applied, not written again](product.md#SharedRules) | Goal |  |
| [Versions that hold](product.md#VersionsThatHold) | Goal |  |
| [Version 0.1.0](releases.md#R0_1_0) | Release |  |
| [Version 0.10.0](releases.md#R0_10_0) | Release |  |
| [Version 0.11.0](releases.md#R0_11_0) | Release |  |
| [Version 0.11.1](releases.md#R0_11_1) | Release |  |
| [Version 0.12.0](releases.md#R0_12_0) | Release |  |
| [Version 0.13.0](releases.md#R0_13_0) | Release |  |
| [Version 0.14.0](releases.md#R0_14_0) | Release |  |
| [Version 0.15.0](releases.md#R0_15_0) | Release |  |
| [Version 0.16.0](releases.md#R0_16_0) | Release |  |
| [Version 0.17.0](releases.md#R0_17_0) | Release |  |
| [Version 0.18.0](releases.md#R0_18_0) | Release |  |
| [Version 0.18.1](releases.md#R0_18_1) | Release |  |
| [Version 0.19.0](releases.md#R0_19_0) | Release |  |
| [Version 0.2.0](releases.md#R0_2_0) | Release |  |
| [Version 0.20.0](releases.md#R0_20_0) | Release |  |
| [Version 0.21.0](releases.md#R0_21_0) | Release |  |
| [Version 0.22.0](releases.md#R0_22_0) | Release |  |
| [Version 0.22.1](releases.md#R0_22_1) | Release |  |
| [Version 0.22.2](releases.md#R0_22_2) | Release |  |
| [Version 0.22.3](releases.md#R0_22_3) | Release |  |
| [Version 0.23.0](releases.md#R0_23_0) | Release |  |
| [Version 0.24.0](releases.md#R0_24_0) | Release |  |
| [Version 0.25.0](releases.md#R0_25_0) | Release |  |
| [Version 0.26.0](releases.md#R0_26_0) | Release |  |
| [Version 0.27.0](releases.md#R0_27_0) | Release |  |
| [Version 0.28.0](releases.md#R0_28_0) | Release |  |
| [Version 0.29.0](releases.md#R0_29_0) | Release |  |
| [Version 0.29.1](releases.md#R0_29_1) | Release |  |
| [Version 0.3.0](releases.md#R0_3_0) | Release |  |
| [Version 0.30.0](releases.md#R0_30_0) | Release |  |
| [Version 0.31.0](releases.md#R0_31_0) | Release |  |
| [Version 0.32.0](releases.md#R0_32_0) | Release |  |
| [Version 0.33.0](releases.md#R0_33_0) | Release |  |
| [Version 0.34.0](releases.md#R0_34_0) | Release |  |
| [Version 0.35.0](releases.md#R0_35_0) | Release |  |
| [Version 0.36.0](releases.md#R0_36_0) | Release |  |
| [Version 0.36.1](releases.md#R0_36_1) | Release |  |
| [Version 0.37.0](releases.md#R0_37_0) | Release |  |
| [Version 0.38.0](releases.md#R0_38_0) | Release |  |
| [Version 0.39.0](releases.md#R0_39_0) | Release |  |
| [Version 0.39.1](releases.md#R0_39_1) | Release |  |
| [Version 0.4.0](releases.md#R0_4_0) | Release |  |
| [Version 0.40.0](releases.md#R0_40_0) | Release |  |
| [Version 0.41.0](releases.md#R0_41_0) | Release |  |
| [Version 0.41.1](releases.md#R0_41_1) | Release |  |
| [Version 0.42.0](releases.md#R0_42_0) | Release |  |
| [Version 0.43.0](releases.md#R0_43_0) | Release |  |
| [Version 0.44.0](releases.md#R0_44_0) | Release |  |
| [Version 0.45.0](releases.md#R0_45_0) | Release |  |
| [Version 0.46.0](releases.md#R0_46_0) | Release |  |
| [Version 0.46.1](releases.md#R0_46_1) | Release |  |
| [Version 0.47.0](releases.md#R0_47_0) | Release |  |
| [Version 0.5.0](releases.md#R0_5_0) | Release |  |
| [Version 0.6.0](releases.md#R0_6_0) | Release |  |
| [Version 0.7.0](releases.md#R0_7_0) | Release |  |
| [Version 0.8.0](releases.md#R0_8_0) | Release |  |
| [Version 0.9.0](releases.md#R0_9_0) | Release |  |
| [The automatic merge](repository.md#AutoMerge) | Port |  |
| [The automatic merge, by GitHub's command line](repository.md#AutoMergeByGitHubCli) | Implementation |  |
| [The automatic merge, in a session of Claude Code](repository.md#AutoMergeInAClaudeSession) | Implementation |  |
| [The branches](repository.md#Branches) | Port |  |
| [Branches kept in memory](repository.md#BranchesInMemory) | Function | **held** |
| [The branches a scenario keeps](repository.md#BranchesKept) | Port |  |
| [An environment compared with its settings](repository.md#EnvironmentCompared) | Function | **held** |
| [The parts of an environment](repository.md#EnvironmentParts) | Vocabulary |  |
| [The artefact that keeps a shipment's evidence](repository.md#EvidenceArtefacts) | Decision |  |
| [Git's branches](repository.md#GitCliBranches) | Implementation |  |
| [Git's command line](repository.md#GitCommandLine) | Standard |  |
| [GitHub's ways of asking a merge once it holds](repository.md#GitHubAutoMerge) | Standard |  |
| [GitHub's pull requests, by its command line](repository.md#GitHubCliPullRequests) | Implementation |  |
| [GitHub's command line](repository.md#GitHubCliRepository) | Implementation |  |
| [GitHub's command line, for runs](repository.md#GitHubCliRuns) | Implementation |  |
| [GitHub's history of a path](repository.md#GitHubCommitsOfAPath) | Standard |  |
| [A site on GitHub Pages](repository.md#GitHubPagesSite) | Standard |  |
| [GitHub's API for pull requests](repository.md#GitHubPullRequestsApi) | Standard |  |
| [GitHub's API for a repository](repository.md#GitHubRepositoryApi) | Standard |  |
| [GitHub's runs and attestations](repository.md#GitHubRunsCli) | Standard |  |
| [A project's history on GitHub](repository.md#HistoryOnGitHub) | Function | **held** |
| [A page carries its day; its history is where the repository keeps it](repository.md#HistoryWhereTheRepositoryKeepsIt) | Architecture decision | **held** |
| [Where an identity is kept](repository.md#IdentityPlaces) | Vocabulary |  |
| [Merged by a person](repository.md#MergedByAPerson) | Function | **held** |
| [Merged once it holds, unless people decided](repository.md#MergedUnlessDecided) | Function | **held** |
| [Merged when it holds](repository.md#MergedWhenItHolds) | Function | **held** |
| [How GitHub merges a pull request](repository.md#MergeMethods) | Vocabulary |  |
| [How a pull request is merged](repository.md#Merging) | Port |  |
| [How a pull request merges is a strategy](repository.md#MergingAsStrategies) | Architecture decision | **held** |
| [Where a project is on GitHub](repository.md#PlaceOnGitHubSettings) | Port |  |
| [Pull requests](repository.md#PullRequests) | Port |  |
| [Pull requests kept in memory](repository.md#PullRequestsInMemory) | Function | **held** |
| [The pull requests a scenario keeps](repository.md#PullRequestsKept) | Port |  |
| [A repository on GitHub](repository.md#RepositoryApi) | Port |  |
| [A repository compared with its settings](repository.md#RepositoryCompared) | Function | **held** |
| [A repository kept in memory](repository.md#RepositoryInMemory) | Function | **held** |
| [The repositories a scenario keeps](repository.md#RepositoryKept) | Port |  |
| [The parts of a repository's settings](repository.md#RepositoryParts) | Vocabulary |  |
| [A repository is set by its project's graph](repository.md#RepositoryThroughItsApi) | Architecture decision | **held** |
| [The runs of a repository](repository.md#Runs) | Port |  |
| [What a run kept comes back by a pull request](repository.md#RunsBroughtBack) | Architecture decision | **held** |
| [Runs kept in memory](repository.md#RunsInMemory) | Function | **held** |
| [The runs a scenario keeps](repository.md#RunsKept) | Port |  |
| [A clock stopped](running.md#ClockStopped) | Function | **held** |
| [Serving HTTP](running.md#HttpServing) | Port |  |
| [Lines kept](running.md#LinesInMemory) | Function | **held** |
| [The lines printed](running.md#LinesKept) | Port |  |
| [Printing as it goes](running.md#LinesPrinted) | Port |  |
| [The machine's clock](running.md#MachineClock) | Implementation |  |
| [The machine's timers](running.md#MachineTimers) | Implementation | **held** |
| [A server of Node.js](running.md#NodeHttpServing) | Implementation |  |
| [A command that keeps running asks the machine through ports](running.md#RunningThroughPorts) | Architecture decision | **held** |
| [What a realization of this module says](running.md#RunningWords) | Message catalog |  |
| [The instant of the scenarios](running.md#ScenarioInstant) | Decision |  |
| [A server in memory](running.md#ServerInMemory) | Function | **held** |
| [The server asked](running.md#ServerKept) | Port |  |
| [The standard output](running.md#StandardOutput) | Implementation |  |
| [The clock](running.md#TheClock) | Port |  |
| [Timers](running.md#Waiting) | Port |  |
| [Each way of merging where it is played](scenarios.md#ByAPersonPlayed) | Technical choice | **held** |
| [Who calls, kept in memory](scenarios.md#CallerKeptInMemory) | Scenario | **held** |
| [The device, in memory](scenarios.md#DeviceInMemory) | Scenario | **held** |
| [Seeded draws keep their promise](scenarios.md#DrawsKeepTheirPromise) | Scenario | **held** |
| [Every way of merging is played](scenarios.md#EachWayOfMergingPlayed) | Architecture decision | **held** |
| [An environment kept in memory](scenarios.md#EnvironmentInMemoryKeeps) | Scenario | **held** |
| [The formats of the scenarios](scenarios.md#FormatsOfTheScenarios) | Technical choice | **held** |
| [The scenarios' history, on GitHub](scenarios.md#HistoryOfTheScenarios) | Technical choice | **held** |
| [A project's history on GitHub](scenarios.md#HistoryOnGitHubPlayed) | Scenario | **held** |
| [How the library's scenarios run](scenarios.md#HowTheScenariosRun) | Architecture decision | **held** |
| [In memory](scenarios.md#InMemory) | Technical choice | **held** |
| [Judged as the language says](scenarios.md#LanguageJudgment) | Technical choice | **held** |
| [The languages read by the engine](scenarios.md#LanguagesRead) | Scenario | **held** |
| [A command's line read, its answer written](scenarios.md#LinesReadAnswersWritten) | Scenario | **held** |
| [Merged by a person, played](scenarios.md#MergedByAPersonPlayed) | Scenario | **held** |
| [A pull request merged once it holds](scenarios.md#MergedOnceItHolds) | Scenario | **held** |
| [Merged unless people decided, played](scenarios.md#MergedUnlessDecidedPlayed) | Scenario | **held** |
| [Merged when it holds, played](scenarios.md#MergedWhenItHoldsPlayed) | Scenario | **held** |
| [Merged by a person](scenarios.md#MergingByAPerson) | Environment |  |
| [What the scenarios of merging check](scenarios.md#MergingChecks) | Message catalog |  |
| [Ways of merging, played](scenarios.md#MergingSamples) | Decision |  |
| [A version carried across the projects](scenarios.md#PropagatedInOrder) | Scenario | **held** |
| [A pull request opened](scenarios.md#PullRequestOpened) | Scenario | **held** |
| [Read by the engine that builds](scenarios.md#ReadInTheEngine) | Technical choice | **held** |
| [A repository kept in memory](scenarios.md#RepositoryInMemoryKeeps) | Scenario | **held** |
| [Running, in memory](scenarios.md#RunningInMemory) | Scenario | **held** |
| [A run brought back only when GitHub attests it](scenarios.md#RunsBroughtBackWhenAttested) | Scenario | **held** |
| [Where the scenarios' runs are brought back from](scenarios.md#ScenarioBringingBack) | Function | **held** |
| [What the library's scenarios check](scenarios.md#ScenarioChecks) | Message catalog |  |
| [A command's line, in the scenarios](scenarios.md#ScenarioCommand) | Decision |  |
| [What the library's scenarios are given](scenarios.md#ScenarioData) | Decision |  |
| [The language of the library's scenarios](scenarios.md#ScenarioLanguage) | Decision |  |
| [Where the scenarios' project is on GitHub](scenarios.md#ScenarioPlaceOnGitHub) | Function | **held** |
| [How the scenarios' versions are carried](scenarios.md#ScenarioPropagation) | Function | **held** |
| [How the scenarios' pull requests are opened](scenarios.md#ScenarioPullRequests) | Function | **held** |
| [The scenarios' settings](scenarios.md#ScenarioSettings) | Technical choice | **held** |
| [How the scenarios' site is made](scenarios.md#ScenarioSite) | Function | **held** |
| [A site made from its projects](scenarios.md#SiteMadeFromItsProjects) | Scenario | **held** |
| [Test](scenarios.md#Test) | Environment |  |
| [The tooling, in memory](scenarios.md#ToolingInMemory) | Scenario | **held** |
| [Waiting on the machine](scenarios.md#WaitingAsAPersonWould) | Technical choice | **held** |
| [Merged when it holds](scenarios.md#WhenItHolds) | Environment |  |
| [Merged when it holds, where it is played](scenarios.md#WhenItHoldsPlayed) | Technical choice | **held** |
| [Its callers identified](sdlc.md#CallersIdentified) | Obligation |  |
| [Its data reviewed](sdlc.md#DataReviewed) | Obligation |  |
| [Its decisions applied](sdlc.md#DecisionsApplied) | Obligation |  |
| [Its functions verified](sdlc.md#FunctionsVerified) | Obligation |  |
| [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided) | Architecture decision | **held** |
| [The next version](sdlc.md#NextVersion) | Shipment | **unknown** |
| [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging) | Technical choice | **held** |
| [Its packages safe](sdlc.md#PackagesSafe) | Obligation |  |
| [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | Decision |  |
| [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | Artefact | **unknown** |
| [Its requirements held](sdlc.md#RequirementsServed) | Obligation |  |
| [Its rules held](sdlc.md#RulesHeld) | Obligation |  |
| [The files that run it elsewhere](sdlc.md#RunnersWritten) | Shipment | **unknown** |
| [The standard library](sdlc.md#TheLibrary) | Artefact | **unknown** |
| [How a version is made](sdlc.md#VersionMode) | Policy |  |
| [Exit status](system.md#ExitStatus) | Standard |  |
| [Node.js process arguments](system.md#NodeArguments) | Standard |  |
| [Node.js command line and child processes](system.md#NodeCli) | Standard |  |
| [Node.js character encodings](system.md#NodeEncodings) | Standard |  |
| [Node.js events](system.md#NodeEvents) | Standard |  |
| [Node.js module specifiers](system.md#NodeModuleSpecifiers) | Standard |  |
| [Node.js process and console](system.md#NodeProcessApi) | Standard |  |
| [npm's command line](system.md#NpmCli) | Standard |  |
| [npm's manifest](system.md#NpmManifest) | Standard |  |
| [POSIX signals and errors](system.md#Posix) | Standard |  |
| [Browser](taken.md#Browser) | Environment |  |
| [commands](taken.md#commandsLibrary) | Package |  |
| [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken) | Technical choice | **held** |
| [documents](taken.md#documentsLibrary) | Package |  |
| [Local](taken.md#Local) | Environment |  |
| [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken) | Technical choice | **held** |
| [Taken from the libraries](taken.md#TakenFromTheLibraries) | Architecture decision | **held** |
| [Positions in a file](text.md#GnuPositions) | Standard |  |
| [Characters that do not show](text.md#InvisibleCharacters) | Standard |  |
| [JSON formatting](text.md#JsonFormatting) | Decision |  |
| [Text file](text.md#TextFile) | Standard |  |
| [Unified differences](text.md#UnifiedDiff) | Standard |  |
| [Formats of an answer](tooling.md#AnswerFormats) | Port |  |
| [Documents in JSON](tooling.md#AnswersInJson) | Function | **held** |
| [A browser kept in memory](tooling.md#BrowserInMemory) | Function | **held** |
| [Browser script](tooling.md#BrowserScripted) | Port |  |
| [The language the library's commands and tools speak in.](tooling.md#CommandLanguage) | Decision |  |
| [A command's line, read](tooling.md#CommandLineRead) | Function | **held** |
| [Commands, their lines read and their answers written](tooling.md#CommandLines) | Function | **held** |
| [Commands run in the engine](tooling.md#CommandsInTheEngine) | Implementation |  |
| [Where the earlier versions are read](tooling.md#EarlierVersions) | Port |  |
| [Project files](tooling.md#Files) | Port |  |
| [Files kept in memory](tooling.md#FilesInMemory) | Function | **held** |
| [Files written](tooling.md#FilesKept) | Port |  |
| [Headless browser](tooling.md#HeadlessBrowser) | Port |  |
| [Chromium without a screen](tooling.md#HeadlessChromium) | Decision |  |
| [What std's exposures say of a line](tooling.md#LineWords) | Message catalog |  |
| [Long options](tooling.md#LongOptions) | Standard |  |
| [The machine's files](tooling.md#MachineFiles) | Implementation |  |
| [What the machine must also have](tooling.md#MachineNeeds) | Port |  |
| [Node's command line](tooling.md#NodeProgramCommands) | Implementation |  |
| [Programs run by Node](tooling.md#NodeProgramRuns) | Implementation |  |
| [Where a package comes from](tooling.md#PackageOrigins) | Vocabulary |  |
| [Where a package comes from](tooling.md#PackageSources) | Port |  |
| [Playwright's API](tooling.md#PlaywrightApi) | Standard |  |
| [Chromium, driven by Playwright](tooling.md#PlaywrightBrowser) | Implementation |  |
| [Playwright's browser, installed](tooling.md#PlaywrightBrowserInstalled) | Implementation |  |
| [Playwright](tooling.md#PlaywrightPackage) | Package | **held** |
| [Commands of a program](tooling.md#ProgramCommands) | Port |  |
| [Programs run](tooling.md#ProgramRuns) | Port |  |
| [Programs run in memory](tooling.md#ProgramRunsInMemory) | Function | **held** |
| [The programs a scenario keeps: the file it says a program writes is written when that program runs.](tooling.md#ProgramRunsKept) | Port |  |
| [What repairs a project](tooling.md#ProjectRepairs) | Port |  |
| [The options of every command](tooling.md#StandardOptions) | Decision |  |
| [The SDLC's tooling is realized once](tooling.md#ToolingAsPorts) | Architecture decision | **held** |
| [What the library's tools say](tooling.md#ToolWords) | Message catalog |  |
| [List on several lines](typescript.md#ArrayLiteral) | Syntax element | **held** |
| [Type assertion](typescript.md#AsExpression) | Syntax element | **held** |
| [Assignment](typescript.md#Assignment) | Syntax element | **held** |
| [Async function of a block](typescript.md#AsyncBlockFunction) | Syntax element | **held** |
| [Waiting](typescript.md#Await) | Syntax element | **held** |
| [Call](typescript.md#Call) | Syntax element | **held** |
| [Constant](typescript.md#ConstDeclaration) | Syntax element | **held** |
| [Default import](typescript.md#DefaultImport) | Syntax element | **held** |
| [Documentation comment](typescript.md#DocBlock) | Syntax element | **held** |
| [Export](typescript.md#ExportDeclaration) | Syntax element | **held** |
| [Condition](typescript.md#IfStatement) | Syntax element | **held** |
| [List on one line](typescript.md#InlineArray) | Syntax element | **held** |
| [Comment](typescript.md#LineComment) | Syntax element | **held** |
| [Property access](typescript.md#MemberAccess) | Syntax element | **held** |
| [Title of a module](typescript.md#ModuleTitle) | Syntax element | **held** |
| [Import of names](typescript.md#NamedImport) | Syntax element | **held** |
| [Object on several lines](typescript.md#ObjectBlock) | Syntax element | **held** |
| [Object](typescript.md#ObjectLiteral) | Syntax element | **held** |
| [Object type](typescript.md#ObjectType) | Syntax element | **held** |
| [Optional property access](typescript.md#OptionalAccess) | Syntax element | **held** |
| [Optional property of a type](typescript.md#OptionalPropertySignature) | Syntax element | **held** |
| [Group](typescript.md#Parenthesized) | Syntax element | **held** |
| [Property](typescript.md#Property) | Syntax element | **held** |
| [Strict inequality](typescript.md#StrictInequality) | Syntax element | **held** |
| [Text](typescript.md#StringLiteral) | Syntax element | **held** |
| [The syntax of the programs written in TypeScript](typescript.md#TypeScriptSyntax) | Standard |  |
| [Union type](typescript.md#UnionType) | Syntax element | **held** |
| [CSSOM View](web.md#CssomView) | Standard |  |
| [HTTP](web.md#Http) | Standard |  |
| [Media Queries Level 5](web.md#MediaQueries5) | Standard |  |
| [Media types](web.md#MediaTypes) | Standard |  |
| [Screen Wake Lock API](web.md#ScreenWakeLockApi) | Standard |  |
| [Server-sent events](web.md#ServerSentEvents) | Standard |  |
| [UI events](web.md#UiEvents) | Standard |  |
| [URI](web.md#Uri) | Standard |  |
| [Web Audio API](web.md#WebAudioApi) | Standard |  |
| [Web Speech API](web.md#WebSpeechApi) | Standard |  |

## unassigned

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `branch-untested` | 1 branch the scenarios do not run each way: play the case that takes the way left: x.weight <= zero (src/code/algorithms/seeded-draws.ts:44, never the way at line 44) | [Seeded draws](algorithms.md#SeededDraws) | to be assigned |  |
| warning | `branch-untested` | 3 branches the scenarios do not run each way: play the case that takes the way left: run === undefined (src/code/commands/bring-back.ts:12, never the way at line 12), answer.records (src/code/commands/bring-back.ts:29, never the way at line 29), answer.dossiers (src/code/commands/bring-back.ts:30, never the way at line 30) | [Bring a run back](commands.md#BringBack) | to be assigned |  |
| warning | `branch-untested` | 4 branches the scenarios do not run each way: play the case that takes the way left: (req as CommandRequest).body?.options (src/code/commands/make-site.ts:11, never the way at line 11), (await run(g.dir, exporting, [engine.export, path(back(g.dir), page(g.at))])) !== exit.success (src/code/commands/make-site.ts:25, never the way at line 26), (await run(a.dir, shipping, [engine.ship, a.shipment, ...person])) !== exit.success (src/code/commands/make-site.ts:33, never the way at line 33), !files.exists(file) (src/code/commands/make-site.ts:35, never the way at line 35) | [Make the repository's site](commands.md#MakeSite) | to be assigned |  |
| warning | `branch-untested` | 8 branches the scenarios do not run each way: play the case that takes the way left: named !== undefined && !Number.isInteger(named) (src/code/commands/merge-pull-request.ts:15, never the way at line 15), number === undefined (src/code/commands/merge-pull-request.ts:17, never the way at line 17), !read (src/code/commands/merge-pull-request.ts:19, never the way at line 19), runs === undefined (src/code/commands/merge-pull-request.ts:24, never the way at line 24), (await pulls.files(repository, number)) (src/code/commands/merge-pull-request.ts:32, never the way at line 32), !(await pulls.merge(repository, number, method)) (src/code/commands/merge-pull-request.ts:36, never the way at line 36), branch === read.head (src/code/commands/merge-pull-request.ts:38, never the way not written), (await branches.update(read.base)) (src/code/commands/merge-pull-request.ts:38, never the way at line 38) | [Merge a pull request](commands.md#MergePullRequest) | to be assigned |  |
| warning | `branch-untested` | 5 branches the scenarios do not run each way: play the case that takes the way left: !title (src/code/commands/open-pull-request.ts:11, never the way at line 11), changed === undefined (src/code/commands/open-pull-request.ts:18, never the way at line 18), description (src/code/commands/open-pull-request.ts:32, never the way not written), !made (src/code/commands/open-pull-request.ts:33, never the way at line 33), (await pulls.mergeOnceItHolds(repository, made.number, method)) (src/code/commands/open-pull-request.ts:38, never the way at line 38) | [Open a pull request](commands.md#OpenPullRequest) | to be assigned |  |
| warning | `branch-untested` | 8 branches the scenarios do not run each way: play the case that takes the way left: at === undefined (src/code/commands/propagate.ts:14, never the way at line 14), !person (src/code/commands/propagate.ts:15, never the way at line 15), files.exists(described(p)) (src/code/commands/propagate.ts:20, never the way at line 20), text (src/code/commands/propagate.ts:23, never the way at line 23), (JSON.parse(text) as { libraries?: Record<string, unknown> }).libraries (src/code/commands/propagate.ts:23, never the way at line 23), needs.get(p.name) (src/code/commands/propagate.ts:28, never the way at line 28), (await run(p, writing, [engine.ship, p.runners, engine.by, person])) !== exit.success (src/code/commands/propagate.ts:54, never the way at line 54), (await run(p, building, [engine.build], p.day ? { [engine.today]: p.day } : undefined)) !== exit.success (src/code/commands/propagate.ts:57, never the way at line 58) | [Propagate](commands.md#Propagate) | to be assigned |  |
| warning | `branch-untested` | 3 branches the scenarios do not run each way: play the case that takes the way left: changes.get(known.get(number)?.head ?? texts.empty) (src/repository.ts:767, never the way at line 767), known.get(number)?.head (src/repository.ts:767, never the way at line 767), !read?.open (src/repository.ts:770, never the way at line 770) | [Pull requests kept in memory](repository.md#PullRequestsInMemory) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios do not run each way: play the case that takes the way left: states.get(repository) (src/repository.ts:424, never the way at line 424) | [A repository kept in memory](repository.md#RepositoryInMemory) | to be assigned |  |
| warning | `branch-untested` | 2 branches the scenarios do not run each way: play the case that takes the way left: !handler (src/code/running/server-in-memory.ts:37, never the way at line 37), chunk !== undefined (src/code/running/server-in-memory.ts:54, never the way not written) | [A server in memory](running.md#ServerInMemory) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios do not run each way: play the case that takes the way left: only !== undefined && counts.isEmpty(more) (src/code/tooling/answers-in-json.ts:21, never the way at line 21) | [Documents in JSON](tooling.md#AnswersInJson) | to be assigned |  |
| warning | `branch-untested` | 2 branches the scenarios do not run each way: play the case that takes the way left: pages.get(path) (src/tooling.ts:498, never the way at line 498), page.elements[selector]?.count (src/tooling.ts:501, never the way at line 501) | [A browser kept in memory](tooling.md#BrowserInMemory) | to be assigned |  |
| warning | `branch-untested` | 6 branches the scenarios do not run each way: play the case that takes the way left: trigger.type === TriggerType.command (src/code/tooling/command-line.ts:20, never the way at line 20), declared?.options (src/code/tooling/command-line.ts:21, never the way at line 21), option.takes (src/code/tooling/command-line.ts:44, never the way at line 44), rest.shift() (src/code/tooling/command-line.ts:44, never the way at line 44), option.takes && value !== true (src/code/tooling/command-line.ts:51, never the way not written), declared?.arguments (src/code/tooling/command-line.ts:53, never the way at line 53) | [A command's line, read](tooling.md#CommandLineRead) | to be assigned |  |
| warning | `branch-untested` | 5 branches the scenarios do not run each way: play the case that takes the way left: values.isObject(body) (src/code/tooling/command-lines.ts:28, never the way not written), r.trigger.type !== TriggerType.command (src/code/tooling/command-lines.ts:30, never the way at line 30), (req.body as { args?: readonly string[] } \| undefined)?.args (src/code/tooling/command-lines.ts:33, never the way at line 33), !isDocuments(answer.body) (src/code/tooling/command-lines.ts:38, never the way at line 38), values.isText(asked) (src/code/tooling/command-lines.ts:42, never the way at line 42) | [Commands, their lines read and their answers written](tooling.md#CommandLines) | to be assigned |  |
| warning | `branch-untested` | 3 branches the scenarios do not run each way: play the case that takes the way left: files.get(path) (src/tooling.ts:271, never the way at line 271), files.get(from) (src/tooling.ts:273, never the way at line 273), files.get(path) (src/tooling.ts:274, never the way at line 274) | [Files kept in memory](tooling.md#FilesInMemory) | to be assigned |  |
