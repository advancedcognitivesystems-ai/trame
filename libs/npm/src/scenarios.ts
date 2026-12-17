/** npm · Scenarios */

import { environment } from "#trame/kinds/environment"
import { binding } from "#trame/kinds/binding"
import { decision } from "#trame/kinds/decision"
import { catalog } from "#trame/kinds/catalog"
import { scenario, decides } from "#trame/kinds/scenario"
import { adr } from "#trame/kinds/adr"
import { fn } from "#trame/kinds/function"
import { port } from "#trame/kinds/port"
import { PackageOrigins, OriginSources, FilesInMemory, ProgramRunsInMemory, ProgramRunsKept } from "#std/tooling"
import { PropagationSettings, type Propagation } from "#std/commands"
import { ProjectOfTheScenario, ProjectCompiledHere, type ProjectChosen } from "#std/engine"
import { ExitStatus, NpmManifest, NodeModuleSpecifiers, Posix } from "#std/system"
import { Counts, Sequences } from "#std/algebra"
import { Strategy, Adapter, Plugin } from "#std/patterns"
import { NpmCli, NpmNames, NpmRegistry, NpmWords, NpmPackaging, type NamesOnNpm } from "./registry"
import { PublishOnNpm, PublishAllOnNpm, PublicationWords, PublicationLine, ReleasesOfALibrary } from "./publication"
import { ReachedFromNpm } from "./product"
import { WordsLanguage } from "./words"

// What the library offers is played here: npm's source over npm's command line kept in memory, where a scenario says
// which versions npm holds and reads what was installed and published; the command played on a real graph, a small
// project of the library's own compiled by the engine that plays the scenarios (std's ProjectCompiledHere). npm itself
// answers only on the network, with a person's or a workflow's identity: the projects that publish prove it there. The
// repository's publication runs each project's command as a program kept in memory (std's ProgramRunsInMemory).

/**
 * Test
 * Where the library's scenarios run, and its build evaluates.
 */
export const Test = environment({ owner: "trame", evaluates: true })

/** What a scenario does with npm's command line in memory. */
export interface NpmScript {
  /** npm's registry holds these versions of a package from now on. */
  holds(name: string, versions: readonly string[]): void
  /** A package lies in a directory from now on, as if npm had placed it there. */
  lies(at: string, name: string, version: string): void
  /** What was installed, in order: the package, its version, the project. */
  installs(): readonly { readonly name: string; readonly version: string; readonly project: string }[]
  /** What was published, in order: the directory, and the manifest beside it. */
  published(): readonly { readonly from: string; readonly manifest: Readonly<Record<string, unknown>> }[]
  /** The workflows attached as publishers of trust, in order: the package, the repository, the workflow's file. */
  trusts(): readonly { readonly name: string; readonly repository: string; readonly workflow: string }[]
  /** npm refuses to attach a publisher of trust from now on: the person's npm is too old, or a second factor was not given. */
  refuses(): void
}

/** npm's command line, as a scenario keeps it. */
export const NpmKept = port<NpmScript>({ owner: "trame", declaredEffects: { holds: [], lies: [], installs: [], published: [], trusts: [], refuses: [] } })

/**
 * npm in memory
 * npm's registry holds what a scenario says; a version installed lies in the project's modules, a version published is
 * held from then on, under the name its manifest gives; a directory holds the package placed there; a workflow attached
 * is trusted from then on, unless the scenario said npm refuses.
 */
