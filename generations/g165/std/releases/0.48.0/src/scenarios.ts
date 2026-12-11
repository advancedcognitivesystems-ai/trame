/** Standard library · Scenarios */

import { environment } from "#trame/kinds/environment"
import { binding } from "#trame/kinds/binding"
import { decision } from "#trame/kinds/decision"
import { catalog } from "#trame/kinds/catalog"
import { scenario } from "#trame/kinds/scenario"
import { adr } from "#trame/kinds/adr"
import { SharedOperations, RealizedOnce } from "./product"
import { SeededDraws } from "./algorithms"
import {
  PreferencesStore, MemoryPreferences, SpeechVoice, SpeechHeard, WrittenSpeech, ScreenAwake, ScreenKeptAwake, AwakeInMemory, AnimationFrames, TimeTurned,
  FramesByHand,
} from "./platform"
import { EarlierVersions, Files, FilesKept, FilesInMemory, HeadlessBrowser, BrowserScripted, BrowserInMemory, ProgramRunsInMemory, ProgramRunsKept, AnswersInJson, CommandLines, CommandLineRead, LongOptions, LineWords, StandardOptions } from "./tooling"
import { JsonFormatting } from "./text"
import type { Document } from "#trame/kernel"
import type { Trigger } from "#trame/kinds/entry-point"
import { fn } from "#trame/kinds/function"
import {
  OpenPullRequest, MergePullRequest, Propagate, PullRequestSettings, PropagationSettings, CommandWords, BringBack, BringingBackSettings, MakeSite, SiteSettings,
  type PullRequestWay, type Propagation, type BringingBackWay, type SiteWay,
} from "./commands"
import { BranchesInMemory, BranchesKept, PullRequestsInMemory, PullRequestsKept, RunsInMemory, RunsKept, type PullRequestOpen, type RunKept } from "./repository"
import { Merging, MergedByAPerson, MergedWhenItHolds, MergedUnlessDecided, PlaceOnGitHubSettings, HistoryOnGitHub, type PlaceOnGitHub } from "./repository"
import { Strategy, Adapter, Plugin } from "./patterns"
import { ReadByTheEngine, LanguageReading, EvidenceInMemory, EvidenceKept } from "./engine"
import type { BroughtAnswer } from "#trame/kernel"
import { TheClock, Waiting, HttpServing, LinesPrinted, ServerKept, LinesKept, ClockStopped, ServerInMemory, LinesInMemory, MachineTimers, ScenarioInstant } from "./running"
import { NodeEvents } from "./system"
import { Texts } from "./algebra"
import { HtmlMarkup, CssStyleSheets, TypeScript } from "./languages"
import { Counts, Sequences } from "./algebra"
import { ExitStatus, Posix } from "./system"
import { RepositoryApi, RepositoryKept, RepositoryInMemory, RepositoryCompared, EnvironmentCompared } from "./repository"
import { AsTheLanguageSays } from "#judgment/hardening"
import { TheCaller, CallerInMemory } from "./access"
import type { EnvironmentSettings, EnvironmentState, RepositorySettings, RepositoryState } from "./repository"
import { PullRequests } from "./repository"

// What the library offers to scenarios is code like the rest: its realizations kept in memory are played here, against
// the contract of their ports, and its draws against what they promise. Its realizations on a device or a machine are
// chosen, and verified, by the projects that run them.

/**
 * Test
 * Where the library's scenarios run: its realizations kept in memory.
 */
export const Test = environment({ owner: "trame", evaluates: true })

/**
 * In memory
 * In the library's scenarios, each port of a device or of the tooling is answered by its realization kept in memory.
 */
export const InMemory = binding({
  owner: "trame",
  chooses: [
    MemoryPreferences, WrittenSpeech, AwakeInMemory, FramesByHand, FilesInMemory, BrowserInMemory, RepositoryInMemory, BranchesInMemory, PullRequestsInMemory,
    ProgramRunsInMemory, ClockStopped, ServerInMemory, LinesInMemory, RunsInMemory, EvidenceInMemory, CallerInMemory, MergedUnlessDecided,
  ],
  environments: [Test],
  follows: [Strategy],
  serves: [RealizedOnce],
  context: "A realization kept in memory is what a project's scenarios run in place of the device: it must keep its port's promise.",
})

/**
 * Waiting on the machine
 * In the library's scenarios, a function waited for is called by Node.js's timers: a scenario waits as a person would.
 */
export const WaitingAsAPersonWould = binding({
  owner: "trame",
  chooses: [MachineTimers],
  environments: [Test],
  follows: [Adapter],
  serves: [RealizedOnce],
  context: "A wait kept in memory would call at once what a person waits for: the scenario would no longer wait.",
})

/**
 * Read by the engine that builds
 * Where the library's build evaluates, its languages (HTML, CSS) are read by the engine that compiles it: their
 * examples, and what the syntax elements of a library write in them.
 */
export const ReadInTheEngine = binding({
  owner: "trame",
  chooses: [ReadByTheEngine],
  environments: [Test],
  follows: [Adapter],
  serves: [RealizedOnce],
  context: "Reading a language is the engine's: the grammar and its reader are the engine's packages, which no library carries.",
})

/**
 * Judged as the language says
 * Where the library's build evaluates, it raises nothing: each problem as the language judges it.
 */
export const LanguageJudgment = binding({
  owner: "trame",
  chooses: [AsTheLanguageSays],
  environments: [Test],
  follows: [Strategy],
  serves: [RealizedOnce],
  context: "The library raises nothing the language does not: its warnings are points to watch, as in any project that says nothing.",
})

/**
 * The language of the library's scenarios
 */
export const ScenarioLanguage = decision<{ tag: string }>({ owner: "trame", value: { tag: "en-GB" } })

/**
 * What the library's scenarios check
 */
