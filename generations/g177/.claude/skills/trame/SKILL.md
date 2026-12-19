---
name: "trame"
description: "Use when working in a Trame project (a trame.json at its root): describing a product as a graph, writing kinds, views or bodies, shipping a version, advancing generations."
---

# Working in a Trame project

Trame describes a product as a graph written in TypeScript (`src/*.ts`), checks it at every build, renders it into
documents (`docs/`) and a page, assembles the programs that realise it, and ships its versions through the same graph.
The repository's `AGENTS.md` is the full guide; read it first, then keep to this loop.

## The primary rule

Every choice is a strategy of its domain, whatever the domain (business, infrastructure, communication, authorization):
abstract the contract at each level (a port), write the options as its strategies, and let a binding of the project
choose where each applies, with an ADR for its reasons. A value chosen among options is a decision; a way of doing is a
strategy. A standard format and a local engine first; a remote engine is one more strategy, when needed. Never switch
on a decision's word in a body.

## Before writing anything

1. Read `AGENTS.md` and `trame.json` (which libraries and generation the project uses, the kinds and views it carries
   besides the language's).
2. Build at today's date: `./trame.sh build` (a fixed date in the past hides the evidence given since: evidence counts
   from the day it was given; `--at <date>` shows the graph as it was that day). Read the summary's open issues, `docs/index.md`,
   `docs/owners.md` and `docs/review.md`: they are the work left (blocking holes, errors, warnings, each with its owner
   or its role, and its code: `value-undecided`, `literal-in-body`…, g111; a project raises codes by a binding to a
   realization of the judgment's `Hardening` (`#judgment/hardening`) where its build evaluates, g112). An owner is the handle of a declared actor (g113:
   kind `actor`; Trame's repository imports its people from `libs/team`); one nobody declares is an error. An agent
   gives evidence for someone only under a delegation of the role (g115: `--by lea --for karim`), never in their name
   otherwise.
3. Take the inventory: every node that is not held. Each unknown must be a **wait** (evidence a person or a machine
   will give: a check by hand, a review, an assumption, a measurement), never a **hole** (something the graph can never
   prove as written). A hole is fixed in the graph, not waited for.
4. Before changing a node: `./trame.sh view impact <Module.Node>` (what depends on it) and `view why <Module.Node>`.
   After changing it, `./trame.sh plan` says what a build would change against the last one (nodes added and removed,
   statuses, fields, results and edges, issues raised and resolved, the shipments touched), writing nothing.

## Writing

- Graph first, code after. Write by layers: product (goals, requirements with criteria, decisions with owner and
  rejected options, assumptions, SLOs), then ADRs (with what applies them), standards and vocabularies, architecture
  (components, ports with effects, environments), code (functions, implementations, catalogs), bindings, scenarios,
  data (datasets), delivery, and the SDLC (below).
- Leave an undecided value as `TODO`: it becomes a blocking hole naming its owner, which is better than a guess.
- A decided value changes by amendment, never in place (g85): `trame amend <node> <path> <value> --why … --by …` says
  first what it would change (a criterion that would fail refuses it), then writes `amend(…)` beside the node; its
  owner approves it when someone else wrote it. A cited value (a standard's constants, a quantity's units) changes only
  with its source (`--source`); code changes in the code. An amendment the code is written against has no date: dated,
  a build at an earlier day reads the code without it. A published `TODO` is decided by an amendment too, dated the day
  it is decided. An amendment of a body is composed with it wherever it runs, wired or assembled (g105); a body is
  amended in the code. A publication (g108) freezes what each kind says people decide (values chosen or cited, what is
  stated: a goal, an ADR, a decision's or a requirement's text, a rule); code stays free. A part nothing reads any more
  is taken out by a removal (g166: `removal(Target, "value.path", { owner, why })`). A statement changes by a new
  node that repeals it; `--migrate "why"` republishes a form, never a value. A project chooses the parts it publishes
  (g165): the obligation that applies `Published` names them by kind (`params: { parts: { [KindName.adr]: true,
  [KindName.decision]: [DeclarationPart.statement] } }`); a kind not named publishes nothing, none named means all.
- A change reaches main by a pull request (D1, g109): work on a branch, `trame publish` what people decided in it,
  open the pull request; each project's workflow (written by `trame ship RunnersWritten`) runs its `IntoMain` (or a
  library's `NextVersion`) and writes the review in the pull request. `./trame.sh pull-request "Title" --env Local`
  (`--env Session` in a session of Claude Code) pushes the branch, opens the pull request and asks GitHub to merge it
  once it holds unless it changes a `trame.lock`; one that does waits for its owner, who merges it with `./trame.sh
  merge [<n>] --env Local` once its checks passed (AGENTS.md, section 4b). After a release, `./trame.sh propagate --by
  <name> --env Local` carries it across the repository's projects. All three are std's commands Trame chooses by a
  binding (g117, std 0.23.0): never call `gh` to open or merge a pull request by hand. In Trame, `./trame.sh advance --by
  <name> [--accept] [--promote "…"]` makes the next generation in one command (g118). `./trame.sh explain <node>` says
  everything the graph says of a node; `./trame.sh examples --accept` writes again the outputs of syntax examples a
  writer's change moved. The
  repository's settings are a decision of Trame's graph (`MainBranch`), which an administrator applies with
  `./trame.sh ship RepositorySet --by <name>` (it reads them back; `--dry-run` only says what differs).
- A value holds at every date (g106): only an amendment has an end; one that ends over a value nobody decided is an
  error, and its owner is warned before it ends. A program switches at the days its amendments start or end, by
  `TRAME_TODAY` or today's UTC day. What the project decides and ships lives in the graph; what the product writes while
  it runs, for its users or its operators, is an entity.
- No literal in a body, a kind or a view: each is an error. A published value goes in a `standard`, a chosen one in a
  `decision`, a shared operation in a `structure`, a closed set of words in a `vocabulary`, words for people in a
  `catalog` (a scenario's check labels too), a name shared by engine and language in a prelude vocabulary, a private
  value in the function's constants, what a number measures in a `quantity`.
- A requirement's rule is a body (g79): `body: ({ … }) => (x) => …` with what it reads in `deps` (decisions, structures
  such as `Counts`, other rules), never a node named inside it; held to every check of a body (the only form since
  g97). An amendment of a rule patches `body` with `(previous) => (deps) => …`. The prelude has no unit: durations and
  ratios are std's quantities (`s`, `min`, `h`, `pct`); a body that meets JavaScript's clocks receives `Time`.
- Quantities (g80): a `quantity` node declares units (`units: { second: 1, minute: 60 }`), its source, its catalog
  (`written`), whether it is a `ratio`; values are typed `Quantity<typeof Q>` with constructors from `unitsOf(Q)`. std
  has `Time` (`Duration`, `s`, `min`, `h`) and `Ratio` (`Share`, `pct`). Adding, subtracting or comparing two
  quantities, or multiplying them when neither is a ratio, refuses the build; documents write each value in its units.
- A port may declare its effects method by method (`declaredEffects: { read: […], write: […] }`, g82): a body then has
  only the effects of the methods it calls on its parameters. `eval`, `Function` and `.constructor` refuse the build.
  An implementation is held to what its body reaches (g83): every module, package and host global it uses must be
  described (the judgment's `PlatformEffects`, Terraform's `TerraformEffects`, a package's `declaredEffects`), and within
  what its ports promise.
  A command another system interprets (SQL, a shell line, a URL) is typed by its intent (`Command<"read">`, g84),
  made only by the judgment's `Commands`; a cast that makes one refuses the build.
- A body gets everything through its parameters; only implementations touch the platform; a technology is named in
  one binding only. Look in `std/` (its README lists its modules) before writing a structure, a standard, a pattern,
  a port of the platform, a rule or an obligation.
- A new project starts with `trame init "Title" --by <owner>` in an empty directory (its configuration, a first
  module with its goal, this guide, the manifest); a library of a domain goes under `libs/` (`libs/geometry`).
- Every package names what it uses: `#trame/kernel`, `#trame/kinds/<kind>` for the language, `#std/<module>` for a
  library; never a relative path out of the package (refused). `trame manifest` writes where each name leads, and
  the project's tsconfig.json as the engine reads it (g162).
- The packages of Trame a project uses are `package` nodes of its graph (`joins`, `from`, `at`, `version`): change a
  version there, then `trame manifest` places it and writes `trame.json`; never edit `trame.json`'s references by hand.
  `from: "registry"` takes the version published under `~/.trame/registry` (`trame release <version> "what" --by <name>` in a library
  ships its version through the library's graph, freezes it and publishes it; a promoted generation is published with its language). A library published once runs, and is bundled
  into a page, with the language and the libraries of the project that reads it (a peer); a program Node.js runs is
  its launcher (`<name>.node.ts`, g99), which leads the names the same way before it runs the program. A reference
  behind the newest version its origin holds is warned: `trame upgrade [package…]` moves it, then runs the manifest,
  which installs the packages when the lockfile disagrees (g100); commit the lockfile, a CI installs with `npm ci`.
- TypeScript is std's (std 0.34.0): the language in `#std/languages`, its syntax elements in `#std/typescript`;
  Trame keeps only the writer of its programs. A library writes TypeScript with std's elements, never Trame's.
- The page is libs/documents' (documents 0.5.0): `Page`, its look, its words and its program `PageApp`, offered (no
  environment): a project assembles it for its browser environment with the browser's realizations the library offers;
  the engine bundles it (`TheProject.page()`). `trame payload`, `export` and `dev` are libs/commands' (0.5.0), on the
  engine's API (g136–g137) and std's `running` ports. Change the page in libs/documents, never in Trame. An exported
  page carries its day only (commands 0.9.0); it links to where its earlier days are read, each add-on of std's
  `EarlierVersions` the project chooses (`HistoryOnGitHub`, with its `PlaceOnGitHubSettings`).
- A command declares its line in its trigger (`command("view", { help, arguments, options })`): std reads it, hands
  the body `arguments` and `options` by name, and writes an answer of documents (`{ documents, places? }`) in the format
  `--format` names (std's option of every command, formats chosen on `AnswerFormats`). Never declare `--format` again.
- `trame plan`, `build`, `snapshot`, `view`, `payload`, `export`, `dev` are libs/commands' in every project (since g140,
  the engine keeps none): a project takes the library's composition `CommandsOnAMachine` by a choice of its own,
  `binding({ owner, takes: [CommandsOnAMachine], environments: [Local] })`, and libs/documents' `ThePageInABrowser` in
  its environment of a browser, with an ADR that adopts the libraries' decisions; `trame init` writes them
  (`src/taken.ts`). A composition is a choice that names no environment: what it chooses is judged on it. A command of
  the project named like a view is asked first; `trame view <name>` asks the view.
- What judges is `libs/judgment` (`#judgment/*`, P4): obligations, rules, `Hardening`, effects; how evidence is sealed is
  `libs/signatures` (`#signatures/*`, C4, g161), a project's choice. A body's
  contract (g144): each `language` says how its driver answers each check every body owes (`answers`); what it leaves
  unanswered warns on each of its bodies (`check-unanswered`), an answer the engine cannot keep is an error; a TypeScript
  dependency passed and never used is warned. YAML and Bash are std's languages: what ci's writers write is read back.
- An ADR that adopts a library's decision is adopted by its owner (g141): `trame evidence <adr> adopted --by <owner>`
  records it, tied to what it adopts; a version that changes it warns the owner to adopt again or decide otherwise.
  Record an adoption only in your own name, for a decision you or your team own.
- What renders documents is libs/documents' (`#documents/rendering`: `FileRendering`, `TerminalRendering`, `Common`,
  the Markdown, Mermaid and terminal syntax elements, the `Palette`): a command of a project renders with it; a new
  audience is a port of the project given to the library's `Rendering`.
- A choice is a concept: when someone could do it another way, name a port, its strategies (realizations) and the
  binding that says which applies where; a choice of value stays a decision with what it rejected; what nobody would
  change is just code. Every binding is applied by an architecture decision of its project (`choice-unbacked`, an
  error since g155), which may adopt a library's decision (`adopts`, a library's only) to take its reasons. A node
  other than a scenario never depends on a realization, only on its port (`realization-reached-directly`, g155).
