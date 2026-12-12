/** Poselia · SDLC */

import { code, EdgeName, EngineCommand, KindName, Severity } from "#trame/kernel"
import { decision } from "#trame/kinds/decision"
import { catalog } from "#trame/kinds/catalog"
import { component } from "#trame/kinds/component"
import { environment } from "#trame/kinds/environment"
import { entryPoint, command } from "#trame/kinds/entry-point"
import { fn } from "#trame/kinds/function"
import { binding } from "#trame/kinds/binding"
import { artifact } from "#trame/kinds/artifact"
import { check } from "#trame/kinds/check"
import { review } from "#trame/kinds/review"
import { role } from "#trame/kinds/role"
import { shipment } from "#trame/kinds/shipment"
import { obligation } from "#trame/kinds/obligation"
import { policy } from "#trame/kinds/policy"
import { removal } from "#trame/kinds/removal"
import { rule } from "#trame/kinds/rule"
import { adr } from "#trame/kinds/adr"
import { scenario } from "#trame/kinds/scenario"
import {
  ProgramCommands, CommandsInTheEngine, Files, FilesKept, MachineFiles, FilesInMemory, HeadlessBrowser, PlaywrightBrowser, BrowserScripted, BrowserInMemory,
  PlaywrightBrowserInstalled,
} from "#std/tooling"
import { SystemSupported, NodeRecentEnough, GitInstalled, WhatTheMachineRuns, type MachineRequired } from "#machine/machine"
import { Reaches, Linked } from "#judgment/rules"
import { Migrated } from "#data/obligations"
import { Verified, Served, Applied, Reviewed, Checked, Ruled, Safe, Preceded, Published } from "#judgment/obligations"
import { GitHubWorkflow, type WorkflowSettings } from "#ci/github"
import { ShellScript } from "#ci/shell"
import { Adapter, Plugin, Strategy, Command } from "#std/patterns"
import { RepositoryApi, RepositoryKept, GitHubCliRepository, RepositoryInMemory, EnvironmentCompared, IdentityPlaces, GitHubCliRuns, type EnvironmentSettings, MergedUnlessDecided } from "#std/repository"
import { BringBack, BringingBackSettings } from "#std/commands"
import { EvidenceInTheEngine } from "#std/engine"
import { Html, Css } from "#std/html"
import { ExitStatus } from "#std/system"
import { Counts } from "#std/algebra"
import { PractiseGuided, CheckedContent } from "./product"
import { Test } from "./architecture"
import { PoseliaPage, ScreenNames, BrowserScreen } from "./app"
import { BrowserBowl } from "./sound"
import { BrowserLoading, BrowserLanguages, BrowserPreferences, BrowserFrames, BrowserSpeech, BrowserWakeLock } from "#std/platform"
import { BrowserStage } from "./stage"
import { Poses, Sequences, Languages } from "./content"
import { PlayerNames } from "./practice"
import { ComposerNames } from "./composing"
import { English } from "./language"
import { TheOperators } from "#std/access"
import { amend } from "#trame/kinds/amendment"

// How a version of Poselia reaches people, in its graph: the page is an artefact its delivery produces; a program of
// the SDLC opens it in a browser without a screen, another places it where it is served; a person checks it on a phone;
// a teacher who practises reviews the poses and the sequences it carries. What a shipment must prove is derived by its
// policy from what it reaches: a preview, the page opened and the scenarios of the code it ships; a public version also
// the phone, the teacher, the product's requirements and the decisions it applies. trame ship builds, checks, refuses
// or deploys, and keeps the evidence, attributed to whoever ships; the programs are tested in memory like the app.

/**
 * People who try it on a phone
 * Who checks, on a phone, what a browser without a screen cannot hear or feel.
 */
export const PhoneTesters = role({ owner: "ghalaax", people: ["ghalaax"] })

/**
 * Who publishes Poselia
 * Who approves a version of the page for anyone, on GitHub, behind the environment its public version is shipped from.
 * The runner of GitHub records that approval for them, as itself, until the day said (D2).
 */
export const Publishers = role({
  owner: "ghalaax",
  people: ["ghalaax"],
  delegations: [{ agent: "github-actions", for: "ghalaax", until: "2027-06-30" }],
})

/**
 * A teacher who practises
 * Who reviews the poses and the sequences the app carries, in each language: someone who teaches yoga and practises it,
 * never the person who wrote the rows.
 */
export const Teachers = role({ owner: "ghalaax", people: [], notAuthor: true })

/**
 * A machine
 * Where the programs of the SDLC run: the project's files on disk, Chromium driven by Playwright.
 */
export const Machine = environment({ owner: "ghalaax" })

/**
 * Poselia's SDLC
 * The programs that check and deploy Poselia, run by trame ship (or by a person): the first word names the command.
 */
export const PoseliaSdlc = component({
  owner: "ghalaax",
  language: "typescript",
  environments: [Machine],
  deps: { exposure: ProgramCommands },
})

/**
 * On the machine
 * On a machine, the programs of the SDLC run in the engine's process (std's CommandsInTheEngine, beside the commands
 * every project runs), read the project's files from the disk, open the page in Chromium driven by Playwright, and set
 * the repository's environment with GitHub's command line, as the standard library realizes them.
 */
export const OnTheMachine = binding({
  owner: "ghalaax",
  chooses: [CommandsInTheEngine, MachineFiles, PlaywrightBrowser, GitHubCliRepository],
  environments: [Machine],
  follows: [Adapter],
  context: "A check must open the page a person opens: the file delivered, in a real browser; the environment the public version waits behind is set on GitHub as it is, with the token of whoever sets it.",
})

