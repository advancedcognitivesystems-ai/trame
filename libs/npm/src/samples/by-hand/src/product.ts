/** A project published by hand · Product */

// The project a scenario of the library compiles (std's ProjectCompiledHere), as #npm/samples/by-hand: a version it
// froze, the language it is read with, and no workflow that publishes it: a person publishes each of its versions from
// a machine, as geometry does (since libs/npm 0.3.0). It is never built: its graph is what the engine compiles of it.

import { ActorSort } from "#trame/kernel"
import { actor } from "#trame/kinds/actor"
import { goal } from "#trame/kinds/goal"
import { release } from "#trame/kinds/release"
import { pkg } from "#trame/kinds/package"

/**
 * Its versions reach other projects
 * What it freezes is published where other projects install it, by its owner's hand.
 */
export const Reached = goal({ owner: "ada" })

/**
 * Ada
 * Who owns the project, releases its versions and publishes them.
 */
export const Ada = actor({ owner: "ada", handle: "ada", sort: ActorSort.person, serves: [Reached] })

/**
 * Version 0.1.0
 */
export const R0_1_0 = release({
  owner: "ada", version: "0.1.0", date: "2026-12-01", what: "Its first version", fingerprint: "0000000000000001", language: "shared", serves: [Reached],
})

/**
 * The language
 * The generation it is written in.
 */
export const Language = pkg({ owner: "ada", packageName: "trame", version: "171", joins: "language", from: "registry", serves: [Reached] })
