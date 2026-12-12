// trame keys: each public key an actor of the project at hand declares (C4), looked for at each place where its actor
// is known, an identity whose place an add-on of PublishedKeys answers for. A key found at one of them is published;
// one every place read and none holds is not; one no place could read (no place knows its actor, or none answered) is
// unread. The command succeeds when every key declared is published, and says each one.

import { ActorField, KindName } from "#trame/kernel"
import type { BodyOf } from "#trame/kernel"
import type { KeysOfTheActors } from "../published"

const body: BodyOf<typeof KeysOfTheActors> = ({ project, places, lines, say, exit, values, counts, texts }) => async () => {
  const { graph } = await project.compiled()
  const said = await Promise.all(graph.all(KindName.actor).nodes().flatMap((actor) => {
    const declared = actor.field(ActorField.keys)
    const identities = actor.field(ActorField.identities)
    const logins = values.isObject(identities) ? (identities as Readonly<Record<string, unknown>>) : {}
    const where = places.filter((p) => values.isText(logins[p.place]))
    const handle = String(actor.field(ActorField.handle))
    return (Array.isArray(declared) ? declared.filter(values.isText) : []).map(async (key) => {
      const read = await Promise.all(where.map(async (p) => ({ place: p.place, login: String(logins[p.place]), keys: await p.keys(String(logins[p.place])) })))
      const found = read.find((r) => r.keys?.includes(key))
      if (found) return { held: true, line: say.keyPublished(handle, key, found.place, found.login) }
      const unread = !counts.any(read) || read.some((r) => r.keys === undefined)
      return { held: false, line: unread ? say.keyUnread(handle, key) : say.keyAbsent(handle, key, read.map((r) => r.place)) }
    })
  }))
  return {
    status: said.every((s) => s.held) ? exit.success : exit.failure,
    body: [say.keysHeading(said.length), ...said.map((s) => texts.concat([lines.indent, s.line]))],
  }
}

export default body