/**
 * The SDLC in memory
 * In the scenarios, the files are kept in memory, the browser shows the page a scenario writes, and the repository's
 * environments are kept in memory.
 */
export const SdlcInMemory = binding({
  owner: "ghalaax",
  chooses: [FilesInMemory, BrowserInMemory, RepositoryInMemory],
  environments: [Test],
  follows: [Strategy],
  context: "A program of the SDLC is code like the app's: its scenarios play it before it runs on a machine.",
})

/**
 * The machines Poselia is shipped from
 * The systems its programs run on, as Node names them, and the least major of Node they need: what the questions of
 * the machine read. Linux and macOS, where its author works and GitHub's runners ship the preview; Node 22, which the
 * runners install.
 */
export const OurMachines = decision<MachineRequired>({
  owner: "ghalaax",
  value: { systems: ["linux", "darwin"], node: 22 },
  rejected: {
    "Windows too": "trame.sh, which runs every command, is a POSIX shell script, and the links under .trame are symbolic ones",
    "Node 20": "the engine's loader registers its hooks with module.registerHooks, which Node 22 brings",
  },
})

/**
 * What the machine runs, for Poselia
 * The settings of the questions of the machine: Poselia's decision about its machines.
 */
export const OurMachineSettings = fn({
  owner: "ghalaax", implements: [WhatTheMachineRuns],
  deps: { machines: OurMachines },
  body: ({ machines }) => ({ required: () => machines }),
})

/**
 * What the machine must have
 * trame doctor asks, besides what the engine asks, what Poselia needs of the machine it ships from: the browser the
 * version of Playwright std uses drives, installed (std's add-on, with its adapter); a system Poselia runs on, Node
 * recent enough and Git installed (libs/machine), as Poselia's decision about its machines says.
 */
export const WhatTheMachineMustHave = binding({
  owner: "ghalaax",
  chooses: [PlaywrightBrowserInstalled, SystemSupported, NodeRecentEnough, GitInstalled, OurMachineSettings],
  environments: [Machine],
  follows: [Plugin],
  context: "The check of the page opens it in Chromium, which Playwright must find where its version expects it; trame.sh and the engine's loader need a POSIX system and Node 22, the repository Git.",
})

/**
 * The machine has what Poselia needs
 * trame doctor, run by the engine that ships, asks what Poselia chooses to ask besides the engine's own questions: the
 * browser Playwright drives, the system, Node, Git. It proves the add-ons, which no program of Poselia wires: the engine
 * takes them from the graph when it asks.
 */
export const MachineAsked = check({
  owner: "ghalaax", on: [], command: EngineCommand.doctor,
  verifies: [PlaywrightBrowserInstalled, SystemSupported, NodeRecentEnough, GitInstalled, OurMachineSettings],
})

/**
 * Poselia's page
 * The page its delivery writes, which a browser opens as it is: what every version of Poselia ships.
 */
export const PageFile = artifact({ owner: "ghalaax", media: "text/html; charset=utf-8", producedBy: PoseliaPage })

/**
 * Where the page is served
 * The file a web server serves Poselia from, in the project: the page is placed there when a version ships.
 */
export const ServedPage = decision<{ path: string }>({
  owner: "ghalaax",
  value: { path: "public/index.html" },
  rejected: { "A file per version": "a person opens one address; the dossiers keep which version was placed, and when" },
})

/**
 * How the page is opened
 * How long the page settles once opened, then how long a sequence plays before its landmarks are looked for, in
 * seconds.
 */
export const PageOpening = decision<{ settle: number; play: number }>({ owner: "ghalaax", value: { settle: 1, play: 5 } })

/**
 * What the page is asked
 * The selectors of what a person sees on the page, from the names its screen gives its parts: the poses listed, the
 * sequences, the button that plays the first one, the player, the landmarks it lists.
 */
export const PageSelectors = fn({
  owner: "ghalaax",
  serves: [PractiseGuided],
  deps: { screen: ScreenNames, composer: ComposerNames, player: PlayerNames, html: Html, css: Css },
  body: ({ screen, composer, player, html, css }) => {
    const of = (name: string) => css.classSelector + name
    const inside = (...parts: string[]) => parts.join(css.descendant)
    return {
      poses: inside(of(screen.poses), html.li),
      sequences: of(screen.sequence),
      play: inside(of(screen.sequence), of(composer.actions), html.button),
      player: of(player.player),
      landmarks: inside(of(player.markList), html.li),
    }
  },
})

/**
 * What the programs of the SDLC say
 */
export const SdlcWords = catalog({
  owner: "ghalaax",
  language: English,
  messages: () => ({
    opens: (languages: string[]) => `The page opens in ${languages.join(" and ")}: poses, sequences, a practice with its landmarks, no error`,
    noPoses: (language: string) => `In ${language}: no pose is listed`,
    noSequence: (language: string) => `In ${language}: no sequence is shown`,
    noPlayer: (language: string) => `In ${language}: playing the first sequence shows no player`,
    noLandmarks: (language: string) => `In ${language}: the practice lists no landmark`,
    pageError: (language: string, error: string) => `In ${language}: the page raised "${error}"`,
    placed: (from: string, to: string) => `${from} placed at ${to}`,
    missing: (path: string) => `${path} is not there: trame ship builds it first`,
  }),
})

/**
 * Open the page
 * Opens the page delivered in Chromium without a screen, in each language offered: the poses are listed, the
 * sequences shown, the first one plays and lists its landmarks, and the page raises no error. What it found is said;
 * it fails when anything is missing, and at once when the page is not where its delivery writes it.
 */
