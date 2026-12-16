/** Access · Scenarios */

import type { JsonWebKey } from "node:crypto"
import { Identity, GuardEffect, type Admitted, type Caller, type CallerAttributes, type Quantity } from "#trame/kernel"
import type { Request, Response } from "#trame/kinds/entry-point"
import { environment } from "#trame/kinds/environment"
import { binding } from "#trame/kinds/binding"
import { decision } from "#trame/kinds/decision"
import { catalog } from "#trame/kinds/catalog"
import { scenario, decides } from "#trame/kinds/scenario"
import { fn } from "#trame/kinds/function"
import { adr } from "#trame/kinds/adr"
import { RecordsInSql, SqliteTables, StartEmpty, SqliteInMemory } from "#data/records"
import { ClockStopped } from "#std/running"
import { CallerInMemory, TheCaller } from "#std/access"
import { Http } from "#std/web"
import { Time, h } from "#std/measures"
import { Strategy, Adapter, Plugin } from "#std/patterns"
import { AsTheLanguageSays } from "#judgment/hardening"
import { Accounts, AccountsAsRecords, BySession, ScryptPasswords, RandomTokens, SessionSettings } from "./accounts"
import { RootSettings, RootAccount, RootStates, SecretsKept, SecretsInMemory } from "./accounts"
import { SubjectAttributes } from "./attributes"
import { ByProvider, ProviderKeys, ProviderSettings, type ProviderWay } from "./provider"
import { CallerAdmission, AdmittedByRoles } from "./admission"
import { Combining, Xacml, DenyOverrides, PermitOverrides, FirstApplicable, DenyUnlessPermit, PermitUnlessDeny } from "./combining"
import { Relations, RelationsHere, RelationsModel, type AuthorizationModel } from "./relations"
import { Passwords, ScryptCost } from "./accounts"
import { Counts } from "#std/algebra"
import { BearerToken } from "./identification"
import { WordsLanguage, AccessWords } from "./words"
import { CallersKnown } from "./product"

// What the library offers is played here: the accounts a product keeps, on a database in memory, with the real
// password hashing and tokens; a provider's tokens checked against its keys, with tokens it signed once (a sample: the
// scenarios sign nothing); the admission refusing and running a body, within the caller's scope; the rules that guard a
// call combined as XACML 3.0 says, each algorithm where it is chosen; relations checked as the model makes them.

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
 * A provider trusted for its people alone
 * Where a provider's tokens are played without the claims of roles and attributes.
 */
export const ProviderUnroled = environment({ owner: "trame" })

/**
 * A model read from its JSON
 * Where the relations follow a model a product read from its JSON, parts of which are missing.
 */
export const ModelFromJson = environment({ owner: "trame" })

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
  chooses: [RecordsInSql, SqliteTables, StartEmpty, ClockStopped, CallerInMemory, AccountsAsRecords, BySession, AdmittedByRoles, DenyOverrides, RelationsHere],
  environments: [Test, ModelFromJson],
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
  environments: [Test, ModelFromJson],
  follows: [Adapter],
  serves: [CallersKnown],
  context: "A double of the hashing would agree with the scenarios whatever Node.js does: the passwords are hashed and the tokens drawn for real.",
})

/**
 * What the scenarios give
 * A person, their password and a wrong one, the role granted and another; how long a session lasts in the scenarios.
 */
export const AccessData = decision<{
  person: string; password: string; wrong: string; role: string; other: string; lasts: Quantity<typeof Time>; attributes: CallerAttributes
  root: { person: string; role: string; secret: string; password: string; next: string }
  stranger: string; foreign: string; corrupted: string; unknownToken: string
}>({
  owner: "trame",
  value: {
    person: "ada", password: "correct horse battery staple", wrong: "correct horse", role: "support", other: "operator", lasts: h(8),
    attributes: { limit: 25 },
    root: { person: "root", role: "admin", secret: "ACCESS_ROOT_PASSWORD", password: "a first password, given once", next: "the root's own password" },
    stranger: "grace", foreign: "bcrypt$12$x$y", corrupted: "scrypt$3$8$1$00$00", unknownToken: "a token nobody drew",
  },
})

/**
 * What the scenarios keep of their people
 * An add-on of the attributes of who calls: the attributes the scenarios give their person, none to anyone else.
 */
export const ScenarioAttributes = fn({
  owner: "trame", implements: [SubjectAttributes], serves: [CallersKnown],
  deps: { data: AccessData },
  body: ({ data }) => ({ of: async (caller: Caller): Promise<CallerAttributes> => (caller.person === data.person ? data.attributes : {}) }),
})

/**
 * The scenarios' first administrator
 * The root account the scenarios decide: its person, its role, the name of the secret its first password is in.
 */
