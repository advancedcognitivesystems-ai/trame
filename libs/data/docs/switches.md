# Switches

*Every branch of the product's code (each if, conditional expression, switch, logical operator outside a condition and catch), classed by what decides it, as of 8 December 2026. A word of a decision compared is a way of doing chosen inside a body: a strategy hidden there, refused until it is a strategy of a port that a binding chooses. The others are catalogued, the classes the product's scenarios must run both ways first.*

> **82 branches in 9 bodies; 0 strategies hidden**

| Class | What decides it | Branches |
|---|---|---|
| Word of a decision | A decided value compared with a word: a way of doing chosen inside the body, refused | 0 |
| Rule | A decided value against what the body receives or is answered: a rule of the product | 10 |
| Data | What the body receives, or what a port answers with it: the product's data | 67 |
| Decided | A decided value alone: a flag, a threshold | 0 |
| Answer | What a port answers alone, or a failure caught | 3 |
| Own workings | Nothing the graph passes: the body's constants and its own values | 2 |

<a id="rule"></a>

## Rule

A decided value against what the body receives or is answered: a rule of the product

| Node | Place | Test | Condition | Decided by |
|---|---|---|---|---|
| [Documents kept in the preferences](documents.md#DocumentsInPreferences) | `src/documents.ts:137` | a truth | `values.isText(stored[form.version])` | [How a document is stored](documents.md#DocumentForm), [Preferences](../.trame/std/docs/platform.md#PreferencesStore) |
| [Documents kept in the preferences](documents.md#DocumentsInPreferences) | `src/documents.ts:138` | a truth | `versioned` | [How a document is stored](documents.md#DocumentForm), [Preferences](../.trame/std/docs/platform.md#PreferencesStore) |
| [Documents kept in the preferences](documents.md#DocumentsInPreferences) | `src/documents.ts:139` | a truth | `versioned` | [How a document is stored](documents.md#DocumentForm), [Preferences](../.trame/std/docs/platform.md#PreferencesStore) |
| [Documents kept in the preferences](documents.md#DocumentsInPreferences) | `src/documents.ts:140` | a presence | `value === null \|\| !values.isObject(value) \|\| Array.isArray(value)` | [How a document is stored](documents.md#DocumentForm), [Preferences](../.trame/std/docs/platform.md#PreferencesStore) |
| [Documents kept in the preferences](documents.md#DocumentsInPreferences) | `src/documents.ts:142` | a presence | `now !== undefined && conforms(model, now)` | [How a document is stored](documents.md#DocumentForm), [Preferences](../.trame/std/docs/platform.md#PreferencesStore) |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:248` | a truth | `kept && values.isText(kept[versions.version])` | [A database of SQL](records.md#SqlDatabase), [A dialect of SQL, for tables](records.md#TableDialect), [The table of versions](records.md#VersionsTable) |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:249` | a presence | `held === undefined` | [A database of SQL](records.md#SqlDatabase), [A dialect of SQL, for tables](records.md#TableDialect), [The table of versions](records.md#VersionsTable) |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:252` | an equality | `held !== model.version` | [A database of SQL](records.md#SqlDatabase), [A dialect of SQL, for tables](records.md#TableDialect), [The table of versions](records.md#VersionsTable) |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:264` | an equality | `held !== model.version` | [A database of SQL](records.md#SqlDatabase), [A dialect of SQL, for tables](records.md#TableDialect), [The table of versions](records.md#VersionsTable) |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:321` | a truth | `values.isNumber(n)` | [Who calls](../.trame/std/docs/access.md#TheCaller), [A database of SQL](records.md#SqlDatabase), [A dialect of SQL, for tables](records.md#TableDialect), [The table of versions](records.md#VersionsTable) |

<a id="business"></a>

## Data

What the body receives, or what a port answers with it: the product's data

| Node | Place | Test | Condition | Decided by |
|---|---|---|---|---|
| [A value of the description it is of](documents.md#Conforms) | `src/documents.ts:72` | an equality | `s.type === types.optional` | — |
| [A value of the description it is of](documents.md#Conforms) | `src/documents.ts:72` | a presence | `v === undefined` | — |
| [A value of the description it is of](documents.md#Conforms) | `src/documents.ts:73` | an equality | `s.type === types.text \|\| s.type === types.reference` | — |
| [A value of the description it is of](documents.md#Conforms) | `src/documents.ts:74` | an equality | `s.type === types.number` | — |
| [A value of the description it is of](documents.md#Conforms) | `src/documents.ts:74` | a truth | `values.isNumber(v)` | — |
| [A value of the description it is of](documents.md#Conforms) | `src/documents.ts:75` | an equality | `s.type === types.flag` | — |
| [A value of the description it is of](documents.md#Conforms) | `src/documents.ts:76` | an equality | `s.type === types.date` | — |
| [A value of the description it is of](documents.md#Conforms) | `src/documents.ts:76` | a truth | `values.isText(v)` | — |
| [A value of the description it is of](documents.md#Conforms) | `src/documents.ts:77` | an equality | `s.type === types.word` | — |
| [A value of the description it is of](documents.md#Conforms) | `src/documents.ts:77` | a truth | `values.isText(v)` | — |
| [A value of the description it is of](documents.md#Conforms) | `src/documents.ts:77` | a presence | `s.words` | — |
| [A value of the description it is of](documents.md#Conforms) | `src/documents.ts:78` | an equality | `s.type === types.list` | — |
| [A value of the description it is of](documents.md#Conforms) | `src/documents.ts:78` | a presence | `Array.isArray(v) && s.of !== undefined` | — |
| [A value of the description it is of](documents.md#Conforms) | `src/documents.ts:82` | a presence | `value !== null && values.isObject(value) && !Array.isArray(value) && Object.entries(fields).every(([name, s]) => one(s, (value as Record<string, unknown>)[name]))` | — |
| [Documents kept in the preferences](documents.md#DocumentsInPreferences) | `src/documents.ts:132` | a presence | `kept === undefined \|\| kept === json.empty` | [Preferences](../.trame/std/docs/platform.md#PreferencesStore) |
| [Documents kept in the preferences](documents.md#DocumentsInPreferences) | `src/documents.ts:135` | a presence | `parsed === null \|\| !values.isObject(parsed) \|\| Array.isArray(parsed)` | [Preferences](../.trame/std/docs/platform.md#PreferencesStore) |
| [A value migrated](documents.md#Migrate) | `src/documents.ts:99` | an equality | `version === model.version` | — |
| [A value migrated](documents.md#Migrate) | `src/documents.ts:101` | a truth | `!migration` | — |
| [A value migrated](documents.md#Migrate) | `src/documents.ts:105` | a presence | `step.op === ops.rename && step.from !== undefined` | — |
| [A value migrated](documents.md#Migrate) | `src/documents.ts:108` | an equality | `step.op === ops.drop` | — |
| [A value migrated](documents.md#Migrate) | `src/documents.ts:110` | a presence | `step.op === ops.add \|\| (step.op === ops.fill && out[step.field] === undefined)` | — |
| [What a shipment stores migrates](obligations.md#Migrated) | `src/obligations.ts:30` | a truth | `(kinds as readonly string[]).includes(n.kind)` | — |
| [PostgreSQL's tables](records.md#PostgresTables) | `src/code/tables.ts:18` | an equality | `s.type === model.types.optional && s.of` | — |
| [PostgreSQL's tables](records.md#PostgresTables) | `src/code/tables.ts:19` | an equality | `t === model.types.number` | — |
| [PostgreSQL's tables](records.md#PostgresTables) | `src/code/tables.ts:19` | an equality | `t === model.types.flag` | — |
| [PostgreSQL's tables](records.md#PostgresTables) | `src/code/tables.ts:22` | a presence | `s.keptAs !== undefined && s.key !== undefined` | — |
| [PostgreSQL's tables](records.md#PostgresTables) | `src/code/tables.ts:27` | a presence | `model.key` | — |
| [PostgreSQL's tables](records.md#PostgresTables) | `src/code/tables.ts:51` | a presence | `s.keptAs !== undefined && s.key !== undefined` | — |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:203` | an equality | `s?.type === model.types.optional && s.of` | — |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:207` | a presence | `v === undefined \|\| v === null` | — |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:208` | an equality | `t === model.types.list` | — |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:209` | an equality | `t === model.types.flag` | — |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:209` | a truth | `v` | — |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:210` | a truth | `values.isNumber(v) \|\| values.isText(v)` | — |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:215` | a presence | `v === null \|\| v === undefined` | — |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:217` | an equality | `t === model.types.list && values.isText(v)` | — |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:218` | an equality | `t === model.types.flag` | — |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:218` | an equality | `v === counts.one` | — |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:228` | a truth | `!scope \|\| scope.everyOwner \|\| !model.ownedBy` | [Who calls](../.trame/std/docs/access.md#TheCaller) |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:230` | a truth | `!owning` | — |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:233` | a truth | `values.isText(value)` | [Who calls](../.trame/std/docs/access.md#TheCaller) |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:237` | a truth | `!owner` | [Who calls](../.trame/std/docs/access.md#TheCaller) |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:242` | a truth | `known` | — |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:248` | a truth | `there` | [A database of SQL](records.md#SqlDatabase), [A dialect of SQL, for tables](records.md#TableDialect) |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:254` | a truth | `!migration` | — |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:256` | a presence | `step.op === model.ops.rename && step.from !== undefined` | — |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:257` | an equality | `step.op === model.ops.drop` | — |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:258` | an equality | `step.op === model.ops.add` | — |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:259` | a presence | `(step.op === model.ops.add \|\| step.op === model.ops.fill) && step.value !== undefined` | — |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:279` | a truth | `row` | [A database of SQL](records.md#SqlDatabase), [A dialect of SQL, for tables](records.md#TableDialect) |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:280` | a truth | `value && conforms(model, value) && theirs(model, value)` | [Who calls](../.trame/std/docs/access.md#TheCaller), [A database of SQL](records.md#SqlDatabase), [A dialect of SQL, for tables](records.md#TableDialect) |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:284` | a truth | `!theirs(model, value as Record<string, unknown>)` | [Who calls](../.trame/std/docs/access.md#TheCaller) |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:291` | a truth | `ownedBy(model)` | [Who calls](../.trame/std/docs/access.md#TheCaller) |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:293` | a truth | `!row \|\| !theirs(model, read(model, row))` | [Who calls](../.trame/std/docs/access.md#TheCaller), [A database of SQL](records.md#SqlDatabase), [A dialect of SQL, for tables](records.md#TableDialect) |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:294` | a truth | `!theirs(model, { ...read(model, row), ...(fields as Record<string, unknown>) })` | [Who calls](../.trame/std/docs/access.md#TheCaller), [A database of SQL](records.md#SqlDatabase), [A dialect of SQL, for tables](records.md#TableDialect) |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:302` | a truth | `conforms(model, value)` | [A database of SQL](records.md#SqlDatabase), [A dialect of SQL, for tables](records.md#TableDialect) |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:307` | a truth | `ownedBy(model)` | [Who calls](../.trame/std/docs/access.md#TheCaller) |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:309` | a truth | `!row \|\| !theirs(model, read(model, row))` | [Who calls](../.trame/std/docs/access.md#TheCaller), [A database of SQL](records.md#SqlDatabase), [A dialect of SQL, for tables](records.md#TableDialect) |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:316` | a presence | `owner && owner.value === undefined` | [Who calls](../.trame/std/docs/access.md#TheCaller) |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:317` | a presence | `owner?.value !== undefined` | [Who calls](../.trame/std/docs/access.md#TheCaller) |
| [The records its entity starts with](records.md#SeedOfTheEntity) | `src/records.ts:119` | a presence | `model.seed` | — |
| [SQLite's tables](records.md#SqliteTables) | `src/code/tables.ts:18` | an equality | `s.type === model.types.optional && s.of` | — |
| [SQLite's tables](records.md#SqliteTables) | `src/code/tables.ts:19` | an equality | `t === model.types.number` | — |
| [SQLite's tables](records.md#SqliteTables) | `src/code/tables.ts:19` | an equality | `t === model.types.flag` | — |
| [SQLite's tables](records.md#SqliteTables) | `src/code/tables.ts:22` | a presence | `s.keptAs !== undefined && s.key !== undefined` | — |
| [SQLite's tables](records.md#SqliteTables) | `src/code/tables.ts:27` | a presence | `model.key` | — |
| [SQLite's tables](records.md#SqliteTables) | `src/code/tables.ts:51` | a presence | `s.keptAs !== undefined && s.key !== undefined` | — |

<a id="answer"></a>

## Answer

What a port answers alone, or a failure caught

| Node | Branches |
|---|---|
| [Documents kept in the preferences](documents.md#DocumentsInPreferences) | 1 |
| [Records in SQL](records.md#RecordsInSql) | 1 |
| [SQLite in memory](records.md#SqliteInMemory) | 1 |

<a id="internal"></a>

## Own workings

Nothing the graph passes: the body's constants and its own values

| Node | Branches |
|---|---|
| [Records in SQL](records.md#RecordsInSql) | 2 |