export const OpenThePage = entryPoint({
  owner: "ghalaax",
  in: PoseliaSdlc,
  for: TheOperators,
  serves: [PractiseGuided],
  trigger: command("open-page"),
  deps: {
    browser: HeadlessBrowser, files: Files, page: PageFile, offered: Languages, selectors: PageSelectors, opening: PageOpening, say: SdlcWords, exit: ExitStatus,
    counts: Counts,
  },
  body: code.file("./code/open-the-page.ts"),
})

/**
 * Poselia's repository
 * Where Poselia lives on GitHub, by its owner and name: where its environment is set.
 */
export const PoseliaRepository = decision<{ name: string }>({ owner: "ghalaax", value: { name: "advancedcognitivesystems-ai/trame" } })

/**
 * Where the public version is shipped from on GitHub
 * The deployment environment the public version's job waits behind, approved by the people who publish Poselia, and
 * the one branch it deploys from (D2).
 */
export const PublicEnvironment = decision<{ name: string; branch: string }>({
  owner: "ghalaax",
  value: { name: "poselia-public", branch: "main" },
  rejected: { "Every protected branch": "only what reached main through a pull request goes public" },
})

/**
 * What the environment's programs say
 * In English: what holds, what differs, what GitHub did not take.
 */
export const EnvironmentWords = catalog({
  owner: "ghalaax",
  language: English,
  messages: () => ({
    holds: (name: string) => `The environment ${name} holds what Poselia decides`,
    differs: (part: string, decided: string, found: string) => `${part}: decided ${decided}, found ${found}`,
    refused: (call: string) => `GitHub did not take ${call}`,
  }),
})

/**
 * What the environment's scenario checks
 */
export const EnvironmentChecks = catalog({
  owner: "ghalaax",
  language: English,
  messages: () => ({
    missing: () => "An environment nobody set differs from what Poselia decides",
    set: () => "Set, the environment holds what Poselia decides: the logins of the people who publish it, the one branch",
  }),
})

/**
 * The environment, as decided
 * The settings of the public version's environment: its name and branch, and as reviewers the logins on GitHub of the
 * people who publish Poselia.
 */
export const EnvironmentDecided = fn({
  owner: "ghalaax",
  serves: [PractiseGuided],
  deps: { environment: PublicEnvironment, publishers: Publishers, places: IdentityPlaces },
  body: ({ environment, publishers, places }) => (): EnvironmentSettings => {
    const [github] = places
    return { ...environment, reviewers: publishers.people.flatMap((p) => (github !== undefined && p.identities[github] !== undefined ? [p.identities[github]!] : [])) }
  },
})

/**
 * Read the public environment
 * Reads the environment the public version waits behind, as GitHub has it, and says each part that differs from what
 * Poselia decides. It fails only when the repository cannot be read; what differs, the shipment that sets it sets.
 */
export const ReadThePublicEnvironment = entryPoint({
  owner: "ghalaax",
  in: PoseliaSdlc,
  for: TheOperators,
  serves: [PractiseGuided],
  trigger: command("read-public-environment"),
  deps: { repository: RepositoryApi, where: PoseliaRepository, decided: EnvironmentDecided, compared: EnvironmentCompared, say: EnvironmentWords, exit: ExitStatus },
  body: ({ repository, where, decided, compared, say, exit }) => async () => {
    const settings = decided()
    const differs = compared(settings, await repository.readEnvironment(where.name, settings.name))
    return {
      status: exit.success,
      body: differs.length ? differs.map((d) => say.differs(d.part, JSON.stringify(d.decided), JSON.stringify(d.found))) : [say.holds(settings.name)],
    }
  },
})

/**
 * Set the public environment
 * Sets the environment the public version waits behind as Poselia decides it, with the rights of whoever runs it (an
 * administrator of the repository), then reads it back: it fails saying the call GitHub did not take, or each part
 * that still differs.
 */
export const SetThePublicEnvironment = entryPoint({
  owner: "ghalaax",
  in: PoseliaSdlc,
  for: TheOperators,
  serves: [PractiseGuided],
  trigger: command("set-public-environment"),
  deps: { repository: RepositoryApi, where: PoseliaRepository, decided: EnvironmentDecided, compared: EnvironmentCompared, say: EnvironmentWords, exit: ExitStatus },
  body: ({ repository, where, decided, compared, say, exit }) => async () => {
    const settings = decided()
    const failed = await repository.environment(where.name, settings)
    if (failed !== undefined) return { status: exit.failure, body: [say.refused(failed)] }
    const differs = compared(settings, await repository.readEnvironment(where.name, settings.name))
    return differs.length
      ? { status: exit.failure, body: differs.map((d) => say.differs(d.part, JSON.stringify(d.decided), JSON.stringify(d.found))) }
      : { status: exit.success, body: [say.holds(settings.name)] }
  },
})

/**
 * Place the page
 * Copies the page built to where it is served.
 */
export const PlaceThePage = entryPoint({
  owner: "ghalaax",
  in: PoseliaSdlc,
  for: TheOperators,
  serves: [PractiseGuided],
  trigger: command("place-page"),
  deps: { files: Files, page: PageFile, served: ServedPage, say: SdlcWords, exit: ExitStatus },
  body: ({ files, page, served, say, exit }) => async () => {
    if (!files.exists(page.path)) return { status: exit.failure, body: [say.missing(page.path)] }
    files.copy(page.path, served.path)
    return { status: exit.success, body: [say.placed(page.path, served.path)] }
  },
})

/**
 * The page opens
 * The page delivered, opened in a browser without a screen in each language: a program of the SDLC checks it.
 */
export const PageOpens = check({
  owner: "ghalaax",
  on: [PageFile],
  runs: OpenThePage,
  verifies: [BrowserScreen, BrowserStage, BrowserLoading, BrowserLanguages, BrowserPreferences, BrowserFrames, PlaywrightBrowser, CommandsInTheEngine, MachineFiles],
})

