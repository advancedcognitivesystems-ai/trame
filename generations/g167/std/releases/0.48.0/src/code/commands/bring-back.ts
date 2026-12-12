// trame bring-back <run>: what a run of the project's workflows kept on GitHub, brought back stage by stage (std 0.41.0):
// an artefact every file of which GitHub attests for the repository goes to the engine, which adds what the project
// does not hold (the port ProjectEvidence); one with a file GitHub does not attest (a stage that stopped before its
// attestation) is left, and said; nothing attested, nothing is brought back. A refusal of the engine stops it there.

import type { BodyOf } from "#trame/kernel"
import type { CommandRequest } from "#trame/kinds/entry-point"
import type { BringBack } from "../../commands"

const body: BodyOf<typeof BringBack> = ({ settings, runs, evidence, say, exit, counts, texts, posix }) => async (req) => {
  const run = (req as CommandRequest).body?.arguments?.run
  if (run === undefined) return { status: exit.failure, body: [say.bringBackUsage()] }
  const kept = await runs.kept(settings.repository, run)
  if (kept === undefined) return { status: exit.failure, body: [say.runUnread(run)] }
  if (counts.isEmpty(kept)) return { status: exit.failure, body: [say.runKeptNothing(run)] }
  const left: string[] = []
  const attested = kept.filter((k) => {
    const doubted = k.files.filter((f) => !f.attested).map((f) => texts.concat([k.artefact, posix.slash, f.path]))
    const [first] = doubted
    if (first !== undefined) left.push(say.artefactLeft(k.artefact, first, counts.count(doubted)))
    return first === undefined
  })
  if (counts.isEmpty(attested)) return { status: exit.failure, body: [...left, say.nothingAttested(run)] }
  let records: number = counts.zero
  let dossiers: number = counts.zero
  for (const k of attested) {
    const answer = await evidence.bringBack({ files: k.files.map(({ path, text }) => ({ path, text })) })
    if (answer.refused !== undefined) return { status: exit.failure, body: [...left, answer.refused] }
    records += answer.records ?? counts.zero
    dossiers += answer.dossiers ?? counts.zero
  }
  return { status: exit.success, body: [...left, say.broughtBack(run, records, dossiers)] }
}

export default body
