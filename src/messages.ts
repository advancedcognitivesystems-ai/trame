/** Trame · Messages */

import { code, plurals } from "../trame/kernel"
import { decision } from "../kinds/decision"
import { fn } from "../kinds/function"
import { catalog } from "../kinds/catalog"
import { adr } from "../kinds/adr"
import { SingleSource } from "./product"
import { Lists } from "#documents/language"

/**
 * Language
 * The language Trame speaks to people: British English. Its catalogs are written in it, and count by its rules. The
 * documents are written in the language libs/documents decides (since documents 0.6.0), with its dates and its marks:
 * the same tag. The tag is a BCP 47 language tag, as the platform's formatting reads it. Another language is another
 * value here, and its catalogs.
 */
export const Language = decision<{ tag: string }>({
  owner: "trame",
  value: { tag: "en-GB" },
  rejected: {
    "French": "the language of the first generations; the workspace and its documents moved to English",
    "Several languages at once": "nothing asks for it yet: each catalog is written in one language, and a second one would be a second set of catalogs",
  },
})

// The catalogs. Each part of the engine says what it has to say through its own catalog: the code holds no text.
// A catalog that counts receives the decided language: `plural(n, { one: "error", other: "errors" })` writes the noun that
// agrees with a count, by the rules of that language.

/**
 * Messages of the compiler
 * What the compiler, the wiring and the assembly say: diagnostics on the graph, refusals, errors.
 */
export const CompilerMessages = catalog({
  owner: "trame",
  language: Language,
  deps: { language: Language, lists: Lists },
  messages: ({ language, lists }) => {
    const plural = plurals(language.tag)
    return {
    // The structure of the graph.
    unnamedNode: (kind: string) => `${kind} without a name: export it`,
    missingEdge: (edge: string) => `The required edge "${edge}" is missing`,
    wrongEdgeTarget: (edge: string, expected: string[], actual: string) => `"${edge}" must point to ${expected.join(" or ")}, not ${actual}`,
    edgeToUnnamedNode: (edge: string) => `"${edge}" points to a node without a name`,
    parameterNotANode: (param: string) => `The parameter "${param}" does not designate a node`,
    parameterToUnnamedNode: (param: string) => `The parameter "${param}" points to a node without a name`,
    /** The label of a dependency edge. The views look for this exact label. */
    dependsOn: () => "Depends on",
    usedBy: () => "Used by",
    /** A constant that refines a constant of another node: the same value, a meaning of its own. */
    refines: () => "Refines",
    refinedBy: () => "Refined by",
    /** The label of the edge between two nodes whose claims overlap. */
    overlaps: () => "Overlaps",
    overlappedBy: () => "Overlapped by",
    hiddenDependency: (identifier: string) => `Hidden dependency: the body reads "${identifier}" without receiving it as a parameter`,
    /** A function of a kind (activeAt, claims, resolve…) threw an error. */
    hookFailed: (hook: string, error: string) => `${hook}() failed: ${error}`,
    ownerUndeclared: (owner: string) => `Owned by ${owner}, whom no actor of the graph declares: declare them (an actor, its handle ${owner}), or name an owner it declares`,
    actorsUndeclared: () => "The graph declares no actor: nobody says who its owners are, and they are not checked; declare who acts (the actors of a library, or the project's own)",
    hardeningFailed: (error: string) => `The way this project judges failed: ${error}; its problems stay as the language judges them`,
    hardeningGaveNoSeverity: (code: string, answer: string) => `The way this project judges answered "${answer}" for ${code}, which is no severity: the language's stays`,
    hardeningLowers: (code: string, from: string, to: string) => `The way this project judges would lower ${code} from ${from} to ${to}: a project raises a problem, never lowers it; ${from} stays`,
    /** A record of evidence whose seal no longer matches what it says. */
    sealBroken: (source: string, at: string, by?: string) =>
      `A record of evidence (${source}, ${at}${by ? `, by ${by}` : ""}) was changed after it was recorded: its seal no longer matches, and it is not counted; record what holds again with trame ship or trame evidence`,
    claimOutsideGraph: () => "Claims a node that is not in the graph",
    wholeNodeClaim: (target: string) => `Claiming "${target}" as a whole is only possible to repeal it`,
    unknownClaimPath: (path: string, target: string) => `"${path}" does not exist on "${target}"`,
    cycleOnEdge: (edge: string) => `Cycle on the edge "${edge}"`,
    notConnectedToRoot: (roots: string[]) => `Connected to no root (${roots.map((r) => r.toLowerCase()).join(", ")})`,

    // The resolution of overlapping claims. The reasons are lowercase: they follow a colon.
    claimsOfSeveralKinds: () => "claims of different kinds",
    kindCannotResolve: (kind: string) => `the kind "${kind}" cannot settle overlapping claims`,
    decisionMissingToResolve: (missing: string) => `a decision is missing to settle them: ${missing}`,
    resolutionReadsContested: (kind: string, detail: string) => `The kind "${kind}" reads a value being resolved to settle claims (${detail})`,
    resolutionFailed: () => "the resolution failed",
    orderLawBroken: (kind: string) => `The kind "${kind}" breaks the law "The resolution does not depend on the order"`,
    resolutionDependsOnOrder: () => "the resolution depends on the order of the claims",
    givenLawBroken: (kind: string, outsider: string) => `The kind "${kind}" breaks the law "The resolution returns only what it is given" (${outsider})`,
    resolutionReturnedOutsider: () => "the resolution returned a node that claims nothing here",

    // Constants and bodies.
    constantsExpected: (field: string) => `"${field}": named constants, each with its value and its meaning`,
    constantNeedsValueAndMeaning: (name: string) => `The constant "${name}" must have a value (a text or a number) and a meaning`,
    refinementDiffers: (name: string, refined: string) => `The constant "${name}" refines ${refined}, but does not have its value`,
    constantNamedLikeDependency: (name: string) => `The constant "${name}" has the name of a dependency: the body would not know which one it receives`,
    inlineBodyIssue: (what: string) => `inline body: ${what}`,
    fileBodyIssue: (file: string, what: string) => `${file}: ${what}`,
    noDriverForLanguage: (language: string) => `No driver for the language "${language}": this body is not checked`,
    // The body's contract (P4, since g144).
    checksUnanswered: (language: string, checks: string[]) => `Its language, ${language}, leaves unanswered what every body owes: ${checks.join(", ")}`,
    answerByQueryUnkept: (check: string, captures: string[]) =>
      `Answers ${check} by a query, and none of its queries catches what that check reads (${captures.join(", ") || "nothing a query catches"})`,
    answerByAnalysisUnkept: (check: string, language: string) => `Answers ${check} by an analysis, and the engine has none of ${language} that answers it`,
    answerByToolUnkept: (check: string) => `Answers ${check} by a tool of the language, and no tool of a language runs yet`,
    dependencyNeverUsed: (name: string) => `The graph passes it "${name}", which it never uses: remove the dependency, or use it`,
    /** Branches the scenarios run one way only, or never (since g156): what the way left does is code nobody ran. */
    branchUntested: (places: { condition: string; where: string; left: string }[]) =>
      `${plural(places.length, { one: "branch", other: "branches" })} the scenarios and the rules' cases do not run each way: play the case that takes the way left: ${places.map((p) => `${p.condition} (${p.where}, ${p.left})`).join(", ")}`,
    branchNeverRun: () => "never run",
    /** Code a scenario verifies that no measure speaks of as it is (since g158): trame coverage measures it. */
    coverageAwaited: (nodes: number) =>
      `${plural(nodes, { one: "node", other: "nodes" })} of code a scenario or a rule's cases check, with branches they must run each way, and no measure of what they run that speaks of the code as it is: trame coverage measures it`,
    branchWaysLeft: (lines: number[], unwritten: boolean) =>
      [...(lines.length ? [`never the way at line ${lines.join(", ")}`] : []), ...(unwritten ? ["never the way not written"] : [])].join(", "),
    /** Branches that compare the word of a decision (since g155): strategies hidden in the body. */
    strategyHidden: (places: { condition: string; where: string }[]) =>
      `${plural(places.length, { one: "branch", other: "branches" })} on the word of a decision, a way of doing chosen inside the body: make each way a strategy of a port, which a binding chooses: ${places.map((p) => `${p.condition} (${p.where})`).join(", ")}`,
    /** Values written in a body without anything declaring them: each is an error. */
    literalsInBody: (places: { value: string; where: string }[]) =>
      `${plural(places.length, { one: "literal", other: "literals" })} in the body, to declare in the graph (a standard, a decision, a structure, a catalog): ${places.map((p) => `${p.value} (${p.where})`).join(", ")}`,
    /** A file of the language (a kind, a view) that writes literals. */
    literalsInLanguage: (file: string, places: { value: string; where: string }[]) =>
      `${plural(places.length, { one: "literal", other: "literals" })} in ${file}, a file of the language: what a kind or a view needs comes from the graph through the engine, and its words from its catalog: ${places.map((p) => `${p.value} (${p.where})`).join(", ")}`,
    /** What declares the literals of a node whose kind declares them (a message catalog). */
    literalDeclaredBy: (kind: string, title: string) => `declared by the ${kind.toLowerCase()} "${title}"`,

    // Holes: what to decide, what to settle, and what it blocks.
    decide: (title: string, field?: string, forCase?: string) =>
      `Decide "${title}"${field ? `: ${field.toLowerCase()}` : ""}${forCase ? ` for ${forCase}` : ""}`,
    settle: (target: string, paths: string[], claimants: { title: string; owner?: string }[]) =>
      `Settle "${target}": ${paths.join(", ")} claimed by ${lists.conjunction(claimants.map((c) => `"${c.title}" (${c.owner ?? "no owner"})`)).join("")}`,
    wholeNode: () => "the whole node",
    /** What an undecided value blocks: so many of a noun, as the kind names it. */
    blocks: (items: { count: number; what: { one: string; many: string }; of: string }[]) =>
      items.map((b) => `blocks ${plural(b.count, { one: b.what.one, other: b.what.many })} of "${b.of}"`).join(", "),
    concerns: (titles: string[]) => `concerns ${titles.map((t) => `"${t}"`).join(", ")}`,

    // The traversal API.
    wiringNeedsConsolidatedGraph: () => "wiring is only possible in the consolidated graph",
    planNeedsConsolidatedGraph: () => "the plan exists only in the consolidated graph",

    // Static reading.
    /** A type error, with the place it was found ("file:line"), when there is one. */
    typeError: (text: string, where?: string) => (where ? `${where}  ${text}` : text),
    /** A command made by a cast (since g84). */
    forgedCommand: (where: string) =>
      `${where}  a command made by a cast: a text would pass for what it is not; only the module that declares the command's type makes one (std's Commands)`,
    /** Code made of a text while the program runs (since g82). */
    textAsCode: (name: string, where: string) =>
      `${where}  ${name}: code made of a text escapes every check made on the code as written`,
    /** Two quantities put together where they do not add up (since g80). */
    quantitiesTogether: (where: string, operator: string, a: string, b: string) =>
      `${where}  "${a}" ${operator} "${b}": two quantities do not add up, nor compare`,
    /** Two quantities multiplied or divided, neither a ratio: what the result measures is not declared. */
    quantitiesMultiplied: (where: string, a: string, b: string) =>
      `${where}  "${a}" and "${b}" multiplied or divided: the quantity it makes is declared nowhere`,

    // The wiring.
    circularDependency: (node: string) => `Circular dependency around "${node}"`,
    bodyRefused: (node: string) => `"${node}" is not run: the check of its body failed`,
    noImplementation: (port: string, env?: string) => `No implementation of "${port}"${env ? ` for the environment "${env}"` : ""}`,
    cannotBeWired: (node: string) => `"${node}" cannot be wired: it gives nothing and has no body`,
    wiringOutsideSession: () => "Wiring is impossible outside a session",
    noDriverToRun: (language: string, node: string) => `No driver can run ${language} ("${node}")`,
    noBody: (node: string) => `"${node}" has no body`,
    wiringErrors: (errors: string[]) => errors.join("; "),

    // The assembly.
    unknownComponent: (ref: string) => `Unknown component: ${ref}`,
    unknownEnvironment: (ref: string) => `Unknown environment: ${ref}`,
    variableNeedsValue: (node: string, variable: string, from: string) =>
      `"${node}": the variable "${variable}" must receive a value, and "${from}" gives none`,
    variableWithoutValue: (node: string, variable: string, error: string) => `"${node}": the variable "${variable}" has no value (${error})`,
    amendedNotJson: (node: string) => `"${node}" is amended at this date and cannot be written as JSON: it cannot be frozen`,
    /** A body a claim redefines in force (a requirement's rule amended): a program reads bodies as declared. */
    amendedFieldNotJson: (node: string, field: string) =>
      `"${node}" is amended at this date and its field "${field}", which a rule reads, cannot be written as JSON: it cannot be frozen`,
    nothingToFreeze: (node: string, error: string) => `"${node}" has no value to freeze (${error})`,
    componentDependencyDated: (component: string, deps: string[]) =>
      `"${component}" is given ${deps.map((d) => `"${d}"`).join(", ")}, which change${deps.length > 1 ? "" : "s"} at a date: a component cannot change what it is given while it runs; assemble it again at that date`,
    datedDataRead: (day: string, nodes: string[]) =>
      `On ${day}, what a rule reads by name changes (${nodes.map((n) => `"${n}"`).join(", ")}): a program cannot change it while it runs; assemble it again at that date`,
    noDriverToAssemble: (language: string) => `No driver can assemble a component in "${language}"`,
    noDriverToProvision: (language: string) => `No driver can write the provisioning in "${language}"`,
    }
  },
})