- Every branch of code is classed by what decides it (g155, view `switches`): the word of a decision compared (a
  strategy hidden in the body: `strategy-hidden`, an error), a rule (decided against data), data, a decided flag or
  threshold, an answer, the body's own workings. Branch on data, never on a way of doing; a way of doing is a
  strategy of a port, chosen by a binding (AGENTS.md, section 5e). What the scenarios run is measured (g156,
  `CodeCoverage`; by V8 since g157), on demand since g158: `./trame.sh coverage --by <name>` records it as evidence that
  every build reads. A rule, a data branch or a decided flag whose way no scenario takes is warned (`branch-untested`):
  play the case that takes the way left, then measure again; code changed since the last measure awaits one
  (`coverage-awaited`). Since g164 a rule's acceptance criteria count as its cases, and a scenario plays a decided
  flag's other way by deciding it for itself (`given: [decides(Decision, value)]`, in its run only). Since g165 V8's
  counting is shared by every copy of its realization in a process: measure again after a generation older than g165.
  Since g167 a syntax element's branches are classed too, its examples are its cases, and a writer's settings (the
  artefact's decision it is given) are decided: a word of them compared in a writer is `strategy-hidden`.
- A new kind is the last resort: compose the existing kinds first and say what they cannot do; a kind lives in a
  library, never in a product, and comes with an ADR (composing as its rejected option), its laws, its words, an example
  and its documentation. A library carries its kinds and views in `src/kinds` and `src/views` (g104), its words in a
  catalog body; a project that imports it gets them.
- What a product keeps outside the graph (settings, records) is an `entity` of `libs/data` (`fields` with `stored.…`,
  `key`, `keptAs`, the `changes` its owner decided): wired, it gives its model; `Documents` keeps one value whole,
  `Records` many in SQL (`RecordsInSql`, `SqliteTables` or `PostgresTables`). A deployment keeps each entity's
  description; the entity computes the migration from each version kept, and the family `Migrated` keeps a shipment on
  a step its owner has not decided. A new table starts with the entity's `seed` where a binding chooses
  `SeedOfTheEntity`. Type values with `EntityOf<typeof E>`, never by hand (AGENTS.md, section 5c). An entity that
  keeps what belongs to someone says by which field (`ownedBy: { person: "driver" }`, or `tenant`).
- Every entry point says who calls it (`for:`), or the build refuses: `Anyone`, `TheSystem` (a schedule or a message
  only), `TheOperators` (the SDLC's programs, every owner's records) from `#std/access`, or the product's own
  `audience({ owner, carries: [Identity.person], admits: [role], serves })`. An entry point that reaches an owned entity
  is for an audience carrying that identity. Its component depends on libs/access's admission (`deps: { exposure,
  admission: CallerAdmission }`): the program checks who calls before the body (401, 403), the body receives
  `request.caller`, and data's records keep each caller to their own (std's `TheCaller`). Choose how callers are
  identified per environment (`BySession` with the accounts the product keeps, or `ByProvider`), and
  `CallerOfTheRequest` where the product runs. What a caller may do to a resource is the entry point's `guards:
  [permit(Rule), deny(Other)]`: each rule a function realizing libs/access's `Guarding` (reads, never writes) or a
  requirement; their decisions combine by the product's strategy of `Combining` (XACML 3.0's algorithms); relations
  follow the product's model in OpenFGA's JSON, checked by `RelationsHere` (AGENTS.md, section 5d; `docs/callers.md`).
  A caller carries attributes a guard compares with the resource's (access 0.3.0): the provider's claims its settings
  name, then each add-on of `SubjectAttributes` the product chooses. A product's first administrator is made by its
  deployment from a secret it is given (`RootAccount`, `RootSettings`, `DeploymentSecrets`), never a password printed.
- A rule applies a requirement of `#judgment/rules` (`Reaches`, `NeverReaches`, `Linked`, `WithoutEffects`, `WordsOf`) with
  its `params`, never a hidden function, and says why: it `serves` a goal, or an ADR applies it.
