// npm's command line on the machine: what npm view gives, read as JSON (one version is given alone, several as a list;
// a package npm does not know, nothing); a version installed once under its directory, without its peers nor its
// scripts; a version published from a copy of its directory with its manifest beside it, npm writing on the terminal
// (it may ask the person a second factor), the copy removed after.

import { execFileSync } from "node:child_process"
import { cpSync, existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import type { BodyOf } from "#trame/kernel"
import type { NpmOnTheMachine } from "../registry"

const body: BodyOf<typeof NpmOnTheMachine> = ({ words, place, node, encodings, json }) => ({
  versions: (name) => {
    try {
      const read: unknown = JSON.parse(execFileSync(words.program, [words.view, name, words.versions, words.json], { encoding: encodings.utf8 as BufferEncoding }))
      return Array.isArray(read) ? read.map(String) : [String(read)]
    } catch {
      return []
    }
  },
  install: (name, version, under) => {
    const at = join(under, words.modules, name)
    if (!existsSync(at)) {
      mkdirSync(under, { recursive: true })
      execFileSync(words.program, [words.install, words.prefix, under, words.noSave, words.peers, words.scripts, [name, version].join(words.at)])
    }
    return at
  },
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
})

export default body
