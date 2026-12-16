/** npm · The registry */

import { code } from "#trame/kernel"
import { port } from "#trame/kinds/port"
import { standard } from "#trame/kinds/standard"
import { decision } from "#trame/kinds/decision"
import { implementation } from "#trame/kinds/implementation"
import { adr } from "#trame/kinds/adr"
import { OriginSources, PackageOrigins } from "#std/tooling"
import { NodeCli, NodeEncodings, NpmManifest } from "#std/system"
import { JsonFormatting } from "#std/text"
import { ReachedFromNpm } from "./product"

// Where a package comes from is std's port PackageSources, each origin an add-on of its extension point OriginSources
// (std 0.50.0): by its path, from the registry of the machine, and from npm's, whose source this library offers. A
// project says how each package of Trame it knows is called on npm (its settings, NpmNames): one it does not name is
// never published there nor looked for, so a company's people stay its own. The source asks npm's command line
// through a port: npm itself on a machine, what a scenario says in memory.

/** How a project's packages are called on npm, and where they come from. */
export interface NamesOnNpm {
  /** The name each package of Trame the project knows is published under, by its name in the graph; none for one kept off npm. */
  readonly names: Readonly<Record<string, string>>
  /** How a generation of the language is numbered on npm: its number between these (0.171.0 for g171, say). */
  readonly generations: { readonly before: string; readonly after: string }
  /** The repository the packages come from, as npm records it: what it checks a version published with provenance against. */
  readonly repository: string
}

/**
 * The names on npm
 * How the packages of Trame a project knows are called on npm, how a generation is numbered there, and the repository
 * they come from: the project's own decision, answered by a function of its own.
 */
export const NpmNames = port<NamesOnNpm>({ owner: "trame", declaredEffects: [] })

/** What npm's command line is asked. */
export interface NpmCommandLine {
  /** The versions of a package npm's registry holds; none when it holds no such package. */
  versions(name: string): readonly string[]
  /** A version installed under a directory, with the packages it runs with, never those it is read with: where it lies. */
  install(name: string, version: string, under: string): string
  /** Publishes the files of a directory its manifest names, with that manifest: the version, as npm calls it. */
  publish(from: string, manifest: Readonly<Record<string, unknown>>): string
}

/**
 * npm's command line
 * What the library asks of npm: the versions its registry holds, a version installed, a version published. On a
 * machine, npm itself, with the identity it is given there: a person's login, a workflow's for trusted publishing.
 */
export const NpmCli = port<NpmCommandLine>({
  owner: "trame",
  declaredEffects: { versions: ["process"], install: ["process", "read", "write"], publish: ["process", "read", "write"] },
})

/**
 * npm's command line and manifest
 * The commands npm's command line is given, and the fields of a manifest npm reads when it publishes a package.
 */
export const NpmWords = standard({
  owner: "trame",
  serves: [ReachedFromNpm],
  source: "npm documentation: npm view, npm install (--prefix, --no-save, --legacy-peer-deps, --ignore-scripts), npm publish (--access); package.json (name, version, files, repository, peerDependencies); node-semver ranges",
  url: "https://docs.npmjs.com/cli/commands",
  constants: {
    program: { value: "npm", meaning: "npm's command line" },
    view: { value: "view", meaning: "What the registry says of a package" },
    versions: { value: "versions", meaning: "Its versions, the field npm view gives" },
    json: { value: "--json", meaning: "What npm view gives, written as JSON" },
    install: { value: "install", meaning: "Installs a package" },
    prefix: { value: "--prefix", meaning: "Where it installs: the packages go in node_modules under it" },
    noSave: { value: "--no-save", meaning: "Without writing a manifest" },
    peers: { value: "--legacy-peer-deps", meaning: "Without the packages it is read with (its peers), which the project installs" },
    scripts: { value: "--ignore-scripts", meaning: "Without running the scripts a package declares" },
    publish: { value: "publish", meaning: "Publishes the package of the directory it runs in" },
    access: { value: "--access", meaning: "Who may install what is published" },
    everyone: { value: "public", meaning: "Anyone: a package of a scope is private unless published so" },
    modules: { value: "node_modules", meaning: "Where npm installs packages, under a prefix" },
    at: { value: "@", meaning: "Between a package and its version" },
    manifest: { value: "package.json", meaning: "The manifest of a package, at its root" },
    name: { value: "name", meaning: "The manifest's name of the package" },
    version: { value: "version", meaning: "Its version" },
    files: { value: "files", meaning: "What the package holds besides its manifest" },
    repository: { value: "repository", meaning: "Where its code comes from: what provenance is checked against" },
    kind: { value: "type", meaning: "In the repository's field: what kind of repository it is" },
    git: { value: "git", meaning: "A repository of Git" },
    url: { value: "url", meaning: "In the repository's field: where it is" },
    peerDependencies: { value: "peerDependencies", meaning: "The packages it is read with, which the project that installs it installs" },
    least: { value: ">=", meaning: "Before a version: that one or any after it" },
  },
})

