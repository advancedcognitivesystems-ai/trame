/** Team · Releases */

// Written by trame release at each version, from the releases already here and the one it freezes: do not edit. A
// release's own record is written after its sources are copied, so it is not in its own copy.

import { release } from "#trame/kinds/release"
import { DeclaredOnce } from "./product"

/**
 * Version 0.1.0
 */
export const R0_1_0 = release({
  owner: "trame",
  version: "0.1.0",
  date: "2026-11-20",
  what: "Who works on Trame's repository, declared once (C4): ghalaax, a person; Claude, an agent; the runner of GitHub Actions, a machine; trame, the team of ghalaax and Claude",
  fingerprint: "c5d2496591cc61d5",
  language: "shared",
  serves: [DeclaredOnce],
})

/**
 * Version 0.2.0
 */
export const R0_2_0 = release({
  owner: "trame",
  version: "0.2.0",
  date: "2026-12-16",
  what: "Its version leaves how it is made out: where its packages come from, its releases, its shipment, the commands it takes",
  fingerprint: "d7a932f939a416a2",
  language: "shared",
  serves: [DeclaredOnce],
})

/**
 * Version 0.3.0
 */
export const R0_3_0 = release({
  owner: "trame",
  version: "0.3.0",
  date: "2026-12-16",
  what: "How the company calls its packages on npm: a catalog the projects read",
  fingerprint: "ecffbf6f84ccd58f",
  language: "shared",
  serves: [DeclaredOnce],
})

/**
 * Version 0.4.0
 */
export const R0_4_0 = release({
  owner: "trame",
  version: "0.4.0",
  date: "2026-12-16",
  what: "Trame's names on npm moved to libs/npm, published with it: the catalog here is repealed, the people stay",
  fingerprint: "4c979f969661b67a",
  language: "shared",
  serves: [DeclaredOnce],
})
