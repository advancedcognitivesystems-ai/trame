# Snapshot

*The exact state expected on 19 December 2026, without history: the values in force, without the amendments that produced them.*

## Geometry · Angles

### How an angle is written in each of its units.

Message catalog · `AngleSymbols`

- Owner: trame

### Angle

Quantity · `Angle`

- Owner: trame
- Source: BIPM, The International System of Units (SI Brochure, 9th edition), Table 4 (radian) and Table 8 (degree)
- Address: https://www.bipm.org/en/publications/si-brochure
- Units: { radian: 1, degree: 0.02, turn: 6.28 }
- Written with: How an angle is written in each of its units.
- Serves: Geometry written once

## Geometry · Packages

### The library of continuous integration

Package · `ContinuousIntegration`

- Owner: trame
- Name: ci
- Version: 0.16.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../../ci/releases/0.16.0
- Serves: Geometry written once

### The judgment

Package · `Judgment`

- Owner: trame
- Name: judgment
- Version: 0.8.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../judgment/releases/0.8.0
- Serves: Geometry written once

### Trame

Package · `Language`

- Owner: trame
- Name: trame
- Version: 177
- How it joins the graph: language
- Where it comes from: path
- Its path: ../../generations/g177
- Serves: Geometry written once

### The people of the repository

Package · `People`

- Owner: trame
- Name: team
- Version: 0.4.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../team/releases/0.4.0
- Serves: Geometry written once

### The standard library

Package · `StandardLibrary`

- Owner: trame
- Name: std
- Version: 0.53.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../../std/releases/0.53.0
- Serves: Geometry written once

## Geometry · Product

### Geometry written once

Goal · `GeometryWrittenOnce`

- Owner: trame

## Geometry · Releases

### Version 0.1.0

Release · `R0_1_0`

- Released by: ghalaax
- Version: 0.1.0
- Released on: 2026-11-01
- What changes: Vectors in three dimensions with their laws, the quantity Angle (radian, degree, turn), the axes and the tolerance
- Fingerprint: 669d0698ae31c1c1
- Language: shared
- Serves: Geometry written once

### Version 0.2.0

Release · `R0_2_0`

- Released by: ghalaax
- Version: 0.2.0
- Released on: 2026-11-04
- What changes: On g101 and std 0.16.0; the library ships its versions through its own graph: NextVersion, its decisions applied and its packages safe
- Fingerprint: 541c5d013c8f9a50
- Language: shared
- Serves: Geometry written once

### Version 0.2.1

Release · `R0_2_1`

- Released by: ghalaax
- Version: 0.2.1
- Released on: 2026-12-01
- What changes: On g145, std 0.36.1 and the judgment: its versions judged by the judgment's obligations (P4), its commands and page taken from the libraries
- Fingerprint: 67a3dd14df7f4096
- Language: shared
- Serves: Geometry written once

### Version 0.3.0

Release · `R0_3_0`

- Released by: trame
- Version: 0.3.0
- Released on: 2026-12-16
- What changes: Geometry belongs to the team: its nodes are owned by trame, and it publishes what it states and records
- Fingerprint: b72cfa83e346118a
- Language: shared
- Serves: Geometry written once

### Version 0.4.0

Release · `R0_4_0`

- Released by: trame
- Version: 0.4.0
- Released on: 2026-12-16
- What changes: Its version leaves how it is made out: where its packages come from, its releases, its shipment, the commands it takes
- Fingerprint: 8cd3e895cdbd722f
- Language: shared
- Serves: Geometry written once

## Geometry · SDLC

### The library of geometry

Artefact · `TheLibrary` · **unknown**

- Owner: trame
- Path: src
- A version of the project: true
- Leaves out the modules: packages, releases, sdlc, taken

### The next version

Shipment · `NextVersion` · **unknown**

- Owner: trame
- Target: version
- Ships: The library of geometry
- Follows the policy: How a version is made

### Its decisions applied

Obligation · `DecisionsApplied`

- Owner: trame
- Serves: Geometry written once

### Its packages safe

Obligation · `PackagesSafe`

- Owner: trame
- Serves: Geometry written once

### What it states, published

Obligation · `StatementsPublished`

- Owner: trame
- A gap weighs: error
- Serves: Geometry written once

### How a version is made

Policy · `VersionMode`

- Owner: trame
- Its obligations: Its decisions applied, Its packages safe, What it states, published

## Geometry · What it takes

### Taken from the libraries

Architecture decision · `TakenFromTheLibraries` · **unknown**

