# Owners

*What each person must decide, settle or watch on 1 December 2026, and what they own.*

| Owner | To decide or settle | Errors | To watch | Owns |
|---|---|---|---|---|
| ghalaax | 0 | 0 | 7 | 25 |

<a id="ghalaax"></a>

## ghalaax

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `package-newer` | trame 143 is out, the reference names 142: trame upgrade trame moves it | [Trame](packages.md#Language) | ghalaax |  |
| warning | `package-newer` | std 0.35.0 is out, the reference names 0.34.0: trame upgrade std moves it | [The standard library](packages.md#StandardLibrary) | ghalaax |  |
| warning | `shipment-awaits` | To ship: The library of geometry is unknown | [The next version](sdlc.md#NextVersion) | ghalaax |  |
| warning | `artifact-stale` | Built from code that has changed since, or by another engine than the one pinned: trame ship builds it again | [The library of geometry](sdlc.md#TheLibrary) | ghalaax |  |
| warning | `package-newer` | commands 0.6.2 is out, the reference names 0.6.1: trame upgrade commands moves it | [commands](taken.md#commandsLibrary) | ghalaax |  |
| warning | `package-newer` | documents 0.6.2 is out, the reference names 0.6.1: trame upgrade documents moves it | [documents](taken.md#documentsLibrary) | ghalaax |  |
| warning | `adoption-awaited` | Adopts The commands, taken whole and The documents' choices, taken whole: its owner has not adopted it yet (trame evidence taken.TakenFromTheLibraries adopted --by ghalaax) | [Taken from the libraries](taken.md#TakenFromTheLibraries) | ghalaax |  |

### Owns

| Node | Kind | State |
|---|---|---|
| [Angle](angles.md#Angle) | Quantity |  |
| [How an angle is written in each of its units.](angles.md#AngleSymbols) | Message catalog |  |
| [The library of continuous integration](packages.md#ContinuousIntegration) | Package |  |
| [Trame](packages.md#Language) | Package |  |
| [The people of the repository](packages.md#People) | Package |  |
| [The standard library](packages.md#StandardLibrary) | Package |  |
| [Geometry written once](product.md#GeometryWrittenOnce) | Goal |  |
| [Version 0.1.0](releases.md#R0_1_0) | Release |  |
| [Version 0.2.0](releases.md#R0_2_0) | Release |  |
| [Its decisions applied](sdlc.md#DecisionsApplied) | Obligation |  |
| [The next version](sdlc.md#NextVersion) | Shipment | **unknown** |
| [Its packages safe](sdlc.md#PackagesSafe) | Obligation |  |
| [The library of geometry](sdlc.md#TheLibrary) | Artefact | **unknown** |
| [How a version is made](sdlc.md#VersionMode) | Policy |  |
| [Browser](taken.md#Browser) | Environment |  |
| [commands](taken.md#commandsLibrary) | Package |  |
| [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken) | Technical choice | **held** |
| [documents](taken.md#documentsLibrary) | Package |  |
| [Local](taken.md#Local) | Environment |  |
| [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken) | Technical choice | **held** |
| [Taken from the libraries](taken.md#TakenFromTheLibraries) | Architecture decision | **held** |
| [The axes](vectors.md#Axes) | Decision |  |
| [The tolerance](vectors.md#Tolerance) | Decision |  |
| [Vectors](vectors.md#Vectors) | Algebraic structure | **held** |
| [A vector is three numbers](vectors.md#VectorsAsTriples) | Architecture decision | **held** |
