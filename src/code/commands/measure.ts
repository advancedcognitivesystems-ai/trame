// trame measure (since g158): the engine's API starts it in a fresh process for trame coverage. V8 counts throughout,
// from before the project's code is read (a function compiled before V8 counts has no counter for its blocks): the
// project is read and compiled at its date, each scenario and each rule's cases (since g164) played inside a measure of
// the code they run, and what they ran of each node of its code they check is printed, as JSON, for the API that started
// it.

import type { Handler } from "../../../kinds/entry-point"
import type { CodeCoverage, Terminal } from "../../architecture"
import type { Api as PreparationApi } from "./preparation"

export interface Deps {
  /** The status the command returns to the system (POSIX). */
  exitStatus: { success: number; failure: number }
  preparation: PreparationApi
  coverage: CodeCoverage
  terminal: Terminal
}

const body = (deps: Deps): Handler => async (req) => {
  const { options, measuring } = deps.preparation
  const o = options(req.params.command, (req.body as { args: string[] }).args, req.params.commands)
  const measure = await deps.coverage.throughout(() => measuring(o))
  deps.terminal.writeRaw(JSON.stringify(measure))
  return { status: measure.error === undefined ? deps.exitStatus.success : deps.exitStatus.failure, body: undefined }
}

export default body