export const ScenarioChecks = catalog({
  owner: "trame",
  language: ScenarioLanguage,
  messages: () => ({
    sameSeedSameDraws: () => "The same seed draws the same numbers, a text the same seed",
    lineReadByName: () => "A command's line is read by what it declares: its arguments in their order, its options by name, std's apart",
    lineRefused: () => "A line that lacks an argument the command needs, or names an option nobody declares, is refused in the library's words",
    answerWritten: () => "Documents a command answers are written in the format the line names, the first chosen when it names none; a word nobody chose is refused",
    languageRead: (language: string) => `The engine loads ${language}'s grammar and its queries, which use only the predicates tree-sitter evaluates`,
    textReadBack: () => "A style sheet written is read back: the variables it uses are those it writes; one cut short does not follow the grammar",
    clockStopped: () => "The clock of the scenarios shows one instant, always",
    callerKept: () => "Within a scope, the work reads its caller; after it, and after work that fails, the scope before it is back",
    historyOnGitHub: () => "A project's earlier versions are read on GitHub: the commits of its branch that changed its documents",
    siteNeedsAPerson: () => "Without a person to make it for, no site is made, and the library says how to name them",
    siteMade: () => "Each project's graph is exported into the site from its directory, then the app is delivered and shipped to the site for the same person, and its file is served there",
    siteStops: () => "A step that fails stops the site there, and the library says which",
    runRefused: () => "A run that cannot be read, or that kept nothing, is refused in the library's words",
    unattestedLeft: () => "An artefact one of whose files GitHub does not attest is left, and said; the others reach the engine",
    nothingAttested: () => "A run none of whose artefacts GitHub attests whole is refused, and nothing reaches the engine",
    runBroughtBack: () => "An attested run hands each artefact's files to the engine, and says what it added in all",
    engineRefusalStops: () => "A refusal of the engine stops the command at the artefact it refused",
    served: () => "A server started in memory listens on the port it was given",
    servedPosted: () => "A text posted reaches the server, which answers it once it has read it all: its status, its headers and what it wrote",
    waitedFor: () => "A function waited for is called once the time has passed; one given up never is",
    linesKept: () => "The lines a command prints as it goes are kept, in order",
    otherSeedOthers: () => "Another seed draws others",
    integersWithin: (lo: number, hi: number) => `Integers drawn between ${lo} and ${hi} stay between them, and reach both`,
    weightedByWeight: () => "An element is drawn by its weight: one that weighs nothing never is; nothing from a list that weighs nothing",
    preferencesKept: () => "A preference set is read back, another stays unset",
    speechHeard: () => "What the voice says is heard, in its language",
    awakeKept: () => "The screen is kept awake, then released",
    framesTurned: () => "Time turned by hand calls each frame started with the seconds since its start, until it stops",
    filesKept: () => "A file written exists, is read back, copied, fingerprinted alike, and kept for the scenario",
    pageShown: () => "A page scripted shows what it was given: its elements, their text, its errors; the clicks and the choices are kept",
    repositoryLeft: () => "A repository left by hand is read back as it was left, and differs from the settings where it does",
    repositoryApplied: () => "Settings applied are kept, and the repository read back holds them all, its pages when asked",
    environmentMissing: () => "An environment nobody set is missing",
    environmentSet: () => "An environment set is read back as set, and holds its settings",
    environmentDiffers: () => "An environment with other reviewers and branches differs from the settings in both",
    pullRequestMerging: () => "A branch that changes nothing people decided is pushed, its pull request opened into the base, and GitHub asked to merge it once it holds",
    pullRequestDecided: () => "A branch that changes a project's lock gets its pull request, which a person merges: GitHub is not asked",
    pullRequestFound: () => "A branch whose pull request is open finds it, and opens no other",
    pullRequestOnTheBase: () => "On the base itself, nothing is pushed nor opened",
    mergeWaitsForChecks: () => "A pull request is not merged while no check ran on its last commit, nor while one failed or still runs",
    mergedOnceItHolds: () => "Once its checks passed, it is merged by the method decided, saying whose decisions it changes, and the base is checked out as the repository has it",
    mergedOnce: () => "A pull request merged is no longer open: merging it again is refused",
    propagatedInOrder: () => "Each project is carried after the libraries it imports and the projects it reads, built at its day when it has one",
    runnersWhenMoved: () => "Its files that run elsewhere are written again only where the upgrade moved a reference",
    propagationStops: () => "A step that fails stops the propagation there, saying where",
    bringBackUsage: () => "Without a run named, nothing is brought back, and the library says how to name one",
    siteFileMissing: () => "An app whose delivery wrote no file stops the site, saying which file",
    siteShipStops: () => "An app its project cannot ship to the site stops it there",
    siteExportStops: () => "A graph that cannot be exported stops the site before any app",
    propagateUsage: () => "Without a person to carry the versions for, nothing is carried, and the library says how to name them",
    withoutDescriptions: () => "A project without a configuration, or whose configuration names no library, imports nothing: it is carried by what it reads alone",
    propagationStopsWriting: () => "Files that run elsewhere that cannot be written again stop the propagation there",
    propagationStopsBuilding: () => "A build that fails stops the propagation there",
    pullRequestUsage: () => "Without a title, no pull request is opened, and the library says how to give one",
    pullRequestDescribed: () => "What a pull request changes, when given, opens its description",
    notPushed: () => "A branch git cannot push opens nothing",
    changesUnread: () => "A branch whose changes cannot be read opens nothing",
    openRefused: () => "A pull request GitHub refuses to open is said refused",
    mergeOnceItHoldsRefused: () => "When GitHub refuses to merge it once it holds, the pull request found is still given, and the refusal said",
    mergeUsage: () => "A pull request named otherwise than by its number is refused, saying how to name it",
    noPullRequest: () => "A branch without a pull request has nothing to merge",
    pullRequestUnknown: () => "A number GitHub does not know is said unread",
    checksUnread: () => "A pull request whose checks cannot be read is not merged",
    filesUnread: () => "A pull request whose files cannot be read is merged as one that changes nothing people decided",
    mergeRefused: () => "A merge GitHub refuses is said refused, and nothing is merged",
    mergedFromElsewhere: () => "Merged by its number from another branch, the base is not checked out",
    baseNotUpdated: () => "When the base cannot be checked out after the merge, it is said",
    pullRequestsUnknown: () => "The files of a pull request nobody opened, or of one whose files nobody said, are none",
    repositoryUnknown: () => "A repository nobody set is read as unprotected, with nothing set",
    repositoryRefused: () => "Settings GitHub refuses are not applied, and the refusal is answered",
    environmentRefused: () => "An environment GitHub refuses to set is not set, and the refusal is answered",
    environmentKept: () => "An environment GitHub keeps otherwise is read back as GitHub keeps it, whatever was asked",
    filesMissing: () => "A file never written reads empty, is copied empty, and is fingerprinted as an empty text",
    pageUnscripted: () => "A page the scenario wrote nothing for shows nothing and raises no error; a selector a page lacks finds nothing",
    noServer: () => "A request before any server listens is refused",
    servedWithoutLastChunk: () => "An answer ended without a last chunk gives what was written before",
    lineWithoutDeclaration: () => "A line of a command that declares nothing, or of another trigger, is read with no argument nor option of its own",
    lineSwitches: () => "An option that takes no value is true when named; one that takes a value, named last, is true too",
    routeKept: () => "A route triggered otherwise than by a command is kept as it is",
    answersAsTheyAre: () => "An answer that holds no documents is given back as it is; a request without its line reads an empty one",
    severalDocuments: () => "Several documents are written in JSON as their list",
    formatNone: () => "Where no format is chosen, documents are refused, saying so",
  }),
})

/**
 * What the library's scenarios are given
 * Two seeds and a text; how many numbers to draw, between which bounds; items and their weights; a preference and a
 * value; a sentence and its language; the seconds turned; a file, its text and its copy; a page, a selector, a text, an
 * error.
 */
export const ScenarioData = decision<{
  seeds: number[]; text: string; draws: number; bounds: { lo: number; hi: number }
  weighted: { item: string; weight: number }[]; never: string
  preference: { name: string; value: string; unset: string }
  sentence: { text: string; language: string }
  turned: number[]
  file: { path: string; text: string; copy: string; missing: string }
  page: { path: string; selector: string; count: number; text: string; error: string; language: string; unscripted: string; lacking: string }
  repository: { name: string; settings: RepositorySettings; left: RepositoryState; differs: string[]; other: string; refusal: string }
  environment: { settings: EnvironmentSettings; other: EnvironmentSettings; differs: string[]; kept: EnvironmentState }
  pullRequest: {
    way: PullRequestWay; branch: string; title: string; free: string[]; decided: string[]; open: PullRequestOpen; elsewhere: string; check: string
    description: string; notANumber: string; unknown: number; unopened: string
  }
  propagation: {
    settings: Propagation; by: string; person: string; described: Record<string, string>; order: string[]; moves: { dir: string; path: string; to: string }
    bare: { path: string; text: string; dir: string }
  }
  callers: { person: string; other: string }
  site: { settings: SiteWay; by: string; person: string; page: string; app: string; exports: { dir: string; page: string }[]; served: string }
  bringing: { way: BringingBackWay; run: string; unread: string; empty: string; doubted: string; unattested: string; refused: string; kept: RunKept[]; answers: BroughtAnswer[]; refusal: string }
  sheet: { written: string; cut: string }
  served: { port: number; path: string; status: number; header: string; media: string; text: string; wait: number }
  history: { place: PlaceOnGitHub; url: string; name: string }
}>({
  owner: "trame",
  value: {
    seeds: [1, 2], text: "a seed", draws: 200, bounds: { lo: 1, hi: 6 },
    weighted: [{ item: "never", weight: 0 }, { item: "light", weight: 1 }, { item: "heavy", weight: 3 }], never: "never",
    preference: { name: "voice", value: "off", unset: "pace" },
    sentence: { text: "Breathe in", language: "en" },
    turned: [0.5, 0.25],
    file: { path: "dist/page.html", text: "<p>a page</p>", copy: "public/index.html", missing: "dist/none.html" },
    page: {
      path: "dist/page.html", selector: ".poses li", count: 12, text: "Mountain", error: "The page broke", language: "fr", unscripted: "dist/other.html",
      lacking: ".sequences li",
    },
    repository: {
      name: "owner/project",
      settings: { branch: "main", checks: ["project", "library"], upToDate: false, approvals: 1, method: "merge", autoMerge: true, deletesMerged: true, pages: true },
      left: { methods: ["merge", "squash"], autoMerge: false, deletesMerged: true, protected: false, checks: ["library"], upToDate: false },
      differs: ["methods", "autoMerge", "protected", "approvals", "checks"],
      other: "owner/other", refusal: "Must have admin rights to Repository.",
    },
    environment: {
      settings: { name: "public", reviewers: ["someone"], branch: "main" },
      other: { name: "public", reviewers: ["someone", "else"], branch: "release" },
      differs: ["reviewers", "branches"],
      kept: { reviewers: [], branches: [] },
    },
    pullRequest: {
      way: {
        repository: "owner/project", base: "main", method: "merge", lock: "trame.lock",
        projects: [{ name: "project", dir: "." }, { name: "app", dir: "apps/app" }],
      },
      branch: "work", title: "A change",
      free: ["src/product.ts", "apps/app/src/app.ts"], decided: ["apps/app/trame.lock", "apps/app/src/app.ts"],
      open: { number: 7, url: "https://github.com/owner/project/pull/7" }, elsewhere: "more-work", check: "project",
      description: "Why it changes", notANumber: "seven", unknown: 99, unopened: "unopened",
    },
    propagation: {
      settings: {
        engine: { launcher: "trame.sh", upgrade: "upgrade", ship: "ship", build: "build", by: "--by", today: "TRAME_TODAY" },
        configuration: "trame.json",
        references: ["trame.json", "src/packages.ts"],
        projects: [
          { name: "project", dir: ".", reads: ["example"], runners: "RunnersWritten" },
          { name: "example", dir: "examples/example", day: "2026-10-30", runners: "RunnersWritten" },
          { name: "app", dir: "apps/app", runners: "RunnersWritten" },
          { name: "lib", dir: "libs/lib" },
        ],
      },
      by: "--by", person: "ada",
      described: {
        "./trame.json": "{\"libraries\":{\"lib\":\"libs/lib\"}}",
        "examples/example/trame.json": "{\"libraries\":{\"lib\":\"../../libs/lib\",\"app\":\"../../apps/app\"}}",
        "apps/app/trame.json": "{\"libraries\":{\"lib\":{\"path\":\"../../libs/lib\",\"version\":\"0.1.0\"}}}",
        "libs/lib/trame.json": "{\"libraries\":{\"app\":{\"path\":\"../../apps/app\",\"version\":\"0.1.0\"}}}",
      },
      order: ["app", "lib", "example", "project"],
      moves: { dir: "apps/app", path: "apps/app/trame.json", to: "{\"libraries\":{\"lib\":{\"path\":\"../../libs/lib\",\"version\":\"0.2.0\"}}}" },
      bare: { path: "examples/example/trame.json", text: "{}", dir: "examples/example" },
    },
    callers: { person: "ada", other: "grace" },
    site: {
      settings: {
        engine: { launcher: "trame.sh", export: "export", deliver: "deliver", ship: "ship", by: "--by", for: "--for" },
        dir: "site",
        graphs: [{ dir: ".", at: "" }, { dir: "libs/lib", at: "graphs/lib" }],
        apps: [{ dir: "apps/app", shipment: "OnTheSite", file: "dist/app.html", at: "app" }],
      },
      by: "a-runner", person: "ada", page: "<p>the app</p>", app: "apps/app/dist/app.html",
      exports: [{ dir: ".", page: "site/index.html" }, { dir: "libs/lib", page: "../../site/graphs/lib/index.html" }],
      served: "site/app/index.html",
    },
    bringing: {
      way: { repository: "owner/project" },
      run: "41", unread: "40", empty: "42", doubted: "43", unattested: "45", refused: "44",
      kept: [
        { artefact: "preview-evidence", files: [{ path: "sdlc.json", text: "{\"records\":[]}", attested: true }, { path: "shipments/Preview.json", text: "{}", attested: true }] },
        { artefact: "public-evidence", files: [{ path: "sdlc.json", text: "{\"records\":[]}", attested: true }] },
      ],
      answers: [{ records: 2, dossiers: 1 }, {}],
      refusal: "a seal is broken",
    },
    sheet: { written: ":root { --ink: black; } p { color: var(--ink); }", cut: "p { color: var(--ink" },
    served: { port: 4173, path: "/", status: 200, header: "content-type", media: "text/plain", text: "a page", wait: 10 },
    history: {
      place: { repository: "owner/project", branch: "main", path: "libs/a-library/docs" },
      url: "https://github.com/owner/project/commits/main/libs/a-library/docs", name: "GitHub",
    },
  },
})

