# Architecture decisions

*The choices that shape the product without being values, in force on 12 December 2026: why each was taken, what was rejected, and the nodes that apply it.*

> **12 architecture decisions, 5 held by the nodes that apply them**

| Decision | Status | Applied by |
|---|---|---|
| [The content is data, behind a port](principles.md#ContentAsData) | **unknown** | [Content carried by the app](app.md#ContentCarried), [Content](architecture.md#ContentSource), [Poses](content.md#Poses) |
| [The breath is the clock](principles.md#BreathIsTheClock) | **held** | [A hold of whole breaths](practice.md#HoldPhases), [The breath of a moment](product.md#BreathOf) |
| [The person's language, among those offered](principles.md#LanguageOffered) | **held** | [Languages offered](content.md#Languages), [The language of the app](product.md#ChosenLanguage), [Languages of the device](../.trame/std/docs/platform.md#DeviceLanguages), [Preferences](../.trame/std/docs/platform.md#PreferencesStore) |
| [Said aloud, the screen awake](principles.md#SaidAloud) | **unknown** | [Play a practice](practice.md#PlayPractice), [The phone stays on the mat](product.md#PhoneOnTheMat), [Screen kept awake](../.trame/std/docs/platform.md#ScreenAwake), [Speech](../.trame/std/docs/platform.md#SpeechVoice) |
| [A page first, the phones after](principles.md#PageFirst) | **unknown** | [The browser's realizations](app.md#InTheBrowser), [Poselia's page](app.md#PoseliaPage), [Poselia in a browser](architecture.md#PoseliaApp), [The page opens](sdlc.md#PageOpens) |
| [The app is played in memory first](principles.md#PlayedInMemoryFirst) | **held** | [The app in memory](scenarios.md#InMemory) |
| [What the app keeps stays on the device](principles.md#KeptOnThePhone) | **held** | [Kept in the preferences of the device](settings.md#KeptOnTheDevice) |
| [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided) | **held** | [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging) |
| [The evidence of a run on GitHub comes back](sdlc.md#RunsComeBack) | **unknown** | [What a run on GitHub recorded, brought back](sdlc.md#BringingBackOnTheMachine), [Where Poselia's runs are brought back from](sdlc.md#OurBringingBack) |
| [The SDLC is in the graph](sdlc.md#SdlcInTheGraph) | **unknown** | [Each decision of architecture serves the product](sdlc.md#AdrsServeTheProduct), [Code serves the product](sdlc.md#CodeServesTheProduct), [The content, reviewed](sdlc.md#ContentReviewed), [On a phone](sdlc.md#OnAPhone), [On the machine](sdlc.md#OnTheMachine), [Open the page](sdlc.md#OpenThePage), [The page opens](sdlc.md#PageOpens), [Place the page](sdlc.md#PlaceThePage), [A preview](sdlc.md#Preview), [The preview's script](sdlc.md#PreviewScript), [The preview's workflow](sdlc.md#PreviewWorkflow), [A public version](sdlc.md#PublicVersion), [The files that run it elsewhere](sdlc.md#RunnersWritten), [The SDLC in memory](sdlc.md#SdlcInMemory) |
| [The machine is asked first](sdlc.md#MachineAskedFirst) | **unknown** | [The machine has what Poselia needs](sdlc.md#MachineAsked), [What the machine must have](sdlc.md#WhatTheMachineMustHave) |
| [Taken from the libraries](taken.md#TakenFromTheLibraries) | **unknown** | [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken), [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken) |

## Poselia · Principles

<a id="ContentAsData"></a>

### The content is data, behind a port

`ContentAsData` · `src/principles.ts:22` · status: **unknown** · published

The poses, the sequences and the exercises are datasets the app reads through one port: its first realization reads the rows the app carries, an update downloaded later will be another.

Context: The content grows and is corrected by people who do not write code; it must be checked at every build, reviewed in each language, and later updated without a new version of the app.

Consequences: Each kind of content is a dataset with its rules and its languages; the app never names where the rows come from, it asks the port. A content pack will carry its version (the fingerprint of its rows) and the version of its schema.

| Rejected | Why |
|---|---|
| A node per pose | content would be code, and a friend who checks a cue would read the graph |
| A server from the start | an app that works offline on the mat comes first |

- Decided by: ghalaax
- Serves: [Content checked by people who practise](product.md#CheckedContent)
- Applied by: [Poses](content.md#Poses), [Content](architecture.md#ContentSource), [Content carried by the app](app.md#ContentCarried)

<a id="BreathIsTheClock"></a>

### The breath is the clock

`BreathIsTheClock` · `src/principles.ts:39` · status: **held** · published

A practice is timed by the person's breath, not by seconds: a movement lasts a phase, a hold lasts whole breaths, and each level may set the breath (follow it, impose a ratio, exact timings, or a speed), the most specific winning.

Context: A timer in seconds makes a person follow a clock; yoga follows the breath, whose length differs from one person to the next and from one day to the next.

Consequences: The person's pattern (four phases) is kept in the preferences; a hold written in seconds becomes whole breaths, so that a chime falls at the end of a breath; the animation of a sequence follows the phases.

| Rejected | Why |
|---|---|
| Two modes, timer and breath | two ways to count the same practice, and the timer would win by habit |

- Decided by: ghalaax
- Serves: [The breath sets the pace](product.md#BreathSetsThePace)
- Applied by: [The breath of a moment](product.md#BreathOf), [A hold of whole breaths](practice.md#HoldPhases)

<a id="LanguageOffered"></a>

### The person's language, among those offered

`LanguageOffered` · `src/principles.ts:53` · status: **held** · published

Every text of the content is written in each language offered; the app speaks the one the person chose, or the device's, or the first offered; the choice is kept on the device.

Context: French and English from the start, others later; a pose half translated would teach wrongly in one of them.

Consequences: The languages offered are a decision the datasets read: a text missing in one is an error. The words of the interface are catalogs, one per language.

| Rejected | Why |
|---|---|
| Translating at run time | a cue translated by a machine is not checked by someone who practises |

- Decided by: ghalaax
- Serves: [In the person's language](product.md#InTheirLanguage)
- Applied by: [Languages offered](content.md#Languages), [The language of the app](product.md#ChosenLanguage), [Preferences](../.trame/std/docs/platform.md#PreferencesStore), [Languages of the device](../.trame/std/docs/platform.md#DeviceLanguages)

<a id="SaidAloud"></a>

### Said aloud, the screen awake

`SaidAloud` · `src/principles.ts:67` · status: **unknown** · published

The phone stays on the mat: the breath, the cues and the angles are said by the platform's voice, and the screen is kept awake during a practice.

Context: A person in a pose cannot read a phone on the floor (assumption "The phone stays on the mat").

Consequences: A voice port says texts in the chosen language; each kind of saying (the breath, the cues, the measures) can be turned off in the settings; a port keeps the screen awake.

| Rejected | Why |
|---|---|
| Recorded voices | every text in every language, recorded again at each correction |

- Decided by: ghalaax
- Serves: [Practise yoga on one's own, guided](product.md#PractiseGuided)
- Applied by: [Speech](../.trame/std/docs/platform.md#SpeechVoice), [Screen kept awake](../.trame/std/docs/platform.md#ScreenAwake), [The phone stays on the mat](product.md#PhoneOnTheMat), [Play a practice](practice.md#PlayPractice)

<a id="PageFirst"></a>

### A page first, the phones after

`PageFirst` · `src/principles.ts:81` · status: **unknown** · published

The app is first a page a browser opens as it is (trame deliver), then a web application, then Capacitor around the same page for iPhone and Android.

Context: The app must be tried and shown before it is installed: a page shared as a link is the shortest way to the friends who review it.

Consequences: The component runs in a browser; its realizations are the browser's, and the phones' will be bound in their own environment, without the app changing.

| Rejected | Why |
|---|---|
| A native app from the start | two code bases, and nothing to show before the stores |

- Decided by: ghalaax
- Serves: [Practise yoga on one's own, guided](product.md#PractiseGuided)
- Applied by: [Poselia in a browser](architecture.md#PoseliaApp), [Poselia's page](app.md#PoseliaPage), [The page opens](sdlc.md#PageOpens), [The browser's realizations](app.md#InTheBrowser)

<a id="PlayedInMemoryFirst"></a>

### The app is played in memory first

`PlayedInMemoryFirst` · `src/principles.ts:95` · status: **held** · published

What the app shows, says and keeps is played by scenarios before a browser runs it: a screen that records what it shows, a bowl that records when it sounds, preferences and languages given, frames advanced by hand, speech written.

Context: A practice lasts minutes and follows the breath: played only in a browser, a mistake in a sequence would be met on the mat.

Consequences: What only a browser or a phone shows (the voice, the screen kept awake, the frames) is proven by the checks of a shipment.

| Rejected | Why |
|---|---|
| A browser driven at each build | slow, and the voice and the wake lock answer only on a device |

- Decided by: ghalaax
- Serves: [Practise yoga on one's own, guided](product.md#PractiseGuided)
- Applied by: [The app in memory](scenarios.md#InMemory)

<a id="KeptOnThePhone"></a>

### What the app keeps stays on the device

`KeptOnThePhone` · `src/principles.ts:109` · status: **held** · published

The person's breath and choices are kept in the device's preferences, under names of the app's own, as the library of data keeps a document; the app adopts its decision: what is kept is described once.

Context: The app works offline and asks nobody for an account: what it keeps of a person is a little, and theirs.

Consequences: A version that changes what is kept migrates it as the entity says; nothing leaves the device.

| Rejected | Why |
|---|---|
| An account on a server | a person would give an address to practise on their mat |

- Decided by: ghalaax
- Serves: [The breath sets the pace](product.md#BreathSetsThePace)
- Applied by: [Kept in the preferences of the device](settings.md#KeptOnTheDevice)
- Adopts: [An entity is described once](../.trame/data/docs/principles.md#DescribedOnce)

## Poselia · SDLC

<a id="MergedByPeopleWhenTheyDecided"></a>

### What people decided is merged by a person

`MergedByPeopleWhenTheyDecided` · `src/sdlc.ts:720` · status: **held** · published

A pull request that changes a lock waits for a person; any other is merged by GitHub once it holds.

Context: Most pull requests change code, which its checks prove; a few change what people decided (a lock), which a check cannot approve for them.

Consequences: The project chooses std's way MergedUnlessDecided: GitHub merges a pull request once it holds, unless it changes a lock; the workflow keeps it from merging then, and pull-request says why.

| Rejected | Why |
|---|---|
| Merged by GitHub whatever it changes | what people decided would reach main without a person |
| Merged by a person, always | each pull request would wait for a person, even one that changes nothing people decided |

- Decided by: ghalaax
- Serves: [Practise yoga on one's own, guided](product.md#PractiseGuided)
- Applied by: [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging)

<a id="RunsComeBack"></a>

### The evidence of a run on GitHub comes back

`RunsComeBack` · `src/sdlc.ts:812` · status: **unknown** · published

What the preview and the public version record on GitHub (the approval, the checks, the deployment) is brought back into Poselia's evidence by std's bring-back, then reaches main by a pull request.

Context: Since D2 the public version is approved and shipped on GitHub: its evidence stayed on a runner GitHub throws away, and the graph did not know it had shipped.

Consequences: After a run, bring-back <run> adds what it recorded, refused unless GitHub attests each file; the pull request that brings it into main is reviewed as any change.

| Rejected | Why |
|---|---|
| Shipping the public version from a machine only | the approval of a publisher would be nowhere but in the words of whoever shipped it |

- Decided by: ghalaax
- Serves: [Practise yoga on one's own, guided](product.md#PractiseGuided)
- Applied by: [Where Poselia's runs are brought back from](sdlc.md#OurBringingBack), [What a run on GitHub recorded, brought back](sdlc.md#BringingBackOnTheMachine)

<a id="SdlcInTheGraph"></a>

### The SDLC is in the graph

`SdlcInTheGraph` · `src/sdlc.ts:827` · status: **unknown** · published

What makes a version of Poselia available is declared with the rest: its artefact, the checks and the review it requires and who signs them, the programs that check and deploy it, tested in memory; trame ship runs it and keeps the evidence. The rules of the graph are rules of the std library, applied with their parameters.

Context: A version reached people when its author had looked at it: what was checked, by whom, on which page, was nowhere.

Consequences: trame ship refuses a version while a check, a review or a scenario does not hold, says whose it is, and keeps the dossier of each version shipped.

| Rejected | Why |
|---|---|
| A script of continuous integration beside the graph | the steps and their reasons would live in two places, and the graph would not know what was checked |
| A review in a pull request | it says neither which rows were seen nor in which language; a change to a row would not undo it |

- Decided by: ghalaax
- Serves: [Content checked by people who practise](product.md#CheckedContent), [Practise yoga on one's own, guided](product.md#PractiseGuided)
- Applied by: [A preview](sdlc.md#Preview), [A public version](sdlc.md#PublicVersion), [The page opens](sdlc.md#PageOpens), [On a phone](sdlc.md#OnAPhone), [The content, reviewed](sdlc.md#ContentReviewed), [Open the page](sdlc.md#OpenThePage), [Place the page](sdlc.md#PlaceThePage), [Code serves the product](sdlc.md#CodeServesTheProduct), [Each decision of architecture serves the product](sdlc.md#AdrsServeTheProduct), [The preview's workflow](sdlc.md#PreviewWorkflow), [The preview's script](sdlc.md#PreviewScript), [The files that run it elsewhere](sdlc.md#RunnersWritten), [On the machine](sdlc.md#OnTheMachine), [The SDLC in memory](sdlc.md#SdlcInMemory)

<a id="MachineAskedFirst"></a>

### The machine is asked first

`MachineAskedFirst` · `src/sdlc.ts:848` · status: **unknown** · published

Before a version is checked and placed, trame doctor asks the machine it ships from what Poselia needs of it: a question each, an add-on a provider's adapter or libs/machine offers, chosen here with Poselia's decision about its machines.

Context: A machine whose browsers had moved refused the check of the page in Chromium, and nothing had said why before the check ran.

Consequences: A preview or a public version is shipped only from a machine that has what Poselia needs, as trame doctor finds it; what it lacks is said by the question that failed.

| Rejected | Why |
|---|---|
| Questions of Poselia's own | each would be written again beside the library that already asks it, and a provider's version would move without them |

- Decided by: ghalaax
- Serves: [Practise yoga on one's own, guided](product.md#PractiseGuided)
- Applied by: [What the machine must have](sdlc.md#WhatTheMachineMustHave), [The machine has what Poselia needs](sdlc.md#MachineAsked)

## Poselia · What it takes

<a id="TakenFromTheLibraries"></a>

### Taken from the libraries

`TakenFromTheLibraries` · `src/taken.ts:40` · status: **unknown** · published

The commands every project runs and its page, as the libraries compose them, taken whole.

Context: Every project runs the commands of libs/commands and shows its graph in libs/documents' page: the libraries compose what these need, with their reasons.

Consequences: The project takes each composition whole in its environments; what a release of a library adds reaches it with the release.

- Decided by: ghalaax
- Serves: [Practise yoga on one's own, guided](product.md#PractiseGuided)
- Applied by: [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken), [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken)
- Adopts: [The commands, taken whole](../.trame/commands/docs/compositions.md#CommandsTakenWhole), [The documents' choices, taken whole](../.trame/documents/docs/compositions.md#DocumentsTakenWhole)
