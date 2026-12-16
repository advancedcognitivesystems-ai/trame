/** Continuous integration · GitHub Actions */

import { standard } from "#trame/kinds/standard"
import { YamlDocuments } from "#std/languages"
import { EvidenceArtefacts, Merging } from "#std/repository"
import { decision } from "#trame/kinds/decision"
import { syntax } from "#trame/kinds/syntax"
import type { RunPlan } from "#trame/kernel"
import { OneWriterPerPlace } from "./product"
import { YamlDocument, type YamlNode } from "./yaml"
import { Npm } from "./npm"

// A shipment run by GitHub Actions: a workflow written from the plan the engine computes, a job for it and one for each
// stage after it (D2, ci 0.10.0). A job checks the repository out, installs Node.js, the packages of each directory the
// plan names and what their packages ask once installed, runs trame ship for the person who started it (as the runner,
// when the settings name it); shipped, it makes what the graph says it publishes available as an artefact of GitHub and
// records its address as evidence; it keeps the evidence as another artefact, whatever the shipment answered, when its
// settings say so, and has GitHub attest what it made when they ask. A stage after another receives its evidence and
// files, waits behind its environment and records who approved it. Nothing is published or kept by default. Started by a
// pull request (D1, ci 0.5.0), it writes in it the review of the branch and keeps it from merging itself as its settings
// say.


/** When a workflow runs, on which machine, with which Node.js: what a project decides for each workflow it ships. */
export interface WorkflowSettings {
  /** What starts it: by hand, a push on these branches, these tags, a schedule (cron, in UTC), a pull request into these branches. */
  readonly on: {
    readonly manual?: boolean; readonly branches?: readonly string[]; readonly tags?: readonly string[]; readonly schedule?: string
    readonly pullRequests?: readonly string[]
  }
  /** The name of its job, by which a repository requires it among the checks of a pull request; ship when it says none. */
  readonly job?: string
  /**
   * The directories whose packages it installs besides those of the plan, from the repository's root (ci 0.6.0): the
   * projects the shipment's scenarios enter, whose code they compile (Trame's enter Poselia, which uses three.js).
   */
  readonly alsoInstalls?: readonly string[]
  /**
   * On a pull request: whether it writes in it the review of the branch (what its declarations not yet published add to
   * those published, against the lock of the branch it merges into), one comment for the project, written again at each
   * push. How it is merged is the project's strategy (std's Merging, since ci 0.13.0), which says what keeps GitHub
   * from merging it.
   */
  readonly pullRequest?: {
    readonly review: boolean
    /**
     * Read by nothing since ci 0.13.0: kept while released versions of the repository's libraries still say it; removed
     * once none does.
     */
    readonly merge?: string
  }
  /** The machine it runs on, as GitHub names its runners. */
  readonly runsOn: string
  /** The major version of Node.js it installs. */
  readonly node: number
  /**
   * What it does with artefacts of GitHub: how many days GitHub keeps what it publishes (what the workflow's artefact
   * publishes in the graph), and whether it keeps the evidence as another artefact, whatever the shipment answered, for
   * how many days. Without evidence, it keeps none.
   */
  readonly artefacts: { readonly days: number; readonly evidence?: { readonly days: number } }
  /**
   * Who the runner is in the graph, by its handle (libs/team's github-actions): what a job records, it records as
   * itself for the person who started the workflow, under a delegation of the role that signs it (D2, ci 0.10.0); the
   * person themselves when the settings name no runner.
   */
  readonly runner?: string
  /** Whether GitHub attests what a job recorded and publishes (artifact attestations): what brings it back verifies it. */
  readonly attest?: boolean
  /**
   * The stages after the first, by the name of their shipment (D2): the job that runs it, once the one before it
   * shipped; the GitHub environment it waits behind, whose reviewers approve it; the check made by hand that approval is
   * evidence of, recorded as the approver's.
   */
  readonly stages?: Readonly<Record<string, { readonly job: string; readonly environment?: string; readonly approval?: string }>>
  /**
   * Whether what it publishes is the repository's site on GitHub Pages (ci 0.12.0): the directory of what it publishes,
   * uploaded as the site's artefact and deployed, its address recorded as evidence; the job that publishes it runs in
   * the environment GitHub keeps for its pages.
   */
  readonly pages?: boolean
  /**
   * Whether the shipment it runs publishes packages on npm by trusted publishing (ci 0.16.0): the workflow's identity
   * (OpenID Connect) proves to npm which repository and which workflow publish, and npm records it as the provenance of
   * each version.
   */
  readonly packages?: boolean
}

/**
 * GitHub Actions
 * The words of a workflow file: what starts it, what it may do, its jobs, the machine of a job, its steps (an action
 * used and what it is given, a command run and where), the condition of a step; the expression that names the person
 * who started it.
 */
