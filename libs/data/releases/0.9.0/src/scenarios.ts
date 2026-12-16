/** Data · Scenarios */

import { environment } from "#trame/kinds/environment"
import { binding } from "#trame/kinds/binding"
import { decision } from "#trame/kinds/decision"
import { catalog } from "#trame/kinds/catalog"
import { scenario } from "#trame/kinds/scenario"
import { adr } from "#trame/kinds/adr"
import { MemoryPreferences, PreferencesStore } from "#std/platform"
import { TheCaller, CallerInMemory } from "#std/access"
import { SymbolsLanguage } from "#std/measures"
import { Counts } from "#std/algebra"
import { Strategy, Adapter } from "#std/patterns"
import type { Model } from "./kinds/entity"
import { Book, Loan, Catalogued } from "./shelves"
import { Documents, DocumentsInPreferences, DocumentForm, Migrate, Conforms } from "./documents"
import {
  Records, RecordsInSql, SqliteTables, PostgresTables, SqliteInMemory, StartEmpty, SeedOfTheEntity, SqlDatabase, TableDialect, VersionsTable,
} from "./records"
import { DataDescribedOnce } from "./product"

// What the library offers is code like the rest: its documents are played here, kept in the preferences of a device in
// memory, on an entity of its own (in a module read after this one: wired before it is evaluated), with a migration
// written as an entity would compute it.

/**
 * Test
 * Where the library's scenarios run: the preferences of a device, kept in memory.
 */
export const Test = environment({ owner: "trame", evaluates: true })

/**
 * Seeded tables
 * Where the library's scenarios create tables that start with the records their entity declares.
 */
export const SeededTables = environment({ owner: "trame" })

/**
 * PostgreSQL's statements
 * Where the library's scenarios read the statements PostgreSQL's tables write, without a database.
 */
export const PostgresStatementsOnly = environment({ owner: "trame" })

/**
 * Documents, in memory
 * In the library's scenarios, a document is kept in the preferences of a device kept in memory.
 */
export const InMemory = binding({
  owner: "trame",
  chooses: [MemoryPreferences, DocumentsInPreferences, RecordsInSql, SqliteTables, StartEmpty, CallerInMemory],
  environments: [Test],
  follows: [Strategy],
  serves: [DataDescribedOnce],
  context: "The library's documents are read and written as a product's would be, the device in memory.",
})

/**
 * SQLite, in memory
 * In the library's scenarios, the records of an entity live in a SQLite database kept in memory.
 */
export const SqliteForScenarios = binding({
  owner: "trame",
  chooses: [SqliteInMemory],
  environments: [Test, SeededTables],
  follows: [Adapter],
  serves: [DataDescribedOnce],
  context: "Records are written, migrated and read by SQLite itself, as a product's would be, and nothing is left behind.",
})

/**
 * Tables seeded, in memory
 * Where the library's scenarios seed their tables, a table created starts with the records its entity declares.
 */
export const SeededForScenarios = binding({
  owner: "trame",
  chooses: [RecordsInSql, SqliteTables, SeedOfTheEntity, CallerInMemory],
  environments: [SeededTables],
  follows: [Strategy],
  serves: [DataDescribedOnce],
  context: "A scenario's database, or a developer's, starts with the records the entity declares, as a product's would.",
})

/**
 * PostgreSQL's dialect, read
 * Where the library's scenarios read PostgreSQL's statements, the dialect of the tables is PostgreSQL's.
 */
export const PostgresForScenarios = binding({
  owner: "trame",
  chooses: [PostgresTables],
  environments: [PostgresStatementsOnly],
  follows: [Strategy],
  serves: [DataDescribedOnce],
  context: "What PostgreSQL's tables write is read as a product's tables would ask it, through the dialect's port; no database answers.",
})

/**
 * What the library's scenarios check
 */
