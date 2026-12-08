# Layers

*The graph in force on 8 December 2026, ordered by distance to the goals.*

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
    n156["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n157["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n158["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n159["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n160["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph repository["Standard library · Repositories on GitHub"]
    n161["The automatic merge<br/><small>Port</small>"]:::neutral
    n162["The automatic merge, by GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n163["The automatic merge, in a session of Claude Code<br/><small>Implementation</small>"]:::neutral
    n164["The branches<br/><small>Port</small>"]:::neutral
    n165["Branches kept in memory<br/><small>Function</small>"]:::held
    n166["The branches a scenario keeps<br/><small>Port</small>"]:::neutral
    n167["An environment compared with its settings<br/><small>Function</small>"]:::held
    n168["The parts of an environment<br/><small>Vocabulary</small>"]:::neutral
    n169["The artefact that keeps a shipment's evidence<br/><small>Decision</small>"]:::neutral
    n170["Git's branches<br/><small>Implementation</small>"]:::neutral
    n171["Git's command line<br/><small>Standard</small>"]:::neutral
    n172["GitHub's ways of asking a merge once it holds<br/><small>Standard</small>"]:::neutral
    n173["GitHub's pull requests, by its command line<br/><small>Implementation</small>"]:::neutral
    n174["GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n175["GitHub's command line, for runs<br/><small>Implementation</small>"]:::neutral
    n176["A site on GitHub Pages<br/><small>Standard</small>"]:::neutral
    n177["GitHub's API for pull requests<br/><small>Standard</small>"]:::neutral
    n178["GitHub's API for a repository<br/><small>Standard</small>"]:::neutral
    n179["GitHub's runs and attestations<br/><small>Standard</small>"]:::neutral
    n180["Where an identity is kept<br/><small>Vocabulary</small>"]:::neutral
    n181["Merged by a person<br/><small>Function</small>"]:::held
    n182["Merged once it holds, unless people decided<br/><small>Function</small>"]:::held
    n183["Merged when it holds<br/><small>Function</small>"]:::held
    n184["How GitHub merges a pull request<br/><small>Vocabulary</small>"]:::neutral
    n185["How a pull request is merged<br/><small>Port</small>"]:::neutral
    n186["How a pull request merges is a strategy<br/><small>Architecture decision</small>"]:::held
    n187["Pull requests<br/><small>Port</small>"]:::neutral
    n188["Pull requests kept in memory<br/><small>Function</small>"]:::held
    n189["The pull requests a scenario keeps<br/><small>Port</small>"]:::neutral
    n190["A repository on GitHub<br/><small>Port</small>"]:::neutral
    n191["A repository compared with its settings<br/><small>Function</small>"]:::held
    n192["A repository kept in memory<br/><small>Function</small>"]:::held
    n193["The repositories a scenario keeps<br/><small>Port</small>"]:::neutral
    n194["The parts of a repository's settings<br/><small>Vocabulary</small>"]:::neutral
    n195["A repository is set by its project's graph<br/><small>Architecture decision</small>"]:::held
    n196["The runs of a repository<br/><small>Port</small>"]:::neutral
    n197["What a run kept comes back by a pull request<br/><small>Architecture decision</small>"]:::held
    n198["Runs kept in memory<br/><small>Function</small>"]:::held
    n199["The runs a scenario keeps<br/><small>Port</small>"]:::neutral
  end
  subgraph running["Standard library · Running"]
    n200["A clock stopped<br/><small>Function</small>"]:::held
    n201["Serving HTTP<br/><small>Port</small>"]:::neutral
    n202["Lines kept<br/><small>Function</small>"]:::held
    n203["The lines printed<br/><small>Port</small>"]:::neutral
    n204["Printing as it goes<br/><small>Port</small>"]:::neutral
    n205["The machine's clock<br/><small>Implementation</small>"]:::neutral
    n206["The machine's timers<br/><small>Implementation</small>"]:::held
    n207["A server of Node.js<br/><small>Implementation</small>"]:::neutral
    n208["A command that keeps running asks the machine through ports<br/><small>Architecture decision</small>"]:::held
    n209["What a realization of this module says<br/><small>Message catalog</small>"]:::neutral
    n210["The instant of the scenarios<br/><small>Decision</small>"]:::neutral
    n211["A server in memory<br/><small>Function</small>"]:::held
    n212["The server asked<br/><small>Port</small>"]:::neutral
    n213["The standard output<br/><small>Implementation</small>"]:::neutral
    n214["The clock<br/><small>Port</small>"]:::neutral
    n215["Timers<br/><small>Port</small>"]:::neutral
  end
  subgraph scenarios["Standard library · Scenarios"]
    n216["Each way of merging where it is played<br/><small>Technical choice</small>"]:::held
    n217["Who calls, kept in memory<br/><small>Scenario</small>"]:::held
    n218["The device, in memory<br/><small>Scenario</small>"]:::held
    n219["Seeded draws keep their promise<br/><small>Scenario</small>"]:::held
    n220["Every way of merging is played<br/><small>Architecture decision</small>"]:::held
    n221["An environment kept in memory<br/><small>Scenario</small>"]:::held
    n222["The formats of the scenarios<br/><small>Technical choice</small>"]:::held
    n223["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n224["In memory<br/><small>Technical choice</small>"]:::held
    n225["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n226["The languages read by the engine<br/><small>Scenario</small>"]:::held
    n227["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
    n228["Merged by a person, played<br/><small>Scenario</small>"]:::held
    n229["A pull request merged once it holds<br/><small>Scenario</small>"]:::held
    n230["Merged unless people decided, played<br/><small>Scenario</small>"]:::held
    n231["Merged when it holds, played<br/><small>Scenario</small>"]:::held
    n232["Merged by a person<br/><small>Environment</small>"]:::neutral
    n233["What the scenarios of merging check<br/><small>Message catalog</small>"]:::neutral
    n234["Ways of merging, played<br/><small>Decision</small>"]:::neutral
    n235["A version carried across the projects<br/><small>Scenario</small>"]:::held
    n236["A pull request opened<br/><small>Scenario</small>"]:::held
    n237["Read by the engine that builds<br/><small>Technical choice</small>"]:::held
    n238["A repository kept in memory<br/><small>Scenario</small>"]:::held
    n239["Running, in memory<br/><small>Scenario</small>"]:::held
    n240["A run brought back only when GitHub attests it<br/><small>Scenario</small>"]:::held
    n241["Where the scenarios' runs are brought back from<br/><small>Function</small>"]:::held
    n242["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n243["A command's line, in the scenarios<br/><small>Decision</small>"]:::neutral
    n244["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n245["The language of the library's scenarios<br/><small>Decision</small>"]:::neutral
    n246["How the scenarios' versions are carried<br/><small>Function</small>"]:::held
    n247["How the scenarios' pull requests are opened<br/><small>Function</small>"]:::held
    n248["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n249["How the scenarios' site is made<br/><small>Function</small>"]:::held
    n250["A site made from its projects<br/><small>Scenario</small>"]:::held
    n251["Test<br/><small>Environment</small>"]:::neutral
    n252["The tooling, in memory<br/><small>Scenario</small>"]:::held
    n253["Waiting on the machine<br/><small>Technical choice</small>"]:::held
    n254["Merged when it holds<br/><small>Environment</small>"]:::neutral
    n255["Merged when it holds, where it is played<br/><small>Technical choice</small>"]:::held
  end
  subgraph sdlc["Standard library · SDLC"]
    n256["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n257["Its data reviewed<br/><small>Obligation</small>"]:::neutral
    n258["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n259["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n260["The next version<br/><small>Shipment</small>"]:::unknown
    n261["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n262["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n263["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n264["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n265["Its rules held<br/><small>Obligation</small>"]:::neutral
    n266["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n267["The standard library<br/><small>Artefact</small>"]:::unknown
    n268["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph system["Standard library · System"]
    n269["Exit status<br/><small>Standard</small>"]:::neutral
    n270["Node.js process arguments<br/><small>Standard</small>"]:::neutral
    n271["Node.js command line and child processes<br/><small>Standard</small>"]:::neutral
    n272["Node.js character encodings<br/><small>Standard</small>"]:::neutral
    n273["Node.js events<br/><small>Standard</small>"]:::neutral
    n274["Node.js module specifiers<br/><small>Standard</small>"]:::neutral
    n275["Node.js process and console<br/><small>Standard</small>"]:::neutral
    n276["npm's command line<br/><small>Standard</small>"]:::neutral
    n277["npm's manifest<br/><small>Standard</small>"]:::neutral
    n278["POSIX signals and errors<br/><small>Standard</small>"]:::neutral
  end
  subgraph taken["Standard library · What it takes"]
    n279["Browser<br/><small>Environment</small>"]:::neutral
    n280["commands<br/><small>Package</small>"]:::neutral
    n281["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n282["documents<br/><small>Package</small>"]:::neutral
    n283["Local<br/><small>Environment</small>"]:::neutral
    n284["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n285["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph text["Standard library · Text"]
    n286["Positions in a file<br/><small>Standard</small>"]:::neutral
    n287["Characters that do not show<br/><small>Standard</small>"]:::neutral
    n288["JSON formatting<br/><small>Decision</small>"]:::neutral
    n289["Text file<br/><small>Standard</small>"]:::neutral
    n290["Unified differences<br/><small>Standard</small>"]:::neutral
  end
  subgraph tooling["Standard library · Tooling"]
    n291["Formats of an answer<br/><small>Port</small>"]:::neutral
    n292["Documents in JSON<br/><small>Function</small>"]:::held
    n293["A browser kept in memory<br/><small>Function</small>"]:::held
    n294["Browser script<br/><small>Port</small>"]:::neutral
    n295["The language the library's commands and tools speak in.<br/><small>Decision</small>"]:::neutral
    n296["A command's line, read<br/><small>Function</small>"]:::held
    n297["Commands, their lines read and their answers written<br/><small>Function</small>"]:::held
    n298["Commands run in the engine<br/><small>Implementation</small>"]:::neutral
    n299["Project files<br/><small>Port</small>"]:::neutral
    n300["Files kept in memory<br/><small>Function</small>"]:::held
    n301["Files written<br/><small>Port</small>"]:::neutral
    n302["Headless browser<br/><small>Port</small>"]:::neutral
    n303["Chromium without a screen<br/><small>Decision</small>"]:::neutral
    n304["What std's exposures say of a line<br/><small>Message catalog</small>"]:::neutral
    n305["Long options<br/><small>Standard</small>"]:::neutral
    n306["The machine's files<br/><small>Implementation</small>"]:::neutral
    n307["What the machine must also have<br/><small>Port</small>"]:::neutral
    n308["Node's command line<br/><small>Implementation</small>"]:::neutral
    n309["Programs run by Node<br/><small>Implementation</small>"]:::neutral
    n310["Where a package comes from<br/><small>Vocabulary</small>"]:::neutral
    n311["Where a package comes from<br/><small>Port</small>"]:::neutral
    n312["Playwright's API<br/><small>Standard</small>"]:::neutral
    n313["Chromium, driven by Playwright<br/><small>Implementation</small>"]:::neutral
    n314["Playwright's browser, installed<br/><small>Implementation</small>"]:::neutral
    n315["Playwright<br/><small>Package</small>"]:::held
    n316["Commands of a program<br/><small>Port</small>"]:::neutral
    n317["Programs run<br/><small>Port</small>"]:::neutral
    n318["Programs run in memory<br/><small>Function</small>"]:::held
    n319["The programs a scenario keeps: the file it says a program writes is written when that program runs.<br/><small>Port</small>"]:::neutral
    n320["What repairs a project<br/><small>Port</small>"]:::neutral
    n321["The options of every command<br/><small>Decision</small>"]:::neutral
    n322["The SDLC's tooling is realized once<br/><small>Architecture decision</small>"]:::held
    n323["What the library's tools say<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph typescript["Standard library · TypeScript"]
    n324["List on several lines<br/><small>Syntax element</small>"]:::held
    n325["Type assertion<br/><small>Syntax element</small>"]:::held
    n326["Assignment<br/><small>Syntax element</small>"]:::held
    n327["Async function of a block<br/><small>Syntax element</small>"]:::held
    n328["Waiting<br/><small>Syntax element</small>"]:::held
    n329["Call<br/><small>Syntax element</small>"]:::held
    n330["Constant<br/><small>Syntax element</small>"]:::held
    n331["Default import<br/><small>Syntax element</small>"]:::held
    n332["Documentation comment<br/><small>Syntax element</small>"]:::held
    n333["Export<br/><small>Syntax element</small>"]:::held
    n334["Condition<br/><small>Syntax element</small>"]:::held
    n335["List on one line<br/><small>Syntax element</small>"]:::held
    n336["Comment<br/><small>Syntax element</small>"]:::held
    n337["Property access<br/><small>Syntax element</small>"]:::held
    n338["Title of a module<br/><small>Syntax element</small>"]:::held
    n339["Import of names<br/><small>Syntax element</small>"]:::held
    n340["Object on several lines<br/><small>Syntax element</small>"]:::held
    n341["Object<br/><small>Syntax element</small>"]:::held
    n342["Object type<br/><small>Syntax element</small>"]:::held
    n343["Optional property access<br/><small>Syntax element</small>"]:::held
    n344["Optional property of a type<br/><small>Syntax element</small>"]:::held
    n345["Group<br/><small>Syntax element</small>"]:::held
    n346["Property<br/><small>Syntax element</small>"]:::held
    n347["Strict inequality<br/><small>Syntax element</small>"]:::held
    n348["Text<br/><small>Syntax element</small>"]:::held
    n349["The syntax of the programs written in TypeScript<br/><small>Standard</small>"]:::neutral
    n350["Union type<br/><small>Syntax element</small>"]:::held
  end
  subgraph web["Standard library · Web"]
    n351["CSSOM View<br/><small>Standard</small>"]:::neutral
    n352["HTTP<br/><small>Standard</small>"]:::neutral
    n353["Media Queries Level 5<br/><small>Standard</small>"]:::neutral
    n354["Media types<br/><small>Standard</small>"]:::neutral
    n355["Screen Wake Lock API<br/><small>Standard</small>"]:::neutral
    n356["Server-sent events<br/><small>Standard</small>"]:::neutral
    n357["UI events<br/><small>Standard</small>"]:::neutral
    n358["URI<br/><small>Standard</small>"]:::neutral
    n359["Web Audio API<br/><small>Standard</small>"]:::neutral
    n360["Web Speech API<br/><small>Standard</small>"]:::neutral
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
  n17 -->|Depends on| n196
  n17 -->|Depends on| n41
  n17 -->|Depends on| n20
  n17 -->|Depends on| n269
  n17 -->|Depends on| n8
  n17 -->|Depends on| n10
  n17 -->|Depends on| n278
  n19 -->|Serves| n102
  n19 -->|Applied by| n21
  n19 -->|Applied by| n24
  n19 -->|Applied by| n23
  n19 -->|Applied by| n25
  n19 -->|Applied by| n76
  n20 -->|Written in| n295
  n21 -->|Depends on| n316
  n22 -->|Serves| n102
  n22 -->|Part of| n21
  n22 -->|For| n6
  n22 -->|Depends on| n28
  n22 -->|Depends on| n299
  n22 -->|Depends on| n317
  n22 -->|Depends on| n176
  n22 -->|Depends on| n20
  n22 -->|Depends on| n269
  n22 -->|Depends on| n278
  n22 -->|Depends on| n10
  n22 -->|Depends on| n11
  n22 -->|Depends on| n8
  n23 -->|Serves| n102
  n23 -->|Part of| n21
  n23 -->|For| n6
  n23 -->|Depends on| n27
  n23 -->|Depends on| n164
  n23 -->|Depends on| n187
  n23 -->|Depends on| n20
  n23 -->|Depends on| n269
  n23 -->|Depends on| n8
  n23 -->|Depends on| n278
  n23 -->|Depends on| n10
  n23 -->|Depends on| n11
  n24 -->|Serves| n102
  n24 -->|Part of| n21
  n24 -->|For| n6
  n24 -->|Depends on| n27
  n24 -->|Depends on| n164
  n24 -->|Depends on| n187
  n24 -->|Depends on| n185
  n24 -->|Depends on| n20
  n24 -->|Depends on| n269
  n24 -->|Depends on| n8
  n24 -->|Depends on| n278
  n24 -->|Depends on| n10
  n25 -->|Serves| n102
  n25 -->|Part of| n21
  n25 -->|For| n6
  n25 -->|Depends on| n26
  n25 -->|Depends on| n299
  n25 -->|Depends on| n317
  n25 -->|Depends on| n20
  n25 -->|Depends on| n269
  n25 -->|Depends on| n9
  n25 -->|Depends on| n278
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
  n35 -->|Written in| n295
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
  n84 -->|Depends on| n357
  n85 -->|Implements| n93
  n86 -->|Implements| n97
  n86 -->|Depends on| n62
  n86 -->|Depends on| n360
  n87 -->|Implements| n94
  n87 -->|Depends on| n355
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
  n156 -->|Serves| n103
  n156 -->|Serves| n104
  n156 -->|Serves| n105
  n156 -->|Serves| n106
  n157 -->|Serves| n103
  n157 -->|Serves| n104
  n157 -->|Serves| n105
  n157 -->|Serves| n106
  n158 -->|Serves| n103
  n158 -->|Serves| n104
  n158 -->|Serves| n105
  n158 -->|Serves| n106
  n159 -->|Serves| n103
  n159 -->|Serves| n104
  n159 -->|Serves| n105
  n159 -->|Serves| n106
  n159 -->|Serves| n107
  n160 -->|Serves| n103
  n160 -->|Serves| n104
  n160 -->|Serves| n105
  n160 -->|Serves| n106
  n160 -->|Serves| n107
  n162 -->|Implements| n161
  n162 -->|Depends on| n172
  n162 -->|Depends on| n178
  n162 -->|Depends on| n184
  n162 -->|Depends on| n271
  n162 -->|Depends on| n273
  n162 -->|Depends on| n269
  n163 -->|Implements| n161
  n163 -->|Depends on| n172
  n163 -->|Depends on| n178
  n163 -->|Depends on| n177
  n163 -->|Depends on| n271
  n163 -->|Depends on| n273
  n163 -->|Depends on| n269
  n163 -->|Depends on| n10
  n165 -->|Serves| n105
  n165 -->|Implements| n164
  n165 -->|Implements| n166
  n167 -->|Serves| n105
  n167 -->|Depends on| n168
  n168 -->|Serves| n105
  n170 -->|Implements| n164
  n170 -->|Depends on| n171
  n170 -->|Depends on| n271
  n170 -->|Depends on| n273
  n170 -->|Depends on| n269
  n170 -->|Depends on| n10
  n170 -->|Depends on| n289
  n171 -->|Serves| n103
  n172 -->|Serves| n103
  n173 -->|Implements| n187
  n173 -->|Depends on| n178
  n173 -->|Depends on| n177
  n173 -->|Depends on| n271
  n173 -->|Depends on| n273
  n173 -->|Depends on| n269
  n173 -->|Depends on| n10
  n173 -->|Depends on| n11
  n173 -->|Depends on| n161
  n174 -->|Implements| n190
  n174 -->|Depends on| n178
  n174 -->|Depends on| n271
  n174 -->|Depends on| n273
  n174 -->|Depends on| n269
  n174 -->|Depends on| n184
  n174 -->|Depends on| n10
  n174 -->|Depends on| n11
  n175 -->|Implements| n196
  n175 -->|Depends on| n179
  n175 -->|Depends on| n169
  n175 -->|Depends on| n16
  n175 -->|Depends on| n271
  n175 -->|Depends on| n273
  n175 -->|Depends on| n269
  n175 -->|Depends on| n272
  n175 -->|Depends on| n10
  n176 -->|Serves| n103
  n177 -->|Serves| n103
  n178 -->|Serves| n103
  n179 -->|Serves| n103
  n180 -->|Serves| n105
  n181 -->|Serves| n105
  n181 -->|Implements| n185
  n182 -->|Serves| n105
  n182 -->|Implements| n185
  n182 -->|Depends on| n8
  n183 -->|Serves| n105
  n183 -->|Implements| n185
  n184 -->|Serves| n103
  n186 -->|Serves| n105
  n186 -->|Applied by| n185
  n186 -->|Applied by| n181
  n186 -->|Applied by| n183
  n186 -->|Applied by| n182
  n188 -->|Serves| n105
  n188 -->|Implements| n187
  n188 -->|Implements| n189
  n188 -->|Depends on| n178
  n188 -->|Depends on| n177
  n188 -->|Depends on| n10
  n191 -->|Serves| n105
  n191 -->|Depends on| n194
  n192 -->|Serves| n105
  n192 -->|Implements| n190
  n192 -->|Implements| n193
  n194 -->|Serves| n105
  n195 -->|Serves| n105
  n195 -->|Applied by| n184
  n195 -->|Applied by| n194
  n195 -->|Applied by| n191
  n195 -->|Applied by| n168
  n195 -->|Applied by| n167
  n195 -->|Applied by| n180
  n195 -->|Applied by| n190
  n195 -->|Applied by| n174
  n195 -->|Applied by| n193
  n195 -->|Applied by| n192
  n197 -->|Serves| n105
  n197 -->|Applied by| n169
  n197 -->|Applied by| n196
  n197 -->|Applied by| n175
  n197 -->|Applied by| n199
  n197 -->|Applied by| n198
  n198 -->|Serves| n105
  n198 -->|Implements| n196
  n198 -->|Implements| n199
  n200 -->|Serves| n105
  n200 -->|Implements| n214
  n200 -->|Depends on| n210
  n202 -->|Serves| n105
  n202 -->|Implements| n204
  n202 -->|Implements| n203
  n205 -->|Implements| n214
  n206 -->|Implements| n215
  n207 -->|Implements| n201
  n208 -->|Serves| n105
  n208 -->|Applied by| n214
  n208 -->|Applied by| n215
  n208 -->|Applied by| n201
  n208 -->|Applied by| n204
  n208 -->|Applied by| n205
  n208 -->|Applied by| n206
  n208 -->|Applied by| n207
  n208 -->|Applied by| n213
  n208 -->|Applied by| n200
  n208 -->|Applied by| n211
  n208 -->|Applied by| n202
  n209 -->|Written in| n295
  n211 -->|Serves| n105
  n211 -->|Implements| n201
  n211 -->|Implements| n212
  n211 -->|Depends on| n273
  n211 -->|Depends on| n352
  n211 -->|Depends on| n10
  n211 -->|Depends on| n209
  n213 -->|Implements| n204
  n216 -->|Chooses| n181
  n216 -->|In| n232
  n216 -->|Follows| n79
  n216 -->|Serves| n105
  n217 -->|Verifies| n1
  n217 -->|In| n251
  n217 -->|Depends on| n5
  n217 -->|Depends on| n244
  n217 -->|Depends on| n242
  n218 -->|Verifies| n91
  n218 -->|Verifies| n100
  n218 -->|Verifies| n81
  n218 -->|Verifies| n90
  n218 -->|In| n251
  n218 -->|Depends on| n93
  n218 -->|Depends on| n97
  n218 -->|Depends on| n96
  n218 -->|Depends on| n94
  n218 -->|Depends on| n95
  n218 -->|Depends on| n80
  n218 -->|Depends on| n99
  n218 -->|Depends on| n244
  n218 -->|Depends on| n8
  n218 -->|Depends on| n242
  n219 -->|Verifies| n15
  n219 -->|In| n251
  n219 -->|Depends on| n15
  n219 -->|Depends on| n244
  n219 -->|Depends on| n8
  n219 -->|Depends on| n242
  n220 -->|Serves| n105
  n220 -->|Applied by| n216
  n220 -->|Applied by| n255
  n221 -->|Verifies| n192
  n221 -->|Verifies| n167
  n221 -->|In| n251
  n221 -->|Depends on| n190
  n221 -->|Depends on| n167
  n221 -->|Depends on| n244
  n221 -->|Depends on| n242
  n221 -->|Depends on| n8
  n222 -->|Chooses| n292
  n222 -->|In| n251
  n222 -->|Follows| n77
  n222 -->|Serves| n105
  n223 -->|Serves| n105
  n223 -->|Applied by| n224
  n223 -->|Applied by| n253
  n223 -->|Applied by| n248
  n223 -->|Applied by| n225
  n223 -->|Applied by| n237
  n223 -->|Applied by| n222
  n224 -->|Chooses| n91
  n224 -->|Chooses| n100
  n224 -->|Chooses| n81
  n224 -->|Chooses| n90
  n224 -->|Chooses| n300
  n224 -->|Chooses| n293
  n224 -->|Chooses| n192
  n224 -->|Chooses| n165
  n224 -->|Chooses| n188
  n224 -->|Chooses| n318
  n224 -->|Chooses| n200
  n224 -->|Chooses| n211
  n224 -->|Chooses| n202
  n224 -->|Chooses| n198
  n224 -->|Chooses| n36
  n224 -->|Chooses| n1
  n224 -->|Chooses| n182
  n224 -->|In| n251
  n224 -->|Follows| n79
  n224 -->|Serves| n105
  n225 -->|In| n251
  n225 -->|Follows| n79
  n225 -->|Serves| n105
  n226 -->|Verifies| n44
  n226 -->|In| n251
  n226 -->|Depends on| n39
  n226 -->|Depends on| n54
  n226 -->|Depends on| n53
  n226 -->|Depends on| n56
  n226 -->|Depends on| n8
  n226 -->|Depends on| n244
  n226 -->|Depends on| n242
  n227 -->|Verifies| n297
  n227 -->|Verifies| n296
  n227 -->|Verifies| n292
  n227 -->|In| n251
  n227 -->|Depends on| n297
  n227 -->|Depends on| n296
  n227 -->|Depends on| n243
  n227 -->|Depends on| n288
  n227 -->|Depends on| n305
  n227 -->|Depends on| n321
  n227 -->|Depends on| n269
  n227 -->|Depends on| n304
  n227 -->|Depends on| n242
  n228 -->|Verifies| n181
  n228 -->|In| n232
  n228 -->|Depends on| n185
  n228 -->|Depends on| n234
  n228 -->|Depends on| n233
  n229 -->|Verifies| n23
  n229 -->|Verifies| n24
  n229 -->|Verifies| n165
  n229 -->|Verifies| n188
  n229 -->|Verifies| n247
  n229 -->|In| n251
  n229 -->|Depends on| n24
  n229 -->|Depends on| n23
  n229 -->|Depends on| n166
  n229 -->|Depends on| n189
  n229 -->|Depends on| n244
  n229 -->|Depends on| n20
  n229 -->|Depends on| n242
  n229 -->|Depends on| n8
  n229 -->|Depends on| n269
  n230 -->|Verifies| n182
  n230 -->|In| n251
  n230 -->|Depends on| n185
  n230 -->|Depends on| n234
  n230 -->|Depends on| n233
  n231 -->|Verifies| n183
  n231 -->|In| n254
  n231 -->|Depends on| n185
  n231 -->|Depends on| n234
  n231 -->|Depends on| n233
  n233 -->|Written in| n245
  n235 -->|Verifies| n25
  n235 -->|Verifies| n318
  n235 -->|Verifies| n246
  n235 -->|In| n251
  n235 -->|Depends on| n25
  n235 -->|Depends on| n299
  n235 -->|Depends on| n319
  n235 -->|Depends on| n244
  n235 -->|Depends on| n20
  n235 -->|Depends on| n242
  n235 -->|Depends on| n8
  n235 -->|Depends on| n9
  n235 -->|Depends on| n269
  n236 -->|Verifies| n24
  n236 -->|Verifies| n165
  n236 -->|Verifies| n188
  n236 -->|Verifies| n247
  n236 -->|In| n251
  n236 -->|Depends on| n24
  n236 -->|Depends on| n166
  n236 -->|Depends on| n189
  n236 -->|Depends on| n244
  n236 -->|Depends on| n20
  n236 -->|Depends on| n242
  n236 -->|Depends on| n8
  n236 -->|Depends on| n269
  n237 -->|Chooses| n44
  n237 -->|In| n251
  n237 -->|Follows| n74
  n237 -->|Serves| n105
  n238 -->|Verifies| n192
  n238 -->|Verifies| n191
  n238 -->|In| n251
  n238 -->|Depends on| n190
  n238 -->|Depends on| n193
  n238 -->|Depends on| n191
  n238 -->|Depends on| n244
  n238 -->|Depends on| n242
  n238 -->|Depends on| n8
  n239 -->|Verifies| n200
  n239 -->|Verifies| n211
  n239 -->|Verifies| n202
  n239 -->|Verifies| n206
  n239 -->|In| n251
  n239 -->|Depends on| n214
  n239 -->|Depends on| n210
  n239 -->|Depends on| n201
  n239 -->|Depends on| n212
  n239 -->|Depends on| n215
  n239 -->|Depends on| n204
  n239 -->|Depends on| n203
  n239 -->|Depends on| n273
  n239 -->|Depends on| n10
  n239 -->|Depends on| n244
  n239 -->|Depends on| n242
  n240 -->|Verifies| n17
  n240 -->|Verifies| n198
  n240 -->|Verifies| n36
  n240 -->|Verifies| n241
  n240 -->|In| n251
  n240 -->|Depends on| n17
  n240 -->|Depends on| n199
  n240 -->|Depends on| n38
  n240 -->|Depends on| n244
  n240 -->|Depends on| n20
  n240 -->|Depends on| n242
  n240 -->|Depends on| n8
  n240 -->|Depends on| n10
  n240 -->|Depends on| n269
  n240 -->|Depends on| n278
  n241 -->|Serves| n105
  n241 -->|Implements| n18
  n241 -->|Depends on| n244
  n242 -->|Written in| n245
  n246 -->|Serves| n105
  n246 -->|Implements| n26
  n246 -->|Depends on| n244
  n247 -->|Serves| n105
  n247 -->|Implements| n27
  n247 -->|Depends on| n244
  n248 -->|Chooses| n247
  n248 -->|Chooses| n246
  n248 -->|Chooses| n241
  n248 -->|Chooses| n249
  n248 -->|In| n251
  n248 -->|Follows| n79
  n248 -->|Serves| n105
  n249 -->|Serves| n105
  n249 -->|Implements| n28
  n249 -->|Depends on| n244
  n250 -->|Verifies| n22
  n250 -->|Verifies| n318
  n250 -->|Verifies| n300
  n250 -->|Verifies| n249
  n250 -->|In| n251
  n250 -->|Depends on| n22
  n250 -->|Depends on| n299
  n250 -->|Depends on| n301
  n250 -->|Depends on| n319
  n250 -->|Depends on| n244
  n250 -->|Depends on| n20
  n250 -->|Depends on| n242
  n250 -->|Depends on| n269
  n252 -->|Verifies| n300
  n252 -->|Verifies| n293
  n252 -->|In| n251
  n252 -->|Depends on| n299
  n252 -->|Depends on| n301
  n252 -->|Depends on| n302
  n252 -->|Depends on| n294
  n252 -->|Depends on| n244
  n252 -->|Depends on| n242
  n253 -->|Chooses| n206
  n253 -->|In| n251
  n253 -->|Follows| n74
  n253 -->|Serves| n105
  n255 -->|Chooses| n183
  n255 -->|In| n254
  n255 -->|Follows| n79
  n255 -->|Serves| n105
  n256 -->|Serves| n108
  n257 -->|Serves| n108
  n258 -->|Serves| n108
  n259 -->|Serves| n108
  n260 -->|Ships| n267
  n260 -->|Follows the policy| n268
  n261 -->|Serves| n108
  n263 -->|Runs elsewhere| n260
  n263 -->|Its writer's settings| n262
  n264 -->|Serves| n108
  n265 -->|Serves| n108
  n266 -->|Ships| n263
  n268 -->|Its obligations| n259
  n268 -->|Its obligations| n264
  n268 -->|Its obligations| n258
  n268 -->|Its obligations| n265
  n268 -->|Its obligations| n261
  n268 -->|Its obligations| n256
  n268 -->|Its obligations| n257
  n269 -->|Serves| n103
  n270 -->|Serves| n103
  n271 -->|Serves| n103
  n272 -->|Serves| n103
  n273 -->|Serves| n103
  n274 -->|Serves| n103
  n275 -->|Serves| n103
  n276 -->|Serves| n103
  n277 -->|Serves| n103
  n278 -->|Serves| n103
  n280 -->|Serves| n105
  n281 -->|Chooses| n292
  n281 -->|Chooses| n298
  n281 -->|Chooses| n42
  n281 -->|Chooses| n306
  n281 -->|Chooses| n205
  n281 -->|Chooses| n206
  n281 -->|Chooses| n207
  n281 -->|Chooses| n213
  n281 -->|Chooses| n44
  n281 -->|In| n283
  n282 -->|Serves| n105
  n284 -->|Chooses| n84
  n284 -->|In| n279
  n285 -->|Serves| n105
  n285 -->|Applied by| n281
  n285 -->|Applied by| n284
  n286 -->|Serves| n103
  n287 -->|Serves| n103
  n289 -->|Serves| n103
  n290 -->|Serves| n103
  n292 -->|Serves| n105
  n292 -->|Implements| n291
  n292 -->|Depends on| n354
  n292 -->|Depends on| n288
  n292 -->|Depends on| n8
  n293 -->|Implements| n302
  n293 -->|Implements| n294
  n293 -->|Depends on| n8
  n296 -->|Serves| n105
  n296 -->|Depends on| n305
  n296 -->|Depends on| n321
  n296 -->|Depends on| n9
  n296 -->|Depends on| n8
  n297 -->|Serves| n105
  n297 -->|Depends on| n296
  n297 -->|Depends on| n291
  n297 -->|Depends on| n305
  n297 -->|Depends on| n321
  n297 -->|Depends on| n269
  n297 -->|Depends on| n11
  n297 -->|Depends on| n9
  n297 -->|Depends on| n304
  n298 -->|Implements| n316
  n298 -->|Depends on| n269
  n298 -->|Depends on| n297
  n300 -->|Implements| n299
  n300 -->|Implements| n301
  n300 -->|Depends on| n15
  n300 -->|Depends on| n10
  n304 -->|Written in| n295
  n305 -->|Serves| n103
  n306 -->|Implements| n299
  n306 -->|Depends on| n16
  n306 -->|Depends on| n272
  n308 -->|Implements| n316
  n308 -->|Depends on| n270
  n308 -->|Depends on| n269
  n308 -->|Depends on| n11
  n308 -->|Depends on| n297
  n309 -->|Implements| n317
  n309 -->|Depends on| n271
  n309 -->|Depends on| n273
  n309 -->|Depends on| n269
  n309 -->|Depends on| n278
  n310 -->|Serves| n105
  n312 -->|Serves| n103
  n313 -->|Implements| n302
  n313 -->|Uses| n315
  n313 -->|Depends on| n303
  n313 -->|Depends on| n312
  n313 -->|Depends on| n8
  n313 -->|Depends on| n66
  n314 -->|Implements| n307
  n314 -->|Uses| n315
  n314 -->|Depends on| n323
  n318 -->|Serves| n105
  n318 -->|Implements| n317
  n318 -->|Implements| n319
  n318 -->|Depends on| n269
  n318 -->|Depends on| n299
  n322 -->|Serves| n105
  n322 -->|Applied by| n316
  n322 -->|Applied by| n308
  n322 -->|Applied by| n298
  n322 -->|Applied by| n307
  n322 -->|Applied by| n314
  n322 -->|Applied by| n320
  n322 -->|Applied by| n299
  n322 -->|Applied by| n301
  n322 -->|Applied by| n306
  n322 -->|Applied by| n300
  n322 -->|Applied by| n302
  n322 -->|Applied by| n313
  n322 -->|Applied by| n294
  n322 -->|Applied by| n293
  n322 -->|Applied by| n311
  n323 -->|Written in| n295
  n324 -->|Defined by| n349
  n324 -->|Read in| n56
  n324 -->|Depends on| n349
  n325 -->|Defined by| n349
  n325 -->|Read in| n56
  n325 -->|Depends on| n349
  n326 -->|Defined by| n349
  n326 -->|Read in| n56
  n326 -->|Depends on| n349
  n327 -->|Defined by| n349
  n327 -->|Read in| n56
  n327 -->|Depends on| n349
  n328 -->|Defined by| n349
  n328 -->|Read in| n56
  n328 -->|Depends on| n349
  n329 -->|Defined by| n349
  n329 -->|Read in| n56
  n329 -->|Depends on| n349
  n330 -->|Defined by| n349
  n330 -->|Read in| n56
  n330 -->|Depends on| n349
  n331 -->|Defined by| n349
  n331 -->|Read in| n56
  n331 -->|Depends on| n349
  n331 -->|Depends on| n348
  n332 -->|Defined by| n349
  n332 -->|Read in| n56
  n332 -->|Depends on| n349
  n333 -->|Defined by| n349
  n333 -->|Read in| n56
  n333 -->|Depends on| n349
  n334 -->|Defined by| n349
  n334 -->|Read in| n56
  n334 -->|Depends on| n349
  n335 -->|Defined by| n349
  n335 -->|Read in| n56
  n335 -->|Depends on| n349
  n336 -->|Defined by| n349
  n336 -->|Read in| n56
  n336 -->|Depends on| n349
  n337 -->|Defined by| n349
  n337 -->|Read in| n56
  n337 -->|Depends on| n349
  n338 -->|Defined by| n349
  n338 -->|Read in| n56
  n338 -->|Depends on| n349
  n339 -->|Defined by| n349
  n339 -->|Read in| n56
  n339 -->|Depends on| n349
  n339 -->|Depends on| n348
  n340 -->|Defined by| n349
  n340 -->|Read in| n56
  n340 -->|Depends on| n349
  n341 -->|Defined by| n349
  n341 -->|Read in| n56
  n341 -->|Depends on| n349
  n341 -->|Depends on| n8
  n342 -->|Defined by| n349
  n342 -->|Read in| n56
  n342 -->|Depends on| n349
  n343 -->|Defined by| n349
  n343 -->|Read in| n56
  n343 -->|Depends on| n349
  n344 -->|Defined by| n349
  n344 -->|Read in| n56
  n344 -->|Depends on| n349
  n345 -->|Defined by| n349
  n345 -->|Read in| n56
  n345 -->|Depends on| n349
  n346 -->|Defined by| n349
  n346 -->|Read in| n56
  n346 -->|Depends on| n349
  n346 -->|Depends on| n348
  n347 -->|Defined by| n349
  n347 -->|Read in| n56
  n347 -->|Depends on| n349
  n348 -->|Defined by| n349
  n348 -->|Read in| n56
  n348 -->|Depends on| n349
  n350 -->|Defined by| n349
  n350 -->|Read in| n56
  n350 -->|Depends on| n349
  n351 -->|Serves| n103
  n352 -->|Serves| n103
  n353 -->|Serves| n103
  n354 -->|Serves| n103
  n355 -->|Serves| n103
  n356 -->|Serves| n103
  n357 -->|Serves| n103
  n358 -->|Serves| n103
  n359 -->|Serves| n103
  n360 -->|Serves| n103
  n45 -.->|Refines| n10
  n349 -.->|Refines| n289
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
