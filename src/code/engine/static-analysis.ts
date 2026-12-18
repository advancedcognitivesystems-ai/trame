// Static reading: the TypeScript compiler API reads the sources without running them.
// For each exported constant: its comment (title, description), its line, its type arguments,
// the text of its properties, and its references to the other exported constants.

import type { CompilerOptions, Hashing, KeptResults, Paths, Prelude, RunStore, TypeCheck, TypeScriptCompiler } from "../../architecture"
import type ts from "typescript"
import { BranchForm, BranchTest, CommandMark, ParameterRead, QuantityField, QuantityMark, TypeShapeKind } from "../../../trame/kernel"
import type { ProvidedBy, StaticInfo, TypeShape } from "../../../trame/kernel"
import type { CompilerMessages } from "../../messages"
import type { Counts, Sequences, Texts } from "#std/algebra"
import type { NodeEncodings, NodeModuleSpecifiers } from "#std/system"
import type { TextAsCode } from "#std/ecmascript"
import type { TextFile } from "#std/text"
import type { TypeScriptSyntax } from "#std/typescript"
import type { References } from "../../engine"

export interface Analysis {
  infos: Map<string, StaticInfo> // key: module.name
  moduleTitle: Map<string, string>
  /**
   * What each module holds besides the declarations of its nodes, by its file: its comments, its other code (a helper,
   * a type), the imports aside. The code of each node is fingerprinted apart; this, with it, is the whole module.
   */
  rests: Map<string, string>
  /** The type errors of the project (graph, kinds, views, kernel). */
  typeErrors: string[]
  /**
   * What TypeScript lets through and the quantities refuse (since g80): two quantities added, subtracted or compared,
   * or multiplied when neither is a ratio, in any code of the project.
   */
  quantityErrors: string[]
  /**
   * What each node's bodies use of their parameters (since g82), by the node and the property of its declaration that
   * holds the body: each parameter whose every use reads a member of it (a method of a port), with those members. A
   * parameter used otherwise (passed on, kept whole) is left out: all of it is used.
   */
  uses: Map<string, Record<string, Record<string, string[]>>>
  /**
   * The parameters each node's bodies refer to (since g144), by the property that holds each body: what the graph
   * passes a body and it never refers to is warned. A body that hands its parameters on together is left out.
   */
  referenced: Map<string, Record<string, string[]>>
  /** Code made of a text while the program runs (eval, the Function constructor, a value's constructor): each refuses the build (since g82). */
  textAsCode: string[]
  /** What each node's bodies reach outside them (since g83): the modules they import, the globals they read. */
  reaches: Map<string, Reached[]>
  /** A command made by a cast outside the module that declares its type (since g84): each refuses the build. */
  forgedCommands: string[]
  /**
   * The branches of each node's bodies (since g155), by the property of its declaration that holds each body: what each
   * condition reads of the body's parameters, before the graph says what each parameter is.
   */
  branches: Map<string, Record<string, BranchFound[]>>
}

/**
 * What a condition, or a side of a comparison, reads (since g155): the parameters of the body, by the key the graph
 * passes each one under, and how (a value it holds, what one of its methods gives); whether it reads what the body
 * receives when it runs; whether it is fixed (a literal, or a name from outside the body: an import, a constant).
 */
export interface Operand {
  reads: { parameter: string; by: ParameterRead }[]
  /** Whether it reads what the body receives when it runs otherwise than as an argument of the function it gives (an error it catches, what a callback is handed). */
  input: boolean
  /** The arguments of the function the body gives that it reads, by their position (since g167): what the body receives when it runs. */
  arguments?: number[]
  fixed: boolean
}

/** A place in a file, its line and its column from zero, as TypeScript counts them (since g156). */
export interface Spot {
  line: number
  column: number
}

/** A branch of a body as TypeScript reads it (since g155): its form, its place, its condition and its comparisons. */
export interface BranchFound {
  form: BranchForm
  file: string
  line: number
  condition: string
  reads: Operand
  comparisons: { test: BranchTest; sides: Operand[] }[]
  /**
   * Where the code reaches it, and where each way it may take starts (since g156): what a measure of the code the
   * scenarios run counts. A way written nowhere (an if without an else, the short way of a logical operator, a switch
   * without a default, a try that throws nothing) runs as often as the branch is reached and no written way runs.
   */
  reached?: Spot
  ways?: Spot[]
  unwritten?: boolean
}

/**
 * What a body reaches outside itself (since g83): a module it imports a value from (and the name it imports), or a
 * global, a host's (a browser's, Node.js's: its name, the member read) or ECMAScript's (the member read, or made with no
 * argument: `new Date()`). With the place it is reached at.
 */
export interface Reached {
  module?: string
  name?: string
  global?: string
  member?: string
  ecmaScript?: boolean
  constructed?: boolean
  where: string
}

export interface Deps {
  specifiers: ProvidedBy<typeof NodeModuleSpecifiers>
  syntax: ProvidedBy<typeof TypeScriptSyntax>
  references: ProvidedBy<typeof References>
  file: ProvidedBy<typeof TextFile>
  /** The compiler's options as a tsconfig.json writes them. */
  options: Omit<CompilerOptions, "typeRoots" | "paths">
  ts: TypeScriptCompiler
  /** What checks a program (B3, since g162): a strategy of its own, TypeScript 6 or 7. */
  check: TypeCheck
  /** Where a program's reading is kept while the process runs, with the digest of each file the compiler read. */
  kept: KeptResults
  /** Where it is kept beyond the process, with the same digests, under its own code (since g170). */
  readings: RunStore
  /** Its own code (since g170): what read a program, which a reading kept beyond the process is kept under. */
  code: string
  hashing: Hashing
  sha256: { algorithm: string }
  encodings: ProvidedBy<typeof NodeEncodings>
  paths: Paths
  positions: { lineNumber(tsLine: number): number; reference(file: string, line: number): string }
  /** The first lines of the documentation comment make the title. */
  docComment: { titleLines: number; joint: string }
  counts: ProvidedBy<typeof Counts>
  sequences: ProvidedBy<typeof Sequences>
  texts: ProvidedBy<typeof Texts>
  messages: ProvidedBy<typeof CompilerMessages>
  /** What makes code of a text while a program runs: a global, or a member read. */
  textAsCode: ProvidedBy<typeof TextAsCode>
  /** How the files of TypeScript's own libraries tell ECMAScript's globals from a host's. */
  libraries: { ecmaScript: string; typeRoots: string }
  /** Where the engine that runs is: a project that installed no types is checked with the engine's (since g90). */
  running: Prelude
  /** How a body names the prelude's public API: the endings of its module's path. */
  prelude: { endings: readonly string[] }
  /** How deep the type of a cast is searched for a command. */
  commandDepth: number
  /** How deep a type is read by its structure. */
  shapeDepth: number
}

