// trame make-site --by <name> [--for <name>]: the repository's site, made in its directory from the repository's root:
// the page of each project's graph, written there by the project's trame export; then each app, delivered again from
// its code as it is, given to the site by its project's shipment for the same person (which proves it is the file that
// shipment follows), and its file copied there. It stops at the first step that fails.

import type { BodyOf } from "#trame/kernel"
import type { CommandRequest } from "#trame/kinds/entry-point"
import type { MakeSite } from "../../commands"

const body: BodyOf<typeof MakeSite> = ({ settings, files, programs, pages, say, exit, posix, texts, values, counts }) => async (req) => {
  const { by, for: forWhom } = (req as CommandRequest).body?.options ?? {}
  if (!values.isText(by)) return { status: exit.failure, body: [say.siteUsage(settings.engine.by)] }
  const { engine, dir, graphs, apps } = settings
  // The launcher, as a path from the repository's root, as propagate runs it.
  const launcher = texts.concat([posix.currentDirectory, posix.slash, engine.launcher])
  const path = (...parts: readonly string[]) => parts.filter((p) => p !== texts.empty && p !== posix.currentDirectory).join(posix.slash)
  // From a project's directory back to the repository's root.
  const back = (from: string) => (from === posix.currentDirectory ? posix.currentDirectory : from.split(posix.slash).map(() => posix.parentDirectory).join(posix.slash))
  const page = (at: string) => path(dir, at, pages.index)
  const run = (where: string, said: string, args: readonly string[]) => programs.run({ program: launcher, args, dir: where, said })
  const person = [engine.by, by, ...(values.isText(forWhom) ? [engine.for, forWhom] : [])]

  for (const g of graphs) {
    const exporting = say.exportingGraph(g.dir, page(g.at))
    if ((await run(g.dir, exporting, [engine.export, path(back(g.dir), page(g.at))])) !== exit.success) {
      return { status: exit.failure, body: [say.siteStopped(exporting)] }
    }
  }
  for (const a of apps) {
    const delivering = say.deliveringApp(a.dir)
    if ((await run(a.dir, delivering, [engine.deliver])) !== exit.success) return { status: exit.failure, body: [say.siteStopped(delivering)] }
    const shipping = say.shippingApp(a.dir, a.shipment)
    if ((await run(a.dir, shipping, [engine.ship, a.shipment, ...person])) !== exit.success) return { status: exit.failure, body: [say.siteStopped(shipping)] }
    const file = path(a.dir, a.file)
    if (!files.exists(file)) return { status: exit.failure, body: [say.appMissing(file)] }
    files.copy(file, page(a.at))
  }
  return { status: exit.success, body: [say.siteMade(dir, counts.count(graphs), counts.count(apps))] }
}

export default body
