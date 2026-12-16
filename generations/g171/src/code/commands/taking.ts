// What a project takes from the libraries, written by trame init (since g139): the commands every project runs and its
// page, as libs/commands and libs/documents compose them. In the module the decision names, never over a file: for each
// place (where its commands run, where its page runs) whose compositions the project does not take yet, a choice that
// takes them in the project's environment there (the one that realizes the port named, or the one so named, or a new
// one), the packages of the libraries it does not reference yet (and their entries in the configuration, so that the
// engine leads their names before the manifest writes them again), and an architecture decision that adopts the
// libraries' and applies the choices, in the name of whoever runs init.

import { AmendmentField, AdrEdge, BindingEdge, EdgeName, EnvironmentField, KindName, PackageField, PackageJoins, ReasonField, type ProvidedBy, type View } from "../../../trame/kernel"
import type { FileReading, FileWriting, Layout, Paths } from "../../architecture"
import type { CommandMessages } from "../../messages"
import type { ProjectStart, WhatAProjectTakes } from "../../conventions"
import type { Api as ProjectApi, Library } from "../engine/project"
import type { Api as ReferencesApi } from "./references"
import type { Ctx } from "./preparation"
import type { ReferenceSyntax } from "#std/engine"
import type { NodeEncodings, NodeModuleSpecifiers } from "#std/system"
import type { TextFile } from "#std/text"
import type { Texts, Counts, ValueTypes } from "#std/algebra"
import type { LanguageDescription } from "../../../trame/kernel"
import type { ConstDeclaration, Call, ExportDeclaration, DocBlock, InlineArray, ModuleTitle, NamedImport, ObjectBlock, ObjectLiteral, Property, StringLiteral, TypeScriptSyntax } from "#std/typescript"

export interface Deps {
  what: ProvidedBy<typeof WhatAProjectTakes>
  start: ProvidedBy<typeof ProjectStart>
  layout: Layout
  project: ProjectApi
  references: ReferencesApi
  refs: ProvidedBy<typeof ReferenceSyntax>
  specifiers: ProvidedBy<typeof NodeModuleSpecifiers>
  reading: FileReading
  paths: Paths
  encodings: ProvidedBy<typeof NodeEncodings>
  file: ProvidedBy<typeof TextFile>
  json: { indentation: number }
  /** The language of the graph: the extension of its modules. */
  language: LanguageDescription
  syntax: ProvidedBy<typeof TypeScriptSyntax>
  title: ProvidedBy<typeof ModuleTitle>
  doc: ProvidedBy<typeof DocBlock>
  exported: ProvidedBy<typeof ExportDeclaration>
  constant: ProvidedBy<typeof ConstDeclaration>
  call: ProvidedBy<typeof Call>
  object: ProvidedBy<typeof ObjectLiteral>
  /** An object on several lines: the decision's reasons. */
  block: ProvidedBy<typeof ObjectBlock>
  property: ProvidedBy<typeof Property>
  text: ProvidedBy<typeof StringLiteral>
  imports: ProvidedBy<typeof NamedImport>
  list: ProvidedBy<typeof InlineArray>
  messages: ProvidedBy<typeof CommandMessages>
  texts: ProvidedBy<typeof Texts>
  counts: ProvidedBy<typeof Counts>
  values: ProvidedBy<typeof ValueTypes>
}

/** A project as init sees it: where it is, its title, who runs init, its graph when it reads, the libraries it may reference. */
export interface Taker {
  root: string
  title: string
  owner: string
  ctx?: Ctx
  /** The libraries the language's home uses, or those the generation that runs was made with (since g141). */
  libraries: readonly Library[]
}

