/** Trame · Principles */

import { adr } from "../kinds/adr"
import { ExecutableSpecification, SingleSource, ReplaceableTechnology, WrittenOnce, StrategiesOfTheirDomain } from "./product"
import { Prelude, TypeScriptCompiler, TypeChecking, TrameCli, RenderingWithoutGraph, OnlyCommandsWrite, KnownEffects } from "./architecture"
import { PreludeApi, FrozenApi, DocComment } from "./conventions"
import { StaticAnalysis, Project, Compiler, Wiring, GraphApi, Laws, Views, CompilationApi, MachineOutputs, Lock, Assembly, PayloadBuilder, References, Fingerprints } from "./engine"
import { LibraryOfAModule, ReleaseIsSettled, LibraryReleaseNames } from "./libraries"
import { BodyChecks, SyntaxReader } from "./syntax"
import { Drivers } from "./languages"
import { TypeScript } from "#std/languages"
import { Page } from "#documents/page"
import { Publish, Advance, WriteManifest, Release, Deliver, Ship, RecordEvidence, Init } from "./commands"
import { ShipOnlyWhatHolds, SdlcEvidence, ShippingRecords } from "./shipping"
import { NextGeneration, CandidateKeepsTheLaws } from "./sdlc"
import { DeliveredStyle } from "./delivery"
import { AcceptCandidate } from "./generations"
import {
  NodePlatform, NodeMachine, InMemoryScenarios, EsbuildBundles, TreeSitterReads, TsxRuns, CompilerReadsDeclarations, EngineFilesBesideCode, PackagesByOrigin,
  PackagesByTheirOrigin, FilesInMemoryOverTheDisk, RunsByWhatTheyRead, RunsKeptInTheProcess, RunsKeptOnDisk, ReadingsKeptOnDisk, AmendmentsInPlace,
  CheckedByTypeScriptSix, CheckedByTypeScriptSeven, TypesCheckedOutsideTheEngine,
} from "./platform"
import { TypeScriptSevenPackage } from "./packages"
import { EngineQuestions } from "./doctor"
import { DocumentsInOurLanguage } from "./documents"
import { StdLanguagesRead } from "./syntax"
import { SampleAddOnsInOrder } from "./scenarios"
import { OurWaysOfSealing, SealedInTheScenarios, EveryWayChecked, GitsKeyAtHand, NoKeyInTheScenarios, OurKeysOnGitHub } from "./shipping"
import {
  SdlcInMemory, OurSettingsInTheScenarios, SdlcOnTheMachine, RepositoryWorkOnAMachine, AutoMergeOnTheMachine, AutoMergeInASession,
  CommandsOfStd, CommandsWrittenOnce, WhatTheMachineMustHave,
} from "./sdlc"
import { SealedByTheWaysChosen } from "#signatures/seals"
import { KeysCheckedWherePublished } from "#signatures/published"
import { EngineAsAProvider } from "#std/engine"
import { CommandsOfALibrary } from "#std/commands"
import { CommandsTakenWhole } from "#commands/compositions"
import { ToolingAsPorts } from "#std/tooling"
import { RepositoryThroughItsApi } from "#std/repository"
import { Strategy, Adapter, Bridge, AbstractFactory, Repository } from "#std/patterns"
import { DocumentsInMarkdown, FiguresInMermaid, TerminalInText, TerminalFiguresAsText, PageInHtml, PageFiguresDrawn } from "./rendering"
import { CompileExample, KindLaws, GraphLikeBefore, ExpectedDifferences } from "./scenarios"
import {
  CompilerMessages, DriverMessages, LawMessages, ViewMessages, OutputMessages, CommandMessages, AdvanceMessages, PlatformMessages,
  ScenarioMessages,
} from "./messages"

// One rule comes first: every choice is a strategy of its domain. Then ten decisions shape everything else; the last
// two came from describing Trame with Trame. Then the layers: each has its author and what protects it.

// The primary rule ---------------------------------------------------------------------------

/**
 * Every choice is a strategy of its domain
 * In every domain (the business, the infrastructure, the communication, the authorization), the contract is a port at
 * each level of the design; when one cannot choose once for all, or must choose, the options are its strategies and a
 * choice (a binding) says which applies where. A value chosen among options is a decision; a way of doing is a strategy.
 * A standard format with a local engine first; a remote engine is one more strategy of the same port, when needed.
 */
export const EveryChoiceAStrategy = adr({
  owner: "trame",
  context: "Trame made technologies replaceable (a port, its realizations, a binding), but a way of doing chosen in a product's own domain (how authorization rules combine, which engine decides) could still be a decision read by a body, or a library's single answer: the same question, answered with other rules.",
  consequences: "Whatever the domain, a choice is the same concept: the contract abstracted (a port, at the level where the choice is made), its strategies (its realizations, in a library when they are generic), and a binding of the project that says which one applies, with its reasons. A product starts with a standard format and a local engine; a remote engine is written as another strategy only when a product needs it. A body that switches on the word of a decision is a strategy hidden in it: a law will say so.",
  rejected: {
    "Strategies for technologies only": "a choice of the business (how rules combine) would hide in a decision read by a body, which the graph cannot follow",
    "The library decides for every product": "a product that needs another way would fork the library",
  },
  serves: [StrategiesOfTheirDomain],
  appliedBy: [Strategy, Adapter, Bridge, AbstractFactory, Repository],
})

// The ten principles -----------------------------------------------------------------------

/**
 * The graph is written in TypeScript
 * A node is an exported constant: its name is its identifier; the first line of its documentation comment is its title,
 * the rest its description. Its fields and edges are typed by its kind.
 */
export const GraphInTypeScript = adr({
  owner: "trame",
  context: "A product's description must be checked by a compiler, navigable in an editor, and written by an LLM together with the people who decide.",
  consequences: "The static reading takes titles, lines, references and type errors from the TypeScript compiler; a body is TypeScript, or another language a node of the graph describes.",
  rejected: {
    "YAML or JSON": "no types, no references between nodes, no code",
    "A language of its own": "no editor, no type checker, and an LLM writes it less well",
  },
  serves: [ExecutableSpecification],
  appliedBy: [StaticAnalysis, TypeScriptCompiler, TypeScript, DocComment],
})

