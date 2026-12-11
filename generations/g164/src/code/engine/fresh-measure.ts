// What a project's scenarios run, measured in a fresh process (since g158): the engine the project pins started again
// with its command measure, in the project's directory, at its date. V8 counts that process's code from its start, and
// only that process's: a build counts nothing, and runs as fast as before. What it prints is the measure, as JSON. It
// is the pinned engine, through the launcher (since g160): during an advance the candidate runs the shipment, and the
// candidate's code is Trame's code as it is, which it would have run before counting began; the generation in place
// runs code of its own.

import type { Measure, ProvidedBy } from "../../../trame/kernel"
import type { OutputMessages } from "../../messages"
import type { TrameCommands } from "../../conventions"
import type { Api as RelaunchedApi } from "./relaunched"

export interface Deps {
  line: ProvidedBy<typeof TrameCommands>
  relaunch: RelaunchedApi
  messages: ProvidedBy<typeof OutputMessages>
  exitStatus: { success: number }
}

const body = (deps: Deps) => {
  const { line, messages } = deps

  /** The project at this root measured at this day, in a fresh process; why there is no measure, when there is none. */
  async function measure(root: string, today: string): Promise<Measure> {
    const { status, out, err } = await deps.relaunch.restarted([line.measure, line.at, today], root)
    if (status !== deps.exitStatus.success) return { nodes: [], error: (err || out).trim() || messages.compilationFailed() }
    try {
      return JSON.parse(out) as Measure
    } catch (e) {
      return { nodes: [], error: messages.unreadableOutput((e as Error).message) }
    }
  }

  return { measure }
}

export type Api = ReturnType<typeof body>
export default body
