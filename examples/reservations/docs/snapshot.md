# Snapshot

*The exact state expected on 30 October 2026, without history: the values in force, without the amendments that produced them.*

## Reservations · Access

### The role that administers the service

Vocabulary · `AdministrationRoles`

- Owner: karim
- Words: { admin: Administers the service: grants its roles through its API }
- Serves: Cancel without stress

### Roles

Vocabulary · `Roles`

- Owner: karim
- Words: { support: Helps a driver who calls: reads any reservation }
- Serves: Cancel without stress

### Administrators

Audience · `Administrators`

- Owner: karim
- Carries: person
- Admits: admin
- Serves: Cancel without stress

### Drivers

Audience · `Drivers`

- Owner: karim
- Carries: person
- Serves: Cancel without stress

### People signed in

Audience · `PeopleSignedIn`

- Owner: karim
- Carries: person
- Serves: Cancel without stress

### Station managers

Audience · `StationManagers`

- Owner: karim
- Carries: person
- Reaches every owner's records: true
- Serves: Cancel without stress

### Support agents

Audience · `SupportAgents`

- Owner: karim
- Carries: person
- Reaches every owner's records: true
- Admits: support
- Serves: Cancel without stress

## Reservations · API

### End of free cancellation

Function · `FreeCancellationEnd` · **held**

- Owner: lea
- Parameters: { freePeriod: cancellation.FreeCancellationPeriod, time: std/measures.Time }
- Must stay synchronous: true
- Serves: Refund on cancellation
- Depends on: Free cancellation period

### Lead time of a cancellation

Function · `LeadTime` · **held**

- Owner: karim
- Parameters: { clock: architecture.Clock, time: std/measures.Time }
- Depends on: Clock

### Cancel for a driver

Entry point · `CancelForADriver` · **held**

- Owner: karim
- Trigger: { type: http, method: POST, path: /support/reservations/:id/cancellation }
- Guards: { effect: permit, rule: rules.NotStartedYet }, { effect: deny, rule: rules.OnAnUltraCharger }, { effect: deny, rule: rules.AboveTheirLimit }
- Parameters: { reservations: architecture.ReservationReading, cancellations: architecture.Cancellations, payment: architecture.Payment, leadTime: api.LeadTime, refund: (rule), key: architecture.CancellationKey, clock: architecture.Clock, http: std/web.Http, messages: messages.ApiMessages }
- Serves: Refund on cancellation
- Part of: Reservations API
- For: Support agents
- Depends on: Reservation reading, Cancellation records, Payment provider, Lead time of a cancellation, Refund on cancellation, Key of a cancellation's refund, Clock, Messages of the API, Not started yet, On an ultra charger, Above their limit

### Cancel a reservation

Entry point · `CancelReservation` · **held**

- Owner: karim
- Trigger: { type: http, method: POST, path: /reservations/:id/cancellation }
- Parameters: { reservations: architecture.ReservationReading, cancellations: architecture.Cancellations, payment: architecture.Payment, leadTime: api.LeadTime, refund: (rule), key: architecture.CancellationKey, clock: architecture.Clock, http: std/web.Http, messages: messages.ApiMessages }
- Serves: Refund on cancellation
- Part of: Reservations API
- For: Drivers
- Depends on: Reservation reading, Cancellation records, Payment provider, Lead time of a cancellation, Refund on cancellation, Key of a cancellation's refund, Clock, Messages of the API

### Change one's password

Entry point · `ChangePassword` · **held**

- Owner: karim
- Trigger: { type: http, method: POST, path: /accounts/password }
- Parameters: { accounts: access/accounts.Accounts, values: std/algebra.ValueTypes, http: std/web.Http, messages: messages.AdministrationMessages }
- Serves: Cancel without stress
- Part of: Reservations API
- For: People signed in
- Depends on: Messages of the administration

### Grant a role

Entry point · `GrantByAnAdministrator` · **held**

- Owner: karim
- Trigger: { type: http, method: POST, path: /roles }
- Parameters: { accounts: access/accounts.Accounts, roles: access.Roles, values: std/algebra.ValueTypes, http: std/web.Http, messages: messages.AccessMessages }
- Serves: Cancel without stress
- Part of: Reservations API
- For: Administrators
- Depends on: Roles, Messages of access

### Read any reservation

Entry point · `ReadAnyReservation` · **held**

- Owner: karim
- Trigger: { type: http, method: GET, path: /support/reservations/:id }
- Parameters: { reservations: architecture.ReservationReading, freeCancellationEnd: api.FreeCancellationEnd, http: std/web.Http, messages: messages.ApiMessages }
- Serves: Cancel without stress
- Part of: Reservations API
- For: Support agents
- Depends on: Reservation reading, End of free cancellation, Messages of the API

### Read a reservation

Entry point · `ReadReservation` · **held**

- Owner: karim
- Trigger: { type: http, method: GET, path: /reservations/:id }
- Parameters: { reservations: architecture.ReservationReading, freeCancellationEnd: api.FreeCancellationEnd, http: std/web.Http, messages: messages.ApiMessages }
- Serves: Cancel without stress
- Part of: Reservations API
- For: Drivers
- Depends on: Reservation reading, End of free cancellation, Messages of the API

### Read a reservation at one's station

Entry point · `ReadStationReservation` · **held**

- Owner: karim
- Trigger: { type: http, method: GET, path: /stations/reservations/:id }
- Guards: { effect: permit, rule: rules.ManagerOfItsStation }
- Parameters: { reservations: architecture.ReservationReading, freeCancellationEnd: api.FreeCancellationEnd, http: std/web.Http, messages: messages.ApiMessages }
- Serves: Cancel without stress
- Part of: Reservations API
- For: Station managers
- Depends on: Reservation reading, End of free cancellation, Messages of the API, A manager of its station

### Sign in

Entry point · `SignIn` · **held**

- Owner: karim
- Trigger: { type: http, method: POST, path: /sessions }
- Parameters: { accounts: access/accounts.Accounts, values: std/algebra.ValueTypes, http: std/web.Http, messages: messages.AccessMessages }
- Serves: Cancel without stress
- Part of: Reservations API
- Depends on: Messages of access

### Sign up

Entry point · `SignUp` · **held**

- Owner: karim
- Trigger: { type: http, method: POST, path: /accounts }
- Parameters: { accounts: access/accounts.Accounts, values: std/algebra.ValueTypes, http: std/web.Http, messages: messages.AccessMessages }
- Serves: Cancel without stress
- Part of: Reservations API
- Depends on: Messages of access

## Reservations · Architecture

### Key of a cancellation's refund

Decision · `CancellationKey`

- Decided by: karim
- Value: cancellation-

### HTTP port of the API

Decision · `HttpPort`

- Decided by: karim
- Value: 4180

