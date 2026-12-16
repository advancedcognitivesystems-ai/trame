// trame npm-publish: the newest version the project at hand froze (its records of releases), published on npm through
// the source of the origin npm, unless npm holds it. What it is read with is the packages of Trame its graph references
// (the language by its generation, numbered as the project's names on npm say), each from the version it names; what
// its code runs with, the packages that join nothing (Playwright, say), at their versions. A project npm does not name,
// or that froze nothing, publishes nothing; nor does a package npm holds no version of, unless the line says it is the
// first (--first), which only a person publishes.

import { KindName, PackageField, PackageJoins, ReleaseField } from "#trame/kernel"
import type { BodyOf, View } from "#trame/kernel"
import type { CommandRequest } from "#trame/kinds/entry-point"
import type { PublishOnNpm } from "../publication"

const body: BodyOf<typeof PublishOnNpm> = ({ project, sources, origins: [, , npm], names, say, exit, posix, versions, values, counts, sequences, texts }) => async (req) => {
  const { first } = (req as CommandRequest).body?.options ?? {}
  const { graph, root } = await project.compiled()
  const name = sequences.last(root.split(posix.slash)) ?? root
  const source = sources.find((s) => s.origin === npm)
  if (source === undefined) return { status: exit.failure, body: [say.noSource()] }
  if (names.names[name] === undefined) return { status: exit.success, body: [say.notNamed(name)] }
  const frozen = graph.all(KindName.release).where((v) => v.library === undefined).nodes()
    .map((v) => v.field(ReleaseField.version)).filter(values.isText)
  if (counts.isEmpty(frozen)) return { status: exit.success, body: [say.noVersion()] }
  // The newest of the versions frozen: part by part from the major, the first that differs decides.
  const parts = (version: string) => version.split(versions.separator).map(Number)
  const later = (a: string, b: string) => {
    const [x, y] = [parts(a), parts(b)]
    const at = x.findIndex((n, i) => n !== y[i])
    return at >= counts.zero && x[at] > y[at]
  }
  const newest = frozen.reduce((a, b) => (later(b, a) ? b : a))
  const held = source.versions({ project: root, under: texts.empty, name })
  if (held.includes(newest)) return { status: exit.success, body: [say.held(name, newest)] }
  if (counts.isEmpty(held) && first !== true) return { status: exit.success, body: [say.firstByAPerson(name)] }
  const packages = graph.all(KindName.package).where((v) => v.library === undefined).nodes()
  const joins = (p: View) => p.field(PackageField.joins)
  const named = (p: View) => String(p.field(PackageField.name))
  const at = (p: View) => String(p.field(PackageField.version))
  const generation = (p: View) => texts.concat([names.generations.before, at(p), names.generations.after])
  const peers = Object.fromEntries(packages.filter((p) => values.isText(joins(p)))
    .map((p) => [named(p), joins(p) === PackageJoins.language ? generation(p) : at(p)]))
  const dependencies = Object.fromEntries(packages.filter((p) => !values.isText(joins(p)) && p.field(PackageField.installedAs) === undefined)
    .map((p) => [named(p), at(p)]))
  const where = source.publish({ name, version: newest, from: [root, project.layout().releases, newest].join(posix.slash), peers, dependencies })
  return { status: exit.success, body: [say.published(name, newest, where)] }
}

export default body
