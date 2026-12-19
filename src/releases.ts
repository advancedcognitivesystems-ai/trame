/** Trame · Releases */

// Written by trame advance at each promotion, from the releases already here and the generation it freezes: do not
// edit. A generation's own release is written after its graph is copied, so it is not in its own copy.

import { release } from "../kinds/release"
import { TrameCli } from "./architecture"

/**
 * Generation 1
 */
export const G1 = release({
  owner: "trame",
  component: TrameCli,
  version: "g1",
  date: "2026-10-17",
  what: "A node can declare its constants; its body receives them as parameters",
  fingerprint: "be0e0abd65fe24ce",
  language: "own",
})

/**
 * Generation 2
 */
export const G2 = release({
  owner: "trame",
  component: TrameCli,
  version: "g2",
  date: "2026-10-17",
  what: "The Markdown spec: 19 syntax elements; the Markdown renderer composes them; the page receives the engine's renderings",
  fingerprint: "7252e7e1678a47fa",
  language: "own",
  assembledBy: G1,
})

/**
 * Generation 3
 */
export const G3 = release({
  owner: "trame",
  component: TrameCli,
  version: "g3",
  date: "2026-10-17",
  what: "Code spans and code blocks follow CommonMark (the \"backtick string\" element)",
  fingerprint: "e731437b5da9ad5e",
  language: "own",
  differences: "ecarts.diff",
  assembledBy: G2,
})

/**
 * Generation 4
 */
export const G4 = release({
  owner: "trame",
  component: TrameCli,
  version: "g4",
  date: "2026-10-17",
  what: "A constant surrounded by spaces is shown between quotes",
  fingerprint: "5f1f31d75479e8c8",
  language: "own",
  differences: "ecarts.diff",
  assembledBy: G3,
})

/**
 * Generation 5
 */
export const G5 = release({
  owner: "trame",
  component: TrameCli,
  version: "g5",
  date: "2026-10-17",
  what: "The style of history nodes is written `stroke-dasharray:4 3`, without a space; a wanted difference on the example is declared in the graph",
  fingerprint: "bd17ecaa9fd4cdc7",
  language: "own",
  differences: "ecarts.diff",
  assembledBy: G4,
})

/**
 * Generation 6
 */
export const G6 = release({
  owner: "trame",
  component: TrameCli,
  version: "g6",
  date: "2026-10-17",
  what: "The Mermaid spec: 14 elements; the display choices as decisions; a figure renderer that composes the spec",
  fingerprint: "da2cb6aad88f9d95",
  language: "own",
  assembledBy: G5,
})

/**
 * Generation 7
 */
export const G7 = release({
  owner: "trame",
  component: TrameCli,
  version: "g7",
  date: "2026-10-18",
  what: "No literal is let through any more: 0, 1 and `\"\"` are recorded like the others; each literal carries its role",
  fingerprint: "83690982c0d0e95a",
  language: "own",
  differences: "ecarts.diff",
  assembledBy: G6,
})

/**
 * Generation 8
 */
export const G8 = release({
  owner: "trame",
  component: TrameCli,
  version: "g8",
  date: "2026-10-18",
  what: "The domain behind those values: POSIX exit status, severity order, positions, depth-first search, Trame references…",
  fingerprint: "df45bf57c8925c55",
  language: "own",
  assembledBy: G7,
})

/**
 * Generation 9
 */
export const G9 = release({
  owner: "trame",
  component: TrameCli,
  version: "g9",
  date: "2026-10-18",
  what: "The whole workspace in English; messages in catalog nodes, in the language the graph decides; assembly always frozen",
  fingerprint: "5e8f445aa20a896f",
  language: "own",
  differences: "differences.diff",
  assembledBy: G8,
})

/**
 * Generation 10
 */
export const G10 = release({
  owner: "trame",
  component: TrameCli,
  version: "g10",
  date: "2026-10-18",
  what: "The language's vocabulary values in English; the transitional aliases removed. Built as g9, character for character",
  fingerprint: "d12448c3f1e4ff27",
  language: "own",
  assembledBy: G9,
})

/**
 * Generation 11
 */
export const G11 = release({
  owner: "trame",
  component: TrameCli,
  version: "g11",
  date: "2026-10-18",
  what: "Freezing writes only plain JSON data, checked at every depth; the program's variables avoid ECMAScript's reserved words",
  fingerprint: "4b677ea8158491d1",
  language: "own",
  assembledBy: G10,
})

/**
 * Generation 12
 */
export const G12 = release({
  owner: "trame",
  component: TrameCli,
  version: "g12",
  date: "2026-10-18",
  what: "The export command is the node `Export` again: g11 assembles it as `commands_export`",
  fingerprint: "3f6083e2d55c3d8d",
  language: "own",
  assembledBy: G11,
})

/**
 * Generation 13
 */
export const G13 = release({
  owner: "trame",
  component: TrameCli,
  version: "g13",
  date: "2026-10-18",
  what: "The `structure` kind and the `algebra` module (Counts, Sequences, Texts), whose laws are played at every compilation; the engine's core writes no 0, 1 or `\"\"` any more",
  fingerprint: "83bc969f0c085070",
  language: "own",
  assembledBy: G12,
})

/**
 * Generation 14
 */
export const G14 = release({
  owner: "trame",
  component: TrameCli,
  version: "g14",
  date: "2026-10-18",
  what: "Documents as blocks: a `BlankLine` element closes each Markdown block; \"A, B and C\" comes from the language (Intl.ListFormat); the empty text shows as `\"\"` in constant tables",
  fingerprint: "513aee60abaff3ed",
  language: "own",
  differences: "differences.diff",
  assembledBy: G13,
})

/**
 * Generation 15
 */
export const G15 = release({
  owner: "trame",
  component: TrameCli,
  version: "g15",
  date: "2026-10-18",
  what: "Commands, platform and scenarios: arguments named by destructuring, options taken by position, `NodeArguments`, `Iso8601`",
  fingerprint: "c95a45534a5d0b1e",
  language: "own",
  assembledBy: G14,
})

/**
 * Generation 16
 */
export const G16 = release({
  owner: "trame",
  component: TrameCli,
  version: "g16",
  date: "2026-10-18",
  what: "The laws draw from decided ranges (`SampledValues`); Trame's bodies write no 0, 1 or `\"\"` any more",
  fingerprint: "2554e025a41c2360",
  language: "own",
  assembledBy: G15,
})

/**
 * Generation 17
 */
export const G17 = release({
  owner: "trame",
  component: TrameCli,
  version: "g17",
  date: "2026-10-18",
  what: "The lock: `trame.json` refuses 0, 1, -1 and `\"\"` in bodies unless something declares them; the assembly of a graph that writes one is refused",
  fingerprint: "0548196056128b46",
  language: "own",
  differences: "differences.diff",
  assembledBy: G16,
})

/**
 * Generation 18
 */
export const G18 = release({
  owner: "trame",
  component: TrameCli,
  version: "g18",
  date: "2026-10-19",
  what: "A constant can refine a constant of another node: its value is written once, its meaning is its own, and an edge \"Refines\" links them",
  fingerprint: "3fbfb03eed17669a",
  language: "own",
  differences: "differences.diff",
  assembledBy: G17,
})

/**
 * Generation 19
 */
export const G19 = release({
  owner: "trame",
  component: TrameCli,
  version: "g19",
  date: "2026-10-19",
  what: "The syntax layer, beside the TypeScript driver: tree-sitter behind the `SyntaxTrees` port, the `language` kind, the `syntax` and `languages` modules; `ReaderLikeBefore` finds every literal the driver finds, alike",
  fingerprint: "1eab6ff41875441e",
  language: "own",
  assembledBy: G18,
})

/**
 * Generation 20
 */
export const G20 = release({
  owner: "trame",
  component: TrameCli,
  version: "g20",
  date: "2026-10-19",
  what: "The compiler reads every body through the syntax reader (`languages.Drivers`): checks and literals come from the reading, and a literal that a type expects is a literal; the old reading code leaves the engine",
  fingerprint: "a96e5b4249e9af9b",
  language: "own",
  differences: "differences.diff",
  assembledBy: G19,
})

/**
 * Generation 21
 */
export const G21 = release({
  owner: "trame",
  component: TrameCli,
  version: "g21",
  date: "2026-10-19",
  what: "What Trame writes in TypeScript is specified: the module `typescript` holds the language node, 20 syntax elements read back as TypeScript, and the writer that composes them; an assembled program is read back before it is written, and its values must come back",
  fingerprint: "fcaaa2d5792337c4",
  language: "own",
  assembledBy: G20,
})

/**
 * Generation 22
 */
export const G22 = release({
  owner: "trame",
  component: TrameCli,
  version: "g22",
  date: "2026-10-19",
  what: "Terraform is a language node: its queries replace the HCL driver's regular expressions, its variables are checked against the provisioning dependencies; the module `terraform` specifies what Trame writes (5 syntax elements read back as Terraform) and its writer. The old drivers are gone",
  fingerprint: "cd3e2ae38cfb2714",
  language: "own",
  assembledBy: G21,
})

/**
 * Generation 23
 */
export const G23 = release({
  owner: "trame",
  component: TrameCli,
  version: "g23",
  date: "2026-10-19",
  what: "The domains of the literals, first part: the vocabularies of the intermediate format and of the graph API in the prelude, the structure `ValueTypes`, the standards of Node and POSIX (450 → 232 literals)",
  fingerprint: "c1372e9e4a3d7e33",
  language: "own",
  assembledBy: G22,
})

/**
 * Generation 24
 */
export const G24 = release({
  owner: "trame",
  component: TrameCli,
  version: "g24",
  date: "2026-10-19",
  what: "Second part: Trame's commands and configuration, the files and paths of the engine, what `trame dev` serves (232 → 166)",
  fingerprint: "37b89a4fd821f778",
  language: "own",
  assembledBy: G23,
})

/**
 * Generation 25
 */
export const G25 = release({
  owner: "trame",
  component: TrameCli,
  version: "g25",
  date: "2026-10-19",
  what: "Third part: the terminal text is a format of Trame's own, defined by a decision and written by 7 syntax elements (module `text`); the punctuation of documents; the words of values in the rendering catalog (166 → 82)",
  fingerprint: "c2617affd59db26e",
  language: "own",
  assembledBy: G24,
})

/**
 * Generation 26
 */
