/** Standard library · Releases */

// Written by trame release at each version, from the releases already here and the one it freezes: do not edit. A
// release's own record is written after its sources are copied, so it is not in its own copy.

import { release } from "#trame/kinds/release"
import { CallersNamed, ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold } from "./product"

/**
 * Version 0.1.0
 */
export const R0_1_0 = release({
  owner: "trame",
  version: "0.1.0",
  date: "2026-10-26",
  what: "First version of the standard library: the structures bodies share (counts, sequences, texts, value types), the published standards (web, ECMAScript, text, algorithms, measures, system), the design patterns, and the loading of a page with its browser realization",
  fingerprint: "c8a0e8c2e66af0aa",
  language: "shared",
  serves: [CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations],
})

/**
 * Version 0.2.0
 */
export const R0_2_0 = release({
  owner: "trame",
  version: "0.2.0",
  date: "2026-10-26",
  what: "The device's services as ports: preferences, the device's languages, a voice, the screen kept awake, with the browser's realizations and, for scenarios, realizations kept in memory; the Screen Wake Lock API",
  fingerprint: "29b96f4135a8d58c",
  language: "shared",
  serves: [CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations],
})

/**
 * Version 0.3.0
 */
export const R0_3_0 = release({
  owner: "trame",
  version: "0.3.0",
  date: "2026-10-26",
  what: "HTML and CSS: the HTML, WAI-ARIA, SVG and CSS standards move here from Trame, with the elements a page is made of (headings, header, main, footer, nav)",
  fingerprint: "f69c88114c3c885d",
  language: "shared",
  serves: [CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations],
})

/**
 * Version 0.4.0
 */
export const R0_4_0 = release({
  owner: "trame",
  version: "0.4.0",
  date: "2026-10-26",
  what: "The frames of the screen as a port (AnimationFrames, with the browser's and, for scenarios, frames turned by hand), what a voice said and whether the screen is kept awake for scenarios, the SVG namespace and the pointer-down event",
  fingerprint: "9bc7811c6e6acfe9",
  language: "shared",
  serves: [CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations],
})

/**
 * Version 0.5.0
 */
export const R0_5_0 = release({
  owner: "trame",
  version: "0.5.0",
  date: "2026-10-26",
  what: "Seeded draws: a number, an integer between bounds, an element by its weight, the same from the same seed",
  fingerprint: "c0645b631e7479b5",
  language: "shared",
  serves: [CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations],
})

/**
 * Version 0.6.0
 */
export const R0_6_0 = release({
  owner: "trame",
  version: "0.6.0",
  date: "2026-10-26",
  what: "The voice says whether the device can speak, and picks a voice of the language asked (Chrome on Android); language tags",
  fingerprint: "040d790c0122ef2a",
  language: "shared",
  serves: [CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations],
})

/**
 * Version 0.7.0
 */
export const R0_7_0 = release({
  owner: "trame",
  version: "0.7.0",
  date: "2026-10-26",
  what: "The voice keeps what it last failed with; Web Speech and Web Audio standards",
  fingerprint: "88ea655c5914f2ee",
  language: "shared",
  serves: [CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations],
})

/**
 * Version 0.8.0
 */
export const R0_8_0 = release({
  owner: "trame",
  version: "0.8.0",
  date: "2026-10-27",
  what: "Rules a project applies with their parameters (Reaches, NeverReaches, Linked, WithoutEffects, WordsOf); the SDLC's tooling: program commands, project files, a headless browser, each for a machine and in memory; class selectors in CSS",
  fingerprint: "07a1e5e13baf675b",
  language: "shared",
  serves: [CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules],
})

/**
 * Version 0.9.0
 */
export const R0_9_0 = release({
  owner: "trame",
  version: "0.9.0",
  date: "2026-10-28",
  what: "The vocabulary Directions for the way a rule follows an edge; what Playwright asks once installed (its Chromium), for the plan of a run elsewhere; the current directory of POSIX",
  fingerprint: "bb918531117eb046",
  language: "shared",
  serves: [CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules],
})

/**
 * Version 0.10.0
 */
