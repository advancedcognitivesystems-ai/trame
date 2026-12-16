// The words of the views: their titles, their introductions, their headings, what they say of the graph.
// A catalog of the language (catalog "Words of the views"): a view writes no text of its own, it says it through this.
// A sentence that holds pieces (a reference, a date, a code) returns them where the language places them, with its
// punctuation; a count says its noun, singular or plural, as the language does.

import { plurals, type Inline } from "../trame/kernel"

/** This catalog is written in British English: its counts follow the plural rules of that language. */
const plural = plurals("en-GB")

const body = () => ({

  // adrs -------------------------------------------------------------------------------------------------------

  adrsArchitectureDecisions: () => "Architecture decisions",
  adrsTheGraphRecordsNoArchitectureDecision: () => "The graph records no architecture decision.",
  adrsDecision: () => "Decision",
  adrsAppliedBy: () => "Applied by",
  adrsTheChoicesThatShapeTheProduct: () => "The choices that shape the product without being values, in force on ",
  adrsWhyEachWasTakenWhatWas: () => ": why each was taken, what was rejected, and the nodes that apply it.",
  adrsHeldByTheNodesThatApply: (count: number, held: number) => `${plural(count, { one: "architecture decision", other: "architecture decisions" })}, ${held} held by the nodes that apply them`,
  adrsUnknown: () => "unknown",

  // assembly ---------------------------------------------------------------------------------------------------

  assemblyAssembly: () => "Assembly",
  assemblyCannotBeAssembledIn: (p0: unknown) => `Cannot be assembled in "${p0}"`,
  assemblyItsValueReadAtStartup: () => "its value (read at startup)",
  assemblyItsBody: () => "its body",
  assemblyItsRealizations: () => "what its realizations give, in the order chosen",
  assemblyDependsOn: () => "Depends on",
  assemblyImplements: () => "Implements",
  assemblyImplementedBy: () => "Implemented by",
  assemblyDeclaredEffects: () => "Declared effects",
  assemblyTheWiringIn: (p0: unknown) => `The wiring in "${p0}"`,
  assemblyBuildOrder: () => "Build order",
  assemblyGives: () => "Gives",
  assemblyReceives: () => "Receives",
  assemblyAssembly2: (p0: unknown) => `Assembly · ${p0}`,
  assemblyTrameAssemble: () => "trame assemble",
  assemblyNone: () => "none",
  assemblyBuiltAndWired: (nodes: number, ports: number) => `${plural(nodes, { one: "node built", other: "nodes built" })}, ${plural(ports, { one: "port wired", other: "ports wired" })}`,
  assemblyIntroduction: (component: Inline, date: Inline, entries: readonly Inline[], command: Inline): Inline[] => [
    "What ", component, " becomes in each environment, with the graph of ", date, ". Entry points: ", ...entries, ". ", command,
    " writes this plan into a program; nothing in it is chosen at startup.",
  ],

  // choices ----------------------------------------------------------------------------------------------------

  assemblyPort: () => "Port",
  choicesTechnicalChoices: () => "Technical choices",
  accessWhoMayCall: () => "Callers",
  accessIntro: () => "Who may call each entry point, from where, and the records it reaches that belong to someone, as of ",
  accessIntroMore: () =>
    ". Its audience says who may call it; its trigger says where from. Records that belong to a person or a tenant ask an audience that carries that identity, or one that reaches every owner's records; until identification comes (C7), nothing checks who calls.",
  accessNone: () => "The graph has no entry point.",
  accessEntryPoint: () => "Entry point",
  accessFor: () => "For",
  accessFrom: () => "Called from",
  accessOwned: () => "Records it reaches that belong to someone",
  accessOwnedIn: (identities: string, environments: string) => ` (${identities}; in ${environments})`,
  accessSummary: (entries: number, audiences: number, owned: number) =>
    `${plural(entries, { one: "entry point", other: "entry points" })} for ${plural(audiences, { one: "audience", other: "audiences" })}; ${plural(owned, { one: "of them reaches", other: "of them reach" })} records that belong to someone`,
  choicesTheGraphMakesNoTechnicalChoice: () => "The graph makes no technical choice: each implementation names the environments it serves.",
  choicesPattern: () => "Pattern",
  choicesFollowedBy: () => "Followed by",
  choicesWhatAnswersEachPortInEach: () => "What answers each port in each environment on ",
  choicesATechnicalChoiceSaysWhatIt: () => ": a technical choice says what it chooses, where, the patterns it follows, why, and what it rejected. The code that uses a port never names what answers it.",
  choicesForIn: (choices: number, ports: number, environments: number) =>
    `${plural(choices, { one: "technical choice", other: "technical choices" })} for ${plural(ports, { one: "port", other: "ports" })}, in ${plural(environments, { one: "environment", other: "environments" })}`,

  // history ----------------------------------------------------------------------------------------------------

  historyHistory: () => "History",
  historyPublished: () => " · published",
  historyNotPublishedYet: () => " · not published yet",
  historyWhatItClaims: () => "What it claims",
  historyBefore: () => "Before",
  historyAfter: () => "After",
  historyWhatIsClaimedOnIt: () => "What is claimed on it",
  historyInForceOn: (p0: unknown) => `In force on ${p0}`,
  historyHistory2: (p0: unknown) => `History · ${p0}`,
  historyRepealed: () => "repealed",
  historyIntroduction: (node: Inline, date: Inline): Inline[] => ["What the code says about ", node, ": what was claimed, in the order of the code, and what remains of it on ", date, "."],

  // impact -----------------------------------------------------------------------------------------------------

  impactImpact: () => "Impact",
  impactImpact2: (p0: unknown) => `Impact · ${p0}`,
  impactNothingDependsOn: (p0: unknown) => `Nothing depends on "${p0}"`,
  impactIntroduction: (node: Inline, date: Inline): Inline[] => ["What depends on ", node, ", directly or not, on ", date, "."],
  impactDependOn: (count: number, title: string, blocked: number) =>
    `${plural(count, { one: "node depends", other: "nodes depend" })} on "${title}"${blocked ? `, including ${blocked} blocked or violated` : ""}`,
  impactToLookAt: (nodes: readonly Inline[]): Inline[] => ["To look at: ", ...nodes, "."],

  // index ------------------------------------------------------------------------------------------------------

  indexProject: () => "Project",
  indexIntroduction: (date: Inline, command: Inline): Inline[] => ["The graph in force on ", date, ", generated by ", command, "."],
  indexLibraries: () => "Libraries",
  indexLibrariesIntroduction: () => "The libraries the project imports: their nodes take part in the graph, their documents and their issues are their own.",
  indexLibrary: () => "Library",
  indexLibraryAt: (name: string, version: string) => `${name} ${version}`,
  indexModules: () => "Modules",
  indexNodes: () => "Nodes",

  // layers -----------------------------------------------------------------------------------------------------

  layersLayers: () => "Layers",
  layersEachRankIsOneEdgeFurther: () => "Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.",
  layersIntroduction: (date: Inline): Inline[] => ["The graph in force on ", date, ", ordered by distance to the goals."],

  // module -----------------------------------------------------------------------------------------------------

  indexTrameBuild: () => "trame build",
  moduleModuleDocument: () => "Module document",
  moduleSrcTs: (p0: unknown) => `src/${p0}.ts`,
  moduleIntroduction: (date: Inline, command: Inline, source: Inline): Inline[] => [
    "The graph in force on ", date, ", generated by ", command, " from ", source, ". This document follows the code: to change it, change the code.",
  ],

  // overlaps ---------------------------------------------------------------------------------------------------

  overlapsClaims: () => "Claims",
  overlapsClaimedBy: () => "Claimed by",
  overlapsThereIsNoOverlapOn: () => "There is no overlap on ",
  overlapsNoValueIsClaimedByTwo: () => ": no value is claimed by two nodes at once.",
  overlapsTheValuesClaimedBySeveralNodes: () => "The values claimed by several nodes on ",
  overlapsAndHowEachOverlapWasSettled: () => ", and how each overlap was settled.",

  // owners -----------------------------------------------------------------------------------------------------

  ownersOwners: () => "Owners",
  ownersNotInForce: () => "not in force",
  ownersToDecide: () => "to decide",
  ownersToDecideOrSettle: () => "To decide or settle",
  ownersErrors: () => "Errors",
  ownersToWatch: () => "To watch",
  ownersOwns: () => "Owns",
  ownersNothingToDecideOrWatch: () => "Nothing to decide or watch.",
  ownersState: () => "State",
  ownersWhatEachPersonMustDecideSettle: () => "What each person must decide, settle or watch on ",
  ownersAndWhatTheyOwn: () => ", and what they own.",
  ownersUnassigned: () => "unassigned",
  ownersHeldBy: () => "Held by",
  ownersNobodyHoldsIt: () => "nobody yet, until whoever owns the role names its people in the graph",
  ownersHolds: () => "Holds the roles",
  ownersToGive: () => "What it awaits, and how to give it",
  ownersAPerson: () => "<name>",
  ownersCheckCommand: (node: string, person: string) => `trame evidence ${node} passed --by ${person}`,
  ownersRowCommand: (dataset: string, person: string) => `trame evidence ${dataset} passed --by ${person} --subject <row> --language <language>`,

  // review -----------------------------------------------------------------------------------------------------

  historyTarget: () => "Target",
  historyPath: () => "Path",
  historyOutcome: () => "Outcome",
  historyWholeNode: () => "(whole node)",
  historyInForce: () => "in force",
  historyDeclared: () => "Declared",
  historyBy: () => "By",
  historySource: () => "Source",
  ownersKind: () => "Kind",
  reviewBranchReview: () => "Branch review",
  reviewNothingIsPublishedYetTheWhole: () => "Nothing is published yet: the whole graph is under review. ",
  reviewNpmRunPublish: () => "npm run publish",
  reviewFreezesTheCurrentState: () => " freezes the current state.",
  reviewTheNewDeclarationsRedefineNothingThat: () => "The new declarations redefine nothing that is published.",
  reviewRequested: () => "Requested",
  reviewInForceOn: () => ", in force on ",
  reviewWithTheBranch: () => " with the branch: ",
  reviewWhatTheBranchRedefines: () => "What the branch redefines",
  reviewToCheckBeforeMerging: () => "To check before merging",
  reviewTheBranchAddsNoHoleAnd: () => "The branch adds no hole and no error, and touches no published declaration.",
  reviewNewDeclarations: () => "New declarations",
  reviewDeclaration: () => "Declaration",
  reviewIntroduction: (lock: Inline, date: Inline): Inline[] => ["What the declarations that are not published yet add to the published graph (", lock, "), as of ", date, "."],
  reviewSummary: (fresh: number, affected: number, overlaps: number, blocking: number) =>
    `${plural(fresh, { one: "new declaration", other: "new declarations" })} · ${plural(affected, { one: "published declaration affected", other: "published declarations affected" })} · ${plural(overlaps, { one: "overlap", other: "overlaps" })} · ${plural(blocking, { one: "blocking hole added", other: "blocking holes added" })}`,

  // schedule ---------------------------------------------------------------------------------------------------

  historyOwner: () => "Owner",
  scheduleSchedule: () => "Schedule",
  scheduleAllTheDatesOfTheGraph: () => "All the dates of the graph, around ",
  scheduleEntriesIntoForceEndsAndPlanned: () => ": entries into force, ends, and planned checks and reviews.",
  scheduleDate: () => "Date",
  scheduleWhen: () => "When",
  scheduleWhatHappens: () => "What happens",
  scheduleDateOfTheGraph: () => "date of the graph",
  scheduleToday: () => "today",
  scheduleRelative: (days: number) => (days === 0 ? "today" : days > 0 ? `in ${plural(days, { one: "day", other: "days" })}` : `${plural(-days, { one: "day", other: "days" })} ago`),
  scheduleSummary: (past: number, upcoming: number, next?: { date: string; title: string }) =>
    `${plural(past, { one: "past date", other: "past dates" })} · ${plural(upcoming, { one: "upcoming date", other: "upcoming dates" })}${next ? ` · next: ${next.date}, "${next.title}"` : ""}`,

  // snapshot ---------------------------------------------------------------------------------------------------

  snapshotSnapshot: () => "Snapshot",
  snapshotStillOpen: () => "Still open",
  snapshotTheExactStateExpectedOn: () => "The exact state expected on ",
  snapshotWithoutHistoryTheValuesInForce: () => ", without history: the values in force, without the amendments that produced them.",

  // summary ----------------------------------------------------------------------------------------------------

  adrsStatus: () => "Status",
  assemblyNode: () => "Node",
  historyOverlaps: () => "Overlaps",
  indexModule: () => "Module",
  indexOpenIssues: () => "Open issues",
  summaryBuildSummary: () => "Build summary",
  summaryContents: () => "Contents",
  summaryStatuses: () => "Statuses",
  summaryCount: (count: number, label: string) => `${count} ${label}`,
  summaryTitle: (date: string, modules: number, nodes: number, edges: number, inferred: number, computed: number) =>
    `trame build · ${date} · ${plural(modules, { one: "module", other: "modules" })} · ${plural(nodes, { one: "node", other: "nodes" })} · ${plural(edges, { one: "edge", other: "edges" })}, ${inferred} of them inferred from the code${computed ? ` and ${computed} computed` : ""}`,

  // timeline ---------------------------------------------------------------------------------------------------

  timelineTimeline: () => "Timeline",
  timelineTheBarsAreThePeriodsOf: () => "The bars are the periods of validity, and the marks are the deadlines and reviews. The line marks the date of the graph.",
  timelineIntroduction: (date: Inline): Inline[] => ["What comes into force, stops or reaches its deadline, around ", date, "."],

  // why --------------------------------------------------------------------------------------------------------

  // explain ----------------------------------------------------------------------------------------------------

  explainExplain: () => "Explain",
  explainTitle: (title: string) => `Explain · ${title}`,
  explainIntroduction: (node: Inline, date: Inline): Inline[] => [
    "Everything the graph says of ", node, " on ", date, ": what it is, why it is there, what was decided about it, what holds it, what depends on it.",
  ],
  explainWhatItIs: () => "What it is",
  explainKind: () => "Kind",
  explainOwner: () => "Owner",
  explainDeclared: () => "Declared",
  explainPublished: () => "Published",
  explainYes: () => "yes",
  explainNotYet: () => "not yet",
  explainStatus: () => "Status",
  explainNoStatus: () => "none: nothing proves it here",
  explainWhyItIsThere: () => "Why it is there",
  explainAGoal: () => "It is a goal: what the other nodes are there for.",
  explainPath: (steps: readonly Inline[]): Inline[] => ["Its shortest path to a goal: ", ...steps.flatMap((s, i) => (i ? [" → ", s] : [s])), "."],
  explainNoGoal: () => "It leads to no goal: nothing says what it is there for.",
  explainServes: (nodes: readonly Inline[]): Inline[] => ["It serves ", ...nodes, "."],
  explainApplies: (nodes: readonly Inline[]): Inline[] => ["It applies ", ...nodes, ": the architecture decisions it follows."],
  explainWhatWasDecided: () => "What was decided about it",
  explainReads: (nodes: readonly Inline[]): Inline[] => ["It reads what people decided or a text publishes: ", ...nodes, "."],
  explainReadsNothing: () => "It reads no decision, standard, vocabulary nor catalog.",
  explainAmended: (count: number, nodes: readonly Inline[]): Inline[] => [`${plural(count, { one: "amendment", other: "amendments" })} on it: `, ...nodes, "."],
  explainRepealed: (by: Inline): Inline[] => ["It is repealed by ", by, "."],
  explainWhatHoldsIt: () => "What holds it",
  explainVerifiedBy: (nodes: readonly Inline[]): Inline[] => ["Verified by ", ...nodes, "."],
  explainLatest: (what: readonly Inline[], date: Inline, by: readonly Inline[]): Inline[] => ["The latest evidence: ", ...what, ", on ", date, ...(by.length ? [", by ", ...by] : []), "."],
  explainNoEvidence: () => "No evidence was given on it.",
  explainWhatDependsOnIt: () => "What depends on it",
  explainDependents: (count: number, nodes: readonly Inline[]): Inline[] => [`${plural(count, { one: "node depends", other: "nodes depend" })} on it directly: `, ...nodes, ". The view impact follows them all."],
  explainNothingDepends: () => "Nothing depends on it.",
  explainOpenIssues: () => "Its open issues",
  explainNoIssue: () => "None.",
  explainBuilt: () => "built",
  explainCheckPassed: () => "check passed",
  explainCheckFailed: () => "check failed",
  explainApproved: () => "approved",
  explainChangeAsked: () => "change asked",
  explainDeployed: () => "deployed",
  explainShipped: () => "shipped",
  explainGiven: () => "given",
  explainThrough: (agents: string): Inline[] => [", through ", agents],

  whyWhy: () => "Why",
  whyWhy2: (p0: unknown) => `Why · ${p0}`,
  whyTheShortestPathFrom: () => "The shortest path from ",
  whyToAGoal: () => " to a goal.",
  whyIsAGoalItIsThe: () => " is a goal: it is the reason the rest exists.",
  whyIsConnectedToNoGoal: () => " is connected to no goal.",


  // journal ------------------------------------------------------------------------------------------------------
  journalJournal: () => "Journal",
  journalIntroduction: (date: Inline): Inline[] => [
    "What happened to the project, day by day, the latest first, up to the date of the graph (", date,
    "): the versions released, and the evidence given, each with the node it is about and who gave it.",
  ],
  journalNothing: () => "Nothing was released and no evidence was given yet.",
  journalSummary: (days: number, released: number, given: number): Inline[] => [
    plural(days, { one: "day", other: "days" }), " · ", plural(released, { one: "version released", other: "versions released" }), " · ",
    plural(given, { one: "piece of evidence", other: "pieces of evidence" }),
  ],
  journalWhat: () => "What",
  journalBy: () => "By",
  journalThrough: (agents: string): Inline[] => [`, through ${agents}`],
  journalReleased: (version: string) => `Released as ${version}`,
  journalBuilt: () => "Built",
  journalCheckPassed: () => "Check passed",
  journalCheckFailed: () => "Check failed",
  journalApproved: () => "Reviewed and approved",
  journalChangeAsked: () => "Reviewed, a change asked",
  journalDeployed: () => "Deployed",
  journalShipped: () => "Shipped",
  journalGiven: () => "Evidence given",

  // pipelines ----------------------------------------------------------------------------------------------------

  pipelinesPipelines: () => "Pipelines",
  pipelinesIntroduction: (date: Inline): Inline[] => [
    "What trame ship runs for each shipment on ", date,
    ", in order, as the engine computes it: its artefacts produced, the checks a program makes, the obligations to prove, the programs that deploy it, the dossier.",
  ],
  pipelinesNone: () => "The graph declares no shipment (kind shipment).",
  pipelinesNotComputed: () => "This engine does not compute pipelines: g63 and later do.",
  pipelinesShips: (title: string) => `${title} ships: every obligation holds.`,
  pipelinesWaits: (title: string, held: number, total: number) =>
    `${title} does not ship yet: ${held} of ${plural(total, { one: "obligation", other: "obligations" })} ${held === 1 ? "holds" : "hold"}.`,
  pipelinesWhere: (target: string, environment: Inline | undefined): Inline[] =>
    [`For the target ${target}`, ...(environment ? ["; its programs are assembled for ", environment] : []), "."],
  pipelinesCannotRun: () => "What keeps it from running:",
  pipelinesElsewhere: (files: readonly Inline[]): Inline[] => ["Run elsewhere by ", ...files, ", written from this pipeline by trame ship."],
  pipelinesFigure: (stages: string) => `Its steps, one rank per stage: ${stages}.`,
  pipelinesStage: () => "Stage",
  pipelinesStep: () => "Step",
  pipelinesRunBy: () => "Run by",
  pipelinesStatus: () => "Status",
  pipelinesLatest: () => "Latest evidence",
  pipelinesProduce: () => "produce",
  pipelinesCheck: () => "check",
  pipelinesProve: () => "prove",
  pipelinesDeploy: () => "deploy",
  pipelinesRecord: () => "record",
  pipelinesPassed: () => "passed, ",
  pipelinesFailed: () => "failed, ",
  pipelinesEvidence: (at: Inline, by: string): Inline[] => [at, ` by ${by} `],
  pipelinesThrough: (by: string, agents: string) => `${by}, through ${agents}`,
  pipelinesItself: () => "itself",
  pipelinesByHand: () => "by hand",
  pipelinesTheEngine: (command: string) => `trame ${command}`,
  pipelinesPromoted: () => "promoted, as shipped first by ",
  pipelinesSignedBy: () => ", signed by ",
  pipelinesReviewedBy: () => "reviewed by ",
  pipelinesCommand: (id: string) => `trame ship ${id} --by <name>`,
  pipelinesWhy: () => "Why",
  pipelinesFoundations: (problems: number) =>
    problems === 0 ? "The foundations" : `The foundations (${plural(problems, { one: "problem", other: "problems" })})`,
  pipelinesFoundationsWhy: () => "every shipment: no literal in a body, a sound graph",
  pipelinesVia: () => " via ",
  pipelinesDeclared: () => "the shipment",

  // claims --------------------------------------------------------------------------------------------------------

  claimsNotInForceOn: (date: string) => `not in force on ${date}`,
  claimsApplied: (reason?: string) => (reason ? `applied (${reason})` : "applied"),
  claimsReplacedBy: (by?: Inline): Inline[] => ["replaced by ", ...(by ? [by] : [])],
  claimsDiscardedInFavourOf: (winners: readonly Inline[], reason?: string): Inline[] => ["discarded in favour of ", ...winners, ...(reason ? [` (${reason})`] : [])],
  claimsToBeSettledBy: (contested: Inline, arbiter?: Inline): Inline[] => [contested, ", to be settled by ", arbiter ?? "an owner yet to be named"],

  // switches (since g155) --------------------------------------------------------------------------------------

  switchesTitle: () => "Switches",
  switchesUnread: () => "This engine does not read the branches of bodies: a generation from g155 reads them.",
  switchesNone: () => "No branch of the product's code is read: the language of its bodies leaves the check of branches unanswered, or they hold none.",
  switchesIntro: () => "Every branch of the product's code (each if, conditional expression, switch, logical operator outside a condition and catch), classed by what decides it, as of ",
  switchesIntroMore: () =>
    ". A word of a decision compared is a way of doing chosen inside a body: a strategy hidden there, refused until it is a strategy of a port that a binding chooses. The others are catalogued, the classes the product's scenarios must run both ways first.",
  switchesSummary: (branches: number, nodes: number, hidden: number) =>
    `${plural(branches, { one: "branch", other: "branches" })} in ${plural(nodes, { one: "body", other: "bodies" })}; ${plural(hidden, { one: "strategy", other: "strategies" })} hidden`,
  switchesClass: () => "Class",
  switchesMeaning: () => "What decides it",
  switchesCount: () => "Branches",
  switchesNode: () => "Node",
  switchesPlace: () => "Place",
  switchesTest: () => "Test",
  switchesCondition: () => "Condition",
  switchesDecidedBy: () => "Decided by",
  switchesRun: () => "Run by the scenarios",
  switchesRunBothWays: () => "Run both ways",
})

export type Api = ReturnType<typeof body>
export default body