export const G26 = release({
  owner: "trame",
  component: TrameCli,
  version: "g26",
  date: "2026-10-19",
  what: "Fourth part: the page (module `page`: what it is made of, its shell, its theme and its document as 17 syntax elements) on the elements of HTML, ARIA, SVG and CSS (module `html`) (82 → 63)",
  fingerprint: "631d52d2a0370f2f",
  language: "own",
  assembledBy: G25,
})

/**
 * Generation 27
 */
export const G27 = release({
  owner: "trame",
  component: TrameCli,
  version: "g27",
  date: "2026-10-19",
  what: "Last part: the laws' draws, keys as JSON, the names of documents, the places of a sentence, module titles read by the TypeScript API. No literal is left to specify (63 → 0)",
  fingerprint: "f41aab14b09b9f7a",
  language: "own",
  assembledBy: G26,
})

/**
 * Generation 28
 */
export const G28 = release({
  owner: "trame",
  component: TrameCli,
  version: "g28",
  date: "2026-10-19",
  what: "The rule of the language: a literal written in a body is an error, except in a catalog; no list of refused values, no setting. The example declares its standards, messages and statements",
  fingerprint: "b3b3b169ec3b8d50",
  language: "own",
  assembledBy: G27,
})

/**
 * Generation 29
 */
export const G29 = release({
  owner: "trame",
  component: TrameCli,
  version: "g29",
  date: "2026-10-19",
  what: "The graph explains Trame: the kind `adr` (architecture decisions) and the view `adrs`; the ten principles, the five layers and the decisions taken on the way are nodes, with what applies them",
  fingerprint: "a2c2e4e00acd2eec",
  language: "own",
  assembledBy: G28,
})

/**
 * Generation 30
 */
export const G30 = release({
  owner: "trame",
  component: TrameCli,
  version: "g30",
  date: "2026-10-19",
  what: "`trame advance`, a command of the graph: the requirement \"Accept a candidate\" decides, its criteria say how; ports to run other engines and to compare trees of files",
  fingerprint: "2101e0c4e445e0bc",
  language: "own",
  assembledBy: G29,
})

/**
 * Generation 31
 */
export const G31 = release({
  owner: "trame",
  component: TrameCli,
  version: "g31",
  date: "2026-10-19",
  what: "The first generation frozen by `trame advance`; `advance.sh` only finds the last generation and runs its command",
  fingerprint: "316cc1a13acbb87f",
  language: "own",
  assembledBy: G30,
})

/**
 * Generation 32
 */
export const G32 = release({
  owner: "trame",
  component: TrameCli,
  version: "g32",
  date: "2026-10-20",
  what: "Trame reads HTML and CSS: two language nodes (`HtmlMarkup`, `CssStyleSheets`); the HTML, CSS and page elements are read in them, and the page reads back its style and itself",
  fingerprint: "8baaf8b55ca7fc40",
  language: "own",
  assembledBy: G31,
})

/**
 * Generation 33
 */
export const G33 = release({
  owner: "trame",
  component: TrameCli,
  version: "g33",
  date: "2026-10-20",
  what: "The style sheets are bodies (kind `stylesheet`, a CSS driver): `page.css` and `narrow.css` write no value, only the variables of a design scale of seven decisions, taken as it was (355 → 0); the page refuses a variable it does not write",
  fingerprint: "e37acd6e5fc36d65",
  language: "own",
  differences: "differences.diff",
  assembledBy: G32,
})

/**
 * Generation 34
 */
export const G34 = release({
  owner: "trame",
  component: TrameCli,
  version: "g34",
  date: "2026-10-21",
  what: "Technical choices: a binding chooses what answers each port in each environment, with its reasons; a function may answer a port; five design patterns are nodes that check the shape of the choices following them (see \"Technical choices and patterns\")",
  fingerprint: "d5e1dddea8128e50",
  language: "own",
  assembledBy: G33,
})

/**
 * Generation 35
 */
export const G35 = release({
  owner: "trame",
  component: TrameCli,
  version: "g35",
  date: "2026-10-21",
  what: "The example's SQL behind a dialect port: each database is chosen with its dialect (Abstract Factory), SQLite and Postgres, and the repositories write no SQL; the page explores the layers of the graph step by step instead of drawing 42,000 px of them",
  fingerprint: "a54fbdd07d1ce39c",
  language: "own",
  assembledBy: G34,
})

/**
 * Generation 36
 */
export const G36 = release({
  owner: "trame",
  component: TrameCli,
  version: "g36",
  date: "2026-10-21",
  what: "One renderer, its syntax a choice (Bridge): Markdown, terminal text and the page's HTML are realizations of a syntax port per audience, the figures a second port; the page shows the HTML the engine writes, and carries its graph compressed (24 MB → 3.7 MB) (see \"One renderer, its syntax a choice\")",
  fingerprint: "171e1bd764c72030",
  language: "own",
  assembledBy: G35,
})

/**
 * Generation 37
 */
export const G37 = release({
  owner: "trame",
  component: TrameCli,
  version: "g37",
  date: "2026-10-22",
  what: "The layers drawn as a map: a band per layer, a box per module with the share of each status, the edges gathered between boxes and lit with a box; a box opens on its nodes, a node on its neighbours",
  fingerprint: "27974ec4ee12c740",
  language: "own",
  assembledBy: G36,
})

/**
 * Generation 38
 */
export const G38 = release({
  owner: "trame",
  component: TrameCli,
  version: "g38",
  date: "2026-10-23",
  what: "Generations and their deployment in the graph: each generation is a release (kind release, module releases) that trame advance writes; a project pins the generation it runs; a generation keeps its packages; its language is archived, and an older generation that no longer runs on today's receives it",
  fingerprint: "05e29ac9dd153995",
  language: "own",
  assembledBy: G37,
})

/**
 * Generation 39
 */
export const G39 = release({
  owner: "trame",
  component: TrameCli,
  version: "g39",
  date: "2026-10-23",
  what: "The first generation deployed by trame advance: its release written in the graph by the command, its packages frozen beside it, its language archived, Trame and the example pinned to it",
  fingerprint: "6f13e4743c59aa7e",
  language: "own",
  archive: "0ff3c893800d8a56",
  assembledBy: G38,
})

/**
 * Generation 40
 */
export const G40 = release({
  owner: "trame",
  component: TrameCli,
  version: "g40",
  date: "2026-10-23",
  what: "The words in catalogs: the page's script, the kinds and the views say nothing of their own; four catalogs of the language (the page, the kinds, the views, Trame's views) hold their 530 words, and the documents are the same, character for character",
  fingerprint: "9a51bae52cc202d2",
  language: "own",
  archive: "3f6b4e20cd4d0f8f",
  assembledBy: G39,
})

/**
 * Generation 41
 */
export const G41 = release({
  owner: "trame",
  component: TrameCli,
  version: "g41",
  date: "2026-10-23",
  what: "The page's figures drawn by the engine: graphs, their legends and timelines in SVG, from the geometry of three decisions of appearance and the words of the page's catalog; the arrowheads defined once in the page; only the explorer of a large graph is drawn by the page's script",
  fingerprint: "54ebe4248c16ef91",
  language: "own",
  archive: "4d61601a906bd372",
  assembledBy: G40,
})

/**
 * Generation 42
 */
export const G42 = release({
  owner: "trame",
  component: TrameCli,
  version: "g42",
  date: "2026-10-23",
  what: "Packages and their reports in the graph: a kind package, checked against the lockfile; implementations and languages name the packages they use, and implementations take their status; trame audit asks the registry and keeps its answers as dated evidence (vulnerabilities, breaking releases behind)",
  fingerprint: "0d8da7afe804a127",
  language: "own",
  archive: "753ce4f0022a96f2",
  differences: "differences.diff",
  assembledBy: G41,
})

/**
 * Generation 43
 */
export const G43 = release({
  owner: "trame",
  component: TrameCli,
  version: "g43",
  date: "2026-10-23",
  what: "The renderings of a document are a vocabulary the page script is typed by; the laws of kinds and views are requirements with acceptance criteria, applied by the engine as oracles",
  fingerprint: "8d9641685fa6927b",
  language: "own",
  archive: "753ce4f0022a96f2",
  assembledBy: G42,
})

/**
 * Generation 44
 */
export const G44 = release({
  owner: "trame",
  component: TrameCli,
  version: "g44",
  date: "2026-10-23",
  what: "The page is a component assembled for the browser: its entry point and its explorer are bodies of the graph, its values the graph's, the browser's globals in five implementations; the literals of the language are reported",
  fingerprint: "a141a5848a796d6d",
  language: "own",
  archive: "446f44932abd9bbd",
  differences: "differences.diff",
  assembledBy: G43,
})

/**
 * Generation 45
 */
export const G45 = release({
  owner: "trame",
  component: TrameCli,
  version: "g45",
  date: "2026-10-23",
  what: "The page's program is found where the assembly writes it, named by the advancement; the releases module has a title of one line; the advance assembles and freezes both programs",
  fingerprint: "ced728c24daf9348",
  language: "own",
  archive: "446f44932abd9bbd",
  assembledBy: G44,
})

/**
 * Generation 46
 */
export const G46 = release({
  owner: "trame",
  component: TrameCli,
  version: "g46",
  date: "2026-10-23",
  what: "The graph decides the packages' versions: trame manifest writes them into package.json; TypeScript 6.0.3 and the types of Node 22 are held below their next major, with the reason; esbuild 0.28.2, tsx 4.23.15, web-tree-sitter 0.27.1, tree-sitter-css 0.25.0; no known vulnerability, nothing behind",
  fingerprint: "ff1b47202ca17d5e",
  language: "own",
  archive: "2d890e1dc7a46877",
  assembledBy: G45,
})

/**
 * Generation 47
 */
export const G47 = release({
  owner: "trame",
  component: TrameCli,
  version: "g47",
  date: "2026-10-24",
  what: "The engine gives the kinds and the views what they need from the graph (Lib: the algebraic structures, the lists of the language, punctuation, positions, references, dates, settings of the documents, draws, layout); the prelude names every kind, every view and the edges kinds share, and derives the names of fields and edges from their declarations",
  fingerprint: "b645c7b95fecea45",
  language: "own",
  archive: "1646530513154c00",
  assembledBy: G46,
})

/**
 * Generation 48
 */
