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
    n127["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n128["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n129["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n130["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n131["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n132["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph repository["Standard library · Repositories on GitHub"]
    n133["The automatic merge<br/><small>Port</small>"]:::neutral
    n134["The automatic merge, by GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n135["The automatic merge, in a session of Claude Code<br/><small>Implementation</small>"]:::neutral
    n136["The branches<br/><small>Port</small>"]:::neutral
    n137["Branches kept in memory<br/><small>Function</small>"]:::held
    n138["The branches a scenario keeps<br/><small>Port</small>"]:::neutral
    n139["Git's branches<br/><small>Implementation</small>"]:::neutral
    n140["Git's command line<br/><small>Standard</small>"]:::neutral
    n141["GitHub's ways of asking a merge once it holds<br/><small>Standard</small>"]:::neutral
    n142["GitHub's pull requests, by its command line<br/><small>Implementation</small>"]:::neutral
    n143["GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n144["GitHub's API for pull requests<br/><small>Standard</small>"]:::neutral
    n145["GitHub's API for a repository<br/><small>Standard</small>"]:::neutral
    n146["How GitHub merges a pull request<br/><small>Vocabulary</small>"]:::neutral
    n147["Pull requests<br/><small>Port</small>"]:::neutral
    n148["Pull requests kept in memory<br/><small>Function</small>"]:::held
    n149["The pull requests a scenario keeps<br/><small>Port</small>"]:::neutral
    n150["A repository on GitHub<br/><small>Port</small>"]:::neutral
    n151["A repository compared with its settings<br/><small>Function</small>"]:::held
    n152["A repository kept in memory<br/><small>Function</small>"]:::held
    n153["The repositories a scenario keeps<br/><small>Port</small>"]:::neutral
    n154["The parts of a repository's settings<br/><small>Vocabulary</small>"]:::neutral
    n155["A repository is set by its project's graph<br/><small>Architecture decision</small>"]:::held
  end
  subgraph running["Standard library · Running"]
    n156["A clock stopped<br/><small>Function</small>"]:::held
    n157["Serving HTTP<br/><small>Port</small>"]:::neutral
    n158["Lines kept<br/><small>Function</small>"]:::held
    n159["The lines printed<br/><small>Port</small>"]:::neutral
    n160["Printing as it goes<br/><small>Port</small>"]:::neutral
    n161["The machine's clock<br/><small>Implementation</small>"]:::neutral
    n162["The machine's timers<br/><small>Implementation</small>"]:::held
    n163["A server of Node.js<br/><small>Implementation</small>"]:::neutral
    n164["A command that keeps running asks the machine through ports<br/><small>Architecture decision</small>"]:::held
    n165["What a realization of this module says<br/><small>Message catalog</small>"]:::neutral
    n166["The instant of the scenarios<br/><small>Decision</small>"]:::neutral
    n167["A server in memory<br/><small>Function</small>"]:::held
    n168["The server asked<br/><small>Port</small>"]:::neutral
    n169["The standard output<br/><small>Implementation</small>"]:::neutral
    n170["The clock<br/><small>Port</small>"]:::neutral
    n171["Timers<br/><small>Port</small>"]:::neutral
  end
  subgraph scenarios["Standard library · Scenarios"]
    n172["The device, in memory<br/><small>Scenario</small>"]:::held
    n173["Seeded draws keep their promise<br/><small>Scenario</small>"]:::held
    n174["The formats of the scenarios<br/><small>Technical choice</small>"]:::held
    n175["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n176["In memory<br/><small>Technical choice</small>"]:::held
    n177["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n178["The languages read by the engine<br/><small>Scenario</small>"]:::held
    n179["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
    n180["A pull request merged once it holds<br/><small>Scenario</small>"]:::held
    n181["A version carried across the projects<br/><small>Scenario</small>"]:::held
    n182["A pull request opened<br/><small>Scenario</small>"]:::held
    n183["Read by the engine that builds<br/><small>Technical choice</small>"]:::held
    n184["A repository kept in memory<br/><small>Scenario</small>"]:::held
    n185["Running, in memory<br/><small>Scenario</small>"]:::held
    n186["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n187["A command's line, in the scenarios<br/><small>Decision</small>"]:::neutral
    n188["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n189["The language of the library's scenarios<br/><small>Decision</small>"]:::neutral
    n190["How the scenarios' versions are carried<br/><small>Function</small>"]:::held
    n191["How the scenarios' pull requests are opened<br/><small>Function</small>"]:::held
    n192["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n193["Test<br/><small>Environment</small>"]:::neutral
    n194["The tooling, in memory<br/><small>Scenario</small>"]:::held
    n195["Waiting on the machine<br/><small>Technical choice</small>"]:::held
  end
  subgraph sdlc["Standard library · SDLC"]
    n196["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n197["Its data reviewed<br/><small>Obligation</small>"]:::neutral
    n198["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n199["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n200["The next version<br/><small>Shipment</small>"]:::unknown
    n201["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n202["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n203["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n204["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n205["Its rules held<br/><small>Obligation</small>"]:::neutral
    n206["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n207["The standard library<br/><small>Artefact</small>"]:::unknown
    n208["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph system["Standard library · System"]
    n209["Exit status<br/><small>Standard</small>"]:::neutral
    n210["Node.js process arguments<br/><small>Standard</small>"]:::neutral
    n211["Node.js command line and child processes<br/><small>Standard</small>"]:::neutral
    n212["Node.js character encodings<br/><small>Standard</small>"]:::neutral
    n213["Node.js events<br/><small>Standard</small>"]:::neutral
    n214["Node.js module specifiers<br/><small>Standard</small>"]:::neutral
    n215["Node.js process and console<br/><small>Standard</small>"]:::neutral
    n216["npm's command line<br/><small>Standard</small>"]:::neutral
    n217["npm's manifest<br/><small>Standard</small>"]:::neutral
    n218["POSIX signals and errors<br/><small>Standard</small>"]:::neutral
  end
  subgraph taken["Standard library · What it takes"]
    n219["Browser<br/><small>Environment</small>"]:::neutral
    n220["commands<br/><small>Package</small>"]:::neutral
    n221["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n222["documents<br/><small>Package</small>"]:::neutral
    n223["Local<br/><small>Environment</small>"]:::neutral
    n224["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n225["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph text["Standard library · Text"]
    n226["Positions in a file<br/><small>Standard</small>"]:::neutral
    n227["Characters that do not show<br/><small>Standard</small>"]:::neutral
    n228["JSON formatting<br/><small>Decision</small>"]:::neutral
    n229["Text file<br/><small>Standard</small>"]:::neutral
    n230["Unified differences<br/><small>Standard</small>"]:::neutral
  end
  subgraph tooling["Standard library · Tooling"]
    n231["Formats of an answer<br/><small>Port</small>"]:::neutral
    n232["Documents in JSON<br/><small>Function</small>"]:::held
    n233["A browser kept in memory<br/><small>Function</small>"]:::held
    n234["Browser script<br/><small>Port</small>"]:::neutral
    n235["The language the library's commands and tools speak in.<br/><small>Decision</small>"]:::neutral
    n236["A command's line, read<br/><small>Function</small>"]:::held
    n237["Commands, their lines read and their answers written<br/><small>Function</small>"]:::held
    n238["Commands run in the engine<br/><small>Implementation</small>"]:::neutral
    n239["Project files<br/><small>Port</small>"]:::neutral
    n240["Files kept in memory<br/><small>Function</small>"]:::held
    n241["Files written<br/><small>Port</small>"]:::neutral
    n242["Headless browser<br/><small>Port</small>"]:::neutral
    n243["Chromium without a screen<br/><small>Decision</small>"]:::neutral
    n244["What std's exposures say of a line<br/><small>Message catalog</small>"]:::neutral
    n245["Long options<br/><small>Standard</small>"]:::neutral
    n246["The machine's files<br/><small>Implementation</small>"]:::neutral
    n247["What the machine must also have<br/><small>Port</small>"]:::neutral
    n248["Node's command line<br/><small>Implementation</small>"]:::neutral
    n249["Programs run by Node<br/><small>Implementation</small>"]:::neutral
    n250["Where a package comes from<br/><small>Vocabulary</small>"]:::neutral
    n251["Where a package comes from<br/><small>Port</small>"]:::neutral
    n252["Playwright's API<br/><small>Standard</small>"]:::neutral
    n253["Chromium, driven by Playwright<br/><small>Implementation</small>"]:::neutral
    n254["Playwright's browser, installed<br/><small>Implementation</small>"]:::neutral
    n255["Playwright<br/><small>Package</small>"]:::held
    n256["Commands of a program<br/><small>Port</small>"]:::neutral
    n257["Programs run<br/><small>Port</small>"]:::neutral
    n258["Programs run in memory<br/><small>Function</small>"]:::held
    n259["The programs a scenario keeps: the file it says a program writes is written when that program runs.<br/><small>Port</small>"]:::neutral
    n260["What repairs a project<br/><small>Port</small>"]:::neutral
    n261["The options of every command<br/><small>Decision</small>"]:::neutral
    n262["The SDLC's tooling is realized once<br/><small>Architecture decision</small>"]:::held
    n263["What the library's tools say<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph typescript["Standard library · TypeScript"]
    n264["List on several lines<br/><small>Syntax element</small>"]:::held
    n265["Type assertion<br/><small>Syntax element</small>"]:::held
    n266["Assignment<br/><small>Syntax element</small>"]:::held
    n267["Async function of a block<br/><small>Syntax element</small>"]:::held
    n268["Waiting<br/><small>Syntax element</small>"]:::held
    n269["Call<br/><small>Syntax element</small>"]:::held
    n270["Constant<br/><small>Syntax element</small>"]:::held
    n271["Default import<br/><small>Syntax element</small>"]:::held
    n272["Documentation comment<br/><small>Syntax element</small>"]:::held
    n273["Export<br/><small>Syntax element</small>"]:::held
    n274["Condition<br/><small>Syntax element</small>"]:::held
    n275["List on one line<br/><small>Syntax element</small>"]:::held
    n276["Comment<br/><small>Syntax element</small>"]:::held
    n277["Property access<br/><small>Syntax element</small>"]:::held
    n278["Title of a module<br/><small>Syntax element</small>"]:::held
    n279["Import of names<br/><small>Syntax element</small>"]:::held
    n280["Object on several lines<br/><small>Syntax element</small>"]:::held
    n281["Object<br/><small>Syntax element</small>"]:::held
    n282["Object type<br/><small>Syntax element</small>"]:::held
    n283["Optional property access<br/><small>Syntax element</small>"]:::held
    n284["Optional property of a type<br/><small>Syntax element</small>"]:::held
    n285["Group<br/><small>Syntax element</small>"]:::held
    n286["Property<br/><small>Syntax element</small>"]:::held
    n287["Strict inequality<br/><small>Syntax element</small>"]:::held
    n288["Text<br/><small>Syntax element</small>"]:::held
    n289["The syntax of the programs written in TypeScript<br/><small>Standard</small>"]:::neutral
    n290["Union type<br/><small>Syntax element</small>"]:::held
  end
  subgraph web["Standard library · Web"]
    n291["CSSOM View<br/><small>Standard</small>"]:::neutral
    n292["HTTP<br/><small>Standard</small>"]:::neutral
    n293["Media Queries Level 5<br/><small>Standard</small>"]:::neutral
    n294["Media types<br/><small>Standard</small>"]:::neutral
    n295["Screen Wake Lock API<br/><small>Standard</small>"]:::neutral
    n296["Server-sent events<br/><small>Standard</small>"]:::neutral
    n297["UI events<br/><small>Standard</small>"]:::neutral
    n298["URI<br/><small>Standard</small>"]:::neutral
    n299["Web Audio API<br/><small>Standard</small>"]:::neutral
    n300["Web Speech API<br/><small>Standard</small>"]:::neutral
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
  n14 -->|Written in| n235
  n15 -->|Depends on| n256
  n16 -->|Serves| n86
  n16 -->|Part of| n15
  n16 -->|For| n2
  n16 -->|Depends on| n20
  n16 -->|Depends on| n136
  n16 -->|Depends on| n147
  n16 -->|Depends on| n14
  n16 -->|Depends on| n209
  n16 -->|Depends on| n4
  n16 -->|Depends on| n218
  n16 -->|Depends on| n6
  n16 -->|Depends on| n7
  n17 -->|Serves| n86
  n17 -->|Part of| n15
  n17 -->|For| n2
  n17 -->|Depends on| n20
  n17 -->|Depends on| n136
  n17 -->|Depends on| n147
  n17 -->|Depends on| n14
  n17 -->|Depends on| n209
  n17 -->|Depends on| n4
  n17 -->|Depends on| n218
  n17 -->|Depends on| n6
  n18 -->|Serves| n86
  n18 -->|Part of| n15
  n18 -->|For| n2
  n18 -->|Depends on| n19
  n18 -->|Depends on| n239
  n18 -->|Depends on| n257
  n18 -->|Depends on| n14
  n18 -->|Depends on| n209
  n18 -->|Depends on| n5
  n18 -->|Depends on| n218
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
  n27 -->|Written in| n235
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
  n68 -->|Depends on| n297
  n69 -->|Implements| n77
  n70 -->|Implements| n81
  n70 -->|Depends on| n46
  n70 -->|Depends on| n300
  n71 -->|Implements| n78
  n71 -->|Depends on| n295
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
  n127 -->|Serves| n87
  n127 -->|Serves| n88
  n127 -->|Serves| n89
  n127 -->|Serves| n90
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
  n131 -->|Serves| n91
  n132 -->|Serves| n87
  n132 -->|Serves| n88
  n132 -->|Serves| n89
  n132 -->|Serves| n90
  n132 -->|Serves| n91
  n134 -->|Implements| n133
  n134 -->|Depends on| n141
  n134 -->|Depends on| n145
  n134 -->|Depends on| n146
  n134 -->|Depends on| n211
  n134 -->|Depends on| n213
  n134 -->|Depends on| n209
  n135 -->|Implements| n133
  n135 -->|Depends on| n141
  n135 -->|Depends on| n145
  n135 -->|Depends on| n144
  n135 -->|Depends on| n211
  n135 -->|Depends on| n213
  n135 -->|Depends on| n209
  n135 -->|Depends on| n6
  n137 -->|Serves| n89
  n137 -->|Implements| n136
  n137 -->|Implements| n138
  n139 -->|Implements| n136
  n139 -->|Depends on| n140
  n139 -->|Depends on| n211
  n139 -->|Depends on| n213
  n139 -->|Depends on| n209
  n139 -->|Depends on| n6
  n139 -->|Depends on| n229
  n140 -->|Serves| n87
  n141 -->|Serves| n87
  n142 -->|Implements| n147
  n142 -->|Depends on| n145
  n142 -->|Depends on| n144
  n142 -->|Depends on| n211
  n142 -->|Depends on| n213
  n142 -->|Depends on| n209
  n142 -->|Depends on| n6
  n142 -->|Depends on| n7
  n142 -->|Depends on| n133
  n143 -->|Implements| n150
  n143 -->|Depends on| n145
  n143 -->|Depends on| n211
  n143 -->|Depends on| n213
  n143 -->|Depends on| n209
  n143 -->|Depends on| n146
  n143 -->|Depends on| n6
  n143 -->|Depends on| n7
  n144 -->|Serves| n87
  n145 -->|Serves| n87
  n146 -->|Serves| n87
  n148 -->|Serves| n89
  n148 -->|Implements| n147
  n148 -->|Implements| n149
  n148 -->|Depends on| n145
  n148 -->|Depends on| n144
  n148 -->|Depends on| n6
  n151 -->|Serves| n89
  n151 -->|Depends on| n154
  n152 -->|Serves| n89
  n152 -->|Implements| n150
  n152 -->|Implements| n153
  n154 -->|Serves| n89
  n155 -->|Serves| n89
  n155 -->|Applied by| n146
  n155 -->|Applied by| n154
  n155 -->|Applied by| n151
  n155 -->|Applied by| n150
  n155 -->|Applied by| n143
  n155 -->|Applied by| n153
  n155 -->|Applied by| n152
  n156 -->|Serves| n89
  n156 -->|Implements| n170
  n156 -->|Depends on| n166
  n158 -->|Serves| n89
  n158 -->|Implements| n160
  n158 -->|Implements| n159
  n161 -->|Implements| n170
  n162 -->|Implements| n171
  n163 -->|Implements| n157
  n164 -->|Serves| n89
  n164 -->|Applied by| n170
  n164 -->|Applied by| n171
  n164 -->|Applied by| n157
  n164 -->|Applied by| n160
  n164 -->|Applied by| n161
  n164 -->|Applied by| n162
  n164 -->|Applied by| n163
  n164 -->|Applied by| n169
  n164 -->|Applied by| n156
  n164 -->|Applied by| n167
  n164 -->|Applied by| n158
  n165 -->|Written in| n235
  n167 -->|Serves| n89
  n167 -->|Implements| n157
  n167 -->|Implements| n168
  n167 -->|Depends on| n213
  n167 -->|Depends on| n292
  n167 -->|Depends on| n6
  n167 -->|Depends on| n165
  n169 -->|Implements| n160
  n172 -->|Verifies| n75
  n172 -->|Verifies| n84
  n172 -->|Verifies| n65
  n172 -->|Verifies| n74
  n172 -->|In| n193
  n172 -->|Depends on| n77
  n172 -->|Depends on| n81
  n172 -->|Depends on| n80
  n172 -->|Depends on| n78
  n172 -->|Depends on| n79
  n172 -->|Depends on| n64
  n172 -->|Depends on| n83
  n172 -->|Depends on| n188
  n172 -->|Depends on| n4
  n172 -->|Depends on| n186
  n173 -->|Verifies| n11
  n173 -->|In| n193
  n173 -->|Depends on| n11
  n173 -->|Depends on| n188
  n173 -->|Depends on| n4
  n173 -->|Depends on| n186
  n174 -->|Chooses| n232
  n174 -->|In| n193
  n174 -->|Follows| n61
  n174 -->|Serves| n89
  n175 -->|Serves| n89
  n175 -->|Applied by| n176
  n175 -->|Applied by| n195
  n175 -->|Applied by| n192
  n175 -->|Applied by| n177
  n175 -->|Applied by| n183
  n175 -->|Applied by| n174
  n176 -->|Chooses| n75
  n176 -->|Chooses| n84
  n176 -->|Chooses| n65
  n176 -->|Chooses| n74
  n176 -->|Chooses| n240
  n176 -->|Chooses| n233
  n176 -->|Chooses| n152
  n176 -->|Chooses| n137
  n176 -->|Chooses| n148
  n176 -->|Chooses| n258
  n176 -->|Chooses| n156
  n176 -->|Chooses| n167
  n176 -->|Chooses| n158
  n176 -->|In| n193
  n176 -->|Follows| n63
  n176 -->|Serves| n89
  n177 -->|In| n193
  n177 -->|Follows| n63
  n177 -->|Serves| n89
  n178 -->|Verifies| n32
  n178 -->|In| n193
  n178 -->|Depends on| n28
  n178 -->|Depends on| n40
  n178 -->|Depends on| n39
  n178 -->|Depends on| n42
  n178 -->|Depends on| n4
  n178 -->|Depends on| n188
  n178 -->|Depends on| n186
  n179 -->|Verifies| n237
  n179 -->|Verifies| n236
  n179 -->|Verifies| n232
  n179 -->|In| n193
  n179 -->|Depends on| n237
  n179 -->|Depends on| n236
  n179 -->|Depends on| n187
  n179 -->|Depends on| n228
  n179 -->|Depends on| n245
  n179 -->|Depends on| n261
  n179 -->|Depends on| n209
  n179 -->|Depends on| n244
  n179 -->|Depends on| n186
  n180 -->|Verifies| n16
  n180 -->|Verifies| n17
  n180 -->|Verifies| n137
  n180 -->|Verifies| n148
  n180 -->|Verifies| n191
  n180 -->|In| n193
  n180 -->|Depends on| n17
  n180 -->|Depends on| n16
  n180 -->|Depends on| n138
  n180 -->|Depends on| n149
  n180 -->|Depends on| n188
  n180 -->|Depends on| n14
  n180 -->|Depends on| n186
  n180 -->|Depends on| n4
  n180 -->|Depends on| n209
  n181 -->|Verifies| n18
  n181 -->|Verifies| n258
  n181 -->|Verifies| n190
  n181 -->|In| n193
  n181 -->|Depends on| n18
  n181 -->|Depends on| n239
  n181 -->|Depends on| n259
  n181 -->|Depends on| n188
  n181 -->|Depends on| n14
  n181 -->|Depends on| n186
  n181 -->|Depends on| n4
  n181 -->|Depends on| n5
  n181 -->|Depends on| n209
  n182 -->|Verifies| n17
  n182 -->|Verifies| n137
  n182 -->|Verifies| n148
  n182 -->|Verifies| n191
  n182 -->|In| n193
  n182 -->|Depends on| n17
  n182 -->|Depends on| n138
  n182 -->|Depends on| n149
  n182 -->|Depends on| n188
  n182 -->|Depends on| n14
  n182 -->|Depends on| n186
  n182 -->|Depends on| n4
  n182 -->|Depends on| n209
  n183 -->|Chooses| n32
  n183 -->|In| n193
  n183 -->|Follows| n58
  n183 -->|Serves| n89
  n184 -->|Verifies| n152
  n184 -->|Verifies| n151
  n184 -->|In| n193
  n184 -->|Depends on| n150
  n184 -->|Depends on| n153
  n184 -->|Depends on| n151
  n184 -->|Depends on| n188
  n184 -->|Depends on| n186
  n184 -->|Depends on| n4
  n185 -->|Verifies| n156
  n185 -->|Verifies| n167
  n185 -->|Verifies| n158
  n185 -->|Verifies| n162
  n185 -->|In| n193
  n185 -->|Depends on| n170
  n185 -->|Depends on| n166
  n185 -->|Depends on| n157
  n185 -->|Depends on| n168
  n185 -->|Depends on| n171
  n185 -->|Depends on| n160
  n185 -->|Depends on| n159
  n185 -->|Depends on| n213
  n185 -->|Depends on| n6
  n185 -->|Depends on| n188
  n185 -->|Depends on| n186
  n186 -->|Written in| n189
  n190 -->|Serves| n89
  n190 -->|Implements| n19
  n190 -->|Depends on| n188
  n191 -->|Serves| n89
  n191 -->|Implements| n20
  n191 -->|Depends on| n188
  n192 -->|Chooses| n191
  n192 -->|Chooses| n190
  n192 -->|In| n193
  n192 -->|Follows| n63
  n192 -->|Serves| n89
  n194 -->|Verifies| n240
  n194 -->|Verifies| n233
  n194 -->|In| n193
  n194 -->|Depends on| n239
  n194 -->|Depends on| n241
  n194 -->|Depends on| n242
  n194 -->|Depends on| n234
  n194 -->|Depends on| n188
  n194 -->|Depends on| n186
  n195 -->|Chooses| n162
  n195 -->|In| n193
  n195 -->|Follows| n58
  n195 -->|Serves| n89
  n196 -->|Serves| n92
  n197 -->|Serves| n92
  n198 -->|Serves| n92
  n199 -->|Serves| n92
  n200 -->|Ships| n207
  n200 -->|Follows the policy| n208
  n201 -->|Serves| n92
  n203 -->|Runs elsewhere| n200
  n203 -->|Its writer's settings| n202
  n204 -->|Serves| n92
  n205 -->|Serves| n92
  n206 -->|Ships| n203
  n208 -->|Its obligations| n199
  n208 -->|Its obligations| n204
  n208 -->|Its obligations| n198
  n208 -->|Its obligations| n205
  n208 -->|Its obligations| n201
  n208 -->|Its obligations| n196
  n208 -->|Its obligations| n197
  n209 -->|Serves| n87
  n210 -->|Serves| n87
  n211 -->|Serves| n87
  n212 -->|Serves| n87
  n213 -->|Serves| n87
  n214 -->|Serves| n87
  n215 -->|Serves| n87
  n216 -->|Serves| n87
  n217 -->|Serves| n87
  n218 -->|Serves| n87
  n220 -->|Serves| n89
  n221 -->|Chooses| n232
  n221 -->|Chooses| n238
  n221 -->|Chooses| n30
  n221 -->|Chooses| n246
  n221 -->|Chooses| n161
  n221 -->|Chooses| n162
  n221 -->|Chooses| n163
  n221 -->|Chooses| n169
  n221 -->|Chooses| n32
  n221 -->|In| n223
  n222 -->|Serves| n89
  n224 -->|Chooses| n68
  n224 -->|In| n219
  n225 -->|Serves| n89
  n225 -->|Applied by| n221
  n225 -->|Applied by| n224
  n226 -->|Serves| n87
  n227 -->|Serves| n87
  n229 -->|Serves| n87
  n230 -->|Serves| n87
  n232 -->|Serves| n89
  n232 -->|Implements| n231
  n232 -->|Depends on| n294
  n232 -->|Depends on| n228
  n232 -->|Depends on| n4
  n233 -->|Implements| n242
  n233 -->|Implements| n234
  n233 -->|Depends on| n4
  n236 -->|Serves| n89
  n236 -->|Depends on| n245
  n236 -->|Depends on| n261
  n236 -->|Depends on| n5
  n236 -->|Depends on| n4
  n237 -->|Serves| n89
  n237 -->|Depends on| n236
  n237 -->|Depends on| n231
  n237 -->|Depends on| n245
  n237 -->|Depends on| n261
  n237 -->|Depends on| n209
  n237 -->|Depends on| n7
  n237 -->|Depends on| n5
  n237 -->|Depends on| n4
  n237 -->|Depends on| n244
  n238 -->|Implements| n256
  n238 -->|Depends on| n209
  n238 -->|Depends on| n237
  n240 -->|Implements| n239
  n240 -->|Implements| n241
  n240 -->|Depends on| n11
  n240 -->|Depends on| n6
  n244 -->|Written in| n235
  n245 -->|Serves| n87
  n246 -->|Implements| n239
  n246 -->|Depends on| n12
  n246 -->|Depends on| n212
  n248 -->|Implements| n256
  n248 -->|Depends on| n210
  n248 -->|Depends on| n209
  n248 -->|Depends on| n7
  n248 -->|Depends on| n237
  n249 -->|Implements| n257
  n249 -->|Depends on| n211
  n249 -->|Depends on| n213
  n249 -->|Depends on| n209
  n249 -->|Depends on| n218
  n250 -->|Serves| n89
  n252 -->|Serves| n87
  n253 -->|Implements| n242
  n253 -->|Uses| n255
  n253 -->|Depends on| n243
  n253 -->|Depends on| n252
  n253 -->|Depends on| n4
  n253 -->|Depends on| n50
  n254 -->|Implements| n247
  n254 -->|Uses| n255
  n254 -->|Depends on| n263
  n258 -->|Serves| n89
  n258 -->|Implements| n257
  n258 -->|Implements| n259
  n258 -->|Depends on| n209
  n258 -->|Depends on| n239
  n262 -->|Serves| n89
  n262 -->|Applied by| n256
  n262 -->|Applied by| n248
  n262 -->|Applied by| n238
  n262 -->|Applied by| n247
  n262 -->|Applied by| n254
  n262 -->|Applied by| n260
  n262 -->|Applied by| n239
  n262 -->|Applied by| n241
  n262 -->|Applied by| n246
  n262 -->|Applied by| n240
  n262 -->|Applied by| n242
  n262 -->|Applied by| n253
  n262 -->|Applied by| n234
  n262 -->|Applied by| n233
  n262 -->|Applied by| n251
  n263 -->|Written in| n235
  n264 -->|Defined by| n289
  n264 -->|Read in| n42
  n264 -->|Depends on| n289
  n265 -->|Defined by| n289
  n265 -->|Read in| n42
  n265 -->|Depends on| n289
  n266 -->|Defined by| n289
  n266 -->|Read in| n42
  n266 -->|Depends on| n289
  n267 -->|Defined by| n289
  n267 -->|Read in| n42
  n267 -->|Depends on| n289
  n268 -->|Defined by| n289
  n268 -->|Read in| n42
  n268 -->|Depends on| n289
  n269 -->|Defined by| n289
  n269 -->|Read in| n42
  n269 -->|Depends on| n289
  n270 -->|Defined by| n289
  n270 -->|Read in| n42
  n270 -->|Depends on| n289
  n271 -->|Defined by| n289
  n271 -->|Read in| n42
  n271 -->|Depends on| n289
  n271 -->|Depends on| n288
  n272 -->|Defined by| n289
  n272 -->|Read in| n42
  n272 -->|Depends on| n289
  n273 -->|Defined by| n289
  n273 -->|Read in| n42
  n273 -->|Depends on| n289
  n274 -->|Defined by| n289
  n274 -->|Read in| n42
  n274 -->|Depends on| n289
  n275 -->|Defined by| n289
  n275 -->|Read in| n42
  n275 -->|Depends on| n289
  n276 -->|Defined by| n289
  n276 -->|Read in| n42
  n276 -->|Depends on| n289
  n277 -->|Defined by| n289
  n277 -->|Read in| n42
  n277 -->|Depends on| n289
  n278 -->|Defined by| n289
  n278 -->|Read in| n42
  n278 -->|Depends on| n289
  n279 -->|Defined by| n289
  n279 -->|Read in| n42
  n279 -->|Depends on| n289
  n279 -->|Depends on| n288
  n280 -->|Defined by| n289
  n280 -->|Read in| n42
  n280 -->|Depends on| n289
  n281 -->|Defined by| n289
  n281 -->|Read in| n42
  n281 -->|Depends on| n289
  n281 -->|Depends on| n4
  n282 -->|Defined by| n289
  n282 -->|Read in| n42
  n282 -->|Depends on| n289
  n283 -->|Defined by| n289
  n283 -->|Read in| n42
  n283 -->|Depends on| n289
  n284 -->|Defined by| n289
  n284 -->|Read in| n42
  n284 -->|Depends on| n289
  n285 -->|Defined by| n289
  n285 -->|Read in| n42
  n285 -->|Depends on| n289
  n286 -->|Defined by| n289
  n286 -->|Read in| n42
  n286 -->|Depends on| n289
  n286 -->|Depends on| n288
  n287 -->|Defined by| n289
  n287 -->|Read in| n42
  n287 -->|Depends on| n289
  n288 -->|Defined by| n289
  n288 -->|Read in| n42
  n288 -->|Depends on| n289
  n290 -->|Defined by| n289
  n290 -->|Read in| n42
  n290 -->|Depends on| n289
  n291 -->|Serves| n87
  n292 -->|Serves| n87
  n293 -->|Serves| n87
  n294 -->|Serves| n87
  n295 -->|Serves| n87
  n296 -->|Serves| n87
  n297 -->|Serves| n87
  n298 -->|Serves| n87
  n299 -->|Serves| n87
  n300 -->|Serves| n87
  n33 -.->|Refines| n6
  n289 -.->|Refines| n229
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
