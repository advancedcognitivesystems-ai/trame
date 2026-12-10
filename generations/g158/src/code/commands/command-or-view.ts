// Any other word: a view (`trame impact FreeCancellationPeriod`, `trame why …`), or a command of the project (E3, since
// g116: `trame open-graph-page`), whose component is assembled for its environment, then run with the rest of the line.
// A command of the engine it does not keep comes here first (since g119): the project's of that name runs instead, and
// when the project has none, this answers no status and the engine's runs. A program whose exposure is std's
// CommandsInTheEngine runs in the engine's process, with the engine's modules; another is started as its own program.

import type { Api as ProjectPageApi } from "../page/project-page"
import { ActorField, KindName } from "../../../trame/kernel"
import type { BroughtAnswer, BroughtBack, EvidenceAnswer, EvidenceAsked, Measure, MeasureAnswer, MeasureAsked, ProvidedBy } from "../../../trame/kernel"
import type { Handler } from "../../../kinds/entry-point"
import type { AmendmentPlace, FileWriting, Paths, Process, Terminal } from "../../architecture"
import type { CommandMessages } from "../../messages"
import type { Api as PreparationApi, Ctx, Options } from "./preparation"
import type { Api as AmendingApi } from "./amending"
import type { Api as GivingApi } from "./giving"
import type { Api as BringingApi } from "./bringing"
import type { Api as SdlcApi } from "./sdlc-evidence"
import type { Api as MeasureRecordsApi } from "./measure-records"
import type { TextFile } from "#std/text"
import type { Api as RenderViewApi } from "./render-view"
import type { Api as AssemblerApi } from "./assembler"
import type { Api as ProjectCommandsApi } from "./project-commands"
import type { Api as CompilerApi } from "../engine/compiler"
import type { Api as ViewsApi } from "../engine/views"
import type { Counts, Sequences, ValueTypes } from "#std/algebra"
import type { NodeEvents, Posix } from "#std/system"
import type { TrameCommands } from "../../conventions"

export interface Deps {
  line: ProvidedBy<typeof TrameCommands>
  /** The status the command returns to the system (POSIX). */
  exitStatus: { success: number; failure: number }
  preparation: PreparationApi
  renderView: RenderViewApi
  compiler: CompilerApi
  views: ViewsApi
  assembler: AssemblerApi
  projectCommands: ProjectCommandsApi
  writing: FileWriting
  paths: Paths
  currentProcess: Process
  posix: ProvidedBy<typeof Posix>
  events: ProvidedBy<typeof NodeEvents>
  terminal: Terminal
  counts: ProvidedBy<typeof Counts>
  sequences: ProvidedBy<typeof Sequences>
  messages: ProvidedBy<typeof CommandMessages>
  /** What amends the project a command runs for, which the engine's API gives it (since g136). */
  amending: AmendingApi
  place: AmendmentPlace
  /** What records evidence a person gives on that project, which the engine's API gives it too (since g146). */
  giving: GivingApi
  /** What adds what a run elsewhere recorded to that project, which the engine's API gives it too (since g149, D2). */
  bringing: BringingApi
  sdlc: SdlcApi
  /** What records a measure of what the scenarios run on that project, which the engine's API gives it too (since g158). */
  measures: MeasureRecordsApi
  values: ProvidedBy<typeof ValueTypes>
  file: ProvidedBy<typeof TextFile>
  /** The page's program as the project assembles it, which the engine's API gives (since g139). */
  page: ProjectPageApi
}

/**
 * Evidence a person gives from the page, recorded as trame evidence records it, the day the project was prepared at:
 * refused with what refuses it, or how many records it added to which file.
 */
const recording = (deps: Deps, o: Options, ctx: Ctx) => async (asked: EvidenceAsked): Promise<EvidenceAnswer> => {
  const gives = deps.giving.give(ctx, { ...asked, today: o.today })
  if (gives.refused !== undefined) return { refused: gives.refused.join(deps.file.endOfLine) }
  const { file, text } = deps.sdlc.added(o.root, gives.entries)
  deps.writing.mkdirSync(deps.paths.dirname(file), { recursive: true })
  deps.writing.writeFileSync(file, text)
  return { recorded: gives.entries.length, file: deps.paths.relative(o.root, file) }
}

/**
 * What a run elsewhere recorded, added to the project as trame ship would have recorded it: refused with what refuses it,
 * or how many records and dossiers it added (D2).
 */
const bringingBack = (deps: Deps, o: Options) => async (brought: BroughtBack): Promise<BroughtAnswer> => {
  const brings = deps.bringing.bring(o.root, brought)
  if (brings.refused !== undefined) return { refused: brings.refused.join(deps.file.endOfLine) }
  if (brings.entries.length) {
    const { file, text } = deps.sdlc.added(o.root, brings.entries)
    deps.writing.mkdirSync(deps.paths.dirname(file), { recursive: true })
    deps.writing.writeFileSync(file, text)
  }
  for (const d of brings.dossiers) {
    deps.writing.mkdirSync(deps.paths.dirname(d.file), { recursive: true })
    deps.writing.writeFileSync(d.file, d.text)
  }
  return { records: brings.entries.length, dossiers: brings.dossiers.length }
}

