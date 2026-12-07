// The tokens of sessions drawn by Node.js's random source, written in base64url; kept by their SHA-256 digest, in
// hexadecimal (C7, access 0.1.0).

import { createHash, randomBytes } from "node:crypto"
import type { BodyOf } from "#trame/kernel"
import type { RandomTokens } from "../accounts"

const body: BodyOf<typeof RandomTokens> = ({ size, sha, encodings }) => ({
  draw: () => randomBytes(size.bytes).toString(size.encoding as "base64url"),
  digest: (token: string) => createHash(sha.algorithm).update(token).digest(encodings.hex as "hex"),
})

export default body
