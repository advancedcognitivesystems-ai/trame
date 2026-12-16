/** Reservations · Access */

import { Identity } from "#trame/kernel"
import { audience } from "#trame/kinds/audience"
import { vocabulary } from "#trame/kinds/vocabulary"
import { CancelWithoutStress } from "./cancellation"

// Who may call the service (C6). A reservation is a driver's: reading it and cancelling it are for drivers, each the
// driver of their own reservations, identified by the account they signed in with (C7). Support reads any reservation,
// to help a driver who calls: its agents hold the role, which the operators grant. Signing up and signing in are for
// anyone. The deployment is for the operators, who reach every record. Administrators grant roles through the service
// itself, the first made by the deployment (C7, the end); anyone signed in changes their password.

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

/**
 * The role that administers the service
 * Held by the root account the deployment makes (C7, the end): administrators grant the service's roles through its API.
 */
export const AdministrationRoles = vocabulary({
  owner: "karim",
  words: { admin: "Administers the service: grants its roles through its API" },
  serves: [CancelWithoutStress],
})

/**
 * Administrators
 * The people who administer the service through its API: they grant roles. The first is the root account the
 * deployment makes; the others hold the role it grants.
 */
export const Administrators = audience({ owner: "karim", carries: [Identity.person], admits: ["admin"], serves: [CancelWithoutStress] })

/**
 * People signed in
 * Anyone with an account of the service, whatever they do there: a driver, an agent, an administrator.
 */
export const PeopleSignedIn = audience({ owner: "karim", carries: [Identity.person], serves: [CancelWithoutStress] })
