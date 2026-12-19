/** Signatures · Product */

import { goal } from "#trame/kinds/goal"

// What the library of signatures is for (C4, 10 December): how a record of evidence holds what it says is a strategy a
// project chooses, not a law of the language. Each record says which way sealed it; every way the library offers is
// known to the engine, which checks old records and new ones alike. Attribution, the seal of every record since g72,
// left libs/judgment for this library; a signature by SSH key joined it.

/**
 * Evidence sealed as its project chooses
 * A project chooses how the records it writes are sealed, in the order it prefers: by a person's key when they have
 * one, by attribution otherwise. A record changed afterwards, or signed by a key its signer never declared, is not
 * counted.
 */
export const SealedAsChosen = goal({ owner: "trame" })

/**
 * Keys as their people publish them
 * The keys an actor declares are those its person publishes where they are known (GitHub, for its users): a key copied
 * wrong, or one its person no longer signs with, is found before a signature by it is trusted (since 0.2.0).
 */
export const KeysAsPublished = goal({ owner: "trame" })

/**
 * Versions that hold
 * A version of the library is shipped through its graph, and holds what it promises.
 */
export const VersionsThatHold = goal({ owner: "trame" })
