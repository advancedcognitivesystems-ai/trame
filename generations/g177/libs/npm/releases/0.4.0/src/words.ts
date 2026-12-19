/** npm · Words */

import { decision } from "#trame/kinds/decision"

/**
 * The language of the library's words
 * What the library says on the terminal and in its scenarios: in British English, as Trame's.
 */
export const WordsLanguage = decision<{ tag: string }>({ owner: "trame", value: { tag: "en-GB" } })
