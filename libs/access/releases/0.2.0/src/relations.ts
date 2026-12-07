/** Access · Relations */

import { port } from "#trame/kinds/port"
import { fn } from "#trame/kinds/function"
import { standard } from "#trame/kinds/standard"
import { adr } from "#trame/kinds/adr"
import { entity, stored } from "#data/kinds/entity"
import { Records } from "#data/records"
import { ValueTypes, Counts } from "#std/algebra"
import { CallersKnown } from "./product"

// Who is related to what (C7, part 2: ReBAC), as Zanzibar keeps it. The schema of the relations is the product's
// decision, written in OpenFGA's model (JSON, schema 1.1): for each type of object, its relations and how each is made
// (directly, from another relation of the object, through a related object, or by union, intersection or difference).
// The links are data: each a relationship of Zanzibar's notation, object#relation@user, kept as records. An engine
// answers whether a user is related to an object: here, on the records (RelationsHere); a server of OpenFGA would be
// one more strategy of the same port, written when a product needs it.

/**
 * Zanzibar's notation
 * How a relationship is written: an object as its type and its identifier, a relation after it, a user after the
 * relation; a user may be a set of users, the users related to an object by a relation.
 */
export const Zanzibar = standard({
  owner: "trame",
  serves: [CallersKnown],
  source: "Zanzibar: Google's Consistent, Global Authorization System (USENIX ATC 2019), § 2.1; OpenFGA's relationship tuples",
  url: "https://research.google/pubs/zanzibar-googles-consistent-global-authorization-system/",
  constants: {
    type: { value: ":", meaning: "Between an object's type and its identifier: reservation:R1" },
    relation: { value: "#", meaning: "Between an object and a relation: reservation:R1#station, a set of users group:eng#member" },
    user: { value: "@", meaning: "Between the relation and the user: reservation:R1#station@station:geneva" },
  },
})

/**
 * OpenFGA's model
 * The members of an authorization model, as OpenFGA writes it in JSON: its version of the schema, its types, the
 * relations of a type and how each is made; and how deep a check may go before it gives up, as OpenFGA's server does.
 */
export const OpenFgaModel = standard({
  owner: "trame",
  serves: [CallersKnown],
  source: "OpenFGA, the authorization model (schema 1.1) and its JSON; the server's resolve node limit",
  url: "https://openfga.dev/docs/configuration-language",
  constants: {
    schema: { value: "1.1", meaning: "The version of the schema of the models the engine reads" },
    direct: { value: "this", meaning: "A relation that holds when a relationship says it: the users related directly" },
    computed: { value: "computedUserset", meaning: "A relation that holds when another relation of the same object does" },
    through: { value: "tupleToUserset", meaning: "A relation that holds through a related object: a relation of the objects a relation names" },
    tupleset: { value: "tupleset", meaning: "In a relation through a related object: the relation that names the related objects" },
    union: { value: "union", meaning: "A relation that holds when one of its parts does" },
    intersection: { value: "intersection", meaning: "A relation that holds when each of its parts does" },
    difference: { value: "difference", meaning: "A relation that holds when its base does and what it subtracts does not" },
    child: { value: "child", meaning: "The parts of a union or an intersection" },
    base: { value: "base", meaning: "What a difference starts from" },
    subtract: { value: "subtract", meaning: "What a difference takes away" },
    depth: { value: 25, meaning: "How many relations a check may follow before it gives up (OpenFGA's resolve node limit)" },
  },
})

/** How a relation is made, as OpenFGA's model writes it (schema 1.1). */
export type Userset =
  | { readonly this: Readonly<Record<string, never>> }
  | { readonly computedUserset: { readonly relation: string } }
  | { readonly tupleToUserset: { readonly tupleset: { readonly relation: string }; readonly computedUserset: { readonly relation: string } } }
  | { readonly union: { readonly child: readonly Userset[] } }
  | { readonly intersection: { readonly child: readonly Userset[] } }
  | { readonly difference: { readonly base: Userset; readonly subtract: Userset } }

/** A type of object: its relations, and how each is made. */
export interface TypeDefinition {
  readonly type: string
  readonly relations?: Readonly<Record<string, Userset>>
}

/** An authorization model, as OpenFGA writes it (schema 1.1). */
export interface AuthorizationModel {
  readonly schema_version: string
  readonly type_definitions: readonly TypeDefinition[]
}

/** The model a product's relations follow. */
export interface ModelOfTheProduct {
  readonly model: AuthorizationModel
}

/**
 * The product's model of relations
 * The settings of the relations: a product answers them with its decision, its model in OpenFGA's JSON.
 */
export const RelationsModel = port<ModelOfTheProduct>({ owner: "trame", declaredEffects: [] })

/**
 * A relationship
 * A link between a user and an object by a relation, kept as a record: found by its notation (object#relation@user),
 * read by its object and its relation.
 */
export const Relationship = entity({
  owner: "trame",
  keptAs: "relationships",
  key: "tuple",
  fields: { tuple: stored.text(), object: stored.text(), relation: stored.text(), user: stored.text() },
  serves: [CallersKnown],
})

/** Whether a user is related to an object, and the links that say it, written or removed. */
export interface RelationKeeping {
  check(user: string, relation: string, object: string): Promise<boolean>
  write(object: string, relation: string, user: string): Promise<void>
  remove(object: string, relation: string, user: string): Promise<void>
}

