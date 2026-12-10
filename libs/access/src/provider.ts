/** Access · Provider */

import type { JsonWebKey } from "node:crypto"
import { code } from "#trame/kernel"
import { port } from "#trame/kinds/port"
import { fn } from "#trame/kinds/function"
import { implementation } from "#trame/kinds/implementation"
import { standard } from "#trame/kinds/standard"
import { TheClock } from "#std/running"
import { Time } from "#std/measures"
import { NodeEncodings } from "#std/system"
import { ValueTypes } from "#std/algebra"
import { Identification, BearerToken } from "./identification"
import { CallersKnown } from "./product"

// A provider a product trusts (C7): OpenID Connect, of which the graph has only the client. A caller gives the ID token
// the provider signed (a JSON Web Token); the product checks its signature with the provider's public keys (JWKS), its
// issuer, its audience (the product's client) and its times, and reads the person and their roles from its claims.

/**
 * JSON Web Tokens, as OpenID Connect signs them
 * A token's three parts and what separates them, the algorithm the library accepts (RS256: RSASSA-PKCS1-v1_5 with
 * SHA-256), the names of the header's and the claims' members, a key's members, and where a provider says its keys are.
 */
export const JsonWebTokens = standard({
  owner: "trame",
  serves: [CallersKnown],
  source: "RFC 7519 (JWT), RFC 7515 (JWS), RFC 7517 (JWK), RFC 7518 § 3.3 (RS256); OpenID Connect Discovery 1.0, § 4 (openid-configuration, jwks_uri)",
  url: "https://www.rfc-editor.org/rfc/rfc7519",
  constants: {
    separator: { value: ".", meaning: "Between a token's header, its claims and its signature (RFC 7515, § 7.1)" },
    encoding: { value: "base64url", meaning: "How each part is written (RFC 7515, § 2)" },
    algorithm: { value: "alg", meaning: "The header's member that names the algorithm" },
    keyId: { value: "kid", meaning: "The header's member that names the key" },
    rs256: { value: "RS256", meaning: "The one algorithm accepted: RSASSA-PKCS1-v1_5 with SHA-256" },
    hash: { value: "sha256", meaning: "The digest RS256 signs, as Node.js names it" },
    issuer: { value: "iss", meaning: "The claim of who issued it" },
    audience: { value: "aud", meaning: "The claim of whom it is for: a text, or a list of them" },
    subject: { value: "sub", meaning: "The claim of whom it is about: the person" },
    expires: { value: "exp", meaning: "The claim of when it ends, in seconds since 1970 (NumericDate)" },
    notBefore: { value: "nbf", meaning: "The claim of when it starts, in seconds since 1970" },
    keys: { value: "keys", meaning: "The member of a JWK set that holds its keys" },
    format: { value: "jwk", meaning: "The format Node.js reads a public key in" },
    discovery: { value: "/.well-known/openid-configuration", meaning: "Where a provider says what it is, after its issuer" },
    keysAt: { value: "jwks_uri", meaning: "The member of what it says that gives the address of its keys" },
  },
})

/** What a product decides of the provider it trusts. */
export interface ProviderWay {
  /** Who issues the tokens: the provider's address, as its tokens name it. */
  readonly issuer: string
  /** Whom the tokens are for: the product's client, as the provider knows it. */
  readonly audience: string
  /** The claim that holds the roles a person holds, if the provider gives them. */
  readonly roles?: string
  /** The claims carried as the caller's attributes, by their names (access 0.3.0): those that hold a text, a number, a flag or texts. */
  readonly attributes?: readonly string[]
}

/**
 * The provider a product trusts
 * The settings of identification by a provider: a product answers them with its own decisions.
 */
export const ProviderSettings = port<ProviderWay>({ owner: "trame", declaredEffects: [] })

/** A provider's public keys, as JWK. */
export interface KeyFetching {
  keys(): Promise<readonly JsonWebKey[]>
  /** Asked again, when a token names a key not among those known: a provider rotates its keys. */
  again(): Promise<readonly JsonWebKey[]>
}

/**
 * The provider's keys
 * The public keys a provider signs its tokens with.
 */
export const ProviderKeys = port<KeyFetching>({ owner: "trame", declaredEffects: { keys: ["network", "asynchronous"], again: ["network", "asynchronous"] } })

/**
 * The keys the provider says
 * Fetched once from where the provider says (its configuration's jwks_uri), kept, and fetched again when asked.
 */
export const KeysOfTheProvider = implementation({
  owner: "trame", implements: [ProviderKeys],
  deps: { settings: ProviderSettings, jwt: JsonWebTokens },
  body: code.file("./code/keys-of-the-provider.ts"),
})

/**
 * Identified by the provider
 * A request is a person's when it carries a token the provider signed with one of its keys (RS256), issued by it, for
 * the product, not ended nor yet to come: the person it is about, the roles its claim gives, and as their attributes
 * the claims the settings name (access 0.3.0); nothing otherwise.
 */
export const ByProvider = implementation({
  owner: "trame", implements: [Identification],
  deps: { bearer: BearerToken, keys: ProviderKeys, settings: ProviderSettings, clock: TheClock, jwt: JsonWebTokens, time: Time, encodings: NodeEncodings, values: ValueTypes },
  body: code.file("./code/by-provider.ts"),
})
