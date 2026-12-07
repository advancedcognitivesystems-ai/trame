# Snapshot

*The exact state expected on 7 December 2026, without history: the values in force, without the amendments that produced them.*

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

### The accounts a product keeps

Port · `Accounts`

- Owner: trame
- Declared effects: { create: read, write, random, asynchronous, open: read, write, random, time, asynchronous, close: write, grant: read, write, revoke: read, write }

### Passwords

Port · `Passwords`

- Owner: trame
- Declared effects: { hash: random, asynchronous, verify: asynchronous }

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

### Tokens drawn by Node.js

Implementation · `RandomTokens` · **held**

- Owner: trame
- Parameters: { size: accounts.TokenSize, sha: std/algorithms.Sha256, encodings: std/system.NodeEncodings }
- Implements: The tokens of sessions
- Depends on: A session's token

### Scrypt in Node.js

Implementation · `ScryptPasswords` · **held**

- Owner: trame
- Parameters: { scrypt: accounts.ScryptParameters, encodings: std/system.NodeEncodings }
- Implements: Passwords
- Depends on: Scrypt, as OWASP says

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

### Who calls is checked before the body

Architecture decision · `CheckedBeforeTheBody` · **held**

- Decided by: trame
- Context: An audience that carried an identity was a promise: whoever reached its entry points called as one of it, and a body that wanted to know who called had nowhere to ask.
- Consequences: A component of a product whose audiences carry an identity depends on the admission (libs/access) and chooses, where it runs, how callers are identified; its programs refuse an unidentified caller (401) or a role missing (403), and each body runs for its caller, kept to their own records.
- Rejected: The body asks, a body that forgets lets anyone in, and nothing proves it does not; The HTTP server, chosen by environment, where the check is made would not be in the graph, and a command or a message would need another
- Serves: Callers known
- Applied by: The admission, Admitted by identity and roles

### The admission

Port · `CallerAdmission`

- Owner: trame
- Declared effects: { admit: read, network, time, asynchronous }

### Admitted by identity and roles

Function · `AdmittedByRoles` · **held**

- Owner: trame
- Parameters: { identification: identification.Identification, scope: std/access.TheCaller, http: std/web.Http, counts: std/algebra.Counts, say: words.AccessWords }
- Serves: Callers known
- Implements: The admission
- Depends on: Who calls, What the admission says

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
- Version: 0.12.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../../ci/releases/0.12.0
- Serves: Callers known

### The library of data

Package · `Data`

- Owner: trame
- Name: data
- Version: 0.7.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../data/releases/0.7.0
- Serves: Callers known

### The judgment

Package · `Judgment`

- Owner: trame
- Name: judgment
- Version: 0.3.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../judgment/releases/0.3.0
- Serves: Callers known

### Trame

Package · `Language`

- Owner: trame
- Name: trame
- Version: 153
- How it joins the graph: language
- Its path: ../../generations/g153
- Serves: Callers known

### The people of the repository

Package · `People`

- Owner: trame
- Name: team
- Version: 0.1.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../team/releases/0.1.0
- Serves: Callers known

### std

Package · `StandardLibrary`

- Owner: trame
- Name: std
- Version: 0.43.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../../std/releases/0.43.0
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

## Access · Scenarios

### What the scenarios give

Decision · `AccessData`

- Decided by: trame
- Value: { person: ada, password: correct horse battery staple, wrong: correct horse, role: support, other: operator, lasts: 8 h }

### A provider's sample

Decision · `ProviderSample`

