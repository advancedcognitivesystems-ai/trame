/** Poselia · Packages */

// The people of the repository, who own this project's nodes: loaded so that the graph declares them (C4).
import "#team/people"
import { pkg } from "#trame/kinds/package"
import { PractiseGuided } from "./product"

/**
 * Trame
 * The language Poselia is written in, at the generation it pins: reached by its path in Trame's repository.
 */
export const Language = pkg({
  owner: "ghalaax", packageName: "trame", version: "163", joins: "language", from: "path", at: "../../generations/g163",
  serves: [PractiseGuided],
})

/**
 * The standard library
 * The structures, standards, ports of the device and of the SDLC Poselia builds on.
 */
export const StandardLibrary = pkg({
  owner: "ghalaax", packageName: "std", version: "0.47.0", joins: "library", from: "path", at: "../../std/releases/0.47.0",
  serves: [PractiseGuided],
})

/**
 * Continuous integration
 * The writers of the workflow and the script that ship Poselia's preview elsewhere.
 */
export const ContinuousIntegration = pkg({
  owner: "ghalaax", packageName: "ci", version: "0.13.0", joins: "library", from: "path", at: "../../ci/releases/0.13.0",
  serves: [PractiseGuided],
})

/**
 * Geometry
 * The vectors and the angles the body computes with.
 */
export const Geometry = pkg({
  owner: "ghalaax", packageName: "geometry", version: "0.2.1", joins: "library", from: "path", at: "../../libs/geometry/releases/0.2.1",
  serves: [PractiseGuided],
})

/**
 * Data
 * What the app keeps on the device, described once: the person's breath.
 */
export const Data = pkg({
  owner: "ghalaax", packageName: "data", version: "0.8.0", joins: "library", from: "path", at: "../../libs/data/releases/0.8.0",
  serves: [PractiseGuided],
})

/**
 * The people of the repository
 * Who works on Trame's repository, declared once as actors (C4): every owner of this project names one of them.
 */
export const People = pkg({
  owner: "ghalaax", packageName: "team", version: "0.1.0", joins: "library", from: "path", at: "../../libs/team/releases/0.1.0",
  serves: [PractiseGuided],
})

/**
 * The questions of the machine
 * What trame doctor asks of the machine Poselia ships from, which belongs to no provider: its system, Node, Git.
 */
export const MachineQuestions = pkg({
  owner: "ghalaax", packageName: "machine", version: "0.1.1", joins: "library", from: "path", at: "../../libs/machine/releases/0.1.1",
  serves: [PractiseGuided],
})

/**
 * The judgment
 * The families of obligations the project's versions are judged by, its rules and its ways of judging: the judgment
 * library, which left std at 0.35.0 (P4), at the version the project uses.
 */
export const Judgment = pkg({ owner: "trame", packageName: "judgment", version: "0.5.0", joins: "library", from: "path", at: "../../libs/judgment/releases/0.5.0", serves: [PractiseGuided] })
