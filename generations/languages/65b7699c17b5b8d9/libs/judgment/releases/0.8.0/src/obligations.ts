/** Judgment · Obligations */

import { requirement } from "#trame/kinds/requirement"
import { acceptance } from "#trame/kinds/acceptance"
import { vocabulary, type WordOf } from "#trame/kinds/vocabulary"
import { KindName, EdgeName, CheckEdge, CheckField, ReviewEdge, ShipmentEdge, EntryEdge, AudienceField, PublicationState, FieldType, ComponentDep, DeclarationPart, ReasonField } from "#trame/kernel"
import type { GraphSketch, SketchNode, ObligationReach, ObligationFinding } from "#trame/kernel"
import { Counts } from "#std/algebra"
import { SharedRules } from "./product"
import { adr } from "#trame/kinds/adr"
import { CallersNamed } from "#std/product"

// What a shipment must prove, derived from what it reaches instead of listed by hand. A shipment reaches the artefacts it
// ships, what produces them, and what its programs wire in their environments; each family below reads that reach on the
// graph's sketch and gives the nodes to prove (each with the reached node that brought it in) and the gaps (what
// something should prove and nothing does). A project applies a family through an obligation, with its parameters, and
// groups its obligations in a policy, one per family: its way of working. The foundations (no literal in a body, a sound
// graph) are not a family: every shipment proves them.

/**
 * A sketch indexed once (judgment 0.6.2): its nodes by reference, its edges by where they leave and where they arrive,
 * each with its name. A family reads the edges of each node it reaches: read through the whole sketch each time, a
 * build spent ten seconds there.
 */
type SketchEdge = GraphSketch["edges"][number]
interface Indexed { nodes: Map<string, SketchNode>; from: Map<string, SketchEdge[]>; to: Map<string, SketchEdge[]> }
const indexes = new WeakMap<GraphSketch, Indexed>()
const indexed = (sketch: GraphSketch): Indexed => {
  const known = indexes.get(sketch)
  if (known) return known
  const add = (m: Map<string, SketchEdge[]>, k: string, e: SketchEdge) => void (m.get(k)?.push(e) ?? m.set(k, [e]))
  const made: Indexed = { nodes: new Map(sketch.nodes.map((n) => [n.ref, n])), from: new Map(), to: new Map() }
  for (const e of sketch.edges) {
    add(made.from, e.from, e)
    add(made.to, e.to, e)
  }
  indexes.set(sketch, made)
  return made
}
const nodeOf = (sketch: GraphSketch, ref: string) => indexed(sketch).nodes.get(ref)
const edgesFrom = (sketch: GraphSketch, from: string, name: string) => (indexed(sketch).from.get(from) ?? []).filter((e) => e.name === name).map((e) => e.to)
const edgesTo = (sketch: GraphSketch, to: string, name: string) => (indexed(sketch).to.get(to) ?? []).filter((e) => e.name === name).map((e) => e.from)
const kindOf = (sketch: GraphSketch, ref: string) => nodeOf(sketch, ref)?.kind
/** What a machine verifies a node with: the scenarios, and the checks a program runs (one made by hand is not). */
const verifiedBy = (sketch: GraphSketch, ref: string) => edgesTo(sketch, ref, EdgeName.verifies).filter((s) =>
  kindOf(sketch, s) === KindName.scenario || (kindOf(sketch, s) === KindName.check && (edgesFrom(sketch, s, CheckEdge.runs).length > 0 || runByTheEngine(sketch, s))))
/** A check a command the engine keeps runs (since g122): a program runs it on a machine too. */
const runByTheEngine = (sketch: GraphSketch, ref: string) => typeof nodeOf(sketch, ref)?.field(CheckField.command) === typeof CheckField.command
/** The nodes to prove, once each: the first reached node that brought one in stays its reason. */
const once = (obliged: { node: string; via: string }[]) => obliged.filter((o, i) => obliged.findIndex((x) => x.node === o.node) === i)

/**
 * The code a shipment ships is verified
 * Each scenario that verifies a node the shipment reaches, and each check whose program verifies one on a machine (its
 * own, or a command the engine keeps, since g122), is to prove. A reached node of the kinds named (entry points, functions…) that none of them verifies is a gap: a check made
 * by hand is the family Checked's business, and proves nothing a machine can run.
 */
