/** Reservations · Scenarios */

import { Time } from "#std/measures"
import { decision } from "#trame/kinds/decision"
import { scenario, decides } from "#trame/kinds/scenario"
import { FreeCancellationPeriod, Refund } from "./cancellation"
import { PaymentLog, Payment } from "./architecture"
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
import { ScenarioChecks, AccessChecks, RuleChecks, AdministrationChecks, RefusalChecks } from "./messages"
import { ReadAnyReservation, SignUp, SignIn, ReadStationReservation, CancelForADriver, GrantByAnAdministrator, ChangePassword } from "./api"
import { ManagerOfItsStation, NotStartedYet, OnAnUltraCharger, OurModel, AboveTheirLimit, LimitOfAnAgent } from "./rules"
import { RelationsHere } from "#access/relations"
import { DenyOverrides } from "#access/combining"
import { GuardEffect } from "#trame/kernel"
import { GrantRole, Relate, SetLimit, PrepareRoot, FirstAdministrator, OurRoot } from "./sdlc"
import { Drivers, SupportAgents, StationManagers, Administrators, PeopleSignedIn } from "./access"
import { CallerAdmission, AdmittedByRoles } from "#access/admission"
import { SubjectAttributes } from "#access/attributes"
import { AccountsAsRecords, BySession, ScryptPasswords, ScryptCost, RandomTokens, RootAccount, SecretsKept, SecretsInMemory } from "#access/accounts"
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
  deps: {
    cancel: CancelReservation, log: PaymentLog, payment: Payment, refund: Refund, kept: KeptReservation, instant: TestInstant, unknown: UnknownReservation,
    http: Http, time: Time, counts: Counts, says: ScenarioChecks, refused: RefusalChecks,
  },
  body: ({ cancel, log, payment, refund, kept, instant, unknown, http, time, counts, says, refused }) => async (check) => {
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
    check(refused.cancelUnknown(), (await cancel({ params: { id: unknown } })).status === http.notFound)
    const before = log.calls().length
    const once = await payment.refund(r1.id, a.amount)
    const twice = await payment.refund(r1.id, a.amount)
    check(refused.paymentKeySeen(), once.reference === twice.reference && log.calls().length === counts.next(before))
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
  given: [decides(ScryptCost, 1024)],
  deps: {
    signUp: SignUp, signIn: SignIn, read: ReadReservation, readAny: ReadAnyReservation, grant: GrantRole, admission: CallerAdmission, drivers: Drivers,
    support: SupportAgents, kept: KeptReservation, given: ScenarioAccounts, http: Http, says: AccessChecks, refusals: RefusalChecks,
  },
  body: ({ signUp, signIn, read, readAny, grant, admission, drivers, support, kept, given, http, says, refusals }) => async (check) => {
    const [r1, r2] = kept.seed ?? []
    const { password, wrong, role } = given
    const credentials = (person: string, typed: string) => ({ params: {}, body: { person, password: typed } })
    const created = await signUp(credentials(r1.driver, password))
    const again = await signUp(credentials(r1.driver, wrong))
    await signUp(credentials(r2.driver, password))
    check(says.signedUpOnce(), created.status === http.created && again.status === http.conflict)
    check(refusals.signUpWithoutCredentials(), (await signUp({ params: {} })).status === http.badRequest)
    check(refusals.signInWithoutCredentials(), (await signIn({ params: {} })).status === http.unauthorized)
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

/**
 * The scenarios' relations
 * A station's manager and a support agent, as they sign up; the links the operators write: the manager's station, and
 * the station of two reservations.
 */
export const ScenarioRelations = decision<{ manager: string; agent: string; links: { object: string; relation: string; user: string }[] }>({
  owner: "karim",
  value: {
    manager: "carol",
    agent: "ada",
    links: [
      { object: "station:geneva", relation: "manager", user: "person:carol" },
      { object: "reservation:R1", relation: "station", user: "station:geneva" },
      { object: "reservation:R2", relation: "station", user: "station:lausanne" },
    ],
  },
})

/**
 * An agent's limit, in the scenarios
 * The most the agent of the scenarios may cancel for a driver, in francs (C7, the end).
 */
export const ScenarioLimit = decision<{ agent: number }>({ owner: "karim", value: { agent: 25 } })

/**
 * What guards a reservation
 * The operators relate a manager to their station and two reservations to theirs: the manager reads the one at their
 * station, not the other (403). An agent granted support, their limit set at 25 francs, cancels for a driver a
 * reservation not started yet, never one on an ultra charger nor one that costs more: the rule that denies wins, as
 * deny-overrides says (403).
 */
export const GuardedByRules = scenario({
  owner: "karim",
  verifies: [
    ReadStationReservation, CancelForADriver, ManagerOfItsStation, NotStartedYet, OnAnUltraCharger, AboveTheirLimit, LimitOfAnAgent, Relate, SetLimit,
    RelationsHere, DenyOverrides, OurModel,
  ],
  env: Test,
  given: [decides(ScryptCost, 1024)],
  deps: {
    signUp: SignUp, signIn: SignIn, grant: GrantRole, relate: Relate, admission: CallerAdmission, managers: StationManagers, support: SupportAgents,
    readAtStation: ReadStationReservation, cancelFor: CancelForADriver, managerOf: ManagerOfItsStation, notStarted: NotStartedYet, ultra: OnAnUltraCharger,
    above: AboveTheirLimit, setLimit: SetLimit, limit: ScenarioLimit, administration: AdministrationChecks, attributes: SubjectAttributes,
    kept: KeptReservation, accounts: ScenarioAccounts, given: ScenarioRelations, unknown: UnknownReservation, http: Http, exit: ExitStatus, counts: Counts,
    says: RuleChecks, refused: RefusalChecks,
  },
  body: (d) => async (check) => {
    const { http, says, given } = d
    const [r1, r2, r3] = d.kept.seed ?? []
    for (const { object, relation, user } of given.links) await d.relate({ params: {}, body: { args: [], arguments: { object, relation, user } } })
    const tokenOf = async (person: string) => {
      const credentials = { params: {}, body: { person, password: d.accounts.password } }
      await d.signUp(credentials)
      return ((await d.signIn(credentials)).body as { token: string }).token
    }
    const bearing = (t: string, id: string) => ({ params: { id }, headers: { [http.authorization]: http.bearer + t } })
    const manager = await tokenOf(given.manager)
    const station = [{ effect: GuardEffect.permit, rule: d.managerOf }]
    const atTheirs = await d.admission.admit(bearing(manager, r1.id), d.managers, d.readAtStation, station)
    const atAnother = await d.admission.admit(bearing(manager, r2.id), d.managers, d.readAtStation, station)
    check(says.managerReadsTheirStation(), atTheirs.status === http.ok && atAnother.status === http.forbidden)
    await d.grant({ params: {}, body: { args: [], arguments: { person: given.agent, role: d.accounts.role } } })
    const agent = await tokenOf(given.agent)
    const cancelling = [{ effect: GuardEffect.permit, rule: d.notStarted }, { effect: GuardEffect.deny, rule: d.ultra }, { effect: GuardEffect.deny, rule: d.above }]
    const withoutALimit = await d.admission.admit(bearing(agent, r1.id), d.support, d.cancelFor, cancelling)
    check(d.administration.noLimitNoCancel(), withoutALimit.status === http.forbidden)
    await d.setLimit({ params: {}, body: { args: [], arguments: { person: given.agent, amount: String(d.limit.agent) } } })
    const cancelled = await d.admission.admit(bearing(agent, r1.id), d.support, d.cancelFor, cancelling)
    check(says.supportCancelsBeforeTheStart(), cancelled.status === http.ok)
    const onUltra = await d.admission.admit(bearing(agent, r3.id), d.support, d.cancelFor, cancelling)
    check(says.neverAnUltraCharger(), onUltra.status === http.forbidden)
    const tooDear = await d.admission.admit(bearing(agent, r2.id), d.support, d.cancelFor, cancelling)
    check(d.administration.onlyUpToTheirLimit(), tooDear.status === http.forbidden)
    const nobodys = await d.admission.admit(bearing(agent, d.unknown), d.support, d.cancelFor, cancelling)
    check(d.refused.unknownNotStarted(), nobodys.status === http.forbidden)
    check(d.refused.cancelUnknown(), (await d.cancelFor({ params: { id: d.unknown } })).status === http.notFound)
    const anonymous = { roles: [] }
    const manages = await d.managerOf({ caller: anonymous, request: { params: { id: r1.id } } })
    const carried = await Promise.all(d.attributes.map((addOn) => addOn.of(anonymous)))
    check(d.refused.callerWithoutAPerson(), !manages && d.counts.any(carried) && carried.every((given) => d.counts.isEmpty(Object.keys(given))))
    const bare = { params: {}, body: { args: [] } }
    const lines = [await d.grant(bare), await d.relate(bare), await d.setLimit(bare)]
    check(d.refused.linesWithoutArguments(), lines.every((answered) => answered.status === d.exit.failure))
    const again = await d.setLimit({ params: {}, body: { args: [], arguments: { person: given.agent, amount: String(d.limit.agent) } } })
    check(d.refused.limitSetAgain(), again.status === d.exit.success)
  },
})

/**
 * The root account of the scenarios
 * Who an administrator grants a role, who tries to without being one, and the password the root account changes to.
 */
export const ScenarioRoot = decision<{ granted: string; driver: string; next: string }>({
  owner: "karim",
  value: { granted: "dan", driver: "erin", next: "the root account's own sentence" },
})

/**
 * Administered through the API
 * Deployed without its secret, the service makes no root account; given it, the root account is made and signs in
 * with it, grants a person a role through the API (a driver cannot, 403), changes its password and signs in with the
 * new one only; deployed again, it is found ready.
 */
export const AdministeredThroughTheApi = scenario({
  owner: "karim",
  verifies: [PrepareRoot, OurRoot, RootAccount, SecretsInMemory, GrantByAnAdministrator, ChangePassword],
  env: Test,
  given: [decides(ScryptCost, 1024)],
  deps: {
    prepare: PrepareRoot, secrets: SecretsKept, first: FirstAdministrator, sample: ScenarioRoot, accounts: ScenarioAccounts, signUp: SignUp, signIn: SignIn,
    grant: GrantByAnAdministrator, change: ChangePassword, admission: CallerAdmission, administrators: Administrators, signedIn: PeopleSignedIn,
    exit: ExitStatus, http: Http, says: AdministrationChecks, refused: RefusalChecks,
  },
  body: (d) => async (check) => {
    const { http, says, first, sample, exit } = d
    const deployed = async () => (await d.prepare({ params: {}, body: { args: [] } })).status
    const signedIn = async (person: string, password: string) => (await d.signIn({ params: {}, body: { person, password } })).body as { token?: string }
    check(says.rootMissing(), (await deployed()) === exit.success && (await signedIn(first.person, d.accounts.password)).token === undefined)
    d.secrets.give(first.secret, d.accounts.password)
    const made = await deployed()
    const root = (await signedIn(first.person, d.accounts.password)).token
    check(says.rootMade(), made === exit.success && root !== undefined)
    if (root === undefined) return
    const bearing = (token: string, body: unknown) => ({ params: {}, body, headers: { [http.authorization]: http.bearer + token } })
    const granted = await d.admission.admit(bearing(root, { person: sample.granted, role: d.accounts.role }), d.administrators, d.grant)
    check(says.administratorGrants(), granted.status === http.ok)
    const unknown = await d.admission.admit(bearing(root, { person: sample.granted, role: sample.next }), d.administrators, d.grant)
    check(says.unknownRoleRefused(), unknown.status === http.badRequest)
    check(d.refused.grantWithoutBody(), (await d.admission.admit(bearing(root, undefined), d.administrators, d.grant)).status === http.badRequest)
    check(d.refused.changeWithoutBody(), (await d.admission.admit(bearing(root, undefined), d.signedIn, d.change)).status === http.forbidden)
    const driver = { params: {}, body: { person: sample.driver, password: d.accounts.password } }
    await d.signUp(driver)
    const driverToken = (await signedIn(sample.driver, d.accounts.password)).token ?? String()
    const refused = await d.admission.admit(bearing(driverToken, { person: sample.driver, role: d.accounts.role }), d.administrators, d.grant)
    check(says.driverCannotGrant(), refused.status === http.forbidden)
    const wrong = await d.admission.admit(bearing(root, { password: d.accounts.wrong, next: sample.next }), d.signedIn, d.change)
    check(says.wrongPasswordChangesNothing(), wrong.status === http.forbidden)
    const changed = await d.admission.admit(bearing(root, { password: d.accounts.password, next: sample.next }), d.signedIn, d.change)
    check(says.passwordChanged(), changed.status === http.ok && (await signedIn(first.person, sample.next)).token !== undefined &&
      (await signedIn(first.person, d.accounts.password)).token === undefined)
    check(says.rootReady(), (await deployed()) === exit.success)
  },
})
