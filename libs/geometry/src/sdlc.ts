/** Geometry · SDLC */

import { artifact } from "#trame/kinds/artifact"
import { obligation } from "#trame/kinds/obligation"
import { policy } from "#trame/kinds/policy"
import { shipment } from "#trame/kinds/shipment"
import { Applied, Safe, Published, StatementsAndRecords } from "#judgment/obligations"
import { Severity } from "#trame/kernel"
import { GeometryWrittenOnce } from "./product"

// How a version of the library becomes available (C1): it ships through the library's own graph, as Trame ships its
// generations. A version holds all the library's code; its structure is proven by its laws, its quantity by its
// source, and the decision that makes them what they are by both. trame release ships it first and freezes nothing
// while it does not hold.

/**
 * The library of geometry
 * The library as its people write it: what a version freezes, and what projects import at that version; how it
 * makes its versions (where its packages come from, its releases, its shipment, the commands it takes) stays here.
 */
export const TheLibrary = artifact({ owner: "trame", path: "src", version: true, leaves: ["packages", "releases", "sdlc", "taken"] })

/**
 * Its decisions applied
 * Every architecture decision the library's nodes apply holds: a vector is three numbers, an angle a quantity.
 */
export const DecisionsApplied = obligation({ owner: "trame", applies: Applied, serves: [GeometryWrittenOnce] })

/**
 * Its packages safe
 * Every package the library's code uses is installed at its version, without a known vulnerability.
 */
export const PackagesSafe = obligation({ owner: "trame", applies: Safe, serves: [GeometryWrittenOnce] })

/**
 * What it states, published
 * What the library states and records is published in trame.lock before a version, as in the other libraries of the
 * team (judgment 0.6.1): its goals and ADRs, the statements of its decisions, what it cites; the values of its decisions
 * and the bodies of its functions change with each version, held by what verifies them.
 */
export const StatementsPublished = obligation({
  owner: "trame", applies: Published, params: { parts: StatementsAndRecords }, gaps: Severity.error, serves: [GeometryWrittenOnce],
})

/**
 * How a version is made
 * The way the library releases a version: its decisions applied, its packages safe, what it states published; and the
 * foundations, as always.
 */
export const VersionMode = policy({ owner: "trame", obligations: [DecisionsApplied, PackagesSafe, StatementsPublished] })

/**
 * The next version
 * A version of the library of geometry, for the projects that import it: shipped by trame release, which freezes and
 * publishes it once it holds.
 */
export const NextVersion = shipment({ owner: "trame", target: "version", ships: [TheLibrary], policy: VersionMode })
