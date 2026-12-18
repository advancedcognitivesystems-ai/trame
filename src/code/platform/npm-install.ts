// npm installs what a project's manifest names, in its directory, and writes what it installed into the lockfile; or,
// by its clean install, what a lockfile names, as it names it, writing nothing (since g174). Its output goes to the
// terminal; its exit status comes back, a failure when npm could not be started.

import { spawn } from "node:child_process"
import type { BodyOf } from "../../../trame/kernel"
import type { NpmInstall } from "../../platform"

const body: BodyOf<typeof NpmInstall> = ({ npm, clean, node, events, exitStatus }) => {
  /** npm run in a directory with these words: its exit status, a failure when it could not be started. */
  const npmIn = (root: string, words: readonly string[]) =>
    new Promise<number>((done) => {
      const child = spawn(npm.command, [...words, npm.noAudit, npm.noFund], { cwd: root, stdio: node.inherit })
      child.on(events.error, () => done(exitStatus.failure))
      child.on(events.close, (status: number | null) => done(status ?? exitStatus.failure))
    })
  return {
    install: (root) => npmIn(root, [npm.install]),
    restore: (root) => npmIn(root, [clean.ci]),
  }
}

export default body
