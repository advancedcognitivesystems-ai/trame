/** Trame · SDLC */

// The people of the repository, who own this project's nodes: loaded so that the graph declares them (C4). Here, with
// how Trame makes its versions, since g172: the engine's program reaches none of this module, so that the engine
// published on npm carries no one's identity.
import "#team/people"
import { artifact } from "../kinds/artifact"
import { check } from "../kinds/check"
import { role } from "../kinds/role"
import { shipment } from "../kinds/shipment"
import { obligation } from "../kinds/obligation"
import { policy } from "../kinds/policy"
import { code, EngineCommand, KindName, Severity, ViewName } from "../trame/kernel"
import { component } from "../kinds/component"
import { binding } from "../kinds/binding"
import { fn } from "../kinds/function"
import { adr } from "../kinds/adr"
import { catalog } from "../kinds/catalog"
import { decision } from "../kinds/decision"
import { scenario } from "../kinds/scenario"
import { entryPoint, command } from "../kinds/entry-point"
import {
  ProgramCommands, HeadlessBrowser, CommandsInTheEngine, PlaywrightBrowser, BrowserInMemory, BrowserScripted, NodeProgramRuns, MachineFiles, ProgramRuns,
  ProgramRunsInMemory, ProgramRunsKept, FilesInMemory, PlaywrightBrowserInstalled,
} from "#std/tooling"
import { Adapter, Strategy, Command, Plugin } from "#std/patterns"
import { SystemSupported, NodeRecentEnough, GitInstalled, WhatTheMachineRuns, type MachineRequired } from "#machine/machine"
import { OpenPullRequest, MergePullRequest, Propagate, PullRequestSettings, PropagationSettings, MakeSite, SiteSettings } from "#std/commands"
import { ProjectInTheEngine, TheProject } from "#std/engine"
import { PublishOnNpm, PublishAllOnNpm, FrozenVersions } from "#npm/publication"
import { implementation } from "../kinds/implementation"
import { ReleaseRecords } from "./generations"
import { Plan as PlanWrittenOnce, Export as ExportWrittenOnce, Coverage as CoverageWrittenOnce } from "#commands/commands"
import { CommandsOnAMachine } from "#commands/compositions"
import { KeysOfTheActors, SigningKeysOnGitHub } from "#signatures/published"
import { GitCliBranches, GitHubCliPullRequests, AutoMergeByGitHubCli, AutoMergeInAClaudeSession, MergedUnlessDecided } from "#std/repository"
import { HistoryOnGitHub, PlaceOnGitHubSettings, HistoryWhereTheRepositoryKeepsIt } from "#std/repository"
import { EarlierVersions } from "#std/tooling"
import { Layout, TrameCommands, TrameEnvironment, ProjectStart, LanguageNames } from "./conventions"
import { TypeScript } from "#std/languages"
import { Posix, NodeEvents, NodeEncodings, NodeModuleSpecifiers } from "#std/system"
import { Texts, Sequences } from "#std/algebra"
import { TestDay } from "./platform"
import { Html, Css, Svg } from "#std/html"
import { ExitStatus } from "#std/system"
import { BrowserLoading } from "#std/platform"
import { Counts } from "#std/algebra"
import { Test, Browser, FileReading, FileTrees, Paths, ProjectsRead } from "./architecture"
import { PageRegions } from "#documents/page"
import { DocumentMarkup } from "#documents/markup"
import { AttributeSelector } from "#documents/html"
import { Language, ScenarioMessages } from "./messages"
import { PageApp, ShowGraph, ExplorerFigures, BrowserWindow, BrowserMemory, BrowserFeed, BrowserAmendments, BrowserEvidence, BrowserDecompression } from "#documents/browser"
import { Verified, Served, Applied, Checked, Ruled, Safe, Identified, Published, StatementsAndRecords } from "#judgment/obligations"
import { TrameCli, Local, Session, Process, ProcessLog } from "./architecture"
import { ProgramNames } from "./typescript"
import { TestKinds, Advance, Doctor } from "./commands"
import { DiskReading, DiskWriting, DiskTrees, NodeProcess, NodePrograms, NodeTerminal, SystemClock, NpmReports, NpmInstall, RunsOnDisk } from "./platform"
import { NodeHttpServing } from "#std/running"
import { ExecutableSpecification, SingleSource } from "./product"
import { TheOperators } from "#std/access"
import { GitHubWorkflow, type WorkflowSettings } from "#ci/github"
import { RepositoryApi, RepositoryKept, RepositoryCompared, GitHubCliRepository, RepositoryInMemory } from "#std/repository"
import type { RepositorySettings, RepositoryState } from "#std/repository"
import { amend } from "../kinds/amendment"
import { removal } from "../kinds/removal"
import { repeal } from "../kinds/repeal"

// How a new version of Trame becomes the one projects run, in Trame's graph. The engine described by the graph is
// assembled into a program (the candidate); it plays the laws of the kinds and the views; the rules of the
// architecture, the scenarios and the requirements of the engine hold (the policy of a generation derives them from
// what the candidate reaches); then the candidate advances: it builds the libraries, the example and Trame as the
// generation in place did, reassembles itself to a fixed point, replays the older generations, and, accepted, is
// frozen into the next generation with the libraries it imports, its release written, the pins of Trame and of the
// example moved to it. trame ship NextGeneration --promote "what changes" runs it
// all, and keeps the evidence and the dossier.

/**
 * Trame's maintainers
 * Who changes Trame's engine and language, and ships its generations. The runner of GitHub records what it checks for
 * the one who started the workflow, until the day said (D2): as itself, never in their name.
 */
export const Maintainers = role({
  owner: "trame",
  people: ["ghalaax", "claude"],
  delegations: [{ agent: "github-actions", for: "ghalaax", until: "2027-06-30" }, { agent: "github-actions", for: "claude", until: "2027-06-30" }],
})

/**
 * The candidate engine
 * The program of Trame's command line, assembled from the graph for a machine: what the next generation freezes.
 */
export const EngineCandidate = artifact({ owner: "trame", path: "out/local/trame-cli.ts", producedBy: TrameCli })

/**
 * The candidate plays the laws
 * The candidate engine plays the laws of every kind and view on drawn values: one broken law, and it is not shipped.
 */
export const CandidateKeepsTheLaws = check({ owner: "trame", on: [EngineCandidate], runs: TestKinds, by: Maintainers })

/**
 * The engine is verified
 * Every scenario that verifies code a generation reaches is played; an entry point or a function it reaches that no
 * scenario verifies is an error of the graph: engine code nothing proves. A component is verified through its entry
 * points.
 */
export const EngineVerified = obligation({
  owner: "trame", applies: Verified, params: { kinds: [KindName.entry, KindName.function] }, gaps: Severity.error,
  serves: [ExecutableSpecification],
})

/**
 * The language serves what it says
 * Every requirement of the goals the reached code serves holds, at any depth.
 */
export const LanguageServed = obligation({ owner: "trame", applies: Served, serves: [ExecutableSpecification] })

/**
 * The decisions of the architecture hold
 * Every ADR a reached node applies holds: an ADR applied only by what proves nothing is a hole to close, not one to
 * leave out of the policy.
 */
export const ArchitectureApplied = obligation({ owner: "trame", applies: Applied, serves: [ExecutableSpecification] })

/**
 * The candidate is checked by programs
 * Every check of the candidate a program runs: a generation is advanced by a machine, not by hand.
 */
export const CandidateChecked = obligation({ owner: "trame", applies: Checked, params: { by: "programs" }, serves: [ExecutableSpecification] })

/**
 * The rules of the architecture hold
 * Every rule of Trame's graph holds: none broken.
 */
export const ArchitectureRuled = obligation({ owner: "trame", applies: Ruled, serves: [ExecutableSpecification] })

/**
 * The packages are safe
 * Every package the engine uses is installed at its version, without a known vulnerability.
 */
export const EnginePackagesSafe = obligation({ owner: "trame", applies: Safe, serves: [ExecutableSpecification] })

/**
 * Its callers identified
 * Each command is for an audience that carries no identity (whoever is at the terminal, the operators of the project),
 * or one that something identifies: an audience carrying an identity that nothing identifies keeps the generation (C6).
 */
export const EngineCallersIdentified = obligation({ owner: "trame", applies: Identified, gaps: Severity.error, serves: [ExecutableSpecification] })

/**
 * How a generation is made
 * The way Trame advances its engine: the code it reaches verified (a gap is an error), the goals it serves held, the
 * decisions it applies held, the candidate checked by programs, the rules held, the packages safe, its callers
 * identified; and the foundations, as always.
 */
export const GenerationMode = policy({
  owner: "trame",
  obligations: [EngineVerified, LanguageServed, ArchitectureApplied, CandidateChecked, ArchitectureRuled, EnginePackagesSafe, EngineCallersIdentified],
})

/**
 * The candidate runs on the machine
 * The candidate engine asks the machine it was assembled for whether it runs Trame (trame doctor): it reads and writes
 * files, copies and compares trees, runs programs, serves HTTP, keeps the time, asks the registry, and what Trame's
 * add-ons ask (since g120: the browser Playwright drives, installed). What its run proves is what no scenario in memory
 * can run: the realizations of the machine.
 */
export const CandidateRunsOnTheMachine = check({
  owner: "trame", on: [EngineCandidate], runs: Doctor, by: Maintainers,
  verifies: [DiskReading, DiskWriting, DiskTrees, NodeProcess, NodePrograms, NodeTerminal, SystemClock, NpmReports, NpmInstall, NodeHttpServing, RunsOnDisk],
})

/**
 * Trame's SDLC
 * The programs that check what a generation ships and that the engine does not run itself: the first word names the
 * command. Assembled for the machine, like the engine.
 */
export const TrameSdlc = component({
  owner: "trame",
  language: "typescript",
  environments: [Local],
  deps: { exposure: ProgramCommands },
})

