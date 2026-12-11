/** Signatures · Seals */

import { code } from "#trame/kernel"
import { extensionPoint, port } from "#trame/kinds/port"
import { implementation } from "#trame/kinds/implementation"
import { fn } from "#trame/kinds/function"
import { standard } from "#trame/kinds/standard"
import { vocabulary } from "#trame/kinds/vocabulary"
import { decision } from "#trame/kinds/decision"
import { adr } from "#trame/kinds/adr"
import { Sha256 } from "#std/algorithms"
import { NodeEncodings } from "#std/system"
import { ValueTypes, Counts } from "#std/algebra"
import { SealedAsChosen } from "./product"

// How a record of evidence holds what it says (g72; libs/judgment's until 10 December): each record the engine writes
// carries a seal and the way that made it. A project chooses its ways in order, an extension point: the first that can
// seal a record for its signer seals it. The engine knows every way, an extension point of its own, and checks each
// record by the way it names: a record changed afterwards, or signed by a key its signer never declared, is not counted.

/** A record of evidence, as its file keeps it. */
export type EvidenceRecord = Readonly<Record<string, unknown>>

/** Who signs a record: their handle, and the public keys the graph declares for them, in OpenSSH's form. */
export interface Signer {
  readonly by: string
  readonly keys: readonly string[]
}

/** A record sealed: its seal, and the way that made it (a word of SealWays), which the record says. */
export interface Sealed {
  readonly seal: string
  readonly way: string
}

/**
 * One way of sealing: the record sealed for its signer, what it says kept with the way that sealed it (its signature),
 * or nothing when this way cannot seal for them here.
 */
export interface SealWay {
  seal(record: EvidenceRecord, signer: Signer): Sealed | undefined
}

/**
 * Signatures
 * How a project seals the records of evidence it writes: each add-on its choice makes, in their order, is asked; the
 * first that seals a record for its signer seals it. A key at hand first, attribution after, and every record is
 * sealed.
 */
export const Signatures = extensionPoint<SealWay>({ owner: "trame", declaredEffects: { seal: ["read", "process"] } })

/** What a way says of a record it sealed: whether the seal holds what the record says, and the key that made it, if any. */
export interface SealCheck {
  readonly holds: boolean
  readonly key?: string
}

/** One way of checking: the way it checks (a word of SealWays), and its check of a record's seal. */
export interface SealChecking {
  readonly way: string
  check(record: EvidenceRecord, seal: string): SealCheck
}

/**
 * The checks of seals
 * Every way the engine knows, each an add-on: a record is checked by the way it names. A record whose way none checks
 * is not counted.
 */
export const SealChecks = extensionPoint<SealChecking>({ owner: "trame", declaredEffects: [] })

/**
 * The ways of sealing
 * What a record says of the way that sealed it.
 */
export const SealWays = vocabulary({
  owner: "trame",
  words: {
    attribution: "The SHA-256 of what the record says: it tells a record changed by hand, and proves no one's identity",
    ssh: "A signature by the signer's SSH key, which the graph declares as theirs: it proves who signed",
  },
  serves: [SealedAsChosen],
})

/** A record's text as its seal covers it. */
export interface RecordText {
  text(record: EvidenceRecord): string
}

/**
 * What a seal covers
 * A record as its seal covers it: JSON of everything it says but its seal, its keys in order at every depth.
 */
export const CanonicalRecord = fn({
  owner: "trame", serves: [SealedAsChosen],
  deps: { values: ValueTypes },
  body: ({ values }): RecordText => {
    /** The same value, its keys in order at every depth. */
    const canonical = (v: unknown): unknown =>
      Array.isArray(v) ? v.map(canonical)
      : v !== null && values.isObject(v) ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, canonical((v as Record<string, unknown>)[k])]))
      : v
    return {
      text: (record) => {
        const { seal: _, ...said } = record
        return JSON.stringify(canonical(said))
      },
    }
  },
})

/**
 * Attribution
 * A record's seal: the SHA-256 of what it says. Anyone may compute it again: it tells a record the engine wrote from one
 * changed by hand afterwards, which is then not counted, but it proves no one's identity. It seals every record.
 */
export const Attribution = implementation({
  owner: "trame",
  implements: [Signatures],
  deps: { covered: CanonicalRecord, sha256: Sha256, encodings: NodeEncodings, ways: SealWays },
  body: code.file("./code/attribution.ts"),
})

