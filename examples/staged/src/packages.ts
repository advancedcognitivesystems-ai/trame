/** Staged · Packages */

// The people of the repository, who own this project's nodes: loaded so that the graph declares them (C4).
import "#team/people"
import { pkg } from "#trame/kinds/package"
import { PageInStages } from "./product"

/**
 * Trame
 * The language the project is written in: its home, the repository it lies in, as Trame's scenarios run it.
 */
export const Language = pkg({ owner: "trame", packageName: "trame", version: "trame", joins: "language", at: "../..", serves: [PageInStages] })

/**
 * The standard library
 * The structures, the standards, the ports of the browser and of the SDLC the page and its programs build on.
 */
export const StandardLibrary = pkg({ owner: "trame", packageName: "std", version: "0.53.0", joins: "library", at: "../../std/releases/0.53.0", serves: [PageInStages] })

/**
 * Continuous integration
 * The writer of the workflow that ships the preview elsewhere.
 */
export const ContinuousIntegration = pkg({ owner: "trame", packageName: "ci", version: "0.16.0", joins: "library", at: "../../ci/releases/0.16.0", serves: [PageInStages] })

/**
 * The people of the repository
 * Who owns the project's nodes and holds its roles, declared once as actors (C4).
 */
export const People = pkg({ owner: "trame", packageName: "team", version: "0.4.0", joins: "library", at: "../../libs/team/releases/0.4.0", serves: [PageInStages] })

/**
 * The questions of the machine
 * What trame doctor asks of the machine the page ships from: its system, Node, Git.
 */
export const MachineQuestions = pkg({ owner: "trame", packageName: "machine", version: "0.2.0", joins: "library", at: "../../libs/machine/releases/0.2.0", serves: [PageInStages] })

/**
 * The judgment
 * The families of obligations the project's versions are judged by.
 */
export const Judgment = pkg({ owner: "trame", packageName: "judgment", version: "0.8.0", joins: "library", at: "../../libs/judgment/releases/0.8.0", serves: [PageInStages] })

/**
 * The commands
 * The commands every project runs, taken whole where its commands run.
 */
export const Commands = pkg({ owner: "trame", packageName: "commands", version: "0.10.0", joins: "library", at: "../../libs/commands/releases/0.10.0", serves: [PageInStages] })

/**
 * The documents
 * What renders the project's documents and its graph's page, taken whole where its page runs.
 */
export const Documents = pkg({ owner: "trame", packageName: "documents", version: "0.9.0", joins: "library", at: "../../libs/documents/releases/0.9.0", serves: [PageInStages] })
