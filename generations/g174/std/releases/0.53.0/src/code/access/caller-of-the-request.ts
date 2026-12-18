// The caller of the request, on a machine: the scope follows the work it was given to through what it awaits (Node.js's
// AsyncLocalStorage), so requests served together each keep their own caller (C7, std 0.42.0).

import { AsyncLocalStorage } from "node:async_hooks"
import type { BodyOf } from "#trame/kernel"
import type { CallerOfTheRequest, Scope } from "../../access"

const body: BodyOf<typeof CallerOfTheRequest> = () => {
  const scopes = new AsyncLocalStorage<Scope>()
  return {
    current: () => scopes.getStore(),
    within: <T>(scope: Scope, work: () => Promise<T>): Promise<T> => scopes.run(scope, work),
  }
}

export default body
