// A measure recorded (since g158): what the scenarios ran of each node measured, as evidence of the actor who asked it,
// sealed as the SDLC's evidence is, in the project's file of measures, each node's in place of its measure before (a
// measure speaks of the code as it was when it was measured). Refused to an actor the graph does not declare, when it
// declares some, and when the measure could not be made. It writes nothing: the command that asks records the text.

import { BranchRun, EvidenceSource, SignatureType } from "../../../trame/kernel"
import type { Measure, ProvidedBy } from "../../../trame/kernel"
import type { FileReading, Layout, Paths } from "../../architecture"
import type { CommandMessages } from "../../messages"
import type { Signatures } from "#judgment/seals"
import type { NodeEncodings } from "#std/system"
import type { Counts } from "#std/algebra"
import type { Entry } from "./sdlc-evidence"

export interface Deps {
  layout: Layout
  /** The name of the file of measures, in the project's evidence. */
  records: { file: string }
  reading: FileReading
  paths: Paths
  encodings: ProvidedBy<typeof NodeEncodings>
  json: { indentation: number }
  signatures: Signatures
  counts: ProvidedBy<typeof Counts>
  messages: ProvidedBy<typeof CommandMessages>
}

/** A measure recorded: why it is refused, or the file of measures with it, and how many nodes it records. */
export type Recorded =
  | { refused: string; file?: undefined; text?: undefined; recorded?: undefined }
  | { refused?: undefined; file: string; text: string; recorded: number }

const body = (deps: Deps) => {
  const { layout, reading, signatures, counts, messages } = deps

  /** The file of measures where it is now, the nodes of this measure in place of their measures before. */
  function recorded(root: string, today: string, measure: Measure, by: string, actors: readonly string[]): Recorded {
    if (measure.error !== undefined) return { refused: measure.error }
    if (counts.any(actors) && !actors.includes(by)) return { refused: messages.measureByUndeclared(by) }
    const file = deps.paths.join(root, layout.evidence, deps.records.file + layout.evidenceExtension)
    const entries = measure.nodes.map((n): Entry => {
      const e: Entry = {
        node: n.node, source: EvidenceSource.measured, at: today, by, fingerprint: n.fingerprint, scenarios: n.scenarios,
        // What it found: how many branches the project asks to be run each way that the scenarios do not.
        value: n.branches.filter((b) => b.asked && b.run !== BranchRun.both).length,
        ran: n.branches.map(({ line, column, run, left, unwrittenLeft }) => ({ line, column, run, left, ...(unwrittenLeft ? { unwrittenLeft } : {}) })),
        signature: SignatureType.attribution,
      }
      return { ...e, seal: signatures.seal({ ...e }) }
    })
    const before = reading.existsSync(file) ? (JSON.parse(reading.readFileSync(file, deps.encodings.utf8)) as Entry[]) : []
    const measured = new Set(entries.map((e) => e.node))
    const kept = [...before.filter((e) => !measured.has(e.node)), ...entries].sort((a, b) => a.node.localeCompare(b.node))
    return { file, text: JSON.stringify(kept, undefined, deps.json.indentation), recorded: entries.length }
  }

  return { recorded }
}

export type Api = ReturnType<typeof body>
export default body