### Effects follow the request

Architecture decision · `EffectsFollowTheRequest` · **held**

- Decided by: karim
- Context: A driver who reads a reservation must never pay for it, and a refund must never be sent untested.
- Consequences: Three rules judge the effects of every entry point and function at each build.
- Serves: Cancel without stress
- Applied by: A read writes nothing, Utilities do not touch the world, Every call to a third party is verified

### Reservations API

Component · `ReservationsApi`

- Owner: karim
- Language: typescript
- Startup: { exposure: architecture.HttpExposure, admission: access/admission.CallerAdmission }
- Depends on: HTTP exposure

### Cancellation records

Port · `Cancellations`

- Owner: karim
- Declared effects: { refundFor: read, asynchronous, record: write, asynchronous }

### Clock

Port · `Clock`

- Owner: karim
- Declared effects: time

### HTTP exposure

Port · `HttpExposure`

- Owner: karim
- Declared effects: network, asynchronous

### Payment provider

Port · `Payment`

- Owner: karim
- Declared effects: network, third-party, asynchronous, read

### Payment log

Port · `PaymentLog`

- Owner: karim
- Declared effects: 

### Reservation reading

Port · `ReservationReading`

- Owner: karim
- Declared effects: read, asynchronous

### A read writes nothing

Architecture rule · `ReadWithoutWrite` · **held**

- Owner: karim

### Every call to a third party is verified

Architecture rule · `ThirdPartiesVerified` · **held**

- Owner: karim

### Utilities do not touch the world

Architecture rule · `UtilitiesWithoutWorld` · **held**

- Owner: karim

## Reservations · Cancellation

### Cancel without stress

Goal · `CancelWithoutStress`

- Owner: lea

### Refund on cancellation

Requirement · `Refund` · **held**

- Owner: lea
- Parameters: { period: cancellation.FreeCancellationPeriod, fee: cancellation.LateFee }
- Refines: Cancel without stress
- Assumes: Idempotent payment provider
- Depends on: Free cancellation period, Late cancellation fee

### Immediate refund

Service level objective · `ImmediateRefund` · **unknown**

- Owner: karim
- Measured signal: refunds.initiated.latency
- Percentile: 99
- Threshold: 2 s
- Window: 1 h
- Constrains: Refund on cancellation

### Free cancellation period

Decision · `FreeCancellationPeriod`

- Decided by: lea
- Value: { fast: 5 min, normal: 10 min, ultra: 15 min }
- Review planned: March 2027
- Allowed range: from 5 min to 20 min
- Rejected: 30 min, blocks the chargers at peak hours

### Late cancellation fee

Decision · `LateFee`

- Decided by: lea
- Value: 50%
- Rejected: 100%, perceived as punitive
- Capped by: Legal cap on cancellation fees

### Idempotent payment provider

Assumption · `IdempotentProvider` · **unknown**

- Owner: karim
- Check before: 1 December 2026

### Refund criteria

Acceptance criteria · `RefundCriteria` · **held**

- Owner: lea
- Accepts: Refund on cancellation
- Depends on: Free cancellation period

### How an amount is written

Message catalog · `AmountWords`

- Owner: karim
- Written in: Language

### Swiss francs

Quantity · `SwissFrancs`

- Owner: karim
- Source: ISO 4217, Codes for the representation of currencies: CHF
- Address: https://www.iso.org/iso-4217-currency-codes.html
- Units: { chf: 1 }
- Written with: How an amount is written

## Reservations · Consumer law

### A day ahead, a full refund

Requirement · `FullRefundAhead` · **held**

- Owner: karim
- Parameters: { notice: consumer.FullRefundNotice }
- The cases the rule it constrains is played on, each one its arguments: { charger: normal, price: 20 }, 86400, { charger: fast, price: 35 }, 108000, { charger: normal, price: 20 }, 3600
- Refines: Cancel without stress
- Constrains: Refund on cancellation
- Depends on: Notice for a full refund

### Notice for a full refund

Decision · `FullRefundNotice`

- Decided by: karim
- Value: 24 h
- Rejected: 48 h, longer than any charging slot is booked ahead

### Criteria of a full refund a day ahead

Acceptance criteria · `FullRefundAheadCriteria` · **held**

- Owner: karim
- Accepts: A day ahead, a full refund

## Reservations · Data

### Chargers

Vocabulary · `Chargers`

- Owner: karim
- Words: { fast: A fast charger, normal: A normal charger, ultra: An ultra-fast charger }
- Serves: Cancel without stress

### Statuses of a reservation

Vocabulary · `ReservationStatuses`

- Owner: karim
- Words: { active: Reserved, and not cancelled, cancelled: Cancelled, its refund recorded }
- Serves: Cancel without stress

### A support agent's limit

Entity · `AgentLimit` · **held**

- Owner: karim
- Fields: { person: { type: text }, most: { type: number, quantity: cancellation.SwissFrancs } }
- Key: person
- Kept as: agent_limits
- Serves: Cancel without stress
- Depends on: Swiss francs

### The refund of a cancelled reservation

Entity · `KeptRefund` · **held**

- Owner: karim
- Fields: { reservation: { type: reference, entity: data.KeptReservation }, amount: { type: number, quantity: cancellation.SwissFrancs }, reference: { type: text }, at: { type: optional, of: { type: text } }, driver: { type: text } }
- Key: reservation
- Kept as: refunds
- Changes decided: { defaults: { driver: unknown } }
- Owned by: { person: driver }
- Serves: Cancel without stress
- Depends on: A reservation, Swiss francs

### A reservation

Entity · `KeptReservation` · **held**

- Owner: karim
- Fields: { id: { type: text }, charger: { type: word, vocabulary: data.Chargers }, price: { type: number, quantity: cancellation.SwissFrancs }, start: { type: text }, status: { type: word, vocabulary: data.ReservationStatuses }, driver: { type: text } }
- Key: id
- Kept as: reservations
- Changes decided: { defaults: { driver: unknown } }
- Starts with: { id: R1, charger: normal, price: 20, start: 2026-10-20T12:00:00.000Z, status: active, driver: alice }, { id: R2, charger: fast, price: 30, start: 2026-10-20T10:04:00.000Z, status: active, driver: bob }, { id: R3, charger: ultra, price: 40, start: 2026-10-20T11:00:00.000Z, status: active, driver: alice }
- Owned by: { person: driver }
- Serves: Cancel without stress
- Depends on: Chargers, Swiss francs, Statuses of a reservation

## Reservations · Infrastructure

### Backup retention

Decision · `BackupRetention`

- Decided by: karim
- Value: 7
- Allowed range: from 7 to 35

### Status of a cancelled reservation

Decision · `CancelledStatus`

- Decided by: karim
- Value: cancelled

### Production database address