/**
 * The prelude and the compiler know no kind of node
 * They know what a kind is: its fields, its edges, a few functions. The vocabulary (goal, decision, port, scenario…)
 * lives in kinds/, as files.
 */
export const NoKindInTheCore = adr({
  owner: "trame",
  context: "The vocabulary of products differs from one to the next (a service level objective here, a regulation there) and keeps growing.",
  consequences: "A new kind needs no change to the engine; each kind is tried on nodes drawn at random against seven laws. The assembly names only what it assembles: a component, an environment, an entry point.",
  rejected: {
    "A fixed metamodel": "it would freeze the vocabulary of every product",
    "Kinds as nodes": "a node per kind would need a kind of kinds",
  },
  serves: [ExecutableSpecification],
  appliedBy: [Laws, Compiler, Project],
})

/**
 * The traversal API is the only way to read the graph
 * Kinds, views and rules read the graph through the queries and the views of nodes the compiler builds; nothing else
 * reaches the raw data.
 */
export const OneWayToRead = adr({
  owner: "trame",
  context: "Kinds and views are written by an LLM and reviewed by people: what they can read must be small, sorted, finite and read-only.",
  consequences: "Two moments of the graph: the frozen one, where reading a value being settled throws, and the consolidated one. Results are sorted; traversals ignore cycles; views are frozen.",
  rejected: { "Access to the registry": "a kind could read a value while it is being settled, or change it" },
  serves: [ExecutableSpecification],
  appliedBy: [CompilationApi, GraphApi, Views, RenderingWithoutGraph],
})

/**
 * The source carries the history
 * A published declaration is never erased: it is amended or repealed, and the graph in force at any date is rebuilt
 * from the source alone.
 */
export const HistoryInTheSource = adr({
  owner: "trame",
  context: "A decision is read by people who took it, people who apply it, and auditors who must know what was in force on a date.",
  consequences: "trame publish freezes in trame.lock, part by part, what the kind of each declaration says people decide: a value chosen or cited, a statement (D1, since g108). Changing a frozen part is an error: an amendment changes a value, a new node that repeals it a statement, and a migration publishes again a form, never a value. Removing a published declaration is an error. Its code stays free, held by what verifies it. --at gives the graph of any date.",
  rejected: { "The history of Git": "it records lines, not decisions, and it is not read by the build" },
  serves: [SingleSource],
  appliedBy: [Lock, Publish],
})

/**
 * A project chooses the parts it publishes
 * What a publication freezes is what a kind says people decide, among the parts the project says it publishes: the
 * parameters of its obligation that applies Published, by kind (since g165, judgment 0.6.0).
 */
export const PublicationChosen = adr({
  owner: "trame",
  context: "A product publishes everything its kinds say people decide: each value and each statement is then changed by an approved amendment. Trame, std and the libraries change their catalogs of words, the data of their scenarios and the bodies of their rules at each generation: frozen, every word added to the engine would wait for an approval, while what people decide there (their goals, their ADRs, the statements of their requirements and decisions) would be the same as a product's.",
  consequences: "The obligation of a project that applies Published says by kind the parts it publishes: every part its kind freezes (true), or those named (a field, or the statement); a kind not named publishes nothing, and without parameters every part is published, as before. The engine reads that choice from the project's own obligations: trame publish freezes those parts, trame.lock holds them still, and any other part changes freely, held by what verifies it. Whether a part is one is judgment's rule PartPublished, which Published applies too.",
  rejected: {
    "Everything, as a product publishes": "each word the engine says, each sample of a scenario, each body of a rule would wait for an approval at each generation",
    "By the way a part changes (stated, cited, chosen)": "a decision's value and a catalog's words change the same way: a project could not publish one and leave the other",
    "Everything but the modules named": "what a kind is does not follow from the module it is in, and a module moved would change what is published",
  },
  serves: [SingleSource],
  appliedBy: [Compiler, Lock, Publish],
})

/**
 * A part of a value is removed by a removal
 * An amendment redefines a part of a published value, a repeal takes a whole node out; a removal takes one part out,
 * which nothing decides any more (since g166).
 */
export const RemovedByARemoval = adr({
  owner: "trame",
  context: "A published value keeps a part nothing reads any more: the example's and Poselia's settings of their workflow still say a word of merging, which the way of merging, now a strategy of std, made useless. An amendment can only set a part to another value, a repeal only take the whole decision out; changing the declaration is an error of trame.lock.",
  consequences: "A kind of its own, removal: removal(target, \"value.pullRequest.merge\", { owner, why, from, until }) claims the part at its path, and the engine takes it out of the value (the key gone, not set to a mark) while the removal is in force. Two removals of the same part are a duplicate; a removal and an amendment of overlapping parts are contested, for the target's owner to settle. A removal is a record, published whole; the target's owner approves it, as an amendment. A path that leads to nothing, or to the whole node, is an error of its owner.",
  rejected: {
    "Composing: a mark in an amendment's patch (removed, typed only on an optional key)": "one kind would then say two things, a new value and none, and its rules (the value's type, the same value twice, what its end leaves) would each need an exception",
    "An amendment that rewrites the whole object around the part": "it would carry again every value it does not change, and contest every other amendment of that object",
  },
  serves: [SingleSource],
  appliedBy: [Compiler],
})

/**
 * A change to a node is a claim
 * An amendment claims values of another node, a repeal claims its removal. When two claims overlap, the kind concerned
 * settles them; if it cannot, the value is contested.
 */
export const ChangesAreClaims = adr({
  owner: "trame",
  context: "Several people change the same decision: support asks for a longer period while legal caps it.",
  consequences: "The compiler detects overlaps, always records them, and applies what the kind settles; the settlement names the nodes it read. It never depends on the value it settles, nor on the order of the claims.",
  rejected: { "The most recent wins": "it hides disagreements; a kind may choose it where it makes sense" },
  serves: [SingleSource],
  appliedBy: [Compiler, Laws],
})

