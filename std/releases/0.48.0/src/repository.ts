/** Standard library · Repositories on GitHub */

import { code } from "#trame/kernel"
import type { ProvidedBy } from "#trame/kernel"
import { standard } from "#trame/kinds/standard"
import { vocabulary } from "#trame/kinds/vocabulary"
import { port } from "#trame/kinds/port"
import { implementation } from "#trame/kinds/implementation"
import { fn } from "#trame/kinds/function"
import { adr } from "#trame/kinds/adr"
import { decision } from "#trame/kinds/decision"
import { NodeCli, NodeEvents, ExitStatus, NodeEncodings } from "./system"
import { Texts, ValueTypes, Counts } from "./algebra"
import { TextFile } from "./text"
import { RealizedOnce, CitedNotCopied } from "./product"
import { Sha256 } from "./algorithms"
import { EarlierVersions } from "./tooling"

// The settings of a repository on GitHub, as a project's graph decides them: its main branch receives nothing but pull
// requests, which pass the checks the graph names and as many approvals as it says; GitHub may merge one once it holds,
// by the method the graph chooses, and delete its branch then; its pages are published by a workflow. A project applies
// them with a program of its SDLC, through the port RepositoryApi, and reads them back (std 0.20.0): nothing changes a
// repository's settings but a person who may, by trame ship, and what the repository holds is compared with what the
// graph decides.

/**
 * How GitHub merges a pull request
 * A merge commit keeps each commit of the branch (a generation is a commit); squashed, the branch is one commit;
 * rebased, its commits are replayed on the main branch.
 */
export const MergeMethods = vocabulary({
  owner: "trame",
  serves: [CitedNotCopied],
  words: { merge: "A merge commit: each commit of the branch kept", squash: "One commit for the branch", rebase: "Each commit replayed on the main branch" },
})
export type MergeMethod = ProvidedBy<typeof MergeMethods>[number]

/** Whether a person merges a pull request, and what a workflow runs to keep GitHub from merging it then. */
export interface MergingWay {
  /** Whether a person merges it rather than GitHub once it holds, given the locks of the repository it changes. */
  byAPerson(decided: readonly string[]): boolean
  /** Of what a workflow offers to keep GitHub from merging it (always, or when a lock changed), what it runs. */
  keeping<L>(offered: { readonly always: L; readonly whenDecided: L }): readonly L[]
}

/**
 * How a pull request is merged
 * Once the checks a repository requires hold, by a person, or by GitHub once someone asked it to, or so unless it changes
 * what people decided (a lock of the repository's projects), which a person then merges. A way of doing: its strategies
 * are std's, a project chooses one (std 0.44.0; a word of ci's MergeWays until then).
 */
export const Merging = port<MergingWay>({ owner: "trame", declaredEffects: [] })

/**
 * Merged by a person
 * A person merges each pull request; a workflow keeps GitHub from merging it, always.
 */
export const MergedByAPerson = fn({
  owner: "trame", implements: [Merging], serves: [RealizedOnce],
  body: (): MergingWay => ({ byAPerson: () => true, keeping: (offered) => [offered.always] }),
})

/**
 * Merged when it holds
 * GitHub merges a pull request once it holds, when someone asked it to; nothing keeps it from doing so.
 */
export const MergedWhenItHolds = fn({
  owner: "trame", implements: [Merging], serves: [RealizedOnce],
  body: (): MergingWay => ({ byAPerson: () => false, keeping: () => [] }),
})

/**
 * Merged once it holds, unless people decided
 * GitHub merges a pull request once it holds, unless it changes what people decided: a person merges it then, and a
 * workflow keeps GitHub from merging it when a lock changed.
 */
export const MergedUnlessDecided = fn({
  owner: "trame", implements: [Merging], serves: [RealizedOnce],
  deps: { counts: Counts },
  body: ({ counts }): MergingWay => ({ byAPerson: (decided) => counts.any(decided), keeping: (offered) => [offered.whenDecided] }),
})

/**
 * How a pull request merges is a strategy
 * Three ways of merging, each a strategy of one port, which a project chooses where its commands and its workflows are
 * written: the command that opens a pull request and the writer of its workflow ask the way, never a word for it.
 */
export const MergingAsStrategies = adr({
  owner: "trame",
  context: "A project's way of merging was a word of a decision (ci's MergeWays) that std's command pull-request and ci's writer of workflows each compared to decide what to do: a strategy hidden in two bodies.",
  consequences: "The port Merging answers whether a person merges a pull request, given the locks it changes, and which of the lines a workflow offers keep GitHub from merging it; a project chooses MergedByAPerson, MergedWhenItHolds or MergedUnlessDecided by a binding. A new way is one more strategy.",
  rejected: { "The word kept in the settings, the bodies comparing it": "the primary rule: a way of doing chosen by a word is a strategy hidden in each body that reads it" },
  serves: [RealizedOnce],
  appliedBy: [Merging, MergedByAPerson, MergedWhenItHolds, MergedUnlessDecided],
})

/** How a repository merges into its main branch, and publishes its pages: what a project decides for its repository. */
export interface RepositorySettings {
  /** The branch pull requests merge into: nothing reaches it but a pull request; it is never deleted nor rewritten. */
  readonly branch: string
  /** The checks a pull request must pass, by the names of the jobs that run them. */
  readonly checks: readonly string[]
  /** Whether a pull request must be up to date with the branch before it merges. */
  readonly upToDate: boolean
  /** How many people must approve a pull request. */
  readonly approvals: number
  /** How GitHub merges a pull request (a word of MergeMethods): the only method it offers. */
  readonly method: MergeMethod
  /** Whether GitHub may merge a pull request once it holds, when someone asked it to. */
  readonly autoMerge: boolean
  /** Whether the branch of a pull request is deleted once it merged. */
  readonly deletesMerged: boolean
  /** Whether its pages are published by a workflow (GitHub Pages). */
  readonly pages: boolean
}

/** A repository's settings as they are, read back: what a project's settings are compared with. */
export interface RepositoryState {
  /** The methods a pull request may be merged by. */
  readonly methods: readonly MergeMethod[]
  /** Whether GitHub may merge a pull request once it holds. */
  readonly autoMerge: boolean
  /** Whether the branch of a pull request is deleted once it merged. */
  readonly deletesMerged: boolean
  /** Whether the branch is never deleted nor rewritten, and reached only by a pull request. */
  readonly protected: boolean
  /** How many approvals a pull request needs; nothing when no rule asks for a pull request. */
  readonly approvals?: number
  /** The checks a pull request into the branch must pass. */
  readonly checks: readonly string[]
  /** Whether a pull request must be up to date with the branch first. */
  readonly upToDate: boolean
  /** Whether its pages are built by a workflow; nothing when it was not asked. */
  readonly pages?: boolean
}

