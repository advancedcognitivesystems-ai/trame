# Layers

*The graph in force on 6 December 2026, ordered by distance to the goals.*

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
    n154["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n155["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n156["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n157["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n158["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph repository["Standard library · Repositories on GitHub"]
    n159["The automatic merge<br/><small>Port</small>"]:::neutral
    n160["The automatic merge, by GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n161["The automatic merge, in a session of Claude Code<br/><small>Implementation</small>"]:::neutral
    n162["The branches<br/><small>Port</small>"]:::neutral
    n163["Branches kept in memory<br/><small>Function</small>"]:::held
    n164["The branches a scenario keeps<br/><small>Port</small>"]:::neutral
    n165["An environment compared with its settings<br/><small>Function</small>"]:::held
    n166["The parts of an environment<br/><small>Vocabulary</small>"]:::neutral
    n167["The artefact that keeps a shipment's evidence<br/><small>Decision</small>"]:::neutral
    n168["Git's branches<br/><small>Implementation</small>"]:::neutral
    n169["Git's command line<br/><small>Standard</small>"]:::neutral
    n170["GitHub's ways of asking a merge once it holds<br/><small>Standard</small>"]:::neutral
    n171["GitHub's pull requests, by its command line<br/><small>Implementation</small>"]:::neutral
    n172["GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n173["GitHub's command line, for runs<br/><small>Implementation</small>"]:::neutral
    n174["A site on GitHub Pages<br/><small>Standard</small>"]:::neutral
    n175["GitHub's API for pull requests<br/><small>Standard</small>"]:::neutral
    n176["GitHub's API for a repository<br/><small>Standard</small>"]:::neutral
    n177["GitHub's runs and attestations<br/><small>Standard</small>"]:::neutral
    n178["Where an identity is kept<br/><small>Vocabulary</small>"]:::neutral
    n179["How GitHub merges a pull request<br/><small>Vocabulary</small>"]:::neutral
    n180["Pull requests<br/><small>Port</small>"]:::neutral
    n181["Pull requests kept in memory<br/><small>Function</small>"]:::held
    n182["The pull requests a scenario keeps<br/><small>Port</small>"]:::neutral
    n183["A repository on GitHub<br/><small>Port</small>"]:::neutral
    n184["A repository compared with its settings<br/><small>Function</small>"]:::held
    n185["A repository kept in memory<br/><small>Function</small>"]:::held
    n186["The repositories a scenario keeps<br/><small>Port</small>"]:::neutral
    n187["The parts of a repository's settings<br/><small>Vocabulary</small>"]:::neutral
    n188["A repository is set by its project's graph<br/><small>Architecture decision</small>"]:::held
    n189["The runs of a repository<br/><small>Port</small>"]:::neutral
    n190["What a run kept comes back by a pull request<br/><small>Architecture decision</small>"]:::held
    n191["Runs kept in memory<br/><small>Function</small>"]:::held
    n192["The runs a scenario keeps<br/><small>Port</small>"]:::neutral
  end
  subgraph running["Standard library · Running"]
    n193["A clock stopped<br/><small>Function</small>"]:::held
    n194["Serving HTTP<br/><small>Port</small>"]:::neutral
    n195["Lines kept<br/><small>Function</small>"]:::held
    n196["The lines printed<br/><small>Port</small>"]:::neutral
    n197["Printing as it goes<br/><small>Port</small>"]:::neutral
    n198["The machine's clock<br/><small>Implementation</small>"]:::neutral
    n199["The machine's timers<br/><small>Implementation</small>"]:::held
    n200["A server of Node.js<br/><small>Implementation</small>"]:::neutral
    n201["A command that keeps running asks the machine through ports<br/><small>Architecture decision</small>"]:::held
    n202["What a realization of this module says<br/><small>Message catalog</small>"]:::neutral
    n203["The instant of the scenarios<br/><small>Decision</small>"]:::neutral
    n204["A server in memory<br/><small>Function</small>"]:::held
    n205["The server asked<br/><small>Port</small>"]:::neutral
    n206["The standard output<br/><small>Implementation</small>"]:::neutral
    n207["The clock<br/><small>Port</small>"]:::neutral
    n208["Timers<br/><small>Port</small>"]:::neutral
  end
  subgraph scenarios["Standard library · Scenarios"]
    n209["Who calls, kept in memory<br/><small>Scenario</small>"]:::held
    n210["The device, in memory<br/><small>Scenario</small>"]:::held
    n211["Seeded draws keep their promise<br/><small>Scenario</small>"]:::held
    n212["An environment kept in memory<br/><small>Scenario</small>"]:::held
    n213["The formats of the scenarios<br/><small>Technical choice</small>"]:::held
    n214["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n215["In memory<br/><small>Technical choice</small>"]:::held
    n216["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n217["The languages read by the engine<br/><small>Scenario</small>"]:::held
    n218["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
    n219["A pull request merged once it holds<br/><small>Scenario</small>"]:::held
    n220["A version carried across the projects<br/><small>Scenario</small>"]:::held
    n221["A pull request opened<br/><small>Scenario</small>"]:::held
    n222["Read by the engine that builds<br/><small>Technical choice</small>"]:::held
    n223["A repository kept in memory<br/><small>Scenario</small>"]:::held
    n224["Running, in memory<br/><small>Scenario</small>"]:::held
    n225["A run brought back only when GitHub attests it<br/><small>Scenario</small>"]:::held
    n226["Where the scenarios' runs are brought back from<br/><small>Function</small>"]:::held
    n227["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n228["A command's line, in the scenarios<br/><small>Decision</small>"]:::neutral
    n229["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n230["The language of the library's scenarios<br/><small>Decision</small>"]:::neutral
    n231["How the scenarios' versions are carried<br/><small>Function</small>"]:::held
    n232["How the scenarios' pull requests are opened<br/><small>Function</small>"]:::held
    n233["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n234["How the scenarios' site is made<br/><small>Function</small>"]:::held
    n235["A site made from its projects<br/><small>Scenario</small>"]:::held
    n236["Test<br/><small>Environment</small>"]:::neutral
    n237["The tooling, in memory<br/><small>Scenario</small>"]:::held
    n238["Waiting on the machine<br/><small>Technical choice</small>"]:::held
  end
  subgraph sdlc["Standard library · SDLC"]
    n239["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n240["Its data reviewed<br/><small>Obligation</small>"]:::neutral
    n241["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n242["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n243["The next version<br/><small>Shipment</small>"]:::unknown
    n244["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n245["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n246["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n247["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n248["Its rules held<br/><small>Obligation</small>"]:::neutral
    n249["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n250["The standard library<br/><small>Artefact</small>"]:::unknown
    n251["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph system["Standard library · System"]
    n252["Exit status<br/><small>Standard</small>"]:::neutral
    n253["Node.js process arguments<br/><small>Standard</small>"]:::neutral
    n254["Node.js command line and child processes<br/><small>Standard</small>"]:::neutral
    n255["Node.js character encodings<br/><small>Standard</small>"]:::neutral
    n256["Node.js events<br/><small>Standard</small>"]:::neutral
    n257["Node.js module specifiers<br/><small>Standard</small>"]:::neutral
    n258["Node.js process and console<br/><small>Standard</small>"]:::neutral
    n259["npm's command line<br/><small>Standard</small>"]:::neutral
    n260["npm's manifest<br/><small>Standard</small>"]:::neutral
    n261["POSIX signals and errors<br/><small>Standard</small>"]:::neutral
  end
  subgraph taken["Standard library · What it takes"]
    n262["Browser<br/><small>Environment</small>"]:::neutral
    n263["commands<br/><small>Package</small>"]:::neutral
    n264["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n265["documents<br/><small>Package</small>"]:::neutral
    n266["Local<br/><small>Environment</small>"]:::neutral
    n267["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n268["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph text["Standard library · Text"]
    n269["Positions in a file<br/><small>Standard</small>"]:::neutral
    n270["Characters that do not show<br/><small>Standard</small>"]:::neutral
    n271["JSON formatting<br/><small>Decision</small>"]:::neutral
    n272["Text file<br/><small>Standard</small>"]:::neutral
    n273["Unified differences<br/><small>Standard</small>"]:::neutral
  end
  subgraph tooling["Standard library · Tooling"]
    n274["Formats of an answer<br/><small>Port</small>"]:::neutral
    n275["Documents in JSON<br/><small>Function</small>"]:::held
    n276["A browser kept in memory<br/><small>Function</small>"]:::held
    n277["Browser script<br/><small>Port</small>"]:::neutral
    n278["The language the library's commands and tools speak in.<br/><small>Decision</small>"]:::neutral
    n279["A command's line, read<br/><small>Function</small>"]:::held
    n280["Commands, their lines read and their answers written<br/><small>Function</small>"]:::held
    n281["Commands run in the engine<br/><small>Implementation</small>"]:::neutral
    n282["Project files<br/><small>Port</small>"]:::neutral
    n283["Files kept in memory<br/><small>Function</small>"]:::held
    n284["Files written<br/><small>Port</small>"]:::neutral
    n285["Headless browser<br/><small>Port</small>"]:::neutral
    n286["Chromium without a screen<br/><small>Decision</small>"]:::neutral
    n287["What std's exposures say of a line<br/><small>Message catalog</small>"]:::neutral
    n288["Long options<br/><small>Standard</small>"]:::neutral
    n289["The machine's files<br/><small>Implementation</small>"]:::neutral
    n290["What the machine must also have<br/><small>Port</small>"]:::neutral
    n291["Node's command line<br/><small>Implementation</small>"]:::neutral
    n292["Programs run by Node<br/><small>Implementation</small>"]:::neutral
    n293["Where a package comes from<br/><small>Vocabulary</small>"]:::neutral
    n294["Where a package comes from<br/><small>Port</small>"]:::neutral
    n295["Playwright's API<br/><small>Standard</small>"]:::neutral
    n296["Chromium, driven by Playwright<br/><small>Implementation</small>"]:::neutral
    n297["Playwright's browser, installed<br/><small>Implementation</small>"]:::neutral
    n298["Playwright<br/><small>Package</small>"]:::held
    n299["Commands of a program<br/><small>Port</small>"]:::neutral
    n300["Programs run<br/><small>Port</small>"]:::neutral
    n301["Programs run in memory<br/><small>Function</small>"]:::held
    n302["The programs a scenario keeps: the file it says a program writes is written when that program runs.<br/><small>Port</small>"]:::neutral
    n303["What repairs a project<br/><small>Port</small>"]:::neutral
    n304["The options of every command<br/><small>Decision</small>"]:::neutral
    n305["The SDLC's tooling is realized once<br/><small>Architecture decision</small>"]:::held
    n306["What the library's tools say<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph typescript["Standard library · TypeScript"]
    n307["List on several lines<br/><small>Syntax element</small>"]:::held
    n308["Type assertion<br/><small>Syntax element</small>"]:::held
    n309["Assignment<br/><small>Syntax element</small>"]:::held
    n310["Async function of a block<br/><small>Syntax element</small>"]:::held
    n311["Waiting<br/><small>Syntax element</small>"]:::held
    n312["Call<br/><small>Syntax element</small>"]:::held
    n313["Constant<br/><small>Syntax element</small>"]:::held
    n314["Default import<br/><small>Syntax element</small>"]:::held
    n315["Documentation comment<br/><small>Syntax element</small>"]:::held
    n316["Export<br/><small>Syntax element</small>"]:::held
    n317["Condition<br/><small>Syntax element</small>"]:::held
    n318["List on one line<br/><small>Syntax element</small>"]:::held
    n319["Comment<br/><small>Syntax element</small>"]:::held
    n320["Property access<br/><small>Syntax element</small>"]:::held
    n321["Title of a module<br/><small>Syntax element</small>"]:::held
    n322["Import of names<br/><small>Syntax element</small>"]:::held
    n323["Object on several lines<br/><small>Syntax element</small>"]:::held
    n324["Object<br/><small>Syntax element</small>"]:::held
    n325["Object type<br/><small>Syntax element</small>"]:::held
    n326["Optional property access<br/><small>Syntax element</small>"]:::held
    n327["Optional property of a type<br/><small>Syntax element</small>"]:::held
    n328["Group<br/><small>Syntax element</small>"]:::held
    n329["Property<br/><small>Syntax element</small>"]:::held
    n330["Strict inequality<br/><small>Syntax element</small>"]:::held
    n331["Text<br/><small>Syntax element</small>"]:::held
    n332["The syntax of the programs written in TypeScript<br/><small>Standard</small>"]:::neutral
    n333["Union type<br/><small>Syntax element</small>"]:::held
  end
  subgraph web["Standard library · Web"]
    n334["CSSOM View<br/><small>Standard</small>"]:::neutral
    n335["HTTP<br/><small>Standard</small>"]:::neutral
    n336["Media Queries Level 5<br/><small>Standard</small>"]:::neutral
    n337["Media types<br/><small>Standard</small>"]:::neutral
    n338["Screen Wake Lock API<br/><small>Standard</small>"]:::neutral
    n339["Server-sent events<br/><small>Standard</small>"]:::neutral
    n340["UI events<br/><small>Standard</small>"]:::neutral
    n341["URI<br/><small>Standard</small>"]:::neutral
    n342["Web Audio API<br/><small>Standard</small>"]:::neutral
    n343["Web Speech API<br/><small>Standard</small>"]:::neutral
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
  n17 -->|Depends on| n189
  n17 -->|Depends on| n41
  n17 -->|Depends on| n20
  n17 -->|Depends on| n252
  n17 -->|Depends on| n8
  n17 -->|Depends on| n10
  n17 -->|Depends on| n261
  n19 -->|Serves| n102
  n19 -->|Applied by| n21
  n19 -->|Applied by| n24
  n19 -->|Applied by| n23
  n19 -->|Applied by| n25
  n19 -->|Applied by| n76
  n20 -->|Written in| n278
  n21 -->|Depends on| n299
  n22 -->|Serves| n102
  n22 -->|Part of| n21
  n22 -->|For| n6
  n22 -->|Depends on| n28
  n22 -->|Depends on| n282
  n22 -->|Depends on| n300
  n22 -->|Depends on| n174
  n22 -->|Depends on| n20
  n22 -->|Depends on| n252
  n22 -->|Depends on| n261
  n22 -->|Depends on| n10
  n22 -->|Depends on| n11
  n22 -->|Depends on| n8
  n23 -->|Serves| n102
  n23 -->|Part of| n21
  n23 -->|For| n6
  n23 -->|Depends on| n27
  n23 -->|Depends on| n162
  n23 -->|Depends on| n180
  n23 -->|Depends on| n20
  n23 -->|Depends on| n252
  n23 -->|Depends on| n8
  n23 -->|Depends on| n261
  n23 -->|Depends on| n10
  n23 -->|Depends on| n11
  n24 -->|Serves| n102
  n24 -->|Part of| n21
  n24 -->|For| n6
  n24 -->|Depends on| n27
  n24 -->|Depends on| n162
  n24 -->|Depends on| n180
  n24 -->|Depends on| n20
  n24 -->|Depends on| n252
  n24 -->|Depends on| n8
  n24 -->|Depends on| n261
  n24 -->|Depends on| n10
  n25 -->|Serves| n102
  n25 -->|Part of| n21
  n25 -->|For| n6
  n25 -->|Depends on| n26
  n25 -->|Depends on| n282
  n25 -->|Depends on| n300
  n25 -->|Depends on| n20
  n25 -->|Depends on| n252
  n25 -->|Depends on| n9
  n25 -->|Depends on| n261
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
  n35 -->|Written in| n278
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
  n84 -->|Depends on| n340
  n85 -->|Implements| n93
  n86 -->|Implements| n97
  n86 -->|Depends on| n62
  n86 -->|Depends on| n343
  n87 -->|Implements| n94
  n87 -->|Depends on| n338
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
  n154 -->|Serves| n103
  n154 -->|Serves| n104
  n154 -->|Serves| n105
  n154 -->|Serves| n106
  n155 -->|Serves| n103
  n155 -->|Serves| n104
  n155 -->|Serves| n105
  n155 -->|Serves| n106
  n156 -->|Serves| n103
  n156 -->|Serves| n104
  n156 -->|Serves| n105
  n156 -->|Serves| n106
  n157 -->|Serves| n103
  n157 -->|Serves| n104
  n157 -->|Serves| n105
  n157 -->|Serves| n106
  n157 -->|Serves| n107
  n158 -->|Serves| n103
  n158 -->|Serves| n104
  n158 -->|Serves| n105
  n158 -->|Serves| n106
  n158 -->|Serves| n107
  n160 -->|Implements| n159
  n160 -->|Depends on| n170
  n160 -->|Depends on| n176
  n160 -->|Depends on| n179
  n160 -->|Depends on| n254
  n160 -->|Depends on| n256
  n160 -->|Depends on| n252
  n161 -->|Implements| n159
  n161 -->|Depends on| n170
  n161 -->|Depends on| n176
  n161 -->|Depends on| n175
  n161 -->|Depends on| n254
  n161 -->|Depends on| n256
  n161 -->|Depends on| n252
  n161 -->|Depends on| n10
  n163 -->|Serves| n105
  n163 -->|Implements| n162
  n163 -->|Implements| n164
  n165 -->|Serves| n105
  n165 -->|Depends on| n166
  n166 -->|Serves| n105
  n168 -->|Implements| n162
  n168 -->|Depends on| n169
  n168 -->|Depends on| n254
  n168 -->|Depends on| n256
  n168 -->|Depends on| n252
  n168 -->|Depends on| n10
  n168 -->|Depends on| n272
  n169 -->|Serves| n103
  n170 -->|Serves| n103
  n171 -->|Implements| n180
  n171 -->|Depends on| n176
  n171 -->|Depends on| n175
  n171 -->|Depends on| n254
  n171 -->|Depends on| n256
  n171 -->|Depends on| n252
  n171 -->|Depends on| n10
  n171 -->|Depends on| n11
  n171 -->|Depends on| n159
  n172 -->|Implements| n183
  n172 -->|Depends on| n176
  n172 -->|Depends on| n254
  n172 -->|Depends on| n256
  n172 -->|Depends on| n252
  n172 -->|Depends on| n179
  n172 -->|Depends on| n10
  n172 -->|Depends on| n11
  n173 -->|Implements| n189
  n173 -->|Depends on| n177
  n173 -->|Depends on| n167
  n173 -->|Depends on| n16
  n173 -->|Depends on| n254
  n173 -->|Depends on| n256
  n173 -->|Depends on| n252
  n173 -->|Depends on| n255
  n173 -->|Depends on| n10
  n174 -->|Serves| n103
  n175 -->|Serves| n103
  n176 -->|Serves| n103
  n177 -->|Serves| n103
  n178 -->|Serves| n105
  n179 -->|Serves| n103
  n181 -->|Serves| n105
  n181 -->|Implements| n180
  n181 -->|Implements| n182
  n181 -->|Depends on| n176
  n181 -->|Depends on| n175
  n181 -->|Depends on| n10
  n184 -->|Serves| n105
  n184 -->|Depends on| n187
  n185 -->|Serves| n105
  n185 -->|Implements| n183
  n185 -->|Implements| n186
  n187 -->|Serves| n105
  n188 -->|Serves| n105
  n188 -->|Applied by| n179
  n188 -->|Applied by| n187
  n188 -->|Applied by| n184
  n188 -->|Applied by| n166
  n188 -->|Applied by| n165
  n188 -->|Applied by| n178
  n188 -->|Applied by| n183
  n188 -->|Applied by| n172
  n188 -->|Applied by| n186
  n188 -->|Applied by| n185
  n190 -->|Serves| n105
  n190 -->|Applied by| n167
  n190 -->|Applied by| n189
  n190 -->|Applied by| n173
  n190 -->|Applied by| n192
  n190 -->|Applied by| n191
  n191 -->|Serves| n105
  n191 -->|Implements| n189
  n191 -->|Implements| n192
  n193 -->|Serves| n105
  n193 -->|Implements| n207
  n193 -->|Depends on| n203
  n195 -->|Serves| n105
  n195 -->|Implements| n197
  n195 -->|Implements| n196
  n198 -->|Implements| n207
  n199 -->|Implements| n208
  n200 -->|Implements| n194
  n201 -->|Serves| n105
  n201 -->|Applied by| n207
  n201 -->|Applied by| n208
  n201 -->|Applied by| n194
  n201 -->|Applied by| n197
  n201 -->|Applied by| n198
  n201 -->|Applied by| n199
  n201 -->|Applied by| n200
  n201 -->|Applied by| n206
  n201 -->|Applied by| n193
  n201 -->|Applied by| n204
  n201 -->|Applied by| n195
  n202 -->|Written in| n278
  n204 -->|Serves| n105
  n204 -->|Implements| n194
  n204 -->|Implements| n205
  n204 -->|Depends on| n256
  n204 -->|Depends on| n335
  n204 -->|Depends on| n10
  n204 -->|Depends on| n202
  n206 -->|Implements| n197
  n209 -->|Verifies| n1
  n209 -->|In| n236
  n209 -->|Depends on| n5
  n209 -->|Depends on| n229
  n209 -->|Depends on| n227
  n210 -->|Verifies| n91
  n210 -->|Verifies| n100
  n210 -->|Verifies| n81
  n210 -->|Verifies| n90
  n210 -->|In| n236
  n210 -->|Depends on| n93
  n210 -->|Depends on| n97
  n210 -->|Depends on| n96
  n210 -->|Depends on| n94
  n210 -->|Depends on| n95
  n210 -->|Depends on| n80
  n210 -->|Depends on| n99
  n210 -->|Depends on| n229
  n210 -->|Depends on| n8
  n210 -->|Depends on| n227
  n211 -->|Verifies| n15
  n211 -->|In| n236
  n211 -->|Depends on| n15
  n211 -->|Depends on| n229
  n211 -->|Depends on| n8
  n211 -->|Depends on| n227
  n212 -->|Verifies| n185
  n212 -->|Verifies| n165
  n212 -->|In| n236
  n212 -->|Depends on| n183
  n212 -->|Depends on| n165
  n212 -->|Depends on| n229
  n212 -->|Depends on| n227
  n212 -->|Depends on| n8
  n213 -->|Chooses| n275
  n213 -->|In| n236
  n213 -->|Follows| n77
  n213 -->|Serves| n105
  n214 -->|Serves| n105
  n214 -->|Applied by| n215
  n214 -->|Applied by| n238
  n214 -->|Applied by| n233
  n214 -->|Applied by| n216
  n214 -->|Applied by| n222
  n214 -->|Applied by| n213
  n215 -->|Chooses| n91
  n215 -->|Chooses| n100
  n215 -->|Chooses| n81
  n215 -->|Chooses| n90
  n215 -->|Chooses| n283
  n215 -->|Chooses| n276
  n215 -->|Chooses| n185
  n215 -->|Chooses| n163
  n215 -->|Chooses| n181
  n215 -->|Chooses| n301
  n215 -->|Chooses| n193
  n215 -->|Chooses| n204
  n215 -->|Chooses| n195
  n215 -->|Chooses| n191
  n215 -->|Chooses| n36
  n215 -->|Chooses| n1
  n215 -->|In| n236
  n215 -->|Follows| n79
  n215 -->|Serves| n105
  n216 -->|In| n236
  n216 -->|Follows| n79
  n216 -->|Serves| n105
  n217 -->|Verifies| n44
  n217 -->|In| n236
  n217 -->|Depends on| n39
  n217 -->|Depends on| n54
  n217 -->|Depends on| n53
  n217 -->|Depends on| n56
  n217 -->|Depends on| n8
  n217 -->|Depends on| n229
  n217 -->|Depends on| n227
  n218 -->|Verifies| n280
  n218 -->|Verifies| n279
  n218 -->|Verifies| n275
  n218 -->|In| n236
  n218 -->|Depends on| n280
  n218 -->|Depends on| n279
  n218 -->|Depends on| n228
  n218 -->|Depends on| n271
  n218 -->|Depends on| n288
  n218 -->|Depends on| n304
  n218 -->|Depends on| n252
  n218 -->|Depends on| n287
  n218 -->|Depends on| n227
  n219 -->|Verifies| n23
  n219 -->|Verifies| n24
  n219 -->|Verifies| n163
  n219 -->|Verifies| n181
  n219 -->|Verifies| n232
  n219 -->|In| n236
  n219 -->|Depends on| n24
  n219 -->|Depends on| n23
  n219 -->|Depends on| n164
  n219 -->|Depends on| n182
  n219 -->|Depends on| n229
  n219 -->|Depends on| n20
  n219 -->|Depends on| n227
  n219 -->|Depends on| n8
  n219 -->|Depends on| n252
  n220 -->|Verifies| n25
  n220 -->|Verifies| n301
  n220 -->|Verifies| n231
  n220 -->|In| n236
  n220 -->|Depends on| n25
  n220 -->|Depends on| n282
  n220 -->|Depends on| n302
  n220 -->|Depends on| n229
  n220 -->|Depends on| n20
  n220 -->|Depends on| n227
  n220 -->|Depends on| n8
  n220 -->|Depends on| n9
  n220 -->|Depends on| n252
  n221 -->|Verifies| n24
  n221 -->|Verifies| n163
  n221 -->|Verifies| n181
  n221 -->|Verifies| n232
  n221 -->|In| n236
  n221 -->|Depends on| n24
  n221 -->|Depends on| n164
  n221 -->|Depends on| n182
  n221 -->|Depends on| n229
  n221 -->|Depends on| n20
  n221 -->|Depends on| n227
  n221 -->|Depends on| n8
  n221 -->|Depends on| n252
  n222 -->|Chooses| n44
  n222 -->|In| n236
  n222 -->|Follows| n74
  n222 -->|Serves| n105
  n223 -->|Verifies| n185
  n223 -->|Verifies| n184
  n223 -->|In| n236
  n223 -->|Depends on| n183
  n223 -->|Depends on| n186
  n223 -->|Depends on| n184
  n223 -->|Depends on| n229
  n223 -->|Depends on| n227
  n223 -->|Depends on| n8
  n224 -->|Verifies| n193
  n224 -->|Verifies| n204
  n224 -->|Verifies| n195
  n224 -->|Verifies| n199
  n224 -->|In| n236
  n224 -->|Depends on| n207
  n224 -->|Depends on| n203
  n224 -->|Depends on| n194
  n224 -->|Depends on| n205
  n224 -->|Depends on| n208
  n224 -->|Depends on| n197
  n224 -->|Depends on| n196
  n224 -->|Depends on| n256
  n224 -->|Depends on| n10
  n224 -->|Depends on| n229
  n224 -->|Depends on| n227
  n225 -->|Verifies| n17
  n225 -->|Verifies| n191
  n225 -->|Verifies| n36
  n225 -->|Verifies| n226
  n225 -->|In| n236
  n225 -->|Depends on| n17
  n225 -->|Depends on| n192
  n225 -->|Depends on| n38
  n225 -->|Depends on| n229
  n225 -->|Depends on| n20
  n225 -->|Depends on| n227
  n225 -->|Depends on| n8
  n225 -->|Depends on| n10
  n225 -->|Depends on| n252
  n225 -->|Depends on| n261
  n226 -->|Serves| n105
  n226 -->|Implements| n18
  n226 -->|Depends on| n229
  n227 -->|Written in| n230
  n231 -->|Serves| n105
  n231 -->|Implements| n26
  n231 -->|Depends on| n229
  n232 -->|Serves| n105
  n232 -->|Implements| n27
  n232 -->|Depends on| n229
  n233 -->|Chooses| n232
  n233 -->|Chooses| n231
  n233 -->|Chooses| n226
  n233 -->|Chooses| n234
  n233 -->|In| n236
  n233 -->|Follows| n79
  n233 -->|Serves| n105
  n234 -->|Serves| n105
  n234 -->|Implements| n28
  n234 -->|Depends on| n229
  n235 -->|Verifies| n22
  n235 -->|Verifies| n301
  n235 -->|Verifies| n283
  n235 -->|Verifies| n234
  n235 -->|In| n236
  n235 -->|Depends on| n22
  n235 -->|Depends on| n282
  n235 -->|Depends on| n284
  n235 -->|Depends on| n302
  n235 -->|Depends on| n229
  n235 -->|Depends on| n20
  n235 -->|Depends on| n227
  n235 -->|Depends on| n252
  n237 -->|Verifies| n283
  n237 -->|Verifies| n276
  n237 -->|In| n236
  n237 -->|Depends on| n282
  n237 -->|Depends on| n284
  n237 -->|Depends on| n285
  n237 -->|Depends on| n277
  n237 -->|Depends on| n229
  n237 -->|Depends on| n227
  n238 -->|Chooses| n199
  n238 -->|In| n236
  n238 -->|Follows| n74
  n238 -->|Serves| n105
  n239 -->|Serves| n108
  n240 -->|Serves| n108
  n241 -->|Serves| n108
  n242 -->|Serves| n108
  n243 -->|Ships| n250
  n243 -->|Follows the policy| n251
  n244 -->|Serves| n108
  n246 -->|Runs elsewhere| n243
  n246 -->|Its writer's settings| n245
  n247 -->|Serves| n108
  n248 -->|Serves| n108
  n249 -->|Ships| n246
  n251 -->|Its obligations| n242
  n251 -->|Its obligations| n247
  n251 -->|Its obligations| n241
  n251 -->|Its obligations| n248
  n251 -->|Its obligations| n244
  n251 -->|Its obligations| n239
  n251 -->|Its obligations| n240
  n252 -->|Serves| n103
  n253 -->|Serves| n103
  n254 -->|Serves| n103
  n255 -->|Serves| n103
  n256 -->|Serves| n103
  n257 -->|Serves| n103
  n258 -->|Serves| n103
  n259 -->|Serves| n103
  n260 -->|Serves| n103
  n261 -->|Serves| n103
  n263 -->|Serves| n105
  n264 -->|Chooses| n275
  n264 -->|Chooses| n281
  n264 -->|Chooses| n42
  n264 -->|Chooses| n289
  n264 -->|Chooses| n198
  n264 -->|Chooses| n199
  n264 -->|Chooses| n200
  n264 -->|Chooses| n206
  n264 -->|Chooses| n44
  n264 -->|In| n266
  n265 -->|Serves| n105
  n267 -->|Chooses| n84
  n267 -->|In| n262
  n268 -->|Serves| n105
  n268 -->|Applied by| n264
  n268 -->|Applied by| n267
  n269 -->|Serves| n103
  n270 -->|Serves| n103
  n272 -->|Serves| n103
  n273 -->|Serves| n103
  n275 -->|Serves| n105
  n275 -->|Implements| n274
  n275 -->|Depends on| n337
  n275 -->|Depends on| n271
  n275 -->|Depends on| n8
  n276 -->|Implements| n285
  n276 -->|Implements| n277
  n276 -->|Depends on| n8
  n279 -->|Serves| n105
  n279 -->|Depends on| n288
  n279 -->|Depends on| n304
  n279 -->|Depends on| n9
  n279 -->|Depends on| n8
  n280 -->|Serves| n105
  n280 -->|Depends on| n279
  n280 -->|Depends on| n274
  n280 -->|Depends on| n288
  n280 -->|Depends on| n304
  n280 -->|Depends on| n252
  n280 -->|Depends on| n11
  n280 -->|Depends on| n9
  n280 -->|Depends on| n287
  n281 -->|Implements| n299
  n281 -->|Depends on| n252
  n281 -->|Depends on| n280
  n283 -->|Implements| n282
  n283 -->|Implements| n284
  n283 -->|Depends on| n15
  n283 -->|Depends on| n10
  n287 -->|Written in| n278
  n288 -->|Serves| n103
  n289 -->|Implements| n282
  n289 -->|Depends on| n16
  n289 -->|Depends on| n255
  n291 -->|Implements| n299
  n291 -->|Depends on| n253
  n291 -->|Depends on| n252
  n291 -->|Depends on| n11
  n291 -->|Depends on| n280
  n292 -->|Implements| n300
  n292 -->|Depends on| n254
  n292 -->|Depends on| n256
  n292 -->|Depends on| n252
  n292 -->|Depends on| n261
  n293 -->|Serves| n105
  n295 -->|Serves| n103
  n296 -->|Implements| n285
  n296 -->|Uses| n298
  n296 -->|Depends on| n286
  n296 -->|Depends on| n295
  n296 -->|Depends on| n8
  n296 -->|Depends on| n66
  n297 -->|Implements| n290
  n297 -->|Uses| n298
  n297 -->|Depends on| n306
  n301 -->|Serves| n105
  n301 -->|Implements| n300
  n301 -->|Implements| n302
  n301 -->|Depends on| n252
  n301 -->|Depends on| n282
  n305 -->|Serves| n105
  n305 -->|Applied by| n299
  n305 -->|Applied by| n291
  n305 -->|Applied by| n281
  n305 -->|Applied by| n290
  n305 -->|Applied by| n297
  n305 -->|Applied by| n303
  n305 -->|Applied by| n282
  n305 -->|Applied by| n284
  n305 -->|Applied by| n289
  n305 -->|Applied by| n283
  n305 -->|Applied by| n285
  n305 -->|Applied by| n296
  n305 -->|Applied by| n277
  n305 -->|Applied by| n276
  n305 -->|Applied by| n294
  n306 -->|Written in| n278
  n307 -->|Defined by| n332
  n307 -->|Read in| n56
  n307 -->|Depends on| n332
  n308 -->|Defined by| n332
  n308 -->|Read in| n56
  n308 -->|Depends on| n332
  n309 -->|Defined by| n332
  n309 -->|Read in| n56
  n309 -->|Depends on| n332
  n310 -->|Defined by| n332
  n310 -->|Read in| n56
  n310 -->|Depends on| n332
  n311 -->|Defined by| n332
  n311 -->|Read in| n56
  n311 -->|Depends on| n332
  n312 -->|Defined by| n332
  n312 -->|Read in| n56
  n312 -->|Depends on| n332
  n313 -->|Defined by| n332
  n313 -->|Read in| n56
  n313 -->|Depends on| n332
  n314 -->|Defined by| n332
  n314 -->|Read in| n56
  n314 -->|Depends on| n332
  n314 -->|Depends on| n331
  n315 -->|Defined by| n332
  n315 -->|Read in| n56
  n315 -->|Depends on| n332
  n316 -->|Defined by| n332
  n316 -->|Read in| n56
  n316 -->|Depends on| n332
  n317 -->|Defined by| n332
  n317 -->|Read in| n56
  n317 -->|Depends on| n332
  n318 -->|Defined by| n332
  n318 -->|Read in| n56
  n318 -->|Depends on| n332
  n319 -->|Defined by| n332
  n319 -->|Read in| n56
  n319 -->|Depends on| n332
  n320 -->|Defined by| n332
  n320 -->|Read in| n56
  n320 -->|Depends on| n332
  n321 -->|Defined by| n332
  n321 -->|Read in| n56
  n321 -->|Depends on| n332
  n322 -->|Defined by| n332
  n322 -->|Read in| n56
  n322 -->|Depends on| n332
  n322 -->|Depends on| n331
  n323 -->|Defined by| n332
  n323 -->|Read in| n56
  n323 -->|Depends on| n332
  n324 -->|Defined by| n332
  n324 -->|Read in| n56
  n324 -->|Depends on| n332
  n324 -->|Depends on| n8
  n325 -->|Defined by| n332
  n325 -->|Read in| n56
  n325 -->|Depends on| n332
  n326 -->|Defined by| n332
  n326 -->|Read in| n56
  n326 -->|Depends on| n332
  n327 -->|Defined by| n332
  n327 -->|Read in| n56
  n327 -->|Depends on| n332
  n328 -->|Defined by| n332
  n328 -->|Read in| n56
  n328 -->|Depends on| n332
  n329 -->|Defined by| n332
  n329 -->|Read in| n56
  n329 -->|Depends on| n332
  n329 -->|Depends on| n331
  n330 -->|Defined by| n332
  n330 -->|Read in| n56
  n330 -->|Depends on| n332
  n331 -->|Defined by| n332
  n331 -->|Read in| n56
  n331 -->|Depends on| n332
  n333 -->|Defined by| n332
  n333 -->|Read in| n56
  n333 -->|Depends on| n332
  n334 -->|Serves| n103
  n335 -->|Serves| n103
  n336 -->|Serves| n103
  n337 -->|Serves| n103
  n338 -->|Serves| n103
  n339 -->|Serves| n103
  n340 -->|Serves| n103
  n341 -->|Serves| n103
  n342 -->|Serves| n103
  n343 -->|Serves| n103
  n45 -.->|Refines| n10
  n332 -.->|Refines| n272
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