export const Verified = requirement({
  owner: "trame",
  refines: [SharedRules],
  deps: { counts: Counts },
  body: ({ counts }) => (sketch: GraphSketch, reach: ObligationReach, p: { kinds: readonly string[] }): ObligationFinding => ({
    obliged: once(reach.reached.flatMap((r) => verifiedBy(sketch, r).map((s) => ({ node: s, via: r })))),
    gaps: reach.reached.filter((r) => p.kinds.some((k) => k === kindOf(sketch, r)) && counts.isEmpty(verifiedBy(sketch, r))),
  }),
})

/**
 * The product a shipment serves holds
 * From what the shipment reaches, what it serves; from the requirements served, up through what they refine, to the
 * goals. Every requirement that refines those goals or those requirements, at any depth, is to prove.
 */
export const Served = requirement({
  owner: "trame",
  refines: [SharedRules],
  body: () => (sketch: GraphSketch, reach: ObligationReach): ObligationFinding => {
    const up = (from: string, seen = new Set<string>()): Set<string> => {
      for (const to of [...edgesFrom(sketch, from, EdgeName.serves), ...edgesFrom(sketch, from, EdgeName.refines)]) {
        if (seen.has(to)) continue
        seen.add(to)
        up(to, seen)
      }
      return seen
    }
    const down = (to: string, seen = new Set<string>()): Set<string> => {
      for (const from of edgesTo(sketch, to, EdgeName.refines)) {
        if (seen.has(from)) continue
        seen.add(from)
        down(from, seen)
      }
      return seen
    }
    return {
      obliged: once(reach.reached.flatMap((r) => {
        const served = [...up(r)]
        return [...new Set([...served, ...served.flatMap((s) => [...down(s)])])]
          .filter((n) => kindOf(sketch, n) === KindName.requirement)
          .map((n) => ({ node: n, via: r }))
      })),
      gaps: [],
    }
  },
})

/**
 * The decisions a shipment applies hold
 * Each ADR that a node the shipment reaches applies is to prove.
 */
export const Applied = requirement({
  owner: "trame",
  refines: [SharedRules],
  body: () => (sketch: GraphSketch, reach: ObligationReach): ObligationFinding => ({
    obliged: once(reach.reached.flatMap((r) => edgesTo(sketch, r, EdgeName.appliedBy).filter((a) => kindOf(sketch, a) === KindName.adr).map((a) => ({ node: a, via: r })))),
    gaps: [],
  }),
})

/**
 * The data a shipment carries is reviewed
 * Each review of a dataset the shipment reaches is to prove. A reached dataset that no review reviews is a gap.
 */
export const Reviewed = requirement({
  owner: "trame",
  refines: [SharedRules],
  deps: { counts: Counts },
  body: ({ counts }) => (sketch: GraphSketch, reach: ObligationReach): ObligationFinding => {
    const datasets = reach.reached.filter((r) => kindOf(sketch, r) === KindName.dataset)
    return {
      obliged: once(datasets.flatMap((d) => edgesTo(sketch, d, ReviewEdge.of).filter((v) => kindOf(sketch, v) === KindName.review).map((v) => ({ node: v, via: d })))),
      gaps: datasets.filter((d) => counts.isEmpty(edgesTo(sketch, d, ReviewEdge.of))),
    }
  },
})

/**
 * Ways of checking
 * Which checks of the shipped artefacts a policy asks: those a program runs, or all of them, by hand too.
 */
export const CheckWays = vocabulary({
  owner: "trame",
  serves: [SharedRules],
  words: {
    programs: "The checks a program of the SDLC runs: what a machine proves alone",
    all: "Every check of the artefacts, those made by hand and signed by a role too",
  },
})

/** Which checks a policy asks: a word of the vocabulary CheckWays. */
export type CheckWay = WordOf<typeof CheckWays>

/**
 * The artefacts a shipment ships are checked
 * Each check of an artefact the shipment ships is to prove: those a program runs, or all of them.
 */
export const Checked = requirement({
  owner: "trame",
  refines: [SharedRules],
  deps: { counts: Counts },
  constants: { every: { value: "all", meaning: "The word of CheckWays that takes every check of the artefacts, those made by hand too" } },
  body: ({ counts, every }) => (sketch: GraphSketch, reach: ObligationReach, p: { by: CheckWay }): ObligationFinding => ({
    obliged: once(reach.shipped.flatMap((a) => edgesTo(sketch, a, CheckEdge.on)
      .filter((c) => kindOf(sketch, c) === KindName.check && (p.by === every || counts.any(edgesFrom(sketch, c, CheckEdge.runs))))
      .map((c) => ({ node: c, via: a })))),
    gaps: [],
  }),
})

