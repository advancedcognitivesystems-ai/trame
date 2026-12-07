/** Access · Scenarios */

import type { JsonWebKey } from "node:crypto"
import { Identity, type Admitted, type Caller, type Quantity } from "#trame/kernel"
import type { Request, Response } from "#trame/kinds/entry-point"
import { environment } from "#trame/kinds/environment"
import { binding } from "#trame/kinds/binding"
import { decision } from "#trame/kinds/decision"
import { catalog } from "#trame/kinds/catalog"
import { scenario } from "#trame/kinds/scenario"
import { fn } from "#trame/kinds/function"
import { adr } from "#trame/kinds/adr"
import { RecordsInSql, SqliteTables, StartEmpty, SqliteInMemory } from "#data/records"
import { ClockStopped } from "#std/running"
import { CallerInMemory, TheCaller } from "#std/access"
import { Http } from "#std/web"
import { Time, h } from "#std/measures"
import { Strategy, Adapter } from "#std/patterns"
import { AsTheLanguageSays } from "#judgment/hardening"
import { Accounts, AccountsAsRecords, BySession, ScryptPasswords, RandomTokens, SessionSettings } from "./accounts"
import { ByProvider, ProviderKeys, ProviderSettings, type ProviderWay } from "./provider"
import { CallerAdmission, AdmittedByRoles } from "./admission"
import { BearerToken } from "./identification"
import { WordsLanguage, AccessWords } from "./words"
import { CallersKnown } from "./product"

// What the library offers is played here: the accounts a product keeps, on a database in memory, with the real
// password hashing and tokens; a provider's tokens checked against its keys, with tokens it signed once (a sample: the
// scenarios sign nothing); the admission refusing and running a body, within the caller's scope.

/**
 * Test
 * Where the library's scenarios run, and its build evaluates: the accounts a product keeps, on a database in memory.
 */
export const Test = environment({ owner: "trame", evaluates: true })

/**
 * A provider
 * Where a provider's tokens are played: its keys and its tokens a sample.
 */
export const ProviderTest = environment({ owner: "trame" })

/**
 * Judged as the language says
 * Where the library's build evaluates, it raises nothing.
 */
export const LanguageJudgment = binding({
  owner: "trame", chooses: [AsTheLanguageSays], environments: [Test], follows: [Strategy], serves: [CallersKnown],
  context: "The library raises nothing the language does not.",
})

/**
 * Accounts on a database in memory
 * The records of the scenarios in SQL, tables made empty; the clock stopped; the caller kept in memory; the accounts,
 * the sessions and the admission as a product keeps them.
 */
export const AccountsInMemory = binding({
  owner: "trame",
  chooses: [RecordsInSql, SqliteTables, StartEmpty, ClockStopped, CallerInMemory, AccountsAsRecords, BySession, AdmittedByRoles],
  environments: [Test],
  follows: [Strategy],
  serves: [CallersKnown],
  context: "What identifies a caller is played as a product keeps it: only the clock and the caller are kept in memory.",
})

/**
 * Hashed and drawn for real
 * Node.js's scrypt and random source where the scenarios run, and SQLite in memory: what a product runs, but the disk.
 */
export const HashedForReal = binding({
  owner: "trame",
  chooses: [SqliteInMemory, ScryptPasswords, RandomTokens],
  environments: [Test],
  follows: [Adapter],
  serves: [CallersKnown],
  context: "A double of the hashing would agree with the scenarios whatever Node.js does: the passwords are hashed and the tokens drawn for real.",
})

/**
 * What the scenarios give
 * A person, their password and a wrong one, the role granted and another; how long a session lasts in the scenarios.
 */
export const AccessData = decision<{ person: string; password: string; wrong: string; role: string; other: string; lasts: Quantity<typeof Time> }>({
  owner: "trame",
  value: { person: "ada", password: "correct horse battery staple", wrong: "correct horse", role: "support", other: "operator", lasts: h(8) },
})

/**
 * Sessions of the scenarios
 * A session lasts as the scenarios say.
 */
export const ScenarioSessions = fn({
  owner: "trame", implements: [SessionSettings], serves: [CallersKnown],
  deps: { data: AccessData },
  body: ({ data }) => ({ lasts: data.lasts }),
})

/**
 * A provider's sample
 * The provider the scenarios trust (its issuer, the product's client, the claim of roles), its public key, and tokens it
 * signed once: one valid until 2030, one for another client, one ended in January 2026, one whose signature was changed.
 */
