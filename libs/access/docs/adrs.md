# Architecture decisions

*The choices that shape the product without being values, in force on 16 December 2026: why each was taken, what was rejected, and the nodes that apply it.*

> **9 architecture decisions, 8 held by the nodes that apply them**

| Decision | Status | Applied by |
|---|---|---|
| [The root account is made at a deployment](accounts.md#RootMadeAtDeployment) | **held** | [The secrets of a deployment](accounts.md#DeploymentSecrets), [The root account](accounts.md#RootAccount), [The first administrator](accounts.md#RootSettings), [What preparing the root account did](accounts.md#RootStates), [Secrets in memory](accounts.md#SecretsInMemory), [Secrets in the environment](accounts.md#SecretsInTheEnvironment), [The secrets a scenario gives](accounts.md#SecretsKept) |
| [Who calls is checked before the body](admission.md#CheckedBeforeTheBody) | **held** | [Admitted by identity and roles](admission.md#AdmittedByRoles), [The admission](admission.md#CallerAdmission), [A rule that guards a call](admission.md#Guarding) |
| [Who calls carries their attributes](admission.md#AttributesOfTheCaller) | **held** | [Admitted by identity and roles](admission.md#AdmittedByRoles), [The attributes of who calls](attributes.md#SubjectAttributes) |
| [How rules combine is the product's strategy](combining.md#CombiningChosenByTheProduct) | **held** | [How rules combine](combining.md#Combining), [Deny overrides](combining.md#DenyOverrides), [Deny unless permit](combining.md#DenyUnlessPermit), [First applicable](combining.md#FirstApplicable), [Permit overrides](combining.md#PermitOverrides), [Permit unless deny](combining.md#PermitUnlessDeny) |
| [Relations as Zanzibar keeps them](relations.md#RelationsAsZanzibar) | **held** | [Relations](relations.md#Relations), [Relations checked here](relations.md#RelationsHere), [A relationship](relations.md#Relationship) |
| [Played on what a product runs](scenarios.md#PlayedAsAProductRuns) | **held** | [Accounts on a database in memory](scenarios.md#AccountsInMemory), [The attributes the scenarios keep](scenarios.md#AttributesOfTheScenarios), [Hashed and drawn for real](scenarios.md#HashedForReal), [Judged as the language says](scenarios.md#LanguageJudgment), [The model read from its JSON, where it is played](scenarios.md#ModelReadFromJson), [Each way of trusting the provider where it is played](scenarios.md#ProviderAsSampled), [The provider for its people alone, where it is played](scenarios.md#ProviderForItsPeople), [A provider in memory](scenarios.md#ProviderInMemory), [The scenarios' settings](scenarios.md#ScenarioSettings), [Signatures checked for real](scenarios.md#SignaturesForReal) |
| [Every algorithm is played](scenarios.md#EachAlgorithmPlayed) | **held** | [Deny unless permit, where it is played](scenarios.md#DenyUnlessPermitPlayed), [First applicable, where it is played](scenarios.md#FirstApplicablePlayed), [Each algorithm where it is played](scenarios.md#PermitOverridesPlayed), [Permit unless deny, where it is played](scenarios.md#PermitUnlessDenyPlayed) |
| [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided) | **held** | [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging) |
| [Taken from the libraries](taken.md#TakenFromTheLibraries) | **unknown** | [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken), [The company's names on npm, chosen](taken.md#NamesChosen), [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken), [What libs/npm offers, taken: PublishedFromAMachine](taken.md#PublishedTaken) |

## Access · Accounts

<a id="RootMadeAtDeployment"></a>

### The root account is made at a deployment

`RootMadeAtDeployment` · `src/accounts.ts:345` · status: **held** · published

A product's first administrator is the person it decides, made by its deployment with a password given as a secret.

Context: A product administered through its own API needs a first administrator: nobody can grant the role to the first, and a console of its own would be a second way in.

Consequences: A deployment prepares the root account: the person the product decides, their first password a secret the deployment is given (read where it runs, never in the graph, never printed), holding the role that administers it; nothing when they hold it; an account of that name without the role is left to the operators. The person changes their password through the product.

| Rejected | Why |
|---|---|
| A password drawn and printed once | what a deployment prints is kept where it ran: a CI's log would hold it |
| A console of the product | a second way in, which nothing in the graph would guard |
| The first account to sign up | whoever reaches the product first would administer it |

- Decided by: trame
- Serves: [Callers known](product.md#CallersKnown)
- Applied by: [The first administrator](accounts.md#RootSettings), [The secrets of a deployment](accounts.md#DeploymentSecrets), [Secrets in the environment](accounts.md#SecretsInTheEnvironment), [The secrets a scenario gives](accounts.md#SecretsKept), [Secrets in memory](accounts.md#SecretsInMemory), [What preparing the root account did](accounts.md#RootStates), [The root account](accounts.md#RootAccount)

## Access · Admission

<a id="CheckedBeforeTheBody"></a>

### Who calls is checked before the body

`CheckedBeforeTheBody` · `src/admission.ts:90` · status: **held** · published

The program asks the admission before the body of each entry point whose audience carries an identity: nothing in a body can forget it, and the body receives who calls.

Context: An audience that carried an identity was a promise: whoever reached its entry points called as one of it, and a body that wanted to know who called had nowhere to ask.

Consequences: A component of a product whose audiences carry an identity depends on the admission (libs/access) and chooses, where it runs, how callers are identified; its programs refuse an unidentified caller (401) or a role missing (403), and each body runs for its caller, kept to their own records.

| Rejected | Why |
|---|---|
| The body asks | a body that forgets lets anyone in, and nothing proves it does not |
| The HTTP server, chosen by environment | where the check is made would not be in the graph, and a command or a message would need another |

- Decided by: trame
- Serves: [Callers known](product.md#CallersKnown)
- Applied by: [The admission](admission.md#CallerAdmission), [Admitted by identity and roles](admission.md#AdmittedByRoles), [A rule that guards a call](admission.md#Guarding)

<a id="AttributesOfTheCaller"></a>

### Who calls carries their attributes

`AttributesOfTheCaller` · `src/admission.ts:107` · status: **held** · published

A rule that guards a call reads the caller's attributes, given before it is asked, with those of the resource and of the moment it reads itself (access 0.3.0), as NIST's ABAC says.

Context: The rules that guard a call (access 0.2.0) read the resource and the moment, but of who calls only their identity and their roles: a support agent's limit, a person's department, could only become roles, one per value.

Consequences: A caller carries attributes: the claims a provider's settings name, then what each add-on of SubjectAttributes gives from the product's records, in its order; a guard compares them with the resource's. The admission gives them once, before the guards.

| Rejected | Why |
|---|---|
| A role per value | a limit of 25 francs and one of 50 would be two roles, and a rule could not compare a price with them |
| Each guard reads the caller's records | each guard would read them again, and the provider's claims would not be at hand |

- Decided by: trame
- Serves: [Callers known](product.md#CallersKnown)
- Applied by: [The attributes of who calls](attributes.md#SubjectAttributes), [Admitted by identity and roles](admission.md#AdmittedByRoles)

## Access · Combining

<a id="CombiningChosenByTheProduct"></a>

### How rules combine is the product's strategy

`CombiningChosenByTheProduct` · `src/combining.ts:136` · status: **held** · published

XACML 3.0's rule-combining algorithms are strategies of one port; a product chooses the one its rules are written for.

Context: Several rules may guard one entry point: a role, a relation to the resource, an attribute of it. How their answers make one decision is a choice products make differently (a forbidding rule that always wins, a permitting one that does), which XACML 3.0 names and specifies.

Consequences: The port Combining has XACML 3.0's rule-combining algorithms as strategies (deny-overrides, permit-overrides, first-applicable, deny-unless-permit, permit-unless-deny); a product chooses one by a binding, where its admission runs. The admission runs the body on Permit only.

| Rejected | Why |
|---|---|
| One algorithm for every product (as Cedar's: forbid overrides) | a product written for another way would have to bend its rules to it |
| A decision naming the algorithm, read by the admission | a strategy hidden in a body |

- Decided by: trame
- Serves: [Callers known](product.md#CallersKnown)
- Applied by: [How rules combine](combining.md#Combining), [Deny overrides](combining.md#DenyOverrides), [Permit overrides](combining.md#PermitOverrides), [First applicable](combining.md#FirstApplicable), [Deny unless permit](combining.md#DenyUnlessPermit), [Permit unless deny](combining.md#PermitUnlessDeny)

## Access · Relations

<a id="RelationsAsZanzibar"></a>

### Relations as Zanzibar keeps them

`RelationsAsZanzibar` · `src/relations.ts:210` · status: **held** · published

The schema in the graph, in OpenFGA's model; the links as data; an engine here, another elsewhere only when needed.

Context: Who may read or change a resource often follows from a link to it (the manager of the station a reservation is at), which neither a role nor an attribute says: Zanzibar keeps such links as relationships, and OpenFGA writes their schema as a model in JSON.

Consequences: A product decides its model in OpenFGA's JSON (schema 1.1) and answers RelationsModel with it; its links are records of the entity Relationship, written and removed while it runs; RelationsHere checks them, following the model to the depth OpenFGA's server allows. A server of OpenFGA, reading the same model, is one more strategy of Relations, written when a product needs it.

| Rejected | Why |
|---|---|
| Relations read from the fields of an entity | no link through another object (a station, a team), and every entity would carry the lists |
| A server of OpenFGA from the start | a service to run for every product, where the model and its links fit in its database |

- Decided by: trame
- Serves: [Callers known](product.md#CallersKnown)
- Applied by: [Relations checked here](relations.md#RelationsHere), [A relationship](relations.md#Relationship), [Relations](relations.md#Relations)

## Access · Scenarios

<a id="PlayedAsAProductRuns"></a>

### Played on what a product runs

`PlayedAsAProductRuns` · `src/scenarios.ts:504` · status: **held** · published

The library's scenarios play the accounts and the provider on Node.js's hashing, tokens and signatures: only the database, the clock, the caller and the provider's keys are in memory.

Context: What identifies a caller fails quietly: a hash compared badly, a signature not checked, a session that never ends. A double of it would prove nothing.

Consequences: The scenarios run the real hashing, tokens and signatures; a provider's tokens are a sample it signed once, the scenarios sign nothing.

| Rejected | Why |
|---|---|
| Doubles of the hashing and the signatures | they would agree with the scenarios, whatever Node.js does |

- Decided by: trame
- Serves: [Callers known](product.md#CallersKnown)
- Applied by: [Accounts on a database in memory](scenarios.md#AccountsInMemory), [Hashed and drawn for real](scenarios.md#HashedForReal), [A provider in memory](scenarios.md#ProviderInMemory), [Signatures checked for real](scenarios.md#SignaturesForReal), [The scenarios' settings](scenarios.md#ScenarioSettings), [Judged as the language says](scenarios.md#LanguageJudgment), [The attributes the scenarios keep](scenarios.md#AttributesOfTheScenarios), [Each way of trusting the provider where it is played](scenarios.md#ProviderAsSampled), [The provider for its people alone, where it is played](scenarios.md#ProviderForItsPeople), [The model read from its JSON, where it is played](scenarios.md#ModelReadFromJson)

<a id="EachAlgorithmPlayed"></a>

### Every algorithm is played

`EachAlgorithmPlayed` · `src/scenarios.ts:802` · status: **held** · published

Each strategy of Combining runs where a binding of the library's own chooses it: a product that chooses one reads it through its port, as these scenarios do.

Context: One environment chooses one realization of a port: five algorithms cannot all be chosen where the other scenarios run.

Consequences: An environment of the library's own for each algorithm but deny-overrides (chosen where the other scenarios run), with the binding that chooses it and the scenario that plays the same samples on it.

| Rejected | Why |
|---|---|
| The algorithms wired directly by the scenarios | a project that chooses one by a binding would find it reached directly, not through its port |

- Decided by: trame
- Serves: [Callers known](product.md#CallersKnown)
- Applied by: [Each algorithm where it is played](scenarios.md#PermitOverridesPlayed), [First applicable, where it is played](scenarios.md#FirstApplicablePlayed), [Deny unless permit, where it is played](scenarios.md#DenyUnlessPermitPlayed), [Permit unless deny, where it is played](scenarios.md#PermitUnlessDenyPlayed)

## Access · SDLC

<a id="MergedByPeopleWhenTheyDecided"></a>

### What people decided is merged by a person

`MergedByPeopleWhenTheyDecided` · `src/sdlc.ts:110` · status: **held** · published

A pull request that changes a lock waits for a person; any other is merged by GitHub once it holds.

Context: Most pull requests change code, which its checks prove; a few change what people decided (a lock), which a check cannot approve for them.

Consequences: The project chooses std's way MergedUnlessDecided: GitHub merges a pull request once it holds, unless it changes a lock; the workflow keeps it from merging then, and pull-request says why.

| Rejected | Why |
|---|---|
| Merged by GitHub whatever it changes | what people decided would reach main without a person |
| Merged by a person, always | each pull request would wait for a person, even one that changes nothing people decided |

- Decided by: trame
- Serves: [Callers known](product.md#CallersKnown)
- Applied by: [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging)

## Access · What it takes

<a id="TakenFromTheLibraries"></a>

### Taken from the libraries

`TakenFromTheLibraries` · `src/taken.ts:80` · status: **unknown** · published

The commands every project runs and its page, as the libraries compose them, taken whole.

Context: Every project runs the commands of libs/commands and shows its graph in libs/documents' page: the libraries compose what these need, with their reasons.

Consequences: The project takes each composition whole in its environments; what a release of a library adds reaches it with the release.

- Decided by: trame
- Serves: [Callers known](product.md#CallersKnown)
- Applied by: [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken), [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken), [The company's names on npm, chosen](taken.md#NamesChosen), [What libs/npm offers, taken: PublishedFromAMachine](taken.md#PublishedTaken)
- Adopts: [The commands, taken whole](../.trame/commands/docs/compositions.md#CommandsTakenWhole), [The documents' choices, taken whole](../.trame/documents/docs/compositions.md#DocumentsTakenWhole), [Published from a machine, taken whole](../.trame/npm/docs/publication.md#PublishedTakenWhole)
