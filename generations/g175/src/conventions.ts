/** Trame · Conventions */

import { decision } from "../kinds/decision"
import { amend } from "../kinds/amendment"
import { standard } from "../kinds/standard"
import { ViewGroup, refines } from "../trame/kernel"
import type { Layout as LayoutType } from "./architecture"
import { Texts } from "#std/algebra"

/**
 * Project layout
 * Where a Trame project keeps its sources, its documents, its outputs; what its files are called.
 */
export const Layout = decision<LayoutType>({
  owner: "trame",
  value: {
    sources: "src", documents: "docs", documentExtension: ".md", output: "out", provision: "provision", evidence: "evidence",
    evidenceExtension: ".json", wordJoint: "-",
    kinds: "kinds", views: "views", configuration: "trame.json", lock: "trame.lock",
    graph: "graph.json", snapshot: "snapshot.json", page: "trame-page.html",
    prelude: "trame", generations: "generations", generation: "g", origin: "ORIGIN.md", engine: "engine.json", differences: "differences.diff",
    languages: "languages", manifest: "package.json", lockfile: "package-lock.json",
    releases: "releases", libraryLinks: ".trame", runs: "runs", readings: "readings", runExtension: ".json", launcher: "trame.sh",
    launcherScript: "trame.mjs",
  },
})

/**
 * The prelude's public API
 * How a body names the prelude's public API (trame/kernel), the only module it may import as a value: a module whose
 * path ends this way, written from wherever the body is. Everything else a body needs, it receives as a parameter; and
 * kinds and views, which may import the prelude, import nothing else in its directory.
 */
export const PreludeApi = decision<{ directory: string; endings: readonly string[] }>({
  owner: "trame",
  value: { directory: "/trame/", endings: ["/trame/kernel", "/trame/kernel.ts", "/trame/kernel.js", "#trame/kernel"] },
})

/**
 * How a project starts
 * What trame init writes: the module that holds the goal the project serves (its name, the kind it declares, the field
 * that names its owner) and the person who started it, an actor (C4: the node it is, the kind, the module of the
 * language that holds what an actor is); the guides for agents it copies from the language's home (this guide, the
 * skill), and the file that points an agent to the guide.
 */
export const ProjectStart = decision<{
  module: string; goal: string; goalKind: string; owner: string; guides: readonly string[]; pointer: string; pointerText: string
  references: string; packageKind: string; packageFacade: string; language: string; library: string
  actor: string; actorKind: string; kernel: string; actorSorts: string
}>({
  owner: "trame",
  value: {
    module: "product", goal: "Purpose", goalKind: "kinds/goal", owner: "owner",
    actor: "Owner", actorKind: "kinds/actor", kernel: "kernel", actorSorts: "ActorSort",
    references: "packages", packageKind: "kinds/package", packageFacade: "pkg", language: "Language", library: "Library",
    guides: ["AGENTS.md", ".claude/skills/trame/SKILL.md"], pointer: "CLAUDE.md", pointerText: "@AGENTS.md",
  },
  rejected: {
    "An empty project": "nothing would say what the project is for, and the first build would have no goal to link anything to",
    "A template project to copy": "a second project to keep in step with the language; what init writes is in the graph",
  },
})

/**
 * What a project takes
 * The compositions every project takes from the libraries (since g139), which trame init writes in a module of its own
 * when the project does not take them: in the environment where its commands run, the commands every project runs
 * (libs/commands'); in its environment of a browser, its page (libs/documents'); with the decisions of the libraries it
 * adopts. The environment is the project's own where it realizes the port named (its commands' exposure, a page's
 * loading), or the one of that name, or a new one so named. The libraries what it takes is written with, which a project
 * that lacks one gets as the language's home uses it. The module's name, the names of the nodes it declares, the kinds
 * they are, each library's node by its reference in the graph that imports it.
 */
export const WhatAProjectTakes = decision<{
  module: string
  libraries: readonly string[]
  places: readonly { environment: string; realizes: string; choice: string; takes: readonly string[] }[]
  decision: string
  adopts: readonly string[]
  kinds: { binding: string; adr: string; environment: string }
}>({
  owner: "trame",
  value: {
    module: "taken",
    libraries: ["std", "documents", "commands"],
    places: [
      { environment: "Local", realizes: "std/tooling.ProgramCommands", choice: "CommandsTaken", takes: ["commands/compositions.CommandsOnAMachine"] },
      { environment: "Browser", realizes: "std/platform.PageLoading", choice: "PageTaken", takes: ["documents/compositions.ThePageInABrowser"] },
    ],
    decision: "TakenFromTheLibraries",
    adopts: ["commands/compositions.CommandsTakenWhole", "documents/compositions.DocumentsTakenWhole"],
    kinds: { binding: "kinds/binding", adr: "kinds/adr", environment: "kinds/environment" },
  },
  rejected: {
    "The choices written by init in full": "the libraries' compositions say them once: a project takes them",
    "The project's environments chosen by hand": "where its commands and its page run, the graph already says: the environment that realizes their exposure",
  },
})