/**
 * The SDLC on the machine
 * On the machine, the programs of the SDLC offer their commands to the engine that runs them, in its own process (since
 * g119), open pages in Chromium driven by Playwright, and set the repository on GitHub by its command line, as the
 * standard library realizes them.
 */
export const SdlcOnTheMachine = binding({
  owner: "trame",
  chooses: [CommandsInTheEngine, PlaywrightBrowser, GitHubCliRepository],
  environments: [Local, Session],
  follows: [Adapter],
  context: "The graph page must be opened as a person opens it: the file exported, in a real browser; the repository is set and read by GitHub's command line, with the token of whoever runs it.",
})

/**
 * The machines Trame runs on
 * The systems Trame runs on, as Node names them, and the least major of Node it needs: what the questions of the
 * machine read. Linux and macOS, where its people and GitHub's runners work; Node 22, which the runners install.
 */
export const OurMachines = decision<MachineRequired>({
  owner: "trame",
  value: { systems: ["linux", "darwin"], node: 22 },
  rejected: {
    "Windows too": "trame.sh is a POSIX shell script, and the links under .trame are symbolic ones",
    "Node 20": "the engine's loader registers its hooks with module.registerHooks, which Node 22 brings",
  },
})

/**
 * What the machine runs, for Trame
 * The settings of the questions of the machine: Trame's decision about its machines.
 */
export const OurMachineSettings = fn({
  owner: "trame", implements: [WhatTheMachineRuns],
  deps: { machines: OurMachines },
  body: ({ machines }) => ({ required: () => machines }),
})

/**
 * What the machine must also have
 * trame doctor asks, besides what the engine asks, what Trame needs of its machine (since g120): the browser the version
 * of Playwright Trame uses drives, installed (std's add-on, with its adapter); a system Trame runs on, Node recent
 * enough and Git installed (libs/machine), as Trame's decision about its machines says.
 */
export const WhatTheMachineMustHave = binding({
  owner: "trame",
  chooses: [PlaywrightBrowserInstalled, SystemSupported, NodeRecentEnough, GitInstalled, OurMachineSettings],
  environments: [Local, Session],
  follows: [Plugin],
  context: "On 17 November a machine whose browsers had moved refused the check of the page, and trame doctor said nothing of it; the pull requests and the propagation need Git, and the engine's loader Node 22.",
})

/**
 * The machine has what Trame needs
 * trame doctor, run by the engine that ships (since g122), asks what Trame chooses to ask besides the engine's own
 * questions: the browser Playwright drives, the system, Node, Git. It proves the add-ons, which no program of Trame's
 * own wires: the engine takes them from the graph when it asks.
 */
export const MachineAsked = check({
  owner: "trame", on: [], command: EngineCommand.doctor, by: Maintainers,
  verifies: [PlaywrightBrowserInstalled, SystemSupported, NodeRecentEnough, GitInstalled, OurMachineSettings],
})

/**
 * trame plan runs in the engine
 * The library's plan, run by the engine that ships, on the project it prepared: what proves the adapter that reads the
 * engine's API on a machine (std's ProjectInTheEngine), which no scenario can run (E3, g124).
 */
export const PlanRunsInTheEngine = check({
  owner: "trame", on: [], runs: PlanWrittenOnce, by: Maintainers,
  verifies: [ProjectInTheEngine],
})

/**
 * The keys our people declare are those GitHub publishes
 * libs/signatures' command keys, run by the engine that ships, on the project it prepared: each public key an actor of
 * the graph declares (libs/team's people) is looked for among the SSH signing keys GitHub publishes for its login (C4,
 * signatures 0.2.0). A key copied wrong, or one its person no longer signs with, keeps the merge; while nobody declares
 * one, nothing is read.
 */
export const KeysAsPublished = check({
  owner: "trame", on: [], runs: KeysOfTheActors, by: Maintainers,
  verifies: [SigningKeysOnGitHub],
})

/**
 * What the scenarios run is measured
 * The library's coverage, run by the engine that ships, on the project it prepared: the engine measures Trame in a
 * process of its own and records what the scenarios ran as evidence (since g158). A generation ships with a measure that
 * speaks of its code: its branches the scenarios run one way only are said, and none awaits a measure.
 */
export const CoverageMeasured = check({
  owner: "trame", on: [], runs: CoverageWrittenOnce, by: Maintainers,
  verifies: [CoverageWrittenOnce],
})

/**
 * The SDLC in memory
 * In the scenarios, the browser shows the page a scenario writes, and the repository is kept in memory.
 */
export const SdlcInMemory = binding({
  owner: "trame",
  chooses: [BrowserInMemory, RepositoryInMemory, ProgramRunsInMemory, FilesInMemory],
  environments: [Test],
  follows: [Strategy],
  context: "A program of the SDLC is code like the engine's: its scenarios play it before it runs on a machine.",
})

/**
 * The graph page
 * The page trame export writes of Trame's graph, which a browser opens as it is: it carries the program of the page,
 * assembled for the browser. A generation ships it with its engine.
 */
export const GraphPage = artifact({ owner: "trame", path: "trame-page.html", media: "text/html; charset=utf-8", producedBy: ExportWrittenOnce, carries: [PageApp] })

/**
 * How the graph page is opened
 * How long the page settles once opened, and once a document is chosen, in seconds.
 */
export const GraphPageOpening = decision<{ settle: number }>({ owner: "trame", value: { settle: 2 } })

/**
 * What the graph page is asked
 * The selectors of what a person sees, from the regions the page declares: the documents of its navigation, the links
 * of the document shown, the nodes of its picker, the entry of the figure of the layers, the picker of documents (what a
 * phone shows in place of the navigation) and the figure's document, and a figure drawn.
 */
export const GraphPageSelectors = fn({
  owner: "trame",
  serves: [ExecutableSpecification],
  deps: { regions: PageRegions, markup: DocumentMarkup, attribute: AttributeSelector, html: Html, css: Css, svg: Svg },
  body: ({ regions, markup, attribute, html, css, svg }) => {
    const id = (name: string) => css.idSelector + name
    const inside = (...parts: string[]) => parts.join(css.descendant)
    return {
      documents: inside(id(regions.nav), html.li),
      shown: inside(id(regions.doc), html.a),
      nodes: inside(id(regions.nodes), html.option),
      figureDocument: inside(id(regions.nav), attribute(markup.attributes.doc, ViewName.layers)),
      picker: id(regions.documents),
      figureView: ViewName.layers,
      figure: inside(id(regions.doc), svg.svg),
    }
  },
})

/**
 * What the programs of Trame's SDLC say
 */
export const SdlcWords = catalog({
  owner: "trame",
  language: Language,
  messages: () => ({
    advanceUsage: (by: string, accept: string, promote: string) => `Say who advances: trame advance ${by} <name> [${accept}] [${promote} "what changes"]`,
    advanceAssembling: (component: string) => `The generation in place assembles ${component}`,
    advanceStopped: (component: string) => `The advance stopped: ${component} could not be assembled`,
    opens: () => "The graph page opens: its documents, a document shown, its nodes, the figure of the layers drawn, no error",
    noDocuments: () => "The navigation lists no document",
    noDocument: () => "No document is shown",
    noNodes: () => "The picker lists no node",
    noFigureDocument: () => "The navigation has no figure of the layers",
    noFigure: () => "The figure of the layers is not drawn",
    pageError: (error: string) => `The page raised "${error}"`,
    asDecided: (repository: string) => `${repository} holds the settings the graph decides`,
    notAsDecided: (repository: string) => `${repository} does not hold the settings the graph decides:`,
    differs: (part: string, decided: string, found: string) => `  ${part}: decided ${decided}, found ${found}`,
    nothing: () => "nothing",
    set: (repository: string) => `${repository} is set as the graph decides, and read back so`,
    callRefused: (call: string) => `GitHub did not take the call ${call}: only an administrator of the repository may set it`,
    unreadable: (repository: string) => `${repository} cannot be read: GitHub's command line, signed in, reads it`,
  }),
})

/**
 * Open the graph page
 * Opens the graph page in Chromium without a screen, a phone's width: the navigation lists the documents, a document is
 * shown, the picker lists the nodes, the figure of the layers is drawn once its document is chosen (in the picker of
 * documents, what a phone shows in place of the navigation), and the page raises no error. What is missing is said; it
 * fails when anything is.
 */
export const OpenTheGraphPage = entryPoint({
  owner: "trame",
  in: TrameSdlc, for: TheOperators,
  serves: [ExecutableSpecification],
  trigger: command("open-graph-page"),
  deps: {
    browser: HeadlessBrowser, page: GraphPage, language: Language, selectors: GraphPageSelectors, opening: GraphPageOpening, say: SdlcWords,
    exit: ExitStatus, counts: Counts,
  },
  body: code.file("./code/sdlc/open-the-graph-page.ts"),
})

/**
 * The graph page opens
 * The graph page exported, opened in a browser without a screen by a program of the SDLC: the program of the page runs
 * there, with what realizes it in a browser.
 */
export const GraphPageOpens = check({
  owner: "trame", on: [GraphPage], runs: OpenTheGraphPage, by: Maintainers,
  verifies: [ShowGraph, ExplorerFigures, BrowserLoading, BrowserWindow, BrowserMemory, BrowserFeed, BrowserAmendments, BrowserEvidence, BrowserDecompression, CommandsInTheEngine, PlaywrightBrowser],
})

/**
 * What the scenario of the graph page shows
 * The error a page raises in it.
 */
export const GraphPageScenarioData = decision<{ error: string }>({ owner: "trame", value: { error: "The page broke" } })

/**
 * The graph page is opened as a person would
 * In memory, the browser shows a page with its documents, a document, its nodes and the figure of the layers: the
 * program passes and says so; the same page raising an error, its figure not drawn, fails and says why.
 */
