/** Trame · Shipping */

import { AnswerFormats, LongOptions, StandardOptions } from "#std/tooling"
import { MediaTypes } from "#std/web"
import { code, Status } from "../trame/kernel"
import { decision } from "../kinds/decision"
import { requirement } from "../kinds/requirement"
import { acceptance } from "../kinds/acceptance"
import { fn } from "../kinds/function"
import { binding } from "../kinds/binding"
import { ExecutableSpecification } from "./product"
import { FileReading, Paths, Hashing, Local, Test } from "./architecture"
import { Signatures, SealChecks, Attribution, AttributionCheck, SshSignatures, SshSignatureCheck, GitSigningKey, KeyInMemory } from "#signatures/seals"
import { KeysCheckedOnAMachine, SigningKeysOnGitHub } from "#signatures/published"
import { JsonFormatting } from "#std/text"
import { Layout, TrameCommands } from "./conventions"
import { Fingerprints, Project } from "./engine"
import { EnginePin } from "./generations"
import { Sha256 } from "#std/algorithms"
import { NodeEncodings, Posix } from "#std/system"
import { Counts, Sequences, ValueTypes } from "#std/algebra"
import { Adapter, Plugin, Strategy } from "#std/patterns"
import { CommandMessages } from "./messages"

// The SDLC of a project is in its graph: the artefacts it produces (kind artifact), the checks a scenario in memory
// cannot make (kind check), the reviews (kind review), the roles that sign them (kind role), and the shipments that make
// a version available (kind shipment). trame ship builds a shipment's artefacts, runs the checks a machine can run, and
// records what they found as evidence, attributed to the person who ships; it deploys only when every obligation holds.
// trame evidence records what a person gives: a check made by hand, a review, a deployment made elsewhere. Both write
// into one file of evidence, which the next build reads; a shipment's dossier keeps what it shipped and why it could.

/**
 * Ship only what holds
 * A shipment ships when it has obligations and every one of them holds: an obligation unknown (a check not run, a
 * review awaited) keeps it as surely as one violated.
 */
export const ShipOnlyWhatHolds = requirement({
  owner: "trame",
  refines: [ExecutableSpecification],
  deps: { counts: Counts },
  body: ({ counts }) => (obligations: readonly Status[]): boolean => counts.any(obligations) && obligations.every((s) => s === Status.held),
})

/** Criteria of shipping only what holds */
export const ShipOnlyWhatHoldsCriteria = acceptance({
  accepts: ShipOnlyWhatHolds,
  owner: "trame",
  criteria: (criterion) => {
    criterion("Every obligation held ships", () => ShipOnlyWhatHolds([Status.held, Status.held]))
    criterion("One obligation unknown keeps it", () => !ShipOnlyWhatHolds([Status.held, Status.unknown]))
    criterion("One obligation violated keeps it", () => !ShipOnlyWhatHolds([Status.violated, Status.held]))
    criterion("No obligation proves nothing", () => !ShipOnlyWhatHolds([]))
  },
})

/**
 * Where the SDLC's evidence is kept
 * The file of the evidence directory trame ship and trame evidence write (one file, so that the evidence of a day keeps
 * the order it was given in), and the directory of it where each shipment's dossier is written, named by the shipment,
 * the day and the dossier's fingerprint, so that two shipments of a day keep two dossiers.
 */
export const ShippingRecords = decision<{ evidence: string; dossiers: string }>({
  owner: "trame",
  value: { evidence: "sdlc", dossiers: "shipments" },
  rejected: { "A file per shipment": "a check or a review serves several shipments: its evidence is read by all of them" },
})

/**
 * Where measures are kept
 * The file of the evidence directory that holds the measures of what the scenarios run (since g158), apart from the
 * SDLC's: a node's measure replaces the one before, and a node's kind never reads it (the engine does).
 */
export const MeasureRecords = decision<{ file: string }>({
  owner: "trame",
  value: { file: "coverage" },
  rejected: { "In the SDLC's file": "a measure of each node at each run would outweigh the rest, and the page carries that file's history" },
})

/**
 * A measure recorded
 * What the scenarios ran of each node measured, as evidence of the actor who asked it, sealed, each node's in place of
 * its measure before (since g158).
 */
export const MeasureRecording = fn({
  owner: "trame",
  serves: [ExecutableSpecification],
  deps: {
    layout: Layout, records: MeasureRecords, reading: FileReading, paths: Paths, encodings: NodeEncodings, json: JsonFormatting,
    counts: Counts, messages: CommandMessages,
  },
  body: code.file<typeof import("./code/commands/measure-records").default>("./code/commands/measure-records.ts"),
})

/**
 * The fingerprint of a program
 * How trame ship fingerprints a program it assembles: the program bundled with everything it imports (its bodies, the
 * prelude, the libraries' code), the packages left out, as Node.js runs it; a change in any body changes it. The bundler
 * is given the program's text, read as the files are, read as TypeScript: the program a scenario assembles in memory is
 * fingerprinted as one on the disk.
 */
export const ProgramBundle = decision<{ platform: "node"; format: "esm"; packages: "external"; source: "ts" }>({
  owner: "trame",
  value: { platform: "node", format: "esm", packages: "external", source: "ts" },
  rejected: {
    "The program's file alone": "its bodies are imported, not written in it: g65 and g66 differed in a body, and their candidates had the same fingerprint",
    "Each file it imports, listed": "a fingerprint per file says more, but the bundle already holds them all, in the order Node.js reads them",
  },
})

