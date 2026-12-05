// The artefacts a run kept of its shipments' evidence, by GitHub's command line (gh run download, gh attestation verify), with the token of whoever
// runs it: downloaded into a directory of their own in the machine's temporary directory, each file read and its
// attestation verified for the repository, then the directory removed. A run that cannot be downloaded is nothing.

import { spawn } from "node:child_process"
import { mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import type { BodyOf } from "#trame/kernel"
import type { FileKept, GitHubCliRuns, RunKept } from "../../repository"

const body: BodyOf<typeof GitHubCliRuns> = ({ gh, named, cli, events, exit, encodings, texts }) => {
  /** Whether gh, given these words, ends well; what it writes is left aside. */
  const ends = (args: readonly string[]) =>
    new Promise<boolean>((done) => {
      const child = spawn(gh.program, args, { stdio: [cli.ignore, cli.pipe, cli.pipe] })
      child.stdout.on(events.data, () => undefined)
      child.stderr.on(events.data, () => undefined)
      child.on(events.error, () => done(false))
      child.on(events.close, (status: number | null) => done(status === exit.success))
    })

  return {
    kept: async (repository: string, run: string): Promise<readonly RunKept[] | undefined> => {
      const pattern = texts.concat([gh.any, named.joint, named.word])
      const dir = mkdtempSync(join(tmpdir(), gh.prefix))
      try {
        if (!(await ends([gh.run, gh.download, run, gh.repo, repository, gh.pattern, pattern, gh.dir, dir]))) return undefined
        const kept: RunKept[] = []
        for (const artefact of readdirSync(dir).sort()) {
          const root = join(dir, artefact)
          const paths = (readdirSync(root, { recursive: true }) as string[]).filter((p) => statSync(join(root, p)).isFile()).sort()
          const files: FileKept[] = []
          for (const path of paths) {
            const file = join(root, path)
            files.push({ path, text: readFileSync(file, encodings.utf8), attested: await ends([gh.attestation, gh.verify, file, gh.repo, repository]) })
          }
          kept.push({ artefact, files })
        }
        return kept
      } finally {
        rmSync(dir, { recursive: true, force: true })
      }
    },
  }
}

export default body
