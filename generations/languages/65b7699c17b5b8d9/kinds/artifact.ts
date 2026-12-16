import {
  defineKind, field, optional, edge, optionalEdge, hole, doc, keysOf, Status, KindName, EdgeName, ArtifactField, ArtifactEdge, DeliveryField, EvidenceSource,
  ShipmentEdge, type Node, type View, type Evidence, type Provides, type Graph, HoleCode,
} from "../trame/kernel"
import { wiredBy } from "./scenario"
import words from "./words"

const say = words()

const fields = {
  owner: field.owner(),
  [ArtifactField.path]: optional(field.value<string>(say.artifactPath())),
  [ArtifactField.media]: optional(field.value<string>(say.artifactMedia())),
  /**
   * A version of the project itself (C1): the project as its people write it, which a release freezes and other projects
   * import at that version. It holds all the project's code: a shipment that ships it reaches every node of the project.
   */
  [ArtifactField.version]: optional(field.value<boolean>(say.artifactVersion())),
  /**
   * The modules a version leaves out (Trame in public, since g171): how the project makes its versions (where its
   * packages come from, the records of its releases, its shipment, the commands it takes), which a release does not
   * freeze and a project that imports the version never reads. What the version carries depends on none of them.
   */
  [ArtifactField.leaves]: optional(field.value<readonly string[]>(say.artifactLeaves())),
}
const F = keysOf(fields)
const edges = {
  [ArtifactEdge.producedBy]: optionalEdge(edge.one(
    [KindName.delivery, KindName.entry, KindName.release, KindName.component, KindName.syntax],
    { label: say.artifactProducedBy(), inverse: say.artifactProduces() },
  )),
  [ArtifactEdge.runs]: optionalEdge(edge.one([KindName.shipment], { label: say.artifactRuns(), inverse: say.artifactRunElsewhereBy() })),
  // The stages that follow, in order (D2, since g148): each runs once the one before shipped, where the settings say (a
  // job behind a GitHub environment).
  [ArtifactEdge.thenRuns]: optionalEdge(edge.many([KindName.shipment], { label: say.artifactThenRuns(), inverse: say.artifactRunAfterBy() })),
  [ArtifactEdge.settings]: optionalEdge(edge.one([KindName.decision], { label: say.artifactSettings(), inverse: say.artifactSets() })),
  [ArtifactEdge.publishes]: optionalEdge(edge.many([KindName.artifact], { label: say.artifactPublishes(), inverse: say.artifactPublishedBy() })),
  // The programs it carries, assembled for where they run (a page carries the component that shows it, for the browser),
  // when what produces it does not say so (a delivery does: its component).
  [ArtifactEdge.carries]: optionalEdge(edge.many([KindName.component], { label: say.artifactCarries(), inverse: say.artifactCarriedBy() })),
  // A program assembled for another environment than its shipment's (the page's program, for the browser).
  [EdgeName.environment]: optionalEdge(edge.one([KindName.environment], { label: say.artifactAssembledFor(), inverse: say.artifactAssembledThere() })),
}
const E = keysOf(edges)

/** The latest evidence of a node from a source, if any. */
export const latestOf = (v: View, source: string): Evidence | undefined =>
  v.evidence.filter((e) => e.source === source).reduce<Evidence | undefined>((_, e) => e, undefined)

/** Where an artefact lives: the path it declares, or where the delivery that produces it writes it. */
export const pathOf = (v: View, g: Graph): string | undefined => {
  const declared = v.field(ArtifactField.path)
  if (g.lib.values.isText(declared)) return declared
  const producer = g.from(v).out(ArtifactEdge.producedBy).first()
  const output = producer?.kind === KindName.delivery ? producer.field(DeliveryField.output) : undefined
  return g.lib.values.isText(output) ? output : undefined
}

/** Whether an artefact is a version of the project itself: all its code (C1). */
export const isVersion = (v: View): boolean => v.field(ArtifactField.version) === true

/**
 * The nodes of the project a version is of, the other projects of the graph left out: what that version holds. A
 * library's version, read in a project that imports it, holds the library's nodes, never the project's. The records of
 * its releases are left out too: trame release writes each once the version holds, and the version it records is not
 * made of it.
 */
