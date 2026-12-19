/** Trame · Approvals */

import { approval } from "../kinds/approval"
import { ExampleShapeAmendment, GuardedEntryLimited } from "./scenarios"
import { ScenarioApplicationOwned, ScenarioPageOwned } from "./command-scenarios"
import {
  MainBranchAmendment, MainBranchAmendment2, MainBranchAmendment3,
  RepositoryProjectsAmendment, RepositoryProjectsAmendment2, RepositoryProjectsAmendment3, RepositoryProjectsAmendment4,
  RepositoryProjectsAmendment5, SiteOnGitHubAmendment, SiteOnGitHubAmendment2, PoseliaNoLongerListedForNpm,
  PoseliaNoLongerListedForPullRequests,
} from "./sdlc"

// What the team that answers for Trame approved on 19 December 2026, by ghalaax's word in the session that wrote these
// amendments: the projects of the repository, the site, the repository's settings, the scenarios' data, and what the
// workflows install. An amendment is approved by who answers for what it amends: here the team, trame.

const why = "approved by ghalaax on 19 December 2026, written at his word by claude"

/** Approval of the scenarios' application, Trame's own */
export const ScenarioApplicationOwnedApproval = approval({ approves: ScenarioApplicationOwned, owner: "trame", why })

/** Approval of the page the scenarios deliver */
export const ScenarioPageOwnedApproval = approval({ approves: ScenarioPageOwned, owner: "trame", why })

/** Approval of the example's shape, which plays signing in */
export const ExampleShapeAmendmentApproval = approval({ approves: ExampleShapeAmendment, owner: "trame", why })

/** Approval of the example's entry point guarded by an agent's limit */
export const GuardedEntryLimitedApproval = approval({ approves: GuardedEntryLimited, owner: "trame", why })

/** Approval of libs/access as a project of the repository */
export const RepositoryProjectsAmendmentApproval = approval({ approves: RepositoryProjectsAmendment, owner: "trame", why })

/** Approval of libs/signatures as a project of the repository */
export const RepositoryProjectsAmendment2Approval = approval({ approves: RepositoryProjectsAmendment2, owner: "trame", why })

/** Approval of libs/npm as a project of the repository */
export const RepositoryProjectsAmendment3Approval = approval({ approves: RepositoryProjectsAmendment3, owner: "trame", why })

/** Approval of Trame reading Poselia, since replaced */
export const RepositoryProjectsAmendment4Approval = approval({ approves: RepositoryProjectsAmendment4, owner: "trame", why })

/** Approval of Trame reading examples/staged */
export const RepositoryProjectsAmendment5Approval = approval({ approves: RepositoryProjectsAmendment5, owner: "trame", why })

/** Approval of libs/access's graph on the site */
export const SiteOnGitHubAmendmentApproval = approval({ approves: SiteOnGitHubAmendment, owner: "trame", why })

/** Approval of libs/signatures's graph on the site */
export const SiteOnGitHubAmendment2Approval = approval({ approves: SiteOnGitHubAmendment2, owner: "trame", why })

/** Approval of the npm workflow installing nothing besides */
export const PoseliaNoLongerListedForNpmApproval = approval({ approves: PoseliaNoLongerListedForNpm, owner: "trame", why })

/** Approval of the pull requests' workflow installing nothing besides */
export const PoseliaNoLongerListedForPullRequestsApproval = approval({ approves: PoseliaNoLongerListedForPullRequests, owner: "trame", why })

/** Approval of the repository's site on GitHub Pages */
export const MainBranchAmendmentApproval = approval({ approves: MainBranchAmendment, owner: "trame", why })

/** Approval of libs/access's check required on each pull request */
export const MainBranchAmendment2Approval = approval({ approves: MainBranchAmendment2, owner: "trame", why })

/** Approval of libs/signatures's check required on each pull request */
export const MainBranchAmendment3Approval = approval({ approves: MainBranchAmendment3, owner: "trame", why })
