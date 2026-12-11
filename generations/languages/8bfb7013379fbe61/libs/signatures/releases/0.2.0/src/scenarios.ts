/** Signatures · Scenarios */

import { environment } from "#trame/kinds/environment"
import { binding } from "#trame/kinds/binding"
import { decision } from "#trame/kinds/decision"
import { catalog } from "#trame/kinds/catalog"
import { scenario } from "#trame/kinds/scenario"
import { adr } from "#trame/kinds/adr"
import { Strategy, Plugin, Adapter } from "#std/patterns"
import { AsTheLanguageSays } from "#judgment/hardening"
import {
  Signatures, SealChecks, Attribution, AttributionCheck, SshSignatures, SshSignatureCheck, CanonicalRecord, KeyInMemory, KeysKept, SealWays,
  SigningKeys, GitSigningKey, SshSignatureFormat, type EvidenceRecord, type SigningKey,
} from "./seals"
import { SealedAsChosen } from "./product"
import { WordsLanguage } from "./words"

// What the library offers is played here: a record sealed by attribution and checked; a signature ssh-keygen made once
// (its key thrown away), checked by Node.js alone; the SSH way, which seals nothing without a key at hand that the
// graph declares as its signer's. Signing for real takes ssh-keygen and a person's key: the projects that choose it
// check it on their machines.

/**
 * Test
 * Where the library's scenarios run, and its build evaluates.
 */
export const Test = environment({ owner: "trame", evaluates: true })

/**
 * Judged as the language says
 * Where the library's build evaluates, it raises nothing.
 */
export const LanguageJudgment = binding({
  owner: "trame", chooses: [AsTheLanguageSays], environments: [Test], follows: [Strategy], serves: [SealedAsChosen],
  context: "The library raises nothing the language does not.",
})

/**
 * Sealed as a project would
 * The SSH way first, attribution after, as a project that signs by key chooses them; both checked.
 */
export const SealedInOrder = binding({
  owner: "trame", chooses: [SshSignatures, Attribution], environments: [Test], follows: [Plugin], serves: [SealedAsChosen],
  context: "A project chooses its ways in order: the scenarios play the order a project that signs by key would choose.",
})

/**
 * Every way checked
 * The checks of each way the library offers.
 */
export const EveryWayChecked = binding({
  owner: "trame", chooses: [AttributionCheck, SshSignatureCheck], environments: [Test], follows: [Plugin], serves: [SealedAsChosen],
  context: "The engine knows every way: the scenarios check each one.",
})

/**
 * The key at hand, in memory
 * In the scenarios, the key at hand is the one a scenario gives.
 */
export const KeyOfTheScenarios = binding({
  owner: "trame", chooses: [KeyInMemory], environments: [Test], follows: [Strategy], serves: [SealedAsChosen],
  context: "Signing for real takes ssh-keygen and a person's key: the scenarios say which key is at hand.",
})

/**
 * Seals of the scenarios
 * A record of evidence, the same record changed afterwards, a signature ssh-keygen made once of the record for the
 * namespace of evidence (its key thrown away), that key's public part, a key the signer never declared, and a signature
 * of the same record made for git's namespace (another key thrown away).
 */
export const SealSamples = decision<{ record: EvidenceRecord; changed: EvidenceRecord; signature: string; key: string; other: SigningKey; elsewhere: string }>({
  owner: "trame",
  value: {
    record: { node: "sample.Check", source: "check", at: "2026-12-10", value: 1, by: "ada", signature: "ssh" },
    changed: { node: "sample.Check", source: "check", at: "2026-12-10", value: 0, by: "ada", signature: "ssh" },
    signature: [
      "-----BEGIN SSH SIGNATURE-----",
      "U1NIU0lHAAAAAQAAADMAAAALc3NoLWVkMjU1MTkAAAAgMrZk/Q85PxH/cewOcGC6WXZ2EF",
      "LVIgmA0jp4CLflxPwAAAAOdHJhbWUtZXZpZGVuY2UAAAAAAAAABnNoYTUxMgAAAFMAAAAL",
      "c3NoLWVkMjU1MTkAAABAles2PdEoJrT7V6UR7NUFeh+dfdYilxjEdI9LQY9sADWexuovW/",
      "vH+XFY9cd2i5McZL6J1yYAmj3b592N03l6Aw==",
      "-----END SSH SIGNATURE-----",
    ].join("\n"),
    key: "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIDK2ZP0POT8R/3HsDnBgull2dhBS1SIJgNI6eAi35cT8",
    other: { file: "/nowhere/id_ed25519", public: "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIDK2ZP0POT8R/3HsDnBgull2dhBS1SIJgNI6eAi35cT9" },
    elsewhere: [
      "-----BEGIN SSH SIGNATURE-----",
      "U1NIU0lHAAAAAQAAADMAAAALc3NoLWVkMjU1MTkAAAAgD8wophbV4nuOvPKlE5FYs3FLzr",
      "BVl0SRKKh5dvpfGegAAAADZ2l0AAAAAAAAAAZzaGE1MTIAAABTAAAAC3NzaC1lZDI1NTE5",
      "AAAAQFIHTnss9gnohHaW+F550lcN0w8kTK7BeAIr/79hu8y0JEW9QadKLXZu/4q/dfh+Gk",
      "f6u/Gurzu/62KfB2JUUw4=",
      "-----END SSH SIGNATURE-----",
    ].join("\n"),
  },
})

/**
 * What the scenarios check
 */
