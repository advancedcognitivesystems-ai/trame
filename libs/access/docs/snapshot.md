# Snapshot

*The exact state expected on 16 December 2026, without history: the values in force, without the amendments that produced them.*

## Access · Accounts

### Scrypt, as OWASP says

Standard · `ScryptParameters`

- Maintained by: trame
- Source: RFC 7914 (The scrypt Password-Based Key Derivation Function); OWASP Password Storage Cheat Sheet (scrypt: N=2^17, r=8, p=1)
- Address: https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
- Constants: { name: { value: scrypt, meaning: The name the hash is written under, first }, cost: { value: 131072, meaning: N, the CPU and memory cost: 2^17 }, blockSize: { value: 8, meaning: r, the block size }, parallelization: { value: 1, meaning: p, the parallelization }, salt: { value: 16, meaning: The bytes of salt drawn for each password }, length: { value: 64, meaning: The bytes derived }, memory: { value: 268435456, meaning: The most memory Node.js may use for it (maxmem): 256 MiB, more than 128 × N × r }, separator: { value: $, meaning: Between the parts written with the hash: its name, its parameters, the salt, the hash } }
- Serves: Callers known

### A session's token

Standard · `TokenSize`

- Maintained by: trame
- Source: OWASP Session Management Cheat Sheet (session ID entropy); RFC 4648, § 5 (base64url)
- Address: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
- Constants: { bytes: { value: 32, meaning: The bytes drawn for a token: 256 bits of chance }, encoding: { value: base64url, meaning: How a token is written: base64url, without padding } }
- Serves: Callers known

### What preparing the root account did

Vocabulary · `RootStates`

- Owner: trame
- Words: { made: The account made, its person holding the role, ready: Its person holds the role already, missing: Its secret was not given: nothing made, taken: An account of that name holds no such role: left to the operators }
- Serves: Callers known

### The cost scrypt hashes with

Decision · `ScryptCost`

- Decided by: trame
- Value: 131072
- Rejected: Below OWASP's minimum, a password kept would be cheaper to guess than OWASP's Password Storage Cheat Sheet allows; The cost fixed with the standard, a product could not raise it, and every scenario that makes an account hashed for a third of a second: 165 times in a build of Trame, 46 seconds

### The root account is made at a deployment

Architecture decision · `RootMadeAtDeployment` · **held**

- Decided by: trame
- Context: A product administered through its own API needs a first administrator: nobody can grant the role to the first, and a console of its own would be a second way in.
- Consequences: A deployment prepares the root account: the person the product decides, their first password a secret the deployment is given (read where it runs, never in the graph, never printed), holding the role that administers it; nothing when they hold it; an account of that name without the role is left to the operators. The person changes their password through the product.
- Rejected: A password drawn and printed once, what a deployment prints is kept where it ran: a CI's log would hold it; A console of the product, a second way in, which nothing in the graph would guard; The first account to sign up, whoever reaches the product first would administer it
- Serves: Callers known
- Applied by: The first administrator, The secrets of a deployment, Secrets in the environment, The secrets a scenario gives, Secrets in memory, What preparing the root account did, The root account

### The accounts a product keeps

Port · `Accounts`

- Owner: trame
- Declared effects: { create: read, write, random, asynchronous, open: read, write, random, time, asynchronous, close: write, grant: read, write, revoke: read, write, holds: read, change: read, write, random, asynchronous }

### The secrets of a deployment

Port · `DeploymentSecrets`

- Owner: trame
- Declared effects: { read: read }

### Passwords

Port · `Passwords`

- Owner: trame
- Declared effects: { hash: random, asynchronous, verify: asynchronous }

### The first administrator

Port · `RootSettings`

- Owner: trame
- Declared effects: 

### The secrets a scenario gives

Port · `SecretsKept`

- Owner: trame
- Declared effects: 

### How a product's sessions are

Port · `SessionSettings`

- Owner: trame
- Declared effects: 

### The tokens of sessions

Port · `SessionTokens`

- Owner: trame
- Declared effects: { draw: random, digest:  }

### Accounts as records

Function · `AccountsAsRecords` · **held**

- Owner: trame
- Parameters: { records: data/records.Records, accounts: accounts.Account, sessions: accounts.Session, holders: accounts.Holder, passwords: accounts.Passwords, tokens: accounts.SessionTokens, clock: std/running.TheClock, settings: accounts.SessionSettings, time: std/measures.Time }
- Serves: Callers known
- Implements: The accounts a product keeps
- Depends on: An account, A session, The roles a person holds, Passwords, The tokens of sessions, How a product's sessions are

### Identified by a session

Function · `BySession` · **held**

- Owner: trame
- Parameters: { bearer: identification.BearerToken, records: data/records.Records, sessions: accounts.Session, holders: accounts.Holder, tokens: accounts.SessionTokens, clock: std/running.TheClock }
- Serves: Callers known
- Implements: Who calls
- Depends on: The token a request carries, A session, The roles a person holds, The tokens of sessions

### The root account

Function · `RootAccount` · **held**

- Owner: trame
- Parameters: { accounts: accounts.Accounts, settings: accounts.RootSettings, secrets: accounts.DeploymentSecrets, states: accounts.RootStates }
- Serves: Callers known
- Depends on: The accounts a product keeps, The first administrator, The secrets of a deployment, What preparing the root account did

### Secrets in memory

Function · `SecretsInMemory` · **held**

- Owner: trame
- Serves: Callers known
- Implements: The secrets of a deployment, The secrets a scenario gives

### Tokens drawn by Node.js

Implementation · `RandomTokens` · **held**

- Owner: trame
- Parameters: { size: accounts.TokenSize, sha: std/algorithms.Sha256, encodings: std/system.NodeEncodings }
- Implements: The tokens of sessions
- Depends on: A session's token

### Scrypt in Node.js

Implementation · `ScryptPasswords` · **held**

- Owner: trame
- Parameters: { scrypt: accounts.ScryptParameters, cost: accounts.ScryptCost, encodings: std/system.NodeEncodings }
- Implements: Passwords
- Depends on: Scrypt, as OWASP says, The cost scrypt hashes with

### Secrets in the environment

Implementation · `SecretsInTheEnvironment`

- Owner: trame
- Implements: The secrets of a deployment

### An account

Entity · `Account` · **held**

- Owner: trame
- Fields: { person: { type: text }, password: { type: text } }
- Key: person
- Kept as: accounts
- Serves: Callers known

### The roles a person holds

Entity · `Holder` · **held**

- Owner: trame
- Fields: { person: { type: text }, roles: { type: list, of: { type: text } } }
- Key: person
- Kept as: roles
- Serves: Callers known

### A session

Entity · `Session` · **held**

- Owner: trame
- Fields: { token: { type: text }, person: { type: text }, until: { type: text } }
- Key: token
- Kept as: sessions
- Serves: Callers known

## Access · Admission

### Who calls carries their attributes

Architecture decision · `AttributesOfTheCaller` · **held**

- Decided by: trame
- Context: The rules that guard a call (access 0.2.0) read the resource and the moment, but of who calls only their identity and their roles: a support agent's limit, a person's department, could only become roles, one per value.
- Consequences: A caller carries attributes: the claims a provider's settings name, then what each add-on of SubjectAttributes gives from the product's records, in its order; a guard compares them with the resource's. The admission gives them once, before the guards.
- Rejected: A role per value, a limit of 25 francs and one of 50 would be two roles, and a rule could not compare a price with them; Each guard reads the caller's records, each guard would read them again, and the provider's claims would not be at hand
- Serves: Callers known
- Applied by: The attributes of who calls, Admitted by identity and roles