export const R0_10_0 = release({
  owner: "trame",
  version: "0.10.0",
  date: "2026-10-28",
  what: "Obligations: the families of what a shipment must prove, derived from what it reaches (Verified, Served, Applied, Reviewed, Checked and the vocabulary CheckWays, Ruled, Safe), each with acceptance criteria",
  fingerprint: "ee326c1d4ec718a5",
  language: "shared",
  serves: [CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules],
})

/**
 * Version 0.11.0
 */
export const R0_11_0 = release({
  owner: "trame",
  version: "0.11.0",
  date: "2026-10-29",
  what: "Scenarios of its own: an environment Test where it plays what it offers, its realizations kept in memory chosen there, and three scenarios (the seeded draws, the device in memory, the tooling in memory); a check whose program verifies reached code is an obligation of Verified and closes its gap; a page chooses an option of a list (BrowserPage.choose, Playwright's selectOption, recorded in memory); the CSS id selector, the hunk and range separator of unified differences, fs.watch's change event",
  fingerprint: "1b784454ac5ba502",
  language: "shared",
  serves: [CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules],
})

/**
 * Version 0.11.1
 */
export const R0_11_1 = release({
  owner: "trame",
  version: "0.11.1",
  date: "2026-10-29",
  what: "Verified obliges only what a machine runs: the scenarios and the checks a program runs; a check made by hand is the family Checked's business, and leaves the gap of what it alone verifies",
  fingerprint: "e2b6550a84f52c8b",
  language: "shared",
  serves: [CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules],
})

/**
 * Version 0.12.0
 */
export const R0_12_0 = release({
  owner: "trame",
  version: "0.12.0",
  date: "2026-11-01",
  what: "The language named by its names (#trame/kernel, #trame/kinds/*), the rules written as bodies (g79), the quantities Time and Ratio (g80), what the platform may do and typed commands (module effects, g83–g84), where a package comes from (PackageSources, g87)",
  fingerprint: "644a5f0395a97522",
  language: "shared",
  serves: [CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules],
})

/**
 * Version 0.13.0
 */
export const R0_13_0 = release({
  owner: "trame",
  version: "0.13.0",
  date: "2026-11-01",
  what: "Where a package comes from publishes too, and names its origins (PackageOrigins: by its path, from a registry); node:module's registerHooks in the table of the platform",
  fingerprint: "a2c76173f7693d92",
  language: "shared",
  serves: [CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules],
})

/**
 * Version 0.14.0
 */
export const R0_14_0 = release({
  owner: "trame",
  version: "0.14.0",
  date: "2026-11-03",
  what: "Time counts milliseconds too, and the bodies that met JavaScript's clocks receive Time instead of the prelude's ms and elapsed",
  fingerprint: "46999c272f5c420d",
  language: "shared",
  serves: [CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules],
})

/**
 * Version 0.15.0
 */
export const R0_15_0 = release({
  owner: "trame",
  version: "0.15.0",
  date: "2026-11-03",
  what: "A package's source says which versions it holds; npm's words to install what a project names",
  fingerprint: "911af2d98a5ddddd",
  language: "shared",
  serves: [CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules],
})

/**
 * Version 0.16.0
 */
