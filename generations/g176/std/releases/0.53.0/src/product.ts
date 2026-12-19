/** Standard library · Product */

import { goal } from "#trame/kinds/goal"

// What the standard library is for. It holds what every product needs and none should write again: the operations
// bodies share instead of writing 0, 1 or "", the values that published texts fix, and the designs that technical choices
// follow. Trame imports it, and so does each product described with Trame (ADR "A library is a Trame project, imported by
// path", in Trame's principles).

/**
 * Shared operations instead of literals
 * What a body would otherwise write itself (the first element, a count, the empty text) is an operation of an algebraic
 * structure, named once, with the laws it keeps.
 */
export const SharedOperations = goal({ owner: "trame" })

/**
 * A published value is cited, not copied
 * A value that a standard, a registry or an algorithm publishes (an HTTP status, the pattern of a date, a constant of a
 * generator) is written once, with its source; a body receives it instead of writing it.
 */
export const CitedNotCopied = goal({ owner: "trame" })

/**
 * Known designs, named
 * The technical choices of a product follow designs described elsewhere; each one is named once, with where it is
 * described and the shape it asks of a choice that follows it.
 */
export const KnownDesigns = goal({ owner: "trame" })

/**
 * Ports of the platform, realized once
 * What a product needs of a platform (a page that loads, a voice, a place to keep a choice) is a port, and its
 * realizations on each platform are written once; a product binds, in each environment, the one that answers there.
 */
export const RealizedOnce = goal({ owner: "trame" })

/**
 * Rules applied, not written again
 * The rules a project keeps on its graph (what must reach the product, what must never reach what, which effects a
 * node may not have) were requirements of this library, each with its criteria, until 0.35.0: since then they are the
 * judgment library's (P4), with the families of obligations and the ways of judging. The versions released before
 * served it.
 */
export const SharedRules = goal({ owner: "trame" })

/**
 * Who calls, named once
 * The audiences every project names its entry points for (anyone, the system, the operators) are written once, with
 * what they carry and what they reach.
 */
export const CallersNamed = goal({ owner: "trame" })

/**
 * Versions that hold
 * A version of the library is released only when what it holds is proven: its code verified, the requirements of its
 * goals held, its decisions applied, its rules held, its packages safe (C1).
 */
export const VersionsThatHold = goal({ owner: "trame" })

/**
 * Commands chosen, not written again
 * What a project does with its repository (open a pull request, carry a version across its projects) is a command a
 * library offers and the project chooses, with its own decisions as settings, rather than a script each project writes
 * (E3).
 */
export const ChosenCommands = goal({ owner: "trame" })
