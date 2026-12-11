// Compiling the graph at several dates. The compilation runs in a fresh process:
// the modules of the product are loaded afresh, and a compilation that fails takes nothing down with it.

import { BundleMode } from "../../../trame/kernel"
import type { ProvidedBy, Bundle } from "../../../trame/kernel"
import type { Clock } from "../../architecture"
import type { OutputMessages } from "../../messages"
import type { TrameCommands } from "../../conventions"
import type { Api as RelaunchedApi } from "./relaunched"

export interface Deps {
  line: ProvidedBy<typeof TrameCommands>
  relaunch: RelaunchedApi
  clock: Clock
  messages: ProvidedBy<typeof OutputMessages>
  exitStatus: { success: number }
}

const body = (deps: Deps) => {
  const { line, clock, messages } = deps
  const { success } = deps.exitStatus

  /** Compiles at today's date, then at each date where the graph may change, in a single fresh process. */
  async function makeBundle(root: string, today: string, mode: Bundle["mode"]): Promise<Bundle> {
    const generatedAt = clock.now().toISOString()
    // The engine relaunches itself, in the directory of the project (which is not necessarily that of the engine).
    // An export offers the last days of the project's history too; trame dev follows the dates the graph changes at.
    const { status, out, err } = await deps.relaunch.relaunched([line.payload, line.all, ...(mode === BundleMode.export ? [line.history] : []), line.at, today], root)
    if (status !== success) return { generatedAt, today, mode, dates: [], error: (err || out).trim() || messages.compilationFailed() }
    try {
      return { generatedAt, today, mode, dates: JSON.parse(out) as Bundle["dates"] }
    } catch (e) {
      return { generatedAt, today, mode, dates: [], error: messages.unreadableOutput((e as Error).message) }
    }
  }

  return { makeBundle }
}

export type Api = ReturnType<typeof body>
export default body