- Decided by: trame
- Value: { provider: { issuer: https://id.example.org, audience: reservations, roles: roles }, jwks: { kty: RSA, n: 1FO8RjxgqD__8BA-5pfSiYS-8seE_bVkcaycTqzFMRMWrQM_J4jiXGHana45edKgir45isC5qnbgJWKTSN8WjmFNuNY-V7EFtU6yCqKPPrrB5o9RuFy0pOIDJCxjwF5lpZsZSzkyzX0lKblQ5I4_KYRzwXTeHMfYRUqenb1Jnn9P97pYpPVf0W4xEVacEbEmdfI32mqRxhc9OZoPHFORNjtMjBbQC8B-gukRRDdced4LGboCK03z0ASWziPYbMnGooq5YoMnBtc0hDVg7mhi930vOEJInWfQZYb6W4liA3ocg8uc9Rp8IhfEuhyhAV4MXsL4a0oSVQvU7ZMRTwryZw, e: AQAB, kid: sample-1, alg: RS256, use: sig }, valid: eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6InNhbXBsZS0xIn0.eyJpc3MiOiJodHRwczovL2lkLmV4YW1wbGUub3JnIiwiYXVkIjoicmVzZXJ2YXRpb25zIiwic3ViIjoiYWRhIiwicm9sZXMiOlsic3VwcG9ydCJdLCJpYXQiOjE3OTA4MTI4MDAsImV4cCI6MTg5MzQ1NjAwMH0.Z9YH6Zt6klh5Yx1djpO5LdBiKSm0-_asMEPINwc1U_GjgQMvQWvYRFbVsY_RXpSOVzZ9dd9unU4zCgDGeh5bdFqF3Dzzi3D1xpjM1zJW3FjFpG7ucEOTUXwC-l4aovA89Ml72fEYprdYS9RnLBAiPK1rzFvCl9S_6ZXk25Ta6s6vAG2UmOKPiCPEUZNshPS_eLv4SBlxk1K6GnWyUURAW5Jhell_9e43EKmzvzdfflRUIoBFgORVGXr82k6L5atzbU64IUdlabm23mJeblgVHpK01jwtFPsBLFQT1WylncL97KUL4l3ImzYzENPx8_TuY5mMv4SN0jOxMn6evN6O1w, otherAudience: eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6InNhbXBsZS0xIn0.eyJpc3MiOiJodHRwczovL2lkLmV4YW1wbGUub3JnIiwiYXVkIjoiYW5vdGhlci1jbGllbnQiLCJzdWIiOiJhZGEiLCJyb2xlcyI6WyJzdXBwb3J0Il0sImlhdCI6MTc5MDgxMjgwMCwiZXhwIjoxODkzNDU2MDAwfQ.H3UTgI1bKSw3E9vCidq7PKVYcFsSA9pEr872lEg9Ua_0SwlXujI8cUefcWO4blKN4xSjEmPaMjBpwf8YKz8nRXWRKDUQlnm5RM2yJWPKOiCQhOcZ_mORFGp9u9ikNmhMAYj9OYDOX9I_ya-kf9GbPn0z3ds1zUF1FG04JpgulciVjWdpmz03wEfUZjpAj37ySzZEbEmzVcegXPZ4Hzu5DAN4RB2kvljCpkC95vE3dpx-3E7494XByIgqNAKLPIsDpPKMMYSAlv1XUkvAaeePpjrhxBSXk2YevemKE01Mi3RfmfKeeIfkbKCIBqPd7gFEeENBVw8ZgUfOu1fulm47qA, expired: eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6InNhbXBsZS0xIn0.eyJpc3MiOiJodHRwczovL2lkLmV4YW1wbGUub3JnIiwiYXVkIjoicmVzZXJ2YXRpb25zIiwic3ViIjoiYWRhIiwicm9sZXMiOlsic3VwcG9ydCJdLCJpYXQiOjE3OTA4MTI4MDAsImV4cCI6MTc2NzIyNTYwMH0.aRzcou8fT-Hx-4TWgTELiFxGKWoHc7tNj_6iiGlZIZk8lFfgVoz1M-UhBILwePA0gL_gumQtoADM-Y5eTzNVDpTnP99eCv8Wp5tEn7fRND7bbiXaaxxfvlINxMlvHTd0Pj_vQLpHm6H4-nDR0J4jwAB-0MWsBRl_4W_97P4SoYZl_OPOStCFum4oQISqk8bl_cq0hw_LuFVgo317oAYU1LanLm7oP1BCXDvE9DaVLWTESY3rOeZDnpb2sF3sZiHJP2ASvHMI_SI7CubTvNOak1IyU-VIKVUAHztdECs4twGzldpJlGAqg7xHlXO56ENefAW5C0JwoOM3jPch9OgKVQ, forged: eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6InNhbXBsZS0xIn0.eyJpc3MiOiJodHRwczovL2lkLmV4YW1wbGUub3JnIiwiYXVkIjoicmVzZXJ2YXRpb25zIiwic3ViIjoiYWRhIiwicm9sZXMiOlsic3VwcG9ydCJdLCJpYXQiOjE3OTA4MTI4MDAsImV4cCI6MTg5MzQ1NjAwMH0.Z9YH6Zt6klh5Yx1djpO5LdBiKSm0-_asMEPINwc1U_GjgQMvQWvYRFbVsY_RXpSOVzZ9dd9unU4zCgDGeh5bdFqF3Dzzi3D1xpjM1zJW3FjFpG7ucEOTUXwC-l4aovA89Ml72fEYprdYS9RnLBAiPK1rzFvCl9S_6ZXk25Ta6s6vAG2UmOKPiCPEUZNshPS_eLv4SBlxk1K6GnWyUURAW5Jhell_9e43EKmzvzdfflRUIoBFgORVGXr82k6L5atzbU64IUdlabm23mJeblgVHpK01jwtFPsBLFQT1WylncL97KUL4l3ImzYzENPx8_TuY5mMv4SN0jOxMn6evNAAAA, person: ada, role: support }

### Played on what a product runs

Architecture decision · `PlayedAsAProductRuns` · **held**

- Decided by: trame
- Context: What identifies a caller fails quietly: a hash compared badly, a signature not checked, a session that never ends. A double of it would prove nothing.
- Consequences: The scenarios run the real hashing, tokens and signatures; a provider's tokens are a sample it signed once, the scenarios sign nothing.
- Rejected: Doubles of the hashing and the signatures, they would agree with the scenarios, whatever Node.js does
- Serves: Callers known
- Applied by: Accounts on a database in memory, Hashed and drawn for real, A provider in memory, Signatures checked for real, The scenarios' settings, Judged as the language says

### The provider's keys, in memory

Function · `KeysInMemory` · **held**

- Owner: trame
- Parameters: { sample: scenarios.ProviderSample }
- Serves: Callers known
- Implements: The provider's keys
- Depends on: A provider's sample

### The provider of the scenarios

Function · `ScenarioProvider` · **held**

- Owner: trame
- Parameters: { sample: scenarios.ProviderSample }
- Serves: Callers known
- Implements: The provider a product trusts
- Depends on: A provider's sample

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
- Chooses: Accounts as records, Identified by a session, Admitted by identity and roles
- In: Test
- Serves: Callers known

### Hashed and drawn for real

Technical choice · `HashedForReal` · **held**

- Decided by: trame
- Context: A double of the hashing would agree with the scenarios whatever Node.js does: the passwords are hashed and the tokens drawn for real.
- Chooses: Scrypt in Node.js, Tokens drawn by Node.js
- In: Test
- Serves: Callers known

### Judged as the language says

Technical choice · `LanguageJudgment` · **held**

- Decided by: trame
- Context: The library raises nothing the language does not.
- In: Test
- Serves: Callers known

### A provider in memory

Technical choice · `ProviderInMemory` · **held**

- Decided by: trame
- Context: A provider's tokens are checked as a product checks them: only its keys are given.
- Chooses: The provider's keys, in memory, The provider of the scenarios, Admitted by identity and roles
- In: A provider
- Serves: Callers known

### The scenarios' settings

Technical choice · `ScenarioSettings` · **held**

- Decided by: trame
- Context: A command of the library reads its settings through its ports: a scenario answers them with its own.
- Chooses: Sessions of the scenarios
- In: Test
- Serves: Callers known

### Signatures checked for real

Technical choice · `SignaturesForReal` · **held**

- Decided by: trame
- Context: A double of the verification would agree with the scenarios whatever Node.js does: the signatures are checked for real.
- Chooses: Identified by the provider
- In: A provider
- Serves: Callers known

### A provider

Environment · `ProviderTest`

- Owner: trame

### Test

Environment · `Test`

- Owner: trame
- The build evaluates here: true

### Accounts identify their people

Scenario · `AccountsIdentifyTheirPeople` · **held**

- Owner: trame
- Parameters: { accounts: accounts.Accounts, admission: admission.CallerAdmission, scope: std/access.TheCaller, data: scenarios.AccessData, http: std/web.Http, checks: scenarios.AccessChecks }
- Verifies: Accounts as records, Identified by a session, The token a request carries, Scrypt in Node.js, Tokens drawn by Node.js, Admitted by identity and roles, Sessions of the scenarios
- In: Test
- Depends on: The accounts a product keeps, The admission, What the scenarios give, What the library's scenarios check

### A provider identifies its people

Scenario · `ProviderIdentifiesItsPeople` · **held**

- Owner: trame
- Parameters: { admission: admission.CallerAdmission, sample: scenarios.ProviderSample, http: std/web.Http, checks: scenarios.AccessChecks }
- Verifies: Identified by the provider, The token a request carries, The provider's keys, in memory, The provider of the scenarios, Admitted by identity and roles
- In: A provider
- Depends on: The admission, A provider's sample, What the library's scenarios check

## Access · SDLC

### How a pull request is checked on GitHub

Decision · `PullRequestsOnGitHub`

- Decided by: trame
- Value: { on: { pullRequests: main }, job: access, runsOn: ubuntu-24.04, node: 22, artefacts: { days: 30 }, runner: github-actions, pullRequest: { review: false, merge: onceItHoldsUnlessDecided } }
- Rejected: Only when a pull request touches the project, GitHub keeps a pull request waiting for a check it requires and that never ran; Merged by GitHub whatever it changes, what people decided would reach main without a person

### The pull requests' workflow

Artefact · `PullRequestWorkflow` · **held**

- Owner: trame
- Path: ../../.github/workflows/access-pull-request.yml
- Media type: application/yaml
- Runs elsewhere: The next version
- Its writer's settings: How a pull request is checked on GitHub

### The library of access

Artefact · `TheLibrary` · **unknown**

- Owner: trame
- Path: src
- A version of the project: true

### The next version

Shipment · `NextVersion` · **unknown**

- Owner: trame
- Target: version
- Ships: The library of access
- Follows the policy: How a version is made

### The files that run it elsewhere

Shipment · `RunnersWritten` · **held**

- Owner: trame
- Target: repository
- Ships: The pull requests' workflow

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

### How a version is made

Policy · `VersionMode`

- Owner: trame
- Its obligations: Its functions verified, Its requirements held, Its decisions applied, Its packages safe

## Access · What it takes

### Taken from the libraries

Architecture decision · `TakenFromTheLibraries` · **held**

- Decided by: trame
- Context: Every project runs the commands of libs/commands and shows its graph in libs/documents' page: the libraries compose what these need, with their reasons.
- Consequences: The project takes each composition whole in its environments; what a release of a library adds reaches it with the release.
- Serves: Callers known
- Applied by: What the libraries offer, taken: CommandsOnAMachine, What the libraries offer, taken: ThePageInABrowser

### commands

Package · `commandsLibrary`

- Owner: trame
- Name: commands
- Version: 0.7.0
- How it joins the graph: library
- Its path: ../commands/releases/0.7.0
- Serves: Callers known

### documents

Package · `documentsLibrary`

- Owner: trame
- Name: documents
- Version: 0.7.0
- How it joins the graph: library
- Its path: ../documents/releases/0.7.0
- Serves: Callers known

### What the libraries offer, taken: CommandsOnAMachine

Technical choice · `CommandsTaken` · **held**

- Decided by: trame
- Context: Every project runs the same commands on its own graph: the engine's own reached its modules, out of reach of any project's choice.
- In: Local

### What the libraries offer, taken: ThePageInABrowser

Technical choice · `PageTaken` · **held**

- Decided by: trame
- Context: A project assembles the library's page for its own environment of a browser: what the program asks of the browser is what every browser has.
- In: Browser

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
