/** Trame · The page in a browser */

import { binding } from "../kinds/binding"
import { adr } from "../kinds/adr"
import { Browser } from "./architecture"
import { ExecutableSpecification, ReplaceableTechnology } from "./product"
import { ThePageIsAssembled } from "#documents/browser"
import { ThePageInABrowser, DocumentsTakenWhole } from "#documents/compositions"

// The page Trame writes is libs/documents' program (since documents 0.5.0), which Trame assembles for its environment
// Browser, with the browser's realizations the library offers.

/**
 * The browser runs the page
 * In the browser, the page loads, writes in its window, keeps the person's place, receives the graph and makes it whole
 * again with what every browser has: libs/documents' composition, taken whole (since documents 0.6.0).
 */
export const TheBrowserRunsThePage = binding({
  owner: "trame",
  takes: [ThePageInABrowser],
  environments: [Browser],
  serves: [ReplaceableTechnology],
  context: "The page's script took what it needed from the browser itself, here and there: the graph could not say what the page asks of the browser, nor try it elsewhere.",
})

/**
 * Trame's page, assembled
 * Trame assembles the library's page for its environment Browser, as the command line for a machine.
 */
export const OurPageAssembled = adr({
  owner: "trame",
  context: "The page's program is libs/documents' component, which names no environment: a project assembles it where it chooses the browser's realizations.",
  consequences: "Trame's environment Browser chooses the library's realizations; the page's program is assembled there with the engine, and bundled for every page the engine writes.",
  rejected: { "Realizations of Trame's own": "the browser's are what every project's page needs, written once" },
  serves: [ExecutableSpecification],
  adopts: [ThePageIsAssembled, DocumentsTakenWhole],
  appliedBy: [TheBrowserRunsThePage],
})
