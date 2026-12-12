/** Reservations · SDLC */

import { KindName, Severity } from "#trame/kernel"
import { component } from "#trame/kinds/component"
import { entryPoint, command, type CommandRequest } from "#trame/kinds/entry-point"
import { binding } from "#trame/kinds/binding"
import { role } from "#trame/kinds/role"
import { artifact } from "#trame/kinds/artifact"
import { check } from "#trame/kinds/check"
import { obligation } from "#trame/kinds/obligation"
import { policy } from "#trame/kinds/policy"
import { removal } from "#trame/kinds/removal"
import { shipment } from "#trame/kinds/shipment"
import { Verified, Served, Applied, Checked, Ruled, Safe, Identified, Published } from "#judgment/obligations"
import { Migrated } from "#data/obligations"
import { Records, PostgresTables, StartEmpty } from "#data/records"
import { ProgramCommands, CommandsInTheEngine } from "#std/tooling"
import { OpenPullRequest, PullRequestSettings } from "#std/commands"
import { GitCliBranches, GitHubCliPullRequests, AutoMergeByGitHubCli, type MergeMethod, MergedUnlessDecided } from "#std/repository"
import { Command, Strategy } from "#std/patterns"
import { fn } from "#trame/kinds/function"
import { ExitStatus } from "#std/system"
import { TheOperators } from "#std/access"
import { Adapter } from "#std/patterns"
import { CancelWithoutStress } from "./cancellation"
import { Roles } from "./access"
import { ReservationsApi } from "./architecture"
import { KeptReservation, KeptRefund, AgentLimit } from "./data"
import { Account, Session, Holder, Accounts, RootAccount, RootSettings, SecretsInTheEnvironment, SecretsInMemory } from "#access/accounts"
import { Relationship, Relations } from "#access/relations"
import { ApiMessages, AccessMessages, RuleMessages, AdministrationMessages } from "./messages"
import { Production, Local, Test, PostgresDatabase, HttpPayment, SystemClock, NodeServer, FileDatabase } from "./infra"
import { ValueTypes } from "#std/algebra"
import { chf } from "./cancellation"
import { GitHubWorkflow, type WorkflowSettings } from "#ci/github"
import { decision } from "#trame/kinds/decision"
import { amend } from "#trame/kinds/amendment"
import { adr } from "#trame/kinds/adr"

// How a version of the reservations service reaches people. The scenarios run it in memory; what only a machine shows
// (the database of production, the provider's real API, the server, the clock, the database in a file) a person of
// the operators checks by hand, on staging and on a laptop, and signs. A release ships the program assembled for
// production, the way of a release: what it reaches verified, the requirements of the goal held, the decisions
// applied, every check signed, the rules held, the packages safe, what it keeps migrated. On this machine, a version
// is deployed for real: the program for a laptop built, and its database made ready (migrated from the version the
// previous deployment kept) by a program of the SDLC.

/**
 * The operators
 * Who runs the service, and checks by hand what only a machine shows. While Karim is away in December, Léa signs his
 * checks for him (C4): the evidence is his, she is named with it.
 */
export const Operators = role({ owner: "karim", people: ["karim"], delegations: [{ agent: "lea", for: "karim", until: "2026-12-31" }] })

/**
 * The program for production
 * The service assembled for production: what a release ships.
 */
export const ProductionProgram = artifact({ owner: "karim", path: "out/production/reservations-api.ts", producedBy: ReservationsApi })

/**
 * The program for a laptop
 * The service assembled for a developer's machine, its database in a file.
 */
export const LocalProgram = artifact({ owner: "karim", path: "out/local/reservations-api.ts", producedBy: ReservationsApi, environment: Local })

/**
 * The service's SDLC
 * The programs that deploy the service, run by trame ship (or by a person): the first word names the command.
 */
export const ReservationsSdlc = component({
  owner: "karim",
  language: "typescript",
  environments: [Local],
  deps: { exposure: ProgramCommands },
})