- Decided by: trame
- Context: Every project runs the commands of libs/commands and shows its graph in libs/documents' page: the libraries compose what these need, with their reasons.
- Consequences: The project takes each composition whole in its environments; what a release of a library adds reaches it with the release.
- Serves: Geometry written once
- Applied by: What the libraries offer, taken: CommandsOnAMachine, What the libraries offer, taken: ThePageInABrowser, What libs/npm offers, taken: PublishedFromAMachine

### commands

Package · `commandsLibrary`

- Owner: trame
- Name: commands
- Version: 0.10.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../commands/releases/0.10.0
- Serves: Geometry written once

### documents

Package · `documentsLibrary`

- Owner: trame
- Name: documents
- Version: 0.9.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../documents/releases/0.9.0
- Serves: Geometry written once

### npm

Package · `npmLibrary`

- Owner: trame
- Name: npm
- Version: 0.4.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../npm/releases/0.4.0
- Serves: Geometry written once

### What the libraries offer, taken: CommandsOnAMachine

Technical choice · `CommandsTaken` · **held**

- Decided by: trame
- Context: Every project runs the same commands on its own graph: the engine's own reached its modules, out of reach of any project's choice.
- In: Local

### What the libraries offer, taken: ThePageInABrowser

Technical choice · `PageTaken` · **held**

- Decided by: trame
- Context: A project assembles the library's page for its own environment of a browser: what the program asks of the browser is what every browser has.
- In: Browser

### What libs/npm offers, taken: PublishedFromAMachine

Technical choice · `PublishedTaken` · **unknown**

- Decided by: trame
- Context: Each project publishes its own versions: the command reads the project at hand, and asks npm through the source of its origin, npm itself on a machine.
- In: Local

### Browser

Environment · `Browser`

- Owner: trame

### Local

Environment · `Local`

- Owner: trame

## Geometry · Vectors

### Vectors

Algebraic structure · `Vectors` · **held**

- Owner: trame
- Constants: { none: { value: 0, meaning: The coordinate of the origin along each axis: no distance } }
- Parameters: { axes: vectors.Axes, tolerance: vectors.Tolerance, angles: angles.Angle }
- Laws: { says: Adding is commutative and associative, the origin adds nothing, the difference undoes it, holds: (rule) }, { says: The dot product is symmetric, distributes over addition, and gives a vector's length squared, holds: (rule) }, { says: The cross product is perpendicular to both its factors, and changes sign when they swap, holds: (rule) }, { says: A unit has a length of one and the direction it came from, or is the origin when there was none, holds: (rule) }, { says: A direction makes no angle with itself, a half turn with its opposite, a quarter turn with what it crosses, holds: (rule) }, { says: The axes are right-handed, and forward turned by a quarter turn on the floor is left, holds: (rule) }, { says: Mixing goes from the first at none of the way to the second at all of it, through their middle, holds: (rule) }
- Serves: Geometry written once
- Depends on: The axes, The tolerance, Angle

### The axes

Decision · `Axes`

- Decided by: trame
- Value: { forward: 1, 0, 0, left: 0, 1, 0, up: 0, 0, 1 }
- Rejected: Up as the second axis, as three.js has it, a body on the floor would be measured by its depth; a drawing turns the axes at its own edge; Left-handed axes, the cross product would point down, and every rule that turns a direction would change sign

### The tolerance

Decision · `Tolerance`

- Decided by: trame
- Value: { length: 0 }
- Rejected: Exact equality, a point computed two ways differs in its last digits; A millimetre, two hands a millimetre apart would be one, which a figure drawn close up shows

### A vector is three numbers

Architecture decision · `VectorsAsTriples` · **held**

- Decided by: trame
- Context: Poselia's body computed with vectors through helpers written beside its rules, and its angles as numbers of degrees: the next product drawing or moving something would have written them again, and a degree passed where a radian was expected would have been seen by nobody.
- Consequences: A point, a direction, a key of a pose is a Vector: frozen into a program as it is, compared within the tolerance. A rule receives Vectors as a dependency and calls its operations; an angle is a quantity, written in the unit it is thought in (deg(30), turns(0.25)).
- Rejected: A class with methods, a value of the graph must be data, which a program carries frozen and a document shows; three.js's Vector3, the rules of a body would depend on the library that draws it; Angles as numbers of degrees, a computation in radians and a value in degrees would mix without a word
- Serves: Geometry written once
- Applied by: Vectors, Angle
