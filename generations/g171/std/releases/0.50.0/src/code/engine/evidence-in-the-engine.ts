// The project's evidence, on a machine: recorded by the engine for the project it prepared to find the command (since
// g149), read when the command asks. Run without an engine, it has none; run by a generation before g149, nothing comes
// back, and it says so.

import { runningEngine } from "#trame/kernel"
import type { BodyOf, BroughtBack } from "#trame/kernel"
import type { EvidenceInTheEngine } from "../../engine"

const body: BodyOf<typeof EvidenceInTheEngine> = ({ say }) => ({
  bringBack: async (brought: BroughtBack) => {
    const engine = runningEngine()
    if (!engine) throw new Error(say.noEngine())
    const prepared = engine.api.prepared()
    if (!prepared) throw new Error(say.nothingPrepared())
    if (prepared.bringBack === undefined) return { refused: say.noWayBack() }
    return prepared.bringBack(brought)
  },
})

export default body
