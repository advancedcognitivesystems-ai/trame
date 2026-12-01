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
    n39["CSS style sheets<br/><small>Language</small>"]:::held
    n40["HTML markup<br/><small>Language</small>"]:::held
    n41["tree-sitter queries<br/><small>Standard</small>"]:::neutral
    n42["TypeScript<br/><small>Language</small>"]:::held
    n43["TypeScript's libraries of types<br/><small>Standard</small>"]:::neutral
    n44["Globals that reach outside<br/><small>Vocabulary</small>"]:::neutral
  end
  subgraph measures["Standard library · Measures"]
    n45["ISO 8601 dates<br/><small>Standard</small>"]:::neutral
    n46["Language tags<br/><small>Standard</small>"]:::neutral
    n47["Ratio<br/><small>Quantity</small>"]:::neutral
    n48["Semantic versioning<br/><small>Standard</small>"]:::neutral
    n49["The language the symbols of units are written in: the same in most languages, as the SI writes them.<br/><small>Decision</small>"]:::neutral
    n50["Time<br/><small>Quantity</small>"]:::neutral
    n51["Units of measure<br/><small>Standard</small>"]:::neutral
    n52["Symbols of units<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Standard library · Packages"]
    n53["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n54["The judgment<br/><small>Package</small>"]:::neutral
    n55["Trame<br/><small>Package</small>"]:::neutral
    n56["The people of the repository<br/><small>Package</small>"]:::neutral
  end
  subgraph patterns["Standard library · Design patterns"]
    n57["Abstract Factory<br/><small>Design pattern</small>"]:::neutral
    n58["Adapter<br/><small>Design pattern</small>"]:::held
    n59["Bridge<br/><small>Design pattern</small>"]:::held
    n60["Command<br/><small>Design pattern</small>"]:::held
    n61["Plugin<br/><small>Design pattern</small>"]:::held
    n62["Repository<br/><small>Design pattern</small>"]:::neutral
    n63["Strategy<br/><small>Design pattern</small>"]:::held
  end
  subgraph platform["Standard library · Platform"]
    n64["Animation frames<br/><small>Port</small>"]:::neutral
    n65["The screen kept awake, in memory<br/><small>Function</small>"]:::held
    n66["The browser's frames<br/><small>Implementation</small>"]:::neutral
    n67["The browser's languages<br/><small>Implementation</small>"]:::neutral
    n68["The browser loads the page<br/><small>Implementation</small>"]:::neutral
    n69["The browser keeps the preferences<br/><small>Implementation</small>"]:::neutral
    n70["The browser's voice<br/><small>Implementation</small>"]:::neutral
    n71["The browser keeps the screen awake<br/><small>Implementation</small>"]:::neutral
    n72["The device's services, as ports<br/><small>Architecture decision</small>"]:::held
    n73["Languages of the device<br/><small>Port</small>"]:::neutral
    n74["Frames turned by hand<br/><small>Function</small>"]:::held
    n75["Preferences kept in memory<br/><small>Function</small>"]:::held
    n76["Loading of a page<br/><small>Port</small>"]:::neutral
    n77["Preferences<br/><small>Port</small>"]:::neutral
    n78["Screen kept awake<br/><small>Port</small>"]:::neutral
    n79["Whether the screen is kept awake<br/><small>Port</small>"]:::neutral
    n80["What was said<br/><small>Port</small>"]:::neutral
    n81["Speech<br/><small>Port</small>"]:::neutral
    n82["A component in a browser starts with its page<br/><small>Architecture decision</small>"]:::neutral
    n83["Time turned by hand<br/><small>Port</small>"]:::neutral
    n84["A voice that writes down<br/><small>Function</small>"]:::held
  end
  subgraph product["Standard library · Product"]
    n85["Who calls, named once<br/><small>Goal</small>"]:::neutral
    n86["Commands chosen, not written again<br/><small>Goal</small>"]:::neutral
    n87["A published value is cited, not copied<br/><small>Goal</small>"]:::neutral
    n88["Known designs, named<br/><small>Goal</small>"]:::neutral
    n89["Ports of the platform, realized once<br/><small>Goal</small>"]:::neutral
    n90["Shared operations instead of literals<br/><small>Goal</small>"]:::neutral
    n91["Rules applied, not written again<br/><small>Goal</small>"]:::neutral
    n92["Versions that hold<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Standard library · Releases"]
    n93["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n94["Version 0.10.0<br/><small>Release</small>"]:::neutral
    n95["Version 0.11.0<br/><small>Release</small>"]:::neutral
    n96["Version 0.11.1<br/><small>Release</small>"]:::neutral
    n97["Version 0.12.0<br/><small>Release</small>"]:::neutral
    n98["Version 0.13.0<br/><small>Release</small>"]:::neutral
    n99["Version 0.14.0<br/><small>Release</small>"]:::neutral
    n100["Version 0.15.0<br/><small>Release</small>"]:::neutral
    n101["Version 0.16.0<br/><small>Release</small>"]:::neutral
    n102["Version 0.17.0<br/><small>Release</small>"]:::neutral
    n103["Version 0.18.0<br/><small>Release</small>"]:::neutral
    n104["Version 0.18.1<br/><small>Release</small>"]:::neutral
    n105["Version 0.19.0<br/><small>Release</small>"]:::neutral
    n106["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n107["Version 0.20.0<br/><small>Release</small>"]:::neutral
    n108["Version 0.21.0<br/><small>Release</small>"]:::neutral
    n109["Version 0.22.0<br/><small>Release</small>"]:::neutral
    n110["Version 0.22.1<br/><small>Release</small>"]:::neutral
    n111["Version 0.22.2<br/><small>Release</small>"]:::neutral
    n112["Version 0.22.3<br/><small>Release</small>"]:::neutral
    n113["Version 0.23.0<br/><small>Release</small>"]:::neutral
    n114["Version 0.24.0<br/><small>Release</small>"]:::neutral
    n115["Version 0.25.0<br/><small>Release</small>"]:::neutral
    n116["Version 0.26.0<br/><small>Release</small>"]:::neutral
    n117["Version 0.27.0<br/><small>Release</small>"]:::neutral
    n118["Version 0.28.0<br/><small>Release</small>"]:::neutral
    n119["Version 0.29.0<br/><small>Release</small>"]:::neutral
    n120["Version 0.29.1<br/><small>Release</small>"]:::neutral
    n121["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n122["Version 0.30.0<br/><small>Release</small>"]:::neutral
    n123["Version 0.31.0<br/><small>Release</small>"]:::neutral
    n124["Version 0.32.0<br/><small>Release</small>"]:::neutral
    n125["Version 0.33.0<br/><small>Release</small>"]:::neutral
    n126["Version 0.34.0<br/><small>Release</small>"]:::neutral
    n127["Version 0.35.0<br/><small>Release</small>"]:::neutral
    n128["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n129["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n130["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n131["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n132["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n133["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph repository["Standard library · Repositories on GitHub"]
    n134["The automatic merge<br/><small>Port</small>"]:::neutral
    n135["The automatic merge, by GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n136["The automatic merge, in a session of Claude Code<br/><small>Implementation</small>"]:::neutral
    n137["The branches<br/><small>Port</small>"]:::neutral
    n138["Branches kept in memory<br/><small>Function</small>"]:::held
    n139["The branches a scenario keeps<br/><small>Port</small>"]:::neutral
    n140["Git's branches<br/><small>Implementation</small>"]:::neutral
    n141["Git's command line<br/><small>Standard</small>"]:::neutral
    n142["GitHub's ways of asking a merge once it holds<br/><small>Standard</small>"]:::neutral
    n143["GitHub's pull requests, by its command line<br/><small>Implementation</small>"]:::neutral
    n144["GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n145["GitHub's API for pull requests<br/><small>Standard</small>"]:::neutral
    n146["GitHub's API for a repository<br/><small>Standard</small>"]:::neutral
    n147["How GitHub merges a pull request<br/><small>Vocabulary</small>"]:::neutral
    n148["Pull requests<br/><small>Port</small>"]:::neutral
    n149["Pull requests kept in memory<br/><small>Function</small>"]:::held
    n150["The pull requests a scenario keeps<br/><small>Port</small>"]:::neutral
    n151["A repository on GitHub<br/><small>Port</small>"]:::neutral
    n152["A repository compared with its settings<br/><small>Function</small>"]:::held
    n153["A repository kept in memory<br/><small>Function</small>"]:::held
    n154["The repositories a scenario keeps<br/><small>Port</small>"]:::neutral
    n155["The parts of a repository's settings<br/><small>Vocabulary</small>"]:::neutral
    n156["A repository is set by its project's graph<br/><small>Architecture decision</small>"]:::held
  end
  subgraph running["Standard library · Running"]
    n157["A clock stopped<br/><small>Function</small>"]:::held
    n158["Serving HTTP<br/><small>Port</small>"]:::neutral
    n159["Lines kept<br/><small>Function</small>"]:::held
    n160["The lines printed<br/><small>Port</small>"]:::neutral
    n161["Printing as it goes<br/><small>Port</small>"]:::neutral
    n162["The machine's clock<br/><small>Implementation</small>"]:::neutral
    n163["The machine's timers<br/><small>Implementation</small>"]:::held
    n164["A server of Node.js<br/><small>Implementation</small>"]:::neutral
    n165["A command that keeps running asks the machine through ports<br/><small>Architecture decision</small>"]:::held
    n166["What a realization of this module says<br/><small>Message catalog</small>"]:::neutral
    n167["The instant of the scenarios<br/><small>Decision</small>"]:::neutral
    n168["A server in memory<br/><small>Function</small>"]:::held
    n169["The server asked<br/><small>Port</small>"]:::neutral
    n170["The standard output<br/><small>Implementation</small>"]:::neutral
    n171["The clock<br/><small>Port</small>"]:::neutral
    n172["Timers<br/><small>Port</small>"]:::neutral
  end
  subgraph scenarios["Standard library · Scenarios"]
    n173["The device, in memory<br/><small>Scenario</small>"]:::held
    n174["Seeded draws keep their promise<br/><small>Scenario</small>"]:::held
    n175["The formats of the scenarios<br/><small>Technical choice</small>"]:::held
    n176["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n177["In memory<br/><small>Technical choice</small>"]:::held
    n178["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n179["The languages read by the engine<br/><small>Scenario</small>"]:::held
    n180["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
    n181["A pull request merged once it holds<br/><small>Scenario</small>"]:::held
    n182["A version carried across the projects<br/><small>Scenario</small>"]:::held
    n183["A pull request opened<br/><small>Scenario</small>"]:::held
    n184["Read by the engine that builds<br/><small>Technical choice</small>"]:::held
    n185["A repository kept in memory<br/><small>Scenario</small>"]:::held
    n186["Running, in memory<br/><small>Scenario</small>"]:::held
    n187["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n188["A command's line, in the scenarios<br/><small>Decision</small>"]:::neutral
    n189["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n190["The language of the library's scenarios<br/><small>Decision</small>"]:::neutral
    n191["How the scenarios' versions are carried<br/><small>Function</small>"]:::held
    n192["How the scenarios' pull requests are opened<br/><small>Function</small>"]:::held
    n193["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n194["Test<br/><small>Environment</small>"]:::neutral
    n195["The tooling, in memory<br/><small>Scenario</small>"]:::held
    n196["Waiting on the machine<br/><small>Technical choice</small>"]:::held
  end
  subgraph sdlc["Standard library · SDLC"]
    n197["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n198["Its data reviewed<br/><small>Obligation</small>"]:::neutral
    n199["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n200["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n201["The next version<br/><small>Shipment</small>"]:::unknown
    n202["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n203["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n204["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n205["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n206["Its rules held<br/><small>Obligation</small>"]:::neutral
    n207["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n208["The standard library<br/><small>Artefact</small>"]:::unknown
    n209["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph system["Standard library · System"]
    n210["Exit status<br/><small>Standard</small>"]:::neutral
    n211["Node.js process arguments<br/><small>Standard</small>"]:::neutral
    n212["Node.js command line and child processes<br/><small>Standard</small>"]:::neutral
    n213["Node.js character encodings<br/><small>Standard</small>"]:::neutral
    n214["Node.js events<br/><small>Standard</small>"]:::neutral
    n215["Node.js module specifiers<br/><small>Standard</small>"]:::neutral
    n216["Node.js process and console<br/><small>Standard</small>"]:::neutral
    n217["npm's command line<br/><small>Standard</small>"]:::neutral
    n218["npm's manifest<br/><small>Standard</small>"]:::neutral
    n219["POSIX signals and errors<br/><small>Standard</small>"]:::neutral
  end
  subgraph taken["Standard library · What it takes"]
    n220["Browser<br/><small>Environment</small>"]:::neutral
    n221["commands<br/><small>Package</small>"]:::neutral
    n222["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n223["documents<br/><small>Package</small>"]:::neutral
    n224["Local<br/><small>Environment</small>"]:::neutral
    n225["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n226["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph text["Standard library · Text"]
    n227["Positions in a file<br/><small>Standard</small>"]:::neutral
    n228["Characters that do not show<br/><small>Standard</small>"]:::neutral
    n229["JSON formatting<br/><small>Decision</small>"]:::neutral
    n230["Text file<br/><small>Standard</small>"]:::neutral
    n231["Unified differences<br/><small>Standard</small>"]:::neutral
  end
  subgraph tooling["Standard library · Tooling"]
    n232["Formats of an answer<br/><small>Port</small>"]:::neutral
    n233["Documents in JSON<br/><small>Function</small>"]:::held
    n234["A browser kept in memory<br/><small>Function</small>"]:::held
    n235["Browser script<br/><small>Port</small>"]:::neutral
    n236["The language the library's commands and tools speak in.<br/><small>Decision</small>"]:::neutral
    n237["A command's line, read<br/><small>Function</small>"]:::held
    n238["Commands, their lines read and their answers written<br/><small>Function</small>"]:::held
    n239["Commands run in the engine<br/><small>Implementation</small>"]:::neutral
    n240["Project files<br/><small>Port</small>"]:::neutral
    n241["Files kept in memory<br/><small>Function</small>"]:::held
    n242["Files written<br/><small>Port</small>"]:::neutral
    n243["Headless browser<br/><small>Port</small>"]:::neutral
    n244["Chromium without a screen<br/><small>Decision</small>"]:::neutral
    n245["What std's exposures say of a line<br/><small>Message catalog</small>"]:::neutral
    n246["Long options<br/><small>Standard</small>"]:::neutral
    n247["The machine's files<br/><small>Implementation</small>"]:::neutral
    n248["What the machine must also have<br/><small>Port</small>"]:::neutral
    n249["Node's command line<br/><small>Implementation</small>"]:::neutral
    n250["Programs run by Node<br/><small>Implementation</small>"]:::neutral
    n251["Where a package comes from<br/><small>Vocabulary</small>"]:::neutral
    n252["Where a package comes from<br/><small>Port</small>"]:::neutral
    n253["Playwright's API<br/><small>Standard</small>"]:::neutral
    n254["Chromium, driven by Playwright<br/><small>Implementation</small>"]:::neutral
    n255["Playwright's browser, installed<br/><small>Implementation</small>"]:::neutral
    n256["Playwright<br/><small>Package</small>"]:::held
    n257["Commands of a program<br/><small>Port</small>"]:::neutral
    n258["Programs run<br/><small>Port</small>"]:::neutral
    n259["Programs run in memory<br/><small>Function</small>"]:::held
    n260["The programs a scenario keeps: the file it says a program writes is written when that program runs.<br/><small>Port</small>"]:::neutral
    n261["What repairs a project<br/><small>Port</small>"]:::neutral
    n262["The options of every command<br/><small>Decision</small>"]:::neutral
    n263["The SDLC's tooling is realized once<br/><small>Architecture decision</small>"]:::held
    n264["What the library's tools say<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph typescript["Standard library · TypeScript"]
    n265["List on several lines<br/><small>Syntax element</small>"]:::held
    n266["Type assertion<br/><small>Syntax element</small>"]:::held
    n267["Assignment<br/><small>Syntax element</small>"]:::held
    n268["Async function of a block<br/><small>Syntax element</small>"]:::held
    n269["Waiting<br/><small>Syntax element</small>"]:::held
    n270["Call<br/><small>Syntax element</small>"]:::held
    n271["Constant<br/><small>Syntax element</small>"]:::held
    n272["Default import<br/><small>Syntax element</small>"]:::held
    n273["Documentation comment<br/><small>Syntax element</small>"]:::held
    n274["Export<br/><small>Syntax element</small>"]:::held
    n275["Condition<br/><small>Syntax element</small>"]:::held
    n276["List on one line<br/><small>Syntax element</small>"]:::held
    n277["Comment<br/><small>Syntax element</small>"]:::held
    n278["Property access<br/><small>Syntax element</small>"]:::held
    n279["Title of a module<br/><small>Syntax element</small>"]:::held
    n280["Import of names<br/><small>Syntax element</small>"]:::held
    n281["Object on several lines<br/><small>Syntax element</small>"]:::held
    n282["Object<br/><small>Syntax element</small>"]:::held
    n283["Object type<br/><small>Syntax element</small>"]:::held
    n284["Optional property access<br/><small>Syntax element</small>"]:::held
    n285["Optional property of a type<br/><small>Syntax element</small>"]:::held
    n286["Group<br/><small>Syntax element</small>"]:::held
    n287["Property<br/><small>Syntax element</small>"]:::held
    n288["Strict inequality<br/><small>Syntax element</small>"]:::held
    n289["Text<br/><small>Syntax element</small>"]:::held
    n290["The syntax of the programs written in TypeScript<br/><small>Standard</small>"]:::neutral
    n291["Union type<br/><small>Syntax element</small>"]:::held
  end
  subgraph web["Standard library · Web"]
    n292["CSSOM View<br/><small>Standard</small>"]:::neutral
    n293["HTTP<br/><small>Standard</small>"]:::neutral
    n294["Media Queries Level 5<br/><small>Standard</small>"]:::neutral
    n295["Media types<br/><small>Standard</small>"]:::neutral
    n296["Screen Wake Lock API<br/><small>Standard</small>"]:::neutral
    n297["Server-sent events<br/><small>Standard</small>"]:::neutral
    n298["UI events<br/><small>Standard</small>"]:::neutral
    n299["URI<br/><small>Standard</small>"]:::neutral
    n300["Web Audio API<br/><small>Standard</small>"]:::neutral
    n301["Web Speech API<br/><small>Standard</small>"]:::neutral
  end
  n0 -->|Serves| n85
  n1 -->|Serves| n85
  n2 -->|Serves| n85
  n3 -->|Serves| n85
  n4 -->|Serves| n90
  n5 -->|Serves| n90
  n5 -->|Depends on| n21
  n5 -->|Depends on| n4
  n6 -->|Serves| n90
  n6 -->|Depends on| n5
  n7 -->|Serves| n90
  n7 -->|Depends on| n23
  n8 -->|Serves| n87
  n9 -->|Serves| n87
  n10 -->|Serves| n87
  n11 -->|Serves| n90
  n11 -->|Depends on| n9
  n11 -->|Depends on| n10
  n11 -->|Depends on| n21
  n11 -->|Depends on| n4
  n12 -->|Serves| n87
  n13 -->|Serves| n86
  n13 -->|Applied by| n15
  n13 -->|Applied by| n17
  n13 -->|Applied by| n16
  n13 -->|Applied by| n18
  n13 -->|Applied by| n60
  n14 -->|Written in| n236
  n15 -->|Depends on| n257
  n16 -->|Serves| n86
  n16 -->|Part of| n15
  n16 -->|For| n2
  n16 -->|Depends on| n20
  n16 -->|Depends on| n137
  n16 -->|Depends on| n148
  n16 -->|Depends on| n14
  n16 -->|Depends on| n210
  n16 -->|Depends on| n4
  n16 -->|Depends on| n219
  n16 -->|Depends on| n6
  n16 -->|Depends on| n7
  n17 -->|Serves| n86
  n17 -->|Part of| n15
  n17 -->|For| n2
  n17 -->|Depends on| n20
  n17 -->|Depends on| n137
  n17 -->|Depends on| n148
  n17 -->|Depends on| n14
  n17 -->|Depends on| n210
  n17 -->|Depends on| n4
  n17 -->|Depends on| n219
  n17 -->|Depends on| n6
  n18 -->|Serves| n86
  n18 -->|Part of| n15
  n18 -->|For| n2
  n18 -->|Depends on| n19
  n18 -->|Depends on| n240
  n18 -->|Depends on| n258
  n18 -->|Depends on| n14
  n18 -->|Depends on| n210
  n18 -->|Depends on| n5
  n18 -->|Depends on| n219
  n18 -->|Depends on| n6
  n21 -->|Serves| n87
  n22 -->|Serves| n87
  n23 -->|Serves| n87
  n24 -->|Serves| n87
  n25 -->|Serves| n87
  n26 -->|Serves| n89
  n26 -->|Applied by| n34
  n26 -->|Applied by| n31
  n26 -->|Applied by| n30
  n26 -->|Applied by| n29
  n26 -->|Applied by| n28
  n26 -->|Applied by| n32
  n27 -->|Written in| n236
  n29 -->|Implements| n34
  n29 -->|Depends on| n31
  n29 -->|Depends on| n27
  n30 -->|Implements| n34
  n30 -->|Depends on| n27
  n32 -->|Implements| n28
  n32 -->|Depends on| n27
  n33 -->|Serves| n87
  n35 -->|Serves| n87
  n36 -->|Serves| n87
  n37 -->|Serves| n87
  n38 -->|Serves| n87
  n39 -->|Defined by| n36
  n39 -->|Queries written in| n41
  n39 -->|Read by| n28
  n40 -->|Defined by| n37
  n40 -->|Queries written in| n41
  n40 -->|Read by| n28
  n42 -->|Defined by| n21
  n42 -->|Queries written in| n41
  n42 -->|Read by| n28
  n42 -->|Watches the globals| n44
  n43 -->|Serves| n87
  n45 -->|Serves| n87
  n46 -->|Serves| n87
  n47 -->|Written with| n52
  n47 -->|Serves| n87
  n48 -->|Serves| n87
  n50 -->|Written with| n52
  n50 -->|Serves| n87
  n51 -->|Serves| n87
  n52 -->|Written in| n49
  n53 -->|Serves| n92
  n54 -->|Serves| n92
  n55 -->|Serves| n89
  n56 -->|Serves| n92
  n57 -->|Serves| n88
  n58 -->|Serves| n88
  n59 -->|Serves| n88
  n60 -->|Serves| n88
  n61 -->|Serves| n88
  n62 -->|Serves| n88
  n63 -->|Serves| n88
  n65 -->|Implements| n78
  n65 -->|Implements| n79
  n66 -->|Implements| n64
  n66 -->|Depends on| n50
  n67 -->|Implements| n73
  n68 -->|Implements| n76
  n68 -->|Depends on| n298
  n69 -->|Implements| n77
  n70 -->|Implements| n81
  n70 -->|Depends on| n46
  n70 -->|Depends on| n301
  n71 -->|Implements| n78
  n71 -->|Depends on| n296
  n72 -->|Serves| n89
  n72 -->|Applied by| n77
  n72 -->|Applied by| n69
  n72 -->|Applied by| n75
  n72 -->|Applied by| n73
  n72 -->|Applied by| n67
  n72 -->|Applied by| n81
  n72 -->|Applied by| n70
  n72 -->|Applied by| n84
  n72 -->|Applied by| n80
  n72 -->|Applied by| n78
  n72 -->|Applied by| n71
  n72 -->|Applied by| n65
  n72 -->|Applied by| n79
  n72 -->|Applied by| n64
  n72 -->|Applied by| n66
  n72 -->|Applied by| n74
  n72 -->|Applied by| n83
  n74 -->|Implements| n64
  n74 -->|Implements| n83
  n74 -->|Depends on| n4
  n75 -->|Implements| n77
  n82 -->|Serves| n89
  n82 -->|Applied by| n76
  n82 -->|Applied by| n68
  n84 -->|Implements| n81
  n84 -->|Implements| n80
  n93 -->|Serves| n87
  n93 -->|Serves| n88
  n93 -->|Serves| n89
  n93 -->|Serves| n90
  n94 -->|Serves| n87
  n94 -->|Serves| n88
  n94 -->|Serves| n89
  n94 -->|Serves| n90
  n94 -->|Serves| n91
  n95 -->|Serves| n87
  n95 -->|Serves| n88
  n95 -->|Serves| n89
  n95 -->|Serves| n90
  n95 -->|Serves| n91
  n96 -->|Serves| n87
  n96 -->|Serves| n88
  n96 -->|Serves| n89
  n96 -->|Serves| n90
  n96 -->|Serves| n91
  n97 -->|Serves| n87
  n97 -->|Serves| n88
  n97 -->|Serves| n89
  n97 -->|Serves| n90
  n97 -->|Serves| n91
  n98 -->|Serves| n87
  n98 -->|Serves| n88
  n98 -->|Serves| n89
  n98 -->|Serves| n90
  n98 -->|Serves| n91
  n99 -->|Serves| n87
  n99 -->|Serves| n88
  n99 -->|Serves| n89
  n99 -->|Serves| n90
  n99 -->|Serves| n91
  n100 -->|Serves| n87
  n100 -->|Serves| n88
  n100 -->|Serves| n89
  n100 -->|Serves| n90
  n100 -->|Serves| n91
  n101 -->|Serves| n87
  n101 -->|Serves| n88
  n101 -->|Serves| n89
  n101 -->|Serves| n90
  n101 -->|Serves| n91
  n101 -->|Serves| n92
  n102 -->|Serves| n87
  n102 -->|Serves| n88
  n102 -->|Serves| n89
  n102 -->|Serves| n90
  n102 -->|Serves| n91
  n102 -->|Serves| n92
  n103 -->|Serves| n87
  n103 -->|Serves| n88
  n103 -->|Serves| n89
  n103 -->|Serves| n90
  n103 -->|Serves| n91
  n103 -->|Serves| n92
  n104 -->|Serves| n87
  n104 -->|Serves| n88
  n104 -->|Serves| n89
  n104 -->|Serves| n90
  n104 -->|Serves| n91
  n104 -->|Serves| n92
  n105 -->|Serves| n87
  n105 -->|Serves| n88
  n105 -->|Serves| n89
  n105 -->|Serves| n90
  n105 -->|Serves| n91
  n105 -->|Serves| n92
  n106 -->|Serves| n87
  n106 -->|Serves| n88
  n106 -->|Serves| n89
  n106 -->|Serves| n90
  n107 -->|Serves| n87
  n107 -->|Serves| n88
  n107 -->|Serves| n89
  n107 -->|Serves| n90
  n107 -->|Serves| n91
  n107 -->|Serves| n92
  n108 -->|Serves| n87
  n108 -->|Serves| n88
  n108 -->|Serves| n89
  n108 -->|Serves| n90
  n108 -->|Serves| n91
  n108 -->|Serves| n92
  n109 -->|Serves| n86
  n109 -->|Serves| n87
  n109 -->|Serves| n88
  n109 -->|Serves| n89
  n109 -->|Serves| n90
  n109 -->|Serves| n91
  n109 -->|Serves| n92
  n110 -->|Serves| n86
  n110 -->|Serves| n87
  n110 -->|Serves| n88
  n110 -->|Serves| n89
  n110 -->|Serves| n90
  n110 -->|Serves| n91
  n110 -->|Serves| n92
  n111 -->|Serves| n86
  n111 -->|Serves| n87
  n111 -->|Serves| n88
  n111 -->|Serves| n89
  n111 -->|Serves| n90
  n111 -->|Serves| n91
  n111 -->|Serves| n92
  n112 -->|Serves| n86
  n112 -->|Serves| n87
  n112 -->|Serves| n88
  n112 -->|Serves| n89
  n112 -->|Serves| n90
  n112 -->|Serves| n91
  n112 -->|Serves| n92
  n113 -->|Serves| n86
  n113 -->|Serves| n87
  n113 -->|Serves| n88
  n113 -->|Serves| n89
  n113 -->|Serves| n90
  n113 -->|Serves| n91
  n113 -->|Serves| n92
  n114 -->|Serves| n86
  n114 -->|Serves| n87
  n114 -->|Serves| n88
  n114 -->|Serves| n89
  n114 -->|Serves| n90
  n114 -->|Serves| n91
  n114 -->|Serves| n92
  n115 -->|Serves| n86
  n115 -->|Serves| n87
  n115 -->|Serves| n88
  n115 -->|Serves| n89
  n115 -->|Serves| n90
  n115 -->|Serves| n91
  n115 -->|Serves| n92
  n116 -->|Serves| n86
  n116 -->|Serves| n87
  n116 -->|Serves| n88
  n116 -->|Serves| n89
  n116 -->|Serves| n90
  n116 -->|Serves| n91
  n116 -->|Serves| n92
  n117 -->|Serves| n86
  n117 -->|Serves| n87
  n117 -->|Serves| n88
  n117 -->|Serves| n89
  n117 -->|Serves| n90
  n117 -->|Serves| n91
  n117 -->|Serves| n92
  n118 -->|Serves| n86
  n118 -->|Serves| n87
  n118 -->|Serves| n88
  n118 -->|Serves| n89
  n118 -->|Serves| n90
  n118 -->|Serves| n91
  n118 -->|Serves| n92
  n119 -->|Serves| n86
  n119 -->|Serves| n87
  n119 -->|Serves| n88
  n119 -->|Serves| n89
  n119 -->|Serves| n90
  n119 -->|Serves| n91
  n119 -->|Serves| n92
  n120 -->|Serves| n86
  n120 -->|Serves| n87
  n120 -->|Serves| n88
  n120 -->|Serves| n89
  n120 -->|Serves| n90
  n120 -->|Serves| n91
  n120 -->|Serves| n92
  n121 -->|Serves| n87
  n121 -->|Serves| n88
  n121 -->|Serves| n89
  n121 -->|Serves| n90
  n122 -->|Serves| n86
  n122 -->|Serves| n87
  n122 -->|Serves| n88
  n122 -->|Serves| n89
  n122 -->|Serves| n90
  n122 -->|Serves| n91
  n122 -->|Serves| n92
  n123 -->|Serves| n86
  n123 -->|Serves| n87
  n123 -->|Serves| n88
  n123 -->|Serves| n89
  n123 -->|Serves| n90
  n123 -->|Serves| n91
  n123 -->|Serves| n92
  n124 -->|Serves| n86
  n124 -->|Serves| n87
  n124 -->|Serves| n88
  n124 -->|Serves| n89
  n124 -->|Serves| n90
  n124 -->|Serves| n91
  n124 -->|Serves| n92
  n125 -->|Serves| n86
  n125 -->|Serves| n87
  n125 -->|Serves| n88
  n125 -->|Serves| n89
  n125 -->|Serves| n90
  n125 -->|Serves| n91
  n125 -->|Serves| n92
  n126 -->|Serves| n86
  n126 -->|Serves| n87
  n126 -->|Serves| n88
  n126 -->|Serves| n89
  n126 -->|Serves| n90
  n126 -->|Serves| n91
  n126 -->|Serves| n92
  n127 -->|Serves| n85
  n127 -->|Serves| n86
  n127 -->|Serves| n87
  n127 -->|Serves| n88
  n127 -->|Serves| n89
  n127 -->|Serves| n90
  n127 -->|Serves| n91
  n127 -->|Serves| n92
  n128 -->|Serves| n87
  n128 -->|Serves| n88
  n128 -->|Serves| n89
  n128 -->|Serves| n90
  n129 -->|Serves| n87
  n129 -->|Serves| n88
  n129 -->|Serves| n89
  n129 -->|Serves| n90
  n130 -->|Serves| n87
  n130 -->|Serves| n88
  n130 -->|Serves| n89
  n130 -->|Serves| n90
  n131 -->|Serves| n87
  n131 -->|Serves| n88
  n131 -->|Serves| n89
  n131 -->|Serves| n90
  n132 -->|Serves| n87
  n132 -->|Serves| n88
  n132 -->|Serves| n89
  n132 -->|Serves| n90
  n132 -->|Serves| n91
  n133 -->|Serves| n87
  n133 -->|Serves| n88
  n133 -->|Serves| n89
  n133 -->|Serves| n90
  n133 -->|Serves| n91
  n135 -->|Implements| n134
  n135 -->|Depends on| n142
  n135 -->|Depends on| n146
  n135 -->|Depends on| n147
  n135 -->|Depends on| n212
  n135 -->|Depends on| n214
  n135 -->|Depends on| n210
  n136 -->|Implements| n134
  n136 -->|Depends on| n142
  n136 -->|Depends on| n146
  n136 -->|Depends on| n145
  n136 -->|Depends on| n212
  n136 -->|Depends on| n214
  n136 -->|Depends on| n210
  n136 -->|Depends on| n6
  n138 -->|Serves| n89
  n138 -->|Implements| n137
  n138 -->|Implements| n139
  n140 -->|Implements| n137
  n140 -->|Depends on| n141
  n140 -->|Depends on| n212
  n140 -->|Depends on| n214
  n140 -->|Depends on| n210
  n140 -->|Depends on| n6
  n140 -->|Depends on| n230
  n141 -->|Serves| n87
  n142 -->|Serves| n87
  n143 -->|Implements| n148
  n143 -->|Depends on| n146
  n143 -->|Depends on| n145
  n143 -->|Depends on| n212
  n143 -->|Depends on| n214
  n143 -->|Depends on| n210
  n143 -->|Depends on| n6
  n143 -->|Depends on| n7
  n143 -->|Depends on| n134
  n144 -->|Implements| n151
  n144 -->|Depends on| n146
  n144 -->|Depends on| n212
  n144 -->|Depends on| n214
  n144 -->|Depends on| n210
  n144 -->|Depends on| n147
  n144 -->|Depends on| n6
  n144 -->|Depends on| n7
  n145 -->|Serves| n87
  n146 -->|Serves| n87
  n147 -->|Serves| n87
  n149 -->|Serves| n89
  n149 -->|Implements| n148
  n149 -->|Implements| n150
  n149 -->|Depends on| n146
  n149 -->|Depends on| n145
  n149 -->|Depends on| n6
  n152 -->|Serves| n89
  n152 -->|Depends on| n155
  n153 -->|Serves| n89
  n153 -->|Implements| n151
  n153 -->|Implements| n154
  n155 -->|Serves| n89
  n156 -->|Serves| n89
  n156 -->|Applied by| n147
  n156 -->|Applied by| n155
  n156 -->|Applied by| n152
  n156 -->|Applied by| n151
  n156 -->|Applied by| n144
  n156 -->|Applied by| n154
  n156 -->|Applied by| n153
  n157 -->|Serves| n89
  n157 -->|Implements| n171
  n157 -->|Depends on| n167
  n159 -->|Serves| n89
  n159 -->|Implements| n161
  n159 -->|Implements| n160
  n162 -->|Implements| n171
  n163 -->|Implements| n172
  n164 -->|Implements| n158
  n165 -->|Serves| n89
  n165 -->|Applied by| n171
  n165 -->|Applied by| n172
  n165 -->|Applied by| n158
  n165 -->|Applied by| n161
  n165 -->|Applied by| n162
  n165 -->|Applied by| n163
  n165 -->|Applied by| n164
  n165 -->|Applied by| n170
  n165 -->|Applied by| n157
  n165 -->|Applied by| n168
  n165 -->|Applied by| n159
  n166 -->|Written in| n236
  n168 -->|Serves| n89
  n168 -->|Implements| n158
  n168 -->|Implements| n169
  n168 -->|Depends on| n214
  n168 -->|Depends on| n293
  n168 -->|Depends on| n6
  n168 -->|Depends on| n166
  n170 -->|Implements| n161
  n173 -->|Verifies| n75
  n173 -->|Verifies| n84
  n173 -->|Verifies| n65
  n173 -->|Verifies| n74
  n173 -->|In| n194
  n173 -->|Depends on| n77
  n173 -->|Depends on| n81
  n173 -->|Depends on| n80
  n173 -->|Depends on| n78
  n173 -->|Depends on| n79
  n173 -->|Depends on| n64
  n173 -->|Depends on| n83
  n173 -->|Depends on| n189
  n173 -->|Depends on| n4
  n173 -->|Depends on| n187
  n174 -->|Verifies| n11
  n174 -->|In| n194
  n174 -->|Depends on| n11
  n174 -->|Depends on| n189
  n174 -->|Depends on| n4
  n174 -->|Depends on| n187
  n175 -->|Chooses| n233
  n175 -->|In| n194
  n175 -->|Follows| n61
  n175 -->|Serves| n89
  n176 -->|Serves| n89
  n176 -->|Applied by| n177
  n176 -->|Applied by| n196
  n176 -->|Applied by| n193
  n176 -->|Applied by| n178
  n176 -->|Applied by| n184
  n176 -->|Applied by| n175
  n177 -->|Chooses| n75
  n177 -->|Chooses| n84
  n177 -->|Chooses| n65
  n177 -->|Chooses| n74
  n177 -->|Chooses| n241
  n177 -->|Chooses| n234
  n177 -->|Chooses| n153
  n177 -->|Chooses| n138
  n177 -->|Chooses| n149
  n177 -->|Chooses| n259
  n177 -->|Chooses| n157
  n177 -->|Chooses| n168
  n177 -->|Chooses| n159
  n177 -->|In| n194
  n177 -->|Follows| n63
  n177 -->|Serves| n89
  n178 -->|In| n194
  n178 -->|Follows| n63
  n178 -->|Serves| n89
  n179 -->|Verifies| n32
  n179 -->|In| n194
  n179 -->|Depends on| n28
  n179 -->|Depends on| n40
  n179 -->|Depends on| n39
  n179 -->|Depends on| n42
  n179 -->|Depends on| n4
  n179 -->|Depends on| n189
  n179 -->|Depends on| n187
  n180 -->|Verifies| n238
  n180 -->|Verifies| n237
  n180 -->|Verifies| n233
  n180 -->|In| n194
  n180 -->|Depends on| n238
  n180 -->|Depends on| n237
  n180 -->|Depends on| n188
  n180 -->|Depends on| n229
  n180 -->|Depends on| n246
  n180 -->|Depends on| n262
  n180 -->|Depends on| n210
  n180 -->|Depends on| n245
  n180 -->|Depends on| n187
  n181 -->|Verifies| n16
  n181 -->|Verifies| n17
  n181 -->|Verifies| n138
  n181 -->|Verifies| n149
  n181 -->|Verifies| n192
  n181 -->|In| n194
  n181 -->|Depends on| n17
  n181 -->|Depends on| n16
  n181 -->|Depends on| n139
  n181 -->|Depends on| n150
  n181 -->|Depends on| n189
  n181 -->|Depends on| n14
  n181 -->|Depends on| n187
  n181 -->|Depends on| n4
  n181 -->|Depends on| n210
  n182 -->|Verifies| n18
  n182 -->|Verifies| n259
  n182 -->|Verifies| n191
  n182 -->|In| n194
  n182 -->|Depends on| n18
  n182 -->|Depends on| n240
  n182 -->|Depends on| n260
  n182 -->|Depends on| n189
  n182 -->|Depends on| n14
  n182 -->|Depends on| n187
  n182 -->|Depends on| n4
  n182 -->|Depends on| n5
  n182 -->|Depends on| n210
  n183 -->|Verifies| n17
  n183 -->|Verifies| n138
  n183 -->|Verifies| n149
  n183 -->|Verifies| n192
  n183 -->|In| n194
  n183 -->|Depends on| n17
  n183 -->|Depends on| n139
  n183 -->|Depends on| n150
  n183 -->|Depends on| n189
  n183 -->|Depends on| n14
  n183 -->|Depends on| n187
  n183 -->|Depends on| n4
  n183 -->|Depends on| n210
  n184 -->|Chooses| n32
  n184 -->|In| n194
  n184 -->|Follows| n58
  n184 -->|Serves| n89
  n185 -->|Verifies| n153
  n185 -->|Verifies| n152
  n185 -->|In| n194
  n185 -->|Depends on| n151
  n185 -->|Depends on| n154
  n185 -->|Depends on| n152
  n185 -->|Depends on| n189
  n185 -->|Depends on| n187
  n185 -->|Depends on| n4
  n186 -->|Verifies| n157
  n186 -->|Verifies| n168
  n186 -->|Verifies| n159
  n186 -->|Verifies| n163
  n186 -->|In| n194
  n186 -->|Depends on| n171
  n186 -->|Depends on| n167
  n186 -->|Depends on| n158
  n186 -->|Depends on| n169
  n186 -->|Depends on| n172
  n186 -->|Depends on| n161
  n186 -->|Depends on| n160
  n186 -->|Depends on| n214
  n186 -->|Depends on| n6
  n186 -->|Depends on| n189
  n186 -->|Depends on| n187
  n187 -->|Written in| n190
  n191 -->|Serves| n89
  n191 -->|Implements| n19
  n191 -->|Depends on| n189
  n192 -->|Serves| n89
  n192 -->|Implements| n20
  n192 -->|Depends on| n189
  n193 -->|Chooses| n192
  n193 -->|Chooses| n191
  n193 -->|In| n194
  n193 -->|Follows| n63
  n193 -->|Serves| n89
  n195 -->|Verifies| n241
  n195 -->|Verifies| n234
  n195 -->|In| n194
  n195 -->|Depends on| n240
  n195 -->|Depends on| n242
  n195 -->|Depends on| n243
  n195 -->|Depends on| n235
  n195 -->|Depends on| n189
  n195 -->|Depends on| n187
  n196 -->|Chooses| n163
  n196 -->|In| n194
  n196 -->|Follows| n58
  n196 -->|Serves| n89
  n197 -->|Serves| n92
  n198 -->|Serves| n92
  n199 -->|Serves| n92
  n200 -->|Serves| n92
  n201 -->|Ships| n208
  n201 -->|Follows the policy| n209
  n202 -->|Serves| n92
  n204 -->|Runs elsewhere| n201
  n204 -->|Its writer's settings| n203
  n205 -->|Serves| n92
  n206 -->|Serves| n92
  n207 -->|Ships| n204
  n209 -->|Its obligations| n200
  n209 -->|Its obligations| n205
  n209 -->|Its obligations| n199
  n209 -->|Its obligations| n206
  n209 -->|Its obligations| n202
  n209 -->|Its obligations| n197
  n209 -->|Its obligations| n198
  n210 -->|Serves| n87
  n211 -->|Serves| n87
  n212 -->|Serves| n87
  n213 -->|Serves| n87
  n214 -->|Serves| n87
  n215 -->|Serves| n87
  n216 -->|Serves| n87
  n217 -->|Serves| n87
  n218 -->|Serves| n87
  n219 -->|Serves| n87
  n221 -->|Serves| n89
  n222 -->|Chooses| n233
  n222 -->|Chooses| n239
  n222 -->|Chooses| n30
  n222 -->|Chooses| n247
  n222 -->|Chooses| n162
  n222 -->|Chooses| n163
  n222 -->|Chooses| n164
  n222 -->|Chooses| n170
  n222 -->|Chooses| n32
  n222 -->|In| n224
  n223 -->|Serves| n89
  n225 -->|Chooses| n68
  n225 -->|In| n220
  n226 -->|Serves| n89
  n226 -->|Applied by| n222
  n226 -->|Applied by| n225
  n227 -->|Serves| n87
  n228 -->|Serves| n87
  n230 -->|Serves| n87
  n231 -->|Serves| n87
  n233 -->|Serves| n89
  n233 -->|Implements| n232
  n233 -->|Depends on| n295
  n233 -->|Depends on| n229
  n233 -->|Depends on| n4
  n234 -->|Implements| n243
  n234 -->|Implements| n235
  n234 -->|Depends on| n4
  n237 -->|Serves| n89
  n237 -->|Depends on| n246
  n237 -->|Depends on| n262
  n237 -->|Depends on| n5
  n237 -->|Depends on| n4
  n238 -->|Serves| n89
  n238 -->|Depends on| n237
  n238 -->|Depends on| n232
  n238 -->|Depends on| n246
  n238 -->|Depends on| n262
  n238 -->|Depends on| n210
  n238 -->|Depends on| n7
  n238 -->|Depends on| n5
  n238 -->|Depends on| n245
  n239 -->|Implements| n257
  n239 -->|Depends on| n210
  n239 -->|Depends on| n238
  n241 -->|Implements| n240
  n241 -->|Implements| n242
  n241 -->|Depends on| n11
  n241 -->|Depends on| n6
  n245 -->|Written in| n236
  n246 -->|Serves| n87
  n247 -->|Implements| n240
  n247 -->|Depends on| n12
  n247 -->|Depends on| n213
  n249 -->|Implements| n257
  n249 -->|Depends on| n211
  n249 -->|Depends on| n210
  n249 -->|Depends on| n7
  n249 -->|Depends on| n238
  n250 -->|Implements| n258
  n250 -->|Depends on| n212
  n250 -->|Depends on| n214
  n250 -->|Depends on| n210
  n250 -->|Depends on| n219
  n251 -->|Serves| n89
  n253 -->|Serves| n87
  n254 -->|Implements| n243
  n254 -->|Uses| n256
  n254 -->|Depends on| n244
  n254 -->|Depends on| n253
  n254 -->|Depends on| n4
  n254 -->|Depends on| n50
  n255 -->|Implements| n248
  n255 -->|Uses| n256
  n255 -->|Depends on| n264
  n259 -->|Serves| n89
  n259 -->|Implements| n258
  n259 -->|Implements| n260
  n259 -->|Depends on| n210
  n259 -->|Depends on| n240
  n263 -->|Serves| n89
  n263 -->|Applied by| n257
  n263 -->|Applied by| n249
  n263 -->|Applied by| n239
  n263 -->|Applied by| n248
  n263 -->|Applied by| n255
  n263 -->|Applied by| n261
  n263 -->|Applied by| n240
  n263 -->|Applied by| n242
  n263 -->|Applied by| n247
  n263 -->|Applied by| n241
  n263 -->|Applied by| n243
  n263 -->|Applied by| n254
  n263 -->|Applied by| n235
  n263 -->|Applied by| n234
  n263 -->|Applied by| n252
  n264 -->|Written in| n236
  n265 -->|Defined by| n290
  n265 -->|Read in| n42
  n265 -->|Depends on| n290
  n266 -->|Defined by| n290
  n266 -->|Read in| n42
  n266 -->|Depends on| n290
  n267 -->|Defined by| n290
  n267 -->|Read in| n42
  n267 -->|Depends on| n290
  n268 -->|Defined by| n290
  n268 -->|Read in| n42
  n268 -->|Depends on| n290
  n269 -->|Defined by| n290
  n269 -->|Read in| n42
  n269 -->|Depends on| n290
  n270 -->|Defined by| n290
  n270 -->|Read in| n42
  n270 -->|Depends on| n290
  n271 -->|Defined by| n290
  n271 -->|Read in| n42
  n271 -->|Depends on| n290
  n272 -->|Defined by| n290
  n272 -->|Read in| n42
  n272 -->|Depends on| n290
  n272 -->|Depends on| n289
  n273 -->|Defined by| n290
  n273 -->|Read in| n42
  n273 -->|Depends on| n290
  n274 -->|Defined by| n290
  n274 -->|Read in| n42
  n274 -->|Depends on| n290
  n275 -->|Defined by| n290
  n275 -->|Read in| n42
  n275 -->|Depends on| n290
  n276 -->|Defined by| n290
  n276 -->|Read in| n42
  n276 -->|Depends on| n290
  n277 -->|Defined by| n290
  n277 -->|Read in| n42
  n277 -->|Depends on| n290
  n278 -->|Defined by| n290
  n278 -->|Read in| n42
  n278 -->|Depends on| n290
  n279 -->|Defined by| n290
  n279 -->|Read in| n42
  n279 -->|Depends on| n290
  n280 -->|Defined by| n290
  n280 -->|Read in| n42
  n280 -->|Depends on| n290
  n280 -->|Depends on| n289
  n281 -->|Defined by| n290
  n281 -->|Read in| n42
  n281 -->|Depends on| n290
  n282 -->|Defined by| n290
  n282 -->|Read in| n42
  n282 -->|Depends on| n290
  n282 -->|Depends on| n4
  n283 -->|Defined by| n290
  n283 -->|Read in| n42
  n283 -->|Depends on| n290
  n284 -->|Defined by| n290
  n284 -->|Read in| n42
  n284 -->|Depends on| n290
  n285 -->|Defined by| n290
  n285 -->|Read in| n42
  n285 -->|Depends on| n290
  n286 -->|Defined by| n290
  n286 -->|Read in| n42
  n286 -->|Depends on| n290
  n287 -->|Defined by| n290
  n287 -->|Read in| n42
  n287 -->|Depends on| n290
  n287 -->|Depends on| n289
  n288 -->|Defined by| n290
  n288 -->|Read in| n42
  n288 -->|Depends on| n290
  n289 -->|Defined by| n290
  n289 -->|Read in| n42
  n289 -->|Depends on| n290
  n291 -->|Defined by| n290
  n291 -->|Read in| n42
  n291 -->|Depends on| n290
  n292 -->|Serves| n87
  n293 -->|Serves| n87
  n294 -->|Serves| n87
  n295 -->|Serves| n87
  n296 -->|Serves| n87
  n297 -->|Serves| n87
  n298 -->|Serves| n87
  n299 -->|Serves| n87
  n300 -->|Serves| n87
  n301 -->|Serves| n87
  n33 -.->|Refines| n6
  n290 -.->|Refines| n230
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
