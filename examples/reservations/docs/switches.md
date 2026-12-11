# Switches

*Every branch of the product's code (each if, conditional expression, switch, logical operator outside a condition and catch), classed by what decides it, as of 30 October 2026. A word of a decision compared is a way of doing chosen inside a body: a strategy hidden there, refused until it is a strategy of a port that a binding chooses. The others are catalogued, the classes the product's scenarios must run both ways first.*

> **49 branches in 23 bodies; 0 strategies hidden**

| Class | What decides it | Branches |
|---|---|---|
| Word of a decision | A decided value compared with a word: a way of doing chosen inside the body, refused | 0 |
| Rule | A decided value against what the body receives or is answered: a rule of the product | 4 |
| Data | What the body receives, or what a port answers with it: the product's data | 40 |
| Decided | A decided value alone: a flag, a threshold | 0 |
| Answer | What a port answers alone, or a failure caught | 2 |
| Own workings | Nothing the graph passes: the body's constants and its own values | 3 |

<a id="rule"></a>

## Rule

A decided value against what the body receives or is answered: a rule of the product

| Node | Place | Test | Condition | Decided by | Run by the scenarios |
|---|---|---|---|---|---|
| [Refund on cancellation](cancellation.md#Refund) | `src/cancellation.ts:91` | a threshold | `leadTime >= period[r.charger]` | [Free cancellation period](cancellation.md#FreeCancellationPeriod) | not measured |
| [A day ahead, a full refund](consumer.md#FullRefundAhead) | `src/consumer.ts:35` | a threshold | `leadTime < notice` | [Notice for a full refund](consumer.md#FullRefundNotice) | both ways |
| [Real payment provider](infra.md#HttpPayment) | `src/code/http-payment.ts:16` | a truth | `!r.ok` | [Payment provider address](infra.md#ProviderUrl) | not measured |
| [Above their limit](rules.md#AboveTheirLimit) | `src/rules.ts:141` | a truth | `!values.isNumber(limit)` | [The words of who calls](rules.md#CallerWords) | not measured |

<a id="business"></a>

## Data

What the body receives, or what a port answers with it: the product's data

| Node | Branches | Run both ways |
|---|---|---|
| [Cancel for a driver](api.md#CancelForADriver) | 2 | 0 |
| [Cancel a reservation](api.md#CancelReservation) | 2 | 0 |
| [Change one's password](api.md#ChangePassword) | 3 | 0 |
| [Grant a role](api.md#GrantByAnAdministrator) | 2 | 0 |
| [Read any reservation](api.md#ReadAnyReservation) | 1 | 0 |
| [Read a reservation](api.md#ReadReservation) | 1 | 0 |
| [Read a reservation at one's station](api.md#ReadStationReservation) | 1 | 0 |
| [Sign in](api.md#SignIn) | 3 | 0 |
| [Sign up](api.md#SignUp) | 3 | 0 |
| [Node HTTP server](infra.md#NodeServer) | 10 | 0 |
| [Simulated payment provider](infra.md#SimulatedPayment) | 1 | 0 |
| [An agent's limit, carried](rules.md#LimitOfAnAgent) | 2 | 0 |
| [A manager of its station](rules.md#ManagerOfItsStation) | 1 | 0 |
| [Not started yet](rules.md#NotStartedYet) | 1 | 0 |
| [Grant a role](sdlc.md#GrantRole) | 2 | 0 |
| [Relate](sdlc.md#Relate) | 2 | 0 |
| [Set an agent's limit](sdlc.md#SetLimit) | 3 | 0 |

<a id="answer"></a>

## Answer

What a port answers alone, or a failure caught

| Node | Branches | Run both ways |
|---|---|---|
| [Local SQLite database](infra.md#FileDatabase) | 1 | 0 |
| [Node HTTP server](infra.md#NodeServer) | 1 | 0 |

<a id="internal"></a>

## Own workings

Nothing the graph passes: the body's constants and its own values

| Node | Branches | Run both ways |
|---|---|---|
| [Real payment provider](infra.md#HttpPayment) | 1 | 0 |
| [Node HTTP server](infra.md#NodeServer) | 1 | 0 |
| [Prepare the root account](sdlc.md#PrepareRoot) | 1 | 0 |
