// A deployment's secrets read from the environment it runs in (access 0.3.0): a variable a CI or a host gives it, by
// its name; nothing when it was not given.

import type { BodyOf } from "#trame/kernel"
import type { SecretsInTheEnvironment } from "../accounts"

const body: BodyOf<typeof SecretsInTheEnvironment> = () => ({
  read: (name: string) => process.env[name],
})

export default body