export const OpeningTheGraphPage = scenario({
  owner: "trame",
  verifies: [OpenTheGraphPage, GraphPageSelectors, BrowserInMemory],
  env: Test,
  deps: {
    open: OpenTheGraphPage, script: BrowserScripted, page: GraphPage, selectors: GraphPageSelectors, exit: ExitStatus, say: SdlcWords,
    data: GraphPageScenarioData, counts: Counts, messages: ScenarioMessages,
  },
  body: ({ open, script, page, selectors, exit, say, data, counts, messages }) => async (check) => {
    const one = { count: counts.one }
    const whole = { [selectors.documents]: one, [selectors.shown]: one, [selectors.nodes]: one, [selectors.figureDocument]: one, [selectors.figure]: one }
    script.show(page.path, { elements: whole, errors: [] })
    const passed = await open({ params: {} })
    check(messages.graphPagePasses(), passed.status === exit.success && JSON.stringify(passed.body) === JSON.stringify([say.opens()]) &&
      script.choices().some((c) => c.selector === selectors.picker && c.value === selectors.figureView))
    const { [selectors.figure]: _, ...without } = whole
    script.show(page.path, { elements: without, errors: [data.error] })
    const failed = await open({ params: {} })
    const found = failed.body as string[]
    check(messages.graphPageFails(), failed.status === exit.failure && found.includes(say.noFigure()) && found.includes(say.pageError(data.error)))
    // A page that shows nothing: each part missing is said, the figure's document first, the figure never looked for.
    script.show(page.path, { elements: {}, errors: [] })
    const empty = await open({ params: {} })
    const missing = empty.body as string[]
    check(messages.emptyGraphPageSaysAll(), empty.status === exit.failure &&
      JSON.stringify(missing) === JSON.stringify([say.noDocuments(), say.noDocument(), say.noNodes(), say.noFigureDocument()]))
  },
})

/**
 * The next generation
 * The engine as the graph describes it now, frozen into the next generation and pinned by Trame and the example, the
 * way a generation is made: what it must prove is derived from what the candidate reaches (the laws it plays, the
 * scenarios of its code, the requirements of the goals it serves, the rules, the packages), nothing listed by hand; and
 * what the scenarios run, measured (since g158), which no derivation sees. The advance deploys it, and refuses a candidate
 * the requirement "Accept a candidate" does not accept.
 */
export const NextGeneration = shipment({
  owner: "trame",
  target: "generation",
  ships: [EngineCandidate, GraphPage],
  requires: [CoverageMeasured],
  policy: GenerationMode,
  deploys: [Advance],
  environment: Local,
})

/**
 * The engine
 * Trame as its people write it: what a pull request brings into the main branch, all its code.
 */
export const TheEngine = artifact({ owner: "trame", path: "src", version: true })

/**
 * What it states, published
 * What the engine states and records is published in trame.lock before it merges into main: its goals and ADRs, the statements of
 * its requirements and decisions, what it cites; its words, the data of its scenarios, the values of its decisions and
 * the bodies of its rules change with each version, held by what verifies them (judgment 0.6.1).
 */
export const StatementsPublished = obligation({
  owner: "trame", applies: Published, params: { parts: StatementsAndRecords }, gaps: Severity.error, serves: [SingleSource],
})

/**
 * How a change merges
 * The way Trame takes a change into its main branch: the code it brings verified (a gap is an error), the rules held,
 * what it states published; and the foundations, as always. What the candidate of a generation proves besides is the
 * advance's business.
 */
export const MergeMode = policy({ owner: "trame", obligations: [EngineVerified, ArchitectureRuled, StatementsPublished] })

/**
 * Into the main branch
 * A pull request into main: it merges once it holds, as the repository's settings say (D1). The programs of the SDLC
 * it reaches are those of this machine.
 */
export const IntoMain = shipment({ owner: "trame", target: "main", ships: [TheEngine], requires: [MachineAsked, PlanRunsInTheEngine, KeysAsPublished], policy: MergeMode, environment: Local })

/**
 * How a pull request is checked on GitHub
 * At each pull request into main, on GitHub's Ubuntu 24.04 machine with Node.js 22: its job, named trame, is a check the
 * repository requires; it keeps GitHub from merging a pull request that changes what people decided (a trame.lock of the
 * repository), which a person then merges (D1). It installs Poselia's packages too: the scenarios enter Poselia
 * (ScenarioProjects), whose code uses three.js.
 */
export const PullRequestsOnGitHub = decision<WorkflowSettings>({
  owner: "trame",
  value: {
    on: { pullRequests: ["main"] }, job: "trame", alsoInstalls: ["apps/poselia"], runsOn: "ubuntu-24.04", node: 22, artefacts: { days: 30 }, runner: "github-actions",
    pullRequest: { review: false },
  },
  rejected: {
    "Only when a pull request touches the project": "GitHub keeps a pull request waiting for a check it requires and that never ran",
    "Merged by GitHub whatever it changes": "what people decided would reach main without a person",
    "The review of the branch": "Trame publishes nothing yet: its graph is published once the plan is done",
  },
})

/**
 * Merged once it holds, unless people decided
 * GitHub merges a pull request once its checks hold, unless it changes what people decided (a lock of the repository's
 * projects): a person merges it then. std's way of merging, chosen where the project's commands run and its workflows
 * are written (std 0.44.0, ci 0.13.0).
 */
export const OurWayOfMerging = binding({ owner: "trame", chooses: [MergedUnlessDecided], environments: [Local, Session], follows: [Strategy] })

/**
 * What people decided is merged by a person
 * A pull request that changes a lock waits for a person; any other is merged by GitHub once it holds.
 */
export const MergedByPeopleWhenTheyDecided = adr({
  owner: "trame",
  context: "Most pull requests change code, which its checks prove; a few change what people decided (a lock), which a check cannot approve for them.",
  consequences: "The project chooses std's way MergedUnlessDecided: GitHub merges a pull request once it holds, unless it changes a lock; the workflow keeps it from merging then, and pull-request says why.",
  rejected: {
    "Merged by GitHub whatever it changes": "what people decided would reach main without a person",
    "Merged by a person, always": "each pull request would wait for a person, even one that changes nothing people decided",
  },
  serves: [ExecutableSpecification],
  appliedBy: [OurWayOfMerging],
})

/**
 * The pull requests' workflow
 * The workflow that checks a pull request on GitHub, written from the pipeline of the shipment into main: it prepares
 * the machine as the plan says, keeps GitHub from merging what people decided, then runs trame ship.
 */
export const PullRequestWorkflow = artifact({
  owner: "trame",
  path: ".github/workflows/trame-pull-request.yml",
  media: "application/yaml",
  producedBy: GitHubWorkflow,
  runs: IntoMain,
  settings: PullRequestsOnGitHub,
})

/**
 * How the repository merges into main
 * The main branch of the repository receives nothing but pull requests, and is never deleted nor rewritten; a pull
 * request passes the check of each of Trame's projects (its job), not that of a project that only uses Trame, whose
 * checks are its own (Poselia, since 19 December), need not be up to date with main, and merges
 * as a merge commit, which keeps each commit of the branch (a generation is a commit); GitHub may merge it once it
 * holds, when someone asks it to, and deletes its branch then. No approval is required: the workflows keep from merging
 * itself what people decided, which a person merges.
 */
export const MainBranch = decision<RepositorySettings>({
  owner: "trame",
  value: {
    branch: "main", checks: ["trame", "std", "ci", "data", "team", "machine", "commands", "documents", "judgment", "reservations", "poselia"], upToDate: false, approvals: 0,
    method: "merge", autoMerge: true, deletesMerged: true, pages: false,
  },
  rejected: {
    "Squashed": "a branch would merge as one commit, and the generations it advances are each a commit",
    "An approval required": "the person who opens a pull request with their own account cannot approve it",
    "Up to date with main first": "each pull request would merge main into itself again, and run its checks again, whenever another one merged",
    "The check of geometry": "geometry runs from the registry of a machine, which a runner of GitHub does not have yet",
    "Pages now": "the site that gathers Trame's graph and Poselia's preview is still to be decided",
  },
})

/**
 * Trame's repository
 * Where Trame lives on GitHub, by its owner and name: what its settings are applied to.
 */
export const TheRepository = decision<{ name: string }>({ owner: "trame", value: { name: "advancedcognitivesystems-ai/trame" } })

/**
 * Read the repository's settings
 * Reads Trame's repository on GitHub as it is and compares it with the settings the graph decides: it says whether it
 * holds them, and each part it does not, with what was decided and what was found. It fails only when the repository
 * cannot be read; what differs, the shipment that sets the repository sets.
 */
export const ReadTheRepositorySettings = entryPoint({
  owner: "trame",
  in: TrameSdlc, for: TheOperators,
  serves: [ExecutableSpecification],
  trigger: command("read-repository-settings"),
  deps: { repository: RepositoryApi, name: TheRepository, settings: MainBranch, compared: RepositoryCompared, say: SdlcWords, exit: ExitStatus, counts: Counts },
  body: code.file("./code/sdlc/read-the-repository-settings.ts"),
})

/**
 * Set the repository's settings
 * Sets Trame's repository on GitHub as the graph decides, with the rights of whoever runs it (an administrator of the
 * repository), then reads it back: it succeeds when the repository holds every part of the settings, and fails saying
 * the call GitHub did not take, or each part that still differs.
 */
export const ApplyTheRepositorySettings = entryPoint({
  owner: "trame",
  in: TrameSdlc, for: TheOperators,
  serves: [ExecutableSpecification],
  trigger: command("apply-repository-settings"),
  deps: { repository: RepositoryApi, name: TheRepository, settings: MainBranch, compared: RepositoryCompared, say: SdlcWords, exit: ExitStatus, counts: Counts },
  body: code.file("./code/sdlc/apply-the-repository-settings.ts"),
})

