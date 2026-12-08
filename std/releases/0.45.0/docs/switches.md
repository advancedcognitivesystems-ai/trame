# Switches

*Every branch of the product's code (each if, conditional expression, switch, logical operator outside a condition and catch), classed by what decides it, as of 8 December 2026. A word of a decision compared is a way of doing chosen inside a body: a strategy hidden there, refused until it is a strategy of a port that a binding chooses. The others are catalogued, the classes the product's scenarios must run both ways first.*

> **206 branches in 38 bodies; 0 strategies hidden**

| Class | What decides it | Branches |
|---|---|---|
| Word of a decision | A decided value compared with a word: a way of doing chosen inside the body, refused | 0 |
| Rule | A decided value against what the body receives or is answered: a rule of the product | 38 |
| Data | What the body receives, or what a port answers with it: the product's data | 123 |
| Decided | A decided value alone: a flag, a threshold | 0 |
| Answer | What a port answers alone, or a failure caught | 15 |
| Own workings | Nothing the graph passes: the body's constants and its own values | 30 |

<a id="rule"></a>

## Rule

A decided value against what the body receives or is answered: a rule of the product

| Node | Place | Test | Condition | Decided by |
|---|---|---|---|---|
| [Bring a run back](commands.md#BringBack) | `src/code/commands/bring-back.ts:14` | a presence | `kept === undefined` | [The runs of a repository](repository.md#Runs), [How runs are brought back](commands.md#BringingBackSettings) |
| [Bring a run back](commands.md#BringBack) | `src/code/commands/bring-back.ts:15` | a truth | `counts.isEmpty(kept)` | [The runs of a repository](repository.md#Runs), [How runs are brought back](commands.md#BringingBackSettings) |
| [Make the repository's site](commands.md#MakeSite) | `src/code/commands/make-site.ts:25` | an equality | `(await run(g.dir, exporting, [engine.export, path(back(g.dir), page(g.at))])) !== exit.success` | [Programs run](tooling.md#ProgramRuns), [How a site is made](commands.md#SiteSettings) |
| [Make the repository's site](commands.md#MakeSite) | `src/code/commands/make-site.ts:31` | an equality | `(await run(a.dir, delivering, [engine.deliver])) !== exit.success` | [Programs run](tooling.md#ProgramRuns), [How a site is made](commands.md#SiteSettings) |
| [Make the repository's site](commands.md#MakeSite) | `src/code/commands/make-site.ts:33` | an equality | `(await run(a.dir, shipping, [engine.ship, a.shipment, ...person])) !== exit.success` | [Programs run](tooling.md#ProgramRuns), [How a site is made](commands.md#SiteSettings) |
| [Make the repository's site](commands.md#MakeSite) | `src/code/commands/make-site.ts:35` | a truth | `!files.exists(file)` | [Project files](tooling.md#Files), [How a site is made](commands.md#SiteSettings) |
| [Merge a pull request](commands.md#MergePullRequest) | `src/code/commands/merge-pull-request.ts:17` | a presence | `number === undefined` | [The branches](repository.md#Branches), [Pull requests](repository.md#PullRequests), [How pull requests are opened](commands.md#PullRequestSettings) |
| [Merge a pull request](commands.md#MergePullRequest) | `src/code/commands/merge-pull-request.ts:19` | a truth | `!read` | [The branches](repository.md#Branches), [Pull requests](repository.md#PullRequests), [How pull requests are opened](commands.md#PullRequestSettings) |
| [Merge a pull request](commands.md#MergePullRequest) | `src/code/commands/merge-pull-request.ts:20` | a truth | `!read.open` | [The branches](repository.md#Branches), [Pull requests](repository.md#PullRequests), [How pull requests are opened](commands.md#PullRequestSettings) |
| [Merge a pull request](commands.md#MergePullRequest) | `src/code/commands/merge-pull-request.ts:24` | a presence | `runs === undefined` | [The branches](repository.md#Branches), [Pull requests](repository.md#PullRequests), [How pull requests are opened](commands.md#PullRequestSettings) |
| [Merge a pull request](commands.md#MergePullRequest) | `src/code/commands/merge-pull-request.ts:25` | a truth | `counts.isEmpty(runs)` | [The branches](repository.md#Branches), [Pull requests](repository.md#PullRequests), [How pull requests are opened](commands.md#PullRequestSettings) |
| [Merge a pull request](commands.md#MergePullRequest) | `src/code/commands/merge-pull-request.ts:32` | a presence | `(await pulls.files(repository, number))` | [The branches](repository.md#Branches), [Pull requests](repository.md#PullRequests), [How pull requests are opened](commands.md#PullRequestSettings) |
| [Merge a pull request](commands.md#MergePullRequest) | `src/code/commands/merge-pull-request.ts:36` | a truth | `!(await pulls.merge(repository, number, method))` | [The branches](repository.md#Branches), [Pull requests](repository.md#PullRequests), [How pull requests are opened](commands.md#PullRequestSettings) |
| [Merge a pull request](commands.md#MergePullRequest) | `src/code/commands/merge-pull-request.ts:38` | an equality | `branch === read.head` | [The branches](repository.md#Branches), [Pull requests](repository.md#PullRequests), [How pull requests are opened](commands.md#PullRequestSettings) |
| [Merge a pull request](commands.md#MergePullRequest) | `src/code/commands/merge-pull-request.ts:38` | a truth | `(await branches.update(read.base))` | [The branches](repository.md#Branches), [Pull requests](repository.md#PullRequests), [How pull requests are opened](commands.md#PullRequestSettings) |
| [Open a pull request](commands.md#OpenPullRequest) | `src/code/commands/open-pull-request.ts:15` | an equality | `branch === base` | [The branches](repository.md#Branches), [How pull requests are opened](commands.md#PullRequestSettings) |
| [Open a pull request](commands.md#OpenPullRequest) | `src/code/commands/open-pull-request.ts:18` | a presence | `changed === undefined` | [The branches](repository.md#Branches), [How pull requests are opened](commands.md#PullRequestSettings) |
| [Open a pull request](commands.md#OpenPullRequest) | `src/code/commands/open-pull-request.ts:32` | a presence | `found` | [The branches](repository.md#Branches), [Pull requests](repository.md#PullRequests), [How pull requests are opened](commands.md#PullRequestSettings) |
| [Open a pull request](commands.md#OpenPullRequest) | `src/code/commands/open-pull-request.ts:33` | a truth | `!made` | [The branches](repository.md#Branches), [Pull requests](repository.md#PullRequests), [How pull requests are opened](commands.md#PullRequestSettings) |
| [Open a pull request](commands.md#OpenPullRequest) | `src/code/commands/open-pull-request.ts:34` | a truth | `found` | [The branches](repository.md#Branches), [Pull requests](repository.md#PullRequests), [How pull requests are opened](commands.md#PullRequestSettings) |
| [Open a pull request](commands.md#OpenPullRequest) | `src/code/commands/open-pull-request.ts:38` | a truth | `(await pulls.mergeOnceItHolds(repository, made.number, method))` | [The branches](repository.md#Branches), [Pull requests](repository.md#PullRequests), [How pull requests are opened](commands.md#PullRequestSettings) |
| [Propagate](commands.md#Propagate) | `src/code/commands/propagate.ts:14` | a presence | `at === undefined` | [How a version is carried](commands.md#PropagationSettings) |
| [Propagate](commands.md#Propagate) | `src/code/commands/propagate.ts:15` | a truth | `!person` | [How a version is carried](commands.md#PropagationSettings) |
| [Propagate](commands.md#Propagate) | `src/code/commands/propagate.ts:45` | a truth | `files.exists(path)` | [Project files](tooling.md#Files), [How a version is carried](commands.md#PropagationSettings) |
| [Propagate](commands.md#Propagate) | `src/code/commands/propagate.ts:50` | an equality | `(await run(p, upgrading, [engine.upgrade])) !== exit.success` | [Programs run](tooling.md#ProgramRuns), [How a version is carried](commands.md#PropagationSettings) |
| [Propagate](commands.md#Propagate) | `src/code/commands/propagate.ts:54` | an equality | `(await run(p, writing, [engine.ship, p.runners, engine.by, person])) !== exit.success` | [Programs run](tooling.md#ProgramRuns), [How a version is carried](commands.md#PropagationSettings) |
| [Propagate](commands.md#Propagate) | `src/code/commands/propagate.ts:57` | an equality | `(await run(p, building, [engine.build], p.day ? { [engine.today]: p.day } : undefined)) !== exit.success` | [Programs run](tooling.md#ProgramRuns), [How a version is carried](commands.md#PropagationSettings) |
| [GitHub's command line, for runs](repository.md#GitHubCliRuns) | `src/code/tooling/github-cli-runs.ts:31` | a truth | `!(await ends([gh.run, gh.download, run, gh.repo, repository, gh.pattern, pattern, gh.dir, dir]))` | [The artefact that keeps a shipment's evidence](repository.md#EvidenceArtefacts) |
| [A command's line, read](tooling.md#CommandLineRead) | `src/code/tooling/command-line.ts:38` | a presence | `everyCommand.get(name)` | [The options of every command](tooling.md#StandardOptions) |
| [A command's line, read](tooling.md#CommandLineRead) | `src/code/tooling/command-line.ts:39` | a truth | `!option` | [The options of every command](tooling.md#StandardOptions) |
| [A command's line, read](tooling.md#CommandLineRead) | `src/code/tooling/command-line.ts:44` | a truth | `option.takes` | [The options of every command](tooling.md#StandardOptions) |
| [A command's line, read](tooling.md#CommandLineRead) | `src/code/tooling/command-line.ts:45` | a truth | `everyCommand.has(name)` | [The options of every command](tooling.md#StandardOptions) |
| [A command's line, read](tooling.md#CommandLineRead) | `src/code/tooling/command-line.ts:51` | an equality | `option.takes && value !== true` | [The options of every command](tooling.md#StandardOptions) |
| [Commands, their lines read and their answers written](tooling.md#CommandLines) | `src/code/tooling/command-lines.ts:40` | a truth | `values.isText(asked)` | [The options of every command](tooling.md#StandardOptions) |
| [Commands, their lines read and their answers written](tooling.md#CommandLines) | `src/code/tooling/command-lines.ts:41` | a truth | `!format` | [Formats of an answer](tooling.md#AnswerFormats), [The options of every command](tooling.md#StandardOptions) |
| [Commands, their lines read and their answers written](tooling.md#CommandLines) | `src/code/tooling/command-lines.ts:42` | a truth | `values.isText(asked)` | [The options of every command](tooling.md#StandardOptions) |
| [Chromium, driven by Playwright](tooling.md#PlaywrightBrowser) | `src/code/tooling/playwright-browser.ts:24` | a threshold | `(await page.locator(selector).count()) > counts.zero` | [Chromium without a screen](tooling.md#HeadlessChromium) |
| [Chromium, driven by Playwright](tooling.md#PlaywrightBrowser) | `src/code/tooling/playwright-browser.ts:24` | a presence | `(await page.locator(selector).first().textContent())` | [Chromium without a screen](tooling.md#HeadlessChromium) |

<a id="business"></a>

## Data

What the body receives, or what a port answers with it: the product's data

| Node | Place | Test | Condition | Decided by |
|---|---|---|---|---|
| [Seeded draws](algorithms.md#SeededDraws) | `src/code/algorithms/seeded-draws.ts:40` | a threshold | `total <= zero` | — |
| [Seeded draws](algorithms.md#SeededDraws) | `src/code/algorithms/seeded-draws.ts:44` | a threshold | `x.weight <= zero` | — |
| [Seeded draws](algorithms.md#SeededDraws) | `src/code/algorithms/seeded-draws.ts:47` | a threshold | `left < zero` | — |
| [Bring a run back](commands.md#BringBack) | `src/code/commands/bring-back.ts:12` | a presence | `run === undefined` | — |
| [Bring a run back](commands.md#BringBack) | `src/code/commands/bring-back.ts:20` | a presence | `first !== undefined` | [The runs of a repository](repository.md#Runs), [How runs are brought back](commands.md#BringingBackSettings) |
| [Bring a run back](commands.md#BringBack) | `src/code/commands/bring-back.ts:23` | a truth | `counts.isEmpty(attested)` | [The runs of a repository](repository.md#Runs), [How runs are brought back](commands.md#BringingBackSettings) |
| [Bring a run back](commands.md#BringBack) | `src/code/commands/bring-back.ts:28` | a presence | `answer.refused !== undefined` | [The project's evidence](engine.md#ProjectEvidence), [The runs of a repository](repository.md#Runs), [How runs are brought back](commands.md#BringingBackSettings) |
| [Bring a run back](commands.md#BringBack) | `src/code/commands/bring-back.ts:29` | a presence | `answer.records` | [The project's evidence](engine.md#ProjectEvidence), [The runs of a repository](repository.md#Runs), [How runs are brought back](commands.md#BringingBackSettings) |
| [Bring a run back](commands.md#BringBack) | `src/code/commands/bring-back.ts:30` | a presence | `answer.dossiers` | [The project's evidence](engine.md#ProjectEvidence), [The runs of a repository](repository.md#Runs), [How runs are brought back](commands.md#BringingBackSettings) |
| [Make the repository's site](commands.md#MakeSite) | `src/code/commands/make-site.ts:11` | a presence | `(req as CommandRequest).body?.options` | — |
| [Make the repository's site](commands.md#MakeSite) | `src/code/commands/make-site.ts:12` | a truth | `!values.isText(by)` | — |
| [Make the repository's site](commands.md#MakeSite) | `src/code/commands/make-site.ts:16` | an equality | `p !== texts.empty` | — |
| [Make the repository's site](commands.md#MakeSite) | `src/code/commands/make-site.ts:18` | an equality | `from === posix.currentDirectory` | — |
| [Make the repository's site](commands.md#MakeSite) | `src/code/commands/make-site.ts:21` | a truth | `values.isText(forWhom)` | — |
| [Merge a pull request](commands.md#MergePullRequest) | `src/code/commands/merge-pull-request.ts:14` | a presence | `given === undefined` | — |
| [Merge a pull request](commands.md#MergePullRequest) | `src/code/commands/merge-pull-request.ts:15` | a presence | `named !== undefined && !Number.isInteger(named)` | — |
| [Merge a pull request](commands.md#MergePullRequest) | `src/code/commands/merge-pull-request.ts:16` | a presence | `named` | — |
| [Merge a pull request](commands.md#MergePullRequest) | `src/code/commands/merge-pull-request.ts:27` | a truth | `counts.any(failed)` | [The branches](repository.md#Branches), [Pull requests](repository.md#PullRequests), [How pull requests are opened](commands.md#PullRequestSettings) |
| [Merge a pull request](commands.md#MergePullRequest) | `src/code/commands/merge-pull-request.ts:29` | a truth | `counts.any(running)` | [The branches](repository.md#Branches), [Pull requests](repository.md#PullRequests), [How pull requests are opened](commands.md#PullRequestSettings) |
| [Merge a pull request](commands.md#MergePullRequest) | `src/code/commands/merge-pull-request.ts:33` | an equality | `dir === posix.currentDirectory` | — |
| [Open a pull request](commands.md#OpenPullRequest) | `src/code/commands/open-pull-request.ts:11` | a truth | `!title` | — |
| [Open a pull request](commands.md#OpenPullRequest) | `src/code/commands/open-pull-request.ts:22` | a truth | `root(dir)` | — |
| [Open a pull request](commands.md#OpenPullRequest) | `src/code/commands/open-pull-request.ts:27` | a truth | `root(dir)` | — |
| [Open a pull request](commands.md#OpenPullRequest) | `src/code/commands/open-pull-request.ts:32` | a presence | `description` | — |
| [Propagate](commands.md#Propagate) | `src/code/commands/propagate.ts:20` | a truth | `files.exists(described(p))` | [Project files](tooling.md#Files), [How a version is carried](commands.md#PropagationSettings) |
| [Propagate](commands.md#Propagate) | `src/code/commands/propagate.ts:23` | a truth | `text` | [Project files](tooling.md#Files), [How a version is carried](commands.md#PropagationSettings) |
| [Propagate](commands.md#Propagate) | `src/code/commands/propagate.ts:23` | a presence | `(JSON.parse(text) as { libraries?: Record<string, unknown> }).libraries` | [Project files](tooling.md#Files), [How a version is carried](commands.md#PropagationSettings) |
| [Propagate](commands.md#Propagate) | `src/code/commands/propagate.ts:28` | a presence | `needs.get(p.name)` | [How a version is carried](commands.md#PropagationSettings) |
| [Propagate](commands.md#Propagate) | `src/code/commands/propagate.ts:42` | a truth | `variables` | — |
| [The browser keeps the preferences](platform.md#BrowserPreferences) | `src/code/platform/preferences.ts:9` | a presence | `localStorage.getItem(name)` | — |
| [The browser's voice](platform.md#BrowserSpeech) | `src/code/platform/speech.ts:39` | a presence | `voice?.lang` | — |
| [The browser's voice](platform.md#BrowserSpeech) | `src/code/platform/speech.ts:40` | a truth | `voice` | — |
| [The browser's voice](platform.md#BrowserSpeech) | `src/code/platform/speech.ts:47` | an equality | `event.error !== speech.canceled && event.error !== speech.interrupted` | — |
| [The automatic merge, by GitHub's command line](repository.md#AutoMergeByGitHubCli) | `src/code/tooling/auto-merge-by-github-cli.ts:14` | a presence | `flags.get(method)` | — |
| [An environment compared with its settings](repository.md#EnvironmentCompared) | `src/repository.ts:241` | an equality | `a.length === b.length` | — |
| [An environment compared with its settings](repository.md#EnvironmentCompared) | `src/repository.ts:243` | a presence | `state === undefined` | — |
| [An environment compared with its settings](repository.md#EnvironmentCompared) | `src/repository.ts:245` | a truth | `sameSet(settings.reviewers, state.reviewers)` | — |
| [An environment compared with its settings](repository.md#EnvironmentCompared) | `src/repository.ts:246` | a truth | `sameSet([settings.branch], state.branches)` | — |
| [Git's branches](repository.md#GitCliBranches) | `src/code/tooling/git-cli-branches.ts:16` | an equality | `status === exit.success` | — |
| [Git's branches](repository.md#GitCliBranches) | `src/code/tooling/git-cli-branches.ts:26` | a presence | `(await run([git.fetch, git.remote, base])) === undefined` | — |
| [Git's branches](repository.md#GitCliBranches) | `src/code/tooling/git-cli-branches.ts:31` | a presence | `(await run([git.fetch, git.remote, branch])) !== undefined && (await run([git.checkout, branch])) !== undefined` | — |
| [GitHub's pull requests, by its command line](repository.md#GitHubCliPullRequests) | `src/code/tooling/github-cli-pull-requests.ts:15` | a presence | `input === undefined` | — |
| [GitHub's pull requests, by its command line](repository.md#GitHubCliPullRequests) | `src/code/tooling/github-cli-pull-requests.ts:20` | an equality | `status === exit.success` | — |
| [GitHub's pull requests, by its command line](repository.md#GitHubCliPullRequests) | `src/code/tooling/github-cli-pull-requests.ts:21` | a presence | `input === undefined` | — |
| [GitHub's pull requests, by its command line](repository.md#GitHubCliPullRequests) | `src/code/tooling/github-cli-pull-requests.ts:23` | a presence | `text === undefined` | — |
| [GitHub's pull requests, by its command line](repository.md#GitHubCliPullRequests) | `src/code/tooling/github-cli-pull-requests.ts:29` | a truth | `values.isNumber(number) && values.isText(url)` | — |
| [GitHub's pull requests, by its command line](repository.md#GitHubCliPullRequests) | `src/code/tooling/github-cli-pull-requests.ts:33` | a truth | `values.isObject(side)` | — |
| [GitHub's pull requests, by its command line](repository.md#GitHubCliPullRequests) | `src/code/tooling/github-cli-pull-requests.ts:34` | a truth | `values.isObject(side)` | — |
| [GitHub's pull requests, by its command line](repository.md#GitHubCliPullRequests) | `src/code/tooling/github-cli-pull-requests.ts:38` | a presence | `owner` | — |
| [GitHub's pull requests, by its command line](repository.md#GitHubCliPullRequests) | `src/code/tooling/github-cli-pull-requests.ts:40` | a presence | `listed` | — |
| [GitHub's pull requests, by its command line](repository.md#GitHubCliPullRequests) | `src/code/tooling/github-cli-pull-requests.ts:52` | a truth | `made && values.isText(head) && values.isText(base) && values.isText(commit)` | — |
| [GitHub's pull requests, by its command line](repository.md#GitHubCliPullRequests) | `src/code/tooling/github-cli-pull-requests.ts:59` | a truth | `!Array.isArray(listed)` | — |
| [GitHub's pull requests, by its command line](repository.md#GitHubCliPullRequests) | `src/code/tooling/github-cli-pull-requests.ts:62` | a truth | `!values.isText(name)` | — |
| [GitHub's pull requests, by its command line](repository.md#GitHubCliPullRequests) | `src/code/tooling/github-cli-pull-requests.ts:64` | a truth | `ended` | — |
| [GitHub's pull requests, by its command line](repository.md#GitHubCliPullRequests) | `src/code/tooling/github-cli-pull-requests.ts:64` | an equality | `run[api.conclusion] === api.success` | — |
| [GitHub's pull requests, by its command line](repository.md#GitHubCliPullRequests) | `src/code/tooling/github-cli-pull-requests.ts:73` | a presence | `listed === undefined` | — |
| [GitHub's pull requests, by its command line](repository.md#GitHubCliPullRequests) | `src/code/tooling/github-cli-pull-requests.ts:74` | a truth | `values.isText(f[api.filename])` | — |
| [GitHub's pull requests, by its command line](repository.md#GitHubCliPullRequests) | `src/code/tooling/github-cli-pull-requests.ts:75` | a threshold | `listed.length < Number(api.most)` | — |
| [GitHub's command line](repository.md#GitHubCliRepository) | `src/code/tooling/github-cli-repository.ts:20` | a presence | `input === undefined` | — |
| [GitHub's command line](repository.md#GitHubCliRepository) | `src/code/tooling/github-cli-repository.ts:25` | an equality | `status === exit.success` | — |
| [GitHub's command line](repository.md#GitHubCliRepository) | `src/code/tooling/github-cli-repository.ts:26` | a presence | `input === undefined` | — |
| [GitHub's command line](repository.md#GitHubCliRepository) | `src/code/tooling/github-cli-repository.ts:28` | a presence | `text === undefined` | — |
| [GitHub's command line](repository.md#GitHubCliRepository) | `src/code/tooling/github-cli-repository.ts:55` | a presence | `(found?.[key] as readonly Json[] \| undefined)` | — |
| [GitHub's command line](repository.md#GitHubCliRepository) | `src/code/tooling/github-cli-repository.ts:64` | a truth | `!values.isNumber(id)` | — |
| [GitHub's command line](repository.md#GitHubCliRepository) | `src/code/tooling/github-cli-repository.ts:72` | a presence | `(await call([api.method, api.put, at], made)) === undefined` | — |
| [GitHub's command line](repository.md#GitHubCliRepository) | `src/code/tooling/github-cli-repository.ts:75` | a truth | `present.includes(settings.branch)` | — |
| [GitHub's command line](repository.md#GitHubCliRepository) | `src/code/tooling/github-cli-repository.ts:76` | a presence | `(await call([api.method, api.post, policies], { [api.name]: settings.branch, [api.type]: api.branchTarget })) === undefined` | — |
| [GitHub's command line](repository.md#GitHubCliRepository) | `src/code/tooling/github-cli-repository.ts:81` | a presence | `found === undefined` | — |
| [GitHub's command line](repository.md#GitHubCliRepository) | `src/code/tooling/github-cli-repository.ts:92` | a presence | `(await call([api.method, api.patch, repos(repository)], flags)) === undefined` | — |
| [GitHub's command line](repository.md#GitHubCliRepository) | `src/code/tooling/github-cli-repository.ts:95` | a presence | `existing === undefined` | — |
| [GitHub's command line](repository.md#GitHubCliRepository) | `src/code/tooling/github-cli-repository.ts:97` | a presence | `found === undefined` | — |
| [GitHub's command line](repository.md#GitHubCliRepository) | `src/code/tooling/github-cli-repository.ts:98` | a presence | `(await call([api.method, found === undefined ? api.post : api.put, at], rulesetOf(settings))) === undefined` | — |
| [GitHub's command line](repository.md#GitHubCliRepository) | `src/code/tooling/github-cli-repository.ts:98` | a presence | `found === undefined` | — |
| [GitHub's command line](repository.md#GitHubCliRepository) | `src/code/tooling/github-cli-repository.ts:99` | a truth | `settings.pages` | — |
| [GitHub's command line](repository.md#GitHubCliRepository) | `src/code/tooling/github-cli-repository.ts:102` | a presence | `(await call([api.method, api.post, pages], built))` | — |
| [GitHub's command line](repository.md#GitHubCliRepository) | `src/code/tooling/github-cli-repository.ts:103` | a presence | `made === undefined` | — |
| [GitHub's command line](repository.md#GitHubCliRepository) | `src/code/tooling/github-cli-repository.ts:110` | a presence | `repo === undefined \|\| rules === undefined` | — |
| [GitHub's command line](repository.md#GitHubCliRepository) | `src/code/tooling/github-cli-repository.ts:116` | a truth | `pages` | — |
| [GitHub's command line](repository.md#GitHubCliRepository) | `src/code/tooling/github-cli-repository.ts:126` | a truth | `pages` | — |
| [Pull requests kept in memory](repository.md#PullRequestsInMemory) | `src/repository.ts:765` | a presence | `runs.get(commit)` | — |
| [Pull requests kept in memory](repository.md#PullRequestsInMemory) | `src/repository.ts:766` | a presence | `changes.get(known.get(number)?.head ?? texts.empty)` | — |
| [Pull requests kept in memory](repository.md#PullRequestsInMemory) | `src/repository.ts:766` | a presence | `known.get(number)?.head` | — |
| [Pull requests kept in memory](repository.md#PullRequestsInMemory) | `src/repository.ts:769` | a truth | `!read?.open` | — |
| [A repository compared with its settings](repository.md#RepositoryCompared) | `src/repository.ts:176` | an equality | `a.length === b.length` | — |
| [A repository compared with its settings](repository.md#RepositoryCompared) | `src/repository.ts:178` | a truth | `holds` | — |
| [A repository compared with its settings](repository.md#RepositoryCompared) | `src/repository.ts:187` | a presence | `state.pages === undefined` | — |
| [A repository kept in memory](repository.md#RepositoryInMemory) | `src/repository.ts:423` | a presence | `states.get(repository)` | — |
| [A repository kept in memory](repository.md#RepositoryInMemory) | `src/repository.ts:424` | a truth | `pages` | — |
| [A server in memory](running.md#ServerInMemory) | `src/code/running/server-in-memory.ts:37` | a truth | `!handler` | — |
| [A server in memory](running.md#ServerInMemory) | `src/code/running/server-in-memory.ts:54` | a presence | `chunk !== undefined` | — |
| [A server in memory](running.md#ServerInMemory) | `src/code/running/server-in-memory.ts:62` | a presence | `posted === undefined` | — |
| [A server in memory](running.md#ServerInMemory) | `src/code/running/server-in-memory.ts:64` | an equality | `event === events.close` | — |
| [A server in memory](running.md#ServerInMemory) | `src/code/running/server-in-memory.ts:69` | a presence | `posted !== undefined` | — |
| [Documents in JSON](tooling.md#AnswersInJson) | `src/code/tooling/answers-in-json.ts:21` | a presence | `only !== undefined && counts.isEmpty(more)` | — |
| [A browser kept in memory](tooling.md#BrowserInMemory) | `src/tooling.ts:479` | a presence | `pages.get(path)` | — |
| [A browser kept in memory](tooling.md#BrowserInMemory) | `src/tooling.ts:482` | a presence | `page.elements[selector]?.count` | — |
| [A command's line, read](tooling.md#CommandLineRead) | `src/code/tooling/command-line.ts:20` | an equality | `trigger.type === TriggerType.command` | — |
| [A command's line, read](tooling.md#CommandLineRead) | `src/code/tooling/command-line.ts:21` | a presence | `declared?.options` | — |
| [A command's line, read](tooling.md#CommandLineRead) | `src/code/tooling/command-line.ts:23` | a truth | `word.startsWith(long.prefix)` | — |
| [A command's line, read](tooling.md#CommandLineRead) | `src/code/tooling/command-line.ts:33` | a presence | `name === undefined` | — |
| [A command's line, read](tooling.md#CommandLineRead) | `src/code/tooling/command-line.ts:44` | a presence | `rest.shift()` | — |
| [A command's line, read](tooling.md#CommandLineRead) | `src/code/tooling/command-line.ts:53` | a presence | `declared?.arguments` | — |
| [A command's line, read](tooling.md#CommandLineRead) | `src/code/tooling/command-line.ts:54` | a presence | `positional[i] === undefined` | — |
| [A command's line, read](tooling.md#CommandLineRead) | `src/code/tooling/command-line.ts:55` | a truth | `!a.optional` | — |
| [A command's line, read](tooling.md#CommandLineRead) | `src/code/tooling/command-line.ts:58` | a presence | `missing === undefined` | — |
| [A command's line, read](tooling.md#CommandLineRead) | `src/code/tooling/command-line.ts:59` | a presence | `unknown === undefined \|\| !counts.any([...own.keys(), ...wanted])` | — |
| [Commands, their lines read and their answers written](tooling.md#CommandLines) | `src/code/tooling/command-lines.ts:28` | a truth | `values.isObject(body)` | — |
| [Commands, their lines read and their answers written](tooling.md#CommandLines) | `src/code/tooling/command-lines.ts:30` | an equality | `r.trigger.type !== TriggerType.command` | — |
| [Commands, their lines read and their answers written](tooling.md#CommandLines) | `src/code/tooling/command-lines.ts:33` | a presence | `(req.body as { args?: readonly string[] } \| undefined)?.args` | — |
| [Commands, their lines read and their answers written](tooling.md#CommandLines) | `src/code/tooling/command-lines.ts:35` | a presence | `line.missing !== undefined` | — |
| [Commands, their lines read and their answers written](tooling.md#CommandLines) | `src/code/tooling/command-lines.ts:36` | a presence | `line.unknown !== undefined` | — |
| [Commands, their lines read and their answers written](tooling.md#CommandLines) | `src/code/tooling/command-lines.ts:38` | a truth | `!isDocuments(answer.body)` | — |
| [Files kept in memory](tooling.md#FilesInMemory) | `src/tooling.ts:252` | a presence | `files.get(path)` | — |
| [Files kept in memory](tooling.md#FilesInMemory) | `src/tooling.ts:254` | a presence | `files.get(from)` | — |
| [Files kept in memory](tooling.md#FilesInMemory) | `src/tooling.ts:255` | a presence | `files.get(path)` | — |
| [Node's command line](tooling.md#NodeProgramCommands) | `src/code/tooling/node-commands.ts:11` | an equality | `r.trigger.type === TriggerType.command` | — |
| [Node's command line](tooling.md#NodeProgramCommands) | `src/code/tooling/node-commands.ts:12` | a truth | `!route` | — |
| [Node's command line](tooling.md#NodeProgramCommands) | `src/code/tooling/node-commands.ts:16` | a truth | `Array.isArray(response.body)` | — |
| [Node's command line](tooling.md#NodeProgramCommands) | `src/code/tooling/node-commands.ts:17` | a presence | `response.status` | — |
| [Programs run by Node](tooling.md#NodeProgramRuns) | `src/code/tooling/node-program-runs.ts:13` | a truth | `program.includes(posix.slash)` | — |
| [Programs run by Node](tooling.md#NodeProgramRuns) | `src/code/tooling/node-program-runs.ts:16` | a presence | `status` | — |
| [Programs run in memory](tooling.md#ProgramRunsInMemory) | `src/tooling.ts:327` | a truth | `written` | — |
| [Programs run in memory](tooling.md#ProgramRunsInMemory) | `src/tooling.ts:328` | a truth | `failing.has(run.dir)` | — |

<a id="answer"></a>

## Answer

What a port answers alone, or a failure caught

| Node | Branches |
|---|---|
| [Merge a pull request](commands.md#MergePullRequest) | 3 |
| [Open a pull request](commands.md#OpenPullRequest) | 5 |
| [Propagate](commands.md#Propagate) | 4 |
| [The browser keeps the preferences](platform.md#BrowserPreferences) | 2 |
| [The browser keeps the screen awake](platform.md#BrowserWakeLock) | 1 |

<a id="internal"></a>

## Own workings

Nothing the graph passes: the body's constants and its own values

| Node | Branches |
|---|---|
| [Propagate](commands.md#Propagate) | 1 |
| [Evidence kept in memory](engine.md#EvidenceInMemory) | 1 |
| [Recorded by the engine](engine.md#EvidenceInTheEngine) | 3 |
| [A project compiled by the engine that plays the scenario](engine.md#ProjectCompiledHere) | 2 |
| [The project the engine prepared](engine.md#ProjectInTheEngine) | 2 |
| [Read by the engine](engine.md#ReadByTheEngine) | 1 |
| [The browser's frames](platform.md#BrowserFrames) | 1 |
| [The browser's languages](platform.md#BrowserLanguages) | 1 |
| [The browser loads the page](platform.md#BrowserLoading) | 1 |
| [The browser's voice](platform.md#BrowserSpeech) | 5 |
| [Git's branches](repository.md#GitCliBranches) | 3 |
| [GitHub's command line](repository.md#GitHubCliRepository) | 2 |
| [GitHub's command line, for runs](repository.md#GitHubCliRuns) | 2 |
| [A command's line, read](tooling.md#CommandLineRead) | 1 |
| [Commands run in the engine](tooling.md#CommandsInTheEngine) | 1 |
| [Chromium, driven by Playwright](tooling.md#PlaywrightBrowser) | 2 |
| [Playwright's browser, installed](tooling.md#PlaywrightBrowserInstalled) | 1 |