/**
 * An undecided value blocks; it does not crash
 * Reading a value that is not decided, or contested, raises a hole assigned to an owner. What depends on it is blocked
 * and says so.
 */
export const UndecidedBlocks = adr({
  owner: "trame",
  context: "A graph is written before everything is decided, and must still build, render and run what can run.",
  consequences: "A criterion that reads an undecided value is blocked, a service that computes with one refuses with the name of the value, and the documents say who must decide.",
  rejected: { "A default value": "the product would run on a decision nobody took" },
  serves: [ExecutableSpecification],
  appliedBy: [Compiler, Wiring],
})

/**
 * Without evidence, a status is unknown
 * A node is held or violated only on evidence: a criterion played, a scenario run, a measurement. Otherwise its status
 * is unknown, never held by default.
 */
export const UnknownWithoutEvidence = adr({
  owner: "trame",
  context: "A status read as held when nothing checked it gives a false confidence, worse than none.",
  consequences: "One of the laws of the kinds: the first version of the service level objective, which declared itself held without a measurement, was refused by it.",
  serves: [ExecutableSpecification],
  appliedBy: [Laws, KindLaws],
})

/**
 * One output for each reader
 * Compiling gives documents and a page for people, a consolidated snapshot without history for agents, and assembled
 * programs for machines.
 */
export const OneOutputPerReader = adr({
  owner: "trame",
  context: "People read the history and the reasons; an agent that writes code needs the exact expected state; a machine needs a program.",
  consequences: "One source, several outputs, each from the same compilation: the documents in Markdown, the page, graph.json and snapshot.json, the frozen programs and their infrastructure.",
  serves: [SingleSource],
  appliedBy: [MachineOutputs, Page, Assembly],
})

/**
 * Code holds no hidden decision
 * A body receives the world through its parameters only; only implementations touch the platform; a value written in
 * a body is declared in the graph instead, with its meaning, and the text people read is in catalogs.
 */
export const NoHiddenDecision = adr({
  owner: "trame",
  context: "A decision hidden in code is answered for by nobody, and nobody knows who else relies on it.",
  consequences: "The checks of a body refuse a hidden dependency, an access to the platform outside an implementation, and since g28 a literal; effects come from a vocabulary; only commands write.",
  rejected: {
    "Code reviews alone": "they find what a reader notices, not what the graph can check every time",
  },
  serves: [SingleSource],
  appliedBy: [BodyChecks, Drivers, Compiler, KnownEffects, OnlyCommandsWrite],
})

/**
 * A literal in a body is an error
 * A value written in a body is declared in the graph instead, with its meaning, and the body receives it as a
 * parameter. The reader sets aside what names something (a key, a module, a type); a catalog's text is what it
 * declares.
 */
export const EveryLiteralDeclared = adr({
  owner: "trame",
  context: "The checks of a body kept the platform out, but a value written in a body was still a decision nobody answered for: Trame's own bodies held 1,077 of them.",
  consequences: "One error per node, with each place, in every language a driver reads; trame.json says nothing about literals. Trame's bodies and the example's went to none before the rule came (g27, g28).",
  rejected: {
    "A list of refused values (0, 1, -1, \"\")": "it said which literals mattered, while every one hides a meaning",
    "A baseline of tolerated literals": "it would never shrink",
  },
  serves: [SingleSource],
  appliedBy: [Compiler, SyntaxReader],
})

/**
 * A literal in a kind or a view is an error
 * The language follows the rule of the bodies: a kind or a view the project writes holds no value of its own. What it
 * needs comes from the graph through the engine, and its words from its catalog.
 */
export const NoLiteralInTheLanguage = adr({
  owner: "trame",
  context: "The kinds and the views are files, not nodes: from g44 the catalogue reported the 854 values they wrote, without errors, since no node could answer for them. From g48 the engine gave them the graph's values (Lib), and by g52 they wrote none.",
  consequences: "Since g53 a file of the language that writes a literal is an error, one per file with each place, like a body: it belongs to no node, it names its file, and an assembly refuses it. A project that takes Trame's language does not write it, and is not checked for it.",
  rejected: {
    "A report, as before": "nothing would stop the values from coming back",
    "A law of the kinds": "a law plays a kind on drawn values; a literal is read in the file, by the syntax reader, as in a body",
  },
  serves: [SingleSource],
  appliedBy: [Compiler, SyntaxReader],
})

/**
 * A key is made of its parts
 * What tells two things apart (an issue, an overlap, a body) is the JSON of its parts, never texts joined with a
 * separator.
 */
export const KeysOfParts = adr({
  owner: "trame",
  context: "Keys joined with a bar or a colon needed a separator nobody declared, which a part could contain, and which had to be split again.",
  consequences: "A record that needs a part carries it (an overlap carries its target and its paths); nothing parses a key.",
  rejected: { "A declared separator": "a part may still contain it, and the key must still be split" },
  serves: [SingleSource],
  appliedBy: [Compiler, CompilationApi, PayloadBuilder, StaticAnalysis, Laws],
})

/**
 * Trame builds Trame
 * The engine is a graph like any product's, and only a frozen generation compiled from that graph assembles the next
 * one.
 */
export const TrameBuildsTrame = adr({
  owner: "trame",
  context: "An engine that describes products must show that its description is enough to build a product, starting with itself.",
  consequences: "A capability exists only once it is written in the graph, and serves from the next generation on. A candidate is accepted only if it builds everything as the generation in place did, reassembles itself to a fixed point, and keeps the laws.",
  rejected: { "Editing the engine by hand": "the graph would describe an engine that does not exist" },
  serves: [ExecutableSpecification],
  appliedBy: [Advance, AcceptCandidate, CompileExample, GraphLikeBefore, KindLaws],
})

