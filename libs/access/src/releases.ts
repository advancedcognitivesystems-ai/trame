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

/**
 * Version 0.3.0
 */
export const R0_3_0 = release({
  owner: "trame",
  version: "0.3.0",
  date: "2026-12-10",
  what: "What a caller is besides who (ABAC: SubjectAttributes, a provider's claims) and the root account made at a deployment from a secret",
  fingerprint: "a622cb204fe953cc",
  language: "shared",
  serves: [CallersKnown],
})

/**
 * Version 0.4.0
 */
export const R0_4_0 = release({
  owner: "trame",
  version: "0.4.0",
  date: "2026-12-12",
  what: "The cost scrypt hashes with is decided (ScryptCost, OWASP's minimum), and a scenario may decide a lighter one for itself",
  fingerprint: "64bb5188f2c4705a",
  language: "shared",
  serves: [CallersKnown],
})

/**
 * Version 0.5.0
 */
export const R0_5_0 = release({
  owner: "trame",
  version: "0.5.0",
  date: "2026-12-16",
  what: "Its version leaves how it is made out: where its packages come from, its releases, its shipment, the commands it takes",
  fingerprint: "d8d6899d7cec6b41",
  language: "shared",
  serves: [CallersKnown],
})
