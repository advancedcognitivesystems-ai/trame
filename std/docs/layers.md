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
    n158["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n159["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n160["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n161["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n162["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph repository["Standard library · Repositories on GitHub"]
    n163["The automatic merge<br/><small>Port</small>"]:::neutral
    n164["The automatic merge, by GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n165["The automatic merge, in a session of Claude Code<br/><small>Implementation</small>"]:::neutral
    n166["The branches<br/><small>Port</small>"]:::neutral
    n167["Branches kept in memory<br/><small>Function</small>"]:::held
    n168["The branches a scenario keeps<br/><small>Port</small>"]:::neutral
    n169["An environment compared with its settings<br/><small>Function</small>"]:::held
    n170["The parts of an environment<br/><small>Vocabulary</small>"]:::neutral
    n171["The artefact that keeps a shipment's evidence<br/><small>Decision</small>"]:::neutral
    n172["Git's branches<br/><small>Implementation</small>"]:::neutral
    n173["Git's command line<br/><small>Standard</small>"]:::neutral
    n174["GitHub's ways of asking a merge once it holds<br/><small>Standard</small>"]:::neutral
    n175["GitHub's pull requests, by its command line<br/><small>Implementation</small>"]:::neutral
    n176["GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n177["GitHub's command line, for runs<br/><small>Implementation</small>"]:::neutral
    n178["A site on GitHub Pages<br/><small>Standard</small>"]:::neutral
    n179["GitHub's API for pull requests<br/><small>Standard</small>"]:::neutral
    n180["GitHub's API for a repository<br/><small>Standard</small>"]:::neutral
    n181["GitHub's runs and attestations<br/><small>Standard</small>"]:::neutral
    n182["Where an identity is kept<br/><small>Vocabulary</small>"]:::neutral
    n183["Merged by a person<br/><small>Function</small>"]:::held
    n184["Merged once it holds, unless people decided<br/><small>Function</small>"]:::held
    n185["Merged when it holds<br/><small>Function</small>"]:::held
    n186["How GitHub merges a pull request<br/><small>Vocabulary</small>"]:::neutral
    n187["How a pull request is merged<br/><small>Port</small>"]:::neutral
    n188["How a pull request merges is a strategy<br/><small>Architecture decision</small>"]:::held
    n189["Pull requests<br/><small>Port</small>"]:::neutral
    n190["Pull requests kept in memory<br/><small>Function</small>"]:::held
    n191["The pull requests a scenario keeps<br/><small>Port</small>"]:::neutral
    n192["A repository on GitHub<br/><small>Port</small>"]:::neutral
    n193["A repository compared with its settings<br/><small>Function</small>"]:::held
    n194["A repository kept in memory<br/><small>Function</small>"]:::held
    n195["The repositories a scenario keeps<br/><small>Port</small>"]:::neutral
    n196["The parts of a repository's settings<br/><small>Vocabulary</small>"]:::neutral
    n197["A repository is set by its project's graph<br/><small>Architecture decision</small>"]:::held
    n198["The runs of a repository<br/><small>Port</small>"]:::neutral
    n199["What a run kept comes back by a pull request<br/><small>Architecture decision</small>"]:::held
    n200["Runs kept in memory<br/><small>Function</small>"]:::held
    n201["The runs a scenario keeps<br/><small>Port</small>"]:::neutral
  end
  subgraph running["Standard library · Running"]
    n202["A clock stopped<br/><small>Function</small>"]:::held
    n203["Serving HTTP<br/><small>Port</small>"]:::neutral
    n204["Lines kept<br/><small>Function</small>"]:::held
    n205["The lines printed<br/><small>Port</small>"]:::neutral
    n206["Printing as it goes<br/><small>Port</small>"]:::neutral
    n207["The machine's clock<br/><small>Implementation</small>"]:::neutral
    n208["The machine's timers<br/><small>Implementation</small>"]:::held
    n209["A server of Node.js<br/><small>Implementation</small>"]:::neutral
    n210["A command that keeps running asks the machine through ports<br/><small>Architecture decision</small>"]:::held
    n211["What a realization of this module says<br/><small>Message catalog</small>"]:::neutral
    n212["The instant of the scenarios<br/><small>Decision</small>"]:::neutral
    n213["A server in memory<br/><small>Function</small>"]:::held
    n214["The server asked<br/><small>Port</small>"]:::neutral
    n215["The standard output<br/><small>Implementation</small>"]:::neutral
    n216["The clock<br/><small>Port</small>"]:::neutral
    n217["Timers<br/><small>Port</small>"]:::neutral
  end
  subgraph scenarios["Standard library · Scenarios"]
    n218["Each way of merging where it is played<br/><small>Technical choice</small>"]:::held
    n219["Who calls, kept in memory<br/><small>Scenario</small>"]:::held
    n220["The device, in memory<br/><small>Scenario</small>"]:::held
    n221["Seeded draws keep their promise<br/><small>Scenario</small>"]:::held
    n222["Every way of merging is played<br/><small>Architecture decision</small>"]:::held
    n223["An environment kept in memory<br/><small>Scenario</small>"]:::held
    n224["The formats of the scenarios<br/><small>Technical choice</small>"]:::held
    n225["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n226["In memory<br/><small>Technical choice</small>"]:::held
    n227["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n228["The languages read by the engine<br/><small>Scenario</small>"]:::held
    n229["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
    n230["Merged by a person, played<br/><small>Scenario</small>"]:::held
    n231["A pull request merged once it holds<br/><small>Scenario</small>"]:::held
    n232["Merged unless people decided, played<br/><small>Scenario</small>"]:::held
    n233["Merged when it holds, played<br/><small>Scenario</small>"]:::held
    n234["Merged by a person<br/><small>Environment</small>"]:::neutral
    n235["What the scenarios of merging check<br/><small>Message catalog</small>"]:::neutral
    n236["Ways of merging, played<br/><small>Decision</small>"]:::neutral
    n237["A version carried across the projects<br/><small>Scenario</small>"]:::held
    n238["A pull request opened<br/><small>Scenario</small>"]:::held
    n239["Read by the engine that builds<br/><small>Technical choice</small>"]:::held
    n240["A repository kept in memory<br/><small>Scenario</small>"]:::held
    n241["Running, in memory<br/><small>Scenario</small>"]:::held
    n242["A run brought back only when GitHub attests it<br/><small>Scenario</small>"]:::held
    n243["Where the scenarios' runs are brought back from<br/><small>Function</small>"]:::held
    n244["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n245["A command's line, in the scenarios<br/><small>Decision</small>"]:::neutral
    n246["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n247["The language of the library's scenarios<br/><small>Decision</small>"]:::neutral
    n248["How the scenarios' versions are carried<br/><small>Function</small>"]:::held
    n249["How the scenarios' pull requests are opened<br/><small>Function</small>"]:::held
    n250["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n251["How the scenarios' site is made<br/><small>Function</small>"]:::held
    n252["A site made from its projects<br/><small>Scenario</small>"]:::held
    n253["Test<br/><small>Environment</small>"]:::neutral
    n254["The tooling, in memory<br/><small>Scenario</small>"]:::held
    n255["Waiting on the machine<br/><small>Technical choice</small>"]:::held
    n256["Merged when it holds<br/><small>Environment</small>"]:::neutral
    n257["Merged when it holds, where it is played<br/><small>Technical choice</small>"]:::held
  end
  subgraph sdlc["Standard library · SDLC"]
    n258["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n259["Its data reviewed<br/><small>Obligation</small>"]:::neutral
    n260["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n261["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n262["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n263["The next version<br/><small>Shipment</small>"]:::unknown
    n264["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n265["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n266["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n267["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n268["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n269["Its rules held<br/><small>Obligation</small>"]:::neutral
    n270["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n271["The standard library<br/><small>Artefact</small>"]:::unknown
    n272["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph system["Standard library · System"]
    n273["Exit status<br/><small>Standard</small>"]:::neutral
    n274["Node.js process arguments<br/><small>Standard</small>"]:::neutral
    n275["Node.js command line and child processes<br/><small>Standard</small>"]:::neutral
    n276["Node.js character encodings<br/><small>Standard</small>"]:::neutral
    n277["Node.js events<br/><small>Standard</small>"]:::neutral
    n278["Node.js module specifiers<br/><small>Standard</small>"]:::neutral
    n279["Node.js process and console<br/><small>Standard</small>"]:::neutral
    n280["npm's command line<br/><small>Standard</small>"]:::neutral
    n281["npm's manifest<br/><small>Standard</small>"]:::neutral
    n282["POSIX signals and errors<br/><small>Standard</small>"]:::neutral
  end
  subgraph taken["Standard library · What it takes"]
    n283["Browser<br/><small>Environment</small>"]:::neutral
    n284["commands<br/><small>Package</small>"]:::neutral
    n285["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n286["documents<br/><small>Package</small>"]:::neutral
    n287["Local<br/><small>Environment</small>"]:::neutral
    n288["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n289["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph text["Standard library · Text"]
    n290["Positions in a file<br/><small>Standard</small>"]:::neutral
    n291["Characters that do not show<br/><small>Standard</small>"]:::neutral
    n292["JSON formatting<br/><small>Decision</small>"]:::neutral
    n293["Text file<br/><small>Standard</small>"]:::neutral
    n294["Unified differences<br/><small>Standard</small>"]:::neutral
  end
  subgraph tooling["Standard library · Tooling"]
    n295["Formats of an answer<br/><small>Port</small>"]:::neutral
    n296["Documents in JSON<br/><small>Function</small>"]:::held
    n297["A browser kept in memory<br/><small>Function</small>"]:::held
    n298["Browser script<br/><small>Port</small>"]:::neutral
    n299["The language the library's commands and tools speak in.<br/><small>Decision</small>"]:::neutral
    n300["A command's line, read<br/><small>Function</small>"]:::held
    n301["Commands, their lines read and their answers written<br/><small>Function</small>"]:::held
    n302["Commands run in the engine<br/><small>Implementation</small>"]:::neutral
    n303["Project files<br/><small>Port</small>"]:::neutral
    n304["Files kept in memory<br/><small>Function</small>"]:::held
    n305["Files written<br/><small>Port</small>"]:::neutral
    n306["Headless browser<br/><small>Port</small>"]:::neutral
    n307["Chromium without a screen<br/><small>Decision</small>"]:::neutral
    n308["What std's exposures say of a line<br/><small>Message catalog</small>"]:::neutral
    n309["Long options<br/><small>Standard</small>"]:::neutral
    n310["The machine's files<br/><small>Implementation</small>"]:::neutral
    n311["What the machine must also have<br/><small>Port</small>"]:::neutral
    n312["Node's command line<br/><small>Implementation</small>"]:::neutral
    n313["Programs run by Node<br/><small>Implementation</small>"]:::neutral
    n314["Where a package comes from<br/><small>Vocabulary</small>"]:::neutral
    n315["Where a package comes from<br/><small>Port</small>"]:::neutral
    n316["Playwright's API<br/><small>Standard</small>"]:::neutral
    n317["Chromium, driven by Playwright<br/><small>Implementation</small>"]:::neutral
    n318["Playwright's browser, installed<br/><small>Implementation</small>"]:::neutral
    n319["Playwright<br/><small>Package</small>"]:::held
    n320["Commands of a program<br/><small>Port</small>"]:::neutral
    n321["Programs run<br/><small>Port</small>"]:::neutral
    n322["Programs run in memory<br/><small>Function</small>"]:::held
    n323["The programs a scenario keeps: the file it says a program writes is written when that program runs.<br/><small>Port</small>"]:::neutral
    n324["What repairs a project<br/><small>Port</small>"]:::neutral
    n325["The options of every command<br/><small>Decision</small>"]:::neutral
    n326["The SDLC's tooling is realized once<br/><small>Architecture decision</small>"]:::held
    n327["What the library's tools say<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph typescript["Standard library · TypeScript"]
    n328["List on several lines<br/><small>Syntax element</small>"]:::held
    n329["Type assertion<br/><small>Syntax element</small>"]:::held
    n330["Assignment<br/><small>Syntax element</small>"]:::held
    n331["Async function of a block<br/><small>Syntax element</small>"]:::held
    n332["Waiting<br/><small>Syntax element</small>"]:::held
    n333["Call<br/><small>Syntax element</small>"]:::held
    n334["Constant<br/><small>Syntax element</small>"]:::held
    n335["Default import<br/><small>Syntax element</small>"]:::held
    n336["Documentation comment<br/><small>Syntax element</small>"]:::held
    n337["Export<br/><small>Syntax element</small>"]:::held
    n338["Condition<br/><small>Syntax element</small>"]:::held
    n339["List on one line<br/><small>Syntax element</small>"]:::held
    n340["Comment<br/><small>Syntax element</small>"]:::held
    n341["Property access<br/><small>Syntax element</small>"]:::held
    n342["Title of a module<br/><small>Syntax element</small>"]:::held
    n343["Import of names<br/><small>Syntax element</small>"]:::held
    n344["Object on several lines<br/><small>Syntax element</small>"]:::held
    n345["Object<br/><small>Syntax element</small>"]:::held
    n346["Object type<br/><small>Syntax element</small>"]:::held
    n347["Optional property access<br/><small>Syntax element</small>"]:::held
    n348["Optional property of a type<br/><small>Syntax element</small>"]:::held
    n349["Group<br/><small>Syntax element</small>"]:::held
    n350["Property<br/><small>Syntax element</small>"]:::held
    n351["Strict inequality<br/><small>Syntax element</small>"]:::held
    n352["Text<br/><small>Syntax element</small>"]:::held
    n353["The syntax of the programs written in TypeScript<br/><small>Standard</small>"]:::neutral
    n354["Union type<br/><small>Syntax element</small>"]:::held
  end
  subgraph web["Standard library · Web"]
    n355["CSSOM View<br/><small>Standard</small>"]:::neutral
    n356["HTTP<br/><small>Standard</small>"]:::neutral
    n357["Media Queries Level 5<br/><small>Standard</small>"]:::neutral
    n358["Media types<br/><small>Standard</small>"]:::neutral
    n359["Screen Wake Lock API<br/><small>Standard</small>"]:::neutral
    n360["Server-sent events<br/><small>Standard</small>"]:::neutral
    n361["UI events<br/><small>Standard</small>"]:::neutral
    n362["URI<br/><small>Standard</small>"]:::neutral
    n363["Web Audio API<br/><small>Standard</small>"]:::neutral
    n364["Web Speech API<br/><small>Standard</small>"]:::neutral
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
  n17 -->|Depends on| n198
  n17 -->|Depends on| n41
  n17 -->|Depends on| n20
  n17 -->|Depends on| n273
  n17 -->|Depends on| n8
  n17 -->|Depends on| n10
  n17 -->|Depends on| n282
  n19 -->|Serves| n102
  n19 -->|Applied by| n21
  n19 -->|Applied by| n24
  n19 -->|Applied by| n23
  n19 -->|Applied by| n25
  n19 -->|Applied by| n76
  n20 -->|Written in| n299
  n21 -->|Depends on| n320
  n22 -->|Serves| n102
  n22 -->|Part of| n21
  n22 -->|For| n6
  n22 -->|Depends on| n28
  n22 -->|Depends on| n303
  n22 -->|Depends on| n321
  n22 -->|Depends on| n178
  n22 -->|Depends on| n20
  n22 -->|Depends on| n273
  n22 -->|Depends on| n282
  n22 -->|Depends on| n10
  n22 -->|Depends on| n11
  n22 -->|Depends on| n8
  n23 -->|Serves| n102
  n23 -->|Part of| n21
  n23 -->|For| n6
  n23 -->|Depends on| n27
  n23 -->|Depends on| n166
  n23 -->|Depends on| n189
  n23 -->|Depends on| n20
  n23 -->|Depends on| n273
  n23 -->|Depends on| n8
  n23 -->|Depends on| n282
  n23 -->|Depends on| n10
  n23 -->|Depends on| n11
  n24 -->|Serves| n102
  n24 -->|Part of| n21
  n24 -->|For| n6
  n24 -->|Depends on| n27
  n24 -->|Depends on| n166
  n24 -->|Depends on| n189
  n24 -->|Depends on| n187
  n24 -->|Depends on| n20
  n24 -->|Depends on| n273
  n24 -->|Depends on| n8
  n24 -->|Depends on| n282
  n24 -->|Depends on| n10
  n25 -->|Serves| n102
  n25 -->|Part of| n21
  n25 -->|For| n6
  n25 -->|Depends on| n26
  n25 -->|Depends on| n303
  n25 -->|Depends on| n321
  n25 -->|Depends on| n20
  n25 -->|Depends on| n273
  n25 -->|Depends on| n9
  n25 -->|Depends on| n282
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
  n35 -->|Written in| n299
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
  n84 -->|Depends on| n361
  n85 -->|Implements| n93
  n86 -->|Implements| n97
  n86 -->|Depends on| n62
  n86 -->|Depends on| n364
  n87 -->|Implements| n94
  n87 -->|Depends on| n359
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
  n158 -->|Serves| n103
  n158 -->|Serves| n104
  n158 -->|Serves| n105
  n158 -->|Serves| n106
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
  n161 -->|Serves| n107
  n162 -->|Serves| n103
  n162 -->|Serves| n104
  n162 -->|Serves| n105
  n162 -->|Serves| n106
  n162 -->|Serves| n107
  n164 -->|Implements| n163
  n164 -->|Depends on| n174
  n164 -->|Depends on| n180
  n164 -->|Depends on| n186
  n164 -->|Depends on| n275
  n164 -->|Depends on| n277
  n164 -->|Depends on| n273
  n165 -->|Implements| n163
  n165 -->|Depends on| n174
  n165 -->|Depends on| n180
  n165 -->|Depends on| n179
  n165 -->|Depends on| n275
  n165 -->|Depends on| n277
  n165 -->|Depends on| n273
  n165 -->|Depends on| n10
  n167 -->|Serves| n105
  n167 -->|Implements| n166
  n167 -->|Implements| n168
  n169 -->|Serves| n105
  n169 -->|Depends on| n170
  n170 -->|Serves| n105
  n172 -->|Implements| n166
  n172 -->|Depends on| n173
  n172 -->|Depends on| n275
  n172 -->|Depends on| n277
  n172 -->|Depends on| n273
  n172 -->|Depends on| n10
  n172 -->|Depends on| n293
  n173 -->|Serves| n103
  n174 -->|Serves| n103
  n175 -->|Implements| n189
  n175 -->|Depends on| n180
  n175 -->|Depends on| n179
  n175 -->|Depends on| n275
  n175 -->|Depends on| n277
  n175 -->|Depends on| n273
  n175 -->|Depends on| n10
  n175 -->|Depends on| n11
  n175 -->|Depends on| n163
  n176 -->|Implements| n192
  n176 -->|Depends on| n180
  n176 -->|Depends on| n275
  n176 -->|Depends on| n277
  n176 -->|Depends on| n273
  n176 -->|Depends on| n186
  n176 -->|Depends on| n10
  n176 -->|Depends on| n11
  n177 -->|Implements| n198
  n177 -->|Depends on| n181
  n177 -->|Depends on| n171
  n177 -->|Depends on| n16
  n177 -->|Depends on| n275
  n177 -->|Depends on| n277
  n177 -->|Depends on| n273
  n177 -->|Depends on| n276
  n177 -->|Depends on| n10
  n178 -->|Serves| n103
  n179 -->|Serves| n103
  n180 -->|Serves| n103
  n181 -->|Serves| n103
  n182 -->|Serves| n105
  n183 -->|Serves| n105
  n183 -->|Implements| n187
  n184 -->|Serves| n105
  n184 -->|Implements| n187
  n184 -->|Depends on| n8
  n185 -->|Serves| n105
  n185 -->|Implements| n187
  n186 -->|Serves| n103
  n188 -->|Serves| n105
  n188 -->|Applied by| n187
  n188 -->|Applied by| n183
  n188 -->|Applied by| n185
  n188 -->|Applied by| n184
  n190 -->|Serves| n105
  n190 -->|Implements| n189
  n190 -->|Implements| n191
  n190 -->|Depends on| n180
  n190 -->|Depends on| n179
  n190 -->|Depends on| n10
  n193 -->|Serves| n105
  n193 -->|Depends on| n196
  n194 -->|Serves| n105
  n194 -->|Implements| n192
  n194 -->|Implements| n195
  n196 -->|Serves| n105
  n197 -->|Serves| n105
  n197 -->|Applied by| n186
  n197 -->|Applied by| n196
  n197 -->|Applied by| n193
  n197 -->|Applied by| n170
  n197 -->|Applied by| n169
  n197 -->|Applied by| n182
  n197 -->|Applied by| n192
  n197 -->|Applied by| n176
  n197 -->|Applied by| n195
  n197 -->|Applied by| n194
  n199 -->|Serves| n105
  n199 -->|Applied by| n171
  n199 -->|Applied by| n198
  n199 -->|Applied by| n177
  n199 -->|Applied by| n201
  n199 -->|Applied by| n200
  n200 -->|Serves| n105
  n200 -->|Implements| n198
  n200 -->|Implements| n201
  n202 -->|Serves| n105
  n202 -->|Implements| n216
  n202 -->|Depends on| n212
  n204 -->|Serves| n105
  n204 -->|Implements| n206
  n204 -->|Implements| n205
  n207 -->|Implements| n216
  n208 -->|Implements| n217
  n209 -->|Implements| n203
  n210 -->|Serves| n105
  n210 -->|Applied by| n216
  n210 -->|Applied by| n217
  n210 -->|Applied by| n203
  n210 -->|Applied by| n206
  n210 -->|Applied by| n207
  n210 -->|Applied by| n208
  n210 -->|Applied by| n209
  n210 -->|Applied by| n215
  n210 -->|Applied by| n202
  n210 -->|Applied by| n213
  n210 -->|Applied by| n204
  n211 -->|Written in| n299
  n213 -->|Serves| n105
  n213 -->|Implements| n203
  n213 -->|Implements| n214
  n213 -->|Depends on| n277
  n213 -->|Depends on| n356
  n213 -->|Depends on| n10
  n213 -->|Depends on| n211
  n215 -->|Implements| n206
  n218 -->|Chooses| n183
  n218 -->|In| n234
  n218 -->|Follows| n79
  n218 -->|Serves| n105
  n219 -->|Verifies| n1
  n219 -->|In| n253
  n219 -->|Depends on| n5
  n219 -->|Depends on| n246
  n219 -->|Depends on| n244
  n220 -->|Verifies| n91
  n220 -->|Verifies| n100
  n220 -->|Verifies| n81
  n220 -->|Verifies| n90
  n220 -->|In| n253
  n220 -->|Depends on| n93
  n220 -->|Depends on| n97
  n220 -->|Depends on| n96
  n220 -->|Depends on| n94
  n220 -->|Depends on| n95
  n220 -->|Depends on| n80
  n220 -->|Depends on| n99
  n220 -->|Depends on| n246
  n220 -->|Depends on| n8
  n220 -->|Depends on| n244
  n221 -->|Verifies| n15
  n221 -->|In| n253
  n221 -->|Depends on| n15
  n221 -->|Depends on| n246
  n221 -->|Depends on| n8
  n221 -->|Depends on| n244
  n222 -->|Serves| n105
  n222 -->|Applied by| n218
  n222 -->|Applied by| n257
  n223 -->|Verifies| n194
  n223 -->|Verifies| n169
  n223 -->|In| n253
  n223 -->|Depends on| n192
  n223 -->|Depends on| n169
  n223 -->|Depends on| n246
  n223 -->|Depends on| n244
  n223 -->|Depends on| n8
  n224 -->|Chooses| n296
  n224 -->|In| n253
  n224 -->|Follows| n77
  n224 -->|Serves| n105
  n225 -->|Serves| n105
  n225 -->|Applied by| n226
  n225 -->|Applied by| n255
  n225 -->|Applied by| n250
  n225 -->|Applied by| n227
  n225 -->|Applied by| n239
  n225 -->|Applied by| n224
  n226 -->|Chooses| n91
  n226 -->|Chooses| n100
  n226 -->|Chooses| n81
  n226 -->|Chooses| n90
  n226 -->|Chooses| n304
  n226 -->|Chooses| n297
  n226 -->|Chooses| n194
  n226 -->|Chooses| n167
  n226 -->|Chooses| n190
  n226 -->|Chooses| n322
  n226 -->|Chooses| n202
  n226 -->|Chooses| n213
  n226 -->|Chooses| n204
  n226 -->|Chooses| n200
  n226 -->|Chooses| n36
  n226 -->|Chooses| n1
  n226 -->|Chooses| n184
  n226 -->|In| n253
  n226 -->|Follows| n79
  n226 -->|Serves| n105
  n227 -->|In| n253
  n227 -->|Follows| n79
  n227 -->|Serves| n105
  n228 -->|Verifies| n44
  n228 -->|In| n253
  n228 -->|Depends on| n39
  n228 -->|Depends on| n54
  n228 -->|Depends on| n53
  n228 -->|Depends on| n56
  n228 -->|Depends on| n8
  n228 -->|Depends on| n246
  n228 -->|Depends on| n244
  n229 -->|Verifies| n301
  n229 -->|Verifies| n300
  n229 -->|Verifies| n296
  n229 -->|In| n253
  n229 -->|Depends on| n301
  n229 -->|Depends on| n300
  n229 -->|Depends on| n245
  n229 -->|Depends on| n292
  n229 -->|Depends on| n309
  n229 -->|Depends on| n325
  n229 -->|Depends on| n273
  n229 -->|Depends on| n308
  n229 -->|Depends on| n244
  n230 -->|Verifies| n183
  n230 -->|In| n234
  n230 -->|Depends on| n187
  n230 -->|Depends on| n236
  n230 -->|Depends on| n235
  n231 -->|Verifies| n23
  n231 -->|Verifies| n24
  n231 -->|Verifies| n167
  n231 -->|Verifies| n190
  n231 -->|Verifies| n249
  n231 -->|In| n253
  n231 -->|Depends on| n24
  n231 -->|Depends on| n23
  n231 -->|Depends on| n168
  n231 -->|Depends on| n191
  n231 -->|Depends on| n246
  n231 -->|Depends on| n20
  n231 -->|Depends on| n244
  n231 -->|Depends on| n8
  n231 -->|Depends on| n273
  n232 -->|Verifies| n184
  n232 -->|In| n253
  n232 -->|Depends on| n187
  n232 -->|Depends on| n236
  n232 -->|Depends on| n235
  n233 -->|Verifies| n185
  n233 -->|In| n256
  n233 -->|Depends on| n187
  n233 -->|Depends on| n236
  n233 -->|Depends on| n235
  n235 -->|Written in| n247
  n237 -->|Verifies| n25
  n237 -->|Verifies| n322
  n237 -->|Verifies| n248
  n237 -->|In| n253
  n237 -->|Depends on| n25
  n237 -->|Depends on| n303
  n237 -->|Depends on| n323
  n237 -->|Depends on| n246
  n237 -->|Depends on| n20
  n237 -->|Depends on| n244
  n237 -->|Depends on| n8
  n237 -->|Depends on| n9
  n237 -->|Depends on| n273
  n238 -->|Verifies| n24
  n238 -->|Verifies| n167
  n238 -->|Verifies| n190
  n238 -->|Verifies| n249
  n238 -->|In| n253
  n238 -->|Depends on| n24
  n238 -->|Depends on| n168
  n238 -->|Depends on| n191
  n238 -->|Depends on| n246
  n238 -->|Depends on| n20
  n238 -->|Depends on| n244
  n238 -->|Depends on| n8
  n238 -->|Depends on| n273
  n239 -->|Chooses| n44
  n239 -->|In| n253
  n239 -->|Follows| n74
  n239 -->|Serves| n105
  n240 -->|Verifies| n194
  n240 -->|Verifies| n193
  n240 -->|In| n253
  n240 -->|Depends on| n192
  n240 -->|Depends on| n195
  n240 -->|Depends on| n193
  n240 -->|Depends on| n246
  n240 -->|Depends on| n244
  n240 -->|Depends on| n8
  n241 -->|Verifies| n202
  n241 -->|Verifies| n213
  n241 -->|Verifies| n204
  n241 -->|Verifies| n208
  n241 -->|In| n253
  n241 -->|Depends on| n216
  n241 -->|Depends on| n212
  n241 -->|Depends on| n203
  n241 -->|Depends on| n214
  n241 -->|Depends on| n217
  n241 -->|Depends on| n206
  n241 -->|Depends on| n205
  n241 -->|Depends on| n277
  n241 -->|Depends on| n10
  n241 -->|Depends on| n246
  n241 -->|Depends on| n244
  n242 -->|Verifies| n17
  n242 -->|Verifies| n200
  n242 -->|Verifies| n36
  n242 -->|Verifies| n243
  n242 -->|In| n253
  n242 -->|Depends on| n17
  n242 -->|Depends on| n201
  n242 -->|Depends on| n38
  n242 -->|Depends on| n246
  n242 -->|Depends on| n20
  n242 -->|Depends on| n244
  n242 -->|Depends on| n8
  n242 -->|Depends on| n10
  n242 -->|Depends on| n273
  n242 -->|Depends on| n282
  n243 -->|Serves| n105
  n243 -->|Implements| n18
  n243 -->|Depends on| n246
  n244 -->|Written in| n247
  n248 -->|Serves| n105
  n248 -->|Implements| n26
  n248 -->|Depends on| n246
  n249 -->|Serves| n105
  n249 -->|Implements| n27
  n249 -->|Depends on| n246
  n250 -->|Chooses| n249
  n250 -->|Chooses| n248
  n250 -->|Chooses| n243
  n250 -->|Chooses| n251
  n250 -->|In| n253
  n250 -->|Follows| n79
  n250 -->|Serves| n105
  n251 -->|Serves| n105
  n251 -->|Implements| n28
  n251 -->|Depends on| n246
  n252 -->|Verifies| n22
  n252 -->|Verifies| n322
  n252 -->|Verifies| n304
  n252 -->|Verifies| n251
  n252 -->|In| n253
  n252 -->|Depends on| n22
  n252 -->|Depends on| n303
  n252 -->|Depends on| n305
  n252 -->|Depends on| n323
  n252 -->|Depends on| n246
  n252 -->|Depends on| n20
  n252 -->|Depends on| n244
  n252 -->|Depends on| n273
  n254 -->|Verifies| n304
  n254 -->|Verifies| n297
  n254 -->|In| n253
  n254 -->|Depends on| n303
  n254 -->|Depends on| n305
  n254 -->|Depends on| n306
  n254 -->|Depends on| n298
  n254 -->|Depends on| n246
  n254 -->|Depends on| n244
  n255 -->|Chooses| n208
  n255 -->|In| n253
  n255 -->|Follows| n74
  n255 -->|Serves| n105
  n257 -->|Chooses| n185
  n257 -->|In| n256
  n257 -->|Follows| n79
  n257 -->|Serves| n105
  n258 -->|Serves| n108
  n259 -->|Serves| n108
  n260 -->|Serves| n108
  n261 -->|Serves| n108
  n262 -->|Serves| n108
  n262 -->|Applied by| n264
  n263 -->|Ships| n271
  n263 -->|Follows the policy| n272
  n264 -->|Chooses| n184
  n264 -->|In| n287
  n264 -->|Follows| n79
  n265 -->|Serves| n108
  n267 -->|Runs elsewhere| n263
  n267 -->|Its writer's settings| n266
  n268 -->|Serves| n108
  n269 -->|Serves| n108
  n270 -->|Ships| n267
  n272 -->|Its obligations| n261
  n272 -->|Its obligations| n268
  n272 -->|Its obligations| n260
  n272 -->|Its obligations| n269
  n272 -->|Its obligations| n265
  n272 -->|Its obligations| n258
  n272 -->|Its obligations| n259
  n273 -->|Serves| n103
  n274 -->|Serves| n103
  n275 -->|Serves| n103
  n276 -->|Serves| n103
  n277 -->|Serves| n103
  n278 -->|Serves| n103
  n279 -->|Serves| n103
  n280 -->|Serves| n103
  n281 -->|Serves| n103
  n282 -->|Serves| n103
  n284 -->|Serves| n105
  n285 -->|Chooses| n296
  n285 -->|Chooses| n302
  n285 -->|Chooses| n42
  n285 -->|Chooses| n310
  n285 -->|Chooses| n207
  n285 -->|Chooses| n208
  n285 -->|Chooses| n209
  n285 -->|Chooses| n215
  n285 -->|Chooses| n44
  n285 -->|In| n287
  n286 -->|Serves| n105
  n288 -->|Chooses| n84
  n288 -->|In| n283
  n289 -->|Serves| n105
  n289 -->|Applied by| n285
  n289 -->|Applied by| n288
  n290 -->|Serves| n103
  n291 -->|Serves| n103
  n293 -->|Serves| n103
  n294 -->|Serves| n103
  n296 -->|Serves| n105
  n296 -->|Implements| n295
  n296 -->|Depends on| n358
  n296 -->|Depends on| n292
  n296 -->|Depends on| n8
  n297 -->|Implements| n306
  n297 -->|Implements| n298
  n297 -->|Depends on| n8
  n300 -->|Serves| n105
  n300 -->|Depends on| n309
  n300 -->|Depends on| n325
  n300 -->|Depends on| n9
  n300 -->|Depends on| n8
  n301 -->|Serves| n105
  n301 -->|Depends on| n300
  n301 -->|Depends on| n295
  n301 -->|Depends on| n309
  n301 -->|Depends on| n325
  n301 -->|Depends on| n273
  n301 -->|Depends on| n11
  n301 -->|Depends on| n9
  n301 -->|Depends on| n308
  n302 -->|Implements| n320
  n302 -->|Depends on| n273
  n302 -->|Depends on| n301
  n304 -->|Implements| n303
  n304 -->|Implements| n305
  n304 -->|Depends on| n15
  n304 -->|Depends on| n10
  n308 -->|Written in| n299
  n309 -->|Serves| n103
  n310 -->|Implements| n303
  n310 -->|Depends on| n16
  n310 -->|Depends on| n276
  n312 -->|Implements| n320
  n312 -->|Depends on| n274
  n312 -->|Depends on| n273
  n312 -->|Depends on| n11
  n312 -->|Depends on| n301
  n313 -->|Implements| n321
  n313 -->|Depends on| n275
  n313 -->|Depends on| n277
  n313 -->|Depends on| n273
  n313 -->|Depends on| n282
  n314 -->|Serves| n105
  n316 -->|Serves| n103
  n317 -->|Implements| n306
  n317 -->|Uses| n319
  n317 -->|Depends on| n307
  n317 -->|Depends on| n316
  n317 -->|Depends on| n8
  n317 -->|Depends on| n66
  n318 -->|Implements| n311
  n318 -->|Uses| n319
  n318 -->|Depends on| n327
  n322 -->|Serves| n105
  n322 -->|Implements| n321
  n322 -->|Implements| n323
  n322 -->|Depends on| n273
  n322 -->|Depends on| n303
  n326 -->|Serves| n105
  n326 -->|Applied by| n320
  n326 -->|Applied by| n312
  n326 -->|Applied by| n302
  n326 -->|Applied by| n311
  n326 -->|Applied by| n318
  n326 -->|Applied by| n324
  n326 -->|Applied by| n303
  n326 -->|Applied by| n305
  n326 -->|Applied by| n310
  n326 -->|Applied by| n304
  n326 -->|Applied by| n306
  n326 -->|Applied by| n317
  n326 -->|Applied by| n298
  n326 -->|Applied by| n297
  n326 -->|Applied by| n315
  n327 -->|Written in| n299
  n328 -->|Defined by| n353
  n328 -->|Read in| n56
  n328 -->|Depends on| n353
  n329 -->|Defined by| n353
  n329 -->|Read in| n56
  n329 -->|Depends on| n353
  n330 -->|Defined by| n353
  n330 -->|Read in| n56
  n330 -->|Depends on| n353
  n331 -->|Defined by| n353
  n331 -->|Read in| n56
  n331 -->|Depends on| n353
  n332 -->|Defined by| n353
  n332 -->|Read in| n56
  n332 -->|Depends on| n353
  n333 -->|Defined by| n353
  n333 -->|Read in| n56
  n333 -->|Depends on| n353
  n334 -->|Defined by| n353
  n334 -->|Read in| n56
  n334 -->|Depends on| n353
  n335 -->|Defined by| n353
  n335 -->|Read in| n56
  n335 -->|Depends on| n353
  n335 -->|Depends on| n352
  n336 -->|Defined by| n353
  n336 -->|Read in| n56
  n336 -->|Depends on| n353
  n337 -->|Defined by| n353
  n337 -->|Read in| n56
  n337 -->|Depends on| n353
  n338 -->|Defined by| n353
  n338 -->|Read in| n56
  n338 -->|Depends on| n353
  n339 -->|Defined by| n353
  n339 -->|Read in| n56
  n339 -->|Depends on| n353
  n340 -->|Defined by| n353
  n340 -->|Read in| n56
  n340 -->|Depends on| n353
  n341 -->|Defined by| n353
  n341 -->|Read in| n56
  n341 -->|Depends on| n353
  n342 -->|Defined by| n353
  n342 -->|Read in| n56
  n342 -->|Depends on| n353
  n343 -->|Defined by| n353
  n343 -->|Read in| n56
  n343 -->|Depends on| n353
  n343 -->|Depends on| n352
  n344 -->|Defined by| n353
  n344 -->|Read in| n56
  n344 -->|Depends on| n353
  n345 -->|Defined by| n353
  n345 -->|Read in| n56
  n345 -->|Depends on| n353
  n345 -->|Depends on| n8
  n346 -->|Defined by| n353
  n346 -->|Read in| n56
  n346 -->|Depends on| n353
  n347 -->|Defined by| n353
  n347 -->|Read in| n56
  n347 -->|Depends on| n353
  n348 -->|Defined by| n353
  n348 -->|Read in| n56
  n348 -->|Depends on| n353
  n349 -->|Defined by| n353
  n349 -->|Read in| n56
  n349 -->|Depends on| n353
  n350 -->|Defined by| n353
  n350 -->|Read in| n56
  n350 -->|Depends on| n353
  n350 -->|Depends on| n352
  n351 -->|Defined by| n353
  n351 -->|Read in| n56
  n351 -->|Depends on| n353
  n352 -->|Defined by| n353
  n352 -->|Read in| n56
  n352 -->|Depends on| n353
  n354 -->|Defined by| n353
  n354 -->|Read in| n56
  n354 -->|Depends on| n353
  n355 -->|Serves| n103
  n356 -->|Serves| n103
  n357 -->|Serves| n103
  n358 -->|Serves| n103
  n359 -->|Serves| n103
  n360 -->|Serves| n103
  n361 -->|Serves| n103
  n362 -->|Serves| n103
  n363 -->|Serves| n103
  n364 -->|Serves| n103
  n45 -.->|Refines| n10
  n353 -.->|Refines| n293
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