/**
 * A technology is chosen in one node
 * What answers a port in an environment is said by a technical choice (a binding), never by the realization itself nor
 * by the code that uses the port. A realization that touches nothing is a function; one that touches the platform is an
 * implementation. The choice names the patterns it follows, and its shape is checked against them.
 */
export const TechnologyInOneNode = adr({
  owner: "trame",
  context: "Each implementation said which environments it served: the choice of a technology was spread over its realizations, nothing said why, and a test double or a repository over a database port had to be declared as if it touched the platform.",
  consequences: "A binding chooses the realizations of one or more ports in some environments, with its reasons and the options it rejected; changing a technology is writing its realization and changing that node. A realization is reached through its port only. Strategy, Adapter, Bridge, Abstract Factory and Repository are nodes: each says what shape it requires of a choice that follows it. A graph without bindings still works as before: an implementation that names its environments answers there.",
  rejected: {
    "Environments named by each implementation": "the choice is spread, and replacing a technology means editing every realization",
    "A decision whose value names the technology, read by the code": "a strategy hidden in a body, which the graph cannot follow",
    "One kind per pattern": "five mechanics for one idea: a port, its realizations, the choice that binds them",
  },
  serves: [ReplaceableTechnology],
  appliedBy: [NodePlatform, NodeMachine, InMemoryScenarios, EsbuildBundles, TreeSitterReads, TsxRuns, CompilerReadsDeclarations, EngineFilesBesideCode, DocumentsInMarkdown, FiguresInMermaid, TerminalInText, TerminalFiguresAsText, PageInHtml, PageFiguresDrawn, Strategy, Adapter, Bridge, AbstractFactory, Repository],
})

// The layers ----------------------------------------------------------------------------

/**
 * The prelude: the runtime of the language
 * trame/ holds the registry of nodes and kinds, the API of kinds, the intermediate format, the vocabularies and
 * formatting. It is written rarely, by hand, and the engine reaches it only through its public API.
 */
export const PreludeLayer = adr({
  owner: "trame",
  context: "Kinds, views and the engine must share one registry and one format, as the runtime of a compiler is shared by what it compiles.",
  consequences: "The graph describes the prelude as a port; a body imports only its public API; a frozen program calls only its frozen API. The laws of kinds and views, and every generation that runs on it, protect it.",
  rejected: { "The prelude as nodes": "it is what nodes are made of: the graph cannot produce it" },
  serves: [ExecutableSpecification],
  appliedBy: [Prelude, PreludeApi, FrozenApi, Laws],
})

/**
 * Kinds and views: the vocabulary, as reviewed files
 * kinds/ and views/ say what a node can be and which questions are asked of the graph. An LLM proposes them, a person
 * reviews them; typing and the laws protect them.
 */
export const VocabularyLayer = adr({
  owner: "trame",
  context: "The vocabulary changes less often than a product, and a mistake in it misleads every product that uses it.",
  consequences: "A project names the directories of its kinds and views (trame.json), so that several share them; each kind and each view is tried against its laws before anything is built.",
  serves: [ExecutableSpecification],
  appliedBy: [Laws, Views, Project],
})

/**
 * The graph: the description of a product
 * src/ holds a product's graph, written by an LLM together with the people who decide. The build protects it: holes,
 * overlaps, criteria, scenarios.
 */
export const GraphLayer = adr({
  owner: "trame",
  context: "The description changes every day, live, while the people who decide talk with the LLM that writes it.",
  consequences: "Every build checks the whole graph and says what is undecided, contested, violated or untested, and who must act.",
  serves: [ExecutableSpecification],
  appliedBy: [Compiler, CompilationApi],
})

/**
 * The engine: a graph like any product's
 * In Trame's repository, src/ is the engine's graph and src/code/ holds one body per code node, whose dependencies are
 * its parameters. The engine changes only there.
 */
export const EngineLayer = adr({
  owner: "trame",
  context: "The engine follows the rules it imposes on products, or those rules are not credible.",
  consequences: "The engine is a component (TrameCli) whose commands are entry points; its bodies pass the same checks as a product's; three architecture rules hold at every build.",
  serves: [ExecutableSpecification],
  appliedBy: [TrameCli, RenderingWithoutGraph, OnlyCommandsWrite, KnownEffects],
})

/**
 * Generations: frozen engines
 * generations/ holds the engines that were accepted: each one assembled by the one before from the graph of its time,
 * with a copy of that graph, never edited. Only g0 was written by hand.
 */
export const GenerationLayer = adr({
  owner: "trame",
  context: "A described engine needs an engine to build it; the one that builds it must not change while it does.",
  consequences: "The language (prelude and kinds) stays shared through links until a change a generation cannot follow gives it its own copy. A wanted difference on the example is declared in the graph before it is accepted.",
  serves: [ExecutableSpecification],
  appliedBy: [Advance, AcceptCandidate, GraphLikeBefore, ExpectedDifferences],
})

/**
 * A library is a Trame project, imported by path
 * What is generic (structures, standards, design patterns, ports of the platform) lives in libraries: Trame projects
 * with their own graph, documents and laws, which other projects import by name and path.
 */
export const LibrariesAreProjects = adr({
  owner: "trame",
  context: "Trame's graph held generic nodes every product needs (the structures bodies share, published standards, design patterns); the example copied some of them, and the next product would have copied them again: copies drift, and their issues are counted twice.",
  consequences: "A project names its libraries in its configuration (trame.json, under libraries), each by its name and its path. Their modules join its graph under the library's name (std/algebra); its nodes depend on theirs and its kinds read them. What a build shows as the project's own stops there: its documents link to the library's, which the library writes; its issues and its lock leave the library's out, and its index counts them apart. An advance builds Trame's libraries like the example, and a generation keeps a copy of each, which its program imports. A version of a library, frozen and released, comes with delivery.",
  rejected: {
    "Copying the generic nodes into each project": "what the example did: the copies drift",
    "A folder of shared modules, without a project": "its nodes would have no documents, no owner and no laws of their own",
    "An npm package from the start": "a release at each change, while the library is still taking shape; it comes when a version can be frozen",
    "Modules named alike across projects": "two libraries, or a library and a project, have modules of the same name (standards): the library's name keeps them apart",
  },
  serves: [WrittenOnce],
  appliedBy: [Project, Compiler, CompilationApi, References, LibraryOfAModule, Advance],
})