/**
 * Commands on this machine
 * The programs of the SDLC offer their commands to the engine that runs them, in its own process, as the standard
 * library realizes it: trame ship runs the ones that deploy, a person types one through trame.
 */
export const CommandsOnThisMachine = binding({
  owner: "karim",
  chooses: [CommandsInTheEngine],
  environments: [Local],
  follows: [Adapter],
  context: "trame ship runs the programs that deploy, and a person their commands, through the engine that reads the graph: one compilation, the same command line.",
})

/**
 * Prepare the storage
 * Makes the table of each entity the service keeps ready, before the service starts: created with what it starts with,
 * or migrated from the version the previous deployment kept.
 */
export const PrepareStorage = entryPoint({
  owner: "karim",
  in: ReservationsSdlc,
  for: TheOperators,
  serves: [CancelWithoutStress],
  trigger: command("prepare-storage"),
  deps: {
    records: Records, reservations: KeptReservation, refunds: KeptRefund, accounts: Account, sessions: Session, holders: Holder,
    relationships: Relationship, limits: AgentLimit, say: ApiMessages, exit: ExitStatus,
  },
  body: ({ records, reservations, refunds, accounts, sessions, holders, relationships, limits, say, exit }) => async () => {
    const kept = [reservations, refunds, accounts, sessions, holders, relationships, limits]
    for (const entity of kept) await records.prepare(entity)
    return { status: exit.success, body: [say.prepared(kept.map((e) => e.name))] }
  },
})

/**
 * The service's first administrator
 * Who the deployment makes the root account of, the role that administers the service, and the name of the secret its
 * first password is given in (C7, the end).
 */
export const FirstAdministrator = decision<{ person: string; role: string; secret: string }>({
  owner: "karim",
  value: { person: "operations", role: "admin", secret: "RESERVATIONS_ROOT_PASSWORD" },
  rejected: { "A person's own name": "the account outlives whoever first runs the service: they change its password, then grant the role to the others" },
})

/**
 * The service's root account
 * The first administrator, as the service decides.
 */
export const OurRoot = fn({
  owner: "karim",
  implements: [RootSettings],
  serves: [CancelWithoutStress],
  deps: { first: FirstAdministrator },
  body: ({ first }) => first,
})

/**
 * Prepare the root account
 * Made at a deployment when the service has none, with the password the deployment is given as a secret; nothing made
 * without it. A deployment stops when an account of that name holds no such role (C7, the end).
 */
export const PrepareRoot = entryPoint({
  owner: "karim",
  in: ReservationsSdlc,
  for: TheOperators,
  serves: [CancelWithoutStress],
  trigger: command("prepare-root"),
  deps: { root: RootAccount, first: FirstAdministrator, say: AdministrationMessages, exit: ExitStatus },
  body: ({ root, first, say, exit }) => async () => {
    const { state, stops } = await root.prepare()
    return { status: stops ? exit.failure : exit.success, body: [say.rootPrepared(first.person, state)] }
  },
})

/**
 * Set an agent's limit
 * An operator sets how much a support agent may cancel for a driver: from their next request, they carry it.
 */
export const SetLimit = entryPoint({
  owner: "karim",
  in: ReservationsSdlc,
  for: TheOperators,
  serves: [CancelWithoutStress],
  trigger: command("set-limit", {
    help: "Sets how much a support agent may cancel for a driver",
    arguments: [{ name: "person", meaning: "The agent, as they signed up" }, { name: "amount", meaning: "The most, in francs" }],
  }),
  deps: { records: Records, limits: AgentLimit, values: ValueTypes, say: AdministrationMessages, exit: ExitStatus },
  body: ({ records, limits, values, say, exit }) => async (request) => {
    const { person, amount } = (request as CommandRequest).body?.arguments ?? {}
    const most = Number(amount)
    if (!values.isText(person) || !Number.isFinite(most)) return { status: exit.failure, body: [say.limitWanted()] }
    const kept = await records.find(limits, person)
    if (kept) await records.update(limits, person, { most: chf(most) })
    else await records.insert(limits, { person, most: chf(most) })
    return { status: exit.success, body: [say.limitSet(person, most)] }
  },
})