/**
 * The repository is read from GitHub
 * A program of the SDLC reads Trame's repository through GitHub's command line, with the token of whoever ships: what
 * its run proves is the realization of the machine, which no scenario in memory runs. It passes whether or not the
 * repository holds the settings, which it says.
 */
export const RepositoryRead = check({ owner: "trame", on: [], runs: ReadTheRepositorySettings, by: Maintainers, verifies: [GitHubCliRepository] })

/**
 * The repository left by hand, in the scenario
 * The state of the repository as someone left it: every method offered, nothing protected, one check required.
 */
export const RepositoryScenarioData = decision<{ left: RepositoryState }>({
  owner: "trame",
  value: { left: { methods: ["merge", "squash", "rebase"], autoMerge: false, deletesMerged: false, protected: false, checks: ["trame"], upToDate: false } },
})

/**
 * The repository is set as the graph decides
 * In memory, a repository left by hand is read: it does not hold the settings, and each part that differs is said;
 * setting it applies the settings once, and it holds them, read back; read again, it says so.
 */
export const SettingTheRepository = scenario({
  owner: "trame",
  verifies: [ReadTheRepositorySettings, ApplyTheRepositorySettings],
  env: Test,
  deps: {
    read: ReadTheRepositorySettings, apply: ApplyTheRepositorySettings, kept: RepositoryKept, name: TheRepository, settings: MainBranch,
    data: RepositoryScenarioData, say: SdlcWords, exit: ExitStatus, counts: Counts, messages: ScenarioMessages,
  },
  body: ({ read, apply, kept, name, settings, data, say, exit, counts, messages }) => async (check) => {
    kept.set(name.name, data.left)
    const left = await read({ params: {} })
    const [first, ...parts] = left.body as string[]
    check(messages.repositoryReadAsLeft(), left.status === exit.success && first === say.notAsDecided(name.name) && counts.any(parts))
    const set = await apply({ params: {} })
    const [applied] = kept.applied()
    check(messages.repositorySet(), set.status === exit.success && JSON.stringify(set.body) === JSON.stringify([say.set(name.name)]) &&
      counts.single(kept.applied()) && applied?.repository === name.name && JSON.stringify(applied?.settings) === JSON.stringify(settings))
    const after = await read({ params: {} })
    check(messages.repositoryReadAsSet(), after.status === exit.success && JSON.stringify(after.body) === JSON.stringify([say.asDecided(name.name)]))
  },
})

/**
 * How the repository is set
 * The way Trame sets its repository: the program that sets it verified (a gap is an error), the rules held, its callers
 * identified; and the foundations, as always.
 */
export const SettingsMode = policy({ owner: "trame", obligations: [EngineVerified, ArchitectureRuled, EngineCallersIdentified] })

/**
 * The repository as decided
 * Trame's repository on GitHub set as the graph decides (MainBranch): the repository read from GitHub first, then set by
 * a program of the SDLC and read back. An administrator of the repository ships it, with their own token:
 * ./trame.sh ship RepositorySet --by <name>.
 */
export const RepositorySet = shipment({
  owner: "trame",
  target: "github",
  ships: [],
  requires: [RepositoryRead],
  policy: SettingsMode,
  deploys: [ApplyTheRepositorySettings],
  environment: Local,
})


// The commands Trame takes from std (E3, P2a) ---------------------------------------------------------------------------

/** A project of Trame's repository, as Trame decides it. */
export interface RepositoryProject {
  /** Its name, by which the others import it as a library. */
  readonly name: string
  /** Its directory from the repository's root. */
  readonly dir: string
  /** The shipment that writes its files that run elsewhere. */
  readonly runners?: string
  /** It builds at the day of Trame's scenarios, which compare their documents with it. */
  readonly scenarios?: boolean
  /** The projects it reads besides its libraries. */
  readonly reads?: readonly string[]
}

/**
 * The repository's projects
 * The projects Trame's repository holds, by their name and directory: what a pull request may change, what a version
 * is carried across. Each writes the workflow that checks its pull requests by its shipment RunnersWritten, but
 * geometry, which GitHub's runners cannot build; the example builds at the day of Trame's scenarios, and Trame, which
 * reads its documents, after it.
 */
export const RepositoryProjects = decision<readonly RepositoryProject[]>({
  owner: "trame",
  value: [
    { name: "trame", dir: ".", runners: "RunnersWritten", reads: ["reservations"] },
    { name: "std", dir: "std", runners: "RunnersWritten" },
    { name: "ci", dir: "ci", runners: "RunnersWritten" },
    { name: "team", dir: "libs/team", runners: "RunnersWritten" },
    { name: "data", dir: "libs/data", runners: "RunnersWritten" },
    { name: "machine", dir: "libs/machine", runners: "RunnersWritten" },
    { name: "judgment", dir: "libs/judgment", runners: "RunnersWritten" },
    { name: "commands", dir: "libs/commands", runners: "RunnersWritten" },
    { name: "documents", dir: "libs/documents", runners: "RunnersWritten" },
    { name: "access", dir: "libs/access", runners: "RunnersWritten" },
    { name: "signatures", dir: "libs/signatures", runners: "RunnersWritten" },
    { name: "npm", dir: "libs/npm", runners: "RunnersWritten" },
    { name: "geometry", dir: "libs/geometry" },
    { name: "reservations", dir: "examples/reservations", runners: "RunnersWritten", scenarios: true },
    { name: "poselia", dir: "apps/poselia", runners: "RunnersWritten" },
  ],
  rejected: {
    "Found on the disk, by their trame.json": "a generation keeps a copy of the example, which is not a project of the repository",
    "In the order they are carried": "the order follows from the libraries each one imports; what one reads besides is said",
  },
})

/**
 * What a project of Trame's repository reads
 * The projects the repository's projects say it reads besides its libraries, by their directories; none for a
 * project the repository does not hold.
 */
export const ReadAsTheRepositorySays = fn({
  owner: "trame", implements: [ProjectsRead], serves: [SingleSource],
  deps: { projects: RepositoryProjects, paths: Paths },
  body: ({ projects, paths }) => ({
    of: (repository, root) => {
      const dirOf = (p: RepositoryProject) => paths.resolve(repository, p.dir)
      const reads = projects.find((p) => dirOf(p) === paths.resolve(root))?.reads ?? []
      return projects.filter((p) => reads.includes(p.name)).map(dirOf)
    },
  }),
})

/**
 * What a project reads, as the repository says
 * Wherever the engine installs a project's packages (trame install on a machine, the plan of a run, the scenarios),
 * the projects it reads besides its libraries are those Trame's repository says.
 */
export const ReadsOfTheRepository = binding({
  owner: "trame",
  chooses: [ReadAsTheRepositorySays],
  environments: [Local, Test],
  follows: [Strategy],
  serves: [SingleSource],
})

/**
 * What a project reads is said once
 * The repository's projects say what each one reads besides its libraries; a propagation carries those first, and the
 * engine installs their packages with the project's, on a machine as on a runner.
 */
export const ReadsSaidOnce = adr({
  owner: "trame",
  context: "Trame's scenarios compile Poselia, whose code imports three. trame install, which installs the repository's packages, each library's and the project's, left Poselia's out: on a repository just cloned, six scenarios of Trame failed. Trame's workflows installed them only because their settings listed apps/poselia by hand, and the repository's projects said Trame read the example alone.",
  consequences: "RepositoryProjects says what each project reads besides its libraries: a propagation carries those first, and the engine installs their packages with the project's, by trame install on a machine and by the plan of a run on a runner (PackagesWhereTheyLie, through the port ProjectsRead). A workflow's settings install nothing besides.",
  rejected: {
    "The directories listed in each workflow's settings": "one list per workflow, which trame install never reads: a machine and a runner would install different things",
    "Every project of the repository": "a build would wait for the packages of projects it never reads",
    "A package of the graph that joins as a project read": "a word the manifest, the upgrade and npm's manifests would each have to leave aside",
  },
  serves: [SingleSource],
  appliedBy: [ReadsOfTheRepository],
})

// The repository's site (D2, std 0.40.0, ci 0.12.0) -------------------------------------------------------------------

/**
 * The repository's site
 * The directory std's make-site makes the site in, from the repository's root: what its workflow publishes on GitHub
 * Pages.
 */
export const SiteFiles = artifact({ owner: "trame", path: "site", producedBy: MakeSite })

/**
 * What the repository's site holds
 * On GitHub Pages, one site made again at each push on main (decided on 5 December): the page of Trame's graph at its
 * root (the project named root), the page of each other project's graph under graphs/<its name>/, and Poselia under poselia/, the page its public
 * version shipped, which its shipment OnTheSite gives the site. The graphs are those of the projects GitHub's runners
 * build: geometry runs from the registry of a machine.
 */
export const SiteParts = decision<{ root: string; graphs: string; apps: readonly { project: string; shipment: string; file: string; at: string }[] }>({
  owner: "trame",
  value: { root: "trame", graphs: "graphs", apps: [{ project: "poselia", shipment: "OnTheSite", file: "dist/poselia.html", at: "poselia" }] },
  rejected: {
    "A home page that lists every part": "Trame's graph already leads to each project",
    "Every graph under graphs/, Trame's too": "the repository is Trame's: its address opens Trame's graph",
    "Poselia's preview too": "a preview is for the few its author shows it to; the site is for anyone",
  },
})

/**
 * What Trame's site holds
 * On GitHub Pages, one site made again at each push on main: the page of Trame's graph at its root (the project named
 * root), and the page of each other graph of Trame's under graphs/<its name>/, those GitHub's runners build (geometry
 * runs from the registry of a machine). A project of the repository that only uses Trame is apart (Poselia): its graph,
 * its page and its workflows are its own, and the site never waits for it (decided on 19 December). An app of Trame's
 * own would be given to the site by its project's shipment, as its public version shipped it: there is none.
 */