export const G48 = release({
  owner: "trame",
  component: TrameCli,
  version: "g48",
  date: "2026-10-24",
  what: "The lib gives the dates as the language of the documents writes them; a literal's value reaches the views",
  fingerprint: "2e61c45d55d07fe6",
  language: "own",
  archive: "9e403b58c51e8c7d",
  assembledBy: G47,
})

/**
 * Generation 49
 */
export const G49 = release({
  owner: "trame",
  component: TrameCli,
  version: "g49",
  date: "2026-10-24",
  what: "The punctuation is the language's: its marks are in the Language decision, and Punctuation gives those of the language decided. The kinds and the views receive the language of the declarations and the order of versions (VersionOrder, which trame audit uses too); the reports of a package and how a release reaches its language are words of the prelude; a kind names what an undecided value blocks with a noun; a literal's role has a family; the catalogue leaves the separators out of the repeated values; the seed of a law's draws is declared.",
  fingerprint: "0e3a4cfb886a5acd",
  language: "own",
  archive: "07ce4a08cc2b45a0",
  assembledBy: G48,
})

/**
 * Generation 50
 */
export const G50 = release({
  owner: "trame",
  component: TrameCli,
  version: "g50",
  date: "2026-10-24",
  what: "The kinds and the views receive the graph's values: the 29 kinds, the 18 views and the 2 engine views take names from the prelude (KindName, ViewName, EdgeName, PackageReport, LanguageUse, LanguageEffect), their own fields and edges from their declarations, another kind's from it (fieldsOf, edgesOf), values, punctuation, lists, dates, positions, paths, settings, draws and versions from the lib, and their words from their catalogs: 775 literals in the language become 11. A kind names what an undecided value blocks with a noun only; the advance gives the archived language to every older generation that shares a language it cannot follow.",
  fingerprint: "0595bee532bb09c1",
  language: "own",
  archive: "0c25c647c34d39c4",
  assembledBy: G49,
})

/**
 * Generation 51
 */
export const G51 = release({
  owner: "trame",
  component: TrameCli,
  version: "g51",
  date: "2026-10-25",
  what: "Values with their units come from a node of the language (Units, UnitWords, UnitsOfMeasure, NumberDisplay); a text is shown visibly by a node (VisibleText, from the Unicode escape and the invisible characters); the percentiles an SLO may hold are a setting; the fields of a package and the edges of a release that the engine reads are words of the prelude (PackageField, ReleaseEdge); the catalogs count by the plural rules of their language and join with its lists; the page speaks the decided language until a payload says another; tree-sitter says which predicates of a query it keeps aside; a standard that is a language names its highlighting.",
  fingerprint: "5c678abe2b82acf4",
  language: "own",
  archive: "23d57e3cc11c9254",
  assembledBy: G50,
})

/**
 * Generation 52
 */
export const G52 = release({
  owner: "trame",
  component: TrameCli,
  version: "g52",
  date: "2026-10-25",
  what: "The language holds no literal: the kinds take values with their units, texts shown visibly and the percentiles of an objective from the graph, and declare under the prelude's names the fields and edges the engine reads. The prelude presumes no language: the English plural rule, joinList, formatUnit and the default language left it; dates and lists always say their language, and counts follow the plural rules of the catalog's language. The language kind reads the predicates tree-sitter keeps aside, and names the code block of its queries as their standard does.",
  fingerprint: "9f375468ee77a9d9",
  language: "own",
  archive: "4ecadc2e74354469",
  assembledBy: G51,
})

/**
 * Generation 53
 */
export const G53 = release({
  owner: "trame",
  component: TrameCli,
  version: "g53",
  date: "2026-10-25",
  what: "A literal in a kind or a view is an error: the language follows the rule of the bodies, one error per file with each place, which an assembly refuses.",
  fingerprint: "2d64787b40dd57e2",
  language: "own",
  archive: "4ecadc2e74354469",
  assembledBy: G52,
})

/**
 * Generation 54
 */
export const G54 = release({
  owner: "trame",
  component: TrameCli,
  version: "g54",
  date: "2026-10-26",
  what: "Libraries: a project imports Trame projects by name and path; their modules join its graph under the library's name, their documents, issues and lock stay their own; the index and the summary count them apart; an advance builds and keeps Trame's libraries",
  fingerprint: "56e47e707e793f47",
  language: "own",
  archive: "6939523836cb08ef",
  assembledBy: G53,
})

/**
 * Generation 55
 */
export const G55 = release({
  owner: "trame",
  component: TrameCli,
  version: "g55",
  date: "2026-10-26",
  what: "The standard library: std/, a Trame project of its own, holds the structures, the published standards and the design patterns; Trame and the example import it; standards, structures and vocabularies may serve a goal",
  fingerprint: "77532e277299fdaa",
  language: "own",
  archive: "ecda5f73f142c24f",
  assembledBy: G54,
})

/**
 * Generation 56
 */
export const G56 = release({
  owner: "trame",
  component: TrameCli,
  version: "g56",
  date: "2026-10-26",
  what: "Libraries by name and at a version: code names a library #std/…, trame manifest writes the import map (through a link when the library is outside the package), the compiler is told where each name leads; trame release freezes a library's version with its documents; a project imports a library at a version",
  fingerprint: "50d7db4258ef07d0",
  language: "own",
  archive: "c159d87e5a49cb9c",
  assembledBy: G55,
})

/**
 * Generation 57
 */
export const G57 = release({
  owner: "trame",
  component: TrameCli,
  version: "g57",
  date: "2026-10-26",
  what: "Delivery: the kind delivery names a component, its environment, a target and where it is written; trame deliver writes a page a browser opens as it is (the program bundled, the style sheets after their variables); the loading of a page and its browser realization move to the standard library",
  fingerprint: "acf2864115f42aba",
  language: "own",
  archive: "d00b74fb8945d994",
  assembledBy: G56,
})

/**
 * Generation 58
 */
export const G58 = release({
  owner: "trame",
  component: TrameCli,
  version: "g58",
  date: "2026-10-26",
  what: "Data: the kind dataset holds typed rows, the key that names them, the rules each keeps and the languages its texts are written in; a review is evidence tied to the fingerprint of what was seen, which the engine gives the kinds (lib.fingerprint)",
  fingerprint: "7a4c300ef140b947",
  language: "own",
  archive: "cce6c5d4c43d02c8",
  assembledBy: G57,
})

/**
 * Generation 59
 */
export const G59 = release({
  owner: "trame",
  component: TrameCli,
  version: "g59",
  date: "2026-10-26",
  what: "HTML and CSS standards move to the standard library; a catalog may translate another (the same messages, in another language)",
  fingerprint: "78fc84b1b3538077",
  language: "own",
  archive: "9b0ab6f71de5af6b",
  assembledBy: G58,
})

/**
 * Generation 60
 */
export const G60 = release({
  owner: "trame",
  component: TrameCli,
  version: "g60",
  date: "2026-10-26",
  what: "An issue belongs to whoever raised it: a rule of the project that judges a library's node raises the project's issue; the rule on effects knows the language's own (asynchronous)",
  fingerprint: "fb50c1bf7082eefe",
  language: "own",
  archive: "9b0ab6f71de5af6b",
  assembledBy: G59,
})

/**
 * Generation 61
 */
export const G61 = release({
  owner: "trame",
  component: TrameCli,
  version: "g61",
  date: "2026-10-26",
  what: "The graph's page names its project: Poselia graph, Standard library graph",
  fingerprint: "7925677d85e42bb0",
  language: "own",
  archive: "9b0ab6f71de5af6b",
  assembledBy: G60,
})

/**
 * Generation 62
 */
export const G62 = release({
  owner: "trame",
  component: TrameCli,
  version: "g62",
  date: "2026-10-27",
  what: "SDLC in the graph: trame ship and trame evidence, the shipment's environment, an artefact's path from its delivery",
  fingerprint: "160d8b1a169ba24e",
  language: "own",
  archive: "7f551646aaeefd4a",
  assembledBy: G61,
})

/**
 * Generation 63
 */
export const G63 = release({
  owner: "trame",
  component: TrameCli,
  version: "g63",
  date: "2026-10-27",
  what: "A shipment's pipeline computed once by the engine: trame ship runs it, the views can show it",
  fingerprint: "def179a5fef839e8",
  language: "own",
  archive: "a4237a44fc085b74",
  assembledBy: G62,
})

/**
 * Generation 64
 */
export const G64 = release({
  owner: "trame",
  component: TrameCli,
  version: "g64",
  date: "2026-10-27",
  what: "Two shipments of a day are two events: evidence replaced only for the same version, a dossier named by its fingerprint",
  fingerprint: "1e3bd4ce10b74b01",
  language: "own",
  archive: "5f58752909549014",
  assembledBy: G63,
})

/**
 * Generation 65
 */
export const G65 = release({
  owner: "trame",
  component: TrameCli,
  version: "g65",
  date: "2026-10-28",
  what: "The plan of a run elsewhere: what a runner prepares and the words that ship, computed from the graph; an artefact written by a writer of a library",
  fingerprint: "a273888e24830957",
  language: "own",
  archive: "cf4a8cc55357ac63",
  assembledBy: G64,
})

/**
 * Generation 66
 */
export const G66 = release({
  owner: "trame",
  component: TrameCli,
  version: "g66",
  date: "2026-10-28",
  what: "What a place makes available is what the graph says it publishes, never a default; the plan names what it delivers, where the evidence is, and the words that record a deployment",
  fingerprint: "19892031729e7faf",
  language: "own",
  archive: "88a097b017197d20",
  assembledBy: G65,
})

/**
 * Generation 67
 */
export const G67 = release({
  owner: "trame",
  component: TrameCli,
  version: "g67",
  date: "2026-10-28",
  what: "A program assembled is fingerprinted with everything it imports: a change in a body changes the candidate's fingerprint",
  fingerprint: "40fc2a709097506c",
  language: "own",
  archive: "88a097b017197d20",
  assembledBy: G66,
})

/**
 * Generation 68
 */
export const G68 = release({
  owner: "trame",
  component: TrameCli,
  version: "g68",
  date: "2026-10-28",
  what: "Derived obligations: a shipment follows a policy, one obligation per family (std/obligations), and derives what it must prove from what it reaches; the foundations (no literal, a sound graph) are proven by every shipment; a gap blocks or is said, as its obligation says",
  fingerprint: "53a6a93a88e4aea5",
  language: "own",
  archive: "4596818f4b19624e",
  differences: "differences.diff",
  assembledBy: G67,
})

