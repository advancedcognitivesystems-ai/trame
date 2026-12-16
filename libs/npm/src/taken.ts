/** npm · What it takes */

import { binding } from "#trame/kinds/binding"
import { adr } from "#trame/kinds/adr"
import { environment } from "#trame/kinds/environment"
import { pkg } from "#trame/kinds/package"
import { ReachedFromNpm } from "./product"
import { Test } from "./scenarios"
import { Strategy } from "#std/patterns"
import { AsTheLanguageSays } from "#judgment/hardening"
import { CommandsOnAMachine, CommandsTakenWhole } from "#commands/compositions"
import { ThePageInABrowser, DocumentsTakenWhole } from "#documents/compositions"
import { fn } from "#trame/kinds/function"
import { PublishedFromAMachine } from "#npm/publication"
import { NpmNames } from "#npm/registry"
import { OurNamesOnNpm } from "#team/npm"

/**
 * commands
 * A library the project builds on, at the version the language's home uses.
 */
export const commandsLibrary = pkg({ owner: "trame", packageName: "commands", version: "0.10.0", joins: "library", at: "../commands/releases/0.10.0", serves: [ReachedFromNpm] })

/**
 * documents
 * A library the project builds on, at the version the language's home uses.
 */
export const documentsLibrary = pkg({ owner: "trame", packageName: "documents", version: "0.9.0", joins: "library", at: "../documents/releases/0.9.0", serves: [ReachedFromNpm] })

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
 * Our names on npm, here
 * How the company calls its packages on npm, as its catalog decides (libs/team): what it names nowhere stays its own.
 */
export const NamesOnNpmHere = fn({ owner: "trame", implements: [NpmNames], deps: { names: OurNamesOnNpm }, body: ({ names }) => names, serves: [ReachedFromNpm] })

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
  serves: [ReachedFromNpm],
  adopts: [CommandsTakenWhole, DocumentsTakenWhole],
  appliedBy: [CommandsTaken, PageTaken, NamesChosen, PublishedTaken],
})

/**
 * Judged as the language says
 * Where the library's build evaluates, it raises nothing: each problem as the language judges it.
 */
export const LanguageJudgment = binding({
  owner: "trame", chooses: [AsTheLanguageSays], environments: [Test], follows: [Strategy], serves: [ReachedFromNpm],
  context: "The library raises nothing the language does not: its warnings are points to watch, as in any project that says nothing.",
})

/**
 * The library judges its own build
 * How the library judges itself is part of how it makes its versions, which a version leaves out.
 */
export const JudgedWhereItIsMade = adr({
  owner: "trame",
  context: "A library's warnings are often what its projects decide; how it judges its own build concerns that build, never a project that imports a version of it.",
  consequences: "The library chooses judgment's way AsTheLanguageSays where its build evaluates, beside what else makes its versions.",
  rejected: { "Strict judgment for the library itself": "a library's warnings are often what its projects decide" },
  serves: [ReachedFromNpm],
  appliedBy: [LanguageJudgment],
})
