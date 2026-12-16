# Snapshot

*The exact state expected on 16 December 2026, without history: the values in force, without the amendments that produced them.*

## Continuous integration · GitHub Actions

### GitHub Actions

Standard · `GitHubActions`

- Maintained by: trame
- Source: GitHub Docs, Workflow syntax for GitHub Actions (needs, environment, permissions); Contexts reference (github.actor, steps.<id>.outputs); Expressions (always()); actions/upload-artifact and actions/download-artifact v4, outputs (artifact-url); Using artifact attestations (actions/attest v4, subject-path); REST API, Workflow runs: approvals of a run
- Address: https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions
- Constants: { name: { value: name, meaning: The name of the workflow, or of what an action uploads }, on: { value: on, meaning: What starts the workflow }, manual: { value: workflow_dispatch, meaning: Started by hand, from GitHub }, push: { value: push, meaning: Started by a push }, branches: { value: branches, meaning: The branches a push starts it on }, tags: { value: tags, meaning: The tags a push starts it on }, schedule: { value: schedule, meaning: Started at the times a cron expression gives (UTC) }, cron: { value: cron, meaning: The cron expression of a schedule }, permissions: { value: permissions, meaning: What the workflow's token may do }, contents: { value: contents, meaning: The repository's contents }, read: { value: read, meaning: Read only }, jobs: { value: jobs, meaning: The jobs of the workflow, by their names }, runsOn: { value: runs-on, meaning: The machine a job runs on }, steps: { value: steps, meaning: The steps of a job, in order }, uses: { value: uses, meaning: The action a step uses }, with: { value: with, meaning: What the action is given }, run: { value: run, meaning: The command a step runs }, workingDirectory: { value: working-directory, meaning: Where the command of a step runs, from the repository's root }, when: { value: if, meaning: The condition a step runs on }, always: { value: always(), meaning: Whatever the steps before answered: what keeps the evidence of a shipment refused }, nodeVersion: { value: node-version, meaning: The version of Node.js setup-node installs }, path: { value: path, meaning: What upload-artifact keeps, one path a line }, retentionDays: { value: retention-days, meaning: How many days GitHub keeps what upload-artifact uploaded }, id: { value: id, meaning: The name of a step, by which a later step reads what it gives }, actor: { value: ${{ github.actor }}, meaning: The person who started the workflow }, openExpression: { value: ${{ , meaning: Opens an expression, which GitHub replaces before the step runs }, closeExpression: { value:  }}, meaning: Closes it }, outputs: { value: outputs, meaning: What a step gives, read as steps.<id>.outputs.<name> }, dot: { value: ., meaning: Between the parts of a context's path }, artifactUrl: { value: artifact-url, meaning: What upload-artifact (v4) gives: the address of the artefact it uploaded }, pullRequest: { value: pull_request, meaning: Started by a pull request, opened or pushed to }, pullRequests: { value: pull-requests, meaning: The pull requests and their comments, as a permission of the token }, write: { value: write, meaning: Read and write }, env: { value: env, meaning: The environment variables of a step }, token: { value: ${{ github.token }}, meaning: The workflow's token, which gh reads from GH_TOKEN }, number: { value: ${{ github.event.pull_request.number }}, meaning: The number of the pull request that started it }, needs: { value: needs, meaning: The job that must have succeeded before this one starts }, environment: { value: environment, meaning: The environment a job deploys to: it waits for its required reviewers }, actions: { value: actions, meaning: The workflow runs and what they hold, as a permission of the token }, idToken: { value: id-token, meaning: The token of the workflow's identity (OpenID Connect), as a permission: what signs an attestation }, attestations: { value: attestations, meaning: The attestations of the repository, as a permission of the token }, subjectPath: { value: subject-path, meaning: What actions/attest attests: one path or pattern a line }, pages: { value: pages, meaning: The repository's site on GitHub Pages, as a permission of the token: what deploys it }, pagesEnvironment: { value: github-pages, meaning: The environment GitHub keeps for the site: the job that deploys it runs there }, pageUrl: { value: page_url, meaning: What deploy-pages gives: the address of the site it deployed } }
- Serves: Each place is a writer

### A workflow of GitHub Actions

Syntax element · `GitHubWorkflow` · **held**

- Owner: trame
- Section: Workflow syntax: on, permissions, jobs.<job_id>.runs-on, jobs.<job_id>.steps[*].uses, with, run, working-directory, if, env
- Address: https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions
- Marks: { fetchBase: { value: git fetch --depth=1 origin "$GITHUB_BASE_REF", meaning: Fetches the branch the pull request merges into (git-fetch; GITHUB_BASE_REF, set by Actions on a pull request) }, baseLock: { value: git show "FETCH_HEAD:./$LOCK" > "$LOCK" || rm -f "$LOCK", meaning: Puts the lock of that branch in the project's, or none when it has none (git-show) }, toReview: { value: > "$RUNNER_TEMP/review.md", meaning: After the words that write the review: where it is written }, branchLock: { value: git checkout -- "$LOCK" || rm -f "$LOCK", meaning: Puts the branch's lock back, or none when it has none }, marked: { value: printf '%s\n\n' "$MARKER" | cat - "$RUNNER_TEMP/review.md" > "$RUNNER_TEMP/comment.md", meaning: The comment: the mark of the project's review, then the review }, findComment: { value: id="$(gh api "repos/$GITHUB_REPOSITORY/issues/$NUMBER/comments" --paginate --jq '[.[] | select(.body | startswith(env.MARKER))][0].id // empty')", meaning: The comment of the project's review already written, by its mark (gh api; the REST API's issue comments) }, writeComment: { value: if [ -n "$id" ]; then gh api --method PATCH "repos/$GITHUB_REPOSITORY/issues/comments/$id" -F "body=@$RUNNER_TEMP/comment.md" > /dev/null; else gh pr comment "$NUMBER" --body-file "$RUNNER_TEMP/comment.md"; fi, meaning: Writes it again, or writes it the first time }, keepByHand: { value: gh pr merge "$NUMBER" --disable-auto || true, meaning: Keeps GitHub from merging it: a person merges it (gh pr merge --disable-auto) }, keepWhenDecided: { value: git diff --quiet FETCH_HEAD -- "$LOCK" || gh pr merge "$NUMBER" --disable-auto || true, meaning: Keeps GitHub from merging it when the project's lock changed: what its people decided (git-diff --quiet; a path from the project's directory, where the step runs: each project watches its own, and a copy of a lock kept elsewhere is none) }, tokenVariable: { value: GH_TOKEN, meaning: The variable gh reads its token from }, numberVariable: { value: NUMBER, meaning: The variable that holds the pull request's number }, lockVariable: { value: LOCK, meaning: The variable that holds the project's lock }, markerVariable: { value: MARKER, meaning: The variable that holds the mark of the project's review }, markOpen: { value: <!-- The review of, meaning: Opens the mark of a project's review, a comment Markdown does not show }, markClose: { value: -->, meaning: Closes it }, job: { value: ship, meaning: The name of the one job }, delivered: { value: delivered, meaning: The name of the step that uploads what the shipment ships, whose address is recorded after it }, space: { value:  , meaning: Separates the words of a command }, quote: { value: ", meaning: Around the person's name, given to the shell as one word }, written: { value: Written by trame ship from the graph, for the shipment, meaning: What the workflow's first comment says }, of: { value: of, meaning: Between the shipment and its project, in that comment }, fromArtefact: { value: From the artefact, meaning: Opens the comment that names the nodes the file comes from (ci 0.7.0) }, andSettings: { value: and its settings, meaning: Before the decision of its settings, in that comment }, declaredIn: { value: declared in, meaning: Before the file that declares them, in that comment }, edit: { value: Do not edit: change those nodes, then ship., meaning: The comment that says where to change it }, named: { value: ·, meaning: Between the job and the shipment, in the workflow's name }, separator: { value: /, meaning: Separates the directories of a path, in a workflow }, allFiles: { value: **, meaning: After a directory: every file under it, as the patterns of actions/attest read it }, passing: { value: 1, meaning: How many days GitHub keeps the evidence a stage passes to the next, when the settings keep none }, approver: { value: who="$(gh api "repos/$GITHUB_REPOSITORY/actions/runs/$GITHUB_RUN_ID/approvals" --jq '[.[] | select(.state == "approved")][0].user.login // empty')", meaning: Who approved the job's environment, by their login on GitHub (gh api; the REST API's approvals of a workflow run) }, approved: { value: test -n "$who", meaning: Fails when nobody approved it: an environment GitHub made without reviewers lets a job run unapproved }, approverVariable: { value: $who, meaning: The variable that holds who approved it }, deployment: { value: deployment, meaning: The name of the step that deploys the site, whose address is recorded after it } }
- Parameters: { standard: github.GitHubActions, yaml: yaml.YamlDocument, npm: npm.Npm, actions: github.PinnedActions, merging: std/repository.Merging, kept: std/repository.EvidenceArtefacts, site: github.PagesActions }
- Examples: { input: { shipment: OnNpm, title: On npm, project: libs/x, command: ../../trame.sh, ship, OnNpm, --by, for: --for, file: .github/workflows/x-npm.yml, toRoot: ../.., installs: ., prepares: , delivers: , evidence: libs/x/evidence, deployed: { command: ../../trame.sh, evidence, verdict: passed, by: --by, url: --url }, review: { command: ../../trame.sh, view, review, --format, md, lock: trame.lock }, from: { artefact: sdlc.NpmWorkflow, settings: sdlc.NpmSettings } }, { on: { branches: main }, job: x-npm, runsOn: ubuntu-24.04, node: 24, artefacts: { days: 1 }, runner: github-actions, packages: true }, output: # Written by trame ship from the graph, for the shipment "On npm" of libs/x
# From the artefact sdlc.NpmWorkflow and its settings sdlc.NpmSettings
# Do not edit: change those nodes, then ship.
name: "x-npm · On npm"
on:
  push:
    branches:
      - main
permissions:
  contents: read
  id-token: write
jobs:
  x-npm:
    runs-on: ubuntu-24.04
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 24
      - run: npm ci
        working-directory: "."
      - run: "../../trame.sh ship OnNpm --by github-actions --for \"${{ github.actor }}\""
        working-directory: libs/x
 }, { input: { shipment: Site, title: The site, project: ., command: ./trame.sh, ship, Site, --by, file: .github/workflows/site.yml, toRoot: ., installs: ., restore: npm, run, restore, prepares: , delivers: { artifact: Pages, path: site/index.html }, { artifact: Graphs, path: graphs/index.html }, evidence: evidence, deployed: { command: ./trame.sh, evidence, verdict: passed, by: --by, url: --url }, review: { command: ./trame.sh, view, review, --format, md, lock: trame.lock }, from: { artefact: sdlc.TheSite } }, { on: { tags: v* }, runsOn: ubuntu-24.04, node: 22, artefacts: { days: 1 }, pages: true }, output: # Written by trame ship from the graph, for the shipment "The site" of .
# From the artefact sdlc.TheSite
# Do not edit: change those nodes, then ship.
name: The site
on:
  push:
    tags:
      - "v*"
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  ship:
    environment: github-pages
    runs-on: ubuntu-24.04
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm ci
        working-directory: "."
      - run: npm run restore
        working-directory: "."
      - run: "./trame.sh ship Site --by \"${{ github.actor }}\""
        working-directory: "."
      - uses: actions/upload-pages-artifact@v3
        with:
          path: "."
          retention-days: 1
      - id: deployment
        uses: actions/deploy-pages@v4
      - run: "./trame.sh evidence Pages passed --by \"${{ github.actor }}\" --url \"${{ steps.deployment.outputs.page_url }}\""
        working-directory: "."
      - run: "./trame.sh evidence Graphs passed --by \"${{ github.actor }}\" --url \"${{ steps.deployment.outputs.page_url }}\""
        working-directory: "."
 }, { input: { shipment: Check, title: A check, project: libs/x, command: ../../trame.sh, ship, Check, --by, file: .github/workflows/x-check.yml, toRoot: ../.., installs: ., prepares: , delivers: , evidence: libs/x/evidence, deployed: { command: ../../trame.sh, evidence, verdict: passed, by: --by, url: --url }, review: { command: ../../trame.sh, view, review, --format, md, lock: trame.lock }, from: { artefact: sdlc.TheWorkflow, settings: sdlc.TheSettings }, then: { shipment: StageOne, title: A first stage, project: libs/x, command: ../../trame.sh, ship, StageOne, --by, file: .github/workflows/x-check.yml, toRoot: ../.., installs: ., prepares: , delivers: , evidence: libs/x/evidence, deployed: { command: ../../trame.sh, evidence, verdict: passed, by: --by, url: --url }, review: { command: ../../trame.sh, view, review, --format, md, lock: trame.lock }, from: { artefact: sdlc.TheWorkflow, settings: sdlc.TheSettings } }, { shipment: StageTwo, title: A second stage, project: libs/x, command: ../../trame.sh, ship, StageTwo, --by, file: .github/workflows/x-check.yml, toRoot: ../.., installs: ., prepares: , delivers: { artifact: Out, path: libs/x/out/a.txt }, evidence: libs/x/evidence, deployed: { command: ../../trame.sh, evidence, verdict: passed, by: --by, url: --url }, review: { command: ../../trame.sh, view, review, --format, md, lock: trame.lock }, from: { artefact: sdlc.TheWorkflow, settings: sdlc.TheSettings } }, { shipment: StageThree, title: A third stage, project: libs/x, command: ../../trame.sh, ship, StageThree, --by, file: .github/workflows/x-check.yml, toRoot: ../.., installs: ., prepares: , delivers: , evidence: libs/x/evidence, deployed: { command: ../../trame.sh, evidence, verdict: passed, by: --by, url: --url }, review: { command: ../../trame.sh, view, review, --format, md, lock: trame.lock }, from: { artefact: sdlc.TheWorkflow, settings: sdlc.TheSettings } } }, { on: { pullRequests: main }, runsOn: ubuntu-24.04, node: 22, artefacts: { days: 5 }, pullRequest: { review: false }, pages: true, stages: { StageTwo: { job: two } } }, output: # Written by trame ship from the graph, for the shipment "A check" of libs/x
# From the artefact sdlc.TheWorkflow and its settings sdlc.TheSettings
# Do not edit: change those nodes, then ship.
name: A check
on:
  pull_request:
    branches:
      - main
permissions:
  contents: read
  pull-requests: write
  pages: write
  id-token: write
jobs:
  ship:
    runs-on: ubuntu-24.04
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm ci
        working-directory: "."
      - run: "git fetch --depth=1 origin \"$GITHUB_BASE_REF\""
        working-directory: libs/x
      - run: |
          git diff --quiet FETCH_HEAD -- "$LOCK" || gh pr merge "$NUMBER" --disable-auto || true
        working-directory: libs/x
        env:
          GH_TOKEN: "${{ github.token }}"
          NUMBER: "${{ github.event.pull_request.number }}"
          LOCK: trame.lock
          MARKER: "<!-- The review of libs/x -->"
      - run: "../../trame.sh ship Check --by \"${{ github.actor }}\""
        working-directory: libs/x
      - uses: actions/upload-artifact@v4
        if: "always()"
        with:
          name: Check-evidence
          path: libs/x/evidence
          retention-days: 1
  StageOne:
    needs: ship
    runs-on: ubuntu-24.04
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm ci
        working-directory: "."
      - uses: actions/download-artifact@v4
        with:
          name: Check-evidence
          path: libs/x/evidence
      - run: "../../trame.sh ship StageOne --by \"${{ github.actor }}\""
        working-directory: libs/x
      - uses: actions/upload-artifact@v4
        if: "always()"
        with:
          name: StageOne-evidence
          path: libs/x/evidence
          retention-days: 1
  two:
    needs: StageOne
    environment: github-pages
    runs-on: ubuntu-24.04
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm ci
        working-directory: "."
      - uses: actions/download-artifact@v4
        with:
          name: StageOne-evidence
          path: libs/x/evidence
      - run: "../../trame.sh ship StageTwo --by \"${{ github.actor }}\""
        working-directory: libs/x
      - uses: actions/upload-pages-artifact@v3
        with:
          path: libs/x/out/a.txt
          retention-days: 5
      - id: deployment
        uses: actions/deploy-pages@v4
      - run: "../../trame.sh evidence Out passed --by \"${{ github.actor }}\" --url \"${{ steps.deployment.outputs.page_url }}\""
        working-directory: libs/x
      - uses: actions/upload-artifact@v4
        if: "always()"
        with:
          name: StageTwo-evidence
          path: libs/x/evidence
          retention-days: 1
  StageThree:
    needs: two
    runs-on: ubuntu-24.04
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm ci
        working-directory: "."
      - uses: actions/download-artifact@v4
        with:
          name: StageTwo-evidence
          path: libs/x/evidence
      - uses: actions/download-artifact@v4
        with:
          name: StageTwo
          path: libs/x/out
      - run: "../../trame.sh ship StageThree --by \"${{ github.actor }}\""
        working-directory: libs/x
 }, { input: { shipment: Preview, title: A preview, project: apps/poselia, command: ../../trame.sh, ship, Preview, --by, for: --for, file: .github/workflows/poselia-preview.yml, toRoot: ../.., installs: ., apps/poselia, prepares: { dir: apps/poselia, run: npx playwright install --with-deps chromium }, delivers: { artifact: PageFile, path: apps/poselia/dist/poselia.html }, evidence: apps/poselia/evidence, deployed: { command: ../../trame.sh, evidence, verdict: passed, by: --by, url: --url }, review: { command: ../../trame.sh, view, review, --format, md, lock: trame.lock }, from: { artefact: sdlc.TheFile, settings: sdlc.TheSettings, declared: apps/poselia/src/sdlc.ts }, then: { shipment: PublicVersion, title: A public version, project: apps/poselia, command: ../../trame.sh, ship, PublicVersion, --by, for: --for, file: .github/workflows/poselia-preview.yml, toRoot: ../.., installs: ., apps/poselia, prepares: , delivers: { artifact: PageFile, path: apps/poselia/dist/poselia.html }, evidence: apps/poselia/evidence, deployed: { command: ../../trame.sh, evidence, verdict: passed, by: --by, url: --url }, review: { command: ../../trame.sh, view, review, --format, md, lock: trame.lock }, from: { artefact: sdlc.TheFile, settings: sdlc.TheSettings, declared: apps/poselia/src/sdlc.ts } } }, { on: { manual: true, branches: main }, runsOn: ubuntu-24.04, node: 22, artefacts: { days: 30 }, runner: github-actions, attest: true, stages: { PublicVersion: { job: public, environment: poselia-public, approval: ApprovedForThePublic } } }, output: # Written by trame ship from the graph, for the shipment "A preview" of apps/poselia
# From the artefact sdlc.TheFile and its settings sdlc.TheSettings declared in apps/poselia/src/sdlc.ts
# Do not edit: change those nodes, then ship.
name: A preview
on:
  workflow_dispatch:
  push:
    branches:
      - main
permissions:
  contents: read
  actions: read
  id-token: write
  attestations: write
jobs:
  ship:
    runs-on: ubuntu-24.04
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm ci
        working-directory: "."
      - run: npm ci
        working-directory: apps/poselia
      - run: npx playwright install --with-deps chromium
        working-directory: apps/poselia
      - run: "../../trame.sh ship Preview --by github-actions --for \"${{ github.actor }}\""
        working-directory: apps/poselia
      - id: delivered
        uses: actions/upload-artifact@v4
        with:
          name: Preview
          path: |
            apps/poselia/dist/poselia.html
          retention-days: 30
      - run: "../../trame.sh evidence PageFile passed --by github-actions --for \"${{ github.actor }}\" --url \"${{ steps.delivered.outputs.artifact-url }}\""
        working-directory: apps/poselia
      - uses: actions/attest@v4
        with:
          subject-path: |
            apps/poselia/evidence/**
            apps/poselia/dist/poselia.html
      - uses: actions/upload-artifact@v4
        if: "always()"
        with:
          name: Preview-evidence
          path: apps/poselia/evidence
          retention-days: 1
  public:
    needs: ship
    environment: poselia-public
    runs-on: ubuntu-24.04
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm ci
        working-directory: "."
      - run: npm ci
        working-directory: apps/poselia
      - uses: actions/download-artifact@v4
        with:
          name: Preview-evidence
          path: apps/poselia/evidence
      - uses: actions/download-artifact@v4
        with:
          name: Preview
          path: apps/poselia/dist
      - run: |
          who="$(gh api "repos/$GITHUB_REPOSITORY/actions/runs/$GITHUB_RUN_ID/approvals" --jq '[.[] | select(.state == "approved")][0].user.login // empty')"
          test -n "$who"
          ../../trame.sh evidence ApprovedForThePublic passed --by github-actions --for "$who"
        working-directory: apps/poselia
        env:
          GH_TOKEN: "${{ github.token }}"
      - run: "../../trame.sh ship PublicVersion --by github-actions --for \"${{ github.actor }}\""
        working-directory: apps/poselia
      - id: delivered
        uses: actions/upload-artifact@v4
        with:
          name: PublicVersion
          path: |
            apps/poselia/dist/poselia.html
          retention-days: 30
      - run: "../../trame.sh evidence PageFile passed --by github-actions --for \"${{ github.actor }}\" --url \"${{ steps.delivered.outputs.artifact-url }}\""
        working-directory: apps/poselia
      - uses: actions/attest@v4
        with:
          subject-path: |
            apps/poselia/evidence/**
            apps/poselia/dist/poselia.html
 }, { input: { shipment: Preview, title: A preview, project: apps/poselia, command: ../../trame.sh, ship, Preview, --by, file: .github/workflows/poselia-preview.yml, toRoot: ../.., installs: ., std, apps/poselia, prepares: { dir: std, run: npx playwright install --with-deps chromium }, delivers: { artifact: PageFile, path: apps/poselia/dist/poselia.html }, evidence: apps/poselia/evidence, deployed: { command: ../../trame.sh, evidence, verdict: passed, by: --by, url: --url }, review: { command: ../../trame.sh, view, review, --format, md, lock: trame.lock }, from: { artefact: sdlc.TheFile, settings: sdlc.TheSettings, declared: apps/poselia/src/sdlc.ts } }, { on: { manual: true, branches: main }, runsOn: ubuntu-24.04, node: 22, artefacts: { days: 30, evidence: { days: 90 } } }, output: # Written by trame ship from the graph, for the shipment "A preview" of apps/poselia
# From the artefact sdlc.TheFile and its settings sdlc.TheSettings declared in apps/poselia/src/sdlc.ts
# Do not edit: change those nodes, then ship.
name: A preview
on:
  workflow_dispatch:
  push:
    branches:
      - main
permissions:
  contents: read
jobs:
  ship:
    runs-on: ubuntu-24.04
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm ci
        working-directory: "."
      - run: npm ci
        working-directory: std
      - run: npm ci
        working-directory: apps/poselia
      - run: npx playwright install --with-deps chromium
        working-directory: std
      - run: "../../trame.sh ship Preview --by \"${{ github.actor }}\""
        working-directory: apps/poselia
      - id: delivered
        uses: actions/upload-artifact@v4
        with:
          name: Preview
          path: |
            apps/poselia/dist/poselia.html
          retention-days: 30
      - run: "../../trame.sh evidence PageFile passed --by \"${{ github.actor }}\" --url \"${{ steps.delivered.outputs.artifact-url }}\""
        working-directory: apps/poselia
      - uses: actions/upload-artifact@v4
        if: "always()"
        with:
          name: Preview-evidence
          path: apps/poselia/evidence
          retention-days: 90
 }, { input: { shipment: Preview, title: A preview, project: ., command: ./trame.sh, ship, Preview, --by, file: .github/workflows/preview.yml, toRoot: ../.., installs: ., prepares: , delivers: , evidence: evidence, deployed: { command: ./trame.sh, evidence, verdict: passed, by: --by, url: --url }, review: { command: ./trame.sh, view, review, --format, md, lock: trame.lock }, from: { artefact: sdlc.TheFile, settings: sdlc.TheSettings, declared: apps/poselia/src/sdlc.ts } }, { on: { schedule: 0 6 * * 1 }, runsOn: ubuntu-24.04, node: 22, artefacts: { days: 30 } }, output: # Written by trame ship from the graph, for the shipment "A preview" of .
# From the artefact sdlc.TheFile and its settings sdlc.TheSettings declared in apps/poselia/src/sdlc.ts
# Do not edit: change those nodes, then ship.
name: A preview
on:
  schedule:
    - cron: "0 6 * * 1"
permissions:
  contents: read
jobs:
  ship:
    runs-on: ubuntu-24.04
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm ci
        working-directory: "."
      - run: "./trame.sh ship Preview --by \"${{ github.actor }}\""
        working-directory: "."
 }, { input: { shipment: IntoMain, title: Into the main branch, project: apps/poselia, command: ../../trame.sh, ship, IntoMain, --by, file: .github/workflows/poselia-merge.yml, toRoot: ../.., installs: ., apps/poselia, prepares: , delivers: , evidence: apps/poselia/evidence, deployed: { command: ../../trame.sh, evidence, verdict: passed, by: --by, url: --url }, review: { command: ../../trame.sh, view, review, --format, md, lock: trame.lock }, from: { artefact: sdlc.TheFile, settings: sdlc.TheSettings, declared: apps/poselia/src/sdlc.ts } }, { on: { pullRequests: main }, job: poselia, alsoInstalls: libs/geometry, apps/poselia, runsOn: ubuntu-24.04, node: 22, artefacts: { days: 30 }, pullRequest: { review: true } }, output: # Written by trame ship from the graph, for the shipment "Into the main branch" of apps/poselia
# From the artefact sdlc.TheFile and its settings sdlc.TheSettings declared in apps/poselia/src/sdlc.ts
# Do not edit: change those nodes, then ship.
name: "poselia · Into the main branch"
on:
  pull_request:
    branches:
      - main
permissions:
  contents: read
  pull-requests: write
jobs:
  poselia:
    runs-on: ubuntu-24.04
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm ci
        working-directory: "."
      - run: npm ci
        working-directory: apps/poselia
      - run: npm ci
        working-directory: libs/geometry
      - run: "git fetch --depth=1 origin \"$GITHUB_BASE_REF\""
        working-directory: apps/poselia
      - run: |
          git show "FETCH_HEAD:./$LOCK" > "$LOCK" || rm -f "$LOCK"
          ../../trame.sh view review --format md > "$RUNNER_TEMP/review.md"
          git checkout -- "$LOCK" || rm -f "$LOCK"
          printf '%s\n\n' "$MARKER" | cat - "$RUNNER_TEMP/review.md" > "$RUNNER_TEMP/comment.md"
          id="$(gh api "repos/$GITHUB_REPOSITORY/issues/$NUMBER/comments" --paginate --jq '[.[] | select(.body | startswith(env.MARKER))][0].id // empty')"
          if [ -n "$id" ]; then gh api --method PATCH "repos/$GITHUB_REPOSITORY/issues/comments/$id" -F "body=@$RUNNER_TEMP/comment.md" > /dev/null; else gh pr comment "$NUMBER" --body-file "$RUNNER_TEMP/comment.md"; fi
        working-directory: apps/poselia
        env:
          GH_TOKEN: "${{ github.token }}"
          NUMBER: "${{ github.event.pull_request.number }}"
          LOCK: trame.lock
          MARKER: "<!-- The review of apps/poselia -->"
      - run: |
          git diff --quiet FETCH_HEAD -- "$LOCK" || gh pr merge "$NUMBER" --disable-auto || true
        working-directory: apps/poselia
        env:
          GH_TOKEN: "${{ github.token }}"
          NUMBER: "${{ github.event.pull_request.number }}"
          LOCK: trame.lock
          MARKER: "<!-- The review of apps/poselia -->"
      - run: "../../trame.sh ship IntoMain --by \"${{ github.actor }}\""
        working-directory: apps/poselia
 }, { input: { shipment: SiteOnPages, title: The site, project: ., command: ./trame.sh, ship, SiteOnPages, --by, for: --for, file: .github/workflows/trame-site.yml, toRoot: ., installs: ., std, prepares: , delivers: { artifact: TheSite, path: site }, evidence: evidence, deployed: { command: ./trame.sh, evidence, verdict: passed, by: --by, url: --url }, review: { command: ./trame.sh, view, review, --format, md, lock: trame.lock }, from: { artefact: sdlc.TheSite, settings: sdlc.SiteOnGitHub, declared: src/sdlc.ts } }, { on: { manual: true, branches: main }, runsOn: ubuntu-24.04, node: 22, artefacts: { days: 1 }, runner: github-actions, alsoInstalls: apps/poselia, pages: true }, output: # Written by trame ship from the graph, for the shipment "The site" of .
# From the artefact sdlc.TheSite and its settings sdlc.SiteOnGitHub declared in src/sdlc.ts
# Do not edit: change those nodes, then ship.
name: The site
on:
  workflow_dispatch:
  push:
    branches:
      - main
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  ship:
    environment: github-pages
    runs-on: ubuntu-24.04
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm ci
        working-directory: "."
      - run: npm ci
        working-directory: std
      - run: npm ci
        working-directory: apps/poselia
      - run: "./trame.sh ship SiteOnPages --by github-actions --for \"${{ github.actor }}\""
        working-directory: "."
      - uses: actions/upload-pages-artifact@v3
        with:
          path: site
          retention-days: 1
      - id: deployment
        uses: actions/deploy-pages@v4
      - run: "./trame.sh evidence TheSite passed --by github-actions --for \"${{ github.actor }}\" --url \"${{ steps.deployment.outputs.page_url }}\""
        working-directory: "."
 }
- Defined by: GitHub Actions
- Depends on: GitHub Actions, A YAML document, npm, The actions a workflow uses, The actions that publish a site

### The actions that publish a site

Decision · `PagesActions`

- Decided by: trame
- Value: { upload: actions/upload-pages-artifact@v3, deploy: actions/deploy-pages@v4 }
- Rejected: A branch the site is pushed to (gh-pages), every deployment would be a commit, and the repository would hold what a build makes; Pinned by the commit, as the other actions: a later decision, when a project ships to the public

### The actions a workflow uses

Decision · `PinnedActions`

- Decided by: trame
- Value: { checkout: actions/checkout@v4, setupNode: actions/setup-node@v4, upload: actions/upload-artifact@v4, download: actions/download-artifact@v4, attest: actions/attest@v4 }
- Rejected: Pinned by the commit, a moved tag could not change them, but a review reads a hash; a later decision, when a project ships to the public; The latest version, a workflow would change without the graph changing

## Continuous integration · npm

### npm

Standard · `Npm`

- Maintained by: trame
- Source: npm documentation, CLI commands: npm ci
- Address: https://docs.npmjs.com/cli/commands/npm-ci
- Constants: { install: { value: npm ci, meaning: Installs what the lockfile says, nothing else, after removing node_modules } }
- Serves: Each place is a writer

## Continuous integration · Packages

### The judgment

Package · `Judgment`

- Owner: trame
- Name: judgment
- Version: 0.8.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../libs/judgment/releases/0.8.0
- Serves: A shipment runs elsewhere as it runs here

### Trame

Package · `Language`

- Owner: trame
- Name: trame
- Version: 171
- How it joins the graph: language
- Where it comes from: path
- Its path: ../generations/g171
- Serves: A shipment runs elsewhere as it runs here

### The people of the repository

Package · `People`

- Owner: trame
- Name: team
- Version: 0.3.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../libs/team/releases/0.3.0
- Serves: A shipment runs elsewhere as it runs here

## Continuous integration · Product

### Each place is a writer

Goal · `OneWriterPerPlace`

- Owner: trame

### A shipment runs elsewhere as it runs here

Goal · `RunsElsewhere`

- Owner: trame

## Continuous integration · Releases

### Version 0.1.0

Release · `R0_1_0`

- Released by: trame
- Version: 0.1.0
- Released on: 2026-10-28
- What changes: Writers that run a shipment elsewhere: a workflow of GitHub Actions and a Bash script, from the plan of the run the engine computes; a YAML document from nodes
- Fingerprint: 1067bfe6fbe29aea
- Language: shared
- Serves: Each place is a writer, A shipment runs elsewhere as it runs here

### Version 0.10.0

Release · `R0_10_0`

- Released by: trame
- Version: 0.10.0
- Released on: 2026-12-05
- What changes: A workflow runs the stages after its shipment, a job each behind its GitHub environment, the approval recorded as the approver's; the runner records as itself for the person who started it; GitHub attests what a job made (D2)
- Fingerprint: 7fbd9911a55d981e
- Language: shared
- Serves: Each place is a writer, A shipment runs elsewhere as it runs here

### Version 0.11.0

Release · `R0_11_0`

- Released by: trame
- Version: 0.11.0
- Released on: 2026-12-05
- What changes: The artefact that keeps a shipment's evidence is named as std's EvidenceArtefacts says, which bring-back reads too
- Fingerprint: 00c33ed676a673a1
- Language: shared
- Serves: Each place is a writer, A shipment runs elsewhere as it runs here

### Version 0.12.0

Release · `R0_12_0`

- Released by: trame
- Version: 0.12.0
- Released on: 2026-12-05
- What changes: A workflow publishes the repository's site on GitHub Pages (pages: true), its address recorded as evidence
- Fingerprint: cf9a67cacb3a4113
- Language: shared
- Serves: Each place is a writer, A shipment runs elsewhere as it runs here

### Version 0.13.0

Release · `R0_13_0`

- Released by: trame
- Version: 0.13.0
- Released on: 2026-12-08
- What changes: The writer asks the project's way of merging (std's Merging) what keeps GitHub from merging a pull request; MergeWays is gone
- Fingerprint: 44cc2ad23ae3dd1e
- Language: shared
- Serves: Each place is a writer, A shipment runs elsewhere as it runs here

### Version 0.14.0

Release · `R0_14_0`

- Released by: trame
- Version: 0.14.0
- Released on: 2026-12-12
- What changes: Writers' examples that take each way: a site at each tag, packages restored, a pull request nobody reviews, three stages; the stage before each found by its place
- Fingerprint: 0aa9b25a2ce5cb45
- Language: shared
- Serves: Each place is a writer, A shipment runs elsewhere as it runs here

### Version 0.15.0

Release · `R0_15_0`

- Released by: trame
- Version: 0.15.0
- Released on: 2026-12-16
- What changes: Its version leaves how it is made out: where its packages come from, its releases, its shipment, the commands it takes
- Fingerprint: 5ad0434f8cac7525
- Language: shared
- Serves: Each place is a writer, A shipment runs elsewhere as it runs here

### Version 0.16.0

Release · `R0_16_0`

- Released by: trame
- Version: 0.16.0
- Released on: 2026-12-16
- What changes: A workflow may publish packages on npm by trusted publishing: the workflow's identity proves who publishes
- Fingerprint: 1489397b176412d2
- Language: shared
- Serves: Each place is a writer, A shipment runs elsewhere as it runs here

### Version 0.2.0

Release · `R0_2_0`

- Released by: trame
- Version: 0.2.0
- Released on: 2026-10-28
- What changes: A workflow publishes only what its artefact publishes in the graph, as an artefact of GitHub kept as many days as its settings say, records its address as evidence, and keeps the evidence only when its settings say so
- Fingerprint: 249723edd6b389fd
- Language: shared
- Serves: Each place is a writer, A shipment runs elsewhere as it runs here

### Version 0.3.0

Release · `R0_3_0`

- Released by: trame
- Version: 0.3.0
- Released on: 2026-11-02
- What changes: The language named by its names (#trame/kernel, #trame/kinds/*); references in its graph
- Fingerprint: f021383982b1c18c
- Language: shared
- Serves: Each place is a writer, A shipment runs elsewhere as it runs here

### Version 0.4.0

Release · `R0_4_0`

- Released by: trame
- Version: 0.4.0
- Released on: 2026-11-04
- What changes: The library ships its versions through its own graph: NextVersion requires its writers, each held by its examples
- Fingerprint: 7519ad6debc3455f
- Language: shared
- Serves: Each place is a writer, A shipment runs elsewhere as it runs here

### Version 0.5.0

Release · `R0_5_0`

- Released by: trame
- Version: 0.5.0
- Released on: 2026-11-19
- What changes: Pull requests: a workflow names its job, writes the review of the branch, keeps GitHub from merging what people decided; the settings of a repository (D1)
- Fingerprint: 39e1a1af260c128e
- Language: shared
- Serves: Each place is a writer, A shipment runs elsewhere as it runs here

### Version 0.6.0

Release · `R0_6_0`

- Released by: trame
- Version: 0.6.0
- Released on: 2026-11-19
- What changes: A workflow installs the projects its shipment's scenarios enter
- Fingerprint: ba68ab30f89a5df8
- Language: shared
- Serves: Each place is a writer, A shipment runs elsewhere as it runs here

### Version 0.7.0

Release · `R0_7_0`

- Released by: trame
- Version: 0.7.0
- Released on: 2026-11-19
- What changes: A file written names the nodes it comes from at its top (the artefact, the decision of its settings, the file that declares them), and a workflow's name says its job; the repository's settings leave ci for std (0.20.0), where a program of the project's SDLC applies and reads them back, and the writer of a script that set them is gone
- Fingerprint: b1a205a7d08e6a57
- Language: shared
- Serves: Each place is a writer, A shipment runs elsewhere as it runs here

### Version 0.8.0

Release · `R0_8_0`

- Released by: trame
- Version: 0.8.0
- Released on: 2026-11-22
- What changes: The pull requests' workflow watches its own project's lock, by its path from the project's directory: a copy of a lock kept elsewhere (a generation's archive) no longer keeps GitHub from merging
- Fingerprint: 5dcdeda40d367c24
- Language: shared
- Serves: Each place is a writer, A shipment runs elsewhere as it runs here

### Version 0.9.0

Release · `R0_9_0`

- Released by: trame
- Version: 0.9.0
- Released on: 2026-12-01
- What changes: The writers' YAML and Bash are read back in std's languages (std 0.36.1), whose standards moved there from here (P4)
- Fingerprint: 138ecf22c2787ca6
- Language: shared
- Serves: Each place is a writer, A shipment runs elsewhere as it runs here

## Continuous integration · SDLC

### How a version is published on npm

Decision · `NpmSettings`

- Decided by: trame
- Value: { on: { branches: main }, job: ci-npm, runsOn: ubuntu-24.04, node: 24, artefacts: { days: 1 }, runner: github-actions, packages: true }
- Rejected: Published from a person's machine at each version, a token would live on a machine, and nothing would say which workflow published; Published by hand, on demand, a version merged would wait for someone to remember it

### How a pull request is checked on GitHub

Decision · `PullRequestsOnGitHub`

- Decided by: trame
- Value: { on: { pullRequests: main }, job: ci, runsOn: ubuntu-24.04, node: 22, artefacts: { days: 30 }, runner: github-actions, pullRequest: { review: false } }
- Rejected: Only when a pull request touches the project, GitHub keeps a pull request waiting for a check it requires and that never ran; Merged by GitHub whatever it changes, what people decided would reach main without a person

### What people decided is merged by a person

Architecture decision · `MergedByPeopleWhenTheyDecided` · **held**

- Decided by: trame
- Context: Most pull requests change code, which its checks prove; a few change what people decided (a lock), which a check cannot approve for them.
- Consequences: The project chooses std's way MergedUnlessDecided: GitHub merges a pull request once it holds, unless it changes a lock; the workflow keeps it from merging then, and pull-request says why.
- Rejected: Merged by GitHub whatever it changes, what people decided would reach main without a person; Merged by a person, always, each pull request would wait for a person, even one that changes nothing people decided
- Serves: A shipment runs elsewhere as it runs here
- Applied by: Merged once it holds, unless people decided

### Merged once it holds, unless people decided

Technical choice · `OurWayOfMerging` · **held**

- Decided by: trame
- In: Local

### The npm workflow

Artefact · `NpmWorkflow` · **unknown**

- Owner: trame
- Path: ../.github/workflows/ci-npm.yml
- Media type: application/yaml
- Produced by: A workflow of GitHub Actions
- Runs elsewhere: On npm
- Its writer's settings: How a version is published on npm

### The pull requests' workflow

Artefact · `PullRequestWorkflow` · **held**

- Owner: trame
- Path: ../.github/workflows/ci-pull-request.yml
- Media type: application/yaml
- Produced by: A workflow of GitHub Actions
- Runs elsewhere: The next version
- Its writer's settings: How a pull request is checked on GitHub

### The library of writers

Artefact · `TheLibrary` · **held**

- Owner: trame
- Path: src
- A version of the project: true
- Leaves out the modules: packages, releases, sdlc, taken

### The next version

Shipment · `NextVersion` · **held**

- Owner: trame
- Target: version
- Ships: The library of writers
- Requires: A YAML document, A script of Bash, A workflow of GitHub Actions
- Follows the policy: How a version is made

### On npm

Shipment · `OnNpm` · **held**

- Owner: trame
- Target: npm
- Ships: The library of writers
- Programs assembled for: Local

### The files that run it elsewhere

Shipment · `RunnersWritten` · **unknown**

- Owner: trame
- Target: repository
- Ships: The pull requests' workflow, The npm workflow

### What it states, published

Obligation · `StatementsPublished`

- Owner: trame
- A gap weighs: error
- Serves: A shipment runs elsewhere as it runs here

### How a version is made

Policy · `VersionMode`

- Owner: trame
- Its obligations: What it states, published

## Continuous integration · Shell

### A script of Bash

Syntax element · `ShellScript` · **held**

- Owner: trame
- Section: § 3.2.5 Compound Commands; § 3.5.3 Shell Parameter Expansion; § 4.3.1 The Set Builtin
- Address: https://www.gnu.org/software/bash/manual/bash.html#Shell-Parameter-Expansion
- Marks: { person: { value: by, meaning: The variable that holds the name of the person who ships }, usage: { value: give the name of the person who ships, meaning: What the script says when it is run without a name }, written: { value: Written by trame ship from the graph, for the shipment, meaning: What the script's first comment says }, of: { value: of, meaning: Between the shipment and its project, in that comment }, fromArtefact: { value: From the artefact, meaning: Opens the comment that names the nodes the file comes from (ci 0.7.0) }, andSettings: { value: and its settings, meaning: Before the decision of its settings, in that comment }, declaredIn: { value: declared in, meaning: Before the file that declares them, in that comment }, edit: { value: Do not edit: change those nodes, then ship., meaning: The comment that says where to change it } }
- Parameters: { standard: std/languages.BashScripts, npm: npm.Npm }
- Examples: { input: { shipment: Check, title: A check, project: ., command: ./trame.sh, ship, Check, --by, file: scripts/check.sh, toRoot: .., installs: ., restore: npm, run, restore, prepares: , delivers: , evidence: evidence, deployed: { command: ./trame.sh, evidence, verdict: passed, by: --by, url: --url }, review: { command: ./trame.sh, view, review, --format, md, lock: trame.lock }, from: { artefact: sdlc.TheScript } }, output: #!/usr/bin/env bash
# Written by trame ship from the graph, for the shipment "A check" of .
# From the artefact sdlc.TheScript
# Do not edit: change those nodes, then ship.
set -euo pipefail
by="${1:?give the name of the person who ships}"
cd "$(dirname "$0")/.."
(cd "." && npm ci)
(cd "." && npm run restore)
cd "."
./trame.sh ship Check --by "$by"
 }, { input: { shipment: Preview, title: A preview, project: apps/poselia, command: ../../trame.sh, ship, Preview, --by, file: apps/poselia/scripts/ship-preview.sh, toRoot: ../../.., installs: ., std, apps/poselia, prepares: { dir: std, run: npx playwright install --with-deps chromium }, delivers: { artifact: PageFile, path: apps/poselia/dist/poselia.html }, evidence: apps/poselia/evidence, deployed: { command: ../../trame.sh, evidence, verdict: passed, by: --by, url: --url }, review: { command: ../../trame.sh, view, review, --format, md, lock: trame.lock }, from: { artefact: sdlc.TheFile, settings: sdlc.TheSettings, declared: apps/poselia/src/sdlc.ts } }, output: #!/usr/bin/env bash
# Written by trame ship from the graph, for the shipment "A preview" of apps/poselia
# From the artefact sdlc.TheFile and its settings sdlc.TheSettings declared in apps/poselia/src/sdlc.ts
# Do not edit: change those nodes, then ship.
set -euo pipefail
by="${1:?give the name of the person who ships}"
cd "$(dirname "$0")/../../.."
(cd "." && npm ci)
(cd "std" && npm ci)
(cd "apps/poselia" && npm ci)
(cd "std" && npx playwright install --with-deps chromium)
cd "apps/poselia"
../../trame.sh ship Preview --by "$by"
 }
- Depends on: npm

## Continuous integration · What it takes

### Taken from the libraries

Architecture decision · `TakenFromTheLibraries` · **unknown**

- Decided by: trame
- Context: Every project runs the commands of libs/commands and shows its graph in libs/documents' page: the libraries compose what these need, with their reasons.
- Consequences: The project takes each composition whole in its environments; what a release of a library adds reaches it with the release.
- Serves: A shipment runs elsewhere as it runs here
- Applied by: What the libraries offer, taken: CommandsOnAMachine, What the libraries offer, taken: ThePageInABrowser, The company's names on npm, chosen, What libs/npm offers, taken: PublishedFromAMachine

### Our names on npm, here

Function · `NamesOnNpmHere` · **unknown**

- Owner: trame
- Parameters: { names: team/npm.OurNamesOnNpm }
- Serves: A shipment runs elsewhere as it runs here

### commands

Package · `commandsLibrary`

- Owner: trame
- Name: commands
- Version: 0.10.0
- How it joins the graph: library
- Its path: ../libs/commands/releases/0.10.0
- Serves: A shipment runs elsewhere as it runs here

### documents

Package · `documentsLibrary`

- Owner: trame
- Name: documents
- Version: 0.9.0
- How it joins the graph: library
- Its path: ../libs/documents/releases/0.9.0
- Serves: A shipment runs elsewhere as it runs here

### npm

Package · `npmLibrary`

- Owner: trame
- Name: npm
- Version: 0.1.0
- How it joins the graph: library
- Its path: ../libs/npm/releases/0.1.0
- Serves: A shipment runs elsewhere as it runs here

### std

Package · `stdLibrary`

- Owner: trame
- Name: std
- Version: 0.52.0
- How it joins the graph: library
- Its path: ../std/releases/0.52.0
- Serves: A shipment runs elsewhere as it runs here

### What the libraries offer, taken: CommandsOnAMachine

Technical choice · `CommandsTaken` · **held**

- Decided by: trame
- Context: Every project runs the same commands on its own graph: the engine's own reached its modules, out of reach of any project's choice.
- In: Local

### The company's names on npm, chosen

Technical choice · `NamesChosen` · **unknown**

- Decided by: trame
- Chooses: Our names on npm, here
- In: Local

### What the libraries offer, taken: ThePageInABrowser

Technical choice · `PageTaken` · **held**

- Decided by: trame
- Context: A project assembles the library's page for its own environment of a browser: what the program asks of the browser is what every browser has.
- In: Browser

### What libs/npm offers, taken: PublishedFromAMachine

Technical choice · `PublishedTaken` · **held**

- Decided by: trame
- Context: Each project publishes its own versions: the command reads the project at hand, and asks npm through the source of its origin, npm itself on a machine.
- In: Local

### Browser

Environment · `Browser`

- Owner: trame

### Local

Environment · `Local`

- Owner: trame

## Continuous integration · YAML

### A YAML document

Syntax element · `YamlDocument` · **held**

- Owner: trame
- Section: § 8.2 Block collection styles; § 7.3.1 Double-quoted style
- Address: https://yaml.org/spec/1.2.2/#82-block-collection-styles
- Marks: { indent: { value:   , meaning: One level deeper: two spaces, as wide as a dash and its space, as GitHub's examples write it }, top: { value: , meaning: No indentation: the keys of the document itself }, plain: { value: ^[A-Za-z0-9][A-Za-z0-9._/@ -]*[A-Za-z0-9._/@-]$|^[A-Za-z0-9]$, meaning: A text written without quotes: letters, digits, and marks that mean nothing to YAML inside a text, without a space at its end } }
- Parameters: { standard: std/languages.Yaml }
- Examples: { input: Written from the graph, { map: name, { text: A preview }, on, { map: workflow_dispatch, {  } } }, output: # Written from the graph
name: A preview
on:
  workflow_dispatch:
 }, { input: , { map: steps, { list: { map: uses, { text: actions/setup-node@v4 }, with, { map: node-version, { number: 22 } } }, { map: run, { text: trame.sh ship Preview --by "${{ github.actor }}" }, working-directory, { text: apps/poselia } }, { map: with, { map: path, { lines: apps/poselia/evidence, apps/poselia/dist/poselia.html } } } } }, output: steps:
  - uses: actions/setup-node@v4
    with:
      node-version: 22
  - run: "trame.sh ship Preview --by \"${{ github.actor }}\""
    working-directory: apps/poselia
  - with:
      path: |
        apps/poselia/evidence
        apps/poselia/dist/poselia.html
 }, { input: , { map: steps, { list: {  }, { map:  } } }, output: steps:
  -
  -
 }, { input: , { map: branches, { list: { text: main }, { text: release/* } }, if, { text: always() } }, output: branches:
  - main
  - "release/*"
if: "always()"
 }