/**
 * Generation 69
 */
export const G69 = release({
  owner: "trame",
  component: TrameCli,
  version: "g69",
  date: "2026-10-29",
  what: "What verifies code is backed by what runs it: a scenario verifies only what it wires (and what that code uses), a check what its program runs on a machine or what its artefacts carry; implementations are verified; trame doctor asks the machine; the graph page ships and is opened in Chromium; programs run with the loader resolved where the engine is installed; a failed check keeps the shipment but not the next build; the search of cycles no longer reports a vertex that only reaches a cycle; a live library's packages are the project's own",
  fingerprint: "5fd0249624d38496",
  language: "own",
  archive: "4be4b86ee3b6101e",
  assembledBy: G68,
})

/**
 * Generation 70
 */
export const G70 = release({
  owner: "trame",
  component: TrameCli,
  version: "g70",
  date: "2026-10-29",
  what: "Evidence expires with the code: the engine fingerprints the code of each node (its declaration as written, its values, the files of its bodies) and gives it to the kinds; trame ship records with each artefact built the code it was made from and with each check the code of its program; an artefact holds while that code is the code as it is, a check while its artefacts do and its program is the one that ran",
  fingerprint: "74775e272a5487e4",
  language: "own",
  archive: "f87346639e366b6d",
  differences: "differences.diff",
  assembledBy: G69,
})

/**
 * Generation 71
 */
export const G71 = release({
  owner: "trame",
  component: TrameCli,
  version: "g71",
  date: "2026-10-29",
  what: "Faster builds: the graph indexes its edges by node, so a query steps through a node's own edges (the view why, which looked for paths through every edge, took a third of a build); the reading of a program by the compiler of TypeScript and the parsing of a file by tree-sitter are kept while the process runs, given again while what they read is as it was. A build of Trame goes from about 460 to about 150 seconds",
  fingerprint: "f6194e7caed45964",
  language: "own",
  archive: "f87346639e366b6d",
  assembledBy: G70,
})

/**
 * Generation 72
 */
export const G72 = release({
  owner: "trame",
  component: TrameCli,
  version: "g72",
  date: "2026-10-29",
  what: "Evidence sealed and tied to its engine: each record of the SDLC carries a seal computed from what it says, and a record changed by hand afterwards is not counted, an error; what a program of the engine builds or checks carries the fingerprint of that engine, which a generation records beside itself (engine.json), and holds while the project pins it; a shipment assembles a program for the environment its artefact names, so the graph page carries the page's program of the engine shipped",
  fingerprint: "0daa44db2de1dd97",
  language: "own",
  archive: "cb9186370639d1c6",
  assembledBy: G71,
})

/**
 * Generation 73
 */
export const G73 = release({
  owner: "trame",
  component: TrameCli,
  version: "g73",
  date: "2026-10-29",
  what: "trame plan says what a build would change, written nowhere; the engine evidence names is the fingerprint of its code, its prelude and its kinds (g72's carried the date of its assembled programs); trame ship judges what it just built by the engine that built it; a shipment builds first the artefacts its components produce (the page's program before the page); a node's code is fingerprinted from its declared data, whatever claim a compilation earlier in the process left applied",
  fingerprint: "66deff0d30098751",
  language: "own",
  archive: "cb9186370639d1c6",
  differences: "differences.diff",
  assembledBy: G72,
})

/**
 * Generation 74
 */
export const G74 = release({
  owner: "trame",
  component: TrameCli,
  version: "g74",
  date: "2026-10-30",
  what: "A run is kept: a scenario played is given back while the code it wires and the files its project reads are as they were (in the process in the scenarios, on disk under .trame/runs on a machine, by engine); the reading of TypeScript and the syntax elements' readings are kept the same way, the kinds' laws in the process; the doctor asks that a run be kept until a file changes",
  fingerprint: "165c3268cf4619b8",
  language: "own",
  archive: "8181856b27439738",
  assembledBy: G73,
})

/**
 * Generation 75
 */
export const G75 = release({
  owner: "trame",
  component: TrameCli,
  version: "g75",
  date: "2026-10-30",
  what: "Dates are real: evidence counts from the day it was given; an export offers the last seven days of the project's history (a version released, evidence given), each with what had been proven by then and what was given that day, the documents that differ only by the date carried once; the day of the scenarios is the 30th of October; the view journal tells the project's history day by day",
  fingerprint: "f34ec41fc249cf4c",
  language: "own",
  archive: "1deebd97967ac43b",
  assembledBy: G74,
})

/**
 * Generation 76
 */
export const G76 = release({
  owner: "trame",
  component: TrameCli,
  version: "g76",
  date: "2026-10-30",
  what: "A graph compiled at a day before today judges evidence as it was given (the code and the engine of that day are not known); a day of history in an export carries its documents and figures, not the views of each node",
  fingerprint: "f1f5af94b6e4092f",
  language: "own",
  archive: "8115939989b9fc6b",
  assembledBy: G75,
})

/**
 * Generation 77
 */
export const G77 = release({
  owner: "trame",
  component: TrameCli,
  version: "g77",
  date: "2026-10-30",
  what: "A build does less: a view runs once (twice when the laws are played), one search finds a node's way to every goal, date formatters are kept, a directory listed in memory does not walk its tree, a file is hashed again only once changed; a run is told apart by the declarations of the nodes it wires as by their bodies; a day of history runs no view of a node",
  fingerprint: "18d8a17fa9d099a8",
  language: "own",
  archive: "9966fe46b969be85",
  assembledBy: G76,
})

/**
 * Generation 78
 */
export const G78 = release({
  owner: "trame",
  component: TrameCli,
  version: "g78",
  date: "2026-10-30",
  what: "The reading of a program by TypeScript is kept apart from its check: a body changed checks the program again but reads its modules again only when one of them changed; what a body says is kept for its text in its project, beyond the process",
  fingerprint: "d2b150f6bb34c5fb",
  language: "own",
  archive: "9966fe46b969be85",
  assembledBy: G77,
})

/**
 * Generation 79
 */
export const G79 = release({
  owner: "trame",
  component: TrameCli,
  version: "g79",
  date: "2026-10-31",
  what: "A requirement's rule is code: written as a body (body, since g79), it receives what it reads as parameters and is held to what holds a body. The engine wires such a rule so that the node called is the rule its dependencies make (given to kinds through their views), builds a node from its body before what its kind gives from its declaration, and refuses to freeze a body amended in force",
  fingerprint: "7ce72f994d90a87d",
  language: "own",
  archive: "49119db4a1500f21",
  differences: "differences.diff",
  assembledBy: G78,
})

/**
 * Generation 80
 */
export const G80 = release({
  owner: "trame",
  component: TrameCli,
  version: "g80",
  date: "2026-10-31",
  what: "Units are quantities of the graph: the engine reads in the types what each declared value measures (Quantity<typeof Time>), refuses code that adds, subtracts or compares two quantities, or multiplies them when neither is a ratio, and writes every value of a quantity in its units with the words of its catalog. trame publish --migrate publishes again the declarations the language changed the form of, with why",
  fingerprint: "3ba22adcd7f03bfb",
  language: "own",
  archive: "0d666b812cb782bb",
  assembledBy: G79,
})

/**
 * Generation 81
 */
export const G81 = release({
  owner: "trame",
  component: TrameCli,
  version: "g81",
  date: "2026-10-31",
  what: "A3: a rule constrains another on examples; the engine says how each rule is called, and two rules that answer the same question for the same need are warned",
  fingerprint: "30942a8095e596ce",
  language: "own",
  archive: "8be4500a4d9aadd5",
  differences: "differences.diff",
  assembledBy: G80,
})

/**
 * Generation 82
 */
export const G82 = release({
  owner: "trame",
  component: TrameCli,
  version: "g82",
  date: "2026-10-31",
  what: "A2, first half: a port's effects method by method, a body has those of the methods it calls; code made of a text refuses the build",
  fingerprint: "ae373c71659a40be",
  language: "own",
  archive: "99cd2acedf3b14ce",
  assembledBy: G81,
})

/**
 * Generation 83
 */
export const G83 = release({
  owner: "trame",
  component: TrameCli,
  version: "g83",
  date: "2026-10-31",
  what: "A2, second half: an implementation is held to what its body reaches (std's PlatformEffects, the packages' declared effects); wiring hands each node a capability limited to the methods it calls",
  fingerprint: "e5498c43cb460e7d",
  language: "own",
  archive: "d03618584d3ed6d9",
  assembledBy: G82,
})

/**
 * Generation 84
 */
export const G84 = release({
  owner: "trame",
  component: TrameCli,
  version: "g84",
  date: "2026-10-31",
  what: "A2 closed: a command another system interprets is typed by its intent (std's Command), made only by std's Commands; a cast that makes one refuses the build",
  fingerprint: "e4b1b57bad050afa",
  language: "own",
  archive: "1a1128c9e4fd6ebb",
  assembledBy: G83,
})

/**
 * Generation 85
 */
export const G85 = release({
  owner: "trame",
  component: TrameCli,
  version: "g85",
  date: "2026-10-31",
  what: "A4a: each kind says how its values change (chosen, cited, code); trame amend says what an amendment would change, then records it where amendments go (the port, in place in the sources); an amendment awaits its owner's approval",
  fingerprint: "d33961c1bb511390",
  language: "own",
  archive: "3bb158af0204c23b",
  assembledBy: G84,
})

/**
 * Generation 86
 */
export const G86 = release({
  owner: "trame",
  component: TrameCli,
  version: "g86",
  date: "2026-10-31",
  what: "A4b: every value amended from the page: in trame dev, a card's chosen and cited values carry an amend button and a form by their type; trame dev prepares the amendment as trame amend does, says what it would change, records it",
  fingerprint: "1b76dfe8c4e36cdd",
  language: "own",
  archive: "c850998afbba6ca9",
  assembledBy: G85,
})

/**
 * Generation 87
 */
export const G87 = release({
  owner: "trame",
  component: TrameCli,
  version: "g87",
  date: "2026-11-01",
  what: "E1a: the language by name: a project imports #trame/kernel and #trame/kinds/* through its import map, which leads to the generation it pins (a link under .trame/ that an advance moves with the pin); its kinds and views are the language's, from the engine that reads it; where a package comes from is std's port PackageSources, realized by local paths",
  fingerprint: "1f14126f68927aac",
  language: "own",
  archive: "c850998afbba6ca9",
  assembledBy: G86,
})

