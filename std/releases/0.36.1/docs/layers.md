# Layers

*The graph in force on 1 December 2026, ordered by distance to the goals.*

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
    n13["A library offers commands, a project chooses them<br/><small>Architecture decision</small>"]:::held
    n14["What the library's commands say<br/><small>Message catalog</small>"]:::neutral
    n15["The library's commands<br/><small>Component</small>"]:::neutral
    n16["Merge a pull request<br/><small>Entry point</small>"]:::held
    n17["Open a pull request<br/><small>Entry point</small>"]:::held
    n18["Propagate<br/><small>Entry point</small>"]:::held
    n19["How a version is carried<br/><small>Port</small>"]:::neutral
    n20["How pull requests are opened<br/><small>Port</small>"]:::neutral
  end
  subgraph ecmascript["Standard library · ECMAScript"]
    n21["ECMAScript<br/><small>Standard</small>"]:::neutral
    n22["ECMAScript reserved words<br/><small>Vocabulary</small>"]:::neutral
    n23["ECMAScript types<br/><small>Standard</small>"]:::neutral
    n24["Text run as code<br/><small>Vocabulary</small>"]:::neutral
    n25["Unicode escape of a text<br/><small>Standard</small>"]:::neutral
  end
  subgraph engine["Standard library · The engine"]
    n26["The engine is a provider<br/><small>Architecture decision</small>"]:::held
    n27["What the engine's adapters say<br/><small>Message catalog</small>"]:::neutral
    n28["Reading a language<br/><small>Port</small>"]:::neutral
    n29["A project compiled by the engine that plays the scenario<br/><small>Implementation</small>"]:::held
    n30["The project the engine prepared<br/><small>Implementation</small>"]:::neutral
    n31["The project of a scenario<br/><small>Port</small>"]:::neutral
    n32["Read by the engine<br/><small>Implementation</small>"]:::held
    n33["Trame references<br/><small>Standard</small>"]:::neutral
    n34["The project at hand<br/><small>Port</small>"]:::neutral
  end
  subgraph html["Standard library · HTML and CSS"]
    n35["WAI-ARIA<br/><small>Standard</small>"]:::neutral
    n36["CSS<br/><small>Standard</small>"]:::neutral
    n37["HTML<br/><small>Standard</small>"]:::neutral
    n38["SVG<br/><small>Standard</small>"]:::neutral
  end
  subgraph languages["Standard library · Languages"]
    n39["Bash scripts<br/><small>Standard</small>"]:::neutral
    n40["Bash<br/><small>Language</small>"]:::held
    n41["CSS style sheets<br/><small>Language</small>"]:::held
    n42["HTML markup<br/><small>Language</small>"]:::held
    n43["tree-sitter queries<br/><small>Standard</small>"]:::neutral
    n44["TypeScript<br/><small>Language</small>"]:::held
    n45["TypeScript's libraries of types<br/><small>Standard</small>"]:::neutral
    n46["Globals that reach outside<br/><small>Vocabulary</small>"]:::neutral
    n47["YAML<br/><small>Standard</small>"]:::neutral
    n48["YAML documents<br/><small>Language</small>"]:::held
  end
  subgraph measures["Standard library · Measures"]
    n49["ISO 8601 dates<br/><small>Standard</small>"]:::neutral
    n50["Language tags<br/><small>Standard</small>"]:::neutral
    n51["Ratio<br/><small>Quantity</small>"]:::neutral
    n52["Semantic versioning<br/><small>Standard</small>"]:::neutral
    n53["The language the symbols of units are written in: the same in most languages, as the SI writes them.<br/><small>Decision</small>"]:::neutral
    n54["Time<br/><small>Quantity</small>"]:::neutral
    n55["Units of measure<br/><small>Standard</small>"]:::neutral
    n56["Symbols of units<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Standard library · Packages"]
    n57["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n58["The judgment<br/><small>Package</small>"]:::neutral
    n59["Trame<br/><small>Package</small>"]:::neutral
    n60["The people of the repository<br/><small>Package</small>"]:::neutral
  end
  subgraph patterns["Standard library · Design patterns"]
    n61["Abstract Factory<br/><small>Design pattern</small>"]:::neutral
    n62["Adapter<br/><small>Design pattern</small>"]:::held
    n63["Bridge<br/><small>Design pattern</small>"]:::held
    n64["Command<br/><small>Design pattern</small>"]:::held
    n65["Plugin<br/><small>Design pattern</small>"]:::held
    n66["Repository<br/><small>Design pattern</small>"]:::neutral
    n67["Strategy<br/><small>Design pattern</small>"]:::held
  end
  subgraph platform["Standard library · Platform"]
    n68["Animation frames<br/><small>Port</small>"]:::neutral
    n69["The screen kept awake, in memory<br/><small>Function</small>"]:::held
    n70["The browser's frames<br/><small>Implementation</small>"]:::neutral
    n71["The browser's languages<br/><small>Implementation</small>"]:::neutral
    n72["The browser loads the page<br/><small>Implementation</small>"]:::neutral
    n73["The browser keeps the preferences<br/><small>Implementation</small>"]:::neutral
    n74["The browser's voice<br/><small>Implementation</small>"]:::neutral
    n75["The browser keeps the screen awake<br/><small>Implementation</small>"]:::neutral
    n76["The device's services, as ports<br/><small>Architecture decision</small>"]:::held
    n77["Languages of the device<br/><small>Port</small>"]:::neutral
    n78["Frames turned by hand<br/><small>Function</small>"]:::held
    n79["Preferences kept in memory<br/><small>Function</small>"]:::held
    n80["Loading of a page<br/><small>Port</small>"]:::neutral
    n81["Preferences<br/><small>Port</small>"]:::neutral
    n82["Screen kept awake<br/><small>Port</small>"]:::neutral
    n83["Whether the screen is kept awake<br/><small>Port</small>"]:::neutral
    n84["What was said<br/><small>Port</small>"]:::neutral
    n85["Speech<br/><small>Port</small>"]:::neutral
    n86["A component in a browser starts with its page<br/><small>Architecture decision</small>"]:::neutral
    n87["Time turned by hand<br/><small>Port</small>"]:::neutral
    n88["A voice that writes down<br/><small>Function</small>"]:::held
  end
  subgraph product["Standard library · Product"]
    n89["Who calls, named once<br/><small>Goal</small>"]:::neutral
    n90["Commands chosen, not written again<br/><small>Goal</small>"]:::neutral
    n91["A published value is cited, not copied<br/><small>Goal</small>"]:::neutral
    n92["Known designs, named<br/><small>Goal</small>"]:::neutral
    n93["Ports of the platform, realized once<br/><small>Goal</small>"]:::neutral
    n94["Shared operations instead of literals<br/><small>Goal</small>"]:::neutral
    n95["Rules applied, not written again<br/><small>Goal</small>"]:::neutral
    n96["Versions that hold<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Standard library · Releases"]
    n97["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n98["Version 0.10.0<br/><small>Release</small>"]:::neutral
    n99["Version 0.11.0<br/><small>Release</small>"]:::neutral
    n100["Version 0.11.1<br/><small>Release</small>"]:::neutral
    n101["Version 0.12.0<br/><small>Release</small>"]:::neutral
    n102["Version 0.13.0<br/><small>Release</small>"]:::neutral
    n103["Version 0.14.0<br/><small>Release</small>"]:::neutral
    n104["Version 0.15.0<br/><small>Release</small>"]:::neutral
    n105["Version 0.16.0<br/><small>Release</small>"]:::neutral
    n106["Version 0.17.0<br/><small>Release</small>"]:::neutral
    n107["Version 0.18.0<br/><small>Release</small>"]:::neutral
    n108["Version 0.18.1<br/><small>Release</small>"]:::neutral
    n109["Version 0.19.0<br/><small>Release</small>"]:::neutral
    n110["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n111["Version 0.20.0<br/><small>Release</small>"]:::neutral
    n112["Version 0.21.0<br/><small>Release</small>"]:::neutral
    n113["Version 0.22.0<br/><small>Release</small>"]:::neutral
    n114["Version 0.22.1<br/><small>Release</small>"]:::neutral
    n115["Version 0.22.2<br/><small>Release</small>"]:::neutral
    n116["Version 0.22.3<br/><small>Release</small>"]:::neutral
    n117["Version 0.23.0<br/><small>Release</small>"]:::neutral
    n118["Version 0.24.0<br/><small>Release</small>"]:::neutral
    n119["Version 0.25.0<br/><small>Release</small>"]:::neutral
    n120["Version 0.26.0<br/><small>Release</small>"]:::neutral
    n121["Version 0.27.0<br/><small>Release</small>"]:::neutral
    n122["Version 0.28.0<br/><small>Release</small>"]:::neutral
    n123["Version 0.29.0<br/><small>Release</small>"]:::neutral
    n124["Version 0.29.1<br/><small>Release</small>"]:::neutral
    n125["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n126["Version 0.30.0<br/><small>Release</small>"]:::neutral
    n127["Version 0.31.0<br/><small>Release</small>"]:::neutral
    n128["Version 0.32.0<br/><small>Release</small>"]:::neutral
    n129["Version 0.33.0<br/><small>Release</small>"]:::neutral
    n130["Version 0.34.0<br/><small>Release</small>"]:::neutral
    n131["Version 0.35.0<br/><small>Release</small>"]:::neutral
    n132["Version 0.36.0<br/><small>Release</small>"]:::neutral
    n133["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n134["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n135["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n136["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n137["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n138["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph repository["Standard library · Repositories on GitHub"]
    n139["The automatic merge<br/><small>Port</small>"]:::neutral
    n140["The automatic merge, by GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n141["The automatic merge, in a session of Claude Code<br/><small>Implementation</small>"]:::neutral
    n142["The branches<br/><small>Port</small>"]:::neutral
    n143["Branches kept in memory<br/><small>Function</small>"]:::held
    n144["The branches a scenario keeps<br/><small>Port</small>"]:::neutral
    n145["Git's branches<br/><small>Implementation</small>"]:::neutral
    n146["Git's command line<br/><small>Standard</small>"]:::neutral
    n147["GitHub's ways of asking a merge once it holds<br/><small>Standard</small>"]:::neutral
    n148["GitHub's pull requests, by its command line<br/><small>Implementation</small>"]:::neutral
    n149["GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n150["GitHub's API for pull requests<br/><small>Standard</small>"]:::neutral
    n151["GitHub's API for a repository<br/><small>Standard</small>"]:::neutral
    n152["How GitHub merges a pull request<br/><small>Vocabulary</small>"]:::neutral
    n153["Pull requests<br/><small>Port</small>"]:::neutral
    n154["Pull requests kept in memory<br/><small>Function</small>"]:::held
    n155["The pull requests a scenario keeps<br/><small>Port</small>"]:::neutral
    n156["A repository on GitHub<br/><small>Port</small>"]:::neutral
    n157["A repository compared with its settings<br/><small>Function</small>"]:::held
    n158["A repository kept in memory<br/><small>Function</small>"]:::held
    n159["The repositories a scenario keeps<br/><small>Port</small>"]:::neutral
    n160["The parts of a repository's settings<br/><small>Vocabulary</small>"]:::neutral
    n161["A repository is set by its project's graph<br/><small>Architecture decision</small>"]:::held
  end
  subgraph running["Standard library · Running"]
    n162["A clock stopped<br/><small>Function</small>"]:::held
    n163["Serving HTTP<br/><small>Port</small>"]:::neutral
    n164["Lines kept<br/><small>Function</small>"]:::held
    n165["The lines printed<br/><small>Port</small>"]:::neutral
    n166["Printing as it goes<br/><small>Port</small>"]:::neutral
    n167["The machine's clock<br/><small>Implementation</small>"]:::neutral
    n168["The machine's timers<br/><small>Implementation</small>"]:::held
    n169["A server of Node.js<br/><small>Implementation</small>"]:::neutral
    n170["A command that keeps running asks the machine through ports<br/><small>Architecture decision</small>"]:::held
    n171["What a realization of this module says<br/><small>Message catalog</small>"]:::neutral
    n172["The instant of the scenarios<br/><small>Decision</small>"]:::neutral
    n173["A server in memory<br/><small>Function</small>"]:::held
    n174["The server asked<br/><small>Port</small>"]:::neutral
    n175["The standard output<br/><small>Implementation</small>"]:::neutral
    n176["The clock<br/><small>Port</small>"]:::neutral
    n177["Timers<br/><small>Port</small>"]:::neutral
  end
  subgraph scenarios["Standard library · Scenarios"]
    n178["The device, in memory<br/><small>Scenario</small>"]:::held
    n179["Seeded draws keep their promise<br/><small>Scenario</small>"]:::held
    n180["The formats of the scenarios<br/><small>Technical choice</small>"]:::held
    n181["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n182["In memory<br/><small>Technical choice</small>"]:::held
    n183["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n184["The languages read by the engine<br/><small>Scenario</small>"]:::held
    n185["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
    n186["A pull request merged once it holds<br/><small>Scenario</small>"]:::held
    n187["A version carried across the projects<br/><small>Scenario</small>"]:::held
    n188["A pull request opened<br/><small>Scenario</small>"]:::held
    n189["Read by the engine that builds<br/><small>Technical choice</small>"]:::held
    n190["A repository kept in memory<br/><small>Scenario</small>"]:::held
    n191["Running, in memory<br/><small>Scenario</small>"]:::held
    n192["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n193["A command's line, in the scenarios<br/><small>Decision</small>"]:::neutral
    n194["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n195["The language of the library's scenarios<br/><small>Decision</small>"]:::neutral
    n196["How the scenarios' versions are carried<br/><small>Function</small>"]:::held
    n197["How the scenarios' pull requests are opened<br/><small>Function</small>"]:::held
    n198["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n199["Test<br/><small>Environment</small>"]:::neutral
    n200["The tooling, in memory<br/><small>Scenario</small>"]:::held
    n201["Waiting on the machine<br/><small>Technical choice</small>"]:::held
  end
  subgraph sdlc["Standard library · SDLC"]
    n202["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n203["Its data reviewed<br/><small>Obligation</small>"]:::neutral
    n204["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n205["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n206["The next version<br/><small>Shipment</small>"]:::held
    n207["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n208["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n209["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n210["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n211["Its rules held<br/><small>Obligation</small>"]:::neutral
    n212["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n213["The standard library<br/><small>Artefact</small>"]:::held
    n214["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph system["Standard library · System"]
    n215["Exit status<br/><small>Standard</small>"]:::neutral
    n216["Node.js process arguments<br/><small>Standard</small>"]:::neutral
    n217["Node.js command line and child processes<br/><small>Standard</small>"]:::neutral
    n218["Node.js character encodings<br/><small>Standard</small>"]:::neutral
    n219["Node.js events<br/><small>Standard</small>"]:::neutral
    n220["Node.js module specifiers<br/><small>Standard</small>"]:::neutral
    n221["Node.js process and console<br/><small>Standard</small>"]:::neutral
    n222["npm's command line<br/><small>Standard</small>"]:::neutral
    n223["npm's manifest<br/><small>Standard</small>"]:::neutral
    n224["POSIX signals and errors<br/><small>Standard</small>"]:::neutral
  end
  subgraph taken["Standard library · What it takes"]
    n225["Browser<br/><small>Environment</small>"]:::neutral
    n226["commands<br/><small>Package</small>"]:::neutral
    n227["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n228["documents<br/><small>Package</small>"]:::neutral
    n229["Local<br/><small>Environment</small>"]:::neutral
    n230["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n231["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph text["Standard library · Text"]
    n232["Positions in a file<br/><small>Standard</small>"]:::neutral
    n233["Characters that do not show<br/><small>Standard</small>"]:::neutral
    n234["JSON formatting<br/><small>Decision</small>"]:::neutral
    n235["Text file<br/><small>Standard</small>"]:::neutral
    n236["Unified differences<br/><small>Standard</small>"]:::neutral
  end
  subgraph tooling["Standard library · Tooling"]
    n237["Formats of an answer<br/><small>Port</small>"]:::neutral
    n238["Documents in JSON<br/><small>Function</small>"]:::held
    n239["A browser kept in memory<br/><small>Function</small>"]:::held
    n240["Browser script<br/><small>Port</small>"]:::neutral
    n241["The language the library's commands and tools speak in.<br/><small>Decision</small>"]:::neutral
    n242["A command's line, read<br/><small>Function</small>"]:::held
    n243["Commands, their lines read and their answers written<br/><small>Function</small>"]:::held
    n244["Commands run in the engine<br/><small>Implementation</small>"]:::neutral
    n245["Project files<br/><small>Port</small>"]:::neutral
    n246["Files kept in memory<br/><small>Function</small>"]:::held
    n247["Files written<br/><small>Port</small>"]:::neutral
    n248["Headless browser<br/><small>Port</small>"]:::neutral
    n249["Chromium without a screen<br/><small>Decision</small>"]:::neutral
    n250["What std's exposures say of a line<br/><small>Message catalog</small>"]:::neutral
    n251["Long options<br/><small>Standard</small>"]:::neutral
    n252["The machine's files<br/><small>Implementation</small>"]:::neutral
    n253["What the machine must also have<br/><small>Port</small>"]:::neutral
    n254["Node's command line<br/><small>Implementation</small>"]:::neutral
    n255["Programs run by Node<br/><small>Implementation</small>"]:::neutral
    n256["Where a package comes from<br/><small>Vocabulary</small>"]:::neutral
    n257["Where a package comes from<br/><small>Port</small>"]:::neutral
    n258["Playwright's API<br/><small>Standard</small>"]:::neutral
    n259["Chromium, driven by Playwright<br/><small>Implementation</small>"]:::neutral
    n260["Playwright's browser, installed<br/><small>Implementation</small>"]:::neutral
    n261["Playwright<br/><small>Package</small>"]:::held
    n262["Commands of a program<br/><small>Port</small>"]:::neutral
    n263["Programs run<br/><small>Port</small>"]:::neutral
    n264["Programs run in memory<br/><small>Function</small>"]:::held
    n265["The programs a scenario keeps: the file it says a program writes is written when that program runs.<br/><small>Port</small>"]:::neutral
    n266["What repairs a project<br/><small>Port</small>"]:::neutral
    n267["The options of every command<br/><small>Decision</small>"]:::neutral
    n268["The SDLC's tooling is realized once<br/><small>Architecture decision</small>"]:::held
    n269["What the library's tools say<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph typescript["Standard library · TypeScript"]
    n270["List on several lines<br/><small>Syntax element</small>"]:::held
    n271["Type assertion<br/><small>Syntax element</small>"]:::held
    n272["Assignment<br/><small>Syntax element</small>"]:::held
    n273["Async function of a block<br/><small>Syntax element</small>"]:::held
    n274["Waiting<br/><small>Syntax element</small>"]:::held
    n275["Call<br/><small>Syntax element</small>"]:::held
    n276["Constant<br/><small>Syntax element</small>"]:::held
    n277["Default import<br/><small>Syntax element</small>"]:::held
    n278["Documentation comment<br/><small>Syntax element</small>"]:::held
    n279["Export<br/><small>Syntax element</small>"]:::held
    n280["Condition<br/><small>Syntax element</small>"]:::held
    n281["List on one line<br/><small>Syntax element</small>"]:::held
    n282["Comment<br/><small>Syntax element</small>"]:::held
    n283["Property access<br/><small>Syntax element</small>"]:::held
    n284["Title of a module<br/><small>Syntax element</small>"]:::held
    n285["Import of names<br/><small>Syntax element</small>"]:::held
    n286["Object on several lines<br/><small>Syntax element</small>"]:::held
    n287["Object<br/><small>Syntax element</small>"]:::held
    n288["Object type<br/><small>Syntax element</small>"]:::held
    n289["Optional property access<br/><small>Syntax element</small>"]:::held
    n290["Optional property of a type<br/><small>Syntax element</small>"]:::held
    n291["Group<br/><small>Syntax element</small>"]:::held
    n292["Property<br/><small>Syntax element</small>"]:::held
    n293["Strict inequality<br/><small>Syntax element</small>"]:::held
    n294["Text<br/><small>Syntax element</small>"]:::held
    n295["The syntax of the programs written in TypeScript<br/><small>Standard</small>"]:::neutral
    n296["Union type<br/><small>Syntax element</small>"]:::held
  end
  subgraph web["Standard library · Web"]
    n297["CSSOM View<br/><small>Standard</small>"]:::neutral
    n298["HTTP<br/><small>Standard</small>"]:::neutral
    n299["Media Queries Level 5<br/><small>Standard</small>"]:::neutral
    n300["Media types<br/><small>Standard</small>"]:::neutral
    n301["Screen Wake Lock API<br/><small>Standard</small>"]:::neutral
    n302["Server-sent events<br/><small>Standard</small>"]:::neutral
    n303["UI events<br/><small>Standard</small>"]:::neutral
    n304["URI<br/><small>Standard</small>"]:::neutral
    n305["Web Audio API<br/><small>Standard</small>"]:::neutral
    n306["Web Speech API<br/><small>Standard</small>"]:::neutral
  end
  n0 -->|Serves| n89
  n1 -->|Serves| n89
  n2 -->|Serves| n89
  n3 -->|Serves| n89
  n4 -->|Serves| n94
  n5 -->|Serves| n94
  n5 -->|Depends on| n21
  n5 -->|Depends on| n4
  n6 -->|Serves| n94
  n6 -->|Depends on| n5
  n7 -->|Serves| n94
  n7 -->|Depends on| n23
  n8 -->|Serves| n91
  n9 -->|Serves| n91
  n10 -->|Serves| n91
  n11 -->|Serves| n94
  n11 -->|Depends on| n9
  n11 -->|Depends on| n10
  n11 -->|Depends on| n21
  n11 -->|Depends on| n4
  n12 -->|Serves| n91
  n13 -->|Serves| n90
  n13 -->|Applied by| n15
  n13 -->|Applied by| n17
  n13 -->|Applied by| n16
  n13 -->|Applied by| n18
  n13 -->|Applied by| n64
  n14 -->|Written in| n241
  n15 -->|Depends on| n262
  n16 -->|Serves| n90
  n16 -->|Part of| n15
  n16 -->|For| n2
  n16 -->|Depends on| n20
  n16 -->|Depends on| n142
  n16 -->|Depends on| n153
  n16 -->|Depends on| n14
  n16 -->|Depends on| n215
  n16 -->|Depends on| n4
  n16 -->|Depends on| n224
  n16 -->|Depends on| n6
  n16 -->|Depends on| n7
  n17 -->|Serves| n90
  n17 -->|Part of| n15
  n17 -->|For| n2
  n17 -->|Depends on| n20
  n17 -->|Depends on| n142
  n17 -->|Depends on| n153
  n17 -->|Depends on| n14
  n17 -->|Depends on| n215
  n17 -->|Depends on| n4
  n17 -->|Depends on| n224
  n17 -->|Depends on| n6
  n18 -->|Serves| n90
  n18 -->|Part of| n15
  n18 -->|For| n2
  n18 -->|Depends on| n19
  n18 -->|Depends on| n245
  n18 -->|Depends on| n263
  n18 -->|Depends on| n14
  n18 -->|Depends on| n215
  n18 -->|Depends on| n5
  n18 -->|Depends on| n224
  n18 -->|Depends on| n6
  n21 -->|Serves| n91
  n22 -->|Serves| n91
  n23 -->|Serves| n91
  n24 -->|Serves| n91
  n25 -->|Serves| n91
  n26 -->|Serves| n93
  n26 -->|Applied by| n34
  n26 -->|Applied by| n31
  n26 -->|Applied by| n30
  n26 -->|Applied by| n29
  n26 -->|Applied by| n28
  n26 -->|Applied by| n32
  n27 -->|Written in| n241
  n29 -->|Implements| n34
  n29 -->|Depends on| n31
  n29 -->|Depends on| n27
  n30 -->|Implements| n34
  n30 -->|Depends on| n27
  n32 -->|Implements| n28
  n32 -->|Depends on| n27
  n33 -->|Serves| n91
  n35 -->|Serves| n91
  n36 -->|Serves| n91
  n37 -->|Serves| n91
  n38 -->|Serves| n91
  n39 -->|Serves| n91
  n40 -->|Defined by| n39
  n40 -->|Queries written in| n43
  n40 -->|Read by| n28
  n41 -->|Defined by| n36
  n41 -->|Queries written in| n43
  n41 -->|Read by| n28
  n42 -->|Defined by| n37
  n42 -->|Queries written in| n43
  n42 -->|Read by| n28
  n44 -->|Defined by| n21
  n44 -->|Queries written in| n43
  n44 -->|Read by| n28
  n44 -->|Watches the globals| n46
  n45 -->|Serves| n91
  n47 -->|Serves| n91
  n48 -->|Defined by| n47
  n48 -->|Queries written in| n43
  n48 -->|Read by| n28
  n49 -->|Serves| n91
  n50 -->|Serves| n91
  n51 -->|Written with| n56
  n51 -->|Serves| n91
  n52 -->|Serves| n91
  n54 -->|Written with| n56
  n54 -->|Serves| n91
  n55 -->|Serves| n91
  n56 -->|Written in| n53
  n57 -->|Serves| n96
  n58 -->|Serves| n96
  n59 -->|Serves| n93
  n60 -->|Serves| n96
  n61 -->|Serves| n92
  n62 -->|Serves| n92
  n63 -->|Serves| n92
  n64 -->|Serves| n92
  n65 -->|Serves| n92
  n66 -->|Serves| n92
  n67 -->|Serves| n92
  n69 -->|Implements| n82
  n69 -->|Implements| n83
  n70 -->|Implements| n68
  n70 -->|Depends on| n54
  n71 -->|Implements| n77
  n72 -->|Implements| n80
  n72 -->|Depends on| n303
  n73 -->|Implements| n81
  n74 -->|Implements| n85
  n74 -->|Depends on| n50
  n74 -->|Depends on| n306
  n75 -->|Implements| n82
  n75 -->|Depends on| n301
  n76 -->|Serves| n93
  n76 -->|Applied by| n81
  n76 -->|Applied by| n73
  n76 -->|Applied by| n79
  n76 -->|Applied by| n77
  n76 -->|Applied by| n71
  n76 -->|Applied by| n85
  n76 -->|Applied by| n74
  n76 -->|Applied by| n88
  n76 -->|Applied by| n84
  n76 -->|Applied by| n82
  n76 -->|Applied by| n75
  n76 -->|Applied by| n69
  n76 -->|Applied by| n83
  n76 -->|Applied by| n68
  n76 -->|Applied by| n70
  n76 -->|Applied by| n78
  n76 -->|Applied by| n87
  n78 -->|Implements| n68
  n78 -->|Implements| n87
  n78 -->|Depends on| n4
  n79 -->|Implements| n81
  n86 -->|Serves| n93
  n86 -->|Applied by| n80
  n86 -->|Applied by| n72
  n88 -->|Implements| n85
  n88 -->|Implements| n84
  n97 -->|Serves| n91
  n97 -->|Serves| n92
  n97 -->|Serves| n93
  n97 -->|Serves| n94
  n98 -->|Serves| n91
  n98 -->|Serves| n92
  n98 -->|Serves| n93
  n98 -->|Serves| n94
  n98 -->|Serves| n95
  n99 -->|Serves| n91
  n99 -->|Serves| n92
  n99 -->|Serves| n93
  n99 -->|Serves| n94
  n99 -->|Serves| n95
  n100 -->|Serves| n91
  n100 -->|Serves| n92
  n100 -->|Serves| n93
  n100 -->|Serves| n94
  n100 -->|Serves| n95
  n101 -->|Serves| n91
  n101 -->|Serves| n92
  n101 -->|Serves| n93
  n101 -->|Serves| n94
  n101 -->|Serves| n95
  n102 -->|Serves| n91
  n102 -->|Serves| n92
  n102 -->|Serves| n93
  n102 -->|Serves| n94
  n102 -->|Serves| n95
  n103 -->|Serves| n91
  n103 -->|Serves| n92
  n103 -->|Serves| n93
  n103 -->|Serves| n94
  n103 -->|Serves| n95
  n104 -->|Serves| n91
  n104 -->|Serves| n92
  n104 -->|Serves| n93
  n104 -->|Serves| n94
  n104 -->|Serves| n95
  n105 -->|Serves| n91
  n105 -->|Serves| n92
  n105 -->|Serves| n93
  n105 -->|Serves| n94
  n105 -->|Serves| n95
  n105 -->|Serves| n96
  n106 -->|Serves| n91
  n106 -->|Serves| n92
  n106 -->|Serves| n93
  n106 -->|Serves| n94
  n106 -->|Serves| n95
  n106 -->|Serves| n96
  n107 -->|Serves| n91
  n107 -->|Serves| n92
  n107 -->|Serves| n93
  n107 -->|Serves| n94
  n107 -->|Serves| n95
  n107 -->|Serves| n96
  n108 -->|Serves| n91
  n108 -->|Serves| n92
  n108 -->|Serves| n93
  n108 -->|Serves| n94
  n108 -->|Serves| n95
  n108 -->|Serves| n96
  n109 -->|Serves| n91
  n109 -->|Serves| n92
  n109 -->|Serves| n93
  n109 -->|Serves| n94
  n109 -->|Serves| n95
  n109 -->|Serves| n96
  n110 -->|Serves| n91
  n110 -->|Serves| n92
  n110 -->|Serves| n93
  n110 -->|Serves| n94
  n111 -->|Serves| n91
  n111 -->|Serves| n92
  n111 -->|Serves| n93
  n111 -->|Serves| n94
  n111 -->|Serves| n95
  n111 -->|Serves| n96
  n112 -->|Serves| n91
  n112 -->|Serves| n92
  n112 -->|Serves| n93
  n112 -->|Serves| n94
  n112 -->|Serves| n95
  n112 -->|Serves| n96
  n113 -->|Serves| n90
  n113 -->|Serves| n91
  n113 -->|Serves| n92
  n113 -->|Serves| n93
  n113 -->|Serves| n94
  n113 -->|Serves| n95
  n113 -->|Serves| n96
  n114 -->|Serves| n90
  n114 -->|Serves| n91
  n114 -->|Serves| n92
  n114 -->|Serves| n93
  n114 -->|Serves| n94
  n114 -->|Serves| n95
  n114 -->|Serves| n96
  n115 -->|Serves| n90
  n115 -->|Serves| n91
  n115 -->|Serves| n92
  n115 -->|Serves| n93
  n115 -->|Serves| n94
  n115 -->|Serves| n95
  n115 -->|Serves| n96
  n116 -->|Serves| n90
  n116 -->|Serves| n91
  n116 -->|Serves| n92
  n116 -->|Serves| n93
  n116 -->|Serves| n94
  n116 -->|Serves| n95
  n116 -->|Serves| n96
  n117 -->|Serves| n90
  n117 -->|Serves| n91
  n117 -->|Serves| n92
  n117 -->|Serves| n93
  n117 -->|Serves| n94
  n117 -->|Serves| n95
  n117 -->|Serves| n96
  n118 -->|Serves| n90
  n118 -->|Serves| n91
  n118 -->|Serves| n92
  n118 -->|Serves| n93
  n118 -->|Serves| n94
  n118 -->|Serves| n95
  n118 -->|Serves| n96
  n119 -->|Serves| n90
  n119 -->|Serves| n91
  n119 -->|Serves| n92
  n119 -->|Serves| n93
  n119 -->|Serves| n94
  n119 -->|Serves| n95
  n119 -->|Serves| n96
  n120 -->|Serves| n90
  n120 -->|Serves| n91
  n120 -->|Serves| n92
  n120 -->|Serves| n93
  n120 -->|Serves| n94
  n120 -->|Serves| n95
  n120 -->|Serves| n96
  n121 -->|Serves| n90
  n121 -->|Serves| n91
  n121 -->|Serves| n92
  n121 -->|Serves| n93
  n121 -->|Serves| n94
  n121 -->|Serves| n95
  n121 -->|Serves| n96
  n122 -->|Serves| n90
  n122 -->|Serves| n91
  n122 -->|Serves| n92
  n122 -->|Serves| n93
  n122 -->|Serves| n94
  n122 -->|Serves| n95
  n122 -->|Serves| n96
  n123 -->|Serves| n90
  n123 -->|Serves| n91
  n123 -->|Serves| n92
  n123 -->|Serves| n93
  n123 -->|Serves| n94
  n123 -->|Serves| n95
  n123 -->|Serves| n96
  n124 -->|Serves| n90
  n124 -->|Serves| n91
  n124 -->|Serves| n92
  n124 -->|Serves| n93
  n124 -->|Serves| n94
  n124 -->|Serves| n95
  n124 -->|Serves| n96
  n125 -->|Serves| n91
  n125 -->|Serves| n92
  n125 -->|Serves| n93
  n125 -->|Serves| n94
  n126 -->|Serves| n90
  n126 -->|Serves| n91
  n126 -->|Serves| n92
  n126 -->|Serves| n93
  n126 -->|Serves| n94
  n126 -->|Serves| n95
  n126 -->|Serves| n96
  n127 -->|Serves| n90
  n127 -->|Serves| n91
  n127 -->|Serves| n92
  n127 -->|Serves| n93
  n127 -->|Serves| n94
  n127 -->|Serves| n95
  n127 -->|Serves| n96
  n128 -->|Serves| n90
  n128 -->|Serves| n91
  n128 -->|Serves| n92
  n128 -->|Serves| n93
  n128 -->|Serves| n94
  n128 -->|Serves| n95
  n128 -->|Serves| n96
  n129 -->|Serves| n90
  n129 -->|Serves| n91
  n129 -->|Serves| n92
  n129 -->|Serves| n93
  n129 -->|Serves| n94
  n129 -->|Serves| n95
  n129 -->|Serves| n96
  n130 -->|Serves| n90
  n130 -->|Serves| n91
  n130 -->|Serves| n92
  n130 -->|Serves| n93
  n130 -->|Serves| n94
  n130 -->|Serves| n95
  n130 -->|Serves| n96
  n131 -->|Serves| n89
  n131 -->|Serves| n90
  n131 -->|Serves| n91
  n131 -->|Serves| n92
  n131 -->|Serves| n93
  n131 -->|Serves| n94
  n131 -->|Serves| n95
  n131 -->|Serves| n96
  n132 -->|Serves| n89
  n132 -->|Serves| n90
  n132 -->|Serves| n91
  n132 -->|Serves| n92
  n132 -->|Serves| n93
  n132 -->|Serves| n94
  n132 -->|Serves| n95
  n132 -->|Serves| n96
  n133 -->|Serves| n91
  n133 -->|Serves| n92
  n133 -->|Serves| n93
  n133 -->|Serves| n94
  n134 -->|Serves| n91
  n134 -->|Serves| n92
  n134 -->|Serves| n93
  n134 -->|Serves| n94
  n135 -->|Serves| n91
  n135 -->|Serves| n92
  n135 -->|Serves| n93
  n135 -->|Serves| n94
  n136 -->|Serves| n91
  n136 -->|Serves| n92
  n136 -->|Serves| n93
  n136 -->|Serves| n94
  n137 -->|Serves| n91
  n137 -->|Serves| n92
  n137 -->|Serves| n93
  n137 -->|Serves| n94
  n137 -->|Serves| n95
  n138 -->|Serves| n91
  n138 -->|Serves| n92
  n138 -->|Serves| n93
  n138 -->|Serves| n94
  n138 -->|Serves| n95
  n140 -->|Implements| n139
  n140 -->|Depends on| n147
  n140 -->|Depends on| n151
  n140 -->|Depends on| n152
  n140 -->|Depends on| n217
  n140 -->|Depends on| n219
  n140 -->|Depends on| n215
  n141 -->|Implements| n139
  n141 -->|Depends on| n147
  n141 -->|Depends on| n151
  n141 -->|Depends on| n150
  n141 -->|Depends on| n217
  n141 -->|Depends on| n219
  n141 -->|Depends on| n215
  n141 -->|Depends on| n6
  n143 -->|Serves| n93
  n143 -->|Implements| n142
  n143 -->|Implements| n144
  n145 -->|Implements| n142
  n145 -->|Depends on| n146
  n145 -->|Depends on| n217
  n145 -->|Depends on| n219
  n145 -->|Depends on| n215
  n145 -->|Depends on| n6
  n145 -->|Depends on| n235
  n146 -->|Serves| n91
  n147 -->|Serves| n91
  n148 -->|Implements| n153
  n148 -->|Depends on| n151
  n148 -->|Depends on| n150
  n148 -->|Depends on| n217
  n148 -->|Depends on| n219
  n148 -->|Depends on| n215
  n148 -->|Depends on| n6
  n148 -->|Depends on| n7
  n148 -->|Depends on| n139
  n149 -->|Implements| n156
  n149 -->|Depends on| n151
  n149 -->|Depends on| n217
  n149 -->|Depends on| n219
  n149 -->|Depends on| n215
  n149 -->|Depends on| n152
  n149 -->|Depends on| n6
  n149 -->|Depends on| n7
  n150 -->|Serves| n91
  n151 -->|Serves| n91
  n152 -->|Serves| n91
  n154 -->|Serves| n93
  n154 -->|Implements| n153
  n154 -->|Implements| n155
  n154 -->|Depends on| n151
  n154 -->|Depends on| n150
  n154 -->|Depends on| n6
  n157 -->|Serves| n93
  n157 -->|Depends on| n160
  n158 -->|Serves| n93
  n158 -->|Implements| n156
  n158 -->|Implements| n159
  n160 -->|Serves| n93
  n161 -->|Serves| n93
  n161 -->|Applied by| n152
  n161 -->|Applied by| n160
  n161 -->|Applied by| n157
  n161 -->|Applied by| n156
  n161 -->|Applied by| n149
  n161 -->|Applied by| n159
  n161 -->|Applied by| n158
  n162 -->|Serves| n93
  n162 -->|Implements| n176
  n162 -->|Depends on| n172
  n164 -->|Serves| n93
  n164 -->|Implements| n166
  n164 -->|Implements| n165
  n167 -->|Implements| n176
  n168 -->|Implements| n177
  n169 -->|Implements| n163
  n170 -->|Serves| n93
  n170 -->|Applied by| n176
  n170 -->|Applied by| n177
  n170 -->|Applied by| n163
  n170 -->|Applied by| n166
  n170 -->|Applied by| n167
  n170 -->|Applied by| n168
  n170 -->|Applied by| n169
  n170 -->|Applied by| n175
  n170 -->|Applied by| n162
  n170 -->|Applied by| n173
  n170 -->|Applied by| n164
  n171 -->|Written in| n241
  n173 -->|Serves| n93
  n173 -->|Implements| n163
  n173 -->|Implements| n174
  n173 -->|Depends on| n219
  n173 -->|Depends on| n298
  n173 -->|Depends on| n6
  n173 -->|Depends on| n171
  n175 -->|Implements| n166
  n178 -->|Verifies| n79
  n178 -->|Verifies| n88
  n178 -->|Verifies| n69
  n178 -->|Verifies| n78
  n178 -->|In| n199
  n178 -->|Depends on| n81
  n178 -->|Depends on| n85
  n178 -->|Depends on| n84
  n178 -->|Depends on| n82
  n178 -->|Depends on| n83
  n178 -->|Depends on| n68
  n178 -->|Depends on| n87
  n178 -->|Depends on| n194
  n178 -->|Depends on| n4
  n178 -->|Depends on| n192
  n179 -->|Verifies| n11
  n179 -->|In| n199
  n179 -->|Depends on| n11
  n179 -->|Depends on| n194
  n179 -->|Depends on| n4
  n179 -->|Depends on| n192
  n180 -->|Chooses| n238
  n180 -->|In| n199
  n180 -->|Follows| n65
  n180 -->|Serves| n93
  n181 -->|Serves| n93
  n181 -->|Applied by| n182
  n181 -->|Applied by| n201
  n181 -->|Applied by| n198
  n181 -->|Applied by| n183
  n181 -->|Applied by| n189
  n181 -->|Applied by| n180
  n182 -->|Chooses| n79
  n182 -->|Chooses| n88
  n182 -->|Chooses| n69
  n182 -->|Chooses| n78
  n182 -->|Chooses| n246
  n182 -->|Chooses| n239
  n182 -->|Chooses| n158
  n182 -->|Chooses| n143
  n182 -->|Chooses| n154
  n182 -->|Chooses| n264
  n182 -->|Chooses| n162
  n182 -->|Chooses| n173
  n182 -->|Chooses| n164
  n182 -->|In| n199
  n182 -->|Follows| n67
  n182 -->|Serves| n93
  n183 -->|In| n199
  n183 -->|Follows| n67
  n183 -->|Serves| n93
  n184 -->|Verifies| n32
  n184 -->|In| n199
  n184 -->|Depends on| n28
  n184 -->|Depends on| n42
  n184 -->|Depends on| n41
  n184 -->|Depends on| n44
  n184 -->|Depends on| n4
  n184 -->|Depends on| n194
  n184 -->|Depends on| n192
  n185 -->|Verifies| n243
  n185 -->|Verifies| n242
  n185 -->|Verifies| n238
  n185 -->|In| n199
  n185 -->|Depends on| n243
  n185 -->|Depends on| n242
  n185 -->|Depends on| n193
  n185 -->|Depends on| n234
  n185 -->|Depends on| n251
  n185 -->|Depends on| n267
  n185 -->|Depends on| n215
  n185 -->|Depends on| n250
  n185 -->|Depends on| n192
  n186 -->|Verifies| n16
  n186 -->|Verifies| n17
  n186 -->|Verifies| n143
  n186 -->|Verifies| n154
  n186 -->|Verifies| n197
  n186 -->|In| n199
  n186 -->|Depends on| n17
  n186 -->|Depends on| n16
  n186 -->|Depends on| n144
  n186 -->|Depends on| n155
  n186 -->|Depends on| n194
  n186 -->|Depends on| n14
  n186 -->|Depends on| n192
  n186 -->|Depends on| n4
  n186 -->|Depends on| n215
  n187 -->|Verifies| n18
  n187 -->|Verifies| n264
  n187 -->|Verifies| n196
  n187 -->|In| n199
  n187 -->|Depends on| n18
  n187 -->|Depends on| n245
  n187 -->|Depends on| n265
  n187 -->|Depends on| n194
  n187 -->|Depends on| n14
  n187 -->|Depends on| n192
  n187 -->|Depends on| n4
  n187 -->|Depends on| n5
  n187 -->|Depends on| n215
  n188 -->|Verifies| n17
  n188 -->|Verifies| n143
  n188 -->|Verifies| n154
  n188 -->|Verifies| n197
  n188 -->|In| n199
  n188 -->|Depends on| n17
  n188 -->|Depends on| n144
  n188 -->|Depends on| n155
  n188 -->|Depends on| n194
  n188 -->|Depends on| n14
  n188 -->|Depends on| n192
  n188 -->|Depends on| n4
  n188 -->|Depends on| n215
  n189 -->|Chooses| n32
  n189 -->|In| n199
  n189 -->|Follows| n62
  n189 -->|Serves| n93
  n190 -->|Verifies| n158
  n190 -->|Verifies| n157
  n190 -->|In| n199
  n190 -->|Depends on| n156
  n190 -->|Depends on| n159
  n190 -->|Depends on| n157
  n190 -->|Depends on| n194
  n190 -->|Depends on| n192
  n190 -->|Depends on| n4
  n191 -->|Verifies| n162
  n191 -->|Verifies| n173
  n191 -->|Verifies| n164
  n191 -->|Verifies| n168
  n191 -->|In| n199
  n191 -->|Depends on| n176
  n191 -->|Depends on| n172
  n191 -->|Depends on| n163
  n191 -->|Depends on| n174
  n191 -->|Depends on| n177
  n191 -->|Depends on| n166
  n191 -->|Depends on| n165
  n191 -->|Depends on| n219
  n191 -->|Depends on| n6
  n191 -->|Depends on| n194
  n191 -->|Depends on| n192
  n192 -->|Written in| n195
  n196 -->|Serves| n93
  n196 -->|Implements| n19
  n196 -->|Depends on| n194
  n197 -->|Serves| n93
  n197 -->|Implements| n20
  n197 -->|Depends on| n194
  n198 -->|Chooses| n197
  n198 -->|Chooses| n196
  n198 -->|In| n199
  n198 -->|Follows| n67
  n198 -->|Serves| n93
  n200 -->|Verifies| n246
  n200 -->|Verifies| n239
  n200 -->|In| n199
  n200 -->|Depends on| n245
  n200 -->|Depends on| n247
  n200 -->|Depends on| n248
  n200 -->|Depends on| n240
  n200 -->|Depends on| n194
  n200 -->|Depends on| n192
  n201 -->|Chooses| n168
  n201 -->|In| n199
  n201 -->|Follows| n62
  n201 -->|Serves| n93
  n202 -->|Serves| n96
  n203 -->|Serves| n96
  n204 -->|Serves| n96
  n205 -->|Serves| n96
  n206 -->|Ships| n213
  n206 -->|Follows the policy| n214
  n207 -->|Serves| n96
  n209 -->|Runs elsewhere| n206
  n209 -->|Its writer's settings| n208
  n210 -->|Serves| n96
  n211 -->|Serves| n96
  n212 -->|Ships| n209
  n214 -->|Its obligations| n205
  n214 -->|Its obligations| n210
  n214 -->|Its obligations| n204
  n214 -->|Its obligations| n211
  n214 -->|Its obligations| n207
  n214 -->|Its obligations| n202
  n214 -->|Its obligations| n203
  n215 -->|Serves| n91
  n216 -->|Serves| n91
  n217 -->|Serves| n91
  n218 -->|Serves| n91
  n219 -->|Serves| n91
  n220 -->|Serves| n91
  n221 -->|Serves| n91
  n222 -->|Serves| n91
  n223 -->|Serves| n91
  n224 -->|Serves| n91
  n226 -->|Serves| n93
  n227 -->|Chooses| n238
  n227 -->|Chooses| n244
  n227 -->|Chooses| n30
  n227 -->|Chooses| n252
  n227 -->|Chooses| n167
  n227 -->|Chooses| n168
  n227 -->|Chooses| n169
  n227 -->|Chooses| n175
  n227 -->|Chooses| n32
  n227 -->|In| n229
  n228 -->|Serves| n93
  n230 -->|Chooses| n72
  n230 -->|In| n225
  n231 -->|Serves| n93
  n231 -->|Applied by| n227
  n231 -->|Applied by| n230
  n232 -->|Serves| n91
  n233 -->|Serves| n91
  n235 -->|Serves| n91
  n236 -->|Serves| n91
  n238 -->|Serves| n93
  n238 -->|Implements| n237
  n238 -->|Depends on| n300
  n238 -->|Depends on| n234
  n238 -->|Depends on| n4
  n239 -->|Implements| n248
  n239 -->|Implements| n240
  n239 -->|Depends on| n4
  n242 -->|Serves| n93
  n242 -->|Depends on| n251
  n242 -->|Depends on| n267
  n242 -->|Depends on| n5
  n242 -->|Depends on| n4
  n243 -->|Serves| n93
  n243 -->|Depends on| n242
  n243 -->|Depends on| n237
  n243 -->|Depends on| n251
  n243 -->|Depends on| n267
  n243 -->|Depends on| n215
  n243 -->|Depends on| n7
  n243 -->|Depends on| n5
  n243 -->|Depends on| n250
  n244 -->|Implements| n262
  n244 -->|Depends on| n215
  n244 -->|Depends on| n243
  n246 -->|Implements| n245
  n246 -->|Implements| n247
  n246 -->|Depends on| n11
  n246 -->|Depends on| n6
  n250 -->|Written in| n241
  n251 -->|Serves| n91
  n252 -->|Implements| n245
  n252 -->|Depends on| n12
  n252 -->|Depends on| n218
  n254 -->|Implements| n262
  n254 -->|Depends on| n216
  n254 -->|Depends on| n215
  n254 -->|Depends on| n7
  n254 -->|Depends on| n243
  n255 -->|Implements| n263
  n255 -->|Depends on| n217
  n255 -->|Depends on| n219
  n255 -->|Depends on| n215
  n255 -->|Depends on| n224
  n256 -->|Serves| n93
  n258 -->|Serves| n91
  n259 -->|Implements| n248
  n259 -->|Uses| n261
  n259 -->|Depends on| n249
  n259 -->|Depends on| n258
  n259 -->|Depends on| n4
  n259 -->|Depends on| n54
  n260 -->|Implements| n253
  n260 -->|Uses| n261
  n260 -->|Depends on| n269
  n264 -->|Serves| n93
  n264 -->|Implements| n263
  n264 -->|Implements| n265
  n264 -->|Depends on| n215
  n264 -->|Depends on| n245
  n268 -->|Serves| n93
  n268 -->|Applied by| n262
  n268 -->|Applied by| n254
  n268 -->|Applied by| n244
  n268 -->|Applied by| n253
  n268 -->|Applied by| n260
  n268 -->|Applied by| n266
  n268 -->|Applied by| n245
  n268 -->|Applied by| n247
  n268 -->|Applied by| n252
  n268 -->|Applied by| n246
  n268 -->|Applied by| n248
  n268 -->|Applied by| n259
  n268 -->|Applied by| n240
  n268 -->|Applied by| n239
  n268 -->|Applied by| n257
  n269 -->|Written in| n241
  n270 -->|Defined by| n295
  n270 -->|Read in| n44
  n270 -->|Depends on| n295
  n271 -->|Defined by| n295
  n271 -->|Read in| n44
  n271 -->|Depends on| n295
  n272 -->|Defined by| n295
  n272 -->|Read in| n44
  n272 -->|Depends on| n295
  n273 -->|Defined by| n295
  n273 -->|Read in| n44
  n273 -->|Depends on| n295
  n274 -->|Defined by| n295
  n274 -->|Read in| n44
  n274 -->|Depends on| n295
  n275 -->|Defined by| n295
  n275 -->|Read in| n44
  n275 -->|Depends on| n295
  n276 -->|Defined by| n295
  n276 -->|Read in| n44
  n276 -->|Depends on| n295
  n277 -->|Defined by| n295
  n277 -->|Read in| n44
  n277 -->|Depends on| n295
  n277 -->|Depends on| n294
  n278 -->|Defined by| n295
  n278 -->|Read in| n44
  n278 -->|Depends on| n295
  n279 -->|Defined by| n295
  n279 -->|Read in| n44
  n279 -->|Depends on| n295
  n280 -->|Defined by| n295
  n280 -->|Read in| n44
  n280 -->|Depends on| n295
  n281 -->|Defined by| n295
  n281 -->|Read in| n44
  n281 -->|Depends on| n295
  n282 -->|Defined by| n295
  n282 -->|Read in| n44
  n282 -->|Depends on| n295
  n283 -->|Defined by| n295
  n283 -->|Read in| n44
  n283 -->|Depends on| n295
  n284 -->|Defined by| n295
  n284 -->|Read in| n44
  n284 -->|Depends on| n295
  n285 -->|Defined by| n295
  n285 -->|Read in| n44
  n285 -->|Depends on| n295
  n285 -->|Depends on| n294
  n286 -->|Defined by| n295
  n286 -->|Read in| n44
  n286 -->|Depends on| n295
  n287 -->|Defined by| n295
  n287 -->|Read in| n44
  n287 -->|Depends on| n295
  n287 -->|Depends on| n4
  n288 -->|Defined by| n295
  n288 -->|Read in| n44
  n288 -->|Depends on| n295
  n289 -->|Defined by| n295
  n289 -->|Read in| n44
  n289 -->|Depends on| n295
  n290 -->|Defined by| n295
  n290 -->|Read in| n44
  n290 -->|Depends on| n295
  n291 -->|Defined by| n295
  n291 -->|Read in| n44
  n291 -->|Depends on| n295
  n292 -->|Defined by| n295
  n292 -->|Read in| n44
  n292 -->|Depends on| n295
  n292 -->|Depends on| n294
  n293 -->|Defined by| n295
  n293 -->|Read in| n44
  n293 -->|Depends on| n295
  n294 -->|Defined by| n295
  n294 -->|Read in| n44
  n294 -->|Depends on| n295
  n296 -->|Defined by| n295
  n296 -->|Read in| n44
  n296 -->|Depends on| n295
  n297 -->|Serves| n91
  n298 -->|Serves| n91
  n299 -->|Serves| n91
  n300 -->|Serves| n91
  n301 -->|Serves| n91
  n302 -->|Serves| n91
  n303 -->|Serves| n91
  n304 -->|Serves| n91
  n305 -->|Serves| n91
  n306 -->|Serves| n91
  n33 -.->|Refines| n6
  n295 -.->|Refines| n235
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
