// trame install: the packages the project reads, installed where they lie from each lockfile (since g174). The
// directories are the run plan's (PackagesWhereTheyLie: the repository's, each library's where it lies, the
// project's); those whose packages are not there yet are installed in order, as their lockfile names them, writing
// nothing else; the first that fails stops it. Kept by the engine: a project whose packages are missing cannot load
// its graph, and the launcher asks it before any other command then.

import type { ProvidedBy } from "../../../trame/kernel"
import type { Handler } from "../../../kinds/entry-point"
import type { FileReading, PackageInstalls, Paths, Terminal } from "../../architecture"
import type { CommandMessages } from "../../messages"
import type { Counts } from "#std/algebra"
import type { NodeModuleSpecifiers } from "#std/system"
import type { Api as PreparationApi } from "./preparation"
import type { PackagesLying } from "../engine/packages-where-they-lie"

export interface Deps {
  exitStatus: { success: number; failure: number }
  preparation: PreparationApi
  lying: (root: string) => PackagesLying
  installs: PackageInstalls
  reading: FileReading
  paths: Paths
  specifiers: ProvidedBy<typeof NodeModuleSpecifiers>
  counts: ProvidedBy<typeof Counts>
  terminal: Terminal
  messages: ProvidedBy<typeof CommandMessages>
}

const body = ({ exitStatus, preparation, lying, installs, reading, paths, specifiers, counts, terminal, messages }: Deps): Handler => async (req) => {
  const o = preparation.options(req.params.command, (req.body as { args: string[] }).args, req.params.commands)
  const missing = lying(o.root).installs.filter((dir) => !reading.existsSync(paths.join(dir, specifiers.packages)))
  if (counts.isEmpty(missing)) {
    terminal.write(messages.installedAlready())
    return { status: exitStatus.success, body: undefined }
  }
  for (const dir of missing) {
    terminal.write(messages.installing(dir))
    if ((await installs.restore(dir)) !== exitStatus.success) {
      terminal.error(messages.installFailed(dir))
      return { status: exitStatus.failure, body: undefined }
    }
  }
  return { status: exitStatus.success, body: undefined }
}

export default body
