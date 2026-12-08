# Layers

*The graph in force on 30 October 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph architecture["Trame · Architecture"]
    n0["Where an amendment goes<br/><small>Port</small>"]:::neutral
    n1["Browser<br/><small>Environment</small>"]:::neutral
    n2["Bundler<br/><small>Port</small>"]:::neutral
    n3["Clock<br/><small>Port</small>"]:::neutral
    n4["What the code ran<br/><small>Port</small>"]:::neutral
    n5["Command line<br/><small>Port</small>"]:::neutral
    n6["File reading<br/><small>Port</small>"]:::neutral
    n7["File trees<br/><small>Port</small>"]:::neutral
    n8["File writing<br/><small>Port</small>"]:::neutral
    n9["Hashing<br/><small>Port</small>"]:::neutral
    n10["Results kept<br/><small>Port</small>"]:::neutral
    n11["Runs kept<br/><small>Port</small>"]:::neutral
    n12["Effects come from the vocabulary<br/><small>Architecture rule</small>"]:::held
    n13["Local<br/><small>Environment</small>"]:::neutral
    n14["Module loader<br/><small>Port</small>"]:::neutral
    n15["Only commands write<br/><small>Architecture rule</small>"]:::held
    n16["Packages installed<br/><small>Port</small>"]:::neutral
    n17["Reports on packages<br/><small>Port</small>"]:::neutral
    n18["Paths<br/><small>Port</small>"]:::neutral
    n19["Prelude<br/><small>Port</small>"]:::neutral
    n20["Process<br/><small>Port</small>"]:::neutral
    n21["Process log<br/><small>Port</small>"]:::neutral
    n22["Programs<br/><small>Port</small>"]:::neutral
    n23["Rendering does not read the graph<br/><small>Architecture rule</small>"]:::held
    n24["Where runs are kept<br/><small>Port</small>"]:::neutral
    n25["A session of Claude Code<br/><small>Environment</small>"]:::neutral
    n26["Syntax trees<br/><small>Port</small>"]:::neutral
    n27["Terminal<br/><small>Port</small>"]:::neutral
    n28["Terminal log<br/><small>Port</small>"]:::neutral
    n29["Test<br/><small>Environment</small>"]:::neutral
    n30["Trame on the command line<br/><small>Component</small>"]:::neutral
    n31["TypeScript compiler<br/><small>Port</small>"]:::neutral
    n32["Write log<br/><small>Port</small>"]:::neutral
  end
  subgraph branches["Trame · Branches"]
    n33["How a branch is classed<br/><small>Function</small>"]:::held
    n34["The branches of code<br/><small>Decision</small>"]:::neutral
    n35["Which branches are refused<br/><small>Decision</small>"]:::neutral
    n36["The scenarios run each branch both ways<br/><small>Architecture decision</small>"]:::held
    n37["Which branches the scenarios run both ways<br/><small>Decision</small>"]:::neutral
    n38["What the scenarios run is measured<br/><small>Technical choice</small>"]:::held
    n39["Every branch is classed by what decides it<br/><small>Architecture decision</small>"]:::held
    n40["Nothing measured<br/><small>Function</small>"]:::held
    n41["What a dependency brings a branch<br/><small>Decision</small>"]:::neutral
  end
  subgraph browser["Trame · The page in a browser"]
    n42["Trame's page, assembled<br/><small>Architecture decision</small>"]:::unknown
    n43["The browser runs the page<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph command-scenarios["Trame · Scenarios of the commands"]
    n44["An adoption recorded<br/><small>Scenario</small>"]:::held
    n45["What an adoption is checked with<br/><small>Decision</small>"]:::neutral
    n46["An advance, in memory<br/><small>Scenario</small>"]:::held
    n47["What the engines an advance starts answer in a scenario<br/><small>Decision</small>"]:::neutral
    n48["What an amendment is checked with<br/><small>Decision</small>"]:::neutral
    n49["What the example is assembled for<br/><small>Decision</small>"]:::neutral
    n50["A body is read and checked<br/><small>Scenario</small>"]:::held
    n51["Bodies the reader is given<br/><small>Decision</small>"]:::neutral
    n52["The command line<br/><small>Scenario</small>"]:::held
    n53["A component assembled<br/><small>Scenario</small>"]:::held
    n54["A component run<br/><small>Scenario</small>"]:::held
    n55["Declarations published<br/><small>Scenario</small>"]:::held
    n56["The doctor<br/><small>Scenario</small>"]:::held
    n57["The engine's API<br/><small>Scenario</small>"]:::held
    n58["Evidence brought back<br/><small>Scenario</small>"]:::held
    n59["Evidence given for someone<br/><small>Scenario</small>"]:::held
    n60["An example's output written again<br/><small>Scenario</small>"]:::held
    n61["The examples of a project, met<br/><small>Scenario</small>"]:::held
    n62["A library carries kinds<br/><small>Scenario</small>"]:::held
    n63["The laws, tested by their command<br/><small>Scenario</small>"]:::held
    n64["A command of a library the project chooses<br/><small>Scenario</small>"]:::held
    n65["A library released<br/><small>Scenario</small>"]:::held
    n66["The manifest written<br/><small>Scenario</small>"]:::held
    n67["The packages audited<br/><small>Scenario</small>"]:::held
    n68["The packages upgraded<br/><small>Scenario</small>"]:::held
    n69["The example's page, as it assembles it<br/><small>Scenario</small>"]:::held
    n70["The page delivered<br/><small>Scenario</small>"]:::held
    n71["Who a program is given, in the scenarios<br/><small>Decision</small>"]:::neutral
    n72["A program given the person who ships<br/><small>Scenario</small>"]:::held
    n73["A command of the project<br/><small>Scenario</small>"]:::held
    n74["A project repaired<br/><small>Scenario</small>"]:::held
    n75["What the scenarios ask of those projects<br/><small>Decision</small>"]:::neutral
    n76["A project started<br/><small>Scenario</small>"]:::held
    n77["A published value changed<br/><small>Scenario</small>"]:::held
    n78["The registry filled<br/><small>Scenario</small>"]:::held
    n79["Declarations rewritten<br/><small>Decision</small>"]:::neutral
    n80["What a program run in a scenario answers<br/><small>Decision</small>"]:::neutral
    n81["The projects of the repository the scenarios enter<br/><small>Decision</small>"]:::neutral
    n82["Shipments run, evidence given<br/><small>Scenario</small>"]:::held
    n83["Stages shipped in order<br/><small>Scenario</small>"]:::held
    n84["A Terraform module is checked<br/><small>Scenario</small>"]:::held
    n85["Terraform modules to check<br/><small>Decision</small>"]:::neutral
    n86["A value amended<br/><small>Scenario</small>"]:::held
    n87["Views asked of the example<br/><small>Decision</small>"]:::neutral
  end
  subgraph commands["Trame · Commands"]
    n88["The add-ons of a command the engine keeps<br/><small>Function</small>"]:::held
    n89["Advance<br/><small>Entry point</small>"]:::held
    n90["Amend<br/><small>Entry point</small>"]:::held
    n91["An amendment prepared<br/><small>Function</small>"]:::held
    n92["Assemble a component<br/><small>Entry point</small>"]:::held
    n93["Assembler<br/><small>Function</small>"]:::held
    n94["Audit the packages<br/><small>Entry point</small>"]:::held
    n95["A command of the project, or a view<br/><small>Entry point</small>"]:::held
    n96["Deliver<br/><small>Entry point</small>"]:::held
    n97["Ask the machine<br/><small>Entry point</small>"]:::held
    n98["Evidence brought back<br/><small>Function</small>"]:::held
    n99["Evidence given<br/><small>Function</small>"]:::held
    n100["Rewriting an example<br/><small>Function</small>"]:::held
    n101["Examples<br/><small>Entry point</small>"]:::held
    n102["Help<br/><small>Entry point</small>"]:::held
    n103["Start a project<br/><small>Entry point</small>"]:::held
    n104["Preparation<br/><small>Function</small>"]:::held
    n105["The project's commands<br/><small>Function</small>"]:::held
    n106["The project's page<br/><small>Function</small>"]:::held
    n107["Publish<br/><small>Entry point</small>"]:::held
    n108["Record evidence<br/><small>Entry point</small>"]:::held
    n109["A module of references<br/><small>Function</small>"]:::held
    n110["Fill the registry<br/><small>Entry point</small>"]:::held
    n111["Release a version<br/><small>Entry point</small>"]:::held
    n112["Render a view<br/><small>Function</small>"]:::held
    n113["Run a component<br/><small>Entry point</small>"]:::held
    n114["Ship<br/><small>Entry point</small>"]:::held
    n115["What a project takes, written<br/><small>Function</small>"]:::held
    n116["Test the laws<br/><small>Entry point</small>"]:::held
    n117["Upgrade<br/><small>Entry point</small>"]:::held
    n118["Write the manifest<br/><small>Entry point</small>"]:::held
  end
  subgraph conventions["Trame · Conventions"]
    n119["How an amendment is named<br/><small>Decision</small>"]:::neutral
    n120["Default rank<br/><small>Decision</small>"]:::neutral
    n121["Documentation comment<br/><small>Decision</small>"]:::neutral
    n122["The frozen API<br/><small>Standard</small>"]:::neutral
    n123["The commands the engine keeps<br/><small>Decision</small>"]:::neutral
    n124["The language's names<br/><small>Decision</small>"]:::neutral
    n125["Project layout<br/><small>Decision</small>"]:::neutral
    n126["The prelude's public API<br/><small>Decision</small>"]:::neutral
    n127["How a project starts<br/><small>Decision</small>"]:::neutral
    n128["Names of steps<br/><small>Decision</small>"]:::neutral
    n129["Trame's commands<br/><small>Standard</small>"]:::neutral
    n130["Trame's environment<br/><small>Standard</small>"]:::neutral
    n131["Order of the view groups<br/><small>Decision</small>"]:::neutral
    n132["What a project takes<br/><small>Decision</small>"]:::neutral
  end
  subgraph delivery["Trame · Delivery"]
    n133["How a bundle is led<br/><small>Decision</small>"]:::neutral
    n134["Style of a delivered page<br/><small>Syntax element</small>"]:::held
    n135["The names a bundle is led by<br/><small>Function</small>"]:::held
  end
  subgraph doctor["Trame · Doctor"]
    n136["Asking<br/><small>Function</small>"]:::held
    n137["The clock gives the day<br/><small>Implementation</small>"]:::held
    n138["What the doctor writes, runs and waits for<br/><small>Decision</small>"]:::neutral
    n139["What the engine needs of the machine<br/><small>Port</small>"]:::neutral
    n140["What the engine asks the machine<br/><small>Technical choice</small>"]:::held
    n141["A file written is read back<br/><small>Implementation</small>"]:::held
    n142["The installer installs what a manifest names and writes its lockfile<br/><small>Implementation</small>"]:::held
    n143["A program runs with the engine's loader, and prints what it says<br/><small>Implementation</small>"]:::held
    n144["The registry answers about the packages<br/><small>Implementation</small>"]:::held
    n145["A run is kept, and given back until a file it read changes<br/><small>Implementation</small>"]:::held
    n146["A server listens on a port the system gives<br/><small>Implementation</small>"]:::held
    n147["The time passes<br/><small>Implementation</small>"]:::held
    n148["A directory copied is the same as the original<br/><small>Implementation</small>"]:::held
  end
  subgraph documents["Trame · Documents"]
    n149["Documents written in the library's language<br/><small>Technical choice</small>"]:::held
    n150["Settings of the documents<br/><small>Decision</small>"]:::neutral
    n151["The punctuation is the language's<br/><small>Architecture decision</small>"]:::held
    n152["Visible text<br/><small>Function</small>"]:::held
  end
  subgraph engine["Trame · Engine"]
    n153["Assembly<br/><small>Function</small>"]:::held
    n154["Compilation API<br/><small>Function</small>"]:::held
    n155["Compiler<br/><small>Function</small>"]:::held
    n156["Cycles<br/><small>Function</small>"]:::held
    n157["Date bundle<br/><small>Function</small>"]:::held
    n158["Files an editor leaves<br/><small>Decision</small>"]:::neutral
    n159["The fingerprint of an engine<br/><small>Function</small>"]:::held
    n160["Length of a fingerprint<br/><small>Decision</small>"]:::neutral
    n161["Fingerprints<br/><small>Function</small>"]:::held
    n162["Pseudo-random generator<br/><small>Function</small>"]:::held
    n163["Graph<br/><small>Function</small>"]:::held
    n164["Judged harder<br/><small>Function</small>"]:::held
    n165["What tells a project's runs apart<br/><small>Decision</small>"]:::neutral
    n166["Laws<br/><small>Function</small>"]:::held
    n167["The laws are requirements<br/><small>Architecture decision</small>"]:::held
    n168["Lock<br/><small>Function</small>"]:::held
    n169["Machine outputs<br/><small>Function</small>"]:::held
    n170["The days of history a page offers<br/><small>Decision</small>"]:::neutral
    n171["Payload<br/><small>Function</small>"]:::held
    n172["Positions<br/><small>Function</small>"]:::held
    n173["Project<br/><small>Function</small>"]:::held
    n174["The runs of a project<br/><small>Function</small>"]:::held
    n175["References<br/><small>Function</small>"]:::held
    n176["A shipment's pipeline<br/><small>Function</small>"]:::held
    n177["Static reading<br/><small>Function</small>"]:::held
    n178["The language receives the graph's values<br/><small>Architecture decision</small>"]:::held
    n179["Options of the static reading<br/><small>Decision</small>"]:::neutral
    n180["Views<br/><small>Function</small>"]:::held
    n181["Watching a project<br/><small>Function</small>"]:::held
    n182["Wiring<br/><small>Function</small>"]:::held
  end
  subgraph generations["Trame · Generations"]
    n183["Accept a candidate<br/><small>Requirement</small>"]:::held
    n184["What a candidate needs to be accepted<br/><small>Acceptance criteria</small>"]:::held
    n185["What an advance assembles<br/><small>Decision</small>"]:::neutral
    n186["The engine a project runs<br/><small>Decision</small>"]:::neutral
    n187["Generations that share the language<br/><small>Decision</small>"]:::neutral
    n188["Records of the releases<br/><small>Function</small>"]:::held
    n189["Releases of the engine<br/><small>Decision</small>"]:::neutral
  end
  subgraph languages["Trame · Languages"]
    n190["Drivers<br/><small>Function</small>"]:::held
    n191["What a writer writes is read back before it is written<br/><small>Architecture decision</small>"]:::held
  end
  subgraph laws["Trame · Laws"]
    n192["Answers without crashing<br/><small>Requirement</small>"]:::held
    n193["Criteria of the answers without crashing<br/><small>Acceptance criteria</small>"]:::held
    n194["A blocking hole has an owner<br/><small>Requirement</small>"]:::held
    n195["Criteria of the owner of a blocking hole<br/><small>Acceptance criteria</small>"]:::held
    n196["The resolution returns only what it is given<br/><small>Requirement</small>"]:::held
    n197["Criteria of the closed resolution<br/><small>Acceptance criteria</small>"]:::held
    n198["Complete declaration<br/><small>Requirement</small>"]:::held
    n199["Criteria of the complete declaration<br/><small>Acceptance criteria</small>"]:::held
    n200["Complete declaration of a view<br/><small>Requirement</small>"]:::held
    n201["Criteria of the declaration of a view<br/><small>Acceptance criteria</small>"]:::held
    n202["A hole says what is wrong by its code<br/><small>Requirement</small>"]:::held
    n203["Criteria of the code of a hole<br/><small>Acceptance criteria</small>"]:::held
    n204["Produces only the intermediate format<br/><small>Requirement</small>"]:::held
    n205["Criteria of the intermediate format<br/><small>Acceptance criteria</small>"]:::held
    n206["The resolution does not depend on the order<br/><small>Requirement</small>"]:::held
    n207["Criteria of the resolution in any order<br/><small>Acceptance criteria</small>"]:::held
    n208["Same input, same answer<br/><small>Requirement</small>"]:::held
    n209["Criteria of the same answer<br/><small>Acceptance criteria</small>"]:::held
    n210["Kinds and views that can be trusted<br/><small>Goal</small>"]:::neutral
    n211["Without evidence, the status is unknown<br/><small>Requirement</small>"]:::held
    n212["Criteria of the status without evidence<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph libraries["Trame · Libraries"]
    n213["What belongs to a library<br/><small>Requirement</small>"]:::held
    n214["Criteria of what belongs to a library<br/><small>Acceptance criteria</small>"]:::held
    n215["Names of a library's releases<br/><small>Decision</small>"]:::neutral
    n216["A release is settled<br/><small>Requirement</small>"]:::held
    n217["Criteria of a settled release<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph messages["Trame · Messages"]
    n218["Messages of an advance<br/><small>Message catalog</small>"]:::neutral
    n219["Messages of the commands<br/><small>Message catalog</small>"]:::neutral
    n220["Messages of the compiler<br/><small>Message catalog</small>"]:::neutral
    n221["A catalog counts in its language<br/><small>Architecture decision</small>"]:::held
    n222["Messages of the drivers<br/><small>Message catalog</small>"]:::neutral
    n223["Words of Trame's views<br/><small>Message catalog</small>"]:::neutral
    n224["Words of the kinds<br/><small>Message catalog</small>"]:::neutral
    n225["Language<br/><small>Decision</small>"]:::neutral
    n226["Messages of the laws<br/><small>Message catalog</small>"]:::neutral
    n227["Messages of the outputs<br/><small>Message catalog</small>"]:::neutral
    n228["Messages of the platform<br/><small>Message catalog</small>"]:::neutral
    n229["Messages of the scenarios<br/><small>Message catalog</small>"]:::neutral
    n230["Messages of the views<br/><small>Message catalog</small>"]:::neutral
    n231["Words of the views<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Trame · Packages"]
    n232["Grammar of Bash<br/><small>Package</small>"]:::unknown
    n233["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n234["Grammar of CSS<br/><small>Package</small>"]:::held
    n235["The renderers of documents<br/><small>Package</small>"]:::neutral
    n236["esbuild<br/><small>Package</small>"]:::held
    n237["The commands every project runs<br/><small>Package</small>"]:::neutral
    n238["Grammar of HCL<br/><small>Package</small>"]:::held
    n239["Grammar of HTML<br/><small>Package</small>"]:::held
    n240["The judgment<br/><small>Package</small>"]:::neutral
    n241["The questions of the machine<br/><small>Package</small>"]:::neutral
    n242["Types of Node.js<br/><small>Package</small>"]:::held
    n243["npm's lockfile<br/><small>Standard</small>"]:::neutral
    n244["Audit of the packages<br/><small>Decision</small>"]:::neutral
    n245["The people of the repository<br/><small>Package</small>"]:::neutral
    n246["The standard library<br/><small>Package</small>"]:::neutral
    n247["tsx<br/><small>Package</small>"]:::held
    n248["Grammar of TypeScript<br/><small>Package</small>"]:::held
    n249["TypeScript<br/><small>Package</small>"]:::held
    n250["Order of versions<br/><small>Function</small>"]:::held
    n251["web-tree-sitter<br/><small>Package</small>"]:::held
    n252["Grammar of YAML<br/><small>Package</small>"]:::unknown
  end
  subgraph page["Trame · The page"]
    n253["Bundle of the page<br/><small>Decision</small>"]:::neutral
    n254["How the engine makes a page<br/><small>Technical choice</small>"]:::held
    n255["The page's program<br/><small>Decision</small>"]:::neutral
    n256["The page is the library's<br/><small>Architecture decision</small>"]:::held
  end
  subgraph platform["Trame · Platform"]
    n257["Amendments go in the sources<br/><small>Technical choice</small>"]:::held
    n258["The TypeScript compiler reads the declarations<br/><small>Technical choice</small>"]:::held
    n259["System files, for reading<br/><small>Implementation</small>"]:::unknown
    n260["Trees on disk<br/><small>Implementation</small>"]:::unknown
    n261["System files, for writing<br/><small>Implementation</small>"]:::unknown
    n262["Each origin its source<br/><small>Technical choice</small>"]:::held
    n263["Where the engine's own files are<br/><small>Decision</small>"]:::neutral
    n264["The engine's own files sit beside its code<br/><small>Technical choice</small>"]:::held
    n265["esbuild<br/><small>Implementation</small>"]:::unknown
    n266["esbuild bundles the page's program<br/><small>Technical choice</small>"]:::unknown
    n267["Example process<br/><small>Function</small>"]:::held
    n268["Example project<br/><small>Decision</small>"]:::neutral
    n269["Scenarios write in memory, over the disk<br/><small>Technical choice</small>"]:::held
    n270["Scenarios run in memory<br/><small>Technical choice</small>"]:::held
    n271["Amendments in place<br/><small>Implementation</small>"]:::held
    n272["Lines shown on an exit in test<br/><small>Decision</small>"]:::neutral
    n273["Packages by their local path<br/><small>Implementation</small>"]:::held
    n274["Packages from the local registry<br/><small>Implementation</small>"]:::held
    n275["Where the local registry is<br/><small>Decision</small>"]:::neutral
    n276["Files in memory, over the disk<br/><small>Implementation</small>"]:::held
    n277["Temporary directories in memory<br/><small>Decision</small>"]:::neutral
    n278["Terminal in memory<br/><small>Function</small>"]:::held
    n279["Command line<br/><small>Implementation</small>"]:::held
    n280["SHA-256 hashes<br/><small>Implementation</small>"]:::held
    n281["On a machine, Node.js reads, writes and runs<br/><small>Technical choice</small>"]:::unknown
    n282["Node paths<br/><small>Implementation</small>"]:::held
    n283["NodePlatform<br/><small>Technical choice</small>"]:::held
    n284["Node process<br/><small>Implementation</small>"]:::unknown
    n285["Node programs<br/><small>Implementation</small>"]:::unknown
    n286["Node terminal<br/><small>Implementation</small>"]:::unknown
    n287["No installer in test<br/><small>Implementation</small>"]:::held
    n288["No registry in test<br/><small>Function</small>"]:::held
    n289["npm installs<br/><small>Implementation</small>"]:::unknown
    n290["npm's reports<br/><small>Implementation</small>"]:::unknown
    n291["The sources of the origins are chosen<br/><small>Architecture decision</small>"]:::held
    n292["The sources of each origin<br/><small>Port</small>"]:::neutral
    n293["Packages by their origin<br/><small>Implementation</small>"]:::held
    n294["Each package comes from where its reference says<br/><small>Technical choice</small>"]:::held
    n295["TypeScript compiler<br/><small>Implementation</small>"]:::held
    n296["Results kept in the process<br/><small>Implementation</small>"]:::held
    n297["A run is kept while what it reads is as it was<br/><small>Technical choice</small>"]:::held
    n298["Runs kept in the process<br/><small>Implementation</small>"]:::held
    n299["In the scenarios, runs are kept in the process<br/><small>Technical choice</small>"]:::held
    n300["On a machine, runs are kept on disk<br/><small>Technical choice</small>"]:::unknown
    n301["Runs kept on disk<br/><small>Implementation</small>"]:::unknown
    n302["Stopped clock<br/><small>Function</small>"]:::held
    n303["System clock<br/><small>Implementation</small>"]:::unknown
    n304["Day of the scenarios<br/><small>Decision</small>"]:::neutral
    n305["Time of the scenarios<br/><small>Decision</small>"]:::neutral
    n306["Trame's prelude<br/><small>Implementation</small>"]:::held
    n307["tree-sitter reads the bodies<br/><small>Technical choice</small>"]:::unknown
    n308["tsx loader<br/><small>Implementation</small>"]:::held
    n309["tsx runs TypeScript<br/><small>Technical choice</small>"]:::held
    n310["Runner of TypeScript<br/><small>Decision</small>"]:::neutral
    n311["tree-sitter in WebAssembly<br/><small>Implementation</small>"]:::unknown
  end
  subgraph principles["Trame · Principles"]
    n312["Who acts is declared<br/><small>Architecture decision</small>"]:::held
    n313["An amendment sits beside the value it changes<br/><small>Architecture decision</small>"]:::held
    n314["A change to a node is a claim<br/><small>Architecture decision</small>"]:::held
    n315["Trame runs the commands libraries offer<br/><small>Architecture decision</small>"]:::unknown
    n316["The data a product carries is a dataset<br/><small>Architecture decision</small>"]:::held
    n317["A product is delivered by a node of the graph<br/><small>Architecture decision</small>"]:::held
    n318["The engine: a graph like any product's<br/><small>Architecture decision</small>"]:::held
    n319["The engine is a provider, for Trame too<br/><small>Architecture decision</small>"]:::unknown
    n320["Every choice is a strategy of its domain<br/><small>Architecture decision</small>"]:::held
    n321["A literal in a body is an error<br/><small>Architecture decision</small>"]:::held
    n322["Evidence is sealed<br/><small>Architecture decision</small>"]:::held
    n323["Generations: frozen engines<br/><small>Architecture decision</small>"]:::held
    n324["The graph is written in TypeScript<br/><small>Architecture decision</small>"]:::held
    n325["The graph: the description of a product<br/><small>Architecture decision</small>"]:::held
    n326["The source carries the history<br/><small>Architecture decision</small>"]:::held
    n327["A key is made of its parts<br/><small>Architecture decision</small>"]:::held
    n328["A library is a Trame project, imported by path<br/><small>Architecture decision</small>"]:::held
    n329["A library is imported by its name<br/><small>Architecture decision</small>"]:::held
    n330["Every question of the machine is an add-on<br/><small>Architecture decision</small>"]:::unknown
    n331["Code holds no hidden decision<br/><small>Architecture decision</small>"]:::held
    n332["The prelude and the compiler know no kind of node<br/><small>Architecture decision</small>"]:::held
    n333["A literal in a kind or a view is an error<br/><small>Architecture decision</small>"]:::held
    n334["One output for each reader<br/><small>Architecture decision</small>"]:::held
    n335["The traversal API is the only way to read the graph<br/><small>Architecture decision</small>"]:::held
    n336["A package is used by its name<br/><small>Architecture decision</small>"]:::held
    n337["What a command does is played in memory first<br/><small>Architecture decision</small>"]:::held
    n338["The prelude: the runtime of the language<br/><small>Architecture decision</small>"]:::held
    n339["A run is kept while what it reads is as it was<br/><small>Architecture decision</small>"]:::unknown
    n340["Trame's SDLC runs with std's tooling<br/><small>Architecture decision</small>"]:::unknown
    n341["A version ships through the graph<br/><small>Architecture decision</small>"]:::unknown
    n342["A technology is chosen in one node<br/><small>Architecture decision</small>"]:::unknown
    n343["Trame builds Trame<br/><small>Architecture decision</small>"]:::held
    n344["An undecided value blocks; it does not crash<br/><small>Architecture decision</small>"]:::held
    n345["Without evidence, a status is unknown<br/><small>Architecture decision</small>"]:::held
    n346["Kinds and views: the vocabulary, as reviewed files<br/><small>Architecture decision</small>"]:::held
    n347["The words are in catalogs<br/><small>Architecture decision</small>"]:::held
  end
  subgraph product["Trame · Product"]
    n348["Candidate dates<br/><small>Decision</small>"]:::neutral
    n349["Claim sets<br/><small>Decision</small>"]:::neutral
    n350["A specification that runs<br/><small>Goal</small>"]:::neutral
    n351["A technology is changed in one node<br/><small>Goal</small>"]:::neutral
    n352["Nodes drawn per kind<br/><small>Decision</small>"]:::neutral
    n353["Owners drawn at random<br/><small>Decision</small>"]:::neutral
    n354["Values drawn by the laws<br/><small>Decision</small>"]:::neutral
    n355["Sort problems by severity<br/><small>Requirement</small>"]:::held
    n356["Criteria of the sort by severity<br/><small>Acceptance criteria</small>"]:::held
    n357["A single source of truth<br/><small>Goal</small>"]:::neutral
    n358["Every choice is a strategy of its domain<br/><small>Goal</small>"]:::neutral
    n359["Values drawn by the laws of a structure<br/><small>Decision</small>"]:::neutral
    n360["What is generic is written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Trame · Releases"]
    n361["Generation 1<br/><small>Release</small>"]:::neutral
    n362["Generation 10<br/><small>Release</small>"]:::neutral
    n363["Generation 100<br/><small>Release</small>"]:::neutral
    n364["Generation 101<br/><small>Release</small>"]:::neutral
    n365["Generation 102<br/><small>Release</small>"]:::neutral
    n366["Generation 103<br/><small>Release</small>"]:::neutral
    n367["Generation 104<br/><small>Release</small>"]:::neutral
    n368["Generation 105<br/><small>Release</small>"]:::neutral
    n369["Generation 106<br/><small>Release</small>"]:::neutral
    n370["Generation 107<br/><small>Release</small>"]:::neutral
    n371["Generation 108<br/><small>Release</small>"]:::neutral
    n372["Generation 109<br/><small>Release</small>"]:::neutral
    n373["Generation 11<br/><small>Release</small>"]:::neutral
    n374["Generation 110<br/><small>Release</small>"]:::neutral
    n375["Generation 111<br/><small>Release</small>"]:::neutral
    n376["Generation 112<br/><small>Release</small>"]:::neutral
    n377["Generation 113<br/><small>Release</small>"]:::neutral
    n378["Generation 114<br/><small>Release</small>"]:::neutral
    n379["Generation 115<br/><small>Release</small>"]:::neutral
    n380["Generation 116<br/><small>Release</small>"]:::neutral
    n381["Generation 117<br/><small>Release</small>"]:::neutral
    n382["Generation 118<br/><small>Release</small>"]:::neutral
    n383["Generation 119<br/><small>Release</small>"]:::neutral
    n384["Generation 12<br/><small>Release</small>"]:::neutral
    n385["Generation 120<br/><small>Release</small>"]:::neutral
    n386["Generation 121<br/><small>Release</small>"]:::neutral
    n387["Generation 122<br/><small>Release</small>"]:::neutral
    n388["Generation 123<br/><small>Release</small>"]:::neutral
    n389["Generation 124<br/><small>Release</small>"]:::neutral
    n390["Generation 125<br/><small>Release</small>"]:::neutral
    n391["Generation 126<br/><small>Release</small>"]:::neutral
    n392["Generation 127<br/><small>Release</small>"]:::neutral
    n393["Generation 128<br/><small>Release</small>"]:::neutral
    n394["Generation 129<br/><small>Release</small>"]:::neutral
    n395["Generation 13<br/><small>Release</small>"]:::neutral
    n396["Generation 130<br/><small>Release</small>"]:::neutral
    n397["Generation 131<br/><small>Release</small>"]:::neutral
    n398["Generation 132<br/><small>Release</small>"]:::neutral
    n399["Generation 133<br/><small>Release</small>"]:::neutral
    n400["Generation 134<br/><small>Release</small>"]:::neutral
    n401["Generation 135<br/><small>Release</small>"]:::neutral
    n402["Generation 136<br/><small>Release</small>"]:::neutral
    n403["Generation 137<br/><small>Release</small>"]:::neutral
    n404["Generation 138<br/><small>Release</small>"]:::neutral
    n405["Generation 139<br/><small>Release</small>"]:::neutral
    n406["Generation 14<br/><small>Release</small>"]:::neutral
    n407["Generation 140<br/><small>Release</small>"]:::neutral
    n408["Generation 141<br/><small>Release</small>"]:::neutral
    n409["Generation 142<br/><small>Release</small>"]:::neutral
    n410["Generation 143<br/><small>Release</small>"]:::neutral
    n411["Generation 144<br/><small>Release</small>"]:::neutral
    n412["Generation 145<br/><small>Release</small>"]:::neutral
    n413["Generation 146<br/><small>Release</small>"]:::neutral
    n414["Generation 147<br/><small>Release</small>"]:::neutral
    n415["Generation 148<br/><small>Release</small>"]:::neutral
    n416["Generation 149<br/><small>Release</small>"]:::neutral
    n417["Generation 15<br/><small>Release</small>"]:::neutral
    n418["Generation 150<br/><small>Release</small>"]:::neutral
    n419["Generation 151<br/><small>Release</small>"]:::neutral
    n420["Generation 152<br/><small>Release</small>"]:::neutral
    n421["Generation 153<br/><small>Release</small>"]:::neutral
    n422["Generation 154<br/><small>Release</small>"]:::neutral
    n423["Generation 155<br/><small>Release</small>"]:::neutral
    n424["Generation 16<br/><small>Release</small>"]:::neutral
    n425["Generation 17<br/><small>Release</small>"]:::neutral
    n426["Generation 18<br/><small>Release</small>"]:::neutral
    n427["Generation 19<br/><small>Release</small>"]:::neutral
    n428["Generation 2<br/><small>Release</small>"]:::neutral
    n429["Generation 20<br/><small>Release</small>"]:::neutral
    n430["Generation 21<br/><small>Release</small>"]:::neutral
    n431["Generation 22<br/><small>Release</small>"]:::neutral
    n432["Generation 23<br/><small>Release</small>"]:::neutral
    n433["Generation 24<br/><small>Release</small>"]:::neutral
    n434["Generation 25<br/><small>Release</small>"]:::neutral
    n435["Generation 26<br/><small>Release</small>"]:::neutral
    n436["Generation 27<br/><small>Release</small>"]:::neutral
    n437["Generation 28<br/><small>Release</small>"]:::neutral
    n438["Generation 29<br/><small>Release</small>"]:::neutral
    n439["Generation 3<br/><small>Release</small>"]:::neutral
    n440["Generation 30<br/><small>Release</small>"]:::neutral
    n441["Generation 31<br/><small>Release</small>"]:::neutral
    n442["Generation 32<br/><small>Release</small>"]:::neutral
    n443["Generation 33<br/><small>Release</small>"]:::neutral
    n444["Generation 34<br/><small>Release</small>"]:::neutral
    n445["Generation 35<br/><small>Release</small>"]:::neutral
    n446["Generation 36<br/><small>Release</small>"]:::neutral
    n447["Generation 37<br/><small>Release</small>"]:::neutral
    n448["Generation 38<br/><small>Release</small>"]:::neutral
    n449["Generation 39<br/><small>Release</small>"]:::neutral
    n450["Generation 4<br/><small>Release</small>"]:::neutral
    n451["Generation 40<br/><small>Release</small>"]:::neutral
    n452["Generation 41<br/><small>Release</small>"]:::neutral
    n453["Generation 42<br/><small>Release</small>"]:::neutral
    n454["Generation 43<br/><small>Release</small>"]:::neutral
    n455["Generation 44<br/><small>Release</small>"]:::neutral
    n456["Generation 45<br/><small>Release</small>"]:::neutral
    n457["Generation 46<br/><small>Release</small>"]:::neutral
    n458["Generation 47<br/><small>Release</small>"]:::neutral
    n459["Generation 48<br/><small>Release</small>"]:::neutral
    n460["Generation 49<br/><small>Release</small>"]:::neutral
    n461["Generation 5<br/><small>Release</small>"]:::neutral
    n462["Generation 50<br/><small>Release</small>"]:::neutral
    n463["Generation 51<br/><small>Release</small>"]:::neutral
    n464["Generation 52<br/><small>Release</small>"]:::neutral
    n465["Generation 53<br/><small>Release</small>"]:::neutral
    n466["Generation 54<br/><small>Release</small>"]:::neutral
    n467["Generation 55<br/><small>Release</small>"]:::neutral
    n468["Generation 56<br/><small>Release</small>"]:::neutral
    n469["Generation 57<br/><small>Release</small>"]:::neutral
    n470["Generation 58<br/><small>Release</small>"]:::neutral
    n471["Generation 59<br/><small>Release</small>"]:::neutral
    n472["Generation 6<br/><small>Release</small>"]:::neutral
    n473["Generation 60<br/><small>Release</small>"]:::neutral
    n474["Generation 61<br/><small>Release</small>"]:::neutral
    n475["Generation 62<br/><small>Release</small>"]:::neutral
    n476["Generation 63<br/><small>Release</small>"]:::neutral
    n477["Generation 64<br/><small>Release</small>"]:::neutral
    n478["Generation 65<br/><small>Release</small>"]:::neutral
    n479["Generation 66<br/><small>Release</small>"]:::neutral
    n480["Generation 67<br/><small>Release</small>"]:::neutral
    n481["Generation 68<br/><small>Release</small>"]:::neutral
    n482["Generation 69<br/><small>Release</small>"]:::neutral
    n483["Generation 7<br/><small>Release</small>"]:::neutral
    n484["Generation 70<br/><small>Release</small>"]:::neutral
    n485["Generation 71<br/><small>Release</small>"]:::neutral
    n486["Generation 72<br/><small>Release</small>"]:::neutral
    n487["Generation 73<br/><small>Release</small>"]:::neutral
    n488["Generation 74<br/><small>Release</small>"]:::neutral
    n489["Generation 75<br/><small>Release</small>"]:::neutral
    n490["Generation 76<br/><small>Release</small>"]:::neutral
    n491["Generation 77<br/><small>Release</small>"]:::neutral
    n492["Generation 78<br/><small>Release</small>"]:::neutral
    n493["Generation 79<br/><small>Release</small>"]:::neutral
    n494["Generation 8<br/><small>Release</small>"]:::neutral
    n495["Generation 80<br/><small>Release</small>"]:::neutral
    n496["Generation 81<br/><small>Release</small>"]:::neutral
    n497["Generation 82<br/><small>Release</small>"]:::neutral
    n498["Generation 83<br/><small>Release</small>"]:::neutral
    n499["Generation 84<br/><small>Release</small>"]:::neutral
    n500["Generation 85<br/><small>Release</small>"]:::neutral
    n501["Generation 86<br/><small>Release</small>"]:::neutral
    n502["Generation 87<br/><small>Release</small>"]:::neutral
    n503["Generation 88<br/><small>Release</small>"]:::neutral
    n504["Generation 89<br/><small>Release</small>"]:::neutral
    n505["Generation 9<br/><small>Release</small>"]:::neutral
    n506["Generation 90<br/><small>Release</small>"]:::neutral
    n507["Generation 91<br/><small>Release</small>"]:::neutral
    n508["Generation 92<br/><small>Release</small>"]:::neutral
    n509["Generation 93<br/><small>Release</small>"]:::neutral
    n510["Generation 94<br/><small>Release</small>"]:::neutral
    n511["Generation 95<br/><small>Release</small>"]:::neutral
    n512["Generation 96<br/><small>Release</small>"]:::neutral
    n513["Generation 97<br/><small>Release</small>"]:::neutral
    n514["Generation 98<br/><small>Release</small>"]:::neutral
    n515["Generation 99<br/><small>Release</small>"]:::neutral
  end
  subgraph rendering["Trame · Rendering"]
    n516["The formats of a command's documents<br/><small>Technical choice</small>"]:::held
    n517["Documents in Markdown<br/><small>Technical choice</small>"]:::held
    n518["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n519["Kinds and views say what; renderers say how<br/><small>Architecture decision</small>"]:::held
    n520["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n521["The page in HTML<br/><small>Technical choice</small>"]:::held
    n522["Trame's documents, rendered by the library of documents<br/><small>Architecture decision</small>"]:::held
    n523["Figures in the terminal, as text<br/><small>Technical choice</small>"]:::held
    n524["The terminal in plain text<br/><small>Technical choice</small>"]:::held
  end
  subgraph scenarios["Trame · Scenarios"]
    n525["Add-ons, in the order chosen<br/><small>Scenario</small>"]:::held
    n526["What an audience asks is written before the body<br/><small>Scenario</small>"]:::held
    n527["An entry point for callers to identify, in the example<br/><small>Decision</small>"]:::neutral
    n528["A body amended runs amended<br/><small>Scenario</small>"]:::held
    n529["A day an amendment of a body is in force<br/><small>Decision</small>"]:::neutral
    n530["Each branch classed by what decides it<br/><small>Scenario</small>"]:::held
    n531["Branches to class<br/><small>Decision</small>"]:::neutral
    n532["The described engine compiles the example<br/><small>Scenario</small>"]:::held
    n533["The documents write in the decided language<br/><small>Scenario</small>"]:::held
    n534["How the documents write what they show, checked<br/><small>Decision</small>"]:::neutral
    n535["EngineReckons<br/><small>Scenario</small>"]:::held
    n536["Shape of the example<br/><small>Decision</small>"]:::neutral
    n537["C7: the example plays signing in and being admitted (SignedInDrivers), and the rules that guard a reservation (GuardedByRules)<br/><small>Amendment</small>"]:::neutral
    n538["Expected differences on the example<br/><small>Decision</small>"]:::neutral
    n539["The names the sample add-ons give, and the order a choice gives them in: the second first.<br/><small>Decision</small>"]:::neutral
    n540["The first sample add-on<br/><small>Function</small>"]:::held
    n541["The graph as before<br/><small>Scenario</small>"]:::held
    n542["An entry point guarded by rules, in the example<br/><small>Decision</small>"]:::neutral
    n543["The rules that guard an entry point are built with it<br/><small>Scenario</small>"]:::held
    n544["What the scenario of the judgment answers<br/><small>Decision</small>"]:::neutral
    n545["A project judges harder, never softer<br/><small>Scenario</small>"]:::held
    n546["The laws of the kinds hold<br/><small>Scenario</small>"]:::held
    n547["What the engine's reckoning is checked with<br/><small>Decision</small>"]:::neutral
    n548["A sample extension point<br/><small>Port</small>"]:::neutral
    n549["The sample add-ons, second first<br/><small>Technical choice</small>"]:::held
    n550["The second sample add-on<br/><small>Function</small>"]:::held
  end
  subgraph sdlc["Trame · SDLC"]
    n551["Advance<br/><small>Entry point</small>"]:::held
    n552["A generation advanced in one command<br/><small>Scenario</small>"]:::held
    n553["Who advances, and what changes<br/><small>Decision</small>"]:::neutral
    n554["Set the repository's settings<br/><small>Entry point</small>"]:::held
    n555["The decisions of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n556["The rules of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n557["GitHub merges once it holds, asked in a session<br/><small>Technical choice</small>"]:::unknown
    n558["GitHub merges once it holds, asked by its command line<br/><small>Technical choice</small>"]:::unknown
    n559["The candidate is checked by programs<br/><small>Obligation</small>"]:::neutral
    n560["The candidate plays the laws<br/><small>Check</small>"]:::unknown
    n561["The candidate runs on the machine<br/><small>Check</small>"]:::unknown
    n562["The commands Trame takes from std<br/><small>Technical choice</small>"]:::held
    n563["The commands Trame takes from libs/commands<br/><small>Technical choice</small>"]:::unknown
    n564["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n565["The candidate engine<br/><small>Artefact</small>"]:::unknown
    n566["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n567["The engine is verified<br/><small>Obligation</small>"]:::neutral
    n568["How a generation is made<br/><small>Policy</small>"]:::neutral
    n569["The graph page<br/><small>Artefact</small>"]:::unknown
    n570["How the graph page is opened<br/><small>Decision</small>"]:::neutral
    n571["The graph page opens<br/><small>Check</small>"]:::unknown
    n572["What the scenario of the graph page shows<br/><small>Decision</small>"]:::neutral
    n573["What the graph page is asked<br/><small>Function</small>"]:::held
    n574["How a generation advances<br/><small>Decision</small>"]:::neutral
    n575["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n576["The language serves what it says<br/><small>Obligation</small>"]:::neutral
    n577["The machine has what Trame needs<br/><small>Check</small>"]:::unknown
    n578["How the repository merges into main<br/><small>Decision</small>"]:::neutral
    n579["D2, decided on 4 and 5 December: the repository's site is published on GitHub Pages by its workflow (SiteWorkflow)<br/><small>Amendment</small>"]:::neutral
    n580["C7: libs/access is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n581["Trame's maintainers<br/><small>Role</small>"]:::neutral
    n582["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n583["How a change merges<br/><small>Policy</small>"]:::neutral
    n584["The next generation<br/><small>Shipment</small>"]:::unknown
    n585["One site, made from the graphs<br/><small>Architecture decision</small>"]:::unknown
    n586["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
    n587["Open the graph page<br/><small>Entry point</small>"]:::held
    n588["Trame's settings, as std's commands read them<br/><small>Scenario</small>"]:::held
    n589["The machines Trame runs on<br/><small>Decision</small>"]:::neutral
    n590["What the machine runs, for Trame<br/><small>Function</small>"]:::unknown
    n591["How a version is carried across Trame's repository<br/><small>Function</small>"]:::held
    n592["How Trame's pull requests are opened<br/><small>Function</small>"]:::held
    n593["Trame's settings in the scenarios<br/><small>Technical choice</small>"]:::held
    n594["How Trame's site is made<br/><small>Function</small>"]:::held
    n595["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n596["trame plan runs in the engine<br/><small>Check</small>"]:::unknown
    n597["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n598["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n599["Read the repository's settings<br/><small>Entry point</small>"]:::held
    n600["The repository's projects<br/><small>Decision</small>"]:::neutral
    n601["C7: libs/access is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n602["The repository is read from GitHub<br/><small>Check</small>"]:::unknown
    n603["The repository left by hand, in the scenario<br/><small>Decision</small>"]:::neutral
    n604["The repository as decided<br/><small>Shipment</small>"]:::unknown
    n605["The repository's work on a machine<br/><small>Technical choice</small>"]:::unknown
    n606["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n607["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n608["The SDLC on the machine<br/><small>Technical choice</small>"]:::unknown
    n609["What the programs of Trame's SDLC say<br/><small>Message catalog</small>"]:::neutral
    n610["How the repository is set<br/><small>Policy</small>"]:::neutral
    n611["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
    n612["The repository's site<br/><small>Artefact</small>"]:::unknown
    n613["The way of the site<br/><small>Policy</small>"]:::neutral
    n614["The site Trame takes from std<br/><small>Technical choice</small>"]:::held
    n615["When the site is made on GitHub<br/><small>Decision</small>"]:::neutral
    n616["C7: libs/access is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n617["The site on GitHub Pages<br/><small>Shipment</small>"]:::unknown
    n618["What the repository's site holds<br/><small>Decision</small>"]:::neutral
    n619["The site's workflow<br/><small>Artefact</small>"]:::unknown
    n620["The engine<br/><small>Artefact</small>"]:::unknown
    n621["Trame's repository<br/><small>Decision</small>"]:::neutral
    n622["Trame's SDLC<br/><small>Component</small>"]:::neutral
    n623["What the machine must also have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph shipping["Trame · Shipping"]
    n624["The fingerprint of a program<br/><small>Decision</small>"]:::neutral
    n625["Who a program is given<br/><small>Function</small>"]:::held
    n626["Evidence of the SDLC<br/><small>Function</small>"]:::held
    n627["Evidence sealed by attribution<br/><small>Technical choice</small>"]:::held
    n628["The plan of a run elsewhere<br/><small>Function</small>"]:::held
    n629["Ship only what holds<br/><small>Requirement</small>"]:::held
    n630["Criteria of shipping only what holds<br/><small>Acceptance criteria</small>"]:::held
    n631["Where the SDLC's evidence is kept<br/><small>Decision</small>"]:::neutral
  end
  subgraph standards["Trame · Standards"]
    n632["tree-sitter API<br/><small>Standard</small>"]:::neutral
    n633["TypeScript compiler API<br/><small>Standard</small>"]:::neutral
  end
  subgraph syntax["Trame · Syntax"]
    n634["What the engine's analyses answer<br/><small>Decision</small>"]:::neutral
    n635["What a check answered by a query reads<br/><small>Decision</small>"]:::neutral
    n636["Checks of a body<br/><small>Function</small>"]:::held
    n637["Captures<br/><small>Standard</small>"]:::neutral
    n638["Categories of literals<br/><small>Decision</small>"]:::neutral
    n639["How a literal is shown<br/><small>Decision</small>"]:::neutral
    n640["Roles of a literal<br/><small>Message catalog</small>"]:::neutral
    n641["tree-sitter says what it keeps aside<br/><small>Architecture decision</small>"]:::held
    n642["Every language is read alike, with tree-sitter<br/><small>Architecture decision</small>"]:::held
    n643["std's languages, read by the engine<br/><small>Technical choice</small>"]:::held
    n644["Syntax reader<br/><small>Function</small>"]:::held
  end
  subgraph terraform["Trame · Terraform"]
    n645["Attribute<br/><small>Syntax element</small>"]:::held
    n646["Comment<br/><small>Syntax element</small>"]:::held
    n647["Text<br/><small>Syntax element</small>"]:::held
    n648["HCL<br/><small>Standard</small>"]:::neutral
    n649["Value<br/><small>Syntax element</small>"]:::held
    n650["Module call<br/><small>Syntax element</small>"]:::held
    n651["Terraform<br/><small>Language</small>"]:::held
    n652["Checks of a Terraform module<br/><small>Function</small>"]:::held
    n653["What Terraform's resources may do<br/><small>Decision</small>"]:::neutral
    n654["Terraform modules<br/><small>Standard</small>"]:::neutral
    n655["Terraform's types<br/><small>Standard</small>"]:::neutral
    n656["Terraform writer<br/><small>Function</small>"]:::held
  end
  subgraph typescript["Trame · TypeScript"]
    n657["Names of a program<br/><small>Decision</small>"]:::neutral
    n658["TypeScript writer<br/><small>Function</small>"]:::held
  end
  n30 -->|Deployed in| n13
  n30 -->|Deployed in| n29
  n30 -->|Depends on| n5
  n33 -->|Serves| n358
  n33 -->|Depends on| n41
  n33 -->|Depends on| n35
  n33 -->|Depends on| n37
  n36 -->|Serves| n358
  n36 -->|Applied by| n37
  n36 -->|Applied by| n33
  n36 -->|Applied by| n40
  n36 -->|Applied by| n38
  n38 -->|Chooses| n40
  n38 -->|In| n13
  n38 -->|In| n29
  n39 -->|Serves| n358
  n39 -->|Applied by| n34
  n39 -->|Applied by| n41
  n39 -->|Applied by| n35
  n39 -->|Applied by| n33
  n40 -->|Serves| n350
  n40 -->|Implements| n4
  n42 -->|Serves| n350
  n42 -->|Applied by| n43
  n43 -->|In| n1
  n43 -->|Serves| n351
  n44 -->|Verifies| n108
  n44 -->|Verifies| n99
  n44 -->|In| n29
  n44 -->|Depends on| n108
  n44 -->|Depends on| n32
  n44 -->|Depends on| n20
  n44 -->|Depends on| n18
  n44 -->|Depends on| n125
  n44 -->|Depends on| n631
  n44 -->|Depends on| n45
  n44 -->|Depends on| n129
  n44 -->|Depends on| n229
  n46 -->|Verifies| n89
  n46 -->|Verifies| n159
  n46 -->|In| n29
  n46 -->|Depends on| n89
  n46 -->|Depends on| n21
  n46 -->|Depends on| n32
  n46 -->|Depends on| n28
  n46 -->|Depends on| n20
  n46 -->|Depends on| n18
  n46 -->|Depends on| n125
  n46 -->|Depends on| n6
  n46 -->|Depends on| n8
  n46 -->|Depends on| n129
  n46 -->|Depends on| n218
  n46 -->|Depends on| n47
  n46 -->|Depends on| n229
  n50 -->|Verifies| n644
  n50 -->|Verifies| n636
  n50 -->|Verifies| n311
  n50 -->|In| n29
  n50 -->|Depends on| n644
  n50 -->|Depends on| n636
  n50 -->|Depends on| n51
  n50 -->|Depends on| n222
  n50 -->|Depends on| n229
  n52 -->|Verifies| n279
  n52 -->|Verifies| n278
  n52 -->|In| n29
  n52 -->|Depends on| n5
  n52 -->|Depends on| n28
  n52 -->|Depends on| n129
  n52 -->|Depends on| n87
  n52 -->|Depends on| n228
  n52 -->|Depends on| n229
  n53 -->|Verifies| n92
  n53 -->|Verifies| n93
  n53 -->|Verifies| n153
  n53 -->|Verifies| n658
  n53 -->|Verifies| n656
  n53 -->|Verifies| n190
  n53 -->|Verifies| n302
  n53 -->|In| n29
  n53 -->|Depends on| n92
  n53 -->|Depends on| n32
  n53 -->|Depends on| n28
  n53 -->|Depends on| n129
  n53 -->|Depends on| n125
  n53 -->|Depends on| n49
  n53 -->|Depends on| n122
  n53 -->|Depends on| n219
  n53 -->|Depends on| n229
  n54 -->|Verifies| n113
  n54 -->|In| n29
  n54 -->|Depends on| n113
  n54 -->|Depends on| n21
  n54 -->|Depends on| n32
  n54 -->|Depends on| n129
  n54 -->|Depends on| n49
  n54 -->|Depends on| n80
  n54 -->|Depends on| n229
  n55 -->|Verifies| n107
  n55 -->|In| n29
  n55 -->|Depends on| n107
  n55 -->|Depends on| n32
  n55 -->|Depends on| n28
  n55 -->|Depends on| n20
  n55 -->|Depends on| n18
  n55 -->|Depends on| n125
  n55 -->|Depends on| n129
  n55 -->|Depends on| n219
  n55 -->|Depends on| n229
  n56 -->|Verifies| n97
  n56 -->|Verifies| n174
  n56 -->|Verifies| n298
  n56 -->|Verifies| n136
  n56 -->|Verifies| n137
  n56 -->|Verifies| n141
  n56 -->|Verifies| n148
  n56 -->|Verifies| n143
  n56 -->|Verifies| n145
  n56 -->|Verifies| n146
  n56 -->|Verifies| n147
  n56 -->|Verifies| n144
  n56 -->|Verifies| n142
  n56 -->|In| n29
  n56 -->|Depends on| n97
  n56 -->|Depends on| n21
  n56 -->|Depends on| n28
  n56 -->|Depends on| n138
  n56 -->|Depends on| n129
  n56 -->|Depends on| n219
  n56 -->|Depends on| n229
  n57 -->|Verifies| n104
  n57 -->|Verifies| n171
  n57 -->|Verifies| n157
  n57 -->|Verifies| n181
  n57 -->|In| n29
  n57 -->|Depends on| n104
  n57 -->|Depends on| n129
  n57 -->|Depends on| n125
  n57 -->|Depends on| n229
  n58 -->|Verifies| n98
  n58 -->|Verifies| n626
  n58 -->|In| n29
  n58 -->|Depends on| n98
  n58 -->|Depends on| n626
  n58 -->|Depends on| n8
  n58 -->|Depends on| n20
  n58 -->|Depends on| n18
  n58 -->|Depends on| n125
  n58 -->|Depends on| n3
  n58 -->|Depends on| n45
  n58 -->|Depends on| n75
  n58 -->|Depends on| n229
  n59 -->|Verifies| n108
  n59 -->|Verifies| n99
  n59 -->|In| n29
  n59 -->|Depends on| n108
  n59 -->|Depends on| n32
  n59 -->|Depends on| n20
  n59 -->|Depends on| n18
  n59 -->|Depends on| n125
  n59 -->|Depends on| n631
  n59 -->|Depends on| n75
  n59 -->|Depends on| n129
  n59 -->|Depends on| n229
  n60 -->|Verifies| n100
  n60 -->|In| n29
  n60 -->|Depends on| n100
  n60 -->|Depends on| n79
  n60 -->|Depends on| n229
  n61 -->|Verifies| n101
  n61 -->|In| n29
  n61 -->|Depends on| n101
  n61 -->|Depends on| n32
  n61 -->|Depends on| n129
  n61 -->|Depends on| n229
  n62 -->|Verifies| n155
  n62 -->|Verifies| n173
  n62 -->|In| n29
  n62 -->|Depends on| n155
  n62 -->|Depends on| n21
  n62 -->|Depends on| n20
  n62 -->|Depends on| n3
  n62 -->|Depends on| n81
  n62 -->|Depends on| n75
  n62 -->|Depends on| n626
  n62 -->|Depends on| n8
  n62 -->|Depends on| n229
  n63 -->|Verifies| n116
  n63 -->|In| n29
  n63 -->|Depends on| n116
  n63 -->|Depends on| n155
  n63 -->|Depends on| n180
  n63 -->|Depends on| n20
  n63 -->|Depends on| n28
  n63 -->|Depends on| n129
  n63 -->|Depends on| n219
  n63 -->|Depends on| n229
  n64 -->|Verifies| n95
  n64 -->|Verifies| n105
  n64 -->|Verifies| n102
  n64 -->|In| n29
  n64 -->|Depends on| n95
  n64 -->|Depends on| n102
  n64 -->|Depends on| n21
  n64 -->|Depends on| n28
  n64 -->|Depends on| n129
  n64 -->|Depends on| n75
  n64 -->|Depends on| n229
  n65 -->|Verifies| n111
  n65 -->|Verifies| n188
  n65 -->|Verifies| n274
  n65 -->|In| n29
  n65 -->|Depends on| n111
  n65 -->|Depends on| n21
  n65 -->|Depends on| n32
  n65 -->|Depends on| n28
  n65 -->|Depends on| n20
  n65 -->|Depends on| n18
  n65 -->|Depends on| n125
  n65 -->|Depends on| n81
  n65 -->|Depends on| n75
  n65 -->|Depends on| n129
  n65 -->|Depends on| n229
  n65 -->|Depends on| n631
  n66 -->|Verifies| n118
  n66 -->|Verifies| n293
  n66 -->|Verifies| n273
  n66 -->|Verifies| n287
  n66 -->|In| n29
  n66 -->|Depends on| n118
  n66 -->|Depends on| n21
  n66 -->|Depends on| n32
  n66 -->|Depends on| n6
  n66 -->|Depends on| n20
  n66 -->|Depends on| n18
  n66 -->|Depends on| n125
  n66 -->|Depends on| n81
  n66 -->|Depends on| n75
  n66 -->|Depends on| n129
  n66 -->|Depends on| n229
  n66 -->|Depends on| n124
  n67 -->|Verifies| n94
  n67 -->|Verifies| n288
  n67 -->|In| n29
  n67 -->|Depends on| n94
  n67 -->|Depends on| n21
  n67 -->|Depends on| n32
  n67 -->|Depends on| n28
  n67 -->|Depends on| n81
  n67 -->|Depends on| n129
  n67 -->|Depends on| n229
  n67 -->|Depends on| n244
  n68 -->|Verifies| n117
  n68 -->|Verifies| n293
  n68 -->|Verifies| n273
  n68 -->|In| n29
  n68 -->|Depends on| n117
  n68 -->|Depends on| n21
  n68 -->|Depends on| n32
  n68 -->|Depends on| n20
  n68 -->|Depends on| n18
  n68 -->|Depends on| n125
  n68 -->|Depends on| n81
  n68 -->|Depends on| n129
  n68 -->|Depends on| n229
  n69 -->|Verifies| n106
  n69 -->|In| n29
  n69 -->|Depends on| n106
  n69 -->|Depends on| n104
  n69 -->|Depends on| n129
  n69 -->|Depends on| n229
  n70 -->|Verifies| n96
  n70 -->|Verifies| n135
  n70 -->|In| n29
  n70 -->|Depends on| n96
  n70 -->|Depends on| n21
  n70 -->|Depends on| n32
  n70 -->|Depends on| n81
  n70 -->|Depends on| n75
  n70 -->|Depends on| n129
  n70 -->|Depends on| n229
  n72 -->|Verifies| n625
  n72 -->|In| n29
  n72 -->|Depends on| n625
  n72 -->|Depends on| n71
  n72 -->|Depends on| n129
  n72 -->|Depends on| n229
  n73 -->|Verifies| n95
  n73 -->|Verifies| n105
  n73 -->|Verifies| n102
  n73 -->|Verifies| n112
  n73 -->|In| n29
  n73 -->|Depends on| n95
  n73 -->|Depends on| n102
  n73 -->|Depends on| n105
  n73 -->|Depends on| n104
  n73 -->|Depends on| n21
  n73 -->|Depends on| n28
  n73 -->|Depends on| n129
  n73 -->|Depends on| n75
  n73 -->|Depends on| n219
  n73 -->|Depends on| n229
  n74 -->|Verifies| n103
  n74 -->|Verifies| n88
  n74 -->|Verifies| n115
  n74 -->|In| n29
  n74 -->|Depends on| n103
  n74 -->|Depends on| n21
  n74 -->|Depends on| n32
  n74 -->|Depends on| n20
  n74 -->|Depends on| n18
  n74 -->|Depends on| n127
  n74 -->|Depends on| n75
  n74 -->|Depends on| n129
  n74 -->|Depends on| n229
  n74 -->|Depends on| n132
  n74 -->|Depends on| n125
  n76 -->|Verifies| n103
  n76 -->|Verifies| n109
  n76 -->|Verifies| n115
  n76 -->|In| n29
  n76 -->|Depends on| n103
  n76 -->|Depends on| n21
  n76 -->|Depends on| n32
  n76 -->|Depends on| n20
  n76 -->|Depends on| n18
  n76 -->|Depends on| n125
  n76 -->|Depends on| n81
  n76 -->|Depends on| n75
  n76 -->|Depends on| n127
  n76 -->|Depends on| n186
  n76 -->|Depends on| n129
  n76 -->|Depends on| n229
  n76 -->|Depends on| n124
  n76 -->|Depends on| n132
  n77 -->|Verifies| n107
  n77 -->|Verifies| n168
  n77 -->|In| n29
  n77 -->|Depends on| n107
  n77 -->|Depends on| n8
  n77 -->|Depends on| n6
  n77 -->|Depends on| n28
  n77 -->|Depends on| n20
  n77 -->|Depends on| n18
  n77 -->|Depends on| n125
  n77 -->|Depends on| n129
  n77 -->|Depends on| n175
  n77 -->|Depends on| n48
  n77 -->|Depends on| n227
  n77 -->|Depends on| n229
  n78 -->|Verifies| n110
  n78 -->|Verifies| n274
  n78 -->|In| n29
  n78 -->|Depends on| n110
  n78 -->|Depends on| n21
  n78 -->|Depends on| n32
  n78 -->|Depends on| n129
  n78 -->|Depends on| n229
  n78 -->|Depends on| n124
  n78 -->|Depends on| n75
  n82 -->|Verifies| n114
  n82 -->|Verifies| n108
  n82 -->|Verifies| n99
  n82 -->|Verifies| n626
  n82 -->|Verifies| n176
  n82 -->|Verifies| n628
  n82 -->|Verifies| n280
  n82 -->|Verifies| n159
  n82 -->|In| n29
  n82 -->|Depends on| n114
  n82 -->|Depends on| n108
  n82 -->|Depends on| n21
  n82 -->|Depends on| n32
  n82 -->|Depends on| n28
  n82 -->|Depends on| n20
  n82 -->|Depends on| n18
  n82 -->|Depends on| n7
  n82 -->|Depends on| n8
  n82 -->|Depends on| n155
  n82 -->|Depends on| n3
  n82 -->|Depends on| n220
  n82 -->|Depends on| n125
  n82 -->|Depends on| n631
  n82 -->|Depends on| n81
  n82 -->|Depends on| n75
  n82 -->|Depends on| n129
  n82 -->|Depends on| n229
  n83 -->|Verifies| n114
  n83 -->|Verifies| n176
  n83 -->|In| n29
  n83 -->|Depends on| n114
  n83 -->|Depends on| n21
  n83 -->|Depends on| n28
  n83 -->|Depends on| n20
  n83 -->|Depends on| n18
  n83 -->|Depends on| n7
  n83 -->|Depends on| n8
  n83 -->|Depends on| n155
  n83 -->|Depends on| n3
  n83 -->|Depends on| n176
  n83 -->|Depends on| n219
  n83 -->|Depends on| n125
  n83 -->|Depends on| n631
  n83 -->|Depends on| n81
  n83 -->|Depends on| n75
  n83 -->|Depends on| n129
  n83 -->|Depends on| n229
  n84 -->|Verifies| n652
  n84 -->|In| n29
  n84 -->|Depends on| n644
  n84 -->|Depends on| n651
  n84 -->|Depends on| n652
  n84 -->|Depends on| n85
  n84 -->|Depends on| n229
  n86 -->|Verifies| n90
  n86 -->|Verifies| n91
  n86 -->|Verifies| n271
  n86 -->|In| n29
  n86 -->|Depends on| n90
  n86 -->|Depends on| n32
  n86 -->|Depends on| n20
  n86 -->|Depends on| n18
  n86 -->|Depends on| n129
  n86 -->|Depends on| n48
  n86 -->|Depends on| n229
  n88 -->|Serves| n350
  n88 -->|Depends on| n182
  n88 -->|Depends on| n219
  n89 -->|Serves| n350
  n89 -->|Part of| n30
  n89 -->|Depends on| n104
  n89 -->|Depends on| n159
  n89 -->|Depends on| n129
  n89 -->|Depends on| n125
  n89 -->|Depends on| n185
  n89 -->|Depends on| n183
  n89 -->|Depends on| n268
  n89 -->|Depends on| n304
  n89 -->|Depends on| n130
  n89 -->|Depends on| n22
  n89 -->|Depends on| n7
  n89 -->|Depends on| n6
  n89 -->|Depends on| n8
  n89 -->|Depends on| n18
  n89 -->|Depends on| n9
  n89 -->|Depends on| n160
  n89 -->|Depends on| n27
  n89 -->|Depends on| n219
  n89 -->|Depends on| n218
  n89 -->|Depends on| n186
  n89 -->|Depends on| n187
  n89 -->|Depends on| n189
  n89 -->|Depends on| n188
  n89 -->|Depends on| n3
  n89 -->|Depends on| n173
  n89 -->|Depends on| n124
  n90 -->|Serves| n357
  n90 -->|Part of| n30
  n90 -->|Depends on| n104
  n90 -->|Depends on| n91
  n90 -->|Depends on| n0
  n90 -->|Depends on| n27
  n90 -->|Depends on| n219
  n91 -->|Serves| n357
  n91 -->|Depends on| n104
  n91 -->|Depends on| n169
  n91 -->|Depends on| n19
  n91 -->|Depends on| n175
  n91 -->|Depends on| n173
  n91 -->|Depends on| n125
  n91 -->|Depends on| n18
  n91 -->|Depends on| n219
  n91 -->|Depends on| n119
  n92 -->|Serves| n350
  n92 -->|Part of| n30
  n92 -->|Depends on| n104
  n92 -->|Depends on| n93
  n92 -->|Depends on| n8
  n92 -->|Depends on| n18
  n92 -->|Depends on| n27
  n92 -->|Depends on| n219
  n93 -->|Serves| n350
  n93 -->|Depends on| n104
  n93 -->|Depends on| n153
  n93 -->|Depends on| n219
  n94 -->|Serves| n357
  n94 -->|Part of| n30
  n94 -->|Depends on| n104
  n94 -->|Depends on| n17
  n94 -->|Depends on| n244
  n94 -->|Depends on| n125
  n94 -->|Depends on| n6
  n94 -->|Depends on| n8
  n94 -->|Depends on| n18
  n94 -->|Depends on| n250
  n94 -->|Depends on| n27
  n94 -->|Depends on| n219
  n95 -->|Serves| n350
  n95 -->|Part of| n30
  n95 -->|Depends on| n129
  n95 -->|Depends on| n104
  n95 -->|Depends on| n112
  n95 -->|Depends on| n155
  n95 -->|Depends on| n180
  n95 -->|Depends on| n93
  n95 -->|Depends on| n105
  n95 -->|Depends on| n8
  n95 -->|Depends on| n18
  n95 -->|Depends on| n20
  n95 -->|Depends on| n27
  n95 -->|Depends on| n219
  n95 -->|Depends on| n91
  n95 -->|Depends on| n0
  n95 -->|Depends on| n106
  n95 -->|Depends on| n99
  n95 -->|Depends on| n98
  n95 -->|Depends on| n626
  n96 -->|Serves| n350
  n96 -->|Part of| n30
  n96 -->|Depends on| n104
  n96 -->|Depends on| n153
  n96 -->|Depends on| n93
  n96 -->|Depends on| n2
  n96 -->|Depends on| n135
  n96 -->|Depends on| n253
  n96 -->|Depends on| n134
  n96 -->|Depends on| n6
  n96 -->|Depends on| n8
  n96 -->|Depends on| n18
  n96 -->|Depends on| n27
  n96 -->|Depends on| n219
  n97 -->|Serves| n350
  n97 -->|Part of| n30
  n97 -->|Depends on| n104
  n97 -->|Depends on| n139
  n97 -->|Depends on| n27
  n97 -->|Depends on| n219
  n97 -->|Depends on| n88
  n98 -->|Serves| n629
  n98 -->|Depends on| n626
  n98 -->|Depends on| n6
  n98 -->|Depends on| n18
  n98 -->|Depends on| n219
  n99 -->|Serves| n629
  n99 -->|Depends on| n129
  n99 -->|Depends on| n626
  n99 -->|Depends on| n219
  n100 -->|Serves| n350
  n100 -->|Depends on| n31
  n101 -->|Serves| n350
  n101 -->|Part of| n30
  n101 -->|Depends on| n104
  n101 -->|Depends on| n100
  n101 -->|Depends on| n6
  n101 -->|Depends on| n8
  n101 -->|Depends on| n18
  n101 -->|Depends on| n27
  n101 -->|Depends on| n129
  n101 -->|Depends on| n219
  n102 -->|Serves| n350
  n102 -->|Part of| n30
  n102 -->|Depends on| n104
  n102 -->|Depends on| n105
  n102 -->|Depends on| n180
  n102 -->|Depends on| n27
  n102 -->|Depends on| n219
  n103 -->|Serves| n357
  n103 -->|Part of| n30
  n103 -->|Depends on| n104
  n103 -->|Depends on| n125
  n103 -->|Depends on| n173
  n103 -->|Depends on| n19
  n103 -->|Depends on| n127
  n103 -->|Depends on| n186
  n103 -->|Depends on| n6
  n103 -->|Depends on| n8
  n103 -->|Depends on| n18
  n103 -->|Depends on| n27
  n103 -->|Depends on| n219
  n103 -->|Depends on| n20
  n103 -->|Depends on| n129
  n103 -->|Depends on| n109
  n103 -->|Depends on| n124
  n103 -->|Depends on| n88
  n103 -->|Depends on| n105
  n103 -->|Depends on| n115
  n103 -->|Depends on| n159
  n104 -->|Serves| n350
  n104 -->|Depends on| n129
  n104 -->|Depends on| n155
  n104 -->|Depends on| n154
  n104 -->|Depends on| n166
  n104 -->|Depends on| n180
  n104 -->|Depends on| n168
  n104 -->|Depends on| n27
  n104 -->|Depends on| n20
  n104 -->|Depends on| n3
  n104 -->|Depends on| n355
  n104 -->|Depends on| n219
  n104 -->|Depends on| n125
  n104 -->|Depends on| n175
  n104 -->|Depends on| n105
  n104 -->|Depends on| n123
  n104 -->|Depends on| n169
  n104 -->|Depends on| n18
  n104 -->|Depends on| n6
  n104 -->|Depends on| n644
  n104 -->|Depends on| n171
  n104 -->|Depends on| n157
  n104 -->|Depends on| n181
  n104 -->|Depends on| n173
  n105 -->|Serves| n350
  n105 -->|Depends on| n182
  n105 -->|Depends on| n219
  n106 -->|Serves| n350
  n106 -->|Depends on| n255
  n106 -->|Depends on| n93
  n106 -->|Depends on| n153
  n106 -->|Depends on| n2
  n106 -->|Depends on| n135
  n106 -->|Depends on| n253
  n106 -->|Depends on| n18
  n106 -->|Depends on| n219
  n107 -->|Serves| n357
  n107 -->|Part of| n30
  n107 -->|Depends on| n104
  n107 -->|Depends on| n168
  n107 -->|Depends on| n8
  n107 -->|Depends on| n27
  n107 -->|Depends on| n219
  n108 -->|Serves| n629
  n108 -->|Part of| n30
  n108 -->|Depends on| n129
  n108 -->|Depends on| n104
  n108 -->|Depends on| n99
  n108 -->|Depends on| n626
  n108 -->|Depends on| n8
  n108 -->|Depends on| n18
  n108 -->|Depends on| n27
  n108 -->|Depends on| n219
  n109 -->|Serves| n357
  n110 -->|Serves| n357
  n110 -->|Part of| n30
  n110 -->|Depends on| n104
  n110 -->|Depends on| n125
  n110 -->|Depends on| n173
  n110 -->|Depends on| n124
  n110 -->|Depends on| n6
  n110 -->|Depends on| n7
  n110 -->|Depends on| n18
  n110 -->|Depends on| n27
  n110 -->|Depends on| n219
  n111 -->|Serves| n357
  n111 -->|Part of| n30
  n111 -->|Depends on| n104
  n111 -->|Depends on| n125
  n111 -->|Depends on| n173
  n111 -->|Depends on| n169
  n111 -->|Depends on| n216
  n111 -->|Depends on| n215
  n111 -->|Depends on| n189
  n111 -->|Depends on| n188
  n111 -->|Depends on| n6
  n111 -->|Depends on| n8
  n111 -->|Depends on| n7
  n111 -->|Depends on| n18
  n111 -->|Depends on| n9
  n111 -->|Depends on| n160
  n111 -->|Depends on| n3
  n111 -->|Depends on| n27
  n111 -->|Depends on| n219
  n111 -->|Depends on| n218
  n111 -->|Depends on| n190
  n111 -->|Depends on| n114
  n111 -->|Depends on| n129
  n112 -->|Serves| n350
  n112 -->|Depends on| n104
  n112 -->|Depends on| n180
  n112 -->|Depends on| n27
  n113 -->|Serves| n350
  n113 -->|Part of| n30
  n113 -->|Depends on| n92
  n113 -->|Depends on| n20
  n114 -->|Serves| n629
  n114 -->|Part of| n30
  n114 -->|Depends on| n129
  n114 -->|Depends on| n104
  n114 -->|Depends on| n96
  n114 -->|Depends on| n153
  n114 -->|Depends on| n93
  n114 -->|Depends on| n626
  n114 -->|Depends on| n628
  n114 -->|Depends on| n629
  n114 -->|Depends on| n2
  n114 -->|Depends on| n135
  n114 -->|Depends on| n624
  n114 -->|Depends on| n20
  n114 -->|Depends on| n105
  n114 -->|Depends on| n6
  n114 -->|Depends on| n8
  n114 -->|Depends on| n18
  n114 -->|Depends on| n27
  n114 -->|Depends on| n159
  n114 -->|Depends on| n219
  n114 -->|Depends on| n106
  n114 -->|Depends on| n644
  n114 -->|Depends on| n625
  n115 -->|Serves| n357
  n115 -->|Depends on| n132
  n115 -->|Depends on| n127
  n115 -->|Depends on| n125
  n115 -->|Depends on| n173
  n115 -->|Depends on| n109
  n115 -->|Depends on| n6
  n115 -->|Depends on| n18
  n115 -->|Depends on| n219
  n116 -->|Serves| n350
  n116 -->|Part of| n30
  n116 -->|Depends on| n104
  n116 -->|Depends on| n155
  n116 -->|Depends on| n180
  n116 -->|Depends on| n166
  n116 -->|Depends on| n27
  n116 -->|Depends on| n219
  n117 -->|Serves| n357
  n117 -->|Part of| n30
  n117 -->|Depends on| n104
  n117 -->|Depends on| n6
  n117 -->|Depends on| n8
  n117 -->|Depends on| n18
  n117 -->|Depends on| n250
  n117 -->|Depends on| n20
  n117 -->|Depends on| n129
  n117 -->|Depends on| n27
  n117 -->|Depends on| n219
  n118 -->|Serves| n357
  n118 -->|Part of| n30
  n118 -->|Depends on| n104
  n118 -->|Depends on| n125
  n118 -->|Depends on| n173
  n118 -->|Depends on| n6
  n118 -->|Depends on| n8
  n118 -->|Depends on| n124
  n118 -->|Depends on| n19
  n118 -->|Depends on| n186
  n118 -->|Depends on| n18
  n118 -->|Depends on| n16
  n118 -->|Depends on| n243
  n118 -->|Depends on| n27
  n118 -->|Depends on| n219
  n118 -->|Depends on| n20
  n118 -->|Depends on| n129
  n135 -->|Serves| n350
  n135 -->|Depends on| n14
  n135 -->|Depends on| n133
  n136 -->|Serves| n350
  n136 -->|Depends on| n219
  n137 -->|Implements| n139
  n137 -->|Depends on| n3
  n137 -->|Depends on| n136
  n137 -->|Depends on| n219
  n140 -->|Chooses| n137
  n140 -->|Chooses| n141
  n140 -->|Chooses| n148
  n140 -->|Chooses| n143
  n140 -->|Chooses| n145
  n140 -->|Chooses| n146
  n140 -->|Chooses| n147
  n140 -->|Chooses| n144
  n140 -->|Chooses| n142
  n140 -->|In| n13
  n140 -->|In| n29
  n141 -->|Implements| n139
  n141 -->|Depends on| n7
  n141 -->|Depends on| n6
  n141 -->|Depends on| n8
  n141 -->|Depends on| n18
  n141 -->|Depends on| n138
  n141 -->|Depends on| n136
  n141 -->|Depends on| n219
  n142 -->|Implements| n139
  n142 -->|Depends on| n7
  n142 -->|Depends on| n6
  n142 -->|Depends on| n8
  n142 -->|Depends on| n16
  n142 -->|Depends on| n125
  n142 -->|Depends on| n18
  n142 -->|Depends on| n136
  n142 -->|Depends on| n219
  n143 -->|Implements| n139
  n143 -->|Depends on| n7
  n143 -->|Depends on| n8
  n143 -->|Depends on| n22
  n143 -->|Depends on| n18
  n143 -->|Depends on| n138
  n143 -->|Depends on| n136
  n143 -->|Depends on| n219
  n144 -->|Implements| n139
  n144 -->|Depends on| n17
  n144 -->|Depends on| n20
  n144 -->|Depends on| n136
  n144 -->|Depends on| n219
  n145 -->|Implements| n139
  n145 -->|Depends on| n7
  n145 -->|Depends on| n8
  n145 -->|Depends on| n11
  n145 -->|Depends on| n18
  n145 -->|Depends on| n138
  n145 -->|Depends on| n136
  n145 -->|Depends on| n219
  n146 -->|Implements| n139
  n146 -->|Depends on| n136
  n146 -->|Depends on| n219
  n147 -->|Implements| n139
  n147 -->|Depends on| n3
  n147 -->|Depends on| n138
  n147 -->|Depends on| n136
  n147 -->|Depends on| n219
  n148 -->|Implements| n139
  n148 -->|Depends on| n7
  n148 -->|Depends on| n8
  n148 -->|Depends on| n20
  n148 -->|Depends on| n18
  n148 -->|Depends on| n138
  n148 -->|Depends on| n136
  n148 -->|Depends on| n219
  n149 -->|In| n13
  n149 -->|In| n25
  n149 -->|In| n29
  n149 -->|In| n1
  n149 -->|Serves| n357
  n151 -->|Serves| n357
  n151 -->|Applied by| n149
  n151 -->|Applied by| n225
  n152 -->|Serves| n357
  n153 -->|Serves| n350
  n153 -->|Depends on| n129
  n153 -->|Depends on| n125
  n153 -->|Depends on| n18
  n153 -->|Depends on| n182
  n153 -->|Depends on| n19
  n153 -->|Depends on| n190
  n153 -->|Depends on| n220
  n153 -->|Depends on| n124
  n154 -->|Serves| n350
  n154 -->|Depends on| n120
  n154 -->|Depends on| n172
  n154 -->|Depends on| n175
  n154 -->|Depends on| n19
  n154 -->|Depends on| n125
  n154 -->|Depends on| n230
  n154 -->|Depends on| n176
  n154 -->|Depends on| n129
  n155 -->|Serves| n350
  n155 -->|Depends on| n125
  n155 -->|Depends on| n355
  n155 -->|Depends on| n156
  n155 -->|Depends on| n175
  n155 -->|Depends on| n172
  n155 -->|Depends on| n14
  n155 -->|Depends on| n6
  n155 -->|Depends on| n18
  n155 -->|Depends on| n177
  n155 -->|Depends on| n173
  n155 -->|Depends on| n163
  n155 -->|Depends on| n182
  n155 -->|Depends on| n190
  n155 -->|Depends on| n19
  n155 -->|Depends on| n220
  n155 -->|Depends on| n161
  n155 -->|Depends on| n159
  n155 -->|Depends on| n11
  n155 -->|Depends on| n124
  n155 -->|Depends on| n164
  n155 -->|Depends on| n635
  n155 -->|Depends on| n634
  n155 -->|Depends on| n637
  n155 -->|Depends on| n33
  n155 -->|Depends on| n34
  n155 -->|Depends on| n4
  n156 -->|Serves| n350
  n157 -->|Serves| n350
  n157 -->|Depends on| n129
  n157 -->|Depends on| n3
  n157 -->|Depends on| n20
  n157 -->|Depends on| n227
  n159 -->|Serves| n350
  n159 -->|Depends on| n125
  n159 -->|Depends on| n185
  n159 -->|Depends on| n173
  n159 -->|Depends on| n6
  n159 -->|Depends on| n18
  n159 -->|Depends on| n9
  n159 -->|Depends on| n160
  n161 -->|Serves| n350
  n162 -->|Serves| n350
  n163 -->|Serves| n350
  n163 -->|Depends on| n19
  n163 -->|Depends on| n220
  n163 -->|Depends on| n172
  n163 -->|Depends on| n175
  n163 -->|Depends on| n150
  n163 -->|Depends on| n162
  n163 -->|Depends on| n359
  n163 -->|Depends on| n125
  n163 -->|Depends on| n250
  n163 -->|Depends on| n152
  n163 -->|Depends on| n161
  n164 -->|Serves| n350
  n164 -->|Depends on| n355
  n164 -->|Depends on| n220
  n166 -->|Serves| n350
  n166 -->|Depends on| n10
  n166 -->|Depends on| n190
  n166 -->|Depends on| n126
  n166 -->|Depends on| n125
  n166 -->|Depends on| n352
  n166 -->|Depends on| n349
  n166 -->|Depends on| n162
  n166 -->|Depends on| n353
  n166 -->|Depends on| n354
  n166 -->|Depends on| n175
  n166 -->|Depends on| n6
  n166 -->|Depends on| n18
  n166 -->|Depends on| n173
  n166 -->|Depends on| n163
  n166 -->|Depends on| n19
  n166 -->|Depends on| n124
  n166 -->|Depends on| n226
  n166 -->|Depends on| n198
  n166 -->|Depends on| n192
  n166 -->|Depends on| n194
  n166 -->|Depends on| n202
  n166 -->|Depends on| n211
  n166 -->|Depends on| n208
  n166 -->|Depends on| n206
  n166 -->|Depends on| n196
  n167 -->|Serves| n210
  n167 -->|Applied by| n166
  n167 -->|Applied by| n180
  n168 -->|Serves| n357
  n168 -->|Depends on| n125
  n168 -->|Depends on| n175
  n168 -->|Depends on| n6
  n168 -->|Depends on| n18
  n168 -->|Depends on| n19
  n168 -->|Depends on| n227
  n169 -->|Serves| n357
  n169 -->|Depends on| n172
  n169 -->|Depends on| n19
  n169 -->|Depends on| n227
  n171 -->|Serves| n350
  n171 -->|Depends on| n125
  n171 -->|Depends on| n348
  n171 -->|Depends on| n170
  n171 -->|Depends on| n3
  n171 -->|Depends on| n169
  n171 -->|Depends on| n180
  n171 -->|Depends on| n225
  n172 -->|Serves| n350
  n172 -->|Depends on| n633
  n173 -->|Serves| n350
  n173 -->|Depends on| n125
  n173 -->|Depends on| n6
  n173 -->|Depends on| n18
  n173 -->|Depends on| n186
  n173 -->|Depends on| n19
  n173 -->|Depends on| n124
  n174 -->|Serves| n350
  n174 -->|Implements| n11
  n174 -->|Depends on| n6
  n174 -->|Depends on| n18
  n174 -->|Depends on| n9
  n174 -->|Depends on| n165
  n174 -->|Depends on| n24
  n175 -->|Serves| n350
  n175 -->|Depends on| n213
  n176 -->|Serves| n350
  n176 -->|Depends on| n219
  n177 -->|Serves| n350
  n177 -->|Depends on| n175
  n177 -->|Depends on| n179
  n177 -->|Depends on| n31
  n177 -->|Depends on| n10
  n177 -->|Depends on| n24
  n177 -->|Depends on| n9
  n177 -->|Depends on| n18
  n177 -->|Depends on| n172
  n177 -->|Depends on| n121
  n177 -->|Depends on| n220
  n177 -->|Depends on| n126
  n177 -->|Depends on| n19
  n178 -->|Serves| n357
  n178 -->|Applied by| n163
  n178 -->|Applied by| n180
  n180 -->|Serves| n350
  n180 -->|Depends on| n190
  n180 -->|Depends on| n120
  n180 -->|Depends on| n131
  n180 -->|Depends on| n125
  n180 -->|Depends on| n14
  n180 -->|Depends on| n6
  n180 -->|Depends on| n18
  n180 -->|Depends on| n19
  n180 -->|Depends on| n173
  n180 -->|Depends on| n227
  n180 -->|Depends on| n230
  n180 -->|Depends on| n200
  n180 -->|Depends on| n192
  n180 -->|Depends on| n208
  n180 -->|Depends on| n204
  n181 -->|Serves| n350
  n181 -->|Depends on| n6
  n181 -->|Depends on| n18
  n181 -->|Depends on| n125
  n181 -->|Depends on| n173
  n181 -->|Depends on| n158
  n182 -->|Serves| n350
  n182 -->|Depends on| n128
  n182 -->|Depends on| n125
  n182 -->|Depends on| n18
  n182 -->|Depends on| n19
  n182 -->|Depends on| n190
  n182 -->|Depends on| n220
  n183 -->|Refines| n350
  n184 -->|Accepts| n183
  n188 -->|Serves| n350
  n188 -->|Depends on| n189
  n190 -->|Serves| n350
  n190 -->|Depends on| n644
  n190 -->|Depends on| n636
  n190 -->|Depends on| n658
  n190 -->|Depends on| n651
  n190 -->|Depends on| n654
  n190 -->|Depends on| n656
  n190 -->|Depends on| n652
  n190 -->|Depends on| n14
  n190 -->|Depends on| n6
  n190 -->|Depends on| n18
  n190 -->|Depends on| n222
  n191 -->|Serves| n350
  n191 -->|Applied by| n190
  n192 -->|Refines| n210
  n193 -->|Accepts| n192
  n194 -->|Refines| n210
  n195 -->|Accepts| n194
  n196 -->|Refines| n210
  n197 -->|Accepts| n196
  n198 -->|Refines| n210
  n199 -->|Accepts| n198
  n200 -->|Refines| n210
  n201 -->|Accepts| n200
  n202 -->|Refines| n210
  n203 -->|Accepts| n202
  n204 -->|Refines| n210
  n205 -->|Accepts| n204
  n206 -->|Refines| n208
  n206 -->|Depends on| n208
  n207 -->|Accepts| n206
  n208 -->|Refines| n210
  n209 -->|Accepts| n208
  n211 -->|Refines| n210
  n212 -->|Accepts| n211
  n213 -->|Refines| n360
  n214 -->|Accepts| n213
  n216 -->|Refines| n360
  n217 -->|Accepts| n216
  n218 -->|Written in| n225
  n218 -->|Depends on| n225
  n219 -->|Written in| n225
  n219 -->|Depends on| n225
  n220 -->|Written in| n225
  n220 -->|Depends on| n225
  n221 -->|Serves| n357
  n221 -->|Applied by| n220
  n221 -->|Applied by| n230
  n221 -->|Applied by| n219
  n221 -->|Applied by| n229
  n221 -->|Applied by| n218
  n222 -->|Written in| n225
  n223 -->|Written in| n225
  n224 -->|Written in| n225
  n226 -->|Written in| n225
  n227 -->|Written in| n225
  n228 -->|Written in| n225
  n229 -->|Written in| n225
  n229 -->|Depends on| n225
  n230 -->|Written in| n225
  n230 -->|Depends on| n225
  n231 -->|Written in| n225
  n233 -->|Serves| n357
  n235 -->|Serves| n357
  n237 -->|Serves| n357
  n240 -->|Serves| n357
  n241 -->|Serves| n357
  n243 -->|Serves| n357
  n245 -->|Serves| n357
  n246 -->|Serves| n357
  n250 -->|Serves| n357
  n254 -->|In| n13
  n254 -->|In| n29
  n254 -->|Serves| n351
  n256 -->|Serves| n350
  n256 -->|Applied by| n254
  n257 -->|Chooses| n271
  n257 -->|In| n13
  n257 -->|In| n29
  n257 -->|Serves| n351
  n258 -->|Chooses| n295
  n258 -->|In| n13
  n258 -->|In| n29
  n258 -->|Serves| n351
  n259 -->|Implements| n6
  n260 -->|Implements| n7
  n261 -->|Implements| n8
  n262 -->|Chooses| n273
  n262 -->|Chooses| n274
  n262 -->|In| n13
  n262 -->|In| n29
  n264 -->|Chooses| n306
  n264 -->|In| n13
  n264 -->|In| n29
  n264 -->|Serves| n351
  n265 -->|Implements| n2
  n265 -->|Uses| n236
  n266 -->|Chooses| n265
  n266 -->|In| n13
  n266 -->|In| n29
  n266 -->|Serves| n351
  n267 -->|Implements| n20
  n267 -->|Implements| n22
  n267 -->|Implements| n21
  n267 -->|Depends on| n268
  n267 -->|Depends on| n18
  n267 -->|Depends on| n129
  n267 -->|Depends on| n228
  n269 -->|Chooses| n276
  n269 -->|Chooses| n287
  n269 -->|In| n29
  n269 -->|Serves| n351
  n270 -->|Chooses| n278
  n270 -->|Chooses| n302
  n270 -->|Chooses| n288
  n270 -->|Chooses| n267
  n270 -->|In| n29
  n270 -->|Serves| n351
  n271 -->|Implements| n0
  n271 -->|Depends on| n6
  n271 -->|Depends on| n8
  n273 -->|Implements| n292
  n273 -->|Depends on| n7
  n273 -->|Depends on| n8
  n273 -->|Depends on| n6
  n273 -->|Depends on| n18
  n274 -->|Implements| n292
  n274 -->|Depends on| n7
  n274 -->|Depends on| n8
  n274 -->|Depends on| n6
  n274 -->|Depends on| n18
  n274 -->|Depends on| n275
  n274 -->|Depends on| n125
  n276 -->|Implements| n6
  n276 -->|Implements| n8
  n276 -->|Implements| n7
  n276 -->|Implements| n32
  n276 -->|Depends on| n18
  n276 -->|Depends on| n277
  n276 -->|Depends on| n228
  n278 -->|Implements| n27
  n278 -->|Implements| n28
  n278 -->|Depends on| n272
  n278 -->|Depends on| n228
  n279 -->|Implements| n5
  n279 -->|Depends on| n27
  n279 -->|Depends on| n129
  n279 -->|Depends on| n123
  n279 -->|Depends on| n228
  n280 -->|Implements| n9
  n281 -->|Chooses| n259
  n281 -->|Chooses| n261
  n281 -->|Chooses| n260
  n281 -->|Chooses| n284
  n281 -->|Chooses| n285
  n281 -->|Chooses| n286
  n281 -->|Chooses| n303
  n281 -->|Chooses| n290
  n281 -->|Chooses| n289
  n281 -->|In| n13
  n281 -->|Serves| n351
  n282 -->|Implements| n18
  n283 -->|Chooses| n282
  n283 -->|Chooses| n280
  n283 -->|Chooses| n279
  n283 -->|Chooses| n296
  n283 -->|In| n13
  n283 -->|In| n29
  n283 -->|Serves| n351
  n284 -->|Implements| n20
  n284 -->|Depends on| n310
  n284 -->|Depends on| n130
  n285 -->|Implements| n22
  n285 -->|Depends on| n310
  n286 -->|Implements| n27
  n286 -->|Depends on| n228
  n287 -->|Implements| n16
  n287 -->|Depends on| n8
  n287 -->|Depends on| n18
  n287 -->|Depends on| n125
  n287 -->|Depends on| n243
  n288 -->|Implements| n17
  n289 -->|Implements| n16
  n290 -->|Implements| n17
  n291 -->|Serves| n351
  n291 -->|Applied by| n292
  n291 -->|Applied by| n262
  n291 -->|Applied by| n293
  n293 -->|Depends on| n292
  n294 -->|Chooses| n293
  n294 -->|In| n13
  n294 -->|In| n29
  n294 -->|Serves| n351
  n295 -->|Implements| n31
  n295 -->|Uses| n249
  n295 -->|Uses| n242
  n296 -->|Implements| n10
  n297 -->|Chooses| n174
  n297 -->|In| n13
  n297 -->|In| n29
  n297 -->|Serves| n351
  n298 -->|Implements| n24
  n299 -->|Chooses| n298
  n299 -->|In| n29
  n299 -->|Serves| n351
  n300 -->|Chooses| n301
  n300 -->|In| n13
  n300 -->|Serves| n351
  n301 -->|Implements| n24
  n301 -->|Depends on| n125
  n301 -->|Depends on| n263
  n301 -->|Depends on| n159
  n301 -->|Depends on| n165
  n302 -->|Implements| n3
  n302 -->|Depends on| n304
  n302 -->|Depends on| n305
  n303 -->|Implements| n3
  n303 -->|Depends on| n130
  n306 -->|Implements| n19
  n306 -->|Depends on| n263
  n307 -->|Chooses| n311
  n307 -->|In| n13
  n307 -->|In| n29
  n307 -->|Serves| n351
  n308 -->|Implements| n14
  n308 -->|Uses| n247
  n308 -->|Depends on| n19
  n308 -->|Depends on| n124
  n309 -->|Chooses| n308
  n309 -->|In| n13
  n309 -->|In| n29
  n309 -->|Serves| n351
  n311 -->|Implements| n26
  n311 -->|Uses| n251
  n311 -->|Uses| n248
  n311 -->|Uses| n239
  n311 -->|Uses| n234
  n311 -->|Uses| n232
  n311 -->|Uses| n252
  n311 -->|Depends on| n228
  n312 -->|Serves| n350
  n312 -->|Applied by| n155
  n312 -->|Applied by| n103
  n313 -->|Serves| n357
  n313 -->|Applied by| n257
  n314 -->|Serves| n357
  n314 -->|Applied by| n155
  n314 -->|Applied by| n166
  n315 -->|Serves| n360
  n315 -->|Applied by| n562
  n315 -->|Applied by| n563
  n316 -->|Serves| n357
  n316 -->|Applied by| n161
  n316 -->|Applied by| n163
  n317 -->|Serves| n350
  n317 -->|Applied by| n96
  n317 -->|Applied by| n134
  n318 -->|Serves| n350
  n318 -->|Applied by| n30
  n318 -->|Applied by| n23
  n318 -->|Applied by| n15
  n318 -->|Applied by| n12
  n319 -->|Serves| n360
  n319 -->|Applied by| n563
  n319 -->|Applied by| n643
  n320 -->|Serves| n358
  n321 -->|Serves| n357
  n321 -->|Applied by| n155
  n321 -->|Applied by| n644
  n322 -->|Serves| n350
  n322 -->|Applied by| n627
  n323 -->|Serves| n350
  n323 -->|Applied by| n89
  n323 -->|Applied by| n183
  n323 -->|Applied by| n541
  n323 -->|Applied by| n538
  n324 -->|Serves| n350
  n324 -->|Applied by| n177
  n324 -->|Applied by| n31
  n324 -->|Applied by| n121
  n325 -->|Serves| n350
  n325 -->|Applied by| n155
  n325 -->|Applied by| n154
  n326 -->|Serves| n357
  n326 -->|Applied by| n168
  n326 -->|Applied by| n107
  n327 -->|Serves| n357
  n327 -->|Applied by| n155
  n327 -->|Applied by| n154
  n327 -->|Applied by| n171
  n327 -->|Applied by| n177
  n327 -->|Applied by| n166
  n328 -->|Serves| n360
  n328 -->|Applied by| n173
  n328 -->|Applied by| n155
  n328 -->|Applied by| n154
  n328 -->|Applied by| n175
  n328 -->|Applied by| n213
  n328 -->|Applied by| n89
  n329 -->|Serves| n360
  n329 -->|Applied by| n173
  n329 -->|Applied by| n166
  n329 -->|Applied by| n118
  n329 -->|Applied by| n111
  n329 -->|Applied by| n216
  n329 -->|Applied by| n215
  n330 -->|Serves| n350
  n330 -->|Applied by| n140
  n330 -->|Applied by| n623
  n331 -->|Serves| n357
  n331 -->|Applied by| n636
  n331 -->|Applied by| n190
  n331 -->|Applied by| n155
  n331 -->|Applied by| n12
  n331 -->|Applied by| n15
  n332 -->|Serves| n350
  n332 -->|Applied by| n166
  n332 -->|Applied by| n155
  n332 -->|Applied by| n173
  n333 -->|Serves| n357
  n333 -->|Applied by| n155
  n333 -->|Applied by| n644
  n334 -->|Serves| n357
  n334 -->|Applied by| n169
  n334 -->|Applied by| n153
  n335 -->|Serves| n350
  n335 -->|Applied by| n154
  n335 -->|Applied by| n163
  n335 -->|Applied by| n180
  n335 -->|Applied by| n23
  n336 -->|Serves| n360
  n336 -->|Applied by| n173
  n336 -->|Applied by| n118
  n336 -->|Applied by| n293
  n336 -->|Applied by| n294
  n336 -->|Applied by| n89
  n336 -->|Applied by| n166
  n336 -->|Applied by| n103
  n337 -->|Serves| n350
  n337 -->|Applied by| n269
  n337 -->|Applied by| n607
  n337 -->|Applied by| n593
  n337 -->|Applied by| n549
  n338 -->|Serves| n350
  n338 -->|Applied by| n19
  n338 -->|Applied by| n126
  n338 -->|Applied by| n122
  n338 -->|Applied by| n166
  n339 -->|Serves| n350
  n339 -->|Applied by| n297
  n339 -->|Applied by| n300
  n339 -->|Applied by| n299
  n340 -->|Serves| n360
  n340 -->|Applied by| n608
  n340 -->|Applied by| n605
  n340 -->|Applied by| n558
  n340 -->|Applied by| n557
  n341 -->|Serves| n350
  n341 -->|Applied by| n114
  n341 -->|Applied by| n108
  n341 -->|Applied by| n626
  n341 -->|Applied by| n631
  n341 -->|Applied by| n629
  n341 -->|Applied by| n584
  n341 -->|Applied by| n560
  n342 -->|Serves| n351
  n342 -->|Applied by| n283
  n342 -->|Applied by| n281
  n342 -->|Applied by| n270
  n342 -->|Applied by| n266
  n342 -->|Applied by| n307
  n342 -->|Applied by| n309
  n342 -->|Applied by| n258
  n342 -->|Applied by| n264
  n342 -->|Applied by| n517
  n342 -->|Applied by| n518
  n342 -->|Applied by| n524
  n342 -->|Applied by| n523
  n342 -->|Applied by| n521
  n342 -->|Applied by| n520
  n343 -->|Serves| n350
  n343 -->|Applied by| n89
  n343 -->|Applied by| n183
  n343 -->|Applied by| n532
  n343 -->|Applied by| n541
  n343 -->|Applied by| n546
  n344 -->|Serves| n350
  n344 -->|Applied by| n155
  n344 -->|Applied by| n182
  n345 -->|Serves| n350
  n345 -->|Applied by| n166
  n345 -->|Applied by| n546
  n346 -->|Serves| n350
  n346 -->|Applied by| n166
  n346 -->|Applied by| n180
  n346 -->|Applied by| n173
  n347 -->|Serves| n357
  n347 -->|Applied by| n644
  n347 -->|Applied by| n636
  n347 -->|Applied by| n220
  n347 -->|Applied by| n222
  n347 -->|Applied by| n226
  n347 -->|Applied by| n230
  n347 -->|Applied by| n227
  n347 -->|Applied by| n219
  n347 -->|Applied by| n218
  n347 -->|Applied by| n228
  n347 -->|Applied by| n229
  n355 -->|Refines| n350
  n356 -->|Accepts| n355
  n361 -->|Releases| n30
  n362 -->|Releases| n30
  n362 -->|Assembled by| n505
  n363 -->|Releases| n30
  n363 -->|Assembled by| n515
  n364 -->|Releases| n30
  n364 -->|Assembled by| n363
  n365 -->|Releases| n30
  n365 -->|Assembled by| n364
  n366 -->|Releases| n30
  n366 -->|Assembled by| n365
  n367 -->|Releases| n30
  n367 -->|Assembled by| n366
  n368 -->|Releases| n30
  n368 -->|Assembled by| n367
  n369 -->|Releases| n30
  n369 -->|Assembled by| n368
  n370 -->|Releases| n30
  n370 -->|Assembled by| n369
  n371 -->|Releases| n30
  n371 -->|Assembled by| n370
  n372 -->|Releases| n30
  n372 -->|Assembled by| n371
  n373 -->|Releases| n30
  n373 -->|Assembled by| n362
  n374 -->|Releases| n30
  n374 -->|Assembled by| n372
  n375 -->|Releases| n30
  n375 -->|Assembled by| n374
  n376 -->|Releases| n30
  n376 -->|Assembled by| n375
  n377 -->|Releases| n30
  n377 -->|Assembled by| n376
  n378 -->|Releases| n30
  n378 -->|Assembled by| n377
  n379 -->|Releases| n30
  n379 -->|Assembled by| n378
  n380 -->|Releases| n30
  n380 -->|Assembled by| n379
  n381 -->|Releases| n30
  n381 -->|Assembled by| n380
  n382 -->|Releases| n30
  n382 -->|Assembled by| n381
  n383 -->|Releases| n30
  n383 -->|Assembled by| n382
  n384 -->|Releases| n30
  n384 -->|Assembled by| n373
  n385 -->|Releases| n30
  n385 -->|Assembled by| n383
  n386 -->|Releases| n30
  n386 -->|Assembled by| n385
  n387 -->|Releases| n30
  n387 -->|Assembled by| n386
  n388 -->|Releases| n30
  n388 -->|Assembled by| n387
  n389 -->|Releases| n30
  n389 -->|Assembled by| n388
  n390 -->|Releases| n30
  n390 -->|Assembled by| n389
  n391 -->|Releases| n30
  n391 -->|Assembled by| n390
  n392 -->|Releases| n30
  n392 -->|Assembled by| n391
  n393 -->|Releases| n30
  n393 -->|Assembled by| n392
  n394 -->|Releases| n30
  n394 -->|Assembled by| n393
  n395 -->|Releases| n30
  n395 -->|Assembled by| n384
  n396 -->|Releases| n30
  n396 -->|Assembled by| n394
  n397 -->|Releases| n30
  n397 -->|Assembled by| n396
  n398 -->|Releases| n30
  n398 -->|Assembled by| n397
  n399 -->|Releases| n30
  n399 -->|Assembled by| n398
  n400 -->|Releases| n30
  n400 -->|Assembled by| n399
  n401 -->|Releases| n30
  n401 -->|Assembled by| n400
  n402 -->|Releases| n30
  n402 -->|Assembled by| n401
  n403 -->|Releases| n30
  n403 -->|Assembled by| n402
  n404 -->|Releases| n30
  n404 -->|Assembled by| n403
  n405 -->|Releases| n30
  n405 -->|Assembled by| n404
  n406 -->|Releases| n30
  n406 -->|Assembled by| n395
  n407 -->|Releases| n30
  n407 -->|Assembled by| n405
  n408 -->|Releases| n30
  n408 -->|Assembled by| n407
  n409 -->|Releases| n30
  n409 -->|Assembled by| n408
  n410 -->|Releases| n30
  n410 -->|Assembled by| n409
  n411 -->|Releases| n30
  n411 -->|Assembled by| n410
  n412 -->|Releases| n30
  n412 -->|Assembled by| n411
  n413 -->|Releases| n30
  n413 -->|Assembled by| n412
  n414 -->|Releases| n30
  n414 -->|Assembled by| n413
  n415 -->|Releases| n30
  n415 -->|Assembled by| n414
  n416 -->|Releases| n30
  n416 -->|Assembled by| n415
  n417 -->|Releases| n30
  n417 -->|Assembled by| n406
  n418 -->|Releases| n30
  n418 -->|Assembled by| n416
  n419 -->|Releases| n30
  n419 -->|Assembled by| n418
  n420 -->|Releases| n30
  n420 -->|Assembled by| n419
  n421 -->|Releases| n30
  n421 -->|Assembled by| n420
  n422 -->|Releases| n30
  n422 -->|Assembled by| n421
  n423 -->|Releases| n30
  n423 -->|Assembled by| n422
  n424 -->|Releases| n30
  n424 -->|Assembled by| n417
  n425 -->|Releases| n30
  n425 -->|Assembled by| n424
  n426 -->|Releases| n30
  n426 -->|Assembled by| n425
  n427 -->|Releases| n30
  n427 -->|Assembled by| n426
  n428 -->|Releases| n30
  n428 -->|Assembled by| n361
  n429 -->|Releases| n30
  n429 -->|Assembled by| n427
  n430 -->|Releases| n30
  n430 -->|Assembled by| n429
  n431 -->|Releases| n30
  n431 -->|Assembled by| n430
  n432 -->|Releases| n30
  n432 -->|Assembled by| n431
  n433 -->|Releases| n30
  n433 -->|Assembled by| n432
  n434 -->|Releases| n30
  n434 -->|Assembled by| n433
  n435 -->|Releases| n30
  n435 -->|Assembled by| n434
  n436 -->|Releases| n30
  n436 -->|Assembled by| n435
  n437 -->|Releases| n30
  n437 -->|Assembled by| n436
  n438 -->|Releases| n30
  n438 -->|Assembled by| n437
  n439 -->|Releases| n30
  n439 -->|Assembled by| n428
  n440 -->|Releases| n30
  n440 -->|Assembled by| n438
  n441 -->|Releases| n30
  n441 -->|Assembled by| n440
  n442 -->|Releases| n30
  n442 -->|Assembled by| n441
  n443 -->|Releases| n30
  n443 -->|Assembled by| n442
  n444 -->|Releases| n30
  n444 -->|Assembled by| n443
  n445 -->|Releases| n30
  n445 -->|Assembled by| n444
  n446 -->|Releases| n30
  n446 -->|Assembled by| n445
  n447 -->|Releases| n30
  n447 -->|Assembled by| n446
  n448 -->|Releases| n30
  n448 -->|Assembled by| n447
  n449 -->|Releases| n30
  n449 -->|Assembled by| n448
  n450 -->|Releases| n30
  n450 -->|Assembled by| n439
  n451 -->|Releases| n30
  n451 -->|Assembled by| n449
  n452 -->|Releases| n30
  n452 -->|Assembled by| n451
  n453 -->|Releases| n30
  n453 -->|Assembled by| n452
  n454 -->|Releases| n30
  n454 -->|Assembled by| n453
  n455 -->|Releases| n30
  n455 -->|Assembled by| n454
  n456 -->|Releases| n30
  n456 -->|Assembled by| n455
  n457 -->|Releases| n30
  n457 -->|Assembled by| n456
  n458 -->|Releases| n30
  n458 -->|Assembled by| n457
  n459 -->|Releases| n30
  n459 -->|Assembled by| n458
  n460 -->|Releases| n30
  n460 -->|Assembled by| n459
  n461 -->|Releases| n30
  n461 -->|Assembled by| n450
  n462 -->|Releases| n30
  n462 -->|Assembled by| n460
  n463 -->|Releases| n30
  n463 -->|Assembled by| n462
  n464 -->|Releases| n30
  n464 -->|Assembled by| n463
  n465 -->|Releases| n30
  n465 -->|Assembled by| n464
  n466 -->|Releases| n30
  n466 -->|Assembled by| n465
  n467 -->|Releases| n30
  n467 -->|Assembled by| n466
  n468 -->|Releases| n30
  n468 -->|Assembled by| n467
  n469 -->|Releases| n30
  n469 -->|Assembled by| n468
  n470 -->|Releases| n30
  n470 -->|Assembled by| n469
  n471 -->|Releases| n30
  n471 -->|Assembled by| n470
  n472 -->|Releases| n30
  n472 -->|Assembled by| n461
  n473 -->|Releases| n30
  n473 -->|Assembled by| n471
  n474 -->|Releases| n30
  n474 -->|Assembled by| n473
  n475 -->|Releases| n30
  n475 -->|Assembled by| n474
  n476 -->|Releases| n30
  n476 -->|Assembled by| n475
  n477 -->|Releases| n30
  n477 -->|Assembled by| n476
  n478 -->|Releases| n30
  n478 -->|Assembled by| n477
  n479 -->|Releases| n30
  n479 -->|Assembled by| n478
  n480 -->|Releases| n30
  n480 -->|Assembled by| n479
  n481 -->|Releases| n30
  n481 -->|Assembled by| n480
  n482 -->|Releases| n30
  n482 -->|Assembled by| n481
  n483 -->|Releases| n30
  n483 -->|Assembled by| n472
  n484 -->|Releases| n30
  n484 -->|Assembled by| n482
  n485 -->|Releases| n30
  n485 -->|Assembled by| n484
  n486 -->|Releases| n30
  n486 -->|Assembled by| n485
  n487 -->|Releases| n30
  n487 -->|Assembled by| n486
  n488 -->|Releases| n30
  n488 -->|Assembled by| n487
  n489 -->|Releases| n30
  n489 -->|Assembled by| n488
  n490 -->|Releases| n30
  n490 -->|Assembled by| n489
  n491 -->|Releases| n30
  n491 -->|Assembled by| n490
  n492 -->|Releases| n30
  n492 -->|Assembled by| n491
  n493 -->|Releases| n30
  n493 -->|Assembled by| n492
  n494 -->|Releases| n30
  n494 -->|Assembled by| n483
  n495 -->|Releases| n30
  n495 -->|Assembled by| n493
  n496 -->|Releases| n30
  n496 -->|Assembled by| n495
  n497 -->|Releases| n30
  n497 -->|Assembled by| n496
  n498 -->|Releases| n30
  n498 -->|Assembled by| n497
  n499 -->|Releases| n30
  n499 -->|Assembled by| n498
  n500 -->|Releases| n30
  n500 -->|Assembled by| n499
  n501 -->|Releases| n30
  n501 -->|Assembled by| n500
  n502 -->|Releases| n30
  n502 -->|Assembled by| n501
  n503 -->|Releases| n30
  n503 -->|Assembled by| n502
  n504 -->|Releases| n30
  n504 -->|Assembled by| n503
  n505 -->|Releases| n30
  n505 -->|Assembled by| n494
  n506 -->|Releases| n30
  n506 -->|Assembled by| n504
  n507 -->|Releases| n30
  n507 -->|Assembled by| n506
  n508 -->|Releases| n30
  n508 -->|Assembled by| n507
  n509 -->|Releases| n30
  n509 -->|Assembled by| n508
  n510 -->|Releases| n30
  n510 -->|Assembled by| n509
  n511 -->|Releases| n30
  n511 -->|Assembled by| n510
  n512 -->|Releases| n30
  n512 -->|Assembled by| n511
  n513 -->|Releases| n30
  n513 -->|Assembled by| n512
  n514 -->|Releases| n30
  n514 -->|Assembled by| n513
  n515 -->|Releases| n30
  n515 -->|Assembled by| n514
  n516 -->|In| n29
  n516 -->|Serves| n351
  n517 -->|In| n13
  n517 -->|In| n29
  n517 -->|Serves| n351
  n518 -->|In| n13
  n518 -->|In| n29
  n518 -->|Serves| n351
  n519 -->|Serves| n350
  n519 -->|Applied by| n23
  n520 -->|In| n13
  n520 -->|In| n29
  n520 -->|Serves| n351
  n521 -->|In| n13
  n521 -->|In| n29
  n521 -->|Serves| n351
  n522 -->|Serves| n351
  n522 -->|Applied by| n517
  n522 -->|Applied by| n518
  n522 -->|Applied by| n524
  n522 -->|Applied by| n523
  n522 -->|Applied by| n521
  n522 -->|Applied by| n520
  n522 -->|Applied by| n516
  n523 -->|In| n13
  n523 -->|In| n29
  n523 -->|Serves| n351
  n524 -->|In| n13
  n524 -->|In| n29
  n524 -->|Serves| n351
  n525 -->|Verifies| n540
  n525 -->|Verifies| n550
  n525 -->|In| n29
  n525 -->|Depends on| n548
  n525 -->|Depends on| n539
  n525 -->|Depends on| n229
  n526 -->|Verifies| n153
  n526 -->|Verifies| n658
  n526 -->|In| n29
  n526 -->|Depends on| n155
  n526 -->|Depends on| n20
  n526 -->|Depends on| n153
  n526 -->|Depends on| n3
  n526 -->|Depends on| n527
  n526 -->|Depends on| n229
  n528 -->|Verifies| n155
  n528 -->|Verifies| n182
  n528 -->|Verifies| n153
  n528 -->|Verifies| n658
  n528 -->|In| n29
  n528 -->|Depends on| n155
  n528 -->|Depends on| n20
  n528 -->|Depends on| n153
  n528 -->|Depends on| n122
  n528 -->|Depends on| n529
  n528 -->|Depends on| n229
  n530 -->|Verifies| n33
  n530 -->|Verifies| n155
  n530 -->|Verifies| n177
  n530 -->|Verifies| n40
  n530 -->|In| n29
  n530 -->|Depends on| n33
  n530 -->|Depends on| n531
  n530 -->|Depends on| n155
  n530 -->|Depends on| n20
  n530 -->|Depends on| n3
  n530 -->|Depends on| n229
  n532 -->|Verifies| n155
  n532 -->|Verifies| n173
  n532 -->|Verifies| n177
  n532 -->|Verifies| n182
  n532 -->|Verifies| n163
  n532 -->|Verifies| n295
  n532 -->|Verifies| n308
  n532 -->|Verifies| n306
  n532 -->|Verifies| n276
  n532 -->|Verifies| n282
  n532 -->|Verifies| n267
  n532 -->|Verifies| n296
  n532 -->|In| n29
  n532 -->|Depends on| n155
  n532 -->|Depends on| n20
  n532 -->|Depends on| n3
  n532 -->|Depends on| n536
  n532 -->|Depends on| n229
  n533 -->|Verifies| n152
  n533 -->|Verifies| n250
  n533 -->|In| n29
  n533 -->|Depends on| n152
  n533 -->|Depends on| n250
  n533 -->|Depends on| n534
  n533 -->|Depends on| n229
  n535 -->|Verifies| n156
  n535 -->|Verifies| n162
  n535 -->|Verifies| n161
  n535 -->|Verifies| n175
  n535 -->|Verifies| n172
  n535 -->|In| n29
  n535 -->|Depends on| n156
  n535 -->|Depends on| n162
  n535 -->|Depends on| n161
  n535 -->|Depends on| n175
  n535 -->|Depends on| n172
  n535 -->|Depends on| n547
  n535 -->|Depends on| n229
  n537 -->|Amends| n536
  n540 -->|Implements| n548
  n540 -->|Depends on| n539
  n541 -->|Verifies| n104
  n541 -->|Verifies| n154
  n541 -->|Verifies| n180
  n541 -->|Verifies| n169
  n541 -->|Verifies| n168
  n541 -->|Verifies| n302
  n541 -->|In| n29
  n541 -->|Depends on| n104
  n541 -->|Depends on| n538
  n541 -->|Depends on| n125
  n541 -->|Depends on| n6
  n541 -->|Depends on| n18
  n541 -->|Depends on| n20
  n541 -->|Depends on| n129
  n541 -->|Depends on| n229
  n543 -->|Verifies| n153
  n543 -->|Verifies| n658
  n543 -->|In| n29
  n543 -->|Depends on| n155
  n543 -->|Depends on| n20
  n543 -->|Depends on| n153
  n543 -->|Depends on| n3
  n543 -->|Depends on| n542
  n543 -->|Depends on| n122
  n543 -->|Depends on| n229
  n545 -->|Verifies| n164
  n545 -->|In| n29
  n545 -->|Depends on| n164
  n545 -->|Depends on| n544
  n545 -->|Depends on| n229
  n546 -->|Verifies| n166
  n546 -->|In| n29
  n546 -->|Depends on| n166
  n546 -->|Depends on| n155
  n546 -->|Depends on| n20
  n546 -->|Depends on| n3
  n546 -->|Depends on| n229
  n549 -->|Chooses| n550
  n549 -->|Chooses| n540
  n549 -->|In| n29
  n550 -->|Implements| n548
  n550 -->|Depends on| n539
  n551 -->|Serves| n350
  n551 -->|Part of| n622
  n551 -->|Depends on| n20
  n551 -->|Depends on| n125
  n551 -->|Depends on| n129
  n551 -->|Depends on| n574
  n551 -->|Depends on| n565
  n551 -->|Depends on| n657
  n551 -->|Depends on| n609
  n552 -->|Verifies| n551
  n552 -->|In| n29
  n552 -->|Depends on| n551
  n552 -->|Depends on| n21
  n552 -->|Depends on| n129
  n552 -->|Depends on| n574
  n552 -->|Depends on| n553
  n552 -->|Depends on| n657
  n552 -->|Depends on| n229
  n554 -->|Serves| n350
  n554 -->|Part of| n622
  n554 -->|Depends on| n621
  n554 -->|Depends on| n578
  n554 -->|Depends on| n609
  n555 -->|Serves| n350
  n556 -->|Serves| n350
  n557 -->|In| n25
  n558 -->|In| n13
  n559 -->|Serves| n350
  n560 -->|Checks| n565
  n560 -->|Run by| n116
  n560 -->|Signed by| n581
  n561 -->|Checks| n565
  n561 -->|Run by| n97
  n561 -->|Signed by| n581
  n561 -->|Verifies| n259
  n561 -->|Verifies| n261
  n561 -->|Verifies| n260
  n561 -->|Verifies| n284
  n561 -->|Verifies| n285
  n561 -->|Verifies| n286
  n561 -->|Verifies| n303
  n561 -->|Verifies| n290
  n561 -->|Verifies| n289
  n561 -->|Verifies| n301
  n562 -->|Chooses| n592
  n562 -->|Chooses| n591
  n562 -->|In| n13
  n562 -->|In| n25
  n562 -->|Serves| n350
  n563 -->|In| n13
  n563 -->|Serves| n350
  n564 -->|Serves| n350
  n565 -->|Produced by| n30
  n566 -->|Serves| n350
  n567 -->|Serves| n350
  n568 -->|Its obligations| n567
  n568 -->|Its obligations| n576
  n568 -->|Its obligations| n555
  n568 -->|Its obligations| n559
  n568 -->|Its obligations| n556
  n568 -->|Its obligations| n566
  n568 -->|Its obligations| n564
  n571 -->|Checks| n569
  n571 -->|Run by| n587
  n571 -->|Signed by| n581
  n573 -->|Serves| n350
  n575 -->|Ships| n620
  n575 -->|Requires| n577
  n575 -->|Requires| n596
  n575 -->|Programs assembled for| n13
  n575 -->|Follows the policy| n583
  n576 -->|Serves| n350
  n577 -->|Signed by| n581
  n577 -->|Verifies| n590
  n579 -->|Amends (not in force)| n578
  n580 -->|Amends (not in force)| n578
  n582 -->|Serves| n350
  n582 -->|Applied by| n595
  n583 -->|Its obligations| n567
  n583 -->|Its obligations| n556
  n584 -->|Ships| n565
  n584 -->|Ships| n569
  n584 -->|Deployed by| n89
  n584 -->|Programs assembled for| n13
  n584 -->|Follows the policy| n568
  n585 -->|Serves| n350
  n585 -->|Applied by| n594
  n585 -->|Applied by| n614
  n585 -->|Applied by| n617
  n585 -->|Applied by| n619
  n586 -->|Verifies| n587
  n586 -->|Verifies| n573
  n586 -->|In| n29
  n586 -->|Depends on| n587
  n586 -->|Depends on| n569
  n586 -->|Depends on| n573
  n586 -->|Depends on| n609
  n586 -->|Depends on| n572
  n586 -->|Depends on| n229
  n587 -->|Serves| n350
  n587 -->|Part of| n622
  n587 -->|Depends on| n569
  n587 -->|Depends on| n225
  n587 -->|Depends on| n573
  n587 -->|Depends on| n570
  n587 -->|Depends on| n609
  n588 -->|Verifies| n592
  n588 -->|Verifies| n591
  n588 -->|Verifies| n594
  n588 -->|In| n29
  n588 -->|Depends on| n612
  n588 -->|Depends on| n618
  n588 -->|Depends on| n621
  n588 -->|Depends on| n578
  n588 -->|Depends on| n600
  n588 -->|Depends on| n125
  n588 -->|Depends on| n129
  n588 -->|Depends on| n304
  n588 -->|Depends on| n229
  n590 -->|Depends on| n589
  n591 -->|Serves| n350
  n591 -->|Depends on| n125
  n591 -->|Depends on| n127
  n591 -->|Depends on| n129
  n591 -->|Depends on| n130
  n591 -->|Depends on| n304
  n591 -->|Depends on| n600
  n592 -->|Serves| n350
  n592 -->|Depends on| n621
  n592 -->|Depends on| n578
  n592 -->|Depends on| n125
  n592 -->|Depends on| n600
  n593 -->|Chooses| n592
  n593 -->|Chooses| n591
  n593 -->|Chooses| n594
  n593 -->|In| n29
  n594 -->|Serves| n350
  n594 -->|Depends on| n612
  n594 -->|Depends on| n618
  n594 -->|Depends on| n600
  n594 -->|Depends on| n125
  n594 -->|Depends on| n129
  n595 -->|In| n13
  n595 -->|In| n25
  n596 -->|Signed by| n581
  n598 -->|Runs elsewhere| n575
  n598 -->|Its writer's settings| n597
  n599 -->|Serves| n350
  n599 -->|Part of| n622
  n599 -->|Depends on| n621
  n599 -->|Depends on| n578
  n599 -->|Depends on| n609
  n601 -->|Amends (not in force)| n600
  n602 -->|Run by| n599
  n602 -->|Signed by| n581
  n604 -->|Requires| n602
  n604 -->|Deployed by| n554
  n604 -->|Programs assembled for| n13
  n604 -->|Follows the policy| n610
  n605 -->|In| n13
  n605 -->|In| n25
  n606 -->|Ships| n598
  n606 -->|Ships| n619
  n607 -->|In| n29
  n608 -->|In| n13
  n608 -->|In| n25
  n609 -->|Written in| n225
  n610 -->|Its obligations| n567
  n610 -->|Its obligations| n556
  n610 -->|Its obligations| n564
  n611 -->|Verifies| n599
  n611 -->|Verifies| n554
  n611 -->|In| n29
  n611 -->|Depends on| n599
  n611 -->|Depends on| n554
  n611 -->|Depends on| n621
  n611 -->|Depends on| n578
  n611 -->|Depends on| n603
  n611 -->|Depends on| n609
  n611 -->|Depends on| n229
  n613 -->|Its obligations| n556
  n614 -->|Chooses| n594
  n614 -->|In| n13
  n614 -->|Serves| n350
  n616 -->|Amends (not in force)| n615
  n617 -->|Ships| n612
  n617 -->|Programs assembled for| n13
  n617 -->|Follows the policy| n613
  n619 -->|Runs elsewhere| n617
  n619 -->|Its writer's settings| n615
  n619 -->|Makes available, once shipped| n612
  n622 -->|Deployed in| n13
  n623 -->|Chooses| n590
  n623 -->|In| n13
  n623 -->|In| n25
  n625 -->|Serves| n350
  n625 -->|Depends on| n129
  n626 -->|Serves| n350
  n626 -->|Depends on| n125
  n626 -->|Depends on| n631
  n626 -->|Depends on| n6
  n626 -->|Depends on| n18
  n626 -->|Depends on| n9
  n626 -->|Depends on| n161
  n627 -->|In| n13
  n627 -->|In| n29
  n627 -->|Serves| n350
  n628 -->|Serves| n350
  n628 -->|Depends on| n129
  n628 -->|Depends on| n173
  n628 -->|Depends on| n125
  n628 -->|Depends on| n186
  n628 -->|Depends on| n6
  n628 -->|Depends on| n18
  n629 -->|Refines| n350
  n630 -->|Accepts| n629
  n636 -->|Serves| n350
  n636 -->|Depends on| n126
  n636 -->|Depends on| n222
  n640 -->|Written in| n225
  n641 -->|Serves| n350
  n641 -->|Applied by| n644
  n641 -->|Applied by| n26
  n642 -->|Serves| n350
  n642 -->|Applied by| n644
  n642 -->|Applied by| n636
  n642 -->|Applied by| n26
  n643 -->|In| n13
  n643 -->|In| n29
  n643 -->|Serves| n350
  n644 -->|Serves| n350
  n644 -->|Serves| n357
  n644 -->|Depends on| n26
  n644 -->|Depends on| n637
  n644 -->|Depends on| n640
  n644 -->|Depends on| n638
  n644 -->|Depends on| n639
  n644 -->|Depends on| n632
  n644 -->|Depends on| n6
  n644 -->|Depends on| n10
  n644 -->|Depends on| n24
  n644 -->|Depends on| n125
  n644 -->|Depends on| n18
  n644 -->|Depends on| n9
  n645 -->|Defined by| n648
  n645 -->|Read in| n651
  n645 -->|Depends on| n648
  n646 -->|Defined by| n648
  n646 -->|Read in| n651
  n646 -->|Depends on| n648
  n647 -->|Defined by| n648
  n647 -->|Read in| n651
  n647 -->|Depends on| n648
  n647 -->|Depends on| n651
  n649 -->|Defined by| n648
  n649 -->|Read in| n651
  n649 -->|Depends on| n648
  n649 -->|Depends on| n647
  n650 -->|Defined by| n648
  n650 -->|Read in| n651
  n650 -->|Depends on| n648
  n650 -->|Depends on| n654
  n650 -->|Depends on| n647
  n651 -->|Defined by| n648
  n651 -->|Read by| n644
  n651 -->|Uses| n238
  n652 -->|Serves| n350
  n652 -->|Depends on| n655
  n652 -->|Depends on| n648
  n652 -->|Depends on| n653
  n652 -->|Depends on| n222
  n656 -->|Serves| n350
  n656 -->|Depends on| n648
  n656 -->|Depends on| n654
  n656 -->|Depends on| n125
  n656 -->|Depends on| n646
  n656 -->|Depends on| n647
  n656 -->|Depends on| n649
  n656 -->|Depends on| n645
  n656 -->|Depends on| n650
  n656 -->|Depends on| n18
  n656 -->|Depends on| n19
  n656 -->|Depends on| n222
  n658 -->|Serves| n350
  n658 -->|Depends on| n122
  n658 -->|Depends on| n657
  n658 -->|Depends on| n128
  n658 -->|Depends on| n130
  n658 -->|Depends on| n18
  n658 -->|Depends on| n19
  n658 -->|Depends on| n222
  n23 -.->|Depends on| n19
  n635 -.->|Depends on| n637
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n537,n579,n580,n601,n616 stroke-dasharray:4 3
  style n579 opacity:0.5
  style n580 opacity:0.5
  style n601 opacity:0.5
  style n616 opacity:0.5
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
