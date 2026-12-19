// What a person may do, through the engine's API, to the project a command runs for (since g159; the dispatch's until
// then): amend a value, give evidence, bring back what a run elsewhere recorded, record a measure of what the scenarios
// run. Each is refused with what refuses it, or recorded where the project's records go, the day the project was
// prepared at. Only a command writes: it hands over where an amendment goes and how a file is written. The dispatch
// gives them to a command of the project, trame ship to a check whose program runs in the engine (a measure recorded
// by the shipment that requires it).

import { ActorField, KindName } from "../../../trame/kernel"
import type { ProvidedBy } from "../../../trame/kernel"
import type { AmendmentPlace, Paths } from "../../architecture"
import type { Acts, Ctx, Options } from "./preparation"
import type { Api as AmendingApi } from "./amending"
import type { Api as GivingApi } from "./giving"
import type { Api as BringingApi } from "./bringing"
import type { Api as SdlcApi } from "./sdlc-evidence"
import type { Api as MeasureRecordsApi } from "./measure-records"
import type { Api as SealingApi } from "./sealing"
import type { TextFile } from "#std/text"
import type { ValueTypes } from "#std/algebra"

export interface Deps {
  amending: AmendingApi
  giving: GivingApi
  bringing: BringingApi
  sdlc: SdlcApi
  measures: MeasureRecordsApi
  /** How the records an act writes are sealed: the project's ways, then the engine's (C4, since g161). */
  sealing: SealingApi
  paths: Paths
  values: ProvidedBy<typeof ValueTypes>
  file: ProvidedBy<typeof TextFile>
}

/** How the command that gives the acts writes a file: its directory made first. */
export type Write = (file: string, text: string) => void

const body = (deps: Deps) => {
  const { paths, file } = deps

  /** The acts on the project a command runs for, as prepared: what each records, it writes with the command's writer. */
  function actsFor(o: Options, ctx: Ctx, place: AmendmentPlace, write: Write): Acts {
    return {
      amend: (asked) => deps.amending.amend(o, asked, place),
      // Evidence a person gives from the page, recorded as trame evidence records it.
      evidence: async (asked) => {
        const gives = deps.giving.give(ctx, { ...asked, today: o.today })
        if (gives.refused !== undefined) return { refused: gives.refused.join(file.endOfLine) }
        const added = deps.sdlc.added(o.root, gives.entries, await deps.sealing.sealer(ctx.c, o.root, o.envName))
        write(added.file, added.text)
        return { recorded: gives.entries.length, file: paths.relative(o.root, added.file) }
      },
      // What a run elsewhere recorded, added as trame ship would have recorded it (D2).
      bringBack: async (brought) => {
        const brings = deps.bringing.bring(o.root, brought)
        if (brings.refused !== undefined) return { refused: brings.refused.join(file.endOfLine) }
        if (brings.entries.length) {
          const added = deps.sdlc.added(o.root, brings.entries, await deps.sealing.sealer(ctx.c, o.root, o.envName))
          write(added.file, added.text)
        }
        for (const d of brings.dossiers) write(d.file, d.text)
        return { records: brings.entries.length, dossiers: brings.dossiers.length }
      },
      // A measure of what the scenarios run, as the evidence of the actor who asked it (since g158).
      recordMeasure: async (measure, asked) => {
        const actors = ctx.c.graph.all(KindName.actor).nodes().map((v) => v.field(ActorField.handle)).filter(deps.values.isText)
        const r = deps.measures.recorded(o.root, o.today, measure, asked.by, actors, await deps.sealing.sealer(ctx.c, o.root, o.envName))
        if (r.refused !== undefined) return { refused: r.refused }
        write(r.file, r.text)
        return { recorded: r.recorded, file: paths.relative(o.root, r.file) }
      },
    }
  }

  return { actsFor }
}

export type Api = ReturnType<typeof body>
export default body
