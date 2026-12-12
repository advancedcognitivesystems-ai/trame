/** A project whose people sign · Product */

// The project the library's scenarios compile (std's ProjectCompiledHere), as #signatures/samples/keyed: its people,
// two of whom declare the key they sign with and are known on GitHub, and the agent who works with them, who declares
// none. It is never built: its graph is what the engine compiles of it.

import { ActorSort } from "#trame/kernel"
import { actor } from "#trame/kinds/actor"
import { goal } from "#trame/kinds/goal"

/**
 * What its people sign holds
 * The evidence its people give is signed with the keys they publish.
 */
export const Signed = goal({ owner: "ada" })

/**
 * Ada
 * Who owns the project, and signs with her key.
 */
export const Ada = actor({
  owner: "ada", handle: "ada", sort: ActorSort.person, identities: { github: "ada" },
  keys: ["ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIDK2ZP0POT8R/3HsDnBgull2dhBS1SIJgNI6eAi35cT8"],
  serves: [Signed],
})

/**
 * Bob
 * Who works with her, and signs with his key.
 */
export const Bob = actor({
  owner: "ada", handle: "bob", sort: ActorSort.person, identities: { github: "bob" },
  keys: ["ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIDK2ZP0POT8R/3HsDnBgull2dhBS1SIJgNI6eAi35cT9"],
  serves: [Signed],
})

/**
 * Their agent
 * An agent who works with them, in a machine thrown away: it holds no key.
 */
export const Agent = actor({ owner: "ada", handle: "agent", sort: ActorSort.agent, serves: [Signed] })