/**
 * The parts of a repository's settings
 * What a repository read back is compared on, each with what it says.
 */
export const RepositoryParts = vocabulary({
  owner: "trame",
  serves: [RealizedOnce],
  words: {
    methods: "The ways a pull request may be merged: only the one decided",
    autoMerge: "Whether GitHub merges a pull request once it holds, when asked",
    deletesMerged: "Whether the branch of a pull request is deleted once merged",
    protected: "Whether the branch is never deleted nor rewritten, and receives nothing but pull requests",
    approvals: "How many approvals a pull request needs",
    checks: "The checks a pull request must pass",
    upToDate: "Whether a pull request must be up to date with the branch first",
    pages: "Whether the pages are built by a workflow",
  },
})
export type RepositoryPart = ProvidedBy<typeof RepositoryParts>[number]

/** A part of the settings that the repository does not hold as decided: what was decided, what was found. */
export interface RepositoryDifference {
  readonly part: RepositoryPart
  readonly decided: unknown
  readonly found: unknown
}

/**
 * A repository compared with its settings
 * The parts of the settings a repository read back does not hold: it offers the one method decided and no other, the
 * automatic merge and the deletion of merged branches as decided, its branch protected, as many approvals, the same
 * checks in any order, up to date as decided, and its pages as decided when they were read. Nothing when it holds them
 * all.
 */
export const RepositoryCompared = fn({
  owner: "trame",
  serves: [RealizedOnce],
  deps: { parts: RepositoryParts },
  body: ({ parts }) => {
    const [methods, autoMerge, deletesMerged, protection, approvals, checks, upToDate, pages] = parts
    const sameSet = (a: readonly string[], b: readonly string[]) => a.length === b.length && a.every((x) => b.includes(x))
    const differs = (part: RepositoryPart, decided: unknown, found: unknown, holds: boolean): readonly RepositoryDifference[] =>
      holds ? [] : [{ part, decided, found }]
    return (settings: RepositorySettings, state: RepositoryState): readonly RepositoryDifference[] => [
      ...differs(methods, [settings.method], state.methods, sameSet([settings.method], state.methods)),
      ...differs(autoMerge, settings.autoMerge, state.autoMerge, settings.autoMerge === state.autoMerge),
      ...differs(deletesMerged, settings.deletesMerged, state.deletesMerged, settings.deletesMerged === state.deletesMerged),
      ...differs(protection, true, state.protected, state.protected),
      ...differs(approvals, settings.approvals, state.approvals, settings.approvals === state.approvals),
      ...differs(checks, settings.checks, state.checks, sameSet(settings.checks, state.checks)),
      ...differs(upToDate, settings.upToDate, state.upToDate, settings.upToDate === state.upToDate),
      ...(state.pages === undefined ? [] : differs(pages, settings.pages, state.pages, settings.pages === state.pages)),
    ]
  },
})

/**
 * A deployment environment of a repository on GitHub, as a project decides it (D2, std 0.38.0): its name, who must
 * approve a job that deploys to it (their logins on GitHub), the one branch it deploys from.
 */
export interface EnvironmentSettings {
  readonly name: string
  readonly reviewers: readonly string[]
  readonly branch: string
}

/** An environment as it is, read back: who must approve a job that deploys to it, the branches it deploys from. */
export interface EnvironmentState {
  readonly reviewers: readonly string[]
  readonly branches: readonly string[]
}

/**
 * The parts of an environment
 * What an environment read back is compared on, each with what it says.
 */
export const EnvironmentParts = vocabulary({
  owner: "trame",
  serves: [RealizedOnce],
  words: {
    exists: "Whether the environment exists",
    reviewers: "Who must approve a job that deploys to it",
    branches: "The branches it deploys from: only the one decided",
  },
})
export type EnvironmentPart = ProvidedBy<typeof EnvironmentParts>[number]

/** A part of an environment that the repository does not hold as decided: what was decided, what was found. */
export interface EnvironmentDifference {
  readonly part: EnvironmentPart
  readonly decided: unknown
  readonly found: unknown
}

/**
 * An environment compared with its settings
 * The parts of an environment read back that do not hold as decided: it exists, the same reviewers in any order, and
 * the one branch decided. Nothing when it holds them all.
 */
export const EnvironmentCompared = fn({
  owner: "trame",
  serves: [RealizedOnce],
  deps: { parts: EnvironmentParts },
  body: ({ parts }) => {
    const [exists, reviewers, branches] = parts
    const sameSet = (a: readonly string[], b: readonly string[]) => a.length === b.length && a.every((x) => b.includes(x))
    return (settings: EnvironmentSettings, state: EnvironmentState | undefined): readonly EnvironmentDifference[] => {
      if (state === undefined) return [{ part: exists, decided: settings.name, found: undefined }]
      return [
        ...(sameSet(settings.reviewers, state.reviewers) ? [] : [{ part: reviewers, decided: settings.reviewers, found: state.reviewers }]),
        ...(sameSet([settings.branch], state.branches) ? [] : [{ part: branches, decided: [settings.branch], found: state.branches }]),
      ]
    }
  },
})

/**
 * Where an identity is kept
 * The places an actor of the graph is known elsewhere, as its identities name them (libs/team: a person's login on
 * GitHub): what a program reads to name a person to a platform.
 */
export const IdentityPlaces = vocabulary({
  owner: "trame",
  serves: [RealizedOnce],
  words: { github: "Its login on GitHub" },
})

/** What a repository on GitHub is asked: to take the settings a project decides, and what its settings are. */
export interface Repository {
  /**
   * Sets the repository (owner/name) as the settings say: its merge methods, automatic merge and deletion of merged
   * branches, the ruleset of the branch, its pages. The call that failed, by its path; nothing when every call was made.
   */
  apply(repository: string, settings: RepositorySettings): Promise<string | undefined>
  /** The repository's settings as they are, for the branch, its pages when asked; nothing when they cannot be read. */
  read(repository: string, branch: string, pages: boolean): Promise<RepositoryState | undefined>
  /**
   * Sets a deployment environment as its settings say (D2, std 0.38.0): who must approve a job that deploys to it, the
   * one branch it deploys from. The call that failed, by its path; nothing when every call was made.
   */
  environment(repository: string, settings: EnvironmentSettings): Promise<string | undefined>
  /** A deployment environment as it is; nothing when it does not exist or cannot be read. */
  readEnvironment(repository: string, name: string): Promise<EnvironmentState | undefined>
}