export const ScenarioRoot = fn({
  owner: "trame", implements: [RootSettings], serves: [CallersKnown],
  deps: { data: AccessData },
  body: ({ data }) => ({ person: data.root.person, role: data.root.role, secret: data.root.secret }),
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
 * The provider the scenarios trust (its issuer, the product's client, the claim of roles, the claims carried as
 * attributes), its public key, and tokens it signed once (again for access 0.3.0, with a department and a level): one
 * valid until 2030, one for another client, one ended in January 2026, one whose signature was changed. With a key of
 * its own (sample-2, access 0.4.0): one for several clients whose roles are no list and whose department is no text,
 * one not valid before 2029, one for nobody, one for no client; and tokens nobody signed: one of no algorithm, one whose
 * claims are no JSON, one whose header is no object. The same provider, trusted without roles nor attributes.
 */
export const ProviderSample = decision<{
  provider: ProviderWay; jwks: JsonWebKey[]; valid: string; otherAudience: string; expired: string; forged: string; person: string; role: string
  attributes: CallerAttributes
  audiences: string; notYet: string; nobody: string; forNobody: string; unsigned: string; unread: string; notAnObject: string
  bare: ProviderWay
}>({
  owner: "trame",
  value: {
    provider: { issuer: "https://id.example.org", audience: "reservations", roles: "roles", attributes: ["department", "level", "groups"] },
    jwks: [{"kty": "RSA", "n": "xQvyVn_8CFVKKJRK4glAffFxC4IAZkgt5SZ6daJcWPY6LYGH7--PQaIbRu32tvri-1Ik_WP4nflzPgSJ97s_vFcd0a_099nXpxqFiXLeL5WwDBRw6ZmxrxPsLjAkUwBfcZlrbDVoCyK46UXDAMi4IEgtxudQVnD5xDvBqk109VU6KBKIZxdAozyK-QYYr6yVI9j1Qo-4-SuWCe6uvqaqa5nGvi5g7NB7aj1sk1VZpSYizGGsNCFQpAzhRTtU0kKIyiwcplyvCD5odozpcgSjhtfnEiK2H3xfJ6t7AgDwO_WB6j0AmvlbWpyNux19HJdvOQvkBsnEkRCNjGPkvE5HyQ", "e": "AQAB", "kid": "sample-1", "use": "sig", "alg": "RS256"}, {"kty": "RSA", "n": "o-e_0T79Z9iYYgmL5XJzYnOKkbUfiax2azdcs72YQEJZ0VEfb_F5zwg7IRE5o3L0TCADksHU1K66Xq85zSO6qgTtgmCoGohKvhlYhITiSqx-69x9Fz0NYmgzCQLZPjflljhHQS1tjCueXT6i-QQnnvSwvOjkkAyT12430Jt1IrnPAo90FiqRxjVdTVjZeKBwQ0oiGgTbX7peaIq-WuyK39soeqVHV2-7MeWsQfrMl1TkwVtAkf2y0N_naG8As1Toos0Gp4bHnN7XomUOxhuIbhfRouh0r-dffGw9xl93WutRb5s6PcEy79uES2YmJas0DXoRWzzSMKr4YfjfnDysJw", "e": "AQAB", "kid": "sample-2", "use": "sig", "alg": "RS256"}],
    valid: "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6InNhbXBsZS0xIn0.eyJpc3MiOiJodHRwczovL2lkLmV4YW1wbGUub3JnIiwiYXVkIjoicmVzZXJ2YXRpb25zIiwic3ViIjoiYWRhIiwicm9sZXMiOlsic3VwcG9ydCJdLCJkZXBhcnRtZW50IjoiZ2VuZXZhIiwibGV2ZWwiOjIsImlhdCI6MTc5MDgxMjgwMCwiZXhwIjoxODkzNDU2MDAwfQ.KKkWQE0nHDqbBi5FGtaROB1KMy1zMjh2rD1xGhdkW6ub_iZn9kzZ5dep3Vwd-8z1gNbyV_0NFDeW4shZJn7lDJUN4c90QrC-5kK-rekQ78Ye7iqmvwenf_Ly-7-vwptpfe_Kg55ocjlrhqeC-p7TwwlDKYma-ngd23OPK4rON_SeMdiz2KIDllfnmAO1m1fUFEFX7SsFNLD0N9q74bpUBl4ZW8dsHOgXsjC2jiGPPByUHbri1SUbBJ8krxTyKhKHQ5MLRoCSwZuxKB1xu_qx4_JppcACAMtiW82HfDkxdmtjmNAZSwBtrV3bEL9sChNvZtyjgwLkCjr4LGTGcuNXUQ",
    otherAudience: "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6InNhbXBsZS0xIn0.eyJpc3MiOiJodHRwczovL2lkLmV4YW1wbGUub3JnIiwiYXVkIjoiYW5vdGhlci1jbGllbnQiLCJzdWIiOiJhZGEiLCJyb2xlcyI6WyJzdXBwb3J0Il0sImRlcGFydG1lbnQiOiJnZW5ldmEiLCJsZXZlbCI6MiwiaWF0IjoxNzkwODEyODAwLCJleHAiOjE4OTM0NTYwMDB9.bRTkT-s06Q6wwMx1yftAK175Homlrd63EJu1szXuaOiShojgTT8jLhaDtPwA0MpgVb1ZbDCxcU-xP-Lf5AWPqUBaGuYkgXJwVEM693bi_MeXBpiKnlf1v2nBBC8y7ai5trdajLzd16oXLxBgdH81kzEGk53PFPQcoWN0jXxj-hI2444o3cYCF1D_XQNgTmB5GXnDJEWgDV3vbwsYyOwSykLIemTFFDkbZ-1QlYlWQzIxcg5gmHdGSRCnDz2hScMmsVonGVeOvxttR1o4cYQ0bBJtkXsRp8AgoYNEE57_coyiWgajNvuvPufqDgNtQCP5mK0Szu_N8y9p-Uwv4Ly3YQ",
    expired: "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6InNhbXBsZS0xIn0.eyJpc3MiOiJodHRwczovL2lkLmV4YW1wbGUub3JnIiwiYXVkIjoicmVzZXJ2YXRpb25zIiwic3ViIjoiYWRhIiwicm9sZXMiOlsic3VwcG9ydCJdLCJkZXBhcnRtZW50IjoiZ2VuZXZhIiwibGV2ZWwiOjIsImlhdCI6MTc5MDgxMjgwMCwiZXhwIjoxNzY3MjI1NjAwfQ.reFJ9JmrgyLhqwI1oV8-SASp40OPmuutk-a_YNAUAne2T6AbSTcBwMs-6nHhDyIjVtc6y7qzMbiLfiL1rQbS_i_u510gHGKLxU1gV-_7eyoC04vlMmJnT335jbM5x_NNDOAxRHcluE8IY4NV8zLjwxaXkWf63Zc8v9u8uYOV2bvwyLgohyVbAKkIE6Cps2n3CDnkClfkDoLh0-agPIoJtExOcb1ww4AH6_l5DvMHxJkLdDyUGDlsLv-Ek9YvtEn2mKweDrRVMam8vn5eYlxi5poi4vA8gpdCCL8JjoqtKBZOwYD2qGYJoLEMeeERp-Q2PViqswnNKZjBo60orhD2cw",
    forged: "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6InNhbXBsZS0xIn0.eyJpc3MiOiJodHRwczovL2lkLmV4YW1wbGUub3JnIiwiYXVkIjoicmVzZXJ2YXRpb25zIiwic3ViIjoiYWRhIiwicm9sZXMiOlsic3VwcG9ydCJdLCJkZXBhcnRtZW50IjoiZ2VuZXZhIiwibGV2ZWwiOjIsImlhdCI6MTc5MDgxMjgwMCwiZXhwIjoxODkzNDU2MDAwfQ.AKkWQE0nHDqbBi5FGtaROB1KMy1zMjh2rD1xGhdkW6ub_iZn9kzZ5dep3Vwd-8z1gNbyV_0NFDeW4shZJn7lDJUN4c90QrC-5kK-rekQ78Ye7iqmvwenf_Ly-7-vwptpfe_Kg55ocjlrhqeC-p7TwwlDKYma-ngd23OPK4rON_SeMdiz2KIDllfnmAO1m1fUFEFX7SsFNLD0N9q74bpUBl4ZW8dsHOgXsjC2jiGPPByUHbri1SUbBJ8krxTyKhKHQ5MLRoCSwZuxKB1xu_qx4_JppcACAMtiW82HfDkxdmtjmNAZSwBtrV3bEL9sChNvZtyjgwLkCjr4LGTGcuNXUQ",
    person: "ada", role: "support", attributes: { department: "geneva", level: 2 },
    audiences: "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6InNhbXBsZS0yIn0.eyJpc3MiOiJodHRwczovL2lkLmV4YW1wbGUub3JnIiwic3ViIjoiYWRhIiwiaWF0IjoxNzkwODEyODAwLCJleHAiOjE4OTM0NTYwMDAsImF1ZCI6WyJhbm90aGVyLWNsaWVudCIsInJlc2VydmF0aW9ucyJdLCJyb2xlcyI6InN1cHBvcnQiLCJkZXBhcnRtZW50Ijp7ImNpdHkiOiJnZW5ldmEifX0.m84ypGtzsCa_92KquDucoTZNkWESayiwtV3Ay9kYHtrUwzfhdF2j7MSRNsVJXb3vvQ1js26SvpeP1tGgslFfpz5I9hbW8DOQ011NlBMFDzci5No_iFQZqQY0zJBsta87kQ2MiTrA_0VvedUUJqYLgjVgD3HccGptkA_3SXJ-G6HzlgGPh07kBttJVW6mkY-YKrmkxpn7hUMgo5V9pL8js0CeC6UG1WNQ-1h8ndxJ5ToH2Zz8DLuD9riQZfBSocf8jmHGZIjx070OcvGNWMJNIfkl0H7ua2yPBd5YOfoFVpZWAhoUj5XtWetvd4RiIYbyGcKObIN1avt46jckadbytA",
    notYet: "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6InNhbXBsZS0yIn0.eyJpc3MiOiJodHRwczovL2lkLmV4YW1wbGUub3JnIiwic3ViIjoiYWRhIiwiaWF0IjoxNzkwODEyODAwLCJleHAiOjE4OTM0NTYwMDAsImF1ZCI6InJlc2VydmF0aW9ucyIsIm5iZiI6MTg5MzAwMDAwMH0.E_VEkviqDuMzVBtxQZzg9oA7g-zVRwCB3aTmEZxpIYEOuHmGjbIeSiTFG--da3CcWNanl6hkWU5A5j0cgfFE-RD-8KAy8IeesP9JjYbPQaXtz2U-iKKx2lAJjpatopA7_pppUow0tq048rDxb9SAJnovLgorCUAwc3Xld7eZ2CZPrV_R051_48_d0mGrcvQuDSsahLbxQCPndqm-FQJCRc0YwKgPStvftxRv925JFkZIzVRuzz2xM3iNo2OzZR5PsAMRXapa4QS6-nNHv0kos3Z6nECZIAu0At9nZNu6caR0ZqdW8iDYXkVO7TP50CaLPH04-2M8uexvvvJO3lU4Aw",
    nobody: "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6InNhbXBsZS0yIn0.eyJpc3MiOiJodHRwczovL2lkLmV4YW1wbGUub3JnIiwiYXVkIjoicmVzZXJ2YXRpb25zIiwiaWF0IjoxNzkwODEyODAwLCJleHAiOjE4OTM0NTYwMDB9.TIEdUch8SenEexUqN5AJDoBb8cp_0X3IybXK-EFzG7kD_XU4_EKqAbfR3yh-MbpMJQi36xn0DH9Sn-e0IlAQXV-zh5Bqqq0vVqj-464Oxdb1AC_eu0U-BznfIovdlaOBIz0xTXb0fUgoDGWz8vuxqHZa-xhJ08aXgdKh3-i2PLCiEygBBXfRHUz6c9Pd7rFCZtlCU5FUBG2yZ0CiOrMTDiM8lf7qgaL-yWRjj2Mhm3m4LwhwXpEnNgT-6v3l3i9uq2QcLgivjdqSn4-fxjKGVgmKAvVcDSF7fxOOjh9BYuu-em7U5GMj1qR1vPZFtiqLJSN3PEX2erTmHguaRrJHlw",
    forNobody: "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6InNhbXBsZS0yIn0.eyJpc3MiOiJodHRwczovL2lkLmV4YW1wbGUub3JnIiwic3ViIjoiYWRhIiwiaWF0IjoxNzkwODEyODAwLCJleHAiOjE4OTM0NTYwMDB9.MCmlUj-j9YZDuia9GSahSY4iF96WKhCibZ2QVD0PuGzcNyxhToykRZFzYzrfZVVXfH3yRJQlH9KHNf0MQAzjpf-1oFu-m9dBWI0CELkKSr2MUYY3pVyI1Zk-P4zg9OyO87YaMxcyawGiGQnwJy0vplKHF-6-g-bBJRIX59I8KNytXOqpFdenpGKybloKVL5bL3AR_mN1RVPh32FwieFsjmZWIQHYDtDe-4t6Fln-AjxGdpSdQyzLVmdTn6FGrL3fxB-OJYNiFas2QdN6qcNfPYZeF1FUE9BaZChhFABPFDQoLiJ4Zyvx85DAkUZJOnRDLr-BovHbtL_gQmQ29pfByw",
    unsigned: "eyJhbGciOiJub25lIiwidHlwIjoiSldUIn0.eyJpc3MiOiJodHRwczovL2lkLmV4YW1wbGUub3JnIiwic3ViIjoiYWRhIiwiaWF0IjoxNzkwODEyODAwLCJleHAiOjE4OTM0NTYwMDAsImF1ZCI6InJlc2VydmF0aW9ucyJ9.x",
    unread: "e30.bm90IGpzb24.x",
    notAnObject: "MQ.eyJpc3MiOiJodHRwczovL2lkLmV4YW1wbGUub3JnIiwic3ViIjoiYWRhIiwiaWF0IjoxNzkwODEyODAwLCJleHAiOjE4OTM0NTYwMDAsImF1ZCI6InJlc2VydmF0aW9ucyJ9.x",
    bare: { issuer: "https://id.example.org", audience: "reservations" },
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
 * The provider of the scenarios, for its people alone
 * Trusted without the claims of roles and attributes.
 */
export const BareProvider = fn({
  owner: "trame", implements: [ProviderSettings], serves: [CallersKnown],
  deps: { sample: ProviderSample },
  body: ({ sample }) => sample.bare,
})

/**
 * Each way of trusting the provider where it is played
 * The sample's settings where its tokens are played; the same provider without roles nor attributes, apart.
 */
export const ProviderAsSampled = binding({ owner: "trame", chooses: [ScenarioProvider], environments: [ProviderTest], follows: [Strategy], serves: [CallersKnown] })
/** The provider for its people alone, where it is played */
export const ProviderForItsPeople = binding({ owner: "trame", chooses: [BareProvider], environments: [ProviderUnroled], follows: [Strategy], serves: [CallersKnown] })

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
  chooses: [KeysInMemory, ClockStopped, CallerInMemory, AdmittedByRoles, DenyOverrides],
  environments: [ProviderTest, ProviderUnroled],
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
  environments: [ProviderTest, ProviderUnroled],
  follows: [Adapter],
  serves: [CallersKnown],
  context: "A double of the verification would agree with the scenarios whatever Node.js does: the signatures are checked for real.",
})

/**
 * The model of the scenarios
 * People, teams of them, stations managed by people or by a team's members, reservations at a station: their managers
 * are the station's; their viewers are their managers, or whoever a reservation names; their readers, the viewers it
 * does not block; those who may change one, both a manager and a viewer. A probe whose relation follows itself.
 */
export const SampleModel = decision<AuthorizationModel>({
  owner: "trame",
  value: {
    schema_version: "1.1",
    type_definitions: [
      { type: "person" },
      { type: "probe", relations: { loop: { computedUserset: { relation: "loop" } } } },
      { type: "team", relations: { member: { this: {} } } },
      { type: "station", relations: { manager: { this: {} } } },
      {
        type: "reservation",
        relations: {
          station: { this: {} },
          manager: { tupleToUserset: { tupleset: { relation: "station" }, computedUserset: { relation: "manager" } } },
          viewer: { union: { child: [{ this: {} }, { computedUserset: { relation: "manager" } }] } },
          blocked: { this: {} },
          reader: { difference: { base: { computedUserset: { relation: "viewer" } }, subtract: { computedUserset: { relation: "blocked" } } } },
          editor: { intersection: { child: [{ computedUserset: { relation: "manager" } }, { computedUserset: { relation: "viewer" } }] } },
        },
      },
    ],
  },
})

/**
 * The model the scenarios follow
 */
export const ScenarioModel = fn({
  owner: "trame", implements: [RelationsModel], serves: [CallersKnown],
  deps: { model: SampleModel },
  body: ({ model }) => ({ model }),
})

/**
 * A model as a product might read it
 * The JSON of a model whose relations lack their parts: one made of nothing, a union without children, a relation
 * through a related object without the relation that names them, a difference without its base.
 */
export const BrokenModel = decision<{ json: string; user: string; object: string; relations: string[] }>({
  owner: "trame",
  value: {
    json: "{\"schema_version\":\"1.1\",\"type_definitions\":[{\"type\":\"probe\",\"relations\":{\"nothing\":{},\"childless\":{\"union\":{}},\"tupleless\":{\"tupleToUserset\":{\"computedUserset\":{\"relation\":\"nothing\"}}},\"baseless\":{\"difference\":{\"subtract\":{\"this\":{}}}}}}]}",
    user: "person:ada", object: "probe:one", relations: ["nothing", "childless", "tupleless", "baseless"],
  },
})

/**
 * The model read from its JSON
 * A model a product read from its JSON, as the scenarios give it.
 */
export const ModelOfItsJson = fn({
  owner: "trame", implements: [RelationsModel], serves: [CallersKnown],
  deps: { broken: BrokenModel },
  body: ({ broken }) => ({ model: JSON.parse(broken.json) }),
})

/** The model read from its JSON, where it is played */
export const ModelReadFromJson = binding({ owner: "trame", chooses: [ModelOfItsJson], environments: [ModelFromJson], follows: [Strategy], serves: [CallersKnown] })

/**
 * The scenarios' settings
 * Where the scenarios run, the accounts' settings and the model of the relations are theirs.
 */
export const ScenarioSettings = binding({
  owner: "trame", chooses: [ScenarioSessions, ScenarioModel, ScenarioRoot, SecretsInMemory], environments: [Test], follows: [Strategy], serves: [CallersKnown],
  context: "A command of the library reads its settings through its ports: a scenario answers them with its own.",
})

/**
 * The attributes the scenarios keep
 * Where the library's scenarios run, who calls carries the attributes the scenarios give their person.
 */
export const AttributesOfTheScenarios = binding({
  owner: "trame", chooses: [ScenarioAttributes], environments: [Test], follows: [Plugin], serves: [CallersKnown],
  context: "An add-on of the attributes of who calls is a product's: the scenarios play one on the person they sign in.",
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
    attributesGiven: () => "Who calls carries the attributes each add-on gives of them, before the body",
    rootMissing: () => "Without its secret, a deployment makes no root account",
    rootMade: () => "With its secret, a deployment makes the root account, its person holding the role, signed in by that password",
    rootReady: () => "Once made, a deployment finds the root account ready",
    passwordChanged: () => "A password changed by whoever gives the one it replaces opens a session; the old one no longer does, and a wrong one changes nothing",
    rootLeft: () => "An account of the root's name that holds no such role is left as it is: the role is not granted again",
    roleRefused: () => "A role the caller does not hold, or no longer, is refused before the body (403)",
    sessionClosed: () => "A session closed identifies nobody any more",
    providerAdmits: () => "A token the provider signed, for the product, not ended, runs the body for its person, the roles its claim gives and the claims its settings carry as attributes",
    providerRefuses: () => "A token for another client, ended, or whose signature was changed, identifies nobody (401)",
    permittedRuns: () => "A call a rule permits runs the body; a denying rule that applies, a rule that does not apply or one that fails refuses it (403)",
    combinedDenyOverrides: () => "Decisions combine as XACML 3.0's deny-overrides says: a Deny wins, then an error that could have denied",
    combinedPermitOverrides: () => "Decisions combine as XACML 3.0's permit-overrides says: a Permit wins, then an error that could have permitted",
    combinedFirstApplicable: () => "Decisions combine as XACML 3.0's first-applicable says: the first that applies, in their order",
    combinedDenyUnlessPermit: () => "Decisions combine as XACML 3.0's deny-unless-permit says: Permit when one permits, Deny otherwise",
    combinedPermitUnlessDeny: () => "Decisions combine as XACML 3.0's permit-unless-deny says: Deny when one denies, Permit otherwise",
    relatedDirectly: () => "A user named by a link is related; one a set of users names, through that set",
    relatedThrough: () => "A relation holds through the objects another relation names (a reservation's manager, its station's)",
    madeOfParts: () => "A union holds by one part, an intersection by each, a difference by its base without what it takes away",
    linkRemoved: () => "A link removed relates nobody any more",
    rolesKeptOnce: () => "A role granted again, or taken back from someone who does not hold it, changes nothing",
    unknownSessionClosed: () => "Closing a session nobody opened changes nothing",
    strangerWithoutAttributes: () => "Someone the add-on keeps nothing of carries no attributes",
    foreignHashes: () => "A password kept by another algorithm verifies nothing; one kept with parameters scrypt refuses fails",
    identityMissing: () => "An audience that carries an identity the caller lacks is refused before the body (403)",
    denyFails: () => "A denying rule that fails refuses the call too (403)",
    providerSeveralClients: () => "A token for several clients, the product among them, runs the body: roles that are no list give none, a claim neither a text nor a number is left",
    providerRefusesMore: () => "A token not yet valid, for nobody, for no client, of no algorithm, or that cannot be read, identifies nobody (401)",
    providerBare: () => "A provider trusted without roles nor attributes gives the person alone",
    relationUndefined: () => "A relation no type defines relates nobody; a link written twice is kept once",
    relationTooDeep: () => "A relation that follows itself past the depth allowed fails rather than answer",
    modelWithoutParts: () => "Relations whose parts are missing, read from a model's JSON, relate nobody",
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
  verifies: [AccountsAsRecords, BySession, BearerToken, ScryptPasswords, RandomTokens, AdmittedByRoles, ScenarioSessions, ScenarioAttributes],
  env: Test,
  given: [decides(ScryptCost, 1024)],
  deps: { accounts: Accounts, admission: CallerAdmission, scope: TheCaller, passwords: Passwords, data: AccessData, http: Http, checks: AccessChecks },
  body: ({ accounts, admission, scope, passwords, data, http, checks }) => async (check) => {
    const { person, password, wrong, role, other, stranger } = data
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
    check(checks.attributesGiven(), JSON.stringify(ran?.caller?.attributes) === JSON.stringify(data.attributes))
    const lacking = await admission.admit(bearing(opened.token), asked([other]), witness().handler)
    await accounts.grant(person, role)
    await accounts.grant(person, other)
    await accounts.revoke(person, other)
    await accounts.revoke(person, other)
    check(checks.rolesKeptOnce(), (await accounts.holds(person, role)) && !(await accounts.holds(person, other)))
    await accounts.revoke(person, role)
    const revoked = await admission.admit(bearing(opened.token), asked([role]), witness().handler)
    check(checks.roleRefused(), lacking.status === http.forbidden && revoked.status === http.forbidden)
    await accounts.close(opened.token)
    const closed = await admission.admit(bearing(opened.token), asked([]), witness().handler)
    check(checks.sessionClosed(), closed.status === http.unauthorized)
    await accounts.close(data.unknownToken)
    check(checks.unknownSessionClosed(), (await accounts.open(person, password)) !== undefined)
    await accounts.create(stranger, password)
    const theirs = await accounts.open(stranger, password)
    const seen = witness()
    if (theirs) await admission.admit(bearing(theirs.token), asked([]), seen.handler)
    const [strangerRan] = seen.ran()
    check(checks.strangerWithoutAttributes(), strangerRan?.caller?.person === stranger && JSON.stringify(strangerRan.caller.attributes) === JSON.stringify({}))
    const failed = await passwords.verify(password, data.corrupted).then(() => false, () => true)
    check(checks.foreignHashes(), !(await passwords.verify(password, data.foreign)) && failed)
  },
})

/**
 * A provider identifies its people
 * A token the provider signed for the product, not ended, runs the body for its person and the roles its claim gives;
 * one for another client, one ended, one whose signature was changed, and none at all, are refused (401). One for several
 * clients is admitted, its roles and attributes as far as they can be read; one not yet valid, for nobody, for no
 * client, of no algorithm, or that cannot be read, is refused.
 */
export const ProviderIdentifiesItsPeople = scenario({
  owner: "trame",
  verifies: [ByProvider, BearerToken, KeysInMemory, ScenarioProvider, AdmittedByRoles],
  env: ProviderTest,
  deps: { admission: CallerAdmission, sample: ProviderSample, http: Http, checks: AccessChecks, counts: Counts },
  body: ({ admission, sample, http, checks, counts }) => async (check) => {
    const asked: Admitted = { carries: [Identity.person], admits: [sample.role], everyOwner: false }
    let caller: Caller | undefined
    const handler = async (request: Request): Promise<Response> => ((caller = request.caller), { status: http.ok, body: request.caller?.person })
    const bearing = (token: string): Request => ({ params: {}, headers: { [http.authorization]: http.bearer + token } })
    const valid = await admission.admit(bearing(sample.valid), asked, handler)
    check(checks.providerAdmits(), valid.status === http.ok && caller?.person === sample.person && !!caller.roles.includes(sample.role) &&
      JSON.stringify(caller.attributes) === JSON.stringify(sample.attributes))
    const refused = await Promise.all([sample.otherAudience, sample.expired, sample.forged].map((t) => admission.admit(bearing(t), asked, handler)))
    const none = await admission.admit({ params: {} }, asked, handler)
    check(checks.providerRefuses(), [...refused, none].every((r) => r.status === http.unauthorized))
    const anyRole: Admitted = { ...asked, admits: [] }
    let other: Caller | undefined
    const noting = async (request: Request): Promise<Response> => ((other = request.caller), { status: http.ok, body: request.caller?.person })
    const several = await admission.admit(bearing(sample.audiences), anyRole, noting)
    const seen = (): Caller | undefined => other
    const admitted = seen()
    check(checks.providerSeveralClients(), several.status === http.ok && admitted?.person === sample.person && counts.isEmpty(admitted.roles) &&
      JSON.stringify(admitted.attributes) === JSON.stringify({}))
    const more = [sample.notYet, sample.nobody, sample.forNobody, sample.unsigned, sample.unread, sample.notAnObject]
    const refusedMore = await Promise.all(more.map((t) => admission.admit(bearing(t), anyRole, handler)))
    check(checks.providerRefusesMore(), refusedMore.every((r) => r.status === http.unauthorized))
  },
})

/**
 * A provider identifies its people alone
 * Trusted without the claims of roles and attributes, a token the provider signed gives its person, without roles nor
 * attributes.
 */
export const ProviderGivesThePersonAlone = scenario({
  owner: "trame",
  verifies: [ByProvider, BareProvider, AdmittedByRoles],
  env: ProviderUnroled,
  deps: { admission: CallerAdmission, sample: ProviderSample, http: Http, checks: AccessChecks, counts: Counts },
  body: ({ admission, sample, http, checks, counts }) => async (check) => {
    let caller: Caller | undefined
    const handler = async (request: Request): Promise<Response> => ((caller = request.caller), { status: http.ok, body: request.caller?.person })
    const request: Request = { params: {}, headers: { [http.authorization]: http.bearer + sample.valid } }
    const answered = await admission.admit(request, { carries: [Identity.person], admits: [], everyOwner: false }, handler)
    check(checks.providerBare(), answered.status === http.ok && caller?.person === sample.person && counts.isEmpty(caller.roles) &&
      JSON.stringify(caller.attributes) === JSON.stringify({}))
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
  appliedBy: [
    AccountsInMemory, HashedForReal, ProviderInMemory, SignaturesForReal, ScenarioSettings, LanguageJudgment, AttributesOfTheScenarios, ProviderAsSampled,
    ProviderForItsPeople, ModelReadFromJson,
  ],
})

/**
 * The root account made at a deployment
 * Without its secret, nothing; with it, the account made and the role granted, signed in by that password; again,
 * ready; its password changed by its person; the role taken back, an account of that name is left as it is.
 */
export const RootAccountPrepared = scenario({
  owner: "trame",
  verifies: [RootAccount, ScenarioRoot, SecretsInMemory, AccountsAsRecords],
  env: Test,
  given: [decides(ScryptCost, 1024)],
  deps: { root: RootAccount, accounts: Accounts, secrets: SecretsKept, states: RootStates, data: AccessData, checks: AccessChecks },
  body: ({ root, accounts, secrets, states, data, checks }) => async (check) => {
    const [made, ready, missing, taken] = states
    const { person, role, secret, password, next } = data.root
    const none = await root.prepare()
    check(checks.rootMissing(), none.state === missing && !none.stops && !(await accounts.holds(person, role)))
    secrets.give(secret, password)
    const first = await root.prepare()
    check(checks.rootMade(), first.state === made && !first.stops && (await accounts.holds(person, role)) && (await accounts.open(person, password)) !== undefined)
    check(checks.rootReady(), (await root.prepare()).state === ready)
    const refused = await accounts.change(person, data.wrong, next)
    const changed = await accounts.change(person, password, next)
    check(checks.passwordChanged(), !refused && changed && (await accounts.open(person, next)) !== undefined && (await accounts.open(person, password)) === undefined)
    await accounts.revoke(person, role)
    const left = await root.prepare()
    check(checks.rootLeft(), left.state === taken && left.stops && !(await accounts.holds(person, role)))
  },
})

/**
 * Rules that guard a call
 * A person signed in, then admitted with guards: a rule that applies, one that does not, one that fails, permitting or
 * denying; and admitted for an audience that carries an identity they lack.
 */
export const GuardsDecideTheCall = scenario({
  owner: "trame",
  verifies: [AdmittedByRoles, DenyOverrides],
  env: Test,
  given: [decides(ScryptCost, 1024)],
  deps: { accounts: Accounts, admission: CallerAdmission, data: AccessData, http: Http, checks: AccessChecks },
  body: ({ accounts, admission, data, http, checks }) => async (check) => {
    const { person, password } = data
    await accounts.create(person, password)
    const opened = await accounts.open(person, password)
    if (!opened) return
    const asked: Admitted = { carries: [Identity.person], admits: [], everyOwner: false }
    const request: Request = { params: {}, headers: { [http.authorization]: http.bearer + opened.token } }
    const ran = async () => ({ status: http.ok, body: person })
    const applies = async () => true
    const appliesNot = async () => false
    const fails = async (): Promise<boolean> => {
      throw new RangeError(person)
    }
    const status = async (guards: { effect: GuardEffect; rule: () => Promise<boolean> }[]) => (await admission.admit(request, asked, ran, guards)).status
    const permitted = await status([{ effect: GuardEffect.permit, rule: applies }])
    const refused = await Promise.all([
      status([{ effect: GuardEffect.permit, rule: applies }, { effect: GuardEffect.deny, rule: applies }]),
      status([{ effect: GuardEffect.permit, rule: appliesNot }]),
      status([{ effect: GuardEffect.permit, rule: fails }]),
    ])
    check(checks.permittedRuns(), permitted === http.ok && refused.every((s) => s === http.forbidden))
    check(checks.denyFails(), (await status([{ effect: GuardEffect.deny, rule: fails }])) === http.forbidden)
    const tenant: Admitted = { carries: [Identity.person, Identity.tenant], admits: [], everyOwner: false }
    check(checks.identityMissing(), (await admission.admit(request, tenant, ran)).status === http.forbidden)
  },
})

/**
 * Relations of the scenarios
 * The links written, and what is checked of them: each user, relation and object, and whether it holds.
 */
export const RelationSamples = decision<{
  links: { object: string; relation: string; user: string }[]
  direct: { user: string; relation: string; object: string; holds: boolean }[]
  through: { user: string; relation: string; object: string; holds: boolean }[]
  parts: { user: string; relation: string; object: string; holds: boolean }[]
  removed: { object: string; relation: string; user: string }
  undefinedRelation: string; loop: { user: string; relation: string; object: string }
}>({
  owner: "trame",
  value: {
    links: [
      { object: "station:geneva", relation: "manager", user: "person:carol" },
      { object: "station:geneva", relation: "manager", user: "team:night#member" },
      { object: "team:night", relation: "member", user: "person:dan" },
      { object: "reservation:R1", relation: "station", user: "station:geneva" },
      { object: "reservation:R1", relation: "viewer", user: "person:erin" },
      { object: "reservation:R1", relation: "blocked", user: "person:dan" },
    ],
    direct: [
      { user: "person:carol", relation: "manager", object: "station:geneva", holds: true },
      { user: "person:dan", relation: "manager", object: "station:geneva", holds: true },
      { user: "person:erin", relation: "manager", object: "station:geneva", holds: false },
    ],
    through: [
      { user: "person:carol", relation: "manager", object: "reservation:R1", holds: true },
      { user: "person:dan", relation: "manager", object: "reservation:R1", holds: true },
      { user: "person:erin", relation: "manager", object: "reservation:R1", holds: false },
    ],
    parts: [
      { user: "person:erin", relation: "viewer", object: "reservation:R1", holds: true },
      { user: "person:carol", relation: "reader", object: "reservation:R1", holds: true },
      { user: "person:dan", relation: "reader", object: "reservation:R1", holds: false },
      { user: "person:carol", relation: "editor", object: "reservation:R1", holds: true },
      { user: "person:erin", relation: "editor", object: "reservation:R1", holds: false },
      { user: "person:frank", relation: "reader", object: "reservation:R1", holds: false },
    ],
    removed: { object: "station:geneva", relation: "manager", user: "person:carol" },
    undefinedRelation: "owner", loop: { user: "person:carol", relation: "loop", object: "probe:one" },
  },
})

/**
 * Relations follow the model
 * Links written, then checked: directly and through a set of users, through a related object, by the parts a union, an
 * intersection and a difference are made of; a link removed relates nobody any more, even one written twice; a relation
 * no type defines relates nobody, and one that follows itself fails past the depth allowed.
 */
export const RelationsFollowTheModel = scenario({
  owner: "trame",
  verifies: [RelationsHere, ScenarioModel],
  env: Test,
  deps: { relations: Relations, samples: RelationSamples, checks: AccessChecks },
  body: ({ relations, samples, checks }) => async (check) => {
    for (const l of samples.links) await relations.write(l.object, l.relation, l.user)
    const asExpected = async (cases: { user: string; relation: string; object: string; holds: boolean }[]) => {
      for (const c of cases) if ((await relations.check(c.user, c.relation, c.object)) !== c.holds) return false
      return true
    }
    check(checks.relatedDirectly(), await asExpected(samples.direct))
    check(checks.relatedThrough(), await asExpected(samples.through))
    check(checks.madeOfParts(), await asExpected(samples.parts))
    const { object, relation, user } = samples.removed
    await relations.remove(object, relation, user)
    check(checks.linkRemoved(), !(await relations.check(user, relation, object)))
    const [, team] = samples.links
    const [, throughTeam] = samples.direct
    if (team) {
      await relations.write(team.object, team.relation, team.user)
      await relations.remove(team.object, team.relation, team.user)
    }
    check(checks.relationUndefined(), !(await relations.check(user, samples.undefinedRelation, object)) &&
      throughTeam !== undefined && !(await relations.check(throughTeam.user, throughTeam.relation, throughTeam.object)))
    const { loop } = samples
    const tooDeep = await relations.check(loop.user, loop.relation, loop.object).then(() => false, (e: unknown) => e instanceof RangeError)
    check(checks.relationTooDeep(), tooDeep)
  },
})

/**
 * Relations of a model read from its JSON
 * Where a product read its model from its JSON, relations whose parts are missing relate nobody.
 */
export const ModelWithoutItsParts = scenario({
  owner: "trame",
  verifies: [RelationsHere, ModelOfItsJson],
  env: ModelFromJson,
  deps: { relations: Relations, broken: BrokenModel, checks: AccessChecks },
  body: ({ relations, broken, checks }) => async (check) => {
    const held = await Promise.all(broken.relations.map((r) => relations.check(broken.user, r, broken.object)))
    check(checks.modelWithoutParts(), held.every((h) => !h))
  },
})

/**
 * Decisions to combine
 * Sequences of decisions of XACML 3.0, and what each algorithm makes of each, in the same order.
 */
export const CombiningSamples = decision<{ sequences: string[][]; expected: Record<"denyOverrides" | "permitOverrides" | "firstApplicable" | "denyUnlessPermit" | "permitUnlessDeny", string[]> }>({
  owner: "trame",
  value: {
    sequences: [
      ["Permit", "Deny"], ["NotApplicable", "Permit"], ["Indeterminate{D}", "Permit"], ["Indeterminate{P}", "NotApplicable"], [],
      ["Indeterminate{D}"], ["Deny"], ["Indeterminate{DP}"], ["Indeterminate{P}", "Deny"],
    ],
    expected: {
      denyOverrides: ["Deny", "Permit", "Indeterminate{DP}", "Indeterminate{P}", "NotApplicable", "Indeterminate{D}", "Deny", "Indeterminate{DP}", "Deny"],
      permitOverrides: ["Permit", "Permit", "Permit", "Indeterminate{P}", "NotApplicable", "Indeterminate{D}", "Deny", "Indeterminate{DP}", "Indeterminate{DP}"],
      firstApplicable: ["Permit", "Permit", "Indeterminate{D}", "Indeterminate{P}", "NotApplicable", "Indeterminate{D}", "Deny", "Indeterminate{DP}", "Indeterminate{P}"],
      denyUnlessPermit: ["Permit", "Permit", "Permit", "Deny", "Deny", "Deny", "Deny", "Deny", "Deny"],
      permitUnlessDeny: ["Deny", "Permit", "Permit", "Permit", "Permit", "Permit", "Deny", "Permit", "Deny"],
    },
  },
})

/**
 * Deny overrides, played
 */
export const CombinedDenyOverrides = scenario({
  owner: "trame", verifies: [DenyOverrides], env: Test,
  deps: { combining: Combining, samples: CombiningSamples, checks: AccessChecks },
  body: ({ combining, samples, checks }) => async (check) => {
    const made = samples.sequences.map((s) => combining.combine(s))
    check(checks.combinedDenyOverrides(), JSON.stringify(made) === JSON.stringify(samples.expected.denyOverrides))
  },
})

/**
 * Permit overrides
 * Where the scenarios play permit-overrides.
 */
export const PermitFirst = environment({ owner: "trame" })

/**
 * First applicable
 * Where the scenarios play first-applicable.
 */
export const FirstOne = environment({ owner: "trame" })

/**
 * Deny unless permit
 * Where the scenarios play deny-unless-permit.
 */
export const DeniedUnlessPermitted = environment({ owner: "trame" })

/**
 * Permit unless deny
 * Where the scenarios play permit-unless-deny.
 */
export const PermittedUnlessDenied = environment({ owner: "trame" })

/**
 * Each algorithm where it is played
 * Each rule-combining algorithm of XACML 3.0 chosen in an environment of its own, where its scenario plays it.
 */
export const PermitOverridesPlayed = binding({ owner: "trame", chooses: [PermitOverrides], environments: [PermitFirst], follows: [Strategy], serves: [CallersKnown] })
/** First applicable, where it is played */
export const FirstApplicablePlayed = binding({ owner: "trame", chooses: [FirstApplicable], environments: [FirstOne], follows: [Strategy], serves: [CallersKnown] })
/** Deny unless permit, where it is played */
export const DenyUnlessPermitPlayed = binding({ owner: "trame", chooses: [DenyUnlessPermit], environments: [DeniedUnlessPermitted], follows: [Strategy], serves: [CallersKnown] })
/** Permit unless deny, where it is played */
export const PermitUnlessDenyPlayed = binding({ owner: "trame", chooses: [PermitUnlessDeny], environments: [PermittedUnlessDenied], follows: [Strategy], serves: [CallersKnown] })

/**
 * Permit overrides, played
 */
export const CombinedPermitOverrides = scenario({
  owner: "trame", verifies: [PermitOverrides], env: PermitFirst,
  deps: { combining: Combining, samples: CombiningSamples, checks: AccessChecks },
  body: ({ combining, samples, checks }) => async (check) => {
    const made = samples.sequences.map((s) => combining.combine(s))
    check(checks.combinedPermitOverrides(), JSON.stringify(made) === JSON.stringify(samples.expected.permitOverrides))
  },
})

/**
 * First applicable, played
 */
export const CombinedFirstApplicable = scenario({
  owner: "trame", verifies: [FirstApplicable], env: FirstOne,
  deps: { combining: Combining, samples: CombiningSamples, checks: AccessChecks },
  body: ({ combining, samples, checks }) => async (check) => {
    const made = samples.sequences.map((s) => combining.combine(s))
    check(checks.combinedFirstApplicable(), JSON.stringify(made) === JSON.stringify(samples.expected.firstApplicable))
  },
})

/**
 * Deny unless permit, played
 */
export const CombinedDenyUnlessPermit = scenario({
  owner: "trame", verifies: [DenyUnlessPermit], env: DeniedUnlessPermitted,
  deps: { combining: Combining, samples: CombiningSamples, checks: AccessChecks },
  body: ({ combining, samples, checks }) => async (check) => {
    const made = samples.sequences.map((s) => combining.combine(s))
    check(checks.combinedDenyUnlessPermit(), JSON.stringify(made) === JSON.stringify(samples.expected.denyUnlessPermit))
  },
})

/**
 * Permit unless deny, played
 */
export const CombinedPermitUnlessDeny = scenario({
  owner: "trame", verifies: [PermitUnlessDeny], env: PermittedUnlessDenied,
  deps: { combining: Combining, samples: CombiningSamples, checks: AccessChecks },
  body: ({ combining, samples, checks }) => async (check) => {
    const made = samples.sequences.map((s) => combining.combine(s))
    check(checks.combinedPermitUnlessDeny(), JSON.stringify(made) === JSON.stringify(samples.expected.permitUnlessDeny))
  },
})

/**
 * Every algorithm is played
 * Each strategy of Combining runs where a binding of the library's own chooses it: a product that chooses one reads it
 * through its port, as these scenarios do.
 */
export const EachAlgorithmPlayed = adr({
  owner: "trame",
  context: "One environment chooses one realization of a port: five algorithms cannot all be chosen where the other scenarios run.",
  consequences: "An environment of the library's own for each algorithm but deny-overrides (chosen where the other scenarios run), with the binding that chooses it and the scenario that plays the same samples on it.",
  rejected: { "The algorithms wired directly by the scenarios": "a project that chooses one by a binding would find it reached directly, not through its port" },
  serves: [CallersKnown],
  appliedBy: [PermitOverridesPlayed, FirstApplicablePlayed, DenyUnlessPermitPlayed, PermitUnlessDenyPlayed],
})