- Never edit `docs/`, `graph.json`, `snapshot.json`, `generations/`, `src/releases.ts` or `evidence/` by hand.

## What verifies code

The status of an entry point, a function or an implementation is that of what verifies it (`verifies`):

- A **scenario** verifies only what it runs: what its dependencies wire in its environment, and what that code uses.
  The build shows "The code it runs" under each scenario: read it before adding to `verifies`. A claim nothing runs is
  an error.
- A **check** run by a program verifies what its program runs on a machine (its entry point and its component's
  exposure) or what its artefacts carry (a delivered page and its component; `carries` on an exported page). A check by
  hand verifies what only a person sees or hears (a phone: the voice, the screen kept awake). `Verified` obliges only
  scenarios and checks a program runs; checks by hand are `Checked`'s business.
- An implementation chosen nowhere, a pattern followed by nothing, a decision applied only by such offered nodes: no
  status (judged where they are chosen). A project verifies the library adapters it chooses where they run.
- A decision's status, and a technical choice's, are strict: held only when each node applying it (each realization)
  that has a status holds; a decision applied only by nodes that never have one (ports, decisions) is an error.
- A requirement is held when it is right (its criteria pass) and followed: each node that follows it holds (code that
  calls it, a scenario or a check verifying code against it, a dataset whose rows it checks), or an obligation or a rule
  applies it. "Nothing makes the product follow this rule" is a hole: make the code call the rule, or remove it.
