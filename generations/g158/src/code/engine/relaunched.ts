// The engine started again in a fresh process, in a project's directory (since g158; the date bundle's until then): its
// modules read afresh, a failure taking nothing down with it. What it prints, decoded as a stream (a character split
// over two chunks must not become "�"), and the status it ends with, once it closes.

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

  /** The engine started again with these arguments, in this directory: what it printed once it closes. */
  function relaunched(args: string[], root: string): Promise<Ended> {
    return new Promise((resolve) => {
      const child = deps.currentProcess.relaunch(args, root)
      const outChunks: string[] = []
      const errChunks: string[] = []
      child.stdout!.setEncoding(encodings.utf8)
      child.stderr!.setEncoding(encodings.utf8)
      child.stdout!.on(events.data, (d: string) => outChunks.push(d))
      child.stderr!.on(events.data, (d: string) => errChunks.push(d))
      child.on(events.close, (status: number | null) => resolve({ status, out: concat(outChunks), err: concat(errChunks) }))
    })
  }

  return { relaunched }
}

export type Api = ReturnType<typeof body>
export default body
