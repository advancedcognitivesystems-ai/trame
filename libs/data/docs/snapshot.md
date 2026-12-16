# Snapshot

*The exact state expected on 16 December 2026, without history: the values in force, without the amendments that produced them.*

## Data · Documents

### JSON

Standard · `Json`

- Maintained by: trame
- Source: RFC 8259, The JavaScript Object Notation (JSON) Data Interchange Format
- Address: https://www.rfc-editor.org/rfc/rfc8259
- Constants: { empty: { value: , meaning: Nothing stored: what clearing a document writes, where nothing can be removed } }
- Serves: Data described once

### How a document is stored

Decision · `DocumentForm`

- Decided by: trame
- Value: { version: version, value: value }

### Documents

Port · `Documents`

- Owner: trame
- Declared effects: { read: read, write: write, clear: write }

### A value of the description it is of

Function · `Conforms` · **held**

- Owner: trame
- Parameters: { values: std/algebra.ValueTypes, iso: std/measures.Iso8601 }
- Serves: Data described once

### Documents kept in the preferences

Function · `DocumentsInPreferences` · **held**

- Owner: trame
- Parameters: { preferences: std/platform.PreferencesStore, form: documents.DocumentForm, json: documents.Json, values: std/algebra.ValueTypes, migrate: documents.Migrate, conforms: documents.Conforms }
- Serves: Data described once
- Implements: Documents
- Depends on: How a document is stored, JSON, A value migrated, A value of the description it is of

### A value migrated

Function · `Migrate` · **held**

- Owner: trame
- Serves: Data described once

## Data · Obligations

### What a shipment stores migrates

Requirement · `Migrated` · **held**

- Owner: trame
- Parameters: { kinds: obligations.DataKinds }
- Refines: Data described once
- Depends on: The kinds the library carries

### The kinds the library carries

Vocabulary · `DataKinds`

- Owner: trame
- Words: { entity: A kind of data a product keeps outside the graph, described once }
- Serves: Data described once

### Criteria of what a shipment stores

Acceptance criteria · `MigratedCriteria` · **held**

- Owner: trame
- Accepts: What a shipment stores migrates

## Data · Packages

### The library of continuous integration

Package · `ContinuousIntegration`

- Owner: trame
- Name: ci
- Version: 0.16.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../../ci/releases/0.16.0
- Serves: Data described once

### The judgment

Package · `Judgment`

- Owner: trame
- Name: judgment
- Version: 0.8.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../judgment/releases/0.8.0
- Serves: Data described once

### Trame

Package · `Language`

- Owner: trame
- Name: trame
- Version: 171
- How it joins the graph: language
- Its path: ../../generations/g171
- Serves: Data described once

### The people of the repository

Package · `People`

- Owner: trame
- Name: team
- Version: 0.3.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../team/releases/0.3.0
- Serves: Data described once

### std

Package · `stdLibrary`

- Owner: trame
- Name: std
- Version: 0.52.0
- How it joins the graph: library
- Its path: ../../std/releases/0.52.0
- Serves: Data described once

## Data · Principles

### An entity is described once

Architecture decision · `DescribedOnce` · **held**

- Decided by: trame
- Context: The data a product kept outside the graph was described twice: a TypeScript interface, and a decision naming its tables and columns, or the names of its preferences; the code joined the two by texts and casts, read what was stored by a rule written by hand, and nothing saw a change of shape before stored data broke. The kinds of the language could not say it: a decision holds a value but knows no version deployed, and a status that says every version deployed reads into this one, nobody could compute (A5).
- Consequences: A project that imports the library writes entities: their fields, each with how it is stored, their key. Wired, an entity gives its model: the type of a value (EntityOf), the names of its fields as values, the version of its description and the migration from each version deployed, computed from what each deployment kept; what a migration cannot decide blocks, for the owner to decide in its changes. A document is read migrated and checked, or not at all. The kind is the library's (src/kinds), with its laws played by every build, its words in a catalog, and the example of examples/kept.
- Rejected: Composing the kinds of the language, a decision for the shape, functions for the migrations, written by hand: the description twice again, and no status for what deployments kept; Migrations written by hand, version after version, what a difference between two descriptions computes, a person would write again, and forget; The kind in the language itself, storing data is the concern of the products that keep some (A5): a library they import
- Serves: Data described once
- Applied by: What a shipment stores migrates, A value migrated, A value of the description it is of, Documents kept in the preferences, Records in SQL

## Data · Product

### Data described once

Goal · `DataDescribedOnce`

- Owner: trame

## Data · Records

### The table of versions

Decision · `VersionsTable`

- Decided by: trame
- Value: { name: data_versions, entity: entity, version: version, count: n }
- Rejected: A version in each table, a table would gain a column that is not the entity's

### The store keeps each caller to their own records

Architecture decision · `KeptByTheStore` · **held**

