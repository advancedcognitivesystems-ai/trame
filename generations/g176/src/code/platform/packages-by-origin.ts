// Where each package comes from is said by its reference: by its path, from the registry. Each origin has its source,
// an add-on of the extension point the choices answer (since g155): the one whose origin a reference names places it;
// a reference that names none comes by its path when it gives one, from the registry otherwise. A version is published
// to the registry, where versions are kept. A directory is the package the first origin that placed it says (since
// g172): the one an engine was installed from, which a project it starts reaches its language and libraries from.

import type { BodyOf } from "../../../trame/kernel"
import type { PackagesByOrigin } from "../../platform"

const body: BodyOf<typeof PackagesByOrigin> = ({ sources, origins }) => {
  const [path, registry] = origins
  /** The source of an origin: none chosen for it is a reference nothing can place. */
  const sourceOf = (origin: string) => {
    const found = sources.find((s) => s.origin === origin)
    if (!found) throw new RangeError(origin)
    return found
  }
  const of = (wanted: { from?: string; at?: string }) => sourceOf(wanted.from ?? (wanted.at !== undefined ? path : registry))
  return {
    place: (wanted) => of(wanted).place(wanted),
    publish: (published) => sourceOf(registry).publish(published),
    versions: (wanted) => of(wanted).versions(wanted),
    holds: (at) => {
      const [held] = sources.flatMap((s) => {
        const found = s.holds?.(at)
        return found === undefined ? [] : [{ ...found, from: s.origin }]
      })
      return held
    },
  }
}

export default body
