import { defineKind, field, optional, edge, optionalEdge, hole, doc, keysOf, AnyTarget, Status, KindName, EdgeName, ChangeWay, ReasonField, AdrEdge, EvidenceSource, type Block, type Lib, type Node, type View, HoleCode } from "../trame/kernel"
import words from "./words"

const say = words()

/** What a choice says of itself: why the question arose, what follows from it, what was rejected and why. */
export const reasonFields = {
  [ReasonField.context]: field.text(say.adrContext()),
  [ReasonField.consequences]: optional(field.text(say.adrConsequences())),
  [ReasonField.rejected]: optional(field.map(say.adrRejected())),
}
const F = keysOf(reasonFields)
/** The reasons a choice renders itself. */
export const reasonsShown = [F.context, F.consequences, F.rejected]

const fields = { owner: field.owner(say.adrDecidedBy()), ...reasonFields }

const edges = {
  [EdgeName.serves]: optionalEdge(edge.many([KindName.goal], { label: say.adrServes(), inverse: say.adrServedBy() })),
  [EdgeName.appliedBy]: optionalEdge(edge.many([AnyTarget], { label: say.adrAppliedBy(), inverse: say.adrApplies() })),
  /** The architecture decisions of a library this one takes as its own (E3): their reasons are the project's too. */
  [AdrEdge.adopts]: optionalEdge(edge.many([KindName.adr], { label: say.adrAdopts(), inverse: say.adrAdoptedBy() })),
}
const E = keysOf(edges)

/** Offered here and chosen nowhere: a realization, a pattern or a composition (since g139) without a status, judged where it is chosen. */
const offered = (v: View) => v.status === undefined && (v.kind === KindName.implementation || v.kind === KindName.pattern || v.kind === KindName.binding)

/** A text field, or nothing. */
const textOf = (lib: Lib, x: unknown): string => (lib.values.isText(x) ? x : lib.texts.empty)

/**
 * The reasons of a choice, as an architecture decision and a technical choice give them: its context, what follows
 * from it, and the options it rejected with why.
 */
export function reasonsOf(self: View, lib: Lib): Block[] {
  const rejected = self.field(F.rejected)
  const options = lib.values.isObject(rejected) ? Object.entries(rejected as Record<string, unknown>) : []
  const blocks: Block[] = [doc.para(say.adrContext2(), textOf(lib, self.field(F.context)))]
  const consequences = textOf(lib, self.field(F.consequences))
  if (consequences) blocks.push(doc.para(say.adrConsequences2(), consequences))
  if (lib.counts.any(options)) blocks.push(doc.table([say.adrRejected(), say.adrWhy()], options.map(([option, why]) => [[option], [textOf(lib, why)]])))
  return blocks
}

/**
 * An architecture decision: a choice that shapes the product without being a value (the language a graph is written in,
 * what may touch the platform, how a program is checked before it is written). Its title says what was decided and its
 * description how; it says why the question arose (its context), what follows from it, and what was rejected and why.
 * The nodes that apply it are its evidence: a rule that checks it, a function that realises it, a scenario that plays
 * it. Its status is theirs: violated if one of them is violated, held when each one that has a status holds, unknown
 * while one does not (evidence awaited). Applied only by what is offered here and chosen nowhere (a library's adapter,
 * its pattern), it has none: it is judged where it is chosen. Applied only by nodes that can never have a status (ports,
 * decisions), nothing can prove it as it is written: an error of the graph. Nothing applying it is a wish, not yet a
 * decision. A project's decision may adopt a library's (E3): it takes the library's reasons as its own, and applies the
 * choices it makes with what the library offers; a project's own decision is applied, never adopted. Its owner adopts
 * them by a record of evidence, tied to what they say then (since g141): until it is given, and once a version of the
 * library changes them, the owner is warned, to adopt again or decide otherwise.
 */
