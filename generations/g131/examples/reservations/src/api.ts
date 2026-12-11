/** Reservations · API */

import { code } from "#trame/kernel"
import { Time, type Duration } from "#std/measures"
import { fn } from "#trame/kinds/function"
import { entryPoint, http, permit, deny } from "#trame/kinds/entry-point"
import { FreeCancellationPeriod, Refund, CancelWithoutStress } from "./cancellation"
import { ReservationsApi, ReservationReading, Cancellations, Payment, Clock, CancellationKey, type StoredReservation } from "./architecture"
import { Http } from "#std/web"
import { ApiMessages, AccessMessages, AdministrationMessages } from "./messages"
import { Drivers, SupportAgents, StationManagers, Administrators, PeopleSignedIn, Roles } from "./access"
import { ManagerOfItsStation, NotStartedYet, OnAnUltraCharger, AboveTheirLimit } from "./rules"
import { Anyone } from "#std/access"
import { ValueTypes } from "#std/algebra"
import { Accounts } from "#access/accounts"

/**
 * End of free cancellation
 * The moment until which a reservation can be cancelled at no cost.
 */
export const FreeCancellationEnd = fn({
  owner: "lea",
  serves: [Refund],
  synchronous: true,
  deps: { freePeriod: FreeCancellationPeriod, time: Time },
  body: ({ freePeriod, time }) => (r: StoredReservation): string =>
    new Date(Date.parse(r.start) - time.in.millisecond(freePeriod[r.charger])).toISOString(),
})

/**
 * Lead time of a cancellation
 * How long before the start of the slot the reservation is cancelled, in seconds.
 */
export const LeadTime = fn({
  owner: "karim",
  deps: { clock: Clock, time: Time },
  body: ({ clock, time }) => (r: StoredReservation): Duration => Math.floor(time.millisecond(Date.parse(r.start) - clock.now().getTime())),
})

/**
 * Read a reservation
 * The reservation, and the moment until which it can be cancelled for free.
 */
export const ReadReservation = entryPoint({
  owner: "karim",
  in: ReservationsApi,
  for: Drivers,
  serves: [CancelWithoutStress],
  trigger: http("GET", "/reservations/:id"),
  deps: { reservations: ReservationReading, freeCancellationEnd: FreeCancellationEnd, http: Http, messages: ApiMessages },
  body: code.file("./code/read-reservation.ts"),
})

/**
 * Cancel a reservation
 * Refunds according to the rule, only once, even if the request arrives twice; the refund is recorded with the instant
 * it is.
 */
export const CancelReservation = entryPoint({
  owner: "karim",
  in: ReservationsApi,
  for: Drivers,
  serves: [Refund],
  trigger: http("POST", "/reservations/:id/cancellation"),
  deps: {
    reservations: ReservationReading, cancellations: Cancellations, payment: Payment, leadTime: LeadTime, refund: Refund,
    key: CancellationKey, clock: Clock, http: Http, messages: ApiMessages,
  },
  body: code.file("./code/cancel-reservation.ts"),
})

/**
 * Read any reservation
 * For support: a driver's reservation, whoever's it is, and the moment until which it can be cancelled for free.
 */
export const ReadAnyReservation = entryPoint({
  owner: "karim",
  in: ReservationsApi,
  for: SupportAgents,
  serves: [CancelWithoutStress],
  trigger: http("GET", "/support/reservations/:id"),
  deps: { reservations: ReservationReading, freeCancellationEnd: FreeCancellationEnd, http: Http, messages: ApiMessages },
  body: code.file("./code/read-reservation.ts"),
})

/** What signing up or signing in posts. */
interface Credentials {
  person?: unknown
  password?: unknown
}

/**
 * Sign up
 * A person makes their account with a password: refused when they have one already.
 */
export const SignUp = entryPoint({
  owner: "karim",
  in: ReservationsApi,
  for: Anyone,
  serves: [CancelWithoutStress],
  trigger: http("POST", "/accounts"),
  deps: { accounts: Accounts, values: ValueTypes, http: Http, messages: AccessMessages },
  body: ({ accounts, values, http, messages }) => async (request) => {
    const { person, password } = (request.body ?? {}) as Credentials
    if (!values.isText(person) || !values.isText(password)) return { status: http.badRequest, body: { error: messages.accountWanted() } }
    return (await accounts.create(person, password)) ? { status: http.created, body: { person } } : { status: http.conflict, body: { error: messages.accountTaken() } }
  },
})