export const ownNodes = (g: Graph, version: View): View[] => {
  const left = leftModules(version)
  return g.all().nodes().filter((v) => v.library === version.library && v.kind !== KindName.release && !left.has(v.module))
}

/** The modules a version names as left out (since g171). */
const leavesOf = (v: View): readonly string[] => {
  const leaves = v.field(ArtifactField.leaves)
  return Array.isArray(leaves) ? leaves : []
}

/**
 * The modules a version of the project leaves out, as the project names its own: judged in the project itself. A
 * library's version read in another project carries none of them once frozen; read as it is, it is read whole.
 */
const leftModules = (version: View): ReadonlySet<string> => new Set(version.library === undefined ? leavesOf(version) : [])

/**
 * What a version that leaves modules out must say: that it is a version; modules the project has; and nothing it carries
 * depending on what it leaves, which a project that imports it would not find.
 */
const leavesHoles = (self: View, g: Graph) => {
  const leaves = leavesOf(self)
  if (g.lib.counts.isEmpty(leaves)) return []
  if (!isVersion(self)) return [hole.error(HoleCode.artifactLeavesWithoutVersion, say.artifactLeavesWithoutVersion(), self.owner)]
  const left = leftModules(self)
  const own = g.all().nodes().filter((v) => v.library === undefined)
  const modules = new Set(own.map((v) => v.module))
  return [
    ...leaves.filter((m) => self.library === undefined && !modules.has(m))
      .map((m) => hole.warning(HoleCode.artifactLeavesUnknown, say.artifactLeavesUnknown(m), self.owner)),
    ...own.filter((v) => !left.has(v.module)).flatMap((v) => g.from(v).out().where((w) => w.library === undefined && left.has(w.module)).nodes()
      .map((w) => hole.error(HoleCode.artifactCarriesLeft, say.artifactCarriesLeft(v.title, w.title, w.module), v.owner))),
  ]
}

/** The fingerprint of an artefact as last built, if it was. */
export const builtFingerprint = (v: View): string | undefined => latestOf(v, EvidenceSource.built)?.fingerprint

/** What an artefact computes once: where it lives, and the code it is made from. */
interface Made { path?: string; code?: string }

/**
 * The fingerprint of an artefact as last built, when it was built from the code as it is now (or the engine does not
 * say what its code is), by the engine the project pins (when its generation says which); none otherwise: an artefact
 * built from older code, or by another engine, is to build again.
 */
export const builtNow = (v: View, g: Graph): string | undefined => {
  const built = latestOf(v, EvidenceSource.built)
  // Compiled at an earlier day, it is judged as it was built: the code and the engine of that day are not known.
  const asGiven = g.asGiven?.() === true
  const code = asGiven ? undefined : v.result<Made>()?.code
  const engine = asGiven ? undefined : g.engine?.()
  return built?.fingerprint !== undefined && (code === undefined || built.code === code) && (engine === undefined || built.engine === engine)
    ? built.fingerprint
    : undefined
}

/**
 * The nodes an artefact is made from: itself, what produces it and, for a program, every node it wires where the
 * artefact goes (a delivery's environment; the one the artefact names; the environment of the shipments that ship it, or
 * any); for a writer, the
 * shipment it runs elsewhere and its settings; the components it carries, wherever they can be assembled.
 */
