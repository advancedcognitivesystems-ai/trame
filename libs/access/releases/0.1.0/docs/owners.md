# Owners

*What each person must decide, settle or watch on 7 December 2026, and what they own.*

| Owner | To decide or settle | Errors | To watch | Owns |
|---|---|---|---|---|
| trame | 0 | 0 | 5 | 66 |

<a id="trame"></a>

## trame

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `package-newer` | judgment 0.3.0 is out, the reference names 0.2.0: trame upgrade judgment moves it | [The judgment](packages.md#Judgment) | trame |  |
| warning | `shipment-awaits` | To ship: The library of access is unknown | [The next version](sdlc.md#NextVersion) | trame |  |
| warning | `artifact-not-built` | Not built yet: trame ship builds it | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | trame |  |
| warning | `shipment-awaits` | To ship: The pull requests' workflow is unknown | [The files that run it elsewhere](sdlc.md#RunnersWritten) | trame |  |
| warning | `artifact-not-built` | Not built yet: trame ship builds it | [The library of access](sdlc.md#TheLibrary) | trame |  |

### Owns

| Node | Kind | State |
|---|---|---|
| [An account](accounts.md#Account) | Entity | **held** |
| [The accounts a product keeps](accounts.md#Accounts) | Port |  |
| [Accounts as records](accounts.md#AccountsAsRecords) | Function | **held** |
| [Identified by a session](accounts.md#BySession) | Function | **held** |
| [The roles a person holds](accounts.md#Holder) | Entity | **held** |
| [Passwords](accounts.md#Passwords) | Port |  |
| [Tokens drawn by Node.js](accounts.md#RandomTokens) | Implementation | **held** |
| [Scrypt, as OWASP says](accounts.md#ScryptParameters) | Standard |  |
| [Scrypt in Node.js](accounts.md#ScryptPasswords) | Implementation | **held** |
| [A session](accounts.md#Session) | Entity | **held** |
| [How a product's sessions are](accounts.md#SessionSettings) | Port |  |
| [The tokens of sessions](accounts.md#SessionTokens) | Port |  |
| [A session's token](accounts.md#TokenSize) | Standard |  |
| [Admitted by identity and roles](admission.md#AdmittedByRoles) | Function | **held** |
| [The admission](admission.md#CallerAdmission) | Port |  |
| [Who calls is checked before the body](admission.md#CheckedBeforeTheBody) | Architecture decision | **held** |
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
| [What the library's scenarios check](scenarios.md#AccessChecks) | Message catalog |  |
| [What the scenarios give](scenarios.md#AccessData) | Decision |  |
| [Accounts identify their people](scenarios.md#AccountsIdentifyTheirPeople) | Scenario | **held** |
| [Accounts on a database in memory](scenarios.md#AccountsInMemory) | Technical choice | **held** |
| [Hashed and drawn for real](scenarios.md#HashedForReal) | Technical choice | **held** |
| [The provider's keys, in memory](scenarios.md#KeysInMemory) | Function | **held** |
| [Judged as the language says](scenarios.md#LanguageJudgment) | Technical choice | **held** |
| [Played on what a product runs](scenarios.md#PlayedAsAProductRuns) | Architecture decision | **held** |
| [A provider identifies its people](scenarios.md#ProviderIdentifiesItsPeople) | Scenario | **held** |
| [A provider in memory](scenarios.md#ProviderInMemory) | Technical choice | **held** |
| [A provider's sample](scenarios.md#ProviderSample) | Decision |  |
| [A provider](scenarios.md#ProviderTest) | Environment |  |
| [The provider of the scenarios](scenarios.md#ScenarioProvider) | Function | **held** |
| [Sessions of the scenarios](scenarios.md#ScenarioSessions) | Function | **held** |
| [The scenarios' settings](scenarios.md#ScenarioSettings) | Technical choice | **held** |
| [Signatures checked for real](scenarios.md#SignaturesForReal) | Technical choice | **held** |
| [Test](scenarios.md#Test) | Environment |  |
| [Its decisions applied](sdlc.md#DecisionsApplied) | Obligation |  |
| [Its functions verified](sdlc.md#FunctionsVerified) | Obligation |  |
| [The next version](sdlc.md#NextVersion) | Shipment | **unknown** |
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
