# Owners

*What each person must decide, settle or watch on 11 December 2026, and what they own.*

| Owner | To decide or settle | Errors | To watch | Owns |
|---|---|---|---|---|
| trame | 0 | 0 | 3 | 99 |

<a id="trame"></a>

## trame

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `coverage-awaited` | 1 node of code a scenario or a rule's cases check, with branches they must run each way, and no measure of what they run that speaks of the code as it is: trame coverage measures it | evidence | trame |  |
| warning | `shipment-awaits` | To ship: The library of data is unknown | [The next version](sdlc.md#NextVersion) | trame |  |
| warning | `artifact-stale` | Built from code that has changed since, or by another engine than the one pinned: trame ship builds it again | [The library of data](sdlc.md#TheLibrary) | trame |  |

### Owns

| Node | Kind | State |
|---|---|---|
| [A value of the description it is of](documents.md#Conforms) | Function | **held** |
| [How a document is stored](documents.md#DocumentForm) | Decision |  |
| [Documents](documents.md#Documents) | Port |  |
| [Documents kept in the preferences](documents.md#DocumentsInPreferences) | Function | **held** |
| [JSON](documents.md#Json) | Standard |  |
| [A value migrated](documents.md#Migrate) | Function | **held** |
| [The kinds the library carries](obligations.md#DataKinds) | Vocabulary |  |
| [What a shipment stores migrates](obligations.md#Migrated) | Requirement | **held** |
| [Criteria of what a shipment stores](obligations.md#MigratedCriteria) | Acceptance criteria | **held** |
| [The library of continuous integration](packages.md#ContinuousIntegration) | Package |  |
| [The judgment](packages.md#Judgment) | Package |  |
| [Trame](packages.md#Language) | Package |  |
| [The people of the repository](packages.md#People) | Package |  |
| [std](packages.md#stdLibrary) | Package |  |
| [An entity is described once](principles.md#DescribedOnce) | Architecture decision | **held** |
| [Data described once](product.md#DataDescribedOnce) | Goal |  |
| [What a new table starts with](records.md#InitialRecords) | Port |  |
| [The store keeps each caller to their own records](records.md#KeptByTheStore) | Architecture decision | **held** |
| [PostgreSQL's tables](records.md#PostgresTables) | Function | **held** |
| [Records](records.md#Records) | Port |  |
| [Records in SQL](records.md#RecordsInSql) | Function | **held** |
| [What the records say](records.md#RecordWords) | Message catalog |  |
| [The records its entity starts with](records.md#SeedOfTheEntity) | Function | **held** |
| [A database of SQL](records.md#SqlDatabase) | Port |  |
| [SQLite in memory](records.md#SqliteInMemory) | Implementation | **held** |
| [SQLite's tables](records.md#SqliteTables) | Function | **held** |
| [No records to start with](records.md#StartEmpty) | Function | **held** |
| [A dialect of SQL, for tables](records.md#TableDialect) | Port |  |
| [The table of versions](records.md#VersionsTable) | Decision |  |
| [Version 0.1.0](releases.md#R0_1_0) | Release |  |
| [Version 0.1.1](releases.md#R0_1_1) | Release |  |
| [Version 0.2.0](releases.md#R0_2_0) | Release |  |
| [Version 0.3.0](releases.md#R0_3_0) | Release |  |
| [Version 0.4.0](releases.md#R0_4_0) | Release |  |
| [Version 0.5.0](releases.md#R0_5_0) | Release |  |
| [Version 0.5.1](releases.md#R0_5_1) | Release |  |
| [Version 0.6.0](releases.md#R0_6_0) | Release |  |
| [Version 0.7.0](releases.md#R0_7_0) | Release |  |
| [Version 0.8.0](releases.md#R0_8_0) | Release |  |
| [What the library's scenarios check](scenarios.md#DataChecks) | Message catalog |  |
| [What the library's scenarios are given](scenarios.md#DataGiven) | Decision |  |
| [Documents kept in the preferences](scenarios.md#DocumentsKept) | Scenario | **held** |
| [Documents, in memory](scenarios.md#InMemory) | Technical choice | **held** |
| [The library's scenarios keep what they write as a product would](scenarios.md#KeptAsAProductWould) | Architecture decision | **held** |
| [PostgreSQL's dialect, read](scenarios.md#PostgresForScenarios) | Technical choice | **held** |
| [PostgreSQL's statements](scenarios.md#PostgresStatements) | Scenario | **held** |
| [PostgreSQL's statements](scenarios.md#PostgresStatementsOnly) | Environment |  |
| [Records kept in SQL](scenarios.md#RecordsKept) | Scenario | **held** |
| [Each caller kept to their own records](scenarios.md#RecordsKeptToTheirOwner) | Scenario | **held** |
| [Records read by their fields, and removed](scenarios.md#RecordsReadByFields) | Scenario | **held** |
| [Records seeded](scenarios.md#RecordsSeeded) | Scenario | **held** |
| [Tables seeded, in memory](scenarios.md#SeededForScenarios) | Technical choice | **held** |
| [Seeded tables](scenarios.md#SeededTables) | Environment |  |
| [SQLite, in memory](scenarios.md#SqliteForScenarios) | Technical choice | **held** |
| [Test](scenarios.md#Test) | Environment |  |
| [Its decisions applied](sdlc.md#DecisionsApplied) | Obligation |  |
| [Its functions verified](sdlc.md#FunctionsVerified) | Obligation |  |
| [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided) | Architecture decision | **held** |
| [The next version](sdlc.md#NextVersion) | Shipment | **unknown** |
| [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging) | Technical choice | **held** |
| [Its packages safe](sdlc.md#PackagesSafe) | Obligation |  |
| [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | Decision |  |
| [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | Artefact | **held** |
| [Its requirements held](sdlc.md#RequirementsServed) | Obligation |  |
| [The files that run it elsewhere](sdlc.md#RunnersWritten) | Shipment | **held** |
| [The library of data](sdlc.md#TheLibrary) | Artefact | **unknown** |
| [How a version is made](sdlc.md#VersionMode) | Policy |  |
| [A book](shelves.md#Book) | Entity | **held** |
| [A loan](shelves.md#Loan) | Entity | **held** |
| [Shelves](shelves.md#Shelves) | Vocabulary |  |
| [A column added](sql.md#AddColumn) | Syntax element | **held** |
| [Conditions together](sql.md#AllConditions) | Syntax element | **held** |
| [Column definition](sql.md#ColumnDefinition) | Syntax element | **held** |
| [Condition on a column](sql.md#ColumnEquals) | Syntax element | **held** |
| [A column with no value](sql.md#ColumnIsNull) | Syntax element | **held** |
| [Count](sql.md#CountRows) | Syntax element | **held** |
| [Counting the rows that meet a condition](sql.md#CountRowsWhere) | Syntax element | **held** |
| [Table creation](sql.md#CreateTable) | Syntax element | **held** |
| [Deletion](sql.md#DeleteRows) | Syntax element | **held** |
| [A column dropped](sql.md#DropColumn) | Syntax element | **held** |
| [Insertion](sql.md#InsertRow) | Syntax element | **held** |
| [PostgreSQL parameter](sql.md#PostgresParameter) | Syntax element | **held** |
| [PostgreSQL's dialect](sql.md#PostgresSql) | Standard |  |
| [A column renamed](sql.md#RenameColumn) | Syntax element | **held** |
| [Selection](sql.md#SelectRows) | Syntax element | **held** |
| [SQL](sql.md#Sql) | Standard |  |
| [SQLite](sql.md#Sqlite) | Standard |  |
| [SQLite parameter](sql.md#SqliteParameter) | Syntax element | **held** |
| [SQLite's dialect](sql.md#SqliteSql) | Standard |  |
| [List](sql.md#SqlList) | Syntax element | **held** |
| [Update](sql.md#UpdateRows) | Syntax element | **held** |
| [Browser](taken.md#Browser) | Environment |  |
| [commands](taken.md#commandsLibrary) | Package |  |
| [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken) | Technical choice | **held** |
| [documents](taken.md#documentsLibrary) | Package |  |
| [Local](taken.md#Local) | Environment |  |
| [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken) | Technical choice | **held** |
| [Taken from the libraries](taken.md#TakenFromTheLibraries) | Architecture decision | **held** |
| [Words of the kinds of data](words.md#DataKindWords) | Message catalog |  |

## unassigned

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `branch-untested` | 9 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: v === undefined (src/documents.ts:72, never the way at line 72), s.type === types.flag (src/documents.ts:75, never the way at line 75), s.type === types.date (src/documents.ts:76, never the way at line 76), values.isText(v) (src/documents.ts:76, never run), s.type === types.word (src/documents.ts:77, never the way not written), values.isText(v) (src/documents.ts:77, never the way not written), s.words (src/documents.ts:77, never the way at line 77), s.type === types.list (src/documents.ts:78, never run), Array.isArray(v) && s.of !== undefined (src/documents.ts:78, never run) | [A value of the description it is of](documents.md#Conforms) | to be assigned |  |
| warning | `branch-untested` | 2 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: parsed === null \|\| !values.isObject(parsed) \|\| Array.isArray(parsed) (src/documents.ts:135, never the way at line 135), value === null \|\| !values.isObject(value) \|\| Array.isArray(value) (src/documents.ts:140, never the way at line 140) | [Documents kept in the preferences](documents.md#DocumentsInPreferences) | to be assigned |  |
| warning | `branch-untested` | 2 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: step.op === ops.drop (src/documents.ts:108, never the way at line 110), step.op === ops.add \|\| (step.op === ops.fill && out[step.field] === undefined) (src/documents.ts:110, never run) | [A value migrated](documents.md#Migrate) | to be assigned |  |
| warning | `branch-untested` | 3 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: s.keptAs !== undefined && s.key !== undefined (src/code/tables.ts:22, never the way at line 22), model.key (src/code/tables.ts:27, never the way at line 27), s.keptAs !== undefined && s.key !== undefined (src/code/tables.ts:51, never the way at line 51) | [PostgreSQL's tables](records.md#PostgresTables) | to be assigned |  |
| warning | `branch-untested` | 20 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: t === model.types.list (src/records.ts:208, never the way at line 208), t === model.types.flag (src/records.ts:209, never the way at line 209), v (src/records.ts:209, never run), values.isNumber(v) \|\| values.isText(v) (src/records.ts:210, never the way at line 210), t === model.types.list && values.isText(v) (src/records.ts:217, never the way at line 217), t === model.types.flag (src/records.ts:218, never the way at line 218), v === counts.one (src/records.ts:218, never run), !owning (src/records.ts:230, never the way at line 230), values.isText(value) (src/records.ts:233, never the way at line 233), there (src/records.ts:248, never the way at line 248), held !== model.version (src/records.ts:252, never the way not written), !migration (src/records.ts:254, never the way at line 254), step.op === model.ops.add (src/records.ts:258, never the way not written), (step.op === model.ops.add \|\| step.op === model.ops.fill) && step.value !== undefined (src/records.ts:259, never the way at line 260), held !== model.version (src/records.ts:264, never the way not written), !theirs(model, { ...read(model, row), ...(fields as Record<string, unknown>) }) (src/records.ts:294, never the way not written), conforms(model, value) (src/records.ts:302, never the way not written), !row \|\| !theirs(model, read(model, row)) (src/records.ts:309, never the way not written), owner && owner.value === undefined (src/records.ts:316, never the way at line 316), values.isNumber(n) (src/records.ts:321, never the way at line 321) | [Records in SQL](records.md#RecordsInSql) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios and the rules' cases do not run each way: play the case that takes the way left: model.seed (src/records.ts:119, never the way at line 119) | [The records its entity starts with](records.md#SeedOfTheEntity) | to be assigned |  |
| warning | `branch-untested` | 3 branches the scenarios and the rules' cases do not run each way: play the case that takes the way left: s.keptAs !== undefined && s.key !== undefined (src/code/tables.ts:22, never the way at line 22), model.key (src/code/tables.ts:27, never the way at line 27), s.keptAs !== undefined && s.key !== undefined (src/code/tables.ts:51, never the way at line 51) | [SQLite's tables](records.md#SqliteTables) | to be assigned |  |