export const DataChecks = catalog({
  owner: "trame",
  language: SymbolsLanguage,
  messages: () => ({
    writtenReadBack: () => "A document written is read back as it was, with the version of its description",
    storedBeforeVersions: () => "What was stored before versions were kept is read as the first version deployed",
    migrated: () => "A document of a version deployed is migrated: a field renamed moves, one dropped goes",
    notConforming: () => "A document that does not keep its description is nothing: a number written as a text, a word of no vocabulary",
    unknownVersion: () => "A document of a version nothing migrates from is nothing",
    cleared: () => "A document cleared is nothing",
    recordFound: () => "A record inserted is found by its key, as it was; the table counts it",
    recordUpdated: () => "A record updated takes its new values, and keeps the others",
    tableMigrated: () => "A table of a version deployed is migrated when it is made ready: a column renamed (its key), one dropped, one added; its rows read as the description is now, and the version kept is this one",
    transactionUndone: () => "A transaction that fails writes nothing",
    madeReadyAgain: () => "A table made ready in a transaction that fails is made ready again the next time it is used",
    seeded: () => "Where a binding seeds it, a table created starts with the records its entity declares: each found, and counted",
    rowNotConforming: () => "A row that does not keep its description is nothing",
    ownRecordsOnly: () => "Within a person's scope, a record of someone else's is found by nothing, counted out, left as it was and never written for them; the person's own is found, counted, and never given to someone else",
    readByFields: () => "The records whose field holds a value are read together, and no other",
    removed: () => "A record removed is found by nothing, and read with the others no more",
    everyOwnersRecords: () => "Within a scope that reaches every owner's records, and outside any scope, each record is found and counted",
    postgresWrites: () => "PostgreSQL's statements name their parameters by position, type a number as double precision, and ask the information schema whether a table exists",
    everyKindConforms: () => "A value with a reference, a date, a list of texts, a flag and no note keeps its description",
    everyKindRefused: () => "A date that is no text or no calendar date, a list that is no list, a flag that is no flag, a word that is no text, is refused",
    describedBadly: () => "A field described without its words, a list without what it holds, or a type nobody knows, keeps nothing",
    documentsUnread: () => "Preferences that hold no document, or a document whose value is no object, are nothing",
    migratedFilled: () => "A field added takes its value; one filled takes it only where it has none",
    everyKindKept: () => "A record of every kind of field is found as it was inserted: its list, its flag either way",
    writtenWrong: () => "A record written with a value of no kind it keeps is found by nothing",
    tableBeforeVersions: () => "A table made before versions were kept is read as the first version, and left as it is when that is the version",
    versionUnknown: () => "A table of a version nothing migrates from is not made ready",
    callerWithoutIdentity: () => "Within the scope of a caller without the identity an entity is owned by, nothing of it is found nor counted",
    ownChanged: () => "Within their scope, a person changes and removes their own records",
    ownedByNothing: () => "An entity that names no field its records are owned by is anyone's",
    seededWithNothing: () => "An entity that declares no seed starts empty, even where tables are seeded",
    postgresReferences: () => "PostgreSQL's tables name what a reference refers to, and a record of an entity without a key is found by nothing it has",
  }),
})

/**
 * What the library's scenarios are given
 * A book; the same as it was stored before versions were kept; as a version deployed stored it (its title called a
 * heading, a mood kept), with the steps that migrate it; a book whose pages are written as a text; a version unknown.
 */