export const NpmInMemory = fn({
  owner: "trame", implements: [NpmCli, NpmKept], serves: [ReachedFromNpm],
  deps: { words: NpmWords, posix: Posix },
  body: ({ words, posix }) => {
    const held = new Map<string, readonly string[]>()
    const lying = new Map<string, { name: string; version: string }>()
    const installs: { name: string; version: string; project: string }[] = []
    const publications: { from: string; manifest: Readonly<Record<string, unknown>> }[] = []
    const trusts: { name: string; repository: string; workflow: string }[] = []
    const refusing = { now: false }
    return {
      versions: (name: string) => held.get(name) ?? [],
      install: (name: string, version: string, project: string) => {
        const at = [project, words.modules, name].join(posix.slash)
        installs.push({ name, version, project })
        lying.set(at, { name, version })
        return at
      },
      installed: (at: string) => lying.get(at),
      publish: (from: string, manifest: Readonly<Record<string, unknown>>) => {
        publications.push({ from, manifest })
        const [called, version] = [String(manifest[words.name]), String(manifest[words.version])]
        held.set(called, [...(held.get(called) ?? []), version])
        return [called, version].join(words.at)
      },
      trusted: (name: string) => trusts.some((t) => t.name === name),
      trust: (name: string, repository: string, workflow: string) => {
        if (refusing.now) return false
        trusts.push({ name, repository, workflow })
        return true
      },
      holds: (name: string, versions: readonly string[]) => void held.set(name, versions),
      lies: (at: string, name: string, version: string) => void lying.set(at, { name, version }),
      installs: () => installs,
      published: () => publications,
      trusts: () => trusts,
      refuses: () => void (refusing.now = true),
    }
  },
})

/**
 * The names of the scenarios
 * How the scenarios' packages are called on npm: a scope of their own, the small project included, the people kept off.
 */
export const ScenarioNames = decision<NamesOnNpm>({
  owner: "trame",
  value: {
    names: { trame: "@acme/trame", std: "@acme/trame-std", released: "@acme/released", "by-hand": "@acme/by-hand" },
    language: "trame",
    generations: { before: "0.", after: ".0" },
    repository: "https://github.com/acme/trame",
  },
})

/**
 * Names, as the scenarios decide them
 */
export const NamesOfTheScenarios = fn({
  owner: "trame", implements: [NpmNames], serves: [ReachedFromNpm],
  deps: { names: ScenarioNames },
  body: ({ names }) => names,
})

/**
 * The small project
 * The project the command's scenarios compile: a version frozen before, a newest one, the language, std, the people,
 * Playwright.
 */
export const ReleasedProject = decision<ProjectChosen>({ owner: "trame", value: { root: "#npm/samples/released", today: "2026-12-16" } })

/**
 * The small project, chosen
 */
export const TheReleasedProject = fn({
  owner: "trame", implements: [ProjectOfTheScenario], serves: [ReachedFromNpm],
  deps: { released: ReleasedProject },
  body: ({ released }) => released,
})

/**
 * npm, in memory
 * npm answers only on the network, with an identity: the scenarios say what it holds and read what was published.
 */
export const NpmOfTheScenarios = binding({
  owner: "trame", chooses: [NpmInMemory, NamesOfTheScenarios, ReleasesOfALibrary], environments: [Test], follows: [Strategy], serves: [ReachedFromNpm],
  context: "npm answers only on the network, with a person's or a workflow's identity, and what it holds changes with each publication.",
})

/**
 * npm's source, the one origin of the scenarios
 */
export const NpmSourceOfTheScenarios = binding({
  owner: "trame", chooses: [NpmRegistry], environments: [Test], follows: [Plugin], serves: [ReachedFromNpm],
  context: "The scenarios play the source the library offers; the path and the registry of the machine are Trame's.",
})

/**
 * The command, on a real graph
 * The command reads the project the engine compiled: a graph a scenario wrote by hand would check it against what its
 * author thought the engine gives.
 */
export const CompiledByTheEngine = binding({
  owner: "trame", chooses: [ProjectCompiledHere], environments: [Test], follows: [Adapter], serves: [ReachedFromNpm],
  context: "The command reads the project the engine compiled: a graph a scenario wrote by hand would check it against what its author thought the engine gives.",
})

/**
 * Played on the small project
 */
export const PlayedOnTheReleasedProject = binding({
  owner: "trame", chooses: [TheReleasedProject], environments: [Test], follows: [Strategy], serves: [ReachedFromNpm],
  context: "The library's own project is the one being compiled when its scenarios play: they compile another, small and of the library's own.",
})

