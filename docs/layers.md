# Layers

*The graph in force on 30 October 2026, ordered by distance to the goals.*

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
  subgraph browser["Trame · The page in a browser"]
    n32["Trame's page, assembled<br/><small>Architecture decision</small>"]:::unknown
    n33["The browser runs the page<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph command-scenarios["Trame · Scenarios of the commands"]
    n34["An adoption recorded<br/><small>Scenario</small>"]:::held
    n35["What an adoption is checked with<br/><small>Decision</small>"]:::neutral
    n36["An advance, in memory<br/><small>Scenario</small>"]:::held
    n37["What the engines an advance starts answer in a scenario<br/><small>Decision</small>"]:::neutral
    n38["What an amendment is checked with<br/><small>Decision</small>"]:::neutral
    n39["What the example is assembled for<br/><small>Decision</small>"]:::neutral
    n40["A body is read and checked<br/><small>Scenario</small>"]:::held
    n41["Bodies the reader is given<br/><small>Decision</small>"]:::neutral
    n42["The command line<br/><small>Scenario</small>"]:::held
    n43["A component assembled<br/><small>Scenario</small>"]:::held
    n44["A component run<br/><small>Scenario</small>"]:::held
    n45["Declarations published<br/><small>Scenario</small>"]:::held
    n46["The doctor<br/><small>Scenario</small>"]:::held
    n47["The engine's API<br/><small>Scenario</small>"]:::held
    n48["Evidence given for someone<br/><small>Scenario</small>"]:::held
    n49["An example's output written again<br/><small>Scenario</small>"]:::held
    n50["The examples of a project, met<br/><small>Scenario</small>"]:::held
    n51["A library carries kinds<br/><small>Scenario</small>"]:::held
    n52["The laws, tested by their command<br/><small>Scenario</small>"]:::held
    n53["A command of a library the project chooses<br/><small>Scenario</small>"]:::held
    n54["A library released<br/><small>Scenario</small>"]:::held
    n55["The manifest written<br/><small>Scenario</small>"]:::held
    n56["The packages audited<br/><small>Scenario</small>"]:::held
    n57["The packages upgraded<br/><small>Scenario</small>"]:::held
    n58["The example's page, as it assembles it<br/><small>Scenario</small>"]:::held
    n59["The page delivered<br/><small>Scenario</small>"]:::held
    n60["A command of the project<br/><small>Scenario</small>"]:::held
    n61["A project repaired<br/><small>Scenario</small>"]:::held
    n62["What the scenarios ask of those projects<br/><small>Decision</small>"]:::neutral
    n63["A project started<br/><small>Scenario</small>"]:::held
    n64["A published value changed<br/><small>Scenario</small>"]:::held
    n65["The registry filled<br/><small>Scenario</small>"]:::held
    n66["Declarations rewritten<br/><small>Decision</small>"]:::neutral
    n67["What a program run in a scenario answers<br/><small>Decision</small>"]:::neutral
    n68["The projects of the repository the scenarios enter<br/><small>Decision</small>"]:::neutral
    n69["Shipments run, evidence given<br/><small>Scenario</small>"]:::held
    n70["Stages shipped in order<br/><small>Scenario</small>"]:::held
    n71["A Terraform module is checked<br/><small>Scenario</small>"]:::held
    n72["Terraform modules to check<br/><small>Decision</small>"]:::neutral
    n73["A value amended<br/><small>Scenario</small>"]:::held
    n74["Views asked of the example<br/><small>Decision</small>"]:::neutral
  end
  subgraph commands["Trame · Commands"]
    n75["The add-ons of a command the engine keeps<br/><small>Function</small>"]:::held
    n76["Advance<br/><small>Entry point</small>"]:::held
    n77["Amend<br/><small>Entry point</small>"]:::held
    n78["An amendment prepared<br/><small>Function</small>"]:::held
    n79["Assemble a component<br/><small>Entry point</small>"]:::held
    n80["Assembler<br/><small>Function</small>"]:::held
    n81["Audit the packages<br/><small>Entry point</small>"]:::held
    n82["A command of the project, or a view<br/><small>Entry point</small>"]:::held
    n83["Deliver<br/><small>Entry point</small>"]:::held
    n84["Ask the machine<br/><small>Entry point</small>"]:::held
    n85["Evidence given<br/><small>Function</small>"]:::held
    n86["Rewriting an example<br/><small>Function</small>"]:::held
    n87["Examples<br/><small>Entry point</small>"]:::held
    n88["Help<br/><small>Entry point</small>"]:::held
    n89["Start a project<br/><small>Entry point</small>"]:::held
    n90["Preparation<br/><small>Function</small>"]:::held
    n91["The project's commands<br/><small>Function</small>"]:::held
    n92["The project's page<br/><small>Function</small>"]:::held
    n93["Publish<br/><small>Entry point</small>"]:::held
    n94["Record evidence<br/><small>Entry point</small>"]:::held
    n95["A module of references<br/><small>Function</small>"]:::held
    n96["Fill the registry<br/><small>Entry point</small>"]:::held
    n97["Release a version<br/><small>Entry point</small>"]:::held
    n98["Render a view<br/><small>Function</small>"]:::held
    n99["Run a component<br/><small>Entry point</small>"]:::held
    n100["Ship<br/><small>Entry point</small>"]:::held
    n101["What a project takes, written<br/><small>Function</small>"]:::held
    n102["Test the laws<br/><small>Entry point</small>"]:::held
    n103["Upgrade<br/><small>Entry point</small>"]:::held
    n104["Write the manifest<br/><small>Entry point</small>"]:::held
  end
  subgraph conventions["Trame · Conventions"]
    n105["How an amendment is named<br/><small>Decision</small>"]:::neutral
    n106["Default rank<br/><small>Decision</small>"]:::neutral
    n107["Documentation comment<br/><small>Decision</small>"]:::neutral
    n108["The frozen API<br/><small>Standard</small>"]:::neutral
    n109["The commands the engine keeps<br/><small>Decision</small>"]:::neutral
    n110["The language's names<br/><small>Decision</small>"]:::neutral
    n111["Project layout<br/><small>Decision</small>"]:::neutral
    n112["The prelude's public API<br/><small>Decision</small>"]:::neutral
    n113["How a project starts<br/><small>Decision</small>"]:::neutral
    n114["Names of steps<br/><small>Decision</small>"]:::neutral
    n115["Trame's commands<br/><small>Standard</small>"]:::neutral
    n116["Trame's environment<br/><small>Standard</small>"]:::neutral
    n117["Order of the view groups<br/><small>Decision</small>"]:::neutral
    n118["What a project takes<br/><small>Decision</small>"]:::neutral
  end
  subgraph delivery["Trame · Delivery"]
    n119["How a bundle is led<br/><small>Decision</small>"]:::neutral
    n120["Style of a delivered page<br/><small>Syntax element</small>"]:::held
    n121["The names a bundle is led by<br/><small>Function</small>"]:::held
  end
  subgraph doctor["Trame · Doctor"]
    n122["Asking<br/><small>Function</small>"]:::held
    n123["The clock gives the day<br/><small>Implementation</small>"]:::held
    n124["What the doctor writes, runs and waits for<br/><small>Decision</small>"]:::neutral
    n125["What the engine needs of the machine<br/><small>Port</small>"]:::neutral
    n126["What the engine asks the machine<br/><small>Technical choice</small>"]:::held
    n127["A file written is read back<br/><small>Implementation</small>"]:::held
    n128["The installer installs what a manifest names and writes its lockfile<br/><small>Implementation</small>"]:::held
    n129["A program runs with the engine's loader, and prints what it says<br/><small>Implementation</small>"]:::held
    n130["The registry answers about the packages<br/><small>Implementation</small>"]:::held
    n131["A run is kept, and given back until a file it read changes<br/><small>Implementation</small>"]:::held
    n132["A server listens on a port the system gives<br/><small>Implementation</small>"]:::held
    n133["The time passes<br/><small>Implementation</small>"]:::held
    n134["A directory copied is the same as the original<br/><small>Implementation</small>"]:::held
  end
  subgraph documents["Trame · Documents"]
    n135["Documents written in the library's language<br/><small>Technical choice</small>"]:::held
    n136["Settings of the documents<br/><small>Decision</small>"]:::neutral
    n137["The punctuation is the language's<br/><small>Architecture decision</small>"]:::held
    n138["Visible text<br/><small>Function</small>"]:::held
  end
  subgraph engine["Trame · Engine"]
    n139["Assembly<br/><small>Function</small>"]:::held
    n140["Compilation API<br/><small>Function</small>"]:::held
    n141["Compiler<br/><small>Function</small>"]:::held
    n142["Cycles<br/><small>Function</small>"]:::held
    n143["Date bundle<br/><small>Function</small>"]:::held
    n144["Files an editor leaves<br/><small>Decision</small>"]:::neutral
    n145["The fingerprint of an engine<br/><small>Function</small>"]:::held
    n146["Length of a fingerprint<br/><small>Decision</small>"]:::neutral
    n147["Fingerprints<br/><small>Function</small>"]:::held
    n148["Pseudo-random generator<br/><small>Function</small>"]:::held
    n149["Graph<br/><small>Function</small>"]:::held
    n150["Judged harder<br/><small>Function</small>"]:::held
    n151["What tells a project's runs apart<br/><small>Decision</small>"]:::neutral
    n152["Laws<br/><small>Function</small>"]:::held
    n153["The laws are requirements<br/><small>Architecture decision</small>"]:::held
    n154["Lock<br/><small>Function</small>"]:::held
    n155["Machine outputs<br/><small>Function</small>"]:::held
    n156["The days of history a page offers<br/><small>Decision</small>"]:::neutral
    n157["Payload<br/><small>Function</small>"]:::held
    n158["Positions<br/><small>Function</small>"]:::held
    n159["Project<br/><small>Function</small>"]:::held
    n160["The runs of a project<br/><small>Function</small>"]:::held
    n161["References<br/><small>Function</small>"]:::held
    n162["A shipment's pipeline<br/><small>Function</small>"]:::held
    n163["Static reading<br/><small>Function</small>"]:::held
    n164["The language receives the graph's values<br/><small>Architecture decision</small>"]:::held
    n165["Options of the static reading<br/><small>Decision</small>"]:::neutral
    n166["Views<br/><small>Function</small>"]:::held
    n167["Watching a project<br/><small>Function</small>"]:::held
    n168["Wiring<br/><small>Function</small>"]:::held
  end
  subgraph generations["Trame · Generations"]
    n169["Accept a candidate<br/><small>Requirement</small>"]:::held
    n170["What a candidate needs to be accepted<br/><small>Acceptance criteria</small>"]:::held
    n171["What an advance assembles<br/><small>Decision</small>"]:::neutral
    n172["The engine a project runs<br/><small>Decision</small>"]:::neutral
    n173["Generations that share the language<br/><small>Decision</small>"]:::neutral
    n174["Records of the releases<br/><small>Function</small>"]:::held
    n175["Releases of the engine<br/><small>Decision</small>"]:::neutral
  end
  subgraph languages["Trame · Languages"]
    n176["Drivers<br/><small>Function</small>"]:::held
    n177["What a writer writes is read back before it is written<br/><small>Architecture decision</small>"]:::held
  end
  subgraph laws["Trame · Laws"]
    n178["Answers without crashing<br/><small>Requirement</small>"]:::held
    n179["Criteria of the answers without crashing<br/><small>Acceptance criteria</small>"]:::held
    n180["A blocking hole has an owner<br/><small>Requirement</small>"]:::held
    n181["Criteria of the owner of a blocking hole<br/><small>Acceptance criteria</small>"]:::held
    n182["The resolution returns only what it is given<br/><small>Requirement</small>"]:::held
    n183["Criteria of the closed resolution<br/><small>Acceptance criteria</small>"]:::held
    n184["Complete declaration<br/><small>Requirement</small>"]:::held
    n185["Criteria of the complete declaration<br/><small>Acceptance criteria</small>"]:::held
    n186["Complete declaration of a view<br/><small>Requirement</small>"]:::held
    n187["Criteria of the declaration of a view<br/><small>Acceptance criteria</small>"]:::held
    n188["A hole says what is wrong by its code<br/><small>Requirement</small>"]:::held
    n189["Criteria of the code of a hole<br/><small>Acceptance criteria</small>"]:::held
    n190["Produces only the intermediate format<br/><small>Requirement</small>"]:::held
    n191["Criteria of the intermediate format<br/><small>Acceptance criteria</small>"]:::held
    n192["The resolution does not depend on the order<br/><small>Requirement</small>"]:::held
    n193["Criteria of the resolution in any order<br/><small>Acceptance criteria</small>"]:::held
    n194["Same input, same answer<br/><small>Requirement</small>"]:::held
    n195["Criteria of the same answer<br/><small>Acceptance criteria</small>"]:::held
    n196["Kinds and views that can be trusted<br/><small>Goal</small>"]:::neutral
    n197["Without evidence, the status is unknown<br/><small>Requirement</small>"]:::held
    n198["Criteria of the status without evidence<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph libraries["Trame · Libraries"]
    n199["What belongs to a library<br/><small>Requirement</small>"]:::held
    n200["Criteria of what belongs to a library<br/><small>Acceptance criteria</small>"]:::held
    n201["Names of a library's releases<br/><small>Decision</small>"]:::neutral
    n202["A release is settled<br/><small>Requirement</small>"]:::held
    n203["Criteria of a settled release<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph messages["Trame · Messages"]
    n204["Messages of an advance<br/><small>Message catalog</small>"]:::neutral
    n205["Messages of the commands<br/><small>Message catalog</small>"]:::neutral
    n206["Messages of the compiler<br/><small>Message catalog</small>"]:::neutral
    n207["A catalog counts in its language<br/><small>Architecture decision</small>"]:::held
    n208["Messages of the drivers<br/><small>Message catalog</small>"]:::neutral
    n209["Words of Trame's views<br/><small>Message catalog</small>"]:::neutral
    n210["Words of the kinds<br/><small>Message catalog</small>"]:::neutral
    n211["Language<br/><small>Decision</small>"]:::neutral
    n212["Messages of the laws<br/><small>Message catalog</small>"]:::neutral
    n213["Messages of the outputs<br/><small>Message catalog</small>"]:::neutral
    n214["Messages of the platform<br/><small>Message catalog</small>"]:::neutral
    n215["Messages of the scenarios<br/><small>Message catalog</small>"]:::neutral
    n216["Messages of the views<br/><small>Message catalog</small>"]:::neutral
    n217["Words of the views<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Trame · Packages"]
    n218["Grammar of Bash<br/><small>Package</small>"]:::unknown
    n219["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n220["Grammar of CSS<br/><small>Package</small>"]:::held
    n221["The renderers of documents<br/><small>Package</small>"]:::neutral
    n222["esbuild<br/><small>Package</small>"]:::held
    n223["The commands every project runs<br/><small>Package</small>"]:::neutral
    n224["Grammar of HCL<br/><small>Package</small>"]:::held
    n225["Grammar of HTML<br/><small>Package</small>"]:::held
    n226["The judgment<br/><small>Package</small>"]:::neutral
    n227["The questions of the machine<br/><small>Package</small>"]:::neutral
    n228["Types of Node.js<br/><small>Package</small>"]:::held
    n229["npm's lockfile<br/><small>Standard</small>"]:::neutral
    n230["Audit of the packages<br/><small>Decision</small>"]:::neutral
    n231["The people of the repository<br/><small>Package</small>"]:::neutral
    n232["The standard library<br/><small>Package</small>"]:::neutral
    n233["tsx<br/><small>Package</small>"]:::held
    n234["Grammar of TypeScript<br/><small>Package</small>"]:::held
    n235["TypeScript<br/><small>Package</small>"]:::held
    n236["Order of versions<br/><small>Function</small>"]:::held
    n237["web-tree-sitter<br/><small>Package</small>"]:::held
    n238["Grammar of YAML<br/><small>Package</small>"]:::unknown
  end
  subgraph page["Trame · The page"]
    n239["Bundle of the page<br/><small>Decision</small>"]:::neutral
    n240["How the engine makes a page<br/><small>Technical choice</small>"]:::held
    n241["The page's program<br/><small>Decision</small>"]:::neutral
    n242["The page is the library's<br/><small>Architecture decision</small>"]:::held
  end
  subgraph platform["Trame · Platform"]
    n243["Amendments go in the sources<br/><small>Technical choice</small>"]:::held
    n244["The TypeScript compiler reads the declarations<br/><small>Technical choice</small>"]:::held
    n245["System files, for reading<br/><small>Implementation</small>"]:::unknown
    n246["Trees on disk<br/><small>Implementation</small>"]:::unknown
    n247["System files, for writing<br/><small>Implementation</small>"]:::unknown
    n248["Where the engine's own files are<br/><small>Decision</small>"]:::neutral
    n249["The engine's own files sit beside its code<br/><small>Technical choice</small>"]:::held
    n250["esbuild<br/><small>Implementation</small>"]:::unknown
    n251["esbuild bundles the page's program<br/><small>Technical choice</small>"]:::unknown
    n252["Example process<br/><small>Function</small>"]:::held
    n253["Example project<br/><small>Decision</small>"]:::neutral
    n254["Scenarios write in memory, over the disk<br/><small>Technical choice</small>"]:::held
    n255["Scenarios run in memory<br/><small>Technical choice</small>"]:::held
    n256["Amendments in place<br/><small>Implementation</small>"]:::held
    n257["Lines shown on an exit in test<br/><small>Decision</small>"]:::neutral
    n258["Packages by their local path<br/><small>Implementation</small>"]:::neutral
    n259["Packages from the local registry<br/><small>Implementation</small>"]:::neutral
    n260["Where the local registry is<br/><small>Decision</small>"]:::neutral
    n261["Files in memory, over the disk<br/><small>Implementation</small>"]:::held
    n262["Temporary directories in memory<br/><small>Decision</small>"]:::neutral
    n263["Terminal in memory<br/><small>Function</small>"]:::held
    n264["Command line<br/><small>Implementation</small>"]:::held
    n265["SHA-256 hashes<br/><small>Implementation</small>"]:::held
    n266["On a machine, Node.js reads, writes and runs<br/><small>Technical choice</small>"]:::unknown
    n267["Node paths<br/><small>Implementation</small>"]:::held
    n268["NodePlatform<br/><small>Technical choice</small>"]:::held
    n269["Node process<br/><small>Implementation</small>"]:::unknown
    n270["Node programs<br/><small>Implementation</small>"]:::unknown
    n271["Node terminal<br/><small>Implementation</small>"]:::unknown
    n272["No installer in test<br/><small>Implementation</small>"]:::held
    n273["No registry in test<br/><small>Function</small>"]:::held
    n274["npm installs<br/><small>Implementation</small>"]:::unknown
    n275["npm's reports<br/><small>Implementation</small>"]:::unknown
    n276["Packages by their origin<br/><small>Implementation</small>"]:::held
    n277["Each package comes from where its reference says<br/><small>Technical choice</small>"]:::held
    n278["TypeScript compiler<br/><small>Implementation</small>"]:::held
    n279["Results kept in the process<br/><small>Implementation</small>"]:::held
    n280["A run is kept while what it reads is as it was<br/><small>Technical choice</small>"]:::held
    n281["Runs kept in the process<br/><small>Implementation</small>"]:::held
    n282["In the scenarios, runs are kept in the process<br/><small>Technical choice</small>"]:::held
    n283["On a machine, runs are kept on disk<br/><small>Technical choice</small>"]:::unknown
    n284["Runs kept on disk<br/><small>Implementation</small>"]:::unknown
    n285["Stopped clock<br/><small>Function</small>"]:::held
    n286["System clock<br/><small>Implementation</small>"]:::unknown
    n287["Day of the scenarios<br/><small>Decision</small>"]:::neutral
    n288["Time of the scenarios<br/><small>Decision</small>"]:::neutral
    n289["Trame's prelude<br/><small>Implementation</small>"]:::held
    n290["tree-sitter reads the bodies<br/><small>Technical choice</small>"]:::unknown
    n291["tsx loader<br/><small>Implementation</small>"]:::held
    n292["tsx runs TypeScript<br/><small>Technical choice</small>"]:::held
    n293["Runner of TypeScript<br/><small>Decision</small>"]:::neutral
    n294["tree-sitter in WebAssembly<br/><small>Implementation</small>"]:::unknown
  end
  subgraph principles["Trame · Principles"]
    n295["Who acts is declared<br/><small>Architecture decision</small>"]:::held
    n296["An amendment sits beside the value it changes<br/><small>Architecture decision</small>"]:::held
    n297["A change to a node is a claim<br/><small>Architecture decision</small>"]:::held
    n298["Trame runs the commands libraries offer<br/><small>Architecture decision</small>"]:::unknown
    n299["The data a product carries is a dataset<br/><small>Architecture decision</small>"]:::held
    n300["A product is delivered by a node of the graph<br/><small>Architecture decision</small>"]:::held
    n301["The engine: a graph like any product's<br/><small>Architecture decision</small>"]:::held
    n302["The engine is a provider, for Trame too<br/><small>Architecture decision</small>"]:::unknown
    n303["A literal in a body is an error<br/><small>Architecture decision</small>"]:::held
    n304["Evidence is sealed<br/><small>Architecture decision</small>"]:::held
    n305["Generations: frozen engines<br/><small>Architecture decision</small>"]:::held
    n306["The graph is written in TypeScript<br/><small>Architecture decision</small>"]:::held
    n307["The graph: the description of a product<br/><small>Architecture decision</small>"]:::held
    n308["The source carries the history<br/><small>Architecture decision</small>"]:::held
    n309["A key is made of its parts<br/><small>Architecture decision</small>"]:::held
    n310["A library is a Trame project, imported by path<br/><small>Architecture decision</small>"]:::held
    n311["A library is imported by its name<br/><small>Architecture decision</small>"]:::held
    n312["Every question of the machine is an add-on<br/><small>Architecture decision</small>"]:::unknown
    n313["Code holds no hidden decision<br/><small>Architecture decision</small>"]:::held
    n314["The prelude and the compiler know no kind of node<br/><small>Architecture decision</small>"]:::held
    n315["A literal in a kind or a view is an error<br/><small>Architecture decision</small>"]:::held
    n316["One output for each reader<br/><small>Architecture decision</small>"]:::held
    n317["The traversal API is the only way to read the graph<br/><small>Architecture decision</small>"]:::held
    n318["A package is used by its name<br/><small>Architecture decision</small>"]:::held
    n319["What a command does is played in memory first<br/><small>Architecture decision</small>"]:::held
    n320["The prelude: the runtime of the language<br/><small>Architecture decision</small>"]:::held
    n321["A run is kept while what it reads is as it was<br/><small>Architecture decision</small>"]:::unknown
    n322["Trame's SDLC runs with std's tooling<br/><small>Architecture decision</small>"]:::unknown
    n323["A version ships through the graph<br/><small>Architecture decision</small>"]:::unknown
    n324["A technology is chosen in one node<br/><small>Architecture decision</small>"]:::unknown
    n325["Trame builds Trame<br/><small>Architecture decision</small>"]:::held
    n326["An undecided value blocks; it does not crash<br/><small>Architecture decision</small>"]:::held
    n327["Without evidence, a status is unknown<br/><small>Architecture decision</small>"]:::held
    n328["Kinds and views: the vocabulary, as reviewed files<br/><small>Architecture decision</small>"]:::held
    n329["The words are in catalogs<br/><small>Architecture decision</small>"]:::held
  end
  subgraph product["Trame · Product"]
    n330["Candidate dates<br/><small>Decision</small>"]:::neutral
    n331["Claim sets<br/><small>Decision</small>"]:::neutral
    n332["A specification that runs<br/><small>Goal</small>"]:::neutral
    n333["A technology is changed in one node<br/><small>Goal</small>"]:::neutral
    n334["Nodes drawn per kind<br/><small>Decision</small>"]:::neutral
    n335["Owners drawn at random<br/><small>Decision</small>"]:::neutral
    n336["Values drawn by the laws<br/><small>Decision</small>"]:::neutral
    n337["Sort problems by severity<br/><small>Requirement</small>"]:::held
    n338["Criteria of the sort by severity<br/><small>Acceptance criteria</small>"]:::held
    n339["A single source of truth<br/><small>Goal</small>"]:::neutral
    n340["Values drawn by the laws of a structure<br/><small>Decision</small>"]:::neutral
    n341["What is generic is written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Trame · Releases"]
    n342["Generation 1<br/><small>Release</small>"]:::neutral
    n343["Generation 10<br/><small>Release</small>"]:::neutral
    n344["Generation 100<br/><small>Release</small>"]:::neutral
    n345["Generation 101<br/><small>Release</small>"]:::neutral
    n346["Generation 102<br/><small>Release</small>"]:::neutral
    n347["Generation 103<br/><small>Release</small>"]:::neutral
    n348["Generation 104<br/><small>Release</small>"]:::neutral
    n349["Generation 105<br/><small>Release</small>"]:::neutral
    n350["Generation 106<br/><small>Release</small>"]:::neutral
    n351["Generation 107<br/><small>Release</small>"]:::neutral
    n352["Generation 108<br/><small>Release</small>"]:::neutral
    n353["Generation 109<br/><small>Release</small>"]:::neutral
    n354["Generation 11<br/><small>Release</small>"]:::neutral
    n355["Generation 110<br/><small>Release</small>"]:::neutral
    n356["Generation 111<br/><small>Release</small>"]:::neutral
    n357["Generation 112<br/><small>Release</small>"]:::neutral
    n358["Generation 113<br/><small>Release</small>"]:::neutral
    n359["Generation 114<br/><small>Release</small>"]:::neutral
    n360["Generation 115<br/><small>Release</small>"]:::neutral
    n361["Generation 116<br/><small>Release</small>"]:::neutral
    n362["Generation 117<br/><small>Release</small>"]:::neutral
    n363["Generation 118<br/><small>Release</small>"]:::neutral
    n364["Generation 119<br/><small>Release</small>"]:::neutral
    n365["Generation 12<br/><small>Release</small>"]:::neutral
    n366["Generation 120<br/><small>Release</small>"]:::neutral
    n367["Generation 121<br/><small>Release</small>"]:::neutral
    n368["Generation 122<br/><small>Release</small>"]:::neutral
    n369["Generation 123<br/><small>Release</small>"]:::neutral
    n370["Generation 124<br/><small>Release</small>"]:::neutral
    n371["Generation 125<br/><small>Release</small>"]:::neutral
    n372["Generation 126<br/><small>Release</small>"]:::neutral
    n373["Generation 127<br/><small>Release</small>"]:::neutral
    n374["Generation 128<br/><small>Release</small>"]:::neutral
    n375["Generation 129<br/><small>Release</small>"]:::neutral
    n376["Generation 13<br/><small>Release</small>"]:::neutral
    n377["Generation 130<br/><small>Release</small>"]:::neutral
    n378["Generation 131<br/><small>Release</small>"]:::neutral
    n379["Generation 132<br/><small>Release</small>"]:::neutral
    n380["Generation 133<br/><small>Release</small>"]:::neutral
    n381["Generation 134<br/><small>Release</small>"]:::neutral
    n382["Generation 135<br/><small>Release</small>"]:::neutral
    n383["Generation 136<br/><small>Release</small>"]:::neutral
    n384["Generation 137<br/><small>Release</small>"]:::neutral
    n385["Generation 138<br/><small>Release</small>"]:::neutral
    n386["Generation 139<br/><small>Release</small>"]:::neutral
    n387["Generation 14<br/><small>Release</small>"]:::neutral
    n388["Generation 140<br/><small>Release</small>"]:::neutral
    n389["Generation 141<br/><small>Release</small>"]:::neutral
    n390["Generation 142<br/><small>Release</small>"]:::neutral
    n391["Generation 143<br/><small>Release</small>"]:::neutral
    n392["Generation 144<br/><small>Release</small>"]:::neutral
    n393["Generation 145<br/><small>Release</small>"]:::neutral
    n394["Generation 146<br/><small>Release</small>"]:::neutral
    n395["Generation 147<br/><small>Release</small>"]:::neutral
    n396["Generation 15<br/><small>Release</small>"]:::neutral
    n397["Generation 16<br/><small>Release</small>"]:::neutral
    n398["Generation 17<br/><small>Release</small>"]:::neutral
    n399["Generation 18<br/><small>Release</small>"]:::neutral
    n400["Generation 19<br/><small>Release</small>"]:::neutral
    n401["Generation 2<br/><small>Release</small>"]:::neutral
    n402["Generation 20<br/><small>Release</small>"]:::neutral
    n403["Generation 21<br/><small>Release</small>"]:::neutral
    n404["Generation 22<br/><small>Release</small>"]:::neutral
    n405["Generation 23<br/><small>Release</small>"]:::neutral
    n406["Generation 24<br/><small>Release</small>"]:::neutral
    n407["Generation 25<br/><small>Release</small>"]:::neutral
    n408["Generation 26<br/><small>Release</small>"]:::neutral
    n409["Generation 27<br/><small>Release</small>"]:::neutral
    n410["Generation 28<br/><small>Release</small>"]:::neutral
    n411["Generation 29<br/><small>Release</small>"]:::neutral
    n412["Generation 3<br/><small>Release</small>"]:::neutral
    n413["Generation 30<br/><small>Release</small>"]:::neutral
    n414["Generation 31<br/><small>Release</small>"]:::neutral
    n415["Generation 32<br/><small>Release</small>"]:::neutral
    n416["Generation 33<br/><small>Release</small>"]:::neutral
    n417["Generation 34<br/><small>Release</small>"]:::neutral
    n418["Generation 35<br/><small>Release</small>"]:::neutral
    n419["Generation 36<br/><small>Release</small>"]:::neutral
    n420["Generation 37<br/><small>Release</small>"]:::neutral
    n421["Generation 38<br/><small>Release</small>"]:::neutral
    n422["Generation 39<br/><small>Release</small>"]:::neutral
    n423["Generation 4<br/><small>Release</small>"]:::neutral
    n424["Generation 40<br/><small>Release</small>"]:::neutral
    n425["Generation 41<br/><small>Release</small>"]:::neutral
    n426["Generation 42<br/><small>Release</small>"]:::neutral
    n427["Generation 43<br/><small>Release</small>"]:::neutral
    n428["Generation 44<br/><small>Release</small>"]:::neutral
    n429["Generation 45<br/><small>Release</small>"]:::neutral
    n430["Generation 46<br/><small>Release</small>"]:::neutral
    n431["Generation 47<br/><small>Release</small>"]:::neutral
    n432["Generation 48<br/><small>Release</small>"]:::neutral
    n433["Generation 49<br/><small>Release</small>"]:::neutral
    n434["Generation 5<br/><small>Release</small>"]:::neutral
    n435["Generation 50<br/><small>Release</small>"]:::neutral
    n436["Generation 51<br/><small>Release</small>"]:::neutral
    n437["Generation 52<br/><small>Release</small>"]:::neutral
    n438["Generation 53<br/><small>Release</small>"]:::neutral
    n439["Generation 54<br/><small>Release</small>"]:::neutral
    n440["Generation 55<br/><small>Release</small>"]:::neutral
    n441["Generation 56<br/><small>Release</small>"]:::neutral
    n442["Generation 57<br/><small>Release</small>"]:::neutral
    n443["Generation 58<br/><small>Release</small>"]:::neutral
    n444["Generation 59<br/><small>Release</small>"]:::neutral
    n445["Generation 6<br/><small>Release</small>"]:::neutral
    n446["Generation 60<br/><small>Release</small>"]:::neutral
    n447["Generation 61<br/><small>Release</small>"]:::neutral
    n448["Generation 62<br/><small>Release</small>"]:::neutral
    n449["Generation 63<br/><small>Release</small>"]:::neutral
    n450["Generation 64<br/><small>Release</small>"]:::neutral
    n451["Generation 65<br/><small>Release</small>"]:::neutral
    n452["Generation 66<br/><small>Release</small>"]:::neutral
    n453["Generation 67<br/><small>Release</small>"]:::neutral
    n454["Generation 68<br/><small>Release</small>"]:::neutral
    n455["Generation 69<br/><small>Release</small>"]:::neutral
    n456["Generation 7<br/><small>Release</small>"]:::neutral
    n457["Generation 70<br/><small>Release</small>"]:::neutral
    n458["Generation 71<br/><small>Release</small>"]:::neutral
    n459["Generation 72<br/><small>Release</small>"]:::neutral
    n460["Generation 73<br/><small>Release</small>"]:::neutral
    n461["Generation 74<br/><small>Release</small>"]:::neutral
    n462["Generation 75<br/><small>Release</small>"]:::neutral
    n463["Generation 76<br/><small>Release</small>"]:::neutral
    n464["Generation 77<br/><small>Release</small>"]:::neutral
    n465["Generation 78<br/><small>Release</small>"]:::neutral
    n466["Generation 79<br/><small>Release</small>"]:::neutral
    n467["Generation 8<br/><small>Release</small>"]:::neutral
    n468["Generation 80<br/><small>Release</small>"]:::neutral
    n469["Generation 81<br/><small>Release</small>"]:::neutral
    n470["Generation 82<br/><small>Release</small>"]:::neutral
    n471["Generation 83<br/><small>Release</small>"]:::neutral
    n472["Generation 84<br/><small>Release</small>"]:::neutral
    n473["Generation 85<br/><small>Release</small>"]:::neutral
    n474["Generation 86<br/><small>Release</small>"]:::neutral
    n475["Generation 87<br/><small>Release</small>"]:::neutral
    n476["Generation 88<br/><small>Release</small>"]:::neutral
    n477["Generation 89<br/><small>Release</small>"]:::neutral
    n478["Generation 9<br/><small>Release</small>"]:::neutral
    n479["Generation 90<br/><small>Release</small>"]:::neutral
    n480["Generation 91<br/><small>Release</small>"]:::neutral
    n481["Generation 92<br/><small>Release</small>"]:::neutral
    n482["Generation 93<br/><small>Release</small>"]:::neutral
    n483["Generation 94<br/><small>Release</small>"]:::neutral
    n484["Generation 95<br/><small>Release</small>"]:::neutral
    n485["Generation 96<br/><small>Release</small>"]:::neutral
    n486["Generation 97<br/><small>Release</small>"]:::neutral
    n487["Generation 98<br/><small>Release</small>"]:::neutral
    n488["Generation 99<br/><small>Release</small>"]:::neutral
  end
  subgraph rendering["Trame · Rendering"]
    n489["The formats of a command's documents<br/><small>Technical choice</small>"]:::held
    n490["Documents in Markdown<br/><small>Technical choice</small>"]:::held
    n491["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n492["Kinds and views say what; renderers say how<br/><small>Architecture decision</small>"]:::held
    n493["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n494["The page in HTML<br/><small>Technical choice</small>"]:::held
    n495["Trame's documents, rendered by the library of documents<br/><small>Architecture decision</small>"]:::held
    n496["Figures in the terminal, as text<br/><small>Technical choice</small>"]:::held
    n497["The terminal in plain text<br/><small>Technical choice</small>"]:::held
  end
  subgraph scenarios["Trame · Scenarios"]
    n498["Add-ons, in the order chosen<br/><small>Scenario</small>"]:::held
    n499["A body amended runs amended<br/><small>Scenario</small>"]:::held
    n500["A day an amendment of a body is in force<br/><small>Decision</small>"]:::neutral
    n501["The described engine compiles the example<br/><small>Scenario</small>"]:::held
    n502["The documents write in the decided language<br/><small>Scenario</small>"]:::held
    n503["How the documents write what they show, checked<br/><small>Decision</small>"]:::neutral
    n504["EngineReckons<br/><small>Scenario</small>"]:::held
    n505["Shape of the example<br/><small>Decision</small>"]:::neutral
    n506["Expected differences on the example<br/><small>Decision</small>"]:::neutral
    n507["The names the sample add-ons give, and the order a choice gives them in: the second first.<br/><small>Decision</small>"]:::neutral
    n508["The first sample add-on<br/><small>Function</small>"]:::held
    n509["The graph as before<br/><small>Scenario</small>"]:::held
    n510["What the scenario of the judgment answers<br/><small>Decision</small>"]:::neutral
    n511["A project judges harder, never softer<br/><small>Scenario</small>"]:::held
    n512["The laws of the kinds hold<br/><small>Scenario</small>"]:::held
    n513["What the engine's reckoning is checked with<br/><small>Decision</small>"]:::neutral
    n514["A sample extension point<br/><small>Port</small>"]:::neutral
    n515["The sample add-ons, second first<br/><small>Technical choice</small>"]:::held
    n516["The second sample add-on<br/><small>Function</small>"]:::held
  end
  subgraph sdlc["Trame · SDLC"]
    n517["Advance<br/><small>Entry point</small>"]:::held
    n518["A generation advanced in one command<br/><small>Scenario</small>"]:::held
    n519["Who advances, and what changes<br/><small>Decision</small>"]:::neutral
    n520["Set the repository's settings<br/><small>Entry point</small>"]:::held
    n521["The decisions of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n522["The rules of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n523["GitHub merges once it holds, asked in a session<br/><small>Technical choice</small>"]:::unknown
    n524["GitHub merges once it holds, asked by its command line<br/><small>Technical choice</small>"]:::unknown
    n525["The candidate is checked by programs<br/><small>Obligation</small>"]:::neutral
    n526["The candidate plays the laws<br/><small>Check</small>"]:::unknown
    n527["The candidate runs on the machine<br/><small>Check</small>"]:::unknown
    n528["The commands Trame takes from std<br/><small>Technical choice</small>"]:::held
    n529["The commands Trame takes from libs/commands<br/><small>Technical choice</small>"]:::unknown
    n530["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n531["The candidate engine<br/><small>Artefact</small>"]:::unknown
    n532["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n533["The engine is verified<br/><small>Obligation</small>"]:::neutral
    n534["How a generation is made<br/><small>Policy</small>"]:::neutral
    n535["The graph page<br/><small>Artefact</small>"]:::unknown
    n536["How the graph page is opened<br/><small>Decision</small>"]:::neutral
    n537["The graph page opens<br/><small>Check</small>"]:::unknown
    n538["What the scenario of the graph page shows<br/><small>Decision</small>"]:::neutral
    n539["What the graph page is asked<br/><small>Function</small>"]:::held
    n540["How a generation advances<br/><small>Decision</small>"]:::neutral
    n541["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n542["The language serves what it says<br/><small>Obligation</small>"]:::neutral
    n543["The machine has what Trame needs<br/><small>Check</small>"]:::unknown
    n544["How the repository merges into main<br/><small>Decision</small>"]:::neutral
    n545["Trame's maintainers<br/><small>Role</small>"]:::neutral
    n546["How a change merges<br/><small>Policy</small>"]:::neutral
    n547["The next generation<br/><small>Shipment</small>"]:::unknown
    n548["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
    n549["Open the graph page<br/><small>Entry point</small>"]:::held
    n550["Trame's settings, as std's commands read them<br/><small>Scenario</small>"]:::held
    n551["The machines Trame runs on<br/><small>Decision</small>"]:::neutral
    n552["What the machine runs, for Trame<br/><small>Function</small>"]:::unknown
    n553["How a version is carried across Trame's repository<br/><small>Function</small>"]:::held
    n554["How Trame's pull requests are opened<br/><small>Function</small>"]:::held
    n555["Trame's settings in the scenarios<br/><small>Technical choice</small>"]:::held
    n556["trame plan runs in the engine<br/><small>Check</small>"]:::unknown
    n557["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n558["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n559["Read the repository's settings<br/><small>Entry point</small>"]:::held
    n560["The repository's projects<br/><small>Decision</small>"]:::neutral
    n561["The repository is read from GitHub<br/><small>Check</small>"]:::unknown
    n562["The repository left by hand, in the scenario<br/><small>Decision</small>"]:::neutral
    n563["The repository as decided<br/><small>Shipment</small>"]:::unknown
    n564["The repository's work on a machine<br/><small>Technical choice</small>"]:::unknown
    n565["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n566["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n567["The SDLC on the machine<br/><small>Technical choice</small>"]:::unknown
    n568["What the programs of Trame's SDLC say<br/><small>Message catalog</small>"]:::neutral
    n569["How the repository is set<br/><small>Policy</small>"]:::neutral
    n570["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
    n571["The engine<br/><small>Artefact</small>"]:::unknown
    n572["Trame's repository<br/><small>Decision</small>"]:::neutral
    n573["Trame's SDLC<br/><small>Component</small>"]:::neutral
    n574["What the machine must also have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph shipping["Trame · Shipping"]
    n575["The fingerprint of a program<br/><small>Decision</small>"]:::neutral
    n576["Evidence of the SDLC<br/><small>Function</small>"]:::held
    n577["Evidence sealed by attribution<br/><small>Technical choice</small>"]:::held
    n578["The plan of a run elsewhere<br/><small>Function</small>"]:::held
    n579["Ship only what holds<br/><small>Requirement</small>"]:::held
    n580["Criteria of shipping only what holds<br/><small>Acceptance criteria</small>"]:::held
    n581["Where the SDLC's evidence is kept<br/><small>Decision</small>"]:::neutral
  end
  subgraph standards["Trame · Standards"]
    n582["tree-sitter API<br/><small>Standard</small>"]:::neutral
    n583["TypeScript compiler API<br/><small>Standard</small>"]:::neutral
  end
  subgraph syntax["Trame · Syntax"]
    n584["What the engine's analyses answer<br/><small>Decision</small>"]:::neutral
    n585["What a check answered by a query reads<br/><small>Decision</small>"]:::neutral
    n586["Checks of a body<br/><small>Function</small>"]:::held
    n587["Captures<br/><small>Standard</small>"]:::neutral
    n588["Categories of literals<br/><small>Decision</small>"]:::neutral
    n589["How a literal is shown<br/><small>Decision</small>"]:::neutral
    n590["Roles of a literal<br/><small>Message catalog</small>"]:::neutral
    n591["tree-sitter says what it keeps aside<br/><small>Architecture decision</small>"]:::held
    n592["Every language is read alike, with tree-sitter<br/><small>Architecture decision</small>"]:::held
    n593["std's languages, read by the engine<br/><small>Technical choice</small>"]:::held
    n594["Syntax reader<br/><small>Function</small>"]:::held
  end
  subgraph terraform["Trame · Terraform"]
    n595["Attribute<br/><small>Syntax element</small>"]:::held
    n596["Comment<br/><small>Syntax element</small>"]:::held
    n597["Text<br/><small>Syntax element</small>"]:::held
    n598["HCL<br/><small>Standard</small>"]:::neutral
    n599["Value<br/><small>Syntax element</small>"]:::held
    n600["Module call<br/><small>Syntax element</small>"]:::held
    n601["Terraform<br/><small>Language</small>"]:::held
    n602["Checks of a Terraform module<br/><small>Function</small>"]:::held
    n603["What Terraform's resources may do<br/><small>Decision</small>"]:::neutral
    n604["Terraform modules<br/><small>Standard</small>"]:::neutral
    n605["Terraform's types<br/><small>Standard</small>"]:::neutral
    n606["Terraform writer<br/><small>Function</small>"]:::held
  end
  subgraph typescript["Trame · TypeScript"]
    n607["Names of a program<br/><small>Decision</small>"]:::neutral
    n608["TypeScript writer<br/><small>Function</small>"]:::held
  end
  n29 -->|Deployed in| n12
  n29 -->|Deployed in| n28
  n29 -->|Depends on| n4
  n32 -->|Serves| n332
  n32 -->|Applied by| n33
  n33 -->|In| n1
  n33 -->|Serves| n333
  n34 -->|Verifies| n94
  n34 -->|Verifies| n85
  n34 -->|In| n28
  n34 -->|Depends on| n94
  n34 -->|Depends on| n31
  n34 -->|Depends on| n19
  n34 -->|Depends on| n17
  n34 -->|Depends on| n111
  n34 -->|Depends on| n581
  n34 -->|Depends on| n35
  n34 -->|Depends on| n115
  n34 -->|Depends on| n215
  n36 -->|Verifies| n76
  n36 -->|Verifies| n145
  n36 -->|In| n28
  n36 -->|Depends on| n76
  n36 -->|Depends on| n20
  n36 -->|Depends on| n31
  n36 -->|Depends on| n27
  n36 -->|Depends on| n19
  n36 -->|Depends on| n17
  n36 -->|Depends on| n111
  n36 -->|Depends on| n5
  n36 -->|Depends on| n7
  n36 -->|Depends on| n115
  n36 -->|Depends on| n204
  n36 -->|Depends on| n37
  n36 -->|Depends on| n215
  n40 -->|Verifies| n594
  n40 -->|Verifies| n586
  n40 -->|Verifies| n294
  n40 -->|In| n28
  n40 -->|Depends on| n594
  n40 -->|Depends on| n586
  n40 -->|Depends on| n41
  n40 -->|Depends on| n208
  n40 -->|Depends on| n215
  n42 -->|Verifies| n264
  n42 -->|Verifies| n263
  n42 -->|In| n28
  n42 -->|Depends on| n4
  n42 -->|Depends on| n27
  n42 -->|Depends on| n115
  n42 -->|Depends on| n74
  n42 -->|Depends on| n214
  n42 -->|Depends on| n215
  n43 -->|Verifies| n79
  n43 -->|Verifies| n80
  n43 -->|Verifies| n139
  n43 -->|Verifies| n608
  n43 -->|Verifies| n606
  n43 -->|Verifies| n176
  n43 -->|Verifies| n285
  n43 -->|In| n28
  n43 -->|Depends on| n79
  n43 -->|Depends on| n31
  n43 -->|Depends on| n27
  n43 -->|Depends on| n115
  n43 -->|Depends on| n111
  n43 -->|Depends on| n39
  n43 -->|Depends on| n108
  n43 -->|Depends on| n205
  n43 -->|Depends on| n215
  n44 -->|Verifies| n99
  n44 -->|In| n28
  n44 -->|Depends on| n99
  n44 -->|Depends on| n20
  n44 -->|Depends on| n31
  n44 -->|Depends on| n115
  n44 -->|Depends on| n39
  n44 -->|Depends on| n67
  n44 -->|Depends on| n215
  n45 -->|Verifies| n93
  n45 -->|In| n28
  n45 -->|Depends on| n93
  n45 -->|Depends on| n31
  n45 -->|Depends on| n27
  n45 -->|Depends on| n19
  n45 -->|Depends on| n17
  n45 -->|Depends on| n111
  n45 -->|Depends on| n115
  n45 -->|Depends on| n205
  n45 -->|Depends on| n215
  n46 -->|Verifies| n84
  n46 -->|Verifies| n160
  n46 -->|Verifies| n281
  n46 -->|Verifies| n122
  n46 -->|Verifies| n123
  n46 -->|Verifies| n127
  n46 -->|Verifies| n134
  n46 -->|Verifies| n129
  n46 -->|Verifies| n131
  n46 -->|Verifies| n132
  n46 -->|Verifies| n133
  n46 -->|Verifies| n130
  n46 -->|Verifies| n128
  n46 -->|In| n28
  n46 -->|Depends on| n84
  n46 -->|Depends on| n20
  n46 -->|Depends on| n27
  n46 -->|Depends on| n124
  n46 -->|Depends on| n115
  n46 -->|Depends on| n205
  n46 -->|Depends on| n215
  n47 -->|Verifies| n90
  n47 -->|Verifies| n157
  n47 -->|Verifies| n143
  n47 -->|Verifies| n167
  n47 -->|In| n28
  n47 -->|Depends on| n90
  n47 -->|Depends on| n115
  n47 -->|Depends on| n111
  n47 -->|Depends on| n215
  n48 -->|Verifies| n94
  n48 -->|Verifies| n85
  n48 -->|In| n28
  n48 -->|Depends on| n94
  n48 -->|Depends on| n31
  n48 -->|Depends on| n19
  n48 -->|Depends on| n17
  n48 -->|Depends on| n111
  n48 -->|Depends on| n581
  n48 -->|Depends on| n62
  n48 -->|Depends on| n115
  n48 -->|Depends on| n215
  n49 -->|Verifies| n86
  n49 -->|In| n28
  n49 -->|Depends on| n86
  n49 -->|Depends on| n66
  n49 -->|Depends on| n215
  n50 -->|Verifies| n87
  n50 -->|In| n28
  n50 -->|Depends on| n87
  n50 -->|Depends on| n31
  n50 -->|Depends on| n115
  n50 -->|Depends on| n215
  n51 -->|Verifies| n141
  n51 -->|Verifies| n159
  n51 -->|In| n28
  n51 -->|Depends on| n141
  n51 -->|Depends on| n20
  n51 -->|Depends on| n19
  n51 -->|Depends on| n3
  n51 -->|Depends on| n68
  n51 -->|Depends on| n62
  n51 -->|Depends on| n576
  n51 -->|Depends on| n7
  n51 -->|Depends on| n215
  n52 -->|Verifies| n102
  n52 -->|In| n28
  n52 -->|Depends on| n102
  n52 -->|Depends on| n141
  n52 -->|Depends on| n166
  n52 -->|Depends on| n19
  n52 -->|Depends on| n27
  n52 -->|Depends on| n115
  n52 -->|Depends on| n205
  n52 -->|Depends on| n215
  n53 -->|Verifies| n82
  n53 -->|Verifies| n91
  n53 -->|Verifies| n88
  n53 -->|In| n28
  n53 -->|Depends on| n82
  n53 -->|Depends on| n88
  n53 -->|Depends on| n20
  n53 -->|Depends on| n27
  n53 -->|Depends on| n115
  n53 -->|Depends on| n62
  n53 -->|Depends on| n215
  n54 -->|Verifies| n97
  n54 -->|Verifies| n174
  n54 -->|Verifies| n259
  n54 -->|In| n28
  n54 -->|Depends on| n97
  n54 -->|Depends on| n20
  n54 -->|Depends on| n31
  n54 -->|Depends on| n27
  n54 -->|Depends on| n19
  n54 -->|Depends on| n17
  n54 -->|Depends on| n111
  n54 -->|Depends on| n68
  n54 -->|Depends on| n62
  n54 -->|Depends on| n115
  n54 -->|Depends on| n215
  n54 -->|Depends on| n581
  n55 -->|Verifies| n104
  n55 -->|Verifies| n276
  n55 -->|Verifies| n258
  n55 -->|Verifies| n272
  n55 -->|In| n28
  n55 -->|Depends on| n104
  n55 -->|Depends on| n20
  n55 -->|Depends on| n31
  n55 -->|Depends on| n5
  n55 -->|Depends on| n19
  n55 -->|Depends on| n17
  n55 -->|Depends on| n111
  n55 -->|Depends on| n68
  n55 -->|Depends on| n62
  n55 -->|Depends on| n115
  n55 -->|Depends on| n215
  n55 -->|Depends on| n110
  n56 -->|Verifies| n81
  n56 -->|Verifies| n273
  n56 -->|In| n28
  n56 -->|Depends on| n81
  n56 -->|Depends on| n20
  n56 -->|Depends on| n31
  n56 -->|Depends on| n27
  n56 -->|Depends on| n68
  n56 -->|Depends on| n115
  n56 -->|Depends on| n215
  n56 -->|Depends on| n230
  n57 -->|Verifies| n103
  n57 -->|Verifies| n276
  n57 -->|Verifies| n258
  n57 -->|In| n28
  n57 -->|Depends on| n103
  n57 -->|Depends on| n20
  n57 -->|Depends on| n31
  n57 -->|Depends on| n19
  n57 -->|Depends on| n17
  n57 -->|Depends on| n111
  n57 -->|Depends on| n68
  n57 -->|Depends on| n115
  n57 -->|Depends on| n215
  n58 -->|Verifies| n92
  n58 -->|In| n28
  n58 -->|Depends on| n92
  n58 -->|Depends on| n90
  n58 -->|Depends on| n115
  n58 -->|Depends on| n215
  n59 -->|Verifies| n83
  n59 -->|Verifies| n121
  n59 -->|In| n28
  n59 -->|Depends on| n83
  n59 -->|Depends on| n20
  n59 -->|Depends on| n31
  n59 -->|Depends on| n68
  n59 -->|Depends on| n62
  n59 -->|Depends on| n115
  n59 -->|Depends on| n215
  n60 -->|Verifies| n82
  n60 -->|Verifies| n91
  n60 -->|Verifies| n88
  n60 -->|Verifies| n98
  n60 -->|In| n28
  n60 -->|Depends on| n82
  n60 -->|Depends on| n88
  n60 -->|Depends on| n91
  n60 -->|Depends on| n90
  n60 -->|Depends on| n20
  n60 -->|Depends on| n27
  n60 -->|Depends on| n115
  n60 -->|Depends on| n62
  n60 -->|Depends on| n205
  n60 -->|Depends on| n215
  n61 -->|Verifies| n89
  n61 -->|Verifies| n75
  n61 -->|Verifies| n101
  n61 -->|In| n28
  n61 -->|Depends on| n89
  n61 -->|Depends on| n20
  n61 -->|Depends on| n31
  n61 -->|Depends on| n19
  n61 -->|Depends on| n17
  n61 -->|Depends on| n113
  n61 -->|Depends on| n62
  n61 -->|Depends on| n115
  n61 -->|Depends on| n215
  n61 -->|Depends on| n118
  n61 -->|Depends on| n111
  n63 -->|Verifies| n89
  n63 -->|Verifies| n95
  n63 -->|Verifies| n101
  n63 -->|In| n28
  n63 -->|Depends on| n89
  n63 -->|Depends on| n20
  n63 -->|Depends on| n31
  n63 -->|Depends on| n19
  n63 -->|Depends on| n17
  n63 -->|Depends on| n111
  n63 -->|Depends on| n68
  n63 -->|Depends on| n62
  n63 -->|Depends on| n113
  n63 -->|Depends on| n172
  n63 -->|Depends on| n115
  n63 -->|Depends on| n215
  n63 -->|Depends on| n110
  n63 -->|Depends on| n118
  n64 -->|Verifies| n93
  n64 -->|Verifies| n154
  n64 -->|In| n28
  n64 -->|Depends on| n93
  n64 -->|Depends on| n7
  n64 -->|Depends on| n5
  n64 -->|Depends on| n27
  n64 -->|Depends on| n19
  n64 -->|Depends on| n17
  n64 -->|Depends on| n111
  n64 -->|Depends on| n115
  n64 -->|Depends on| n161
  n64 -->|Depends on| n38
  n64 -->|Depends on| n213
  n64 -->|Depends on| n215
  n65 -->|Verifies| n96
  n65 -->|Verifies| n259
  n65 -->|In| n28
  n65 -->|Depends on| n96
  n65 -->|Depends on| n20
  n65 -->|Depends on| n31
  n65 -->|Depends on| n115
  n65 -->|Depends on| n215
  n65 -->|Depends on| n110
  n65 -->|Depends on| n62
  n69 -->|Verifies| n100
  n69 -->|Verifies| n94
  n69 -->|Verifies| n85
  n69 -->|Verifies| n576
  n69 -->|Verifies| n162
  n69 -->|Verifies| n578
  n69 -->|Verifies| n265
  n69 -->|Verifies| n145
  n69 -->|In| n28
  n69 -->|Depends on| n100
  n69 -->|Depends on| n94
  n69 -->|Depends on| n20
  n69 -->|Depends on| n31
  n69 -->|Depends on| n27
  n69 -->|Depends on| n19
  n69 -->|Depends on| n17
  n69 -->|Depends on| n6
  n69 -->|Depends on| n7
  n69 -->|Depends on| n141
  n69 -->|Depends on| n3
  n69 -->|Depends on| n206
  n69 -->|Depends on| n111
  n69 -->|Depends on| n581
  n69 -->|Depends on| n68
  n69 -->|Depends on| n62
  n69 -->|Depends on| n115
  n69 -->|Depends on| n215
  n70 -->|Verifies| n100
  n70 -->|Verifies| n162
  n70 -->|In| n28
  n70 -->|Depends on| n100
  n70 -->|Depends on| n20
  n70 -->|Depends on| n27
  n70 -->|Depends on| n19
  n70 -->|Depends on| n17
  n70 -->|Depends on| n6
  n70 -->|Depends on| n7
  n70 -->|Depends on| n141
  n70 -->|Depends on| n3
  n70 -->|Depends on| n162
  n70 -->|Depends on| n205
  n70 -->|Depends on| n111
  n70 -->|Depends on| n581
  n70 -->|Depends on| n68
  n70 -->|Depends on| n62
  n70 -->|Depends on| n115
  n70 -->|Depends on| n215
  n71 -->|Verifies| n602
  n71 -->|In| n28
  n71 -->|Depends on| n594
  n71 -->|Depends on| n601
  n71 -->|Depends on| n602
  n71 -->|Depends on| n72
  n71 -->|Depends on| n215
  n73 -->|Verifies| n77
  n73 -->|Verifies| n78
  n73 -->|Verifies| n256
  n73 -->|In| n28
  n73 -->|Depends on| n77
  n73 -->|Depends on| n31
  n73 -->|Depends on| n19
  n73 -->|Depends on| n17
  n73 -->|Depends on| n115
  n73 -->|Depends on| n38
  n73 -->|Depends on| n215
  n75 -->|Serves| n332
  n75 -->|Depends on| n168
  n75 -->|Depends on| n205
  n76 -->|Serves| n332
  n76 -->|Part of| n29
  n76 -->|Depends on| n90
  n76 -->|Depends on| n145
  n76 -->|Depends on| n115
  n76 -->|Depends on| n111
  n76 -->|Depends on| n171
  n76 -->|Depends on| n169
  n76 -->|Depends on| n253
  n76 -->|Depends on| n287
  n76 -->|Depends on| n116
  n76 -->|Depends on| n21
  n76 -->|Depends on| n6
  n76 -->|Depends on| n5
  n76 -->|Depends on| n7
  n76 -->|Depends on| n17
  n76 -->|Depends on| n8
  n76 -->|Depends on| n146
  n76 -->|Depends on| n26
  n76 -->|Depends on| n205
  n76 -->|Depends on| n204
  n76 -->|Depends on| n172
  n76 -->|Depends on| n173
  n76 -->|Depends on| n175
  n76 -->|Depends on| n174
  n76 -->|Depends on| n3
  n76 -->|Depends on| n159
  n76 -->|Depends on| n110
  n77 -->|Serves| n339
  n77 -->|Part of| n29
  n77 -->|Depends on| n90
  n77 -->|Depends on| n78
  n77 -->|Depends on| n0
  n77 -->|Depends on| n26
  n77 -->|Depends on| n205
  n78 -->|Serves| n339
  n78 -->|Depends on| n90
  n78 -->|Depends on| n155
  n78 -->|Depends on| n18
  n78 -->|Depends on| n161
  n78 -->|Depends on| n159
  n78 -->|Depends on| n111
  n78 -->|Depends on| n17
  n78 -->|Depends on| n205
  n78 -->|Depends on| n105
  n79 -->|Serves| n332
  n79 -->|Part of| n29
  n79 -->|Depends on| n90
  n79 -->|Depends on| n80
  n79 -->|Depends on| n7
  n79 -->|Depends on| n17
  n79 -->|Depends on| n26
  n79 -->|Depends on| n205
  n80 -->|Serves| n332
  n80 -->|Depends on| n90
  n80 -->|Depends on| n139
  n80 -->|Depends on| n205
  n81 -->|Serves| n339
  n81 -->|Part of| n29
  n81 -->|Depends on| n90
  n81 -->|Depends on| n16
  n81 -->|Depends on| n230
  n81 -->|Depends on| n111
  n81 -->|Depends on| n5
  n81 -->|Depends on| n7
  n81 -->|Depends on| n17
  n81 -->|Depends on| n236
  n81 -->|Depends on| n26
  n81 -->|Depends on| n205
  n82 -->|Serves| n332
  n82 -->|Part of| n29
  n82 -->|Depends on| n115
  n82 -->|Depends on| n90
  n82 -->|Depends on| n98
  n82 -->|Depends on| n141
  n82 -->|Depends on| n166
  n82 -->|Depends on| n80
  n82 -->|Depends on| n91
  n82 -->|Depends on| n7
  n82 -->|Depends on| n17
  n82 -->|Depends on| n19
  n82 -->|Depends on| n26
  n82 -->|Depends on| n205
  n82 -->|Depends on| n78
  n82 -->|Depends on| n0
  n82 -->|Depends on| n92
  n82 -->|Depends on| n85
  n82 -->|Depends on| n576
  n83 -->|Serves| n332
  n83 -->|Part of| n29
  n83 -->|Depends on| n90
  n83 -->|Depends on| n139
  n83 -->|Depends on| n80
  n83 -->|Depends on| n2
  n83 -->|Depends on| n121
  n83 -->|Depends on| n239
  n83 -->|Depends on| n120
  n83 -->|Depends on| n5
  n83 -->|Depends on| n7
  n83 -->|Depends on| n17
  n83 -->|Depends on| n26
  n83 -->|Depends on| n205
  n84 -->|Serves| n332
  n84 -->|Part of| n29
  n84 -->|Depends on| n90
  n84 -->|Depends on| n125
  n84 -->|Depends on| n26
  n84 -->|Depends on| n205
  n84 -->|Depends on| n75
  n85 -->|Serves| n579
  n85 -->|Depends on| n115
  n85 -->|Depends on| n576
  n85 -->|Depends on| n205
  n86 -->|Serves| n332
  n86 -->|Depends on| n30
  n87 -->|Serves| n332
  n87 -->|Part of| n29
  n87 -->|Depends on| n90
  n87 -->|Depends on| n86
  n87 -->|Depends on| n5
  n87 -->|Depends on| n7
  n87 -->|Depends on| n17
  n87 -->|Depends on| n26
  n87 -->|Depends on| n115
  n87 -->|Depends on| n205
  n88 -->|Serves| n332
  n88 -->|Part of| n29
  n88 -->|Depends on| n90
  n88 -->|Depends on| n91
  n88 -->|Depends on| n166
  n88 -->|Depends on| n26
  n88 -->|Depends on| n205
  n89 -->|Serves| n339
  n89 -->|Part of| n29
  n89 -->|Depends on| n90
  n89 -->|Depends on| n111
  n89 -->|Depends on| n159
  n89 -->|Depends on| n18
  n89 -->|Depends on| n113
  n89 -->|Depends on| n172
  n89 -->|Depends on| n5
  n89 -->|Depends on| n7
  n89 -->|Depends on| n17
  n89 -->|Depends on| n26
  n89 -->|Depends on| n205
  n89 -->|Depends on| n19
  n89 -->|Depends on| n115
  n89 -->|Depends on| n95
  n89 -->|Depends on| n110
  n89 -->|Depends on| n75
  n89 -->|Depends on| n91
  n89 -->|Depends on| n101
  n89 -->|Depends on| n145
  n90 -->|Serves| n332
  n90 -->|Depends on| n115
  n90 -->|Depends on| n141
  n90 -->|Depends on| n140
  n90 -->|Depends on| n152
  n90 -->|Depends on| n166
  n90 -->|Depends on| n154
  n90 -->|Depends on| n26
  n90 -->|Depends on| n19
  n90 -->|Depends on| n3
  n90 -->|Depends on| n337
  n90 -->|Depends on| n205
  n90 -->|Depends on| n111
  n90 -->|Depends on| n161
  n90 -->|Depends on| n91
  n90 -->|Depends on| n109
  n90 -->|Depends on| n155
  n90 -->|Depends on| n17
  n90 -->|Depends on| n5
  n90 -->|Depends on| n594
  n90 -->|Depends on| n157
  n90 -->|Depends on| n143
  n90 -->|Depends on| n167
  n90 -->|Depends on| n159
  n91 -->|Serves| n332
  n91 -->|Depends on| n168
  n91 -->|Depends on| n205
  n92 -->|Serves| n332
  n92 -->|Depends on| n241
  n92 -->|Depends on| n80
  n92 -->|Depends on| n139
  n92 -->|Depends on| n2
  n92 -->|Depends on| n121
  n92 -->|Depends on| n239
  n92 -->|Depends on| n17
  n92 -->|Depends on| n205
  n93 -->|Serves| n339
  n93 -->|Part of| n29
  n93 -->|Depends on| n90
  n93 -->|Depends on| n154
  n93 -->|Depends on| n7
  n93 -->|Depends on| n26
  n93 -->|Depends on| n205
  n94 -->|Serves| n579
  n94 -->|Part of| n29
  n94 -->|Depends on| n115
  n94 -->|Depends on| n90
  n94 -->|Depends on| n85
  n94 -->|Depends on| n576
  n94 -->|Depends on| n7
  n94 -->|Depends on| n17
  n94 -->|Depends on| n26
  n94 -->|Depends on| n205
  n95 -->|Serves| n339
  n96 -->|Serves| n339
  n96 -->|Part of| n29
  n96 -->|Depends on| n90
  n96 -->|Depends on| n111
  n96 -->|Depends on| n159
  n96 -->|Depends on| n110
  n96 -->|Depends on| n5
  n96 -->|Depends on| n6
  n96 -->|Depends on| n17
  n96 -->|Depends on| n26
  n96 -->|Depends on| n205
  n97 -->|Serves| n339
  n97 -->|Part of| n29
  n97 -->|Depends on| n90
  n97 -->|Depends on| n111
  n97 -->|Depends on| n159
  n97 -->|Depends on| n155
  n97 -->|Depends on| n202
  n97 -->|Depends on| n201
  n97 -->|Depends on| n175
  n97 -->|Depends on| n174
  n97 -->|Depends on| n5
  n97 -->|Depends on| n7
  n97 -->|Depends on| n6
  n97 -->|Depends on| n17
  n97 -->|Depends on| n8
  n97 -->|Depends on| n146
  n97 -->|Depends on| n3
  n97 -->|Depends on| n26
  n97 -->|Depends on| n205
  n97 -->|Depends on| n204
  n97 -->|Depends on| n176
  n97 -->|Depends on| n100
  n97 -->|Depends on| n115
  n98 -->|Serves| n332
  n98 -->|Depends on| n90
  n98 -->|Depends on| n166
  n98 -->|Depends on| n26
  n99 -->|Serves| n332
  n99 -->|Part of| n29
  n99 -->|Depends on| n79
  n99 -->|Depends on| n19
  n100 -->|Serves| n579
  n100 -->|Part of| n29
  n100 -->|Depends on| n115
  n100 -->|Depends on| n90
  n100 -->|Depends on| n83
  n100 -->|Depends on| n139
  n100 -->|Depends on| n80
  n100 -->|Depends on| n576
  n100 -->|Depends on| n578
  n100 -->|Depends on| n579
  n100 -->|Depends on| n2
  n100 -->|Depends on| n121
  n100 -->|Depends on| n575
  n100 -->|Depends on| n19
  n100 -->|Depends on| n91
  n100 -->|Depends on| n5
  n100 -->|Depends on| n7
  n100 -->|Depends on| n17
  n100 -->|Depends on| n26
  n100 -->|Depends on| n145
  n100 -->|Depends on| n205
  n100 -->|Depends on| n92
  n100 -->|Depends on| n594
  n101 -->|Serves| n339
  n101 -->|Depends on| n118
  n101 -->|Depends on| n113
  n101 -->|Depends on| n111
  n101 -->|Depends on| n159
  n101 -->|Depends on| n95
  n101 -->|Depends on| n5
  n101 -->|Depends on| n17
  n101 -->|Depends on| n205
  n102 -->|Serves| n332
  n102 -->|Part of| n29
  n102 -->|Depends on| n90
  n102 -->|Depends on| n141
  n102 -->|Depends on| n166
  n102 -->|Depends on| n152
  n102 -->|Depends on| n26
  n102 -->|Depends on| n205
  n103 -->|Serves| n339
  n103 -->|Part of| n29
  n103 -->|Depends on| n90
  n103 -->|Depends on| n5
  n103 -->|Depends on| n7
  n103 -->|Depends on| n17
  n103 -->|Depends on| n236
  n103 -->|Depends on| n19
  n103 -->|Depends on| n115
  n103 -->|Depends on| n26
  n103 -->|Depends on| n205
  n104 -->|Serves| n339
  n104 -->|Part of| n29
  n104 -->|Depends on| n90
  n104 -->|Depends on| n111
  n104 -->|Depends on| n159
  n104 -->|Depends on| n5
  n104 -->|Depends on| n7
  n104 -->|Depends on| n110
  n104 -->|Depends on| n18
  n104 -->|Depends on| n172
  n104 -->|Depends on| n17
  n104 -->|Depends on| n15
  n104 -->|Depends on| n229
  n104 -->|Depends on| n26
  n104 -->|Depends on| n205
  n104 -->|Depends on| n19
  n104 -->|Depends on| n115
  n121 -->|Serves| n332
  n121 -->|Depends on| n13
  n121 -->|Depends on| n119
  n122 -->|Serves| n332
  n122 -->|Depends on| n205
  n123 -->|Implements| n125
  n123 -->|Depends on| n3
  n123 -->|Depends on| n122
  n123 -->|Depends on| n205
  n126 -->|Chooses| n123
  n126 -->|Chooses| n127
  n126 -->|Chooses| n134
  n126 -->|Chooses| n129
  n126 -->|Chooses| n131
  n126 -->|Chooses| n132
  n126 -->|Chooses| n133
  n126 -->|Chooses| n130
  n126 -->|Chooses| n128
  n126 -->|In| n12
  n126 -->|In| n28
  n127 -->|Implements| n125
  n127 -->|Depends on| n6
  n127 -->|Depends on| n5
  n127 -->|Depends on| n7
  n127 -->|Depends on| n17
  n127 -->|Depends on| n124
  n127 -->|Depends on| n122
  n127 -->|Depends on| n205
  n128 -->|Implements| n125
  n128 -->|Depends on| n6
  n128 -->|Depends on| n5
  n128 -->|Depends on| n7
  n128 -->|Depends on| n15
  n128 -->|Depends on| n111
  n128 -->|Depends on| n17
  n128 -->|Depends on| n122
  n128 -->|Depends on| n205
  n129 -->|Implements| n125
  n129 -->|Depends on| n6
  n129 -->|Depends on| n7
  n129 -->|Depends on| n21
  n129 -->|Depends on| n17
  n129 -->|Depends on| n124
  n129 -->|Depends on| n122
  n129 -->|Depends on| n205
  n130 -->|Implements| n125
  n130 -->|Depends on| n16
  n130 -->|Depends on| n19
  n130 -->|Depends on| n122
  n130 -->|Depends on| n205
  n131 -->|Implements| n125
  n131 -->|Depends on| n6
  n131 -->|Depends on| n7
  n131 -->|Depends on| n10
  n131 -->|Depends on| n17
  n131 -->|Depends on| n124
  n131 -->|Depends on| n122
  n131 -->|Depends on| n205
  n132 -->|Implements| n125
  n132 -->|Depends on| n122
  n132 -->|Depends on| n205
  n133 -->|Implements| n125
  n133 -->|Depends on| n3
  n133 -->|Depends on| n124
  n133 -->|Depends on| n122
  n133 -->|Depends on| n205
  n134 -->|Implements| n125
  n134 -->|Depends on| n6
  n134 -->|Depends on| n7
  n134 -->|Depends on| n19
  n134 -->|Depends on| n17
  n134 -->|Depends on| n124
  n134 -->|Depends on| n122
  n134 -->|Depends on| n205
  n135 -->|In| n12
  n135 -->|In| n24
  n135 -->|In| n28
  n135 -->|In| n1
  n135 -->|Serves| n339
  n137 -->|Serves| n339
  n137 -->|Applied by| n135
  n137 -->|Applied by| n211
  n138 -->|Serves| n339
  n139 -->|Serves| n332
  n139 -->|Depends on| n115
  n139 -->|Depends on| n111
  n139 -->|Depends on| n17
  n139 -->|Depends on| n168
  n139 -->|Depends on| n18
  n139 -->|Depends on| n176
  n139 -->|Depends on| n206
  n139 -->|Depends on| n110
  n140 -->|Serves| n332
  n140 -->|Depends on| n106
  n140 -->|Depends on| n158
  n140 -->|Depends on| n161
  n140 -->|Depends on| n18
  n140 -->|Depends on| n111
  n140 -->|Depends on| n216
  n140 -->|Depends on| n162
  n140 -->|Depends on| n115
  n141 -->|Serves| n332
  n141 -->|Depends on| n111
  n141 -->|Depends on| n337
  n141 -->|Depends on| n142
  n141 -->|Depends on| n161
  n141 -->|Depends on| n158
  n141 -->|Depends on| n13
  n141 -->|Depends on| n5
  n141 -->|Depends on| n17
  n141 -->|Depends on| n163
  n141 -->|Depends on| n159
  n141 -->|Depends on| n149
  n141 -->|Depends on| n168
  n141 -->|Depends on| n176
  n141 -->|Depends on| n18
  n141 -->|Depends on| n206
  n141 -->|Depends on| n147
  n141 -->|Depends on| n145
  n141 -->|Depends on| n10
  n141 -->|Depends on| n110
  n141 -->|Depends on| n150
  n141 -->|Depends on| n585
  n141 -->|Depends on| n584
  n141 -->|Depends on| n587
  n142 -->|Serves| n332
  n143 -->|Serves| n332
  n143 -->|Depends on| n115
  n143 -->|Depends on| n3
  n143 -->|Depends on| n19
  n143 -->|Depends on| n213
  n145 -->|Serves| n332
  n145 -->|Depends on| n111
  n145 -->|Depends on| n171
  n145 -->|Depends on| n159
  n145 -->|Depends on| n5
  n145 -->|Depends on| n17
  n145 -->|Depends on| n8
  n145 -->|Depends on| n146
  n147 -->|Serves| n332
  n148 -->|Serves| n332
  n149 -->|Serves| n332
  n149 -->|Depends on| n18
  n149 -->|Depends on| n206
  n149 -->|Depends on| n158
  n149 -->|Depends on| n161
  n149 -->|Depends on| n136
  n149 -->|Depends on| n148
  n149 -->|Depends on| n340
  n149 -->|Depends on| n111
  n149 -->|Depends on| n236
  n149 -->|Depends on| n138
  n149 -->|Depends on| n147
  n150 -->|Serves| n332
  n150 -->|Depends on| n337
  n150 -->|Depends on| n206
  n152 -->|Serves| n332
  n152 -->|Depends on| n9
  n152 -->|Depends on| n176
  n152 -->|Depends on| n112
  n152 -->|Depends on| n111
  n152 -->|Depends on| n334
  n152 -->|Depends on| n331
  n152 -->|Depends on| n148
  n152 -->|Depends on| n335
  n152 -->|Depends on| n336
  n152 -->|Depends on| n161
  n152 -->|Depends on| n5
  n152 -->|Depends on| n17
  n152 -->|Depends on| n159
  n152 -->|Depends on| n149
  n152 -->|Depends on| n18
  n152 -->|Depends on| n110
  n152 -->|Depends on| n212
  n152 -->|Depends on| n184
  n152 -->|Depends on| n178
  n152 -->|Depends on| n180
  n152 -->|Depends on| n188
  n152 -->|Depends on| n197
  n152 -->|Depends on| n194
  n152 -->|Depends on| n192
  n152 -->|Depends on| n182
  n153 -->|Serves| n196
  n153 -->|Applied by| n152
  n153 -->|Applied by| n166
  n154 -->|Serves| n339
  n154 -->|Depends on| n111
  n154 -->|Depends on| n161
  n154 -->|Depends on| n5
  n154 -->|Depends on| n17
  n154 -->|Depends on| n18
  n154 -->|Depends on| n213
  n155 -->|Serves| n339
  n155 -->|Depends on| n158
  n155 -->|Depends on| n18
  n155 -->|Depends on| n213
  n157 -->|Serves| n332
  n157 -->|Depends on| n111
  n157 -->|Depends on| n330
  n157 -->|Depends on| n156
  n157 -->|Depends on| n3
  n157 -->|Depends on| n155
  n157 -->|Depends on| n166
  n157 -->|Depends on| n211
  n158 -->|Serves| n332
  n158 -->|Depends on| n583
  n159 -->|Serves| n332
  n159 -->|Depends on| n111
  n159 -->|Depends on| n5
  n159 -->|Depends on| n17
  n159 -->|Depends on| n172
  n159 -->|Depends on| n18
  n159 -->|Depends on| n110
  n160 -->|Serves| n332
  n160 -->|Implements| n10
  n160 -->|Depends on| n5
  n160 -->|Depends on| n17
  n160 -->|Depends on| n8
  n160 -->|Depends on| n151
  n160 -->|Depends on| n23
  n161 -->|Serves| n332
  n161 -->|Depends on| n199
  n162 -->|Serves| n332
  n162 -->|Depends on| n205
  n163 -->|Serves| n332
  n163 -->|Depends on| n161
  n163 -->|Depends on| n165
  n163 -->|Depends on| n30
  n163 -->|Depends on| n9
  n163 -->|Depends on| n23
  n163 -->|Depends on| n8
  n163 -->|Depends on| n17
  n163 -->|Depends on| n158
  n163 -->|Depends on| n107
  n163 -->|Depends on| n206
  n163 -->|Depends on| n112
  n163 -->|Depends on| n18
  n164 -->|Serves| n339
  n164 -->|Applied by| n149
  n164 -->|Applied by| n166
  n166 -->|Serves| n332
  n166 -->|Depends on| n176
  n166 -->|Depends on| n106
  n166 -->|Depends on| n117
  n166 -->|Depends on| n111
  n166 -->|Depends on| n13
  n166 -->|Depends on| n5
  n166 -->|Depends on| n17
  n166 -->|Depends on| n18
  n166 -->|Depends on| n159
  n166 -->|Depends on| n213
  n166 -->|Depends on| n216
  n166 -->|Depends on| n186
  n166 -->|Depends on| n178
  n166 -->|Depends on| n194
  n166 -->|Depends on| n190
  n167 -->|Serves| n332
  n167 -->|Depends on| n5
  n167 -->|Depends on| n17
  n167 -->|Depends on| n111
  n167 -->|Depends on| n159
  n167 -->|Depends on| n144
  n168 -->|Serves| n332
  n168 -->|Depends on| n114
  n168 -->|Depends on| n111
  n168 -->|Depends on| n17
  n168 -->|Depends on| n18
  n168 -->|Depends on| n176
  n168 -->|Depends on| n206
  n169 -->|Refines| n332
  n170 -->|Accepts| n169
  n174 -->|Serves| n332
  n174 -->|Depends on| n175
  n176 -->|Serves| n332
  n176 -->|Depends on| n594
  n176 -->|Depends on| n586
  n176 -->|Depends on| n608
  n176 -->|Depends on| n601
  n176 -->|Depends on| n604
  n176 -->|Depends on| n606
  n176 -->|Depends on| n602
  n176 -->|Depends on| n13
  n176 -->|Depends on| n5
  n176 -->|Depends on| n17
  n176 -->|Depends on| n208
  n177 -->|Serves| n332
  n177 -->|Applied by| n176
  n178 -->|Refines| n196
  n179 -->|Accepts| n178
  n180 -->|Refines| n196
  n181 -->|Accepts| n180
  n182 -->|Refines| n196
  n183 -->|Accepts| n182
  n184 -->|Refines| n196
  n185 -->|Accepts| n184
  n186 -->|Refines| n196
  n187 -->|Accepts| n186
  n188 -->|Refines| n196
  n189 -->|Accepts| n188
  n190 -->|Refines| n196
  n191 -->|Accepts| n190
  n192 -->|Refines| n194
  n192 -->|Depends on| n194
  n193 -->|Accepts| n192
  n194 -->|Refines| n196
  n195 -->|Accepts| n194
  n197 -->|Refines| n196
  n198 -->|Accepts| n197
  n199 -->|Refines| n341
  n200 -->|Accepts| n199
  n202 -->|Refines| n341
  n203 -->|Accepts| n202
  n204 -->|Written in| n211
  n204 -->|Depends on| n211
  n205 -->|Written in| n211
  n205 -->|Depends on| n211
  n206 -->|Written in| n211
  n206 -->|Depends on| n211
  n207 -->|Serves| n339
  n207 -->|Applied by| n206
  n207 -->|Applied by| n216
  n207 -->|Applied by| n205
  n207 -->|Applied by| n215
  n207 -->|Applied by| n204
  n208 -->|Written in| n211
  n209 -->|Written in| n211
  n210 -->|Written in| n211
  n212 -->|Written in| n211
  n213 -->|Written in| n211
  n214 -->|Written in| n211
  n215 -->|Written in| n211
  n215 -->|Depends on| n211
  n216 -->|Written in| n211
  n216 -->|Depends on| n211
  n217 -->|Written in| n211
  n219 -->|Serves| n339
  n221 -->|Serves| n339
  n223 -->|Serves| n339
  n226 -->|Serves| n339
  n227 -->|Serves| n339
  n229 -->|Serves| n339
  n231 -->|Serves| n339
  n232 -->|Serves| n339
  n236 -->|Serves| n339
  n240 -->|In| n12
  n240 -->|In| n28
  n240 -->|Serves| n333
  n242 -->|Serves| n332
  n242 -->|Applied by| n240
  n243 -->|Chooses| n256
  n243 -->|In| n12
  n243 -->|In| n28
  n243 -->|Serves| n333
  n244 -->|Chooses| n278
  n244 -->|In| n12
  n244 -->|In| n28
  n244 -->|Serves| n333
  n245 -->|Implements| n5
  n246 -->|Implements| n6
  n247 -->|Implements| n7
  n249 -->|Chooses| n289
  n249 -->|In| n12
  n249 -->|In| n28
  n249 -->|Serves| n333
  n250 -->|Implements| n2
  n250 -->|Uses| n222
  n251 -->|Chooses| n250
  n251 -->|In| n12
  n251 -->|In| n28
  n251 -->|Serves| n333
  n252 -->|Implements| n19
  n252 -->|Implements| n21
  n252 -->|Implements| n20
  n252 -->|Depends on| n253
  n252 -->|Depends on| n17
  n252 -->|Depends on| n115
  n252 -->|Depends on| n214
  n254 -->|Chooses| n261
  n254 -->|Chooses| n272
  n254 -->|In| n28
  n254 -->|Serves| n333
  n255 -->|Chooses| n263
  n255 -->|Chooses| n285
  n255 -->|Chooses| n273
  n255 -->|Chooses| n252
  n255 -->|In| n28
  n255 -->|Serves| n333
  n256 -->|Implements| n0
  n256 -->|Depends on| n5
  n256 -->|Depends on| n7
  n258 -->|Depends on| n6
  n258 -->|Depends on| n7
  n258 -->|Depends on| n5
  n258 -->|Depends on| n17
  n259 -->|Depends on| n6
  n259 -->|Depends on| n7
  n259 -->|Depends on| n5
  n259 -->|Depends on| n17
  n259 -->|Depends on| n260
  n259 -->|Depends on| n111
  n261 -->|Implements| n5
  n261 -->|Implements| n7
  n261 -->|Implements| n6
  n261 -->|Implements| n31
  n261 -->|Depends on| n17
  n261 -->|Depends on| n262
  n261 -->|Depends on| n214
  n263 -->|Implements| n26
  n263 -->|Implements| n27
  n263 -->|Depends on| n257
  n263 -->|Depends on| n214
  n264 -->|Implements| n4
  n264 -->|Depends on| n26
  n264 -->|Depends on| n115
  n264 -->|Depends on| n109
  n264 -->|Depends on| n214
  n265 -->|Implements| n8
  n266 -->|Chooses| n245
  n266 -->|Chooses| n247
  n266 -->|Chooses| n246
  n266 -->|Chooses| n269
  n266 -->|Chooses| n270
  n266 -->|Chooses| n271
  n266 -->|Chooses| n286
  n266 -->|Chooses| n275
  n266 -->|Chooses| n274
  n266 -->|In| n12
  n266 -->|Serves| n333
  n267 -->|Implements| n17
  n268 -->|Chooses| n267
  n268 -->|Chooses| n265
  n268 -->|Chooses| n264
  n268 -->|Chooses| n279
  n268 -->|In| n12
  n268 -->|In| n28
  n268 -->|Serves| n333
  n269 -->|Implements| n19
  n269 -->|Depends on| n293
  n269 -->|Depends on| n116
  n270 -->|Implements| n21
  n270 -->|Depends on| n293
  n271 -->|Implements| n26
  n271 -->|Depends on| n214
  n272 -->|Implements| n15
  n272 -->|Depends on| n7
  n272 -->|Depends on| n17
  n272 -->|Depends on| n111
  n272 -->|Depends on| n229
  n273 -->|Implements| n16
  n274 -->|Implements| n15
  n275 -->|Implements| n16
  n276 -->|Depends on| n258
  n276 -->|Depends on| n259
  n277 -->|Chooses| n276
  n277 -->|In| n12
  n277 -->|In| n28
  n277 -->|Serves| n333
  n278 -->|Implements| n30
  n278 -->|Uses| n235
  n278 -->|Uses| n228
  n279 -->|Implements| n9
  n280 -->|Chooses| n160
  n280 -->|In| n12
  n280 -->|In| n28
  n280 -->|Serves| n333
  n281 -->|Implements| n23
  n282 -->|Chooses| n281
  n282 -->|In| n28
  n282 -->|Serves| n333
  n283 -->|Chooses| n284
  n283 -->|In| n12
  n283 -->|Serves| n333
  n284 -->|Implements| n23
  n284 -->|Depends on| n111
  n284 -->|Depends on| n248
  n284 -->|Depends on| n145
  n284 -->|Depends on| n151
  n285 -->|Implements| n3
  n285 -->|Depends on| n287
  n285 -->|Depends on| n288
  n286 -->|Implements| n3
  n286 -->|Depends on| n116
  n289 -->|Implements| n18
  n289 -->|Depends on| n248
  n290 -->|Chooses| n294
  n290 -->|In| n12
  n290 -->|In| n28
  n290 -->|Serves| n333
  n291 -->|Implements| n13
  n291 -->|Uses| n233
  n291 -->|Depends on| n18
  n291 -->|Depends on| n110
  n292 -->|Chooses| n291
  n292 -->|In| n12
  n292 -->|In| n28
  n292 -->|Serves| n333
  n294 -->|Implements| n25
  n294 -->|Uses| n237
  n294 -->|Uses| n234
  n294 -->|Uses| n225
  n294 -->|Uses| n220
  n294 -->|Uses| n218
  n294 -->|Uses| n238
  n294 -->|Depends on| n214
  n295 -->|Serves| n332
  n295 -->|Applied by| n141
  n295 -->|Applied by| n89
  n296 -->|Serves| n339
  n296 -->|Applied by| n243
  n297 -->|Serves| n339
  n297 -->|Applied by| n141
  n297 -->|Applied by| n152
  n298 -->|Serves| n341
  n298 -->|Applied by| n528
  n298 -->|Applied by| n529
  n299 -->|Serves| n339
  n299 -->|Applied by| n147
  n299 -->|Applied by| n149
  n300 -->|Serves| n332
  n300 -->|Applied by| n83
  n300 -->|Applied by| n120
  n301 -->|Serves| n332
  n301 -->|Applied by| n29
  n301 -->|Applied by| n22
  n301 -->|Applied by| n14
  n301 -->|Applied by| n11
  n302 -->|Serves| n341
  n302 -->|Applied by| n529
  n302 -->|Applied by| n593
  n303 -->|Serves| n339
  n303 -->|Applied by| n141
  n303 -->|Applied by| n594
  n304 -->|Serves| n332
  n304 -->|Applied by| n577
  n305 -->|Serves| n332
  n305 -->|Applied by| n76
  n305 -->|Applied by| n169
  n305 -->|Applied by| n509
  n305 -->|Applied by| n506
  n306 -->|Serves| n332
  n306 -->|Applied by| n163
  n306 -->|Applied by| n30
  n306 -->|Applied by| n107
  n307 -->|Serves| n332
  n307 -->|Applied by| n141
  n307 -->|Applied by| n140
  n308 -->|Serves| n339
  n308 -->|Applied by| n154
  n308 -->|Applied by| n93
  n309 -->|Serves| n339
  n309 -->|Applied by| n141
  n309 -->|Applied by| n140
  n309 -->|Applied by| n157
  n309 -->|Applied by| n163
  n309 -->|Applied by| n152
  n310 -->|Serves| n341
  n310 -->|Applied by| n159
  n310 -->|Applied by| n141
  n310 -->|Applied by| n140
  n310 -->|Applied by| n161
  n310 -->|Applied by| n199
  n310 -->|Applied by| n76
  n311 -->|Serves| n341
  n311 -->|Applied by| n159
  n311 -->|Applied by| n152
  n311 -->|Applied by| n104
  n311 -->|Applied by| n97
  n311 -->|Applied by| n202
  n311 -->|Applied by| n201
  n312 -->|Serves| n332
  n312 -->|Applied by| n126
  n312 -->|Applied by| n574
  n313 -->|Serves| n339
  n313 -->|Applied by| n586
  n313 -->|Applied by| n176
  n313 -->|Applied by| n141
  n313 -->|Applied by| n11
  n313 -->|Applied by| n14
  n314 -->|Serves| n332
  n314 -->|Applied by| n152
  n314 -->|Applied by| n141
  n314 -->|Applied by| n159
  n315 -->|Serves| n339
  n315 -->|Applied by| n141
  n315 -->|Applied by| n594
  n316 -->|Serves| n339
  n316 -->|Applied by| n155
  n316 -->|Applied by| n139
  n317 -->|Serves| n332
  n317 -->|Applied by| n140
  n317 -->|Applied by| n149
  n317 -->|Applied by| n166
  n317 -->|Applied by| n22
  n318 -->|Serves| n341
  n318 -->|Applied by| n159
  n318 -->|Applied by| n104
  n318 -->|Applied by| n276
  n318 -->|Applied by| n277
  n318 -->|Applied by| n76
  n318 -->|Applied by| n152
  n318 -->|Applied by| n89
  n319 -->|Serves| n332
  n319 -->|Applied by| n254
  n319 -->|Applied by| n566
  n319 -->|Applied by| n555
  n319 -->|Applied by| n515
  n320 -->|Serves| n332
  n320 -->|Applied by| n18
  n320 -->|Applied by| n112
  n320 -->|Applied by| n108
  n320 -->|Applied by| n152
  n321 -->|Serves| n332
  n321 -->|Applied by| n280
  n321 -->|Applied by| n283
  n321 -->|Applied by| n282
  n322 -->|Serves| n341
  n322 -->|Applied by| n567
  n322 -->|Applied by| n564
  n322 -->|Applied by| n524
  n322 -->|Applied by| n523
  n323 -->|Serves| n332
  n323 -->|Applied by| n100
  n323 -->|Applied by| n94
  n323 -->|Applied by| n576
  n323 -->|Applied by| n581
  n323 -->|Applied by| n579
  n323 -->|Applied by| n547
  n323 -->|Applied by| n526
  n324 -->|Serves| n333
  n324 -->|Applied by| n268
  n324 -->|Applied by| n266
  n324 -->|Applied by| n255
  n324 -->|Applied by| n251
  n324 -->|Applied by| n290
  n324 -->|Applied by| n292
  n324 -->|Applied by| n244
  n324 -->|Applied by| n249
  n324 -->|Applied by| n490
  n324 -->|Applied by| n491
  n324 -->|Applied by| n497
  n324 -->|Applied by| n496
  n324 -->|Applied by| n494
  n324 -->|Applied by| n493
  n325 -->|Serves| n332
  n325 -->|Applied by| n76
  n325 -->|Applied by| n169
  n325 -->|Applied by| n501
  n325 -->|Applied by| n509
  n325 -->|Applied by| n512
  n326 -->|Serves| n332
  n326 -->|Applied by| n141
  n326 -->|Applied by| n168
  n327 -->|Serves| n332
  n327 -->|Applied by| n152
  n327 -->|Applied by| n512
  n328 -->|Serves| n332
  n328 -->|Applied by| n152
  n328 -->|Applied by| n166
  n328 -->|Applied by| n159
  n329 -->|Serves| n339
  n329 -->|Applied by| n594
  n329 -->|Applied by| n586
  n329 -->|Applied by| n206
  n329 -->|Applied by| n208
  n329 -->|Applied by| n212
  n329 -->|Applied by| n216
  n329 -->|Applied by| n213
  n329 -->|Applied by| n205
  n329 -->|Applied by| n204
  n329 -->|Applied by| n214
  n329 -->|Applied by| n215
  n337 -->|Refines| n332
  n338 -->|Accepts| n337
  n342 -->|Releases| n29
  n343 -->|Releases| n29
  n343 -->|Assembled by| n478
  n344 -->|Releases| n29
  n344 -->|Assembled by| n488
  n345 -->|Releases| n29
  n345 -->|Assembled by| n344
  n346 -->|Releases| n29
  n346 -->|Assembled by| n345
  n347 -->|Releases| n29
  n347 -->|Assembled by| n346
  n348 -->|Releases| n29
  n348 -->|Assembled by| n347
  n349 -->|Releases| n29
  n349 -->|Assembled by| n348
  n350 -->|Releases| n29
  n350 -->|Assembled by| n349
  n351 -->|Releases| n29
  n351 -->|Assembled by| n350
  n352 -->|Releases| n29
  n352 -->|Assembled by| n351
  n353 -->|Releases| n29
  n353 -->|Assembled by| n352
  n354 -->|Releases| n29
  n354 -->|Assembled by| n343
  n355 -->|Releases| n29
  n355 -->|Assembled by| n353
  n356 -->|Releases| n29
  n356 -->|Assembled by| n355
  n357 -->|Releases| n29
  n357 -->|Assembled by| n356
  n358 -->|Releases| n29
  n358 -->|Assembled by| n357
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
  n365 -->|Assembled by| n354
  n366 -->|Releases| n29
  n366 -->|Assembled by| n364
  n367 -->|Releases| n29
  n367 -->|Assembled by| n366
  n368 -->|Releases| n29
  n368 -->|Assembled by| n367
  n369 -->|Releases| n29
  n369 -->|Assembled by| n368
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
  n376 -->|Assembled by| n365
  n377 -->|Releases| n29
  n377 -->|Assembled by| n375
  n378 -->|Releases| n29
  n378 -->|Assembled by| n377
  n379 -->|Releases| n29
  n379 -->|Assembled by| n378
  n380 -->|Releases| n29
  n380 -->|Assembled by| n379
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
  n387 -->|Assembled by| n376
  n388 -->|Releases| n29
  n388 -->|Assembled by| n386
  n389 -->|Releases| n29
  n389 -->|Assembled by| n388
  n390 -->|Releases| n29
  n390 -->|Assembled by| n389
  n391 -->|Releases| n29
  n391 -->|Assembled by| n390
  n392 -->|Releases| n29
  n392 -->|Assembled by| n391
  n393 -->|Releases| n29
  n393 -->|Assembled by| n392
  n394 -->|Releases| n29
  n394 -->|Assembled by| n393
  n395 -->|Releases| n29
  n395 -->|Assembled by| n394
  n396 -->|Releases| n29
  n396 -->|Assembled by| n387
  n397 -->|Releases| n29
  n397 -->|Assembled by| n396
  n398 -->|Releases| n29
  n398 -->|Assembled by| n397
  n399 -->|Releases| n29
  n399 -->|Assembled by| n398
  n400 -->|Releases| n29
  n400 -->|Assembled by| n399
  n401 -->|Releases| n29
  n401 -->|Assembled by| n342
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
  n418 -->|Assembled by| n417
  n419 -->|Releases| n29
  n419 -->|Assembled by| n418
  n420 -->|Releases| n29
  n420 -->|Assembled by| n419
  n421 -->|Releases| n29
  n421 -->|Assembled by| n420
  n422 -->|Releases| n29
  n422 -->|Assembled by| n421
  n423 -->|Releases| n29
  n423 -->|Assembled by| n412
  n424 -->|Releases| n29
  n424 -->|Assembled by| n422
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
  n433 -->|Assembled by| n432
  n434 -->|Releases| n29
  n434 -->|Assembled by| n423
  n435 -->|Releases| n29
  n435 -->|Assembled by| n433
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
  n444 -->|Assembled by| n443
  n445 -->|Releases| n29
  n445 -->|Assembled by| n434
  n446 -->|Releases| n29
  n446 -->|Assembled by| n444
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
  n455 -->|Assembled by| n454
  n456 -->|Releases| n29
  n456 -->|Assembled by| n445
  n457 -->|Releases| n29
  n457 -->|Assembled by| n455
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
  n466 -->|Assembled by| n465
  n467 -->|Releases| n29
  n467 -->|Assembled by| n456
  n468 -->|Releases| n29
  n468 -->|Assembled by| n466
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
  n477 -->|Assembled by| n476
  n478 -->|Releases| n29
  n478 -->|Assembled by| n467
  n479 -->|Releases| n29
  n479 -->|Assembled by| n477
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
  n488 -->|Assembled by| n487
  n489 -->|In| n28
  n489 -->|Serves| n333
  n490 -->|In| n12
  n490 -->|In| n28
  n490 -->|Serves| n333
  n491 -->|In| n12
  n491 -->|In| n28
  n491 -->|Serves| n333
  n492 -->|Serves| n332
  n492 -->|Applied by| n22
  n493 -->|In| n12
  n493 -->|In| n28
  n493 -->|Serves| n333
  n494 -->|In| n12
  n494 -->|In| n28
  n494 -->|Serves| n333
  n495 -->|Serves| n333
  n495 -->|Applied by| n490
  n495 -->|Applied by| n491
  n495 -->|Applied by| n497
  n495 -->|Applied by| n496
  n495 -->|Applied by| n494
  n495 -->|Applied by| n493
  n495 -->|Applied by| n489
  n496 -->|In| n12
  n496 -->|In| n28
  n496 -->|Serves| n333
  n497 -->|In| n12
  n497 -->|In| n28
  n497 -->|Serves| n333
  n498 -->|Verifies| n508
  n498 -->|Verifies| n516
  n498 -->|In| n28
  n498 -->|Depends on| n514
  n498 -->|Depends on| n507
  n498 -->|Depends on| n215
  n499 -->|Verifies| n141
  n499 -->|Verifies| n168
  n499 -->|Verifies| n139
  n499 -->|Verifies| n608
  n499 -->|In| n28
  n499 -->|Depends on| n141
  n499 -->|Depends on| n19
  n499 -->|Depends on| n139
  n499 -->|Depends on| n108
  n499 -->|Depends on| n500
  n499 -->|Depends on| n215
  n501 -->|Verifies| n141
  n501 -->|Verifies| n159
  n501 -->|Verifies| n163
  n501 -->|Verifies| n168
  n501 -->|Verifies| n149
  n501 -->|Verifies| n278
  n501 -->|Verifies| n291
  n501 -->|Verifies| n289
  n501 -->|Verifies| n261
  n501 -->|Verifies| n267
  n501 -->|Verifies| n252
  n501 -->|Verifies| n279
  n501 -->|In| n28
  n501 -->|Depends on| n141
  n501 -->|Depends on| n19
  n501 -->|Depends on| n3
  n501 -->|Depends on| n505
  n501 -->|Depends on| n215
  n502 -->|Verifies| n138
  n502 -->|Verifies| n236
  n502 -->|In| n28
  n502 -->|Depends on| n138
  n502 -->|Depends on| n236
  n502 -->|Depends on| n503
  n502 -->|Depends on| n215
  n504 -->|Verifies| n142
  n504 -->|Verifies| n148
  n504 -->|Verifies| n147
  n504 -->|Verifies| n161
  n504 -->|Verifies| n158
  n504 -->|In| n28
  n504 -->|Depends on| n142
  n504 -->|Depends on| n148
  n504 -->|Depends on| n147
  n504 -->|Depends on| n161
  n504 -->|Depends on| n158
  n504 -->|Depends on| n513
  n504 -->|Depends on| n215
  n508 -->|Implements| n514
  n508 -->|Depends on| n507
  n509 -->|Verifies| n90
  n509 -->|Verifies| n140
  n509 -->|Verifies| n166
  n509 -->|Verifies| n155
  n509 -->|Verifies| n154
  n509 -->|Verifies| n285
  n509 -->|In| n28
  n509 -->|Depends on| n90
  n509 -->|Depends on| n506
  n509 -->|Depends on| n111
  n509 -->|Depends on| n5
  n509 -->|Depends on| n17
  n509 -->|Depends on| n19
  n509 -->|Depends on| n115
  n509 -->|Depends on| n215
  n511 -->|Verifies| n150
  n511 -->|In| n28
  n511 -->|Depends on| n150
  n511 -->|Depends on| n510
  n511 -->|Depends on| n215
  n512 -->|Verifies| n152
  n512 -->|In| n28
  n512 -->|Depends on| n152
  n512 -->|Depends on| n141
  n512 -->|Depends on| n19
  n512 -->|Depends on| n3
  n512 -->|Depends on| n215
  n515 -->|Chooses| n516
  n515 -->|Chooses| n508
  n515 -->|In| n28
  n516 -->|Implements| n514
  n516 -->|Depends on| n507
  n517 -->|Serves| n332
  n517 -->|Part of| n573
  n517 -->|Depends on| n19
  n517 -->|Depends on| n111
  n517 -->|Depends on| n115
  n517 -->|Depends on| n540
  n517 -->|Depends on| n531
  n517 -->|Depends on| n607
  n517 -->|Depends on| n568
  n518 -->|Verifies| n517
  n518 -->|In| n28
  n518 -->|Depends on| n517
  n518 -->|Depends on| n20
  n518 -->|Depends on| n115
  n518 -->|Depends on| n540
  n518 -->|Depends on| n519
  n518 -->|Depends on| n607
  n518 -->|Depends on| n215
  n520 -->|Serves| n332
  n520 -->|Part of| n573
  n520 -->|Depends on| n572
  n520 -->|Depends on| n544
  n520 -->|Depends on| n568
  n521 -->|Serves| n332
  n522 -->|Serves| n332
  n523 -->|In| n24
  n524 -->|In| n12
  n525 -->|Serves| n332
  n526 -->|Checks| n531
  n526 -->|Run by| n102
  n526 -->|Signed by| n545
  n527 -->|Checks| n531
  n527 -->|Run by| n84
  n527 -->|Signed by| n545
  n527 -->|Verifies| n245
  n527 -->|Verifies| n247
  n527 -->|Verifies| n246
  n527 -->|Verifies| n269
  n527 -->|Verifies| n270
  n527 -->|Verifies| n271
  n527 -->|Verifies| n286
  n527 -->|Verifies| n275
  n527 -->|Verifies| n274
  n527 -->|Verifies| n284
  n528 -->|Chooses| n554
  n528 -->|Chooses| n553
  n528 -->|In| n12
  n528 -->|In| n24
  n528 -->|Serves| n332
  n529 -->|In| n12
  n529 -->|Serves| n332
  n530 -->|Serves| n332
  n531 -->|Produced by| n29
  n532 -->|Serves| n332
  n533 -->|Serves| n332
  n534 -->|Its obligations| n533
  n534 -->|Its obligations| n542
  n534 -->|Its obligations| n521
  n534 -->|Its obligations| n525
  n534 -->|Its obligations| n522
  n534 -->|Its obligations| n532
  n534 -->|Its obligations| n530
  n537 -->|Checks| n535
  n537 -->|Run by| n549
  n537 -->|Signed by| n545
  n539 -->|Serves| n332
  n541 -->|Ships| n571
  n541 -->|Requires| n543
  n541 -->|Requires| n556
  n541 -->|Programs assembled for| n12
  n541 -->|Follows the policy| n546
  n542 -->|Serves| n332
  n543 -->|Signed by| n545
  n543 -->|Verifies| n552
  n546 -->|Its obligations| n533
  n546 -->|Its obligations| n522
  n547 -->|Ships| n531
  n547 -->|Ships| n535
  n547 -->|Deployed by| n76
  n547 -->|Programs assembled for| n12
  n547 -->|Follows the policy| n534
  n548 -->|Verifies| n549
  n548 -->|Verifies| n539
  n548 -->|In| n28
  n548 -->|Depends on| n549
  n548 -->|Depends on| n535
  n548 -->|Depends on| n539
  n548 -->|Depends on| n568
  n548 -->|Depends on| n538
  n548 -->|Depends on| n215
  n549 -->|Serves| n332
  n549 -->|Part of| n573
  n549 -->|Depends on| n535
  n549 -->|Depends on| n211
  n549 -->|Depends on| n539
  n549 -->|Depends on| n536
  n549 -->|Depends on| n568
  n550 -->|Verifies| n554
  n550 -->|Verifies| n553
  n550 -->|In| n28
  n550 -->|Depends on| n572
  n550 -->|Depends on| n544
  n550 -->|Depends on| n560
  n550 -->|Depends on| n111
  n550 -->|Depends on| n115
  n550 -->|Depends on| n287
  n550 -->|Depends on| n557
  n550 -->|Depends on| n215
  n552 -->|Depends on| n551
  n553 -->|Serves| n332
  n553 -->|Depends on| n111
  n553 -->|Depends on| n113
  n553 -->|Depends on| n115
  n553 -->|Depends on| n116
  n553 -->|Depends on| n287
  n553 -->|Depends on| n560
  n554 -->|Serves| n332
  n554 -->|Depends on| n572
  n554 -->|Depends on| n544
  n554 -->|Depends on| n557
  n554 -->|Depends on| n111
  n554 -->|Depends on| n560
  n555 -->|Chooses| n554
  n555 -->|Chooses| n553
  n555 -->|In| n28
  n556 -->|Signed by| n545
  n558 -->|Runs elsewhere| n541
  n558 -->|Its writer's settings| n557
  n559 -->|Serves| n332
  n559 -->|Part of| n573
  n559 -->|Depends on| n572
  n559 -->|Depends on| n544
  n559 -->|Depends on| n568
  n561 -->|Run by| n559
  n561 -->|Signed by| n545
  n563 -->|Requires| n561
  n563 -->|Deployed by| n520
  n563 -->|Programs assembled for| n12
  n563 -->|Follows the policy| n569
  n564 -->|In| n12
  n564 -->|In| n24
  n565 -->|Ships| n558
  n566 -->|In| n28
  n567 -->|In| n12
  n567 -->|In| n24
  n568 -->|Written in| n211
  n569 -->|Its obligations| n533
  n569 -->|Its obligations| n522
  n569 -->|Its obligations| n530
  n570 -->|Verifies| n559
  n570 -->|Verifies| n520
  n570 -->|In| n28
  n570 -->|Depends on| n559
  n570 -->|Depends on| n520
  n570 -->|Depends on| n572
  n570 -->|Depends on| n544
  n570 -->|Depends on| n562
  n570 -->|Depends on| n568
  n570 -->|Depends on| n215
  n573 -->|Deployed in| n12
  n574 -->|Chooses| n552
  n574 -->|In| n12
  n574 -->|In| n24
  n576 -->|Serves| n332
  n576 -->|Depends on| n111
  n576 -->|Depends on| n581
  n576 -->|Depends on| n5
  n576 -->|Depends on| n17
  n576 -->|Depends on| n8
  n576 -->|Depends on| n147
  n577 -->|In| n12
  n577 -->|In| n28
  n577 -->|Serves| n332
  n578 -->|Serves| n332
  n578 -->|Depends on| n115
  n578 -->|Depends on| n159
  n578 -->|Depends on| n111
  n578 -->|Depends on| n172
  n578 -->|Depends on| n5
  n578 -->|Depends on| n17
  n579 -->|Refines| n332
  n580 -->|Accepts| n579
  n586 -->|Serves| n332
  n586 -->|Depends on| n112
  n586 -->|Depends on| n208
  n590 -->|Written in| n211
  n591 -->|Serves| n332
  n591 -->|Applied by| n594
  n591 -->|Applied by| n25
  n592 -->|Serves| n332
  n592 -->|Applied by| n594
  n592 -->|Applied by| n586
  n592 -->|Applied by| n25
  n593 -->|In| n12
  n593 -->|In| n28
  n593 -->|Serves| n332
  n594 -->|Serves| n332
  n594 -->|Serves| n339
  n594 -->|Depends on| n25
  n594 -->|Depends on| n587
  n594 -->|Depends on| n590
  n594 -->|Depends on| n588
  n594 -->|Depends on| n589
  n594 -->|Depends on| n582
  n594 -->|Depends on| n5
  n594 -->|Depends on| n9
  n594 -->|Depends on| n23
  n594 -->|Depends on| n111
  n594 -->|Depends on| n17
  n594 -->|Depends on| n8
  n595 -->|Defined by| n598
  n595 -->|Read in| n601
  n595 -->|Depends on| n598
  n596 -->|Defined by| n598
  n596 -->|Read in| n601
  n596 -->|Depends on| n598
  n597 -->|Defined by| n598
  n597 -->|Read in| n601
  n597 -->|Depends on| n598
  n597 -->|Depends on| n601
  n599 -->|Defined by| n598
  n599 -->|Read in| n601
  n599 -->|Depends on| n598
  n599 -->|Depends on| n597
  n600 -->|Defined by| n598
  n600 -->|Read in| n601
  n600 -->|Depends on| n598
  n600 -->|Depends on| n604
  n600 -->|Depends on| n597
  n601 -->|Defined by| n598
  n601 -->|Read by| n594
  n601 -->|Uses| n224
  n602 -->|Serves| n332
  n602 -->|Depends on| n605
  n602 -->|Depends on| n598
  n602 -->|Depends on| n603
  n602 -->|Depends on| n208
  n606 -->|Serves| n332
  n606 -->|Depends on| n598
  n606 -->|Depends on| n604
  n606 -->|Depends on| n111
  n606 -->|Depends on| n596
  n606 -->|Depends on| n597
  n606 -->|Depends on| n599
  n606 -->|Depends on| n595
  n606 -->|Depends on| n600
  n606 -->|Depends on| n17
  n606 -->|Depends on| n18
  n606 -->|Depends on| n208
  n608 -->|Serves| n332
  n608 -->|Depends on| n108
  n608 -->|Depends on| n607
  n608 -->|Depends on| n114
  n608 -->|Depends on| n116
  n608 -->|Depends on| n17
  n608 -->|Depends on| n18
  n608 -->|Depends on| n208
  n22 -.->|Depends on| n18
  n585 -.->|Depends on| n587
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