/**
 * A repository on GitHub
 * Applies a project's settings to a repository and reads them back, with the rights of whoever asks: only an
 * administrator of the repository may apply them; whoever may push to it may read them.
 */
export const RepositoryApi = port<Repository>({
  owner: "trame",
  declaredEffects: {
    apply: ["process", "network", "asynchronous"], read: ["process", "network", "asynchronous"],
    environment: ["process", "network", "asynchronous"], readEnvironment: ["process", "network", "asynchronous"],
  },
})

/**
 * GitHub's API for a repository
 * The calls and the words that set a repository: its merge methods, automatic merges and merged branches deleted, its
 * rulesets (a branch, the rules that protect it: no deletion, no rewriting, a pull request, the status checks required),
 * the rules in force on a branch, its pages built by a workflow; and GitHub's command line, which makes the calls with
 * the token of whoever runs it.
 */
export const GitHubRepositoryApi = standard({
  owner: "trame",
  serves: [CitedNotCopied],
  source: "GitHub REST API: Repositories (Get, Update a repository), Rules (Get rules for a branch; Get, Create and Update a repository ruleset), Pages (Get, Create a GitHub Pages site, build_type workflow), Deployment environments (Get, Create or update an environment: reviewers, deployment_branch_policy), Deployment branch policies (List, Create), Users (Get a user); GitHub CLI manual: gh api (--method, --input)",
  url: "https://docs.github.com/en/rest/repos/rules",
  constants: {
    program: { value: "gh", meaning: "GitHub's command line, with the token of the person who runs it" },
    api: { value: "api", meaning: "Calls GitHub's API" },
    method: { value: "--method", meaning: "The method of the call" },
    patch: { value: "PATCH", meaning: "Changes what it names" },
    post: { value: "POST", meaning: "Creates" },
    put: { value: "PUT", meaning: "Replaces" },
    input: { value: "--input", meaning: "The body of the call, read from a file" },
    standardInput: { value: "-", meaning: "As a file: what the command is given" },
    repos: { value: "repos/", meaning: "Before the repository, owner/name" },
    rulesets: { value: "/rulesets", meaning: "After it: its rulesets" },
    branchRules: { value: "/rules/branches/", meaning: "After it, before a branch: the rules in force on the branch" },
    pages: { value: "/pages", meaning: "After it: its pages" },
    separator: { value: "/", meaning: "Between the steps of a path" },
    allowMerge: { value: "allow_merge_commit", meaning: "Whether a pull request may be merged with a merge commit" },
    allowSquash: { value: "allow_squash_merge", meaning: "Whether it may be squashed" },
    allowRebase: { value: "allow_rebase_merge", meaning: "Whether it may be rebased" },
    allowAutoMerge: { value: "allow_auto_merge", meaning: "Whether GitHub may merge it once it holds, when asked" },
    deleteBranch: { value: "delete_branch_on_merge", meaning: "Whether its branch is deleted once merged" },
    name: { value: "name", meaning: "The name of a ruleset" },
    target: { value: "target", meaning: "What a ruleset protects" },
    branchTarget: { value: "branch", meaning: "Branches" },
    enforcement: { value: "enforcement", meaning: "Whether a ruleset applies" },
    active: { value: "active", meaning: "It applies" },
    conditions: { value: "conditions", meaning: "Which branches it protects" },
    refName: { value: "ref_name", meaning: "By their names" },
    include: { value: "include", meaning: "Those it protects" },
    exclude: { value: "exclude", meaning: "Those it leaves out" },
    heads: { value: "refs/heads/", meaning: "Before a branch's name" },
    rules: { value: "rules", meaning: "Its rules" },
    type: { value: "type", meaning: "The kind of a rule" },
    parameters: { value: "parameters", meaning: "What a rule is given" },
    deletion: { value: "deletion", meaning: "The branch is never deleted" },
    nonFastForward: { value: "non_fast_forward", meaning: "The branch is never rewritten" },
    pullRequest: { value: "pull_request", meaning: "The branch receives nothing but pull requests" },
    approvals: { value: "required_approving_review_count", meaning: "How many approvals a pull request needs" },
    dismissStale: { value: "dismiss_stale_reviews_on_push", meaning: "Whether a push dismisses the approvals given (GitHub's default: no)" },
    codeOwners: { value: "require_code_owner_review", meaning: "Whether the owners of the files changed must approve (GitHub's default: no)" },
    lastPush: { value: "require_last_push_approval", meaning: "Whether the last push needs an approval of its own (GitHub's default: no)" },
    threads: { value: "required_review_thread_resolution", meaning: "Whether every thread of the review must be resolved (GitHub's default: no)" },
    methods: { value: "allowed_merge_methods", meaning: "How a pull request may be merged" },
    statusChecks: { value: "required_status_checks", meaning: "The checks a pull request must pass" },
    strict: { value: "strict_required_status_checks_policy", meaning: "Whether the branch must be up to date with the main one first" },
    context: { value: "context", meaning: "A check, by the name of the job that runs it" },
    buildType: { value: "build_type", meaning: "How the pages are built" },
    workflow: { value: "workflow", meaning: "By a workflow" },
    id: { value: "id", meaning: "The identifier of a ruleset, or of a user" },
    environments: { value: "/environments/", meaning: "After the repository, before an environment's name: a deployment environment" },
    branchPolicies: { value: "/deployment-branch-policies", meaning: "After an environment: the branches it deploys from" },
    users: { value: "users/", meaning: "Before a login: a user of GitHub" },
    reviewers: { value: "reviewers", meaning: "Who must approve a job that deploys to an environment" },
    reviewer: { value: "reviewer", meaning: "In a rule that protects an environment: one who approves" },
    user: { value: "User", meaning: "The type of a reviewer who is a person" },
    login: { value: "login", meaning: "A user's login" },
    protectionRules: { value: "protection_rules", meaning: "What protects an environment, as GitHub gives it" },
    branchPolicy: { value: "deployment_branch_policy", meaning: "From which branches an environment deploys" },
    protectedBranches: { value: "protected_branches", meaning: "Whether it deploys from every protected branch" },
    customPolicies: { value: "custom_branch_policies", meaning: "Whether it deploys from the branches its policies name" },
    policies: { value: "branch_policies", meaning: "The policies listed, as GitHub gives them" },
  },
})

/**
 * GitHub's command line
 * Applies the settings by gh api, with the token of whoever runs it: the merge methods, the automatic merge and the
 * deletion of merged branches; the ruleset named after the branch, created or replaced, whose rule of pull requests asks
 * nothing but the approvals decided (GitHub's defaults otherwise); the pages built by a workflow, created or replaced.
 * Reads back the repository, the rules in force on the branch, and its pages when asked. A call that fails stops what
 * applies, and is answered.
 */
