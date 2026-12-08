# Switches

*Every branch of the product's code (each if, conditional expression, switch, logical operator outside a condition and catch), classed by what decides it, as of 8 December 2026. A word of a decision compared is a way of doing chosen inside a body: a strategy hidden there, refused until it is a strategy of a port that a binding chooses. The others are catalogued, the classes the product's scenarios must run both ways first.*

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

| Node | Place | Test | Condition | Decided by |
|---|---|---|---|---|
| [Identified by the provider](provider.md#ByProvider) | `src/code/by-provider.ts:40` | a presence | `!valid \|\| claims[jwt.issuer] !== settings.issuer \|\| !audiences.includes(settings.audience) \|\| ends === undefined \|\| ends <= now` | [The clock](../.trame/std/docs/running.md#TheClock), [The provider's keys](provider.md#ProviderKeys), [The provider a product trusts](provider.md#ProviderSettings) |
| [Identified by the provider](provider.md#ByProvider) | `src/code/by-provider.ts:43` | a truth | `Array.isArray(roles)` | [The provider a product trusts](provider.md#ProviderSettings) |
| [Relations checked here](relations.md#RelationsHere) | `src/relations.ts:155` | a truth | `made` | [The product's model of relations](relations.md#RelationsModel) |

<a id="business"></a>

## Data

What the body receives, or what a port answers with it: the product's data

| Node | Place | Test | Condition | Decided by |
|---|---|---|---|---|
| [Accounts as records](accounts.md#AccountsAsRecords) | `src/code/accounts-as-records.ts:27` | a presence | `had === undefined` | — |
| [Accounts as records](accounts.md#AccountsAsRecords) | `src/code/accounts-as-records.ts:30` | a truth | `await records.find(accounts, person)` | [Records](../.trame/data/docs/records.md#Records) |
| [Accounts as records](accounts.md#AccountsAsRecords) | `src/code/accounts-as-records.ts:36` | a truth | `!account \|\| !(await passwords.verify(password, account.password))` | [Passwords](accounts.md#Passwords), [Records](../.trame/data/docs/records.md#Records) |
| [Accounts as records](accounts.md#AccountsAsRecords) | `src/code/accounts-as-records.ts:45` | a truth | `session` | [Records](../.trame/data/docs/records.md#Records), [The tokens of sessions](accounts.md#SessionTokens) |
| [Accounts as records](accounts.md#AccountsAsRecords) | `src/code/accounts-as-records.ts:49` | a truth | `!had?.includes(role)` | [Records](../.trame/data/docs/records.md#Records) |
| [Accounts as records](accounts.md#AccountsAsRecords) | `src/code/accounts-as-records.ts:49` | a presence | `had` | [Records](../.trame/data/docs/records.md#Records) |
| [Accounts as records](accounts.md#AccountsAsRecords) | `src/code/accounts-as-records.ts:53` | a truth | `had?.includes(role)` | [Records](../.trame/data/docs/records.md#Records) |
| [Identified by a session](accounts.md#BySession) | `src/accounts.ts:209` | a presence | `token === undefined` | — |
| [Identified by a session](accounts.md#BySession) | `src/accounts.ts:211` | a threshold | `!session \|\| Date.parse(session.until) <= clock.now().getTime()` | [The clock](../.trame/std/docs/running.md#TheClock), [Records](../.trame/data/docs/records.md#Records), [The tokens of sessions](accounts.md#SessionTokens) |
| [Identified by a session](accounts.md#BySession) | `src/accounts.ts:212` | a presence | `(await records.find(holders, session.person))?.roles` | [Records](../.trame/data/docs/records.md#Records), [The tokens of sessions](accounts.md#SessionTokens) |
| [Scrypt in Node.js](accounts.md#ScryptPasswords) | `src/code/scrypt-passwords.ts:12` | a truth | `error` | — |
| [Scrypt in Node.js](accounts.md#ScryptPasswords) | `src/code/scrypt-passwords.ts:21` | a presence | `name !== s.name \|\| salt === undefined \|\| hash === undefined` | — |
| [Scrypt in Node.js](accounts.md#ScryptPasswords) | `src/code/scrypt-passwords.ts:24` | an equality | `key.length === expected.length` | — |
| [Admitted by identity and roles](admission.md#AdmittedByRoles) | `src/admission.ts:54` | a truth | `(await guard.rule(asked))` | — |
| [Admitted by identity and roles](admission.md#AdmittedByRoles) | `src/admission.ts:54` | a truth | `permits` | — |
| [Admitted by identity and roles](admission.md#AdmittedByRoles) | `src/admission.ts:56` | a truth | `permits` | — |
| [Admitted by identity and roles](admission.md#AdmittedByRoles) | `src/admission.ts:62` | a truth | `!caller` | [Who calls](identification.md#Identification) |
| [Admitted by identity and roles](admission.md#AdmittedByRoles) | `src/admission.ts:63` | a truth | `!asked.carries.every((identity) => caller[identity] !== undefined)` | — |
| [Admitted by identity and roles](admission.md#AdmittedByRoles) | `src/admission.ts:64` | a truth | `counts.any(asked.admits) && !asked.admits.some((role) => caller.roles.includes(role))` | — |
| [Admitted by identity and roles](admission.md#AdmittedByRoles) | `src/admission.ts:66` | a truth | `counts.any(guards)` | — |
| [Deny overrides](combining.md#DenyOverrides) | `src/combining.ts:59` | a truth | `decisions.includes(xacml.deny)` | — |
| [Deny overrides](combining.md#DenyOverrides) | `src/combining.ts:63` | a truth | `decisions.includes(xacml.indeterminateDP) \|\| (errorD && (errorP \|\| permitted))` | — |
| [Deny overrides](combining.md#DenyOverrides) | `src/combining.ts:64` | a truth | `errorD` | — |
| [Deny overrides](combining.md#DenyOverrides) | `src/combining.ts:65` | a truth | `permitted` | — |
| [Deny overrides](combining.md#DenyOverrides) | `src/combining.ts:66` | a truth | `errorP` | — |
| [Deny unless permit](combining.md#DenyUnlessPermit) | `src/combining.ts:115` | a truth | `decisions.includes(xacml.permit)` | — |
| [First applicable](combining.md#FirstApplicable) | `src/combining.ts:102` | a presence | `decisions.find((d) => d !== xacml.notApplicable)` | — |
| [Permit overrides](combining.md#PermitOverrides) | `src/combining.ts:81` | a truth | `decisions.includes(xacml.permit)` | — |
| [Permit overrides](combining.md#PermitOverrides) | `src/combining.ts:85` | a truth | `decisions.includes(xacml.indeterminateDP) \|\| (errorP && (errorD \|\| denied))` | — |
| [Permit overrides](combining.md#PermitOverrides) | `src/combining.ts:86` | a truth | `errorP` | — |
| [Permit overrides](combining.md#PermitOverrides) | `src/combining.ts:87` | a truth | `denied` | — |
| [Permit overrides](combining.md#PermitOverrides) | `src/combining.ts:88` | a truth | `errorD` | — |
| [Permit unless deny](combining.md#PermitUnlessDeny) | `src/combining.ts:128` | a truth | `decisions.includes(xacml.deny)` | — |
| [The token a request carries](identification.md#BearerToken) | `src/identification.ts:41` | a truth | `said?.startsWith(http.bearer)` | — |
| [Identified by the provider](provider.md#ByProvider) | `src/code/by-provider.ts:16` | a truth | `values.isObject(said)` | — |
| [Identified by the provider](provider.md#ByProvider) | `src/code/by-provider.ts:21` | a truth | `values.isNumber(seconds)` | — |
| [Identified by the provider](provider.md#ByProvider) | `src/code/by-provider.ts:25` | a presence | `token?.split(jwt.separator)` | — |
| [Identified by the provider](provider.md#ByProvider) | `src/code/by-provider.ts:26` | a presence | `head === undefined \|\| claimed === undefined \|\| signature === undefined \|\| more.length` | — |
| [Identified by the provider](provider.md#ByProvider) | `src/code/by-provider.ts:29` | an equality | `!header \|\| !claims \|\| header[jwt.algorithm] !== jwt.rs256` | — |
| [Identified by the provider](provider.md#ByProvider) | `src/code/by-provider.ts:35` | a truth | `values.isText(claims[jwt.audience])` | — |
| [Identified by the provider](provider.md#ByProvider) | `src/code/by-provider.ts:35` | a truth | `Array.isArray(claims[jwt.audience])` | — |
| [Identified by the provider](provider.md#ByProvider) | `src/code/by-provider.ts:41` | a presence | `(starts !== undefined && starts > now) \|\| !values.isText(person)` | [The clock](../.trame/std/docs/running.md#TheClock) |
| [Relations checked here](relations.md#RelationsHere) | `src/relations.ts:140` | a truth | `values.isObject(part)` | — |
| [Relations checked here](relations.md#RelationsHere) | `src/relations.ts:141` | a truth | `values.isObject(said)` | — |
| [Relations checked here](relations.md#RelationsHere) | `src/relations.ts:145` | a truth | `values.isText(named)` | — |
| [Relations checked here](relations.md#RelationsHere) | `src/relations.ts:149` | a truth | `Array.isArray(listed)` | — |
| [Relations checked here](relations.md#RelationsHere) | `src/relations.ts:153` | a threshold | `depth > fga.depth` | — |
| [Relations checked here](relations.md#RelationsHere) | `src/relations.ts:160` | a truth | `members(part, fga.direct)` | — |
| [Relations checked here](relations.md#RelationsHere) | `src/relations.ts:162` | a truth | `links.some((l) => l.user === user)` | [Records](../.trame/data/docs/records.md#Records) |
| [Relations checked here](relations.md#RelationsHere) | `src/relations.ts:165` | a presence | `related !== undefined && (await check(user, related, set, next))` | [Records](../.trame/data/docs/records.md#Records), [The product's model of relations](relations.md#RelationsModel) |
| [Relations checked here](relations.md#RelationsHere) | `src/relations.ts:170` | a truth | `computed` | — |
| [Relations checked here](relations.md#RelationsHere) | `src/relations.ts:172` | a truth | `through` | — |
| [Relations checked here](relations.md#RelationsHere) | `src/relations.ts:175` | a truth | `!tupleset \|\| !then` | — |
| [Relations checked here](relations.md#RelationsHere) | `src/relations.ts:176` | a truth | `await check(user, then, l.user, next)` | [Records](../.trame/data/docs/records.md#Records), [The product's model of relations](relations.md#RelationsModel) |
| [Relations checked here](relations.md#RelationsHere) | `src/relations.ts:180` | a truth | `union` | — |
| [Relations checked here](relations.md#RelationsHere) | `src/relations.ts:181` | a truth | `await holds(c, user, relation, object, next)` | [Records](../.trame/data/docs/records.md#Records), [The product's model of relations](relations.md#RelationsModel) |
| [Relations checked here](relations.md#RelationsHere) | `src/relations.ts:185` | a truth | `intersection` | — |
| [Relations checked here](relations.md#RelationsHere) | `src/relations.ts:186` | a truth | `!(await holds(c, user, relation, object, next))` | [Records](../.trame/data/docs/records.md#Records), [The product's model of relations](relations.md#RelationsModel) |
| [Relations checked here](relations.md#RelationsHere) | `src/relations.ts:190` | a truth | `difference` | — |
| [Relations checked here](relations.md#RelationsHere) | `src/relations.ts:191` | a truth | `(await holds(difference[fga.base], user, relation, object, next))` | [Records](../.trame/data/docs/records.md#Records), [The product's model of relations](relations.md#RelationsModel) |
| [Relations checked here](relations.md#RelationsHere) | `src/relations.ts:199` | a truth | `!(await records.find(relationships, tuple))` | [Records](../.trame/data/docs/records.md#Records) |

<a id="decided"></a>

## Decided

A decided value alone: a flag, a threshold

| Node | Place | Test | Condition | Decided by |
|---|---|---|---|---|
| [Identified by the provider](provider.md#ByProvider) | `src/code/by-provider.ts:42` | a presence | `settings.roles === undefined` | [The provider a product trusts](provider.md#ProviderSettings) |
| [The keys the provider says](provider.md#KeysOfTheProvider) | `src/code/keys-of-the-provider.ts:14` | a truth | `Array.isArray(keys)` | [The provider a product trusts](provider.md#ProviderSettings) |

<a id="answer"></a>

## Answer

What a port answers alone, or a failure caught

| Node | Branches |
|---|---|
| [Admitted by identity and roles](admission.md#AdmittedByRoles) | 2 |
| [Identified by the provider](provider.md#ByProvider) | 3 |
| [The keys the provider says](provider.md#KeysOfTheProvider) | 1 |