/**
 * Relations
 * Whether a user (type:id, or a set of users) is related to an object by a relation, as the product's model makes it;
 * a link written, or removed.
 */
export const Relations = port<RelationKeeping>({
  owner: "trame",
  declaredEffects: { check: ["read", "asynchronous"], write: ["read", "write", "asynchronous"], remove: ["write", "asynchronous"] },
})

/**
 * Relations checked here
 * The engine of the model on the product's records: a relation held directly (by a link to the user, or to a set of
 * users the user belongs to), from another relation of the object, through the objects a relation names, or by union,
 * intersection or difference; past the depth OpenFGA's server allows, a check fails rather than answer.
 */
export const RelationsHere = fn({
  owner: "trame", implements: [Relations], serves: [CallersKnown],
  deps: { records: Records, relationships: Relationship, settings: RelationsModel, fga: OpenFgaModel, notation: Zanzibar, values: ValueTypes, counts: Counts },
  body: ({ records, relationships, settings, fga, notation, values, counts }): RelationKeeping => {
    const tupleOf = (object: string, relation: string, user: string) => object + notation.relation + relation + notation.user + user
    const typeOf = (object: string) => {
      const [type] = object.split(notation.type)
      return type
    }
    const members = (part: unknown, key: string): Readonly<Record<string, unknown>> | undefined => {
      const said = values.isObject(part) ? (part as Readonly<Record<string, unknown>>)[key] : undefined
      return values.isObject(said) ? (said as Readonly<Record<string, unknown>>) : undefined
    }
    const relationIn = (part: Readonly<Record<string, unknown>> | undefined) => {
      const named = part?.relation
      return values.isText(named) ? named : undefined
    }
    const children = (part: Readonly<Record<string, unknown>> | undefined) => {
      const listed = part?.[fga.child]
      return Array.isArray(listed) ? listed : []
    }
    /** Whether the user is related to the object by the relation, as the model makes it, within the depth allowed. */
    const check = async (user: string, relation: string, object: string, depth: number): Promise<boolean> => {
      if (depth > fga.depth) throw new RangeError(object + notation.relation + relation)
      const made = settings.model.type_definitions.find((t) => t.type === typeOf(object))?.relations?.[relation]
      return made ? holds(made, user, relation, object, depth) : false
    }
    /** Whether a part of a relation holds. */
    const holds = async (part: unknown, user: string, relation: string, object: string, depth: number): Promise<boolean> => {
      const next = counts.next(depth)
      if (members(part, fga.direct)) {
        const links = await records.where(relationships, { object, relation })
        if (links.some((l) => l.user === user)) return true
        for (const l of links) {
          const [set, related] = l.user.split(notation.relation)
          if (related !== undefined && (await check(user, related, set, next))) return true
        }
        return false
      }
      const computed = relationIn(members(part, fga.computed))
      if (computed) return check(user, computed, object, next)
      const through = members(part, fga.through)
      if (through) {
        const tupleset = relationIn(members(through, fga.tupleset))
        const then = relationIn(members(through, fga.computed))
        if (!tupleset || !then) return false
        for (const l of await records.where(relationships, { object, relation: tupleset })) if (await check(user, then, l.user, next)) return true
        return false
      }
      const union = members(part, fga.union)
      if (union) {
        for (const c of children(union)) if (await holds(c, user, relation, object, next)) return true
        return false
      }
      const intersection = members(part, fga.intersection)
      if (intersection) {
        for (const c of children(intersection)) if (!(await holds(c, user, relation, object, next))) return false
        return counts.any(children(intersection))
      }
      const difference = members(part, fga.difference)
      if (difference) {
        return (await holds(difference[fga.base], user, relation, object, next)) && !(await holds(difference[fga.subtract], user, relation, object, next))
      }
      return false
    }
    return {
      check: (user, relation, object) => check(user, relation, object, counts.zero),
      async write(object, relation, user) {
        const tuple = tupleOf(object, relation, user)
        if (!(await records.find(relationships, tuple))) await records.insert(relationships, { tuple, object, relation, user })
      },
      remove: (object, relation, user) => records.remove(relationships, tupleOf(object, relation, user)),
    }
  },
})

/**
 * Relations as Zanzibar keeps them
 * The schema in the graph, in OpenFGA's model; the links as data; an engine here, another elsewhere only when needed.
 */
export const RelationsAsZanzibar = adr({
  owner: "trame",
  context: "Who may read or change a resource often follows from a link to it (the manager of the station a reservation is at), which neither a role nor an attribute says: Zanzibar keeps such links as relationships, and OpenFGA writes their schema as a model in JSON.",
  consequences: "A product decides its model in OpenFGA's JSON (schema 1.1) and answers RelationsModel with it; its links are records of the entity Relationship, written and removed while it runs; RelationsHere checks them, following the model to the depth OpenFGA's server allows. A server of OpenFGA, reading the same model, is one more strategy of Relations, written when a product needs it.",
  rejected: {
    "Relations read from the fields of an entity": "no link through another object (a station, a team), and every entity would carry the lists",
    "A server of OpenFGA from the start": "a service to run for every product, where the model and its links fit in its database",
  },
  serves: [CallersKnown],
  appliedBy: [RelationsHere, Relationship, Relations],
})