export const GitHubCliRepository = implementation({
  owner: "trame", implements: [RepositoryApi],
  deps: { api: GitHubRepositoryApi, cli: NodeCli, events: NodeEvents, exit: ExitStatus, methods: MergeMethods, texts: Texts, values: ValueTypes },
  body: code.file("./code/tooling/github-cli-repository.ts"),
})

/** What a scenario does with a repository kept in memory: sets it as someone changed it by hand, reads what was applied. */
export interface RepositoryScript {
  /** The repository as it is now, as someone left it. */
  set(repository: string, state: RepositoryState): void
  /** The settings applied, in their order. */
  applied(): readonly { repository: string; settings: RepositorySettings }[]
  /** What GitHub answers from now on the calls that change a repository or an environment: a refusal, or nothing to take them again. */
  refusing(refusal: string | undefined): void
  /** The environment as GitHub leaves it each time it is set from now on, whatever is asked: someone's rule that changes it. */
  keeps(repository: string, name: string, state: EnvironmentState): void
}

/**
 * The repositories a scenario keeps
 * What a scenario sets of a repository kept in memory, and the settings applied to it.
 */
export const RepositoryKept = port<RepositoryScript>({ owner: "trame", declaredEffects: [] })

/**
 * A repository kept in memory
 * In a scenario, applying settings keeps them and makes the repository so: one method, the automatic merge and the
 * deletion of merged branches as said, the branch protected, the approvals and the checks as said, up to date as said,
 * the pages as said; reading gives back what the repository is, protected by nothing until something was applied or
 * set, its pages only when asked; an environment set is read back as set (or as the scenario says GitHub keeps it),
 * none before. While the scenario says GitHub refuses, nothing is applied nor set, and the refusal is answered.
 */
export const RepositoryInMemory = fn({
  owner: "trame", implements: [RepositoryApi, RepositoryKept], serves: [RealizedOnce],
  body: () => {
    const states = new Map<string, RepositoryState>()
    const applied: { repository: string; settings: RepositorySettings }[] = []
    const none: RepositoryState = { methods: [], autoMerge: false, deletesMerged: false, protected: false, checks: [], upToDate: false }
    const environments = new Map<string, EnvironmentState>()
    const kept = new Map<string, EnvironmentState>()
    let refusal: string | undefined
    return {
      environment: async (repository: string, settings: EnvironmentSettings) => {
        if (refusal !== undefined) return refusal
        const key = repository + settings.name
        environments.set(key, kept.get(key) ?? { reviewers: settings.reviewers, branches: [settings.branch] })
        return undefined
      },
      readEnvironment: async (repository: string, name: string) => environments.get(repository + name),
      apply: async (repository: string, settings: RepositorySettings) => {
        if (refusal !== undefined) return refusal
        applied.push({ repository, settings })
        const { method, autoMerge, deletesMerged, approvals, checks, upToDate, pages } = settings
        states.set(repository, { methods: [method], autoMerge, deletesMerged, protected: true, approvals, checks, upToDate, pages })
        return undefined
      },
      read: async (repository: string, _branch: string, pages: boolean) => {
        const { pages: built, ...state } = states.get(repository) ?? none
        return pages ? { ...state, pages: built === true } : state
      },
      set: (repository: string, state: RepositoryState) => void states.set(repository, state),
      applied: () => applied,
      refusing: (refused: string | undefined) => void (refusal = refused),
      keeps: (repository: string, name: string, state: EnvironmentState) => void kept.set(repository + name, state),
    }
  },
})

// Branches and pull requests (E3, std 0.22.0): what a command of the library asks of the repository a project lives in
// (the branch checked out, pushed, what it changes against another) and of GitHub (a pull request opened, merged once it
// holds). How GitHub is asked to merge once it holds is a choice of its own: its command line asks GitHub's GraphQL,
// which a session of Claude Code cannot reach; it asks a route of its proxy instead.

/** What a command asks of the branches of the repository it runs in. */
export interface GitBranches {
  /** The branch checked out; nothing when none is (a detached head). */
  current(): Promise<string | undefined>
  /** Pushes the branch where it came from, and follows it there: whether it was pushed. */
  push(branch: string): Promise<boolean>
  /** The files the branch changes against another, as the repository has that one: paths from its root; nothing when unread. */
  changed(base: string): Promise<readonly string[] | undefined>
  /** Checks a branch out as its remote has it, moving it forward only: whether it was. */
  update(branch: string): Promise<boolean>
}

/**
 * The branches
 * The branch a person works on in the repository: which it is, pushed, and what it changes against another.
 */
export const Branches = port<GitBranches>({
  owner: "trame",
  declaredEffects: {
    current: ["process", "asynchronous"], push: ["process", "network", "asynchronous"], changed: ["process", "network", "asynchronous"],
    update: ["process", "network", "write", "asynchronous"],
  },
})

/**
 * Git's command line
 * The commands that say which branch is checked out, push it and follow it, fetch another and list the files that
 * differ since the two parted.
 */
export const GitCommandLine = standard({
  owner: "trame",
  serves: [CitedNotCopied],
  source: "Git manual: git (--version), git-rev-parse (--abbrev-ref), git-push (--set-upstream), git-fetch, git-diff (--name-only, A...B: since the merge base), git-checkout, git-merge (--ff-only)",
  url: "https://git-scm.com/docs/git-diff",
  constants: {
    program: { value: "git", meaning: "Git's command line" },
    version: { value: "--version", meaning: "Says which Git this is: it answers when Git is installed" },
    revParse: { value: "rev-parse", meaning: "Says what a name stands for" },
    abbreviated: { value: "--abbrev-ref", meaning: "The short name of a reference: the branch's" },
    head: { value: "HEAD", meaning: "What is checked out" },
    detached: { value: "HEAD", meaning: "What rev-parse --abbrev-ref says when no branch is checked out" },
    push: { value: "push", meaning: "Sends a branch to a remote" },
    upstream: { value: "--set-upstream", meaning: "The branch follows the one it was sent to" },
    remote: { value: "origin", meaning: "The remote the repository came from" },
    fetch: { value: "fetch", meaning: "Brings a branch of a remote" },
    fetched: { value: "FETCH_HEAD", meaning: "What was just fetched" },
    diff: { value: "diff", meaning: "Shows what differs" },
    names: { value: "--name-only", meaning: "Only the paths of the files that differ" },
    since: { value: "...", meaning: "Between two names: what the second changes since it parted from the first" },
    checkout: { value: "checkout", meaning: "Checks a branch out" },
    merge: { value: "merge", meaning: "Joins another history into the branch checked out" },
    forwardOnly: { value: "--ff-only", meaning: "Only by moving the branch forward: refused if it would need a merge commit" },
  },
})