/**
 * How the scenarios' pull requests are opened
 * The settings of pull-request in the library's scenarios: a repository, its base and its two projects.
 */
export const ScenarioPullRequests = fn({
  owner: "trame", implements: [PullRequestSettings], serves: [RealizedOnce],
  deps: { data: ScenarioData },
  body: ({ data }) => data.pullRequest.way,
})

/**
 * How the scenarios' versions are carried
 * The settings of propagate in the library's scenarios: four projects, one read by the root, one built at its day.
 */
export const ScenarioPropagation = fn({
  owner: "trame", implements: [PropagationSettings], serves: [RealizedOnce],
  deps: { data: ScenarioData },
  body: ({ data }) => data.propagation.settings,
})

/**
 * Where the scenarios' runs are brought back from
 * The settings of bring-back in the library's scenarios: a repository, and the artefacts that hold evidence.
 */
export const ScenarioBringingBack = fn({
  owner: "trame", implements: [BringingBackSettings], serves: [RealizedOnce],
  deps: { data: ScenarioData },
  body: ({ data }) => data.bringing.way,
})

/**
 * How the scenarios' site is made
 * The settings of make-site in the library's scenarios: two projects' graphs, the root's and a library's, and one app.
 */
export const ScenarioSite = fn({
  owner: "trame", implements: [SiteSettings], serves: [RealizedOnce],
  deps: { data: ScenarioData },
  body: ({ data }) => data.site.settings,
})

/**
 * Where the scenarios' project is on GitHub
 * A library's documents in a repository on GitHub, as a project says where its history is read.
 */
export const ScenarioPlaceOnGitHub = fn({
  owner: "trame", implements: [PlaceOnGitHubSettings], serves: [RealizedOnce],
  deps: { data: ScenarioData },
  body: ({ data }) => data.history.place,
})

/**
 * The scenarios' settings
 * Where the library's scenarios run, its commands read the settings the scenarios give.
 */
export const ScenarioSettings = binding({
  owner: "trame",
  chooses: [ScenarioPullRequests, ScenarioPropagation, ScenarioBringingBack, ScenarioSite, ScenarioPlaceOnGitHub],
  environments: [Test],
  follows: [Strategy],
  serves: [RealizedOnce],
  context: "A command of the library reads its settings through its ports: a scenario answers them with its own.",
})

/**
 * A pull request opened
 * A branch that changes nothing people decided is pushed, its pull request opened and GitHub asked to merge it once it
 * holds; one that changes a project's lock is opened, and left to a person; one whose pull request is open finds it; on
 * the base itself, nothing happens. Without a title, with changes nobody can read, or when GitHub refuses, it says so.
 */
export const PullRequestOpened = scenario({
  owner: "trame",
  verifies: [OpenPullRequest, BranchesInMemory, PullRequestsInMemory, ScenarioPullRequests],
  env: Test,
  deps: {
    open: OpenPullRequest, branches: BranchesKept, pulls: PullRequestsKept, data: ScenarioData, say: CommandWords, checks: ScenarioChecks, counts: Counts,
    exit: ExitStatus,
  },
  body: ({ open, branches, pulls, data, say, checks, counts, exit }) => async (check) => {
    const { way, branch, title, free, decided, open: existing, elsewhere, description, unopened } = data.pullRequest
    const asked = { params: { command: title }, body: { args: [title] } }
    const said = (answered: { body?: unknown }) => (answered.body ?? []) as readonly string[]
    const untitled = await open({ params: { command: title }, body: { args: [] } })
    check(checks.pullRequestUsage(), untitled.status === exit.failure && said(untitled).includes(say.pullRequestUsage()))
    branches.set(branch, free)
    const merging = await open({ params: { command: title }, body: { args: [title, description] } })
    const [first] = pulls.opened()
    check(checks.pullRequestMerging(), merging.status === exit.success && first?.asked.head === branch && first.asked.base === way.base &&
      counts.single(pulls.merging()) && branches.pushed().includes(branch) && said(merging).includes(say.mergesOnceItHolds(way.method)))
    check(checks.pullRequestDescribed(), first?.asked.body.includes(description) === true)
    branches.set(elsewhere, decided)
    const left = await open(asked)
    const [, second] = pulls.opened()
    const locks = decided.filter((path) => path.endsWith(way.lock))
    check(checks.pullRequestDecided(), left.status === exit.success && second?.asked.head === elsewhere && counts.single(pulls.merging()) &&
      said(left).includes(say.decided(locks)))
    pulls.openFrom(way.repository, elsewhere, existing)
    const found = await open(asked)
    check(checks.pullRequestFound(), said(found).includes(say.alreadyOpen(existing.number, existing.url)) && pulls.opened().length === [first, second].length)
    branches.set(way.base, free)
    const none = await open(asked)
    check(checks.pullRequestOnTheBase(), none.status === exit.failure && said(none).includes(say.onTheBase(way.base)))
    branches.set(unopened, free)
    branches.refusing(true)
    const unpushed = await open(asked)
    branches.refusing(false)
    check(checks.notPushed(), unpushed.status === exit.failure && said(unpushed).includes(say.notPushed(unopened)) && !branches.pushed().includes(unopened))
    branches.set(unopened, undefined)
    const unread = await open(asked)
    check(checks.changesUnread(), unread.status === exit.failure && said(unread).includes(say.changesUnread(way.base)))
    branches.set(unopened, free)
    pulls.refusing(true)
    const opened = pulls.opened().length
    const refused = await open(asked)
    check(checks.openRefused(), refused.status === exit.failure && said(refused).includes(say.openRefused()) && pulls.opened().length === opened)
    branches.set(branch, free)
    const kept = await open(asked)
    check(checks.mergeOnceItHoldsRefused(), kept.status === exit.success && said(kept).includes(say.mergeRefused()) && counts.single(pulls.merging()))
    pulls.refusing(false)
  },
})

