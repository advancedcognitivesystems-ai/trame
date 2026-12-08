# Switches

*Every branch of the product's code (each if, conditional expression, switch, logical operator outside a condition and catch), classed by what decides it, as of 8 December 2026. A word of a decision compared is a way of doing chosen inside a body: a strategy hidden there, refused until it is a strategy of a port that a binding chooses. The others are catalogued, the classes the product's scenarios must run both ways first.*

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

| Node | Place | Test | Condition | Decided by |
|---|---|---|---|---|
| [The browser's screen](app.md#BrowserScreen) | `src/code/browser-screen.ts:152` | a presence | `shown?.speaking` | [Names of the player](practice.md#PlayerNames), [Names of the screen](app.md#ScreenNames) |
| [The browser's screen](app.md#BrowserScreen) | `src/code/browser-screen.ts:154` | a presence | `shown?.marking` | [Names of the player](practice.md#PlayerNames), [Names of the screen](app.md#ScreenNames) |
| [The browser's screen](app.md#BrowserScreen) | `src/code/browser-screen.ts:250` | a truth | `!shown` | [Names of the player](practice.md#PlayerNames), [Names of the screen](app.md#ScreenNames) |
| [The browser's screen](app.md#BrowserScreen) | `src/code/browser-screen.ts:252` | an equality | `shown.marking !== m.marking` | [Names of the player](practice.md#PlayerNames), [Names of the screen](app.md#ScreenNames) |
| [The browser's screen](app.md#BrowserScreen) | `src/code/browser-screen.ts:256` | an equality | `shown.listed !== m.marks` | [Names of the player](practice.md#PlayerNames), [Names of the screen](app.md#ScreenNames) |
| [The browser's screen](app.md#BrowserScreen) | `src/code/browser-screen.ts:269` | an equality | `shown.speaking !== m.speaking` | [Names of the player](practice.md#PlayerNames), [Names of the screen](app.md#ScreenNames) |
| [The body between two poses](body.md#BodyAt) | `src/body.ts:660` | a truth | `moving` | [How a body moves](body.md#Movement) |
| [The body between two poses](body.md#BodyAt) | `src/body.ts:673` | a threshold | `g.planar(w) < mv.folded` | [How a body moves](body.md#Movement) |
| [A foot on its way](body.md#FootOnItsWay) | `src/body.ts:568` | a threshold | `len(sub(from, to)) < mv.still` | [How a body moves](body.md#Movement) |
| [A foot on its way](body.md#FootOnItsWay) | `src/body.ts:572` | a threshold | `a > angles.wrapAbove` | [How a foot's way is read](body.md#FootAngles) |
| [A foot on its way](body.md#FootOnItsWay) | `src/body.ts:580` | a threshold | `stride > mv.stride` | [How a body moves](body.md#Movement) |
| [A hand on its way](body.md#HandOnItsWay) | `src/body.ts:436` | a threshold | `len(sub(from, to)) < mv.still` | [How a body moves](body.md#Movement) |
| [A hand on its way](body.md#HandOnItsWay) | `src/body.ts:446` | a threshold | `height(place) <= mv.wristFloor + mv.still` | [How a body moves](body.md#Movement) |
| [A hand on its way](body.md#HandOnItsWay) | `src/body.ts:448` | a truth | `rises.length` | [How a body moves](body.md#Movement) |
| [A pose rests on what it names](body.md#RestsOnWhatItNames) | `src/body.ts:786` | a truth | `points.sided.includes(rest)` | [The points of a rest](body.md#RestPoints) |
| [A pose rests on what it names](body.md#RestsOnWhatItNames) | `src/body.ts:794` | a truth | `touches(n)` | [Touching the floor](body.md#Touching) |
| [Where a spot is](body.md#SpotOn) | `src/body.ts:923` | an equality | `side === Which.left \|\| (side === Which.front && sides.front === names.left)` | [The names of the sides](body.md#SideNames) |
| [Where a spot is](body.md#SpotOn) | `src/body.ts:925` | a presence | `named` | [Where a spot of the body is](body.md#SpotPlaces) |
| [A sequence drawn by lot](composing.md#DrawnSequence) | `src/code/drawn-sequence.ts:35` | a presence | `ways[l]` | [The ways between levels](content.md#LevelWays) |
| [A sequence drawn by lot](composing.md#DrawnSequence) | `src/code/drawn-sequence.ts:36` | a truth | `distance.has(m)` | [The ways between levels](content.md#LevelWays) |
| [Show the composer](composing.md#ShowComposer) | `src/code/show-composer.ts:29` | a presence | `ids === undefined` | [What a composed practice holds](composing.md#HoldingDefaults) |
| [Show the composer](composing.md#ShowComposer) | `src/code/show-composer.ts:30` | a presence | `ids` | [What a composed practice holds](composing.md#HoldingDefaults) |
| [Show the composer](composing.md#ShowComposer) | `src/code/show-composer.ts:57` | a presence | `ids` | [What a composed practice holds](composing.md#HoldingDefaults) |
| [Show the composer](composing.md#ShowComposer) | `src/code/show-composer.ts:61` | a presence | `ids` | [What a composed practice holds](composing.md#HoldingDefaults) |
| [A sequence that makes sense](content.md#MakesSense) | `src/content.ts:129` | a presence | `i > zero && before !== undefined && l !== before && !ways[before].includes(l)` | [The ways between levels](content.md#LevelWays) |
| [A movement goes as a breath goes](practice.md#Eased) | `src/practice.ts:84` | a threshold | `t < half` | [How a movement eases](practice.md#BreathEasing) |
| [The moment of a practice](practice.md#MomentOf) | `src/code/moment-of.ts:95` | a truth | `when.moving \|\| !playing` | [When the landmarks are drawn](marks.md#MarksWhen) |
| [Open the page](sdlc.md#OpenThePage) | `src/code/open-the-page.ts:15` | a truth | `await none(selectors.poses)` | [Headless browser](../.trame/std/docs/tooling.md#HeadlessBrowser), [Languages offered](content.md#Languages) |
| [Open the page](sdlc.md#OpenThePage) | `src/code/open-the-page.ts:16` | a truth | `await none(selectors.sequences)` | [Headless browser](../.trame/std/docs/tooling.md#HeadlessBrowser), [Languages offered](content.md#Languages) |
| [Open the page](sdlc.md#OpenThePage) | `src/code/open-the-page.ts:17` | a truth | `!(await none(selectors.play))` | [Headless browser](../.trame/std/docs/tooling.md#HeadlessBrowser), [Languages offered](content.md#Languages) |
| [Open the page](sdlc.md#OpenThePage) | `src/code/open-the-page.ts:21` | a truth | `await none(selectors.player)` | [Headless browser](../.trame/std/docs/tooling.md#HeadlessBrowser), [Languages offered](content.md#Languages) |
| [Open the page](sdlc.md#OpenThePage) | `src/code/open-the-page.ts:22` | a truth | `await none(selectors.landmarks)` | [Headless browser](../.trame/std/docs/tooling.md#HeadlessBrowser), [Languages offered](content.md#Languages) |
| [Read the public environment](sdlc.md#ReadThePublicEnvironment) | `src/sdlc.ts:333` | a truth | `differs.length` | [A repository on GitHub](../.trame/std/docs/repository.md#RepositoryApi), [Poselia's repository](sdlc.md#PoseliaRepository) |
| [Set the public environment](sdlc.md#SetThePublicEnvironment) | `src/sdlc.ts:354` | a presence | `failed !== undefined` | [A repository on GitHub](../.trame/std/docs/repository.md#RepositoryApi), [Poselia's repository](sdlc.md#PoseliaRepository) |
| [Set the public environment](sdlc.md#SetThePublicEnvironment) | `src/sdlc.ts:356` | a truth | `differs.length` | [A repository on GitHub](../.trame/std/docs/repository.md#RepositoryApi), [Poselia's repository](sdlc.md#PoseliaRepository) |
| [A breath within its bounds](settings.md#BreathWithinBounds) | `src/settings.ts:69` | a truth | `within(p.inhale, b.least) && within(p.holdTop, b.none) && within(p.exhale, b.least)` | [Bounds of a breath](settings.md#BreathBounds) |
| [A breath measured by tapping](settings.md#MeasuredBreath) | `src/settings.ts:133` | a threshold | `counts.count(taps) < tapping.least` | [Tapping](settings.md#Tapping) |
| [The voice the person chose](settings.md#VoiceChoice) | `src/settings.ts:213` | a truth | `on(parts.voice)` | [What the practice says and rings](settings.md#VoiceParts), [Preferences](../.trame/std/docs/platform.md#PreferencesStore) |
| [The voice the person chose](settings.md#VoiceChoice) | `src/settings.ts:214` | a truth | `on(parts.voice)` | [What the practice says and rings](settings.md#VoiceParts), [Preferences](../.trame/std/docs/platform.md#PreferencesStore) |
| [The browser's stage](stage.md#BrowserStage) | `src/code/browser-stage.ts:253` | a presence | `chosen` | [Views of the stage](stage.md#StageViews) |
| [The browser's stage](stage.md#BrowserStage) | `src/code/browser-stage.ts:263` | a presence | `chosen` | [Views of the stage](stage.md#StageViews) |
| [The browser's stage](stage.md#BrowserStage) | `src/code/browser-stage.ts:276` | a threshold | `w / h < views.tallBelow` | [Views of the stage](stage.md#StageViews) |
| [The browser's stage](stage.md#BrowserStage) | `src/code/browser-stage.ts:294` | a presence | `chosen` | [Views of the stage](stage.md#StageViews) |
| [The browser's stage](stage.md#BrowserStage) | `src/code/browser-stage.ts:323` | a truth | `!v` | [Views of the stage](stage.md#StageViews) |

<a id="business"></a>

## Data

What the body receives, or what a port answers with it: the product's data

| Node | Place | Test | Condition | Decided by |
|---|---|---|---|---|
| [The browser's screen](app.md#BrowserScreen) | `src/code/browser-screen.ts:13` | a presence | `text !== undefined` | — |
| [The browser's screen](app.md#BrowserScreen) | `src/code/browser-screen.ts:14` | a presence | `className !== undefined` | — |
| [The browser's screen](app.md#BrowserScreen) | `src/code/browser-screen.ts:75` | a truth | `l.current` | — |
| [The browser's screen](app.md#BrowserScreen) | `src/code/browser-screen.ts:103` | a truth | `s.drawing` | — |
| [The browser's screen](app.md#BrowserScreen) | `src/code/browser-screen.ts:158` | a presence | `view.noVoice !== undefined` | — |
| [The browser's screen](app.md#BrowserScreen) | `src/code/browser-screen.ts:194` | a truth | `v.on` | — |
| [The browser's screen](app.md#BrowserScreen) | `src/code/browser-screen.ts:198` | a presence | `view.noVoice !== undefined` | — |
| [The browser's screen](app.md#BrowserScreen) | `src/code/browser-screen.ts:258` | a presence | `m.marks?.list` | — |
| [The browser's screen](app.md#BrowserScreen) | `src/code/browser-screen.ts:267` | a presence | `m.voiceProblem` | — |
| [The browser's screen](app.md#BrowserScreen) | `src/code/browser-screen.ts:271` | a truth | `m.speaking` | — |
| [The browser's screen](app.md#BrowserScreen) | `src/code/browser-screen.ts:275` | a truth | `m.done` | — |
| [The browser's screen](app.md#BrowserScreen) | `src/code/browser-screen.ts:277` | a truth | `m.playing` | — |
| [The home view](app.md#HomeViewOf) | `src/code/home-view.ts:31` | a presence | `t[tag]` | — |
| [The home view](app.md#HomeViewOf) | `src/code/home-view.ts:54` | a presence | `pose?.name` | — |
| [The home view](app.md#HomeViewOf) | `src/code/home-view.ts:56` | a presence | `leading === undefined` | — |
| [The home view](app.md#HomeViewOf) | `src/code/home-view.ts:57` | a truth | `pose` | — |
| [The body between two poses](body.md#BodyAt) | `src/body.ts:652` | a truth | `onLeft` | — |
| [The body between two poses](body.md#BodyAt) | `src/body.ts:653` | a truth | `onLeft` | — |
| [The body between two poses](body.md#BodyAt) | `src/body.ts:655` | a truth | `onLeft` | — |
| [The body between two poses](body.md#BodyAt) | `src/body.ts:656` | a truth | `onLeft` | — |
| [The body between two poses](body.md#BodyAt) | `src/body.ts:667` | a truth | `onLeft` | — |
| [The body between two poses](body.md#BodyAt) | `src/body.ts:668` | a truth | `onLeft` | — |
| [The body between two poses](body.md#BodyAt) | `src/body.ts:674` | a truth | `onLeft` | — |
| [A pose ready to move](body.md#KeyOf) | `src/body.ts:384` | an equality | `s === Stance.front` | — |
| [A pose ready to move](body.md#KeyOf) | `src/body.ts:385` | a membership | `Stance.front in shape.legs` | — |
| [A pose ready to move](body.md#KeyOf) | `src/body.ts:386` | an equality | `leading === Leg.right` | — |
| [A pose ready to move](body.md#KeyOf) | `src/body.ts:387` | an equality | `leading === Leg.right` | — |
| [A pose ready to move](body.md#KeyOf) | `src/body.ts:389` | a truth | `onLeft` | — |
| [A pose ready to move](body.md#KeyOf) | `src/body.ts:394` | a presence | `at !== undefined \|\| fromShoulders === undefined` | — |
| [A pose ready to move](body.md#KeyOf) | `src/body.ts:394` | a presence | `at` | — |
| [A pose ready to move](body.md#KeyOf) | `src/body.ts:399` | a presence | `shape.rests` | — |
| [A pose ready to move](body.md#KeyOf) | `src/body.ts:399` | a presence | `right.rests` | — |
| [A pose ready to move](body.md#KeyOf) | `src/body.ts:399` | a presence | `left.rests` | — |
| [The space of the mat](body.md#MatSpace) | `src/code/mat-space.ts:67` | a threshold | `v.length(across) < v.tolerance.length` | — |
| [A leg on its foot](body.md#PlantedLeg) | `src/body.ts:530` | a threshold | `g.len(pole) < g.tolerance` | — |
| [A pose rests on what it names](body.md#RestsOnWhatItNames) | `src/body.ts:789` | a presence | `rest === undefined` | — |
| [The legs in front and behind](body.md#SidesOf) | `src/body.ts:890` | an equality | `leading === Leg.right` | — |
| [The legs in front and behind](body.md#SidesOf) | `src/body.ts:891` | an equality | `leading === Leg.right` | — |
| [The legs in front and behind](body.md#SidesOf) | `src/body.ts:892` | an equality | `stance === Stance.back` | — |
| [Where a spot is](body.md#SpotOn) | `src/body.ts:921` | a truth | `onLeft` | — |
| [Where a spot is](body.md#SpotOn) | `src/body.ts:925` | a presence | `spot.side === undefined \|\| spot.side === Which.both` | — |
| [Where a spot is](body.md#SpotOn) | `src/body.ts:926` | a truth | `spot.floor` | — |
| [Where a spot is](body.md#SpotOn) | `src/body.ts:927` | a truth | `spot.shift` | — |
| [A leg that steps](body.md#SteppingLeg) | `src/body.ts:613` | a threshold | `g.len(normal) < g.tolerance` | — |
| [A limb reaches its end](body.md#TwoBones) | `src/body.ts:323` | a threshold | `distance > g.tolerance` | — |
| [A limb reaches its end](body.md#TwoBones) | `src/body.ts:328` | a threshold | `len(side) < g.tolerance` | — |
| [Rising on a breath in](composing.md#BreathOfMove) | `src/composing.ts:39` | a threshold | `height(to) > height(from)` | — |
| [A sequence composed](composing.md#ComposedSequence) | `src/code/composed-sequence.ts:29` | a threshold | `i > counts.zero` | — |
| [A sequence composed](composing.md#ComposedSequence) | `src/code/composed-sequence.ts:35` | a truth | `apart(pose.shape)` | — |
| [The composer](composing.md#ComposerViewOf) | `src/code/composer-view.ts:27` | a presence | `t[tag]` | — |
| [The composer](composing.md#ComposerViewOf) | `src/code/composer-view.ts:31` | a truth | `counts.isEmpty(chosen)` | — |
| [The composer](composing.md#ComposerViewOf) | `src/code/composer-view.ts:34` | a truth | `judged.begins` | — |
| [The composer](composing.md#ComposerViewOf) | `src/code/composer-view.ts:38` | a truth | `judged.ends` | — |
| [The composer](composing.md#ComposerViewOf) | `src/code/composer-view.ts:59` | a threshold | `i > counts.zero` | — |
| [A sequence drawn by lot](composing.md#DrawnSequence) | `src/code/drawn-sequence.ts:37` | a presence | `distance.get(l)` | — |
| [A sequence drawn by lot](composing.md#DrawnSequence) | `src/code/drawn-sequence.ts:44` | a truth | `judged.begins && (!last \|\| judged.ends)` | — |
| [A sequence drawn by lot](composing.md#DrawnSequence) | `src/code/drawn-sequence.ts:47` | a threshold | `chosen.length >= count` | — |
| [A sequence drawn by lot](composing.md#DrawnSequence) | `src/code/drawn-sequence.ts:50` | a threshold | `(distance.get(p.level) ?? Infinity) <= after` | — |
| [A sequence drawn by lot](composing.md#DrawnSequence) | `src/code/drawn-sequence.ts:54` | a truth | `chosen.some((c) => c.id === p.id)` | — |
| [A sequence drawn by lot](composing.md#DrawnSequence) | `src/code/drawn-sequence.ts:54` | a presence | `previous !== undefined && previous.level !== p.level` | — |
| [A sequence drawn by lot](composing.md#DrawnSequence) | `src/code/drawn-sequence.ts:56` | a presence | `pick === undefined` | — |
| [A sequence drawn by lot](composing.md#DrawnSequence) | `src/code/drawn-sequence.ts:58` | a truth | `found` | — |
| [Where the leading leg goes](content.md#LeadingLegOf) | `src/content.ts:97` | an equality | `before === Level.standing \|\| before === Level.fold` | — |
| [A sequence that makes sense](content.md#MakesSense) | `src/content.ts:133` | a threshold | `three >= zero && l === levels.at(two) && levels.at(one) === levels.at(three) && l !== levels.at(one)` | — |
| [A sequence that makes sense](content.md#MakesSense) | `src/content.ts:135` | a threshold | `i > zero && p.id === steps.at(previous(i))?.id` | — |
| [How long words take to say](content.md#Spoken) | `src/content.ts:75` | a truth | `withBreath` | — |
| [A landmark on the body](marks.md#MarkOnBody) | `src/marks.ts:78` | a presence | `mark.shapes` | — |
| [A landmark on the body](marks.md#MarkOnBody) | `src/marks.ts:79` | a membership | `Drawn.line in shape` | — |
| [A landmark on the body](marks.md#MarkOnBody) | `src/marks.ts:79` | a truth | `shape.dashed` | — |
| [A landmark on the body](marks.md#MarkOnBody) | `src/marks.ts:80` | a membership | `Drawn.plumb in shape` | — |
| [A landmark on the body](marks.md#MarkOnBody) | `src/marks.ts:83` | a membership | `Drawn.dot in shape` | — |
| [A landmark on the body](marks.md#MarkOnBody) | `src/marks.ts:84` | a membership | `Drawn.arrow in shape` | — |
| [The landmarks of a pose](marks.md#MarksOn) | `src/code/marks-on.ts:24` | a presence | `t[tag]` | — |
| [A hold of whole breaths](practice.md#HoldPhases) | `src/practice.ts:135` | a threshold | `breaths <= counts.zero` | — |
| [A hold of whole breaths](practice.md#HoldPhases) | `src/practice.ts:141` | a presence | `order.at(k)` | — |
| [A hold of whole breaths](practice.md#HoldPhases) | `src/practice.ts:142` | a presence | `taken >= breaths * phases && (next === undefined \|\| phase === next)` | — |
| [Where a practice is](practice.md#MomentAt) | `src/practice.ts:39` | a threshold | `length > counts.zero && seconds < start + length` | — |
| [The moment of a practice](practice.md#MomentOf) | `src/code/moment-of.ts:39` | a truth | `known` | — |
| [The moment of a practice](practice.md#MomentOf) | `src/code/moment-of.ts:56` | a presence | `t[tag]` | — |
| [The moment of a practice](practice.md#MomentOf) | `src/code/moment-of.ts:63` | a truth | `part.held` | — |
| [The moment of a practice](practice.md#MomentOf) | `src/code/moment-of.ts:64` | a presence | `part.held !== undefined` | — |
| [The moment of a practice](practice.md#MomentOf) | `src/code/moment-of.ts:67` | a presence | `drawn.get(practice)` | — |
| [The moment of a practice](practice.md#MomentOf) | `src/code/moment-of.ts:71` | a truth | `known` | — |
| [The moment of a practice](practice.md#MomentOf) | `src/code/moment-of.ts:85` | a truth | `part.held` | — |
| [The moment of a practice](practice.md#MomentOf) | `src/code/moment-of.ts:89` | a threshold | `practice.total > counts.zero` | — |
| [The moment of a practice](practice.md#MomentOf) | `src/code/moment-of.ts:90` | a truth | `playing` | — |
| [The moment of a practice](practice.md#MomentOf) | `src/code/moment-of.ts:95` | a truth | `!marking` | — |
| [The moment of a practice](practice.md#MomentOf) | `src/code/moment-of.ts:95` | a truth | `still` | — |
| [Play a practice](practice.md#PlayPractice) | `src/code/play-practice.ts:39` | a presence | `t[tag]` | — |
| [Play a practice](practice.md#PlayPractice) | `src/code/play-practice.ts:57` | a truth | `moment.done` | [Animation frames](../.trame/std/docs/platform.md#AnimationFrames), [Speech](../.trame/std/docs/platform.md#SpeechVoice) |
| [Play a practice](practice.md#PlayPractice) | `src/code/play-practice.ts:61` | an equality | `!moment.holding && moment.index !== moved` | [Animation frames](../.trame/std/docs/platform.md#AnimationFrames), [Speech](../.trame/std/docs/platform.md#SpeechVoice) |
| [Play a practice](practice.md#PlayPractice) | `src/code/play-practice.ts:69` | an equality | `practice.holding \|\| moment.index === counts.zero` | [Animation frames](../.trame/std/docs/platform.md#AnimationFrames), [Speech](../.trame/std/docs/platform.md#SpeechVoice) |
| [Play a practice](practice.md#PlayPractice) | `src/code/play-practice.ts:70` | an equality | `moment.holding && moment.index !== held` | [Animation frames](../.trame/std/docs/platform.md#AnimationFrames), [Speech](../.trame/std/docs/platform.md#SpeechVoice) |
| [Play a practice](practice.md#PlayPractice) | `src/code/play-practice.ts:75` | a truth | `moment.done` | [Animation frames](../.trame/std/docs/platform.md#AnimationFrames), [Speech](../.trame/std/docs/platform.md#SpeechVoice) |
| [Play a practice](practice.md#PlayPractice) | `src/code/play-practice.ts:115` | a truth | `!on` | — |
| [A practice](practice.md#PracticeOf) | `src/code/practice-of.ts:25` | a truth | `!pose` | — |
| [A practice](practice.md#PracticeOf) | `src/code/practice-of.ts:35` | a threshold | `hold > zero` | — |
| [The breath of a moment](product.md#BreathOf) | `src/product.ts:82` | a presence | `person` | — |
| [The breath of a moment](product.md#BreathOf) | `src/product.ts:86` | a presence | `setting` | — |
| [The breath of a moment](product.md#BreathOf) | `src/product.ts:87` | a presence | `exact !== undefined` | — |
| [The breath of a moment](product.md#BreathOf) | `src/product.ts:88` | a presence | `speed !== undefined` | — |
| [The breath of a moment](product.md#BreathOf) | `src/product.ts:89` | a presence | `ratio !== undefined` | — |
| [The language of the app](product.md#ChosenLanguage) | `src/product.ts:126` | a presence | `chosen !== undefined && offered.includes(chosen)` | — |
| [The language of the app](product.md#ChosenLanguage) | `src/product.ts:127` | a presence | `device.map(base).find((tag) => offered.includes(tag)) ?? sequences.head(offered)` | — |
| [A phase set by the person](settings.md#AdjustedBreath) | `src/settings.ts:95` | an equality | `phase === BreathPhase.inhale \|\| phase === BreathPhase.exhale` | — |
| [A breath within its bounds](settings.md#BreathWithinBounds) | `src/settings.ts:68` | a threshold | `v >= least` | — |
| [A breath measured by tapping](settings.md#MeasuredBreath) | `src/settings.ts:135` | a presence | `next === undefined` | — |
| [A breath measured by tapping](settings.md#MeasuredBreath) | `src/settings.ts:139` | a presence | `first === undefined` | — |
| [A breath measured by tapping](settings.md#MeasuredBreath) | `src/settings.ts:141` | a presence | `second === undefined` | — |
| [The settings view](settings.md#SettingsViewOf) | `src/code/settings-view.ts:37` | a truth | `speaks` | — |
| [Show the settings](settings.md#ShowSettings) | `src/code/show-settings.ts:33` | a truth | `measured` | — |
| [The browser's stage](stage.md#BrowserStage) | `src/code/browser-stage.ts:142` | a truth | `known` | — |
| [The browser's stage](stage.md#BrowserStage) | `src/code/browser-stage.ts:165` | a presence | `marks?.segments` | — |
| [The browser's stage](stage.md#BrowserStage) | `src/code/browser-stage.ts:166` | a presence | `marks?.dots` | — |
| [The browser's stage](stage.md#BrowserStage) | `src/code/browser-stage.ts:167` | a presence | `marks?.heads` | — |
| [The browser's stage](stage.md#BrowserStage) | `src/code/browser-stage.ts:168` | a presence | `marks?.labels` | — |
| [The browser's stage](stage.md#BrowserStage) | `src/code/browser-stage.ts:173` | a truth | `s.soft` | — |
| [The browser's stage](stage.md#BrowserStage) | `src/code/browser-stage.ts:202` | an equality | `word.shown === shown` | — |
| [The browser's stage](stage.md#BrowserStage) | `src/code/browser-stage.ts:205` | a truth | `l.degrees` | — |
| [The browser's stage](stage.md#BrowserStage) | `src/code/browser-stage.ts:207` | a presence | `l.number !== undefined` | — |
| [The browser's stage](stage.md#BrowserStage) | `src/code/browser-stage.ts:235` | a truth | `(e.target as Element).closest?.(html.button)` | — |
| [The browser's stage](stage.md#BrowserStage) | `src/code/browser-stage.ts:241` | a truth | `!f` | — |
| [The browser's stage](stage.md#BrowserStage) | `src/code/browser-stage.ts:272` | a truth | `el.clientHeight` | — |
| [The browser's stage](stage.md#BrowserStage) | `src/code/browser-stage.ts:285` | a truth | `latest` | — |
| [The browser's stage](stage.md#BrowserStage) | `src/code/browser-stage.ts:297` | an equality | `latestMarks !== drawnMarks` | — |

<a id="decided"></a>

## Decided

A decided value alone: a flag, a threshold

| Node | Place | Test | Condition | Decided by |
|---|---|---|---|---|
| [The browser's screen](app.md#BrowserScreen) | `src/code/browser-screen.ts:43` | a truth | `!app` | [Names of the screen](app.md#ScreenNames) |
| [The browser's screen](app.md#BrowserScreen) | `src/code/browser-screen.ts:243` | an equality | `app?.firstElementChild?.className === composer.composer` | [Names of the composer](composing.md#ComposerNames), [Names of the screen](app.md#ScreenNames) |
| [The home view](app.md#HomeViewOf) | `src/code/home-view.ts:38` | a presence | `catalogs[l]` | [Languages offered](content.md#Languages) |
| [Show the composer](composing.md#ShowComposer) | `src/code/show-composer.ts:69` | a truth | `view(state()).practisable` | [What a composed practice holds](composing.md#HoldingDefaults) |
| [The moment of a practice](practice.md#MomentOf) | `src/code/moment-of.ts:95` | a truth | `when.still` | [When the landmarks are drawn](marks.md#MarksWhen) |
| [The voice the person chose](settings.md#VoiceChoice) | `src/settings.ts:207` | a truth | `!found` | [What the practice says and rings](settings.md#VoiceParts) |

<a id="answer"></a>

## Answer

What a port answers alone, or a failure caught

| Node | Branches |
|---|---|
| [Show the home page](app.md#ShowHome) | 2 |
| [Play a practice](practice.md#PlayPractice) | 4 |
| [Open the page](sdlc.md#OpenThePage) | 1 |
| [Place the page](sdlc.md#PlaceThePage) | 1 |
| [The person's breath](settings.md#PersonBreath) | 1 |

<a id="internal"></a>

## Own workings

Nothing the graph passes: the body's constants and its own values

| Node | Branches |
|---|---|
| [A sequence drawn by lot](composing.md#DrawnSequence) | 2 |
| [Words of the interface](language.md#InterfaceWords) | 1 |
| [Play a practice](practice.md#PlayPractice) | 7 |
| [A practice](practice.md#PracticeOf) | 1 |
| [The environment, as decided](sdlc.md#EnvironmentDecided) | 1 |
| [Open the page](sdlc.md#OpenThePage) | 1 |
| [Show the settings](settings.md#ShowSettings) | 2 |
| [The browser's bowl](sound.md#BrowserBowl) | 4 |
| [The browser's stage](stage.md#BrowserStage) | 5 |
