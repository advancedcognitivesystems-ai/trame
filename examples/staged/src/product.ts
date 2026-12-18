/** Staged · Product */

import { goal } from "#trame/kinds/goal"
import { decision } from "#trame/kinds/decision"

// A page shipped in stages: the project Trame's scenarios run the commands of an application on (audit, manifest,
// upgrade, deliver, ship, a public version after a preview). It belongs to Trame, which keeps it as small as what those
// scenarios ask: a page, the libraries it reads at their versions, its SDLC.

/**
 * A page shipped in stages
 * A page a browser opens as it is, shipped first as a preview, then for anyone as the preview shipped it.
 */
export const PageInStages = goal({ owner: "trame" })

/**
 * English
 * The language the page and the programs of its SDLC speak.
 */
export const English = decision<{ tag: string }>({ owner: "trame", value: { tag: "en" } })
