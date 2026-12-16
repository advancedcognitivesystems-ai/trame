// The source of the origin npm (std's OriginSources): a package the project names on npm (its settings) is looked for,
// installed and published under that name; a package it does not name is neither. A version is installed under the
// project's directory of links, in a directory of its package and version, and published with a manifest written from
// the graph: its name on npm, its sources, the packages of Trame it is read with (those the project names on npm),
// each from the least version its graph names, and the packages its code runs with.

import { join, relative } from "node:path"
import type { BodyOf } from "#trame/kernel"
import type { NpmRegistry } from "../registry"

const body: BodyOf<typeof NpmRegistry> = ({ cli, names, place, origins: [, , origin], words, manifest }) => {
  /** The name a package of Trame is called on npm, when the project publishes it there. */
  const called = (name: string): string => {
    const found = names.names[name]
    if (found === undefined) throw new RangeError(name)
    return found
  }
  return {
    origin,
    place: ({ project, under, name, version }) => {
      if (version === undefined) throw new RangeError(name)
      return relative(project, cli.install(called(name), version, join(project, under, place.directory, name, version)))
    },
    publish: ({ name, version, from, peers, dependencies }) => {
      const read = Object.entries(peers ?? {}).flatMap(([peer, least]) => {
        const peerCalled = names.names[peer]
        return peerCalled === undefined ? [] : [[peerCalled, words.least + least] as const]
      })
      return cli.publish(from, {
        [words.name]: called(name), [words.version]: version, [manifest.type]: manifest.module, [words.files]: place.carries,
        [words.repository]: { [words.kind]: words.git, [words.url]: names.repository },
        [words.peerDependencies]: Object.fromEntries(read),
        [manifest.dependencies]: dependencies ?? {},
      })
    },
    versions: ({ name }) => (names.names[name] === undefined ? [] : cli.versions(called(name))),
  }
}

export default body
