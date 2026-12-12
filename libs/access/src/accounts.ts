/** Access · Accounts */

import { code, type Caller, type Quantity } from "#trame/kernel"
import type { Request } from "#trame/kinds/entry-point"
import { port } from "#trame/kinds/port"
import { fn } from "#trame/kinds/function"
import { implementation } from "#trame/kinds/implementation"
import { standard } from "#trame/kinds/standard"
import { decision } from "#trame/kinds/decision"
import { vocabulary } from "#trame/kinds/vocabulary"
import { adr } from "#trame/kinds/adr"
import { entity, stored } from "#data/kinds/entity"
import { Records } from "#data/records"
import { TheClock } from "#std/running"
import { Time } from "#std/measures"
import { Sha256 } from "#std/algorithms"
import { NodeEncodings } from "#std/system"
import { Identification, BearerToken } from "./identification"
import { CallersKnown } from "./product"

// The accounts a product keeps (C7): a person's password, hashed as OWASP says with scrypt (RFC 7914), never kept as
// typed; a session opened by the password, given as a token drawn at random, kept only as its digest, until a time the
// product decides; the roles each person holds. All are entities of libs/data: a product's deployment makes their tables
// ready, and its operators keep them.

/**
 * An account
 * A person known to the product, by the name they sign in with, and their password as scrypt hashed it (its parameters
 * and salt written with it): never the password as typed.
 */
export const Account = entity({
  owner: "trame",
  keptAs: "accounts",
  key: "person",
  fields: { person: stored.text(), password: stored.text() },
  serves: [CallersKnown],
})

/**
 * A session
 * Opened by a person's password: found by the digest of its token (the token itself is given once, to whoever signed
 * in), the person it is, the instant it ends (ISO 8601).
 */
export const Session = entity({
  owner: "trame",
  keptAs: "sessions",
  key: "token",
  fields: { token: stored.text(), person: stored.text(), until: stored.text() },
  serves: [CallersKnown],
})

/**
 * The roles a person holds
 * The words of the product's vocabulary of roles a person holds, granted while the product runs: none, any audience
 * that admits a role refuses them.
 */
export const Holder = entity({
  owner: "trame",
  keptAs: "roles",
  key: "person",
  fields: { person: stored.text(), roles: stored.list(stored.text()) },
  serves: [CallersKnown],
})

/**
 * Scrypt, as OWASP says
 * The function that hashes a password slowly with memory (RFC 7914), and the parameters OWASP's Password Storage Cheat
 * Sheet gives as its minimum: the cost, the block size, the parallelization; a salt drawn for each password, and the
 * length of what is derived; how the four are written with the hash.
 */
export const ScryptParameters = standard({
  owner: "trame",
  serves: [CallersKnown],
  source: "RFC 7914 (The scrypt Password-Based Key Derivation Function); OWASP Password Storage Cheat Sheet (scrypt: N=2^17, r=8, p=1)",
  url: "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html",
  constants: {
    name: { value: "scrypt", meaning: "The name the hash is written under, first" },
    cost: { value: 131072, meaning: "N, the CPU and memory cost: 2^17" },
    blockSize: { value: 8, meaning: "r, the block size" },
    parallelization: { value: 1, meaning: "p, the parallelization" },
    salt: { value: 16, meaning: "The bytes of salt drawn for each password" },
    length: { value: 64, meaning: "The bytes derived" },
    memory: { value: 268435456, meaning: "The most memory Node.js may use for it (maxmem): 256 MiB, more than 128 × N × r" },
    separator: { value: "$", meaning: "Between the parts written with the hash: its name, its parameters, the salt, the hash" },
  },
})

/**
 * The cost scrypt hashes with
 * N, the CPU and memory cost scrypt is given when it hashes a password: OWASP's minimum, 2^17, which a product may raise.
 * What was hashed keeps its cost, and is checked with it. A scenario may decide a lighter one for itself, in its run only.
 */
export const ScryptCost = decision<number>({
  owner: "trame",
  value: 131072,
  rejected: {
    "Below OWASP's minimum": "a password kept would be cheaper to guess than OWASP's Password Storage Cheat Sheet allows",
    "The cost fixed with the standard": "a product could not raise it, and every scenario that makes an account hashed for a third of a second: 165 times in a build of Trame, 46 seconds",
  },
})

/** A password hashed, and a password checked against what was kept. */
export interface PasswordHashing {
  hash(password: string): Promise<string>
  verify(password: string, kept: string): Promise<boolean>
}

/**
 * Passwords
 * Hashes a password as it is kept, and checks a password given against what was kept, in a time that does not tell
 * how far they agree.
 */
export const Passwords = port<PasswordHashing>({ owner: "trame", declaredEffects: { hash: ["random", "asynchronous"], verify: ["asynchronous"] } })