/**
 * Git's branches
 * Asks Git, in the directory the program runs in: the branch checked out, pushed to its remote, the files it changes
 * since it parted from another as the remote has it.
 */
export const GitCliBranches = implementation({
  owner: "trame", implements: [Branches],
  deps: { git: GitCommandLine, cli: NodeCli, events: NodeEvents, exit: ExitStatus, texts: Texts, file: TextFile },
  body: code.file("./code/tooling/git-cli-branches.ts"),
})

/** What a scenario does with the branches kept in memory: sets them, reads what was pushed. */
export interface BranchesScript {
  /** The branch checked out, and the files it changes against any other: nothing when they cannot be read. */
  set(current: string | undefined, changed: readonly string[] | undefined): void
  /** Whether git refuses from now on to push and to check out: a remote out of reach. */
  refusing(refused: boolean): void
  /** The branches pushed, in their order. */
  pushed(): readonly string[]
  /** The branch checked out now. */
  checkedOut(): string | undefined
}

/** The branches a scenario keeps */
export const BranchesKept = port<BranchesScript>({ owner: "trame", declaredEffects: [] })

/**
 * Branches kept in memory
 * In a scenario, the branch checked out and what it changes are as the scenario sets them; a push is kept, and pushing
 * or checking out is refused while the scenario says git refuses them.
 */
export const BranchesInMemory = fn({
  owner: "trame", implements: [Branches, BranchesKept], serves: [RealizedOnce],
  body: () => {
    let current: string | undefined
    let changed: readonly string[] | undefined = []
    let refused = false
    const pushed: string[] = []
    return {
      current: async () => current,
      push: async (branch: string) => {
        if (refused) return false
        pushed.push(branch)
        return true
      },
      changed: async () => changed,
      update: async (branch: string) => {
        if (refused) return false
        current = branch
        return true
      },
      set: (branch: string | undefined, files: readonly string[] | undefined) => void ((current = branch), (changed = files)),
      refusing: (refusing: boolean) => void (refused = refusing),
      pushed: () => pushed,
      checkedOut: () => current,
    }
  },
})

/** A pull request, by its number and the address a person opens it at. */
export interface PullRequestOpen {
  readonly number: number
  readonly url: string
}

/** What a pull request asks: to bring its branch into another. */
export interface PullRequestAsked {
  readonly title: string
  readonly body: string
  readonly head: string
  readonly base: string
}

/** What a command asks of the pull requests of a repository on GitHub. */
export interface PullRequestsOfARepository {
  /** The pull request open from this branch; nothing when none is. */
  find(repository: string, branch: string): Promise<PullRequestOpen | undefined>
  /** Opens a pull request: it, or nothing when GitHub refused. */
  open(repository: string, asked: PullRequestAsked): Promise<PullRequestOpen | undefined>
  /** Asks GitHub to merge it by this method once it holds: whether GitHub took it. */
  mergeOnceItHolds(repository: string, number: number, method: MergeMethod): Promise<boolean>
  /** A pull request by its number: its branches, its last commit, whether it is still open; nothing when unread. */
  read(repository: string, number: number): Promise<PullRequestRead | undefined>
  /** The checks run on a commit: each by its name, and whether it passed, failed or still runs. */
  checks(repository: string, commit: string): Promise<readonly CheckRun[] | undefined>
  /** The files a pull request changes: paths from the repository's root. */
  files(repository: string, number: number): Promise<readonly string[] | undefined>
  /** Merges it now by this method: whether GitHub merged it. */
  merge(repository: string, number: number, method: MergeMethod): Promise<boolean>
}

/** A pull request as GitHub has it. */
export interface PullRequestRead extends PullRequestOpen {
  readonly head: string
  readonly base: string
  /** Its last commit. */
  readonly commit: string
  readonly open: boolean
}

/** A check run on a commit, as GitHub says it went. */
export interface CheckRun {
  readonly name: string
  /** Whether it ended, and how: passed, failed; nothing while it runs. */
  readonly passed?: boolean
}

/**
 * Pull requests
 * The pull requests of a repository on GitHub: the one a branch has open, one opened, merged once it holds.
 */
export const PullRequests = port<PullRequestsOfARepository>({
  owner: "trame",
  declaredEffects: {
    find: ["process", "network", "asynchronous"], open: ["process", "network", "asynchronous"], mergeOnceItHolds: ["process", "network", "asynchronous"],
    read: ["process", "network", "asynchronous"], checks: ["process", "network", "asynchronous"], files: ["process", "network", "asynchronous"],
    merge: ["process", "network", "asynchronous"],
  },
})

/**
 * GitHub's API for pull requests
 * The calls that list the pull requests a branch has open, open one, and what GitHub answers of it.
 */
export const GitHubPullRequestsApi = standard({
  owner: "trame",
  serves: [CitedNotCopied],
  source: "GitHub REST API: Pulls (List pull requests: head, state; Create a pull request: title, head, base, body; number, html_url; Get a pull request: head.ref, head.sha, base.ref, state; List pull requests files: filename; Merge a pull request: merge_method), Checks (List check runs for a Git reference: check_runs, name, status, conclusion); GitHub CLI manual: gh api (--method, --input, a query)",
  url: "https://docs.github.com/en/rest/pulls/pulls",
  constants: {
    pulls: { value: "/pulls", meaning: "After the repository: its pull requests" },
    query: { value: "?", meaning: "Opens the parameters of a call" },
    and: { value: "&", meaning: "Between two parameters" },
    equals: { value: "=", meaning: "Between a parameter and its value" },
    head: { value: "head", meaning: "The branch a pull request brings, owner:branch when listed" },
    owner: { value: ":", meaning: "Between the owner and the branch, in head" },
    state: { value: "state", meaning: "Which pull requests are listed" },
    openState: { value: "open", meaning: "Those still open" },
    base: { value: "base", meaning: "The branch it goes into" },
    title: { value: "title", meaning: "Its title" },
    body: { value: "body", meaning: "What it says" },
    number: { value: "number", meaning: "Its number in the repository" },
    url: { value: "html_url", meaning: "Where a person opens it" },
    ref: { value: "ref", meaning: "The name of a branch, in head and base" },
    sha: { value: "sha", meaning: "A commit, by its hash" },
    files: { value: "/files", meaning: "After a pull request: the files it changes" },
    filename: { value: "filename", meaning: "The path of a file it changes" },
    merging: { value: "/merge", meaning: "After a pull request: merges it" },
    method: { value: "merge_method", meaning: "How it is merged" },
    commits: { value: "/commits", meaning: "After the repository: its commits" },
    checkRuns: { value: "/check-runs", meaning: "After a commit: the checks run on it" },
    runs: { value: "check_runs", meaning: "The checks listed" },
    name: { value: "name", meaning: "A check's name" },
    status: { value: "status", meaning: "Whether a check still runs" },
    completed: { value: "completed", meaning: "A check that ended" },
    conclusion: { value: "conclusion", meaning: "How a check ended" },
    success: { value: "success", meaning: "A check that passed" },
    skipped: { value: "skipped", meaning: "A check that did not need to run: it does not keep a merge" },
    perPage: { value: "per_page", meaning: "How many are listed at once" },
    page: { value: "page", meaning: "Which page of a list, from the first" },
    first: { value: "1", meaning: "The first page" },
    most: { value: "100", meaning: "The most a page lists" },
  },
})

