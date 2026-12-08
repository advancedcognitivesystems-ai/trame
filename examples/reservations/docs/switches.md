# Switches

*Every branch of the product's code (each if, conditional expression, switch, logical operator outside a condition and catch), classed by what decides it, as of 30 October 2026. A word of a decision compared is a way of doing chosen inside a body: a strategy hidden there, refused until it is a strategy of a port that a binding chooses. The others are catalogued, the classes the product's scenarios must run both ways first.*

> **37 branches in 17 bodies; 0 strategies hidden**

| Class | What decides it | Branches |
|---|---|---|
| Word of a decision | A decided value compared with a word: a way of doing chosen inside the body, refused | 0 |
| Rule | A decided value against what the body receives or is answered: a rule of the product | 3 |
| Data | What the body receives, or what a port answers with it: the product's data | 30 |
| Decided | A decided value alone: a flag, a threshold | 0 |
| Answer | What a port answers alone, or a failure caught | 2 |
| Own workings | Nothing the graph passes: the body's constants and its own values | 2 |

<a id="rule"></a>

## Rule

A decided value against what the body receives or is answered: a rule of the product

| Node | Place | Test | Condition | Decided by |
|---|---|---|---|---|
| [Refund on cancellation](cancellation.md#Refund) | `src/cancellation.ts:91` | a threshold | `leadTime >= period[r.charger]` | [Free cancellation period](cancellation.md#FreeCancellationPeriod) |
| [A day ahead, a full refund](consumer.md#FullRefundAhead) | `src/consumer.ts:35` | a threshold | `leadTime < notice` | [Notice for a full refund](consumer.md#FullRefundNotice) |
| [Real payment provider](infra.md#HttpPayment) | `src/code/http-payment.ts:16` | a truth | `!r.ok` | [Payment provider address](infra.md#ProviderUrl) |

<a id="business"></a>

## Data

What the body receives, or what a port answers with it: the product's data

| Node | Place | Test | Condition | Decided by |
|---|---|---|---|---|
| [Cancel for a driver](api.md#CancelForADriver) | `src/code/cancel-reservation.ts:6` | a truth | `!r` | [Reservation reading](architecture.md#ReservationReading) |
| [Cancel for a driver](api.md#CancelForADriver) | `src/code/cancel-reservation.ts:9` | a truth | `existing` | [Cancellation records](architecture.md#Cancellations), [Reservation reading](architecture.md#ReservationReading) |
| [Cancel a reservation](api.md#CancelReservation) | `src/code/cancel-reservation.ts:6` | a truth | `!r` | [Reservation reading](architecture.md#ReservationReading) |
| [Cancel a reservation](api.md#CancelReservation) | `src/code/cancel-reservation.ts:9` | a truth | `existing` | [Cancellation records](architecture.md#Cancellations), [Reservation reading](architecture.md#ReservationReading) |
| [Read any reservation](api.md#ReadAnyReservation) | `src/code/read-reservation.ts:6` | a truth | `!r` | [Reservation reading](architecture.md#ReservationReading) |
| [Read a reservation](api.md#ReadReservation) | `src/code/read-reservation.ts:6` | a truth | `!r` | [Reservation reading](architecture.md#ReservationReading) |
| [Read a reservation at one's station](api.md#ReadStationReservation) | `src/code/read-reservation.ts:6` | a truth | `!r` | [Reservation reading](architecture.md#ReservationReading) |
| [Sign in](api.md#SignIn) | `src/api.ts:122` | a presence | `request.body` | — |
| [Sign in](api.md#SignIn) | `src/api.ts:123` | a truth | `values.isText(person) && values.isText(password)` | — |
| [Sign in](api.md#SignIn) | `src/api.ts:124` | a truth | `opened` | [The accounts a product keeps](../../../libs/access/docs/accounts.md#Accounts) |
| [Sign up](api.md#SignUp) | `src/api.ts:104` | a presence | `request.body` | — |
| [Sign up](api.md#SignUp) | `src/api.ts:105` | a truth | `!values.isText(person) \|\| !values.isText(password)` | — |
| [Sign up](api.md#SignUp) | `src/api.ts:106` | a truth | `(await accounts.create(person, password))` | [The accounts a product keeps](../../../libs/access/docs/accounts.md#Accounts) |
| [Node HTTP server](infra.md#NodeServer) | `src/code/node-server.ts:11` | an equality | `r.trigger.type === TriggerType.http` | — |
| [Node HTTP server](infra.md#NodeServer) | `src/code/node-server.ts:15` | an equality | `route.length !== path.length` | — |
| [Node HTTP server](infra.md#NodeServer) | `src/code/node-server.ts:18` | a truth | `!segment.startsWith(routes.parameter)` | — |
| [Node HTTP server](infra.md#NodeServer) | `src/code/node-server.ts:19` | an equality | `segment !== path[i]` | — |
| [Node HTTP server](infra.md#NodeServer) | `src/code/node-server.ts:20` | a truth | `path[i]` | — |
| [Node HTTP server](infra.md#NodeServer) | `src/code/node-server.ts:31` | a presence | `req.url` | — |
| [Node HTTP server](infra.md#NodeServer) | `src/code/node-server.ts:33` | an equality | `route.method === req.method` | — |
| [Node HTTP server](infra.md#NodeServer) | `src/code/node-server.ts:34` | a truth | `!found?.params` | — |
| [Node HTTP server](infra.md#NodeServer) | `src/code/node-server.ts:45` | a presence | `r.status` | — |
| [Node HTTP server](infra.md#NodeServer) | `src/code/node-server.ts:47` | a membership | `e instanceof Hole` | — |
| [Simulated payment provider](infra.md#SimulatedPayment) | `src/infra.ts:214` | a truth | `!references.has(key)` | — |
| [A manager of its station](rules.md#ManagerOfItsStation) | `src/rules.ts:70` | a presence | `caller.person !== undefined` | — |
| [Not started yet](rules.md#NotStartedYet) | `src/rules.ts:84` | a truth | `!!r` | [Reservation reading](architecture.md#ReservationReading) |
| [Grant a role](sdlc.md#GrantRole) | `src/sdlc.ts:126` | a presence | `(request as CommandRequest).body?.arguments` | — |
| [Grant a role](sdlc.md#GrantRole) | `src/sdlc.ts:127` | a truth | `!person \|\| !role \|\| !roles.some((word) => word === role)` | — |
| [Relate](sdlc.md#Relate) | `src/sdlc.ts:153` | a presence | `(request as CommandRequest).body?.arguments` | — |
| [Relate](sdlc.md#Relate) | `src/sdlc.ts:154` | a truth | `!object \|\| !relation \|\| !user` | — |

<a id="answer"></a>

## Answer

What a port answers alone, or a failure caught

| Node | Branches |
|---|---|
| [Local SQLite database](infra.md#FileDatabase) | 1 |
| [Node HTTP server](infra.md#NodeServer) | 1 |

<a id="internal"></a>

## Own workings

Nothing the graph passes: the body's constants and its own values

| Node | Branches |
|---|---|
| [Real payment provider](infra.md#HttpPayment) | 1 |
| [Node HTTP server](infra.md#NodeServer) | 1 |