/**
 * Attribution, checked
 * A seal by attribution holds while it is the SHA-256 of what the record says.
 */
export const AttributionCheck = implementation({
  owner: "trame",
  implements: [SealChecks],
  deps: { covered: CanonicalRecord, sha256: Sha256, encodings: NodeEncodings, ways: SealWays },
  body: code.file("./code/attribution-check.ts"),
})

/**
 * SSH signatures
 * The format of a signature made with an SSH key (OpenSSH's PROTOCOL.sshsig): armored, it holds the public key that
 * made it, the namespace it was made for, the hash of the message and the signature of that hash; and ssh-keygen,
 * which makes one from a key or an agent.
 */
export const SshSignatureFormat = standard({
  owner: "trame",
  serves: [SealedAsChosen],
  source: "OpenSSH, PROTOCOL.sshsig (SSH signature format, version 1); ssh-keygen(1), -Y sign and -Y verify",
  url: "https://github.com/openssh/openssh-portable/blob/master/PROTOCOL.sshsig",
  constants: {
    magic: { value: "SSHSIG", meaning: "The preamble of a signature and of what it signs" },
    version: { value: 1, meaning: "The version of the format" },
    length: { value: 4, meaning: "Bytes of the length before each string, big-endian (RFC 4251, § 5)" },
    begin: { value: "-----BEGIN SSH SIGNATURE-----", meaning: "The first line of an armored signature" },
    end: { value: "-----END SSH SIGNATURE-----", meaning: "Its last line" },
    hash: { value: "sha512", meaning: "The hash of the message a signature signs" },
    ed25519: { value: "ssh-ed25519", meaning: "An Ed25519 key, and its signatures (RFC 8709)" },
    field: { value: " ", meaning: "Between the fields of a public key's line: its type, the key in base64, a comment" },
    endOfLine: { value: "\n", meaning: "Between the lines of an armored signature" },
    armor: { value: "base64", meaning: "How an armored signature and a public key's line write their bytes (RFC 4648, § 4)" },
    jwk: { value: "jwk", meaning: "The form Node.js reads an Ed25519 public key in: a JSON Web Key (RFC 8037)" },
    jwkType: { value: "OKP", meaning: "The type of an Ed25519 key as a JSON Web Key (RFC 8037, § 2)" },
    jwkCurve: { value: "Ed25519", meaning: "Its curve (RFC 8037, § 2)" },
    jwkBytes: { value: "base64url", meaning: "How a JSON Web Key writes the key's bytes (RFC 7515, § 2)" },
    program: { value: "ssh-keygen", meaning: "OpenSSH's program that makes a signature" },
    sign: { value: "-Y", meaning: "Its signing and checking operations" },
    signing: { value: "sign", meaning: "Signs what it reads, the signature written out" },
    keyFile: { value: "-f", meaning: "The key: its private file, or its public file when an agent holds it" },
    namespace: { value: "-n", meaning: "The namespace a signature is made for" },
  },
})

/**
 * What evidence is signed for
 * The namespace a signature of evidence is made for: a signature made for something else (a commit, a file) is not one.
 */
export const EvidenceNamespace = decision<string>({
  owner: "trame",
  value: "trame-evidence",
  rejected: { "git's namespace": "a signature of a commit would then pass for one of evidence" },
})

/** The key a machine signs with: its file for ssh-keygen, and its public key in OpenSSH's form. */
export interface SigningKey {
  readonly file: string
  readonly public: string
}

/** The key this machine signs with, if it has one. */
export interface KeyAtHand {
  key(): SigningKey | undefined
}

/**
 * The key at hand
 * The SSH key the machine that writes a record signs with, if it has one.
 */
export const SigningKeys = port<KeyAtHand>({ owner: "trame", declaredEffects: { key: ["read", "process"] } })

/**
 * Git's signing of commits
 * What git's configuration says of how a person signs their commits: the format (ssh), and the key, a file or the key
 * itself after its prefix.
 */
