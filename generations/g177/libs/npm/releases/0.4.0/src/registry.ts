/** npm · The registry */

import { code } from "#trame/kernel"
import { port } from "#trame/kinds/port"
import { standard } from "#trame/kinds/standard"
import { decision } from "#trame/kinds/decision"
import { implementation } from "#trame/kinds/implementation"
import { adr } from "#trame/kinds/adr"
import { repeal } from "#trame/kinds/repeal"
import { fn } from "#trame/kinds/function"
import { amend } from "#trame/kinds/amendment"
import { OriginSources, PackageOrigins } from "#std/tooling"
import { NodeCli, NodeEncodings, NodeModuleSpecifiers, NpmManifest } from "#std/system"
import { JsonFormatting } from "#std/text"
import { Counts, Texts } from "#std/algebra"
import { ReachedFromNpm } from "./product"

// Where a package comes from is std's port PackageSources, each origin an add-on of its extension point OriginSources
// (std 0.50.0): by its path, from the registry of the machine, and from npm's, whose source this library offers. How
// each package of Trame is called on npm is the library's catalog (since 0.2.0), published with it: an engine
// installed from npm installs a project's packages by it. A package it does not name is never published there nor
// looked for, so a company's people stay its own. A version installed is an exact dev dependency of the project, in
// its node_modules, as npm keeps it (since 0.2.0); its manifest says how Node.js resolves the names its files import.
// The source asks npm's command line through a port: npm itself on a machine, what a scenario says in memory.

