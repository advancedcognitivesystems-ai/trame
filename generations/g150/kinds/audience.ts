import {
  defineKind, field, optional, optionalEdge, edge, hole, doc, keysOf, KindName, EdgeName, AudienceField, Identity, EntryEdge, ComponentDep, type Node,
  type View, type Graph, type Admitted, type Provides, HoleCode,
} from "../trame/kernel"
import words from "./words"

const say = words()

const fields = {
  owner: field.owner(),
  [AudienceField.carries]: optional(field.value<readonly Identity[]>(say.audienceCarries())),
  [AudienceField.system]: optional(field.value<boolean>(say.audienceSystem())),
  [AudienceField.everyOwner]: optional(field.value<boolean>(say.audienceEveryOwner())),
  [AudienceField.admits]: optional(field.value<readonly string[]>(say.audienceAdmits())),
}
const F = keysOf(fields)

/** The identities an audience's callers carry, as declared: none when it says none. */
export const carriedBy = (v: { field(path: string): unknown }): readonly Identity[] => {
  const c = v.field(F.carries)
  return Array.isArray(c) ? c.filter((x): x is Identity => Object.values(Identity).some((i) => i === x)) : []
}

/** Whether nobody calls an audience's entry points (a schedule, a message). */
export const bySystem = (v: { field(path: string): unknown }): boolean => v.field(F.system) === true

/** Whether an audience reaches every owner's records. */
export const overEveryOwner = (v: { field(path: string): unknown }): boolean => v.field(F.everyOwner) === true

/** The roles an audience admits (since g153): none, any caller it identifies. */
export const admittedRoles = (v: { field(path: string): unknown }, isText: (x: unknown) => x is string): readonly string[] => {
  const a = v.field(F.admits)
  return Array.isArray(a) ? a.filter(isText) : []
}

/**
 * Whether the program asks an admission before the body of an entry point (since g153): its component depends on one,
 * which the assembly writes before each body whose audience carries an identity.
 */
export const admittedBy = (entry: View, g: Graph): boolean =>
  g.from(entry).out(EdgeName.partOf).nodes().some((c) => c.dependencies.some((d) => d.name === ComponentDep.admission))

/**
 * An audience: who may call an entry point (C6). Anyone who reaches it, unidentified; the system, when nobody calls (a
 * schedule, a message); or callers who carry an identity (a person, a tenant), which identification gives them (C7).
 * Where it is reached from (a network, a machine, a device) is not the audience's: the trigger and the environment say
 * it. An audience may reach every owner's records, as the owner of a database bypasses its row-level security: those
 * who run the product's machines and its deployments.
 */
const kind = defineKind({
  name: KindName.audience,
  label: { one: say.audienceAudience(), many: say.audienceAudiences() },
  renderOwns: [F.carries, F.system, F.everyOwner],
  fields,
  edges: {
    [EdgeName.serves]: optionalEdge(edge.many([KindName.requirement, KindName.goal], { label: say.adrServes(), inverse: say.adrServedBy() })),
  },

  // Wired, an audience gives what its program admits (since g153): the identities its callers carry, the roles it
  // admits, whether it reaches every owner's records; what the assembly writes before the body of each of its entry
  // points, so that a scenario plays an admission on the audience as declared.
  provide: (self, ctx): Admitted => ({
    carries: carriedBy(self),
    admits: admittedRoles(self, (x): x is string => ctx.g?.lib.values.isText(x) ?? false),
    everyOwner: overEveryOwner(self),
  }),

  holes: (self, g) => {
    const { counts, values } = g.lib
    const declared = self.field(F.carries)
    const unknown = Array.isArray(declared) ? declared.filter((x) => !values.isText(x) || !Object.values(Identity).some((i) => i === x)) : []
    const entries = g.from(self).in(EntryEdge.audience).nodes()
    // Nothing identifies a caller of an entry point whose component asks no admission before its body (C7, since g153).
    const unadmitted = entries.filter((e) => !admittedBy(e, g))
    return [
      ...unknown.map((x) => hole.error(HoleCode.audienceCarriesUnknown, say.audienceCarriesUnknown(String(x)), self.owner)),
      counts.any(carriedBy(self)) && counts.any(unadmitted) && hole.warning(HoleCode.audienceNotIdentified, say.audienceNotIdentified(unadmitted.length), self.owner),
      // Roles are held by someone identified: an audience that admits roles carries an identity.
      counts.any(admittedRoles(self, g.lib.values.isText)) && !counts.any(carriedBy(self)) && hole.error(HoleCode.audienceAdmitsUnidentified, say.audienceAdmitsUnidentified(), self.owner),
    ]
  },

  render(self, g) {
    const { texts, lists, counts } = g.lib
    const carried = carriedBy(self).map((i) => (i === Identity.person ? say.audiencePerson() : say.audienceTenant()))
    const carries = bySystem(self) ? say.audienceNobody() : carried.length ? texts.concat(lists.conjunction(carried).map(String)) : say.audienceNothing()
    return [doc.facts([
      { label: say.audienceCarries(), value: [carries] },
      ...(overEveryOwner(self) ? [{ label: say.audienceEveryOwner(), value: [say.roleYes()] }] : []),
      ...(counts.any(admittedRoles(self, g.lib.values.isText))
        ? [{ label: say.audienceAdmits(), value: [texts.concat(lists.conjunction([...admittedRoles(self, g.lib.values.isText)]).map(String))] }]
        : []),
    ])]
  },
})

interface AudienceInput {
  owner: string
  /** The identities its callers carry, once identified (C7): a person, a tenant. */
  carries?: readonly Identity[]
  /** Nobody calls: a schedule, a message. */
  system?: boolean
  /** It reaches every owner's records, as the owner of a database bypasses its row-level security. */
  everyOwner?: boolean
  /** The roles it admits, words of the product's vocabulary of roles (C7, since g153): none, any caller identified. */
  admits?: readonly string[]
  serves?: readonly Node<typeof KindName.requirement | typeof KindName.goal>[]
}

/** `audience({ owner, carries: [Identity.person] })`: who may call an entry point. */
export function audience(input: AudienceInput): Node<typeof KindName.audience> & Provides<Admitted> {
  return kind(input as never) as never
}

export const audienceKind = kind