/**
 * On a phone
 * What only a person on a phone can check, signed by one of the people who try it.
 */
export const OnAPhone = check({
  owner: "ghalaax",
  on: [PageFile],
  steps: [
    "Open the page in Chrome on an Android phone, and in Safari on an iPhone",
    "Play the sun salutation: the voice says the breath and the cues, the screen stays awake",
    "Hold the poses: the bowl rings at each change, the voice says each pose",
    "The landmarks follow the body, in the flow and in the holds",
  ],
  by: PhoneTesters,
  verifies: [BrowserBowl, BrowserSpeech, BrowserWakeLock],
})

/**
 * Approved for the public
 * One of the people who publish Poselia approves, on GitHub, the deployment of the page the preview shipped: the job of
 * the public version waits behind its environment until then. The runner records the approval as theirs (D2).
 */
export const ApprovedForThePublic = check({
  owner: "ghalaax",
  on: [PageFile],
  steps: [
    "Open the page the preview shipped, from its run on GitHub, and read it",
    "Approve the deployment of the public version, on the environment the run waits for",
  ],
  by: Publishers,
})

/**
 * The public environment, read
 * Reads, on GitHub, the environment the public version waits behind: what the shipment that sets it compares.
 */
export const PublicEnvironmentRead = check({ owner: "ghalaax", on: [], runs: ReadThePublicEnvironment, verifies: [GitHubCliRepository] })

/**
 * The content, reviewed
 * Each pose and each sequence the app carries, in each language, approved by a teacher who practises, as it is now.
 */
export const ContentReviewed = review({ owner: "ghalaax", of: [Poses, Sequences], by: Teachers })

/**
 * The code shown is verified, a gap said
 * Every scenario that verifies code the page or the programs reach is played; an entry point or a function they reach
 * that no scenario verifies is said, not blocking: a preview is for its author.
 */
export const CodeVerifiedSaid = obligation({
  owner: "ghalaax", applies: Verified, params: { kinds: [KindName.entry, KindName.function] }, gaps: Severity.warning, serves: [PractiseGuided],
})

/**
 * The code shown is verified
 * Every scenario that verifies code the page or the programs reach is played; an entry point or a function they reach
 * that no scenario verifies keeps a public version.
 */
export const CodeVerified = obligation({
  owner: "ghalaax", applies: Verified, params: { kinds: [KindName.entry, KindName.function] }, gaps: Severity.error, serves: [PractiseGuided],
})

/**
 * The product holds
 * Every requirement of the goals the page serves holds, at any depth: what a person practising relies on.
 */
export const ProductServed = obligation({ owner: "ghalaax", applies: Served, serves: [PractiseGuided] })

/**
 * The decisions hold
 * Every ADR the page or the programs apply holds.
 */
export const DecisionsApplied = obligation({ owner: "ghalaax", applies: Applied, serves: [PractiseGuided] })

/**
 * The content is reviewed by a teacher
 * Every review of the content the page carries; content nothing reviews keeps a public version.
 */
export const ContentSeen = obligation({ owner: "ghalaax", applies: Reviewed, gaps: Severity.error, serves: [CheckedContent] })

/**
 * The page is checked by programs
 * Every check of the page a program runs: what a machine proves alone.
 */
export const ProgramChecks = obligation({ owner: "ghalaax", applies: Checked, params: { by: "programs" }, serves: [PractiseGuided] })

/**
 * The page is checked, by hand too
 * Every check of the page, those made on a phone by a person too.
 */
export const AllChecks = obligation({ owner: "ghalaax", applies: Checked, params: { by: "all" }, serves: [PractiseGuided] })

/**
 * The rules of the app hold
 * Every rule of Poselia's graph holds.
 */
export const RulesHeld = obligation({ owner: "ghalaax", applies: Ruled, serves: [PractiseGuided] })

/**
 * The packages are safe
 * Every package the page and the programs use is installed at its version, without a known vulnerability.
 */
export const PackagesSafe = obligation({ owner: "ghalaax", applies: Safe, serves: [PractiseGuided] })

/**
 * What the device keeps, migrated
 * What the page keeps on the device (the person's breath) migrates from every version a deployment kept: a step its
 * owner has not decided keeps the shipment, since a person's breath would be lost.
 */
export const KeptMigrates = obligation({ owner: "ghalaax", applies: Migrated, gaps: Severity.error, serves: [PractiseGuided] })

/**
 * The way of a preview
 * For its author and the few people they show it to: the code verified (a gap said), the page checked by programs, the
 * rules held, the packages safe, what the device keeps migrated; and the foundations, as always.
 */
export const PreviewMode = policy({ owner: "ghalaax", obligations: [CodeVerifiedSaid, ProgramChecks, RulesHeld, PackagesSafe, KeptMigrates] })

/**
 * The way of a setting
 * What sets the repository: its programs' checks, on GitHub as it is; nothing of the page.
 */
export const SettingMode = policy({ owner: "ghalaax", obligations: [ProgramChecks] })

/**
 * The public environment, set
 * The environment the public version waits behind, set on GitHub as Poselia decides it, then read back: shipped by an
 * administrator of the repository, with their own token (D2).
 */
export const EnvironmentSet = shipment({
  owner: "ghalaax",
  target: "github",
  ships: [],
  requires: [PublicEnvironmentRead],
  policy: SettingMode,
  deploys: [SetThePublicEnvironment],
  environment: Machine,
})

/**
 * A preview
 * The page as it is, for its author and the few people they show it to, the way of a preview, from a machine that has
 * what Poselia needs. Placed where it is served.
 */