export const DataGiven = decision<{
  book: { title: string; pages: number; shelf: "reading" | "read" }
  older: { version: string; value: Record<string, unknown>; steps: { op: string; field: string; from?: string }[] }
  wrong: Record<string, unknown>[]
  unknown: string
  /**
   * A table as an older version described it: its columns, its key, a row; the steps from it; a row stored wrong; the
   * name of a table first used in a transaction that fails.
   */
  table: {
    version: string
    fields: Record<string, { type: string; of?: { type: string } }>
    key: string
    row: unknown[]
    steps: { op: string; field: string; from?: string; value?: unknown }[]
    other: { title: string; pages: number; shelf: "reading" | "read" }
    pages: number
    count: number
    wrong: { title: string; row: (string | number | null)[] }
    another: string
  }
  /** Books put on the shelf being read, and one on the shelf of books read. */
  shelved: { reading: string[]; read: string }
  /** A reader, someone else, a book lent to the reader, one lent to the other, one the reader would lend to the other. */
  loans: { reader: string; other: string; mine: string; theirs: string; another: string }
  /** What PostgreSQL's tables write for the book: its table, a book found, updated, a column added, whether it exists. */
  postgres: { create: string; find: string; update: string; add: string; exists: string; field: string }
  /** A book catalogued, the same not shown, and wrong in each field; a date that is none; a book written wrong. */
  catalogued: {
    entry: { book: string; since: string; tags: string[]; shown: boolean }
    hidden: string
    wrong: Record<string, unknown>[]
    badly: { word: string; list: string; unknown: string }
  }
  /** What a device keeps that is no document; a version that fills and adds. */
  preferences: { kept: string[]; values: unknown[] }
  filled: { version: string; value: Record<string, unknown>; steps: { op: string; field: string; value?: unknown }[]; result: Record<string, unknown> }
  /** Tables of a book made before versions were kept, and of a version nothing migrates from. */
  tables: { before: string; unknown: string; version: string; nobody: string }
}>({
  owner: "trame",
  value: {
    book: { title: "Middlemarch", pages: 880, shelf: "reading" },
    older: {
      version: "an older version",
      value: { heading: "Middlemarch", pages: 880, shelf: "reading", mood: "patient" },
      steps: [{ op: "rename", field: "title", from: "heading" }, { op: "drop", field: "mood" }],
    },
    wrong: [{ title: "Middlemarch", pages: "eight hundred", shelf: "reading" }, { title: "Middlemarch", pages: 880, shelf: "lost" }],
    unknown: "a version nobody deployed",
    table: {
      version: "an older version",
      fields: { heading: { type: "text" }, pages: { type: "number" }, shelf: { type: "text" }, mood: { type: "text" } },
      key: "heading",
      row: ["Middlemarch", 880, "reading", "patient"],
      steps: [{ op: "rename", field: "title", from: "heading" }, { op: "drop", field: "mood" }, { op: "add", field: "lent" }, { op: "fill", field: "pages", value: 1 }],
      other: { title: "Persuasion", pages: 249, shelf: "read" },
      pages: 250,
      count: 2,
      wrong: { title: "Lost Illusions", row: ["Lost Illusions", 780, "lost", null] },
      another: "lent_books",
    },
    shelved: { reading: ["Villette", "Shirley"], read: "Cranford" },
    loans: { reader: "ada", other: "grace", mine: "Middlemarch", theirs: "Persuasion", another: "Emma" },
    postgres: {
      create: "CREATE TABLE IF NOT EXISTS books (title TEXT PRIMARY KEY, pages DOUBLE PRECISION NOT NULL, shelf TEXT NOT NULL, lent INTEGER)",
      find: "SELECT title, pages, shelf, lent FROM books WHERE title = $1",
      update: "UPDATE books SET pages = $1 WHERE title = $2",
      add: "ALTER TABLE books ADD COLUMN lent INTEGER",
      exists: "SELECT table_name FROM information_schema.tables WHERE table_name = $1",
      field: "pages",
    },
    catalogued: {
      entry: { book: "Middlemarch", since: "2026-10-30", tags: ["novel", "english"], shown: true },
      hidden: "Persuasion",
      wrong: [
        { book: "Middlemarch", since: 30, tags: [], shown: true }, { book: "Middlemarch", since: "the thirtieth", tags: [], shown: true },
        { book: "Middlemarch", since: "2026-10-30", tags: "novel", shown: true }, { book: "Middlemarch", since: "2026-10-30", tags: [], shown: "yes" },
      ],
      badly: { word: "shelf", list: "tags", unknown: "anything" },
    },
    preferences: { kept: ["null", "[1]"], values: [null, [1]] },
    filled: {
      version: "a version without pages",
      value: { title: "Middlemarch", shelf: "read" },
      steps: [{ op: "add", field: "lent", value: false }, { op: "fill", field: "pages", value: 1 }, { op: "fill", field: "shelf", value: "reading" }],
      result: { title: "Middlemarch", shelf: "read", pages: 1, lent: false },
    },
    tables: { before: "books_before", unknown: "books_unknown", version: "a version nobody deployed", nobody: "a caller without a person" },
  },
})

/**
 * Documents kept in the preferences
 * A document written is read back as it was; what was stored before versions were kept is read as the first version;
 * one of a version deployed is migrated; one that does not keep its description, or of a version nothing migrates
 * from, is nothing; one cleared is nothing.
 */