- Decided by: trame
- Context: An entity says whose its records are (ownedBy), and since g153 a program admits a caller before the body and runs it within their scope; the records were still found, counted and changed whoever asked.
- Consequences: RecordsInSql reads the scope: within a person's, a record of someone else's is found by nothing, counted out, left as it was, and refused when written for them or given to them; a scope that reaches every owner's, and the work outside any scope (a deployment, the operators' commands), sees every record. A caller without the identity the entity is owned by sees none.
- Rejected: Each body filters by its owner, a body that forgets shows another's records, and every product writes it again; Row-level security of the database alone, SQLite has none, and the scenarios would not play what PostgreSQL would refuse; it may come as a realization of its own
- Serves: Data described once
- Applied by: Records in SQL

### What a new table starts with

Port · `InitialRecords`

- Owner: trame
- Declared effects: 

### Records

Port · `Records`

- Owner: trame
- Declared effects: { prepare: write, find: read, insert: write, update: write, where: read, remove: write, count: read, transaction: write }

### A database of SQL

Port · `SqlDatabase`

- Owner: trame
- Declared effects: { read: read, write: write, transaction: write }

### A dialect of SQL, for tables

Port · `TableDialect`

- Owner: trame
- Declared effects: 

### PostgreSQL's tables

Function · `PostgresTables` · **held**

- Owner: trame
- Parameters: { types: sql.PostgresSql, parameter: sql.PostgresParameter, definition: sql.ColumnDefinition, createTable: sql.CreateTable, countRows: sql.CountRows, countRowsWhere: sql.CountRowsWhere, allConditions: sql.AllConditions, insertRow: sql.InsertRow, selectRows: sql.SelectRows, updateRows: sql.UpdateRows, deleteRows: sql.DeleteRows, addColumn: sql.AddColumn, renameColumn: sql.RenameColumn, dropColumn: sql.DropColumn, columnEquals: sql.ColumnEquals, isNull: sql.ColumnIsNull, commands: judgment/effects.Commands, versions: records.VersionsTable, counts: std/algebra.Counts }
- Serves: Data described once
- Implements: A dialect of SQL, for tables
- Depends on: PostgreSQL's dialect, PostgreSQL parameter, Column definition, Table creation, Count, Counting the rows that meet a condition, Conditions together, Insertion, Selection, Update, Deletion, A column added, A column renamed, A column dropped, Condition on a column, A column with no value, The table of versions

### Records in SQL

Function · `RecordsInSql` · **held**

- Owner: trame
- Parameters: { database: records.SqlDatabase, dialect: records.TableDialect, initial: records.InitialRecords, versions: records.VersionsTable, conforms: documents.Conforms, values: std/algebra.ValueTypes, counts: std/algebra.Counts, caller: std/access.TheCaller, say: records.RecordWords }
- Serves: Data described once
- Implements: Records
- Depends on: A database of SQL, A dialect of SQL, for tables, What a new table starts with, The table of versions, A value of the description it is of, What the records say

### The records its entity starts with

Function · `SeedOfTheEntity` · **held**

- Owner: trame
- Serves: Data described once
- Implements: What a new table starts with

### SQLite's tables

Function · `SqliteTables` · **held**

- Owner: trame
- Parameters: { types: sql.SqliteSql, parameter: sql.SqliteParameter, definition: sql.ColumnDefinition, createTable: sql.CreateTable, countRows: sql.CountRows, countRowsWhere: sql.CountRowsWhere, allConditions: sql.AllConditions, insertRow: sql.InsertRow, selectRows: sql.SelectRows, updateRows: sql.UpdateRows, deleteRows: sql.DeleteRows, addColumn: sql.AddColumn, renameColumn: sql.RenameColumn, dropColumn: sql.DropColumn, columnEquals: sql.ColumnEquals, isNull: sql.ColumnIsNull, commands: judgment/effects.Commands, versions: records.VersionsTable, counts: std/algebra.Counts }
- Serves: Data described once
- Implements: A dialect of SQL, for tables
- Depends on: SQLite's dialect, SQLite parameter, Column definition, Table creation, Count, Counting the rows that meet a condition, Conditions together, Insertion, Selection, Update, Deletion, A column added, A column renamed, A column dropped, Condition on a column, A column with no value, The table of versions

### No records to start with

Function · `StartEmpty` · **held**

- Owner: trame
- Serves: Data described once
- Implements: What a new table starts with

### What the records say

Message catalog · `RecordWords`

- Owner: trame

### SQLite in memory

Implementation · `SqliteInMemory` · **held**

- Owner: trame
- Parameters: { sqlite: sql.Sqlite }
- Implements: A database of SQL
- Depends on: SQLite

## Data · Releases

### Version 0.1.0

Release · `R0_1_0`

- Released by: trame
- Version: 0.1.0
- Released on: 2026-11-09
- What changes: The kind entity: data described once, its migrations computed from what deployments kept; documents kept in the preferences; the family Migrated
- Fingerprint: b59ea0bf2828ba1b
- Language: shared
- Serves: Data described once

### Version 0.1.1

Release · `R0_1_1`

