// Evidence sent to trame dev, from the page in a browser: posted as JSON to its address of evidence, which records it as
// trame evidence does. The page can give evidence only when it follows trame dev (the global the page's script sets
// before its program).

import type { BodyOf } from "#trame/kernel"
import type { BrowserEvidence } from "../../browser"

const body: BodyOf<typeof BrowserEvidence> = ({ page, service, http, media }) => ({
  available: () => (window as unknown as Record<string, unknown>)[page.globals.dev] === true,
  give: async (asked) => {
    const answer = await fetch(service.evidence, { method: http.post, headers: { [http.contentType]: media.jsonUtf8 }, body: JSON.stringify(asked) })
    return answer.json()
  },
})

export default body
