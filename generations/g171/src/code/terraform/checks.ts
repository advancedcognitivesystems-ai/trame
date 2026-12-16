// What only Terraform's reading tells (P4, since g144): what each resource or data source a module asks for may do, from
// the table of Terraform's resources; and whether what the graph passes a variable has the type the variable declares.
// A type is read from its text: its words and its marks are Terraform's and HCL's, split apart, then read in order.

import { HoleCode, Severity, type ProvidedBy } from "../../../trame/kernel"
import type { Counts, Texts, ValueTypes } from "#std/algebra"
import type { DriverMessages } from "../../messages"
import type { DriverIssue, NameRead, Reading } from "../../syntax"
import type { HclSyntax, TerraformEffects, TerraformTypes } from "../../terraform"

export interface Deps {
  types: ProvidedBy<typeof TerraformTypes>
  hcl: ProvidedBy<typeof HclSyntax>
  resources: ProvidedBy<typeof TerraformEffects>
  texts: ProvidedBy<typeof Texts>
  counts: ProvidedBy<typeof Counts>
  values: ProvidedBy<typeof ValueTypes>
  messages: ProvidedBy<typeof DriverMessages>
}

/**
 * A type as a variable declares it, named by its word: a primitive; a collection with the type of what it holds; an
 * object with its attributes; a tuple with its elements.
 */
interface Type {
  name: string
  element?: Type
  attributes?: { name: string; type: Type; optional: boolean }[]
  elements?: Type[]
}

/** What a module asks the platform for, with what the table says it may do (nothing known when the table does not say). */
export interface Asked extends NameRead {
  effects?: readonly string[]
}

const body = ({ types, hcl, resources, texts, counts, values, messages }: Deps) => {
  const marks = [hcl.openParenthesis, hcl.closeParenthesis, hcl.openBrace, hcl.closeBrace, hcl.openBracket, hcl.closeBracket, hcl.equals, hcl.comma]
  const primitives: readonly string[] = [types.string, types.number, types.bool, types.any]
  const collections: readonly string[] = [types.list, types.set, types.map]

  /** The words and the marks of a type, in order. */
  const tokens = (text: string): string[] => {
    const spaced = marks.reduce((t, mark) => t.split(mark).join(texts.space + mark + texts.space), text)
    return texts.squeeze(spaced).split(texts.space).filter((t) => t !== texts.empty)
  }

  /** A type read from its words, or nothing when it is not one this reading knows. */
  function read(text: string): Type | undefined {
    const words = tokens(text)
    let at = counts.zero
    const next = () => words[at++]
    const expect = (mark: string) => {
      if (next() !== mark) throw new Error(mark)
    }
    /** What follows an attribute's type before its closing mark (a default), passed over. */
    const skipToClose = () => {
      let depth = counts.zero
      while (at < words.length) {
        const w = words[at]
        if (depth === counts.zero && w === hcl.closeParenthesis) return
        if (w === hcl.openParenthesis || w === hcl.openBrace || w === hcl.openBracket) depth++
        if (w === hcl.closeParenthesis || w === hcl.closeBrace || w === hcl.closeBracket) depth--
        at++
      }
    }
    const one = (): { type: Type; optional: boolean } => {
      const word = next()
      if (word === undefined) throw new Error(text)
      if (primitives.includes(word)) return { type: { name: word }, optional: false }
      if (collections.includes(word)) {
        expect(hcl.openParenthesis)
        const element = one().type
        expect(hcl.closeParenthesis)
        return { type: { name: word, element }, optional: false }
      }
      if (word === types.optional) {
        expect(hcl.openParenthesis)
        const inner = one().type
        if (words[at] === hcl.comma) skipToClose()
        expect(hcl.closeParenthesis)
        return { type: inner, optional: true }
      }
      if (word === types.object) {
        expect(hcl.openParenthesis)
        expect(hcl.openBrace)
        const attributes: { name: string; type: Type; optional: boolean }[] = []
        while (words[at] !== hcl.closeBrace) {
          const name = next()
          expect(hcl.equals)
          const { type, optional } = one()
          if (name === undefined) throw new Error(text)
          attributes.push({ name, type, optional })
          if (words[at] === hcl.comma) at++
        }
        expect(hcl.closeBrace)
        expect(hcl.closeParenthesis)
        return { type: { name: word, attributes }, optional: false }
      }
      if (word === types.tuple) {
        expect(hcl.openParenthesis)
        expect(hcl.openBracket)
        const elements: Type[] = []
        while (words[at] !== hcl.closeBracket) {
          elements.push(one().type)
          if (words[at] === hcl.comma) at++
        }
        expect(hcl.closeBracket)
        expect(hcl.closeParenthesis)
        return { type: { name: word, elements }, optional: false }
      }
      throw new Error(word)
    }
    try {
      const { type } = one()
      return at === words.length ? type : undefined
    } catch {
      return undefined
    }
  }

  /** Whether a value has the type: Terraform's own conversions aside, the value as the graph writes it. */
  function has(type: Type, v: unknown): boolean {
    const { name, element, attributes, elements } = type
    if (name === types.any) return true
    if (name === types.string) return values.isText(v)
    if (name === types.number) return values.isNumber(v)
    if (name === types.bool) return values.isBoolean(v)
    if (element !== undefined && name === types.map) return values.isObject(v) && !Array.isArray(v) && Object.values(v).every((x) => has(element, x))
    if (element !== undefined) return Array.isArray(v) && v.every((x) => has(element, x))
    if (elements !== undefined) return Array.isArray(v) && v.length === elements.length && elements.every((t, i) => has(t, v[i]))
    if (attributes === undefined || !values.isObject(v) || Array.isArray(v)) return false
    const given = v as Record<string, unknown>
    return attributes.every((a) => (a.name in given ? has(a.type, given[a.name]) : a.optional))
  }

  return {
    /** What each resource and data source a module asks for may do, by its type. */
    asked: (reading: Reading): Asked[] =>
      reading.effects.map((e) => ({ ...e, ...(e.name in resources ? { effects: resources[e.name] } : {}) })),

    /** Each variable that declares a type, against the value the graph passes it. */
    types(reading: Reading, passed: Readonly<Record<string, unknown>>): DriverIssue[] {
      return reading.parameters.flatMap((p): DriverIssue[] => {
        if (p.type === undefined || !(p.name in passed)) return []
        const type = read(p.type)
        if (type === undefined) return [{ severity: Severity.warning, code: HoleCode.parameterTypeUnread, what: messages.parameterTypeUnread(p.name, p.type) }]
        const value = passed[p.name]
        return has(type, value) ? [] : [{ severity: Severity.error, code: HoleCode.parameterTypeMismatch, what: messages.parameterTypeMismatch(p.name, p.type, JSON.stringify(value)) }]
      })
    },
  }
}

export type Api = ReturnType<typeof body>
export default body