/**
 * A pull request merged once it holds
 * The pull request of the branch checked out waits while no check ran, one runs or one failed; once its checks passed
 * it is merged by the method decided, saying that it changes a project's lock, and the base is checked out; merged, it
 * is not merged again. A number misread, a branch without a pull request, a number GitHub does not know, checks or files
 * nobody can read, a merge GitHub refuses, a pull request merged from another branch and a base that cannot be checked
 * out are each said.
 */
export const MergedOnceItHolds = scenario({
  owner: "trame",
  verifies: [MergePullRequest, OpenPullRequest, BranchesInMemory, PullRequestsInMemory, ScenarioPullRequests],
  env: Test,
  deps: {
    open: OpenPullRequest, merge: MergePullRequest, branches: BranchesKept, pulls: PullRequestsKept, requests: PullRequests, data: ScenarioData,
    say: CommandWords, checks: ScenarioChecks, counts: Counts, exit: ExitStatus,
  },
  body: ({ open, merge, branches, pulls, requests, data, say, checks, counts, exit }) => async (check) => {
    const { way, branch, title, decided, free, check: name, notANumber, unknown, unopened, elsewhere } = data.pullRequest
    const said = (answered: { body?: unknown }) => (answered.body ?? []) as readonly string[]
    const numbered = (args: string[]) => ({ params: { command: name }, body: { args } })
    const misread = await merge(numbered([notANumber]))
    check(checks.mergeUsage(), misread.status === exit.failure && said(misread).includes(say.mergeUsage()))
    branches.set(unopened, [])
    const nothing = await merge(numbered([]))
    check(checks.noPullRequest(), nothing.status === exit.failure && said(nothing).includes(say.noPullRequest(unopened)))
    const unknownSaid = await merge(numbered([String(unknown)]))
    check(checks.pullRequestUnknown(), unknownSaid.status === exit.failure && said(unknownSaid).includes(say.pullRequestUnread(unknown)))
    branches.set(branch, decided)
    pulls.changes(branch, decided)
    await open({ params: { command: title }, body: { args: [title] } })
    const [opened] = pulls.opened()
    const number = pulls.opened().length
    const asked = { params: { command: name }, body: { args: [] } }
    const none = await merge(asked)
    pulls.ran(branch, undefined)
    const unread = await merge(asked)
    check(checks.checksUnread(), unread.status === exit.failure && said(unread).includes(say.checksUnread(number)))
    pulls.ran(branch, [{ name }])
    const running = await merge(asked)
    pulls.ran(branch, [{ name, passed: false }])
    const failed = await merge(asked)
    check(checks.mergeWaitsForChecks(), [none, running, failed].every((r) => r.status === exit.failure) && counts.isEmpty(pulls.merged()) &&
      said(none).includes(say.noCheck(number)) && said(running).includes(say.checksRunning(number, [name])) && said(failed).includes(say.checksFailed(number, [name])))
    pulls.ran(branch, [{ name, passed: true }])
    pulls.refusing(true)
    const refused = await merge(asked)
    check(checks.mergeRefused(), refused.status === exit.failure && said(refused).includes(say.mergeRefusedNow(number)) && counts.isEmpty(pulls.merged()))
    pulls.refusing(false)
    const merged = await merge(asked)
    const locks = decided.filter((path) => path.endsWith(way.lock))
    check(checks.mergedOnceItHolds(), merged.status === exit.success && opened?.asked.head === branch && counts.single(pulls.merged()) &&
      JSON.stringify(said(merged)) === JSON.stringify([say.mergingDecided(locks), say.merged(number, way.method), say.baseUpdated(way.base)]) &&
      branches.checkedOut() === way.base)
    const again = await merge({ params: { command: name }, body: { args: [String(number)] } })
    check(checks.mergedOnce(), again.status === exit.failure && said(again).includes(say.notOpen(number)) && counts.single(pulls.merged()))
    branches.set(elsewhere, decided)
    await open({ params: { command: title }, body: { args: [title] } })
    const second = pulls.opened().length
    pulls.ran(elsewhere, [{ name, passed: true }])
    pulls.changes(elsewhere, undefined)
    branches.set(branch, free)
    const fromElsewhere = await merge(numbered([String(second)]))
    check(checks.filesUnread(), fromElsewhere.status === exit.success && !said(fromElsewhere).includes(say.mergingDecided(locks)))
    check(checks.mergedFromElsewhere(), JSON.stringify(said(fromElsewhere)) === JSON.stringify([say.merged(second, way.method)]) && branches.checkedOut() === branch)
    branches.set(unopened, free)
    await open({ params: { command: title }, body: { args: [title] } })
    const third = pulls.opened().length
    pulls.ran(unopened, [{ name, passed: true }])
    branches.refusing(true)
    const stuck = await merge(asked)
    branches.refusing(false)
    check(checks.baseNotUpdated(), stuck.status === exit.success && said(stuck).includes(say.baseNotUpdated(way.base)) && branches.checkedOut() === unopened)
    check(checks.pullRequestsUnknown(), counts.isEmpty((await requests.files(way.repository, unknown)) ?? [unopened]) &&
      counts.isEmpty((await requests.files(way.repository, third)) ?? [unopened]))
  },
})

/**
 * Who calls, kept in memory
 * Outside any scope nobody calls; within one, the work and what it awaits read its caller; after it, and after work that
 * fails, the scope before it is back.
 */
export const CallerKeptInMemory = scenario({
  owner: "trame",
  verifies: [CallerInMemory],
  env: Test,
  deps: { scope: TheCaller, data: ScenarioData, checks: ScenarioChecks },
  body: ({ scope, data, checks }) => async (check) => {
    const { person, other } = data.callers
    const outer = { caller: { person, roles: [] }, everyOwner: false }
    const inner = { caller: { person: other, roles: [] }, everyOwner: true }
    const before = scope.current()
    const seen = await scope.within(outer, async () => {
      const first = scope.current()?.caller.person
      let failed = false
      try {
        await scope.within(inner, async () => {
          throw new Error(other)
        })
      } catch {
        failed = true
      }
      return { first, failed, after: scope.current()?.caller.person }
    })
    check(checks.callerKept(), before === undefined && seen.first === person && seen.failed && seen.after === person && scope.current() === undefined)
  },
})

/**
 * A run brought back only when GitHub attests it
 * A run that cannot be read, or that kept nothing, is refused; an artefact one of whose files GitHub does not attest
 * for the repository is left, and said, the others brought back; none attested, nothing reaches the engine; an attested
 * run hands each artefact's files to the engine, and says what it added; a refusal of the engine stops it there.
 */
export const RunsBroughtBackWhenAttested = scenario({
  owner: "trame",
  verifies: [BringBack, RunsInMemory, EvidenceInMemory, ScenarioBringingBack],
  env: Test,
  deps: {
    bring: BringBack, runs: RunsKept, evidence: EvidenceKept, data: ScenarioData, say: CommandWords, checks: ScenarioChecks, counts: Counts,
    texts: Texts, exit: ExitStatus, posix: Posix,
  },
  body: ({ bring, runs, evidence, data, say, checks, counts, texts, exit, posix }) => async (check) => {
    const { way, run, unread, empty, doubted, unattested, refused, kept, answers, refusal } = data.bringing
    const asked = (id: string) => ({ params: { command: run }, body: { args: [id], arguments: { run: id } } })
    const usage = await bring({ params: { command: run }, body: { args: [] } })
    check(checks.bringBackUsage(), usage.status === exit.failure && JSON.stringify(usage.body) === JSON.stringify([say.bringBackUsage()]))
    const unreadSaid = await bring(asked(unread))
    runs.keep(way.repository, empty, [])
    const emptySaid = await bring(asked(empty))
    check(checks.runRefused(), unreadSaid.status === exit.failure && JSON.stringify(unreadSaid.body) === JSON.stringify([say.runUnread(unread)]) &&
      emptySaid.status === exit.failure && JSON.stringify(emptySaid.body) === JSON.stringify([say.runKeptNothing(empty)]))
    const [first, ...others] = kept
    const [file, ...rest] = first?.files ?? []
    if (first === undefined || file === undefined) return
    runs.keep(way.repository, doubted, [{ ...first, files: [{ ...file, attested: false }, ...rest] }, ...others])
    const doubtedSaid = await bring(asked(doubted))
    const left = say.artefactLeft(first.artefact, texts.concat([first.artefact, posix.slash, file.path]), counts.one)
    const othersHanded = others.map((k) => ({ files: k.files.map(({ path, text }) => ({ path, text })) }))
    check(checks.unattestedLeft(), doubtedSaid.status === exit.success && JSON.stringify(evidence.handed()) === JSON.stringify(othersHanded) &&
      JSON.stringify(doubtedSaid.body) === JSON.stringify([left, say.broughtBack(doubted, counts.zero, counts.zero)]))
    runs.keep(way.repository, unattested, [{ ...first, files: [{ ...file, attested: false }, ...rest] }])
    const noneSaid = await bring(asked(unattested))
    check(checks.nothingAttested(), noneSaid.status === exit.failure && evidence.handed().length === othersHanded.length &&
      JSON.stringify(noneSaid.body) === JSON.stringify([left, say.nothingAttested(unattested)]))
    const before = evidence.handed().length
    runs.keep(way.repository, run, kept)
    for (const answer of answers) evidence.answer(answer)
    const broughtSaid = await bring(asked(run))
    let records: number = counts.zero
    let dossiers: number = counts.zero
    for (const a of answers) {
      records += a.records ?? counts.zero
      dossiers += a.dossiers ?? counts.zero
    }
    const handed = [...evidence.handed()]
    check(checks.runBroughtBack(), broughtSaid.status === exit.success && JSON.stringify(broughtSaid.body) === JSON.stringify([say.broughtBack(run, records, dossiers)]) &&
      JSON.stringify(handed.slice(before)) === JSON.stringify(kept.map((k) => ({ files: k.files.map(({ path, text }) => ({ path, text })) }))))
    runs.keep(way.repository, refused, kept)
    evidence.answer({ refused: refusal })
    const refusedSaid = await bring(asked(refused))
    check(checks.engineRefusalStops(), refusedSaid.status === exit.failure && JSON.stringify(refusedSaid.body) === JSON.stringify([refusal]) &&
      evidence.handed().length === handed.length + counts.one)
  },
})

