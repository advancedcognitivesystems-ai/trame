/** Standard library · Access */

import { code, type Caller } from "#trame/kernel"
import { audience } from "#trame/kinds/audience"
import { adr } from "#trame/kinds/adr"
import { port } from "#trame/kinds/port"
import { fn } from "#trame/kinds/function"
import { implementation } from "#trame/kinds/implementation"
import { repeal } from "#trame/kinds/repeal"
import { CallersNamed } from "./product"

// Who may call an entry point (C6). Every entry point names its audience: there is no default, since whatever is
// forgotten would be open to anyone. Where it is reached from (a network, a machine, a device) is not the audience's
// but its trigger's and its environment's. The audiences below carry no identity; a product declares those that do (a
// driver, an operator of a tenant), which identification gives (C7).

/**
 * Anyone
 * Whoever reaches the entry point, unidentified: on a network, anyone on it; on a machine, whoever has a terminal there;
 * on a device, whoever holds it.
 */
export const Anyone = audience({ owner: "trame", serves: [CallersNamed] })

/**
 * The system
 * Nobody calls: a schedule, a message. An entry point a person triggers (a request, a command, a page) is for someone,
 * not for it.
 */
export const TheSystem = audience({ owner: "trame", system: true, serves: [CallersNamed] })

/**
 * The operators
 * The people who run the product's machines and its deployments: they reach every record, whoever owns it, as the owner
 * of a database bypasses its row-level security. A deployment that prepares the tables, a check that opens a page.
 */
export const TheOperators = audience({ owner: "trame", everyOwner: true, serves: [CallersNamed] })

/**
 * An entry point says who may call it
 * Each entry point names its audience, and the graph checks it against what the entry point reaches: records that
 * belong to someone (a person, a tenant) ask an audience that carries that identity.
 */
export const SaysItsAudience = adr({
  owner: "trame",
  context: "Who may call an entry point decides whose records it may touch. Left unsaid, an entry point is open to whoever reaches it, and nothing tells a reader or a review that it is.",
  consequences: "Every entry point names its audience (an error otherwise); an audience nobody calls is for no trigger a person calls; an entry point that reaches records owned by a person or a tenant has an audience that carries one, or that reaches every owner's. A shipment whose policy applies Identified proves that each audience carrying an identity is identified where it runs (C7).",
  rejected: {
    "Anyone by default": "whatever is forgotten would be open, the classic hole",
    "A role, as the SDLC's": "a role names the people who sign evidence; an audience is a kind of caller, its members known only at run time",
    "A word of a vocabulary": "a word cannot say what its callers carry, nor be read against what an entry point reaches",
  },
  serves: [CallersNamed],
})

/**
 * The decision that an entry point says who may call it, with the family that proves it
 * The family of obligations that proves the decision is judgment's (Identified), which imports std: the decision is
 * stated there now, beside it, so that std's content imports no library (Trame in public, std 0.49.0).
 */
export const AudienceDecisionWithItsProof = repeal(SaysItsAudience, {
  owner: "trame",
  why: "The decision is proven by judgment's family Identified, which imports std: stated in judgment beside it, std's content imports no library",
})

// Who calls, while a request runs (C7, std 0.42.0): the program's admission (libs/access) runs an entry point's body
// within the caller's scope, which what keeps records (libs/data) reads to keep each caller to their own.

/** The scope a body runs in: who calls, and whether their audience reaches every owner's records. */
export interface Scope {
  readonly caller: Caller
  readonly everyOwner: boolean
}

/** Who calls, while a body runs: read by what keeps records; set by the admission, around the body. */
export interface CallerScope {
  /** The scope of the body running now; nothing outside one (a deployment, a command of the operators). */
  current(): Scope | undefined
  /** Runs the work within a scope, which whatever it awaits reads. */
  within<T>(scope: Scope, work: () => Promise<T>): Promise<T>
}

/**
 * Who calls
 * The caller of the body running now, and whether their audience reaches every owner's records: what keeps each one to
 * their own records, as PostgreSQL's row-level security does.
 */
export const TheCaller = port<CallerScope>({ owner: "trame", declaredEffects: [] })

/**
 * The caller of the request
 * On a machine, the scope follows the work it was given to, through what it awaits (Node.js's AsyncLocalStorage):
 * requests served together each keep their own caller.
 */
export const CallerOfTheRequest = implementation({
  owner: "trame", implements: [TheCaller],
  body: code.file("./code/access/caller-of-the-request.ts"),
})

/**
 * The caller kept in memory
 * In a scenario, the scope is the one set around the work running now, restored after it.
 */
export const CallerInMemory = fn({
  owner: "trame", implements: [TheCaller], serves: [CallersNamed],
  body: () => {
    let now: Scope | undefined
    return {
      current: () => now,
      within: async <T>(scope: Scope, work: () => Promise<T>): Promise<T> => {
        const before = now
        now = scope
        try {
          return await work()
        } finally {
          now = before
        }
      },
    }
  },
})

/**
 * Each caller is kept to their own records
 * The body of an entry point whose audience carries an identity runs within its caller's scope, which what keeps records
 * reads: a caller reaches only their own, unless their audience reaches every owner's (C7).
 */
export const KeptToTheirOwn = adr({
  owner: "trame",
  context: "An entity says whose its records are (ownedBy), and an entry point's audience says who calls it; nothing kept a caller from another's records once in the body.",
  consequences: "The admission runs the body within the caller's scope; what keeps records (libs/data) reads it, and answers, writes and changes only the caller's records, as PostgreSQL's row-level security does; outside any scope (a deployment, a command of the operators), every record.",
  rejected: {
    "The body checks the owner": "a body that forgets shows another's records",
    "The scope as a parameter of every port": "each port would carry what only the store reads, and a body could pass another's",
  },
  serves: [CallersNamed],
  appliedBy: [TheCaller, CallerOfTheRequest, CallerInMemory],
})
