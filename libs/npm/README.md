# npm

A Trame library that publishes Trame's packages on npm and installs them from there ("Trame in public"): a project
outside Trame's repository installs the language and the libraries at their versions from npm's registry.

- `src/registry.ts` — the source of the origin npm, an add-on of std's extension point `OriginSources`
  (`NpmRegistry`): the versions npm holds of a package the project names there, a version installed under the
  project's directory of links, a version published with a manifest written from the graph (its name on npm, its
  sources, the packages of Trame it is read with from the least version its graph names, what its code runs with). It
  asks npm through the port `NpmCli` (`NpmOnTheMachine`: npm itself). A project names its packages on npm through
  `NpmNames`, with a function of its own: what it does not name never leaves it.
- `src/publication.ts` — the command `trame npm-publish`: the newest version the project froze, published unless npm
  holds it. A project takes it whole (`PublishedFromAMachine`, beside libs/commands' `CommandsOnAMachine`) and adopts
  `PublishedTakenWhole`. The first version of a package is published from a person's machine, with their login; npm
  attaches a publisher of trust only to a package it holds, after which GitHub Actions publishes at each push on main.
- `src/scenarios.ts` — npm kept in memory (`NpmInMemory`), the command played on a small project of the library's own
  (`#npm/samples/released`), compiled by the engine that plays the scenarios.
