/** Reservations · Scenarios */

import { Time } from "#std/measures"
import { decision } from "#trame/kinds/decision"
import { scenario } from "#trame/kinds/scenario"
import { FreeCancellationPeriod, Refund } from "./cancellation"
import { PaymentLog } from "./architecture"
import { Test, TestInstant, ReservationRecords, CancellationRecords, SimulatedPayment, StoppedClock, CancelledStatus } from "./infra"
import { KeptReservation, KeptRefund } from "./data"
import { Commands } from "#judgment/effects"
import { ExitStatus } from "#std/system"
import { Counts } from "#std/algebra"
import { Records, RecordsInSql, SqlDatabase, TableDialect, SqliteInMemory, SqliteTables, SeedOfTheEntity } from "#data/records"
import { Conforms } from "#data/documents"
import { ReadReservation, CancelReservation, FreeCancellationEnd, LeadTime } from "./api"
import { PrepareStorage } from "./sdlc"
import { Http } from "#std/web"
import { ScenarioChecks, AccessChecks } from "./messages"
import { ReadAnyReservation, SignUp, SignIn } from "./api"
import { GrantRole } from "./sdlc"
import { Drivers, SupportAgents } from "./access"
import { CallerAdmission, AdmittedByRoles } from "#access/admission"
import { AccountsAsRecords, BySession, ScryptPasswords, RandomTokens } from "#access/accounts"
import { BearerToken } from "#access/identification"
import { CallerInMemory } from "#std/access"
import { OurSessions } from "./infra"

/**
 * Unknown reservation
 * An identifier that no reservation has.
 */
export const UnknownReservation = decision<string>({ owner: "karim", value: "R404" })

/**
 * The scenarios' accounts
 * The password the drivers sign up with, a wrong one, and the role an operator grants.
 */
export const ScenarioAccounts = decision<{ password: string; wrong: string; role: string }>({
  owner: "karim",
  value: { password: "a long sentence nobody guesses", wrong: "a short guess", role: "support" },
})

/**
 * Read a reservation
 * A reservation is read from the database, its table made with the first reservations, with the end of its free
 * cancellation; an unknown one is not found.
 */
export const ReadScenario = scenario({
  owner: "karim",
  verifies: [ReadReservation, FreeCancellationEnd, ReservationRecords, SeedOfTheEntity, RecordsInSql, SqliteTables, SqliteInMemory, Conforms],
  env: Test,
  deps: { read: ReadReservation, kept: KeptReservation, freePeriod: FreeCancellationPeriod, unknown: UnknownReservation, http: Http, time: Time, says: ScenarioChecks },
  body: ({ read, kept, freePeriod, unknown, http, time, says }) => async (check) => {
    const [r1] = kept.seed ?? []
    const response = await read({ params: { id: r1.id } })
    const body = response.body as { id: string; freeUntil: string }
    check(says.existingReturned(), response.status === http.ok && body.id === r1.id)
    check(says.withFreeUntil(), body.freeUntil === new Date(Date.parse(r1.start) - time.in.millisecond(freePeriod[r1.charger])).toISOString())
    check(says.unknownIs404(), (await read({ params: { id: unknown } })).status === http.notFound)
  },
})

/**
 * Cancelling twice refunds only once
 * The first cancellation refunds by the rule, for the lead time to the start at the stopped instant; the second answers
 * the same refund, kept with the cancellations; the provider (simulated) is called once.
 */
export const RepeatedCancellationScenario = scenario({
  owner: "karim",
  verifies: [CancelReservation, LeadTime, CancellationRecords, SimulatedPayment, StoppedClock],
  env: Test,
  deps: { cancel: CancelReservation, log: PaymentLog, refund: Refund, kept: KeptReservation, instant: TestInstant, http: Http, time: Time, says: ScenarioChecks },
  body: ({ cancel, log, refund, kept, instant, http, time, says }) => async (check) => {
    const [r1] = kept.seed ?? []
    const leadTime = time.millisecond(Date.parse(r1.start) - Date.parse(instant))
    const first = await cancel({ params: { id: r1.id } })
    const second = await cancel({ params: { id: r1.id } })
    const a = first.body as { amount: number; reference: string }
    const b = second.body as { amount: number; reference: string }
    check(says.firstRefundsByRule(), first.status === http.ok && a.amount === refund(r1, leadTime))
    check(says.secondSameRefund(), second.status === http.ok && b.reference === a.reference)
    const [call, ...others] = log.calls()
    check(says.providerCalledOnce(), !!call && !others.length)
  },
})

/**
 * Every reservation is refunded according to the rule
 */
export const ComplianceScenario = scenario({
  owner: "lea",
  verifies: [CancelReservation, Refund],
  env: Test,
  deps: { cancel: CancelReservation, refund: Refund, kept: KeptReservation, instant: TestInstant, time: Time, says: ScenarioChecks },
  body: ({ cancel, refund, kept, instant, time, says }) => async (check) => {
    for (const r of kept.seed ?? []) {
      const leadTime = time.millisecond(Date.parse(r.start) - Date.parse(instant))
      const refunded = (await cancel({ params: { id: r.id } })).body as { amount: number }
      check(says.refundedByRule(r.id, r.charger, leadTime, refunded.amount), refunded.amount === refund(r, leadTime))
    }
  },
})