export const ProviderSample = decision<{
  provider: ProviderWay; jwks: JsonWebKey[]; valid: string; otherAudience: string; expired: string; forged: string; person: string; role: string
}>({
  owner: "trame",
  value: {
    provider: { issuer: "https://id.example.org", audience: "reservations", roles: "roles" },
    jwks: [{"kty": "RSA", "n": "1FO8RjxgqD__8BA-5pfSiYS-8seE_bVkcaycTqzFMRMWrQM_J4jiXGHana45edKgir45isC5qnbgJWKTSN8WjmFNuNY-V7EFtU6yCqKPPrrB5o9RuFy0pOIDJCxjwF5lpZsZSzkyzX0lKblQ5I4_KYRzwXTeHMfYRUqenb1Jnn9P97pYpPVf0W4xEVacEbEmdfI32mqRxhc9OZoPHFORNjtMjBbQC8B-gukRRDdced4LGboCK03z0ASWziPYbMnGooq5YoMnBtc0hDVg7mhi930vOEJInWfQZYb6W4liA3ocg8uc9Rp8IhfEuhyhAV4MXsL4a0oSVQvU7ZMRTwryZw", "e": "AQAB", "kid": "sample-1", "alg": "RS256", "use": "sig"}],
    valid: "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6InNhbXBsZS0xIn0.eyJpc3MiOiJodHRwczovL2lkLmV4YW1wbGUub3JnIiwiYXVkIjoicmVzZXJ2YXRpb25zIiwic3ViIjoiYWRhIiwicm9sZXMiOlsic3VwcG9ydCJdLCJpYXQiOjE3OTA4MTI4MDAsImV4cCI6MTg5MzQ1NjAwMH0.Z9YH6Zt6klh5Yx1djpO5LdBiKSm0-_asMEPINwc1U_GjgQMvQWvYRFbVsY_RXpSOVzZ9dd9unU4zCgDGeh5bdFqF3Dzzi3D1xpjM1zJW3FjFpG7ucEOTUXwC-l4aovA89Ml72fEYprdYS9RnLBAiPK1rzFvCl9S_6ZXk25Ta6s6vAG2UmOKPiCPEUZNshPS_eLv4SBlxk1K6GnWyUURAW5Jhell_9e43EKmzvzdfflRUIoBFgORVGXr82k6L5atzbU64IUdlabm23mJeblgVHpK01jwtFPsBLFQT1WylncL97KUL4l3ImzYzENPx8_TuY5mMv4SN0jOxMn6evN6O1w",
    otherAudience: "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6InNhbXBsZS0xIn0.eyJpc3MiOiJodHRwczovL2lkLmV4YW1wbGUub3JnIiwiYXVkIjoiYW5vdGhlci1jbGllbnQiLCJzdWIiOiJhZGEiLCJyb2xlcyI6WyJzdXBwb3J0Il0sImlhdCI6MTc5MDgxMjgwMCwiZXhwIjoxODkzNDU2MDAwfQ.H3UTgI1bKSw3E9vCidq7PKVYcFsSA9pEr872lEg9Ua_0SwlXujI8cUefcWO4blKN4xSjEmPaMjBpwf8YKz8nRXWRKDUQlnm5RM2yJWPKOiCQhOcZ_mORFGp9u9ikNmhMAYj9OYDOX9I_ya-kf9GbPn0z3ds1zUF1FG04JpgulciVjWdpmz03wEfUZjpAj37ySzZEbEmzVcegXPZ4Hzu5DAN4RB2kvljCpkC95vE3dpx-3E7494XByIgqNAKLPIsDpPKMMYSAlv1XUkvAaeePpjrhxBSXk2YevemKE01Mi3RfmfKeeIfkbKCIBqPd7gFEeENBVw8ZgUfOu1fulm47qA",
    expired: "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6InNhbXBsZS0xIn0.eyJpc3MiOiJodHRwczovL2lkLmV4YW1wbGUub3JnIiwiYXVkIjoicmVzZXJ2YXRpb25zIiwic3ViIjoiYWRhIiwicm9sZXMiOlsic3VwcG9ydCJdLCJpYXQiOjE3OTA4MTI4MDAsImV4cCI6MTc2NzIyNTYwMH0.aRzcou8fT-Hx-4TWgTELiFxGKWoHc7tNj_6iiGlZIZk8lFfgVoz1M-UhBILwePA0gL_gumQtoADM-Y5eTzNVDpTnP99eCv8Wp5tEn7fRND7bbiXaaxxfvlINxMlvHTd0Pj_vQLpHm6H4-nDR0J4jwAB-0MWsBRl_4W_97P4SoYZl_OPOStCFum4oQISqk8bl_cq0hw_LuFVgo317oAYU1LanLm7oP1BCXDvE9DaVLWTESY3rOeZDnpb2sF3sZiHJP2ASvHMI_SI7CubTvNOak1IyU-VIKVUAHztdECs4twGzldpJlGAqg7xHlXO56ENefAW5C0JwoOM3jPch9OgKVQ",
    forged: "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6InNhbXBsZS0xIn0.eyJpc3MiOiJodHRwczovL2lkLmV4YW1wbGUub3JnIiwiYXVkIjoicmVzZXJ2YXRpb25zIiwic3ViIjoiYWRhIiwicm9sZXMiOlsic3VwcG9ydCJdLCJpYXQiOjE3OTA4MTI4MDAsImV4cCI6MTg5MzQ1NjAwMH0.Z9YH6Zt6klh5Yx1djpO5LdBiKSm0-_asMEPINwc1U_GjgQMvQWvYRFbVsY_RXpSOVzZ9dd9unU4zCgDGeh5bdFqF3Dzzi3D1xpjM1zJW3FjFpG7ucEOTUXwC-l4aovA89Ml72fEYprdYS9RnLBAiPK1rzFvCl9S_6ZXk25Ta6s6vAG2UmOKPiCPEUZNshPS_eLv4SBlxk1K6GnWyUURAW5Jhell_9e43EKmzvzdfflRUIoBFgORVGXr82k6L5atzbU64IUdlabm23mJeblgVHpK01jwtFPsBLFQT1WylncL97KUL4l3ImzYzENPx8_TuY5mMv4SN0jOxMn6evNAAAA",
    person: "ada", role: "support",
  },
})

