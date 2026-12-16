# Branch review

*What the declarations that are not published yet add to the published graph (`trame.lock`), as of 16 December 2026.*

> **1 new declaration · 0 published declarations affected · 1 overlap · 0 blocking holes added**

## What the branch redefines

| Target | Path | Declared | Requested | By | Outcome |
|---|---|---|---|---|---|
| [The repository's projects](sdlc.md#RepositoryProjects) | `value` | { name: trame, dir: ., runners: RunnersWritten, reads: reservations }, { name: std, dir: std, runners: RunnersWritten }, { name: ci, dir: ci, runners: RunnersWritten }, { name: team, dir: libs/team, runners: RunnersWritten }, { name: data, dir: libs/data, runners: RunnersWritten }, { name: machine, dir: libs/machine, runners: RunnersWritten }, { name: judgment, dir: libs/judgment, runners: RunnersWritten }, { name: commands, dir: libs/commands, runners: RunnersWritten }, { name: documents, dir: libs/documents, runners: RunnersWritten }, { name: geometry, dir: libs/geometry }, { name: reservations, dir: examples/reservations, runners: RunnersWritten, scenarios: true }, { name: poselia, dir: apps/poselia, runners: RunnersWritten } | { name: trame, dir: ., runners: RunnersWritten, reads: reservations }, { name: std, dir: std, runners: RunnersWritten }, { name: ci, dir: ci, runners: RunnersWritten }, { name: team, dir: libs/team, runners: RunnersWritten }, { name: data, dir: libs/data, runners: RunnersWritten }, { name: machine, dir: libs/machine, runners: RunnersWritten }, { name: judgment, dir: libs/judgment, runners: RunnersWritten }, { name: commands, dir: libs/commands, runners: RunnersWritten }, { name: documents, dir: libs/documents, runners: RunnersWritten }, { name: npm, dir: libs/npm, runners: RunnersWritten }, { name: access, dir: libs/access, runners: RunnersWritten }, { name: signatures, dir: libs/signatures, runners: RunnersWritten }, { name: geometry, dir: libs/geometry }, { name: reservations, dir: examples/reservations, runners: RunnersWritten, scenarios: true }, { name: poselia, dir: apps/poselia, runners: RunnersWritten } | [Trame in public: libs/npm is a project of the repository, carried after the libraries it imports](sdlc.md#RepositoryProjectsAmendment3) | applied ("C4: libs/signatures is a project of the repository, carried after the libraries it imports" replaces "C7: libs/access is a project of the repository, carried after the libraries it imports"; "Trame in public: libs/npm is a project of the repository, carried after the libraries it imports" replaces "C4: libs/signatures is a project of the repository, carried after the libraries it imports") |

- [The repository's projects](sdlc.md#RepositoryProjects), in force on 16 December 2026 with the branch: `value` = { name: trame, dir: ., runners: RunnersWritten, reads: reservations }, { name: std, dir: std, runners: RunnersWritten }, { name: ci, dir: ci, runners: RunnersWritten }, { name: team, dir: libs/team, runners: RunnersWritten }, { name: data, dir: libs/data, runners: RunnersWritten }, { name: machine, dir: libs/machine, runners: RunnersWritten }, { name: judgment, dir: libs/judgment, runners: RunnersWritten }, { name: commands, dir: libs/commands, runners: RunnersWritten }, { name: documents, dir: libs/documents, runners: RunnersWritten }, { name: npm, dir: libs/npm, runners: RunnersWritten }, { name: access, dir: libs/access, runners: RunnersWritten }, { name: signatures, dir: libs/signatures, runners: RunnersWritten }, { name: geometry, dir: libs/geometry }, { name: reservations, dir: examples/reservations, runners: RunnersWritten, scenarios: true }, { name: poselia, dir: apps/poselia, runners: RunnersWritten }

## Overlaps

> Overlap on `value` of [The repository's projects](sdlc.md#RepositoryProjects), between [C7: libs/access is a project of the repository, carried after the libraries it imports](sdlc.md#RepositoryProjectsAmendment), [C4: libs/signatures is a project of the repository, carried after the libraries it imports](sdlc.md#RepositoryProjectsAmendment2) and [Trame in public: libs/npm is a project of the repository, carried after the libraries it imports](sdlc.md#RepositoryProjectsAmendment3): [Trame in public: libs/npm is a project of the repository, carried after the libraries it imports](sdlc.md#RepositoryProjectsAmendment3) prevails ("C4: libs/signatures is a project of the repository, carried after the libraries it imports" replaces "C7: libs/access is a project of the repository, carried after the libraries it imports"; "Trame in public: libs/npm is a project of the repository, carried after the libraries it imports" replaces "C4: libs/signatures is a project of the repository, carried after the libraries it imports").

## To check before merging

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| error | `shipment-gap` | Trame in public: libs/npm is a project of the repository, carried after the libraries it imports ships, and nothing proves it (What it states, published) | [Trame in public: libs/npm is a project of the repository, carried after the libraries it imports](sdlc.md#RepositoryProjectsAmendment3) | claude |  |
| warning | `amendment-awaits-approval` | Awaits the approval of trame, who answers for “The repository's projects” | [Trame in public: libs/npm is a project of the repository, carried after the libraries it imports](sdlc.md#RepositoryProjectsAmendment3) | trame |  |

## New declarations

| Declaration | Kind | Owner | Source |
|---|---|---|---|
| [Trame in public: libs/npm is a project of the repository, carried after the libraries it imports](sdlc.md#RepositoryProjectsAmendment3) | Amendment | claude | `src/sdlc.ts:1161` |
