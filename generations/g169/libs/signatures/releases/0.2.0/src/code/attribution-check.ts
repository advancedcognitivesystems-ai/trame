// A seal by attribution, checked: it holds while it is the SHA-256 of what the record says.

import { createHash } from "node:crypto"
import type { BodyOf } from "#trame/kernel"
import type { AttributionCheck } from "../seals"

const body: BodyOf<typeof AttributionCheck> = ({ covered, sha256, encodings, ways }) => {
  const [attribution] = ways
  return {
    way: attribution,
    check: (record, seal) => ({ holds: createHash(sha256.algorithm).update(covered.text(record)).digest(encodings.hex as "hex") === seal }),
  }
}

export default body
