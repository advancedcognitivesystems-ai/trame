// trame export [file] [--fragment]: a page a browser opens as it is. Since 0.9.0 it carries the project at the day its
// line says, compiled by the engine that runs the command, rendered once; its earlier days and versions are read where
// the project's choice says (std's EarlierVersions), which the page links to. The page is libs/documents', its program
// the engine's, bundled; the graph is packed in it.

import { BundleMode } from "#trame/kernel"
import type { BodyOf, Bundle } from "#trame/kernel"
import type { CommandRequest } from "#trame/kinds/entry-point"
import type { Export } from "../commands"

const body: BodyOf<typeof Export> = ({ project, files, page, packing, rendered, earlier, clock, say, exit }) => async (req) => {
  const { arguments: given, options } = (req as CommandRequest).body ?? {}
  const compiled = await project.compiled()
  const { today } = compiled
  const bundle: Bundle = { generatedAt: clock.now().toISOString(), today, mode: BundleMode.export, dates: [{ date: today, payload: await rendered.atItsDay(compiled) }] }
  const file = given?.file ?? project.layout().page
  files.write(file, await page.pageHtml({
    script: await project.page(), program: project.program(), packed: packing.pack(JSON.stringify(bundle)),
    fragment: options?.fragment !== undefined, project: compiled.title, earlier: earlier.map((e) => e.where()),
  }))
  return { status: exit.success, body: [say.exported(today, file)] }
}

export default body