/**
 * A site made from its projects
 * Each project's graph is exported into the site, from its directory, then each app is delivered again and shipped to
 * the site for the person who makes it, and its file copied where the site serves it; a step that fails stops it there;
 * without a person, nothing is made.
 */
export const SiteMadeFromItsProjects = scenario({
  owner: "trame",
  verifies: [MakeSite, ProgramRunsInMemory, FilesInMemory, ScenarioSite],
  env: Test,
  deps: {
    make: MakeSite, files: Files, kept: FilesKept, runs: ProgramRunsKept, data: ScenarioData, say: CommandWords, checks: ScenarioChecks, exit: ExitStatus,
  },
  body: ({ make, files, kept, runs, data, say, checks, exit }) => async (check) => {
    const { settings, by, person, page, exports, served, app } = data.site
    const { engine, apps, graphs } = settings
    const [only] = apps
    const [, library] = graphs
    if (!only || !library) return
    const asked = (options: Readonly<Record<string, string>>) => ({ params: {}, body: { args: [], options } })
    const bare = await make({ params: {} })
    const nobody = await make(asked({}))
    check(checks.siteNeedsAPerson(), [bare, nobody].every((r) => r.status === exit.failure && JSON.stringify(r.body) === JSON.stringify([say.siteUsage(engine.by)])))
    const fileless = await make(asked({ by }))
    check(checks.siteFileMissing(), fileless.status === exit.failure && JSON.stringify(fileless.body) === JSON.stringify([say.appMissing(app)]))
    files.write(app, page)
    const before = runs.runs().length
    const made = await make(asked({ by, for: person }))
    const ran = runs.runs().slice(before)
    const exported = ran.filter((r) => r.args.includes(engine.export)).map((r) => ({ dir: r.dir, page: r.args.find((a) => a !== engine.export) }))
    const shipped = ran.find((r) => r.args.includes(engine.ship))
    const delivered = ran.findIndex((r) => r.args.includes(engine.deliver))
    check(checks.siteMade(), made.status === exit.success && JSON.stringify(exported) === JSON.stringify(exports) &&
      delivered >= ran.findIndex((r) => r.args.includes(engine.export)) && shipped?.dir === only.dir &&
      JSON.stringify(shipped?.args) === JSON.stringify([engine.ship, only.shipment, engine.by, by, engine.for, person]) && kept.written().get(served) === page)
    runs.failIn(only.dir, engine.ship)
    const unshipped = await make(asked({ by }))
    check(checks.siteShipStops(), unshipped.status === exit.failure &&
      JSON.stringify(unshipped.body) === JSON.stringify([say.siteStopped(say.shippingApp(only.dir, only.shipment))]))
    runs.failIn(only.dir)
    const stopped = await make(asked({ by }))
    check(checks.siteStops(), stopped.status === exit.failure && JSON.stringify(stopped.body) === JSON.stringify([say.siteStopped(say.deliveringApp(only.dir))]))
    runs.failIn(library.dir)
    const exporting = runs.runs().length
    const unexported = await make(asked({ by }))
    check(checks.siteExportStops(), unexported.status === exit.failure && !runs.runs().slice(exporting).some((r) => r.args.includes(engine.deliver)))
  },
})

/**
 * A version carried across the projects
 * Each project is carried after the libraries it imports and the projects it reads, built at its day when it has one;
 * its files that run elsewhere are written again where the upgrade moved a reference, and only there; a step that fails
 * stops it there.
 */
export const PropagatedInOrder = scenario({
  owner: "trame",
  verifies: [Propagate, ProgramRunsInMemory, ScenarioPropagation],
  env: Test,
  deps: {
    propagate: Propagate, files: Files, runs: ProgramRunsKept, data: ScenarioData, say: CommandWords, checks: ScenarioChecks, counts: Counts,
    sequences: Sequences, exit: ExitStatus,
  },
  body: ({ propagate, files, runs, data, say, checks, counts, sequences, exit }) => async (check) => {
    const { settings, by, person, described, order, moves, bare } = data.propagation
    const { engine, projects } = settings
    const nameOf = (dir: string) => projects.find((p) => p.dir === dir)?.name
    const usage = [say.propagateUsage(engine.by)]
    const nobody = await propagate({ params: { command: by }, body: { args: [] } })
    const nameless = await propagate({ params: { command: by }, body: { args: [by] } })
    check(checks.propagateUsage(), [nobody, nameless].every((r) => r.status === exit.failure && JSON.stringify(r.body) === JSON.stringify(usage)))
    const asked = { params: { command: by }, body: { args: [by, person] } }
    files.write(bare.path, bare.text)
    runs.failIn(bare.dir)
    const unread = await propagate(asked)
    const first = nameOf(bare.dir) ?? bare.dir
    check(checks.withoutDescriptions(), unread.status === exit.failure && counts.single(runs.runs()) &&
      JSON.stringify(unread.body) === JSON.stringify([say.propagationStopped(first, say.upgrading(first))]))
    runs.succeedIn(bare.dir)
    for (const [path, text] of Object.entries(described)) files.write(path, text)
    runs.writeIn(moves.dir, moves.path, moves.to)
    const start = runs.runs().length
    const done = await propagate(asked)
    const ran = runs.runs().slice(start)
    const carried = [...new Set(ran.map((r) => nameOf(r.dir)))]
    const [dated] = projects.filter((p) => p.day !== undefined)
    const built = ran.filter((r) => r.args.includes(engine.build))
    check(checks.propagatedInOrder(), done.status === exit.success && JSON.stringify(carried) === JSON.stringify(order) &&
      built.some((r) => r.dir === dated?.dir && r.variables?.[engine.today] === dated.day))
    const shipped = ran.filter((r) => r.args.includes(engine.ship))
    check(checks.runnersWhenMoved(), counts.single(shipped) && shipped.every((r) => r.dir === moves.dir && r.args.includes(person)))
    const before = ran.length
    runs.failIn(moves.dir)
    const stopped = await propagate(asked)
    const last = sequences.last(runs.runs().slice(before))
    const moved = nameOf(moves.dir) ?? moves.dir
    check(checks.propagationStops(), stopped.status === exit.failure && last?.dir === moves.dir &&
      JSON.stringify(stopped.body) === JSON.stringify([say.propagationStopped(moved, say.upgrading(moved))]))
    const app = projects.find((p) => p.dir === moves.dir)
    files.write(moves.path, described[moves.path] ?? moves.to)
    runs.writeIn(moves.dir, moves.path, moves.to)
    runs.failIn(moves.dir, engine.ship)
    const unwritten = await propagate(asked)
    check(checks.propagationStopsWriting(), unwritten.status === exit.failure &&
      JSON.stringify(unwritten.body) === JSON.stringify([say.propagationStopped(moved, say.writingRunners(moved, app?.runners ?? moved))]))
    runs.failIn(moves.dir, engine.build)
    const unbuilt = await propagate(asked)
    check(checks.propagationStopsBuilding(), unbuilt.status === exit.failure &&
      JSON.stringify(unbuilt.body) === JSON.stringify([say.propagationStopped(moved, say.building(moved, app?.day))]))
  },
})

/**
 * A repository kept in memory
 * A repository left by hand is read back as it was, and compared with the settings: what differs is said, part by part.
 * The settings applied are kept for the scenario, and the repository read back holds them all, its pages when asked.
 * A repository nobody set is read as unprotected; settings refused are not applied.
 */
