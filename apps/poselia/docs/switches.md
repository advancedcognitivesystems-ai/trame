# Switches

*Every branch of the product's code (each if, conditional expression, switch, logical operator outside a condition and catch), classed by what decides it, as of 10 December 2026. A word of a decision compared is a way of doing chosen inside a body: a strategy hidden there, refused until it is a strategy of a port that a binding chooses. The others are catalogued, the classes the product's scenarios must run both ways first.*

> **208 branches in 47 bodies; 0 strategies hidden**

| Class | What decides it | Branches |
|---|---|---|
| Word of a decision | A decided value compared with a word: a way of doing chosen inside the body, refused | 0 |
| Rule | A decided value against what the body receives or is answered: a rule of the product | 44 |
| Data | What the body receives, or what a port answers with it: the product's data | 125 |
| Decided | A decided value alone: a flag, a threshold | 6 |
| Answer | What a port answers alone, or a failure caught | 9 |
| Own workings | Nothing the graph passes: the body's constants and its own values | 24 |

<a id="rule"></a>

## Rule

A decided value against what the body receives or is answered: a rule of the product

| Node | Place | Test | Condition | Decided by | Run by the scenarios |
|---|---|---|---|---|---|
| [The browser's screen](app.md#BrowserScreen) | `src/code/browser-screen.ts:152` | a presence | `shown?.speaking` | [Names of the player](practice.md#PlayerNames), [Names of the screen](app.md#ScreenNames) | not measured |
| [The browser's screen](app.md#BrowserScreen) | `src/code/browser-screen.ts:154` | a presence | `shown?.marking` | [Names of the player](practice.md#PlayerNames), [Names of the screen](app.md#ScreenNames) | not measured |
| [The browser's screen](app.md#BrowserScreen) | `src/code/browser-screen.ts:250` | a truth | `!shown` | [Names of the player](practice.md#PlayerNames), [Names of the screen](app.md#ScreenNames) | not measured |
| [The browser's screen](app.md#BrowserScreen) | `src/code/browser-screen.ts:252` | an equality | `shown.marking !== m.marking` | [Names of the player](practice.md#PlayerNames), [Names of the screen](app.md#ScreenNames) | not measured |
| [The browser's screen](app.md#BrowserScreen) | `src/code/browser-screen.ts:256` | an equality | `shown.listed !== m.marks` | [Names of the player](practice.md#PlayerNames), [Names of the screen](app.md#ScreenNames) | not measured |
| [The browser's screen](app.md#BrowserScreen) | `src/code/browser-screen.ts:269` | an equality | `shown.speaking !== m.speaking` | [Names of the player](practice.md#PlayerNames), [Names of the screen](app.md#ScreenNames) | not measured |
| [The body between two poses](body.md#BodyAt) | `src/body.ts:660` | a truth | `moving` | [How a body moves](body.md#Movement) | not measured |
| [The body between two poses](body.md#BodyAt) | `src/body.ts:673` | a threshold | `g.planar(w) < mv.folded` | [How a body moves](body.md#Movement) | not measured |
| [A foot on its way](body.md#FootOnItsWay) | `src/body.ts:568` | a threshold | `len(sub(from, to)) < mv.still` | [How a body moves](body.md#Movement) | not measured |
| [A foot on its way](body.md#FootOnItsWay) | `src/body.ts:572` | a threshold | `a > angles.wrapAbove` | [How a foot's way is read](body.md#FootAngles) | not measured |
| [A foot on its way](body.md#FootOnItsWay) | `src/body.ts:580` | a threshold | `stride > mv.stride` | [How a body moves](body.md#Movement) | not measured |
| [A hand on its way](body.md#HandOnItsWay) | `src/body.ts:436` | a threshold | `len(sub(from, to)) < mv.still` | [How a body moves](body.md#Movement) | not measured |
| [A hand on its way](body.md#HandOnItsWay) | `src/body.ts:446` | a threshold | `height(place) <= mv.wristFloor + mv.still` | [How a body moves](body.md#Movement) | not measured |
| [A hand on its way](body.md#HandOnItsWay) | `src/body.ts:448` | a truth | `rises.length` | [How a body moves](body.md#Movement) | not measured |
| [A pose rests on what it names](body.md#RestsOnWhatItNames) | `src/body.ts:786` | a truth | `points.sided.includes(rest)` | [The points of a rest](body.md#RestPoints) | not measured |
| [A pose rests on what it names](body.md#RestsOnWhatItNames) | `src/body.ts:794` | a truth | `touches(n)` | [Touching the floor](body.md#Touching) | not measured |
| [Where a spot is](body.md#SpotOn) | `src/body.ts:923` | an equality | `side === Which.left \|\| (side === Which.front && sides.front === names.left)` | [The names of the sides](body.md#SideNames) | not measured |
| [Where a spot is](body.md#SpotOn) | `src/body.ts:925` | a presence | `named` | [Where a spot of the body is](body.md#SpotPlaces) | not measured |
| [A sequence drawn by lot](composing.md#DrawnSequence) | `src/code/drawn-sequence.ts:35` | a presence | `ways[l]` | [The ways between levels](content.md#LevelWays) | not measured |
| [A sequence drawn by lot](composing.md#DrawnSequence) | `src/code/drawn-sequence.ts:36` | a truth | `distance.has(m)` | [The ways between levels](content.md#LevelWays) | not measured |
| [Show the composer](composing.md#ShowComposer) | `src/code/show-composer.ts:29` | a presence | `ids === undefined` | [What a composed practice holds](composing.md#HoldingDefaults) | not measured |
| [Show the composer](composing.md#ShowComposer) | `src/code/show-composer.ts:30` | a presence | `ids` | [What a composed practice holds](composing.md#HoldingDefaults) | not measured |
| [Show the composer](composing.md#ShowComposer) | `src/code/show-composer.ts:57` | a presence | `ids` | [What a composed practice holds](composing.md#HoldingDefaults) | not measured |
| [Show the composer](composing.md#ShowComposer) | `src/code/show-composer.ts:61` | a presence | `ids` | [What a composed practice holds](composing.md#HoldingDefaults) | not measured |
| [A sequence that makes sense](content.md#MakesSense) | `src/content.ts:129` | a presence | `i > zero && before !== undefined && l !== before && !ways[before].includes(l)` | [The ways between levels](content.md#LevelWays) | not measured |
| [A movement goes as a breath goes](practice.md#Eased) | `src/practice.ts:84` | a threshold | `t < half` | [How a movement eases](practice.md#BreathEasing) | not measured |
| [The moment of a practice](practice.md#MomentOf) | `src/code/moment-of.ts:95` | a truth | `when.moving \|\| !playing` | [When the landmarks are drawn](marks.md#MarksWhen) | not measured |
| [Open the page](sdlc.md#OpenThePage) | `src/code/open-the-page.ts:15` | a truth | `await none(selectors.poses)` | [Headless browser](../.trame/std/docs/tooling.md#HeadlessBrowser), [Languages offered](content.md#Languages) | not measured |
| [Open the page](sdlc.md#OpenThePage) | `src/code/open-the-page.ts:16` | a truth | `await none(selectors.sequences)` | [Headless browser](../.trame/std/docs/tooling.md#HeadlessBrowser), [Languages offered](content.md#Languages) | not measured |
| [Open the page](sdlc.md#OpenThePage) | `src/code/open-the-page.ts:17` | a truth | `!(await none(selectors.play))` | [Headless browser](../.trame/std/docs/tooling.md#HeadlessBrowser), [Languages offered](content.md#Languages) | not measured |
| [Open the page](sdlc.md#OpenThePage) | `src/code/open-the-page.ts:21` | a truth | `await none(selectors.player)` | [Headless browser](../.trame/std/docs/tooling.md#HeadlessBrowser), [Languages offered](content.md#Languages) | not measured |
| [Open the page](sdlc.md#OpenThePage) | `src/code/open-the-page.ts:22` | a truth | `await none(selectors.landmarks)` | [Headless browser](../.trame/std/docs/tooling.md#HeadlessBrowser), [Languages offered](content.md#Languages) | not measured |
| [Read the public environment](sdlc.md#ReadThePublicEnvironment) | `src/sdlc.ts:333` | a truth | `differs.length` | [A repository on GitHub](../.trame/std/docs/repository.md#RepositoryApi), [Poselia's repository](sdlc.md#PoseliaRepository) | not measured |
| [Set the public environment](sdlc.md#SetThePublicEnvironment) | `src/sdlc.ts:354` | a presence | `failed !== undefined` | [A repository on GitHub](../.trame/std/docs/repository.md#RepositoryApi), [Poselia's repository](sdlc.md#PoseliaRepository) | not measured |
| [Set the public environment](sdlc.md#SetThePublicEnvironment) | `src/sdlc.ts:356` | a truth | `differs.length` | [A repository on GitHub](../.trame/std/docs/repository.md#RepositoryApi), [Poselia's repository](sdlc.md#PoseliaRepository) | not measured |
| [A breath within its bounds](settings.md#BreathWithinBounds) | `src/settings.ts:69` | a truth | `within(p.inhale, b.least) && within(p.holdTop, b.none) && within(p.exhale, b.least)` | [Bounds of a breath](settings.md#BreathBounds) | not measured |
| [A breath measured by tapping](settings.md#MeasuredBreath) | `src/settings.ts:133` | a threshold | `counts.count(taps) < tapping.least` | [Tapping](settings.md#Tapping) | not measured |
| [The voice the person chose](settings.md#VoiceChoice) | `src/settings.ts:213` | a truth | `on(parts.voice)` | [What the practice says and rings](settings.md#VoiceParts), [Preferences](../.trame/std/docs/platform.md#PreferencesStore) | not measured |
| [The voice the person chose](settings.md#VoiceChoice) | `src/settings.ts:214` | a truth | `on(parts.voice)` | [What the practice says and rings](settings.md#VoiceParts), [Preferences](../.trame/std/docs/platform.md#PreferencesStore) | not measured |
| [The browser's stage](stage.md#BrowserStage) | `src/code/browser-stage.ts:253` | a presence | `chosen` | [Views of the stage](stage.md#StageViews) | not measured |
| [The browser's stage](stage.md#BrowserStage) | `src/code/browser-stage.ts:263` | a presence | `chosen` | [Views of the stage](stage.md#StageViews) | not measured |
| [The browser's stage](stage.md#BrowserStage) | `src/code/browser-stage.ts:276` | a threshold | `w / h < views.tallBelow` | [Views of the stage](stage.md#StageViews) | not measured |
| [The browser's stage](stage.md#BrowserStage) | `src/code/browser-stage.ts:294` | a presence | `chosen` | [Views of the stage](stage.md#StageViews) | not measured |
| [The browser's stage](stage.md#BrowserStage) | `src/code/browser-stage.ts:323` | a truth | `!v` | [Views of the stage](stage.md#StageViews) | not measured |

<a id="business"></a>

## Data

What the body receives, or what a port answers with it: the product's data

| Node | Branches | Run both ways |
|---|---|---|
| [The browser's screen](app.md#BrowserScreen) | 12 | 0 |
| [The home view](app.md#HomeViewOf) | 4 | 0 |
| [The body between two poses](body.md#BodyAt) | 7 | 0 |
| [A pose ready to move](body.md#KeyOf) | 10 | 0 |
| [The space of the mat](body.md#MatSpace) | 1 | 0 |
| [A leg on its foot](body.md#PlantedLeg) | 1 | 0 |
| [A pose rests on what it names](body.md#RestsOnWhatItNames) | 1 | 0 |
| [The legs in front and behind](body.md#SidesOf) | 3 | 0 |
| [Where a spot is](body.md#SpotOn) | 4 | 0 |
| [A leg that steps](body.md#SteppingLeg) | 1 | 0 |
| [A limb reaches its end](body.md#TwoBones) | 2 | 0 |
| [Rising on a breath in](composing.md#BreathOfMove) | 1 | 0 |
| [A sequence composed](composing.md#ComposedSequence) | 2 | 0 |
| [The composer](composing.md#ComposerViewOf) | 5 | 0 |
| [A sequence drawn by lot](composing.md#DrawnSequence) | 8 | 0 |
| [Where the leading leg goes](content.md#LeadingLegOf) | 1 | 0 |
| [A sequence that makes sense](content.md#MakesSense) | 2 | 0 |
| [How long words take to say](content.md#Spoken) | 1 | 0 |
| [A landmark on the body](marks.md#MarkOnBody) | 6 | 0 |
| [The landmarks of a pose](marks.md#MarksOn) | 1 | 0 |
| [A hold of whole breaths](practice.md#HoldPhases) | 3 | 0 |
| [Where a practice is](practice.md#MomentAt) | 1 | 0 |
| [The moment of a practice](practice.md#MomentOf) | 11 | 0 |
| [Play a practice](practice.md#PlayPractice) | 7 | 0 |
| [A practice](practice.md#PracticeOf) | 2 | 0 |
| [The breath of a moment](product.md#BreathOf) | 5 | 0 |
| [The language of the app](product.md#ChosenLanguage) | 2 | 0 |
| [A phase set by the person](settings.md#AdjustedBreath) | 1 | 0 |
| [A breath within its bounds](settings.md#BreathWithinBounds) | 1 | 0 |
| [A breath measured by tapping](settings.md#MeasuredBreath) | 3 | 0 |
| [The settings view](settings.md#SettingsViewOf) | 1 | 0 |
| [Show the settings](settings.md#ShowSettings) | 1 | 0 |
| [The browser's stage](stage.md#BrowserStage) | 14 | 0 |

<a id="decided"></a>

## Decided

A decided value alone: a flag, a threshold

| Node | Place | Test | Condition | Decided by | Run by the scenarios |
|---|---|---|---|---|---|
| [The browser's screen](app.md#BrowserScreen) | `src/code/browser-screen.ts:43` | a truth | `!app` | [Names of the screen](app.md#ScreenNames) | not measured |
| [The browser's screen](app.md#BrowserScreen) | `src/code/browser-screen.ts:243` | an equality | `app?.firstElementChild?.className === composer.composer` | [Names of the composer](composing.md#ComposerNames), [Names of the screen](app.md#ScreenNames) | not measured |
| [The home view](app.md#HomeViewOf) | `src/code/home-view.ts:38` | a presence | `catalogs[l]` | [Languages offered](content.md#Languages) | not measured |
| [Show the composer](composing.md#ShowComposer) | `src/code/show-composer.ts:69` | a truth | `view(state()).practisable` | [What a composed practice holds](composing.md#HoldingDefaults) | not measured |
| [The moment of a practice](practice.md#MomentOf) | `src/code/moment-of.ts:95` | a truth | `when.still` | [When the landmarks are drawn](marks.md#MarksWhen) | not measured |
| [The voice the person chose](settings.md#VoiceChoice) | `src/settings.ts:207` | a truth | `!found` | [What the practice says and rings](settings.md#VoiceParts) | not measured |

<a id="answer"></a>

## Answer

What a port answers alone, or a failure caught

| Node | Branches | Run both ways |
|---|---|---|
| [Show the home page](app.md#ShowHome) | 2 | 0 |
| [Play a practice](practice.md#PlayPractice) | 4 | 0 |
| [Open the page](sdlc.md#OpenThePage) | 1 | 0 |
| [Place the page](sdlc.md#PlaceThePage) | 1 | 0 |
| [The person's breath](settings.md#PersonBreath) | 1 | 0 |

<a id="internal"></a>

## Own workings

Nothing the graph passes: the body's constants and its own values

| Node | Branches | Run both ways |
|---|---|---|
| [A sequence drawn by lot](composing.md#DrawnSequence) | 2 | 0 |
| [Words of the interface](language.md#InterfaceWords) | 1 | 0 |
| [Play a practice](practice.md#PlayPractice) | 7 | 0 |
| [A practice](practice.md#PracticeOf) | 1 | 0 |
| [The environment, as decided](sdlc.md#EnvironmentDecided) | 1 | 0 |
| [Open the page](sdlc.md#OpenThePage) | 1 | 0 |
| [Show the settings](settings.md#ShowSettings) | 2 | 0 |
| [The browser's bowl](sound.md#BrowserBowl) | 4 | 0 |
| [The browser's stage](stage.md#BrowserStage) | 5 | 0 |