/**
 * Messages of the drivers
 * What the drivers say about a body: hidden dependencies, access to the platform, a missing file; and the comments of the programs they write.
 */
export const DriverMessages = catalog({
  owner: "trame",
  language: Language,
  messages: () => ({
    // What a body touches, and what is missing.
    /** A body touches the platform (a module, a global) although its kind may not. */
    platformAccess: (what: string) => `Access to the platform ("${what}"): reserved for implementations; go through a port`,
    hiddenDependency: (module: string) => `Hidden dependency: the body imports "${module}"; declare it as a parameter`,
    /** What `platformAccess` names when a body loads a module whose path is computed. */
    computedImport: () => "import() of a computed path",
    bodyNotFound: (file: string) => `Body not found: ${file}`,
    noDefaultExport: () => "The file of the body must export the body by default (export default)",
    /** A program Trame wrote does not follow the grammar of its language: it is not written. */
    programNotTheLanguage: (file: string, language: string, places: string[]) => `The program ${file} does not follow the grammar of ${language}, at ${places.join(", ")}: it is not written`,
    /** The values written in a program are not those read back from it. */
    valuesDoNotComeBack: (file: string, written: string, read: string) => `The values written in ${file} do not come back when it is read: written ${written}, read ${read}`,
    /** The text of a body does not follow the grammar of its language, at these places ("line:column"). */
    notTheLanguage: (language: string, places: string[]) => `The body does not follow the grammar of ${language}, at ${places.join(", ")}`,
    moduleNotFound: (file: string) => `Module not found: ${file}`,
    undeclaredVariable: (name: string) => `The module does not declare the variable "${name}", which the graph passes to it`,
    unusedVariable: (name: string) => `The variable "${name}" of the module receives nothing from the graph`,
    // The body's contract (P4, since g144).
    parameterTypeMismatch: (name: string, type: string, value: string) => `The variable "${name}" declares ${type}, and the graph passes it ${value}`,
    parameterTypeUnread: (name: string, type: string) => `The type the variable "${name}" declares, ${type}, is not one Trame reads: what the graph passes it is not checked`,
    moduleCalledIssue: (module: string, what: string) => `In the module it calls, ${module}: ${what}`,
    textAsCode: (what: string) => `Code made of a text ("${what}"): what it runs cannot be read`,
    declarationNotFound: (title: string) => `"${title}": declaration not found`,

    // The comments of the programs they write, without the comment marker of the language.
    generatedBy: (command: string, date: string) => `Generated by \`${command}\` (graph of ${date}). Do not edit: edit the graph.`,
    componentInEnvironment: (component: string, env: string) => `Component "${component}" · environment "${env}".`,
    frozenProgram: () => "Frozen program: the build order, the implementation choices and the values of the graph are written here.",
    launcher: (program: string) =>
      `What Node.js runs: it leads the names of packages as the engine leads them (the language, each library as the project reads it), then runs ${program}.`,
    notCompiledAtStartup: (switches: string[]) =>
      `It does not compile the graph at startup. ${switches.length ? `The graph changes on ${switches.join(", ")}: the program answers each day as the graph of that day.` : "No dated change of the graph after its date reaches it."}`,
    periodsOfTheProgram: (variable: string) =>
      `The periods: each built at startup, from its first day; the day is the graph's (${variable}, or today's in UTC).`,
    whatRulesRead: (date: string) => `What the rules read, as in force on ${date}.`,
    /** Before the construction of a node: its title, its kind, and the ports that delegate to it. */
    stepComment: (title: string, kind: string, via: string[]) =>
      `"${title}" · ${kind}${via.length ? `, for ${via.map((v) => `"${v}"`).join(", ")}` : ""}`,
    /** What the program prints when it starts, before the address where it answers. */
    programStarted: (component: string, env: string) => `"${component}" · ${env} ·`,
    provisionedModule: (title: string, ref: string) => `"${title}" (${ref})`,
    provisionValues: () => "The values come from the decisions of the graph; each module is declared by an implementation.",
  }),
})

/**
 * Messages of the laws
 * What the laws of kinds and views report when one does not hold.
 */