export const RepositoryInMemoryKeeps = scenario({
  owner: "trame",
  verifies: [RepositoryInMemory, RepositoryCompared],
  env: Test,
  deps: { repository: RepositoryApi, kept: RepositoryKept, compared: RepositoryCompared, data: ScenarioData, checks: ScenarioChecks, counts: Counts },
  body: ({ repository, kept, compared, data, checks, counts }) => async (check) => {
    const { name, settings, left, differs } = data.repository
    kept.set(name, left)
    const before = await repository.read(name, settings.branch, false)
    const found = before && compared(settings, before).map((d) => d.part)
    check(checks.repositoryLeft(), JSON.stringify(before) === JSON.stringify(left) && JSON.stringify(found) === JSON.stringify(differs))
    const failed = await repository.apply(name, settings)
    const after = await repository.read(name, settings.branch, settings.pages)
    const [applied] = kept.applied()
    check(checks.repositoryApplied(), failed === undefined && after !== undefined && after.pages === settings.pages &&
      counts.isEmpty(compared(settings, after)) && applied?.repository === name && counts.single(kept.applied()))
    const nobody = await repository.read(data.repository.other, settings.branch, false)
    check(checks.repositoryUnknown(), nobody !== undefined && !nobody.protected && counts.isEmpty(nobody.methods) && counts.isEmpty(nobody.checks))
    kept.refusing(data.repository.refusal)
    const refused = await repository.apply(name, settings)
    kept.refusing(undefined)
    check(checks.repositoryRefused(), refused === data.repository.refusal && counts.single(kept.applied()))
  },
})

/**
 * An environment kept in memory
 * An environment nobody set is missing; set, it is read back as set and holds its settings; set otherwise (another
 * reviewer, another branch), it differs from them in both. Refused, nothing is set; kept otherwise by GitHub, it is read
 * back as kept.
 */
export const EnvironmentInMemoryKeeps = scenario({
  owner: "trame",
  verifies: [RepositoryInMemory, EnvironmentCompared],
  env: Test,
  deps: { repository: RepositoryApi, kept: RepositoryKept, compared: EnvironmentCompared, data: ScenarioData, checks: ScenarioChecks, counts: Counts },
  body: ({ repository, kept, compared, data, checks, counts }) => async (check) => {
    const { name, refusal } = data.repository
    const { settings, other, differs } = data.environment
    const [missing] = compared(settings, await repository.readEnvironment(name, settings.name))
    check(checks.environmentMissing(), missing !== undefined && counts.single(compared(settings, undefined)))
    const failed = await repository.environment(name, settings)
    check(checks.environmentSet(), failed === undefined && counts.isEmpty(compared(settings, await repository.readEnvironment(name, settings.name))))
    await repository.environment(name, other)
    const found = compared(settings, await repository.readEnvironment(name, settings.name)).map((d) => d.part)
    check(checks.environmentDiffers(), JSON.stringify(found) === JSON.stringify(differs))
    kept.refusing(refusal)
    const refused = await repository.environment(name, settings)
    kept.refusing(undefined)
    const still = compared(settings, await repository.readEnvironment(name, settings.name)).map((d) => d.part)
    check(checks.environmentRefused(), refused === refusal && JSON.stringify(still) === JSON.stringify(differs))
    kept.keeps(name, settings.name, data.environment.kept)
    await repository.environment(name, settings)
    check(checks.environmentKept(), JSON.stringify(await repository.readEnvironment(name, settings.name)) === JSON.stringify(data.environment.kept))
  },
})

/**
 * Seeded draws keep their promise
 * The same seed draws the same numbers, another seed others; integers drawn stay within their bounds and reach both; an
 * element is drawn by its weight, and one that weighs nothing never is.
 */
export const DrawsKeepTheirPromise = scenario({
  owner: "trame",
  verifies: [SeededDraws],
  env: Test,
  deps: { draws: SeededDraws, data: ScenarioData, counts: Counts, checks: ScenarioChecks },
  body: ({ draws, data, counts, checks }) => async (check) => {
    const [seed = counts.one, other = counts.zero] = data.seeds
    const series = (s: number) => {
      const next = draws.from(s)
      return Array.from({ length: data.draws }, () => next())
    }
    check(checks.sameSeedSameDraws(), series(seed).join() === series(seed).join() && draws.seedOf(data.text) === draws.seedOf(data.text))
    check(checks.otherSeedOthers(), series(seed).join() !== series(other).join())
    const next = draws.from(seed)
    const { lo, hi } = data.bounds
    const integers = Array.from({ length: data.draws }, () => draws.integer(next, lo, hi))
    check(checks.integersWithin(lo, hi), integers.every((n) => n >= lo && n <= hi) && integers.includes(lo) && integers.includes(hi))
    const picked = Array.from({ length: data.draws }, () => draws.weighted(next, data.weighted))
    check(checks.weightedByWeight(), !picked.includes(data.never) && picked.every((p) => p !== undefined) &&
      draws.weighted(next, data.weighted.filter((x) => x.item === data.never)) === undefined)
  },
})

/**
 * The device, in memory
 * The preferences kept read back what was set; the voice is heard saying what it says, in its language; the screen kept
 * awake is released; time turned by hand calls each frame started, with the seconds since its start, until it stops.
 */
export const DeviceInMemory = scenario({
  owner: "trame",
  verifies: [MemoryPreferences, WrittenSpeech, AwakeInMemory, FramesByHand],
  env: Test,
  deps: {
    preferences: PreferencesStore, voice: SpeechVoice, heard: SpeechHeard, screen: ScreenAwake, awake: ScreenKeptAwake, frames: AnimationFrames,
    time: TimeTurned, data: ScenarioData, counts: Counts, checks: ScenarioChecks,
  },
  body: ({ preferences, voice, heard, screen, awake, frames, time, data, counts, checks }) => async (check) => {
    const { preference, sentence } = data
    preferences.set(preference.name, preference.value)
    check(checks.preferencesKept(), preferences.get(preference.name) === preference.value && preferences.get(preference.unset) === undefined)
    voice.say(sentence.text, sentence.language)
    check(checks.speechHeard(), heard.said().some((s) => s.text === sentence.text && s.language === sentence.language))
    await screen.keep()
    const kept = awake.awake()
    screen.release()
    check(checks.awakeKept(), kept && !awake.awake())
    const seen: number[] = []
    const started = frames.start((seconds) => void seen.push(seconds))
    const [first = counts.zero, second = counts.zero] = data.turned
    time.turn(first)
    time.turn(second)
    started.stop()
    time.turn(first)
    check(checks.framesTurned(), seen.length === data.turned.length && seen.join() === [first, first + second].join())
  },
})

/**
 * The tooling, in memory
 * A file written exists, is read back, copied and fingerprinted alike, and kept for the scenario; a page scripted shows
 * what it was given, and the clicks on it are kept.
 */
export const ToolingInMemory = scenario({
  owner: "trame",
  verifies: [FilesInMemory, BrowserInMemory],
  env: Test,
  deps: {
    files: Files, kept: FilesKept, browser: HeadlessBrowser, script: BrowserScripted, data: ScenarioData, checks: ScenarioChecks, texts: Texts, counts: Counts,
  },
  body: ({ files, kept, browser, script, data, checks, texts, counts }) => async (check) => {
    const { file, page } = data
    files.write(file.path, file.text)
    files.copy(file.path, file.copy)
    check(checks.filesKept(), files.exists(file.path) && files.read(file.copy) === file.text && files.fingerprint(file.copy) === files.fingerprint(file.path) &&
      kept.written().get(file.copy) === file.text)
    script.show(page.path, { elements: { [page.selector]: { count: page.count, text: page.text } }, errors: [page.error] })
    const shown = await browser.open(page.path, page.language)
    await shown.click(page.selector)
    await shown.choose(page.selector, page.text)
    check(checks.pageShown(), (await shown.count(page.selector)) === page.count && (await shown.text(page.selector)) === page.text &&
      shown.errors().includes(page.error) && script.clicks().includes(page.selector) &&
      script.choices().some((c) => c.selector === page.selector && c.value === page.text))
    files.copy(file.missing, page.unscripted)
    files.write(file.copy, texts.empty)
    check(checks.filesMissing(), files.read(file.missing) === texts.empty && files.read(page.unscripted) === texts.empty &&
      files.fingerprint(file.missing) === files.fingerprint(file.copy))
    const other = await browser.open(page.unscripted, page.language)
    check(checks.pageUnscripted(), (await other.count(page.selector)) === counts.zero && counts.isEmpty(other.errors()) &&
      (await shown.count(page.lacking)) === counts.zero)
  },
})