/**
 * Generation 88
 */
export const G88 = release({
  owner: "trame",
  component: TrameCli,
  version: "g88",
  date: "2026-11-01",
  what: "E1b: the compiler is led to the language's files by its names (#trame/* in TypeScript's paths, to the files where they are, never through a link); trame init starts a project: its configuration (the generation that runs, the libraries the language's home uses), its first module with its goal, the guide for agents and the skill, then its manifest",
  fingerprint: "abbc9d8c61c5829e",
  language: "own",
  archive: "c850998afbba6ca9",
  assembledBy: G87,
})

/**
 * Generation 89
 */
export const G89 = release({
  owner: "trame",
  component: TrameCli,
  version: "g89",
  date: "2026-11-01",
  what: "E1c: a relative import that leaves its package refuses the build and says the name to write (a version frozen of a library is its release's business); a library's release names the language by its name",
  fingerprint: "72ddb072c1a1b0d3",
  language: "own",
  archive: "c850998afbba6ca9",
  assembledBy: G88,
})

/**
 * Generation 90
 */
export const G90 = release({
  owner: "trame",
  component: TrameCli,
  version: "g90",
  date: "2026-11-01",
  what: "E1d: a project that installed no types is checked with those of the engine that reads it (a project outside the repository builds); std's table of the platform knows node:module's registerHooks, for the engine to lead the language's names to its own language",
  fingerprint: "196c3b0f7ac15496",
  language: "own",
  archive: "c850998afbba6ca9",
  assembledBy: G89,
})

/**
 * Generation 91
 */
export const G91 = release({
  owner: "trame",
  component: TrameCli,
  version: "g91",
  date: "2026-11-01",
  what: "E1e: the engine leads the language's names to its own language (a peer dependency); a package node says how it joins the graph, where it comes from (by its path, from the registry of this machine) and its path; trame manifest places the packages of Trame the graph references and derives trame.json from them; npm installs the packages of every library imported",
  fingerprint: "f501ff1b89e2784c",
  language: "own",
  archive: "3b7e0d08b54deb04",
  assembledBy: G90,
})

/**
 * Generation 92
 */
export const G92 = release({
  owner: "trame",
  component: TrameCli,
  version: "g92",
  date: "2026-11-01",
  what: "E1f: a version is published to the registry of this machine (a library's release; the promotion of a generation, its language copied for real); the engine leads the project's library names too, as peers; the launcher installs the packages of a published engine and runs it with its own tsx",
  fingerprint: "30caf57f98eafc15",
  language: "own",
  archive: "10418831c37c9ead",
  assembledBy: G91,
})

/**
 * Generation 93
 */
export const G93 = release({
  owner: "trame",
  component: TrameCli,
  version: "g93",
  date: "2026-11-01",
  what: "E1g: the names of a project's libraries are led to their real paths (through a link, a module would be read twice); a version published to the registry holds its manifest (ES modules); the launcher sees a published engine's missing packages as ES modules resolve them",
  fingerprint: "524fe0849917ff93",
  language: "own",
  archive: "10418831c37c9ead",
  assembledBy: G92,
})

/**
 * Generation 94
 */
export const G94 = release({
  owner: "trame",
  component: TrameCli,
  version: "g94",
  date: "2026-11-01",
  what: "E1h: trame init writes a project's references as package nodes of its graph; trame registry publishes the frozen generations (each with its language) and the releases of the home's libraries to the registry of this machine, which a clone elsewhere fills again with it",
  fingerprint: "619450edc36af16c",
  language: "own",
  archive: "10418831c37c9ead",
  assembledBy: G93,
})

/**
 * Generation 95
 */
export const G95 = release({
  owner: "trame",
  component: TrameCli,
  version: "g95",
  date: "2026-11-02",
  what: "the bundler is led by the names of packages as the engine leads Node.js: a library published once is bundled with the language and libraries of the project that delivers it",
  fingerprint: "805401dc53eb3a4a",
  language: "own",
  archive: "10418831c37c9ead",
  assembledBy: G94,
})

/**
 * Generation 96
 */
export const G96 = release({
  owner: "trame",
  component: TrameCli,
  version: "g96",
  date: "2026-11-03",
  what: "the engine no longer uses the prelude's units (a number of no quantity is written as it is) and reads the language through its real paths; a release holds no manifest; Trame on std 0.14.0",
  fingerprint: "d4c7b4274e8a52a3",
  language: "own",
  archive: "b4ae1cf9bc47d1f7",
  assembledBy: G95,
})

/**
 * Generation 97
 */
export const G97 = release({
  owner: "trame",
  component: TrameCli,
  version: "g97",
  date: "2026-11-03",
  what: "the language has one form: the prelude's units and the rule written as the function itself are gone; older generations that relied on them run on their archived language",
  fingerprint: "f75cc6f9f159b789",
  language: "own",
  archive: "f4872eb1ea3a5e35",
  assembledBy: G96,
})

/**
 * Generation 98
 */
export const G98 = release({
  owner: "trame",
  component: TrameCli,
  version: "g98",
  date: "2026-11-03",
  what: "the files that run a shipment elsewhere read a project's directories by their real paths, and prepare a package where it is installed",
  fingerprint: "39230ba992ae1fce",
  language: "own",
  archive: "f4872eb1ea3a5e35",
  assembledBy: G97,
})

/**
 * Generation 99
 */
export const G99 = release({
  owner: "trame",
  component: TrameCli,
  version: "g99",
  date: "2026-11-03",
  what: "each program assembled has a launcher, what Node.js runs: it leads the names of packages as the engine does (the language, each library as the project reads it), then runs the program; a library published once runs as a peer wherever its program runs",
  fingerprint: "0e54a0035869c5d7",
  language: "own",
  archive: "20b57a86634eb57a",
  assembledBy: G98,
})

/**
 * Generation 100
 */
export const G100 = release({
  owner: "trame",
  component: TrameCli,
  version: "g100",
  date: "2026-11-03",
  what: "C1: trame upgrade moves each package of Trame a project references to the newest version its origin holds, and a reference behind is warned; the manifest keeps the lockfile with what it names (port PackageInstalls, npm first)",
  fingerprint: "0230ee2457e71187",
  language: "own",
  archive: "edf977f48addb616",
  assembledBy: G99,
})

/**
 * Generation 101
 */
export const G101 = release({
  owner: "trame",
  component: TrameCli,
  version: "g101",
  date: "2026-11-04",
  what: "A library ships its versions through its own graph: trame release ships the version first and freezes nothing while it does not hold (C1)",
  fingerprint: "61ccef44eb3a4fe9",
  language: "own",
  archive: "9e3693eedd0bd609",
  assembledBy: G100,
})

/**
 * Generation 102
 */
export const G102 = release({
  owner: "trame",
  component: TrameCli,
  version: "g102",
  date: "2026-11-04",
  what: "Trame on std 0.16.0; the records of a library's releases are not part of what a version holds",
  fingerprint: "0331f6a9b921c466",
  language: "own",
  archive: "549bac6ef9c0c701",
  assembledBy: G101,
})

/**
 * Generation 103
 */
export const G103 = release({
  owner: "trame",
  component: TrameCli,
  version: "g103",
  date: "2026-11-08",
  what: "Stages: a shipment waits for those that precede it to ship first the same file, promoted rather than built again (C2)",
  fingerprint: "587be81cb34e0f66",
  language: "own",
  archive: "a0de014b518441e2",
  assembledBy: G102,
})

/**
 * Generation 104
 */
export const G104 = release({
  owner: "trame",
  component: TrameCli,
  version: "g104",
  date: "2026-11-09",
  what: "A library carries kinds; what a review judges of a row; a deployment keeps what an entity's description is (C3a, C3b)",
  fingerprint: "89930b21acc7f015",
  language: "own",
  archive: "9638f5eb088605da",
  assembledBy: G103,
})

/**
 * Generation 105
 */
export const G105 = release({
  owner: "trame",
  component: TrameCli,
  version: "g105",
  date: "2026-11-10",
  what: "an amended body runs amended, assembled too; only a deployment keeps a description; a version's code holds the kinds it writes",
  fingerprint: "b287b518746a2b3f",
  language: "own",
  archive: "09556b41ea46b0ac",
  assembledBy: G104,
})

/**
 * Generation 106
 */
export const G106 = release({
  owner: "trame",
  component: TrameCli,
  version: "g106",
  date: "2026-11-12",
  what: "a program switches at the dates its graph changes, each period built at startup; an amendment's end is announced",
  fingerprint: "27c84c5508a06037",
  language: "own",
  archive: "905de57a97b7019b",
  assembledBy: G105,
})

/**
 * Generation 107
 */
export const G107 = release({
  owner: "trame",
  component: TrameCli,
  version: "g107",
  date: "2026-11-18",
  what: "C6: every entry point says its audience (kind audience, edge for); the reach is derived from the trigger; an audience that does not carry the identity the data it reaches is owned by, or the system called by a person, is an error; the family Identified; a version holds only its own project's nodes",
  fingerprint: "365787978eff400e",
  language: "own",
  archive: "8a10289d172e9505",
  assembledBy: G106,
})

/**
 * Generation 108
 */
export const G108 = release({
  owner: "trame",
  component: TrameCli,
  version: "g108",
  date: "2026-11-18",
  what: "D1: a publication freezes, part by part, what the kind of each declaration says people decide (chosen, cited, stated), its code left free; a migration publishes again a form, never a value",
  fingerprint: "900fc84c2df0bdb5",
  language: "own",
  archive: "f57520d042348d7c",
  differences: "differences.diff",
  assembledBy: G107,
})

/**
 * Generation 109
 */
export const G109 = release({
  owner: "trame",
  component: TrameCli,
  version: "g109",
  date: "2026-11-19",
  what: "D1: the run plan carries the review of a branch, written in Markdown, which a place that reviews a pull request writes against the lock of the branch it merges into",
  fingerprint: "1044691fc5b09d47",
  language: "own",
  archive: "48b53a6cd95905bc",
  assembledBy: G108,
})

/**
 * Generation 110
 */
export const G110 = release({
  owner: "trame",
  component: TrameCli,
  version: "g110",
  date: "2026-11-19",
  what: "D1: the run plan says the nodes a file written comes from (the artefact, the decision of its settings, the file that declares them)",
  fingerprint: "ea7f70d71823986b",
  language: "own",
  archive: "b86153ccec9980c7",
  assembledBy: G109,
})

