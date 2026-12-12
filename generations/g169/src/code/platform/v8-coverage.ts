// What the scenarios run, measured by V8 (since g157). Node.js's inspector counts each block of the code that runs
// (precise coverage); a measure takes the counts before the work, to start from none, and after it. Each place of a
// TypeScript file asked is found in the code Node.js runs through the source map tsx gives it (Source Map Revision 3,
// its mappings in Base64 VLQ): the first mapping of its line at or after its column. Its count is that of the smallest
// block that holds it.
// While V8 counts, no code of the process runs optimized, and a function compiled before V8 counts has no counter for
// its blocks: V8 counts only while asked (since g158). Throughout a piece of work (the engine's measure, which reads a
// project inside it, in a process of its own, for trame coverage), or for a measure alone, until no measure is open:
// what a measure counts is the code first compiled while V8 counts (a project read inside the work, a scenario's
// sample).
// Taking the counts starts them again from none for the whole process: each take adds what it counted to every measure
// open, whoever opened it, so that a measure inside another (a scenario of the engine that compiles a project whose
// scenarios are measured) leaves the outer one whole. One measure at a time by a realization: what other work runs
// meanwhile would be counted with it. What V8 counts is the process's, and so is its state, shared by every copy of
// this body (since g165): the engine that measures Trame loads its generation's, Trame's scenario of this measure
// Trame's own, and the second turned V8's counting off under the first when its measure closed. A place's file is absolute, or from where its project is: then any script whose
// path ends with it is its file.

import { Session } from "node:inspector/promises"
import { findSourceMap } from "node:module"
import { pathToFileURL } from "node:url"
import { isAbsolute } from "node:path"
import { processWide } from "../../../trame/kernel"
import type { BodyOf } from "../../../trame/kernel"
import type { V8Coverage } from "../../platform"

/** A mapping of the code that runs to the code as written: where it is in each, lines and columns from zero. */
interface Mapping { line: number; column: number; sourceLine: number; sourceColumn: number }
/** A block V8 counted: where it starts and ends in the code that runs, and how many times it ran. */
interface Block { startOffset: number; endOffset: number; count: number }
interface ScriptCoverage { scriptId: string; url: string; functions: { ranges: Block[] }[] }
/** A measure open: the places it counts, and what it counted so far. */
interface Open { places: readonly { file: string; line: number; column: number }[]; counts: number[] }

/** V8's counting in this process, whichever copy of this body and whichever realization turned it on. */
interface Counting {
  /** The measures open in the process: every take of the counts adds to each. */
  open: Set<Open>
  /** The mappings of each script read so far, and where each of its lines starts, by the script's identity in V8. */
  known: Map<string, { mappings: Mapping[]; starts: number[] }>
  /** The process's one session with the inspector, whether V8 counts, and the pieces of work it counts throughout. */
  inspector: { session: Session | undefined; on: boolean; held: Set<object> }
}

const body: BodyOf<typeof V8Coverage> = ({ protocol, maps, text, counts, sequences }) => {
  process.setSourceMapsEnabled(true)
  // Under the name of the method that starts V8's counting: the same in every copy.
  const { open, known, inspector } = processWide<Counting>(protocol.startPreciseCoverage, () => ({
    open: new Set(), known: new Map(), inspector: { session: undefined, on: false, held: new Set() },
  }))
  const session = () => {
    if (inspector.session) return inspector.session
    const s = new Session()
    s.connect()
    inspector.session = s
    return s
  }
  let queue: Promise<unknown> = Promise.resolve()

  /** V8 counts from now: each function compiled from now on gets a counter for each of its blocks. */
  const on = async () => {
    if (inspector.on) return
    inspector.on = true
    await session().post(protocol.profilerEnable)
    await session().post(protocol.startPreciseCoverage, { callCount: true, detailed: true })
    await session().post(protocol.debuggerEnable)
    await session().post(protocol.skipAllPauses, { skip: true })
  }
  /** V8 counts nothing more, unless a piece of work is still counted throughout or a measure is still open. */
  const off = async () => {
    if (!inspector.on || counts.any([...inspector.held]) || counts.any([...open])) return
    inspector.on = false
    known.clear()
    await session().post(protocol.stopPreciseCoverage)
    await session().post(protocol.debuggerDisable)
  }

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
  const offsetsOf = async (script: ScriptCoverage, places: readonly { line: number; column: number }[]) => {
    let map = known.get(script.scriptId)
    if (!map) {
      const sourceMap = findSourceMap(script.url)
      if (!sourceMap) return places.map(() => undefined)
      const { scriptSource } = await session().post(protocol.getScriptSource, { scriptId: script.scriptId }) as { scriptSource: string }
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

  /** What a take counted at the places of a measure open, added to what it counted before. */
  const fold = async (m: Open, scripts: readonly ScriptCoverage[]) => {
    const byUrl = new Map<string, number[]>()
    const within: [number, string][] = []
    m.places.forEach((p, i) => {
      if (!isAbsolute(p.file)) return void within.push([i, p.file])
      const url = pathToFileURL(p.file).href
      byUrl.set(url, [...(byUrl.get(url) ?? []), i])
    })
    for (const script of scripts) {
      const asked = [...(byUrl.get(script.url) ?? []), ...within.filter(([, file]) => script.url.endsWith(file)).map(([i]) => i)]
      if (counts.isEmpty(asked)) continue
      const blocks = script.functions.flatMap((f) => f.ranges)
      const offsets = await offsetsOf(script, asked.map((i) => m.places[i]!))
      asked.forEach((i, j) => {
        const offset = offsets[j]
        if (offset === undefined) return
        const holding = blocks.filter((b) => b.startOffset <= offset && offset < b.endOffset)
          .sort((a, b) => (a.endOffset - a.startOffset) - (b.endOffset - b.startOffset))
        m.counts[i] = (m.counts[i] ?? counts.zero) + (sequences.head(holding)?.count ?? counts.zero)
      })
    }
  }
  /** The counts since the last take, added to every measure open; they start again from none. */
  const take = async () => {
    const { result: scripts } = await session().post(protocol.takePreciseCoverage) as { result: ScriptCoverage[] }
    for (const m of open) await fold(m, scripts)
  }

  return {
    throughout: async (work) => {
      const held = {}
      inspector.held.add(held)
      try {
        await on()
        return await work()
      } finally {
        inspector.held.delete(held)
        await off()
      }
    },
    measured: (work, places) => {
      const turn = queue.then(async () => {
        await on()
        // What ran before belongs to the measures already open, not to this one.
        await take()
        const m: Open = { places, counts: places.map(() => counts.zero) }
        open.add(m)
        try {
          const result = await work()
          await take()
          return { result, counts: m.counts }
        } finally {
          open.delete(m)
          await off()
        }
      })
      queue = turn.catch(() => undefined)
      return turn
    },
  }
}

export default body
