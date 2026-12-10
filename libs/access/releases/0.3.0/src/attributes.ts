/** Access · Attributes */

import type { Caller, CallerAttributes } from "#trame/kernel"
import { standard } from "#trame/kinds/standard"
import { extensionPoint } from "#trame/kinds/port"
import { CallersKnown } from "./product"

// What a caller is besides who (C7, access 0.3.0): the attributes of the subject, as NIST's ABAC names them, which the
// rules that guard a call read with those of the resource (a record they find) and of the moment (the clock). Each
// add-on of the extension point gives some, of a caller identified: what the product keeps of its people. A provider's
// claims are given by the provider's identification itself, as its settings name them.

/**
 * Attribute-based access control
 * Access granted or refused by rules over the attributes of the subject (who calls), of the object (what is asked) and
 * of the environment (the moment, the place), each a name and its value: NIST's definition.
 */
export const Abac = standard({
  owner: "trame",
  serves: [CallersKnown],
  source: "NIST Special Publication 800-162, Guide to Attribute Based Access Control (ABAC) Definition and Considerations, § 2.1 and § 3 (subject, object and environment attributes; rules over them)",
  url: "https://csrc.nist.gov/pubs/sp/800/162/upd2/final",
  constants: {},
})

/** What an add-on gives of a caller identified: some of their attributes, by name. */
export interface SubjectAttributing {
  of(caller: Caller): Promise<CallerAttributes>
}

/**
 * The attributes of who calls
 * The extension point of the admission (access 0.3.0): each add-on a product's choice makes gives some attributes of a
 * caller once identified, read where the product keeps them; the admission gives the caller all of them, the provider's
 * claims first, before the rules that guard the call are asked. None chosen, a caller carries only what identified them.
 */
export const SubjectAttributes = extensionPoint<SubjectAttributing>({ owner: "trame", declaredEffects: { of: ["read", "network", "asynchronous"] } })