export const R0_16_0 = release({
  owner: "trame",
  version: "0.16.0",
  date: "2026-11-04",
  what: "The library ships its versions through its own graph: NextVersion, under VersionMode; the command maker verified by a scenario",
  fingerprint: "a6bf5318db876e16",
  language: "shared",
  serves: [CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.17.0
 */
export const R0_17_0 = release({
  owner: "trame",
  version: "0.17.0",
  date: "2026-11-08",
  what: "The family Preceded: a shipment waits for those that precede it to ship first the same artefacts, the same file (C2)",
  fingerprint: "ad52abcce7119bba",
  language: "shared",
  serves: [CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.18.0
 */
export const R0_18_0 = release({
  owner: "trame",
  version: "0.18.0",
  date: "2026-11-18",
  what: "access: the audiences Anyone, TheSystem and TheOperators; the family Identified",
  fingerprint: "7e9e89a93567af15",
  language: "shared",
  serves: [CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.18.1
 */
export const R0_18_1 = release({
  owner: "trame",
  version: "0.18.1",
  date: "2026-11-18",
  what: "Playwright 1.63.0, whose Chromium the machine has",
  fingerprint: "7c6f86977099fcef",
  language: "shared",
  serves: [CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.19.0
 */
export const R0_19_0 = release({
  owner: "trame",
  version: "0.19.0",
  date: "2026-11-18",
  what: "Published: what people decided is published before a shipment takes it (D1); a version proves its data reviewed",
  fingerprint: "7e2307f67b6a5327",
  language: "shared",
  serves: [CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.20.0
 */
export const R0_20_0 = release({
  owner: "trame",
  version: "0.20.0",
  date: "2026-11-19",
  what: "A repository on GitHub as a project's graph decides it: its settings (the branch, the checks, up to date, the approvals, the merge method, the automatic merge, merged branches deleted, the pages), the port RepositoryApi that applies and reads them back, realized by GitHub's command line and in memory; RepositoryCompared says the parts a repository does not hold; GitHub's REST API cited; moved from ci, where a writer of a script set them",
  fingerprint: "f10b88a0025a0d32",
  language: "shared",
  serves: [CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.21.0
 */
export const R0_21_0 = release({
  owner: "trame",
  version: "0.21.0",
  date: "2026-11-20",
  what: "How a project judges harder than the language, never softer (C4): the port Hardening, the structure Raising and its laws, the strategies AsTheLanguageSays and EveryWarning chosen by a binding where a project's build evaluates",
  fingerprint: "11af7c0453654031",
  language: "shared",
  serves: [CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.22.0
 */
export const R0_22_0 = release({
  owner: "trame",
  version: "0.22.0",
  date: "2026-11-22",
  what: "Commands a project chooses (E3): the component LibraryCommands with pull-request and propagate, their settings ports; the ports Branches, PullRequests, AutoMerge and ProgramRuns, realized on a machine, in a session of Claude Code and in memory; the pattern Command; POSIX's slash",
  fingerprint: "73116234162e1cca",
  language: "shared",
  serves: [ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.22.1
 */
export const R0_22_1 = release({
  owner: "trame",
  version: "0.22.1",
  date: "2026-11-22",
  what: "propagate: two projects that import each other, the one that waits for the fewest first, the first decided among them",
  fingerprint: "5021d2d8af163b91",
  language: "shared",
  serves: [ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.22.2
 */
export const R0_22_2 = release({
  owner: "trame",
  version: "0.22.2",
  date: "2026-11-22",
  what: "propagate runs the launcher by its path from the repository's root",
  fingerprint: "d3c890b34b2183ab",
  language: "shared",
  serves: [ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.22.3
 */
export const R0_22_3 = release({
  owner: "trame",
  version: "0.22.3",
  date: "2026-11-22",
  what: "propagate writes a project's files that run elsewhere again when any file that records its references moved (the settings name them)",
  fingerprint: "60be38b8e207181c",
  language: "shared",
  serves: [ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.23.0
 */
export const R0_23_0 = release({
  owner: "trame",
  version: "0.23.0",
  date: "2026-11-22",
  what: "trame merge: a pull request merged once its checks passed, by the method decided, saying whose decisions it changes, the base checked out after; pull requests read, their checks, their files page by page; a branch brought up to date",
  fingerprint: "2c958c6df068995e",
  language: "shared",
  serves: [ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.24.0
 */
export const R0_24_0 = release({
  owner: "trame",
  version: "0.24.0",
  date: "2026-11-24",
  what: "Commands run in the engine: CommandsInTheEngine offers a program's commands to the engine that imports it (E3, part 3)",
  fingerprint: "f9e692913a6f8704",
  language: "shared",
  serves: [ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.25.0
 */
export const R0_25_0 = release({
  owner: "trame",
  version: "0.25.0",
  date: "2026-11-25",
  what: "Extension points: trame doctor's MachineNeeds (Playwright's browser installed) and trame init's ProjectRepairs; the pattern Plugin (E3, part 3)",
  fingerprint: "5e7440b5d55f71e9",
  language: "shared",
  serves: [ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.26.0
 */
export const R0_26_0 = release({
  owner: "trame",
  version: "0.26.0",
  date: "2026-11-25",
  what: "What the machine is asked: Node's versions described among the platform's effects, Git's version option (for libs/machine)",
  fingerprint: "d45c7747ee5e5151",
  language: "shared",
  serves: [ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.27.0
 */
export const R0_27_0 = release({
  owner: "trame",
  version: "0.27.0",
  date: "2026-11-25",
  what: "The family Verified counts a check a command the engine keeps runs (g122)",
  fingerprint: "8feb27eab07a9b7d",
  language: "shared",
  serves: [ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.28.0
 */
export const R0_28_0 = release({
  owner: "trame",
  version: "0.28.0",
  date: "2026-11-26",
  what: "the engine as a provider: the port TheProject, realized in the engine and, in a scenario, by the engine that plays it",
  fingerprint: "6ec9817f19e1eb38",
  language: "shared",
  serves: [ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.29.0
 */
export const R0_29_0 = release({
  owner: "trame",
  version: "0.29.0",
  date: "2026-11-26",
  what: "the languages the engine reads for every project (HTML, CSS), read through the port LanguageReading, which the engine realizes",
  fingerprint: "2229329d5c9f983b",
  language: "shared",
  serves: [ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.29.1
 */
export const R0_29_1 = release({
  owner: "trame",
  version: "0.29.1",
  date: "2026-11-27",
  what: "the decision behind the library's choices; the grammars' versions named once, by the engine's packages",
  fingerprint: "1e0910d6f1dc66af",
  language: "shared",
  serves: [ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.30.0
 */
export const R0_30_0 = release({
  owner: "trame",
  version: "0.30.0",
  date: "2026-11-27",
  what: "Trame's reference syntax, which the engine gives and renderers read, in the module engine",
  fingerprint: "a85cd39da95a106b",
  language: "shared",
  serves: [ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.31.0
 */
export const R0_31_0 = release({
  owner: "trame",
  version: "0.31.0",
  date: "2026-11-28",
  what: "A command's line read by what it declares, std's options apart: the format its documents are written in, an extension point (AnswerFormats) with JSON; the JSON formatting and the media types of Markdown and plain text",
  fingerprint: "9bd1ced9100e8814",
  language: "shared",
  serves: [ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.32.0
 */
export const R0_32_0 = release({
  owner: "trame",
  version: "0.32.0",
  date: "2026-11-28",
  what: "A text read back by the engine (LanguageReading's readText); the page's program, bundled by the engine (TheProject's page); what a command that keeps running asks of the machine (module running: the clock, timers, a server of HTTP, lines printed as it goes, with Node.js's realizations and, for scenarios, a clock stopped, a server asked in memory, the lines kept)",
  fingerprint: "5ee4f3123d0cc584",
  language: "shared",
  serves: [ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.33.0
 */
export const R0_33_0 = release({
  owner: "trame",
  version: "0.33.0",
  date: "2026-11-28",
  what: "The name a person types to run the engine, which the project at hand gives (TheProject's program): what a page's brand writes",
  fingerprint: "0b4e2cab36274fac",
  language: "shared",
  serves: [ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.34.0
 */
export const R0_34_0 = release({
  owner: "trame",
  version: "0.34.0",
  date: "2026-11-29",
  what: "TypeScript, Trame's before: the language of every graph and of the programs assembled from it (its queries, its examples, the globals that reach outside, TypeScript's libraries of types), read through LanguageReading; and module typescript, the syntax elements of a program (Trame's assembly writes with them, a page its scripts)",
  fingerprint: "827086b849897022",
  language: "shared",
  serves: [ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.35.0
 */
export const R0_35_0 = release({
  owner: "trame",
  version: "0.35.0",
  date: "2026-12-01",
  what: "What judges left std for the judgment library (P4): the families of obligations, the rules, the ways of judging, the effects and the seal; what is left of obligations leads the generations frozen with std 0.34.0 to it. Its languages say how their drivers answer the checks every body owes",
  fingerprint: "c5fbcfd17737157d",
  language: "shared",
  serves: [CallersNamed, ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.36.0
 */
export const R0_36_0 = release({
  owner: "trame",
  version: "0.36.0",
  date: "2026-12-01",
  what: "YAML and Bash are std's languages, with their standards (ci's until then), so that what ci's writers write is read back in them (P4); a command's lines no longer receive counts they never used",
  fingerprint: "305f36686bff99bc",
  language: "shared",
  serves: [CallersNamed, ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.36.1
 */
export const R0_36_1 = release({
  owner: "trame",
  version: "0.36.1",
  date: "2026-12-01",
  what: "The Bash language is titled as it reads: read as Bash",
  fingerprint: "43176b631b6b7b5e",
  language: "shared",
  serves: [CallersNamed, ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.37.0
 */
export const R0_37_0 = release({
  owner: "trame",
  version: "0.37.0",
  date: "2026-12-01",
  what: "The module that led the generations frozen with std 0.34.0 to the judgment's obligations is gone: every project runs a generation frozen with 0.35.0 or later",
  fingerprint: "a418b6676526197d",
  language: "shared",
  serves: [CallersNamed, ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.38.0
 */
export const R0_38_0 = release({
  owner: "trame",
  version: "0.38.0",
  date: "2026-12-05",
  what: "A repository's deployment environments (D2): who approves a job that deploys there and from which branch, set through RepositoryApi and read back (EnvironmentCompared), with the places an actor's identity is kept",
  fingerprint: "f8d808ceb6bcd87c",
  language: "shared",
  serves: [CallersNamed, ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.39.0
 */
export const R0_39_0 = release({
  owner: "trame",
  version: "0.39.0",
  date: "2026-12-05",
  what: "bring-back: the evidence a run kept on GitHub, attested, handed to the engine (D2); EvidenceArtefacts, Runs, ProjectEvidence",
  fingerprint: "75cf6366c48bd0f6",
  language: "shared",
  serves: [CallersNamed, ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.39.1
 */
export const R0_39_1 = release({
  owner: "trame",
  version: "0.39.1",
  date: "2026-12-05",
  what: "bring-back's refusal names the first file GitHub does not attest and counts them; std reads ci 0.11.0",
  fingerprint: "ddab2127d51a7c58",
  language: "shared",
  serves: [CallersNamed, ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.40.0
 */
export const R0_40_0 = release({
  owner: "trame",
  version: "0.40.0",
  date: "2026-12-05",
  what: "make-site: the repository's site, each project's graph and each app as its project ships it to the site (D2); GitHubPagesSite; POSIX's dot-dot",
  fingerprint: "5093e7a890259ecb",
  language: "shared",
  serves: [CallersNamed, ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.41.0
 */
export const R0_41_0 = release({
  owner: "trame",
  version: "0.41.0",
  date: "2026-12-06",
  what: "bring-back brings back each stage GitHub attests whole and says which it leaves; each distinct content verified once, together",
  fingerprint: "89e92a5d5bf8d563",
  language: "shared",
  serves: [CallersNamed, ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.41.1
 */
export const R0_41_1 = release({
  owner: "trame",
  version: "0.41.1",
  date: "2026-12-06",
  what: "bring-back asks again, alone, each attestation GitHub refused among many asked at once",
  fingerprint: "16c51f3a9b83c789",
  language: "shared",
  serves: [CallersNamed, ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.42.0
 */
export const R0_42_0 = release({
  owner: "trame",
  version: "0.42.0",
  date: "2026-12-06",
  what: "Who calls while a body runs: TheCaller, its scope, CallerOfTheRequest and CallerInMemory; HTTP's 401 and 403 (C7)",
  fingerprint: "8b4eee5a8bbd31bc",
  language: "shared",
  serves: [CallersNamed, ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.43.0
 */
export const R0_43_0 = release({
  owner: "trame",
  version: "0.43.0",
  date: "2026-12-07",
  what: "HTTP's 201, 400 and 409, for a product that makes accounts (C7)",
  fingerprint: "1a0ec7a9181d1531",
  language: "shared",
  serves: [CallersNamed, ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.44.0
 */
export const R0_44_0 = release({
  owner: "trame",
  version: "0.44.0",
  date: "2026-12-08",
  what: "The way a pull request merges is a strategy: the port Merging and its three ways, which pull-request asks (the primary rule)",
  fingerprint: "528effe854138eaa",
  language: "shared",
  serves: [CallersNamed, ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.45.0
 */
export const R0_45_0 = release({
  owner: "trame",
  version: "0.45.0",
  date: "2026-12-08",
  what: "TypeScript answers the check of branches by the engine's analysis (g155): what decides each branch of a body is read; std's own commands choose how pull requests are merged by a binding",
  fingerprint: "7ebf3adff84b1adb",
  language: "shared",
  serves: [CallersNamed, ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.46.0
 */
export const R0_46_0 = release({
  owner: "trame",
  version: "0.46.0",
  date: "2026-12-10",
  what: "A project's history read where its repository keeps it: the extension point EarlierVersions, and HistoryOnGitHub with the place a project decides",
  fingerprint: "667919292095197f",
  language: "shared",
  serves: [CallersNamed, ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.46.1
 */
export const R0_46_1 = release({
  owner: "trame",
  version: "0.46.1",
  date: "2026-12-10",
  what: "HTML: where a link opens (target, _blank)",
  fingerprint: "976781c9c7a1f4ae",
  language: "shared",
  serves: [CallersNamed, ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.47.0
 */
export const R0_47_0 = release({
  owner: "trame",
  version: "0.47.0",
  date: "2026-12-11",
  what: "npm's alias in a manifest (a package installed under another name), and TypeScript's configuration of a project (tsconfig.json), for B3",
  fingerprint: "ff90705952e2ccc2",
  language: "shared",
  serves: [CallersNamed, ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.48.0
 */
export const R0_48_0 = release({
  owner: "trame",
  version: "0.48.0",
  date: "2026-12-11",
  what: "Doubles that refuse: git, GitHub's pull requests and repository refuse as a scenario says; programs that fail on a word; every branch run both ways",
  fingerprint: "4e55700db44421c9",
  language: "shared",
  serves: [CallersNamed, ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.49.0
 */
export const R0_49_0 = release({
  owner: "trame",
  version: "0.49.0",
  date: "2026-12-16",
  what: "Its content imports no library: the decision that an entry point says who may call it is judgment's now, repealed here",
  fingerprint: "b3b69ecf9db939f2",
  language: "shared",
  serves: [CallersNamed, ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.50.0
 */
export const R0_50_0 = release({
  owner: "trame",
  version: "0.50.0",
  date: "2026-12-16",
  what: "The sources of each origin are std's extension point OriginSources, beside PackageSources, so that a library offers one; npm is an origin",
  fingerprint: "9c89db86d4c1736f",
  language: "shared",
  serves: [CallersNamed, ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.51.0
 */
export const R0_51_0 = release({
  owner: "trame",
  version: "0.51.0",
  date: "2026-12-16",
  what: "Its version leaves how it is made out: where its packages come from, its releases, its shipment, the commands it takes",
  fingerprint: "7a0f2756fd0cce6c",
  language: "shared",
  serves: [CallersNamed, ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.52.0
 */
export const R0_52_0 = release({
  owner: "trame",
  version: "0.52.0",
  date: "2026-12-16",
  what: "A published package says the packages of Trame it is read with and those its code runs with; a source of packages may run a program (npm's)",
  fingerprint: "cd1f6f9db3856b2a",
  language: "shared",
  serves: [CallersNamed, ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})

/**
 * Version 0.53.0
 */
export const R0_53_0 = release({
  owner: "trame",
  version: "0.53.0",
  date: "2026-12-16",
  what: "The package sources say what a version runs with, offers and holds, and which package an origin placed (Trame in public: the engine on npm)",
  fingerprint: "cccf6d0e0495a202",
  language: "shared",
  serves: [CallersNamed, ChosenCommands, CitedNotCopied, KnownDesigns, RealizedOnce, SharedOperations, SharedRules, VersionsThatHold],
})