Decision · `DatabaseAddress`

- Decided by: karim
- Value: postgres://%s.internal:5432/%s

### Production database name

Decision · `DatabaseName`

- Decided by: karim
- Value: reservations

### Production database size

Decision · `DatabaseSize`

- Decided by: karim
- Value: { cpu: 2, memory_gb: 4 }

### Local database file

Decision · `LocalDatabasePath`

- Decided by: karim
- Value: .data/reservations.db

### Payment provider address

Decision · `ProviderUrl`

- Decided by: karim
- Value: https://payments.example.com/v1

### End of a response

Decision · `ResponseEnding`

- Decided by: karim
- Value: 

### How long a session lasts

Decision · `SessionLength`

- Decided by: karim
- Value: 8 h
- Rejected: A week, a token stolen from a shared laptop would open a driver's reservations for days

### References of the simulated provider

Decision · `SimulatedReference`

- Decided by: karim
- Value: simulated-

### Test instant

Decision · `TestInstant`

- Decided by: karim
- Value: 2026-10-20T10:00:00.000Z

### Cancellations as records

Function · `CancellationRecords` · **held**

- Owner: karim
- Parameters: { records: data/records.Records, reservations: data.KeptReservation, refunds: data.KeptRefund, cancelled: infra.CancelledStatus }
- Implements: Cancellation records
- Depends on: A reservation, The refund of a cancelled reservation, Status of a cancelled reservation

### The service's sessions

Function · `OurSessions` · **held**

- Owner: karim
- Parameters: { lasts: infra.SessionLength }
- Depends on: How long a session lasts

### Reservations as records

Function · `ReservationRecords` · **held**

- Owner: karim
- Parameters: { records: data/records.Records, reservations: data.KeptReservation }
- Implements: Reservation reading
- Depends on: A reservation

### Simulated payment provider

Function · `SimulatedPayment` · **held**

- Owner: karim
- Parameters: { prefix: infra.SimulatedReference }
- Implements: Payment provider, Payment log
- Depends on: References of the simulated provider

### Stopped clock

Function · `StoppedClock` · **held**

- Owner: karim
- Parameters: { instant: infra.TestInstant }
- Implements: Clock
- Depends on: Test instant

### Local SQLite database

Implementation · `FileDatabase` · **unknown**

- Owner: karim
- Parameters: { path: infra.LocalDatabasePath, sqlite: data/sql.Sqlite }
- Depends on: Local database file

### Real payment provider

Implementation · `HttpPayment` · **unknown**

- Owner: karim
- Parameters: { url: infra.ProviderUrl, api: standards.PaymentProviderApi, http: std/web.Http, mediaTypes: std/web.MediaTypes, uri: std/web.Uri, messages: messages.ApiMessages }
- Implements: Payment provider
- Depends on: Payment provider address, API of the payment provider, Messages of the API

### Node HTTP server

Implementation · `NodeServer` · **unknown**

- Owner: karim
- Parameters: { port: architecture.HttpPort, http: std/web.Http, mediaTypes: std/web.MediaTypes, uri: std/web.Uri, routes: standards.RouteSyntax, ending: infra.ResponseEnding, messages: messages.ApiMessages, values: std/algebra.ValueTypes }
- Implements: HTTP exposure
- Depends on: HTTP port of the API, Paths of entry points, End of a response, Messages of the API

### Production Postgres database

Implementation · `PostgresDatabase` · **unknown**

- Owner: karim
- Parameters: { messages: messages.ApiMessages }
- Variables: { name: infra.DatabaseName, size: infra.DatabaseSize, backup_retention_days: infra.BackupRetention, address: infra.DatabaseAddress }
- Depends on: Messages of the API, Production database name, Production database size, Backup retention, Production database address

### System clock

Implementation · `SystemClock` · **unknown**

- Owner: karim
- Implements: Clock

### Who calls carries their limit

Technical choice · `AttributesOfOurPeople` · **held**

- Decided by: karim
- Chooses: An agent's limit, carried
- In: Test, Local, Production

### The caller of each request, kept by Node

Technical choice · `CallerOfEachRequest` · **unknown**

- Decided by: karim
- Context: Two requests answered at once each keep their own caller, down to the records.
- In: Local, Production

### Nothing to start with in production

Technical choice · `EmptyInProduction` · **unknown**

- Decided by: karim
- Context: In production, the reservations are the drivers': a table starts empty.
- In: Production

### The first reservations outside production

Technical choice · `FirstReservationsOutsideProduction` · **held**

- Decided by: karim
- Context: A scenario and a developer need reservations to read and cancel, and the service makes none: a table starts with the ones its entity declares.
- In: Test, Local

### Passwords hashed and tokens drawn by Node

Technical choice · `HashedByNode` · **held**

- Decided by: karim
- Context: A double of the hashing would agree with the scenarios whatever Node does.
- In: Test, Local, Production

### Node's HTTP server

Technical choice · `HttpServerChoice` · **unknown**

- Decided by: karim
- Context: The API is a handful of routes: Node's server is enough, and the scenarios call it as clients would.
- Rejected: A web framework, a dependency for routing that the route syntax already declares
- Chooses: Node HTTP server
- In: Test, Local, Production

### What the service keeps, as tables

Technical choice · `KeptAsTables` · **held**

- Decided by: karim
- Context: A reservation is a row, and refunds are many: a database of SQL keeps them, and finds one by its key.
- Consequences: No statement is written by hand: the dialect writes them from the entities, and a change of an entity is a migration its owner decides in the graph.
- Rejected: A document per reservation, a reservation is found by its key among many, and two writes are kept together
- In: Test, Local, Production

### A SQLite file on the developer's machine

Technical choice · `LocalDatabase` · **unknown**

- Decided by: karim
- Context: A developer runs the service without installing a database server; the reservations survive a restart.
- Rejected: Postgres in a container, one more thing to install and start for a prototype
- Chooses: Local SQLite database
- In: Local

### Postgres in production

Technical choice · `ProductionDatabase` · **unknown**

- Decided by: karim
- Context: Several instances of the service write at once, and the provider keeps the backups.
- Consequences: Provisioned by Terraform with the graph's values; its statements come from PostgreSQL's dialect, which cannot be mixed with SQLite's. The prototype ships no Postgres driver yet.
- Rejected: SQLite in production, one writer at a time, and the backups would be ours
- Chooses: Production Postgres database
- In: Production

### The provider's API in production

Technical choice · `ProviderApi` · **unknown**

- Decided by: karim
- Context: Refunds go through the payment provider, over HTTPS, with an idempotency key.
- Chooses: Real payment provider
- In: Production

### The system clock elsewhere

Technical choice · `RealClock` · **unknown**

- Decided by: karim
- Context: Outside the scenarios, the fee is computed at the real instant.
- Chooses: System clock
- In: Local, Production