/**
 * What the scenarios use
 * The packages, versions and places the scenarios play the source with.
 */
export const ScenarioPackages = decision<{
  project: string; under: string
  library: { name: string; held: readonly string[]; version: string; from: string; offers: Readonly<Record<string, string>>; carries: readonly string[] }
  reads: string
  language: {
    name: string; held: readonly string[]; generations: readonly string[]; version: string; onNpm: string; from: string
    offers: Readonly<Record<string, string>>; commands: Readonly<Record<string, string>>
  }
  unnamed: string
  stranger: { at: string; name: string; version: string }
  peers: Readonly<Record<string, string>>; runsWith: Readonly<Record<string, string>>; dependencies: Readonly<Record<string, string>>
  generation: string
  trust: { repository: string; workflow: string; byHand: string }
  repository: Propagation
}>({
  owner: "trame",
  value: {
    project: "/projects/released", under: ".trame",
    library: { name: "released", held: ["0.1.0", "0.2.0"], version: "0.2.0", from: "/projects/released/releases/0.2.0", offers: { "*": "src/*.ts" }, carries: ["src"] },
    reads: "std",
    language: {
      name: "trame", held: ["0.171.0", "0.172.0"], generations: ["171", "172"], version: "172", onNpm: "0.172.0", from: "/projects/trame/generations/g172",
      offers: { kernel: "trame/kernel.ts", "kinds/*": "kinds/*.ts" }, commands: { trame: "trame.mjs" },
    },
    unnamed: "team",
    stranger: { at: "/projects/released/node_modules/left-pad", name: "left-pad", version: "1.3.0" },
    peers: { trame: "171", std: "0.52.0", team: "0.2.0" }, runsWith: { std: "0.53.0" }, dependencies: { playwright: "1.63.0" },
    generation: "0.171.0",
    trust: { repository: "acme/trame", workflow: "released-npm.yml", byHand: "@acme/by-hand" },
    repository: {
      engine: { launcher: "trame.sh", upgrade: "upgrade", ship: "ship", build: "build", by: "--by", today: "TRAME_TODAY" },
      configuration: "trame.json",
      references: ["trame.json"],
      projects: [{ name: "trame", dir: "." }, { name: "released", dir: "libs/released" }, { name: "team", dir: "libs/team" }, { name: "std", dir: "std" }],
    },
  },
})

/**
 * The scenarios' repository
 * The projects of a repository, as the scenarios decide them: the language at the root, two libraries npm names, one it
 * does not (since 0.3.0).
 */
export const RepositoryOfTheScenarios = fn({
  owner: "trame", implements: [PropagationSettings], serves: [ReachedFromNpm],
  deps: { packages: ScenarioPackages },
  body: ({ packages }) => packages.repository,
})

/**
 * The repository's projects, run in memory
 * Each project's command runs as a program the scenario keeps, in a repository whose files are in memory.
 */
export const RepositoryInMemory = binding({
  owner: "trame", chooses: [ProgramRunsInMemory, FilesInMemory, RepositoryOfTheScenarios], environments: [Test], follows: [Strategy], serves: [ReachedFromNpm],
  context: "A program the command runs would publish for real; the repository is the scenarios' own.",
})

/**
 * The repository's programs, in memory
 * The repository's publication runs each project's command as a program the scenario keeps (since 0.3.0).
 */
export const RepositoryRunInMemory = adr({
  owner: "trame",
  context: "trame npm-publish-all runs npm-publish in each project of the repository: run for real, each would publish on npm, with a person's identity.",
  consequences: "The scenarios run the programs in memory (std's ProgramRunsInMemory), in a repository of their own whose projects they decide (RepositoryOfTheScenarios): what ran, in which order and with which words, is read back.",
  rejected: { "The repository's own projects": "each would publish for real, and the scenario would depend on what npm holds" },
  serves: [ReachedFromNpm],
  appliedBy: [RepositoryInMemory],
})