export const TrameSiteParts = decision<{ root: string; graphs: string; apart: readonly string[]; apps: readonly { project: string; shipment: string; file: string; at: string }[] }>({
  owner: "trame",
  value: { root: "trame", graphs: "graphs", apart: ["poselia"], apps: [] },
  rejected: {
    "A home page that lists every part": "Trame's graph already leads to each project",
    "Every graph under graphs/, Trame's too": "the repository is Trame's: its address opens Trame's graph",
    "Poselia's public page under poselia/": "Poselia's public version waited for its own approval, and the whole site with it, from 10 to 19 December",
    "Poselia's last public page, copied as it was": "the site would still read Poselia's files, and show a page Poselia's own workflows no longer answer for",
  },
})

/**
 * Poselia apart from the site
 * What the repository's site holds is now Trame's alone.
 */
export const SitePartsRepealed = repeal(SiteParts, {
  owner: "trame",
  why: "Decided on 19 December: Poselia uses Trame and is not part of it; Trame's site shows Trame's graphs alone (TrameSiteParts)",
})

/**
 * How Trame's site is made
 * By trame.sh at the repository's root, with the words of Trame's command line: the graph of each project GitHub's
 * runners build, Trame's at the root of the site, then each app as its project's shipment gives it.
 */
export const OurSite = fn({
  owner: "trame", implements: [SiteSettings], serves: [ExecutableSpecification],
  deps: { site: SiteFiles, parts: TrameSiteParts, projects: RepositoryProjects, layout: Layout, line: TrameCommands, posix: Posix, texts: Texts },
  body: ({ site, parts, projects, layout, line, posix, texts }) => ({
    engine: { launcher: layout.launcher, export: line.export, deliver: line.deliver, ship: line.ship, by: line.by, for: line.for },
    dir: site.path,
    graphs: projects
      .filter((p) => p.runners !== undefined && !parts.apart.includes(p.name))
      .map((p) => ({ dir: p.dir, at: p.name === parts.root ? texts.empty : texts.concat([parts.graphs, posix.slash, p.name]) })),
    apps: parts.apps.map((a) => ({ dir: projects.find((p) => p.name === a.project)?.dir ?? a.project, shipment: a.shipment, file: a.file, at: a.at })),
  }),
})

/**
 * The site Trame takes from std
 * make-site, on the machine, with Trame's settings.
 */
export const SiteOfStd = binding({
  owner: "trame",
  chooses: [MakeSite, OurSite],
  environments: [Local],
  follows: [Command],
  serves: [ExecutableSpecification],
  context: "The pages of the graphs were exported by hand, one project at a time, and nothing served them.",
  rejected: { "A program of Trame's SDLC": "any repository of Trame projects has a site: std writes it once, Trame chooses it" },
})

/**
 * The way of the site
 * What the site proves besides the foundations: the rules hold. Each app proves itself, by its own project's shipment,
 * which make-site runs.
 */
export const SiteMode = policy({ owner: "trame", obligations: [ArchitectureRuled] })

/**
 * The site on GitHub Pages
 * The repository's site, made by make-site for whoever ships (trame ship gives it who, since g150), published on GitHub
 * Pages by its workflow.
 */
export const SiteOnPages = shipment({ owner: "trame", target: "pages", ships: [SiteFiles], policy: SiteMode, environment: Local })

/**
 * When the site is made on GitHub
 * At each push on main, and by hand, on GitHub's Ubuntu 24.04 machine with Node.js 22; the runner records as itself for
 * whoever pushed. It installs the packages of every project whose graph it exports, nothing of a project apart from
 * Trame (Poselia, since 19 December). The site's artefact is kept a day: GitHub serves it once deployed.
 */
export const SiteOnGitHub = decision<WorkflowSettings>({
  owner: "trame",
  value: {
    on: { manual: true, branches: ["main"] }, runsOn: "ubuntu-24.04", node: 22, artefacts: { days: 1 }, runner: "github-actions", pages: true,
    alsoInstalls: ["std", "ci", "libs/team", "libs/data", "libs/machine", "libs/judgment", "libs/commands", "libs/documents", "examples/reservations", "apps/poselia"],
  },
  rejected: {
    "On a schedule": "the site would show main as it was hours before",
    "The site kept as an artefact for days": "GitHub serves it once deployed: the artefact is only how it reaches Pages",
  },
})

/**
 * The site's workflow
 * The workflow that makes the site on GitHub and publishes it on Pages, written from the pipeline of its shipment.
 */
export const SiteWorkflow = artifact({
  owner: "trame",
  path: ".github/workflows/trame-site.yml",
  media: "application/yaml",
  producedBy: GitHubWorkflow,
  runs: SiteOnPages,
  settings: SiteOnGitHub,
  publishes: [SiteFiles],
})

/**
 * A project that uses Trame keeps its own workflows
 * Trame's site, its checks and its workflows read Trame's projects; a project of the repository that only uses Trame
 * (Poselia) is apart: what it ships, and when, is its own, and nothing of Trame's waits for it (decided on 19 December).
 */
export const ApartFromTrame = adr({
  owner: "trame",
  context: "The site gathered Trame's graphs and Poselia's public page: Poselia's public version waited for an approval in its own environment, and the whole site with it, refused from 10 to 19 December. Trame's scenarios had run on Poselia until 18 December for the same reason.",
  consequences: "Trame's site shows Trame's graphs alone and installs nothing of Poselia's. Poselia's page is served where Poselia decides, once it has a place of its own; its shipment that gave its page to Trame's site gives nothing any more.",
  rejected: {
    "Poselia's page under poselia/, as its public version shipped it": "the site waited for Poselia's approvals",
    "Poselia's last public page, copied as it was": "the site would still read Poselia's files, and show a page Poselia's own workflows no longer answer for",
    "Poselia in a repository of its own now": "the move is longer than the need; its workflows are already its own",
  },
  serves: [ExecutableSpecification],
  appliedBy: [OurSite, TrameSiteParts],
})

/**
 * One site, made from the graphs
 * The repository's site on GitHub Pages is described by Trame's graph and made again at each push on main.
 */
export const OneSiteFromTheGraphs = adr({
  owner: "trame",
  context: "The graphs' pages and Poselia were shown by downloading an artefact of a run: nothing had an address, and nothing said which page of Poselia was public.",
  consequences: "Trame's graph says what the site holds; std's make-site exports each graph and has each app given by its own project's shipment, which follows the shipment that made it public; GitHub Pages serves what the workflow deploys. A site refused while an app is not the file its public version shipped.",
  rejected: {
    "A branch the site is pushed to": "every deployment would be a commit of what a build makes",
    "The artefacts of the last runs, gathered": "what GitHub keeps for thirty days would vanish from the site, and nothing would prove it is the approved file",
  },
  serves: [ExecutableSpecification],
  appliedBy: [OurSite, SiteOfStd, SiteOnPages, SiteWorkflow],
})

/**
 * The language's generations, on npm
 * The versions the language's home froze are its generations, by their number; one publishes its program and what its
 * program reaches of the engine's sources, as its record says, with the language it was frozen with, its launcher as
 * the package's command and the guides a project receives; it offers the language's modules by their names, and runs
 * with the libraries its program reaches, at the very versions it was made with (since g172).
 */
export const GenerationsOfTheLanguage = implementation({
  owner: "trame",
  implements: [FrozenVersions],
  deps: {
    project: TheProject, records: ReleaseRecords, reading: FileReading, trees: FileTrees, paths: Paths, layout: Layout, names: LanguageNames,
    start: ProjectStart, specifiers: NodeModuleSpecifiers, encodings: NodeEncodings,
  },
  body: code.file("./code/sdlc/generations-on-npm.ts"),
})

/**
 * Trame's generations published from a machine
 * libs/npm's commands, where Trame's commands run: npm-publish, publishing the newest generation, and npm-publish-all,
 * every project of the repository npm names (libs/npm 0.3.0); npm's source, its command line and Trame's names there are
 * the engine's own choices (ProjectsFromNpm), the repository's projects its propagation's (OurPropagation).
 */
export const GenerationsPublished = binding({
  owner: "trame",
  chooses: [PublishOnNpm, PublishAllOnNpm, GenerationsOfTheLanguage],
  environments: [Local],
  follows: [Command],
  serves: [ExecutableSpecification],
})

/**
 * On npm
 * The newest generation, published on npm as @acsai/trame unless npm holds it: by GitHub Actions at each push on main, by
 * trusted publishing, once a person published its first version from a machine. It proves the foundations: the
 * generation itself was proved by the shipment that froze it.
 */
export const OnNpm = shipment({ owner: "trame", target: "npm", ships: [TheEngine], deploys: [PublishOnNpm], environment: Local })

/**
 * How a generation is published on npm
 * At each push on main, on GitHub's Ubuntu 24.04 machine with Node.js 24, whose npm publishes by trusted publishing: its
 * job, named trame-npm, proves to npm with the workflow's identity which repository and which workflow publish. It
 * installs Poselia's packages too: the build it ships after plays the scenarios, which enter Poselia.
 */
export const NpmSettings = decision<WorkflowSettings>({
  owner: "trame",
  value: { on: { branches: ["main"] }, job: "trame-npm", alsoInstalls: ["apps/poselia"], runsOn: "ubuntu-24.04", node: 24, artefacts: { days: 1 }, runner: "github-actions", packages: true },
  rejected: {
    "Published from a person's machine at each generation": "a token would live on a machine, and nothing would say which workflow published",
    "Published by the advance that promotes it": "the promotion runs on a person's machine, before the pull request that brings it into main is reviewed",
  },
})

/**
 * The npm workflow
 * The workflow that publishes the newest generation on npm, written from the pipeline of the shipment it runs.
 */
