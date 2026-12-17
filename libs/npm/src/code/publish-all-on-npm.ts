// trame npm-publish-all, at the repository's root: npm-publish run in each project of the repository npm names, by the
// launcher each project runs, one after the other in the order the repository decides, the language last (an engine
// published runs with the libraries' versions), with --first when the line says it. It stops at the first that fails,
// saying where; the projects npm does not name are left (since 0.3.0).

import type { BodyOf } from "#trame/kernel"
import type { CommandRequest } from "#trame/kinds/entry-point"
import type { PublishAllOnNpm } from "../publication"

const body: BodyOf<typeof PublishAllOnNpm> = ({ settings, names, programs, line, long, say, exit, posix, texts }) => async (req) => {
  const { first } = (req as CommandRequest).body?.options ?? {}
  const named = settings.projects.filter((p) => names.names[p.name] !== undefined)
  const ordered = [...named.filter((p) => p.name !== names.language), ...named.filter((p) => p.name === names.language)]
  // The launcher, as a path from the repository's root: a name alone would be looked for where the system keeps programs.
  const launcher = texts.concat([posix.currentDirectory, posix.slash, settings.engine.launcher])
  const args = first === true ? [line.one, texts.concat([long.prefix, line.first])] : [line.one]
  for (const p of ordered) {
    if ((await programs.run({ program: launcher, args, dir: p.dir, said: say.publishing(p.name) })) !== exit.success) {
      return { status: exit.failure, body: [say.stoppedAt(p.name)] }
    }
  }
  return { status: exit.success, body: [say.publishedAll()] }
}

export default body