- Released by: trame
- Version: 0.1.1
- Released on: 2026-11-09
- What changes: An entity wired before it is evaluated (a scenario of a module read earlier) computes what it gives
- Fingerprint: 80be07326b9dac85
- Language: shared
- Serves: Data described once

### Version 0.2.0

Release · `R0_2_0`

- Released by: trame
- Version: 0.2.0
- Released on: 2026-11-10
- What changes: records in SQL: the tables of entities, made ready by a deployment and migrated from the version they hold, in SQLite or PostgreSQL
- Fingerprint: c3503ffdd30e2869
- Language: shared
- Serves: Data described once

### Version 0.3.0

Release · `R0_3_0`

- Released by: trame
- Version: 0.3.0
- Released on: 2026-11-12
- What changes: an entity's seed: the records a new table starts with, where a binding seeds it (SeedOfTheEntity), said to its owner when it changes after a deployment
- Fingerprint: 44f729a295c3c9df
- Language: shared
- Serves: Data described once

### Version 0.4.0

Release · `R0_4_0`

- Released by: trame
- Version: 0.4.0
- Released on: 2026-11-18
- What changes: an entity says whose its records are (ownedBy: a person, a tenant), which the entry points that reach them answer for
- Fingerprint: d39bb7725d8ecba3
- Language: shared
- Serves: Data described once

### Version 0.5.0

Release · `R0_5_0`

- Released by: trame
- Version: 0.5.0
- Released on: 2026-11-20
- What changes: Each problem an entity raises has its code (C4): entity-reseeded, entity-key-unknown, entity-field-without-type, entity-owner-field-unknown, entity-migration-undecided; the language's holes now name their code first
- Fingerprint: a3754897cae809d3
- Language: shared
- Serves: Data described once

### Version 0.5.1

Release · `R0_5_1`

- Released by: trame
- Version: 0.5.1
- Released on: 2026-11-27
- What changes: the decision behind the library's choices for its scenarios
- Fingerprint: bfdc3b283278c278
- Language: shared
- Serves: Data described once

### Version 0.6.0

Release · `R0_6_0`

- Released by: trame
- Version: 0.6.0
- Released on: 2026-12-01
- What changes: Commands and the families of obligations from the judgment library (P4), on std 0.35.0
- Fingerprint: fc6e6c5e1c6d8381
- Language: shared
- Serves: Data described once

### Version 0.7.0

Release · `R0_7_0`

- Released by: trame
- Version: 0.7.0
- Released on: 2026-12-06
- What changes: Each caller kept to their own records: RecordsInSql reads std's TheCaller, within a person's scope finds, counts and changes only their records (C7)
- Fingerprint: 6368cfa38483fdfe
- Language: shared
- Serves: Data described once

### Version 0.8.0

Release · `R0_8_0`

- Released by: trame
- Version: 0.8.0
- Released on: 2026-12-07
- What changes: Records read by their fields (where) and removed (remove), each kept to the caller's own
- Fingerprint: 4fa0acfdc1a2951c
- Language: shared
- Serves: Data described once

### Version 0.9.0

Release · `R0_9_0`

- Released by: trame
- Version: 0.9.0
- Released on: 2026-12-16
- What changes: Its version leaves how it is made out: where its packages come from, its releases, its shipment, the commands it takes
- Fingerprint: ced2447ae61991bc
- Language: shared
- Serves: Data described once

## Data · Scenarios

### What the library's scenarios are given

Decision · `DataGiven`

- Decided by: trame
- Value: { book: { title: Middlemarch, pages: 880, shelf: reading }, older: { version: an older version, value: { heading: Middlemarch, pages: 880, shelf: reading, mood: patient }, steps: { op: rename, field: title, from: heading }, { op: drop, field: mood } }, wrong: { title: Middlemarch, pages: eight hundred, shelf: reading }, { title: Middlemarch, pages: 880, shelf: lost }, unknown: a version nobody deployed, table: { version: an older version, fields: { heading: { type: text }, pages: { type: number }, shelf: { type: text }, mood: { type: text } }, key: heading, row: Middlemarch, 880, reading, patient, steps: { op: rename, field: title, from: heading }, { op: drop, field: mood }, { op: add, field: lent }, { op: fill, field: pages, value: 1 }, other: { title: Persuasion, pages: 249, shelf: read }, pages: 250, count: 2, wrong: { title: Lost Illusions, row: Lost Illusions, 780, lost, none }, another: lent_books }, shelved: { reading: Villette, Shirley, read: Cranford }, loans: { reader: ada, other: grace, mine: Middlemarch, theirs: Persuasion, another: Emma }, postgres: { create: CREATE TABLE IF NOT EXISTS books (title TEXT PRIMARY KEY, pages DOUBLE PRECISION NOT NULL, shelf TEXT NOT NULL, lent INTEGER), find: SELECT title, pages, shelf, lent FROM books WHERE title = $1, update: UPDATE books SET pages = $1 WHERE title = $2, add: ALTER TABLE books ADD COLUMN lent INTEGER, exists: SELECT table_name FROM information_schema.tables WHERE table_name = $1, field: pages }, catalogued: { entry: { book: Middlemarch, since: 2026-10-30, tags: novel, english, shown: true }, hidden: Persuasion, wrong: { book: Middlemarch, since: 30, tags: , shown: true }, { book: Middlemarch, since: the thirtieth, tags: , shown: true }, { book: Middlemarch, since: 2026-10-30, tags: novel, shown: true }, { book: Middlemarch, since: 2026-10-30, tags: , shown: yes }, badly: { word: shelf, list: tags, unknown: anything } }, preferences: { kept: null, [1], values: none, 1 }, filled: { version: a version without pages, value: { title: Middlemarch, shelf: read }, steps: { op: add, field: lent, value: false }, { op: fill, field: pages, value: 1 }, { op: fill, field: shelf, value: reading }, result: { title: Middlemarch, shelf: read, pages: 1, lent: false } }, tables: { before: books_before, unknown: books_unknown, version: a version nobody deployed, nobody: a caller without a person } }