export const NpmWorkflow = artifact({
  owner: "trame",
  path: ".github/workflows/trame-npm.yml",
  media: "application/yaml",
  producedBy: GitHubWorkflow,
  runs: OnNpm,
  settings: NpmSettings,
})

/**
 * The engine on npm
 * Each generation is published on npm: its program, what the program reaches and the language, with the libraries as
 * packages of their own (since g172).
 */
export const TheEngineOnNpm = adr({
  owner: "trame",
  context: "A project outside Trame's repository installs the engine from npm: npm must hold each generation with its language and its launcher, and the libraries it runs with, without how Trame makes its versions nor the people who make them.",
  consequences: "A generation records what its program reaches (engine.json, since g172); libs/npm's npm-publish publishes the newest one through GenerationsOfTheLanguage: its program, the sources it reaches, the language it was frozen with, its launcher as the package's command (npx trame), its libraries as dependencies at their very versions; from GitHub Actions at each push on main (OnNpm, NpmWorkflow).",
  rejected: {
    "One file, bundled with its libraries": "the libraries copied into it, never shared with a project that reads the same version, and nothing npm could check",
    "The whole generation as it is frozen": "Trame's making and its people would leave with it",
  },
  serves: [ExecutableSpecification],
  appliedBy: [GenerationsOfTheLanguage, GenerationsPublished, NpmSettings],
})

/**
 * The repository brought onto npm by one command
 * A person publishes the first version of every package of the repository, and attaches each one's workflow, with one
 * command at its root (libs/npm 0.3.0).
 */
export const PublishedFromTheRoot = adr({
  owner: "trame",
  context: "npm attaches a publisher of trust only to a package it holds: the first version of each package of the repository is a person's to publish, logged in to npm, then its workflow attached with a second factor. Typed project by project, that is a path into each library and npm's own commands, outside the graph that says which workflow publishes each package.",
  consequences: "Trame takes libs/npm's npm-publish-all with its npm-publish (GenerationsPublished): ./trame.sh npm-publish-all --first, at the repository's root, runs npm-publish in each project npm names, the language last, and attaches to each package the workflow its graph declares to run its shipment to npm. Run without --first, it publishes what npm does not hold yet.",
  rejected: {
    "npm-publish typed in each project": "a person walks the repository by hand, a path into each library, never what Trame's commands are",
    "npm-publish-all in place of npm-publish": "a project's workflow publishes that project alone",
    "The workflows attached by hand, on npm's site": "the graph says which workflow publishes each package: attached by hand, the two could differ",
  },
  serves: [ExecutableSpecification],
  appliedBy: [GenerationsPublished],
})

/**
 * The files that run it elsewhere
 * The workflows that check each pull request, make the site and publish the newest generation on npm, written by trame
 * ship from the graph and kept in the repository where GitHub finds them.
 */
export const RunnersWritten = shipment({
  owner: "trame",
  target: "repository",
  ships: [PullRequestWorkflow, SiteWorkflow, NpmWorkflow],
})

/**
 * How Trame's pull requests are opened
 * Into main, merged by the method the repository merges them by; whether a person merges one is Trame's way of merging
 * (OurWayOfMerging): a lock of one of the repository's projects changed.
 */
export const OurPullRequests = fn({
  owner: "trame", implements: [PullRequestSettings], serves: [ExecutableSpecification],
  deps: { repository: TheRepository, main: MainBranch, layout: Layout, projects: RepositoryProjects },
  body: ({ repository, main, layout, projects }) => ({
    repository: repository.name, base: main.branch, method: main.method, lock: layout.lock, projects: projects.map(({ name, dir }) => ({ name, dir })),
  }),
})

/**
 * Where Trame is on GitHub
 * Its repository, the branch its versions merge into, its documents at the repository's root: where the earlier days
 * and versions of its page are read.
 */
export const OurPlaceOnGitHub = fn({
  owner: "trame", implements: [PlaceOnGitHubSettings], serves: [ExecutableSpecification],
  deps: { repository: TheRepository, main: MainBranch, layout: Layout },
  body: ({ repository, main, layout }) => ({ repository: repository.name, branch: main.branch, path: layout.documents }),
})

/**
 * How a version is carried across Trame's repository
 * By trame.sh at its root, with the words of Trame's command line, across the repository's projects; the example at
 * the day of the scenarios.
 */
export const OurPropagation = fn({
  owner: "trame", implements: [PropagationSettings], serves: [ExecutableSpecification],
  deps: {
    layout: Layout, start: ProjectStart, typescript: TypeScript, posix: Posix, texts: Texts, line: TrameCommands, variables: TrameEnvironment, day: TestDay,
    projects: RepositoryProjects,
  },
  body: ({ layout, start, typescript, posix, texts, line, variables, day, projects }) => {
    // What an upgrade moves: the configuration, and the module of packages trame init writes (since g91).
    const [extension] = typescript.extensions
    const packages = extension === undefined ? [] : [texts.concat([layout.sources, posix.slash, start.references, extension])]
    return {
      engine: { launcher: layout.launcher, upgrade: line.upgrade, ship: line.ship, build: line.build, by: line.by, today: variables.today },
      configuration: layout.configuration,
      references: [layout.configuration, ...packages],
      projects: projects.map(({ scenarios, ...p }) => (scenarios ? { ...p, day } : p)),
    }
  },
})

/**
 * The commands Trame takes from std
 * pull-request, merge and propagate, on the machine and in a session of Claude Code, with Trame's settings.
 */
export const CommandsOfStd = binding({
  owner: "trame",
  chooses: [OpenPullRequest, MergePullRequest, Propagate, OurPullRequests, OurPropagation],
  environments: [Local, Session],
  follows: [Command],
  serves: [ExecutableSpecification],
  context: "Opening a pull request and carrying a version across the repository were done by hand, with gh and a loop of trame.sh, differently each time.",
  rejected: { "Commands of Trame's own": "any project of a repository opens pull requests: std writes them once, Trame chooses them" },
})

/**
 * The commands Trame takes from libs/commands
 * The commands every project runs (plan, build, snapshot, view, payload, export, dev), with what they need on a machine:
 * libs/commands' composition, taken whole (since commands 0.6.0), in the engine's process on the project the engine
 * prepared for it.
 */
export const CommandsWrittenOnce = binding({
  owner: "trame",
  takes: [CommandsOnAMachine],
  environments: [Local],
  serves: [ExecutableSpecification],
  context: "The engine's commands reached its modules directly: a project could neither choose them nor specialize them, and a command of its own could not compute what they computed.",
  consequences: "Chosen for Local only: the dispatch asks for no environment. The engine's own commands stay until the generation that removes them.",
})

/**
 * The repository's work on a machine
 * Git's command line for the branches, GitHub's for the pull requests, Node to run trame.sh in each project, and the
 * machine's files; on the machine and in a session.
 */
export const RepositoryWorkOnAMachine = binding({
  owner: "trame",
  chooses: [GitCliBranches, GitHubCliPullRequests, NodeProgramRuns, MachineFiles],
  environments: [Local, Session],
  follows: [Adapter],
  context: "A pull request is opened, and a version carried, from the repository checked out, with the rights of whoever runs it.",
})

/**
 * GitHub merges once it holds, asked by its command line
 * On a person's machine, gh pr merge --auto: GitHub's GraphQL.
 */
export const AutoMergeOnTheMachine = binding({
  owner: "trame",
  chooses: [AutoMergeByGitHubCli],
  environments: [Local],
  follows: [Adapter],
  context: "GitHub asks the automatic merge by GraphQL, which GitHub's command line calls with the token of the person.",
})

/**
 * GitHub merges once it holds, asked in a session
 * In a session of Claude Code, the route of its proxy: GraphQL is refused there.
 */
export const AutoMergeInASession = binding({
  owner: "trame",
  chooses: [AutoMergeInAClaudeSession],
  environments: [Session],
  follows: [Adapter],
  context: "A session's proxy refuses GitHub's GraphQL, and offers PUT on the pull request's ccr/auto_merge instead.",
})

/**
 * Trame's settings in the scenarios
 * In the scenarios, std's commands read Trame's settings as on the machine.
 */
export const OurSettingsInTheScenarios = binding({
  owner: "trame",
  chooses: [OurPullRequests, OurPropagation, OurSite, OurPlaceOnGitHub],
  environments: [Test],
  follows: [Strategy],
  context: "What the settings give is played before a command of std reads them on the machine.",
})

/**
 * Trame's history, on GitHub
 * Trame's page links to the commits of its main branch that changed its documents: each day and each version before,
 * as GitHub keeps them.
 */
export const OurHistoryOnGitHub = binding({
  owner: "trame",
  chooses: [HistoryOnGitHub],
  environments: [Local, Test],
  follows: [Plugin],
  serves: [ExecutableSpecification],
})

/**
 * Where Trame is, on the machine
 * Where its commands run, Trame's place on GitHub is the one its graph decides.
 */
export const OurPlaceChosen = binding({
  owner: "trame",
  chooses: [OurPlaceOnGitHub],
  environments: [Local],
  follows: [Strategy],
  serves: [ExecutableSpecification],
})

/**
 * Trame's page carries its day, and links to its history
 * Trame's exported page (its artifact, the root of its site) carries the day it is exported; its days and versions
 * before are the commits of its repository on GitHub, which the page links to.
 */
export const OurPageLinksItsHistory = adr({
  owner: "trame",
  context: "Trame's exported page carried every date its graph changes at and the last days something was given: it reached 20 MB, and its artifact could no longer be published.",
  consequences: "The page weighs what one day weighs. Each commit of main keeps Trame's documents and graph as they were: the page links to the commits that changed them, and a generation is the commit that froze it.",
  rejected: {
    "Every date in the page": "the page grows with the history, and a host refuses it past 16 MB",
    "Its history on Trame's site": "the site would keep a copy of each day the repository keeps already",
  },
  serves: [ExecutableSpecification],
  adopts: [HistoryWhereTheRepositoryKeepsIt],
  appliedBy: [OurHistoryOnGitHub, OurPlaceChosen],
})

