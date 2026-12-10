/** Access · Words */

import { decision } from "#trame/kinds/decision"
import { catalog } from "#trame/kinds/catalog"

/**
 * The language of the library's words
 * What the library says to a caller refused, and in its scenarios: in British English, as Trame's.
 */
export const WordsLanguage = decision<{ tag: string }>({ owner: "trame", value: { tag: "en-GB" } })

/**
 * What the admission says
 * The body of a refusal: a caller nobody could identify, a caller who holds none of the roles an audience admits, or who
 * lacks an identity it carries.
 */
export const AccessWords = catalog({
  owner: "trame",
  language: WordsLanguage,
  messages: () => ({
    unidentified: () => "Who calls is not known: sign in, then give the token of your session",
    roleMissing: () => "Calling here takes a role you do not hold",
    identityMissing: () => "Calling here takes being known as what this audience carries (a person, a tenant)",
    notPermitted: () => "The rules that guard this call do not permit it",
  }),
})
