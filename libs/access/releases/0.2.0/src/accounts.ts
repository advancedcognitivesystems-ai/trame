/** Access · Accounts */

import { code, type Caller, type Quantity } from "#trame/kernel"
import type { Request } from "#trame/kinds/entry-point"
import { port } from "#trame/kinds/port"
import { fn } from "#trame/kinds/function"
import { implementation } from "#trame/kinds/implementation"
import { standard } from "#trame/kinds/standard"
import { decision } from "#trame/kinds/decision"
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
 * Node.js's scrypt with OWASP's parameters, a salt drawn by its random source, the hashes compared in constant time.
 */
export const ScryptPasswords = implementation({
  owner: "trame", implements: [Passwords],
  deps: { scrypt: ScryptParameters, encodings: NodeEncodings },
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

/** What is asked of a product's accounts: an account made, a session opened or closed, a role granted or taken back. */
export interface AccountKeeping {
  create(person: string, password: string): Promise<boolean>
  open(person: string, password: string): Promise<Opened | undefined>
  close(token: string): Promise<void>
  grant(person: string, role: string): Promise<void>
  revoke(person: string, role: string): Promise<void>
}

/**
 * The accounts a product keeps
 * An account made (refused when the person has one), a session opened by the right password (nothing otherwise, the
 * same whatever was wrong), closed by its token; a role granted to a person, or taken back.
 */
export const Accounts = port<AccountKeeping>({
  owner: "trame",
  declaredEffects: { create: ["read", "write", "random", "asynchronous"], open: ["read", "write", "random", "time", "asynchronous"], close: ["write"], grant: ["read", "write"], revoke: ["read", "write"] },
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