- Two owners who disagree about a rule settle it in the graph: an amendment its owner approves, or a rule that
  `constrains` the other with `examples` (its body receives the other's arguments, then its answer); a refused example
  makes both violated. Two rules computing the same kind of answer from the same arguments for the same need are warned
  (g81): constrain or amend one by the other, or type them more precisely.
- A node unknown while everything it reads holds is in a status cycle (unknown, without a word): break it.

## Shipping a version (the SDLC)

How a version becomes available is declared in the graph, with the kinds `role`, `artifact`, `check`, `review`,
`obligation`, `policy` and `shipment` (AGENTS.md, section 4b):

- An `artifact` says what is produced and by what (a delivery, an entry point, a component, a writer of `ci`); wired
  into a program it gives `{ path, media }`: a script names the artefact, never its path.
- A `check` is what a scenario in memory cannot see: run by an entry point of the project's SDLC component (`runs`), or
  made by hand from its `steps` and signed by a role (`by`). A failed check is a warning: it keeps the shipment, not the
  next build.
- A `review` names what must be reviewed (a dataset's rows in each language, or a node) and by which role; a role with
  `notAuthor` never reviews its own work.
- An `obligation` applies one family of `#judgment/obligations` (`Verified`, `Served`, `Applied`, `Reviewed`, `Checked`,
  `Ruled`, `Safe`, `Preceded`, `Identified`, `Published`; `Migrated` from `#data/obligations`) with its `params` (typed by the family's rule; a node where it reads one) and says what a gap weighs (`gaps: Severity.error` is
  an error of the graph, `Severity.warning` says it); a `policy` groups the obligations of a way of working, one per
  family.
- A `shipment` names a target, what it `ships`, the `policy` it follows, the entry points that `deploys` it, and the
  `environment` its programs are assembled for. What it must prove is derived from what it reaches (the artefacts,
  what produces them, what its programs wire; a library frozen at a version is covered by its release, which its own shipment of a version proved): keep
  `requires` for what derivation cannot see, and read `docs/pipelines.md` to see why each step is there. A decision
  the shipment itself applies is not one of its obligations (it is their evidence). Every shipment also proves the
  foundations (no literal, no value nobody decided, no error of the graph), which no policy can drop. A stage that
  follows others applies `Preceded` (`params: { by: [Preview] }`): `trame ship` promotes what they shipped first, the
  same file, never builds it again (g103).
- **Evidence expires with the code** (g70): an artefact holds while the code it was built from (its producer, wired
  where it ships; what it carries) is the code as it is, a check while its artefacts do and its program is the one that
  ran. After changing that code, ship again; evidence recorded before g70 has no code and is taken as stale.
- **Evidence is sealed and names its engine** (g72, g73): each record `trame ship` or `trame evidence` writes carries a
  seal and the way that made it, by the ways the project chooses (libs/signatures' `Signatures`, C4, g161: an SSH
  signature with the key git signs with when the person's actor declares it in `keys`, attribution otherwise); a record
  changed by hand, or signed by a key nobody declares, is not counted, and is an error naming it. What a program of the engine builds or
  checks names that engine by the fingerprint of its code (`engine.json` in each generation): it holds while the
  project pins that engine, so after moving a project to another generation, ship again. `trame ship` judges what it
  just built by the engine that built it; a build judges by the engine the project pins.
- The SDLC's programs are a component whose exposure is `ProgramCommands` (`#std/tooling`), using the ports `Files` and
  `HeadlessBrowser`; one binding chooses their machine realizations, another their memory ones, and scenarios test them
  in memory before they run for real. They are the project's commands (E3, g116): `./trame.sh <command>` assembles and
  runs one, `./trame.sh help` lists them; never run an assembled program by its path. With std's `CommandsInTheEngine`
  (g119) the program runs in the engine's process and reaches its modules. A command named like one of the engine's
  replaces it; a name the engine keeps (`init`, `doctor`, `help`, `manifest`) or a view has is an error (`command-hidden`).
- An extension point (`extensionPoint<C>`, g120) is answered by every realization one choice makes, in its order
  (pattern `Plugin`): `trame doctor` asks the add-ons of std's `MachineNeeds`, `trame init` calls those of
  `ProjectRepairs`. `trame init` in a project repairs it: only what lacks, never over a file, nothing the second time.
  A check with `command: EngineCommand.doctor` (g122) proves the project's add-ons to doctor; `trame ship` runs it.
  Questions of the machine without a provider (system, Node, Git) are in `libs/machine`, settings by the project's port
  realization (`WhatTheMachineRuns`); a provider's question lives with its adapter.
- The engine is a provider (g124): a command reaches it through std's ports (`#std/engine`: `TheProject`), realized by
  `ProjectInTheEngine` (the API the language defines, `runningEngine().api`) and, in a scenario, `ProjectCompiledHere`
  (a project the library carries under `src/`, named by its package: `#commands/samples/small`). The commands every
  project runs live in `libs/commands`, taken whole (`takes: [CommandsOnAMachine]`, in one environment); a check
  may run one (`runs: Plan`, g127).
- Reading a language is the engine's (g128): a `language` node's reader may be std's port `LanguageReading`
  (`ReadByTheEngine`, chosen where the build evaluates). HTML and CSS are std's (`#std/languages`). The documents'
  language is `libs/documents`' port `DocumentLanguage`, which a project realizes; `Dates`, `Lists`, `Punctuation`,
  `Units` come from `#documents/language`.
- A file that runs a shipment elsewhere (a GitHub workflow, a Bash script) is an `artifact` produced by a writer of `ci`
  (`GitHubWorkflow`, `ShellScript`), naming the shipment it `runs`, its `settings` and what it `publishes`: the graph
  decides what is published and kept, never the writer.

Run it:

```
./trame.sh ship <shipment> --by <name> --dry-run   # builds, checks, records, says what is missing and whose
./trame.sh ship <shipment> --by <name>             # then deploys and writes the dossier (evidence/shipments/)
./trame.sh evidence <node> passed|failed --by <name> [--subject <row>] [--language <tag>] [--note "…"] [--url <where>]
./trame.sh doctor                                   # does this machine run Trame? one line per question
./trame.sh plan [--at <date>]                       # what a build would change against graph.json, written nowhere
./trame.sh amend <node> <path> <value> --why "…" --by <name> [--dry-run]   # a chosen value, by amendment, said first
./trame.sh publish [--migrate "why"]                # freeze what people decided, part by part; --migrate: a form, never a value
```

Attribute what you run to yourself (`--by claude`), never to the user: a check by hand, a review or a phone test is
theirs to give with `trame evidence`, or from the page in `trame dev` (g146: "Give evidence" on its card). A runner of
GitHub records as itself (`--by github-actions --for <who started it>`), under a delegation of the role (g148); what a
run recorded there comes back by `trame bring-back <run>` (std 0.41.0: each stage GitHub attests whole), then a
pull request, never by copying `evidence/` by hand. The repository's site is made by `trame ship SiteOnPages` (std's
`make-site`), never by copying pages by hand. Record where you published an artefact (`trame evidence <artifact> passed --url
<where>`), after the shipment that built it.

## Checking

- Types are read by their structure (`decl.typeShapes`, `decl.signature.shapes`, compared with `sameShape`), and
  checked by TypeScript 7.1 in a process of its own, the strategy Trame chooses of the port `TypeChecking` (B3,
  g162–g163); the declarations are still read by TypeScript 6.
- `npx tsc --noEmit -p .` (TypeScript 7.1's tsc), then build (in Trame's own repository: the example at the day of the scenarios,
  `TRAME_TODAY=2026-10-30`, the decision `TestDay`, since its documents are what the scenarios compare a build with;
  then std, ci and Trame at today's date). Trust `docs/` only if the output ends with `written: …`: a refused build
  leaves the old documents.
- Runs are kept (g74 on): a scenario played, the reading of TypeScript and of each body are given back while what they
  read is as it was, under `.trame/runs` (never commit it; deleting it only costs time); the readings under the code
  that read them, for every engine and in the scenarios (g170: `OwnCode`, a body's own code, g169). A build of Trame takes about
  three and a half minutes from nothing, under two and a half after a change to a body of the engine (its scenarios
  compile the example and `examples/staged` again), under a minute after a change elsewhere, a quarter of a minute when nothing changed; two builds of
  the same change differ by five seconds or more, so build each side twice before believing a gain.
- Compare the documents with the previous ones: a change of the language changes no document; a change of the graph
  changes only what it means to. `./trame.sh test-kinds` plays the laws of the kinds and views.
- A page: export or deliver it and open it in Chromium (Playwright is installed) to see it runs without errors; in a
  project that declares it, `trame ship <shipment> --dry-run` does this through its own check, and in Trame
  `./trame.sh open-graph-page` opens the exported page.

## Changing the engine (Trame's own repository)

What the language needs from the engine is promoted first: change `src/` and the kernel's types, assemble the
candidate (`./trame.sh assemble TrameCli --env Local`, about a minute: it compiles Trame's graph, plays its scenarios and
refuses one in error), try it (`npx tsx out/local/trame-cli.ts …` on std, the example or Poselia; after a change of the
page, `./trame.sh assemble PageApp --env Browser` too, which trame dev serves), then promote it through Trame's
own shipment with that candidate, so the shipment runs the new code: `npx tsx out/local/trame-cli.ts ship NextGeneration
--by claude --promote "what changes" --accept` (about five minutes; `--accept` when the documents differ on purpose). Kinds
and views are shared live: a kind may read what only the new engine gives through an optional member (`g.code?.(…)`,
`g.libraryVersion?.(…)`). A wanted difference in the example's files is declared in the decision
`ExpectedDifferences` before the shipment, and the list emptied once the generation is in place. Trame's scenarios run
every command in memory (`MemoryFiles` over the disk, read back through `WriteLog`; `ExampleProcess`: `enter`, `answer`,
`started`; `MemoryTerminal.type`; `MemoryHttpServer.request`); what only the machine shows is proven by `trame doctor`,
run by a check of the shipment. Do not edit `src/`, `kinds/`, `views/`, `trame/`, `std/src/`, the example or Poselia
while a build or an advance of Trame runs: its scenarios read them. Differences land in `differences.diff`. To try a
language change that needs a new engine, keep it aside while assembling and shipping the candidate (the scenarios
compare the example with its documents, and the advance builds with both generations), try it with the candidate,
then bring it back once the generation is in place. A frozen program wires what older kinds gave, through the live
kinds: a change of a kind's form keeps the old form readable (with a warning) until nothing writes it. A
library's new nodes reach a project that pins a version only after `trame release <version> "what" --by <name>` in the library (it ships the library's `NextVersion`
first, an artefact `version: true` that holds all its code but the modules it `leaves`, its making, since g171, and
freezes nothing while it does not hold; libs/npm's `trame npm-publish` then publishes it on npm, from GitHub Actions at
each push on main, once a person brought the repository there with `trame npm-publish-all --first` at its root (each
package's first version, and its workflow attached as its publisher of trust); Trame publishes its newest
generation the same way, `@acsai/trame`, its program, the sources it reaches and the language, with `npx trame` as its
command, since g172) and the new
version in the project's `trame.json`, then `trame manifest`.