/**
 * Generation 111
 */
export const G111 = release({
  owner: "trame",
  component: TrameCli,
  version: "g111",
  date: "2026-11-20",
  what: "C4, the codes: every problem the language and the engine raise has its code (HoleCode, a vocabulary of the prelude), carried by the holes, the diagnostics and the issues, shown in the documents and the terminal; a law plays that every hole has one",
  fingerprint: "1d80bb2f140d4091",
  language: "own",
  archive: "7d8c76a685022809",
  differences: "differences.diff",
  assembledBy: G110,
})

/**
 * Generation 112
 */
export const G112 = release({
  owner: "trame",
  component: TrameCli,
  version: "g112",
  date: "2026-11-20",
  what: "C4, the judgment: a project judges harder than the language, never softer; the engine asks the realization of std's Hardening a binding of the project chooses where its build evaluates (JudgedHarder), keeps the harder severity with the one the language gave, and says when a way would lower one, answers no severity or fails",
  fingerprint: "46bcf9ff280e1d8a",
  language: "own",
  archive: "3dbc458ad3bb8f3f",
  assembledBy: G111,
})

/**
 * Generation 113
 */
export const G113 = release({
  owner: "trame",
  component: TrameCli,
  version: "g113",
  date: "2026-11-20",
  what: "C4, the actors: the language holds the kind actor (a person, a team, an agent, a machine; its handle, a team's members, its identities); the compiler checks each owner of the project's nodes against the actors the graph declares, a role its people; trame init declares whoever starts a project",
  fingerprint: "a60ba2b9a14b062d",
  language: "own",
  archive: "b0ead947077d2a4b",
  differences: "differences.diff",
  assembledBy: G112,
})

/**
 * Generation 114
 */
export const G114 = release({
  owner: "trame",
  component: TrameCli,
  version: "g114",
  date: "2026-11-21",
  what: "A project's own name leads to its own sources (in the engine and the manifest): a library it imports may name it, as team names the ci that writes its workflow, so ci imports team instead of declaring the same actors again",
  fingerprint: "f9147dfc45d61df4",
  language: "own",
  archive: "b0ead947077d2a4b",
  assembledBy: G113,
})

/**
 * Generation 115
 */
export const G115 = release({
  owner: "trame",
  component: TrameCli,
  version: "g115",
  date: "2026-11-21",
  what: "C4, on behalf of someone: a role says who may act for one of its people until a day (delegations); trame evidence and trame ship take --for, the evidence theirs and the agent named with it, sealed (through)",
  fingerprint: "b020b81cbbc519f2",
  language: "own",
  archive: "90ba5b1d790e9acb",
  assembledBy: G114,
})

/**
 * Generation 116
 */
export const G116 = release({
  owner: "trame",
  component: TrameCli,
  version: "g116",
  date: "2026-11-21",
  what: "E3, part 1: trame <name> runs a command of the project (an entry point of a component std's ProgramCommands exposes, assembled for its environment); a name the engine or a view already answers is an error (command-hidden); trame help",
  fingerprint: "74156ba66627e032",
  language: "own",
  archive: "448ee554dabc9b98",
  assembledBy: G115,
})

/**
 * Generation 117
 */
export const G117 = release({
  owner: "trame",
  component: TrameCli,
  version: "g117",
  date: "2026-11-22",
  what: "E3, part 2a: a project runs the commands of a library it chooses by a binding (its component assembled for the choice's environment with only those commands); std's pull-request and propagate, taken by Trame and the example",
  fingerprint: "347b98a909d2510c",
  language: "own",
  archive: "1f89c7a53ffc47e7",
  assembledBy: G116,
})

/**
 * Generation 118
 */
export const G118 = release({
  owner: "trame",
  component: TrameCli,
  version: "g118",
  date: "2026-11-22",
  what: "E3, part 2b: trame examples [--accept]; the step the next generation deploys is named promote (trame advance becomes Trame's own command); after an upgrade moved the pin, the manifest runs on the engine the project pins now, through the launcher",
  fingerprint: "182c7edba5fb4066",
  language: "own",
  archive: "317984c94a100587",
  assembledBy: G117,
})

/**
 * Generation 119
 */
export const G119 = release({
  owner: "trame",
  component: TrameCli,
  version: "g119",
  date: "2026-11-24",
  what: "Commands run in the engine: a program whose exposure is std's CommandsInTheEngine is imported in the engine's process with the engine's modules; a command of the project replaces the engine's of the same name, only init, doctor, help and manifest are kept (E3, part 3)",
  fingerprint: "9a33b5635b7ae610",
  language: "own",
  archive: "d93ba19ab02eaa48",
  assembledBy: G118,
})

/**
 * Generation 120
 */
export const G120 = release({
  owner: "trame",
  component: TrameCli,
  version: "g120",
  date: "2026-11-25",
  what: "Extension points: a port every realization of one choice answers, in order; trame doctor asks the project's add-ons, trame init repairs a project already there and calls its add-ons (E3, part 3)",
  fingerprint: "5c1c57f2bb2e666a",
  language: "own",
  archive: "0b29fd7d79d778bf",
  assembledBy: G119,
})

/**
 * Generation 121
 */
export const G121 = release({
  owner: "trame",
  component: TrameCli,
  version: "g121",
  date: "2026-11-25",
  what: "The language types a realization of an extension point by its one contract (Realizes, RealizedBy): published with the generation, for the projects run from the registry (E3, part 3)",
  fingerprint: "ff10868da2067157",
  language: "own",
  archive: "896211f06bdb0fd1",
  assembledBy: G120,
})

/**
 * Generation 122
 */
export const G122 = release({
  owner: "trame",
  component: TrameCli,
  version: "g122",
  date: "2026-11-25",
  what: "A check runs a command the engine keeps and verifies the project's add-ons to it; trame doctor's questions are add-ons of the engine's own extension point (E3, part 3)",
  fingerprint: "d5cd96fe091a0108",
  language: "own",
  archive: "0118572b49b3ed10",
  differences: "differences.diff",
  assembledBy: G121,
})

/**
 * Generation 123
 */
export const G123 = release({
  owner: "trame",
  component: TrameCli,
  version: "g123",
  date: "2026-11-25",
  what: "The engine reads std 0.26.0's table of the platform: Node's versions described, for the questions of the machine (E3, part 3)",
  fingerprint: "49458fb9c60cfe88",
  language: "own",
  archive: "0118572b49b3ed10",
  assembledBy: G122,
})

/**
 * Generation 124
 */
export const G124 = release({
  owner: "trame",
  component: TrameCli,
  version: "g124",
  date: "2026-11-26",
  what: "the engine gives its API: the project as the dispatch prepared it, another compiled at a date; it runs while it compiles and while a command runs",
  fingerprint: "0112be07f77af87b",
  language: "own",
  archive: "7bde1a1bb4e93030",
  assembledBy: G123,
})

/**
 * Generation 125
 */
export const G125 = release({
  owner: "trame",
  component: TrameCli,
  version: "g125",
  date: "2026-11-26",
  what: "the engine's API names a project by its package and a path in it, refuses a directory that is no project, and keeps nothing beside a project it compiles for a scenario",
  fingerprint: "302c35a5994d05a6",
  language: "own",
  archive: "83cab083efe384d2",
  assembledBy: G124,
})

/**
 * Generation 126
 */
export const G126 = release({
  owner: "trame",
  component: TrameCli,
  version: "g126",
  date: "2026-11-26",
  what: "a project that lies in the sources of another keeps its runs beside that other: nothing is written into sources",
  fingerprint: "df7157abba49e884",
  language: "own",
  archive: "83cab083efe384d2",
  assembledBy: G125,
})

/**
 * Generation 127
 */
export const G127 = release({
  owner: "trame",
  component: TrameCli,
  version: "g127",
  date: "2026-11-26",
  what: "trame ship assembles a library's component for a check, by its reference, with the commands the project chose of it",
  fingerprint: "40a6114196329fb9",
  language: "own",
  archive: "83cab083efe384d2",
  assembledBy: G126,
})

/**
 * Generation 128
 */
export const G128 = release({
  owner: "trame",
  component: TrameCli,
  version: "g128",
  date: "2026-11-26",
  what: "the engine's API gives its reader of languages; a language's reader may be a port",
  fingerprint: "137d864134b2044b",
  language: "own",
  archive: "059fee84b1865ef7",
  assembledBy: G127,
})

/**
 * Generation 129
 */
export const G129 = release({
  owner: "trame",
  component: TrameCli,
  version: "g129",
  date: "2026-11-26",
  what: "std's languages read by the engine, the documents' language from libs/documents; a project compiled through the API gives the views back",
  fingerprint: "73e039b544e87476",
  language: "own",
  archive: "33f89a045e47daa4",
  assembledBy: G128,
})

/**
 * Generation 130
 */
export const G130 = release({
  owner: "trame",
  component: TrameCli,
  version: "g130",
  date: "2026-11-27",
  what: "Every choice backed by an architecture decision of its project (choice-unbacked), which may adopt a library's; the engine's plan and amend compare builds with libs/commands' comparison, the copy gone",
  fingerprint: "15cd22e74cfcf32d",
  language: "own",
  archive: "59658b2c5f486d08",
  assembledBy: G129,
})

/**
 * Generation 131
 */
export const G131 = release({
  owner: "trame",
  component: TrameCli,
  version: "g131",
  date: "2026-11-27",
  what: "The renderers come from libs/documents 0.2.0 (one renderer given a syntax, Markdown with Mermaid, the terminal's text, their words and format decisions, the palette); the page gives the library's renderer its syntax; Trame's reference syntax is std's",
  fingerprint: "c7a44d11238f242f",
  language: "own",
  archive: "59658b2c5f486d08",
  assembledBy: G130,
})

/**
 * Generation 132
 */
export const G132 = release({
  owner: "trame",
  component: TrameCli,
  version: "g132",
  date: "2026-11-27",
  what: "The engine's API gives a compiled project's documents (the views' documents with where each card is) and one view's document or why there is none; the engine's view answers through it",
  fingerprint: "c8ae3abb70c8704d",
  language: "own",
  archive: "c4eba3cff58c1b7b",
  assembledBy: G131,
})

/**
 * Generation 133
 */
