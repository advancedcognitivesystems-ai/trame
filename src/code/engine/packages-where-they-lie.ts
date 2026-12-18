// Where the packages a project reads lie, as Node.js looks for a package in each directory above the file that imports
// it: the directories whose packages are installed from their lockfile, in order: the repository's (the generation the
// project pins lives under its generations, two directories below it), each library's where it lies (by its real
// path: a project reaches its libraries through links), each project it reads besides (since g175: Trame's scenarios
// compile Poselia), the project's; those that have a lockfile, each once. The run plan installs them on a runner, trame
// install on a machine (since g174).

import type { FileReading, Layout, Paths, ProjectsRead } from "../../architecture"
import type { Api as ProjectApi } from "./project"

export interface Deps {
  project: ProjectApi
  reading: FileReading
  paths: Paths
  layout: Layout
  reads: ProjectsRead
}

export interface PackagesLying {
  /** The generation the project pins, by its real path, or the project when it pins none. */
  readonly generation: string
  /** The repository the generation lies in: two directories above it. */
  readonly repository: string
  /** The directories whose packages are installed from their lockfile, in order. */
  readonly installs: readonly string[]
}

const body = ({ project, reading, paths, layout, reads }: Deps) => (root: string): PackagesLying => {
  const dirs = project.projectDirs(root)
  const real = (dir: string) => (reading.existsSync(dir) ? reading.realpathSync(dir) : dir)
  const generation = dirs.engine === undefined ? root : real(dirs.engine)
  const repository = paths.dirname(paths.dirname(generation))
  const locked = (dir: string) => reading.existsSync(paths.join(dir, layout.lockfile))
  const installs = [...new Set([repository, ...dirs.libraries.map((l) => real(l.home)), ...reads.of(repository, root), root])].filter(locked)
  return { generation, repository, installs }
}

export default body
