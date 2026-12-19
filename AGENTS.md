# Working with Trame — a guide for agents

Trame describes a product as a graph written in TypeScript, checks it at every build, renders it into documents and a
page, and assembles the programs that realise it. Trame's own engine is such a graph, and each frozen generation of the
engine compiles that graph and assembles the next one. This guide says how to work in a Trame project without breaking
what the graph guarantees. The README explains why; this file says how.

## 0. The primary rule: every choice is a strategy of its domain

Whatever the domain (the business, the infrastructure, the communication, the authorization…), the rules are the same:
abstract the contract at each level of the design (a port, where the choice is made), and when you cannot choose once
for all, or someone could choose otherwise, the options are its **strategies** (its realizations, in a library when
they are generic) and a **binding** of the project says which one applies where, with its reasons (an ADR). A value
chosen among options is a `decision`; a way of doing is a strategy. Start with a standard format and a local engine; a
remote engine is one more strategy of the same port, written only when a product needs it. A body that switches on the
word of a decision is a strategy hidden in it: the law `strategy-hidden` refuses it (g155), and a node that depends on
a realization rather than its port, or a choice without its ADR, is an error too. Trame's graph states the rule as its
goal `StrategiesOfTheirDomain` and its ADR `EveryChoiceAStrategy`; section 5 ("A choice is a concept", "Every branch is
classed") says how, and section 5e how to write code that keeps it.

## 1. Where things are

| Path | What it is | Who writes it |
|---|---|---|
| `src/*.ts` | The graph: one module per file, its title in the first comment (`/** Trame · Messages */`) | you |
| `src/code/**` | The bodies of code nodes, written in files (`code.file(…)`) | you |
| `trame/` | The prelude: the runtime of the language (registry, kind API, vocabularies, formatting) | rarely, by hand |
| `kinds/`, `views/`, `engine-views/` | The language: what a node can be, which questions are asked of the graph; their words in `words.ts` | you, reviewed |
| `trame.json` | The project: its libraries (`"libraries"`), the generation it pins (`"engine"`), the kinds and views it carries besides the language's | you |
| `package.json` | The project as a package: the import map of the language (`#trame/*`) and of its libraries (`#std/*`), the packages of the graph | `trame manifest` |
| `libs/` | Libraries of a domain (`libs/geometry`: vectors, angles; `libs/data`: the data a product keeps, and its kind `entity`; `libs/team`: the repository's people; `libs/machine`: the questions a project asks of its machine; `libs/access`: who
calls a product and what each may do, C7; `libs/commands`: the commands every project runs, on std's ports of the engine; `libs/documents`: what renders a graph's documents, in the language the views speak, and the page that shows them; `libs/judgment`: what judges a graph beside the language, P4; `libs/signatures`: how evidence is sealed, a project's choice, and whether the keys its actors declare are those their people publish, C4; `libs/npm`: how Trame's packages reach npm and come back from it, "Trame in public"), each a project of its own | you |
| `std/` | The standard library: a Trame project of its own (structures, standards, patterns) that Trame and the example import | you |
| `ci/` | The library of writers that run a shipment elsewhere (GitHub Actions, Bash), from the plan the engine computes | you |
| `docs/`, `graph.json`, `snapshot.json` | What a build writes: documents for people, the graph and its snapshot for tools and agents | the build only |
| `evidence/` | Dated measures the nodes read (package reports, the SDLC's evidence in `sdlc.json`, what the scenarios run in `coverage.json`, dossiers under `shipments/`) | commands (`trame audit`, `trame ship`, `trame evidence`, `trame coverage`) |
| `generations/gN/` | Frozen engines, each with the graph it was assembled from; `generations/README.md` | `trame advance` only |
| `src/releases.ts` | The generations as nodes | `trame advance` only, never by hand |
| `examples/reservations/` | A product described with Trame: read it to see a whole graph | you |
| `examples/staged/` | The application Trame's scenarios run an application's commands on (audit, manifest, upgrade, deliver, ship, a public version after a preview): a page shipped in stages, Trame's own, its page's program assembled in `out/browser`, which `deliver` bundles (`trame assemble StagedApp --env Browser` there after a change); `examples/kept` and `examples/chosen` are smaller ones | you |

Never edit `docs/`, `graph.json`, `snapshot.json`, `generations/` or `src/releases.ts` by hand.

## 2. Commands

Run from the project's directory, through the pinned generation (`trame.sh` runs `trame.mjs`, the launcher, since g172; outside
the repository, `npx trame` runs the same launcher, installed from npm):

```
./trame.sh build                       # compile, check, write docs/ (the summary lists the open issues; libs/commands', in every project since g140)
./trame.sh plan [--at <date>]          # what a build would change against graph.json, written nowhere (g73; libs/commands' since g140)
./trame.sh build --at 2026-10-27        # the graph as it was that day: evidence counts from the day it was given (g75)
./trame.sh test-kinds                  # the laws of the kinds and views
./trame.sh view <view> [node|module] [--format text|md|json]   # one view: impact, why, history, assembly take a node (libs/commands' since g140)
./trame.sh help [command]              # what may be typed here: the engine's commands, the project's, the views (g116); a command's arguments and options (g135)
./trame.sh explain <node>              # everything the graph says of a node: what it is, why, what was decided, what holds it, what depends on it
./trame.sh <command> [args] [--env <e>] # a command of the project (E3, g116): its component assembled, its program run, in the engine's process when it is std's CommandsInTheEngine (g119); named like a command of the engine, it replaces it
./trame.sh pull-request "Title" ["What it changes"] --env Local|Session   # std's command Trame takes (g117): pushes, opens, merges once it holds unless a lock changed
./trame.sh merge [number] --env Local|Session   # std's command Trame takes (std 0.23.0): merges a pull request once its checks passed, then checks the base out
./trame.sh bring-back <run>            # std's command Poselia takes (std 0.39.0): the evidence a run on GitHub kept, attested, added to the project's
./trame.sh make-site --by <name>       # std's command Trame takes (std 0.40.0): the repository's site in site/, each graph exported, each app shipped to it
./trame.sh propagate --by <name> --env Local|Session   # std's command Trame takes (g117): each project of the repository upgraded, its workflow written again, built
./trame.sh examples [--accept]         # the examples of the syntax elements not met; written again in their declarations with --accept (g118)
./trame.sh dev [--port <port>]         # the page, recompiled at each change (libs/commands' since g140)
./trame.sh export [page.html] [--fragment]   # the page, standalone: the day of the line, linked to where its earlier days are read (libs/commands' 0.9.0)
./trame.sh assemble <component> --env <environment>
./trame.sh audit                       # the registry's reports on the packages, kept as evidence
./trame.sh coverage --by <name> [--at <date>]   # what the scenarios run, measured in a process of its own, recorded as your evidence (libs/commands', g158)
./trame.sh install                     # the packages the project reads, installed from their lockfiles where they lie (with those of the projects it reads, g175), as a run plan installs them on a runner; kept by the engine, asked by the launcher when they are missing (g174)
./trame.sh manifest                    # the packages of the graph and the import map of the language and its libraries, written into package.json; installs them when the lockfile disagrees (g100); the project's tsconfig.json, as the engine reads it (g162)
./trame.sh upgrade [package…]          # each package of Trame the project references to the newest version its origin holds, then the manifest (g100)
../trame.sh init "Title" --by <owner>  # in an empty directory: starts a project (trame.json, src/product.ts, the guide, the skill, package.json); in a project, repairs what it lacks, never over a file (g120); in both, what it takes from the libraries (src/taken.ts, g139)
./trame.sh release <version> "what" --by <name>   # in a library: ships its version, then freezes it, with its documents (g101)
./trame.sh npm-publish [--first]       # libs/npm's, in each library and in Trame: the newest version (or generation) it froze, on npm unless npm holds it
./trame.sh npm-publish-all [--first]   # libs/npm's (0.3.0), at the repository's root: npm-publish in each project npm names, the language last; --first, a person's, from a machine: each package's first version, then its workflow attached as its publisher of trust
npx @acsai/trame init "Title" --by <owner>   # outside the repository: starts a project from npm (g172); then npx trame <command>
./trame.sh publish [--migrate "why"]   # freezes, part by part, what people decided in trame.lock (--migrate: a form changed, never a value; g108)
./trame.sh deliver [delivery]          # writes the deliveries: a page a browser opens as it is
./trame.sh ship <shipment> --by <name> [--dry-run] [--promote "what"]   # builds, checks, refuses or deploys (section 4b)
./trame.sh evidence <node> passed|failed|adopted --by <name> [--for <name>] [--subject <row>] [--language <tag>] [--note "…"] [--url <where>]
./trame.sh amend <node> <path> <value> --why "…" --by <name> [--from <date>] [--until <date>] [--source "…"] [--dry-run] [--accept]
                                       # changes a chosen value by an amendment, said first (g85); in trame dev, from the page (g86)
./trame.sh advance --by <name> [--accept] [--promote "what changes"]   # in Trame: the next generation, in one command (section 7)
npx tsc --noEmit -p .                  # types, before any build: TypeScript 7.1's tsc since g163, the project's tsconfig.json written by trame manifest
```

A build that is refused (a kind that breaks its laws, an error that stops it) writes nothing: the documents on disk are
the previous ones. Check that the output ends with `written: …` before trusting `docs/`.

## 3. Use the graph to find the work

Trame tells you what is left; read it before writing code.

- **The open issues** of the build summary and of `docs/index.md`: *blocking* (a value nobody decided, a claim nobody
  settled), *error* (a broken rule, a literal in a body, a realization that does more than its port promises), *warning*
  (no measure, no acceptance criteria, nothing applying an ADR). Each names its node, its owner and its code (C4, g111:
  `value-undecided`, `literal-in-body`, `check-stale`…, the words of the prelude's `HoleCode`; a library's kind names
  its own, data's `entity-…`), by which a project raises it: a project judges harder than the language, never softer
  (C4, g112, std 0.21.0). Its way of judging is a realization of the judgment's port `Hardening` (`#judgment/hardening`,
  std's until 0.35.0) that a binding of the project chooses in the environment where its build evaluates
  (`evaluates: true`): `AsTheLanguageSays` or `EveryWarning`, or one of its own built on `Raising` (the example's
  `OurJudgment` raises the codes its
  decision `CodesWeRaise` lists). The engine keeps the harder severity, shown with the one the language gave
  (`error, raised from warning`); a way that would lower one, answers no severity or fails is an error of the project
  (`hardening-lowers`, `hardening-failed`).
- **`docs/owners.md`**: what each person must decide, settle or watch.
- **`docs/review.md`**: what the declarations not yet published change.
- **`./trame.sh view impact <node>`** before changing a node: everything that depends on it. **`why <node>`**: its
  path to a goal. **`history <node>`**: what was claimed on it.
- **`snapshot.json`** and **`graph.json`**: the whole graph as data, the quickest way for an agent to read it.

Write the graph first, then build: an undecided value (`TODO`) becomes a blocking hole with its owner; a requirement
without criteria, a port without a realization, an ADR nothing applies become warnings. Filling those holes, layer by
layer, is the work.

## 4. The layers of a graph

Write a product top-down, one module per concern, each node linked to what it serves:

1. **Product**: goals, requirements (executable rules, written as bodies), acceptance criteria, decisions with their
   owner, range and rejected options, assumptions with a date, SLOs; the quantities the product measures (`quantity`).
2. **Principles and ADRs**: each architecture decision with its context, consequences, rejected options, and the nodes
   that apply it (`appliedBy`), which make its status.
3. **Standards and vocabularies**: what is published elsewhere (an RFC, a registry, an algorithm) with its source, and
   closed sets of words.
4. **Architecture**: components, ports (with their effects), environments; the audiences their entry points are for
   (kind `audience`, section 5d).
5. **Code**: functions (pure), implementations (the only nodes that touch the platform), entry points, catalogs.
6. **Technical choices**: bindings choose the realization of each port per environment and name the patterns they follow.
7. **Scenarios**: real code wired in an environment that checks entry points and requirements.
8. **Data**: the content a product carries (kind `dataset`: typed rows, a key, rules, languages offered); reviews are
   dated evidence on it, tied to the fingerprint of what was seen, a row's `technical` parts left out (g104). The data
   it keeps outside the graph from one version to the next (a person's settings, its records) is an `entity` of
   `libs/data` (section 5c).
9. **Delivery**: how a component reaches people (kind `delivery`: the component, its environment, a target, an output);
   `trame deliver` writes it.
10. **SDLC**: how a version becomes available (section 4b): artefacts, checks, reviews, roles, obligations and the
   policies that group them, shipments, and the programs of the SDLC that check and deploy, tested in memory like the
   product's code.

Every node has an owner and a documentation comment: its first line is its title, the rest its description. An owner
is the handle of an actor the graph declares (C4, g113: kind `actor`, a person, a team, an agent, a machine); one
nobody declares is an error (`owner-undeclared`), and so is a role's person (`person-undeclared`). Trame's repository
declares its people once in `libs/team` (`trame`, the team of `ghalaax` and `claude`; `github-actions`, the runner),
which each project imports (`import "#team/people"` in its packages module), `ci` too, though team writes its workflow
with ci: each imports the other at a frozen version, and a project's own name leads to its own sources (g114); a
project may declare its own actors (the example's `karim` and `lea`), the same actor declared twice saying the same
thing. `trame init` declares whoever starts a project. A graph that declares no actor
is told once (`actors-undeclared`).

## 4b. The SDLC is in the graph

A project declares how a version of it ships (ADR "A version ships through the graph"):

| Kind | What it says | Its evidence |
|---|---|---|
| `role` | who holds it (`people`), whether they may review their own work (`notAuthor`), who may act for one of its people until a day (`delegations: [{ agent, for, until }]`, C4, g115); how its evidence is sealed is the project's choice (libs/signatures, g161) | — |
| `artifact` | what is produced (`path`, or where its delivery writes it), its media type, what produces it (`producedBy`: a delivery, an entry point, a component, a release), or a version of the project itself (`version: true`, its sources: all its code, which the shipment that ships it reaches whole, g101, but the modules it `leaves`: how the project makes its versions, `["packages", "releases", "sdlc", "taken"]` in every library, which a release does not freeze and a project that imports the version never reads, g171; what it carries depends on none of them, `artifact-carries-left`), the programs it `carries` when its producer does not say (a page exported carries its component, for the browser), the `environment` a component it is is assembled for when not its shipment's (the page's program, for the browser); wired, it gives `{ path, media }`, so a program names the artefact, never its path | `built`: the SHA-256 of the file (of its files, for a directory), with the code it was made from (g70) and the engine that made it (g72): it holds while that code is the code as it is and the project pins that engine |
| `check` | what a scenario in memory cannot check: run by a program of the SDLC (`runs`), by a command the engine keeps (`command: EngineCommand.doctor`, g122: it proves the project's add-ons to that command) or made by hand (`steps`), signed by a role (`by`), on artefacts (`on`); the code it proves (`verifies`): what its program runs on a machine, or what its artefacts carry | `check`: passed or failed, for the artefacts as last built from the code as it is, by its program as it is (g70) |
| `review` | what must be reviewed (`of`: the rows of a dataset in each language, or a node as written), by which role, by how many of its people (`approvals`, one) | `review` on the subject: each row and language, tied to the fingerprint of what was seen; each person's latest counts, a change asked holds it back |
| `shipment` | a target, what it `ships`, the `policy` it follows, what it also `requires` that derivation cannot see, the entry points that `deploys` it, the `environment` its programs are assembled for | `shipped`, with the dossier |
| `obligation` | one family of `#judgment/obligations` it `applies` (Verified, Served, Applied, Reviewed, Checked, Ruled, Safe, Preceded, Identified, Published; `#data/obligations`: Migrated), its `params` (typed by the family's rule; a node of the graph where it reads one: `by: [Preview]`), what a gap weighs (`gaps`: `Severity.error` keeps the shipment, `Severity.warning` says it), why (`serves`) | — |
| `policy` | a way of working: its `obligations`, one per family | — |

What a shipment must prove is derived, not listed (g68): its policy's obligations read what it reaches (the artefacts
it ships, what produces them, what its programs wire in their environments; a library frozen at a version is left out,
its release covers it, which the library's own shipment of a version proved) and give the nodes to prove, each with the reached node that brought it in, and the gaps
(reached code no scenario verifies, data nothing reviews). A decision the shipment itself applies is not one of its
obligations: the shipment is its evidence, and each would wait for the other. Do not list in `requires` what the policy derives:
`docs/pipelines.md` shows why each step is there. Every shipment also proves the **foundations**, which no policy
chooses: no literal in a body, no value nobody decided, no error of the graph; `trame ship` refuses on them first. A
gap the obligation weighs as an error is an error of the graph: it stops what assembles and delivers, as any error does
(an obligation unknown, evidence awaited, only keeps the shipment). A shipment may follow others (C2, g103): an
obligation of the family `Preceded` names them (`params: { by: [Preview] }`, several if need be), and each one that
ships an artefact the shipment ships must have shipped it first, the same file as it was last built; an artefact none of
them ships is a gap. `trame ship` promotes such an artefact instead of building it again (the file as it is must be the
one last built, which they shipped), and once deployed records on each artefact which shipment shipped it, as which
file. A file written by a writer may run the stages after its shipment (`thenRuns: [PublicVersion]`, D2, g148): the
workflow writes a job per stage, each receiving the evidence and the files the one before shipped (GitHub artefacts),
waiting behind the GitHub environment its settings name (`stages: { PublicVersion: { job, environment, approval } }`),
and recording the approval as evidence of the check made by hand they name, as the approver's (Poselia's
`ApprovedForThePublic`, signed by its `Publishers`); the environment and its reviewers (the role's people, by their
logins on GitHub, which a role gives wired since g148) are set by a shipment an administrator ships (Poselia's
`EnvironmentSet`, through std's `RepositoryApi.environment`, std 0.38.0). What a run on GitHub recorded comes back by
std's command `bring-back <run>` (g149, std 0.39.0, ci 0.11.0): the workflow keeps each stage's evidence as an artefact
named as std's decision `EvidenceArtefacts` says (`<shipment>-evidence`, which ci's writer reads), attested by GitHub
(`attest: true`); a project that takes the command (Poselia's `BringingBackOnTheMachine`: std's `BringBack`, its
`BringingBackSettings` answered with its repository, `GitHubCliRuns`, `EvidenceInTheEngine`) downloads them, checks
each distinct content once against GitHub's attestations for the repository, leaves (and says) an artefact one of whose
files is not attested (a stage that stopped before its attestation, std 0.41.0), and hands each other artefact to the
engine (std's port `ProjectEvidence`, the API's `bringBack`), which leaves what the project holds (since g152 records
from before seals too) and adds the other records, sealed as they were, and the dossiers not there yet, refusing a
broken seal. A person then opens the pull request that brings them into main
(a pull request a workflow's token opened would start no check). The repository's site on GitHub Pages is Trame's
graph too (D2, g150, std 0.40.0, ci 0.12.0): `SiteParts` says what it holds (Trame's graph at the root, each other
graph of Trame's GitHub's runners build under `graphs/<name>/`; since 19 December a project that only uses Trame is
`apart`, Poselia: its graph, its page and its workflows are its own, and its check is not required to merge into main,
ADR `ApartFromTrame`); std's `make-site` (chosen by `SiteOfStd`,
settings `OurSite`) exports each graph, then delivers each app again and has its own project ship it to the site
(an app's shipment to the site, as Poselia's `OnTheSite` was, follows `PublicVersion` by `Preceded`: the page served is
the file the public version shipped, or the site is refused; Trame's site has no app since 19 December); `SiteOnPages` ships the site, its workflow (`SiteWorkflow`, settings `pages: true`)
deploys it with actions/deploy-pages at each push on main. A program `trame ship` runs (one that produces, checks or
deploys) is given `--by` and `--for` when its line declares them (g150), so make-site ships each app for the same
person. A new family is a requirement of
`#judgment/obligations` whose rule is `(sketch, reach, params) => { obliged, gaps }`, with acceptance criteria.

`trame ship <shipment> --by <name>` produces the artefacts (a delivery is delivered, an entry point run, a component
assembled), runs the checks a program makes, records the evidence in `evidence/sdlc.json`, compiles again, and refuses
while an obligation does not hold (requirement "Ship only what holds"), naming each one and its owner; then it runs the
deploying entry points in order (passing on `--promote`, `--accept`) and writes the dossier under `evidence/shipments/`
(named by the shipment, the day and its fingerprint). `--dry-run` stops before deploying. The engine computes each
shipment's pipeline once (`Compilation.pipeline`): the command runs it, `docs/pipelines.md` shows it step by step, with
what runs each step, its status and its latest evidence: read it to see what a shipment still lacks. `trame evidence`
records what a person gives, refused to someone not of the role (or the author, when the role says `notAuthor`); in
`trame dev`, the page gives it too (C4, g146, documents and commands 0.7.0): a card of a check made by hand, a review or
an adoption carries what it takes (`givable`: its verdicts, its signers, a dataset's rows), and its form is recorded by
the engine's API (`evidence`) as the command records it. Each
record either writes is sealed (g72), by the ways the project chooses (C4, g161): add-ons of libs/signatures' extension
point `Signatures` (`#signatures/seals`) in the environment where its commands run, in the order its choice writes
them, the first that seals a record for its signer winning. `SshSignatures` signs with the key git signs the person's
commits with (`gpg.format ssh`, `user.signingKey`) when the person's actor declares it (`keys: ["ssh-ed25519 AAAA…"]`,
the type and the key, without comment), as `ssh-keygen -Y sign` does for the namespace `trame-evidence`;
`Attribution` (the SHA-256 of what the record says) seals every other record. Each record says the way that sealed it
(`signature`); the engine checks it by that way (`SealChecks`) and counts a signature only by a key its signer, or the
agent it went through, declares: a record changed afterwards no longer matches its seal, is not counted, and is an
error naming it. Trame chooses `OurWaysOfSealing` (SSH, then attribution) on a machine, attribution in its scenarios;
an agent in a container thrown away and a runner of GitHub hold no key, and seal by attribution. Each person declares
their own key on their actor, never another's. Whether the keys declared are those GitHub publishes is libs/signatures'
command `keys` (`PublishedKeys`, `SigningKeysOnGitHub`), which Trame's check `KeysAsPublished` runs at each merge. Never write `evidence/`
by hand, and never record evidence in someone else's name: attribute what you run to yourself. An agent gives
evidence for one of a role's people only under a delegation of that role still in force (C4, g115): `trame evidence
<check> passed --by lea --for karim` records it as karim's, `through: ["lea"]` sealed with it (as OAuth's token exchange
names who acts, RFC 8693); without the delegation, or once its day is past, it is refused; `notAuthor` holds for both.
`trame ship --for` names the person a shipment is given for the same way. A delegation is decided, frozen by a
publication; one without a day, or for someone who does not hold the role, is an error, one past its day a warning.
A runner of GitHub records as itself, for the person who started the workflow (D2, g148, ci 0.10.0): a workflow's
settings name the runner (`runner: "github-actions"`, libs/team's actor), the writer writes `--by github-actions --for
"${{ github.actor }}"`, and `trame ship` refuses a check a role signs unless the role delegates to the runner for that
person (Trame's maintainers, Poselia's publishers, until 30 June 2027); `attest: true` has GitHub attest what a job
recorded and published (artifact attestations, Sigstore). `docs/owners.md` says who
holds each role and, for each piece of evidence a role awaits, the command that gives it.

**A change reaches main by a pull request** (D1, g109, ci 0.5.0). The merge into main is a shipment of each project,
`IntoMain` (target `main`), which ships the project's version (an artefact `version: true`, all its code) and follows
its policy (`MergeMode`): a project that publishes applies `Published` (a part of a declaration people decide that is
not published yet is a gap), so `trame publish` runs in the branch, before the pull request. A library's check is its
`NextVersion`. Each project writes, with ci's `GitHubWorkflow`, the workflow that checks a pull request: its settings
(a decision) say `on: { pullRequests: ["main"] }`, the `job` (the name of the check the repository requires) and
`pullRequest: { review }`: the review of the branch written in the pull request (one comment per project, against the
lock of main). Whether GitHub merges is the project's way of merging, a strategy of std's port `Merging` its binding
`OurWayOfMerging` chooses (std 0.44.0, ci 0.13.0): `MergedUnlessDecided` keeps GitHub from merging a pull request that
changes a `trame.lock`, which a person merges; `MergedByAPerson`, `MergedWhenItHolds` are the others. The example's and
Poselia's settings still say the word they published (`merge`), read by nothing. A file written names, at its top, the nodes
it comes from (the artefact, the decision of its settings, the file that declares them: g110, ci 0.7.0); a workflow's
name says its job. The repository's settings are a decision of Trame's graph (`MainBranch`, std's `RepositorySettings`:
the checks, up to date or not, the approvals, the merge method, the automatic merge, merged branches deleted, the
pages), applied by a shipment of Trame (`RepositorySet`): the check `RepositoryRead` reads the repository through std's
port `RepositoryApi` (GitHub's command line on the machine), then the program `apply-repository-settings` sets it and
reads it back, failing on each part that still differs. An administrator of the repository ships it, with their own
token: `./trame.sh ship RepositorySet --by <name>`; `--dry-run` only reads it and says what differs. Work on a branch,
then `./trame.sh pull-request "Title" ["What it changes"] --env Local` (`--env Session` in a session of Claude Code,
whose proxy refuses GitHub's GraphQL): std's command, which Trame takes (g117), pushes the branch, opens its pull request
into main (or finds the one open), says which projects it changes, and asks GitHub to merge it once it holds unless it
changes a lock of the repository's projects (decision `RepositoryProjects`); otherwise its owner reads the review (`gh
pr view <n> --comments`), then merges it with `./trame.sh merge [<n>] --env Local|Session` (std's command): refused
while a check has not passed, it says whose decisions the pull request changes, merges it by the method decided, then
checks main out as the repository has it. Never call `gh` to open or merge a pull request by hand.

A file that runs a shipment elsewhere (a workflow of GitHub Actions, a Bash script) is an `artifact` produced by a writer
of the library `ci` (`GitHubWorkflow`, `ShellScript`), naming the shipment it `runs`, its `settings` (a decision) and
what that place makes available once shipped (`publishes`): the engine computes the plan of the run from the graph, the
writer only gives it a form. What is published, how long it is kept, whether the evidence is kept: the graph says it, a
writer never decides it. Never write such a file by hand; a new place to run is a new writer in `ci`, with its examples.

The programs of the SDLC are a component of the project (its exposure `ProgramCommands` from `#std/tooling`, the first
argument naming the command), whose entry points use the ports `Files`, `HeadlessBrowser` and `RepositoryApi`; a binding
chooses their machine realizations (`CommandsInTheEngine`, `MachineFiles`, `PlaywrightBrowser`, `GitHubCliRepository`)
for the shipment's environment, and another their memory realizations for the scenarios that test them. They are the
project's commands (E3, g116): `./trame.sh <command>` runs one, its component assembled for its environment (`--env`
when it has several), then its program run with the rest of the line, as `trame ship` runs a check; `./trame.sh help`
lists them. Since g119 a program whose exposure is std's `CommandsInTheEngine` runs in the engine's process: the
engine imports it once, it offers its commands, and it reaches the engine's modules (the compilation, the views, the
laws, the lock, the assembly, the evidence, the engine's identity: `EngineModules`) through the prelude's
`runningEngine()`; `trame ship` runs the checks and deployments of such a program the same way. `NodeProgramCommands`
still runs a program as its own, reading Node's command line. A command of the project named like a command the engine
keeps (`init`, `doctor`, `help`, `manifest`: the decision `KeptCommands`), a view or another of its commands would
never run: an error of the graph (`command-hidden`). Named like any other command of the engine, it replaces it for
that project (g119): the engine asks the project first, and runs its own only when the project has none of that name. Never run an assembled program by its path (`npx tsx out/local/…`): type
its command. A library may offer commands too (std's `LibraryCommands`: `pull-request`, `propagate`; E3, g117): a
project runs one when a binding of its own chooses it (`follows: [Command]`), with a function of its own for each port
of its settings (std's `PullRequestSettings`, `PropagationSettings`: the project's decisions, never a value of the
library), and the realizations of its ports in the binding's environments; `trame <name>` assembles the library's
component with the commands chosen there and nothing else. Governance is rules: a `rule` applies a requirement of
`#judgment/rules` (`Reaches`, `NeverReaches`, `Linked`, `WithoutEffects`, `WordsOf`) with its `params` (a direction is a word
of the vocabulary `Directions`: `way: "in"`), and `serves` a goal or is applied by an ADR that says why. A broken rule is an error, unless the rule says `severity: "warning"` while the project gets there.

**The engine is a provider** (E3, g124–g127, std 0.28.0). A command reaches the engine as it reaches GitHub: through
std's ports of the engine's primitives (`#std/engine`; so far `TheProject`, the project at hand compiled at the day its
line says: what a view receives, the graph as `graph.json` and `snapshot.json` write it, where its files are), realized
on a machine by `ProjectInTheEngine`, which reads the API the language defines (`EngineApi`, through the prelude's
`runningEngine().api`), and in a scenario by `ProjectCompiledHere`, which compiles the project the scenario names
(`ProjectOfTheScenario`) through the engine that plays it: what a command computes is played on a real graph, only the
platform in memory. Name that project by its package and a path in it (`#commands/samples/small`, g125): a library's
scenarios are played again in every project that imports it, from its version, which carries only its sources; the
project lies under `src/`, and keeps its runs beside the library (g126). The engine runs while it compiles and while a
command runs; the API grows with a generation when a command needs more. The commands every project runs are written
once in `libs/commands` (`#commands/*`; `plan` so far): a project takes one by a binding in the environment of its
machine (`follows: [Command]`, with `ProjectInTheEngine`), and its `trame plan` runs the library's, in the engine's
process. Since g139 a project takes them whole: libs/commands' composition `CommandsOnAMachine` (the commands, with what
they need on a machine: the engine's project, the files, the clock, the output, the server, libs/documents' syntaxes,
formats and page files), taken by a choice of its own in the environment where its commands run (`takes`), which
`trame init` writes in `src/taken.ts` with the decision that adopts the library's; since g140 the engine keeps none of
plan, build, snapshot, view, payload, export and dev: every project runs libs/commands'. A command of the project named
like a view is asked before it (g139); `trame view <name>` asks the view. A check may run such a command (`runs: Plan`, g127: `trame ship` assembles the library's component with the
commands chosen there): Trame's `PlanRunsInTheEngine` proves `ProjectInTheEngine` in each merge into main. Code leaves
the engine by a move, never a copy: the engine's `amend` compares two builds with libs/commands' `BuildComparison`
(g130), the one comparison. Since g132 a compiled project gives
the documents of its views (`documents()`: each view's, those of each node too, with `places`, where each card is,
a library's node in the library's documents) and one view's (`view(name, arg)`: its document, or a word of the
prelude's `ViewRefusal` with what was asked and what is known, which the command says in its own words). libs/commands 0.3.0 holds `build` and `snapshot`, which write what the views
give with libs/documents' renderers, character for character what the engine's wrote; Trame takes plan, build and
snapshot (`CommandsWrittenOnce`). A component that names no environment is offered to other projects (g133): the
library that declares it takes its own composition too (g139), and a choice of a project may take its own offered
commands.

**The page is libs/documents'** (g136–g137, documents 0.5.0, commands 0.5.0, std 0.32.0–0.33.0). Its HTML, CSS and
SVG, its look (decisions a project amends: `Typography`, the measures, the drawings), its words (`PageWords`), `Page`
(given the program by the command, which the engine bundles from the project's own assembly since g139, `ProjectPage`:
the project's environment of a browser where it takes libs/documents' composition `ThePageInABrowser`; the program's
name, the graph packed by `GraphPacking`;
what it writes read back by std's `LanguageReading`, which reads a text too since std 0.32.0: `readText`), and its
program, the component `PageApp` (`documents/browser.PageApp`), which names no environment: each project assembles it
for its own environment of a browser with the realizations it chooses (the library offers the browser's), and the
engine bundles it (`TheProject.page()`). A component whose exposure no environment of its project realizes is offered
so (the component kind, g137), as a library's commands are. Trame chooses the browser's realizations in Browser
(`TheBrowserRunsThePage`, which takes `ThePageInABrowser`), the sheets beside the library and gzip on the machine
(`PageMadeOnTheMachine`), and std's reader in Local too. The page's
commands are libs/commands': `payload`, `export`, `dev`, on the engine's API (g136: `documents({ perNode })`,
`payload(documents)`, `candidates(history)`, `at(date)`, `title`, `bundle(mode)` in a fresh process, `watch(changed)`,
which says what it watches since g137, `amend(asked)` on the project a command runs for; `page()` and `program` on the
API) and on std's module `running` (`TheClock`, `Waiting`, `HttpServing`, `LinesPrinted`, realized on a machine by
Node.js, kept in memory in a scenario); what the last change changed (`PayloadDifferences`), a date's documents as
today's (`SameAsToday`), trame dev's port and pause (`DevPort`, `DevDebounce`) moved there. Trame takes the three
commands (`CommandsWrittenOnce`); the engine's own are gone since g140. Since commands 0.9.0 an exported page carries
the day of its line only, rendered once (`RenderedPayload`, which `payload` uses too; ADR `ExportedForItsDay`): its
earlier days and versions are where the repository keeps them (std 0.46.0's ADR `HistoryWhereTheRepositoryKeepsIt`),
and the page links to each place an add-on of std's extension point `EarlierVersions` gives, as the project chooses:
`HistoryOnGitHub` gives the commits of its branch that changed its documents, from the place it decides
(`PlaceOnGitHubSettings`; Trame's `OurPlaceOnGitHub`, chosen by `OurHistoryOnGitHub` and `OurPlaceChosen`). None
chosen, no link. `trame dev` offers every date the graph changes at, on a machine.

**A command declares its line** (g135, std 0.31.0). Its trigger says its help, its arguments in their order and its
options: `command("view", { help, arguments: [{ name, meaning, optional }], options: [{ name, meaning, takes }] })`;
its entry point's document presents them, and `trame help <command>` too. std's exposures (`CommandsInTheEngine`,
`NodeProgramCommands`) read the line by it (`CommandLineRead`: the words before any option are its arguments, an
option is the long option of its name, `LongOptions`), refuse a line that lacks an argument or names an option nobody
declares, and hand the command its arguments and options by name (`body.arguments`, `body.options`, the language's
`CommandRequest`), the line as typed in `body.args`. The options of every command are std's (`StandardOptions`, never
declared again by a command): `--format`, the format the documents a command answers are written in. A command that
answers documents returns `{ documents, places? }` (std's `DocumentsAnswer`; `places` computed only when a format
links) and the exposure writes them in the format the line names, among those the project chose on std's extension
point `AnswerFormats`, the first when it names none: libs/documents' `AnswersAtATerminal` (`text`) and
`AnswersInMarkdown` (`md`), std's `AnswersInJson` (`json`): libs/documents' composition `AnswersInEveryFormat`, which
`CommandsOnAMachine` takes. The engine leaves `--env` and `--at` out of the line it forwards to a project's command.
libs/commands 0.4.0 holds `view`, which every project takes, and the words of a refused view.

Reading a language is a primitive of the engine too (g128–g129, std 0.29.0): a `language` node's reader may be std's
port `LanguageReading`, which `ReadByTheEngine` realizes with the engine's reader (`EngineApi.reader`). The languages the
engine reads for every project are std's (`#std/languages`: `HtmlMarkup`, `CssStyleSheets`, `TypeScript` since std
0.34.0 (g138) with its `WorldGlobals` and `TypeScriptLibraries`, and `TreeSitterQueries`, the standard their queries are
written in; the syntax elements of TypeScript are `#std/typescript`, with which Trame's writer composes its programs and
libs/documents' page its scripts): a syntax element of any library names them, and what it writes is read back
where the project's build evaluates, once a binding of the project chooses `ReadByTheEngine` there (Trame's
`StdLanguagesRead`, std's `ReadInTheEngine`). The language the documents are written in is the one the views speak:
`libs/documents` declares it as a port, `DocumentLanguage` (its tag and its marks), with `Dates`, `Lists`,
`Punctuation` and `Units` over it, and decides it since documents 0.6.0 (`DocumentsWrittenIn`, realized by
`InTheDecidedLanguage`, which every project takes: `DocumentsInTheirLanguage`); Trame's `Language` keeps the tag of its
catalogs; the engine's `g.lib`, the renderers and the page read the library's nodes. The renderers are the library's since
g131 (documents 0.2.0): `Rendering`, one walk of a document given a syntax; the ports and renderers of files and of the
terminal (`FileSyntax`, `FileRendering`; `TerminalSyntax`, `TerminalRendering`) with Markdown and Mermaid, and the
terminal's text; `Common` and the renderers' words (`RenderingMessages`); the format decisions and the `Palette`, which
a project amends in its graph; the page's renderer in HTML too since documents 0.5.0 (`PageRendering`). Trame's
reference syntax (`module.Name`) is
std's (`ReferenceSyntax` in `#std/engine`, std 0.30.0). libs/commands writes its lines with the library's
`TerminalText` (commands 0.2.0).

## 5. The rules the build enforces

- **Everything is in the graph.** A value, a name, a choice that a person could change lives in a node, with its meaning.
- **A value changes by amendment** (since g85): a kind says how each of its fields changes (`changes`: chosen, cited,
  code). A chosen value is amended (`trame amend`, or by hand with `amend(…)`) and approved by its owner; a cited one
  only with its new source; code in the code. Never edit a decided value in place: amend it. A value nobody decided
  (`TODO`) that was published is decided by an amendment too, dated the day it is decided. An amendment of a body
  (`body: (previous) => (deps) => …`) is composed with it wherever it runs: wired, and in a program assembled while it
  is in force (g105); a body is amended in the code, never from the page or the line. A part nothing reads any more is
  taken out by a removal (g166, kind `removal`, ADR `RemovedByARemoval`): `removal(Target, "value.pullRequest.merge", {
  owner, why, from, until })` claims the part at its path, and the engine takes it out of the value (the key gone) while
  it is in force; the target's owner approves it, as an amendment. A whole node leaves by a repeal, never a removal.
- **A publication freezes what people decide** (D1, g108). `trame publish` freezes in `trame.lock`, part by part, what
  each declaration's kind says people decide: its fields chosen or cited, and what is *stated* (the title and
  description of a goal, an ADR, an assumption, a decision, a requirement; an ADR's reasons; an amendment, a repeal, an
  approval whole). Code stays free, held by what verifies it: a function's body, an implementation, an entry point, a
  scenario, a binding. A frozen part changed is an error naming how it changes: an amendment for a value, a new node
  that repeals it for a statement; `--migrate "why"` publishes again a form (a statement reworded, a declaration
  published before its parts were), never a value. A project shows it publishes by applying `Published` in the policy
  of the shipment that merges into main: a part not published yet is then a gap. A project chooses the parts it
  publishes (g165, judgment 0.6.0, ADR `PublicationChosen`): the obligation that applies `Published` names them by kind
  (`params: { parts: { [KindName.goal]: true, [KindName.decision]: [DeclarationPart.statement] } }`: every part of a
  kind, or those named, a field or the statement); a kind not named publishes nothing, and without parameters every
  part is published. `trame publish` freezes those parts, `trame.lock` holds them still, and any other part changes
  freely (judgment's rule `PartPublished` says which; the engine reads the choice from the project's own obligations).
  The example and Poselia publish everything; Trame, std and the libraries (geometry aside, its owner's) publish what
  they state and record, judgment 0.6.1's `StatementsAndRecords`: goals, ADRs and assumptions whole, the statements of
  requirements, SLOs and decisions with what a decision rejected, standards, quantities, actors, roles and records.
- **A value holds at every date** (C5, g106). Only an amendment has an end (`until`); the day after, its target is as
  its declaration and the amendments then in force make it. An amendment that ends over a value nobody decided is an
  error to that value's owner, now; the amendment's owner is warned as its end nears (`LanguageSettings.amendment`). A
  program assembled before a dated change that reaches it switches at that day: the assembly compiles the graph at each
  such day and the program answers by the day (`TRAME_TODAY`, or today's in UTC). Try the other side with
  `TRAME_TODAY=<day>` on the program.
- **Graph or data.** What the project decides and ships with a version lives in the graph; what the product writes while
  it runs (for its users, or for the people of the project through entry points of their own: a platform service) is an
  entity (section 5c). A value people steer while the product runs is never a decision.
- **No literal in a body**, nor in a kind or a view: each one is an error, with its place. Where a value goes:

  | The value is… | It goes in… |
  |---|---|
  | written in a published text (HTTP status, ISO format, a constant of an algorithm) | a `standard`, citing its source |
  | chosen by someone, with alternatives | a `decision`, with its owner and what was rejected |
  | an operation several bodies share (first element, a count, joining texts) | a `structure`, with its laws |
  | one of a closed set of words | a `vocabulary` |
  | words said to people | a `catalog`, in its language |
  | what a number measures (a duration, an amount of a currency, a ratio) | a `quantity` (std's `Time`, `Ratio`, or the product's own), its values typed `Quantity<typeof Q>` |
  | a name the engine and the language both read (a kind, a view, an edge, a report) | a vocabulary of the prelude |
  | private to one function | that function's `constants` |

- **A body receives what it needs as parameters** (its `deps`): it imports only the prelude's public API
  (`#trame/kernel`) as a value, and types from anywhere. A body that keeps what it computes beyond its process names
  `OwnCode` (from `#trame/kernel`) among its dependencies (g169): the wiring gives it the fingerprint of the code that
  runs when it is wired (its own and all it wires, as written and amended, the values a run decides for itself, the
  language and the prelude), which it keeps what it computes under. The engine's readers keep their readings so (g170). A body in a file is
  `code.file<typeof import("./code/x").default>("./code/x.ts")`; the file default-exports `(deps: Deps) => api`. A
  requirement's rule is a body too (since g79): `body:` with what it reads in `deps`, never a node named inside it;
  called, the node is the rule its dependencies make.
- **Quantities do not mix** (since g80): adding, subtracting or comparing two quantities, or multiplying them when
  neither is a ratio, refuses the build as a type error does. Declare a new quantity rather than mix two.
- **Only implementations touch the platform** (files, network, clock, DOM, storage). A function that implements a port
  touches nothing. A realization does no more than its ports promise (their declared effects). A port may say what each
  method may do (`declaredEffects: { read: […], write: […] }`, since g82): a body then has the effects of the methods it
  calls on its parameters; hand a parameter on whole and it has them all. Since g83 an implementation is held to what
  its body reaches (the modules and names it imports, the globals it reads), against the judgment's `PlatformEffects` and the
  `declaredEffects` of the packages of the graph: what nobody describes, or more than its ports promise, is an error.
  Wiring hands each node only the methods it calls of each port. A command another system interprets (SQL, a shell
  line, a URL) is a `Command<E>` of the judgment, made only by its `Commands` and marked with what it may do (since g84):
  a port's method says which it takes, a cast that makes one refuses the build, and a scenario proves the resource
  refuses the rest.
- **A body's contract** (P4, g144): every body owes the same checks whatever its language (the prelude's `BodyCheck`:
  grammar, literals, imports, platform, effects, parameters, gives, types, text-as-code, read-back). A `language` node
  says how its driver answers each one (`answers: { grammar: "query", effects: "analysis" }`, words of `CheckAnswer`);
  the engine keeps only an answer it can keep (a query whose captures its queries hold, Trame's `AnsweredByQueries`; an
  analysis it has, `AnalysesOfTheEngine`: TypeScript's; a tool, none yet): one it cannot is an error of the language
  (`answer-unkept`). A check a body's language leaves unanswered warns on that body, to the language's owner
  (`check-unanswered`), even where it means nothing (a style sheet's types): a project raises or bears it. TypeScript:
  a dependency passed and never used is warned (`dependency-unused`; an edge its kind passes, a syntax element's
  standard, aside). Terraform: the modules a module calls by a local path are read and checked with it; what it asks a
  platform for (a resource, a data source) is held to Trame's `TerraformEffects` and its implementation's ports; what
  the graph passes each variable has the type it declares (`TerraformTypes`). YAML and Bash are std's languages (std
  0.36.0, `YamlDocuments`, `BashScriptsRead`, with their standards, ci's until then): ci's writers name them, their
  examples are read back in them, and `trame ship` reads back the file a writer writes before writing it (g145).
- **Types are read by their structure, and checked by TypeScript 7** (B3, g162–g163). The static reading gives each
  declaration's type arguments and each callable node's arguments and answer by their structure too (the prelude's
  `TypeShape`: `decl.typeShapes`, `decl.signature.shapes`), and the kinds compare structures (`sameShape`; a decision's
  keys named by `recordKeyOf`), never a type's text. Checking the types is the port `TypeChecking`: TypeScript 6 in the
  engine's process (`CheckedByTypeScriptSix`) or TypeScript 7.1 in a process of its own (`CheckedByTypeScriptSeven`,
  which Trame chooses: under a second for Trame's graph, against five), given the engine's options and files as the
  project's configuration, written nowhere; the declarations are still read by TypeScript 6 (ADR "Types checked by
  TypeScript 7"). The compiler's options are the decision `TypeScriptOptions`, in a tsconfig.json's form: `trame
  manifest` writes each project's tsconfig.json from them and from where the engine leads each name (std 0.47.0's
  `TypeScriptConfiguration`), so that an editor reads the project as the engine does. A package installed beside
  another version of itself says the name it is installed under (`installedAs: "typescript7"`, npm's alias, std
  0.47.0's `NpmManifest.alias`).
- **No code made of a text** (since g82): `eval`, `Function`, a value's `constructor` refuse the build, anywhere.
- **A technology is chosen in one node**: a binding, which follows a pattern (Strategy, Adapter, Bridge, Abstract
  Factory, Repository) and is checked against its shape. Code that uses a port never names what answers it.
- **Every choice has its reasons** (the law of choices, g130): a binding that no architecture decision of its project
  applies is an error since g155 (`choice-unbacked`, a warning before). Write the ADR (its context, what it rejected) and list the binding in its
  `appliedBy`. A choice made with what a library offers may adopt the library's decision (`adopts: [ToolingAsPorts]`,
  imported by its package): its reasons become the project's, and the project's ADR still applies its own bindings. A
  project adopts only a library's decision; its own it applies (`adoption-not-of-a-library`: a decision of the same
  project as the one that adopts it, so a library's decision adopts std's in std too). An adoption is its
  owner's act (since g141): `trame evidence <adr> adopted --by <owner>` (or one of its team, a library's too since g142) records it,
  sealed, tied to the fingerprint of what it adopts as it is; until then the owner is warned (`adoption-awaited`), and
  again when a version of the library changes what it adopts (`adoption-stale`): adopt again, or decide otherwise.
  Every project of the repository backs each of its choices; the example's and Poselia's are published.
- **A composition is taken whole** (since g139): a library offers a choice that names no environment (a composition),
  with its patterns and its reasons; a project takes it by a choice of its own, `binding({ owner, takes: [X],
  environments: [Local] })`, which chooses what the composition chooses there, and an ADR of the project that adopts
  the library's decision (`adopts`). Its patterns judge what it chooses itself; each composition is judged on itself,
  and what a project receives only through one is judged where something verifies it (Trame's checks). A component that
  names no environment is assembled where its exposure is realized. `trame init` writes what a project takes
  (`src/taken.ts`): libs/commands' `CommandsOnAMachine` where its commands run, libs/documents' `ThePageInABrowser`
  where its page runs (the environment that realizes the exposure, or one of that name, or a new one), the libraries
  they need, and the decision (Trame's decision `WhatAProjectTakes` names them). The language the
  documents are written in is libs/documents' decision (`DocumentsWrittenIn`, documents 0.6.0), which Trame takes too.
- **An extension point takes add-ons** (since g120): a port declared with `extensionPoint<C>({ … })` is answered by every
  realization one choice makes in an environment, in the order that choice writes them (pattern `Plugin`); what depends
  on it receives the list (`readonly C[]`), none when nothing is chosen, each add-on whole, with every effect its
  contract declares; two choices that extend the same point in one environment are an error
  (`extension-order-ambiguous`). The commands the engine keeps take add-ons this way: `trame doctor` asks what the
  realizations of std's `MachineNeeds` ask (Trame: `PlaywrightBrowserInstalled`), `trame init` calls those of
  `ProjectRepairs`; each runs whatever the others did, and the command ends in failure saying which failed. A check
  that names the command (`command: EngineCommand.doctor`, g122) proves the project's add-ons: `trame ship` runs the
  command. The engine's own questions are add-ons too, of its extension point `EngineNeeds`, chosen in Trame's graph
  (`EngineQuestions`) and assembled into it: asked always, even where no graph loads. A provider's add-on lives with
  its adapter and its package (Playwright's with std's `PlaywrightBrowser`); a question a command needs moves with the
  command; a question of the machine that belongs to no provider is in `libs/machine` (`SystemSupported`,
  `NodeRecentEnough`, `GitInstalled`), reading what the project requires through its port `WhatTheMachineRuns`, which
  the project realizes with its decision (Trame's and Poselia's `OurMachines`; Poselia's previews and public versions
  require its check `MachineAsked`, which runs `trame doctor`).
- **A choice is a concept.** When there are several ways to do something, and someone could choose another, name the
  concept: a port, its strategies (its realizations) and a binding that says which one applies where, as Trame does for
  technologies. A choice of value stays a decision, with the options it rejected. What nobody would change is just code:
  do not make a concept of it. Where amendments of the graph go, how a package is fetched, how evidence is sealed (libs/signatures, g161), how a
  pull request is merged (std's `Merging`, 0.44.0): each is a port with its strategies, the first one in place, the
  others to come. A realization is reached through its port (g155): a node other than a scenario that depends on a
  realization itself chose it where no binding sees it (`realization-reached-directly`, an error); several strategies
  that answer together are an extension point's add-ons (Trame's `OriginSources`: each origin of a package its source).
- **Every branch is classed** (g155, ADR `EveryBranchClassed`). Every body owes the check `branches` (TypeScript answers
  it by the engine's analysis, std 0.45.0): each if, conditional expression, switch, logical operator outside a condition
  and catch of an entry point, a function, an implementation, a rule or a syntax element (`BranchesOfCode`; syntax
  elements since g167) is read with what its condition reads of the body's parameters, and classed by what the graph
  passes under each (`WhatADependencyGives`: a decision is decided, a port's answer is an answer, a value read of a port
  that does nothing to the world is a setting; what the body receives when it runs is data, but a writer's settings,
  the argument the engine gives a writer after the plan, are the artefact's decision: decided, since g167), in this
  order: **word** (a decided value compared with a word: a strategy hidden in the body, refused as
  `strategy-hidden`, `BranchesRefused`), **rule** (a decided value against data: `fee > cap`), **data** (what the body
  receives, or a port answers with it), **decided** (a flag or a threshold alone), **answer** (what a port answers
  alone, a failure caught), **own workings** (nothing the graph passes). The view `switches` (`docs/switches.md`)
  catalogues them (the branches a decided value decides listed, the others counted by node); a decision's or a port's
  card lists the branches its value decides, a code node's card counts its own.
- **The scenarios run each branch both ways** (g156, ADR `BranchesRunBothWays`). The analysis records where each branch
  is reached and where each of its ways starts; a scenario is played inside a measure of the code it runs, alone
  (Trame's port `CodeCoverage`, the graph's `played`), and what it counted is kept with its run. A branch of a class
  `BranchesTested` names (a rule, data, a decided flag or threshold), in code a scenario verifies, of which a way no
  scenario took is a warning (`branch-untested`), with the way left (a line, the way not written, never run). Measuring
  is a strategy (ADR `MeasuredByV8OnTheMachine`): V8's coverage through Node.js's inspector (`V8Coverage`, since g157:
  counts taken before and after each scenario, each place found through tsx's source map; judgment 0.4.0 describes the
  inspector); each take adds to every measure open, so a measure inside another leaves it whole. V8's counting is the
  process's, and so is its state (g165): every copy of `V8Coverage` (the engine's generation's, the project's) shares
  it through the prelude's `processWide`; before, Trame's own scenario of the measure turned V8's counting off under
  the engine's when it closed, and what was measured after it had no counter for its blocks. While V8 counts, no
  code runs optimized (a build took twice as long in g157) and a function compiled before it counts has no counter: since
  g158 a build counts nothing, and **a measure is made on demand** (ADR `MeasureAsEvidence`): `trame coverage --by
  <name>` (libs/commands', which every project takes) asks the engine's API, which starts the engine the project pins
  again, through the launcher (g160: during an advance the generation in place measures, the candidate's own code being
  the code measured), with its kept command `measure` (V8 counting throughout, from before the project's code is read; a
  run kept with its counts given back), then records what it found as sealed evidence of whoever asked (`evidence/coverage.json`, `MeasureRecords`),
  each node's in place of the one before. Every build reads the measure that speaks of a node's code and of the runs of
  the scenarios that ran it as they are; code no measure speaks of awaits one (`coverage-awaited`, one warning to each
  owner). A project that wants a current measure at each shipment requires a check that runs the command (`runs:
  Coverage`): Trame's `NextGeneration` requires `CoverageMeasured`, so a generation ships measured; since g159 `trame
  ship` gives a check's program that runs in the engine the acts a command of the project has (`ProjectActs`: amend,
  evidence, bring back, record a measure), so the measure it makes is recorded. The view
  `switches` says how the scenarios ran each branch; a code node's card, how many of its branches run both ways. Since
  g164 a rule's cases are measured too (ADR `RulesCasesMeasured`): its acceptance criteria and the examples of a rule
  that constrains another are played inside the measure (the graph's `measured`, never kept: they run at every build),
  and a rule they play is judged as code a scenario verifies; since g167 a syntax element's examples are its cases the
  same way. A scenario may decide a value for itself (ADR
  `ScenariosDecideForThemselves`): `given: [decides(MarksWhen, { still: false, moving: false })]` (`decides` from
  `#trame/kinds/scenario`, typed as the decision's value) wires it so in its run only, whatever depends on it receiving
  that value, to play the way a decided flag or threshold is not set to; a decision given that nothing it runs reads is
  warned (`given-unread`).
- **Words are in catalogs**, in the language they are written in; a count uses `plurals(language)` with each form
  written; lists use `Lists`; dates use `Dates` (`#documents/language`, since g129). A product in several languages has
  one catalog per language, each translating the first (`translates`), and chooses the catalog of the language it
  speaks when it runs. A library says the language of its own words in a decision of its own (libs/commands' and
  libs/documents' `WordsLanguage`): a catalog never borrows the language another library decided for its words.

## 5b. Packages and libraries

**Every package names what it uses** (ADR "A package is used by its name", g87–g89). The language is a package: a
project imports `#trame/kernel` and `#trame/kinds/<kind>`, never `../../kinds/<kind>`; its kinds and views are the
language's, from the generation it pins, and `trame.json` lists only those it carries besides. `./trame.sh manifest`
writes the import map of `package.json` (`#trame/*` through the link `.trame/trame` to the pinned generation, which an
advance moves with the pin; `#std/*` to the library or its frozen version) and `"type": "module"`. A relative import
that leaves its package refuses the build and says the name to write. Trame's repository is the language's home: its
own files reach `kinds/` and `trame/` where they are. Where a package comes from is std's port `PackageSources`, each
origin an add-on of std's extension point `OriginSources` (std 0.50.0): a local path (`LocalPaths`), the registry of
the machine (`LocalRegistry`), npm's (libs/npm's `NpmRegistry`, since g172). `./trame.sh init "Title" --by <owner>`, run in an empty directory,
starts a project: its `trame.json` (the generation that runs, the libraries the language's home uses), a first module
with its goal, this guide and the skill, then its manifest. Since g91 a project's graph references the packages of Trame it uses, each a `package` node that says how it joins
the graph (`joins`: the language, a library), where it comes from (`from`: a word of std's `PackageOrigins`, by its
path or from the registry of this machine) and its path (`at`); `trame manifest` places each one by its origin and
writes `trame.json` from them (the language as the engine to run, `.trame/trame`; each library as placed, `{ at,
version }`): a derived file, like the import map. The engine leads `#trame/*` to its own language, and the
names of the project's libraries to their sources, when it loads a project: a package published once is read with
whichever generation and libraries read it, as a peer dependency (g91–g93), and bundled the same way: `trame deliver`
and `trame ship` lead esbuild by the names the engine leads (g95), so a page holds one language and one version of
each library; and a program Node.js runs leads them too: beside each program assembled, its launcher (`<name>.node.ts`,
g99) writes where each name leads, from the program, has the prelude's `trame/leading` lead them, then imports the
program, so it runs the same here, in a CI or by hand. Since g100 each origin says which versions it holds (the
versions frozen beside the one a path reaches, those in the registry): a reference behind the newest is warned, and
`trame upgrade [package…]` writes it again at the newest, then runs the manifest. Since g92 a version is published to the
registry of this machine (`~/.trame/registry/<name>/<version>`, the decision `LocalRegistryPlace`): by `trame release`
in a library (run on a version already frozen, it publishes it), and by the promotion of a generation, with its
language copied for real, so a project that runs it from there keeps the language it was frozen with. `trame.sh`
runs `trame.mjs` beside it (since g172: the launcher in JavaScript, which each generation is frozen with and a generation
installed from npm gives as its command), which installs a published engine's packages the first time it runs it; when a
project's own packages are missing (a repository just cloned) it asks first `trame install` of the engine it belongs to,
or its home pins (g174, ADR `InstalledByTheEngine`): the engine installs, from their lockfiles, the packages the project
reads where they lie, by the rule a run plan follows on a runner (`PackagesWhereTheyLie`: the repository's, each
library's, each project it reads besides, the project's), through `PackageInstalls.restore` (npm's clean install).
What a project reads besides its libraries is said once (g175, ADR `ReadsSaidOnce`): `RepositoryProjects.reads`
(Trame reads the example and `examples/staged`, which its scenarios compile), which a propagation carries first and the engine
reads through the port `ProjectsRead` (`ReadAsTheRepositorySays`); a workflow's settings list no directory besides. `libs/geometry` ran entirely from the registry
(g102) until 18 December, when its links, kept in git, led to one machine's registry: it reads its references by
their paths in the repository since, as every library. The example and std keep a written pin, which an advance moves.

A library is a Trame project another project imports (ADR "A library is a Trame project, imported by path"). The
project names it in its `trame.json` (`"libraries": { "std": "../std" }`, or `{ "path": "../std", "version": "0.1.0" }`
for a frozen version) and imports its nodes by name (`import { Counts } from "#std/algebra"`); `./trame.sh manifest`
writes where the name leads into `package.json`. A path into a library is refused. A project's own name (its
directory's, which `trame release` publishes it under) leads to its own sources, in the engine and the manifest (g114):
a library it imports may name it (team's workflow is written by ci, and ci imports team). `./trame.sh release 0.1.0 "what" --by <name>`,
run in a library, first ships the library's version through its own graph (since g101: the shipment that ships an
artefact `version: true`, `NextVersion` in std, ci and geometry; its policy derives from all the library's code, std's proves its
functions verified, its requirements served, its decisions applied, its rules held, its packages safe), freezes nothing
while it does not hold, then freezes the version under `releases/0.1.0/` with its documents, without the modules the
version leaves (g171: its making, so a version carries no identity and imports no library only its making needs; a
module it carries that imports one of them refuses the release). The record of a release is
not part of the version it records (g102): once released, the version as it is still holds. Then, at the repository's
root, `./trame.sh propagate --by <name> --env Local` carries it across the projects the decision `RepositoryProjects`
names (std's command, g117): each after the libraries it imports and what it reads, upgraded, its workflow written again
where a reference moved, its documents built (the example at `TestDay`); it stops at the first step that fails. In the project's graph its modules take the library's name
(`std/algebra.Counts`): the project's nodes depend on them, the kinds read them, but the project's documents only link
to the library's, its issues are counted apart (the index, the build summary) and its lock leaves them out. A library
builds its own documents (`cd std && ../trame.sh build`).

**Trame in public: npm** (libs/npm 0.4.0, std 0.53.0, ci 0.16.0, team 0.4.0, g172–g173). Each library's newest version and
Trame's newest generation are published on npm under the names of libs/npm's catalog `TrameOnNpm` (`@acsai/trame` for the
language, a generation numbered `0.<n>.0`; `@acsai/trame-<name>` for each library; the scope `@acs` is someone else's,
whence libs/npm 0.4.0's amendment `NamesUnderAcsai`): published with libs/npm, so that an
engine installed from npm reads it; libs/team, the people, is named nowhere and stays the company's (its catalog of
names is repealed). The source of the origin `npm` is libs/npm's `NpmRegistry`, an add-on of std's `OriginSources` over
npm's command line (`NpmCli`, `NpmOnTheMachine`), which the engine takes too (g172, Trame's ADR `ProjectsFromNpm`): a
version is installed in the project's `node_modules`, an exact dev dependency (`InTheProjectsModules`), the language
first; a manifest says how Node.js resolves the names a package's files import (`imports`: its own, and each package of
Trame it reads, by its name on npm; `exports`: what it offers by name), the packages of Trame it is read with
(`peerDependencies`, from the least version its graph names) and those it runs with. Which versions a project froze and
what each publishes is a strategy of libs/npm's port `FrozenVersions`: `ReleasesOfALibrary` (a library's releases, its
sources), which each library takes with the command in libs/npm's `PublishedFromAMachine` (adopting
`PublishedUnderTrameNames`), and Trame's `GenerationsOfTheLanguage`: a generation's program, the engine's sources it
reaches (its `engine.json` records them since g172, `reaches`, never Trame's making nor its people), the language
archived with it, its launcher `trame.mjs` as the package's command (`npx trame`) and the guides, its libraries as
dependencies at their very versions (Trame's ADR `TheEngineOnNpm`). Since g172 a program names a library's modules by
the library's name (`#std/tooling`), so the engine reaches its libraries through its manifest wherever they lie; the
engine's own files keep the libraries it was made with, even installed inside the project it reads. Each library ships
`OnNpm` from its workflow `<name>-npm.yml`, Trame from `trame-npm.yml`, at each push on main, on Node 24, by npm's
trusted publishing (ci's `packages: true`: the workflow's identity proves who publishes). npm attaches a publisher of
trust only to a package it holds: a person brings the repository onto npm once, from a machine, logged in to npm, with
one command at its root, `./trame.sh npm-publish-all --first` (libs/npm 0.3.0, Trame's ADR `PublishedFromTheRoot`):
it runs `npm-publish --first` in each project npm names (the repository's projects, `RepositoryProjects`), the language
last, which publishes the package's first version, then attaches to it the workflow its graph declares to run its
shipment to npm (`npm trust github`, npm 11.15.0 or later, a second factor) unless npm trusts one already; a project
that declares none (geometry) is published by hand, from a machine, each time. Until a package is there, its workflow
says so and publishes nothing; run again, the command publishes what npm does not hold yet and stops at the first
project that fails. Never run `npm-publish` or `npm-publish-all` for someone: they publish in the name of whoever is
logged in to npm.
Outside the repository, `npx @acsai/trame init "Title" --by <owner>` in an empty directory starts a project from npm (init
asks the origins which one placed the engine that runs, std's `holds`, and references the language and the libraries
the engine was made with from there, those the origin holds, placed before the manifest), then `npx trame build`.
geometry has no workflow: it publishes from a machine only.

Before writing a structure, a standard or a pattern, look in `std/` (its `README.md` lists its modules): a generic
node goes there, with `serves` naming the library's goal; what only one product needs stays in that product.

## 5c. The data a product keeps (`libs/data`)

What a product keeps outside the graph from one version to the next is described once, as an `entity` (ADR "An entity
is described once", C3): its `fields`, each with how it is stored (`stored.text()`, `stored.number(SwissFrancs)`,
`stored.word(Chargers)`, `stored.reference(KeptReservation)`, `stored.list(…)`, `stored.optional(…)`), its `key`, the
name it is kept under (`keptAs`), and the `changes` its owner decided since a version deployed (`renamed`, `dropped`,
`defaults`). `EntityOf<typeof KeptRefund>` is the type of a value; never write that type by hand.

- **A deployment keeps its description.** `trame ship` records, for a shipment that deploys, the description of each
  entity it reaches (since g104; only one that deploys, g105). From each version kept, the entity computes the
  migration to its description as it is: a field added optional (or with a default), renamed, dropped as said, made
  optional, a word added to its vocabulary. What it cannot decide (a field added without a value, a type changed, a
  field gone unsaid, a key changed) is a hole of its owner, and an obligation of the family `Migrated` keeps the
  shipment on it.
- **Wired, an entity gives its model**: its fields as stored, their names as values (`refunds.names.reference`), its
  version, its migrations. The code names the entity, never a table, a column or a key in a text.
- **Kept whole** (one value: a person's breath): the port `Documents`, `DocumentsInPreferences` keeps it in std's
  preferences as JSON with its version; read migrated and checked, or nothing.
- **Kept as many** (records): the port `Records` (`prepare`, `find`, `insert`, `update`, `count`, `transaction`; since
  data 0.8.0 `where`, the records whose fields hold given values, and `remove`, each kept to the caller's own);
  `RecordsInSql` over the ports `SqlDatabase` (a database: the library's `SqliteInMemory` for scenarios, a product's
  own in a file or a server) and `TableDialect` (`SqliteTables`, `PostgresTables`), what a new table starts with by
  `InitialRecords` (`StartEmpty`, or the product's). A deployment runs an entry point of the SDLC that `prepare`s each
  entity (the example's `prepare-storage`): the table is created, or migrated from the version it holds (kept in the
  table `data_versions`); a store also makes it ready the first time it is used where nothing deployed it.
- **What a new table starts with** is the entity's `seed` (typed by its fields), where a binding chooses
  `SeedOfTheEntity` (a scenario's database, a developer's), `StartEmpty` elsewhere (data 0.3.0). A deployment keeps the
  seed's fingerprint; a seed changed since the last deployment is a warning to the owner: a table made before keeps the
  records it started with.
- A shipment's policy applies `Migrated` (`gaps: Severity.error`): what people kept is never lost by a version.
- **Whose records** (data 0.4.0): an entity that keeps what belongs to someone says by which field (`ownedBy: { person:
  "driver" }`, or `tenant`). An entry point that reaches it must be for an audience carrying that identity (section 5d).

## 5d. Who calls an entry point (C6, g107; C7, g153)

Every entry point says who calls it (`for:`); one that does not is an error. The audience is declared, where it may be
called from is derived from its trigger (an HTTP route: the network; a command: the machine; a page: the device; a
schedule or a message: nobody, the platform calls it). `docs/callers.md` (view `callers`) shows each one.

| Audience | Who | Where |
|---|---|---|
| `Anyone` (`#std/access`) | whoever reaches it, nobody known: a person at a terminal, a public page | carries no identity |
| `TheSystem` | the platform itself | a schedule or a message only: called by a person, an error |
| `TheOperators` | the project's people, through the SDLC (deployment, migrations) | reaches every owner's records (`everyOwner`), as a role that bypasses row-level security |
| the product's own | `audience({ owner, carries: [Identity.person], admits: ["support"], everyOwner, serves })` | carries what identifies each caller (`person`, `tenant`), admits the roles it names (none: any caller identified) |

- An entry point that reaches, in one of its environments, an entity owned by a person (or a tenant) is for an audience
  that carries that identity, or `everyOwner`: otherwise an error, naming the entity and the environment.
- **The check before the body** (C7, g153): the assembly writes, before the body of each entry point whose audience
  carries an identity, what the audience admits (the prelude's `Admitted`: `carries`, `admits`, `everyOwner`), and the
  program asks its component's `admission` (`component({ deps: { exposure, admission: CallerAdmission } })`, the
  language's `Admission`); a program with such an entry point and no admission does not start. A body receives who
  calls (`request.caller`, the prelude's `Caller`: the person or tenant, the roles held); a request carries its
  `headers`, which the exposure reads. Wired, an audience gives its `Admitted` (a scenario plays an admission on the
  audience as declared). An audience that carries an identity in a component that asks no admission is still a
  promise: its owner is warned (`audience-not-identified`), and the family `Identified` makes it a gap (judgment
  0.3.0 counts the admission); an audience that admits roles and carries no identity is an error.
- **`libs/access`** (`#access/*`, access 0.1.0) offers it: `CallerAdmission`, realized by `AdmittedByRoles` (401 when
  nobody is identified, 403 when an identity or every role admitted is missing, as HTTP says; otherwise the body runs
  within the caller's scope); the port `Identification` and its strategies: `BySession` (the accounts a product keeps:
  the entities `Account`, `Session`, `Holder` of libs/data, `AccountsAsRecords` behind the port `Accounts`, passwords
  hashed by scrypt as OWASP says, `ScryptPasswords`, tokens of 256 bits kept by their digest, `RandomTokens`, a session
  as long as the product answers `SessionSettings`) and `ByProvider` (OpenID Connect's client: an RS256 token checked
  against the provider's keys, `KeysOfTheProvider`, its issuer, audience and times, `ProviderSettings`). Roles are words
  of the product's vocabulary; who holds them is data, granted while the product runs (the example's operators'
  command `grant`).
- **Each caller kept to their own records** (std 0.42.0, data 0.7.0): std's port `TheCaller` (`current()`,
  `within(scope, work)`), realized by `CallerOfTheRequest` (Node's asynchronous context) where a product runs and
  `CallerInMemory` in scenarios; data's `RecordsInSql` reads it: within a person's scope, a record of an entity
  `ownedBy` someone else is found by nothing, counted out, left as it was, refused when written for them; a scope that
  reaches every owner's (`everyOwner`), and the work outside any scope (a deployment, the operators' commands), sees
  every record.
- The example proves it (`SignedInDrivers`): drivers sign up (`POST /accounts`) and sign in (`POST /sessions`) for
  `Anyone`; a driver reads their own reservation and nobody else's; support's agents (`SupportAgents`, `admits:
  ["support"]`, `everyOwner`) read any once an operator grants the role.
- **Rules that guard a call** (C7 part 2, g154, access 0.2.0): an entry point names its guards, in their order:
  `guards: [permit(NotStartedYet), deny(OnAnUltraCharger)]` (`permit` and `deny` from `#trame/kinds/entry-point`). A
  guard's rule is a function that realizes libs/access's `Guarding` (`({ caller, request }) => boolean |
  Promise<boolean>`: it may read and know the time, never write), which scenarios verify, or a requirement whose
  criteria play it. The assembly builds each rule with the program and writes their effects and order with what the
  audience admits (`Admitted.guards`); the component hands them to the admission, which asks them within the caller's
  scope (a rule that applies gives its effect, one that does not NotApplicable, one that fails Indeterminate extended by
  its effect, as XACML 3.0 says) and combines their decisions by the product's strategy of `Combining` (XACML 3.0's
  algorithms: `DenyOverrides`, `PermitOverrides`, `FirstApplicable`, `DenyUnlessPermit`, `PermitUnlessDeny`); anything
  but Permit refuses (403). Guards for an audience that identifies nobody are an error (`guards-without-caller`), and
  so is a guard whose rule is neither a requirement nor a function (`guard-not-a-rule`).
- **Relations** (ReBAC, access 0.2.0), as Zanzibar keeps them: the product's model in OpenFGA's JSON (schema 1.1:
  direct, computed, through a related object, union, intersection, difference) answers `RelationsModel`; the links are
  records of `Relationship`, in Zanzibar's notation (`object#relation@user`); `RelationsHere` checks them on the
  records, to the depth OpenFGA's server allows. A server of OpenFGA is one more strategy of `Relations`, written when a
  product needs it (the primary rule, section 0). The example: its operators `relate` a manager to a station and a
  reservation to its station; `StationManagers` read the reservations at their station (`ReadStationReservation`,
  `permit(ManagerOfItsStation)`); support cancels for a driver (`CancelForADriver`, `permit(NotStartedYet)`,
  `deny(OnAnUltraCharger)`), the rules combined by deny-overrides (`RulesOfTheService`); scenario `GuardedByRules`.
- **What a caller is besides who** (ABAC, access 0.3.0, NIST SP 800-162): a caller carries attributes
  (`request.caller.attributes`, the prelude's `CallerAttributes`: a text, a number, a flag or texts by name), which a
  guard compares with the resource's (a record it finds) and the moment's (the clock). They come from the provider's
  claims its settings name (`ProviderWay.attributes`), then from each add-on of libs/access's extension point
  `SubjectAttributes` the product chooses (what it keeps of its people: the example's `LimitOfAnAgent`, an agent's limit
  that `AboveTheirLimit` compares with a reservation's price); the admission gives them before the guards (ADR
  `AttributesOfTheCaller`). Name an attribute by a decision of the product (`CallerWords`), never by a text in the rule.
- **The root account** (access 0.3.0): a product administered through its API is given its first administrator by its
  deployment. `RootAccount.prepare()` makes the account of the person the product decides (`RootSettings`: the person,
  the role, the name of the secret), with the password the deployment is given as a secret (`DeploymentSecrets`:
  `SecretsInTheEnvironment` where it runs, `SecretsInMemory` with `SecretsKept` in scenarios), then grants the role;
  nothing without the secret; ready once made; an account of that name without the role stops the deployment, left to
  the operators. A password is never drawn and printed: a CI's log would keep it (ADR `RootMadeAtDeployment`). The
  person changes it through the product (`Accounts.change`); `Accounts.holds` says whether a person holds a role. The
  example's `PrepareRoot` runs at each deployment (`OnThisMachine`), its `Administrators` grant roles by `POST /roles`,
  anyone signed in changes their password (`POST /accounts/password`); scenario `AdministeredThroughTheApi`.
- Next: engines that decide elsewhere (a server of OpenFGA, a decision point of XACML), each one more strategy, when a
  product needs one. A strategy hidden in a body is refused since g155 (section 5, "Every branch is classed").
- A webhook is called by another system that identifies itself: an audience of its own that carries an identity, never
  `TheSystem`.

## 5e. Writing code that keeps the primary rule

What the laws refuse is the floor; this is how to write so they never have to.

- **A body branches on data, never on a way of doing.** `if (settings.mode === Modes.fast)` chooses inside the body
  what a binding should choose: write each way as a realization of a port and let the project choose
  (`strategy-hidden` refuses the first). A decided flag or threshold read as a value (`fee > cap`, `settings.pages`) is
  fine: it is a value, not a way of doing; when a flag starts to select code, it has become a strategy.
- **Depend on ports, never on a realization.** A body names what it needs (a port), never what answers it; strategies
  that answer together are an extension point's add-ons, each saying what it answers for (an origin, a format), and the
  body picks among them by data (`realization-reached-directly` refuses a direct dependency).
- **Every choice has its ADR.** A binding without an architecture decision that applies it is an error
  (`choice-unbacked`): write the context and what was rejected, or adopt a library's decision.
- **Keep each branch's class honest.** A helper that hides where a value comes from (a local function that reads a
  decision and returns a word) still classes what it reads; prefer naming the port or the decision at the place of the
  branch. Read `docs/switches.md` after a change: a new rule or a new data branch is code the scenarios must run both
  ways.
- **Scenarios run both ways.** For each rule, each data branch and each decided flag, play the case that takes it and
  the one that does not: a rule's limits in its acceptance criteria, a decided flag's other way in a scenario that
  decides it for itself (`given`, g164). Then measure (`trame coverage --by <name>`): a way none takes is warned
  (`branch-untested`), and code changed since the last measure awaits the next (`coverage-awaited`). A guard nothing
  can reach (`xs.at(i) ?? x` on an index always in range, `ways[l] ?? []` on a record whose every key is decided) is
  code nobody runs: write it so it has no other way rather than a case for it.

## 6. Writing kinds and views

**A new kind is the last resort.** A kind is a type of node: what a node can say, how its status is computed, what the
engine does with it. Adding one can weaken a guarantee unseen and makes projects diverge, so:

1. **Compose first.** Try the kinds that exist (a requirement applied by a rule, an obligation of a family, a decision,
   a dataset, a check) and say exactly what they cannot do: a status nobody can compute, a link nobody can express,
   evidence nobody can require.
2. **A kind lives in a library, never in a product**: Trame's own, or a library of a domain or of hygiene, versioned
   and shipped through its own graph; a project that imports the library gets its kinds. A library carries them in
   `src/kinds` and `src/views` (found by convention, g104: no `trame.json` entry); such a kind names itself from its
   catalog of words (`keysOf({ entity: say.entityMeaning() })`, the words a body in `src/kinds/words.ts`), and a
   version of the library holds them in its code (g105).
3. **It is admitted with its file**: an ADR that says why composing was not enough (composing is its rejected option),
   its laws played by `test-kinds`, its words in a catalog, an example that uses it, and its place in the documents.

Kinds and views are files, not nodes; they hold no literal either. They get the graph's values from the engine:

- **Names**: `KindName`, `ViewName`, `EdgeName`, `PackageField`, `ReleaseEdge`… from the prelude. A kind names its own
  fields and edges with `keysOf(fields)`, another kind's with `fieldsOf(kind)` / `edgesOf(kind)`, read inside the hooks
  (two kinds that import each other then load in any order).
- **Values**: `g.lib` — `values` (type tests), `counts`, `sequences`, `texts`, `lists`, `punctuation`, `dates`,
  `positions`, `references` (paths), `settings`, `draws`, `layout`, `declarations` (the language code is shown in),
  `versions`, `units`, `shown` (visible text). A type by its structure: `self.decl?.typeShapes`, `self.decl?.signature?.shapes`,
  compared with the prelude's `sameShape`, never by its text (B3, g162).
- **Words**: in `kinds/words.ts`, `views/words.ts`, `engine-views/words.ts`; a sentence with pieces returns `Inline[]`.
- **Holes**: a hole names its code first, then what it says and its owner: `hole.warning(HoleCode.ownerMissing,
  say.ownerMissing(), self.owner)`. A new problem gets a new word of `HoleCode` (a library's kind, a word of its own
  catalog: `say.entityCodeReseeded()`).
- **Laws**: every kind answers on any value without crashing, names an owner for a blocking hole, says what is wrong by
  its code, says nothing held or violated without evidence, gives the same answer twice, settles claims whatever their
  order. `./trame.sh test-kinds` plays them on drawn values; a kind that breaks one refuses the build.
- Destructure instead of indexing (`const [, second] = xs`), test types with `g.lib.values`, name a wired value by the
  node's `ref`, not by a text.

## 7. Changing the engine: generations

Kinds, views and the prelude are shared live by the generations that share the language; the engine is frozen in
each generation. So the order matters:

1. **What the language needs from the engine comes first**: change the engine's graph (`src/`, its bodies) and the
   kernel's types, leave the kinds as they are, and advance: `./trame.sh advance --by <name> [--accept]` (Trame's own
   command, g118: the generation in place assembles the candidate and Trame's SDLC, then the candidate ships
   `NextGeneration`, whose step `promote` builds Trame's libraries, the example and Trame with the generation in place
   and with the candidate, checks they are identical, reassembles to a fixed point, plays the laws, and replays older
   generations). `--promote "what changes"` freezes it and moves the pins of Trame and the example; then `./trame.sh
   propagate --by <name>` moves every other project to it.
2. **Then** move the kinds and views onto what the new generation gives.
3. **A prelude export is removed** only when the generation in place no longer uses it; the next advance gives the
   older generations that break their archived language.

Do not edit `src/`, `kinds/`, `views/`, `trame/`, `std/src/`, the example or Poselia while an advance runs: its builds
would read two different graphs. Since g74 a run is kept (a scenario played, the reading of TypeScript, the examples of
the syntax elements): given back while the code it wires and the files its project reads are as they were, in
`.trame/runs` on a machine, one directory per engine; since g170 the readings of TypeScript and tree-sitter are kept
there in one directory for every engine, `readings`, under the code that read them (its own code), the scenarios'
readings too, so a change to a body of the engine or an advance reads only what the new code reads otherwise. A build of
Trame takes three and a half minutes from nothing (g168: the first build after an advance or a propagation, each
project's, is such a build; 204 seconds on 19 December, on two cores, against 244 while the scenarios compiled Poselia),
eleven seconds when nothing changed, under two and a half minutes after a change to a body of the engine (g170: its
scenarios compile the example and `examples/staged` again, their readings kept; 142 seconds on 19 December, against
162 with Poselia), under a minute
after a change to another body: it plays again only the scenarios that wire what changed (a body or a node's
declaration; any other file, a kind or a helper in a module, plays them all), reads again only the bodies that changed,
and checks the types again. Most of a build from nothing is Trame's scenarios compiling the example and `examples/staged` with
files changed in memory, TypeScript 6 answering the static reading's questions of types (a quarter, parsing aside), and
Node's collector of garbage (a fifth). A run is kept across the process (`RunsInTheProcess`) and a reading on disk, so
what is left is each compilation's own work; an advance took twenty minutes on 18 December. Deleting `.trame/runs` only costs time; never commit it.
When the two builds differ, the advance stops and writes them all into `differences.diff`; read it, then `--accept` if
they are wanted (the promoted generation keeps them), or fix the graph and advance again.

## 8. Checking your work

- `npx tsc --noEmit -p .`, then build: the example at the day of the scenarios (`TRAME_TODAY=2026-10-30`, the decision
  `TestDay`: its documents are what the scenarios compare a build with), then std and Trame at today's date. Build at
  the real date: a fixed date in the past hides the evidence given since (g75), and the page would show that day.
- Compare the documents with those of the previous state: a change of the language should change no document; a change
  of the graph should change only what it means to. Node views (impact, why, history, assembly) are not in `docs/`:
  render them with `./trame.sh view`.
- The page: export it and open it in Chromium to see it runs without errors: in Trame, `./trame.sh export trame-page.html`
  then `./trame.sh open-graph-page`, its own program (g116).

## 8b. What verifies code

The status of code (an entry point, a function, an implementation) is that of what verifies it: held when everything
that verifies it holds, unknown while nothing does. What may verify it:

- a **scenario** (`verifies`), which must run it: what its dependencies wire in its environment, and what those nodes
  use directly in their code (a rule that calls another rule). A scenario that says it verifies what it does not run is
  an error. `./trame.sh build` shows, under each scenario, "The code it runs": read it before adding to `verifies`, and
  give each node verified a check that depends on it;
- a **check** run by a program (`verifies`): what its program runs on a machine (the disk, processes, a registry,
  a server), or what the artefacts it checks carry (a page and its component, run in a browser; a check by hand on a
  phone verifies what only a person hears). A check that failed keeps every shipment that proves it (a warning in the
  graph, its status violated): it does not stop `trame assemble` or `trame deliver` from making the next version.

A requirement is held when it is right and followed: its acceptance criteria pass, and each node that follows it holds
(code that calls it, directly or through another rule; a scenario or a check that verifies code against it; a dataset
whose rows it checks), one at least, or an obligation or a rule applies it. A rule nothing follows is unknown, a warning
to its owner: make the code call it, or remove it. A library's rule nothing follows in the project has no status there.
A rule may constrain another (`constrains`, with the `examples` it is played on; its body receives the other's
arguments, then its answer): a refused example makes both violated and tells both owners, until one amends their rule.
Two rules that compute the same kind of answer from the same kind of arguments for the same need are warned (g81):
constrain or amend one by the other, or give them more precise types.

An implementation that no choice of the graph takes, nor any environment, has no status (a library offers it; the
projects that choose it verify it); so has a pattern no choice follows. A project that chooses a library's adapter
verifies it where it runs: Poselia's check in Chromium verifies the page's loading, languages, preferences and frames,
its check on a phone the voice and the screen kept awake; its scenarios verify the doubles they use.

What applies a decision and what a choice takes make their status, strictly (g69): violated if one is, held when each
one that has a status holds, unknown while one does not. A decision applied only by what is offered here (a library's
adapter) has no status, judged where it is chosen; applied only by nodes that never have one (ports, decisions), nothing
can prove it: an error.

Evidence expires with the code (g70). The engine fingerprints each node's code (its declaration as written, its values,
the files of its bodies) and gives it to the kinds (`g.code(nodes)`). `trame ship` records with each artefact built the
code it was made from (what produces it, wired where it goes; what it carries), and with each check its program's code:
an artefact holds while that code is the code as it is (otherwise "built from code that has changed since"), a check
while its artefacts do and its program is the one that ran. Since g72 what a program of the engine builds or checks
also carries the fingerprint of that engine (since g73 its code alone: `src/`, `trame/`, `kinds/` and its libraries'
`src/`, which a generation records in `engine.json`; an assembled program carries the date of the graph it was
assembled from): it holds while the project pins that engine. `trame ship` judges what it just built by the engine
that built it (a generation's own shipment is run by the candidate, which the project pins once it is deployed). Change the code, or the engine a project pins, and what was proven is to
prove again: ship again. A package of a library frozen at a version is
its release's business. In Trame's own scenarios (environment `Test`), commands run on the example in memory: files are
read from the disk and written in memory over it (`MemoryFiles`, read back through the port `WriteLog`), the programs a
command starts answer what the scenario says and say what was started (`ProcessLog`: `answer`, `started`, `enter` to run
on another project of the repository), `trame dev` serves a server in memory (`ServerLog.request`), and a scenario types
the next command line (`TerminalLog.type`). The machine itself is asked by `trame doctor`, which the check "The
candidate runs on the machine" runs in each shipment of a generation. Without an environment (the examples of syntax
elements), a port answered differently in several environments is answered as in the environment that says
`evaluates: true` (Trame's `Test`).

## 9. Traps met so far

- A build refused by a kind law leaves the old documents in place: a comparison then says "identical".
- A status that reads itself through other statuses is unknown, without a word: a node that stays unknown while all it
  reads holds is in such a cycle (g69's next generation waited for a decision it applied).
- `typeof x === "string"`, `xs[0]`, `""`, `0`, `", "` in a kind or a view are literals: use `g.lib`.
- Two kinds that import each other: read the other's names inside the hooks, never at the module's top level.
- tree-sitter-typescript 0.23.2 does not read a property named `in` after a property whose type is a name without a
  separator: write `Node<typeof KindName.component>` rather than `Node<"component">`.
- A decision whose value is an object of objects shows as a table keyed by the first type argument of its `Record<…>`.
- Moving a node to another module changes its reference (`module.Name`): documents, the lock and the history follow it.
- A value that holds `undefined` somewhere (a dataset row with `side: undefined`) is not JSON: the assembly cannot freeze
  it into a delivered page, which then fails at load ("n.field is not a function"). Leave the property out instead.
- A library with its own `package.json` (std, for Playwright) must say `"type": "module"`: otherwise the files of its
  releases are read as CommonJS, and the project's graph finds nodes "without a name".
- An entry point whose body is in a file typed with `BodyOf<typeof Node>` declares it as `code.file("./code/x.ts")`,
  without the type argument: with it, the node's type refers to itself.
- A decision used in a scenario's dependencies must be declared before the scenario in its module: `deps` is read when
  the module loads.
- An index (`xs[1]`), `at(-1)`, `printed(0)`, a template with a separator (`` `${a}:${b}` ``) in a scenario body are
  literals: destructure, use `sequences.last`, `counts.zero`, the standard's separator.
- `readdirSync(dir, { withFileTypes: true })` gives entries with their type: a file system kept in memory must too.
- A run is kept while the files its project reads are as they were, except what the project writes itself (its
  `docs/`, `graph.json`, `snapshot.json`, `out/`, `evidence/`, its artefacts and deliveries): a scenario that read its
  own project's outputs would not be played again when they change. Read another project's instead, as Trame's
  scenarios read the example's documents.
- A rule is a body, the only form since B2 (g97): `body: ({ … }) => (x) => …` with its `deps`; an amendment of it
  patches `body` with `(previous) => (deps) => …`. Called before the engine wired it, a rule says so rather than run.
- `trame manifest` compiles the graph with the configuration it has: code that uses what a new version of a library
  brings (std 0.14.0's millisecond) refuses it. Move the reference and run the manifest first, then write the code.
- `trame manifest` keeps the lockfile with what it writes (g100): when `package-lock.json` does not install what
  `package.json` names, it installs them (port `PackageInstalls`, npm). Commit the lockfile: a CI installs with `npm ci`,
  which refuses one out of step (Poselia's CI failed from 1 to 3 November for this).
- An engine before g100 has no `trame upgrade`: move a project to g100 once by running g100's program itself
  (`node <tsx> generations/g100/out/local/trame-cli.ts upgrade`), then `./trame.sh upgrade` runs it.
- The files that run a shipment elsewhere place a project in the repository from its generation's real path (g98):
  reached through `.trame/trame`, two directories above the link would be the project itself.
- Trame's scenarios run in a process that has std's modules loaded already (Trame imports std): a scenario that
  compiles std reads its graph empty. The release scenario enters ci instead.
- In the scenarios no engine runs (the program named is the command a person types): what a ship records there names
  no engine, and is judged by none (g101); on a machine, the engine that ships says which it is.
- A project run from the registry (geometry) keeps the language its generation was published with: a change of a kind
  reaches it only with the next generation published, while the projects that pin a generation by its path read the
  language as it is (the record of a release left out of a version reached std and ci at once, geometry with g102).
- A scenario that ships for real in memory answers each program the shipment starts: one answer per check a program
  runs and per entry point that deploys (`processLog.answer`), or the scenario fails on the first one left unanswered.
- An obligation whose `params` name a node (`by: [Preview]`) is declared after that node in its module, as a
  scenario's `deps`: the module reads them when it loads.
- Before g105, an amendment of a body was set in place of the body: from the day it came into force, the rule gave a
  function instead of an answer (the example's refund rule, violated from 1 November, unseen at the day of the
  scenarios), and a program could not be assembled. Build at the real date too.
- A library's scenario that wires a realization directly (`deps: { postgres: PostgresTables }`) is an error in a project
  that chooses it by a binding ("reached directly, not through its port"): read it through its port, in an environment
  of the library's own (data's `PostgresStatementsOnly`).
- A component that names no environment is assembled in its own project's environments only: a library's `Test`
  is not one (g104's component kind asked a product to realize std's and data's).
- An entity wired by a scenario of a module read before the entity's is wired before the graph evaluates it: its model
  is computed when it is given (data 0.1.1).
- A table made ready in a transaction that fails is gone with it: the store makes it ready again (data 0.2.0).
- Before g106, a program kept the values of the day it was assembled: the example's launch of the ultra chargers would
  have gone on after 31 December until someone assembled it again. The days a program switches are those of the
  amendments that reach it; a dated change of what a component is given (its exposure) or of what a rule reads by name
  is refused: assemble again at that date.
- An entity cannot name the environments where it is seeded: they live with the infrastructure, which imports the
  entities, and two modules that import each other fail at load. Where a table starts with its seed is a binding's
  choice (`SeedOfTheEntity`).
- A scenario's step names are the plan's (`cancelReservation`, its first letter lowered): a program's text names them so.
- A release holds no manifest (g96): in its library, the library's says it is made of ES modules and where the
  language is; published, the registry gives it one that says only the first, and its reader leads the language.
- Playwright drives the Chromium its own version names: a machine whose browsers moved (`/opt/pw-browsers` holding
  `chromium_headless_shell-1243`) refuses a check run by an older one ("Executable doesn't exist at
  …headless_shell-1194"), and `trame doctor` does not see it. Move std's `PlaywrightPackage` to the version whose
  browser the machine has (1.63.0 since std 0.18.1), release std, then upgrade the projects; never install browsers.
- A project Trame's scenarios compile (the example) imports a library they release (ci) at a frozen version: imported
  as it is, its modules are loaded by the example's compilation, and the release of the library reads its graph empty
  (no shipment of its version: nothing shipped first).
- A merge GitHub makes for a workflow's token starts no other workflow: the automatic merge is asked by a person
  (`gh pr merge --auto`), and a workflow only takes it back (`--disable-auto`) when a pull request changes what people
  decided.
- A project that runs from the registry of a machine (geometry) has no check on GitHub: a runner has no registry.
  Its links, kept in git, led to the registry of the machine that made them (`/root/.trame/registry/…`): nowhere on
  another machine, where `npm-publish-all` stopped at it. A project kept in git reads by paths (geometry, 18 December).
- A repository just cloned holds no packages: a library read at a version reads Playwright from its library's
  installation (`std/node_modules`), and the engine's type check reads the repository's (the root's `node_modules`).
  A runner of GitHub runs `npm ci` where its plan says; on a person's machine, the launcher asks `trame install` of the
  engine, which installs where the same rule says (g174). The launcher walked the directories above the project for a
  day (18 December): a second rule beside the engine's, guessed from the files, which g174 took out.
- A published standard's constants are frozen, and an amendment cannot add one (TypeScript refuses the patch): a new
  word of the command line is a standard of its own (`InstallCommand`, g174).
- A view is named apart from the modules: a view `access` wrote `docs/access.md` over the example's module of that name
  (it is `callers`).
- Before g107 a version (`version: true`) read in a project that imports its library held the project's nodes: std's
  shipment, in the example, found the example's audience as its own gap. A version holds its own project's nodes.
- `trame upgrade` compiles the graph with the version it has: when the newer version of a library refuses it (std
  0.18.0 requires `for` on each entry point), move the references by hand (`src/packages.ts`, `trame.json`,
  `package.json`, the links under `.trame`), run the manifest, then write the code.
- A published declaration the language changes the form of (a type renamed, a rule rewritten as a body, a kind that
  freezes a new part) is an error of `trame.lock`: `trame publish --migrate "why"` publishes it again, and only it.
- A change of what `trame.lock` holds (g108: the parts of a declaration, no longer its whole text) is read wrongly by the
  generation in place during an advance: the example's documents differ, accepted with `--accept`. Publish the example
  again with the candidate first (`npx tsx ../../out/local/trame-cli.ts publish --migrate "why"`), or Trame's scenarios
  find it out of date.
- TypeScript keeps the path of a link: reached through `.trame/trame`, the kernel would be a second file whose types never
  match the first. The engine leads `#trame/*` to the files where they are (g88); a `tsconfig.json` that checks a
  project by itself needs the same `paths` (Trame's has them).
- A library frozen at a version brings its packages from its own installation (std's `node_modules`): `trame manifest`
  installs only those of the project and of the libraries it imports as they are.
- `Quantity<…>` is a number: a value from an operation (`a * b`) has no quantity, so it never mixes; give it one by
  its constructor when it is one (`chf(x)`). The prelude has no unit (B2): `s`, `min`, `h`, `pct` are std's, `chf` the
  example's, and a body that meets JavaScript's clocks receives `Time` (`time.in.millisecond(d)`, `time.millisecond(n)`).
- An amendment the code is written against has no date (`from`): dated today, a build at an earlier day (the day of the
  scenarios, which deliver Poselia's page) reads the code without it, and its criteria fail.
- A program assembled for elsewhere (a page) wires a value that is not JSON (a quantity's units) from its declaration,
  through the frozen prelude: a kind's `provide` reads `self.field(…)` there, and nothing of the graph (`ctx.g` is absent).
- The prelude's kind API is the API of every library's kinds, frozen versions included: when it changes (g111: a hole
  names its code first), a frozen version that calls it the old way refuses the project that imports it (Poselia on
  data 0.4.0). Release the library with its kinds moved (data 0.5.0), move the project's reference by hand, then
  advance. A catalog's message gives a text or pieces of one, never an object: one message per word.
- `out/local/trame-cli.ts` reads the bodies as they are but wires them as they were assembled: after giving an entry
  point a new dependency, `./trame.sh assemble TrameCli --env Local` before running a command through it.
- A project's command named like a command the generation in place still has (Trame's `advance`, while the engine's
  step was renamed `promote` in g118) is an error for that generation, which then refuses to assemble the candidate:
  set the project's command aside until the new generation is promoted, then put it back. Since g119 this holds only
  for the commands the engine keeps; any other is replaced by the project's.
- A program of `CommandsInTheEngine` runs only in an engine: run by its path, it finds none and fails. It is imported
  once per process, so its commands are offered once: what its bodies keep lives as long as the engine's process.
- A library's version that uses a type the kernel just gained (std 0.25.0's extension points, `RealizedBy`) reaches a
  project run from the registry (geometry) only once a generation that carries it is published: advance first (g121),
  then release the library. An upgrade that moves the generation and the library at once compiles with the language
  it had: move the language's reference by hand (`src/packages.ts`, the link `.trame/trame`), then `trame manifest`.
- What the engine allows a body to reach is std's table of the platform as the engine was frozen with it (g123 read
  std 0.26.0's, which describes `process.versions`): a library that needs a line added waits for a generation.
- An error of Trame's graph refuses the assembly of the library's commands it chooses, `propagate` included: move
  Trame's own reference first (`./trame.sh upgrade std`), then propagate.
- Before g118, an upgrade that moved a project to a generation of the registry (geometry) failed once: the manifest
  was run again by the engine that was leaving. The engine now starts again through the launcher that started it
  (`TRAME_LAUNCHER`), which installs the new generation first.
- A library's scenarios are played again in each project that imports it, at its version: a scenario that reads a file
  of the library by a path from where it runs finds nothing there (commands 0.1.0's small project, found empty in
  Trame). What a scenario reads lies under `src/`, which a version carries, and is named by the library's package.
- Compiling a project writes its runs beside it (`.trame/runs`): a project a scenario compiles, in a library's sources,
  wrote into them, and into a version's copy, before g126.
- A command chosen in two environments (Local and Session) makes the dispatch ask which with `--env`: choose the
  commands every project runs in one (Local), as Trame does.
- Before g127, `trame ship` assembled a check's program by the component's own name: a library's component was
  "unknown". It is now assembled by its reference, with the commands the project chose of it.
- A kind's constructor may type its input apart from its edges (the `language` kind's `LanguageInput`): an edge that
  takes one more kind of target takes it in the input's type too, or TypeScript refuses the node that uses it.
- The example imports std as it is: a change of `std/src` reaches Trame's scenarios, which compile the example, during a
  build or an advance, read with the language of the generation in place. Set std's changes aside while Trame advances
  (`git stash push -- std`), and bring them back after.
- A node a program assembled for elsewhere imports (the page's `Dates`) moved to a library leaves that program importing
  it where it was: the scenarios that bundle it fail, and the errors refuse the assembly that would write it again.
  Re-export the node from where it was for one assembly, then remove the re-export. A body file moved the same way
  (the renderers' words, `Common`, g131) is bridged by a file at its old path that re-exports the library's body
  (`export { default } from "#documents/code/rendering/common"`), removed after the assembly.
- Before g129, a project compiled through the engine's API (a library's scenario compiling its small project) left the
  engine with that project's views: a cold build of Trame lost the documents of its own views (literals, versions). The
  API gives the views back. Before g177 it left Node.js led by that project's names too (the module loader's state, the
  process's own): std's page, exported where its scenarios played again (a runner, a machine without `.trame/runs`),
  found no `#documents/browser`, and the site's workflow failed from 10 to 19 December, unseen by the graph. A project
  is read apart since (`ModuleLoader.apart`, the compiler's `apart`): what it leads stays inside (scenario `ReadApart`).

- A library's version reads the libraries it imports through the library's working tree (`.trame/<name>`, which its
  `package.json` leads to; a release holds no manifest): moving the library's own reference to a newer version of
  another library changes what its released versions read in the projects that import them (commands 0.2.0 read
  documents 0.3.0's `TerminalText`, a node without a name in Trame's graph, found as a difference by g133's advance).
  Release the library and move the projects that import it together, or keep the link where the released versions
  expect it until then.
- Once the candidate engine imports a library at the version Trame's graph reads (documents 0.5.1, the page, g137), the
  library's modules are loaded once, at the candidate's start, through the library's working tree (`.trame/<name>`): a
  library whose link leads to an older std gives Trame's graph nodes nobody named (a scenario's wiring looks for a body
  under Trame's `src/`, a port is called "Port"). Move each library's working tree to the versions the project reads
  (`trame upgrade std` in the library) before advancing.
- A function's constants reach its body as its dependencies do, but a body typed `BodyOf<typeof F>` does not see them,
  and one declared `code.file("./x.ts")` without its type gives the node no type (what depends on it reads `unknown`):
  type a function's body by its own `Deps` and declare it `code.file<typeof import("./x").default>("./x.ts")`.
- A command that declares its line refuses an option nobody declares (g135): the engine's own options (`--env`,
  `--at`) leave the line before it reaches the command; std's (`--format`) are read apart.
- A library's component that names no environment is assembled by its reference (`trame assemble
  documents/browser.PageApp --env Browser`): the engine finds a project's components by their name, a library's by
  their reference. Since g142 no generation freezes a page's program: each project's is assembled when its page is asked.
- A page program assembled before a move imports the old paths: bridge them for one assembly (files that re-export the
  library's bodies, re-exports of the nodes), assemble the page by its reference, then remove the bridges (g137).
- A build leaves the documents of a module that is gone: delete them with the module (`docs/html.md`,
  `docs/markup.md`, `docs/appearance.md` went with the page).
- A body that reads through the running engine (std's `ReadByTheEngine`) cannot do it while a program is wired, nor in
  an engine's own command that runs none: `Page` loads its languages when a page is first asked (documents 0.5.1).
- A language moved into a library is read with the reader its node names: std's `TypeScript` names `LanguageReading`,
  which a project realizes where its build evaluates (Trame: `ReadByTheEngine`, in Test and Local). The engine still
  reads every body with its own reader and the language's description: the reader of the node only plays its examples.
- esbuild cannot start from a directory that does not exist: the project's page is bundled from the program's text, what
  it imports by a relative path found through the directory of what it imports (`ProjectPage`'s plugin, g139).
- Trame's scenarios compile the example in Trame's process: a library the example read at the same released version as
  Trame would be loaded once and shared, its nodes missing from the example's graph. The example reads commands and
  documents by their working trees, as std and data.
- A project that publishes (the example, Poselia) publishes what `trame init` writes: `trame publish` (the example at
  `TRAME_TODAY=2026-10-30`), or every shipment's foundations refuse it. A rule of the project may ask more of it
  (Poselia: each ADR serves the product; init gives it the goal its language serves).
- `trame init` in a project of the repository writes the guides there too: the repository's root carries them, remove
  them. It writes the first module only where the graph reads (g139).
- Before g139 a project with an error anywhere could not run the library's build (the assembly refused it); since g139
  only an error of what the command reaches refuses it.
- What judges left std for `libs/judgment` (P4, std 0.35.0): the generations frozen with std 0.34.0 (g143 and before)
  import std's access, whose `./obligations` the engine leads to the project's std: std kept a module that re-exported
  the judgment's until 0.37.0, once every project ran g145. A library frozen at a version that imports
  `#std/obligations` (geometry 0.2.0) breaks a project on std 0.37.0: release it moved (geometry 0.2.1), then move both. A library at a version that still
  imports `#std/effects`, `#std/rules` or `#std/judgment` (data before 0.6.0) breaks a project on std 0.35.0: move both.
- Trame's scenarios compile `examples/staged` in Trame's process (Poselia until 18 December): a project they compile
  reading commands or documents at another version than Trame's gives their compositions std's nodes without their
  ports (`binding-chooses-no-port`, the delivery refused): move it to the versions Trame reads (`trame upgrade commands
  documents`); a propagation carries it, one of the repository's projects.
- std 0.35.0's languages say their answers: a project run from the registry (geometry) keeps the language its
  generation was published with, which refuses the field until a generation that knows it is published (g144); move
  its references by hand (its packages, `trame.json`, the links under `.trame` to the registry), then `trame manifest`.
- A generation's own scenarios replay a library's commands in Trame's process: a library's working tree (its `.trame`
  links) at another version of std or ci than Trame reads gives nodes nobody named ("No implementation of \"Port\"")
  in the candidate: `trame upgrade` each library's working tree before advancing.
- A generation records in `engine.json` the libraries it was made with, at their versions (since g141): `trame init`,
  run from a generation of the registry (geometry), references them from the registry beside it, as the language
  comes. Before g141 it found none, and geometry's were written by hand.
- A function cannot depend on a port that writes (Trame's rule "Only commands write"): what records an amendment is
  handed to the function by the command that asks it (`amending.amend(o, asked, place)`).
- A Markdown link is written from the document it is in (g131: the renderer gives the syntax the document's file,
  `Target.from`): a document without a file (a view printed with `--format md`) keeps the path from the project's root.
- Before g147 the plan of a run prepared only what the shipment's programs wire: a check that runs `trame doctor` asked
  a runner of GitHub for Playwright's browser nobody had installed (Trame's merge, 4 December). An advance moves Trame's
  pin without writing its workflow again, nor does a propagation where no library moved: `./trame.sh ship
  RunnersWritten --by <name>` after a promotion.
- Before g151 libs/documents' own page could not be exported: the engine looked for the page's program by the name
  the projects that import the library give it (`documents/browser.PageApp`), which the library's own graph does not.
- `make-site` run on a machine delivers each app again in its project (Poselia's `dist/poselia.html` and its program
  under `out/`): where those files are committed, restore them (`git checkout -- apps/poselia/dist apps/poselia/out`)
  unless a shipment of the app meant to change them. Its site (`site/`) is never committed.
- A project's decision that adopts a library's names it by its package (`import { CommandsOfALibrary } from
  "#std/commands"`) and still applies its own bindings: adopting alone backs no choice of the project.

- A published catalog's messages and a published acceptance's criteria are chosen: changed, they are an error of
  `trame.lock`. A new check of a scenario goes in a new catalog (the example's `RefusalChecks`, Poselia's `EdgeChecks`),
  a new case of a published rule in a new acceptance of it (several may accept one rule); before the pull request is
  merged, a publication is still the branch's: `git checkout -- trame.lock`, change, and publish again.
- `npx tsc` runs TypeScript 7.1's compiler since g163: the package installed as `typescript7` owns the bin `tsc`; the
  engine reads the declarations with TypeScript 6's API (`import ts from "typescript"`), which keeps its own.
- A package installed under another name (`installedAs`) is declared only once the generation in place writes npm's
  alias (g162): an older manifest would write it under its own name, over the other version of the package.
- tsx reads the nearest tsconfig.json above the directory a process starts in, and follows its paths: a project of the
  repository without its own (std, the first time g163 moved it) was read with Trame's, whose paths lead `#std/*` to
  the version Trame imports, and its graph found the nodes its libraries choose "without a name". Each project's
  manifest writes its own (g162): after moving a project to a generation, run `trame manifest` there if `trame upgrade`
  did not.
- A build of Trame holds about two gigabytes of Node's heap, a shipment of a generation more: on a machine of 7 GB,
  whose default limit is 2.2 GB, g169's advance ran out of it. Run the engine there with
  `NODE_OPTIONS=--max-old-space-size=4500`; GitHub's runners (16 GB) need nothing. Since g171 an advance there runs with
  `3600` (each process then collects sooner: two engines, the measure and a build, share the machine), since g172 with
  `3000` (at `3600` the kernel killed the measure). A propagation's
  step in Trame (`upgrade`) starts the manifest again in nested engines and was killed twice for lack of memory: run
  `./trame.sh upgrade` then `./trame.sh manifest` in Trame by hand, build, then the projects after it (Poselia).
- The example reads std, data, commands, documents, judgment and access as they are, and with them how they make their
  versions (their `taken` and `sdlc`, which import libs/npm): it reads libs/npm as it is too. Read at a released
  version, npm's modules would be loaded by the example's compilation with the example's std, and shared with ci's in
  Trame's release scenario, where its component then finds no realization (`component-unwirable`).
- TypeScript 7.1's API reads a project right only as a configured project: a program made from options alone
  (`createPrograms`) loses Node's types and reads the kernel twice. `CheckedByTypeScriptSeven` serves the engine's
  configuration in place of the project's tsconfig.json, through the API's file system, and opens it as a project.
- An engine installed from npm lies inside the project it reads (`node_modules/@acsai/trame`): before g172 its kinds'
  catalogs of words were judged as the project's own language (`literal-in-language`), its kinds and views written into
  the project's tsconfig.json, and its own files led to the project's libraries. Since g172 the project API tells the
  engine's own files apart (`ofTheEngine`), unless the project lies within the engine (the language's home).
- The static analysis took every file under `node_modules` for a package's: a library installed from npm had each name
  its bodies use reported as reaching something undescribed (`effect-undescribed`, 772 on std). Since g172 a file the
  program is given (a module or a body of the graph) is the graph's, wherever it lies.
- Since g172 a program names a library's modules by the library's name (`#std/tooling`): a program assembled before
  imports them by their path from the program, which only the generation's layout holds.
- `trame.mjs` (since g172) resolves the pinned engine by its real path, and asks Node.js's ES modules, from the engine's
  directory, whether its packages are installed: through the link `.trame/trame`, or by CommonJS (which `NODE_PATH`
  reaches), a generation of the registry found the repository's packages, never installed its own, and failed to import
  `typescript`.
- An advance builds and assembles every engine at the scenarios' day (`TestDay`, 30 October): a program assembled then
  holds the values in force that day, and switches only at the dates of the project's own amendments, never at a
  library's (the assembler reads `dates()`, which lists the project's own nodes). The first g173 froze the names npm
  had before libs/npm 0.4.0's amendment, dated 17 December, and was undone: an amendment the engine is written against
  has no date.
- A documentation comment reads a word that starts with `@` as a tag of JSDoc, even within a line: a title written
  "Trame under @acsai" became "Trame under ". Name a scope without its `@` in a node's comment (libs/npm 0.4.0).
- `npm-publish` in Trame reads the records of the generations from `graph.json` (the archive of each one's language):
  build Trame after a promotion, so that the newest generation is there, before its workflow publishes it.
- Trame's scenarios compiled Poselia, whose code imports three: until g175 `trame install` left Poselia's packages out
  (Trame's workflows listed `apps/poselia` by hand), and a build of Trame on a repository just cloned failed six
  scenarios ("Cannot find module 'three'"). A project's build that reads another project says so in `RepositoryProjects`.
  Poselia uses Trame and is not part of it: since 18 December the scenarios run an application's commands on
  `examples/staged`, which Trame keeps for them, and nothing of Trame's reads Poselia (g176: g175, frozen before,
  still installed its packages; `trame ship RunnersWritten` then wrote the workflows without them, but the site's,
  which delivers Poselia's page). A project the scenarios run commands on is the project's own.
- Two builds of the same change differ by five seconds or more on a machine of two cores: build each side twice before
  believing a gain. On 18 December, asking the disk once per path in the scenarios' files in memory took fourteen
  seconds of calls out of a build's profile, and the build took as long: what they kept made the collector work as much.
- A page exported (`trame-page.html`, the name `trame export` gives it) is made, never committed: Trame's was committed
  at each generation until 18 December, 110 versions of 7 MB, 540 of the 570 MB a clone downloads (a page packs its
  graph compressed, so git cannot store one version against the one before). The advance still exports and checks it;
  the page people read is the site's, and its earlier days are the commits of `docs/`.

## 10. Reading further

The README (the why of each part), `generations/README.md` (generations and archived languages), `docs/adrs.md` (every
architecture decision in force), `docs/literals.md` (the catalogue of literals), and the example's `docs/`.