export const DocumentsKept = scenario({
  owner: "trame",
  verifies: [DocumentsInPreferences, Migrate, Conforms],
  env: Test,
  deps: { documents: Documents, preferences: PreferencesStore, book: Book, form: DocumentForm, given: DataGiven, checks: DataChecks },
  body: ({ documents, preferences, book, form, given, checks }) => async (check) => {
    const stored = (version: string, value: unknown) => preferences.set(book.name, JSON.stringify({ [form.version]: version, [form.value]: value }))
    // The same members with the same values, in whatever order.
    const sorted = (v: unknown) => JSON.stringify(Object.entries(v ?? {}).sort(([a], [b]) => a.localeCompare(b)))
    const same = (a: unknown, b: unknown) => sorted(a) === sorted(b)
    documents.write(book, given.book)
    const kept = JSON.parse(preferences.get(book.name) ?? JSON.stringify(null)) as Record<string, unknown> | null
    check(checks.writtenReadBack(), same(documents.read(book), given.book) && kept?.[form.version] === book.version)
    preferences.set(book.name, JSON.stringify(given.book))
    check(checks.storedBeforeVersions(), same(documents.read(book), given.book))
    const older: Model = { ...book, migrations: [{ from: given.older.version, steps: given.older.steps }] }
    stored(given.older.version, given.older.value)
    check(checks.migrated(), same(documents.read(older as typeof book), given.book))
    check(checks.notConforming(), given.wrong.every((w) => {
      stored(book.version, w)
      return documents.read(book) === undefined
    }))
    stored(given.unknown, given.book)
    check(checks.unknownVersion(), documents.read(book) === undefined)
    documents.write(book, given.book)
    documents.clear(book)
    check(checks.cleared(), documents.read(book) === undefined)
  },
})

/**
 * Records kept in SQL
 * In a SQLite database in memory: a table of an older version (its key called otherwise, a column more, one less) is
 * migrated when it is made ready, and its row read as the description is now; a record inserted is found and counted;
 * one updated keeps what it did not change; a transaction that fails writes nothing, and a table it made ready is made
 * ready again; a row that does not keep its description is nothing.
 */
export const RecordsKept = scenario({
  owner: "trame",
  verifies: [RecordsInSql, SqliteTables, SqliteInMemory, StartEmpty, Conforms],
  env: Test,
  deps: {
    records: Records, database: SqlDatabase, dialect: TableDialect, versions: VersionsTable, book: Book, given: DataGiven,
    checks: DataChecks, counts: Counts,
  },
  body: ({ records, database, dialect, versions, book, given, checks, counts }) => async (check) => {
    const sorted = (v: unknown) => JSON.stringify(Object.entries(v ?? {}).sort(([a], [b]) => a.localeCompare(b)))
    const same = (a: unknown, b: unknown) => sorted(a) === sorted(b)
    // The table as an older version made it, with its row, and that version kept.
    const { table } = given
    const older = { ...book, fields: table.fields, key: table.key } as unknown as Model
    await database.write(dialect.create(older))
    await database.write(dialect.insert(older), ...(table.row as (string | number)[]))
    await database.write(dialect.versions.create())
    await database.write(dialect.versions.write(), book.name, table.version)
    const migrated: Model = { ...book, migrations: [{ from: table.version, steps: table.steps }] }
    const now = migrated as typeof book
    await records.prepare(now)
    const [kept] = await database.read<Record<string, unknown>>(dialect.versions.read(), book.name)
    const found = await records.find(now, given.book.title)
    check(checks.tableMigrated(), same(found, given.book) && kept?.[versions.version] === book.version)
    await records.insert(now, table.other)
    check(checks.recordFound(), same(await records.find(now, table.other.title), table.other) && (await records.count(now)) === table.count)
    await records.update(now, table.other.title, { pages: table.pages })
    check(checks.recordUpdated(), same(await records.find(now, table.other.title), { ...table.other, pages: table.pages }))
    const before = await records.count(now)
    await records.transaction(async () => {
      await records.insert(now, { ...table.other, title: book.name })
      throw new Error(book.name)
    }).catch(() => undefined)
    check(checks.transactionUndone(), (await records.count(now)) === before)
    const another = { ...now, name: table.another }
    await records.transaction(async () => {
      await records.insert(another, table.other)
      throw new Error(another.name)
    }).catch(() => undefined)
    check(checks.madeReadyAgain(), (await records.count(another).catch(() => undefined)) === counts.zero)
    await database.write(dialect.insert(now), ...table.wrong.row)
    check(checks.rowNotConforming(), (await records.find(now, table.wrong.title)) === undefined)
  },
})