/**
 * How the scenarios run
 * npm in memory, its source as the library offers it, the command on a small project the engine compiles.
 */
export const HowTheScenariosRun = adr({
  owner: "trame",
  context: "npm answers only on the network, with an identity, and what it holds changes; a command proved on a graph written by hand proves only what its author thought.",
  consequences: "The source and the command are played over npm kept in memory; the command reads a small project of the library's own, compiled by the engine. npm itself is proved where a project publishes.",
  rejected: { "npm's registry in the scenarios": "a build would need the network and an identity, and would publish" },
  serves: [ReachedFromNpm],
  appliedBy: [NpmOfTheScenarios, NpmSourceOfTheScenarios, CompiledByTheEngine, PlayedOnTheReleasedProject],
})

/**
 * What the scenarios check
 */
export const NpmChecks = catalog({
  owner: "trame",
  language: WordsLanguage,
  messages: () => ({
    versionsNamed: () => "The versions npm holds of a package the names give are read under its name on npm",
    versionsUnnamed: () => "A package the names give nowhere on npm is not looked for there",
    generationsRead: () => "The language's versions on npm are read back as its generations",
    installedInModules: () => "A version is installed in the project, its modules, and where it lies is given from the project's root",
    languageByGeneration: () => "The language is installed at its generation, as npm numbers it",
    placeWithoutVersion: () => "A package wanted at no version is not placed from npm",
    heldNamed: () => "A directory npm placed holds the package the graph names, the language by its generation",
    strangerNotHeld: () => "A directory holding no package, or one the names do not give, holds nothing the graph names",
    manifestNamed: () => "A version is published under its name on npm, with what it carries",
    peersOnNpm: () => "What it is read with is the packages the names give, each from the least version given, the language by its generation",
    dependenciesKept: () => "What its code runs with is kept at its versions",
    namesResolve: () => "Its modules are offered by name, and the names its files import resolve to itself and to the packages it is read with",
    nothingGiven: () => "A version published with nothing to be read with, run with nor offered says nothing of them",
    unnamedRefused: () => "A package the names give nowhere on npm is never published there",
    engineManifest: () => "An engine is published at its generation, offering the language by name, run with its libraries at their very versions, its launcher a command",
    firstLeft: () => "A package npm holds no version of is not published unless the line says it is the first",
    newestPublished: () => "The newest version the project froze is published, with the language by its generation and what its code runs with",
    heldLeft: () => "A version npm holds is not published again",
    unnamedLeft: () => "A project npm does not name publishes nothing",
    workflowTrusted: () => "Its first version published, the workflow its graph declares to publish it on npm is attached as its publisher of trust, with the repository",
    trustedOnce: () => "A workflow npm trusts already is not attached again",
    trustRefused: () => "A workflow npm refuses to attach fails the command, once the version is published",
    noWorkflowLeft: () => "A project that declares no workflow to publish it has no publisher of trust attached",
    allInOrder: () => "Each project npm names is published in the repository's order, the language last, the others left",
    allFirst: () => "The first time, each project's command is told so",
    allStops: () => "The repository's publication stops at the first project that fails, saying which",
  }),
})

/**
 * npm's source answers for the names
 * The versions npm holds, read under the names given, the language's as generations; a version installed in the
 * project's modules; the package a directory npm placed holds; a version published with what it is read with (only
 * what the names give), runs with and offers by name; an engine with its libraries and its launcher.
 */
