# Owners

*What each person must decide, settle or watch on 30 October 2026, and what they own.*

| Owner | To decide or settle | Errors | To watch | Owns |
|---|---|---|---|---|
| The operators | 0 | 0 | 2 | 0 |
| claude | 0 | 0 | 0 | 1 |
| karim | 1 | 0 | 20 | 179 |
| lea | 0 | 0 | 1 | 16 |
| trame | 0 | 0 | 3 | 0 |

<a id="The operators"></a>

## The operators

- Held by: karim

### What it awaits, and how to give it

- [On a laptop](sdlc.md#OnALaptop): `trame evidence OnALaptop passed --by karim`
- [On staging](sdlc.md#OnStaging): `trame evidence OnStaging passed --by karim`

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `check-awaited` | To check by hand and sign: Run the program for a laptop, cancel a reservation, stop it and run it again: the cancellation is still there | [On a laptop](sdlc.md#OnALaptop) | The operators |  |
| warning | `check-awaited` | To check by hand and sign: Deploy the program on the staging machine, with its PostgreSQL database and the payment provider's sandbox: its tables are created empty, Insert a reservation, read it, then cancel it twice: one refund at the provider, and the second cancellation answers the same, Restart the program: the cancellation is still there, and the time it shows is the machine's | [On staging](sdlc.md#OnStaging) | The operators |  |

<a id="claude"></a>

## claude

Nothing to decide or watch.

### Owns

| Node | Kind | State |
|---|---|---|
| [D2, decided on 4 December: the runner records what it checks as itself, for the person who opened the pull request, never in their name](sdlc.md#PullRequestsOnGitHubAmendment) | Amendment | not in force |

<a id="karim"></a>

## karim

- Holds the roles: [The operators](sdlc.md#Operators)

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| blocking | `value-undecided` | Decide "Legal cap on cancellation fees" | [Legal cap on cancellation fees](legal.md#FeeCap) | karim | concerns "Late cancellation fee", "The cap, decided" |
| warning | `assumption-to-check` | Check the assumption before 1 December 2026 (in 32 days) | [Idempotent payment provider](cancellation.md#IdempotentProvider) | karim | no evidence yet |
| warning | `slo-unmeasured` | No production measurement wired | [Immediate refund](cancellation.md#ImmediateRefund) | karim |  |
| warning | `decision-cap-uncheckable` | Cap cannot be checked: "Legal cap on cancellation fees" is not decided | [Late cancellation fee](cancellation.md#LateFee) | karim |  |
| warning | `adoption-awaited` | Adopts A project judges harder than the language, never softer: its owner has not adopted it yet (trame evidence principles.JudgedHarder adopted --by karim) | [The service judges itself harder than the language](principles.md#JudgedHarder) | karim |  |
| warning | `adoption-awaited` | Adopts An entity is described once: its owner has not adopted it yet (trame evidence principles.KeptInSql adopted --by karim) | [What the service keeps is kept in SQL](principles.md#KeptInSql) | karim |  |
| warning | `adoption-awaited` | Adopts A library offers commands, a project chooses them and The SDLC's tooling is realized once: its owner has not adopted it yet (trame evidence principles.SdlcWithStd adopted --by karim) | [The service's SDLC runs with std's tooling and commands](principles.md#SdlcWithStd) | karim |  |
| warning | `shipment-awaits` | To ship: The service is unknown | [Into the main branch](sdlc.md#IntoMain) | karim |  |
| warning | `artifact-not-built` | Not built yet: trame ship builds it | [The program for a laptop](sdlc.md#LocalProgram) | karim |  |
| warning | `shipment-awaits` | To ship: The program for a laptop is unknown | [On this machine](sdlc.md#OnThisMachine) | karim |  |
| warning | `artifact-not-built` | Not built yet: trame ship builds it | [The program for production](sdlc.md#ProductionProgram) | karim |  |
| warning | `amendment-awaits-approval` | Awaits the approval of karim, who answers for “How a pull request is checked on GitHub” | [D2, decided on 4 December: the runner records what it checks as itself, for the person who opened the pull request, never in their name](sdlc.md#PullRequestsOnGitHubAmendment) | karim |  |
| warning | `artifact-not-built` | Not built yet: trame ship builds it | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | karim |  |
| warning | `shipment-awaits` | To ship: The program for a laptop is unknown | [A release](sdlc.md#Release) | karim |  |
| warning | `shipment-awaits` | To ship: The program for production is unknown | [A release](sdlc.md#Release) | karim |  |
| warning | `shipment-awaits` | To ship: Secrets stay out of the graph is unknown | [A release](sdlc.md#Release) | karim |  |
| warning | `shipment-awaits` | To ship: On a laptop is unknown | [A release](sdlc.md#Release) | karim |  |
| warning | `shipment-awaits` | To ship: On staging is unknown | [A release](sdlc.md#Release) | karim |  |
| warning | `shipment-awaits` | To ship: The pull requests' workflow is unknown | [The files that run it elsewhere](sdlc.md#RunnersWritten) | karim |  |
| warning | `artifact-not-built` | Not built yet: trame ship builds it | [The service](sdlc.md#TheService) | karim |  |
| warning | `adoption-awaited` | Adopts The commands, taken whole and The documents' choices, taken whole: its owner has not adopted it yet (trame evidence taken.TakenFromTheLibraries adopted --by karim) | [Taken from the libraries](taken.md#TakenFromTheLibraries) | karim |  |

### Owns

| Node | Kind | State |
|---|---|---|
| [The role that administers the service](access.md#AdministrationRoles) | Vocabulary |  |
| [Administrators](access.md#Administrators) | Audience |  |
| [Drivers](access.md#Drivers) | Audience |  |
| [People signed in](access.md#PeopleSignedIn) | Audience |  |
| [Roles](access.md#Roles) | Vocabulary |  |
| [Station managers](access.md#StationManagers) | Audience |  |
| [Support agents](access.md#SupportAgents) | Audience |  |
| [Cancel for a driver](api.md#CancelForADriver) | Entry point | **held** |
| [Cancel a reservation](api.md#CancelReservation) | Entry point | **held** |
| [Change one's password](api.md#ChangePassword) | Entry point | **held** |
| [Grant a role](api.md#GrantByAnAdministrator) | Entry point | **held** |
| [Lead time of a cancellation](api.md#LeadTime) | Function | **held** |
| [Read any reservation](api.md#ReadAnyReservation) | Entry point | **held** |
| [Read a reservation](api.md#ReadReservation) | Entry point | **held** |
| [Read a reservation at one's station](api.md#ReadStationReservation) | Entry point | **held** |
| [Sign in](api.md#SignIn) | Entry point | **held** |
| [Sign up](api.md#SignUp) | Entry point | **held** |
| [Key of a cancellation's refund](architecture.md#CancellationKey) | Decision |  |
| [Cancellation records](architecture.md#Cancellations) | Port |  |
| [Clock](architecture.md#Clock) | Port |  |
| [Effects follow the request](architecture.md#EffectsFollowTheRequest) | Architecture decision | **held** |
| [HTTP exposure](architecture.md#HttpExposure) | Port |  |
| [HTTP port of the API](architecture.md#HttpPort) | Decision |  |
| [Payment provider](architecture.md#Payment) | Port |  |
| [Payment log](architecture.md#PaymentLog) | Port |  |
| [A read writes nothing](architecture.md#ReadWithoutWrite) | Architecture rule | **held** |
| [Reservation reading](architecture.md#ReservationReading) | Port |  |
| [Reservations API](architecture.md#ReservationsApi) | Component |  |
| [Every call to a third party is verified](architecture.md#ThirdPartiesVerified) | Architecture rule | **held** |
| [Utilities do not touch the world](architecture.md#UtilitiesWithoutWorld) | Architecture rule | **held** |
| [How an amount is written](cancellation.md#AmountWords) | Message catalog |  |
| [Idempotent payment provider](cancellation.md#IdempotentProvider) | Assumption | **unknown** |
| [Immediate refund](cancellation.md#ImmediateRefund) | Service level objective | **unknown** |
| [Swiss francs](cancellation.md#SwissFrancs) | Quantity |  |
| [A day ahead, a full refund](consumer.md#FullRefundAhead) | Requirement | **held** |
| [Criteria of a full refund a day ahead](consumer.md#FullRefundAheadCriteria) | Acceptance criteria | **held** |
| [Notice for a full refund](consumer.md#FullRefundNotice) | Decision |  |
| [A support agent's limit](data.md#AgentLimit) | Entity | **held** |
| [Chargers](data.md#Chargers) | Vocabulary |  |
| [The refund of a cancelled reservation](data.md#KeptRefund) | Entity | **held** |
| [A reservation](data.md#KeptReservation) | Entity | **held** |
| [Statuses of a reservation](data.md#ReservationStatuses) | Vocabulary |  |
| [Who calls carries their limit](infra.md#AttributesOfOurPeople) | Technical choice | **held** |
| [Backup retention](infra.md#BackupRetention) | Decision |  |
| [The caller of each request, kept by Node](infra.md#CallerOfEachRequest) | Technical choice | **unknown** |
| [Cancellations as records](infra.md#CancellationRecords) | Function | **held** |
| [Status of a cancelled reservation](infra.md#CancelledStatus) | Decision |  |
| [Production database address](infra.md#DatabaseAddress) | Decision |  |
| [Production database name](infra.md#DatabaseName) | Decision |  |
| [Production database size](infra.md#DatabaseSize) | Decision |  |
| [Nothing to start with in production](infra.md#EmptyInProduction) | Technical choice | **unknown** |
| [Local SQLite database](infra.md#FileDatabase) | Implementation | **unknown** |
| [The first reservations outside production](infra.md#FirstReservationsOutsideProduction) | Technical choice | **held** |
| [Passwords hashed and tokens drawn by Node](infra.md#HashedByNode) | Technical choice | **held** |
| [Real payment provider](infra.md#HttpPayment) | Implementation | **unknown** |
| [Node's HTTP server](infra.md#HttpServerChoice) | Technical choice | **unknown** |
| [What the service keeps, as tables](infra.md#KeptAsTables) | Technical choice | **held** |
| [Local](infra.md#Local) | Environment |  |
| [A SQLite file on the developer's machine](infra.md#LocalDatabase) | Technical choice | **unknown** |
| [Local database file](infra.md#LocalDatabasePath) | Decision |  |
| [Node HTTP server](infra.md#NodeServer) | Implementation | **unknown** |
| [The service's sessions](infra.md#OurSessions) | Function | **held** |
| [Production Postgres database](infra.md#PostgresDatabase) | Implementation | **unknown** |
| [Production](infra.md#Production) | Environment |  |
| [Postgres in production](infra.md#ProductionDatabase) | Technical choice | **unknown** |
| [The provider's API in production](infra.md#ProviderApi) | Technical choice | **unknown** |
| [Payment provider address](infra.md#ProviderUrl) | Decision |  |
| [The system clock elsewhere](infra.md#RealClock) | Technical choice | **unknown** |
| [Reservations and cancellations as repositories over the records](infra.md#RecordRepositories) | Technical choice | **held** |
| [Reservations as records](infra.md#ReservationRecords) | Function | **held** |
| [End of a response](infra.md#ResponseEnding) | Decision |  |
| [The rules combine as deny-overrides, on relations kept here](infra.md#RulesOfTheService) | Technical choice | **held** |
| [The caller kept in memory in the scenarios](infra.md#ScenarioCaller) | Technical choice | **held** |
| [A stopped clock in the scenarios](infra.md#ScenarioClock) | Technical choice | **held** |
| [A SQLite database in memory for the scenarios](infra.md#ScenarioDatabase) | Technical choice | **held** |
| [How long a session lasts](infra.md#SessionLength) | Decision |  |
| [Sessions end by the machine's clock in production](infra.md#SessionsByTheMachine) | Technical choice | **unknown** |
| [Drivers sign in with an account the service keeps](infra.md#SignedInWithAccounts) | Technical choice | **held** |
| [Simulated payment provider](infra.md#SimulatedPayment) | Function | **held** |
| [A simulated payment provider outside production](infra.md#SimulatedProvider) | Technical choice | **held** |
| [References of the simulated provider](infra.md#SimulatedReference) | Decision |  |
| [Stopped clock](infra.md#StoppedClock) | Function | **held** |
| [System clock](infra.md#SystemClock) | Implementation | **unknown** |
| [Test](infra.md#Test) | Environment |  |
| [Test instant](infra.md#TestInstant) | Decision |  |
| [The problems the service will not leave](judgment.md#CodesWeRaise) | Decision |  |
| [How the service is judged](judgment.md#JudgedOurWay) | Technical choice | **held** |
| [Judged our way](judgment.md#OurJudgment) | Function | **held** |
| [The service's problems judged](judgment.md#OurJudgmentApplied) | Scenario | **held** |
| [Legal cap on cancellation fees](legal.md#FeeCap) | Decision | to decide |
| [The cap, decided](legal.md#FeeCapDecided) | Amendment | not in force |
| [Messages of access](messages.md#AccessMessages) | Message catalog |  |
| [Messages of the administration](messages.md#AdministrationMessages) | Message catalog |  |
| [Messages of the API](messages.md#ApiMessages) | Message catalog |  |
| [Language](messages.md#Language) | Decision |  |
| [Messages of the rules](messages.md#RuleMessages) | Message catalog |  |
| [Karim](people.md#Karim) | Actor |  |
| [The service's team](people.md#ServiceTeam) | Actor |  |
| [The service is administered through its API](principles.md#AdministeredThroughItsApi) | Architecture decision | **unknown** |
| [The service judges itself harder than the language](principles.md#JudgedHarder) | Architecture decision | **held** |
| [What the service keeps is kept in SQL](principles.md#KeptInSql) | Architecture decision | **unknown** |
| [Who calls is known before the body](principles.md#KnownBeforeTheBody) | Architecture decision | **unknown** |
| [A cancellation refunds once](principles.md#RefundOnce) | Architecture decision | **held** |
| [Refunds go through the provider, simulated outside production](principles.md#RefundsThroughTheProvider) | Architecture decision | **unknown** |
| [What a caller may do to a reservation is ruled before the body](principles.md#RuledBeforeTheBody) | Architecture decision | **held** |
| [The service's SDLC runs with std's tooling and commands](principles.md#SdlcWithStd) | Architecture decision | **unknown** |
| [Secrets stay out of the graph](principles.md#SecretsOutOfTheGraph) | Architecture decision | **unknown** |
| [A table starts with reservations only outside production](principles.md#SeededOutsideProduction) | Architecture decision | **unknown** |
| [The API is served by Node](principles.md#ServedByNode) | Architecture decision | **unknown** |
| [The time is a port](principles.md#TimeAsAPort) | Architecture decision | **unknown** |
| [Above their limit](rules.md#AboveTheirLimit) | Function | **held** |
| [The words of who calls](rules.md#CallerWords) | Decision |  |
| [An agent's limit, carried](rules.md#LimitOfAnAgent) | Function | **held** |
| [A manager of its station](rules.md#ManagerOfItsStation) | Function | **held** |
| [The words of the relations](rules.md#ModelWords) | Decision |  |
| [Not started yet](rules.md#NotStartedYet) | Function | **held** |
| [On an ultra charger](rules.md#OnAnUltraCharger) | Function | **held** |
| [The service's relations follow its model](rules.md#OurModel) | Function | **held** |
| [The service's model of relations](rules.md#ReservationsModel) | Decision |  |
| [Administered through the API](scenarios.md#AdministeredThroughTheApi) | Scenario | **held** |
| [What guards a reservation](scenarios.md#GuardedByRules) | Scenario | **held** |
| [Read a reservation](scenarios.md#ReadScenario) | Scenario | **held** |
| [A read never writes](scenarios.md#ReadsNeverWrite) | Scenario | **held** |
| [Cancelling twice refunds only once](scenarios.md#RepeatedCancellationScenario) | Scenario | **held** |
| [The scenarios' accounts](scenarios.md#ScenarioAccounts) | Decision |  |
| [An agent's limit, in the scenarios](scenarios.md#ScenarioLimit) | Decision |  |
| [The scenarios' relations](scenarios.md#ScenarioRelations) | Decision |  |
| [The root account of the scenarios](scenarios.md#ScenarioRoot) | Decision |  |
| [Who signs in, and what they may read](scenarios.md#SignedInDrivers) | Scenario | **held** |
| [The storage is prepared](scenarios.md#StoragePrepared) | Scenario | **held** |
| [Unknown reservation](scenarios.md#UnknownReservation) | Decision |  |
| [Who calls, identified](sdlc.md#CallersIdentified) | Obligation |  |
| [The code is verified](sdlc.md#CodeVerified) | Obligation |  |
| [Commands on this machine](sdlc.md#CommandsOnThisMachine) | Technical choice | **unknown** |
| [The decisions hold](sdlc.md#DecisionsApplied) | Obligation |  |
| [Every check is signed](sdlc.md#EveryCheck) | Obligation |  |
| [The service's first administrator](sdlc.md#FirstAdministrator) | Decision |  |
| [The requirements of the goal hold](sdlc.md#GoalServed) | Obligation |  |
| [Grant a role](sdlc.md#GrantRole) | Entry point | **held** |
| [How we merge](sdlc.md#HowWeMerge) | Decision |  |
| [Into the main branch](sdlc.md#IntoMain) | Shipment | **unknown** |
| [What the service keeps, migrated](sdlc.md#KeptMigrates) | Obligation |  |
| [The program for a laptop](sdlc.md#LocalProgram) | Artefact | **unknown** |
| [The way of this machine](sdlc.md#MachineMode) | Policy |  |
| [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided) | Architecture decision | **held** |
| [How a change merges](sdlc.md#MergeMode) | Policy |  |
| [On a laptop](sdlc.md#OnALaptop) | Check | **unknown** |
| [On staging](sdlc.md#OnStaging) | Check | **unknown** |
| [On this machine](sdlc.md#OnThisMachine) | Shipment | **unknown** |
| [The operators](sdlc.md#Operators) | Role |  |
| [Our pull requests](sdlc.md#OurPullRequests) | Function | **unknown** |
| [The service's root account](sdlc.md#OurRoot) | Function | **held** |
| [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging) | Technical choice | **held** |
| [The packages are safe](sdlc.md#PackagesSafe) | Obligation |  |
| [Prepare the root account](sdlc.md#PrepareRoot) | Entry point | **held** |
| [Prepare the storage](sdlc.md#PrepareStorage) | Entry point | **held** |
| [The program for production](sdlc.md#ProductionProgram) | Artefact | **unknown** |
| [What people decided, published](sdlc.md#PublishedBeforeMerging) | Obligation |  |
| [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | Decision |  |
| [Pull requests opened by the library](sdlc.md#PullRequestsOpened) | Technical choice | **unknown** |
| [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | Artefact | **unknown** |
| [Relate](sdlc.md#Relate) | Entry point | **held** |
| [A release](sdlc.md#Release) | Shipment | **unknown** |
| [The way of a release](sdlc.md#ReleaseMode) | Policy |  |
| [The service's SDLC](sdlc.md#ReservationsSdlc) | Component |  |
| [The root account, in the scenarios](sdlc.md#RootInTheScenarios) | Technical choice | **held** |
| [The root account, where the service is deployed](sdlc.md#RootOfTheService) | Technical choice | **held** |
| [The rules hold](sdlc.md#RulesHeld) | Obligation |  |
| [The files that run it elsewhere](sdlc.md#RunnersWritten) | Shipment | **unknown** |
| [Secrets where the service is deployed](sdlc.md#SecretsWhereItRuns) | Technical choice | **unknown** |
| [Set an agent's limit](sdlc.md#SetLimit) | Entry point | **held** |
| [The service](sdlc.md#TheService) | Artefact | **unknown** |
| [API of the payment provider](standards.md#PaymentProviderApi) | Standard |  |
| [Paths of entry points](standards.md#RouteSyntax) | Standard |  |
| [Ultra period requested by support](support.md#SupportUltraPeriod) | Amendment | in force |
| [Browser](taken.md#Browser) | Environment |  |
| [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken) | Technical choice | **unknown** |
| [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken) | Technical choice | **held** |
| [Taken from the libraries](taken.md#TakenFromTheLibraries) | Architecture decision | **unknown** |

<a id="lea"></a>

## lea

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `amendment-awaits-approval` | Awaits the approval of lea, who answers for “Free cancellation period” | [Ultra period requested by support](support.md#SupportUltraPeriod) | lea |  |

### Owns

| Node | Kind | State |
|---|---|---|
| [End of free cancellation](api.md#FreeCancellationEnd) | Function | **held** |
| [Cancel without stress](cancellation.md#CancelWithoutStress) | Goal |  |
| [Free cancellation period](cancellation.md#FreeCancellationPeriod) | Decision |  |
| [Late cancellation fee](cancellation.md#LateFee) | Decision |  |
| [Refund on cancellation](cancellation.md#Refund) | Requirement | **held** |
| [Refund criteria](cancellation.md#RefundCriteria) | Acceptance criteria | **held** |
| [Launch of the ultra chargers](committee.md#UltraLaunch) | Amendment | not in force |
| [Period for ultra chargers](committee.md#UltraPeriod) | Amendment | in force |
| [Approval of the ultra period](committee.md#UltraPeriodApproval) | Approval |  |
| [What the scenario of the judgment checks](judgment.md#JudgmentChecks) | Message catalog |  |
| [Checks of who calls](messages.md#AccessChecks) | Message catalog |  |
| [Checks of the administration](messages.md#AdministrationChecks) | Message catalog |  |
| [Checks of the rules](messages.md#RuleChecks) | Message catalog |  |
| [Checks of the scenarios](messages.md#ScenarioChecks) | Message catalog |  |
| [Léa](people.md#Lea) | Actor |  |
| [Every reservation is refunded according to the rule](scenarios.md#ComplianceScenario) | Scenario | **held** |

<a id="trame"></a>

## trame

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `check-unanswered` | Its language, hcl, leaves unanswered what every body owes: gives, text-as-code, branches | [Production Postgres database](infra.md#PostgresDatabase) | trame |  |
| warning | `shipment-awaits` | To ship: Each caller is kept to their own records is unknown | [A release](sdlc.md#Release) | trame |  |
| warning | `shipment-awaits` | To ship: A command that keeps running asks the machine through ports is unknown | [A release](sdlc.md#Release) | trame |  |

## unassigned

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `branch-untested` | 1 branch the scenarios do not run each way: play the case that takes the way left: !r (src/code/cancel-reservation.ts:6, never the way at line 6) | [Cancel for a driver](api.md#CancelForADriver) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios do not run each way: play the case that takes the way left: !r (src/code/cancel-reservation.ts:6, never the way at line 6) | [Cancel a reservation](api.md#CancelReservation) | to be assigned |  |
| warning | `branch-untested` | 2 branches the scenarios do not run each way: play the case that takes the way left: request.body (src/api.ts:207, never the way at line 207), values.isText(person) && values.isText(password) && values.isText(next) (src/api.ts:209, never the way not written) | [Change one's password](api.md#ChangePassword) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios do not run each way: play the case that takes the way left: request.body (src/api.ts:181, never the way at line 181) | [Grant a role](api.md#GrantByAnAdministrator) | to be assigned |  |
| warning | `branch-untested` | 2 branches the scenarios do not run each way: play the case that takes the way left: request.body (src/api.ts:122, never the way at line 122), values.isText(person) && values.isText(password) (src/api.ts:123, never the way at line 123) | [Sign in](api.md#SignIn) | to be assigned |  |
| warning | `branch-untested` | 2 branches the scenarios do not run each way: play the case that takes the way left: request.body (src/api.ts:104, never the way at line 104), !values.isText(person) \|\| !values.isText(password) (src/api.ts:105, never the way at line 105) | [Sign up](api.md#SignUp) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios do not run each way: play the case that takes the way left: !references.has(key) (src/infra.ts:214, never the way not written) | [Simulated payment provider](infra.md#SimulatedPayment) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios do not run each way: play the case that takes the way left: caller.person === undefined (src/rules.ts:123, never the way at line 123) | [An agent's limit, carried](rules.md#LimitOfAnAgent) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios do not run each way: play the case that takes the way left: caller.person !== undefined (src/rules.ts:76, never the way not written) | [A manager of its station](rules.md#ManagerOfItsStation) | to be assigned |  |
| warning | `branch-untested` | 1 branch the scenarios do not run each way: play the case that takes the way left: !!r (src/rules.ts:90, never the way not written) | [Not started yet](rules.md#NotStartedYet) | to be assigned |  |
| warning | `branch-untested` | 2 branches the scenarios do not run each way: play the case that takes the way left: (request as CommandRequest).body?.arguments (src/sdlc.ts:227, never the way at line 227), !person \|\| !role \|\| !roles.some((word) => word === role) (src/sdlc.ts:228, never the way at line 228) | [Grant a role](sdlc.md#GrantRole) | to be assigned |  |
| warning | `branch-untested` | 2 branches the scenarios do not run each way: play the case that takes the way left: (request as CommandRequest).body?.arguments (src/sdlc.ts:254, never the way at line 254), !object \|\| !relation \|\| !user (src/sdlc.ts:255, never the way at line 255) | [Relate](sdlc.md#Relate) | to be assigned |  |
| warning | `branch-untested` | 3 branches the scenarios do not run each way: play the case that takes the way left: (request as CommandRequest).body?.arguments (src/sdlc.ts:168, never the way at line 168), !values.isText(person) \|\| !Number.isFinite(most) (src/sdlc.ts:170, never the way at line 170), kept (src/sdlc.ts:172, never the way at line 172) | [Set an agent's limit](sdlc.md#SetLimit) | to be assigned |  |