/**
 * Trame's history is read on GitHub
 * Trame's page links to one place: the commits of its repository's main branch that changed its documents.
 */
export const OurHistoryLinked = scenario({
  owner: "trame",
  verifies: [OurPlaceOnGitHub, HistoryOnGitHub],
  env: Test,
  deps: { earlier: EarlierVersions, repository: TheRepository, main: MainBranch, layout: Layout, posix: Posix, messages: ScenarioMessages },
  body: ({ earlier, repository, main, layout, posix, messages }) => async (check) => {
    const places = earlier.map((e) => e.where().url)
    const [url] = places
    check(messages.ourHistoryLinked(), places.length === [url].length && [repository.name, main.branch, layout.documents].every((part) => !!url?.includes(posix.slash + part)))
  },
})

/**
 * Trame's settings, as std's commands read them
 * A pull request goes into main, merged as the repository merges, by GitHub once it holds unless it changes a lock of
 * one of the repository's projects; a version is carried by trame.sh with Trame's words, across each project, the
 * example at the day of the scenarios and it alone; the site is made in its directory from the graph of each project
 * GitHub's runners build, Trame's alone at its root, and from each app as its project gives it.
 */
export const OurCommandsSettled = scenario({
  owner: "trame",
  verifies: [OurPullRequests, OurPropagation, OurSite],
  env: Test,
  deps: {
    pulls: PullRequestSettings, carried: PropagationSettings, site: SiteSettings, files: SiteFiles, parts: TrameSiteParts, repository: TheRepository, main: MainBranch,
    projects: RepositoryProjects, layout: Layout, line: TrameCommands, day: TestDay, texts: Texts, messages: ScenarioMessages,
  },
  body: ({ pulls, carried, site, files, parts, repository, main, projects, layout, line, day, texts, messages }) => async (check) => {
    check(messages.ourPullRequestsSettled(), pulls.repository === repository.name && pulls.base === main.branch && pulls.method === main.method &&
      pulls.lock === layout.lock && pulls.projects.length === projects.length)
    const dated = carried.projects.filter((p) => p.day !== undefined)
    const [scenarios] = projects.filter((p) => p.scenarios)
    check(messages.ourPropagationSettled(), carried.engine.launcher === layout.launcher && carried.engine.upgrade === line.upgrade &&
      carried.configuration === layout.configuration && carried.projects.length === projects.length &&
      dated.length === [scenarios].length && dated.every((p) => p.day === day && p.name === scenarios?.name))
    const built = projects.filter((p) => p.runners !== undefined && !parts.apart.includes(p.name))
    const atTheRoot = site.graphs.filter((g) => g.at === texts.empty)
    check(messages.ourSiteSettled(), site.dir === files.path && site.engine.launcher === layout.launcher && site.engine.by === line.by &&
      site.graphs.length === built.length && atTheRoot.length === [layout].length && site.apps.length === parts.apps.length &&
      site.apps.every((a) => projects.some((p) => p.dir === a.dir)))
  },
})

// A generation advanced in one command (E3, P2b) ------------------------------------------------------------------------

/** What an advance assembles, for where, and the shipment the candidate then ships: named as the command line names them. */
export interface GenerationAdvance {
  readonly assembled: readonly string[]
  readonly environment: string
  readonly shipment: string
}

/**
 * How a generation advances
 * The generation in place assembles the engine's command line (the candidate) and Trame's SDLC (the programs of its
 * checks), for the machine; then the candidate ships the next generation, judging what it builds as the generation it
 * will be.
 */
export const HowAGenerationAdvances = decision<GenerationAdvance>({
  owner: "trame",
  value: { assembled: ["TrameCli", "TrameSdlc"], environment: "Local", shipment: "NextGeneration" },
  rejected: {
    "Each step typed by hand": "three commands and the candidate called by its path, in an order nothing checked (until g118)",
    "Shipped by the generation in place": "what it built would be judged by the engine that is leaving: evidence of another engine than the one pinned once it is deployed",
  },
})

/**
 * Advance
 * trame advance --by <name> [--accept] [--promote "what changes"]: the generation in place assembles the candidate and
 * Trame's SDLC, then the candidate ships the next generation with the rest of the line (it builds, compares, checks,
 * and with --promote freezes itself and moves the pins). It stops where an assembly fails.
 */
export const AdvanceAGeneration = entryPoint({
  owner: "trame",
  in: TrameSdlc, for: TheOperators,
  serves: [ExecutableSpecification],
  trigger: command("advance"),
  deps: {
    runs: ProgramRuns, currentProcess: Process, events: NodeEvents, exit: ExitStatus, layout: Layout, line: TrameCommands, advancing: HowAGenerationAdvances,
    candidate: EngineCandidate, typescript: TypeScript, names: ProgramNames, say: SdlcWords, posix: Posix, texts: Texts, sequences: Sequences,
  },
  body: code.file("./code/sdlc/advance-a-generation.ts"),
})

/**
 * Who advances, and what changes
 * What the scenario of the advance types after its name.
 */
export const AdvanceSample = decision<{ person: string; what: string }>({
  owner: "trame",
  value: { person: "claude", what: "A change" },
})

/**
 * A generation advanced in one command
 * Without a name, nothing is assembled; with one, the generation in place assembles the candidate and Trame's SDLC for
 * the machine, in that order, then the candidate is started on the next generation's shipment with the rest of the
 * line, its launcher leading the names of the packages; its status is the command's.
 */
export const AdvancedInOneCommand = scenario({
  owner: "trame",
  verifies: [AdvanceAGeneration],
  env: Test,
  deps: {
    advance: AdvanceAGeneration, runs: ProgramRunsKept, processLog: ProcessLog, line: TrameCommands, advancing: HowAGenerationAdvances, sample: AdvanceSample,
    names: ProgramNames, exit: ExitStatus, texts: Texts, messages: ScenarioMessages,
  },
  body: ({ advance, runs, processLog, line, advancing, sample, names, exit, texts, messages }) => async (check) => {
    const refused = await advance({ params: {}, body: { args: [] } })
    check(messages.advanceNeedsAName(), refused.status === exit.failure && runs.runs().length === processLog.started().length)
    processLog.answer(texts.empty, exit.success)
    const rest = [line.by, sample.person, line.promote, sample.what]
    const done = await advance({ params: {}, body: { args: rest } })
    const assembled = runs.runs().map((r) => JSON.stringify(r.args))
    const expected = advancing.assembled.map((c) => JSON.stringify([line.assemble, c, line.env, advancing.environment]))
    const [started] = processLog.started()
    check(messages.advanceAssemblesThenShips(), done.status === exit.success && JSON.stringify(assembled) === JSON.stringify(expected) &&
      JSON.stringify(started?.args) === JSON.stringify([line.ship, advancing.shipment, ...rest]) && !!started?.program.includes(names.launcher))
  },
})

/**
 * D2, decided on 4 and 5 December: the repository's site is published on GitHub Pages by its workflow (SiteWorkflow)
 */
export const MainBranchAmendment = amend(MainBranch, { value: { pages: true } }, { owner: "claude", why: "D2, decided on 4 and 5 December: the repository's site is published on GitHub Pages by its workflow (SiteWorkflow)", from: "2026-12-05" })

/**
 * C7: libs/access is a project of the repository; its check is required on each pull request
 */
export const MainBranchAmendment2 = amend(MainBranch, { value: { checks: ["trame", "std", "ci", "data", "team", "machine", "commands", "documents", "judgment", "access", "reservations", "poselia"] } }, { owner: "claude", why: "C7: libs/access is a project of the repository; its check is required on each pull request", from: "2026-12-07" })

/**
 * C7: libs/access is a project of the repository, whose graph the site exports
 */
export const SiteOnGitHubAmendment = amend(SiteOnGitHub, { value: { alsoInstalls: ["std", "ci", "libs/team", "libs/data", "libs/machine", "libs/judgment", "libs/commands", "libs/documents", "libs/access", "examples/reservations", "apps/poselia"] } }, { owner: "claude", why: "C7: libs/access is a project of the repository, whose graph the site exports", from: "2026-12-07" })

/**
 * C7: libs/access is a project of the repository, carried after the libraries it imports
 */
export const RepositoryProjectsAmendment = amend(RepositoryProjects, { value: [{ name: "trame", dir: ".", runners: "RunnersWritten", reads: ["reservations"] }, { name: "std", dir: "std", runners: "RunnersWritten" }, { name: "ci", dir: "ci", runners: "RunnersWritten" }, { name: "team", dir: "libs/team", runners: "RunnersWritten" }, { name: "data", dir: "libs/data", runners: "RunnersWritten" }, { name: "machine", dir: "libs/machine", runners: "RunnersWritten" }, { name: "judgment", dir: "libs/judgment", runners: "RunnersWritten" }, { name: "commands", dir: "libs/commands", runners: "RunnersWritten" }, { name: "documents", dir: "libs/documents", runners: "RunnersWritten" }, { name: "access", dir: "libs/access", runners: "RunnersWritten" }, { name: "geometry", dir: "libs/geometry" }, { name: "reservations", dir: "examples/reservations", runners: "RunnersWritten", scenarios: true }, { name: "poselia", dir: "apps/poselia", runners: "RunnersWritten" }] }, { owner: "claude", why: "C7: libs/access is a project of the repository, carried after the libraries it imports", from: "2026-12-07" })

/**
 * C4: libs/signatures is a project of the repository; its check is required on each pull request
 */
