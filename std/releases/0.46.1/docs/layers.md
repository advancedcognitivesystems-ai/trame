# Layers

*The graph in force on 10 December 2026, ordered by distance to the goals.*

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
    n57["TypeScript's libraries of types<br/><small>Standard</small>"]:::neutral
    n58["Globals that reach outside<br/><small>Vocabulary</small>"]:::neutral
    n59["YAML<br/><small>Standard</small>"]:::neutral
    n60["YAML documents<br/><small>Language</small>"]:::held
  end
  subgraph measures["Standard library · Measures"]
    n61["ISO 8601 dates<br/><small>Standard</small>"]:::neutral
    n62["Language tags<br/><small>Standard</small>"]:::neutral
    n63["Ratio<br/><small>Quantity</small>"]:::neutral
    n64["Semantic versioning<br/><small>Standard</small>"]:::neutral
    n65["The language the symbols of units are written in: the same in most languages, as the SI writes them.<br/><small>Decision</small>"]:::neutral
    n66["Time<br/><small>Quantity</small>"]:::neutral
    n67["Units of measure<br/><small>Standard</small>"]:::neutral
    n68["Symbols of units<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Standard library · Packages"]
    n69["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n70["The judgment<br/><small>Package</small>"]:::neutral
    n71["Trame<br/><small>Package</small>"]:::neutral
    n72["The people of the repository<br/><small>Package</small>"]:::neutral
  end
  subgraph patterns["Standard library · Design patterns"]
    n73["Abstract Factory<br/><small>Design pattern</small>"]:::neutral
    n74["Adapter<br/><small>Design pattern</small>"]:::held
    n75["Bridge<br/><small>Design pattern</small>"]:::held
    n76["Command<br/><small>Design pattern</small>"]:::held
    n77["Plugin<br/><small>Design pattern</small>"]:::held
    n78["Repository<br/><small>Design pattern</small>"]:::neutral
    n79["Strategy<br/><small>Design pattern</small>"]:::held
  end
  subgraph platform["Standard library · Platform"]
    n80["Animation frames<br/><small>Port</small>"]:::neutral
    n81["The screen kept awake, in memory<br/><small>Function</small>"]:::held
    n82["The browser's frames<br/><small>Implementation</small>"]:::neutral
    n83["The browser's languages<br/><small>Implementation</small>"]:::neutral
    n84["The browser loads the page<br/><small>Implementation</small>"]:::neutral
    n85["The browser keeps the preferences<br/><small>Implementation</small>"]:::neutral
    n86["The browser's voice<br/><small>Implementation</small>"]:::neutral
    n87["The browser keeps the screen awake<br/><small>Implementation</small>"]:::neutral
    n88["The device's services, as ports<br/><small>Architecture decision</small>"]:::held
    n89["Languages of the device<br/><small>Port</small>"]:::neutral
    n90["Frames turned by hand<br/><small>Function</small>"]:::held
    n91["Preferences kept in memory<br/><small>Function</small>"]:::held
    n92["Loading of a page<br/><small>Port</small>"]:::neutral
    n93["Preferences<br/><small>Port</small>"]:::neutral
    n94["Screen kept awake<br/><small>Port</small>"]:::neutral
    n95["Whether the screen is kept awake<br/><small>Port</small>"]:::neutral
    n96["What was said<br/><small>Port</small>"]:::neutral
    n97["Speech<br/><small>Port</small>"]:::neutral
    n98["A component in a browser starts with its page<br/><small>Architecture decision</small>"]:::neutral
    n99["Time turned by hand<br/><small>Port</small>"]:::neutral
    n100["A voice that writes down<br/><small>Function</small>"]:::held
  end
  subgraph product["Standard library · Product"]
    n101["Who calls, named once<br/><small>Goal</small>"]:::neutral
    n102["Commands chosen, not written again<br/><small>Goal</small>"]:::neutral
    n103["A published value is cited, not copied<br/><small>Goal</small>"]:::neutral
    n104["Known designs, named<br/><small>Goal</small>"]:::neutral
    n105["Ports of the platform, realized once<br/><small>Goal</small>"]:::neutral
    n106["Shared operations instead of literals<br/><small>Goal</small>"]:::neutral
    n107["Rules applied, not written again<br/><small>Goal</small>"]:::neutral
    n108["Versions that hold<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Standard library · Releases"]
    n109["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n110["Version 0.10.0<br/><small>Release</small>"]:::neutral
    n111["Version 0.11.0<br/><small>Release</small>"]:::neutral
    n112["Version 0.11.1<br/><small>Release</small>"]:::neutral
    n113["Version 0.12.0<br/><small>Release</small>"]:::neutral
    n114["Version 0.13.0<br/><small>Release</small>"]:::neutral
    n115["Version 0.14.0<br/><small>Release</small>"]:::neutral
    n116["Version 0.15.0<br/><small>Release</small>"]:::neutral
    n117["Version 0.16.0<br/><small>Release</small>"]:::neutral
    n118["Version 0.17.0<br/><small>Release</small>"]:::neutral
    n119["Version 0.18.0<br/><small>Release</small>"]:::neutral
    n120["Version 0.18.1<br/><small>Release</small>"]:::neutral
    n121["Version 0.19.0<br/><small>Release</small>"]:::neutral
    n122["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n123["Version 0.20.0<br/><small>Release</small>"]:::neutral
    n124["Version 0.21.0<br/><small>Release</small>"]:::neutral
    n125["Version 0.22.0<br/><small>Release</small>"]:::neutral
    n126["Version 0.22.1<br/><small>Release</small>"]:::neutral
    n127["Version 0.22.2<br/><small>Release</small>"]:::neutral
    n128["Version 0.22.3<br/><small>Release</small>"]:::neutral
    n129["Version 0.23.0<br/><small>Release</small>"]:::neutral
    n130["Version 0.24.0<br/><small>Release</small>"]:::neutral
    n131["Version 0.25.0<br/><small>Release</small>"]:::neutral
    n132["Version 0.26.0<br/><small>Release</small>"]:::neutral
    n133["Version 0.27.0<br/><small>Release</small>"]:::neutral
    n134["Version 0.28.0<br/><small>Release</small>"]:::neutral
    n135["Version 0.29.0<br/><small>Release</small>"]:::neutral
    n136["Version 0.29.1<br/><small>Release</small>"]:::neutral
    n137["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n138["Version 0.30.0<br/><small>Release</small>"]:::neutral
    n139["Version 0.31.0<br/><small>Release</small>"]:::neutral
    n140["Version 0.32.0<br/><small>Release</small>"]:::neutral
    n141["Version 0.33.0<br/><small>Release</small>"]:::neutral
    n142["Version 0.34.0<br/><small>Release</small>"]:::neutral
    n143["Version 0.35.0<br/><small>Release</small>"]:::neutral
    n144["Version 0.36.0<br/><small>Release</small>"]:::neutral
    n145["Version 0.36.1<br/><small>Release</small>"]:::neutral
    n146["Version 0.37.0<br/><small>Release</small>"]:::neutral
    n147["Version 0.38.0<br/><small>Release</small>"]:::neutral
    n148["Version 0.39.0<br/><small>Release</small>"]:::neutral
    n149["Version 0.39.1<br/><small>Release</small>"]:::neutral
    n150["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n151["Version 0.40.0<br/><small>Release</small>"]:::neutral
    n152["Version 0.41.0<br/><small>Release</small>"]:::neutral
    n153["Version 0.41.1<br/><small>Release</small>"]:::neutral
    n154["Version 0.42.0<br/><small>Release</small>"]:::neutral
    n155["Version 0.43.0<br/><small>Release</small>"]:::neutral
    n156["Version 0.44.0<br/><small>Release</small>"]:::neutral
    n157["Version 0.45.0<br/><small>Release</small>"]:::neutral
    n158["Version 0.46.0<br/><small>Release</small>"]:::neutral
    n159["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n160["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n161["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n162["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n163["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph repository["Standard library · Repositories on GitHub"]
    n164["The automatic merge<br/><small>Port</small>"]:::neutral
    n165["The automatic merge, by GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n166["The automatic merge, in a session of Claude Code<br/><small>Implementation</small>"]:::neutral
    n167["The branches<br/><small>Port</small>"]:::neutral
    n168["Branches kept in memory<br/><small>Function</small>"]:::held
    n169["The branches a scenario keeps<br/><small>Port</small>"]:::neutral
    n170["An environment compared with its settings<br/><small>Function</small>"]:::held
    n171["The parts of an environment<br/><small>Vocabulary</small>"]:::neutral
    n172["The artefact that keeps a shipment's evidence<br/><small>Decision</small>"]:::neutral
    n173["Git's branches<br/><small>Implementation</small>"]:::neutral
    n174["Git's command line<br/><small>Standard</small>"]:::neutral
    n175["GitHub's ways of asking a merge once it holds<br/><small>Standard</small>"]:::neutral
    n176["GitHub's pull requests, by its command line<br/><small>Implementation</small>"]:::neutral
    n177["GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n178["GitHub's command line, for runs<br/><small>Implementation</small>"]:::neutral
    n179["GitHub's history of a path<br/><small>Standard</small>"]:::neutral
    n180["A site on GitHub Pages<br/><small>Standard</small>"]:::neutral
    n181["GitHub's API for pull requests<br/><small>Standard</small>"]:::neutral
    n182["GitHub's API for a repository<br/><small>Standard</small>"]:::neutral
    n183["GitHub's runs and attestations<br/><small>Standard</small>"]:::neutral
    n184["A project's history on GitHub<br/><small>Function</small>"]:::held
    n185["A page carries its day; its history is where the repository keeps it<br/><small>Architecture decision</small>"]:::held
    n186["Where an identity is kept<br/><small>Vocabulary</small>"]:::neutral
    n187["Merged by a person<br/><small>Function</small>"]:::held
    n188["Merged once it holds, unless people decided<br/><small>Function</small>"]:::held
    n189["Merged when it holds<br/><small>Function</small>"]:::held
    n190["How GitHub merges a pull request<br/><small>Vocabulary</small>"]:::neutral
    n191["How a pull request is merged<br/><small>Port</small>"]:::neutral
    n192["How a pull request merges is a strategy<br/><small>Architecture decision</small>"]:::held
    n193["Where a project is on GitHub<br/><small>Port</small>"]:::neutral
    n194["Pull requests<br/><small>Port</small>"]:::neutral
    n195["Pull requests kept in memory<br/><small>Function</small>"]:::held
    n196["The pull requests a scenario keeps<br/><small>Port</small>"]:::neutral
    n197["A repository on GitHub<br/><small>Port</small>"]:::neutral
    n198["A repository compared with its settings<br/><small>Function</small>"]:::held
    n199["A repository kept in memory<br/><small>Function</small>"]:::held
    n200["The repositories a scenario keeps<br/><small>Port</small>"]:::neutral
    n201["The parts of a repository's settings<br/><small>Vocabulary</small>"]:::neutral
    n202["A repository is set by its project's graph<br/><small>Architecture decision</small>"]:::held
    n203["The runs of a repository<br/><small>Port</small>"]:::neutral
    n204["What a run kept comes back by a pull request<br/><small>Architecture decision</small>"]:::held
    n205["Runs kept in memory<br/><small>Function</small>"]:::held
    n206["The runs a scenario keeps<br/><small>Port</small>"]:::neutral
  end
  subgraph running["Standard library · Running"]
    n207["A clock stopped<br/><small>Function</small>"]:::held
    n208["Serving HTTP<br/><small>Port</small>"]:::neutral
    n209["Lines kept<br/><small>Function</small>"]:::held
    n210["The lines printed<br/><small>Port</small>"]:::neutral
    n211["Printing as it goes<br/><small>Port</small>"]:::neutral
    n212["The machine's clock<br/><small>Implementation</small>"]:::neutral
    n213["The machine's timers<br/><small>Implementation</small>"]:::held
    n214["A server of Node.js<br/><small>Implementation</small>"]:::neutral
    n215["A command that keeps running asks the machine through ports<br/><small>Architecture decision</small>"]:::held
    n216["What a realization of this module says<br/><small>Message catalog</small>"]:::neutral
    n217["The instant of the scenarios<br/><small>Decision</small>"]:::neutral
    n218["A server in memory<br/><small>Function</small>"]:::held
    n219["The server asked<br/><small>Port</small>"]:::neutral
    n220["The standard output<br/><small>Implementation</small>"]:::neutral
    n221["The clock<br/><small>Port</small>"]:::neutral
    n222["Timers<br/><small>Port</small>"]:::neutral
  end
  subgraph scenarios["Standard library · Scenarios"]
    n223["Each way of merging where it is played<br/><small>Technical choice</small>"]:::held
    n224["Who calls, kept in memory<br/><small>Scenario</small>"]:::held
    n225["The device, in memory<br/><small>Scenario</small>"]:::held
    n226["Seeded draws keep their promise<br/><small>Scenario</small>"]:::held
    n227["Every way of merging is played<br/><small>Architecture decision</small>"]:::held
    n228["An environment kept in memory<br/><small>Scenario</small>"]:::held
    n229["The formats of the scenarios<br/><small>Technical choice</small>"]:::held
    n230["The scenarios' history, on GitHub<br/><small>Technical choice</small>"]:::held
    n231["A project's history on GitHub<br/><small>Scenario</small>"]:::held
    n232["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n233["In memory<br/><small>Technical choice</small>"]:::held
    n234["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n235["The languages read by the engine<br/><small>Scenario</small>"]:::held
    n236["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
    n237["Merged by a person, played<br/><small>Scenario</small>"]:::held
    n238["A pull request merged once it holds<br/><small>Scenario</small>"]:::held
    n239["Merged unless people decided, played<br/><small>Scenario</small>"]:::held
    n240["Merged when it holds, played<br/><small>Scenario</small>"]:::held
    n241["Merged by a person<br/><small>Environment</small>"]:::neutral
    n242["What the scenarios of merging check<br/><small>Message catalog</small>"]:::neutral
    n243["Ways of merging, played<br/><small>Decision</small>"]:::neutral
    n244["A version carried across the projects<br/><small>Scenario</small>"]:::held
    n245["A pull request opened<br/><small>Scenario</small>"]:::held
    n246["Read by the engine that builds<br/><small>Technical choice</small>"]:::held
    n247["A repository kept in memory<br/><small>Scenario</small>"]:::held
    n248["Running, in memory<br/><small>Scenario</small>"]:::held
    n249["A run brought back only when GitHub attests it<br/><small>Scenario</small>"]:::held
    n250["Where the scenarios' runs are brought back from<br/><small>Function</small>"]:::held
    n251["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n252["A command's line, in the scenarios<br/><small>Decision</small>"]:::neutral
    n253["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n254["The language of the library's scenarios<br/><small>Decision</small>"]:::neutral
    n255["Where the scenarios' project is on GitHub<br/><small>Function</small>"]:::held
    n256["How the scenarios' versions are carried<br/><small>Function</small>"]:::held
    n257["How the scenarios' pull requests are opened<br/><small>Function</small>"]:::held
    n258["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n259["How the scenarios' site is made<br/><small>Function</small>"]:::held
    n260["A site made from its projects<br/><small>Scenario</small>"]:::held
    n261["Test<br/><small>Environment</small>"]:::neutral
    n262["The tooling, in memory<br/><small>Scenario</small>"]:::held
    n263["Waiting on the machine<br/><small>Technical choice</small>"]:::held
    n264["Merged when it holds<br/><small>Environment</small>"]:::neutral
    n265["Merged when it holds, where it is played<br/><small>Technical choice</small>"]:::held
  end
  subgraph sdlc["Standard library · SDLC"]
    n266["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n267["Its data reviewed<br/><small>Obligation</small>"]:::neutral
    n268["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n269["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n270["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n271["The next version<br/><small>Shipment</small>"]:::unknown
    n272["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n273["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n274["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n275["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n276["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n277["Its rules held<br/><small>Obligation</small>"]:::neutral
    n278["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n279["The standard library<br/><small>Artefact</small>"]:::unknown
    n280["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph system["Standard library · System"]
    n281["Exit status<br/><small>Standard</small>"]:::neutral
    n282["Node.js process arguments<br/><small>Standard</small>"]:::neutral
    n283["Node.js command line and child processes<br/><small>Standard</small>"]:::neutral
    n284["Node.js character encodings<br/><small>Standard</small>"]:::neutral
    n285["Node.js events<br/><small>Standard</small>"]:::neutral
    n286["Node.js module specifiers<br/><small>Standard</small>"]:::neutral
    n287["Node.js process and console<br/><small>Standard</small>"]:::neutral
    n288["npm's command line<br/><small>Standard</small>"]:::neutral
    n289["npm's manifest<br/><small>Standard</small>"]:::neutral
    n290["POSIX signals and errors<br/><small>Standard</small>"]:::neutral
  end
  subgraph taken["Standard library · What it takes"]
    n291["Browser<br/><small>Environment</small>"]:::neutral
    n292["commands<br/><small>Package</small>"]:::neutral
    n293["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n294["documents<br/><small>Package</small>"]:::neutral
    n295["Local<br/><small>Environment</small>"]:::neutral
    n296["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n297["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph text["Standard library · Text"]
    n298["Positions in a file<br/><small>Standard</small>"]:::neutral
    n299["Characters that do not show<br/><small>Standard</small>"]:::neutral
    n300["JSON formatting<br/><small>Decision</small>"]:::neutral
    n301["Text file<br/><small>Standard</small>"]:::neutral
    n302["Unified differences<br/><small>Standard</small>"]:::neutral
  end
  subgraph tooling["Standard library · Tooling"]
    n303["Formats of an answer<br/><small>Port</small>"]:::neutral
    n304["Documents in JSON<br/><small>Function</small>"]:::held
    n305["A browser kept in memory<br/><small>Function</small>"]:::held
    n306["Browser script<br/><small>Port</small>"]:::neutral
    n307["The language the library's commands and tools speak in.<br/><small>Decision</small>"]:::neutral
    n308["A command's line, read<br/><small>Function</small>"]:::held
    n309["Commands, their lines read and their answers written<br/><small>Function</small>"]:::held
    n310["Commands run in the engine<br/><small>Implementation</small>"]:::neutral
    n311["Where the earlier versions are read<br/><small>Port</small>"]:::neutral
    n312["Project files<br/><small>Port</small>"]:::neutral
    n313["Files kept in memory<br/><small>Function</small>"]:::held
    n314["Files written<br/><small>Port</small>"]:::neutral
    n315["Headless browser<br/><small>Port</small>"]:::neutral
    n316["Chromium without a screen<br/><small>Decision</small>"]:::neutral
    n317["What std's exposures say of a line<br/><small>Message catalog</small>"]:::neutral
    n318["Long options<br/><small>Standard</small>"]:::neutral
    n319["The machine's files<br/><small>Implementation</small>"]:::neutral
    n320["What the machine must also have<br/><small>Port</small>"]:::neutral
    n321["Node's command line<br/><small>Implementation</small>"]:::neutral
    n322["Programs run by Node<br/><small>Implementation</small>"]:::neutral
    n323["Where a package comes from<br/><small>Vocabulary</small>"]:::neutral
    n324["Where a package comes from<br/><small>Port</small>"]:::neutral
    n325["Playwright's API<br/><small>Standard</small>"]:::neutral
    n326["Chromium, driven by Playwright<br/><small>Implementation</small>"]:::neutral
    n327["Playwright's browser, installed<br/><small>Implementation</small>"]:::neutral
    n328["Playwright<br/><small>Package</small>"]:::held
    n329["Commands of a program<br/><small>Port</small>"]:::neutral
    n330["Programs run<br/><small>Port</small>"]:::neutral
    n331["Programs run in memory<br/><small>Function</small>"]:::held
    n332["The programs a scenario keeps: the file it says a program writes is written when that program runs.<br/><small>Port</small>"]:::neutral
    n333["What repairs a project<br/><small>Port</small>"]:::neutral
    n334["The options of every command<br/><small>Decision</small>"]:::neutral
    n335["The SDLC's tooling is realized once<br/><small>Architecture decision</small>"]:::held
    n336["What the library's tools say<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph typescript["Standard library · TypeScript"]
    n337["List on several lines<br/><small>Syntax element</small>"]:::held
    n338["Type assertion<br/><small>Syntax element</small>"]:::held
    n339["Assignment<br/><small>Syntax element</small>"]:::held
    n340["Async function of a block<br/><small>Syntax element</small>"]:::held
    n341["Waiting<br/><small>Syntax element</small>"]:::held
    n342["Call<br/><small>Syntax element</small>"]:::held
    n343["Constant<br/><small>Syntax element</small>"]:::held
    n344["Default import<br/><small>Syntax element</small>"]:::held
    n345["Documentation comment<br/><small>Syntax element</small>"]:::held
    n346["Export<br/><small>Syntax element</small>"]:::held
    n347["Condition<br/><small>Syntax element</small>"]:::held
    n348["List on one line<br/><small>Syntax element</small>"]:::held
    n349["Comment<br/><small>Syntax element</small>"]:::held
    n350["Property access<br/><small>Syntax element</small>"]:::held
    n351["Title of a module<br/><small>Syntax element</small>"]:::held
    n352["Import of names<br/><small>Syntax element</small>"]:::held
    n353["Object on several lines<br/><small>Syntax element</small>"]:::held
    n354["Object<br/><small>Syntax element</small>"]:::held
    n355["Object type<br/><small>Syntax element</small>"]:::held
    n356["Optional property access<br/><small>Syntax element</small>"]:::held
    n357["Optional property of a type<br/><small>Syntax element</small>"]:::held
    n358["Group<br/><small>Syntax element</small>"]:::held
    n359["Property<br/><small>Syntax element</small>"]:::held
    n360["Strict inequality<br/><small>Syntax element</small>"]:::held
    n361["Text<br/><small>Syntax element</small>"]:::held
    n362["The syntax of the programs written in TypeScript<br/><small>Standard</small>"]:::neutral
    n363["Union type<br/><small>Syntax element</small>"]:::held
  end
  subgraph web["Standard library · Web"]
    n364["CSSOM View<br/><small>Standard</small>"]:::neutral
    n365["HTTP<br/><small>Standard</small>"]:::neutral
    n366["Media Queries Level 5<br/><small>Standard</small>"]:::neutral
    n367["Media types<br/><small>Standard</small>"]:::neutral
    n368["Screen Wake Lock API<br/><small>Standard</small>"]:::neutral
    n369["Server-sent events<br/><small>Standard</small>"]:::neutral
    n370["UI events<br/><small>Standard</small>"]:::neutral
    n371["URI<br/><small>Standard</small>"]:::neutral
    n372["Web Audio API<br/><small>Standard</small>"]:::neutral
    n373["Web Speech API<br/><small>Standard</small>"]:::neutral
  end
  n0 -->|Serves| n101
  n1 -->|Serves| n101
  n1 -->|Implements| n5
  n2 -->|Implements| n5
  n3 -->|Serves| n101
  n3 -->|Applied by| n5
  n3 -->|Applied by| n2
  n3 -->|Applied by| n1
  n4 -->|Serves| n101
  n6 -->|Serves| n101
  n7 -->|Serves| n101
  n8 -->|Serves| n106
  n9 -->|Serves| n106
  n9 -->|Depends on| n29
  n9 -->|Depends on| n8
  n10 -->|Serves| n106
  n10 -->|Depends on| n9
  n11 -->|Serves| n106
  n11 -->|Depends on| n31
  n12 -->|Serves| n103
  n13 -->|Serves| n103
  n14 -->|Serves| n103
  n15 -->|Serves| n106
  n15 -->|Depends on| n13
  n15 -->|Depends on| n14
  n15 -->|Depends on| n29
  n15 -->|Depends on| n8
  n16 -->|Serves| n103
  n17 -->|Serves| n102
  n17 -->|Part of| n21
  n17 -->|For| n6
  n17 -->|Depends on| n18
  n17 -->|Depends on| n203
  n17 -->|Depends on| n41
  n17 -->|Depends on| n20
  n17 -->|Depends on| n281
  n17 -->|Depends on| n8
  n17 -->|Depends on| n10
  n17 -->|Depends on| n290
  n19 -->|Serves| n102
  n19 -->|Applied by| n21
  n19 -->|Applied by| n24
  n19 -->|Applied by| n23
  n19 -->|Applied by| n25
  n19 -->|Applied by| n76
  n20 -->|Written in| n307
  n21 -->|Depends on| n329
  n22 -->|Serves| n102
  n22 -->|Part of| n21
  n22 -->|For| n6
  n22 -->|Depends on| n28
  n22 -->|Depends on| n312
  n22 -->|Depends on| n330
  n22 -->|Depends on| n180
  n22 -->|Depends on| n20
  n22 -->|Depends on| n281
  n22 -->|Depends on| n290
  n22 -->|Depends on| n10
  n22 -->|Depends on| n11
  n22 -->|Depends on| n8
  n23 -->|Serves| n102
  n23 -->|Part of| n21
  n23 -->|For| n6
  n23 -->|Depends on| n27
  n23 -->|Depends on| n167
  n23 -->|Depends on| n194
  n23 -->|Depends on| n20
  n23 -->|Depends on| n281
  n23 -->|Depends on| n8
  n23 -->|Depends on| n290
  n23 -->|Depends on| n10
  n23 -->|Depends on| n11
  n24 -->|Serves| n102
  n24 -->|Part of| n21
  n24 -->|For| n6
  n24 -->|Depends on| n27
  n24 -->|Depends on| n167
  n24 -->|Depends on| n194
  n24 -->|Depends on| n191
  n24 -->|Depends on| n20
  n24 -->|Depends on| n281
  n24 -->|Depends on| n8
  n24 -->|Depends on| n290
  n24 -->|Depends on| n10
  n25 -->|Serves| n102
  n25 -->|Part of| n21
  n25 -->|For| n6
  n25 -->|Depends on| n26
  n25 -->|Depends on| n312
  n25 -->|Depends on| n330
  n25 -->|Depends on| n20
  n25 -->|Depends on| n281
  n25 -->|Depends on| n9
  n25 -->|Depends on| n290
  n25 -->|Depends on| n10
  n29 -->|Serves| n103
  n30 -->|Serves| n103
  n31 -->|Serves| n103
  n32 -->|Serves| n103
  n33 -->|Serves| n103
  n34 -->|Serves| n105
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
  n35 -->|Written in| n307
  n36 -->|Serves| n105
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
  n45 -->|Serves| n103
  n47 -->|Serves| n103
  n48 -->|Serves| n103
  n49 -->|Serves| n103
  n50 -->|Serves| n103
  n51 -->|Serves| n103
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
  n56 -->|Watches the globals| n58
  n57 -->|Serves| n103
  n59 -->|Serves| n103
  n60 -->|Defined by| n59
  n60 -->|Queries written in| n55
  n60 -->|Read by| n39
  n61 -->|Serves| n103
  n62 -->|Serves| n103
  n63 -->|Written with| n68
  n63 -->|Serves| n103
  n64 -->|Serves| n103
  n66 -->|Written with| n68
  n66 -->|Serves| n103
  n67 -->|Serves| n103
  n68 -->|Written in| n65
  n69 -->|Serves| n108
  n70 -->|Serves| n108
  n71 -->|Serves| n105
  n72 -->|Serves| n108
  n73 -->|Serves| n104
  n74 -->|Serves| n104
  n75 -->|Serves| n104
  n76 -->|Serves| n104
  n77 -->|Serves| n104
  n78 -->|Serves| n104
  n79 -->|Serves| n104
  n81 -->|Implements| n94
  n81 -->|Implements| n95
  n82 -->|Implements| n80
  n82 -->|Depends on| n66
  n83 -->|Implements| n89
  n84 -->|Implements| n92
  n84 -->|Depends on| n370
  n85 -->|Implements| n93
  n86 -->|Implements| n97
  n86 -->|Depends on| n62
  n86 -->|Depends on| n373
  n87 -->|Implements| n94
  n87 -->|Depends on| n368
  n88 -->|Serves| n105
  n88 -->|Applied by| n93
  n88 -->|Applied by| n85
  n88 -->|Applied by| n91
  n88 -->|Applied by| n89
  n88 -->|Applied by| n83
  n88 -->|Applied by| n97
  n88 -->|Applied by| n86
  n88 -->|Applied by| n100
  n88 -->|Applied by| n96
  n88 -->|Applied by| n94
  n88 -->|Applied by| n87
  n88 -->|Applied by| n81
  n88 -->|Applied by| n95
  n88 -->|Applied by| n80
  n88 -->|Applied by| n82
  n88 -->|Applied by| n90
  n88 -->|Applied by| n99
  n90 -->|Implements| n80
  n90 -->|Implements| n99
  n90 -->|Depends on| n8
  n91 -->|Implements| n93
  n98 -->|Serves| n105
  n98 -->|Applied by| n92
  n98 -->|Applied by| n84
  n100 -->|Implements| n97
  n100 -->|Implements| n96
  n109 -->|Serves| n103
  n109 -->|Serves| n104
  n109 -->|Serves| n105
  n109 -->|Serves| n106
  n110 -->|Serves| n103
  n110 -->|Serves| n104
  n110 -->|Serves| n105
  n110 -->|Serves| n106
  n110 -->|Serves| n107
  n111 -->|Serves| n103
  n111 -->|Serves| n104
  n111 -->|Serves| n105
  n111 -->|Serves| n106
  n111 -->|Serves| n107
  n112 -->|Serves| n103
  n112 -->|Serves| n104
  n112 -->|Serves| n105
  n112 -->|Serves| n106
  n112 -->|Serves| n107
  n113 -->|Serves| n103
  n113 -->|Serves| n104
  n113 -->|Serves| n105
  n113 -->|Serves| n106
  n113 -->|Serves| n107
  n114 -->|Serves| n103
  n114 -->|Serves| n104
  n114 -->|Serves| n105
  n114 -->|Serves| n106
  n114 -->|Serves| n107
  n115 -->|Serves| n103
  n115 -->|Serves| n104
  n115 -->|Serves| n105
  n115 -->|Serves| n106
  n115 -->|Serves| n107
  n116 -->|Serves| n103
  n116 -->|Serves| n104
  n116 -->|Serves| n105
  n116 -->|Serves| n106
  n116 -->|Serves| n107
  n117 -->|Serves| n103
  n117 -->|Serves| n104
  n117 -->|Serves| n105
  n117 -->|Serves| n106
  n117 -->|Serves| n107
  n117 -->|Serves| n108
  n118 -->|Serves| n103
  n118 -->|Serves| n104
  n118 -->|Serves| n105
  n118 -->|Serves| n106
  n118 -->|Serves| n107
  n118 -->|Serves| n108
  n119 -->|Serves| n103
  n119 -->|Serves| n104
  n119 -->|Serves| n105
  n119 -->|Serves| n106
  n119 -->|Serves| n107
  n119 -->|Serves| n108
  n120 -->|Serves| n103
  n120 -->|Serves| n104
  n120 -->|Serves| n105
  n120 -->|Serves| n106
  n120 -->|Serves| n107
  n120 -->|Serves| n108
  n121 -->|Serves| n103
  n121 -->|Serves| n104
  n121 -->|Serves| n105
  n121 -->|Serves| n106
  n121 -->|Serves| n107
  n121 -->|Serves| n108
  n122 -->|Serves| n103
  n122 -->|Serves| n104
  n122 -->|Serves| n105
  n122 -->|Serves| n106
  n123 -->|Serves| n103
  n123 -->|Serves| n104
  n123 -->|Serves| n105
  n123 -->|Serves| n106
  n123 -->|Serves| n107
  n123 -->|Serves| n108
  n124 -->|Serves| n103
  n124 -->|Serves| n104
  n124 -->|Serves| n105
  n124 -->|Serves| n106
  n124 -->|Serves| n107
  n124 -->|Serves| n108
  n125 -->|Serves| n102
  n125 -->|Serves| n103
  n125 -->|Serves| n104
  n125 -->|Serves| n105
  n125 -->|Serves| n106
  n125 -->|Serves| n107
  n125 -->|Serves| n108
  n126 -->|Serves| n102
  n126 -->|Serves| n103
  n126 -->|Serves| n104
  n126 -->|Serves| n105
  n126 -->|Serves| n106
  n126 -->|Serves| n107
  n126 -->|Serves| n108
  n127 -->|Serves| n102
  n127 -->|Serves| n103
  n127 -->|Serves| n104
  n127 -->|Serves| n105
  n127 -->|Serves| n106
  n127 -->|Serves| n107
  n127 -->|Serves| n108
  n128 -->|Serves| n102
  n128 -->|Serves| n103
  n128 -->|Serves| n104
  n128 -->|Serves| n105
  n128 -->|Serves| n106
  n128 -->|Serves| n107
  n128 -->|Serves| n108
  n129 -->|Serves| n102
  n129 -->|Serves| n103
  n129 -->|Serves| n104
  n129 -->|Serves| n105
  n129 -->|Serves| n106
  n129 -->|Serves| n107
  n129 -->|Serves| n108
  n130 -->|Serves| n102
  n130 -->|Serves| n103
  n130 -->|Serves| n104
  n130 -->|Serves| n105
  n130 -->|Serves| n106
  n130 -->|Serves| n107
  n130 -->|Serves| n108
  n131 -->|Serves| n102
  n131 -->|Serves| n103
  n131 -->|Serves| n104
  n131 -->|Serves| n105
  n131 -->|Serves| n106
  n131 -->|Serves| n107
  n131 -->|Serves| n108
  n132 -->|Serves| n102
  n132 -->|Serves| n103
  n132 -->|Serves| n104
  n132 -->|Serves| n105
  n132 -->|Serves| n106
  n132 -->|Serves| n107
  n132 -->|Serves| n108
  n133 -->|Serves| n102
  n133 -->|Serves| n103
  n133 -->|Serves| n104
  n133 -->|Serves| n105
  n133 -->|Serves| n106
  n133 -->|Serves| n107
  n133 -->|Serves| n108
  n134 -->|Serves| n102
  n134 -->|Serves| n103
  n134 -->|Serves| n104
  n134 -->|Serves| n105
  n134 -->|Serves| n106
  n134 -->|Serves| n107
  n134 -->|Serves| n108
  n135 -->|Serves| n102
  n135 -->|Serves| n103
  n135 -->|Serves| n104
  n135 -->|Serves| n105
  n135 -->|Serves| n106
  n135 -->|Serves| n107
  n135 -->|Serves| n108
  n136 -->|Serves| n102
  n136 -->|Serves| n103
  n136 -->|Serves| n104
  n136 -->|Serves| n105
  n136 -->|Serves| n106
  n136 -->|Serves| n107
  n136 -->|Serves| n108
  n137 -->|Serves| n103
  n137 -->|Serves| n104
  n137 -->|Serves| n105
  n137 -->|Serves| n106
  n138 -->|Serves| n102
  n138 -->|Serves| n103
  n138 -->|Serves| n104
  n138 -->|Serves| n105
  n138 -->|Serves| n106
  n138 -->|Serves| n107
  n138 -->|Serves| n108
  n139 -->|Serves| n102
  n139 -->|Serves| n103
  n139 -->|Serves| n104
  n139 -->|Serves| n105
  n139 -->|Serves| n106
  n139 -->|Serves| n107
  n139 -->|Serves| n108
  n140 -->|Serves| n102
  n140 -->|Serves| n103
  n140 -->|Serves| n104
  n140 -->|Serves| n105
  n140 -->|Serves| n106
  n140 -->|Serves| n107
  n140 -->|Serves| n108
  n141 -->|Serves| n102
  n141 -->|Serves| n103
  n141 -->|Serves| n104
  n141 -->|Serves| n105
  n141 -->|Serves| n106
  n141 -->|Serves| n107
  n141 -->|Serves| n108
  n142 -->|Serves| n102
  n142 -->|Serves| n103
  n142 -->|Serves| n104
  n142 -->|Serves| n105
  n142 -->|Serves| n106
  n142 -->|Serves| n107
  n142 -->|Serves| n108
  n143 -->|Serves| n101
  n143 -->|Serves| n102
  n143 -->|Serves| n103
  n143 -->|Serves| n104
  n143 -->|Serves| n105
  n143 -->|Serves| n106
  n143 -->|Serves| n107
  n143 -->|Serves| n108
  n144 -->|Serves| n101
  n144 -->|Serves| n102
  n144 -->|Serves| n103
  n144 -->|Serves| n104
  n144 -->|Serves| n105
  n144 -->|Serves| n106
  n144 -->|Serves| n107
  n144 -->|Serves| n108
  n145 -->|Serves| n101
  n145 -->|Serves| n102
  n145 -->|Serves| n103
  n145 -->|Serves| n104
  n145 -->|Serves| n105
  n145 -->|Serves| n106
  n145 -->|Serves| n107
  n145 -->|Serves| n108
  n146 -->|Serves| n101
  n146 -->|Serves| n102
  n146 -->|Serves| n103
  n146 -->|Serves| n104
  n146 -->|Serves| n105
  n146 -->|Serves| n106
  n146 -->|Serves| n107
  n146 -->|Serves| n108
  n147 -->|Serves| n101
  n147 -->|Serves| n102
  n147 -->|Serves| n103
  n147 -->|Serves| n104
  n147 -->|Serves| n105
  n147 -->|Serves| n106
  n147 -->|Serves| n107
  n147 -->|Serves| n108
  n148 -->|Serves| n101
  n148 -->|Serves| n102
  n148 -->|Serves| n103
  n148 -->|Serves| n104
  n148 -->|Serves| n105
  n148 -->|Serves| n106
  n148 -->|Serves| n107
  n148 -->|Serves| n108
  n149 -->|Serves| n101
  n149 -->|Serves| n102
  n149 -->|Serves| n103
  n149 -->|Serves| n104
  n149 -->|Serves| n105
  n149 -->|Serves| n106
  n149 -->|Serves| n107
  n149 -->|Serves| n108
  n150 -->|Serves| n103
  n150 -->|Serves| n104
  n150 -->|Serves| n105
  n150 -->|Serves| n106
  n151 -->|Serves| n101
  n151 -->|Serves| n102
  n151 -->|Serves| n103
  n151 -->|Serves| n104
  n151 -->|Serves| n105
  n151 -->|Serves| n106
  n151 -->|Serves| n107
  n151 -->|Serves| n108
  n152 -->|Serves| n101
  n152 -->|Serves| n102
  n152 -->|Serves| n103
  n152 -->|Serves| n104
  n152 -->|Serves| n105
  n152 -->|Serves| n106
  n152 -->|Serves| n107
  n152 -->|Serves| n108
  n153 -->|Serves| n101
  n153 -->|Serves| n102
  n153 -->|Serves| n103
  n153 -->|Serves| n104
  n153 -->|Serves| n105
  n153 -->|Serves| n106
  n153 -->|Serves| n107
  n153 -->|Serves| n108
  n154 -->|Serves| n101
  n154 -->|Serves| n102
  n154 -->|Serves| n103
  n154 -->|Serves| n104
  n154 -->|Serves| n105
  n154 -->|Serves| n106
  n154 -->|Serves| n107
  n154 -->|Serves| n108
  n155 -->|Serves| n101
  n155 -->|Serves| n102
  n155 -->|Serves| n103
  n155 -->|Serves| n104
  n155 -->|Serves| n105
  n155 -->|Serves| n106
  n155 -->|Serves| n107
  n155 -->|Serves| n108
  n156 -->|Serves| n101
  n156 -->|Serves| n102
  n156 -->|Serves| n103
  n156 -->|Serves| n104
  n156 -->|Serves| n105
  n156 -->|Serves| n106
  n156 -->|Serves| n107
  n156 -->|Serves| n108
  n157 -->|Serves| n101
  n157 -->|Serves| n102
  n157 -->|Serves| n103
  n157 -->|Serves| n104
  n157 -->|Serves| n105
  n157 -->|Serves| n106
  n157 -->|Serves| n107
  n157 -->|Serves| n108
  n158 -->|Serves| n101
  n158 -->|Serves| n102
  n158 -->|Serves| n103
  n158 -->|Serves| n104
  n158 -->|Serves| n105
  n158 -->|Serves| n106
  n158 -->|Serves| n107
  n158 -->|Serves| n108
  n159 -->|Serves| n103
  n159 -->|Serves| n104
  n159 -->|Serves| n105
  n159 -->|Serves| n106
  n160 -->|Serves| n103
  n160 -->|Serves| n104
  n160 -->|Serves| n105
  n160 -->|Serves| n106
  n161 -->|Serves| n103
  n161 -->|Serves| n104
  n161 -->|Serves| n105
  n161 -->|Serves| n106
  n162 -->|Serves| n103
  n162 -->|Serves| n104
  n162 -->|Serves| n105
  n162 -->|Serves| n106
  n162 -->|Serves| n107
  n163 -->|Serves| n103
  n163 -->|Serves| n104
  n163 -->|Serves| n105
  n163 -->|Serves| n106
  n163 -->|Serves| n107
  n165 -->|Implements| n164
  n165 -->|Depends on| n175
  n165 -->|Depends on| n182
  n165 -->|Depends on| n190
  n165 -->|Depends on| n283
  n165 -->|Depends on| n285
  n165 -->|Depends on| n281
  n166 -->|Implements| n164
  n166 -->|Depends on| n175
  n166 -->|Depends on| n182
  n166 -->|Depends on| n181
  n166 -->|Depends on| n283
  n166 -->|Depends on| n285
  n166 -->|Depends on| n281
  n166 -->|Depends on| n10
  n168 -->|Serves| n105
  n168 -->|Implements| n167
  n168 -->|Implements| n169
  n170 -->|Serves| n105
  n170 -->|Depends on| n171
  n171 -->|Serves| n105
  n173 -->|Implements| n167
  n173 -->|Depends on| n174
  n173 -->|Depends on| n283
  n173 -->|Depends on| n285
  n173 -->|Depends on| n281
  n173 -->|Depends on| n10
  n173 -->|Depends on| n301
  n174 -->|Serves| n103
  n175 -->|Serves| n103
  n176 -->|Implements| n194
  n176 -->|Depends on| n182
  n176 -->|Depends on| n181
  n176 -->|Depends on| n283
  n176 -->|Depends on| n285
  n176 -->|Depends on| n281
  n176 -->|Depends on| n10
  n176 -->|Depends on| n11
  n176 -->|Depends on| n164
  n177 -->|Implements| n197
  n177 -->|Depends on| n182
  n177 -->|Depends on| n283
  n177 -->|Depends on| n285
  n177 -->|Depends on| n281
  n177 -->|Depends on| n190
  n177 -->|Depends on| n10
  n177 -->|Depends on| n11
  n178 -->|Implements| n203
  n178 -->|Depends on| n183
  n178 -->|Depends on| n172
  n178 -->|Depends on| n16
  n178 -->|Depends on| n283
  n178 -->|Depends on| n285
  n178 -->|Depends on| n281
  n178 -->|Depends on| n284
  n178 -->|Depends on| n10
  n179 -->|Serves| n103
  n180 -->|Serves| n103
  n181 -->|Serves| n103
  n182 -->|Serves| n103
  n183 -->|Serves| n103
  n184 -->|Serves| n105
  n184 -->|Implements| n311
  n184 -->|Depends on| n193
  n184 -->|Depends on| n179
  n185 -->|Serves| n105
  n185 -->|Applied by| n311
  n185 -->|Applied by| n193
  n185 -->|Applied by| n184
  n186 -->|Serves| n105
  n187 -->|Serves| n105
  n187 -->|Implements| n191
  n188 -->|Serves| n105
  n188 -->|Implements| n191
  n188 -->|Depends on| n8
  n189 -->|Serves| n105
  n189 -->|Implements| n191
  n190 -->|Serves| n103
  n192 -->|Serves| n105
  n192 -->|Applied by| n191
  n192 -->|Applied by| n187
  n192 -->|Applied by| n189
  n192 -->|Applied by| n188
  n195 -->|Serves| n105
  n195 -->|Implements| n194
  n195 -->|Implements| n196
  n195 -->|Depends on| n182
  n195 -->|Depends on| n181
  n195 -->|Depends on| n10
  n198 -->|Serves| n105
  n198 -->|Depends on| n201
  n199 -->|Serves| n105
  n199 -->|Implements| n197
  n199 -->|Implements| n200
  n201 -->|Serves| n105
  n202 -->|Serves| n105
  n202 -->|Applied by| n190
  n202 -->|Applied by| n201
  n202 -->|Applied by| n198
  n202 -->|Applied by| n171
  n202 -->|Applied by| n170
  n202 -->|Applied by| n186
  n202 -->|Applied by| n197
  n202 -->|Applied by| n177
  n202 -->|Applied by| n200
  n202 -->|Applied by| n199
  n204 -->|Serves| n105
  n204 -->|Applied by| n172
  n204 -->|Applied by| n203
  n204 -->|Applied by| n178
  n204 -->|Applied by| n206
  n204 -->|Applied by| n205
  n205 -->|Serves| n105
  n205 -->|Implements| n203
  n205 -->|Implements| n206
  n207 -->|Serves| n105
  n207 -->|Implements| n221
  n207 -->|Depends on| n217
  n209 -->|Serves| n105
  n209 -->|Implements| n211
  n209 -->|Implements| n210
  n212 -->|Implements| n221
  n213 -->|Implements| n222
  n214 -->|Implements| n208
  n215 -->|Serves| n105
  n215 -->|Applied by| n221
  n215 -->|Applied by| n222
  n215 -->|Applied by| n208
  n215 -->|Applied by| n211
  n215 -->|Applied by| n212
  n215 -->|Applied by| n213
  n215 -->|Applied by| n214
  n215 -->|Applied by| n220
  n215 -->|Applied by| n207
  n215 -->|Applied by| n218
  n215 -->|Applied by| n209
  n216 -->|Written in| n307
  n218 -->|Serves| n105
  n218 -->|Implements| n208
  n218 -->|Implements| n219
  n218 -->|Depends on| n285
  n218 -->|Depends on| n365
  n218 -->|Depends on| n10
  n218 -->|Depends on| n216
  n220 -->|Implements| n211
  n223 -->|Chooses| n187
  n223 -->|In| n241
  n223 -->|Follows| n79
  n223 -->|Serves| n105
  n224 -->|Verifies| n1
  n224 -->|In| n261
  n224 -->|Depends on| n5
  n224 -->|Depends on| n253
  n224 -->|Depends on| n251
  n225 -->|Verifies| n91
  n225 -->|Verifies| n100
  n225 -->|Verifies| n81
  n225 -->|Verifies| n90
  n225 -->|In| n261
  n225 -->|Depends on| n93
  n225 -->|Depends on| n97
  n225 -->|Depends on| n96
  n225 -->|Depends on| n94
  n225 -->|Depends on| n95
  n225 -->|Depends on| n80
  n225 -->|Depends on| n99
  n225 -->|Depends on| n253
  n225 -->|Depends on| n8
  n225 -->|Depends on| n251
  n226 -->|Verifies| n15
  n226 -->|In| n261
  n226 -->|Depends on| n15
  n226 -->|Depends on| n253
  n226 -->|Depends on| n8
  n226 -->|Depends on| n251
  n227 -->|Serves| n105
  n227 -->|Applied by| n223
  n227 -->|Applied by| n265
  n228 -->|Verifies| n199
  n228 -->|Verifies| n170
  n228 -->|In| n261
  n228 -->|Depends on| n197
  n228 -->|Depends on| n170
  n228 -->|Depends on| n253
  n228 -->|Depends on| n251
  n228 -->|Depends on| n8
  n229 -->|Chooses| n304
  n229 -->|In| n261
  n229 -->|Follows| n77
  n229 -->|Serves| n105
  n230 -->|Chooses| n184
  n230 -->|In| n261
  n230 -->|Follows| n77
  n230 -->|Serves| n105
  n231 -->|Verifies| n184
  n231 -->|Verifies| n255
  n231 -->|In| n261
  n231 -->|Depends on| n311
  n231 -->|Depends on| n253
  n231 -->|Depends on| n251
  n232 -->|Serves| n105
  n232 -->|Applied by| n233
  n232 -->|Applied by| n263
  n232 -->|Applied by| n258
  n232 -->|Applied by| n234
  n232 -->|Applied by| n246
  n232 -->|Applied by| n229
  n232 -->|Applied by| n230
  n233 -->|Chooses| n91
  n233 -->|Chooses| n100
  n233 -->|Chooses| n81
  n233 -->|Chooses| n90
  n233 -->|Chooses| n313
  n233 -->|Chooses| n305
  n233 -->|Chooses| n199
  n233 -->|Chooses| n168
  n233 -->|Chooses| n195
  n233 -->|Chooses| n331
  n233 -->|Chooses| n207
  n233 -->|Chooses| n218
  n233 -->|Chooses| n209
  n233 -->|Chooses| n205
  n233 -->|Chooses| n36
  n233 -->|Chooses| n1
  n233 -->|Chooses| n188
  n233 -->|In| n261
  n233 -->|Follows| n79
  n233 -->|Serves| n105
  n234 -->|In| n261
  n234 -->|Follows| n79
  n234 -->|Serves| n105
  n235 -->|Verifies| n44
  n235 -->|In| n261
  n235 -->|Depends on| n39
  n235 -->|Depends on| n54
  n235 -->|Depends on| n53
  n235 -->|Depends on| n56
  n235 -->|Depends on| n8
  n235 -->|Depends on| n253
  n235 -->|Depends on| n251
  n236 -->|Verifies| n309
  n236 -->|Verifies| n308
  n236 -->|Verifies| n304
  n236 -->|In| n261
  n236 -->|Depends on| n309
  n236 -->|Depends on| n308
  n236 -->|Depends on| n252
  n236 -->|Depends on| n300
  n236 -->|Depends on| n318
  n236 -->|Depends on| n334
  n236 -->|Depends on| n281
  n236 -->|Depends on| n317
  n236 -->|Depends on| n251
  n237 -->|Verifies| n187
  n237 -->|In| n241
  n237 -->|Depends on| n191
  n237 -->|Depends on| n243
  n237 -->|Depends on| n242
  n238 -->|Verifies| n23
  n238 -->|Verifies| n24
  n238 -->|Verifies| n168
  n238 -->|Verifies| n195
  n238 -->|Verifies| n257
  n238 -->|In| n261
  n238 -->|Depends on| n24
  n238 -->|Depends on| n23
  n238 -->|Depends on| n169
  n238 -->|Depends on| n196
  n238 -->|Depends on| n253
  n238 -->|Depends on| n20
  n238 -->|Depends on| n251
  n238 -->|Depends on| n8
  n238 -->|Depends on| n281
  n239 -->|Verifies| n188
  n239 -->|In| n261
  n239 -->|Depends on| n191
  n239 -->|Depends on| n243
  n239 -->|Depends on| n242
  n240 -->|Verifies| n189
  n240 -->|In| n264
  n240 -->|Depends on| n191
  n240 -->|Depends on| n243
  n240 -->|Depends on| n242
  n242 -->|Written in| n254
  n244 -->|Verifies| n25
  n244 -->|Verifies| n331
  n244 -->|Verifies| n256
  n244 -->|In| n261
  n244 -->|Depends on| n25
  n244 -->|Depends on| n312
  n244 -->|Depends on| n332
  n244 -->|Depends on| n253
  n244 -->|Depends on| n20
  n244 -->|Depends on| n251
  n244 -->|Depends on| n8
  n244 -->|Depends on| n9
  n244 -->|Depends on| n281
  n245 -->|Verifies| n24
  n245 -->|Verifies| n168
  n245 -->|Verifies| n195
  n245 -->|Verifies| n257
  n245 -->|In| n261
  n245 -->|Depends on| n24
  n245 -->|Depends on| n169
  n245 -->|Depends on| n196
  n245 -->|Depends on| n253
  n245 -->|Depends on| n20
  n245 -->|Depends on| n251
  n245 -->|Depends on| n8
  n245 -->|Depends on| n281
  n246 -->|Chooses| n44
  n246 -->|In| n261
  n246 -->|Follows| n74
  n246 -->|Serves| n105
  n247 -->|Verifies| n199
  n247 -->|Verifies| n198
  n247 -->|In| n261
  n247 -->|Depends on| n197
  n247 -->|Depends on| n200
  n247 -->|Depends on| n198
  n247 -->|Depends on| n253
  n247 -->|Depends on| n251
  n247 -->|Depends on| n8
  n248 -->|Verifies| n207
  n248 -->|Verifies| n218
  n248 -->|Verifies| n209
  n248 -->|Verifies| n213
  n248 -->|In| n261
  n248 -->|Depends on| n221
  n248 -->|Depends on| n217
  n248 -->|Depends on| n208
  n248 -->|Depends on| n219
  n248 -->|Depends on| n222
  n248 -->|Depends on| n211
  n248 -->|Depends on| n210
  n248 -->|Depends on| n285
  n248 -->|Depends on| n10
  n248 -->|Depends on| n253
  n248 -->|Depends on| n251
  n249 -->|Verifies| n17
  n249 -->|Verifies| n205
  n249 -->|Verifies| n36
  n249 -->|Verifies| n250
  n249 -->|In| n261
  n249 -->|Depends on| n17
  n249 -->|Depends on| n206
  n249 -->|Depends on| n38
  n249 -->|Depends on| n253
  n249 -->|Depends on| n20
  n249 -->|Depends on| n251
  n249 -->|Depends on| n8
  n249 -->|Depends on| n10
  n249 -->|Depends on| n281
  n249 -->|Depends on| n290
  n250 -->|Serves| n105
  n250 -->|Implements| n18
  n250 -->|Depends on| n253
  n251 -->|Written in| n254
  n255 -->|Serves| n105
  n255 -->|Implements| n193
  n255 -->|Depends on| n253
  n256 -->|Serves| n105
  n256 -->|Implements| n26
  n256 -->|Depends on| n253
  n257 -->|Serves| n105
  n257 -->|Implements| n27
  n257 -->|Depends on| n253
  n258 -->|Chooses| n257
  n258 -->|Chooses| n256
  n258 -->|Chooses| n250
  n258 -->|Chooses| n259
  n258 -->|Chooses| n255
  n258 -->|In| n261
  n258 -->|Follows| n79
  n258 -->|Serves| n105
  n259 -->|Serves| n105
  n259 -->|Implements| n28
  n259 -->|Depends on| n253
  n260 -->|Verifies| n22
  n260 -->|Verifies| n331
  n260 -->|Verifies| n313
  n260 -->|Verifies| n259
  n260 -->|In| n261
  n260 -->|Depends on| n22
  n260 -->|Depends on| n312
  n260 -->|Depends on| n314
  n260 -->|Depends on| n332
  n260 -->|Depends on| n253
  n260 -->|Depends on| n20
  n260 -->|Depends on| n251
  n260 -->|Depends on| n281
  n262 -->|Verifies| n313
  n262 -->|Verifies| n305
  n262 -->|In| n261
  n262 -->|Depends on| n312
  n262 -->|Depends on| n314
  n262 -->|Depends on| n315
  n262 -->|Depends on| n306
  n262 -->|Depends on| n253
  n262 -->|Depends on| n251
  n263 -->|Chooses| n213
  n263 -->|In| n261
  n263 -->|Follows| n74
  n263 -->|Serves| n105
  n265 -->|Chooses| n189
  n265 -->|In| n264
  n265 -->|Follows| n79
  n265 -->|Serves| n105
  n266 -->|Serves| n108
  n267 -->|Serves| n108
  n268 -->|Serves| n108
  n269 -->|Serves| n108
  n270 -->|Serves| n108
  n270 -->|Applied by| n272
  n271 -->|Ships| n279
  n271 -->|Follows the policy| n280
  n272 -->|Chooses| n188
  n272 -->|In| n295
  n272 -->|Follows| n79
  n273 -->|Serves| n108
  n275 -->|Runs elsewhere| n271
  n275 -->|Its writer's settings| n274
  n276 -->|Serves| n108
  n277 -->|Serves| n108
  n278 -->|Ships| n275
  n280 -->|Its obligations| n269
  n280 -->|Its obligations| n276
  n280 -->|Its obligations| n268
  n280 -->|Its obligations| n277
  n280 -->|Its obligations| n273
  n280 -->|Its obligations| n266
  n280 -->|Its obligations| n267
  n281 -->|Serves| n103
  n282 -->|Serves| n103
  n283 -->|Serves| n103
  n284 -->|Serves| n103
  n285 -->|Serves| n103
  n286 -->|Serves| n103
  n287 -->|Serves| n103
  n288 -->|Serves| n103
  n289 -->|Serves| n103
  n290 -->|Serves| n103
  n292 -->|Serves| n105
  n293 -->|Chooses| n304
  n293 -->|Chooses| n310
  n293 -->|Chooses| n42
  n293 -->|Chooses| n319
  n293 -->|Chooses| n212
  n293 -->|Chooses| n213
  n293 -->|Chooses| n214
  n293 -->|Chooses| n220
  n293 -->|Chooses| n44
  n293 -->|In| n295
  n294 -->|Serves| n105
  n296 -->|Chooses| n84
  n296 -->|In| n291
  n297 -->|Serves| n105
  n297 -->|Applied by| n293
  n297 -->|Applied by| n296
  n298 -->|Serves| n103
  n299 -->|Serves| n103
  n301 -->|Serves| n103
  n302 -->|Serves| n103
  n304 -->|Serves| n105
  n304 -->|Implements| n303
  n304 -->|Depends on| n367
  n304 -->|Depends on| n300
  n304 -->|Depends on| n8
  n305 -->|Implements| n315
  n305 -->|Implements| n306
  n305 -->|Depends on| n8
  n308 -->|Serves| n105
  n308 -->|Depends on| n318
  n308 -->|Depends on| n334
  n308 -->|Depends on| n9
  n308 -->|Depends on| n8
  n309 -->|Serves| n105
  n309 -->|Depends on| n308
  n309 -->|Depends on| n303
  n309 -->|Depends on| n318
  n309 -->|Depends on| n334
  n309 -->|Depends on| n281
  n309 -->|Depends on| n11
  n309 -->|Depends on| n9
  n309 -->|Depends on| n317
  n310 -->|Implements| n329
  n310 -->|Depends on| n281
  n310 -->|Depends on| n309
  n313 -->|Implements| n312
  n313 -->|Implements| n314
  n313 -->|Depends on| n15
  n313 -->|Depends on| n10
  n317 -->|Written in| n307
  n318 -->|Serves| n103
  n319 -->|Implements| n312
  n319 -->|Depends on| n16
  n319 -->|Depends on| n284
  n321 -->|Implements| n329
  n321 -->|Depends on| n282
  n321 -->|Depends on| n281
  n321 -->|Depends on| n11
  n321 -->|Depends on| n309
  n322 -->|Implements| n330
  n322 -->|Depends on| n283
  n322 -->|Depends on| n285
  n322 -->|Depends on| n281
  n322 -->|Depends on| n290
  n323 -->|Serves| n105
  n325 -->|Serves| n103
  n326 -->|Implements| n315
  n326 -->|Uses| n328
  n326 -->|Depends on| n316
  n326 -->|Depends on| n325
  n326 -->|Depends on| n8
  n326 -->|Depends on| n66
  n327 -->|Implements| n320
  n327 -->|Uses| n328
  n327 -->|Depends on| n336
  n331 -->|Serves| n105
  n331 -->|Implements| n330
  n331 -->|Implements| n332
  n331 -->|Depends on| n281
  n331 -->|Depends on| n312
  n335 -->|Serves| n105
  n335 -->|Applied by| n329
  n335 -->|Applied by| n321
  n335 -->|Applied by| n310
  n335 -->|Applied by| n320
  n335 -->|Applied by| n327
  n335 -->|Applied by| n333
  n335 -->|Applied by| n312
  n335 -->|Applied by| n314
  n335 -->|Applied by| n319
  n335 -->|Applied by| n313
  n335 -->|Applied by| n315
  n335 -->|Applied by| n326
  n335 -->|Applied by| n306
  n335 -->|Applied by| n305
  n335 -->|Applied by| n324
  n336 -->|Written in| n307
  n337 -->|Defined by| n362
  n337 -->|Read in| n56
  n337 -->|Depends on| n362
  n338 -->|Defined by| n362
  n338 -->|Read in| n56
  n338 -->|Depends on| n362
  n339 -->|Defined by| n362
  n339 -->|Read in| n56
  n339 -->|Depends on| n362
  n340 -->|Defined by| n362
  n340 -->|Read in| n56
  n340 -->|Depends on| n362
  n341 -->|Defined by| n362
  n341 -->|Read in| n56
  n341 -->|Depends on| n362
  n342 -->|Defined by| n362
  n342 -->|Read in| n56
  n342 -->|Depends on| n362
  n343 -->|Defined by| n362
  n343 -->|Read in| n56
  n343 -->|Depends on| n362
  n344 -->|Defined by| n362
  n344 -->|Read in| n56
  n344 -->|Depends on| n362
  n344 -->|Depends on| n361
  n345 -->|Defined by| n362
  n345 -->|Read in| n56
  n345 -->|Depends on| n362
  n346 -->|Defined by| n362
  n346 -->|Read in| n56
  n346 -->|Depends on| n362
  n347 -->|Defined by| n362
  n347 -->|Read in| n56
  n347 -->|Depends on| n362
  n348 -->|Defined by| n362
  n348 -->|Read in| n56
  n348 -->|Depends on| n362
  n349 -->|Defined by| n362
  n349 -->|Read in| n56
  n349 -->|Depends on| n362
  n350 -->|Defined by| n362
  n350 -->|Read in| n56
  n350 -->|Depends on| n362
  n351 -->|Defined by| n362
  n351 -->|Read in| n56
  n351 -->|Depends on| n362
  n352 -->|Defined by| n362
  n352 -->|Read in| n56
  n352 -->|Depends on| n362
  n352 -->|Depends on| n361
  n353 -->|Defined by| n362
  n353 -->|Read in| n56
  n353 -->|Depends on| n362
  n354 -->|Defined by| n362
  n354 -->|Read in| n56
  n354 -->|Depends on| n362
  n354 -->|Depends on| n8
  n355 -->|Defined by| n362
  n355 -->|Read in| n56
  n355 -->|Depends on| n362
  n356 -->|Defined by| n362
  n356 -->|Read in| n56
  n356 -->|Depends on| n362
  n357 -->|Defined by| n362
  n357 -->|Read in| n56
  n357 -->|Depends on| n362
  n358 -->|Defined by| n362
  n358 -->|Read in| n56
  n358 -->|Depends on| n362
  n359 -->|Defined by| n362
  n359 -->|Read in| n56
  n359 -->|Depends on| n362
  n359 -->|Depends on| n361
  n360 -->|Defined by| n362
  n360 -->|Read in| n56
  n360 -->|Depends on| n362
  n361 -->|Defined by| n362
  n361 -->|Read in| n56
  n361 -->|Depends on| n362
  n363 -->|Defined by| n362
  n363 -->|Read in| n56
  n363 -->|Depends on| n362
  n364 -->|Serves| n103
  n365 -->|Serves| n103
  n366 -->|Serves| n103
  n367 -->|Serves| n103
  n368 -->|Serves| n103
  n369 -->|Serves| n103
  n370 -->|Serves| n103
  n371 -->|Serves| n103
  n372 -->|Serves| n103
  n373 -->|Serves| n103
  n45 -.->|Refines| n10
  n362 -.->|Refines| n301
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
