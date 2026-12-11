// A record's seal, by attribution: the SHA-256 of what it says, its keys in order at every depth, its seal left out.
// It seals every record.

import { createHash } from "node:crypto"
import type { BodyOf } from "#trame/kernel"
import type { Attribution } from "../seals"

const body: BodyOf<typeof Attribution> = ({ covered, sha256, encodings, ways }) => {
  const [attribution] = ways
  return {
    seal: (record) => ({ seal: createHash(sha256.algorithm).update(covered.text(record)).digest(encodings.hex as "hex"), way: attribution }),
  }
}

export default body
