# Architecture decisions

*The choices that shape the product without being values, in force on 10 December 2026: why each was taken, what was rejected, and the nodes that apply it.*

> **5 architecture decisions, 5 held by the nodes that apply them**

| Decision | Status | Applied by |
|---|---|---|
| [A project judges harder than the language, never softer](hardening.md#HarderNeverSofter) | **held** | [As the language says](hardening.md#AsTheLanguageSays), [Every warning an error](hardening.md#EveryWarning), [Hardening](hardening.md#Hardening), [Raising](hardening.md#Raising) |
| [How the library's scenarios run](scenarios.md#HowTheScenariosRun) | **held** | [Judged as the language says](scenarios.md#LanguageJudgment), [Sealed by attribution](scenarios.md#SealedInTheScenarios), [Judged strictly](scenarios.md#StrictJudgment) |
| [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided) | **held** | [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging) |
| [A record is sealed with what it says](seals.md#SealedWithWhatItSays) | **held** | [Attribution](seals.md#Attribution), [Signatures](seals.md#Signatures) |
| [Taken from the libraries](taken.md#TakenFromTheLibraries) | **held** | [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken), [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken) |

## Judgment · Hardening

<a id="HarderNeverSofter"></a>

### A project judges harder than the language, never softer

`HarderNeverSofter` · `src/hardening.ts:113` · status: **held**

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

## Judgment · Scenarios

<a id="HowTheScenariosRun"></a>

### How the library's scenarios run

`HowTheScenariosRun` · `src/scenarios.ts:184` · status: **held**

The library judges itself as the language says, plays the strict way of judging through its port in an environment of its own, and seals by attribution, as a project that keeps evidence does.

Context: The library offers ways of judging and a seal to every project: its own scenarios prove that they keep their ports' promises, before any project relies on them.

Consequences: A project that judges harder chooses EveryWarning or one of its own (C4); the library leaves its warnings as points to watch.

| Rejected | Why |
|---|---|
| Strict judgment for the library itself | a library's warnings are often what its projects decide (a port nobody realizes here) |

- Decided by: trame
- Serves: [Each project judges as hard as it wants](product.md#JudgedAsAProjectWants), [What code may do, said once](product.md#EffectsSaidOnce)
- Applied by: [Judged as the language says](scenarios.md#LanguageJudgment), [Judged strictly](scenarios.md#StrictJudgment), [Sealed by attribution](scenarios.md#SealedInTheScenarios)

## Judgment · SDLC

<a id="MergedByPeopleWhenTheyDecided"></a>

### What people decided is merged by a person

`MergedByPeopleWhenTheyDecided` · `src/sdlc.ts:101` · status: **held**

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

## Judgment · Seals

<a id="SealedWithWhatItSays"></a>

### A record is sealed with what it says

`SealedWithWhatItSays` · `src/seals.ts:47` · status: **held**

Each record of evidence carries the seal of what it says, made by a realization of Signatures that a project chooses where its commands run; the engine counts a record only while its seal matches.

Context: The evidence of the SDLC is a file anyone can edit: a record changed by hand would count as if the engine had written it, and a guide could only ask not to.

Consequences: Each record carries its seal; the compiler counts a record only while its seal matches, and says which one does not. A signature with a key is another realization of the same port.

| Rejected | Why |
|---|---|
| A key now | where keys live is a question still open; the seal changes nothing to how a record is given |
| No seal, a rule in the guide | a rule nobody checks protects nothing |

- Decided by: trame
- Serves: [Evidence holds what it says](product.md#EvidenceHolds)
- Applied by: [Signatures](seals.md#Signatures), [Attribution](seals.md#Attribution)

## Judgment · What it takes

<a id="TakenFromTheLibraries"></a>

### Taken from the libraries

`TakenFromTheLibraries` · `src/taken.ts:38` · status: **held**

The commands every project runs and its page, as the libraries compose them, taken whole.

Context: Every project runs the commands of libs/commands and shows its graph in libs/documents' page: the libraries compose what these need, with their reasons.

Consequences: The project takes each composition whole in its environments; what a release of a library adds reaches it with the release.

- Decided by: trame
- Serves: [Versions that hold](product.md#VersionsThatHold)
- Applied by: [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken), [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken)
- Adopts: [The commands, taken whole](../.trame/commands/docs/compositions.md#CommandsTakenWhole), [The documents' choices, taken whole](../.trame/documents/docs/compositions.md#DocumentsTakenWhole)