/**
 * The language's names
 * How a project names the language it is written in, as a package (since g87): the prelude's public API and the kinds,
 * each module by a name its import map leads to the generation it pins (#trame/kernel, #trame/kinds/decision). Only the
 * language's own repository reaches them where they are: it is their home.
 */
export const LanguageNames = decision<{ name: string; modules: Readonly<Record<string, string>> }>({
  owner: "trame",
  value: { name: "trame", modules: { kernel: "trame/kernel", "kinds/*": "kinds/*" } },
})

/**
 * The frozen API
 * What an assembled program calls in the prelude (trame/internal.ts, frozen): the value of a node read from its
 * declaration, the body of an inline node, a body as its amendments make it, the data a rule reads, the periods of a
 * graph that changes at known dates and the entry points that answer by the day, the start of the component with its
 * entry points; and what the start gives back.
 */
export const FrozenApi = standard({
  owner: "trame",
  source: "Trame, the prelude (trame/internal.ts: frozen)",
  constants: {
    name: { value: "frozen", meaning: "What the prelude exports for frozen programs" },
    value: { value: "value", meaning: "The value of a node, read from its declaration (a rule)" },
    body: { value: "body", meaning: "The body of a node written inline in its declaration" },
    data: { value: "data", meaning: "Sets the data of a node as in force at the date of the assembly, for the rules that read it" },
    start: { value: "start", meaning: "Starts the component with its dependencies and its entry points" },
    limited: { value: "limited", meaning: "A capability: a realization limited to the methods its consumer uses (since g83)" },
    amended: { value: "amended", meaning: "A body as the amendments in force at the date of the assembly make it, in their order (since g105)" },
    periods: { value: "periods", meaning: "The periods of a program whose graph changes at known dates, each built when it starts, and the one of the day (since g106)" },
    dated: { value: "dated", meaning: "An entry point of such a program: each call answered by the entry of the period of the day (since g106)" },
    title: { value: "title", meaning: "The title of an entry point, given to start" },
    fields: { value: "fields", meaning: "The simple fields of an entry point, which the kind of the component reads" },
    entry: { value: "value", meaning: "What an entry point is, once built" },
    guards: { value: "guards", meaning: "The rules that guard an entry point, built, in the order of its guards (since g154)" },
    address: { value: "address", meaning: "What start gives back when the component answers somewhere" },
    code: { value: "code", meaning: "What start gives back when the component ends with an exit code" },
    leading: { value: "leading", meaning: "The prelude's module that leads the names of packages for a program Node.js runs (since g99)" },
    lead: { value: "lead", meaning: "What that module exports: given where the names lead and the launcher's URL, it leads them" },
  },
})

/**
 * How an amendment is named
 * The name of the node it amends, then this word, then a number from the second one on: LateFeeAmendment,
 * LateFeeAmendment2.
 */
export const AmendmentNaming = decision<{ suffix: string; first: number }>({ owner: "trame", value: { suffix: "Amendment", first: 2 } })

/** The names of Trame's commands: the entry points take them, and bodies receive them through TrameCommands. */
export const commandNames = {
  assemble: "assemble", build: "build", dev: "dev", payload: "payload", export: "export", publish: "publish", run: "run",
  view: "view", snapshot: "snapshot", testKinds: "test-kinds", promotion: "promote", examples: "examples", audit: "audit", manifest: "manifest", release: "release", deliver: "deliver",
  ship: "ship", evidence: "evidence", doctor: "doctor", plan: "plan", amend: "amend", init: "init", registry: "registry", upgrade: "upgrade", help: "help", fallback: "*",
  measure: "measure", install: "install",
} as const

/**
 * Trame's commands
 * How a person calls Trame in a terminal: the program, its commands, its options, the formats a view is written in.
 * A word that names no command goes to the fallback command (in Trame: the name of a view); with no command, or an
 * option first, Trame builds.
 */
