// Why a view gives no document, in the words of the commands: the reason the engine's API gives, with what was asked
// and the names that would have been known.

import { ViewRefusal } from "#trame/kernel"
import type { ProvidedBy, ViewAnswer } from "#trame/kernel"
import type { Texts } from "#std/algebra"
import type { CommandWords } from "../commands"

export interface Deps {
  say: ProvidedBy<typeof CommandWords>
  texts: ProvidedBy<typeof Texts>
}

type Refused = Extract<ViewAnswer, { refused: ViewRefusal }>

const body = ({ say, texts: { empty } }: Deps) => {
  // Each reason, in its words.
  const said: Record<ViewRefusal, (a: Refused) => string> = {
    [ViewRefusal.unknownView]: (a) => say.unknownView(a.asked, a.known),
    [ViewRefusal.unknownNode]: (a) => say.unknownNode(a.asked),
    [ViewRefusal.notApplicable]: (a) => say.viewDoesNotApply(a.view ?? empty, a.asked ?? empty),
    [ViewRefusal.unknownModule]: (a) => say.unknownModule(a.asked, a.known),
  }
  return (a: Refused): string => said[a.refused](a)
}

export default body