export const G133 = release({
  owner: "trame",
  component: TrameCli,
  version: "g133",
  date: "2026-11-27",
  what: "A component that names no environment is offered to other projects: the project that declares it has nowhere to assemble it, and the engine's command of that name answers there",
  fingerprint: "03060a6259d03b8e",
  language: "own",
  archive: "c4eba3cff58c1b7b",
  assembledBy: G132,
})

/**
 * Generation 134
 */
export const G134 = release({
  owner: "trame",
  component: TrameCli,
  version: "g134",
  date: "2026-11-27",
  what: "A project's command named like a command of the engine it does not keep is asked before a view of that name: libs/commands' snapshot replaces the engine's",
  fingerprint: "a6aa5835fd172aa0",
  language: "own",
  archive: "c4eba3cff58c1b7b",
  assembledBy: G133,
})

/**
 * Generation 135
 */
export const G135 = release({
  owner: "trame",
  component: TrameCli,
  version: "g135",
  date: "2026-11-28",
  what: "trame help <command> presents what a project's command reads on its line; the engine's view writes with the formats chosen on std's AnswerFormats and says a refusal in libs/commands' words; --format is std's option of every command; --at leaves the line forwarded to a project's command",
  fingerprint: "841d450c9bc4ca2f",
  language: "own",
  archive: "5c959e9d1badf723",
  assembledBy: G134,
})

/**
 * Generation 136
 */
export const G136 = release({
  owner: "trame",
  component: TrameCli,
  version: "g136",
  date: "2026-11-28",
  what: "The engine's API gives what a page and its commands need: a text read back (readText), a project's documents without those of each node, its payload, the dates a page offers, the project at another date, its title, compiled at each date in a fresh process, watched, amended; the page's program bundled",
  fingerprint: "d3bef5611a8c90e5",
  language: "own",
  archive: "df24f8b6168b2e25",
  assembledBy: G135,
})

/**
 * Generation 137
 */
export const G137 = release({
  owner: "trame",
  component: TrameCli,
  version: "g137",
  date: "2026-11-28",
  what: "The page is libs/documents' (documents 0.5.0): the engine wires the library's page, bundles the program it assembles for Browser from the library's component, makes a page with the engine running; payload, export and dev are libs/commands' (0.5.0), which Trame takes; the engine's own use the library's pieces and std's server and timers; the API says what a project's watch follows and the engine's name; a component whose exposure no environment of its project realizes is offered",
  fingerprint: "693b28fe1d81a5b9",
  language: "own",
  archive: "f9f3c0209197cb7e",
  assembledBy: G136,
})

/**
 * Generation 138
 */
export const G138 = release({
  owner: "trame",
  component: TrameCli,
  version: "g138",
  date: "2026-11-29",
  what: "TypeScript is std's (std 0.34.0): the language and its syntax elements, which the engine's writer composes its programs with; the page's scripts read back again (documents 0.5.2)",
  fingerprint: "1cb6f74526bd7f10",
  language: "own",
  archive: "f9f3c0209197cb7e",
  assembledBy: G137,
})

/**
 * Generation 139
 */
export const G139 = release({
  owner: "trame",
  component: TrameCli,
  version: "g139",
  date: "2026-11-29",
  what: "Compositions taken whole: init writes what a project takes; a command dispatched despite errors out of its reach, asked before a view of its name; the page assembled by each project",
  fingerprint: "65a071ec122ba4b6",
  language: "own",
  archive: "74f7f96426e79144",
  assembledBy: G138,
})

/**
 * Generation 140
 */
export const G140 = release({
  owner: "trame",
  component: TrameCli,
  version: "g140",
  date: "2026-11-29",
  what: "The engine keeps none of plan, build, snapshot, view, payload, export and dev: every project runs libs/commands'",
  fingerprint: "9fc8f53a75fb7780",
  language: "own",
  archive: "74f7f96426e79144",
  assembledBy: G139,
})

/**
 * Generation 141
 */
export const G141 = release({
  owner: "trame",
  component: TrameCli,
  version: "g141",
  date: "2026-11-30",
  what: "An adoption is its owner's evidence, tied to what it adopts; a generation records the libraries it was made with",
  fingerprint: "e89876dc34ea7ce4",
  language: "own",
  archive: "cbbda95ca5e115af",
  assembledBy: G140,
})

/**
 * Generation 142
 */
export const G142 = release({
  owner: "trame",
  component: TrameCli,
  version: "g142",
  date: "2026-11-30",
  what: "One of the team that owns a decision adopts it, a library's team too; no generation freezes a page's program, each project assembles its own",
  fingerprint: "0122c331c02e4802",
  language: "own",
  archive: "cbbda95ca5e115af",
  assembledBy: G141,
})

/**
 * Generation 143
 */
export const G143 = release({
  owner: "trame",
  component: TrameCli,
  version: "g143",
  date: "2026-12-01",
  what: "The engine reads the judgment library (P4): obligations, rules, effects and the seal from #judgment; Hardening found wherever the project's graph holds it; trame help lines its meanings up",
  fingerprint: "a47d1536f620800b",
  language: "own",
  archive: "a77025c524957559",
  assembledBy: G142,
})

/**
 * Generation 144
 */
export const G144 = release({
  owner: "trame",
  component: TrameCli,
  version: "g144",
  date: "2026-12-01",
  what: "A body's contract (P4): each language says how its driver answers the checks every body owes, the engine keeps what it can and warns on each body for the rest; Terraform's called modules, resources and variable types checked; a dependency passed and never used warned; the grammars of Bash and YAML",
  fingerprint: "941b6da88c5cb0aa",
  language: "own",
  archive: "c26fd2dff0531a1e",
  differences: "differences.diff",
  assembledBy: G143,
})

/**
 * Generation 145
 */
export const G145 = release({
  owner: "trame",
  component: TrameCli,
  version: "g145",
  date: "2026-12-01",
  what: "trame ship reads back what a writer writes in the language it names (YAML, Bash: std's since 0.36.0) before writing it; Trame on std 0.36.1 and ci 0.9.0",
  fingerprint: "ea41695685b31e27",
  language: "own",
  archive: "c26fd2dff0531a1e",
  assembledBy: G144,
})

/**
 * Generation 146
 */
export const G146 = release({
  owner: "trame",
  component: TrameCli,
  version: "g146",
  date: "2026-12-04",
  what: "The engine's API records evidence a person gives from the page, as trame evidence does; each card says what evidence it takes",
  fingerprint: "91d9f0f2472f8805",
  language: "own",
  archive: "ea8ac455a5f06264",
  assembledBy: G145,
})

/**
 * Generation 147
 */
export const G147 = release({
  owner: "trame",
  component: TrameCli,
  version: "g147",
  date: "2026-12-05",
  what: "The run plan prepares the machine for what a check that runs trame doctor verifies: Playwright's browser, for the question that asks it",
  fingerprint: "666e55baecb8f8ef",
  language: "own",
  archive: "ea8ac455a5f06264",
  assembledBy: G146,
})

/**
 * Generation 148
 */
export const G148 = release({
  owner: "trame",
  component: TrameCli,
  version: "g148",
  date: "2026-12-05",
  what: "An artefact written by a writer runs stages after its shipment (thenRuns), each with its own plan; the plan says the option for whom; trame ship checks a delegation of the role for a check it records for someone",
  fingerprint: "43d6599415f11596",
  language: "own",
  archive: "a4d3a00a3ace66b9",
  assembledBy: G147,
})

/**
 * Generation 149
 */
export const G149 = release({
  owner: "trame",
  component: TrameCli,
  version: "g149",
  date: "2026-12-05",
  what: "The engine's API brings back what a run elsewhere kept: the files of its evidence, the records not held yet, sealed as they were, and the dossiers",
  fingerprint: "6d84ab871951099e",
  language: "own",
  archive: "01254cf04a5f24ec",
  assembledBy: G148,
})

/**
 * Generation 150
 */
export const G150 = release({
  owner: "trame",
  component: TrameCli,
  version: "g150",
  date: "2026-12-05",
  what: "trame ship gives a program it runs the person who ships, and whom for, when its line declares --by and --for",
  fingerprint: "28179197376e6311",
  language: "own",
  archive: "01254cf04a5f24ec",
  assembledBy: G149,
})

/**
 * Generation 151
 */
export const G151 = release({
  owner: "trame",
  component: TrameCli,
  version: "g151",
  date: "2026-12-05",
  what: "the page's program is found in the library that offers it, as its own graph names it",
  fingerprint: "8ae303b26796fc27",
  language: "own",
  archive: "01254cf04a5f24ec",
  assembledBy: G150,
})

/**
 * Generation 152
 */
export const G152 = release({
  owner: "trame",
  component: TrameCli,
  version: "g152",
  date: "2026-12-06",
  what: "a record the project already holds, sealed or from before seals, is left as it is before a record brought back is checked against its seal",
  fingerprint: "cdf91a9f32eb3974",
  language: "own",
  archive: "01254cf04a5f24ec",
  assembledBy: G151,
})

/**
 * Generation 153
 */
export const G153 = release({
  owner: "trame",
  component: TrameCli,
  version: "g153",
  date: "2026-12-06",
  what: "an audience admits roles; the program asks a component's admission before the body of an entry point whose audience carries an identity, and gives the body the caller (C7)",
  fingerprint: "5bc1afc069bc481e",
  language: "own",
  archive: "956ce63cc2ddaed6",
  assembledBy: G152,
})

/**
 * Generation 154
 */
export const G154 = release({
  owner: "trame",
  component: TrameCli,
  version: "g154",
  date: "2026-12-07",
  what: "An entry point's guards: its rules, in their order, each with its effect, built with the program and handed to the admission before the body (C7, part 2)",
  fingerprint: "a6f8d1fa14e81725",
  language: "own",
  archive: "83b3407bcb9afc0c",
  assembledBy: G153,
})

/**
 * Generation 155
 */
export const G155 = release({
  owner: "trame",
  component: TrameCli,
  version: "g155",
  date: "2026-12-08",
  what: "Every branch of a body classed by what decides it (the check of branches): the word of a decision compared is a strategy hidden in the body, refused (strategy-hidden); a realization reached directly and a choice without its ADR are errors; the view switches catalogues the branches",
  fingerprint: "1362f55ab2e3364e",
  language: "own",
  archive: "eecd797856b2bdf2",
  differences: "differences.diff",
  assembledBy: G154,
})

