/** Trame · Branches */

import { code, BranchClass, DependencyGives, KindName, Severity } from "../trame/kernel"
import { decision } from "../kinds/decision"
import { fn } from "../kinds/function"
import { adr } from "../kinds/adr"
import { StrategiesOfTheirDomain, ExecutableSpecification } from "./product"
import { Counts } from "#std/algebra"

// What decides each branch of a body (since g155). TypeScript's analysis reads each if, conditional expression, switch,
// logical operator outside a condition and catch of a body, and what its condition reads of the body's parameters; the
// graph says what each parameter is. A branch is then classed by what decides it, in the order of what each class asks:
// the word of a decision compared (a strategy hidden in the body, refused), a decided value against data (a rule of the
// product), the product's data, a decided value alone (a flag, a threshold), what a port answers, the body's own
// workings. The view switches catalogues them; a decision's card says where it decides a branch.

/**
 * The branches of code
 * The kinds whose bodies are the product's code, which scenarios verify: an entry point, a function, an
 * implementation, a rule, a syntax element (since g167: a writer is given the settings of what it writes). Their
 * branches are classed; a scenario's, a catalog's or an amendment's are not.
 */
export const BranchesOfCode = decision<{ kinds: string[] }>({
  owner: "trame",
  value: { kinds: [KindName.entry, KindName.function, KindName.implementation, KindName.requirement, KindName.syntax] },
  rejected: {
    "Every body": "a scenario's branches are what verifies the code, a catalog's choose words: neither is a way of doing of the product",
    "Code without the syntax elements": "a writer is given the settings of the artefacts it writes, a decision: a word of it compared there was a way of doing nobody saw (until g167)",
  },
})

/**
 * What a dependency brings a branch
 * By the kind of the node the graph passes: what people decided (a decision, a dataset), what a port or an
 * implementation answers, what a function or a rule computes from what it is given; any other is a constant (a
 * standard, a vocabulary, a catalog, a structure, a syntax element, a quantity, an entity). A port that does nothing to
 * the world holds settings: a value read of it is decided, what one of its methods gives is an answer. What the body
 * receives when it runs is data; a writer's settings (the argument the engine gives a writer after the plan, an
 * artefact's settings) are decided (since g167).
 */
export const WhatADependencyGives = decision<{ kinds: Record<string, DependencyGives>; settings: DependencyGives; otherwise: DependencyGives }>({
  owner: "trame",
  value: {
    kinds: {
      [KindName.decision]: DependencyGives.decided, [KindName.dataset]: DependencyGives.decided,
      [KindName.port]: DependencyGives.answer, [KindName.implementation]: DependencyGives.answer,
      [KindName.function]: DependencyGives.computed, [KindName.requirement]: DependencyGives.computed,
    },
    settings: DependencyGives.decided,
    otherwise: DependencyGives.constant,
  },
  rejected: {
    "The names of the parameters": "a name says nothing of what the graph passes under it",
    "Every port's answer decided": "a port that reads or writes answers what the world holds, not what people decided",
  },
})

/**
 * Which branches are refused
 * A branch that compares the word of a decision is a way of doing chosen inside a body: an error, until it is a
 * strategy of its own that a binding chooses. The other classes are catalogued.
 */
export const BranchesRefused = decision<{ classes: BranchClass[]; severity: Severity }>({
  owner: "trame",
  value: { classes: [BranchClass.word], severity: Severity.error },
  rejected: {
    "Every branch on a decided value": "a flag or a threshold people decide is a value, not a way of doing",
    "A warning": "a strategy hidden in a body would stay where no choice sees it",
  },
})

/**
 * Which branches the scenarios run both ways
 * A rule of the product, its data, a flag or a threshold people decide: each branch of these, in code a scenario
 * verifies, is run each way by the scenarios, or its owner is warned (since g156: what one way does is code nobody ran).
 */
export const BranchesTested = decision<{ classes: BranchClass[]; severity: Severity }>({
  owner: "trame",
  value: { classes: [BranchClass.rule, BranchClass.business, BranchClass.decided], severity: Severity.warning },
  rejected: {
    "The rules and the data only": "a flag people decide switches code too: the way it is not set to is code nobody ran",
    "A rule run one way, an error": "a product would stop while its scenarios catch up, where a warning says what is left",
    "Every branch": "an answer of the world (a failure caught) and the body's own workings are not what a scenario chooses",
  },
})

/**
 * How a branch is classed
 * From what its condition reads and what each parameter brings: its class, its test, and the parameters whose values
 * decide it; once measured, whether the scenarios ran it each way, and whether that is asked of its class.
 */
