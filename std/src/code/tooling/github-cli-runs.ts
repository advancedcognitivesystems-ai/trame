// The artefacts a run kept of its shipments' evidence, by GitHub's command line (gh run download, gh attestation
// verify), with the token of whoever runs it: downloaded into a directory of their own in the machine's temporary
// directory, each file read, and each distinct content verified once for the repository (the stages of a run keep the
// same files: std 0.41.0), the verifications made together, each one refused asked again alone; then the directory
// removed. A run that cannot be downloaded is nothing.

import { spawn } from "node:child_process"
import { createHash } from "node:crypto"
import { mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import type { BodyOf } from "#trame/kernel"
import type { GitHubCliRuns, RunKept } from "../../repository"

const body: BodyOf<typeof GitHubCliRuns> = ({ gh, named, sha, cli, events, exit, encodings, texts }) => {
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
        // Each file, with its digest: the first file of each content is the one GitHub is asked about.
        const read = readdirSync(dir).sort().map((artefact) => {
          const root = join(dir, artefact)
          const paths = (readdirSync(root, { recursive: true }) as string[]).filter((p) => statSync(join(root, p)).isFile()).sort()
          return {
            artefact,
            files: paths.map((path) => {
              const bytes = readFileSync(join(root, path))
              return { path, file: join(root, path), text: bytes.toString(encodings.utf8 as BufferEncoding), digest: createHash(sha.algorithm).update(bytes).digest(encodings.hex as "hex") }
            }),
          }
        })
        const asked = new Map<string, string>()
        for (const { files } of read) for (const f of files) if (!asked.has(f.digest)) asked.set(f.digest, f.file)
        const verify = (file: string) => ends([gh.attestation, gh.verify, file, gh.repo, repository])
        const verified = new Map(await Promise.all([...asked].map(async ([digest, file]) => [digest, await verify(file)] as const)))
        // GitHub answers some of many questions asked at once with a failure: each one refused is asked again, alone.
        for (const [digest, file] of asked) if (!verified.get(digest)) verified.set(digest, await verify(file))
        return read.map(({ artefact, files }) => ({ artefact, files: files.map((f) => ({ path: f.path, text: f.text, attested: verified.get(f.digest) === true })) }))
      } finally {
        rmSync(dir, { recursive: true, force: true })
      }
    },
  }
}

export default body
