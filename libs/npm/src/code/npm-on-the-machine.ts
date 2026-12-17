// npm's command line on the machine: what npm view gives, read as JSON (one version is given alone, several as a list;
// a package npm does not know, nothing); a version installed in a project, an exact dev dependency of its manifest,
// without its scripts, unless its manifest names that version already and the project holds it (since 0.2.0); the manifest of a directory, read
// as npm wrote it; a version published from a copy of its directory with its manifest beside it, npm writing on the
// terminal (it may ask the person a second factor), the copy removed after; whether npm trusts a publisher for a package,
// as npm trust list gives them (none, when it says nothing it can read); a workflow attached, npm asking the person a
// second factor on the terminal (since 0.3.0).

import { execFileSync } from "node:child_process"
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import type { BodyOf } from "#trame/kernel"
import type { NpmOnTheMachine } from "../registry"

const body: BodyOf<typeof NpmOnTheMachine> = ({ words, packaging, trusting, place, node, encodings, json }) => {
  const installed = (at: string) => {
    const file = join(at, words.manifest)
    if (!existsSync(file)) return undefined
    const read = JSON.parse(readFileSync(file, encodings.utf8 as BufferEncoding)) as Record<string, unknown>
    return { name: String(read[words.name]), version: String(read[words.version]) }
  }
  return {
    versions: (name) => {
      try {
        const read: unknown = JSON.parse(execFileSync(words.program, [words.view, name, words.versions, words.json], { encoding: encodings.utf8 as BufferEncoding }))
        return Array.isArray(read) ? read.map(String) : [String(read)]
      } catch {
        return []
      }
    },
    install: (name, version, project) => {
      const at = join(project, words.modules, name)
      // Installed and named by the project's manifest at that version: nothing to do. Installed as what another package
      // is read with (npm's peers), it is installed again, so that the manifest names it.
      const manifest = join(project, words.manifest)
      const named = existsSync(manifest) ? (JSON.parse(readFileSync(manifest, encodings.utf8 as BufferEncoding)) as Record<string, Record<string, string> | undefined>)[packaging.devDependencies]?.[name] : undefined
      if (installed(at)?.version !== version || named !== version) {
        execFileSync(words.program, [words.install, words.prefix, project, packaging.saveDev, packaging.saveExact, words.scripts, [name, version].join(words.at)], { stdio: node.inherit as "inherit" })
      }
      return at
    },
    installed,
    publish: (from, manifest) => {
      const staging = mkdtempSync(join(tmpdir(), place.staging))
      try {
        cpSync(from, staging, { recursive: true })
        writeFileSync(join(staging, words.manifest), JSON.stringify(manifest, null, json.indentation))
        execFileSync(words.program, [words.publish, words.access, words.everyone], { cwd: staging, stdio: node.inherit as "inherit" })
        return [manifest[words.name], manifest[words.version]].join(words.at)
      } finally {
        rmSync(staging, { recursive: true, force: true })
      }
    },
    trusted: (name) => {
      try {
        // A list of publishers, or an object of them: either holds a key for each one.
        const read: unknown = JSON.parse(execFileSync(words.program, [trusting.trust, trusting.list, name, words.json], { encoding: encodings.utf8 as BufferEncoding }))
        return Boolean(Object.keys(Object(read)).length)
      } catch {
        return false
      }
    },
    trust: (name, repository, workflow) => {
      try {
        execFileSync(words.program, [trusting.trust, trusting.github, name, trusting.file, workflow, trusting.repo, repository, trusting.allowPublish, trusting.yes], { stdio: node.inherit as "inherit" })
        return true
      } catch {
        return false
      }
    },
  }
}

export default body