/**
 * The project's rules hold
 * Each rule of the project is to prove: none broken.
 */
export const Ruled = requirement({
  owner: "trame",
  refines: [SharedRules],
  body: () => (sketch: GraphSketch): ObligationFinding => ({
    obliged: sketch.nodes.filter((n) => n.kind === KindName.rule && n.library === undefined).map((n) => ({ node: n.ref, via: n.ref })),
    gaps: [],
  }),
})

/**
 * The packages a shipment uses are safe
 * Each package a node the shipment reaches uses is to prove: installed at its version, without a known vulnerability.
 */
export const Safe = requirement({
  owner: "trame",
  refines: [SharedRules],
  body: () => (sketch: GraphSketch, reach: ObligationReach): ObligationFinding => ({
    obliged: once(reach.reached.flatMap((r) => edgesFrom(sketch, r, EdgeName.packages).filter((p) => kindOf(sketch, p) === KindName.package).map((p) => ({ node: p, via: r })))),
    gaps: [],
  }),
})

/**
 * Who calls a shipment's programs is identified
 * Each entry point the shipment reaches names its audience; an audience whose callers carry an identity (a person, a
 * tenant) is identified where the shipment runs it, or the program lets whoever reaches the entry point call as one of
 * it. Since judgment 0.3.0 (C7, g153), an entry point whose component depends on an admission is identified: its program
 * asks it before the body; an audience reached through an entry point whose component asks none is a gap.
 */
export const Identified = requirement({
  owner: "trame",
  refines: [SharedRules],
  body: () => (sketch: GraphSketch, reach: ObligationReach): ObligationFinding => {
    const asks = (component: string) =>
      Object.keys((nodeOf(sketch, component)?.field(FieldType.deps) ?? {}) as object).includes(ComponentDep.admission)
    const admitted = (entry: string) => edgesFrom(sketch, entry, EdgeName.partOf).some(asks)
    const audiences = once(reach.reached.filter((r) => kindOf(sketch, r) === KindName.entry && !admitted(r))
      .flatMap((e) => edgesFrom(sketch, e, EntryEdge.audience).map((a) => ({ node: a, via: e }))))
    const carries = (ref: string) => {
      const c = nodeOf(sketch, ref)?.field(AudienceField.carries)
      return Array.isArray(c) ? c : []
    }
    return { obliged: [], gaps: audiences.filter((a) => carries(a.node).length).map((a) => a.node) }
  },
})

/**
 * The parts a project publishes
 * By kind, the parts of its declarations a project publishes (judgment 0.6.0): every part its kind freezes (true), or
 * those named (a field, or the statement: its title and description). A kind not named publishes nothing; without a
 * choice, every part is published. The engine reads a project's choice from the obligations that apply Published: what
 * trame publish freezes, and what trame.lock holds still.
 */
export type PublishedParts = Readonly<Record<string, true | readonly string[]>>

/**
 * What is stated and recorded, published
 * The parts a project publishes when it freezes what people state and record, and leaves free what it changes with
 * each version (its words, the data of its scenarios, the values of its decisions, the bodies of its rules): goals,
 * ADRs and assumptions whole; the statements of requirements, SLOs and decisions, with the options a decision rejected;
 * standards and quantities as they cite them; actors and roles; amendments, repeals and approvals, which are records.
 * Trame, std and the libraries publish so (judgment 0.6.1).
 */
export const StatementsAndRecords: PublishedParts = {
  [KindName.goal]: true, [KindName.adr]: true, [KindName.assumption]: true,
  [KindName.requirement]: [DeclarationPart.statement], [KindName.slo]: [DeclarationPart.statement],
  [KindName.decision]: [DeclarationPart.statement, ReasonField.rejected],
  [KindName.standard]: true, [KindName.quantity]: true, [KindName.actor]: true, [KindName.role]: true,
  [KindName.amendment]: true, [KindName.repeal]: true, [KindName.approval]: true,
}

/**
 * Whether a project publishes a part
 * A part of a declaration of a kind, by the parts the project publishes: all of them without a choice; those of a kind
 * it names, all or those listed; none of a kind it does not name.
 */
