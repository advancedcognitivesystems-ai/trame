// The keys a user of GitHub signs with, read from GitHub's REST API by Node.js's fetch, without a token: each object
// of the list GitHub answers gives its key, kept as its type and its key (a comment, if any, left out). Nothing when
// GitHub cannot be reached, or answers no list (an unknown login, a limit of calls).

import type { BodyOf } from "#trame/kernel"
import type { SigningKeysOnGitHub } from "../published"

const body: BodyOf<typeof SigningKeysOnGitHub> = ({ github, places, format, texts, values }) => {
  const [place] = places
  /** A key as OpenSSH writes it, its comment left out. */
  const kept = (key: string) => {
    const [type, bytes] = key.split(format.field)
    return [type, bytes].join(format.field)
  }
  return {
    place,
    keys: async (login: string) => {
      try {
        const answer = await fetch(texts.concat([github.users, login, github.signingKeys]))
        const listed: unknown = answer.ok ? await answer.json() : undefined
        if (!Array.isArray(listed)) return undefined
        return listed.map((k: unknown) => (values.isObject(k) ? (k as Readonly<Record<string, unknown>>)[github.key] : undefined)).filter(values.isText).map(kept)
      } catch {
        return undefined
      }
    },
  }
}

export default body