/**
 * PostgreSQL's statements
 * The statements PostgreSQL's tables write for the book, read as they are: its table created, a book found by its title
 * and updated (parameters by position), a column added, whether a table exists.
 */
export const PostgresStatements = scenario({
  owner: "trame",
  verifies: [PostgresTables],
  env: PostgresStatementsOnly,
  deps: { postgres: TableDialect, book: Book, catalogued: Catalogued, given: DataGiven, checks: DataChecks },
  body: ({ postgres, book, catalogued, given, checks }) => async (check) => {
    const { names } = book
    const written = [
      postgres.create(book), postgres.find(book), postgres.update(book, [given.postgres.field]), postgres.addColumn(book, names.lent), postgres.exists(book),
    ]
    const expected = [given.postgres.create, given.postgres.find, given.postgres.update, given.postgres.add, given.postgres.exists]
    check(checks.postgresWrites(), written.join() === expected.join())
    const asText = { ...catalogued, fields: { ...catalogued.fields, book: { type: catalogued.types.text } } } as unknown as typeof catalogued
    const keyless = { ...book, key: undefined } as unknown as typeof book
    check(checks.postgresReferences(), postgres.create(catalogued) !== postgres.create(asText) &&
      postgres.addColumn(catalogued, catalogued.names.book) !== postgres.addColumn(asText, catalogued.names.book) && postgres.find(keyless) !== postgres.find(book))
  },
})

/**
 * Records seeded
 * Where a binding seeds it, a table created starts with the records its entity declares: each found by its key, and
 * counted.
 */
export const RecordsSeeded = scenario({
  owner: "trame",
  verifies: [SeedOfTheEntity],
  env: SeededTables,
  deps: { records: Records, book: Book, catalogued: Catalogued, checks: DataChecks, counts: Counts },
  body: ({ records, book, catalogued, checks, counts }) => async (check) => {
    const seed = book.seed ?? []
    const found = await Promise.all(seed.map((b) => records.find(book, b.title)))
    check(checks.seeded(), (await records.count(book)) === seed.length && found.every((f, i) => f?.title === seed[i]?.title))
    check(checks.seededWithNothing(), (await records.count(catalogued)) === counts.zero)
  },
})

/**
 * The library's scenarios keep what they write as a product would
 * Documents in a device's preferences kept in memory, records in an SQLite database in memory, its tables started with
 * what the entity declares, PostgreSQL's statements read through its dialect's port: the library's code runs against
 * real engines of storage, and leaves nothing behind.
 */
export const KeptAsAProductWould = adr({
  owner: "trame",
  context: "What a product keeps is migrated, read and checked by the library's code: a double that only remembers would prove nothing of SQL, of a migration or of a seed.",
  consequences: "SQLite runs in the scenarios' process; PostgreSQL is only read, its statements compared with what its dialect must write, since no database answers in a build.",
  rejected: {
    "A store that remembers in a map": "it would accept what SQL refuses, and migrate nothing",
    "A PostgreSQL server for the scenarios": "a process to start and a port to open at each build of every project that imports the library",
  },
  serves: [DataDescribedOnce],
  appliedBy: [InMemory, SqliteForScenarios, SeededForScenarios, PostgresForScenarios],
})

/**
 * Each caller kept to their own records
 * Within a reader's scope, a loan of someone else's is found by nothing, counted out, left unchanged, and refused when
 * written for them; a reader's own is found, counted, changed, but never given to someone else. Within a scope that
 * reaches every owner's, and outside any scope, every loan is there (data 0.7.0).
 */