const madeOf = (self: View, g: Graph): View[] => {
  const producer = g.from(self).out(ArtifactEdge.producedBy).first()
  const environments = g.all(KindName.environment).nodes()
  const own = g.from(self).out(EdgeName.environment).nodes()
  const shipped = g.from(self).in(ShipmentEdge.ships).nodes().flatMap((s) => g.from(s).out(ShipmentEdge.environment).nodes())
  const where = g.lib.counts.any(own) ? own : g.lib.counts.any(shipped) ? shipped : environments
  const entriesOf = (c: View) => g.from(c).in(EdgeName.partOf).where((v) => v.kind === KindName.entry).nodes()
  const program = (entries: View[], component: View | undefined, envs: View[]) =>
    envs.flatMap((env) => wiredBy(g, [...entries, ...(component?.dependencies.map((d) => d.node) ?? [])], env))
  const delivered = producer?.kind === KindName.delivery ? g.from(producer).out(EdgeName.delivers).first() : undefined
  const made =
    delivered && producer ? program(entriesOf(delivered), delivered, g.from(producer).out(EdgeName.environment).nodes())
    : producer?.kind === KindName.component ? program(entriesOf(producer), producer, where)
    : producer?.kind === KindName.entry ? program([producer], g.from(producer).out(EdgeName.partOf).first(), where)
    : [...g.from(self).out(ArtifactEdge.runs).nodes(), ...g.from(self).out(ArtifactEdge.thenRuns).nodes(), ...g.from(self).out(ArtifactEdge.settings).nodes()]
  const carried = g.from(self).out(ArtifactEdge.carries).nodes().flatMap((c) => program(entriesOf(c), c, environments))
  // A version of the project is made of all its code.
  const version = isVersion(self) ? ownNodes(g, self) : []
  return [self, ...(producer ? [producer] : []), ...made, ...carried, ...version]
}

/**
 * An artefact: what a project produces to ship it (a page, a program, a library's release, a dossier of evidence, the
 * file that runs a shipment elsewhere), where it lives in the project (where its delivery writes it, unless it says),
 * its media type, and what produces it. A writer (a syntax element: a workflow of continuous integration, a script)
 * writes the plan the engine computes to run the shipment the artefact names elsewhere, with the settings it is given;
 * what that place makes available once shipped is what the artefact publishes, and nothing else.
 * Wired, it gives where it lives: a program of the SDLC names the artefact, not its path. trame ship builds it and records its
 * fingerprint with the code it was made from and the engine that made it; it holds while that code is the code as it
 * is and the project pins that engine, and the checks of the artefact hold for that build; a deployment records where it
 * was published.
 */
const kind = defineKind({
  name: KindName.artifact,
  label: { one: say.artifactArtifact(), many: say.artifactArtifacts() },
  renderOwns: [F.path, F.media],
  fields,
  edges,

  // Where it lives and the code it is made from, computed once: the engine reads them here to produce it, to fingerprint
  // it and to record what made it.
  // A version holds the kinds and views its project writes too (a library that carries kinds, since g105).
  evaluate: (self, g): Made => ({ [F.path]: pathOf(self, g), code: g.code?.(madeOf(self, g), isVersion(self)) }),

  // Wired, an artefact gives where it lives and its media type: a program of the SDLC names it, not its path.
  provide: (self, ctx) => ({ [F.path]: pathOf(self, ctx.g), ...(self.field(F.media) === undefined ? {} : { [F.media]: self.field(F.media) }) }),

  status: (self, g) => (builtNow(self, g) === undefined ? Status.unknown : Status.held),

  holes: (self, g) => [
    pathOf(self, g) === undefined && hole.error(HoleCode.artifactWithoutPath, say.artifactWithoutPath(), self.owner),
    !isVersion(self) && !g.from(self).out(E.producedBy).exists() && hole.error(HoleCode.artifactWithoutProducer, say.artifactWithoutProducer(), self.owner),
    isVersion(self) && g.from(self).out(E.producedBy).exists() && hole.error(HoleCode.artifactVersionProduced, say.artifactVersionProduced(), self.owner),
    g.from(self).out(E.producedBy).first()?.kind === KindName.syntax && !g.from(self).out(E.runs).exists() && hole.error(HoleCode.artifactRunsNothing, say.artifactRunsNothing(), self.owner),
    g.from(self).out(E.thenRuns).exists() && !g.from(self).out(E.runs).exists() && hole.error(HoleCode.artifactRunsNothing, say.artifactRunsNothing(), self.owner),
    g.from(self).out(E.publishes).exists() && g.from(self).out(E.producedBy).first()?.kind !== KindName.syntax && hole.error(HoleCode.artifactPublishesWithoutWriter, say.artifactPublishesWithoutWriter(), self.owner),
    builtFingerprint(self) === undefined && hole.warning(HoleCode.artifactNotBuilt, say.artifactNotBuilt(), self.owner),
    builtFingerprint(self) !== undefined && builtNow(self, g) === undefined && hole.warning(HoleCode.artifactStale, say.artifactBuiltFromOlderCode(), self.owner),
    ...leavesHoles(self, g),
  ],

  render(self, g) {
    const { values } = g.lib
    const built = latestOf(self, EvidenceSource.built)
    const media = self.field(F.media)
    const published = self.evidence.filter((e) => e.source === EvidenceSource.deployed && values.isText(e.url))
    return [
      doc.facts([
        { label: say.artifactPath(), value: [doc.ident(pathOf(self, g) ?? g.lib.texts.empty)] },
        ...(values.isText(media) ? [{ label: say.artifactMedia(), value: [doc.ident(media)] }] : []),
        ...(g.lib.counts.any(leavesOf(self))
          ? [{ label: say.artifactLeaves(), value: leavesOf(self).flatMap((m, i) => (i ? [g.lib.punctuation.items, doc.ident(m)] : [doc.ident(m)])) }]
          : []),
      ]),
      ...(built ? [doc.para(...say.artifactBuilt(doc.date(built.at), built.by ?? self.owner ?? g.lib.texts.empty, doc.ident(built.fingerprint ?? g.lib.texts.empty)))] : []),
      ...published.map((e) => doc.para(...say.artifactPublished(doc.date(e.at), doc.ident(e.url ?? g.lib.texts.empty)))),
      // Where it was shipped, by which shipment and as which file: what a shipment that follows takes (C2).
      ...self.evidence.filter((e) => e.source === EvidenceSource.shipped).flatMap((e) => g.node(e.subject ?? g.lib.texts.empty).nodes()
        .map((s) => doc.para(...say.artifactShipped(doc.ref(s), doc.date(e.at), doc.ident(e.fingerprint ?? g.lib.texts.empty))))),
    ]
  },
})

