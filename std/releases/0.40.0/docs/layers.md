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
    n18["Make the repository's site<br/><small>Entry point</small>"]:::held
    n19["Merge a pull request<br/><small>Entry point</small>"]:::held
    n20["Open a pull request<br/><small>Entry point</small>"]:::held
    n21["Propagate<br/><small>Entry point</small>"]:::held
    n22["How a version is carried<br/><small>Port</small>"]:::neutral
    n23["How pull requests are opened<br/><small>Port</small>"]:::neutral
    n24["How a site is made<br/><small>Port</small>"]:::neutral
  end
  subgraph ecmascript["Standard library · ECMAScript"]
    n25["ECMAScript<br/><small>Standard</small>"]:::neutral
    n26["ECMAScript reserved words<br/><small>Vocabulary</small>"]:::neutral
    n27["ECMAScript types<br/><small>Standard</small>"]:::neutral
    n28["Text run as code<br/><small>Vocabulary</small>"]:::neutral
    n29["Unicode escape of a text<br/><small>Standard</small>"]:::neutral
  end
  subgraph engine["Standard library · The engine"]
    n30["The engine is a provider<br/><small>Architecture decision</small>"]:::held
    n31["What the engine's adapters say<br/><small>Message catalog</small>"]:::neutral
    n32["Evidence kept in memory<br/><small>Function</small>"]:::held
    n33["Recorded by the engine<br/><small>Implementation</small>"]:::neutral
    n34["The evidence a scenario keeps<br/><small>Port</small>"]:::neutral
    n35["Reading a language<br/><small>Port</small>"]:::neutral
    n36["A project compiled by the engine that plays the scenario<br/><small>Implementation</small>"]:::held
    n37["The project's evidence<br/><small>Port</small>"]:::neutral
    n38["The project the engine prepared<br/><small>Implementation</small>"]:::neutral
    n39["The project of a scenario<br/><small>Port</small>"]:::neutral
    n40["Read by the engine<br/><small>Implementation</small>"]:::held
    n41["Trame references<br/><small>Standard</small>"]:::neutral
    n42["The project at hand<br/><small>Port</small>"]:::neutral
  end
  subgraph html["Standard library · HTML and CSS"]
    n43["WAI-ARIA<br/><small>Standard</small>"]:::neutral
    n44["CSS<br/><small>Standard</small>"]:::neutral
    n45["HTML<br/><small>Standard</small>"]:::neutral
    n46["SVG<br/><small>Standard</small>"]:::neutral
  end
  subgraph languages["Standard library · Languages"]
    n47["Bash scripts<br/><small>Standard</small>"]:::neutral
    n48["Bash<br/><small>Language</small>"]:::held
    n49["CSS style sheets<br/><small>Language</small>"]:::held
    n50["HTML markup<br/><small>Language</small>"]:::held
    n51["tree-sitter queries<br/><small>Standard</small>"]:::neutral
    n52["TypeScript<br/><small>Language</small>"]:::held
    n53["TypeScript's libraries of types<br/><small>Standard</small>"]:::neutral
    n54["Globals that reach outside<br/><small>Vocabulary</small>"]:::neutral
    n55["YAML<br/><small>Standard</small>"]:::neutral
    n56["YAML documents<br/><small>Language</small>"]:::held
  end
  subgraph measures["Standard library · Measures"]
    n57["ISO 8601 dates<br/><small>Standard</small>"]:::neutral
    n58["Language tags<br/><small>Standard</small>"]:::neutral
    n59["Ratio<br/><small>Quantity</small>"]:::neutral
    n60["Semantic versioning<br/><small>Standard</small>"]:::neutral
    n61["The language the symbols of units are written in: the same in most languages, as the SI writes them.<br/><small>Decision</small>"]:::neutral
    n62["Time<br/><small>Quantity</small>"]:::neutral
    n63["Units of measure<br/><small>Standard</small>"]:::neutral
    n64["Symbols of units<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Standard library · Packages"]
    n65["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n66["The judgment<br/><small>Package</small>"]:::neutral
    n67["Trame<br/><small>Package</small>"]:::neutral
    n68["The people of the repository<br/><small>Package</small>"]:::neutral
  end
  subgraph patterns["Standard library · Design patterns"]
    n69["Abstract Factory<br/><small>Design pattern</small>"]:::neutral
    n70["Adapter<br/><small>Design pattern</small>"]:::held
    n71["Bridge<br/><small>Design pattern</small>"]:::held
    n72["Command<br/><small>Design pattern</small>"]:::held
    n73["Plugin<br/><small>Design pattern</small>"]:::held
    n74["Repository<br/><small>Design pattern</small>"]:::neutral
    n75["Strategy<br/><small>Design pattern</small>"]:::held
  end
  subgraph platform["Standard library · Platform"]
    n76["Animation frames<br/><small>Port</small>"]:::neutral
    n77["The screen kept awake, in memory<br/><small>Function</small>"]:::held
    n78["The browser's frames<br/><small>Implementation</small>"]:::neutral
    n79["The browser's languages<br/><small>Implementation</small>"]:::neutral
    n80["The browser loads the page<br/><small>Implementation</small>"]:::neutral
    n81["The browser keeps the preferences<br/><small>Implementation</small>"]:::neutral
    n82["The browser's voice<br/><small>Implementation</small>"]:::neutral
    n83["The browser keeps the screen awake<br/><small>Implementation</small>"]:::neutral
    n84["The device's services, as ports<br/><small>Architecture decision</small>"]:::held
    n85["Languages of the device<br/><small>Port</small>"]:::neutral
    n86["Frames turned by hand<br/><small>Function</small>"]:::held
    n87["Preferences kept in memory<br/><small>Function</small>"]:::held
    n88["Loading of a page<br/><small>Port</small>"]:::neutral
    n89["Preferences<br/><small>Port</small>"]:::neutral
    n90["Screen kept awake<br/><small>Port</small>"]:::neutral
    n91["Whether the screen is kept awake<br/><small>Port</small>"]:::neutral
    n92["What was said<br/><small>Port</small>"]:::neutral
    n93["Speech<br/><small>Port</small>"]:::neutral
    n94["A component in a browser starts with its page<br/><small>Architecture decision</small>"]:::neutral
    n95["Time turned by hand<br/><small>Port</small>"]:::neutral
    n96["A voice that writes down<br/><small>Function</small>"]:::held
  end
  subgraph product["Standard library · Product"]
    n97["Who calls, named once<br/><small>Goal</small>"]:::neutral
    n98["Commands chosen, not written again<br/><small>Goal</small>"]:::neutral
    n99["A published value is cited, not copied<br/><small>Goal</small>"]:::neutral
    n100["Known designs, named<br/><small>Goal</small>"]:::neutral
    n101["Ports of the platform, realized once<br/><small>Goal</small>"]:::neutral
    n102["Shared operations instead of literals<br/><small>Goal</small>"]:::neutral
    n103["Rules applied, not written again<br/><small>Goal</small>"]:::neutral
    n104["Versions that hold<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Standard library · Releases"]
    n105["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n106["Version 0.10.0<br/><small>Release</small>"]:::neutral
    n107["Version 0.11.0<br/><small>Release</small>"]:::neutral
    n108["Version 0.11.1<br/><small>Release</small>"]:::neutral
    n109["Version 0.12.0<br/><small>Release</small>"]:::neutral
    n110["Version 0.13.0<br/><small>Release</small>"]:::neutral
    n111["Version 0.14.0<br/><small>Release</small>"]:::neutral
    n112["Version 0.15.0<br/><small>Release</small>"]:::neutral
    n113["Version 0.16.0<br/><small>Release</small>"]:::neutral
    n114["Version 0.17.0<br/><small>Release</small>"]:::neutral
    n115["Version 0.18.0<br/><small>Release</small>"]:::neutral
    n116["Version 0.18.1<br/><small>Release</small>"]:::neutral
    n117["Version 0.19.0<br/><small>Release</small>"]:::neutral
    n118["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n119["Version 0.20.0<br/><small>Release</small>"]:::neutral
    n120["Version 0.21.0<br/><small>Release</small>"]:::neutral
    n121["Version 0.22.0<br/><small>Release</small>"]:::neutral
    n122["Version 0.22.1<br/><small>Release</small>"]:::neutral
    n123["Version 0.22.2<br/><small>Release</small>"]:::neutral
    n124["Version 0.22.3<br/><small>Release</small>"]:::neutral
    n125["Version 0.23.0<br/><small>Release</small>"]:::neutral
    n126["Version 0.24.0<br/><small>Release</small>"]:::neutral
    n127["Version 0.25.0<br/><small>Release</small>"]:::neutral
    n128["Version 0.26.0<br/><small>Release</small>"]:::neutral
    n129["Version 0.27.0<br/><small>Release</small>"]:::neutral
    n130["Version 0.28.0<br/><small>Release</small>"]:::neutral
    n131["Version 0.29.0<br/><small>Release</small>"]:::neutral
    n132["Version 0.29.1<br/><small>Release</small>"]:::neutral
    n133["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n134["Version 0.30.0<br/><small>Release</small>"]:::neutral
    n135["Version 0.31.0<br/><small>Release</small>"]:::neutral
    n136["Version 0.32.0<br/><small>Release</small>"]:::neutral
    n137["Version 0.33.0<br/><small>Release</small>"]:::neutral
    n138["Version 0.34.0<br/><small>Release</small>"]:::neutral
    n139["Version 0.35.0<br/><small>Release</small>"]:::neutral
    n140["Version 0.36.0<br/><small>Release</small>"]:::neutral
    n141["Version 0.36.1<br/><small>Release</small>"]:::neutral
    n142["Version 0.37.0<br/><small>Release</small>"]:::neutral
    n143["Version 0.38.0<br/><small>Release</small>"]:::neutral
    n144["Version 0.39.0<br/><small>Release</small>"]:::neutral
    n145["Version 0.39.1<br/><small>Release</small>"]:::neutral
    n146["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n147["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n148["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n149["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n150["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n151["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph repository["Standard library · Repositories on GitHub"]
    n152["The automatic merge<br/><small>Port</small>"]:::neutral
    n153["The automatic merge, by GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n154["The automatic merge, in a session of Claude Code<br/><small>Implementation</small>"]:::neutral
    n155["The branches<br/><small>Port</small>"]:::neutral
    n156["Branches kept in memory<br/><small>Function</small>"]:::held
    n157["The branches a scenario keeps<br/><small>Port</small>"]:::neutral
    n158["An environment compared with its settings<br/><small>Function</small>"]:::held
    n159["The parts of an environment<br/><small>Vocabulary</small>"]:::neutral
    n160["The artefact that keeps a shipment's evidence<br/><small>Decision</small>"]:::neutral
    n161["Git's branches<br/><small>Implementation</small>"]:::neutral
    n162["Git's command line<br/><small>Standard</small>"]:::neutral
    n163["GitHub's ways of asking a merge once it holds<br/><small>Standard</small>"]:::neutral
    n164["GitHub's pull requests, by its command line<br/><small>Implementation</small>"]:::neutral
    n165["GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n166["GitHub's command line, for runs<br/><small>Implementation</small>"]:::neutral
    n167["A site on GitHub Pages<br/><small>Standard</small>"]:::neutral
    n168["GitHub's API for pull requests<br/><small>Standard</small>"]:::neutral
    n169["GitHub's API for a repository<br/><small>Standard</small>"]:::neutral
    n170["GitHub's runs and attestations<br/><small>Standard</small>"]:::neutral
    n171["Where an identity is kept<br/><small>Vocabulary</small>"]:::neutral
    n172["How GitHub merges a pull request<br/><small>Vocabulary</small>"]:::neutral
    n173["Pull requests<br/><small>Port</small>"]:::neutral
    n174["Pull requests kept in memory<br/><small>Function</small>"]:::held
    n175["The pull requests a scenario keeps<br/><small>Port</small>"]:::neutral
    n176["A repository on GitHub<br/><small>Port</small>"]:::neutral
    n177["A repository compared with its settings<br/><small>Function</small>"]:::held
    n178["A repository kept in memory<br/><small>Function</small>"]:::held
    n179["The repositories a scenario keeps<br/><small>Port</small>"]:::neutral
    n180["The parts of a repository's settings<br/><small>Vocabulary</small>"]:::neutral
    n181["A repository is set by its project's graph<br/><small>Architecture decision</small>"]:::held
    n182["The runs of a repository<br/><small>Port</small>"]:::neutral
    n183["What a run kept comes back by a pull request<br/><small>Architecture decision</small>"]:::held
    n184["Runs kept in memory<br/><small>Function</small>"]:::held
    n185["The runs a scenario keeps<br/><small>Port</small>"]:::neutral
  end
  subgraph running["Standard library · Running"]
    n186["A clock stopped<br/><small>Function</small>"]:::held
    n187["Serving HTTP<br/><small>Port</small>"]:::neutral
    n188["Lines kept<br/><small>Function</small>"]:::held
    n189["The lines printed<br/><small>Port</small>"]:::neutral
    n190["Printing as it goes<br/><small>Port</small>"]:::neutral
    n191["The machine's clock<br/><small>Implementation</small>"]:::neutral
    n192["The machine's timers<br/><small>Implementation</small>"]:::held
    n193["A server of Node.js<br/><small>Implementation</small>"]:::neutral
    n194["A command that keeps running asks the machine through ports<br/><small>Architecture decision</small>"]:::held
    n195["What a realization of this module says<br/><small>Message catalog</small>"]:::neutral
    n196["The instant of the scenarios<br/><small>Decision</small>"]:::neutral
    n197["A server in memory<br/><small>Function</small>"]:::held
    n198["The server asked<br/><small>Port</small>"]:::neutral
    n199["The standard output<br/><small>Implementation</small>"]:::neutral
    n200["The clock<br/><small>Port</small>"]:::neutral
    n201["Timers<br/><small>Port</small>"]:::neutral
  end
  subgraph scenarios["Standard library · Scenarios"]
    n202["The device, in memory<br/><small>Scenario</small>"]:::held
    n203["Seeded draws keep their promise<br/><small>Scenario</small>"]:::held
    n204["An environment kept in memory<br/><small>Scenario</small>"]:::held
    n205["The formats of the scenarios<br/><small>Technical choice</small>"]:::held
    n206["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n207["In memory<br/><small>Technical choice</small>"]:::held
    n208["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n209["The languages read by the engine<br/><small>Scenario</small>"]:::held
    n210["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
    n211["A pull request merged once it holds<br/><small>Scenario</small>"]:::held
    n212["A version carried across the projects<br/><small>Scenario</small>"]:::held
    n213["A pull request opened<br/><small>Scenario</small>"]:::held
    n214["Read by the engine that builds<br/><small>Technical choice</small>"]:::held
    n215["A repository kept in memory<br/><small>Scenario</small>"]:::held
    n216["Running, in memory<br/><small>Scenario</small>"]:::held
    n217["A run brought back only when GitHub attests it<br/><small>Scenario</small>"]:::held
    n218["Where the scenarios' runs are brought back from<br/><small>Function</small>"]:::held
    n219["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n220["A command's line, in the scenarios<br/><small>Decision</small>"]:::neutral
    n221["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n222["The language of the library's scenarios<br/><small>Decision</small>"]:::neutral
    n223["How the scenarios' versions are carried<br/><small>Function</small>"]:::held
    n224["How the scenarios' pull requests are opened<br/><small>Function</small>"]:::held
    n225["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n226["How the scenarios' site is made<br/><small>Function</small>"]:::held
    n227["A site made from its projects<br/><small>Scenario</small>"]:::held
    n228["Test<br/><small>Environment</small>"]:::neutral
    n229["The tooling, in memory<br/><small>Scenario</small>"]:::held
    n230["Waiting on the machine<br/><small>Technical choice</small>"]:::held
  end
  subgraph sdlc["Standard library · SDLC"]
    n231["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n232["Its data reviewed<br/><small>Obligation</small>"]:::neutral
    n233["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n234["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n235["The next version<br/><small>Shipment</small>"]:::unknown
    n236["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n237["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n238["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n239["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n240["Its rules held<br/><small>Obligation</small>"]:::neutral
    n241["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n242["The standard library<br/><small>Artefact</small>"]:::unknown
    n243["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph system["Standard library · System"]
    n244["Exit status<br/><small>Standard</small>"]:::neutral
    n245["Node.js process arguments<br/><small>Standard</small>"]:::neutral
    n246["Node.js command line and child processes<br/><small>Standard</small>"]:::neutral
    n247["Node.js character encodings<br/><small>Standard</small>"]:::neutral
    n248["Node.js events<br/><small>Standard</small>"]:::neutral
    n249["Node.js module specifiers<br/><small>Standard</small>"]:::neutral
    n250["Node.js process and console<br/><small>Standard</small>"]:::neutral
    n251["npm's command line<br/><small>Standard</small>"]:::neutral
    n252["npm's manifest<br/><small>Standard</small>"]:::neutral
    n253["POSIX signals and errors<br/><small>Standard</small>"]:::neutral
  end
  subgraph taken["Standard library · What it takes"]
    n254["Browser<br/><small>Environment</small>"]:::neutral
    n255["commands<br/><small>Package</small>"]:::neutral
    n256["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n257["documents<br/><small>Package</small>"]:::neutral
    n258["Local<br/><small>Environment</small>"]:::neutral
    n259["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n260["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph text["Standard library · Text"]
    n261["Positions in a file<br/><small>Standard</small>"]:::neutral
    n262["Characters that do not show<br/><small>Standard</small>"]:::neutral
    n263["JSON formatting<br/><small>Decision</small>"]:::neutral
    n264["Text file<br/><small>Standard</small>"]:::neutral
    n265["Unified differences<br/><small>Standard</small>"]:::neutral
  end
  subgraph tooling["Standard library · Tooling"]
    n266["Formats of an answer<br/><small>Port</small>"]:::neutral
    n267["Documents in JSON<br/><small>Function</small>"]:::held
    n268["A browser kept in memory<br/><small>Function</small>"]:::held
    n269["Browser script<br/><small>Port</small>"]:::neutral
    n270["The language the library's commands and tools speak in.<br/><small>Decision</small>"]:::neutral
    n271["A command's line, read<br/><small>Function</small>"]:::held
    n272["Commands, their lines read and their answers written<br/><small>Function</small>"]:::held
    n273["Commands run in the engine<br/><small>Implementation</small>"]:::neutral
    n274["Project files<br/><small>Port</small>"]:::neutral
    n275["Files kept in memory<br/><small>Function</small>"]:::held
    n276["Files written<br/><small>Port</small>"]:::neutral
    n277["Headless browser<br/><small>Port</small>"]:::neutral
    n278["Chromium without a screen<br/><small>Decision</small>"]:::neutral
    n279["What std's exposures say of a line<br/><small>Message catalog</small>"]:::neutral
    n280["Long options<br/><small>Standard</small>"]:::neutral
    n281["The machine's files<br/><small>Implementation</small>"]:::neutral
    n282["What the machine must also have<br/><small>Port</small>"]:::neutral
    n283["Node's command line<br/><small>Implementation</small>"]:::neutral
    n284["Programs run by Node<br/><small>Implementation</small>"]:::neutral
    n285["Where a package comes from<br/><small>Vocabulary</small>"]:::neutral
    n286["Where a package comes from<br/><small>Port</small>"]:::neutral
    n287["Playwright's API<br/><small>Standard</small>"]:::neutral
    n288["Chromium, driven by Playwright<br/><small>Implementation</small>"]:::neutral
    n289["Playwright's browser, installed<br/><small>Implementation</small>"]:::neutral
    n290["Playwright<br/><small>Package</small>"]:::held
    n291["Commands of a program<br/><small>Port</small>"]:::neutral
    n292["Programs run<br/><small>Port</small>"]:::neutral
    n293["Programs run in memory<br/><small>Function</small>"]:::held
    n294["The programs a scenario keeps: the file it says a program writes is written when that program runs.<br/><small>Port</small>"]:::neutral
    n295["What repairs a project<br/><small>Port</small>"]:::neutral
    n296["The options of every command<br/><small>Decision</small>"]:::neutral
    n297["The SDLC's tooling is realized once<br/><small>Architecture decision</small>"]:::held
    n298["What the library's tools say<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph typescript["Standard library · TypeScript"]
    n299["List on several lines<br/><small>Syntax element</small>"]:::held
    n300["Type assertion<br/><small>Syntax element</small>"]:::held
    n301["Assignment<br/><small>Syntax element</small>"]:::held
    n302["Async function of a block<br/><small>Syntax element</small>"]:::held
    n303["Waiting<br/><small>Syntax element</small>"]:::held
    n304["Call<br/><small>Syntax element</small>"]:::held
    n305["Constant<br/><small>Syntax element</small>"]:::held
    n306["Default import<br/><small>Syntax element</small>"]:::held
    n307["Documentation comment<br/><small>Syntax element</small>"]:::held
    n308["Export<br/><small>Syntax element</small>"]:::held
    n309["Condition<br/><small>Syntax element</small>"]:::held
    n310["List on one line<br/><small>Syntax element</small>"]:::held
    n311["Comment<br/><small>Syntax element</small>"]:::held
    n312["Property access<br/><small>Syntax element</small>"]:::held
    n313["Title of a module<br/><small>Syntax element</small>"]:::held
    n314["Import of names<br/><small>Syntax element</small>"]:::held
    n315["Object on several lines<br/><small>Syntax element</small>"]:::held
    n316["Object<br/><small>Syntax element</small>"]:::held
    n317["Object type<br/><small>Syntax element</small>"]:::held
    n318["Optional property access<br/><small>Syntax element</small>"]:::held
    n319["Optional property of a type<br/><small>Syntax element</small>"]:::held
    n320["Group<br/><small>Syntax element</small>"]:::held
    n321["Property<br/><small>Syntax element</small>"]:::held
    n322["Strict inequality<br/><small>Syntax element</small>"]:::held
    n323["Text<br/><small>Syntax element</small>"]:::held
    n324["The syntax of the programs written in TypeScript<br/><small>Standard</small>"]:::neutral
    n325["Union type<br/><small>Syntax element</small>"]:::held
  end
  subgraph web["Standard library · Web"]
    n326["CSSOM View<br/><small>Standard</small>"]:::neutral
    n327["HTTP<br/><small>Standard</small>"]:::neutral
    n328["Media Queries Level 5<br/><small>Standard</small>"]:::neutral
    n329["Media types<br/><small>Standard</small>"]:::neutral
    n330["Screen Wake Lock API<br/><small>Standard</small>"]:::neutral
    n331["Server-sent events<br/><small>Standard</small>"]:::neutral
    n332["UI events<br/><small>Standard</small>"]:::neutral
    n333["URI<br/><small>Standard</small>"]:::neutral
    n334["Web Audio API<br/><small>Standard</small>"]:::neutral
    n335["Web Speech API<br/><small>Standard</small>"]:::neutral
  end
  n0 -->|Serves| n97
  n1 -->|Serves| n97
  n2 -->|Serves| n97
  n3 -->|Serves| n97
  n4 -->|Serves| n102
  n5 -->|Serves| n102
  n5 -->|Depends on| n25
  n5 -->|Depends on| n4
  n6 -->|Serves| n102
  n6 -->|Depends on| n5
  n7 -->|Serves| n102
  n7 -->|Depends on| n27
  n8 -->|Serves| n99
  n9 -->|Serves| n99
  n10 -->|Serves| n99
  n11 -->|Serves| n102
  n11 -->|Depends on| n9
  n11 -->|Depends on| n10
  n11 -->|Depends on| n25
  n11 -->|Depends on| n4
  n12 -->|Serves| n99
  n13 -->|Serves| n98
  n13 -->|Part of| n17
  n13 -->|For| n2
  n13 -->|Depends on| n14
  n13 -->|Depends on| n182
  n13 -->|Depends on| n37
  n13 -->|Depends on| n16
  n13 -->|Depends on| n244
  n13 -->|Depends on| n4
  n13 -->|Depends on| n6
  n13 -->|Depends on| n253
  n15 -->|Serves| n98
  n15 -->|Applied by| n17
  n15 -->|Applied by| n20
  n15 -->|Applied by| n19
  n15 -->|Applied by| n21
  n15 -->|Applied by| n72
  n16 -->|Written in| n270
  n17 -->|Depends on| n291
  n18 -->|Serves| n98
  n18 -->|Part of| n17
  n18 -->|For| n2
  n18 -->|Depends on| n24
  n18 -->|Depends on| n274
  n18 -->|Depends on| n292
  n18 -->|Depends on| n167
  n18 -->|Depends on| n16
  n18 -->|Depends on| n244
  n18 -->|Depends on| n253
  n18 -->|Depends on| n6
  n18 -->|Depends on| n7
  n18 -->|Depends on| n4
  n19 -->|Serves| n98
  n19 -->|Part of| n17
  n19 -->|For| n2
  n19 -->|Depends on| n23
  n19 -->|Depends on| n155
  n19 -->|Depends on| n173
  n19 -->|Depends on| n16
  n19 -->|Depends on| n244
  n19 -->|Depends on| n4
  n19 -->|Depends on| n253
  n19 -->|Depends on| n6
  n19 -->|Depends on| n7
  n20 -->|Serves| n98
  n20 -->|Part of| n17
  n20 -->|For| n2
  n20 -->|Depends on| n23
  n20 -->|Depends on| n155
  n20 -->|Depends on| n173
  n20 -->|Depends on| n16
  n20 -->|Depends on| n244
  n20 -->|Depends on| n4
  n20 -->|Depends on| n253
  n20 -->|Depends on| n6
  n21 -->|Serves| n98
  n21 -->|Part of| n17
  n21 -->|For| n2
  n21 -->|Depends on| n22
  n21 -->|Depends on| n274
  n21 -->|Depends on| n292
  n21 -->|Depends on| n16
  n21 -->|Depends on| n244
  n21 -->|Depends on| n5
  n21 -->|Depends on| n253
  n21 -->|Depends on| n6
  n25 -->|Serves| n99
  n26 -->|Serves| n99
  n27 -->|Serves| n99
  n28 -->|Serves| n99
  n29 -->|Serves| n99
  n30 -->|Serves| n101
  n30 -->|Applied by| n42
  n30 -->|Applied by| n39
  n30 -->|Applied by| n38
  n30 -->|Applied by| n36
  n30 -->|Applied by| n37
  n30 -->|Applied by| n33
  n30 -->|Applied by| n34
  n30 -->|Applied by| n32
  n30 -->|Applied by| n35
  n30 -->|Applied by| n40
  n31 -->|Written in| n270
  n32 -->|Serves| n101
  n32 -->|Implements| n37
  n32 -->|Implements| n34
  n32 -->|Depends on| n4
  n33 -->|Implements| n37
  n33 -->|Depends on| n31
  n36 -->|Implements| n42
  n36 -->|Depends on| n39
  n36 -->|Depends on| n31
  n38 -->|Implements| n42
  n38 -->|Depends on| n31
  n40 -->|Implements| n35
  n40 -->|Depends on| n31
  n41 -->|Serves| n99
  n43 -->|Serves| n99
  n44 -->|Serves| n99
  n45 -->|Serves| n99
  n46 -->|Serves| n99
  n47 -->|Serves| n99
  n48 -->|Defined by| n47
  n48 -->|Queries written in| n51
  n48 -->|Read by| n35
  n49 -->|Defined by| n44
  n49 -->|Queries written in| n51
  n49 -->|Read by| n35
  n50 -->|Defined by| n45
  n50 -->|Queries written in| n51
  n50 -->|Read by| n35
  n52 -->|Defined by| n25
  n52 -->|Queries written in| n51
  n52 -->|Read by| n35
  n52 -->|Watches the globals| n54
  n53 -->|Serves| n99
  n55 -->|Serves| n99
  n56 -->|Defined by| n55
  n56 -->|Queries written in| n51
  n56 -->|Read by| n35
  n57 -->|Serves| n99
  n58 -->|Serves| n99
  n59 -->|Written with| n64
  n59 -->|Serves| n99
  n60 -->|Serves| n99
  n62 -->|Written with| n64
  n62 -->|Serves| n99
  n63 -->|Serves| n99
  n64 -->|Written in| n61
  n65 -->|Serves| n104
  n66 -->|Serves| n104
  n67 -->|Serves| n101
  n68 -->|Serves| n104
  n69 -->|Serves| n100
  n70 -->|Serves| n100
  n71 -->|Serves| n100
  n72 -->|Serves| n100
  n73 -->|Serves| n100
  n74 -->|Serves| n100
  n75 -->|Serves| n100
  n77 -->|Implements| n90
  n77 -->|Implements| n91
  n78 -->|Implements| n76
  n78 -->|Depends on| n62
  n79 -->|Implements| n85
  n80 -->|Implements| n88
  n80 -->|Depends on| n332
  n81 -->|Implements| n89
  n82 -->|Implements| n93
  n82 -->|Depends on| n58
  n82 -->|Depends on| n335
  n83 -->|Implements| n90
  n83 -->|Depends on| n330
  n84 -->|Serves| n101
  n84 -->|Applied by| n89
  n84 -->|Applied by| n81
  n84 -->|Applied by| n87
  n84 -->|Applied by| n85
  n84 -->|Applied by| n79
  n84 -->|Applied by| n93
  n84 -->|Applied by| n82
  n84 -->|Applied by| n96
  n84 -->|Applied by| n92
  n84 -->|Applied by| n90
  n84 -->|Applied by| n83
  n84 -->|Applied by| n77
  n84 -->|Applied by| n91
  n84 -->|Applied by| n76
  n84 -->|Applied by| n78
  n84 -->|Applied by| n86
  n84 -->|Applied by| n95
  n86 -->|Implements| n76
  n86 -->|Implements| n95
  n86 -->|Depends on| n4
  n87 -->|Implements| n89
  n94 -->|Serves| n101
  n94 -->|Applied by| n88
  n94 -->|Applied by| n80
  n96 -->|Implements| n93
  n96 -->|Implements| n92
  n105 -->|Serves| n99
  n105 -->|Serves| n100
  n105 -->|Serves| n101
  n105 -->|Serves| n102
  n106 -->|Serves| n99
  n106 -->|Serves| n100
  n106 -->|Serves| n101
  n106 -->|Serves| n102
  n106 -->|Serves| n103
  n107 -->|Serves| n99
  n107 -->|Serves| n100
  n107 -->|Serves| n101
  n107 -->|Serves| n102
  n107 -->|Serves| n103
  n108 -->|Serves| n99
  n108 -->|Serves| n100
  n108 -->|Serves| n101
  n108 -->|Serves| n102
  n108 -->|Serves| n103
  n109 -->|Serves| n99
  n109 -->|Serves| n100
  n109 -->|Serves| n101
  n109 -->|Serves| n102
  n109 -->|Serves| n103
  n110 -->|Serves| n99
  n110 -->|Serves| n100
  n110 -->|Serves| n101
  n110 -->|Serves| n102
  n110 -->|Serves| n103
  n111 -->|Serves| n99
  n111 -->|Serves| n100
  n111 -->|Serves| n101
  n111 -->|Serves| n102
  n111 -->|Serves| n103
  n112 -->|Serves| n99
  n112 -->|Serves| n100
  n112 -->|Serves| n101
  n112 -->|Serves| n102
  n112 -->|Serves| n103
  n113 -->|Serves| n99
  n113 -->|Serves| n100
  n113 -->|Serves| n101
  n113 -->|Serves| n102
  n113 -->|Serves| n103
  n113 -->|Serves| n104
  n114 -->|Serves| n99
  n114 -->|Serves| n100
  n114 -->|Serves| n101
  n114 -->|Serves| n102
  n114 -->|Serves| n103
  n114 -->|Serves| n104
  n115 -->|Serves| n99
  n115 -->|Serves| n100
  n115 -->|Serves| n101
  n115 -->|Serves| n102
  n115 -->|Serves| n103
  n115 -->|Serves| n104
  n116 -->|Serves| n99
  n116 -->|Serves| n100
  n116 -->|Serves| n101
  n116 -->|Serves| n102
  n116 -->|Serves| n103
  n116 -->|Serves| n104
  n117 -->|Serves| n99
  n117 -->|Serves| n100
  n117 -->|Serves| n101
  n117 -->|Serves| n102
  n117 -->|Serves| n103
  n117 -->|Serves| n104
  n118 -->|Serves| n99
  n118 -->|Serves| n100
  n118 -->|Serves| n101
  n118 -->|Serves| n102
  n119 -->|Serves| n99
  n119 -->|Serves| n100
  n119 -->|Serves| n101
  n119 -->|Serves| n102
  n119 -->|Serves| n103
  n119 -->|Serves| n104
  n120 -->|Serves| n99
  n120 -->|Serves| n100
  n120 -->|Serves| n101
  n120 -->|Serves| n102
  n120 -->|Serves| n103
  n120 -->|Serves| n104
  n121 -->|Serves| n98
  n121 -->|Serves| n99
  n121 -->|Serves| n100
  n121 -->|Serves| n101
  n121 -->|Serves| n102
  n121 -->|Serves| n103
  n121 -->|Serves| n104
  n122 -->|Serves| n98
  n122 -->|Serves| n99
  n122 -->|Serves| n100
  n122 -->|Serves| n101
  n122 -->|Serves| n102
  n122 -->|Serves| n103
  n122 -->|Serves| n104
  n123 -->|Serves| n98
  n123 -->|Serves| n99
  n123 -->|Serves| n100
  n123 -->|Serves| n101
  n123 -->|Serves| n102
  n123 -->|Serves| n103
  n123 -->|Serves| n104
  n124 -->|Serves| n98
  n124 -->|Serves| n99
  n124 -->|Serves| n100
  n124 -->|Serves| n101
  n124 -->|Serves| n102
  n124 -->|Serves| n103
  n124 -->|Serves| n104
  n125 -->|Serves| n98
  n125 -->|Serves| n99
  n125 -->|Serves| n100
  n125 -->|Serves| n101
  n125 -->|Serves| n102
  n125 -->|Serves| n103
  n125 -->|Serves| n104
  n126 -->|Serves| n98
  n126 -->|Serves| n99
  n126 -->|Serves| n100
  n126 -->|Serves| n101
  n126 -->|Serves| n102
  n126 -->|Serves| n103
  n126 -->|Serves| n104
  n127 -->|Serves| n98
  n127 -->|Serves| n99
  n127 -->|Serves| n100
  n127 -->|Serves| n101
  n127 -->|Serves| n102
  n127 -->|Serves| n103
  n127 -->|Serves| n104
  n128 -->|Serves| n98
  n128 -->|Serves| n99
  n128 -->|Serves| n100
  n128 -->|Serves| n101
  n128 -->|Serves| n102
  n128 -->|Serves| n103
  n128 -->|Serves| n104
  n129 -->|Serves| n98
  n129 -->|Serves| n99
  n129 -->|Serves| n100
  n129 -->|Serves| n101
  n129 -->|Serves| n102
  n129 -->|Serves| n103
  n129 -->|Serves| n104
  n130 -->|Serves| n98
  n130 -->|Serves| n99
  n130 -->|Serves| n100
  n130 -->|Serves| n101
  n130 -->|Serves| n102
  n130 -->|Serves| n103
  n130 -->|Serves| n104
  n131 -->|Serves| n98
  n131 -->|Serves| n99
  n131 -->|Serves| n100
  n131 -->|Serves| n101
  n131 -->|Serves| n102
  n131 -->|Serves| n103
  n131 -->|Serves| n104
  n132 -->|Serves| n98
  n132 -->|Serves| n99
  n132 -->|Serves| n100
  n132 -->|Serves| n101
  n132 -->|Serves| n102
  n132 -->|Serves| n103
  n132 -->|Serves| n104
  n133 -->|Serves| n99
  n133 -->|Serves| n100
  n133 -->|Serves| n101
  n133 -->|Serves| n102
  n134 -->|Serves| n98
  n134 -->|Serves| n99
  n134 -->|Serves| n100
  n134 -->|Serves| n101
  n134 -->|Serves| n102
  n134 -->|Serves| n103
  n134 -->|Serves| n104
  n135 -->|Serves| n98
  n135 -->|Serves| n99
  n135 -->|Serves| n100
  n135 -->|Serves| n101
  n135 -->|Serves| n102
  n135 -->|Serves| n103
  n135 -->|Serves| n104
  n136 -->|Serves| n98
  n136 -->|Serves| n99
  n136 -->|Serves| n100
  n136 -->|Serves| n101
  n136 -->|Serves| n102
  n136 -->|Serves| n103
  n136 -->|Serves| n104
  n137 -->|Serves| n98
  n137 -->|Serves| n99
  n137 -->|Serves| n100
  n137 -->|Serves| n101
  n137 -->|Serves| n102
  n137 -->|Serves| n103
  n137 -->|Serves| n104
  n138 -->|Serves| n98
  n138 -->|Serves| n99
  n138 -->|Serves| n100
  n138 -->|Serves| n101
  n138 -->|Serves| n102
  n138 -->|Serves| n103
  n138 -->|Serves| n104
  n139 -->|Serves| n97
  n139 -->|Serves| n98
  n139 -->|Serves| n99
  n139 -->|Serves| n100
  n139 -->|Serves| n101
  n139 -->|Serves| n102
  n139 -->|Serves| n103
  n139 -->|Serves| n104
  n140 -->|Serves| n97
  n140 -->|Serves| n98
  n140 -->|Serves| n99
  n140 -->|Serves| n100
  n140 -->|Serves| n101
  n140 -->|Serves| n102
  n140 -->|Serves| n103
  n140 -->|Serves| n104
  n141 -->|Serves| n97
  n141 -->|Serves| n98
  n141 -->|Serves| n99
  n141 -->|Serves| n100
  n141 -->|Serves| n101
  n141 -->|Serves| n102
  n141 -->|Serves| n103
  n141 -->|Serves| n104
  n142 -->|Serves| n97
  n142 -->|Serves| n98
  n142 -->|Serves| n99
  n142 -->|Serves| n100
  n142 -->|Serves| n101
  n142 -->|Serves| n102
  n142 -->|Serves| n103
  n142 -->|Serves| n104
  n143 -->|Serves| n97
  n143 -->|Serves| n98
  n143 -->|Serves| n99
  n143 -->|Serves| n100
  n143 -->|Serves| n101
  n143 -->|Serves| n102
  n143 -->|Serves| n103
  n143 -->|Serves| n104
  n144 -->|Serves| n97
  n144 -->|Serves| n98
  n144 -->|Serves| n99
  n144 -->|Serves| n100
  n144 -->|Serves| n101
  n144 -->|Serves| n102
  n144 -->|Serves| n103
  n144 -->|Serves| n104
  n145 -->|Serves| n97
  n145 -->|Serves| n98
  n145 -->|Serves| n99
  n145 -->|Serves| n100
  n145 -->|Serves| n101
  n145 -->|Serves| n102
  n145 -->|Serves| n103
  n145 -->|Serves| n104
  n146 -->|Serves| n99
  n146 -->|Serves| n100
  n146 -->|Serves| n101
  n146 -->|Serves| n102
  n147 -->|Serves| n99
  n147 -->|Serves| n100
  n147 -->|Serves| n101
  n147 -->|Serves| n102
  n148 -->|Serves| n99
  n148 -->|Serves| n100
  n148 -->|Serves| n101
  n148 -->|Serves| n102
  n149 -->|Serves| n99
  n149 -->|Serves| n100
  n149 -->|Serves| n101
  n149 -->|Serves| n102
  n150 -->|Serves| n99
  n150 -->|Serves| n100
  n150 -->|Serves| n101
  n150 -->|Serves| n102
  n150 -->|Serves| n103
  n151 -->|Serves| n99
  n151 -->|Serves| n100
  n151 -->|Serves| n101
  n151 -->|Serves| n102
  n151 -->|Serves| n103
  n153 -->|Implements| n152
  n153 -->|Depends on| n163
  n153 -->|Depends on| n169
  n153 -->|Depends on| n172
  n153 -->|Depends on| n246
  n153 -->|Depends on| n248
  n153 -->|Depends on| n244
  n154 -->|Implements| n152
  n154 -->|Depends on| n163
  n154 -->|Depends on| n169
  n154 -->|Depends on| n168
  n154 -->|Depends on| n246
  n154 -->|Depends on| n248
  n154 -->|Depends on| n244
  n154 -->|Depends on| n6
  n156 -->|Serves| n101
  n156 -->|Implements| n155
  n156 -->|Implements| n157
  n158 -->|Serves| n101
  n158 -->|Depends on| n159
  n159 -->|Serves| n101
  n161 -->|Implements| n155
  n161 -->|Depends on| n162
  n161 -->|Depends on| n246
  n161 -->|Depends on| n248
  n161 -->|Depends on| n244
  n161 -->|Depends on| n6
  n161 -->|Depends on| n264
  n162 -->|Serves| n99
  n163 -->|Serves| n99
  n164 -->|Implements| n173
  n164 -->|Depends on| n169
  n164 -->|Depends on| n168
  n164 -->|Depends on| n246
  n164 -->|Depends on| n248
  n164 -->|Depends on| n244
  n164 -->|Depends on| n6
  n164 -->|Depends on| n7
  n164 -->|Depends on| n152
  n165 -->|Implements| n176
  n165 -->|Depends on| n169
  n165 -->|Depends on| n246
  n165 -->|Depends on| n248
  n165 -->|Depends on| n244
  n165 -->|Depends on| n172
  n165 -->|Depends on| n6
  n165 -->|Depends on| n7
  n166 -->|Implements| n182
  n166 -->|Depends on| n170
  n166 -->|Depends on| n160
  n166 -->|Depends on| n246
  n166 -->|Depends on| n248
  n166 -->|Depends on| n244
  n166 -->|Depends on| n247
  n166 -->|Depends on| n6
  n167 -->|Serves| n99
  n168 -->|Serves| n99
  n169 -->|Serves| n99
  n170 -->|Serves| n99
  n171 -->|Serves| n101
  n172 -->|Serves| n99
  n174 -->|Serves| n101
  n174 -->|Implements| n173
  n174 -->|Implements| n175
  n174 -->|Depends on| n169
  n174 -->|Depends on| n168
  n174 -->|Depends on| n6
  n177 -->|Serves| n101
  n177 -->|Depends on| n180
  n178 -->|Serves| n101
  n178 -->|Implements| n176
  n178 -->|Implements| n179
  n180 -->|Serves| n101
  n181 -->|Serves| n101
  n181 -->|Applied by| n172
  n181 -->|Applied by| n180
  n181 -->|Applied by| n177
  n181 -->|Applied by| n159
  n181 -->|Applied by| n158
  n181 -->|Applied by| n171
  n181 -->|Applied by| n176
  n181 -->|Applied by| n165
  n181 -->|Applied by| n179
  n181 -->|Applied by| n178
  n183 -->|Serves| n101
  n183 -->|Applied by| n160
  n183 -->|Applied by| n182
  n183 -->|Applied by| n166
  n183 -->|Applied by| n185
  n183 -->|Applied by| n184
  n184 -->|Serves| n101
  n184 -->|Implements| n182
  n184 -->|Implements| n185
  n186 -->|Serves| n101
  n186 -->|Implements| n200
  n186 -->|Depends on| n196
  n188 -->|Serves| n101
  n188 -->|Implements| n190
  n188 -->|Implements| n189
  n191 -->|Implements| n200
  n192 -->|Implements| n201
  n193 -->|Implements| n187
  n194 -->|Serves| n101
  n194 -->|Applied by| n200
  n194 -->|Applied by| n201
  n194 -->|Applied by| n187
  n194 -->|Applied by| n190
  n194 -->|Applied by| n191
  n194 -->|Applied by| n192
  n194 -->|Applied by| n193
  n194 -->|Applied by| n199
  n194 -->|Applied by| n186
  n194 -->|Applied by| n197
  n194 -->|Applied by| n188
  n195 -->|Written in| n270
  n197 -->|Serves| n101
  n197 -->|Implements| n187
  n197 -->|Implements| n198
  n197 -->|Depends on| n248
  n197 -->|Depends on| n327
  n197 -->|Depends on| n6
  n197 -->|Depends on| n195
  n199 -->|Implements| n190
  n202 -->|Verifies| n87
  n202 -->|Verifies| n96
  n202 -->|Verifies| n77
  n202 -->|Verifies| n86
  n202 -->|In| n228
  n202 -->|Depends on| n89
  n202 -->|Depends on| n93
  n202 -->|Depends on| n92
  n202 -->|Depends on| n90
  n202 -->|Depends on| n91
  n202 -->|Depends on| n76
  n202 -->|Depends on| n95
  n202 -->|Depends on| n221
  n202 -->|Depends on| n4
  n202 -->|Depends on| n219
  n203 -->|Verifies| n11
  n203 -->|In| n228
  n203 -->|Depends on| n11
  n203 -->|Depends on| n221
  n203 -->|Depends on| n4
  n203 -->|Depends on| n219
  n204 -->|Verifies| n178
  n204 -->|Verifies| n158
  n204 -->|In| n228
  n204 -->|Depends on| n176
  n204 -->|Depends on| n158
  n204 -->|Depends on| n221
  n204 -->|Depends on| n219
  n204 -->|Depends on| n4
  n205 -->|Chooses| n267
  n205 -->|In| n228
  n205 -->|Follows| n73
  n205 -->|Serves| n101
  n206 -->|Serves| n101
  n206 -->|Applied by| n207
  n206 -->|Applied by| n230
  n206 -->|Applied by| n225
  n206 -->|Applied by| n208
  n206 -->|Applied by| n214
  n206 -->|Applied by| n205
  n207 -->|Chooses| n87
  n207 -->|Chooses| n96
  n207 -->|Chooses| n77
  n207 -->|Chooses| n86
  n207 -->|Chooses| n275
  n207 -->|Chooses| n268
  n207 -->|Chooses| n178
  n207 -->|Chooses| n156
  n207 -->|Chooses| n174
  n207 -->|Chooses| n293
  n207 -->|Chooses| n186
  n207 -->|Chooses| n197
  n207 -->|Chooses| n188
  n207 -->|Chooses| n184
  n207 -->|Chooses| n32
  n207 -->|In| n228
  n207 -->|Follows| n75
  n207 -->|Serves| n101
  n208 -->|In| n228
  n208 -->|Follows| n75
  n208 -->|Serves| n101
  n209 -->|Verifies| n40
  n209 -->|In| n228
  n209 -->|Depends on| n35
  n209 -->|Depends on| n50
  n209 -->|Depends on| n49
  n209 -->|Depends on| n52
  n209 -->|Depends on| n4
  n209 -->|Depends on| n221
  n209 -->|Depends on| n219
  n210 -->|Verifies| n272
  n210 -->|Verifies| n271
  n210 -->|Verifies| n267
  n210 -->|In| n228
  n210 -->|Depends on| n272
  n210 -->|Depends on| n271
  n210 -->|Depends on| n220
  n210 -->|Depends on| n263
  n210 -->|Depends on| n280
  n210 -->|Depends on| n296
  n210 -->|Depends on| n244
  n210 -->|Depends on| n279
  n210 -->|Depends on| n219
  n211 -->|Verifies| n19
  n211 -->|Verifies| n20
  n211 -->|Verifies| n156
  n211 -->|Verifies| n174
  n211 -->|Verifies| n224
  n211 -->|In| n228
  n211 -->|Depends on| n20
  n211 -->|Depends on| n19
  n211 -->|Depends on| n157
  n211 -->|Depends on| n175
  n211 -->|Depends on| n221
  n211 -->|Depends on| n16
  n211 -->|Depends on| n219
  n211 -->|Depends on| n4
  n211 -->|Depends on| n244
  n212 -->|Verifies| n21
  n212 -->|Verifies| n293
  n212 -->|Verifies| n223
  n212 -->|In| n228
  n212 -->|Depends on| n21
  n212 -->|Depends on| n274
  n212 -->|Depends on| n294
  n212 -->|Depends on| n221
  n212 -->|Depends on| n16
  n212 -->|Depends on| n219
  n212 -->|Depends on| n4
  n212 -->|Depends on| n5
  n212 -->|Depends on| n244
  n213 -->|Verifies| n20
  n213 -->|Verifies| n156
  n213 -->|Verifies| n174
  n213 -->|Verifies| n224
  n213 -->|In| n228
  n213 -->|Depends on| n20
  n213 -->|Depends on| n157
  n213 -->|Depends on| n175
  n213 -->|Depends on| n221
  n213 -->|Depends on| n16
  n213 -->|Depends on| n219
  n213 -->|Depends on| n4
  n213 -->|Depends on| n244
  n214 -->|Chooses| n40
  n214 -->|In| n228
  n214 -->|Follows| n70
  n214 -->|Serves| n101
  n215 -->|Verifies| n178
  n215 -->|Verifies| n177
  n215 -->|In| n228
  n215 -->|Depends on| n176
  n215 -->|Depends on| n179
  n215 -->|Depends on| n177
  n215 -->|Depends on| n221
  n215 -->|Depends on| n219
  n215 -->|Depends on| n4
  n216 -->|Verifies| n186
  n216 -->|Verifies| n197
  n216 -->|Verifies| n188
  n216 -->|Verifies| n192
  n216 -->|In| n228
  n216 -->|Depends on| n200
  n216 -->|Depends on| n196
  n216 -->|Depends on| n187
  n216 -->|Depends on| n198
  n216 -->|Depends on| n201
  n216 -->|Depends on| n190
  n216 -->|Depends on| n189
  n216 -->|Depends on| n248
  n216 -->|Depends on| n6
  n216 -->|Depends on| n221
  n216 -->|Depends on| n219
  n217 -->|Verifies| n13
  n217 -->|Verifies| n184
  n217 -->|Verifies| n32
  n217 -->|Verifies| n218
  n217 -->|In| n228
  n217 -->|Depends on| n13
  n217 -->|Depends on| n185
  n217 -->|Depends on| n34
  n217 -->|Depends on| n221
  n217 -->|Depends on| n16
  n217 -->|Depends on| n219
  n217 -->|Depends on| n4
  n217 -->|Depends on| n6
  n217 -->|Depends on| n244
  n217 -->|Depends on| n253
  n218 -->|Serves| n101
  n218 -->|Implements| n14
  n218 -->|Depends on| n221
  n219 -->|Written in| n222
  n223 -->|Serves| n101
  n223 -->|Implements| n22
  n223 -->|Depends on| n221
  n224 -->|Serves| n101
  n224 -->|Implements| n23
  n224 -->|Depends on| n221
  n225 -->|Chooses| n224
  n225 -->|Chooses| n223
  n225 -->|Chooses| n218
  n225 -->|Chooses| n226
  n225 -->|In| n228
  n225 -->|Follows| n75
  n225 -->|Serves| n101
  n226 -->|Serves| n101
  n226 -->|Implements| n24
  n226 -->|Depends on| n221
  n227 -->|Verifies| n18
  n227 -->|Verifies| n293
  n227 -->|Verifies| n275
  n227 -->|Verifies| n226
  n227 -->|In| n228
  n227 -->|Depends on| n18
  n227 -->|Depends on| n274
  n227 -->|Depends on| n276
  n227 -->|Depends on| n294
  n227 -->|Depends on| n221
  n227 -->|Depends on| n16
  n227 -->|Depends on| n219
  n227 -->|Depends on| n244
  n229 -->|Verifies| n275
  n229 -->|Verifies| n268
  n229 -->|In| n228
  n229 -->|Depends on| n274
  n229 -->|Depends on| n276
  n229 -->|Depends on| n277
  n229 -->|Depends on| n269
  n229 -->|Depends on| n221
  n229 -->|Depends on| n219
  n230 -->|Chooses| n192
  n230 -->|In| n228
  n230 -->|Follows| n70
  n230 -->|Serves| n101
  n231 -->|Serves| n104
  n232 -->|Serves| n104
  n233 -->|Serves| n104
  n234 -->|Serves| n104
  n235 -->|Ships| n242
  n235 -->|Follows the policy| n243
  n236 -->|Serves| n104
  n238 -->|Runs elsewhere| n235
  n238 -->|Its writer's settings| n237
  n239 -->|Serves| n104
  n240 -->|Serves| n104
  n241 -->|Ships| n238
  n243 -->|Its obligations| n234
  n243 -->|Its obligations| n239
  n243 -->|Its obligations| n233
  n243 -->|Its obligations| n240
  n243 -->|Its obligations| n236
  n243 -->|Its obligations| n231
  n243 -->|Its obligations| n232
  n244 -->|Serves| n99
  n245 -->|Serves| n99
  n246 -->|Serves| n99
  n247 -->|Serves| n99
  n248 -->|Serves| n99
  n249 -->|Serves| n99
  n250 -->|Serves| n99
  n251 -->|Serves| n99
  n252 -->|Serves| n99
  n253 -->|Serves| n99
  n255 -->|Serves| n101
  n256 -->|Chooses| n267
  n256 -->|Chooses| n273
  n256 -->|Chooses| n38
  n256 -->|Chooses| n281
  n256 -->|Chooses| n191
  n256 -->|Chooses| n192
  n256 -->|Chooses| n193
  n256 -->|Chooses| n199
  n256 -->|Chooses| n40
  n256 -->|In| n258
  n257 -->|Serves| n101
  n259 -->|Chooses| n80
  n259 -->|In| n254
  n260 -->|Serves| n101
  n260 -->|Applied by| n256
  n260 -->|Applied by| n259
  n261 -->|Serves| n99
  n262 -->|Serves| n99
  n264 -->|Serves| n99
  n265 -->|Serves| n99
  n267 -->|Serves| n101
  n267 -->|Implements| n266
  n267 -->|Depends on| n329
  n267 -->|Depends on| n263
  n267 -->|Depends on| n4
  n268 -->|Implements| n277
  n268 -->|Implements| n269
  n268 -->|Depends on| n4
  n271 -->|Serves| n101
  n271 -->|Depends on| n280
  n271 -->|Depends on| n296
  n271 -->|Depends on| n5
  n271 -->|Depends on| n4
  n272 -->|Serves| n101
  n272 -->|Depends on| n271
  n272 -->|Depends on| n266
  n272 -->|Depends on| n280
  n272 -->|Depends on| n296
  n272 -->|Depends on| n244
  n272 -->|Depends on| n7
  n272 -->|Depends on| n5
  n272 -->|Depends on| n279
  n273 -->|Implements| n291
  n273 -->|Depends on| n244
  n273 -->|Depends on| n272
  n275 -->|Implements| n274
  n275 -->|Implements| n276
  n275 -->|Depends on| n11
  n275 -->|Depends on| n6
  n279 -->|Written in| n270
  n280 -->|Serves| n99
  n281 -->|Implements| n274
  n281 -->|Depends on| n12
  n281 -->|Depends on| n247
  n283 -->|Implements| n291
  n283 -->|Depends on| n245
  n283 -->|Depends on| n244
  n283 -->|Depends on| n7
  n283 -->|Depends on| n272
  n284 -->|Implements| n292
  n284 -->|Depends on| n246
  n284 -->|Depends on| n248
  n284 -->|Depends on| n244
  n284 -->|Depends on| n253
  n285 -->|Serves| n101
  n287 -->|Serves| n99
  n288 -->|Implements| n277
  n288 -->|Uses| n290
  n288 -->|Depends on| n278
  n288 -->|Depends on| n287
  n288 -->|Depends on| n4
  n288 -->|Depends on| n62
  n289 -->|Implements| n282
  n289 -->|Uses| n290
  n289 -->|Depends on| n298
  n293 -->|Serves| n101
  n293 -->|Implements| n292
  n293 -->|Implements| n294
  n293 -->|Depends on| n244
  n293 -->|Depends on| n274
  n297 -->|Serves| n101
  n297 -->|Applied by| n291
  n297 -->|Applied by| n283
  n297 -->|Applied by| n273
  n297 -->|Applied by| n282
  n297 -->|Applied by| n289
  n297 -->|Applied by| n295
  n297 -->|Applied by| n274
  n297 -->|Applied by| n276
  n297 -->|Applied by| n281
  n297 -->|Applied by| n275
  n297 -->|Applied by| n277
  n297 -->|Applied by| n288
  n297 -->|Applied by| n269
  n297 -->|Applied by| n268
  n297 -->|Applied by| n286
  n298 -->|Written in| n270
  n299 -->|Defined by| n324
  n299 -->|Read in| n52
  n299 -->|Depends on| n324
  n300 -->|Defined by| n324
  n300 -->|Read in| n52
  n300 -->|Depends on| n324
  n301 -->|Defined by| n324
  n301 -->|Read in| n52
  n301 -->|Depends on| n324
  n302 -->|Defined by| n324
  n302 -->|Read in| n52
  n302 -->|Depends on| n324
  n303 -->|Defined by| n324
  n303 -->|Read in| n52
  n303 -->|Depends on| n324
  n304 -->|Defined by| n324
  n304 -->|Read in| n52
  n304 -->|Depends on| n324
  n305 -->|Defined by| n324
  n305 -->|Read in| n52
  n305 -->|Depends on| n324
  n306 -->|Defined by| n324
  n306 -->|Read in| n52
  n306 -->|Depends on| n324
  n306 -->|Depends on| n323
  n307 -->|Defined by| n324
  n307 -->|Read in| n52
  n307 -->|Depends on| n324
  n308 -->|Defined by| n324
  n308 -->|Read in| n52
  n308 -->|Depends on| n324
  n309 -->|Defined by| n324
  n309 -->|Read in| n52
  n309 -->|Depends on| n324
  n310 -->|Defined by| n324
  n310 -->|Read in| n52
  n310 -->|Depends on| n324
  n311 -->|Defined by| n324
  n311 -->|Read in| n52
  n311 -->|Depends on| n324
  n312 -->|Defined by| n324
  n312 -->|Read in| n52
  n312 -->|Depends on| n324
  n313 -->|Defined by| n324
  n313 -->|Read in| n52
  n313 -->|Depends on| n324
  n314 -->|Defined by| n324
  n314 -->|Read in| n52
  n314 -->|Depends on| n324
  n314 -->|Depends on| n323
  n315 -->|Defined by| n324
  n315 -->|Read in| n52
  n315 -->|Depends on| n324
  n316 -->|Defined by| n324
  n316 -->|Read in| n52
  n316 -->|Depends on| n324
  n316 -->|Depends on| n4
  n317 -->|Defined by| n324
  n317 -->|Read in| n52
  n317 -->|Depends on| n324
  n318 -->|Defined by| n324
  n318 -->|Read in| n52
  n318 -->|Depends on| n324
  n319 -->|Defined by| n324
  n319 -->|Read in| n52
  n319 -->|Depends on| n324
  n320 -->|Defined by| n324
  n320 -->|Read in| n52
  n320 -->|Depends on| n324
  n321 -->|Defined by| n324
  n321 -->|Read in| n52
  n321 -->|Depends on| n324
  n321 -->|Depends on| n323
  n322 -->|Defined by| n324
  n322 -->|Read in| n52
  n322 -->|Depends on| n324
  n323 -->|Defined by| n324
  n323 -->|Read in| n52
  n323 -->|Depends on| n324
  n325 -->|Defined by| n324
  n325 -->|Read in| n52
  n325 -->|Depends on| n324
  n326 -->|Serves| n99
  n327 -->|Serves| n99
  n328 -->|Serves| n99
  n329 -->|Serves| n99
  n330 -->|Serves| n99
  n331 -->|Serves| n99
  n332 -->|Serves| n99
  n333 -->|Serves| n99
  n334 -->|Serves| n99
  n335 -->|Serves| n99
  n41 -.->|Refines| n6
  n324 -.->|Refines| n264
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