export const SourceAnswersForTheNames = scenario({
  owner: "trame",
  verifies: [NpmRegistry],
  env: Test,
  deps: {
    sources: OriginSources, origins: PackageOrigins, kept: NpmKept, names: ScenarioNames, packages: ScenarioPackages, words: NpmWords, packaging: NpmPackaging,
    manifest: NpmManifest, specifiers: NodeModuleSpecifiers, posix: Posix, counts: Counts, say: NpmChecks,
  },
  body: ({ sources, origins: [, , npm], kept, names, packages, words, packaging, manifest, specifiers, posix, counts, say }) => async (check) => {
    const source = sources.find((s) => s.origin === npm)
    const { project, under, library, language, unnamed, stranger, reads } = packages
    const [called, onNpm, read] = [String(names.names[library.name]), String(names.names[language.name]), String(names.names[reads])]
    kept.holds(called, library.held)
    kept.holds(onNpm, language.held)
    check(say.versionsNamed(), source?.versions({ project, under, name: library.name }).join() === library.held.join())
    check(say.versionsUnnamed(), counts.isEmpty(source?.versions({ project, under, name: unnamed }) ?? []))
    check(say.generationsRead(), source?.versions({ project, under, name: language.name }).join() === language.generations.join())
    const placed = source?.place({ project, under, name: library.name, version: library.version })
    source?.place({ project, under, name: language.name, version: language.version })
    const [installed, engine] = kept.installs()
    check(say.installedInModules(), installed?.name === called && installed.project === project && placed !== undefined && !placed.startsWith(project) && placed.endsWith(called))
    check(say.languageByGeneration(), engine?.name === onNpm && engine.version === language.onNpm)
    let refused = false
    try {
      source?.place({ project, under, name: library.name })
    } catch {
      refused = true
    }
    check(say.placeWithoutVersion(), refused)
    const lying = (name: string) => [project, words.modules, name].join(posix.slash)
    const [heldLibrary, heldLanguage] = [source?.holds?.(lying(called)), source?.holds?.(lying(onNpm))]
    check(say.heldNamed(), heldLibrary?.name === library.name && heldLibrary.version === library.version && heldLanguage?.name === language.name && heldLanguage.version === language.version)
    kept.lies(stranger.at, stranger.name, stranger.version)
    check(say.strangerNotHeld(), source?.holds?.(stranger.at) === undefined && source?.holds?.(lying(unnamed)) === undefined)
    source?.publish({ name: library.name, version: library.version, from: library.from, peers: packages.peers, dependencies: packages.dependencies, offers: library.offers, carries: library.carries })
    source?.publish({ name: library.name, version: library.version, from: library.from })
    source?.publish({ name: language.name, version: language.version, from: language.from, runsWith: packages.runsWith, offers: language.offers, commands: language.commands })
    const [full, bare, published] = kept.published()
    const record = (m: Readonly<Record<string, unknown>> | undefined, field: string) => (m?.[field] ?? {}) as Readonly<Record<string, string>>
    const named = Object.keys(packages.peers).filter((p) => names.names[p] !== undefined)
    const pattern = (prefix: string) => [prefix, specifiers.pattern].join(specifiers.separator)
    check(say.manifestNamed(), full?.manifest[words.name] === called && full.from === library.from && JSON.stringify(full.manifest[words.files]) === JSON.stringify(library.carries))
    check(say.peersOnNpm(), Object.keys(record(full?.manifest, words.peerDependencies)).length === named.length
      && record(full?.manifest, words.peerDependencies)[onNpm] === words.least + packages.generation
      && record(full?.manifest, words.peerDependencies)[read] === words.least + packages.peers[reads])
    check(say.dependenciesKept(), JSON.stringify(record(full?.manifest, manifest.dependencies)) === JSON.stringify(packages.dependencies))
    const [[offered, file]] = Object.entries(library.offers)
    check(say.namesResolve(), record(full?.manifest, packaging.exports)[specifiers.current + offered] === specifiers.current + file
      && record(full?.manifest, manifest.imports)[[specifiers.imports + library.name, offered].join(specifiers.separator)] === specifiers.current + file
      && record(full?.manifest, manifest.imports)[specifiers.imports + pattern(language.name)] === pattern(onNpm))
    check(say.nothingGiven(), counts.isEmpty(Object.keys(record(bare?.manifest, words.peerDependencies))) && counts.isEmpty(Object.keys(record(bare?.manifest, manifest.dependencies)))
      && bare?.manifest[packaging.exports] === undefined && bare.manifest[words.files] === undefined && counts.isEmpty(Object.keys(record(bare.manifest, manifest.imports))))
    let unpublished = false
    try {
      source?.publish({ name: unnamed, version: library.version, from: library.from })
    } catch {
      unpublished = true
    }
    check(say.unnamedRefused(), unpublished)
    const [[kernel, kernelFile]] = Object.entries(language.offers)
    check(say.engineManifest(), published?.manifest[words.name] === onNpm
      && published.manifest[words.version] === language.onNpm
      && record(published.manifest, packaging.exports)[specifiers.current + kernel] === specifiers.current + kernelFile
      && record(published.manifest, manifest.imports)[[specifiers.imports + language.name, kernel].join(specifiers.separator)] === specifiers.current + kernelFile
      && record(published.manifest, manifest.imports)[specifiers.imports + pattern(reads)] === pattern(read)
      && record(published.manifest, manifest.dependencies)[read] === packages.runsWith[reads]
      && JSON.stringify(published.manifest[packaging.bin]) === JSON.stringify(language.commands)
      && counts.isEmpty(Object.keys(record(published.manifest, words.peerDependencies))))
  },
})

