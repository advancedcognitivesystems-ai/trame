/** Trame · Branches */

import { code, BranchClass, DependencyGives, KindName, Severity } from "../trame/kernel"
import { decision } from "../kinds/decision"
import { fn } from "../kinds/function"
import { adr } from "../kinds/adr"
import { StrategiesOfTheirDomain } from "./product"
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
 * implementation, a rule. Their branches are classed; a scenario's, a catalog's or an amendment's are not.
 */
export const BranchesOfCode = decision<{ kinds: string[] }>({
  owner: "trame",
  value: { kinds: [KindName.entry, KindName.function, KindName.implementation, KindName.requirement] },
  rejected: {
    "Every body": "a scenario's branches are what verifies the code, a catalog's choose words: neither is a way of doing of the product",
  },
})

/**
 * What a dependency brings a branch
 * By the kind of the node the graph passes: what people decided (a decision, a dataset), what a port or an
 * implementation answers, what a function or a rule computes from what it is given; any other is a constant (a
 * standard, a vocabulary, a catalog, a structure, a syntax element, a quantity, an entity). A port that does nothing to
 * the world holds settings: a value read of it is decided, what one of its methods gives is an answer.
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
 * How a branch is classed
 * From what its condition reads and what each parameter brings: its class, its test, and the parameters whose values
 * decide it.
 */
export const BranchClassing = fn({
  owner: "trame",
  serves: [StrategiesOfTheirDomain],
  deps: { gives: WhatADependencyGives, refused: BranchesRefused, counts: Counts },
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
