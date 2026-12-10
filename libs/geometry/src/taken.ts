/** Geometry · What it takes */

import { binding } from "#trame/kinds/binding"
import { adr } from "#trame/kinds/adr"
import { environment } from "#trame/kinds/environment"
import { pkg } from "#trame/kinds/package"
import { GeometryWrittenOnce } from "./product"
import { CommandsOnAMachine, CommandsTakenWhole } from "#commands/compositions"
import { ThePageInABrowser, DocumentsTakenWhole } from "#documents/compositions"

/**
 * commands
 * A library the project builds on, at the version the language's home uses, from the registry of this machine.
 */
export const commandsLibrary = pkg({ owner: "ghalaax", packageName: "commands", version: "0.8.1", joins: "library", from: "registry", serves: [GeometryWrittenOnce] })

/**
 * documents
 * A library the project builds on, at the version the language's home uses, from the registry of this machine.
 */
export const documentsLibrary = pkg({ owner: "ghalaax", packageName: "documents", version: "0.7.0", joins: "library", from: "registry", serves: [GeometryWrittenOnce] })

/**
 * Local
 * Where the project runs what it takes from the libraries, written by trame init.
 */
export const Local = environment({ owner: "ghalaax" })

/**
 * Browser
 * Where the project runs what it takes from the libraries, written by trame init.
 */
export const Browser = environment({ owner: "ghalaax" })

/**
 * What the libraries offer, taken: CommandsOnAMachine
 * Taken whole in Local, written by trame init.
 */
export const CommandsTaken = binding({ owner: "ghalaax", takes: [CommandsOnAMachine], environments: [Local] })

/**
 * What the libraries offer, taken: ThePageInABrowser
 * Taken whole in Browser, written by trame init.
 */
export const PageTaken = binding({ owner: "ghalaax", takes: [ThePageInABrowser], environments: [Browser] })

/**
 * Taken from the libraries
 * The commands every project runs and its page, as the libraries compose them, taken whole.
 */
export const TakenFromTheLibraries = adr({
  owner: "ghalaax",
  context: "Every project runs the commands of libs/commands and shows its graph in libs/documents' page: the libraries compose what these need, with their reasons.",
  consequences: "The project takes each composition whole in its environments; what a release of a library adds reaches it with the release.",
  serves: [GeometryWrittenOnce],
  adopts: [CommandsTakenWhole, DocumentsTakenWhole],
  appliedBy: [CommandsTaken, PageTaken],
})
