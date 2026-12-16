/** Standard library · SDLC */

import { artifact } from "#trame/kinds/artifact"
import { obligation } from "#trame/kinds/obligation"
import { policy } from "#trame/kinds/policy"
import { shipment } from "#trame/kinds/shipment"
import { KindName, Severity } from "#trame/kernel"
import { Verified, Served, Applied, Ruled, Safe, Identified, Reviewed, Published, StatementsAndRecords } from "#judgment/obligations"
import { VersionsThatHold } from "./product"
import { GitHubWorkflow, type WorkflowSettings } from "#ci/github"
import { decision } from "#trame/kinds/decision"
import { binding } from "#trame/kinds/binding"
import { adr } from "#trame/kinds/adr"
import { Strategy } from "#std/patterns"
import { MergedUnlessDecided } from "#std/repository"
import { Local } from "./taken"
import { PublishOnNpm } from "#npm/publication"

// How a version of the standard library becomes available (C1): as Trame ships its generations, the library ships its
// versions through its own graph. A version is the library as its people write it, which trame release freezes under
// releases/ and publishes, and which projects import at that version; it holds all the library's code, so its policy
// reaches all of it. trame release ships it first and freezes nothing while it does not hold.

/**
 * The standard library
 * The library as its people write it: what a version freezes, and what projects import at that version; how it
 * makes its versions (where its packages come from, its releases, its shipment, the commands it takes) stays here.
 */
export const TheLibrary = artifact({ owner: "trame", path: "src", version: true, leaves: ["packages", "releases", "sdlc", "taken"] })

/**
 * Its functions verified
 * Every function of the library is verified by a scenario: a function nothing proves is an error, and keeps the version.
 * A structure is verified by its laws; an adapter the library offers, by the projects that choose it.
 */
export const FunctionsVerified = obligation({
  owner: "trame", applies: Verified, params: { kinds: [KindName.function] }, gaps: Severity.error, serves: [VersionsThatHold],
})

/**
 * Its requirements held
 * Every requirement of the goals the library's code serves holds, at any depth.
 */
export const RequirementsServed = obligation({ owner: "trame", applies: Served, serves: [VersionsThatHold] })

/**
 * Its decisions applied
 * Every architecture decision the library's nodes apply holds.
 */
export const DecisionsApplied = obligation({ owner: "trame", applies: Applied, serves: [VersionsThatHold] })

/**
 * Its rules held
 * Every rule of the library's graph holds.
 */
export const RulesHeld = obligation({ owner: "trame", applies: Ruled, serves: [VersionsThatHold] })

/**
 * Its packages safe
 * Every package the library's code uses is installed at its version, without a known vulnerability.
 */
export const PackagesSafe = obligation({ owner: "trame", applies: Safe, serves: [VersionsThatHold] })

/**
 * Its callers identified
 * An entry point the library offers is for an audience its version identifies: one carrying an identity that nothing
 * identifies keeps the version (C6; the library offers none yet).
 */
export const CallersIdentified = obligation({ owner: "trame", applies: Identified, gaps: Severity.error, serves: [VersionsThatHold] })

/**
 * Its data reviewed
 * Every dataset the library's version carries is reviewed by the people of a role: one no review reviews keeps the
 * version (the library carries none yet).
 */
export const DataReviewed = obligation({ owner: "trame", applies: Reviewed, gaps: Severity.error, serves: [VersionsThatHold] })

/**
 * What it states, published
 * What the standard library states and records is published in trame.lock before a version: its goals and ADRs, the statements of
 * its requirements and decisions, what it cites; its words, the data of its scenarios, the values of its decisions and
 * the bodies of its rules change with each version, held by what verifies them (judgment 0.6.1).
 */
export const StatementsPublished = obligation({
  owner: "trame", applies: Published, params: { parts: StatementsAndRecords }, gaps: Severity.error, serves: [VersionsThatHold],
})