/**
 * Scrypt in Node.js
 * Node.js's scrypt with OWASP's parameters at the cost decided, a salt drawn by its random source, the hashes compared
 * in constant time.
 */
export const ScryptPasswords = implementation({
  owner: "trame", implements: [Passwords],
  deps: { scrypt: ScryptParameters, cost: ScryptCost, encodings: NodeEncodings },
  body: code.file("./code/scrypt-passwords.ts"),
})

/** A session's token drawn, and the digest it is kept under. */
export interface TokenDrawing {
  draw(): string
  digest(token: string): string
}

/**
 * The tokens of sessions
 * Draws a token nobody can foresee, and gives the digest it is kept under: a token stolen from the table opens nothing.
 */
export const SessionTokens = port<TokenDrawing>({ owner: "trame", declaredEffects: { draw: ["random"], digest: [] } })

/**
 * A session's token
 * How many bytes of chance a token holds, as OWASP's Session Management Cheat Sheet asks at least (64 bits of entropy;
 * 256 here), written in base64url (RFC 4648, § 5).
 */
export const TokenSize = standard({
  owner: "trame",
  serves: [CallersKnown],
  source: "OWASP Session Management Cheat Sheet (session ID entropy); RFC 4648, § 5 (base64url)",
  url: "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html",
  constants: {
    bytes: { value: 32, meaning: "The bytes drawn for a token: 256 bits of chance" },
    encoding: { value: "base64url", meaning: "How a token is written: base64url, without padding" },
  },
})

/**
 * Tokens drawn by Node.js
 * Node.js's random source for the token, SHA-256 for its digest, in hexadecimal.
 */
export const RandomTokens = implementation({
  owner: "trame", implements: [SessionTokens],
  deps: { size: TokenSize, sha: Sha256, encodings: NodeEncodings },
  body: code.file("./code/random-tokens.ts"),
})

/** What a product decides of its sessions. */
export interface SessionWay {
  /** How long a session lasts, from the moment it is opened. */
  readonly lasts: Quantity<typeof Time>
}

/**
 * How a product's sessions are
 * The settings of the accounts a product keeps: a product answers them with its own decisions.
 */
export const SessionSettings = port<SessionWay>({ owner: "trame", declaredEffects: [] })

/** What a session opened gives: its token, given once, and the instant it ends. */
export interface Opened {
  readonly token: string
  readonly until: string
}

/**
 * What is asked of a product's accounts: an account made, a session opened or closed, a role granted or taken back;
 * whether a person holds a role, a password changed by whoever knows it (access 0.3.0).
 */
export interface AccountKeeping {
  create(person: string, password: string): Promise<boolean>
  open(person: string, password: string): Promise<Opened | undefined>
  close(token: string): Promise<void>
  grant(person: string, role: string): Promise<void>
  revoke(person: string, role: string): Promise<void>
  holds(person: string, role: string): Promise<boolean>
  change(person: string, password: string, next: string): Promise<boolean>
}

/**
 * The accounts a product keeps
 * An account made (refused when the person has one), a session opened by the right password (nothing otherwise, the
 * same whatever was wrong), closed by its token; a role granted to a person, or taken back; whether a person holds a
 * role; a password changed by whoever gives the one it replaces (refused otherwise).
 */
export const Accounts = port<AccountKeeping>({
  owner: "trame",
  declaredEffects: {
    create: ["read", "write", "random", "asynchronous"], open: ["read", "write", "random", "time", "asynchronous"], close: ["write"], grant: ["read", "write"],
    revoke: ["read", "write"], holds: ["read"], change: ["read", "write", "random", "asynchronous"],
  },
})

/**
 * Accounts as records
 * The accounts, sessions and roles of a product kept as its records: a password hashed before it is kept, a session
 * kept by the digest of its token until the time the product decides.
 */
export const AccountsAsRecords = fn({
  owner: "trame", implements: [Accounts], serves: [CallersKnown],
  deps: {
    records: Records, accounts: Account, sessions: Session, holders: Holder, passwords: Passwords, tokens: SessionTokens, clock: TheClock,
    settings: SessionSettings, time: Time,
  },
  body: code.file<typeof import("./code/accounts-as-records").default>("./code/accounts-as-records.ts"),
})

/**
 * Identified by a session
 * A request is a person's when it carries the token of a session of theirs not yet ended: the person, and the roles
 * they hold; nothing otherwise.
 */
