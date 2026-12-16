/** Reservations · Rules */

import { decision } from "#trame/kinds/decision"
import { fn } from "#trame/kinds/function"
import type { Guarded } from "#trame/kinds/entry-point"
import type { Caller, CallerAttributes } from "#trame/kernel"
import { SubjectAttributes } from "#access/attributes"
import { Records } from "#data/records"
import { ValueTypes } from "#std/algebra"
import { AgentLimit } from "./data"
import { Relations, RelationsModel, Zanzibar, type AuthorizationModel } from "#access/relations"
import { Guarding } from "#access/admission"
import { ChargerType, CancelWithoutStress, chf } from "./cancellation"
import { ReservationReading, Clock } from "./architecture"

// What guards a call beyond who calls (C7, part 2). A station's managers read the reservations at their station: a
// relation through the station, as Zanzibar keeps it, in the service's model of relations (OpenFGA's JSON). Support
// cancels for a driver a reservation that has not started yet, and never one on an ultra charger during their launch:
// attributes of the reservation and of the moment; and only up to the agent's limit, an attribute of who calls (C7, the
// end). The rules are functions the scenarios verify, each realizing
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

/**
 * The words of who calls
 * The attributes of who calls that the service's rules read, by their names.
 */
export const CallerWords = decision<{ limit: string }>({ owner: "karim", value: { limit: "limit" } })

/**
 * An agent's limit, carried
 * Who calls carries the limit the operators set them, when they have one.
 */
export const LimitOfAnAgent = fn({
  owner: "karim",
  implements: [SubjectAttributes],
  serves: [CancelWithoutStress],
  deps: { records: Records, limits: AgentLimit, words: CallerWords },
  body: ({ records, limits, words }) => ({
    of: async (caller: Caller): Promise<CallerAttributes> => {
      const kept = caller.person === undefined ? undefined : await records.find(limits, caller.person)
      return kept ? { [words.limit]: kept.most } : {}
    },
  }),
})

/**
 * Above their limit
 * The reservation named by the request costs more than the limit of who calls, or they have none.
 */
export const AboveTheirLimit = fn({
  owner: "karim",
  implements: [Guarding],
  serves: [CancelWithoutStress],
  deps: { reservations: ReservationReading, words: CallerWords, values: ValueTypes },
  body: ({ reservations, words, values }) => async ({ caller, request }: Guarded) => {
    const limit = caller.attributes?.[words.limit]
    const r = await reservations.find(request.params.id)
    return !values.isNumber(limit) || (!!r && r.price > chf(limit))
  },
})