### Who calls is checked before the body

Architecture decision · `CheckedBeforeTheBody` · **held**

- Decided by: trame
- Context: An audience that carried an identity was a promise: whoever reached its entry points called as one of it, and a body that wanted to know who called had nowhere to ask.
- Consequences: A component of a product whose audiences carry an identity depends on the admission (libs/access) and chooses, where it runs, how callers are identified; its programs refuse an unidentified caller (401) or a role missing (403), and each body runs for its caller, kept to their own records.
- Rejected: The body asks, a body that forgets lets anyone in, and nothing proves it does not; The HTTP server, chosen by environment, where the check is made would not be in the graph, and a command or a message would need another
- Serves: Callers known
- Applied by: The admission, Admitted by identity and roles, A rule that guards a call

### The admission

Port · `CallerAdmission`

- Owner: trame
- Declared effects: { admit: read, network, time, asynchronous }

### A rule that guards a call

Port · `Guarding`

- Owner: trame
- Declared effects: read, time, asynchronous

### Admitted by identity and roles

Function · `AdmittedByRoles` · **held**

- Owner: trame
- Parameters: { identification: identification.Identification, attributes: attributes.SubjectAttributes, scope: std/access.TheCaller, combining: combining.Combining, xacml: combining.Xacml, http: std/web.Http, counts: std/algebra.Counts, say: words.AccessWords }
- Serves: Callers known
- Implements: The admission
- Depends on: Who calls, The attributes of who calls, How rules combine, XACML 3.0, What the admission says

## Access · Attributes

### Attribute-based access control

Standard · `Abac`

- Maintained by: trame
- Source: NIST Special Publication 800-162, Guide to Attribute Based Access Control (ABAC) Definition and Considerations, § 2.1 and § 3 (subject, object and environment attributes; rules over them)
- Address: https://csrc.nist.gov/pubs/sp/800/162/upd2/final
- Constants: {  }
- Serves: Callers known

### The attributes of who calls

Port · `SubjectAttributes`

- Owner: trame
- Declared effects: { of: read, network, asynchronous }
- Extension point: true

## Access · Combining

### XACML 3.0

Standard · `Xacml`

- Maintained by: trame
- Source: eXtensible Access Control Markup Language (XACML) Version 3.0, OASIS Standard, 22 January 2013: § 5.14, § 7.11, § 7.13, Appendix C
- Address: https://docs.oasis-open.org/xacml/3.0/xacml-3.0-core-spec-os-en.html
- Constants: { permit: { value: Permit, meaning: The requested access is permitted }, deny: { value: Deny, meaning: The requested access is denied }, notApplicable: { value: NotApplicable, meaning: No rule applies to the request }, indeterminateD: { value: Indeterminate{D}, meaning: An error occurred where a Deny could have been the decision }, indeterminateP: { value: Indeterminate{P}, meaning: An error occurred where a Permit could have been the decision }, indeterminateDP: { value: Indeterminate{DP}, meaning: An error occurred where either decision could have been given } }
- Serves: Callers known

### How rules combine is the product's strategy

Architecture decision · `CombiningChosenByTheProduct` · **held**

