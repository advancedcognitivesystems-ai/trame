# npm

A Trame library that publishes Trame's packages on npm and installs them from there ("Trame in public"): a project
outside Trame's repository installs the language and the libraries at their versions from npm's registry.

- `src/registry.ts` — the source of the origin npm, an add-on of std's extension point `OriginSources`
  (`NpmRegistry`): the versions npm holds of a package Trame names there, a version installed in the project's
  `node_modules` as an exact dev dependency, a version published with a manifest written from the graph (its name on
  npm, what it carries and offers by name, the packages of Trame it is read with from the least version its graph
  names, what its code runs with). It asks npm through the port `NpmCli` (`NpmOnTheMachine`: npm itself, `npm trust`
  too). The names are the library's catalog, `TrameOnNpm`, answered by `NamesOfTrame`: what it does not name never
  leaves the repository.
- `src/publication.ts` — the commands. `trame npm-publish`: the newest version the project froze, published unless npm
  holds it, as the project's way of freezing versions says (`FrozenVersions`: `ReleasesOfALibrary`, or Trame's
  generations). A project takes it whole (`PublishedFromAMachine`, beside libs/commands' `CommandsOnAMachine`) and
  adopts `PublishedUnderTrameNames`. `trame npm-publish-all` (0.3.0), at the repository's root: `npm-publish` run in
  each project of the repository npm names (std's `PropagationSettings` say which), the language last, stopping at the
  first that fails. The first version of a package is a person's to publish, logged in to npm:
  `./trame.sh npm-publish-all --first`, which then attaches to each package the workflow its graph declares to run its
  shipment to npm as its publisher of trust (`npm trust github`, npm 11.15.0 or later, a second factor); from then on,
  GitHub Actions publishes at each push on main.
- `src/scenarios.ts` — npm kept in memory (`NpmInMemory`), the command played on small projects of the library's own
  (`#npm/samples/released`, with its workflow; `#npm/samples/by-hand`, without), compiled by the engine that plays the
  scenarios; the repository's publication played on programs kept in memory.