### The library's scenarios keep what they write as a product would

Architecture decision · `KeptAsAProductWould` · **held**

- Decided by: trame
- Context: What a product keeps is migrated, read and checked by the library's code: a double that only remembers would prove nothing of SQL, of a migration or of a seed.
- Consequences: SQLite runs in the scenarios' process; PostgreSQL is only read, its statements compared with what its dialect must write, since no database answers in a build.
- Rejected: A store that remembers in a map, it would accept what SQL refuses, and migrate nothing; A PostgreSQL server for the scenarios, a process to start and a port to open at each build of every project that imports the library
- Serves: Data described once
- Applied by: Documents, in memory, SQLite, in memory, Tables seeded, in memory, PostgreSQL's dialect, read

### What the library's scenarios check

Message catalog · `DataChecks`

- Owner: trame

### Documents, in memory

Technical choice · `InMemory` · **held**

- Decided by: trame
- Context: The library's documents are read and written as a product's would be, the device in memory.
- Chooses: Documents kept in the preferences, Records in SQL, SQLite's tables, No records to start with
- In: Test
- Serves: Data described once

### PostgreSQL's dialect, read

Technical choice · `PostgresForScenarios` · **held**

- Decided by: trame
- Context: What PostgreSQL's tables write is read as a product's tables would ask it, through the dialect's port; no database answers.
- Chooses: PostgreSQL's tables
- In: PostgreSQL's statements
- Serves: Data described once

### Tables seeded, in memory

Technical choice · `SeededForScenarios` · **held**

- Decided by: trame
- Context: A scenario's database, or a developer's, starts with the records the entity declares, as a product's would.
- Chooses: Records in SQL, SQLite's tables, The records its entity starts with
- In: Seeded tables
- Serves: Data described once

### SQLite, in memory

Technical choice · `SqliteForScenarios` · **held**

- Decided by: trame
- Context: Records are written, migrated and read by SQLite itself, as a product's would be, and nothing is left behind.
- Chooses: SQLite in memory
- In: Test, Seeded tables
- Serves: Data described once

### PostgreSQL's statements

Environment · `PostgresStatementsOnly`

- Owner: trame

### Seeded tables

Environment · `SeededTables`

- Owner: trame

### Test

Environment · `Test`

- Owner: trame
- The build evaluates here: true

### Documents kept in the preferences

Scenario · `DocumentsKept` · **held**

- Owner: trame
- Parameters: { documents: documents.Documents, preferences: std/platform.PreferencesStore, book: shelves.Book, form: documents.DocumentForm, given: scenarios.DataGiven, checks: scenarios.DataChecks }
- Verifies: Documents kept in the preferences, A value migrated, A value of the description it is of
- In: Test
- Depends on: Documents, A book, How a document is stored, What the library's scenarios are given, What the library's scenarios check

### Every kind of field

Scenario · `EveryKindKept` · **held**

- Owner: trame
- Parameters: { conforms: documents.Conforms, documents: documents.Documents, preferences: std/platform.PreferencesStore, form: documents.DocumentForm, records: records.Records, database: records.SqlDatabase, dialect: records.TableDialect, versions: records.VersionsTable, catalogued: shelves.Catalogued, book: shelves.Book, given: scenarios.DataGiven, checks: scenarios.DataChecks, counts: std/algebra.Counts }
- Verifies: A value of the description it is of, A value migrated, Documents kept in the preferences, Records in SQL, SQLite's tables
- In: Test
- Depends on: A value of the description it is of, Documents, How a document is stored, Records, A database of SQL, A dialect of SQL, for tables, The table of versions, A book catalogued, A book, What the library's scenarios are given, What the library's scenarios check

### PostgreSQL's statements

Scenario · `PostgresStatements` · **held**

