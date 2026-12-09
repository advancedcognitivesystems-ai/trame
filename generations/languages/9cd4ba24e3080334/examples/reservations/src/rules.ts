/** Reservations · Rules */

import { decision } from "#trame/kinds/decision"
import { fn } from "#trame/kinds/function"
import type { Guarded } from "#trame/kinds/entry-point"
import { Relations, RelationsModel, Zanzibar, type AuthorizationModel } from "#access/relations"
import { Guarding } from "#access/admission"
import { ChargerType, CancelWithoutStress } from "./cancellation"
import { ReservationReading, Clock } from "./architecture"

// What guards a call beyond who calls (C7, part 2). A station's managers read the reservations at their station: a
// relation through the station, as Zanzibar keeps it, in the service's model of relations (OpenFGA's JSON). Support
// cancels for a driver a reservation that has not started yet, and never one on an ultra charger during their launch:
// attributes of the reservation and of the moment. The rules are functions the scenarios verify, each realizing
// libs/access's Guarding (it reads, never changes anything); how their decisions combine is the service's strategy
// (deny-overrides).

/** The words of the model: its types of objects and its relations, which the rules name. */
const words = { person: "person", station: "station", reservation: "reservation", manager: "manager" } as const

/**
 * The words of the relations
 * The types of objects and the relations of the service's model, as its rules name them.
 */
export const ModelWords = decision<{ person: string; station: string; reservation: string; manager: string }>({ owner: "karim", value: words })

/**
 * The service's model of relations
 * People; stations, each managed by people; reservations, each at a station, whose managers are its station's.
 */
export const ReservationsModel = decision<AuthorizationModel>({
  owner: "karim",
  value: {
    schema_version: "1.1",
    type_definitions: [
      { type: words.person },
      { type: words.station, relations: { [words.manager]: { this: {} } } },
      {
        type: words.reservation,
        relations: {
          [words.station]: { this: {} },
          [words.manager]: { tupleToUserset: { tupleset: { relation: words.station }, computedUserset: { relation: words.manager } } },
        },
      },
    ],
  },
  rejected: { "A station's managers listed in each reservation": "a manager who joins or leaves a station would change every reservation at it" },
})

/**
 * The service's relations follow its model
 */
export const OurModel = fn({
  owner: "karim",
  implements: [RelationsModel],
  deps: { model: ReservationsModel },
  body: ({ model }) => ({ model }),
})

/**
 * A manager of its station
 * The caller manages the station the reservation named by the request is at.
 */
export const ManagerOfItsStation = fn({
  owner: "karim",
  implements: [Guarding],
  serves: [CancelWithoutStress],
  deps: { relations: Relations, words: ModelWords, notation: Zanzibar },
  body: ({ relations, words, notation }) => async ({ caller, request }: Guarded) =>
    caller.person !== undefined && relations.check(words.person + notation.type + caller.person, words.manager, words.reservation + notation.type + request.params.id),
})

/**
 * Not started yet
 * The reservation named by the request starts after the moment it is.
 */
export const NotStartedYet = fn({
  owner: "karim",
  implements: [Guarding],
  serves: [CancelWithoutStress],
  deps: { reservations: ReservationReading, clock: Clock },
  body: ({ reservations, clock }) => async ({ request }: Guarded) => {
    const r = await reservations.find(request.params.id)
    return !!r && Date.parse(r.start) > clock.now().getTime()
  },
})

/**
 * On an ultra charger
 * The reservation named by the request is on an ultra-fast charger.
 */
export const OnAnUltraCharger = fn({
  owner: "karim",
  implements: [Guarding],
  serves: [CancelWithoutStress],
  deps: { reservations: ReservationReading },
  body: ({ reservations }) => async ({ request }: Guarded) => (await reservations.find(request.params.id))?.charger === ChargerType.ultra,
})