/**
 * Generation 156
 */
export const G156 = release({
  owner: "trame",
  component: TrameCli,
  version: "g156",
  date: "2026-12-08",
  what: "What the scenarios run is measured: each branch records where it is reached and where its ways start, a scenario is played inside a measure of the code it runs, and a branch of a rule, data or a decided flag a way of which no scenario took is warned (branch-untested); the platform's table describes Node.js's inspector",
  fingerprint: "4d1c27ce176b3bea",
  language: "own",
  archive: "9cd4ba24e3080334",
  assembledBy: G155,
})

/**
 * Generation 157
 */
export const G157 = release({
  owner: "trame",
  component: TrameCli,
  version: "g157",
  date: "2026-12-08",
  what: "V8 measures what the scenarios run: Node.js's inspector counts each block of code, each place found through tsx's source map, measures nesting whole; a rule, a data branch or a decided flag that the scenarios run one way only is warned",
  fingerprint: "b5f60386c6ed6b94",
  language: "own",
  archive: "9cd4ba24e3080334",
  differences: "differences.diff",
  assembledBy: G156,
})

/**
 * Generation 158
 */
export const G158 = release({
  owner: "trame",
  component: TrameCli,
  version: "g158",
  date: "2026-12-09",
  what: "A build measures nothing: the engine's measure, in a process of its own, says what the scenarios run; recorded as sealed evidence, every build reads it while it speaks of the code as it is, and code no measure speaks of awaits one",
  fingerprint: "fba7bdbdd023c482",
  language: "own",
  archive: "81bee72845596f1c",
  differences: "differences.diff",
  assembledBy: G157,
})

/**
 * Generation 159
 */
export const G159 = release({
  owner: "trame",
  component: TrameCli,
  version: "g159",
  date: "2026-12-10",
  what: "A generation ships with what its scenarios run measured: NextGeneration requires CoverageMeasured, and trame ship gives a check's program in the engine the acts a command of the project has, so the measure is recorded",
  fingerprint: "e93aa520e95b30cf",
  language: "own",
  archive: "81bee72845596f1c",
  assembledBy: G158,
})

/**
 * Generation 160
 */
export const G160 = release({
  owner: "trame",
  component: TrameCli,
  version: "g160",
  date: "2026-12-10",
  what: "A measure is made by the engine the project pins, through the launcher: during an advance the generation in place measures the candidate's graph, whose code it does not run",
  fingerprint: "5facbee554138ff9",
  language: "own",
  archive: "81bee72845596f1c",
  assembledBy: G159,
})

/**
 * Generation 161
 */
export const G161 = release({
  owner: "trame",
  component: TrameCli,
  version: "g161",
  date: "2026-12-10",
  what: "Evidence sealed by the ways a project chooses (C4): libs/signatures' extension point Signatures, chosen where the commands run (Trame: SSH signatures with the key git signs with, then attribution), each record checked by the way it names, a signature counted only by a key its signer's actor declares (the actor's new field keys)",
  fingerprint: "649e2f5301216eb5",
  language: "shared",
  archive: "15f948633a56e165",
  assembledBy: G160,
})

/**
 * Generation 162
 */
export const G162 = release({
  owner: "trame",
  component: TrameCli,
  version: "g162",
  date: "2026-12-11",
  what: "B3: types read by their structure (the prelude's TypeShape, given by the static reading), the type check a strategy of its own (TypeChecking, TypeScript 6 first), a package installed under another name (installedAs), the project's tsconfig.json written by trame manifest",
  fingerprint: "e630f9830cb130f5",
  language: "shared",
  archive: "1a01498815abefd4",
  assembledBy: G161,
})

/**
 * Generation 163
 */
export const G163 = release({
  owner: "trame",
  component: TrameCli,
  version: "g163",
  date: "2026-12-11",
  what: "B3: TypeScript 7.1 checks the types of each project in a process of its own (CheckedByTypeScriptSeven, installed as typescript7), the reading staying with TypeScript 6",
  fingerprint: "c681f13873e876ca",
  language: "shared",
  archive: "21c2da2863f33039",
  assembledBy: G162,
})

/**
 * Generation 164
 */
export const G164 = release({
  owner: "trame",
  component: TrameCli,
  version: "g164",
  date: "2026-12-11",
  what: "a rule's cases measured, a scenario that decides for itself",
  fingerprint: "3e5ae527f4ae0460",
  language: "shared",
  archive: "b942966070e3c109",
  differences: "differences.diff",
  assembledBy: G163,
})

/**
 * Generation 165
 */
export const G165 = release({
  owner: "trame",
  component: TrameCli,
  version: "g165",
  date: "2026-12-11",
  what: "A project chooses the parts it publishes (the parameters of its obligation that applies Published, judgment 0.6.0), and V8's counting is the process's, shared by every copy of its body",
  fingerprint: "1e070bac8b92f476",
  language: "shared",
  archive: "8bfb7013379fbe61",
  assembledBy: G164,
})

/**
 * Generation 166
 */
export const G166 = release({
  owner: "trame",
  component: TrameCli,
  version: "g166",
  date: "2026-12-12",
  what: "A removal takes a part out of a published value (kind removal, ADR RemovedByARemoval): the engine takes the key out while it is in force",
  fingerprint: "2dafcd5bbe5ef565",
  language: "shared",
  archive: "72cbd8298b13c3d2",
  assembledBy: G165,
})

/**
 * Generation 167
 */
export const G167 = release({
  owner: "trame",
  component: TrameCli,
  version: "g167",
  date: "2026-12-12",
  what: "A writer's branches are classed and its settings decided; a syntax element's examples are its cases in the measure",
  fingerprint: "1f046437ed367077",
  language: "shared",
  archive: "82d7842610313078",
  differences: "differences.diff",
  assembledBy: G166,
})

/**
 * Generation 168
 */
export const G168 = release({
  owner: "trame",
  component: TrameCli,
  version: "g168",
  date: "2026-12-12",
  what: "The graph's queries share their methods and sort each list once; the nodes indexed by kind and by name",
  fingerprint: "32529169ceacae98",
  language: "shared",
  archive: "82d7842610313078",
  assembledBy: G167,
})

/**
 * Generation 169
 */
export const G169 = release({
  owner: "trame",
  component: TrameCli,
  version: "g169",
  date: "2026-12-12",
  what: "A body may receive its own code (OwnCode): the fingerprint of the code that runs when it is wired, which what it keeps beyond its process is kept under; the digests of the files a project reads are kept for the whole process, and the memory files of the scenarios say the size and time of the disk's",
  fingerprint: "2ccec50374f719e4",
  language: "shared",
  archive: "443311eb9298582d",
  assembledBy: G168,
})

/**
 * Generation 170
 */
export const G170 = release({
  owner: "trame",
  component: TrameCli,
  version: "g170",
  date: "2026-12-12",
  what: "The readings of TypeScript and tree-sitter are kept beside each project by the code that reads them (its own code), in one place for every engine and in the scenarios too: a build after a change to a body of the engine, or after an advance, reads again only what the new code reads otherwise",
  fingerprint: "3f00b05fd159ebab",
  language: "shared",
  archive: "443311eb9298582d",
  assembledBy: G169,
})

/**
 * Generation 171
 */
export const G171 = release({
  owner: "trame",
  component: TrameCli,
  version: "g171",
  date: "2026-12-16",
  what: "A version names the modules it leaves out, and trame release freezes only what it carries; the sources of each origin are std's (0.50.0)",
  fingerprint: "3673527746d0f5fc",
  language: "shared",
  archive: "1ea4bccc8169eba4",
  assembledBy: G170,
})

/**
 * Generation 172
 */
export const G172 = release({
  owner: "trame",
  component: TrameCli,
  version: "g172",
  date: "2026-12-16",
  what: "The engine on npm: a generation records what its program reaches, is frozen with its launcher in JavaScript (npx trame) and the guides; programs name a library's modules by its name; the engine installs a project's packages from npm, keeps its own files apart from the project's, and starts one from the origin it came from",
  fingerprint: "c6549879ef4c6c88",
  language: "shared",
  archive: "65b7699c17b5b8d9",
  assembledBy: G171,
})

/**
 * Generation 173
 */
export const G173 = release({
  owner: "trame",
  component: TrameCli,
  version: "g173",
  date: "2026-12-17",
  what: "Trame's packages under the scope acsai on npm: the engine installs a project's packages by the names libs/npm 0.4.0 gives (@acsai/trame-<name>)",
  fingerprint: "3cbd618493542395",
  language: "shared",
  archive: "65b7699c17b5b8d9",
  assembledBy: G172,
})

/**
 * Generation 174
 */
export const G174 = release({
  owner: "trame",
  component: TrameCli,
  version: "g174",
  date: "2026-12-18",
  what: "trame install: the engine installs a project's packages where they lie, from the graph, by the run plan's rule (PackagesWhereTheyLie); the launcher asks it when they are missing",
  fingerprint: "9c72d5e65a666f66",
  language: "shared",
  archive: "65b7699c17b5b8d9",
  assembledBy: G173,
})

/**
 * Generation 175
 */
export const G175 = release({
  owner: "trame",
  component: TrameCli,
  version: "g175",
  date: "2026-12-18",
  what: "the packages of the projects a project reads are installed with its own, as the repository's projects say (port ProjectsRead); the quantities check asks the compiler only for the operators that mix",
  fingerprint: "e4a5c5b7d1fd8dff",
  language: "shared",
  archive: "65b7699c17b5b8d9",
  assembledBy: G174,
})

/**
 * Generation 176
 */
export const G176 = release({
  owner: "trame",
  component: TrameCli,
  version: "g176",
  date: "2026-12-19",
  what: "g176: Trame's scenarios no longer read Poselia (RepositoryProjects reads examples/staged); trame install and the run plans no longer install it",
  fingerprint: "2c7dc565085f1242",
  language: "shared",
  archive: "65b7699c17b5b8d9",
  assembledBy: G175,
})

/**
 * Generation 177
 */
export const G177 = release({
  owner: "trame",
  component: TrameCli,
  version: "g177",
  date: "2026-12-19",
  what: "g177: a project read apart (ModuleLoader.apart): the names another project leads stay inside, and std's page is bundled with its own on a runner",
  fingerprint: "22833e6ce16eaeec",
  language: "shared",
  archive: "65b7699c17b5b8d9",
  assembledBy: G176,
})
