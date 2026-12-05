/** Documents · Compositions */

import { binding } from "#trame/kinds/binding"
import { adr } from "#trame/kinds/adr"
import { Adapter, Strategy, Plugin } from "#std/patterns"
import { BrowserLoading } from "#std/platform"
import { AnswersInJson } from "#std/tooling"
import { RenderedOnce, ShownInAPage } from "./product"
import { InTheDecidedLanguage } from "./language"
import { MarkdownSyntax, MermaidDiagrams, PlainTextSyntax, TextFigures, HtmlSyntax, SvgFigures, AnswersAtATerminal, AnswersInMarkdown } from "./rendering"
import { SheetsBesideTheLibrary, GzipInBase64 } from "./page"
import { BrowserWindow, BrowserMemory, BrowserFeed, BrowserAmendments, BrowserEvidence, BrowserDecompression } from "./browser"

// What the library offers a project to take whole (since 0.6.0, decided 29 November): choices that name no
// environment, each with the patterns it follows, which a project takes in its own environments (`takes`). A project
// that writes documents takes the language and the syntaxes; one that answers documents at its terminal, the formats;
// one that makes a page on a machine, its files and its packing; one whose page runs in a browser, what the browser
// gives. libs/commands takes the first three for the commands every project runs.

/**
 * In the language decided
 * The documents speak the language the library decided, wherever they are written or shown.
 */
export const DocumentsInTheirLanguage = binding({
  owner: "trame",
  chooses: [InTheDecidedLanguage],
  follows: [Strategy],
  serves: [RenderedOnce],
  context: "The views speak one language, which the library decides: every project writes and shows its documents in it.",
})

/**
 * Documents in their syntaxes
 * The documents written as files are Markdown with Mermaid figures, at a terminal plain text with figures as text, in
 * a page HTML with figures in SVG; all in the language decided.
 */
export const DocumentsInTheirSyntaxes = binding({
  owner: "trame",
  takes: [DocumentsInTheirLanguage],
  chooses: [MarkdownSyntax, MermaidDiagrams, PlainTextSyntax, TextFigures, HtmlSyntax, SvgFigures],
  follows: [Strategy],
  serves: [RenderedOnce],
  context: "A document is read in a file, at a terminal and in a page: one renderer writes it in the syntax of each place, which a project chooses.",
  rejected: { "Another syntax for files": "Markdown is what a repository shows, and Mermaid what it draws, without a tool of their own" },
})

/**
 * Answers in every format
 * What a command answers in documents is written as text at the terminal unless its line names another format: Markdown,
 * with where each card is, or JSON, the intermediate format.
 */
export const AnswersInEveryFormat = binding({
  owner: "trame",
  chooses: [AnswersAtATerminal, AnswersInMarkdown, AnswersInJson],
  follows: [Plugin],
  serves: [RenderedOnce],
  context: "--format is an option of every command (std's): a project offers the formats, its default first.",
})

/**
 * The page made on a machine
 * Where a page is made, its style sheets are read beside the library, which its versions carry, and the graph it
 * carries is packed with gzip, as the browser unpacks it.
 */
export const ThePageOnAMachine = binding({
  owner: "trame",
  chooses: [SheetsBesideTheLibrary, GzipInBase64],
  follows: [Adapter],
  serves: [ShownInAPage],
  context: "The page's style sheets are files of the library; the graph a page carries is packed as every browser unpacks it.",
})

/**
 * The page in a browser
 * What the page's program needs in a browser: the browser loads it, writes in its window, keeps the person's place,
 * receives the graph and makes it whole again, sends what the page amends and the evidence a person gives; and the
 * documents speak the language decided.
 */
export const ThePageInABrowser = binding({
  owner: "trame",
  takes: [DocumentsInTheirLanguage],
  chooses: [BrowserLoading, BrowserWindow, BrowserMemory, BrowserFeed, BrowserAmendments, BrowserEvidence, BrowserDecompression],
  follows: [Adapter],
  serves: [ShownInAPage],
  context: "A project assembles the library's page for its own environment of a browser: what the program asks of the browser is what every browser has.",
  consequences: "The browser's globals appear only in these implementations.",
  rejected: {
    "A framework for the page": "a dependency, and its own way of writing the page, for a page that writes HTML strings and listens to a few events",
    "Libraries for storage and decompression": "every browser the page targets has local storage and gzip",
  },
})

/**
 * The documents' choices, taken whole
 * What the library's renderers and its page need is chosen once, here, with its reasons: a project takes each
 * composition whole in its environments, and adopts this decision for the choices that take them.
 */
export const DocumentsTakenWhole = adr({
  owner: "trame",
  context: "Every project that writes, answers or shows documents makes the same choices of the library's realizations: written in each, they would be copied, and fall out of step with each release.",
  consequences: "A project takes a composition by a choice of its own, in its environments, and adopts this decision; what a release of the library adds to a composition reaches it with the release.",
  rejected: { "The choices written by each project": "the same list everywhere, copied, to keep in step with the library by hand" },
  serves: [RenderedOnce, ShownInAPage],
  appliedBy: [DocumentsInTheirLanguage, DocumentsInTheirSyntaxes, AnswersInEveryFormat, ThePageOnAMachine, ThePageInABrowser],
})
