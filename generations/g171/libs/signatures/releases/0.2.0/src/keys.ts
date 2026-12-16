/** Signatures · Scenarios of the keys */

import { ActorField, KindName } from "#trame/kernel"
import { binding } from "#trame/kinds/binding"
import { decision } from "#trame/kinds/decision"
import { catalog } from "#trame/kinds/catalog"
import { scenario } from "#trame/kinds/scenario"
import { adr } from "#trame/kinds/adr"
import { fn } from "#trame/kinds/function"
import { port } from "#trame/kinds/port"
import { TheProject, ProjectOfTheScenario, ProjectCompiledHere, type ProjectChosen } from "#std/engine"
import { IdentityPlaces } from "#std/repository"
import { ExitStatus } from "#std/system"
import { Counts, ValueTypes } from "#std/algebra"
import { Strategy, Adapter, Plugin } from "#std/patterns"
import { TerminalText } from "#documents/text"
import { PublishedKeys, KeysOfTheActors, KeysWords } from "./published"
import { Test } from "./scenarios"
import { KeysAsPublished } from "./product"
import { WordsLanguage } from "./words"

// The keys command is played on a real graph: a small project of the library's own, whose people declare their keys,
// compiled by the engine that plays the scenarios (std's ProjectCompiledHere); only the place their keys are published
// is kept in memory, where a scenario publishes them.

/**
 * The project whose people sign
 * The project the scenarios compile, at the day they are played: two people who declare their key and are known on
 * GitHub, and an agent who declares none. It lies in the library's sources, named by the library's package.
 */
export const KeyedProject = decision<ProjectChosen>({ owner: "trame", value: { root: "#signatures/samples/keyed", today: "2026-12-10" } })

/**
 * Which project the scenarios compile
 * The project whose people sign, as decided.
 */
export const TheKeyedProject = fn({
  owner: "trame", implements: [ProjectOfTheScenario], serves: [KeysAsPublished],
  deps: { keyed: KeyedProject },
  body: ({ keyed }) => keyed,
})

/** What a scenario publishes: the keys of a login, or nothing to answer for it. */
export interface KeysPublishing {
  publish(login: string, keys: readonly string[] | undefined): void
}

/**
 * The keys a scenario publishes
 * What a scenario says is published, by login.
 */
export const KeysPublishedKept = port<KeysPublishing>({ owner: "trame", declaredEffects: [] })

/**
 * Keys published in memory
 * On GitHub, as a scenario publishes them: a login it published nothing for is answered by nothing.
 */
export const KeysPublishedHere = fn({
  owner: "trame", implements: [PublishedKeys, KeysPublishedKept], serves: [KeysAsPublished],
  deps: { places: IdentityPlaces },
  body: ({ places }) => {
    const [place] = places
    const published = new Map<string, readonly string[] | undefined>()
    return {
      place,
      keys: async (login: string) => published.get(login),
      publish: (login: string, keys: readonly string[] | undefined) => void published.set(login, keys),
    }
  },
})

/**
 * Compiled by the engine that plays them
 * In the scenarios of the keys, the project at hand is compiled by the engine that plays them, as on a machine by the
 * engine that runs the command.
 */
export const KeysCompiledByTheEngine = binding({
  owner: "trame", chooses: [ProjectCompiledHere], environments: [Test], follows: [Adapter], serves: [KeysAsPublished],
  context: "The command reads the actors the engine compiled: a graph a scenario wrote by hand would check the command against what its author thought the engine gives.",
})

/**
 * Played on the project whose people sign
 * In the scenarios, the project at hand is the one whose people sign.
 */
export const PlayedOnTheKeyedProject = binding({
  owner: "trame", chooses: [TheKeyedProject], environments: [Test], follows: [Strategy], serves: [KeysAsPublished],
  context: "The library's own project is the one being compiled when its scenarios play: they compile another, small and of the library's own.",
})

/**
 * Keys published in the scenarios
 * In the scenarios, the keys are published where a scenario says.
 */
export const KeysOfTheScenarios = binding({
  owner: "trame", chooses: [KeysPublishedHere], environments: [Test], follows: [Plugin], serves: [KeysAsPublished],
  context: "GitHub answers only on the network, and its users' keys change: the scenarios say what is published.",
})

/**
 * Played on a graph, published in memory
 * The keys command reads a graph the engine compiled; only what GitHub publishes is in memory.
 */