/**
 * A read never writes
 * A statement that writes, passed off as a read (made a read by the command maker itself, as nothing else can), goes to
 * the database, which reads it on a connection that refuses to change anything: the database refuses it, and the
 * reservation it would have cancelled is as it was.
 */
export const ReadsNeverWrite = scenario({
  owner: "karim",
  verifies: [SqliteInMemory],
  env: Test,
  deps: {
    database: SqlDatabase, commands: Commands, dialect: TableDialect, records: Records, reservations: KeptReservation, cancelled: CancelledStatus,
    says: ScenarioChecks,
  },
  body: ({ database, commands, dialect, records, reservations, cancelled, says }) => async (check) => {
    const [r1] = reservations.seed ?? []
    await records.prepare(reservations)
    const disguised = commands.read(dialect.update(reservations, [reservations.names.status]))
    const refused = await database.read(disguised, cancelled, r1.id).then(() => false, () => true)
    const found = await records.find(reservations, r1.id)
    check(says.disguisedWriteRefused(), refused && found?.status !== cancelled)
  },
})

/**
 * The storage is prepared
 * What a deployment runs before the service starts: the table of each entity made ready, the reservations with the first
 * ones, the refunds empty.
 */
export const StoragePrepared = scenario({
  owner: "karim",
  verifies: [PrepareStorage],
  env: Test,
  deps: {
    prepare: PrepareStorage, records: Records, reservations: KeptReservation, refunds: KeptRefund, exit: ExitStatus,
    counts: Counts, says: ScenarioChecks,
  },
  body: ({ prepare, records, reservations, refunds, exit, counts, says }) => async (check) => {
    const done = await prepare({ params: {} })
    const counted = [await records.count(reservations), await records.count(refunds)]
    check(says.storagePrepared(), done.status === exit.success && counted.join() === [(reservations.seed ?? []).length, counts.zero].join())
  },
})

/**
 * Who signs in, and what they may read
 * Two drivers sign up (the second account of one of them refused) and sign in (a wrong password refused); before the
 * body, the program refuses a request without a token (401), lets a driver read their own reservation and nobody
 * else's (404), refuses support's reading to someone without the role (403); once an operator grants it, the agent reads
 * any driver's reservation.
 */
export const SignedInDrivers = scenario({
  owner: "karim",
  verifies: [
    SignUp, SignIn, ReadAnyReservation, GrantRole, AccountsAsRecords, BySession, BearerToken, ScryptPasswords, RandomTokens, AdmittedByRoles, CallerInMemory,
    OurSessions,
  ],
  env: Test,
  deps: {
    signUp: SignUp, signIn: SignIn, read: ReadReservation, readAny: ReadAnyReservation, grant: GrantRole, admission: CallerAdmission, drivers: Drivers,
    support: SupportAgents, kept: KeptReservation, given: ScenarioAccounts, http: Http, says: AccessChecks,
  },
  body: ({ signUp, signIn, read, readAny, grant, admission, drivers, support, kept, given, http, says }) => async (check) => {
    const [r1, r2] = kept.seed ?? []
    const { password, wrong, role } = given
    const credentials = (person: string, typed: string) => ({ params: {}, body: { person, password: typed } })
    const created = await signUp(credentials(r1.driver, password))
    const again = await signUp(credentials(r1.driver, wrong))
    await signUp(credentials(r2.driver, password))
    check(says.signedUpOnce(), created.status === http.created && again.status === http.conflict)
    const refused = await signIn(credentials(r1.driver, wrong))
    const opened = await signIn(credentials(r1.driver, password))
    const { token } = opened.body as { token: string }
    check(says.signInWithPassword(), refused.status === http.unauthorized && opened.status === http.ok && !!token)
    const bearing = (t: string, id: string) => ({ params: { id }, headers: { [http.authorization]: http.bearer + t } })
    check(says.nobodyRefused(), (await admission.admit({ params: { id: r1.id } }, drivers, read)).status === http.unauthorized)
    const own = await admission.admit(bearing(token, r1.id), drivers, read)
    const others = await admission.admit(bearing(token, r2.id), drivers, read)
    check(says.ownReservationRead(), own.status === http.ok && others.status === http.notFound)
    check(says.supportNeedsTheRole(), (await admission.admit(bearing(token, r2.id), support, readAny)).status === http.forbidden)
    await grant({ params: {}, body: { args: [], arguments: { person: r1.driver, role } } })
    const agent = await admission.admit(bearing(token, r2.id), support, readAny)
    check(says.supportReadsAny(), agent.status === http.ok && (agent.body as { driver: string }).driver === r2.driver)
  },
})
