// The public keys of the provider a product trusts (C7, access 0.1.0): fetched once from where its configuration says
// (OpenID Connect Discovery, jwks_uri), kept, and fetched again when asked (a token names a key not known).

import type { JsonWebKey } from "node:crypto"
import type { BodyOf } from "#trame/kernel"
import type { KeysOfTheProvider } from "../provider"

const body: BodyOf<typeof KeysOfTheProvider> = ({ settings, jwt }) => {
  let kept: Promise<readonly JsonWebKey[]> | undefined
  const fetched = async (): Promise<readonly JsonWebKey[]> => {
    const said = (await (await fetch(settings.issuer + jwt.discovery)).json()) as Record<string, unknown>
    const set = (await (await fetch(String(said[jwt.keysAt]))).json()) as Record<string, unknown>
    const keys = set[jwt.keys]
    return Array.isArray(keys) ? (keys as JsonWebKey[]) : []
  }
  return {
    keys: () => (kept ??= fetched()),
    again: () => (kept = fetched()),
  }
}

export default body
