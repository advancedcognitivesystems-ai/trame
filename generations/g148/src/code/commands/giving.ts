// Evidence given: what a person gives, attributed to them, on what is there now, as trame evidence and the page take it
// (since g146). On an architecture decision that adopts a library's, `adopted` (since g141): its owner adopts them as
// they say now, tied to their fingerprint; refused to someone who is not its owner nor one of the team that owns it. On
// a check: its verdict, for the artefacts as they were last built. On a review (or the dataset or node it reviews): an
// approval, or changes asked, of each row in each language (or those named), or of the node's declaration as it is
// written. On an artefact: where it was deployed. Someone who is not of the role that signs it, or who reviews their
// own work when the role forbids it, is refused. It writes nothing: the command that asks records what it gives.

import {
  KindName, CheckEdge, ReviewEdge, RoleField, EvidenceSource, SignatureType, AdrEdge, ActorField, ActorEdge, daysBetween, type Delegation, type ProvidedBy, type View,
  type Compilation, type EvidenceAsked,
} from "../../../trame/kernel"
import type { CommandMessages } from "../../messages"
import type { TrameCommands } from "../../conventions"
import type { Counts, Sequences, ValueTypes } from "#std/algebra"
import type { Ctx } from "./preparation"
import type { Api as SdlcApi, Entry } from "./sdlc-evidence"

export interface Deps {
  line: ProvidedBy<typeof TrameCommands>
  sdlc: SdlcApi
  sequences: ProvidedBy<typeof Sequences>
  counts: ProvidedBy<typeof Counts>
  values: ProvidedBy<typeof ValueTypes>
  messages: ProvidedBy<typeof CommandMessages>
}

/** Evidence asked for, with where and when: the project's root, the day it is given, and a URL for a deployment. */
export interface Given extends EvidenceAsked {
  readonly today: string
  readonly url?: string
}

/** What evidence given gives: why it is refused, or the records to add. */
export type Gives = { refused: string[]; entries?: undefined } | { refused?: undefined; entries: Entry[] }

/** A row of a dataset as the dataset judged it: the fingerprint a review of it must have seen. */
interface Row { row: string; language?: string; fingerprint?: string }

/** A refusal met on the way, which ends what is given. */
class Refused {
  constructor(readonly lines: string[]) {}
}

