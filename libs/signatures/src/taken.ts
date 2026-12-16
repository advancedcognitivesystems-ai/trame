/** Signatures · What it takes */

import { binding } from "#trame/kinds/binding"
import { adr } from "#trame/kinds/adr"
import { environment } from "#trame/kinds/environment"
import { CommandsOnAMachine, CommandsTakenWhole } from "#commands/compositions"
import { ThePageInABrowser, DocumentsTakenWhole } from "#documents/compositions"
import { VersionsThatHold, KeysAsPublished } from "./product"
import { KeysCheckedOnAMachine } from "./published"
import { PublishedFromAMachine, PublishedUnderTrameNames } from "#npm/publication"
import { pkg } from "#trame/kinds/package"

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
 * The library's keys command
 * The library offers its command and runs it where its commands run, reading no place: the people it names are declared
 * in libs/team, whose keys the projects that choose GitHub's place check.
 */
export const KeysCheckedHere = binding({
  owner: "trame",
  takes: [KeysCheckedOnAMachine],
  environments: [Local],
  serves: [KeysAsPublished],
})

/**
 * npm
 * The library that publishes the project's versions on npm, at the version the language's home uses.
 */
export const npmLibrary = pkg({ owner: "trame", packageName: "npm", version: "0.2.0", joins: "library", at: "../npm/releases/0.2.0", serves: [VersionsThatHold] })

/**
 * What libs/npm offers, taken: PublishedFromAMachine
 * Taken whole where the commands run: trame npm-publish publishes the newest version the project froze.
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
  serves: [VersionsThatHold],
  adopts: [CommandsTakenWhole, DocumentsTakenWhole, PublishedUnderTrameNames],
  appliedBy: [CommandsTaken, PageTaken, KeysCheckedHere, PublishedTaken],
})