interface Produced {
  owner: string
  /** Where it lives, from the project's root; where its delivery writes it when a delivery produces it. */
  path?: string
  /** Its media type, as its standard names it. */
  media?: string
  /** What produces it: a delivery, a command of the SDLC, a component assembled, a release, a writer. */
  producedBy: Node<typeof KindName.delivery | typeof KindName.entry | typeof KindName.release | typeof KindName.component | typeof KindName.syntax>
  version?: never
  /** Written by a writer: the shipment whose plan it writes, to run it elsewhere. */
  runs?: Node<typeof KindName.shipment>
  /** Written by a writer: the stages that follow, in order, each once the one before shipped (D2). */
  thenRuns?: readonly Node<typeof KindName.shipment>[]
  /** Written by a writer: the settings it is given (when it runs, on what, with which runtime, what it keeps). */
  settings?: Node<typeof KindName.decision>
  /** Written by a writer: what that place makes available once the shipment shipped; nothing unless named here. */
  publishes?: readonly Node<typeof KindName.artifact>[]
  /** The programs it carries, assembled for where they run, when what produces it does not say so. */
  carries?: readonly Node<typeof KindName.component>[]
  /** A program assembled for another environment than its shipment's (the page's program, for the browser). */
  environment?: Node<typeof KindName.environment>
}

/** A version of the project itself (C1): the project as its people write it, which nothing produces. */
interface Version {
  owner: string
  /** Where it lives, from the project's root: its sources. */
  path: string
  version: true
  /** The modules it leaves out: how the project makes its versions, which projects that import it never read. */
  leaves?: readonly string[]
}

type ArtifactInput = Produced | Version

/**
 * `artifact({ owner, path: "dist/poselia.html", media: "text/html", producedBy: PoseliaPage })`, or a version of the
 * project: `artifact({ owner, path: "src", version: true })`.
 */
export function artifact(input: ArtifactInput): Node<typeof KindName.artifact> & Provides<{ path: string; media?: string }> {
  return kind(input as never) as never
}

export const artifactKind = kind
