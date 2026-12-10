// The small project, served, in the scenarios of the page's commands: compiled once by the engine that plays them; its
// bundle holds the day of the line only, its payload made in this process (on a machine, a fresh process of the engine
// compiles every date); its watch follows nothing and says what it would; an amendment is refused, and so is evidence
// given; the page's program is a sample. Its measure finds nothing (on a machine, a fresh process of the engine counts
// what the scenarios run: a scenario starts no process), and is recorded nowhere (0.8.1).

import { runningEngine } from "#trame/kernel"
import type { AmendmentAnswer, BodyOf, Bundle, BundleMode, CompiledProject, EngineApi, EvidenceAnswer, Measure, MeasureAnswer } from "#trame/kernel"
import type { TheSmallProjectServed } from "../../scenarios"

const body: BodyOf<typeof TheSmallProjectServed> = ({ chosen, sample, say }) => {
  const api = (): EngineApi => {
    const engine = runningEngine()
    if (!engine) throw new Error(say.noEngine())
    return engine.api
  }
  const served = async (): Promise<CompiledProject> => {
    const c = await api().compile(chosen.root, chosen.today)
    const bundle = async (mode: BundleMode): Promise<Bundle> =>
      ({ generatedAt: sample.instant, today: c.today, mode, dates: [{ date: c.today, payload: await c.payload((await c.documents()).documents) }] })
    const amend = async (): Promise<AmendmentAnswer> => ({ refused: sample.refused, lines: [] })
    const evidence = async (): Promise<EvidenceAnswer> => ({ refused: sample.unrecorded })
    const measure = async (): Promise<Measure> => ({ nodes: [] })
    const recordMeasure = async (): Promise<MeasureAnswer> => ({ refused: sample.unrecorded })
    return { ...c, bundle, watch: () => sample.watched, amend, evidence, measure, recordMeasure }
  }
  let compiled: Promise<CompiledProject> | undefined
  return {
    layout: () => api().layout,
    compiled: () => (compiled ??= served()),
    page: async () => sample.script,
    program: () => sample.program,
  }
}

export default body