- Decided by: trame
- Context: Several rules may guard one entry point: a role, a relation to the resource, an attribute of it. How their answers make one decision is a choice products make differently (a forbidding rule that always wins, a permitting one that does), which XACML 3.0 names and specifies.
- Consequences: The port Combining has XACML 3.0's rule-combining algorithms as strategies (deny-overrides, permit-overrides, first-applicable, deny-unless-permit, permit-unless-deny); a product chooses one by a binding, where its admission runs. The admission runs the body on Permit only.
- Rejected: One algorithm for every product (as Cedar's: forbid overrides), a product written for another way would have to bend its rules to it; A decision naming the algorithm, read by the admission, a strategy hidden in a body
- Serves: Callers known
- Applied by: How rules combine, Deny overrides, Permit overrides, First applicable, Deny unless permit, Permit unless deny

### How rules combine

Port · `Combining`

- Owner: trame
- Declared effects: 

### Deny overrides

Function · `DenyOverrides` · **held**

- Owner: trame
- Parameters: { xacml: combining.Xacml }
- Serves: Callers known
- Implements: How rules combine
- Depends on: XACML 3.0

### Deny unless permit

Function · `DenyUnlessPermit` · **held**

- Owner: trame
- Parameters: { xacml: combining.Xacml }
- Serves: Callers known
- Implements: How rules combine
- Depends on: XACML 3.0

### First applicable

Function · `FirstApplicable` · **held**

- Owner: trame
- Parameters: { xacml: combining.Xacml }
- Serves: Callers known
- Implements: How rules combine
- Depends on: XACML 3.0

### Permit overrides

Function · `PermitOverrides` · **held**

- Owner: trame
- Parameters: { xacml: combining.Xacml }
- Serves: Callers known
- Implements: How rules combine
- Depends on: XACML 3.0

### Permit unless deny

Function · `PermitUnlessDeny` · **held**

- Owner: trame
- Parameters: { xacml: combining.Xacml }
- Serves: Callers known
- Implements: How rules combine
- Depends on: XACML 3.0

## Access · Identification

### Who calls

Port · `Identification`

- Owner: trame
- Declared effects: { identify: read, network, time, asynchronous }

### The token a request carries

Function · `BearerToken` · **held**

- Owner: trame
- Parameters: { http: std/web.Http }
- Serves: Callers known

## Access · Packages

### The library of continuous integration

Package · `ContinuousIntegration`

- Owner: trame
- Name: ci
- Version: 0.16.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../../ci/releases/0.16.0
- Serves: Callers known

### The library of data

Package · `Data`

- Owner: trame
- Name: data
- Version: 0.9.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../data/releases/0.9.0
- Serves: Callers known

### The judgment

Package · `Judgment`

- Owner: trame
- Name: judgment
- Version: 0.8.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../judgment/releases/0.8.0
- Serves: Callers known

### Trame

Package · `Language`

- Owner: trame
- Name: trame
- Version: 171
- How it joins the graph: language
- Its path: ../../generations/g171
- Serves: Callers known

### The people of the repository

Package · `People`

- Owner: trame
- Name: team
- Version: 0.3.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../team/releases/0.3.0
- Serves: Callers known

### std

Package · `StandardLibrary`

- Owner: trame
- Name: std
- Version: 0.52.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../../std/releases/0.52.0
- Serves: Callers known

## Access · Product

### Callers known

Goal · `CallersKnown`

- Owner: trame

## Access · Provider

### JSON Web Tokens, as OpenID Connect signs them

Standard · `JsonWebTokens`

- Maintained by: trame
- Source: RFC 7519 (JWT), RFC 7515 (JWS), RFC 7517 (JWK), RFC 7518 § 3.3 (RS256); OpenID Connect Discovery 1.0, § 4 (openid-configuration, jwks_uri)
- Address: https://www.rfc-editor.org/rfc/rfc7519
- Constants: { separator: { value: ., meaning: Between a token's header, its claims and its signature (RFC 7515, § 7.1) }, encoding: { value: base64url, meaning: How each part is written (RFC 7515, § 2) }, algorithm: { value: alg, meaning: The header's member that names the algorithm }, keyId: { value: kid, meaning: The header's member that names the key }, rs256: { value: RS256, meaning: The one algorithm accepted: RSASSA-PKCS1-v1_5 with SHA-256 }, hash: { value: sha256, meaning: The digest RS256 signs, as Node.js names it }, issuer: { value: iss, meaning: The claim of who issued it }, audience: { value: aud, meaning: The claim of whom it is for: a text, or a list of them }, subject: { value: sub, meaning: The claim of whom it is about: the person }, expires: { value: exp, meaning: The claim of when it ends, in seconds since 1970 (NumericDate) }, notBefore: { value: nbf, meaning: The claim of when it starts, in seconds since 1970 }, keys: { value: keys, meaning: The member of a JWK set that holds its keys }, format: { value: jwk, meaning: The format Node.js reads a public key in }, discovery: { value: /.well-known/openid-configuration, meaning: Where a provider says what it is, after its issuer }, keysAt: { value: jwks_uri, meaning: The member of what it says that gives the address of its keys } }
- Serves: Callers known

### The provider's keys

Port · `ProviderKeys`

- Owner: trame
- Declared effects: { keys: network, asynchronous, again: network, asynchronous }

### The provider a product trusts

Port · `ProviderSettings`

- Owner: trame
- Declared effects: 

### Identified by the provider

Implementation · `ByProvider` · **held**

- Owner: trame
- Parameters: { bearer: identification.BearerToken, keys: provider.ProviderKeys, settings: provider.ProviderSettings, clock: std/running.TheClock, jwt: provider.JsonWebTokens, time: std/measures.Time, encodings: std/system.NodeEncodings, values: std/algebra.ValueTypes }
- Implements: Who calls
- Depends on: The token a request carries, The provider's keys, The provider a product trusts, JSON Web Tokens, as OpenID Connect signs them

### The keys the provider says

Implementation · `KeysOfTheProvider`

- Owner: trame
- Parameters: { settings: provider.ProviderSettings, jwt: provider.JsonWebTokens }
- Implements: The provider's keys
- Depends on: The provider a product trusts, JSON Web Tokens, as OpenID Connect signs them

## Access · Relations

### OpenFGA's model

Standard · `OpenFgaModel`

- Maintained by: trame
- Source: OpenFGA, the authorization model (schema 1.1) and its JSON; the server's resolve node limit
- Address: https://openfga.dev/docs/configuration-language
- Constants: { schema: { value: 1.1, meaning: The version of the schema of the models the engine reads }, direct: { value: this, meaning: A relation that holds when a relationship says it: the users related directly }, computed: { value: computedUserset, meaning: A relation that holds when another relation of the same object does }, through: { value: tupleToUserset, meaning: A relation that holds through a related object: a relation of the objects a relation names }, tupleset: { value: tupleset, meaning: In a relation through a related object: the relation that names the related objects }, union: { value: union, meaning: A relation that holds when one of its parts does }, intersection: { value: intersection, meaning: A relation that holds when each of its parts does }, difference: { value: difference, meaning: A relation that holds when its base does and what it subtracts does not }, child: { value: child, meaning: The parts of a union or an intersection }, base: { value: base, meaning: What a difference starts from }, subtract: { value: subtract, meaning: What a difference takes away }, depth: { value: 25, meaning: How many relations a check may follow before it gives up (OpenFGA's resolve node limit) } }
- Serves: Callers known

### Zanzibar's notation

Standard · `Zanzibar`

- Maintained by: trame
- Source: Zanzibar: Google's Consistent, Global Authorization System (USENIX ATC 2019), § 2.1; OpenFGA's relationship tuples
- Address: https://research.google/pubs/zanzibar-googles-consistent-global-authorization-system/
- Constants: { type: { value: :, meaning: Between an object's type and its identifier: reservation:R1 }, relation: { value: #, meaning: Between an object and a relation: reservation:R1#station, a set of users group:eng#member }, user: { value: @, meaning: Between the relation and the user: reservation:R1#station@station:geneva } }
- Serves: Callers known

### Relations as Zanzibar keeps them

Architecture decision · `RelationsAsZanzibar` · **held**

- Decided by: trame
- Context: Who may read or change a resource often follows from a link to it (the manager of the station a reservation is at), which neither a role nor an attribute says: Zanzibar keeps such links as relationships, and OpenFGA writes their schema as a model in JSON.
- Consequences: A product decides its model in OpenFGA's JSON (schema 1.1) and answers RelationsModel with it; its links are records of the entity Relationship, written and removed while it runs; RelationsHere checks them, following the model to the depth OpenFGA's server allows. A server of OpenFGA, reading the same model, is one more strategy of Relations, written when a product needs it.
- Rejected: Relations read from the fields of an entity, no link through another object (a station, a team), and every entity would carry the lists; A server of OpenFGA from the start, a service to run for every product, where the model and its links fit in its database
- Serves: Callers known
- Applied by: Relations checked here, A relationship, Relations

### Relations

Port · `Relations`

- Owner: trame
- Declared effects: { check: read, asynchronous, write: read, write, asynchronous, remove: write, asynchronous }

### The product's model of relations

Port · `RelationsModel`

- Owner: trame
- Declared effects: 

### Relations checked here

Function · `RelationsHere` · **held**

- Owner: trame
- Parameters: { records: data/records.Records, relationships: relations.Relationship, settings: relations.RelationsModel, fga: relations.OpenFgaModel, notation: relations.Zanzibar, values: std/algebra.ValueTypes, counts: std/algebra.Counts }
- Serves: Callers known
- Implements: Relations
- Depends on: A relationship, The product's model of relations, OpenFGA's model, Zanzibar's notation

### A relationship

Entity · `Relationship` · **held**

- Owner: trame
- Fields: { tuple: { type: text }, object: { type: text }, relation: { type: text }, user: { type: text } }
- Key: tuple
- Kept as: relationships
- Serves: Callers known

## Access · Releases

### Version 0.1.0

Release · `R0_1_0`

- Released by: trame
- Version: 0.1.0
- Released on: 2026-12-07
- What changes: Who calls, known: accounts and sessions a product keeps, a provider it trusts, the admission before the body (C7)
- Fingerprint: 3fb415a27771e2ca
- Language: shared
- Serves: Callers known

### Version 0.2.0

Release · `R0_2_0`

- Released by: trame
- Version: 0.2.0
- Released on: 2026-12-07
- What changes: The rules that guard a call: XACML 3.0's combining algorithms as strategies, Zanzibar's relations in OpenFGA's model with a local engine, the contract of a guard (C7, part 2)
- Fingerprint: 78f637da2c4b7a46
- Language: shared
- Serves: Callers known

### Version 0.3.0

Release · `R0_3_0`

- Released by: trame
- Version: 0.3.0
- Released on: 2026-12-10
- What changes: What a caller is besides who (ABAC: SubjectAttributes, a provider's claims) and the root account made at a deployment from a secret
- Fingerprint: a622cb204fe953cc
- Language: shared
- Serves: Callers known

### Version 0.4.0

Release · `R0_4_0`

- Released by: trame
- Version: 0.4.0
- Released on: 2026-12-12
- What changes: The cost scrypt hashes with is decided (ScryptCost, OWASP's minimum), and a scenario may decide a lighter one for itself
- Fingerprint: 64bb5188f2c4705a
- Language: shared
- Serves: Callers known

### Version 0.5.0

Release · `R0_5_0`

- Released by: trame
- Version: 0.5.0
- Released on: 2026-12-16
- What changes: Its version leaves how it is made out: where its packages come from, its releases, its shipment, the commands it takes
- Fingerprint: d8d6899d7cec6b41
- Language: shared
- Serves: Callers known

## Access · Scenarios

### What the scenarios give

Decision · `AccessData`

- Decided by: trame
- Value: { person: ada, password: correct horse battery staple, wrong: correct horse, role: support, other: operator, lasts: 8 h, attributes: { limit: 25 s }, root: { person: root, role: admin, secret: ACCESS_ROOT_PASSWORD, password: a first password, given once, next: the root's own password }, stranger: grace, foreign: bcrypt$12$x$y, corrupted: scrypt$3$8$1$00$00, unknownToken: a token nobody drew }

### A model as a product might read it

Decision · `BrokenModel`

- Decided by: trame
- Value: { json: {"schema_version":"1.1","type_definitions":[{"type":"probe","relations":{"nothing":{},"childless":{"union":{}},"tupleless":{"tupleToUserset":{"computedUserset":{"relation":"nothing"}}},"baseless":{"difference":{"subtract":{"this":{}}}}}}]}, user: person:ada, object: probe:one, relations: nothing, childless, tupleless, baseless }

### Decisions to combine

Decision · `CombiningSamples`

- Decided by: trame
- Value: { sequences: Permit, Deny, NotApplicable, Permit, Indeterminate{D}, Permit, Indeterminate{P}, NotApplicable, , Indeterminate{D}, Deny, Indeterminate{DP}, Indeterminate{P}, Deny, expected: { denyOverrides: Deny, Permit, Indeterminate{DP}, Indeterminate{P}, NotApplicable, Indeterminate{D}, Deny, Indeterminate{DP}, Deny, permitOverrides: Permit, Permit, Permit, Indeterminate{P}, NotApplicable, Indeterminate{D}, Deny, Indeterminate{DP}, Indeterminate{DP}, firstApplicable: Permit, Permit, Indeterminate{D}, Indeterminate{P}, NotApplicable, Indeterminate{D}, Deny, Indeterminate{DP}, Indeterminate{P}, denyUnlessPermit: Permit, Permit, Permit, Deny, Deny, Deny, Deny, Deny, Deny, permitUnlessDeny: Deny, Permit, Permit, Permit, Permit, Permit, Deny, Permit, Deny } }

### A provider's sample

Decision · `ProviderSample`

- Decided by: trame
- Value: { provider: { issuer: https://id.example.org, audience: reservations, roles: roles, attributes: department, level, groups }, jwks: { kty: RSA, n: xQvyVn_8CFVKKJRK4glAffFxC4IAZkgt5SZ6daJcWPY6LYGH7--PQaIbRu32tvri-1Ik_WP4nflzPgSJ97s_vFcd0a_099nXpxqFiXLeL5WwDBRw6ZmxrxPsLjAkUwBfcZlrbDVoCyK46UXDAMi4IEgtxudQVnD5xDvBqk109VU6KBKIZxdAozyK-QYYr6yVI9j1Qo-4-SuWCe6uvqaqa5nGvi5g7NB7aj1sk1VZpSYizGGsNCFQpAzhRTtU0kKIyiwcplyvCD5odozpcgSjhtfnEiK2H3xfJ6t7AgDwO_WB6j0AmvlbWpyNux19HJdvOQvkBsnEkRCNjGPkvE5HyQ, e: AQAB, kid: sample-1, use: sig, alg: RS256 }, { kty: RSA, n: o-e_0T79Z9iYYgmL5XJzYnOKkbUfiax2azdcs72YQEJZ0VEfb_F5zwg7IRE5o3L0TCADksHU1K66Xq85zSO6qgTtgmCoGohKvhlYhITiSqx-69x9Fz0NYmgzCQLZPjflljhHQS1tjCueXT6i-QQnnvSwvOjkkAyT12430Jt1IrnPAo90FiqRxjVdTVjZeKBwQ0oiGgTbX7peaIq-WuyK39soeqVHV2-7MeWsQfrMl1TkwVtAkf2y0N_naG8As1Toos0Gp4bHnN7XomUOxhuIbhfRouh0r-dffGw9xl93WutRb5s6PcEy79uES2YmJas0DXoRWzzSMKr4YfjfnDysJw, e: AQAB, kid: sample-2, use: sig, alg: RS256 }, valid: eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6InNhbXBsZS0xIn0.eyJpc3MiOiJodHRwczovL2lkLmV4YW1wbGUub3JnIiwiYXVkIjoicmVzZXJ2YXRpb25zIiwic3ViIjoiYWRhIiwicm9sZXMiOlsic3VwcG9ydCJdLCJkZXBhcnRtZW50IjoiZ2VuZXZhIiwibGV2ZWwiOjIsImlhdCI6MTc5MDgxMjgwMCwiZXhwIjoxODkzNDU2MDAwfQ.KKkWQE0nHDqbBi5FGtaROB1KMy1zMjh2rD1xGhdkW6ub_iZn9kzZ5dep3Vwd-8z1gNbyV_0NFDeW4shZJn7lDJUN4c90QrC-5kK-rekQ78Ye7iqmvwenf_Ly-7-vwptpfe_Kg55ocjlrhqeC-p7TwwlDKYma-ngd23OPK4rON_SeMdiz2KIDllfnmAO1m1fUFEFX7SsFNLD0N9q74bpUBl4ZW8dsHOgXsjC2jiGPPByUHbri1SUbBJ8krxTyKhKHQ5MLRoCSwZuxKB1xu_qx4_JppcACAMtiW82HfDkxdmtjmNAZSwBtrV3bEL9sChNvZtyjgwLkCjr4LGTGcuNXUQ, otherAudience: eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6InNhbXBsZS0xIn0.eyJpc3MiOiJodHRwczovL2lkLmV4YW1wbGUub3JnIiwiYXVkIjoiYW5vdGhlci1jbGllbnQiLCJzdWIiOiJhZGEiLCJyb2xlcyI6WyJzdXBwb3J0Il0sImRlcGFydG1lbnQiOiJnZW5ldmEiLCJsZXZlbCI6MiwiaWF0IjoxNzkwODEyODAwLCJleHAiOjE4OTM0NTYwMDB9.bRTkT-s06Q6wwMx1yftAK175Homlrd63EJu1szXuaOiShojgTT8jLhaDtPwA0MpgVb1ZbDCxcU-xP-Lf5AWPqUBaGuYkgXJwVEM693bi_MeXBpiKnlf1v2nBBC8y7ai5trdajLzd16oXLxBgdH81kzEGk53PFPQcoWN0jXxj-hI2444o3cYCF1D_XQNgTmB5GXnDJEWgDV3vbwsYyOwSykLIemTFFDkbZ-1QlYlWQzIxcg5gmHdGSRCnDz2hScMmsVonGVeOvxttR1o4cYQ0bBJtkXsRp8AgoYNEE57_coyiWgajNvuvPufqDgNtQCP5mK0Szu_N8y9p-Uwv4Ly3YQ, expired: eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6InNhbXBsZS0xIn0.eyJpc3MiOiJodHRwczovL2lkLmV4YW1wbGUub3JnIiwiYXVkIjoicmVzZXJ2YXRpb25zIiwic3ViIjoiYWRhIiwicm9sZXMiOlsic3VwcG9ydCJdLCJkZXBhcnRtZW50IjoiZ2VuZXZhIiwibGV2ZWwiOjIsImlhdCI6MTc5MDgxMjgwMCwiZXhwIjoxNzY3MjI1NjAwfQ.reFJ9JmrgyLhqwI1oV8-SASp40OPmuutk-a_YNAUAne2T6AbSTcBwMs-6nHhDyIjVtc6y7qzMbiLfiL1rQbS_i_u510gHGKLxU1gV-_7eyoC04vlMmJnT335jbM5x_NNDOAxRHcluE8IY4NV8zLjwxaXkWf63Zc8v9u8uYOV2bvwyLgohyVbAKkIE6Cps2n3CDnkClfkDoLh0-agPIoJtExOcb1ww4AH6_l5DvMHxJkLdDyUGDlsLv-Ek9YvtEn2mKweDrRVMam8vn5eYlxi5poi4vA8gpdCCL8JjoqtKBZOwYD2qGYJoLEMeeERp-Q2PViqswnNKZjBo60orhD2cw, forged: eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6InNhbXBsZS0xIn0.eyJpc3MiOiJodHRwczovL2lkLmV4YW1wbGUub3JnIiwiYXVkIjoicmVzZXJ2YXRpb25zIiwic3ViIjoiYWRhIiwicm9sZXMiOlsic3VwcG9ydCJdLCJkZXBhcnRtZW50IjoiZ2VuZXZhIiwibGV2ZWwiOjIsImlhdCI6MTc5MDgxMjgwMCwiZXhwIjoxODkzNDU2MDAwfQ.AKkWQE0nHDqbBi5FGtaROB1KMy1zMjh2rD1xGhdkW6ub_iZn9kzZ5dep3Vwd-8z1gNbyV_0NFDeW4shZJn7lDJUN4c90QrC-5kK-rekQ78Ye7iqmvwenf_Ly-7-vwptpfe_Kg55ocjlrhqeC-p7TwwlDKYma-ngd23OPK4rON_SeMdiz2KIDllfnmAO1m1fUFEFX7SsFNLD0N9q74bpUBl4ZW8dsHOgXsjC2jiGPPByUHbri1SUbBJ8krxTyKhKHQ5MLRoCSwZuxKB1xu_qx4_JppcACAMtiW82HfDkxdmtjmNAZSwBtrV3bEL9sChNvZtyjgwLkCjr4LGTGcuNXUQ, person: ada, role: support, attributes: { department: geneva, level: 2 }, audiences: eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6InNhbXBsZS0yIn0.eyJpc3MiOiJodHRwczovL2lkLmV4YW1wbGUub3JnIiwic3ViIjoiYWRhIiwiaWF0IjoxNzkwODEyODAwLCJleHAiOjE4OTM0NTYwMDAsImF1ZCI6WyJhbm90aGVyLWNsaWVudCIsInJlc2VydmF0aW9ucyJdLCJyb2xlcyI6InN1cHBvcnQiLCJkZXBhcnRtZW50Ijp7ImNpdHkiOiJnZW5ldmEifX0.m84ypGtzsCa_92KquDucoTZNkWESayiwtV3Ay9kYHtrUwzfhdF2j7MSRNsVJXb3vvQ1js26SvpeP1tGgslFfpz5I9hbW8DOQ011NlBMFDzci5No_iFQZqQY0zJBsta87kQ2MiTrA_0VvedUUJqYLgjVgD3HccGptkA_3SXJ-G6HzlgGPh07kBttJVW6mkY-YKrmkxpn7hUMgo5V9pL8js0CeC6UG1WNQ-1h8ndxJ5ToH2Zz8DLuD9riQZfBSocf8jmHGZIjx070OcvGNWMJNIfkl0H7ua2yPBd5YOfoFVpZWAhoUj5XtWetvd4RiIYbyGcKObIN1avt46jckadbytA, notYet: eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6InNhbXBsZS0yIn0.eyJpc3MiOiJodHRwczovL2lkLmV4YW1wbGUub3JnIiwic3ViIjoiYWRhIiwiaWF0IjoxNzkwODEyODAwLCJleHAiOjE4OTM0NTYwMDAsImF1ZCI6InJlc2VydmF0aW9ucyIsIm5iZiI6MTg5MzAwMDAwMH0.E_VEkviqDuMzVBtxQZzg9oA7g-zVRwCB3aTmEZxpIYEOuHmGjbIeSiTFG--da3CcWNanl6hkWU5A5j0cgfFE-RD-8KAy8IeesP9JjYbPQaXtz2U-iKKx2lAJjpatopA7_pppUow0tq048rDxb9SAJnovLgorCUAwc3Xld7eZ2CZPrV_R051_48_d0mGrcvQuDSsahLbxQCPndqm-FQJCRc0YwKgPStvftxRv925JFkZIzVRuzz2xM3iNo2OzZR5PsAMRXapa4QS6-nNHv0kos3Z6nECZIAu0At9nZNu6caR0ZqdW8iDYXkVO7TP50CaLPH04-2M8uexvvvJO3lU4Aw, nobody: eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6InNhbXBsZS0yIn0.eyJpc3MiOiJodHRwczovL2lkLmV4YW1wbGUub3JnIiwiYXVkIjoicmVzZXJ2YXRpb25zIiwiaWF0IjoxNzkwODEyODAwLCJleHAiOjE4OTM0NTYwMDB9.TIEdUch8SenEexUqN5AJDoBb8cp_0X3IybXK-EFzG7kD_XU4_EKqAbfR3yh-MbpMJQi36xn0DH9Sn-e0IlAQXV-zh5Bqqq0vVqj-464Oxdb1AC_eu0U-BznfIovdlaOBIz0xTXb0fUgoDGWz8vuxqHZa-xhJ08aXgdKh3-i2PLCiEygBBXfRHUz6c9Pd7rFCZtlCU5FUBG2yZ0CiOrMTDiM8lf7qgaL-yWRjj2Mhm3m4LwhwXpEnNgT-6v3l3i9uq2QcLgivjdqSn4-fxjKGVgmKAvVcDSF7fxOOjh9BYuu-em7U5GMj1qR1vPZFtiqLJSN3PEX2erTmHguaRrJHlw, forNobody: eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6InNhbXBsZS0yIn0.eyJpc3MiOiJodHRwczovL2lkLmV4YW1wbGUub3JnIiwic3ViIjoiYWRhIiwiaWF0IjoxNzkwODEyODAwLCJleHAiOjE4OTM0NTYwMDB9.MCmlUj-j9YZDuia9GSahSY4iF96WKhCibZ2QVD0PuGzcNyxhToykRZFzYzrfZVVXfH3yRJQlH9KHNf0MQAzjpf-1oFu-m9dBWI0CELkKSr2MUYY3pVyI1Zk-P4zg9OyO87YaMxcyawGiGQnwJy0vplKHF-6-g-bBJRIX59I8KNytXOqpFdenpGKybloKVL5bL3AR_mN1RVPh32FwieFsjmZWIQHYDtDe-4t6Fln-AjxGdpSdQyzLVmdTn6FGrL3fxB-OJYNiFas2QdN6qcNfPYZeF1FUE9BaZChhFABPFDQoLiJ4Zyvx85DAkUZJOnRDLr-BovHbtL_gQmQ29pfByw, unsigned: eyJhbGciOiJub25lIiwidHlwIjoiSldUIn0.eyJpc3MiOiJodHRwczovL2lkLmV4YW1wbGUub3JnIiwic3ViIjoiYWRhIiwiaWF0IjoxNzkwODEyODAwLCJleHAiOjE4OTM0NTYwMDAsImF1ZCI6InJlc2VydmF0aW9ucyJ9.x, unread: e30.bm90IGpzb24.x, notAnObject: MQ.eyJpc3MiOiJodHRwczovL2lkLmV4YW1wbGUub3JnIiwic3ViIjoiYWRhIiwiaWF0IjoxNzkwODEyODAwLCJleHAiOjE4OTM0NTYwMDAsImF1ZCI6InJlc2VydmF0aW9ucyJ9.x, bare: { issuer: https://id.example.org, audience: reservations } }

### Relations of the scenarios

Decision · `RelationSamples`

- Decided by: trame
- Value: { links: { object: station:geneva, relation: manager, user: person:carol }, { object: station:geneva, relation: manager, user: team:night#member }, { object: team:night, relation: member, user: person:dan }, { object: reservation:R1, relation: station, user: station:geneva }, { object: reservation:R1, relation: viewer, user: person:erin }, { object: reservation:R1, relation: blocked, user: person:dan }, direct: { user: person:carol, relation: manager, object: station:geneva, holds: true }, { user: person:dan, relation: manager, object: station:geneva, holds: true }, { user: person:erin, relation: manager, object: station:geneva, holds: false }, through: { user: person:carol, relation: manager, object: reservation:R1, holds: true }, { user: person:dan, relation: manager, object: reservation:R1, holds: true }, { user: person:erin, relation: manager, object: reservation:R1, holds: false }, parts: { user: person:erin, relation: viewer, object: reservation:R1, holds: true }, { user: person:carol, relation: reader, object: reservation:R1, holds: true }, { user: person:dan, relation: reader, object: reservation:R1, holds: false }, { user: person:carol, relation: editor, object: reservation:R1, holds: true }, { user: person:erin, relation: editor, object: reservation:R1, holds: false }, { user: person:frank, relation: reader, object: reservation:R1, holds: false }, removed: { object: station:geneva, relation: manager, user: person:carol }, undefinedRelation: owner, loop: { user: person:carol, relation: loop, object: probe:one } }

### The model of the scenarios

Decision · `SampleModel`

- Decided by: trame
- Value: { schema_version: 1.1, type_definitions: { type: person }, { type: probe, relations: { loop: { computedUserset: { relation: loop } } } }, { type: team, relations: { member: { this: {  } } } }, { type: station, relations: { manager: { this: {  } } } }, { type: reservation, relations: { station: { this: {  } }, manager: { tupleToUserset: { tupleset: { relation: station }, computedUserset: { relation: manager } } }, viewer: { union: { child: { this: {  } }, { computedUserset: { relation: manager } } } }, blocked: { this: {  } }, reader: { difference: { base: { computedUserset: { relation: viewer } }, subtract: { computedUserset: { relation: blocked } } } }, editor: { intersection: { child: { computedUserset: { relation: manager } }, { computedUserset: { relation: viewer } } } } } } }

### Every algorithm is played

Architecture decision · `EachAlgorithmPlayed` · **held**

- Decided by: trame
- Context: One environment chooses one realization of a port: five algorithms cannot all be chosen where the other scenarios run.
- Consequences: An environment of the library's own for each algorithm but deny-overrides (chosen where the other scenarios run), with the binding that chooses it and the scenario that plays the same samples on it.
- Rejected: The algorithms wired directly by the scenarios, a project that chooses one by a binding would find it reached directly, not through its port
- Serves: Callers known
- Applied by: Each algorithm where it is played, First applicable, where it is played, Deny unless permit, where it is played, Permit unless deny, where it is played

### Played on what a product runs

Architecture decision · `PlayedAsAProductRuns` · **held**

- Decided by: trame
- Context: What identifies a caller fails quietly: a hash compared badly, a signature not checked, a session that never ends. A double of it would prove nothing.
- Consequences: The scenarios run the real hashing, tokens and signatures; a provider's tokens are a sample it signed once, the scenarios sign nothing.
- Rejected: Doubles of the hashing and the signatures, they would agree with the scenarios, whatever Node.js does
- Serves: Callers known
- Applied by: Accounts on a database in memory, Hashed and drawn for real, A provider in memory, Signatures checked for real, The scenarios' settings, Judged as the language says, The attributes the scenarios keep, Each way of trusting the provider where it is played, The provider for its people alone, where it is played, The model read from its JSON, where it is played

### The provider of the scenarios, for its people alone

Function · `BareProvider` · **held**

- Owner: trame
- Parameters: { sample: scenarios.ProviderSample }
- Serves: Callers known
- Implements: The provider a product trusts
- Depends on: A provider's sample

### The provider's keys, in memory

Function · `KeysInMemory` · **held**

- Owner: trame
- Parameters: { sample: scenarios.ProviderSample }
- Serves: Callers known
- Implements: The provider's keys
- Depends on: A provider's sample

### The model read from its JSON

Function · `ModelOfItsJson` · **held**

- Owner: trame
- Parameters: { broken: scenarios.BrokenModel }
- Serves: Callers known
- Implements: The product's model of relations
- Depends on: A model as a product might read it

### What the scenarios keep of their people

Function · `ScenarioAttributes` · **held**

- Owner: trame
- Parameters: { data: scenarios.AccessData }
- Serves: Callers known
- Implements: The attributes of who calls
- Depends on: What the scenarios give

### The model the scenarios follow

Function · `ScenarioModel` · **held**

- Owner: trame
- Parameters: { model: scenarios.SampleModel }
- Serves: Callers known
- Implements: The product's model of relations
- Depends on: The model of the scenarios

### The provider of the scenarios

Function · `ScenarioProvider` · **held**

- Owner: trame
- Parameters: { sample: scenarios.ProviderSample }
- Serves: Callers known
- Implements: The provider a product trusts
- Depends on: A provider's sample

### The scenarios' first administrator

Function · `ScenarioRoot` · **held**

- Owner: trame
- Parameters: { data: scenarios.AccessData }
- Serves: Callers known
- Implements: The first administrator
- Depends on: What the scenarios give

### Sessions of the scenarios

Function · `ScenarioSessions` · **held**

- Owner: trame
- Parameters: { data: scenarios.AccessData }
- Serves: Callers known
- Implements: How a product's sessions are
- Depends on: What the scenarios give

### What the library's scenarios check

Message catalog · `AccessChecks`

- Owner: trame
- Written in: The language of the library's words

### Accounts on a database in memory

Technical choice · `AccountsInMemory` · **held**

- Decided by: trame
- Context: What identifies a caller is played as a product keeps it: only the clock and the caller are kept in memory.
- Chooses: Accounts as records, Identified by a session, Admitted by identity and roles, Deny overrides, Relations checked here
- In: Test, A model read from its JSON
- Serves: Callers known

### The attributes the scenarios keep

Technical choice · `AttributesOfTheScenarios` · **held**

- Decided by: trame
- Context: An add-on of the attributes of who calls is a product's: the scenarios play one on the person they sign in.
- Chooses: What the scenarios keep of their people
- In: Test
- Serves: Callers known

### Deny unless permit, where it is played

Technical choice · `DenyUnlessPermitPlayed` · **held**

- Decided by: trame
- Chooses: Deny unless permit
- In: Deny unless permit
- Serves: Callers known

### First applicable, where it is played

Technical choice · `FirstApplicablePlayed` · **held**

- Decided by: trame
- Chooses: First applicable
- In: First applicable
- Serves: Callers known

### Hashed and drawn for real

Technical choice · `HashedForReal` · **held**

- Decided by: trame
- Context: A double of the hashing would agree with the scenarios whatever Node.js does: the passwords are hashed and the tokens drawn for real.
- Chooses: Scrypt in Node.js, Tokens drawn by Node.js
- In: Test, A model read from its JSON
- Serves: Callers known

### Judged as the language says

Technical choice · `LanguageJudgment` · **held**

- Decided by: trame
- Context: The library raises nothing the language does not.
- In: Test
- Serves: Callers known

### The model read from its JSON, where it is played

Technical choice · `ModelReadFromJson` · **held**

- Decided by: trame
- Chooses: The model read from its JSON
- In: A model read from its JSON
- Serves: Callers known

### Each algorithm where it is played

Technical choice · `PermitOverridesPlayed` · **held**

- Decided by: trame
- Chooses: Permit overrides
- In: Permit overrides
- Serves: Callers known

### Permit unless deny, where it is played

Technical choice · `PermitUnlessDenyPlayed` · **held**

- Decided by: trame
- Chooses: Permit unless deny
- In: Permit unless deny
- Serves: Callers known

### Each way of trusting the provider where it is played

Technical choice · `ProviderAsSampled` · **held**

- Decided by: trame
- Chooses: The provider of the scenarios
- In: A provider
- Serves: Callers known

### The provider for its people alone, where it is played

Technical choice · `ProviderForItsPeople` · **held**

- Decided by: trame
- Chooses: The provider of the scenarios, for its people alone
- In: A provider trusted for its people alone
- Serves: Callers known

### A provider in memory

Technical choice · `ProviderInMemory` · **held**

- Decided by: trame
- Context: A provider's tokens are checked as a product checks them: only its keys are given.
- Chooses: The provider's keys, in memory, Admitted by identity and roles, Deny overrides
- In: A provider, A provider trusted for its people alone
- Serves: Callers known

### The scenarios' settings

Technical choice · `ScenarioSettings` · **held**

- Decided by: trame
- Context: A command of the library reads its settings through its ports: a scenario answers them with its own.
- Chooses: Sessions of the scenarios, The model the scenarios follow, The scenarios' first administrator, Secrets in memory
- In: Test
- Serves: Callers known

### Signatures checked for real

Technical choice · `SignaturesForReal` · **held**

- Decided by: trame
- Context: A double of the verification would agree with the scenarios whatever Node.js does: the signatures are checked for real.
- Chooses: Identified by the provider
- In: A provider, A provider trusted for its people alone
- Serves: Callers known

### Deny unless permit

Environment · `DeniedUnlessPermitted`

- Owner: trame

### First applicable

Environment · `FirstOne`

- Owner: trame

### A model read from its JSON

Environment · `ModelFromJson`

- Owner: trame

### Permit overrides

Environment · `PermitFirst`

- Owner: trame

### Permit unless deny

Environment · `PermittedUnlessDenied`

- Owner: trame

### A provider

Environment · `ProviderTest`

- Owner: trame

### A provider trusted for its people alone

Environment · `ProviderUnroled`

- Owner: trame

### Test

Environment · `Test`

- Owner: trame
- The build evaluates here: true

### Accounts identify their people

Scenario · `AccountsIdentifyTheirPeople` · **held**

- Owner: trame
- Parameters: { accounts: accounts.Accounts, admission: admission.CallerAdmission, scope: std/access.TheCaller, passwords: accounts.Passwords, data: scenarios.AccessData, http: std/web.Http, checks: scenarios.AccessChecks }
- Verifies: Accounts as records, Identified by a session, The token a request carries, Scrypt in Node.js, Tokens drawn by Node.js, Admitted by identity and roles, Sessions of the scenarios, What the scenarios keep of their people
- In: Test
- Decides for itself: The cost scrypt hashes with
- Depends on: The accounts a product keeps, The admission, Passwords, What the scenarios give, What the library's scenarios check

### Deny overrides, played

Scenario · `CombinedDenyOverrides` · **held**

- Owner: trame
- Parameters: { combining: combining.Combining, samples: scenarios.CombiningSamples, checks: scenarios.AccessChecks }
- Verifies: Deny overrides
- In: Test
- Depends on: How rules combine, Decisions to combine, What the library's scenarios check

### Deny unless permit, played

Scenario · `CombinedDenyUnlessPermit` · **held**

- Owner: trame
- Parameters: { combining: combining.Combining, samples: scenarios.CombiningSamples, checks: scenarios.AccessChecks }
- Verifies: Deny unless permit
- In: Deny unless permit
- Depends on: How rules combine, Decisions to combine, What the library's scenarios check

### First applicable, played

Scenario · `CombinedFirstApplicable` · **held**

- Owner: trame
- Parameters: { combining: combining.Combining, samples: scenarios.CombiningSamples, checks: scenarios.AccessChecks }
- Verifies: First applicable
- In: First applicable
- Depends on: How rules combine, Decisions to combine, What the library's scenarios check

### Permit overrides, played

Scenario · `CombinedPermitOverrides` · **held**

- Owner: trame
- Parameters: { combining: combining.Combining, samples: scenarios.CombiningSamples, checks: scenarios.AccessChecks }
- Verifies: Permit overrides
- In: Permit overrides
- Depends on: How rules combine, Decisions to combine, What the library's scenarios check

### Permit unless deny, played

Scenario · `CombinedPermitUnlessDeny` · **held**

- Owner: trame
- Parameters: { combining: combining.Combining, samples: scenarios.CombiningSamples, checks: scenarios.AccessChecks }
- Verifies: Permit unless deny
- In: Permit unless deny
- Depends on: How rules combine, Decisions to combine, What the library's scenarios check

### Rules that guard a call

Scenario · `GuardsDecideTheCall` · **held**

- Owner: trame
- Parameters: { accounts: accounts.Accounts, admission: admission.CallerAdmission, data: scenarios.AccessData, http: std/web.Http, checks: scenarios.AccessChecks }
- Verifies: Admitted by identity and roles, Deny overrides
- In: Test
- Decides for itself: The cost scrypt hashes with
- Depends on: The accounts a product keeps, The admission, What the scenarios give, What the library's scenarios check

### Relations of a model read from its JSON

Scenario · `ModelWithoutItsParts` · **held**

- Owner: trame
- Parameters: { relations: relations.Relations, broken: scenarios.BrokenModel, checks: scenarios.AccessChecks }
- Verifies: Relations checked here, The model read from its JSON
- In: A model read from its JSON
- Depends on: Relations, A model as a product might read it, What the library's scenarios check

### A provider identifies its people alone

Scenario · `ProviderGivesThePersonAlone` · **held**

- Owner: trame
- Parameters: { admission: admission.CallerAdmission, sample: scenarios.ProviderSample, http: std/web.Http, checks: scenarios.AccessChecks, counts: std/algebra.Counts }
- Verifies: Identified by the provider, The provider of the scenarios, for its people alone, Admitted by identity and roles
- In: A provider trusted for its people alone
- Depends on: The admission, A provider's sample, What the library's scenarios check

### A provider identifies its people

Scenario · `ProviderIdentifiesItsPeople` · **held**

- Owner: trame
- Parameters: { admission: admission.CallerAdmission, sample: scenarios.ProviderSample, http: std/web.Http, checks: scenarios.AccessChecks, counts: std/algebra.Counts }
- Verifies: Identified by the provider, The token a request carries, The provider's keys, in memory, The provider of the scenarios, Admitted by identity and roles
- In: A provider
- Depends on: The admission, A provider's sample, What the library's scenarios check

### Relations follow the model

Scenario · `RelationsFollowTheModel` · **held**

- Owner: trame
- Parameters: { relations: relations.Relations, samples: scenarios.RelationSamples, checks: scenarios.AccessChecks }
- Verifies: Relations checked here, The model the scenarios follow
- In: Test
- Depends on: Relations, Relations of the scenarios, What the library's scenarios check

### The root account made at a deployment

Scenario · `RootAccountPrepared` · **held**

- Owner: trame
- Parameters: { root: accounts.RootAccount, accounts: accounts.Accounts, secrets: accounts.SecretsKept, states: accounts.RootStates, data: scenarios.AccessData, checks: scenarios.AccessChecks }
- Verifies: The root account, The scenarios' first administrator, Secrets in memory, Accounts as records
- In: Test
- Decides for itself: The cost scrypt hashes with
- Depends on: The root account, The accounts a product keeps, The secrets a scenario gives, What preparing the root account did, What the scenarios give, What the library's scenarios check

## Access · SDLC

### How a version is published on npm

Decision · `NpmSettings`

- Decided by: trame
- Value: { on: { branches: main }, job: access-npm, runsOn: ubuntu-24.04, node: 24, artefacts: { days: 1 }, runner: github-actions, packages: true }
- Rejected: Published from a person's machine at each version, a token would live on a machine, and nothing would say which workflow published; Published by hand, on demand, a version merged would wait for someone to remember it

### How a pull request is checked on GitHub

Decision · `PullRequestsOnGitHub`

- Decided by: trame
- Value: { on: { pullRequests: main }, job: access, runsOn: ubuntu-24.04, node: 22, artefacts: { days: 30 }, runner: github-actions, pullRequest: { review: false } }
- Rejected: Only when a pull request touches the project, GitHub keeps a pull request waiting for a check it requires and that never ran; Merged by GitHub whatever it changes, what people decided would reach main without a person

### What people decided is merged by a person

Architecture decision · `MergedByPeopleWhenTheyDecided` · **held**

- Decided by: trame
- Context: Most pull requests change code, which its checks prove; a few change what people decided (a lock), which a check cannot approve for them.
- Consequences: The project chooses std's way MergedUnlessDecided: GitHub merges a pull request once it holds, unless it changes a lock; the workflow keeps it from merging then, and pull-request says why.
- Rejected: Merged by GitHub whatever it changes, what people decided would reach main without a person; Merged by a person, always, each pull request would wait for a person, even one that changes nothing people decided
- Serves: Callers known
- Applied by: Merged once it holds, unless people decided

### Merged once it holds, unless people decided

Technical choice · `OurWayOfMerging` · **held**

- Decided by: trame
- In: Local

### The npm workflow

Artefact · `NpmWorkflow` · **unknown**

- Owner: trame
- Path: ../../.github/workflows/access-npm.yml
- Media type: application/yaml
- Runs elsewhere: On npm
- Its writer's settings: How a version is published on npm

### The pull requests' workflow

Artefact · `PullRequestWorkflow` · **held**

- Owner: trame
- Path: ../../.github/workflows/access-pull-request.yml
- Media type: application/yaml
- Runs elsewhere: The next version
- Its writer's settings: How a pull request is checked on GitHub

### The library of access

Artefact · `TheLibrary` · **held**

- Owner: trame
- Path: src
- A version of the project: true
- Leaves out the modules: packages, releases, sdlc, taken

### The next version

Shipment · `NextVersion` · **held**

- Owner: trame
- Target: version
- Ships: The library of access
- Follows the policy: How a version is made

### On npm

Shipment · `OnNpm` · **held**

- Owner: trame
- Target: npm
- Ships: The library of access
- Programs assembled for: Local

### The files that run it elsewhere

Shipment · `RunnersWritten` · **unknown**

- Owner: trame
- Target: repository
- Ships: The pull requests' workflow, The npm workflow

### Its decisions applied

Obligation · `DecisionsApplied`

- Owner: trame
- Serves: Callers known

### Its functions verified

Obligation · `FunctionsVerified`

- Owner: trame
- A gap weighs: error
- Serves: Callers known

### Its packages safe

Obligation · `PackagesSafe`

- Owner: trame
- Serves: Callers known

### Its requirements held

Obligation · `RequirementsServed`

- Owner: trame
- Serves: Callers known

### What it states, published

Obligation · `StatementsPublished`

- Owner: trame
- A gap weighs: error
- Serves: Callers known

### How a version is made

Policy · `VersionMode`

- Owner: trame
- Its obligations: Its functions verified, Its requirements held, Its decisions applied, Its packages safe, What it states, published

## Access · What it takes

### Taken from the libraries

Architecture decision · `TakenFromTheLibraries` · **unknown**

- Decided by: trame
- Context: Every project runs the commands of libs/commands and shows its graph in libs/documents' page: the libraries compose what these need, with their reasons.
- Consequences: The project takes each composition whole in its environments; what a release of a library adds reaches it with the release.
- Serves: Callers known
- Applied by: What the libraries offer, taken: CommandsOnAMachine, What the libraries offer, taken: ThePageInABrowser, The company's names on npm, chosen, What libs/npm offers, taken: PublishedFromAMachine

### Our names on npm, here

Function · `NamesOnNpmHere` · **unknown**

- Owner: trame
- Parameters: { names: team/npm.OurNamesOnNpm }
- Serves: Callers known

### commands

Package · `commandsLibrary`

- Owner: trame
- Name: commands
- Version: 0.10.0
- How it joins the graph: library
- Its path: ../commands/releases/0.10.0
- Serves: Callers known

### documents

Package · `documentsLibrary`

- Owner: trame
- Name: documents
- Version: 0.9.0
- How it joins the graph: library
- Its path: ../documents/releases/0.9.0
- Serves: Callers known

### npm

Package · `npmLibrary`

- Owner: trame
- Name: npm
- Version: 0.1.0
- How it joins the graph: library
- Its path: ../npm/releases/0.1.0
- Serves: Callers known

### What the libraries offer, taken: CommandsOnAMachine

Technical choice · `CommandsTaken` · **held**

- Decided by: trame
- Context: Every project runs the same commands on its own graph: the engine's own reached its modules, out of reach of any project's choice.
- In: Local

### The company's names on npm, chosen

Technical choice · `NamesChosen` · **unknown**

- Decided by: trame
- Chooses: Our names on npm, here
- In: Local

### What the libraries offer, taken: ThePageInABrowser

Technical choice · `PageTaken` · **held**

- Decided by: trame
- Context: A project assembles the library's page for its own environment of a browser: what the program asks of the browser is what every browser has.
- In: Browser

### What libs/npm offers, taken: PublishedFromAMachine

Technical choice · `PublishedTaken` · **held**

- Decided by: trame
- Context: Each project publishes its own versions: the command reads the project at hand, and asks npm through the source of its origin, npm itself on a machine.
- In: Local

### Browser

Environment · `Browser`

- Owner: trame

### Local

Environment · `Local`

- Owner: trame

## Access · Words

### The language of the library's words

Decision · `WordsLanguage`

- Decided by: trame
- Value: { tag: en-GB }

### What the admission says

Message catalog · `AccessWords`

- Owner: trame
- Written in: The language of the library's words