const kind = defineKind({
  name: KindName.adr,
  label: { one: say.adrArchitectureDecision(), many: say.adrArchitectureDecisions() },
  renderOwns: reasonsShown,
  fields,
  edges,
  /** An architecture decision is stated (D1): once published, a new one that repeals it says another, as ADRs are superseded. */
  statement: ChangeWay.stated,
  changes: { [F.context]: ChangeWay.stated, [F.consequences]: ChangeWay.stated, [F.rejected]: ChangeWay.stated },

  /** What it adopts, as its code is now (since g141): what its owner's adoption is tied to. */
  evaluate: (self, g): Adopted | undefined => {
    const adopted = g.from(self).out(E.adopts).nodes()
    return g.lib.counts.any(adopted) ? { adopted: g.code?.(adopted) } : undefined
  },

  holes: (self, g) => {
    // Its own is a decision of the project that declares it: a library's decision that adopts another library's adopts it
    // in every project that imports it, the one that declares the decision adopted included.
    const adoptedOwn = g.from(self).out(E.adopts).nodes().filter((a) => a.library === self.library)
      .map((a) => hole.error(HoleCode.adoptionNotOfALibrary, say.adrAdoptsOwn(a.title), self.owner))
    // An adoption is its owner's act, recorded as evidence and tied to what it adopted (since g141): none yet, or what it
    // adopted has changed since (a library's version moved), its owner adopts again or decides otherwise.
    const adopted = g.from(self).out(E.adopts).nodes().filter((a) => a.library !== self.library)
    const now = g.lib.counts.any(adopted) ? g.code?.(adopted) : undefined
    const last = g.lib.sequences.last(self.evidence.filter((e) => e.source === EvidenceSource.adopted))
    const adoption = g.lib.counts.isEmpty(adopted) ? [] : last === undefined
      ? [hole.warning(HoleCode.adoptionAwaited, say.adrAdoptionAwaited(g.lib.texts.concat(g.lib.lists.conjunction(adopted.map((a) => a.title))), self.ref, self.owner), self.owner)]
      : now !== undefined && last.fingerprint !== now
        ? [hole.warning(HoleCode.adoptionStale, say.adrAdoptionStale(g.lib.dates.format(last.at), self.ref, self.owner), self.owner)]
        : []
    const appliers = g.from(self).out(E.appliedBy).nodes()
    if (g.lib.counts.isEmpty(appliers)) return [...adoptedOwn, ...adoption, hole.warning(HoleCode.adrNotApplied, say.adrNothingAppliesItYetAWish(), self.owner)]
    return [...adoptedOwn, ...adoption, appliers.every((v) => v.status === undefined && !offered(v)) && hole.error(HoleCode.adrUnprovable, say.adrNothingProvableAppliesIt(), self.owner)]
  },

  status(self, g) {
    const appliers = g.from(self).out(E.appliedBy).nodes()
    const all = appliers.map((v) => v.status).filter((s): s is Status => s !== undefined)
    if (g.lib.counts.isEmpty(all)) return appliers.some(offered) ? undefined : Status.unknown
    if (all.includes(Status.violated)) return Status.violated
    if (all.includes(Status.blocked)) return Status.blocked
    return all.every((s) => s === Status.held) ? Status.held : Status.unknown
  },

  render: (self, g) => reasonsOf(self, g.lib),
})

/** What an architecture decision that adopts others gives (since g141): the fingerprint of what it adopts, as it is. */
interface Adopted {
  adopted?: string
}

interface AdrInput {
  owner: string
  context: string
  consequences?: string
  rejected?: Record<string, string>
  serves?: readonly Node<"goal">[]
  appliedBy?: readonly Node[]
  /** A library's architecture decisions this one adopts (E3). */
  adopts?: readonly Node<"adr">[]
}

/** `adr({ owner, context, consequences, rejected: { option: "why not" }, serves: [Goal], appliedBy: [Rule, Function], adopts: [LibraryAdr] })` */
export function adr(input: AdrInput): Node<"adr"> {
  return kind(input as never) as never
}

export const adrKind = kind