export const MainBranchAmendment3 = amend(MainBranch, { value: { checks: ["trame", "std", "ci", "data", "team", "machine", "commands", "documents", "judgment", "access", "signatures", "reservations", "poselia"] } }, { owner: "claude", why: "C4: libs/signatures is a project of the repository; its check is required on each pull request", from: "2026-12-10", replaces: [MainBranchAmendment2] })

/**
 * Poselia's check no longer required
 * Decided on 19 December (ADR ApartFromTrame): a pull request into main passes the checks of Trame's projects; Poselia's
 * own still runs, and keeps from merging nothing of Trame's.
 */
export const MainBranchAmendment4 = amend(MainBranch, { value: { checks: ["trame", "std", "ci", "data", "team", "machine", "commands", "documents", "judgment", "access", "signatures", "reservations"] } }, { owner: "trame", why: "Poselia uses Trame and is not part of it: its check, failing, would keep any pull request of Trame's from merging", from: "2026-12-19", replaces: [MainBranchAmendment3] })

/**
 * libs/npm's check required
 * Decided on 19 December: libs/npm is a project of Trame's since 16 December (RepositoryProjects), and its check runs on
 * every pull request; a pull request into main passes it as it passes the checks of Trame's other projects.
 */
export const MainBranchAmendment5 = amend(MainBranch, { value: { checks: ["trame", "std", "ci", "data", "team", "machine", "commands", "documents", "judgment", "npm", "access", "signatures", "reservations"] } }, { owner: "trame", why: "libs/npm joined Trame's projects on 16 December without its check joining those MainBranch requires", from: "2026-12-19", replaces: [MainBranchAmendment4] })

/**
 * C4: libs/signatures is a project of the repository, whose graph the site exports
 */
export const SiteOnGitHubAmendment2 = amend(SiteOnGitHub, { value: { alsoInstalls: ["std", "ci", "libs/team", "libs/data", "libs/machine", "libs/judgment", "libs/commands", "libs/documents", "libs/access", "libs/signatures", "examples/reservations", "apps/poselia"] } }, { owner: "claude", why: "C4: libs/signatures is a project of the repository, whose graph the site exports", from: "2026-12-10", replaces: [SiteOnGitHubAmendment] })

/**
 * The site's workflow installs nothing of Poselia's
 * Decided on 19 December (ADR ApartFromTrame): the site exports neither Poselia's graph nor its page. The description
 * of when the site is made, published, still says it delivers Poselia's page again: it no longer does.
 */
export const SiteOnGitHubAmendment3 = amend(SiteOnGitHub, { value: { alsoInstalls: ["std", "ci", "libs/team", "libs/data", "libs/machine", "libs/judgment", "libs/commands", "libs/documents", "libs/access", "libs/signatures", "examples/reservations"] } }, { owner: "trame", why: "Poselia apart from Trame's site: the site exports neither its graph nor its page, and installs nothing of Poselia's", from: "2026-12-19", replaces: [SiteOnGitHubAmendment2] })

/**
 * C4: libs/signatures is a project of the repository, carried after the libraries it imports
 */
export const RepositoryProjectsAmendment2 = amend(RepositoryProjects, { value: [{ name: "trame", dir: ".", runners: "RunnersWritten", reads: ["reservations"] }, { name: "std", dir: "std", runners: "RunnersWritten" }, { name: "ci", dir: "ci", runners: "RunnersWritten" }, { name: "team", dir: "libs/team", runners: "RunnersWritten" }, { name: "data", dir: "libs/data", runners: "RunnersWritten" }, { name: "machine", dir: "libs/machine", runners: "RunnersWritten" }, { name: "judgment", dir: "libs/judgment", runners: "RunnersWritten" }, { name: "commands", dir: "libs/commands", runners: "RunnersWritten" }, { name: "documents", dir: "libs/documents", runners: "RunnersWritten" }, { name: "access", dir: "libs/access", runners: "RunnersWritten" }, { name: "signatures", dir: "libs/signatures", runners: "RunnersWritten" }, { name: "geometry", dir: "libs/geometry" }, { name: "reservations", dir: "examples/reservations", runners: "RunnersWritten", scenarios: true }, { name: "poselia", dir: "apps/poselia", runners: "RunnersWritten" }] }, { owner: "claude", why: "C4: libs/signatures is a project of the repository, carried after the libraries it imports", from: "2026-12-10", replaces: [RepositoryProjectsAmendment] })

/**
 * Trame in public: libs/npm is a project of the repository, carried after the libraries it imports
 */
export const RepositoryProjectsAmendment3 = amend(RepositoryProjects, { value: [{ name: "trame", dir: ".", runners: "RunnersWritten", reads: ["reservations"] }, { name: "std", dir: "std", runners: "RunnersWritten" }, { name: "ci", dir: "ci", runners: "RunnersWritten" }, { name: "team", dir: "libs/team", runners: "RunnersWritten" }, { name: "data", dir: "libs/data", runners: "RunnersWritten" }, { name: "machine", dir: "libs/machine", runners: "RunnersWritten" }, { name: "judgment", dir: "libs/judgment", runners: "RunnersWritten" }, { name: "commands", dir: "libs/commands", runners: "RunnersWritten" }, { name: "documents", dir: "libs/documents", runners: "RunnersWritten" }, { name: "npm", dir: "libs/npm", runners: "RunnersWritten" }, { name: "access", dir: "libs/access", runners: "RunnersWritten" }, { name: "signatures", dir: "libs/signatures", runners: "RunnersWritten" }, { name: "geometry", dir: "libs/geometry" }, { name: "reservations", dir: "examples/reservations", runners: "RunnersWritten", scenarios: true }, { name: "poselia", dir: "apps/poselia", runners: "RunnersWritten" }] }, { owner: "claude", why: "Trame in public: libs/npm is a project of the repository, carried after the libraries it imports", from: "2026-12-16", replaces: [RepositoryProjectsAmendment2] })

/**
 * Trame reads Poselia: its scenarios compile it
 */
export const RepositoryProjectsAmendment4 = amend(RepositoryProjects, { value: [{ name: "trame", dir: ".", runners: "RunnersWritten", reads: ["reservations", "poselia"] }, { name: "std", dir: "std", runners: "RunnersWritten" }, { name: "ci", dir: "ci", runners: "RunnersWritten" }, { name: "team", dir: "libs/team", runners: "RunnersWritten" }, { name: "data", dir: "libs/data", runners: "RunnersWritten" }, { name: "machine", dir: "libs/machine", runners: "RunnersWritten" }, { name: "judgment", dir: "libs/judgment", runners: "RunnersWritten" }, { name: "commands", dir: "libs/commands", runners: "RunnersWritten" }, { name: "documents", dir: "libs/documents", runners: "RunnersWritten" }, { name: "npm", dir: "libs/npm", runners: "RunnersWritten" }, { name: "access", dir: "libs/access", runners: "RunnersWritten" }, { name: "signatures", dir: "libs/signatures", runners: "RunnersWritten" }, { name: "geometry", dir: "libs/geometry" }, { name: "reservations", dir: "examples/reservations", runners: "RunnersWritten", scenarios: true }, { name: "poselia", dir: "apps/poselia", runners: "RunnersWritten" }] }, { owner: "claude", why: "Trame's scenarios compile Poselia: what Trame reads is installed with it (g175), and carried before it", from: "2026-12-18", replaces: [RepositoryProjectsAmendment3] })

/**
 * Trame reads the application of its scenarios, its own
 * Trame's scenarios run an application's commands on examples/staged, which Trame keeps: Poselia, which uses Trame, is
 * read by nothing of Trame's any more.
 */
export const RepositoryProjectsAmendment5 = amend(RepositoryProjects, { value: [{ name: "trame", dir: ".", runners: "RunnersWritten", reads: ["reservations", "staged"] }, { name: "std", dir: "std", runners: "RunnersWritten" }, { name: "ci", dir: "ci", runners: "RunnersWritten" }, { name: "team", dir: "libs/team", runners: "RunnersWritten" }, { name: "data", dir: "libs/data", runners: "RunnersWritten" }, { name: "machine", dir: "libs/machine", runners: "RunnersWritten" }, { name: "judgment", dir: "libs/judgment", runners: "RunnersWritten" }, { name: "commands", dir: "libs/commands", runners: "RunnersWritten" }, { name: "documents", dir: "libs/documents", runners: "RunnersWritten" }, { name: "npm", dir: "libs/npm", runners: "RunnersWritten" }, { name: "access", dir: "libs/access", runners: "RunnersWritten" }, { name: "signatures", dir: "libs/signatures", runners: "RunnersWritten" }, { name: "geometry", dir: "libs/geometry" }, { name: "reservations", dir: "examples/reservations", runners: "RunnersWritten", scenarios: true }, { name: "staged", dir: "examples/staged" }, { name: "poselia", dir: "apps/poselia", runners: "RunnersWritten" }] }, { owner: "claude", why: "Trame's scenarios run an application's commands on examples/staged, Trame's own, instead of Poselia, which uses Trame", from: "2026-12-18", replaces: [RepositoryProjectsAmendment4] })

/**
 * The pull requests' workflow installs nothing besides
 * What Trame reads is installed by the rule of the engine (g175): the directory listed by hand leaves the settings.
 */
export const PoseliaNoLongerListedForPullRequests = removal(PullRequestsOnGitHub, "value.alsoInstalls", {
  owner: "claude",
  why: "Trame reads Poselia, as the repository's projects say: the engine installs its packages (g175), and nothing reads this list for it any more",
  from: "2026-12-18",
})

/**
 * The workflow that publishes on npm installs nothing besides
 * What Trame reads is installed by the rule of the engine (g175): the directory listed by hand leaves the settings.
 */
export const PoseliaNoLongerListedForNpm = removal(NpmSettings, "value.alsoInstalls", {
  owner: "claude",
  why: "Trame reads Poselia, as the repository's projects say: the engine installs its packages (g175), and nothing reads this list for it any more",
  from: "2026-12-18",
})