- Owner: trame
- Parameters: { postgres: records.TableDialect, book: shelves.Book, catalogued: shelves.Catalogued, given: scenarios.DataGiven, checks: scenarios.DataChecks }
- Verifies: PostgreSQL's tables
- In: PostgreSQL's statements
- Depends on: A dialect of SQL, for tables, A book, A book catalogued, What the library's scenarios are given, What the library's scenarios check

### Records kept in SQL

Scenario · `RecordsKept` · **held**

- Owner: trame
- Parameters: { records: records.Records, database: records.SqlDatabase, dialect: records.TableDialect, versions: records.VersionsTable, book: shelves.Book, given: scenarios.DataGiven, checks: scenarios.DataChecks, counts: std/algebra.Counts }
- Verifies: Records in SQL, SQLite's tables, SQLite in memory, No records to start with, A value of the description it is of
- In: Test
- Depends on: Records, A database of SQL, A dialect of SQL, for tables, The table of versions, A book, What the library's scenarios are given, What the library's scenarios check

### Each caller kept to their own records

Scenario · `RecordsKeptToTheirOwner` · **held**

- Owner: trame
- Parameters: { records: records.Records, scope: std/access.TheCaller, loans: shelves.Loan, given: scenarios.DataGiven, checks: scenarios.DataChecks, counts: std/algebra.Counts }
- Verifies: Records in SQL, SQLite's tables
- In: Test
- Depends on: Records, A loan, What the library's scenarios are given, What the library's scenarios check

### Records read by their fields, and removed

Scenario · `RecordsReadByFields` · **held**

- Owner: trame
- Parameters: { records: records.Records, books: shelves.Book, given: scenarios.DataGiven, checks: scenarios.DataChecks, counts: std/algebra.Counts }
- Verifies: Records in SQL, SQLite's tables
- In: Test
- Depends on: Records, A book, What the library's scenarios are given, What the library's scenarios check

### Records seeded

Scenario · `RecordsSeeded` · **held**

- Owner: trame
- Parameters: { records: records.Records, book: shelves.Book, catalogued: shelves.Catalogued, checks: scenarios.DataChecks, counts: std/algebra.Counts }
- Verifies: The records its entity starts with
- In: Seeded tables
- Depends on: Records, A book, A book catalogued, What the library's scenarios check

## Data · SDLC

### How a version is published on npm

Decision · `NpmSettings`

- Decided by: trame
- Value: { on: { branches: main }, job: data-npm, runsOn: ubuntu-24.04, node: 24, artefacts: { days: 1 }, runner: github-actions, packages: true }
- Rejected: Published from a person's machine at each version, a token would live on a machine, and nothing would say which workflow published; Published by hand, on demand, a version merged would wait for someone to remember it

### How a pull request is checked on GitHub

Decision · `PullRequestsOnGitHub`

- Decided by: trame
- Value: { on: { pullRequests: main }, job: data, runsOn: ubuntu-24.04, node: 22, artefacts: { days: 30 }, runner: github-actions, pullRequest: { review: false } }
- Rejected: Only when a pull request touches the project, GitHub keeps a pull request waiting for a check it requires and that never ran; Merged by GitHub whatever it changes, what people decided would reach main without a person

### What people decided is merged by a person

Architecture decision · `MergedByPeopleWhenTheyDecided` · **held**

- Decided by: trame
- Context: Most pull requests change code, which its checks prove; a few change what people decided (a lock), which a check cannot approve for them.
- Consequences: The project chooses std's way MergedUnlessDecided: GitHub merges a pull request once it holds, unless it changes a lock; the workflow keeps it from merging then, and pull-request says why.
- Rejected: Merged by GitHub whatever it changes, what people decided would reach main without a person; Merged by a person, always, each pull request would wait for a person, even one that changes nothing people decided
- Serves: Data described once
- Applied by: Merged once it holds, unless people decided

### Merged once it holds, unless people decided

Technical choice · `OurWayOfMerging` · **held**

- Decided by: trame
- In: Local

### The npm workflow

Artefact · `NpmWorkflow` · **unknown**

- Owner: trame
- Path: ../../.github/workflows/data-npm.yml
- Media type: application/yaml
- Runs elsewhere: On npm
- Its writer's settings: How a version is published on npm

### The pull requests' workflow

Artefact · `PullRequestWorkflow` · **held**

- Owner: trame
- Path: ../../.github/workflows/data-pull-request.yml
- Media type: application/yaml
- Runs elsewhere: The next version
- Its writer's settings: How a pull request is checked on GitHub

### The library of data

Artefact · `TheLibrary` · **held**

- Owner: trame
- Path: src
- A version of the project: true
- Leaves out the modules: packages, releases, sdlc, taken

### The next version

Shipment · `NextVersion` · **held**

- Owner: trame
- Target: version
- Ships: The library of data
- Follows the policy: How a version is made

### On npm

Shipment · `OnNpm` · **held**

- Owner: trame
- Target: npm
- Ships: The library of data
- Programs assembled for: Local

### The files that run it elsewhere

Shipment · `RunnersWritten` · **unknown**