/**
 * Where npm's versions go
 * A version installed lies under the project's directory of links, as the other origins place theirs, one directory per
 * package and version; a version published leaves from a directory made for it and removed after. What a package
 * holds is its sources: its documents name who decides, and the repository's site serves them.
 */
export const NpmPlace = decision<{ directory: string; staging: string; carries: readonly string[] }>({
  owner: "trame",
  value: { directory: "npm", staging: "trame-npm-", carries: ["src"] },
  rejected: {
    "The project's node_modules": "npm owns it: installing the project's packages would take a version of Trame away",
    "Its documents too": "they name the people who decide what each node says, and the repository's site serves them",
  },
})

/**
 * Packages from npm
 * The source of the origin npm: the versions npm's registry holds of a package the project names there, a version
 * installed under the project's directory of links with what it runs with, a version published with a manifest written
 * from its graph: its name on npm, its sources, the packages it is read with from the least version its graph names.
 */
export const NpmRegistry = implementation({
  owner: "trame",
  implements: [OriginSources],
  deps: { cli: NpmCli, names: NpmNames, place: NpmPlace, origins: PackageOrigins, words: NpmWords, manifest: NpmManifest },
  body: code.file("./code/npm-registry.ts"),
})

/**
 * npm on the machine
 * npm's command line, run by Node: what npm view gives read as JSON (nothing, for a package npm does not know); a
 * version installed once, without its peers nor its scripts; a version published from a copy of its directory with its
 * manifest, the copy removed after, npm writing on the terminal (it may ask the person a second factor).
 */
export const NpmOnTheMachine = implementation({
  owner: "trame",
  implements: [NpmCli],
  deps: { words: NpmWords, place: NpmPlace, node: NodeCli, encodings: NodeEncodings, json: JsonFormatting },
  body: code.file("./code/npm-on-the-machine.ts"),
})

/**
 * npm, a source among the others
 * A package of Trame reached from npm is one more origin of std's PackageSources: its source answers OriginSources as
 * the path and the registry of the machine do, and asks npm through a port of its own.
 */
export const NpmAnOrigin = adr({
  owner: "trame",
  context: "A project outside Trame's repository has none of its paths, and no registry of the machine holds what it never published: it installs Trame from npm's registry, where each version must be published once.",
  consequences: "The source of the origin npm is an add-on of std's OriginSources (NpmRegistry), chosen beside the others; it asks npm's command line through NpmCli, npm itself on a machine. A project names its packages on npm (NpmNames): what it does not name never leaves it.",
  rejected: {
    "npm's command line in the source": "the source would touch the machine, and no scenario could play it",
    "Every package of the project on npm": "a company's people and what it keeps for itself would leave with its libraries",
  },
  serves: [ReachedFromNpm],
  appliedBy: [NpmRegistry, NpmCli, NpmNames],
})