export const RecordsKeptToTheirOwner = scenario({
  owner: "trame",
  verifies: [RecordsInSql, SqliteTables, CallerInMemory],
  env: Test,
  deps: { records: Records, scope: TheCaller, loans: Loan, given: DataGiven, checks: DataChecks, counts: Counts },
  body: ({ records, scope, loans, given, checks, counts }) => async (check) => {
    const { reader, other, mine, theirs, another } = given.loans
    await records.insert(loans, { book: theirs, reader: other })
    const as = (everyOwner: boolean) => ({ caller: { person: reader, roles: [] }, everyOwner })
    const seen = await scope.within(as(false), async () => {
      await records.insert(loans, { book: mine, reader })
      const refused = await records.insert(loans, { book: another, reader: other }).then(() => false, () => true)
      await records.update(loans, theirs, { reader })
      const given = await records.update(loans, mine, { reader: other }).then(() => false, () => true)
      await records.remove(loans, theirs)
      const listed = [...await records.where(loans, { reader: other }), ...await records.where(loans, { reader })]
      return {
        own: await records.find(loans, mine), others: await records.find(loans, theirs), count: await records.count(loans), refused, given,
        listed: listed.map((l) => l.book),
      }
    })
    check(checks.ownRecordsOnly(), seen.own?.reader === reader && seen.others === undefined && seen.count === counts.one && seen.refused && seen.given &&
      JSON.stringify(seen.listed) === JSON.stringify([mine]))
    const everyOwner = await scope.within(as(true), async () => ({ others: await records.find(loans, theirs), count: await records.count(loans) }))
    const outside = await records.find(loans, theirs)
    check(checks.everyOwnersRecords(), everyOwner.others?.reader === other && outside?.reader === other && everyOwner.count === (await records.count(loans)))
    const nobody = await scope.within({ caller: { roles: [] }, everyOwner: false }, async () => ({ found: await records.find(loans, mine), count: await records.count(loans) }))
    check(checks.callerWithoutIdentity(), nobody.found === undefined && nobody.count === counts.zero)
    const anyone = { ...loans, ownedBy: {} } as unknown as typeof loans
    const changed = await scope.within(as(false), async () => {
      await records.update(loans, mine, { reader })
      const kept = await records.find(loans, mine)
      await records.remove(loans, mine)
      return { kept, gone: (await records.find(loans, mine)) === undefined, anyones: await records.find(anyone, theirs) }
    })
    check(checks.ownChanged(), changed.kept?.reader === reader && changed.gone)
    check(checks.ownedByNothing(), changed.anyones?.reader === other)
  },
})

/**
 * Records read by their fields, and removed
 * Books inserted on two shelves: those of one shelf are read together, by the field that holds it; one removed is found
 * by nothing, and the shelf holds one less (data 0.8.0).
 */
export const RecordsReadByFields = scenario({
  owner: "trame",
  verifies: [RecordsInSql, SqliteTables],
  env: Test,
  deps: { records: Records, books: Book, given: DataGiven, checks: DataChecks, counts: Counts },
  body: ({ records, books, given, checks, counts }) => async (check) => {
    const { reading, read } = given.shelved
    for (const title of reading) await records.insert(books, { title, pages: given.book.pages, shelf: given.book.shelf })
    await records.insert(books, { title: read, pages: given.book.pages, shelf: given.table.other.shelf })
    const onTheShelf = (await records.where(books, { shelf: given.book.shelf })).map((b) => b.title)
    check(checks.readByFields(), reading.every((t) => onTheShelf.includes(t)) && !onTheShelf.includes(read))
    const [removed] = reading
    await records.remove(books, removed)
    const left = await records.where(books, { shelf: given.book.shelf })
    check(checks.removed(), (await records.find(books, removed)) === undefined && left.length === onTheShelf.length - counts.one)
  },
})

/**
 * Every kind of field
 * A value with a field of each kind keeps its description, and is refused by each when it does not; a field described
 * badly keeps nothing; preferences that hold no document are nothing; a version that adds and fills is migrated; a
 * record of every kind is kept as it was, and one written wrong is found by nothing; a table made before versions were
 * kept is read as the first version, and one of a version nothing migrates from is not made ready (data 0.9.0).
 */
