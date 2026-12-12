import {
  defineKind, field, optional, edge, hole, doc, keysOf, edgesOf, REMOVE, DateRole, Validity, KindName, ResolutionKind, ChangeWay,
  type AnyNode, type Node, type Resolution, HoleCode,
} from "../trame/kernel"
import { approval } from "./approval"
import words from "./words"

const say = words()

const fields = {
  owner: field.owner(say.adrDecidedBy()),
  why: field.text(say.amendmentReason()),
  path: field.text(say.removalPath()),
  from: optional(field.date(say.amendmentInForceFrom(), DateRole.start)),
  until: optional(field.date(say.amendmentUntil(), DateRole.end)),
}
const F = keysOf(fields)
const edges = {
  removes: edge.amends({ label: say.removalRemoves(), inverse: say.removalRemovedBy() }),
}
const E = keysOf(edges)

/**
 * A removal (since g166): takes one part out of another node's value, for a period or from a day on. An amendment
 * redefines a part, a repeal takes the whole node out of the graph in force; a removal takes a part out, which nothing
 * then decides: a key of a decided value nothing reads any more. Its target's owner approves it, as an amendment.
 */
const kind = defineKind({
  name: KindName.removal,
  label: { one: say.removalRemoval(), many: say.removalRemovals() },
  history: true,
  fields,
  edges,
  /** A removal is a record (D1): once published, nothing of it changes; a new one says another. */
  statement: ChangeWay.stated,
  changes: {
    [F.owner]: ChangeWay.stated, [F.why]: ChangeWay.stated, [F.path]: ChangeWay.stated, [F.from]: ChangeWay.stated, [F.until]: ChangeWay.stated,
    [E.removes]: ChangeWay.stated,
  },

  activeAt: (self, g) => (!self.from || self.from <= g.today) && (!self.until || g.today <= self.until),

  /** The part at its path, removed; a path that leads to the whole node is a repeal's business, and claims nothing. */
  claims: (self, g) => {
    const path = self.field(F.path)
    return g.lib.values.isText(path) && !g.lib.references.isWholeNode(path) ? [{ target: self.removes, path, value: REMOVE }] : []
  },

  /** Two removals of the same part have the same effect: a duplicate, not a conflict. */
  resolve(_target, claims): Resolution {
    const by = [...new Map(claims.map((c) => [c.by.node, c.by])).values()].sort((a, b) => a.ref.localeCompare(b.ref))
    return { kind: ResolutionKind.apply, order: by, reason: say.removalDuplicates() }
  },

  holes(self, g) {
    const target = self.removes
    if (!target) return []
    const path = self.field(F.path)
    if (!g.lib.values.isText(path) || g.lib.references.isWholeNode(path)) return [hole.error(HoleCode.removalOfTheWholeNode, say.removalOfTheWholeNode(), self.owner)]
    // Who answers for what it removes approves it, unless they wrote it.
    const owner = target.owner
    const approved = owner === undefined || owner === self.owner || g.from(self).in(edgesOf(approval).approves).nodes().some((a) => a.owner === owner)
    return [
      target.base(path) === undefined && hole.error(HoleCode.removalOfNothing, say.removalOfNothing(path, target.title), self.owner),
      !approved && hole.warning(HoleCode.amendmentAwaitsApproval, say.amendmentAwaitsApproval(owner, target.title), owner),
    ]
  },

  render(self, g) {
    const target = self.removes
    const state = self.active ? Validity.inForce : self.from && g.today < self.from ? Validity.notYet : Validity.noLonger
    const path = self.field(F.path)
    if (!target || !g.lib.values.isText(path)) return [doc.validity(state, self.from, self.until)]
    return [
      doc.validity(state, self.from, self.until),
      doc.table([say.removalWhatGoes(), say.amendmentBefore()], [[[doc.ident(path)], [doc.value(target.base(path))]]]),
    ]
  },
})

interface RemovalMeta {
  owner: string
  why: string
  from?: string
  until?: string
}

/** Removes a part of a node's value: `path` leads to it from the node (value.pullRequest.merge). */
export function removal(target: AnyNode, path: string, m: RemovalMeta): Node<"removal"> {
  return kind({ removes: target, path, ...m })
}

export const removalKind = kind
