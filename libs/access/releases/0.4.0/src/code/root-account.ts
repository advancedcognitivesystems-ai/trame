// The root account (C7, access 0.3.0): made at a deployment when the person the product decides has no account, with
// the password the deployment is given as a secret, then granted the role that administers the product. An account of
// that name made otherwise (someone who signed up under it) is never granted the role: the deployment says so, and
// leaves it to the operators.

import type { ProvidedBy } from "#trame/kernel"
import type { AccountKeeping, RootWay, SecretReading, RootStates, RootPrepared } from "../accounts"

export interface Deps {
  accounts: AccountKeeping
  settings: RootWay
  secrets: SecretReading
  states: ProvidedBy<typeof RootStates>
}

const body = ({ accounts, settings, secrets, states }: Deps) => {
  const [made, ready, missing, taken] = states
  return {
    /**
     * What preparing the root account did (made it, found it ready, its secret missing, its name taken), and whether
     * the deployment stops on it: only an account of that name that holds no such role stops it.
     */
    prepare: async (): Promise<RootPrepared> => {
      const { person, role, secret } = settings
      if (await accounts.holds(person, role)) return { state: ready, stops: false }
      const password = secrets.read(secret)
      if (password === undefined) return { state: missing, stops: false }
      if (!(await accounts.create(person, password))) return { state: taken, stops: true }
      await accounts.grant(person, role)
      return { state: made, stops: false }
    },
  }
}

export type Api = ReturnType<typeof body>
export default body
