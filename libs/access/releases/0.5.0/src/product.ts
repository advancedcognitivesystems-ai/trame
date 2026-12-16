/** Access · Product */

import { goal } from "#trame/kinds/goal"

// What the library is for (C7): a product knows who calls it, and what each caller may do, without writing it again.
// How a caller is identified (accounts the product keeps, a provider it trusts) is a port and its strategies; the roles
// an audience admits are the product's words, who holds them its data; the check before each body is written by the
// language into the program, which asks the admission this library offers; each caller is kept to their own records.

/**
 * Callers known
 * Each product knows who calls it and what each may do, written once: how a caller is identified, the roles an audience
 * admits and who holds them, the check before each body, each caller kept to their own records.
 */
export const CallersKnown = goal({ owner: "trame" })