- Owner: trame
- Target: repository
- Ships: The pull requests' workflow, The npm workflow

### Its decisions applied

Obligation · `DecisionsApplied`

- Owner: trame
- Serves: Data described once

### Its functions verified

Obligation · `FunctionsVerified`

- Owner: trame
- A gap weighs: error
- Serves: Data described once

### Its packages safe

Obligation · `PackagesSafe`

- Owner: trame
- Serves: Data described once

### Its requirements held

Obligation · `RequirementsServed`

- Owner: trame
- Serves: Data described once

### What it states, published

Obligation · `StatementsPublished`

- Owner: trame
- A gap weighs: error
- Serves: Data described once

### How a version is made

Policy · `VersionMode`

- Owner: trame
- Its obligations: Its functions verified, Its requirements held, Its decisions applied, Its packages safe, What it states, published

## Data · Shelves

### Shelves

Vocabulary · `Shelves`

- Owner: trame
- Words: { reading: Being read, read: Read }
- Serves: Data described once

### A book

Entity · `Book` · **held**

- Owner: trame
- Fields: { title: { type: text }, pages: { type: number }, shelf: { type: word, vocabulary: shelves.Shelves }, lent: { type: optional, of: { type: flag } } }
- Key: title
- Kept as: books
- Starts with: { title: Bleak House, pages: 1017, shelf: reading }
- Serves: Data described once
- Depends on: Shelves

### A book catalogued

Entity · `Catalogued` · **held**

- Owner: trame
- Fields: { book: { type: reference, entity: shelves.Book }, since: { type: date }, tags: { type: list, of: { type: text } }, shown: { type: flag }, note: { type: optional, of: { type: text } } }
- Key: book
- Kept as: catalogued
- Serves: Data described once
- Depends on: A book

### A loan

Entity · `Loan` · **held**

- Owner: trame
- Fields: { book: { type: text }, reader: { type: text } }
- Key: book
- Kept as: loans
- Owned by: { person: reader }
- Serves: Data described once

## Data · SQL

### PostgreSQL's dialect

Standard · `PostgresSql`

