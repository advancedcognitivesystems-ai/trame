/** Documents · Packages */

// The people of the repository, who own this project's nodes: loaded so that the graph declares them (C4).
import "#team/people"
import { pkg } from "#trame/kinds/package"
import { RenderedOnce } from "./product"

/**
 * Trame
 * The language the library is written in, at the generation the repository runs, by its path: the one whose views give
 * the documents the library renders.
 */
export const Language = pkg({ owner: "trame", packageName: "trame", version: "148", joins: "language", at: "../../generations/g148", serves: [RenderedOnce] })

/**
 * std
 * The library the renderers are written with: its structures, its standards, its patterns.
 */
export const StandardLibrary = pkg({ owner: "trame", packageName: "std", version: "0.38.0", joins: "library", at: "../../std/releases/0.38.0", serves: [RenderedOnce] })

/**
 * The library of continuous integration
 * The writers of the files that run a shipment elsewhere (GitHub Actions), at the version the project uses, by its path
 * in Trame's repository: the workflow that checks each pull request is written from the graph.
 */
export const ContinuousIntegration = pkg({
  owner: "trame", packageName: "ci", version: "0.10.0", joins: "library", from: "path", at: "../../ci/releases/0.10.0",
  serves: [RenderedOnce],
})

/**
 * The people of the repository
 * Who works on Trame's repository, declared once as actors (C4): every owner of this project names one of them.
 */
export const People = pkg({
  owner: "trame", packageName: "team", version: "0.1.0", joins: "library", from: "path", at: "../team/releases/0.1.0",
  serves: [RenderedOnce],
})

/**
 * The judgment
 * The families of obligations the project's versions are judged by, its rules and its ways of judging: the judgment
 * library, which left std at 0.35.0 (P4), at the version the project uses.
 */
export const Judgment = pkg({ owner: "trame", packageName: "judgment", version: "0.1.0", joins: "library", from: "path", at: "../judgment/releases/0.1.0", serves: [RenderedOnce] })
