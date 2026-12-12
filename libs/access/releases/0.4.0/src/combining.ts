/** Access · Combining */

import { port } from "#trame/kinds/port"
import { fn } from "#trame/kinds/function"
import { standard } from "#trame/kinds/standard"
import { adr } from "#trame/kinds/adr"
import { CallersKnown } from "./product"

// How the rules that guard an entry point combine (C7, part 2): as XACML 3.0 says. Each rule, asked about a call, is
// Permit or Deny (its effect, when it applies), NotApplicable (when it does not), or Indeterminate when it fails,
// extended by its effect ({D} for a rule that denies, {P} for one that permits). How their decisions make one is a
// rule-combining algorithm: the product chooses one, a strategy of the port Combining. The admission runs the body on
// Permit only: anything else refuses the call (a deny-biased enforcement point, XACML 3.0 § 7.2.2).

/**
 * XACML 3.0
 * The decisions a rule and a policy give, as the OASIS standard names them, with the extended Indeterminate of its
 * combining algorithms: Indeterminate{D} (it could have denied), {P} (it could have permitted), {DP} (either).
 */
export const Xacml = standard({
  owner: "trame",
  serves: [CallersKnown],
  source: "eXtensible Access Control Markup Language (XACML) Version 3.0, OASIS Standard, 22 January 2013: § 5.14, § 7.11, § 7.13, Appendix C",
  url: "https://docs.oasis-open.org/xacml/3.0/xacml-3.0-core-spec-os-en.html",
  constants: {
    permit: { value: "Permit", meaning: "The requested access is permitted" },
    deny: { value: "Deny", meaning: "The requested access is denied" },
    notApplicable: { value: "NotApplicable", meaning: "No rule applies to the request" },
    indeterminateD: { value: "Indeterminate{D}", meaning: "An error occurred where a Deny could have been the decision" },
    indeterminateP: { value: "Indeterminate{P}", meaning: "An error occurred where a Permit could have been the decision" },
    indeterminateDP: { value: "Indeterminate{DP}", meaning: "An error occurred where either decision could have been given" },
  },
})

/** A decision of XACML 3.0, as its standard writes it. */
export type AccessDecision = string

/** How the decisions of the rules that guard a call, in their order, make one. */
export interface RuleCombining {
  combine(decisions: readonly AccessDecision[]): AccessDecision
}

/**
 * How rules combine
 * A rule-combining algorithm of XACML 3.0: the decisions of an entry point's rules, in their order, make one.
 */
export const Combining = port<RuleCombining>({ owner: "trame", declaredEffects: [] })

/**
 * Deny overrides
 * A Deny wins over any Permit; an error where a Deny could have been the decision wins over a Permit too
 * (XACML 3.0, C.2: urn:oasis:names:tc:xacml:3.0:rule-combining-algorithm:deny-overrides).
 */
export const DenyOverrides = fn({
  owner: "trame", implements: [Combining], serves: [CallersKnown],
  deps: { xacml: Xacml },
  body: ({ xacml }): RuleCombining => ({
    combine: (decisions) => {
      if (decisions.includes(xacml.deny)) return xacml.deny
      const permitted = decisions.includes(xacml.permit)
      const errorD = decisions.includes(xacml.indeterminateD)
      const errorP = decisions.includes(xacml.indeterminateP)
      if (decisions.includes(xacml.indeterminateDP) || (errorD && (errorP || permitted))) return xacml.indeterminateDP
      if (errorD) return xacml.indeterminateD
      if (permitted) return xacml.permit
      return errorP ? xacml.indeterminateP : xacml.notApplicable
    },
  }),
})

/**
 * Permit overrides
 * A Permit wins over any Deny; an error where a Permit could have been the decision wins over a Deny too
 * (XACML 3.0, C.4: urn:oasis:names:tc:xacml:3.0:rule-combining-algorithm:permit-overrides).
 */
export const PermitOverrides = fn({
  owner: "trame", implements: [Combining], serves: [CallersKnown],
  deps: { xacml: Xacml },
  body: ({ xacml }): RuleCombining => ({
    combine: (decisions) => {
      if (decisions.includes(xacml.permit)) return xacml.permit
      const denied = decisions.includes(xacml.deny)
      const errorD = decisions.includes(xacml.indeterminateD)
      const errorP = decisions.includes(xacml.indeterminateP)
      if (decisions.includes(xacml.indeterminateDP) || (errorP && (errorD || denied))) return xacml.indeterminateDP
      if (errorP) return xacml.indeterminateP
      if (denied) return xacml.deny
      return errorD ? xacml.indeterminateD : xacml.notApplicable
    },
  }),
})

/**
 * First applicable
 * The decision of the first rule, in their order, that is not NotApplicable
 * (XACML 3.0, C.8: urn:oasis:names:tc:xacml:1.0:rule-combining-algorithm:first-applicable).
 */
export const FirstApplicable = fn({
  owner: "trame", implements: [Combining], serves: [CallersKnown],
  deps: { xacml: Xacml },
  body: ({ xacml }): RuleCombining => ({
    combine: (decisions) => decisions.find((d) => d !== xacml.notApplicable) ?? xacml.notApplicable,
  }),
})

/**
 * Deny unless permit
 * Permit when a rule permits; Deny otherwise, never NotApplicable nor Indeterminate
 * (XACML 3.0, C.10: urn:oasis:names:tc:xacml:3.0:rule-combining-algorithm:deny-unless-permit).
 */
export const DenyUnlessPermit = fn({
  owner: "trame", implements: [Combining], serves: [CallersKnown],
  deps: { xacml: Xacml },
  body: ({ xacml }): RuleCombining => ({
    combine: (decisions) => (decisions.includes(xacml.permit) ? xacml.permit : xacml.deny),
  }),
})

/**
 * Permit unless deny
 * Deny when a rule denies; Permit otherwise, never NotApplicable nor Indeterminate
 * (XACML 3.0, C.11: urn:oasis:names:tc:xacml:3.0:rule-combining-algorithm:permit-unless-deny).
 */
export const PermitUnlessDeny = fn({
  owner: "trame", implements: [Combining], serves: [CallersKnown],
  deps: { xacml: Xacml },
  body: ({ xacml }): RuleCombining => ({
    combine: (decisions) => (decisions.includes(xacml.deny) ? xacml.deny : xacml.permit),
  }),
})

/**
 * How rules combine is the product's strategy
 * XACML 3.0's rule-combining algorithms are strategies of one port; a product chooses the one its rules are written for.
 */
export const CombiningChosenByTheProduct = adr({
  owner: "trame",
  context: "Several rules may guard one entry point: a role, a relation to the resource, an attribute of it. How their answers make one decision is a choice products make differently (a forbidding rule that always wins, a permitting one that does), which XACML 3.0 names and specifies.",
  consequences: "The port Combining has XACML 3.0's rule-combining algorithms as strategies (deny-overrides, permit-overrides, first-applicable, deny-unless-permit, permit-unless-deny); a product chooses one by a binding, where its admission runs. The admission runs the body on Permit only.",
  rejected: {
    "One algorithm for every product (as Cedar's: forbid overrides)": "a product written for another way would have to bend its rules to it",
    "A decision naming the algorithm, read by the admission": "a strategy hidden in a body",
  },
  serves: [CallersKnown],
  appliedBy: [Combining, DenyOverrides, PermitOverrides, FirstApplicable, DenyUnlessPermit, PermitUnlessDeny],
})
