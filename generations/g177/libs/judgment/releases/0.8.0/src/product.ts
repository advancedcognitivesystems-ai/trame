/** Judgment · Product */

import { goal } from "#trame/kinds/goal"

// What the library of the judgment is for (P4, 1 December): what judges a project's graph beside the language, written
// once, which each project imports at the version it chooses. The language judges every node by its kind; what a
// shipment must prove, the rules a project keeps on its graph, how hard a project judges, what code may do, and how
// evidence holds what it says are here. Std held them until then.

/**
 * Rules applied, not written again
 * The rules a project keeps on its graph (what must reach the product, what must never reach what, which effects a
 * node may not have) are requirements of the library, each with its criteria: a project applies them with its own
 * parameters, and its documents say what each rule asks.
 */
export const SharedRules = goal({ owner: "trame" })

/**
 * Each project judges as hard as it wants
 * The language judges every project alike; a project raises what it judges by a way of its own, by the code of a
 * problem, never lowering it, and that way is code played like any other.
 */
export const JudgedAsAProjectWants = goal({ owner: "trame" })

/**
 * What code may do, said once
 * The effects code may have are one vocabulary: a port says what each of its methods may do in its words, the table of
 * the platform says what each module and global may do, and a command another system interprets is marked with what
 * it may do.
 */
export const EffectsSaidOnce = goal({ owner: "trame" })

/**
 * Evidence holds what it says
 * A record of evidence is sealed with what it says: one changed after it was recorded is told from one the engine wrote,
 * and is not counted. The versions up to 0.4.0 held the seal; since 0.5.0 it is libs/signatures', a project's choice (C4).
 */
export const EvidenceHolds = goal({ owner: "trame" })

/**
 * Versions that hold
 * A version of the library is released only when what it holds is proven: its code verified, the requirements of its
 * goals held, its decisions applied, its packages safe (C1).
 */
export const VersionsThatHold = goal({ owner: "trame" })
