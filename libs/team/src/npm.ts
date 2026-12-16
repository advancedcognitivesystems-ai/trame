/** Team · On npm */

import { decision } from "#trame/kinds/decision"
import { repeal } from "#trame/kinds/repeal"

// How the company called its packages on npm (Trame in public), until the catalog moved to libs/npm (0.2.0), which is
// published with them: an engine installed from npm reads it there. The people of the repository (this library) are
// named nowhere there: they stay the company's.

/**
 * Our names on npm
 * The language and each library of Trame are published under the company's scope; a generation is numbered before 1.0
 * (0.171.0 for g171), each one able to break what used the one before; the repository they come from is the one npm
 * checks their provenance against.
 */
export const OurNamesOnNpm = decision<{
  names: Readonly<Record<string, string>>
  generations: { before: string; after: string }
  repository: string
}>({
  owner: "ghalaax",
  value: {
    names: {
      trame: "@acs/trame", std: "@acs/trame-std", ci: "@acs/trame-ci", judgment: "@acs/trame-judgment", documents: "@acs/trame-documents",
      commands: "@acs/trame-commands", data: "@acs/trame-data", access: "@acs/trame-access", signatures: "@acs/trame-signatures",
      machine: "@acs/trame-machine", geometry: "@acs/trame-geometry", npm: "@acs/trame-npm",
    },
    generations: { before: "0.", after: ".0" },
    repository: "https://github.com/advancedcognitivesystems-ai/trame",
  },
  rejected: {
    "Each package under a scope of its own": "@trame and its kin may be taken; the company's scope says who publishes",
    "The generation as the major (171.0.0)": "it would say each generation is stable, which no generation promises yet",
    "The people of the repository on npm too": "who works on the company's projects is the company's to keep",
  },
})

/**
 * Trame's names, published with libs/npm
 * The catalog moved to libs/npm (TrameOnNpm, 0.2.0), which is published: an engine installed from npm installs a
 * project's packages by it, and could never read this library, which stays the company's.
 */
export const NamesMovedToNpm = repeal(OurNamesOnNpm, {
  owner: "ghalaax",
  why: "Never published, the catalog could not tell an engine installed from npm what Trame's packages are called: libs/npm's TrameOnNpm says it, published with it",
})
