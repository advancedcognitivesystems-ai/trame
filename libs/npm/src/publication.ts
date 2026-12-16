/** npm · Publication */

import { code } from "#trame/kernel"
import { component } from "#trame/kinds/component"
import { entryPoint, command } from "#trame/kinds/entry-point"
import { catalog } from "#trame/kinds/catalog"
import { binding } from "#trame/kinds/binding"
import { adr } from "#trame/kinds/adr"
import { OriginSources, PackageOrigins, ProgramCommands } from "#std/tooling"
import { TheProject } from "#std/engine"
import { Anyone } from "#std/access"
import { ExitStatus, Posix } from "#std/system"
import { SemanticVersioning } from "#std/measures"
import { Counts, Sequences, Texts, ValueTypes } from "#std/algebra"
import { Command } from "#std/patterns"
import { NpmNames, NpmRegistry, NpmOnTheMachine } from "./registry"
import { ReachedFromNpm } from "./product"
import { WordsLanguage } from "./words"

// A project of the repository publishes on npm the newest version it froze, once: on a person's machine the first
// time, with their login (npm attaches a publisher of trust only to a package it holds), then from GitHub Actions at
// each push on main, by trusted publishing. What it publishes says the packages of Trame it is read with, from the
// least version its graph names, and those its code runs with.

/**
 * The library's commands
 * The component whose entry points are the commands the library offers. It names no environment: a project assembles it
 * where its choice holds, in the engine's process.
 */
export const NpmPublication = component({
  owner: "trame",
  language: "typescript",
  deps: { exposure: ProgramCommands },
})

/**
 * What the publication says
 */
export const PublicationWords = catalog({
  owner: "trame",
  language: WordsLanguage,
  messages: () => ({
    /** No source of the origin npm is chosen where the command runs. */
    noSource: () => "npm-publish: no source of the origin npm is chosen here: a binding takes libs/npm's NpmRegistry",
    /** The project froze no version. */
    noVersion: () => "npm-publish: the project froze no version: trame release freezes one",
    /** The project does not publish itself on npm. */
    notNamed: (name: string) => `npm-publish: ${name} is not published on npm (the project names it nowhere there)`,
    /** npm holds no version of the package, and the first is a person's to publish. */
    firstByAPerson: (name: string) => `npm-publish: npm holds no version of ${name} yet: a person publishes its first, from a machine (trame npm-publish --first), then attaches this repository's workflow as its publisher of trust`,
    /** The newest version is on npm already. */
    held: (name: string, version: string) => `npm-publish: ${name} ${version} is on npm already`,
    /** A version published. */
    published: (name: string, version: string, where: string) => `npm-publish: ${name} ${version} published as ${where}`,
  }),
})

/**
 * Published on npm
 * trame npm-publish: the newest version the project at hand froze, published on npm unless npm holds it, with what it is
 * read with (the packages of Trame its graph references, the language by its generation) and what its code runs with
 * (the packages that join nothing). A project npm does not name, or that froze nothing, publishes nothing; a package npm
 * holds no version of is published only when the line says it is the first (--first): npm attaches a publisher of trust
 * only to a package it holds, so a person publishes the first, from a machine.
 */
export const PublishOnNpm = entryPoint({
  owner: "trame",
  in: NpmPublication, for: Anyone,
  serves: [ReachedFromNpm],
  trigger: command("npm-publish", {
    help: "Publishes on npm the newest version the project froze, unless npm holds it",
    options: [{ name: "first", meaning: "the package's first version, which npm holds none of yet: only a person publishes it, from a machine" }],
  }),
  deps: {
    project: TheProject, sources: OriginSources, origins: PackageOrigins, names: NpmNames, say: PublicationWords, exit: ExitStatus,
    posix: Posix, versions: SemanticVersioning, values: ValueTypes, counts: Counts, sequences: Sequences, texts: Texts,
  },
  body: code.file("./code/publish-on-npm.ts"),
})

/**
 * Published on npm, from a machine
 * The command, with npm's source of the packages: a project takes it where its commands run, with npm's command line
 * there (NpmOnTheMachine) and a function of its own that names its packages on npm.
 */
export const PublishedFromAMachine = binding({
  owner: "trame",
  chooses: [PublishOnNpm, NpmRegistry, NpmOnTheMachine],
  follows: [Command],
  serves: [ReachedFromNpm],
  context: "Each project publishes its own versions: the command reads the project at hand, and asks npm through the source of its origin, npm itself on a machine.",
  consequences: "A project takes it where its commands run, beside libs/commands' CommandsOnAMachine (the engine's project, the commands in the engine's process), and chooses there a function of its own that names its packages on npm.",
  rejected: { "The choices written by each project": "the same list everywhere, copied, to keep in step with the library by hand" },
})

/**
 * Published from a machine, taken whole
 * A project takes the command with npm's source and npm's command line, as the library composes them.
 */
export const PublishedTakenWhole = adr({
  owner: "trame",
  context: "Every project that publishes on npm chooses the same command and the same realizations for it: written in each, the list would be copied.",
  consequences: "A project takes PublishedFromAMachine by a choice of its own and adopts this decision; a project's names on npm stay its own.",
  rejected: { "The choices written by each project": "the same list everywhere, copied, to keep in step with the library by hand" },
  serves: [ReachedFromNpm],
  appliedBy: [PublishedFromAMachine],
})