export const KeysPlayedOnAGraph = adr({
  owner: "trame",
  context: "A command that reads actors from a graph a scenario wrote would prove only what its author thought the engine gives; GitHub answers only on the network.",
  consequences: "The scenarios compile a small project of the library's own, whose people declare their keys, and publish what they say in memory; the keys read on GitHub are proved where a project runs the command.",
  rejected: { "GitHub's API in the scenarios": "a build would need the network, and its answers would change with its users' keys" },
  serves: [KeysAsPublished],
  appliedBy: [KeysCompiledByTheEngine, PlayedOnTheKeyedProject, KeysOfTheScenarios],
})

/**
 * What the scenarios of the keys check
 */
export const KeysChecksSaid = catalog({
  owner: "trame",
  language: WordsLanguage,
  messages: () => ({
    allPublished: () => "Every key the actors declare published where they are known, the command says each one, and succeeds",
    oneAbsent: () => "A key not among those published where its actor is known, the command says so, and fails",
    oneUnread: () => "A key nobody answers for, the command says it is unread, and fails",
  }),
})

/** The keys the actors of a graph declare, with the login each is known by on each place. */
const keyedActors = (nodes: readonly { field(path: string): unknown }[], values: { isObject(v: unknown): boolean; isText(v: unknown): v is string }) =>
  nodes.map((actor) => {
    const identities = actor.field(ActorField.identities)
    const declared = actor.field(ActorField.keys)
    return {
      handle: String(actor.field(ActorField.handle)),
      logins: values.isObject(identities) ? (identities as Readonly<Record<string, unknown>>) : {},
      keys: Array.isArray(declared) ? declared.filter(values.isText) : [],
    }
  })

/**
 * Keys as their people publish them
 * Each person publishes on GitHub the key they declare: the command says each key published there, by whom, and
 * succeeds.
 */
export const KeysAsTheirPeoplePublish = scenario({
  owner: "trame",
  verifies: [KeysOfTheActors, KeysPublishedHere, ProjectCompiledHere, TheKeyedProject],
  env: Test,
  deps: { keys: KeysOfTheActors, project: TheProject, publishing: KeysPublishedKept, places: IdentityPlaces, say: KeysWords, lines: TerminalText, exit: ExitStatus, counts: Counts, values: ValueTypes, said: KeysChecksSaid },
  body: ({ keys, project, publishing, places, say, lines, exit, counts, values, said }) => async (check) => {
    const [place] = places
    const { graph } = await project.compiled()
    const keyed = keyedActors(graph.all(KindName.actor).nodes(), values).filter((a) => counts.any(a.keys))
    for (const a of keyed) publishing.publish(String(a.logins[place]), a.keys)
    const answered = await keys({ params: {}, body: { args: [] } })
    const given = (answered.body ?? []) as readonly string[]
    const all = keyed.flatMap((a) => a.keys.map((k) => lines.indent + say.keyPublished(a.handle, k, place, String(a.logins[place]))))
    check(said.allPublished(), answered.status === exit.success && counts.any(keyed) && all.every((l) => given.includes(l)))
  },
})

/**
 * Keys not as published
 * One person publishes no key on GitHub: the command says their key is not among those published there, and fails;
 * GitHub answering nothing for them, it says their key is unread.
 */
export const KeysNotAsPublished = scenario({
  owner: "trame",
  verifies: [KeysOfTheActors, KeysPublishedHere, ProjectCompiledHere, TheKeyedProject],
  env: Test,
  deps: { keys: KeysOfTheActors, project: TheProject, publishing: KeysPublishedKept, places: IdentityPlaces, say: KeysWords, lines: TerminalText, exit: ExitStatus, counts: Counts, values: ValueTypes, said: KeysChecksSaid },
  body: ({ keys, project, publishing, places, say, lines, exit, counts, values, said }) => async (check) => {
    const [place] = places
    const { graph } = await project.compiled()
    const [first, second] = keyedActors(graph.all(KindName.actor).nodes(), values).filter((a) => counts.any(a.keys))
    if (!first || !second) return check(said.oneAbsent(), false)
    const [key] = second.keys
    const login = String(second.logins[place])
    publishing.publish(String(first.logins[place]), first.keys)
    publishing.publish(login, [])
    const absent = await keys({ params: {}, body: { args: [] } })
    check(said.oneAbsent(), absent.status === exit.failure && ((absent.body ?? []) as readonly string[]).includes(lines.indent + say.keyAbsent(second.handle, String(key), [place])))
    publishing.publish(login, undefined)
    const unread = await keys({ params: {}, body: { args: [] } })
    check(said.oneUnread(), unread.status === exit.failure && ((unread.body ?? []) as readonly string[]).includes(lines.indent + say.keyUnread(second.handle, String(key))))
  },
})
