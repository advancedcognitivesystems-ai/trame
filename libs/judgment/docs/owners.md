# Owners

*What each person must decide, settle or watch on 11 December 2026, and what they own.*

| Owner | To decide or settle | Errors | To watch | Owns |
|---|---|---|---|---|
| trame | 0 | 0 | 4 | 84 |

<a id="trame"></a>

## trame

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `rules-look-alike` | Computes the same kind of answer from the same kind of arguments as “A node reaches what it must” (trame), for the same need: if they can disagree, one amends or constrains the other; if they answer different questions, a more precise type says so | [A node never reaches what it must not](rules.md#NeverReaches) | trame |  |
| warning | `rules-look-alike` | Computes the same kind of answer from the same kind of arguments as “A node never reaches what it must not” (trame), for the same need: if they can disagree, one amends or constrains the other; if they answer different questions, a more precise type says so | [A node reaches what it must](rules.md#Reaches) | trame |  |
| warning | `shipment-awaits` | To ship: The judgment is unknown | [The next version](sdlc.md#NextVersion) | trame |  |
| warning | `artifact-stale` | Built from code that has changed since, or by another engine than the one pinned: trame ship builds it again | [The judgment](sdlc.md#TheLibrary) | trame |  |

### Owns

| Node | Kind | State |
|---|---|---|
| [Commands](effects.md#Commands) | Function | **held** |
| [Effects](effects.md#Effects) | Vocabulary |  |
| [What the platform may do](effects.md#PlatformEffects) | Decision |  |
| [As the language says](hardening.md#AsTheLanguageSays) | Function | **held** |
| [Every warning an error](hardening.md#EveryWarning) | Function | **held** |
| [Hardening](hardening.md#Hardening) | Port |  |
| [A project judges harder than the language, never softer](hardening.md#HarderNeverSofter) | Architecture decision | **held** |
| [Raising](hardening.md#Raising) | Algebraic structure | **held** |
| [The decisions a shipment applies hold](obligations.md#Applied) | Requirement | **held** |
| [Criteria of the decisions applied](obligations.md#AppliedCriteria) | Acceptance criteria | **held** |
| [The artefacts a shipment ships are checked](obligations.md#Checked) | Requirement | **held** |
| [Criteria of the artefacts checked](obligations.md#CheckedCriteria) | Acceptance criteria | **held** |
| [Ways of checking](obligations.md#CheckWays) | Vocabulary |  |
| [Who calls a shipment's programs is identified](obligations.md#Identified) | Requirement | **held** |
| [Criteria of who calls](obligations.md#IdentifiedCriteria) | Acceptance criteria | **held** |
| [The artefacts a shipment ships were shipped first by those that precede it](obligations.md#Preceded) | Requirement | **held** |
| [Criteria of the stages](obligations.md#PrecededCriteria) | Acceptance criteria | **held** |
| [What people decided is published](obligations.md#Published) | Requirement | **held** |
| [Criteria of what is published](obligations.md#PublishedCriteria) | Acceptance criteria | **held** |
| [The data a shipment carries is reviewed](obligations.md#Reviewed) | Requirement | **held** |
| [Criteria of the data reviewed](obligations.md#ReviewedCriteria) | Acceptance criteria | **held** |
| [The project's rules hold](obligations.md#Ruled) | Requirement | **held** |
| [Criteria of the rules held](obligations.md#RuledCriteria) | Acceptance criteria | **held** |
| [The packages a shipment uses are safe](obligations.md#Safe) | Requirement | **held** |
| [Criteria of the packages safe](obligations.md#SafeCriteria) | Acceptance criteria | **held** |
| [The product a shipment serves holds](obligations.md#Served) | Requirement | **held** |
| [Criteria of the product served](obligations.md#ServedCriteria) | Acceptance criteria | **held** |
| [The code a shipment ships is verified](obligations.md#Verified) | Requirement | **held** |
| [Criteria of the code verified](obligations.md#VerifiedCriteria) | Acceptance criteria | **held** |
| [commands](packages.md#commandsLibrary) | Package |  |
| [The library of continuous integration](packages.md#ContinuousIntegration) | Package |  |
| [documents](packages.md#documentsLibrary) | Package |  |
| [Trame](packages.md#Language) | Package |  |
| [The people of the repository](packages.md#People) | Package |  |
| [std](packages.md#StandardLibrary) | Package |  |
| [What code may do, said once](product.md#EffectsSaidOnce) | Goal |  |
| [Evidence holds what it says](product.md#EvidenceHolds) | Goal |  |
| [Each project judges as hard as it wants](product.md#JudgedAsAProjectWants) | Goal |  |
| [Rules applied, not written again](product.md#SharedRules) | Goal |  |
| [Versions that hold](product.md#VersionsThatHold) | Goal |  |
| [Version 0.1.0](releases.md#R0_1_0) | Release |  |
| [Version 0.2.0](releases.md#R0_2_0) | Release |  |
| [Version 0.3.0](releases.md#R0_3_0) | Release |  |
| [Version 0.4.0](releases.md#R0_4_0) | Release |  |
| [Version 0.5.0](releases.md#R0_5_0) | Release |  |
| [Directions](rules.md#Directions) | Vocabulary |  |
| [As many links as asked](rules.md#Linked) | Requirement | **held** |
| [Criteria of as many links as asked](rules.md#LinkedCriteria) | Acceptance criteria | **held** |
| [A node never reaches what it must not](rules.md#NeverReaches) | Requirement | **held** |
| [Criteria of a node that never reaches what it must not](rules.md#NeverReachesCriteria) | Acceptance criteria | **held** |
| [A node reaches what it must](rules.md#Reaches) | Requirement | **held** |
| [Criteria of a node that reaches what it must](rules.md#ReachesCriteria) | Acceptance criteria | **held** |
| [Effects a node may not have](rules.md#WithoutEffects) | Requirement | **held** |
| [Criteria of effects a node may not have](rules.md#WithoutEffectsCriteria) | Acceptance criteria | **held** |
| [Words of a vocabulary](rules.md#WordsOf) | Requirement | **held** |
| [Criteria of words of a vocabulary](rules.md#WordsOfCriteria) | Acceptance criteria | **held** |
| [Commands are made for each effect](scenarios.md#CommandsMade) | Scenario | **held** |
| [How the library's scenarios run](scenarios.md#HowTheScenariosRun) | Architecture decision | **held** |
| [Judged as the language says](scenarios.md#JudgedAsTheLanguage) | Scenario | **held** |
| [Judged strictly](scenarios.md#JudgedStrictly) | Scenario | **held** |
| [Judged as the language says](scenarios.md#LanguageJudgment) | Technical choice | **held** |
| [What the library's scenarios check](scenarios.md#ScenarioChecks) | Message catalog |  |
| [What the library's scenarios are given](scenarios.md#ScenarioData) | Decision |  |
| [Strict](scenarios.md#Strict) | Environment |  |
| [Judged strictly](scenarios.md#StrictJudgment) | Technical choice | **held** |
| [Test](scenarios.md#Test) | Environment |  |
| [The language the library speaks](scenarios.md#WordsLanguage) | Decision |  |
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
| [The judgment](sdlc.md#TheLibrary) | Artefact | **unknown** |
| [How a version is made](sdlc.md#VersionMode) | Policy |  |
| [Browser](taken.md#Browser) | Environment |  |
| [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken) | Technical choice | **held** |
| [Local](taken.md#Local) | Environment |  |
| [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken) | Technical choice | **held** |
| [Taken from the libraries](taken.md#TakenFromTheLibraries) | Architecture decision | **held** |

## unassigned

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `not-connected-to-root` | Connected to no root (goal, architecture rule) | [What the platform may do](effects.md#PlatformEffects) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: kindOf(sketch, c) === KindName.check (src/obligations.ts:139, never the way not written) | [The artefacts a shipment ships are checked](obligations.md#Checked) | to be assigned |  |
| warning | `branch-untested` | 2 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: sketch.nodes.find((n) => n.ref === component)?.field(FieldType.deps) (src/obligations.ts:183, never the way at line 183), kindOf(sketch, r) === KindName.entry (src/obligations.ts:185, never the way not written) | [Who calls a shipment's programs is identified](obligations.md#Identified) | to be assigned |  |
| warning | `branch-untested` | 2 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: seen.has(to) (src/obligations.ts:56, never the way at line 56), seen.has(from) (src/obligations.ts:64, never the way at line 64) | [The product a shipment serves holds](obligations.md#Served) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: e.name === p.edge (src/rules.ts:136, never the way not written) | [As many links as asked](rules.md#Linked) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: p.way (src/rules.ts:116, never the way not written) | [A node never reaches what it must not](rules.md#NeverReaches) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: p.way (src/rules.ts:99, never the way not written) | [A node reaches what it must](rules.md#Reaches) | to be assigned |  |
| warning | `branch-untested` | 3 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: counts.isEmpty(bad) (src/rules.ts:156, never the way at line 156), e.from === n.ref (src/rules.ts:159, never the way not written), d !== undefined (src/rules.ts:161, never the way not written) | [Effects a node may not have](rules.md#WithoutEffects) | to be assigned |  |
| warning | `branch-untested` | 3 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: (p.vocabulary.field(VocabularyField.words) as Record<string, unknown> \| undefined) (src/rules.ts:177, never the way at line 177), v instanceof Object (src/rules.ts:180, never the way at line 180), Array.isArray(x) (src/rules.ts:180, never the way at line 180) | [Words of a vocabulary](rules.md#WordsOf) | to be assigned |  |
