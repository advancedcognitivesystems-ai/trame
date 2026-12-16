/** npm · Packages */

// The people of the repository, who own this project's nodes: loaded so that the graph declares them (C4).
import "#team/people"
import { pkg } from "#trame/kinds/package"
import { ReachedFromNpm } from "./product"

/**
 * Trame
 * The language the library is written in, at the generation the repository runs, by its path.
 */
export const Language = pkg({ owner: "trame", packageName: "trame", version: "171", joins: "language", at: "../../generations/g171", serves: [ReachedFromNpm] })

/**
 * std
 * The library the source of npm is written with: its extension point OriginSources, which it answers, the ports of the
 * engine the command reads, and what it says of Node and npm.
 */
export const StandardLibrary = pkg({ owner: "trame", packageName: "std", version: "0.52.0", joins: "library", at: "../../std/releases/0.52.0", serves: [ReachedFromNpm] })

/**
 * The library of continuous integration
 * The writers of the files that run a shipment elsewhere (GitHub Actions), at the version the project uses, by its path
 * in Trame's repository: the workflow that checks each pull request is written from the graph.
 */
export const ContinuousIntegration = pkg({
  owner: "trame", packageName: "ci", version: "0.16.0", joins: "library", from: "path", at: "../../ci/releases/0.16.0",
  serves: [ReachedFromNpm],
})

/**
 * The people of the repository
 * Who works on Trame's repository, declared once as actors (C4): every owner of this project names one of them.
 */
export const People = pkg({
  owner: "trame", packageName: "team", version: "0.3.0", joins: "library", from: "path", at: "../team/releases/0.3.0",
  serves: [ReachedFromNpm],
})

/**
 * The judgment
 * The families of obligations the project's versions are judged by, its rules and its ways of judging: the judgment
 * library, which left std at 0.35.0 (P4), at the version the project uses.
 */
export const Judgment = pkg({ owner: "trame", packageName: "judgment", version: "0.8.0", joins: "library", from: "path", at: "../judgment/releases/0.8.0", serves: [ReachedFromNpm] })
