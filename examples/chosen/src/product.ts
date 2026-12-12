/** Chosen · Product */

import { goal } from "#trame/kinds/goal"
import { decision } from "#trame/kinds/decision"
import { actor } from "#trame/kinds/actor"
import { obligation } from "#trame/kinds/obligation"
import { policy } from "#trame/kinds/policy"
import { removal } from "#trame/kinds/removal"
import { ActorSort, DeclarationPart, KindName, Severity } from "#trame/kernel"
import { Published } from "#judgment/obligations"

/**
 * Notes kept
 * A person's notes are kept from one version of the app to the next.
 */
export const NotesKept = goal({ owner: "tester" })

/** Who decides here */
export const Tester = actor({ owner: "tester", handle: "tester", sort: ActorSort.person, serves: [NotesKept] })

/**
 * How long a note is kept
 * A note nobody opened is kept that many days.
 */
export const KeptFor = decision<number>({
  owner: "tester",
  value: 30,
  rejected: { "For ever": "a device fills up" },
})

/**
 * How notes are kept
 * How many days, and whether they go to an archive after.
 */
export const Keeping = decision<{ days: number; archive?: boolean }>({ owner: "tester", value: { days: 30, archive: true } })

/**
 * Notes no longer go to an archive
 * Nothing reads the archive any more: the part is taken out of the value.
 */
export const NoArchive = removal(Keeping, "value.archive", { owner: "tester", why: "Nothing reads the archive any more" })

/**
 * What is published here
 * The goals whole, and of a decision its statement: its value changes freely.
 */
export const OnlyStatements = obligation({
  owner: "tester",
  applies: Published,
  params: { parts: { [KindName.goal]: true, [KindName.decision]: [DeclarationPart.statement] } },
  gaps: Severity.error,
  serves: [NotesKept],
})

/** How a change merges here */
export const MergeMode = policy({ owner: "tester", obligations: [OnlyStatements] })
