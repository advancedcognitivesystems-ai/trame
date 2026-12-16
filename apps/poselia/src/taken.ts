/** Poselia · What it takes */

import { binding } from "#trame/kinds/binding"
import { adr } from "#trame/kinds/adr"
import { pkg } from "#trame/kinds/package"
import { PractiseGuided } from "./product"
import { CommandsOnAMachine, CommandsTakenWhole } from "#commands/compositions"
import { ThePageInABrowser, DocumentsTakenWhole } from "#documents/compositions"
import { Machine } from "./sdlc"
import { Browser } from "./architecture"

/**
 * commands
 * A library the project builds on, at the version the language's home uses.
 */
export const commandsLibrary = pkg({ owner: "ghalaax", packageName: "commands", version: "0.10.0", joins: "library", at: "../../libs/commands/releases/0.10.0", serves: [PractiseGuided] })

/**
 * documents
 * A library the project builds on, at the version the language's home uses.
 */
export const documentsLibrary = pkg({ owner: "ghalaax", packageName: "documents", version: "0.9.0", joins: "library", at: "../../libs/documents/releases/0.9.0", serves: [PractiseGuided] })

/**
 * What the libraries offer, taken: CommandsOnAMachine
 * Taken whole in Machine, written by trame init.
 */
export const CommandsTaken = binding({ owner: "ghalaax", takes: [CommandsOnAMachine], environments: [Machine] })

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
  serves: [PractiseGuided],
  adopts: [CommandsTakenWhole, DocumentsTakenWhole],
  appliedBy: [CommandsTaken, PageTaken],
})
