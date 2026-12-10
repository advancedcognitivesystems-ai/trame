# Architecture decisions

*The choices that shape the product without being values, in force on 10 December 2026: why each was taken, what was rejected, and the nodes that apply it.*

> **4 architecture decisions, 4 held by the nodes that apply them**

| Decision | Status | Applied by |
|---|---|---|
| [Played on what a project runs](scenarios.md#PlayedAsAProjectRuns) | **held** | [Every way checked](scenarios.md#EveryWayChecked), [Git's key, read on the machine](scenarios.md#GitsKeyRead), [The key at hand, in memory](scenarios.md#KeyOfTheScenarios), [Judged as the language says](scenarios.md#LanguageJudgment), [Sealed as a project would](scenarios.md#SealedInOrder) |
| [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided) | **held** | [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging) |
| [Evidence sealed as its project chooses](seals.md#SealedByTheWaysChosen) | **held** | [Attribution](seals.md#Attribution), [Attribution, checked](seals.md#AttributionCheck), [Git's key for signing](seals.md#GitSigningKey), [The checks of seals](seals.md#SealChecks), [The ways of sealing](seals.md#SealWays), [Signatures](seals.md#Signatures), [The key at hand](seals.md#SigningKeys), [SSH signatures, checked](seals.md#SshSignatureCheck), [Signed by SSH key](seals.md#SshSignatures) |
| [Taken from the libraries](taken.md#TakenFromTheLibraries) | **held** | [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken), [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken) |

## Signatures · Scenarios

<a id="PlayedAsAProjectRuns"></a>

### Played on what a project runs

`PlayedAsAProjectRuns` · `src/scenarios.ts:181` · status: **held**

The ways are played on Node.js's hashing and signatures; only the key at hand is in memory.

Context: A seal that checks badly counts a forged record: a double of the hashing or of the verification would agree with the scenarios whatever Node.js does.

Consequences: The scenarios hash and verify for real; the signature they check is a sample ssh-keygen made once, its key thrown away; the key at hand is the one a scenario gives.

| Rejected | Why |
|---|---|
| Signing in the scenarios | it takes ssh-keygen and a key on the machine that plays them |

- Decided by: trame
- Serves: [Evidence sealed as its project chooses](product.md#SealedAsChosen)
- Applied by: [Judged as the language says](scenarios.md#LanguageJudgment), [Sealed as a project would](scenarios.md#SealedInOrder), [Every way checked](scenarios.md#EveryWayChecked), [The key at hand, in memory](scenarios.md#KeyOfTheScenarios), [Git's key, read on the machine](scenarios.md#GitsKeyRead)

## Signatures · SDLC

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

## Signatures · Seals

<a id="SealedByTheWaysChosen"></a>

### Evidence sealed as its project chooses

`SealedByTheWaysChosen` · `src/seals.ts:257` · status: **held**

Each record says the way that sealed it; a project chooses its ways in order, the engine knows them all.

Context: Every record was sealed by attribution, a law of the engine: it tells a record changed by hand, and proves no one's identity. A person who signs their commits with a key could not sign their evidence with it, and the language said how evidence is signed (a role's signature, the prelude's SignatureType).

Consequences: A project chooses its ways of sealing in order (Signatures, an extension point): SshSignatures first seals with the key at hand when the graph declares it as its signer's, Attribution seals every record. Each record says its way; the engine checks it by that way (SealChecks), and counts a signature only when its key is declared for its signer. The language no longer says how evidence is signed.

| Rejected | Why |
|---|---|
| A law of the language | how a project signs is its choice, as its other strategies |
| Keys fetched from GitHub at each build | every build would need the network; a check compares the declared keys with GitHub's |
| A record refused when its signer has no key | an agent in a container thrown away, a runner of GitHub, hold no durable key: their evidence is sealed by attribution, and says so |

- Decided by: trame
- Serves: [Evidence sealed as its project chooses](product.md#SealedAsChosen)
- Applied by: [Signatures](seals.md#Signatures), [The checks of seals](seals.md#SealChecks), [The ways of sealing](seals.md#SealWays), [Attribution](seals.md#Attribution), [Attribution, checked](seals.md#AttributionCheck), [The key at hand](seals.md#SigningKeys), [Git's key for signing](seals.md#GitSigningKey), [Signed by SSH key](seals.md#SshSignatures), [SSH signatures, checked](seals.md#SshSignatureCheck)

## Signatures · What it takes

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
