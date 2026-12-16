/** Signatures · Packages */

// The people of the repository, who own this project's nodes: loaded so that the graph declares them (C4).
import "#team/people"
import { pkg } from "#trame/kinds/package"
import { VersionsThatHold } from "./product"

/**
 * Trame
 * The language the library is written in, at the generation the repository runs, by its path.
 */
export const Language = pkg({ owner: "trame", packageName: "trame", version: "171", joins: "language", at: "../../generations/g171", serves: [VersionsThatHold] })

/**
 * std
 * The library the signatures are written with: the operations their bodies share, the patterns their choices follow,
 * the standards they cite.
 */
export const StandardLibrary = pkg({ owner: "trame", packageName: "std", version: "0.53.0", joins: "library", at: "../../std/releases/0.53.0", serves: [VersionsThatHold] })

/**
 * The judgment
 * The families of obligations a version of the library proves.
 */
export const Judgment = pkg({ owner: "trame", packageName: "judgment", version: "0.8.0", joins: "library", from: "path", at: "../judgment/releases/0.8.0", serves: [VersionsThatHold] })

/**
 * The library of continuous integration
 * The writers of the files that run a shipment elsewhere (GitHub Actions), at the version the project uses, by its path
 * in Trame's repository: the workflow that checks each pull request is written from the graph.
 */
export const ContinuousIntegration = pkg({
  owner: "trame", packageName: "ci", version: "0.16.0", joins: "library", from: "path", at: "../../ci/releases/0.16.0",
  serves: [VersionsThatHold],
})

/**
 * The people of the repository
 * Who works on Trame's repository, declared once as actors (C4): every owner of this project names one of them.
 */
export const People = pkg({
  owner: "trame", packageName: "team", version: "0.4.0", joins: "library", from: "path", at: "../team/releases/0.4.0",
  serves: [VersionsThatHold],
})

/**
 * commands
 * The commands every project runs, which the library takes.
 */
export const commandsLibrary = pkg({ owner: "trame", packageName: "commands", version: "0.10.0", joins: "library", at: "../commands/releases/0.10.0", serves: [VersionsThatHold] })

/**
 * documents
 * The documents' renderers and page, which the library takes.
 */
export const documentsLibrary = pkg({ owner: "trame", packageName: "documents", version: "0.9.0", joins: "library", at: "../documents/releases/0.9.0", serves: [VersionsThatHold] })
