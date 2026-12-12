// How the evidence a command writes is sealed (C4, since g161): by the ways the project chooses, in their order
// (libs/signatures' Signatures, wired in the project's graph where its commands run), then by the engine's own. The
// first that seals a record for its signer seals it: the agent who gives it for someone (through), or who it is by,
// with the public keys the graph declares for them. A record already sealed (brought back from a run) keeps its seal.

import { ActorField, KindName, KeptCommandPoints } from "../../../trame/kernel"
import type { Compiled } from "../engine/compiler"
import type { Graph } from "../../../trame/kernel"
import type { SealWay, Signer } from "#signatures/seals"
import type { ProvidedBy } from "../../../trame/kernel"
import type { ValueTypes } from "#std/algebra"
import type { Api as AddOnsApi } from "./add-ons"
import type { Entry } from "./sdlc-evidence"

export interface Deps {
  /** The engine's own ways, after the project's. */
  ways: readonly SealWay[]
  addOns: Pick<AddOnsApi, "wired">
  values: ProvidedBy<typeof ValueTypes>
  messages: { unsealed(node: string, by: string): string }
}

/** How a command seals each record it writes. */
export type Sealer = (e: Entry) => Entry

const body = (deps: Deps) => {
  const { values } = deps

  /** The public keys each actor of a graph declares, by its handle. */
  const keysOf = (graph: Pick<Graph, "all">): Map<string, readonly string[]> =>
    new Map(graph.all(KindName.actor).nodes().flatMap((v) => {
      const handle = v.field(ActorField.handle)
      const keys = v.field(ActorField.keys)
      return values.isText(handle) ? [[handle, Array.isArray(keys) ? keys.filter(values.isText) : []] as const] : []
    }))

  /** Who signs a record: the agent who gives it for someone, or who it is by. */
  const signerOf = (e: Pick<Entry, "by" | "through">): string => {
    const [agent] = e.through ?? []
    return agent ?? String(e.by)
  }

  /** The project's ways, then the engine's: a record without a seal sealed by the first that can, one with a seal kept. */
  async function sealer(c: Compiled, root: string, envName?: string): Promise<Sealer> {
    const chosen = await deps.addOns.wired<SealWay>(c, root, KeptCommandPoints.seals, envName)
    const ways = [...chosen.addOns.map((a) => a.value), ...deps.ways]
    const keys = keysOf(c.graph)
    return (e) => {
      if (e.seal !== undefined) return e
      const by = signerOf(e)
      const signer: Signer = { by, keys: keys.get(by) ?? [] }
      const { seal: _, signature: __, ...said } = e
      for (const way of ways) {
        const sealed = way.seal(said, signer)
        if (sealed) return { ...said, signature: sealed.way, seal: sealed.seal } as Entry
      }
      throw new Error(deps.messages.unsealed(e.node, by))
    }
  }

  return { sealer, keysOf, signerOf }
}

export type Api = ReturnType<typeof body>
export default body
