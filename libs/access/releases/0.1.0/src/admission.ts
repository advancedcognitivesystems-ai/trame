/** Access · Admission */

import type { Admitted } from "#trame/kernel"
import type { Request, Handler } from "#trame/kinds/entry-point"
import { port } from "#trame/kinds/port"
import { fn } from "#trame/kinds/function"
import { adr } from "#trame/kinds/adr"
import type { Admission } from "#trame/kinds/component"
import { Http } from "#std/web"
import { Counts } from "#std/algebra"
import { TheCaller } from "#std/access"
import { Identification } from "./identification"
import { AccessWords } from "./words"
import { CallersKnown } from "./product"

// The check before the body (C7): the language writes it into each program, before the body of an entry point whose
// audience carries an identity, and asks the admission its component depends on. The library's admission identifies the
// caller, refuses one nobody identified (401) or one who holds none of the roles the audience admits (403), as HTTP
// says, and runs the body for the caller within their scope, which keeps them to their own records.

/**
 * The admission
 * What a component's program asks before the body of an entry point whose audience carries an identity: a component
 * depends on it by the name the language reads (admission).
 */
export const CallerAdmission = port<Admission>({ owner: "trame", declaredEffects: { admit: ["read", "network", "time", "asynchronous"] } })

/**
 * Admitted by identity and roles
 * The caller identified, then the identities the audience carries and the roles it admits checked: refused as HTTP says
 * (401 nobody identified, 403 an identity or a role missing), or the body run for that caller, within their scope.
 */
export const AdmittedByRoles = fn({
  owner: "trame", implements: [CallerAdmission], serves: [CallersKnown],
  deps: { identification: Identification, scope: TheCaller, http: Http, counts: Counts, say: AccessWords },
  body: ({ identification, scope, http, counts, say }): Admission => ({
    admit: async (request: Request, asked: Admitted, handler: Handler) => {
      const caller = await identification.identify(request)
      if (!caller) return { status: http.unauthorized, body: say.unidentified() }
      if (!asked.carries.every((identity) => caller[identity] !== undefined)) return { status: http.forbidden, body: say.identityMissing() }
      if (counts.any(asked.admits) && !asked.admits.some((role) => caller.roles.includes(role))) return { status: http.forbidden, body: say.roleMissing() }
      return scope.within({ caller, everyOwner: asked.everyOwner }, () => handler({ ...request, caller }))
    },
  }),
})

/**
 * Who calls is checked before the body
 * The program asks the admission before the body of each entry point whose audience carries an identity: nothing in a
 * body can forget it, and the body receives who calls.
 */
export const CheckedBeforeTheBody = adr({
  owner: "trame",
  context: "An audience that carried an identity was a promise: whoever reached its entry points called as one of it, and a body that wanted to know who called had nowhere to ask.",
  consequences: "A component of a product whose audiences carry an identity depends on the admission (libs/access) and chooses, where it runs, how callers are identified; its programs refuse an unidentified caller (401) or a role missing (403), and each body runs for its caller, kept to their own records.",
  rejected: {
    "The body asks": "a body that forgets lets anyone in, and nothing proves it does not",
    "The HTTP server, chosen by environment": "where the check is made would not be in the graph, and a command or a message would need another",
  },
  serves: [CallersKnown],
  appliedBy: [CallerAdmission, AdmittedByRoles],
})
