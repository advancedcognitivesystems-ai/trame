/** Commands · Compositions */

import { binding } from "#trame/kinds/binding"
import { adr } from "#trame/kinds/adr"
import { Command } from "#std/patterns"
import { CommandsInTheEngine, MachineFiles } from "#std/tooling"
import { ProjectInTheEngine, ReadByTheEngine } from "#std/engine"
import { MachineClock, MachineTimers, NodeHttpServing, StandardOutput } from "#std/running"
import { DocumentsInTheirSyntaxes, AnswersInEveryFormat, ThePageOnAMachine } from "#documents/compositions"
import { WrittenOnce } from "./product"
import { Plan, Build, Snapshot, View, Payload, Export, Dev, Coverage } from "./commands"

// What the library offers a project to take whole (since 0.6.0, decided 29 November): the commands every project runs,
// with what they need on a machine. A project takes the composition in the environment where its commands run, the
// engine's process; nothing of it is copied there, and what a release of the library adds reaches it with the release.

/**
 * The commands on a machine
 * The commands every project runs (plan, build, snapshot, view, payload, export, dev, coverage), in the engine's process, on the
 * project the engine prepared: the machine's files, its clock and its timers, a server of Node.js, the standard output,
 * what the page writes read back by the engine; the documents in their syntaxes and in every format of an answer, the
 * page made on the machine (libs/documents' compositions, taken).
 */
export const CommandsOnAMachine = binding({
  owner: "trame",
  takes: [DocumentsInTheirSyntaxes, AnswersInEveryFormat, ThePageOnAMachine],
  chooses: [
    Plan, Build, Snapshot, View, Payload, Export, Dev, Coverage,
    CommandsInTheEngine, ProjectInTheEngine, MachineFiles, MachineClock, MachineTimers, NodeHttpServing, StandardOutput, ReadByTheEngine,
  ],
  follows: [Command],
  serves: [WrittenOnce],
  context: "Every project runs the same commands on its own graph: the engine's own reached its modules, out of reach of any project's choice.",
  consequences: "The commands run in the engine's process, which imports their program once; the dispatch asks for no environment when a project takes them in one. trame dev prints as it goes on the standard output and reads the machine's clock.",
  rejected: { "The engine's own commands, kept": "they would stay out of reach of every project's choice, and the engine the only one to reach its modules" },
})

/**
 * The commands, taken whole
 * The commands every project runs, and what they need on a machine, are chosen once, here, with their reasons: a
 * project takes the composition whole in the environment where its commands run, and adopts this decision for the
 * choice that takes it.
 */
export const CommandsTakenWhole = adr({
  owner: "trame",
  context: "Every project chooses the same commands and the same realizations for them: written in each, the list would be copied, and fall out of step with each release.",
  consequences: "A project takes the composition by a choice of its own and adopts this decision; trame init writes both. A command added to the library reaches every project with a release.",
  rejected: { "The choices written by each project": "the same list everywhere, copied, to keep in step with the library by hand" },
  serves: [WrittenOnce],
  appliedBy: [CommandsOnAMachine],
})
