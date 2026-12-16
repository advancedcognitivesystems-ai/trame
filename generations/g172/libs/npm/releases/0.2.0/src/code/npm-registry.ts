// The source of the origin npm (std's OriginSources): a package the names give is looked for, installed and published
// under its name on npm; a package they do not name is neither. A version is installed in the project's modules, an
// exact dev dependency (since 0.2.0), and published with a manifest written from the graph: its name on npm, what it
// carries and offers by name (npm's exports), how the names its files import resolve (Node's imports: its own, and
// those of the packages of Trame it is read and runs with), the programs it gives a command to, the packages of Trame
// it is read with (those the names give), each from the least version its graph names, and those it runs with, each at
// its very version. The language's versions are its generations: numbered on npm between the words the names give.

import { relative } from "node:path"
import type { BodyOf } from "#trame/kernel"
import type { NpmRegistry } from "../registry"

const body: BodyOf<typeof NpmRegistry> = ({ cli, names, origins: [, , origin], words, packaging, manifest, specifiers, texts, counts }) => {
  const { before, after } = names.generations
  /** The name a package of Trame is called on npm, when the names give one. */
  const called = (name: string): string => {
    const found = names.names[name]
    if (found === undefined) throw new RangeError(name)
    return found
  }
  /** A version as npm numbers it: the language's, a generation, between the words the names give. */
  const onNpm = (name: string, version: string) => (name === names.language ? texts.concat([before, version, after]) : version)
  /** A version as the graph names it: npm's numbering of a generation undone. */
  const inGraph = (name: string, version: string) =>
    name === names.language && version.startsWith(before) && version.endsWith(after) ? version.slice(before.length, version.length - after.length) : version
  /** The packages of Trame among those given, each with its name on npm and its version there; those the names leave out, none. */
  const ofTrame = (packages: Readonly<Record<string, string>> | undefined) =>
    Object.entries(packages ?? {}).flatMap(([name, version]) => {
      const onIt = names.names[name]
      return onIt === undefined ? [] : [{ name, called: onIt, version: onNpm(name, version) }]
    })
  const named = (name: string, rest: string) => texts.concat([specifiers.imports, name, specifiers.separator, rest])
  const within = (path: string) => texts.concat([specifiers.current, path])
  return {
    origin,
    place: ({ project, name, version }) => {
      if (version === undefined) throw new RangeError(name)
      return relative(project, cli.install(called(name), onNpm(name, version), project))
    },
    publish: ({ name, version, from, peers, dependencies, runsWith, offers, commands, carries }) => {
      const read = ofTrame(peers)
      const runs = ofTrame(runsWith)
      const own = Object.entries(offers ?? {})
      return cli.publish(from, {
        [words.name]: called(name), [words.version]: onNpm(name, version), [manifest.type]: manifest.module,
        ...(carries === undefined ? {} : { [words.files]: carries }),
        [words.repository]: { [words.kind]: words.git, [words.url]: names.repository },
        ...(counts.isEmpty(own) ? {} : { [packaging.exports]: Object.fromEntries(own.map(([as, file]) => [within(as), within(file)])) }),
        // Its own names last: what it offers itself is never another package's.
        [manifest.imports]: Object.fromEntries([
          ...[...read, ...runs].map((p) => [named(p.name, specifiers.pattern), texts.concat([p.called, specifiers.separator, specifiers.pattern])]),
          ...own.map(([as, file]) => [named(name, as), within(file)]),
        ]),
        ...(commands === undefined ? {} : { [packaging.bin]: commands }),
        [words.peerDependencies]: Object.fromEntries(read.map((p) => [p.called, words.least + p.version])),
        [manifest.dependencies]: { ...(dependencies ?? {}), ...Object.fromEntries(runs.map((p) => [p.called, p.version])) },
      })
    },
    versions: ({ name }) => (names.names[name] === undefined ? [] : cli.versions(called(name)).map((v) => inGraph(name, v))),
    holds: (at) => {
      const found = cli.installed(at)
      const [name] = Object.entries(names.names).find(([, onIt]) => onIt === found?.name) ?? []
      return found === undefined || name === undefined ? undefined : { name, version: inGraph(name, found.version) }
    },
  }
}

export default body
