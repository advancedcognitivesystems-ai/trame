import { defineView, doc, BranchClass, ViewGroup, ViewName, type BranchInfo, type Inline, type View } from "../trame/kernel"
import { branchClassWords as classWords, branchTestWords as testWords } from "../kinds/scenario"
import words from "./words"

const say = words()

/**
 * The classes whose every branch is listed, with its place: those a decided value decides; the others (the product's
 * data, the answers, the body's own workings) are counted by node, each node's card listing its own.
 */
const listed = new Set<BranchClass>([BranchClass.word, BranchClass.rule, BranchClass.decided])

/**
 * Switches (since g155): every branch of the project's code, classed by what decides it, in the order of what each
 * class asks: a word of a decision compared (a strategy hidden in the body, refused), a rule, the product's data, a
 * decided value alone, an answer, the body's own workings.
 */
export default defineView({
  name: ViewName.switches,
  label: say.switchesTitle(),
  group: ViewGroup.document,
  run(c) {
    const { counts, positions, punctuation } = c.lib
    const title = say.switchesTitle()
    if (!c.branches) return { title, blocks: [doc.para(say.switchesUnread())] }
    const all = c.branches().filter((b) => b.node.library === undefined)
    if (counts.isEmpty(all)) return { title, blocks: [doc.para(say.switchesNone())] }
    const order = Object.values(BranchClass)
    const of = (cls: BranchClass) => all.filter((b) => b.class === cls)
    const place = (b: BranchInfo) => doc.ident(positions.reference(b.file, b.line))
    const by = (b: BranchInfo): Inline[] =>
      counts.any(b.reads) ? b.reads.flatMap((v, i) => [...(i ? [punctuation.items] : []), doc.ref(v)]) : [punctuation.absent]
    const listedRows = (bs: BranchInfo[]): Inline[][][] =>
      bs.map((b) => [[doc.ref(b.node)], [place(b)], [testWords[b.test]()], [doc.ident(b.condition)], by(b)])
    const countedRows = (bs: BranchInfo[]): Inline[][][] => {
      const byNode = new Map<string, { node: View; n: number }>()
      for (const b of bs) byNode.set(b.node.ref, { node: b.node, n: (byNode.get(b.node.ref)?.n ?? counts.zero) + counts.one })
      return [...byNode.values()].map(({ node, n }) => [[doc.ref(node)], [String(n)]])
    }
    const sections = order.filter((cls) => counts.any(of(cls))).map((cls) => doc.section(classWords[cls].name(), [
      doc.para(classWords[cls].meaning()),
      listed.has(cls)
        ? doc.table([say.switchesNode(), say.switchesPlace(), say.switchesTest(), say.switchesCondition(), say.switchesDecidedBy()], listedRows(of(cls)))
        : doc.table([say.switchesNode(), say.switchesCount()], countedRows(of(cls))),
    ], cls))
    const nodes = new Set(all.map((b) => b.node.ref))
    return {
      title,
      intro: [say.switchesIntro(), doc.date(c.today), say.switchesIntroMore()],
      blocks: [
        doc.summary(say.switchesSummary(all.length, nodes.size, of(BranchClass.word).length)),
        doc.table([say.switchesClass(), say.switchesMeaning(), say.switchesCount()],
          order.map((cls) => [[classWords[cls].name()], [classWords[cls].meaning()], [String(of(cls).length)]])),
        ...sections,
      ],
    }
  },
})
