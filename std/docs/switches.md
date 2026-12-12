# Switches

*Every branch of the product's code (each if, conditional expression, switch, logical operator outside a condition and catch), classed by what decides it, as of 12 December 2026. A word of a decision compared is a way of doing chosen inside a body: a strategy hidden there, refused until it is a strategy of a port that a binding chooses. The others are catalogued, the classes the product's scenarios must run both ways first.*

> **214 branches in 41 bodies; 0 strategies hidden**

| Class | What decides it | Branches |
|---|---|---|
| Word of a decision | A decided value compared with a word: a way of doing chosen inside the body, refused | 0 |
| Rule | A decided value against what the body receives or is answered: a rule of the product | 38 |
| Data | What the body receives, or what a port answers with it: the product's data | 131 |
| Decided | A decided value alone: a flag, a threshold | 0 |
| Answer | What a port answers alone, or a failure caught | 15 |
| Own workings | Nothing the graph passes: the body's constants and its own values | 30 |

<a id="rule"></a>

## Rule

A decided value against what the body receives or is answered: a rule of the product

| Node | Place | Test | Condition | Decided by | Run by the scenarios |
|---|---|---|---|---|---|
| [Bring a run back](commands.md#BringBack) | `src/code/commands/bring-back.ts:14` | a presence | `kept === undefined` | [The runs of a repository](repository.md#Runs), [How runs are brought back](commands.md#BringingBackSettings) | both ways |
| [Bring a run back](commands.md#BringBack) | `src/code/commands/bring-back.ts:15` | a truth | `counts.isEmpty(kept)` | [The runs of a repository](repository.md#Runs), [How runs are brought back](commands.md#BringingBackSettings) | both ways |
| [Make the repository's site](commands.md#MakeSite) | `src/code/commands/make-site.ts:25` | an equality | `(await run(g.dir, exporting, [engine.export, path(back(g.dir), page(g.at))])) !== exit.success` | [Programs run](tooling.md#ProgramRuns), [How a site is made](commands.md#SiteSettings) | both ways |
| [Make the repository's site](commands.md#MakeSite) | `src/code/commands/make-site.ts:31` | an equality | `(await run(a.dir, delivering, [engine.deliver])) !== exit.success` | [Programs run](tooling.md#ProgramRuns), [How a site is made](commands.md#SiteSettings) | both ways |
| [Make the repository's site](commands.md#MakeSite) | `src/code/commands/make-site.ts:33` | an equality | `(await run(a.dir, shipping, [engine.ship, a.shipment, ...person])) !== exit.success` | [Programs run](tooling.md#ProgramRuns), [How a site is made](commands.md#SiteSettings) | both ways |
| [Make the repository's site](commands.md#MakeSite) | `src/code/commands/make-site.ts:35` | a truth | `!files.exists(file)` | [Project files](tooling.md#Files), [How a site is made](commands.md#SiteSettings) | both ways |
| [Merge a pull request](commands.md#MergePullRequest) | `src/code/commands/merge-pull-request.ts:17` | a presence | `number === undefined` | [The branches](repository.md#Branches), [Pull requests](repository.md#PullRequests), [How pull requests are opened](commands.md#PullRequestSettings) | both ways |
| [Merge a pull request](commands.md#MergePullRequest) | `src/code/commands/merge-pull-request.ts:19` | a truth | `!read` | [The branches](repository.md#Branches), [Pull requests](repository.md#PullRequests), [How pull requests are opened](commands.md#PullRequestSettings) | both ways |
| [Merge a pull request](commands.md#MergePullRequest) | `src/code/commands/merge-pull-request.ts:20` | a truth | `!read.open` | [The branches](repository.md#Branches), [Pull requests](repository.md#PullRequests), [How pull requests are opened](commands.md#PullRequestSettings) | both ways |
| [Merge a pull request](commands.md#MergePullRequest) | `src/code/commands/merge-pull-request.ts:24` | a presence | `runs === undefined` | [The branches](repository.md#Branches), [Pull requests](repository.md#PullRequests), [How pull requests are opened](commands.md#PullRequestSettings) | both ways |
| [Merge a pull request](commands.md#MergePullRequest) | `src/code/commands/merge-pull-request.ts:25` | a truth | `counts.isEmpty(runs)` | [The branches](repository.md#Branches), [Pull requests](repository.md#PullRequests), [How pull requests are opened](commands.md#PullRequestSettings) | both ways |
| [Merge a pull request](commands.md#MergePullRequest) | `src/code/commands/merge-pull-request.ts:32` | a presence | `(await pulls.files(repository, number))` | [The branches](repository.md#Branches), [Pull requests](repository.md#PullRequests), [How pull requests are opened](commands.md#PullRequestSettings) | both ways |
| [Merge a pull request](commands.md#MergePullRequest) | `src/code/commands/merge-pull-request.ts:36` | a truth | `!(await pulls.merge(repository, number, method))` | [The branches](repository.md#Branches), [Pull requests](repository.md#PullRequests), [How pull requests are opened](commands.md#PullRequestSettings) | both ways |
| [Merge a pull request](commands.md#MergePullRequest) | `src/code/commands/merge-pull-request.ts:38` | an equality | `branch === read.head` | [The branches](repository.md#Branches), [Pull requests](repository.md#PullRequests), [How pull requests are opened](commands.md#PullRequestSettings) | both ways |
| [Merge a pull request](commands.md#MergePullRequest) | `src/code/commands/merge-pull-request.ts:38` | a truth | `(await branches.update(read.base))` | [The branches](repository.md#Branches), [Pull requests](repository.md#PullRequests), [How pull requests are opened](commands.md#PullRequestSettings) | both ways |
| [Open a pull request](commands.md#OpenPullRequest) | `src/code/commands/open-pull-request.ts:15` | an equality | `branch === base` | [The branches](repository.md#Branches), [How pull requests are opened](commands.md#PullRequestSettings) | both ways |
| [Open a pull request](commands.md#OpenPullRequest) | `src/code/commands/open-pull-request.ts:18` | a presence | `changed === undefined` | [The branches](repository.md#Branches), [How pull requests are opened](commands.md#PullRequestSettings) | both ways |
| [Open a pull request](commands.md#OpenPullRequest) | `src/code/commands/open-pull-request.ts:32` | a presence | `found` | [The branches](repository.md#Branches), [Pull requests](repository.md#PullRequests), [How pull requests are opened](commands.md#PullRequestSettings) | both ways |
| [Open a pull request](commands.md#OpenPullRequest) | `src/code/commands/open-pull-request.ts:33` | a truth | `!made` | [The branches](repository.md#Branches), [Pull requests](repository.md#PullRequests), [How pull requests are opened](commands.md#PullRequestSettings) | both ways |
| [Open a pull request](commands.md#OpenPullRequest) | `src/code/commands/open-pull-request.ts:34` | a truth | `found` | [The branches](repository.md#Branches), [Pull requests](repository.md#PullRequests), [How pull requests are opened](commands.md#PullRequestSettings) | both ways |
| [Open a pull request](commands.md#OpenPullRequest) | `src/code/commands/open-pull-request.ts:38` | a truth | `(await pulls.mergeOnceItHolds(repository, made.number, method))` | [The branches](repository.md#Branches), [Pull requests](repository.md#PullRequests), [How pull requests are opened](commands.md#PullRequestSettings) | both ways |
| [Propagate](commands.md#Propagate) | `src/code/commands/propagate.ts:14` | a presence | `at === undefined` | [How a version is carried](commands.md#PropagationSettings) | both ways |
| [Propagate](commands.md#Propagate) | `src/code/commands/propagate.ts:15` | a truth | `!person` | [How a version is carried](commands.md#PropagationSettings) | both ways |
| [Propagate](commands.md#Propagate) | `src/code/commands/propagate.ts:45` | a truth | `files.exists(path)` | [Project files](tooling.md#Files), [How a version is carried](commands.md#PropagationSettings) | both ways |
| [Propagate](commands.md#Propagate) | `src/code/commands/propagate.ts:50` | an equality | `(await run(p, upgrading, [engine.upgrade])) !== exit.success` | [Programs run](tooling.md#ProgramRuns), [How a version is carried](commands.md#PropagationSettings) | both ways |
| [Propagate](commands.md#Propagate) | `src/code/commands/propagate.ts:54` | an equality | `(await run(p, writing, [engine.ship, p.runners, engine.by, person])) !== exit.success` | [Programs run](tooling.md#ProgramRuns), [How a version is carried](commands.md#PropagationSettings) | both ways |
| [Propagate](commands.md#Propagate) | `src/code/commands/propagate.ts:57` | an equality | `(await run(p, building, [engine.build], p.day ? { [engine.today]: p.day } : undefined)) !== exit.success` | [Programs run](tooling.md#ProgramRuns), [How a version is carried](commands.md#PropagationSettings) | both ways |
| [GitHub's command line, for runs](repository.md#GitHubCliRuns) | `src/code/tooling/github-cli-runs.ts:31` | a truth | `!(await ends([gh.run, gh.download, run, gh.repo, repository, gh.pattern, pattern, gh.dir, dir]))` | [The artefact that keeps a shipment's evidence](repository.md#EvidenceArtefacts) | not measured |
| [A command's line, read](tooling.md#CommandLineRead) | `src/code/tooling/command-line.ts:38` | a presence | `everyCommand.get(name)` | [The options of every command](tooling.md#StandardOptions) | both ways |
| [A command's line, read](tooling.md#CommandLineRead) | `src/code/tooling/command-line.ts:39` | a truth | `!option` | [The options of every command](tooling.md#StandardOptions) | both ways |
| [A command's line, read](tooling.md#CommandLineRead) | `src/code/tooling/command-line.ts:44` | a truth | `option.takes` | [The options of every command](tooling.md#StandardOptions) | both ways |
| [A command's line, read](tooling.md#CommandLineRead) | `src/code/tooling/command-line.ts:45` | a truth | `everyCommand.has(name)` | [The options of every command](tooling.md#StandardOptions) | both ways |
| [A command's line, read](tooling.md#CommandLineRead) | `src/code/tooling/command-line.ts:51` | an equality | `option.takes && value !== true` | [The options of every command](tooling.md#StandardOptions) | both ways |
| [Commands, their lines read and their answers written](tooling.md#CommandLines) | `src/code/tooling/command-lines.ts:40` | a truth | `values.isText(asked)` | [The options of every command](tooling.md#StandardOptions) | both ways |
| [Commands, their lines read and their answers written](tooling.md#CommandLines) | `src/code/tooling/command-lines.ts:41` | a truth | `!format` | [Formats of an answer](tooling.md#AnswerFormats), [The options of every command](tooling.md#StandardOptions) | both ways |
| [Commands, their lines read and their answers written](tooling.md#CommandLines) | `src/code/tooling/command-lines.ts:42` | a truth | `values.isText(asked)` | [The options of every command](tooling.md#StandardOptions) | both ways |
| [Chromium, driven by Playwright](tooling.md#PlaywrightBrowser) | `src/code/tooling/playwright-browser.ts:24` | a threshold | `(await page.locator(selector).count()) > counts.zero` | [Chromium without a screen](tooling.md#HeadlessChromium) | not measured |
| [Chromium, driven by Playwright](tooling.md#PlaywrightBrowser) | `src/code/tooling/playwright-browser.ts:24` | a presence | `(await page.locator(selector).first().textContent())` | [Chromium without a screen](tooling.md#HeadlessChromium) | not measured |

<a id="business"></a>

## Data

What the body receives, or what a port answers with it: the product's data

| Node | Branches | Run both ways |
|---|---|---|
| [Seeded draws](algorithms.md#SeededDraws) | 3 | 3 |
| [Bring a run back](commands.md#BringBack) | 6 | 6 |
| [Make the repository's site](commands.md#MakeSite) | 5 | 5 |
| [Merge a pull request](commands.md#MergePullRequest) | 6 | 6 |
| [Open a pull request](commands.md#OpenPullRequest) | 4 | 4 |
| [Propagate](commands.md#Propagate) | 4 | 4 |
| [The browser keeps the preferences](platform.md#BrowserPreferences) | 1 | 0 |
| [The browser's voice](platform.md#BrowserSpeech) | 3 | 0 |
| [The automatic merge, by GitHub's command line](repository.md#AutoMergeByGitHubCli) | 1 | 0 |
| [Branches kept in memory](repository.md#BranchesInMemory) | 2 | 2 |
| [An environment compared with its settings](repository.md#EnvironmentCompared) | 4 | 4 |
| [Git's branches](repository.md#GitCliBranches) | 3 | 0 |
| [GitHub's pull requests, by its command line](repository.md#GitHubCliPullRequests) | 17 | 0 |
| [GitHub's command line](repository.md#GitHubCliRepository) | 21 | 0 |
| [Pull requests kept in memory](repository.md#PullRequestsInMemory) | 5 | 5 |
| [A repository compared with its settings](repository.md#RepositoryCompared) | 3 | 3 |
| [A repository kept in memory](repository.md#RepositoryInMemory) | 5 | 5 |
| [A server in memory](running.md#ServerInMemory) | 5 | 5 |
| [Documents in JSON](tooling.md#AnswersInJson) | 1 | 1 |
| [A browser kept in memory](tooling.md#BrowserInMemory) | 2 | 2 |
| [A command's line, read](tooling.md#CommandLineRead) | 10 | 10 |
| [Commands, their lines read and their answers written](tooling.md#CommandLines) | 6 | 6 |
| [Files kept in memory](tooling.md#FilesInMemory) | 3 | 3 |
| [Node's command line](tooling.md#NodeProgramCommands) | 4 | 0 |
| [Programs run by Node](tooling.md#NodeProgramRuns) | 2 | 0 |
| [Programs run in memory](tooling.md#ProgramRunsInMemory) | 2 | 2 |
| [Object](typescript.md#ObjectLiteral) | 1 | 0 |
| [Property](typescript.md#Property) | 2 | 0 |

<a id="answer"></a>

## Answer

What a port answers alone, or a failure caught

| Node | Branches | Run both ways |
|---|---|---|
| [Merge a pull request](commands.md#MergePullRequest) | 3 | 1 |
| [Open a pull request](commands.md#OpenPullRequest) | 5 | 2 |
| [Propagate](commands.md#Propagate) | 4 | 2 |
| [The browser keeps the preferences](platform.md#BrowserPreferences) | 2 | 0 |
| [The browser keeps the screen awake](platform.md#BrowserWakeLock) | 1 | 0 |

<a id="internal"></a>

## Own workings

Nothing the graph passes: the body's constants and its own values

| Node | Branches | Run both ways |
|---|---|---|
| [Propagate](commands.md#Propagate) | 1 | 1 |
| [Evidence kept in memory](engine.md#EvidenceInMemory) | 1 | 1 |
| [Recorded by the engine](engine.md#EvidenceInTheEngine) | 3 | 0 |
| [A project compiled by the engine that plays the scenario](engine.md#ProjectCompiledHere) | 2 | 0 |
| [The project the engine prepared](engine.md#ProjectInTheEngine) | 2 | 0 |
| [Read by the engine](engine.md#ReadByTheEngine) | 1 | 0 |
| [The browser's frames](platform.md#BrowserFrames) | 1 | 0 |
| [The browser's languages](platform.md#BrowserLanguages) | 1 | 0 |
| [The browser loads the page](platform.md#BrowserLoading) | 1 | 0 |
| [The browser's voice](platform.md#BrowserSpeech) | 5 | 0 |
| [Git's branches](repository.md#GitCliBranches) | 3 | 0 |
| [GitHub's command line](repository.md#GitHubCliRepository) | 2 | 0 |
| [GitHub's command line, for runs](repository.md#GitHubCliRuns) | 2 | 0 |
| [A command's line, read](tooling.md#CommandLineRead) | 1 | 0 |
| [Commands run in the engine](tooling.md#CommandsInTheEngine) | 1 | 0 |
| [Chromium, driven by Playwright](tooling.md#PlaywrightBrowser) | 2 | 0 |
| [Playwright's browser, installed](tooling.md#PlaywrightBrowserInstalled) | 1 | 0 |
