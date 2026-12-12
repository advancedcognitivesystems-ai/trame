/** Signatures · Releases */

// Written by trame release at each version, from the releases already here and the one it freezes: do not edit. A
// release's own record is written after its sources are copied, so it is not in its own copy.

import { release } from "#trame/kinds/release"
import { SealedAsChosen, VersionsThatHold } from "./product"

/**
 * Version 0.1.0
 */
export const R0_1_0 = release({
  owner: "trame",
  version: "0.1.0",
  date: "2026-12-10",
  what: "How evidence is sealed, a project's strategy: attribution, and signatures by SSH key, each record saying its way",
  fingerprint: "8256c58c0f905112",
  language: "shared",
  serves: [SealedAsChosen, VersionsThatHold],
})

/**
 * Version 0.1.1
 */
export const R0_1_1 = release({
  owner: "trame",
  version: "0.1.1",
  date: "2026-12-10",
  what: "A way seals what the record says with the way that sealed it, as the record keeps it",
  fingerprint: "c525ff50a40e637b",
  language: "shared",
  serves: [SealedAsChosen, VersionsThatHold],
})
