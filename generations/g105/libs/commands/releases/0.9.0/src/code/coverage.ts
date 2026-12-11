// trame coverage --by <actor> [--at <date>] (0.8.0, on g158): what the scenarios of the project at hand run, measured
// by the engine in a process of its own (V8 counts it from its start; a build counts nothing), then recorded as the
// evidence of the actor who asks, which every build reads while the code is as it was measured. It says how many nodes
// it measured and where it recorded them, then, node by node, the branches the project asks to be run each way that
// the scenarios do not. A project the engine compiled for a scenario is measured and recorded nowhere.

import { BranchRun } from "#trame/kernel"
import type { BodyOf, MeasuredBranch } from "#trame/kernel"
import type { CommandRequest } from "#trame/kinds/entry-point"
import type { Coverage } from "../commands"

const body: BodyOf<typeof Coverage> = ({ project, lines, say, exit, counts, values }) => async (req) => {
  const { by } = (req as CommandRequest).body?.options ?? {}
  if (!values.isText(by)) return { status: exit.failure, body: [say.coverageNeedsBy()] }
  const compiled = await project.compiled()
  if (!compiled.measure) return { status: exit.failure, body: [say.coverageUnmeasured()] }
  const measure = await compiled.measure()
  if (measure.error !== undefined) return { status: exit.failure, body: [measure.error] }
  const answer = compiled.recordMeasure ? await compiled.recordMeasure(measure, { by }) : undefined
  if (answer?.refused !== undefined) return { status: exit.failure, body: [answer.refused] }
  const left = (branches: readonly MeasuredBranch[]) => branches.filter((b) => b.asked && b.run !== BranchRun.both)
  const short = measure.nodes.filter((n) => counts.any(left(n.branches)))
  const heading = say.coverageHeading(measure.nodes.length, short.flatMap((n) => left(n.branches)).length, by, answer?.file)
  return {
    status: exit.success,
    body: [
      heading,
      ...short.flatMap((n) => [
        lines.indent + say.coverageNode(n.title, n.owner),
        ...left(n.branches).map((b) => lines.indent + lines.indent + say.coverageBranch(b.condition, b.file, b.at, b.run === BranchRun.never, b.left, b.unwrittenLeft === true)),
      ]),
    ],
  }
}

export default body