export const GitHubActions = standard({
  owner: "trame",
  serves: [OneWriterPerPlace],
  source: "GitHub Docs, Workflow syntax for GitHub Actions (needs, environment, permissions); Contexts reference (github.actor, steps.<id>.outputs); Expressions (always()); actions/upload-artifact and actions/download-artifact v4, outputs (artifact-url); Using artifact attestations (actions/attest v4, subject-path); REST API, Workflow runs: approvals of a run",
  url: "https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions",
  constants: {
    name: { value: "name", meaning: "The name of the workflow, or of what an action uploads" },
    on: { value: "on", meaning: "What starts the workflow" },
    manual: { value: "workflow_dispatch", meaning: "Started by hand, from GitHub" },
    push: { value: "push", meaning: "Started by a push" },
    branches: { value: "branches", meaning: "The branches a push starts it on" },
    tags: { value: "tags", meaning: "The tags a push starts it on" },
    schedule: { value: "schedule", meaning: "Started at the times a cron expression gives (UTC)" },
    cron: { value: "cron", meaning: "The cron expression of a schedule" },
    permissions: { value: "permissions", meaning: "What the workflow's token may do" },
    contents: { value: "contents", meaning: "The repository's contents" },
    read: { value: "read", meaning: "Read only" },
    jobs: { value: "jobs", meaning: "The jobs of the workflow, by their names" },
    runsOn: { value: "runs-on", meaning: "The machine a job runs on" },
    steps: { value: "steps", meaning: "The steps of a job, in order" },
    uses: { value: "uses", meaning: "The action a step uses" },
    with: { value: "with", meaning: "What the action is given" },
    run: { value: "run", meaning: "The command a step runs" },
    workingDirectory: { value: "working-directory", meaning: "Where the command of a step runs, from the repository's root" },
    when: { value: "if", meaning: "The condition a step runs on" },
    always: { value: "always()", meaning: "Whatever the steps before answered: what keeps the evidence of a shipment refused" },
    nodeVersion: { value: "node-version", meaning: "The version of Node.js setup-node installs" },
    path: { value: "path", meaning: "What upload-artifact keeps, one path a line" },
    retentionDays: { value: "retention-days", meaning: "How many days GitHub keeps what upload-artifact uploaded" },
    id: { value: "id", meaning: "The name of a step, by which a later step reads what it gives" },
    actor: { value: "${{ github.actor }}", meaning: "The person who started the workflow" },
    openExpression: { value: "${{ ", meaning: "Opens an expression, which GitHub replaces before the step runs" },
    closeExpression: { value: " }}", meaning: "Closes it" },
    outputs: { value: "outputs", meaning: "What a step gives, read as steps.<id>.outputs.<name>" },
    dot: { value: ".", meaning: "Between the parts of a context's path" },
    artifactUrl: { value: "artifact-url", meaning: "What upload-artifact (v4) gives: the address of the artefact it uploaded" },
    pullRequest: { value: "pull_request", meaning: "Started by a pull request, opened or pushed to" },
    pullRequests: { value: "pull-requests", meaning: "The pull requests and their comments, as a permission of the token" },
    write: { value: "write", meaning: "Read and write" },
    env: { value: "env", meaning: "The environment variables of a step" },
    token: { value: "${{ github.token }}", meaning: "The workflow's token, which gh reads from GH_TOKEN" },
    number: { value: "${{ github.event.pull_request.number }}", meaning: "The number of the pull request that started it" },
    needs: { value: "needs", meaning: "The job that must have succeeded before this one starts" },
    environment: { value: "environment", meaning: "The environment a job deploys to: it waits for its required reviewers" },
    actions: { value: "actions", meaning: "The workflow runs and what they hold, as a permission of the token" },
    idToken: { value: "id-token", meaning: "The token of the workflow's identity (OpenID Connect), as a permission: what signs an attestation" },
    attestations: { value: "attestations", meaning: "The attestations of the repository, as a permission of the token" },
    subjectPath: { value: "subject-path", meaning: "What actions/attest attests: one path or pattern a line" },
    pages: { value: "pages", meaning: "The repository's site on GitHub Pages, as a permission of the token: what deploys it" },
    pagesEnvironment: { value: "github-pages", meaning: "The environment GitHub keeps for the site: the job that deploys it runs there" },
    pageUrl: { value: "page_url", meaning: "What deploy-pages gives: the address of the site it deployed" },
  },
})

/**
 * The actions that publish a site
 * The actions of GitHub that upload a directory as the site's artefact and deploy it on GitHub Pages, each at the
 * major version a workflow names (ci 0.12.0).
 */
export const PagesActions = decision<{ upload: string; deploy: string }>({
  owner: "trame",
  value: { upload: "actions/upload-pages-artifact@v3", deploy: "actions/deploy-pages@v4" },
  rejected: {
    "A branch the site is pushed to (gh-pages)": "every deployment would be a commit, and the repository would hold what a build makes",
    "Pinned by the commit": "as the other actions: a later decision, when a project ships to the public",
  },
})

/**
 * The actions a workflow uses
 * The actions of GitHub that check the repository out, install Node.js, keep files and give them to a later job, and
 * attest what a job made, each at the major version a workflow names.
 */
export const PinnedActions = decision<{ checkout: string; setupNode: string; upload: string; download: string; attest: string }>({
  owner: "trame",
  value: {
    checkout: "actions/checkout@v4", setupNode: "actions/setup-node@v4", upload: "actions/upload-artifact@v4", download: "actions/download-artifact@v4",
    attest: "actions/attest@v4",
  },
  rejected: {
    "Pinned by the commit": "a moved tag could not change them, but a review reads a hash; a later decision, when a project ships to the public",
    "The latest version": "a workflow would change without the graph changing",
  },
})

/**
 * A workflow of GitHub Actions
 * The workflow that runs a shipment on GitHub: started as its settings say, its token reading the repository only; one
 * job on the machine they name, whose steps check the repository out, install Node.js, install the packages of each
 * directory of the plan, install the generation's own packages when it has its own, run what the packages ask once
 * installed, and ship with the person who started it. Shipped, what the workflow's artefact publishes in the graph is
 * uploaded as an artefact of GitHub (the deployment, on GitHub), kept as many days as the settings say, and its address
 * recorded as evidence of each artefact, attributed to that person; when the settings keep the evidence, it is uploaded
 * as a second artefact, whatever the shipment answered. It publishes and keeps nothing the graph does not name.
 */