/**
 * A library is imported by its name
 * Code names a library by its name (#std/algebra), never by a path into it; the project's import map, which trame
 * manifest writes from its configuration, says where the name leads: the library as it is, or a version it froze.
 */
export const LibrariesByName = adr({
  owner: "trame",
  context: "A project imported the standard library by paths (../std/src/algebra): moving to a frozen version would have meant rewriting every import, and nothing said which version the code was written against.",
  consequences: "trame.json names each library by a path, or by a path and a version (frozen under releases/<version> by trame release, with its documents). trame manifest writes the import map of the project's manifest (package.json, imports): #<name>/* leads to the library's sources, inside the package, or through a link under .trame/ when the library is outside it. The engine gives the TypeScript compiler the same names, leading to the sources as they are on disk (it does not follow a link of the package as Node.js does). The laws refuse a file of the project that reaches into a library by a path. A release copies the library's graph, code and documents, writes again from the copy's place the imports that leave the library (the language), and is written in the library's module of releases, never in its own copy.",
  rejected: {
    "Paths into the library": "every import changes with the version, and the code does not say which library it reads",
    "An alias in the TypeScript configuration only": "TypeScript would resolve it, Node.js and the bundler would not",
    "An npm package at once": "a registry and a publication for a library that changes with the product; it can come later, the import map then leads to the package",
    "A link to the library under node_modules": "the TypeScript compiler refuses a module of TypeScript found there",
    "Links to the language beside the releases": "the TypeScript compiler keeps the linked path, and would read the kinds twice",
  },
  serves: [WrittenOnce],
  appliedBy: [Project, Laws, WriteManifest, Release, ReleaseIsSettled, LibraryReleaseNames],
})

/**
 * A package is used by its name
 * Every package names what it uses, the language included: #trame/kernel and #trame/kinds/… as #std/…; where each name
 * leads is the project's import map, and where the package comes from is a port with its strategies.
 */
export const PackagesByName = adr({
  owner: "trame",
  context: "Projects lived inside Trame's repository and reached its language by relative paths (../../kinds, ../../../trame/kernel): none could move out, a release had to write its imports again, and nothing in a project said which generation's language it was written in.",
  consequences: "A project names the language as it names a library: its import map, written by trame manifest, leads #trame/kernel and #trame/kinds/* to the generation it pins, through a link under .trame/ that an advance moves with the pin. Its kinds and views are the language's, from the engine that reads it, and those it names besides. The language's home, Trame's repository, reaches them where they are; the engine leads TypeScript to the files where they are, never through a link (g88). A relative import that leaves its package refuses the build and says the name to write (g89). trame init starts a project already named so. Where a package comes from is std's port PackageSources: a local path now, a registry later.",
  rejected: {
    "Relative paths between packages": "they hold only while the packages sit side by side, and a frozen copy reaches whatever is there then",
    "A path mapping in each project's compiler options": "the program that runs the graph would not read it; the import map is what Node.js and TypeScript both read",
    "Trame installed from a registry at once": "a publication at each generation while the language changes with each one; the registry is the second strategy of the same port",
  },
  serves: [WrittenOnce],
  appliedBy: [Project, WriteManifest, PackagesByOrigin, PackagesByTheirOrigin, Advance, Laws, Init],
})

/**
 * A product is delivered by a node of the graph
 * How a component reaches the people who use it is a delivery (kind delivery): the component, the environment it is
 * assembled for, a target, where it is written. trame deliver writes it; a new target is a new word of DeliveryTarget
 * and what trame deliver does for it.
 */
export const DeliveredByTheGraph = adr({
  owner: "trame",
  context: "An application is opened in a browser, then installed on phones: the steps from the graph to what people open (assemble, bundle, wrap in a document, then a web application and Capacitor) were nowhere, and each product would have written them in a script.",
  consequences: "The first target is a page a browser opens as it is: the component is assembled for its environment as trame assemble does, its program bundled with the page's bundler settings, its style sheets written after the variables they use, in one document with its language and its title. A delivery is refused while the graph is in error; its component must run in its environment.",
  rejected: {
    "A script beside the graph": "each product would write its own, and nothing would say what reaches people",
    "The page Trame writes for its graph": "it carries a compiled graph and its explorer: a product's page carries the product",
  },
  serves: [ExecutableSpecification],
  appliedBy: [Deliver, DeliveredStyle],
})

/**
 * The data a product carries is a dataset
 * Rows a product carries (an app's poses, its sequences) are a node of the graph: typed rows, the key that names each,
 * the rules each keeps, the languages its texts are written in; a review is evidence tied to what it saw.
 */
export const DataAsDatasets = adr({
  owner: "trame",
  context: "An app carries content written by some and checked by others, in several languages: as nodes, each pose would have been code; as loose files, nothing would check a row, say which text lacks a language, or know that a validated row has changed since.",
  consequences: "A dataset (kind dataset) holds its rows as a typed value, so the TypeScript compiler checks each row against its type; its rules run on each row at every build, and a broken one is an error naming the row; a text in several languages is an object keyed by the languages offered, and each must be there. A review is dated evidence on the dataset (the row, the language, who, and the fingerprint of what was seen): it holds while the row, in that language, still has that fingerprint, which the engine gives the kinds (lib.fingerprint). The dataset's status is held when every row is approved in every language. Wired as a dependency, it gives its rows, frozen into the program like any value.",
  rejected: {
    "A node per row": "content would be code, and a person who checks a text would read the graph",
    "JSON files read by the engine": "no type checks the rows; TypeScript does for typed rows, and the same rules can check a downloaded update",
    "A review as a field of the row": "the content would change when it is reviewed, and the fingerprint with it",
  },
  serves: [SingleSource],
  appliedBy: [Fingerprints, GraphApi],
})