const body = (deps: Deps) => {
  const { specifiers, options } = deps
  const ts = deps.ts
  const { relative, sep, resolve, dirname, join } = deps.paths
  const { lineNumber, reference } = deps.positions
  const { titleLines, joint } = deps.docComment
  const { endOfLine } = deps.file
  const { messages } = deps
  const { head, take } = deps.sequences
  const { empty, optional, squeeze } = deps.texts
  const { zero } = deps.counts
  const { docComment, commentEnd } = deps.syntax
  /** The reference of a node: its module, then its name. */
  const qualified = deps.references.join

  /**
   * A type by its structure (B3, since g162): a primitive by its name, a literal by its value, a union, an intersection,
   * an array or a tuple by what they hold, a function by its first signature, an object by its members and what it
   * holds under any key; the name it is written by beside it (an alias and its arguments, an interface). Deeper than
   * decided, or met again inside itself, a type is named and read no further.
   */
  const shapeOf = (checker: ts.TypeChecker, type: ts.Type, at: ts.Node, depth: number = zero, seen: ReadonlySet<ts.Type> = new Set()): TypeShape => {
    const named = (): TypeShape => ({ kind: TypeShapeKind.named, name: checker.typeToString(type) })
    if (depth > deps.shapeDepth || seen.has(type)) return named()
    const inside = new Set([...seen, type])
    const shape = (t: ts.Type) => shapeOf(checker, t, at, deps.counts.next(depth), inside)
    const alias = type.aliasSymbol
      ? { name: type.aliasSymbol.getName(), ...(type.aliasTypeArguments ? { args: type.aliasTypeArguments.map(shape) } : {}) }
      : undefined
    const withAlias = (s: TypeShape): TypeShape => (alias ? { ...s, alias } : s)
    if (type.flags & (ts.TypeFlags.Boolean | ts.TypeFlags.String | ts.TypeFlags.Number | ts.TypeFlags.BigInt | ts.TypeFlags.Void | ts.TypeFlags.Undefined | ts.TypeFlags.Null | ts.TypeFlags.Never | ts.TypeFlags.Unknown | ts.TypeFlags.Any | ts.TypeFlags.ESSymbol)) {
      return withAlias({ kind: TypeShapeKind.primitive, name: checker.typeToString(type) })
    }
    if (type.isLiteral() || type.flags & ts.TypeFlags.BooleanLiteral) return withAlias({ kind: TypeShapeKind.literal, name: checker.typeToString(type) })
    if (type.isUnion()) return withAlias({ kind: TypeShapeKind.union, of: type.types.map(shape) })
    if (type.isIntersection()) return withAlias({ kind: TypeShapeKind.intersection, of: type.types.map(shape) })
    if (checker.isArrayType(type)) return withAlias({ kind: TypeShapeKind.array, of: checker.getTypeArguments(type as ts.TypeReference).map(shape) })
    if (checker.isTupleType(type)) return withAlias({ kind: TypeShapeKind.tuple, of: checker.getTypeArguments(type as ts.TypeReference).map(shape) })
    const members = checker.getPropertiesOfType(type)
    const [signature] = checker.getSignaturesOfType(type, ts.SignatureKind.Call)
    if (signature && deps.counts.isEmpty(members)) {
      return withAlias({
        kind: TypeShapeKind.function,
        params: signature.getParameters().map((p) => shape(checker.getTypeOfSymbolAtLocation(p, at))),
        returns: shape(signature.getReturnType()),
      })
    }
    if (type.flags & ts.TypeFlags.Object) {
      const index = checker.getIndexInfosOfType(type).map((i) => i.type)
      const [held] = index
      const optional = members.filter((m) => m.flags & ts.SymbolFlags.Optional).map((m) => m.getName())
      const declared = !alias && type.symbol && !(type.symbol.flags & ts.SymbolFlags.TypeLiteral) ? { alias: { name: type.symbol.getName() } } : {}
      return withAlias({
        kind: TypeShapeKind.object,
        members: Object.fromEntries(members.map((m) => [m.getName(), shape(checker.getTypeOfSymbolAtLocation(m, at))])),
        ...(deps.counts.any(optional) ? { optional } : {}),
        ...(held ? { index: shape(held) } : {}),
        ...declared,
      })
    }
    return named()
  }

  /** The title of a module: a documentation comment on one line, at the very start of its file ("/** Trame · Engine *\/"). */
  const moduleTitleOf = (text: string): string | undefined => {
    const first = head(ts.getLeadingCommentRanges(text, zero) ?? [])
    if (!first || first.pos !== zero) return undefined
    const comment = text.slice(first.pos, first.end)
    if (!comment.startsWith(docComment) || !comment.endsWith(commentEnd)) return undefined
    const title = comment.slice(docComment.length, comment.length - commentEnd.length).trim()
    // A title holds no asterisk, the character that closes the comment, and no end of line.
    return title !== empty && !title.includes(endOfLine) && !title.includes(optional(head(commentEnd))) ? title : undefined
  }

  /**
   * What is kept of a program, with the digest of each file it depends on: its reading (the nodes of its modules, their
   * titles, what each module holds besides them), which depends on its modules alone; its check (the type errors),
   * which depends on every file the compiler read. A body changed checks the program again, and reads nothing again.
   */
  interface Reading { infos: Map<string, StaticInfo>; moduleTitle: Map<string, string>; rests: Map<string, string> }
  interface Kept<T> { files: [string, string | undefined][]; found: T }
  /** A reading as it is written beyond the process: its maps as their entries. */
  interface WrittenReading { infos: [string, StaticInfo][]; moduleTitle: [string, string][]; rests: [string, string][] }
  const writtenReading = (r: Reading): WrittenReading => ({ infos: [...r.infos], moduleTitle: [...r.moduleTitle], rests: [...r.rests] })
  const readReading = (w: WrittenReading): Reading => ({ infos: new Map(w.infos), moduleTitle: new Map(w.moduleTitle), rests: new Map(w.rests) })
  const digest = (text: string) => deps.hashing.createHash(deps.sha256.algorithm).update(text).digest(deps.encodings.hex)
  /** The digest of a file as the compiler of TypeScript reads it; nothing once it is no longer there. */
  const digestOf = (file: string) => {
    const text = ts.sys.readFile(file)
    return text === undefined ? undefined : digest(text)
  }
  const digestsOf = (files: readonly string[]): [string, string | undefined][] => files.map((file) => [file, digestOf(file)])
  /** What was kept under a key, in the process or beyond it, while every file it depends on is as it was. */
  const keptUnder = <T, W>(root: string, key: string, from: (w: W) => T): T | undefined => {
    const known = (deps.kept.get(key) as Kept<T> | undefined) ?? ((w) => w && { files: w.files, found: from(w.found) })(deps.readings.at(root).get(key) as Kept<W> | undefined)
    if (!known || !known.files.every(([file, seen]) => digestOf(file) === seen)) return undefined
    deps.kept.set(key, known)
    return known.found
  }
  const keep = <T, W>(root: string, key: string, files: [string, string | undefined][], found: T, written: W) => {
    deps.kept.set(key, { files, found })
    deps.readings.at(root).set(key, { files, found: written })
  }

  /**
   * `modules`: the modules of the graph, each with its name (a library's module carries the library's name). `extra`:
   * other files to check (the views, which nothing imports). `paths`: where the name of each library leads, for the
   * compiler: to its sources as they are on disk, whatever link the import map of the package goes through. Read again
   * while its modules are as they were, a program gives the reading kept; checked again while every file the compiler
   * read is as it was, the check kept.
   */
  function analyze(modules: { file: string; module: string }[], extra: string[], root: string, paths: Record<string, string[]> = {}): Analysis {
    const files = modules.map((m) => m.file)
    // The roots of types: those above the project, then those above the engine, which a project outside Trame's
    // repository relies on until it installs its own.
    const above = (dir: string): string[] => (dirname(dir) === dir ? [dir] : [dir, ...above(dirname(dir))])
    const typeRoots = [...new Set([root, deps.running.engine].flatMap(above))]
      .map((d) => join(d, specifiers.packages, deps.libraries.typeRoots))
      .filter((d) => ts.sys.directoryExists(d))
    // The options the program is read and checked with, as a tsconfig.json writes them (B3, since g162).
    const compilerOptions: CompilerOptions = { ...options, typeRoots, paths }
    const checkKey = digest(JSON.stringify([deps.code, ts.version, root, modules, extra, paths, options.types, typeRoots]))
    const readKey = digest(JSON.stringify([[deps.code, ts.version, root, modules, paths]]))
    const keptReading = keptUnder<Reading, WrittenReading>(root, readKey, readReading)
    const keptCheck = keptUnder<Checked, Checked>(root, checkKey, (checked) => checked)
    if (keptReading && keptCheck?.uses && keptCheck.referenced && keptCheck.textAsCode && keptCheck.reaches && keptCheck.forgedCommands && keptCheck.branches) {
      return { ...keptReading, ...keptCheck, uses: new Map(keptCheck.uses), referenced: new Map(keptCheck.referenced), reaches: new Map(keptCheck.reaches), branches: new Map(keptCheck.branches) }
    }
    // Only the types of Node are global: no other package of types is loaded, which makes the check much faster.
    const program = ts.createProgram([...files, ...extra], ts.convertCompilerOptionsFromJson(compilerOptions, root).options)
    const reading = keptReading ?? readProgram(program, modules, root)
    if (!keptReading) keep(root, readKey, digestsOf(files), reading, writtenReading(reading))
    // The errors of the program, as the strategy the graph chooses finds them (B3, since g162).
    // A file of the graph is the graph's, even where npm installed it (since g172: a library from npm); any other file
    // under the packages' directory is a package's.
    const given = new Set([...files, ...extra])
    const typeErrors = keptCheck?.typeErrors ?? deps.check.errors({ root, files: [...files, ...extra], options: compilerOptions })
      .filter((e) => !e.file || !e.file.includes(specifiers.packages) || given.has(e.file))
      .map((e) => messages.typeError(e.message, e.file && e.line !== undefined ? reference(relative(root, e.file), e.line) : undefined))
    const quantityErrors = keptCheck?.quantityErrors ?? mixedQuantities(program, modules, root, reading.infos)
    const { uses, referenced } = keptCheck?.uses && keptCheck.referenced ? keptCheck : usesOf(program, exportedOf(program, modules))
    const textAsCode = keptCheck?.textAsCode ?? textAsCodeIn(program, root)
    const reaches = keptCheck?.reaches ?? reachesOf(program, exportedOf(program, modules), root)
    const forgedCommands = keptCheck?.forgedCommands ?? forgedCommandsIn(program, root)
    const branches = keptCheck?.branches ?? branchesOf(program, exportedOf(program, modules), root)
    const checked: Checked = { typeErrors, quantityErrors, uses, referenced, textAsCode, reaches, forgedCommands, branches }
    if (!keptCheck?.branches) keep(root, checkKey, digestsOf(program.getSourceFiles().map((sf) => sf.fileName)), checked, checked)
    return { ...reading, typeErrors, quantityErrors, textAsCode, forgedCommands, uses: new Map(uses), referenced: new Map(referenced), reaches: new Map(reaches), branches: new Map(branches) }
  }

  /** What the check of a program finds: TypeScript's errors, the quantities it lets mix, what bodies use, text run as code. */
  interface Checked {
    typeErrors: string[]
    quantityErrors: string[]
    uses: [string, Record<string, Record<string, string[]>>][]
    /**
     * The parameters each body refers to, by the property of its declaration that holds it (since g144): what the graph
     * passes it and it never refers to is warned. Left out when a body hands its parameters on together.
     */
    referenced: [string, Record<string, string[]>][]
    textAsCode: string[]
    reaches: [string, Reached[]][]
    forgedCommands: string[]
    /** The branches of each node's bodies, by the property that holds each body (since g155). */
    branches: [string, Record<string, BranchFound[]>][]
  }

  /** The function a body is: written inline, or the default export of the file `code.file(…)` names. */
  function bodyFunction(program: ts.Program, e: ts.Expression): ts.SignatureDeclaration | undefined {
    const unwrapped = (x: ts.Expression): ts.Expression =>
      ts.isParenthesizedExpression(x) || ts.isAsExpression(x) || ts.isSatisfiesExpression(x) ? unwrapped(x.expression) : x
    const checker = program.getTypeChecker()
    const functionOf = (x: ts.Expression): ts.SignatureDeclaration | undefined => {
      const y = unwrapped(x)
      if (ts.isArrowFunction(y) || ts.isFunctionExpression(y)) return y
      if (!ts.isIdentifier(y)) return undefined
      const d = checker.getSymbolAtLocation(y)?.valueDeclaration
      if (d && ts.isFunctionDeclaration(d)) return d
      return d && ts.isVariableDeclaration(d) && d.initializer ? functionOf(d.initializer) : undefined
    }
    const inline = functionOf(e)
    if (inline) return inline
    const named = ts.isCallExpression(e) ? head(e.arguments) : undefined
    if (!named || !ts.isStringLiteralLike(named)) return undefined
    const sf = program.getSourceFile(resolve(dirname(e.getSourceFile().fileName), named.text))
    for (const stmt of sf?.statements ?? []) {
      if (ts.isExportAssignment(stmt) && !stmt.isExportEquals) return functionOf(stmt.expression)
      if (ts.isFunctionDeclaration(stmt) && stmt.modifiers?.some((m) => m.kind === ts.SyntaxKind.DefaultKeyword)) return stmt
    }
    return undefined
  }

  /**
   * What a body does with each of its parameters: the members it reads of it (`store.find`, `const { find } = store`),
   * as long as it does nothing else with it; a parameter passed on, kept or spread is used whole, and so are all of
   * them when the body hands its parameters on together.
   */
  function usesIn(checker: ts.TypeChecker, fn: ts.SignatureDeclaration): { uses: Record<string, string[]>; referenced?: string[] } {
    const param = head(fn.parameters)
    if (!param) return { uses: {}, referenced: [] }
    const nodes: ts.Node[] = []
    const walk = (n: ts.Node): void => {
      nodes.push(n)
      ts.forEachChild(n, walk)
    }
    walk(fn)
    const symbolOf = (n: ts.Identifier) =>
      ts.isShorthandPropertyAssignment(n.parent) && n.parent.name === n ? checker.getShorthandAssignmentValueSymbol(n.parent) : checker.getSymbolAtLocation(n)
    const refsTo = (name: ts.Identifier): ts.Identifier[] => {
      const s = checker.getSymbolAtLocation(name)
      return s ? nodes.filter((n): n is ts.Identifier => ts.isIdentifier(n) && n !== name && symbolOf(n) === s) : []
    }
    const found = new Map<string, Set<string>>()
    const whole = new Set<string>()
    /** The parameters the body refers to, read or bound and then read (since g144). */
    const referenced = new Set<string>()
    let handedOn = false
    const add = (key: string, member?: string) => {
      const known = found.get(key) ?? new Set<string>()
      if (member !== undefined) known.add(member)
      found.set(key, known)
    }
    const members = (p: ts.ObjectBindingPattern, key: string) => {
      add(key)
      referenced.add(key)
      for (const e of p.elements) {
        if (e.dotDotDotToken || !ts.isIdentifier(e.propertyName ?? e.name)) whole.add(key)
        else add(key, (e.propertyName ?? e.name).getText())
      }
    }
    // A value that is the parameter `key`: what is read of it.
    const used = (v: ts.Expression, key: string): void => {
      const up = v.parent
      if (ts.isPropertyAccessExpression(up) && up.expression === v) return add(key, up.name.text)
      if (ts.isVariableDeclaration(up) && up.initializer === v && ts.isObjectBindingPattern(up.name)) return members(up.name, key)
      whole.add(key)
    }
    const bound = (p: ts.ObjectBindingPattern) => {
      for (const e of p.elements) {
        if (e.dotDotDotToken) {
          handedOn = true
          continue
        }
        const key = (e.propertyName ?? e.name).getText()
        if (ts.isIdentifier(e.name)) {
          add(key)
          const refs = refsTo(e.name)
          if (refs.length) referenced.add(key)
          for (const r of refs) used(r, key)
        } else if (ts.isObjectBindingPattern(e.name)) members(e.name, key)
        else {
          whole.add(key)
          referenced.add(key)
        }
      }
    }
    if (ts.isObjectBindingPattern(param.name)) bound(param.name)
    else if (ts.isIdentifier(param.name)) {
      for (const r of refsTo(param.name)) {
        const up = r.parent
        if (ts.isPropertyAccessExpression(up) && up.expression === r) {
          referenced.add(up.name.text)
          used(up, up.name.text)
        }
        else if (ts.isVariableDeclaration(up) && up.initializer === r && ts.isObjectBindingPattern(up.name)) bound(up.name)
        else handedOn = true
      }
    } else handedOn = true
    if (handedOn) return { uses: {} }
    return {
      uses: Object.fromEntries([...found].filter(([key]) => !whole.has(key)).map(([key, ms]) => [key, [...ms].sort()])),
      referenced: [...referenced].sort(),
    }
  }

  /** What the bodies of each node use of their parameters, by the property of its declaration that holds each body. */
  function usesOf(program: ts.Program, exported: ReadonlyMap<ts.Node, string>): Pick<Checked, "uses" | "referenced"> {
    const checker = program.getTypeChecker()
    const uses: Checked["uses"] = []
    const referenced: Checked["referenced"] = []
    for (const [decl, ref] of exported) {
      const init = (decl as ts.VariableDeclaration).initializer
      const arg = init && ts.isCallExpression(init) ? head(init.arguments) : undefined
      if (!arg || !ts.isObjectLiteralExpression(arg)) continue
      const byProperty: Record<string, Record<string, string[]>> = {}
      const named: Record<string, string[]> = {}
      for (const p of arg.properties) {
        if (!ts.isPropertyAssignment(p)) continue
        const fn = bodyFunction(program, p.initializer)
        if (!fn) continue
        const found = usesIn(checker, fn)
        byProperty[p.name.getText()] = found.uses
        if (found.referenced) named[p.name.getText()] = found.referenced
      }
      if (Object.keys(byProperty).length) uses.push([ref, byProperty])
      if (Object.keys(named).length) referenced.push([ref, named])
    }
    return { uses, referenced }
  }

  /**
   * What the bodies of each node reach outside them: in a body written in a file, the whole file; inline, the function.
   * A name bound by an import is the module it comes from (a type alone reaches nothing); a name declared only by the
   * libraries of types is a global, ECMAScript's (only a member read, or made with no argument, may do something) or a
   * host's. A relative module, or the prelude's API, is the graph's own code.
   */
  /** A file a package brought (since g172): under the packages' directory, and not one the program was given, a file of the graph. */
  const givenFiles = new WeakMap<ts.Program, ReadonlySet<string>>()
  const packaged = (program: ts.Program, sf: ts.SourceFile) => {
    const given = givenFiles.get(program) ?? new Set(program.getRootFileNames())
    givenFiles.set(program, given)
    return sf.fileName.includes(specifiers.packages) && !given.has(sf.fileName)
  }

  function reachesOf(program: ts.Program, exported: ReadonlyMap<ts.Node, string>, root: string): Checked["reaches"] {
    const checker = program.getTypeChecker()
    const out: Checked["reaches"] = []
    const libraryFile = (sf: ts.SourceFile) => program.isSourceFileDefaultLibrary(sf) || packaged(program, sf)
    const ecmaScriptFile = (sf: ts.SourceFile) => program.isSourceFileDefaultLibrary(sf) && sf.fileName.split(sep).some((part) => part.startsWith(deps.libraries.ecmaScript))
    const own = (module: string) =>
      module.startsWith(specifiers.current) || module.startsWith(specifiers.parent) || deps.prelude.endings.some((ending) => module.endsWith(ending))
    const regionOf = (program: ts.Program, e: ts.Expression): ts.Node | undefined => {
      const fn = bodyFunction(program, e)
      if (!fn) return undefined
      return fn.getSourceFile() === e.getSourceFile() ? fn : fn.getSourceFile()
    }
    for (const [decl, ref] of exported) {
      const init = (decl as ts.VariableDeclaration).initializer
      const arg = init && ts.isCallExpression(init) ? head(init.arguments) : undefined
      if (!arg || !ts.isObjectLiteralExpression(arg)) continue
      const found = new Map<string, Reached>()
      for (const p of arg.properties) {
        if (!ts.isPropertyAssignment(p)) continue
        const region = regionOf(program, p.initializer)
        if (!region) continue
        const sf = region.getSourceFile()
        const where = (n: ts.Node) => reference(relative(root, sf.fileName), lineNumber(sf.getLineAndCharacterOfPosition(n.getStart(sf)).line))
        const add = (r: Reached) => {
          const key = JSON.stringify([r.module, r.name, r.global, r.member, r.constructed])
          if (!found.has(key)) found.set(key, r)
        }
        const visit = (n: ts.Node): void => {
          // Types reach nothing, nor what declares them or an import itself (the names it binds are followed where used).
          if (ts.isTypeNode(n) || ts.isInterfaceDeclaration(n) || ts.isTypeAliasDeclaration(n) || ts.isImportDeclaration(n)) return
          if (ts.isIdentifier(n) && !(ts.isPropertyAccessExpression(n.parent) && n.parent.name === n)) reached(n)
          ts.forEachChild(n, visit)
        }
        const reached = (id: ts.Identifier) => {
          const symbol = checker.getSymbolAtLocation(id)
          if (!symbol) return
          const memberRead = ts.isPropertyAccessExpression(id.parent) && id.parent.expression === id ? id.parent.name.text : undefined
          if (symbol.flags & ts.SymbolFlags.Alias) {
            const d = head(symbol.declarations ?? [])
            const declaration = d && (ts.isImportSpecifier(d) ? d.parent.parent.parent : ts.isNamespaceImport(d) ? d.parent.parent : ts.isImportClause(d) ? d.parent : undefined)
            if (!declaration || !ts.isImportDeclaration(declaration) || !ts.isStringLiteralLike(declaration.moduleSpecifier)) return
            const typeOnly = declaration.importClause?.isTypeOnly || (d && ts.isImportSpecifier(d) && d.isTypeOnly)
            const module = declaration.moduleSpecifier.text
            if (typeOnly || own(module)) return
            const name = d && ts.isImportSpecifier(d) ? (d.propertyName ?? d.name).text : memberRead
            return add({ module, name, where: where(id) })
          }
          const declared = symbol.declarations ?? []
          if (!declared.length || !declared.every((x) => libraryFile(x.getSourceFile()))) return
          // ECMAScript's, even when a host adds to it (Node's types add to String, to Array).
          const ecmaScript = declared.some((x) => ecmaScriptFile(x.getSourceFile()))
          const constructed = ts.isNewExpression(id.parent) && id.parent.expression === id && !id.parent.arguments?.length
          if (ecmaScript && !memberRead && !constructed) return
          add({ global: id.text, member: memberRead, ecmaScript: ecmaScript || undefined, constructed: constructed || undefined, where: where(id) })
        }
        visit(region)
      }
      if (found.size) out.push([ref, [...found.values()]])
    }
    return out
  }

  /** The branches of the bodies of each node, by the property of its declaration that holds each body (since g155). */
  function branchesOf(program: ts.Program, exported: ReadonlyMap<ts.Node, string>, root: string): Checked["branches"] {
    const checker = program.getTypeChecker()
    const out: Checked["branches"] = []
    for (const [decl, ref] of exported) {
      const init = (decl as ts.VariableDeclaration).initializer
      const arg = init && ts.isCallExpression(init) ? head(init.arguments) : undefined
      if (!arg || !ts.isObjectLiteralExpression(arg)) continue
      const byProperty: Record<string, BranchFound[]> = {}
      for (const p of arg.properties) {
        if (!ts.isPropertyAssignment(p)) continue
        const fn = bodyFunction(program, p.initializer)
        if (!fn) continue
        const found = branchesIn(checker, fn, root)
        if (deps.counts.any(found)) byProperty[p.name.getText()] = found
      }
      if (deps.counts.any(Object.keys(byProperty))) out.push([ref, byProperty])
    }
    return out
  }

  /**
   * The branches of a body (since g155): each if, conditional expression, switch, logical operator outside a condition
   * and catch, with what its condition reads. A name carries what it was made from: a parameter of the body (a
   * dependency, by its key), what the body receives when it runs (the arguments of the functions it gives, an error it
   * catches), or what a value holds, for a function handed to one of its methods (the elements of a list).
   */
  function branchesIn(checker: ts.TypeChecker, fn: ts.SignatureDeclaration, root: string): BranchFound[] {
    const sf = fn.getSourceFile()
    const S = ts.SyntaxKind
    interface Origin { reads: Map<string, Set<ParameterRead>>; input: boolean; args: Set<number> }
    const none = (): Origin => ({ reads: new Map(), input: false, args: new Set() })
    const received = (): Origin => ({ reads: new Map(), input: true, args: new Set() })
    /** An argument of the function the body gives, by its position (since g167): a writer's settings are decided. */
    const argument = (position: number): Origin => ({ reads: new Map(), input: false, args: new Set([position]) })
    const read = (parameter: string, by: ParameterRead): Origin => ({ reads: new Map([[parameter, new Set([by])]]), input: false, args: new Set() })
    const merged = (...os: Origin[]): Origin => {
      const reads = new Map<string, Set<ParameterRead>>()
      for (const o of os) for (const [p, bys] of o.reads) reads.set(p, new Set([...(reads.get(p) ?? []), ...bys]))
      return { reads, input: os.some((o) => o.input), args: new Set(os.flatMap((o) => [...o.args])) }
    }
    const origins = new Map<ts.Symbol, Origin>()
    /** The body's parameters the graph passes, by their key; or the parameter itself, when the body keeps it whole. */
    const parameters = new Map<ts.Symbol, string>()
    let whole: ts.Symbol | undefined
    const symbolOf = (n: ts.Identifier) =>
      ts.isShorthandPropertyAssignment(n.parent) && n.parent.name === n ? checker.getShorthandAssignmentValueSymbol(n.parent) : checker.getSymbolAtLocation(n)
    const inside = (s: ts.Symbol) => (s.declarations ?? []).some((d) => d.getSourceFile() === sf && d.pos >= fn.pos && d.end <= fn.end)
    /** How a parameter is read where it stands: called, or a method of it called; any other read is of a value it holds. */
    const readBy = (e: ts.Expression): ParameterRead => {
      const up = e.parent
      if (ts.isCallExpression(up) && up.expression === e) return ParameterRead.call
      return ts.isPropertyAccessExpression(up) && up.expression === e && ts.isCallExpression(up.parent) && up.parent.expression === up ? ParameterRead.call : ParameterRead.member
    }
    const originOf = (e: ts.Node): Origin => {
      if (ts.isTypeNode(e)) return none()
      // A function of the body gives what its body reads of the graph: called, it answers from it.
      if (ts.isFunctionLike(e)) {
        const inner = (e as ts.SignatureDeclaration & { body?: ts.Node }).body
        return inner ? { reads: originOf(inner).reads, input: false, args: new Set() } : none()
      }
      if (ts.isIdentifier(e)) {
        const s = symbolOf(e)
        const key = s && parameters.get(s)
        if (key !== undefined) return read(key, readBy(e))
        const o = (s && origins.get(s)) ?? none()
        // A method taken from a dependency (`const { join } = paths`), called: the dependency is asked.
        return readBy(e) === ParameterRead.call ? { reads: new Map([...o.reads].map(([p]) => [p, new Set([ParameterRead.call])])), input: o.input, args: o.args } : o
      }
      if (ts.isPropertyAccessExpression(e) && ts.isIdentifier(e.expression) && whole !== undefined && symbolOf(e.expression) === whole) return read(e.name.text, readBy(e))
      if (ts.isPropertyAccessExpression(e)) return originOf(e.expression)
      // What an index reads is part of what is read: a decided table read at the case the body receives is a rule.
      if (ts.isElementAccessExpression(e)) return merged(originOf(e.expression), originOf(e.argumentExpression))
      // A function handed to another (a comparison to sort by, a test to filter with) gives nothing: what it is handed does.
      const parts: Origin[] = []
      ts.forEachChild(e, (c) => {
        if (!ts.isFunctionLike(c)) parts.push(originOf(c))
      })
      return merged(...parts)
    }
    const bind = (name: ts.BindingName, o: Origin): void => {
      if (ts.isIdentifier(name)) {
        const s = checker.getSymbolAtLocation(name)
        if (s && !parameters.has(s)) origins.set(s, merged(origins.get(s) ?? none(), o))
        return
      }
      for (const el of name.elements) if (!ts.isOmittedExpression(el)) bind(el.name, o)
    }
    // The parameters the graph passes: destructured by their keys, or kept whole and read by them.
    const first = head(fn.parameters)
    if (first && ts.isObjectBindingPattern(first.name)) {
      for (const el of first.name.elements) {
        if (el.dotDotDotToken) continue
        const key = (el.propertyName ?? el.name).getText(sf)
        const s = ts.isIdentifier(el.name) ? checker.getSymbolAtLocation(el.name) : undefined
        if (s) parameters.set(s, key)
        else bind(el.name, read(key, ParameterRead.member))
      }
    } else if (first && ts.isIdentifier(first.name)) whole = checker.getSymbolAtLocation(first.name)
    // What each name is made from, read twice: a name may be used before the line that makes it (a function declared below).
    const learn = (n: ts.Node): void => {
      if (ts.isFunctionDeclaration(n) && n.name && n !== fn) bind(n.name, originOf(n))
      if (ts.isVariableDeclaration(n) && n.initializer) bind(n.name, originOf(n.initializer))
      else if (ts.isBinaryExpression(n) && n.operatorToken.kind === S.EqualsToken && ts.isIdentifier(n.left)) bind(n.left, originOf(n.right))
      else if ((ts.isForOfStatement(n) || ts.isForInStatement(n)) && ts.isVariableDeclarationList(n.initializer)) {
        for (const d of n.initializer.declarations) bind(d.name, originOf(n.expression))
      } else if (ts.isCatchClause(n) && n.variableDeclaration) bind(n.variableDeclaration.name, received())
      else if (ts.isFunctionLike(n) && n !== fn) {
        // The function the body gives receives its arguments, each by its position (since g167); a function handed to a
        // method of a value receives what that value holds; any other, what the body receives.
        const up = n.parent
        const given = (fn as ts.SignatureDeclaration & { body?: ts.Node }).body === n
        const holder = ts.isCallExpression(up) && (up.arguments as readonly ts.Node[]).includes(n) && ts.isPropertyAccessExpression(up.expression) ? up.expression.expression : undefined
        n.parameters.forEach((p, i) => bind(p.name, given ? argument(i) : holder ? originOf(holder) : received()))
      }
      ts.forEachChild(n, learn)
    }
    ts.forEachChild(fn, learn)
    ts.forEachChild(fn, learn)
    const unwrapped = (x: ts.Expression): ts.Expression =>
      ts.isParenthesizedExpression(x) || ts.isAsExpression(x) || ts.isNonNullExpression(x) || ts.isSatisfiesExpression(x) ? unwrapped(x.expression) : x
    /** Fixed: a literal, or a name from outside the body (an import, a constant of its module, a global). */
    const fixed = (e: ts.Expression): boolean => {
      const x = unwrapped(e)
      if (ts.isLiteralExpression(x) || x.kind === S.TrueKeyword || x.kind === S.FalseKeyword || x.kind === S.NullKeyword) return true
      let r: ts.Expression = x
      while (ts.isPropertyAccessExpression(r) || ts.isElementAccessExpression(r)) r = r.expression
      const s = ts.isIdentifier(r) ? symbolOf(r) : undefined
      return s !== undefined && s !== whole && !parameters.has(s) && !inside(s)
    }
    /** Absent: what can only be undefined or null. */
    const absent = (e: ts.Expression) => (checker.getTypeAtLocation(e).flags & ~(ts.TypeFlags.Undefined | ts.TypeFlags.Null)) === zero
    const operand = (e: ts.Expression): Operand => {
      const o = originOf(e)
      const reads = [...o.reads].flatMap(([parameter, bys]) => [...bys].sort().map((by) => ({ parameter, by })))
      const args = [...o.args].sort((a, b) => a - b)
      return { reads: reads.sort((a, b) => a.parameter.localeCompare(b.parameter)), input: o.input, ...(deps.counts.any(args) ? { arguments: args } : {}), fixed: fixed(e) }
    }
    const equalities = new Set([S.EqualsEqualsEqualsToken, S.ExclamationEqualsEqualsToken, S.EqualsEqualsToken, S.ExclamationEqualsToken])
    const orders = new Set([S.LessThanToken, S.GreaterThanToken, S.LessThanEqualsToken, S.GreaterThanEqualsToken])
    const memberships = new Set([S.InKeyword, S.InstanceOfKeyword])
    const logical = new Set([S.AmpersandAmpersandToken, S.BarBarToken, S.QuestionQuestionToken, S.AmpersandAmpersandEqualsToken, S.BarBarEqualsToken, S.QuestionQuestionEqualsToken])
    const presences = new Set([S.QuestionQuestionToken, S.QuestionQuestionEqualsToken])
    const comparisonsIn = (cond: ts.Node): BranchFound["comparisons"] => {
      const out: BranchFound["comparisons"] = []
      const visit = (n: ts.Node): void => {
        if (ts.isFunctionLike(n)) return
        if (ts.isBinaryExpression(n)) {
          const k = n.operatorToken.kind
          const test = equalities.has(k) ? (absent(n.left) || absent(n.right) ? BranchTest.presence : BranchTest.equality)
            : orders.has(k) ? BranchTest.threshold : memberships.has(k) ? BranchTest.membership : undefined
          if (test) out.push({ test, sides: [operand(n.left), operand(n.right)] })
        }
        ts.forEachChild(n, visit)
      }
      visit(cond)
      return out
    }
    const found: BranchFound[] = []
    const file = relative(root, sf.fileName)
    const lineOf = (n: ts.Node) => lineNumber(sf.getLineAndCharacterOfPosition(n.getStart(sf)).line)
    const spot = (n: ts.Node): Spot => {
      const { line, character } = sf.getLineAndCharacterOfPosition(n.getStart(sf))
      return { line, column: character }
    }
    /** Where a way starts: the first statement of a block (a block's brace may stand before the code that counts it). */
    const begins = (n: ts.Node): Spot => spot(ts.isBlock(n) ? head(n.statements) ?? n : n)
    /** Where the code reaches a branch, and where each of its ways starts. */
    interface Ways { reached: Spot; ways: Spot[]; unwritten: boolean }
    const record = (n: ts.Node, cond: ts.Expression, form: BranchForm, ways: Ways, more: BranchFound["comparisons"] = []) => {
      found.push({ form, file, line: lineOf(n), condition: squeeze(cond.getText(sf)), reads: operand(cond), comparisons: [...comparisonsIn(cond), ...more], ...ways })
    }
    /** A logical operator inside a condition already counted, or inside another, is part of it. */
    const partOfCondition = (n: ts.Node): boolean => {
      let at = n
      let up = n.parent
      while (up && (ts.isBinaryExpression(up) || ts.isParenthesizedExpression(up) || ts.isPrefixUnaryExpression(up))) {
        if (ts.isBinaryExpression(up) && logical.has(up.operatorToken.kind)) return true
        at = up
        up = up.parent
      }
      return !!up && ((ts.isIfStatement(up) && up.expression === at) || (ts.isConditionalExpression(up) && up.condition === at) ||
        (ts.isWhileStatement(up) && up.expression === at) || (ts.isDoStatement(up) && up.expression === at) || (ts.isForStatement(up) && up.condition === at))
    }
    const visit = (n: ts.Node): void => {
      if (ts.isIfStatement(n)) {
        const ways = [begins(n.thenStatement), ...(n.elseStatement ? [begins(n.elseStatement)] : [])]
        record(n, n.expression, BranchForm.if, { reached: spot(n.expression), ways, unwritten: !n.elseStatement })
      } else if (ts.isConditionalExpression(n)) {
        record(n, n.condition, BranchForm.conditional, { reached: spot(n.condition), ways: [spot(n.whenTrue), spot(n.whenFalse)], unwritten: false })
      } else if (ts.isSwitchStatement(n)) {
        const cases = n.caseBlock.clauses.flatMap((c) => (ts.isCaseClause(c) ? [{ test: BranchTest.equality, sides: [operand(n.expression), operand(c.expression)] }] : []))
        const ways = n.caseBlock.clauses.map((c) => spot(head(c.statements) ?? c))
        record(n, n.expression, BranchForm.switch, { reached: spot(n.expression), ways, unwritten: !n.caseBlock.clauses.some(ts.isDefaultClause) }, cases)
      } else if (ts.isBinaryExpression(n) && logical.has(n.operatorToken.kind) && !partOfCondition(n)) {
        const ways = { reached: spot(n.left), ways: [spot(n.right)], unwritten: true }
        record(n, n.left, BranchForm.logical, ways, presences.has(n.operatorToken.kind) ? [{ test: BranchTest.presence, sides: [operand(n.left)] }] : [])
      } else if (ts.isCatchClause(n)) {
        const attempt = ts.isTryStatement(n.parent) ? n.parent.tryBlock : n.block
        found.push({
          form: BranchForm.catch, file, line: lineOf(n), condition: squeeze(sf.text.slice(n.getStart(sf), n.block.getStart(sf))), reads: { reads: [], input: false, fixed: false },
          comparisons: [], reached: begins(attempt), ways: [begins(n.block)], unwritten: true,
        })
      }
      ts.forEachChild(n, visit)
    }
    ts.forEachChild(fn, visit)
    return found
  }

  /**
   * A command made by a cast (`text as Command<"read">`, or a type that holds one) anywhere in the project's code, but in
   * the module that declares the property that marks it: a text would otherwise pass for a read it is not.
   */
  function forgedCommandsIn(program: ts.Program, root: string): string[] {
    const checker = program.getTypeChecker()
    const found: string[] = []
    /** The files that declare the mark a type carries, itself or in what it holds (its members, what its functions give). */
    const markedIn = (t: ts.Type, at: ts.Node, depth: number = deps.commandDepth, seen: Set<ts.Type> = new Set()): ts.SourceFile[] => {
      if (seen.has(t) || depth <= deps.counts.zero) return []
      seen.add(t)
      const deeper = deps.counts.previous(depth)
      const parts = t.isUnionOrIntersection() ? t.types : [t]
      return parts.flatMap((part) => {
        const mark = checker.getPropertyOfType(part, CommandMark)
        if (mark) return (mark.declarations ?? []).map((d) => d.getSourceFile())
        if (part.flags & (ts.TypeFlags.StringLike | ts.TypeFlags.NumberLike | ts.TypeFlags.BooleanLike | ts.TypeFlags.BigIntLike | ts.TypeFlags.Any | ts.TypeFlags.Unknown | ts.TypeFlags.Void | ts.TypeFlags.Undefined | ts.TypeFlags.Null)) return []
        return [
          ...checker.getPropertiesOfType(part).flatMap((p) => markedIn(checker.getTypeOfSymbolAtLocation(p, at), at, deeper, seen)),
          ...checker.getSignaturesOfType(part, ts.SignatureKind.Call).flatMap((s) => markedIn(s.getReturnType(), at, deeper, seen)),
        ]
      })
    }
    for (const sf of program.getSourceFiles()) {
      if (sf.isDeclarationFile || program.isSourceFileDefaultLibrary(sf) || packaged(program, sf)) continue
      const visit = (n: ts.Node): void => {
        if (ts.isAsExpression(n) || ts.isTypeAssertionExpression(n)) {
          const declaredIn = markedIn(checker.getTypeFromTypeNode(n.type), n)
          if (declaredIn.some((file) => file !== sf)) {
            found.push(messages.forgedCommand(reference(relative(root, sf.fileName), lineNumber(sf.getLineAndCharacterOfPosition(n.getStart(sf)).line))))
          }
        }
        ts.forEachChild(n, visit)
      }
      visit(sf)
    }
    return found
  }

  /**
   * Code made of a text, anywhere in the project's code (its graph, its bodies, its kinds and views, its libraries): a
   * global that does it, or a member read that leads to one. Each is refused, with its place.
   */
  function textAsCodeIn(program: ts.Program, root: string): string[] {
    const checker = program.getTypeChecker()
    const names = new Set<string>(deps.textAsCode)
    const found: string[] = []
    const global = (n: ts.Identifier) => {
      const declared = checker.getSymbolAtLocation(n)?.declarations ?? []
      return declared.length && declared.every((d) => d.getSourceFile().isDeclarationFile)
    }
    for (const sf of program.getSourceFiles()) {
      if (sf.isDeclarationFile || program.isSourceFileDefaultLibrary(sf) || packaged(program, sf)) continue
      const visit = (n: ts.Node): void => {
        const member = ts.isPropertyAccessExpression(n) && names.has(n.name.text)
        const named = ts.isIdentifier(n) && names.has(n.text) && !(ts.isPropertyAccessExpression(n.parent) && n.parent.name === n) && global(n)
        if (member || named) {
          const at = member ? (n as ts.PropertyAccessExpression).name : (n as ts.Identifier)
          found.push(messages.textAsCode(at.text, reference(relative(root, sf.fileName), lineNumber(sf.getLineAndCharacterOfPosition(at.getStart(sf)).line))))
        }
        ts.forEachChild(n, visit)
      }
      visit(sf)
    }
    return found
  }

  /** The exported constants of a program's modules (the nodes, and what else a module exports), by their declaration. */
  function exportedOf(program: ts.Program, modules: { file: string; module: string }[]): Map<ts.Node, string> {
    const exported = new Map<ts.Node, string>() // declaration → module.name
    for (const { file, module: mod } of modules) {
      const sf = program.getSourceFile(file)
      if (!sf) continue
      for (const stmt of sf.statements) {
        if (!ts.isVariableStatement(stmt)) continue
        if (!stmt.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)) continue
        for (const d of stmt.declarationList.declarations) exported.set(d, qualified([mod, d.name.getText(sf)]))
      }
    }
    return exported
  }

  /**
   * The quantities a program's types name (since g80). `Quantity<typeof Time>` marks a number with the type of the node
   * Time: the quantity of a type is the exported constant whose type its mark names; that of a value, its own or that of
   * what it holds (a record's values, a list's elements).
   */
  function quantitiesOf(checker: ts.TypeChecker, exported: ReadonlyMap<ts.Node, string>) {
    // The exported constants that may be quantities (their type has units), and the node each mark names, found once.
    const candidates = [...exported].flatMap(([decl, ref]): [ts.Type, string][] => {
      const t = checker.getTypeAtLocation((decl as ts.VariableDeclaration).name)
      return checker.getPropertyOfType(t, QuantityField.units) ? [[t, ref]] : []
    })
    const named = new Map<ts.Type, string | undefined>()
    /** The node a mark names: the quantity whose type it is (or the same type, written another way). */
    const nodeOf = (t: ts.Type): string | undefined => {
      if (!named.has(t)) {
        const [, ref] = candidates.find(([n]) => n === t || (checker.isTypeAssignableTo(n, t) && checker.isTypeAssignableTo(t, n))) ?? []
        named.set(t, ref)
      }
      return named.get(t)
    }
    /** The quantity a type's mark names, for a type and each type of a union. */
    const marked = (t: ts.Type, at: ts.Node): string | undefined => {
      for (const part of t.isUnion() ? t.types : [t]) {
        const mark = checker.getPropertyOfType(part, QuantityMark)
        const q = mark && nodeOf(checker.getNonNullableType(checker.getTypeOfSymbolAtLocation(mark, at)))
        if (q) return q
      }
      return undefined
    }
    /**
     * The quantity of a value: its own, or that of what it holds, one level down: the elements of a list or a tuple (a
     * range), the values of a record. A node, a function and what they hold are not looked into.
     */
    const within = (t: ts.Type, at: ts.Node): string | undefined => {
      const own = marked(t, at)
      if (own !== undefined) return own
      const parts = t.isUnion() ? t.types : [t]
      const held = parts.flatMap((part) =>
        checker.isArrayType(part) || checker.isTupleType(part) ? checker.getTypeArguments(part as ts.TypeReference)
          : part.getCallSignatures().length ? []
            : [...checker.getIndexInfosOfType(part).map((i) => i.type), ...checker.getPropertiesOfType(part).map((p) => checker.getTypeOfSymbolAtLocation(p, at))])
      return held.map((h) => marked(h, at)).find((q) => q !== undefined)
    }
    return { marked, within }
  }

  /**
   * Two quantities that do not mix, wherever the code of a project (its graph, its bodies) puts them together: added,
   * subtracted or compared; multiplied or divided when neither is a ratio, but a quantity divided by itself (a ratio).
   */
  function mixedQuantities(program: ts.Program, modules: { file: string; module: string }[], root: string, infos: ReadonlyMap<string, StaticInfo>): string[] {
    const checker = program.getTypeChecker()
    const { marked } = quantitiesOf(checker, exportedOf(program, modules))
    const S = ts.SyntaxKind
    const together = new Set([S.PlusToken, S.MinusToken, S.PlusEqualsToken, S.MinusEqualsToken, S.LessThanToken, S.LessThanEqualsToken,
      S.GreaterThanToken, S.GreaterThanEqualsToken, S.EqualsEqualsEqualsToken, S.ExclamationEqualsEqualsToken, S.EqualsEqualsToken, S.ExclamationEqualsToken])
    const product = new Set([S.AsteriskToken, S.AsteriskEqualsToken])
    const quotient = new Set([S.SlashToken, S.SlashEqualsToken])
    const mixes = new Set([...together, ...product, ...quotient])
    const isRatio = (q: string) => {
      const written = infos.get(q)?.props[QuantityField.ratio]
      return written !== undefined && JSON.parse(written) === true
    }
    const titleOf = (q: string) => infos.get(q)?.title ?? q
    const found: string[] = []
    for (const sf of program.getSourceFiles()) {
      if (sf.isDeclarationFile || packaged(program, sf)) continue
      const visit = (n: ts.Node): void => {
        // Only an operator that puts two quantities together asks the compiler for their types (half of the binary
        // expressions are &&, ??, || or =), and the right one only once the left is a quantity.
        if (ts.isBinaryExpression(n) && mixes.has(n.operatorToken.kind)) {
          const op = n.operatorToken.kind
          const a = marked(checker.getTypeAtLocation(n.left), n.left)
          const b = a === undefined ? undefined : marked(checker.getTypeAtLocation(n.right), n.right)
          if (a !== undefined && b !== undefined) {
            const where = reference(relative(root, sf.fileName), lineNumber(sf.getLineAndCharacterOfPosition(n.getStart(sf)).line))
            if (together.has(op) && a !== b) found.push(messages.quantitiesTogether(where, n.operatorToken.getText(sf), titleOf(a), titleOf(b)))
            const neither = !isRatio(a) && !isRatio(b)
            if (product.has(op) && neither) found.push(messages.quantitiesMultiplied(where, titleOf(a), titleOf(b)))
            if (quotient.has(op) && neither && a !== b) found.push(messages.quantitiesMultiplied(where, titleOf(a), titleOf(b)))
          }
        }
        ts.forEachChild(n, visit)
      }
      visit(sf)
    }
    return found
  }

  /** What a program's modules declare: each node, its title and what it names; each module's title and what it holds besides its nodes. */
  function readProgram(program: ts.Program, modules: { file: string; module: string }[], root: string): Reading {
    const checker = program.getTypeChecker()
    const infos = new Map<string, StaticInfo>()
    const moduleTitle = new Map<string, string>()
    const rests = new Map<string, string>()

    // All the exported constants, to recognise the references between nodes, and the quantities that types name.
    const exported = exportedOf(program, modules)
    const quantities = quantitiesOf(checker, exported)

    for (const { file, module: mod } of modules) {
      const sf = program.getSourceFile(file)
      if (!sf) continue
      const title = moduleTitleOf(sf.getFullText())
      if (title) moduleTitle.set(mod, title)
      // Besides its nodes: its other statements, and the comments before each node (the imports aside).
      const nodes = new Set([...exported.keys()].map((d) => d.parent.parent))
      rests.set(relative(root, file).split(sep).join(specifiers.separator), sf.statements
        .filter((stmt) => !ts.isImportDeclaration(stmt))
        .map((stmt) => (nodes.has(stmt) ? stmt.getFullText(sf).slice(zero, stmt.getLeadingTriviaWidth(sf)) : stmt.getFullText(sf)))
        .join(empty))

      for (const [decl, ref] of exported) {
        if (decl.getSourceFile() !== sf) continue
        const vd = decl as ts.VariableDeclaration
        // The text of the declaration, without comments, with normalised spaces: this is what trame.lock freezes.
        const stmt = vd.parent.parent
        const info: StaticInfo = {
          file: relative(root, file).split(sep).join(specifiers.separator),
          line: lineNumber(sf.getLineAndCharacterOfPosition(vd.getStart(sf)).line),
          typeArgs: [],
          args: [],
          props: {},
          refs: [],
          sourceText: squeeze(stmt.getText(sf)),
        }

        // How the node is called, when it is (a rule, a function): what the compiler says of its arguments and answer.
        const called = head(checker.getSignaturesOfType(checker.getTypeAtLocation(vd.name), ts.SignatureKind.Call))
        if (called) {
          const answer = called.getReturnType()
          const params = called.getParameters().map((p) => checker.getTypeOfSymbolAtLocation(p, vd))
          info.signature = {
            params: params.map((t) => checker.typeToString(t)),
            returns: checker.typeToString(answer),
            decides: (answer.flags & ts.TypeFlags.BooleanLike) !== zero,
            shapes: { params: params.map((t) => shapeOf(checker, t, vd)), returns: shapeOf(checker, answer, vd) },
          }
        }

        const jsDoc = ts.getJSDocCommentsAndTags(vd).find(ts.isJSDoc)
        const text = optional(jsDoc && ts.getTextOfJSDocComment(jsDoc.comment))
        const lines = text.split(endOfLine).map((l) => l.trim()).filter(Boolean)
        if (lines.length) {
          info.title = take(lines, titleLines).join(joint)
          info.description = lines.slice(titleLines).join(joint) || undefined
        }

        const init = vd.initializer
        if (init && ts.isCallExpression(init)) {
          info.typeArgs = (init.typeArguments ?? []).map((t) => t.getText(sf))
          info.typeShapes = (init.typeArguments ?? []).map((t) => shapeOf(checker, checker.getTypeAtLocation(t), t))
          // The members of the type it names first: a port's contract, whose methods its consumers may call.
          const named = head(init.typeArguments ?? [])
          // A type open to any name (an index signature) names no member: nothing to limit.
          const contract = named && checker.getTypeFromTypeNode(named)
          if (contract && !checker.getIndexInfosOfType(contract).length) info.members = checker.getPropertiesOfType(contract).map((p) => p.getName())
          info.args = init.arguments.map((a) => a.getText(sf))
          const arg = head(init.arguments)
          const obj = arg && ts.isObjectLiteralExpression(arg) ? arg : undefined
          for (const p of obj?.properties ?? []) {
            if (ts.isPropertyAssignment(p)) info.props[p.name.getText(sf)] = p.initializer.getText(sf)
            else if (ts.isShorthandPropertyAssignment(p) || ts.isMethodDeclaration(p)) info.props[p.name.getText(sf)] = p.getText(sf)
            // What the property measures: the type the declaration expects of it, or else the type of what it holds.
            if (!ts.isPropertyAssignment(p)) continue
            const expected = checker.getContextualType(p.initializer)
            const q = (expected && quantities.within(expected, p)) ?? quantities.within(checker.getTypeAtLocation(p.initializer), p)
            if (q !== undefined) info.quantities = { ...info.quantities, [p.name.getText(sf)]: q }
          }

          const seen = new Set<string>()
          const visit = (n: ts.Node): void => {
            if (ts.isIdentifier(n)) {
              let sym = checker.getSymbolAtLocation(n)
              if (sym && sym.flags & ts.SymbolFlags.Alias) sym = checker.getAliasedSymbol(sym)
              const target = sym?.valueDeclaration ?? head(sym?.declarations)
              const targetRef = target && exported.get(target)
              if (targetRef && targetRef !== ref) {
                // Under which property of the object passed to the constructor is the reference?
                let prop: string | undefined
                let cur: ts.Node = n
                while (cur.parent && cur.parent !== init) {
                  if (cur.parent === obj && ts.isObjectLiteralElementLike(cur) && cur.name) {
                    prop = cur.name.getText(sf)
                    break
                  }
                  cur = cur.parent
                }
                const key = JSON.stringify([targetRef, optional(prop)])
                if (!seen.has(key)) {
                  seen.add(key)
                  info.refs.push({ target: targetRef, prop })
                }
              }
            }
            ts.forEachChild(n, visit)
          }
          visit(init)
        }
        infos.set(ref, info)
      }
    }
    return { infos, moduleTitle, rests }
  }

  return { analyze }
}

export type Api = ReturnType<typeof body>
export default body
