/** Signatures · Keys published */

import { code, plurals } from "#trame/kernel"
import { extensionPoint } from "#trame/kinds/port"
import { implementation } from "#trame/kinds/implementation"
import { standard } from "#trame/kinds/standard"
import { component } from "#trame/kinds/component"
import { entryPoint, command } from "#trame/kinds/entry-point"
import { catalog } from "#trame/kinds/catalog"
import { binding } from "#trame/kinds/binding"
import { adr } from "#trame/kinds/adr"
import { IdentityPlaces } from "#std/repository"
import { ProgramCommands } from "#std/tooling"
import { TheProject } from "#std/engine"
import { Anyone } from "#std/access"
import { ExitStatus } from "#std/system"
import { Counts, Texts, ValueTypes } from "#std/algebra"
import { Command } from "#std/patterns"
import { TerminalText } from "#documents/text"
import { SshSignatureFormat } from "./seals"
import { KeysAsPublished } from "./product"
import { WordsLanguage } from "./words"
import { Local } from "./taken"

// An actor declares the public keys it signs with in the graph (C4): the engine counts a signature by one of them, and
// by no other. Where a person is known elsewhere publishes the keys they sign with (GitHub, for its users): a project
// checks the keys its actors declare against those, with a command a check of its shipments runs, never at a build,
// which reads no network (since 0.2.0).

/** A place where people publish the keys they sign with. */
export interface KeysPlace {
  /** The place, as an actor's identities name it (a word of std's IdentityPlaces). */
  readonly place: string
  /**
   * The public keys the person known there by this login signs with, each its type and the key in base64 (OpenSSH's
   * form, without comment); nothing when they cannot be read.
   */
  keys(login: string): Promise<readonly string[] | undefined>
}

/**
 * Where keys are published
 * The places a project reads the keys its actors publish, each an add-on that answers for one place an actor's
 * identities name: a key is looked for at each place where its actor is known.
 */
export const PublishedKeys = extensionPoint<KeysPlace>({ owner: "trame", declaredEffects: { place: [], keys: ["network", "asynchronous"] } })

/**
 * GitHub's signing keys
 * The SSH keys a user of GitHub signs with, which GitHub's REST API gives anyone for a public user, without a token: a
 * list of objects, each holding a key in OpenSSH's form.
 */
export const GitHubSigningKeys = standard({
  owner: "trame",
  serves: [KeysAsPublished],
  source: "GitHub REST API: Users, SSH signing keys (List SSH signing keys for a user, GET /users/{username}/ssh_signing_keys)",
  url: "https://docs.github.com/en/rest/users/ssh-signing-keys#list-ssh-signing-keys-for-a-user",
  constants: {
    users: { value: "https://api.github.com/users/", meaning: "Before a login: a user of GitHub, in its REST API" },
    signingKeys: { value: "/ssh_signing_keys", meaning: "After it: the SSH keys the user signs with" },
    key: { value: "key", meaning: "In each object of the list: a key, its type and the key in base64" },
  },
})

/**
 * Signing keys on GitHub
 * The keys a user of GitHub signs with, read from GitHub's REST API with Node.js's fetch, each kept as its type and its
 * key: what GitHub answers is the person's own. Nothing when GitHub cannot be reached or answers no list (an unknown
 * login, a limit of calls without a token).
 */
export const SigningKeysOnGitHub = implementation({
  owner: "trame",
  implements: [PublishedKeys],
  deps: { github: GitHubSigningKeys, places: IdentityPlaces, format: SshSignatureFormat, texts: Texts, values: ValueTypes },
  body: code.file("./code/signing-keys-on-github.ts"),
})

/**
 * The library's commands
 * The component whose entry points are the commands the library offers. It names no environment: a project assembles it
 * where its choice holds, in the engine's process.
 */
export const SignatureCommands = component({
  owner: "trame",
  language: "typescript",
  deps: { exposure: ProgramCommands },
})

/**
 * What the keys command says
 */
export const KeysWords = catalog({
  owner: "trame",
  language: WordsLanguage,
  deps: { language: WordsLanguage },
  messages: ({ language }) => {
    const plural = plurals(language.tag)
    return {
      /** The first line: how many keys the actors declare. */
      keysHeading: (n: number) => `keys: ${plural(n, { one: "key", other: "keys" })} the actors of the graph declare`,
      /** A key found where its actor is known. */
      keyPublished: (handle: string, key: string, place: string, login: string) => `${handle}: ${key}, published on ${place} by ${login}`,
      /** A key read where its actor is known, and found at none of those places. */
      keyAbsent: (handle: string, key: string, places: readonly string[]) => `${handle}: ${key}, not among the keys published on ${places.join(" or ")}: declare the key its person signs with, or remove it`,
      /** A key nobody could read where its actor is known. */
      keyUnread: (handle: string, key: string) => `${handle}: ${key}, unread: no place the project reads knows its actor, or none answered`,
    }
  },
})

/**
 * Keys
 * trame keys: each public key an actor of the project at hand declares, looked for at each place where its actor is
 * known (an identity whose place an add-on of PublishedKeys answers for). It succeeds when every key declared is
 * published there, and says each one.
 */
export const KeysOfTheActors = entryPoint({
  owner: "trame",
  in: SignatureCommands, for: Anyone,
  serves: [KeysAsPublished],
  trigger: command("keys", { help: "Whether the public keys the actors declare are those their people publish" }),
  deps: { project: TheProject, places: PublishedKeys, lines: TerminalText, say: KeysWords, exit: ExitStatus, values: ValueTypes, counts: Counts, texts: Texts },
  body: code.file("./code/keys-of-the-actors.ts"),
})

/**
 * Keys checked on a machine
 * The keys command: a project takes it where its commands run, chooses there the places it reads keys at (GitHub's,
 * SigningKeysOnGitHub), and has a check of its shipments run it.
 */
export const KeysCheckedOnAMachine = binding({
  owner: "trame",
  chooses: [KeysOfTheActors],
  follows: [Command],
  serves: [KeysAsPublished],
  context: "A key copied wrong into the graph counts no signature, and one its person no longer signs with counts old ones still: the graph alone cannot tell.",
})

/**
 * The library's keys command
 * The library offers its command and runs it where its commands run, reading no place: the people it names are declared
 * in libs/team, whose keys the projects that choose GitHub's place check.
 */
export const KeysCheckedHere = binding({
  owner: "trame",
  takes: [KeysCheckedOnAMachine],
  environments: [Local],
  serves: [KeysAsPublished],
})

/**
 * Keys checked where their people publish them
 * A check runs the keys command where a project's commands run: the keys its actors declare against those GitHub
 * publishes, never at a build.
 */
export const KeysCheckedWherePublished = adr({
  owner: "trame",
  context: "An actor declares its keys in the graph, which the engine trusts for the signatures it counts: a key copied wrong, or one its person no longer signs with, would go unseen.",
  consequences: "Each place people publish keys at is an add-on of PublishedKeys (GitHub's, SigningKeysOnGitHub, so far); the command keys looks for each key declared where its actor is known, and fails on one that is not published there. A project takes it by KeysCheckedOnAMachine, chooses the places it reads, and has a check of its shipments run it, which proves them.",
  rejected: {
    "Keys read from GitHub at each build": "every build would need the network, and the limit of calls without a token",
    "Keys taken from GitHub, none declared": "the graph would no longer say whose signature counts: what GitHub answers today would",
  },
  serves: [KeysAsPublished],
  appliedBy: [PublishedKeys, SigningKeysOnGitHub, KeysOfTheActors, KeysCheckedOnAMachine, KeysCheckedHere],
})
