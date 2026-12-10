# Switches

*Every branch of the product's code (each if, conditional expression, switch, logical operator outside a condition and catch), classed by what decides it, as of 10 December 2026. A word of a decision compared is a way of doing chosen inside a body: a strategy hidden there, refused until it is a strategy of a port that a binding chooses. The others are catalogued, the classes the product's scenarios must run both ways first.*

> **23 branches in 6 bodies; 0 strategies hidden**

| Class | What decides it | Branches |
|---|---|---|
| Word of a decision | A decided value compared with a word: a way of doing chosen inside the body, refused | 0 |
| Rule | A decided value against what the body receives or is answered: a rule of the product | 1 |
| Data | What the body receives, or what a port answers with it: the product's data | 8 |
| Decided | A decided value alone: a flag, a threshold | 0 |
| Answer | What a port answers alone, or a failure caught | 9 |
| Own workings | Nothing the graph passes: the body's constants and its own values | 5 |

<a id="rule"></a>

## Rule

A decided value against what the body receives or is answered: a rule of the product

| Node | Place | Test | Condition | Decided by | Run by the scenarios |
|---|---|---|---|---|---|
| [SSH signatures, checked](seals.md#SshSignatureCheck) | `src/code/ssh-signature-check.ts:46` | an equality | `text(keyParts.next()) !== format.ed25519 \|\| text(signature.next()) !== format.ed25519 \|\| text(space) !== namespace \|\| hash !== format.hash` | [What evidence is signed for](seals.md#EvidenceNamespace) | not measured |

<a id="business"></a>

## Data

What the body receives, or what a port answers with it: the product's data

| Node | Branches | Run both ways |
|---|---|---|
| [Signing keys on GitHub](published.md#SigningKeysOnGitHub) | 3 | 0 |
| [What a seal covers](seals.md#CanonicalRecord) | 2 | 0 |
| [SSH signatures, checked](seals.md#SshSignatureCheck) | 2 | 0 |
| [Signed by SSH key](seals.md#SshSignatures) | 1 | 0 |

<a id="answer"></a>

## Answer

What a port answers alone, or a failure caught

| Node | Branches | Run both ways |
|---|---|---|
| [Keys](published.md#KeysOfTheActors) | 6 | 0 |
| [Signing keys on GitHub](published.md#SigningKeysOnGitHub) | 1 | 0 |
| [Git's key for signing](seals.md#GitSigningKey) | 1 | 0 |
| [SSH signatures, checked](seals.md#SshSignatureCheck) | 1 | 0 |

<a id="internal"></a>

## Own workings

Nothing the graph passes: the body's constants and its own values

| Node | Branches | Run both ways |
|---|---|---|
| [Git's key for signing](seals.md#GitSigningKey) | 5 | 0 |