const body = (deps: Deps) => {
  const { what, start, layout, paths, refs, specifiers, messages, texts, counts } = deps
  const { join, relative } = paths

  /** A node of a library by its reference in the graph that imports it: its library, its module, its name. */
  function parts(ref: string): { library: string; module: string; name: string } {
    const [library, ...rest] = ref.split(refs.library)
    const inLibrary = rest.join(refs.library)
    const cut = inLibrary.lastIndexOf(refs.separator)
    return { library, module: inLibrary.slice(counts.zero, cut), name: inLibrary.slice(cut + refs.separator.length) }
  }

  /** Writes what the project does not take yet, with what the command that asks writes with; the files written, from its root. */
  function take(p: Taker, writing: FileWriting): string[] {
    const [extension] = deps.language.extensions
    const file = join(layout.sources, what.module + extension)
    if (deps.reading.existsSync(join(p.root, file))) return []
    const g = p.ctx?.c.graph
    const own = (v: View) => v.library === undefined && v.active
    const bindings = g ? g.all(KindName.binding).nodes().filter(own) : []
    const environments = g ? g.all(KindName.environment).nodes().filter(own) : []
    const taken = new Set(g ? bindings.flatMap((b) => g.from(b).out(BindingEdge.takes).nodes().map((t) => t.ref)) : [])
    const places = what.places.filter((place) => !place.takes.every((ref) => taken.has(ref)))
    if (counts.isEmpty(places)) return []

    // Each place's environment: the project's that realizes the port named, or the one so named, or a new one.
    // Where the project's build evaluates (its scenarios) comes last.
    const evaluating = (e: View) => e.field(EnvironmentField.evaluates) === true
    const realizing = (port: string) => {
      const found = g ? bindings.filter((b) => g.from(b).out(BindingEdge.chooses).nodes()
        .some((r) => g.from(r).out(EdgeName.implements).nodes().some((x) => x.ref === port))).flatMap((b) => g.from(b).out(EdgeName.environments).nodes()) : []
      return [...found.filter((e) => !evaluating(e)), ...found.filter(evaluating)]
    }
    const chosen = places.map((place) => {
      const [found] = [...realizing(place.realizes), ...environments.filter((e) => e.id === place.environment)]
      return { place, found }
    })
    const created = chosen.filter((c) => c.found === undefined).map((c) => c.place.environment)
    const existing = chosen.flatMap((c) => (c.found === undefined ? [] : [c.found]))

    // The libraries what it takes is written with, each one the project does not reference yet (but itself, which leads
    // to its own sources).
    const dirs = deps.project.projectDirs(p.root)
    // A library's own decision is applied there, not adopted.
    const adopted = what.adopts.map(parts).filter((n) => n.library !== dirs.name)
    const named = [...places.flatMap((place) => place.takes).map(parts), ...adopted]
    // A project that references its packages in its graph gets a package for each (since g91); one that names them in
    // its configuration only (a written pin), an entry there.
    const packages = g ? g.all(KindName.package).nodes().filter((v) => v.library === undefined) : []
    const referenced = new Set([
      ...packages.filter((v) => v.field(PackageField.joins) === PackageJoins.library).map((v) => String(v.field(PackageField.name))),
      ...dirs.libraries.map((lib) => lib.name),
    ])
    const missing = p.libraries.filter((lib) => what.libraries.includes(lib.name) && !referenced.has(lib.name) && lib.name !== dirs.name)
    const declared = counts.any(packages) ? missing : []
    // What it serves: what the language it is written in serves, or its first goal; a library it builds on, and the
    // decision, serve it.
    const [language] = packages.filter((v) => v.field(PackageField.joins) === PackageJoins.language)
    const [goal] = g ? [...(language ? g.from(language).out(EdgeName.serves).nodes() : []), ...g.all(KindName.goal).nodes().filter(own)] : []
    const origin = language?.field(PackageField.from)
    const placed = language === undefined || language.field(PackageField.at) !== undefined
    const served = goal === undefined ? undefined : { goal: goal.id, from: specifiers.current + goal.module }

    // The module: the kinds, the libraries' nodes, the project's environments, then what it declares.
    const sources = join(p.root, layout.sources)
    const kind = (module: string) => deps.project.languageModule(p.root, sources, module)
    const byModule = new Map<string, string[]>()
    for (const n of named) {
      const from = specifiers.imports + n.library + specifiers.separator + n.module
      byModule.set(from, [...(byModule.get(from) ?? []), n.name])
    }
    for (const e of existing) {
      const from = specifiers.current + e.module
      byModule.set(from, [...new Set([...(byModule.get(from) ?? []), e.id])])
    }
    const { property, text } = deps
    const owner = property(AmendmentField.owner, text(p.owner))
    const environmentOf = (c: (typeof chosen)[number]) => c.found?.id ?? c.place.environment
    const lines = [
      deps.title(messages.initTakenTitle(p.title)), texts.empty,
      deps.imports([KindName.binding], kind(what.kinds.binding)),
      deps.imports([KindName.adr], kind(what.kinds.adr)),
      ...(counts.any(created) ? [deps.imports([KindName.environment], kind(what.kinds.environment))] : []),
      ...(counts.any(declared) ? [deps.imports([start.packageFacade], kind(start.packageKind))] : []),
      ...(served !== undefined ? [deps.imports([served.goal], served.from)] : []),
      ...[...byModule].map(([from, names]) => deps.imports(names, from)),
      texts.empty,
      ...deps.references.declarations(start.packageFacade, declared.map((lib) => ({
        node: lib.name + start.library, doc: [messages.initLibrary(lib.name), messages.initLibraryDoc()], owner: p.owner, name: lib.name,
        version: lib.version ?? texts.empty, joins: PackageJoins.library,
        // As the language comes: from where it comes, by a path only when the language is.
        ...(deps.values.isText(origin) ? { from: origin } : {}), ...(placed ? { at: relative(p.root, lib.root) } : {}),
      })), served),
      ...created.flatMap((name) => [
        deps.doc([name, messages.initTakenEnvironment()]),
        deps.exported(deps.constant(name, deps.call(KindName.environment, [deps.object([owner])]))),
        texts.empty,
      ]),
      ...chosen.flatMap((c) => [
        deps.doc([messages.initTakenChoiceTitle(c.place.takes.map((ref) => parts(ref).name)), messages.initTakenChoice(environmentOf(c))]),
        deps.exported(deps.constant(c.place.choice, deps.call(KindName.binding, [deps.object([
          owner, property(BindingEdge.takes, deps.list(c.place.takes.map((ref) => parts(ref).name))), property(EdgeName.environments, deps.list([environmentOf(c)])),
        ])]))),
        texts.empty,
      ]),
      deps.doc([messages.initTakenDecision(), messages.initTakenDecisionDoc()]),
      deps.exported(deps.constant(what.decision, deps.call(KindName.adr, [deps.block([
        owner, property(ReasonField.context, text(messages.initTakenContext())), property(ReasonField.consequences, text(messages.initTakenConsequences())),
        ...(served === undefined ? [] : [property(EdgeName.serves, deps.list([served.goal]))]),
        ...(counts.any(adopted) ? [property(AdrEdge.adopts, deps.list(adopted.map((n) => n.name)))] : []),
        property(EdgeName.appliedBy, deps.list(chosen.map((c) => c.place.choice))),
      ])]))),
      texts.empty,
    ]
    writing.mkdirSync(sources, { recursive: true })
    writing.writeFileSync(join(p.root, file), lines.join(deps.syntax.endOfLine))

    // The configuration leads the libraries' names until the manifest writes it again from the packages.
    const configuration = join(p.root, layout.configuration)
    if (counts.any(missing) && deps.reading.existsSync(configuration)) {
      const config = JSON.parse(String(deps.reading.readFileSync(configuration, deps.encodings.utf8))) as { libraries?: Record<string, unknown> }
      const libraries = { ...(config.libraries ?? {}), ...Object.fromEntries(missing.map((lib) => [lib.name, { at: relative(p.root, lib.root), version: lib.version }])) }
      writing.writeFileSync(configuration, JSON.stringify({ ...config, libraries }, undefined, deps.json.indentation) + deps.file.endOfLine)
      return [file, layout.configuration]
    }
    return [file]
  }

  return { take }
}

export type Api = ReturnType<typeof body>
export default body
