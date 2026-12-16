/** npm · Product */

import { goal } from "#trame/kinds/goal"

// What the library is for ("Trame in public"): a project outside Trame's repository installs the language and the
// libraries at their versions from npm's registry, and a project of the repository publishes there each version it
// freezes, with the packages it is read with. The people of a company and how it makes its versions never travel.

/**
 * Reached from npm
 * A project outside this repository installs Trame's language and libraries at their versions from npm's registry;
 * each version is published there once, by the project that froze it, with the packages it is read with.
 */
export const ReachedFromNpm = goal({ owner: "trame" })
