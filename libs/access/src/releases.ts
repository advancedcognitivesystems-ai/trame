/** Access · Releases */

// Written by trame release at each version, from the releases already here and the one it freezes: do not edit. A
// release's own record is written after its sources are copied, so it is not in its own copy.

import { release } from "#trame/kinds/release"
import { CallersKnown } from "./product"

/**
 * Version 0.1.0
 */
export const R0_1_0 = release({
  owner: "trame",
  version: "0.1.0",
  date: "2026-12-07",
  what: "Who calls, known: accounts and sessions a product keeps, a provider it trusts, the admission before the body (C7)",
  fingerprint: "3fb415a27771e2ca",
  language: "shared",
  serves: [CallersKnown],
})

/**
 * Version 0.2.0
 */
export const R0_2_0 = release({
  owner: "trame",
  version: "0.2.0",
  date: "2026-12-07",
  what: "The rules that guard a call: XACML 3.0's combining algorithms as strategies, Zanzibar's relations in OpenFGA's model with a local engine, the contract of a guard (C7, part 2)",
  fingerprint: "78f637da2c4b7a46",
  language: "shared",
  serves: [CallersKnown],
})
