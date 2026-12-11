# Owners

*What each person must decide, settle or watch on 11 December 2026, and what they own.*

| Owner | To decide or settle | Errors | To watch | Owns |
|---|---|---|---|---|
| A teacher who practises | 0 | 0 | 4 | 0 |
| People who try it on a phone | 0 | 0 | 1 | 0 |
| Who publishes Poselia | 0 | 0 | 1 | 0 |
| claude | 0 | 0 | 0 | 2 |
| ghalaax | 0 | 0 | 32 | 258 |
| trame | 0 | 0 | 1 | 1 |

<a id="A teacher who practises"></a>

## A teacher who practises

- Held by: nobody yet, until whoever owns the role names its people in the graph

### What it awaits, and how to give it

- [Poses](content.md#Poses): `trame evidence Poses passed --by <name> --subject <row> --language <language>`
- [Sequences](content.md#Sequences): `trame evidence Sequences passed --by <name> --subject <row> --language <language>`

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `review-awaited` | 12 rows of Poses await a review in fr by A teacher who practises | [The content, reviewed](sdlc.md#ContentReviewed) | A teacher who practises |  |
| warning | `review-awaited` | 12 rows of Poses await a review in en by A teacher who practises | [The content, reviewed](sdlc.md#ContentReviewed) | A teacher who practises |  |
| warning | `review-awaited` | 1 row of Sequences awaits a review in fr by A teacher who practises | [The content, reviewed](sdlc.md#ContentReviewed) | A teacher who practises |  |
| warning | `review-awaited` | 1 row of Sequences awaits a review in en by A teacher who practises | [The content, reviewed](sdlc.md#ContentReviewed) | A teacher who practises |  |

<a id="People who try it on a phone"></a>

## People who try it on a phone

- Held by: ghalaax

### What it awaits, and how to give it

- [On a phone](sdlc.md#OnAPhone): `trame evidence OnAPhone passed --by ghalaax`

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `check-awaited` | To check by hand and sign: Open the page in Chrome on an Android phone, and in Safari on an iPhone, Play the sun salutation: the voice says the breath and the cues, the screen stays awake, Hold the poses: the bowl rings at each change, the voice says each pose, The landmarks follow the body, in the flow and in the holds | [On a phone](sdlc.md#OnAPhone) | People who try it on a phone |  |

<a id="Who publishes Poselia"></a>

## Who publishes Poselia

- Held by: ghalaax

### What it awaits, and how to give it

- [Approved for the public](sdlc.md#ApprovedForThePublic): `trame evidence ApprovedForThePublic passed --by ghalaax`

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `check-awaited` | To check by hand and sign: Open the page the preview shipped, from its run on GitHub, and read it, Approve the deployment of the public version, on the environment the run waits for | [Approved for the public](sdlc.md#ApprovedForThePublic) | Who publishes Poselia |  |

<a id="claude"></a>

## claude

Nothing to decide or watch.

### Owns

| Node | Kind | State |
|---|---|---|
| [D2, decided on 4 December: the runner records what it ships as itself, for the person who started the workflow; GitHub attests what a job made; the public version is a stage after the preview, waiting behind its environment for one of the people who publish Poselia](sdlc.md#PreviewOnGitHubAmendment) | Amendment | in force |
| [D2, decided on 4 December: the runner records what it checks as itself, for the person who opened the pull request, never in their name](sdlc.md#PullRequestsOnGitHubAmendment) | Amendment | in force |

<a id="ghalaax"></a>

## ghalaax

- Holds the roles: [People who try it on a phone](sdlc.md#PhoneTesters) and [Who publishes Poselia](sdlc.md#Publishers)

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `adoption-awaited` | Adopts An entity is described once: its owner has not adopted it yet (trame evidence principles.KeptOnThePhone adopted --by ghalaax) | [What the app keeps stays on the device](principles.md#KeptOnThePhone) | ghalaax |  |
| warning | `shipment-awaits` | To ship: The public environment, read is unknown | [The public environment, set](sdlc.md#EnvironmentSet) | ghalaax |  |
| warning | `shipment-awaits` | To ship: Poselia is unknown | [Into the main branch](sdlc.md#IntoMain) | ghalaax |  |
| warning | `check-stale` | Checked on another build of its artefacts, by another version of its program or another engine: to check again | [The machine has what Poselia needs](sdlc.md#MachineAsked) | ghalaax |  |
| warning | `shipment-awaits` | To ship: Poselia's page is unknown | [On the repository's site](sdlc.md#OnTheSite) | ghalaax |  |
| warning | `shipment-not-preceded` | To ship: Poselia's page, shipped first by A public version as it is now | [On the repository's site](sdlc.md#OnTheSite) | ghalaax |  |
| warning | `artifact-stale` | Built from code that has changed since, or by another engine than the one pinned: trame ship builds it again | [Poselia's page](sdlc.md#PageFile) | ghalaax |  |
| warning | `check-stale` | Checked on another build of its artefacts, by another version of its program or another engine: to check again | [The page opens](sdlc.md#PageOpens) | ghalaax |  |
| warning | `shipment-awaits` | To ship: Poselia's page is unknown | [A preview](sdlc.md#Preview) | ghalaax |  |
| warning | `shipment-awaits` | To ship: The machine has what Poselia needs is unknown | [A preview](sdlc.md#Preview) | ghalaax |  |
| warning | `shipment-awaits` | To ship: The page opens is unknown | [A preview](sdlc.md#Preview) | ghalaax |  |
| warning | `amendment-awaits-approval` | Awaits the approval of ghalaax, who answers for “When the preview runs on GitHub, and what it keeps there” | [D2, decided on 4 December: the runner records what it ships as itself, for the person who started the workflow; GitHub attests what a job made; the public version is a stage after the preview, waiting behind its environment for one of the people who publish Poselia](sdlc.md#PreviewOnGitHubAmendment) | ghalaax |  |
| warning | `artifact-stale` | Built from code that has changed since, or by another engine than the one pinned: trame ship builds it again | [The preview's script](sdlc.md#PreviewScript) | ghalaax |  |
| warning | `artifact-stale` | Built from code that has changed since, or by another engine than the one pinned: trame ship builds it again | [The preview's workflow](sdlc.md#PreviewWorkflow) | ghalaax |  |
| warning | `check-awaited` | To run: trame ship runs it on the artefacts it checks | [The public environment, read](sdlc.md#PublicEnvironmentRead) | ghalaax |  |
| warning | `shipment-awaits` | To ship: Poselia's page is unknown | [A public version](sdlc.md#PublicVersion) | ghalaax |  |
| warning | `shipment-awaits` | To ship: The machine has what Poselia needs is unknown | [A public version](sdlc.md#PublicVersion) | ghalaax |  |
| warning | `shipment-awaits` | To ship: Approved for the public is unknown | [A public version](sdlc.md#PublicVersion) | ghalaax |  |
| warning | `shipment-awaits` | To ship: On a phone is unknown | [A public version](sdlc.md#PublicVersion) | ghalaax |  |
| warning | `shipment-awaits` | To ship: The page opens is unknown | [A public version](sdlc.md#PublicVersion) | ghalaax |  |
| warning | `shipment-awaits` | To ship: The content, reviewed is unknown | [A public version](sdlc.md#PublicVersion) | ghalaax |  |
| warning | `shipment-awaits` | To ship: A page first, the phones after is unknown | [A public version](sdlc.md#PublicVersion) | ghalaax |  |
| warning | `shipment-awaits` | To ship: The content is data, behind a port is unknown | [A public version](sdlc.md#PublicVersion) | ghalaax |  |
| warning | `shipment-awaits` | To ship: Said aloud, the screen awake is unknown | [A public version](sdlc.md#PublicVersion) | ghalaax |  |
| warning | `amendment-awaits-approval` | Awaits the approval of ghalaax, who answers for “How a pull request is checked on GitHub” | [D2, decided on 4 December: the runner records what it checks as itself, for the person who opened the pull request, never in their name](sdlc.md#PullRequestsOnGitHubAmendment) | ghalaax |  |
| warning | `artifact-stale` | Built from code that has changed since, or by another engine than the one pinned: trame ship builds it again | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | ghalaax |  |
| warning | `shipment-awaits` | To ship: The preview's script is unknown | [The files that run it elsewhere](sdlc.md#RunnersWritten) | ghalaax |  |
| warning | `shipment-awaits` | To ship: The preview's workflow is unknown | [The files that run it elsewhere](sdlc.md#RunnersWritten) | ghalaax |  |
| warning | `shipment-awaits` | To ship: The pull requests' workflow is unknown | [The files that run it elsewhere](sdlc.md#RunnersWritten) | ghalaax |  |
| warning | `role-empty` | Nobody holds this role yet | [A teacher who practises](sdlc.md#Teachers) | ghalaax |  |
| warning | `artifact-stale` | Built from code that has changed since, or by another engine than the one pinned: trame ship builds it again | [Poselia](sdlc.md#ThePoseliaApp) | ghalaax |  |
| warning | `adoption-awaited` | Adopts The commands, taken whole and The documents' choices, taken whole: its owner has not adopted it yet (trame evidence taken.TakenFromTheLibraries adopted --by ghalaax) | [Taken from the libraries](taken.md#TakenFromTheLibraries) | ghalaax |  |

### Owns

| Node | Kind | State |
|---|---|---|
| [The browser's screen](app.md#BrowserScreen) | Implementation | **unknown** |
| [The content the app carries](app.md#CarriedContent) | Function | **held** |
| [Colours](app.md#Colours) | Decision |  |
| [Content carried by the app](app.md#ContentCarried) | Technical choice | **held** |
| [The home view](app.md#HomeViewOf) | Function | **held** |
| [The browser's realizations](app.md#InTheBrowser) | Technical choice | **unknown** |
| [Measures](app.md#Measures) | Decision |  |
| [Style of the page](app.md#PageStyle) | Style sheet |  |
| [Poselia's page](app.md#PoseliaPage) | Delivery |  |
| [Names of the screen](app.md#ScreenNames) | Decision |  |
| [Show the home page](app.md#ShowHome) | Entry point | **held** |
| [Bowl](architecture.md#Bowl) | Port |  |
| [Bowl rung](architecture.md#BowlRung) | Port |  |
| [Browser](architecture.md#Browser) | Environment |  |
| [Content](architecture.md#ContentSource) | Port |  |
| [Poselia in a browser](architecture.md#PoseliaApp) | Component |  |
| [Screen](architecture.md#Screen) | Port |  |
| [Stage](architecture.md#Stage) | Port |  |
| [Test](architecture.md#Test) | Environment |  |
| [Views shown](architecture.md#ViewsShown) | Port |  |
| [The angle at a joint](body.md#AngleBetween) | Requirement | **held** |
| [Criteria of the angle at a joint](body.md#AngleBetweenCriteria) | Acceptance criteria | **held** |
| [The body between two poses](body.md#BodyAt) | Requirement | **held** |
| [Criteria of the body between two poses](body.md#BodyAtCriteria) | Acceptance criteria | **held** |
| [Measures of the body](body.md#BodyMeasures) | Decision |  |
| [How a foot's way is read](body.md#FootAngles) | Decision |  |
| [A foot from its angles](body.md#FootOf) | Function | **held** |
| [A foot on its way](body.md#FootOnItsWay) | Requirement | **held** |
| [Criteria of a foot on its way](body.md#FootOnItsWayCriteria) | Acceptance criteria | **held** |
| [A hand on its way](body.md#HandOnItsWay) | Requirement | **held** |
| [Criteria of a hand on its way](body.md#HandOnItsWayCriteria) | Acceptance criteria | **held** |
| [A pose ready to move](body.md#KeyOf) | Requirement | **held** |
| [Criteria of a pose ready to move](body.md#KeyOfCriteria) | Acceptance criteria | **held** |
| [A knee kept above the mat](body.md#KneeLift) | Decision |  |
| [Legs apart](body.md#LegsApart) | Requirement | **held** |
| [Criteria of legs apart](body.md#LegsApartCriteria) | Acceptance criteria | **held** |
| [How far a limb keeps from flat](body.md#LimbSlack) | Decision |  |
| [Every limb reaches](body.md#LimbsReach) | Requirement | **held** |
| [Criteria of every limb that reaches](body.md#LimbsReachCriteria) | Acceptance criteria | **held** |
| [The space of the mat](body.md#MatSpace) | Function | **held** |
| [How a body moves](body.md#Movement) | Decision |  |
| [A leg on its foot](body.md#PlantedLeg) | Requirement | **held** |
| [Criteria of a leg on its foot](body.md#PlantedLegCriteria) | Acceptance criteria | **held** |
| [The points of a rest](body.md#RestPoints) | Decision |  |
| [A pose rests on what it names](body.md#RestsOnWhatItNames) | Requirement | **held** |
| [Criteria of a pose that rests on what it names](body.md#RestsOnWhatItNamesCriteria) | Acceptance criteria | **held** |
| [The names of the sides](body.md#SideNames) | Decision |  |
| [The legs in front and behind](body.md#SidesOf) | Requirement | **held** |
| [Criteria of the legs in front and behind](body.md#SidesOfCriteria) | Acceptance criteria | **held** |
| [Where a spot is](body.md#SpotOn) | Requirement | **held** |
| [Criteria of where a spot is](body.md#SpotOnCriteria) | Acceptance criteria | **held** |
| [Where a spot of the body is](body.md#SpotPlaces) | Decision |  |
| [A leg that steps](body.md#SteppingLeg) | Requirement | **held** |
| [Criteria of a leg that steps](body.md#SteppingLegCriteria) | Acceptance criteria | **held** |
| [The heights of the body's surface](body.md#SurfaceHeights) | Requirement | **held** |
| [Criteria of the heights of the body's surface](body.md#SurfaceHeightsCriteria) | Acceptance criteria | **held** |
| [Touching the floor](body.md#Touching) | Decision |  |
| [The trunk from its angles](body.md#TrunkOf) | Requirement | **held** |
| [Criteria of the trunk from its angles](body.md#TrunkOfCriteria) | Acceptance criteria | **held** |
| [A limb reaches its end](body.md#TwoBones) | Requirement | **held** |
| [Criteria of a limb that reaches its end](body.md#TwoBonesCriteria) | Acceptance criteria | **held** |
| [Rising on a breath in](composing.md#BreathOfMove) | Requirement | **held** |
| [Criteria of rising on a breath in](composing.md#BreathOfMoveCriteria) | Acceptance criteria | **held** |
| [A sequence composed](composing.md#ComposedSequence) | Function | **held** |
| [Names of the composer](composing.md#ComposerNames) | Decision |  |
| [The composer](composing.md#ComposerViewOf) | Function | **held** |
| [A sequence drawn by lot](composing.md#DrawnSequence) | Function | **held** |
| [What a composed practice holds](composing.md#HoldingDefaults) | Decision |  |
| [Show the composer](composing.md#ShowComposer) | Function | **held** |
| [Placeholders of a cue](content.md#CuePlaceholders) | Decision |  |
| [Languages offered](content.md#Languages) | Decision |  |
| [Where the leading leg goes](content.md#LeadingLegOf) | Requirement | **held** |
| [Criteria of where the leading leg goes](content.md#LeadingLegOfCriteria) | Acceptance criteria | **held** |
| [The ways between levels](content.md#LevelWays) | Decision |  |
| [A sequence that makes sense](content.md#MakesSense) | Requirement | **held** |
| [Criteria of a sequence that makes sense](content.md#MakesSenseCriteria) | Acceptance criteria | **held** |
| [Poses](content.md#Poses) | Dataset | **unknown** |
| [Sequences](content.md#Sequences) | Dataset | **unknown** |
| [How fast a voice speaks](content.md#SpeechRate) | Decision |  |
| [How long words take to say](content.md#Spoken) | Requirement | **held** |
| [Criteria of how long words take to say](content.md#SpokenCriteria) | Acceptance criteria | **held** |
| [Frame of a drawing](drawing.md#DrawingFrame) | Decision |  |
| [Parts of a drawing](drawing.md#DrawingParts) | Decision |  |
| [The drawing of a pose](drawing.md#FigureDrawing) | Function | **held** |
| [The body of a pose](drawing.md#PoseBody) | Function | **held** |
| [The app's language](language.md#AppLanguage) | Function | **held** |
| [English](language.md#English) | Decision |  |
| [French](language.md#French) | Decision |  |
| [Words of the interface](language.md#InterfaceWords) | Function | **held** |
| [Names of the preferences](language.md#PreferenceNames) | Decision |  |
| [Words in English](language.md#WordsEn) | Message catalog |  |
| [Words in French](language.md#WordsFr) | Message catalog |  |
| [How landmarks are drawn](marks.md#MarkLook) | Decision |  |
| [A landmark on the body](marks.md#MarkOnBody) | Requirement | **held** |
| [Criteria of a landmark on the body](marks.md#MarkOnBodyCriteria) | Acceptance criteria | **held** |
| [The landmarks of a pose](marks.md#MarksOn) | Function | **held** |
| [When the landmarks are drawn](marks.md#MarksWhen) | Decision |  |
| [Continuous integration](packages.md#ContinuousIntegration) | Package |  |
| [Data](packages.md#Data) | Package |  |
| [Geometry](packages.md#Geometry) | Package |  |
| [Trame](packages.md#Language) | Package |  |
| [The questions of the machine](packages.md#MachineQuestions) | Package |  |
| [The people of the repository](packages.md#People) | Package |  |
| [The standard library](packages.md#StandardLibrary) | Package |  |
| [How a movement eases](practice.md#BreathEasing) | Decision |  |
| [Breaths to say a cue](practice.md#BreathsToSay) | Requirement | **held** |
| [Criteria of breaths to say a cue](practice.md#BreathsToSayCriteria) | Acceptance criteria | **held** |
| [A movement goes as a breath goes](practice.md#Eased) | Requirement | **held** |
| [Criteria of a movement that goes as a breath goes](practice.md#EasedCriteria) | Acceptance criteria | **held** |
| [A hold of whole breaths](practice.md#HoldPhases) | Requirement | **held** |
| [Criteria of a hold of whole breaths](practice.md#HoldPhasesCriteria) | Acceptance criteria | **held** |
| [How full the lungs are](practice.md#LungsFull) | Requirement | **held** |
| [Criteria of how full the lungs are](practice.md#LungsFullCriteria) | Acceptance criteria | **held** |
| [Where a practice is](practice.md#MomentAt) | Requirement | **held** |
| [Criteria of where a practice is](practice.md#MomentAtCriteria) | Acceptance criteria | **held** |
| [The moment of a practice](practice.md#MomentOf) | Function | **held** |
| [Names of the player](practice.md#PlayerNames) | Decision |  |
| [Play a practice](practice.md#PlayPractice) | Function | **held** |
| [A practice](practice.md#PracticeOf) | Function | **held** |
| [The breath is the clock](principles.md#BreathIsTheClock) | Architecture decision | **held** |
| [The content is data, behind a port](principles.md#ContentAsData) | Architecture decision | **unknown** |
| [What the app keeps stays on the device](principles.md#KeptOnThePhone) | Architecture decision | **held** |
| [The person's language, among those offered](principles.md#LanguageOffered) | Architecture decision | **held** |
| [A page first, the phones after](principles.md#PageFirst) | Architecture decision | **unknown** |
| [The app is played in memory first](principles.md#PlayedInMemoryFirst) | Architecture decision | **held** |
| [Said aloud, the screen awake](principles.md#SaidAloud) | Architecture decision | **unknown** |
| [The breath of a moment](product.md#BreathOf) | Requirement | **held** |
| [Criteria of the breath of a moment](product.md#BreathOfCriteria) | Acceptance criteria | **held** |
| [The breath sets the pace](product.md#BreathSetsThePace) | Goal |  |
| [Content checked by people who practise](product.md#CheckedContent) | Goal |  |
| [The language of the app](product.md#ChosenLanguage) | Requirement | **held** |
| [Criteria of the language of the app](product.md#ChosenLanguageCriteria) | Acceptance criteria | **held** |
| [The breath of someone who has set nothing](product.md#DefaultBreath) | Decision |  |
| [In the person's language](product.md#InTheirLanguage) | Goal |  |
| [The phone stays on the mat](product.md#PhoneOnTheMat) | Assumption | **unknown** |
| [Practise yoga on one's own, guided](product.md#PractiseGuided) | Goal |  |
| [The body stays on the floor](scenarios.md#BodyStaysOnTheFloor) | Scenario | **held** |
| [Sequences drawn by lot](scenarios.md#DrawnSequencesMakeSense) | Scenario | **held** |
| [The device's languages, given](scenarios.md#GivenLanguages) | Function | **held** |
| [Moments of the poses held](scenarios.md#HoldMoments) | Decision |  |
| [Holding the poses](scenarios.md#HoldThePoses) | Scenario | **held** |
| [The language of the home page](scenarios.md#HomeLanguage) | Scenario | **held** |
| [The app in memory](scenarios.md#InMemory) | Technical choice | **held** |
| [Learning a sequence](scenarios.md#LearnTheSequence) | Scenario | **held** |
| [The person's breath and voice](scenarios.md#PersonSettings) | Scenario | **held** |
| [A practice follows the breath](scenarios.md#PracticeFollowsTheBreath) | Scenario | **held** |
| [A bowl that counts](scenarios.md#RecordedBowl) | Function | **held** |
| [A screen that records](scenarios.md#RecordedScreen) | Function | **held** |
| [What the scenarios check](scenarios.md#ScenarioChecks) | Message catalog |  |
| [The device of the scenarios](scenarios.md#ScenarioDevice) | Decision |  |
| [Moments a scenario looks at](scenarios.md#ScenarioMoments) | Decision |  |
| [Moments of the settings a scenario looks at](scenarios.md#SettingsMoments) | Decision |  |
| [Each decision of architecture serves the product](sdlc.md#AdrsServeTheProduct) | Architecture rule | **held** |
| [After the preview](sdlc.md#AfterThePreview) | Obligation |  |
| [After the public version](sdlc.md#AfterThePublicVersion) | Obligation |  |
| [The page is checked, by hand too](sdlc.md#AllChecks) | Obligation |  |
| [Approved for the public](sdlc.md#ApprovedForThePublic) | Check | **unknown** |
| [What a run on GitHub recorded, brought back](sdlc.md#BringingBackOnTheMachine) | Technical choice | **unknown** |
| [Code serves the product](sdlc.md#CodeServesTheProduct) | Architecture rule | **held** |
| [The code shown is verified](sdlc.md#CodeVerified) | Obligation |  |
| [The code shown is verified, a gap said](sdlc.md#CodeVerifiedSaid) | Obligation |  |
| [The content, reviewed](sdlc.md#ContentReviewed) | Review | **unknown** |
| [The content is reviewed by a teacher](sdlc.md#ContentSeen) | Obligation |  |
| [The decisions hold](sdlc.md#DecisionsApplied) | Obligation |  |
| [What the environment's scenario checks](sdlc.md#EnvironmentChecks) | Message catalog |  |
| [The environment, as decided](sdlc.md#EnvironmentDecided) | Function | **held** |
| [The public environment, set](sdlc.md#EnvironmentSet) | Shipment | **unknown** |
| [What the environment's programs say](sdlc.md#EnvironmentWords) | Message catalog |  |
| [Into the main branch](sdlc.md#IntoMain) | Shipment | **unknown** |
| [What the device keeps, migrated](sdlc.md#KeptMigrates) | Obligation |  |
| [A machine](sdlc.md#Machine) | Environment |  |
| [The machine has what Poselia needs](sdlc.md#MachineAsked) | Check | **unknown** |
| [The machine is asked first](sdlc.md#MachineAskedFirst) | Architecture decision | **unknown** |
| [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided) | Architecture decision | **held** |
| [How a change merges](sdlc.md#MergeMode) | Policy |  |
| [On a phone](sdlc.md#OnAPhone) | Check | **unknown** |
| [On the machine](sdlc.md#OnTheMachine) | Technical choice | **unknown** |
| [On the repository's site](sdlc.md#OnTheSite) | Shipment | **unknown** |
| [The page is opened as a person would](sdlc.md#OpeningThePage) | Scenario | **held** |
| [Open the page](sdlc.md#OpenThePage) | Entry point | **held** |
| [Where Poselia's runs are brought back from](sdlc.md#OurBringingBack) | Function | **unknown** |
| [The machines Poselia is shipped from](sdlc.md#OurMachines) | Decision |  |
| [What the machine runs, for Poselia](sdlc.md#OurMachineSettings) | Function | **unknown** |
| [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging) | Technical choice | **held** |
| [The packages are safe](sdlc.md#PackagesSafe) | Obligation |  |
| [Poselia's page](sdlc.md#PageFile) | Artefact | **unknown** |
| [How the page is opened](sdlc.md#PageOpening) | Decision |  |
| [The page opens](sdlc.md#PageOpens) | Check | **unknown** |
| [What the page is asked](sdlc.md#PageSelectors) | Function | **held** |
| [People who try it on a phone](sdlc.md#PhoneTesters) | Role |  |
| [Place the page](sdlc.md#PlaceThePage) | Entry point | **held** |
| [The page is placed where it is served](sdlc.md#PlacingThePage) | Scenario | **held** |
| [Poselia's repository](sdlc.md#PoseliaRepository) | Decision |  |
| [Poselia's SDLC](sdlc.md#PoseliaSdlc) | Component |  |
| [A preview](sdlc.md#Preview) | Shipment | **unknown** |
| [The way of a preview](sdlc.md#PreviewMode) | Policy |  |
| [When the preview runs on GitHub, and what it keeps there](sdlc.md#PreviewOnGitHub) | Decision |  |
| [The preview's script](sdlc.md#PreviewScript) | Artefact | **unknown** |
| [The preview's workflow](sdlc.md#PreviewWorkflow) | Artefact | **unknown** |
| [The product holds](sdlc.md#ProductServed) | Obligation |  |
| [The page is checked by programs](sdlc.md#ProgramChecks) | Obligation |  |
| [Where the public version is shipped from on GitHub](sdlc.md#PublicEnvironment) | Decision |  |
| [The public environment, read](sdlc.md#PublicEnvironmentRead) | Check | **unknown** |
| [The way of a public version](sdlc.md#PublicMode) | Policy |  |
| [A public version](sdlc.md#PublicVersion) | Shipment | **unknown** |
| [What people decided, published](sdlc.md#PublishedBeforeMerging) | Obligation |  |
| [Who publishes Poselia](sdlc.md#Publishers) | Role |  |
| [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | Decision |  |
| [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | Artefact | **unknown** |
| [Read the public environment](sdlc.md#ReadThePublicEnvironment) | Entry point | **held** |
| [The rules of the app hold](sdlc.md#RulesHeld) | Obligation |  |
| [The files that run it elsewhere](sdlc.md#RunnersWritten) | Shipment | **unknown** |
| [The evidence of a run on GitHub comes back](sdlc.md#RunsComeBack) | Architecture decision | **unknown** |
| [What the scenarios of the SDLC check](sdlc.md#SdlcChecks) | Message catalog |  |
| [The SDLC in memory](sdlc.md#SdlcInMemory) | Technical choice | **held** |
| [The SDLC is in the graph](sdlc.md#SdlcInTheGraph) | Architecture decision | **unknown** |
| [What the scenarios of the SDLC write](sdlc.md#SdlcScenarioData) | Decision |  |
| [What the programs of the SDLC say](sdlc.md#SdlcWords) | Message catalog |  |
| [Where the page is served](sdlc.md#ServedPage) | Decision |  |
| [Set the public environment](sdlc.md#SetThePublicEnvironment) | Entry point | **held** |
| [The way of a setting](sdlc.md#SettingMode) | Policy |  |
| [The public environment is set as decided](sdlc.md#SettingThePublicEnvironment) | Scenario | **held** |
| [The way of the site](sdlc.md#SiteMode) | Policy |  |
| [A teacher who practises](sdlc.md#Teachers) | Role |  |
| [Poselia](sdlc.md#ThePoseliaApp) | Artefact | **unknown** |
| [What the machine must have](sdlc.md#WhatTheMachineMustHave) | Technical choice | **unknown** |
| [A phase set by the person](settings.md#AdjustedBreath) | Requirement | **held** |
| [Criteria of a phase set by the person](settings.md#AdjustedBreathCriteria) | Acceptance criteria | **held** |
| [The person's breath, kept](settings.md#Breath) | Entity | **held** |
| [Bounds of a breath](settings.md#BreathBounds) | Decision |  |
| [A breath within its bounds](settings.md#BreathWithinBounds) | Requirement | **held** |
| [Criteria of a breath read back](settings.md#BreathWithinBoundsCriteria) | Acceptance criteria | **held** |
| [Kept in the preferences of the device](settings.md#KeptOnTheDevice) | Technical choice | **held** |
| [The landmarks the person chose](settings.md#MarksChoice) | Function | **held** |
| [A breath measured by tapping](settings.md#MeasuredBreath) | Requirement | **held** |
| [Criteria of a breath measured by tapping](settings.md#MeasuredBreathCriteria) | Acceptance criteria | **held** |
| [The person's breath](settings.md#PersonBreath) | Function | **held** |
| [Names of the settings](settings.md#SettingsNames) | Decision |  |
| [The settings view](settings.md#SettingsViewOf) | Function | **held** |
| [Show the settings](settings.md#ShowSettings) | Function | **held** |
| [Tapping](settings.md#Tapping) | Decision |  |
| [The voice the person chose](settings.md#VoiceChoice) | Function | **held** |
| [What the practice says and rings](settings.md#VoiceParts) | Decision |  |
| [Sound of the bowl](sound.md#BowlSound) | Decision |  |
| [The browser's bowl](sound.md#BrowserBowl) | Implementation | **unknown** |
| [The axes of the mat](space.md#AxesOfTheMat) | Amendment | in force |
| [The browser's stage](stage.md#BrowserStage) | Implementation | **unknown** |
| [Look of the mannequin](stage.md#MannequinLook) | Decision |  |
| [Look of the landmarks](stage.md#MarkStyle) | Decision |  |
| [Light of the stage](stage.md#StageLight) | Decision |  |
| [Views of the stage](stage.md#StageViews) | Decision |  |
| [three.js](stage.md#ThreePackage) | Package | **held** |
| [three.js, its types](stage.md#ThreeTypes) | Package | **held** |
| [commands](taken.md#commandsLibrary) | Package |  |
| [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken) | Technical choice | **unknown** |
| [documents](taken.md#documentsLibrary) | Package |  |
| [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken) | Technical choice | **unknown** |
| [Taken from the libraries](taken.md#TakenFromTheLibraries) | Architecture decision | **unknown** |

<a id="trame"></a>

## trame

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `check-unanswered` | Its language, css, leaves unanswered what every body owes: imports, effects, parameters, gives, types, text-as-code, branches | [Style of the page](app.md#PageStyle) | trame |  |

### Owns

| Node | Kind | State |
|---|---|---|
| [The judgment](packages.md#Judgment) | Package |  |

## unassigned

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `branch-untested` | 5 branches the scenarios do not run each way: play the case that takes the way left: t[tag] (src/code/home-view.ts:31, never the way at line 31), catalogs[l] (src/code/home-view.ts:38, never the way at line 38), pose?.name (src/code/home-view.ts:54, never the way at line 54), leading === undefined (src/code/home-view.ts:56, never the way at line 56), pose (src/code/home-view.ts:57, never the way not written) | [The home view](app.md#HomeViewOf) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios do not run each way: play the case that takes the way left: g.planar(w) < mv.folded (src/body.ts:673, never the way at line 673) | [The body between two poses](body.md#BodyAt) | to be assigned |  |
| warning | `branch-untested` | 2 branches the scenarios do not run each way: play the case that takes the way left: len(sub(from, to)) < mv.still (src/body.ts:568, never the way at line 568), a > angles.wrapAbove (src/body.ts:572, never the way at line 572) | [A foot on its way](body.md#FootOnItsWay) | to be assigned |  |
| warning | `branch-untested` | 3 branches the scenarios do not run each way: play the case that takes the way left: at (src/body.ts:394, never the way at line 394), right.rests (src/body.ts:399, never the way at line 399), left.rests (src/body.ts:399, never the way at line 399) | [A pose ready to move](body.md#KeyOf) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios do not run each way: play the case that takes the way left: v.length(across) < v.tolerance.length (src/code/mat-space.ts:67, never the way at line 67) | [The space of the mat](body.md#MatSpace) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios do not run each way: play the case that takes the way left: g.len(pole) < g.tolerance (src/body.ts:530, never the way at line 530) | [A leg on its foot](body.md#PlantedLeg) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios do not run each way: play the case that takes the way left: g.len(normal) < g.tolerance (src/body.ts:613, never the way at line 613) | [A leg that steps](body.md#SteppingLeg) | to be assigned |  |
| warning | `branch-untested` | 2 branches the scenarios do not run each way: play the case that takes the way left: distance > g.tolerance (src/body.ts:323, never the way at line 323), len(side) < g.tolerance (src/body.ts:328, never the way at line 328) | [A limb reaches its end](body.md#TwoBones) | to be assigned |  |
| warning | `branch-untested` | 3 branches the scenarios do not run each way: play the case that takes the way left: t[tag] (src/code/composer-view.ts:27, never the way at line 27), counts.isEmpty(chosen) (src/code/composer-view.ts:31, never the way at line 32), judged.begins (src/code/composer-view.ts:34, never the way at line 34) | [The composer](composing.md#ComposerViewOf) | to be assigned |  |
| warning | `branch-untested` | 3 branches the scenarios do not run each way: play the case that takes the way left: ways[l] (src/code/drawn-sequence.ts:35, never the way at line 35), distance.get(l) (src/code/drawn-sequence.ts:37, never the way at line 37), pick === undefined (src/code/drawn-sequence.ts:56, never the way at line 56) | [A sequence drawn by lot](composing.md#DrawnSequence) | to be assigned |  |
| warning | `branch-untested` | 5 branches the scenarios do not run each way: play the case that takes the way left: ids === undefined (src/code/show-composer.ts:29, never the way not written), ids (src/code/show-composer.ts:30, never the way at line 30), ids (src/code/show-composer.ts:57, never the way at line 57), ids (src/code/show-composer.ts:61, never the way at line 61), view(state()).practisable (src/code/show-composer.ts:69, never the way not written) | [Show the composer](composing.md#ShowComposer) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios do not run each way: play the case that takes the way left: shape.dashed (src/marks.ts:79, never the way at line 79) | [A landmark on the body](marks.md#MarkOnBody) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios do not run each way: play the case that takes the way left: t[tag] (src/code/marks-on.ts:24, never the way at line 24) | [The landmarks of a pose](marks.md#MarksOn) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios do not run each way: play the case that takes the way left: order.at(k) (src/practice.ts:141, never the way at line 141) | [A hold of whole breaths](practice.md#HoldPhases) | to be assigned |  |
| warning | `branch-untested` | 4 branches the scenarios do not run each way: play the case that takes the way left: t[tag] (src/code/moment-of.ts:56, never the way at line 56), practice.total > counts.zero (src/code/moment-of.ts:89, never the way at line 89), when.still (src/code/moment-of.ts:95, never the way at line 95), when.moving \|\| !playing (src/code/moment-of.ts:95, never the way at line 95) | [The moment of a practice](practice.md#MomentOf) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios do not run each way: play the case that takes the way left: t[tag] (src/code/play-practice.ts:39, never the way at line 39) | [Play a practice](practice.md#PlayPractice) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios do not run each way: play the case that takes the way left: !pose (src/code/practice-of.ts:25, never the way at line 25) | [A practice](practice.md#PracticeOf) | to be assigned |  |
| warning | `branch-untested` | 4 branches the scenarios do not run each way: play the case that takes the way left: await none(selectors.poses) (src/code/open-the-page.ts:15, never the way at line 15), await none(selectors.sequences) (src/code/open-the-page.ts:16, never the way at line 16), !(await none(selectors.play)) (src/code/open-the-page.ts:17, never the way not written), await none(selectors.player) (src/code/open-the-page.ts:21, never the way at line 21) | [Open the page](sdlc.md#OpenThePage) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios do not run each way: play the case that takes the way left: differs.length (src/sdlc.ts:333, never the way at line 333) | [Read the public environment](sdlc.md#ReadThePublicEnvironment) | to be assigned |  |
| warning | `branch-untested` | 2 branches the scenarios do not run each way: play the case that takes the way left: failed !== undefined (src/sdlc.ts:354, never the way at line 354), differs.length (src/sdlc.ts:356, never the way at line 357) | [Set the public environment](sdlc.md#SetThePublicEnvironment) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios do not run each way: play the case that takes the way left: phase === BreathPhase.inhale \|\| phase === BreathPhase.exhale (src/settings.ts:95, never the way at line 95) | [A phase set by the person](settings.md#AdjustedBreath) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios do not run each way: play the case that takes the way left: second === undefined (src/settings.ts:141, never the way at line 141) | [A breath measured by tapping](settings.md#MeasuredBreath) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios do not run each way: play the case that takes the way left: speaks (src/code/settings-view.ts:37, never the way at line 37) | [The settings view](settings.md#SettingsViewOf) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios do not run each way: play the case that takes the way left: !found (src/settings.ts:207, never the way at line 207) | [The voice the person chose](settings.md#VoiceChoice) | to be assigned |  |