export const Preview = shipment({
  owner: "ghalaax",
  target: "preview",
  ships: [PageFile],
  requires: [MachineAsked],
  policy: PreviewMode,
  deploys: [PlaceThePage],
  environment: Machine,
})

/**
 * After the preview
 * The page goes public only as the preview shipped it first: the same file, which people saw. An artefact the preview
 * does not ship keeps the public version.
 */
export const AfterThePreview = obligation({
  owner: "ghalaax",
  applies: Preceded,
  params: { by: [Preview] },
  gaps: Severity.error,
  serves: [PractiseGuided],
})

/**
 * The way of a public version
 * For anyone: the page the preview shipped first, the code verified (a gap keeps it), the product's requirements held,
 * the decisions held, the content reviewed by a teacher, the page checked by programs and on a phone, the rules held,
 * the packages safe.
 */
export const PublicMode = policy({
  owner: "ghalaax",
  obligations: [AfterThePreview, CodeVerified, ProductServed, DecisionsApplied, ContentSeen, AllChecks, RulesHeld, PackagesSafe, KeptMigrates],
})

/**
 * A public version
 * The page for anyone, the way of a public version: the page the preview shipped first, promoted as it is, never built
 * again; the checks on a phone, the content reviewed by a teacher, the product's requirements held, from a machine that
 * has what Poselia needs. Placed where it is served.
 */
export const PublicVersion = shipment({
  owner: "ghalaax",
  target: "public",
  ships: [PageFile],
  requires: [MachineAsked],
  policy: PublicMode,
  deploys: [PlaceThePage],
  environment: Machine,
})

/**
 * After the public version
 * The repository's site serves only the page the public version shipped: the same file, which a publisher approved.
 */
export const AfterThePublicVersion = obligation({
  owner: "ghalaax",
  applies: Preceded,
  params: { by: [PublicVersion] },
  gaps: Severity.error,
  serves: [PractiseGuided],
})

/**
 * The way of the site
 * The page the public version shipped, nothing else: what made it public was proven then.
 */
export const SiteMode = policy({ owner: "ghalaax", obligations: [AfterThePublicVersion] })

/**
 * On the repository's site
 * Poselia for anyone on the repository's site (D2), given to it by Trame's make-site at each push on main: the page
 * delivered again from the code on main, promoted only if it is the file the public version shipped.
 */
export const OnTheSite = shipment({
  owner: "ghalaax",
  target: "site",
  ships: [PageFile],
  policy: SiteMode,
  environment: Machine,
})

/**
 * When the preview runs on GitHub, and what it keeps there
 * By hand from GitHub, and at each push on main; on GitHub's Ubuntu 24.04 machine, with Node.js 22, the version Trame
 * runs on here (its types are those of Node 22). What it publishes (the page, as its workflow says) GitHub keeps thirty
 * days: a preview is looked at, then replaced. The evidence is kept too, ninety days, whatever the preview answered: a
 * refused preview says why, and someone reads it later.
 */
export const PreviewOnGitHub = decision<WorkflowSettings>({
  owner: "ghalaax",
  value: { on: { manual: true, branches: ["main"] }, runsOn: "ubuntu-24.04", node: 22, artefacts: { days: 30, evidence: { days: 90 } } },
  rejected: {
    "At each pull request": "a preview is placed where it is served: a pull request would place a page nobody merged",
    "On a schedule": "nothing changes the page between two pushes",
    "The evidence not kept": "what was checked, by whom and on which page would stay on a machine GitHub throws away",
    "GitHub's ninety days for the page too": "a preview replaced every push need not stay three months",
  },
})

/**
 * The preview's workflow
 * The workflow that ships a preview on GitHub, written from its pipeline: it prepares the machine as the plan says, runs
 * trame ship for the person who started it, then publishes the page as an artefact of GitHub (its deployment there) and
 * records where; it keeps the evidence as its settings say. Then the public version (D2): a job that waits behind its
 * environment for one of the people who publish Poselia, records their approval, and ships the page the preview shipped.
 */
export const PreviewWorkflow = artifact({
  owner: "ghalaax",
  path: "../../.github/workflows/poselia-preview.yml",
  media: "application/yaml",
  producedBy: GitHubWorkflow,
  runs: Preview,
  thenRuns: [PublicVersion],
  settings: PreviewOnGitHub,
  publishes: [PageFile],
})

/**
 * The preview's script
 * The script that ships a preview from another machine, written from its pipeline: the person who ships gives their
 * name, it prepares what the plan says, then runs trame ship.
 */
export const PreviewScript = artifact({
  owner: "ghalaax",
  path: "scripts/ship-preview.sh",
  media: "text/x-shellscript",
  producedBy: ShellScript,
  runs: Preview,
})

/**
 * Poselia
 * The app as its people write it: what a pull request brings into the main branch, all its code.
 */
export const ThePoseliaApp = artifact({ owner: "ghalaax", path: "src", version: true })

/**
 * What people decided, published
 * Each part of a declaration people decide (a value, a rule, a statement, the content's rows) is published in trame.lock
 * before it merges: what the pull request changes of it is then its review.
 */
export const PublishedBeforeMerging = obligation({ owner: "ghalaax", applies: Published, gaps: Severity.error, serves: [PractiseGuided] })

/**
 * How a change merges
 * The way Poselia takes a change into its main branch: what people decided is published; and the foundations, as always.
 */
export const MergeMode = policy({ owner: "ghalaax", obligations: [PublishedBeforeMerging] })

/**
 * Into the main branch
 * A pull request into main: it merges once it holds, as the repository's settings say (D1).
 */
