# Layers

*The graph in force on 5 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph access["Standard library · Access"]
    n0["Anyone<br/><small>Audience</small>"]:::neutral
    n1["An entry point says who may call it<br/><small>Architecture decision</small>"]:::held
    n2["The operators<br/><small>Audience</small>"]:::neutral
    n3["The system<br/><small>Audience</small>"]:::neutral
  end
  subgraph algebra["Standard library · Algebra"]
    n4["Counts<br/><small>Algebraic structure</small>"]:::held
    n5["Sequences<br/><small>Algebraic structure</small>"]:::held
    n6["Texts<br/><small>Algebraic structure</small>"]:::held
    n7["Types of values<br/><small>Algebraic structure</small>"]:::held
  end
  subgraph algorithms["Standard library · Algorithms"]
    n8["Depth-first search<br/><small>Standard</small>"]:::neutral
    n9["Mulberry32<br/><small>Standard</small>"]:::neutral
    n10["Multiplicative hashing<br/><small>Standard</small>"]:::neutral
    n11["Seeded draws<br/><small>Function</small>"]:::held
    n12["SHA-256<br/><small>Standard</small>"]:::neutral
  end
  subgraph commands["Standard library · Commands"]
    n13["Bring a run back<br/><small>Entry point</small>"]:::held
    n14["How runs are brought back<br/><small>Port</small>"]:::neutral
    n15["A library offers commands, a project chooses them<br/><small>Architecture decision</small>"]:::held
    n16["What the library's commands say<br/><small>Message catalog</small>"]:::neutral
    n17["The library's commands<br/><small>Component</small>"]:::neutral
    n18["Merge a pull request<br/><small>Entry point</small>"]:::held
    n19["Open a pull request<br/><small>Entry point</small>"]:::held
    n20["Propagate<br/><small>Entry point</small>"]:::held
    n21["How a version is carried<br/><small>Port</small>"]:::neutral
    n22["How pull requests are opened<br/><small>Port</small>"]:::neutral
  end
  subgraph ecmascript["Standard library · ECMAScript"]
    n23["ECMAScript<br/><small>Standard</small>"]:::neutral
    n24["ECMAScript reserved words<br/><small>Vocabulary</small>"]:::neutral
    n25["ECMAScript types<br/><small>Standard</small>"]:::neutral
    n26["Text run as code<br/><small>Vocabulary</small>"]:::neutral
    n27["Unicode escape of a text<br/><small>Standard</small>"]:::neutral
  end
  subgraph engine["Standard library · The engine"]
    n28["The engine is a provider<br/><small>Architecture decision</small>"]:::held
    n29["What the engine's adapters say<br/><small>Message catalog</small>"]:::neutral
    n30["Evidence kept in memory<br/><small>Function</small>"]:::held
    n31["Recorded by the engine<br/><small>Implementation</small>"]:::neutral
    n32["The evidence a scenario keeps<br/><small>Port</small>"]:::neutral
    n33["Reading a language<br/><small>Port</small>"]:::neutral
    n34["A project compiled by the engine that plays the scenario<br/><small>Implementation</small>"]:::held
    n35["The project's evidence<br/><small>Port</small>"]:::neutral
    n36["The project the engine prepared<br/><small>Implementation</small>"]:::neutral
    n37["The project of a scenario<br/><small>Port</small>"]:::neutral
    n38["Read by the engine<br/><small>Implementation</small>"]:::held
    n39["Trame references<br/><small>Standard</small>"]:::neutral
    n40["The project at hand<br/><small>Port</small>"]:::neutral
  end
  subgraph html["Standard library · HTML and CSS"]
    n41["WAI-ARIA<br/><small>Standard</small>"]:::neutral
    n42["CSS<br/><small>Standard</small>"]:::neutral
    n43["HTML<br/><small>Standard</small>"]:::neutral
    n44["SVG<br/><small>Standard</small>"]:::neutral
  end
  subgraph languages["Standard library · Languages"]
    n45["Bash scripts<br/><small>Standard</small>"]:::neutral
    n46["Bash<br/><small>Language</small>"]:::held
    n47["CSS style sheets<br/><small>Language</small>"]:::held
    n48["HTML markup<br/><small>Language</small>"]:::held
    n49["tree-sitter queries<br/><small>Standard</small>"]:::neutral
    n50["TypeScript<br/><small>Language</small>"]:::held
    n51["TypeScript's libraries of types<br/><small>Standard</small>"]:::neutral
    n52["Globals that reach outside<br/><small>Vocabulary</small>"]:::neutral
    n53["YAML<br/><small>Standard</small>"]:::neutral
    n54["YAML documents<br/><small>Language</small>"]:::held
  end
  subgraph measures["Standard library · Measures"]
    n55["ISO 8601 dates<br/><small>Standard</small>"]:::neutral
    n56["Language tags<br/><small>Standard</small>"]:::neutral
    n57["Ratio<br/><small>Quantity</small>"]:::neutral
    n58["Semantic versioning<br/><small>Standard</small>"]:::neutral
    n59["The language the symbols of units are written in: the same in most languages, as the SI writes them.<br/><small>Decision</small>"]:::neutral
    n60["Time<br/><small>Quantity</small>"]:::neutral
    n61["Units of measure<br/><small>Standard</small>"]:::neutral
    n62["Symbols of units<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Standard library · Packages"]
    n63["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n64["The judgment<br/><small>Package</small>"]:::neutral
    n65["Trame<br/><small>Package</small>"]:::neutral
    n66["The people of the repository<br/><small>Package</small>"]:::neutral
  end
  subgraph patterns["Standard library · Design patterns"]
    n67["Abstract Factory<br/><small>Design pattern</small>"]:::neutral
    n68["Adapter<br/><small>Design pattern</small>"]:::held
    n69["Bridge<br/><small>Design pattern</small>"]:::held
    n70["Command<br/><small>Design pattern</small>"]:::held
    n71["Plugin<br/><small>Design pattern</small>"]:::held
    n72["Repository<br/><small>Design pattern</small>"]:::neutral
    n73["Strategy<br/><small>Design pattern</small>"]:::held
  end
  subgraph platform["Standard library · Platform"]
    n74["Animation frames<br/><small>Port</small>"]:::neutral
    n75["The screen kept awake, in memory<br/><small>Function</small>"]:::held
    n76["The browser's frames<br/><small>Implementation</small>"]:::neutral
    n77["The browser's languages<br/><small>Implementation</small>"]:::neutral
    n78["The browser loads the page<br/><small>Implementation</small>"]:::neutral
    n79["The browser keeps the preferences<br/><small>Implementation</small>"]:::neutral
    n80["The browser's voice<br/><small>Implementation</small>"]:::neutral
    n81["The browser keeps the screen awake<br/><small>Implementation</small>"]:::neutral
    n82["The device's services, as ports<br/><small>Architecture decision</small>"]:::held
    n83["Languages of the device<br/><small>Port</small>"]:::neutral
    n84["Frames turned by hand<br/><small>Function</small>"]:::held
    n85["Preferences kept in memory<br/><small>Function</small>"]:::held
    n86["Loading of a page<br/><small>Port</small>"]:::neutral
    n87["Preferences<br/><small>Port</small>"]:::neutral
    n88["Screen kept awake<br/><small>Port</small>"]:::neutral
    n89["Whether the screen is kept awake<br/><small>Port</small>"]:::neutral
    n90["What was said<br/><small>Port</small>"]:::neutral
    n91["Speech<br/><small>Port</small>"]:::neutral
    n92["A component in a browser starts with its page<br/><small>Architecture decision</small>"]:::neutral
    n93["Time turned by hand<br/><small>Port</small>"]:::neutral
    n94["A voice that writes down<br/><small>Function</small>"]:::held
  end
  subgraph product["Standard library · Product"]
    n95["Who calls, named once<br/><small>Goal</small>"]:::neutral
    n96["Commands chosen, not written again<br/><small>Goal</small>"]:::neutral
    n97["A published value is cited, not copied<br/><small>Goal</small>"]:::neutral
    n98["Known designs, named<br/><small>Goal</small>"]:::neutral
    n99["Ports of the platform, realized once<br/><small>Goal</small>"]:::neutral
    n100["Shared operations instead of literals<br/><small>Goal</small>"]:::neutral
    n101["Rules applied, not written again<br/><small>Goal</small>"]:::neutral
    n102["Versions that hold<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Standard library · Releases"]
    n103["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n104["Version 0.10.0<br/><small>Release</small>"]:::neutral
    n105["Version 0.11.0<br/><small>Release</small>"]:::neutral
    n106["Version 0.11.1<br/><small>Release</small>"]:::neutral
    n107["Version 0.12.0<br/><small>Release</small>"]:::neutral
    n108["Version 0.13.0<br/><small>Release</small>"]:::neutral
    n109["Version 0.14.0<br/><small>Release</small>"]:::neutral
    n110["Version 0.15.0<br/><small>Release</small>"]:::neutral
    n111["Version 0.16.0<br/><small>Release</small>"]:::neutral
    n112["Version 0.17.0<br/><small>Release</small>"]:::neutral
    n113["Version 0.18.0<br/><small>Release</small>"]:::neutral
    n114["Version 0.18.1<br/><small>Release</small>"]:::neutral
    n115["Version 0.19.0<br/><small>Release</small>"]:::neutral
    n116["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n117["Version 0.20.0<br/><small>Release</small>"]:::neutral
    n118["Version 0.21.0<br/><small>Release</small>"]:::neutral
    n119["Version 0.22.0<br/><small>Release</small>"]:::neutral
    n120["Version 0.22.1<br/><small>Release</small>"]:::neutral
    n121["Version 0.22.2<br/><small>Release</small>"]:::neutral
    n122["Version 0.22.3<br/><small>Release</small>"]:::neutral
    n123["Version 0.23.0<br/><small>Release</small>"]:::neutral
    n124["Version 0.24.0<br/><small>Release</small>"]:::neutral
    n125["Version 0.25.0<br/><small>Release</small>"]:::neutral
    n126["Version 0.26.0<br/><small>Release</small>"]:::neutral
    n127["Version 0.27.0<br/><small>Release</small>"]:::neutral
    n128["Version 0.28.0<br/><small>Release</small>"]:::neutral
    n129["Version 0.29.0<br/><small>Release</small>"]:::neutral
    n130["Version 0.29.1<br/><small>Release</small>"]:::neutral
    n131["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n132["Version 0.30.0<br/><small>Release</small>"]:::neutral
    n133["Version 0.31.0<br/><small>Release</small>"]:::neutral
    n134["Version 0.32.0<br/><small>Release</small>"]:::neutral
    n135["Version 0.33.0<br/><small>Release</small>"]:::neutral
    n136["Version 0.34.0<br/><small>Release</small>"]:::neutral
    n137["Version 0.35.0<br/><small>Release</small>"]:::neutral
    n138["Version 0.36.0<br/><small>Release</small>"]:::neutral
    n139["Version 0.36.1<br/><small>Release</small>"]:::neutral
    n140["Version 0.37.0<br/><small>Release</small>"]:::neutral
    n141["Version 0.38.0<br/><small>Release</small>"]:::neutral
    n142["Version 0.39.0<br/><small>Release</small>"]:::neutral
    n143["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n144["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n145["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n146["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n147["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n148["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph repository["Standard library · Repositories on GitHub"]
    n149["The automatic merge<br/><small>Port</small>"]:::neutral
    n150["The automatic merge, by GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n151["The automatic merge, in a session of Claude Code<br/><small>Implementation</small>"]:::neutral
    n152["The branches<br/><small>Port</small>"]:::neutral
    n153["Branches kept in memory<br/><small>Function</small>"]:::held
    n154["The branches a scenario keeps<br/><small>Port</small>"]:::neutral
    n155["An environment compared with its settings<br/><small>Function</small>"]:::held
    n156["The parts of an environment<br/><small>Vocabulary</small>"]:::neutral
    n157["The artefact that keeps a shipment's evidence<br/><small>Decision</small>"]:::neutral
    n158["Git's branches<br/><small>Implementation</small>"]:::neutral
    n159["Git's command line<br/><small>Standard</small>"]:::neutral
    n160["GitHub's ways of asking a merge once it holds<br/><small>Standard</small>"]:::neutral
    n161["GitHub's pull requests, by its command line<br/><small>Implementation</small>"]:::neutral
    n162["GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n163["GitHub's command line, for runs<br/><small>Implementation</small>"]:::neutral
    n164["GitHub's API for pull requests<br/><small>Standard</small>"]:::neutral
    n165["GitHub's API for a repository<br/><small>Standard</small>"]:::neutral
    n166["GitHub's runs and attestations<br/><small>Standard</small>"]:::neutral
    n167["Where an identity is kept<br/><small>Vocabulary</small>"]:::neutral
    n168["How GitHub merges a pull request<br/><small>Vocabulary</small>"]:::neutral
    n169["Pull requests<br/><small>Port</small>"]:::neutral
    n170["Pull requests kept in memory<br/><small>Function</small>"]:::held
    n171["The pull requests a scenario keeps<br/><small>Port</small>"]:::neutral
    n172["A repository on GitHub<br/><small>Port</small>"]:::neutral
    n173["A repository compared with its settings<br/><small>Function</small>"]:::held
    n174["A repository kept in memory<br/><small>Function</small>"]:::held
    n175["The repositories a scenario keeps<br/><small>Port</small>"]:::neutral
    n176["The parts of a repository's settings<br/><small>Vocabulary</small>"]:::neutral
    n177["A repository is set by its project's graph<br/><small>Architecture decision</small>"]:::held
    n178["The runs of a repository<br/><small>Port</small>"]:::neutral
    n179["What a run kept comes back by a pull request<br/><small>Architecture decision</small>"]:::held
    n180["Runs kept in memory<br/><small>Function</small>"]:::held
    n181["The runs a scenario keeps<br/><small>Port</small>"]:::neutral
  end
  subgraph running["Standard library · Running"]
    n182["A clock stopped<br/><small>Function</small>"]:::held
    n183["Serving HTTP<br/><small>Port</small>"]:::neutral
    n184["Lines kept<br/><small>Function</small>"]:::held
    n185["The lines printed<br/><small>Port</small>"]:::neutral
    n186["Printing as it goes<br/><small>Port</small>"]:::neutral
    n187["The machine's clock<br/><small>Implementation</small>"]:::neutral
    n188["The machine's timers<br/><small>Implementation</small>"]:::held
    n189["A server of Node.js<br/><small>Implementation</small>"]:::neutral
    n190["A command that keeps running asks the machine through ports<br/><small>Architecture decision</small>"]:::held
    n191["What a realization of this module says<br/><small>Message catalog</small>"]:::neutral
    n192["The instant of the scenarios<br/><small>Decision</small>"]:::neutral
    n193["A server in memory<br/><small>Function</small>"]:::held
    n194["The server asked<br/><small>Port</small>"]:::neutral
    n195["The standard output<br/><small>Implementation</small>"]:::neutral
    n196["The clock<br/><small>Port</small>"]:::neutral
    n197["Timers<br/><small>Port</small>"]:::neutral
  end
  subgraph scenarios["Standard library · Scenarios"]
    n198["The device, in memory<br/><small>Scenario</small>"]:::held
    n199["Seeded draws keep their promise<br/><small>Scenario</small>"]:::held
    n200["An environment kept in memory<br/><small>Scenario</small>"]:::held
    n201["The formats of the scenarios<br/><small>Technical choice</small>"]:::held
    n202["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n203["In memory<br/><small>Technical choice</small>"]:::held
    n204["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n205["The languages read by the engine<br/><small>Scenario</small>"]:::held
    n206["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
    n207["A pull request merged once it holds<br/><small>Scenario</small>"]:::held
    n208["A version carried across the projects<br/><small>Scenario</small>"]:::held
    n209["A pull request opened<br/><small>Scenario</small>"]:::held
    n210["Read by the engine that builds<br/><small>Technical choice</small>"]:::held
    n211["A repository kept in memory<br/><small>Scenario</small>"]:::held
    n212["Running, in memory<br/><small>Scenario</small>"]:::held
    n213["A run brought back only when GitHub attests it<br/><small>Scenario</small>"]:::held
    n214["Where the scenarios' runs are brought back from<br/><small>Function</small>"]:::held
    n215["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n216["A command's line, in the scenarios<br/><small>Decision</small>"]:::neutral
    n217["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n218["The language of the library's scenarios<br/><small>Decision</small>"]:::neutral
    n219["How the scenarios' versions are carried<br/><small>Function</small>"]:::held
    n220["How the scenarios' pull requests are opened<br/><small>Function</small>"]:::held
    n221["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n222["Test<br/><small>Environment</small>"]:::neutral
    n223["The tooling, in memory<br/><small>Scenario</small>"]:::held
    n224["Waiting on the machine<br/><small>Technical choice</small>"]:::held
  end
  subgraph sdlc["Standard library · SDLC"]
    n225["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n226["Its data reviewed<br/><small>Obligation</small>"]:::neutral
    n227["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n228["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n229["The next version<br/><small>Shipment</small>"]:::unknown
    n230["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n231["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n232["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n233["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n234["Its rules held<br/><small>Obligation</small>"]:::neutral
    n235["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n236["The standard library<br/><small>Artefact</small>"]:::unknown
    n237["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph system["Standard library · System"]
    n238["Exit status<br/><small>Standard</small>"]:::neutral
    n239["Node.js process arguments<br/><small>Standard</small>"]:::neutral
    n240["Node.js command line and child processes<br/><small>Standard</small>"]:::neutral
    n241["Node.js character encodings<br/><small>Standard</small>"]:::neutral
    n242["Node.js events<br/><small>Standard</small>"]:::neutral
    n243["Node.js module specifiers<br/><small>Standard</small>"]:::neutral
    n244["Node.js process and console<br/><small>Standard</small>"]:::neutral
    n245["npm's command line<br/><small>Standard</small>"]:::neutral
    n246["npm's manifest<br/><small>Standard</small>"]:::neutral
    n247["POSIX signals and errors<br/><small>Standard</small>"]:::neutral
  end
  subgraph taken["Standard library · What it takes"]
    n248["Browser<br/><small>Environment</small>"]:::neutral
    n249["commands<br/><small>Package</small>"]:::neutral
    n250["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n251["documents<br/><small>Package</small>"]:::neutral
    n252["Local<br/><small>Environment</small>"]:::neutral
    n253["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n254["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph text["Standard library · Text"]
    n255["Positions in a file<br/><small>Standard</small>"]:::neutral
    n256["Characters that do not show<br/><small>Standard</small>"]:::neutral
    n257["JSON formatting<br/><small>Decision</small>"]:::neutral
    n258["Text file<br/><small>Standard</small>"]:::neutral
    n259["Unified differences<br/><small>Standard</small>"]:::neutral
  end
  subgraph tooling["Standard library · Tooling"]
    n260["Formats of an answer<br/><small>Port</small>"]:::neutral
    n261["Documents in JSON<br/><small>Function</small>"]:::held
    n262["A browser kept in memory<br/><small>Function</small>"]:::held
    n263["Browser script<br/><small>Port</small>"]:::neutral
    n264["The language the library's commands and tools speak in.<br/><small>Decision</small>"]:::neutral
    n265["A command's line, read<br/><small>Function</small>"]:::held
    n266["Commands, their lines read and their answers written<br/><small>Function</small>"]:::held
    n267["Commands run in the engine<br/><small>Implementation</small>"]:::neutral
    n268["Project files<br/><small>Port</small>"]:::neutral
    n269["Files kept in memory<br/><small>Function</small>"]:::held
    n270["Files written<br/><small>Port</small>"]:::neutral
    n271["Headless browser<br/><small>Port</small>"]:::neutral
    n272["Chromium without a screen<br/><small>Decision</small>"]:::neutral
    n273["What std's exposures say of a line<br/><small>Message catalog</small>"]:::neutral
    n274["Long options<br/><small>Standard</small>"]:::neutral
    n275["The machine's files<br/><small>Implementation</small>"]:::neutral
    n276["What the machine must also have<br/><small>Port</small>"]:::neutral
    n277["Node's command line<br/><small>Implementation</small>"]:::neutral
    n278["Programs run by Node<br/><small>Implementation</small>"]:::neutral
    n279["Where a package comes from<br/><small>Vocabulary</small>"]:::neutral
    n280["Where a package comes from<br/><small>Port</small>"]:::neutral
    n281["Playwright's API<br/><small>Standard</small>"]:::neutral
    n282["Chromium, driven by Playwright<br/><small>Implementation</small>"]:::neutral
    n283["Playwright's browser, installed<br/><small>Implementation</small>"]:::neutral
    n284["Playwright<br/><small>Package</small>"]:::held
    n285["Commands of a program<br/><small>Port</small>"]:::neutral
    n286["Programs run<br/><small>Port</small>"]:::neutral
    n287["Programs run in memory<br/><small>Function</small>"]:::held
    n288["The programs a scenario keeps: the file it says a program writes is written when that program runs.<br/><small>Port</small>"]:::neutral
    n289["What repairs a project<br/><small>Port</small>"]:::neutral
    n290["The options of every command<br/><small>Decision</small>"]:::neutral
    n291["The SDLC's tooling is realized once<br/><small>Architecture decision</small>"]:::held
    n292["What the library's tools say<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph typescript["Standard library · TypeScript"]
    n293["List on several lines<br/><small>Syntax element</small>"]:::held
    n294["Type assertion<br/><small>Syntax element</small>"]:::held
    n295["Assignment<br/><small>Syntax element</small>"]:::held
    n296["Async function of a block<br/><small>Syntax element</small>"]:::held
    n297["Waiting<br/><small>Syntax element</small>"]:::held
    n298["Call<br/><small>Syntax element</small>"]:::held
    n299["Constant<br/><small>Syntax element</small>"]:::held
    n300["Default import<br/><small>Syntax element</small>"]:::held
    n301["Documentation comment<br/><small>Syntax element</small>"]:::held
    n302["Export<br/><small>Syntax element</small>"]:::held
    n303["Condition<br/><small>Syntax element</small>"]:::held
    n304["List on one line<br/><small>Syntax element</small>"]:::held
    n305["Comment<br/><small>Syntax element</small>"]:::held
    n306["Property access<br/><small>Syntax element</small>"]:::held
    n307["Title of a module<br/><small>Syntax element</small>"]:::held
    n308["Import of names<br/><small>Syntax element</small>"]:::held
    n309["Object on several lines<br/><small>Syntax element</small>"]:::held
    n310["Object<br/><small>Syntax element</small>"]:::held
    n311["Object type<br/><small>Syntax element</small>"]:::held
    n312["Optional property access<br/><small>Syntax element</small>"]:::held
    n313["Optional property of a type<br/><small>Syntax element</small>"]:::held
    n314["Group<br/><small>Syntax element</small>"]:::held
    n315["Property<br/><small>Syntax element</small>"]:::held
    n316["Strict inequality<br/><small>Syntax element</small>"]:::held
    n317["Text<br/><small>Syntax element</small>"]:::held
    n318["The syntax of the programs written in TypeScript<br/><small>Standard</small>"]:::neutral
    n319["Union type<br/><small>Syntax element</small>"]:::held
  end
  subgraph web["Standard library · Web"]
    n320["CSSOM View<br/><small>Standard</small>"]:::neutral
    n321["HTTP<br/><small>Standard</small>"]:::neutral
    n322["Media Queries Level 5<br/><small>Standard</small>"]:::neutral
    n323["Media types<br/><small>Standard</small>"]:::neutral
    n324["Screen Wake Lock API<br/><small>Standard</small>"]:::neutral
    n325["Server-sent events<br/><small>Standard</small>"]:::neutral
    n326["UI events<br/><small>Standard</small>"]:::neutral
    n327["URI<br/><small>Standard</small>"]:::neutral
    n328["Web Audio API<br/><small>Standard</small>"]:::neutral
    n329["Web Speech API<br/><small>Standard</small>"]:::neutral
  end
  n0 -->|Serves| n95
  n1 -->|Serves| n95
  n2 -->|Serves| n95
  n3 -->|Serves| n95
  n4 -->|Serves| n100
  n5 -->|Serves| n100
  n5 -->|Depends on| n23
  n5 -->|Depends on| n4
  n6 -->|Serves| n100
  n6 -->|Depends on| n5
  n7 -->|Serves| n100
  n7 -->|Depends on| n25
  n8 -->|Serves| n97
  n9 -->|Serves| n97
  n10 -->|Serves| n97
  n11 -->|Serves| n100
  n11 -->|Depends on| n9
  n11 -->|Depends on| n10
  n11 -->|Depends on| n23
  n11 -->|Depends on| n4
  n12 -->|Serves| n97
  n13 -->|Serves| n96
  n13 -->|Part of| n17
  n13 -->|For| n2
  n13 -->|Depends on| n14
  n13 -->|Depends on| n178
  n13 -->|Depends on| n35
  n13 -->|Depends on| n16
  n13 -->|Depends on| n238
  n13 -->|Depends on| n4
  n13 -->|Depends on| n6
  n13 -->|Depends on| n247
  n15 -->|Serves| n96
  n15 -->|Applied by| n17
  n15 -->|Applied by| n19
  n15 -->|Applied by| n18
  n15 -->|Applied by| n20
  n15 -->|Applied by| n70
  n16 -->|Written in| n264
  n17 -->|Depends on| n285
  n18 -->|Serves| n96
  n18 -->|Part of| n17
  n18 -->|For| n2
  n18 -->|Depends on| n22
  n18 -->|Depends on| n152
  n18 -->|Depends on| n169
  n18 -->|Depends on| n16
  n18 -->|Depends on| n238
  n18 -->|Depends on| n4
  n18 -->|Depends on| n247
  n18 -->|Depends on| n6
  n18 -->|Depends on| n7
  n19 -->|Serves| n96
  n19 -->|Part of| n17
  n19 -->|For| n2
  n19 -->|Depends on| n22
  n19 -->|Depends on| n152
  n19 -->|Depends on| n169
  n19 -->|Depends on| n16
  n19 -->|Depends on| n238
  n19 -->|Depends on| n4
  n19 -->|Depends on| n247
  n19 -->|Depends on| n6
  n20 -->|Serves| n96
  n20 -->|Part of| n17
  n20 -->|For| n2
  n20 -->|Depends on| n21
  n20 -->|Depends on| n268
  n20 -->|Depends on| n286
  n20 -->|Depends on| n16
  n20 -->|Depends on| n238
  n20 -->|Depends on| n5
  n20 -->|Depends on| n247
  n20 -->|Depends on| n6
  n23 -->|Serves| n97
  n24 -->|Serves| n97
  n25 -->|Serves| n97
  n26 -->|Serves| n97
  n27 -->|Serves| n97
  n28 -->|Serves| n99
  n28 -->|Applied by| n40
  n28 -->|Applied by| n37
  n28 -->|Applied by| n36
  n28 -->|Applied by| n34
  n28 -->|Applied by| n35
  n28 -->|Applied by| n31
  n28 -->|Applied by| n32
  n28 -->|Applied by| n30
  n28 -->|Applied by| n33
  n28 -->|Applied by| n38
  n29 -->|Written in| n264
  n30 -->|Serves| n99
  n30 -->|Implements| n35
  n30 -->|Implements| n32
  n30 -->|Depends on| n4
  n31 -->|Implements| n35
  n31 -->|Depends on| n29
  n34 -->|Implements| n40
  n34 -->|Depends on| n37
  n34 -->|Depends on| n29
  n36 -->|Implements| n40
  n36 -->|Depends on| n29
  n38 -->|Implements| n33
  n38 -->|Depends on| n29
  n39 -->|Serves| n97
  n41 -->|Serves| n97
  n42 -->|Serves| n97
  n43 -->|Serves| n97
  n44 -->|Serves| n97
  n45 -->|Serves| n97
  n46 -->|Defined by| n45
  n46 -->|Queries written in| n49
  n46 -->|Read by| n33
  n47 -->|Defined by| n42
  n47 -->|Queries written in| n49
  n47 -->|Read by| n33
  n48 -->|Defined by| n43
  n48 -->|Queries written in| n49
  n48 -->|Read by| n33
  n50 -->|Defined by| n23
  n50 -->|Queries written in| n49
  n50 -->|Read by| n33
  n50 -->|Watches the globals| n52
  n51 -->|Serves| n97
  n53 -->|Serves| n97
  n54 -->|Defined by| n53
  n54 -->|Queries written in| n49
  n54 -->|Read by| n33
  n55 -->|Serves| n97
  n56 -->|Serves| n97
  n57 -->|Written with| n62
  n57 -->|Serves| n97
  n58 -->|Serves| n97
  n60 -->|Written with| n62
  n60 -->|Serves| n97
  n61 -->|Serves| n97
  n62 -->|Written in| n59
  n63 -->|Serves| n102
  n64 -->|Serves| n102
  n65 -->|Serves| n99
  n66 -->|Serves| n102
  n67 -->|Serves| n98
  n68 -->|Serves| n98
  n69 -->|Serves| n98
  n70 -->|Serves| n98
  n71 -->|Serves| n98
  n72 -->|Serves| n98
  n73 -->|Serves| n98
  n75 -->|Implements| n88
  n75 -->|Implements| n89
  n76 -->|Implements| n74
  n76 -->|Depends on| n60
  n77 -->|Implements| n83
  n78 -->|Implements| n86
  n78 -->|Depends on| n326
  n79 -->|Implements| n87
  n80 -->|Implements| n91
  n80 -->|Depends on| n56
  n80 -->|Depends on| n329
  n81 -->|Implements| n88
  n81 -->|Depends on| n324
  n82 -->|Serves| n99
  n82 -->|Applied by| n87
  n82 -->|Applied by| n79
  n82 -->|Applied by| n85
  n82 -->|Applied by| n83
  n82 -->|Applied by| n77
  n82 -->|Applied by| n91
  n82 -->|Applied by| n80
  n82 -->|Applied by| n94
  n82 -->|Applied by| n90
  n82 -->|Applied by| n88
  n82 -->|Applied by| n81
  n82 -->|Applied by| n75
  n82 -->|Applied by| n89
  n82 -->|Applied by| n74
  n82 -->|Applied by| n76
  n82 -->|Applied by| n84
  n82 -->|Applied by| n93
  n84 -->|Implements| n74
  n84 -->|Implements| n93
  n84 -->|Depends on| n4
  n85 -->|Implements| n87
  n92 -->|Serves| n99
  n92 -->|Applied by| n86
  n92 -->|Applied by| n78
  n94 -->|Implements| n91
  n94 -->|Implements| n90
  n103 -->|Serves| n97
  n103 -->|Serves| n98
  n103 -->|Serves| n99
  n103 -->|Serves| n100
  n104 -->|Serves| n97
  n104 -->|Serves| n98
  n104 -->|Serves| n99
  n104 -->|Serves| n100
  n104 -->|Serves| n101
  n105 -->|Serves| n97
  n105 -->|Serves| n98
  n105 -->|Serves| n99
  n105 -->|Serves| n100
  n105 -->|Serves| n101
  n106 -->|Serves| n97
  n106 -->|Serves| n98
  n106 -->|Serves| n99
  n106 -->|Serves| n100
  n106 -->|Serves| n101
  n107 -->|Serves| n97
  n107 -->|Serves| n98
  n107 -->|Serves| n99
  n107 -->|Serves| n100
  n107 -->|Serves| n101
  n108 -->|Serves| n97
  n108 -->|Serves| n98
  n108 -->|Serves| n99
  n108 -->|Serves| n100
  n108 -->|Serves| n101
  n109 -->|Serves| n97
  n109 -->|Serves| n98
  n109 -->|Serves| n99
  n109 -->|Serves| n100
  n109 -->|Serves| n101
  n110 -->|Serves| n97
  n110 -->|Serves| n98
  n110 -->|Serves| n99
  n110 -->|Serves| n100
  n110 -->|Serves| n101
  n111 -->|Serves| n97
  n111 -->|Serves| n98
  n111 -->|Serves| n99
  n111 -->|Serves| n100
  n111 -->|Serves| n101
  n111 -->|Serves| n102
  n112 -->|Serves| n97
  n112 -->|Serves| n98
  n112 -->|Serves| n99
  n112 -->|Serves| n100
  n112 -->|Serves| n101
  n112 -->|Serves| n102
  n113 -->|Serves| n97
  n113 -->|Serves| n98
  n113 -->|Serves| n99
  n113 -->|Serves| n100
  n113 -->|Serves| n101
  n113 -->|Serves| n102
  n114 -->|Serves| n97
  n114 -->|Serves| n98
  n114 -->|Serves| n99
  n114 -->|Serves| n100
  n114 -->|Serves| n101
  n114 -->|Serves| n102
  n115 -->|Serves| n97
  n115 -->|Serves| n98
  n115 -->|Serves| n99
  n115 -->|Serves| n100
  n115 -->|Serves| n101
  n115 -->|Serves| n102
  n116 -->|Serves| n97
  n116 -->|Serves| n98
  n116 -->|Serves| n99
  n116 -->|Serves| n100
  n117 -->|Serves| n97
  n117 -->|Serves| n98
  n117 -->|Serves| n99
  n117 -->|Serves| n100
  n117 -->|Serves| n101
  n117 -->|Serves| n102
  n118 -->|Serves| n97
  n118 -->|Serves| n98
  n118 -->|Serves| n99
  n118 -->|Serves| n100
  n118 -->|Serves| n101
  n118 -->|Serves| n102
  n119 -->|Serves| n96
  n119 -->|Serves| n97
  n119 -->|Serves| n98
  n119 -->|Serves| n99
  n119 -->|Serves| n100
  n119 -->|Serves| n101
  n119 -->|Serves| n102
  n120 -->|Serves| n96
  n120 -->|Serves| n97
  n120 -->|Serves| n98
  n120 -->|Serves| n99
  n120 -->|Serves| n100
  n120 -->|Serves| n101
  n120 -->|Serves| n102
  n121 -->|Serves| n96
  n121 -->|Serves| n97
  n121 -->|Serves| n98
  n121 -->|Serves| n99
  n121 -->|Serves| n100
  n121 -->|Serves| n101
  n121 -->|Serves| n102
  n122 -->|Serves| n96
  n122 -->|Serves| n97
  n122 -->|Serves| n98
  n122 -->|Serves| n99
  n122 -->|Serves| n100
  n122 -->|Serves| n101
  n122 -->|Serves| n102
  n123 -->|Serves| n96
  n123 -->|Serves| n97
  n123 -->|Serves| n98
  n123 -->|Serves| n99
  n123 -->|Serves| n100
  n123 -->|Serves| n101
  n123 -->|Serves| n102
  n124 -->|Serves| n96
  n124 -->|Serves| n97
  n124 -->|Serves| n98
  n124 -->|Serves| n99
  n124 -->|Serves| n100
  n124 -->|Serves| n101
  n124 -->|Serves| n102
  n125 -->|Serves| n96
  n125 -->|Serves| n97
  n125 -->|Serves| n98
  n125 -->|Serves| n99
  n125 -->|Serves| n100
  n125 -->|Serves| n101
  n125 -->|Serves| n102
  n126 -->|Serves| n96
  n126 -->|Serves| n97
  n126 -->|Serves| n98
  n126 -->|Serves| n99
  n126 -->|Serves| n100
  n126 -->|Serves| n101
  n126 -->|Serves| n102
  n127 -->|Serves| n96
  n127 -->|Serves| n97
  n127 -->|Serves| n98
  n127 -->|Serves| n99
  n127 -->|Serves| n100
  n127 -->|Serves| n101
  n127 -->|Serves| n102
  n128 -->|Serves| n96
  n128 -->|Serves| n97
  n128 -->|Serves| n98
  n128 -->|Serves| n99
  n128 -->|Serves| n100
  n128 -->|Serves| n101
  n128 -->|Serves| n102
  n129 -->|Serves| n96
  n129 -->|Serves| n97
  n129 -->|Serves| n98
  n129 -->|Serves| n99
  n129 -->|Serves| n100
  n129 -->|Serves| n101
  n129 -->|Serves| n102
  n130 -->|Serves| n96
  n130 -->|Serves| n97
  n130 -->|Serves| n98
  n130 -->|Serves| n99
  n130 -->|Serves| n100
  n130 -->|Serves| n101
  n130 -->|Serves| n102
  n131 -->|Serves| n97
  n131 -->|Serves| n98
  n131 -->|Serves| n99
  n131 -->|Serves| n100
  n132 -->|Serves| n96
  n132 -->|Serves| n97
  n132 -->|Serves| n98
  n132 -->|Serves| n99
  n132 -->|Serves| n100
  n132 -->|Serves| n101
  n132 -->|Serves| n102
  n133 -->|Serves| n96
  n133 -->|Serves| n97
  n133 -->|Serves| n98
  n133 -->|Serves| n99
  n133 -->|Serves| n100
  n133 -->|Serves| n101
  n133 -->|Serves| n102
  n134 -->|Serves| n96
  n134 -->|Serves| n97
  n134 -->|Serves| n98
  n134 -->|Serves| n99
  n134 -->|Serves| n100
  n134 -->|Serves| n101
  n134 -->|Serves| n102
  n135 -->|Serves| n96
  n135 -->|Serves| n97
  n135 -->|Serves| n98
  n135 -->|Serves| n99
  n135 -->|Serves| n100
  n135 -->|Serves| n101
  n135 -->|Serves| n102
  n136 -->|Serves| n96
  n136 -->|Serves| n97
  n136 -->|Serves| n98
  n136 -->|Serves| n99
  n136 -->|Serves| n100
  n136 -->|Serves| n101
  n136 -->|Serves| n102
  n137 -->|Serves| n95
  n137 -->|Serves| n96
  n137 -->|Serves| n97
  n137 -->|Serves| n98
  n137 -->|Serves| n99
  n137 -->|Serves| n100
  n137 -->|Serves| n101
  n137 -->|Serves| n102
  n138 -->|Serves| n95
  n138 -->|Serves| n96
  n138 -->|Serves| n97
  n138 -->|Serves| n98
  n138 -->|Serves| n99
  n138 -->|Serves| n100
  n138 -->|Serves| n101
  n138 -->|Serves| n102
  n139 -->|Serves| n95
  n139 -->|Serves| n96
  n139 -->|Serves| n97
  n139 -->|Serves| n98
  n139 -->|Serves| n99
  n139 -->|Serves| n100
  n139 -->|Serves| n101
  n139 -->|Serves| n102
  n140 -->|Serves| n95
  n140 -->|Serves| n96
  n140 -->|Serves| n97
  n140 -->|Serves| n98
  n140 -->|Serves| n99
  n140 -->|Serves| n100
  n140 -->|Serves| n101
  n140 -->|Serves| n102
  n141 -->|Serves| n95
  n141 -->|Serves| n96
  n141 -->|Serves| n97
  n141 -->|Serves| n98
  n141 -->|Serves| n99
  n141 -->|Serves| n100
  n141 -->|Serves| n101
  n141 -->|Serves| n102
  n142 -->|Serves| n95
  n142 -->|Serves| n96
  n142 -->|Serves| n97
  n142 -->|Serves| n98
  n142 -->|Serves| n99
  n142 -->|Serves| n100
  n142 -->|Serves| n101
  n142 -->|Serves| n102
  n143 -->|Serves| n97
  n143 -->|Serves| n98
  n143 -->|Serves| n99
  n143 -->|Serves| n100
  n144 -->|Serves| n97
  n144 -->|Serves| n98
  n144 -->|Serves| n99
  n144 -->|Serves| n100
  n145 -->|Serves| n97
  n145 -->|Serves| n98
  n145 -->|Serves| n99
  n145 -->|Serves| n100
  n146 -->|Serves| n97
  n146 -->|Serves| n98
  n146 -->|Serves| n99
  n146 -->|Serves| n100
  n147 -->|Serves| n97
  n147 -->|Serves| n98
  n147 -->|Serves| n99
  n147 -->|Serves| n100
  n147 -->|Serves| n101
  n148 -->|Serves| n97
  n148 -->|Serves| n98
  n148 -->|Serves| n99
  n148 -->|Serves| n100
  n148 -->|Serves| n101
  n150 -->|Implements| n149
  n150 -->|Depends on| n160
  n150 -->|Depends on| n165
  n150 -->|Depends on| n168
  n150 -->|Depends on| n240
  n150 -->|Depends on| n242
  n150 -->|Depends on| n238
  n151 -->|Implements| n149
  n151 -->|Depends on| n160
  n151 -->|Depends on| n165
  n151 -->|Depends on| n164
  n151 -->|Depends on| n240
  n151 -->|Depends on| n242
  n151 -->|Depends on| n238
  n151 -->|Depends on| n6
  n153 -->|Serves| n99
  n153 -->|Implements| n152
  n153 -->|Implements| n154
  n155 -->|Serves| n99
  n155 -->|Depends on| n156
  n156 -->|Serves| n99
  n158 -->|Implements| n152
  n158 -->|Depends on| n159
  n158 -->|Depends on| n240
  n158 -->|Depends on| n242
  n158 -->|Depends on| n238
  n158 -->|Depends on| n6
  n158 -->|Depends on| n258
  n159 -->|Serves| n97
  n160 -->|Serves| n97
  n161 -->|Implements| n169
  n161 -->|Depends on| n165
  n161 -->|Depends on| n164
  n161 -->|Depends on| n240
  n161 -->|Depends on| n242
  n161 -->|Depends on| n238
  n161 -->|Depends on| n6
  n161 -->|Depends on| n7
  n161 -->|Depends on| n149
  n162 -->|Implements| n172
  n162 -->|Depends on| n165
  n162 -->|Depends on| n240
  n162 -->|Depends on| n242
  n162 -->|Depends on| n238
  n162 -->|Depends on| n168
  n162 -->|Depends on| n6
  n162 -->|Depends on| n7
  n163 -->|Implements| n178
  n163 -->|Depends on| n166
  n163 -->|Depends on| n157
  n163 -->|Depends on| n240
  n163 -->|Depends on| n242
  n163 -->|Depends on| n238
  n163 -->|Depends on| n241
  n163 -->|Depends on| n6
  n164 -->|Serves| n97
  n165 -->|Serves| n97
  n166 -->|Serves| n97
  n167 -->|Serves| n99
  n168 -->|Serves| n97
  n170 -->|Serves| n99
  n170 -->|Implements| n169
  n170 -->|Implements| n171
  n170 -->|Depends on| n165
  n170 -->|Depends on| n164
  n170 -->|Depends on| n6
  n173 -->|Serves| n99
  n173 -->|Depends on| n176
  n174 -->|Serves| n99
  n174 -->|Implements| n172
  n174 -->|Implements| n175
  n176 -->|Serves| n99
  n177 -->|Serves| n99
  n177 -->|Applied by| n168
  n177 -->|Applied by| n176
  n177 -->|Applied by| n173
  n177 -->|Applied by| n156
  n177 -->|Applied by| n155
  n177 -->|Applied by| n167
  n177 -->|Applied by| n172
  n177 -->|Applied by| n162
  n177 -->|Applied by| n175
  n177 -->|Applied by| n174
  n179 -->|Serves| n99
  n179 -->|Applied by| n157
  n179 -->|Applied by| n178
  n179 -->|Applied by| n163
  n179 -->|Applied by| n181
  n179 -->|Applied by| n180
  n180 -->|Serves| n99
  n180 -->|Implements| n178
  n180 -->|Implements| n181
  n182 -->|Serves| n99
  n182 -->|Implements| n196
  n182 -->|Depends on| n192
  n184 -->|Serves| n99
  n184 -->|Implements| n186
  n184 -->|Implements| n185
  n187 -->|Implements| n196
  n188 -->|Implements| n197
  n189 -->|Implements| n183
  n190 -->|Serves| n99
  n190 -->|Applied by| n196
  n190 -->|Applied by| n197
  n190 -->|Applied by| n183
  n190 -->|Applied by| n186
  n190 -->|Applied by| n187
  n190 -->|Applied by| n188
  n190 -->|Applied by| n189
  n190 -->|Applied by| n195
  n190 -->|Applied by| n182
  n190 -->|Applied by| n193
  n190 -->|Applied by| n184
  n191 -->|Written in| n264
  n193 -->|Serves| n99
  n193 -->|Implements| n183
  n193 -->|Implements| n194
  n193 -->|Depends on| n242
  n193 -->|Depends on| n321
  n193 -->|Depends on| n6
  n193 -->|Depends on| n191
  n195 -->|Implements| n186
  n198 -->|Verifies| n85
  n198 -->|Verifies| n94
  n198 -->|Verifies| n75
  n198 -->|Verifies| n84
  n198 -->|In| n222
  n198 -->|Depends on| n87
  n198 -->|Depends on| n91
  n198 -->|Depends on| n90
  n198 -->|Depends on| n88
  n198 -->|Depends on| n89
  n198 -->|Depends on| n74
  n198 -->|Depends on| n93
  n198 -->|Depends on| n217
  n198 -->|Depends on| n4
  n198 -->|Depends on| n215
  n199 -->|Verifies| n11
  n199 -->|In| n222
  n199 -->|Depends on| n11
  n199 -->|Depends on| n217
  n199 -->|Depends on| n4
  n199 -->|Depends on| n215
  n200 -->|Verifies| n174
  n200 -->|Verifies| n155
  n200 -->|In| n222
  n200 -->|Depends on| n172
  n200 -->|Depends on| n155
  n200 -->|Depends on| n217
  n200 -->|Depends on| n215
  n200 -->|Depends on| n4
  n201 -->|Chooses| n261
  n201 -->|In| n222
  n201 -->|Follows| n71
  n201 -->|Serves| n99
  n202 -->|Serves| n99
  n202 -->|Applied by| n203
  n202 -->|Applied by| n224
  n202 -->|Applied by| n221
  n202 -->|Applied by| n204
  n202 -->|Applied by| n210
  n202 -->|Applied by| n201
  n203 -->|Chooses| n85
  n203 -->|Chooses| n94
  n203 -->|Chooses| n75
  n203 -->|Chooses| n84
  n203 -->|Chooses| n269
  n203 -->|Chooses| n262
  n203 -->|Chooses| n174
  n203 -->|Chooses| n153
  n203 -->|Chooses| n170
  n203 -->|Chooses| n287
  n203 -->|Chooses| n182
  n203 -->|Chooses| n193
  n203 -->|Chooses| n184
  n203 -->|Chooses| n180
  n203 -->|Chooses| n30
  n203 -->|In| n222
  n203 -->|Follows| n73
  n203 -->|Serves| n99
  n204 -->|In| n222
  n204 -->|Follows| n73
  n204 -->|Serves| n99
  n205 -->|Verifies| n38
  n205 -->|In| n222
  n205 -->|Depends on| n33
  n205 -->|Depends on| n48
  n205 -->|Depends on| n47
  n205 -->|Depends on| n50
  n205 -->|Depends on| n4
  n205 -->|Depends on| n217
  n205 -->|Depends on| n215
  n206 -->|Verifies| n266
  n206 -->|Verifies| n265
  n206 -->|Verifies| n261
  n206 -->|In| n222
  n206 -->|Depends on| n266
  n206 -->|Depends on| n265
  n206 -->|Depends on| n216
  n206 -->|Depends on| n257
  n206 -->|Depends on| n274
  n206 -->|Depends on| n290
  n206 -->|Depends on| n238
  n206 -->|Depends on| n273
  n206 -->|Depends on| n215
  n207 -->|Verifies| n18
  n207 -->|Verifies| n19
  n207 -->|Verifies| n153
  n207 -->|Verifies| n170
  n207 -->|Verifies| n220
  n207 -->|In| n222
  n207 -->|Depends on| n19
  n207 -->|Depends on| n18
  n207 -->|Depends on| n154
  n207 -->|Depends on| n171
  n207 -->|Depends on| n217
  n207 -->|Depends on| n16
  n207 -->|Depends on| n215
  n207 -->|Depends on| n4
  n207 -->|Depends on| n238
  n208 -->|Verifies| n20
  n208 -->|Verifies| n287
  n208 -->|Verifies| n219
  n208 -->|In| n222
  n208 -->|Depends on| n20
  n208 -->|Depends on| n268
  n208 -->|Depends on| n288
  n208 -->|Depends on| n217
  n208 -->|Depends on| n16
  n208 -->|Depends on| n215
  n208 -->|Depends on| n4
  n208 -->|Depends on| n5
  n208 -->|Depends on| n238
  n209 -->|Verifies| n19
  n209 -->|Verifies| n153
  n209 -->|Verifies| n170
  n209 -->|Verifies| n220
  n209 -->|In| n222
  n209 -->|Depends on| n19
  n209 -->|Depends on| n154
  n209 -->|Depends on| n171
  n209 -->|Depends on| n217
  n209 -->|Depends on| n16
  n209 -->|Depends on| n215
  n209 -->|Depends on| n4
  n209 -->|Depends on| n238
  n210 -->|Chooses| n38
  n210 -->|In| n222
  n210 -->|Follows| n68
  n210 -->|Serves| n99
  n211 -->|Verifies| n174
  n211 -->|Verifies| n173
  n211 -->|In| n222
  n211 -->|Depends on| n172
  n211 -->|Depends on| n175
  n211 -->|Depends on| n173
  n211 -->|Depends on| n217
  n211 -->|Depends on| n215
  n211 -->|Depends on| n4
  n212 -->|Verifies| n182
  n212 -->|Verifies| n193
  n212 -->|Verifies| n184
  n212 -->|Verifies| n188
  n212 -->|In| n222
  n212 -->|Depends on| n196
  n212 -->|Depends on| n192
  n212 -->|Depends on| n183
  n212 -->|Depends on| n194
  n212 -->|Depends on| n197
  n212 -->|Depends on| n186
  n212 -->|Depends on| n185
  n212 -->|Depends on| n242
  n212 -->|Depends on| n6
  n212 -->|Depends on| n217
  n212 -->|Depends on| n215
  n213 -->|Verifies| n13
  n213 -->|Verifies| n180
  n213 -->|Verifies| n30
  n213 -->|Verifies| n214
  n213 -->|In| n222
  n213 -->|Depends on| n13
  n213 -->|Depends on| n181
  n213 -->|Depends on| n32
  n213 -->|Depends on| n217
  n213 -->|Depends on| n16
  n213 -->|Depends on| n215
  n213 -->|Depends on| n4
  n213 -->|Depends on| n6
  n213 -->|Depends on| n238
  n213 -->|Depends on| n247
  n214 -->|Serves| n99
  n214 -->|Implements| n14
  n214 -->|Depends on| n217
  n215 -->|Written in| n218
  n219 -->|Serves| n99
  n219 -->|Implements| n21
  n219 -->|Depends on| n217
  n220 -->|Serves| n99
  n220 -->|Implements| n22
  n220 -->|Depends on| n217
  n221 -->|Chooses| n220
  n221 -->|Chooses| n219
  n221 -->|Chooses| n214
  n221 -->|In| n222
  n221 -->|Follows| n73
  n221 -->|Serves| n99
  n223 -->|Verifies| n269
  n223 -->|Verifies| n262
  n223 -->|In| n222
  n223 -->|Depends on| n268
  n223 -->|Depends on| n270
  n223 -->|Depends on| n271
  n223 -->|Depends on| n263
  n223 -->|Depends on| n217
  n223 -->|Depends on| n215
  n224 -->|Chooses| n188
  n224 -->|In| n222
  n224 -->|Follows| n68
  n224 -->|Serves| n99
  n225 -->|Serves| n102
  n226 -->|Serves| n102
  n227 -->|Serves| n102
  n228 -->|Serves| n102
  n229 -->|Ships| n236
  n229 -->|Follows the policy| n237
  n230 -->|Serves| n102
  n232 -->|Runs elsewhere| n229
  n232 -->|Its writer's settings| n231
  n233 -->|Serves| n102
  n234 -->|Serves| n102
  n235 -->|Ships| n232
  n237 -->|Its obligations| n228
  n237 -->|Its obligations| n233
  n237 -->|Its obligations| n227
  n237 -->|Its obligations| n234
  n237 -->|Its obligations| n230
  n237 -->|Its obligations| n225
  n237 -->|Its obligations| n226
  n238 -->|Serves| n97
  n239 -->|Serves| n97
  n240 -->|Serves| n97
  n241 -->|Serves| n97
  n242 -->|Serves| n97
  n243 -->|Serves| n97
  n244 -->|Serves| n97
  n245 -->|Serves| n97
  n246 -->|Serves| n97
  n247 -->|Serves| n97
  n249 -->|Serves| n99
  n250 -->|Chooses| n261
  n250 -->|Chooses| n267
  n250 -->|Chooses| n36
  n250 -->|Chooses| n275
  n250 -->|Chooses| n187
  n250 -->|Chooses| n188
  n250 -->|Chooses| n189
  n250 -->|Chooses| n195
  n250 -->|Chooses| n38
  n250 -->|In| n252
  n251 -->|Serves| n99
  n253 -->|Chooses| n78
  n253 -->|In| n248
  n254 -->|Serves| n99
  n254 -->|Applied by| n250
  n254 -->|Applied by| n253
  n255 -->|Serves| n97
  n256 -->|Serves| n97
  n258 -->|Serves| n97
  n259 -->|Serves| n97
  n261 -->|Serves| n99
  n261 -->|Implements| n260
  n261 -->|Depends on| n323
  n261 -->|Depends on| n257
  n261 -->|Depends on| n4
  n262 -->|Implements| n271
  n262 -->|Implements| n263
  n262 -->|Depends on| n4
  n265 -->|Serves| n99
  n265 -->|Depends on| n274
  n265 -->|Depends on| n290
  n265 -->|Depends on| n5
  n265 -->|Depends on| n4
  n266 -->|Serves| n99
  n266 -->|Depends on| n265
  n266 -->|Depends on| n260
  n266 -->|Depends on| n274
  n266 -->|Depends on| n290
  n266 -->|Depends on| n238
  n266 -->|Depends on| n7
  n266 -->|Depends on| n5
  n266 -->|Depends on| n273
  n267 -->|Implements| n285
  n267 -->|Depends on| n238
  n267 -->|Depends on| n266
  n269 -->|Implements| n268
  n269 -->|Implements| n270
  n269 -->|Depends on| n11
  n269 -->|Depends on| n6
  n273 -->|Written in| n264
  n274 -->|Serves| n97
  n275 -->|Implements| n268
  n275 -->|Depends on| n12
  n275 -->|Depends on| n241
  n277 -->|Implements| n285
  n277 -->|Depends on| n239
  n277 -->|Depends on| n238
  n277 -->|Depends on| n7
  n277 -->|Depends on| n266
  n278 -->|Implements| n286
  n278 -->|Depends on| n240
  n278 -->|Depends on| n242
  n278 -->|Depends on| n238
  n278 -->|Depends on| n247
  n279 -->|Serves| n99
  n281 -->|Serves| n97
  n282 -->|Implements| n271
  n282 -->|Uses| n284
  n282 -->|Depends on| n272
  n282 -->|Depends on| n281
  n282 -->|Depends on| n4
  n282 -->|Depends on| n60
  n283 -->|Implements| n276
  n283 -->|Uses| n284
  n283 -->|Depends on| n292
  n287 -->|Serves| n99
  n287 -->|Implements| n286
  n287 -->|Implements| n288
  n287 -->|Depends on| n238
  n287 -->|Depends on| n268
  n291 -->|Serves| n99
  n291 -->|Applied by| n285
  n291 -->|Applied by| n277
  n291 -->|Applied by| n267
  n291 -->|Applied by| n276
  n291 -->|Applied by| n283
  n291 -->|Applied by| n289
  n291 -->|Applied by| n268
  n291 -->|Applied by| n270
  n291 -->|Applied by| n275
  n291 -->|Applied by| n269
  n291 -->|Applied by| n271
  n291 -->|Applied by| n282
  n291 -->|Applied by| n263
  n291 -->|Applied by| n262
  n291 -->|Applied by| n280
  n292 -->|Written in| n264
  n293 -->|Defined by| n318
  n293 -->|Read in| n50
  n293 -->|Depends on| n318
  n294 -->|Defined by| n318
  n294 -->|Read in| n50
  n294 -->|Depends on| n318
  n295 -->|Defined by| n318
  n295 -->|Read in| n50
  n295 -->|Depends on| n318
  n296 -->|Defined by| n318
  n296 -->|Read in| n50
  n296 -->|Depends on| n318
  n297 -->|Defined by| n318
  n297 -->|Read in| n50
  n297 -->|Depends on| n318
  n298 -->|Defined by| n318
  n298 -->|Read in| n50
  n298 -->|Depends on| n318
  n299 -->|Defined by| n318
  n299 -->|Read in| n50
  n299 -->|Depends on| n318
  n300 -->|Defined by| n318
  n300 -->|Read in| n50
  n300 -->|Depends on| n318
  n300 -->|Depends on| n317
  n301 -->|Defined by| n318
  n301 -->|Read in| n50
  n301 -->|Depends on| n318
  n302 -->|Defined by| n318
  n302 -->|Read in| n50
  n302 -->|Depends on| n318
  n303 -->|Defined by| n318
  n303 -->|Read in| n50
  n303 -->|Depends on| n318
  n304 -->|Defined by| n318
  n304 -->|Read in| n50
  n304 -->|Depends on| n318
  n305 -->|Defined by| n318
  n305 -->|Read in| n50
  n305 -->|Depends on| n318
  n306 -->|Defined by| n318
  n306 -->|Read in| n50
  n306 -->|Depends on| n318
  n307 -->|Defined by| n318
  n307 -->|Read in| n50
  n307 -->|Depends on| n318
  n308 -->|Defined by| n318
  n308 -->|Read in| n50
  n308 -->|Depends on| n318
  n308 -->|Depends on| n317
  n309 -->|Defined by| n318
  n309 -->|Read in| n50
  n309 -->|Depends on| n318
  n310 -->|Defined by| n318
  n310 -->|Read in| n50
  n310 -->|Depends on| n318
  n310 -->|Depends on| n4
  n311 -->|Defined by| n318
  n311 -->|Read in| n50
  n311 -->|Depends on| n318
  n312 -->|Defined by| n318
  n312 -->|Read in| n50
  n312 -->|Depends on| n318
  n313 -->|Defined by| n318
  n313 -->|Read in| n50
  n313 -->|Depends on| n318
  n314 -->|Defined by| n318
  n314 -->|Read in| n50
  n314 -->|Depends on| n318
  n315 -->|Defined by| n318
  n315 -->|Read in| n50
  n315 -->|Depends on| n318
  n315 -->|Depends on| n317
  n316 -->|Defined by| n318
  n316 -->|Read in| n50
  n316 -->|Depends on| n318
  n317 -->|Defined by| n318
  n317 -->|Read in| n50
  n317 -->|Depends on| n318
  n319 -->|Defined by| n318
  n319 -->|Read in| n50
  n319 -->|Depends on| n318
  n320 -->|Serves| n97
  n321 -->|Serves| n97
  n322 -->|Serves| n97
  n323 -->|Serves| n97
  n324 -->|Serves| n97
  n325 -->|Serves| n97
  n326 -->|Serves| n97
  n327 -->|Serves| n97
  n328 -->|Serves| n97
  n329 -->|Serves| n97
  n39 -.->|Refines| n6
  n318 -.->|Refines| n258
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
