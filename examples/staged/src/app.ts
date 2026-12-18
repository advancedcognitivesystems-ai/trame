/** Staged · The page */

import { entryPoint, load } from "#trame/kinds/entry-point"
import { component } from "#trame/kinds/component"
import { port } from "#trame/kinds/port"
import { implementation } from "#trame/kinds/implementation"
import { binding } from "#trame/kinds/binding"
import { catalog } from "#trame/kinds/catalog"
import { decision } from "#trame/kinds/decision"
import { delivery } from "#trame/kinds/delivery"
import { adr } from "#trame/kinds/adr"
import { PageLoading, BrowserLoading } from "#std/platform"
import { Html } from "#std/html"
import { Adapter } from "#std/patterns"
import { Anyone } from "#std/access"
import { PageInStages, English } from "./product"
import { Browser } from "./taken"

/**
 * The page in a browser
 * What runs in the page: it greets whoever opens it.
 */
export const StagedApp = component({
  owner: "trame",
  language: "typescript",
  environments: [Browser],
  deps: { exposure: PageLoading },
})

/** What the page shows. */
export interface Greeting {
  /** Writes the words in the page, in the element its names give. */
  show(words: string): void
}

/**
 * The greeting
 * Where the page writes what it says.
 */
export const Greeting = port<Greeting>({ owner: "trame", declaredEffects: ["display"] })

/**
 * What the page says
 */
export const PageWords = catalog({
  owner: "trame",
  language: English,
  messages: () => ({ greeting: () => "A page shipped in stages" }),
})

/**
 * Names of the page
 * The class of the element the page writes its words in, which the program that opens the page looks for.
 */
export const PageNames = decision<{ greeting: string }>({ owner: "trame", value: { greeting: "greeting" } })

/**
 * Show the page
 * When the page loads: its words, in the element its names give.
 */
export const ShowPage = entryPoint({
  owner: "trame",
  in: StagedApp,
  for: Anyone,
  serves: [PageInStages],
  trigger: load(),
  deps: { greeting: Greeting, say: PageWords },
  body: ({ greeting, say }) => async () => {
    greeting.show(say.greeting())
    return { body: undefined }
  },
})

/**
 * The browser's greeting
 * A paragraph of the document, of the class the page's names give.
 */
export const BrowserGreeting = implementation({
  owner: "trame",
  implements: [Greeting],
  deps: { html: Html, names: PageNames },
  body: ({ html, names }) => ({
    show: (words) => {
      const paragraph = document.createElement(html.p)
      paragraph.className = names.greeting
      paragraph.textContent = words
      document.body.append(paragraph)
    },
  }),
})

/**
 * In a browser
 * The page loads as the standard library's realization does, and writes in the document.
 */
export const InTheBrowser = binding({
  owner: "trame",
  chooses: [BrowserLoading, BrowserGreeting],
  environments: [Browser],
  follows: [Adapter],
})

/**
 * The page
 * The page a browser opens as it is: what every version ships.
 */
export const StagedPage = delivery({
  owner: "trame",
  target: "page",
  delivers: StagedApp,
  environment: Browser,
  output: "dist/staged.html",
  shownAs: "Staged",
  language: English,
  serves: [PageInStages],
})

/**
 * A page opened as it is
 * The page is one file a browser opens as it is, its program written in the document.
 */
export const OpenedAsItIs = adr({
  owner: "trame",
  context: "Trame's scenarios deliver an application's page and ship it in stages: the page needs only to load and show something a program can look for.",
  consequences: "The page loads with the standard library's realization in a browser, and writes its words in a paragraph of the document.",
  rejected: { "A page of the graph": "the page every project exports shows its graph, not an application" },
  serves: [PageInStages],
  appliedBy: [InTheBrowser],
})
