# Owners

*What each person must decide, settle or watch on 10 December 2026, and what they own.*

| Owner | To decide or settle | Errors | To watch | Owns |
|---|---|---|---|---|
| trame | 0 | 0 | 2 | 57 |

<a id="trame"></a>

## trame

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `shipment-awaits` | To ship: The library of signatures is unknown | [The next version](sdlc.md#NextVersion) | trame |  |
| warning | `artifact-stale` | Built from code that has changed since, or by another engine than the one pinned: trame ship builds it again | [The library of signatures](sdlc.md#TheLibrary) | trame |  |

### Owns

| Node | Kind | State |
|---|---|---|
| [commands](packages.md#commandsLibrary) | Package |  |
| [The library of continuous integration](packages.md#ContinuousIntegration) | Package |  |
| [documents](packages.md#documentsLibrary) | Package |  |
| [The judgment](packages.md#Judgment) | Package |  |
| [Trame](packages.md#Language) | Package |  |
| [The people of the repository](packages.md#People) | Package |  |
| [std](packages.md#StandardLibrary) | Package |  |
| [Evidence sealed as its project chooses](product.md#SealedAsChosen) | Goal |  |
| [Versions that hold](product.md#VersionsThatHold) | Goal |  |
| [Version 0.1.0](releases.md#R0_1_0) | Release |  |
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
| [Local](taken.md#Local) | Environment |  |
| [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken) | Technical choice | **held** |
| [Taken from the libraries](taken.md#TakenFromTheLibraries) | Architecture decision | **held** |
| [The language of the library's words](words.md#WordsLanguage) | Decision |  |

## unassigned

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `branch-untested` | 1 branch the scenarios do not run each way: play the case that takes the way left: Array.isArray(v) (src/seals.ts:99, never the way at line 99) | [What a seal covers](seals.md#CanonicalRecord) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios do not run each way: play the case that takes the way left: text(keyParts.next()) !== format.ed25519 \|\| text(signature.next()) !== format.ed25519 \|\| text(space) !== namespace \|\| hash !== format.hash (src/code/ssh-signature-check.ts:46, never the way at line 46) | [SSH signatures, checked](seals.md#SshSignatureCheck) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios do not run each way: play the case that takes the way left: !key \|\| !signer.keys.includes(key.public) (src/code/ssh-signatures.ts:14, never the way not written) | [Signed by SSH key](seals.md#SshSignatures) | to be assigned |  |