### Reservations and cancellations as repositories over the records

Technical choice · `RecordRepositories` · **held**

- Decided by: karim
- Context: Reading a reservation and cancelling one ask for the domain's records, never for SQL: the repositories ask the records of the entities, whichever database keeps them.
- Consequences: The repositories hold no driver and write no SQL: they name the entities, and the records find, insert and update them. Changing the database changes its choice (the driver and the dialect together), not them.
- Rejected: Statements in the entry points, the cancellation would know the tables and the dialect
- Chooses: Reservations as records, Cancellations as records
- In: Test, Local, Production

### The rules combine as deny-overrides, on relations kept here

Technical choice · `RulesOfTheService` · **held**

- Decided by: karim
- Context: Support may cancel a reservation not started, unless it is on an ultra charger: a rule that forbids must win over one that allows, whatever their order.
- Rejected: Permit overrides, an exception that forbids would be lost as soon as any rule allows; First applicable, the order of the guards would decide, and a guard added first would undo the others; A server of OpenFGA, a service to run for a handful of stations, whose links fit in the service's database
- Chooses: The service's relations follow its model
- In: Test, Local, Production

### The caller kept in memory in the scenarios

Technical choice · `ScenarioCaller` · **held**

- Decided by: karim
- Context: A scenario runs one request at a time: the caller is kept in memory.
- In: Test

### A stopped clock in the scenarios

Technical choice · `ScenarioClock` · **held**

- Decided by: karim
- Context: The cancellation fee depends on the time left before the start: a scenario needs the same instant every time.
- Chooses: Stopped clock
- In: Test

### A SQLite database in memory for the scenarios

Technical choice · `ScenarioDatabase` · **held**

- Decided by: karim
- Context: Every scenario starts from the initial reservations and leaves nothing behind.
- Rejected: A shared file, a scenario would see what the previous one wrote
- In: Test

### Sessions end by the machine's clock in production

Technical choice · `SessionsByTheMachine` · **unknown**

- Decided by: karim
- Context: A session ends at an instant: the machine's clock says when.
- In: Production

### Drivers sign in with an account the service keeps

Technical choice · `SignedInWithAccounts` · **held**

- Decided by: karim
- Context: A driver reads and cancels their own reservations: the service must know who calls, and has no provider of identities to trust yet.
- Consequences: A driver signs up with a password, signs in, and gives the token of their session with each request; support's agents hold a role the operators grant.
- Rejected: A provider (OpenID Connect), none chosen yet for a prototype: libs/access offers it, a choice away
- Chooses: The service's sessions
- In: Test, Local, Production

### A simulated payment provider outside production

Technical choice · `SimulatedProvider` · **held**

- Decided by: karim
- Context: Refunds must be tried without money moving, and a scenario reads the calls that were made.
- Rejected: The provider's sandbox, a network call in every scenario, and an account to keep
- Chooses: Simulated payment provider
- In: Test, Local

### Local

Environment · `Local`

- Owner: karim

### Production

Environment · `Production`

- Owner: karim

### Test

Environment · `Test`

- Owner: karim
- The build evaluates here: true

## Reservations · Judgment

### The problems the service will not leave

Decision · `CodesWeRaise`

- Decided by: karim
- Value: { codes: owner-missing, requirement-without-criteria, adr-not-applied }
- Rejected: Every warning an error, a check awaited, a review awaited, an assumption to check are work in progress, not mistakes: the service would never ship; As the language says, a requirement without criteria would ship as a wish

### Judged our way

Function · `OurJudgment` · **held**

- Owner: karim
- Parameters: { raising: judgment/hardening.Raising, raised: judgment.CodesWeRaise }
- Serves: Cancel without stress
- Depends on: The problems the service will not leave

### What the scenario of the judgment checks

Message catalog · `JudgmentChecks`

- Owner: lea
- Written in: Language

### How the service is judged

Technical choice · `JudgedOurWay` · **held**

- Decided by: karim
- Context: The build of the service evaluates in Test: its way of judging applies there, to the whole graph.
- Chooses: Judged our way
- In: Test

### The service's problems judged

Scenario · `OurJudgmentApplied` · **held**

- Owner: karim
- Parameters: { judge: judgment/hardening.Hardening, checks: judgment.JudgmentChecks }
- Verifies: Judged our way
- In: Test
- Depends on: What the scenario of the judgment checks

## Legal

### Legal cap on cancellation fees

Decision · `FeeCap`

- Decided by: karim
- Value: **to be decided**

## Reservations · Messages

### Language

Decision · `Language`

- Decided by: karim
- Value: { tag: en-GB }

### Checks of who calls

Message catalog · `AccessChecks`

- Owner: lea
- Written in: Language

### Messages of access

Message catalog · `AccessMessages`

- Owner: karim
- Written in: Language

### Checks of the administration

Message catalog · `AdministrationChecks`

- Owner: lea
- Written in: Language

### Messages of the administration

Message catalog · `AdministrationMessages`

- Owner: karim
- Written in: Language

### Messages of the API

Message catalog · `ApiMessages`

- Owner: karim
- Written in: Language

### Checks of what is refused

Message catalog · `RefusalChecks`

- Owner: lea
- Written in: Language

### Checks of the rules

Message catalog · `RuleChecks`

- Owner: lea
- Written in: Language

### Messages of the rules

Message catalog · `RuleMessages`

- Owner: karim
- Written in: Language

### Checks of the scenarios

Message catalog · `ScenarioChecks`

- Owner: lea
- Written in: Language

## Reservations · People

### Karim

Actor · `Karim`

- Owner: karim
- Handle: karim
- What it is: person
- Serves: Cancel without stress

### Léa

Actor · `Lea`

- Owner: lea
- Handle: lea
- What it is: person
- Serves: Cancel without stress

### The service's team

Actor · `ServiceTeam`

- Owner: karim
- Handle: reservations
- What it is: team
- Members: Karim, Léa
- Serves: Cancel without stress

## Reservations · Principles

### The service is administered through its API

Architecture decision · `AdministeredThroughItsApi` · **unknown**

- Decided by: karim
- Context: Granting a role took an operator at the machine, and support's agents could cancel any reservation not started, whatever it cost.
- Consequences: The deployment makes the root account from a secret it is given; administrators grant roles through the API; each agent carries the limit the operators set, which the rule AboveTheirLimit compares with the reservation's price.
- Rejected: A console of the service's own, a second way in, which nothing in the graph would guard; A role per limit, a rule could not compare a price with a role
- Serves: Cancel without stress
- Applied by: The root account, where the service is deployed, Secrets where the service is deployed, The root account, in the scenarios, Who calls carries their limit

### The service judges itself harder than the language

Architecture decision · `JudgedHarder` · **held**

