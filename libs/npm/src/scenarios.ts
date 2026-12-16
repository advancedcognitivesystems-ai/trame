/** npm · Scenarios */

import { environment } from "#trame/kinds/environment"
import { binding } from "#trame/kinds/binding"
import { decision } from "#trame/kinds/decision"
import { catalog } from "#trame/kinds/catalog"
import { scenario, decides } from "#trame/kinds/scenario"
import { adr } from "#trame/kinds/adr"
import { fn } from "#trame/kinds/function"
import { port } from "#trame/kinds/port"
import { PackageOrigins, OriginSources } from "#std/tooling"
import { ProjectOfTheScenario, ProjectCompiledHere, type ProjectChosen } from "#std/engine"
import { ExitStatus, NpmManifest } from "#std/system"
import { Counts } from "#std/algebra"
import { Strategy, Adapter, Plugin } from "#std/patterns"
import { NpmCli, NpmNames, NpmRegistry, NpmWords, type NamesOnNpm } from "./registry"
import { PublishOnNpm } from "./publication"
import { ReachedFromNpm } from "./product"
import { WordsLanguage } from "./words"

// What the library offers is played here: npm's source over npm's command line kept in memory, where a scenario says
// which versions npm holds and reads what was installed and published; the command played on a real graph, a small
// project of the library's own compiled by the engine that plays the scenarios (std's ProjectCompiledHere). npm itself
// answers only on the network, with a person's or a workflow's identity: the projects that publish prove it there.

/**
 * Test
 * Where the library's scenarios run, and its build evaluates.
 */
export const Test = environment({ owner: "trame", evaluates: true })

/** What a scenario does with npm's command line in memory. */
export interface NpmScript {
  /** npm's registry holds these versions of a package from now on. */
  holds(name: string, versions: readonly string[]): void
  /** What was installed, in order: the package, its version, where. */
  installed(): readonly { readonly name: string; readonly version: string; readonly under: string }[]
  /** What was published, in order: the directory, and the manifest beside it. */
  published(): readonly { readonly from: string; readonly manifest: Readonly<Record<string, unknown>> }[]
}

/** npm's command line, as a scenario keeps it. */
export const NpmKept = port<NpmScript>({ owner: "trame", declaredEffects: { holds: [], installed: [], published: [] } })

/**
 * npm in memory
 * npm's registry holds what a scenario says; a version installed lies where it is asked to, a version published is
 * held from then on, under the name its manifest gives.
 */
