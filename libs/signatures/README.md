# Signatures

A Trame library (C4): how a record of evidence holds what it says is a strategy a project chooses, not a law of the
language.

Every record `trame ship`, `trame evidence` or `trame coverage` writes carries a seal and the way that made it
(`signature`). Until g161 the engine sealed every record by attribution, a law of its own; since g161 it seals each one
with the ways the project chooses where its commands run, and checks each one by the way it names.

- `src/seals.ts` — the extension point `Signatures`: a project's ways of sealing, in the order its choice writes them,
  the first that seals a record for its signer winning (pattern Plugin). `Attribution`: the SHA-256 of what the record
  says (`CanonicalRecord`: JSON, its keys in order at every depth, the seal left out); it tells a record changed by hand,
  proves no one's identity, and seals every record. `SshSignatures`: a signature by the key git signs the person's
  commits with (`GitSigningKey`: `gpg.format ssh`, `user.signingKey`, the standard `GitSigning`), made by `ssh-keygen -Y
  sign` for the namespace `EvidenceNamespace` (OpenSSH's PROTOCOL.sshsig, `SshSignatureFormat`), when that key is one
  the signer's actor declares (`keys`, a field of the kind `actor` since g161); nothing otherwise, for the next way. The
  extension point `SealChecks` holds every way's check (`AttributionCheck`; `SshSignatureCheck`, by Node.js alone, Ed25519,
  which gives the key that signed): the engine checks a record by the way it names, and counts a signature only when its
  key is declared for its signer (or for the agent it went through). ADR "Evidence sealed as its project chooses".
- `src/published.ts` (0.2.0) — whether the keys the actors declare are those their people publish: the extension point
  `PublishedKeys` (each add-on answers for one place an actor's identities name, std's `IdentityPlaces`),
  `SigningKeysOnGitHub` (GitHub's REST API, a user's SSH signing keys, read by fetch without a token:
  `GitHubSigningKeys`), and the command `keys` (`KeysOfTheActors`, in the component `SignatureCommands`): each key
  declared, published, absent or unread; it fails unless every one is published. A project takes it by the composition
  `KeysCheckedOnAMachine`, chooses the places it reads, and has a check of its shipments run it. ADR "Keys checked where
  their people publish them".
- `src/keys.ts` — the scenarios of the command, on a small project of the library's own (`#signatures/samples/keyed`)
  compiled by the engine that plays them; what GitHub publishes is kept in memory (`KeysPublishedHere`).
- `src/scenarios.ts` — the ways played on Node.js's hashing and signatures: a signature ssh-keygen made once (its key
  thrown away), one made for git's namespace, the key at hand in memory (`KeyInMemory`); git's key read on the machine.

A project seals by SSH key once its person's actor declares the key git signs with (`keys: ["ssh-ed25519 AAAA…"]`,
the type and the key, without comment) and its binding chooses `SshSignatures` before `Attribution` (Trame's
`OurWaysOfSealing`). An agent in a container thrown away and a runner of GitHub hold no durable key: their evidence is
sealed by attribution, and says so.