export const BranchClassing = fn({
  owner: "trame",
  serves: [StrategiesOfTheirDomain],
  deps: { gives: WhatADependencyGives, refused: BranchesRefused, tested: BranchesTested, counts: Counts },
  body: code.file<typeof import("./code/engine/branch-classes").default>("./code/engine/branch-classes.ts"),
})

/**
 * Every branch is classed by what decides it
 * The engine reads what decides each branch of the product's code, refuses a strategy hidden in a body, and catalogues
 * the rest.
 */
export const EveryBranchClassed = adr({
  owner: "trame",
  context: "A way of doing chosen inside a body (a switch on the word of a decision) is a strategy no binding sees; and most of a body's branches, on the product's data, are what its scenarios must run both ways. Whether a branch hides a choice or needs a scenario depends on what decides it, which the graph knows and the syntax alone does not.",
  consequences: "Every body owes the check of branches: TypeScript's analysis reads each if, conditional expression, switch, logical operator and catch of a body, and what its condition reads of the body's parameters; the engine classes each branch of the product's code (BranchesOfCode) by what the graph passes under each parameter (WhatADependencyGives). A word of a decision compared is refused (strategy-hidden, BranchesRefused); the rest is catalogued by the view switches, and on each decision's card where it decides a branch. A later generation measures which branches the scenarios run both ways.",
  rejected: {
    "Detect only a switch on a word": "the other branches would stay unseen, and nothing would say which ones the scenarios run",
    "Class by the syntax alone": "a parameter's name says nothing of what the graph passes under it: a decision, a port, a constant",
    "Refuse every branch on a decided value": "a flag or a threshold is a value people decide; refusing it would turn every setting into a strategy",
  },
  serves: [StrategiesOfTheirDomain],
  appliedBy: [BranchesOfCode, WhatADependencyGives, BranchesRefused, BranchClassing],
})

/**
 * The limit of the sample of two ways
 * Past it, the sample gives it.
 */
export const TwoWaysLimit = decision<number>({ owner: "trame", value: 10 })

/**
 * A sample of two ways
 * A number past the limit gives the limit, any other gives itself: what a scenario runs each way, for V8's measure.
 */
export const TwoWays = fn({
  owner: "trame", serves: [ExecutableSpecification],
  deps: { limit: TwoWaysLimit },
  body: code.file<typeof import("./code/samples/two-ways").default>("./code/samples/two-ways.ts"),
})

/**
 * Where the sample's branch is
 * Its file from Trame's root, where its condition is reached and where each of its ways starts (lines and columns from
 * zero, as TypeScript counts them), the numbers played on each side of the limit, and the counts expected: reached
 * twice, each way once.
 */
export const TwoWaysPlaces = decision<{ file: string; reached: { line: number; column: number }; ways: { line: number; column: number }[]; below: number; above: number; expected: number[] }>({
  owner: "trame",
  value: { file: "src/code/samples/two-ways.ts", reached: { line: 7, column: 58 }, ways: [{ line: 7, column: 70 }, { line: 7, column: 78 }], below: 3, above: 30, expected: [2, 1, 1] },
})

/**
 * The scenarios run each branch both ways
 * What each scenario runs is measured while it plays, alone, and kept with its run; a branch of a class the project
 * asks it of, in code a scenario verifies, that the scenarios run one way only warns its owner.
 */
export const BranchesRunBothWays = adr({
  owner: "trame",
  context: "Classing a branch says what decides it, not whether anything ran it: a rule of the product whose scenarios take one way only holds a way nobody ever ran, and a code node's status (its scenarios hold) does not show it.",
  consequences: "Every branch records where the code reaches it and where each of its ways starts. A scenario is played inside a measure of the code (CodeCoverage), alone, and what it counted is kept with its run, played again only when what it wires changes. The counts of every scenario are added; a branch of a class BranchesTested names, in code a scenario verifies, that a way of which no scenario ran is a warning (branch-untested), with the way left. The view switches and the cards say what ran. Measuring is a strategy (ADR MeasuredByV8OnTheMachine), made on demand and kept as evidence since g158 (ADR MeasureAsEvidence).",
  rejected: {
    "Coverage of a whole build, in a process apart (NODE_V8_COVERAGE, c8)": "two packages more, every scenario played again at each measure, nothing kept with a run",
    "Count by line": "a line holds both ways of a conditional expression, and a logical operator's short way",
  },
  serves: [StrategiesOfTheirDomain],
  appliedBy: [BranchesTested, BranchClassing],
})