export const LawMessages = catalog({
  owner: "trame",
  language: Language,
  messages: () => ({
    // The laws of kinds.
    lawDeclared: () => "Complete declaration",
    lawTotal: () => "Answers on any value, without crashing",
    lawOwner: () => "A blocking hole has an owner",
    lawCoded: () => "A hole says what is wrong by its code",
    lawUnknown: () => "Without evidence, the status is unknown",
    lawDeterministic: () => "Same input, same answer",
    lawOrderFree: () => "The resolution does not depend on the order",
    lawClosed: () => "The resolution returns only what it is given",

    // What breaks them: an example, lowercase.
    missingLabel: () => "missing label",
    reservedName: (name: string) => `name reserved by the API: ${name}`,
    unknownEdgeTarget: (edge: string, target: string) => `the edge "${edge}" points to an unknown kind: ${target}`,
    severalOwnerFields: () => "several owner fields",
    resolveWithoutClaims: () => "resolve() without claims()",
    /** A function of the kind (evaluate, status, resolve…) threw an error. */
    methodThrows: (method: string, error: string) => `${method}() throws "${error}"`,
    resolveReadsContested: () => "resolve() reads a value being resolved",
    orderChangesAnswer: () => "the same claims, in another order, give another answer",
    resolveReturnsNonClaimant: (ref: string) => `resolve() returns "${ref}", which claims nothing`,
    twoCallsTwoAnswers: () => "two identical calls give two answers",
    noOwner: (what: string) => `"${what}" has no owner`,
    noCode: (what: string) => `"${what}" has no code`,
    statusWithoutEvidence: (status: string) => `status() returns "${status}" although no evidence exists`,
    claimNotOnNode: () => "claims() targets something other than a node",

    /** A kind, a view or a module of the graph imports the prelude past its public API. */
    privateImport: (file: string, module: string) => `${file} imports "${module}": only the public API (trame/kernel) is allowed`,
    /** A file of the project reaches into a library by a path, instead of its name. */
    outsidePackage: (file: string, module: string, named?: string) =>
      `${file} imports "${module}", outside its package, by a path` + (named ? `: name it "${named}" (trame manifest writes where the name leads)` : `: a package uses another by its name only`),
    libraryByPath: (file: string, module: string, library: string, named: string) =>
      `${file} imports "${module}", a file of the library ${library}, by its path: name it "${named}" (trame manifest writes where the name leads)`,
  }),
})

/**
 * Messages of the views
 * What the loading of views and the compilation API say.
 */
export const ViewMessages = catalog({
  owner: "trame",
  language: Language,
  deps: { language: Language },
  messages: ({ language }) => {
    const plural = plurals(language.tag)
    return {
    /** A view declared without a name, in a report. */
    unnamedView: () => "?",
    // The laws of views.
    lawDeclared: () => "Complete declaration",
    lawTotal: () => "Answers on this graph, without crashing",
    lawDeterministic: () => "Same graph, same document",
    lawSerial: () => "Produces only the intermediate format",

    // What breaks them: an example, lowercase.
    missingNameOrLabel: () => "missing name or label",
    duplicateName: () => "two views have this name",
    nodeGroupNotPerNode: () => "a view of the node group must have one instance per node",
    appliesNotPerNode: () => "applies() only makes sense for a view with one instance per node",
    /** An instance of a view failed: its id, and why. */
    instanceFailed: (id: string, reason: string) => `${id}: ${reason}`,
    readsUndecidedValue: () => "reads an undecided value",
    unknownBlockType: (type: string) => `unknown block type: ${type}`,
    twoRunsTwoDocuments: (id: string) => `${id}: two runs, two documents`,

    // The compilation API: the cards of nodes, and the line that sums up a set.
    cannotRender: () => "Cannot render: a value is not decided.",
    constantColumn: () => "Constant",
    valueColumn: () => "Value",
    meaningColumn: () => "Meaning",
    /** The meaning of a constant that refines another one ("Texts.empty"). */
    refiningMeaning: (meaning: string, refined: string) => `${meaning} (refines ${refined})`,
    /** Where the body of a node is, when it is not in a file. */
    inlineBody: () => "inline, in the declaration",
    // The verdicts a person may give from the page (since g146), as the form says them.
    givePassed: () => "Passed",
    giveFailed: () => "Failed",
    giveApproves: () => "Approves",
    giveAsksChanges: () => "Asks for changes",
    giveAdopts: () => "Adopts the library's decisions as they say now",
    bodyLabel: () => "Body",
    provisioningLabel: () => "Provisioning",
    parametersLabel: () => "Parameters",
    ownCode: () => "its own code",
    effectsLabel: () => "Effects",
    decisionsToTake: (n: number) => `${plural(n, { one: "decision", other: "decisions" })} to take`,
    errors: (n: number) => plural(n, { one: "error", other: "errors" }),
    pointsToWatch: (n: number) => `${plural(n, { one: "point", other: "points" })} to watch`,
    nothingToReport: () => "Nothing to report",
    }
  },
})

/**
 * Messages of the outputs
 * What the machine outputs, the lock, the payload, the date bundle, the differences and the page say.
 */
export const OutputMessages = catalog({
  owner: "trame",
  language: Language,
  messages: () => ({
    /** What graph.json and snapshot.json write in place of a function. */
    functionValue: () => "(function)",
    /** A diagnostic on a node, in graph.json: its severity, then what it says. */
    diagnostic: (severity: string, what: string) => `${severity}: ${what}`,

    // trame.lock
    publishedRemoved: () => "Published element deleted: repeal it instead of removing it from the code",
    publishedChanged: (part: string) => `Its ${part} changed after publication: an amendment changes it (trame amend), not the declaration`,
    publishedCitedChanged: (part: string) => `Its ${part} changed after publication: an amendment that cites the new source changes it, not the declaration`,
    publishedStatedChanged: (part: string) => `Its ${part} changed after publication: a new node that repeals it states the new one (trame publish --migrate "why" when only its form changed)`,
    publishedOutdated: () => `Published before its parts were (g108): trame publish --migrate "why" publishes them`,

    // The date bundle.
    compilationFailed: () => "the compilation failed",
    unreadableOutput: (error: string) => `unreadable output: ${error}`,

  }),
})

/**
 * Messages of the commands
 * What the commands print: summaries, usage, refusals.
 */
