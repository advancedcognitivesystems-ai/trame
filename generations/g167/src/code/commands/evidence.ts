// trame evidence <node> passed|failed|adopted --by <name> [--for <name>] [--subject <row>] [--language <tag>]
// [--note "…"] [--url <where>]: records what a person gives, attributed to them, on what is there now, as the function
// that gives evidence says it (since g146: the page asks it too).

import type { ProvidedBy } from "../../../trame/kernel"
import type { Handler } from "../../../kinds/entry-point"
import type { FileWriting, Paths, Terminal } from "../../architecture"
import type { CommandMessages } from "../../messages"
import type { TrameCommands } from "../../conventions"
import type { Api as PreparationApi } from "./preparation"
import type { Api as SdlcApi } from "./sdlc-evidence"
import type { Api as GivingApi } from "./giving"
import type { Api as SealingApi } from "./sealing"

export interface Deps {
  /** The status the command returns to the system (POSIX). */
  exitStatus: { success: number; failure: number }
  line: ProvidedBy<typeof TrameCommands>
  preparation: PreparationApi
  giving: GivingApi
  sdlc: SdlcApi
  /** How the records it writes are sealed: the project's ways, then the engine's (C4, since g161). */
  sealing: SealingApi
  writing: FileWriting
  paths: Paths
  terminal: Terminal
  messages: ProvidedBy<typeof CommandMessages>
}

const body = (deps: Deps): Handler => async (req) => {
  const { options, prepare, refuse } = deps.preparation
  const { messages, line } = deps
  const o = options(req.params.command, (req.body as { args: string[] }).args, req.params.commands)
  const [node, verdict] = o.args
  if (o.by === undefined) return refuse(o, [messages.evidenceNeedsBy()])
  if (verdict !== line.passed && verdict !== line.failed && verdict !== line.adopted) return refuse(o, [messages.evidenceUsage(line.passed, line.failed, line.adopted)])
  const ctx = await prepare(o)
  const gives = deps.giving.give(ctx, {
    node, verdict, by: o.by, today: o.today,
    ...(o.for === undefined ? {} : { for: o.for }), ...(o.subject === undefined ? {} : { subject: o.subject }),
    ...(o.language === undefined ? {} : { language: o.language }), ...(o.note === undefined ? {} : { note: o.note }), ...(o.url === undefined ? {} : { url: o.url }),
  })
  if (gives.refused !== undefined) return refuse(o, gives.refused)
  const { file, text } = deps.sdlc.added(o.root, gives.entries, await deps.sealing.sealer(ctx.c, o.root, o.envName))
  deps.writing.mkdirSync(deps.paths.dirname(file), { recursive: true })
  deps.writing.writeFileSync(file, text)
  deps.terminal.write(messages.evidenceRecorded(gives.entries.length, deps.paths.relative(o.root, file)))
  return { status: deps.exitStatus.success, body: gives.entries.length }
}

export default body
