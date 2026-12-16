/** Machine · Releases */

// Written by trame release at each version, from the releases already here and the one it freezes: do not edit. A
// release's own record is written after its sources are copied, so it is not in its own copy.

import { release } from "#trame/kinds/release"
import { AskedOnce } from "./product"

/**
 * Version 0.1.0
 */
export const R0_1_0 = release({
  owner: "trame",
  version: "0.1.0",
  date: "2026-11-25",
  what: "The questions of the machine (E3): the system among those the project runs on, Node recent enough, Git installed, each reading what the project requires through WhatTheMachineRuns",
  fingerprint: "050324449fb6a4b7",
  language: "shared",
  serves: [AskedOnce],
})

/**
 * Version 0.1.1
 */
export const R0_1_1 = release({
  owner: "trame",
  version: "0.1.1",
  date: "2026-12-01",
  what: "Its versions are judged by the judgment library's families (P4), on std 0.35.0",
  fingerprint: "01bd214724f83a15",
  language: "shared",
  serves: [AskedOnce],
})

/**
 * Version 0.2.0
 */
export const R0_2_0 = release({
  owner: "trame",
  version: "0.2.0",
  date: "2026-12-16",
  what: "Its version leaves how it is made out: where its packages come from, its releases, its shipment, the commands it takes",
  fingerprint: "31d9e11ad94d2437",
  language: "shared",
  serves: [AskedOnce],
})
