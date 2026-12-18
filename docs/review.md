# Branch review

*What the declarations that are not published yet add to the published graph (`trame.lock`), as of 18 December 2026.*

> **4 new declarations · 0 published declarations affected · 0 overlaps · 0 blocking holes added**

## What the branch redefines

| Target | Path | Declared | Requested | By | Outcome |
|---|---|---|---|---|---|
| [The commands the engine keeps](conventions.md#KeptCommands) | `value` | init, doctor, help, manifest, measure | init, doctor, help, manifest, measure, install | [Installing a project's packages, kept](conventions.md#InstallKept) | applied |

- [The commands the engine keeps](conventions.md#KeptCommands), in force on 18 December 2026 with the branch: `value` = init, doctor, help, manifest, measure, install

## To check before merging

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| error | `shipment-gap` | A project's packages installed by the engine, from the graph ships, and nothing proves it (What it states, published) | [A project's packages installed by the engine, from the graph](commands.md#InstalledByTheEngine) | trame |  |
| error | `shipment-gap` | trame install, on the command line ships, and nothing proves it (What it states, published) | [trame install, on the command line](conventions.md#InstallCommand) | trame |  |
| error | `shipment-gap` | Installing a project's packages, kept ships, and nothing proves it (What it states, published) | [Installing a project's packages, kept](conventions.md#InstallKept) | trame |  |
| error | `shipment-gap` | npm's clean install ships, and nothing proves it (What it states, published) | [npm's clean install](packages.md#NpmCleanInstall) | trame |  |

## New declarations

| Declaration | Kind | Owner | Source |
|---|---|---|---|
| [A project's packages installed by the engine, from the graph](commands.md#InstalledByTheEngine) | Architecture decision | trame | `src/commands.ts:410` |
| [trame install, on the command line](conventions.md#InstallCommand) | Standard | trame | `src/conventions.ts:229` |
| [Installing a project's packages, kept](conventions.md#InstallKept) | Amendment | trame | `src/conventions.ts:260` |
| [npm's clean install](packages.md#NpmCleanInstall) | Standard | trame | `src/packages.ts:194` |