export const PartPublished = requirement({
  owner: "trame",
  refines: [SharedRules],
  body: () => (parts: PublishedParts | undefined, kind: string, part: string): boolean => {
    if (parts === undefined) return true
    const chosen = parts[kind]
    return Array.isArray(chosen) ? chosen.includes(part) : chosen !== undefined
  },
})

/**
 * What people decided is published
 * Each part of a declaration the shipment reaches that a publication freezes (what its kind says people decide: a value
 * chosen or cited, a statement), among those the project publishes (its parameters, since judgment 0.6.0: every part
 * without them), is in trame.lock as it is (D1). A declaration with such a part not published yet is a gap: trame
 * publish freezes it, in the pull request that brings it. A part changed after it was published is an error of the
 * graph already: an amendment changes a value, a new node that repeals it a statement.
 */
export const Published = requirement({
  owner: "trame",
  refines: [SharedRules],
  deps: { publishes: PartPublished },
  body: ({ publishes }) => (sketch: GraphSketch, reach: ObligationReach, p?: { parts?: PublishedParts }): ObligationFinding => ({
    obliged: [],
    gaps: reach.reached.filter((r) => {
      const node = nodeOf(sketch, r)
      return (node?.publication ?? []).some((x) => x.state === PublicationState.unpublished && publishes(p?.parts, node!.kind, x.part))
    }),
  }),
})

/**
 * The artefacts a shipment ships were shipped first by those that precede it
 * Each shipment named that ships an artefact this one ships is to prove: it must have shipped that artefact first, the
 * same file, before this one may take it (a public version after its preview, a release after staging). A shipment may
 * wait for several; each artefact waits for every one of them that ships it. An artefact none of them ships is a gap:
 * it would go further without having been anywhere before.
 */
export const Preceded = requirement({
  owner: "trame",
  refines: [SharedRules],
  body: () => (sketch: GraphSketch, reach: ObligationReach, p: { by: readonly SketchNode[] }): ObligationFinding => {
    const ships = (s: SketchNode, a: string) => edgesFrom(sketch, s.ref, ShipmentEdge.ships).includes(a)
    return {
      obliged: once(reach.shipped.flatMap((a) => p.by.filter((s) => ships(s, a)).map((s) => ({ node: s.ref, via: a })))),
      gaps: reach.shipped.filter((a) => !p.by.some((s) => ships(s, a))),
    }
  },
})

// A sketch written by hand, for the criteria.
const sketch = (nodes: readonly (readonly [string, string, string?])[], edges: readonly (readonly [string, string, string])[]): GraphSketch => ({
  nodes: nodes.map(([ref, kind, library]): SketchNode => ({ ref, kind, module: "m", library, title: ref, effects: [], field: () => undefined })),
  edges: edges.map(([from, name, to]) => ({ from, to, name })),
})
const refs = (f: ObligationFinding) => f.obliged.map((o) => o.node).sort().join(" ")

// The graph of the criteria: shipped code, a scenario, requirements up to a goal, an ADR, data and its review, a page
// and its checks, the project's rule and a library's, a package.
const fixture = sketch(
  [["Show", "entry"], ["Draw", "function"], ["Words", "catalog"], ["Home", "scenario"], ["Ask", "requirement"], ["Sub", "requirement"],
    ["Other", "requirement"], ["Goal", "goal"], ["Why", "adr"], ["Poses", "dataset"], ["PosesReviewed", "review"], ["Page", "artifact"],
    ["Opens", "check"], ["OpenPage", "entry"], ["Phone", "check"], ["Rule", "rule"], ["StdRule", "rule", "std"], ["Three", "package"]],
  [["Home", "verifies", "Show"], ["Show", "serves", "Ask"], ["Ask", "refines", "Goal"], ["Sub", "refines", "Ask"], ["Other", "refines", "Goal"],
    ["Why", "appliedBy", "Draw"], ["PosesReviewed", "of", "Poses"], ["Opens", "on", "Page"], ["Opens", "runs", "OpenPage"], ["Phone", "on", "Page"],
    ["Draw", "packages", "Three"]],
)
const shipping: ObligationReach = { shipped: ["Page"], reached: ["Page", "Show", "Draw", "Words", "Poses"] }

