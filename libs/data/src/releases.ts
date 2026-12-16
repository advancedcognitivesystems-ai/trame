/** Data · Releases */

// Written by trame release at each version, from the releases already here and the one it freezes: do not edit. A
// release's own record is written after its sources are copied, so it is not in its own copy.

import { release } from "#trame/kinds/release"
import { DataDescribedOnce } from "./product"

/**
 * Version 0.1.0
 */
export const R0_1_0 = release({
  owner: "trame",
  version: "0.1.0",
  date: "2026-11-09",
  what: "The kind entity: data described once, its migrations computed from what deployments kept; documents kept in the preferences; the family Migrated",
  fingerprint: "b59ea0bf2828ba1b",
  language: "shared",
  serves: [DataDescribedOnce],
})

/**
 * Version 0.1.1
 */
export const R0_1_1 = release({
  owner: "trame",
  version: "0.1.1",
  date: "2026-11-09",
  what: "An entity wired before it is evaluated (a scenario of a module read earlier) computes what it gives",
  fingerprint: "80be07326b9dac85",
  language: "shared",
  serves: [DataDescribedOnce],
})

/**
 * Version 0.2.0
 */
export const R0_2_0 = release({
  owner: "trame",
  version: "0.2.0",
  date: "2026-11-10",
  what: "records in SQL: the tables of entities, made ready by a deployment and migrated from the version they hold, in SQLite or PostgreSQL",
  fingerprint: "c3503ffdd30e2869",
  language: "shared",
  serves: [DataDescribedOnce],
})

/**
 * Version 0.3.0
 */
export const R0_3_0 = release({
  owner: "trame",
  version: "0.3.0",
  date: "2026-11-12",
  what: "an entity's seed: the records a new table starts with, where a binding seeds it (SeedOfTheEntity), said to its owner when it changes after a deployment",
  fingerprint: "44f729a295c3c9df",
  language: "shared",
  serves: [DataDescribedOnce],
})

/**
 * Version 0.4.0
 */
export const R0_4_0 = release({
  owner: "trame",
  version: "0.4.0",
  date: "2026-11-18",
  what: "an entity says whose its records are (ownedBy: a person, a tenant), which the entry points that reach them answer for",
  fingerprint: "d39bb7725d8ecba3",
  language: "shared",
  serves: [DataDescribedOnce],
})

/**
 * Version 0.5.0
 */
export const R0_5_0 = release({
  owner: "trame",
  version: "0.5.0",
  date: "2026-11-20",
  what: "Each problem an entity raises has its code (C4): entity-reseeded, entity-key-unknown, entity-field-without-type, entity-owner-field-unknown, entity-migration-undecided; the language's holes now name their code first",
  fingerprint: "a3754897cae809d3",
  language: "shared",
  serves: [DataDescribedOnce],
})

/**
 * Version 0.5.1
 */
export const R0_5_1 = release({
  owner: "trame",
  version: "0.5.1",
  date: "2026-11-27",
  what: "the decision behind the library's choices for its scenarios",
  fingerprint: "bfdc3b283278c278",
  language: "shared",
  serves: [DataDescribedOnce],
})

/**
 * Version 0.6.0
 */
export const R0_6_0 = release({
  owner: "trame",
  version: "0.6.0",
  date: "2026-12-01",
  what: "Commands and the families of obligations from the judgment library (P4), on std 0.35.0",
  fingerprint: "fc6e6c5e1c6d8381",
  language: "shared",
  serves: [DataDescribedOnce],
})

/**
 * Version 0.7.0
 */
export const R0_7_0 = release({
  owner: "trame",
  version: "0.7.0",
  date: "2026-12-06",
  what: "Each caller kept to their own records: RecordsInSql reads std's TheCaller, within a person's scope finds, counts and changes only their records (C7)",
  fingerprint: "6368cfa38483fdfe",
  language: "shared",
  serves: [DataDescribedOnce],
})

/**
 * Version 0.8.0
 */
export const R0_8_0 = release({
  owner: "trame",
  version: "0.8.0",
  date: "2026-12-07",
  what: "Records read by their fields (where) and removed (remove), each kept to the caller's own",
  fingerprint: "4fa0acfdc1a2951c",
  language: "shared",
  serves: [DataDescribedOnce],
})

/**
 * Version 0.9.0
 */
export const R0_9_0 = release({
  owner: "trame",
  version: "0.9.0",
  date: "2026-12-16",
  what: "Its version leaves how it is made out: where its packages come from, its releases, its shipment, the commands it takes",
  fingerprint: "ced2447ae61991bc",
  language: "shared",
  serves: [DataDescribedOnce],
})