/**
 * Sign in
 * A person's password opens a session: its token, to give with each request, and the instant it ends.
 */
export const SignIn = entryPoint({
  owner: "karim",
  in: ReservationsApi,
  for: Anyone,
  serves: [CancelWithoutStress],
  trigger: http("POST", "/sessions"),
  deps: { accounts: Accounts, values: ValueTypes, http: Http, messages: AccessMessages },
  body: ({ accounts, values, http, messages }) => async (request) => {
    const { person, password } = (request.body ?? {}) as Credentials
    const opened = values.isText(person) && values.isText(password) ? await accounts.open(person, password) : undefined
    return opened ? { status: http.ok, body: opened } : { status: http.unauthorized, body: { error: messages.signInRefused() } }
  },
})

/**
 * Read a reservation at one's station
 * For a station's managers: a reservation at their station, and the moment until which it can be cancelled for free.
 */
export const ReadStationReservation = entryPoint({
  owner: "karim",
  in: ReservationsApi,
  for: StationManagers,
  guards: [permit(ManagerOfItsStation)],
  serves: [CancelWithoutStress],
  trigger: http("GET", "/stations/reservations/:id"),
  deps: { reservations: ReservationReading, freeCancellationEnd: FreeCancellationEnd, http: Http, messages: ApiMessages },
  body: code.file("./code/read-reservation.ts"),
})

/**
 * Cancel for a driver
 * Support cancels a driver's reservation that has not started yet, refunded by the rule as the driver's would be; never
 * one on an ultra charger, nor one that costs more than the agent's limit.
 */
export const CancelForADriver = entryPoint({
  owner: "karim",
  in: ReservationsApi,
  for: SupportAgents,
  guards: [permit(NotStartedYet), deny(OnAnUltraCharger), deny(AboveTheirLimit)],
  serves: [Refund],
  trigger: http("POST", "/support/reservations/:id/cancellation"),
  deps: {
    reservations: ReservationReading, cancellations: Cancellations, payment: Payment, leadTime: LeadTime, refund: Refund,
    key: CancellationKey, clock: Clock, http: Http, messages: ApiMessages,
  },
  body: code.file("./code/cancel-reservation.ts"),
})

/** What granting a role posts: the person, and the role. */
interface Granted {
  person?: unknown
  role?: unknown
}

/**
 * Grant a role
 * An administrator grants a person a role of the service: from their next request, they are admitted where the role
 * is (C7, the end).
 */
export const GrantByAnAdministrator = entryPoint({
  owner: "karim",
  in: ReservationsApi,
  for: Administrators,
  serves: [CancelWithoutStress],
  trigger: http("POST", "/roles"),
  deps: { accounts: Accounts, roles: Roles, values: ValueTypes, http: Http, messages: AccessMessages },
  body: ({ accounts, roles, values, http, messages }) => async (request) => {
    const { person, role } = (request.body ?? {}) as Granted
    if (!values.isText(person) || !values.isText(role) || !roles.some((word) => word === role)) return { status: http.badRequest, body: { error: messages.roleUnknown(roles) } }
    await accounts.grant(person, role)
    return { status: http.ok, body: { person, role } }
  },
})

/** What changing a password posts: the one it replaces, and the next. */
interface PasswordChange {
  password?: unknown
  next?: unknown
}

/**
 * Change one's password
 * Anyone signed in changes their password by giving the one it replaces: the root account's first, given to the
 * deployment, first of all.
 */
export const ChangePassword = entryPoint({
  owner: "karim",
  in: ReservationsApi,
  for: PeopleSignedIn,
  serves: [CancelWithoutStress],
  trigger: http("POST", "/accounts/password"),
  deps: { accounts: Accounts, values: ValueTypes, http: Http, messages: AdministrationMessages },
  body: ({ accounts, values, http, messages }) => async (request) => {
    const { password, next } = (request.body ?? {}) as PasswordChange
    const person = request.caller?.person
    const changed = values.isText(person) && values.isText(password) && values.isText(next) && (await accounts.change(person, password, next))
    return changed ? { status: http.ok, body: { person } } : { status: http.forbidden, body: { error: messages.passwordNotChanged() } }
  },
})
