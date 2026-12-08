/** Judgment · Scenarios */

import { HoleCode, Severity } from "#trame/kernel"
import { environment } from "#trame/kinds/environment"
import { binding } from "#trame/kinds/binding"
import { decision } from "#trame/kinds/decision"
import { catalog } from "#trame/kinds/catalog"
import { scenario } from "#trame/kinds/scenario"
import { adr } from "#trame/kinds/adr"
import { Strategy, Adapter } from "#std/patterns"
import { JudgedAsAProjectWants, EffectsSaidOnce, EvidenceHolds } from "./product"
import { Hardening, AsTheLanguageSays, EveryWarning } from "./hardening"
import { Commands, Effects } from "./effects"
import { Signatures, Attribution } from "./seals"

// The library's code played where its build evaluates: its ways of judging through their port, as a project chooses
// them; the commands made for each effect; the seal of a record. Nothing touches the machine but the hash a seal is.

/**
 * Test
 * Where the library's build evaluates: its scenarios run here.
 */
export const Test = environment({ owner: "trame", evaluates: true })

/**
 * Judged as the language says
 * Where the library's build evaluates, it raises nothing: each problem as the language judges it.
 */
export const LanguageJudgment = binding({
  owner: "trame",
  chooses: [AsTheLanguageSays],
  environments: [Test],
  follows: [Strategy],
  serves: [JudgedAsAProjectWants],
  context: "The library raises nothing the language does not: its warnings are points to watch, as in any project that says nothing.",
})

/**
 * Strict
 * Where a scenario plays the strict judgment: every warning an error.
 */
export const Strict = environment({ owner: "trame" })

/**
 * Judged strictly
 * In Strict, every warning is an error.
 */
export const StrictJudgment = binding({
  owner: "trame",
  chooses: [EveryWarning],
  environments: [Strict],
  follows: [Strategy],
  serves: [JudgedAsAProjectWants],
  context: "A project that leaves nothing to watch chooses it; the library plays it here, through its port, as such a project would.",
})

/**
 * Sealed by attribution
 * Where the library's build evaluates, a record is sealed by attribution, as the projects that keep evidence choose.
 */
export const SealedInTheScenarios = binding({
  owner: "trame",
  chooses: [Attribution],
  environments: [Test],
  follows: [Adapter],
  serves: [EvidenceHolds],
  context: "The seal is played through its port, as a project's commands reach it.",
})

/**
 * The language the library speaks
 * British English, the language Trame's engine and its documents speak: what the library's scenarios say sits beside
 * what the engine says.
 */
export const WordsLanguage = decision<{ tag: string }>({
  owner: "trame",
  value: { tag: "en-GB" },
  rejected: { "std's language of its scenarios": "a choice of std's, which may change for std's reasons" },
})

/**
 * What the library's scenarios check
 */
export const ScenarioChecks = catalog({
  owner: "trame",
  language: WordsLanguage,
  messages: () => ({
    commandsMade: () => "A command is made for each effect, from its text, which it keeps as it is",
    judgedAsTheLanguage: () => "As the language says, a warning stays a warning and an error an error",
    judgedStrictly: () => "Strictly, a warning becomes an error, and an error and a blocking problem stay as they are",
    sealedAlike: () => "A record is sealed alike whatever the order of its keys, its own seal left out",
    sealChanged: () => "A record changed after it was sealed no longer matches its seal",
  }),
})

/**
 * What the library's scenarios are given
 * A command's text; a record, the same record written in another order, and what is changed in it.
 */
export const ScenarioData = decision<{
  command: string
  record: Record<string, unknown>
  reordered: Record<string, unknown>
  changed: { key: string; value: string }
}>({
  owner: "trame",
  value: {
    command: "SELECT 1",
    record: { node: "sdlc.Check", source: "check", verdict: "passed", by: "claude", at: "2026-12-01", detail: { a: "1", b: "2" } },
    reordered: { detail: { b: "2", a: "1" }, at: "2026-12-01", by: "claude", verdict: "passed", source: "check", node: "sdlc.Check" },
    changed: { key: "verdict", value: "failed" },
  },
})

/**
 * Judged as the language says
 * Through its port where the library's build evaluates, a warning stays a warning, an error an error.
 */
export const JudgedAsTheLanguage = scenario({
  owner: "trame",
  verifies: [AsTheLanguageSays],
  env: Test,
  deps: { judge: Hardening, checks: ScenarioChecks },
  body: ({ judge, checks }) => async (check) => {
    check(checks.judgedAsTheLanguage(), judge.severityOf({ code: HoleCode.ownerMissing, severity: Severity.warning }) === Severity.warning &&
      judge.severityOf({ code: HoleCode.literalInBody, severity: Severity.error }) === Severity.error)
  },
})

/**
 * Judged strictly
 * Through its port in Strict, a warning becomes an error, an error and a blocking problem stay as they are.
 */
export const JudgedStrictly = scenario({
  owner: "trame",
  verifies: [EveryWarning],
  env: Strict,
  deps: { judge: Hardening, checks: ScenarioChecks },
  body: ({ judge, checks }) => async (check) => {
    check(checks.judgedStrictly(), judge.severityOf({ code: HoleCode.ownerMissing, severity: Severity.warning }) === Severity.error &&
      judge.severityOf({ code: HoleCode.literalInBody, severity: Severity.error }) === Severity.error &&
      judge.severityOf({ code: HoleCode.valueUndecided, severity: Severity.blocking }) === Severity.blocking)
  },
})

/**
 * Commands are made for each effect
 * The command maker gives, for each word of effects, a command of that intent from its text, and the text it was given
 * is the command: nothing added, nothing lost.
 */
export const CommandsMade = scenario({
  owner: "trame",
  verifies: [Commands],
  env: Test,
  deps: { commands: Commands, effects: Effects, data: ScenarioData, checks: ScenarioChecks },
  body: ({ commands, effects, data, checks }) => async (check) => {
    const made = effects.map((e) => commands[e](data.command))
    check(checks.commandsMade(), made.length === effects.length && made.every((c) => c === data.command))
  },
})

/**
 * A record holds its seal
 * Sealed through its port, a record and the same record written in another order have one seal, which a record that
 * carries it gives again; a record changed afterwards has another.
 */
export const RecordsSealed = scenario({
  owner: "trame",
  verifies: [Attribution],
  env: Test,
  deps: { signatures: Signatures, data: ScenarioData, checks: ScenarioChecks },
  body: ({ signatures, data, checks }) => async (check) => {
    const seal = signatures.seal(data.record)
    check(checks.sealedAlike(), seal === signatures.seal(data.reordered) && seal === signatures.seal({ ...data.record, seal }))
    check(checks.sealChanged(), seal !== signatures.seal({ ...data.record, [data.changed.key]: data.changed.value }))
  },
})

/**
 * How the library's scenarios run
 * The library judges itself as the language says, plays the strict way of judging through its port in an environment of
 * its own, and seals by attribution, as a project that keeps evidence does.
 */
export const HowTheScenariosRun = adr({
  owner: "trame",
  context: "The library offers ways of judging and a seal to every project: its own scenarios prove that they keep their ports' promises, before any project relies on them.",
  consequences: "A project that judges harder chooses EveryWarning or one of its own (C4); the library leaves its warnings as points to watch.",
  rejected: { "Strict judgment for the library itself": "a library's warnings are often what its projects decide (a port nobody realizes here)" },
  serves: [JudgedAsAProjectWants, EffectsSaidOnce],
  appliedBy: [LanguageJudgment, StrictJudgment, SealedInTheScenarios],
})
