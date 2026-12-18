/** Geometry · What it takes */

import { binding } from "#trame/kinds/binding"
import { adr } from "#trame/kinds/adr"
import { environment } from "#trame/kinds/environment"
import { pkg } from "#trame/kinds/package"
import { GeometryWrittenOnce } from "./product"
import { CommandsOnAMachine, CommandsTakenWhole } from "#commands/compositions"
import { ThePageInABrowser, DocumentsTakenWhole } from "#documents/compositions"
import { PublishedFromAMachine, PublishedUnderTrameNames } from "#npm/publication"

/**
 * commands
 * A library the project builds on, at the version the language's home uses, by its path in the repository.
 */
export const commandsLibrary = pkg({ owner: "trame", packageName: "commands", version: "0.10.0", joins: "library", from: "path", at: "../commands/releases/0.10.0", serves: [GeometryWrittenOnce] })

/**
 * documents
 * A library the project builds on, at the version the language's home uses, by its path in the repository.
 */
export const documentsLibrary = pkg({ owner: "trame", packageName: "documents", version: "0.9.0", joins: "library", from: "path", at: "../documents/releases/0.9.0", serves: [GeometryWrittenOnce] })

/**
 * npm
 * The library that publishes the project's versions on npm, at the version the language's home uses, by its path in
 * the repository.
 */
export const npmLibrary = pkg({ owner: "trame", packageName: "npm", version: "0.4.0", joins: "library", from: "path", at: "../npm/releases/0.4.0", serves: [GeometryWrittenOnce] })

/**
 * Local
 * Where the project runs what it takes from the libraries, written by trame init.
 */
export const Local = environment({ owner: "trame" })

/**
 * Browser
 * Where the project runs what it takes from the libraries, written by trame init.
 */
export const Browser = environment({ owner: "trame" })

/**
 * What the libraries offer, taken: CommandsOnAMachine
 * Taken whole in Local, written by trame init.
 */
export const CommandsTaken = binding({ owner: "trame", takes: [CommandsOnAMachine], environments: [Local] })

/**
 * What the libraries offer, taken: ThePageInABrowser
 * Taken whole in Browser, written by trame init.
 */
export const PageTaken = binding({ owner: "trame", takes: [ThePageInABrowser], environments: [Browser] })

/**
 * What libs/npm offers, taken: PublishedFromAMachine
 * Taken whole where the commands run: trame npm-publish publishes the newest version the project froze, from a machine
 * (by its path in the repository, as every library of the repository).
 */
export const PublishedTaken = binding({ owner: "trame", takes: [PublishedFromAMachine], environments: [Local] })

/**
 * Taken from the libraries
 * The commands every project runs and its page, as the libraries compose them, taken whole.
 */
export const TakenFromTheLibraries = adr({
  owner: "trame",
  context: "Every project runs the commands of libs/commands and shows its graph in libs/documents' page: the libraries compose what these need, with their reasons.",
  consequences: "The project takes each composition whole in its environments; what a release of a library adds reaches it with the release.",
  serves: [GeometryWrittenOnce],
  adopts: [CommandsTakenWhole, DocumentsTakenWhole, PublishedUnderTrameNames],
  appliedBy: [CommandsTaken, PageTaken, PublishedTaken],
})
