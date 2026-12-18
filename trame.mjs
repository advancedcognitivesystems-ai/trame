#!/usr/bin/env node
// Runs the generation of Trame that the project in the current directory pins: the path under "engine" in its
// trame.json (decision "The engine a project runs"). It is outside the graph by construction: it runs before any
// engine. In the language's home, trame.sh runs it; each generation is frozen with it, and a generation installed from
// npm gives it as its command (since g172: npx trame).
//   trame <command> [arguments]       runs the pinned generation on the project
//   trame --restore                   installs, in the generation's folder, the packages it was frozen with
//   trame init "Title" --by <owner>   starts a project here, with the generation this launcher belongs to, or the one
//                                     its home pins (../trame/trame.sh init, in the language's home)
import { spawnSync } from "node:child_process"
import { existsSync, readFileSync, realpathSync } from "node:fs"
import { createRequire } from "node:module"
import { dirname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const launcher = fileURLToPath(import.meta.url)
const here = dirname(launcher)
const project = process.cwd()
const args = process.argv.slice(2)
const [command] = args
const program = (engine) => join(engine, "out", "local", "trame-cli.ts")
const pinOf = (dir) => {
  try {
    return JSON.parse(readFileSync(join(dir, "trame.json"), "utf8")).engine || ""
  } catch {
    return ""
  }
}

let pin = pinOf(project)
let engine = pin && resolve(project, pin)
// A project is started by the generation this launcher belongs to, or by the one its home pins: there is no
// trame.json yet.
if (!pin && command === "init") {
  if (existsSync(program(here))) [pin, engine] = [here, here]
  else [pin, engine] = [pinOf(here), resolve(here, pinOf(here))]
}
if (!pin) {
  console.error(`trame: ${join(project, "trame.json")} pins no engine`)
  process.exit(1)
}
// By its real path, as Node.js names a module: through a link (a generation of the registry), its packages would be
// looked for above the link, where they are another engine's.
if (existsSync(engine)) engine = realpathSync(engine)
const run = (cmd, line, options = {}) => spawnSync(cmd, line, { stdio: "inherit", ...options }).status ?? 1
if (command === "--restore") process.exit(run("npm", ["ci", "--prefix", engine]))

// A generation published on this machine's registry brings no packages: they are installed in it, once. One installed
// from npm came with them.
const required = createRequire(join(engine, "package.json"))
// As the engine's modules import it (ECMAScript modules, which NODE_PATH does not reach), from the engine's directory.
const resolves = (name) =>
  spawnSync(process.execPath, ["--input-type=module", "-e", `import.meta.resolve(${JSON.stringify(name)})`], { cwd: engine, stdio: "ignore" }).status === 0
const lockfile = join(engine, "package-lock.json")
if (existsSync(lockfile) && !resolves("typescript")) {
  console.error(`trame: installing in ${pin} the packages it was frozen with`)
  const status = run("npm", ["ci", "--prefix", engine, "--no-audit", "--no-fund"], { stdio: [0, 2, 2] })
  if (status !== 0) process.exit(status)
}
const ours = join(here, "package-lock.json")
if (existsSync(lockfile) && !existsSync(join(engine, "node_modules")) && existsSync(ours) && readFileSync(lockfile, "utf8") !== readFileSync(ours, "utf8")) {
  console.error(`trame: ${pin} was frozen with other packages than those installed here; trame --restore installs them`)
}
// A repository just cloned holds none of the packages its projects install. Node.js looks for a package in each
// directory above the file that imports it: above the project, each library it reads where that library lies (a
// release reads its packages from its library's installation: std's Playwright) and the engine, every directory of the
// repository that has a lockfile and no packages has them installed, once, as a runner of GitHub installs them before
// it runs a command. Outside a repository only the project's own; a package installed lies in node_modules already
// (since 18 December).
const lockfiles = (start) => {
  const above = []
  for (let at = start; !at.split(/[\\/]/).includes("node_modules"); at = dirname(at)) {
    above.push(at)
    if (existsSync(join(at, ".git")) || dirname(at) === at) break
  }
  const inRepository = above.length > 0 && existsSync(join(above[above.length - 1], ".git"))
  return (inRepository ? above : above.slice(0, 1)).filter((at) => existsSync(join(at, "package-lock.json")))
}
const libraries = (() => {
  try {
    return Object.values(JSON.parse(readFileSync(join(project, "trame.json"), "utf8")).libraries ?? {})
  } catch {
    return []
  }
})()
// The engine's own packages are its generation's business (above): from the directory that holds it.
const starts = [
  project,
  dirname(engine),
  ...libraries
    .map((library) => resolve(project, typeof library === "string" ? library : library.at ?? library.path ?? ""))
    .filter((at) => existsSync(at))
    .map((at) => realpathSync(at)),
]
for (const dir of new Set(starts.flatMap(lockfiles))) {
  if (existsSync(join(dir, "node_modules"))) continue
  console.error(`trame: installing in ${dir} the packages of its lockfile, once`)
  const status = run("npm", ["ci", "--no-audit", "--no-fund"], { cwd: dir, stdio: [0, 2, 2] })
  if (status !== 0) process.exit(status)
}
// The engine runs with its own tsx: a project outside this repository may have none. It starts this launcher again
// once an upgrade moved the pin (TRAME_LAUNCHER, since g118): the new engine reads the graph, its packages installed first.
const cli = required.resolve("tsx/cli")
const ran = spawnSync(process.execPath, [cli, program(engine), ...args], {
  stdio: "inherit",
  env: { ...process.env, TRAME_LAUNCHER: launcher, NODE_NO_WARNINGS: "1" },
})
process.exit(ran.status ?? 1)
