/** Poselia · Approvals */

import { approval } from "#trame/kinds/approval"
import { MergeNoLongerSaid, PreviewOnGitHubAmendment, PullRequestsOnGitHubAmendment } from "./sdlc"
import { AxesOfTheMat } from "./space"

// What was approved on 19 December 2026, by ghalaax's word in a session of claude's: each amendment by who answers for
// what it amends, ghalaax for Poselia's workflows, the team trame for geometry's axes.

const why = "approved by ghalaax on 19 December 2026, written at his word by claude"

/** Approval of the merging word leaving the settings */
export const MergeNoLongerSaidApproval = approval({ approves: MergeNoLongerSaid, owner: "ghalaax", why })

/** Approval of the preview's runner, attestation and public stage */
export const PreviewOnGitHubAmendmentApproval = approval({ approves: PreviewOnGitHubAmendment, owner: "ghalaax", why })

/** Approval of the pull requests' runner */
export const PullRequestsOnGitHubAmendmentApproval = approval({ approves: PullRequestsOnGitHubAmendment, owner: "ghalaax", why })

/** Approval of the axes of the mat */
export const AxesOfTheMatApproval = approval({ approves: AxesOfTheMat, owner: "trame", why })
