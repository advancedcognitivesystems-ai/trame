import {
  isCommandsExposure,
  defineKind, field, edge, optionalEdge, hole, doc, keysOf, fieldsOf, KindName, EdgeName, EntryField, ComponentDep,
  type AnyNode, type Graph, type Node, type HasDeps, type Provides, type View, type Admitted, type GuardEffect, HoleCode,
} from "../trame/kernel"
import { entryKind, type Trigger, type Handler, type Request, type Response, type GuardRule } from "./entry-point"
import words from "./words"

const say = words()

/** What an exposure (an HTTP server, a command line…) does with a component's entry points. */
export interface Route { trigger: Trigger; name: string; handler: Handler }
export interface Started {
  /** Where the component answers, if it answers somewhere. */
  address?: string
  /** The exit code, for a component that stops by itself (a command). */
  code?: number
  stop?(): Promise<void>
}
export interface Exposure { serve(routes: Route[]): Promise<Started> }

/**
 * What a component's program asks before the body of an entry point whose audience carries an identity (C7, since
 * g153): it identifies the caller and checks the roles the audience admits; it answers the refusal itself (an
 * unidentified caller, a role missing), or runs the body for that caller, within the scope of their records.
 */
export interface Admission { admit(request: Request, asked: Admitted, handler: Handler, guards?: readonly GuardOfTheCall[]): Promise<Response> }

/** A guard as the admission receives it (since g154): its effect, and its rule built. */
export interface GuardOfTheCall {
  readonly effect: GuardEffect
  readonly rule: GuardRule
}

const fields = {
  owner: field.owner(),
  language: field.value<string>(say.componentLanguage()),
  deps: field.deps(say.componentStartup()),
}
const F = keysOf(fields)

/**
 * A component: what gets deployed. It exposes its entry points through an exposure.
 * Assembled for an environment, it becomes a program: the implementation choices are written into it.
 */
const kind = defineKind({
  name: KindName.component,
  label: { one: say.componentComponent(), many: say.componentComponents() },
  fields,
  edges: {
    [EdgeName.environments]: optionalEdge(edge.many([KindName.environment], { label: say.componentDeployedIn(), inverse: say.componentDeploys() })),
  },

  language: (self, g) => g.lib.texts.optional(self.field(F.language) as string | undefined),

  /**
   * Assembled in each environment where it is deployed: what cannot be wired blocks. Without environments named, each
   * environment of its own project where its exposure is realized (since g139): a library's (where its own scenarios
   * run) is not one a product deploys to. One whose exposure no environment of its project realizes is offered (a
   * library's page, since g137): each project that imports it assembles it where it chooses its realizations, and the
   * assembly checks it there.
   */
  holes: (self, g) => {
    const { counts, texts, lists } = g.lib
    // A library's commands, offered (E3): assembled where a project's choice holds, which the choice checks.
    if (!counts.any(self.environments) && self.dependencies.some((d) => isCommandsExposure(d.node))) return []
    const exposure = self.dependencies.map((d) => d.node)
    // Without environments named, those of its project where its exposure is realized (since g139): none, it is offered.
    const envs = counts.any(self.environments)
      ? self.environments
      : g.all(KindName.environment).nodes().filter((v) => v.library === self.library && !counts.any(g.plan(exposure, v).errors))
    const needed = [...exposure, ...entriesOf(self, g)]
    // The same error in several environments is said once.
    const byError = new Map<string, Set<string>>()
    for (const env of envs) for (const e of g.plan(needed, env).errors) byError.set(e, (byError.get(e) ?? new Set()).add(env.title))
    return [...byError].map(([e, where]) => hole.blocking(HoleCode.componentUnwirable, say.componentCannotBeWiredIn(texts.concat(lists.enumeration([...where])), e), self.owner))
  },

  /**
   * Started, it gives its exposure its entry points; before the body of one whose audience carries an identity (what the
   * assembly wrote of it, since g153), it asks its admission: a program that has none for such an entry point does not
   * start, rather than let whoever reaches it call as one of its audience. The rules that guard the entry point, built
   * in their order (since g154), go to the admission with their effects.
   */
  async start(self, entries, ctx) {
    const wired = (await ctx.wireDeps(self)) as Record<string, unknown>
    const exposure = wired[ComponentDep.exposure] as Exposure
    const admission = wired[ComponentDep.admission] as Admission | undefined
    const routes = entries.map((e): Route => {
      const handler = e.value as Handler
      const asked = e.node.field(EntryField.admitted) as Admitted | undefined
      if (asked && !admission) throw new Error(say.componentAdmitsNobody(self.title, e.node.title))
      const built = e.guards ?? []
      const guards = (asked?.guards ?? []).flatMap((g, position): GuardOfTheCall[] => {
        const rule = built.at(position)
        return rule ? [{ effect: g.effect, rule: rule as GuardRule }] : []
      })
      return {
        trigger: e.node.field(fieldsOf(entryKind).trigger) as Trigger, name: e.node.title,
        handler: asked && admission ? (request: Request) => admission.admit(request, asked, handler, guards) : handler,
      }
    })
    return exposure.serve(routes)
  },

  render: (self, g) => {
    const entries = entriesOf(self, g)
    return g.lib.counts.any(entries) ? [doc.para(...say.componentEntryPoints(entries.length, g.lib.lists.enumeration(entries.map(doc.ref))))] : []
  },
})

/** The entry points a component exposes. */
const entriesOf = (self: View, g: Graph): View[] => g.from(self).in(EdgeName.partOf).where((v) => v.kind === KindName.entry).nodes()

interface ComponentInput<D extends { exposure: AnyNode & Provides<Exposure>; admission?: AnyNode & Provides<Admission> }> {
  owner: string
  environments?: readonly Node<"environment">[]
  language: string
  deps: D
}

export function component<D extends { exposure: AnyNode & Provides<Exposure>; admission?: AnyNode & Provides<Admission> }>(input: ComponentInput<D>): Node<"component"> & HasDeps<D> {
  return kind(input as never) as never
}

export const componentKind = kind
