# Layers

*The graph in force on 29 November 2026, ordered by distance to the goals.*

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
    n32["A project compiled by the engine that plays the scenario<br/><small>Implementation</small>"]:::neutral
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
    n87["Bridge<br/><small>Design pattern</small>"]:::neutral
    n88["Command<br/><small>Design pattern</small>"]:::neutral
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
    n153["Version 0.4.0<br/><small>Release</small>"]:::neutral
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
    n165["Git's branches<br/><small>Implementation</small>"]:::neutral
    n166["Git's command line<br/><small>Standard</small>"]:::neutral
    n167["GitHub's ways of asking a merge once it holds<br/><small>Standard</small>"]:::neutral
    n168["GitHub's pull requests, by its command line<br/><small>Implementation</small>"]:::neutral
    n169["GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n170["GitHub's API for pull requests<br/><small>Standard</small>"]:::neutral
    n171["GitHub's API for a repository<br/><small>Standard</small>"]:::neutral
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
  end
  subgraph rules["Standard library · Rules"]
    n182["Directions<br/><small>Vocabulary</small>"]:::neutral
    n183["As many links as asked<br/><small>Requirement</small>"]:::held
    n184["Criteria of as many links as asked<br/><small>Acceptance criteria</small>"]:::held
    n185["A node never reaches what it must not<br/><small>Requirement</small>"]:::held
    n186["Criteria of a node that never reaches what it must not<br/><small>Acceptance criteria</small>"]:::held
    n187["A node reaches what it must<br/><small>Requirement</small>"]:::held
    n188["Criteria of a node that reaches what it must<br/><small>Acceptance criteria</small>"]:::held
    n189["Effects a node may not have<br/><small>Requirement</small>"]:::held
    n190["Criteria of effects a node may not have<br/><small>Acceptance criteria</small>"]:::held
    n191["Words of a vocabulary<br/><small>Requirement</small>"]:::held
    n192["Criteria of words of a vocabulary<br/><small>Acceptance criteria</small>"]:::held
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
    n209["Commands are made for each effect<br/><small>Scenario</small>"]:::held
    n210["The device, in memory<br/><small>Scenario</small>"]:::held
    n211["Seeded draws keep their promise<br/><small>Scenario</small>"]:::held
    n212["The formats of the scenarios<br/><small>Technical choice</small>"]:::held
    n213["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n214["In memory<br/><small>Technical choice</small>"]:::held
    n215["Judged as the language says<br/><small>Scenario</small>"]:::held
    n216["Judged strictly<br/><small>Scenario</small>"]:::held
    n217["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n218["The languages read by the engine<br/><small>Scenario</small>"]:::held
    n219["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
    n220["A pull request merged once it holds<br/><small>Scenario</small>"]:::held
    n221["A version carried across the projects<br/><small>Scenario</small>"]:::held
    n222["A pull request opened<br/><small>Scenario</small>"]:::held
    n223["Read by the engine that builds<br/><small>Technical choice</small>"]:::held
    n224["A repository kept in memory<br/><small>Scenario</small>"]:::held
    n225["Running, in memory<br/><small>Scenario</small>"]:::held
    n226["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n227["A command's line, in the scenarios<br/><small>Decision</small>"]:::neutral
    n228["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n229["The language of the library's scenarios<br/><small>Decision</small>"]:::neutral
    n230["How the scenarios' versions are carried<br/><small>Function</small>"]:::held
    n231["How the scenarios' pull requests are opened<br/><small>Function</small>"]:::held
    n232["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n233["Strict<br/><small>Environment</small>"]:::neutral
    n234["Judged strictly<br/><small>Technical choice</small>"]:::held
    n235["Test<br/><small>Environment</small>"]:::neutral
    n236["The tooling, in memory<br/><small>Scenario</small>"]:::held
    n237["Waiting on the machine<br/><small>Technical choice</small>"]:::held
  end
  subgraph sdlc["Standard library · SDLC"]
    n238["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n239["Its data reviewed<br/><small>Obligation</small>"]:::neutral
    n240["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n241["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n242["The next version<br/><small>Shipment</small>"]:::unknown
    n243["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n244["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n245["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n246["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n247["Its rules held<br/><small>Obligation</small>"]:::neutral
    n248["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n249["The standard library<br/><small>Artefact</small>"]:::unknown
    n250["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph system["Standard library · System"]
    n251["Exit status<br/><small>Standard</small>"]:::neutral
    n252["Node.js process arguments<br/><small>Standard</small>"]:::neutral
    n253["Node.js command line and child processes<br/><small>Standard</small>"]:::neutral
    n254["Node.js character encodings<br/><small>Standard</small>"]:::neutral
    n255["Node.js events<br/><small>Standard</small>"]:::neutral
    n256["Node.js module specifiers<br/><small>Standard</small>"]:::neutral
    n257["Node.js process and console<br/><small>Standard</small>"]:::neutral
    n258["npm's command line<br/><small>Standard</small>"]:::neutral
    n259["npm's manifest<br/><small>Standard</small>"]:::neutral
    n260["POSIX signals and errors<br/><small>Standard</small>"]:::neutral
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
  n14 -->|Written in| n270
  n15 -->|Depends on| n291
  n16 -->|Serves| n113
  n16 -->|Part of| n15
  n16 -->|For| n2
  n16 -->|Depends on| n20
  n16 -->|Depends on| n162
  n16 -->|Depends on| n173
  n16 -->|Depends on| n14
  n16 -->|Depends on| n251
  n16 -->|Depends on| n4
  n16 -->|Depends on| n260
  n16 -->|Depends on| n6
  n16 -->|Depends on| n7
  n17 -->|Serves| n113
  n17 -->|Part of| n15
  n17 -->|For| n2
  n17 -->|Depends on| n20
  n17 -->|Depends on| n162
  n17 -->|Depends on| n173
  n17 -->|Depends on| n14
  n17 -->|Depends on| n251
  n17 -->|Depends on| n4
  n17 -->|Depends on| n260
  n17 -->|Depends on| n6
  n18 -->|Serves| n113
  n18 -->|Part of| n15
  n18 -->|For| n2
  n18 -->|Depends on| n19
  n18 -->|Depends on| n274
  n18 -->|Depends on| n292
  n18 -->|Depends on| n14
  n18 -->|Depends on| n251
  n18 -->|Depends on| n5
  n18 -->|Depends on| n260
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
  n30 -->|Written in| n270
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
  n96 -->|Depends on| n332
  n97 -->|Implements| n105
  n98 -->|Implements| n109
  n98 -->|Depends on| n54
  n98 -->|Depends on| n335
  n99 -->|Implements| n106
  n99 -->|Depends on| n330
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
  n153 -->|Serves| n114
  n153 -->|Serves| n115
  n153 -->|Serves| n116
  n153 -->|Serves| n117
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
  n157 -->|Serves| n118
  n158 -->|Serves| n114
  n158 -->|Serves| n115
  n158 -->|Serves| n116
  n158 -->|Serves| n117
  n158 -->|Serves| n118
  n160 -->|Implements| n159
  n160 -->|Depends on| n167
  n160 -->|Depends on| n171
  n160 -->|Depends on| n172
  n160 -->|Depends on| n253
  n160 -->|Depends on| n255
  n160 -->|Depends on| n251
  n161 -->|Implements| n159
  n161 -->|Depends on| n167
  n161 -->|Depends on| n171
  n161 -->|Depends on| n170
  n161 -->|Depends on| n253
  n161 -->|Depends on| n255
  n161 -->|Depends on| n251
  n161 -->|Depends on| n6
  n163 -->|Serves| n116
  n163 -->|Implements| n162
  n163 -->|Implements| n164
  n165 -->|Implements| n162
  n165 -->|Depends on| n166
  n165 -->|Depends on| n253
  n165 -->|Depends on| n255
  n165 -->|Depends on| n251
  n165 -->|Depends on| n6
  n165 -->|Depends on| n264
  n166 -->|Serves| n114
  n167 -->|Serves| n114
  n168 -->|Implements| n173
  n168 -->|Depends on| n171
  n168 -->|Depends on| n170
  n168 -->|Depends on| n253
  n168 -->|Depends on| n255
  n168 -->|Depends on| n251
  n168 -->|Depends on| n6
  n168 -->|Depends on| n7
  n168 -->|Depends on| n159
  n169 -->|Implements| n176
  n169 -->|Depends on| n171
  n169 -->|Depends on| n253
  n169 -->|Depends on| n255
  n169 -->|Depends on| n251
  n169 -->|Depends on| n172
  n169 -->|Depends on| n6
  n169 -->|Depends on| n7
  n170 -->|Serves| n114
  n171 -->|Serves| n114
  n172 -->|Serves| n114
  n174 -->|Serves| n116
  n174 -->|Implements| n173
  n174 -->|Implements| n175
  n174 -->|Depends on| n171
  n174 -->|Depends on| n170
  n174 -->|Depends on| n6
  n177 -->|Serves| n116
  n177 -->|Depends on| n180
  n178 -->|Serves| n116
  n178 -->|Implements| n176
  n178 -->|Implements| n179
  n180 -->|Serves| n116
  n181 -->|Serves| n116
  n181 -->|Applied by| n172
  n181 -->|Applied by| n180
  n181 -->|Applied by| n177
  n181 -->|Applied by| n176
  n181 -->|Applied by| n169
  n181 -->|Applied by| n179
  n181 -->|Applied by| n178
  n182 -->|Serves| n118
  n183 -->|Refines| n118
  n183 -->|Depends on| n4
  n184 -->|Accepts| n183
  n185 -->|Refines| n118
  n185 -->|Depends on| n4
  n186 -->|Accepts| n185
  n187 -->|Refines| n118
  n188 -->|Accepts| n187
  n189 -->|Refines| n118
  n189 -->|Depends on| n4
  n190 -->|Accepts| n189
  n191 -->|Refines| n118
  n191 -->|Depends on| n4
  n192 -->|Accepts| n191
  n193 -->|Serves| n116
  n193 -->|Implements| n207
  n193 -->|Depends on| n203
  n195 -->|Serves| n116
  n195 -->|Implements| n197
  n195 -->|Implements| n196
  n198 -->|Implements| n207
  n199 -->|Implements| n208
  n200 -->|Implements| n194
  n201 -->|Serves| n116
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
  n202 -->|Written in| n270
  n204 -->|Serves| n116
  n204 -->|Implements| n194
  n204 -->|Implements| n205
  n204 -->|Depends on| n255
  n204 -->|Depends on| n327
  n204 -->|Depends on| n6
  n204 -->|Depends on| n202
  n206 -->|Implements| n197
  n209 -->|Verifies| n26
  n209 -->|In| n235
  n209 -->|Depends on| n26
  n209 -->|Depends on| n27
  n209 -->|Depends on| n228
  n209 -->|Depends on| n226
  n210 -->|Verifies| n103
  n210 -->|Verifies| n112
  n210 -->|Verifies| n93
  n210 -->|Verifies| n102
  n210 -->|In| n235
  n210 -->|Depends on| n105
  n210 -->|Depends on| n109
  n210 -->|Depends on| n108
  n210 -->|Depends on| n106
  n210 -->|Depends on| n107
  n210 -->|Depends on| n92
  n210 -->|Depends on| n111
  n210 -->|Depends on| n228
  n210 -->|Depends on| n4
  n210 -->|Depends on| n226
  n211 -->|Verifies| n11
  n211 -->|In| n235
  n211 -->|Depends on| n11
  n211 -->|Depends on| n228
  n211 -->|Depends on| n4
  n211 -->|Depends on| n226
  n212 -->|Chooses| n267
  n212 -->|In| n235
  n212 -->|Follows| n89
  n212 -->|Serves| n116
  n213 -->|Serves| n116
  n213 -->|Applied by| n214
  n213 -->|Applied by| n237
  n213 -->|Applied by| n232
  n213 -->|Applied by| n217
  n213 -->|Applied by| n234
  n213 -->|Applied by| n223
  n213 -->|Applied by| n212
  n214 -->|Chooses| n103
  n214 -->|Chooses| n112
  n214 -->|Chooses| n93
  n214 -->|Chooses| n102
  n214 -->|Chooses| n275
  n214 -->|Chooses| n268
  n214 -->|Chooses| n178
  n214 -->|Chooses| n163
  n214 -->|Chooses| n174
  n214 -->|Chooses| n293
  n214 -->|Chooses| n193
  n214 -->|Chooses| n204
  n214 -->|Chooses| n195
  n214 -->|In| n235
  n214 -->|Follows| n91
  n214 -->|Serves| n116
  n215 -->|Verifies| n42
  n215 -->|In| n235
  n215 -->|Depends on| n44
  n215 -->|Depends on| n226
  n216 -->|Verifies| n43
  n216 -->|In| n233
  n216 -->|Depends on| n44
  n216 -->|Depends on| n226
  n217 -->|Chooses| n42
  n217 -->|In| n235
  n217 -->|Follows| n91
  n217 -->|Serves| n116
  n218 -->|Verifies| n35
  n218 -->|In| n235
  n218 -->|Depends on| n31
  n218 -->|Depends on| n48
  n218 -->|Depends on| n47
  n218 -->|Depends on| n50
  n218 -->|Depends on| n4
  n218 -->|Depends on| n228
  n218 -->|Depends on| n226
  n219 -->|Verifies| n272
  n219 -->|Verifies| n271
  n219 -->|Verifies| n267
  n219 -->|In| n235
  n219 -->|Depends on| n272
  n219 -->|Depends on| n271
  n219 -->|Depends on| n227
  n219 -->|Depends on| n263
  n219 -->|Depends on| n280
  n219 -->|Depends on| n296
  n219 -->|Depends on| n251
  n219 -->|Depends on| n279
  n219 -->|Depends on| n226
  n220 -->|Verifies| n16
  n220 -->|Verifies| n17
  n220 -->|Verifies| n163
  n220 -->|Verifies| n174
  n220 -->|Verifies| n231
  n220 -->|In| n235
  n220 -->|Depends on| n17
  n220 -->|Depends on| n16
  n220 -->|Depends on| n164
  n220 -->|Depends on| n175
  n220 -->|Depends on| n228
  n220 -->|Depends on| n14
  n220 -->|Depends on| n226
  n220 -->|Depends on| n4
  n220 -->|Depends on| n251
  n221 -->|Verifies| n18
  n221 -->|Verifies| n293
  n221 -->|Verifies| n230
  n221 -->|In| n235
  n221 -->|Depends on| n18
  n221 -->|Depends on| n274
  n221 -->|Depends on| n294
  n221 -->|Depends on| n228
  n221 -->|Depends on| n14
  n221 -->|Depends on| n226
  n221 -->|Depends on| n4
  n221 -->|Depends on| n5
  n221 -->|Depends on| n251
  n222 -->|Verifies| n17
  n222 -->|Verifies| n163
  n222 -->|Verifies| n174
  n222 -->|Verifies| n231
  n222 -->|In| n235
  n222 -->|Depends on| n17
  n222 -->|Depends on| n164
  n222 -->|Depends on| n175
  n222 -->|Depends on| n228
  n222 -->|Depends on| n14
  n222 -->|Depends on| n226
  n222 -->|Depends on| n4
  n222 -->|Depends on| n251
  n223 -->|Chooses| n35
  n223 -->|In| n235
  n223 -->|Follows| n86
  n223 -->|Serves| n116
  n224 -->|Verifies| n178
  n224 -->|Verifies| n177
  n224 -->|In| n235
  n224 -->|Depends on| n176
  n224 -->|Depends on| n179
  n224 -->|Depends on| n177
  n224 -->|Depends on| n228
  n224 -->|Depends on| n226
  n224 -->|Depends on| n4
  n225 -->|Verifies| n193
  n225 -->|Verifies| n204
  n225 -->|Verifies| n195
  n225 -->|Verifies| n199
  n225 -->|In| n235
  n225 -->|Depends on| n207
  n225 -->|Depends on| n203
  n225 -->|Depends on| n194
  n225 -->|Depends on| n205
  n225 -->|Depends on| n208
  n225 -->|Depends on| n197
  n225 -->|Depends on| n196
  n225 -->|Depends on| n255
  n225 -->|Depends on| n6
  n225 -->|Depends on| n228
  n225 -->|Depends on| n226
  n226 -->|Written in| n229
  n230 -->|Serves| n116
  n230 -->|Implements| n19
  n230 -->|Depends on| n228
  n231 -->|Serves| n116
  n231 -->|Implements| n20
  n231 -->|Depends on| n228
  n232 -->|Chooses| n231
  n232 -->|Chooses| n230
  n232 -->|In| n235
  n232 -->|Follows| n91
  n232 -->|Serves| n116
  n234 -->|Chooses| n43
  n234 -->|In| n233
  n234 -->|Follows| n91
  n234 -->|Serves| n116
  n236 -->|Verifies| n275
  n236 -->|Verifies| n268
  n236 -->|In| n235
  n236 -->|Depends on| n274
  n236 -->|Depends on| n276
  n236 -->|Depends on| n277
  n236 -->|Depends on| n269
  n236 -->|Depends on| n228
  n236 -->|Depends on| n226
  n237 -->|Chooses| n199
  n237 -->|In| n235
  n237 -->|Follows| n86
  n237 -->|Serves| n116
  n238 -->|Applies the family| n66
  n238 -->|Serves| n119
  n239 -->|Applies the family| n72
  n239 -->|Serves| n119
  n240 -->|Applies the family| n61
  n240 -->|Serves| n119
  n241 -->|Applies the family| n80
  n241 -->|Serves| n119
  n242 -->|Ships| n249
  n242 -->|Follows the policy| n250
  n243 -->|Applies the family| n76
  n243 -->|Serves| n119
  n245 -->|Runs elsewhere| n242
  n245 -->|Its writer's settings| n244
  n246 -->|Applies the family| n78
  n246 -->|Serves| n119
  n247 -->|Applies the family| n74
  n247 -->|Serves| n119
  n248 -->|Ships| n245
  n250 -->|Its obligations| n241
  n250 -->|Its obligations| n246
  n250 -->|Its obligations| n240
  n250 -->|Its obligations| n247
  n250 -->|Its obligations| n243
  n250 -->|Its obligations| n238
  n250 -->|Its obligations| n239
  n251 -->|Serves| n114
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
  n262 -->|Serves| n114
  n264 -->|Serves| n114
  n265 -->|Serves| n114
  n267 -->|Serves| n116
  n267 -->|Implements| n266
  n267 -->|Depends on| n329
  n267 -->|Depends on| n263
  n267 -->|Depends on| n4
  n268 -->|Implements| n277
  n268 -->|Implements| n269
  n268 -->|Depends on| n4
  n271 -->|Serves| n116
  n271 -->|Depends on| n280
  n271 -->|Depends on| n296
  n271 -->|Depends on| n5
  n271 -->|Depends on| n4
  n272 -->|Serves| n116
  n272 -->|Depends on| n271
  n272 -->|Depends on| n266
  n272 -->|Depends on| n280
  n272 -->|Depends on| n296
  n272 -->|Depends on| n251
  n272 -->|Depends on| n7
  n272 -->|Depends on| n5
  n272 -->|Depends on| n4
  n272 -->|Depends on| n279
  n273 -->|Implements| n291
  n273 -->|Depends on| n251
  n273 -->|Depends on| n272
  n275 -->|Implements| n274
  n275 -->|Implements| n276
  n275 -->|Depends on| n11
  n275 -->|Depends on| n6
  n279 -->|Written in| n270
  n280 -->|Serves| n114
  n281 -->|Implements| n274
  n281 -->|Depends on| n12
  n281 -->|Depends on| n254
  n283 -->|Implements| n291
  n283 -->|Depends on| n252
  n283 -->|Depends on| n251
  n283 -->|Depends on| n7
  n283 -->|Depends on| n272
  n284 -->|Implements| n292
  n284 -->|Depends on| n253
  n284 -->|Depends on| n255
  n284 -->|Depends on| n251
  n284 -->|Depends on| n260
  n285 -->|Serves| n116
  n287 -->|Serves| n114
  n288 -->|Implements| n277
  n288 -->|Uses| n290
  n288 -->|Depends on| n278
  n288 -->|Depends on| n287
  n288 -->|Depends on| n4
  n288 -->|Depends on| n58
  n289 -->|Implements| n282
  n289 -->|Uses| n290
  n289 -->|Depends on| n298
  n293 -->|Serves| n116
  n293 -->|Implements| n292
  n293 -->|Implements| n294
  n293 -->|Depends on| n251
  n293 -->|Depends on| n274
  n297 -->|Serves| n116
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
  n299 -->|Read in| n50
  n299 -->|Depends on| n324
  n300 -->|Defined by| n324
  n300 -->|Read in| n50
  n300 -->|Depends on| n324
  n301 -->|Defined by| n324
  n301 -->|Read in| n50
  n301 -->|Depends on| n324
  n302 -->|Defined by| n324
  n302 -->|Read in| n50
  n302 -->|Depends on| n324
  n303 -->|Defined by| n324
  n303 -->|Read in| n50
  n303 -->|Depends on| n324
  n304 -->|Defined by| n324
  n304 -->|Read in| n50
  n304 -->|Depends on| n324
  n305 -->|Defined by| n324
  n305 -->|Read in| n50
  n305 -->|Depends on| n324
  n306 -->|Defined by| n324
  n306 -->|Read in| n50
  n306 -->|Depends on| n324
  n306 -->|Depends on| n323
  n307 -->|Defined by| n324
  n307 -->|Read in| n50
  n307 -->|Depends on| n324
  n308 -->|Defined by| n324
  n308 -->|Read in| n50
  n308 -->|Depends on| n324
  n309 -->|Defined by| n324
  n309 -->|Read in| n50
  n309 -->|Depends on| n324
  n310 -->|Defined by| n324
  n310 -->|Read in| n50
  n310 -->|Depends on| n324
  n311 -->|Defined by| n324
  n311 -->|Read in| n50
  n311 -->|Depends on| n324
  n312 -->|Defined by| n324
  n312 -->|Read in| n50
  n312 -->|Depends on| n324
  n313 -->|Defined by| n324
  n313 -->|Read in| n50
  n313 -->|Depends on| n324
  n314 -->|Defined by| n324
  n314 -->|Read in| n50
  n314 -->|Depends on| n324
  n314 -->|Depends on| n323
  n315 -->|Defined by| n324
  n315 -->|Read in| n50
  n315 -->|Depends on| n324
  n316 -->|Defined by| n324
  n316 -->|Read in| n50
  n316 -->|Depends on| n324
  n316 -->|Depends on| n4
  n317 -->|Defined by| n324
  n317 -->|Read in| n50
  n317 -->|Depends on| n324
  n318 -->|Defined by| n324
  n318 -->|Read in| n50
  n318 -->|Depends on| n324
  n319 -->|Defined by| n324
  n319 -->|Read in| n50
  n319 -->|Depends on| n324
  n320 -->|Defined by| n324
  n320 -->|Read in| n50
  n320 -->|Depends on| n324
  n321 -->|Defined by| n324
  n321 -->|Read in| n50
  n321 -->|Depends on| n324
  n321 -->|Depends on| n323
  n322 -->|Defined by| n324
  n322 -->|Read in| n50
  n322 -->|Depends on| n324
  n323 -->|Defined by| n324
  n323 -->|Read in| n50
  n323 -->|Depends on| n324
  n325 -->|Defined by| n324
  n325 -->|Read in| n50
  n325 -->|Depends on| n324
  n326 -->|Serves| n114
  n327 -->|Serves| n114
  n328 -->|Serves| n114
  n329 -->|Serves| n114
  n330 -->|Serves| n114
  n331 -->|Serves| n114
  n332 -->|Serves| n114
  n333 -->|Serves| n114
  n334 -->|Serves| n114
  n335 -->|Serves| n114
  n36 -.->|Refines| n6
  n324 -.->|Refines| n264
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