/**
 * How a version is made
 * The way the standard library releases a version: its functions verified (a gap is an error), the requirements of its
 * goals held, its decisions applied, its rules held, its packages safe, its callers identified, its data reviewed; and the
 * foundations, as always.
 */
export const VersionMode = policy({
  owner: "trame",
  obligations: [FunctionsVerified, RequirementsServed, DecisionsApplied, RulesHeld, PackagesSafe, CallersIdentified, DataReviewed, StatementsPublished],
})

/**
 * The next version
 * A version of the standard library, for the projects that import it: shipped by trame release, which freezes and
 * publishes it once it holds.
 */
export const NextVersion = shipment({ owner: "trame", target: "version", ships: [TheLibrary], policy: VersionMode })

/**
 * How a pull request is checked on GitHub
 * At each pull request into main, on GitHub's Ubuntu 24.04 machine with Node.js 22: its job, named std, is a check the
 * repository requires; it keeps GitHub from merging a pull request that changes what people decided (a
 * trame.lock of the repository), which a person then merges (D1).
 */
export const PullRequestsOnGitHub = decision<WorkflowSettings>({
  owner: "trame",
  value: {
    on: { pullRequests: ["main"] }, job: "std", runsOn: "ubuntu-24.04", node: 22, artefacts: { days: 30 }, runner: "github-actions",
    pullRequest: { review: false },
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
export const OurWayOfMerging = binding({ owner: "trame", chooses: [MergedUnlessDecided], environments: [Local], follows: [Strategy] })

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
  serves: [VersionsThatHold],
  appliedBy: [OurWayOfMerging],
})

/**
 * The pull requests' workflow
 * The workflow that checks a pull request on GitHub, written from the pipeline of the shipment it runs: it prepares the
 * machine as the plan says, keeps GitHub from merging what people decided, then
 * runs trame ship.
 */
export const PullRequestWorkflow = artifact({
  owner: "trame",
  path: "../.github/workflows/std-pull-request.yml",
  media: "application/yaml",
  producedBy: GitHubWorkflow,
  runs: NextVersion,
  settings: PullRequestsOnGitHub,
})

/**
 * On npm
 * The newest version the library froze, published on npm unless npm holds it: by GitHub Actions at each push on main, by
 * trusted publishing, once a person published its first version from a machine (npm attaches a publisher of trust only
 * to a package it holds). It proves the foundations: the version itself was proved by the shipment that froze it.
 */
export const OnNpm = shipment({ owner: "trame", target: "npm", ships: [TheLibrary], deploys: [PublishOnNpm], environment: Local })

/**
 * How a version is published on npm
 * At each push on main, on GitHub's Ubuntu 24.04 machine with Node.js 24, whose npm publishes by trusted publishing: its
 * job, named std-npm, proves to npm with the workflow's identity which repository and which workflow publish.
 */
export const NpmSettings = decision<WorkflowSettings>({
  owner: "trame",
  value: { on: { branches: ["main"] }, job: "std-npm", runsOn: "ubuntu-24.04", node: 24, artefacts: { days: 1 }, runner: "github-actions", packages: true },
  rejected: {
    "Published from a person's machine at each version": "a token would live on a machine, and nothing would say which workflow published",
    "Published by hand, on demand": "a version merged would wait for someone to remember it",
  },
})

/**
 * The npm workflow
 * The workflow that publishes the library's newest version on npm, written from the pipeline of the shipment it runs.
 */
export const NpmWorkflow = artifact({
  owner: "trame",
  path: "../.github/workflows/std-npm.yml",
  media: "application/yaml",
  producedBy: GitHubWorkflow,
  runs: OnNpm,
  settings: NpmSettings,
})

/**
 * The files that run it elsewhere
 * The workflow that checks each pull request, written by trame ship from the graph and kept in the repository where
 * GitHub finds it; shipped again when the pipeline it runs changes.
 */
export const RunnersWritten = shipment({
  owner: "trame",
  target: "repository",
  ships: [PullRequestWorkflow, NpmWorkflow],
})