/**
 * The provider of the scenarios
 * Trusted as the sample says.
 */
export const ScenarioProvider = fn({
  owner: "trame", implements: [ProviderSettings], serves: [CallersKnown],
  deps: { sample: ProviderSample },
  body: ({ sample }) => sample.provider,
})

/**
 * The provider's keys, in memory
 * The sample's public key, fetched again the same.
 */
export const KeysInMemory = fn({
  owner: "trame", implements: [ProviderKeys], serves: [CallersKnown],
  deps: { sample: ProviderSample },
  body: ({ sample }) => ({ keys: async () => sample.jwks, again: async () => sample.jwks }),
})

/**
 * A provider in memory
 * Its keys and settings the sample's; the clock stopped, the caller kept in memory, the admission a product's.
 */
export const ProviderInMemory = binding({
  owner: "trame",
  chooses: [KeysInMemory, ScenarioProvider, ClockStopped, CallerInMemory, AdmittedByRoles],
  environments: [ProviderTest],
  follows: [Strategy],
  serves: [CallersKnown],
  context: "A provider's tokens are checked as a product checks them: only its keys are given.",
})

/**
 * Signatures checked for real
 * A provider's tokens checked by Node.js's verification of signatures, where its sample is played.
 */
export const SignaturesForReal = binding({
  owner: "trame",
  chooses: [ByProvider],
  environments: [ProviderTest],
  follows: [Adapter],
  serves: [CallersKnown],
  context: "A double of the verification would agree with the scenarios whatever Node.js does: the signatures are checked for real.",
})

/**
 * The scenarios' settings
 * Where the scenarios run, the accounts' settings are theirs.
 */
export const ScenarioSettings = binding({
  owner: "trame", chooses: [ScenarioSessions], environments: [Test], follows: [Strategy], serves: [CallersKnown],
  context: "A command of the library reads its settings through its ports: a scenario answers them with its own.",
})

/**
 * What the library's scenarios check
 */
export const AccessChecks = catalog({
  owner: "trame",
  language: WordsLanguage,
  messages: () => ({
    accountMade: () => "An account is made once: a second one for the same person is refused",
    wrongPasswordRefused: () => "A wrong password opens no session",
    unidentifiedRefused: () => "A request that carries no session's token is refused before the body (401)",
    callerAdmitted: () => "A request that carries a session's token runs the body for its person and their roles, within their scope",
    roleRefused: () => "A role the caller does not hold, or no longer, is refused before the body (403)",
    sessionClosed: () => "A session closed identifies nobody any more",
    providerAdmits: () => "A token the provider signed, for the product, not ended, runs the body for its person and the roles its claim gives",
    providerRefuses: () => "A token for another client, ended, or whose signature was changed, identifies nobody (401)",
  }),
})

/** A body that says whom it ran for, and in which scope. */
interface Witness {
  readonly handler: (request: Request) => Promise<Response>
  readonly ran: () => readonly { caller?: Caller; scoped?: string }[]
}

/**
 * Accounts identify their people
 * An account made, a session opened by its password (none by a wrong one), a role granted: the admission refuses a
 * request without a token (401), runs the body for the person and their roles within their scope, refuses a role they do
 * not hold, or no longer (403); a session closed identifies nobody.
 */