// Three stages: a preview of the page, a beta of the page and its program, a public version of both.
const stages = sketch(
  [["Page", "artifact"], ["Api", "artifact"], ["Preview", "shipment"], ["Beta", "shipment"], ["Public", "shipment"]],
  [["Preview", "ships", "Page"], ["Beta", "ships", "Page"], ["Beta", "ships", "Api"], ["Public", "ships", "Page"], ["Public", "ships", "Api"]],
)
const node = (graph: GraphSketch, ref: string) => graph.nodes.filter((n) => n.ref === ref)
const publicVersion: ObligationReach = { shipped: ["Page", "Api"], reached: ["Page", "Api"] }

// Two entry points reached: one for drivers (who carry a person), one for anyone; a third, for drivers too, not reached.
// A fourth, for support's agents (who carry a person too), is part of a component that asks an admission; a fifth, for
// drivers, of a component that says nothing of what it depends on.
const callers: GraphSketch = {
  nodes: [["Read", "entry"], ["Cancel", "entry"], ["Admin", "entry"], ["Help", "entry"], ["Api", "component"], ["Drivers", "audience"], ["Anyone", "audience"],
    ["Support", "audience"], ["Ping", "entry"], ["Bare", "component"]].map(([ref, kind]): SketchNode => ({
    ref, kind, module: "m", title: ref, effects: [], field: (path) =>
      (ref !== "Anyone" && path === AudienceField.carries ? ["person"] : ref === "Api" && path === FieldType.deps ? { exposure: "Http", admission: "Admission" } : undefined),
  })),
  edges: [["Read", "for", "Drivers"], ["Cancel", "for", "Anyone"], ["Admin", "for", "Drivers"], ["Help", "for", "Support"], ["Help", "in", "Api"], ["Ping", "for", "Drivers"],
    ["Ping", "in", "Bare"]]
    .map(([from, name, to]) => ({ from, to, name })),
}

/**
 * An entry point says who may call it
 * Each entry point names its audience, and the graph checks it against what the entry point reaches: records that
 * belong to someone (a person, a tenant) ask an audience that carries that identity. Stated in std until std 0.49.0,
 * here since judgment 0.7.0, beside the family that proves it.
 */
export const SaysItsAudience = adr({
  owner: "trame",
  context: "Who may call an entry point decides whose records it may touch. Left unsaid, an entry point is open to whoever reaches it, and nothing tells a reader or a review that it is.",
  consequences: "Every entry point names its audience (an error otherwise); an audience nobody calls is for no trigger a person calls; an entry point that reaches records owned by a person or a tenant has an audience that carries one, or that reaches every owner's. A shipment whose policy applies Identified proves that each audience carrying an identity is identified where it runs (C7).",
  rejected: {
    "Anyone by default": "whatever is forgotten would be open, the classic hole",
    "A role, as the SDLC's": "a role names the people who sign evidence; an audience is a kind of caller, its members known only at run time",
    "A word of a vocabulary": "a word cannot say what its callers carry, nor be read against what an entry point reaches",
  },
  serves: [CallersNamed],
  appliedBy: [Identified],
})

/** Criteria of who calls */
export const IdentifiedCriteria = acceptance({
  accepts: Identified,
  owner: "trame",
  criteria: (criterion) => {
    criterion("An audience that carries an identity, reached through an entry point, is a gap while nothing identifies it", () =>
      Identified(callers, { shipped: [], reached: ["Read", "Cancel"] }).gaps.join(" ") === "Drivers")
    criterion("An audience that carries none is no gap", () => Identified(callers, { shipped: [], reached: ["Cancel"] }).gaps.length === 0)
    criterion("An audience reached through several entry points is one gap", () =>
      Identified(callers, { shipped: [], reached: ["Read", "Admin"] }).gaps.join(" ") === "Drivers")
    criterion("An audience reached through an entry point whose component asks an admission is no gap", () =>
      Identified(callers, { shipped: [], reached: ["Help", "Cancel"] }).gaps.length === 0)
    criterion("One reached through an entry point whose component depends on nothing it says is a gap; what is not an entry point names no audience", () =>
      Identified(callers, { shipped: [], reached: ["Ping", "Api", "Drivers"] }).gaps.join(" ") === "Drivers")
  },
})

// Declarations as a publication finds them: one published, one changed since, one new, one that freezes nothing.
const parts = (state: PublicationState) => [{ part: "value", way: "chosen", state }] as const
const decided: GraphSketch = {
  nodes: [["Fee", PublicationState.published], ["Cap", PublicationState.changed], ["Period", PublicationState.unpublished]]
    .map(([ref, state]): SketchNode => ({ ref, kind: KindName.decision, module: "m", title: ref, effects: [], publication: parts(state as PublicationState), field: () => undefined }))
    .concat([{ ref: "Cancel", kind: KindName.entry, module: "m", title: "Cancel", effects: [], field: () => undefined }]),
  edges: [],
}