- Decided by: karim
- Context: Some warnings of the language are, for this service, what a reviewer would refuse: a decision nobody can check against its cap, an audience nobody identifies.
- Rejected: Every warning an error, the service keeps points to watch that are not faults (an assumption to check by a date)
- Serves: Cancel without stress
- Applied by: How the service is judged

### What the service keeps is kept in SQL

Architecture decision · `KeptInSql` · **unknown**

- Decided by: karim
- Context: A reservation is a row, refunds are many, and several instances of the service write at once in production: a database of SQL keeps them, and finds one by its key.
- Consequences: Changing the database of an environment is changing its choice; the entities, their migrations and the code that asks for records stay as they are.
- Rejected: Files of JSON, two instances writing at once would lose a refund; An ORM's models, a second description of what the entities already describe
- Serves: Cancel without stress
- Applied by: What the service keeps, as tables, Reservations and cancellations as repositories over the records, A SQLite database in memory for the scenarios, A SQLite file on the developer's machine, Postgres in production

### Who calls is known before the body

Architecture decision · `KnownBeforeTheBody` · **unknown**

- Decided by: karim
- Context: Reading and cancelling a reservation were for drivers, each the driver of their own: a promise nothing kept, as whoever reached the service read any reservation.
- Consequences: The service depends on libs/access's admission: 401 without a session, 403 without the role an audience admits, each driver's records only; signing up and signing in are for anyone, granting a role is the operators'.
- Rejected: Each body checks the driver, a body that forgets shows another's reservation; A provider of identities, none to trust yet: the choice changes, not the code
- Serves: Cancel without stress
- Applied by: Drivers sign in with an account the service keeps, Passwords hashed and tokens drawn by Node, The caller of each request, kept by Node, The caller kept in memory in the scenarios, Sessions end by the machine's clock in production

### A cancellation refunds once

Architecture decision · `RefundOnce` · **held**

- Decided by: karim
- Context: A driver's phone repeats a request when the network drops; the provider must not refund twice.
- Consequences: The refund is recorded with the cancellation, in one transaction; a repeated request finds it and returns it without calling the provider.
- Rejected: Locking the reservation while refunding, the lock is lost with the connection, and the provider is outside the transaction
- Serves: Cancel without stress
- Applied by: Cancel a reservation, Key of a cancellation's refund, Cancelling twice refunds only once

### Refunds go through the provider, simulated outside production

Architecture decision · `RefundsThroughTheProvider` · **unknown**

- Decided by: karim
- Context: Refunds must be tried, in the scenarios and on a developer's machine, without money moving.
- Consequences: The simulated provider keeps the calls it received: a scenario checks that a cancellation refunds once (RefundOnce).
- Rejected: The provider's sandbox everywhere, the scenarios would need the network and the provider's keys
- Serves: Cancel without stress
- Applied by: The provider's API in production, A simulated payment provider outside production

### What a caller may do to a reservation is ruled before the body

Architecture decision · `RuledBeforeTheBody` · **held**

- Decided by: karim
- Context: A role says what an agent may do in general; a station's manager may read only the reservations at their station, and support may cancel only some: what is allowed depends on the reservation.
- Consequences: The entry points name their guards (a rule and its effect, in order); the service's rules are functions the scenarios verify; the relations follow the service's model in OpenFGA's JSON, their links kept by the operators (trame relate); the decisions combine as deny-overrides.
- Rejected: Each body checks the reservation, a body that forgets lets a manager read any station's reservations; A role per station, roles would multiply with the stations, and a reservation names its station, not a role
- Serves: Cancel without stress
- Applied by: The rules combine as deny-overrides, on relations kept here

### The service's SDLC runs with std's tooling and commands

Architecture decision · `SdlcWithStd` · **unknown**

- Decided by: karim
- Context: Opening a pull request and running the programs of a shipment are the same for every project of a repository on GitHub.
- Rejected: Scripts of the service's own, written again in each project, differently
- Serves: Cancel without stress
- Applied by: Commands on this machine, Pull requests opened by the library

### Secrets stay out of the graph

Architecture decision · `SecretsOutOfTheGraph` · **unknown**

- Decided by: karim
- Context: The graph is read by many people, and every value of it shows in the documents and the page.
- Consequences: Without a key in the environment, the real provider makes no call and says why.
- Rejected: The key as a decision, every document and the page would show it
- Serves: Cancel without stress
- Applied by: Real payment provider

### A table starts with reservations only outside production

Architecture decision · `SeededOutsideProduction` · **unknown**

- Decided by: karim
- Context: The service makes no reservation: it cancels them. A scenario or a developer with an empty table could cancel nothing.
- Consequences: A seed changed after a deployment is said to its owner: a table made before keeps the reservations it started with.
- Rejected: A script that fills the database by hand, it would drift from the entity's description, and nobody would know which reservations a scenario reads
- Serves: Cancel without stress
- Applied by: The first reservations outside production, Nothing to start with in production

### The API is served by Node

Architecture decision · `ServedByNode` · **unknown**

- Decided by: karim
- Context: The API is four routes and a health check: what a framework would bring, the service does not need.
- Rejected: A web framework, a dependency to keep up to date for routing four paths
- Serves: Cancel without stress
- Applied by: Node's HTTP server

### The time is a port

Architecture decision · `TimeAsAPort` · **unknown**

- Decided by: karim
- Context: A scenario that read the system's clock would compute another fee each day it is played.
- Rejected: Passing the instant to each function, every caller would read the clock itself, each in its own way
- Serves: Cancel without stress
- Applied by: A stopped clock in the scenarios, The system clock elsewhere

## Reservations · Rules

### The words of who calls

Decision · `CallerWords`

- Decided by: karim
- Value: { limit: limit }

### The words of the relations

Decision · `ModelWords`

- Decided by: karim
- Value: { person: person, station: station, reservation: reservation, manager: manager }

### The service's model of relations

Decision · `ReservationsModel`

- Decided by: karim
- Value: { schema_version: 1.1, type_definitions: { type: person }, { type: station, relations: { manager: { this: {  } } } }, { type: reservation, relations: { station: { this: {  } }, manager: { tupleToUserset: { tupleset: { relation: station }, computedUserset: { relation: manager } } } } } }
- Rejected: A station's managers listed in each reservation, a manager who joins or leaves a station would change every reservation at it

### Above their limit

Function · `AboveTheirLimit` · **held**

- Owner: karim
- Parameters: { reservations: architecture.ReservationReading, words: rules.CallerWords, values: std/algebra.ValueTypes }
- Serves: Cancel without stress
- Depends on: Reservation reading, The words of who calls

### An agent's limit, carried

Function · `LimitOfAnAgent` · **held**