export const CommandMessages = catalog({
  owner: "trame",
  language: Language,
  deps: { language: Language },
  messages: ({ language }) => {
    const plural = plurals(language.tag)
    return {
      onDay: (day: string, error: string) => `On ${day}: ${error}`,
    /** The last line of `trame build`. (`written([])` is its beginning: the scenarios look for it.) */
    written: (files: string[]) => `written: ${files.join(", ")}`,

    // The checks every command makes before it compiles.
    /** The heading of the kinds' laws (`trame test-kinds`). */
    kindLaws: (kinds: number, samples: number) => `kind laws · ${plural(kinds, { one: "kind", other: "kinds" })} · ${plural(samples, { one: "node", other: "nodes" })} drawn at random per kind`,
    /** After a kind or a view whose laws all hold. */
    lawsHold: () => "ok",
    /** A law of a kind that does not hold. */
    lawFailed: (law: string) => `✗ "${law}"`,
    /** The example that breaks a law, and how many samples break it. */
    lawCounterexample: (example: string, count: number) => `${example} (${plural(count, { one: "time", other: "times" })})`,
    /** An import that the project may not make. */
    importRefused: (problem: string) => `refused: ${problem}`,
    kindRefused: (kind: string, laws: string[]) => `kind "${kind}" refused: does not respect ${laws.map((l) => `"${l}"`).join(", ")}`,
    viewRefused: (view: string, law: string, example: string) => `view "${view}" refused: "${law}" (${example})`,
    /** What refuses the documents a command asks of the engine's API (since g132): each view that breaks a law, one per line. */
    viewsRefused: (lines: readonly string[]) => lines.join("\n"),
    /** Where to read the details of the kinds refused. */
    kindLawDetails: () => "details: npm run test-kinds",
    /** Followed by the type errors, one per line. */
    typeScriptRefuses: () => "TypeScript refuses the graph:",
    quantitiesRefuse: () => "The quantities refuse the graph: what TypeScript lets through, the units do not",
    textAsCodeRefuses: () => "Code made of a text refuses the graph: what it would do, nobody can read before it runs",
    forgedCommandsRefuse: () => "Commands made by a cast refuse the graph: what a command may do is what made it says",
    /** A project a command asked the engine to compile, refused (since g124): where, and what refuses it. */
    projectRefusedHere: (root: string, why: readonly string[]) => `the project at ${root} cannot be compiled: ${why.join("; ")}`,
    /** A directory without the configuration of a project (since g125). */
    notAProject: (file: string) => `it has no ${file}: it is no project`,
    /** A package name the project being compiled does not lead anywhere (since g125). */
    packageNotLed: (name: string) => `the project being compiled leads no package named ${name}`,

    // trame test-kinds
    importsChecked: (refused: number) => `imports · ${refused ? `${refused} refused` : "only the public API is used"}`,
    importFailed: (problem: string) => `✗ ${problem}`,
    /** The heading of the views' laws, with the date of the graph they ran on. */
    viewLaws: (views: number, date: string) => `view laws · ${plural(views, { one: "view", other: "views" })}, run twice on the graph of ${date}`,
    viewLawsFailed: (failures: { law: string; example: string }[]) => failures.map((f) => `✗ "${f.law}": ${f.example}`).join("; "),

    // trame view, and a view by its name
    unknownView: (name: string | undefined, views: string[]) => `Unknown view: ${name ?? "(none)"}. Views: ${views.join(", ")}`,
    unknownNode: (node: string | undefined) => `Unknown node: ${node ?? "(none)"}`,
    unknownModule: (module: string | undefined, modules: string[]) => `Unknown module: ${module ?? "(none)"}. Modules: ${modules.join(", ")}`,
    /** A command that is neither a command nor a view: the commands and the views that exist. */
    unknownCommandOrView: (command: string, commands: string[], own: string[], views: string[]) =>
      `Unknown command: ${command}. Commands: ${commands.join(", ")}${own.length ? `; of the project: ${own.join(", ")}` : ""}; or a view: ${views.join(", ")}`,

    // The examples of the syntax elements (E3, since g118).
    examplesMet: (count: number) => `${plural(count, { one: "syntax element", other: "syntax elements" })}: every example met`,
    exampleUnmet: (element: string, n: number, expected: string, written: string) => `${element}, example ${n}: must write ${expected}, writes ${written}`,
    examplesToAccept: (accept: string) => `If what the elements write now is wanted: trame examples ${accept}`,
    exampleNotFound: (element: string, n: number) => `${element}, example ${n}: its output was not found in its declaration, written by nothing`,
    examplesWritten: (count: number, files: string[]) => `${plural(count, { one: "output", other: "outputs" })} written again: ${files.join(", ")}. Build again`,

    // The commands of a project (E3, since g116).
    /** A command of the project named like one the engine keeps, which the engine answers first (since g119). */
    commandHiddenByEngine: (name: string) => `The engine keeps the command ${name}: this one would never run. Name it otherwise`,
    /** Two commands of the project with the same name. */
    commandTwice: (name: string, where: string[]) => `Several commands of the project are named ${name} (${where.join(", ")}): name them otherwise`,
    /** A component of commands assembled for several environments, none named. */
    commandEnvironment: (name: string, component: string, environments: string[]) =>
      `${name} runs in ${component}, which is assembled for ${environments.join(", ")}: say which with --env`,
    /** A component of commands not assembled for the environment named with --env (since g119). */
    commandNotAssembledFor: (name: string, component: string, asked: string, environments: string[]) =>
      `${name} runs in ${component}, which is assembled for ${environments.join(", ")}, not for ${asked}`,
    /** The page's program asked of the engine without a project prepared (since g139). */
    pageWithoutProject: () => "The page's program is a project's: no project is prepared to assemble it",
    /** The page's program, which no environment of the project assembles (since g139): what each refused, or which they are. */
    pageUnassembled: (component: string, environments: readonly string[]) =>
      `The page's program (${component}) is assembled in none of the project's environments (${environments.join(", ")}): take libs/documents' composition of the page in its environment of a browser (trame init writes it)`,
    /** trame init, what a project takes (since g139): the module's title, its nodes' descriptions, the decision's reasons. */
    initTakenTitle: (title: string) => `${title} · What it takes`,
    initTakenEnvironment: () => "Where the project runs what it takes from the libraries, written by trame init.",
    initTakenChoiceTitle: (compositions: readonly string[]) => `What the libraries offer, taken: ${compositions.join(", ")}`,
    initTakenChoice: (environment: string) => `Taken whole in ${environment}, written by trame init.`,
    initTakenDecision: () => "Taken from the libraries",
    initTakenDecisionDoc: () => "The commands every project runs and its page, as the libraries compose them, taken whole.",
    initTakenContext: () => "Every project runs the commands of libs/commands and shows its graph in libs/documents' page: the libraries compose what these need, with their reasons.",
    initTakenConsequences: () => "The project takes each composition whole in its environments; what a release of a library adds reaches it with the release.",
    /** A component of commands assembled for no environment. */
    commandWithoutEnvironment: (name: string, component: string) => `${name} runs in ${component}, which names no environment to be assembled for`,
    /** trame help: the commands of the engine, then those of the project, then the views. */
    helpEngine: (commands: string[]) => `Commands of the engine: ${commands.join(", ")}`,
    helpProject: (count: number) => (count ? `Commands of the project (${plural(count, { one: "command", other: "commands" })}):` : "Commands of the project: none"),
    helpProjectCommand: (name: string, title: string, component: string) => `  ${name} ${title} (${component})`,
    /** The commands of the engine the project's replace (since g119): the project's run. */
    helpReplaced: (names: string[]) => `Replaced by the project's: ${names.join(", ")}`,
    helpViews: (views: string[]) => `Views (trame <view> [node]): ${views.join(", ")}`,
    /** trame help <command> (since g135): a command of the project, what it reads on its line. */
    helpCommand: (name: string, title: string, help: string | undefined) => `trame ${name}: ${help ?? title}`,
    helpArguments: () => "Arguments, in their order:",
    /** A name padded to the column where the meanings start (since g143). */
    helpArgument: (name: string, meaning: string, optional: boolean) => `  ${name}${meaning}${optional ? " (may be left out)" : ""}`,
    helpOptions: () => "Options:",
    /** An option as it is typed: its flag, and what it takes. */
    helpFlag: (flag: string, takes: string | undefined) => `${flag}${takes ? ` <${takes}>` : ""}`,
    helpOption: (flag: string, meaning: string) => `  ${flag}${meaning}`,
    helpEveryCommand: () => "Options of every command (std's):",
    helpNoSuchCommand: (name: string) => `${name} is no command of the project: trame help lists them`,

    // The add-ons of a command the engine keeps (since g120).
    /** Several environments make different add-ons, and none was named. */
    addOnsEnvironment: (point: string, environments: string[]) =>
      `The project extends ${point} differently in ${environments.join(", ")}: say which with --env`,
    /** An add-on that answered it does not hold. */
    addOnDidNotHold: () => "it does not hold",
    /** An add-on that failed, said at the end. */
    addOnFailed: (title: string, why: string) => `  failed  ${title}: ${why}`,

    // trame assemble
    assembleUsage: (command: string) => `Usage: trame ${command} <component> --env <environment>`,
    /** Followed by the errors, one per line. */
    assemblyRefusedForErrors: (errors: number) => `Assembly refused: the graph has ${plural(errors, { one: "error", other: "errors" })}.`,
    /** Followed by the reasons, one per line. */
    assemblyRefused: () => "Assembly refused:",
    assembled: (steps: number, files: string[]) => `assembled · ${plural(steps, { one: "node", other: "nodes" })} built · written: ${files.join(", ")}`,

    // trame snapshot, trame export, trame publish
    /** trame audit: what the registry says of a package. */
    advisory: (severity: string, title: string) => `${severity}: ${title}`,
    advisories: (count: number, severity: string) => `${plural(count, { one: "vulnerability", other: "vulnerabilities" })} (${severity})`,
    noAdvisory: () => "no known vulnerability",
    latestIs: (version: string) => `latest ${version}`,
    latestHeld: (version: string, ceiling: string) => `latest ${version}, held below ${ceiling}`,
    configurationDerived: (references: number, file: string) => `${plural(references, { one: "package of Trame", other: "packages of Trame" })} placed where the graph says · written: ${file} · a fresh engine reads the graph`,
    manifestWritten: (packages: number, file: string) => `${plural(packages, { one: "package", other: "packages" })} of the graph · written: ${file}`,
    lockfileFollows: (file: string) => `the packages installed, so that ${file} says what the graph names`,
    lockfileNotWritten: (file: string) => `the installer failed: ${file} does not say what the graph names`,
    librariesNamed: (libraries: number, file: string) => `${plural(libraries, { one: "library", other: "libraries" })} named in the import map of ${file}`,
    typeScriptConfigured: (file: string) => `the options and the names of TypeScript, as the engine reads the project · written: ${file}`,
    deliveryRefusedForErrors: (errors: number) => `delivery refused: the graph holds ${plural(errors, { one: "error", other: "errors" })} (trame build lists them)`,
    noDelivery: (name: string | undefined, known: string[]) =>
      name ? `No delivery named ${name}${known.length ? `: ${known.join(", ")}` : ""}` : "The graph declares no delivery (kind delivery)",
    deliveryIncomplete: (title: string) => `"${title}" names no component, no environment, or a target trame deliver does not write`,
    delivered: (title: string, file: string, characters: number) => `delivered ${title}: ${file} (${Math.round(characters / 1024)} KiB)`,
    releaseNeedsVersion: () => "trame release <version> \"what changes\": give the version, then what changes",
    releasePublished: (version: string, at: string) => `${version} published · ${at}`,
    releaseUnsettled: (blocking: number, errors: number) => `release refused (requirement "A release is settled"): ${plural(blocking, { one: "decision to take", other: "decisions to take" })}, ${plural(errors, { one: "error", other: "errors" })}`,
    released: (version: string, dir: string, fingerprint: string, documents: number) =>
      `released ${version} in ${dir} (fingerprint ${fingerprint}), with ${plural(documents, { one: "document", other: "documents" })} · a project imports it with { "path", "version": "${version}" }`,
    upToDate: () => "up to date",
    audited: (packages: number, vulnerable: number, file: string) => `${plural(packages, { one: "package", other: "packages" })} audited, ${vulnerable} vulnerable · written: ${file}`,
    exported: (dates: number, file: string) => `export · ${plural(dates, { one: "date", other: "dates" })} · written: ${file}`,
    /** After the published declarations that changed. */
    publicationRefused: () => "publication refused: a published declaration has changed (an amendment changes a value; --migrate \"why\" publishes again a statement whose form only changed, or a declaration published before its parts were)",
    published: (declarations: number) => `published: ${plural(declarations, { one: "declaration", other: "declarations" })} frozen in trame.lock`,
    nothingToPublish: () => "nothing new to publish",
    publishedAgain: (declarations: number) => `published again: ${plural(declarations, { one: "declaration", other: "declarations" })} whose form changed, not the meaning`,

    // trame plan: what a build would change.
    planNothing: () => "nothing changes: a build would write the same graph",
    // trame amend (since g85).
    amendUsage: () => "trame amend <node> <path> <value> --why \"…\" --by <name> [--from <date>] [--until <date>] [--source \"…\"] [--dry-run] [--accept]",
    amendNoSuchNode: (ref: string) => `No node of the project is named ${ref}, or several are: give its reference, module.Name`,
    initNeedsTitle: () => `trame init "<title>" --by <owner>: the project's title, and who owns it`,
    /** trame init in a project (since g120): what it found, what it wrote, nothing when nothing lacked. */
    initRepaired: (title: string, found: string[], wrote: string[]) =>
      `${title} repaired · found: ${found.join(", ") || "nothing"} · written: ${wrote.join(", ")} · the manifest next`,
    initNothingLacked: (title: string, found: string[]) => `${title} lacks nothing · found: ${found.join(", ")} · the manifest next`,
    initModuleTitle: (title: string) => `${title} · Product`,
    initReferencesTitle: (title: string) => `${title} · Packages`,
    registryFilled: (versions: number) => `${plural(versions, { one: "version", other: "versions" })} in the registry of this machine`,
    releaseShipsFirst: (shipment: string) => `This library ships its versions through "${shipment}": say who releases (--by <name>), it is shipped first`,
    releaseKept: (version: string, shipment: string) => `${version} is not released: "${shipment}" does not hold`,
    releaseCarriesLeft: (file: string, module: string) => `release refused: ${file} imports ${module}, which the version leaves out; a project that imports the version could not load it`,
    upgraded: (name: string, from: string, to: string) => `${name}: ${from} → ${to}`,
    upgradeNothing: (references: number) => `${plural(references, { one: "package referenced", other: "packages referenced" })}, each at the newest version its origin holds`,
    initLanguage: () => "Trame",
    initLanguageDoc: () => "The language the project is written in, at the generation that started it: its owner moves it by an amendment.",
    initLibrary: (name: string) => name,
    initLibraryDoc: () => "A library the project builds on, at the version the language's home uses.",
    initGoal: (title: string) => `What ${title} is for: its owner says it here, and what serves it links to it.`,
    initOwner: (title: string) => `Who started ${title}, and owns its first nodes: an owner names someone the graph declares.`,
    initWritten: (title: string, engine: string) => `${title} started · pins ${engine} · written: trame.json, src/, the guide for agents · the manifest next`,
    amendInTheCode: (title: string, field: string) => `${field} of “${title}” changes in the code, never from here: code is built on it`,
    amendBodyInTheCode: (title: string, field: string) => `${field} of “${title}” is amended in the code: amend({ ${field}: (previous) => … }), composed with the one in force`,
    amendStated: (title: string, field: string) => `${field} of “${title}” is stated, not amended: a new node that repeals it states the new one`,
    amendCitedNeedsSource: (title: string, field: string) => `${field} of “${title}” is cited: it changes only with the source that changed it (--source)`,
    amendNotTheSame: (path: string) => `The value given for ${path} is not of the type of the one it replaces`,
    amendNoKind: () => "The project's language has no kind of amendments",
    amendWouldChange: (title: string, path: string, date: string) => `Amending ${path} of “${title}” would change, on ${date}:`,
    amendRefused: (errors: number) => `Not recorded: the amendment raises ${plural(errors, { one: "error", other: "errors" })} (--accept records it all the same, for its owner to settle)`,
    amendDryRun: () => "Nothing recorded (--dry-run)",
    amendWritten: (name: string, file: string) => `recorded: ${name}, in ${file}`,
    amendAwaitsApproval: (owner: string) => `It awaits the approval of ${owner}, who answers for the node it amends`,
    evidenceNeedsBy: () => "trame ship and trame evidence attribute what they record: give --by <name>",
    noShipment: (name: string | undefined, known: string[]) =>
      name ? `No shipment named ${name}${known.length ? `: ${known.join(", ")}` : ""}` : `trame ship <shipment> --by <name>${known.length ? `: ${known.join(", ")}` : " (the graph declares no shipment)"}`,
    foundationsBroken: (problems: number) =>
      `shipment refused: the foundations do not hold, ${plural(problems, { one: "problem", other: "problems" })} (a literal in a body, a value nobody decided, an error of the graph: trame build lists them)`,
    gapBlocks: (what: string, obligation: string) => `  ${what} ships, and nothing proves it (${obligation}: a gap that blocks)`,
    shipmentWithoutEnvironment: (shipment: string) => `"${shipment}" runs programs of the SDLC but names no environment to assemble them for (its edge environment)`,
    programFailed: (title: string, code: number) => `${title} failed (exit status ${code}): nothing shipped`,
    writerRunsNothing: (title: string) => `${title} is written by a writer but names no shipment to run (runs)`,
    /** A file a writer wrote that does not follow the grammar of its language (since g145). */
    writtenNotInItsLanguage: (title: string, language: string, places: string[]) => `${title} is not written in ${language}: it does not follow the grammar at ${places.join(", ")}`,
    artifactWithoutPath: (title: string) => `${title} says nowhere where it lives: give its path`,
    artifactMissing: (title: string, path: string) => `${title}: ${path} is not there once produced`,
    artifactBuilt: (title: string, path: string, fingerprint: string) => `built ${title}: ${path} (${fingerprint.slice(0, 12)})`,
    artifactPromoted: (title: string, path: string, fingerprint: string, before: string[]) =>
      `promoted ${title}: ${path} (${fingerprint.slice(0, 12)}), the file ${before.join(", ")} shipped first`,
    promotedChanged: (title: string, path: string, before: string[]) =>
      `${title}: ${path} is not the file last built, which ${before.join(", ")} must ship first: ship it again, then this one`,
    checkRan: (title: string, passed: boolean) => `${passed ? "passed" : "FAILED"}: ${title}`,
    unsealed: (node: string, by: string) => `No way of sealing seals the record on ${node} for ${by}: nothing is recorded`,
    broughtSealBroken: (node: string, at: string) => `A record brought back on ${node}, of ${at}, does not match its seal: nothing is brought back`,
    broughtDossierMisnamed: (path: string) => `A dossier brought back is not where dossiers are (${path}): nothing is brought back`,
    evidenceRecorded: (count: number, file: string) => `${plural(count, { one: "piece of evidence", other: "pieces of evidence" })} recorded in ${file}`,
    shipmentKept: (title: string) => `"${title}" does not ship (requirement "Ship only what holds"):`,
    obligationMissing: (title: string, status: string) => `  ${title} is ${status}`,
    obligationIssue: (what: string, owner: string | undefined) => `    ${what}${owner ? ` (${owner})` : ""}`,
    shipmentWouldShip: (title: string) => `"${title}" holds: it would ship (--dry-run: nothing deployed)`,
    deploymentFailed: (title: string, code: number) => `${title} failed (exit status ${code}): the shipment stops there`,
    deployed: (title: string) => `deployed: ${title}`,
    shipped: (title: string, target: string, dossier: string) => `shipped ${title} (${target}) · dossier: ${dossier}`,
    /** A measure asked by someone the graph does not declare (since g158). */
    measureByUndeclared: (by: string) => `${by} is no actor the graph declares: a measure is recorded as the evidence of whoever asks it`,
    evidenceUsage: (passed: string, failed: string, adopted: string) =>
      `trame evidence <node> ${passed}|${failed}|${adopted} --by <name> [--subject <row>] [--language <tag>] [--note "…"] [--url <where>]`,
    /** An adoption given on what adopts nothing (since g141). */
    adoptsNothing: (title: string) => `${title} adopts no decision of a library: there is nothing to adopt`,
    /** An adoption given by someone who does not own the decision that adopts (since g141). */
    notTheOwner: (by: string, title: string, owner: string | undefined) => `${by} does not own ${title}: its owner${owner === undefined ? "" : ` ${owner}`} adopts what it adopts, for itself`,
    noNodeNamed: (name: string | undefined) => (name ? `No node named ${name}` : "trame evidence <node>: name the node"),
    notOfTheRole: (by: string, role: string, people: string[]) => `${by} is not of the role ${role}${people.length ? ` (${people.join(", ")})` : ""}`,
    ownWork: (by: string, role: string) => `${by} wrote it: the role ${role} does not review its own work`,
    notDelegated: (agent: string, person: string, role: string) => `${agent} does not act for ${person} in the role ${role}: no delegation of the role lets it`,
    delegationOver: (agent: string, person: string, role: string) => `${agent} acted for ${person} in the role ${role} until a day now past: the delegation is over`,
    noRowNamed: (dataset: string, row: string | undefined, language: string | undefined) =>
      `${dataset} has no ${row ? `row ${row}` : "row"}${language ? ` in ${language}` : ""} to review`,
    checkNotBuilt: (title: string) => `${title} checks an artefact not built yet: trame ship builds it`,
    /** trame install (since g174): a directory whose packages are installed from its lockfile, or all already are. */
    installing: (dir: string) => `trame: installing in ${dir} the packages its lockfile names`,
    installedAlready: () => "The packages the project reads are installed",
    installFailed: (dir: string) => `The packages of ${dir} could not be installed`,
    doctorAnswers: (what: string) => `  ok      ${what}`,
    doctorFails: (what: string) => `  failed  ${what}`,
    /** A question that broke, with what went wrong (since g122). */
    doctorWhy: (what: string, why: string) => `${what}: ${why}`,
    doctorClock: () => "the clock gives the day",
    doctorFiles: () => "a file written is read back",
    doctorTrees: () => "a directory copied is the same as the original",
    doctorPrograms: () => "a program runs with the engine's loader, and prints what it says",
    doctorServer: () => "a server listens on a port the system gives",
    doctorTimer: () => "the time passes",
    doctorRegistry: () => "the registry answers about the packages",
    doctorInstalls: () => "the installer installs what a manifest names and writes its lockfile",
    doctorRuns: () => "a run is kept, and given back until a file it read changes",
    doctorSummary: (answered: number, asked: number) => `doctor · ${answered} of ${asked} answered`,
    deploymentNeedsUrl: (title: string) => `where was ${title} deployed? give --url <where>`,
    }
  },
})