export const EveryKindKept = scenario({
  owner: "trame",
  verifies: [Conforms, Migrate, DocumentsInPreferences, RecordsInSql, SqliteTables],
  env: Test,
  deps: {
    conforms: Conforms, documents: Documents, preferences: PreferencesStore, form: DocumentForm, records: Records, database: SqlDatabase,
    dialect: TableDialect, versions: VersionsTable, catalogued: Catalogued, book: Book, given: DataGiven, checks: DataChecks, counts: Counts,
  },
  body: ({ conforms, documents, preferences, form, records, database, dialect, versions, catalogued, book, given, checks, counts }) => async (check) => {
    const sorted = (v: unknown) => JSON.stringify(Object.entries(v ?? {}).sort(([a], [b]) => a.localeCompare(b)))
    const same = (a: unknown, b: unknown) => sorted(a) === sorted(b)
    const { entry, hidden, wrong, badly } = given.catalogued
    check(checks.everyKindConforms(), conforms(catalogued, entry))
    check(checks.everyKindRefused(), wrong.every((w) => !conforms(catalogued, w)) && !conforms(book, { ...given.book, shelf: given.book.pages }))
    const described = (field: string, stored: object) => ({ ...book, fields: { [field]: stored } }) as unknown as Model
    check(checks.describedBadly(), !conforms(described(badly.word, { type: book.types.word }), { [badly.word]: given.book.shelf }) &&
      !conforms(described(badly.list, { type: book.types.list }), { [badly.list]: [] }) &&
      !conforms(described(badly.unknown, { type: badly.unknown }), { [badly.unknown]: given.book.title }))
    const { kept, values: notValues } = given.preferences
    const unread = [
      ...kept.map((k) => (preferences.set(book.name, k), documents.read(book))),
      ...notValues.map((v) => (preferences.set(book.name, JSON.stringify({ [form.version]: book.version, [form.value]: v })), documents.read(book))),
    ]
    check(checks.documentsUnread(), unread.every((u) => u === undefined))
    const { filled } = given
    const adding = { ...book, migrations: [{ from: filled.version, steps: filled.steps }] } as unknown as typeof book
    preferences.set(book.name, JSON.stringify({ [form.version]: filled.version, [form.value]: filled.value }))
    check(checks.migratedFilled(), same(documents.read(adding), filled.result))
    // What a book catalogued refers to is there first: SQLite holds a reference to its table.
    await records.insert(book, given.book)
    await records.insert(book, { ...given.book, title: hidden })
    await records.insert(catalogued, entry)
    await records.insert(catalogued, { ...entry, book: hidden, shown: false })
    const found = await records.find(catalogued, entry.book)
    const notShown = await records.find(catalogued, hidden)
    check(checks.everyKindKept(), same(found, entry) && notShown?.shown === false && JSON.stringify(notShown.tags) === JSON.stringify(entry.tags))
    const wronglyKept = given.loans.another
    await records.insert(book, { ...given.book, title: wronglyKept, pages: entry } as never)
    check(checks.writtenWrong(), (await records.find(book, wronglyKept)) === undefined &&
      !(await records.where(book, { shelf: given.book.shelf })).some((b) => b.title === wronglyKept))
    const asText = { ...catalogued, fields: { ...catalogued.fields, book: { type: catalogued.types.text } } } as unknown as typeof catalogued
    const keyless = { ...book, key: undefined } as unknown as typeof book
    const before = { ...book, name: given.tables.before } as typeof book
    await database.write(dialect.create(before))
    await records.prepare(before)
    const [kept0] = await database.read<Record<string, unknown>>(dialect.versions.read(), before.name)
    check(checks.tableBeforeVersions(), kept0 === undefined && (await records.count(before)) === counts.zero &&
      dialect.addColumn(catalogued, catalogued.names.book) !== dialect.addColumn(asText, catalogued.names.book) && dialect.find(keyless) !== dialect.find(book))
    const unknown = { ...book, name: given.tables.unknown } as typeof book
    await database.write(dialect.versions.write(), unknown.name, given.tables.version)
    check(checks.versionUnknown(), await records.prepare(unknown).then(() => false, () => true) && versions.name !== unknown.name)
  },
})