/**
 * Trame's ways of sealing
 * On the machine, a record is signed by the key git signs with when its signer declares it, sealed by attribution
 * otherwise (C4, since g161): the engine's own ways, after a project's, and Trame's as a project.
 */
export const OurWaysOfSealing = binding({
  owner: "trame",
  chooses: [SshSignatures, Attribution],
  environments: [Local],
  follows: [Plugin],
  serves: [ExecutableSpecification],
  context: "A person who signs their commits with an SSH key signs their evidence with it; an agent or a runner holds no durable key.",
})

/**
 * The ways of sealing, in the scenarios
 * In the scenarios, records are sealed by attribution: no key is at hand.
 */
export const SealedInTheScenarios = binding({ owner: "trame", chooses: [Attribution], environments: [Test], follows: [Plugin], serves: [ExecutableSpecification] })

/**
 * Every way, checked
 * The engine checks each record by the way it names: every way libs/signatures offers.
 */
export const EveryWayChecked = binding({
  owner: "trame", chooses: [AttributionCheck, SshSignatureCheck], environments: [Local, Test], follows: [Plugin], serves: [ExecutableSpecification],
})

/**
 * The key git signs with
 * On the machine, the key at hand is the one git signs commits with.
 */
export const GitsKeyAtHand = binding({ owner: "trame", chooses: [GitSigningKey], environments: [Local], follows: [Adapter], serves: [ExecutableSpecification] })

/**
 * No key, in the scenarios
 * In the scenarios, the key at hand is the one a scenario gives: none.
 */
export const NoKeyInTheScenarios = binding({ owner: "trame", chooses: [KeyInMemory], environments: [Test], follows: [Strategy], serves: [ExecutableSpecification] })

/**
 * Our keys, read on GitHub
 * libs/signatures' command keys where Trame's commands run, the keys of the repository's people read on GitHub, where
 * each one is known (C4, signatures 0.2.0).
 */
export const OurKeysOnGitHub = binding({
  owner: "trame",
  takes: [KeysCheckedOnAMachine],
  chooses: [SigningKeysOnGitHub],
  environments: [Local],
  follows: [Plugin],
  serves: [ExecutableSpecification],
  context: "The repository's people are known on GitHub, which publishes the SSH keys each one signs with: a key declared on an actor is one of them.",
})

/**
 * Evidence of the SDLC
 * What trame ship and trame evidence share: the fingerprint of an artefact on disk (the SHA-256 of a file; of the list
 * of its files and theirs, for a directory; of a text, for a program bundled with what it imports), the fingerprint a check holds for (that of the artefacts it checks, as the
 * check kind computes it), and the evidence added to the file already there (a piece of the same node, source, day,
 * row, language and fingerprint replaces the one before; of another version, both are kept), each new record sealed,
 * which the command writes.
 */
export const SdlcEvidence = fn({
  owner: "trame",
  serves: [ExecutableSpecification],
  deps: {
    layout: Layout, records: ShippingRecords, reading: FileReading, paths: Paths, hashing: Hashing, sha256: Sha256,
    encodings: NodeEncodings, json: JsonFormatting, fingerprints: Fingerprints,
  },
  body: code.file<typeof import("./code/commands/sdlc-evidence").default>("./code/commands/sdlc-evidence.ts"),
})

/**
 * Who a program is given
 * What trame ship gives a program it runs (one that produces, checks or deploys) of the person who ships, and of whom
 * they ship for (since g150): the engine's options that name them, only when the program declares them on its line, as
 * a person would type them (std's make-site has each app of a site shipped for the same person); nothing otherwise.
 */
export const ProgramPerson = fn({
  owner: "trame",
  serves: [ExecutableSpecification],
  deps: { line: TrameCommands, long: LongOptions },
  body: code.file<typeof import("./code/commands/program-person").default>("./code/commands/program-person.ts"),
})

/**
 * The plan of a run elsewhere
 * What a runner elsewhere (a service of continuous integration, a script) needs to run a shipment as trame ship runs it
 * here, from the graph and the project: where the project is in Trame's repository, the words that ship it through the
 * launcher, the directories whose packages are installed from their lockfile, the words that install the pinned
 * generation's own packages when it has its own, what the packages the shipment's programs wire ask once installed (as
 * their nodes say), what the place makes available once shipped (what the file it writes publishes: nothing unless the
 * graph says so), where the evidence is, and the words that record where an artefact was made available. A writer of a
 * library gives it a form (a workflow, a script) and does what its settings say (keep the evidence, for how long); it
 * decides nothing of it.
 */
export const ShipmentRunPlan = fn({
  owner: "trame",
  serves: [ExecutableSpecification],
  deps: {
    line: TrameCommands, project: Project, layout: Layout, pin: EnginePin, reading: FileReading, paths: Paths, encodings: NodeEncodings,
    values: ValueTypes, sequences: Sequences, posix: Posix, formats: AnswerFormats, media: MediaTypes, long: LongOptions, standard: StandardOptions,
  },
  body: code.file<typeof import("./code/commands/run-plan").default>("./code/commands/run-plan.ts"),
})