/**
 * Words of the kinds
 * What the kinds say: their labels, the labels of their fields and edges, what their holes say, what they render. The
 * kinds are files of the language, outside the graph: their words are a catalog all the same, which they call; a kind
 * writes no text of its own.
 */
export const KindWords = catalog({
  owner: "trame",
  language: Language,
  messages: code.file<typeof import("../kinds/words").default>("../kinds/words.ts"),
})

/**
 * Words of the views
 * What the views say: their titles, their introductions, their headings, what they say of the graph.
 */
export const ViewWords = catalog({
  owner: "trame",
  language: Language,
  messages: code.file<typeof import("../views/words").default>("../views/words.ts"),
})

/**
 * Words of Trame's views
 * What the views of Trame's own graph say: the catalogue of literals, the versions of the engine.
 */
export const EngineViewWords = catalog({
  owner: "trame",
  language: Language,
  messages: code.file<typeof import("../engine-views/words").default>("../engine-views/words.ts"),
})

/**
 * Messages of the platform
 * What the implementations of the ports say (the command line, the terminal, the processes).
 */
export const PlatformMessages = catalog({
  owner: "trame",
  language: Language,
  messages: () => ({
    /** No command has this name, and there is no "*" command to take it. */
    unknownCommand: (name: string) => `Unknown command: ${name}`,
    /** A promise was rejected and nothing waited for it: the engine says so and carries on. */
    unhandledRejection: (reason: string) => `warning: a promise was rejected without being awaited (${reason})`,
    /** In test, a program was started, and the scenario had not said what it answers. */
    noAnswerInTest: (program: string) => `In test, ${program} was started, and the scenario did not say what it answers`,
    /** In test, a file was read that neither the memory nor the disk holds. */
    noSuchFileInMemory: (path: string) => `No such file, in memory or on the disk: ${path}`,
    /** In test, a page was asked of a server that was never started. */
    /** In test, the engine asked to exit (a refusal, most often): the scenario fails with this message. */
    engineExited: (code: number, lastLines: string[]) => `the engine exited with code ${code}: ${lastLines.join(" | ")}`,
    /** A text was to be read with a grammar that was not loaded first. */
    grammarNotLoaded: (module: string) => `The grammar ${module} is not loaded: load it before reading`,
    /** tree-sitter gave no tree for a text (it was stopped, or its grammar is not one). */
    notParsed: (module: string) => `tree-sitter gave no tree with the grammar ${module}`,
  }),
})