export const BySession = fn({
  owner: "trame", implements: [Identification], serves: [CallersKnown],
  deps: { bearer: BearerToken, records: Records, sessions: Session, holders: Holder, tokens: SessionTokens, clock: TheClock },
  body: ({ bearer, records, sessions, holders, tokens, clock }) => ({
    identify: async (request: Request): Promise<Caller | undefined> => {
      const token = bearer.of(request)
      if (token === undefined) return undefined
      const session = await records.find(sessions, tokens.digest(token))
      if (!session || Date.parse(session.until) <= clock.now().getTime()) return undefined
      return { person: session.person, roles: (await records.find(holders, session.person))?.roles ?? [] }
    },
  }),
})

// The root account (access 0.3.0): a product administered through its own API needs a first administrator, whom
// nobody can grant the role. A deployment makes the account of the person the product decides, with the password the
// deployment is given as a secret, never in the graph, never printed; that person then changes it through the product.

/** What a product decides of its first administrator: who, the role they hold, the secret their first password is in. */
export interface RootWay {
  /** The person, as they sign in. */
  readonly person: string
  /** The role of the product's vocabulary that administers it. */
  readonly role: string
  /** The name of the secret the deployment is given their first password in. */
  readonly secret: string
}

/**
 * The first administrator
 * The settings of the root account: a product answers them with its own decisions.
 */
export const RootSettings = port<RootWay>({ owner: "trame", declaredEffects: [] })

/** A secret a deployment is given, by its name: nothing when it was not given. */
export interface SecretReading {
  read(name: string): string | undefined
}

/**
 * The secrets of a deployment
 * What the place a product is deployed to gives it and the graph never holds: a password, by the name the product
 * decides.
 */
export const DeploymentSecrets = port<SecretReading>({ owner: "trame", declaredEffects: { read: ["read"] } })

/**
 * Secrets in the environment
 * A secret is a variable of the environment the deployment runs in, as a CI or a host gives it.
 */
export const SecretsInTheEnvironment = implementation({
  owner: "trame", implements: [DeploymentSecrets],
  body: code.file("./code/secrets-in-the-environment.ts"),
})

/**
 * What preparing the root account did
 * Made it, found it ready (its person holds the role), could not (its secret not given), or left it (an account of
 * that name holds no such role: someone took the name, or the role was taken back).
 */
export const RootStates = vocabulary({
  owner: "trame",
  words: {
    made: "The account made, its person holding the role",
    ready: "Its person holds the role already",
    missing: "Its secret was not given: nothing made",
    taken: "An account of that name holds no such role: left to the operators",
  },
  serves: [CallersKnown],
})

/** What preparing the root account gives: its state (a word of RootStates), and whether the deployment stops on it. */
export interface RootPrepared {
  readonly state: string
  readonly stops: boolean
}

/** A secret given in a scenario, by its name. */
export interface SecretsGiving {
  give(name: string, value: string): void
}

/**
 * The secrets a scenario gives
 * What a scenario gives a deployment, by name.
 */
export const SecretsKept = port<SecretsGiving>({ owner: "trame", declaredEffects: [] })

/**
 * Secrets in memory
 * A deployment's secrets as a scenario gives them: nothing until it does.
 */
export const SecretsInMemory = fn({
  owner: "trame", implements: [DeploymentSecrets, SecretsKept], serves: [CallersKnown],
  body: () => {
    const given = new Map<string, string>()
    return { read: (name: string) => given.get(name), give: (name: string, value: string) => void given.set(name, value) }
  },
})

/**
 * The root account
 * Made at a deployment when the person the product decides has no account: their account opened with the password the
 * deployment is given as a secret, then granted the role that administers the product. Ready when they hold it
 * already; nothing made when the secret was not given, nor when an account of that name holds no such role.
 */
export const RootAccount = fn({
  owner: "trame", serves: [CallersKnown],
  deps: { accounts: Accounts, settings: RootSettings, secrets: DeploymentSecrets, states: RootStates },
  body: code.file<typeof import("./code/root-account").default>("./code/root-account.ts"),
})

/**
 * The root account is made at a deployment
 * A product's first administrator is the person it decides, made by its deployment with a password given as a secret.
 */
export const RootMadeAtDeployment = adr({
  owner: "trame",
  context: "A product administered through its own API needs a first administrator: nobody can grant the role to the first, and a console of its own would be a second way in.",
  consequences: "A deployment prepares the root account: the person the product decides, their first password a secret the deployment is given (read where it runs, never in the graph, never printed), holding the role that administers it; nothing when they hold it; an account of that name without the role is left to the operators. The person changes their password through the product.",
  rejected: {
    "A password drawn and printed once": "what a deployment prints is kept where it ran: a CI's log would hold it",
    "A console of the product": "a second way in, which nothing in the graph would guard",
    "The first account to sign up": "whoever reaches the product first would administer it",
  },
  serves: [CallersKnown],
  appliedBy: [RootSettings, DeploymentSecrets, SecretsInTheEnvironment, SecretsKept, SecretsInMemory, RootStates, RootAccount],
})
