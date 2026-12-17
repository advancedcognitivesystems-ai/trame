// Who a program is given (since g150): of the person who ships, and of whom they ship for, what trame ship gives a
// program it runs (one that produces, checks or deploys), by the options of the engine's line, only when the program
// declares them on its own line, as a person would type them; nothing to one that does not, which would refuse them.

import { TriggerType, type ProvidedBy } from "../../../trame/kernel"
import type { Trigger } from "../../../kinds/entry-point"
import type { TrameCommands } from "../../conventions"
import type { LongOptions } from "#std/tooling"

export interface Deps {
  line: ProvidedBy<typeof TrameCommands>
  long: ProvidedBy<typeof LongOptions>
}

const body = ({ line, long }: Deps) => ({
  /** The words that give a program the person who ships (--by) and whom for (--for), as far as its line declares them. */
  given: (trigger: Trigger | undefined, by: string, forWhom?: string): string[] => {
    const options = trigger?.type === TriggerType.command ? (trigger.options ?? []) : []
    const declared = new Set(options.map((x) => long.prefix + x.name))
    return [...(declared.has(line.by) ? [line.by, by] : []), ...(forWhom !== undefined && declared.has(line.for) ? [line.for, forWhom] : [])]
  },
})

export type Api = ReturnType<typeof body>
export default body
