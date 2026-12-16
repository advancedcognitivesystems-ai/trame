# Branch review

*What the declarations that are not published yet add to the published graph (`trame.lock`), as of 16 December 2026.*

> **1 new declaration · 0 published declarations affected · 0 overlaps · 0 blocking holes added**

## What the branch redefines

The new declarations redefine nothing that is published.

## To check before merging

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| error | `shipment-gap` | An entry point says who may call it ships, and nothing proves it (What it states, published) | [An entry point says who may call it](obligations.md#SaysItsAudience) | trame |  |

## New declarations

| Declaration | Kind | Owner | Source |
|---|---|---|---|
| [An entry point says who may call it](obligations.md#SaysItsAudience) | Architecture decision | trame | `src/obligations.ts:345` |
