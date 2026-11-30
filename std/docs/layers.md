# Layers

*The graph in force on 30 November 2026, ordered by distance to the goals.*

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
  subgraph effects["Standard library · Effects"]
    n26["Commands<br/><small>Function</small>"]:::held
    n27["Effects<br/><small>Vocabulary</small>"]:::neutral
    n28["What the platform may do<br/><small>Decision</small>"]:::neutral
  end
  subgraph engine["Standard library · The engine"]
    n29["The engine is a provider<br/><small>Architecture decision</small>"]:::held
    n30["What the engine's adapters say<br/><small>Message catalog</small>"]:::neutral
    n31["Reading a language<br/><small>Port</small>"]:::neutral
    n32["A project compiled by the engine that plays the scenario<br/><small>Implementation</small>"]:::held
    n33["The project the engine prepared<br/><small>Implementation</small>"]:::neutral
    n34["The project of a scenario<br/><small>Port</small>"]:::neutral
    n35["Read by the engine<br/><small>Implementation</small>"]:::held
    n36["Trame references<br/><small>Standard</small>"]:::neutral
    n37["The project at hand<br/><small>Port</small>"]:::neutral
  end
  subgraph html["Standard library · HTML and CSS"]
    n38["WAI-ARIA<br/><small>Standard</small>"]:::neutral
    n39["CSS<br/><small>Standard</small>"]:::neutral
    n40["HTML<br/><small>Standard</small>"]:::neutral
    n41["SVG<br/><small>Standard</small>"]:::neutral
  end
  subgraph judgment["Standard library · Judgment"]
    n42["As the language says<br/><small>Function</small>"]:::held
    n43["Every warning an error<br/><small>Function</small>"]:::held
    n44["Hardening<br/><small>Port</small>"]:::neutral
    n45["A project judges harder than the language, never softer<br/><small>Architecture decision</small>"]:::held
    n46["Raising<br/><small>Algebraic structure</small>"]:::held
  end
  subgraph languages["Standard library · Languages"]
    n47["CSS style sheets<br/><small>Language</small>"]:::held
    n48["HTML markup<br/><small>Language</small>"]:::held
    n49["tree-sitter queries<br/><small>Standard</small>"]:::neutral
    n50["TypeScript<br/><small>Language</small>"]:::held
    n51["TypeScript's libraries of types<br/><small>Standard</small>"]:::neutral
    n52["Globals that reach outside<br/><small>Vocabulary</small>"]:::neutral
  end
  subgraph measures["Standard library · Measures"]
    n53["ISO 8601 dates<br/><small>Standard</small>"]:::neutral
    n54["Language tags<br/><small>Standard</small>"]:::neutral
    n55["Ratio<br/><small>Quantity</small>"]:::neutral
    n56["Semantic versioning<br/><small>Standard</small>"]:::neutral
    n57["The language the symbols of units are written in: the same in most languages, as the SI writes them.<br/><small>Decision</small>"]:::neutral
    n58["Time<br/><small>Quantity</small>"]:::neutral
    n59["Units of measure<br/><small>Standard</small>"]:::neutral
    n60["Symbols of units<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph obligations["Standard library · Obligations"]
    n61["The decisions a shipment applies hold<br/><small>Requirement</small>"]:::held
    n62["Criteria of the decisions applied<br/><small>Acceptance criteria</small>"]:::held
    n63["The artefacts a shipment ships are checked<br/><small>Requirement</small>"]:::held
    n64["Criteria of the artefacts checked<br/><small>Acceptance criteria</small>"]:::held
    n65["Ways of checking<br/><small>Vocabulary</small>"]:::neutral
    n66["Who calls a shipment's programs is identified<br/><small>Requirement</small>"]:::held
    n67["Criteria of who calls<br/><small>Acceptance criteria</small>"]:::held
    n68["The artefacts a shipment ships were shipped first by those that precede it<br/><small>Requirement</small>"]:::held
    n69["Criteria of the stages<br/><small>Acceptance criteria</small>"]:::held
    n70["What people decided is published<br/><small>Requirement</small>"]:::held
    n71["Criteria of what is published<br/><small>Acceptance criteria</small>"]:::held
    n72["The data a shipment carries is reviewed<br/><small>Requirement</small>"]:::held
    n73["Criteria of the data reviewed<br/><small>Acceptance criteria</small>"]:::held
    n74["The project's rules hold<br/><small>Requirement</small>"]:::held
    n75["Criteria of the rules held<br/><small>Acceptance criteria</small>"]:::held
    n76["The packages a shipment uses are safe<br/><small>Requirement</small>"]:::held
    n77["Criteria of the packages safe<br/><small>Acceptance criteria</small>"]:::held
    n78["The product a shipment serves holds<br/><small>Requirement</small>"]:::held
    n79["Criteria of the product served<br/><small>Acceptance criteria</small>"]:::held
    n80["The code a shipment ships is verified<br/><small>Requirement</small>"]:::held
    n81["Criteria of the code verified<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph packages["Standard library · Packages"]
    n82["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n83["Trame<br/><small>Package</small>"]:::neutral
    n84["The people of the repository<br/><small>Package</small>"]:::neutral
  end
  subgraph patterns["Standard library · Design patterns"]
    n85["Abstract Factory<br/><small>Design pattern</small>"]:::neutral
    n86["Adapter<br/><small>Design pattern</small>"]:::held
    n87["Bridge<br/><small>Design pattern</small>"]:::held
    n88["Command<br/><small>Design pattern</small>"]:::held
    n89["Plugin<br/><small>Design pattern</small>"]:::held
    n90["Repository<br/><small>Design pattern</small>"]:::neutral
    n91["Strategy<br/><small>Design pattern</small>"]:::held
  end
  subgraph platform["Standard library · Platform"]
    n92["Animation frames<br/><small>Port</small>"]:::neutral
    n93["The screen kept awake, in memory<br/><small>Function</small>"]:::held
    n94["The browser's frames<br/><small>Implementation</small>"]:::neutral
    n95["The browser's languages<br/><small>Implementation</small>"]:::neutral
    n96["The browser loads the page<br/><small>Implementation</small>"]:::neutral
    n97["The browser keeps the preferences<br/><small>Implementation</small>"]:::neutral
    n98["The browser's voice<br/><small>Implementation</small>"]:::neutral
    n99["The browser keeps the screen awake<br/><small>Implementation</small>"]:::neutral
    n100["The device's services, as ports<br/><small>Architecture decision</small>"]:::held
    n101["Languages of the device<br/><small>Port</small>"]:::neutral
    n102["Frames turned by hand<br/><small>Function</small>"]:::held
    n103["Preferences kept in memory<br/><small>Function</small>"]:::held
    n104["Loading of a page<br/><small>Port</small>"]:::neutral
    n105["Preferences<br/><small>Port</small>"]:::neutral
    n106["Screen kept awake<br/><small>Port</small>"]:::neutral
    n107["Whether the screen is kept awake<br/><small>Port</small>"]:::neutral
    n108["What was said<br/><small>Port</small>"]:::neutral
    n109["Speech<br/><small>Port</small>"]:::neutral
    n110["A component in a browser starts with its page<br/><small>Architecture decision</small>"]:::neutral
    n111["Time turned by hand<br/><small>Port</small>"]:::neutral
    n112["A voice that writes down<br/><small>Function</small>"]:::held
  end
  subgraph product["Standard library · Product"]
    n113["Commands chosen, not written again<br/><small>Goal</small>"]:::neutral
    n114["A published value is cited, not copied<br/><small>Goal</small>"]:::neutral
    n115["Known designs, named<br/><small>Goal</small>"]:::neutral
    n116["Ports of the platform, realized once<br/><small>Goal</small>"]:::neutral
    n117["Shared operations instead of literals<br/><small>Goal</small>"]:::neutral
    n118["Rules applied, not written again<br/><small>Goal</small>"]:::neutral
    n119["Versions that hold<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Standard library · Releases"]
    n120["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n121["Version 0.10.0<br/><small>Release</small>"]:::neutral
    n122["Version 0.11.0<br/><small>Release</small>"]:::neutral
    n123["Version 0.11.1<br/><small>Release</small>"]:::neutral
    n124["Version 0.12.0<br/><small>Release</small>"]:::neutral
    n125["Version 0.13.0<br/><small>Release</small>"]:::neutral
    n126["Version 0.14.0<br/><small>Release</small>"]:::neutral
    n127["Version 0.15.0<br/><small>Release</small>"]:::neutral
    n128["Version 0.16.0<br/><small>Release</small>"]:::neutral
    n129["Version 0.17.0<br/><small>Release</small>"]:::neutral
    n130["Version 0.18.0<br/><small>Release</small>"]:::neutral
    n131["Version 0.18.1<br/><small>Release</small>"]:::neutral
    n132["Version 0.19.0<br/><small>Release</small>"]:::neutral
    n133["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n134["Version 0.20.0<br/><small>Release</small>"]:::neutral
    n135["Version 0.21.0<br/><small>Release</small>"]:::neutral
    n136["Version 0.22.0<br/><small>Release</small>"]:::neutral
    n137["Version 0.22.1<br/><small>Release</small>"]:::neutral
    n138["Version 0.22.2<br/><small>Release</small>"]:::neutral
    n139["Version 0.22.3<br/><small>Release</small>"]:::neutral
    n140["Version 0.23.0<br/><small>Release</small>"]:::neutral
    n141["Version 0.24.0<br/><small>Release</small>"]:::neutral
    n142["Version 0.25.0<br/><small>Release</small>"]:::neutral
    n143["Version 0.26.0<br/><small>Release</small>"]:::neutral
    n144["Version 0.27.0<br/><small>Release</small>"]:::neutral
    n145["Version 0.28.0<br/><small>Release</small>"]:::neutral
    n146["Version 0.29.0<br/><small>Release</small>"]:::neutral
    n147["Version 0.29.1<br/><small>Release</small>"]:::neutral
    n148["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n149["Version 0.30.0<br/><small>Release</small>"]:::neutral
    n150["Version 0.31.0<br/><small>Release</small>"]:::neutral
    n151["Version 0.32.0<br/><small>Release</small>"]:::neutral
    n152["Version 0.33.0<br/><small>Release</small>"]:::neutral
    n153["Version 0.34.0<br/><small>Release</small>"]:::neutral
    n154["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n155["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n156["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n157["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n158["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n159["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph repository["Standard library · Repositories on GitHub"]
    n160["The automatic merge<br/><small>Port</small>"]:::neutral
    n161["The automatic merge, by GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n162["The automatic merge, in a session of Claude Code<br/><small>Implementation</small>"]:::neutral
    n163["The branches<br/><small>Port</small>"]:::neutral
    n164["Branches kept in memory<br/><small>Function</small>"]:::held
    n165["The branches a scenario keeps<br/><small>Port</small>"]:::neutral
    n166["Git's branches<br/><small>Implementation</small>"]:::neutral
    n167["Git's command line<br/><small>Standard</small>"]:::neutral
    n168["GitHub's ways of asking a merge once it holds<br/><small>Standard</small>"]:::neutral
    n169["GitHub's pull requests, by its command line<br/><small>Implementation</small>"]:::neutral
    n170["GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n171["GitHub's API for pull requests<br/><small>Standard</small>"]:::neutral
    n172["GitHub's API for a repository<br/><small>Standard</small>"]:::neutral
    n173["How GitHub merges a pull request<br/><small>Vocabulary</small>"]:::neutral
    n174["Pull requests<br/><small>Port</small>"]:::neutral
    n175["Pull requests kept in memory<br/><small>Function</small>"]:::held
    n176["The pull requests a scenario keeps<br/><small>Port</small>"]:::neutral
    n177["A repository on GitHub<br/><small>Port</small>"]:::neutral
    n178["A repository compared with its settings<br/><small>Function</small>"]:::held
    n179["A repository kept in memory<br/><small>Function</small>"]:::held
    n180["The repositories a scenario keeps<br/><small>Port</small>"]:::neutral
    n181["The parts of a repository's settings<br/><small>Vocabulary</small>"]:::neutral
    n182["A repository is set by its project's graph<br/><small>Architecture decision</small>"]:::held
  end
  subgraph rules["Standard library · Rules"]
    n183["Directions<br/><small>Vocabulary</small>"]:::neutral
    n184["As many links as asked<br/><small>Requirement</small>"]:::held
    n185["Criteria of as many links as asked<br/><small>Acceptance criteria</small>"]:::held
    n186["A node never reaches what it must not<br/><small>Requirement</small>"]:::held
    n187["Criteria of a node that never reaches what it must not<br/><small>Acceptance criteria</small>"]:::held
    n188["A node reaches what it must<br/><small>Requirement</small>"]:::held
    n189["Criteria of a node that reaches what it must<br/><small>Acceptance criteria</small>"]:::held
    n190["Effects a node may not have<br/><small>Requirement</small>"]:::held
    n191["Criteria of effects a node may not have<br/><small>Acceptance criteria</small>"]:::held
    n192["Words of a vocabulary<br/><small>Requirement</small>"]:::held
    n193["Criteria of words of a vocabulary<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph running["Standard library · Running"]
    n194["A clock stopped<br/><small>Function</small>"]:::held
    n195["Serving HTTP<br/><small>Port</small>"]:::neutral
    n196["Lines kept<br/><small>Function</small>"]:::held
    n197["The lines printed<br/><small>Port</small>"]:::neutral
    n198["Printing as it goes<br/><small>Port</small>"]:::neutral
    n199["The machine's clock<br/><small>Implementation</small>"]:::neutral
    n200["The machine's timers<br/><small>Implementation</small>"]:::held
    n201["A server of Node.js<br/><small>Implementation</small>"]:::neutral
    n202["A command that keeps running asks the machine through ports<br/><small>Architecture decision</small>"]:::held
    n203["What a realization of this module says<br/><small>Message catalog</small>"]:::neutral
    n204["The instant of the scenarios<br/><small>Decision</small>"]:::neutral
    n205["A server in memory<br/><small>Function</small>"]:::held
    n206["The server asked<br/><small>Port</small>"]:::neutral
    n207["The standard output<br/><small>Implementation</small>"]:::neutral
    n208["The clock<br/><small>Port</small>"]:::neutral
    n209["Timers<br/><small>Port</small>"]:::neutral
  end
  subgraph scenarios["Standard library · Scenarios"]
    n210["Commands are made for each effect<br/><small>Scenario</small>"]:::held
    n211["The device, in memory<br/><small>Scenario</small>"]:::held
    n212["Seeded draws keep their promise<br/><small>Scenario</small>"]:::held
    n213["The formats of the scenarios<br/><small>Technical choice</small>"]:::held
    n214["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n215["In memory<br/><small>Technical choice</small>"]:::held
    n216["Judged as the language says<br/><small>Scenario</small>"]:::held
    n217["Judged strictly<br/><small>Scenario</small>"]:::held
    n218["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n219["The languages read by the engine<br/><small>Scenario</small>"]:::held
    n220["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
    n221["A pull request merged once it holds<br/><small>Scenario</small>"]:::held
    n222["A version carried across the projects<br/><small>Scenario</small>"]:::held
    n223["A pull request opened<br/><small>Scenario</small>"]:::held
    n224["Read by the engine that builds<br/><small>Technical choice</small>"]:::held
    n225["A repository kept in memory<br/><small>Scenario</small>"]:::held
    n226["Running, in memory<br/><small>Scenario</small>"]:::held
    n227["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n228["A command's line, in the scenarios<br/><small>Decision</small>"]:::neutral
    n229["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n230["The language of the library's scenarios<br/><small>Decision</small>"]:::neutral
    n231["How the scenarios' versions are carried<br/><small>Function</small>"]:::held
    n232["How the scenarios' pull requests are opened<br/><small>Function</small>"]:::held
    n233["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n234["Strict<br/><small>Environment</small>"]:::neutral
    n235["Judged strictly<br/><small>Technical choice</small>"]:::held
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
    n246["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n247["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n248["Its rules held<br/><small>Obligation</small>"]:::neutral
    n249["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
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
  n0 -->|Serves| n118
  n1 -->|Serves| n118
  n1 -->|Applied by| n66
  n2 -->|Serves| n118
  n3 -->|Serves| n118
  n4 -->|Serves| n117
  n5 -->|Serves| n117
  n5 -->|Depends on| n21
  n5 -->|Depends on| n4
  n6 -->|Serves| n117
  n6 -->|Depends on| n5
  n7 -->|Serves| n117
  n7 -->|Depends on| n23
  n8 -->|Serves| n114
  n9 -->|Serves| n114
  n10 -->|Serves| n114
  n11 -->|Serves| n117
  n11 -->|Depends on| n9
  n11 -->|Depends on| n10
  n11 -->|Depends on| n21
  n11 -->|Depends on| n4
  n12 -->|Serves| n114
  n13 -->|Serves| n113
  n13 -->|Applied by| n15
  n13 -->|Applied by| n17
  n13 -->|Applied by| n16
  n13 -->|Applied by| n18
  n13 -->|Applied by| n88
  n14 -->|Written in| n278
  n15 -->|Depends on| n299
  n16 -->|Serves| n113
  n16 -->|Part of| n15
  n16 -->|For| n2
  n16 -->|Depends on| n20
  n16 -->|Depends on| n163
  n16 -->|Depends on| n174
  n16 -->|Depends on| n14
  n16 -->|Depends on| n252
  n16 -->|Depends on| n4
  n16 -->|Depends on| n261
  n16 -->|Depends on| n6
  n16 -->|Depends on| n7
  n17 -->|Serves| n113
  n17 -->|Part of| n15
  n17 -->|For| n2
  n17 -->|Depends on| n20
  n17 -->|Depends on| n163
  n17 -->|Depends on| n174
  n17 -->|Depends on| n14
  n17 -->|Depends on| n252
  n17 -->|Depends on| n4
  n17 -->|Depends on| n261
  n17 -->|Depends on| n6
  n18 -->|Serves| n113
  n18 -->|Part of| n15
  n18 -->|For| n2
  n18 -->|Depends on| n19
  n18 -->|Depends on| n282
  n18 -->|Depends on| n300
  n18 -->|Depends on| n14
  n18 -->|Depends on| n252
  n18 -->|Depends on| n5
  n18 -->|Depends on| n261
  n18 -->|Depends on| n6
  n21 -->|Serves| n114
  n22 -->|Serves| n114
  n23 -->|Serves| n114
  n24 -->|Serves| n114
  n25 -->|Serves| n114
  n26 -->|Serves| n116
  n26 -->|Depends on| n27
  n27 -->|Serves| n116
  n29 -->|Serves| n116
  n29 -->|Applied by| n37
  n29 -->|Applied by| n34
  n29 -->|Applied by| n33
  n29 -->|Applied by| n32
  n29 -->|Applied by| n31
  n29 -->|Applied by| n35
  n30 -->|Written in| n278
  n32 -->|Implements| n37
  n32 -->|Depends on| n34
  n32 -->|Depends on| n30
  n33 -->|Implements| n37
  n33 -->|Depends on| n30
  n35 -->|Implements| n31
  n35 -->|Depends on| n30
  n36 -->|Serves| n114
  n38 -->|Serves| n114
  n39 -->|Serves| n114
  n40 -->|Serves| n114
  n41 -->|Serves| n114
  n42 -->|Serves| n116
  n42 -->|Implements| n44
  n42 -->|Depends on| n46
  n43 -->|Serves| n116
  n43 -->|Implements| n44
  n43 -->|Depends on| n46
  n45 -->|Serves| n116
  n45 -->|Applied by| n46
  n45 -->|Applied by| n44
  n45 -->|Applied by| n42
  n45 -->|Applied by| n43
  n46 -->|Serves| n117
  n47 -->|Defined by| n39
  n47 -->|Queries written in| n49
  n47 -->|Read by| n31
  n48 -->|Defined by| n40
  n48 -->|Queries written in| n49
  n48 -->|Read by| n31
  n50 -->|Defined by| n21
  n50 -->|Queries written in| n49
  n50 -->|Read by| n31
  n50 -->|Watches the globals| n52
  n51 -->|Serves| n114
  n53 -->|Serves| n114
  n54 -->|Serves| n114
  n55 -->|Written with| n60
  n55 -->|Serves| n114
  n56 -->|Serves| n114
  n58 -->|Written with| n60
  n58 -->|Serves| n114
  n59 -->|Serves| n114
  n60 -->|Written in| n57
  n61 -->|Refines| n118
  n62 -->|Accepts| n61
  n63 -->|Refines| n118
  n63 -->|Depends on| n4
  n64 -->|Accepts| n63
  n65 -->|Serves| n118
  n66 -->|Refines| n118
  n67 -->|Accepts| n66
  n68 -->|Refines| n118
  n69 -->|Accepts| n68
  n70 -->|Refines| n118
  n71 -->|Accepts| n70
  n72 -->|Refines| n118
  n72 -->|Depends on| n4
  n73 -->|Accepts| n72
  n74 -->|Refines| n118
  n75 -->|Accepts| n74
  n76 -->|Refines| n118
  n77 -->|Accepts| n76
  n78 -->|Refines| n118
  n79 -->|Accepts| n78
  n80 -->|Refines| n118
  n80 -->|Depends on| n4
  n81 -->|Accepts| n80
  n82 -->|Serves| n119
  n83 -->|Serves| n116
  n84 -->|Serves| n119
  n85 -->|Serves| n115
  n86 -->|Serves| n115
  n87 -->|Serves| n115
  n88 -->|Serves| n115
  n89 -->|Serves| n115
  n90 -->|Serves| n115
  n91 -->|Serves| n115
  n93 -->|Implements| n106
  n93 -->|Implements| n107
  n94 -->|Implements| n92
  n94 -->|Depends on| n58
  n95 -->|Implements| n101
  n96 -->|Implements| n104
  n96 -->|Depends on| n340
  n97 -->|Implements| n105
  n98 -->|Implements| n109
  n98 -->|Depends on| n54
  n98 -->|Depends on| n343
  n99 -->|Implements| n106
  n99 -->|Depends on| n338
  n100 -->|Serves| n116
  n100 -->|Applied by| n105
  n100 -->|Applied by| n97
  n100 -->|Applied by| n103
  n100 -->|Applied by| n101
  n100 -->|Applied by| n95
  n100 -->|Applied by| n109
  n100 -->|Applied by| n98
  n100 -->|Applied by| n112
  n100 -->|Applied by| n108
  n100 -->|Applied by| n106
  n100 -->|Applied by| n99
  n100 -->|Applied by| n93
  n100 -->|Applied by| n107
  n100 -->|Applied by| n92
  n100 -->|Applied by| n94
  n100 -->|Applied by| n102
  n100 -->|Applied by| n111
  n102 -->|Implements| n92
  n102 -->|Implements| n111
  n102 -->|Depends on| n4
  n103 -->|Implements| n105
  n110 -->|Serves| n116
  n110 -->|Applied by| n104
  n110 -->|Applied by| n96
  n112 -->|Implements| n109
  n112 -->|Implements| n108
  n120 -->|Serves| n114
  n120 -->|Serves| n115
  n120 -->|Serves| n116
  n120 -->|Serves| n117
  n121 -->|Serves| n114
  n121 -->|Serves| n115
  n121 -->|Serves| n116
  n121 -->|Serves| n117
  n121 -->|Serves| n118
  n122 -->|Serves| n114
  n122 -->|Serves| n115
  n122 -->|Serves| n116
  n122 -->|Serves| n117
  n122 -->|Serves| n118
  n123 -->|Serves| n114
  n123 -->|Serves| n115
  n123 -->|Serves| n116
  n123 -->|Serves| n117
  n123 -->|Serves| n118
  n124 -->|Serves| n114
  n124 -->|Serves| n115
  n124 -->|Serves| n116
  n124 -->|Serves| n117
  n124 -->|Serves| n118
  n125 -->|Serves| n114
  n125 -->|Serves| n115
  n125 -->|Serves| n116
  n125 -->|Serves| n117
  n125 -->|Serves| n118
  n126 -->|Serves| n114
  n126 -->|Serves| n115
  n126 -->|Serves| n116
  n126 -->|Serves| n117
  n126 -->|Serves| n118
  n127 -->|Serves| n114
  n127 -->|Serves| n115
  n127 -->|Serves| n116
  n127 -->|Serves| n117
  n127 -->|Serves| n118
  n128 -->|Serves| n114
  n128 -->|Serves| n115
  n128 -->|Serves| n116
  n128 -->|Serves| n117
  n128 -->|Serves| n118
  n128 -->|Serves| n119
  n129 -->|Serves| n114
  n129 -->|Serves| n115
  n129 -->|Serves| n116
  n129 -->|Serves| n117
  n129 -->|Serves| n118
  n129 -->|Serves| n119
  n130 -->|Serves| n114
  n130 -->|Serves| n115
  n130 -->|Serves| n116
  n130 -->|Serves| n117
  n130 -->|Serves| n118
  n130 -->|Serves| n119
  n131 -->|Serves| n114
  n131 -->|Serves| n115
  n131 -->|Serves| n116
  n131 -->|Serves| n117
  n131 -->|Serves| n118
  n131 -->|Serves| n119
  n132 -->|Serves| n114
  n132 -->|Serves| n115
  n132 -->|Serves| n116
  n132 -->|Serves| n117
  n132 -->|Serves| n118
  n132 -->|Serves| n119
  n133 -->|Serves| n114
  n133 -->|Serves| n115
  n133 -->|Serves| n116
  n133 -->|Serves| n117
  n134 -->|Serves| n114
  n134 -->|Serves| n115
  n134 -->|Serves| n116
  n134 -->|Serves| n117
  n134 -->|Serves| n118
  n134 -->|Serves| n119
  n135 -->|Serves| n114
  n135 -->|Serves| n115
  n135 -->|Serves| n116
  n135 -->|Serves| n117
  n135 -->|Serves| n118
  n135 -->|Serves| n119
  n136 -->|Serves| n113
  n136 -->|Serves| n114
  n136 -->|Serves| n115
  n136 -->|Serves| n116
  n136 -->|Serves| n117
  n136 -->|Serves| n118
  n136 -->|Serves| n119
  n137 -->|Serves| n113
  n137 -->|Serves| n114
  n137 -->|Serves| n115
  n137 -->|Serves| n116
  n137 -->|Serves| n117
  n137 -->|Serves| n118
  n137 -->|Serves| n119
  n138 -->|Serves| n113
  n138 -->|Serves| n114
  n138 -->|Serves| n115
  n138 -->|Serves| n116
  n138 -->|Serves| n117
  n138 -->|Serves| n118
  n138 -->|Serves| n119
  n139 -->|Serves| n113
  n139 -->|Serves| n114
  n139 -->|Serves| n115
  n139 -->|Serves| n116
  n139 -->|Serves| n117
  n139 -->|Serves| n118
  n139 -->|Serves| n119
  n140 -->|Serves| n113
  n140 -->|Serves| n114
  n140 -->|Serves| n115
  n140 -->|Serves| n116
  n140 -->|Serves| n117
  n140 -->|Serves| n118
  n140 -->|Serves| n119
  n141 -->|Serves| n113
  n141 -->|Serves| n114
  n141 -->|Serves| n115
  n141 -->|Serves| n116
  n141 -->|Serves| n117
  n141 -->|Serves| n118
  n141 -->|Serves| n119
  n142 -->|Serves| n113
  n142 -->|Serves| n114
  n142 -->|Serves| n115
  n142 -->|Serves| n116
  n142 -->|Serves| n117
  n142 -->|Serves| n118
  n142 -->|Serves| n119
  n143 -->|Serves| n113
  n143 -->|Serves| n114
  n143 -->|Serves| n115
  n143 -->|Serves| n116
  n143 -->|Serves| n117
  n143 -->|Serves| n118
  n143 -->|Serves| n119
  n144 -->|Serves| n113
  n144 -->|Serves| n114
  n144 -->|Serves| n115
  n144 -->|Serves| n116
  n144 -->|Serves| n117
  n144 -->|Serves| n118
  n144 -->|Serves| n119
  n145 -->|Serves| n113
  n145 -->|Serves| n114
  n145 -->|Serves| n115
  n145 -->|Serves| n116
  n145 -->|Serves| n117
  n145 -->|Serves| n118
  n145 -->|Serves| n119
  n146 -->|Serves| n113
  n146 -->|Serves| n114
  n146 -->|Serves| n115
  n146 -->|Serves| n116
  n146 -->|Serves| n117
  n146 -->|Serves| n118
  n146 -->|Serves| n119
  n147 -->|Serves| n113
  n147 -->|Serves| n114
  n147 -->|Serves| n115
  n147 -->|Serves| n116
  n147 -->|Serves| n117
  n147 -->|Serves| n118
  n147 -->|Serves| n119
  n148 -->|Serves| n114
  n148 -->|Serves| n115
  n148 -->|Serves| n116
  n148 -->|Serves| n117
  n149 -->|Serves| n113
  n149 -->|Serves| n114
  n149 -->|Serves| n115
  n149 -->|Serves| n116
  n149 -->|Serves| n117
  n149 -->|Serves| n118
  n149 -->|Serves| n119
  n150 -->|Serves| n113
  n150 -->|Serves| n114
  n150 -->|Serves| n115
  n150 -->|Serves| n116
  n150 -->|Serves| n117
  n150 -->|Serves| n118
  n150 -->|Serves| n119
  n151 -->|Serves| n113
  n151 -->|Serves| n114
  n151 -->|Serves| n115
  n151 -->|Serves| n116
  n151 -->|Serves| n117
  n151 -->|Serves| n118
  n151 -->|Serves| n119
  n152 -->|Serves| n113
  n152 -->|Serves| n114
  n152 -->|Serves| n115
  n152 -->|Serves| n116
  n152 -->|Serves| n117
  n152 -->|Serves| n118
  n152 -->|Serves| n119
  n153 -->|Serves| n113
  n153 -->|Serves| n114
  n153 -->|Serves| n115
  n153 -->|Serves| n116
  n153 -->|Serves| n117
  n153 -->|Serves| n118
  n153 -->|Serves| n119
  n154 -->|Serves| n114
  n154 -->|Serves| n115
  n154 -->|Serves| n116
  n154 -->|Serves| n117
  n155 -->|Serves| n114
  n155 -->|Serves| n115
  n155 -->|Serves| n116
  n155 -->|Serves| n117
  n156 -->|Serves| n114
  n156 -->|Serves| n115
  n156 -->|Serves| n116
  n156 -->|Serves| n117
  n157 -->|Serves| n114
  n157 -->|Serves| n115
  n157 -->|Serves| n116
  n157 -->|Serves| n117
  n158 -->|Serves| n114
  n158 -->|Serves| n115
  n158 -->|Serves| n116
  n158 -->|Serves| n117
  n158 -->|Serves| n118
  n159 -->|Serves| n114
  n159 -->|Serves| n115
  n159 -->|Serves| n116
  n159 -->|Serves| n117
  n159 -->|Serves| n118
  n161 -->|Implements| n160
  n161 -->|Depends on| n168
  n161 -->|Depends on| n172
  n161 -->|Depends on| n173
  n161 -->|Depends on| n254
  n161 -->|Depends on| n256
  n161 -->|Depends on| n252
  n162 -->|Implements| n160
  n162 -->|Depends on| n168
  n162 -->|Depends on| n172
  n162 -->|Depends on| n171
  n162 -->|Depends on| n254
  n162 -->|Depends on| n256
  n162 -->|Depends on| n252
  n162 -->|Depends on| n6
  n164 -->|Serves| n116
  n164 -->|Implements| n163
  n164 -->|Implements| n165
  n166 -->|Implements| n163
  n166 -->|Depends on| n167
  n166 -->|Depends on| n254
  n166 -->|Depends on| n256
  n166 -->|Depends on| n252
  n166 -->|Depends on| n6
  n166 -->|Depends on| n272
  n167 -->|Serves| n114
  n168 -->|Serves| n114
  n169 -->|Implements| n174
  n169 -->|Depends on| n172
  n169 -->|Depends on| n171
  n169 -->|Depends on| n254
  n169 -->|Depends on| n256
  n169 -->|Depends on| n252
  n169 -->|Depends on| n6
  n169 -->|Depends on| n7
  n169 -->|Depends on| n160
  n170 -->|Implements| n177
  n170 -->|Depends on| n172
  n170 -->|Depends on| n254
  n170 -->|Depends on| n256
  n170 -->|Depends on| n252
  n170 -->|Depends on| n173
  n170 -->|Depends on| n6
  n170 -->|Depends on| n7
  n171 -->|Serves| n114
  n172 -->|Serves| n114
  n173 -->|Serves| n114
  n175 -->|Serves| n116
  n175 -->|Implements| n174
  n175 -->|Implements| n176
  n175 -->|Depends on| n172
  n175 -->|Depends on| n171
  n175 -->|Depends on| n6
  n178 -->|Serves| n116
  n178 -->|Depends on| n181
  n179 -->|Serves| n116
  n179 -->|Implements| n177
  n179 -->|Implements| n180
  n181 -->|Serves| n116
  n182 -->|Serves| n116
  n182 -->|Applied by| n173
  n182 -->|Applied by| n181
  n182 -->|Applied by| n178
  n182 -->|Applied by| n177
  n182 -->|Applied by| n170
  n182 -->|Applied by| n180
  n182 -->|Applied by| n179
  n183 -->|Serves| n118
  n184 -->|Refines| n118
  n184 -->|Depends on| n4
  n185 -->|Accepts| n184
  n186 -->|Refines| n118
  n186 -->|Depends on| n4
  n187 -->|Accepts| n186
  n188 -->|Refines| n118
  n189 -->|Accepts| n188
  n190 -->|Refines| n118
  n190 -->|Depends on| n4
  n191 -->|Accepts| n190
  n192 -->|Refines| n118
  n192 -->|Depends on| n4
  n193 -->|Accepts| n192
  n194 -->|Serves| n116
  n194 -->|Implements| n208
  n194 -->|Depends on| n204
  n196 -->|Serves| n116
  n196 -->|Implements| n198
  n196 -->|Implements| n197
  n199 -->|Implements| n208
  n200 -->|Implements| n209
  n201 -->|Implements| n195
  n202 -->|Serves| n116
  n202 -->|Applied by| n208
  n202 -->|Applied by| n209
  n202 -->|Applied by| n195
  n202 -->|Applied by| n198
  n202 -->|Applied by| n199
  n202 -->|Applied by| n200
  n202 -->|Applied by| n201
  n202 -->|Applied by| n207
  n202 -->|Applied by| n194
  n202 -->|Applied by| n205
  n202 -->|Applied by| n196
  n203 -->|Written in| n278
  n205 -->|Serves| n116
  n205 -->|Implements| n195
  n205 -->|Implements| n206
  n205 -->|Depends on| n256
  n205 -->|Depends on| n335
  n205 -->|Depends on| n6
  n205 -->|Depends on| n203
  n207 -->|Implements| n198
  n210 -->|Verifies| n26
  n210 -->|In| n236
  n210 -->|Depends on| n26
  n210 -->|Depends on| n27
  n210 -->|Depends on| n229
  n210 -->|Depends on| n227
  n211 -->|Verifies| n103
  n211 -->|Verifies| n112
  n211 -->|Verifies| n93
  n211 -->|Verifies| n102
  n211 -->|In| n236
  n211 -->|Depends on| n105
  n211 -->|Depends on| n109
  n211 -->|Depends on| n108
  n211 -->|Depends on| n106
  n211 -->|Depends on| n107
  n211 -->|Depends on| n92
  n211 -->|Depends on| n111
  n211 -->|Depends on| n229
  n211 -->|Depends on| n4
  n211 -->|Depends on| n227
  n212 -->|Verifies| n11
  n212 -->|In| n236
  n212 -->|Depends on| n11
  n212 -->|Depends on| n229
  n212 -->|Depends on| n4
  n212 -->|Depends on| n227
  n213 -->|Chooses| n275
  n213 -->|In| n236
  n213 -->|Follows| n89
  n213 -->|Serves| n116
  n214 -->|Serves| n116
  n214 -->|Applied by| n215
  n214 -->|Applied by| n238
  n214 -->|Applied by| n233
  n214 -->|Applied by| n218
  n214 -->|Applied by| n235
  n214 -->|Applied by| n224
  n214 -->|Applied by| n213
  n215 -->|Chooses| n103
  n215 -->|Chooses| n112
  n215 -->|Chooses| n93
  n215 -->|Chooses| n102
  n215 -->|Chooses| n283
  n215 -->|Chooses| n276
  n215 -->|Chooses| n179
  n215 -->|Chooses| n164
  n215 -->|Chooses| n175
  n215 -->|Chooses| n301
  n215 -->|Chooses| n194
  n215 -->|Chooses| n205
  n215 -->|Chooses| n196
  n215 -->|In| n236
  n215 -->|Follows| n91
  n215 -->|Serves| n116
  n216 -->|Verifies| n42
  n216 -->|In| n236
  n216 -->|Depends on| n44
  n216 -->|Depends on| n227
  n217 -->|Verifies| n43
  n217 -->|In| n234
  n217 -->|Depends on| n44
  n217 -->|Depends on| n227
  n218 -->|Chooses| n42
  n218 -->|In| n236
  n218 -->|Follows| n91
  n218 -->|Serves| n116
  n219 -->|Verifies| n35
  n219 -->|In| n236
  n219 -->|Depends on| n31
  n219 -->|Depends on| n48
  n219 -->|Depends on| n47
  n219 -->|Depends on| n50
  n219 -->|Depends on| n4
  n219 -->|Depends on| n229
  n219 -->|Depends on| n227
  n220 -->|Verifies| n280
  n220 -->|Verifies| n279
  n220 -->|Verifies| n275
  n220 -->|In| n236
  n220 -->|Depends on| n280
  n220 -->|Depends on| n279
  n220 -->|Depends on| n228
  n220 -->|Depends on| n271
  n220 -->|Depends on| n288
  n220 -->|Depends on| n304
  n220 -->|Depends on| n252
  n220 -->|Depends on| n287
  n220 -->|Depends on| n227
  n221 -->|Verifies| n16
  n221 -->|Verifies| n17
  n221 -->|Verifies| n164
  n221 -->|Verifies| n175
  n221 -->|Verifies| n232
  n221 -->|In| n236
  n221 -->|Depends on| n17
  n221 -->|Depends on| n16
  n221 -->|Depends on| n165
  n221 -->|Depends on| n176
  n221 -->|Depends on| n229
  n221 -->|Depends on| n14
  n221 -->|Depends on| n227
  n221 -->|Depends on| n4
  n221 -->|Depends on| n252
  n222 -->|Verifies| n18
  n222 -->|Verifies| n301
  n222 -->|Verifies| n231
  n222 -->|In| n236
  n222 -->|Depends on| n18
  n222 -->|Depends on| n282
  n222 -->|Depends on| n302
  n222 -->|Depends on| n229
  n222 -->|Depends on| n14
  n222 -->|Depends on| n227
  n222 -->|Depends on| n4
  n222 -->|Depends on| n5
  n222 -->|Depends on| n252
  n223 -->|Verifies| n17
  n223 -->|Verifies| n164
  n223 -->|Verifies| n175
  n223 -->|Verifies| n232
  n223 -->|In| n236
  n223 -->|Depends on| n17
  n223 -->|Depends on| n165
  n223 -->|Depends on| n176
  n223 -->|Depends on| n229
  n223 -->|Depends on| n14
  n223 -->|Depends on| n227
  n223 -->|Depends on| n4
  n223 -->|Depends on| n252
  n224 -->|Chooses| n35
  n224 -->|In| n236
  n224 -->|Follows| n86
  n224 -->|Serves| n116
  n225 -->|Verifies| n179
  n225 -->|Verifies| n178
  n225 -->|In| n236
  n225 -->|Depends on| n177
  n225 -->|Depends on| n180
  n225 -->|Depends on| n178
  n225 -->|Depends on| n229
  n225 -->|Depends on| n227
  n225 -->|Depends on| n4
  n226 -->|Verifies| n194
  n226 -->|Verifies| n205
  n226 -->|Verifies| n196
  n226 -->|Verifies| n200
  n226 -->|In| n236
  n226 -->|Depends on| n208
  n226 -->|Depends on| n204
  n226 -->|Depends on| n195
  n226 -->|Depends on| n206
  n226 -->|Depends on| n209
  n226 -->|Depends on| n198
  n226 -->|Depends on| n197
  n226 -->|Depends on| n256
  n226 -->|Depends on| n6
  n226 -->|Depends on| n229
  n226 -->|Depends on| n227
  n227 -->|Written in| n230
  n231 -->|Serves| n116
  n231 -->|Implements| n19
  n231 -->|Depends on| n229
  n232 -->|Serves| n116
  n232 -->|Implements| n20
  n232 -->|Depends on| n229
  n233 -->|Chooses| n232
  n233 -->|Chooses| n231
  n233 -->|In| n236
  n233 -->|Follows| n91
  n233 -->|Serves| n116
  n235 -->|Chooses| n43
  n235 -->|In| n234
  n235 -->|Follows| n91
  n235 -->|Serves| n116
  n237 -->|Verifies| n283
  n237 -->|Verifies| n276
  n237 -->|In| n236
  n237 -->|Depends on| n282
  n237 -->|Depends on| n284
  n237 -->|Depends on| n285
  n237 -->|Depends on| n277
  n237 -->|Depends on| n229
  n237 -->|Depends on| n227
  n238 -->|Chooses| n200
  n238 -->|In| n236
  n238 -->|Follows| n86
  n238 -->|Serves| n116
  n239 -->|Applies the family| n66
  n239 -->|Serves| n119
  n240 -->|Applies the family| n72
  n240 -->|Serves| n119
  n241 -->|Applies the family| n61
  n241 -->|Serves| n119
  n242 -->|Applies the family| n80
  n242 -->|Serves| n119
  n243 -->|Ships| n250
  n243 -->|Follows the policy| n251
  n244 -->|Applies the family| n76
  n244 -->|Serves| n119
  n246 -->|Runs elsewhere| n243
  n246 -->|Its writer's settings| n245
  n247 -->|Applies the family| n78
  n247 -->|Serves| n119
  n248 -->|Applies the family| n74
  n248 -->|Serves| n119
  n249 -->|Ships| n246
  n251 -->|Its obligations| n242
  n251 -->|Its obligations| n247
  n251 -->|Its obligations| n241
  n251 -->|Its obligations| n248
  n251 -->|Its obligations| n244
  n251 -->|Its obligations| n239
  n251 -->|Its obligations| n240
  n252 -->|Serves| n114
  n253 -->|Serves| n114
  n254 -->|Serves| n114
  n255 -->|Serves| n114
  n256 -->|Serves| n114
  n257 -->|Serves| n114
  n258 -->|Serves| n114
  n259 -->|Serves| n114
  n260 -->|Serves| n114
  n261 -->|Serves| n114
  n263 -->|Serves| n116
  n264 -->|Chooses| n275
  n264 -->|Chooses| n281
  n264 -->|Chooses| n33
  n264 -->|Chooses| n289
  n264 -->|Chooses| n199
  n264 -->|Chooses| n200
  n264 -->|Chooses| n201
  n264 -->|Chooses| n207
  n264 -->|Chooses| n35
  n264 -->|In| n266
  n265 -->|Serves| n116
  n267 -->|Chooses| n96
  n267 -->|In| n262
  n268 -->|Serves| n116
  n268 -->|Applied by| n264
  n268 -->|Applied by| n267
  n269 -->|Serves| n114
  n270 -->|Serves| n114
  n272 -->|Serves| n114
  n273 -->|Serves| n114
  n275 -->|Serves| n116
  n275 -->|Implements| n274
  n275 -->|Depends on| n337
  n275 -->|Depends on| n271
  n275 -->|Depends on| n4
  n276 -->|Implements| n285
  n276 -->|Implements| n277
  n276 -->|Depends on| n4
  n279 -->|Serves| n116
  n279 -->|Depends on| n288
  n279 -->|Depends on| n304
  n279 -->|Depends on| n5
  n279 -->|Depends on| n4
  n280 -->|Serves| n116
  n280 -->|Depends on| n279
  n280 -->|Depends on| n274
  n280 -->|Depends on| n288
  n280 -->|Depends on| n304
  n280 -->|Depends on| n252
  n280 -->|Depends on| n7
  n280 -->|Depends on| n5
  n280 -->|Depends on| n4
  n280 -->|Depends on| n287
  n281 -->|Implements| n299
  n281 -->|Depends on| n252
  n281 -->|Depends on| n280
  n283 -->|Implements| n282
  n283 -->|Implements| n284
  n283 -->|Depends on| n11
  n283 -->|Depends on| n6
  n287 -->|Written in| n278
  n288 -->|Serves| n114
  n289 -->|Implements| n282
  n289 -->|Depends on| n12
  n289 -->|Depends on| n255
  n291 -->|Implements| n299
  n291 -->|Depends on| n253
  n291 -->|Depends on| n252
  n291 -->|Depends on| n7
  n291 -->|Depends on| n280
  n292 -->|Implements| n300
  n292 -->|Depends on| n254
  n292 -->|Depends on| n256
  n292 -->|Depends on| n252
  n292 -->|Depends on| n261
  n293 -->|Serves| n116
  n295 -->|Serves| n114
  n296 -->|Implements| n285
  n296 -->|Uses| n298
  n296 -->|Depends on| n286
  n296 -->|Depends on| n295
  n296 -->|Depends on| n4
  n296 -->|Depends on| n58
  n297 -->|Implements| n290
  n297 -->|Uses| n298
  n297 -->|Depends on| n306
  n301 -->|Serves| n116
  n301 -->|Implements| n300
  n301 -->|Implements| n302
  n301 -->|Depends on| n252
  n301 -->|Depends on| n282
  n305 -->|Serves| n116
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
  n307 -->|Read in| n50
  n307 -->|Depends on| n332
  n308 -->|Defined by| n332
  n308 -->|Read in| n50
  n308 -->|Depends on| n332
  n309 -->|Defined by| n332
  n309 -->|Read in| n50
  n309 -->|Depends on| n332
  n310 -->|Defined by| n332
  n310 -->|Read in| n50
  n310 -->|Depends on| n332
  n311 -->|Defined by| n332
  n311 -->|Read in| n50
  n311 -->|Depends on| n332
  n312 -->|Defined by| n332
  n312 -->|Read in| n50
  n312 -->|Depends on| n332
  n313 -->|Defined by| n332
  n313 -->|Read in| n50
  n313 -->|Depends on| n332
  n314 -->|Defined by| n332
  n314 -->|Read in| n50
  n314 -->|Depends on| n332
  n314 -->|Depends on| n331
  n315 -->|Defined by| n332
  n315 -->|Read in| n50
  n315 -->|Depends on| n332
  n316 -->|Defined by| n332
  n316 -->|Read in| n50
  n316 -->|Depends on| n332
  n317 -->|Defined by| n332
  n317 -->|Read in| n50
  n317 -->|Depends on| n332
  n318 -->|Defined by| n332
  n318 -->|Read in| n50
  n318 -->|Depends on| n332
  n319 -->|Defined by| n332
  n319 -->|Read in| n50
  n319 -->|Depends on| n332
  n320 -->|Defined by| n332
  n320 -->|Read in| n50
  n320 -->|Depends on| n332
  n321 -->|Defined by| n332
  n321 -->|Read in| n50
  n321 -->|Depends on| n332
  n322 -->|Defined by| n332
  n322 -->|Read in| n50
  n322 -->|Depends on| n332
  n322 -->|Depends on| n331
  n323 -->|Defined by| n332
  n323 -->|Read in| n50
  n323 -->|Depends on| n332
  n324 -->|Defined by| n332
  n324 -->|Read in| n50
  n324 -->|Depends on| n332
  n324 -->|Depends on| n4
  n325 -->|Defined by| n332
  n325 -->|Read in| n50
  n325 -->|Depends on| n332
  n326 -->|Defined by| n332
  n326 -->|Read in| n50
  n326 -->|Depends on| n332
  n327 -->|Defined by| n332
  n327 -->|Read in| n50
  n327 -->|Depends on| n332
  n328 -->|Defined by| n332
  n328 -->|Read in| n50
  n328 -->|Depends on| n332
  n329 -->|Defined by| n332
  n329 -->|Read in| n50
  n329 -->|Depends on| n332
  n329 -->|Depends on| n331
  n330 -->|Defined by| n332
  n330 -->|Read in| n50
  n330 -->|Depends on| n332
  n331 -->|Defined by| n332
  n331 -->|Read in| n50
  n331 -->|Depends on| n332
  n333 -->|Defined by| n332
  n333 -->|Read in| n50
  n333 -->|Depends on| n332
  n334 -->|Serves| n114
  n335 -->|Serves| n114
  n336 -->|Serves| n114
  n337 -->|Serves| n114
  n338 -->|Serves| n114
  n339 -->|Serves| n114
  n340 -->|Serves| n114
  n341 -->|Serves| n114
  n342 -->|Serves| n114
  n343 -->|Serves| n114
  n36 -.->|Refines| n6
  n332 -.->|Refines| n272
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