/**
 * The languages read by the engine
 * HTML and CSS, read through the port the engine realizes: each grammar loads, and each query uses only the predicates
 * tree-sitter evaluates (none kept aside, which would let a pattern catch too much).
 */
export const LanguagesRead = scenario({
  owner: "trame",
  verifies: [ReadByTheEngine],
  env: Test,
  deps: { reader: LanguageReading, html: HtmlMarkup, css: CssStyleSheets, typescript: TypeScript, counts: Counts, data: ScenarioData, checks: ScenarioChecks },
  body: ({ reader, html, css, typescript, counts, data, checks }) => async (check) => {
    for (const language of [html, css, typescript]) {
      const read = await reader.load(language).then(() => counts.isEmpty(reader.aside(language)), () => false)
      check(checks.languageRead(language.name), read)
    }
    const written = reader.readText(css, data.sheet.written)
    const cut = reader.readText(css, data.sheet.cut)
    check(checks.textReadBack(), counts.isEmpty(written.errors) && JSON.stringify([...new Set(written.parameters)]) === JSON.stringify([...new Set(written.outputs)]) &&
      counts.any(written.outputs) && counts.any(cut.errors))
  },
})

/**
 * Running, in memory
 * The clock of the scenarios stopped; a server started in memory asked as a browser would, a text posted to it; a
 * function waited for, another given up; the lines a command prints as it goes kept.
 */
export const RunningInMemory = scenario({
  owner: "trame",
  verifies: [ClockStopped, ServerInMemory, LinesInMemory, MachineTimers],
  env: Test,
  deps: {
    clock: TheClock, instant: ScenarioInstant, serving: HttpServing, server: ServerKept, waiting: Waiting, printing: LinesPrinted, printed: LinesKept,
    events: NodeEvents, texts: Texts, data: ScenarioData, checks: ScenarioChecks,
  },
  body: ({ clock, instant, serving, server, waiting, printing, printed, events, texts, data, checks }) => async (check) => {
    check(checks.clockStopped(), clock.now().toISOString() === instant && clock.now().getTime() === new Date(instant).getTime())
    const { served } = data
    let refused = false
    try {
      server.request(served.path)
    } catch {
      refused = true
    }
    check(checks.noServer(), refused)
    type Request = { method?: string; on(event: string, f: (chunk?: string) => void): void }
    type Response = { writeHead(status: number, headers: Record<string, string>): void; write(chunk: string): void; end(text?: string): void }
    const started = serving.createServer(((req: Request, res: Response) => {
      // Asked without a text, it writes its own, then ends without a last chunk.
      if (req.method === undefined) {
        res.writeHead(served.status, { [served.header]: served.media })
        res.write(served.text)
        res.end()
        return
      }
      const chunks: string[] = []
      req.on(events.data, (chunk) => void chunks.push(String(chunk)))
      req.on(events.end, () => {
        res.writeHead(served.status, { [served.header]: served.media })
        res.end(texts.concat(chunks))
      })
    }) as never)
    started.listen(served.port)
    check(checks.served(), server.ports().includes(served.port))
    const posted = server.request(served.path, served.text)
    await posted.ended()
    check(checks.servedPosted(), posted.status === served.status && posted.headers[served.header] === served.media && posted.body() === served.text)
    const got = server.request(served.path)
    await got.ended()
    check(checks.servedWithoutLastChunk(), got.status === served.status && got.body() === served.text)
    const calls: string[] = []
    const kept = waiting.setTimeout(() => void calls.push(served.text), served.wait)
    const dropped = waiting.setTimeout(() => void calls.push(served.path), served.wait)
    waiting.clearTimeout(dropped)
    await new Promise((resolve) => waiting.setTimeout(resolve, served.wait + served.wait))
    check(checks.waitedFor(), JSON.stringify(calls) === JSON.stringify([served.text]) && kept !== undefined)
    for (const line of data.weighted) printing.line(line.item)
    check(checks.linesKept(), JSON.stringify(printed.lines()) === JSON.stringify(data.weighted.map((w) => w.item)))
  },
})

/**
 * The formats of the scenarios
 * In the library's scenarios, a command's documents are written in JSON, the format the library offers.
 */
export const FormatsOfTheScenarios = binding({
  owner: "trame",
  chooses: [AnswersInJson],
  environments: [Test],
  follows: [Plugin],
  serves: [RealizedOnce],
  context: "The library offers one format of its own; Markdown and text are libs/documents', which projects choose beside it.",
})

/**
 * The scenarios' history, on GitHub
 * In the library's scenarios, a project's earlier versions are read on GitHub, where the scenarios say it is.
 */
export const HistoryOfTheScenarios = binding({
  owner: "trame",
  chooses: [HistoryOnGitHub],
  environments: [Test],
  follows: [Plugin],
  serves: [RealizedOnce],
  context: "The library offers one place a project's history is read at, GitHub: its scenario plays it on the place the scenarios give.",
})

/**
 * A project's history on GitHub
 * Where the scenarios say a project is on GitHub, its earlier versions are the commits of its branch that changed its
 * documents, on GitHub's site.
 */
export const HistoryOnGitHubPlayed = scenario({
  owner: "trame",
  verifies: [HistoryOnGitHub, ScenarioPlaceOnGitHub],
  env: Test,
  deps: { earlier: EarlierVersions, data: ScenarioData, checks: ScenarioChecks },
  body: ({ earlier, data, checks }) => async (check) => {
    const { url, name } = data.history
    check(checks.historyOnGitHub(), JSON.stringify(earlier.map((e) => e.where())) === JSON.stringify([{ url, name }]))
  },
})

/**
 * A command's line, in the scenarios
 * A command that declares an argument and two options (one that takes a value, one that does not), the lines a person
 * might type for it, and the document it answers; a command that declares nothing, and a route of HTTP.
 */
export const ScenarioCommand = decision<{
  trigger: Trigger; document: Document
  lines: { full: string[]; bare: string[]; lacking: string[]; unknown: string[]; formatted: string[]; elsewhere: string[]; switched: string[]; cut: string[] }
  read: { argument: string; given: string; option: string; value: string; switch: string }
  others: { plain: Trigger; routed: Trigger }
}>({
  owner: "trame",
  value: {
    trigger: {
      type: "command", name: "show", help: "Shows a node",
      arguments: [{ name: "node", meaning: "the node shown" }, { name: "depth", meaning: "how far", optional: true }],
      options: [{ name: "lang", meaning: "the language", takes: "a tag" }, { name: "all", meaning: "every node" }],
    },
    document: { id: "show", view: "show", group: "summary", title: "A node", blocks: [{ type: "para", content: ["Shown."] }] },
    lines: {
      full: ["Fast", "--lang", "fr"],
      bare: ["Fast"],
      lacking: ["--lang", "fr"],
      unknown: ["Fast", "--colour"],
      formatted: ["Fast", "--format", "json"],
      elsewhere: ["Fast", "--format", "pdf"],
      switched: ["Fast", "--all"],
      cut: ["Fast", "--lang"],
    },
    read: { argument: "node", given: "Fast", option: "lang", value: "fr", switch: "all" },
    others: { plain: { type: "command", name: "plain" }, routed: { type: "http", method: "GET", path: "/show" } },
  },
})

/**
 * A command's line read, its answer written
 * The sample command, its lines read by what it declares (its argument and options by name, std's format apart), refused
 * when it lacks its argument or names an option nobody declares; the document it answers written in JSON, by default
 * and when the line names it, several as their list, and refused in a format nobody chose. A command that declares
 * nothing, and a route of HTTP, are read with nothing of their own; a route of HTTP is kept as it is, and an answer
 * that is no documents given back as it is.
 */
