// What the scenarios run, measured by V8 (since g157). Node.js's inspector counts each block of the code that runs
// (precise coverage, started once when the engine starts, so that every function is compiled with its counters); a
// measure takes the counts before the work, to start from none, and after it. Each place of a TypeScript file asked is
// found in the code Node.js runs through the source map tsx gives it (Source Map Revision 3, its mappings in Base64
// VLQ): the first mapping of its line at or after its column. Its count is that of the smallest block that holds it.
// One measure at a time: what another piece of work runs meanwhile would be counted with it. A place's file is absolute,
// or from where its project is: then any script whose path ends with it is its file.

import { Session } from "node:inspector/promises"
import { findSourceMap } from "node:module"
import { pathToFileURL } from "node:url"
import { isAbsolute } from "node:path"
import type { BodyOf } from "../../../trame/kernel"
import type { V8Coverage } from "../../platform"

/** A mapping of the code that runs to the code as written: where it is in each, lines and columns from zero. */
interface Mapping { line: number; column: number; sourceLine: number; sourceColumn: number }
/** A block V8 counted: where it starts and ends in the code that runs, and how many times it ran. */
interface Block { startOffset: number; endOffset: number; count: number }
interface ScriptCoverage { scriptId: string; url: string; functions: { ranges: Block[] }[] }

const body: BodyOf<typeof V8Coverage> = ({ protocol, maps, text, counts, sequences }) => {
  process.setSourceMapsEnabled(true)
  const session = new Session()
  session.connect()
  // Started now, before the project's modules are read: a function compiled before would run without its counters.
  const started = session.post(protocol.profilerEnable)
    .then(() => session.post(protocol.startPreciseCoverage, { callCount: true, detailed: true }))
    .then(() => session.post(protocol.debuggerEnable))
    .then(() => session.post(protocol.skipAllPauses, { skip: true }))
  let queue: Promise<unknown> = started

  /** The mappings of a source map, decoded (Base64 VLQ: each value in groups of bits, the lowest its sign). */
  const decoded = (mappings: string): Mapping[] => {
    const out: Mapping[] = []
    let sourceLine = counts.zero
    let sourceColumn = counts.zero
    mappings.split(maps.lines).forEach((line, generated) => {
      let column = counts.zero
      for (const segment of line.split(maps.segments)) {
        const values: number[] = []
        let value = counts.zero
        let shift = counts.zero
        for (const character of segment) {
          const digit = maps.alphabet.indexOf(character)
          value += (digit & maps.digit) << shift
          if (digit & maps.continuation) shift += maps.shift
          else {
            values.push(value & maps.sign ? -(value >> maps.sign) : value >> maps.sign)
            value = counts.zero
            shift = counts.zero
          }
        }
        const [columnDelta, source, lineDelta, columnOfSource] = values
        if (columnDelta === undefined) continue
        column += columnDelta
        if (source === undefined || lineDelta === undefined || columnOfSource === undefined) continue
        sourceLine += lineDelta
        sourceColumn += columnOfSource
        out.push({ line: generated, column, sourceLine, sourceColumn })
      }
    })
    return out
  }

  /** Where each place asked of a script is in the code that runs, as an offset; none for a place nothing maps. */
  const known = new Map<string, { mappings: Mapping[]; starts: number[] }>()
  const offsetsOf = async (script: ScriptCoverage, places: readonly { line: number; column: number }[]) => {
    let map = known.get(script.scriptId)
    if (!map) {
      const sourceMap = findSourceMap(script.url)
      if (!sourceMap) return places.map(() => undefined)
      const { scriptSource } = await session.post(protocol.getScriptSource, { scriptId: script.scriptId }) as { scriptSource: string }
      const starts: number[] = [counts.zero]
      let at = scriptSource.indexOf(text.endOfLine)
      while (at >= counts.zero) {
        starts.push(counts.next(at))
        at = scriptSource.indexOf(text.endOfLine, counts.next(at))
      }
      map = { mappings: decoded(sourceMap.payload.mappings), starts }
      known.set(script.scriptId, map)
    }
    const { mappings, starts } = map
    return places.map((p) => {
      const found = sequences.head(mappings.filter((m) => m.sourceLine === p.line && m.sourceColumn >= p.column).sort((a, b) => a.sourceColumn - b.sourceColumn))
      const start = found && starts[found.line]
      return found && start !== undefined ? start + found.column : undefined
    })
  }

  return {
    measured: (work, places) => {
      const turn = queue.then(async () => {
        await session.post(protocol.takePreciseCoverage)
        const result = await work()
        const { result: scripts } = await session.post(protocol.takePreciseCoverage) as { result: ScriptCoverage[] }
        const found: number[] = places.map(() => counts.zero)
        const byUrl = new Map<string, number[]>()
        const within: [number, string][] = []
        places.forEach((p, i) => {
          if (!isAbsolute(p.file)) return void within.push([i, p.file])
          const url = pathToFileURL(p.file).href
          byUrl.set(url, [...(byUrl.get(url) ?? []), i])
        })
        for (const script of scripts) {
          const asked = [...(byUrl.get(script.url) ?? []), ...within.filter(([, file]) => script.url.endsWith(file)).map(([i]) => i)]
          if (counts.isEmpty(asked)) continue
          const blocks = script.functions.flatMap((f) => f.ranges)
          const offsets = await offsetsOf(script, asked.map((i) => places[i]!))
          asked.forEach((i, j) => {
            const offset = offsets[j]
            if (offset === undefined) return
            const holding = blocks.filter((b) => b.startOffset <= offset && offset < b.endOffset)
              .sort((a, b) => (a.endOffset - a.startOffset) - (b.endOffset - b.startOffset))
            found[i] = sequences.head(holding)?.count ?? counts.zero
          })
        }
        return { result, counts: found }
      })
      queue = turn.catch(() => undefined)
      return turn
    },
  }
}

export default body
