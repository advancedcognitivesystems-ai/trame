/** A project that froze its versions · Product */

// The project the library's scenarios compile (std's ProjectCompiledHere), as #npm/samples/released: two versions it
// froze, the language and the libraries it is read with, the people it keeps to itself, and Playwright, which its code
// runs with; its version shipped to npm, and the workflow that runs that shipment on GitHub (since libs/npm 0.3.0). It is
// never built: its graph is what the engine compiles of it.

import { ActorSort } from "#trame/kernel"
import { actor } from "#trame/kinds/actor"
import { goal } from "#trame/kinds/goal"
import { release } from "#trame/kinds/release"
import { pkg } from "#trame/kinds/package"
import { port } from "#trame/kinds/port"
import { component, type Exposure } from "#trame/kinds/component"
import { artifact } from "#trame/kinds/artifact"
import { shipment } from "#trame/kinds/shipment"

/**
 * Its versions reach other projects
 * What it freezes is published where other projects install it.
 */
export const Reached = goal({ owner: "ada" })

/**
 * Ada
 * Who owns the project and releases its versions.
 */
export const Ada = actor({ owner: "ada", handle: "ada", sort: ActorSort.person, serves: [Reached] })

/**
 * Version 0.1.0
 */
export const R0_1_0 = release({
  owner: "ada", version: "0.1.0", date: "2026-12-01", what: "Its first version", fingerprint: "0000000000000001", language: "shared", serves: [Reached],
})

/**
 * Version 0.2.0
 */
export const R0_2_0 = release({
  owner: "ada", version: "0.2.0", date: "2026-12-10", what: "Its second version", fingerprint: "0000000000000002", language: "shared", serves: [Reached],
})

/**
 * The language
 * The generation it is written in.
 */
export const Language = pkg({ owner: "ada", packageName: "trame", version: "171", joins: "language", from: "registry", serves: [Reached] })

/**
 * std
 * The library it is read with.
 */
export const StandardLibrary = pkg({ owner: "ada", packageName: "std", version: "0.52.0", joins: "library", from: "registry", serves: [Reached] })

/**
 * Its people
 * Who works on it, kept to itself.
 */
export const People = pkg({ owner: "ada", packageName: "team", version: "0.2.0", joins: "library", from: "registry", serves: [Reached] })

/**
 * Playwright
 * What its code runs with.
 */
export const Playwright = pkg({ owner: "ada", packageName: "playwright", version: "1.63.0", url: "https://www.npmjs.com/package/playwright", declaredEffects: ["process"] })

/**
 * How its commands are called
 */
export const Commands = port<Exposure>({ owner: "ada", declaredEffects: [] })

/**
 * What writes its workflows
 */
export const Writer = component({ owner: "ada", language: "typescript", deps: { exposure: Commands } })

/**
 * Its version
 * Its sources, as a release freezes them.
 */
export const TheVersion = artifact({ owner: "ada", path: "src", version: true })

/**
 * On npm
 * Its version, published where other projects install it.
 */
export const OnNpm = shipment({ owner: "ada", target: "npm", ships: [TheVersion] })

/**
 * How it is published on npm
 * The workflow GitHub runs at each push on main, which publishes its next versions.
 */
export const NpmWorkflow = artifact({ owner: "ada", path: ".github/workflows/released-npm.yml", media: "application/yaml", producedBy: Writer, runs: OnNpm })
