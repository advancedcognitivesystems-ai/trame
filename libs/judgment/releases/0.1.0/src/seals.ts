/** Judgment · Seals */

import { code } from "#trame/kernel"
import { port } from "#trame/kinds/port"
import { implementation } from "#trame/kinds/implementation"
import { adr } from "#trame/kinds/adr"
import { Sha256 } from "#std/algorithms"
import { NodeEncodings } from "#std/system"
import { ValueTypes } from "#std/algebra"
import { EvidenceHolds } from "./product"

// How a record of evidence holds what it says (g72; Trame's until the judgment had its library, 1 December): the engine
// seals each record it writes, and counts a record only while its seal matches. The port says what a seal is; a
// realization says how it is made, and a project chooses one where its commands run.

export interface Signatures {
  /** The seal of a record: computed from everything it says but its seal. */
  seal(record: Readonly<Record<string, unknown>>): string
}

/**
 * Signatures
 * How a record of evidence is sealed: from what it says (who, when, on which fingerprint, with what code), so that a
 * record changed after it was recorded is told from one the engine wrote. A seal anyone may compute again (an
 * attribution) guards against a slip, not against a forger; a key held outside the graph would.
 */
export const Signatures = port<Signatures>({ owner: "trame", declaredEffects: [] })

/**
 * Attribution
 * A record's seal: the SHA-256 of what it says, its keys in order at every depth, its seal left out. Anyone may compute
 * it again: it tells a record the engine wrote from one changed by hand afterwards, which is then not counted, but it
 * proves no one's identity; a key, later, would be another realization of the port.
 */
export const Attribution = implementation({
  owner: "trame",
  implements: [Signatures],
  deps: { sha256: Sha256, encodings: NodeEncodings, values: ValueTypes },
  body: code.file("./code/seals/attribution.ts"),
})

/**
 * A record is sealed with what it says
 * Each record of evidence carries the seal of what it says, made by a realization of Signatures that a project chooses
 * where its commands run; the engine counts a record only while its seal matches.
 */
export const SealedWithWhatItSays = adr({
  owner: "trame",
  context: "The evidence of the SDLC is a file anyone can edit: a record changed by hand would count as if the engine had written it, and a guide could only ask not to.",
  consequences: "Each record carries its seal; the compiler counts a record only while its seal matches, and says which one does not. A signature with a key is another realization of the same port.",
  rejected: {
    "A key now": "where keys live is a question still open; the seal changes nothing to how a record is given",
    "No seal, a rule in the guide": "a rule nobody checks protects nothing",
  },
  serves: [EvidenceHolds],
  appliedBy: [Signatures, Attribution],
})