const body = (deps: Deps) => {
  const { messages, sdlc, line, values } = deps
  const { head, last } = deps.sequences
  const { one, zero } = deps.counts

  function give(ctx: Ctx, asked: Given): Gives {
    const { c, comp } = ctx
    const refuse = (lines: string[]): never => {
      throw new Refused(lines)
    }
    try {
      const { verdict, by } = asked
      if (verdict !== line.passed && verdict !== line.failed && verdict !== line.adopted) refuse([messages.evidenceUsage(line.passed, line.failed, line.adopted)])
      const target = comp.all().nodes().find((v) => v.id === asked.node || v.ref === asked.node)
      if (!target) return refuse([messages.noNodeNamed(asked.node)])
      const out = (g: Compilation, v: View, edge: string) => g.from(v).out(edge).nodes()
      // For someone (--for, C4): the evidence is theirs, the agent who gives it named with it, under a delegation of the role.
      const principal = asked.for ?? by
      const given = {
        at: asked.today, value: verdict === line.failed ? zero : one, by: principal, ...(asked.for === undefined ? {} : { through: [by] }),
        signature: SignatureType.attribution,
        ...(asked.note === undefined ? {} : { note: asked.note }), ...(asked.url === undefined ? {} : { url: asked.url }),
      }
      const lastBuilt = (a: View) => last(a.evidence.filter((e) => e.source === EvidenceSource.built))?.fingerprint

      /**
       * The role that signs it, if any: the person must be one of its people, and not the author when it forbids it. Given
       * for someone (C4), that person must be, and the agent must act for them under a delegation of the role still in
       * force; neither may be the author when the role forbids it.
       */
      const signs = (role: View | undefined, author?: string) => {
        if (!role) return
        const people = role.field(RoleField.people)
        const listed = Array.isArray(people) ? people.filter(values.isText) : []
        if (!listed.includes(principal)) refuse([messages.notOfTheRole(principal, role.title, listed)])
        if (asked.for !== undefined) {
          const declared = role.field(RoleField.delegations)
          const delegations = (Array.isArray(declared) ? declared : []) as Delegation[]
          const mine = delegations.filter((d) => d.agent === by && d.for === principal)
          if (!mine.length) refuse([messages.notDelegated(by, principal, role.title)])
          if (!mine.some((d) => values.isText(d.until) && daysBetween(asked.today, d.until) >= zero)) {
            refuse([messages.delegationOver(by, principal, role.title)])
          }
        }
        if (role.field(RoleField.notAuthor) === true && (principal === author || by === author)) refuse([messages.ownWork(by, role.title)])
      }

      /** A review of a subject: each row of a dataset, in each language (those named), or the node as it is written. */
      const reviewOf = (subject: View): Entry[] => {
        if (subject.kind === KindName.dataset) {
          const rows = (subject.result<{ reviews?: Row[] }>()?.reviews ?? [])
            .filter((r) => (asked.subject === undefined || r.row === asked.subject) && (asked.language === undefined || r.language === asked.language))
          if (!rows.length) refuse([messages.noRowNamed(subject.title, asked.subject, asked.language)])
          return rows.map((r) => ({
            node: subject.ref, source: EvidenceSource.review, subject: r.row, ...(r.language === undefined ? {} : { language: r.language }),
            fingerprint: r.fingerprint, ...given,
          }))
        }
        return [{ node: subject.ref, source: EvidenceSource.review, fingerprint: sdlc.of(subject.decl?.sourceText), ...given }]
      }

      /** Is this person the owner, or one of the team that owns it (since g141)? */
      const owns = (v: View): boolean => {
        if (principal === v.owner) return true
        // The actors a library declares too (libs/team's, since g142): a compilation's own nodes leave them out.
        const team = c.graph.all(KindName.actor).nodes().find((a) => a.field(ActorField.handle) === v.owner)
        return team !== undefined && c.graph.from(team).out(ActorEdge.members).nodes().some((m) => m.field(ActorField.handle) === principal)
      }

      // An adoption (since g141): the owner takes a library's decisions as they say now.
      if (verdict === line.adopted) {
        if (target.kind !== KindName.adr || !out(comp, target, AdrEdge.adopts).length) refuse([messages.adoptsNothing(target.title)])
        if (asked.for !== undefined || !owns(target)) refuse([messages.notTheOwner(principal, target.title, target.owner)])
        const fingerprint = target.result<{ adopted?: string }>()?.adopted
        return { entries: [{ node: target.ref, source: EvidenceSource.adopted, fingerprint, ...given }] }
      }
      if (target.kind === KindName.check) {
        signs(head(out(comp, target, CheckEdge.by)))
        const fingerprint = sdlc.checked(out(comp, target, CheckEdge.on).map(lastBuilt))
        if (fingerprint === undefined) refuse([messages.checkNotBuilt(target.title)])
        return { entries: [{ node: target.ref, source: EvidenceSource.check, fingerprint, ...given }] }
      }
      if (target.kind === KindName.review) {
        const role = head(out(comp, target, ReviewEdge.by))
        return {
          entries: out(comp, target, ReviewEdge.of).flatMap((subject) => {
            signs(role, subject.owner)
            return reviewOf(subject)
          }),
        }
      }
      if (target.kind === KindName.artifact) {
        if (asked.url === undefined) refuse([messages.deploymentNeedsUrl(target.title)])
        return { entries: [{ node: target.ref, source: EvidenceSource.deployed, fingerprint: lastBuilt(target), ...given }] }
      }
      return { entries: reviewOf(target) }
    } catch (e) {
      if (e instanceof Refused) return { refused: e.lines }
      throw e
    }
  }

  return { give }
}

export type Api = ReturnType<typeof body>
export default body
