# Branch review

*What the declarations that are not published yet add to the published graph (`trame.lock`), as of 12 December 2026.*

> **1 new declaration · 0 published declarations affected · 0 overlaps · 0 blocking holes added**

## What the branch redefines

The new declarations redefine nothing that is published.

## To check before merging

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| error | `shipment-gap` | A part of a value is removed by a removal ships, and nothing proves it (What it states, published) | [A part of a value is removed by a removal](principles.md#RemovedByARemoval) | trame |  |

## New declarations

| Declaration | Kind | Owner | Source |
|---|---|---|---|
| [A part of a value is removed by a removal](principles.md#RemovedByARemoval) | Architecture decision | trame | `src/principles.ts:159` |
