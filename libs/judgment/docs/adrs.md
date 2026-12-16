# Architecture decisions

*The choices that shape the product without being values, in force on 16 December 2026: why each was taken, what was rejected, and the nodes that apply it.*

> **5 architecture decisions, 4 held by the nodes that apply them**

| Decision | Status | Applied by |
|---|---|---|
| [A project judges harder than the language, never softer](hardening.md#HarderNeverSofter) | **held** | [As the language says](hardening.md#AsTheLanguageSays), [Every warning an error](hardening.md#EveryWarning), [Hardening](hardening.md#Hardening), [Raising](hardening.md#Raising) |
| [An entry point says who may call it](obligations.md#SaysItsAudience) | **held** | [Who calls a shipment's programs is identified](obligations.md#Identified) |
| [How the library's scenarios run](scenarios.md#HowTheScenariosRun) | **held** | [Judged as the language says](scenarios.md#LanguageJudgment), [Judged strictly](scenarios.md#StrictJudgment) |
| [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided) | **held** | [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging) |
| [Taken from the libraries](taken.md#TakenFromTheLibraries) | **unknown** | [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken), [The company's names on npm, chosen](taken.md#NamesChosen), [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken), [What libs/npm offers, taken: PublishedFromAMachine](taken.md#PublishedTaken) |

## Judgment · Hardening

<a id="HarderNeverSofter"></a>

### A project judges harder than the language, never softer

`HarderNeverSofter` · `src/hardening.ts:113` · status: **held** · published

A project raises the problems the language judges (a warning it will not leave, by its code), by a strategy of its own; the engine keeps the harder severity whatever the strategy answers.

Context: The language judges every project alike; a project that wants no missing owner, or no warning at all, has no way to say so, and a way to lower a problem would let it hide what the language guarantees.

Consequences: A project chooses a realization of Hardening by a binding where its build evaluates: AsTheLanguageSays, EveryWarning, or one of its own built on Raising (the codes it lists in a decision of its own); the engine keeps the harder of the two severities, and a way that would lower one is an error of the project (hardening-lowers).

| Rejected | Why |
|---|---|
| A decision the engine reads | one way only, the codes listed; a project that wants every warning raised, or to raise by kind, would wait for the engine |
| A rule of std, Raised | a broken rule is one error for all, not each problem raised where it is, with its owner |

- Decided by: trame
- Serves: [Each project judges as hard as it wants](product.md#JudgedAsAProjectWants)
- Applied by: [Raising](hardening.md#Raising), [Hardening](hardening.md#Hardening), [As the language says](hardening.md#AsTheLanguageSays), [Every warning an error](hardening.md#EveryWarning)

## Judgment · Obligations

<a id="SaysItsAudience"></a>

### An entry point says who may call it

`SaysItsAudience` · `src/obligations.ts:345` · status: **held** · published

Each entry point names its audience, and the graph checks it against what the entry point reaches: records that belong to someone (a person, a tenant) ask an audience that carries that identity. Stated in std until std 0.49.0, here since judgment 0.7.0, beside the family that proves it.

Context: Who may call an entry point decides whose records it may touch. Left unsaid, an entry point is open to whoever reaches it, and nothing tells a reader or a review that it is.

Consequences: Every entry point names its audience (an error otherwise); an audience nobody calls is for no trigger a person calls; an entry point that reaches records owned by a person or a tenant has an audience that carries one, or that reaches every owner's. A shipment whose policy applies Identified proves that each audience carrying an identity is identified where it runs (C7).

| Rejected | Why |
|---|---|
| Anyone by default | whatever is forgotten would be open, the classic hole |
| A role, as the SDLC's | a role names the people who sign evidence; an audience is a kind of caller, its members known only at run time |
| A word of a vocabulary | a word cannot say what its callers carry, nor be read against what an entry point reaches |

- Decided by: trame
- Serves: [Who calls, named once](../.trame/std/docs/product.md#CallersNamed)
- Applied by: [Who calls a shipment's programs is identified](obligations.md#Identified)

## Judgment · Scenarios

<a id="HowTheScenariosRun"></a>

### How the library's scenarios run

`HowTheScenariosRun` · `src/scenarios.ts:146` · status: **held** · published

The library judges itself as the language says, plays the strict way of judging through its port in an environment of its own.

Context: The library offers ways of judging to every project: its own scenarios prove that they keep their ports' promises, before any project relies on them.

Consequences: A project that judges harder chooses EveryWarning or one of its own (C4); the library leaves its warnings as points to watch.

| Rejected | Why |
|---|---|
| Strict judgment for the library itself | a library's warnings are often what its projects decide (a port nobody realizes here) |

- Decided by: trame
- Serves: [Each project judges as hard as it wants](product.md#JudgedAsAProjectWants), [What code may do, said once](product.md#EffectsSaidOnce)
- Applied by: [Judged as the language says](scenarios.md#LanguageJudgment), [Judged strictly](scenarios.md#StrictJudgment)

## Judgment · SDLC

<a id="MergedByPeopleWhenTheyDecided"></a>

### What people decided is merged by a person

`MergedByPeopleWhenTheyDecided` · `src/sdlc.ts:113` · status: **held** · published

A pull request that changes a lock waits for a person; any other is merged by GitHub once it holds.

Context: Most pull requests change code, which its checks prove; a few change what people decided (a lock), which a check cannot approve for them.

Consequences: The project chooses std's way MergedUnlessDecided: GitHub merges a pull request once it holds, unless it changes a lock; the workflow keeps it from merging then, and pull-request says why.

| Rejected | Why |
|---|---|
| Merged by GitHub whatever it changes | what people decided would reach main without a person |
| Merged by a person, always | each pull request would wait for a person, even one that changes nothing people decided |

- Decided by: trame
- Serves: [Versions that hold](product.md#VersionsThatHold)
- Applied by: [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging)

## Judgment · What it takes

<a id="TakenFromTheLibraries"></a>

### Taken from the libraries

`TakenFromTheLibraries` · `src/taken.ts:68` · status: **unknown** · published

The commands every project runs and its page, as the libraries compose them, taken whole.

Context: Every project runs the commands of libs/commands and shows its graph in libs/documents' page: the libraries compose what these need, with their reasons.

Consequences: The project takes each composition whole in its environments; what a release of a library adds reaches it with the release.

- Decided by: trame
- Serves: [Versions that hold](product.md#VersionsThatHold)
- Applied by: [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken), [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken), [The company's names on npm, chosen](taken.md#NamesChosen), [What libs/npm offers, taken: PublishedFromAMachine](taken.md#PublishedTaken)
- Adopts: [The commands, taken whole](../.trame/commands/docs/compositions.md#CommandsTakenWhole), [The documents' choices, taken whole](../.trame/documents/docs/compositions.md#DocumentsTakenWhole), [Published from a machine, taken whole](../.trame/npm/docs/publication.md#PublishedTakenWhole)
