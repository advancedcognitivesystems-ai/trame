// trame bring-back <run>: what a run of the project's workflows kept on GitHub, brought back. Every file must be attested
// by GitHub for the repository, or nothing is; then each artefact's files go to the engine, which adds what the project
// does not hold (the port ProjectEvidence). What it says: what was added, or why nothing was.

import type { BodyOf } from "#trame/kernel"
import type { CommandRequest } from "#trame/kinds/entry-point"
import type { BringBack } from "../../commands"

const body: BodyOf<typeof BringBack> = ({ settings, runs, evidence, say, exit, counts, texts, posix }) => async (req) => {
  const run = (req as CommandRequest).body?.arguments?.run
  if (run === undefined) return { status: exit.failure, body: [say.bringBackUsage()] }
  const kept = await runs.kept(settings.repository, run)
  if (kept === undefined) return { status: exit.failure, body: [say.runUnread(run)] }
  if (counts.isEmpty(kept)) return { status: exit.failure, body: [say.runKeptNothing(run)] }
  const unattested = kept.flatMap((k) => k.files.filter((f) => !f.attested).map((f) => texts.concat([k.artefact, posix.slash, f.path])))
  const [first] = unattested
  if (first !== undefined) return { status: exit.failure, body: [say.notAttested(run, first, counts.count(unattested))] }
  let records: number = counts.zero
  let dossiers: number = counts.zero
  for (const k of kept) {
    const answer = await evidence.bringBack({ files: k.files.map(({ path, text }) => ({ path, text })) })
    if (answer.refused !== undefined) return { status: exit.failure, body: [answer.refused] }
    records += answer.records ?? counts.zero
    dossiers += answer.dossiers ?? counts.zero
  }
  return { status: exit.success, body: [say.broughtBack(run, records, dossiers)] }
}

export default body
