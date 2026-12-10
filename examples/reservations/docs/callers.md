# Callers

*Who may call each entry point, from where, and the records it reaches that belong to someone, as of 30 October 2026. Its audience says who may call it; its trigger says where from. Records that belong to a person or a tenant ask an audience that carries that identity, or one that reaches every owner's records; until identification comes (C7), nothing checks who calls.*

> **14 entry points for 7 audiences; 6 of them reach records that belong to someone**

| Entry point | For | Called from | Records it reaches that belong to someone |
|---|---|---|---|
| [Read a reservation](api.md#ReadReservation) | [Drivers](access.md#Drivers) | a network: whoever is on it | [A reservation](data.md#KeptReservation) (a person; in Local, Production and Test) |
| [Cancel a reservation](api.md#CancelReservation) | [Drivers](access.md#Drivers) | a network: whoever is on it | [A reservation](data.md#KeptReservation) (a person; in Local, Production and Test), [The refund of a cancelled reservation](data.md#KeptRefund) (a person; in Local, Production and Test) |
| [Read any reservation](api.md#ReadAnyReservation) | [Support agents](access.md#SupportAgents) | a network: whoever is on it | [A reservation](data.md#KeptReservation) (a person; in Local, Production and Test) |
| [Sign up](api.md#SignUp) | [Anyone](../../../std/docs/access.md#Anyone) | a network: whoever is on it | — |
| [Sign in](api.md#SignIn) | [Anyone](../../../std/docs/access.md#Anyone) | a network: whoever is on it | — |
| [Read a reservation at one's station](api.md#ReadStationReservation) | [Station managers](access.md#StationManagers) | a network: whoever is on it | [A reservation](data.md#KeptReservation) (a person; in Local, Production and Test) |
| [Cancel for a driver](api.md#CancelForADriver) | [Support agents](access.md#SupportAgents) | a network: whoever is on it | [A reservation](data.md#KeptReservation) (a person; in Local, Production and Test), [The refund of a cancelled reservation](data.md#KeptRefund) (a person; in Local, Production and Test) |
| [Grant a role](api.md#GrantByAnAdministrator) | [Administrators](access.md#Administrators) | a network: whoever is on it | — |
| [Change one's password](api.md#ChangePassword) | [People signed in](access.md#PeopleSignedIn) | a network: whoever is on it | — |
| [Prepare the storage](sdlc.md#PrepareStorage) | [The operators](../../../std/docs/access.md#TheOperators) | a machine: whoever has a terminal there | [A reservation](data.md#KeptReservation) (a person; in Local), [The refund of a cancelled reservation](data.md#KeptRefund) (a person; in Local) |
| [Prepare the root account](sdlc.md#PrepareRoot) | [The operators](../../../std/docs/access.md#TheOperators) | a machine: whoever has a terminal there | — |
| [Set an agent's limit](sdlc.md#SetLimit) | [The operators](../../../std/docs/access.md#TheOperators) | a machine: whoever has a terminal there | — |
| [Grant a role](sdlc.md#GrantRole) | [The operators](../../../std/docs/access.md#TheOperators) | a machine: whoever has a terminal there | — |
| [Relate](sdlc.md#Relate) | [The operators](../../../std/docs/access.md#TheOperators) | a machine: whoever has a terminal there | — |
