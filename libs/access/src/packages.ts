/** Access · Packages */

// The people of the repository, who own this project's nodes: loaded so that the graph declares them (C4).
import "#team/people"
import { pkg } from "#trame/kinds/package"
import { CallersKnown } from "./product"

/**
 * Trame
 * The language the library is written in, at the generation the repository runs, by its path: g153, whose programs ask
 * a component's admission before the body of an entry point whose audience carries an identity.
 */
export const Language = pkg({ owner: "trame", packageName: "trame", version: "163", joins: "language", at: "../../generations/g163", serves: [CallersKnown] })

/**
 * std
 * The standard library: the caller of a request and its scope (std 0.42.0's access), HTTP's statuses and headers, the
 * clock, the measures, the patterns.
 */
export const StandardLibrary = pkg({ owner: "trame", packageName: "std", version: "0.47.0", joins: "library", from: "path", at: "../../std/releases/0.47.0", serves: [CallersKnown] })

/**
 * The library of data
 * The kind entity and the records a product keeps: accounts, sessions and roles are entities, kept each caller to
 * their own records (data 0.7.0).
 */
export const Data = pkg({ owner: "trame", packageName: "data", version: "0.8.0", joins: "library", from: "path", at: "../data/releases/0.8.0", serves: [CallersKnown] })

/**
 * The library of continuous integration
 * The writers of the files that run a shipment elsewhere (GitHub Actions), at the version the project uses, by its path
 * in Trame's repository: the workflow that checks each pull request is written from the graph.
 */
export const ContinuousIntegration = pkg({
  owner: "trame", packageName: "ci", version: "0.13.0", joins: "library", from: "path", at: "../../ci/releases/0.13.0",
  serves: [CallersKnown],
})

/**
 * The people of the repository
 * Who works on Trame's repository, declared once as actors (C4): every owner of this project names one of them.
 */
export const People = pkg({
  owner: "trame", packageName: "team", version: "0.1.0", joins: "library", from: "path", at: "../team/releases/0.1.0",
  serves: [CallersKnown],
})

/**
 * The judgment
 * The families of obligations the project's versions are judged by, its rules and its ways of judging.
 */
export const Judgment = pkg({ owner: "trame", packageName: "judgment", version: "0.5.0", joins: "library", from: "path", at: "../judgment/releases/0.5.0", serves: [CallersKnown] })