/** What asks GitHub to merge a pull request once it holds. */
export interface MergeAsker {
  /** Asks it, by this method: whether GitHub took it. */
  ask(repository: string, number: number, method: MergeMethod): Promise<boolean>
}

/**
 * The automatic merge
 * How GitHub is asked to merge a pull request once it holds: by its command line where GitHub's GraphQL is reached, by
 * a route of the proxy in a session of Claude Code.
 */
export const AutoMerge = port<MergeAsker>({ owner: "trame", declaredEffects: { ask: ["process", "network", "asynchronous"] } })

/**
 * GitHub's ways of asking a merge once it holds
 * GitHub's command line asks it by GraphQL (enablePullRequestAutoMerge); a session of Claude Code reaches GitHub through
 * a proxy that refuses GraphQL and offers a route of its own, PUT on the pull request's ccr/auto_merge, as it says when
 * GraphQL is called.
 */
export const GitHubAutoMerge = standard({
  owner: "trame",
  serves: [CitedNotCopied],
  source: "GitHub CLI manual: gh pr merge (--auto, --merge, --squash, --rebase, --repo); the proxy of a Claude Code session, answering a call to GraphQL: PUT /repos/{owner}/{repo}/pulls/{n}/ccr/auto_merge",
  url: "https://cli.github.com/manual/gh_pr_merge",
  constants: {
    pr: { value: "pr", meaning: "The commands of pull requests" },
    merge: { value: "merge", meaning: "Merges one, or asks it merged" },
    auto: { value: "--auto", meaning: "Once it holds: its checks passed" },
    byMerge: { value: "--merge", meaning: "By a merge commit" },
    bySquash: { value: "--squash", meaning: "Squashed into one commit" },
    byRebase: { value: "--rebase", meaning: "Its commits rebased" },
    repo: { value: "--repo", meaning: "The repository, owner/name" },
    route: { value: "/ccr/auto_merge", meaning: "After the pull request: the route of the proxy that asks GitHub to merge it once it holds" },
    method: { value: "merge_method", meaning: "How it is merged, in the body of that route" },
  },
})

/**
 * GitHub's pull requests, by its command line
 * Lists the pull requests a branch has open and opens one by gh api (REST), with the token of whoever runs it; asks the
 * merge once it holds through the automatic merge chosen where it runs.
 */
export const GitHubCliPullRequests = implementation({
  owner: "trame", implements: [PullRequests],
  deps: { repos: GitHubRepositoryApi, api: GitHubPullRequestsApi, cli: NodeCli, events: NodeEvents, exit: ExitStatus, texts: Texts, values: ValueTypes, merging: AutoMerge },
  body: code.file("./code/tooling/github-cli-pull-requests.ts"),
})

/**
 * The automatic merge, by GitHub's command line
 * gh pr merge --auto, by the method decided: GitHub's GraphQL, with the token of whoever runs it.
 */
export const AutoMergeByGitHubCli = implementation({
  owner: "trame", implements: [AutoMerge],
  deps: { auto: GitHubAutoMerge, repos: GitHubRepositoryApi, methods: MergeMethods, cli: NodeCli, events: NodeEvents, exit: ExitStatus },
  body: code.file("./code/tooling/auto-merge-by-github-cli.ts"),
})

/**
 * The automatic merge, in a session of Claude Code
 * The route of the session's proxy, by gh api: PUT on the pull request's ccr/auto_merge, with the method decided.
 */
export const AutoMergeInAClaudeSession = implementation({
  owner: "trame", implements: [AutoMerge],
  deps: { auto: GitHubAutoMerge, repos: GitHubRepositoryApi, api: GitHubPullRequestsApi, cli: NodeCli, events: NodeEvents, exit: ExitStatus, texts: Texts },
  body: code.file("./code/tooling/auto-merge-in-a-claude-session.ts"),
})

/** What a scenario reads of the pull requests kept in memory, and the one it says a branch has open. */
export interface PullRequestsScript {
  /** A pull request already open from a branch. */
  openFrom(repository: string, branch: string, open: PullRequestOpen): void
  /** Those opened, in their order. */
  opened(): readonly { repository: string; asked: PullRequestAsked }[]
  /** Those GitHub was asked to merge once they hold, with the method. */
  merging(): readonly { repository: string; number: number; method: MergeMethod }[]
  /** The checks run on the last commit of a branch (in memory, a branch's last commit is named as the branch); nothing when they cannot be read. */
  ran(branch: string, runs: readonly CheckRun[] | undefined): void
  /** The files a branch's pull request changes; nothing when they cannot be read. */
  changes(branch: string, files: readonly string[] | undefined): void
  /** Whether GitHub refuses from now on to open, to merge, and to merge once it holds: a token without the right. */
  refusing(refused: boolean): void
  /** Those merged, with the method. */
  merged(): readonly { repository: string; number: number; method: MergeMethod }[]
}

/** The pull requests a scenario keeps */
export const PullRequestsKept = port<PullRequestsScript>({ owner: "trame", declaredEffects: [] })

/**
 * Pull requests kept in memory
 * In a scenario, a pull request opened is numbered after those opened before it, its address the path of its call;
 * one open from a branch is found; a merge asked, or made, is kept. A branch's last commit is named as the branch, and
 * the checks run on it are those the scenario says; a pull request changes the files its branch changes, as the
 * scenario says them too. While the scenario says GitHub refuses, nothing is opened nor merged.
 */