- Owner: karim
- Parameters: { records: data/records.Records, limits: data.AgentLimit, words: rules.CallerWords }
- Serves: Cancel without stress
- Depends on: A support agent's limit, The words of who calls

### A manager of its station

Function · `ManagerOfItsStation` · **held**

- Owner: karim
- Parameters: { relations: access/relations.Relations, words: rules.ModelWords, notation: access/relations.Zanzibar }
- Serves: Cancel without stress
- Depends on: The words of the relations

### Not started yet

Function · `NotStartedYet` · **held**

- Owner: karim
- Parameters: { reservations: architecture.ReservationReading, clock: architecture.Clock }
- Serves: Cancel without stress
- Depends on: Reservation reading, Clock

### On an ultra charger

Function · `OnAnUltraCharger` · **held**

- Owner: karim
- Parameters: { reservations: architecture.ReservationReading }
- Serves: Cancel without stress
- Depends on: Reservation reading

### The service's relations follow its model

Function · `OurModel` · **held**

- Owner: karim
- Parameters: { model: rules.ReservationsModel }
- Depends on: The service's model of relations

## Reservations · Scenarios

### The scenarios' accounts

Decision · `ScenarioAccounts`

- Decided by: karim
- Value: { password: a long sentence nobody guesses, wrong: a short guess, role: support }

### An agent's limit, in the scenarios

Decision · `ScenarioLimit`

- Decided by: karim
- Value: { agent: 25 }

### The scenarios' relations

Decision · `ScenarioRelations`

- Decided by: karim
- Value: { manager: carol, agent: ada, links: { object: station:geneva, relation: manager, user: person:carol }, { object: reservation:R1, relation: station, user: station:geneva }, { object: reservation:R2, relation: station, user: station:lausanne } }

### The root account of the scenarios

Decision · `ScenarioRoot`

