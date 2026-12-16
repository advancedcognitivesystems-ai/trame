# Layers

*The graph in force on 16 December 2026, ordered by distance to the goals.*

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
    n167["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n168["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n169["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n170["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph repository["Standard library · Repositories on GitHub"]
    n171["The automatic merge<br/><small>Port</small>"]:::neutral
    n172["The automatic merge, by GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n173["The automatic merge, in a session of Claude Code<br/><small>Implementation</small>"]:::neutral
    n174["The branches<br/><small>Port</small>"]:::neutral
    n175["Branches kept in memory<br/><small>Function</small>"]:::held
    n176["The branches a scenario keeps<br/><small>Port</small>"]:::neutral
    n177["An environment compared with its settings<br/><small>Function</small>"]:::held
    n178["The parts of an environment<br/><small>Vocabulary</small>"]:::neutral
    n179["The artefact that keeps a shipment's evidence<br/><small>Decision</small>"]:::neutral
    n180["Git's branches<br/><small>Implementation</small>"]:::neutral
    n181["Git's command line<br/><small>Standard</small>"]:::neutral
    n182["GitHub's ways of asking a merge once it holds<br/><small>Standard</small>"]:::neutral
    n183["GitHub's pull requests, by its command line<br/><small>Implementation</small>"]:::neutral
    n184["GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n185["GitHub's command line, for runs<br/><small>Implementation</small>"]:::neutral
    n186["GitHub's history of a path<br/><small>Standard</small>"]:::neutral
    n187["A site on GitHub Pages<br/><small>Standard</small>"]:::neutral
    n188["GitHub's API for pull requests<br/><small>Standard</small>"]:::neutral
    n189["GitHub's API for a repository<br/><small>Standard</small>"]:::neutral
    n190["GitHub's runs and attestations<br/><small>Standard</small>"]:::neutral
    n191["A project's history on GitHub<br/><small>Function</small>"]:::held
    n192["A page carries its day; its history is where the repository keeps it<br/><small>Architecture decision</small>"]:::held
    n193["Where an identity is kept<br/><small>Vocabulary</small>"]:::neutral
    n194["Merged by a person<br/><small>Function</small>"]:::held
    n195["Merged once it holds, unless people decided<br/><small>Function</small>"]:::held
    n196["Merged when it holds<br/><small>Function</small>"]:::held
    n197["How GitHub merges a pull request<br/><small>Vocabulary</small>"]:::neutral
    n198["How a pull request is merged<br/><small>Port</small>"]:::neutral
    n199["How a pull request merges is a strategy<br/><small>Architecture decision</small>"]:::held
    n200["Where a project is on GitHub<br/><small>Port</small>"]:::neutral
    n201["Pull requests<br/><small>Port</small>"]:::neutral
    n202["Pull requests kept in memory<br/><small>Function</small>"]:::held
    n203["The pull requests a scenario keeps<br/><small>Port</small>"]:::neutral
    n204["A repository on GitHub<br/><small>Port</small>"]:::neutral
    n205["A repository compared with its settings<br/><small>Function</small>"]:::held
    n206["A repository kept in memory<br/><small>Function</small>"]:::held
    n207["The repositories a scenario keeps<br/><small>Port</small>"]:::neutral
    n208["The parts of a repository's settings<br/><small>Vocabulary</small>"]:::neutral
    n209["A repository is set by its project's graph<br/><small>Architecture decision</small>"]:::held
    n210["The runs of a repository<br/><small>Port</small>"]:::neutral
    n211["What a run kept comes back by a pull request<br/><small>Architecture decision</small>"]:::held
    n212["Runs kept in memory<br/><small>Function</small>"]:::held
    n213["The runs a scenario keeps<br/><small>Port</small>"]:::neutral
  end
  subgraph running["Standard library · Running"]
    n214["A clock stopped<br/><small>Function</small>"]:::held
    n215["Serving HTTP<br/><small>Port</small>"]:::neutral
    n216["Lines kept<br/><small>Function</small>"]:::held
    n217["The lines printed<br/><small>Port</small>"]:::neutral
    n218["Printing as it goes<br/><small>Port</small>"]:::neutral
    n219["The machine's clock<br/><small>Implementation</small>"]:::neutral
    n220["The machine's timers<br/><small>Implementation</small>"]:::held
    n221["A server of Node.js<br/><small>Implementation</small>"]:::neutral
    n222["A command that keeps running asks the machine through ports<br/><small>Architecture decision</small>"]:::held
    n223["What a realization of this module says<br/><small>Message catalog</small>"]:::neutral
    n224["The instant of the scenarios<br/><small>Decision</small>"]:::neutral
    n225["A server in memory<br/><small>Function</small>"]:::held
    n226["The server asked<br/><small>Port</small>"]:::neutral
    n227["The standard output<br/><small>Implementation</small>"]:::neutral
    n228["The clock<br/><small>Port</small>"]:::neutral
    n229["Timers<br/><small>Port</small>"]:::neutral
  end
  subgraph scenarios["Standard library · Scenarios"]
    n230["Each way of merging where it is played<br/><small>Technical choice</small>"]:::held
    n231["Who calls, kept in memory<br/><small>Scenario</small>"]:::held
    n232["The device, in memory<br/><small>Scenario</small>"]:::held
    n233["Seeded draws keep their promise<br/><small>Scenario</small>"]:::held
    n234["Every way of merging is played<br/><small>Architecture decision</small>"]:::held
    n235["An environment kept in memory<br/><small>Scenario</small>"]:::held
    n236["The formats of the scenarios<br/><small>Technical choice</small>"]:::held
    n237["The scenarios' history, on GitHub<br/><small>Technical choice</small>"]:::held
    n238["A project's history on GitHub<br/><small>Scenario</small>"]:::held
    n239["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n240["In memory<br/><small>Technical choice</small>"]:::held
    n241["The languages read by the engine<br/><small>Scenario</small>"]:::held
    n242["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
    n243["Merged by a person, played<br/><small>Scenario</small>"]:::held
    n244["A pull request merged once it holds<br/><small>Scenario</small>"]:::held
    n245["Merged unless people decided, played<br/><small>Scenario</small>"]:::held
    n246["Merged when it holds, played<br/><small>Scenario</small>"]:::held
    n247["Merged by a person<br/><small>Environment</small>"]:::neutral
    n248["What the scenarios of merging check<br/><small>Message catalog</small>"]:::neutral
    n249["Ways of merging, played<br/><small>Decision</small>"]:::neutral
    n250["Documents without a format<br/><small>Scenario</small>"]:::held
    n251["A version carried across the projects<br/><small>Scenario</small>"]:::held
    n252["A pull request opened<br/><small>Scenario</small>"]:::held
    n253["Read by the engine that builds<br/><small>Technical choice</small>"]:::held
    n254["A repository kept in memory<br/><small>Scenario</small>"]:::held
    n255["Running, in memory<br/><small>Scenario</small>"]:::held
    n256["A run brought back only when GitHub attests it<br/><small>Scenario</small>"]:::held
    n257["Where the scenarios' runs are brought back from<br/><small>Function</small>"]:::held
    n258["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n259["A command's line, in the scenarios<br/><small>Decision</small>"]:::neutral
    n260["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n261["The language of the library's scenarios<br/><small>Decision</small>"]:::neutral
    n262["Where the scenarios' project is on GitHub<br/><small>Function</small>"]:::held
    n263["How the scenarios' versions are carried<br/><small>Function</small>"]:::held
    n264["How the scenarios' pull requests are opened<br/><small>Function</small>"]:::held
    n265["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n266["How the scenarios' site is made<br/><small>Function</small>"]:::held
    n267["A site made from its projects<br/><small>Scenario</small>"]:::held
    n268["Test<br/><small>Environment</small>"]:::neutral
    n269["The tooling, in memory<br/><small>Scenario</small>"]:::held
    n270["Waiting on the machine<br/><small>Technical choice</small>"]:::held
    n271["Merged when it holds<br/><small>Environment</small>"]:::neutral
    n272["Merged when it holds, where it is played<br/><small>Technical choice</small>"]:::held
    n273["Without formats<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Standard library · SDLC"]
    n274["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n275["Its data reviewed<br/><small>Obligation</small>"]:::neutral
    n276["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n277["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n278["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n279["The next version<br/><small>Shipment</small>"]:::unknown
    n280["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n281["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n282["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n283["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n284["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n285["Its rules held<br/><small>Obligation</small>"]:::neutral
    n286["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n287["What it states, published<br/><small>Obligation</small>"]:::neutral
    n288["The standard library<br/><small>Artefact</small>"]:::unknown
    n289["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph system["Standard library · System"]
    n290["Exit status<br/><small>Standard</small>"]:::neutral
    n291["Node.js process arguments<br/><small>Standard</small>"]:::neutral
    n292["Node.js command line and child processes<br/><small>Standard</small>"]:::neutral
    n293["Node.js character encodings<br/><small>Standard</small>"]:::neutral
    n294["Node.js events<br/><small>Standard</small>"]:::neutral
    n295["Node.js module specifiers<br/><small>Standard</small>"]:::neutral
    n296["Node.js process and console<br/><small>Standard</small>"]:::neutral
    n297["npm's command line<br/><small>Standard</small>"]:::neutral
    n298["npm's manifest<br/><small>Standard</small>"]:::neutral
    n299["POSIX signals and errors<br/><small>Standard</small>"]:::neutral
  end
  subgraph taken["Standard library · What it takes"]
    n300["Browser<br/><small>Environment</small>"]:::neutral
    n301["commands<br/><small>Package</small>"]:::neutral
    n302["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n303["documents<br/><small>Package</small>"]:::neutral
    n304["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n305["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n306["Local<br/><small>Environment</small>"]:::neutral
    n307["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n308["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph text["Standard library · Text"]
    n309["Positions in a file<br/><small>Standard</small>"]:::neutral
    n310["Characters that do not show<br/><small>Standard</small>"]:::neutral
    n311["JSON formatting<br/><small>Decision</small>"]:::neutral
    n312["Text file<br/><small>Standard</small>"]:::neutral
    n313["Unified differences<br/><small>Standard</small>"]:::neutral
  end
  subgraph tooling["Standard library · Tooling"]
    n314["Formats of an answer<br/><small>Port</small>"]:::neutral
    n315["Documents in JSON<br/><small>Function</small>"]:::held
    n316["A browser kept in memory<br/><small>Function</small>"]:::held
    n317["Browser script<br/><small>Port</small>"]:::neutral
    n318["The language the library's commands and tools speak in.<br/><small>Decision</small>"]:::neutral
    n319["A command's line, read<br/><small>Function</small>"]:::held
    n320["Commands, their lines read and their answers written<br/><small>Function</small>"]:::held
    n321["Commands run in the engine<br/><small>Implementation</small>"]:::neutral
    n322["Where the earlier versions are read<br/><small>Port</small>"]:::neutral
    n323["Project files<br/><small>Port</small>"]:::neutral
    n324["Files kept in memory<br/><small>Function</small>"]:::held
    n325["Files written<br/><small>Port</small>"]:::neutral
    n326["Headless browser<br/><small>Port</small>"]:::neutral
    n327["Chromium without a screen<br/><small>Decision</small>"]:::neutral
    n328["What std's exposures say of a line<br/><small>Message catalog</small>"]:::neutral
    n329["Long options<br/><small>Standard</small>"]:::neutral
    n330["The machine's files<br/><small>Implementation</small>"]:::neutral
    n331["What the machine must also have<br/><small>Port</small>"]:::neutral
    n332["Node's command line<br/><small>Implementation</small>"]:::neutral
    n333["Programs run by Node<br/><small>Implementation</small>"]:::neutral
    n334["The sources of each origin<br/><small>Port</small>"]:::neutral
    n335["Where a package comes from<br/><small>Vocabulary</small>"]:::neutral
    n336["Where a package comes from<br/><small>Port</small>"]:::neutral
    n337["Playwright's API<br/><small>Standard</small>"]:::neutral
    n338["Chromium, driven by Playwright<br/><small>Implementation</small>"]:::neutral
    n339["Playwright's browser, installed<br/><small>Implementation</small>"]:::neutral
    n340["Playwright<br/><small>Package</small>"]:::held
    n341["Commands of a program<br/><small>Port</small>"]:::neutral
    n342["Programs run<br/><small>Port</small>"]:::neutral
    n343["Programs run in memory<br/><small>Function</small>"]:::held
    n344["The programs a scenario keeps: the file it says a program writes is written when that program runs.<br/><small>Port</small>"]:::neutral
    n345["What repairs a project<br/><small>Port</small>"]:::neutral
    n346["The options of every command<br/><small>Decision</small>"]:::neutral
    n347["The SDLC's tooling is realized once<br/><small>Architecture decision</small>"]:::held
    n348["What the library's tools say<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph typescript["Standard library · TypeScript"]
    n349["List on several lines<br/><small>Syntax element</small>"]:::held
    n350["Type assertion<br/><small>Syntax element</small>"]:::held
    n351["Assignment<br/><small>Syntax element</small>"]:::held
    n352["Async function of a block<br/><small>Syntax element</small>"]:::held
    n353["Waiting<br/><small>Syntax element</small>"]:::held
    n354["Call<br/><small>Syntax element</small>"]:::held
    n355["Constant<br/><small>Syntax element</small>"]:::held
    n356["Default import<br/><small>Syntax element</small>"]:::held
    n357["Documentation comment<br/><small>Syntax element</small>"]:::held
    n358["Export<br/><small>Syntax element</small>"]:::held
    n359["Condition<br/><small>Syntax element</small>"]:::held
    n360["List on one line<br/><small>Syntax element</small>"]:::held
    n361["Comment<br/><small>Syntax element</small>"]:::held
    n362["Property access<br/><small>Syntax element</small>"]:::held
    n363["Title of a module<br/><small>Syntax element</small>"]:::held
    n364["Import of names<br/><small>Syntax element</small>"]:::held
    n365["Object on several lines<br/><small>Syntax element</small>"]:::held
    n366["Object<br/><small>Syntax element</small>"]:::held
    n367["Object type<br/><small>Syntax element</small>"]:::held
    n368["Optional property access<br/><small>Syntax element</small>"]:::held
    n369["Optional property of a type<br/><small>Syntax element</small>"]:::held
    n370["Group<br/><small>Syntax element</small>"]:::held
    n371["Property<br/><small>Syntax element</small>"]:::held
    n372["Strict inequality<br/><small>Syntax element</small>"]:::held
    n373["Text<br/><small>Syntax element</small>"]:::held
    n374["The syntax of the programs written in TypeScript<br/><small>Standard</small>"]:::neutral
    n375["Union type<br/><small>Syntax element</small>"]:::held
  end
  subgraph web["Standard library · Web"]
    n376["CSSOM View<br/><small>Standard</small>"]:::neutral
    n377["HTTP<br/><small>Standard</small>"]:::neutral
    n378["Media Queries Level 5<br/><small>Standard</small>"]:::neutral
    n379["Media types<br/><small>Standard</small>"]:::neutral
    n380["Screen Wake Lock API<br/><small>Standard</small>"]:::neutral
    n381["Server-sent events<br/><small>Standard</small>"]:::neutral
    n382["UI events<br/><small>Standard</small>"]:::neutral
    n383["URI<br/><small>Standard</small>"]:::neutral
    n384["Web Audio API<br/><small>Standard</small>"]:::neutral
    n385["Web Speech API<br/><small>Standard</small>"]:::neutral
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
  n17 -->|Depends on| n210
  n17 -->|Depends on| n41
  n17 -->|Depends on| n20
  n17 -->|Depends on| n290
  n17 -->|Depends on| n8
  n17 -->|Depends on| n10
  n17 -->|Depends on| n299
  n19 -->|Serves| n103
  n19 -->|Applied by| n21
  n19 -->|Applied by| n24
  n19 -->|Applied by| n23
  n19 -->|Applied by| n25
  n19 -->|Applied by| n77
  n20 -->|Written in| n318
  n21 -->|Depends on| n341
  n22 -->|Serves| n103
  n22 -->|Part of| n21
  n22 -->|For| n6
  n22 -->|Depends on| n28
  n22 -->|Depends on| n323
  n22 -->|Depends on| n342
  n22 -->|Depends on| n187
  n22 -->|Depends on| n20
  n22 -->|Depends on| n290
  n22 -->|Depends on| n299
  n22 -->|Depends on| n10
  n22 -->|Depends on| n11
  n22 -->|Depends on| n8
  n23 -->|Serves| n103
  n23 -->|Part of| n21
  n23 -->|For| n6
  n23 -->|Depends on| n27
  n23 -->|Depends on| n174
  n23 -->|Depends on| n201
  n23 -->|Depends on| n20
  n23 -->|Depends on| n290
  n23 -->|Depends on| n8
  n23 -->|Depends on| n299
  n23 -->|Depends on| n10
  n23 -->|Depends on| n11
  n24 -->|Serves| n103
  n24 -->|Part of| n21
  n24 -->|For| n6
  n24 -->|Depends on| n27
  n24 -->|Depends on| n174
  n24 -->|Depends on| n201
  n24 -->|Depends on| n198
  n24 -->|Depends on| n20
  n24 -->|Depends on| n290
  n24 -->|Depends on| n8
  n24 -->|Depends on| n299
  n24 -->|Depends on| n10
  n25 -->|Serves| n103
  n25 -->|Part of| n21
  n25 -->|For| n6
  n25 -->|Depends on| n26
  n25 -->|Depends on| n323
  n25 -->|Depends on| n342
  n25 -->|Depends on| n20
  n25 -->|Depends on| n290
  n25 -->|Depends on| n9
  n25 -->|Depends on| n299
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
  n35 -->|Written in| n318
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
  n85 -->|Depends on| n382
  n86 -->|Implements| n94
  n87 -->|Implements| n98
  n87 -->|Depends on| n63
  n87 -->|Depends on| n385
  n88 -->|Implements| n95
  n88 -->|Depends on| n380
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
  n167 -->|Serves| n104
  n167 -->|Serves| n105
  n167 -->|Serves| n106
  n167 -->|Serves| n107
  n168 -->|Serves| n104
  n168 -->|Serves| n105
  n168 -->|Serves| n106
  n168 -->|Serves| n107
  n169 -->|Serves| n104
  n169 -->|Serves| n105
  n169 -->|Serves| n106
  n169 -->|Serves| n107
  n169 -->|Serves| n108
  n170 -->|Serves| n104
  n170 -->|Serves| n105
  n170 -->|Serves| n106
  n170 -->|Serves| n107
  n170 -->|Serves| n108
  n172 -->|Implements| n171
  n172 -->|Depends on| n182
  n172 -->|Depends on| n189
  n172 -->|Depends on| n197
  n172 -->|Depends on| n292
  n172 -->|Depends on| n294
  n172 -->|Depends on| n290
  n173 -->|Implements| n171
  n173 -->|Depends on| n182
  n173 -->|Depends on| n189
  n173 -->|Depends on| n188
  n173 -->|Depends on| n292
  n173 -->|Depends on| n294
  n173 -->|Depends on| n290
  n173 -->|Depends on| n10
  n175 -->|Serves| n106
  n175 -->|Implements| n174
  n175 -->|Implements| n176
  n177 -->|Serves| n106
  n177 -->|Depends on| n178
  n178 -->|Serves| n106
  n180 -->|Implements| n174
  n180 -->|Depends on| n181
  n180 -->|Depends on| n292
  n180 -->|Depends on| n294
  n180 -->|Depends on| n290
  n180 -->|Depends on| n10
  n180 -->|Depends on| n312
  n181 -->|Serves| n104
  n182 -->|Serves| n104
  n183 -->|Implements| n201
  n183 -->|Depends on| n189
  n183 -->|Depends on| n188
  n183 -->|Depends on| n292
  n183 -->|Depends on| n294
  n183 -->|Depends on| n290
  n183 -->|Depends on| n10
  n183 -->|Depends on| n11
  n183 -->|Depends on| n171
  n184 -->|Implements| n204
  n184 -->|Depends on| n189
  n184 -->|Depends on| n292
  n184 -->|Depends on| n294
  n184 -->|Depends on| n290
  n184 -->|Depends on| n197
  n184 -->|Depends on| n10
  n184 -->|Depends on| n11
  n185 -->|Implements| n210
  n185 -->|Depends on| n190
  n185 -->|Depends on| n179
  n185 -->|Depends on| n16
  n185 -->|Depends on| n292
  n185 -->|Depends on| n294
  n185 -->|Depends on| n290
  n185 -->|Depends on| n293
  n185 -->|Depends on| n10
  n186 -->|Serves| n104
  n187 -->|Serves| n104
  n188 -->|Serves| n104
  n189 -->|Serves| n104
  n190 -->|Serves| n104
  n191 -->|Serves| n106
  n191 -->|Implements| n322
  n191 -->|Depends on| n200
  n191 -->|Depends on| n186
  n192 -->|Serves| n106
  n192 -->|Applied by| n322
  n192 -->|Applied by| n200
  n192 -->|Applied by| n191
  n193 -->|Serves| n106
  n194 -->|Serves| n106
  n194 -->|Implements| n198
  n195 -->|Serves| n106
  n195 -->|Implements| n198
  n195 -->|Depends on| n8
  n196 -->|Serves| n106
  n196 -->|Implements| n198
  n197 -->|Serves| n104
  n199 -->|Serves| n106
  n199 -->|Applied by| n198
  n199 -->|Applied by| n194
  n199 -->|Applied by| n196
  n199 -->|Applied by| n195
  n202 -->|Serves| n106
  n202 -->|Implements| n201
  n202 -->|Implements| n203
  n202 -->|Depends on| n189
  n202 -->|Depends on| n188
  n202 -->|Depends on| n10
  n205 -->|Serves| n106
  n205 -->|Depends on| n208
  n206 -->|Serves| n106
  n206 -->|Implements| n204
  n206 -->|Implements| n207
  n208 -->|Serves| n106
  n209 -->|Serves| n106
  n209 -->|Applied by| n197
  n209 -->|Applied by| n208
  n209 -->|Applied by| n205
  n209 -->|Applied by| n178
  n209 -->|Applied by| n177
  n209 -->|Applied by| n193
  n209 -->|Applied by| n204
  n209 -->|Applied by| n184
  n209 -->|Applied by| n207
  n209 -->|Applied by| n206
  n211 -->|Serves| n106
  n211 -->|Applied by| n179
  n211 -->|Applied by| n210
  n211 -->|Applied by| n185
  n211 -->|Applied by| n213
  n211 -->|Applied by| n212
  n212 -->|Serves| n106
  n212 -->|Implements| n210
  n212 -->|Implements| n213
  n214 -->|Serves| n106
  n214 -->|Implements| n228
  n214 -->|Depends on| n224
  n216 -->|Serves| n106
  n216 -->|Implements| n218
  n216 -->|Implements| n217
  n219 -->|Implements| n228
  n220 -->|Implements| n229
  n221 -->|Implements| n215
  n222 -->|Serves| n106
  n222 -->|Applied by| n228
  n222 -->|Applied by| n229
  n222 -->|Applied by| n215
  n222 -->|Applied by| n218
  n222 -->|Applied by| n219
  n222 -->|Applied by| n220
  n222 -->|Applied by| n221
  n222 -->|Applied by| n227
  n222 -->|Applied by| n214
  n222 -->|Applied by| n225
  n222 -->|Applied by| n216
  n223 -->|Written in| n318
  n225 -->|Serves| n106
  n225 -->|Implements| n215
  n225 -->|Implements| n226
  n225 -->|Depends on| n294
  n225 -->|Depends on| n377
  n225 -->|Depends on| n10
  n225 -->|Depends on| n223
  n227 -->|Implements| n218
  n230 -->|Chooses| n194
  n230 -->|In| n247
  n230 -->|Follows| n80
  n230 -->|Serves| n106
  n231 -->|Verifies| n2
  n231 -->|In| n268
  n231 -->|Depends on| n5
  n231 -->|Depends on| n260
  n231 -->|Depends on| n258
  n232 -->|Verifies| n92
  n232 -->|Verifies| n101
  n232 -->|Verifies| n82
  n232 -->|Verifies| n91
  n232 -->|In| n268
  n232 -->|Depends on| n94
  n232 -->|Depends on| n98
  n232 -->|Depends on| n97
  n232 -->|Depends on| n95
  n232 -->|Depends on| n96
  n232 -->|Depends on| n81
  n232 -->|Depends on| n100
  n232 -->|Depends on| n260
  n232 -->|Depends on| n8
  n232 -->|Depends on| n258
  n233 -->|Verifies| n15
  n233 -->|In| n268
  n233 -->|Depends on| n15
  n233 -->|Depends on| n260
  n233 -->|Depends on| n8
  n233 -->|Depends on| n258
  n234 -->|Serves| n106
  n234 -->|Applied by| n230
  n234 -->|Applied by| n272
  n235 -->|Verifies| n206
  n235 -->|Verifies| n177
  n235 -->|In| n268
  n235 -->|Depends on| n204
  n235 -->|Depends on| n207
  n235 -->|Depends on| n177
  n235 -->|Depends on| n260
  n235 -->|Depends on| n258
  n235 -->|Depends on| n8
  n236 -->|Chooses| n315
  n236 -->|In| n268
  n236 -->|Follows| n78
  n236 -->|Serves| n106
  n237 -->|Chooses| n191
  n237 -->|In| n268
  n237 -->|Follows| n78
  n237 -->|Serves| n106
  n238 -->|Verifies| n191
  n238 -->|Verifies| n262
  n238 -->|In| n268
  n238 -->|Depends on| n322
  n238 -->|Depends on| n260
  n238 -->|Depends on| n258
  n239 -->|Serves| n106
  n239 -->|Applied by| n240
  n239 -->|Applied by| n270
  n239 -->|Applied by| n265
  n239 -->|Applied by| n253
  n239 -->|Applied by| n236
  n239 -->|Applied by| n237
  n240 -->|Chooses| n92
  n240 -->|Chooses| n101
  n240 -->|Chooses| n82
  n240 -->|Chooses| n91
  n240 -->|Chooses| n324
  n240 -->|Chooses| n316
  n240 -->|Chooses| n206
  n240 -->|Chooses| n175
  n240 -->|Chooses| n202
  n240 -->|Chooses| n343
  n240 -->|Chooses| n214
  n240 -->|Chooses| n225
  n240 -->|Chooses| n216
  n240 -->|Chooses| n212
  n240 -->|Chooses| n36
  n240 -->|Chooses| n2
  n240 -->|Chooses| n195
  n240 -->|In| n268
  n240 -->|Follows| n80
  n240 -->|Serves| n106
  n241 -->|Verifies| n44
  n241 -->|In| n268
  n241 -->|Depends on| n39
  n241 -->|Depends on| n54
  n241 -->|Depends on| n53
  n241 -->|Depends on| n56
  n241 -->|Depends on| n8
  n241 -->|Depends on| n260
  n241 -->|Depends on| n258
  n242 -->|Verifies| n320
  n242 -->|Verifies| n319
  n242 -->|Verifies| n315
  n242 -->|In| n268
  n242 -->|Depends on| n320
  n242 -->|Depends on| n319
  n242 -->|Depends on| n259
  n242 -->|Depends on| n311
  n242 -->|Depends on| n329
  n242 -->|Depends on| n346
  n242 -->|Depends on| n290
  n242 -->|Depends on| n328
  n242 -->|Depends on| n258
  n242 -->|Depends on| n8
  n243 -->|Verifies| n194
  n243 -->|In| n247
  n243 -->|Depends on| n198
  n243 -->|Depends on| n249
  n243 -->|Depends on| n248
  n244 -->|Verifies| n23
  n244 -->|Verifies| n24
  n244 -->|Verifies| n175
  n244 -->|Verifies| n202
  n244 -->|Verifies| n264
  n244 -->|In| n268
  n244 -->|Depends on| n24
  n244 -->|Depends on| n23
  n244 -->|Depends on| n176
  n244 -->|Depends on| n203
  n244 -->|Depends on| n201
  n244 -->|Depends on| n260
  n244 -->|Depends on| n20
  n244 -->|Depends on| n258
  n244 -->|Depends on| n8
  n244 -->|Depends on| n290
  n245 -->|Verifies| n195
  n245 -->|In| n268
  n245 -->|Depends on| n198
  n245 -->|Depends on| n249
  n245 -->|Depends on| n248
  n246 -->|Verifies| n196
  n246 -->|In| n271
  n246 -->|Depends on| n198
  n246 -->|Depends on| n249
  n246 -->|Depends on| n248
  n248 -->|Written in| n261
  n250 -->|Verifies| n320
  n250 -->|Verifies| n319
  n250 -->|In| n273
  n250 -->|Depends on| n320
  n250 -->|Depends on| n259
  n250 -->|Depends on| n290
  n250 -->|Depends on| n328
  n250 -->|Depends on| n258
  n251 -->|Verifies| n25
  n251 -->|Verifies| n343
  n251 -->|Verifies| n263
  n251 -->|In| n268
  n251 -->|Depends on| n25
  n251 -->|Depends on| n323
  n251 -->|Depends on| n344
  n251 -->|Depends on| n260
  n251 -->|Depends on| n20
  n251 -->|Depends on| n258
  n251 -->|Depends on| n8
  n251 -->|Depends on| n9
  n251 -->|Depends on| n290
  n252 -->|Verifies| n24
  n252 -->|Verifies| n175
  n252 -->|Verifies| n202
  n252 -->|Verifies| n264
  n252 -->|In| n268
  n252 -->|Depends on| n24
  n252 -->|Depends on| n176
  n252 -->|Depends on| n203
  n252 -->|Depends on| n260
  n252 -->|Depends on| n20
  n252 -->|Depends on| n258
  n252 -->|Depends on| n8
  n252 -->|Depends on| n290
  n253 -->|Chooses| n44
  n253 -->|In| n268
  n253 -->|Follows| n75
  n253 -->|Serves| n106
  n254 -->|Verifies| n206
  n254 -->|Verifies| n205
  n254 -->|In| n268
  n254 -->|Depends on| n204
  n254 -->|Depends on| n207
  n254 -->|Depends on| n205
  n254 -->|Depends on| n260
  n254 -->|Depends on| n258
  n254 -->|Depends on| n8
  n255 -->|Verifies| n214
  n255 -->|Verifies| n225
  n255 -->|Verifies| n216
  n255 -->|Verifies| n220
  n255 -->|In| n268
  n255 -->|Depends on| n228
  n255 -->|Depends on| n224
  n255 -->|Depends on| n215
  n255 -->|Depends on| n226
  n255 -->|Depends on| n229
  n255 -->|Depends on| n218
  n255 -->|Depends on| n217
  n255 -->|Depends on| n294
  n255 -->|Depends on| n10
  n255 -->|Depends on| n260
  n255 -->|Depends on| n258
  n256 -->|Verifies| n17
  n256 -->|Verifies| n212
  n256 -->|Verifies| n36
  n256 -->|Verifies| n257
  n256 -->|In| n268
  n256 -->|Depends on| n17
  n256 -->|Depends on| n213
  n256 -->|Depends on| n38
  n256 -->|Depends on| n260
  n256 -->|Depends on| n20
  n256 -->|Depends on| n258
  n256 -->|Depends on| n8
  n256 -->|Depends on| n10
  n256 -->|Depends on| n290
  n256 -->|Depends on| n299
  n257 -->|Serves| n106
  n257 -->|Implements| n18
  n257 -->|Depends on| n260
  n258 -->|Written in| n261
  n262 -->|Serves| n106
  n262 -->|Implements| n200
  n262 -->|Depends on| n260
  n263 -->|Serves| n106
  n263 -->|Implements| n26
  n263 -->|Depends on| n260
  n264 -->|Serves| n106
  n264 -->|Implements| n27
  n264 -->|Depends on| n260
  n265 -->|Chooses| n264
  n265 -->|Chooses| n263
  n265 -->|Chooses| n257
  n265 -->|Chooses| n266
  n265 -->|Chooses| n262
  n265 -->|In| n268
  n265 -->|Follows| n80
  n265 -->|Serves| n106
  n266 -->|Serves| n106
  n266 -->|Implements| n28
  n266 -->|Depends on| n260
  n267 -->|Verifies| n22
  n267 -->|Verifies| n343
  n267 -->|Verifies| n324
  n267 -->|Verifies| n266
  n267 -->|In| n268
  n267 -->|Depends on| n22
  n267 -->|Depends on| n323
  n267 -->|Depends on| n325
  n267 -->|Depends on| n344
  n267 -->|Depends on| n260
  n267 -->|Depends on| n20
  n267 -->|Depends on| n258
  n267 -->|Depends on| n290
  n269 -->|Verifies| n324
  n269 -->|Verifies| n316
  n269 -->|In| n268
  n269 -->|Depends on| n323
  n269 -->|Depends on| n325
  n269 -->|Depends on| n326
  n269 -->|Depends on| n317
  n269 -->|Depends on| n260
  n269 -->|Depends on| n258
  n269 -->|Depends on| n10
  n269 -->|Depends on| n8
  n270 -->|Chooses| n220
  n270 -->|In| n268
  n270 -->|Follows| n75
  n270 -->|Serves| n106
  n272 -->|Chooses| n196
  n272 -->|In| n271
  n272 -->|Follows| n80
  n272 -->|Serves| n106
  n274 -->|Serves| n109
  n275 -->|Serves| n109
  n276 -->|Serves| n109
  n277 -->|Serves| n109
  n278 -->|Serves| n109
  n278 -->|Applied by| n280
  n279 -->|Ships| n288
  n279 -->|Follows the policy| n289
  n280 -->|Chooses| n195
  n280 -->|In| n306
  n280 -->|Follows| n80
  n281 -->|Serves| n109
  n283 -->|Runs elsewhere| n279
  n283 -->|Its writer's settings| n282
  n284 -->|Serves| n109
  n285 -->|Serves| n109
  n286 -->|Ships| n283
  n287 -->|Serves| n109
  n289 -->|Its obligations| n277
  n289 -->|Its obligations| n284
  n289 -->|Its obligations| n276
  n289 -->|Its obligations| n285
  n289 -->|Its obligations| n281
  n289 -->|Its obligations| n274
  n289 -->|Its obligations| n275
  n289 -->|Its obligations| n287
  n290 -->|Serves| n104
  n291 -->|Serves| n104
  n292 -->|Serves| n104
  n293 -->|Serves| n104
  n294 -->|Serves| n104
  n295 -->|Serves| n104
  n296 -->|Serves| n104
  n297 -->|Serves| n104
  n298 -->|Serves| n104
  n299 -->|Serves| n104
  n301 -->|Serves| n106
  n302 -->|Chooses| n315
  n302 -->|Chooses| n321
  n302 -->|Chooses| n42
  n302 -->|Chooses| n330
  n302 -->|Chooses| n219
  n302 -->|Chooses| n220
  n302 -->|Chooses| n221
  n302 -->|Chooses| n227
  n302 -->|Chooses| n44
  n302 -->|In| n306
  n303 -->|Serves| n106
  n304 -->|Serves| n106
  n304 -->|Applied by| n305
  n305 -->|In| n268
  n305 -->|Follows| n80
  n305 -->|Serves| n106
  n307 -->|Chooses| n85
  n307 -->|In| n300
  n308 -->|Serves| n106
  n308 -->|Applied by| n302
  n308 -->|Applied by| n307
  n309 -->|Serves| n104
  n310 -->|Serves| n104
  n312 -->|Serves| n104
  n313 -->|Serves| n104
  n315 -->|Serves| n106
  n315 -->|Implements| n314
  n315 -->|Depends on| n379
  n315 -->|Depends on| n311
  n315 -->|Depends on| n8
  n316 -->|Implements| n326
  n316 -->|Implements| n317
  n316 -->|Depends on| n8
  n319 -->|Serves| n106
  n319 -->|Depends on| n329
  n319 -->|Depends on| n346
  n319 -->|Depends on| n9
  n319 -->|Depends on| n8
  n320 -->|Serves| n106
  n320 -->|Depends on| n319
  n320 -->|Depends on| n314
  n320 -->|Depends on| n329
  n320 -->|Depends on| n346
  n320 -->|Depends on| n290
  n320 -->|Depends on| n11
  n320 -->|Depends on| n9
  n320 -->|Depends on| n328
  n321 -->|Implements| n341
  n321 -->|Depends on| n290
  n321 -->|Depends on| n320
  n324 -->|Implements| n323
  n324 -->|Implements| n325
  n324 -->|Depends on| n15
  n324 -->|Depends on| n10
  n328 -->|Written in| n318
  n329 -->|Serves| n104
  n330 -->|Implements| n323
  n330 -->|Depends on| n16
  n330 -->|Depends on| n293
  n332 -->|Implements| n341
  n332 -->|Depends on| n291
  n332 -->|Depends on| n290
  n332 -->|Depends on| n11
  n332 -->|Depends on| n320
  n333 -->|Implements| n342
  n333 -->|Depends on| n292
  n333 -->|Depends on| n294
  n333 -->|Depends on| n290
  n333 -->|Depends on| n299
  n335 -->|Serves| n106
  n337 -->|Serves| n104
  n338 -->|Implements| n326
  n338 -->|Uses| n340
  n338 -->|Depends on| n327
  n338 -->|Depends on| n337
  n338 -->|Depends on| n8
  n338 -->|Depends on| n67
  n339 -->|Implements| n331
  n339 -->|Uses| n340
  n339 -->|Depends on| n348
  n343 -->|Serves| n106
  n343 -->|Implements| n342
  n343 -->|Implements| n344
  n343 -->|Depends on| n290
  n343 -->|Depends on| n323
  n347 -->|Serves| n106
  n347 -->|Applied by| n341
  n347 -->|Applied by| n332
  n347 -->|Applied by| n321
  n347 -->|Applied by| n331
  n347 -->|Applied by| n339
  n347 -->|Applied by| n345
  n347 -->|Applied by| n323
  n347 -->|Applied by| n325
  n347 -->|Applied by| n330
  n347 -->|Applied by| n324
  n347 -->|Applied by| n326
  n347 -->|Applied by| n338
  n347 -->|Applied by| n317
  n347 -->|Applied by| n316
  n347 -->|Applied by| n336
  n348 -->|Written in| n318
  n349 -->|Defined by| n374
  n349 -->|Read in| n56
  n349 -->|Depends on| n374
  n350 -->|Defined by| n374
  n350 -->|Read in| n56
  n350 -->|Depends on| n374
  n351 -->|Defined by| n374
  n351 -->|Read in| n56
  n351 -->|Depends on| n374
  n352 -->|Defined by| n374
  n352 -->|Read in| n56
  n352 -->|Depends on| n374
  n353 -->|Defined by| n374
  n353 -->|Read in| n56
  n353 -->|Depends on| n374
  n354 -->|Defined by| n374
  n354 -->|Read in| n56
  n354 -->|Depends on| n374
  n355 -->|Defined by| n374
  n355 -->|Read in| n56
  n355 -->|Depends on| n374
  n356 -->|Defined by| n374
  n356 -->|Read in| n56
  n356 -->|Depends on| n374
  n356 -->|Depends on| n373
  n357 -->|Defined by| n374
  n357 -->|Read in| n56
  n357 -->|Depends on| n374
  n358 -->|Defined by| n374
  n358 -->|Read in| n56
  n358 -->|Depends on| n374
  n359 -->|Defined by| n374
  n359 -->|Read in| n56
  n359 -->|Depends on| n374
  n360 -->|Defined by| n374
  n360 -->|Read in| n56
  n360 -->|Depends on| n374
  n361 -->|Defined by| n374
  n361 -->|Read in| n56
  n361 -->|Depends on| n374
  n362 -->|Defined by| n374
  n362 -->|Read in| n56
  n362 -->|Depends on| n374
  n363 -->|Defined by| n374
  n363 -->|Read in| n56
  n363 -->|Depends on| n374
  n364 -->|Defined by| n374
  n364 -->|Read in| n56
  n364 -->|Depends on| n374
  n364 -->|Depends on| n373
  n365 -->|Defined by| n374
  n365 -->|Read in| n56
  n365 -->|Depends on| n374
  n366 -->|Defined by| n374
  n366 -->|Read in| n56
  n366 -->|Depends on| n374
  n366 -->|Depends on| n8
  n367 -->|Defined by| n374
  n367 -->|Read in| n56
  n367 -->|Depends on| n374
  n368 -->|Defined by| n374
  n368 -->|Read in| n56
  n368 -->|Depends on| n374
  n369 -->|Defined by| n374
  n369 -->|Read in| n56
  n369 -->|Depends on| n374
  n370 -->|Defined by| n374
  n370 -->|Read in| n56
  n370 -->|Depends on| n374
  n371 -->|Defined by| n374
  n371 -->|Read in| n56
  n371 -->|Depends on| n374
  n371 -->|Depends on| n373
  n372 -->|Defined by| n374
  n372 -->|Read in| n56
  n372 -->|Depends on| n374
  n373 -->|Defined by| n374
  n373 -->|Read in| n56
  n373 -->|Depends on| n374
  n375 -->|Defined by| n374
  n375 -->|Read in| n56
  n375 -->|Depends on| n374
  n376 -->|Serves| n104
  n377 -->|Serves| n104
  n378 -->|Serves| n104
  n379 -->|Serves| n104
  n380 -->|Serves| n104
  n381 -->|Serves| n104
  n382 -->|Serves| n104
  n383 -->|Serves| n104
  n384 -->|Serves| n104
  n385 -->|Serves| n104
  n45 -.->|Refines| n10
  n374 -.->|Refines| n312
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n1 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