export const TrameCommands = standard({
  owner: "trame",
  source: "Trame, its command line (the entry points of commands, in the module commands)",
  constants: {
    program: { value: "trame", meaning: "The name a person types" },
    assemble: { value: commandNames.assemble, meaning: "Assembles a component for an environment" },
    build: { value: commandNames.build, meaning: "Builds the documents of the graph" },
    dev: { value: commandNames.dev, meaning: "Follows the graph live in the page" },
    payload: { value: commandNames.payload, meaning: "Writes the graph compiled at a date, for the page" },
    export: { value: commandNames.export, meaning: "Writes the page, standalone" },
    publish: { value: commandNames.publish, meaning: "Freezes the published declarations in the lock" },
    run: { value: commandNames.run, meaning: "Assembles a component, then runs it" },
    view: { value: commandNames.view, meaning: "Shows a view" },
    snapshot: { value: commandNames.snapshot, meaning: "Takes the snapshot of the graph" },
    testKinds: { value: commandNames.testKinds, meaning: "Tests the laws of the kinds and of the views" },
    examples: { value: commandNames.examples, meaning: "The examples of the syntax elements not met, with what they write; written again with --accept (since g118)" },
    promotion: { value: commandNames.promotion, meaning: "The step the next generation's shipment deploys: the candidate builds, compares, and with --promote becomes the next generation (since g118; trame advance, Trame's own command, runs the whole)" },
    audit: { value: commandNames.audit, meaning: "Asks the registry about the packages of the graph, and keeps its answers as evidence" },
    manifest: { value: commandNames.manifest, meaning: "Writes the packages of the graph, at their versions, and where each library's name leads, into the project's manifest" },
    release: { value: commandNames.release, meaning: "Freezes a version of the project, a library: its graph, its code and its documents" },
    deliver: { value: commandNames.deliver, meaning: "Writes the deliveries of the project: a page a browser opens as it is" },
    ship: { value: commandNames.ship, meaning: "Builds a shipment's artefacts, runs its checks, refuses while an obligation does not hold, deploys it" },
    evidence: { value: commandNames.evidence, meaning: "Records a piece of evidence a person gives: a check made by hand, a review, a deployment" },
    doctor: { value: commandNames.doctor, meaning: "Asks the machine whether it runs Trame: files, trees, programs, a server, the time, the registry" },
    plan: { value: commandNames.plan, meaning: "Says what a build would change against the last one, and writes nothing" },
    amend: { value: commandNames.amend, meaning: "Changes a chosen value by an amendment, said first, then recorded where the project's amendments go" },
    registry: { value: commandNames.registry, meaning: "Publishes to the registry of this machine the generations and the releases frozen in the language's home" },
    upgrade: { value: commandNames.upgrade, meaning: "Moves each package of Trame the project references to the newest version its origin holds, then writes its manifest" },
    init: { value: commandNames.init, meaning: "Starts a project in the current directory: its configuration, its first module, the guide for agents, its manifest" },
    help: { value: commandNames.help, meaning: "Says what may be typed: the commands of the engine, those of the project, the views" },
    measure: { value: commandNames.measure, meaning: "Compiles the project in a process V8 counts from its start, each scenario inside a measure, and prints what the scenarios ran, as JSON: the engine's API starts it for trame coverage (since g158)" },
    fallback: { value: commandNames.fallback, meaning: "The command that receives a word naming no other one: a view, or a command of the project" },
    optionPrefix: { value: "-", meaning: "Opens an option, not a command" },
    at: { value: "--at", meaning: "The date at which the graph is compiled" },
    port: { value: "--port", meaning: "The port trame dev listens on" },
    fragment: { value: "--fragment", meaning: "Writes the page as a fragment, without its document" },
    env: { value: "--env", meaning: "The environment a component is assembled for" },
    all: { value: "--all", meaning: "Every date, not only the one asked" },
    history: { value: "--history", meaning: "With --all, the last days of the project's history too: a version released, evidence given" },
    accept: { value: "--accept", meaning: "The differences an advance shows are wanted" },
    promote: { value: "--promote", meaning: "The candidate becomes the next generation, with what changes" },
    migrate: { value: "--migrate", meaning: "With publish: the published declarations that changed form, not meaning, as the language moved, are published again, with why" },
    by: { value: "--by", meaning: "Who gives the evidence, or writes the amendment: the person it is attributed to" },
    for: { value: "--for", meaning: "For whom: the person of the role the evidence is theirs, given by an agent (--by) a delegation of the role lets act for them (C4)" },
    why: { value: "--why", meaning: "Why an amendment changes the value" },
    from: { value: "--from", meaning: "The day an amendment comes into force" },
    until: { value: "--until", meaning: "The last day an amendment is in force" },
    source: { value: "--source", meaning: "The source that changed a cited value, which the amendment names" },
    subject: { value: "--subject", meaning: "What was reviewed: the key of a row of data" },
    language: { value: "--language", meaning: "The language a row was reviewed in" },
    note: { value: "--note", meaning: "What the evidence says, in words" },
    url: { value: "--url", meaning: "Where to read more, or where an artefact was deployed" },
    dryRun: { value: "--dry-run", meaning: "Builds and checks, records the evidence, but does not deploy" },
    restore: { value: "--restore", meaning: "Given to the launcher: installs, in the pinned generation's folder, the packages it was frozen with" },
    passed: { value: "passed", meaning: "The evidence says yes: the check passed, the review approves, the deployment is done" },
    failed: { value: "failed", meaning: "The evidence says no: the check failed, the review asks for changes" },
    adopted: { value: "adopted", meaning: "The evidence says a library's decisions are adopted as they say now: the owner of the decision that adopts them takes their reasons (since g141)" },
    separator: { value: " ", meaning: "Separates the words of a command, and the names of a list given as one parameter" },
  },
})

