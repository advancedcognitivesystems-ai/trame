/** Signatures · Releases */

// Written by trame release at each version, from the releases already here and the one it freezes: do not edit. A
// release's own record is written after its sources are copied, so it is not in its own copy.

import { release } from "#trame/kinds/release"
import { KeysAsPublished, SealedAsChosen, VersionsThatHold } from "./product"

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

/**
 * Version 0.2.0
 */
export const R0_2_0 = release({
  owner: "trame",
  version: "0.2.0",
  date: "2026-12-10",
  what: "Whether the keys the actors declare are those their people publish: the extension point PublishedKeys, GitHub's signing keys (SigningKeysOnGitHub), the command keys and the composition KeysCheckedOnAMachine; a signature made for another namespace and a record given through an agent played",
  fingerprint: "5d8d850ac4e2f173",
  language: "shared",
  serves: [KeysAsPublished, SealedAsChosen, VersionsThatHold],
})

/**
 * Version 0.3.0
 */
export const R0_3_0 = release({
  owner: "trame",
  version: "0.3.0",
  date: "2026-12-16",
  what: "Its version leaves how it is made out: where its packages come from, its releases, its shipment, the commands it takes",
  fingerprint: "7d8b550878f35f0f",
  language: "shared",
  serves: [KeysAsPublished, SealedAsChosen, VersionsThatHold],
})
