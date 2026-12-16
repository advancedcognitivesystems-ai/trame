# Owners

*What each person must decide, settle or watch on 16 December 2026, and what they own.*

| Owner | To decide or settle | Errors | To watch | Owns |
|---|---|---|---|---|
| trame | 0 | 0 | 8 | 81 |

<a id="trame"></a>

## trame

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `package-newer` | commands 0.10.0 is out, the reference names 0.9.0: trame upgrade commands moves it | [commands](packages.md#commandsLibrary) | trame |  |
| warning | `package-newer` | ci 0.15.0 is out, the reference names 0.14.0: trame upgrade ci moves it | [The library of continuous integration](packages.md#ContinuousIntegration) | trame |  |
| warning | `package-newer` | documents 0.9.0 is out, the reference names 0.8.0: trame upgrade documents moves it | [documents](packages.md#documentsLibrary) | trame |  |
| warning | `package-newer` | judgment 0.8.0 is out, the reference names 0.7.0: trame upgrade judgment moves it | [The judgment](packages.md#Judgment) | trame |  |
| warning | `package-newer` | team 0.2.0 is out, the reference names 0.1.0: trame upgrade team moves it | [The people of the repository](packages.md#People) | trame |  |
| warning | `package-newer` | std 0.51.0 is out, the reference names 0.50.0: trame upgrade std moves it | [std](packages.md#StandardLibrary) | trame |  |
| warning | `shipment-awaits` | To ship: The library of signatures is unknown | [The next version](sdlc.md#NextVersion) | trame |  |
| warning | `artifact-stale` | Built from code that has changed since, or by another engine than the one pinned: trame ship builds it again | [The library of signatures](sdlc.md#TheLibrary) | trame |  |

### Owns

| Node | Kind | State |
|---|---|---|
| [The project whose people sign](keys.md#KeyedProject) | Decision |  |
| [Keys as their people publish them](keys.md#KeysAsTheirPeoplePublish) | Scenario | **held** |
| [What the scenarios of the keys check](keys.md#KeysChecksSaid) | Message catalog |  |
| [Compiled by the engine that plays them](keys.md#KeysCompiledByTheEngine) | Technical choice | **held** |
| [Keys not as published](keys.md#KeysNotAsPublished) | Scenario | **held** |
| [Keys published in the scenarios](keys.md#KeysOfTheScenarios) | Technical choice | **held** |
| [Played on a graph, published in memory](keys.md#KeysPlayedOnAGraph) | Architecture decision | **held** |
| [Keys published in memory](keys.md#KeysPublishedHere) | Function | **held** |
| [The keys a scenario publishes](keys.md#KeysPublishedKept) | Port |  |
| [Played on the project whose people sign](keys.md#PlayedOnTheKeyedProject) | Technical choice | **held** |
| [Which project the scenarios compile](keys.md#TheKeyedProject) | Function | **held** |
| [commands](packages.md#commandsLibrary) | Package |  |
| [The library of continuous integration](packages.md#ContinuousIntegration) | Package |  |
| [documents](packages.md#documentsLibrary) | Package |  |
| [The judgment](packages.md#Judgment) | Package |  |
| [Trame](packages.md#Language) | Package |  |
| [The people of the repository](packages.md#People) | Package |  |
| [std](packages.md#StandardLibrary) | Package |  |
| [Keys as their people publish them](product.md#KeysAsPublished) | Goal |  |
| [Evidence sealed as its project chooses](product.md#SealedAsChosen) | Goal |  |
| [Versions that hold](product.md#VersionsThatHold) | Goal |  |
| [GitHub's signing keys](published.md#GitHubSigningKeys) | Standard |  |
| [Keys checked on a machine](published.md#KeysCheckedOnAMachine) | Technical choice |  |
| [Keys checked where their people publish them](published.md#KeysCheckedWherePublished) | Architecture decision | **held** |
| [Keys](published.md#KeysOfTheActors) | Entry point | **held** |
| [What the keys command says](published.md#KeysWords) | Message catalog |  |
| [Where keys are published](published.md#PublishedKeys) | Port |  |
| [The library's commands](published.md#SignatureCommands) | Component |  |
| [Signing keys on GitHub](published.md#SigningKeysOnGitHub) | Implementation |  |
| [Version 0.1.0](releases.md#R0_1_0) | Release |  |
| [Version 0.1.1](releases.md#R0_1_1) | Release |  |
| [Version 0.2.0](releases.md#R0_2_0) | Release |  |
| [Every way checked](scenarios.md#EveryWayChecked) | Technical choice | **held** |
| [Git's key, as the machine has it](scenarios.md#GitsKeyAsTheMachineHasIt) | Scenario | **held** |
| [Git's key, read on the machine](scenarios.md#GitsKeyRead) | Technical choice | **held** |
| [The key at hand, in memory](scenarios.md#KeyOfTheScenarios) | Technical choice | **held** |
| [Judged as the language says](scenarios.md#LanguageJudgment) | Technical choice | **held** |
| [On the machine](scenarios.md#OnTheMachine) | Environment |  |
| [Played on what a project runs](scenarios.md#PlayedAsAProjectRuns) | Architecture decision | **held** |
| [What the scenarios check](scenarios.md#SealChecksSaid) | Message catalog |  |
| [Sealed as a project would](scenarios.md#SealedInOrder) | Technical choice | **held** |
| [Records sealed in the project's order](scenarios.md#SealedInTheProjectsOrder) | Scenario | **held** |
| [Seals of the scenarios](scenarios.md#SealSamples) | Decision |  |
| [Signatures checked by Node.js](scenarios.md#SignaturesChecked) | Scenario | **held** |
| [Test](scenarios.md#Test) | Environment |  |
| [Its code verified](sdlc.md#CodeVerified) | Obligation |  |
| [Its decisions applied](sdlc.md#DecisionsApplied) | Obligation |  |
| [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided) | Architecture decision | **held** |
| [The next version](sdlc.md#NextVersion) | Shipment | **unknown** |
| [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging) | Technical choice | **held** |
| [Its packages safe](sdlc.md#PackagesSafe) | Obligation |  |
| [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | Decision |  |
| [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | Artefact | **held** |
| [Its requirements held](sdlc.md#RequirementsServed) | Obligation |  |
| [The files that run it elsewhere](sdlc.md#RunnersWritten) | Shipment | **held** |
| [What it states, published](sdlc.md#StatementsPublished) | Obligation |  |
| [The library of signatures](sdlc.md#TheLibrary) | Artefact | **unknown** |
| [How a version is made](sdlc.md#VersionMode) | Policy |  |
| [Attribution](seals.md#Attribution) | Implementation | **held** |
| [Attribution, checked](seals.md#AttributionCheck) | Implementation | **held** |
| [What a seal covers](seals.md#CanonicalRecord) | Function | **held** |
| [What evidence is signed for](seals.md#EvidenceNamespace) | Decision |  |
| [Git's signing of commits](seals.md#GitSigning) | Standard |  |
| [Git's key for signing](seals.md#GitSigningKey) | Implementation | **held** |
| [The key at hand, in memory](seals.md#KeyInMemory) | Function | **held** |
| [The key a scenario gives](seals.md#KeysKept) | Port |  |
| [The checks of seals](seals.md#SealChecks) | Port |  |
| [Evidence sealed as its project chooses](seals.md#SealedByTheWaysChosen) | Architecture decision | **held** |
| [The ways of sealing](seals.md#SealWays) | Vocabulary |  |
| [Signatures](seals.md#Signatures) | Port |  |
| [The key at hand](seals.md#SigningKeys) | Port |  |
| [SSH signatures, checked](seals.md#SshSignatureCheck) | Implementation | **held** |
| [SSH signatures](seals.md#SshSignatureFormat) | Standard |  |
| [Signed by SSH key](seals.md#SshSignatures) | Implementation | **held** |
| [Browser](taken.md#Browser) | Environment |  |
| [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken) | Technical choice | **held** |
| [The library's keys command](taken.md#KeysCheckedHere) | Technical choice | **held** |
| [Local](taken.md#Local) | Environment |  |
| [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken) | Technical choice | **held** |
| [Taken from the libraries](taken.md#TakenFromTheLibraries) | Architecture decision | **held** |
| [The language of the library's words](words.md#WordsLanguage) | Decision |  |

## unassigned

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: !key \|\| !signer.keys.includes(key.public) (src/code/ssh-signatures.ts:14, never the way not written) | [Signed by SSH key](seals.md#SshSignatures) | to be assigned |  |