- Decided by: karim
- Value: { granted: dan, driver: erin, next: the root account's own sentence }

### Unknown reservation

Decision · `UnknownReservation`

- Decided by: karim
- Value: R404

### Administered through the API

Scenario · `AdministeredThroughTheApi` · **held**

- Owner: karim
- Parameters: { prepare: sdlc.PrepareRoot, secrets: access/accounts.SecretsKept, first: sdlc.FirstAdministrator, sample: scenarios.ScenarioRoot, accounts: scenarios.ScenarioAccounts, signUp: api.SignUp, signIn: api.SignIn, grant: api.GrantByAnAdministrator, change: api.ChangePassword, admission: access/admission.CallerAdmission, administrators: access.Administrators, signedIn: access.PeopleSignedIn, exit: std/system.ExitStatus, http: std/web.Http, says: messages.AdministrationChecks, refused: messages.RefusalChecks }
- Verifies: Prepare the root account, The service's root account, Grant a role, Change one's password
- In: Test
- Depends on: Prepare the root account, The service's first administrator, The root account of the scenarios, The scenarios' accounts, Sign up, Sign in, Grant a role, Change one's password, Administrators, People signed in, Checks of the administration, Checks of what is refused

### Every reservation is refunded according to the rule

Scenario · `ComplianceScenario` · **held**

- Owner: lea
- Parameters: { cancel: api.CancelReservation, refund: (rule), kept: data.KeptReservation, instant: infra.TestInstant, time: std/measures.Time, says: messages.ScenarioChecks }
- Verifies: Cancel a reservation, Refund on cancellation
- In: Test
- Depends on: Cancel a reservation, Refund on cancellation, A reservation, Test instant, Checks of the scenarios

### What guards a reservation

Scenario · `GuardedByRules` · **held**

- Owner: karim
- Parameters: { signUp: api.SignUp, signIn: api.SignIn, grant: sdlc.GrantRole, relate: sdlc.Relate, admission: access/admission.CallerAdmission, managers: access.StationManagers, support: access.SupportAgents, readAtStation: api.ReadStationReservation, cancelFor: api.CancelForADriver, managerOf: rules.ManagerOfItsStation, notStarted: rules.NotStartedYet, ultra: rules.OnAnUltraCharger, above: rules.AboveTheirLimit, setLimit: sdlc.SetLimit, limit: scenarios.ScenarioLimit, administration: messages.AdministrationChecks, attributes: access/attributes.SubjectAttributes, kept: data.KeptReservation, accounts: scenarios.ScenarioAccounts, given: scenarios.ScenarioRelations, unknown: scenarios.UnknownReservation, http: std/web.Http, exit: std/system.ExitStatus, counts: std/algebra.Counts, says: messages.RuleChecks, refused: messages.RefusalChecks }
- Verifies: Read a reservation at one's station, Cancel for a driver, A manager of its station, Not started yet, On an ultra charger, Above their limit, An agent's limit, carried, Relate, Set an agent's limit, The service's relations follow its model
- In: Test
- Depends on: Sign up, Sign in, Grant a role, Relate, Station managers, Support agents, Read a reservation at one's station, Cancel for a driver, A manager of its station, Not started yet, On an ultra charger, Above their limit, Set an agent's limit, An agent's limit, in the scenarios, Checks of the administration, A reservation, The scenarios' accounts, The scenarios' relations, Unknown reservation, Checks of the rules, Checks of what is refused

### Read a reservation

Scenario · `ReadScenario` · **held**

- Owner: karim
- Parameters: { read: api.ReadReservation, kept: data.KeptReservation, freePeriod: cancellation.FreeCancellationPeriod, unknown: scenarios.UnknownReservation, http: std/web.Http, time: std/measures.Time, says: messages.ScenarioChecks }
- Verifies: Read a reservation, End of free cancellation, Reservations as records
- In: Test
- Depends on: Read a reservation, A reservation, Free cancellation period, Unknown reservation, Checks of the scenarios

### A read never writes

Scenario · `ReadsNeverWrite` · **held**

- Owner: karim
- Parameters: { database: data/records.SqlDatabase, commands: judgment/effects.Commands, dialect: data/records.TableDialect, records: data/records.Records, reservations: data.KeptReservation, cancelled: infra.CancelledStatus, says: messages.ScenarioChecks }
- In: Test
- Depends on: A reservation, Status of a cancelled reservation, Checks of the scenarios

### Cancelling twice refunds only once

Scenario · `RepeatedCancellationScenario` · **held**

- Owner: karim
- Parameters: { cancel: api.CancelReservation, log: architecture.PaymentLog, payment: architecture.Payment, refund: (rule), kept: data.KeptReservation, instant: infra.TestInstant, unknown: scenarios.UnknownReservation, http: std/web.Http, time: std/measures.Time, counts: std/algebra.Counts, says: messages.ScenarioChecks, refused: messages.RefusalChecks }
- Verifies: Cancel a reservation, Lead time of a cancellation, Cancellations as records, Simulated payment provider, Stopped clock
- In: Test
- Depends on: Cancel a reservation, Payment log, Payment provider, Refund on cancellation, A reservation, Test instant, Unknown reservation, Checks of the scenarios, Checks of what is refused

### Who signs in, and what they may read

Scenario · `SignedInDrivers` · **held**

- Owner: karim
- Parameters: { signUp: api.SignUp, signIn: api.SignIn, read: api.ReadReservation, readAny: api.ReadAnyReservation, grant: sdlc.GrantRole, admission: access/admission.CallerAdmission, drivers: access.Drivers, support: access.SupportAgents, kept: data.KeptReservation, given: scenarios.ScenarioAccounts, http: std/web.Http, says: messages.AccessChecks, refusals: messages.RefusalChecks }
- Verifies: Sign up, Sign in, Read any reservation, Grant a role, The service's sessions
- In: Test
- Depends on: Sign up, Sign in, Read a reservation, Read any reservation, Grant a role, Drivers, Support agents, A reservation, The scenarios' accounts, Checks of who calls, Checks of what is refused

### The storage is prepared

Scenario · `StoragePrepared` · **held**

- Owner: karim
- Parameters: { prepare: sdlc.PrepareStorage, records: data/records.Records, reservations: data.KeptReservation, refunds: data.KeptRefund, exit: std/system.ExitStatus, counts: std/algebra.Counts, says: messages.ScenarioChecks }
- Verifies: Prepare the storage
- In: Test
- Depends on: Prepare the storage, A reservation, The refund of a cancelled reservation, Checks of the scenarios

## Reservations · SDLC

### The service's first administrator

Decision · `FirstAdministrator`

- Decided by: karim
- Value: { person: operations, role: admin, secret: RESERVATIONS_ROOT_PASSWORD }
- Rejected: A person's own name, the account outlives whoever first runs the service: they change its password, then grant the role to the others

### How we merge

Decision · `HowWeMerge`

- Decided by: karim
- Value: { repository: karim/reservations, base: main, method: merge, lock: trame.lock, project: { name: reservations, dir: . } }
- Rejected: Squashed, a pull request that publishes keeps its publication apart from the code it publishes

### How a pull request is checked on GitHub

Decision · `PullRequestsOnGitHub`

- Decided by: karim
- Value: { on: { pullRequests: main }, job: reservations, runsOn: ubuntu-24.04, node: 22, artefacts: { days: 30 }, pullRequest: { review: true, merge: onceItHoldsUnlessDecided } }
- Rejected: Only when a pull request touches the project, GitHub keeps a pull request waiting for a check it requires and that never ran; Merged by GitHub whatever it changes, what people decided would reach main without a person

### What people decided is merged by a person

Architecture decision · `MergedByPeopleWhenTheyDecided` · **held**

- Decided by: karim
- Context: Most pull requests change code, which its checks prove; a few change what people decided (a lock), which a check cannot approve for them.
- Consequences: The project chooses std's way MergedUnlessDecided: GitHub merges a pull request once it holds, unless it changes a lock; the workflow keeps it from merging then, and pull-request says why.
- Rejected: Merged by GitHub whatever it changes, what people decided would reach main without a person; Merged by a person, always, each pull request would wait for a person, even one that changes nothing people decided
- Serves: Cancel without stress
- Applied by: Merged once it holds, unless people decided

### The service's SDLC

Component · `ReservationsSdlc`

- Owner: karim
- Language: typescript
- Startup: { exposure: std/tooling.ProgramCommands }
- Deployed in: Local

### Our pull requests

Function · `OurPullRequests` · **unknown**

- Owner: karim
- Parameters: { merging: sdlc.HowWeMerge }
- Serves: Cancel without stress
- Depends on: How we merge

### The service's root account

Function · `OurRoot` · **held**

- Owner: karim
- Parameters: { first: sdlc.FirstAdministrator }
- Serves: Cancel without stress
- Depends on: The service's first administrator

### Grant a role

Entry point · `GrantRole` · **held**

- Owner: karim
- Trigger: { type: command, name: grant, help: Grants a person a role of the service, arguments: { name: person, meaning: The person, as they signed up }, { name: role, meaning: A word of the service's roles } }
- Parameters: { accounts: access/accounts.Accounts, roles: access.Roles, say: messages.AccessMessages, exit: std/system.ExitStatus }
- Serves: Cancel without stress
- Part of: The service's SDLC
- Depends on: Roles, Messages of access

### Prepare the root account

Entry point · `PrepareRoot` · **held**

- Owner: karim
- Trigger: { type: command, name: prepare-root }
- Parameters: { root: access/accounts.RootAccount, first: sdlc.FirstAdministrator, say: messages.AdministrationMessages, exit: std/system.ExitStatus }
- Serves: Cancel without stress
- Part of: The service's SDLC
- Depends on: The service's first administrator, Messages of the administration

### Prepare the storage

Entry point · `PrepareStorage` · **held**

- Owner: karim
- Trigger: { type: command, name: prepare-storage }
- Parameters: { records: data/records.Records, reservations: data.KeptReservation, refunds: data.KeptRefund, accounts: access/accounts.Account, sessions: access/accounts.Session, holders: access/accounts.Holder, relationships: access/relations.Relationship, limits: data.AgentLimit, say: messages.ApiMessages, exit: std/system.ExitStatus }
- Serves: Cancel without stress
- Part of: The service's SDLC
- Depends on: A reservation, The refund of a cancelled reservation, A support agent's limit, Messages of the API

### Relate

Entry point · `Relate` · **held**

- Owner: karim
- Trigger: { type: command, name: relate, help: Relates a user to an object, as the model of relations names them, arguments: { name: object, meaning: The object, as its type and its identifier: station:geneva }, { name: relation, meaning: A relation of its type in the model: manager }, { name: user, meaning: The user, or a set of users: person:carol } }
- Parameters: { relations: access/relations.Relations, say: messages.RuleMessages, exit: std/system.ExitStatus }
- Serves: Cancel without stress
- Part of: The service's SDLC
- Depends on: Messages of the rules

### Set an agent's limit

Entry point · `SetLimit` · **held**

- Owner: karim
- Trigger: { type: command, name: set-limit, help: Sets how much a support agent may cancel for a driver, arguments: { name: person, meaning: The agent, as they signed up }, { name: amount, meaning: The most, in francs } }
- Parameters: { records: data/records.Records, limits: data.AgentLimit, values: std/algebra.ValueTypes, say: messages.AdministrationMessages, exit: std/system.ExitStatus }
- Serves: Cancel without stress
- Part of: The service's SDLC
- Depends on: A support agent's limit, Messages of the administration

### Commands on this machine

Technical choice · `CommandsOnThisMachine` · **unknown**

- Decided by: karim
- Context: trame ship runs the programs that deploy, and a person their commands, through the engine that reads the graph: one compilation, the same command line.
- In: Local

### Merged once it holds, unless people decided

Technical choice · `OurWayOfMerging` · **held**

- Decided by: karim
- In: Local

### Pull requests opened by the library

Technical choice · `PullRequestsOpened` · **unknown**

- Decided by: karim
- Context: Opening a pull request is the same for every project of a repository on GitHub: the library writes it once, the service says how it merges.
- Chooses: Our pull requests
- In: Local

### The root account, in the scenarios

Technical choice · `RootInTheScenarios` · **held**

- Decided by: karim
- Chooses: The service's root account
- In: Test

### The root account, where the service is deployed

Technical choice · `RootOfTheService` · **held**

- Decided by: karim
- Chooses: The service's root account
- In: Local, Production

### Secrets where the service is deployed

Technical choice · `SecretsWhereItRuns` · **unknown**

- Decided by: karim
- In: Local, Production

### The operators

Role · `Operators`

- Owner: karim
- People: karim
- Delegations: { agent: lea, for: karim, until: 2026-12-31 }

### The program for a laptop

Artefact · `LocalProgram` · **unknown**

- Owner: karim
- Path: out/local/reservations-api.ts
- Produced by: Reservations API
- Assembled for: Local

### The program for production

Artefact · `ProductionProgram` · **unknown**

- Owner: karim
- Path: out/production/reservations-api.ts
- Produced by: Reservations API

### The pull requests' workflow

Artefact · `PullRequestWorkflow` · **unknown**

- Owner: karim
- Path: ../../.github/workflows/reservations-pull-request.yml
- Media type: application/yaml
- Runs elsewhere: Into the main branch
- Its writer's settings: How a pull request is checked on GitHub

### The service

Artefact · `TheService` · **unknown**

- Owner: karim
- Path: src
- A version of the project: true

### On a laptop

Check · `OnALaptop` · **unknown**

- Owner: karim
- Steps: Run the program for a laptop, cancel a reservation, stop it and run it again: the cancellation is still there
- Checks: The program for a laptop
- Signed by: The operators
- Verifies: Local SQLite database

### On staging

Check · `OnStaging` · **unknown**

- Owner: karim
- Steps: Deploy the program on the staging machine, with its PostgreSQL database and the payment provider's sandbox: its tables are created empty, Insert a reservation, read it, then cancel it twice: one refund at the provider, and the second cancellation answers the same, Restart the program: the cancellation is still there, and the time it shows is the machine's
- Checks: The program for production
- Signed by: The operators
- Verifies: Node HTTP server, Production Postgres database, Real payment provider, System clock

### Into the main branch

Shipment · `IntoMain` · **unknown**

- Owner: karim
- Target: main
- Ships: The service
- Follows the policy: How a change merges

### On this machine

Shipment · `OnThisMachine` · **unknown**

- Owner: karim
- Target: local
- Ships: The program for a laptop
- Deployed by: Prepare the storage, Prepare the root account
- Programs assembled for: Local
- Follows the policy: The way of this machine

### A release

Shipment · `Release` · **unknown**

- Owner: karim
- Target: production
- Ships: The program for production, The program for a laptop
- Programs assembled for: Production
- Follows the policy: The way of a release

### The files that run it elsewhere

Shipment · `RunnersWritten` · **unknown**

- Owner: karim
- Target: repository
- Ships: The pull requests' workflow

### Who calls, identified

Obligation · `CallersIdentified`

- Owner: karim
- A gap weighs: warning
- Serves: Cancel without stress

### The code is verified

Obligation · `CodeVerified`

- Owner: karim
- A gap weighs: warning
- Serves: Cancel without stress

### The decisions hold

Obligation · `DecisionsApplied`

- Owner: karim
- Serves: Cancel without stress

### Every check is signed

Obligation · `EveryCheck`

- Owner: karim
- Serves: Cancel without stress

### The requirements of the goal hold

Obligation · `GoalServed`

- Owner: karim
- Serves: Cancel without stress

### What the service keeps, migrated

Obligation · `KeptMigrates`

- Owner: karim
- A gap weighs: error
- Serves: Cancel without stress

### The packages are safe

Obligation · `PackagesSafe`

- Owner: karim
- Serves: Cancel without stress

### What people decided, published

Obligation · `PublishedBeforeMerging`

- Owner: karim
- A gap weighs: error
- Serves: Cancel without stress

### The rules hold

Obligation · `RulesHeld`

- Owner: karim
- Serves: Cancel without stress

### The way of this machine

Policy · `MachineMode`

- Owner: karim
- Its obligations: The code is verified, The rules hold, What the service keeps, migrated

### How a change merges

Policy · `MergeMode`

- Owner: karim
- Its obligations: What people decided, published

### The way of a release

Policy · `ReleaseMode`

- Owner: karim
- Its obligations: The code is verified, The requirements of the goal hold, The decisions hold, Every check is signed, The rules hold, The packages are safe, What the service keeps, migrated, Who calls, identified

## Reservations · Standards

### API of the payment provider

Standard · `PaymentProviderApi`

- Maintained by: karim
- Source: The payment provider's API, version 1: refunds
- Constants: { refunds: { value: refunds, meaning: The path of a refund }, idempotencyKey: { value: idempotency-key, meaning: The header of the key: the provider makes one refund per key } }

### Paths of entry points

Standard · `RouteSyntax`

- Maintained by: karim
- Source: Trame, the trigger of an HTTP entry point (kinds/entry-point.ts, http)
- Constants: { separator: { value: /, meaning: Separates the segments of a path }, parameter: { value: :, meaning: Begins a segment that is a parameter: what follows is its name } }

## Reservations · What it takes

### Taken from the libraries

Architecture decision · `TakenFromTheLibraries` · **unknown**

- Decided by: karim
- Context: Every project runs the commands of libs/commands and shows its graph in libs/documents' page: the libraries compose what these need, with their reasons.
- Consequences: The project takes each composition whole in its environments; what a release of a library adds reaches it with the release.
- Serves: Cancel without stress
- Applied by: What the libraries offer, taken: CommandsOnAMachine, What the libraries offer, taken: ThePageInABrowser

### What the libraries offer, taken: CommandsOnAMachine

Technical choice · `CommandsTaken` · **unknown**

- Decided by: karim
- Context: Every project runs the same commands on its own graph: the engine's own reached its modules, out of reach of any project's choice.
- In: Local

### What the libraries offer, taken: ThePageInABrowser

Technical choice · `PageTaken` · **held**

- Decided by: karim
- Context: A project assembles the library's page for its own environment of a browser: what the program asks of the browser is what every browser has.
- In: Browser

### Browser

Environment · `Browser`

- Owner: karim

## Still open

- Decide "Legal cap on cancellation fees" · karim