/**
 * A measure of what the scenarios run, recorded as the evidence of the actor who asked it, the day the project was
 * prepared at (since g158): refused with what refuses it, or how many nodes it recorded in which file.
 */
const recordingMeasure = (deps: Deps, o: Options, ctx: Ctx) => async (measure: Measure, asked: MeasureAsked): Promise<MeasureAnswer> => {
  const actors = ctx.c.graph.all(KindName.actor).nodes().map((v) => v.field(ActorField.handle)).filter(deps.values.isText)
  const r = deps.measures.recorded(o.root, o.today, measure, asked.by, actors)
  if (r.refused !== undefined) return { refused: r.refused }
  deps.writing.mkdirSync(deps.paths.dirname(r.file), { recursive: true })
  deps.writing.writeFileSync(r.file, r.text)
  return { recorded: r.recorded, file: deps.paths.relative(o.root, r.file) }
}

const body = (deps: Deps): Handler => async (req) => {
  const { line, exitStatus, messages, preparation } = deps
  const raw = (req.body as { args: string[] }).args
  const o = preparation.options(req.params.command, raw, req.params.commands)
  // A command of the engine (since g119): the project is asked first; with no command of that name, nothing is said.
  const builtIn = req.params.builtIn !== undefined
  const declined = { status: undefined, body: undefined }
  await deps.compiler.loadKinds(o.root)
  await deps.views.loadViews(o.root)
  const views = deps.views.sortedViews().map((v) => v.name)

  // A command of the project: its graph says which entry point it is, in which component, assembled for where. Before
  // a command of the engine, a project that cannot be read has none: the engine's says what is wrong. Asked before a
  // view of that name (since g139: trame view asks a view).
  const ctx = builtIn ? await preparation.attempt(o) : await preparation.prepare(o)
  if (!ctx) return declined
  const own = deps.projectCommands.of(ctx.c)
  const found = own.find((x) => x.name === o.command)
  if (!found && !builtIn && views.includes(o.command)) {
    const [target] = o.args
    await deps.renderView.view(o, o.command, target)
    return { status: exitStatus.success, body: undefined }
  }
  if (!found && builtIn) {
    preparation.handOver(o, ctx)
    return declined
  }
  if (!found) {
    deps.terminal.error(messages.unknownCommandOrView(o.command, [...o.commands].sort(), [...new Set(own.map((x) => x.name))].sort(), views))
    return { status: exitStatus.failure, body: undefined }
  }
  const { name, component, environments, chosen } = found
  const [only, ...others] = environments
  if (!only) return preparation.refuse(o, [messages.commandWithoutEnvironment(name, component.title)])
  const named = o.envName === undefined ? undefined : environments.find((e) => e.id === o.envName || e.ref === o.envName)
  if (o.envName !== undefined && !named) {
    return preparation.refuse(o, [messages.commandNotAssembledFor(name, component.title, o.envName, environments.map((e) => e.id))])
  }
  if (o.envName === undefined && deps.counts.any(others)) {
    return preparation.refuse(o, [messages.commandEnvironment(name, component.title, environments.map((e) => e.id))])
  }
  const env = named ?? only
  // A library's command: assembled with the commands of its component the project chose there, and only those.
  // Refused only by an error of what it reaches (since g139): a build says the others.
  const { files, assembly } = await deps.assembler.assembled(o, ctx, component.ref, env.ref, chosen?.get(env.id), true)
  for (const f of files) {
    deps.writing.mkdirSync(deps.paths.dirname(f.path), { recursive: true })
    deps.writing.writeFileSync(f.path, f.content)
  }
  // The rest of the line, as typed, but the environment the dispatch read: the program receives it after its name.
  // The engine's options leave the line it forwards: the environment, and the day the project was prepared at (since
  // g135: a command that declares its line would find --at an option nobody declares; the project it reads is
  // already compiled at that day).
  const forwarded = [...raw]
  for (const flag of [line.env, line.at]) {
    const at = deps.sequences.position(forwarded, flag)
    if (at === undefined) continue
    deps.sequences.removeAt(forwarded, at)
    deps.sequences.removeAt(forwarded, at)
  }
  const [first] = files
  // In the engine's process (since g119): the program itself, imported with the engine's API and the project as the
  // dispatch prepared it (since g124).
  if (deps.projectCommands.inTheEngine(ctx.c, assembly)) {
    const program = (files.find((f) => !f.launches) ?? first).path
    return { status: await deps.currentProcess.runHere(program, [name, ...forwarded], preparation.api({
      o, ctx, acts: {
        amend: (asked) => deps.amending.amend(o, asked, deps.place), evidence: recording(deps, o, ctx), bringBack: bringingBack(deps, o),
        recordMeasure: recordingMeasure(deps, o, ctx),
      },
      page: () => deps.page.script(o, ctx),
    })), body: undefined }
  }
  // As its own program: its launcher, which leads the names of packages first (since g99).
  const program = (files.find((f) => f.launches) ?? first).path
  const child = deps.currentProcess.runTs(program, [name, ...forwarded])
  for (const signal of [deps.posix.interrupt, deps.posix.terminate]) deps.currentProcess.onSignal(signal, () => child.kill(signal))
  const code = await new Promise<number>((end) => child.on(deps.events.exit, (c: number | null) => end(c ?? exitStatus.failure)))
  return { status: code, body: undefined }
}

export default body
