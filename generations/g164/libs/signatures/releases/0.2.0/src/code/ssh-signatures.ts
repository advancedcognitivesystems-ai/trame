// A record signed by SSH key: with the key this machine signs with, when the graph declares it as its signer's;
// ssh-keygen signs what the record says, for the namespace of evidence, and writes the signature armored. Nothing
// otherwise: the next way the project chose seals it.

import { execFileSync } from "node:child_process"
import type { BodyOf } from "#trame/kernel"
import type { SshSignatures } from "../seals"

const body: BodyOf<typeof SshSignatures> = ({ covered, keys, format, namespace, ways, encodings }) => {
  const [, ssh] = ways
  return {
    seal: (record, signer) => {
      const key = keys.key()
      if (!key || !signer.keys.includes(key.public)) return undefined
      const signed = execFileSync(format.program, [format.sign, format.signing, format.keyFile, key.file, format.namespace, namespace], {
        input: covered.text({ ...record, signature: ssh }), encoding: encodings.utf8 as BufferEncoding,
      })
      return { seal: signed.trim(), way: ssh }
    },
  }
}

export default body