export const NpmInMemory = fn({
  owner: "trame", implements: [NpmCli, NpmKept], serves: [ReachedFromNpm],
  deps: { words: NpmWords },
  body: ({ words }) => {
    const held = new Map<string, readonly string[]>()
    const installs: { name: string; version: string; under: string }[] = []
    const publications: { from: string; manifest: Readonly<Record<string, unknown>> }[] = []
    return {
      versions: (name: string) => held.get(name) ?? [],
      install: (name: string, version: string, under: string) => {
        installs.push({ name, version, under })
        return under
      },
      publish: (from: string, manifest: Readonly<Record<string, unknown>>) => {
        publications.push({ from, manifest })
        const [called, version] = [String(manifest[words.name]), String(manifest[words.version])]
        held.set(called, [...(held.get(called) ?? []), version])
        return [called, version].join(words.at)
      },
      holds: (name: string, versions: readonly string[]) => void held.set(name, versions),
      installed: () => installs,
      published: () => publications,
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
    names: { trame: "@acme/trame", std: "@acme/trame-std", released: "@acme/released" },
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
  owner: "trame", chooses: [NpmInMemory, NamesOfTheScenarios], environments: [Test], follows: [Strategy], serves: [ReachedFromNpm],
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
 * What the scenarios use
 * The packages, versions and places the scenarios play the source with.
 */
export const ScenarioPackages = decision<{
  project: string; under: string; held: readonly string[]; version: string; from: string; generation: string
  peers: Readonly<Record<string, string>>; dependencies: Readonly<Record<string, string>>
}>({
  owner: "trame",
  value: {
    project: "/projects/released", under: ".trame", held: ["0.1.0", "0.2.0"], version: "0.2.0", from: "/projects/released/releases/0.2.0",
    generation: "0.171.0", peers: { trame: "0.171.0", std: "0.52.0", team: "0.2.0" }, dependencies: { playwright: "1.63.0" },
  },
})

/**
 * What the scenarios check
 */
export const NpmChecks = catalog({
  owner: "trame",
  language: WordsLanguage,
  messages: () => ({
    versionsNamed: () => "The versions npm holds of a package the project names there are read under its name on npm",
    versionsUnnamed: () => "A package the project names nowhere on npm is not looked for there",
    installedUnder: () => "A version is installed under the project's directory of links, in a directory of its package and version",
    placedRelative: () => "Where it lies is given from the project's root",
    placeWithoutVersion: () => "A package wanted at no version is not placed from npm",
    manifestNamed: () => "A version is published under its name on npm, with its sources",
    peersOnNpm: () => "What it is read with is the packages the project names on npm, each from the least version given",
    dependenciesKept: () => "What its code runs with is kept at its versions",
    nothingGiven: () => "A version published with nothing to be read with nor run with says nothing of either",
    unnamedRefused: () => "A package the project names nowhere on npm is never published there",
    firstLeft: () => "A package npm holds no version of is not published unless the line says it is the first",
    newestPublished: () => "The newest version the project froze is published, with the language by its generation and what its code runs with",
    heldLeft: () => "A version npm holds is not published again",
    unnamedLeft: () => "A project npm does not name publishes nothing",
  }),
})

/**
 * npm's source answers for the project's names
 * The versions npm holds, read under the names the project gives; a version installed under the project's directory of
 * links; a version published with what it is read with (only what the project names on npm) and what it runs with.
 */
export const SourceAnswersForTheNames = scenario({
  owner: "trame",
  verifies: [NpmRegistry],
  env: Test,
  deps: {
    sources: OriginSources, origins: PackageOrigins, kept: NpmKept, names: ScenarioNames, packages: ScenarioPackages, words: NpmWords, manifest: NpmManifest,
    counts: Counts, say: NpmChecks,
  },
  body: ({ sources, origins: [, , npm], kept, names, packages, words, manifest, counts, say }) => async (check) => {
    const source = sources.find((s) => s.origin === npm)
    const given = Object.keys(packages.peers)
    const named = { name: String(given.find((p) => names.names[p] !== undefined)), called: String(given.map((p) => names.names[p]).find((c) => c !== undefined)) }
    const unnamed = String(given.find((p) => names.names[p] === undefined))
    kept.holds(named.called, packages.held)
    check(say.versionsNamed(), source?.versions({ project: packages.project, under: packages.under, name: named.name }).join() === packages.held.join())
    check(say.versionsUnnamed(), counts.isEmpty(source?.versions({ project: packages.project, under: packages.under, name: unnamed }) ?? []))
    const placed = source?.place({ project: packages.project, under: packages.under, name: named.name, version: packages.version })
    const [installed] = kept.installed()
    check(say.installedUnder(), installed?.name === named.called && installed.under.startsWith(packages.project) && installed.under.endsWith(packages.version))
    check(say.placedRelative(), placed !== undefined && !placed.startsWith(packages.project) && placed.endsWith(packages.version))
    let refused = false
    try {
      source?.place({ project: packages.project, under: packages.under, name: named.name })
    } catch {
      refused = true
    }
    check(say.placeWithoutVersion(), refused)
    source?.publish({ name: named.name, version: packages.version, from: packages.from, peers: packages.peers, dependencies: packages.dependencies })
    source?.publish({ name: named.name, version: packages.version, from: packages.from })
    const [full, bare] = kept.published()
    const peersOf = (m: Readonly<Record<string, unknown>> | undefined) => (m?.[words.peerDependencies] ?? {}) as Readonly<Record<string, string>>
    const runsWith = (m: Readonly<Record<string, unknown>> | undefined) => (m?.[manifest.dependencies] ?? {}) as Readonly<Record<string, string>>
    check(say.manifestNamed(), full?.manifest[words.name] === named.called && full.from === packages.from)
    check(say.peersOnNpm(), Object.keys(peersOf(full?.manifest)).length === given.filter((p) => names.names[p] !== undefined).length
      && peersOf(full?.manifest)[named.called] === words.least + packages.peers[named.name])
    check(say.dependenciesKept(), JSON.stringify(runsWith(full?.manifest)) === JSON.stringify(packages.dependencies))
    check(say.nothingGiven(), counts.isEmpty(Object.keys(peersOf(bare?.manifest))) && counts.isEmpty(Object.keys(runsWith(bare?.manifest))))
    let unpublished = false
    try {
      source?.publish({ name: unnamed, version: packages.version, from: packages.from })
    } catch {
      unpublished = true
    }
    check(say.unnamedRefused(), unpublished)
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
    check(say.firstLeft(), unasked.status === exit.success && counts.isEmpty(kept.published()))
    const first = await publish({ params: {}, body: { args: [], options: { first: true } } })
    const [published] = kept.published()
    const peers = (published?.manifest[words.peerDependencies] ?? {}) as Readonly<Record<string, string>>
    const language = Object.entries(names.names).find(([, called]) => peers[called] === words.least + packages.generation)
    check(say.newestPublished(), first.status === exit.success && published?.manifest[words.version] === packages.version && language !== undefined
      && JSON.stringify(published.manifest[manifest.dependencies]) === JSON.stringify(packages.dependencies))
    const again = await publish({ params: {}, body: { args: [] } })
    check(say.heldLeft(), again.status === exit.success && kept.published().length === counts.one)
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
  given: [decides(ScenarioNames, { names: {}, generations: { before: "0.", after: ".0" }, repository: "https://github.com/acme/trame" })],
  deps: { publish: PublishOnNpm, kept: NpmKept, exit: ExitStatus, counts: Counts, say: NpmChecks },
  body: ({ publish, kept, exit, counts, say }) => async (check) => {
    const run = await publish({ params: {}, body: { args: [] } })
    check(say.unnamedLeft(), run.status === exit.success && counts.isEmpty(kept.published()))
  },
})