export const IntoMain = shipment({ owner: "ghalaax", target: "main", ships: [ThePoseliaApp], policy: MergeMode })

/**
 * How a pull request is checked on GitHub
 * At each pull request into main, on GitHub's Ubuntu 24.04 machine with Node.js 22: its job, named poselia, is a check the
 * repository requires; it writes in it the review of the branch (what its declarations not yet published add to those published), and keeps GitHub from merging a pull request that changes what people decided (a
 * trame.lock of the repository), which a person then merges (D1).
 */
export const PullRequestsOnGitHub = decision<WorkflowSettings>({
  owner: "ghalaax",
  value: {
    on: { pullRequests: ["main"] }, job: "poselia", runsOn: "ubuntu-24.04", node: 22, artefacts: { days: 30 },
    pullRequest: { review: true, merge: "onceItHoldsUnlessDecided" },
  },
  rejected: {
    "Only when a pull request touches the project": "GitHub keeps a pull request waiting for a check it requires and that never ran",
    "Merged by GitHub whatever it changes": "what people decided would reach main without a person",
  },
})

/**
 * Merged once it holds, unless people decided
 * GitHub merges a pull request once its checks hold, unless it changes what people decided (a lock of the repository's
 * projects): a person merges it then. std's way of merging, chosen where the project's commands run and its workflows
 * are written (std 0.44.0, ci 0.13.0).
 */
export const OurWayOfMerging = binding({ owner: "ghalaax", chooses: [MergedUnlessDecided], environments: [Machine], follows: [Strategy] })

/**
 * What people decided is merged by a person
 * A pull request that changes a lock waits for a person; any other is merged by GitHub once it holds.
 */
export const MergedByPeopleWhenTheyDecided = adr({
  owner: "ghalaax",
  context: "Most pull requests change code, which its checks prove; a few change what people decided (a lock), which a check cannot approve for them.",
  consequences: "The project chooses std's way MergedUnlessDecided: GitHub merges a pull request once it holds, unless it changes a lock; the workflow keeps it from merging then, and pull-request says why.",
  rejected: {
    "Merged by GitHub whatever it changes": "what people decided would reach main without a person",
    "Merged by a person, always": "each pull request would wait for a person, even one that changes nothing people decided",
  },
  serves: [PractiseGuided],
  appliedBy: [OurWayOfMerging],
})

/**
 * The pull requests' workflow
 * The workflow that checks a pull request on GitHub, written from the pipeline of the shipment it runs: it prepares the
 * machine as the plan says, writes the review of the branch in the pull request, keeps GitHub from merging what people decided, then
 * runs trame ship.
 */
export const PullRequestWorkflow = artifact({
  owner: "ghalaax",
  path: "../../.github/workflows/poselia-pull-request.yml",
  media: "application/yaml",
  producedBy: GitHubWorkflow,
  runs: IntoMain,
  settings: PullRequestsOnGitHub,
})

/**
 * The files that run it elsewhere
 * The workflow and the script that run the preview elsewhere, and the workflow that checks each pull request, written
 * by trame ship from the graph and kept in the repository where GitHub and a person find them; shipped again when the
 * pipeline one runs changes.
 */
export const RunnersWritten = shipment({
  owner: "ghalaax",
  target: "repository",
  ships: [PreviewWorkflow, PreviewScript, PullRequestWorkflow],
})

/**
 * Code serves the product
 * Every function and entry point of the app that implements no port serves a goal of the product, through what it
 * serves and what that refines.
 */
export const CodeServesTheProduct = rule({
  owner: "ghalaax",
  applies: Reaches,
  params: {
    nodes: { kinds: [KindName.function, KindName.entry], without: { edge: EdgeName.implements } },
    through: [EdgeName.serves, EdgeName.refines],
    to: { kinds: [KindName.goal] },
  },
})

/**
 * Each decision of architecture serves the product
 * An ADR names at least one goal or requirement it serves.
 */
export const AdrsServeTheProduct = rule({
  owner: "ghalaax",
  applies: Linked,
  params: { nodes: { kinds: [KindName.adr] }, edge: EdgeName.serves, atLeast: 1 },
})

/**
 * Where Poselia's runs are brought back from
 * Its repository on GitHub, where its workflow keeps the evidence of the preview and of the public version.
 */
export const OurBringingBack = fn({
  owner: "ghalaax", implements: [BringingBackSettings], serves: [PractiseGuided],
  deps: { where: PoseliaRepository },
  body: ({ where }) => ({ repository: where.name }),
})

/**
 * What a run on GitHub recorded, brought back
 * std's bring-back, on the machine: the evidence a run of Poselia's workflow kept, each file attested by GitHub,
 * recorded by the engine in Poselia's evidence; a pull request brings it into main.
 */
export const BringingBackOnTheMachine = binding({
  owner: "ghalaax",
  chooses: [BringBack, OurBringingBack, GitHubCliRuns, EvidenceInTheEngine],
  environments: [Machine],
  follows: [Command],
  context: "The public version is approved and shipped on GitHub, by a runner Poselia's graph never sees.",
})

/**
 * The evidence of a run on GitHub comes back
 * What the preview and the public version record on GitHub (the approval, the checks, the deployment) is brought back
 * into Poselia's evidence by std's bring-back, then reaches main by a pull request.
 */
export const RunsComeBack = adr({
  owner: "ghalaax",
  context: "Since D2 the public version is approved and shipped on GitHub: its evidence stayed on a runner GitHub throws away, and the graph did not know it had shipped.",
  consequences: "After a run, bring-back <run> adds what it recorded, refused unless GitHub attests each file; the pull request that brings it into main is reviewed as any change.",
  rejected: { "Shipping the public version from a machine only": "the approval of a publisher would be nowhere but in the words of whoever shipped it" },
  serves: [PractiseGuided],
  appliedBy: [OurBringingBack, BringingBackOnTheMachine],
})

