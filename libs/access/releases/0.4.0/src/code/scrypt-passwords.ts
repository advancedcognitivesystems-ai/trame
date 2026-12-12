// Passwords hashed by Node.js's scrypt with OWASP's parameters at the cost decided (access 0.4.0) and a salt of their own,
// kept as the name, the parameters, the salt and the hash, one after the other; a password given is hashed again with
// what was kept, and compared in constant time (C7, access 0.1.0).

import { randomBytes, scrypt, timingSafeEqual } from "node:crypto"
import type { BodyOf } from "#trame/kernel"
import type { ScryptPasswords } from "../accounts"

const body: BodyOf<typeof ScryptPasswords> = ({ scrypt: s, cost: work, encodings }) => {
  const derive = (password: string, salt: Buffer, cost: number, blockSize: number, parallelization: number, length: number) =>
    new Promise<Buffer>((done, fail) =>
      scrypt(password, salt, length, { N: cost, r: blockSize, p: parallelization, maxmem: s.memory }, (error, key) => (error ? fail(error) : done(key))))
  return {
    hash: async (password: string) => {
      const salt = randomBytes(s.salt)
      const key = await derive(password, salt, work, s.blockSize, s.parallelization, s.length)
      return [s.name, work, s.blockSize, s.parallelization, salt.toString(encodings.hex as "hex"), key.toString(encodings.hex as "hex")].join(s.separator)
    },
    verify: async (password: string, kept: string) => {
      const [name, cost, blockSize, parallelization, salt, hash] = kept.split(s.separator)
      if (name !== s.name || salt === undefined || hash === undefined) return false
      const expected = Buffer.from(hash, encodings.hex as "hex")
      const key = await derive(password, Buffer.from(salt, encodings.hex as "hex"), Number(cost), Number(blockSize), Number(parallelization), expected.length)
      return timingSafeEqual(key, expected)
    },
  }
}

export default body
