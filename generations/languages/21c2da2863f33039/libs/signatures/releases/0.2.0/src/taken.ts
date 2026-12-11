/** Signatures · What it takes */

import { binding } from "#trame/kinds/binding"
import { adr } from "#trame/kinds/adr"
import { environment } from "#trame/kinds/environment"
import { CommandsOnAMachine, CommandsTakenWhole } from "#commands/compositions"
import { ThePageInABrowser, DocumentsTakenWhole } from "#documents/compositions"
import { VersionsThatHold } from "./product"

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
 * Taken from the libraries
 * The commands every project runs and its page, as the libraries compose them, taken whole.
 */
export const TakenFromTheLibraries = adr({
  owner: "trame",
  context: "Every project runs the commands of libs/commands and shows its graph in libs/documents' page: the libraries compose what these need, with their reasons.",
  consequences: "The project takes each composition whole in its environments; what a release of a library adds reaches it with the release.",
  serves: [VersionsThatHold],
  adopts: [CommandsTakenWhole, DocumentsTakenWhole],
  appliedBy: [CommandsTaken, PageTaken],
})