export const GitSigning = standard({
  owner: "trame",
  serves: [SealedAsChosen],
  source: "Git manual: git-config (--get; user.signingKey, gpg.format)",
  url: "https://git-scm.com/docs/git-config#Documentation/git-config.txt-usersigningKey",
  constants: {
    program: { value: "git", meaning: "Git's command line" },
    config: { value: "config", meaning: "Reads its configuration" },
    get: { value: "--get", meaning: "The value of one variable" },
    format: { value: "gpg.format", meaning: "How commits are signed" },
    ssh: { value: "ssh", meaning: "By an SSH key" },
    key: { value: "user.signingKey", meaning: "The key commits are signed with" },
    literal: { value: "key::", meaning: "Before a key given itself, not by its file" },
    public: { value: ".pub", meaning: "The ending of a public key's file beside its private one" },
  },
})

/**
 * Git's key for signing
 * The key git signs commits with on this machine, when it signs them by SSH (gpg.format ssh, user.signingKey): a person
 * who signs their commits signs their evidence with the same key. None otherwise.
 */
export const GitSigningKey = implementation({
  owner: "trame",
  implements: [SigningKeys],
  deps: { git: GitSigning, format: SshSignatureFormat, encodings: NodeEncodings },
  body: code.file("./code/git-signing-key.ts"),
})

/**
 * Signed by SSH key
 * A record signed with the key at hand, when the graph declares it as its signer's: ssh-keygen signs what the record
 * says, for the namespace of evidence; nothing otherwise, for the next way to seal.
 */
export const SshSignatures = implementation({
  owner: "trame",
  implements: [Signatures],
  deps: { covered: CanonicalRecord, keys: SigningKeys, format: SshSignatureFormat, namespace: EvidenceNamespace, ways: SealWays, encodings: NodeEncodings },
  body: code.file("./code/ssh-signatures.ts"),
})

/**
 * SSH signatures, checked
 * A signature holds when it is for the namespace of evidence, by an Ed25519 key, over what the record says: checked by
 * Node.js alone, with the key it holds, which it gives; whether that key is its signer's, the engine judges by the graph.
 */
export const SshSignatureCheck = implementation({
  owner: "trame",
  implements: [SealChecks],
  deps: { covered: CanonicalRecord, format: SshSignatureFormat, namespace: EvidenceNamespace, ways: SealWays, encodings: NodeEncodings, counts: Counts },
  body: code.file("./code/ssh-signature-check.ts"),
})

/**
 * Evidence sealed as its project chooses
 * Each record says the way that sealed it; a project chooses its ways in order, the engine knows them all.
 */
export const SealedByTheWaysChosen = adr({
  owner: "trame",
  context: "Every record was sealed by attribution, a law of the engine: it tells a record changed by hand, and proves no one's identity. A person who signs their commits with a key could not sign their evidence with it, and the language said how evidence is signed (a role's signature, the prelude's SignatureType).",
  consequences: "A project chooses its ways of sealing in order (Signatures, an extension point): SshSignatures first seals with the key at hand when the graph declares it as its signer's, Attribution seals every record. Each record says its way; the engine checks it by that way (SealChecks), and counts a signature only when its key is declared for its signer. The language no longer says how evidence is signed.",
  rejected: {
    "A law of the language": "how a project signs is its choice, as its other strategies",
    "Keys fetched from GitHub at each build": "every build would need the network; a check compares the declared keys with GitHub's",
    "A record refused when its signer has no key": "an agent in a container thrown away, a runner of GitHub, hold no durable key: their evidence is sealed by attribution, and says so",
  },
  serves: [SealedAsChosen],
  appliedBy: [Signatures, SealChecks, SealWays, Attribution, AttributionCheck, SigningKeys, GitSigningKey, SshSignatures, SshSignatureCheck],
})

/** The key this machine signs with, as a scenario says: none, or one the scenario gives. */
export interface KeyGiving {
  give(key: SigningKey | undefined): void
}

/**
 * The key a scenario gives
 * What a scenario says of the key at hand.
 */
export const KeysKept = port<KeyGiving>({ owner: "trame", declaredEffects: [] })

/**
 * The key at hand, in memory
 * None until a scenario gives one.
 */
export const KeyInMemory = fn({
  owner: "trame", implements: [SigningKeys, KeysKept], serves: [SealedAsChosen],
  body: () => {
    let given: SigningKey | undefined
    return { key: () => given, give: (key: SigningKey | undefined) => void (given = key) }
  },
})
