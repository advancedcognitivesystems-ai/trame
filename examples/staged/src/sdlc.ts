/** Staged · SDLC */

import { EngineCommand, Severity } from "#trame/kernel"
import { decision } from "#trame/kinds/decision"
import { catalog } from "#trame/kinds/catalog"
import { component } from "#trame/kinds/component"
import { entryPoint, command } from "#trame/kinds/entry-point"
import { fn } from "#trame/kinds/function"
import { binding } from "#trame/kinds/binding"
import { artifact } from "#trame/kinds/artifact"
import { check } from "#trame/kinds/check"
import { role } from "#trame/kinds/role"
import { shipment } from "#trame/kinds/shipment"
import { obligation } from "#trame/kinds/obligation"
import { policy } from "#trame/kinds/policy"
import { adr } from "#trame/kinds/adr"
import { ProgramCommands, CommandsInTheEngine, Files, MachineFiles, HeadlessBrowser, PlaywrightBrowser, PlaywrightBrowserInstalled } from "#std/tooling"
import { SystemSupported, NodeRecentEnough, GitInstalled, WhatTheMachineRuns, type MachineRequired } from "#machine/machine"
import { Checked, Preceded } from "#judgment/obligations"
import { GitHubWorkflow, type WorkflowSettings } from "#ci/github"
import { Adapter, Plugin, Strategy } from "#std/patterns"
import { MergedByAPerson } from "#std/repository"
import { BrowserLoading } from "#std/platform"
import { Css } from "#std/html"
import { ExitStatus } from "#std/system"
import { Counts } from "#std/algebra"
import { TheOperators } from "#std/access"
import { PageInStages, English } from "./product"
import { StagedPage, PageNames, BrowserGreeting } from "./app"
import { Local } from "./taken"

// How a version of the page reaches people: the page is an artefact its delivery produces; a program opens it in a
// browser without a screen, another places it where it is served; a person checks it on a phone. A preview ships it
// first; a public version ships the page the preview shipped, promoted as it is.

/**
 * People who try it on a phone
 * Who checks, on a phone, what a browser without a screen cannot see.
 */
export const PhoneTesters = role({ owner: "trame", people: ["ghalaax"] })

/**
 * The page's SDLC
 * The programs that check and place the page, run by trame ship: the first word names the command.
 */
export const StagedSdlc = component({
  owner: "trame",
  language: "typescript",
  environments: [Local],
  deps: { exposure: ProgramCommands },
})

/**
 * On the machine
 * The programs run in the engine's process, read the project's files from the disk and open the page in Chromium
 * driven by Playwright, as the standard library realizes them.
 */
export const OnTheMachine = binding({
  owner: "trame",
  chooses: [CommandsInTheEngine, MachineFiles, PlaywrightBrowser],
  environments: [Local],
  follows: [Adapter],
})

/**
 * The machines the page ships from
 * The systems its programs run on, as Node names them, and the least major of Node they need.
 */
export const OurMachines = decision<MachineRequired>({
  owner: "trame",
  value: { systems: ["linux", "darwin"], node: 22 },
  rejected: { "Windows too": "trame.sh, which runs every command, is a POSIX shell script" },
})

/**
 * What the machine runs, for the page
 */
export const OurMachineSettings = fn({
  owner: "trame", implements: [WhatTheMachineRuns],
  deps: { machines: OurMachines },
  body: ({ machines }) => ({ required: () => machines }),
})

/**
 * What the machine must have
 * trame doctor asks, besides what the engine asks: the browser Playwright drives, a system the page ships from, Node
 * recent enough, Git.
 */
export const WhatTheMachineMustHave = binding({
  owner: "trame",
  chooses: [PlaywrightBrowserInstalled, SystemSupported, NodeRecentEnough, GitInstalled, OurMachineSettings],
  environments: [Local],
  follows: [Plugin],
})

/**
 * The machine has what the page needs
 * trame doctor, run by the engine that ships, asks what the project chooses to ask besides the engine's own questions.
 */
export const MachineAsked = check({
  owner: "trame", on: [], command: EngineCommand.doctor,
  verifies: [PlaywrightBrowserInstalled, SystemSupported, NodeRecentEnough, GitInstalled, OurMachineSettings],
})

/**
 * The page
 * The page its delivery writes, which a browser opens as it is: what every version ships.
 */
export const PageFile = artifact({ owner: "trame", media: "text/html; charset=utf-8", producedBy: StagedPage })

/**
 * Where the page is served
 * The file a web server serves the page from, in the project: the page is placed there when a version ships.
 */
export const ServedPage = decision<{ path: string }>({
  owner: "trame",
  value: { path: "public/index.html" },
  rejected: { "A file per version": "a person opens one address; the dossiers keep which version was placed" },
})

/**
 * How the page is opened
 * How long the page settles once opened, in seconds.
 */
export const PageOpening = decision<{ settle: number }>({ owner: "trame", value: { settle: 1 } })

/**
 * What the page is asked
 * The selector of the words the page writes, from the names it gives them.
 */
export const PageSelectors = fn({
  owner: "trame",
  serves: [PageInStages],
  deps: { names: PageNames, css: Css },
  body: ({ names, css }) => ({ greeting: css.classSelector + names.greeting }),
})

/**
 * What the programs of the SDLC say
 */
export const SdlcWords = catalog({
  owner: "trame",
  language: English,
  messages: () => ({
    opens: () => "The page opens: its words are shown, no error",
    noGreeting: () => "The page shows no words",
    pageError: (error: string) => `The page raised "${error}"`,
    placed: (from: string, to: string) => `${from} placed at ${to}`,
    missing: (path: string) => `${path} is not there: trame ship builds it first`,
  }),
})

