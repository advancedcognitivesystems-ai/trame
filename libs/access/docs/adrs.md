# Architecture decisions

*The choices that shape the product without being values, in force on 7 December 2026: why each was taken, what was rejected, and the nodes that apply it.*

> **3 architecture decisions, 3 held by the nodes that apply them**

| Decision | Status | Applied by |
|---|---|---|
| [Who calls is checked before the body](admission.md#CheckedBeforeTheBody) | **held** | [Admitted by identity and roles](admission.md#AdmittedByRoles), [The admission](admission.md#CallerAdmission) |
| [Played on what a product runs](scenarios.md#PlayedAsAProductRuns) | **held** | [Accounts on a database in memory](scenarios.md#AccountsInMemory), [Hashed and drawn for real](scenarios.md#HashedForReal), [Judged as the language says](scenarios.md#LanguageJudgment), [A provider in memory](scenarios.md#ProviderInMemory), [The scenarios' settings](scenarios.md#ScenarioSettings), [Signatures checked for real](scenarios.md#SignaturesForReal) |
| [Taken from the libraries](taken.md#TakenFromTheLibraries) | **held** | [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken), [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken) |

## Access · Admission

<a id="CheckedBeforeTheBody"></a>

### Who calls is checked before the body

`CheckedBeforeTheBody` · `src/admission.ts:52` · status: **held**

The program asks the admission before the body of each entry point whose audience carries an identity: nothing in a body can forget it, and the body receives who calls.

Context: An audience that carried an identity was a promise: whoever reached its entry points called as one of it, and a body that wanted to know who called had nowhere to ask.

Consequences: A component of a product whose audiences carry an identity depends on the admission (libs/access) and chooses, where it runs, how callers are identified; its programs refuse an unidentified caller (401) or a role missing (403), and each body runs for its caller, kept to their own records.

| Rejected | Why |
|---|---|
| The body asks | a body that forgets lets anyone in, and nothing proves it does not |
| The HTTP server, chosen by environment | where the check is made would not be in the graph, and a command or a message would need another |

- Decided by: trame
- Serves: [Callers known](product.md#CallersKnown)
- Applied by: [The admission](admission.md#CallerAdmission), [Admitted by identity and roles](admission.md#AdmittedByRoles)

## Access · Scenarios

<a id="PlayedAsAProductRuns"></a>

### Played on what a product runs

`PlayedAsAProductRuns` · `src/scenarios.ts:270` · status: **held**

The library's scenarios play the accounts and the provider on Node.js's hashing, tokens and signatures: only the database, the clock, the caller and the provider's keys are in memory.

Context: What identifies a caller fails quietly: a hash compared badly, a signature not checked, a session that never ends. A double of it would prove nothing.

Consequences: The scenarios run the real hashing, tokens and signatures; a provider's tokens are a sample it signed once, the scenarios sign nothing.

| Rejected | Why |
|---|---|
| Doubles of the hashing and the signatures | they would agree with the scenarios, whatever Node.js does |

- Decided by: trame
- Serves: [Callers known](product.md#CallersKnown)
- Applied by: [Accounts on a database in memory](scenarios.md#AccountsInMemory), [Hashed and drawn for real](scenarios.md#HashedForReal), [A provider in memory](scenarios.md#ProviderInMemory), [Signatures checked for real](scenarios.md#SignaturesForReal), [The scenarios' settings](scenarios.md#ScenarioSettings), [Judged as the language says](scenarios.md#LanguageJudgment)

## Access · What it takes

<a id="TakenFromTheLibraries"></a>

### Taken from the libraries

`TakenFromTheLibraries` · `src/taken.ts:51` · status: **held**

The commands every project runs and its page, as the libraries compose them, taken whole.

Context: Every project runs the commands of libs/commands and shows its graph in libs/documents' page: the libraries compose what these need, with their reasons.

Consequences: The project takes each composition whole in its environments; what a release of a library adds reaches it with the release.

- Decided by: trame
- Serves: [Callers known](product.md#CallersKnown)
- Applied by: [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken), [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken)
- Adopts: [The commands, taken whole](../.trame/commands/docs/compositions.md#CommandsTakenWhole), [The documents' choices, taken whole](../.trame/documents/docs/compositions.md#DocumentsTakenWhole)