/**
 * A version ships through the graph
 * What makes a version available is declared in the project's graph: the artefacts it produces and what produces them
 * (kind artifact), the checks a scenario in memory cannot make, run by a program of the SDLC or made by hand and signed
 * by a role (kind check), the reviews and the role that gives them (kinds review and role), and the shipment that
 * requires them and the programs that deploy it (kind shipment). trame ship and trame evidence record what was found,
 * attributed to a person and tied to the fingerprint of what was seen; the next build reads it.
 */
export const ShippedThroughTheGraph = adr({
  owner: "trame",
  context: "Two products ship differently (a page placed where it is served, an engine frozen into a generation) and their pipelines lived in scripts and in their authors' heads: nothing said what had been checked, by whom, on which version, nor why a version could go.",
  consequences: "A shipment holds when each obligation holds; trame ship builds its artefacts, runs its checks, records the evidence (in the evidence directory, one file of the SDLC), refuses while an obligation does not hold and names its owner, deploys with the programs the graph names (assembled for the shipment's environment, tested in memory like any code), and writes a dossier. Evidence is an attribution today (who, when, on which fingerprint); a signature type in the graph can ask for more. Each project chooses its own obligations: the language gives the kinds, the project its SDLC.",
  rejected: {
    "A continuous integration service's configuration": "the steps and their reasons would live outside the graph, which would not know what was checked; such a service can run trame ship",
    "Checks as scenarios only": "a scenario runs in memory; opening the page delivered in a browser, or a phone in a hand, is evidence of another kind",
    "A review as an approval in a pull request": "it names neither what was seen nor in which language, and a later change does not undo it",
  },
  serves: [ExecutableSpecification],
  appliedBy: [Ship, RecordEvidence, SdlcEvidence, ShippingRecords, ShipOnlyWhatHolds, NextGeneration, CandidateKeepsTheLaws],
})

/**
 * Who acts is declared
 * The people, the agents and the machines that act in a project are actors of its graph (kind actor, in the language):
 * a person, a team of actors, an agent that acts for people, a machine. An owner, a role's people, the evidence given
 * name one of them by its handle; a name nobody declares is an error.
 */
export const ActorsDeclared = adr({
  owner: "trame",
  context: "An owner, a role's people and the evidence given were texts nobody checked: a typo made a new person, a team (trame) was no one in particular, and nothing could say that Claude acts for ghalaax, or a runner for whoever started it (C4).",
  consequences: "The language holds the kind actor (its handle, what it is, a team's members, its identities elsewhere). The compiler checks each owner of the project's nodes against the actors its graph declares, its own and its libraries' (owner-undeclared); a role checks its people (person-undeclared); an actor declared twice must say the same thing (actor-declared-twice). A project that declares none is told once (actors-undeclared). Trame's repository declares its people once, in the library team, which every project of it imports; trame init declares whoever starts a project. Evidence given on someone's behalf comes next.",
  rejected: {
    "Composing: a vocabulary of the people": "a word has no members, no identity elsewhere, and cannot say for whom it acts",
    "Composing: the people of a role": "a role says who may sign a kind of evidence; who owns a node is not a role, and a team is not a list of signatures",
    "Owners as edges to actors": "every node of every project would change its owner field at once; a text checked against the actors says the same",
  },
  serves: [ExecutableSpecification],
  appliedBy: [Compiler, Init],
})

/**
 * The words are in catalogs
 * What a part of the product says to people, in a terminal or a document, is written in a message catalog, in the
 * decided language; code calls its messages by name.
 */
export const WordsInCatalogs = adr({
  owner: "trame",
  context: "Words people read change for reasons code does not know (a clearer phrasing, another language), and they hold literals by nature.",
  consequences: "A catalog's text is what it declares: it is not a literal to declare. The page, which runs where nothing is wired, calls the catalog of libs/documents' renderers directly. The reader and the checks of a body hold it: a sentence written in a body is a literal, an error.",
  rejected: { "Texts in the code": "a sentence to change would mean code to change, and no language could replace another" },
  serves: [SingleSource],
  appliedBy: [
    SyntaxReader, BodyChecks,
    CompilerMessages, DriverMessages, LawMessages, ViewMessages, OutputMessages, CommandMessages, AdvanceMessages, PlatformMessages,
    ScenarioMessages,
  ],
})

// The decisions behind the choices (E3, the law of choices) -------------------------------------------------------------
//
// A technical choice is code, free to change; the decision behind it is an architecture decision of the project that
// applies it, stated, frozen once the project publishes: its own reasons, or a library's it adopts.

/**
 * What a command does is played in memory first
 * Every program Trame runs (the engine's commands, the programs of its SDLC) is played by scenarios before it runs on a
 * machine: in memory, over the disk as it is, with the doubles a scenario answers (the processes, the server, the
 * repository, the settings of std's commands, the add-ons in an order of their own).
 */
export const PlayedInMemoryFirst = adr({
  owner: "trame",
  context: "A command writes files, starts programs and calls GitHub: checked only on a machine, a mistake would be met after it did its harm, and only by whoever runs it.",
  consequences: "Each port a command touches has a realization in memory, chosen in the environment Test; a scenario reads back what a command wrote. What only a machine can show (a browser, GitHub, the machine's programs) is proven by a check of a shipment.",
  rejected: {
    "Scenarios on the disk": "a scenario would leave files behind, and two scenarios would read each other's",
    "Checks on a machine only": "played at each shipment rather than at each build, by whoever has the machine",
  },
  serves: [ExecutableSpecification],
  appliedBy: [FilesInMemoryOverTheDisk, SdlcInMemory, OurSettingsInTheScenarios, SampleAddOnsInOrder],
})