export const PullRequestsInMemory = fn({
  owner: "trame", implements: [PullRequests, PullRequestsKept], serves: [RealizedOnce],
  deps: { repos: GitHubRepositoryApi, api: GitHubPullRequestsApi, texts: Texts },
  body: ({ repos, api, texts }) => {
    const open = new Map<string, PullRequestOpen>()
    const known = new Map<number, PullRequestRead>()
    const opened: { repository: string; asked: PullRequestAsked }[] = []
    const merging: { repository: string; number: number; method: MergeMethod }[] = []
    const merged: { repository: string; number: number; method: MergeMethod }[] = []
    const runs = new Map<string, readonly CheckRun[] | undefined>()
    const changes = new Map<string, readonly string[] | undefined>()
    let refused = false
    const key = (repository: string, branch: string) => texts.concat([repository, api.owner, branch])
    const keep = (repository: string, head: string, base: string, made: PullRequestOpen) => {
      open.set(key(repository, head), made)
      known.set(made.number, { ...made, head, base, commit: head, open: true })
    }
    return {
      find: async (repository: string, branch: string) => open.get(key(repository, branch)),
      open: async (repository: string, asked: PullRequestAsked) => {
        if (refused) return undefined
        opened.push({ repository, asked })
        const number = opened.length
        const made = { number, url: texts.concat([repos.repos, repository, api.pulls, repos.separator, String(number)]) }
        keep(repository, asked.head, asked.base, made)
        return made
      },
      mergeOnceItHolds: async (repository: string, number: number, method: MergeMethod) => {
        if (refused) return false
        merging.push({ repository, number, method })
        return true
      },
      read: async (_repository: string, number: number) => known.get(number),
      checks: async (_repository: string, commit: string) => (runs.has(commit) ? runs.get(commit) : []),
      files: async (_repository: string, number: number) => {
        const head = known.get(number)?.head
        return head !== undefined && changes.has(head) ? changes.get(head) : []
      },
      merge: async (repository: string, number: number, method: MergeMethod) => {
        const read = known.get(number)
        if (refused || !read?.open) return false
        merged.push({ repository, number, method })
        known.set(number, { ...read, open: false })
        return true
      },
      openFrom: (repository: string, branch: string, made: PullRequestOpen) => keep(repository, branch, texts.empty, made),
      opened: () => opened,
      merging: () => merging,
      ran: (branch: string, checked: readonly CheckRun[] | undefined) => void runs.set(branch, checked),
      changes: (branch: string, files: readonly string[] | undefined) => void changes.set(branch, files),
      refusing: (refusing: boolean) => void (refused = refusing),
      merged: () => merged,
    }
  },
})

/**
 * A repository is set by its project's graph
 * The settings of a repository are a decision of the project's graph, applied through a port of the library and read
 * back: realized once for a machine (GitHub's command line) and once in memory. So are its deployment environments
 * (std 0.38.0): who approves a job that deploys there, and from which branch.
 */
export const RepositoryThroughItsApi = adr({
  owner: "trame",
  context: "A repository's settings decide what reaches its main branch: set by hand in GitHub's pages, nothing says why, and nothing tells when they drift from what the project decided.",
  consequences: "A project decides its settings (RepositorySettings) and applies them by a program of its SDLC that a shipment deploys, which reads them back and compares them (RepositoryCompared); its scenarios play that program with the repository kept in memory, and a check reads the repository as it is.",
  rejected: {
    "A script the graph writes, which an administrator runs": "nothing reads the repository back, and nothing records who set it",
    "A writer in ci": "a program that calls GitHub is code a project runs and verifies, not a file a place runs",
  },
  serves: [RealizedOnce],
  appliedBy: [MergeMethods, RepositoryParts, RepositoryCompared, EnvironmentParts, EnvironmentCompared, IdentityPlaces, RepositoryApi, GitHubCliRepository, RepositoryKept, RepositoryInMemory],
})

// The runs of a workflow (D2, std 0.39.0): what a run kept as evidence on GitHub, each file with whether GitHub attested
// it was made by the repository's workflows, which a command brings back into the project through a pull request.

/**
 * A site on GitHub Pages
 * What GitHub Pages serves a directory of a site by: the file it opens when an address names the directory.
 */
export const GitHubPagesSite = standard({
  owner: "trame",
  serves: [CitedNotCopied],
  source: "GitHub Docs, Creating a GitHub Pages site: the entry file (index.html) at the top of the source",
  url: "https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site",
  constants: {
    index: { value: "index.html", meaning: "The file served for the address of a directory" },
  },
})

/**
 * The artefact that keeps a shipment's evidence
 * On GitHub, a workflow keeps the evidence of a shipment in an artefact named after the shipment, then the joint, then
 * the word: what a stage after it downloads, what bring-back brings back (D2). ci's writer names them so.
 */
export const EvidenceArtefacts = decision<{ joint: string; word: string }>({
  owner: "trame",
  value: { joint: "-", word: "evidence" },
  rejected: {
    "The shipment's name alone": "it names the artefact that holds what the shipment ships",
    "A name each project decides": "bring-back would have to be told, for each project, what its writer already knows",
  },
})

/** A file a run kept: its path in its artefact, its text, and whether GitHub attested it for the repository. */
export interface FileKept {
  readonly path: string
  readonly text: string
  readonly attested: boolean
}

/** An artefact a run kept: its name and its files. */
export interface RunKept {
  readonly artefact: string
  readonly files: readonly FileKept[]
}

/** What is asked of the runs of a repository's workflows. */
export interface WorkflowRuns {
  /**
   * The artefacts of a run that keep a shipment's evidence (named as EvidenceArtefacts says), their files read, each
   * with whether GitHub attested it for the repository; nothing when the run cannot be read or kept none.
   */
  kept(repository: string, run: string): Promise<readonly RunKept[] | undefined>
}

/**
 * The runs of a repository
 * What a run of a workflow kept, and whether GitHub attests that each file was made by the repository's workflows.
 */
export const Runs = port<WorkflowRuns>({ owner: "trame", declaredEffects: { kept: ["process", "network", "read", "write", "asynchronous"] } })

/**
 * GitHub's runs and attestations
 * The commands that download the artefacts of a run, each into a directory named after it, and verify a file's
 * attestation for a repository (Sigstore, GitHub's artifact attestations).
 */
