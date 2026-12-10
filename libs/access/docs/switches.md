# Switches

*Every branch of the product's code (each if, conditional expression, switch, logical operator outside a condition and catch), classed by what decides it, as of 10 December 2026. A word of a decision compared is a way of doing chosen inside a body: a strategy hidden there, refused until it is a strategy of a port that a binding chooses. The others are catalogued, the classes the product's scenarios must run both ways first.*

> **72 branches in 13 bodies; 0 strategies hidden**

| Class | What decides it | Branches |
|---|---|---|
| Word of a decision | A decided value compared with a word: a way of doing chosen inside the body, refused | 0 |
| Rule | A decided value against what the body receives or is answered: a rule of the product | 3 |
| Data | What the body receives, or what a port answers with it: the product's data | 61 |
| Decided | A decided value alone: a flag, a threshold | 2 |
| Answer | What a port answers alone, or a failure caught | 6 |
| Own workings | Nothing the graph passes: the body's constants and its own values | 0 |

<a id="rule"></a>

## Rule

A decided value against what the body receives or is answered: a rule of the product

| Node | Place | Test | Condition | Decided by | Run by the scenarios |
|---|---|---|---|---|---|
| [Identified by the provider](provider.md#ByProvider) | `src/code/by-provider.ts:40` | a presence | `!valid \|\| claims[jwt.issuer] !== settings.issuer \|\| !audiences.includes(settings.audience) \|\| ends === undefined \|\| ends <= now` | [The clock](../.trame/std/docs/running.md#TheClock), [The provider's keys](provider.md#ProviderKeys), [The provider a product trusts](provider.md#ProviderSettings) | not measured |
| [Identified by the provider](provider.md#ByProvider) | `src/code/by-provider.ts:43` | a truth | `Array.isArray(roles)` | [The provider a product trusts](provider.md#ProviderSettings) | not measured |
| [Relations checked here](relations.md#RelationsHere) | `src/relations.ts:155` | a truth | `made` | [The product's model of relations](relations.md#RelationsModel) | not measured |

<a id="business"></a>

## Data

What the body receives, or what a port answers with it: the product's data

| Node | Branches | Run both ways |
|---|---|---|
| [Accounts as records](accounts.md#AccountsAsRecords) | 7 | 0 |
| [Identified by a session](accounts.md#BySession) | 3 | 0 |
| [Scrypt in Node.js](accounts.md#ScryptPasswords) | 3 | 0 |
| [Admitted by identity and roles](admission.md#AdmittedByRoles) | 7 | 0 |
| [Deny overrides](combining.md#DenyOverrides) | 5 | 0 |
| [Deny unless permit](combining.md#DenyUnlessPermit) | 1 | 0 |
| [First applicable](combining.md#FirstApplicable) | 1 | 0 |
| [Permit overrides](combining.md#PermitOverrides) | 5 | 0 |
| [Permit unless deny](combining.md#PermitUnlessDeny) | 1 | 0 |
| [The token a request carries](identification.md#BearerToken) | 1 | 0 |
| [Identified by the provider](provider.md#ByProvider) | 8 | 0 |
| [Relations checked here](relations.md#RelationsHere) | 19 | 0 |

<a id="decided"></a>

## Decided

A decided value alone: a flag, a threshold

| Node | Place | Test | Condition | Decided by | Run by the scenarios |
|---|---|---|---|---|---|
| [Identified by the provider](provider.md#ByProvider) | `src/code/by-provider.ts:42` | a presence | `settings.roles === undefined` | [The provider a product trusts](provider.md#ProviderSettings) | not measured |
| [The keys the provider says](provider.md#KeysOfTheProvider) | `src/code/keys-of-the-provider.ts:14` | a truth | `Array.isArray(keys)` | [The provider a product trusts](provider.md#ProviderSettings) | not measured |

<a id="answer"></a>

## Answer

What a port answers alone, or a failure caught

| Node | Branches | Run both ways |
|---|---|---|
| [Admitted by identity and roles](admission.md#AdmittedByRoles) | 2 | 0 |
| [Identified by the provider](provider.md#ByProvider) | 3 | 0 |
| [The keys the provider says](provider.md#KeysOfTheProvider) | 1 | 0 |