export const GitHubWorkflow = syntax({
  owner: "trame",
  standard: GitHubActions,
  // What it writes is read back in YAML (std 0.36.0): each example must follow the grammar.
  language: YamlDocuments,
  section: "Workflow syntax: on, permissions, jobs.<job_id>.runs-on, jobs.<job_id>.steps[*].uses, with, run, working-directory, if, env",
  url: "https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions",
  constants: {
    // On a pull request: Bash lines, given GH_TOKEN, NUMBER (the pull request), LOCK (the project's lock) and MARKER.
    fetchBase: { value: "git fetch --depth=1 origin \"$GITHUB_BASE_REF\"", meaning: "Fetches the branch the pull request merges into (git-fetch; GITHUB_BASE_REF, set by Actions on a pull request)" },
    baseLock: { value: "git show \"FETCH_HEAD:./$LOCK\" > \"$LOCK\" || rm -f \"$LOCK\"", meaning: "Puts the lock of that branch in the project's, or none when it has none (git-show)" },
    toReview: { value: "> \"$RUNNER_TEMP/review.md\"", meaning: "After the words that write the review: where it is written" },
    branchLock: { value: "git checkout -- \"$LOCK\" || rm -f \"$LOCK\"", meaning: "Puts the branch's lock back, or none when it has none" },
    marked: { value: "printf '%s\\n\\n' \"$MARKER\" | cat - \"$RUNNER_TEMP/review.md\" > \"$RUNNER_TEMP/comment.md\"", meaning: "The comment: the mark of the project's review, then the review" },
    findComment: { value: "id=\"$(gh api \"repos/$GITHUB_REPOSITORY/issues/$NUMBER/comments\" --paginate --jq '[.[] | select(.body | startswith(env.MARKER))][0].id // empty')\"", meaning: "The comment of the project's review already written, by its mark (gh api; the REST API's issue comments)" },
    writeComment: { value: "if [ -n \"$id\" ]; then gh api --method PATCH \"repos/$GITHUB_REPOSITORY/issues/comments/$id\" -F \"body=@$RUNNER_TEMP/comment.md\" > /dev/null; else gh pr comment \"$NUMBER\" --body-file \"$RUNNER_TEMP/comment.md\"; fi", meaning: "Writes it again, or writes it the first time" },
    keepByHand: { value: "gh pr merge \"$NUMBER\" --disable-auto || true", meaning: "Keeps GitHub from merging it: a person merges it (gh pr merge --disable-auto)" },
    keepWhenDecided: { value: "git diff --quiet FETCH_HEAD -- \"$LOCK\" || gh pr merge \"$NUMBER\" --disable-auto || true", meaning: "Keeps GitHub from merging it when the project's lock changed: what its people decided (git-diff --quiet; a path from the project's directory, where the step runs: each project watches its own, and a copy of a lock kept elsewhere is none)" },
    tokenVariable: { value: "GH_TOKEN", meaning: "The variable gh reads its token from" },
    numberVariable: { value: "NUMBER", meaning: "The variable that holds the pull request's number" },
    lockVariable: { value: "LOCK", meaning: "The variable that holds the project's lock" },
    markerVariable: { value: "MARKER", meaning: "The variable that holds the mark of the project's review" },
    markOpen: { value: "<!-- The review of", meaning: "Opens the mark of a project's review, a comment Markdown does not show" },
    markClose: { value: "-->", meaning: "Closes it" },
    job: { value: "ship", meaning: "The name of the one job" },
    delivered: { value: "delivered", meaning: "The name of the step that uploads what the shipment ships, whose address is recorded after it" },
    space: { value: " ", meaning: "Separates the words of a command" },
    quote: { value: "\"", meaning: "Around the person's name, given to the shell as one word" },
    written: { value: "Written by trame ship from the graph, for the shipment", meaning: "What the workflow's first comment says" },
    of: { value: "of", meaning: "Between the shipment and its project, in that comment" },
    fromArtefact: { value: "From the artefact", meaning: "Opens the comment that names the nodes the file comes from (ci 0.7.0)" },
    andSettings: { value: "and its settings", meaning: "Before the decision of its settings, in that comment" },
    declaredIn: { value: "declared in", meaning: "Before the file that declares them, in that comment" },
    edit: { value: "Do not edit: change those nodes, then ship.", meaning: "The comment that says where to change it" },
    named: { value: "·", meaning: "Between the job and the shipment, in the workflow's name" },
    // D2 (ci 0.10.0): the stages after the first, the approval of one, what GitHub attests.
    separator: { value: "/", meaning: "Separates the directories of a path, in a workflow" },
    allFiles: { value: "**", meaning: "After a directory: every file under it, as the patterns of actions/attest read it" },
    passing: { value: 1, meaning: "How many days GitHub keeps the evidence a stage passes to the next, when the settings keep none" },
    approver: { value: "who=\"$(gh api \"repos/$GITHUB_REPOSITORY/actions/runs/$GITHUB_RUN_ID/approvals\" --jq '[.[] | select(.state == \"approved\")][0].user.login // empty')\"", meaning: "Who approved the job's environment, by their login on GitHub (gh api; the REST API's approvals of a workflow run)" },
    approved: { value: "test -n \"$who\"", meaning: "Fails when nobody approved it: an environment GitHub made without reviewers lets a job run unapproved" },
    approverVariable: { value: "$who", meaning: "The variable that holds who approved it" },
    deployment: { value: "deployment", meaning: "The name of the step that deploys the site, whose address is recorded after it" },
  },
  deps: { yaml: YamlDocument, npm: Npm, actions: PinnedActions, merging: Merging, kept: EvidenceArtefacts, site: PagesActions },
  write: ({
    standard: gh, job, delivered, space, quote, written, of, fromArtefact, andSettings, declaredIn, edit, named, yaml, npm, actions, merging, kept, site, deployment,
    fetchBase, baseLock, toReview, branchLock, marked, findComment, writeComment, keepByHand, keepWhenDecided,
    tokenVariable, numberVariable, lockVariable, markerVariable, markOpen, markClose, separator, approver, approved, approverVariable, passing,
    allFiles,
  }) => (plan: RunPlan, settings: WorkflowSettings): string => {
    const text = (t: string): YamlNode => ({ text: t })
    const person = quote + gh.actor + quote
    const address = quote + gh.openExpression + [gh.steps, delivered, gh.outputs, gh.artifactUrl].join(gh.dot) + gh.closeExpression + quote
    const siteAddress = quote + gh.openExpression + [gh.steps, deployment, gh.outputs, gh.pageUrl].join(gh.dot) + gh.closeExpression + quote
    // What publishes the site on GitHub Pages (ci 0.12.0): a job whose shipment publishes something.
    const publishesSite = (p: RunPlan) => !!settings.pages && p.delivers.some(Boolean)
    const step = (...entries: (readonly [string, YamlNode])[]): YamlNode => ({ map: entries })
    const run = (words: readonly string[], dir: string) => step([gh.run, text(words.join(space))], [gh.workingDirectory, text(dir)])
    // Who records (D2, ci 0.10.0): the runner, as itself, for the person who started the workflow, when the settings name
    // it and the plan says the option; that person otherwise.
    const as = (p: RunPlan, who: string): readonly string[] => (settings.runner !== undefined && p.for !== undefined ? [settings.runner, p.for, who] : [who])
    const on: (readonly [string, YamlNode])[] = [
      ...(settings.on.manual ? [[gh.manual, {}] as const] : []),
      ...(settings.on.branches || settings.on.tags ? [[gh.push, { map: [
        ...(settings.on.branches ? [[gh.branches, { list: settings.on.branches.map(text) }] as const] : []),
        ...(settings.on.tags ? [[gh.tags, { list: settings.on.tags.map(text) }] as const] : []),
      ] }] as const] : []),
      ...(settings.on.schedule ? [[gh.schedule, { list: [step([gh.cron, text(settings.on.schedule)])] }] as const] : []),
      ...(settings.on.pullRequests ? [[gh.pullRequest, { map: [[gh.branches, { list: settings.on.pullRequests.map(text) }]] }] as const] : []),
    ]
    // On a pull request: the branch it merges into, the review of the branch against its lock, written in the pull
    // request, and what keeps GitHub from merging it, as the project's settings say.
    const pr = settings.on.pullRequests ? settings.pullRequest : undefined
    const variables = { map: [
      [tokenVariable, text(gh.token)], [numberVariable, text(gh.number)], [lockVariable, text(plan.review.lock)],
      [markerVariable, text([markOpen, plan.project, markClose].join(space))],
    ] as const }
    const script = (lines: readonly string[]) => step([gh.run, { lines }], [gh.workingDirectory, text(plan.project)], [gh.env, variables])
    // What keeps GitHub from merging it: of the lines the writer offers, those the project's way of merging runs.
    const keep = pr ? merging.keeping({ always: keepByHand, whenDecided: keepWhenDecided }) : []
    const reviewed: YamlNode[] = pr ? [
      run([fetchBase], plan.project),
      ...(pr.review ? [script([baseLock, [...plan.review.command, toReview].join(space), branchLock, marked, findComment, writeComment])] : []),
      ...(keep.length ? [script(keep)] : []),
    ] : []
    const stages = plan.then ?? []
    const final = [plan, ...stages].reduce((_, p) => p)
    // The directory that holds every file a stage publishes: what a stage after it downloads them into.
    const holding = (paths: readonly string[]): string => {
      const parts = paths.map((x) => {
        const dirs = x.split(separator)
        dirs.pop()
        return dirs
      })
      const [first = []] = parts
      const common: string[] = []
      for (const [i, dir] of first.entries()) {
        if (!parts.every((q) => q[i] === dir)) break
        common.push(dir)
      }
      return common.join(separator) || gh.dot
    }
    const prepared = (p: RunPlan): YamlNode[] => [
      step([gh.uses, text(actions.checkout)]),
      step([gh.uses, text(actions.setupNode)], [gh.with, { map: [[gh.nodeVersion, { number: settings.node }]] }]),
      ...[...new Set([...p.installs, ...(settings.alsoInstalls ?? [])])].map((dir) => run([npm.install], dir)),
      ...(p.restore ? [run(p.restore, p.project)] : []),
      ...p.prepares.map((x) => run([x.run], x.dir)),
    ]
    const shipped = (p: RunPlan): YamlNode[] => [
      run([...p.command, ...as(p, person)], p.project),
      // Shipped, what the graph says this place publishes is made available as an artefact of GitHub, and its address
      // recorded as evidence of each artefact; nothing when it publishes nothing.
      // The site (ci 0.12.0): the directory of what it publishes, uploaded as the site's artefact, deployed, its address
      // recorded.
      ...[p.delivers].filter(() => publishesSite(p)).flatMap(([only, ...more]) => [
        step([gh.uses, text(site.upload)], [gh.with, { map: [
          [gh.path, text(more.length || !only ? holding(p.delivers.map((d) => d.path)) : only.path)], [gh.retentionDays, { number: settings.artefacts.days }],
        ] }]),
        step([gh.id, text(deployment)], [gh.uses, text(site.deploy)]),
        ...p.delivers.map((d) => run([...p.deployed.command, d.artifact, p.deployed.verdict, p.deployed.by, ...as(p, person), p.deployed.url, siteAddress], p.project)),
      ]),
      ...[p.delivers].filter((ds) => !publishesSite(p) && ds.some(Boolean)).flatMap((ds) => [
        step([gh.id, text(delivered)], [gh.uses, text(actions.upload)], [gh.with, { map: [
          [gh.name, text(p.shipment)], [gh.path, { lines: ds.map((d) => d.path) }], [gh.retentionDays, { number: settings.artefacts.days }],
        ] }]),
        ...ds.map((d) => run([...p.deployed.command, d.artifact, p.deployed.verdict, p.deployed.by, ...as(p, person), p.deployed.url, address], p.project)),
      ]),
      // Attested by GitHub (D2): what the job recorded and what it published, which what brings it back verifies.
      ...(settings.attest ? [step([gh.uses, text(actions.attest)], [gh.with, { map: [
        [gh.subjectPath, { lines: [[p.evidence, allFiles].join(separator), ...p.delivers.map((d) => d.path)] }],
      ] }])] : []),
      // The evidence, whatever the shipment answered, when the settings keep it, or for the stage after it, a day.
      ...[settings.artefacts.evidence?.days ?? (p === final ? undefined : passing)].filter((days) => days !== undefined)
        .map((days) => step([gh.uses, text(actions.upload)], [gh.when, text(gh.always)], [gh.with, { map: [
          [gh.name, text([p.shipment, kept.word].join(kept.joint))], [gh.path, text(p.evidence)], [gh.retentionDays, { number: days! }],
        ] }])),
    ]
    // A stage after another (D2): it receives the evidence and the files the stage before shipped, waits behind its
    // environment, records the approval as the approver's when its settings name the check, then ships.
    const received = (before: RunPlan): YamlNode[] => [
      step([gh.uses, text(actions.download)], [gh.with, { map: [[gh.name, text([before.shipment, kept.word].join(kept.joint))], [gh.path, text(before.evidence)]] }]),
      ...(before.delivers.length ? [step([gh.uses, text(actions.download)], [gh.with, { map: [
        [gh.name, text(before.shipment)], [gh.path, text(holding(before.delivers.map((d) => d.path)))],
      ] }])] : []),
    ]
    const approval = (p: RunPlan, check: string): YamlNode => step(
      [gh.run, { lines: [approver, approved, [...p.deployed.command, check, p.deployed.verdict, p.deployed.by, ...as(p, quote + approverVariable + quote)].join(space)] }],
      [gh.workingDirectory, text(p.project)],
      [gh.env, { map: [[tokenVariable, text(gh.token)]] }],
    )
    const first: YamlNode[] = [...prepared(plan), ...reviewed, ...shipped(plan)]
    const name = settings.job ?? job
    const jobs: (readonly [string, YamlNode])[] = [
      [name, { map: [
        ...(publishesSite(plan) ? [[gh.environment, text(gh.pagesEnvironment)] as const] : []),
        [gh.runsOn, text(settings.runsOn)], [gh.steps, { list: first }],
      ] }],
      ...stages.map((p, i): readonly [string, YamlNode] => {
        const [before] = [plan, ...stages].slice(i)
        const said = settings.stages?.[p.shipment]
        const needs = before === plan ? name : settings.stages?.[before.shipment]?.job ?? before.shipment
        return [said?.job ?? p.shipment, { map: [
          [gh.needs, text(needs)],
          ...[said?.environment ?? (publishesSite(p) ? gh.pagesEnvironment : undefined)].filter((e) => e !== undefined).map((e) => [gh.environment, text(e!)] as const),
          [gh.runsOn, text(settings.runsOn)],
          [gh.steps, { list: [...prepared(p), ...received(before), ...(said?.approval ? [approval(p, said.approval)] : []), ...shipped(p)] }],
        ] }]
      }),
    ]
    // What the file comes from: the artefact, the decision of its settings, the file that declares them (ci 0.7.0).
    const origin = [
      fromArtefact, plan.from.artefact, ...(plan.from.settings ? [andSettings, plan.from.settings] : []),
      ...(plan.from.declared ? [declaredIn, plan.from.declared] : []),
    ].join(space)
    const approves = stages.some((p) => settings.stages?.[p.shipment]?.approval !== undefined)
    return yaml([[written, JSON.stringify(plan.title), of, plan.project].join(space), origin, edit], { map: [
      // Named by its job when it has one: several projects' workflows run shipments of the same title.
      [gh.name, text(settings.job ? [settings.job, named, plan.title].join(space) : plan.title)],
      [gh.on, { map: on }],
      [gh.permissions, { map: [
        [gh.contents, text(gh.read)],
        ...(pr ? [[gh.pullRequests, text(gh.write)] as const] : []),
        // Who approved a stage is read from the run (D2); an attestation is signed with the workflow's identity.
        ...(approves ? [[gh.actions, text(gh.read)] as const] : []),
        // The site is deployed with the workflow's identity too (ci 0.12.0).
        ...(settings.pages ? [[gh.pages, text(gh.write)] as const] : []),
        // npm's trusted publishing is proved with it too (ci 0.16.0).
        ...(settings.attest || settings.pages || settings.packages ? [[gh.idToken, text(gh.write)] as const] : []),
        ...(settings.attest ? [[gh.attestations, text(gh.write)] as const] : []),
      ] }],
      [gh.jobs, { map: jobs }],
    ] })
  },
  examples: [
    // A library's version published on npm at each push on main, by trusted publishing (ci 0.16.0).
    {
      input: [
        {
          shipment: "OnNpm", title: "On npm", project: "libs/x", command: ["../../trame.sh", "ship", "OnNpm", "--by"], for: "--for",
          file: ".github/workflows/x-npm.yml", toRoot: "../..", installs: ["."], prepares: [], delivers: [], evidence: "libs/x/evidence",
          deployed: { command: ["../../trame.sh", "evidence"], verdict: "passed", by: "--by", url: "--url" },
          review: { command: ["../../trame.sh", "view", "review", "--format", "md"], lock: "trame.lock" },
          from: { artefact: "sdlc.NpmWorkflow", settings: "sdlc.NpmSettings" },
        },
        { on: { branches: ["main"] }, job: "x-npm", runsOn: "ubuntu-24.04", node: 24, artefacts: { days: 1 }, runner: "github-actions", packages: true },
      ],
      output: "# Written by trame ship from the graph, for the shipment \"On npm\" of libs/x\n# From the artefact sdlc.NpmWorkflow and its settings sdlc.NpmSettings\n# Do not edit: change those nodes, then ship.\nname: \"x-npm · On npm\"\non:\n  push:\n    branches:\n      - main\npermissions:\n  contents: read\n  id-token: write\njobs:\n  x-npm:\n    runs-on: ubuntu-24.04\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: 24\n      - run: npm ci\n        working-directory: \".\"\n      - run: \"../../trame.sh ship OnNpm --by github-actions --for \\\"${{ github.actor }}\\\"\"\n        working-directory: libs/x\n",
    },
    // A site published at each tag (the files it publishes in several directories), the packages restored, the file's
    // origin without its settings (ci 0.14.0).
    {
      input: [
        {
          shipment: "Site", title: "The site", project: ".", command: ["./trame.sh", "ship", "Site", "--by"],
          file: ".github/workflows/site.yml", toRoot: ".", installs: ["."], restore: ["npm", "run", "restore"], prepares: [],
          delivers: [{ artifact: "Pages", path: "site/index.html" }, { artifact: "Graphs", path: "graphs/index.html" }], evidence: "evidence",
          deployed: { command: ["./trame.sh", "evidence"], verdict: "passed", by: "--by", url: "--url" },
          review: { command: ["./trame.sh", "view", "review", "--format", "md"], lock: "trame.lock" },
          from: { artefact: "sdlc.TheSite" },
        },
        { on: { tags: ["v*"] }, runsOn: "ubuntu-24.04", node: 22, artefacts: { days: 1 }, pages: true },
      ],
      output: "# Written by trame ship from the graph, for the shipment \"The site\" of .\n# From the artefact sdlc.TheSite\n# Do not edit: change those nodes, then ship.\nname: The site\non:\n  push:\n    tags:\n      - \"v*\"\npermissions:\n  contents: read\n  pages: write\n  id-token: write\njobs:\n  ship:\n    environment: github-pages\n    runs-on: ubuntu-24.04\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: 22\n      - run: npm ci\n        working-directory: \".\"\n      - run: npm run restore\n        working-directory: \".\"\n      - run: \"./trame.sh ship Site --by \\\"${{ github.actor }}\\\"\"\n        working-directory: \".\"\n      - uses: actions/upload-pages-artifact@v3\n        with:\n          path: \".\"\n          retention-days: 1\n      - id: deployment\n        uses: actions/deploy-pages@v4\n      - run: \"./trame.sh evidence Pages passed --by \\\"${{ github.actor }}\\\" --url \\\"${{ steps.deployment.outputs.page_url }}\\\"\"\n        working-directory: \".\"\n      - run: \"./trame.sh evidence Graphs passed --by \\\"${{ github.actor }}\\\" --url \\\"${{ steps.deployment.outputs.page_url }}\\\"\"\n        working-directory: \".\"\n",
    },
    // A pull request reviewed by nobody, then three stages: the first ships no file and its settings say nothing of it,
    // the second publishes the site, the third follows the second by the job its settings name (ci 0.14.0).
    {
      input: [
        {
          shipment: "Check", title: "A check", project: "libs/x", command: ["../../trame.sh", "ship", "Check", "--by"],
          file: ".github/workflows/x-check.yml", toRoot: "../..", installs: ["."], prepares: [], delivers: [], evidence: "libs/x/evidence",
          deployed: { command: ["../../trame.sh", "evidence"], verdict: "passed", by: "--by", url: "--url" },
          review: { command: ["../../trame.sh", "view", "review", "--format", "md"], lock: "trame.lock" },
          from: { artefact: "sdlc.TheWorkflow", settings: "sdlc.TheSettings" },
          then: [
            {
              shipment: "StageOne", title: "A first stage", project: "libs/x", command: ["../../trame.sh", "ship", "StageOne", "--by"],
              file: ".github/workflows/x-check.yml", toRoot: "../..", installs: ["."], prepares: [], delivers: [], evidence: "libs/x/evidence",
              deployed: { command: ["../../trame.sh", "evidence"], verdict: "passed", by: "--by", url: "--url" },
              review: { command: ["../../trame.sh", "view", "review", "--format", "md"], lock: "trame.lock" },
              from: { artefact: "sdlc.TheWorkflow", settings: "sdlc.TheSettings" },
            },
            {
              shipment: "StageTwo", title: "A second stage", project: "libs/x", command: ["../../trame.sh", "ship", "StageTwo", "--by"],
              file: ".github/workflows/x-check.yml", toRoot: "../..", installs: ["."], prepares: [], delivers: [{ artifact: "Out", path: "libs/x/out/a.txt" }],
              evidence: "libs/x/evidence",
              deployed: { command: ["../../trame.sh", "evidence"], verdict: "passed", by: "--by", url: "--url" },
              review: { command: ["../../trame.sh", "view", "review", "--format", "md"], lock: "trame.lock" },
              from: { artefact: "sdlc.TheWorkflow", settings: "sdlc.TheSettings" },
            },
            {
              shipment: "StageThree", title: "A third stage", project: "libs/x", command: ["../../trame.sh", "ship", "StageThree", "--by"],
              file: ".github/workflows/x-check.yml", toRoot: "../..", installs: ["."], prepares: [], delivers: [], evidence: "libs/x/evidence",
              deployed: { command: ["../../trame.sh", "evidence"], verdict: "passed", by: "--by", url: "--url" },
              review: { command: ["../../trame.sh", "view", "review", "--format", "md"], lock: "trame.lock" },
              from: { artefact: "sdlc.TheWorkflow", settings: "sdlc.TheSettings" },
            },
          ],
        },
        {
          on: { pullRequests: ["main"] }, runsOn: "ubuntu-24.04", node: 22, artefacts: { days: 5 }, pullRequest: { review: false }, pages: true,
          stages: { StageTwo: { job: "two" } },
        },
      ],
      output: "# Written by trame ship from the graph, for the shipment \"A check\" of libs/x\n# From the artefact sdlc.TheWorkflow and its settings sdlc.TheSettings\n# Do not edit: change those nodes, then ship.\nname: A check\non:\n  pull_request:\n    branches:\n      - main\npermissions:\n  contents: read\n  pull-requests: write\n  pages: write\n  id-token: write\njobs:\n  ship:\n    runs-on: ubuntu-24.04\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: 22\n      - run: npm ci\n        working-directory: \".\"\n      - run: \"git fetch --depth=1 origin \\\"$GITHUB_BASE_REF\\\"\"\n        working-directory: libs/x\n      - run: |\n          git diff --quiet FETCH_HEAD -- \"$LOCK\" || gh pr merge \"$NUMBER\" --disable-auto || true\n        working-directory: libs/x\n        env:\n          GH_TOKEN: \"${{ github.token }}\"\n          NUMBER: \"${{ github.event.pull_request.number }}\"\n          LOCK: trame.lock\n          MARKER: \"<!-- The review of libs/x -->\"\n      - run: \"../../trame.sh ship Check --by \\\"${{ github.actor }}\\\"\"\n        working-directory: libs/x\n      - uses: actions/upload-artifact@v4\n        if: \"always()\"\n        with:\n          name: Check-evidence\n          path: libs/x/evidence\n          retention-days: 1\n  StageOne:\n    needs: ship\n    runs-on: ubuntu-24.04\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: 22\n      - run: npm ci\n        working-directory: \".\"\n      - uses: actions/download-artifact@v4\n        with:\n          name: Check-evidence\n          path: libs/x/evidence\n      - run: \"../../trame.sh ship StageOne --by \\\"${{ github.actor }}\\\"\"\n        working-directory: libs/x\n      - uses: actions/upload-artifact@v4\n        if: \"always()\"\n        with:\n          name: StageOne-evidence\n          path: libs/x/evidence\n          retention-days: 1\n  two:\n    needs: StageOne\n    environment: github-pages\n    runs-on: ubuntu-24.04\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: 22\n      - run: npm ci\n        working-directory: \".\"\n      - uses: actions/download-artifact@v4\n        with:\n          name: StageOne-evidence\n          path: libs/x/evidence\n      - run: \"../../trame.sh ship StageTwo --by \\\"${{ github.actor }}\\\"\"\n        working-directory: libs/x\n      - uses: actions/upload-pages-artifact@v3\n        with:\n          path: libs/x/out/a.txt\n          retention-days: 5\n      - id: deployment\n        uses: actions/deploy-pages@v4\n      - run: \"../../trame.sh evidence Out passed --by \\\"${{ github.actor }}\\\" --url \\\"${{ steps.deployment.outputs.page_url }}\\\"\"\n        working-directory: libs/x\n      - uses: actions/upload-artifact@v4\n        if: \"always()\"\n        with:\n          name: StageTwo-evidence\n          path: libs/x/evidence\n          retention-days: 1\n  StageThree:\n    needs: two\n    runs-on: ubuntu-24.04\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: 22\n      - run: npm ci\n        working-directory: \".\"\n      - uses: actions/download-artifact@v4\n        with:\n          name: StageTwo-evidence\n          path: libs/x/evidence\n      - uses: actions/download-artifact@v4\n        with:\n          name: StageTwo\n          path: libs/x/out\n      - run: \"../../trame.sh ship StageThree --by \\\"${{ github.actor }}\\\"\"\n        working-directory: libs/x\n",
    },
    {
      input: [
        {
          shipment: "Preview", title: "A preview", project: "apps/poselia", command: ["../../trame.sh", "ship", "Preview", "--by"], for: "--for",
          file: ".github/workflows/poselia-preview.yml", toRoot: "../..", installs: [".", "apps/poselia"],
          prepares: [{ dir: "apps/poselia", run: "npx playwright install --with-deps chromium" }],
          delivers: [{ artifact: "PageFile", path: "apps/poselia/dist/poselia.html" }], evidence: "apps/poselia/evidence",
          deployed: { command: ["../../trame.sh", "evidence"], verdict: "passed", by: "--by", url: "--url" },
          review: { command: ["../../trame.sh", "view", "review", "--format", "md"], lock: "trame.lock" },
          from: { artefact: "sdlc.TheFile", settings: "sdlc.TheSettings", declared: "apps/poselia/src/sdlc.ts" },
          then: [{
            shipment: "PublicVersion", title: "A public version", project: "apps/poselia", command: ["../../trame.sh", "ship", "PublicVersion", "--by"], for: "--for",
            file: ".github/workflows/poselia-preview.yml", toRoot: "../..", installs: [".", "apps/poselia"], prepares: [],
            delivers: [{ artifact: "PageFile", path: "apps/poselia/dist/poselia.html" }], evidence: "apps/poselia/evidence",
            deployed: { command: ["../../trame.sh", "evidence"], verdict: "passed", by: "--by", url: "--url" },
            review: { command: ["../../trame.sh", "view", "review", "--format", "md"], lock: "trame.lock" },
            from: { artefact: "sdlc.TheFile", settings: "sdlc.TheSettings", declared: "apps/poselia/src/sdlc.ts" },
          }],
        },
        {
          on: { manual: true, branches: ["main"] }, runsOn: "ubuntu-24.04", node: 22, artefacts: { days: 30 }, runner: "github-actions", attest: true,
          stages: { PublicVersion: { job: "public", environment: "poselia-public", approval: "ApprovedForThePublic" } },
        },
      ],
      output: "# Written by trame ship from the graph, for the shipment \"A preview\" of apps/poselia\n# From the artefact sdlc.TheFile and its settings sdlc.TheSettings declared in apps/poselia/src/sdlc.ts\n# Do not edit: change those nodes, then ship.\nname: A preview\non:\n  workflow_dispatch:\n  push:\n    branches:\n      - main\npermissions:\n  contents: read\n  actions: read\n  id-token: write\n  attestations: write\njobs:\n  ship:\n    runs-on: ubuntu-24.04\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: 22\n      - run: npm ci\n        working-directory: \".\"\n      - run: npm ci\n        working-directory: apps/poselia\n      - run: npx playwright install --with-deps chromium\n        working-directory: apps/poselia\n      - run: \"../../trame.sh ship Preview --by github-actions --for \\\"${{ github.actor }}\\\"\"\n        working-directory: apps/poselia\n      - id: delivered\n        uses: actions/upload-artifact@v4\n        with:\n          name: Preview\n          path: |\n            apps/poselia/dist/poselia.html\n          retention-days: 30\n      - run: \"../../trame.sh evidence PageFile passed --by github-actions --for \\\"${{ github.actor }}\\\" --url \\\"${{ steps.delivered.outputs.artifact-url }}\\\"\"\n        working-directory: apps/poselia\n      - uses: actions/attest@v4\n        with:\n          subject-path: |\n            apps/poselia/evidence/**\n            apps/poselia/dist/poselia.html\n      - uses: actions/upload-artifact@v4\n        if: \"always()\"\n        with:\n          name: Preview-evidence\n          path: apps/poselia/evidence\n          retention-days: 1\n  public:\n    needs: ship\n    environment: poselia-public\n    runs-on: ubuntu-24.04\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: 22\n      - run: npm ci\n        working-directory: \".\"\n      - run: npm ci\n        working-directory: apps/poselia\n      - uses: actions/download-artifact@v4\n        with:\n          name: Preview-evidence\n          path: apps/poselia/evidence\n      - uses: actions/download-artifact@v4\n        with:\n          name: Preview\n          path: apps/poselia/dist\n      - run: |\n          who=\"$(gh api \"repos/$GITHUB_REPOSITORY/actions/runs/$GITHUB_RUN_ID/approvals\" --jq '[.[] | select(.state == \"approved\")][0].user.login // empty')\"\n          test -n \"$who\"\n          ../../trame.sh evidence ApprovedForThePublic passed --by github-actions --for \"$who\"\n        working-directory: apps/poselia\n        env:\n          GH_TOKEN: \"${{ github.token }}\"\n      - run: \"../../trame.sh ship PublicVersion --by github-actions --for \\\"${{ github.actor }}\\\"\"\n        working-directory: apps/poselia\n      - id: delivered\n        uses: actions/upload-artifact@v4\n        with:\n          name: PublicVersion\n          path: |\n            apps/poselia/dist/poselia.html\n          retention-days: 30\n      - run: \"../../trame.sh evidence PageFile passed --by github-actions --for \\\"${{ github.actor }}\\\" --url \\\"${{ steps.delivered.outputs.artifact-url }}\\\"\"\n        working-directory: apps/poselia\n      - uses: actions/attest@v4\n        with:\n          subject-path: |\n            apps/poselia/evidence/**\n            apps/poselia/dist/poselia.html\n",
    },
    {
      input: [
        {
          shipment: "Preview", title: "A preview", project: "apps/poselia", command: ["../../trame.sh", "ship", "Preview", "--by"],
          file: ".github/workflows/poselia-preview.yml", toRoot: "../..", installs: [".", "std", "apps/poselia"],
          prepares: [{ dir: "std", run: "npx playwright install --with-deps chromium" }],
          delivers: [{ artifact: "PageFile", path: "apps/poselia/dist/poselia.html" }], evidence: "apps/poselia/evidence",
          deployed: { command: ["../../trame.sh", "evidence"], verdict: "passed", by: "--by", url: "--url" },
          review: { command: ["../../trame.sh", "view", "review", "--format", "md"], lock: "trame.lock" },
          from: { artefact: "sdlc.TheFile", settings: "sdlc.TheSettings", declared: "apps/poselia/src/sdlc.ts" },
        },
        { on: { manual: true, branches: ["main"] }, runsOn: "ubuntu-24.04", node: 22, artefacts: { days: 30, evidence: { days: 90 } } },
      ],
      output: [
        "# Written by trame ship from the graph, for the shipment \"A preview\" of apps/poselia",
        "# From the artefact sdlc.TheFile and its settings sdlc.TheSettings declared in apps/poselia/src/sdlc.ts",
        "# Do not edit: change those nodes, then ship.",
        "name: A preview",
        "on:",
        "  workflow_dispatch:",
        "  push:",
        "    branches:",
        "      - main",
        "permissions:",
        "  contents: read",
        "jobs:",
        "  ship:",
        "    runs-on: ubuntu-24.04",
        "    steps:",
        "      - uses: actions/checkout@v4",
        "      - uses: actions/setup-node@v4",
        "        with:",
        "          node-version: 22",
        "      - run: npm ci",
        "        working-directory: \".\"",
        "      - run: npm ci",
        "        working-directory: std",
        "      - run: npm ci",
        "        working-directory: apps/poselia",
        "      - run: npx playwright install --with-deps chromium",
        "        working-directory: std",
        "      - run: \"../../trame.sh ship Preview --by \\\"${{ github.actor }}\\\"\"",
        "        working-directory: apps/poselia",
        "      - id: delivered",
        "        uses: actions/upload-artifact@v4",
        "        with:",
        "          name: Preview",
        "          path: |",
        "            apps/poselia/dist/poselia.html",
        "          retention-days: 30",
        "      - run: \"../../trame.sh evidence PageFile passed --by \\\"${{ github.actor }}\\\" --url \\\"${{ steps.delivered.outputs.artifact-url }}\\\"\"",
        "        working-directory: apps/poselia",
        "      - uses: actions/upload-artifact@v4",
        "        if: \"always()\"",
        "        with:",
        "          name: Preview-evidence",
        "          path: apps/poselia/evidence",
        "          retention-days: 90",
        "",
      ].join("\n"),
    },
    {
      input: [
        {
          shipment: "Preview", title: "A preview", project: ".", command: ["./trame.sh", "ship", "Preview", "--by"],
          file: ".github/workflows/preview.yml", toRoot: "../..", installs: ["."], prepares: [], delivers: [], evidence: "evidence",
          deployed: { command: ["./trame.sh", "evidence"], verdict: "passed", by: "--by", url: "--url" },
          review: { command: ["./trame.sh", "view", "review", "--format", "md"], lock: "trame.lock" },
          from: { artefact: "sdlc.TheFile", settings: "sdlc.TheSettings", declared: "apps/poselia/src/sdlc.ts" },
        },
        { on: { schedule: "0 6 * * 1" }, runsOn: "ubuntu-24.04", node: 22, artefacts: { days: 30 } },
      ],
      output: [
        "# Written by trame ship from the graph, for the shipment \"A preview\" of .",
        "# From the artefact sdlc.TheFile and its settings sdlc.TheSettings declared in apps/poselia/src/sdlc.ts",
        "# Do not edit: change those nodes, then ship.",
        "name: A preview",
        "on:",
        "  schedule:",
        "    - cron: \"0 6 * * 1\"",
        "permissions:",
        "  contents: read",
        "jobs:",
        "  ship:",
        "    runs-on: ubuntu-24.04",
        "    steps:",
        "      - uses: actions/checkout@v4",
        "      - uses: actions/setup-node@v4",
        "        with:",
        "          node-version: 22",
        "      - run: npm ci",
        "        working-directory: \".\"",
        "      - run: \"./trame.sh ship Preview --by \\\"${{ github.actor }}\\\"\"",
        "        working-directory: \".\"",
        "",
      ].join("\n"),
    },
    {
      input: [
        {
          shipment: "IntoMain", title: "Into the main branch", project: "apps/poselia", command: ["../../trame.sh", "ship", "IntoMain", "--by"],
          file: ".github/workflows/poselia-merge.yml", toRoot: "../..", installs: [".", "apps/poselia"], prepares: [], delivers: [],
          evidence: "apps/poselia/evidence",
          deployed: { command: ["../../trame.sh", "evidence"], verdict: "passed", by: "--by", url: "--url" },
          review: { command: ["../../trame.sh", "view", "review", "--format", "md"], lock: "trame.lock" },
          from: { artefact: "sdlc.TheFile", settings: "sdlc.TheSettings", declared: "apps/poselia/src/sdlc.ts" },
        },
        {
          on: { pullRequests: ["main"] }, job: "poselia", alsoInstalls: ["libs/geometry", "apps/poselia"], runsOn: "ubuntu-24.04", node: 22, artefacts: { days: 30 },
          pullRequest: { review: true },
        },
      ],
      output: [
        "# Written by trame ship from the graph, for the shipment \"Into the main branch\" of apps/poselia",
        "# From the artefact sdlc.TheFile and its settings sdlc.TheSettings declared in apps/poselia/src/sdlc.ts",
        "# Do not edit: change those nodes, then ship.",
        "name: \"poselia \u00b7 Into the main branch\"",
        "on:",
        "  pull_request:",
        "    branches:",
        "      - main",
        "permissions:",
        "  contents: read",
        "  pull-requests: write",
        "jobs:",
        "  poselia:",
        "    runs-on: ubuntu-24.04",
        "    steps:",
        "      - uses: actions/checkout@v4",
        "      - uses: actions/setup-node@v4",
        "        with:",
        "          node-version: 22",
        "      - run: npm ci",
        "        working-directory: \".\"",
        "      - run: npm ci",
        "        working-directory: apps/poselia",
        "      - run: npm ci",
        "        working-directory: libs/geometry",
        "      - run: \"git fetch --depth=1 origin \\\"$GITHUB_BASE_REF\\\"\"",
        "        working-directory: apps/poselia",
        "      - run: |",
        "          git show \"FETCH_HEAD:./$LOCK\" > \"$LOCK\" || rm -f \"$LOCK\"",
        "          ../../trame.sh view review --format md > \"$RUNNER_TEMP/review.md\"",
        "          git checkout -- \"$LOCK\" || rm -f \"$LOCK\"",
        "          printf '%s\\n\\n' \"$MARKER\" | cat - \"$RUNNER_TEMP/review.md\" > \"$RUNNER_TEMP/comment.md\"",
        "          id=\"$(gh api \"repos/$GITHUB_REPOSITORY/issues/$NUMBER/comments\" --paginate --jq '[.[] | select(.body | startswith(env.MARKER))][0].id // empty')\"",
        "          if [ -n \"$id\" ]; then gh api --method PATCH \"repos/$GITHUB_REPOSITORY/issues/comments/$id\" -F \"body=@$RUNNER_TEMP/comment.md\" > /dev/null; else gh pr comment \"$NUMBER\" --body-file \"$RUNNER_TEMP/comment.md\"; fi",
        "        working-directory: apps/poselia",
        "        env:",
        "          GH_TOKEN: \"${{ github.token }}\"",
        "          NUMBER: \"${{ github.event.pull_request.number }}\"",
        "          LOCK: trame.lock",
        "          MARKER: \"<!-- The review of apps/poselia -->\"",
        "      - run: |",
        "          git diff --quiet FETCH_HEAD -- \"$LOCK\" || gh pr merge \"$NUMBER\" --disable-auto || true",
        "        working-directory: apps/poselia",
        "        env:",
        "          GH_TOKEN: \"${{ github.token }}\"",
        "          NUMBER: \"${{ github.event.pull_request.number }}\"",
        "          LOCK: trame.lock",
        "          MARKER: \"<!-- The review of apps/poselia -->\"",
        "      - run: \"../../trame.sh ship IntoMain --by \\\"${{ github.actor }}\\\"\"",
        "        working-directory: apps/poselia",
        "",
      ].join("\n"),
    },
    {
      input: [
        {
          shipment: "SiteOnPages", title: "The site", project: ".", command: ["./trame.sh", "ship", "SiteOnPages", "--by"], for: "--for",
          file: ".github/workflows/trame-site.yml", toRoot: ".", installs: [".", "std"], prepares: [],
          delivers: [{ artifact: "TheSite", path: "site" }], evidence: "evidence",
          deployed: { command: ["./trame.sh", "evidence"], verdict: "passed", by: "--by", url: "--url" },
          review: { command: ["./trame.sh", "view", "review", "--format", "md"], lock: "trame.lock" },
          from: { artefact: "sdlc.TheSite", settings: "sdlc.SiteOnGitHub", declared: "src/sdlc.ts" },
        },
        { on: { manual: true, branches: ["main"] }, runsOn: "ubuntu-24.04", node: 22, artefacts: { days: 1 }, runner: "github-actions", alsoInstalls: ["apps/poselia"], pages: true },
      ],
      output: "# Written by trame ship from the graph, for the shipment \"The site\" of .\n# From the artefact sdlc.TheSite and its settings sdlc.SiteOnGitHub declared in src/sdlc.ts\n# Do not edit: change those nodes, then ship.\nname: The site\non:\n  workflow_dispatch:\n  push:\n    branches:\n      - main\npermissions:\n  contents: read\n  pages: write\n  id-token: write\njobs:\n  ship:\n    environment: github-pages\n    runs-on: ubuntu-24.04\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: 22\n      - run: npm ci\n        working-directory: \".\"\n      - run: npm ci\n        working-directory: std\n      - run: npm ci\n        working-directory: apps/poselia\n      - run: \"./trame.sh ship SiteOnPages --by github-actions --for \\\"${{ github.actor }}\\\"\"\n        working-directory: \".\"\n      - uses: actions/upload-pages-artifact@v3\n        with:\n          path: site\n          retention-days: 1\n      - id: deployment\n        uses: actions/deploy-pages@v4\n      - run: \"./trame.sh evidence TheSite passed --by github-actions --for \\\"${{ github.actor }}\\\" --url \\\"${{ steps.deployment.outputs.page_url }}\\\"\"\n        working-directory: \".\"\n",
    },
  ],
})
