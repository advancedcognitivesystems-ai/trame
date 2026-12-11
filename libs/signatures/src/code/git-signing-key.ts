// The key git signs commits with on this machine, when it signs them by SSH: its file (or the key given itself, written
// to no file: then nothing, ssh-keygen needs a file) and its public key, read from the public file beside it. None when
// git signs otherwise, or not at all.

import { execFileSync } from "node:child_process"
import { existsSync, readFileSync } from "node:fs"
import type { BodyOf } from "#trame/kernel"
import type { GitSigningKey, SigningKey } from "../seals"

const body: BodyOf<typeof GitSigningKey> = ({ git, format, encodings }) => {
  const read = (name: string): string | undefined => {
    try {
      return execFileSync(git.program, [git.config, git.get, name], { encoding: encodings.utf8 as BufferEncoding }).trim()
    } catch {
      return undefined
    }
  }
  return {
    key: (): SigningKey | undefined => {
      if (read(git.format) !== git.ssh) return undefined
      const file = read(git.key)
      if (!file || file.startsWith(git.literal)) return undefined
      const publicFile = file.endsWith(git.public) ? file : file + git.public
      if (!existsSync(publicFile)) return undefined
      const [type, key] = readFileSync(publicFile, encodings.utf8 as BufferEncoding).trim().split(format.field)
      return type && key ? { file, public: [type, key].join(format.field) } : undefined
    },
  }
}

export default body