/**
 * The newest version, published once
 * trame npm-publish, on the small project: nothing while npm holds no version and the line does not say it is the first;
 * then its newest version published with the language by its generation and Playwright at its version; once npm holds
 * it, nothing more.
 */
export const NewestPublishedOnce = scenario({
  owner: "trame",
  verifies: [PublishOnNpm],
  env: Test,
  deps: { publish: PublishOnNpm, kept: NpmKept, names: ScenarioNames, packages: ScenarioPackages, words: NpmWords, manifest: NpmManifest, exit: ExitStatus, counts: Counts, say: NpmChecks },
  body: ({ publish, kept, names, packages, words, manifest, exit, counts, say }) => async (check) => {
    const unasked = await publish({ params: {}, body: { args: [] } })
    check(say.firstLeft(), unasked.status === exit.success && counts.isEmpty(kept.published()) && counts.isEmpty(kept.trusts()))
    const first = await publish({ params: {}, body: { args: [], options: { first: true } } })
    const [published] = kept.published()
    const peers = (published?.manifest[words.peerDependencies] ?? {}) as Readonly<Record<string, string>>
    const language = Object.entries(names.names).find(([, called]) => peers[called] === words.least + packages.generation)
    check(say.newestPublished(), first.status === exit.success && published?.manifest[words.version] === packages.library.version && language !== undefined
      && JSON.stringify(published.manifest[manifest.dependencies]) === JSON.stringify(packages.dependencies))
    const [trusted] = kept.trusts()
    check(say.workflowTrusted(), counts.single(kept.trusts()) && trusted?.name === names.names[packages.library.name]
      && trusted.repository === packages.trust.repository && trusted.workflow === packages.trust.workflow)
    const again = await publish({ params: {}, body: { args: [] } })
    check(say.heldLeft(), again.status === exit.success && kept.published().length === counts.one)
    const firstAgain = await publish({ params: {}, body: { args: [], options: { first: true } } })
    check(say.trustedOnce(), firstAgain.status === exit.success && counts.single(kept.trusts()) && kept.published().length === counts.one)
  },
})

/**
 * A workflow npm refuses to attach
 * npm refuses to attach the workflow (an older npm, no second factor): the version is published, the command fails and
 * says so.
 */
export const TrustRefusedSaid = scenario({
  owner: "trame",
  verifies: [PublishOnNpm],
  env: Test,
  deps: { publish: PublishOnNpm, kept: NpmKept, exit: ExitStatus, counts: Counts, say: NpmChecks },
  body: ({ publish, kept, exit, counts, say }) => async (check) => {
    kept.refuses()
    const run = await publish({ params: {}, body: { args: [], options: { first: true } } })
    check(say.trustRefused(), run.status === exit.failure && counts.single(kept.published()) && counts.isEmpty(kept.trusts()))
  },
})

