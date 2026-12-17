// trame npm-publish: the newest version the project at hand froze (as its way of freezing says), published on npm through
// the source of the origin npm, unless npm holds it, as the project's way of freezing versions says (since 0.2.0): what
// the version carries and offers, what it is read with and runs with. A project npm does not name, or that froze
// nothing, publishes nothing; nor does a package npm holds no version of, unless the line says it is the first
// (--first), which only a person publishes. The first time (since 0.3.0), the workflow the project's graph declares to
// run its shipment to npm (an artefact that runs a shipment whose target is npm) is then attached to the package as its
// publisher of trust, unless npm trusts one already: npm asks the person a second factor.

import { ArtifactEdge, ArtifactField, KindName, ShipmentField } from "#trame/kernel"
import type { BodyOf } from "#trame/kernel"
import type { CommandRequest } from "#trame/kinds/entry-point"
import type { PublishOnNpm } from "../publication"

const body: BodyOf<typeof PublishOnNpm> = ({ project, sources, origins: [, , npm], names, frozen, cli, say, exit, posix, versions, counts, sequences, texts }) => async (req) => {
  const { first } = (req as CommandRequest).body?.options ?? {}
  const { root, graph } = await project.compiled()
  const name = sequences.last(root.split(posix.slash)) ?? root
  const source = sources.find((s) => s.origin === npm)
  if (source === undefined) return { status: exit.failure, body: [say.noSource()] }
  const onNpm = names.names[name]
  if (onNpm === undefined) return { status: exit.success, body: [say.notNamed(name)] }
  const released = await frozen.frozen()
  if (counts.isEmpty(released)) return { status: exit.success, body: [say.noVersion()] }
  // The newest of the versions frozen: part by part from the major, the first that differs decides (none differs: no
  // part, which is not a number, and neither is later).
  const parts = (version: string) => version.split(versions.separator).map(Number)
  const later = (a: string, b: string) => {
    const [x, y] = [parts(a), parts(b)]
    const at = x.findIndex((n, i) => n !== y[i])
    return Number(x[at]) > Number(y[at])
  }
  const newest = released.reduce((a, b) => (later(b, a) ? b : a))
  const held = source.versions({ project: root, under: texts.empty, name })
  const holds = held.includes(newest)
  if (!holds && counts.isEmpty(held) && first !== true) return { status: exit.success, body: [say.firstByAPerson(name)] }
  const said = holds ? say.held(name, newest) : say.published(name, newest, source.publish({ name, version: newest, ...(await frozen.published(newest)) }))
  if (first !== true) return { status: exit.success, body: [said] }

  // The workflow that publishes its next versions: the project's own artefact that runs its shipment to npm.
  const workflow = graph.all(KindName.artifact).where((v) => v.library === undefined)
    .where((v) => graph.from(v).out(ArtifactEdge.runs).where((s) => s.field(ShipmentField.target) === npm).exists()).first()
  if (workflow === undefined) return { status: exit.success, body: [said, say.noWorkflow(onNpm)] }
  const file = String(sequences.last(String(workflow.field(ArtifactField.path)).split(posix.slash)))
  if (cli.trusted(onNpm)) return { status: exit.success, body: [said, say.trustedAlready(onNpm, file)] }
  // The repository as GitHub names it, its owner and its name: the last two steps of where it is.
  const [repository, owner] = [...names.repository.split(posix.slash)].reverse()
  const attached = cli.trust(onNpm, [owner, repository].join(posix.slash), file)
  return attached
    ? { status: exit.success, body: [said, say.trusted(onNpm, file)] }
    : { status: exit.failure, body: [said, say.trustRefused(onNpm, file)] }
}

export default body