- Maintained by: trame
- Source: PostgreSQL: Value Expressions, Positional Parameters ($n); Numeric Types (double precision, integer); Character Types (text); The Information Schema (tables)
- Address: https://www.postgresql.org/docs/current/sql-expressions.html#SQL-EXPRESSIONS-PARAMETERS-POSITIONAL
- Constants: { parameter: { value: $, meaning: Opens a positional parameter: then its position }, first: { value: 1, meaning: The position of the first parameter }, text: { value: TEXT, meaning: The type of a column of text }, number: { value: DOUBLE PRECISION, meaning: The type of a column of numbers (an 8-byte floating point number, as SQLite's REAL) }, integer: { value: INTEGER, meaning: The type of a column of whole numbers (yes or no, as 1 or 0) }, exists: { value: SELECT table_name FROM information_schema.tables WHERE table_name = $1, meaning: The name of the table of this name, if there is one } }
- Serves: Data described once

### SQL

Standard · `Sql`

- Maintained by: trame
- Source: ISO/IEC 9075 (SQL): SELECT, INSERT, UPDATE, DELETE, CREATE TABLE, ALTER TABLE; CREATE TABLE IF NOT EXISTS and ALTER TABLE … RENAME COLUMN, … DROP COLUMN, as SQLite (3.35 on) and PostgreSQL both accept them
- Address: https://www.postgresql.org/docs/current/sql-commands.html
- Constants: { space: { value:  , meaning: Separates the words of a statement }, comma: { value: ,, meaning: Separates the items of a list (columns, values, definitions) }, open: { value: (, meaning: Opens a list of columns, of values or of definitions }, close: { value: ), meaning: Closes it }, equals: { value: =, meaning: Compares a column with a value, or gives it one }, and: { value: AND, meaning: Joins two conditions: a row meets both }, select: { value: SELECT, meaning: Reads columns }, from: { value: FROM, meaning: Names the table read }, where: { value: WHERE, meaning: Introduces the condition the rows must meet }, insertInto: { value: INSERT INTO, meaning: Adds a row to a table }, values: { value: VALUES, meaning: Introduces the values of the row }, update: { value: UPDATE, meaning: Changes rows of a table }, set: { value: SET, meaning: Introduces the columns changed }, deleteFrom: { value: DELETE FROM, meaning: Removes rows of a table }, createTable: { value: CREATE TABLE IF NOT EXISTS, meaning: Creates a table, unless it exists }, alterTable: { value: ALTER TABLE, meaning: Changes a table }, addColumn: { value: ADD COLUMN, meaning: Gives a table a column, empty in every row }, renameColumn: { value: RENAME COLUMN, meaning: Gives a column another name, its values kept }, to: { value: TO, meaning: Introduces the new name }, dropColumn: { value: DROP COLUMN, meaning: Removes a column, and its values }, primaryKey: { value: PRIMARY KEY, meaning: The column that identifies a row }, notNull: { value: NOT NULL, meaning: A column that always has a value }, isNull: { value: IS NULL, meaning: A column that has no value }, references: { value: REFERENCES, meaning: A column whose value is the key of a row of another table }, countAll: { value: count(*), meaning: The number of rows }, as: { value: AS, meaning: Names a result column } }
- Serves: Data described once

### SQLite

Standard · `Sqlite`

- Maintained by: trame
- Source: SQLite: In-Memory Databases; SQL As Understood By SQLite (BEGIN, COMMIT, ROLLBACK); Pragma statements (query_only)
- Address: https://www.sqlite.org/inmemorydb.html
- Constants: { memory: { value: :memory:, meaning: The name that opens a database in memory, new each time }, begin: { value: BEGIN, meaning: Starts a transaction }, commit: { value: COMMIT, meaning: Makes its writes last }, rollback: { value: ROLLBACK, meaning: Undoes them }, readOnly: { value: PRAGMA query_only = ON, meaning: From here on, the connection refuses any statement that would change the database }, readWrite: { value: PRAGMA query_only = OFF, meaning: From here on, it accepts them again } }
- Serves: Data described once

### SQLite's dialect

Standard · `SqliteSql`

- Maintained by: trame
- Source: SQLite: SQL As Understood By SQLite, Parameters (?); Datatypes In SQLite (TEXT, REAL, INTEGER); The Schema Table (sqlite_schema)
- Address: https://www.sqlite.org/lang_expr.html#varparam
- Constants: { parameter: { value: ?, meaning: A parameter: the next value given with the statement }, text: { value: TEXT, meaning: The type of a column of text }, number: { value: REAL, meaning: The type of a column of numbers (an 8-byte floating point number) }, integer: { value: INTEGER, meaning: The type of a column of whole numbers (yes or no, as 1 or 0) }, exists: { value: SELECT name FROM sqlite_master WHERE type = 'table' AND name = ?, meaning: The name of the table of this name, if there is one } }
- Serves: Data described once

### A column added

Syntax element · `AddColumn` · **held**

- Owner: trame
- Section: ALTER TABLE … ADD COLUMN
- Marks: {  }
- Parameters: { standard: sql.Sql }
- Examples: { input: refunds, at TEXT, output: ALTER TABLE refunds ADD COLUMN at TEXT }
- Defined by: SQL
- Depends on: SQL

### Conditions together

Syntax element · `AllConditions` · **held**

- Owner: trame
- Section: Boolean value expressions
- Marks: {  }
- Parameters: { standard: sql.Sql }
- Examples: { input: object = ?, relation = ?, output: object = ? AND relation = ? }, { input: id = ?, output: id = ? }
- Defined by: SQL
- Depends on: SQL

### Column definition

Syntax element · `ColumnDefinition` · **held**

- Owner: trame
- Section: CREATE TABLE: column definitions and constraints
- Marks: {  }
- Parameters: { standard: sql.Sql }
- Examples: { input: id, TEXT, true, true, output: id TEXT PRIMARY KEY }, { input: price, REAL, false, true, output: price REAL NOT NULL }, { input: at, TEXT, false, false, output: at TEXT }, { input: reservation, TEXT, true, true, { table: reservations, column: id }, output: reservation TEXT PRIMARY KEY REFERENCES reservations(id) }
- Defined by: SQL
- Depends on: SQL

### Condition on a column

Syntax element · `ColumnEquals` · **held**

- Owner: trame
- Section: Comparison predicates
- Marks: {  }
- Parameters: { standard: sql.Sql }
- Examples: { input: id, ?, output: id = ? }, { input: id, $2, output: id = $2 }
- Defined by: SQL
- Depends on: SQL

### A column with no value

Syntax element · `ColumnIsNull` · **held**

- Owner: trame
- Section: Null predicate
- Marks: {  }
- Parameters: { standard: sql.Sql }
- Examples: { input: at, output: at IS NULL }
- Defined by: SQL
- Depends on: SQL

### Count

Syntax element · `CountRows` · **held**

- Owner: trame
- Section: SELECT with an aggregate function
- Marks: {  }
- Parameters: { standard: sql.Sql }
- Examples: { input: reservations, n, output: SELECT count(*) AS n FROM reservations }
- Defined by: SQL
- Depends on: SQL

### Counting the rows that meet a condition

Syntax element · `CountRowsWhere` · **held**

- Owner: trame
- Section: SELECT with an aggregate function and WHERE
- Marks: {  }
- Parameters: { standard: sql.Sql }
- Examples: { input: reservations, n, driver = ?, output: SELECT count(*) AS n FROM reservations WHERE driver = ? }
- Defined by: SQL
- Depends on: SQL

### Table creation

Syntax element · `CreateTable` · **held**

- Owner: trame
- Section: CREATE TABLE
- Marks: {  }
- Parameters: { standard: sql.Sql, list: sql.SqlList }
- Examples: { input: refunds, reservation TEXT PRIMARY KEY, amount REAL NOT NULL, output: CREATE TABLE IF NOT EXISTS refunds (reservation TEXT PRIMARY KEY, amount REAL NOT NULL) }
- Defined by: SQL
- Depends on: SQL, List

### Deletion

Syntax element · `DeleteRows` · **held**

- Owner: trame
- Section: DELETE
- Marks: {  }
- Parameters: { standard: sql.Sql }
- Examples: { input: data_versions, entity = ?, output: DELETE FROM data_versions WHERE entity = ? }
- Defined by: SQL
- Depends on: SQL

### A column dropped

Syntax element · `DropColumn` · **held**

- Owner: trame
- Section: ALTER TABLE … DROP COLUMN
- Marks: {  }
- Parameters: { standard: sql.Sql }
- Examples: { input: notes, mood, output: ALTER TABLE notes DROP COLUMN mood }
- Defined by: SQL
- Depends on: SQL

### Insertion

Syntax element · `InsertRow` · **held**

- Owner: trame
- Section: INSERT
- Marks: {  }
- Parameters: { standard: sql.Sql, list: sql.SqlList }
- Examples: { input: refunds, reservation, amount, ?, ?, output: INSERT INTO refunds (reservation, amount) VALUES (?, ?) }
- Defined by: SQL
- Depends on: SQL, List

### PostgreSQL parameter

Syntax element · `PostgresParameter` · **held**

- Owner: trame
- Section: Positional parameters ($n)
- Marks: {  }
- Parameters: { standard: sql.PostgresSql }
- Examples: { input: 0, output: $1 }, { input: 2, output: $3 }
- Defined by: PostgreSQL's dialect
- Depends on: PostgreSQL's dialect

### A column renamed

Syntax element · `RenameColumn` · **held**

- Owner: trame
- Section: ALTER TABLE … RENAME COLUMN
- Marks: {  }
- Parameters: { standard: sql.Sql }
- Examples: { input: notes, heading, title, output: ALTER TABLE notes RENAME COLUMN heading TO title }
- Defined by: SQL
- Depends on: SQL

### Selection

Syntax element · `SelectRows` · **held**

- Owner: trame
- Section: SELECT
- Marks: {  }
- Parameters: { standard: sql.Sql, list: sql.SqlList }
- Examples: { input: id, status, reservations, id = ?, output: SELECT id, status FROM reservations WHERE id = ? }
- Defined by: SQL
- Depends on: SQL, List

### SQLite parameter

Syntax element · `SqliteParameter` · **held**

- Owner: trame
- Section: Parameters (?)
- Marks: {  }
- Parameters: { standard: sql.SqliteSql }
- Examples: { input: 0, output: ? }, { input: 2, output: ? }
- Defined by: SQLite's dialect
- Depends on: SQLite's dialect

### List

Syntax element · `SqlList` · **held**

- Owner: trame
- Section: Lists of columns and values
- Marks: {  }
- Parameters: { standard: sql.Sql }
- Examples: { input: id, charger, output: id, charger }
- Defined by: SQL
- Depends on: SQL

### Update

Syntax element · `UpdateRows` · **held**

- Owner: trame
- Section: UPDATE
- Marks: {  }
- Parameters: { standard: sql.Sql, list: sql.SqlList }
- Examples: { input: reservations, status = ?, id = ?, output: UPDATE reservations SET status = ? WHERE id = ? }
- Defined by: SQL
- Depends on: SQL, List

## Data · What it takes

### Taken from the libraries

Architecture decision · `TakenFromTheLibraries` · **unknown**

- Decided by: trame
- Context: Every project runs the commands of libs/commands and shows its graph in libs/documents' page: the libraries compose what these need, with their reasons.
- Consequences: The project takes each composition whole in its environments; what a release of a library adds reaches it with the release.
- Serves: Data described once
- Applied by: What the libraries offer, taken: CommandsOnAMachine, What the libraries offer, taken: ThePageInABrowser, The company's names on npm, chosen, What libs/npm offers, taken: PublishedFromAMachine

### Our names on npm, here

Function · `NamesOnNpmHere` · **unknown**

- Owner: trame
- Parameters: { names: team/npm.OurNamesOnNpm }
- Serves: Data described once

### commands

Package · `commandsLibrary`

- Owner: trame
- Name: commands
- Version: 0.10.0
- How it joins the graph: library
- Its path: ../commands/releases/0.10.0
- Serves: Data described once

### documents

Package · `documentsLibrary`

- Owner: trame
- Name: documents
- Version: 0.9.0
- How it joins the graph: library
- Its path: ../documents/releases/0.9.0
- Serves: Data described once

### npm

Package · `npmLibrary`

- Owner: trame
- Name: npm
- Version: 0.1.0
- How it joins the graph: library
- Its path: ../npm/releases/0.1.0
- Serves: Data described once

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

## Data · Words

### Words of the kinds of data

Message catalog · `DataKindWords`

- Owner: trame
