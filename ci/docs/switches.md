# Switches

*Every branch of the product's code (each if, conditional expression, switch, logical operator outside a condition and catch), classed by what decides it, as of 19 December 2026. A word of a decision compared is a way of doing chosen inside a body: a strategy hidden there, refused until it is a strategy of a port that a binding chooses. The others are catalogued, the classes the product's scenarios must run both ways first.*

> **53 branches in 3 bodies; 0 strategies hidden**

| Class | What decides it | Branches |
|---|---|---|
| Word of a decision | A decided value compared with a word: a way of doing chosen inside the body, refused | 0 |
| Rule | A decided value against what the body receives or is answered: a rule of the product | 6 |
| Data | What the body receives, or what a port answers with it: the product's data | 26 |
| Decided | A decided value alone: a flag, a threshold | 20 |
| Answer | What a port answers alone, or a failure caught | 0 |
| Own workings | Nothing the graph passes: the body's constants and its own values | 1 |

<a id="rule"></a>

## Rule

A decided value against what the body receives or is answered: a rule of the product

| Node | Place | Test | Condition | Decided by | Run by the scenarios |
|---|---|---|---|---|---|
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:252` | a presence | `settings.runner !== undefined && p.for !== undefined` | [How a version is published on npm](sdlc.md#NpmSettings), [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | not measured |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:275` | a truth | `keep.length` | [How a pull request is merged](../.trame/std/docs/repository.md#Merging), [How a version is published on npm](sdlc.md#NpmSettings), [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | not measured |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:353` | a presence | `settings.stages?.[before.shipment]?.job` | [How a version is published on npm](sdlc.md#NpmSettings), [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | not measured |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:354` | a presence | `said?.job` | [How a version is published on npm](sdlc.md#NpmSettings), [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | not measured |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:356` | a presence | `said?.environment` | [How a version is published on npm](sdlc.md#NpmSettings), [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | not measured |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:358` | a truth | `said?.approval` | [How a version is published on npm](sdlc.md#NpmSettings), [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | not measured |

<a id="business"></a>

## Data

What the body receives, or what a port answers with it: the product's data

| Node | Branches | Run both ways |
|---|---|---|
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | 13 | 0 |
| [A script of Bash](shell.md#ShellScript) | 3 | 3 |
| [A YAML document](yaml.md#YamlDocument) | 10 | 0 |

<a id="decided"></a>

## Decided

A decided value alone: a flag, a threshold

| Node | Place | Test | Condition | Decided by | Run by the scenarios |
|---|---|---|---|---|---|
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:247` | a truth | `!!settings.pages` | [How a version is published on npm](sdlc.md#NpmSettings), [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | not measured |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:254` | a truth | `settings.on.manual` | [How a version is published on npm](sdlc.md#NpmSettings), [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | not measured |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:255` | a truth | `settings.on.branches \|\| settings.on.tags` | [How a version is published on npm](sdlc.md#NpmSettings), [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | not measured |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:256` | a truth | `settings.on.branches` | [How a version is published on npm](sdlc.md#NpmSettings), [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | not measured |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:257` | a truth | `settings.on.tags` | [How a version is published on npm](sdlc.md#NpmSettings), [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | not measured |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:259` | a truth | `settings.on.schedule` | [How a version is published on npm](sdlc.md#NpmSettings), [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | not measured |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:260` | a truth | `settings.on.pullRequests` | [How a version is published on npm](sdlc.md#NpmSettings), [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | not measured |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:264` | a truth | `settings.on.pullRequests` | [How a version is published on npm](sdlc.md#NpmSettings), [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | not measured |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:271` | a truth | `pr` | [How a version is published on npm](sdlc.md#NpmSettings), [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | not measured |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:272` | a truth | `pr` | [How a version is published on npm](sdlc.md#NpmSettings), [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | not measured |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:274` | a truth | `pr.review` | [How a version is published on npm](sdlc.md#NpmSettings), [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | not measured |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:297` | a presence | `settings.alsoInstalls` | [How a version is published on npm](sdlc.md#NpmSettings), [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | not measured |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:321` | a truth | `settings.attest` | [How a version is published on npm](sdlc.md#NpmSettings), [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | not measured |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:325` | a presence | `settings.artefacts.evidence?.days` | [How a version is published on npm](sdlc.md#NpmSettings), [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | not measured |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:344` | a presence | `settings.job` | [How a version is published on npm](sdlc.md#NpmSettings), [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | not measured |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:370` | a truth | `settings.job` | [How a version is published on npm](sdlc.md#NpmSettings), [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | not measured |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:374` | a truth | `pr` | [How a version is published on npm](sdlc.md#NpmSettings), [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | not measured |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:378` | a truth | `settings.pages` | [How a version is published on npm](sdlc.md#NpmSettings), [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | not measured |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:380` | a truth | `settings.attest \|\| settings.pages \|\| settings.packages` | [How a version is published on npm](sdlc.md#NpmSettings), [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | not measured |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:381` | a truth | `settings.attest` | [How a version is published on npm](sdlc.md#NpmSettings), [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | not measured |

<a id="internal"></a>

## Own workings

Nothing the graph passes: the body's constants and its own values

| Node | Branches | Run both ways |
|---|---|---|
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | 1 | 0 |
