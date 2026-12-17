# Layers

*The graph in force on 17 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph access["Standard library · Access"]
    n0["Anyone<br/><small>Audience</small>"]:::neutral
    n1["The decision that an entry point says who may call it, with the family that proves it<br/><small>Repeal</small>"]:::neutral
    n2["The caller kept in memory<br/><small>Function</small>"]:::held
    n3["The caller of the request<br/><small>Implementation</small>"]:::neutral
    n4["Each caller is kept to their own records<br/><small>Architecture decision</small>"]:::held
    n5["Who calls<br/><small>Port</small>"]:::neutral
    n6["The operators<br/><small>Audience</small>"]:::neutral
    n7["The system<br/><small>Audience</small>"]:::neutral
  end
  subgraph algebra["Standard library · Algebra"]
    n8["Counts<br/><small>Algebraic structure</small>"]:::held
    n9["Sequences<br/><small>Algebraic structure</small>"]:::held
    n10["Texts<br/><small>Algebraic structure</small>"]:::held
    n11["Types of values<br/><small>Algebraic structure</small>"]:::held
  end
  subgraph algorithms["Standard library · Algorithms"]
    n12["Depth-first search<br/><small>Standard</small>"]:::neutral
    n13["Mulberry32<br/><small>Standard</small>"]:::neutral
    n14["Multiplicative hashing<br/><small>Standard</small>"]:::neutral
    n15["Seeded draws<br/><small>Function</small>"]:::held
    n16["SHA-256<br/><small>Standard</small>"]:::neutral
  end
  subgraph commands["Standard library · Commands"]
    n17["Bring a run back<br/><small>Entry point</small>"]:::held
    n18["How runs are brought back<br/><small>Port</small>"]:::neutral
    n19["A library offers commands, a project chooses them<br/><small>Architecture decision</small>"]:::held
    n20["What the library's commands say<br/><small>Message catalog</small>"]:::neutral
    n21["The library's commands<br/><small>Component</small>"]:::neutral
    n22["Make the repository's site<br/><small>Entry point</small>"]:::held
    n23["Merge a pull request<br/><small>Entry point</small>"]:::held
    n24["Open a pull request<br/><small>Entry point</small>"]:::held
    n25["Propagate<br/><small>Entry point</small>"]:::held
    n26["How a version is carried<br/><small>Port</small>"]:::neutral
    n27["How pull requests are opened<br/><small>Port</small>"]:::neutral
    n28["How a site is made<br/><small>Port</small>"]:::neutral
  end
  subgraph ecmascript["Standard library · ECMAScript"]
    n29["ECMAScript<br/><small>Standard</small>"]:::neutral
    n30["ECMAScript reserved words<br/><small>Vocabulary</small>"]:::neutral
    n31["ECMAScript types<br/><small>Standard</small>"]:::neutral
    n32["Text run as code<br/><small>Vocabulary</small>"]:::neutral
    n33["Unicode escape of a text<br/><small>Standard</small>"]:::neutral
  end
  subgraph engine["Standard library · The engine"]
    n34["The engine is a provider<br/><small>Architecture decision</small>"]:::held
    n35["What the engine's adapters say<br/><small>Message catalog</small>"]:::neutral
    n36["Evidence kept in memory<br/><small>Function</small>"]:::held
    n37["Recorded by the engine<br/><small>Implementation</small>"]:::neutral
    n38["The evidence a scenario keeps<br/><small>Port</small>"]:::neutral
    n39["Reading a language<br/><small>Port</small>"]:::neutral
    n40["A project compiled by the engine that plays the scenario<br/><small>Implementation</small>"]:::held
    n41["The project's evidence<br/><small>Port</small>"]:::neutral
    n42["The project the engine prepared<br/><small>Implementation</small>"]:::neutral
    n43["The project of a scenario<br/><small>Port</small>"]:::neutral
    n44["Read by the engine<br/><small>Implementation</small>"]:::held
    n45["Trame references<br/><small>Standard</small>"]:::neutral
    n46["The project at hand<br/><small>Port</small>"]:::neutral
  end
  subgraph html["Standard library · HTML and CSS"]
    n47["WAI-ARIA<br/><small>Standard</small>"]:::neutral
    n48["CSS<br/><small>Standard</small>"]:::neutral
    n49["HTML<br/><small>Standard</small>"]:::neutral
    n50["SVG<br/><small>Standard</small>"]:::neutral
  end
  subgraph languages["Standard library · Languages"]
    n51["Bash scripts<br/><small>Standard</small>"]:::neutral
    n52["Bash<br/><small>Language</small>"]:::held
    n53["CSS style sheets<br/><small>Language</small>"]:::held
    n54["HTML markup<br/><small>Language</small>"]:::held
    n55["tree-sitter queries<br/><small>Standard</small>"]:::neutral
    n56["TypeScript<br/><small>Language</small>"]:::held
    n57["TypeScript's configuration of a project<br/><small>Standard</small>"]:::neutral
    n58["TypeScript's libraries of types<br/><small>Standard</small>"]:::neutral
    n59["Globals that reach outside<br/><small>Vocabulary</small>"]:::neutral
    n60["YAML<br/><small>Standard</small>"]:::neutral
    n61["YAML documents<br/><small>Language</small>"]:::held
  end
  subgraph measures["Standard library · Measures"]
    n62["ISO 8601 dates<br/><small>Standard</small>"]:::neutral
    n63["Language tags<br/><small>Standard</small>"]:::neutral
    n64["Ratio<br/><small>Quantity</small>"]:::neutral
    n65["Semantic versioning<br/><small>Standard</small>"]:::neutral
    n66["The language the symbols of units are written in: the same in most languages, as the SI writes them.<br/><small>Decision</small>"]:::neutral
    n67["Time<br/><small>Quantity</small>"]:::neutral
    n68["Units of measure<br/><small>Standard</small>"]:::neutral
    n69["Symbols of units<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Standard library · Packages"]
    n70["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n71["The judgment<br/><small>Package</small>"]:::neutral
    n72["Trame<br/><small>Package</small>"]:::neutral
    n73["The people of the repository<br/><small>Package</small>"]:::neutral
  end
  subgraph patterns["Standard library · Design patterns"]
    n74["Abstract Factory<br/><small>Design pattern</small>"]:::neutral
    n75["Adapter<br/><small>Design pattern</small>"]:::held
    n76["Bridge<br/><small>Design pattern</small>"]:::held
    n77["Command<br/><small>Design pattern</small>"]:::held
    n78["Plugin<br/><small>Design pattern</small>"]:::held
    n79["Repository<br/><small>Design pattern</small>"]:::neutral
    n80["Strategy<br/><small>Design pattern</small>"]:::held
  end
  subgraph platform["Standard library · Platform"]
    n81["Animation frames<br/><small>Port</small>"]:::neutral
    n82["The screen kept awake, in memory<br/><small>Function</small>"]:::held
    n83["The browser's frames<br/><small>Implementation</small>"]:::neutral
    n84["The browser's languages<br/><small>Implementation</small>"]:::neutral
    n85["The browser loads the page<br/><small>Implementation</small>"]:::neutral
    n86["The browser keeps the preferences<br/><small>Implementation</small>"]:::neutral
    n87["The browser's voice<br/><small>Implementation</small>"]:::neutral
    n88["The browser keeps the screen awake<br/><small>Implementation</small>"]:::neutral
    n89["The device's services, as ports<br/><small>Architecture decision</small>"]:::held
    n90["Languages of the device<br/><small>Port</small>"]:::neutral
    n91["Frames turned by hand<br/><small>Function</small>"]:::held
    n92["Preferences kept in memory<br/><small>Function</small>"]:::held
    n93["Loading of a page<br/><small>Port</small>"]:::neutral
    n94["Preferences<br/><small>Port</small>"]:::neutral
    n95["Screen kept awake<br/><small>Port</small>"]:::neutral
    n96["Whether the screen is kept awake<br/><small>Port</small>"]:::neutral
    n97["What was said<br/><small>Port</small>"]:::neutral
    n98["Speech<br/><small>Port</small>"]:::neutral
    n99["A component in a browser starts with its page<br/><small>Architecture decision</small>"]:::neutral
    n100["Time turned by hand<br/><small>Port</small>"]:::neutral
    n101["A voice that writes down<br/><small>Function</small>"]:::held
  end
  subgraph product["Standard library · Product"]
    n102["Who calls, named once<br/><small>Goal</small>"]:::neutral
    n103["Commands chosen, not written again<br/><small>Goal</small>"]:::neutral
    n104["A published value is cited, not copied<br/><small>Goal</small>"]:::neutral
    n105["Known designs, named<br/><small>Goal</small>"]:::neutral
    n106["Ports of the platform, realized once<br/><small>Goal</small>"]:::neutral
    n107["Shared operations instead of literals<br/><small>Goal</small>"]:::neutral
    n108["Rules applied, not written again<br/><small>Goal</small>"]:::neutral
    n109["Versions that hold<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Standard library · Releases"]
    n110["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n111["Version 0.10.0<br/><small>Release</small>"]:::neutral
    n112["Version 0.11.0<br/><small>Release</small>"]:::neutral
    n113["Version 0.11.1<br/><small>Release</small>"]:::neutral
    n114["Version 0.12.0<br/><small>Release</small>"]:::neutral
    n115["Version 0.13.0<br/><small>Release</small>"]:::neutral
    n116["Version 0.14.0<br/><small>Release</small>"]:::neutral
    n117["Version 0.15.0<br/><small>Release</small>"]:::neutral
    n118["Version 0.16.0<br/><small>Release</small>"]:::neutral
    n119["Version 0.17.0<br/><small>Release</small>"]:::neutral
    n120["Version 0.18.0<br/><small>Release</small>"]:::neutral
    n121["Version 0.18.1<br/><small>Release</small>"]:::neutral
    n122["Version 0.19.0<br/><small>Release</small>"]:::neutral
    n123["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n124["Version 0.20.0<br/><small>Release</small>"]:::neutral
    n125["Version 0.21.0<br/><small>Release</small>"]:::neutral
    n126["Version 0.22.0<br/><small>Release</small>"]:::neutral
    n127["Version 0.22.1<br/><small>Release</small>"]:::neutral
    n128["Version 0.22.2<br/><small>Release</small>"]:::neutral
    n129["Version 0.22.3<br/><small>Release</small>"]:::neutral
    n130["Version 0.23.0<br/><small>Release</small>"]:::neutral
    n131["Version 0.24.0<br/><small>Release</small>"]:::neutral
    n132["Version 0.25.0<br/><small>Release</small>"]:::neutral
    n133["Version 0.26.0<br/><small>Release</small>"]:::neutral
    n134["Version 0.27.0<br/><small>Release</small>"]:::neutral
    n135["Version 0.28.0<br/><small>Release</small>"]:::neutral
    n136["Version 0.29.0<br/><small>Release</small>"]:::neutral
    n137["Version 0.29.1<br/><small>Release</small>"]:::neutral
    n138["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n139["Version 0.30.0<br/><small>Release</small>"]:::neutral
    n140["Version 0.31.0<br/><small>Release</small>"]:::neutral
    n141["Version 0.32.0<br/><small>Release</small>"]:::neutral
    n142["Version 0.33.0<br/><small>Release</small>"]:::neutral
    n143["Version 0.34.0<br/><small>Release</small>"]:::neutral
    n144["Version 0.35.0<br/><small>Release</small>"]:::neutral
    n145["Version 0.36.0<br/><small>Release</small>"]:::neutral
    n146["Version 0.36.1<br/><small>Release</small>"]:::neutral
    n147["Version 0.37.0<br/><small>Release</small>"]:::neutral
    n148["Version 0.38.0<br/><small>Release</small>"]:::neutral
    n149["Version 0.39.0<br/><small>Release</small>"]:::neutral
    n150["Version 0.39.1<br/><small>Release</small>"]:::neutral
    n151["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n152["Version 0.40.0<br/><small>Release</small>"]:::neutral
    n153["Version 0.41.0<br/><small>Release</small>"]:::neutral
    n154["Version 0.41.1<br/><small>Release</small>"]:::neutral
    n155["Version 0.42.0<br/><small>Release</small>"]:::neutral
    n156["Version 0.43.0<br/><small>Release</small>"]:::neutral
    n157["Version 0.44.0<br/><small>Release</small>"]:::neutral
    n158["Version 0.45.0<br/><small>Release</small>"]:::neutral
    n159["Version 0.46.0<br/><small>Release</small>"]:::neutral
    n160["Version 0.46.1<br/><small>Release</small>"]:::neutral
    n161["Version 0.47.0<br/><small>Release</small>"]:::neutral
    n162["Version 0.48.0<br/><small>Release</small>"]:::neutral
    n163["Version 0.49.0<br/><small>Release</small>"]:::neutral
    n164["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n165["Version 0.50.0<br/><small>Release</small>"]:::neutral
    n166["Version 0.51.0<br/><small>Release</small>"]:::neutral
    n167["Version 0.52.0<br/><small>Release</small>"]:::neutral
    n168["Version 0.53.0<br/><small>Release</small>"]:::neutral
    n169["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n170["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n171["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n172["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph repository["Standard library · Repositories on GitHub"]
    n173["The automatic merge<br/><small>Port</small>"]:::neutral
    n174["The automatic merge, by GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n175["The automatic merge, in a session of Claude Code<br/><small>Implementation</small>"]:::neutral
    n176["The branches<br/><small>Port</small>"]:::neutral
    n177["Branches kept in memory<br/><small>Function</small>"]:::held
    n178["The branches a scenario keeps<br/><small>Port</small>"]:::neutral
    n179["An environment compared with its settings<br/><small>Function</small>"]:::held
    n180["The parts of an environment<br/><small>Vocabulary</small>"]:::neutral
    n181["The artefact that keeps a shipment's evidence<br/><small>Decision</small>"]:::neutral
    n182["Git's branches<br/><small>Implementation</small>"]:::neutral
    n183["Git's command line<br/><small>Standard</small>"]:::neutral
    n184["GitHub's ways of asking a merge once it holds<br/><small>Standard</small>"]:::neutral
    n185["GitHub's pull requests, by its command line<br/><small>Implementation</small>"]:::neutral
    n186["GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n187["GitHub's command line, for runs<br/><small>Implementation</small>"]:::neutral
    n188["GitHub's history of a path<br/><small>Standard</small>"]:::neutral
    n189["A site on GitHub Pages<br/><small>Standard</small>"]:::neutral
    n190["GitHub's API for pull requests<br/><small>Standard</small>"]:::neutral
    n191["GitHub's API for a repository<br/><small>Standard</small>"]:::neutral
    n192["GitHub's runs and attestations<br/><small>Standard</small>"]:::neutral
    n193["A project's history on GitHub<br/><small>Function</small>"]:::held
    n194["A page carries its day; its history is where the repository keeps it<br/><small>Architecture decision</small>"]:::held
    n195["Where an identity is kept<br/><small>Vocabulary</small>"]:::neutral
    n196["Merged by a person<br/><small>Function</small>"]:::held
    n197["Merged once it holds, unless people decided<br/><small>Function</small>"]:::held
    n198["Merged when it holds<br/><small>Function</small>"]:::held
    n199["How GitHub merges a pull request<br/><small>Vocabulary</small>"]:::neutral
    n200["How a pull request is merged<br/><small>Port</small>"]:::neutral
    n201["How a pull request merges is a strategy<br/><small>Architecture decision</small>"]:::held
    n202["Where a project is on GitHub<br/><small>Port</small>"]:::neutral
    n203["Pull requests<br/><small>Port</small>"]:::neutral
    n204["Pull requests kept in memory<br/><small>Function</small>"]:::held
    n205["The pull requests a scenario keeps<br/><small>Port</small>"]:::neutral
    n206["A repository on GitHub<br/><small>Port</small>"]:::neutral
    n207["A repository compared with its settings<br/><small>Function</small>"]:::held
    n208["A repository kept in memory<br/><small>Function</small>"]:::held
    n209["The repositories a scenario keeps<br/><small>Port</small>"]:::neutral
    n210["The parts of a repository's settings<br/><small>Vocabulary</small>"]:::neutral
    n211["A repository is set by its project's graph<br/><small>Architecture decision</small>"]:::held
    n212["The runs of a repository<br/><small>Port</small>"]:::neutral
    n213["What a run kept comes back by a pull request<br/><small>Architecture decision</small>"]:::held
    n214["Runs kept in memory<br/><small>Function</small>"]:::held
    n215["The runs a scenario keeps<br/><small>Port</small>"]:::neutral
  end
  subgraph running["Standard library · Running"]
    n216["A clock stopped<br/><small>Function</small>"]:::held
    n217["Serving HTTP<br/><small>Port</small>"]:::neutral
    n218["Lines kept<br/><small>Function</small>"]:::held
    n219["The lines printed<br/><small>Port</small>"]:::neutral
    n220["Printing as it goes<br/><small>Port</small>"]:::neutral
    n221["The machine's clock<br/><small>Implementation</small>"]:::neutral
    n222["The machine's timers<br/><small>Implementation</small>"]:::held
    n223["A server of Node.js<br/><small>Implementation</small>"]:::neutral
    n224["A command that keeps running asks the machine through ports<br/><small>Architecture decision</small>"]:::held
    n225["What a realization of this module says<br/><small>Message catalog</small>"]:::neutral
    n226["The instant of the scenarios<br/><small>Decision</small>"]:::neutral
    n227["A server in memory<br/><small>Function</small>"]:::held
    n228["The server asked<br/><small>Port</small>"]:::neutral
    n229["The standard output<br/><small>Implementation</small>"]:::neutral
    n230["The clock<br/><small>Port</small>"]:::neutral
    n231["Timers<br/><small>Port</small>"]:::neutral
  end
  subgraph scenarios["Standard library · Scenarios"]
    n232["Each way of merging where it is played<br/><small>Technical choice</small>"]:::held
    n233["Who calls, kept in memory<br/><small>Scenario</small>"]:::held
    n234["The device, in memory<br/><small>Scenario</small>"]:::held
    n235["Seeded draws keep their promise<br/><small>Scenario</small>"]:::held
    n236["Every way of merging is played<br/><small>Architecture decision</small>"]:::held
    n237["An environment kept in memory<br/><small>Scenario</small>"]:::held
    n238["The formats of the scenarios<br/><small>Technical choice</small>"]:::held
    n239["The scenarios' history, on GitHub<br/><small>Technical choice</small>"]:::held
    n240["A project's history on GitHub<br/><small>Scenario</small>"]:::held
    n241["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n242["In memory<br/><small>Technical choice</small>"]:::held
    n243["The languages read by the engine<br/><small>Scenario</small>"]:::held
    n244["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
    n245["Merged by a person, played<br/><small>Scenario</small>"]:::held
    n246["A pull request merged once it holds<br/><small>Scenario</small>"]:::held
    n247["Merged unless people decided, played<br/><small>Scenario</small>"]:::held
    n248["Merged when it holds, played<br/><small>Scenario</small>"]:::held
    n249["Merged by a person<br/><small>Environment</small>"]:::neutral
    n250["What the scenarios of merging check<br/><small>Message catalog</small>"]:::neutral
    n251["Ways of merging, played<br/><small>Decision</small>"]:::neutral
    n252["Documents without a format<br/><small>Scenario</small>"]:::held
    n253["A version carried across the projects<br/><small>Scenario</small>"]:::held
    n254["A pull request opened<br/><small>Scenario</small>"]:::held
    n255["Read by the engine that builds<br/><small>Technical choice</small>"]:::held
    n256["A repository kept in memory<br/><small>Scenario</small>"]:::held
    n257["Running, in memory<br/><small>Scenario</small>"]:::held
    n258["A run brought back only when GitHub attests it<br/><small>Scenario</small>"]:::held
    n259["Where the scenarios' runs are brought back from<br/><small>Function</small>"]:::held
    n260["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n261["A command's line, in the scenarios<br/><small>Decision</small>"]:::neutral
    n262["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n263["The language of the library's scenarios<br/><small>Decision</small>"]:::neutral
    n264["Where the scenarios' project is on GitHub<br/><small>Function</small>"]:::held
    n265["How the scenarios' versions are carried<br/><small>Function</small>"]:::held
    n266["How the scenarios' pull requests are opened<br/><small>Function</small>"]:::held
    n267["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n268["How the scenarios' site is made<br/><small>Function</small>"]:::held
    n269["A site made from its projects<br/><small>Scenario</small>"]:::held
    n270["Test<br/><small>Environment</small>"]:::neutral
    n271["The tooling, in memory<br/><small>Scenario</small>"]:::held
    n272["Waiting on the machine<br/><small>Technical choice</small>"]:::held
    n273["Merged when it holds<br/><small>Environment</small>"]:::neutral
    n274["Merged when it holds, where it is played<br/><small>Technical choice</small>"]:::held
    n275["Without formats<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Standard library · SDLC"]
    n276["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n277["Its data reviewed<br/><small>Obligation</small>"]:::neutral
    n278["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n279["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n280["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n281["The next version<br/><small>Shipment</small>"]:::unknown
    n282["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n283["The npm workflow<br/><small>Artefact</small>"]:::unknown
    n284["On npm<br/><small>Shipment</small>"]:::unknown
    n285["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n286["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n287["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n288["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n289["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n290["Its rules held<br/><small>Obligation</small>"]:::neutral
    n291["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n292["What it states, published<br/><small>Obligation</small>"]:::neutral
    n293["The standard library<br/><small>Artefact</small>"]:::unknown
    n294["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph system["Standard library · System"]
    n295["Exit status<br/><small>Standard</small>"]:::neutral
    n296["Node.js process arguments<br/><small>Standard</small>"]:::neutral
    n297["Node.js command line and child processes<br/><small>Standard</small>"]:::neutral
    n298["Node.js character encodings<br/><small>Standard</small>"]:::neutral
    n299["Node.js events<br/><small>Standard</small>"]:::neutral
    n300["Node.js module specifiers<br/><small>Standard</small>"]:::neutral
    n301["Node.js process and console<br/><small>Standard</small>"]:::neutral
    n302["npm's command line<br/><small>Standard</small>"]:::neutral
    n303["npm's manifest<br/><small>Standard</small>"]:::neutral
    n304["POSIX signals and errors<br/><small>Standard</small>"]:::neutral
  end
  subgraph taken["Standard library · What it takes"]
    n305["Browser<br/><small>Environment</small>"]:::neutral
    n306["commands<br/><small>Package</small>"]:::neutral
    n307["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n308["documents<br/><small>Package</small>"]:::neutral
    n309["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n310["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n311["Local<br/><small>Environment</small>"]:::neutral
    n312["npm<br/><small>Package</small>"]:::neutral
    n313["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n314["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n315["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph text["Standard library · Text"]
    n316["Positions in a file<br/><small>Standard</small>"]:::neutral
    n317["Characters that do not show<br/><small>Standard</small>"]:::neutral
    n318["JSON formatting<br/><small>Decision</small>"]:::neutral
    n319["Text file<br/><small>Standard</small>"]:::neutral
    n320["Unified differences<br/><small>Standard</small>"]:::neutral
  end
  subgraph tooling["Standard library · Tooling"]
    n321["Formats of an answer<br/><small>Port</small>"]:::neutral
    n322["Documents in JSON<br/><small>Function</small>"]:::held
    n323["A browser kept in memory<br/><small>Function</small>"]:::held
    n324["Browser script<br/><small>Port</small>"]:::neutral
    n325["The language the library's commands and tools speak in.<br/><small>Decision</small>"]:::neutral
    n326["A command's line, read<br/><small>Function</small>"]:::held
    n327["Commands, their lines read and their answers written<br/><small>Function</small>"]:::held
    n328["Commands run in the engine<br/><small>Implementation</small>"]:::neutral
    n329["Where the earlier versions are read<br/><small>Port</small>"]:::neutral
    n330["Project files<br/><small>Port</small>"]:::neutral
    n331["Files kept in memory<br/><small>Function</small>"]:::held
    n332["Files written<br/><small>Port</small>"]:::neutral
    n333["Headless browser<br/><small>Port</small>"]:::neutral
    n334["Chromium without a screen<br/><small>Decision</small>"]:::neutral
    n335["What std's exposures say of a line<br/><small>Message catalog</small>"]:::neutral
    n336["Long options<br/><small>Standard</small>"]:::neutral
    n337["The machine's files<br/><small>Implementation</small>"]:::neutral
    n338["What the machine must also have<br/><small>Port</small>"]:::neutral
    n339["Node's command line<br/><small>Implementation</small>"]:::neutral
    n340["Programs run by Node<br/><small>Implementation</small>"]:::neutral
    n341["The sources of each origin<br/><small>Port</small>"]:::neutral
    n342["Where a package comes from<br/><small>Vocabulary</small>"]:::neutral
    n343["Where a package comes from<br/><small>Port</small>"]:::neutral
    n344["Playwright's API<br/><small>Standard</small>"]:::neutral
    n345["Chromium, driven by Playwright<br/><small>Implementation</small>"]:::neutral
    n346["Playwright's browser, installed<br/><small>Implementation</small>"]:::neutral
    n347["Playwright<br/><small>Package</small>"]:::held
    n348["Commands of a program<br/><small>Port</small>"]:::neutral
    n349["Programs run<br/><small>Port</small>"]:::neutral
    n350["Programs run in memory<br/><small>Function</small>"]:::held
    n351["The programs a scenario keeps: the file it says a program writes is written when that program runs.<br/><small>Port</small>"]:::neutral
    n352["What repairs a project<br/><small>Port</small>"]:::neutral
    n353["The options of every command<br/><small>Decision</small>"]:::neutral
    n354["The SDLC's tooling is realized once<br/><small>Architecture decision</small>"]:::held
    n355["What the library's tools say<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph typescript["Standard library · TypeScript"]
    n356["List on several lines<br/><small>Syntax element</small>"]:::held
    n357["Type assertion<br/><small>Syntax element</small>"]:::held
    n358["Assignment<br/><small>Syntax element</small>"]:::held
    n359["Async function of a block<br/><small>Syntax element</small>"]:::held
    n360["Waiting<br/><small>Syntax element</small>"]:::held
    n361["Call<br/><small>Syntax element</small>"]:::held
    n362["Constant<br/><small>Syntax element</small>"]:::held
    n363["Default import<br/><small>Syntax element</small>"]:::held
    n364["Documentation comment<br/><small>Syntax element</small>"]:::held
    n365["Export<br/><small>Syntax element</small>"]:::held
    n366["Condition<br/><small>Syntax element</small>"]:::held
    n367["List on one line<br/><small>Syntax element</small>"]:::held
    n368["Comment<br/><small>Syntax element</small>"]:::held
    n369["Property access<br/><small>Syntax element</small>"]:::held
    n370["Title of a module<br/><small>Syntax element</small>"]:::held
    n371["Import of names<br/><small>Syntax element</small>"]:::held
    n372["Object on several lines<br/><small>Syntax element</small>"]:::held
    n373["Object<br/><small>Syntax element</small>"]:::held
    n374["Object type<br/><small>Syntax element</small>"]:::held
    n375["Optional property access<br/><small>Syntax element</small>"]:::held
    n376["Optional property of a type<br/><small>Syntax element</small>"]:::held
    n377["Group<br/><small>Syntax element</small>"]:::held
    n378["Property<br/><small>Syntax element</small>"]:::held
    n379["Strict inequality<br/><small>Syntax element</small>"]:::held
    n380["Text<br/><small>Syntax element</small>"]:::held
    n381["The syntax of the programs written in TypeScript<br/><small>Standard</small>"]:::neutral
    n382["Union type<br/><small>Syntax element</small>"]:::held
  end
  subgraph web["Standard library · Web"]
    n383["CSSOM View<br/><small>Standard</small>"]:::neutral
    n384["HTTP<br/><small>Standard</small>"]:::neutral
    n385["Media Queries Level 5<br/><small>Standard</small>"]:::neutral
    n386["Media types<br/><small>Standard</small>"]:::neutral
    n387["Screen Wake Lock API<br/><small>Standard</small>"]:::neutral
    n388["Server-sent events<br/><small>Standard</small>"]:::neutral
    n389["UI events<br/><small>Standard</small>"]:::neutral
    n390["URI<br/><small>Standard</small>"]:::neutral
    n391["Web Audio API<br/><small>Standard</small>"]:::neutral
    n392["Web Speech API<br/><small>Standard</small>"]:::neutral
  end
  n0 -->|Serves| n102
  n2 -->|Serves| n102
  n2 -->|Implements| n5
  n3 -->|Implements| n5
  n4 -->|Serves| n102
  n4 -->|Applied by| n5
  n4 -->|Applied by| n3
  n4 -->|Applied by| n2
  n6 -->|Serves| n102
  n7 -->|Serves| n102
  n8 -->|Serves| n107
  n9 -->|Serves| n107
  n9 -->|Depends on| n29
  n9 -->|Depends on| n8
  n10 -->|Serves| n107
  n10 -->|Depends on| n9
  n11 -->|Serves| n107
  n11 -->|Depends on| n31
  n12 -->|Serves| n104
  n13 -->|Serves| n104
  n14 -->|Serves| n104
  n15 -->|Serves| n107
  n15 -->|Depends on| n13
  n15 -->|Depends on| n14
  n15 -->|Depends on| n29
  n15 -->|Depends on| n8
  n16 -->|Serves| n104
  n17 -->|Serves| n103
  n17 -->|Part of| n21
  n17 -->|For| n6
  n17 -->|Depends on| n18
  n17 -->|Depends on| n212
  n17 -->|Depends on| n41
  n17 -->|Depends on| n20
  n17 -->|Depends on| n295
  n17 -->|Depends on| n8
  n17 -->|Depends on| n10
  n17 -->|Depends on| n304
  n19 -->|Serves| n103
  n19 -->|Applied by| n21
  n19 -->|Applied by| n24
  n19 -->|Applied by| n23
  n19 -->|Applied by| n25
  n19 -->|Applied by| n77
  n20 -->|Written in| n325
  n21 -->|Depends on| n348
  n22 -->|Serves| n103
  n22 -->|Part of| n21
  n22 -->|For| n6
  n22 -->|Depends on| n28
  n22 -->|Depends on| n330
  n22 -->|Depends on| n349
  n22 -->|Depends on| n189
  n22 -->|Depends on| n20
  n22 -->|Depends on| n295
  n22 -->|Depends on| n304
  n22 -->|Depends on| n10
  n22 -->|Depends on| n11
  n22 -->|Depends on| n8
  n23 -->|Serves| n103
  n23 -->|Part of| n21
  n23 -->|For| n6
  n23 -->|Depends on| n27
  n23 -->|Depends on| n176
  n23 -->|Depends on| n203
  n23 -->|Depends on| n20
  n23 -->|Depends on| n295
  n23 -->|Depends on| n8
  n23 -->|Depends on| n304
  n23 -->|Depends on| n10
  n23 -->|Depends on| n11
  n24 -->|Serves| n103
  n24 -->|Part of| n21
  n24 -->|For| n6
  n24 -->|Depends on| n27
  n24 -->|Depends on| n176
  n24 -->|Depends on| n203
  n24 -->|Depends on| n200
  n24 -->|Depends on| n20
  n24 -->|Depends on| n295
  n24 -->|Depends on| n8
  n24 -->|Depends on| n304
  n24 -->|Depends on| n10
  n25 -->|Serves| n103
  n25 -->|Part of| n21
  n25 -->|For| n6
  n25 -->|Depends on| n26
  n25 -->|Depends on| n330
  n25 -->|Depends on| n349
  n25 -->|Depends on| n20
  n25 -->|Depends on| n295
  n25 -->|Depends on| n9
  n25 -->|Depends on| n304
  n25 -->|Depends on| n10
  n29 -->|Serves| n104
  n30 -->|Serves| n104
  n31 -->|Serves| n104
  n32 -->|Serves| n104
  n33 -->|Serves| n104
  n34 -->|Serves| n106
  n34 -->|Applied by| n46
  n34 -->|Applied by| n43
  n34 -->|Applied by| n42
  n34 -->|Applied by| n40
  n34 -->|Applied by| n41
  n34 -->|Applied by| n37
  n34 -->|Applied by| n38
  n34 -->|Applied by| n36
  n34 -->|Applied by| n39
  n34 -->|Applied by| n44
  n35 -->|Written in| n325
  n36 -->|Serves| n106
  n36 -->|Implements| n41
  n36 -->|Implements| n38
  n36 -->|Depends on| n8
  n37 -->|Implements| n41
  n37 -->|Depends on| n35
  n40 -->|Implements| n46
  n40 -->|Depends on| n43
  n40 -->|Depends on| n35
  n42 -->|Implements| n46
  n42 -->|Depends on| n35
  n44 -->|Implements| n39
  n44 -->|Depends on| n35
  n45 -->|Serves| n104
  n47 -->|Serves| n104
  n48 -->|Serves| n104
  n49 -->|Serves| n104
  n50 -->|Serves| n104
  n51 -->|Serves| n104
  n52 -->|Defined by| n51
  n52 -->|Queries written in| n55
  n52 -->|Read by| n39
  n53 -->|Defined by| n48
  n53 -->|Queries written in| n55
  n53 -->|Read by| n39
  n54 -->|Defined by| n49
  n54 -->|Queries written in| n55
  n54 -->|Read by| n39
  n56 -->|Defined by| n29
  n56 -->|Queries written in| n55
  n56 -->|Read by| n39
  n56 -->|Watches the globals| n59
  n57 -->|Serves| n104
  n58 -->|Serves| n104
  n60 -->|Serves| n104
  n61 -->|Defined by| n60
  n61 -->|Queries written in| n55
  n61 -->|Read by| n39
  n62 -->|Serves| n104
  n63 -->|Serves| n104
  n64 -->|Written with| n69
  n64 -->|Serves| n104
  n65 -->|Serves| n104
  n67 -->|Written with| n69
  n67 -->|Serves| n104
  n68 -->|Serves| n104
  n69 -->|Written in| n66
  n70 -->|Serves| n109
  n71 -->|Serves| n109
  n72 -->|Serves| n106
  n73 -->|Serves| n109
  n74 -->|Serves| n105
  n75 -->|Serves| n105
  n76 -->|Serves| n105
  n77 -->|Serves| n105
  n78 -->|Serves| n105
  n79 -->|Serves| n105
  n80 -->|Serves| n105
  n82 -->|Implements| n95
  n82 -->|Implements| n96
  n83 -->|Implements| n81
  n83 -->|Depends on| n67
  n84 -->|Implements| n90
  n85 -->|Implements| n93
  n85 -->|Depends on| n389
  n86 -->|Implements| n94
  n87 -->|Implements| n98
  n87 -->|Depends on| n63
  n87 -->|Depends on| n392
  n88 -->|Implements| n95
  n88 -->|Depends on| n387
  n89 -->|Serves| n106
  n89 -->|Applied by| n94
  n89 -->|Applied by| n86
  n89 -->|Applied by| n92
  n89 -->|Applied by| n90
  n89 -->|Applied by| n84
  n89 -->|Applied by| n98
  n89 -->|Applied by| n87
  n89 -->|Applied by| n101
  n89 -->|Applied by| n97
  n89 -->|Applied by| n95
  n89 -->|Applied by| n88
  n89 -->|Applied by| n82
  n89 -->|Applied by| n96
  n89 -->|Applied by| n81
  n89 -->|Applied by| n83
  n89 -->|Applied by| n91
  n89 -->|Applied by| n100
  n91 -->|Implements| n81
  n91 -->|Implements| n100
  n91 -->|Depends on| n8
  n92 -->|Implements| n94
  n99 -->|Serves| n106
  n99 -->|Applied by| n93
  n99 -->|Applied by| n85
  n101 -->|Implements| n98
  n101 -->|Implements| n97
  n110 -->|Serves| n104
  n110 -->|Serves| n105
  n110 -->|Serves| n106
  n110 -->|Serves| n107
  n111 -->|Serves| n104
  n111 -->|Serves| n105
  n111 -->|Serves| n106
  n111 -->|Serves| n107
  n111 -->|Serves| n108
  n112 -->|Serves| n104
  n112 -->|Serves| n105
  n112 -->|Serves| n106
  n112 -->|Serves| n107
  n112 -->|Serves| n108
  n113 -->|Serves| n104
  n113 -->|Serves| n105
  n113 -->|Serves| n106
  n113 -->|Serves| n107
  n113 -->|Serves| n108
  n114 -->|Serves| n104
  n114 -->|Serves| n105
  n114 -->|Serves| n106
  n114 -->|Serves| n107
  n114 -->|Serves| n108
  n115 -->|Serves| n104
  n115 -->|Serves| n105
  n115 -->|Serves| n106
  n115 -->|Serves| n107
  n115 -->|Serves| n108
  n116 -->|Serves| n104
  n116 -->|Serves| n105
  n116 -->|Serves| n106
  n116 -->|Serves| n107
  n116 -->|Serves| n108
  n117 -->|Serves| n104
  n117 -->|Serves| n105
  n117 -->|Serves| n106
  n117 -->|Serves| n107
  n117 -->|Serves| n108
  n118 -->|Serves| n104
  n118 -->|Serves| n105
  n118 -->|Serves| n106
  n118 -->|Serves| n107
  n118 -->|Serves| n108
  n118 -->|Serves| n109
  n119 -->|Serves| n104
  n119 -->|Serves| n105
  n119 -->|Serves| n106
  n119 -->|Serves| n107
  n119 -->|Serves| n108
  n119 -->|Serves| n109
  n120 -->|Serves| n104
  n120 -->|Serves| n105
  n120 -->|Serves| n106
  n120 -->|Serves| n107
  n120 -->|Serves| n108
  n120 -->|Serves| n109
  n121 -->|Serves| n104
  n121 -->|Serves| n105
  n121 -->|Serves| n106
  n121 -->|Serves| n107
  n121 -->|Serves| n108
  n121 -->|Serves| n109
  n122 -->|Serves| n104
  n122 -->|Serves| n105
  n122 -->|Serves| n106
  n122 -->|Serves| n107
  n122 -->|Serves| n108
  n122 -->|Serves| n109
  n123 -->|Serves| n104
  n123 -->|Serves| n105
  n123 -->|Serves| n106
  n123 -->|Serves| n107
  n124 -->|Serves| n104
  n124 -->|Serves| n105
  n124 -->|Serves| n106
  n124 -->|Serves| n107
  n124 -->|Serves| n108
  n124 -->|Serves| n109
  n125 -->|Serves| n104
  n125 -->|Serves| n105
  n125 -->|Serves| n106
  n125 -->|Serves| n107
  n125 -->|Serves| n108
  n125 -->|Serves| n109
  n126 -->|Serves| n103
  n126 -->|Serves| n104
  n126 -->|Serves| n105
  n126 -->|Serves| n106
  n126 -->|Serves| n107
  n126 -->|Serves| n108
  n126 -->|Serves| n109
  n127 -->|Serves| n103
  n127 -->|Serves| n104
  n127 -->|Serves| n105
  n127 -->|Serves| n106
  n127 -->|Serves| n107
  n127 -->|Serves| n108
  n127 -->|Serves| n109
  n128 -->|Serves| n103
  n128 -->|Serves| n104
  n128 -->|Serves| n105
  n128 -->|Serves| n106
  n128 -->|Serves| n107
  n128 -->|Serves| n108
  n128 -->|Serves| n109
  n129 -->|Serves| n103
  n129 -->|Serves| n104
  n129 -->|Serves| n105
  n129 -->|Serves| n106
  n129 -->|Serves| n107
  n129 -->|Serves| n108
  n129 -->|Serves| n109
  n130 -->|Serves| n103
  n130 -->|Serves| n104
  n130 -->|Serves| n105
  n130 -->|Serves| n106
  n130 -->|Serves| n107
  n130 -->|Serves| n108
  n130 -->|Serves| n109
  n131 -->|Serves| n103
  n131 -->|Serves| n104
  n131 -->|Serves| n105
  n131 -->|Serves| n106
  n131 -->|Serves| n107
  n131 -->|Serves| n108
  n131 -->|Serves| n109
  n132 -->|Serves| n103
  n132 -->|Serves| n104
  n132 -->|Serves| n105
  n132 -->|Serves| n106
  n132 -->|Serves| n107
  n132 -->|Serves| n108
  n132 -->|Serves| n109
  n133 -->|Serves| n103
  n133 -->|Serves| n104
  n133 -->|Serves| n105
  n133 -->|Serves| n106
  n133 -->|Serves| n107
  n133 -->|Serves| n108
  n133 -->|Serves| n109
  n134 -->|Serves| n103
  n134 -->|Serves| n104
  n134 -->|Serves| n105
  n134 -->|Serves| n106
  n134 -->|Serves| n107
  n134 -->|Serves| n108
  n134 -->|Serves| n109
  n135 -->|Serves| n103
  n135 -->|Serves| n104
  n135 -->|Serves| n105
  n135 -->|Serves| n106
  n135 -->|Serves| n107
  n135 -->|Serves| n108
  n135 -->|Serves| n109
  n136 -->|Serves| n103
  n136 -->|Serves| n104
  n136 -->|Serves| n105
  n136 -->|Serves| n106
  n136 -->|Serves| n107
  n136 -->|Serves| n108
  n136 -->|Serves| n109
  n137 -->|Serves| n103
  n137 -->|Serves| n104
  n137 -->|Serves| n105
  n137 -->|Serves| n106
  n137 -->|Serves| n107
  n137 -->|Serves| n108
  n137 -->|Serves| n109
  n138 -->|Serves| n104
  n138 -->|Serves| n105
  n138 -->|Serves| n106
  n138 -->|Serves| n107
  n139 -->|Serves| n103
  n139 -->|Serves| n104
  n139 -->|Serves| n105
  n139 -->|Serves| n106
  n139 -->|Serves| n107
  n139 -->|Serves| n108
  n139 -->|Serves| n109
  n140 -->|Serves| n103
  n140 -->|Serves| n104
  n140 -->|Serves| n105
  n140 -->|Serves| n106
  n140 -->|Serves| n107
  n140 -->|Serves| n108
  n140 -->|Serves| n109
  n141 -->|Serves| n103
  n141 -->|Serves| n104
  n141 -->|Serves| n105
  n141 -->|Serves| n106
  n141 -->|Serves| n107
  n141 -->|Serves| n108
  n141 -->|Serves| n109
  n142 -->|Serves| n103
  n142 -->|Serves| n104
  n142 -->|Serves| n105
  n142 -->|Serves| n106
  n142 -->|Serves| n107
  n142 -->|Serves| n108
  n142 -->|Serves| n109
  n143 -->|Serves| n103
  n143 -->|Serves| n104
  n143 -->|Serves| n105
  n143 -->|Serves| n106
  n143 -->|Serves| n107
  n143 -->|Serves| n108
  n143 -->|Serves| n109
  n144 -->|Serves| n102
  n144 -->|Serves| n103
  n144 -->|Serves| n104
  n144 -->|Serves| n105
  n144 -->|Serves| n106
  n144 -->|Serves| n107
  n144 -->|Serves| n108
  n144 -->|Serves| n109
  n145 -->|Serves| n102
  n145 -->|Serves| n103
  n145 -->|Serves| n104
  n145 -->|Serves| n105
  n145 -->|Serves| n106
  n145 -->|Serves| n107
  n145 -->|Serves| n108
  n145 -->|Serves| n109
  n146 -->|Serves| n102
  n146 -->|Serves| n103
  n146 -->|Serves| n104
  n146 -->|Serves| n105
  n146 -->|Serves| n106
  n146 -->|Serves| n107
  n146 -->|Serves| n108
  n146 -->|Serves| n109
  n147 -->|Serves| n102
  n147 -->|Serves| n103
  n147 -->|Serves| n104
  n147 -->|Serves| n105
  n147 -->|Serves| n106
  n147 -->|Serves| n107
  n147 -->|Serves| n108
  n147 -->|Serves| n109
  n148 -->|Serves| n102
  n148 -->|Serves| n103
  n148 -->|Serves| n104
  n148 -->|Serves| n105
  n148 -->|Serves| n106
  n148 -->|Serves| n107
  n148 -->|Serves| n108
  n148 -->|Serves| n109
  n149 -->|Serves| n102
  n149 -->|Serves| n103
  n149 -->|Serves| n104
  n149 -->|Serves| n105
  n149 -->|Serves| n106
  n149 -->|Serves| n107
  n149 -->|Serves| n108
  n149 -->|Serves| n109
  n150 -->|Serves| n102
  n150 -->|Serves| n103
  n150 -->|Serves| n104
  n150 -->|Serves| n105
  n150 -->|Serves| n106
  n150 -->|Serves| n107
  n150 -->|Serves| n108
  n150 -->|Serves| n109
  n151 -->|Serves| n104
  n151 -->|Serves| n105
  n151 -->|Serves| n106
  n151 -->|Serves| n107
  n152 -->|Serves| n102
  n152 -->|Serves| n103
  n152 -->|Serves| n104
  n152 -->|Serves| n105
  n152 -->|Serves| n106
  n152 -->|Serves| n107
  n152 -->|Serves| n108
  n152 -->|Serves| n109
  n153 -->|Serves| n102
  n153 -->|Serves| n103
  n153 -->|Serves| n104
  n153 -->|Serves| n105
  n153 -->|Serves| n106
  n153 -->|Serves| n107
  n153 -->|Serves| n108
  n153 -->|Serves| n109
  n154 -->|Serves| n102
  n154 -->|Serves| n103
  n154 -->|Serves| n104
  n154 -->|Serves| n105
  n154 -->|Serves| n106
  n154 -->|Serves| n107
  n154 -->|Serves| n108
  n154 -->|Serves| n109
  n155 -->|Serves| n102
  n155 -->|Serves| n103
  n155 -->|Serves| n104
  n155 -->|Serves| n105
  n155 -->|Serves| n106
  n155 -->|Serves| n107
  n155 -->|Serves| n108
  n155 -->|Serves| n109
  n156 -->|Serves| n102
  n156 -->|Serves| n103
  n156 -->|Serves| n104
  n156 -->|Serves| n105
  n156 -->|Serves| n106
  n156 -->|Serves| n107
  n156 -->|Serves| n108
  n156 -->|Serves| n109
  n157 -->|Serves| n102
  n157 -->|Serves| n103
  n157 -->|Serves| n104
  n157 -->|Serves| n105
  n157 -->|Serves| n106
  n157 -->|Serves| n107
  n157 -->|Serves| n108
  n157 -->|Serves| n109
  n158 -->|Serves| n102
  n158 -->|Serves| n103
  n158 -->|Serves| n104
  n158 -->|Serves| n105
  n158 -->|Serves| n106
  n158 -->|Serves| n107
  n158 -->|Serves| n108
  n158 -->|Serves| n109
  n159 -->|Serves| n102
  n159 -->|Serves| n103
  n159 -->|Serves| n104
  n159 -->|Serves| n105
  n159 -->|Serves| n106
  n159 -->|Serves| n107
  n159 -->|Serves| n108
  n159 -->|Serves| n109
  n160 -->|Serves| n102
  n160 -->|Serves| n103
  n160 -->|Serves| n104
  n160 -->|Serves| n105
  n160 -->|Serves| n106
  n160 -->|Serves| n107
  n160 -->|Serves| n108
  n160 -->|Serves| n109
  n161 -->|Serves| n102
  n161 -->|Serves| n103
  n161 -->|Serves| n104
  n161 -->|Serves| n105
  n161 -->|Serves| n106
  n161 -->|Serves| n107
  n161 -->|Serves| n108
  n161 -->|Serves| n109
  n162 -->|Serves| n102
  n162 -->|Serves| n103
  n162 -->|Serves| n104
  n162 -->|Serves| n105
  n162 -->|Serves| n106
  n162 -->|Serves| n107
  n162 -->|Serves| n108
  n162 -->|Serves| n109
  n163 -->|Serves| n102
  n163 -->|Serves| n103
  n163 -->|Serves| n104
  n163 -->|Serves| n105
  n163 -->|Serves| n106
  n163 -->|Serves| n107
  n163 -->|Serves| n108
  n163 -->|Serves| n109
  n164 -->|Serves| n104
  n164 -->|Serves| n105
  n164 -->|Serves| n106
  n164 -->|Serves| n107
  n165 -->|Serves| n102
  n165 -->|Serves| n103
  n165 -->|Serves| n104
  n165 -->|Serves| n105
  n165 -->|Serves| n106
  n165 -->|Serves| n107
  n165 -->|Serves| n108
  n165 -->|Serves| n109
  n166 -->|Serves| n102
  n166 -->|Serves| n103
  n166 -->|Serves| n104
  n166 -->|Serves| n105
  n166 -->|Serves| n106
  n166 -->|Serves| n107
  n166 -->|Serves| n108
  n166 -->|Serves| n109
  n167 -->|Serves| n102
  n167 -->|Serves| n103
  n167 -->|Serves| n104
  n167 -->|Serves| n105
  n167 -->|Serves| n106
  n167 -->|Serves| n107
  n167 -->|Serves| n108
  n167 -->|Serves| n109
  n168 -->|Serves| n102
  n168 -->|Serves| n103
  n168 -->|Serves| n104
  n168 -->|Serves| n105
  n168 -->|Serves| n106
  n168 -->|Serves| n107
  n168 -->|Serves| n108
  n168 -->|Serves| n109
  n169 -->|Serves| n104
  n169 -->|Serves| n105
  n169 -->|Serves| n106
  n169 -->|Serves| n107
  n170 -->|Serves| n104
  n170 -->|Serves| n105
  n170 -->|Serves| n106
  n170 -->|Serves| n107
  n171 -->|Serves| n104
  n171 -->|Serves| n105
  n171 -->|Serves| n106
  n171 -->|Serves| n107
  n171 -->|Serves| n108
  n172 -->|Serves| n104
  n172 -->|Serves| n105
  n172 -->|Serves| n106
  n172 -->|Serves| n107
  n172 -->|Serves| n108
  n174 -->|Implements| n173
  n174 -->|Depends on| n184
  n174 -->|Depends on| n191
  n174 -->|Depends on| n199
  n174 -->|Depends on| n297
  n174 -->|Depends on| n299
  n174 -->|Depends on| n295
  n175 -->|Implements| n173
  n175 -->|Depends on| n184
  n175 -->|Depends on| n191
  n175 -->|Depends on| n190
  n175 -->|Depends on| n297
  n175 -->|Depends on| n299
  n175 -->|Depends on| n295
  n175 -->|Depends on| n10
  n177 -->|Serves| n106
  n177 -->|Implements| n176
  n177 -->|Implements| n178
  n179 -->|Serves| n106
  n179 -->|Depends on| n180
  n180 -->|Serves| n106
  n182 -->|Implements| n176
  n182 -->|Depends on| n183
  n182 -->|Depends on| n297
  n182 -->|Depends on| n299
  n182 -->|Depends on| n295
  n182 -->|Depends on| n10
  n182 -->|Depends on| n319
  n183 -->|Serves| n104
  n184 -->|Serves| n104
  n185 -->|Implements| n203
  n185 -->|Depends on| n191
  n185 -->|Depends on| n190
  n185 -->|Depends on| n297
  n185 -->|Depends on| n299
  n185 -->|Depends on| n295
  n185 -->|Depends on| n10
  n185 -->|Depends on| n11
  n185 -->|Depends on| n173
  n186 -->|Implements| n206
  n186 -->|Depends on| n191
  n186 -->|Depends on| n297
  n186 -->|Depends on| n299
  n186 -->|Depends on| n295
  n186 -->|Depends on| n199
  n186 -->|Depends on| n10
  n186 -->|Depends on| n11
  n187 -->|Implements| n212
  n187 -->|Depends on| n192
  n187 -->|Depends on| n181
  n187 -->|Depends on| n16
  n187 -->|Depends on| n297
  n187 -->|Depends on| n299
  n187 -->|Depends on| n295
  n187 -->|Depends on| n298
  n187 -->|Depends on| n10
  n188 -->|Serves| n104
  n189 -->|Serves| n104
  n190 -->|Serves| n104
  n191 -->|Serves| n104
  n192 -->|Serves| n104
  n193 -->|Serves| n106
  n193 -->|Implements| n329
  n193 -->|Depends on| n202
  n193 -->|Depends on| n188
  n194 -->|Serves| n106
  n194 -->|Applied by| n329
  n194 -->|Applied by| n202
  n194 -->|Applied by| n193
  n195 -->|Serves| n106
  n196 -->|Serves| n106
  n196 -->|Implements| n200
  n197 -->|Serves| n106
  n197 -->|Implements| n200
  n197 -->|Depends on| n8
  n198 -->|Serves| n106
  n198 -->|Implements| n200
  n199 -->|Serves| n104
  n201 -->|Serves| n106
  n201 -->|Applied by| n200
  n201 -->|Applied by| n196
  n201 -->|Applied by| n198
  n201 -->|Applied by| n197
  n204 -->|Serves| n106
  n204 -->|Implements| n203
  n204 -->|Implements| n205
  n204 -->|Depends on| n191
  n204 -->|Depends on| n190
  n204 -->|Depends on| n10
  n207 -->|Serves| n106
  n207 -->|Depends on| n210
  n208 -->|Serves| n106
  n208 -->|Implements| n206
  n208 -->|Implements| n209
  n210 -->|Serves| n106
  n211 -->|Serves| n106
  n211 -->|Applied by| n199
  n211 -->|Applied by| n210
  n211 -->|Applied by| n207
  n211 -->|Applied by| n180
  n211 -->|Applied by| n179
  n211 -->|Applied by| n195
  n211 -->|Applied by| n206
  n211 -->|Applied by| n186
  n211 -->|Applied by| n209
  n211 -->|Applied by| n208
  n213 -->|Serves| n106
  n213 -->|Applied by| n181
  n213 -->|Applied by| n212
  n213 -->|Applied by| n187
  n213 -->|Applied by| n215
  n213 -->|Applied by| n214
  n214 -->|Serves| n106
  n214 -->|Implements| n212
  n214 -->|Implements| n215
  n216 -->|Serves| n106
  n216 -->|Implements| n230
  n216 -->|Depends on| n226
  n218 -->|Serves| n106
  n218 -->|Implements| n220
  n218 -->|Implements| n219
  n221 -->|Implements| n230
  n222 -->|Implements| n231
  n223 -->|Implements| n217
  n224 -->|Serves| n106
  n224 -->|Applied by| n230
  n224 -->|Applied by| n231
  n224 -->|Applied by| n217
  n224 -->|Applied by| n220
  n224 -->|Applied by| n221
  n224 -->|Applied by| n222
  n224 -->|Applied by| n223
  n224 -->|Applied by| n229
  n224 -->|Applied by| n216
  n224 -->|Applied by| n227
  n224 -->|Applied by| n218
  n225 -->|Written in| n325
  n227 -->|Serves| n106
  n227 -->|Implements| n217
  n227 -->|Implements| n228
  n227 -->|Depends on| n299
  n227 -->|Depends on| n384
  n227 -->|Depends on| n10
  n227 -->|Depends on| n225
  n229 -->|Implements| n220
  n232 -->|Chooses| n196
  n232 -->|In| n249
  n232 -->|Follows| n80
  n232 -->|Serves| n106
  n233 -->|Verifies| n2
  n233 -->|In| n270
  n233 -->|Depends on| n5
  n233 -->|Depends on| n262
  n233 -->|Depends on| n260
  n234 -->|Verifies| n92
  n234 -->|Verifies| n101
  n234 -->|Verifies| n82
  n234 -->|Verifies| n91
  n234 -->|In| n270
  n234 -->|Depends on| n94
  n234 -->|Depends on| n98
  n234 -->|Depends on| n97
  n234 -->|Depends on| n95
  n234 -->|Depends on| n96
  n234 -->|Depends on| n81
  n234 -->|Depends on| n100
  n234 -->|Depends on| n262
  n234 -->|Depends on| n8
  n234 -->|Depends on| n260
  n235 -->|Verifies| n15
  n235 -->|In| n270
  n235 -->|Depends on| n15
  n235 -->|Depends on| n262
  n235 -->|Depends on| n8
  n235 -->|Depends on| n260
  n236 -->|Serves| n106
  n236 -->|Applied by| n232
  n236 -->|Applied by| n274
  n237 -->|Verifies| n208
  n237 -->|Verifies| n179
  n237 -->|In| n270
  n237 -->|Depends on| n206
  n237 -->|Depends on| n209
  n237 -->|Depends on| n179
  n237 -->|Depends on| n262
  n237 -->|Depends on| n260
  n237 -->|Depends on| n8
  n238 -->|Chooses| n322
  n238 -->|In| n270
  n238 -->|Follows| n78
  n238 -->|Serves| n106
  n239 -->|Chooses| n193
  n239 -->|In| n270
  n239 -->|Follows| n78
  n239 -->|Serves| n106
  n240 -->|Verifies| n193
  n240 -->|Verifies| n264
  n240 -->|In| n270
  n240 -->|Depends on| n329
  n240 -->|Depends on| n262
  n240 -->|Depends on| n260
  n241 -->|Serves| n106
  n241 -->|Applied by| n242
  n241 -->|Applied by| n272
  n241 -->|Applied by| n267
  n241 -->|Applied by| n255
  n241 -->|Applied by| n238
  n241 -->|Applied by| n239
  n242 -->|Chooses| n92
  n242 -->|Chooses| n101
  n242 -->|Chooses| n82
  n242 -->|Chooses| n91
  n242 -->|Chooses| n331
  n242 -->|Chooses| n323
  n242 -->|Chooses| n208
  n242 -->|Chooses| n177
  n242 -->|Chooses| n204
  n242 -->|Chooses| n350
  n242 -->|Chooses| n216
  n242 -->|Chooses| n227
  n242 -->|Chooses| n218
  n242 -->|Chooses| n214
  n242 -->|Chooses| n36
  n242 -->|Chooses| n2
  n242 -->|Chooses| n197
  n242 -->|In| n270
  n242 -->|Follows| n80
  n242 -->|Serves| n106
  n243 -->|Verifies| n44
  n243 -->|In| n270
  n243 -->|Depends on| n39
  n243 -->|Depends on| n54
  n243 -->|Depends on| n53
  n243 -->|Depends on| n56
  n243 -->|Depends on| n8
  n243 -->|Depends on| n262
  n243 -->|Depends on| n260
  n244 -->|Verifies| n327
  n244 -->|Verifies| n326
  n244 -->|Verifies| n322
  n244 -->|In| n270
  n244 -->|Depends on| n327
  n244 -->|Depends on| n326
  n244 -->|Depends on| n261
  n244 -->|Depends on| n318
  n244 -->|Depends on| n336
  n244 -->|Depends on| n353
  n244 -->|Depends on| n295
  n244 -->|Depends on| n335
  n244 -->|Depends on| n260
  n244 -->|Depends on| n8
  n245 -->|Verifies| n196
  n245 -->|In| n249
  n245 -->|Depends on| n200
  n245 -->|Depends on| n251
  n245 -->|Depends on| n250
  n246 -->|Verifies| n23
  n246 -->|Verifies| n24
  n246 -->|Verifies| n177
  n246 -->|Verifies| n204
  n246 -->|Verifies| n266
  n246 -->|In| n270
  n246 -->|Depends on| n24
  n246 -->|Depends on| n23
  n246 -->|Depends on| n178
  n246 -->|Depends on| n205
  n246 -->|Depends on| n203
  n246 -->|Depends on| n262
  n246 -->|Depends on| n20
  n246 -->|Depends on| n260
  n246 -->|Depends on| n8
  n246 -->|Depends on| n295
  n247 -->|Verifies| n197
  n247 -->|In| n270
  n247 -->|Depends on| n200
  n247 -->|Depends on| n251
  n247 -->|Depends on| n250
  n248 -->|Verifies| n198
  n248 -->|In| n273
  n248 -->|Depends on| n200
  n248 -->|Depends on| n251
  n248 -->|Depends on| n250
  n250 -->|Written in| n263
  n252 -->|Verifies| n327
  n252 -->|Verifies| n326
  n252 -->|In| n275
  n252 -->|Depends on| n327
  n252 -->|Depends on| n261
  n252 -->|Depends on| n295
  n252 -->|Depends on| n335
  n252 -->|Depends on| n260
  n253 -->|Verifies| n25
  n253 -->|Verifies| n350
  n253 -->|Verifies| n265
  n253 -->|In| n270
  n253 -->|Depends on| n25
  n253 -->|Depends on| n330
  n253 -->|Depends on| n351
  n253 -->|Depends on| n262
  n253 -->|Depends on| n20
  n253 -->|Depends on| n260
  n253 -->|Depends on| n8
  n253 -->|Depends on| n9
  n253 -->|Depends on| n295
  n254 -->|Verifies| n24
  n254 -->|Verifies| n177
  n254 -->|Verifies| n204
  n254 -->|Verifies| n266
  n254 -->|In| n270
  n254 -->|Depends on| n24
  n254 -->|Depends on| n178
  n254 -->|Depends on| n205
  n254 -->|Depends on| n262
  n254 -->|Depends on| n20
  n254 -->|Depends on| n260
  n254 -->|Depends on| n8
  n254 -->|Depends on| n295
  n255 -->|Chooses| n44
  n255 -->|In| n270
  n255 -->|Follows| n75
  n255 -->|Serves| n106
  n256 -->|Verifies| n208
  n256 -->|Verifies| n207
  n256 -->|In| n270
  n256 -->|Depends on| n206
  n256 -->|Depends on| n209
  n256 -->|Depends on| n207
  n256 -->|Depends on| n262
  n256 -->|Depends on| n260
  n256 -->|Depends on| n8
  n257 -->|Verifies| n216
  n257 -->|Verifies| n227
  n257 -->|Verifies| n218
  n257 -->|Verifies| n222
  n257 -->|In| n270
  n257 -->|Depends on| n230
  n257 -->|Depends on| n226
  n257 -->|Depends on| n217
  n257 -->|Depends on| n228
  n257 -->|Depends on| n231
  n257 -->|Depends on| n220
  n257 -->|Depends on| n219
  n257 -->|Depends on| n299
  n257 -->|Depends on| n10
  n257 -->|Depends on| n262
  n257 -->|Depends on| n260
  n258 -->|Verifies| n17
  n258 -->|Verifies| n214
  n258 -->|Verifies| n36
  n258 -->|Verifies| n259
  n258 -->|In| n270
  n258 -->|Depends on| n17
  n258 -->|Depends on| n215
  n258 -->|Depends on| n38
  n258 -->|Depends on| n262
  n258 -->|Depends on| n20
  n258 -->|Depends on| n260
  n258 -->|Depends on| n8
  n258 -->|Depends on| n10
  n258 -->|Depends on| n295
  n258 -->|Depends on| n304
  n259 -->|Serves| n106
  n259 -->|Implements| n18
  n259 -->|Depends on| n262
  n260 -->|Written in| n263
  n264 -->|Serves| n106
  n264 -->|Implements| n202
  n264 -->|Depends on| n262
  n265 -->|Serves| n106
  n265 -->|Implements| n26
  n265 -->|Depends on| n262
  n266 -->|Serves| n106
  n266 -->|Implements| n27
  n266 -->|Depends on| n262
  n267 -->|Chooses| n266
  n267 -->|Chooses| n265
  n267 -->|Chooses| n259
  n267 -->|Chooses| n268
  n267 -->|Chooses| n264
  n267 -->|In| n270
  n267 -->|Follows| n80
  n267 -->|Serves| n106
  n268 -->|Serves| n106
  n268 -->|Implements| n28
  n268 -->|Depends on| n262
  n269 -->|Verifies| n22
  n269 -->|Verifies| n350
  n269 -->|Verifies| n331
  n269 -->|Verifies| n268
  n269 -->|In| n270
  n269 -->|Depends on| n22
  n269 -->|Depends on| n330
  n269 -->|Depends on| n332
  n269 -->|Depends on| n351
  n269 -->|Depends on| n262
  n269 -->|Depends on| n20
  n269 -->|Depends on| n260
  n269 -->|Depends on| n295
  n271 -->|Verifies| n331
  n271 -->|Verifies| n323
  n271 -->|In| n270
  n271 -->|Depends on| n330
  n271 -->|Depends on| n332
  n271 -->|Depends on| n333
  n271 -->|Depends on| n324
  n271 -->|Depends on| n262
  n271 -->|Depends on| n260
  n271 -->|Depends on| n10
  n271 -->|Depends on| n8
  n272 -->|Chooses| n222
  n272 -->|In| n270
  n272 -->|Follows| n75
  n272 -->|Serves| n106
  n274 -->|Chooses| n198
  n274 -->|In| n273
  n274 -->|Follows| n80
  n274 -->|Serves| n106
  n276 -->|Serves| n109
  n277 -->|Serves| n109
  n278 -->|Serves| n109
  n279 -->|Serves| n109
  n280 -->|Serves| n109
  n280 -->|Applied by| n285
  n281 -->|Ships| n293
  n281 -->|Follows the policy| n294
  n283 -->|Runs elsewhere| n284
  n283 -->|Its writer's settings| n282
  n284 -->|Ships| n293
  n284 -->|Programs assembled for| n311
  n285 -->|Chooses| n197
  n285 -->|In| n311
  n285 -->|Follows| n80
  n286 -->|Serves| n109
  n288 -->|Runs elsewhere| n281
  n288 -->|Its writer's settings| n287
  n289 -->|Serves| n109
  n290 -->|Serves| n109
  n291 -->|Ships| n288
  n291 -->|Ships| n283
  n292 -->|Serves| n109
  n294 -->|Its obligations| n279
  n294 -->|Its obligations| n289
  n294 -->|Its obligations| n278
  n294 -->|Its obligations| n290
  n294 -->|Its obligations| n286
  n294 -->|Its obligations| n276
  n294 -->|Its obligations| n277
  n294 -->|Its obligations| n292
  n295 -->|Serves| n104
  n296 -->|Serves| n104
  n297 -->|Serves| n104
  n298 -->|Serves| n104
  n299 -->|Serves| n104
  n300 -->|Serves| n104
  n301 -->|Serves| n104
  n302 -->|Serves| n104
  n303 -->|Serves| n104
  n304 -->|Serves| n104
  n306 -->|Serves| n106
  n307 -->|Chooses| n322
  n307 -->|Chooses| n328
  n307 -->|Chooses| n42
  n307 -->|Chooses| n337
  n307 -->|Chooses| n221
  n307 -->|Chooses| n222
  n307 -->|Chooses| n223
  n307 -->|Chooses| n229
  n307 -->|Chooses| n44
  n307 -->|In| n311
  n308 -->|Serves| n106
  n309 -->|Serves| n106
  n309 -->|Applied by| n310
  n310 -->|In| n270
  n310 -->|Follows| n80
  n310 -->|Serves| n106
  n312 -->|Serves| n106
  n313 -->|Chooses| n85
  n313 -->|In| n305
  n314 -->|In| n311
  n315 -->|Serves| n106
  n315 -->|Applied by| n307
  n315 -->|Applied by| n313
  n315 -->|Applied by| n314
  n316 -->|Serves| n104
  n317 -->|Serves| n104
  n319 -->|Serves| n104
  n320 -->|Serves| n104
  n322 -->|Serves| n106
  n322 -->|Implements| n321
  n322 -->|Depends on| n386
  n322 -->|Depends on| n318
  n322 -->|Depends on| n8
  n323 -->|Implements| n333
  n323 -->|Implements| n324
  n323 -->|Depends on| n8
  n326 -->|Serves| n106
  n326 -->|Depends on| n336
  n326 -->|Depends on| n353
  n326 -->|Depends on| n9
  n326 -->|Depends on| n8
  n327 -->|Serves| n106
  n327 -->|Depends on| n326
  n327 -->|Depends on| n321
  n327 -->|Depends on| n336
  n327 -->|Depends on| n353
  n327 -->|Depends on| n295
  n327 -->|Depends on| n11
  n327 -->|Depends on| n9
  n327 -->|Depends on| n335
  n328 -->|Implements| n348
  n328 -->|Depends on| n295
  n328 -->|Depends on| n327
  n331 -->|Implements| n330
  n331 -->|Implements| n332
  n331 -->|Depends on| n15
  n331 -->|Depends on| n10
  n335 -->|Written in| n325
  n336 -->|Serves| n104
  n337 -->|Implements| n330
  n337 -->|Depends on| n16
  n337 -->|Depends on| n298
  n339 -->|Implements| n348
  n339 -->|Depends on| n296
  n339 -->|Depends on| n295
  n339 -->|Depends on| n11
  n339 -->|Depends on| n327
  n340 -->|Implements| n349
  n340 -->|Depends on| n297
  n340 -->|Depends on| n299
  n340 -->|Depends on| n295
  n340 -->|Depends on| n304
  n342 -->|Serves| n106
  n344 -->|Serves| n104
  n345 -->|Implements| n333
  n345 -->|Uses| n347
  n345 -->|Depends on| n334
  n345 -->|Depends on| n344
  n345 -->|Depends on| n8
  n345 -->|Depends on| n67
  n346 -->|Implements| n338
  n346 -->|Uses| n347
  n346 -->|Depends on| n355
  n350 -->|Serves| n106
  n350 -->|Implements| n349
  n350 -->|Implements| n351
  n350 -->|Depends on| n295
  n350 -->|Depends on| n330
  n354 -->|Serves| n106
  n354 -->|Applied by| n348
  n354 -->|Applied by| n339
  n354 -->|Applied by| n328
  n354 -->|Applied by| n338
  n354 -->|Applied by| n346
  n354 -->|Applied by| n352
  n354 -->|Applied by| n330
  n354 -->|Applied by| n332
  n354 -->|Applied by| n337
  n354 -->|Applied by| n331
  n354 -->|Applied by| n333
  n354 -->|Applied by| n345
  n354 -->|Applied by| n324
  n354 -->|Applied by| n323
  n354 -->|Applied by| n343
  n355 -->|Written in| n325
  n356 -->|Defined by| n381
  n356 -->|Read in| n56
  n356 -->|Depends on| n381
  n357 -->|Defined by| n381
  n357 -->|Read in| n56
  n357 -->|Depends on| n381
  n358 -->|Defined by| n381
  n358 -->|Read in| n56
  n358 -->|Depends on| n381
  n359 -->|Defined by| n381
  n359 -->|Read in| n56
  n359 -->|Depends on| n381
  n360 -->|Defined by| n381
  n360 -->|Read in| n56
  n360 -->|Depends on| n381
  n361 -->|Defined by| n381
  n361 -->|Read in| n56
  n361 -->|Depends on| n381
  n362 -->|Defined by| n381
  n362 -->|Read in| n56
  n362 -->|Depends on| n381
  n363 -->|Defined by| n381
  n363 -->|Read in| n56
  n363 -->|Depends on| n381
  n363 -->|Depends on| n380
  n364 -->|Defined by| n381
  n364 -->|Read in| n56
  n364 -->|Depends on| n381
  n365 -->|Defined by| n381
  n365 -->|Read in| n56
  n365 -->|Depends on| n381
  n366 -->|Defined by| n381
  n366 -->|Read in| n56
  n366 -->|Depends on| n381
  n367 -->|Defined by| n381
  n367 -->|Read in| n56
  n367 -->|Depends on| n381
  n368 -->|Defined by| n381
  n368 -->|Read in| n56
  n368 -->|Depends on| n381
  n369 -->|Defined by| n381
  n369 -->|Read in| n56
  n369 -->|Depends on| n381
  n370 -->|Defined by| n381
  n370 -->|Read in| n56
  n370 -->|Depends on| n381
  n371 -->|Defined by| n381
  n371 -->|Read in| n56
  n371 -->|Depends on| n381
  n371 -->|Depends on| n380
  n372 -->|Defined by| n381
  n372 -->|Read in| n56
  n372 -->|Depends on| n381
  n373 -->|Defined by| n381
  n373 -->|Read in| n56
  n373 -->|Depends on| n381
  n373 -->|Depends on| n8
  n374 -->|Defined by| n381
  n374 -->|Read in| n56
  n374 -->|Depends on| n381
  n375 -->|Defined by| n381
  n375 -->|Read in| n56
  n375 -->|Depends on| n381
  n376 -->|Defined by| n381
  n376 -->|Read in| n56
  n376 -->|Depends on| n381
  n377 -->|Defined by| n381
  n377 -->|Read in| n56
  n377 -->|Depends on| n381
  n378 -->|Defined by| n381
  n378 -->|Read in| n56
  n378 -->|Depends on| n381
  n378 -->|Depends on| n380
  n379 -->|Defined by| n381
  n379 -->|Read in| n56
  n379 -->|Depends on| n381
  n380 -->|Defined by| n381
  n380 -->|Read in| n56
  n380 -->|Depends on| n381
  n382 -->|Defined by| n381
  n382 -->|Read in| n56
  n382 -->|Depends on| n381
  n383 -->|Serves| n104
  n384 -->|Serves| n104
  n385 -->|Serves| n104
  n386 -->|Serves| n104
  n387 -->|Serves| n104
  n388 -->|Serves| n104
  n389 -->|Serves| n104
  n390 -->|Serves| n104
  n391 -->|Serves| n104
  n392 -->|Serves| n104
  n45 -.->|Refines| n10
  n381 -.->|Refines| n319
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n1 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
