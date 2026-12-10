/** Reservations · Infrastructure */

import { code, type Quantity } from "#trame/kernel"
import { decision } from "#trame/kinds/decision"
import { environment } from "#trame/kinds/environment"
import { implementation } from "#trame/kinds/implementation"
import { fn } from "#trame/kinds/function"
import { binding } from "#trame/kinds/binding"
import { ReservationReading, Cancellations, Payment, PaymentLog, Clock, HttpExposure, HttpPort, type StoredReservation, type RefundRecord } from "./architecture"
import { KeptReservation, KeptRefund } from "./data"
import { Http, MediaTypes, Uri } from "#std/web"
import { TheClock, MachineClock } from "#std/running"
import { Time, h } from "#std/measures"
import { ValueTypes } from "#std/algebra"
import { CallerOfTheRequest, CallerInMemory } from "#std/access"
import { AccountsAsRecords, BySession, ScryptPasswords, RandomTokens, SessionSettings } from "#access/accounts"
import { AdmittedByRoles } from "#access/admission"
import { DenyOverrides } from "#access/combining"
import { RelationsHere } from "#access/relations"
import { OurModel, LimitOfAnAgent } from "./rules"
import { RouteSyntax, PaymentProviderApi } from "./standards"
import { ApiMessages } from "./messages"
import { Adapter, Strategy, Repository, AbstractFactory, Plugin } from "#std/patterns"
import { Records, RecordsInSql, SqlDatabase, SqliteTables, PostgresTables, SqliteInMemory, StartEmpty, SeedOfTheEntity } from "#data/records"
import { Sqlite } from "#data/sql"

/**
 * Test
 * Where the scenarios run: a database in memory, a fixed time, a simulated payment provider. The build evaluates there
 * too: the criteria, and the way the service judges its graph.
 */
export const Test = environment({ owner: "karim", evaluates: true })

/**
 * Local
 * A developer's machine: a database in a file, a simulated payment provider.
 */
export const Local = environment({ owner: "karim" })

/**
 * Production
 */
export const Production = environment({ owner: "karim" })

// Values --------------------------------------------------------------------

/**
 * Test instant
 * The time the scenarios see.
 */
export const TestInstant = decision<string>({ owner: "karim", value: "2026-10-20T10:00:00.000Z" })

/**
 * Local database file
 */
export const LocalDatabasePath = decision<string>({ owner: "karim", value: ".data/reservations.db" })

/**
 * Production database name
 */
export const DatabaseName = decision<string>({ owner: "karim", value: "reservations" })

/**
 * Production database size
 */
export const DatabaseSize = decision<{ cpu: number; memory_gb: number }>({ owner: "karim", value: { cpu: 2, memory_gb: 4 } })

/**
 * Production database address
 * Where the service finds the database: the name of the database stands for each %s (as Terraform's format writes it),
 * on the provider's internal network, on Postgres's port.
 */
export const DatabaseAddress = decision<string>({ owner: "karim", value: "postgres://%s.internal:5432/%s" })

/**
 * Backup retention
 * In days.
 */
export const BackupRetention = decision<number>({ owner: "karim", value: 7, range: [7, 35] })

/**
 * How long a session lasts
 * From the moment a driver signs in: a working day, then they sign in again.
 */
export const SessionLength = decision<Quantity<typeof Time>>({
  owner: "karim",
  value: h(8),
  rejected: { "A week": "a token stolen from a shared laptop would open a driver's reservations for days" },
})

/**
 * Payment provider address
 */
export const ProviderUrl = decision<string>({ owner: "karim", value: "https://payments.example.com/v1" })

/**
 * Status of a cancelled reservation
 * As the reservations table stores it.
 */
export const CancelledStatus = decision<StoredReservation["status"]>({ owner: "karim", value: "cancelled" })

/**
 * References of the simulated provider
 * What the simulated provider answers for a refund: this prefix, then the number of the call.
 */
export const SimulatedReference = decision<string>({ owner: "karim", value: "simulated-" })

/**
 * End of a response
 * A JSON response ends with a line feed: a terminal shows what follows on its own line.
 */
