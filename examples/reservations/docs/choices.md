# Technical choices

*What answers each port in each environment on 30 October 2026: a technical choice says what it chooses, where, the patterns it follows, why, and what it rejected. The code that uses a port never names what answers it.*

> **28 technical choices for 55 ports, in 4 environments**

| Port | Test | Local | Production | Browser |
|---|---|---|---|---|
| [Reservation reading](architecture.md#ReservationReading) | [Reservations as records](infra.md#ReservationRecords) | [Reservations as records](infra.md#ReservationRecords) | [Reservations as records](infra.md#ReservationRecords) | — |
| [Cancellation records](architecture.md#Cancellations) | [Cancellations as records](infra.md#CancellationRecords) | [Cancellations as records](infra.md#CancellationRecords) | [Cancellations as records](infra.md#CancellationRecords) | — |
| [Payment provider](architecture.md#Payment) | [Simulated payment provider](infra.md#SimulatedPayment) | [Simulated payment provider](infra.md#SimulatedPayment) | [Real payment provider](infra.md#HttpPayment) | — |
| [Payment log](architecture.md#PaymentLog) | [Simulated payment provider](infra.md#SimulatedPayment) | [Simulated payment provider](infra.md#SimulatedPayment) | — | — |
| [Clock](architecture.md#Clock) | [Stopped clock](infra.md#StoppedClock) | [System clock](infra.md#SystemClock) | [System clock](infra.md#SystemClock) | — |
| [HTTP exposure](architecture.md#HttpExposure) | [Node HTTP server](infra.md#NodeServer) | [Node HTTP server](infra.md#NodeServer) | [Node HTTP server](infra.md#NodeServer) | — |
| [Passwords](../../../libs/access/docs/accounts.md#Passwords) | [Scrypt in Node.js](../../../libs/access/docs/accounts.md#ScryptPasswords) | [Scrypt in Node.js](../../../libs/access/docs/accounts.md#ScryptPasswords) | [Scrypt in Node.js](../../../libs/access/docs/accounts.md#ScryptPasswords) | — |
| [The tokens of sessions](../../../libs/access/docs/accounts.md#SessionTokens) | [Tokens drawn by Node.js](../../../libs/access/docs/accounts.md#RandomTokens) | [Tokens drawn by Node.js](../../../libs/access/docs/accounts.md#RandomTokens) | [Tokens drawn by Node.js](../../../libs/access/docs/accounts.md#RandomTokens) | — |
| [How a product's sessions are](../../../libs/access/docs/accounts.md#SessionSettings) | [The service's sessions](infra.md#OurSessions) | [The service's sessions](infra.md#OurSessions) | [The service's sessions](infra.md#OurSessions) | — |
| [The accounts a product keeps](../../../libs/access/docs/accounts.md#Accounts) | [Accounts as records](../../../libs/access/docs/accounts.md#AccountsAsRecords) | [Accounts as records](../../../libs/access/docs/accounts.md#AccountsAsRecords) | [Accounts as records](../../../libs/access/docs/accounts.md#AccountsAsRecords) | — |
| [The first administrator](../../../libs/access/docs/accounts.md#RootSettings) | [The service's root account](sdlc.md#OurRoot) | [The service's root account](sdlc.md#OurRoot) | [The service's root account](sdlc.md#OurRoot) | — |
| [The secrets of a deployment](../../../libs/access/docs/accounts.md#DeploymentSecrets) | [Secrets in memory](../../../libs/access/docs/accounts.md#SecretsInMemory) | [Secrets in the environment](../../../libs/access/docs/accounts.md#SecretsInTheEnvironment) | [Secrets in the environment](../../../libs/access/docs/accounts.md#SecretsInTheEnvironment) | — |
| [The secrets a scenario gives](../../../libs/access/docs/accounts.md#SecretsKept) | [Secrets in memory](../../../libs/access/docs/accounts.md#SecretsInMemory) | — | — | — |
| [The admission](../../../libs/access/docs/admission.md#CallerAdmission) | [Admitted by identity and roles](../../../libs/access/docs/admission.md#AdmittedByRoles) | [Admitted by identity and roles](../../../libs/access/docs/admission.md#AdmittedByRoles) | [Admitted by identity and roles](../../../libs/access/docs/admission.md#AdmittedByRoles) | — |
| [The attributes of who calls](../../../libs/access/docs/attributes.md#SubjectAttributes) | [An agent's limit, carried](rules.md#LimitOfAnAgent) | [An agent's limit, carried](rules.md#LimitOfAnAgent) | [An agent's limit, carried](rules.md#LimitOfAnAgent) | — |
| [How rules combine](../../../libs/access/docs/combining.md#Combining) | [Deny overrides](../../../libs/access/docs/combining.md#DenyOverrides) | [Deny overrides](../../../libs/access/docs/combining.md#DenyOverrides) | [Deny overrides](../../../libs/access/docs/combining.md#DenyOverrides) | — |
| [Who calls](../../../libs/access/docs/identification.md#Identification) | [Identified by a session](../../../libs/access/docs/accounts.md#BySession) | [Identified by a session](../../../libs/access/docs/accounts.md#BySession) | [Identified by a session](../../../libs/access/docs/accounts.md#BySession) | — |
| [The product's model of relations](../../../libs/access/docs/relations.md#RelationsModel) | [The service's relations follow its model](rules.md#OurModel) | [The service's relations follow its model](rules.md#OurModel) | [The service's relations follow its model](rules.md#OurModel) | — |
| [Relations](../../../libs/access/docs/relations.md#Relations) | [Relations checked here](../../../libs/access/docs/relations.md#RelationsHere) | [Relations checked here](../../../libs/access/docs/relations.md#RelationsHere) | [Relations checked here](../../../libs/access/docs/relations.md#RelationsHere) | — |
| [A database of SQL](../../../libs/data/docs/records.md#SqlDatabase) | [SQLite in memory](../../../libs/data/docs/records.md#SqliteInMemory) | [Local SQLite database](infra.md#FileDatabase) | [Production Postgres database](infra.md#PostgresDatabase) | — |
| [A dialect of SQL, for tables](../../../libs/data/docs/records.md#TableDialect) | [SQLite's tables](../../../libs/data/docs/records.md#SqliteTables) | [SQLite's tables](../../../libs/data/docs/records.md#SqliteTables) | [PostgreSQL's tables](../../../libs/data/docs/records.md#PostgresTables) | — |
| [What a new table starts with](../../../libs/data/docs/records.md#InitialRecords) | [The records its entity starts with](../../../libs/data/docs/records.md#SeedOfTheEntity) | [The records its entity starts with](../../../libs/data/docs/records.md#SeedOfTheEntity) | [No records to start with](../../../libs/data/docs/records.md#StartEmpty) | — |
| [Records](../../../libs/data/docs/records.md#Records) | [Records in SQL](../../../libs/data/docs/records.md#RecordsInSql) | [Records in SQL](../../../libs/data/docs/records.md#RecordsInSql) | [Records in SQL](../../../libs/data/docs/records.md#RecordsInSql) | — |
| [Window of the page](../../../libs/documents/docs/browser.md#PageWindow) | — | — | — | [The browser's window](../../../libs/documents/docs/browser.md#BrowserWindow) |
| [Memory of the page](../../../libs/documents/docs/browser.md#PageMemory) | — | — | — | [Local storage](../../../libs/documents/docs/browser.md#BrowserMemory) |
| [Feed of the graph](../../../libs/documents/docs/browser.md#GraphFeed) | — | — | — | [The globals of the page, and trame dev](../../../libs/documents/docs/browser.md#BrowserFeed) |
| [Amendments from the page](../../../libs/documents/docs/browser.md#PageAmendments) | — | — | — | [Amendments sent to trame dev](../../../libs/documents/docs/browser.md#BrowserAmendments) |
| [Evidence from the page](../../../libs/documents/docs/browser.md#PageEvidence) | — | — | — | [Evidence sent to trame dev](../../../libs/documents/docs/browser.md#BrowserEvidence) |
| [Decompression](../../../libs/documents/docs/browser.md#Decompression) | — | — | — | [The browser's gzip](../../../libs/documents/docs/browser.md#BrowserDecompression) |
| [The language of the documents](../../../libs/documents/docs/language.md#DocumentLanguage) | — | [In the language decided](../../../libs/documents/docs/language.md#InTheDecidedLanguage) | — | [In the language decided](../../../libs/documents/docs/language.md#InTheDecidedLanguage) |
| [Packing the graph](../../../libs/documents/docs/page.md#GraphPacking) | — | [gzip, in base64](../../../libs/documents/docs/page.md#GzipInBase64) | — | — |
| [The page's style sheets](../../../libs/documents/docs/page.md#PageSheets) | — | [Style sheets beside the library](../../../libs/documents/docs/page.md#SheetsBesideTheLibrary) | — | — |
| [Syntax of the documents written as files](../../../libs/documents/docs/rendering.md#FileSyntax) | — | [Markdown writer](../../../libs/documents/docs/rendering.md#MarkdownSyntax) | — | — |
| [Syntax of the terminal](../../../libs/documents/docs/rendering.md#TerminalSyntax) | — | [Plain text writer](../../../libs/documents/docs/rendering.md#PlainTextSyntax) | — | — |
| [Figures of the documents written as files](../../../libs/documents/docs/rendering.md#FileFigures) | — | [Mermaid diagrams](../../../libs/documents/docs/rendering.md#MermaidDiagrams) | — | — |
| [Figures of the terminal](../../../libs/documents/docs/rendering.md#TerminalFigures) | — | [Figures as text](../../../libs/documents/docs/rendering.md#TextFigures) | — | — |
| [Syntax of the page](../../../libs/documents/docs/rendering.md#PageSyntax) | — | [HTML writer](../../../libs/documents/docs/rendering.md#HtmlSyntax) | — | — |
| [Figures of the page](../../../libs/documents/docs/rendering.md#PageFigures) | — | [Figures in SVG](../../../libs/documents/docs/rendering.md#SvgFigures) | — | — |
| [Hardening](../../../libs/judgment/docs/hardening.md#Hardening) | [Judged our way](judgment.md#OurJudgment) | — | — | — |
| [Who calls](../../../std/docs/access.md#TheCaller) | [The caller kept in memory](../../../std/docs/access.md#CallerInMemory) | [The caller of the request](../../../std/docs/access.md#CallerOfTheRequest) | [The caller of the request](../../../std/docs/access.md#CallerOfTheRequest) | — |
| [How pull requests are opened](../../../std/docs/commands.md#PullRequestSettings) | — | [Our pull requests](sdlc.md#OurPullRequests) | — | — |
| [The project at hand](../../../std/docs/engine.md#TheProject) | — | [The project the engine prepared](../../../std/docs/engine.md#ProjectInTheEngine) | — | — |
| [Reading a language](../../../std/docs/engine.md#LanguageReading) | — | [Read by the engine](../../../std/docs/engine.md#ReadByTheEngine) | — | — |
| [Loading of a page](../../../std/docs/platform.md#PageLoading) | — | — | — | [The browser loads the page](../../../std/docs/platform.md#BrowserLoading) |
| [How a pull request is merged](../../../std/docs/repository.md#Merging) | — | [Merged once it holds, unless people decided](../../../std/docs/repository.md#MergedUnlessDecided) | — | — |
| [The branches](../../../std/docs/repository.md#Branches) | — | [Git's branches](../../../std/docs/repository.md#GitCliBranches) | — | — |
| [Pull requests](../../../std/docs/repository.md#PullRequests) | — | [GitHub's pull requests, by its command line](../../../std/docs/repository.md#GitHubCliPullRequests) | — | — |
| [The automatic merge](../../../std/docs/repository.md#AutoMerge) | — | [The automatic merge, by GitHub's command line](../../../std/docs/repository.md#AutoMergeByGitHubCli) | — | — |
| [The clock](../../../std/docs/running.md#TheClock) | [Stopped clock](infra.md#StoppedClock) | [The machine's clock](../../../std/docs/running.md#MachineClock) | [The machine's clock](../../../std/docs/running.md#MachineClock) | — |
| [Timers](../../../std/docs/running.md#Waiting) | — | [The machine's timers](../../../std/docs/running.md#MachineTimers) | — | — |
| [Serving HTTP](../../../std/docs/running.md#HttpServing) | — | [A server of Node.js](../../../std/docs/running.md#NodeHttpServing) | — | — |
| [Printing as it goes](../../../std/docs/running.md#LinesPrinted) | — | [The standard output](../../../std/docs/running.md#StandardOutput) | — | — |
| [Commands of a program](../../../std/docs/tooling.md#ProgramCommands) | — | [Commands run in the engine](../../../std/docs/tooling.md#CommandsInTheEngine) | — | — |
| [Formats of an answer](../../../std/docs/tooling.md#AnswerFormats) | — | [Documents at a terminal](../../../libs/documents/docs/rendering.md#AnswersAtATerminal), [Documents in Markdown](../../../libs/documents/docs/rendering.md#AnswersInMarkdown), [Documents in JSON](../../../std/docs/tooling.md#AnswersInJson) | — | — |
| [Project files](../../../std/docs/tooling.md#Files) | — | [The machine's files](../../../std/docs/tooling.md#MachineFiles) | — | — |

| Pattern | Status | Followed by |
|---|---|---|
| [Strategy](../../../std/docs/patterns.md#Strategy) | **held** | [What the service keeps, as tables](infra.md#KeptAsTables), [The first reservations outside production](infra.md#FirstReservationsOutsideProduction), [Nothing to start with in production](infra.md#EmptyInProduction), [A simulated payment provider outside production](infra.md#SimulatedProvider), [A stopped clock in the scenarios](infra.md#ScenarioClock), [Drivers sign in with an account the service keeps](infra.md#SignedInWithAccounts), [The caller kept in memory in the scenarios](infra.md#ScenarioCaller), [The rules combine as deny-overrides, on relations kept here](infra.md#RulesOfTheService), [How the service is judged](judgment.md#JudgedOurWay), [The root account, where the service is deployed](sdlc.md#RootOfTheService), [The root account, in the scenarios](sdlc.md#RootInTheScenarios), [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging), [Judged as the language says](../../../libs/access/docs/scenarios.md#LanguageJudgment), [Accounts on a database in memory](../../../libs/access/docs/scenarios.md#AccountsInMemory), [Each way of trusting the provider where it is played](../../../libs/access/docs/scenarios.md#ProviderAsSampled), [The provider for its people alone, where it is played](../../../libs/access/docs/scenarios.md#ProviderForItsPeople), [A provider in memory](../../../libs/access/docs/scenarios.md#ProviderInMemory), [The model read from its JSON, where it is played](../../../libs/access/docs/scenarios.md#ModelReadFromJson), [The scenarios' settings](../../../libs/access/docs/scenarios.md#ScenarioSettings), [Each algorithm where it is played](../../../libs/access/docs/scenarios.md#PermitOverridesPlayed), [First applicable, where it is played](../../../libs/access/docs/scenarios.md#FirstApplicablePlayed), [Deny unless permit, where it is played](../../../libs/access/docs/scenarios.md#DenyUnlessPermitPlayed), [Permit unless deny, where it is played](../../../libs/access/docs/scenarios.md#PermitUnlessDenyPlayed), [Merged once it holds, unless people decided](../../../libs/access/docs/sdlc.md#OurWayOfMerging), [The company's names on npm, chosen](../../../libs/access/docs/taken.md#NamesChosen), [Played on a small project](../../../libs/commands/docs/scenarios.md#PlayedOnASmallProject), [Files in Markdown, the terminal in text](../../../libs/commands/docs/scenarios.md#DocumentsAsFiles), [Figures in Mermaid and in text](../../../libs/commands/docs/scenarios.md#FiguresOfTheDocuments), [In the language libs/documents decided](../../../libs/commands/docs/scenarios.md#DocumentsLanguage), [The page, as a project makes it](../../../libs/commands/docs/scenarios.md#PageAsAProjectMakesIt), [Where the small project is, on GitHub](../../../libs/commands/docs/scenarios.md#TheSmallProjectPlaced), [Merged once it holds, unless people decided](../../../libs/commands/docs/sdlc.md#OurWayOfMerging), [The company's names on npm, chosen](../../../libs/commands/docs/taken.md#NamesChosen), [Documents, in memory](../../../libs/data/docs/scenarios.md#InMemory), [Tables seeded, in memory](../../../libs/data/docs/scenarios.md#SeededForScenarios), [PostgreSQL's dialect, read](../../../libs/data/docs/scenarios.md#PostgresForScenarios), [Merged once it holds, unless people decided](../../../libs/data/docs/sdlc.md#OurWayOfMerging), [The company's names on npm, chosen](../../../libs/data/docs/taken.md#NamesChosen), [In the language decided](../../../libs/documents/docs/compositions.md#DocumentsInTheirLanguage), [Documents in their syntaxes](../../../libs/documents/docs/compositions.md#DocumentsInTheirSyntaxes), [The scenarios' language](../../../libs/documents/docs/scenarios.md#InTheScenariosLanguage), [Files in Markdown](../../../libs/documents/docs/scenarios.md#FilesInMarkdown), [Figures in Mermaid](../../../libs/documents/docs/scenarios.md#FiguresInMermaid), [The terminal in text](../../../libs/documents/docs/scenarios.md#TerminalInText), [Figures at a terminal, as text](../../../libs/documents/docs/scenarios.md#TerminalFiguresAsText), [The page in HTML](../../../libs/documents/docs/scenarios.md#PageInHtml), [The page's figures in SVG](../../../libs/documents/docs/scenarios.md#PageFiguresDrawn), [Merged once it holds, unless people decided](../../../libs/documents/docs/sdlc.md#OurWayOfMerging), [The company's names on npm, chosen](../../../libs/documents/docs/taken.md#NamesChosen), [Judged as the language says](../../../libs/judgment/docs/scenarios.md#LanguageJudgment), [Judged strictly](../../../libs/judgment/docs/scenarios.md#StrictJudgment), [Merged once it holds, unless people decided](../../../libs/judgment/docs/sdlc.md#OurWayOfMerging), [The company's names on npm, chosen](../../../libs/judgment/docs/taken.md#NamesChosen), [npm, in memory](../../../libs/npm/docs/scenarios.md#NpmOfTheScenarios), [Played on the small project](../../../libs/npm/docs/scenarios.md#PlayedOnTheReleasedProject), [Merged once it holds, unless people decided](../../../libs/npm/docs/sdlc.md#OurWayOfMerging), [The company's names on npm, chosen](../../../libs/npm/docs/taken.md#NamesChosen), [Judged as the language says](../../../libs/npm/docs/taken.md#LanguageJudgment), [In memory](../../../std/docs/scenarios.md#InMemory), [The scenarios' settings](../../../std/docs/scenarios.md#ScenarioSettings), [Each way of merging where it is played](../../../std/docs/scenarios.md#ByAPersonPlayed), [Merged when it holds, where it is played](../../../std/docs/scenarios.md#WhenItHoldsPlayed), [Merged once it holds, unless people decided](../../../std/docs/sdlc.md#OurWayOfMerging), [The company's names on npm, chosen](../../../std/docs/taken.md#NamesChosen), [Judged as the language says](../../../std/docs/taken.md#LanguageJudgment) |
| [Adapter](../../../std/docs/patterns.md#Adapter) | **held** | [The provider's API in production](infra.md#ProviderApi), [Node's HTTP server](infra.md#HttpServerChoice), [The system clock elsewhere](infra.md#RealClock), [Passwords hashed and tokens drawn by Node](infra.md#HashedByNode), [The caller of each request, kept by Node](infra.md#CallerOfEachRequest), [Sessions end by the machine's clock in production](infra.md#SessionsByTheMachine), [Commands on this machine](sdlc.md#CommandsOnThisMachine), [Secrets where the service is deployed](sdlc.md#SecretsWhereItRuns), [Hashed and drawn for real](../../../libs/access/docs/scenarios.md#HashedForReal), [Signatures checked for real](../../../libs/access/docs/scenarios.md#SignaturesForReal), [Compiled by the engine that plays them](../../../libs/commands/docs/scenarios.md#CompiledByTheEngine), [The page's files and its reading, as on a machine](../../../libs/commands/docs/scenarios.md#PageFilesAsOnAMachine), [Waiting as a person would](../../../libs/commands/docs/scenarios.md#WaitingOnTheMachine), [The small project, served](../../../libs/commands/docs/scenarios.md#ServedFromTheSmallProject), [SQLite, in memory](../../../libs/data/docs/scenarios.md#SqliteForScenarios), [The page made on a machine](../../../libs/documents/docs/compositions.md#ThePageOnAMachine), [The page in a browser](../../../libs/documents/docs/compositions.md#ThePageInABrowser), [Read by the engine](../../../libs/documents/docs/scenarios.md#LanguagesRead), [Style sheets read beside the library](../../../libs/documents/docs/scenarios.md#SheetsRead), [The command, on a real graph](../../../libs/npm/docs/scenarios.md#CompiledByTheEngine), [Waiting on the machine](../../../std/docs/scenarios.md#WaitingAsAPersonWould), [Read by the engine that builds](../../../std/docs/scenarios.md#ReadInTheEngine) |
| [Abstract Factory](../../../std/docs/patterns.md#AbstractFactory) | **held** | [A SQLite database in memory for the scenarios](infra.md#ScenarioDatabase), [A SQLite file on the developer's machine](infra.md#LocalDatabase), [Postgres in production](infra.md#ProductionDatabase) |
| [Repository](../../../std/docs/patterns.md#Repository) | **held** | [Reservations and cancellations as repositories over the records](infra.md#RecordRepositories) |
| [Command](../../../std/docs/patterns.md#Command) | **held** | [Pull requests opened by the library](sdlc.md#PullRequestsOpened), [The commands on a machine](../../../libs/commands/docs/compositions.md#CommandsOnAMachine), [Published on npm, from a machine](../../../libs/npm/docs/publication.md#PublishedFromAMachine) |
| [Plugin](../../../std/docs/patterns.md#Plugin) | **held** | [Who calls carries their limit](infra.md#AttributesOfOurPeople), [The attributes the scenarios keep](../../../libs/access/docs/scenarios.md#AttributesOfTheScenarios), [The small project's history, on GitHub](../../../libs/commands/docs/scenarios.md#HistoryOfTheSmallProject), [Answers in every format](../../../libs/documents/docs/compositions.md#AnswersInEveryFormat), [The formats of the answers](../../../libs/documents/docs/scenarios.md#FormatsOfTheAnswers), [npm's source, the one origin of the scenarios](../../../libs/npm/docs/scenarios.md#NpmSourceOfTheScenarios), [The formats of the scenarios](../../../std/docs/scenarios.md#FormatsOfTheScenarios), [The scenarios' history, on GitHub](../../../std/docs/scenarios.md#HistoryOfTheScenarios) |

## Reservations · Infrastructure

<a id="ScenarioDatabase"></a>

### A SQLite database in memory for the scenarios

`ScenarioDatabase` · `src/infra.ts:252` · status: **held**

The database and its dialect, chosen together.

In [Test](infra.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [A database of SQL](../../../libs/data/docs/records.md#SqlDatabase) | [SQLite in memory](../../../libs/data/docs/records.md#SqliteInMemory) | an implementation |
| [A dialect of SQL, for tables](../../../libs/data/docs/records.md#TableDialect) | [SQLite's tables](../../../libs/data/docs/records.md#SqliteTables) | a function |

Context: Every scenario starts from the initial reservations and leaves nothing behind.

| Rejected | Why |
|---|---|
| A shared file | a scenario would see what the previous one wrote |

- Decided by: karim
- Chooses: [SQLite in memory](../../../libs/data/docs/records.md#SqliteInMemory), [SQLite's tables](../../../libs/data/docs/records.md#SqliteTables)
- In: [Test](infra.md#Test)
- Follows: [Abstract Factory](../../../std/docs/patterns.md#AbstractFactory)
- Applies: [What the service keeps is kept in SQL](principles.md#KeptInSql)

<a id="LocalDatabase"></a>

### A SQLite file on the developer's machine

`LocalDatabase` · `src/infra.ts:265` · status: **unknown**

The database and its dialect, chosen together.

In [Local](infra.md#Local):

| Port | Answered by | Which is |
|---|---|---|
| [A dialect of SQL, for tables](../../../libs/data/docs/records.md#TableDialect) | [SQLite's tables](../../../libs/data/docs/records.md#SqliteTables) | a function |
| [A database of SQL](../../../libs/data/docs/records.md#SqlDatabase) | [Local SQLite database](infra.md#FileDatabase) | an implementation |

Context: A developer runs the service without installing a database server; the reservations survive a restart.

| Rejected | Why |
|---|---|
| Postgres in a container | one more thing to install and start for a prototype |

- Decided by: karim
- Chooses: [Local SQLite database](infra.md#FileDatabase), [SQLite's tables](../../../libs/data/docs/records.md#SqliteTables)
- In: [Local](infra.md#Local)
- Follows: [Abstract Factory](../../../std/docs/patterns.md#AbstractFactory)
- Applies: [What the service keeps is kept in SQL](principles.md#KeptInSql)

<a id="ProductionDatabase"></a>

### Postgres in production

`ProductionDatabase` · `src/infra.ts:278` · status: **unknown**

The database and its dialect, chosen together.

In [Production](infra.md#Production):

| Port | Answered by | Which is |
|---|---|---|
| [A dialect of SQL, for tables](../../../libs/data/docs/records.md#TableDialect) | [PostgreSQL's tables](../../../libs/data/docs/records.md#PostgresTables) | a function |
| [A database of SQL](../../../libs/data/docs/records.md#SqlDatabase) | [Production Postgres database](infra.md#PostgresDatabase) | an implementation |

Context: Several instances of the service write at once, and the provider keeps the backups.

Consequences: Provisioned by Terraform with the graph's values; its statements come from PostgreSQL's dialect, which cannot be mixed with SQLite's. The prototype ships no Postgres driver yet.

| Rejected | Why |
|---|---|
| SQLite in production | one writer at a time, and the backups would be ours |

- Decided by: karim
- Chooses: [Production Postgres database](infra.md#PostgresDatabase), [PostgreSQL's tables](../../../libs/data/docs/records.md#PostgresTables)
- In: [Production](infra.md#Production)
- Follows: [Abstract Factory](../../../std/docs/patterns.md#AbstractFactory)
- Applies: [What the service keeps is kept in SQL](principles.md#KeptInSql)

<a id="KeptAsTables"></a>

### What the service keeps, as tables

`KeptAsTables` · `src/infra.ts:293` · status: **held**

Each entity the service keeps is a table, made ready by a deployment, migrated from the version the previous one kept and read back checked, by the library of data, whichever database answers.

In [Local](infra.md#Local), [Production](infra.md#Production), [Test](infra.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Records](../../../libs/data/docs/records.md#Records) | [Records in SQL](../../../libs/data/docs/records.md#RecordsInSql) | a function |

Context: A reservation is a row, and refunds are many: a database of SQL keeps them, and finds one by its key.

Consequences: No statement is written by hand: the dialect writes them from the entities, and a change of an entity is a migration its owner decides in the graph.

| Rejected | Why |
|---|---|
| A document per reservation | a reservation is found by its key among many, and two writes are kept together |

- Decided by: karim
- Chooses: [Records in SQL](../../../libs/data/docs/records.md#RecordsInSql)
- In: [Test](infra.md#Test), [Local](infra.md#Local), [Production](infra.md#Production)
- Follows: [Strategy](../../../std/docs/patterns.md#Strategy)
- Applies: [What the service keeps is kept in SQL](principles.md#KeptInSql)

<a id="FirstReservationsOutsideProduction"></a>

### The first reservations outside production

`FirstReservationsOutsideProduction` · `src/infra.ts:306` · status: **held**

In [Local](infra.md#Local), [Test](infra.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [What a new table starts with](../../../libs/data/docs/records.md#InitialRecords) | [The records its entity starts with](../../../libs/data/docs/records.md#SeedOfTheEntity) | a function |

Context: A scenario and a developer need reservations to read and cancel, and the service makes none: a table starts with the ones its entity declares.

- Decided by: karim
- Chooses: [The records its entity starts with](../../../libs/data/docs/records.md#SeedOfTheEntity)
- In: [Test](infra.md#Test), [Local](infra.md#Local)
- Follows: [Strategy](../../../std/docs/patterns.md#Strategy)
- Applies: [A table starts with reservations only outside production](principles.md#SeededOutsideProduction)

<a id="EmptyInProduction"></a>

### Nothing to start with in production

`EmptyInProduction` · `src/infra.ts:317` · status: **unknown**

In [Production](infra.md#Production):

| Port | Answered by | Which is |
|---|---|---|
| [What a new table starts with](../../../libs/data/docs/records.md#InitialRecords) | [No records to start with](../../../libs/data/docs/records.md#StartEmpty) | a function |

Context: In production, the reservations are the drivers': a table starts empty.

- Decided by: karim
- Chooses: [No records to start with](../../../libs/data/docs/records.md#StartEmpty)
- In: [Production](infra.md#Production)
- Follows: [Strategy](../../../std/docs/patterns.md#Strategy)
- Applies: [A table starts with reservations only outside production](principles.md#SeededOutsideProduction)

<a id="RecordRepositories"></a>

### Reservations and cancellations as repositories over the records

`RecordRepositories` · `src/infra.ts:328` · status: **held**

In [Local](infra.md#Local), [Production](infra.md#Production), [Test](infra.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Cancellation records](architecture.md#Cancellations) | [Cancellations as records](infra.md#CancellationRecords) | a function |
| [Reservation reading](architecture.md#ReservationReading) | [Reservations as records](infra.md#ReservationRecords) | a function |

Context: Reading a reservation and cancelling one ask for the domain's records, never for SQL: the repositories ask the records of the entities, whichever database keeps them.

Consequences: The repositories hold no driver and write no SQL: they name the entities, and the records find, insert and update them. Changing the database changes its choice (the driver and the dialect together), not them.

| Rejected | Why |
|---|---|
| Statements in the entry points | the cancellation would know the tables and the dialect |

- Decided by: karim
- Chooses: [Reservations as records](infra.md#ReservationRecords), [Cancellations as records](infra.md#CancellationRecords)
- In: [Test](infra.md#Test), [Local](infra.md#Local), [Production](infra.md#Production)
- Follows: [Repository](../../../std/docs/patterns.md#Repository)
- Applies: [What the service keeps is kept in SQL](principles.md#KeptInSql)

<a id="SimulatedProvider"></a>

### A simulated payment provider outside production

`SimulatedProvider` · `src/infra.ts:341` · status: **held**

In [Local](infra.md#Local), [Test](infra.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Payment provider](architecture.md#Payment), [Payment log](architecture.md#PaymentLog) | [Simulated payment provider](infra.md#SimulatedPayment) | a function |

Context: Refunds must be tried without money moving, and a scenario reads the calls that were made.

| Rejected | Why |
|---|---|
| The provider's sandbox | a network call in every scenario, and an account to keep |

- Decided by: karim
- Chooses: [Simulated payment provider](infra.md#SimulatedPayment)
- In: [Test](infra.md#Test), [Local](infra.md#Local)
- Follows: [Strategy](../../../std/docs/patterns.md#Strategy)
- Applies: [Refunds go through the provider, simulated outside production](principles.md#RefundsThroughTheProvider)

<a id="ProviderApi"></a>

### The provider's API in production

`ProviderApi` · `src/infra.ts:353` · status: **unknown**

In [Production](infra.md#Production):

| Port | Answered by | Which is |
|---|---|---|
| [Payment provider](architecture.md#Payment) | [Real payment provider](infra.md#HttpPayment) | an implementation |

Context: Refunds go through the payment provider, over HTTPS, with an idempotency key.

- Decided by: karim
- Chooses: [Real payment provider](infra.md#HttpPayment)
- In: [Production](infra.md#Production)
- Follows: [Adapter](../../../std/docs/patterns.md#Adapter)
- Applies: [Refunds go through the provider, simulated outside production](principles.md#RefundsThroughTheProvider)

<a id="HttpServerChoice"></a>

### Node's HTTP server

`HttpServerChoice` · `src/infra.ts:364` · status: **unknown**

In [Local](infra.md#Local), [Production](infra.md#Production), [Test](infra.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [HTTP exposure](architecture.md#HttpExposure) | [Node HTTP server](infra.md#NodeServer) | an implementation |

Context: The API is a handful of routes: Node's server is enough, and the scenarios call it as clients would.

| Rejected | Why |
|---|---|
| A web framework | a dependency for routing that the route syntax already declares |

- Decided by: karim
- Chooses: [Node HTTP server](infra.md#NodeServer)
- In: [Test](infra.md#Test), [Local](infra.md#Local), [Production](infra.md#Production)
- Follows: [Adapter](../../../std/docs/patterns.md#Adapter)
- Applies: [The API is served by Node](principles.md#ServedByNode)

<a id="ScenarioClock"></a>

### A stopped clock in the scenarios

`ScenarioClock` · `src/infra.ts:376` · status: **held**

In [Test](infra.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Clock](architecture.md#Clock), [The clock](../../../std/docs/running.md#TheClock) | [Stopped clock](infra.md#StoppedClock) | a function |

Context: The cancellation fee depends on the time left before the start: a scenario needs the same instant every time.

- Decided by: karim
- Chooses: [Stopped clock](infra.md#StoppedClock)
- In: [Test](infra.md#Test)
- Follows: [Strategy](../../../std/docs/patterns.md#Strategy)
- Applies: [The time is a port](principles.md#TimeAsAPort)

<a id="RealClock"></a>

### The system clock elsewhere

`RealClock` · `src/infra.ts:387` · status: **unknown**

In [Local](infra.md#Local), [Production](infra.md#Production):

| Port | Answered by | Which is |
|---|---|---|
| [Clock](architecture.md#Clock) | [System clock](infra.md#SystemClock) | an implementation |

Context: Outside the scenarios, the fee is computed at the real instant.

- Decided by: karim
- Chooses: [System clock](infra.md#SystemClock)
- In: [Local](infra.md#Local), [Production](infra.md#Production)
- Follows: [Adapter](../../../std/docs/patterns.md#Adapter)
- Applies: [The time is a port](principles.md#TimeAsAPort)

<a id="SignedInWithAccounts"></a>

### Drivers sign in with an account the service keeps

`SignedInWithAccounts` · `src/infra.ts:399` · status: **held**

The accounts, sessions and roles as the service's records, the admission before each body for drivers and support.

In [Local](infra.md#Local), [Production](infra.md#Production), [Test](infra.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [The accounts a product keeps](../../../libs/access/docs/accounts.md#Accounts) | [Accounts as records](../../../libs/access/docs/accounts.md#AccountsAsRecords) | a function |
| [Who calls](../../../libs/access/docs/identification.md#Identification) | [Identified by a session](../../../libs/access/docs/accounts.md#BySession) | a function |
| [The admission](../../../libs/access/docs/admission.md#CallerAdmission) | [Admitted by identity and roles](../../../libs/access/docs/admission.md#AdmittedByRoles) | a function |
| [How a product's sessions are](../../../libs/access/docs/accounts.md#SessionSettings) | [The service's sessions](infra.md#OurSessions) | a function |

Context: A driver reads and cancels their own reservations: the service must know who calls, and has no provider of identities to trust yet.

Consequences: A driver signs up with a password, signs in, and gives the token of their session with each request; support's agents hold a role the operators grant.

| Rejected | Why |
|---|---|
| A provider (OpenID Connect) | none chosen yet for a prototype: libs/access offers it, a choice away |

- Decided by: karim
- Chooses: [Accounts as records](../../../libs/access/docs/accounts.md#AccountsAsRecords), [Identified by a session](../../../libs/access/docs/accounts.md#BySession), [Admitted by identity and roles](../../../libs/access/docs/admission.md#AdmittedByRoles), [The service's sessions](infra.md#OurSessions)
- In: [Test](infra.md#Test), [Local](infra.md#Local), [Production](infra.md#Production)
- Follows: [Strategy](../../../std/docs/patterns.md#Strategy)
- Applies: [Who calls is known before the body](principles.md#KnownBeforeTheBody)

<a id="HashedByNode"></a>

### Passwords hashed and tokens drawn by Node

`HashedByNode` · `src/infra.ts:413` · status: **held**

Node's scrypt and random source, everywhere: the scenarios hash for real.

In [Local](infra.md#Local), [Production](infra.md#Production), [Test](infra.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [The tokens of sessions](../../../libs/access/docs/accounts.md#SessionTokens) | [Tokens drawn by Node.js](../../../libs/access/docs/accounts.md#RandomTokens) | an implementation |
| [Passwords](../../../libs/access/docs/accounts.md#Passwords) | [Scrypt in Node.js](../../../libs/access/docs/accounts.md#ScryptPasswords) | an implementation |

Context: A double of the hashing would agree with the scenarios whatever Node does.

- Decided by: karim
- Chooses: [Scrypt in Node.js](../../../libs/access/docs/accounts.md#ScryptPasswords), [Tokens drawn by Node.js](../../../libs/access/docs/accounts.md#RandomTokens)
- In: [Test](infra.md#Test), [Local](infra.md#Local), [Production](infra.md#Production)
- Follows: [Adapter](../../../std/docs/patterns.md#Adapter)
- Applies: [Who calls is known before the body](principles.md#KnownBeforeTheBody)

<a id="CallerOfEachRequest"></a>

### The caller of each request, kept by Node

`CallerOfEachRequest` · `src/infra.ts:425` · status: **unknown**

Where the service runs, each request's caller is kept for its body and what it reaches (Node's asynchronous context).

In [Local](infra.md#Local), [Production](infra.md#Production):

| Port | Answered by | Which is |
|---|---|---|
| [Who calls](../../../std/docs/access.md#TheCaller) | [The caller of the request](../../../std/docs/access.md#CallerOfTheRequest) | an implementation |

Context: Two requests answered at once each keep their own caller, down to the records.

- Decided by: karim
- Chooses: [The caller of the request](../../../std/docs/access.md#CallerOfTheRequest)
- In: [Local](infra.md#Local), [Production](infra.md#Production)
- Follows: [Adapter](../../../std/docs/patterns.md#Adapter)
- Applies: [Who calls is known before the body](principles.md#KnownBeforeTheBody)

<a id="ScenarioCaller"></a>

### The caller kept in memory in the scenarios

`ScenarioCaller` · `src/infra.ts:436` · status: **held**

In [Test](infra.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Who calls](../../../std/docs/access.md#TheCaller) | [The caller kept in memory](../../../std/docs/access.md#CallerInMemory) | a function |

Context: A scenario runs one request at a time: the caller is kept in memory.

- Decided by: karim
- Chooses: [The caller kept in memory](../../../std/docs/access.md#CallerInMemory)
- In: [Test](infra.md#Test)
- Follows: [Strategy](../../../std/docs/patterns.md#Strategy)
- Applies: [Who calls is known before the body](principles.md#KnownBeforeTheBody)

<a id="SessionsByTheMachine"></a>

### Sessions end by the machine's clock in production

`SessionsByTheMachine` · `src/infra.ts:448` · status: **unknown**

On a laptop, the commands the service takes bring the machine's clock already.

In [Production](infra.md#Production):

| Port | Answered by | Which is |
|---|---|---|
| [The clock](../../../std/docs/running.md#TheClock) | [The machine's clock](../../../std/docs/running.md#MachineClock) | an implementation |

Context: A session ends at an instant: the machine's clock says when.

- Decided by: karim
- Chooses: [The machine's clock](../../../std/docs/running.md#MachineClock)
- In: [Production](infra.md#Production)
- Follows: [Adapter](../../../std/docs/patterns.md#Adapter)
- Applies: [Who calls is known before the body](principles.md#KnownBeforeTheBody)

<a id="AttributesOfOurPeople"></a>

### Who calls carries their limit

`AttributesOfOurPeople` · `src/infra.ts:460` · status: **held**

An agent's limit, kept by the service, is an attribute of who calls wherever the service runs (C7, the end).

In [Local](infra.md#Local), [Production](infra.md#Production), [Test](infra.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [The attributes of who calls](../../../libs/access/docs/attributes.md#SubjectAttributes) | [An agent's limit, carried](rules.md#LimitOfAnAgent) | a function |

Context: 

- Decided by: karim
- Chooses: [An agent's limit, carried](rules.md#LimitOfAnAgent)
- In: [Test](infra.md#Test), [Local](infra.md#Local), [Production](infra.md#Production)
- Follows: [Plugin](../../../std/docs/patterns.md#Plugin)
- Applies: [The service is administered through its API](principles.md#AdministeredThroughItsApi)

<a id="RulesOfTheService"></a>

### The rules combine as deny-overrides, on relations kept here

`RulesOfTheService` · `src/infra.ts:471` · status: **held**

A rule that denies wins over one that permits; relations are checked on the service's records, in its model.

In [Local](infra.md#Local), [Production](infra.md#Production), [Test](infra.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [How rules combine](../../../libs/access/docs/combining.md#Combining) | [Deny overrides](../../../libs/access/docs/combining.md#DenyOverrides) | a function |
| [Relations](../../../libs/access/docs/relations.md#Relations) | [Relations checked here](../../../libs/access/docs/relations.md#RelationsHere) | a function |
| [The product's model of relations](../../../libs/access/docs/relations.md#RelationsModel) | [The service's relations follow its model](rules.md#OurModel) | a function |

Context: Support may cancel a reservation not started, unless it is on an ultra charger: a rule that forbids must win over one that allows, whatever their order.

| Rejected | Why |
|---|---|
| Permit overrides | an exception that forbids would be lost as soon as any rule allows |
| First applicable | the order of the guards would decide, and a guard added first would undo the others |
| A server of OpenFGA | a service to run for a handful of stations, whose links fit in the service's database |

- Decided by: karim
- Chooses: [Deny overrides](../../../libs/access/docs/combining.md#DenyOverrides), [Relations checked here](../../../libs/access/docs/relations.md#RelationsHere), [The service's relations follow its model](rules.md#OurModel)
- In: [Test](infra.md#Test), [Local](infra.md#Local), [Production](infra.md#Production)
- Follows: [Strategy](../../../std/docs/patterns.md#Strategy)
- Applies: [What a caller may do to a reservation is ruled before the body](principles.md#RuledBeforeTheBody)

## Reservations · Judgment

<a id="JudgedOurWay"></a>

### How the service is judged

`JudgedOurWay` · `src/judgment.ts:46` · status: **held**

Where its build evaluates, the service judges its own way.

In [Test](infra.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Hardening](../../../libs/judgment/docs/hardening.md#Hardening) | [Judged our way](judgment.md#OurJudgment) | a function |

Context: The build of the service evaluates in Test: its way of judging applies there, to the whole graph.

- Decided by: karim
- Chooses: [Judged our way](judgment.md#OurJudgment)
- In: [Test](infra.md#Test)
- Follows: [Strategy](../../../std/docs/patterns.md#Strategy)
- Applies: [The service judges itself harder than the language](principles.md#JudgedHarder)

## Reservations · SDLC

<a id="CommandsOnThisMachine"></a>

### Commands on this machine

`CommandsOnThisMachine` · `src/sdlc.ts:83` · status: **unknown**

The programs of the SDLC offer their commands to the engine that runs them, in its own process, as the standard library realizes it: trame ship runs the ones that deploy, a person types one through trame.

In [Local](infra.md#Local):

| Port | Answered by | Which is |
|---|---|---|
| [Commands of a program](../../../std/docs/tooling.md#ProgramCommands) | [Commands run in the engine](../../../std/docs/tooling.md#CommandsInTheEngine) | an implementation |

Context: trame ship runs the programs that deploy, and a person their commands, through the engine that reads the graph: one compilation, the same command line.

- Decided by: karim
- Chooses: [Commands run in the engine](../../../std/docs/tooling.md#CommandsInTheEngine)
- In: [Local](infra.md#Local)
- Follows: [Adapter](../../../std/docs/patterns.md#Adapter)
- Applies: [The service's SDLC runs with std's tooling and commands](principles.md#SdlcWithStd)

<a id="RootOfTheService"></a>

### The root account, where the service is deployed

`RootOfTheService` · `src/sdlc.ts:183` · status: **held**

Its first password is a variable of the environment the deployment runs in.

In [Local](infra.md#Local), [Production](infra.md#Production):

| Port | Answered by | Which is |
|---|---|---|
| [The first administrator](../../../libs/access/docs/accounts.md#RootSettings) | [The service's root account](sdlc.md#OurRoot) | a function |

Context: 

- Decided by: karim
- Chooses: [The service's root account](sdlc.md#OurRoot)
- In: [Local](infra.md#Local), [Production](infra.md#Production)
- Follows: [Strategy](../../../std/docs/patterns.md#Strategy)
- Applies: [The service is administered through its API](principles.md#AdministeredThroughItsApi)

<a id="SecretsWhereItRuns"></a>

### Secrets where the service is deployed

`SecretsWhereItRuns` · `src/sdlc.ts:194` · status: **unknown**

A secret is a variable of the environment the deployment runs in.

In [Local](infra.md#Local), [Production](infra.md#Production):

| Port | Answered by | Which is |
|---|---|---|
| [The secrets of a deployment](../../../libs/access/docs/accounts.md#DeploymentSecrets) | [Secrets in the environment](../../../libs/access/docs/accounts.md#SecretsInTheEnvironment) | an implementation |

Context: 

- Decided by: karim
- Chooses: [Secrets in the environment](../../../libs/access/docs/accounts.md#SecretsInTheEnvironment)
- In: [Local](infra.md#Local), [Production](infra.md#Production)
- Follows: [Adapter](../../../std/docs/patterns.md#Adapter)
- Applies: [The service is administered through its API](principles.md#AdministeredThroughItsApi)

<a id="RootInTheScenarios"></a>

### The root account, in the scenarios

`RootInTheScenarios` · `src/sdlc.ts:205` · status: **held**

The secret of its first password is the one a scenario gives.

In [Test](infra.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [The secrets of a deployment](../../../libs/access/docs/accounts.md#DeploymentSecrets), [The secrets a scenario gives](../../../libs/access/docs/accounts.md#SecretsKept) | [Secrets in memory](../../../libs/access/docs/accounts.md#SecretsInMemory) | a function |
| [The first administrator](../../../libs/access/docs/accounts.md#RootSettings) | [The service's root account](sdlc.md#OurRoot) | a function |

Context: 

- Decided by: karim
- Chooses: [The service's root account](sdlc.md#OurRoot), [Secrets in memory](../../../libs/access/docs/accounts.md#SecretsInMemory)
- In: [Test](infra.md#Test)
- Follows: [Strategy](../../../std/docs/patterns.md#Strategy)
- Applies: [The service is administered through its API](principles.md#AdministeredThroughItsApi)

<a id="OurWayOfMerging"></a>

### Merged once it holds, unless people decided

`OurWayOfMerging` · `src/sdlc.ts:423` · status: **held**

GitHub merges a pull request once its checks hold, unless it changes what people decided (a lock of the repository's projects): a person merges it then. std's way of merging, chosen where the project's commands run and its workflows are written (std 0.44.0, ci 0.13.0).

In [Local](infra.md#Local):

| Port | Answered by | Which is |
|---|---|---|
| [How a pull request is merged](../../../std/docs/repository.md#Merging) | [Merged once it holds, unless people decided](../../../std/docs/repository.md#MergedUnlessDecided) | a function |

Context: 

- Decided by: karim
- Chooses: [Merged once it holds, unless people decided](../../../std/docs/repository.md#MergedUnlessDecided)
- In: [Local](infra.md#Local)
- Follows: [Strategy](../../../std/docs/patterns.md#Strategy)
- Applies: [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided)

<a id="PullRequestsOpened"></a>

### Pull requests opened by the library

`PullRequestsOpened` · `src/sdlc.ts:507` · status: **unknown**

The service takes std's pull-request, on the machine, with its own settings; Git's and GitHub's command lines answer it there.

In [Local](infra.md#Local):

| Port | Answered by | Which is |
|---|---|---|
| [How pull requests are opened](../../../std/docs/commands.md#PullRequestSettings) | [Our pull requests](sdlc.md#OurPullRequests) | a function |
| the command pull-request | [Open a pull request](../../../std/docs/commands.md#OpenPullRequest) | a command of a library |
| [The automatic merge](../../../std/docs/repository.md#AutoMerge) | [The automatic merge, by GitHub's command line](../../../std/docs/repository.md#AutoMergeByGitHubCli) | an implementation |
| [The branches](../../../std/docs/repository.md#Branches) | [Git's branches](../../../std/docs/repository.md#GitCliBranches) | an implementation |
| [Pull requests](../../../std/docs/repository.md#PullRequests) | [GitHub's pull requests, by its command line](../../../std/docs/repository.md#GitHubCliPullRequests) | an implementation |

Context: Opening a pull request is the same for every project of a repository on GitHub: the library writes it once, the service says how it merges.

- Decided by: karim
- Chooses: [Open a pull request](../../../std/docs/commands.md#OpenPullRequest), [Our pull requests](sdlc.md#OurPullRequests), [Git's branches](../../../std/docs/repository.md#GitCliBranches), [GitHub's pull requests, by its command line](../../../std/docs/repository.md#GitHubCliPullRequests), [The automatic merge, by GitHub's command line](../../../std/docs/repository.md#AutoMergeByGitHubCli)
- In: [Local](infra.md#Local)
- Follows: [Command](../../../std/docs/patterns.md#Command)
- Applies: [The service's SDLC runs with std's tooling and commands](principles.md#SdlcWithStd)

## Reservations · What it takes

<a id="CommandsTaken"></a>

### What the libraries offer, taken: CommandsOnAMachine

`CommandsTaken` · `src/taken.ts:21` · status: **unknown**

Taken whole in Local, written by trame init.

In [Local](infra.md#Local):

Takes [The commands on a machine](../../../libs/commands/docs/compositions.md#CommandsOnAMachine), and what it chooses:

| Port | Answered by | Which is |
|---|---|---|
| the command build | [Build](../../../libs/commands/docs/commands.md#Build) | a command of a library |
| the command coverage | [Coverage](../../../libs/commands/docs/commands.md#Coverage) | a command of a library |
| the command dev | [Dev](../../../libs/commands/docs/commands.md#Dev) | a command of a library |
| the command export | [Export](../../../libs/commands/docs/commands.md#Export) | a command of a library |
| the command payload | [Payload](../../../libs/commands/docs/commands.md#Payload) | a command of a library |
| the command plan | [Plan](../../../libs/commands/docs/commands.md#Plan) | a command of a library |
| the command snapshot | [Snapshot](../../../libs/commands/docs/commands.md#Snapshot) | a command of a library |
| the command view | [View](../../../libs/commands/docs/commands.md#View) | a command of a library |
| [The language of the documents](../../../libs/documents/docs/language.md#DocumentLanguage) | [In the language decided](../../../libs/documents/docs/language.md#InTheDecidedLanguage) | a function |
| [Packing the graph](../../../libs/documents/docs/page.md#GraphPacking) | [gzip, in base64](../../../libs/documents/docs/page.md#GzipInBase64) | an implementation |
| [The page's style sheets](../../../libs/documents/docs/page.md#PageSheets) | [Style sheets beside the library](../../../libs/documents/docs/page.md#SheetsBesideTheLibrary) | an implementation |
| [Formats of an answer](../../../std/docs/tooling.md#AnswerFormats) | [Documents at a terminal](../../../libs/documents/docs/rendering.md#AnswersAtATerminal) | a function |
| [Formats of an answer](../../../std/docs/tooling.md#AnswerFormats) | [Documents in Markdown](../../../libs/documents/docs/rendering.md#AnswersInMarkdown) | a function |
| [Syntax of the page](../../../libs/documents/docs/rendering.md#PageSyntax) | [HTML writer](../../../libs/documents/docs/rendering.md#HtmlSyntax) | a function |
| [Syntax of the documents written as files](../../../libs/documents/docs/rendering.md#FileSyntax) | [Markdown writer](../../../libs/documents/docs/rendering.md#MarkdownSyntax) | a function |
| [Figures of the documents written as files](../../../libs/documents/docs/rendering.md#FileFigures) | [Mermaid diagrams](../../../libs/documents/docs/rendering.md#MermaidDiagrams) | a function |
| [Syntax of the terminal](../../../libs/documents/docs/rendering.md#TerminalSyntax) | [Plain text writer](../../../libs/documents/docs/rendering.md#PlainTextSyntax) | a function |
| [Figures of the page](../../../libs/documents/docs/rendering.md#PageFigures) | [Figures in SVG](../../../libs/documents/docs/rendering.md#SvgFigures) | a function |
| [Figures of the terminal](../../../libs/documents/docs/rendering.md#TerminalFigures) | [Figures as text](../../../libs/documents/docs/rendering.md#TextFigures) | a function |
| [The project at hand](../../../std/docs/engine.md#TheProject) | [The project the engine prepared](../../../std/docs/engine.md#ProjectInTheEngine) | an implementation |
| [Reading a language](../../../std/docs/engine.md#LanguageReading) | [Read by the engine](../../../std/docs/engine.md#ReadByTheEngine) | an implementation |
| [The clock](../../../std/docs/running.md#TheClock) | [The machine's clock](../../../std/docs/running.md#MachineClock) | an implementation |
| [Timers](../../../std/docs/running.md#Waiting) | [The machine's timers](../../../std/docs/running.md#MachineTimers) | an implementation |
| [Serving HTTP](../../../std/docs/running.md#HttpServing) | [A server of Node.js](../../../std/docs/running.md#NodeHttpServing) | an implementation |
| [Printing as it goes](../../../std/docs/running.md#LinesPrinted) | [The standard output](../../../std/docs/running.md#StandardOutput) | an implementation |
| [Formats of an answer](../../../std/docs/tooling.md#AnswerFormats) | [Documents in JSON](../../../std/docs/tooling.md#AnswersInJson) | a function |
| [Commands of a program](../../../std/docs/tooling.md#ProgramCommands) | [Commands run in the engine](../../../std/docs/tooling.md#CommandsInTheEngine) | an implementation |
| [Project files](../../../std/docs/tooling.md#Files) | [The machine's files](../../../std/docs/tooling.md#MachineFiles) | an implementation |

Context: Every project runs the same commands on its own graph: the engine's own reached its modules, out of reach of any project's choice.

- Decided by: karim
- Chooses: [In the language decided](../../../libs/documents/docs/language.md#InTheDecidedLanguage), [Markdown writer](../../../libs/documents/docs/rendering.md#MarkdownSyntax), [Mermaid diagrams](../../../libs/documents/docs/rendering.md#MermaidDiagrams), [Plain text writer](../../../libs/documents/docs/rendering.md#PlainTextSyntax), [Figures as text](../../../libs/documents/docs/rendering.md#TextFigures), [HTML writer](../../../libs/documents/docs/rendering.md#HtmlSyntax), [Figures in SVG](../../../libs/documents/docs/rendering.md#SvgFigures), [Documents at a terminal](../../../libs/documents/docs/rendering.md#AnswersAtATerminal), [Documents in Markdown](../../../libs/documents/docs/rendering.md#AnswersInMarkdown), [Documents in JSON](../../../std/docs/tooling.md#AnswersInJson), [Style sheets beside the library](../../../libs/documents/docs/page.md#SheetsBesideTheLibrary), [gzip, in base64](../../../libs/documents/docs/page.md#GzipInBase64), [Plan](../../../libs/commands/docs/commands.md#Plan), [Build](../../../libs/commands/docs/commands.md#Build), [Snapshot](../../../libs/commands/docs/commands.md#Snapshot), [View](../../../libs/commands/docs/commands.md#View), [Payload](../../../libs/commands/docs/commands.md#Payload), [Export](../../../libs/commands/docs/commands.md#Export), [Dev](../../../libs/commands/docs/commands.md#Dev), [Coverage](../../../libs/commands/docs/commands.md#Coverage), [Commands run in the engine](../../../std/docs/tooling.md#CommandsInTheEngine), [The project the engine prepared](../../../std/docs/engine.md#ProjectInTheEngine), [The machine's files](../../../std/docs/tooling.md#MachineFiles), [The machine's clock](../../../std/docs/running.md#MachineClock), [The machine's timers](../../../std/docs/running.md#MachineTimers), [A server of Node.js](../../../std/docs/running.md#NodeHttpServing), [The standard output](../../../std/docs/running.md#StandardOutput), [Read by the engine](../../../std/docs/engine.md#ReadByTheEngine)
- Takes: [The commands on a machine](../../../libs/commands/docs/compositions.md#CommandsOnAMachine)
- In: [Local](infra.md#Local)
- Applies: [Taken from the libraries](taken.md#TakenFromTheLibraries)

<a id="PageTaken"></a>

### What the libraries offer, taken: ThePageInABrowser

`PageTaken` · `src/taken.ts:27` · status: **held**

Taken whole in Browser, written by trame init.

In [Browser](taken.md#Browser):

Takes [The page in a browser](../../../libs/documents/docs/compositions.md#ThePageInABrowser), and what it chooses:

| Port | Answered by | Which is |
|---|---|---|
| [Amendments from the page](../../../libs/documents/docs/browser.md#PageAmendments) | [Amendments sent to trame dev](../../../libs/documents/docs/browser.md#BrowserAmendments) | an implementation |
| [Decompression](../../../libs/documents/docs/browser.md#Decompression) | [The browser's gzip](../../../libs/documents/docs/browser.md#BrowserDecompression) | an implementation |
| [Evidence from the page](../../../libs/documents/docs/browser.md#PageEvidence) | [Evidence sent to trame dev](../../../libs/documents/docs/browser.md#BrowserEvidence) | an implementation |
| [Feed of the graph](../../../libs/documents/docs/browser.md#GraphFeed) | [The globals of the page, and trame dev](../../../libs/documents/docs/browser.md#BrowserFeed) | an implementation |
| [Memory of the page](../../../libs/documents/docs/browser.md#PageMemory) | [Local storage](../../../libs/documents/docs/browser.md#BrowserMemory) | an implementation |
| [Window of the page](../../../libs/documents/docs/browser.md#PageWindow) | [The browser's window](../../../libs/documents/docs/browser.md#BrowserWindow) | an implementation |
| [The language of the documents](../../../libs/documents/docs/language.md#DocumentLanguage) | [In the language decided](../../../libs/documents/docs/language.md#InTheDecidedLanguage) | a function |
| [Loading of a page](../../../std/docs/platform.md#PageLoading) | [The browser loads the page](../../../std/docs/platform.md#BrowserLoading) | an implementation |

Context: A project assembles the library's page for its own environment of a browser: what the program asks of the browser is what every browser has.

- Decided by: karim
- Chooses: [In the language decided](../../../libs/documents/docs/language.md#InTheDecidedLanguage), [The browser loads the page](../../../std/docs/platform.md#BrowserLoading), [The browser's window](../../../libs/documents/docs/browser.md#BrowserWindow), [Local storage](../../../libs/documents/docs/browser.md#BrowserMemory), [The globals of the page, and trame dev](../../../libs/documents/docs/browser.md#BrowserFeed), [Amendments sent to trame dev](../../../libs/documents/docs/browser.md#BrowserAmendments), [Evidence sent to trame dev](../../../libs/documents/docs/browser.md#BrowserEvidence), [The browser's gzip](../../../libs/documents/docs/browser.md#BrowserDecompression)
- Takes: [The page in a browser](../../../libs/documents/docs/compositions.md#ThePageInABrowser)
- In: [Browser](taken.md#Browser)
- Applies: [Taken from the libraries](taken.md#TakenFromTheLibraries)
