// The engine started again in a fresh process, in a project's directory (since g158; the date bundle's until then): its
// modules read afresh, a failure taking nothing down with it. Relaunched, it is this same program (whichever engine is
// running); restarted (since g160), the engine the project pins, through the launcher that started this one. What it
// prints, decoded as a stream (a character split over two chunks must not become "�"), and the status it ends with,
// once it closes.

import type { ProvidedBy } from "../../../trame/kernel"
import type { Process } from "../../architecture"
import type { Texts } from "#std/algebra"
import type { NodeEncodings, NodeEvents } from "#std/system"

export interface Deps {
  encodings: ProvidedBy<typeof NodeEncodings>
  events: ProvidedBy<typeof NodeEvents>
  currentProcess: Process
  texts: ProvidedBy<typeof Texts>
}

/** What the engine started again printed, on each output, and the status it ended with (none when a signal ended it). */
export interface Ended {
  status: number | null
  out: string
  err: string
}

const body = (deps: Deps) => {
  const { encodings, events } = deps
  const { concat } = deps.texts

  /** What a process started prints, once it closes. */
  const ended = (child: ReturnType<Process["relaunch"]>): Promise<Ended> =>
    new Promise((resolve) => {
      const outChunks: string[] = []
      const errChunks: string[] = []
      child.stdout!.setEncoding(encodings.utf8)
      child.stderr!.setEncoding(encodings.utf8)
      child.stdout!.on(events.data, (d: string) => outChunks.push(d))
      child.stderr!.on(events.data, (d: string) => errChunks.push(d))
      child.on(events.close, (status: number | null) => resolve({ status, out: concat(outChunks), err: concat(errChunks) }))
    })

  return {
    /** This same engine started again with these arguments, in this directory: what it printed once it closes. */
    relaunched: (args: string[], root: string): Promise<Ended> => ended(deps.currentProcess.relaunch(args, root)),
    /**
     * The engine the project pins, started through the launcher with these arguments, in this directory (since g160):
     * during an advance, the generation in place, whose code is not the candidate's being measured.
     */
    restarted: (args: string[], root: string): Promise<Ended> => ended(deps.currentProcess.restart(args, root)),
  }
}

export type Api = ReturnType<typeof body>
export default body
