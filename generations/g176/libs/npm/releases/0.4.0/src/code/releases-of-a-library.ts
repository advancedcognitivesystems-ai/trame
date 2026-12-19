// A library's releases, as npm publishes them: the versions it froze are its records of releases; a version leaves from
// where trame release froze it, holding the library's sources, each module offered by its path under them; it is read with the packages of Trame the library's
// graph references (the language by its generation), from the version each names, and runs with the packages that join
// nothing (Playwright, say) and are installed under their own name, each at its version.

import { KindName, PackageField, ReleaseField } from "#trame/kernel"
import type { View, ProvidedBy } from "#trame/kernel"
import type { TheProject } from "#std/engine"
import type { Posix } from "#std/system"
import type { ValueTypes } from "#std/algebra"
import type { NpmPlacement } from "../registry"
import type { VersionsFrozen } from "../publication"

export interface Deps {
  project: ProvidedBy<typeof TheProject>
  placement: ProvidedBy<typeof NpmPlacement>
  posix: ProvidedBy<typeof Posix>
  values: ProvidedBy<typeof ValueTypes>
}

const body = ({ project, placement, posix, values }: Deps): VersionsFrozen => ({
  frozen: async () => {
    const { graph } = await project.compiled()
    return graph.all(KindName.release).where((v) => v.library === undefined).nodes().map((v) => v.field(ReleaseField.version)).filter(values.isText)
  },
  published: async (version) => {
    const { graph, root } = await project.compiled()
    const packages = graph.all(KindName.package).where((v) => v.library === undefined).nodes()
    const joins = (p: View) => p.field(PackageField.joins)
    const named = (p: View) => String(p.field(PackageField.name))
    const at = (p: View) => String(p.field(PackageField.version))
    return {
      from: [root, project.layout().releases, version].join(posix.slash),
      peers: Object.fromEntries(packages.filter((p) => values.isText(joins(p))).map((p) => [named(p), at(p)])),
      dependencies: Object.fromEntries(packages.filter((p) => !values.isText(joins(p)) && p.field(PackageField.installedAs) === undefined).map((p) => [named(p), at(p)])),
      offers: placement.library.offers,
      carries: placement.library.carries,
    }
  },
})

export default body