/**
 * Open the page
 * Opens the page delivered in Chromium without a screen: its words are shown, and the page raises no error. It fails
 * when anything is missing, and at once when the page is not where its delivery writes it.
 */
export const OpenThePage = entryPoint({
  owner: "trame",
  in: StagedSdlc,
  for: TheOperators,
  serves: [PageInStages],
  trigger: command("open-page"),
  deps: {
    browser: HeadlessBrowser, files: Files, page: PageFile, language: English, selectors: PageSelectors, opening: PageOpening, say: SdlcWords,
    exit: ExitStatus, counts: Counts,
  },
  body: ({ browser, files, page, language, selectors, opening, say, exit, counts }) => async () => {
    if (!files.exists(page.path)) return { status: exit.failure, body: [say.missing(page.path)] }
    const shown = await browser.open(page.path, language.tag)
    await shown.wait(opening.settle)
    const found = [
      ...((await shown.count(selectors.greeting)) === counts.zero ? [say.noGreeting()] : []),
      ...shown.errors().map((error) => say.pageError(error)),
    ]
    await shown.close()
    return counts.isEmpty(found) ? { status: exit.success, body: [say.opens()] } : { status: exit.failure, body: found }
  },
})

/**
 * Place the page
 * Copies the page built to where it is served.
 */
export const PlaceThePage = entryPoint({
  owner: "trame",
  in: StagedSdlc,
  for: TheOperators,
  serves: [PageInStages],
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
 * The page delivered, opened in a browser without a screen: a program of the SDLC checks it.
 */
export const PageOpens = check({
  owner: "trame",
  on: [PageFile],
  runs: OpenThePage,
  verifies: [BrowserGreeting, BrowserLoading, PlaywrightBrowser, CommandsInTheEngine, MachineFiles],
})

/**
 * On a phone
 * What only a person on a phone can check, signed by one of the people who try it.
 */
export const OnAPhone = check({
  owner: "trame",
  on: [PageFile],
  steps: ["Open the page in a browser of a phone: its words are shown, and nothing overflows the screen"],
  by: PhoneTesters,
})

/**
 * The page checked by programs
 */
export const ProgramChecks = obligation({ owner: "trame", applies: Checked, params: { by: "programs" }, serves: [PageInStages] })

/**
 * The way of a preview
 * The page checked by programs; and the foundations, as always.
 */
export const PreviewMode = policy({ owner: "trame", obligations: [ProgramChecks] })

/**
 * A preview
 * The page as it is, from a machine that has what it needs, placed where it is served.
 */
export const Preview = shipment({
  owner: "trame",
  target: "preview",
  ships: [PageFile],
  requires: [MachineAsked],
  policy: PreviewMode,
  deploys: [PlaceThePage],
  environment: Local,
})

/**
 * After the preview
 * The page goes public only as the preview shipped it first: the same file.
 */
export const AfterThePreview = obligation({ owner: "trame", applies: Preceded, params: { by: [Preview] }, gaps: Severity.error, serves: [PageInStages] })

/**
 * The way of a public version
 * The page the preview shipped first; and the foundations, as always.
 */
export const PublicMode = policy({ owner: "trame", obligations: [AfterThePreview] })

/**
 * A public version
 * The page for anyone: the page the preview shipped first, promoted as it is, never built again; placed where it is
 * served.
 */
export const PublicVersion = shipment({
  owner: "trame",
  target: "public",
  ships: [PageFile],
  requires: [MachineAsked],
  policy: PublicMode,
  deploys: [PlaceThePage],
  environment: Local,
})

/**
 * How the preview runs on GitHub
 * By hand, or at each push on main, on GitHub's Ubuntu 24.04 machine with Node.js 22; the page kept a day.
 */
export const PreviewOnGitHub = decision<WorkflowSettings>({
  owner: "trame",
  value: { on: { manual: true, branches: ["main"] }, runsOn: "ubuntu-24.04", node: 22, artefacts: { days: 1 } },
  rejected: { "At each pull request": "a preview is placed where it is served: a pull request would place a page nobody merged" },
})

/**
 * The preview's workflow
 * The workflow that would ship a preview on GitHub, written from its pipeline. It is written beside the project, where
 * GitHub never runs it: the project exists for Trame's scenarios.
 */
export const PreviewWorkflow = artifact({
  owner: "trame",
  path: "runners/preview.yml",
  media: "application/yaml",
  producedBy: GitHubWorkflow,
  runs: Preview,
  settings: PreviewOnGitHub,
  publishes: [PageFile],
})

/**
 * How a pull request merges
 * A person merges it: nothing of this project is merged by GitHub on its own.
 */
export const OurWayOfMerging = binding({ owner: "trame", chooses: [MergedByAPerson], environments: [Local], follows: [Strategy] })

/**
 * The files that run it elsewhere
 * The workflow that runs the preview elsewhere, written by trame ship from the graph.
 */
export const RunnersWritten = shipment({ owner: "trame", target: "repository", ships: [PreviewWorkflow] })

/**
 * The SDLC in the graph, on a machine
 * A version of the page is checked and placed by programs of its graph, from a machine trame doctor asked first.
 */
export const ShippedFromAMachine = adr({
  owner: "trame",
  context: "Trame's scenarios ship an application's page in stages: a preview, then a public version that promotes the page the preview shipped.",
  consequences: "The programs run in the engine's process on a machine, with the standard library's realizations; trame doctor asks the machine what the project needs of it, as libs/machine and Playwright's adapter ask it.",
  rejected: { "Programs of the project's own for the machine": "each would be written again beside the library that already asks it" },
  serves: [PageInStages],
  appliedBy: [OnTheMachine, WhatTheMachineMustHave, OurWayOfMerging, MachineAsked, PageOpens, Preview, PublicVersion],
})