export const ResponseEnding = decision<string>({ owner: "karim", value: "\n" })

// Code ----------------------------------------------------------------------

/**
 * Local SQLite database
 * In a file on the developer's machine, created on the first start.
 */
export const FileDatabase = implementation({
  owner: "karim",
  implements: [SqlDatabase],
  deps: { path: LocalDatabasePath, sqlite: Sqlite },
  body: code.file("./code/sqlite-file.ts"),
})

/**
 * Production Postgres database
 * Provisioned by Terraform.
 */
export const PostgresDatabase = implementation({
  owner: "karim",
  implements: [SqlDatabase],
  deps: { messages: ApiMessages },
  body: code.file("./code/postgres-database.ts"),
  variables: { name: DatabaseName, size: DatabaseSize, backup_retention_days: BackupRetention, address: DatabaseAddress },
  provision: code.file("./infra/postgres-database", "hcl"),
})

/**
 * Reservations as records
 * A reservation is found by its identifier among the records of its entity.
 */
export const ReservationRecords = fn({
  owner: "karim",
  implements: [ReservationReading],
  deps: { records: Records, reservations: KeptReservation },
  body: ({ records, reservations }) => ({ find: (id: string): Promise<StoredReservation | undefined> => records.find(reservations, id) }),
})

/**
 * Cancellations as records
 * The refund of a reservation is a record of its own; recording it cancels the reservation in the same transaction.
 */
export const CancellationRecords = fn({
  owner: "karim",
  implements: [Cancellations],
  deps: { records: Records, reservations: KeptReservation, refunds: KeptRefund, cancelled: CancelledStatus },
  body: ({ records, reservations, refunds, cancelled }) => ({
    refundFor: (reservation: string): Promise<RefundRecord | undefined> => records.find(refunds, reservation),
    async record(r: RefundRecord) {
      await records.transaction(async () => {
        await records.insert(refunds, r)
        await records.update(reservations, r.reservation, { status: cancelled })
      })
    },
  }),
})

/**
 * System clock
 */
export const SystemClock = implementation({
  owner: "karim",
  implements: [Clock],
  body: () => ({ now: () => new Date() }),
})

/**
 * Stopped clock
 * Always the test instant.
 */
export const StoppedClock = fn({
  owner: "karim",
  implements: [Clock, TheClock],
  deps: { instant: TestInstant },
  body: ({ instant }) => ({ now: () => new Date(instant) }),
})

/**
 * The service's sessions
 * As long as the service decided.
 */
export const OurSessions = fn({
  owner: "karim",
  implements: [SessionSettings],
  deps: { lasts: SessionLength },
  body: ({ lasts }) => ({ lasts }),
})

/**
 * Simulated payment provider
 * Keeps every call in memory. A key seen before returns the same reference, without a new call.
 */
export const SimulatedPayment = fn({
  owner: "karim",
  implements: [Payment, PaymentLog],
  deps: { prefix: SimulatedReference },
  body: ({ prefix }) => {
    const calls: { key: string; amount: number }[] = []
    const references = new Map<string, string>()
    return {
      async refund(key: string, amount: number) {
        if (!references.has(key)) {
          calls.push({ key, amount })
          references.set(key, prefix + String(calls.length))
        }
        return { reference: references.get(key)! }
      },
      calls: () => [...calls],
    }
  },
})

/**
 * Real payment provider
 * Over HTTPS, with the idempotency key in a header.
 */
export const HttpPayment = implementation({
  owner: "karim",
  implements: [Payment],
  deps: { url: ProviderUrl, api: PaymentProviderApi, http: Http, mediaTypes: MediaTypes, uri: Uri, messages: ApiMessages },
  body: code.file("./code/http-payment.ts"),
})

/**
 * Node HTTP server
 */
export const NodeServer = implementation({
  owner: "karim",
  implements: [HttpExposure],
  deps: { port: HttpPort, http: Http, mediaTypes: MediaTypes, uri: Uri, routes: RouteSyntax, ending: ResponseEnding, messages: ApiMessages, values: ValueTypes },
  body: code.file("./code/node-server.ts"),
})