/**
 * A project published by hand
 * A project that declares no workflow to publish it: its first version is published, no publisher of trust attached.
 */
export const ByHandLeftUntrusted = scenario({
  owner: "trame",
  verifies: [PublishOnNpm],
  env: Test,
  given: [decides(ReleasedProject, { root: "#npm/samples/by-hand", today: "2026-12-16" })],
  deps: { publish: PublishOnNpm, kept: NpmKept, packages: ScenarioPackages, words: NpmWords, exit: ExitStatus, counts: Counts, say: NpmChecks },
  body: ({ publish, kept, packages, words, exit, counts, say }) => async (check) => {
    const run = await publish({ params: {}, body: { args: [], options: { first: true } } })
    const [published] = kept.published()
    check(say.noWorkflowLeft(), run.status === exit.success && published?.manifest[words.name] === packages.trust.byHand && counts.isEmpty(kept.trusts()))
  },
})

/**
 * The repository, published
 * trame npm-publish-all, in a repository of four projects: npm-publish run in each one npm names, the language last,
 * with --first when the line says it; a project that fails stops it there.
 */
export const RepositoryPublished = scenario({
  owner: "trame",
  verifies: [PublishAllOnNpm, ProgramRunsInMemory, RepositoryOfTheScenarios],
  env: Test,
  deps: {
    all: PublishAllOnNpm, runs: ProgramRunsKept, names: ScenarioNames, packages: ScenarioPackages, line: PublicationLine, words: PublicationWords,
    exit: ExitStatus, sequences: Sequences, say: NpmChecks,
  },
  body: ({ all, runs, names, packages, line, words, exit, sequences, say }) => async (check) => {
    const { projects } = packages.repository
    const expected = [...projects.filter((p) => names.names[p.name] !== undefined && p.name !== names.language), ...projects.filter((p) => p.name === names.language)]
    const done = await all({ params: {}, body: { args: [] } })
    const ran = [...runs.runs()]
    check(say.allInOrder(), done.status === exit.success && JSON.stringify(ran.map((r) => r.dir)) === JSON.stringify(expected.map((p) => p.dir))
      && ran.every((r) => JSON.stringify(r.args) === JSON.stringify([line.one])))
    const firstTime = await all({ params: {}, body: { args: [], options: { first: true } } })
    const asked = runs.runs().slice(ran.length)
    check(say.allFirst(), firstTime.status === exit.success && asked.length === expected.length && asked.every((r) => r.args.some((a) => a.endsWith(line.first))))
    const [, failing] = expected
    runs.failIn(String(failing?.dir))
    const before = runs.runs().length
    const stopped = await all({ params: {}, body: { args: [] } })
    const after = runs.runs().slice(before)
    check(say.allStops(), stopped.status === exit.failure && JSON.stringify(stopped.body) === JSON.stringify([words.stoppedAt(String(failing?.name))])
      && sequences.last(after)?.dir === failing?.dir && after.every((r) => r.dir !== sequences.last(expected)?.dir))
  },
})

/**
 * A project npm does not name
 * The same project, in a company that keeps it off npm: nothing is published.
 */
export const UnnamedProjectLeft = scenario({
  owner: "trame",
  verifies: [PublishOnNpm],
  env: Test,
  given: [decides(ScenarioNames, { names: {}, language: "trame", generations: { before: "0.", after: ".0" }, repository: "https://github.com/acme/trame" })],
  deps: { publish: PublishOnNpm, kept: NpmKept, exit: ExitStatus, counts: Counts, say: NpmChecks },
  body: ({ publish, kept, exit, counts, say }) => async (check) => {
    const run = await publish({ params: {}, body: { args: [] } })
    check(say.unnamedLeft(), run.status === exit.success && counts.isEmpty(kept.published()))
  },
})
