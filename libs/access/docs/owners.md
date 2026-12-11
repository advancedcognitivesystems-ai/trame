# Owners

*What each person must decide, settle or watch on 11 December 2026, and what they own.*

| Owner | To decide or settle | Errors | To watch | Owns |
|---|---|---|---|---|
| trame | 0 | 0 | 5 | 122 |

<a id="trame"></a>

## trame

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `port-unrealized` | No realization, in any environment | [A rule that guards a call](admission.md#Guarding) | trame |  |
| warning | `shipment-awaits` | To ship: The library of access is unknown | [The next version](sdlc.md#NextVersion) | trame |  |
| warning | `artifact-stale` | Built from code that has changed since, or by another engine than the one pinned: trame ship builds it again | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | trame |  |
| warning | `shipment-awaits` | To ship: The pull requests' workflow is unknown | [The files that run it elsewhere](sdlc.md#RunnersWritten) | trame |  |
| warning | `artifact-stale` | Built from code that has changed since, or by another engine than the one pinned: trame ship builds it again | [The library of access](sdlc.md#TheLibrary) | trame |  |

### Owns

| Node | Kind | State |
|---|---|---|
| [An account](accounts.md#Account) | Entity | **held** |
| [The accounts a product keeps](accounts.md#Accounts) | Port |  |
| [Accounts as records](accounts.md#AccountsAsRecords) | Function | **held** |
| [Identified by a session](accounts.md#BySession) | Function | **held** |
| [The secrets of a deployment](accounts.md#DeploymentSecrets) | Port |  |
| [The roles a person holds](accounts.md#Holder) | Entity | **held** |
| [Passwords](accounts.md#Passwords) | Port |  |
| [Tokens drawn by Node.js](accounts.md#RandomTokens) | Implementation | **held** |
| [The root account](accounts.md#RootAccount) | Function | **held** |
| [The root account is made at a deployment](accounts.md#RootMadeAtDeployment) | Architecture decision | **held** |
| [The first administrator](accounts.md#RootSettings) | Port |  |
| [What preparing the root account did](accounts.md#RootStates) | Vocabulary |  |
| [Scrypt, as OWASP says](accounts.md#ScryptParameters) | Standard |  |
| [Scrypt in Node.js](accounts.md#ScryptPasswords) | Implementation | **held** |
| [Secrets in memory](accounts.md#SecretsInMemory) | Function | **held** |
| [Secrets in the environment](accounts.md#SecretsInTheEnvironment) | Implementation |  |
| [The secrets a scenario gives](accounts.md#SecretsKept) | Port |  |
| [A session](accounts.md#Session) | Entity | **held** |
| [How a product's sessions are](accounts.md#SessionSettings) | Port |  |
| [The tokens of sessions](accounts.md#SessionTokens) | Port |  |
| [A session's token](accounts.md#TokenSize) | Standard |  |
| [Admitted by identity and roles](admission.md#AdmittedByRoles) | Function | **held** |
| [Who calls carries their attributes](admission.md#AttributesOfTheCaller) | Architecture decision | **held** |
| [The admission](admission.md#CallerAdmission) | Port |  |
| [Who calls is checked before the body](admission.md#CheckedBeforeTheBody) | Architecture decision | **held** |
| [A rule that guards a call](admission.md#Guarding) | Port |  |
| [Attribute-based access control](attributes.md#Abac) | Standard |  |
| [The attributes of who calls](attributes.md#SubjectAttributes) | Port |  |
| [How rules combine](combining.md#Combining) | Port |  |
| [How rules combine is the product's strategy](combining.md#CombiningChosenByTheProduct) | Architecture decision | **held** |
| [Deny overrides](combining.md#DenyOverrides) | Function | **held** |
| [Deny unless permit](combining.md#DenyUnlessPermit) | Function | **held** |
| [First applicable](combining.md#FirstApplicable) | Function | **held** |
| [Permit overrides](combining.md#PermitOverrides) | Function | **held** |
| [Permit unless deny](combining.md#PermitUnlessDeny) | Function | **held** |
| [XACML 3.0](combining.md#Xacml) | Standard |  |
| [The token a request carries](identification.md#BearerToken) | Function | **held** |
| [Who calls](identification.md#Identification) | Port |  |
| [The library of continuous integration](packages.md#ContinuousIntegration) | Package |  |
| [The library of data](packages.md#Data) | Package |  |
| [The judgment](packages.md#Judgment) | Package |  |
| [Trame](packages.md#Language) | Package |  |
| [The people of the repository](packages.md#People) | Package |  |
| [std](packages.md#StandardLibrary) | Package |  |
| [Callers known](product.md#CallersKnown) | Goal |  |
| [Identified by the provider](provider.md#ByProvider) | Implementation | **held** |
| [JSON Web Tokens, as OpenID Connect signs them](provider.md#JsonWebTokens) | Standard |  |
| [The keys the provider says](provider.md#KeysOfTheProvider) | Implementation |  |
| [The provider's keys](provider.md#ProviderKeys) | Port |  |
| [The provider a product trusts](provider.md#ProviderSettings) | Port |  |
| [OpenFGA's model](relations.md#OpenFgaModel) | Standard |  |
| [Relations](relations.md#Relations) | Port |  |
| [Relations as Zanzibar keeps them](relations.md#RelationsAsZanzibar) | Architecture decision | **held** |
| [Relations checked here](relations.md#RelationsHere) | Function | **held** |
| [A relationship](relations.md#Relationship) | Entity | **held** |
| [The product's model of relations](relations.md#RelationsModel) | Port |  |
| [Zanzibar's notation](relations.md#Zanzibar) | Standard |  |
| [Version 0.1.0](releases.md#R0_1_0) | Release |  |
| [Version 0.2.0](releases.md#R0_2_0) | Release |  |
| [Version 0.3.0](releases.md#R0_3_0) | Release |  |
| [What the library's scenarios check](scenarios.md#AccessChecks) | Message catalog |  |
| [What the scenarios give](scenarios.md#AccessData) | Decision |  |
| [Accounts identify their people](scenarios.md#AccountsIdentifyTheirPeople) | Scenario | **held** |
| [Accounts on a database in memory](scenarios.md#AccountsInMemory) | Technical choice | **held** |
| [The attributes the scenarios keep](scenarios.md#AttributesOfTheScenarios) | Technical choice | **held** |
| [Deny overrides, played](scenarios.md#CombinedDenyOverrides) | Scenario | **held** |
| [Deny unless permit, played](scenarios.md#CombinedDenyUnlessPermit) | Scenario | **held** |
| [First applicable, played](scenarios.md#CombinedFirstApplicable) | Scenario | **held** |
| [Permit overrides, played](scenarios.md#CombinedPermitOverrides) | Scenario | **held** |
| [Permit unless deny, played](scenarios.md#CombinedPermitUnlessDeny) | Scenario | **held** |
| [Decisions to combine](scenarios.md#CombiningSamples) | Decision |  |
| [Deny unless permit](scenarios.md#DeniedUnlessPermitted) | Environment |  |
| [Deny unless permit, where it is played](scenarios.md#DenyUnlessPermitPlayed) | Technical choice | **held** |
| [Every algorithm is played](scenarios.md#EachAlgorithmPlayed) | Architecture decision | **held** |
| [First applicable, where it is played](scenarios.md#FirstApplicablePlayed) | Technical choice | **held** |
| [First applicable](scenarios.md#FirstOne) | Environment |  |
| [Rules that guard a call](scenarios.md#GuardsDecideTheCall) | Scenario | **held** |
| [Hashed and drawn for real](scenarios.md#HashedForReal) | Technical choice | **held** |
| [The provider's keys, in memory](scenarios.md#KeysInMemory) | Function | **held** |
| [Judged as the language says](scenarios.md#LanguageJudgment) | Technical choice | **held** |
| [Permit overrides](scenarios.md#PermitFirst) | Environment |  |
| [Each algorithm where it is played](scenarios.md#PermitOverridesPlayed) | Technical choice | **held** |
| [Permit unless deny](scenarios.md#PermittedUnlessDenied) | Environment |  |
| [Permit unless deny, where it is played](scenarios.md#PermitUnlessDenyPlayed) | Technical choice | **held** |
| [Played on what a product runs](scenarios.md#PlayedAsAProductRuns) | Architecture decision | **held** |
| [A provider identifies its people](scenarios.md#ProviderIdentifiesItsPeople) | Scenario | **held** |
| [A provider in memory](scenarios.md#ProviderInMemory) | Technical choice | **held** |
| [A provider's sample](scenarios.md#ProviderSample) | Decision |  |
| [A provider](scenarios.md#ProviderTest) | Environment |  |
| [Relations of the scenarios](scenarios.md#RelationSamples) | Decision |  |
| [Relations follow the model](scenarios.md#RelationsFollowTheModel) | Scenario | **held** |
| [The root account made at a deployment](scenarios.md#RootAccountPrepared) | Scenario | **held** |
| [The model of the scenarios](scenarios.md#SampleModel) | Decision |  |
| [What the scenarios keep of their people](scenarios.md#ScenarioAttributes) | Function | **held** |
| [The model the scenarios follow](scenarios.md#ScenarioModel) | Function | **held** |
| [The provider of the scenarios](scenarios.md#ScenarioProvider) | Function | **held** |
| [The scenarios' first administrator](scenarios.md#ScenarioRoot) | Function | **held** |
| [Sessions of the scenarios](scenarios.md#ScenarioSessions) | Function | **held** |
| [The scenarios' settings](scenarios.md#ScenarioSettings) | Technical choice | **held** |
| [Signatures checked for real](scenarios.md#SignaturesForReal) | Technical choice | **held** |
| [Test](scenarios.md#Test) | Environment |  |
| [Its decisions applied](sdlc.md#DecisionsApplied) | Obligation |  |
| [Its functions verified](sdlc.md#FunctionsVerified) | Obligation |  |
| [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided) | Architecture decision | **held** |
| [The next version](sdlc.md#NextVersion) | Shipment | **unknown** |
| [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging) | Technical choice | **held** |
| [Its packages safe](sdlc.md#PackagesSafe) | Obligation |  |
| [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | Decision |  |
| [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | Artefact | **unknown** |
| [Its requirements held](sdlc.md#RequirementsServed) | Obligation |  |
| [The files that run it elsewhere](sdlc.md#RunnersWritten) | Shipment | **unknown** |
| [The library of access](sdlc.md#TheLibrary) | Artefact | **unknown** |
| [How a version is made](sdlc.md#VersionMode) | Policy |  |
| [Browser](taken.md#Browser) | Environment |  |
| [commands](taken.md#commandsLibrary) | Package |  |
| [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken) | Technical choice | **held** |
| [documents](taken.md#documentsLibrary) | Package |  |
| [Local](taken.md#Local) | Environment |  |
| [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken) | Technical choice | **held** |
| [Taken from the libraries](taken.md#TakenFromTheLibraries) | Architecture decision | **held** |
| [What the admission says](words.md#AccessWords) | Message catalog |  |
| [The language of the library's words](words.md#WordsLanguage) | Decision |  |

## unassigned

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `branch-untested` | 4 branches the scenarios do not run each way: play the case that takes the way left: session (src/code/accounts-as-records.ts:46, never the way not written), !had?.includes(role) (src/code/accounts-as-records.ts:50, never the way not written), had (src/code/accounts-as-records.ts:50, never the way not written), had?.includes(role) (src/code/accounts-as-records.ts:54, never the way not written) | [Accounts as records](accounts.md#AccountsAsRecords) | to be assigned |  |
| warning | `branch-untested` | 3 branches the scenarios do not run each way: play the case that takes the way left: error (src/code/scrypt-passwords.ts:12, never the way at line 12), name !== s.name \|\| salt === undefined \|\| hash === undefined (src/code/scrypt-passwords.ts:21, never the way at line 21), key.length === expected.length (src/code/scrypt-passwords.ts:24, never the way not written) | [Scrypt in Node.js](accounts.md#ScryptPasswords) | to be assigned |  |
| warning | `branch-untested` | 2 branches the scenarios do not run each way: play the case that takes the way left: permits (src/admission.ts:60, never the way at line 60), !asked.carries.every((identity) => caller[identity] !== undefined) (src/admission.ts:70, never the way at line 70) | [Admitted by identity and roles](admission.md#AdmittedByRoles) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios do not run each way: play the case that takes the way left: errorD (src/combining.ts:64, never the way at line 64) | [Deny overrides](combining.md#DenyOverrides) | to be assigned |  |
| warning | `branch-untested` | 3 branches the scenarios do not run each way: play the case that takes the way left: decisions.includes(xacml.indeterminateDP) \|\| (errorP && (errorD \|\| denied)) (src/combining.ts:85, never the way at line 85), denied (src/combining.ts:87, never the way at line 87), errorD (src/combining.ts:88, never the way at line 88) | [Permit overrides](combining.md#PermitOverrides) | to be assigned |  |
| warning | `branch-untested` | 8 branches the scenarios do not run each way: play the case that takes the way left: values.isObject(said) (src/code/by-provider.ts:17, never the way at line 17), !header \|\| !claims \|\| header[jwt.algorithm] !== jwt.rs256 (src/code/by-provider.ts:30, never the way at line 30), values.isText(claims[jwt.audience]) (src/code/by-provider.ts:36, never the way at line 36), Array.isArray(claims[jwt.audience]) (src/code/by-provider.ts:36, never run), (starts !== undefined && starts > now) \|\| !values.isText(person) (src/code/by-provider.ts:42, never the way at line 42), settings.roles === undefined (src/code/by-provider.ts:43, never the way at line 43), settings.attributes (src/code/by-provider.ts:47, never the way at line 47), Array.isArray(roles) (src/code/by-provider.ts:51, never the way at line 51) | [Identified by the provider](provider.md#ByProvider) | to be assigned |  |
| warning | `branch-untested` | 8 branches the scenarios do not run each way: play the case that takes the way left: values.isObject(part) (src/relations.ts:140, never the way at line 140), Array.isArray(listed) (src/relations.ts:149, never the way at line 149), depth > fga.depth (src/relations.ts:153, never the way at line 153), made (src/relations.ts:155, never the way at line 155), !tupleset \|\| !then (src/relations.ts:175, never the way at line 175), difference (src/relations.ts:190, never the way not written), (await holds(difference[fga.base], user, relation, object, next)) (src/relations.ts:191, never the way not written), !(await records.find(relationships, tuple)) (src/relations.ts:199, never the way not written) | [Relations checked here](relations.md#RelationsHere) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios do not run each way: play the case that takes the way left: caller.person === data.person (src/scenarios.ts:108, never the way at line 108) | [What the scenarios keep of their people](scenarios.md#ScenarioAttributes) | to be assigned |  |
