# Layers

*The graph in force on 8 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph architecture["Trame · Architecture"]
    n0["Where an amendment goes<br/><small>Port</small>"]:::neutral
    n1["Browser<br/><small>Environment</small>"]:::neutral
    n2["Bundler<br/><small>Port</small>"]:::neutral
    n3["Clock<br/><small>Port</small>"]:::neutral
    n4["Command line<br/><small>Port</small>"]:::neutral
    n5["File reading<br/><small>Port</small>"]:::neutral
    n6["File trees<br/><small>Port</small>"]:::neutral
    n7["File writing<br/><small>Port</small>"]:::neutral
    n8["Hashing<br/><small>Port</small>"]:::neutral
    n9["Results kept<br/><small>Port</small>"]:::neutral
    n10["Runs kept<br/><small>Port</small>"]:::neutral
    n11["Effects come from the vocabulary<br/><small>Architecture rule</small>"]:::held
    n12["Local<br/><small>Environment</small>"]:::neutral
    n13["Module loader<br/><small>Port</small>"]:::neutral
    n14["Only commands write<br/><small>Architecture rule</small>"]:::held
    n15["Packages installed<br/><small>Port</small>"]:::neutral
    n16["Reports on packages<br/><small>Port</small>"]:::neutral
    n17["Paths<br/><small>Port</small>"]:::neutral
    n18["Prelude<br/><small>Port</small>"]:::neutral
    n19["Process<br/><small>Port</small>"]:::neutral
    n20["Process log<br/><small>Port</small>"]:::neutral
    n21["Programs<br/><small>Port</small>"]:::neutral
    n22["Rendering does not read the graph<br/><small>Architecture rule</small>"]:::held
    n23["Where runs are kept<br/><small>Port</small>"]:::neutral
    n24["A session of Claude Code<br/><small>Environment</small>"]:::neutral
    n25["Syntax trees<br/><small>Port</small>"]:::neutral
    n26["Terminal<br/><small>Port</small>"]:::neutral
    n27["Terminal log<br/><small>Port</small>"]:::neutral
    n28["Test<br/><small>Environment</small>"]:::neutral
    n29["Trame on the command line<br/><small>Component</small>"]:::neutral
    n30["TypeScript compiler<br/><small>Port</small>"]:::neutral
    n31["Write log<br/><small>Port</small>"]:::neutral
  end
  subgraph branches["Trame · Branches"]
    n32["How a branch is classed<br/><small>Function</small>"]:::held
    n33["The branches of code<br/><small>Decision</small>"]:::neutral
    n34["Which branches are refused<br/><small>Decision</small>"]:::neutral
    n35["Every branch is classed by what decides it<br/><small>Architecture decision</small>"]:::held
    n36["What a dependency brings a branch<br/><small>Decision</small>"]:::neutral
  end
  subgraph browser["Trame · The page in a browser"]
    n37["Trame's page, assembled<br/><small>Architecture decision</small>"]:::held
    n38["The browser runs the page<br/><small>Technical choice</small>"]:::held
  end
  subgraph command-scenarios["Trame · Scenarios of the commands"]
    n39["An adoption recorded<br/><small>Scenario</small>"]:::held
    n40["What an adoption is checked with<br/><small>Decision</small>"]:::neutral
    n41["An advance, in memory<br/><small>Scenario</small>"]:::held
    n42["What the engines an advance starts answer in a scenario<br/><small>Decision</small>"]:::neutral
    n43["What an amendment is checked with<br/><small>Decision</small>"]:::neutral
    n44["What the example is assembled for<br/><small>Decision</small>"]:::neutral
    n45["A body is read and checked<br/><small>Scenario</small>"]:::held
    n46["Bodies the reader is given<br/><small>Decision</small>"]:::neutral
    n47["The command line<br/><small>Scenario</small>"]:::held
    n48["A component assembled<br/><small>Scenario</small>"]:::held
    n49["A component run<br/><small>Scenario</small>"]:::held
    n50["Declarations published<br/><small>Scenario</small>"]:::held
    n51["The doctor<br/><small>Scenario</small>"]:::held
    n52["The engine's API<br/><small>Scenario</small>"]:::held
    n53["Evidence brought back<br/><small>Scenario</small>"]:::held
    n54["Evidence given for someone<br/><small>Scenario</small>"]:::held
    n55["An example's output written again<br/><small>Scenario</small>"]:::held
    n56["The examples of a project, met<br/><small>Scenario</small>"]:::held
    n57["A library carries kinds<br/><small>Scenario</small>"]:::held
    n58["The laws, tested by their command<br/><small>Scenario</small>"]:::held
    n59["A command of a library the project chooses<br/><small>Scenario</small>"]:::held
    n60["A library released<br/><small>Scenario</small>"]:::held
    n61["The manifest written<br/><small>Scenario</small>"]:::held
    n62["The packages audited<br/><small>Scenario</small>"]:::held
    n63["The packages upgraded<br/><small>Scenario</small>"]:::held
    n64["The example's page, as it assembles it<br/><small>Scenario</small>"]:::held
    n65["The page delivered<br/><small>Scenario</small>"]:::held
    n66["Who a program is given, in the scenarios<br/><small>Decision</small>"]:::neutral
    n67["A program given the person who ships<br/><small>Scenario</small>"]:::held
    n68["A command of the project<br/><small>Scenario</small>"]:::held
    n69["A project repaired<br/><small>Scenario</small>"]:::held
    n70["What the scenarios ask of those projects<br/><small>Decision</small>"]:::neutral
    n71["A project started<br/><small>Scenario</small>"]:::held
    n72["A published value changed<br/><small>Scenario</small>"]:::held
    n73["The registry filled<br/><small>Scenario</small>"]:::held
    n74["Declarations rewritten<br/><small>Decision</small>"]:::neutral
    n75["What a program run in a scenario answers<br/><small>Decision</small>"]:::neutral
    n76["The projects of the repository the scenarios enter<br/><small>Decision</small>"]:::neutral
    n77["Shipments run, evidence given<br/><small>Scenario</small>"]:::held
    n78["Stages shipped in order<br/><small>Scenario</small>"]:::held
    n79["A Terraform module is checked<br/><small>Scenario</small>"]:::held
    n80["Terraform modules to check<br/><small>Decision</small>"]:::neutral
    n81["A value amended<br/><small>Scenario</small>"]:::held
    n82["Views asked of the example<br/><small>Decision</small>"]:::neutral
  end
  subgraph commands["Trame · Commands"]
    n83["The add-ons of a command the engine keeps<br/><small>Function</small>"]:::held
    n84["Advance<br/><small>Entry point</small>"]:::held
    n85["Amend<br/><small>Entry point</small>"]:::held
    n86["An amendment prepared<br/><small>Function</small>"]:::held
    n87["Assemble a component<br/><small>Entry point</small>"]:::held
    n88["Assembler<br/><small>Function</small>"]:::held
    n89["Audit the packages<br/><small>Entry point</small>"]:::held
    n90["A command of the project, or a view<br/><small>Entry point</small>"]:::held
    n91["Deliver<br/><small>Entry point</small>"]:::held
    n92["Ask the machine<br/><small>Entry point</small>"]:::held
    n93["Evidence brought back<br/><small>Function</small>"]:::held
    n94["Evidence given<br/><small>Function</small>"]:::held
    n95["Rewriting an example<br/><small>Function</small>"]:::held
    n96["Examples<br/><small>Entry point</small>"]:::held
    n97["Help<br/><small>Entry point</small>"]:::held
    n98["Start a project<br/><small>Entry point</small>"]:::held
    n99["Preparation<br/><small>Function</small>"]:::held
    n100["The project's commands<br/><small>Function</small>"]:::held
    n101["The project's page<br/><small>Function</small>"]:::held
    n102["Publish<br/><small>Entry point</small>"]:::held
    n103["Record evidence<br/><small>Entry point</small>"]:::held
    n104["A module of references<br/><small>Function</small>"]:::held
    n105["Fill the registry<br/><small>Entry point</small>"]:::held
    n106["Release a version<br/><small>Entry point</small>"]:::held
    n107["Render a view<br/><small>Function</small>"]:::held
    n108["Run a component<br/><small>Entry point</small>"]:::held
    n109["Ship<br/><small>Entry point</small>"]:::held
    n110["What a project takes, written<br/><small>Function</small>"]:::held
    n111["Test the laws<br/><small>Entry point</small>"]:::held
    n112["Upgrade<br/><small>Entry point</small>"]:::held
    n113["Write the manifest<br/><small>Entry point</small>"]:::held
  end
  subgraph conventions["Trame · Conventions"]
    n114["How an amendment is named<br/><small>Decision</small>"]:::neutral
    n115["Default rank<br/><small>Decision</small>"]:::neutral
    n116["Documentation comment<br/><small>Decision</small>"]:::neutral
    n117["The frozen API<br/><small>Standard</small>"]:::neutral
    n118["The commands the engine keeps<br/><small>Decision</small>"]:::neutral
    n119["The language's names<br/><small>Decision</small>"]:::neutral
    n120["Project layout<br/><small>Decision</small>"]:::neutral
    n121["The prelude's public API<br/><small>Decision</small>"]:::neutral
    n122["How a project starts<br/><small>Decision</small>"]:::neutral
    n123["Names of steps<br/><small>Decision</small>"]:::neutral
    n124["Trame's commands<br/><small>Standard</small>"]:::neutral
    n125["Trame's environment<br/><small>Standard</small>"]:::neutral
    n126["Order of the view groups<br/><small>Decision</small>"]:::neutral
    n127["What a project takes<br/><small>Decision</small>"]:::neutral
  end
  subgraph delivery["Trame · Delivery"]
    n128["How a bundle is led<br/><small>Decision</small>"]:::neutral
    n129["Style of a delivered page<br/><small>Syntax element</small>"]:::held
    n130["The names a bundle is led by<br/><small>Function</small>"]:::held
  end
  subgraph doctor["Trame · Doctor"]
    n131["Asking<br/><small>Function</small>"]:::held
    n132["The clock gives the day<br/><small>Implementation</small>"]:::held
    n133["What the doctor writes, runs and waits for<br/><small>Decision</small>"]:::neutral
    n134["What the engine needs of the machine<br/><small>Port</small>"]:::neutral
    n135["What the engine asks the machine<br/><small>Technical choice</small>"]:::held
    n136["A file written is read back<br/><small>Implementation</small>"]:::held
    n137["The installer installs what a manifest names and writes its lockfile<br/><small>Implementation</small>"]:::held
    n138["A program runs with the engine's loader, and prints what it says<br/><small>Implementation</small>"]:::held
    n139["The registry answers about the packages<br/><small>Implementation</small>"]:::held
    n140["A run is kept, and given back until a file it read changes<br/><small>Implementation</small>"]:::held
    n141["A server listens on a port the system gives<br/><small>Implementation</small>"]:::held
    n142["The time passes<br/><small>Implementation</small>"]:::held
    n143["A directory copied is the same as the original<br/><small>Implementation</small>"]:::held
  end
  subgraph documents["Trame · Documents"]
    n144["Documents written in the library's language<br/><small>Technical choice</small>"]:::held
    n145["Settings of the documents<br/><small>Decision</small>"]:::neutral
    n146["The punctuation is the language's<br/><small>Architecture decision</small>"]:::held
    n147["Visible text<br/><small>Function</small>"]:::held
  end
  subgraph engine["Trame · Engine"]
    n148["Assembly<br/><small>Function</small>"]:::held
    n149["Compilation API<br/><small>Function</small>"]:::held
    n150["Compiler<br/><small>Function</small>"]:::held
    n151["Cycles<br/><small>Function</small>"]:::held
    n152["Date bundle<br/><small>Function</small>"]:::held
    n153["Files an editor leaves<br/><small>Decision</small>"]:::neutral
    n154["The fingerprint of an engine<br/><small>Function</small>"]:::held
    n155["Length of a fingerprint<br/><small>Decision</small>"]:::neutral
    n156["Fingerprints<br/><small>Function</small>"]:::held
    n157["Pseudo-random generator<br/><small>Function</small>"]:::held
    n158["Graph<br/><small>Function</small>"]:::held
    n159["Judged harder<br/><small>Function</small>"]:::held
    n160["What tells a project's runs apart<br/><small>Decision</small>"]:::neutral
    n161["Laws<br/><small>Function</small>"]:::held
    n162["The laws are requirements<br/><small>Architecture decision</small>"]:::held
    n163["Lock<br/><small>Function</small>"]:::held
    n164["Machine outputs<br/><small>Function</small>"]:::held
    n165["The days of history a page offers<br/><small>Decision</small>"]:::neutral
    n166["Payload<br/><small>Function</small>"]:::held
    n167["Positions<br/><small>Function</small>"]:::held
    n168["Project<br/><small>Function</small>"]:::held
    n169["The runs of a project<br/><small>Function</small>"]:::held
    n170["References<br/><small>Function</small>"]:::held
    n171["A shipment's pipeline<br/><small>Function</small>"]:::held
    n172["Static reading<br/><small>Function</small>"]:::held
    n173["The language receives the graph's values<br/><small>Architecture decision</small>"]:::held
    n174["Options of the static reading<br/><small>Decision</small>"]:::neutral
    n175["Views<br/><small>Function</small>"]:::held
    n176["Watching a project<br/><small>Function</small>"]:::held
    n177["Wiring<br/><small>Function</small>"]:::held
  end
  subgraph generations["Trame · Generations"]
    n178["Accept a candidate<br/><small>Requirement</small>"]:::held
    n179["What a candidate needs to be accepted<br/><small>Acceptance criteria</small>"]:::held
    n180["What an advance assembles<br/><small>Decision</small>"]:::neutral
    n181["The engine a project runs<br/><small>Decision</small>"]:::neutral
    n182["Generations that share the language<br/><small>Decision</small>"]:::neutral
    n183["Records of the releases<br/><small>Function</small>"]:::held
    n184["Releases of the engine<br/><small>Decision</small>"]:::neutral
  end
  subgraph languages["Trame · Languages"]
    n185["Drivers<br/><small>Function</small>"]:::held
    n186["What a writer writes is read back before it is written<br/><small>Architecture decision</small>"]:::held
  end
  subgraph laws["Trame · Laws"]
    n187["Answers without crashing<br/><small>Requirement</small>"]:::held
    n188["Criteria of the answers without crashing<br/><small>Acceptance criteria</small>"]:::held
    n189["A blocking hole has an owner<br/><small>Requirement</small>"]:::held
    n190["Criteria of the owner of a blocking hole<br/><small>Acceptance criteria</small>"]:::held
    n191["The resolution returns only what it is given<br/><small>Requirement</small>"]:::held
    n192["Criteria of the closed resolution<br/><small>Acceptance criteria</small>"]:::held
    n193["Complete declaration<br/><small>Requirement</small>"]:::held
    n194["Criteria of the complete declaration<br/><small>Acceptance criteria</small>"]:::held
    n195["Complete declaration of a view<br/><small>Requirement</small>"]:::held
    n196["Criteria of the declaration of a view<br/><small>Acceptance criteria</small>"]:::held
    n197["A hole says what is wrong by its code<br/><small>Requirement</small>"]:::held
    n198["Criteria of the code of a hole<br/><small>Acceptance criteria</small>"]:::held
    n199["Produces only the intermediate format<br/><small>Requirement</small>"]:::held
    n200["Criteria of the intermediate format<br/><small>Acceptance criteria</small>"]:::held
    n201["The resolution does not depend on the order<br/><small>Requirement</small>"]:::held
    n202["Criteria of the resolution in any order<br/><small>Acceptance criteria</small>"]:::held
    n203["Same input, same answer<br/><small>Requirement</small>"]:::held
    n204["Criteria of the same answer<br/><small>Acceptance criteria</small>"]:::held
    n205["Kinds and views that can be trusted<br/><small>Goal</small>"]:::neutral
    n206["Without evidence, the status is unknown<br/><small>Requirement</small>"]:::held
    n207["Criteria of the status without evidence<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph libraries["Trame · Libraries"]
    n208["What belongs to a library<br/><small>Requirement</small>"]:::held
    n209["Criteria of what belongs to a library<br/><small>Acceptance criteria</small>"]:::held
    n210["Names of a library's releases<br/><small>Decision</small>"]:::neutral
    n211["A release is settled<br/><small>Requirement</small>"]:::held
    n212["Criteria of a settled release<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph messages["Trame · Messages"]
    n213["Messages of an advance<br/><small>Message catalog</small>"]:::neutral
    n214["Messages of the commands<br/><small>Message catalog</small>"]:::neutral
    n215["Messages of the compiler<br/><small>Message catalog</small>"]:::neutral
    n216["A catalog counts in its language<br/><small>Architecture decision</small>"]:::held
    n217["Messages of the drivers<br/><small>Message catalog</small>"]:::neutral
    n218["Words of Trame's views<br/><small>Message catalog</small>"]:::neutral
    n219["Words of the kinds<br/><small>Message catalog</small>"]:::neutral
    n220["Language<br/><small>Decision</small>"]:::neutral
    n221["Messages of the laws<br/><small>Message catalog</small>"]:::neutral
    n222["Messages of the outputs<br/><small>Message catalog</small>"]:::neutral
    n223["Messages of the platform<br/><small>Message catalog</small>"]:::neutral
    n224["Messages of the scenarios<br/><small>Message catalog</small>"]:::neutral
    n225["Messages of the views<br/><small>Message catalog</small>"]:::neutral
    n226["Words of the views<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Trame · Packages"]
    n227["Grammar of Bash<br/><small>Package</small>"]:::held
    n228["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n229["Grammar of CSS<br/><small>Package</small>"]:::held
    n230["The renderers of documents<br/><small>Package</small>"]:::neutral
    n231["esbuild<br/><small>Package</small>"]:::held
    n232["The commands every project runs<br/><small>Package</small>"]:::neutral
    n233["Grammar of HCL<br/><small>Package</small>"]:::held
    n234["Grammar of HTML<br/><small>Package</small>"]:::held
    n235["The judgment<br/><small>Package</small>"]:::neutral
    n236["The questions of the machine<br/><small>Package</small>"]:::neutral
    n237["Types of Node.js<br/><small>Package</small>"]:::held
    n238["npm's lockfile<br/><small>Standard</small>"]:::neutral
    n239["Audit of the packages<br/><small>Decision</small>"]:::neutral
    n240["The people of the repository<br/><small>Package</small>"]:::neutral
    n241["The standard library<br/><small>Package</small>"]:::neutral
    n242["tsx<br/><small>Package</small>"]:::held
    n243["Grammar of TypeScript<br/><small>Package</small>"]:::held
    n244["TypeScript<br/><small>Package</small>"]:::held
    n245["Order of versions<br/><small>Function</small>"]:::held
    n246["web-tree-sitter<br/><small>Package</small>"]:::held
    n247["Grammar of YAML<br/><small>Package</small>"]:::held
  end
  subgraph page["Trame · The page"]
    n248["Bundle of the page<br/><small>Decision</small>"]:::neutral
    n249["How the engine makes a page<br/><small>Technical choice</small>"]:::held
    n250["The page's program<br/><small>Decision</small>"]:::neutral
    n251["The page is the library's<br/><small>Architecture decision</small>"]:::held
  end
  subgraph platform["Trame · Platform"]
    n252["Amendments go in the sources<br/><small>Technical choice</small>"]:::held
    n253["The TypeScript compiler reads the declarations<br/><small>Technical choice</small>"]:::held
    n254["System files, for reading<br/><small>Implementation</small>"]:::unknown
    n255["Trees on disk<br/><small>Implementation</small>"]:::unknown
    n256["System files, for writing<br/><small>Implementation</small>"]:::unknown
    n257["Each origin its source<br/><small>Technical choice</small>"]:::held
    n258["Where the engine's own files are<br/><small>Decision</small>"]:::neutral
    n259["The engine's own files sit beside its code<br/><small>Technical choice</small>"]:::held
    n260["esbuild<br/><small>Implementation</small>"]:::unknown
    n261["esbuild bundles the page's program<br/><small>Technical choice</small>"]:::unknown
    n262["Example process<br/><small>Function</small>"]:::held
    n263["Example project<br/><small>Decision</small>"]:::neutral
    n264["Scenarios write in memory, over the disk<br/><small>Technical choice</small>"]:::held
    n265["Scenarios run in memory<br/><small>Technical choice</small>"]:::held
    n266["Amendments in place<br/><small>Implementation</small>"]:::held
    n267["Lines shown on an exit in test<br/><small>Decision</small>"]:::neutral
    n268["Packages by their local path<br/><small>Implementation</small>"]:::held
    n269["Packages from the local registry<br/><small>Implementation</small>"]:::held
    n270["Where the local registry is<br/><small>Decision</small>"]:::neutral
    n271["Files in memory, over the disk<br/><small>Implementation</small>"]:::held
    n272["Temporary directories in memory<br/><small>Decision</small>"]:::neutral
    n273["Terminal in memory<br/><small>Function</small>"]:::held
    n274["Command line<br/><small>Implementation</small>"]:::held
    n275["SHA-256 hashes<br/><small>Implementation</small>"]:::held
    n276["On a machine, Node.js reads, writes and runs<br/><small>Technical choice</small>"]:::unknown
    n277["Node paths<br/><small>Implementation</small>"]:::held
    n278["NodePlatform<br/><small>Technical choice</small>"]:::held
    n279["Node process<br/><small>Implementation</small>"]:::unknown
    n280["Node programs<br/><small>Implementation</small>"]:::unknown
    n281["Node terminal<br/><small>Implementation</small>"]:::unknown
    n282["No installer in test<br/><small>Implementation</small>"]:::held
    n283["No registry in test<br/><small>Function</small>"]:::held
    n284["npm installs<br/><small>Implementation</small>"]:::unknown
    n285["npm's reports<br/><small>Implementation</small>"]:::unknown
    n286["The sources of the origins are chosen<br/><small>Architecture decision</small>"]:::held
    n287["The sources of each origin<br/><small>Port</small>"]:::neutral
    n288["Packages by their origin<br/><small>Implementation</small>"]:::held
    n289["Each package comes from where its reference says<br/><small>Technical choice</small>"]:::held
    n290["TypeScript compiler<br/><small>Implementation</small>"]:::held
    n291["Results kept in the process<br/><small>Implementation</small>"]:::held
    n292["A run is kept while what it reads is as it was<br/><small>Technical choice</small>"]:::held
    n293["Runs kept in the process<br/><small>Implementation</small>"]:::held
    n294["In the scenarios, runs are kept in the process<br/><small>Technical choice</small>"]:::held
    n295["On a machine, runs are kept on disk<br/><small>Technical choice</small>"]:::unknown
    n296["Runs kept on disk<br/><small>Implementation</small>"]:::unknown
    n297["Stopped clock<br/><small>Function</small>"]:::held
    n298["System clock<br/><small>Implementation</small>"]:::unknown
    n299["Day of the scenarios<br/><small>Decision</small>"]:::neutral
    n300["Time of the scenarios<br/><small>Decision</small>"]:::neutral
    n301["Trame's prelude<br/><small>Implementation</small>"]:::held
    n302["tree-sitter reads the bodies<br/><small>Technical choice</small>"]:::held
    n303["tsx loader<br/><small>Implementation</small>"]:::held
    n304["tsx runs TypeScript<br/><small>Technical choice</small>"]:::held
    n305["Runner of TypeScript<br/><small>Decision</small>"]:::neutral
    n306["tree-sitter in WebAssembly<br/><small>Implementation</small>"]:::held
  end
  subgraph principles["Trame · Principles"]
    n307["Who acts is declared<br/><small>Architecture decision</small>"]:::held
    n308["An amendment sits beside the value it changes<br/><small>Architecture decision</small>"]:::held
    n309["A change to a node is a claim<br/><small>Architecture decision</small>"]:::held
    n310["Trame runs the commands libraries offer<br/><small>Architecture decision</small>"]:::unknown
    n311["The data a product carries is a dataset<br/><small>Architecture decision</small>"]:::held
    n312["A product is delivered by a node of the graph<br/><small>Architecture decision</small>"]:::held
    n313["The engine: a graph like any product's<br/><small>Architecture decision</small>"]:::held
    n314["The engine is a provider, for Trame too<br/><small>Architecture decision</small>"]:::unknown
    n315["Every choice is a strategy of its domain<br/><small>Architecture decision</small>"]:::held
    n316["A literal in a body is an error<br/><small>Architecture decision</small>"]:::held
    n317["Evidence is sealed<br/><small>Architecture decision</small>"]:::held
    n318["Generations: frozen engines<br/><small>Architecture decision</small>"]:::held
    n319["The graph is written in TypeScript<br/><small>Architecture decision</small>"]:::held
    n320["The graph: the description of a product<br/><small>Architecture decision</small>"]:::held
    n321["The source carries the history<br/><small>Architecture decision</small>"]:::held
    n322["A key is made of its parts<br/><small>Architecture decision</small>"]:::held
    n323["A library is a Trame project, imported by path<br/><small>Architecture decision</small>"]:::held
    n324["A library is imported by its name<br/><small>Architecture decision</small>"]:::held
    n325["Every question of the machine is an add-on<br/><small>Architecture decision</small>"]:::unknown
    n326["Code holds no hidden decision<br/><small>Architecture decision</small>"]:::held
    n327["The prelude and the compiler know no kind of node<br/><small>Architecture decision</small>"]:::held
    n328["A literal in a kind or a view is an error<br/><small>Architecture decision</small>"]:::held
    n329["One output for each reader<br/><small>Architecture decision</small>"]:::held
    n330["The traversal API is the only way to read the graph<br/><small>Architecture decision</small>"]:::held
    n331["A package is used by its name<br/><small>Architecture decision</small>"]:::held
    n332["What a command does is played in memory first<br/><small>Architecture decision</small>"]:::held
    n333["The prelude: the runtime of the language<br/><small>Architecture decision</small>"]:::held
    n334["A run is kept while what it reads is as it was<br/><small>Architecture decision</small>"]:::unknown
    n335["Trame's SDLC runs with std's tooling<br/><small>Architecture decision</small>"]:::unknown
    n336["A version ships through the graph<br/><small>Architecture decision</small>"]:::unknown
    n337["A technology is chosen in one node<br/><small>Architecture decision</small>"]:::unknown
    n338["Trame builds Trame<br/><small>Architecture decision</small>"]:::held
    n339["An undecided value blocks; it does not crash<br/><small>Architecture decision</small>"]:::held
    n340["Without evidence, a status is unknown<br/><small>Architecture decision</small>"]:::held
    n341["Kinds and views: the vocabulary, as reviewed files<br/><small>Architecture decision</small>"]:::held
    n342["The words are in catalogs<br/><small>Architecture decision</small>"]:::held
  end
  subgraph product["Trame · Product"]
    n343["Candidate dates<br/><small>Decision</small>"]:::neutral
    n344["Claim sets<br/><small>Decision</small>"]:::neutral
    n345["A specification that runs<br/><small>Goal</small>"]:::neutral
    n346["A technology is changed in one node<br/><small>Goal</small>"]:::neutral
    n347["Nodes drawn per kind<br/><small>Decision</small>"]:::neutral
    n348["Owners drawn at random<br/><small>Decision</small>"]:::neutral
    n349["Values drawn by the laws<br/><small>Decision</small>"]:::neutral
    n350["Sort problems by severity<br/><small>Requirement</small>"]:::held
    n351["Criteria of the sort by severity<br/><small>Acceptance criteria</small>"]:::held
    n352["A single source of truth<br/><small>Goal</small>"]:::neutral
    n353["Every choice is a strategy of its domain<br/><small>Goal</small>"]:::neutral
    n354["Values drawn by the laws of a structure<br/><small>Decision</small>"]:::neutral
    n355["What is generic is written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Trame · Releases"]
    n356["Generation 1<br/><small>Release</small>"]:::neutral
    n357["Generation 10<br/><small>Release</small>"]:::neutral
    n358["Generation 100<br/><small>Release</small>"]:::neutral
    n359["Generation 101<br/><small>Release</small>"]:::neutral
    n360["Generation 102<br/><small>Release</small>"]:::neutral
    n361["Generation 103<br/><small>Release</small>"]:::neutral
    n362["Generation 104<br/><small>Release</small>"]:::neutral
    n363["Generation 105<br/><small>Release</small>"]:::neutral
    n364["Generation 106<br/><small>Release</small>"]:::neutral
    n365["Generation 107<br/><small>Release</small>"]:::neutral
    n366["Generation 108<br/><small>Release</small>"]:::neutral
    n367["Generation 109<br/><small>Release</small>"]:::neutral
    n368["Generation 11<br/><small>Release</small>"]:::neutral
    n369["Generation 110<br/><small>Release</small>"]:::neutral
    n370["Generation 111<br/><small>Release</small>"]:::neutral
    n371["Generation 112<br/><small>Release</small>"]:::neutral
    n372["Generation 113<br/><small>Release</small>"]:::neutral
    n373["Generation 114<br/><small>Release</small>"]:::neutral
    n374["Generation 115<br/><small>Release</small>"]:::neutral
    n375["Generation 116<br/><small>Release</small>"]:::neutral
    n376["Generation 117<br/><small>Release</small>"]:::neutral
    n377["Generation 118<br/><small>Release</small>"]:::neutral
    n378["Generation 119<br/><small>Release</small>"]:::neutral
    n379["Generation 12<br/><small>Release</small>"]:::neutral
    n380["Generation 120<br/><small>Release</small>"]:::neutral
    n381["Generation 121<br/><small>Release</small>"]:::neutral
    n382["Generation 122<br/><small>Release</small>"]:::neutral
    n383["Generation 123<br/><small>Release</small>"]:::neutral
    n384["Generation 124<br/><small>Release</small>"]:::neutral
    n385["Generation 125<br/><small>Release</small>"]:::neutral
    n386["Generation 126<br/><small>Release</small>"]:::neutral
    n387["Generation 127<br/><small>Release</small>"]:::neutral
    n388["Generation 128<br/><small>Release</small>"]:::neutral
    n389["Generation 129<br/><small>Release</small>"]:::neutral
    n390["Generation 13<br/><small>Release</small>"]:::neutral
    n391["Generation 130<br/><small>Release</small>"]:::neutral
    n392["Generation 131<br/><small>Release</small>"]:::neutral
    n393["Generation 132<br/><small>Release</small>"]:::neutral
    n394["Generation 133<br/><small>Release</small>"]:::neutral
    n395["Generation 134<br/><small>Release</small>"]:::neutral
    n396["Generation 135<br/><small>Release</small>"]:::neutral
    n397["Generation 136<br/><small>Release</small>"]:::neutral
    n398["Generation 137<br/><small>Release</small>"]:::neutral
    n399["Generation 138<br/><small>Release</small>"]:::neutral
    n400["Generation 139<br/><small>Release</small>"]:::neutral
    n401["Generation 14<br/><small>Release</small>"]:::neutral
    n402["Generation 140<br/><small>Release</small>"]:::neutral
    n403["Generation 141<br/><small>Release</small>"]:::neutral
    n404["Generation 142<br/><small>Release</small>"]:::neutral
    n405["Generation 143<br/><small>Release</small>"]:::neutral
    n406["Generation 144<br/><small>Release</small>"]:::neutral
    n407["Generation 145<br/><small>Release</small>"]:::neutral
    n408["Generation 146<br/><small>Release</small>"]:::neutral
    n409["Generation 147<br/><small>Release</small>"]:::neutral
    n410["Generation 148<br/><small>Release</small>"]:::neutral
    n411["Generation 149<br/><small>Release</small>"]:::neutral
    n412["Generation 15<br/><small>Release</small>"]:::neutral
    n413["Generation 150<br/><small>Release</small>"]:::neutral
    n414["Generation 151<br/><small>Release</small>"]:::neutral
    n415["Generation 152<br/><small>Release</small>"]:::neutral
    n416["Generation 153<br/><small>Release</small>"]:::neutral
    n417["Generation 154<br/><small>Release</small>"]:::neutral
    n418["Generation 16<br/><small>Release</small>"]:::neutral
    n419["Generation 17<br/><small>Release</small>"]:::neutral
    n420["Generation 18<br/><small>Release</small>"]:::neutral
    n421["Generation 19<br/><small>Release</small>"]:::neutral
    n422["Generation 2<br/><small>Release</small>"]:::neutral
    n423["Generation 20<br/><small>Release</small>"]:::neutral
    n424["Generation 21<br/><small>Release</small>"]:::neutral
    n425["Generation 22<br/><small>Release</small>"]:::neutral
    n426["Generation 23<br/><small>Release</small>"]:::neutral
    n427["Generation 24<br/><small>Release</small>"]:::neutral
    n428["Generation 25<br/><small>Release</small>"]:::neutral
    n429["Generation 26<br/><small>Release</small>"]:::neutral
    n430["Generation 27<br/><small>Release</small>"]:::neutral
    n431["Generation 28<br/><small>Release</small>"]:::neutral
    n432["Generation 29<br/><small>Release</small>"]:::neutral
    n433["Generation 3<br/><small>Release</small>"]:::neutral
    n434["Generation 30<br/><small>Release</small>"]:::neutral
    n435["Generation 31<br/><small>Release</small>"]:::neutral
    n436["Generation 32<br/><small>Release</small>"]:::neutral
    n437["Generation 33<br/><small>Release</small>"]:::neutral
    n438["Generation 34<br/><small>Release</small>"]:::neutral
    n439["Generation 35<br/><small>Release</small>"]:::neutral
    n440["Generation 36<br/><small>Release</small>"]:::neutral
    n441["Generation 37<br/><small>Release</small>"]:::neutral
    n442["Generation 38<br/><small>Release</small>"]:::neutral
    n443["Generation 39<br/><small>Release</small>"]:::neutral
    n444["Generation 4<br/><small>Release</small>"]:::neutral
    n445["Generation 40<br/><small>Release</small>"]:::neutral
    n446["Generation 41<br/><small>Release</small>"]:::neutral
    n447["Generation 42<br/><small>Release</small>"]:::neutral
    n448["Generation 43<br/><small>Release</small>"]:::neutral
    n449["Generation 44<br/><small>Release</small>"]:::neutral
    n450["Generation 45<br/><small>Release</small>"]:::neutral
    n451["Generation 46<br/><small>Release</small>"]:::neutral
    n452["Generation 47<br/><small>Release</small>"]:::neutral
    n453["Generation 48<br/><small>Release</small>"]:::neutral
    n454["Generation 49<br/><small>Release</small>"]:::neutral
    n455["Generation 5<br/><small>Release</small>"]:::neutral
    n456["Generation 50<br/><small>Release</small>"]:::neutral
    n457["Generation 51<br/><small>Release</small>"]:::neutral
    n458["Generation 52<br/><small>Release</small>"]:::neutral
    n459["Generation 53<br/><small>Release</small>"]:::neutral
    n460["Generation 54<br/><small>Release</small>"]:::neutral
    n461["Generation 55<br/><small>Release</small>"]:::neutral
    n462["Generation 56<br/><small>Release</small>"]:::neutral
    n463["Generation 57<br/><small>Release</small>"]:::neutral
    n464["Generation 58<br/><small>Release</small>"]:::neutral
    n465["Generation 59<br/><small>Release</small>"]:::neutral
    n466["Generation 6<br/><small>Release</small>"]:::neutral
    n467["Generation 60<br/><small>Release</small>"]:::neutral
    n468["Generation 61<br/><small>Release</small>"]:::neutral
    n469["Generation 62<br/><small>Release</small>"]:::neutral
    n470["Generation 63<br/><small>Release</small>"]:::neutral
    n471["Generation 64<br/><small>Release</small>"]:::neutral
    n472["Generation 65<br/><small>Release</small>"]:::neutral
    n473["Generation 66<br/><small>Release</small>"]:::neutral
    n474["Generation 67<br/><small>Release</small>"]:::neutral
    n475["Generation 68<br/><small>Release</small>"]:::neutral
    n476["Generation 69<br/><small>Release</small>"]:::neutral
    n477["Generation 7<br/><small>Release</small>"]:::neutral
    n478["Generation 70<br/><small>Release</small>"]:::neutral
    n479["Generation 71<br/><small>Release</small>"]:::neutral
    n480["Generation 72<br/><small>Release</small>"]:::neutral
    n481["Generation 73<br/><small>Release</small>"]:::neutral
    n482["Generation 74<br/><small>Release</small>"]:::neutral
    n483["Generation 75<br/><small>Release</small>"]:::neutral
    n484["Generation 76<br/><small>Release</small>"]:::neutral
    n485["Generation 77<br/><small>Release</small>"]:::neutral
    n486["Generation 78<br/><small>Release</small>"]:::neutral
    n487["Generation 79<br/><small>Release</small>"]:::neutral
    n488["Generation 8<br/><small>Release</small>"]:::neutral
    n489["Generation 80<br/><small>Release</small>"]:::neutral
    n490["Generation 81<br/><small>Release</small>"]:::neutral
    n491["Generation 82<br/><small>Release</small>"]:::neutral
    n492["Generation 83<br/><small>Release</small>"]:::neutral
    n493["Generation 84<br/><small>Release</small>"]:::neutral
    n494["Generation 85<br/><small>Release</small>"]:::neutral
    n495["Generation 86<br/><small>Release</small>"]:::neutral
    n496["Generation 87<br/><small>Release</small>"]:::neutral
    n497["Generation 88<br/><small>Release</small>"]:::neutral
    n498["Generation 89<br/><small>Release</small>"]:::neutral
    n499["Generation 9<br/><small>Release</small>"]:::neutral
    n500["Generation 90<br/><small>Release</small>"]:::neutral
    n501["Generation 91<br/><small>Release</small>"]:::neutral
    n502["Generation 92<br/><small>Release</small>"]:::neutral
    n503["Generation 93<br/><small>Release</small>"]:::neutral
    n504["Generation 94<br/><small>Release</small>"]:::neutral
    n505["Generation 95<br/><small>Release</small>"]:::neutral
    n506["Generation 96<br/><small>Release</small>"]:::neutral
    n507["Generation 97<br/><small>Release</small>"]:::neutral
    n508["Generation 98<br/><small>Release</small>"]:::neutral
    n509["Generation 99<br/><small>Release</small>"]:::neutral
  end
  subgraph rendering["Trame · Rendering"]
    n510["The formats of a command's documents<br/><small>Technical choice</small>"]:::held
    n511["Documents in Markdown<br/><small>Technical choice</small>"]:::held
    n512["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n513["Kinds and views say what; renderers say how<br/><small>Architecture decision</small>"]:::held
    n514["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n515["The page in HTML<br/><small>Technical choice</small>"]:::held
    n516["Trame's documents, rendered by the library of documents<br/><small>Architecture decision</small>"]:::held
    n517["Figures in the terminal, as text<br/><small>Technical choice</small>"]:::held
    n518["The terminal in plain text<br/><small>Technical choice</small>"]:::held
  end
  subgraph scenarios["Trame · Scenarios"]
    n519["Add-ons, in the order chosen<br/><small>Scenario</small>"]:::held
    n520["What an audience asks is written before the body<br/><small>Scenario</small>"]:::held
    n521["An entry point for callers to identify, in the example<br/><small>Decision</small>"]:::neutral
    n522["A body amended runs amended<br/><small>Scenario</small>"]:::held
    n523["A day an amendment of a body is in force<br/><small>Decision</small>"]:::neutral
    n524["Each branch classed by what decides it<br/><small>Scenario</small>"]:::held
    n525["Branches to class<br/><small>Decision</small>"]:::neutral
    n526["The described engine compiles the example<br/><small>Scenario</small>"]:::held
    n527["The documents write in the decided language<br/><small>Scenario</small>"]:::held
    n528["How the documents write what they show, checked<br/><small>Decision</small>"]:::neutral
    n529["EngineReckons<br/><small>Scenario</small>"]:::held
    n530["Shape of the example<br/><small>Decision</small>"]:::neutral
    n531["C7: the example plays signing in and being admitted (SignedInDrivers), and the rules that guard a reservation (GuardedByRules)<br/><small>Amendment</small>"]:::neutral
    n532["Expected differences on the example<br/><small>Decision</small>"]:::neutral
    n533["The names the sample add-ons give, and the order a choice gives them in: the second first.<br/><small>Decision</small>"]:::neutral
    n534["The first sample add-on<br/><small>Function</small>"]:::held
    n535["The graph as before<br/><small>Scenario</small>"]:::held
    n536["An entry point guarded by rules, in the example<br/><small>Decision</small>"]:::neutral
    n537["The rules that guard an entry point are built with it<br/><small>Scenario</small>"]:::held
    n538["What the scenario of the judgment answers<br/><small>Decision</small>"]:::neutral
    n539["A project judges harder, never softer<br/><small>Scenario</small>"]:::held
    n540["The laws of the kinds hold<br/><small>Scenario</small>"]:::held
    n541["What the engine's reckoning is checked with<br/><small>Decision</small>"]:::neutral
    n542["A sample extension point<br/><small>Port</small>"]:::neutral
    n543["The sample add-ons, second first<br/><small>Technical choice</small>"]:::held
    n544["The second sample add-on<br/><small>Function</small>"]:::held
  end
  subgraph sdlc["Trame · SDLC"]
    n545["Advance<br/><small>Entry point</small>"]:::held
    n546["A generation advanced in one command<br/><small>Scenario</small>"]:::held
    n547["Who advances, and what changes<br/><small>Decision</small>"]:::neutral
    n548["Set the repository's settings<br/><small>Entry point</small>"]:::held
    n549["The decisions of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n550["The rules of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n551["GitHub merges once it holds, asked in a session<br/><small>Technical choice</small>"]:::unknown
    n552["GitHub merges once it holds, asked by its command line<br/><small>Technical choice</small>"]:::unknown
    n553["The candidate is checked by programs<br/><small>Obligation</small>"]:::neutral
    n554["The candidate plays the laws<br/><small>Check</small>"]:::unknown
    n555["The candidate runs on the machine<br/><small>Check</small>"]:::unknown
    n556["The commands Trame takes from std<br/><small>Technical choice</small>"]:::held
    n557["The commands Trame takes from libs/commands<br/><small>Technical choice</small>"]:::unknown
    n558["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n559["The candidate engine<br/><small>Artefact</small>"]:::unknown
    n560["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n561["The engine is verified<br/><small>Obligation</small>"]:::neutral
    n562["How a generation is made<br/><small>Policy</small>"]:::neutral
    n563["The graph page<br/><small>Artefact</small>"]:::held
    n564["How the graph page is opened<br/><small>Decision</small>"]:::neutral
    n565["The graph page opens<br/><small>Check</small>"]:::held
    n566["What the scenario of the graph page shows<br/><small>Decision</small>"]:::neutral
    n567["What the graph page is asked<br/><small>Function</small>"]:::held
    n568["How a generation advances<br/><small>Decision</small>"]:::neutral
    n569["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n570["The language serves what it says<br/><small>Obligation</small>"]:::neutral
    n571["The machine has what Trame needs<br/><small>Check</small>"]:::unknown
    n572["How the repository merges into main<br/><small>Decision</small>"]:::neutral
    n573["D2, decided on 4 and 5 December: the repository's site is published on GitHub Pages by its workflow (SiteWorkflow)<br/><small>Amendment</small>"]:::neutral
    n574["C7: libs/access is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n575["Trame's maintainers<br/><small>Role</small>"]:::neutral
    n576["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n577["How a change merges<br/><small>Policy</small>"]:::neutral
    n578["The next generation<br/><small>Shipment</small>"]:::unknown
    n579["One site, made from the graphs<br/><small>Architecture decision</small>"]:::unknown
    n580["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
    n581["Open the graph page<br/><small>Entry point</small>"]:::held
    n582["Trame's settings, as std's commands read them<br/><small>Scenario</small>"]:::held
    n583["The machines Trame runs on<br/><small>Decision</small>"]:::neutral
    n584["What the machine runs, for Trame<br/><small>Function</small>"]:::unknown
    n585["How a version is carried across Trame's repository<br/><small>Function</small>"]:::held
    n586["How Trame's pull requests are opened<br/><small>Function</small>"]:::held
    n587["Trame's settings in the scenarios<br/><small>Technical choice</small>"]:::held
    n588["How Trame's site is made<br/><small>Function</small>"]:::held
    n589["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n590["trame plan runs in the engine<br/><small>Check</small>"]:::unknown
    n591["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n592["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n593["Read the repository's settings<br/><small>Entry point</small>"]:::held
    n594["The repository's projects<br/><small>Decision</small>"]:::neutral
    n595["C7: libs/access is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n596["The repository is read from GitHub<br/><small>Check</small>"]:::unknown
    n597["The repository left by hand, in the scenario<br/><small>Decision</small>"]:::neutral
    n598["The repository as decided<br/><small>Shipment</small>"]:::unknown
    n599["The repository's work on a machine<br/><small>Technical choice</small>"]:::unknown
    n600["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n601["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n602["The SDLC on the machine<br/><small>Technical choice</small>"]:::unknown
    n603["What the programs of Trame's SDLC say<br/><small>Message catalog</small>"]:::neutral
    n604["How the repository is set<br/><small>Policy</small>"]:::neutral
    n605["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
    n606["The repository's site<br/><small>Artefact</small>"]:::unknown
    n607["The way of the site<br/><small>Policy</small>"]:::neutral
    n608["The site Trame takes from std<br/><small>Technical choice</small>"]:::held
    n609["When the site is made on GitHub<br/><small>Decision</small>"]:::neutral
    n610["C7: libs/access is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n611["The site on GitHub Pages<br/><small>Shipment</small>"]:::unknown
    n612["What the repository's site holds<br/><small>Decision</small>"]:::neutral
    n613["The site's workflow<br/><small>Artefact</small>"]:::unknown
    n614["The engine<br/><small>Artefact</small>"]:::unknown
    n615["Trame's repository<br/><small>Decision</small>"]:::neutral
    n616["Trame's SDLC<br/><small>Component</small>"]:::neutral
    n617["What the machine must also have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph shipping["Trame · Shipping"]
    n618["The fingerprint of a program<br/><small>Decision</small>"]:::neutral
    n619["Who a program is given<br/><small>Function</small>"]:::held
    n620["Evidence of the SDLC<br/><small>Function</small>"]:::held
    n621["Evidence sealed by attribution<br/><small>Technical choice</small>"]:::held
    n622["The plan of a run elsewhere<br/><small>Function</small>"]:::held
    n623["Ship only what holds<br/><small>Requirement</small>"]:::held
    n624["Criteria of shipping only what holds<br/><small>Acceptance criteria</small>"]:::held
    n625["Where the SDLC's evidence is kept<br/><small>Decision</small>"]:::neutral
  end
  subgraph standards["Trame · Standards"]
    n626["tree-sitter API<br/><small>Standard</small>"]:::neutral
    n627["TypeScript compiler API<br/><small>Standard</small>"]:::neutral
  end
  subgraph syntax["Trame · Syntax"]
    n628["What the engine's analyses answer<br/><small>Decision</small>"]:::neutral
    n629["What a check answered by a query reads<br/><small>Decision</small>"]:::neutral
    n630["Checks of a body<br/><small>Function</small>"]:::held
    n631["Captures<br/><small>Standard</small>"]:::neutral
    n632["Categories of literals<br/><small>Decision</small>"]:::neutral
    n633["How a literal is shown<br/><small>Decision</small>"]:::neutral
    n634["Roles of a literal<br/><small>Message catalog</small>"]:::neutral
    n635["tree-sitter says what it keeps aside<br/><small>Architecture decision</small>"]:::held
    n636["Every language is read alike, with tree-sitter<br/><small>Architecture decision</small>"]:::held
    n637["std's languages, read by the engine<br/><small>Technical choice</small>"]:::held
    n638["Syntax reader<br/><small>Function</small>"]:::held
  end
  subgraph terraform["Trame · Terraform"]
    n639["Attribute<br/><small>Syntax element</small>"]:::held
    n640["Comment<br/><small>Syntax element</small>"]:::held
    n641["Text<br/><small>Syntax element</small>"]:::held
    n642["HCL<br/><small>Standard</small>"]:::neutral
    n643["Value<br/><small>Syntax element</small>"]:::held
    n644["Module call<br/><small>Syntax element</small>"]:::held
    n645["Terraform<br/><small>Language</small>"]:::held
    n646["Checks of a Terraform module<br/><small>Function</small>"]:::held
    n647["What Terraform's resources may do<br/><small>Decision</small>"]:::neutral
    n648["Terraform modules<br/><small>Standard</small>"]:::neutral
    n649["Terraform's types<br/><small>Standard</small>"]:::neutral
    n650["Terraform writer<br/><small>Function</small>"]:::held
  end
  subgraph typescript["Trame · TypeScript"]
    n651["Names of a program<br/><small>Decision</small>"]:::neutral
    n652["TypeScript writer<br/><small>Function</small>"]:::held
  end
  n29 -->|Deployed in| n12
  n29 -->|Deployed in| n28
  n29 -->|Depends on| n4
  n32 -->|Serves| n353
  n32 -->|Depends on| n36
  n32 -->|Depends on| n34
  n35 -->|Serves| n353
  n35 -->|Applied by| n33
  n35 -->|Applied by| n36
  n35 -->|Applied by| n34
  n35 -->|Applied by| n32
  n37 -->|Serves| n345
  n37 -->|Applied by| n38
  n38 -->|In| n1
  n38 -->|Serves| n346
  n39 -->|Verifies| n103
  n39 -->|Verifies| n94
  n39 -->|In| n28
  n39 -->|Depends on| n103
  n39 -->|Depends on| n31
  n39 -->|Depends on| n19
  n39 -->|Depends on| n17
  n39 -->|Depends on| n120
  n39 -->|Depends on| n625
  n39 -->|Depends on| n40
  n39 -->|Depends on| n124
  n39 -->|Depends on| n224
  n41 -->|Verifies| n84
  n41 -->|Verifies| n154
  n41 -->|In| n28
  n41 -->|Depends on| n84
  n41 -->|Depends on| n20
  n41 -->|Depends on| n31
  n41 -->|Depends on| n27
  n41 -->|Depends on| n19
  n41 -->|Depends on| n17
  n41 -->|Depends on| n120
  n41 -->|Depends on| n5
  n41 -->|Depends on| n7
  n41 -->|Depends on| n124
  n41 -->|Depends on| n213
  n41 -->|Depends on| n42
  n41 -->|Depends on| n224
  n45 -->|Verifies| n638
  n45 -->|Verifies| n630
  n45 -->|Verifies| n306
  n45 -->|In| n28
  n45 -->|Depends on| n638
  n45 -->|Depends on| n630
  n45 -->|Depends on| n46
  n45 -->|Depends on| n217
  n45 -->|Depends on| n224
  n47 -->|Verifies| n274
  n47 -->|Verifies| n273
  n47 -->|In| n28
  n47 -->|Depends on| n4
  n47 -->|Depends on| n27
  n47 -->|Depends on| n124
  n47 -->|Depends on| n82
  n47 -->|Depends on| n223
  n47 -->|Depends on| n224
  n48 -->|Verifies| n87
  n48 -->|Verifies| n88
  n48 -->|Verifies| n148
  n48 -->|Verifies| n652
  n48 -->|Verifies| n650
  n48 -->|Verifies| n185
  n48 -->|Verifies| n297
  n48 -->|In| n28
  n48 -->|Depends on| n87
  n48 -->|Depends on| n31
  n48 -->|Depends on| n27
  n48 -->|Depends on| n124
  n48 -->|Depends on| n120
  n48 -->|Depends on| n44
  n48 -->|Depends on| n117
  n48 -->|Depends on| n214
  n48 -->|Depends on| n224
  n49 -->|Verifies| n108
  n49 -->|In| n28
  n49 -->|Depends on| n108
  n49 -->|Depends on| n20
  n49 -->|Depends on| n31
  n49 -->|Depends on| n124
  n49 -->|Depends on| n44
  n49 -->|Depends on| n75
  n49 -->|Depends on| n224
  n50 -->|Verifies| n102
  n50 -->|In| n28
  n50 -->|Depends on| n102
  n50 -->|Depends on| n31
  n50 -->|Depends on| n27
  n50 -->|Depends on| n19
  n50 -->|Depends on| n17
  n50 -->|Depends on| n120
  n50 -->|Depends on| n124
  n50 -->|Depends on| n214
  n50 -->|Depends on| n224
  n51 -->|Verifies| n92
  n51 -->|Verifies| n169
  n51 -->|Verifies| n293
  n51 -->|Verifies| n131
  n51 -->|Verifies| n132
  n51 -->|Verifies| n136
  n51 -->|Verifies| n143
  n51 -->|Verifies| n138
  n51 -->|Verifies| n140
  n51 -->|Verifies| n141
  n51 -->|Verifies| n142
  n51 -->|Verifies| n139
  n51 -->|Verifies| n137
  n51 -->|In| n28
  n51 -->|Depends on| n92
  n51 -->|Depends on| n20
  n51 -->|Depends on| n27
  n51 -->|Depends on| n133
  n51 -->|Depends on| n124
  n51 -->|Depends on| n214
  n51 -->|Depends on| n224
  n52 -->|Verifies| n99
  n52 -->|Verifies| n166
  n52 -->|Verifies| n152
  n52 -->|Verifies| n176
  n52 -->|In| n28
  n52 -->|Depends on| n99
  n52 -->|Depends on| n124
  n52 -->|Depends on| n120
  n52 -->|Depends on| n224
  n53 -->|Verifies| n93
  n53 -->|Verifies| n620
  n53 -->|In| n28
  n53 -->|Depends on| n93
  n53 -->|Depends on| n620
  n53 -->|Depends on| n7
  n53 -->|Depends on| n19
  n53 -->|Depends on| n17
  n53 -->|Depends on| n120
  n53 -->|Depends on| n3
  n53 -->|Depends on| n40
  n53 -->|Depends on| n70
  n53 -->|Depends on| n224
  n54 -->|Verifies| n103
  n54 -->|Verifies| n94
  n54 -->|In| n28
  n54 -->|Depends on| n103
  n54 -->|Depends on| n31
  n54 -->|Depends on| n19
  n54 -->|Depends on| n17
  n54 -->|Depends on| n120
  n54 -->|Depends on| n625
  n54 -->|Depends on| n70
  n54 -->|Depends on| n124
  n54 -->|Depends on| n224
  n55 -->|Verifies| n95
  n55 -->|In| n28
  n55 -->|Depends on| n95
  n55 -->|Depends on| n74
  n55 -->|Depends on| n224
  n56 -->|Verifies| n96
  n56 -->|In| n28
  n56 -->|Depends on| n96
  n56 -->|Depends on| n31
  n56 -->|Depends on| n124
  n56 -->|Depends on| n224
  n57 -->|Verifies| n150
  n57 -->|Verifies| n168
  n57 -->|In| n28
  n57 -->|Depends on| n150
  n57 -->|Depends on| n20
  n57 -->|Depends on| n19
  n57 -->|Depends on| n3
  n57 -->|Depends on| n76
  n57 -->|Depends on| n70
  n57 -->|Depends on| n620
  n57 -->|Depends on| n7
  n57 -->|Depends on| n224
  n58 -->|Verifies| n111
  n58 -->|In| n28
  n58 -->|Depends on| n111
  n58 -->|Depends on| n150
  n58 -->|Depends on| n175
  n58 -->|Depends on| n19
  n58 -->|Depends on| n27
  n58 -->|Depends on| n124
  n58 -->|Depends on| n214
  n58 -->|Depends on| n224
  n59 -->|Verifies| n90
  n59 -->|Verifies| n100
  n59 -->|Verifies| n97
  n59 -->|In| n28
  n59 -->|Depends on| n90
  n59 -->|Depends on| n97
  n59 -->|Depends on| n20
  n59 -->|Depends on| n27
  n59 -->|Depends on| n124
  n59 -->|Depends on| n70
  n59 -->|Depends on| n224
  n60 -->|Verifies| n106
  n60 -->|Verifies| n183
  n60 -->|Verifies| n269
  n60 -->|In| n28
  n60 -->|Depends on| n106
  n60 -->|Depends on| n20
  n60 -->|Depends on| n31
  n60 -->|Depends on| n27
  n60 -->|Depends on| n19
  n60 -->|Depends on| n17
  n60 -->|Depends on| n120
  n60 -->|Depends on| n76
  n60 -->|Depends on| n70
  n60 -->|Depends on| n124
  n60 -->|Depends on| n224
  n60 -->|Depends on| n625
  n61 -->|Verifies| n113
  n61 -->|Verifies| n288
  n61 -->|Verifies| n268
  n61 -->|Verifies| n282
  n61 -->|In| n28
  n61 -->|Depends on| n113
  n61 -->|Depends on| n20
  n61 -->|Depends on| n31
  n61 -->|Depends on| n5
  n61 -->|Depends on| n19
  n61 -->|Depends on| n17
  n61 -->|Depends on| n120
  n61 -->|Depends on| n76
  n61 -->|Depends on| n70
  n61 -->|Depends on| n124
  n61 -->|Depends on| n224
  n61 -->|Depends on| n119
  n62 -->|Verifies| n89
  n62 -->|Verifies| n283
  n62 -->|In| n28
  n62 -->|Depends on| n89
  n62 -->|Depends on| n20
  n62 -->|Depends on| n31
  n62 -->|Depends on| n27
  n62 -->|Depends on| n76
  n62 -->|Depends on| n124
  n62 -->|Depends on| n224
  n62 -->|Depends on| n239
  n63 -->|Verifies| n112
  n63 -->|Verifies| n288
  n63 -->|Verifies| n268
  n63 -->|In| n28
  n63 -->|Depends on| n112
  n63 -->|Depends on| n20
  n63 -->|Depends on| n31
  n63 -->|Depends on| n19
  n63 -->|Depends on| n17
  n63 -->|Depends on| n120
  n63 -->|Depends on| n76
  n63 -->|Depends on| n124
  n63 -->|Depends on| n224
  n64 -->|Verifies| n101
  n64 -->|In| n28
  n64 -->|Depends on| n101
  n64 -->|Depends on| n99
  n64 -->|Depends on| n124
  n64 -->|Depends on| n224
  n65 -->|Verifies| n91
  n65 -->|Verifies| n130
  n65 -->|In| n28
  n65 -->|Depends on| n91
  n65 -->|Depends on| n20
  n65 -->|Depends on| n31
  n65 -->|Depends on| n76
  n65 -->|Depends on| n70
  n65 -->|Depends on| n124
  n65 -->|Depends on| n224
  n67 -->|Verifies| n619
  n67 -->|In| n28
  n67 -->|Depends on| n619
  n67 -->|Depends on| n66
  n67 -->|Depends on| n124
  n67 -->|Depends on| n224
  n68 -->|Verifies| n90
  n68 -->|Verifies| n100
  n68 -->|Verifies| n97
  n68 -->|Verifies| n107
  n68 -->|In| n28
  n68 -->|Depends on| n90
  n68 -->|Depends on| n97
  n68 -->|Depends on| n100
  n68 -->|Depends on| n99
  n68 -->|Depends on| n20
  n68 -->|Depends on| n27
  n68 -->|Depends on| n124
  n68 -->|Depends on| n70
  n68 -->|Depends on| n214
  n68 -->|Depends on| n224
  n69 -->|Verifies| n98
  n69 -->|Verifies| n83
  n69 -->|Verifies| n110
  n69 -->|In| n28
  n69 -->|Depends on| n98
  n69 -->|Depends on| n20
  n69 -->|Depends on| n31
  n69 -->|Depends on| n19
  n69 -->|Depends on| n17
  n69 -->|Depends on| n122
  n69 -->|Depends on| n70
  n69 -->|Depends on| n124
  n69 -->|Depends on| n224
  n69 -->|Depends on| n127
  n69 -->|Depends on| n120
  n71 -->|Verifies| n98
  n71 -->|Verifies| n104
  n71 -->|Verifies| n110
  n71 -->|In| n28
  n71 -->|Depends on| n98
  n71 -->|Depends on| n20
  n71 -->|Depends on| n31
  n71 -->|Depends on| n19
  n71 -->|Depends on| n17
  n71 -->|Depends on| n120
  n71 -->|Depends on| n76
  n71 -->|Depends on| n70
  n71 -->|Depends on| n122
  n71 -->|Depends on| n181
  n71 -->|Depends on| n124
  n71 -->|Depends on| n224
  n71 -->|Depends on| n119
  n71 -->|Depends on| n127
  n72 -->|Verifies| n102
  n72 -->|Verifies| n163
  n72 -->|In| n28
  n72 -->|Depends on| n102
  n72 -->|Depends on| n7
  n72 -->|Depends on| n5
  n72 -->|Depends on| n27
  n72 -->|Depends on| n19
  n72 -->|Depends on| n17
  n72 -->|Depends on| n120
  n72 -->|Depends on| n124
  n72 -->|Depends on| n170
  n72 -->|Depends on| n43
  n72 -->|Depends on| n222
  n72 -->|Depends on| n224
  n73 -->|Verifies| n105
  n73 -->|Verifies| n269
  n73 -->|In| n28
  n73 -->|Depends on| n105
  n73 -->|Depends on| n20
  n73 -->|Depends on| n31
  n73 -->|Depends on| n124
  n73 -->|Depends on| n224
  n73 -->|Depends on| n119
  n73 -->|Depends on| n70
  n77 -->|Verifies| n109
  n77 -->|Verifies| n103
  n77 -->|Verifies| n94
  n77 -->|Verifies| n620
  n77 -->|Verifies| n171
  n77 -->|Verifies| n622
  n77 -->|Verifies| n275
  n77 -->|Verifies| n154
  n77 -->|In| n28
  n77 -->|Depends on| n109
  n77 -->|Depends on| n103
  n77 -->|Depends on| n20
  n77 -->|Depends on| n31
  n77 -->|Depends on| n27
  n77 -->|Depends on| n19
  n77 -->|Depends on| n17
  n77 -->|Depends on| n6
  n77 -->|Depends on| n7
  n77 -->|Depends on| n150
  n77 -->|Depends on| n3
  n77 -->|Depends on| n215
  n77 -->|Depends on| n120
  n77 -->|Depends on| n625
  n77 -->|Depends on| n76
  n77 -->|Depends on| n70
  n77 -->|Depends on| n124
  n77 -->|Depends on| n224
  n78 -->|Verifies| n109
  n78 -->|Verifies| n171
  n78 -->|In| n28
  n78 -->|Depends on| n109
  n78 -->|Depends on| n20
  n78 -->|Depends on| n27
  n78 -->|Depends on| n19
  n78 -->|Depends on| n17
  n78 -->|Depends on| n6
  n78 -->|Depends on| n7
  n78 -->|Depends on| n150
  n78 -->|Depends on| n3
  n78 -->|Depends on| n171
  n78 -->|Depends on| n214
  n78 -->|Depends on| n120
  n78 -->|Depends on| n625
  n78 -->|Depends on| n76
  n78 -->|Depends on| n70
  n78 -->|Depends on| n124
  n78 -->|Depends on| n224
  n79 -->|Verifies| n646
  n79 -->|In| n28
  n79 -->|Depends on| n638
  n79 -->|Depends on| n645
  n79 -->|Depends on| n646
  n79 -->|Depends on| n80
  n79 -->|Depends on| n224
  n81 -->|Verifies| n85
  n81 -->|Verifies| n86
  n81 -->|Verifies| n266
  n81 -->|In| n28
  n81 -->|Depends on| n85
  n81 -->|Depends on| n31
  n81 -->|Depends on| n19
  n81 -->|Depends on| n17
  n81 -->|Depends on| n124
  n81 -->|Depends on| n43
  n81 -->|Depends on| n224
  n83 -->|Serves| n345
  n83 -->|Depends on| n177
  n83 -->|Depends on| n214
  n84 -->|Serves| n345
  n84 -->|Part of| n29
  n84 -->|Depends on| n99
  n84 -->|Depends on| n154
  n84 -->|Depends on| n124
  n84 -->|Depends on| n120
  n84 -->|Depends on| n180
  n84 -->|Depends on| n178
  n84 -->|Depends on| n263
  n84 -->|Depends on| n299
  n84 -->|Depends on| n125
  n84 -->|Depends on| n21
  n84 -->|Depends on| n6
  n84 -->|Depends on| n5
  n84 -->|Depends on| n7
  n84 -->|Depends on| n17
  n84 -->|Depends on| n8
  n84 -->|Depends on| n155
  n84 -->|Depends on| n26
  n84 -->|Depends on| n214
  n84 -->|Depends on| n213
  n84 -->|Depends on| n181
  n84 -->|Depends on| n182
  n84 -->|Depends on| n184
  n84 -->|Depends on| n183
  n84 -->|Depends on| n3
  n84 -->|Depends on| n168
  n84 -->|Depends on| n119
  n85 -->|Serves| n352
  n85 -->|Part of| n29
  n85 -->|Depends on| n99
  n85 -->|Depends on| n86
  n85 -->|Depends on| n0
  n85 -->|Depends on| n26
  n85 -->|Depends on| n214
  n86 -->|Serves| n352
  n86 -->|Depends on| n99
  n86 -->|Depends on| n164
  n86 -->|Depends on| n18
  n86 -->|Depends on| n170
  n86 -->|Depends on| n168
  n86 -->|Depends on| n120
  n86 -->|Depends on| n17
  n86 -->|Depends on| n214
  n86 -->|Depends on| n114
  n87 -->|Serves| n345
  n87 -->|Part of| n29
  n87 -->|Depends on| n99
  n87 -->|Depends on| n88
  n87 -->|Depends on| n7
  n87 -->|Depends on| n17
  n87 -->|Depends on| n26
  n87 -->|Depends on| n214
  n88 -->|Serves| n345
  n88 -->|Depends on| n99
  n88 -->|Depends on| n148
  n88 -->|Depends on| n214
  n89 -->|Serves| n352
  n89 -->|Part of| n29
  n89 -->|Depends on| n99
  n89 -->|Depends on| n16
  n89 -->|Depends on| n239
  n89 -->|Depends on| n120
  n89 -->|Depends on| n5
  n89 -->|Depends on| n7
  n89 -->|Depends on| n17
  n89 -->|Depends on| n245
  n89 -->|Depends on| n26
  n89 -->|Depends on| n214
  n90 -->|Serves| n345
  n90 -->|Part of| n29
  n90 -->|Depends on| n124
  n90 -->|Depends on| n99
  n90 -->|Depends on| n107
  n90 -->|Depends on| n150
  n90 -->|Depends on| n175
  n90 -->|Depends on| n88
  n90 -->|Depends on| n100
  n90 -->|Depends on| n7
  n90 -->|Depends on| n17
  n90 -->|Depends on| n19
  n90 -->|Depends on| n26
  n90 -->|Depends on| n214
  n90 -->|Depends on| n86
  n90 -->|Depends on| n0
  n90 -->|Depends on| n101
  n90 -->|Depends on| n94
  n90 -->|Depends on| n93
  n90 -->|Depends on| n620
  n91 -->|Serves| n345
  n91 -->|Part of| n29
  n91 -->|Depends on| n99
  n91 -->|Depends on| n148
  n91 -->|Depends on| n88
  n91 -->|Depends on| n2
  n91 -->|Depends on| n130
  n91 -->|Depends on| n248
  n91 -->|Depends on| n129
  n91 -->|Depends on| n5
  n91 -->|Depends on| n7
  n91 -->|Depends on| n17
  n91 -->|Depends on| n26
  n91 -->|Depends on| n214
  n92 -->|Serves| n345
  n92 -->|Part of| n29
  n92 -->|Depends on| n99
  n92 -->|Depends on| n134
  n92 -->|Depends on| n26
  n92 -->|Depends on| n214
  n92 -->|Depends on| n83
  n93 -->|Serves| n623
  n93 -->|Depends on| n620
  n93 -->|Depends on| n5
  n93 -->|Depends on| n17
  n93 -->|Depends on| n214
  n94 -->|Serves| n623
  n94 -->|Depends on| n124
  n94 -->|Depends on| n620
  n94 -->|Depends on| n214
  n95 -->|Serves| n345
  n95 -->|Depends on| n30
  n96 -->|Serves| n345
  n96 -->|Part of| n29
  n96 -->|Depends on| n99
  n96 -->|Depends on| n95
  n96 -->|Depends on| n5
  n96 -->|Depends on| n7
  n96 -->|Depends on| n17
  n96 -->|Depends on| n26
  n96 -->|Depends on| n124
  n96 -->|Depends on| n214
  n97 -->|Serves| n345
  n97 -->|Part of| n29
  n97 -->|Depends on| n99
  n97 -->|Depends on| n100
  n97 -->|Depends on| n175
  n97 -->|Depends on| n26
  n97 -->|Depends on| n214
  n98 -->|Serves| n352
  n98 -->|Part of| n29
  n98 -->|Depends on| n99
  n98 -->|Depends on| n120
  n98 -->|Depends on| n168
  n98 -->|Depends on| n18
  n98 -->|Depends on| n122
  n98 -->|Depends on| n181
  n98 -->|Depends on| n5
  n98 -->|Depends on| n7
  n98 -->|Depends on| n17
  n98 -->|Depends on| n26
  n98 -->|Depends on| n214
  n98 -->|Depends on| n19
  n98 -->|Depends on| n124
  n98 -->|Depends on| n104
  n98 -->|Depends on| n119
  n98 -->|Depends on| n83
  n98 -->|Depends on| n100
  n98 -->|Depends on| n110
  n98 -->|Depends on| n154
  n99 -->|Serves| n345
  n99 -->|Depends on| n124
  n99 -->|Depends on| n150
  n99 -->|Depends on| n149
  n99 -->|Depends on| n161
  n99 -->|Depends on| n175
  n99 -->|Depends on| n163
  n99 -->|Depends on| n26
  n99 -->|Depends on| n19
  n99 -->|Depends on| n3
  n99 -->|Depends on| n350
  n99 -->|Depends on| n214
  n99 -->|Depends on| n120
  n99 -->|Depends on| n170
  n99 -->|Depends on| n100
  n99 -->|Depends on| n118
  n99 -->|Depends on| n164
  n99 -->|Depends on| n17
  n99 -->|Depends on| n5
  n99 -->|Depends on| n638
  n99 -->|Depends on| n166
  n99 -->|Depends on| n152
  n99 -->|Depends on| n176
  n99 -->|Depends on| n168
  n100 -->|Serves| n345
  n100 -->|Depends on| n177
  n100 -->|Depends on| n214
  n101 -->|Serves| n345
  n101 -->|Depends on| n250
  n101 -->|Depends on| n88
  n101 -->|Depends on| n148
  n101 -->|Depends on| n2
  n101 -->|Depends on| n130
  n101 -->|Depends on| n248
  n101 -->|Depends on| n17
  n101 -->|Depends on| n214
  n102 -->|Serves| n352
  n102 -->|Part of| n29
  n102 -->|Depends on| n99
  n102 -->|Depends on| n163
  n102 -->|Depends on| n7
  n102 -->|Depends on| n26
  n102 -->|Depends on| n214
  n103 -->|Serves| n623
  n103 -->|Part of| n29
  n103 -->|Depends on| n124
  n103 -->|Depends on| n99
  n103 -->|Depends on| n94
  n103 -->|Depends on| n620
  n103 -->|Depends on| n7
  n103 -->|Depends on| n17
  n103 -->|Depends on| n26
  n103 -->|Depends on| n214
  n104 -->|Serves| n352
  n105 -->|Serves| n352
  n105 -->|Part of| n29
  n105 -->|Depends on| n99
  n105 -->|Depends on| n120
  n105 -->|Depends on| n168
  n105 -->|Depends on| n119
  n105 -->|Depends on| n5
  n105 -->|Depends on| n6
  n105 -->|Depends on| n17
  n105 -->|Depends on| n26
  n105 -->|Depends on| n214
  n106 -->|Serves| n352
  n106 -->|Part of| n29
  n106 -->|Depends on| n99
  n106 -->|Depends on| n120
  n106 -->|Depends on| n168
  n106 -->|Depends on| n164
  n106 -->|Depends on| n211
  n106 -->|Depends on| n210
  n106 -->|Depends on| n184
  n106 -->|Depends on| n183
  n106 -->|Depends on| n5
  n106 -->|Depends on| n7
  n106 -->|Depends on| n6
  n106 -->|Depends on| n17
  n106 -->|Depends on| n8
  n106 -->|Depends on| n155
  n106 -->|Depends on| n3
  n106 -->|Depends on| n26
  n106 -->|Depends on| n214
  n106 -->|Depends on| n213
  n106 -->|Depends on| n185
  n106 -->|Depends on| n109
  n106 -->|Depends on| n124
  n107 -->|Serves| n345
  n107 -->|Depends on| n99
  n107 -->|Depends on| n175
  n107 -->|Depends on| n26
  n108 -->|Serves| n345
  n108 -->|Part of| n29
  n108 -->|Depends on| n87
  n108 -->|Depends on| n19
  n109 -->|Serves| n623
  n109 -->|Part of| n29
  n109 -->|Depends on| n124
  n109 -->|Depends on| n99
  n109 -->|Depends on| n91
  n109 -->|Depends on| n148
  n109 -->|Depends on| n88
  n109 -->|Depends on| n620
  n109 -->|Depends on| n622
  n109 -->|Depends on| n623
  n109 -->|Depends on| n2
  n109 -->|Depends on| n130
  n109 -->|Depends on| n618
  n109 -->|Depends on| n19
  n109 -->|Depends on| n100
  n109 -->|Depends on| n5
  n109 -->|Depends on| n7
  n109 -->|Depends on| n17
  n109 -->|Depends on| n26
  n109 -->|Depends on| n154
  n109 -->|Depends on| n214
  n109 -->|Depends on| n101
  n109 -->|Depends on| n638
  n109 -->|Depends on| n619
  n110 -->|Serves| n352
  n110 -->|Depends on| n127
  n110 -->|Depends on| n122
  n110 -->|Depends on| n120
  n110 -->|Depends on| n168
  n110 -->|Depends on| n104
  n110 -->|Depends on| n5
  n110 -->|Depends on| n17
  n110 -->|Depends on| n214
  n111 -->|Serves| n345
  n111 -->|Part of| n29
  n111 -->|Depends on| n99
  n111 -->|Depends on| n150
  n111 -->|Depends on| n175
  n111 -->|Depends on| n161
  n111 -->|Depends on| n26
  n111 -->|Depends on| n214
  n112 -->|Serves| n352
  n112 -->|Part of| n29
  n112 -->|Depends on| n99
  n112 -->|Depends on| n5
  n112 -->|Depends on| n7
  n112 -->|Depends on| n17
  n112 -->|Depends on| n245
  n112 -->|Depends on| n19
  n112 -->|Depends on| n124
  n112 -->|Depends on| n26
  n112 -->|Depends on| n214
  n113 -->|Serves| n352
  n113 -->|Part of| n29
  n113 -->|Depends on| n99
  n113 -->|Depends on| n120
  n113 -->|Depends on| n168
  n113 -->|Depends on| n5
  n113 -->|Depends on| n7
  n113 -->|Depends on| n119
  n113 -->|Depends on| n18
  n113 -->|Depends on| n181
  n113 -->|Depends on| n17
  n113 -->|Depends on| n15
  n113 -->|Depends on| n238
  n113 -->|Depends on| n26
  n113 -->|Depends on| n214
  n113 -->|Depends on| n19
  n113 -->|Depends on| n124
  n130 -->|Serves| n345
  n130 -->|Depends on| n13
  n130 -->|Depends on| n128
  n131 -->|Serves| n345
  n131 -->|Depends on| n214
  n132 -->|Implements| n134
  n132 -->|Depends on| n3
  n132 -->|Depends on| n131
  n132 -->|Depends on| n214
  n135 -->|Chooses| n132
  n135 -->|Chooses| n136
  n135 -->|Chooses| n143
  n135 -->|Chooses| n138
  n135 -->|Chooses| n140
  n135 -->|Chooses| n141
  n135 -->|Chooses| n142
  n135 -->|Chooses| n139
  n135 -->|Chooses| n137
  n135 -->|In| n12
  n135 -->|In| n28
  n136 -->|Implements| n134
  n136 -->|Depends on| n6
  n136 -->|Depends on| n5
  n136 -->|Depends on| n7
  n136 -->|Depends on| n17
  n136 -->|Depends on| n133
  n136 -->|Depends on| n131
  n136 -->|Depends on| n214
  n137 -->|Implements| n134
  n137 -->|Depends on| n6
  n137 -->|Depends on| n5
  n137 -->|Depends on| n7
  n137 -->|Depends on| n15
  n137 -->|Depends on| n120
  n137 -->|Depends on| n17
  n137 -->|Depends on| n131
  n137 -->|Depends on| n214
  n138 -->|Implements| n134
  n138 -->|Depends on| n6
  n138 -->|Depends on| n7
  n138 -->|Depends on| n21
  n138 -->|Depends on| n17
  n138 -->|Depends on| n133
  n138 -->|Depends on| n131
  n138 -->|Depends on| n214
  n139 -->|Implements| n134
  n139 -->|Depends on| n16
  n139 -->|Depends on| n19
  n139 -->|Depends on| n131
  n139 -->|Depends on| n214
  n140 -->|Implements| n134
  n140 -->|Depends on| n6
  n140 -->|Depends on| n7
  n140 -->|Depends on| n10
  n140 -->|Depends on| n17
  n140 -->|Depends on| n133
  n140 -->|Depends on| n131
  n140 -->|Depends on| n214
  n141 -->|Implements| n134
  n141 -->|Depends on| n131
  n141 -->|Depends on| n214
  n142 -->|Implements| n134
  n142 -->|Depends on| n3
  n142 -->|Depends on| n133
  n142 -->|Depends on| n131
  n142 -->|Depends on| n214
  n143 -->|Implements| n134
  n143 -->|Depends on| n6
  n143 -->|Depends on| n7
  n143 -->|Depends on| n19
  n143 -->|Depends on| n17
  n143 -->|Depends on| n133
  n143 -->|Depends on| n131
  n143 -->|Depends on| n214
  n144 -->|In| n12
  n144 -->|In| n24
  n144 -->|In| n28
  n144 -->|In| n1
  n144 -->|Serves| n352
  n146 -->|Serves| n352
  n146 -->|Applied by| n144
  n146 -->|Applied by| n220
  n147 -->|Serves| n352
  n148 -->|Serves| n345
  n148 -->|Depends on| n124
  n148 -->|Depends on| n120
  n148 -->|Depends on| n17
  n148 -->|Depends on| n177
  n148 -->|Depends on| n18
  n148 -->|Depends on| n185
  n148 -->|Depends on| n215
  n148 -->|Depends on| n119
  n149 -->|Serves| n345
  n149 -->|Depends on| n115
  n149 -->|Depends on| n167
  n149 -->|Depends on| n170
  n149 -->|Depends on| n18
  n149 -->|Depends on| n120
  n149 -->|Depends on| n225
  n149 -->|Depends on| n171
  n149 -->|Depends on| n124
  n150 -->|Serves| n345
  n150 -->|Depends on| n120
  n150 -->|Depends on| n350
  n150 -->|Depends on| n151
  n150 -->|Depends on| n170
  n150 -->|Depends on| n167
  n150 -->|Depends on| n13
  n150 -->|Depends on| n5
  n150 -->|Depends on| n17
  n150 -->|Depends on| n172
  n150 -->|Depends on| n168
  n150 -->|Depends on| n158
  n150 -->|Depends on| n177
  n150 -->|Depends on| n185
  n150 -->|Depends on| n18
  n150 -->|Depends on| n215
  n150 -->|Depends on| n156
  n150 -->|Depends on| n154
  n150 -->|Depends on| n10
  n150 -->|Depends on| n119
  n150 -->|Depends on| n159
  n150 -->|Depends on| n629
  n150 -->|Depends on| n628
  n150 -->|Depends on| n631
  n150 -->|Depends on| n32
  n150 -->|Depends on| n33
  n151 -->|Serves| n345
  n152 -->|Serves| n345
  n152 -->|Depends on| n124
  n152 -->|Depends on| n3
  n152 -->|Depends on| n19
  n152 -->|Depends on| n222
  n154 -->|Serves| n345
  n154 -->|Depends on| n120
  n154 -->|Depends on| n180
  n154 -->|Depends on| n168
  n154 -->|Depends on| n5
  n154 -->|Depends on| n17
  n154 -->|Depends on| n8
  n154 -->|Depends on| n155
  n156 -->|Serves| n345
  n157 -->|Serves| n345
  n158 -->|Serves| n345
  n158 -->|Depends on| n18
  n158 -->|Depends on| n215
  n158 -->|Depends on| n167
  n158 -->|Depends on| n170
  n158 -->|Depends on| n145
  n158 -->|Depends on| n157
  n158 -->|Depends on| n354
  n158 -->|Depends on| n120
  n158 -->|Depends on| n245
  n158 -->|Depends on| n147
  n158 -->|Depends on| n156
  n159 -->|Serves| n345
  n159 -->|Depends on| n350
  n159 -->|Depends on| n215
  n161 -->|Serves| n345
  n161 -->|Depends on| n9
  n161 -->|Depends on| n185
  n161 -->|Depends on| n121
  n161 -->|Depends on| n120
  n161 -->|Depends on| n347
  n161 -->|Depends on| n344
  n161 -->|Depends on| n157
  n161 -->|Depends on| n348
  n161 -->|Depends on| n349
  n161 -->|Depends on| n170
  n161 -->|Depends on| n5
  n161 -->|Depends on| n17
  n161 -->|Depends on| n168
  n161 -->|Depends on| n158
  n161 -->|Depends on| n18
  n161 -->|Depends on| n119
  n161 -->|Depends on| n221
  n161 -->|Depends on| n193
  n161 -->|Depends on| n187
  n161 -->|Depends on| n189
  n161 -->|Depends on| n197
  n161 -->|Depends on| n206
  n161 -->|Depends on| n203
  n161 -->|Depends on| n201
  n161 -->|Depends on| n191
  n162 -->|Serves| n205
  n162 -->|Applied by| n161
  n162 -->|Applied by| n175
  n163 -->|Serves| n352
  n163 -->|Depends on| n120
  n163 -->|Depends on| n170
  n163 -->|Depends on| n5
  n163 -->|Depends on| n17
  n163 -->|Depends on| n18
  n163 -->|Depends on| n222
  n164 -->|Serves| n352
  n164 -->|Depends on| n167
  n164 -->|Depends on| n18
  n164 -->|Depends on| n222
  n166 -->|Serves| n345
  n166 -->|Depends on| n120
  n166 -->|Depends on| n343
  n166 -->|Depends on| n165
  n166 -->|Depends on| n3
  n166 -->|Depends on| n164
  n166 -->|Depends on| n175
  n166 -->|Depends on| n220
  n167 -->|Serves| n345
  n167 -->|Depends on| n627
  n168 -->|Serves| n345
  n168 -->|Depends on| n120
  n168 -->|Depends on| n5
  n168 -->|Depends on| n17
  n168 -->|Depends on| n181
  n168 -->|Depends on| n18
  n168 -->|Depends on| n119
  n169 -->|Serves| n345
  n169 -->|Implements| n10
  n169 -->|Depends on| n5
  n169 -->|Depends on| n17
  n169 -->|Depends on| n8
  n169 -->|Depends on| n160
  n169 -->|Depends on| n23
  n170 -->|Serves| n345
  n170 -->|Depends on| n208
  n171 -->|Serves| n345
  n171 -->|Depends on| n214
  n172 -->|Serves| n345
  n172 -->|Depends on| n170
  n172 -->|Depends on| n174
  n172 -->|Depends on| n30
  n172 -->|Depends on| n9
  n172 -->|Depends on| n23
  n172 -->|Depends on| n8
  n172 -->|Depends on| n17
  n172 -->|Depends on| n167
  n172 -->|Depends on| n116
  n172 -->|Depends on| n215
  n172 -->|Depends on| n121
  n172 -->|Depends on| n18
  n173 -->|Serves| n352
  n173 -->|Applied by| n158
  n173 -->|Applied by| n175
  n175 -->|Serves| n345
  n175 -->|Depends on| n185
  n175 -->|Depends on| n115
  n175 -->|Depends on| n126
  n175 -->|Depends on| n120
  n175 -->|Depends on| n13
  n175 -->|Depends on| n5
  n175 -->|Depends on| n17
  n175 -->|Depends on| n18
  n175 -->|Depends on| n168
  n175 -->|Depends on| n222
  n175 -->|Depends on| n225
  n175 -->|Depends on| n195
  n175 -->|Depends on| n187
  n175 -->|Depends on| n203
  n175 -->|Depends on| n199
  n176 -->|Serves| n345
  n176 -->|Depends on| n5
  n176 -->|Depends on| n17
  n176 -->|Depends on| n120
  n176 -->|Depends on| n168
  n176 -->|Depends on| n153
  n177 -->|Serves| n345
  n177 -->|Depends on| n123
  n177 -->|Depends on| n120
  n177 -->|Depends on| n17
  n177 -->|Depends on| n18
  n177 -->|Depends on| n185
  n177 -->|Depends on| n215
  n178 -->|Refines| n345
  n179 -->|Accepts| n178
  n183 -->|Serves| n345
  n183 -->|Depends on| n184
  n185 -->|Serves| n345
  n185 -->|Depends on| n638
  n185 -->|Depends on| n630
  n185 -->|Depends on| n652
  n185 -->|Depends on| n645
  n185 -->|Depends on| n648
  n185 -->|Depends on| n650
  n185 -->|Depends on| n646
  n185 -->|Depends on| n13
  n185 -->|Depends on| n5
  n185 -->|Depends on| n17
  n185 -->|Depends on| n217
  n186 -->|Serves| n345
  n186 -->|Applied by| n185
  n187 -->|Refines| n205
  n188 -->|Accepts| n187
  n189 -->|Refines| n205
  n190 -->|Accepts| n189
  n191 -->|Refines| n205
  n192 -->|Accepts| n191
  n193 -->|Refines| n205
  n194 -->|Accepts| n193
  n195 -->|Refines| n205
  n196 -->|Accepts| n195
  n197 -->|Refines| n205
  n198 -->|Accepts| n197
  n199 -->|Refines| n205
  n200 -->|Accepts| n199
  n201 -->|Refines| n203
  n201 -->|Depends on| n203
  n202 -->|Accepts| n201
  n203 -->|Refines| n205
  n204 -->|Accepts| n203
  n206 -->|Refines| n205
  n207 -->|Accepts| n206
  n208 -->|Refines| n355
  n209 -->|Accepts| n208
  n211 -->|Refines| n355
  n212 -->|Accepts| n211
  n213 -->|Written in| n220
  n213 -->|Depends on| n220
  n214 -->|Written in| n220
  n214 -->|Depends on| n220
  n215 -->|Written in| n220
  n215 -->|Depends on| n220
  n216 -->|Serves| n352
  n216 -->|Applied by| n215
  n216 -->|Applied by| n225
  n216 -->|Applied by| n214
  n216 -->|Applied by| n224
  n216 -->|Applied by| n213
  n217 -->|Written in| n220
  n218 -->|Written in| n220
  n219 -->|Written in| n220
  n221 -->|Written in| n220
  n222 -->|Written in| n220
  n223 -->|Written in| n220
  n224 -->|Written in| n220
  n224 -->|Depends on| n220
  n225 -->|Written in| n220
  n225 -->|Depends on| n220
  n226 -->|Written in| n220
  n228 -->|Serves| n352
  n230 -->|Serves| n352
  n232 -->|Serves| n352
  n235 -->|Serves| n352
  n236 -->|Serves| n352
  n238 -->|Serves| n352
  n240 -->|Serves| n352
  n241 -->|Serves| n352
  n245 -->|Serves| n352
  n249 -->|In| n12
  n249 -->|In| n28
  n249 -->|Serves| n346
  n251 -->|Serves| n345
  n251 -->|Applied by| n249
  n252 -->|Chooses| n266
  n252 -->|In| n12
  n252 -->|In| n28
  n252 -->|Serves| n346
  n253 -->|Chooses| n290
  n253 -->|In| n12
  n253 -->|In| n28
  n253 -->|Serves| n346
  n254 -->|Implements| n5
  n255 -->|Implements| n6
  n256 -->|Implements| n7
  n257 -->|Chooses| n268
  n257 -->|Chooses| n269
  n257 -->|In| n12
  n257 -->|In| n28
  n259 -->|Chooses| n301
  n259 -->|In| n12
  n259 -->|In| n28
  n259 -->|Serves| n346
  n260 -->|Implements| n2
  n260 -->|Uses| n231
  n261 -->|Chooses| n260
  n261 -->|In| n12
  n261 -->|In| n28
  n261 -->|Serves| n346
  n262 -->|Implements| n19
  n262 -->|Implements| n21
  n262 -->|Implements| n20
  n262 -->|Depends on| n263
  n262 -->|Depends on| n17
  n262 -->|Depends on| n124
  n262 -->|Depends on| n223
  n264 -->|Chooses| n271
  n264 -->|Chooses| n282
  n264 -->|In| n28
  n264 -->|Serves| n346
  n265 -->|Chooses| n273
  n265 -->|Chooses| n297
  n265 -->|Chooses| n283
  n265 -->|Chooses| n262
  n265 -->|In| n28
  n265 -->|Serves| n346
  n266 -->|Implements| n0
  n266 -->|Depends on| n5
  n266 -->|Depends on| n7
  n268 -->|Implements| n287
  n268 -->|Depends on| n6
  n268 -->|Depends on| n7
  n268 -->|Depends on| n5
  n268 -->|Depends on| n17
  n269 -->|Implements| n287
  n269 -->|Depends on| n6
  n269 -->|Depends on| n7
  n269 -->|Depends on| n5
  n269 -->|Depends on| n17
  n269 -->|Depends on| n270
  n269 -->|Depends on| n120
  n271 -->|Implements| n5
  n271 -->|Implements| n7
  n271 -->|Implements| n6
  n271 -->|Implements| n31
  n271 -->|Depends on| n17
  n271 -->|Depends on| n272
  n271 -->|Depends on| n223
  n273 -->|Implements| n26
  n273 -->|Implements| n27
  n273 -->|Depends on| n267
  n273 -->|Depends on| n223
  n274 -->|Implements| n4
  n274 -->|Depends on| n26
  n274 -->|Depends on| n124
  n274 -->|Depends on| n118
  n274 -->|Depends on| n223
  n275 -->|Implements| n8
  n276 -->|Chooses| n254
  n276 -->|Chooses| n256
  n276 -->|Chooses| n255
  n276 -->|Chooses| n279
  n276 -->|Chooses| n280
  n276 -->|Chooses| n281
  n276 -->|Chooses| n298
  n276 -->|Chooses| n285
  n276 -->|Chooses| n284
  n276 -->|In| n12
  n276 -->|Serves| n346
  n277 -->|Implements| n17
  n278 -->|Chooses| n277
  n278 -->|Chooses| n275
  n278 -->|Chooses| n274
  n278 -->|Chooses| n291
  n278 -->|In| n12
  n278 -->|In| n28
  n278 -->|Serves| n346
  n279 -->|Implements| n19
  n279 -->|Depends on| n305
  n279 -->|Depends on| n125
  n280 -->|Implements| n21
  n280 -->|Depends on| n305
  n281 -->|Implements| n26
  n281 -->|Depends on| n223
  n282 -->|Implements| n15
  n282 -->|Depends on| n7
  n282 -->|Depends on| n17
  n282 -->|Depends on| n120
  n282 -->|Depends on| n238
  n283 -->|Implements| n16
  n284 -->|Implements| n15
  n285 -->|Implements| n16
  n286 -->|Serves| n346
  n286 -->|Applied by| n287
  n286 -->|Applied by| n257
  n286 -->|Applied by| n288
  n288 -->|Depends on| n287
  n289 -->|Chooses| n288
  n289 -->|In| n12
  n289 -->|In| n28
  n289 -->|Serves| n346
  n290 -->|Implements| n30
  n290 -->|Uses| n244
  n290 -->|Uses| n237
  n291 -->|Implements| n9
  n292 -->|Chooses| n169
  n292 -->|In| n12
  n292 -->|In| n28
  n292 -->|Serves| n346
  n293 -->|Implements| n23
  n294 -->|Chooses| n293
  n294 -->|In| n28
  n294 -->|Serves| n346
  n295 -->|Chooses| n296
  n295 -->|In| n12
  n295 -->|Serves| n346
  n296 -->|Implements| n23
  n296 -->|Depends on| n120
  n296 -->|Depends on| n258
  n296 -->|Depends on| n154
  n296 -->|Depends on| n160
  n297 -->|Implements| n3
  n297 -->|Depends on| n299
  n297 -->|Depends on| n300
  n298 -->|Implements| n3
  n298 -->|Depends on| n125
  n301 -->|Implements| n18
  n301 -->|Depends on| n258
  n302 -->|Chooses| n306
  n302 -->|In| n12
  n302 -->|In| n28
  n302 -->|Serves| n346
  n303 -->|Implements| n13
  n303 -->|Uses| n242
  n303 -->|Depends on| n18
  n303 -->|Depends on| n119
  n304 -->|Chooses| n303
  n304 -->|In| n12
  n304 -->|In| n28
  n304 -->|Serves| n346
  n306 -->|Implements| n25
  n306 -->|Uses| n246
  n306 -->|Uses| n243
  n306 -->|Uses| n234
  n306 -->|Uses| n229
  n306 -->|Uses| n227
  n306 -->|Uses| n247
  n306 -->|Depends on| n223
  n307 -->|Serves| n345
  n307 -->|Applied by| n150
  n307 -->|Applied by| n98
  n308 -->|Serves| n352
  n308 -->|Applied by| n252
  n309 -->|Serves| n352
  n309 -->|Applied by| n150
  n309 -->|Applied by| n161
  n310 -->|Serves| n355
  n310 -->|Applied by| n556
  n310 -->|Applied by| n557
  n311 -->|Serves| n352
  n311 -->|Applied by| n156
  n311 -->|Applied by| n158
  n312 -->|Serves| n345
  n312 -->|Applied by| n91
  n312 -->|Applied by| n129
  n313 -->|Serves| n345
  n313 -->|Applied by| n29
  n313 -->|Applied by| n22
  n313 -->|Applied by| n14
  n313 -->|Applied by| n11
  n314 -->|Serves| n355
  n314 -->|Applied by| n557
  n314 -->|Applied by| n637
  n315 -->|Serves| n353
  n316 -->|Serves| n352
  n316 -->|Applied by| n150
  n316 -->|Applied by| n638
  n317 -->|Serves| n345
  n317 -->|Applied by| n621
  n318 -->|Serves| n345
  n318 -->|Applied by| n84
  n318 -->|Applied by| n178
  n318 -->|Applied by| n535
  n318 -->|Applied by| n532
  n319 -->|Serves| n345
  n319 -->|Applied by| n172
  n319 -->|Applied by| n30
  n319 -->|Applied by| n116
  n320 -->|Serves| n345
  n320 -->|Applied by| n150
  n320 -->|Applied by| n149
  n321 -->|Serves| n352
  n321 -->|Applied by| n163
  n321 -->|Applied by| n102
  n322 -->|Serves| n352
  n322 -->|Applied by| n150
  n322 -->|Applied by| n149
  n322 -->|Applied by| n166
  n322 -->|Applied by| n172
  n322 -->|Applied by| n161
  n323 -->|Serves| n355
  n323 -->|Applied by| n168
  n323 -->|Applied by| n150
  n323 -->|Applied by| n149
  n323 -->|Applied by| n170
  n323 -->|Applied by| n208
  n323 -->|Applied by| n84
  n324 -->|Serves| n355
  n324 -->|Applied by| n168
  n324 -->|Applied by| n161
  n324 -->|Applied by| n113
  n324 -->|Applied by| n106
  n324 -->|Applied by| n211
  n324 -->|Applied by| n210
  n325 -->|Serves| n345
  n325 -->|Applied by| n135
  n325 -->|Applied by| n617
  n326 -->|Serves| n352
  n326 -->|Applied by| n630
  n326 -->|Applied by| n185
  n326 -->|Applied by| n150
  n326 -->|Applied by| n11
  n326 -->|Applied by| n14
  n327 -->|Serves| n345
  n327 -->|Applied by| n161
  n327 -->|Applied by| n150
  n327 -->|Applied by| n168
  n328 -->|Serves| n352
  n328 -->|Applied by| n150
  n328 -->|Applied by| n638
  n329 -->|Serves| n352
  n329 -->|Applied by| n164
  n329 -->|Applied by| n148
  n330 -->|Serves| n345
  n330 -->|Applied by| n149
  n330 -->|Applied by| n158
  n330 -->|Applied by| n175
  n330 -->|Applied by| n22
  n331 -->|Serves| n355
  n331 -->|Applied by| n168
  n331 -->|Applied by| n113
  n331 -->|Applied by| n288
  n331 -->|Applied by| n289
  n331 -->|Applied by| n84
  n331 -->|Applied by| n161
  n331 -->|Applied by| n98
  n332 -->|Serves| n345
  n332 -->|Applied by| n264
  n332 -->|Applied by| n601
  n332 -->|Applied by| n587
  n332 -->|Applied by| n543
  n333 -->|Serves| n345
  n333 -->|Applied by| n18
  n333 -->|Applied by| n121
  n333 -->|Applied by| n117
  n333 -->|Applied by| n161
  n334 -->|Serves| n345
  n334 -->|Applied by| n292
  n334 -->|Applied by| n295
  n334 -->|Applied by| n294
  n335 -->|Serves| n355
  n335 -->|Applied by| n602
  n335 -->|Applied by| n599
  n335 -->|Applied by| n552
  n335 -->|Applied by| n551
  n336 -->|Serves| n345
  n336 -->|Applied by| n109
  n336 -->|Applied by| n103
  n336 -->|Applied by| n620
  n336 -->|Applied by| n625
  n336 -->|Applied by| n623
  n336 -->|Applied by| n578
  n336 -->|Applied by| n554
  n337 -->|Serves| n346
  n337 -->|Applied by| n278
  n337 -->|Applied by| n276
  n337 -->|Applied by| n265
  n337 -->|Applied by| n261
  n337 -->|Applied by| n302
  n337 -->|Applied by| n304
  n337 -->|Applied by| n253
  n337 -->|Applied by| n259
  n337 -->|Applied by| n511
  n337 -->|Applied by| n512
  n337 -->|Applied by| n518
  n337 -->|Applied by| n517
  n337 -->|Applied by| n515
  n337 -->|Applied by| n514
  n338 -->|Serves| n345
  n338 -->|Applied by| n84
  n338 -->|Applied by| n178
  n338 -->|Applied by| n526
  n338 -->|Applied by| n535
  n338 -->|Applied by| n540
  n339 -->|Serves| n345
  n339 -->|Applied by| n150
  n339 -->|Applied by| n177
  n340 -->|Serves| n345
  n340 -->|Applied by| n161
  n340 -->|Applied by| n540
  n341 -->|Serves| n345
  n341 -->|Applied by| n161
  n341 -->|Applied by| n175
  n341 -->|Applied by| n168
  n342 -->|Serves| n352
  n342 -->|Applied by| n638
  n342 -->|Applied by| n630
  n342 -->|Applied by| n215
  n342 -->|Applied by| n217
  n342 -->|Applied by| n221
  n342 -->|Applied by| n225
  n342 -->|Applied by| n222
  n342 -->|Applied by| n214
  n342 -->|Applied by| n213
  n342 -->|Applied by| n223
  n342 -->|Applied by| n224
  n350 -->|Refines| n345
  n351 -->|Accepts| n350
  n356 -->|Releases| n29
  n357 -->|Releases| n29
  n357 -->|Assembled by| n499
  n358 -->|Releases| n29
  n358 -->|Assembled by| n509
  n359 -->|Releases| n29
  n359 -->|Assembled by| n358
  n360 -->|Releases| n29
  n360 -->|Assembled by| n359
  n361 -->|Releases| n29
  n361 -->|Assembled by| n360
  n362 -->|Releases| n29
  n362 -->|Assembled by| n361
  n363 -->|Releases| n29
  n363 -->|Assembled by| n362
  n364 -->|Releases| n29
  n364 -->|Assembled by| n363
  n365 -->|Releases| n29
  n365 -->|Assembled by| n364
  n366 -->|Releases| n29
  n366 -->|Assembled by| n365
  n367 -->|Releases| n29
  n367 -->|Assembled by| n366
  n368 -->|Releases| n29
  n368 -->|Assembled by| n357
  n369 -->|Releases| n29
  n369 -->|Assembled by| n367
  n370 -->|Releases| n29
  n370 -->|Assembled by| n369
  n371 -->|Releases| n29
  n371 -->|Assembled by| n370
  n372 -->|Releases| n29
  n372 -->|Assembled by| n371
  n373 -->|Releases| n29
  n373 -->|Assembled by| n372
  n374 -->|Releases| n29
  n374 -->|Assembled by| n373
  n375 -->|Releases| n29
  n375 -->|Assembled by| n374
  n376 -->|Releases| n29
  n376 -->|Assembled by| n375
  n377 -->|Releases| n29
  n377 -->|Assembled by| n376
  n378 -->|Releases| n29
  n378 -->|Assembled by| n377
  n379 -->|Releases| n29
  n379 -->|Assembled by| n368
  n380 -->|Releases| n29
  n380 -->|Assembled by| n378
  n381 -->|Releases| n29
  n381 -->|Assembled by| n380
  n382 -->|Releases| n29
  n382 -->|Assembled by| n381
  n383 -->|Releases| n29
  n383 -->|Assembled by| n382
  n384 -->|Releases| n29
  n384 -->|Assembled by| n383
  n385 -->|Releases| n29
  n385 -->|Assembled by| n384
  n386 -->|Releases| n29
  n386 -->|Assembled by| n385
  n387 -->|Releases| n29
  n387 -->|Assembled by| n386
  n388 -->|Releases| n29
  n388 -->|Assembled by| n387
  n389 -->|Releases| n29
  n389 -->|Assembled by| n388
  n390 -->|Releases| n29
  n390 -->|Assembled by| n379
  n391 -->|Releases| n29
  n391 -->|Assembled by| n389
  n392 -->|Releases| n29
  n392 -->|Assembled by| n391
  n393 -->|Releases| n29
  n393 -->|Assembled by| n392
  n394 -->|Releases| n29
  n394 -->|Assembled by| n393
  n395 -->|Releases| n29
  n395 -->|Assembled by| n394
  n396 -->|Releases| n29
  n396 -->|Assembled by| n395
  n397 -->|Releases| n29
  n397 -->|Assembled by| n396
  n398 -->|Releases| n29
  n398 -->|Assembled by| n397
  n399 -->|Releases| n29
  n399 -->|Assembled by| n398
  n400 -->|Releases| n29
  n400 -->|Assembled by| n399
  n401 -->|Releases| n29
  n401 -->|Assembled by| n390
  n402 -->|Releases| n29
  n402 -->|Assembled by| n400
  n403 -->|Releases| n29
  n403 -->|Assembled by| n402
  n404 -->|Releases| n29
  n404 -->|Assembled by| n403
  n405 -->|Releases| n29
  n405 -->|Assembled by| n404
  n406 -->|Releases| n29
  n406 -->|Assembled by| n405
  n407 -->|Releases| n29
  n407 -->|Assembled by| n406
  n408 -->|Releases| n29
  n408 -->|Assembled by| n407
  n409 -->|Releases| n29
  n409 -->|Assembled by| n408
  n410 -->|Releases| n29
  n410 -->|Assembled by| n409
  n411 -->|Releases| n29
  n411 -->|Assembled by| n410
  n412 -->|Releases| n29
  n412 -->|Assembled by| n401
  n413 -->|Releases| n29
  n413 -->|Assembled by| n411
  n414 -->|Releases| n29
  n414 -->|Assembled by| n413
  n415 -->|Releases| n29
  n415 -->|Assembled by| n414
  n416 -->|Releases| n29
  n416 -->|Assembled by| n415
  n417 -->|Releases| n29
  n417 -->|Assembled by| n416
  n418 -->|Releases| n29
  n418 -->|Assembled by| n412
  n419 -->|Releases| n29
  n419 -->|Assembled by| n418
  n420 -->|Releases| n29
  n420 -->|Assembled by| n419
  n421 -->|Releases| n29
  n421 -->|Assembled by| n420
  n422 -->|Releases| n29
  n422 -->|Assembled by| n356
  n423 -->|Releases| n29
  n423 -->|Assembled by| n421
  n424 -->|Releases| n29
  n424 -->|Assembled by| n423
  n425 -->|Releases| n29
  n425 -->|Assembled by| n424
  n426 -->|Releases| n29
  n426 -->|Assembled by| n425
  n427 -->|Releases| n29
  n427 -->|Assembled by| n426
  n428 -->|Releases| n29
  n428 -->|Assembled by| n427
  n429 -->|Releases| n29
  n429 -->|Assembled by| n428
  n430 -->|Releases| n29
  n430 -->|Assembled by| n429
  n431 -->|Releases| n29
  n431 -->|Assembled by| n430
  n432 -->|Releases| n29
  n432 -->|Assembled by| n431
  n433 -->|Releases| n29
  n433 -->|Assembled by| n422
  n434 -->|Releases| n29
  n434 -->|Assembled by| n432
  n435 -->|Releases| n29
  n435 -->|Assembled by| n434
  n436 -->|Releases| n29
  n436 -->|Assembled by| n435
  n437 -->|Releases| n29
  n437 -->|Assembled by| n436
  n438 -->|Releases| n29
  n438 -->|Assembled by| n437
  n439 -->|Releases| n29
  n439 -->|Assembled by| n438
  n440 -->|Releases| n29
  n440 -->|Assembled by| n439
  n441 -->|Releases| n29
  n441 -->|Assembled by| n440
  n442 -->|Releases| n29
  n442 -->|Assembled by| n441
  n443 -->|Releases| n29
  n443 -->|Assembled by| n442
  n444 -->|Releases| n29
  n444 -->|Assembled by| n433
  n445 -->|Releases| n29
  n445 -->|Assembled by| n443
  n446 -->|Releases| n29
  n446 -->|Assembled by| n445
  n447 -->|Releases| n29
  n447 -->|Assembled by| n446
  n448 -->|Releases| n29
  n448 -->|Assembled by| n447
  n449 -->|Releases| n29
  n449 -->|Assembled by| n448
  n450 -->|Releases| n29
  n450 -->|Assembled by| n449
  n451 -->|Releases| n29
  n451 -->|Assembled by| n450
  n452 -->|Releases| n29
  n452 -->|Assembled by| n451
  n453 -->|Releases| n29
  n453 -->|Assembled by| n452
  n454 -->|Releases| n29
  n454 -->|Assembled by| n453
  n455 -->|Releases| n29
  n455 -->|Assembled by| n444
  n456 -->|Releases| n29
  n456 -->|Assembled by| n454
  n457 -->|Releases| n29
  n457 -->|Assembled by| n456
  n458 -->|Releases| n29
  n458 -->|Assembled by| n457
  n459 -->|Releases| n29
  n459 -->|Assembled by| n458
  n460 -->|Releases| n29
  n460 -->|Assembled by| n459
  n461 -->|Releases| n29
  n461 -->|Assembled by| n460
  n462 -->|Releases| n29
  n462 -->|Assembled by| n461
  n463 -->|Releases| n29
  n463 -->|Assembled by| n462
  n464 -->|Releases| n29
  n464 -->|Assembled by| n463
  n465 -->|Releases| n29
  n465 -->|Assembled by| n464
  n466 -->|Releases| n29
  n466 -->|Assembled by| n455
  n467 -->|Releases| n29
  n467 -->|Assembled by| n465
  n468 -->|Releases| n29
  n468 -->|Assembled by| n467
  n469 -->|Releases| n29
  n469 -->|Assembled by| n468
  n470 -->|Releases| n29
  n470 -->|Assembled by| n469
  n471 -->|Releases| n29
  n471 -->|Assembled by| n470
  n472 -->|Releases| n29
  n472 -->|Assembled by| n471
  n473 -->|Releases| n29
  n473 -->|Assembled by| n472
  n474 -->|Releases| n29
  n474 -->|Assembled by| n473
  n475 -->|Releases| n29
  n475 -->|Assembled by| n474
  n476 -->|Releases| n29
  n476 -->|Assembled by| n475
  n477 -->|Releases| n29
  n477 -->|Assembled by| n466
  n478 -->|Releases| n29
  n478 -->|Assembled by| n476
  n479 -->|Releases| n29
  n479 -->|Assembled by| n478
  n480 -->|Releases| n29
  n480 -->|Assembled by| n479
  n481 -->|Releases| n29
  n481 -->|Assembled by| n480
  n482 -->|Releases| n29
  n482 -->|Assembled by| n481
  n483 -->|Releases| n29
  n483 -->|Assembled by| n482
  n484 -->|Releases| n29
  n484 -->|Assembled by| n483
  n485 -->|Releases| n29
  n485 -->|Assembled by| n484
  n486 -->|Releases| n29
  n486 -->|Assembled by| n485
  n487 -->|Releases| n29
  n487 -->|Assembled by| n486
  n488 -->|Releases| n29
  n488 -->|Assembled by| n477
  n489 -->|Releases| n29
  n489 -->|Assembled by| n487
  n490 -->|Releases| n29
  n490 -->|Assembled by| n489
  n491 -->|Releases| n29
  n491 -->|Assembled by| n490
  n492 -->|Releases| n29
  n492 -->|Assembled by| n491
  n493 -->|Releases| n29
  n493 -->|Assembled by| n492
  n494 -->|Releases| n29
  n494 -->|Assembled by| n493
  n495 -->|Releases| n29
  n495 -->|Assembled by| n494
  n496 -->|Releases| n29
  n496 -->|Assembled by| n495
  n497 -->|Releases| n29
  n497 -->|Assembled by| n496
  n498 -->|Releases| n29
  n498 -->|Assembled by| n497
  n499 -->|Releases| n29
  n499 -->|Assembled by| n488
  n500 -->|Releases| n29
  n500 -->|Assembled by| n498
  n501 -->|Releases| n29
  n501 -->|Assembled by| n500
  n502 -->|Releases| n29
  n502 -->|Assembled by| n501
  n503 -->|Releases| n29
  n503 -->|Assembled by| n502
  n504 -->|Releases| n29
  n504 -->|Assembled by| n503
  n505 -->|Releases| n29
  n505 -->|Assembled by| n504
  n506 -->|Releases| n29
  n506 -->|Assembled by| n505
  n507 -->|Releases| n29
  n507 -->|Assembled by| n506
  n508 -->|Releases| n29
  n508 -->|Assembled by| n507
  n509 -->|Releases| n29
  n509 -->|Assembled by| n508
  n510 -->|In| n28
  n510 -->|Serves| n346
  n511 -->|In| n12
  n511 -->|In| n28
  n511 -->|Serves| n346
  n512 -->|In| n12
  n512 -->|In| n28
  n512 -->|Serves| n346
  n513 -->|Serves| n345
  n513 -->|Applied by| n22
  n514 -->|In| n12
  n514 -->|In| n28
  n514 -->|Serves| n346
  n515 -->|In| n12
  n515 -->|In| n28
  n515 -->|Serves| n346
  n516 -->|Serves| n346
  n516 -->|Applied by| n511
  n516 -->|Applied by| n512
  n516 -->|Applied by| n518
  n516 -->|Applied by| n517
  n516 -->|Applied by| n515
  n516 -->|Applied by| n514
  n516 -->|Applied by| n510
  n517 -->|In| n12
  n517 -->|In| n28
  n517 -->|Serves| n346
  n518 -->|In| n12
  n518 -->|In| n28
  n518 -->|Serves| n346
  n519 -->|Verifies| n534
  n519 -->|Verifies| n544
  n519 -->|In| n28
  n519 -->|Depends on| n542
  n519 -->|Depends on| n533
  n519 -->|Depends on| n224
  n520 -->|Verifies| n148
  n520 -->|Verifies| n652
  n520 -->|In| n28
  n520 -->|Depends on| n150
  n520 -->|Depends on| n19
  n520 -->|Depends on| n148
  n520 -->|Depends on| n3
  n520 -->|Depends on| n521
  n520 -->|Depends on| n224
  n522 -->|Verifies| n150
  n522 -->|Verifies| n177
  n522 -->|Verifies| n148
  n522 -->|Verifies| n652
  n522 -->|In| n28
  n522 -->|Depends on| n150
  n522 -->|Depends on| n19
  n522 -->|Depends on| n148
  n522 -->|Depends on| n117
  n522 -->|Depends on| n523
  n522 -->|Depends on| n224
  n524 -->|Verifies| n32
  n524 -->|Verifies| n150
  n524 -->|Verifies| n172
  n524 -->|In| n28
  n524 -->|Depends on| n32
  n524 -->|Depends on| n525
  n524 -->|Depends on| n150
  n524 -->|Depends on| n19
  n524 -->|Depends on| n3
  n524 -->|Depends on| n224
  n526 -->|Verifies| n150
  n526 -->|Verifies| n168
  n526 -->|Verifies| n172
  n526 -->|Verifies| n177
  n526 -->|Verifies| n158
  n526 -->|Verifies| n290
  n526 -->|Verifies| n303
  n526 -->|Verifies| n301
  n526 -->|Verifies| n271
  n526 -->|Verifies| n277
  n526 -->|Verifies| n262
  n526 -->|Verifies| n291
  n526 -->|In| n28
  n526 -->|Depends on| n150
  n526 -->|Depends on| n19
  n526 -->|Depends on| n3
  n526 -->|Depends on| n530
  n526 -->|Depends on| n224
  n527 -->|Verifies| n147
  n527 -->|Verifies| n245
  n527 -->|In| n28
  n527 -->|Depends on| n147
  n527 -->|Depends on| n245
  n527 -->|Depends on| n528
  n527 -->|Depends on| n224
  n529 -->|Verifies| n151
  n529 -->|Verifies| n157
  n529 -->|Verifies| n156
  n529 -->|Verifies| n170
  n529 -->|Verifies| n167
  n529 -->|In| n28
  n529 -->|Depends on| n151
  n529 -->|Depends on| n157
  n529 -->|Depends on| n156
  n529 -->|Depends on| n170
  n529 -->|Depends on| n167
  n529 -->|Depends on| n541
  n529 -->|Depends on| n224
  n531 -->|Amends| n530
  n534 -->|Implements| n542
  n534 -->|Depends on| n533
  n535 -->|Verifies| n99
  n535 -->|Verifies| n149
  n535 -->|Verifies| n175
  n535 -->|Verifies| n164
  n535 -->|Verifies| n163
  n535 -->|Verifies| n297
  n535 -->|In| n28
  n535 -->|Depends on| n99
  n535 -->|Depends on| n532
  n535 -->|Depends on| n120
  n535 -->|Depends on| n5
  n535 -->|Depends on| n17
  n535 -->|Depends on| n19
  n535 -->|Depends on| n124
  n535 -->|Depends on| n224
  n537 -->|Verifies| n148
  n537 -->|Verifies| n652
  n537 -->|In| n28
  n537 -->|Depends on| n150
  n537 -->|Depends on| n19
  n537 -->|Depends on| n148
  n537 -->|Depends on| n3
  n537 -->|Depends on| n536
  n537 -->|Depends on| n117
  n537 -->|Depends on| n224
  n539 -->|Verifies| n159
  n539 -->|In| n28
  n539 -->|Depends on| n159
  n539 -->|Depends on| n538
  n539 -->|Depends on| n224
  n540 -->|Verifies| n161
  n540 -->|In| n28
  n540 -->|Depends on| n161
  n540 -->|Depends on| n150
  n540 -->|Depends on| n19
  n540 -->|Depends on| n3
  n540 -->|Depends on| n224
  n543 -->|Chooses| n544
  n543 -->|Chooses| n534
  n543 -->|In| n28
  n544 -->|Implements| n542
  n544 -->|Depends on| n533
  n545 -->|Serves| n345
  n545 -->|Part of| n616
  n545 -->|Depends on| n19
  n545 -->|Depends on| n120
  n545 -->|Depends on| n124
  n545 -->|Depends on| n568
  n545 -->|Depends on| n559
  n545 -->|Depends on| n651
  n545 -->|Depends on| n603
  n546 -->|Verifies| n545
  n546 -->|In| n28
  n546 -->|Depends on| n545
  n546 -->|Depends on| n20
  n546 -->|Depends on| n124
  n546 -->|Depends on| n568
  n546 -->|Depends on| n547
  n546 -->|Depends on| n651
  n546 -->|Depends on| n224
  n548 -->|Serves| n345
  n548 -->|Part of| n616
  n548 -->|Depends on| n615
  n548 -->|Depends on| n572
  n548 -->|Depends on| n603
  n549 -->|Serves| n345
  n550 -->|Serves| n345
  n551 -->|In| n24
  n552 -->|In| n12
  n553 -->|Serves| n345
  n554 -->|Checks| n559
  n554 -->|Run by| n111
  n554 -->|Signed by| n575
  n555 -->|Checks| n559
  n555 -->|Run by| n92
  n555 -->|Signed by| n575
  n555 -->|Verifies| n254
  n555 -->|Verifies| n256
  n555 -->|Verifies| n255
  n555 -->|Verifies| n279
  n555 -->|Verifies| n280
  n555 -->|Verifies| n281
  n555 -->|Verifies| n298
  n555 -->|Verifies| n285
  n555 -->|Verifies| n284
  n555 -->|Verifies| n296
  n556 -->|Chooses| n586
  n556 -->|Chooses| n585
  n556 -->|In| n12
  n556 -->|In| n24
  n556 -->|Serves| n345
  n557 -->|In| n12
  n557 -->|Serves| n345
  n558 -->|Serves| n345
  n559 -->|Produced by| n29
  n560 -->|Serves| n345
  n561 -->|Serves| n345
  n562 -->|Its obligations| n561
  n562 -->|Its obligations| n570
  n562 -->|Its obligations| n549
  n562 -->|Its obligations| n553
  n562 -->|Its obligations| n550
  n562 -->|Its obligations| n560
  n562 -->|Its obligations| n558
  n565 -->|Checks| n563
  n565 -->|Run by| n581
  n565 -->|Signed by| n575
  n567 -->|Serves| n345
  n569 -->|Ships| n614
  n569 -->|Requires| n571
  n569 -->|Requires| n590
  n569 -->|Programs assembled for| n12
  n569 -->|Follows the policy| n577
  n570 -->|Serves| n345
  n571 -->|Signed by| n575
  n571 -->|Verifies| n584
  n573 -->|Amends| n572
  n574 -->|Amends| n572
  n576 -->|Serves| n345
  n576 -->|Applied by| n589
  n577 -->|Its obligations| n561
  n577 -->|Its obligations| n550
  n578 -->|Ships| n559
  n578 -->|Ships| n563
  n578 -->|Deployed by| n84
  n578 -->|Programs assembled for| n12
  n578 -->|Follows the policy| n562
  n579 -->|Serves| n345
  n579 -->|Applied by| n588
  n579 -->|Applied by| n608
  n579 -->|Applied by| n611
  n579 -->|Applied by| n613
  n580 -->|Verifies| n581
  n580 -->|Verifies| n567
  n580 -->|In| n28
  n580 -->|Depends on| n581
  n580 -->|Depends on| n563
  n580 -->|Depends on| n567
  n580 -->|Depends on| n603
  n580 -->|Depends on| n566
  n580 -->|Depends on| n224
  n581 -->|Serves| n345
  n581 -->|Part of| n616
  n581 -->|Depends on| n563
  n581 -->|Depends on| n220
  n581 -->|Depends on| n567
  n581 -->|Depends on| n564
  n581 -->|Depends on| n603
  n582 -->|Verifies| n586
  n582 -->|Verifies| n585
  n582 -->|Verifies| n588
  n582 -->|In| n28
  n582 -->|Depends on| n606
  n582 -->|Depends on| n612
  n582 -->|Depends on| n615
  n582 -->|Depends on| n572
  n582 -->|Depends on| n594
  n582 -->|Depends on| n120
  n582 -->|Depends on| n124
  n582 -->|Depends on| n299
  n582 -->|Depends on| n224
  n584 -->|Depends on| n583
  n585 -->|Serves| n345
  n585 -->|Depends on| n120
  n585 -->|Depends on| n122
  n585 -->|Depends on| n124
  n585 -->|Depends on| n125
  n585 -->|Depends on| n299
  n585 -->|Depends on| n594
  n586 -->|Serves| n345
  n586 -->|Depends on| n615
  n586 -->|Depends on| n572
  n586 -->|Depends on| n120
  n586 -->|Depends on| n594
  n587 -->|Chooses| n586
  n587 -->|Chooses| n585
  n587 -->|Chooses| n588
  n587 -->|In| n28
  n588 -->|Serves| n345
  n588 -->|Depends on| n606
  n588 -->|Depends on| n612
  n588 -->|Depends on| n594
  n588 -->|Depends on| n120
  n588 -->|Depends on| n124
  n589 -->|In| n12
  n589 -->|In| n24
  n590 -->|Signed by| n575
  n592 -->|Runs elsewhere| n569
  n592 -->|Its writer's settings| n591
  n593 -->|Serves| n345
  n593 -->|Part of| n616
  n593 -->|Depends on| n615
  n593 -->|Depends on| n572
  n593 -->|Depends on| n603
  n595 -->|Amends| n594
  n596 -->|Run by| n593
  n596 -->|Signed by| n575
  n598 -->|Requires| n596
  n598 -->|Deployed by| n548
  n598 -->|Programs assembled for| n12
  n598 -->|Follows the policy| n604
  n599 -->|In| n12
  n599 -->|In| n24
  n600 -->|Ships| n592
  n600 -->|Ships| n613
  n601 -->|In| n28
  n602 -->|In| n12
  n602 -->|In| n24
  n603 -->|Written in| n220
  n604 -->|Its obligations| n561
  n604 -->|Its obligations| n550
  n604 -->|Its obligations| n558
  n605 -->|Verifies| n593
  n605 -->|Verifies| n548
  n605 -->|In| n28
  n605 -->|Depends on| n593
  n605 -->|Depends on| n548
  n605 -->|Depends on| n615
  n605 -->|Depends on| n572
  n605 -->|Depends on| n597
  n605 -->|Depends on| n603
  n605 -->|Depends on| n224
  n607 -->|Its obligations| n550
  n608 -->|Chooses| n588
  n608 -->|In| n12
  n608 -->|Serves| n345
  n610 -->|Amends| n609
  n611 -->|Ships| n606
  n611 -->|Programs assembled for| n12
  n611 -->|Follows the policy| n607
  n613 -->|Runs elsewhere| n611
  n613 -->|Its writer's settings| n609
  n613 -->|Makes available, once shipped| n606
  n616 -->|Deployed in| n12
  n617 -->|Chooses| n584
  n617 -->|In| n12
  n617 -->|In| n24
  n619 -->|Serves| n345
  n619 -->|Depends on| n124
  n620 -->|Serves| n345
  n620 -->|Depends on| n120
  n620 -->|Depends on| n625
  n620 -->|Depends on| n5
  n620 -->|Depends on| n17
  n620 -->|Depends on| n8
  n620 -->|Depends on| n156
  n621 -->|In| n12
  n621 -->|In| n28
  n621 -->|Serves| n345
  n622 -->|Serves| n345
  n622 -->|Depends on| n124
  n622 -->|Depends on| n168
  n622 -->|Depends on| n120
  n622 -->|Depends on| n181
  n622 -->|Depends on| n5
  n622 -->|Depends on| n17
  n623 -->|Refines| n345
  n624 -->|Accepts| n623
  n630 -->|Serves| n345
  n630 -->|Depends on| n121
  n630 -->|Depends on| n217
  n634 -->|Written in| n220
  n635 -->|Serves| n345
  n635 -->|Applied by| n638
  n635 -->|Applied by| n25
  n636 -->|Serves| n345
  n636 -->|Applied by| n638
  n636 -->|Applied by| n630
  n636 -->|Applied by| n25
  n637 -->|In| n12
  n637 -->|In| n28
  n637 -->|Serves| n345
  n638 -->|Serves| n345
  n638 -->|Serves| n352
  n638 -->|Depends on| n25
  n638 -->|Depends on| n631
  n638 -->|Depends on| n634
  n638 -->|Depends on| n632
  n638 -->|Depends on| n633
  n638 -->|Depends on| n626
  n638 -->|Depends on| n5
  n638 -->|Depends on| n9
  n638 -->|Depends on| n23
  n638 -->|Depends on| n120
  n638 -->|Depends on| n17
  n638 -->|Depends on| n8
  n639 -->|Defined by| n642
  n639 -->|Read in| n645
  n639 -->|Depends on| n642
  n640 -->|Defined by| n642
  n640 -->|Read in| n645
  n640 -->|Depends on| n642
  n641 -->|Defined by| n642
  n641 -->|Read in| n645
  n641 -->|Depends on| n642
  n641 -->|Depends on| n645
  n643 -->|Defined by| n642
  n643 -->|Read in| n645
  n643 -->|Depends on| n642
  n643 -->|Depends on| n641
  n644 -->|Defined by| n642
  n644 -->|Read in| n645
  n644 -->|Depends on| n642
  n644 -->|Depends on| n648
  n644 -->|Depends on| n641
  n645 -->|Defined by| n642
  n645 -->|Read by| n638
  n645 -->|Uses| n233
  n646 -->|Serves| n345
  n646 -->|Depends on| n649
  n646 -->|Depends on| n642
  n646 -->|Depends on| n647
  n646 -->|Depends on| n217
  n650 -->|Serves| n345
  n650 -->|Depends on| n642
  n650 -->|Depends on| n648
  n650 -->|Depends on| n120
  n650 -->|Depends on| n640
  n650 -->|Depends on| n641
  n650 -->|Depends on| n643
  n650 -->|Depends on| n639
  n650 -->|Depends on| n644
  n650 -->|Depends on| n17
  n650 -->|Depends on| n18
  n650 -->|Depends on| n217
  n652 -->|Serves| n345
  n652 -->|Depends on| n117
  n652 -->|Depends on| n651
  n652 -->|Depends on| n123
  n652 -->|Depends on| n125
  n652 -->|Depends on| n17
  n652 -->|Depends on| n18
  n652 -->|Depends on| n217
  n22 -.->|Depends on| n18
  n629 -.->|Depends on| n631
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n531,n573,n574,n595,n610 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