/**
 * The SDLC is in the graph
 * What makes a version of Poselia available is declared with the rest: its artefact, the checks and the review it
 * requires and who signs them, the programs that check and deploy it, tested in memory; trame ship runs it and keeps
 * the evidence. The rules of the graph are rules of the std library, applied with their parameters.
 */
export const SdlcInTheGraph = adr({
  owner: "ghalaax",
  context: "A version reached people when its author had looked at it: what was checked, by whom, on which page, was nowhere.",
  consequences: "trame ship refuses a version while a check, a review or a scenario does not hold, says whose it is, and keeps the dossier of each version shipped.",
  rejected: {
    "A script of continuous integration beside the graph": "the steps and their reasons would live in two places, and the graph would not know what was checked",
    "A review in a pull request": "it says neither which rows were seen nor in which language; a change to a row would not undo it",
  },
  serves: [CheckedContent, PractiseGuided],
  appliedBy: [
    Preview, PublicVersion, PageOpens, OnAPhone, ContentReviewed, OpenThePage, PlaceThePage, CodeServesTheProduct, AdrsServeTheProduct,
    PreviewWorkflow, PreviewScript, RunnersWritten, OnTheMachine, SdlcInMemory,
  ],
})

/**
 * The machine is asked first
 * Before a version is checked and placed, trame doctor asks the machine it ships from what Poselia needs of it: a
 * question each, an add-on a provider's adapter or libs/machine offers, chosen here with Poselia's decision about its
 * machines.
 */
export const MachineAskedFirst = adr({
  owner: "ghalaax",
  context: "A machine whose browsers had moved refused the check of the page in Chromium, and nothing had said why before the check ran.",
  consequences: "A preview or a public version is shipped only from a machine that has what Poselia needs, as trame doctor finds it; what it lacks is said by the question that failed.",
  rejected: { "Questions of Poselia's own": "each would be written again beside the library that already asks it, and a provider's version would move without them" },
  serves: [PractiseGuided],
  appliedBy: [WhatTheMachineMustHave, MachineAsked],
})

/**
 * What the scenarios of the SDLC write
 * The error a page raises in a scenario, and the text of a page built in memory.
 */
export const SdlcScenarioData = decision<{ error: string; page: string }>({
  owner: "ghalaax",
  value: { error: "The page broke", page: "<!doctype html><title>Poselia</title>" },
})

/**
 * What the scenarios of the SDLC check
 */
export const SdlcChecks = catalog({
  owner: "ghalaax",
  language: English,
  messages: () => ({
    pageMissing: () => "Without the page delivered, the check fails and says where it should be",
    pagePasses: () => "A page that shows everything passes, and says so",
    pageFails: () => "A page without landmarks, raising an error, fails and says why in each language",
    nothingPlaced: () => "Nothing built, nothing placed",
    pagePlaced: () => "The page built is placed where it is served",
  }),
})

/**
 * What the scenarios of the SDLC check at the edges
 */
export const SdlcEdgeChecks = catalog({
  owner: "ghalaax",
  language: English,
  messages: () => ({
    pageShowsNothing: () => "A page that shows nothing fails, saying in each language that its poses, sequences and player are missing, and plays nothing",
    readOnceSet: () => "Set, the environment read again holds what Poselia decides",
  }),
})

/**
 * What GitHub does at the edges, in the scenarios
 * What GitHub answers when it refuses to set the environment (a token without the rights of an administrator), and the
 * environment as a rule of GitHub's would leave it, whatever is asked: no reviewer, no branch.
 */
export const EnvironmentEdges = decision<{ refusal: string; kept: { reviewers: string[]; branches: string[] } }>({
  owner: "ghalaax",
  value: { refusal: "Must have admin rights to Repository.", kept: { reviewers: [], branches: [] } },
})

/**
 * What the scenarios of the public environment check at the edges
 */
export const EnvironmentEdgeChecks = catalog({
  owner: "ghalaax",
  language: English,
  messages: () => ({
    refused: () => "Refused by GitHub, the environment is not set, and the call GitHub did not take is said",
    keptOtherwise: () => "Kept otherwise by GitHub, the environment set is read back as it differs, and setting it fails",
  }),
})

/**
 * The page is opened as a person would
 * In memory, without the page delivered, the check fails and says where it should be; once it is written, the browser
 * shows a page with its poses, sequences, player and landmarks: the check passes and says so; the same page raising an
 * error, or without landmarks, fails and says why.
 */
export const OpeningThePage = scenario({
  owner: "ghalaax",
  verifies: [OpenThePage, PageSelectors, BrowserInMemory, FilesInMemory],
  env: Test,
  deps: {
    open: OpenThePage, script: BrowserScripted, files: Files, page: PageFile, selectors: PageSelectors, exit: ExitStatus, say: SdlcWords, offered: Languages,
    data: SdlcScenarioData, checks: SdlcChecks, edges: SdlcEdgeChecks, counts: Counts,
  },
  body: ({ open, script, files, page, selectors, exit, say, offered, data, checks, edges, counts }) => async (check) => {
    const missing = await open({ params: {} })
    check(checks.pageMissing(), missing.status === exit.failure && JSON.stringify(missing.body) === JSON.stringify([say.missing(page.path)]))
    files.write(page.path, data.page)
    const one = { count: counts.one }
    const whole = { [selectors.poses]: one, [selectors.sequences]: one, [selectors.play]: one, [selectors.player]: one, [selectors.landmarks]: one }
    script.show(page.path, { elements: whole, errors: [] })
    const passed = await open({ params: {} })
    check(checks.pagePasses(), passed.status === exit.success && JSON.stringify(passed.body) === JSON.stringify([say.opens(offered)]))
    const { [selectors.landmarks]: _, ...without } = whole
    script.show(page.path, { elements: without, errors: [data.error] })
    const failed = await open({ params: {} })
    const found = failed.body as string[]
    check(checks.pageFails(),
      failed.status === exit.failure && offered.every((l) => found.includes(say.noLandmarks(l)) && found.includes(say.pageError(l, data.error))))
    script.show(page.path, { elements: {}, errors: [] })
    const clicked = script.clicks().length
    const empty = await open({ params: {} })
    const said = empty.body as string[]
    check(edges.pageShowsNothing(), empty.status === exit.failure && script.clicks().length === clicked && offered.every((l) =>
      [say.noPoses(l), say.noSequence(l), say.noPlayer(l), say.noLandmarks(l)].every((m) => said.includes(m))))
  },
})