/**
 * trame install, on the command line
 * The command that installs the packages a project reads where they lie, which the engine keeps (since g174), beside
 * the command line published before it.
 */
export const InstallCommand = standard({
  owner: "trame",
  source: "Trame, its command line: trame install (since g174)",
  constants: {
    install: { value: commandNames.install, meaning: "Installs, from their lockfiles, the packages the project reads where they lie: the repository's, its libraries', its own" },
  },
})

/**
 * The commands the engine keeps
 * The commands that run before a graph exists or can be read, which the engine answers itself whatever the project
 * says (E3, since g119): starting or repairing a project, asking the machine, saying what may be typed, writing the
 * manifest that lets a graph load; and the measure, which begins counting before the project's code is read (since
 * g158). Every other command is the project's to compose: one it has, chosen from a library or its own, replaces the
 * engine's of the same name; a command named like one of these never runs.
 */
export const KeptCommands = decision<readonly string[]>({
  owner: "trame",
  value: [commandNames.init, commandNames.doctor, commandNames.help, commandNames.manifest, commandNames.measure],
  rejected: {
    "Check, a command that compiles and judges, writing nothing": "plan does it, a command like the others",
    "Every command kept until a library offers it": "a project could not replace a command of the engine, and the passage to commands the projects compose would need a second form of the rule",
    "No command kept": "a project whose graph does not load, or that does not exist yet, could not be repaired, asked about or started",
  },
})

/**
 * Installing a project's packages, kept
 * trame install installs the packages a project reads before its graph can load (a repository just cloned): the engine
 * answers it whatever the project says (since g174).
 */
export const InstallKept = amend(KeptCommands, {
  value: [commandNames.init, commandNames.doctor, commandNames.help, commandNames.manifest, commandNames.measure, commandNames.install],
}, {
  owner: "trame",
  why: "a project whose packages are not installed cannot load its graph, so cannot be asked first: the engine installs them",
})

/**
 * Trame's environment
 * The variables of the environment Trame reads.
 */
export const TrameEnvironment = standard({
  owner: "trame",
  source: "Trame, the variables of the environment it reads",
  constants: {
    today: { value: "TRAME_TODAY", meaning: "The date the engine takes for today (ISO 8601) instead of the clock's: documents that do not change from one day to the next" },
    launcher: { value: "TRAME_LAUNCHER", meaning: "The launcher that started the engine (trame.sh), which the engine starts again once an upgrade moved the pin (since g118)" },
  },
})

/**
 * Names of steps
 * When two steps of a wiring plan would take the same name, or a step a name that is taken, the second takes its
 * module as a prefix, with this joint.
 */
export const StepNames = decision<{ joint: string }>({ owner: "trame", value: { joint: "_" } })

/**
 * Default rank
 * The place of a kind or a view that does not declare one, in documents and lists.
 */
export const DefaultRank = decision<number>({ owner: "trame", value: 100 })

/**
 * Documentation comment
 * What the comment before a declaration says: its first lines are the node's title, the following ones its description.
 * The lines of each are joined into one text, by a space.
 */
export const DocComment = decision<{ titleLines: number; joint: string }>({ owner: "trame", value: { titleLines: 1, joint: " " } })

/**
 * Order of the view groups
 * Where the views of each group come in the list of documents: the documents of the modules first, then the other
 * documents, the figures, the summary, and last the views of a node.
 */
export const ViewGroupOrder = decision<ViewGroup[]>({
  owner: "trame",
  value: [ViewGroup.module, ViewGroup.document, ViewGroup.figure, ViewGroup.summary, ViewGroup.node],
})