export const SealChecksSaid = catalog({
  owner: "trame",
  language: WordsLanguage,
  messages: () => ({
    attributed: () => "Without a key at hand, the SSH way seals nothing, and attribution seals the record; its check holds, and no longer once the record is changed",
    notTheirs: () => "A key at hand the graph does not declare as the signer's signs nothing",
    signed: () => "A signature ssh-keygen made holds for the record it signed, by the key it holds, and no longer once the record is changed",
    unknown: () => "A seal that is no SSH signature does not hold, and says no key",
    elsewhere: () => "A signature made for another namespace than evidence's does not hold, and says no key",
    through: () => "A record given through an agent is sealed by attribution with whom it went through, and holds",
    gitsKey: () => "Git's key is none, or a key whose file is named and whose public part is its type and its key",
  }),
})

/**
 * Records sealed in the project's order
 * The SSH way first: without a key at hand, or with one the signer never declared, it seals nothing, and attribution
 * seals the record, which its check holds until the record is changed.
 */
export const SealedInTheProjectsOrder = scenario({
  owner: "trame",
  verifies: [SshSignatures, Attribution, AttributionCheck, CanonicalRecord, KeyInMemory],
  env: Test,
  deps: { ways: Signatures, checks: SealChecks, keys: KeysKept, words: SealWays, samples: SealSamples, said: SealChecksSaid },
  body: ({ ways, checks, keys, words, samples, said }) => async (check) => {
    const [attribution] = words
    const signer = { by: String(samples.record.by), keys: [samples.key] }
    const first = (record: EvidenceRecord) => ways.map((way) => way.seal(record, signer)).find((sealed) => sealed !== undefined)
    const sealed = first(samples.record)
    const checked = checks.find((c) => c.way === sealed?.way)
    const kept = (record: EvidenceRecord) => ({ ...record, signature: sealed?.way })
    check(said.attributed(), sealed?.way === attribution && !!checked?.check(kept(samples.record), sealed.seal).holds && !checked.check(kept(samples.changed), sealed.seal).holds)
    keys.give(samples.other)
    check(said.notTheirs(), first(samples.record)?.way === attribution)
    const through = { ...samples.record, through: [signer.by] }
    const sealedThrough = first(through)
    check(said.through(), sealedThrough?.way === attribution && !!checked?.check({ ...through, signature: sealedThrough.way }, sealedThrough.seal).holds)
  },
})

/**
 * Signatures checked by Node.js
 * A signature ssh-keygen made holds for its record, and gives the key that made it; the record changed, it no longer
 * holds; a seal by attribution is no signature.
 */
export const SignaturesChecked = scenario({
  owner: "trame",
  verifies: [SshSignatureCheck, CanonicalRecord],
  env: Test,
  deps: { checks: SealChecks, words: SealWays, samples: SealSamples, said: SealChecksSaid },
  body: ({ checks, words, samples, said }) => async (check) => {
    const [, ssh] = words
    const checking = checks.find((c) => c.way === ssh)
    const held = checking?.check(samples.record, samples.signature)
    check(said.signed(), !!held?.holds && held.key === samples.key && !checking?.check(samples.changed, samples.signature).holds)
    const other = checking?.check(samples.record, samples.key)
    check(said.unknown(), !!other && !other.holds && other.key === undefined)
    const elsewhere = checking?.check(samples.record, samples.elsewhere)
    check(said.elsewhere(), !!elsewhere && !elsewhere.holds && elsewhere.key === undefined)
  },
})

/**
 * On the machine
 * Where git's configuration is read as the machine has it.
 */
export const OnTheMachine = environment({ owner: "trame" })

/**
 * Git's key, read on the machine
 * Where the scenarios read the machine, the key at hand is git's.
 */
export const GitsKeyRead = binding({
  owner: "trame", chooses: [GitSigningKey], environments: [OnTheMachine], follows: [Adapter], serves: [SealedAsChosen],
  context: "What git says of the key it signs with differs from one machine to the next: the scenario reads it as it is.",
})

/**
 * Git's key, as the machine has it
 * Read on any machine, git's key is none, or a key whose file is named and whose public part is a type and a key.
 */
export const GitsKeyAsTheMachineHasIt = scenario({
  owner: "trame",
  verifies: [GitSigningKey],
  env: OnTheMachine,
  deps: { keys: SigningKeys, format: SshSignatureFormat, said: SealChecksSaid },
  body: ({ keys, format, said }) => async (check) => {
    const key = keys.key()
    const [type, bytes, more] = key?.public.split(format.field) ?? []
    check(said.gitsKey(), key === undefined || (!!key.file && !!type && !!bytes && more === undefined))
  },
})

/**
 * Played on what a project runs
 * The ways are played on Node.js's hashing and signatures; only the key at hand is in memory.
 */
export const PlayedAsAProjectRuns = adr({
  owner: "trame",
  context: "A seal that checks badly counts a forged record: a double of the hashing or of the verification would agree with the scenarios whatever Node.js does.",
  consequences: "The scenarios hash and verify for real; the signature they check is a sample ssh-keygen made once, its key thrown away; the key at hand is the one a scenario gives.",
  rejected: { "Signing in the scenarios": "it takes ssh-keygen and a key on the machine that plays them" },
  serves: [SealedAsChosen],
  appliedBy: [LanguageJudgment, SealedInOrder, EveryWayChecked, KeyOfTheScenarios, GitsKeyRead],
})
