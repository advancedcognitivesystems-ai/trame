/** Trame · The page */

import { code } from "../trame/kernel"
import { decision } from "../kinds/decision"
import { fn } from "../kinds/function"
import { binding } from "../kinds/binding"
import { adr } from "../kinds/adr"
import { ExecutableSpecification, ReplaceableTechnology } from "./product"
import { Local, Test } from "./architecture"
import { Adapter } from "#std/patterns"
import { SheetsBesideTheLibrary, GzipInBase64 } from "#documents/page"

// The page is libs/documents' since documents 0.5.0: its HTML and its CSS, its look, its words, its program (a component
// the library offers), and Page, which puts it together. What stays Trame's is the engine's part: each project's page
// program, assembled from its graph for its environment of a browser when its page is asked (since g139; no generation
// freezes one since g142), bundled by esbuild; and Trame's own choices for its page (module browser), with the
// realizations Page reads with on a machine: its style sheets beside the library and gzip for the graph it carries.

/**
 * Bundle of the page
 * How esbuild bundles the page's program: a module, since the program waits at its top level for what it builds, for
 * browsers that run ES2022, without licence comments, in UTF-8; given as a text, read as TypeScript, what it imports by a
 * relative path found from where it would be written, by a plugin of that name.
 */
export const PageBundle = decision<{ format: "esm"; target: string; legalComments: "none"; charset: "utf8"; loader: "ts"; program: { plugin: string; relative: string } }>({
  owner: "trame",
  value: { format: "esm", target: "es2022", legalComments: "none", charset: "utf8", loader: "ts", program: { plugin: "trame-program", relative: "^\\.\\.?/" } },
})

/**
 * The page's program
 * The component a project assembles for its page: libs/documents' (since documents 0.5.0), by its reference.
 */
export const PageProgram = decision<{ component: string }>({
  owner: "trame",
  value: { component: "documents/browser.PageApp" },
})

/**
 * How the engine makes a page
 * On a machine and in the scenarios, Page reads its style sheets beside the library and the graph a page carries is
 * compressed with gzip.
 */
export const PageMadeOnTheMachine = binding({
  owner: "trame",
  chooses: [SheetsBesideTheLibrary, GzipInBase64],
  environments: [Local, Test],
  follows: [Adapter],
  serves: [ReplaceableTechnology],
  context: "The page's style sheets are files of libs/documents, which its versions carry; the graph a page carries is packed as the browser unpacks it.",
})

/**
 * The page is the library's
 * Trame's page moved into libs/documents (documents 0.5.0), with its program; the engine bundles the program and gives
 * Page what it reads with.
 */
export const ThePageIsTheLibrarys = adr({
  owner: "trame",
  context: "The page was Trame's: a project could not make its own, nor change its look but by amending Trame's graph. Its HTML, its CSS and its program read nothing of the engine's but the intermediate format and what the page decides.",
  consequences: "Page and the page's program are libs/documents'; the engine assembles the program from each project's graph for its environment of a browser, bundles it and gives it to Page, with the program's name, the graph packed, its title. A project chooses what the program runs on (trame init takes the library's composition); no generation freezes a page of its own.",
  rejected: {
    "The page left in Trame": "the commands that write it (export, dev) could not leave the engine",
    "The engine writing the whole page through its API": "the page's look would stay out of reach of the projects",
  },
  serves: [ExecutableSpecification],
  appliedBy: [PageMadeOnTheMachine],
})
