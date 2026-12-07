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
