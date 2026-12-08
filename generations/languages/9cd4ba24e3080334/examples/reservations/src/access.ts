/** Reservations · Access */

import { Identity } from "#trame/kernel"
import { audience } from "#trame/kinds/audience"
import { vocabulary } from "#trame/kinds/vocabulary"
import { CancelWithoutStress } from "./cancellation"

// Who may call the service (C6). A reservation is a driver's: reading it and cancelling it are for drivers, each the
// driver of their own reservations, identified by the account they signed in with (C7). Support reads any reservation,
// to help a driver who calls: its agents hold the role, which the operators grant. Signing up and signing in are for
// anyone. The deployment is for the operators, who reach every record.

/**
 * Drivers
 * The people who reserve a charger: each is the driver of the reservations they made, and of their refunds.
 */
export const Drivers = audience({ owner: "karim", carries: [Identity.person], serves: [CancelWithoutStress] })

/**
 * Roles
 * What a person may do besides being a driver, granted by the operators while the service runs (C7): the words an
 * audience admits.
 */
export const Roles = vocabulary({
  owner: "karim",
  words: { support: "Helps a driver who calls: reads any reservation" },
  serves: [CancelWithoutStress],
})

/**
 * Support agents
 * The people who help drivers: identified as any driver, they hold the role support, and read every driver's
 * reservations.
 */
export const SupportAgents = audience({ owner: "karim", carries: [Identity.person], admits: ["support"], everyOwner: true, serves: [CancelWithoutStress] })

/**
 * Station managers
 * The people who run a station: identified as any driver, each reads the reservations at their station, whoever's they
 * are; which station is theirs is a relation the operators keep (C7, part 2).
 */
export const StationManagers = audience({ owner: "karim", carries: [Identity.person], everyOwner: true, serves: [CancelWithoutStress] })