/** Criteria of what is published */
export const PublishedCriteria = acceptance({
  accepts: Published,
  owner: "trame",
  criteria: (criterion) => {
    criterion("A reached declaration with a part not published yet is a gap", () =>
      Published(decided, { shipped: [], reached: ["Fee", "Period"] }).gaps.join(" ") === "Period")
    criterion("A part changed after it was published is no gap: it is an error of the graph already", () =>
      Published(decided, { shipped: [], reached: ["Cap"] }).gaps.length === 0)
    criterion("Code, which a publication does not freeze, is no gap", () => Published(decided, { shipped: [], reached: ["Cancel"] }).gaps.length === 0)
    criterion("A declaration not reached is no gap", () => Published(decided, { shipped: [], reached: [] }).gaps.length === 0)
    criterion("A part of a kind the project does not publish is no gap", () =>
      Published(decided, { shipped: [], reached: ["Period"] }, { parts: { [KindName.goal]: true } }).gaps.length === 0)
    criterion("A part the project publishes of its kind, every part or by its name, is a gap until published", () =>
      Published(decided, { shipped: [], reached: ["Period"] }, { parts: { [KindName.decision]: true } }).gaps.join(" ") === "Period" &&
      Published(decided, { shipped: [], reached: ["Period"] }, { parts: { [KindName.decision]: ["value"] } }).gaps.join(" ") === "Period")
    criterion("A part of its kind it does not name is no gap", () =>
      Published(decided, { shipped: [], reached: ["Period"] }, { parts: { [KindName.decision]: [DeclarationPart.statement] } }).gaps.length === 0)
  },
})

/** Criteria of the parts a project publishes */
export const PartPublishedCriteria = acceptance({
  accepts: PartPublished,
  owner: "trame",
  criteria: (criterion) => {
    criterion("Without a choice, every part is published", () => PartPublished(undefined, KindName.decision, "value"))
    criterion("A kind named with true publishes every part", () => PartPublished({ [KindName.adr]: true }, KindName.adr, "context"))
    criterion("A kind named with its parts publishes those and no other", () =>
      PartPublished({ [KindName.decision]: [DeclarationPart.statement] }, KindName.decision, DeclarationPart.statement) &&
      !PartPublished({ [KindName.decision]: [DeclarationPart.statement] }, KindName.decision, "value"))
    criterion("A kind not named publishes nothing", () => !PartPublished({ [KindName.adr]: true }, KindName.catalog, "messages"))
    criterion("What is stated and recorded is published, a decision's value and a catalog's words are not", () =>
      PartPublished(StatementsAndRecords, KindName.adr, "context") && PartPublished(StatementsAndRecords, KindName.decision, ReasonField.rejected) &&
      !PartPublished(StatementsAndRecords, KindName.decision, "value") && !PartPublished(StatementsAndRecords, KindName.catalog, "messages"))
  },
})

/** Criteria of the stages */
export const PrecededCriteria = acceptance({
  accepts: Preceded,
  owner: "trame",
  criteria: (criterion) => {
    criterion("Each shipment named that ships an artefact this one ships is to prove", () =>
      refs(Preceded(stages, publicVersion, { by: [...node(stages, "Preview"), ...node(stages, "Beta")] })) === "Beta Preview")
    criterion("An artefact none of them ships is a gap", () =>
      Preceded(stages, publicVersion, { by: node(stages, "Preview") }).gaps.join(" ") === "Api")
    criterion("A shipment named that ships none of its artefacts is not to prove", () =>
      refs(Preceded(stages, { shipped: ["Api"], reached: ["Api"] }, { by: [...node(stages, "Preview"), ...node(stages, "Beta")] })) === "Beta")
  },
})

