/** Geometry · Packages */

// The people of the repository, who own this library's nodes: loaded so that the graph declares them (C4).
import "#team/people"
import { pkg } from "#trame/kinds/package"
import { GeometryWrittenOnce } from "./product"

/**
 * Trame
 * The language the library is written in, at the generation it pins: by its path in the repository.
 */
export const Language = pkg({
  owner: "trame", packageName: "trame", version: "172", joins: "language", from: "path", at: "../../generations/g172",
  serves: [GeometryWrittenOnce],
})

/**
 * The standard library
 * The quantities and the units it builds on (Ratio, the symbols of units), at the version it was released against:
 * by its path in the repository.
 */
export const StandardLibrary = pkg({
  owner: "trame", packageName: "std", version: "0.53.0", joins: "library", from: "path", at: "../../std/releases/0.53.0",
  serves: [GeometryWrittenOnce],
})

/**
 * The library of continuous integration
 * What the standard library writes its own workflow with, which a library it imports must find: by its path in the
 * repository.
 */
export const ContinuousIntegration = pkg({
  owner: "trame", packageName: "ci", version: "0.16.0", joins: "library", from: "path", at: "../../ci/releases/0.16.0",
  serves: [GeometryWrittenOnce],
})

/**
 * The people of the repository
 * Who works on Trame's repository, declared once as actors (C4): every owner of this library names one of them; by
 * its path in the repository.
 */
export const People = pkg({
  owner: "trame", packageName: "team", version: "0.4.0", joins: "library", from: "path", at: "../team/releases/0.4.0",
  serves: [GeometryWrittenOnce],
})

/**
 * The judgment
 * The families of obligations the project's versions are judged by, its rules and its ways of judging: the judgment
 * library, which left std at 0.35.0 (P4), at the version the project uses.
 */
export const Judgment = pkg({ owner: "trame", packageName: "judgment", version: "0.8.0", joins: "library", from: "path", at: "../judgment/releases/0.8.0", serves: [GeometryWrittenOnce] })
