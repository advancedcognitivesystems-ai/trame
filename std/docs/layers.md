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
    n142["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n143["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n144["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n145["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n146["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n147["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph repository["Standard library · Repositories on GitHub"]
    n148["The automatic merge<br/><small>Port</small>"]:::neutral
    n149["The automatic merge, by GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n150["The automatic merge, in a session of Claude Code<br/><small>Implementation</small>"]:::neutral
    n151["The branches<br/><small>Port</small>"]:::neutral
    n152["Branches kept in memory<br/><small>Function</small>"]:::held
    n153["The branches a scenario keeps<br/><small>Port</small>"]:::neutral
    n154["An environment compared with its settings<br/><small>Function</small>"]:::held
    n155["The parts of an environment<br/><small>Vocabulary</small>"]:::neutral
    n156["The artefact that keeps a shipment's evidence<br/><small>Decision</small>"]:::neutral
    n157["Git's branches<br/><small>Implementation</small>"]:::neutral
    n158["Git's command line<br/><small>Standard</small>"]:::neutral
    n159["GitHub's ways of asking a merge once it holds<br/><small>Standard</small>"]:::neutral
    n160["GitHub's pull requests, by its command line<br/><small>Implementation</small>"]:::neutral
    n161["GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n162["GitHub's command line, for runs<br/><small>Implementation</small>"]:::neutral
    n163["GitHub's API for pull requests<br/><small>Standard</small>"]:::neutral
    n164["GitHub's API for a repository<br/><small>Standard</small>"]:::neutral
    n165["GitHub's runs and attestations<br/><small>Standard</small>"]:::neutral
    n166["Where an identity is kept<br/><small>Vocabulary</small>"]:::neutral
    n167["How GitHub merges a pull request<br/><small>Vocabulary</small>"]:::neutral
    n168["Pull requests<br/><small>Port</small>"]:::neutral
    n169["Pull requests kept in memory<br/><small>Function</small>"]:::held
    n170["The pull requests a scenario keeps<br/><small>Port</small>"]:::neutral
    n171["A repository on GitHub<br/><small>Port</small>"]:::neutral
    n172["A repository compared with its settings<br/><small>Function</small>"]:::held
    n173["A repository kept in memory<br/><small>Function</small>"]:::held
    n174["The repositories a scenario keeps<br/><small>Port</small>"]:::neutral
    n175["The parts of a repository's settings<br/><small>Vocabulary</small>"]:::neutral
    n176["A repository is set by its project's graph<br/><small>Architecture decision</small>"]:::held
    n177["The runs of a repository<br/><small>Port</small>"]:::neutral
    n178["What a run kept comes back by a pull request<br/><small>Architecture decision</small>"]:::held
    n179["Runs kept in memory<br/><small>Function</small>"]:::held
    n180["The runs a scenario keeps<br/><small>Port</small>"]:::neutral
  end
  subgraph running["Standard library · Running"]
    n181["A clock stopped<br/><small>Function</small>"]:::held
    n182["Serving HTTP<br/><small>Port</small>"]:::neutral
    n183["Lines kept<br/><small>Function</small>"]:::held
    n184["The lines printed<br/><small>Port</small>"]:::neutral
    n185["Printing as it goes<br/><small>Port</small>"]:::neutral
    n186["The machine's clock<br/><small>Implementation</small>"]:::neutral
    n187["The machine's timers<br/><small>Implementation</small>"]:::held
    n188["A server of Node.js<br/><small>Implementation</small>"]:::neutral
    n189["A command that keeps running asks the machine through ports<br/><small>Architecture decision</small>"]:::held
    n190["What a realization of this module says<br/><small>Message catalog</small>"]:::neutral
    n191["The instant of the scenarios<br/><small>Decision</small>"]:::neutral
    n192["A server in memory<br/><small>Function</small>"]:::held
    n193["The server asked<br/><small>Port</small>"]:::neutral
    n194["The standard output<br/><small>Implementation</small>"]:::neutral
    n195["The clock<br/><small>Port</small>"]:::neutral
    n196["Timers<br/><small>Port</small>"]:::neutral
  end
  subgraph scenarios["Standard library · Scenarios"]
    n197["The device, in memory<br/><small>Scenario</small>"]:::held
    n198["Seeded draws keep their promise<br/><small>Scenario</small>"]:::held
    n199["An environment kept in memory<br/><small>Scenario</small>"]:::held
    n200["The formats of the scenarios<br/><small>Technical choice</small>"]:::held
    n201["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n202["In memory<br/><small>Technical choice</small>"]:::held
    n203["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n204["The languages read by the engine<br/><small>Scenario</small>"]:::held
    n205["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
    n206["A pull request merged once it holds<br/><small>Scenario</small>"]:::held
    n207["A version carried across the projects<br/><small>Scenario</small>"]:::held
    n208["A pull request opened<br/><small>Scenario</small>"]:::held
    n209["Read by the engine that builds<br/><small>Technical choice</small>"]:::held
    n210["A repository kept in memory<br/><small>Scenario</small>"]:::held
    n211["Running, in memory<br/><small>Scenario</small>"]:::held
    n212["A run brought back only when GitHub attests it<br/><small>Scenario</small>"]:::held
    n213["Where the scenarios' runs are brought back from<br/><small>Function</small>"]:::held
    n214["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n215["A command's line, in the scenarios<br/><small>Decision</small>"]:::neutral
    n216["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n217["The language of the library's scenarios<br/><small>Decision</small>"]:::neutral
    n218["How the scenarios' versions are carried<br/><small>Function</small>"]:::held
    n219["How the scenarios' pull requests are opened<br/><small>Function</small>"]:::held
    n220["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n221["Test<br/><small>Environment</small>"]:::neutral
    n222["The tooling, in memory<br/><small>Scenario</small>"]:::held
    n223["Waiting on the machine<br/><small>Technical choice</small>"]:::held
  end
  subgraph sdlc["Standard library · SDLC"]
    n224["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n225["Its data reviewed<br/><small>Obligation</small>"]:::neutral
    n226["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n227["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n228["The next version<br/><small>Shipment</small>"]:::unknown
    n229["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n230["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n231["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n232["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n233["Its rules held<br/><small>Obligation</small>"]:::neutral
    n234["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n235["The standard library<br/><small>Artefact</small>"]:::unknown
    n236["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph system["Standard library · System"]
    n237["Exit status<br/><small>Standard</small>"]:::neutral
    n238["Node.js process arguments<br/><small>Standard</small>"]:::neutral
    n239["Node.js command line and child processes<br/><small>Standard</small>"]:::neutral
    n240["Node.js character encodings<br/><small>Standard</small>"]:::neutral
    n241["Node.js events<br/><small>Standard</small>"]:::neutral
    n242["Node.js module specifiers<br/><small>Standard</small>"]:::neutral
    n243["Node.js process and console<br/><small>Standard</small>"]:::neutral
    n244["npm's command line<br/><small>Standard</small>"]:::neutral
    n245["npm's manifest<br/><small>Standard</small>"]:::neutral
    n246["POSIX signals and errors<br/><small>Standard</small>"]:::neutral
  end
  subgraph taken["Standard library · What it takes"]
    n247["Browser<br/><small>Environment</small>"]:::neutral
    n248["commands<br/><small>Package</small>"]:::neutral
    n249["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n250["documents<br/><small>Package</small>"]:::neutral
    n251["Local<br/><small>Environment</small>"]:::neutral
    n252["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n253["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph text["Standard library · Text"]
    n254["Positions in a file<br/><small>Standard</small>"]:::neutral
    n255["Characters that do not show<br/><small>Standard</small>"]:::neutral
    n256["JSON formatting<br/><small>Decision</small>"]:::neutral
    n257["Text file<br/><small>Standard</small>"]:::neutral
    n258["Unified differences<br/><small>Standard</small>"]:::neutral
  end
  subgraph tooling["Standard library · Tooling"]
    n259["Formats of an answer<br/><small>Port</small>"]:::neutral
    n260["Documents in JSON<br/><small>Function</small>"]:::held
    n261["A browser kept in memory<br/><small>Function</small>"]:::held
    n262["Browser script<br/><small>Port</small>"]:::neutral
    n263["The language the library's commands and tools speak in.<br/><small>Decision</small>"]:::neutral
    n264["A command's line, read<br/><small>Function</small>"]:::held
    n265["Commands, their lines read and their answers written<br/><small>Function</small>"]:::held
    n266["Commands run in the engine<br/><small>Implementation</small>"]:::neutral
    n267["Project files<br/><small>Port</small>"]:::neutral
    n268["Files kept in memory<br/><small>Function</small>"]:::held
    n269["Files written<br/><small>Port</small>"]:::neutral
    n270["Headless browser<br/><small>Port</small>"]:::neutral
    n271["Chromium without a screen<br/><small>Decision</small>"]:::neutral
    n272["What std's exposures say of a line<br/><small>Message catalog</small>"]:::neutral
    n273["Long options<br/><small>Standard</small>"]:::neutral
    n274["The machine's files<br/><small>Implementation</small>"]:::neutral
    n275["What the machine must also have<br/><small>Port</small>"]:::neutral
    n276["Node's command line<br/><small>Implementation</small>"]:::neutral
    n277["Programs run by Node<br/><small>Implementation</small>"]:::neutral
    n278["Where a package comes from<br/><small>Vocabulary</small>"]:::neutral
    n279["Where a package comes from<br/><small>Port</small>"]:::neutral
    n280["Playwright's API<br/><small>Standard</small>"]:::neutral
    n281["Chromium, driven by Playwright<br/><small>Implementation</small>"]:::neutral
    n282["Playwright's browser, installed<br/><small>Implementation</small>"]:::neutral
    n283["Playwright<br/><small>Package</small>"]:::held
    n284["Commands of a program<br/><small>Port</small>"]:::neutral
    n285["Programs run<br/><small>Port</small>"]:::neutral
    n286["Programs run in memory<br/><small>Function</small>"]:::held
    n287["The programs a scenario keeps: the file it says a program writes is written when that program runs.<br/><small>Port</small>"]:::neutral
    n288["What repairs a project<br/><small>Port</small>"]:::neutral
    n289["The options of every command<br/><small>Decision</small>"]:::neutral
    n290["The SDLC's tooling is realized once<br/><small>Architecture decision</small>"]:::held
    n291["What the library's tools say<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph typescript["Standard library · TypeScript"]
    n292["List on several lines<br/><small>Syntax element</small>"]:::held
    n293["Type assertion<br/><small>Syntax element</small>"]:::held
    n294["Assignment<br/><small>Syntax element</small>"]:::held
    n295["Async function of a block<br/><small>Syntax element</small>"]:::held
    n296["Waiting<br/><small>Syntax element</small>"]:::held
    n297["Call<br/><small>Syntax element</small>"]:::held
    n298["Constant<br/><small>Syntax element</small>"]:::held
    n299["Default import<br/><small>Syntax element</small>"]:::held
    n300["Documentation comment<br/><small>Syntax element</small>"]:::held
    n301["Export<br/><small>Syntax element</small>"]:::held
    n302["Condition<br/><small>Syntax element</small>"]:::held
    n303["List on one line<br/><small>Syntax element</small>"]:::held
    n304["Comment<br/><small>Syntax element</small>"]:::held
    n305["Property access<br/><small>Syntax element</small>"]:::held
    n306["Title of a module<br/><small>Syntax element</small>"]:::held
    n307["Import of names<br/><small>Syntax element</small>"]:::held
    n308["Object on several lines<br/><small>Syntax element</small>"]:::held
    n309["Object<br/><small>Syntax element</small>"]:::held
    n310["Object type<br/><small>Syntax element</small>"]:::held
    n311["Optional property access<br/><small>Syntax element</small>"]:::held
    n312["Optional property of a type<br/><small>Syntax element</small>"]:::held
    n313["Group<br/><small>Syntax element</small>"]:::held
    n314["Property<br/><small>Syntax element</small>"]:::held
    n315["Strict inequality<br/><small>Syntax element</small>"]:::held
    n316["Text<br/><small>Syntax element</small>"]:::held
    n317["The syntax of the programs written in TypeScript<br/><small>Standard</small>"]:::neutral
    n318["Union type<br/><small>Syntax element</small>"]:::held
  end
  subgraph web["Standard library · Web"]
    n319["CSSOM View<br/><small>Standard</small>"]:::neutral
    n320["HTTP<br/><small>Standard</small>"]:::neutral
    n321["Media Queries Level 5<br/><small>Standard</small>"]:::neutral
    n322["Media types<br/><small>Standard</small>"]:::neutral
    n323["Screen Wake Lock API<br/><small>Standard</small>"]:::neutral
    n324["Server-sent events<br/><small>Standard</small>"]:::neutral
    n325["UI events<br/><small>Standard</small>"]:::neutral
    n326["URI<br/><small>Standard</small>"]:::neutral
    n327["Web Audio API<br/><small>Standard</small>"]:::neutral
    n328["Web Speech API<br/><small>Standard</small>"]:::neutral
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
  n13 -->|Depends on| n177
  n13 -->|Depends on| n35
  n13 -->|Depends on| n16
  n13 -->|Depends on| n237
  n13 -->|Depends on| n4
  n13 -->|Depends on| n6
  n15 -->|Serves| n96
  n15 -->|Applied by| n17
  n15 -->|Applied by| n19
  n15 -->|Applied by| n18
  n15 -->|Applied by| n20
  n15 -->|Applied by| n70
  n16 -->|Written in| n263
  n17 -->|Depends on| n284
  n18 -->|Serves| n96
  n18 -->|Part of| n17
  n18 -->|For| n2
  n18 -->|Depends on| n22
  n18 -->|Depends on| n151
  n18 -->|Depends on| n168
  n18 -->|Depends on| n16
  n18 -->|Depends on| n237
  n18 -->|Depends on| n4
  n18 -->|Depends on| n246
  n18 -->|Depends on| n6
  n18 -->|Depends on| n7
  n19 -->|Serves| n96
  n19 -->|Part of| n17
  n19 -->|For| n2
  n19 -->|Depends on| n22
  n19 -->|Depends on| n151
  n19 -->|Depends on| n168
  n19 -->|Depends on| n16
  n19 -->|Depends on| n237
  n19 -->|Depends on| n4
  n19 -->|Depends on| n246
  n19 -->|Depends on| n6
  n20 -->|Serves| n96
  n20 -->|Part of| n17
  n20 -->|For| n2
  n20 -->|Depends on| n21
  n20 -->|Depends on| n267
  n20 -->|Depends on| n285
  n20 -->|Depends on| n16
  n20 -->|Depends on| n237
  n20 -->|Depends on| n5
  n20 -->|Depends on| n246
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
  n29 -->|Written in| n263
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
  n78 -->|Depends on| n325
  n79 -->|Implements| n87
  n80 -->|Implements| n91
  n80 -->|Depends on| n56
  n80 -->|Depends on| n328
  n81 -->|Implements| n88
  n81 -->|Depends on| n323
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
  n142 -->|Serves| n97
  n142 -->|Serves| n98
  n142 -->|Serves| n99
  n142 -->|Serves| n100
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
  n146 -->|Serves| n101
  n147 -->|Serves| n97
  n147 -->|Serves| n98
  n147 -->|Serves| n99
  n147 -->|Serves| n100
  n147 -->|Serves| n101
  n149 -->|Implements| n148
  n149 -->|Depends on| n159
  n149 -->|Depends on| n164
  n149 -->|Depends on| n167
  n149 -->|Depends on| n239
  n149 -->|Depends on| n241
  n149 -->|Depends on| n237
  n150 -->|Implements| n148
  n150 -->|Depends on| n159
  n150 -->|Depends on| n164
  n150 -->|Depends on| n163
  n150 -->|Depends on| n239
  n150 -->|Depends on| n241
  n150 -->|Depends on| n237
  n150 -->|Depends on| n6
  n152 -->|Serves| n99
  n152 -->|Implements| n151
  n152 -->|Implements| n153
  n154 -->|Serves| n99
  n154 -->|Depends on| n155
  n155 -->|Serves| n99
  n157 -->|Implements| n151
  n157 -->|Depends on| n158
  n157 -->|Depends on| n239
  n157 -->|Depends on| n241
  n157 -->|Depends on| n237
  n157 -->|Depends on| n6
  n157 -->|Depends on| n257
  n158 -->|Serves| n97
  n159 -->|Serves| n97
  n160 -->|Implements| n168
  n160 -->|Depends on| n164
  n160 -->|Depends on| n163
  n160 -->|Depends on| n239
  n160 -->|Depends on| n241
  n160 -->|Depends on| n237
  n160 -->|Depends on| n6
  n160 -->|Depends on| n7
  n160 -->|Depends on| n148
  n161 -->|Implements| n171
  n161 -->|Depends on| n164
  n161 -->|Depends on| n239
  n161 -->|Depends on| n241
  n161 -->|Depends on| n237
  n161 -->|Depends on| n167
  n161 -->|Depends on| n6
  n161 -->|Depends on| n7
  n162 -->|Implements| n177
  n162 -->|Depends on| n165
  n162 -->|Depends on| n156
  n162 -->|Depends on| n239
  n162 -->|Depends on| n241
  n162 -->|Depends on| n237
  n162 -->|Depends on| n240
  n162 -->|Depends on| n6
  n163 -->|Serves| n97
  n164 -->|Serves| n97
  n165 -->|Serves| n97
  n166 -->|Serves| n99
  n167 -->|Serves| n97
  n169 -->|Serves| n99
  n169 -->|Implements| n168
  n169 -->|Implements| n170
  n169 -->|Depends on| n164
  n169 -->|Depends on| n163
  n169 -->|Depends on| n6
  n172 -->|Serves| n99
  n172 -->|Depends on| n175
  n173 -->|Serves| n99
  n173 -->|Implements| n171
  n173 -->|Implements| n174
  n175 -->|Serves| n99
  n176 -->|Serves| n99
  n176 -->|Applied by| n167
  n176 -->|Applied by| n175
  n176 -->|Applied by| n172
  n176 -->|Applied by| n155
  n176 -->|Applied by| n154
  n176 -->|Applied by| n166
  n176 -->|Applied by| n171
  n176 -->|Applied by| n161
  n176 -->|Applied by| n174
  n176 -->|Applied by| n173
  n178 -->|Serves| n99
  n178 -->|Applied by| n156
  n178 -->|Applied by| n177
  n178 -->|Applied by| n162
  n178 -->|Applied by| n180
  n178 -->|Applied by| n179
  n179 -->|Serves| n99
  n179 -->|Implements| n177
  n179 -->|Implements| n180
  n181 -->|Serves| n99
  n181 -->|Implements| n195
  n181 -->|Depends on| n191
  n183 -->|Serves| n99
  n183 -->|Implements| n185
  n183 -->|Implements| n184
  n186 -->|Implements| n195
  n187 -->|Implements| n196
  n188 -->|Implements| n182
  n189 -->|Serves| n99
  n189 -->|Applied by| n195
  n189 -->|Applied by| n196
  n189 -->|Applied by| n182
  n189 -->|Applied by| n185
  n189 -->|Applied by| n186
  n189 -->|Applied by| n187
  n189 -->|Applied by| n188
  n189 -->|Applied by| n194
  n189 -->|Applied by| n181
  n189 -->|Applied by| n192
  n189 -->|Applied by| n183
  n190 -->|Written in| n263
  n192 -->|Serves| n99
  n192 -->|Implements| n182
  n192 -->|Implements| n193
  n192 -->|Depends on| n241
  n192 -->|Depends on| n320
  n192 -->|Depends on| n6
  n192 -->|Depends on| n190
  n194 -->|Implements| n185
  n197 -->|Verifies| n85
  n197 -->|Verifies| n94
  n197 -->|Verifies| n75
  n197 -->|Verifies| n84
  n197 -->|In| n221
  n197 -->|Depends on| n87
  n197 -->|Depends on| n91
  n197 -->|Depends on| n90
  n197 -->|Depends on| n88
  n197 -->|Depends on| n89
  n197 -->|Depends on| n74
  n197 -->|Depends on| n93
  n197 -->|Depends on| n216
  n197 -->|Depends on| n4
  n197 -->|Depends on| n214
  n198 -->|Verifies| n11
  n198 -->|In| n221
  n198 -->|Depends on| n11
  n198 -->|Depends on| n216
  n198 -->|Depends on| n4
  n198 -->|Depends on| n214
  n199 -->|Verifies| n173
  n199 -->|Verifies| n154
  n199 -->|In| n221
  n199 -->|Depends on| n171
  n199 -->|Depends on| n154
  n199 -->|Depends on| n216
  n199 -->|Depends on| n214
  n199 -->|Depends on| n4
  n200 -->|Chooses| n260
  n200 -->|In| n221
  n200 -->|Follows| n71
  n200 -->|Serves| n99
  n201 -->|Serves| n99
  n201 -->|Applied by| n202
  n201 -->|Applied by| n223
  n201 -->|Applied by| n220
  n201 -->|Applied by| n203
  n201 -->|Applied by| n209
  n201 -->|Applied by| n200
  n202 -->|Chooses| n85
  n202 -->|Chooses| n94
  n202 -->|Chooses| n75
  n202 -->|Chooses| n84
  n202 -->|Chooses| n268
  n202 -->|Chooses| n261
  n202 -->|Chooses| n173
  n202 -->|Chooses| n152
  n202 -->|Chooses| n169
  n202 -->|Chooses| n286
  n202 -->|Chooses| n181
  n202 -->|Chooses| n192
  n202 -->|Chooses| n183
  n202 -->|Chooses| n179
  n202 -->|Chooses| n30
  n202 -->|In| n221
  n202 -->|Follows| n73
  n202 -->|Serves| n99
  n203 -->|In| n221
  n203 -->|Follows| n73
  n203 -->|Serves| n99
  n204 -->|Verifies| n38
  n204 -->|In| n221
  n204 -->|Depends on| n33
  n204 -->|Depends on| n48
  n204 -->|Depends on| n47
  n204 -->|Depends on| n50
  n204 -->|Depends on| n4
  n204 -->|Depends on| n216
  n204 -->|Depends on| n214
  n205 -->|Verifies| n265
  n205 -->|Verifies| n264
  n205 -->|Verifies| n260
  n205 -->|In| n221
  n205 -->|Depends on| n265
  n205 -->|Depends on| n264
  n205 -->|Depends on| n215
  n205 -->|Depends on| n256
  n205 -->|Depends on| n273
  n205 -->|Depends on| n289
  n205 -->|Depends on| n237
  n205 -->|Depends on| n272
  n205 -->|Depends on| n214
  n206 -->|Verifies| n18
  n206 -->|Verifies| n19
  n206 -->|Verifies| n152
  n206 -->|Verifies| n169
  n206 -->|Verifies| n219
  n206 -->|In| n221
  n206 -->|Depends on| n19
  n206 -->|Depends on| n18
  n206 -->|Depends on| n153
  n206 -->|Depends on| n170
  n206 -->|Depends on| n216
  n206 -->|Depends on| n16
  n206 -->|Depends on| n214
  n206 -->|Depends on| n4
  n206 -->|Depends on| n237
  n207 -->|Verifies| n20
  n207 -->|Verifies| n286
  n207 -->|Verifies| n218
  n207 -->|In| n221
  n207 -->|Depends on| n20
  n207 -->|Depends on| n267
  n207 -->|Depends on| n287
  n207 -->|Depends on| n216
  n207 -->|Depends on| n16
  n207 -->|Depends on| n214
  n207 -->|Depends on| n4
  n207 -->|Depends on| n5
  n207 -->|Depends on| n237
  n208 -->|Verifies| n19
  n208 -->|Verifies| n152
  n208 -->|Verifies| n169
  n208 -->|Verifies| n219
  n208 -->|In| n221
  n208 -->|Depends on| n19
  n208 -->|Depends on| n153
  n208 -->|Depends on| n170
  n208 -->|Depends on| n216
  n208 -->|Depends on| n16
  n208 -->|Depends on| n214
  n208 -->|Depends on| n4
  n208 -->|Depends on| n237
  n209 -->|Chooses| n38
  n209 -->|In| n221
  n209 -->|Follows| n68
  n209 -->|Serves| n99
  n210 -->|Verifies| n173
  n210 -->|Verifies| n172
  n210 -->|In| n221
  n210 -->|Depends on| n171
  n210 -->|Depends on| n174
  n210 -->|Depends on| n172
  n210 -->|Depends on| n216
  n210 -->|Depends on| n214
  n210 -->|Depends on| n4
  n211 -->|Verifies| n181
  n211 -->|Verifies| n192
  n211 -->|Verifies| n183
  n211 -->|Verifies| n187
  n211 -->|In| n221
  n211 -->|Depends on| n195
  n211 -->|Depends on| n191
  n211 -->|Depends on| n182
  n211 -->|Depends on| n193
  n211 -->|Depends on| n196
  n211 -->|Depends on| n185
  n211 -->|Depends on| n184
  n211 -->|Depends on| n241
  n211 -->|Depends on| n6
  n211 -->|Depends on| n216
  n211 -->|Depends on| n214
  n212 -->|Verifies| n13
  n212 -->|Verifies| n179
  n212 -->|Verifies| n30
  n212 -->|Verifies| n213
  n212 -->|In| n221
  n212 -->|Depends on| n13
  n212 -->|Depends on| n180
  n212 -->|Depends on| n32
  n212 -->|Depends on| n216
  n212 -->|Depends on| n16
  n212 -->|Depends on| n214
  n212 -->|Depends on| n4
  n212 -->|Depends on| n6
  n212 -->|Depends on| n237
  n213 -->|Serves| n99
  n213 -->|Implements| n14
  n213 -->|Depends on| n216
  n214 -->|Written in| n217
  n218 -->|Serves| n99
  n218 -->|Implements| n21
  n218 -->|Depends on| n216
  n219 -->|Serves| n99
  n219 -->|Implements| n22
  n219 -->|Depends on| n216
  n220 -->|Chooses| n219
  n220 -->|Chooses| n218
  n220 -->|Chooses| n213
  n220 -->|In| n221
  n220 -->|Follows| n73
  n220 -->|Serves| n99
  n222 -->|Verifies| n268
  n222 -->|Verifies| n261
  n222 -->|In| n221
  n222 -->|Depends on| n267
  n222 -->|Depends on| n269
  n222 -->|Depends on| n270
  n222 -->|Depends on| n262
  n222 -->|Depends on| n216
  n222 -->|Depends on| n214
  n223 -->|Chooses| n187
  n223 -->|In| n221
  n223 -->|Follows| n68
  n223 -->|Serves| n99
  n224 -->|Serves| n102
  n225 -->|Serves| n102
  n226 -->|Serves| n102
  n227 -->|Serves| n102
  n228 -->|Ships| n235
  n228 -->|Follows the policy| n236
  n229 -->|Serves| n102
  n231 -->|Runs elsewhere| n228
  n231 -->|Its writer's settings| n230
  n232 -->|Serves| n102
  n233 -->|Serves| n102
  n234 -->|Ships| n231
  n236 -->|Its obligations| n227
  n236 -->|Its obligations| n232
  n236 -->|Its obligations| n226
  n236 -->|Its obligations| n233
  n236 -->|Its obligations| n229
  n236 -->|Its obligations| n224
  n236 -->|Its obligations| n225
  n237 -->|Serves| n97
  n238 -->|Serves| n97
  n239 -->|Serves| n97
  n240 -->|Serves| n97
  n241 -->|Serves| n97
  n242 -->|Serves| n97
  n243 -->|Serves| n97
  n244 -->|Serves| n97
  n245 -->|Serves| n97
  n246 -->|Serves| n97
  n248 -->|Serves| n99
  n249 -->|Chooses| n260
  n249 -->|Chooses| n266
  n249 -->|Chooses| n36
  n249 -->|Chooses| n274
  n249 -->|Chooses| n186
  n249 -->|Chooses| n187
  n249 -->|Chooses| n188
  n249 -->|Chooses| n194
  n249 -->|Chooses| n38
  n249 -->|In| n251
  n250 -->|Serves| n99
  n252 -->|Chooses| n78
  n252 -->|In| n247
  n253 -->|Serves| n99
  n253 -->|Applied by| n249
  n253 -->|Applied by| n252
  n254 -->|Serves| n97
  n255 -->|Serves| n97
  n257 -->|Serves| n97
  n258 -->|Serves| n97
  n260 -->|Serves| n99
  n260 -->|Implements| n259
  n260 -->|Depends on| n322
  n260 -->|Depends on| n256
  n260 -->|Depends on| n4
  n261 -->|Implements| n270
  n261 -->|Implements| n262
  n261 -->|Depends on| n4
  n264 -->|Serves| n99
  n264 -->|Depends on| n273
  n264 -->|Depends on| n289
  n264 -->|Depends on| n5
  n264 -->|Depends on| n4
  n265 -->|Serves| n99
  n265 -->|Depends on| n264
  n265 -->|Depends on| n259
  n265 -->|Depends on| n273
  n265 -->|Depends on| n289
  n265 -->|Depends on| n237
  n265 -->|Depends on| n7
  n265 -->|Depends on| n5
  n265 -->|Depends on| n272
  n266 -->|Implements| n284
  n266 -->|Depends on| n237
  n266 -->|Depends on| n265
  n268 -->|Implements| n267
  n268 -->|Implements| n269
  n268 -->|Depends on| n11
  n268 -->|Depends on| n6
  n272 -->|Written in| n263
  n273 -->|Serves| n97
  n274 -->|Implements| n267
  n274 -->|Depends on| n12
  n274 -->|Depends on| n240
  n276 -->|Implements| n284
  n276 -->|Depends on| n238
  n276 -->|Depends on| n237
  n276 -->|Depends on| n7
  n276 -->|Depends on| n265
  n277 -->|Implements| n285
  n277 -->|Depends on| n239
  n277 -->|Depends on| n241
  n277 -->|Depends on| n237
  n277 -->|Depends on| n246
  n278 -->|Serves| n99
  n280 -->|Serves| n97
  n281 -->|Implements| n270
  n281 -->|Uses| n283
  n281 -->|Depends on| n271
  n281 -->|Depends on| n280
  n281 -->|Depends on| n4
  n281 -->|Depends on| n60
  n282 -->|Implements| n275
  n282 -->|Uses| n283
  n282 -->|Depends on| n291
  n286 -->|Serves| n99
  n286 -->|Implements| n285
  n286 -->|Implements| n287
  n286 -->|Depends on| n237
  n286 -->|Depends on| n267
  n290 -->|Serves| n99
  n290 -->|Applied by| n284
  n290 -->|Applied by| n276
  n290 -->|Applied by| n266
  n290 -->|Applied by| n275
  n290 -->|Applied by| n282
  n290 -->|Applied by| n288
  n290 -->|Applied by| n267
  n290 -->|Applied by| n269
  n290 -->|Applied by| n274
  n290 -->|Applied by| n268
  n290 -->|Applied by| n270
  n290 -->|Applied by| n281
  n290 -->|Applied by| n262
  n290 -->|Applied by| n261
  n290 -->|Applied by| n279
  n291 -->|Written in| n263
  n292 -->|Defined by| n317
  n292 -->|Read in| n50
  n292 -->|Depends on| n317
  n293 -->|Defined by| n317
  n293 -->|Read in| n50
  n293 -->|Depends on| n317
  n294 -->|Defined by| n317
  n294 -->|Read in| n50
  n294 -->|Depends on| n317
  n295 -->|Defined by| n317
  n295 -->|Read in| n50
  n295 -->|Depends on| n317
  n296 -->|Defined by| n317
  n296 -->|Read in| n50
  n296 -->|Depends on| n317
  n297 -->|Defined by| n317
  n297 -->|Read in| n50
  n297 -->|Depends on| n317
  n298 -->|Defined by| n317
  n298 -->|Read in| n50
  n298 -->|Depends on| n317
  n299 -->|Defined by| n317
  n299 -->|Read in| n50
  n299 -->|Depends on| n317
  n299 -->|Depends on| n316
  n300 -->|Defined by| n317
  n300 -->|Read in| n50
  n300 -->|Depends on| n317
  n301 -->|Defined by| n317
  n301 -->|Read in| n50
  n301 -->|Depends on| n317
  n302 -->|Defined by| n317
  n302 -->|Read in| n50
  n302 -->|Depends on| n317
  n303 -->|Defined by| n317
  n303 -->|Read in| n50
  n303 -->|Depends on| n317
  n304 -->|Defined by| n317
  n304 -->|Read in| n50
  n304 -->|Depends on| n317
  n305 -->|Defined by| n317
  n305 -->|Read in| n50
  n305 -->|Depends on| n317
  n306 -->|Defined by| n317
  n306 -->|Read in| n50
  n306 -->|Depends on| n317
  n307 -->|Defined by| n317
  n307 -->|Read in| n50
  n307 -->|Depends on| n317
  n307 -->|Depends on| n316
  n308 -->|Defined by| n317
  n308 -->|Read in| n50
  n308 -->|Depends on| n317
  n309 -->|Defined by| n317
  n309 -->|Read in| n50
  n309 -->|Depends on| n317
  n309 -->|Depends on| n4
  n310 -->|Defined by| n317
  n310 -->|Read in| n50
  n310 -->|Depends on| n317
  n311 -->|Defined by| n317
  n311 -->|Read in| n50
  n311 -->|Depends on| n317
  n312 -->|Defined by| n317
  n312 -->|Read in| n50
  n312 -->|Depends on| n317
  n313 -->|Defined by| n317
  n313 -->|Read in| n50
  n313 -->|Depends on| n317
  n314 -->|Defined by| n317
  n314 -->|Read in| n50
  n314 -->|Depends on| n317
  n314 -->|Depends on| n316
  n315 -->|Defined by| n317
  n315 -->|Read in| n50
  n315 -->|Depends on| n317
  n316 -->|Defined by| n317
  n316 -->|Read in| n50
  n316 -->|Depends on| n317
  n318 -->|Defined by| n317
  n318 -->|Read in| n50
  n318 -->|Depends on| n317
  n319 -->|Serves| n97
  n320 -->|Serves| n97
  n321 -->|Serves| n97
  n322 -->|Serves| n97
  n323 -->|Serves| n97
  n324 -->|Serves| n97
  n325 -->|Serves| n97
  n326 -->|Serves| n97
  n327 -->|Serves| n97
  n328 -->|Serves| n97
  n39 -.->|Refines| n6
  n317 -.->|Refines| n257
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
