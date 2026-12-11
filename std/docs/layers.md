# Layers

*The graph in force on 11 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph access["Standard library · Access"]
    n0["Anyone<br/><small>Audience</small>"]:::neutral
    n1["The caller kept in memory<br/><small>Function</small>"]:::held
    n2["The caller of the request<br/><small>Implementation</small>"]:::neutral
    n3["Each caller is kept to their own records<br/><small>Architecture decision</small>"]:::held
    n4["An entry point says who may call it<br/><small>Architecture decision</small>"]:::held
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
    n162["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n163["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n164["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n165["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n166["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph repository["Standard library · Repositories on GitHub"]
    n167["The automatic merge<br/><small>Port</small>"]:::neutral
    n168["The automatic merge, by GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n169["The automatic merge, in a session of Claude Code<br/><small>Implementation</small>"]:::neutral
    n170["The branches<br/><small>Port</small>"]:::neutral
    n171["Branches kept in memory<br/><small>Function</small>"]:::held
    n172["The branches a scenario keeps<br/><small>Port</small>"]:::neutral
    n173["An environment compared with its settings<br/><small>Function</small>"]:::held
    n174["The parts of an environment<br/><small>Vocabulary</small>"]:::neutral
    n175["The artefact that keeps a shipment's evidence<br/><small>Decision</small>"]:::neutral
    n176["Git's branches<br/><small>Implementation</small>"]:::neutral
    n177["Git's command line<br/><small>Standard</small>"]:::neutral
    n178["GitHub's ways of asking a merge once it holds<br/><small>Standard</small>"]:::neutral
    n179["GitHub's pull requests, by its command line<br/><small>Implementation</small>"]:::neutral
    n180["GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n181["GitHub's command line, for runs<br/><small>Implementation</small>"]:::neutral
    n182["GitHub's history of a path<br/><small>Standard</small>"]:::neutral
    n183["A site on GitHub Pages<br/><small>Standard</small>"]:::neutral
    n184["GitHub's API for pull requests<br/><small>Standard</small>"]:::neutral
    n185["GitHub's API for a repository<br/><small>Standard</small>"]:::neutral
    n186["GitHub's runs and attestations<br/><small>Standard</small>"]:::neutral
    n187["A project's history on GitHub<br/><small>Function</small>"]:::held
    n188["A page carries its day; its history is where the repository keeps it<br/><small>Architecture decision</small>"]:::held
    n189["Where an identity is kept<br/><small>Vocabulary</small>"]:::neutral
    n190["Merged by a person<br/><small>Function</small>"]:::held
    n191["Merged once it holds, unless people decided<br/><small>Function</small>"]:::held
    n192["Merged when it holds<br/><small>Function</small>"]:::held
    n193["How GitHub merges a pull request<br/><small>Vocabulary</small>"]:::neutral
    n194["How a pull request is merged<br/><small>Port</small>"]:::neutral
    n195["How a pull request merges is a strategy<br/><small>Architecture decision</small>"]:::held
    n196["Where a project is on GitHub<br/><small>Port</small>"]:::neutral
    n197["Pull requests<br/><small>Port</small>"]:::neutral
    n198["Pull requests kept in memory<br/><small>Function</small>"]:::held
    n199["The pull requests a scenario keeps<br/><small>Port</small>"]:::neutral
    n200["A repository on GitHub<br/><small>Port</small>"]:::neutral
    n201["A repository compared with its settings<br/><small>Function</small>"]:::held
    n202["A repository kept in memory<br/><small>Function</small>"]:::held
    n203["The repositories a scenario keeps<br/><small>Port</small>"]:::neutral
    n204["The parts of a repository's settings<br/><small>Vocabulary</small>"]:::neutral
    n205["A repository is set by its project's graph<br/><small>Architecture decision</small>"]:::held
    n206["The runs of a repository<br/><small>Port</small>"]:::neutral
    n207["What a run kept comes back by a pull request<br/><small>Architecture decision</small>"]:::held
    n208["Runs kept in memory<br/><small>Function</small>"]:::held
    n209["The runs a scenario keeps<br/><small>Port</small>"]:::neutral
  end
  subgraph running["Standard library · Running"]
    n210["A clock stopped<br/><small>Function</small>"]:::held
    n211["Serving HTTP<br/><small>Port</small>"]:::neutral
    n212["Lines kept<br/><small>Function</small>"]:::held
    n213["The lines printed<br/><small>Port</small>"]:::neutral
    n214["Printing as it goes<br/><small>Port</small>"]:::neutral
    n215["The machine's clock<br/><small>Implementation</small>"]:::neutral
    n216["The machine's timers<br/><small>Implementation</small>"]:::held
    n217["A server of Node.js<br/><small>Implementation</small>"]:::neutral
    n218["A command that keeps running asks the machine through ports<br/><small>Architecture decision</small>"]:::held
    n219["What a realization of this module says<br/><small>Message catalog</small>"]:::neutral
    n220["The instant of the scenarios<br/><small>Decision</small>"]:::neutral
    n221["A server in memory<br/><small>Function</small>"]:::held
    n222["The server asked<br/><small>Port</small>"]:::neutral
    n223["The standard output<br/><small>Implementation</small>"]:::neutral
    n224["The clock<br/><small>Port</small>"]:::neutral
    n225["Timers<br/><small>Port</small>"]:::neutral
  end
  subgraph scenarios["Standard library · Scenarios"]
    n226["Each way of merging where it is played<br/><small>Technical choice</small>"]:::held
    n227["Who calls, kept in memory<br/><small>Scenario</small>"]:::held
    n228["The device, in memory<br/><small>Scenario</small>"]:::held
    n229["Seeded draws keep their promise<br/><small>Scenario</small>"]:::held
    n230["Every way of merging is played<br/><small>Architecture decision</small>"]:::held
    n231["An environment kept in memory<br/><small>Scenario</small>"]:::held
    n232["The formats of the scenarios<br/><small>Technical choice</small>"]:::held
    n233["The scenarios' history, on GitHub<br/><small>Technical choice</small>"]:::held
    n234["A project's history on GitHub<br/><small>Scenario</small>"]:::held
    n235["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n236["In memory<br/><small>Technical choice</small>"]:::held
    n237["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n238["The languages read by the engine<br/><small>Scenario</small>"]:::held
    n239["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
    n240["Merged by a person, played<br/><small>Scenario</small>"]:::held
    n241["A pull request merged once it holds<br/><small>Scenario</small>"]:::held
    n242["Merged unless people decided, played<br/><small>Scenario</small>"]:::held
    n243["Merged when it holds, played<br/><small>Scenario</small>"]:::held
    n244["Merged by a person<br/><small>Environment</small>"]:::neutral
    n245["What the scenarios of merging check<br/><small>Message catalog</small>"]:::neutral
    n246["Ways of merging, played<br/><small>Decision</small>"]:::neutral
    n247["Documents without a format<br/><small>Scenario</small>"]:::held
    n248["A version carried across the projects<br/><small>Scenario</small>"]:::held
    n249["A pull request opened<br/><small>Scenario</small>"]:::held
    n250["Read by the engine that builds<br/><small>Technical choice</small>"]:::held
    n251["A repository kept in memory<br/><small>Scenario</small>"]:::held
    n252["Running, in memory<br/><small>Scenario</small>"]:::held
    n253["A run brought back only when GitHub attests it<br/><small>Scenario</small>"]:::held
    n254["Where the scenarios' runs are brought back from<br/><small>Function</small>"]:::held
    n255["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n256["A command's line, in the scenarios<br/><small>Decision</small>"]:::neutral
    n257["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n258["The language of the library's scenarios<br/><small>Decision</small>"]:::neutral
    n259["Where the scenarios' project is on GitHub<br/><small>Function</small>"]:::held
    n260["How the scenarios' versions are carried<br/><small>Function</small>"]:::held
    n261["How the scenarios' pull requests are opened<br/><small>Function</small>"]:::held
    n262["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n263["How the scenarios' site is made<br/><small>Function</small>"]:::held
    n264["A site made from its projects<br/><small>Scenario</small>"]:::held
    n265["Test<br/><small>Environment</small>"]:::neutral
    n266["The tooling, in memory<br/><small>Scenario</small>"]:::held
    n267["Waiting on the machine<br/><small>Technical choice</small>"]:::held
    n268["Merged when it holds<br/><small>Environment</small>"]:::neutral
    n269["Merged when it holds, where it is played<br/><small>Technical choice</small>"]:::held
    n270["Without formats<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Standard library · SDLC"]
    n271["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n272["Its data reviewed<br/><small>Obligation</small>"]:::neutral
    n273["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n274["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n275["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n276["The next version<br/><small>Shipment</small>"]:::unknown
    n277["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n278["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n279["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n280["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n281["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n282["Its rules held<br/><small>Obligation</small>"]:::neutral
    n283["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n284["The standard library<br/><small>Artefact</small>"]:::unknown
    n285["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph system["Standard library · System"]
    n286["Exit status<br/><small>Standard</small>"]:::neutral
    n287["Node.js process arguments<br/><small>Standard</small>"]:::neutral
    n288["Node.js command line and child processes<br/><small>Standard</small>"]:::neutral
    n289["Node.js character encodings<br/><small>Standard</small>"]:::neutral
    n290["Node.js events<br/><small>Standard</small>"]:::neutral
    n291["Node.js module specifiers<br/><small>Standard</small>"]:::neutral
    n292["Node.js process and console<br/><small>Standard</small>"]:::neutral
    n293["npm's command line<br/><small>Standard</small>"]:::neutral
    n294["npm's manifest<br/><small>Standard</small>"]:::neutral
    n295["POSIX signals and errors<br/><small>Standard</small>"]:::neutral
  end
  subgraph taken["Standard library · What it takes"]
    n296["Browser<br/><small>Environment</small>"]:::neutral
    n297["commands<br/><small>Package</small>"]:::neutral
    n298["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n299["documents<br/><small>Package</small>"]:::neutral
    n300["Local<br/><small>Environment</small>"]:::neutral
    n301["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n302["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph text["Standard library · Text"]
    n303["Positions in a file<br/><small>Standard</small>"]:::neutral
    n304["Characters that do not show<br/><small>Standard</small>"]:::neutral
    n305["JSON formatting<br/><small>Decision</small>"]:::neutral
    n306["Text file<br/><small>Standard</small>"]:::neutral
    n307["Unified differences<br/><small>Standard</small>"]:::neutral
  end
  subgraph tooling["Standard library · Tooling"]
    n308["Formats of an answer<br/><small>Port</small>"]:::neutral
    n309["Documents in JSON<br/><small>Function</small>"]:::held
    n310["A browser kept in memory<br/><small>Function</small>"]:::held
    n311["Browser script<br/><small>Port</small>"]:::neutral
    n312["The language the library's commands and tools speak in.<br/><small>Decision</small>"]:::neutral
    n313["A command's line, read<br/><small>Function</small>"]:::held
    n314["Commands, their lines read and their answers written<br/><small>Function</small>"]:::held
    n315["Commands run in the engine<br/><small>Implementation</small>"]:::neutral
    n316["Where the earlier versions are read<br/><small>Port</small>"]:::neutral
    n317["Project files<br/><small>Port</small>"]:::neutral
    n318["Files kept in memory<br/><small>Function</small>"]:::held
    n319["Files written<br/><small>Port</small>"]:::neutral
    n320["Headless browser<br/><small>Port</small>"]:::neutral
    n321["Chromium without a screen<br/><small>Decision</small>"]:::neutral
    n322["What std's exposures say of a line<br/><small>Message catalog</small>"]:::neutral
    n323["Long options<br/><small>Standard</small>"]:::neutral
    n324["The machine's files<br/><small>Implementation</small>"]:::neutral
    n325["What the machine must also have<br/><small>Port</small>"]:::neutral
    n326["Node's command line<br/><small>Implementation</small>"]:::neutral
    n327["Programs run by Node<br/><small>Implementation</small>"]:::neutral
    n328["Where a package comes from<br/><small>Vocabulary</small>"]:::neutral
    n329["Where a package comes from<br/><small>Port</small>"]:::neutral
    n330["Playwright's API<br/><small>Standard</small>"]:::neutral
    n331["Chromium, driven by Playwright<br/><small>Implementation</small>"]:::neutral
    n332["Playwright's browser, installed<br/><small>Implementation</small>"]:::neutral
    n333["Playwright<br/><small>Package</small>"]:::held
    n334["Commands of a program<br/><small>Port</small>"]:::neutral
    n335["Programs run<br/><small>Port</small>"]:::neutral
    n336["Programs run in memory<br/><small>Function</small>"]:::held
    n337["The programs a scenario keeps: the file it says a program writes is written when that program runs.<br/><small>Port</small>"]:::neutral
    n338["What repairs a project<br/><small>Port</small>"]:::neutral
    n339["The options of every command<br/><small>Decision</small>"]:::neutral
    n340["The SDLC's tooling is realized once<br/><small>Architecture decision</small>"]:::held
    n341["What the library's tools say<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph typescript["Standard library · TypeScript"]
    n342["List on several lines<br/><small>Syntax element</small>"]:::held
    n343["Type assertion<br/><small>Syntax element</small>"]:::held
    n344["Assignment<br/><small>Syntax element</small>"]:::held
    n345["Async function of a block<br/><small>Syntax element</small>"]:::held
    n346["Waiting<br/><small>Syntax element</small>"]:::held
    n347["Call<br/><small>Syntax element</small>"]:::held
    n348["Constant<br/><small>Syntax element</small>"]:::held
    n349["Default import<br/><small>Syntax element</small>"]:::held
    n350["Documentation comment<br/><small>Syntax element</small>"]:::held
    n351["Export<br/><small>Syntax element</small>"]:::held
    n352["Condition<br/><small>Syntax element</small>"]:::held
    n353["List on one line<br/><small>Syntax element</small>"]:::held
    n354["Comment<br/><small>Syntax element</small>"]:::held
    n355["Property access<br/><small>Syntax element</small>"]:::held
    n356["Title of a module<br/><small>Syntax element</small>"]:::held
    n357["Import of names<br/><small>Syntax element</small>"]:::held
    n358["Object on several lines<br/><small>Syntax element</small>"]:::held
    n359["Object<br/><small>Syntax element</small>"]:::held
    n360["Object type<br/><small>Syntax element</small>"]:::held
    n361["Optional property access<br/><small>Syntax element</small>"]:::held
    n362["Optional property of a type<br/><small>Syntax element</small>"]:::held
    n363["Group<br/><small>Syntax element</small>"]:::held
    n364["Property<br/><small>Syntax element</small>"]:::held
    n365["Strict inequality<br/><small>Syntax element</small>"]:::held
    n366["Text<br/><small>Syntax element</small>"]:::held
    n367["The syntax of the programs written in TypeScript<br/><small>Standard</small>"]:::neutral
    n368["Union type<br/><small>Syntax element</small>"]:::held
  end
  subgraph web["Standard library · Web"]
    n369["CSSOM View<br/><small>Standard</small>"]:::neutral
    n370["HTTP<br/><small>Standard</small>"]:::neutral
    n371["Media Queries Level 5<br/><small>Standard</small>"]:::neutral
    n372["Media types<br/><small>Standard</small>"]:::neutral
    n373["Screen Wake Lock API<br/><small>Standard</small>"]:::neutral
    n374["Server-sent events<br/><small>Standard</small>"]:::neutral
    n375["UI events<br/><small>Standard</small>"]:::neutral
    n376["URI<br/><small>Standard</small>"]:::neutral
    n377["Web Audio API<br/><small>Standard</small>"]:::neutral
    n378["Web Speech API<br/><small>Standard</small>"]:::neutral
  end
  n0 -->|Serves| n102
  n1 -->|Serves| n102
  n1 -->|Implements| n5
  n2 -->|Implements| n5
  n3 -->|Serves| n102
  n3 -->|Applied by| n5
  n3 -->|Applied by| n2
  n3 -->|Applied by| n1
  n4 -->|Serves| n102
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
  n17 -->|Depends on| n206
  n17 -->|Depends on| n41
  n17 -->|Depends on| n20
  n17 -->|Depends on| n286
  n17 -->|Depends on| n8
  n17 -->|Depends on| n10
  n17 -->|Depends on| n295
  n19 -->|Serves| n103
  n19 -->|Applied by| n21
  n19 -->|Applied by| n24
  n19 -->|Applied by| n23
  n19 -->|Applied by| n25
  n19 -->|Applied by| n77
  n20 -->|Written in| n312
  n21 -->|Depends on| n334
  n22 -->|Serves| n103
  n22 -->|Part of| n21
  n22 -->|For| n6
  n22 -->|Depends on| n28
  n22 -->|Depends on| n317
  n22 -->|Depends on| n335
  n22 -->|Depends on| n183
  n22 -->|Depends on| n20
  n22 -->|Depends on| n286
  n22 -->|Depends on| n295
  n22 -->|Depends on| n10
  n22 -->|Depends on| n11
  n22 -->|Depends on| n8
  n23 -->|Serves| n103
  n23 -->|Part of| n21
  n23 -->|For| n6
  n23 -->|Depends on| n27
  n23 -->|Depends on| n170
  n23 -->|Depends on| n197
  n23 -->|Depends on| n20
  n23 -->|Depends on| n286
  n23 -->|Depends on| n8
  n23 -->|Depends on| n295
  n23 -->|Depends on| n10
  n23 -->|Depends on| n11
  n24 -->|Serves| n103
  n24 -->|Part of| n21
  n24 -->|For| n6
  n24 -->|Depends on| n27
  n24 -->|Depends on| n170
  n24 -->|Depends on| n197
  n24 -->|Depends on| n194
  n24 -->|Depends on| n20
  n24 -->|Depends on| n286
  n24 -->|Depends on| n8
  n24 -->|Depends on| n295
  n24 -->|Depends on| n10
  n25 -->|Serves| n103
  n25 -->|Part of| n21
  n25 -->|For| n6
  n25 -->|Depends on| n26
  n25 -->|Depends on| n317
  n25 -->|Depends on| n335
  n25 -->|Depends on| n20
  n25 -->|Depends on| n286
  n25 -->|Depends on| n9
  n25 -->|Depends on| n295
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
  n35 -->|Written in| n312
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
  n85 -->|Depends on| n375
  n86 -->|Implements| n94
  n87 -->|Implements| n98
  n87 -->|Depends on| n63
  n87 -->|Depends on| n378
  n88 -->|Implements| n95
  n88 -->|Depends on| n373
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
  n162 -->|Serves| n104
  n162 -->|Serves| n105
  n162 -->|Serves| n106
  n162 -->|Serves| n107
  n163 -->|Serves| n104
  n163 -->|Serves| n105
  n163 -->|Serves| n106
  n163 -->|Serves| n107
  n164 -->|Serves| n104
  n164 -->|Serves| n105
  n164 -->|Serves| n106
  n164 -->|Serves| n107
  n165 -->|Serves| n104
  n165 -->|Serves| n105
  n165 -->|Serves| n106
  n165 -->|Serves| n107
  n165 -->|Serves| n108
  n166 -->|Serves| n104
  n166 -->|Serves| n105
  n166 -->|Serves| n106
  n166 -->|Serves| n107
  n166 -->|Serves| n108
  n168 -->|Implements| n167
  n168 -->|Depends on| n178
  n168 -->|Depends on| n185
  n168 -->|Depends on| n193
  n168 -->|Depends on| n288
  n168 -->|Depends on| n290
  n168 -->|Depends on| n286
  n169 -->|Implements| n167
  n169 -->|Depends on| n178
  n169 -->|Depends on| n185
  n169 -->|Depends on| n184
  n169 -->|Depends on| n288
  n169 -->|Depends on| n290
  n169 -->|Depends on| n286
  n169 -->|Depends on| n10
  n171 -->|Serves| n106
  n171 -->|Implements| n170
  n171 -->|Implements| n172
  n173 -->|Serves| n106
  n173 -->|Depends on| n174
  n174 -->|Serves| n106
  n176 -->|Implements| n170
  n176 -->|Depends on| n177
  n176 -->|Depends on| n288
  n176 -->|Depends on| n290
  n176 -->|Depends on| n286
  n176 -->|Depends on| n10
  n176 -->|Depends on| n306
  n177 -->|Serves| n104
  n178 -->|Serves| n104
  n179 -->|Implements| n197
  n179 -->|Depends on| n185
  n179 -->|Depends on| n184
  n179 -->|Depends on| n288
  n179 -->|Depends on| n290
  n179 -->|Depends on| n286
  n179 -->|Depends on| n10
  n179 -->|Depends on| n11
  n179 -->|Depends on| n167
  n180 -->|Implements| n200
  n180 -->|Depends on| n185
  n180 -->|Depends on| n288
  n180 -->|Depends on| n290
  n180 -->|Depends on| n286
  n180 -->|Depends on| n193
  n180 -->|Depends on| n10
  n180 -->|Depends on| n11
  n181 -->|Implements| n206
  n181 -->|Depends on| n186
  n181 -->|Depends on| n175
  n181 -->|Depends on| n16
  n181 -->|Depends on| n288
  n181 -->|Depends on| n290
  n181 -->|Depends on| n286
  n181 -->|Depends on| n289
  n181 -->|Depends on| n10
  n182 -->|Serves| n104
  n183 -->|Serves| n104
  n184 -->|Serves| n104
  n185 -->|Serves| n104
  n186 -->|Serves| n104
  n187 -->|Serves| n106
  n187 -->|Implements| n316
  n187 -->|Depends on| n196
  n187 -->|Depends on| n182
  n188 -->|Serves| n106
  n188 -->|Applied by| n316
  n188 -->|Applied by| n196
  n188 -->|Applied by| n187
  n189 -->|Serves| n106
  n190 -->|Serves| n106
  n190 -->|Implements| n194
  n191 -->|Serves| n106
  n191 -->|Implements| n194
  n191 -->|Depends on| n8
  n192 -->|Serves| n106
  n192 -->|Implements| n194
  n193 -->|Serves| n104
  n195 -->|Serves| n106
  n195 -->|Applied by| n194
  n195 -->|Applied by| n190
  n195 -->|Applied by| n192
  n195 -->|Applied by| n191
  n198 -->|Serves| n106
  n198 -->|Implements| n197
  n198 -->|Implements| n199
  n198 -->|Depends on| n185
  n198 -->|Depends on| n184
  n198 -->|Depends on| n10
  n201 -->|Serves| n106
  n201 -->|Depends on| n204
  n202 -->|Serves| n106
  n202 -->|Implements| n200
  n202 -->|Implements| n203
  n204 -->|Serves| n106
  n205 -->|Serves| n106
  n205 -->|Applied by| n193
  n205 -->|Applied by| n204
  n205 -->|Applied by| n201
  n205 -->|Applied by| n174
  n205 -->|Applied by| n173
  n205 -->|Applied by| n189
  n205 -->|Applied by| n200
  n205 -->|Applied by| n180
  n205 -->|Applied by| n203
  n205 -->|Applied by| n202
  n207 -->|Serves| n106
  n207 -->|Applied by| n175
  n207 -->|Applied by| n206
  n207 -->|Applied by| n181
  n207 -->|Applied by| n209
  n207 -->|Applied by| n208
  n208 -->|Serves| n106
  n208 -->|Implements| n206
  n208 -->|Implements| n209
  n210 -->|Serves| n106
  n210 -->|Implements| n224
  n210 -->|Depends on| n220
  n212 -->|Serves| n106
  n212 -->|Implements| n214
  n212 -->|Implements| n213
  n215 -->|Implements| n224
  n216 -->|Implements| n225
  n217 -->|Implements| n211
  n218 -->|Serves| n106
  n218 -->|Applied by| n224
  n218 -->|Applied by| n225
  n218 -->|Applied by| n211
  n218 -->|Applied by| n214
  n218 -->|Applied by| n215
  n218 -->|Applied by| n216
  n218 -->|Applied by| n217
  n218 -->|Applied by| n223
  n218 -->|Applied by| n210
  n218 -->|Applied by| n221
  n218 -->|Applied by| n212
  n219 -->|Written in| n312
  n221 -->|Serves| n106
  n221 -->|Implements| n211
  n221 -->|Implements| n222
  n221 -->|Depends on| n290
  n221 -->|Depends on| n370
  n221 -->|Depends on| n10
  n221 -->|Depends on| n219
  n223 -->|Implements| n214
  n226 -->|Chooses| n190
  n226 -->|In| n244
  n226 -->|Follows| n80
  n226 -->|Serves| n106
  n227 -->|Verifies| n1
  n227 -->|In| n265
  n227 -->|Depends on| n5
  n227 -->|Depends on| n257
  n227 -->|Depends on| n255
  n228 -->|Verifies| n92
  n228 -->|Verifies| n101
  n228 -->|Verifies| n82
  n228 -->|Verifies| n91
  n228 -->|In| n265
  n228 -->|Depends on| n94
  n228 -->|Depends on| n98
  n228 -->|Depends on| n97
  n228 -->|Depends on| n95
  n228 -->|Depends on| n96
  n228 -->|Depends on| n81
  n228 -->|Depends on| n100
  n228 -->|Depends on| n257
  n228 -->|Depends on| n8
  n228 -->|Depends on| n255
  n229 -->|Verifies| n15
  n229 -->|In| n265
  n229 -->|Depends on| n15
  n229 -->|Depends on| n257
  n229 -->|Depends on| n8
  n229 -->|Depends on| n255
  n230 -->|Serves| n106
  n230 -->|Applied by| n226
  n230 -->|Applied by| n269
  n231 -->|Verifies| n202
  n231 -->|Verifies| n173
  n231 -->|In| n265
  n231 -->|Depends on| n200
  n231 -->|Depends on| n203
  n231 -->|Depends on| n173
  n231 -->|Depends on| n257
  n231 -->|Depends on| n255
  n231 -->|Depends on| n8
  n232 -->|Chooses| n309
  n232 -->|In| n265
  n232 -->|Follows| n78
  n232 -->|Serves| n106
  n233 -->|Chooses| n187
  n233 -->|In| n265
  n233 -->|Follows| n78
  n233 -->|Serves| n106
  n234 -->|Verifies| n187
  n234 -->|Verifies| n259
  n234 -->|In| n265
  n234 -->|Depends on| n316
  n234 -->|Depends on| n257
  n234 -->|Depends on| n255
  n235 -->|Serves| n106
  n235 -->|Applied by| n236
  n235 -->|Applied by| n267
  n235 -->|Applied by| n262
  n235 -->|Applied by| n237
  n235 -->|Applied by| n250
  n235 -->|Applied by| n232
  n235 -->|Applied by| n233
  n236 -->|Chooses| n92
  n236 -->|Chooses| n101
  n236 -->|Chooses| n82
  n236 -->|Chooses| n91
  n236 -->|Chooses| n318
  n236 -->|Chooses| n310
  n236 -->|Chooses| n202
  n236 -->|Chooses| n171
  n236 -->|Chooses| n198
  n236 -->|Chooses| n336
  n236 -->|Chooses| n210
  n236 -->|Chooses| n221
  n236 -->|Chooses| n212
  n236 -->|Chooses| n208
  n236 -->|Chooses| n36
  n236 -->|Chooses| n1
  n236 -->|Chooses| n191
  n236 -->|In| n265
  n236 -->|Follows| n80
  n236 -->|Serves| n106
  n237 -->|In| n265
  n237 -->|Follows| n80
  n237 -->|Serves| n106
  n238 -->|Verifies| n44
  n238 -->|In| n265
  n238 -->|Depends on| n39
  n238 -->|Depends on| n54
  n238 -->|Depends on| n53
  n238 -->|Depends on| n56
  n238 -->|Depends on| n8
  n238 -->|Depends on| n257
  n238 -->|Depends on| n255
  n239 -->|Verifies| n314
  n239 -->|Verifies| n313
  n239 -->|Verifies| n309
  n239 -->|In| n265
  n239 -->|Depends on| n314
  n239 -->|Depends on| n313
  n239 -->|Depends on| n256
  n239 -->|Depends on| n305
  n239 -->|Depends on| n323
  n239 -->|Depends on| n339
  n239 -->|Depends on| n286
  n239 -->|Depends on| n322
  n239 -->|Depends on| n255
  n239 -->|Depends on| n8
  n240 -->|Verifies| n190
  n240 -->|In| n244
  n240 -->|Depends on| n194
  n240 -->|Depends on| n246
  n240 -->|Depends on| n245
  n241 -->|Verifies| n23
  n241 -->|Verifies| n24
  n241 -->|Verifies| n171
  n241 -->|Verifies| n198
  n241 -->|Verifies| n261
  n241 -->|In| n265
  n241 -->|Depends on| n24
  n241 -->|Depends on| n23
  n241 -->|Depends on| n172
  n241 -->|Depends on| n199
  n241 -->|Depends on| n197
  n241 -->|Depends on| n257
  n241 -->|Depends on| n20
  n241 -->|Depends on| n255
  n241 -->|Depends on| n8
  n241 -->|Depends on| n286
  n242 -->|Verifies| n191
  n242 -->|In| n265
  n242 -->|Depends on| n194
  n242 -->|Depends on| n246
  n242 -->|Depends on| n245
  n243 -->|Verifies| n192
  n243 -->|In| n268
  n243 -->|Depends on| n194
  n243 -->|Depends on| n246
  n243 -->|Depends on| n245
  n245 -->|Written in| n258
  n247 -->|Verifies| n314
  n247 -->|Verifies| n313
  n247 -->|In| n270
  n247 -->|Depends on| n314
  n247 -->|Depends on| n256
  n247 -->|Depends on| n286
  n247 -->|Depends on| n322
  n247 -->|Depends on| n255
  n248 -->|Verifies| n25
  n248 -->|Verifies| n336
  n248 -->|Verifies| n260
  n248 -->|In| n265
  n248 -->|Depends on| n25
  n248 -->|Depends on| n317
  n248 -->|Depends on| n337
  n248 -->|Depends on| n257
  n248 -->|Depends on| n20
  n248 -->|Depends on| n255
  n248 -->|Depends on| n8
  n248 -->|Depends on| n9
  n248 -->|Depends on| n286
  n249 -->|Verifies| n24
  n249 -->|Verifies| n171
  n249 -->|Verifies| n198
  n249 -->|Verifies| n261
  n249 -->|In| n265
  n249 -->|Depends on| n24
  n249 -->|Depends on| n172
  n249 -->|Depends on| n199
  n249 -->|Depends on| n257
  n249 -->|Depends on| n20
  n249 -->|Depends on| n255
  n249 -->|Depends on| n8
  n249 -->|Depends on| n286
  n250 -->|Chooses| n44
  n250 -->|In| n265
  n250 -->|Follows| n75
  n250 -->|Serves| n106
  n251 -->|Verifies| n202
  n251 -->|Verifies| n201
  n251 -->|In| n265
  n251 -->|Depends on| n200
  n251 -->|Depends on| n203
  n251 -->|Depends on| n201
  n251 -->|Depends on| n257
  n251 -->|Depends on| n255
  n251 -->|Depends on| n8
  n252 -->|Verifies| n210
  n252 -->|Verifies| n221
  n252 -->|Verifies| n212
  n252 -->|Verifies| n216
  n252 -->|In| n265
  n252 -->|Depends on| n224
  n252 -->|Depends on| n220
  n252 -->|Depends on| n211
  n252 -->|Depends on| n222
  n252 -->|Depends on| n225
  n252 -->|Depends on| n214
  n252 -->|Depends on| n213
  n252 -->|Depends on| n290
  n252 -->|Depends on| n10
  n252 -->|Depends on| n257
  n252 -->|Depends on| n255
  n253 -->|Verifies| n17
  n253 -->|Verifies| n208
  n253 -->|Verifies| n36
  n253 -->|Verifies| n254
  n253 -->|In| n265
  n253 -->|Depends on| n17
  n253 -->|Depends on| n209
  n253 -->|Depends on| n38
  n253 -->|Depends on| n257
  n253 -->|Depends on| n20
  n253 -->|Depends on| n255
  n253 -->|Depends on| n8
  n253 -->|Depends on| n10
  n253 -->|Depends on| n286
  n253 -->|Depends on| n295
  n254 -->|Serves| n106
  n254 -->|Implements| n18
  n254 -->|Depends on| n257
  n255 -->|Written in| n258
  n259 -->|Serves| n106
  n259 -->|Implements| n196
  n259 -->|Depends on| n257
  n260 -->|Serves| n106
  n260 -->|Implements| n26
  n260 -->|Depends on| n257
  n261 -->|Serves| n106
  n261 -->|Implements| n27
  n261 -->|Depends on| n257
  n262 -->|Chooses| n261
  n262 -->|Chooses| n260
  n262 -->|Chooses| n254
  n262 -->|Chooses| n263
  n262 -->|Chooses| n259
  n262 -->|In| n265
  n262 -->|Follows| n80
  n262 -->|Serves| n106
  n263 -->|Serves| n106
  n263 -->|Implements| n28
  n263 -->|Depends on| n257
  n264 -->|Verifies| n22
  n264 -->|Verifies| n336
  n264 -->|Verifies| n318
  n264 -->|Verifies| n263
  n264 -->|In| n265
  n264 -->|Depends on| n22
  n264 -->|Depends on| n317
  n264 -->|Depends on| n319
  n264 -->|Depends on| n337
  n264 -->|Depends on| n257
  n264 -->|Depends on| n20
  n264 -->|Depends on| n255
  n264 -->|Depends on| n286
  n266 -->|Verifies| n318
  n266 -->|Verifies| n310
  n266 -->|In| n265
  n266 -->|Depends on| n317
  n266 -->|Depends on| n319
  n266 -->|Depends on| n320
  n266 -->|Depends on| n311
  n266 -->|Depends on| n257
  n266 -->|Depends on| n255
  n266 -->|Depends on| n10
  n266 -->|Depends on| n8
  n267 -->|Chooses| n216
  n267 -->|In| n265
  n267 -->|Follows| n75
  n267 -->|Serves| n106
  n269 -->|Chooses| n192
  n269 -->|In| n268
  n269 -->|Follows| n80
  n269 -->|Serves| n106
  n271 -->|Serves| n109
  n272 -->|Serves| n109
  n273 -->|Serves| n109
  n274 -->|Serves| n109
  n275 -->|Serves| n109
  n275 -->|Applied by| n277
  n276 -->|Ships| n284
  n276 -->|Follows the policy| n285
  n277 -->|Chooses| n191
  n277 -->|In| n300
  n277 -->|Follows| n80
  n278 -->|Serves| n109
  n280 -->|Runs elsewhere| n276
  n280 -->|Its writer's settings| n279
  n281 -->|Serves| n109
  n282 -->|Serves| n109
  n283 -->|Ships| n280
  n285 -->|Its obligations| n274
  n285 -->|Its obligations| n281
  n285 -->|Its obligations| n273
  n285 -->|Its obligations| n282
  n285 -->|Its obligations| n278
  n285 -->|Its obligations| n271
  n285 -->|Its obligations| n272
  n286 -->|Serves| n104
  n287 -->|Serves| n104
  n288 -->|Serves| n104
  n289 -->|Serves| n104
  n290 -->|Serves| n104
  n291 -->|Serves| n104
  n292 -->|Serves| n104
  n293 -->|Serves| n104
  n294 -->|Serves| n104
  n295 -->|Serves| n104
  n297 -->|Serves| n106
  n298 -->|Chooses| n309
  n298 -->|Chooses| n315
  n298 -->|Chooses| n42
  n298 -->|Chooses| n324
  n298 -->|Chooses| n215
  n298 -->|Chooses| n216
  n298 -->|Chooses| n217
  n298 -->|Chooses| n223
  n298 -->|Chooses| n44
  n298 -->|In| n300
  n299 -->|Serves| n106
  n301 -->|Chooses| n85
  n301 -->|In| n296
  n302 -->|Serves| n106
  n302 -->|Applied by| n298
  n302 -->|Applied by| n301
  n303 -->|Serves| n104
  n304 -->|Serves| n104
  n306 -->|Serves| n104
  n307 -->|Serves| n104
  n309 -->|Serves| n106
  n309 -->|Implements| n308
  n309 -->|Depends on| n372
  n309 -->|Depends on| n305
  n309 -->|Depends on| n8
  n310 -->|Implements| n320
  n310 -->|Implements| n311
  n310 -->|Depends on| n8
  n313 -->|Serves| n106
  n313 -->|Depends on| n323
  n313 -->|Depends on| n339
  n313 -->|Depends on| n9
  n313 -->|Depends on| n8
  n314 -->|Serves| n106
  n314 -->|Depends on| n313
  n314 -->|Depends on| n308
  n314 -->|Depends on| n323
  n314 -->|Depends on| n339
  n314 -->|Depends on| n286
  n314 -->|Depends on| n11
  n314 -->|Depends on| n9
  n314 -->|Depends on| n322
  n315 -->|Implements| n334
  n315 -->|Depends on| n286
  n315 -->|Depends on| n314
  n318 -->|Implements| n317
  n318 -->|Implements| n319
  n318 -->|Depends on| n15
  n318 -->|Depends on| n10
  n322 -->|Written in| n312
  n323 -->|Serves| n104
  n324 -->|Implements| n317
  n324 -->|Depends on| n16
  n324 -->|Depends on| n289
  n326 -->|Implements| n334
  n326 -->|Depends on| n287
  n326 -->|Depends on| n286
  n326 -->|Depends on| n11
  n326 -->|Depends on| n314
  n327 -->|Implements| n335
  n327 -->|Depends on| n288
  n327 -->|Depends on| n290
  n327 -->|Depends on| n286
  n327 -->|Depends on| n295
  n328 -->|Serves| n106
  n330 -->|Serves| n104
  n331 -->|Implements| n320
  n331 -->|Uses| n333
  n331 -->|Depends on| n321
  n331 -->|Depends on| n330
  n331 -->|Depends on| n8
  n331 -->|Depends on| n67
  n332 -->|Implements| n325
  n332 -->|Uses| n333
  n332 -->|Depends on| n341
  n336 -->|Serves| n106
  n336 -->|Implements| n335
  n336 -->|Implements| n337
  n336 -->|Depends on| n286
  n336 -->|Depends on| n317
  n340 -->|Serves| n106
  n340 -->|Applied by| n334
  n340 -->|Applied by| n326
  n340 -->|Applied by| n315
  n340 -->|Applied by| n325
  n340 -->|Applied by| n332
  n340 -->|Applied by| n338
  n340 -->|Applied by| n317
  n340 -->|Applied by| n319
  n340 -->|Applied by| n324
  n340 -->|Applied by| n318
  n340 -->|Applied by| n320
  n340 -->|Applied by| n331
  n340 -->|Applied by| n311
  n340 -->|Applied by| n310
  n340 -->|Applied by| n329
  n341 -->|Written in| n312
  n342 -->|Defined by| n367
  n342 -->|Read in| n56
  n342 -->|Depends on| n367
  n343 -->|Defined by| n367
  n343 -->|Read in| n56
  n343 -->|Depends on| n367
  n344 -->|Defined by| n367
  n344 -->|Read in| n56
  n344 -->|Depends on| n367
  n345 -->|Defined by| n367
  n345 -->|Read in| n56
  n345 -->|Depends on| n367
  n346 -->|Defined by| n367
  n346 -->|Read in| n56
  n346 -->|Depends on| n367
  n347 -->|Defined by| n367
  n347 -->|Read in| n56
  n347 -->|Depends on| n367
  n348 -->|Defined by| n367
  n348 -->|Read in| n56
  n348 -->|Depends on| n367
  n349 -->|Defined by| n367
  n349 -->|Read in| n56
  n349 -->|Depends on| n367
  n349 -->|Depends on| n366
  n350 -->|Defined by| n367
  n350 -->|Read in| n56
  n350 -->|Depends on| n367
  n351 -->|Defined by| n367
  n351 -->|Read in| n56
  n351 -->|Depends on| n367
  n352 -->|Defined by| n367
  n352 -->|Read in| n56
  n352 -->|Depends on| n367
  n353 -->|Defined by| n367
  n353 -->|Read in| n56
  n353 -->|Depends on| n367
  n354 -->|Defined by| n367
  n354 -->|Read in| n56
  n354 -->|Depends on| n367
  n355 -->|Defined by| n367
  n355 -->|Read in| n56
  n355 -->|Depends on| n367
  n356 -->|Defined by| n367
  n356 -->|Read in| n56
  n356 -->|Depends on| n367
  n357 -->|Defined by| n367
  n357 -->|Read in| n56
  n357 -->|Depends on| n367
  n357 -->|Depends on| n366
  n358 -->|Defined by| n367
  n358 -->|Read in| n56
  n358 -->|Depends on| n367
  n359 -->|Defined by| n367
  n359 -->|Read in| n56
  n359 -->|Depends on| n367
  n359 -->|Depends on| n8
  n360 -->|Defined by| n367
  n360 -->|Read in| n56
  n360 -->|Depends on| n367
  n361 -->|Defined by| n367
  n361 -->|Read in| n56
  n361 -->|Depends on| n367
  n362 -->|Defined by| n367
  n362 -->|Read in| n56
  n362 -->|Depends on| n367
  n363 -->|Defined by| n367
  n363 -->|Read in| n56
  n363 -->|Depends on| n367
  n364 -->|Defined by| n367
  n364 -->|Read in| n56
  n364 -->|Depends on| n367
  n364 -->|Depends on| n366
  n365 -->|Defined by| n367
  n365 -->|Read in| n56
  n365 -->|Depends on| n367
  n366 -->|Defined by| n367
  n366 -->|Read in| n56
  n366 -->|Depends on| n367
  n368 -->|Defined by| n367
  n368 -->|Read in| n56
  n368 -->|Depends on| n367
  n369 -->|Serves| n104
  n370 -->|Serves| n104
  n371 -->|Serves| n104
  n372 -->|Serves| n104
  n373 -->|Serves| n104
  n374 -->|Serves| n104
  n375 -->|Serves| n104
  n376 -->|Serves| n104
  n377 -->|Serves| n104
  n378 -->|Serves| n104
  n45 -.->|Refines| n10
  n367 -.->|Refines| n306
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