export const AccountsIdentifyTheirPeople = scenario({
  owner: "trame",
  verifies: [AccountsAsRecords, BySession, BearerToken, ScryptPasswords, RandomTokens, AdmittedByRoles, ScenarioSessions],
  env: Test,
  deps: { accounts: Accounts, admission: CallerAdmission, scope: TheCaller, data: AccessData, http: Http, checks: AccessChecks },
  body: ({ accounts, admission, scope, data, http, checks }) => async (check) => {
    const { person, password, wrong, role, other } = data
    const witness = (): Witness => {
      const ran: { caller?: Caller; scoped?: string }[] = []
      return {
        handler: async (request) => (ran.push({ caller: request.caller, scoped: scope.current()?.caller.person }), { status: http.ok, body: request.caller?.person }),
        ran: () => ran,
      }
    }
    const asked = (admits: readonly string[]): Admitted => ({ carries: [Identity.person], admits, everyOwner: false })
    const bearing = (token: string): Request => ({ params: {}, headers: { [http.authorization]: http.bearer + token } })
    check(checks.accountMade(), (await accounts.create(person, password)) && !(await accounts.create(person, wrong)))
    check(checks.wrongPasswordRefused(), (await accounts.open(person, wrong)) === undefined)
    const opened = await accounts.open(person, password)
    if (!opened) return
    await accounts.grant(person, role)
    const nobody = witness()
    const refused = await admission.admit({ params: {} }, asked([]), nobody.handler)
    check(checks.unidentifiedRefused(), refused.status === http.unauthorized && !nobody.ran().length)
    const someone = witness()
    const answered = await admission.admit(bearing(opened.token), asked([role]), someone.handler)
    const [ran] = someone.ran()
    check(checks.callerAdmitted(), answered.status === http.ok && ran?.caller?.person === person && !!ran.caller.roles.includes(role) && ran.scoped === person &&
      scope.current() === undefined)
    const lacking = await admission.admit(bearing(opened.token), asked([other]), witness().handler)
    await accounts.revoke(person, role)
    const revoked = await admission.admit(bearing(opened.token), asked([role]), witness().handler)
    check(checks.roleRefused(), lacking.status === http.forbidden && revoked.status === http.forbidden)
    await accounts.close(opened.token)
    const closed = await admission.admit(bearing(opened.token), asked([]), witness().handler)
    check(checks.sessionClosed(), closed.status === http.unauthorized)
  },
})

/**
 * A provider identifies its people
 * A token the provider signed for the product, not ended, runs the body for its person and the roles its claim gives;
 * one for another client, one ended, one whose signature was changed, and none at all, are refused (401).
 */
export const ProviderIdentifiesItsPeople = scenario({
  owner: "trame",
  verifies: [ByProvider, BearerToken, KeysInMemory, ScenarioProvider, AdmittedByRoles],
  env: ProviderTest,
  deps: { admission: CallerAdmission, sample: ProviderSample, http: Http, checks: AccessChecks },
  body: ({ admission, sample, http, checks }) => async (check) => {
    const asked: Admitted = { carries: [Identity.person], admits: [sample.role], everyOwner: false }
    let caller: Caller | undefined
    const handler = async (request: Request): Promise<Response> => ((caller = request.caller), { status: http.ok, body: request.caller?.person })
    const bearing = (token: string): Request => ({ params: {}, headers: { [http.authorization]: http.bearer + token } })
    const valid = await admission.admit(bearing(sample.valid), asked, handler)
    check(checks.providerAdmits(), valid.status === http.ok && caller?.person === sample.person && !!caller.roles.includes(sample.role))
    const refused = await Promise.all([sample.otherAudience, sample.expired, sample.forged].map((t) => admission.admit(bearing(t), asked, handler)))
    const none = await admission.admit({ params: {} }, asked, handler)
    check(checks.providerRefuses(), [...refused, none].every((r) => r.status === http.unauthorized))
  },
})

/**
 * Played on what a product runs
 * The library's scenarios play the accounts and the provider on Node.js's hashing, tokens and signatures: only the
 * database, the clock, the caller and the provider's keys are in memory.
 */
export const PlayedAsAProductRuns = adr({
  owner: "trame",
  context: "What identifies a caller fails quietly: a hash compared badly, a signature not checked, a session that never ends. A double of it would prove nothing.",
  consequences: "The scenarios run the real hashing, tokens and signatures; a provider's tokens are a sample it signed once, the scenarios sign nothing.",
  rejected: { "Doubles of the hashing and the signatures": "they would agree with the scenarios, whatever Node.js does" },
  serves: [CallersKnown],
  appliedBy: [AccountsInMemory, HashedForReal, ProviderInMemory, SignaturesForReal, ScenarioSettings, LanguageJudgment],
})
