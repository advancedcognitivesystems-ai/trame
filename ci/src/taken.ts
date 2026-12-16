/** Continuous integration · What it takes */

import { binding } from "#trame/kinds/binding"
import { adr } from "#trame/kinds/adr"
import { environment } from "#trame/kinds/environment"
import { pkg } from "#trame/kinds/package"
import { RunsElsewhere } from "./product"
import { CommandsOnAMachine, CommandsTakenWhole } from "#commands/compositions"
import { ThePageInABrowser, DocumentsTakenWhole } from "#documents/compositions"
import { fn } from "#trame/kinds/function"
import { PublishedFromAMachine, PublishedTakenWhole } from "#npm/publication"
import { NpmNames } from "#npm/registry"
import { OurNamesOnNpm } from "#team/npm"
import { Strategy } from "#std/patterns"

/**
 * commands
 * A library the project builds on, at the version the language's home uses.
 */
export const commandsLibrary = pkg({ owner: "trame", packageName: "commands", version: "0.10.0", joins: "library", at: "../libs/commands/releases/0.10.0", serves: [RunsElsewhere] })

/**
 * documents
 * A library the project builds on, at the version the language's home uses.
 */
export const documentsLibrary = pkg({ owner: "trame", packageName: "documents", version: "0.9.0", joins: "library", at: "../libs/documents/releases/0.9.0", serves: [RunsElsewhere] })

/**
 * std
 * A library the project builds on, at the version the language's home uses.
 */
export const stdLibrary = pkg({ owner: "trame", packageName: "std", version: "0.52.0", joins: "library", at: "../std/releases/0.52.0", serves: [RunsElsewhere] })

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
 * npm
 * The library that publishes the project's versions on npm, at the version the language's home uses.
 */
export const npmLibrary = pkg({ owner: "trame", packageName: "npm", version: "0.1.1", joins: "library", at: "../libs/npm/releases/0.1.1", serves: [RunsElsewhere] })

/**
 * Our names on npm, here
 * How the company calls its packages on npm, as its catalog decides (libs/team): what it names nowhere stays its own.
 */
export const NamesOnNpmHere = fn({ owner: "trame", implements: [NpmNames], deps: { names: OurNamesOnNpm }, body: ({ names }) => names, serves: [RunsElsewhere] })

/**
 * The company's names on npm, chosen
 * Where the project's commands run, its packages are called on npm as the company decides.
 */
export const NamesChosen = binding({ owner: "trame", chooses: [NamesOnNpmHere], environments: [Local], follows: [Strategy] })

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
  serves: [RunsElsewhere],
  adopts: [CommandsTakenWhole, DocumentsTakenWhole, PublishedTakenWhole],
  appliedBy: [CommandsTaken, PageTaken, NamesChosen, PublishedTaken],
})
