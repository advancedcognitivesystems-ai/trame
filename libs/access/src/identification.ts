/** Access · Identification */

import type { Caller } from "#trame/kernel"
import type { Request } from "#trame/kinds/entry-point"
import { port } from "#trame/kinds/port"
import { fn } from "#trame/kinds/function"
import { Http } from "#std/web"
import { CallersKnown } from "./product"

// Who calls (C7): a port, answered by the strategy a product chooses where it runs: the accounts it keeps (a password,
// then a session), or a provider it trusts (OpenID Connect), of which the graph has only the client. Both read the
// token a caller gives as RFC 6750 says (Authorization: Bearer).

/** Who calls, as a request tells it: nothing when nothing in it identifies anyone. */
export interface CallerIdentification {
  identify(request: Request): Promise<Caller | undefined>
}

/**
 * Who calls
 * Identifies the caller of a request: a person (or a tenant), and the roles they hold; nothing when the request carries
 * nothing that identifies anyone, or something that no longer does (a session over, a token forged).
 */
export const Identification = port<CallerIdentification>({ owner: "trame", declaredEffects: { identify: ["read", "network", "time", "asynchronous"] } })

/** The token a request carries, as RFC 6750 says: nothing without one. */
export interface BearerReading {
  of(request: Request): string | undefined
}

/**
 * The token a request carries
 * Read from its Authorization header, after the scheme Bearer and its space (RFC 6750, § 2.1); nothing without one.
 */
export const BearerToken = fn({
  owner: "trame", serves: [CallersKnown],
  deps: { http: Http },
  body: ({ http }): BearerReading => ({
    of: (request: Request) => {
      const said = request.headers?.[http.authorization]
      return said?.startsWith(http.bearer) ? said.slice(http.bearer.length) : undefined
    },
  }),
})