/**
 * The root account, where the service is deployed
 * Its first password is a variable of the environment the deployment runs in.
 */
export const RootOfTheService = binding({
  owner: "karim",
  chooses: [OurRoot],
  environments: [Local, Production],
  follows: [Strategy],
})

/**
 * Secrets where the service is deployed
 * A secret is a variable of the environment the deployment runs in.
 */
export const SecretsWhereItRuns = binding({
  owner: "karim",
  chooses: [SecretsInTheEnvironment],
  environments: [Local, Production],
  follows: [Adapter],
})

/**
 * The root account, in the scenarios
 * The secret of its first password is the one a scenario gives.
 */
export const RootInTheScenarios = binding({
  owner: "karim",
  chooses: [OurRoot, SecretsInMemory],
  environments: [Test],
  follows: [Strategy],
})

/**
 * Grant a role
 * An operator grants a person a role of the service (support): from their next request, they are admitted where the
 * role is.
 */
export const GrantRole = entryPoint({
  owner: "karim",
  in: ReservationsSdlc,
  for: TheOperators,
  serves: [CancelWithoutStress],
  trigger: command("grant", {
    help: "Grants a person a role of the service",
    arguments: [{ name: "person", meaning: "The person, as they signed up" }, { name: "role", meaning: "A word of the service's roles" }],
  }),
  deps: { accounts: Accounts, roles: Roles, say: AccessMessages, exit: ExitStatus },
  body: ({ accounts, roles, say, exit }) => async (request) => {
    const { person, role } = (request as CommandRequest).body?.arguments ?? {}
    if (!person || !role || !roles.some((word) => word === role)) return { status: exit.failure, body: [say.roleUnknown(roles)] }
    await accounts.grant(person, role)
    return { status: exit.success, body: [say.granted(person, role)] }
  },
})

/**
 * Relate
 * An operator relates a user to an object, as the service's model of relations names them: a person who manages a
 * station, a reservation at a station.
 */
export const Relate = entryPoint({
  owner: "karim",
  in: ReservationsSdlc,
  for: TheOperators,
  serves: [CancelWithoutStress],
  trigger: command("relate", {
    help: "Relates a user to an object, as the model of relations names them",
    arguments: [
      { name: "object", meaning: "The object, as its type and its identifier: station:geneva" },
      { name: "relation", meaning: "A relation of its type in the model: manager" },
      { name: "user", meaning: "The user, or a set of users: person:carol" },
    ],
  }),
  deps: { relations: Relations, say: RuleMessages, exit: ExitStatus },
  body: ({ relations, say, exit }) => async (request) => {
    const { object, relation, user } = (request as CommandRequest).body?.arguments ?? {}
    if (!object || !relation || !user) return { status: exit.failure, body: [] }
    await relations.write(object, relation, user)
    return { status: exit.success, body: [say.related(object, relation, user)] }
  },
})

/**
 * On staging
 * The program for production, run on the staging machine with its database and the provider's sandbox: what no
 * scenario in memory can show.
 */
export const OnStaging = check({
  owner: "karim",
  on: [ProductionProgram],
  steps: [
    "Deploy the program on the staging machine, with its PostgreSQL database and the payment provider's sandbox: its tables are created empty",
    "Insert a reservation, read it, then cancel it twice: one refund at the provider, and the second cancellation answers the same",
    "Restart the program: the cancellation is still there, and the time it shows is the machine's",
  ],
  by: Operators,
  verifies: [NodeServer, PostgresDatabase, PostgresTables, StartEmpty, HttpPayment, SystemClock],
})

/**
 * On a laptop
 * The program for a laptop, run with its database in a file.
 */
export const OnALaptop = check({
  owner: "karim",
  on: [LocalProgram],
  steps: ["Run the program for a laptop, cancel a reservation, stop it and run it again: the cancellation is still there"],
  by: Operators,
  verifies: [FileDatabase],
})

/**
 * The code is verified
 * Every scenario that verifies code the program reaches; an entry point or a function nothing verifies is said.
 */