/** How a project's packages are called on npm, and where they come from. */
export interface NamesOnNpm {
  /** The name each package of Trame the project knows is published under, by its name in the graph; none for one kept off npm. */
  readonly names: Readonly<Record<string, string>>
  /** The language among them, by its name in the graph: its versions are generations (since 0.2.0). */
  readonly language: string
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

/**
 * Trame on npm
 * The language and each library of Trame are published under the company's scope; a generation is numbered before 1.0
 * (0.172.0 for g172), each one able to break what used the one before; the repository they come from is the one npm
 * checks their provenance against. Moved here from the company's catalog of its people (team 0.3.0) with libs/npm
 * 0.2.0: published with the library, so that an engine installed from npm installs a project's packages by it.
 */
export const TrameOnNpm = decision<NamesOnNpm>({
  owner: "ghalaax",
  value: {
    names: {
      trame: "@acs/trame", std: "@acs/trame-std", ci: "@acs/trame-ci", judgment: "@acs/trame-judgment", documents: "@acs/trame-documents",
      commands: "@acs/trame-commands", data: "@acs/trame-data", access: "@acs/trame-access", signatures: "@acs/trame-signatures",
      machine: "@acs/trame-machine", geometry: "@acs/trame-geometry", npm: "@acs/trame-npm",
    },
    language: "trame",
    generations: { before: "0.", after: ".0" },
    repository: "https://github.com/advancedcognitivesystems-ai/trame",
  },
  rejected: {
    "Each package under a scope of its own": "@trame and its kin may be taken; the company's scope says who publishes",
    "The generation as the major (172.0.0)": "it would say each generation is stable, which no generation promises yet",
    "The people of the repository on npm too": "who works on the company's projects is the company's to keep",
    "In the company's catalog of its people (libs/team)": "never published: an engine installed from npm could not name the packages it installs",
  },
})

/**
 * Trame under the scope acsai
 * The scope acs belongs to someone else on npm: the company's packages are published in its organization acsai, which
 * ghalaax created for them on 17 December (libs/npm 0.4.0). No package of Trame was ever published under acs: the
 * amendment has no date, the names it gives are Trame's at every date (an engine assembled at the scenarios' day
 * installs by them too).
 */
export const NamesUnderAcsai = amend(TrameOnNpm, {
  value: {
    names: {
      trame: "@acsai/trame", std: "@acsai/trame-std", ci: "@acsai/trame-ci", judgment: "@acsai/trame-judgment", documents: "@acsai/trame-documents",
      commands: "@acsai/trame-commands", data: "@acsai/trame-data", access: "@acsai/trame-access", signatures: "@acsai/trame-signatures",
      machine: "@acsai/trame-machine", geometry: "@acsai/trame-geometry", npm: "@acsai/trame-npm",
    },
  },
}, {
  owner: "ghalaax",
  why: "the scope @acs is someone else's on npm; ghalaax created the organization @acsai for the company's packages",
})

/**
 * Trame's names
 * The names of the packages of Trame on npm, as the library's catalog says: what a project that publishes Trame's
 * packages, or installs them, calls them.
 */
export const NamesOfTrame = fn({
  owner: "trame", implements: [NpmNames], serves: [ReachedFromNpm],
  deps: { names: TrameOnNpm },
  body: ({ names }) => names,
})

/** A package as its manifest names it. */
export interface NpmPackage {
  readonly name: string
  readonly version: string
}

/** What npm's command line is asked. */
export interface NpmCommandLine {
  /** The versions of a package npm's registry holds; none when it holds no such package. */
  versions(name: string): readonly string[]
  /**
   * A version installed in a project, an exact dev dependency of its manifest, with what it runs with and is read with
   * (since 0.2.0): where it lies. Nothing is installed again when the project holds that version.
   */
  install(name: string, version: string, project: string): string
  /** The package a directory holds, as its manifest names it; nothing where no package is (since 0.2.0). */
  installed(at: string): NpmPackage | undefined
  /** Publishes the files of a directory its manifest names, with that manifest: the version, as npm calls it. */
  publish(from: string, manifest: Readonly<Record<string, unknown>>): string
  /** Whether npm trusts a publisher for a package (since 0.3.0). */
  trusted(name: string): boolean
  /**
   * Attaches a workflow of a repository on GitHub to a package as its publisher of trust, npm asking the person a second
   * factor (since 0.3.0): whether npm attached it.
   */
  trust(name: string, repository: string, workflow: string): boolean
}

/**
 * npm's command line
 * What the library asks of npm: the versions its registry holds, a version installed, a version published. On a
 * machine, npm itself, with the identity it is given there: a person's login, a workflow's for trusted publishing.
 */
export const NpmCli = port<NpmCommandLine>({
  owner: "trame",
  declaredEffects: {
    versions: ["process"], install: ["process", "read", "write"], installed: ["read"], publish: ["process", "read", "write"],
    trusted: ["process"], trust: ["process"],
  },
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
 * npm's dev dependencies and Node's package fields
 * How a version is installed as an exact dev dependency of a project, and the fields of a manifest by which Node.js
 * resolves what a package's files import and what it offers, and npm runs its programs (since 0.2.0).
 */
export const NpmPackaging = standard({
  owner: "trame",
  serves: [ReachedFromNpm],
  source: "npm documentation: npm install (--save-dev, --save-exact); package.json (bin, devDependencies); Node.js documentation, Packages: \"exports\", \"imports\", subpath patterns",
  url: "https://nodejs.org/api/packages.html#subpath-patterns",
  constants: {
    saveDev: { value: "--save-dev", meaning: "Written in the manifest's devDependencies: what the project builds with, not what its product runs with" },
    saveExact: { value: "--save-exact", meaning: "At the very version installed, not a range from it" },
    devDependencies: { value: "devDependencies", meaning: "In a project's manifest: what it builds with, by name, each at its version" },
    exports: { value: "exports", meaning: "What the package offers by name: each subpath, opened by ./, and the file it leads to" },
    bin: { value: "bin", meaning: "The programs the package gives a command to run: each name and its file" },
  },
})

/**
 * npm's publishers of trust
 * How a workflow of GitHub is attached to a package as its publisher of trust, and how npm says whether one is (npm
 * 11.15.0 or later; the package must exist, the person has write access and a second factor).
 */
export const NpmTrust = standard({
  owner: "trame",
  serves: [ReachedFromNpm],
  source: "npm documentation: npm trust (github, list; --file, --repo, --allow-publish, --yes, --json)",
  url: "https://docs.npmjs.com/cli/v11/commands/npm-trust",
  constants: {
    trust: { value: "trust", meaning: "Manages the publishers npm trusts for a package" },
    github: { value: "github", meaning: "A publisher of trust that is a workflow of GitHub Actions" },
    list: { value: "list", meaning: "The publishers npm trusts for a package" },
    file: { value: "--file", meaning: "The workflow's file, in the repository's .github/workflows" },
    repo: { value: "--repo", meaning: "The repository, owner/name" },
    allowPublish: { value: "--allow-publish", meaning: "The workflow may publish the package" },
    yes: { value: "--yes", meaning: "Answers yes to npm's questions" },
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
 * Where npm's versions go, now
 * A version installed is an exact dev dependency of the project, in its node_modules: npm keeps it as the manifest
 * says, checks it against the language the project pins (its peers), and gives the engine's launcher its command (npx
 * trame). A version published leaves from a directory made for it and removed after; a library holds its sources and
 * offers each of its modules by its path under them.
 */
export const NpmPlacement = decision<{ staging: string; library: { carries: readonly string[]; offers: Readonly<Record<string, string>> } }>({
  owner: "trame",
  value: { staging: "trame-npm-", library: { carries: ["src"], offers: { "*": "src/*.ts" } } },
  rejected: {
    "Under the project's directory of links, one directory per version": "the engine would be installed twice, once to run and once for npx, and npm could not check a library against the language the project pins",
    "Its documents too": "they name the people who decide what each node says, and the repository's site serves them",
  },
})

/**
 * Installed in the project's modules
 * The versions from npm move into the project's node_modules, as its dev dependencies (libs/npm 0.2.0).
 */
export const NpmPlaceRepealed = repeal(NpmPlace, {
  owner: "trame",
  why: "Saved as exact dev dependencies, the versions npm installs in a project stay there: the reason it rejected the project's node_modules no longer holds, and a project then pinned the engine twice (NpmPlacement)",
})

/**
 * Packages from npm
 * The source of the origin npm: the versions npm's registry holds of a package the library's names give, a version
 * installed in the project's modules as an exact dev dependency, a version published with a manifest written from its
 * graph: its name on npm, what it carries and offers by name, how its files' names resolve, the packages it is read
 * with from the least version its graph names, those it runs with at theirs; and which package a directory npm placed
 * is. The language's versions are its generations, numbered on npm as the names say.
 */
export const NpmRegistry = implementation({
  owner: "trame",
  implements: [OriginSources],
  deps: {
    cli: NpmCli, names: NpmNames, origins: PackageOrigins, words: NpmWords, packaging: NpmPackaging, manifest: NpmManifest,
    specifiers: NodeModuleSpecifiers, texts: Texts, counts: Counts,
  },
  body: code.file("./code/npm-registry.ts"),
})

/**
 * npm on the machine
 * npm's command line, run by Node: what npm view gives read as JSON (nothing, for a package npm does not know); a
 * version installed in the project, an exact dev dependency, without its scripts, unless its manifest names that version
 * already and the project holds it; the manifest of a directory read as npm wrote it; whether npm trusts a publisher for
 * a package, and a workflow attached as one, npm asking the person a second factor; a version published from a copy of its directory with its manifest, the copy removed after, npm
 * writing on the terminal (it may ask the person a second factor).
 */
export const NpmOnTheMachine = implementation({
  owner: "trame",
  implements: [NpmCli],
  deps: { words: NpmWords, packaging: NpmPackaging, trusting: NpmTrust, place: NpmPlacement, node: NodeCli, encodings: NodeEncodings, json: JsonFormatting },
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

/**
 * In the project's modules
 * The versions npm installs in a project are its exact dev dependencies, in its node_modules (libs/npm 0.2.0).
 */
export const InTheProjectsModules = adr({
  owner: "trame",
  context: "A project outside the repository runs the engine its graph pins, and npx runs the one its manifest names: placed apart from the project's modules, the engine would be installed twice, and npm could not check a library's peers against the language the project pins.",
  consequences: "npm's source installs each version in the project's node_modules as an exact dev dependency (NpmOnTheMachine, as NpmPlacement says); npm keeps it there as the manifest says, and the engine's launcher is the project's command (npx trame). NpmPlace is repealed.",
  rejected: {
    "Under the project's directory of links, one directory per version": "the engine installed twice, and no check of a library's peers",
    "Installed without saving it": "npm takes away, at the next installation, what the manifest does not name",
  },
  serves: [ReachedFromNpm],
  appliedBy: [NpmPlacement, NpmOnTheMachine, NpmPlaceRepealed],
})
