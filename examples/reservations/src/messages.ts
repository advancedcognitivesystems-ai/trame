/** Reservations · Messages */

import type { Duration } from "#std/measures"
import type { CHF } from "./cancellation"
import { decision } from "#trame/kinds/decision"
import { catalog } from "#trame/kinds/catalog"

/**
 * Language
 * The language of what the service and its scenarios say: British English.
 */
export const Language = decision<{ tag: string }>({ owner: "karim", value: { tag: "en-GB" } })

/**
 * Messages of the API
 * What the service answers when it cannot do what it is asked.
 */
export const ApiMessages = catalog({
  owner: "karim",
  language: Language,
  messages: () => ({
    unknownReservation: () => "unknown reservation",
    noRoute: () => "no route",
    undecidedValue: (label: string) => `Value still to be decided in the graph: ${label}`,
    providerRefused: (status: number) => `Payment provider: ${status}`,
    noApiKey: () => "Payment provider: no API key in the environment (PAYMENT_API_KEY)",
    noPostgresDriver: () => "Prototype: no Postgres driver is installed. The database is described (Terraform) but not connected.",
    prepared: (tables: string[]) => `Ready: ${tables.join(", ")}`,
  }),
})

/**
 * Checks of the scenarios
 * What each scenario checks, as its report says it.
 */
export const ScenarioChecks = catalog({
  owner: "lea",
  language: Language,
  messages: () => ({
    existingReturned: () => "An existing reservation is returned",
    withFreeUntil: () => "It comes with the end of its free cancellation period",
    unknownIs404: () => "An unknown reservation returns 404",
    firstRefundsByRule: () => "The first cancellation refunds according to the rule",
    secondSameRefund: () => "The second one returns the same refund",
    providerCalledOnce: () => "The provider is called only once",
    disguisedWriteRefused: () => "A statement that writes, passed off as a read, is refused, and changes nothing",
    storagePrepared: () => "The storage is made ready: the reservations with the first ones, the refunds without any",
    refundedByRule: (id: string, charger: string, lead: Duration, amount: CHF) =>
      `${id} (${charger}, ${Math.round(lead / 60)} min ahead) is refunded ${amount} CHF`,
  }),
})

/**
 * Messages of access
 * What the service answers to who signs up, signs in, or is granted a role (C7).
 */
export const AccessMessages = catalog({
  owner: "karim",
  language: Language,
  messages: () => ({
    accountWanted: () => "an account takes a person and a password",
    accountTaken: () => "this person has an account already",
    signInRefused: () => "the person or the password is wrong",
    granted: (person: string, role: string) => `${person} holds ${role}`,
    roleUnknown: (roles: readonly string[]) => `A role is one of: ${roles.join(", ")}`,
  }),
})

/**
 * Checks of who calls
 * What the scenario of signing in and being admitted checks, as its report says it.
 */
export const AccessChecks = catalog({
  owner: "lea",
  language: Language,
  messages: () => ({
    signedUpOnce: () => "A driver signs up once: a second account for the same person is refused (409)",
    signInWithPassword: () => "A wrong password opens no session (401); the right one gives a token",
    nobodyRefused: () => "Without a token, reading a reservation is refused before the body (401)",
    ownReservationRead: () => "A driver reads their own reservation, and nobody else's (404, as if it did not exist)",
    supportNeedsTheRole: () => "Reading any reservation takes the role support (403 without it)",
    supportReadsAny: () => "Once granted the role, an agent reads any driver's reservation",
  }),
})

/**
 * Messages of the rules
 * What the operators' command says when it relates someone to something (C7, part 2).
 */
export const RuleMessages = catalog({
  owner: "karim",
  language: Language,
  messages: () => ({
    related: (object: string, relation: string, user: string) => `${user} is ${relation} of ${object}`,
  }),
})

/**
 * Checks of the rules
 * What the scenario of the rules that guard a call checks, as its report says it.
 */
export const RuleChecks = catalog({
  owner: "lea",
  language: Language,
  messages: () => ({
    managerReadsTheirStation: () => "A station's manager reads a reservation at their station, and none at another (403)",
    supportCancelsBeforeTheStart: () => "Support cancels for a driver a reservation not started yet",
    neverAnUltraCharger: () => "Support never cancels one on an ultra charger: the rule that denies wins (403)",
  }),
})

/**
 * Messages of the administration
 * What the service says to who changes their password, what the deployment says of the root account, and what the
 * operators' command says when it sets an agent's limit (C7, the end).
 */
export const AdministrationMessages = catalog({
  owner: "karim",
  language: Language,
  messages: () => ({
    passwordNotChanged: () => "the password given is not this account's: nothing changed",
    rootPrepared: (person: string, state: string) => `root account ${person}: ${state}`,
    limitSet: (person: string, amount: number) => `${person} cancels up to ${amount}`,
    limitWanted: () => "a limit takes a person and an amount of francs",
  }),
})

/**
 * Checks of what is refused
 * What the scenarios check of the requests and the lines the service refuses, and of the doubles they play on: each
 * branch of the code run both ways (g156).
 */
export const RefusalChecks = catalog({
  owner: "lea",
  language: Language,
  messages: () => ({
    cancelUnknown: () => "Cancelling a reservation nobody made is refused (404), by the driver as by support",
    paymentKeySeen: () => "The provider (simulated) given a key it has seen answers the same reference, and is not called again",
    signUpWithoutCredentials: () => "Signing up without a person and a password is refused (400)",
    signInWithoutCredentials: () => "Signing in without a person and a password opens nothing (401)",
    grantWithoutBody: () => "A grant that names no person and no role is refused (400)",
    changeWithoutBody: () => "A password change that gives neither the password nor the next one changes nothing (403)",
    unknownNotStarted: () => "Support cancels nothing for a reservation nobody made: it has not started, since it is not there (403)",
    callerWithoutAPerson: () => "A caller no person identifies manages no station and carries no limit",
    linesWithoutArguments: () => "The operators' commands refuse a line without what they need: grant, relate, set-limit",
    limitSetAgain: () => "A limit set again replaces the one before",
  }),
})

/**
 * Checks of the administration
 * What the scenario of the root account and of the administrators checks, as its report says it.
 */
export const AdministrationChecks = catalog({
  owner: "lea",
  language: Language,
  messages: () => ({
    rootMissing: () => "Without the secret of its first password, the deployment makes no root account, and goes on",
    rootMade: () => "Given the secret, the deployment makes the root account, which signs in with it",
    administratorGrants: () => "The root account grants a person a role through the service's API",
    driverCannotGrant: () => "A driver cannot grant a role (403)",
    passwordChanged: () => "The root account changes its password through the API, then signs in with the new one only",
    rootReady: () => "Deployed again, the root account is found ready",
    onlyUpToTheirLimit: () => "Support never cancels one that costs more than the agent's limit, an attribute of who calls (403)",
    noLimitNoCancel: () => "An agent without a limit cancels nothing for a driver (403)",
    unknownRoleRefused: () => "A role the service does not know is not granted (400)",
    wrongPasswordChangesNothing: () => "A password changed by giving a wrong one changes nothing (403)",
  }),
})
