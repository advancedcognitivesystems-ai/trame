// trame npm-publish: the newest version the project at hand froze (as its way of freezing says), published on npm through
// the source of the origin npm, unless npm holds it, as the project's way of freezing versions says (since 0.2.0): what
// the version carries and offers, what it is read with and runs with. A project npm does not name, or that froze
// nothing, publishes nothing; nor does a package npm holds no version of, unless the line says it is the first
// (--first), which only a person publishes.

import type { BodyOf } from "#trame/kernel"
import type { CommandRequest } from "#trame/kinds/entry-point"
import type { PublishOnNpm } from "../publication"

const body: BodyOf<typeof PublishOnNpm> = ({ project, sources, origins: [, , npm], names, frozen, say, exit, posix, versions, counts, sequences, texts }) => async (req) => {
  const { first } = (req as CommandRequest).body?.options ?? {}
  const { root } = await project.compiled()
  const name = sequences.last(root.split(posix.slash)) ?? root
  const source = sources.find((s) => s.origin === npm)
  if (source === undefined) return { status: exit.failure, body: [say.noSource()] }
  if (names.names[name] === undefined) return { status: exit.success, body: [say.notNamed(name)] }
  const released = await frozen.frozen()
  if (counts.isEmpty(released)) return { status: exit.success, body: [say.noVersion()] }
  // The newest of the versions frozen: part by part from the major, the first that differs decides.
  const parts = (version: string) => version.split(versions.separator).map(Number)
  const later = (a: string, b: string) => {
    const [x, y] = [parts(a), parts(b)]
    const at = x.findIndex((n, i) => n !== y[i])
    return at >= counts.zero && x[at] > y[at]
  }
  const newest = released.reduce((a, b) => (later(b, a) ? b : a))
  const held = source.versions({ project: root, under: texts.empty, name })
  if (held.includes(newest)) return { status: exit.success, body: [say.held(name, newest)] }
  if (counts.isEmpty(held) && first !== true) return { status: exit.success, body: [say.firstByAPerson(name)] }
  const where = source.publish({ name, version: newest, ...(await frozen.published(newest)) })
  return { status: exit.success, body: [say.published(name, newest, where)] }
}

export default body
