# Access

A Trame library (C7): a product knows who calls it and what each caller may do, written once.

Since g153 the language writes, into each program, a check before the body of every entry point whose audience carries
an identity (`carries: [Identity.person]`), with the roles it admits (`admits`) and whether it reaches every owner's
records (`everyOwner`). The program asks its component's `admission`; this library offers it, and the ways a caller is
identified.

- `src/identification.ts` — the port `Identification` (who calls, as a request tells it) and `BearerToken`, the token a
  request carries as RFC 6750 says.
- `src/accounts.ts` — the accounts a product keeps, as entities of libs/data: `Account` (the password as scrypt hashed
  it, with OWASP's parameters: `ScryptParameters`), `Session` (kept by the digest of its token, until the time the
  product decides in its answer to `SessionSettings`), `Holder` (the roles a person holds, granted while the product
  runs). The port `Accounts` (create, open, close, grant, revoke), `AccountsAsRecords` over libs/data's `Records`;
  `Passwords` (`ScryptPasswords`), `SessionTokens` (`RandomTokens`, 256 bits, base64url: `TokenSize`); `BySession`
  identifies a request by its session.
- `src/provider.ts` — a provider a product trusts (OpenID Connect, its client only): `ByProvider` checks a JSON Web
  Token's signature (RS256) with the provider's keys (`ProviderKeys`, `KeysOfTheProvider` from its `jwks_uri`), its
  issuer, its audience and its times, and reads the person (`sub`) and the roles its claim gives; the product answers
  `ProviderSettings`.
- `src/admission.ts` — the port `CallerAdmission` (the language's `Admission`) and `AdmittedByRoles`: 401 when nobody is
  identified, 403 when an identity the audience carries or every role it admits is missing (HTTP's statuses, std's
  `Http`); within the caller's scope (std's `TheCaller`), which keeps them to their own records (libs/data 0.7.0), the
  rules that guard the entry point (since 0.2.0, g154: `guards: [permit(Rule), deny(Other)]`) are asked in their order,
  and their decisions combine as the product's strategy says; anything but Permit refuses (403); then the body runs for
  the caller (`request.caller`). ADR "Who calls is checked before the body".
- `src/combining.ts` (0.2.0) — XACML 3.0 (`Xacml`: Permit, Deny, NotApplicable, Indeterminate{D|P|DP}); the port
  `Combining` and its strategies, the standard's rule-combining algorithms: `DenyOverrides`, `PermitOverrides`,
  `FirstApplicable`, `DenyUnlessPermit`, `PermitUnlessDeny`. A product chooses one by a binding (ADR "How rules combine
  is the product's strategy"). A rule that applies gives its effect, one that does not NotApplicable, one that fails
  Indeterminate extended by its effect.
- `src/relations.ts` (0.2.0) — relations as Zanzibar keeps them: the product's model in OpenFGA's JSON (schema 1.1,
  `AuthorizationModel`: direct relations, computed, through a related object, union, intersection, difference), which
  it answers `RelationsModel` with; the links as records of the entity `Relationship`, in Zanzibar's notation
  (`object#relation@user`, `Zanzibar`); the port `Relations` (check, write, remove) and `RelationsHere`, the engine of the
  model on the records, to the depth OpenFGA's server allows (`OpenFgaModel`). A server of OpenFGA is one more strategy,
  written when a product needs it (ADR "Relations as Zanzibar keeps them").
- `src/scenarios.ts` — played on what a product runs: Node.js's scrypt, random source and signatures for real, the
  database, the clock and the caller in memory; a provider's tokens are a sample it signed once (one valid, one for
  another client, one ended, one forged); the guards of a call; a model of stations and reservations checked; each
  combining algorithm in an environment of its own, on the same samples.

A product depends on the admission from its component (`admission: CallerAdmission`), chooses in each environment how
its callers are identified (`BySession` with `AccountsAsRecords`, `ScryptPasswords`, `RandomTokens`; or `ByProvider`
with `KeysOfTheProvider`) with std's `CallerOfTheRequest`, how its rules combine (one strategy of `Combining`) and, if
its rules follow relations, `RelationsHere` with its model; it answers the settings with its decisions. A rule that
guards is a function of the product realizing `Guarding` (it may read, never write), or a requirement whose criteria
play it. The reservations example is the proof.

A rule on attributes (ABAC, NIST SP 800-162) is a rule of the product: it reads the resource's record and the clock
itself, and the caller's attributes from the request (0.3.0, `src/attributes.ts`): the claims a provider's settings
name (`ProviderWay.attributes`), then what each add-on of the extension point `SubjectAttributes` gives from the
product's records, which the admission gives the caller before the guards (ADR "Who calls carries their attributes").

A product administered through its own API gets its first administrator from its deployment (0.3.0, in
`src/accounts.ts`): `RootAccount` makes the account of the person the product decides (`RootSettings`), with the
password the deployment is given as a secret (`DeploymentSecrets`: `SecretsInTheEnvironment`; in scenarios
`SecretsInMemory` and `SecretsKept`), then grants it the role that administers; ready once made, nothing without the
secret, and an account of that name without the role stops the deployment (`RootStates`). Nothing is drawn and printed:
a CI's log would keep it (ADR "The root account is made at a deployment"). `Accounts.change` changes a password for
whoever gives the one it replaces; `Accounts.holds` says whether a person holds a role.

What comes next: engines that decide elsewhere (a server of OpenFGA, a decision point of XACML), each one more strategy
of the same port, when a product needs one.
