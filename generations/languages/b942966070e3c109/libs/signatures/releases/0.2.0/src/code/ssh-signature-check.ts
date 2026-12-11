// An SSH signature checked by Node.js alone (PROTOCOL.sshsig): its armor read, its preamble and version, the namespace
// of evidence, an Ed25519 key; what it signs written again (the preamble, the namespace, the reserved string, the hash
// named and the hash of what the record says) and its signature verified with the key it holds, which it gives. Any
// other signature does not hold.

import { createHash, createPublicKey, verify } from "node:crypto"
import type { BodyOf } from "#trame/kernel"
import type { SshSignatureCheck } from "../seals"

const body: BodyOf<typeof SshSignatureCheck> = ({ covered, format, namespace, ways, encodings, counts }) => {
  const [, ssh] = ways
  const empty = Buffer.alloc(counts.zero)
  /** A string as SSH writes it: its length, then its bytes (RFC 4251, § 5). */
  const string = (bytes: Buffer) => {
    const length = Buffer.alloc(format.length)
    length.writeUInt32BE(bytes.length)
    return Buffer.concat([length, bytes])
  }
  /** The strings of a blob, one after the other. */
  const reader = (blob: Buffer) => {
    let at: number = counts.zero
    return {
      raw: (n: number) => blob.subarray(at, (at += n)),
      next: () => {
        const n = blob.readUInt32BE(at)
        at += format.length
        return blob.subarray(at, (at += n))
      },
    }
  }
  const text = (bytes: Buffer) => bytes.toString(encodings.utf8 as BufferEncoding)
  return {
    way: ssh,
    check: (record, seal) => {
      try {
        const armored = seal.split(format.endOfLine).filter((line) => line !== format.begin && line !== format.end).join(String())
        const blob = reader(Buffer.from(armored, format.armor as BufferEncoding))
        const magic = Buffer.from(format.magic)
        if (!blob.raw(magic.length).equals(magic) || blob.raw(format.length).readUInt32BE() !== format.version) return { holds: false }
        const key = blob.next()
        const space = blob.next()
        blob.next()
        const hash = text(blob.next())
        const signature = reader(blob.next())
        const keyParts = reader(key)
        if (text(keyParts.next()) !== format.ed25519 || text(signature.next()) !== format.ed25519 || text(space) !== namespace || hash !== format.hash) return { holds: false }
        const publicKey = createPublicKey({ key: { kty: format.jwkType, crv: format.jwkCurve, x: keyParts.next().toString(format.jwkBytes as BufferEncoding) }, format: format.jwk as "jwk" })
        const digest = createHash(hash).update(covered.text(record)).digest()
        const signed = Buffer.concat([magic, string(space), string(empty), string(Buffer.from(hash)), string(digest)])
        return { holds: verify(null, signed, publicKey, signature.next()), key: [format.ed25519, key.toString(format.armor as BufferEncoding)].join(format.field) }
      } catch {
        return { holds: false }
      }
    },
  }
}

export default body