/**
 * Messages of the scenarios
 * The names of the checks that the engine's scenarios make.
 */
export const ScenarioMessages = catalog({
  owner: "trame",
  language: Language,
  deps: { language: Language },
  messages: ({ language }) => {
    const plural = plurals(language.tag)
    return {
    typeScriptAcceptsTheExample: () => "TypeScript accepts the example",
    typesCheckedAlike: () => "TypeScript 7 finds the error of a file as TypeScript 6 finds it: the same words, the same file, the same line",
    missingFileSaid: () => "A file that is not there is an error with no line, for TypeScript 7 as for TypeScript 6",
    exampleNodes: (nodes: number, scenarios: number) => `The example has ${plural(nodes, { one: "node", other: "nodes" })}, ${plural(scenarios, { one: "scenario", other: "scenarios" })} among them`,
    noErrorInTheExample: () => "No error in the example",
    exampleScenariosHold: () => "The scenarios of the example hold",
    hiddenStrategyRefused: (condition: string) => `"${condition}" compares the word of a setting: a strategy hidden in the body, refused as an error`,
    decidedLimitIsARule: (condition: string) => `"${condition}" holds a decided limit against what the body receives: a rule, a threshold, catalogued`,
    exampleBranchesOnData: (node: string) => `${node} branches on the product's data: what a port answers for the request it receives`,
    noStrategyHiddenInTheExample: () => "No strategy is hidden in the example's code",
    v8CountsEachWay: (file: string) => `V8 counts the branch of ${file} reached twice, and each of its ways once`,
    ruleRunOneWay: (condition: string) => `"${condition}", reached three times and true each time, runs one way only: the scenarios are warned of the way left`,
    amendedRuleRuns: (rule: string, day: string) =>
      `On ${day}, "${rule}" is called as its amendment in force makes it, and its criteria hold`,
    guardsBuilt: (entry: string) => `“${entry}”'s guards are written before its body, each rule by its reference and its effect in their order, and the program builds each rule for it`,
    admissionWritten: (entry: string) => `“${entry}”, whose audience carries a person, is written into its program with what its audience asks, before its body`,
    amendedBodyAssembled: (component: string, environment: string) =>
      `Assembled for ${environment} that day, ${component} composes the rule with its amendment`,
    kindsRespectTheirLaws: (passed: number, total: number) => `${passed} kinds out of ${total} respect all their laws`,
    machineOutputsAsBefore: () => "graph.json and snapshot.json are written as the engine in place wrote them",
    cycleFoundOnce: () => "A cycle is found once, where the search closes it",
    judgedHarder: () => "A way of judging raises a problem, never lowers it: the raised keeps the language's severity, the lowered is said",
    misjudgedSaid: () => "A way of judging that answers no severity, or that fails, is said, and the problems stay as the language judged them",
    sameSeedSameDraws: () => "The same seed draws the same numbers",
    otherSeedOtherDraws: () => "Another seed draws others",
    integersWithinBounds: (lo: number, hi: number) => `An integer drawn between ${lo} and ${hi} stays between them`,
    fingerprintIgnoresOrder: () => "A value has the same fingerprint whatever the order of its keys",
    fingerprintSeesChange: () => "A value changed has another fingerprint",
    referenceRead: (ref: string) => `${ref} gives its module and its identifier`,
    pathsLeftOut: (paths: string[]) => `A value without ${paths.join(" and ")} keeps the rest, an element of a list gone through`,
    libraryModuleRead: (module: string) => `${module} gives its library and its own name`,
    placeWritten: (place: string) => `A line of the TypeScript API is written ${place}`,
    dayWritten: (written: string) => `A day is written ${written}, short and as its month`,
    listJoined: (list: string) => `Items are joined as "${list}"`,
    durationsWritten: () => "A duration is written in the largest unit it is a whole number of",
    ratioWritten: (ratio: string) => `A ratio is written ${ratio}`,
    hiddenCharacterShown: () => "A character nobody sees is shown escaped; a plain text as it is",
    marksOfTheLanguage: (tag: string) => `The marks between parts are those of ${tag}`,
    versionsOrdered: (older: string, newer: string) => `${older} comes before ${newer}`,
    breakingReleasesCounted: () => "The releases that break are counted by major version, by minor version before 1.0",
    literalsFound: (count: number) => `The reader finds the ${plural(count, { one: "literal", other: "literals" })} of a body, with their roles`,
    hiddenDependencyRefused: (module: string) => `A body that imports ${module} is refused: a hidden dependency`,
    globalRefusedUnlessAmbient: (global: string) => `A body that reaches the platform through ${global} is refused, unless its kind may touch it`,
    silentBodyRefused: () => "A file body that exports nothing is refused",
    brokenBodyRefused: () => "A text that does not follow the grammar is refused, with its places",
    resourcesAsked: () => "What a Terraform module asks for may do what the table of Terraform's resources says; a type it does not describe, nothing known",
    typesHeld: () => "The values the graph passes a module's variables have the types the variables declare",
    typeRefused: (name: string) => `A value that has not the type ${name} declares is refused`,
    typeUnread: (name: string) => `A type Trame does not read, ${name}'s, is said rather than passed over`,
    adoptionByAnotherRefused: (who: string) => `${who}, who does not own the decision, cannot adopt for it: refused, nothing recorded`,
    measureAwaited: () => "Before any measure, a build says once to each owner that code a scenario verifies awaits a measure of what the scenarios run",
    measureGivesEachNode: () => "The engine's measure prints, as JSON, what the scenarios ran of each node of the example's code a scenario verifies, with the fingerprint it holds for",
    measureByUndeclaredRefused: (by: string) => `A measure recorded as the evidence of ${by}, whom the example does not declare, is refused`,
    measureRecordedAndRead: (by: string) => `A measure recorded is ${by}'s evidence, sealed; the next build reads from it how the scenarios ran each branch, and awaits none`,
    measureInAFreshProcess: () => "The API's measure starts the engine again with its command measure and gives what it prints; a process that fails gives why",
    adoptionRecorded: (who: string) => `${who} adopts what his decision adopts: the evidence is his, tied to what it adopts as it is, sealed`,
    viewByItsName: (view: string) => `trame ${view}, named like no command of the project, prints the view`,
    versionShippedFirst: () => "The library's version is shipped through its graph before it is frozen: its dossier is written",
    packagesUpgraded: () => "A reference behind the newest version is written again and the manifest runs; at the newest, nothing is written",
    programWritten: (environment: string) => `For ${environment}, a program in TypeScript and its launcher are written, nothing to provision`,
    programSwitches: (days: readonly string[], entry: string) =>
      `The program switches on ${days.join(" and ")}: each period built at startup, "${entry}" answered by the period of the day`,
    infrastructureWritten: (environment: string) => `For ${environment}, its infrastructure is written in Terraform`,
    assemblyWithoutEnvironmentRefused: () => "Without an environment, the assembly is refused and says how to ask for it",
    everyKindHolds: (kinds: number, views: number) => `trame test-kinds says the laws of each of the ${kinds} kinds and ${views} views hold`,
    doctorAllAnswered: (answered: number) => `trame doctor asks ${answered} questions of the machine, and each is answered`,
    installedWhereTheyLie: () => "trame install, on a project just cloned, installs the packages of each directory the run plan installs, and says each",
    installedOnce: () => "Asked again, trame install installs nothing and says the packages are there",
    installsWhatItReads: () => "Trame's packages are installed with those of the projects it reads besides its libraries, as the repository's projects say: the example's",
    doctorSaysWhatFails: () => "A program that does not print what it was given fails the doctor, which says so",
    graphPagePasses: () => "A graph page that shows everything passes, and says so",
    graphPageFails: () => "A graph page whose figure is not drawn, raising an error, fails and says why",
    emptyGraphPageSaysAll: () => "A graph page that shows nothing fails, saying each part missing",
    registryKeepsWhatItHolds: () => "Published again, a version the registry holds stays as it is",
    partRemovedFromTheValue: (part: string) => `A removal takes ${part} out of the value it is in force on, the rest kept`,
    onlyChosenPartsPublished: () => "trame publish freezes the parts the project chooses, and no other: a decision's value and an actor stay free",
    repositoryReadAsLeft: () => "A repository left by hand is read: it does not hold the settings, and the parts that differ are said",
    repositorySet: () => "Setting the repository applies the settings once, and it holds them, read back",
    repositoryReadAsSet: () => "Read again, the repository set holds the settings, and says so",
    failedBuildStops: () => "trame advance stops at the first build that fails",
    inPlaceBuildsFirst: () => "The generation in place builds first",
    advanceAccepted: (last: string[]) => `The candidate is accepted (${last.join(" | ")})`,
    candidateFrozen: () => "With --promote, it is frozen as the next generation, its origin written, the pin moved",
    eachFailedRunStops: (runs: number) => `Each of the ${runs} runs of an engine that fails stops the advance there, the last it starts`,
    lastGenerationWithoutPin: () => "Without a pin, the last generation builds first, the libraries imported as they are first of all",
    refusedWithItsDifferences: (last: string[]) => `A candidate that builds differently and breaks a law is refused, the differences written (${last.join(" | ")})`,
    acceptedWithoutPromoting: () => "Accepted with --accept and without --promote, it freezes nothing",
    amendmentRefusedByACriterion: () => "An amendment that makes a criterion fail is not recorded",
    amendmentOfCodeRefused: () => "A value code is built on is not amended from here",
    amendmentSaidFirst: () => "With --dry-run, what the amendment would change is said, and nothing is written",
    amendmentRecordedInPlace: (module: string) => `The amendment is recorded at the end of ${module}, with the import of amendments`,
    declarationsFrozen: (count: number) => `trame publish freezes ${plural(count, { one: "declaration", other: "declarations" })} in trame.lock`,
    nothingNewThen: () => "Published again, nothing is new",
    publishedValueRefused: (node: string) => `The value of ${node}, changed after it was published, is refused: an amendment changes it`,
    migrationKeepsAValue: () => "A migration does not publish a value again: it publishes a form",
    packagesAudited: (entries: number) => `trame audit keeps ${plural(entries, { one: "answer", other: "answers" })} of the registry as evidence, none vulnerable`,
    releaseRefusedUnsettled: () => "In the example, where a value is still to decide, a release is refused",
    versionFrozen: (version: string) => `In the library, ${version} is frozen: its graph, its code, its documents`,
    releaseRecorded: () => "Its record is written in the library's module of releases",
    importMapWritten: (specifier: string) => `trame manifest writes where ${specifier} leads`,
    linkLeadsToTheLibrary: (library: string) => `The link leads to the version of ${library} the application pins`,
    startedConfiguration: () => "trame init writes the configuration: the generation that runs, the libraries",
    agentAloneRefused: (agent: string) => `${agent}, of no role that signs it, is refused alone`,
    givenForSomeone: (agent: string, person: string) => `Given by ${agent} for ${person} under a delegation of the role: ${person}'s, ${agent} named with it, sealed with the rest`,
    delegationOverRefused: (agent: string) => `Once the delegation is over, ${agent} is refused again`,
    projectCommandRun: (name: string) => `trame ${name} runs the example's command: its component assembled, its program run in the engine's process with the rest of the line`,
    apiGivesThePrepared: () => "The engine's API gives the project as the dispatch prepared it: its root, its day, what a view receives, graph.json and the snapshot",
    apiReadsALanguage: (language: string) => `The API gives the engine's reader of languages: it loads ${language} and reads its queries`,
    apiRefusesWhatIsNoProject: (dir: string) => `Asked to compile ${dir}, which has no configuration, the API refuses: it is no project`,
    apiCompilesAProject: () => "Asked to compile the project at its day, the API gives the same graph, and no project prepared when the dispatch gave none",
    helpListsTheProject: (name: string) => `trame help lists ${name}, with the component that runs it`,
    advanceNeedsAName: () => "trame advance without a name assembles nothing and starts nothing",
    advanceAssemblesThenShips: () => "trame advance assembles the candidate and Trame's SDLC, then starts the candidate on the next generation's shipment with the rest of the line",
    ourPullRequestsSettled: () => "Trame's pull requests go into main, merged as the repository merges, by GitHub once they hold unless they change a lock of the repository's projects",
    ourHistoryLinked: () => "Trame's page links to one place, the commits of its repository's main branch that changed its documents",
    ourSiteSettled: () => "The site is made in its directory from the graph of each project GitHub's runners build, Trame's alone at its root, and from each app in its project's directory",
    ourPropagationSettled: () => "A version is carried by trame.sh with Trame's words across each project of the repository, the example at the day of the scenarios and it alone",
    outputWrittenAsText: () => "An example's output that is a text is written again as JSON, where its declaration has it, the rest as it was",
    outputWrittenAsLines: () => "An output written as lines joined keeps that form: each line on its own, at the indentation of the others",
    outputOfNoElement: () => "An element the declaration does not hold has no output written",
    examplesAllMet: () => "trame examples, in the example: every example met, nothing written",
    libraryCommandRun: (name: string) => `trame ${name} runs the library's command the example chose: its component assembled with that command alone, its program run in the engine's process with the rest of the line`,
    helpListsTheLibrary: (name: string) => `trame help lists ${name}, with the library's component that runs it`,
    hiddenCommandRefused: (name: string) => `Were ${name} a command the engine keeps, the project's would never run: an error of the graph`,
    commandBeforeView: (name: string) => `Were ${name} also the name of a view, the project's command would be asked first: only a command the engine keeps hides it`,
    /** A command of the engine the project replaces (since g119). */
    engineCommandReplaced: (name: string) => `Were ${name} also a command of the engine, the project's would run instead, the engine's not`,
    /** A command of the engine the project has none of (since g119). */
    engineCommandKept: (name: string) => `trame ${name}, which the example does not replace: the dispatch answers no status, nothing runs, and the engine's answers`,
    startedModule: () => "The first module declares the goal and whoever started the project, an actor who owns it, and names the language by its name",
    registryPublished: () => "trame registry publishes a generation it names, its language copied: the kernel is a file there",
    startedReferences: () => "Its references are package nodes of its graph: the language, at the generation that started it, and its libraries",
    startedGuide: () => "The guide for agents comes with it, and the file that points to it",
    startedManifest: () => "Then a fresh engine writes the manifest",
    addOnsInOrder: () => "The sample extension point gives what both add-ons give, the second first, as the choice orders them",
    startedAgainWritesNothing: () => "Run again, trame init finds everything it writes and writes nothing",
    repairedGuides: () => "In the example, which has its configuration and its goals, trame init writes only what it lacks: the guide for agents, the skill, the file that points to them",
    repairedTakesAlready: () => "It takes the libraries' compositions already: init writes nothing of what it takes",
    apiGivesThePayload: () => "It gives the graph as a page receives it, with its documents, and the dates a page offers it at",
    apiWatchesTheSources: () => "It watches what the build reads: the sources among them",
    pageAssembledByTheProject: () => "The example's page: its program assembled from its graph for its environment of a browser, bundled once",
    startedTakes: () => "It takes the commands every project runs and its page, each in an environment of its own, with the decision that adopts the libraries'",
    repairedTwiceWritesNothing: () => "Run a second time there, it writes nothing",
    languageNamed: (specifier: string) => `The language is named too: ${specifier} leads to the generation the application pins`,
    programRun: () => "trame run runs the program it assembled",
    statusOfTheProgram: (status: number) => `It exits with the program's status, ${status}`,
    buildByDefault: () => "Nothing typed, or an option first, is the build",
    anyWordToTheFallback: (word: string) => `"${word}" goes to the command that takes any word, with the names of the others`,
    unknownWithoutFallback: (word: string) => `Without such a command, "${word}" is refused`,
    keptRunsItself: (word: string) => `"${word}", a command the engine keeps, runs itself without asking the project, with its status or none`,
    engineRunsWhenTheProjectHasNone: (word: string) => `"${word}" asks the project first, and runs the engine's when the project answers nothing; a word nobody answers is left to the system`,
    configurationWrittenAgain: () => "A tsconfig.json and a configuration out of step with the graph are written again, then a fresh engine reads it",
    pageDelivered: (delivery: string) => `trame deliver writes the page of ${delivery}, one document`,
    runnersShipped: (shipment: string) => `${shipment}: its files written by their writers, shipped, with a dossier`,
    migrationDecided: (node: string) => `${node}: what a deployment kept migrates by its changes (a rename, a field dropped), and it holds`,
    migrationUndecided: (node: string, field: string) => `${node}: a field stored otherwise since a deployment (${field}) blocks, until its owner decides`,
    kindsCarried: (project: string, node: string) => `${project} writes ${node}, of a kind its library carries: loaded, checked, without error`,
    stageWaits: (shipment: string, before: string) => `${shipment} waits for ${before} to ship the page first`,
    stagePromotes: (shipment: string, before: string) =>
      `Once ${before} shipped the page, ${shipment} takes it as ${before} shipped it: promoted, not built again`,
    stageRefusesAnother: (shipment: string, before: string) => `${shipment} refuses a page changed since ${before} shipped it`,
    previewWouldShip: (shipment: string) => `${shipment}, in a dry run: delivered, checked by its program, it would ship; no dossier`,
    builtWithItsCode: () => "What trame ship built carries the code it was made from",
    recordsSealed: () => "Each record of evidence carries a seal that matches what it says",
    engineRecorded: () => "The generation frozen records the fingerprint of its engine, by which evidence names it",
    changedRecordRefused: () => "A record changed by hand no longer matches its seal: it is not counted, and the compiler says which",
    personGivenWhenDeclared: () => "A program is given who ships, and whom for, only by the options its line declares; one that declares none is given nothing",
    broughtBackAdded: () => "A record a run sealed elsewhere is added once, sealed as it was, with its dossier; brought back again, nothing is added",
    broughtBackHeldLeft: () => "A record the project already holds, sealed or from before seals, is left as it is: only what it does not hold must match its seal",
    broughtBackBrokenRefused: () => "A record brought back that no longer matches its seal refuses the whole",
    broughtBackMisnamedRefused: () => "A dossier brought back from deeper than where dossiers are refuses the whole",
    loadedAgainReadsTheSame: () => "Loaded again, the example reads the same: what the compiler of TypeScript read is kept",
    readApartLeadsInside: (name: string) => `Inside a project read apart, ${name} no longer leads the example's files where the example leads it`,
    readApartGivesBack: (name: string) => `Once the project read apart is left, ${name} leads the example's files as before`,
    handEvidenceRecorded: (check: string) => `trame evidence records ${check}, made by hand, attributed to whoever gives it`,
    strangerRefused: (who: string) => `${who}, who is not of the role, is refused`,
    }
  },
})