/**
 * A run is kept while what it reads is as it was
 * A scenario played, the reading of TypeScript, the examples of a syntax element are given back while the code they
 * wire and the files their project reads are as they were: on disk on a machine, where commands run as separate
 * processes, in the process in the scenarios, which leave nothing behind.
 */
export const RunsKept = adr({
  owner: "trame",
  context: "A build of Trame played its scenarios 2,030 times, a hundred of its hundred and forty seconds; a shipment compiled the same graph a dozen times with the same code (g74).",
  consequences: "A build after a change to one body plays again only the scenarios that wire it. Where a project compiled for a scenario lies in another's sources, its runs are kept beside that other (g126). Deleting the runs only costs time.",
  rejected: {
    "Playing every scenario at every compilation": "the same code on the same files gives the same result; a shipment took thirty-six minutes",
    "A server that keeps them": "one more process to start, for what files under the project do",
  },
  serves: [ExecutableSpecification],
  appliedBy: [RunsByWhatTheyRead, RunsKeptOnDisk, RunsKeptInTheProcess],
})

/**
 * A reading is kept by the code that reads
 * What TypeScript and tree-sitter read of a project is kept beside it under the code that read it (a body's own code,
 * since g169) and the files as they were: every process, build and engine that reads with the same code finds it, the
 * scenarios too (since g170).
 */
export const ReadingsKeptByTheirCode = adr({
  owner: "trame",
  context: "After a change to one body of the engine, a build of Trame took about four and a half minutes, as long as a build from nothing: its scenarios read the example and Poselia again with TypeScript and tree-sitter, about seventy seconds, since the scenarios kept their readings in the process only, and the engine its own by engine (g168).",
  consequences: "A reading is given back while the code that reads and the files it read are as they were, whichever process, build or engine asks: after an advance, the new engine reads only what its own code reads otherwise. A run (a scenario played) is still kept by engine on a machine and in the process in the scenarios: the code of the whole engine plays it, which its key does not name. The code that reads names its language and its prelude too: a change to a kind reads everything again.",
  rejected: {
    "Readings kept by engine, as runs are": "every advance and every change to a body of the engine read everything again",
    "Readings kept under the code of the whole engine": "a change to any body of the engine is another engine: the scenarios would read everything again after each",
    "The scenarios' runs kept on disk too": "a scenario's run depends on the whole engine that plays it, which its key does not name",
  },
  serves: [ExecutableSpecification],
  appliedBy: [ReadingsKeptOnDisk],
})

/**
 * Types checked by TypeScript 7
 * The errors of a project's program are found by TypeScript 7, the compiler rewritten in Go, in a process of its own;
 * the declarations are still read by TypeScript 6, in the engine's process (B3).
 */
export const TypesCheckedByTypeScriptSeven = adr({
  owner: "trame",
  context: "Checking the types of Trame's graph took five seconds of TypeScript 6 at each build that changed its code, in the engine's process, which also reads the declarations. TypeScript 7 checks it in under a second, but in a process of its own: each question asked of its checker crosses to it (0.07 ms, against 0.015 ms in the engine's process), and the static reading asks its questions one by one.",
  consequences: "The check is a port of its own (TypeChecking): TypeScript 6's strategy in the engine's process, TypeScript 7's in a process of its own, chosen in Local and Test. The reading stays with TypeScript 6 until it asks its questions together. TypeScript 7 is installed beside TypeScript 6 under a name of its own (typescript7, at its release candidate); it reads the engine's options and files as the project's configuration, which trame manifest writes into tsconfig.json for the editors.",
  rejected: {
    "Everything through TypeScript 7, behind a facade": "the reading asks thousands of questions one by one: what the check saves, the crossings would spend",
    "TypeScript 6 for the check": "five seconds at each build that changes code",
    "Waiting for TypeScript 7.1's release": "its candidate checks Trame's projects as TypeScript 6 does, today",
    "The project's own tsconfig.json, read from the disk": "a project compiled in a scenario has none, and a file an editor changed would loosen what the engine checks",
  },
  serves: [ReplaceableTechnology],
  appliedBy: [TypeChecking, CheckedByTypeScriptSix, CheckedByTypeScriptSeven, TypesCheckedOutsideTheEngine, TypeScriptSevenPackage],
})

/**
 * Evidence is sealed as its project chooses
 * Each record of evidence is sealed by the first of the project's ways that can for its signer, then the engine's: by
 * the key git signs with when its signer declares it, by attribution otherwise; the engine checks every record by the
 * way it names (C4, since g161; by attribution alone since g72).
 */
export const EvidenceSealed = adr({
  owner: "trame",
  context: "The evidence of the SDLC is a file anyone can edit: a record changed by hand would count as if the engine had written it (g72). An attribution tells it, and proves no one's identity; a person who signs their commits by key could not sign their evidence.",
  consequences: "A record that no longer holds its seal, or holds a key its signer never declared, is an error naming it. Trame's people declare their public keys on their actors, each their own; an agent and a runner of GitHub seal by attribution. Each merge into main checks the keys declared against those GitHub publishes (KeysAsPublished).",
  rejected: {
    "Attribution alone, a law": "how evidence is signed is a project's strategy",
    "No seal, a rule in AGENTS.md": "a rule nobody checks protects nothing",
  },
  serves: [ExecutableSpecification],
  adopts: [SealedByTheWaysChosen, KeysCheckedWherePublished],
  appliedBy: [OurWaysOfSealing, SealedInTheScenarios, EveryWayChecked, GitsKeyAtHand, NoKeyInTheScenarios, OurKeysOnGitHub],
})

/**
 * An amendment sits beside the value it changes
 * trame amend, and the page in trame dev, write an amendment into the module that declares the value, after it: whoever
 * reads the module sees the value and what changed it.
 */
export const AmendmentsBesideTheirValue = adr({
  owner: "trame",
  context: "Every value of the graph can be amended from the page or the command line (A4); where the amendment goes decides who sees it.",
  consequences: "Where amendments go is the port Amendments: in the sources now; once the repository is where work is published, another realization.",
  rejected: { "A file of amendments apart": "the amendment would sit far from the value it changes, where nobody reading the module sees it" },
  serves: [SingleSource],
  appliedBy: [AmendmentsInPlace],
})