export const CodeVerified = obligation({
  owner: "karim", applies: Verified, params: { kinds: [KindName.entry, KindName.function] }, gaps: Severity.warning, serves: [CancelWithoutStress],
})

/**
 * The requirements of the goal hold
 */
export const GoalServed = obligation({ owner: "karim", applies: Served, serves: [CancelWithoutStress] })

/**
 * The decisions hold
 */
export const DecisionsApplied = obligation({ owner: "karim", applies: Applied, serves: [CancelWithoutStress] })

/**
 * Every check is signed
 */
export const EveryCheck = obligation({ owner: "karim", applies: Checked, params: { by: "all" }, serves: [CancelWithoutStress] })

/**
 * The rules hold
 */
export const RulesHeld = obligation({ owner: "karim", applies: Ruled, serves: [CancelWithoutStress] })

/**
 * The packages are safe
 */
export const PackagesSafe = obligation({ owner: "karim", applies: Safe, serves: [CancelWithoutStress] })

/**
 * What the service keeps, migrated
 * The reservations and the refunds migrate from every version a deployment kept: a step their owner has not decided
 * keeps the shipment, since what drivers reserved and were refunded would be lost.
 */
export const KeptMigrates = obligation({ owner: "karim", applies: Migrated, gaps: Severity.error, serves: [CancelWithoutStress] })

/**
 * Who calls, identified
 * Each audience the service's entry points are for that carries an identity (drivers) is identified where a release runs
 * it: otherwise whoever reaches the service would call as any driver. A gap is said, not yet refused: nothing can
 * identify anyone before C7.
 */
export const CallersIdentified = obligation({ owner: "karim", applies: Identified, gaps: Severity.warning, serves: [CancelWithoutStress] })

/**
 * The way of a release
 */
export const ReleaseMode = policy({
  owner: "karim",
  obligations: [CodeVerified, GoalServed, DecisionsApplied, EveryCheck, RulesHeld, PackagesSafe, KeptMigrates, CallersIdentified],
})

/**
 * The way of this machine
 * For a developer: the code verified (a gap said), the rules held, what the service keeps migrated.
 */
export const MachineMode = policy({ owner: "karim", obligations: [CodeVerified, RulesHeld, KeptMigrates] })

/**
 * A release
 * The service for its users, the way of a release: the program for production, and the one developers run.
 */
export const Release = shipment({ owner: "karim", target: "production", ships: [ProductionProgram, LocalProgram], policy: ReleaseMode, environment: Production })

/**
 * On this machine
 * The service on a developer's machine, the way of this machine: the program for a laptop built, and its database made
 * ready, migrated from what the previous deployment kept.
 */
export const OnThisMachine = shipment({
  owner: "karim",
  target: "local",
  ships: [LocalProgram],
  policy: MachineMode,
  deploys: [PrepareStorage, PrepareRoot],
  environment: Local,
})

/**
 * The service
 * The service as its people write it: what a pull request brings into the main branch, all its code.
 */
export const TheService = artifact({ owner: "karim", path: "src", version: true })

/**
 * What people decided, published
 * Each part of a declaration people decide (a value, a statement) is published in trame.lock before it merges: what the
 * pull request changes of it is then its review.
 */
export const PublishedBeforeMerging = obligation({ owner: "karim", applies: Published, gaps: Severity.error, serves: [CancelWithoutStress] })

/**
 * How a change merges
 * The way the service takes a change into its main branch: what people decided is published; and the foundations, as
 * always.
 */
export const MergeMode = policy({ owner: "karim", obligations: [PublishedBeforeMerging] })

/**
 * Into the main branch
 * A pull request into main: it merges once it holds, as the repository's settings say (D1).
 */
export const IntoMain = shipment({ owner: "karim", target: "main", ships: [TheService], policy: MergeMode })

/**
 * How a pull request is checked on GitHub
 * At each pull request into main, on GitHub's Ubuntu 24.04 machine with Node.js 22: its job, named reservations, is a check the
 * repository requires; it writes in it the review of the branch (what its declarations not yet published add to those published), and keeps GitHub from merging a pull request that changes what people decided (a
 * trame.lock of the repository), which a person then merges (D1).
 */
