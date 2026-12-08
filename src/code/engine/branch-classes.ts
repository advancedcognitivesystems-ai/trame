// How a branch of a body is classed (since g155): from what its condition reads and what each parameter brings, as the
// graph says (the kind of the node passed under it, and whether it is read for a value it holds or called). A decided
// value compared with a word is a strategy hidden in the body; a decided value against data, a rule; data alone (what
// the body receives, what a port answers with it), the product's; a decided value alone, a flag or a threshold; an
// answer alone, or a failure caught, what the world said; nothing the graph passes, the body's own workings.

import { BranchClass, BranchForm, BranchTest, DependencyGives, ParameterRead, type Severity } from "../../../trame/kernel"
import type { BranchFound, Operand } from "./static-analysis"
import type { Counts } from "#std/algebra"
import type { ProvidedBy } from "../../../trame/kernel"

export interface Deps {
  gives: { kinds: Readonly<Record<string, DependencyGives>>; settings: DependencyGives; otherwise: DependencyGives }
  refused: { classes: readonly BranchClass[]; severity: Severity }
  counts: ProvidedBy<typeof Counts>
}

/** What a parameter brings, by its key and how it is read; nothing for one the graph does not pass (a constant of the node). */
export type Brings = (parameter: string, by: ParameterRead) => DependencyGives | undefined

/** A branch classed: its class, its test, and the parameters whose values decide it (what is decided, what answers). */
export interface Classed {
  class: BranchClass
  test: BranchTest
  decidedBy: string[]
}

/** The tests a comparison may make, the first that a branch makes being its test when it compares no word. */
const tests = [BranchTest.presence, BranchTest.threshold, BranchTest.membership, BranchTest.equality]

const body = ({ gives, refused, counts }: Deps) => {
  /** What a dependency brings, by the kind of its node; a value read of a port that does nothing to the world is a setting. */
  const brought = (kind: string, effectless: boolean, by: ParameterRead): DependencyGives =>
    effectless && by === ParameterRead.member ? gives.settings : gives.kinds[kind] ?? gives.otherwise

  const classed = (found: BranchFound, brings: Brings): Classed => {
    const of = (o: Operand) => o.reads.map((r) => brings(r.parameter, r.by) ?? DependencyGives.constant)
    /** A side that reads only what is decided (and constants), and something decided. */
    const decidedOnly = (o: Operand) => !o.input && of(o).includes(DependencyGives.decided) && of(o).every((g) => g === DependencyGives.decided || g === DependencyGives.constant)
    /** A side that is fixed, or reads only constants. */
    const constant = (o: Operand) => !o.input && (o.fixed || (counts.any(o.reads) && of(o).every((g) => g === DependencyGives.constant)))
    const word = found.comparisons.some((c) => c.test === BranchTest.equality && c.sides.some(decidedOnly) && c.sides.some(constant))
    const made = new Set(found.comparisons.map((c) => c.test))
    const test = word ? BranchTest.word : tests.find((t) => made.has(t)) ?? BranchTest.truth
    const all = of(found.reads)
    const decided = all.includes(DependencyGives.decided)
    const answered = all.includes(DependencyGives.answer)
    const data = found.reads.input || answered
    const cls = found.form === BranchForm.catch ? BranchClass.answer
      : word ? BranchClass.word
      : decided && data ? BranchClass.rule
      : found.reads.input ? BranchClass.business
      : answered ? BranchClass.answer
      : decided ? BranchClass.decided
      : BranchClass.internal
    const deciding = new Set([DependencyGives.decided, DependencyGives.answer] as DependencyGives[])
    const decidedBy = [...new Set(found.reads.reads.filter((r) => deciding.has(brings(r.parameter, r.by) ?? DependencyGives.constant)).map((r) => r.parameter))]
    return { class: cls, test, decidedBy }
  }

  /** The severity a branch of a class is refused with; none for a class only catalogued. */
  const refusal = (c: BranchClass): Severity | undefined => (refused.classes.includes(c) ? refused.severity : undefined)

  return { brought, classed, refusal }
}

export type Api = ReturnType<typeof body>
export default body
