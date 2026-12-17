# Technical choices

*What answers each port in each environment on 17 December 2026: a technical choice says what it chooses, where, the patterns it follows, why, and what it rejected. The code that uses a port never names what answers it.*

> **18 technical choices for 51 ports, in 10 environments**

| Port | Test | A provider | A provider trusted for its people alone | A model read from its JSON | Permit overrides | First applicable | Deny unless permit | Permit unless deny | Local | Browser |
|---|---|---|---|---|---|---|---|---|---|---|
| [Passwords](accounts.md#Passwords) | [Scrypt in Node.js](accounts.md#ScryptPasswords) | — | — | [Scrypt in Node.js](accounts.md#ScryptPasswords) | — | — | — | — | — | — |
| [The tokens of sessions](accounts.md#SessionTokens) | [Tokens drawn by Node.js](accounts.md#RandomTokens) | — | — | [Tokens drawn by Node.js](accounts.md#RandomTokens) | — | — | — | — | — | — |
| [How a product's sessions are](accounts.md#SessionSettings) | [Sessions of the scenarios](scenarios.md#ScenarioSessions) | — | — | — | — | — | — | — | — | — |
| [The accounts a product keeps](accounts.md#Accounts) | [Accounts as records](accounts.md#AccountsAsRecords) | — | — | [Accounts as records](accounts.md#AccountsAsRecords) | — | — | — | — | — | — |
| [The first administrator](accounts.md#RootSettings) | [The scenarios' first administrator](scenarios.md#ScenarioRoot) | — | — | — | — | — | — | — | — | — |
| [The secrets of a deployment](accounts.md#DeploymentSecrets) | [Secrets in memory](accounts.md#SecretsInMemory) | — | — | — | — | — | — | — | — | — |
| [The secrets a scenario gives](accounts.md#SecretsKept) | [Secrets in memory](accounts.md#SecretsInMemory) | — | — | — | — | — | — | — | — | — |
| [The admission](admission.md#CallerAdmission) | [Admitted by identity and roles](admission.md#AdmittedByRoles) | [Admitted by identity and roles](admission.md#AdmittedByRoles) | [Admitted by identity and roles](admission.md#AdmittedByRoles) | [Admitted by identity and roles](admission.md#AdmittedByRoles) | — | — | — | — | — | — |
| [The attributes of who calls](attributes.md#SubjectAttributes) | [What the scenarios keep of their people](scenarios.md#ScenarioAttributes) | — | — | — | — | — | — | — | — | — |
| [How rules combine](combining.md#Combining) | [Deny overrides](combining.md#DenyOverrides) | [Deny overrides](combining.md#DenyOverrides) | [Deny overrides](combining.md#DenyOverrides) | [Deny overrides](combining.md#DenyOverrides) | [Permit overrides](combining.md#PermitOverrides) | [First applicable](combining.md#FirstApplicable) | [Deny unless permit](combining.md#DenyUnlessPermit) | [Permit unless deny](combining.md#PermitUnlessDeny) | — | — |
| [Who calls](identification.md#Identification) | [Identified by a session](accounts.md#BySession) | [Identified by the provider](provider.md#ByProvider) | [Identified by the provider](provider.md#ByProvider) | [Identified by a session](accounts.md#BySession) | — | — | — | — | — | — |
| [The provider a product trusts](provider.md#ProviderSettings) | — | [The provider of the scenarios](scenarios.md#ScenarioProvider) | [The provider of the scenarios, for its people alone](scenarios.md#BareProvider) | — | — | — | — | — | — | — |
| [The provider's keys](provider.md#ProviderKeys) | — | [The provider's keys, in memory](scenarios.md#KeysInMemory) | [The provider's keys, in memory](scenarios.md#KeysInMemory) | — | — | — | — | — | — | — |
| [The product's model of relations](relations.md#RelationsModel) | [The model the scenarios follow](scenarios.md#ScenarioModel) | — | — | [The model read from its JSON](scenarios.md#ModelOfItsJson) | — | — | — | — | — | — |
| [Relations](relations.md#Relations) | [Relations checked here](relations.md#RelationsHere) | — | — | [Relations checked here](relations.md#RelationsHere) | — | — | — | — | — | — |
| [A database of SQL](../.trame/data/docs/records.md#SqlDatabase) | [SQLite in memory](../.trame/data/docs/records.md#SqliteInMemory) | — | — | [SQLite in memory](../.trame/data/docs/records.md#SqliteInMemory) | — | — | — | — | — | — |
| [A dialect of SQL, for tables](../.trame/data/docs/records.md#TableDialect) | [SQLite's tables](../.trame/data/docs/records.md#SqliteTables) | — | — | [SQLite's tables](../.trame/data/docs/records.md#SqliteTables) | — | — | — | — | — | — |
| [What a new table starts with](../.trame/data/docs/records.md#InitialRecords) | [No records to start with](../.trame/data/docs/records.md#StartEmpty) | — | — | [No records to start with](../.trame/data/docs/records.md#StartEmpty) | — | — | — | — | — | — |
| [Records](../.trame/data/docs/records.md#Records) | [Records in SQL](../.trame/data/docs/records.md#RecordsInSql) | — | — | [Records in SQL](../.trame/data/docs/records.md#RecordsInSql) | — | — | — | — | — | — |
| [Window of the page](../.trame/documents/docs/browser.md#PageWindow) | — | — | — | — | — | — | — | — | — | [The browser's window](../.trame/documents/docs/browser.md#BrowserWindow) |
| [Memory of the page](../.trame/documents/docs/browser.md#PageMemory) | — | — | — | — | — | — | — | — | — | [Local storage](../.trame/documents/docs/browser.md#BrowserMemory) |
| [Feed of the graph](../.trame/documents/docs/browser.md#GraphFeed) | — | — | — | — | — | — | — | — | — | [The globals of the page, and trame dev](../.trame/documents/docs/browser.md#BrowserFeed) |
| [Amendments from the page](../.trame/documents/docs/browser.md#PageAmendments) | — | — | — | — | — | — | — | — | — | [Amendments sent to trame dev](../.trame/documents/docs/browser.md#BrowserAmendments) |
| [Evidence from the page](../.trame/documents/docs/browser.md#PageEvidence) | — | — | — | — | — | — | — | — | — | [Evidence sent to trame dev](../.trame/documents/docs/browser.md#BrowserEvidence) |
| [Decompression](../.trame/documents/docs/browser.md#Decompression) | — | — | — | — | — | — | — | — | — | [The browser's gzip](../.trame/documents/docs/browser.md#BrowserDecompression) |
| [The language of the documents](../.trame/documents/docs/language.md#DocumentLanguage) | — | — | — | — | — | — | — | — | [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage) | [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage) |
| [Packing the graph](../.trame/documents/docs/page.md#GraphPacking) | — | — | — | — | — | — | — | — | [gzip, in base64](../.trame/documents/docs/page.md#GzipInBase64) | — |
| [The page's style sheets](../.trame/documents/docs/page.md#PageSheets) | — | — | — | — | — | — | — | — | [Style sheets beside the library](../.trame/documents/docs/page.md#SheetsBesideTheLibrary) | — |
| [Syntax of the documents written as files](../.trame/documents/docs/rendering.md#FileSyntax) | — | — | — | — | — | — | — | — | [Markdown writer](../.trame/documents/docs/rendering.md#MarkdownSyntax) | — |
| [Syntax of the terminal](../.trame/documents/docs/rendering.md#TerminalSyntax) | — | — | — | — | — | — | — | — | [Plain text writer](../.trame/documents/docs/rendering.md#PlainTextSyntax) | — |
| [Figures of the documents written as files](../.trame/documents/docs/rendering.md#FileFigures) | — | — | — | — | — | — | — | — | [Mermaid diagrams](../.trame/documents/docs/rendering.md#MermaidDiagrams) | — |
| [Figures of the terminal](../.trame/documents/docs/rendering.md#TerminalFigures) | — | — | — | — | — | — | — | — | [Figures as text](../.trame/documents/docs/rendering.md#TextFigures) | — |
| [Syntax of the page](../.trame/documents/docs/rendering.md#PageSyntax) | — | — | — | — | — | — | — | — | [HTML writer](../.trame/documents/docs/rendering.md#HtmlSyntax) | — |
| [Figures of the page](../.trame/documents/docs/rendering.md#PageFigures) | — | — | — | — | — | — | — | — | [Figures in SVG](../.trame/documents/docs/rendering.md#SvgFigures) | — |
| [Hardening](../.trame/judgment/docs/hardening.md#Hardening) | [As the language says](../.trame/judgment/docs/hardening.md#AsTheLanguageSays) | — | — | — | — | — | — | — | — | — |
| [The versions a project froze](../.trame/npm/docs/publication.md#FrozenVersions) | — | — | — | — | — | — | — | — | [A library's releases](../.trame/npm/docs/publication.md#ReleasesOfALibrary) | — |
| [The names on npm](../.trame/npm/docs/registry.md#NpmNames) | — | — | — | — | — | — | — | — | [Trame's names](../.trame/npm/docs/registry.md#NamesOfTrame) | — |
| [npm's command line](../.trame/npm/docs/registry.md#NpmCli) | — | — | — | — | — | — | — | — | [npm on the machine](../.trame/npm/docs/registry.md#NpmOnTheMachine) | — |
| [Who calls](../.trame/std/docs/access.md#TheCaller) | [The caller kept in memory](../.trame/std/docs/access.md#CallerInMemory) | [The caller kept in memory](../.trame/std/docs/access.md#CallerInMemory) | [The caller kept in memory](../.trame/std/docs/access.md#CallerInMemory) | [The caller kept in memory](../.trame/std/docs/access.md#CallerInMemory) | — | — | — | — | — | — |
| [The project at hand](../.trame/std/docs/engine.md#TheProject) | — | — | — | — | — | — | — | — | [The project the engine prepared](../.trame/std/docs/engine.md#ProjectInTheEngine) | — |
| [Reading a language](../.trame/std/docs/engine.md#LanguageReading) | — | — | — | — | — | — | — | — | [Read by the engine](../.trame/std/docs/engine.md#ReadByTheEngine) | — |
| [Loading of a page](../.trame/std/docs/platform.md#PageLoading) | — | — | — | — | — | — | — | — | — | [The browser loads the page](../.trame/std/docs/platform.md#BrowserLoading) |
| [How a pull request is merged](../.trame/std/docs/repository.md#Merging) | — | — | — | — | — | — | — | — | [Merged once it holds, unless people decided](../.trame/std/docs/repository.md#MergedUnlessDecided) | — |
| [The clock](../.trame/std/docs/running.md#TheClock) | [A clock stopped](../.trame/std/docs/running.md#ClockStopped) | [A clock stopped](../.trame/std/docs/running.md#ClockStopped) | [A clock stopped](../.trame/std/docs/running.md#ClockStopped) | [A clock stopped](../.trame/std/docs/running.md#ClockStopped) | — | — | — | — | [The machine's clock](../.trame/std/docs/running.md#MachineClock) | — |
| [Timers](../.trame/std/docs/running.md#Waiting) | — | — | — | — | — | — | — | — | [The machine's timers](../.trame/std/docs/running.md#MachineTimers) | — |
| [Serving HTTP](../.trame/std/docs/running.md#HttpServing) | — | — | — | — | — | — | — | — | [A server of Node.js](../.trame/std/docs/running.md#NodeHttpServing) | — |
| [Printing as it goes](../.trame/std/docs/running.md#LinesPrinted) | — | — | — | — | — | — | — | — | [The standard output](../.trame/std/docs/running.md#StandardOutput) | — |
| [Commands of a program](../.trame/std/docs/tooling.md#ProgramCommands) | — | — | — | — | — | — | — | — | [Commands run in the engine](../.trame/std/docs/tooling.md#CommandsInTheEngine) | — |
| [Formats of an answer](../.trame/std/docs/tooling.md#AnswerFormats) | — | — | — | — | — | — | — | — | [Documents at a terminal](../.trame/documents/docs/rendering.md#AnswersAtATerminal), [Documents in Markdown](../.trame/documents/docs/rendering.md#AnswersInMarkdown), [Documents in JSON](../.trame/std/docs/tooling.md#AnswersInJson) | — |
| [Project files](../.trame/std/docs/tooling.md#Files) | — | — | — | — | — | — | — | — | [The machine's files](../.trame/std/docs/tooling.md#MachineFiles) | — |
| [The sources of each origin](../.trame/std/docs/tooling.md#OriginSources) | — | — | — | — | — | — | — | — | [Packages from npm](../.trame/npm/docs/registry.md#NpmRegistry) | — |

| Pattern | Status | Followed by |
|---|---|---|
| [Strategy](../.trame/std/docs/patterns.md#Strategy) | **held** | [Judged as the language says](scenarios.md#LanguageJudgment), [Accounts on a database in memory](scenarios.md#AccountsInMemory), [Each way of trusting the provider where it is played](scenarios.md#ProviderAsSampled), [The provider for its people alone, where it is played](scenarios.md#ProviderForItsPeople), [A provider in memory](scenarios.md#ProviderInMemory), [The model read from its JSON, where it is played](scenarios.md#ModelReadFromJson), [The scenarios' settings](scenarios.md#ScenarioSettings), [Each algorithm where it is played](scenarios.md#PermitOverridesPlayed), [First applicable, where it is played](scenarios.md#FirstApplicablePlayed), [Deny unless permit, where it is played](scenarios.md#DenyUnlessPermitPlayed), [Permit unless deny, where it is played](scenarios.md#PermitUnlessDenyPlayed), [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging), [Played on a small project](../.trame/commands/docs/scenarios.md#PlayedOnASmallProject), [Files in Markdown, the terminal in text](../.trame/commands/docs/scenarios.md#DocumentsAsFiles), [Figures in Mermaid and in text](../.trame/commands/docs/scenarios.md#FiguresOfTheDocuments), [In the language libs/documents decided](../.trame/commands/docs/scenarios.md#DocumentsLanguage), [The page, as a project makes it](../.trame/commands/docs/scenarios.md#PageAsAProjectMakesIt), [Where the small project is, on GitHub](../.trame/commands/docs/scenarios.md#TheSmallProjectPlaced), [Documents, in memory](../.trame/data/docs/scenarios.md#InMemory), [Tables seeded, in memory](../.trame/data/docs/scenarios.md#SeededForScenarios), [PostgreSQL's dialect, read](../.trame/data/docs/scenarios.md#PostgresForScenarios), [In the language decided](../.trame/documents/docs/compositions.md#DocumentsInTheirLanguage), [Documents in their syntaxes](../.trame/documents/docs/compositions.md#DocumentsInTheirSyntaxes), [The scenarios' language](../.trame/documents/docs/scenarios.md#InTheScenariosLanguage), [Files in Markdown](../.trame/documents/docs/scenarios.md#FilesInMarkdown), [Figures in Mermaid](../.trame/documents/docs/scenarios.md#FiguresInMermaid), [The terminal in text](../.trame/documents/docs/scenarios.md#TerminalInText), [Figures at a terminal, as text](../.trame/documents/docs/scenarios.md#TerminalFiguresAsText), [The page in HTML](../.trame/documents/docs/scenarios.md#PageInHtml), [The page's figures in SVG](../.trame/documents/docs/scenarios.md#PageFiguresDrawn), [Judged as the language says](../.trame/judgment/docs/scenarios.md#LanguageJudgment), [Judged strictly](../.trame/judgment/docs/scenarios.md#StrictJudgment), [npm, in memory](../.trame/npm/docs/scenarios.md#NpmOfTheScenarios), [Played on the small project](../.trame/npm/docs/scenarios.md#PlayedOnTheReleasedProject), [The repository's projects, run in memory](../.trame/npm/docs/scenarios.md#RepositoryInMemory), [In memory](../.trame/std/docs/scenarios.md#InMemory), [The scenarios' settings](../.trame/std/docs/scenarios.md#ScenarioSettings), [Each way of merging where it is played](../.trame/std/docs/scenarios.md#ByAPersonPlayed), [Merged when it holds, where it is played](../.trame/std/docs/scenarios.md#WhenItHoldsPlayed) |
| [Adapter](../.trame/std/docs/patterns.md#Adapter) | **held** | [Hashed and drawn for real](scenarios.md#HashedForReal), [Signatures checked for real](scenarios.md#SignaturesForReal), [Compiled by the engine that plays them](../.trame/commands/docs/scenarios.md#CompiledByTheEngine), [The page's files and its reading, as on a machine](../.trame/commands/docs/scenarios.md#PageFilesAsOnAMachine), [Waiting as a person would](../.trame/commands/docs/scenarios.md#WaitingOnTheMachine), [The small project, served](../.trame/commands/docs/scenarios.md#ServedFromTheSmallProject), [SQLite, in memory](../.trame/data/docs/scenarios.md#SqliteForScenarios), [The page made on a machine](../.trame/documents/docs/compositions.md#ThePageOnAMachine), [The page in a browser](../.trame/documents/docs/compositions.md#ThePageInABrowser), [Read by the engine](../.trame/documents/docs/scenarios.md#LanguagesRead), [Style sheets read beside the library](../.trame/documents/docs/scenarios.md#SheetsRead), [The command, on a real graph](../.trame/npm/docs/scenarios.md#CompiledByTheEngine), [Waiting on the machine](../.trame/std/docs/scenarios.md#WaitingAsAPersonWould), [Read by the engine that builds](../.trame/std/docs/scenarios.md#ReadInTheEngine) |
| [Plugin](../.trame/std/docs/patterns.md#Plugin) | **held** | [The attributes the scenarios keep](scenarios.md#AttributesOfTheScenarios), [The small project's history, on GitHub](../.trame/commands/docs/scenarios.md#HistoryOfTheSmallProject), [Answers in every format](../.trame/documents/docs/compositions.md#AnswersInEveryFormat), [The formats of the answers](../.trame/documents/docs/scenarios.md#FormatsOfTheAnswers), [npm's source, the one origin of the scenarios](../.trame/npm/docs/scenarios.md#NpmSourceOfTheScenarios), [The formats of the scenarios](../.trame/std/docs/scenarios.md#FormatsOfTheScenarios), [The scenarios' history, on GitHub](../.trame/std/docs/scenarios.md#HistoryOfTheScenarios) |

## Access · Scenarios

<a id="LanguageJudgment"></a>

### Judged as the language says

`LanguageJudgment` · `src/scenarios.ts:66` · status: **held**

Where the library's build evaluates, it raises nothing.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Hardening](../.trame/judgment/docs/hardening.md#Hardening) | [As the language says](../.trame/judgment/docs/hardening.md#AsTheLanguageSays) | a function |

Context: The library raises nothing the language does not.

- Decided by: trame
- Chooses: [As the language says](../.trame/judgment/docs/hardening.md#AsTheLanguageSays)
- In: [Test](scenarios.md#Test)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [Callers known](product.md#CallersKnown)
- Applies: [Played on what a product runs](scenarios.md#PlayedAsAProductRuns)

<a id="AccountsInMemory"></a>

### Accounts on a database in memory

`AccountsInMemory` · `src/scenarios.ts:76` · status: **held**

The records of the scenarios in SQL, tables made empty; the clock stopped; the caller kept in memory; the accounts, the sessions and the admission as a product keeps them.

In [A model read from its JSON](scenarios.md#ModelFromJson), [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [The accounts a product keeps](accounts.md#Accounts) | [Accounts as records](accounts.md#AccountsAsRecords) | a function |
| [Who calls](identification.md#Identification) | [Identified by a session](accounts.md#BySession) | a function |
| [The admission](admission.md#CallerAdmission) | [Admitted by identity and roles](admission.md#AdmittedByRoles) | a function |
| [How rules combine](combining.md#Combining) | [Deny overrides](combining.md#DenyOverrides) | a function |
| [Records](../.trame/data/docs/records.md#Records) | [Records in SQL](../.trame/data/docs/records.md#RecordsInSql) | a function |
| [A dialect of SQL, for tables](../.trame/data/docs/records.md#TableDialect) | [SQLite's tables](../.trame/data/docs/records.md#SqliteTables) | a function |
| [What a new table starts with](../.trame/data/docs/records.md#InitialRecords) | [No records to start with](../.trame/data/docs/records.md#StartEmpty) | a function |
| [Relations](relations.md#Relations) | [Relations checked here](relations.md#RelationsHere) | a function |
| [Who calls](../.trame/std/docs/access.md#TheCaller) | [The caller kept in memory](../.trame/std/docs/access.md#CallerInMemory) | a function |
| [The clock](../.trame/std/docs/running.md#TheClock) | [A clock stopped](../.trame/std/docs/running.md#ClockStopped) | a function |

Context: What identifies a caller is played as a product keeps it: only the clock and the caller are kept in memory.

- Decided by: trame
- Chooses: [Records in SQL](../.trame/data/docs/records.md#RecordsInSql), [SQLite's tables](../.trame/data/docs/records.md#SqliteTables), [No records to start with](../.trame/data/docs/records.md#StartEmpty), [A clock stopped](../.trame/std/docs/running.md#ClockStopped), [The caller kept in memory](../.trame/std/docs/access.md#CallerInMemory), [Accounts as records](accounts.md#AccountsAsRecords), [Identified by a session](accounts.md#BySession), [Admitted by identity and roles](admission.md#AdmittedByRoles), [Deny overrides](combining.md#DenyOverrides), [Relations checked here](relations.md#RelationsHere)
- In: [Test](scenarios.md#Test), [A model read from its JSON](scenarios.md#ModelFromJson)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [Callers known](product.md#CallersKnown)
- Applies: [Played on what a product runs](scenarios.md#PlayedAsAProductRuns)

<a id="HashedForReal"></a>

### Hashed and drawn for real

`HashedForReal` · `src/scenarios.ts:89` · status: **held**

Node.js's scrypt and random source where the scenarios run, and SQLite in memory: what a product runs, but the disk.

In [A model read from its JSON](scenarios.md#ModelFromJson), [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [The tokens of sessions](accounts.md#SessionTokens) | [Tokens drawn by Node.js](accounts.md#RandomTokens) | an implementation |
| [Passwords](accounts.md#Passwords) | [Scrypt in Node.js](accounts.md#ScryptPasswords) | an implementation |
| [A database of SQL](../.trame/data/docs/records.md#SqlDatabase) | [SQLite in memory](../.trame/data/docs/records.md#SqliteInMemory) | an implementation |

Context: A double of the hashing would agree with the scenarios whatever Node.js does: the passwords are hashed and the tokens drawn for real.

- Decided by: trame
- Chooses: [SQLite in memory](../.trame/data/docs/records.md#SqliteInMemory), [Scrypt in Node.js](accounts.md#ScryptPasswords), [Tokens drawn by Node.js](accounts.md#RandomTokens)
- In: [Test](scenarios.md#Test), [A model read from its JSON](scenarios.md#ModelFromJson)
- Follows: [Adapter](../.trame/std/docs/patterns.md#Adapter)
- Serves: [Callers known](product.md#CallersKnown)
- Applies: [Played on what a product runs](scenarios.md#PlayedAsAProductRuns)

<a id="ProviderAsSampled"></a>

### Each way of trusting the provider where it is played

`ProviderAsSampled` · `src/scenarios.ts:205` · status: **held**

The sample's settings where its tokens are played; the same provider without roles nor attributes, apart.

In [A provider](scenarios.md#ProviderTest):

| Port | Answered by | Which is |
|---|---|---|
| [The provider a product trusts](provider.md#ProviderSettings) | [The provider of the scenarios](scenarios.md#ScenarioProvider) | a function |

Context: 

- Decided by: trame
- Chooses: [The provider of the scenarios](scenarios.md#ScenarioProvider)
- In: [A provider](scenarios.md#ProviderTest)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [Callers known](product.md#CallersKnown)
- Applies: [Played on what a product runs](scenarios.md#PlayedAsAProductRuns)

<a id="ProviderForItsPeople"></a>

### The provider for its people alone, where it is played

`ProviderForItsPeople` · `src/scenarios.ts:207` · status: **held**

In [A provider trusted for its people alone](scenarios.md#ProviderUnroled):

| Port | Answered by | Which is |
|---|---|---|
| [The provider a product trusts](provider.md#ProviderSettings) | [The provider of the scenarios, for its people alone](scenarios.md#BareProvider) | a function |

Context: 

- Decided by: trame
- Chooses: [The provider of the scenarios, for its people alone](scenarios.md#BareProvider)
- In: [A provider trusted for its people alone](scenarios.md#ProviderUnroled)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [Callers known](product.md#CallersKnown)
- Applies: [Played on what a product runs](scenarios.md#PlayedAsAProductRuns)

<a id="ProviderInMemory"></a>

### A provider in memory

`ProviderInMemory` · `src/scenarios.ts:223` · status: **held**

Its keys and settings the sample's; the clock stopped, the caller kept in memory, the admission a product's.

In [A provider](scenarios.md#ProviderTest), [A provider trusted for its people alone](scenarios.md#ProviderUnroled):

| Port | Answered by | Which is |
|---|---|---|
| [The admission](admission.md#CallerAdmission) | [Admitted by identity and roles](admission.md#AdmittedByRoles) | a function |
| [How rules combine](combining.md#Combining) | [Deny overrides](combining.md#DenyOverrides) | a function |
| [The provider's keys](provider.md#ProviderKeys) | [The provider's keys, in memory](scenarios.md#KeysInMemory) | a function |
| [Who calls](../.trame/std/docs/access.md#TheCaller) | [The caller kept in memory](../.trame/std/docs/access.md#CallerInMemory) | a function |
| [The clock](../.trame/std/docs/running.md#TheClock) | [A clock stopped](../.trame/std/docs/running.md#ClockStopped) | a function |

Context: A provider's tokens are checked as a product checks them: only its keys are given.

- Decided by: trame
- Chooses: [The provider's keys, in memory](scenarios.md#KeysInMemory), [A clock stopped](../.trame/std/docs/running.md#ClockStopped), [The caller kept in memory](../.trame/std/docs/access.md#CallerInMemory), [Admitted by identity and roles](admission.md#AdmittedByRoles), [Deny overrides](combining.md#DenyOverrides)
- In: [A provider](scenarios.md#ProviderTest), [A provider trusted for its people alone](scenarios.md#ProviderUnroled)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [Callers known](product.md#CallersKnown)
- Applies: [Played on what a product runs](scenarios.md#PlayedAsAProductRuns)

<a id="SignaturesForReal"></a>

### Signatures checked for real

`SignaturesForReal` · `src/scenarios.ts:236` · status: **held**

A provider's tokens checked by Node.js's verification of signatures, where its sample is played.

In [A provider](scenarios.md#ProviderTest), [A provider trusted for its people alone](scenarios.md#ProviderUnroled):

| Port | Answered by | Which is |
|---|---|---|
| [Who calls](identification.md#Identification) | [Identified by the provider](provider.md#ByProvider) | an implementation |

Context: A double of the verification would agree with the scenarios whatever Node.js does: the signatures are checked for real.

- Decided by: trame
- Chooses: [Identified by the provider](provider.md#ByProvider)
- In: [A provider](scenarios.md#ProviderTest), [A provider trusted for its people alone](scenarios.md#ProviderUnroled)
- Follows: [Adapter](../.trame/std/docs/patterns.md#Adapter)
- Serves: [Callers known](product.md#CallersKnown)
- Applies: [Played on what a product runs](scenarios.md#PlayedAsAProductRuns)

<a id="ModelReadFromJson"></a>

### The model read from its JSON, where it is played

`ModelReadFromJson` · `src/scenarios.ts:308` · status: **held**

In [A model read from its JSON](scenarios.md#ModelFromJson):

| Port | Answered by | Which is |
|---|---|---|
| [The product's model of relations](relations.md#RelationsModel) | [The model read from its JSON](scenarios.md#ModelOfItsJson) | a function |

Context: 

- Decided by: trame
- Chooses: [The model read from its JSON](scenarios.md#ModelOfItsJson)
- In: [A model read from its JSON](scenarios.md#ModelFromJson)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [Callers known](product.md#CallersKnown)
- Applies: [Played on what a product runs](scenarios.md#PlayedAsAProductRuns)

<a id="ScenarioSettings"></a>

### The scenarios' settings

`ScenarioSettings` · `src/scenarios.ts:314` · status: **held**

Where the scenarios run, the accounts' settings and the model of the relations are theirs.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [The secrets of a deployment](accounts.md#DeploymentSecrets), [The secrets a scenario gives](accounts.md#SecretsKept) | [Secrets in memory](accounts.md#SecretsInMemory) | a function |
| [The product's model of relations](relations.md#RelationsModel) | [The model the scenarios follow](scenarios.md#ScenarioModel) | a function |
| [The first administrator](accounts.md#RootSettings) | [The scenarios' first administrator](scenarios.md#ScenarioRoot) | a function |
| [How a product's sessions are](accounts.md#SessionSettings) | [Sessions of the scenarios](scenarios.md#ScenarioSessions) | a function |

Context: A command of the library reads its settings through its ports: a scenario answers them with its own.

- Decided by: trame
- Chooses: [Sessions of the scenarios](scenarios.md#ScenarioSessions), [The model the scenarios follow](scenarios.md#ScenarioModel), [The scenarios' first administrator](scenarios.md#ScenarioRoot), [Secrets in memory](accounts.md#SecretsInMemory)
- In: [Test](scenarios.md#Test)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [Callers known](product.md#CallersKnown)
- Applies: [Played on what a product runs](scenarios.md#PlayedAsAProductRuns)

<a id="AttributesOfTheScenarios"></a>

### The attributes the scenarios keep

`AttributesOfTheScenarios` · `src/scenarios.ts:323` · status: **held**

Where the library's scenarios run, who calls carries the attributes the scenarios give their person.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [The attributes of who calls](attributes.md#SubjectAttributes) | [What the scenarios keep of their people](scenarios.md#ScenarioAttributes) | a function |

Context: An add-on of the attributes of who calls is a product's: the scenarios play one on the person they sign in.

- Decided by: trame
- Chooses: [What the scenarios keep of their people](scenarios.md#ScenarioAttributes)
- In: [Test](scenarios.md#Test)
- Follows: [Plugin](../.trame/std/docs/patterns.md#Plugin)
- Serves: [Callers known](product.md#CallersKnown)
- Applies: [Played on what a product runs](scenarios.md#PlayedAsAProductRuns)

<a id="PermitOverridesPlayed"></a>

### Each algorithm where it is played

`PermitOverridesPlayed` · `src/scenarios.ts:741` · status: **held**

Each rule-combining algorithm of XACML 3.0 chosen in an environment of its own, where its scenario plays it.

In [Permit overrides](scenarios.md#PermitFirst):

| Port | Answered by | Which is |
|---|---|---|
| [How rules combine](combining.md#Combining) | [Permit overrides](combining.md#PermitOverrides) | a function |

Context: 

- Decided by: trame
- Chooses: [Permit overrides](combining.md#PermitOverrides)
- In: [Permit overrides](scenarios.md#PermitFirst)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [Callers known](product.md#CallersKnown)
- Applies: [Every algorithm is played](scenarios.md#EachAlgorithmPlayed)

<a id="FirstApplicablePlayed"></a>

### First applicable, where it is played

`FirstApplicablePlayed` · `src/scenarios.ts:743` · status: **held**

In [First applicable](scenarios.md#FirstOne):

| Port | Answered by | Which is |
|---|---|---|
| [How rules combine](combining.md#Combining) | [First applicable](combining.md#FirstApplicable) | a function |

Context: 

- Decided by: trame
- Chooses: [First applicable](combining.md#FirstApplicable)
- In: [First applicable](scenarios.md#FirstOne)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [Callers known](product.md#CallersKnown)
- Applies: [Every algorithm is played](scenarios.md#EachAlgorithmPlayed)

<a id="DenyUnlessPermitPlayed"></a>

### Deny unless permit, where it is played

`DenyUnlessPermitPlayed` · `src/scenarios.ts:745` · status: **held**

In [Deny unless permit](scenarios.md#DeniedUnlessPermitted):

| Port | Answered by | Which is |
|---|---|---|
| [How rules combine](combining.md#Combining) | [Deny unless permit](combining.md#DenyUnlessPermit) | a function |

Context: 

- Decided by: trame
- Chooses: [Deny unless permit](combining.md#DenyUnlessPermit)
- In: [Deny unless permit](scenarios.md#DeniedUnlessPermitted)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [Callers known](product.md#CallersKnown)
- Applies: [Every algorithm is played](scenarios.md#EachAlgorithmPlayed)

<a id="PermitUnlessDenyPlayed"></a>

### Permit unless deny, where it is played

`PermitUnlessDenyPlayed` · `src/scenarios.ts:747` · status: **held**

In [Permit unless deny](scenarios.md#PermittedUnlessDenied):

| Port | Answered by | Which is |
|---|---|---|
| [How rules combine](combining.md#Combining) | [Permit unless deny](combining.md#PermitUnlessDeny) | a function |

Context: 

- Decided by: trame
- Chooses: [Permit unless deny](combining.md#PermitUnlessDeny)
- In: [Permit unless deny](scenarios.md#PermittedUnlessDenied)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [Callers known](product.md#CallersKnown)
- Applies: [Every algorithm is played](scenarios.md#EachAlgorithmPlayed)

## Access · SDLC

<a id="OurWayOfMerging"></a>

### Merged once it holds, unless people decided

`OurWayOfMerging` · `src/sdlc.ts:104` · status: **held**

GitHub merges a pull request once its checks hold, unless it changes what people decided (a lock of the repository's projects): a person merges it then. std's way of merging, chosen where the project's commands run and its workflows are written (std 0.44.0, ci 0.13.0).

In [Local](taken.md#Local):

| Port | Answered by | Which is |
|---|---|---|
| [How a pull request is merged](../.trame/std/docs/repository.md#Merging) | [Merged once it holds, unless people decided](../.trame/std/docs/repository.md#MergedUnlessDecided) | a function |

Context: 

- Decided by: trame
- Chooses: [Merged once it holds, unless people decided](../.trame/std/docs/repository.md#MergedUnlessDecided)
- In: [Local](taken.md#Local)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Applies: [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided)

## Access · What it takes

<a id="CommandsTaken"></a>

### What the libraries offer, taken: CommandsOnAMachine

`CommandsTaken` · `src/taken.ts:41` · status: **held**

Taken whole in Local, written by trame init.

In [Local](taken.md#Local):

Takes [The commands on a machine](../.trame/commands/docs/compositions.md#CommandsOnAMachine), and what it chooses:

| Port | Answered by | Which is |
|---|---|---|
| the command build | [Build](../.trame/commands/docs/commands.md#Build) | a command of a library |
| the command coverage | [Coverage](../.trame/commands/docs/commands.md#Coverage) | a command of a library |
| the command dev | [Dev](../.trame/commands/docs/commands.md#Dev) | a command of a library |
| the command export | [Export](../.trame/commands/docs/commands.md#Export) | a command of a library |
| the command payload | [Payload](../.trame/commands/docs/commands.md#Payload) | a command of a library |
| the command plan | [Plan](../.trame/commands/docs/commands.md#Plan) | a command of a library |
| the command snapshot | [Snapshot](../.trame/commands/docs/commands.md#Snapshot) | a command of a library |
| the command view | [View](../.trame/commands/docs/commands.md#View) | a command of a library |
| [The language of the documents](../.trame/documents/docs/language.md#DocumentLanguage) | [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage) | a function |
| [Packing the graph](../.trame/documents/docs/page.md#GraphPacking) | [gzip, in base64](../.trame/documents/docs/page.md#GzipInBase64) | an implementation |
| [The page's style sheets](../.trame/documents/docs/page.md#PageSheets) | [Style sheets beside the library](../.trame/documents/docs/page.md#SheetsBesideTheLibrary) | an implementation |
| [Formats of an answer](../.trame/std/docs/tooling.md#AnswerFormats) | [Documents at a terminal](../.trame/documents/docs/rendering.md#AnswersAtATerminal) | a function |
| [Formats of an answer](../.trame/std/docs/tooling.md#AnswerFormats) | [Documents in Markdown](../.trame/documents/docs/rendering.md#AnswersInMarkdown) | a function |
| [Syntax of the page](../.trame/documents/docs/rendering.md#PageSyntax) | [HTML writer](../.trame/documents/docs/rendering.md#HtmlSyntax) | a function |
| [Syntax of the documents written as files](../.trame/documents/docs/rendering.md#FileSyntax) | [Markdown writer](../.trame/documents/docs/rendering.md#MarkdownSyntax) | a function |
| [Figures of the documents written as files](../.trame/documents/docs/rendering.md#FileFigures) | [Mermaid diagrams](../.trame/documents/docs/rendering.md#MermaidDiagrams) | a function |
| [Syntax of the terminal](../.trame/documents/docs/rendering.md#TerminalSyntax) | [Plain text writer](../.trame/documents/docs/rendering.md#PlainTextSyntax) | a function |
| [Figures of the page](../.trame/documents/docs/rendering.md#PageFigures) | [Figures in SVG](../.trame/documents/docs/rendering.md#SvgFigures) | a function |
| [Figures of the terminal](../.trame/documents/docs/rendering.md#TerminalFigures) | [Figures as text](../.trame/documents/docs/rendering.md#TextFigures) | a function |
| [The project at hand](../.trame/std/docs/engine.md#TheProject) | [The project the engine prepared](../.trame/std/docs/engine.md#ProjectInTheEngine) | an implementation |
| [Reading a language](../.trame/std/docs/engine.md#LanguageReading) | [Read by the engine](../.trame/std/docs/engine.md#ReadByTheEngine) | an implementation |
| [The clock](../.trame/std/docs/running.md#TheClock) | [The machine's clock](../.trame/std/docs/running.md#MachineClock) | an implementation |
| [Timers](../.trame/std/docs/running.md#Waiting) | [The machine's timers](../.trame/std/docs/running.md#MachineTimers) | an implementation |
| [Serving HTTP](../.trame/std/docs/running.md#HttpServing) | [A server of Node.js](../.trame/std/docs/running.md#NodeHttpServing) | an implementation |
| [Printing as it goes](../.trame/std/docs/running.md#LinesPrinted) | [The standard output](../.trame/std/docs/running.md#StandardOutput) | an implementation |
| [Formats of an answer](../.trame/std/docs/tooling.md#AnswerFormats) | [Documents in JSON](../.trame/std/docs/tooling.md#AnswersInJson) | a function |
| [Commands of a program](../.trame/std/docs/tooling.md#ProgramCommands) | [Commands run in the engine](../.trame/std/docs/tooling.md#CommandsInTheEngine) | an implementation |
| [Project files](../.trame/std/docs/tooling.md#Files) | [The machine's files](../.trame/std/docs/tooling.md#MachineFiles) | an implementation |

Context: Every project runs the same commands on its own graph: the engine's own reached its modules, out of reach of any project's choice.

- Decided by: trame
- Chooses: [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage), [Markdown writer](../.trame/documents/docs/rendering.md#MarkdownSyntax), [Mermaid diagrams](../.trame/documents/docs/rendering.md#MermaidDiagrams), [Plain text writer](../.trame/documents/docs/rendering.md#PlainTextSyntax), [Figures as text](../.trame/documents/docs/rendering.md#TextFigures), [HTML writer](../.trame/documents/docs/rendering.md#HtmlSyntax), [Figures in SVG](../.trame/documents/docs/rendering.md#SvgFigures), [Documents at a terminal](../.trame/documents/docs/rendering.md#AnswersAtATerminal), [Documents in Markdown](../.trame/documents/docs/rendering.md#AnswersInMarkdown), [Documents in JSON](../.trame/std/docs/tooling.md#AnswersInJson), [Style sheets beside the library](../.trame/documents/docs/page.md#SheetsBesideTheLibrary), [gzip, in base64](../.trame/documents/docs/page.md#GzipInBase64), [Plan](../.trame/commands/docs/commands.md#Plan), [Build](../.trame/commands/docs/commands.md#Build), [Snapshot](../.trame/commands/docs/commands.md#Snapshot), [View](../.trame/commands/docs/commands.md#View), [Payload](../.trame/commands/docs/commands.md#Payload), [Export](../.trame/commands/docs/commands.md#Export), [Dev](../.trame/commands/docs/commands.md#Dev), [Coverage](../.trame/commands/docs/commands.md#Coverage), [Commands run in the engine](../.trame/std/docs/tooling.md#CommandsInTheEngine), [The project the engine prepared](../.trame/std/docs/engine.md#ProjectInTheEngine), [The machine's files](../.trame/std/docs/tooling.md#MachineFiles), [The machine's clock](../.trame/std/docs/running.md#MachineClock), [The machine's timers](../.trame/std/docs/running.md#MachineTimers), [A server of Node.js](../.trame/std/docs/running.md#NodeHttpServing), [The standard output](../.trame/std/docs/running.md#StandardOutput), [Read by the engine](../.trame/std/docs/engine.md#ReadByTheEngine)
- Takes: [The commands on a machine](../.trame/commands/docs/compositions.md#CommandsOnAMachine)
- In: [Local](taken.md#Local)
- Applies: [Taken from the libraries](taken.md#TakenFromTheLibraries)

<a id="PageTaken"></a>

### What the libraries offer, taken: ThePageInABrowser

`PageTaken` · `src/taken.ts:47` · status: **held**

Taken whole in Browser, written by trame init.

In [Browser](taken.md#Browser):

Takes [The page in a browser](../.trame/documents/docs/compositions.md#ThePageInABrowser), and what it chooses:

| Port | Answered by | Which is |
|---|---|---|
| [Amendments from the page](../.trame/documents/docs/browser.md#PageAmendments) | [Amendments sent to trame dev](../.trame/documents/docs/browser.md#BrowserAmendments) | an implementation |
| [Decompression](../.trame/documents/docs/browser.md#Decompression) | [The browser's gzip](../.trame/documents/docs/browser.md#BrowserDecompression) | an implementation |
| [Evidence from the page](../.trame/documents/docs/browser.md#PageEvidence) | [Evidence sent to trame dev](../.trame/documents/docs/browser.md#BrowserEvidence) | an implementation |
| [Feed of the graph](../.trame/documents/docs/browser.md#GraphFeed) | [The globals of the page, and trame dev](../.trame/documents/docs/browser.md#BrowserFeed) | an implementation |
| [Memory of the page](../.trame/documents/docs/browser.md#PageMemory) | [Local storage](../.trame/documents/docs/browser.md#BrowserMemory) | an implementation |
| [Window of the page](../.trame/documents/docs/browser.md#PageWindow) | [The browser's window](../.trame/documents/docs/browser.md#BrowserWindow) | an implementation |
| [The language of the documents](../.trame/documents/docs/language.md#DocumentLanguage) | [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage) | a function |
| [Loading of a page](../.trame/std/docs/platform.md#PageLoading) | [The browser loads the page](../.trame/std/docs/platform.md#BrowserLoading) | an implementation |

Context: A project assembles the library's page for its own environment of a browser: what the program asks of the browser is what every browser has.

- Decided by: trame
- Chooses: [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage), [The browser loads the page](../.trame/std/docs/platform.md#BrowserLoading), [The browser's window](../.trame/documents/docs/browser.md#BrowserWindow), [Local storage](../.trame/documents/docs/browser.md#BrowserMemory), [The globals of the page, and trame dev](../.trame/documents/docs/browser.md#BrowserFeed), [Amendments sent to trame dev](../.trame/documents/docs/browser.md#BrowserAmendments), [Evidence sent to trame dev](../.trame/documents/docs/browser.md#BrowserEvidence), [The browser's gzip](../.trame/documents/docs/browser.md#BrowserDecompression)
- Takes: [The page in a browser](../.trame/documents/docs/compositions.md#ThePageInABrowser)
- In: [Browser](taken.md#Browser)
- Applies: [Taken from the libraries](taken.md#TakenFromTheLibraries)

<a id="PublishedTaken"></a>

### What libs/npm offers, taken: PublishedFromAMachine

`PublishedTaken` · `src/taken.ts:59` · status: **unknown**

Taken whole where the commands run: trame npm-publish publishes the newest version the project froze.

In [Local](taken.md#Local):

Takes [Published on npm, from a machine](../.trame/npm/docs/publication.md#PublishedFromAMachine), and what it chooses:

| Port | Answered by | Which is |
|---|---|---|
| the command npm-publish | [Published on npm](../.trame/npm/docs/publication.md#PublishOnNpm) | a command of a library |
| [The versions a project froze](../.trame/npm/docs/publication.md#FrozenVersions) | [A library's releases](../.trame/npm/docs/publication.md#ReleasesOfALibrary) | a function |
| [The names on npm](../.trame/npm/docs/registry.md#NpmNames) | [Trame's names](../.trame/npm/docs/registry.md#NamesOfTrame) | a function |
| [npm's command line](../.trame/npm/docs/registry.md#NpmCli) | [npm on the machine](../.trame/npm/docs/registry.md#NpmOnTheMachine) | an implementation |
| [The sources of each origin](../.trame/std/docs/tooling.md#OriginSources) | [Packages from npm](../.trame/npm/docs/registry.md#NpmRegistry) | an implementation |

Context: Each project publishes its own versions: the command reads the project at hand, and asks npm through the source of its origin, npm itself on a machine.

- Decided by: trame
- Chooses: [Published on npm](../.trame/npm/docs/publication.md#PublishOnNpm), [Packages from npm](../.trame/npm/docs/registry.md#NpmRegistry), [npm on the machine](../.trame/npm/docs/registry.md#NpmOnTheMachine), [Trame's names](../.trame/npm/docs/registry.md#NamesOfTrame), [A library's releases](../.trame/npm/docs/publication.md#ReleasesOfALibrary)
- Takes: [Published on npm, from a machine](../.trame/npm/docs/publication.md#PublishedFromAMachine)
- In: [Local](taken.md#Local)
- Applies: [Taken from the libraries](taken.md#TakenFromTheLibraries)