// Technical choices ---------------------------------------------------------------------

/**
 * A SQLite database in memory for the scenarios
 * The database and its dialect, chosen together.
 */
export const ScenarioDatabase = binding({
  owner: "karim",
  chooses: [SqliteInMemory, SqliteTables],
  environments: [Test],
  follows: [AbstractFactory],
  context: "Every scenario starts from the initial reservations and leaves nothing behind.",
  rejected: { "A shared file": "a scenario would see what the previous one wrote" },
})

/**
 * A SQLite file on the developer's machine
 * The database and its dialect, chosen together.
 */
export const LocalDatabase = binding({
  owner: "karim",
  chooses: [FileDatabase, SqliteTables],
  environments: [Local],
  follows: [AbstractFactory],
  context: "A developer runs the service without installing a database server; the reservations survive a restart.",
  rejected: { "Postgres in a container": "one more thing to install and start for a prototype" },
})

/**
 * Postgres in production
 * The database and its dialect, chosen together.
 */
export const ProductionDatabase = binding({
  owner: "karim",
  chooses: [PostgresDatabase, PostgresTables],
  environments: [Production],
  follows: [AbstractFactory],
  context: "Several instances of the service write at once, and the provider keeps the backups.",
  consequences: "Provisioned by Terraform with the graph's values; its statements come from PostgreSQL's dialect, which cannot be mixed with SQLite's. The prototype ships no Postgres driver yet.",
  rejected: { "SQLite in production": "one writer at a time, and the backups would be ours" },
})

/**
 * What the service keeps, as tables
 * Each entity the service keeps is a table, made ready by a deployment, migrated from the version the previous one
 * kept and read back checked, by the library of data, whichever database answers.
 */
export const KeptAsTables = binding({
  owner: "karim",
  chooses: [RecordsInSql],
  environments: [Test, Local, Production],
  follows: [Strategy],
  context: "A reservation is a row, and refunds are many: a database of SQL keeps them, and finds one by its key.",
  consequences: "No statement is written by hand: the dialect writes them from the entities, and a change of an entity is a migration its owner decides in the graph.",
  rejected: { "A document per reservation": "a reservation is found by its key among many, and two writes are kept together" },
})

/**
 * The first reservations outside production
 */
export const FirstReservationsOutsideProduction = binding({
  owner: "karim",
  chooses: [SeedOfTheEntity],
  environments: [Test, Local],
  follows: [Strategy],
  context: "A scenario and a developer need reservations to read and cancel, and the service makes none: a table starts with the ones its entity declares.",
})

/**
 * Nothing to start with in production
 */
export const EmptyInProduction = binding({
  owner: "karim",
  chooses: [StartEmpty],
  environments: [Production],
  follows: [Strategy],
  context: "In production, the reservations are the drivers': a table starts empty.",
})

/**
 * Reservations and cancellations as repositories over the records
 */
export const RecordRepositories = binding({
  owner: "karim",
  chooses: [ReservationRecords, CancellationRecords],
  environments: [Test, Local, Production],
  follows: [Repository],
  context: "Reading a reservation and cancelling one ask for the domain's records, never for SQL: the repositories ask the records of the entities, whichever database keeps them.",
  consequences: "The repositories hold no driver and write no SQL: they name the entities, and the records find, insert and update them. Changing the database changes its choice (the driver and the dialect together), not them.",
  rejected: { "Statements in the entry points": "the cancellation would know the tables and the dialect" },
})

/**
 * A simulated payment provider outside production
 */
export const SimulatedProvider = binding({
  owner: "karim",
  chooses: [SimulatedPayment],
  environments: [Test, Local],
  follows: [Strategy],
  context: "Refunds must be tried without money moving, and a scenario reads the calls that were made.",
  rejected: { "The provider's sandbox": "a network call in every scenario, and an account to keep" },
})

/**
 * The provider's API in production
 */
export const ProviderApi = binding({
  owner: "karim",
  chooses: [HttpPayment],
  environments: [Production],
  follows: [Adapter],
  context: "Refunds go through the payment provider, over HTTPS, with an idempotency key.",
})

/**
 * Node's HTTP server
 */