export const PullRequestsOnGitHub = decision<WorkflowSettings>({
  owner: "karim",
  value: {
    on: { pullRequests: ["main"] }, job: "reservations", runsOn: "ubuntu-24.04", node: 22, artefacts: { days: 30 },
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
export const OurWayOfMerging = binding({ owner: "karim", chooses: [MergedUnlessDecided], environments: [Local], follows: [Strategy] })

/**
 * What people decided is merged by a person
 * A pull request that changes a lock waits for a person; any other is merged by GitHub once it holds.
 */
export const MergedByPeopleWhenTheyDecided = adr({
  owner: "karim",
  context: "Most pull requests change code, which its checks prove; a few change what people decided (a lock), which a check cannot approve for them.",
  consequences: "The project chooses std's way MergedUnlessDecided: GitHub merges a pull request once it holds, unless it changes a lock; the workflow keeps it from merging then, and pull-request says why.",
  rejected: {
    "Merged by GitHub whatever it changes": "what people decided would reach main without a person",
    "Merged by a person, always": "each pull request would wait for a person, even one that changes nothing people decided",
  },
  serves: [CancelWithoutStress],
  appliedBy: [OurWayOfMerging],
})

/**
 * The pull requests' workflow
 * The workflow that checks a pull request on GitHub, written from the pipeline of the shipment it runs: it prepares the
 * machine as the plan says, writes the review of the branch in the pull request, keeps GitHub from merging what people decided, then
 * runs trame ship.
 */
export const PullRequestWorkflow = artifact({
  owner: "karim",
  path: "../../.github/workflows/reservations-pull-request.yml",
  media: "application/yaml",
  producedBy: GitHubWorkflow,
  runs: IntoMain,
  settings: PullRequestsOnGitHub,
})

/**
 * The files that run it elsewhere
 * The workflow that checks each pull request, written by trame ship from the graph and kept in the repository where
 * GitHub finds it; shipped again when the pipeline it runs changes.
 */
export const RunnersWritten = shipment({
  owner: "karim",
  target: "repository",
  ships: [PullRequestWorkflow],
})

/** How the service's pull requests are opened and merged, as its team decides. */
export interface PullRequestDecision {
  /** Its repository on GitHub, owner/name, and the branch pull requests go into. */
  repository: string
  base: string
  /** How a pull request is merged. */
  method: MergeMethod
  /** The file the service freezes what people decide in. */
  lock: string
  /** The service, the only project of its repository, at its root. */
  project: { name: string; dir: string }
}

/**
 * How we merge
 * The service's repository, its main branch, merged by a merge commit; what people decide frozen in trame.lock, as
 * Trame publishes it.
 */
export const HowWeMerge = decision<PullRequestDecision>({
  owner: "karim",
  value: { repository: "karim/reservations", base: "main", method: "merge", lock: "trame.lock", project: { name: "reservations", dir: "." } },
  rejected: { "Squashed": "a pull request that publishes keeps its publication apart from the code it publishes" },
})

/**
 * Our pull requests
 * As decided; whether a person merges one is the service's way of merging (OurWayOfMerging): once it changes what
 * people decided.
 */
export const OurPullRequests = fn({
  owner: "karim", implements: [PullRequestSettings], serves: [CancelWithoutStress],
  deps: { merging: HowWeMerge },
  body: ({ merging: { project, ...merging } }) => ({ ...merging, projects: [project] }),
})

/**
 * Pull requests opened by the library
 * The service takes std's pull-request, on the machine, with its own settings; Git's and GitHub's command lines answer
 * it there.
 */
export const PullRequestsOpened = binding({
  owner: "karim",
  chooses: [OpenPullRequest, OurPullRequests, GitCliBranches, GitHubCliPullRequests, AutoMergeByGitHubCli],
  environments: [Local],
  follows: [Command],
  context: "Opening a pull request is the same for every project of a repository on GitHub: the library writes it once, the service says how it merges.",
})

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
