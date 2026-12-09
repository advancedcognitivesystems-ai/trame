import { defineView, doc, BranchClass, BranchRun, ViewGroup, ViewName, type BranchInfo, type Inline, type View } from "../trame/kernel"
import { branchClassWords as classWords, branchTestWords as testWords, branchRunWords as runWords } from "../kinds/scenario"
import kindWords from "../kinds/words"
import words from "./words"

const say = words()
const kinds = kindWords()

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
    const run = (b: BranchInfo) => (b.run === undefined ? kinds.branchRunUnmeasured() : runWords[b.run]())
    const listedRows = (bs: BranchInfo[]): Inline[][][] =>
      bs.map((b) => [[doc.ref(b.node)], [place(b)], [testWords[b.test]()], [doc.ident(b.condition)], by(b), [run(b)]])
    const countedRows = (bs: BranchInfo[]): Inline[][][] => {
      const byNode = new Map<string, { node: View; n: number; both: number }>()
      for (const b of bs) {
        const seen = byNode.get(b.node.ref)
        byNode.set(b.node.ref, {
          node: b.node, n: (seen?.n ?? counts.zero) + counts.one, both: (seen?.both ?? counts.zero) + (b.run === BranchRun.both ? counts.one : counts.zero),
        })
      }
      return [...byNode.values()].map(({ node, n, both }) => [[doc.ref(node)], [String(n)], [String(both)]])
    }
    const sections = order.filter((cls) => counts.any(of(cls))).map((cls) => doc.section(classWords[cls].name(), [
      doc.para(classWords[cls].meaning()),
      listed.has(cls)
        ? doc.table([say.switchesNode(), say.switchesPlace(), say.switchesTest(), say.switchesCondition(), say.switchesDecidedBy(), say.switchesRun()], listedRows(of(cls)))
        : doc.table([say.switchesNode(), say.switchesCount(), say.switchesRunBothWays()], countedRows(of(cls))),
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