/**
 * Messages of an advance
 * What trame advance says as it goes, and what a generation says of itself.
 */
export const AdvanceMessages = catalog({
  owner: "trame",
  language: Language,
  deps: { language: Language },
  messages: ({ language }) => {
    const plural = plurals(language.tag)
    return {
    noGeneration: (dir: string) => `No generation in ${dir}: see its README`,
    inPlace: (generation: string) => `Generation in place: ${generation}`,
    referenceLibrary: (generation: string, library: string) => `1. ${generation} builds the library ${library}: the reference`,
    referenceExample: (generation: string) => `1. ${generation} builds the example: the reference`,
    referenceSelf: (generation: string) => `2. ${generation} builds Trame's graph; its scenarios run the described engine, in test, on the example`,
    assembleCandidate: (generation: string) => `3. ${generation} assembles the candidate`,
    candidateLibrary: (library: string) => `4. The candidate builds the library ${library}`,
    candidateExample: () => "4. The candidate builds the example",
    candidateSelf: () => "5. The candidate builds Trame's graph",
    candidateReassembles: () => "6. The candidate reassembles itself",
    secondSelf: () => "7. This second assembly builds Trame's graph",
    secondReassembles: () => "8. It reassembles itself",
    laws: () => "9. The laws of the kinds and of the views",
    older: () => "10. The older generations that share the language, on the example",
    olderRuns: (generation: string) => `${generation} runs`,
    olderFails: (generation: string) => `${generation} no longer runs on the language`,
    noOlder: () => "no other generation shares the language",
    noArchive: (generation: string) => `the generation in place, ${generation}, archived no language that could be given to it`,
    switched: (generation: string, archive: string) => `  ✓ ${generation} runs on its own copy of the language archived as ${archive}`,
    archived: (dir: string) => `  ✓ language archived in ${dir}`,
    pinned: (project: string, generation: string) => `  ✓ ${project} runs ${generation}`,
    releasesTitle: () => "Trame · Releases",
    releasesHeader: () => [
      "Written by trame advance at each promotion, from the releases already here and the generation it freezes: do not",
      "edit. A generation's own release is written after its graph is copied, so it is not in its own copy.",
    ].join("\n"),
    releaseTitle: (generation: number) => `Generation ${generation}`,
    libraryReleasesTitle: (project: string | undefined) => (project ? `${project} · Releases` : "Releases"),
    libraryReleasesHeader: () => [
      "Written by trame release at each version, from the releases already here and the one it freezes: do not edit. A",
      "release's own record is written after its sources are copied, so it is not in its own copy.",
    ].join("\n"),
    libraryReleaseTitle: (version: string) => `Version ${version}`,
    done: (what: string) => `  ✓ ${what}`,
    failed: (what: string) => `  ✗ ${what}`,
    noted: (what: string) => `  · ${what}`,
    scenario: (name: string, status: string) => `    ${name} ${status}`,
    asBefore: (generation: string) => `as ${generation}: identical`,
    differences: (generation: string, files: number, lines: number) => `differs from ${generation} in ${plural(files, { one: "file", other: "files" })} (${plural(lines, { one: "line", other: "lines" })})`,
    differingFile: (header: string) => `      ${header}`,
    buildFailed: (status: number) => `the build stopped (exit status ${status})`,
    assemblyFailed: (status: number) => `the assembly stopped (exit status ${status})`,
    scenarioNotHeld: () => "a scenario does not hold",
    identicalToCandidate: () => "identical to the candidate",
    differsFromCandidate: () => "differs from the candidate: the assembly changed in the graph",
    secondDiffers: () => "the second assembly writes Trame's graph differently from the candidate",
    fixedPoint: () => "identical, character for character: fixed point",
    noFixedPoint: () => "no fixed point: the second assembly writes a different program",
    law: (line: string) => `    ${line.trim()}`,
    differencesWritten: (generation: string, file: string) => `Differences with ${generation}: ${file}`,
    notAccepted: () => "Not accepted (requirement \"Accept a candidate\"): read the differences, then run again with --accept if they are wanted.",
    exists: (dir: string) => `${dir} already exists`,
    libraryOutside: (library: string, path: string) => `the library ${library} is outside Trame's repository (${path}): a generation could not keep the copy its program imports`,
    frozen: (dir: string, fingerprint: string) => `  ✓ frozen in ${dir} (fingerprint ${fingerprint})`,
    published: (at: string) => `  ✓ published in ${at}, its language copied`,
    succeeded: () => "Advance succeeded.",
    assembledBy: (generation: string, accepted: boolean, differences: string) =>
      `${generation}, by trame advance${accepted ? `, differences accepted (${differences})` : ""}`,
    origin: (generation: number, by: string, what: string, fingerprint: string, program: string, runnable: string, sources: string, prelude: string, kinds: string, manifest: string, archive: string, libraries: string[]) => [
      `# Generation ${generation}`,
      "",
      `- Assembled by: ${by}`,
      `- What changes: ${what}`,
      `- Fingerprint (program and code): \`${fingerprint}\``,
      `- Program: \`${program}\``,
      `- Graph and code of the engine: \`${sources}/\`, copied as assembled`,
      ...libraries.map((library) => `- Library: \`${library}/\`, its graph and code copied as assembled`),
      `- Shared language: \`${prelude}/\` and \`${kinds}/\` are links to those of the repository; the language is archived as \`${archive}\``,
      `- Packages: \`${manifest}\` and its lockfile, as installed when it was frozen`,
      "",
      `Run this generation: \`npx tsx ${runnable} <command>\`, from the project's directory.`,
      "",
    ].join("\n"),
    }
  },
})

/**
 * A catalog counts in its language
 * A count and its noun follow the plural rules of the language the catalog is written in, with the forms the catalog
 * writes for each category; nothing below the catalogs presumes a language.
 */
export const CountsInTheLanguage = adr({
  owner: "trame",
  context: "The catalogs counted with a helper of the prelude that took the English rule (one, otherwise the noun and an s), joined lists with an English and, and wrote dates in English when nobody said a language: a catalog in another language could not count, and the prelude, meant for every language, spoke one.",
  consequences: "A catalog that counts receives the decided language and counts by its plural rules (CLDR, through the platform's Intl), with the forms it writes for each category (one, other, and few or many where a language has them); a catalog of the language written in a file says the language it is written in; lists are joined by Lists, in the decided language; the prelude takes a language wherever it writes words, and has none of its own. The page speaks the decided language until a payload says another.",
  rejected: {
    "The English rule in the prelude": "a catalog in French or in Polish would count wrongly",
    "A plural made by adding an s": "irregular nouns, and every other language",
  },
  serves: [SingleSource],
  appliedBy: [CompilerMessages, ViewMessages, CommandMessages, ScenarioMessages, AdvanceMessages, Lists],
})