/**
 * The public environment is set as decided
 * In memory, the environment nobody set is said missing; set, it holds what Poselia decides, its reviewers the logins
 * of the people who publish it. Refused by GitHub, setting it fails saying so; kept otherwise, it fails saying what differs.
 */
export const SettingThePublicEnvironment = scenario({
  owner: "ghalaax",
  verifies: [ReadThePublicEnvironment, SetThePublicEnvironment, EnvironmentDecided, RepositoryInMemory],
  env: Test,
  deps: {
    read: ReadThePublicEnvironment, set: SetThePublicEnvironment, decided: EnvironmentDecided, environment: PublicEnvironment, exit: ExitStatus,
    say: EnvironmentWords, checks: EnvironmentChecks, edges: SdlcEdgeChecks, kept: RepositoryKept, where: PoseliaRepository, cases: EnvironmentEdges,
    atTheEdges: EnvironmentEdgeChecks, counts: Counts,
  },
  body: ({ read, set, decided, environment, exit, say, checks, edges, kept, where, cases, atTheEdges, counts }) => async (check) => {
    const before = await read({ params: {} })
    check(checks.missing(), before.status === exit.success && JSON.stringify(before.body) !== JSON.stringify([say.holds(environment.name)]))
    const done = await set({ params: {} })
    check(checks.set(), done.status === exit.success && counts.any(decided().reviewers) &&
      JSON.stringify(done.body) === JSON.stringify([say.holds(environment.name)]))
    const after = await read({ params: {} })
    check(edges.readOnceSet(), after.status === exit.success && JSON.stringify(after.body) === JSON.stringify([say.holds(environment.name)]))
    kept.refusing(cases.refusal)
    const refused = await set({ params: {} })
    kept.refusing(undefined)
    check(atTheEdges.refused(), refused.status === exit.failure && JSON.stringify(refused.body) === JSON.stringify([say.refused(cases.refusal)]))
    kept.keeps(where.name, environment.name, cases.kept)
    const otherwise = await set({ params: {} })
    check(atTheEdges.keptOtherwise(), otherwise.status === exit.failure && counts.any(otherwise.body as readonly string[]))
  },
})

/**
 * The page is placed where it is served
 * In memory, a page built is copied where it is served; without a page built, nothing is placed and it fails.
 */
export const PlacingThePage = scenario({
  owner: "ghalaax",
  verifies: [PlaceThePage, FilesInMemory],
  env: Test,
  deps: { place: PlaceThePage, files: Files, kept: FilesKept, page: PageFile, served: ServedPage, exit: ExitStatus, data: SdlcScenarioData, checks: SdlcChecks },
  body: ({ place, files, kept, page, served, exit, data, checks }) => async (check) => {
    const before = await place({ params: {} })
    check(checks.nothingPlaced(), before.status === exit.failure && !kept.written().has(served.path))
    files.write(page.path, data.page)
    const after = await place({ params: {} })
    check(checks.pagePlaced(), after.status === exit.success && kept.written().get(served.path) === files.read(page.path))
  },
})

/**
 * D2, decided on 4 December: the runner records what it ships as itself, for the person who started the workflow; GitHub attests what a job made; the public version is a stage after the preview, waiting behind its environment for one of the people who publish Poselia
 */
export const PreviewOnGitHubAmendment = amend(
  PreviewOnGitHub,
  { value: { runner: "github-actions", attest: true, stages: { PublicVersion: { job: "public", environment: "poselia-public", approval: "ApprovedForThePublic" } } } },
  {
    owner: "claude",
    why: "D2, decided on 4 December: the runner records what it ships as itself, for the person who started the workflow; GitHub attests what a job made; the public version is a stage after the preview, waiting behind its environment for one of the people who publish Poselia",
    from: "2026-12-05",
  },
)

/**
 * D2, decided on 4 December: the runner records what it checks as itself, for the person who opened the pull request, never in their name
 */
export const PullRequestsOnGitHubAmendment = amend(PullRequestsOnGitHub, { value: { runner: "github-actions" } }, { owner: "claude", why: "D2, decided on 4 December: the runner records what it checks as itself, for the person who opened the pull request, never in their name", from: "2026-12-05" })

/**
 * Merging no longer said in the settings
 * Whether GitHub merges is the project's way of merging, std's strategy MergedUnlessDecided chosen by its binding (std
 * 0.44.0): the word the settings still said of it is read by nothing, and leaves them (g166).
 */
export const MergeNoLongerSaid = removal(PullRequestsOnGitHub, "value.pullRequest.merge", {
  owner: "claude",
  why: "How a pull request merges is a strategy of std's port Merging since std 0.44.0; nothing reads this word any more",
  from: "2026-12-12",
})