export const HttpServerChoice = binding({
  owner: "karim",
  chooses: [NodeServer],
  environments: [Test, Local, Production],
  follows: [Adapter],
  context: "The API is a handful of routes: Node's server is enough, and the scenarios call it as clients would.",
  rejected: { "A web framework": "a dependency for routing that the route syntax already declares" },
})

/**
 * A stopped clock in the scenarios
 */
export const ScenarioClock = binding({
  owner: "karim",
  chooses: [StoppedClock],
  environments: [Test],
  follows: [Strategy],
  context: "The cancellation fee depends on the time left before the start: a scenario needs the same instant every time.",
})

/**
 * The system clock elsewhere
 */
export const RealClock = binding({
  owner: "karim",
  chooses: [SystemClock],
  environments: [Local, Production],
  follows: [Adapter],
  context: "Outside the scenarios, the fee is computed at the real instant.",
})

/**
 * Drivers sign in with an account the service keeps
 * The accounts, sessions and roles as the service's records, the admission before each body for drivers and support.
 */
export const SignedInWithAccounts = binding({
  owner: "karim",
  chooses: [AccountsAsRecords, BySession, AdmittedByRoles, OurSessions],
  environments: [Test, Local, Production],
  follows: [Strategy],
  context: "A driver reads and cancels their own reservations: the service must know who calls, and has no provider of identities to trust yet.",
  consequences: "A driver signs up with a password, signs in, and gives the token of their session with each request; support's agents hold a role the operators grant.",
  rejected: { "A provider (OpenID Connect)": "none chosen yet for a prototype: libs/access offers it, a choice away" },
})

/**
 * Passwords hashed and tokens drawn by Node
 * Node's scrypt and random source, everywhere: the scenarios hash for real.
 */
export const HashedByNode = binding({
  owner: "karim",
  chooses: [ScryptPasswords, RandomTokens],
  environments: [Test, Local, Production],
  follows: [Adapter],
  context: "A double of the hashing would agree with the scenarios whatever Node does.",
})

/**
 * The caller of each request, kept by Node
 * Where the service runs, each request's caller is kept for its body and what it reaches (Node's asynchronous context).
 */
export const CallerOfEachRequest = binding({
  owner: "karim",
  chooses: [CallerOfTheRequest],
  environments: [Local, Production],
  follows: [Adapter],
  context: "Two requests answered at once each keep their own caller, down to the records.",
})

/**
 * The caller kept in memory in the scenarios
 */
export const ScenarioCaller = binding({
  owner: "karim",
  chooses: [CallerInMemory],
  environments: [Test],
  follows: [Strategy],
  context: "A scenario runs one request at a time: the caller is kept in memory.",
})

/**
 * Sessions end by the machine's clock in production
 * On a laptop, the commands the service takes bring the machine's clock already.
 */
export const SessionsByTheMachine = binding({
  owner: "karim",
  chooses: [MachineClock],
  environments: [Production],
  follows: [Adapter],
  context: "A session ends at an instant: the machine's clock says when.",
})

/**
 * Who calls carries their limit
 * An agent's limit, kept by the service, is an attribute of who calls wherever the service runs (C7, the end).
 */
export const AttributesOfOurPeople = binding({
  owner: "karim",
  chooses: [LimitOfAnAgent],
  environments: [Test, Local, Production],
  follows: [Plugin],
})

/**
 * The rules combine as deny-overrides, on relations kept here
 * A rule that denies wins over one that permits; relations are checked on the service's records, in its model.
 */
export const RulesOfTheService = binding({
  owner: "karim",
  chooses: [DenyOverrides, RelationsHere, OurModel],
  environments: [Test, Local, Production],
  follows: [Strategy],
  context: "Support may cancel a reservation not started, unless it is on an ultra charger: a rule that forbids must win over one that allows, whatever their order.",
  rejected: {
    "Permit overrides": "an exception that forbids would be lost as soon as any rule allows",
    "First applicable": "the order of the guards would decide, and a guard added first would undo the others",
    "A server of OpenFGA": "a service to run for a handful of stations, whose links fit in the service's database",
  },
})
