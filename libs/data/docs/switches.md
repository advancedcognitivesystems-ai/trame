# Switches

*Every branch of the product's code (each if, conditional expression, switch, logical operator outside a condition and catch), classed by what decides it, as of 10 December 2026. A word of a decision compared is a way of doing chosen inside a body: a strategy hidden there, refused until it is a strategy of a port that a binding chooses. The others are catalogued, the classes the product's scenarios must run both ways first.*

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

| Node | Place | Test | Condition | Decided by | Run by the scenarios |
|---|---|---|---|---|---|
| [Documents kept in the preferences](documents.md#DocumentsInPreferences) | `src/documents.ts:137` | a truth | `values.isText(stored[form.version])` | [How a document is stored](documents.md#DocumentForm), [Preferences](../.trame/std/docs/platform.md#PreferencesStore) | not measured |
| [Documents kept in the preferences](documents.md#DocumentsInPreferences) | `src/documents.ts:138` | a truth | `versioned` | [How a document is stored](documents.md#DocumentForm), [Preferences](../.trame/std/docs/platform.md#PreferencesStore) | not measured |
| [Documents kept in the preferences](documents.md#DocumentsInPreferences) | `src/documents.ts:139` | a truth | `versioned` | [How a document is stored](documents.md#DocumentForm), [Preferences](../.trame/std/docs/platform.md#PreferencesStore) | not measured |
| [Documents kept in the preferences](documents.md#DocumentsInPreferences) | `src/documents.ts:140` | a presence | `value === null \|\| !values.isObject(value) \|\| Array.isArray(value)` | [How a document is stored](documents.md#DocumentForm), [Preferences](../.trame/std/docs/platform.md#PreferencesStore) | not measured |
| [Documents kept in the preferences](documents.md#DocumentsInPreferences) | `src/documents.ts:142` | a presence | `now !== undefined && conforms(model, now)` | [How a document is stored](documents.md#DocumentForm), [Preferences](../.trame/std/docs/platform.md#PreferencesStore) | not measured |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:248` | a truth | `kept && values.isText(kept[versions.version])` | [A database of SQL](records.md#SqlDatabase), [A dialect of SQL, for tables](records.md#TableDialect), [The table of versions](records.md#VersionsTable) | not measured |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:249` | a presence | `held === undefined` | [A database of SQL](records.md#SqlDatabase), [A dialect of SQL, for tables](records.md#TableDialect), [The table of versions](records.md#VersionsTable) | not measured |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:252` | an equality | `held !== model.version` | [A database of SQL](records.md#SqlDatabase), [A dialect of SQL, for tables](records.md#TableDialect), [The table of versions](records.md#VersionsTable) | not measured |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:264` | an equality | `held !== model.version` | [A database of SQL](records.md#SqlDatabase), [A dialect of SQL, for tables](records.md#TableDialect), [The table of versions](records.md#VersionsTable) | not measured |
| [Records in SQL](records.md#RecordsInSql) | `src/records.ts:321` | a truth | `values.isNumber(n)` | [Who calls](../.trame/std/docs/access.md#TheCaller), [A database of SQL](records.md#SqlDatabase), [A dialect of SQL, for tables](records.md#TableDialect), [The table of versions](records.md#VersionsTable) | not measured |

<a id="business"></a>

## Data

What the body receives, or what a port answers with it: the product's data

| Node | Branches | Run both ways |
|---|---|---|
| [A value of the description it is of](documents.md#Conforms) | 14 | 0 |
| [Documents kept in the preferences](documents.md#DocumentsInPreferences) | 2 | 0 |
| [A value migrated](documents.md#Migrate) | 5 | 0 |
| [What a shipment stores migrates](obligations.md#Migrated) | 1 | 0 |
| [PostgreSQL's tables](records.md#PostgresTables) | 6 | 0 |
| [Records in SQL](records.md#RecordsInSql) | 32 | 0 |
| [The records its entity starts with](records.md#SeedOfTheEntity) | 1 | 0 |
| [SQLite's tables](records.md#SqliteTables) | 6 | 0 |

<a id="answer"></a>

## Answer

What a port answers alone, or a failure caught

| Node | Branches | Run both ways |
|---|---|---|
| [Documents kept in the preferences](documents.md#DocumentsInPreferences) | 1 | 0 |
| [Records in SQL](records.md#RecordsInSql) | 1 | 0 |
| [SQLite in memory](records.md#SqliteInMemory) | 1 | 0 |

<a id="internal"></a>

## Own workings

Nothing the graph passes: the body's constants and its own values

| Node | Branches | Run both ways |
|---|---|---|
| [Records in SQL](records.md#RecordsInSql) | 2 | 0 |
