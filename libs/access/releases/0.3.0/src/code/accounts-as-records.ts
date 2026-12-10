// The accounts, sessions and roles of a product kept as its records (C7, access 0.1.0): a password hashed before it is
// kept; a session opened by the right password, its token given once and kept only as its digest, until the time the
// product decides; a role granted or taken back, each person's roles a record; a password changed by whoever gives the
// one it replaces (access 0.3.0).

import type { ProvidedBy, Quantity } from "#trame/kernel"
import type { RecordStore } from "#data/records"
import type { Model } from "#data/kinds/entity"
import type { Clock } from "#std/running"
import type { Time } from "#std/measures"
import type { Account, Session, Holder, PasswordHashing, TokenDrawing, SessionWay, Opened, AccountKeeping } from "../accounts"

export interface Deps {
  records: RecordStore
  accounts: ProvidedBy<typeof Account>
  sessions: ProvidedBy<typeof Session>
  holders: ProvidedBy<typeof Holder>
  passwords: PasswordHashing
  tokens: TokenDrawing
  clock: Clock
  settings: SessionWay
  time: ProvidedBy<typeof Time>
}

const body = ({ records, accounts, sessions, holders, passwords, tokens, clock, settings, time }: Deps): AccountKeeping => {
  const rolesOf = async (person: string) => (await records.find(holders, person))?.roles
  const holding = async (person: string, roles: readonly string[], had: readonly string[] | undefined) =>
    had === undefined ? records.insert(holders, { person, roles: [...roles] }) : records.update(holders, person, { roles: [...roles] })
  return {
    create: async (person, password) => {
      if (await records.find(accounts, person)) return false
      await records.insert(accounts, { person, password: await passwords.hash(password) })
      return true
    },
    open: async (person, password): Promise<Opened | undefined> => {
      const account = await records.find(accounts, person)
      if (!account || !(await passwords.verify(password, account.password))) return undefined
      const token = tokens.draw()
      const until = new Date(clock.now().getTime() + time.in.millisecond(settings.lasts as Quantity<typeof Time>)).toISOString()
      await records.insert(sessions, { token: tokens.digest(token), person, until })
      return { token, until }
    },
    close: async (token) => {
      const digest = tokens.digest(token)
      const session = await records.find(sessions, digest)
      if (session) await records.update(sessions, digest, { until: clock.now().toISOString() })
    },
    grant: async (person, role) => {
      const had = await rolesOf(person)
      if (!had?.includes(role)) await holding(person, [...(had ?? []), role], had)
    },
    revoke: async (person, role) => {
      const had = await rolesOf(person)
      if (had?.includes(role)) await holding(person, had.filter((r) => r !== role), had)
    },
    holds: async (person, role) => !!(await rolesOf(person))?.includes(role),
    change: async (person, password, next) => {
      const account = await records.find(accounts, person)
      if (!account || !(await passwords.verify(password, account.password))) return false
      await records.update(accounts, person, { password: await passwords.hash(next) })
      return true
    },
  }
}

export type Api = ReturnType<typeof body>
export default body