export const GitHubRunsCli = standard({
  owner: "trame",
  serves: [CitedNotCopied],
  source: "GitHub CLI manual: gh run download (--repo, --pattern, --dir); gh attestation verify (--repo)",
  url: "https://cli.github.com/manual/gh_attestation_verify",
  constants: {
    program: { value: "gh", meaning: "GitHub's command line, with the token of whoever runs it" },
    run: { value: "run", meaning: "The runs of workflows" },
    download: { value: "download", meaning: "Downloads a run's artefacts, each into a directory named after it" },
    repo: { value: "--repo", meaning: "The repository, owner/name" },
    pattern: { value: "--pattern", meaning: "The artefacts whose names match, as a glob" },
    dir: { value: "--dir", meaning: "Where they are downloaded" },
    attestation: { value: "attestation", meaning: "The attestations of artefacts" },
    verify: { value: "verify", meaning: "Verifies a file's attestation: it ends well when GitHub attested it for the repository" },
    any: { value: "*", meaning: "In a pattern of names, any characters (a glob, as gh run download --pattern reads it)" },
    prefix: { value: "trame-run-", meaning: "Before the name of the directory a run is downloaded into, in the machine's temporary directory" },
  },
})

/**
 * GitHub's command line, for runs
 * Downloads the artefacts of a run that keep evidence (any name, then the joint and the word) into a directory of its own,
 * verifies each distinct content once (std 0.41.0),, in the machine's temporary directory, reads
 * each file, verifies each file's attestation for the repository, then removes the directory.
 */
export const GitHubCliRuns = implementation({
  owner: "trame", implements: [Runs],
  deps: { gh: GitHubRunsCli, named: EvidenceArtefacts, sha: Sha256, cli: NodeCli, events: NodeEvents, exit: ExitStatus, encodings: NodeEncodings, texts: Texts },
  body: code.file("./code/tooling/github-cli-runs.ts"),
})

/** What a scenario sets of the runs kept in memory: what a run kept. */
export interface RunsScript {
  keep(repository: string, run: string, kept: readonly RunKept[]): void
}

/**
 * The runs a scenario keeps
 * What a scenario sets of a run kept in memory.
 */
export const RunsKept = port<RunsScript>({ owner: "trame", declaredEffects: [] })

/**
 * Runs kept in memory
 * In a scenario, a run kept what the scenario says it kept; a run never kept cannot be read.
 */
export const RunsInMemory = fn({
  owner: "trame", implements: [Runs, RunsKept], serves: [RealizedOnce],
  body: () => {
    const runs = new Map<string, readonly RunKept[]>()
    return {
      kept: async (repository: string, run: string) => runs.get(repository + run),
      keep: (repository: string, run: string, kept: readonly RunKept[]) => void runs.set(repository + run, kept),
    }
  },
})

/**
 * What a run kept comes back by a pull request
 * The evidence a stage records on GitHub is kept there by its workflow and attested by GitHub; a command brings it back
 * into the project, refused while a file is not attested for the repository, and the project's evidence reaches main
 * by a pull request, as any change (D2).
 */
export const RunsBroughtBack = adr({
  owner: "trame",
  context: "A stage shipped on GitHub records its evidence on a runner GitHub throws away: the graph never saw what shipped there, and a pull request a workflow opens starts no check.",
  consequences: "The workflow keeps the evidence as an artefact and has GitHub attest it; trame bring-back <run> verifies each file and hands it to the engine, which adds what the project does not hold, sealed as it was; a person opens the pull request.",
  rejected: {
    "A branch only the runner writes": "the engine would read evidence from two places, and nothing would review what it adds",
    "A pull request the runner opens": "a pull request a workflow's token opens starts no other workflow: its checks never run, unless a GitHub App's secret makes it",
  },
  serves: [RealizedOnce],
  appliedBy: [EvidenceArtefacts, Runs, GitHubCliRuns, RunsKept, RunsInMemory],
})

// A project's history on GitHub (std 0.46.0): an exported page carries its day only; the days and versions before are
// the commits of its repository, each of which keeps the documents and the graph as they were.

/** Where a project is on GitHub: its repository (owner/name), the branch its versions reach, the path of its documents. */
export interface PlaceOnGitHub {
  readonly repository: string
  readonly branch: string
  readonly path: string
}

/**
 * Where a project is on GitHub
 * What a project decides when its history is read on GitHub: its repository, the branch its versions merge into, the
 * directory of its documents in the repository.
 */
export const PlaceOnGitHubSettings = port<PlaceOnGitHub>({ owner: "trame", declaredEffects: [] })

/**
 * GitHub's history of a path
 * GitHub's site shows the commits of a branch that changed a path (the history of a file or a directory), each a link
 * to the repository as that commit left it.
 */
export const GitHubCommitsOfAPath = standard({
  owner: "trame",
  serves: [CitedNotCopied],
  source: "GitHub Docs, Differences between commit views (the history of a file or directory: the commits of a branch that changed it)",
  url: "https://docs.github.com/en/pull-requests/committing-changes-to-your-project/viewing-and-comparing-commits/differences-between-commit-views",
  constants: {
    site: { value: "https://github.com", meaning: "GitHub's site, before the repository's owner and name" },
    name: { value: "GitHub", meaning: "What the place is called" },
    commits: { value: "commits", meaning: "After the repository, before the branch: the commits of the branch" },
    separator: { value: "/", meaning: "Between the steps of an address" },
  },
})

/**
 * A project's history on GitHub
 * The place an exported page links to for its earlier days and versions: the commits of the project's branch that
 * changed its documents, on GitHub's site.
 */
export const HistoryOnGitHub = fn({
  owner: "trame", implements: [EarlierVersions], serves: [RealizedOnce],
  deps: { place: PlaceOnGitHubSettings, github: GitHubCommitsOfAPath },
  body: ({ place, github }) => ({
    where: () => ({ url: [github.site, place.repository, github.commits, place.branch, place.path].join(github.separator), name: github.name }),
  }),
})

/**
 * A page carries its day; its history is where the repository keeps it
 * An exported page carries the day it was exported; its earlier days and versions are read where the project's
 * repository keeps them, which the page links to (std 0.46.0).
 */
export const HistoryWhereTheRepositoryKeepsIt = adr({
  owner: "trame",
  context: "An exported page carried each date its graph changes at and the last days something was given, each compiled and packed: Trame's reached 20 MB, more than a hosted page holds. A repository already keeps each of those days whole: a commit keeps the documents and the graph as they were.",
  consequences: "Each add-on of EarlierVersions a project chooses gives a place the page links to. On GitHub, HistoryOnGitHub gives the commits of the project's branch that changed its documents, from where the project says it is (PlaceOnGitHubSettings). Another forge is one more add-on.",
  rejected: {
    "Every date packed in the page": "the page grows with the history, and compiles the graph again at each date it carries",
    "Each day's documents published beside the page": "a second store of what the repository already keeps",
  },
  serves: [RealizedOnce],
  appliedBy: [EarlierVersions, PlaceOnGitHubSettings, HistoryOnGitHub],
})