/** Criteria of the code verified */
export const VerifiedCriteria = acceptance({
  accepts: Verified,
  owner: "trame",
  criteria: (criterion) => {
    criterion("The scenarios verifying the reached code are to prove", () => refs(Verified(fixture, shipping, { kinds: ["entry", "function"] })) === "Home")
    criterion("Reached code no scenario verifies, of the kinds named, is a gap", () => Verified(fixture, shipping, { kinds: ["entry", "function"] }).gaps.join(" ") === "Draw")
    criterion("A check whose program verifies reached code is to prove, and closes its gap", () => {
      const machine = sketch([["Disk", "implementation"], ["Runs", "check"], ["Doctor", "entry"]], [["Runs", "verifies", "Disk"], ["Runs", "runs", "Doctor"]])
      const found = Verified(machine, { shipped: [], reached: ["Disk"] }, { kinds: ["implementation"] })
      return refs(found) === "Runs" && found.gaps.length === 0
    })
    criterion("A check made by hand is not to prove here, and leaves the gap", () => {
      const hand = sketch([["Bowl", "implementation"], ["Phone", "check"]], [["Phone", "verifies", "Bowl"]])
      const found = Verified(hand, { shipped: [], reached: ["Bowl"] }, { kinds: ["implementation"] })
      return refs(found) === "" && found.gaps.join(" ") === "Bowl"
    })
    criterion("A node is to prove once, for the first reached node that brought it in", () => {
      const twice = sketch([["S", "scenario"], ["A", "entry"], ["B", "entry"]], [["S", "verifies", "A"], ["S", "verifies", "B"]])
      const [only, ...others] = Verified(twice, { shipped: [], reached: ["A", "B"] }, { kinds: ["entry"] }).obliged
      return others.length === 0 && only?.via === "A"
    })
  },
})

/** Criteria of the product served */
export const ServedCriteria = acceptance({
  accepts: Served,
  owner: "trame",
  criteria: (criterion) => {
    criterion("Served goes up to the goals and down to every requirement of them", () => refs(Served(fixture, shipping)) === "Ask Other Sub")
    criterion("Code that serves nothing obliges nothing", () => refs(Served(fixture, { shipped: [], reached: ["Words"] })) === "")
    criterion("A requirement met twice, going up or down, is to prove once", () => {
      const diamond = sketch([["S", "entry"], ["A", "requirement"], ["B", "requirement"], ["G", "goal"]],
        [["S", "serves", "A"], ["S", "serves", "B"], ["B", "refines", "A"], ["A", "refines", "G"], ["B", "refines", "G"]])
      return refs(Served(diamond, { shipped: [], reached: ["S"] })) === "A B"
    })
  },
})

/** Criteria of the decisions applied */
export const AppliedCriteria = acceptance({
  accepts: Applied,
  owner: "trame",
  criteria: (criterion) => {
    criterion("The ADRs a reached node applies are to prove", () => refs(Applied(fixture, shipping)) === "Why")
  },
})

/** Criteria of the data reviewed */
export const ReviewedCriteria = acceptance({
  accepts: Reviewed,
  owner: "trame",
  criteria: (criterion) => {
    criterion("The reviews of the data carried are to prove", () => refs(Reviewed(fixture, shipping)) === "PosesReviewed" && Reviewed(fixture, shipping).gaps.length === 0)
    criterion("A carried dataset nothing reviews is a gap", () => Reviewed(sketch([["Poses", "dataset"]], []), { shipped: [], reached: ["Poses"] }).gaps.join() === "Poses")
  },
})

/** Criteria of the artefacts checked */
export const CheckedCriteria = acceptance({
  accepts: Checked,
  owner: "trame",
  criteria: (criterion) => {
    criterion("Checked by programs takes the checks a program runs", () => refs(Checked(fixture, shipping, { by: "programs" })) === "Opens")
    criterion("Checked by all takes the checks by hand too", () => refs(Checked(fixture, shipping, { by: "all" })) === "Opens Phone")
    criterion("What is on an artefact without being a check is not to prove", () => {
      const noted = sketch([["Page", "artifact"], ["Opens", "check"], ["Note", "review"]], [["Opens", "on", "Page"], ["Note", "on", "Page"]])
      return refs(Checked(noted, shipping, { by: "all" })) === "Opens"
    })
  },
})

/** Criteria of the rules held */
export const RuledCriteria = acceptance({
  accepts: Ruled,
  owner: "trame",
  criteria: (criterion) => {
    criterion("Ruled takes the project's rules, not a library's", () => refs(Ruled(fixture)) === "Rule")
  },
})

/** Criteria of the packages safe */
export const SafeCriteria = acceptance({
  accepts: Safe,
  owner: "trame",
  criteria: (criterion) => {
    criterion("Safe takes the packages the reached code uses", () => refs(Safe(fixture, shipping)) === "Three")
  },
})
