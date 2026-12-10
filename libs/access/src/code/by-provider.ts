// A caller identified by the provider a product trusts (C7, access 0.1.0): the token they give (RFC 6750) is a JSON Web
// Token the provider signed; its signature is checked with the provider's key it names (RS256, fetched again once when
// the key is not known), its issuer, its audience and its times with the product's; the person is its subject, the
// roles those its claim gives, the attributes the claims its settings name (access 0.3.0). Anything else identifies
// nobody.

import { createPublicKey, verify } from "node:crypto"
import type { JsonWebKey } from "node:crypto"
import type { BodyOf, Caller, CallerAttribute } from "#trame/kernel"
import type { Request } from "#trame/kinds/entry-point"
import type { ByProvider } from "../provider"

const body: BodyOf<typeof ByProvider> = ({ bearer, keys, settings, clock, jwt, time, encodings, values }) => {
  const read = (part: string): Record<string, unknown> | undefined => {
    try {
      const said = JSON.parse(Buffer.from(part, jwt.encoding as "base64url").toString(encodings.utf8 as BufferEncoding)) as unknown
      return values.isObject(said) ? (said as Record<string, unknown>) : undefined
    } catch {
      return undefined
    }
  }
  const instant = (seconds: unknown) => (values.isNumber(seconds) ? time.in.millisecond(time.second(seconds)) : undefined)
  return {
    identify: async (request: Request): Promise<Caller | undefined> => {
      const token = bearer.of(request)
      const [head, claimed, signature, ...more] = token?.split(jwt.separator) ?? []
      if (head === undefined || claimed === undefined || signature === undefined || more.length) return undefined
      const header = read(head)
      const claims = read(claimed)
      if (!header || !claims || header[jwt.algorithm] !== jwt.rs256) return undefined
      const named = (found: readonly JsonWebKey[]) => found.find((k) => k[jwt.keyId] === header[jwt.keyId])
      const key = named(await keys.keys()) ?? named(await keys.again())
      if (!key) return undefined
      const signed = Buffer.from(head + jwt.separator + claimed)
      const valid = verify(jwt.hash, signed, createPublicKey({ key, format: jwt.format as "jwk" }), Buffer.from(signature, jwt.encoding as "base64url"))
      const audiences = values.isText(claims[jwt.audience]) ? [claims[jwt.audience]] : Array.isArray(claims[jwt.audience]) ? (claims[jwt.audience] as unknown[]) : []
      const now = clock.now().getTime()
      const ends = instant(claims[jwt.expires])
      const starts = instant(claims[jwt.notBefore])
      const person = claims[jwt.subject]
      if (!valid || claims[jwt.issuer] !== settings.issuer || !audiences.includes(settings.audience) || ends === undefined || ends <= now) return undefined
      if ((starts !== undefined && starts > now) || !values.isText(person)) return undefined
      const roles = settings.roles === undefined ? [] : claims[settings.roles]
      // The claims the settings carry as attributes (access 0.3.0): a text, a number, a flag, or texts; any other left.
      const carried = (value: unknown): value is CallerAttribute =>
        values.isText(value) || values.isNumber(value) || values.isBoolean(value) || (Array.isArray(value) && value.every(values.isText))
      const attributes = Object.fromEntries((settings.attributes ?? []).flatMap((claim) => {
        const value = claims[claim]
        return carried(value) ? [[claim, value] as const] : []
      }))
      return { person, roles: Array.isArray(roles) ? roles.filter(values.isText) : [], attributes }
    },
  }
}

export default body