export const LinesReadAnswersWritten = scenario({
  owner: "trame",
  verifies: [CommandLines, CommandLineRead, AnswersInJson],
  env: Test,
  deps: {
    lines: CommandLines, read: CommandLineRead, sample: ScenarioCommand, json: JsonFormatting, long: LongOptions, standard: StandardOptions,
    exit: ExitStatus, say: LineWords, checks: ScenarioChecks, counts: Counts,
  },
  body: ({ lines, read, sample, json, long, standard, exit, say, checks, counts }) => async (check) => {
    const { trigger, document, lines: typed, read: expected, others } = sample
    const got = read(trigger, typed.full)
    check(checks.lineReadByName(),
      got.arguments[expected.argument] === expected.given && got.options[expected.option] === expected.value &&
      read(trigger, typed.formatted).standard[standard.format.name] !== undefined && !read(trigger, typed.formatted).args.includes(long.prefix + standard.format.name))
    const own = (l: { arguments: object; options: object; unknown?: string }) => counts.isEmpty(Object.keys(l.arguments)) && counts.isEmpty(Object.keys(l.options)) && l.unknown === undefined
    check(checks.lineWithoutDeclaration(), own(read(others.plain, typed.full)) && own(read(others.routed, typed.full)))
    check(checks.lineSwitches(), read(trigger, typed.switched).options[expected.switch] === true && read(trigger, typed.cut).options[expected.option] === true)
    let seen: unknown
    let answered = [document]
    const route = lines.route({ trigger, name: document.id, handler: async (req) => {
      seen = req.body
      return { status: exit.success, body: { documents: answered } }
    } })
    const call = (args: string[]) => route.handler({ params: {}, body: { args } })
    const lacking = await call(typed.lacking)
    const unknown = await call(typed.unknown)
    check(checks.lineRefused(),
      lacking.status === exit.failure && JSON.stringify(lacking.body) === JSON.stringify([say.argumentMissing(document.id, expected.argument)]) &&
      unknown.status === exit.failure)
    const written = JSON.stringify([JSON.stringify(document, undefined, json.indentation)])
    const bare = await call(typed.bare)
    const formatted = await call(typed.formatted)
    const elsewhere = await call(typed.elsewhere)
    check(checks.answerWritten(),
      JSON.stringify(bare.body) === written && JSON.stringify(formatted.body) === written && seen !== undefined &&
      elsewhere.status === exit.failure)
    answered = [document, document]
    const several = await call(typed.bare)
    check(checks.severalDocuments(), JSON.stringify(several.body) === JSON.stringify([JSON.stringify(answered, undefined, json.indentation)]))
    const routed = { trigger: others.routed, name: document.id, handler: async () => ({ status: exit.success, body: undefined }) }
    check(checks.routeKept(), lines.route(routed) === routed)
    const nothing = await lines.route({ ...routed, trigger }).handler({ params: {}, body: { args: typed.bare } })
    const lineless = await route.handler({ params: {} })
    check(checks.answersAsTheyAre(), nothing.status === exit.success && nothing.body === undefined && lineless.status === exit.failure)
  },
})

/**
 * Without formats
 * Where the scenarios play a project that chose no format for its commands' answers.
 */
export const WithoutFormats = environment({ owner: "trame" })

/**
 * Documents without a format
 * Where no format is chosen, a command's documents are refused, saying so.
 */
export const NoFormatChosen = scenario({
  owner: "trame",
  verifies: [CommandLines, CommandLineRead],
  env: WithoutFormats,
  deps: { lines: CommandLines, sample: ScenarioCommand, exit: ExitStatus, say: LineWords, checks: ScenarioChecks },
  body: ({ lines, sample, exit, say, checks }) => async (check) => {
    const { trigger, document, lines: typed } = sample
    const route = lines.route({ trigger, name: document.id, handler: async () => ({ status: exit.success, body: { documents: [document] } }) })
    const refused = await route.handler({ params: {}, body: { args: typed.bare } })
    check(checks.formatNone(), refused.status === exit.failure && JSON.stringify(refused.body) === JSON.stringify([say.formatNone()]))
  },
})

/**
 * How the library's scenarios run
 * Every port the library's code touches is played in memory, by the realizations the library offers for that (they
 * keep their port's promise, as a project's scenarios need); a command's settings are the scenario's own; the library
 * judges as the language says (a way the judgment library offers, since 1 December); its languages are read by the
 * engine that builds it, whose grammars no library carries.
 */
export const HowTheScenariosRun = adr({
  owner: "trame",
  context: "The library offers realizations in memory to every project's scenarios: its own scenarios prove that they keep their ports' promises, before any project relies on them.",
  consequences: "A project that judges harder chooses EveryWarning or one of its own (C4); the library leaves its warnings as points to watch. Reading HTML and CSS needs an engine: the library's build has one.",
  rejected: {
    "Scenarios on the machine": "they would touch the disk, a browser and GitHub at each build of the library",
    "Strict judgment for the library itself": "a library's warnings are often what its projects decide (a port nobody realizes here)",
  },
  serves: [RealizedOnce],
  appliedBy: [InMemory, WaitingAsAPersonWould, ScenarioSettings, LanguageJudgment, ReadInTheEngine, FormatsOfTheScenarios, HistoryOfTheScenarios],
})

/**
 * Ways of merging, played
 * Locks a pull request changes (none, then one), and the lines a workflow offers to keep GitHub from merging it: what each
 * way of merging answers of them, in that order.
 */
export const MergingSamples = decision<{
  decided: string[][]; offered: { always: string; whenDecided: string }
  answers: Record<"byAPerson" | "onceItHolds" | "unlessDecided", { byAPerson: boolean[]; keeping: string[] }>
}>({
  owner: "trame",
  value: {
    decided: [[], ["apps/app/trame.lock"]],
    offered: { always: "keep it", whenDecided: "keep it when a lock changed" },
    answers: {
      byAPerson: { byAPerson: [true, true], keeping: ["keep it"] },
      onceItHolds: { byAPerson: [false, false], keeping: [] },
      unlessDecided: { byAPerson: [false, true], keeping: ["keep it when a lock changed"] },
    },
  },
})

/**
 * What the scenarios of merging check
 */
export const MergingChecks = catalog({
  owner: "trame",
  language: ScenarioLanguage,
  messages: () => ({
    byAPerson: () => "Merged by a person: a person merges each pull request, and the workflow always keeps GitHub from merging it",
    onceItHolds: () => "Merged once it holds: GitHub merges each one, and nothing keeps it from doing so",
    unlessDecided: () => "Merged unless people decided: a person merges one that changes a lock, and the workflow keeps GitHub from merging it then",
  }),
})

/**
 * Merged by a person
 * Where the scenarios play the way of merging by a person.
 */
export const MergingByAPerson = environment({ owner: "trame" })

/**
 * Merged when it holds
 * Where the scenarios play the way of merging once it holds.
 */
export const WhenItHolds = environment({ owner: "trame" })

/**
 * Each way of merging where it is played
 * The ways of merging by a person and once it holds, each chosen in an environment of its own; the way unless people
 * decided is chosen where the other scenarios run.
 */
export const ByAPersonPlayed = binding({ owner: "trame", chooses: [MergedByAPerson], environments: [MergingByAPerson], follows: [Strategy], serves: [RealizedOnce] })
/** Merged when it holds, where it is played */
export const WhenItHoldsPlayed = binding({ owner: "trame", chooses: [MergedWhenItHolds], environments: [WhenItHolds], follows: [Strategy], serves: [RealizedOnce] })

/**
 * Merged by a person, played
 */
export const MergedByAPersonPlayed = scenario({
  owner: "trame", verifies: [MergedByAPerson], env: MergingByAPerson,
  deps: { merging: Merging, samples: MergingSamples, checks: MergingChecks },
  body: ({ merging, samples, checks }) => async (check) => {
    const { byAPerson, keeping } = samples.answers.byAPerson
    check(checks.byAPerson(), JSON.stringify(samples.decided.map((d) => merging.byAPerson(d))) === JSON.stringify(byAPerson) &&
      JSON.stringify(merging.keeping(samples.offered)) === JSON.stringify(keeping))
  },
})

/**
 * Merged when it holds, played
 */
export const MergedWhenItHoldsPlayed = scenario({
  owner: "trame", verifies: [MergedWhenItHolds], env: WhenItHolds,
  deps: { merging: Merging, samples: MergingSamples, checks: MergingChecks },
  body: ({ merging, samples, checks }) => async (check) => {
    const { byAPerson, keeping } = samples.answers.onceItHolds
    check(checks.onceItHolds(), JSON.stringify(samples.decided.map((d) => merging.byAPerson(d))) === JSON.stringify(byAPerson) &&
      JSON.stringify(merging.keeping(samples.offered)) === JSON.stringify(keeping))
  },
})

/**
 * Merged unless people decided, played
 */
export const MergedUnlessDecidedPlayed = scenario({
  owner: "trame", verifies: [MergedUnlessDecided], env: Test,
  deps: { merging: Merging, samples: MergingSamples, checks: MergingChecks },
  body: ({ merging, samples, checks }) => async (check) => {
    const { byAPerson, keeping } = samples.answers.unlessDecided
    check(checks.unlessDecided(), JSON.stringify(samples.decided.map((d) => merging.byAPerson(d))) === JSON.stringify(byAPerson) &&
      JSON.stringify(merging.keeping(samples.offered)) === JSON.stringify(keeping))
  },
})

/**
 * Every way of merging is played
 * One environment chooses one way: the others are played in environments of the library's own.
 */
export const EachWayOfMergingPlayed = adr({
  owner: "trame",
  context: "One environment chooses one realization of a port: three ways of merging cannot all be chosen where the other scenarios run.",
  consequences: "An environment of the library's own for the ways by a person and once it holds, with the binding that chooses each and its scenario; the way unless people decided is chosen where the others run.",
  rejected: { "The ways wired directly by the scenarios": "a project that chooses one by a binding would find it reached directly, not through its port" },
  serves: [RealizedOnce],
  appliedBy: [ByAPersonPlayed, WhenItHoldsPlayed],
})
