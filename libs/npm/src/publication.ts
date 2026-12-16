/** npm · Publication */

import { code } from "#trame/kernel"
import { component } from "#trame/kinds/component"
import { entryPoint, command } from "#trame/kinds/entry-point"
import { catalog } from "#trame/kinds/catalog"
import { binding } from "#trame/kinds/binding"
import { adr } from "#trame/kinds/adr"
import { repeal } from "#trame/kinds/repeal"
import { port } from "#trame/kinds/port"
import { fn } from "#trame/kinds/function"
import { OriginSources, PackageOrigins, ProgramCommands, type PackagePublished } from "#std/tooling"
import { TheProject } from "#std/engine"
import { Anyone } from "#std/access"
import { ExitStatus, Posix } from "#std/system"
import { SemanticVersioning } from "#std/measures"
import { Counts, Sequences, Texts, ValueTypes } from "#std/algebra"
import { Command } from "#std/patterns"
import { NpmNames, NpmRegistry, NpmOnTheMachine, NpmPlacement, NamesOfTrame } from "./registry"
import { ReachedFromNpm } from "./product"
import { WordsLanguage } from "./words"

// A project of the repository publishes on npm the newest version it froze, once: on a person's machine the first
// time, with their login (npm attaches a publisher of trust only to a package it holds), then from GitHub Actions at
// each push on main, by trusted publishing. What a version publishes is the project's way of freezing its versions
// (since 0.2.0): a library's release, its sources, read with the packages of Trame its graph references and run with
// those that join nothing; the language's generation, its program and what it runs with.

/** What a version publishes, besides its name and its number: where it leaves from, and what its manifest says. */
export type VersionPublished = Omit<PackagePublished, "name" | "version">

/** How a project's frozen versions are published. */
export interface VersionsFrozen {
  /** The versions the project froze, as a reference to its package names them: a library's releases, the language's generations by their number. */
  frozen(): Promise<readonly string[]>
  /** What the version, frozen, publishes: a directory made for it if need be. */
  published(version: string): Promise<VersionPublished>
}

/**
 * The versions a project froze
 * Which versions a project froze, and what each publishes, depend on how the project freezes them: a library releases
 * its sources, the language's home its generations (since 0.2.0).
 */
export const FrozenVersions = port<VersionsFrozen>({ owner: "trame", declaredEffects: { frozen: ["read", "asynchronous"], published: ["read", "write", "asynchronous"] } })

/**
 * A library's releases
 * The versions a library froze are its records of releases; one leaves from where the release froze it, holding its
 * sources, each module offered by its path under them; it is read with the packages of Trame the library's graph
 * references, and runs with those that join nothing (Playwright, say), each at the version its graph names.
 */
export const ReleasesOfALibrary = fn({
  owner: "trame", implements: [FrozenVersions], serves: [ReachedFromNpm],
  deps: { project: TheProject, placement: NpmPlacement, posix: Posix, values: ValueTypes },
  body: code.file<typeof import("./code/releases-of-a-library").default>("./code/releases-of-a-library.ts"),
})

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
 * trame npm-publish: the newest version the project at hand froze, published on npm unless npm holds it, as the
 * project's way of freezing versions says (a library's release, the language's generation). A project npm does not name,
 * or that froze nothing, publishes nothing; a package npm holds no version of is published only when the line says it
 * is the first (--first): npm attaches a publisher of trust only to a package it holds, so a person publishes the
 * first, from a machine.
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
    project: TheProject, sources: OriginSources, origins: PackageOrigins, names: NpmNames, frozen: FrozenVersions, say: PublicationWords,
    exit: ExitStatus, posix: Posix, versions: SemanticVersioning, counts: Counts, sequences: Sequences, texts: Texts,
  },
  body: code.file("./code/publish-on-npm.ts"),
})

/**
 * Published on npm, from a machine
 * The command, with npm's source of the packages: a project takes it where its commands run, with npm's command line
 * there (NpmOnTheMachine), Trame's names on npm and a library's releases (since 0.2.0).
 */
export const PublishedFromAMachine = binding({
  owner: "trame",
  chooses: [PublishOnNpm, NpmRegistry, NpmOnTheMachine, NamesOfTrame, ReleasesOfALibrary],
  follows: [Command],
  serves: [ReachedFromNpm],
  context: "Each project publishes its own versions: the command reads the project at hand, and asks npm through the source of its origin, npm itself on a machine.",
  consequences: "A project takes it where its commands run, beside libs/commands' CommandsOnAMachine (the engine's project, the commands in the engine's process): a library publishes its releases under Trame's names on npm.",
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
  appliedBy: [],
})

/**
 * Published from a machine, taken whole, under Trame's names
 * A project takes the command with npm's source, npm's command line, Trame's names on npm and a library's releases, as
 * the library composes them (since 0.2.0).
 */
export const PublishedUnderTrameNames = adr({
  owner: "trame",
  context: "Every project of Trame that publishes on npm chooses the same command, the same realizations and the same names: written in each, the list would be copied, and the names kept where no engine installed from npm reads them.",
  consequences: "A project takes PublishedFromAMachine by a choice of its own and adopts this decision: it publishes its releases under the names of libs/npm's catalog, TrameOnNpm.",
  rejected: {
    "The choices written by each project": "the same list everywhere, copied, to keep in step with the library by hand",
    "Names of its own, answered by a function of its own": "they came from the company's catalog of its people, never published: an engine installed from npm could not read them",
  },
  serves: [ReachedFromNpm],
  appliedBy: [PublishedFromAMachine],
})

/**
 * Taken whole, under Trame's names
 * The names a project publishes under are Trame's, chosen with the command (libs/npm 0.2.0).
 */
export const PublishedTakenWholeRepealed = repeal(PublishedTakenWhole, {
  owner: "trame",
  why: "A project's names on npm are no longer its own: the composition chooses Trame's, published with libs/npm (PublishedUnderTrameNames)",
})