/**
 * Every question of the machine is an add-on
 * What trame doctor asks is answered by add-ons (decided 25 November): the engine's own, chosen in its graph and asked
 * always, then the project's, which a provider's adapter or libs/machine offers and the project chooses.
 */
export const MachineQuestionsAsAddOns = adr({
  owner: "trame",
  context: "On 17 November a machine whose browsers had moved refused the check of the page, and trame doctor said nothing of it: what a project needs of its machine was not the engine's to know.",
  consequences: "A question lives with what needs it: the engine's with the engine, a provider's with its adapter, a command's with the command, the others in libs/machine. A check that runs doctor proves the project's add-ons.",
  rejected: { "Every question in the engine": "the engine would ask what only some projects need, and miss what a provider's version needs" },
  serves: [ExecutableSpecification],
  appliedBy: [EngineQuestions, WhatTheMachineMustHave],
})

/**
 * Trame's SDLC runs with std's tooling
 * The programs of Trame's SDLC reach files, a browser and GitHub through std's ports, realized once in std: on the
 * machine by its adapters (the engine's process, the disk, Playwright, GitHub's command line, its automatic merge), in
 * memory in the scenarios. Trame adopts std's decisions on its tooling and on its repository.
 */
export const SdlcWithStdTooling = adr({
  owner: "trame",
  context: "Trame's SDLC opens pages, sets its repository and merges pull requests, as every project's does: std realizes each provider once.",
  consequences: "A session of Claude Code merges through its proxy (AutoMergeInASession), a machine through GitHub's GraphQL (AutoMergeOnTheMachine): two realizations of one port, chosen per environment.",
  rejected: { "Adapters of Trame's own": "each project would write them again, differently" },
  serves: [WrittenOnce],
  adopts: [ToolingAsPorts, RepositoryThroughItsApi],
  appliedBy: [SdlcOnTheMachine, RepositoryWorkOnAMachine, AutoMergeOnTheMachine, AutoMergeInASession],
})

/**
 * Trame runs the commands libraries offer
 * Opening a pull request, merging it, carrying a version across the repository (std's), what a build would change
 * (libs/commands'): Trame chooses them, with its decisions as their settings, and adopts the libraries' decision.
 */
export const CommandsFromLibraries = adr({
  owner: "trame",
  context: "Pull requests and propagations were done by hand, differently each time; the engine's commands reached its modules, out of every project's reach.",
  consequences: "A command a library offers changes with a release of the library; Trame's settings stay Trame's decisions. Chosen in Local, plan asks for no environment.",
  rejected: { "Commands of Trame's own": "any project of a repository opens pull requests and plans a build: written once, chosen by each" },
  serves: [WrittenOnce],
  adopts: [CommandsOfALibrary, CommandsTakenWhole],
  appliedBy: [CommandsOfStd, CommandsWrittenOnce],
})

/**
 * The engine is a provider, for Trame too
 * A command, a language of a library, reach the engine through std's ports of its primitives, which the engine
 * realizes through its API (E3): Trame adopts std's decision, for the commands it takes and the languages it reads.
 */
export const EngineProvidesForTrame = adr({
  owner: "trame",
  context: "Trame is the engine's home: its own commands could reach the engine's modules directly, which a project's command cannot.",
  consequences: "What Trame's commands and std's languages reach of the engine is what any project's reach: the API the language defines.",
  rejected: { "Direct access for Trame": "the commands written once would not run elsewhere as they run here" },
  serves: [WrittenOnce],
  adopts: [EngineAsAProvider],
  appliedBy: [CommandsWrittenOnce, StdLanguagesRead],
})

/**
 * A rule's cases are measured
 * Its acceptance criteria, and the examples of a rule that constrains another, are played inside the measure, as a
 * scenario is: they are the cases of the rule (since g164).
 */
export const RulesCasesMeasured = adr({
  owner: "trame",
  context: "A rule's acceptance criteria and the examples of a rule that constrains another are the cases its owner wrote to play it, but only the scenarios were measured (g156): a way of a rule that only its criteria took was warned as untested, and its limits had to be written again as a scenario.",
  consequences: "The cases of a rule are played inside a measure of the code they run where the project is measured (the graph's measured), and what they counted is added to what the scenarios counted, under the node that plays them; nothing is kept, since they are played at every build. A rule its cases play is judged as code a scenario verifies: a way of one of its branches nothing took warns its owner.",
  rejected: {
    "The scenarios only": "a rule's limits written twice, as its criteria and again as a scenario",
    "Kept as a scenario's run is": "criteria are played at every build in no time, and nothing records the rules a criterion calls besides the one it accepts",
  },
  serves: [ExecutableSpecification],
  appliedBy: [GraphApi, Compiler],
})

/**
 * A scenario decides for itself
 * A scenario may give a decision a value of its own, wired in its run only: the way a decided flag is not set to is
 * played (since g164).
 */
export const ScenariosDecideForThemselves = adr({
  owner: "trame",
  context: "A branch on a decided flag or threshold is code too (BranchesTested asks both its ways), but a decision has one value: no scenario could play the way it is not set to, and the code that way stayed code nobody ran.",
  consequences: "A scenario names the decisions it gives a value of its own, each with that value, typed as the decision's (given, decides). Its run wires them so, in a fresh session, whatever depends on them receiving that value; the project's value is unchanged everywhere else. Its card and the decision's say it.",
  rejected: {
    "The flag passed as data": "each caller would read the decision for the node that branches on it, node by node",
    "Decided flags left out of BranchesTested": "a flag people decide switches code too (g156)",
    "An amendment in force for a scenario": "an amendment changes what people decided, at a date, and is approved by its owner: a scenario's value is a case, not a decision",
  },
  serves: [ExecutableSpecification],
  appliedBy: [Wiring, GraphApi, Compiler],
})
