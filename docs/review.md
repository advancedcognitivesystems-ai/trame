# Branch review

*What the declarations that are not published yet add to the published graph (`trame.lock`), as of 16 December 2026.*

> **3 new declarations · 0 published declarations affected · 0 overlaps · 0 blocking holes added**

## What the branch redefines

The new declarations redefine nothing that is published.

## To check before merging

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| error | `shipment-gap` | A project reaches Trame from npm ships, and nothing proves it (What it states, published) | [A project reaches Trame from npm](platform.md#ProjectsFromNpm) | trame |  |
| error | `shipment-gap` | How a generation is published on npm ships, and nothing proves it (What it states, published) | [How a generation is published on npm](sdlc.md#NpmSettings) | trame |  |
| error | `shipment-gap` | The engine on npm ships, and nothing proves it (What it states, published) | [The engine on npm](sdlc.md#TheEngineOnNpm) | trame |  |

## New declarations

| Declaration | Kind | Owner | Source |
|---|---|---|---|
| [A project reaches Trame from npm](platform.md#ProjectsFromNpm) | Architecture decision | trame | `src/platform.ts:774` |
| [How a generation is published on npm](sdlc.md#NpmSettings) | Decision | trame | `src/sdlc.ts:868` |
| [The engine on npm](sdlc.md#TheEngineOnNpm) | Architecture decision | trame | `src/sdlc.ts:895` |
