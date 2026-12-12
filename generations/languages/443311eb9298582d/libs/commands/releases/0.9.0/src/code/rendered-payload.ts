// The graph at a project's day as a page receives it, each document rendered for files, for the terminal and for the
// page, by libs/documents in each audience's syntax: what trame payload answers, and what an exported page carries
// (0.9.0). The page redoes none of them.

import type { CompiledProject, Document, Payload, Places } from "#trame/kernel"
import type { ProvidedBy } from "#trame/kernel"
import type { FileRendering, TerminalRendering, PageRendering } from "#documents/rendering"

export interface Deps {
  written: ProvidedBy<typeof FileRendering>
  printed: ProvidedBy<typeof TerminalRendering>
  page: ProvidedBy<typeof PageRendering>
}

const body = ({ written, printed, page }: Deps) => {
  /** Each document rendered three times, by its identifier. */
  const renders = (docs: readonly Document[], places: Places): Payload["renders"] =>
    Object.fromEntries(docs.map((d) => [d.id, { markdown: written.render(d, places), text: printed.render(d), html: page.render(d) }]))
  /** The project at its day: its documents, those of each node too, rendered. */
  const atItsDay = async (compiled: CompiledProject): Promise<Payload> => {
    const { documents, places } = await compiled.documents()
    return { ...(await compiled.payload(documents)), renders: renders(documents, places) }
  }
  return { renders, atItsDay }
}

export type Api = ReturnType<typeof body>
export default body
