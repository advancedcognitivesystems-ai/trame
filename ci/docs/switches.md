# Switches

*Every branch of the product's code (each if, conditional expression, switch, logical operator outside a condition and catch), classed by what decides it, as of 16 December 2026. A word of a decision compared is a way of doing chosen inside a body: a strategy hidden there, refused until it is a strategy of a port that a binding chooses. The others are catalogued, the classes the product's scenarios must run both ways first.*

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
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:246` | a presence | `settings.runner !== undefined && p.for !== undefined` | [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | both ways |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:269` | a truth | `keep.length` | [How a pull request is merged](../.trame/std/docs/repository.md#Merging), [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | one way |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:347` | a presence | `settings.stages?.[before.shipment]?.job` | [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | both ways |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:348` | a presence | `said?.job` | [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | both ways |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:350` | a presence | `said?.environment` | [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | both ways |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:352` | a truth | `said?.approval` | [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | both ways |

<a id="business"></a>

## Data

What the body receives, or what a port answers with it: the product's data

| Node | Branches | Run both ways |
|---|---|---|
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | 13 | 13 |
| [A script of Bash](shell.md#ShellScript) | 3 | 3 |
| [A YAML document](yaml.md#YamlDocument) | 10 | 10 |

<a id="decided"></a>

## Decided

A decided value alone: a flag, a threshold

| Node | Place | Test | Condition | Decided by | Run by the scenarios |
|---|---|---|---|---|---|
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:241` | a truth | `!!settings.pages` | [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | both ways |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:248` | a truth | `settings.on.manual` | [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | both ways |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:249` | a truth | `settings.on.branches \|\| settings.on.tags` | [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | both ways |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:250` | a truth | `settings.on.branches` | [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | both ways |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:251` | a truth | `settings.on.tags` | [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | both ways |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:253` | a truth | `settings.on.schedule` | [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | both ways |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:254` | a truth | `settings.on.pullRequests` | [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | both ways |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:258` | a truth | `settings.on.pullRequests` | [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | both ways |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:265` | a truth | `pr` | [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | both ways |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:266` | a truth | `pr` | [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | both ways |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:268` | a truth | `pr.review` | [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | both ways |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:291` | a presence | `settings.alsoInstalls` | [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | both ways |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:315` | a truth | `settings.attest` | [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | both ways |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:319` | a presence | `settings.artefacts.evidence?.days` | [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | both ways |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:338` | a presence | `settings.job` | [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | both ways |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:364` | a truth | `settings.job` | [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | both ways |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:368` | a truth | `pr` | [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | both ways |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:372` | a truth | `settings.pages` | [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | both ways |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:373` | a truth | `settings.attest \|\| settings.pages` | [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | both ways |
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | `src/github.ts:374` | a truth | `settings.attest` | [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | both ways |

<a id="internal"></a>

## Own workings

Nothing the graph passes: the body's constants and its own values

| Node | Branches | Run both ways |
|---|---|---|
| [A workflow of GitHub Actions](github.md#GitHubWorkflow) | 1 | 1 |
