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
  `Http`), otherwise the body runs for the caller (`request.caller`) within their scope (std's `TheCaller`), which keeps
  them to their own records (libs/data 0.7.0). ADR "Who calls is checked before the body".
- `src/scenarios.ts` — played on what a product runs: Node.js's scrypt, random source and signatures for real, the
  database, the clock and the caller in memory; a provider's tokens are a sample it signed once (one valid, one for
  another client, one ended, one forged).

A product depends on the admission from its component (`admission: CallerAdmission`), chooses in each environment how
its callers are identified (`BySession` with `AccountsAsRecords`, `ScryptPasswords`, `RandomTokens`; or `ByProvider`
with `KeysOfTheProvider`) with std's `CallerOfTheRequest`, and answers the settings with its decisions. The reservations
example is the proof.

What comes next (C7, part 2): relations (ReBAC), attributes (ABAC), how rules combine, and engines that decide
elsewhere.
