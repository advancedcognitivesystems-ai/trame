# Layers

*The graph in force on 1 December 2026, ordered by distance to the goals.*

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
    n71["A value amended<br/><small>Scenario</small>"]:::held
    n72["Views asked of the example<br/><small>Decision</small>"]:::neutral
  end
  subgraph commands["Trame · Commands"]
    n73["The add-ons of a command the engine keeps<br/><small>Function</small>"]:::held
    n74["Advance<br/><small>Entry point</small>"]:::held
    n75["Amend<br/><small>Entry point</small>"]:::held
    n76["An amendment prepared<br/><small>Function</small>"]:::held
    n77["Assemble a component<br/><small>Entry point</small>"]:::held
    n78["Assembler<br/><small>Function</small>"]:::held
    n79["Audit the packages<br/><small>Entry point</small>"]:::held
    n80["A command of the project, or a view<br/><small>Entry point</small>"]:::held
    n81["Deliver<br/><small>Entry point</small>"]:::held
    n82["Ask the machine<br/><small>Entry point</small>"]:::held
    n83["Rewriting an example<br/><small>Function</small>"]:::held
    n84["Examples<br/><small>Entry point</small>"]:::held
    n85["Help<br/><small>Entry point</small>"]:::held
    n86["Start a project<br/><small>Entry point</small>"]:::held
    n87["Preparation<br/><small>Function</small>"]:::held
    n88["The project's commands<br/><small>Function</small>"]:::held
    n89["The project's page<br/><small>Function</small>"]:::held
    n90["Publish<br/><small>Entry point</small>"]:::held
    n91["Record evidence<br/><small>Entry point</small>"]:::held
    n92["A module of references<br/><small>Function</small>"]:::held
    n93["Fill the registry<br/><small>Entry point</small>"]:::held
    n94["Release a version<br/><small>Entry point</small>"]:::held
    n95["Render a view<br/><small>Function</small>"]:::held
    n96["Run a component<br/><small>Entry point</small>"]:::held
    n97["Ship<br/><small>Entry point</small>"]:::held
    n98["What a project takes, written<br/><small>Function</small>"]:::held
    n99["Test the laws<br/><small>Entry point</small>"]:::held
    n100["Upgrade<br/><small>Entry point</small>"]:::held
    n101["Write the manifest<br/><small>Entry point</small>"]:::held
  end
  subgraph conventions["Trame · Conventions"]
    n102["How an amendment is named<br/><small>Decision</small>"]:::neutral
    n103["Default rank<br/><small>Decision</small>"]:::neutral
    n104["Documentation comment<br/><small>Decision</small>"]:::neutral
    n105["The frozen API<br/><small>Standard</small>"]:::neutral
    n106["The commands the engine keeps<br/><small>Decision</small>"]:::neutral
    n107["The language's names<br/><small>Decision</small>"]:::neutral
    n108["Project layout<br/><small>Decision</small>"]:::neutral
    n109["The prelude's public API<br/><small>Decision</small>"]:::neutral
    n110["How a project starts<br/><small>Decision</small>"]:::neutral
    n111["Names of steps<br/><small>Decision</small>"]:::neutral
    n112["Trame's commands<br/><small>Standard</small>"]:::neutral
    n113["Trame's environment<br/><small>Standard</small>"]:::neutral
    n114["Order of the view groups<br/><small>Decision</small>"]:::neutral
    n115["What a project takes<br/><small>Decision</small>"]:::neutral
  end
  subgraph delivery["Trame · Delivery"]
    n116["How a bundle is led<br/><small>Decision</small>"]:::neutral
    n117["Style of a delivered page<br/><small>Syntax element</small>"]:::held
    n118["The names a bundle is led by<br/><small>Function</small>"]:::held
  end
  subgraph doctor["Trame · Doctor"]
    n119["Asking<br/><small>Function</small>"]:::held
    n120["The clock gives the day<br/><small>Implementation</small>"]:::held
    n121["What the doctor writes, runs and waits for<br/><small>Decision</small>"]:::neutral
    n122["What the engine needs of the machine<br/><small>Port</small>"]:::neutral
    n123["What the engine asks the machine<br/><small>Technical choice</small>"]:::held
    n124["A file written is read back<br/><small>Implementation</small>"]:::held
    n125["The installer installs what a manifest names and writes its lockfile<br/><small>Implementation</small>"]:::held
    n126["A program runs with the engine's loader, and prints what it says<br/><small>Implementation</small>"]:::held
    n127["The registry answers about the packages<br/><small>Implementation</small>"]:::held
    n128["A run is kept, and given back until a file it read changes<br/><small>Implementation</small>"]:::held
    n129["A server listens on a port the system gives<br/><small>Implementation</small>"]:::held
    n130["The time passes<br/><small>Implementation</small>"]:::held
    n131["A directory copied is the same as the original<br/><small>Implementation</small>"]:::held
  end
  subgraph documents["Trame · Documents"]
    n132["Documents written in the library's language<br/><small>Technical choice</small>"]:::held
    n133["Settings of the documents<br/><small>Decision</small>"]:::neutral
    n134["The punctuation is the language's<br/><small>Architecture decision</small>"]:::held
    n135["Visible text<br/><small>Function</small>"]:::held
  end
  subgraph engine["Trame · Engine"]
    n136["Assembly<br/><small>Function</small>"]:::held
    n137["Compilation API<br/><small>Function</small>"]:::held
    n138["Compiler<br/><small>Function</small>"]:::held
    n139["Cycles<br/><small>Function</small>"]:::held
    n140["Date bundle<br/><small>Function</small>"]:::held
    n141["Files an editor leaves<br/><small>Decision</small>"]:::neutral
    n142["The fingerprint of an engine<br/><small>Function</small>"]:::held
    n143["Length of a fingerprint<br/><small>Decision</small>"]:::neutral
    n144["Fingerprints<br/><small>Function</small>"]:::held
    n145["Pseudo-random generator<br/><small>Function</small>"]:::held
    n146["Graph<br/><small>Function</small>"]:::held
    n147["Judged harder<br/><small>Function</small>"]:::held
    n148["What tells a project's runs apart<br/><small>Decision</small>"]:::neutral
    n149["Laws<br/><small>Function</small>"]:::held
    n150["The laws are requirements<br/><small>Architecture decision</small>"]:::held
    n151["Lock<br/><small>Function</small>"]:::held
    n152["Machine outputs<br/><small>Function</small>"]:::held
    n153["The days of history a page offers<br/><small>Decision</small>"]:::neutral
    n154["Payload<br/><small>Function</small>"]:::held
    n155["Positions<br/><small>Function</small>"]:::held
    n156["Project<br/><small>Function</small>"]:::held
    n157["The runs of a project<br/><small>Function</small>"]:::held
    n158["References<br/><small>Function</small>"]:::held
    n159["A shipment's pipeline<br/><small>Function</small>"]:::held
    n160["Static reading<br/><small>Function</small>"]:::held
    n161["The language receives the graph's values<br/><small>Architecture decision</small>"]:::held
    n162["Options of the static reading<br/><small>Decision</small>"]:::neutral
    n163["Views<br/><small>Function</small>"]:::held
    n164["Watching a project<br/><small>Function</small>"]:::held
    n165["Wiring<br/><small>Function</small>"]:::held
  end
  subgraph generations["Trame · Generations"]
    n166["Accept a candidate<br/><small>Requirement</small>"]:::held
    n167["What a candidate needs to be accepted<br/><small>Acceptance criteria</small>"]:::held
    n168["What an advance assembles<br/><small>Decision</small>"]:::neutral
    n169["The engine a project runs<br/><small>Decision</small>"]:::neutral
    n170["Generations that share the language<br/><small>Decision</small>"]:::neutral
    n171["Records of the releases<br/><small>Function</small>"]:::held
    n172["Releases of the engine<br/><small>Decision</small>"]:::neutral
  end
  subgraph languages["Trame · Languages"]
    n173["Drivers<br/><small>Function</small>"]:::held
    n174["What a writer writes is read back before it is written<br/><small>Architecture decision</small>"]:::held
  end
  subgraph laws["Trame · Laws"]
    n175["Answers without crashing<br/><small>Requirement</small>"]:::held
    n176["Criteria of the answers without crashing<br/><small>Acceptance criteria</small>"]:::held
    n177["A blocking hole has an owner<br/><small>Requirement</small>"]:::held
    n178["Criteria of the owner of a blocking hole<br/><small>Acceptance criteria</small>"]:::held
    n179["The resolution returns only what it is given<br/><small>Requirement</small>"]:::held
    n180["Criteria of the closed resolution<br/><small>Acceptance criteria</small>"]:::held
    n181["Complete declaration<br/><small>Requirement</small>"]:::held
    n182["Criteria of the complete declaration<br/><small>Acceptance criteria</small>"]:::held
    n183["Complete declaration of a view<br/><small>Requirement</small>"]:::held
    n184["Criteria of the declaration of a view<br/><small>Acceptance criteria</small>"]:::held
    n185["A hole says what is wrong by its code<br/><small>Requirement</small>"]:::held
    n186["Criteria of the code of a hole<br/><small>Acceptance criteria</small>"]:::held
    n187["Produces only the intermediate format<br/><small>Requirement</small>"]:::held
    n188["Criteria of the intermediate format<br/><small>Acceptance criteria</small>"]:::held
    n189["The resolution does not depend on the order<br/><small>Requirement</small>"]:::held
    n190["Criteria of the resolution in any order<br/><small>Acceptance criteria</small>"]:::held
    n191["Same input, same answer<br/><small>Requirement</small>"]:::held
    n192["Criteria of the same answer<br/><small>Acceptance criteria</small>"]:::held
    n193["Kinds and views that can be trusted<br/><small>Goal</small>"]:::neutral
    n194["Without evidence, the status is unknown<br/><small>Requirement</small>"]:::held
    n195["Criteria of the status without evidence<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph libraries["Trame · Libraries"]
    n196["What belongs to a library<br/><small>Requirement</small>"]:::held
    n197["Criteria of what belongs to a library<br/><small>Acceptance criteria</small>"]:::held
    n198["Names of a library's releases<br/><small>Decision</small>"]:::neutral
    n199["A release is settled<br/><small>Requirement</small>"]:::held
    n200["Criteria of a settled release<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph messages["Trame · Messages"]
    n201["Messages of an advance<br/><small>Message catalog</small>"]:::neutral
    n202["Messages of the commands<br/><small>Message catalog</small>"]:::neutral
    n203["Messages of the compiler<br/><small>Message catalog</small>"]:::neutral
    n204["A catalog counts in its language<br/><small>Architecture decision</small>"]:::held
    n205["Messages of the drivers<br/><small>Message catalog</small>"]:::neutral
    n206["Words of Trame's views<br/><small>Message catalog</small>"]:::neutral
    n207["Words of the kinds<br/><small>Message catalog</small>"]:::neutral
    n208["Language<br/><small>Decision</small>"]:::neutral
    n209["Messages of the laws<br/><small>Message catalog</small>"]:::neutral
    n210["Messages of the outputs<br/><small>Message catalog</small>"]:::neutral
    n211["Messages of the platform<br/><small>Message catalog</small>"]:::neutral
    n212["Messages of the scenarios<br/><small>Message catalog</small>"]:::neutral
    n213["Messages of the views<br/><small>Message catalog</small>"]:::neutral
    n214["Words of the views<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Trame · Packages"]
    n215["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n216["Grammar of CSS<br/><small>Package</small>"]:::held
    n217["The renderers of documents<br/><small>Package</small>"]:::neutral
    n218["esbuild<br/><small>Package</small>"]:::held
    n219["The commands every project runs<br/><small>Package</small>"]:::neutral
    n220["Grammar of HCL<br/><small>Package</small>"]:::held
    n221["Grammar of HTML<br/><small>Package</small>"]:::held
    n222["The judgment<br/><small>Package</small>"]:::neutral
    n223["The questions of the machine<br/><small>Package</small>"]:::neutral
    n224["Types of Node.js<br/><small>Package</small>"]:::held
    n225["npm's lockfile<br/><small>Standard</small>"]:::neutral
    n226["Audit of the packages<br/><small>Decision</small>"]:::neutral
    n227["The people of the repository<br/><small>Package</small>"]:::neutral
    n228["The standard library<br/><small>Package</small>"]:::neutral
    n229["tsx<br/><small>Package</small>"]:::held
    n230["Grammar of TypeScript<br/><small>Package</small>"]:::held
    n231["TypeScript<br/><small>Package</small>"]:::held
    n232["Order of versions<br/><small>Function</small>"]:::held
    n233["web-tree-sitter<br/><small>Package</small>"]:::held
  end
  subgraph page["Trame · The page"]
    n234["Bundle of the page<br/><small>Decision</small>"]:::neutral
    n235["How the engine makes a page<br/><small>Technical choice</small>"]:::held
    n236["The page's program<br/><small>Decision</small>"]:::neutral
    n237["The page is the library's<br/><small>Architecture decision</small>"]:::held
  end
  subgraph platform["Trame · Platform"]
    n238["Amendments go in the sources<br/><small>Technical choice</small>"]:::held
    n239["The TypeScript compiler reads the declarations<br/><small>Technical choice</small>"]:::held
    n240["System files, for reading<br/><small>Implementation</small>"]:::unknown
    n241["Trees on disk<br/><small>Implementation</small>"]:::unknown
    n242["System files, for writing<br/><small>Implementation</small>"]:::unknown
    n243["Where the engine's own files are<br/><small>Decision</small>"]:::neutral
    n244["The engine's own files sit beside its code<br/><small>Technical choice</small>"]:::held
    n245["esbuild<br/><small>Implementation</small>"]:::unknown
    n246["esbuild bundles the page's program<br/><small>Technical choice</small>"]:::unknown
    n247["Example process<br/><small>Function</small>"]:::held
    n248["Example project<br/><small>Decision</small>"]:::neutral
    n249["Scenarios write in memory, over the disk<br/><small>Technical choice</small>"]:::held
    n250["Scenarios run in memory<br/><small>Technical choice</small>"]:::held
    n251["Amendments in place<br/><small>Implementation</small>"]:::held
    n252["Lines shown on an exit in test<br/><small>Decision</small>"]:::neutral
    n253["Packages by their local path<br/><small>Implementation</small>"]:::neutral
    n254["Packages from the local registry<br/><small>Implementation</small>"]:::neutral
    n255["Where the local registry is<br/><small>Decision</small>"]:::neutral
    n256["Files in memory, over the disk<br/><small>Implementation</small>"]:::held
    n257["Temporary directories in memory<br/><small>Decision</small>"]:::neutral
    n258["Terminal in memory<br/><small>Function</small>"]:::held
    n259["Command line<br/><small>Implementation</small>"]:::held
    n260["SHA-256 hashes<br/><small>Implementation</small>"]:::held
    n261["On a machine, Node.js reads, writes and runs<br/><small>Technical choice</small>"]:::unknown
    n262["Node paths<br/><small>Implementation</small>"]:::held
    n263["NodePlatform<br/><small>Technical choice</small>"]:::held
    n264["Node process<br/><small>Implementation</small>"]:::unknown
    n265["Node programs<br/><small>Implementation</small>"]:::unknown
    n266["Node terminal<br/><small>Implementation</small>"]:::unknown
    n267["No installer in test<br/><small>Implementation</small>"]:::held
    n268["No registry in test<br/><small>Function</small>"]:::held
    n269["npm installs<br/><small>Implementation</small>"]:::unknown
    n270["npm's reports<br/><small>Implementation</small>"]:::unknown
    n271["Packages by their origin<br/><small>Implementation</small>"]:::held
    n272["Each package comes from where its reference says<br/><small>Technical choice</small>"]:::held
    n273["TypeScript compiler<br/><small>Implementation</small>"]:::held
    n274["Results kept in the process<br/><small>Implementation</small>"]:::held
    n275["A run is kept while what it reads is as it was<br/><small>Technical choice</small>"]:::held
    n276["Runs kept in the process<br/><small>Implementation</small>"]:::held
    n277["In the scenarios, runs are kept in the process<br/><small>Technical choice</small>"]:::held
    n278["On a machine, runs are kept on disk<br/><small>Technical choice</small>"]:::unknown
    n279["Runs kept on disk<br/><small>Implementation</small>"]:::unknown
    n280["Stopped clock<br/><small>Function</small>"]:::held
    n281["System clock<br/><small>Implementation</small>"]:::unknown
    n282["Day of the scenarios<br/><small>Decision</small>"]:::neutral
    n283["Time of the scenarios<br/><small>Decision</small>"]:::neutral
    n284["Trame's prelude<br/><small>Implementation</small>"]:::held
    n285["tree-sitter reads the bodies<br/><small>Technical choice</small>"]:::held
    n286["tsx loader<br/><small>Implementation</small>"]:::held
    n287["tsx runs TypeScript<br/><small>Technical choice</small>"]:::held
    n288["Runner of TypeScript<br/><small>Decision</small>"]:::neutral
    n289["tree-sitter in WebAssembly<br/><small>Implementation</small>"]:::held
  end
  subgraph principles["Trame · Principles"]
    n290["Who acts is declared<br/><small>Architecture decision</small>"]:::held
    n291["An amendment sits beside the value it changes<br/><small>Architecture decision</small>"]:::held
    n292["A change to a node is a claim<br/><small>Architecture decision</small>"]:::held
    n293["Trame runs the commands libraries offer<br/><small>Architecture decision</small>"]:::unknown
    n294["The data a product carries is a dataset<br/><small>Architecture decision</small>"]:::held
    n295["A product is delivered by a node of the graph<br/><small>Architecture decision</small>"]:::held
    n296["The engine: a graph like any product's<br/><small>Architecture decision</small>"]:::held
    n297["The engine is a provider, for Trame too<br/><small>Architecture decision</small>"]:::unknown
    n298["A literal in a body is an error<br/><small>Architecture decision</small>"]:::held
    n299["Evidence is sealed<br/><small>Architecture decision</small>"]:::held
    n300["Generations: frozen engines<br/><small>Architecture decision</small>"]:::held
    n301["The graph is written in TypeScript<br/><small>Architecture decision</small>"]:::held
    n302["The graph: the description of a product<br/><small>Architecture decision</small>"]:::held
    n303["The source carries the history<br/><small>Architecture decision</small>"]:::held
    n304["A key is made of its parts<br/><small>Architecture decision</small>"]:::held
    n305["A library is a Trame project, imported by path<br/><small>Architecture decision</small>"]:::held
    n306["A library is imported by its name<br/><small>Architecture decision</small>"]:::held
    n307["Every question of the machine is an add-on<br/><small>Architecture decision</small>"]:::unknown
    n308["Code holds no hidden decision<br/><small>Architecture decision</small>"]:::held
    n309["The prelude and the compiler know no kind of node<br/><small>Architecture decision</small>"]:::held
    n310["A literal in a kind or a view is an error<br/><small>Architecture decision</small>"]:::held
    n311["One output for each reader<br/><small>Architecture decision</small>"]:::held
    n312["The traversal API is the only way to read the graph<br/><small>Architecture decision</small>"]:::held
    n313["A package is used by its name<br/><small>Architecture decision</small>"]:::held
    n314["What a command does is played in memory first<br/><small>Architecture decision</small>"]:::held
    n315["The prelude: the runtime of the language<br/><small>Architecture decision</small>"]:::held
    n316["A run is kept while what it reads is as it was<br/><small>Architecture decision</small>"]:::unknown
    n317["Trame's SDLC runs with std's tooling<br/><small>Architecture decision</small>"]:::unknown
    n318["A version ships through the graph<br/><small>Architecture decision</small>"]:::unknown
    n319["A technology is chosen in one node<br/><small>Architecture decision</small>"]:::unknown
    n320["Trame builds Trame<br/><small>Architecture decision</small>"]:::held
    n321["An undecided value blocks; it does not crash<br/><small>Architecture decision</small>"]:::held
    n322["Without evidence, a status is unknown<br/><small>Architecture decision</small>"]:::held
    n323["Kinds and views: the vocabulary, as reviewed files<br/><small>Architecture decision</small>"]:::held
    n324["The words are in catalogs<br/><small>Architecture decision</small>"]:::held
  end
  subgraph product["Trame · Product"]
    n325["Candidate dates<br/><small>Decision</small>"]:::neutral
    n326["Claim sets<br/><small>Decision</small>"]:::neutral
    n327["A specification that runs<br/><small>Goal</small>"]:::neutral
    n328["A technology is changed in one node<br/><small>Goal</small>"]:::neutral
    n329["Nodes drawn per kind<br/><small>Decision</small>"]:::neutral
    n330["Owners drawn at random<br/><small>Decision</small>"]:::neutral
    n331["Values drawn by the laws<br/><small>Decision</small>"]:::neutral
    n332["Sort problems by severity<br/><small>Requirement</small>"]:::held
    n333["Criteria of the sort by severity<br/><small>Acceptance criteria</small>"]:::held
    n334["A single source of truth<br/><small>Goal</small>"]:::neutral
    n335["Values drawn by the laws of a structure<br/><small>Decision</small>"]:::neutral
    n336["What is generic is written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Trame · Releases"]
    n337["Generation 1<br/><small>Release</small>"]:::neutral
    n338["Generation 10<br/><small>Release</small>"]:::neutral
    n339["Generation 100<br/><small>Release</small>"]:::neutral
    n340["Generation 101<br/><small>Release</small>"]:::neutral
    n341["Generation 102<br/><small>Release</small>"]:::neutral
    n342["Generation 103<br/><small>Release</small>"]:::neutral
    n343["Generation 104<br/><small>Release</small>"]:::neutral
    n344["Generation 105<br/><small>Release</small>"]:::neutral
    n345["Generation 106<br/><small>Release</small>"]:::neutral
    n346["Generation 107<br/><small>Release</small>"]:::neutral
    n347["Generation 108<br/><small>Release</small>"]:::neutral
    n348["Generation 109<br/><small>Release</small>"]:::neutral
    n349["Generation 11<br/><small>Release</small>"]:::neutral
    n350["Generation 110<br/><small>Release</small>"]:::neutral
    n351["Generation 111<br/><small>Release</small>"]:::neutral
    n352["Generation 112<br/><small>Release</small>"]:::neutral
    n353["Generation 113<br/><small>Release</small>"]:::neutral
    n354["Generation 114<br/><small>Release</small>"]:::neutral
    n355["Generation 115<br/><small>Release</small>"]:::neutral
    n356["Generation 116<br/><small>Release</small>"]:::neutral
    n357["Generation 117<br/><small>Release</small>"]:::neutral
    n358["Generation 118<br/><small>Release</small>"]:::neutral
    n359["Generation 119<br/><small>Release</small>"]:::neutral
    n360["Generation 12<br/><small>Release</small>"]:::neutral
    n361["Generation 120<br/><small>Release</small>"]:::neutral
    n362["Generation 121<br/><small>Release</small>"]:::neutral
    n363["Generation 122<br/><small>Release</small>"]:::neutral
    n364["Generation 123<br/><small>Release</small>"]:::neutral
    n365["Generation 124<br/><small>Release</small>"]:::neutral
    n366["Generation 125<br/><small>Release</small>"]:::neutral
    n367["Generation 126<br/><small>Release</small>"]:::neutral
    n368["Generation 127<br/><small>Release</small>"]:::neutral
    n369["Generation 128<br/><small>Release</small>"]:::neutral
    n370["Generation 129<br/><small>Release</small>"]:::neutral
    n371["Generation 13<br/><small>Release</small>"]:::neutral
    n372["Generation 130<br/><small>Release</small>"]:::neutral
    n373["Generation 131<br/><small>Release</small>"]:::neutral
    n374["Generation 132<br/><small>Release</small>"]:::neutral
    n375["Generation 133<br/><small>Release</small>"]:::neutral
    n376["Generation 134<br/><small>Release</small>"]:::neutral
    n377["Generation 135<br/><small>Release</small>"]:::neutral
    n378["Generation 136<br/><small>Release</small>"]:::neutral
    n379["Generation 137<br/><small>Release</small>"]:::neutral
    n380["Generation 138<br/><small>Release</small>"]:::neutral
    n381["Generation 139<br/><small>Release</small>"]:::neutral
    n382["Generation 14<br/><small>Release</small>"]:::neutral
    n383["Generation 140<br/><small>Release</small>"]:::neutral
    n384["Generation 141<br/><small>Release</small>"]:::neutral
    n385["Generation 142<br/><small>Release</small>"]:::neutral
    n386["Generation 143<br/><small>Release</small>"]:::neutral
    n387["Generation 15<br/><small>Release</small>"]:::neutral
    n388["Generation 16<br/><small>Release</small>"]:::neutral
    n389["Generation 17<br/><small>Release</small>"]:::neutral
    n390["Generation 18<br/><small>Release</small>"]:::neutral
    n391["Generation 19<br/><small>Release</small>"]:::neutral
    n392["Generation 2<br/><small>Release</small>"]:::neutral
    n393["Generation 20<br/><small>Release</small>"]:::neutral
    n394["Generation 21<br/><small>Release</small>"]:::neutral
    n395["Generation 22<br/><small>Release</small>"]:::neutral
    n396["Generation 23<br/><small>Release</small>"]:::neutral
    n397["Generation 24<br/><small>Release</small>"]:::neutral
    n398["Generation 25<br/><small>Release</small>"]:::neutral
    n399["Generation 26<br/><small>Release</small>"]:::neutral
    n400["Generation 27<br/><small>Release</small>"]:::neutral
    n401["Generation 28<br/><small>Release</small>"]:::neutral
    n402["Generation 29<br/><small>Release</small>"]:::neutral
    n403["Generation 3<br/><small>Release</small>"]:::neutral
    n404["Generation 30<br/><small>Release</small>"]:::neutral
    n405["Generation 31<br/><small>Release</small>"]:::neutral
    n406["Generation 32<br/><small>Release</small>"]:::neutral
    n407["Generation 33<br/><small>Release</small>"]:::neutral
    n408["Generation 34<br/><small>Release</small>"]:::neutral
    n409["Generation 35<br/><small>Release</small>"]:::neutral
    n410["Generation 36<br/><small>Release</small>"]:::neutral
    n411["Generation 37<br/><small>Release</small>"]:::neutral
    n412["Generation 38<br/><small>Release</small>"]:::neutral
    n413["Generation 39<br/><small>Release</small>"]:::neutral
    n414["Generation 4<br/><small>Release</small>"]:::neutral
    n415["Generation 40<br/><small>Release</small>"]:::neutral
    n416["Generation 41<br/><small>Release</small>"]:::neutral
    n417["Generation 42<br/><small>Release</small>"]:::neutral
    n418["Generation 43<br/><small>Release</small>"]:::neutral
    n419["Generation 44<br/><small>Release</small>"]:::neutral
    n420["Generation 45<br/><small>Release</small>"]:::neutral
    n421["Generation 46<br/><small>Release</small>"]:::neutral
    n422["Generation 47<br/><small>Release</small>"]:::neutral
    n423["Generation 48<br/><small>Release</small>"]:::neutral
    n424["Generation 49<br/><small>Release</small>"]:::neutral
    n425["Generation 5<br/><small>Release</small>"]:::neutral
    n426["Generation 50<br/><small>Release</small>"]:::neutral
    n427["Generation 51<br/><small>Release</small>"]:::neutral
    n428["Generation 52<br/><small>Release</small>"]:::neutral
    n429["Generation 53<br/><small>Release</small>"]:::neutral
    n430["Generation 54<br/><small>Release</small>"]:::neutral
    n431["Generation 55<br/><small>Release</small>"]:::neutral
    n432["Generation 56<br/><small>Release</small>"]:::neutral
    n433["Generation 57<br/><small>Release</small>"]:::neutral
    n434["Generation 58<br/><small>Release</small>"]:::neutral
    n435["Generation 59<br/><small>Release</small>"]:::neutral
    n436["Generation 6<br/><small>Release</small>"]:::neutral
    n437["Generation 60<br/><small>Release</small>"]:::neutral
    n438["Generation 61<br/><small>Release</small>"]:::neutral
    n439["Generation 62<br/><small>Release</small>"]:::neutral
    n440["Generation 63<br/><small>Release</small>"]:::neutral
    n441["Generation 64<br/><small>Release</small>"]:::neutral
    n442["Generation 65<br/><small>Release</small>"]:::neutral
    n443["Generation 66<br/><small>Release</small>"]:::neutral
    n444["Generation 67<br/><small>Release</small>"]:::neutral
    n445["Generation 68<br/><small>Release</small>"]:::neutral
    n446["Generation 69<br/><small>Release</small>"]:::neutral
    n447["Generation 7<br/><small>Release</small>"]:::neutral
    n448["Generation 70<br/><small>Release</small>"]:::neutral
    n449["Generation 71<br/><small>Release</small>"]:::neutral
    n450["Generation 72<br/><small>Release</small>"]:::neutral
    n451["Generation 73<br/><small>Release</small>"]:::neutral
    n452["Generation 74<br/><small>Release</small>"]:::neutral
    n453["Generation 75<br/><small>Release</small>"]:::neutral
    n454["Generation 76<br/><small>Release</small>"]:::neutral
    n455["Generation 77<br/><small>Release</small>"]:::neutral
    n456["Generation 78<br/><small>Release</small>"]:::neutral
    n457["Generation 79<br/><small>Release</small>"]:::neutral
    n458["Generation 8<br/><small>Release</small>"]:::neutral
    n459["Generation 80<br/><small>Release</small>"]:::neutral
    n460["Generation 81<br/><small>Release</small>"]:::neutral
    n461["Generation 82<br/><small>Release</small>"]:::neutral
    n462["Generation 83<br/><small>Release</small>"]:::neutral
    n463["Generation 84<br/><small>Release</small>"]:::neutral
    n464["Generation 85<br/><small>Release</small>"]:::neutral
    n465["Generation 86<br/><small>Release</small>"]:::neutral
    n466["Generation 87<br/><small>Release</small>"]:::neutral
    n467["Generation 88<br/><small>Release</small>"]:::neutral
    n468["Generation 89<br/><small>Release</small>"]:::neutral
    n469["Generation 9<br/><small>Release</small>"]:::neutral
    n470["Generation 90<br/><small>Release</small>"]:::neutral
    n471["Generation 91<br/><small>Release</small>"]:::neutral
    n472["Generation 92<br/><small>Release</small>"]:::neutral
    n473["Generation 93<br/><small>Release</small>"]:::neutral
    n474["Generation 94<br/><small>Release</small>"]:::neutral
    n475["Generation 95<br/><small>Release</small>"]:::neutral
    n476["Generation 96<br/><small>Release</small>"]:::neutral
    n477["Generation 97<br/><small>Release</small>"]:::neutral
    n478["Generation 98<br/><small>Release</small>"]:::neutral
    n479["Generation 99<br/><small>Release</small>"]:::neutral
  end
  subgraph rendering["Trame · Rendering"]
    n480["The formats of a command's documents<br/><small>Technical choice</small>"]:::held
    n481["Documents in Markdown<br/><small>Technical choice</small>"]:::held
    n482["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n483["Kinds and views say what; renderers say how<br/><small>Architecture decision</small>"]:::held
    n484["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n485["The page in HTML<br/><small>Technical choice</small>"]:::held
    n486["Trame's documents, rendered by the library of documents<br/><small>Architecture decision</small>"]:::held
    n487["Figures in the terminal, as text<br/><small>Technical choice</small>"]:::held
    n488["The terminal in plain text<br/><small>Technical choice</small>"]:::held
  end
  subgraph scenarios["Trame · Scenarios"]
    n489["Add-ons, in the order chosen<br/><small>Scenario</small>"]:::held
    n490["A body amended runs amended<br/><small>Scenario</small>"]:::held
    n491["A day an amendment of a body is in force<br/><small>Decision</small>"]:::neutral
    n492["The described engine compiles the example<br/><small>Scenario</small>"]:::held
    n493["The documents write in the decided language<br/><small>Scenario</small>"]:::held
    n494["How the documents write what they show, checked<br/><small>Decision</small>"]:::neutral
    n495["EngineReckons<br/><small>Scenario</small>"]:::held
    n496["Shape of the example<br/><small>Decision</small>"]:::neutral
    n497["Expected differences on the example<br/><small>Decision</small>"]:::neutral
    n498["The names the sample add-ons give, and the order a choice gives them in: the second first.<br/><small>Decision</small>"]:::neutral
    n499["The first sample add-on<br/><small>Function</small>"]:::held
    n500["The graph as before<br/><small>Scenario</small>"]:::held
    n501["What the scenario of the judgment answers<br/><small>Decision</small>"]:::neutral
    n502["A project judges harder, never softer<br/><small>Scenario</small>"]:::held
    n503["The laws of the kinds hold<br/><small>Scenario</small>"]:::held
    n504["What the engine's reckoning is checked with<br/><small>Decision</small>"]:::neutral
    n505["A sample extension point<br/><small>Port</small>"]:::neutral
    n506["The sample add-ons, second first<br/><small>Technical choice</small>"]:::held
    n507["The second sample add-on<br/><small>Function</small>"]:::held
  end
  subgraph sdlc["Trame · SDLC"]
    n508["Advance<br/><small>Entry point</small>"]:::held
    n509["A generation advanced in one command<br/><small>Scenario</small>"]:::held
    n510["Who advances, and what changes<br/><small>Decision</small>"]:::neutral
    n511["Set the repository's settings<br/><small>Entry point</small>"]:::held
    n512["The decisions of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n513["The rules of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n514["GitHub merges once it holds, asked in a session<br/><small>Technical choice</small>"]:::unknown
    n515["GitHub merges once it holds, asked by its command line<br/><small>Technical choice</small>"]:::unknown
    n516["The candidate is checked by programs<br/><small>Obligation</small>"]:::neutral
    n517["The candidate plays the laws<br/><small>Check</small>"]:::unknown
    n518["The candidate runs on the machine<br/><small>Check</small>"]:::unknown
    n519["The commands Trame takes from std<br/><small>Technical choice</small>"]:::held
    n520["The commands Trame takes from libs/commands<br/><small>Technical choice</small>"]:::unknown
    n521["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n522["The candidate engine<br/><small>Artefact</small>"]:::unknown
    n523["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n524["The engine is verified<br/><small>Obligation</small>"]:::neutral
    n525["How a generation is made<br/><small>Policy</small>"]:::neutral
    n526["The graph page<br/><small>Artefact</small>"]:::unknown
    n527["How the graph page is opened<br/><small>Decision</small>"]:::neutral
    n528["The graph page opens<br/><small>Check</small>"]:::unknown
    n529["What the scenario of the graph page shows<br/><small>Decision</small>"]:::neutral
    n530["What the graph page is asked<br/><small>Function</small>"]:::held
    n531["How a generation advances<br/><small>Decision</small>"]:::neutral
    n532["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n533["The language serves what it says<br/><small>Obligation</small>"]:::neutral
    n534["The machine has what Trame needs<br/><small>Check</small>"]:::unknown
    n535["How the repository merges into main<br/><small>Decision</small>"]:::neutral
    n536["Trame's maintainers<br/><small>Role</small>"]:::neutral
    n537["How a change merges<br/><small>Policy</small>"]:::neutral
    n538["The next generation<br/><small>Shipment</small>"]:::unknown
    n539["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
    n540["Open the graph page<br/><small>Entry point</small>"]:::held
    n541["Trame's settings, as std's commands read them<br/><small>Scenario</small>"]:::held
    n542["The machines Trame runs on<br/><small>Decision</small>"]:::neutral
    n543["What the machine runs, for Trame<br/><small>Function</small>"]:::unknown
    n544["How a version is carried across Trame's repository<br/><small>Function</small>"]:::held
    n545["How Trame's pull requests are opened<br/><small>Function</small>"]:::held
    n546["Trame's settings in the scenarios<br/><small>Technical choice</small>"]:::held
    n547["trame plan runs in the engine<br/><small>Check</small>"]:::unknown
    n548["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n549["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n550["Read the repository's settings<br/><small>Entry point</small>"]:::held
    n551["The repository's projects<br/><small>Decision</small>"]:::neutral
    n552["The repository is read from GitHub<br/><small>Check</small>"]:::unknown
    n553["The repository left by hand, in the scenario<br/><small>Decision</small>"]:::neutral
    n554["The repository as decided<br/><small>Shipment</small>"]:::unknown
    n555["The repository's work on a machine<br/><small>Technical choice</small>"]:::unknown
    n556["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n557["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n558["The SDLC on the machine<br/><small>Technical choice</small>"]:::unknown
    n559["What the programs of Trame's SDLC say<br/><small>Message catalog</small>"]:::neutral
    n560["How the repository is set<br/><small>Policy</small>"]:::neutral
    n561["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
    n562["The engine<br/><small>Artefact</small>"]:::unknown
    n563["Trame's repository<br/><small>Decision</small>"]:::neutral
    n564["Trame's SDLC<br/><small>Component</small>"]:::neutral
    n565["What the machine must also have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph shipping["Trame · Shipping"]
    n566["The fingerprint of a program<br/><small>Decision</small>"]:::neutral
    n567["Evidence of the SDLC<br/><small>Function</small>"]:::held
    n568["Evidence sealed by attribution<br/><small>Technical choice</small>"]:::held
    n569["The plan of a run elsewhere<br/><small>Function</small>"]:::held
    n570["Ship only what holds<br/><small>Requirement</small>"]:::held
    n571["Criteria of shipping only what holds<br/><small>Acceptance criteria</small>"]:::held
    n572["Where the SDLC's evidence is kept<br/><small>Decision</small>"]:::neutral
  end
  subgraph standards["Trame · Standards"]
    n573["tree-sitter API<br/><small>Standard</small>"]:::neutral
    n574["TypeScript compiler API<br/><small>Standard</small>"]:::neutral
  end
  subgraph syntax["Trame · Syntax"]
    n575["Checks of a body<br/><small>Function</small>"]:::held
    n576["Captures<br/><small>Standard</small>"]:::neutral
    n577["Categories of literals<br/><small>Decision</small>"]:::neutral
    n578["How a literal is shown<br/><small>Decision</small>"]:::neutral
    n579["Roles of a literal<br/><small>Message catalog</small>"]:::neutral
    n580["tree-sitter says what it keeps aside<br/><small>Architecture decision</small>"]:::held
    n581["Every language is read alike, with tree-sitter<br/><small>Architecture decision</small>"]:::held
    n582["std's languages, read by the engine<br/><small>Technical choice</small>"]:::held
    n583["Syntax reader<br/><small>Function</small>"]:::held
  end
  subgraph terraform["Trame · Terraform"]
    n584["Attribute<br/><small>Syntax element</small>"]:::held
    n585["Comment<br/><small>Syntax element</small>"]:::held
    n586["Text<br/><small>Syntax element</small>"]:::held
    n587["HCL<br/><small>Standard</small>"]:::neutral
    n588["Value<br/><small>Syntax element</small>"]:::held
    n589["Module call<br/><small>Syntax element</small>"]:::held
    n590["Terraform<br/><small>Language</small>"]:::held
    n591["Terraform modules<br/><small>Standard</small>"]:::neutral
    n592["Terraform writer<br/><small>Function</small>"]:::held
  end
  subgraph typescript["Trame · TypeScript"]
    n593["Names of a program<br/><small>Decision</small>"]:::neutral
    n594["TypeScript writer<br/><small>Function</small>"]:::held
  end
  n29 -->|Deployed in| n12
  n29 -->|Deployed in| n28
  n29 -->|Depends on| n4
  n32 -->|Serves| n327
  n32 -->|Applied by| n33
  n33 -->|In| n1
  n33 -->|Serves| n328
  n34 -->|Verifies| n91
  n34 -->|In| n28
  n34 -->|Depends on| n91
  n34 -->|Depends on| n31
  n34 -->|Depends on| n19
  n34 -->|Depends on| n17
  n34 -->|Depends on| n108
  n34 -->|Depends on| n572
  n34 -->|Depends on| n35
  n34 -->|Depends on| n112
  n34 -->|Depends on| n212
  n36 -->|Verifies| n74
  n36 -->|Verifies| n142
  n36 -->|In| n28
  n36 -->|Depends on| n74
  n36 -->|Depends on| n20
  n36 -->|Depends on| n31
  n36 -->|Depends on| n27
  n36 -->|Depends on| n19
  n36 -->|Depends on| n17
  n36 -->|Depends on| n108
  n36 -->|Depends on| n5
  n36 -->|Depends on| n7
  n36 -->|Depends on| n112
  n36 -->|Depends on| n201
  n36 -->|Depends on| n37
  n36 -->|Depends on| n212
  n40 -->|Verifies| n583
  n40 -->|Verifies| n575
  n40 -->|Verifies| n289
  n40 -->|In| n28
  n40 -->|Depends on| n583
  n40 -->|Depends on| n575
  n40 -->|Depends on| n41
  n40 -->|Depends on| n205
  n40 -->|Depends on| n212
  n42 -->|Verifies| n259
  n42 -->|Verifies| n258
  n42 -->|In| n28
  n42 -->|Depends on| n4
  n42 -->|Depends on| n27
  n42 -->|Depends on| n112
  n42 -->|Depends on| n72
  n42 -->|Depends on| n211
  n42 -->|Depends on| n212
  n43 -->|Verifies| n77
  n43 -->|Verifies| n78
  n43 -->|Verifies| n136
  n43 -->|Verifies| n594
  n43 -->|Verifies| n592
  n43 -->|Verifies| n173
  n43 -->|Verifies| n280
  n43 -->|In| n28
  n43 -->|Depends on| n77
  n43 -->|Depends on| n31
  n43 -->|Depends on| n27
  n43 -->|Depends on| n112
  n43 -->|Depends on| n108
  n43 -->|Depends on| n39
  n43 -->|Depends on| n105
  n43 -->|Depends on| n202
  n43 -->|Depends on| n212
  n44 -->|Verifies| n96
  n44 -->|In| n28
  n44 -->|Depends on| n96
  n44 -->|Depends on| n20
  n44 -->|Depends on| n31
  n44 -->|Depends on| n112
  n44 -->|Depends on| n39
  n44 -->|Depends on| n67
  n44 -->|Depends on| n212
  n45 -->|Verifies| n90
  n45 -->|In| n28
  n45 -->|Depends on| n90
  n45 -->|Depends on| n31
  n45 -->|Depends on| n27
  n45 -->|Depends on| n19
  n45 -->|Depends on| n17
  n45 -->|Depends on| n108
  n45 -->|Depends on| n112
  n45 -->|Depends on| n202
  n45 -->|Depends on| n212
  n46 -->|Verifies| n82
  n46 -->|Verifies| n157
  n46 -->|Verifies| n276
  n46 -->|Verifies| n119
  n46 -->|Verifies| n120
  n46 -->|Verifies| n124
  n46 -->|Verifies| n131
  n46 -->|Verifies| n126
  n46 -->|Verifies| n128
  n46 -->|Verifies| n129
  n46 -->|Verifies| n130
  n46 -->|Verifies| n127
  n46 -->|Verifies| n125
  n46 -->|In| n28
  n46 -->|Depends on| n82
  n46 -->|Depends on| n20
  n46 -->|Depends on| n27
  n46 -->|Depends on| n121
  n46 -->|Depends on| n112
  n46 -->|Depends on| n202
  n46 -->|Depends on| n212
  n47 -->|Verifies| n87
  n47 -->|Verifies| n154
  n47 -->|Verifies| n140
  n47 -->|Verifies| n164
  n47 -->|In| n28
  n47 -->|Depends on| n87
  n47 -->|Depends on| n112
  n47 -->|Depends on| n108
  n47 -->|Depends on| n212
  n48 -->|Verifies| n91
  n48 -->|In| n28
  n48 -->|Depends on| n91
  n48 -->|Depends on| n31
  n48 -->|Depends on| n19
  n48 -->|Depends on| n17
  n48 -->|Depends on| n108
  n48 -->|Depends on| n572
  n48 -->|Depends on| n62
  n48 -->|Depends on| n112
  n48 -->|Depends on| n212
  n49 -->|Verifies| n83
  n49 -->|In| n28
  n49 -->|Depends on| n83
  n49 -->|Depends on| n66
  n49 -->|Depends on| n212
  n50 -->|Verifies| n84
  n50 -->|In| n28
  n50 -->|Depends on| n84
  n50 -->|Depends on| n31
  n50 -->|Depends on| n112
  n50 -->|Depends on| n212
  n51 -->|Verifies| n138
  n51 -->|Verifies| n156
  n51 -->|In| n28
  n51 -->|Depends on| n138
  n51 -->|Depends on| n20
  n51 -->|Depends on| n19
  n51 -->|Depends on| n3
  n51 -->|Depends on| n68
  n51 -->|Depends on| n62
  n51 -->|Depends on| n567
  n51 -->|Depends on| n7
  n51 -->|Depends on| n212
  n52 -->|Verifies| n99
  n52 -->|In| n28
  n52 -->|Depends on| n99
  n52 -->|Depends on| n138
  n52 -->|Depends on| n163
  n52 -->|Depends on| n19
  n52 -->|Depends on| n27
  n52 -->|Depends on| n112
  n52 -->|Depends on| n202
  n52 -->|Depends on| n212
  n53 -->|Verifies| n80
  n53 -->|Verifies| n88
  n53 -->|Verifies| n85
  n53 -->|In| n28
  n53 -->|Depends on| n80
  n53 -->|Depends on| n85
  n53 -->|Depends on| n20
  n53 -->|Depends on| n27
  n53 -->|Depends on| n112
  n53 -->|Depends on| n62
  n53 -->|Depends on| n212
  n54 -->|Verifies| n94
  n54 -->|Verifies| n171
  n54 -->|Verifies| n254
  n54 -->|In| n28
  n54 -->|Depends on| n94
  n54 -->|Depends on| n20
  n54 -->|Depends on| n31
  n54 -->|Depends on| n27
  n54 -->|Depends on| n19
  n54 -->|Depends on| n17
  n54 -->|Depends on| n108
  n54 -->|Depends on| n68
  n54 -->|Depends on| n62
  n54 -->|Depends on| n112
  n54 -->|Depends on| n212
  n54 -->|Depends on| n572
  n55 -->|Verifies| n101
  n55 -->|Verifies| n271
  n55 -->|Verifies| n253
  n55 -->|Verifies| n267
  n55 -->|In| n28
  n55 -->|Depends on| n101
  n55 -->|Depends on| n20
  n55 -->|Depends on| n31
  n55 -->|Depends on| n5
  n55 -->|Depends on| n19
  n55 -->|Depends on| n17
  n55 -->|Depends on| n108
  n55 -->|Depends on| n68
  n55 -->|Depends on| n62
  n55 -->|Depends on| n112
  n55 -->|Depends on| n212
  n55 -->|Depends on| n107
  n56 -->|Verifies| n79
  n56 -->|Verifies| n268
  n56 -->|In| n28
  n56 -->|Depends on| n79
  n56 -->|Depends on| n20
  n56 -->|Depends on| n31
  n56 -->|Depends on| n27
  n56 -->|Depends on| n68
  n56 -->|Depends on| n112
  n56 -->|Depends on| n212
  n56 -->|Depends on| n226
  n57 -->|Verifies| n100
  n57 -->|Verifies| n271
  n57 -->|Verifies| n253
  n57 -->|In| n28
  n57 -->|Depends on| n100
  n57 -->|Depends on| n20
  n57 -->|Depends on| n31
  n57 -->|Depends on| n19
  n57 -->|Depends on| n17
  n57 -->|Depends on| n108
  n57 -->|Depends on| n68
  n57 -->|Depends on| n112
  n57 -->|Depends on| n212
  n58 -->|Verifies| n89
  n58 -->|In| n28
  n58 -->|Depends on| n89
  n58 -->|Depends on| n87
  n58 -->|Depends on| n112
  n58 -->|Depends on| n212
  n59 -->|Verifies| n81
  n59 -->|Verifies| n118
  n59 -->|In| n28
  n59 -->|Depends on| n81
  n59 -->|Depends on| n20
  n59 -->|Depends on| n31
  n59 -->|Depends on| n68
  n59 -->|Depends on| n62
  n59 -->|Depends on| n112
  n59 -->|Depends on| n212
  n60 -->|Verifies| n80
  n60 -->|Verifies| n88
  n60 -->|Verifies| n85
  n60 -->|Verifies| n95
  n60 -->|In| n28
  n60 -->|Depends on| n80
  n60 -->|Depends on| n85
  n60 -->|Depends on| n88
  n60 -->|Depends on| n87
  n60 -->|Depends on| n20
  n60 -->|Depends on| n27
  n60 -->|Depends on| n112
  n60 -->|Depends on| n62
  n60 -->|Depends on| n202
  n60 -->|Depends on| n212
  n61 -->|Verifies| n86
  n61 -->|Verifies| n73
  n61 -->|Verifies| n98
  n61 -->|In| n28
  n61 -->|Depends on| n86
  n61 -->|Depends on| n20
  n61 -->|Depends on| n31
  n61 -->|Depends on| n19
  n61 -->|Depends on| n17
  n61 -->|Depends on| n110
  n61 -->|Depends on| n62
  n61 -->|Depends on| n112
  n61 -->|Depends on| n212
  n61 -->|Depends on| n115
  n61 -->|Depends on| n108
  n63 -->|Verifies| n86
  n63 -->|Verifies| n92
  n63 -->|Verifies| n98
  n63 -->|In| n28
  n63 -->|Depends on| n86
  n63 -->|Depends on| n20
  n63 -->|Depends on| n31
  n63 -->|Depends on| n19
  n63 -->|Depends on| n17
  n63 -->|Depends on| n108
  n63 -->|Depends on| n68
  n63 -->|Depends on| n62
  n63 -->|Depends on| n110
  n63 -->|Depends on| n169
  n63 -->|Depends on| n112
  n63 -->|Depends on| n212
  n63 -->|Depends on| n107
  n63 -->|Depends on| n115
  n64 -->|Verifies| n90
  n64 -->|Verifies| n151
  n64 -->|In| n28
  n64 -->|Depends on| n90
  n64 -->|Depends on| n7
  n64 -->|Depends on| n5
  n64 -->|Depends on| n27
  n64 -->|Depends on| n19
  n64 -->|Depends on| n17
  n64 -->|Depends on| n108
  n64 -->|Depends on| n112
  n64 -->|Depends on| n158
  n64 -->|Depends on| n38
  n64 -->|Depends on| n210
  n64 -->|Depends on| n212
  n65 -->|Verifies| n93
  n65 -->|Verifies| n254
  n65 -->|In| n28
  n65 -->|Depends on| n93
  n65 -->|Depends on| n20
  n65 -->|Depends on| n31
  n65 -->|Depends on| n112
  n65 -->|Depends on| n212
  n65 -->|Depends on| n107
  n65 -->|Depends on| n62
  n69 -->|Verifies| n97
  n69 -->|Verifies| n91
  n69 -->|Verifies| n567
  n69 -->|Verifies| n159
  n69 -->|Verifies| n569
  n69 -->|Verifies| n260
  n69 -->|Verifies| n142
  n69 -->|In| n28
  n69 -->|Depends on| n97
  n69 -->|Depends on| n91
  n69 -->|Depends on| n20
  n69 -->|Depends on| n31
  n69 -->|Depends on| n27
  n69 -->|Depends on| n19
  n69 -->|Depends on| n17
  n69 -->|Depends on| n6
  n69 -->|Depends on| n7
  n69 -->|Depends on| n138
  n69 -->|Depends on| n3
  n69 -->|Depends on| n203
  n69 -->|Depends on| n108
  n69 -->|Depends on| n572
  n69 -->|Depends on| n68
  n69 -->|Depends on| n62
  n69 -->|Depends on| n112
  n69 -->|Depends on| n212
  n70 -->|Verifies| n97
  n70 -->|Verifies| n159
  n70 -->|In| n28
  n70 -->|Depends on| n97
  n70 -->|Depends on| n20
  n70 -->|Depends on| n27
  n70 -->|Depends on| n19
  n70 -->|Depends on| n17
  n70 -->|Depends on| n6
  n70 -->|Depends on| n7
  n70 -->|Depends on| n138
  n70 -->|Depends on| n3
  n70 -->|Depends on| n159
  n70 -->|Depends on| n202
  n70 -->|Depends on| n108
  n70 -->|Depends on| n572
  n70 -->|Depends on| n68
  n70 -->|Depends on| n62
  n70 -->|Depends on| n112
  n70 -->|Depends on| n212
  n71 -->|Verifies| n75
  n71 -->|Verifies| n76
  n71 -->|Verifies| n251
  n71 -->|In| n28
  n71 -->|Depends on| n75
  n71 -->|Depends on| n31
  n71 -->|Depends on| n19
  n71 -->|Depends on| n17
  n71 -->|Depends on| n112
  n71 -->|Depends on| n38
  n71 -->|Depends on| n212
  n73 -->|Serves| n327
  n73 -->|Depends on| n165
  n73 -->|Depends on| n202
  n74 -->|Serves| n327
  n74 -->|Part of| n29
  n74 -->|Depends on| n87
  n74 -->|Depends on| n142
  n74 -->|Depends on| n112
  n74 -->|Depends on| n108
  n74 -->|Depends on| n168
  n74 -->|Depends on| n166
  n74 -->|Depends on| n248
  n74 -->|Depends on| n282
  n74 -->|Depends on| n113
  n74 -->|Depends on| n21
  n74 -->|Depends on| n6
  n74 -->|Depends on| n5
  n74 -->|Depends on| n7
  n74 -->|Depends on| n17
  n74 -->|Depends on| n8
  n74 -->|Depends on| n143
  n74 -->|Depends on| n26
  n74 -->|Depends on| n202
  n74 -->|Depends on| n201
  n74 -->|Depends on| n169
  n74 -->|Depends on| n170
  n74 -->|Depends on| n172
  n74 -->|Depends on| n171
  n74 -->|Depends on| n3
  n74 -->|Depends on| n156
  n74 -->|Depends on| n107
  n75 -->|Serves| n334
  n75 -->|Part of| n29
  n75 -->|Depends on| n87
  n75 -->|Depends on| n76
  n75 -->|Depends on| n0
  n75 -->|Depends on| n26
  n75 -->|Depends on| n202
  n76 -->|Serves| n334
  n76 -->|Depends on| n87
  n76 -->|Depends on| n152
  n76 -->|Depends on| n18
  n76 -->|Depends on| n158
  n76 -->|Depends on| n156
  n76 -->|Depends on| n108
  n76 -->|Depends on| n17
  n76 -->|Depends on| n202
  n76 -->|Depends on| n102
  n77 -->|Serves| n327
  n77 -->|Part of| n29
  n77 -->|Depends on| n87
  n77 -->|Depends on| n78
  n77 -->|Depends on| n7
  n77 -->|Depends on| n17
  n77 -->|Depends on| n26
  n77 -->|Depends on| n202
  n78 -->|Serves| n327
  n78 -->|Depends on| n87
  n78 -->|Depends on| n136
  n78 -->|Depends on| n202
  n79 -->|Serves| n334
  n79 -->|Part of| n29
  n79 -->|Depends on| n87
  n79 -->|Depends on| n16
  n79 -->|Depends on| n226
  n79 -->|Depends on| n108
  n79 -->|Depends on| n5
  n79 -->|Depends on| n7
  n79 -->|Depends on| n17
  n79 -->|Depends on| n232
  n79 -->|Depends on| n26
  n79 -->|Depends on| n202
  n80 -->|Serves| n327
  n80 -->|Part of| n29
  n80 -->|Depends on| n112
  n80 -->|Depends on| n87
  n80 -->|Depends on| n95
  n80 -->|Depends on| n138
  n80 -->|Depends on| n163
  n80 -->|Depends on| n78
  n80 -->|Depends on| n88
  n80 -->|Depends on| n7
  n80 -->|Depends on| n17
  n80 -->|Depends on| n19
  n80 -->|Depends on| n26
  n80 -->|Depends on| n202
  n80 -->|Depends on| n76
  n80 -->|Depends on| n0
  n80 -->|Depends on| n89
  n81 -->|Serves| n327
  n81 -->|Part of| n29
  n81 -->|Depends on| n87
  n81 -->|Depends on| n136
  n81 -->|Depends on| n78
  n81 -->|Depends on| n2
  n81 -->|Depends on| n118
  n81 -->|Depends on| n234
  n81 -->|Depends on| n117
  n81 -->|Depends on| n5
  n81 -->|Depends on| n7
  n81 -->|Depends on| n17
  n81 -->|Depends on| n26
  n81 -->|Depends on| n202
  n82 -->|Serves| n327
  n82 -->|Part of| n29
  n82 -->|Depends on| n87
  n82 -->|Depends on| n122
  n82 -->|Depends on| n26
  n82 -->|Depends on| n202
  n82 -->|Depends on| n73
  n83 -->|Serves| n327
  n83 -->|Depends on| n30
  n84 -->|Serves| n327
  n84 -->|Part of| n29
  n84 -->|Depends on| n87
  n84 -->|Depends on| n83
  n84 -->|Depends on| n5
  n84 -->|Depends on| n7
  n84 -->|Depends on| n17
  n84 -->|Depends on| n26
  n84 -->|Depends on| n112
  n84 -->|Depends on| n202
  n85 -->|Serves| n327
  n85 -->|Part of| n29
  n85 -->|Depends on| n87
  n85 -->|Depends on| n88
  n85 -->|Depends on| n163
  n85 -->|Depends on| n26
  n85 -->|Depends on| n202
  n86 -->|Serves| n334
  n86 -->|Part of| n29
  n86 -->|Depends on| n87
  n86 -->|Depends on| n108
  n86 -->|Depends on| n156
  n86 -->|Depends on| n18
  n86 -->|Depends on| n110
  n86 -->|Depends on| n169
  n86 -->|Depends on| n5
  n86 -->|Depends on| n7
  n86 -->|Depends on| n17
  n86 -->|Depends on| n26
  n86 -->|Depends on| n202
  n86 -->|Depends on| n19
  n86 -->|Depends on| n112
  n86 -->|Depends on| n92
  n86 -->|Depends on| n107
  n86 -->|Depends on| n73
  n86 -->|Depends on| n88
  n86 -->|Depends on| n98
  n86 -->|Depends on| n142
  n87 -->|Serves| n327
  n87 -->|Depends on| n112
  n87 -->|Depends on| n138
  n87 -->|Depends on| n137
  n87 -->|Depends on| n149
  n87 -->|Depends on| n163
  n87 -->|Depends on| n151
  n87 -->|Depends on| n26
  n87 -->|Depends on| n19
  n87 -->|Depends on| n3
  n87 -->|Depends on| n332
  n87 -->|Depends on| n202
  n87 -->|Depends on| n108
  n87 -->|Depends on| n158
  n87 -->|Depends on| n88
  n87 -->|Depends on| n106
  n87 -->|Depends on| n152
  n87 -->|Depends on| n17
  n87 -->|Depends on| n5
  n87 -->|Depends on| n583
  n87 -->|Depends on| n154
  n87 -->|Depends on| n140
  n87 -->|Depends on| n164
  n87 -->|Depends on| n156
  n88 -->|Serves| n327
  n88 -->|Depends on| n165
  n88 -->|Depends on| n202
  n89 -->|Serves| n327
  n89 -->|Depends on| n236
  n89 -->|Depends on| n78
  n89 -->|Depends on| n136
  n89 -->|Depends on| n2
  n89 -->|Depends on| n118
  n89 -->|Depends on| n234
  n89 -->|Depends on| n17
  n89 -->|Depends on| n202
  n90 -->|Serves| n334
  n90 -->|Part of| n29
  n90 -->|Depends on| n87
  n90 -->|Depends on| n151
  n90 -->|Depends on| n7
  n90 -->|Depends on| n26
  n90 -->|Depends on| n202
  n91 -->|Serves| n570
  n91 -->|Part of| n29
  n91 -->|Depends on| n112
  n91 -->|Depends on| n87
  n91 -->|Depends on| n567
  n91 -->|Depends on| n7
  n91 -->|Depends on| n17
  n91 -->|Depends on| n26
  n91 -->|Depends on| n202
  n92 -->|Serves| n334
  n93 -->|Serves| n334
  n93 -->|Part of| n29
  n93 -->|Depends on| n87
  n93 -->|Depends on| n108
  n93 -->|Depends on| n156
  n93 -->|Depends on| n107
  n93 -->|Depends on| n5
  n93 -->|Depends on| n6
  n93 -->|Depends on| n17
  n93 -->|Depends on| n26
  n93 -->|Depends on| n202
  n94 -->|Serves| n334
  n94 -->|Part of| n29
  n94 -->|Depends on| n87
  n94 -->|Depends on| n108
  n94 -->|Depends on| n156
  n94 -->|Depends on| n152
  n94 -->|Depends on| n199
  n94 -->|Depends on| n198
  n94 -->|Depends on| n172
  n94 -->|Depends on| n171
  n94 -->|Depends on| n5
  n94 -->|Depends on| n7
  n94 -->|Depends on| n6
  n94 -->|Depends on| n17
  n94 -->|Depends on| n8
  n94 -->|Depends on| n143
  n94 -->|Depends on| n3
  n94 -->|Depends on| n26
  n94 -->|Depends on| n202
  n94 -->|Depends on| n201
  n94 -->|Depends on| n173
  n94 -->|Depends on| n97
  n94 -->|Depends on| n112
  n95 -->|Serves| n327
  n95 -->|Depends on| n87
  n95 -->|Depends on| n163
  n95 -->|Depends on| n26
  n96 -->|Serves| n327
  n96 -->|Part of| n29
  n96 -->|Depends on| n77
  n96 -->|Depends on| n19
  n97 -->|Serves| n570
  n97 -->|Part of| n29
  n97 -->|Depends on| n112
  n97 -->|Depends on| n87
  n97 -->|Depends on| n81
  n97 -->|Depends on| n136
  n97 -->|Depends on| n78
  n97 -->|Depends on| n567
  n97 -->|Depends on| n569
  n97 -->|Depends on| n570
  n97 -->|Depends on| n2
  n97 -->|Depends on| n118
  n97 -->|Depends on| n566
  n97 -->|Depends on| n19
  n97 -->|Depends on| n88
  n97 -->|Depends on| n5
  n97 -->|Depends on| n7
  n97 -->|Depends on| n17
  n97 -->|Depends on| n26
  n97 -->|Depends on| n142
  n97 -->|Depends on| n202
  n97 -->|Depends on| n89
  n98 -->|Serves| n334
  n98 -->|Depends on| n115
  n98 -->|Depends on| n110
  n98 -->|Depends on| n108
  n98 -->|Depends on| n156
  n98 -->|Depends on| n92
  n98 -->|Depends on| n5
  n98 -->|Depends on| n17
  n98 -->|Depends on| n202
  n99 -->|Serves| n327
  n99 -->|Part of| n29
  n99 -->|Depends on| n87
  n99 -->|Depends on| n138
  n99 -->|Depends on| n163
  n99 -->|Depends on| n149
  n99 -->|Depends on| n26
  n99 -->|Depends on| n202
  n100 -->|Serves| n334
  n100 -->|Part of| n29
  n100 -->|Depends on| n87
  n100 -->|Depends on| n5
  n100 -->|Depends on| n7
  n100 -->|Depends on| n17
  n100 -->|Depends on| n232
  n100 -->|Depends on| n19
  n100 -->|Depends on| n112
  n100 -->|Depends on| n26
  n100 -->|Depends on| n202
  n101 -->|Serves| n334
  n101 -->|Part of| n29
  n101 -->|Depends on| n87
  n101 -->|Depends on| n108
  n101 -->|Depends on| n156
  n101 -->|Depends on| n5
  n101 -->|Depends on| n7
  n101 -->|Depends on| n107
  n101 -->|Depends on| n18
  n101 -->|Depends on| n169
  n101 -->|Depends on| n17
  n101 -->|Depends on| n15
  n101 -->|Depends on| n225
  n101 -->|Depends on| n26
  n101 -->|Depends on| n202
  n101 -->|Depends on| n19
  n101 -->|Depends on| n112
  n118 -->|Serves| n327
  n118 -->|Depends on| n13
  n118 -->|Depends on| n116
  n119 -->|Serves| n327
  n119 -->|Depends on| n202
  n120 -->|Implements| n122
  n120 -->|Depends on| n3
  n120 -->|Depends on| n119
  n120 -->|Depends on| n202
  n123 -->|Chooses| n120
  n123 -->|Chooses| n124
  n123 -->|Chooses| n131
  n123 -->|Chooses| n126
  n123 -->|Chooses| n128
  n123 -->|Chooses| n129
  n123 -->|Chooses| n130
  n123 -->|Chooses| n127
  n123 -->|Chooses| n125
  n123 -->|In| n12
  n123 -->|In| n28
  n124 -->|Implements| n122
  n124 -->|Depends on| n6
  n124 -->|Depends on| n5
  n124 -->|Depends on| n7
  n124 -->|Depends on| n17
  n124 -->|Depends on| n121
  n124 -->|Depends on| n119
  n124 -->|Depends on| n202
  n125 -->|Implements| n122
  n125 -->|Depends on| n6
  n125 -->|Depends on| n5
  n125 -->|Depends on| n7
  n125 -->|Depends on| n15
  n125 -->|Depends on| n108
  n125 -->|Depends on| n17
  n125 -->|Depends on| n119
  n125 -->|Depends on| n202
  n126 -->|Implements| n122
  n126 -->|Depends on| n6
  n126 -->|Depends on| n7
  n126 -->|Depends on| n21
  n126 -->|Depends on| n17
  n126 -->|Depends on| n121
  n126 -->|Depends on| n119
  n126 -->|Depends on| n202
  n127 -->|Implements| n122
  n127 -->|Depends on| n16
  n127 -->|Depends on| n19
  n127 -->|Depends on| n119
  n127 -->|Depends on| n202
  n128 -->|Implements| n122
  n128 -->|Depends on| n6
  n128 -->|Depends on| n7
  n128 -->|Depends on| n10
  n128 -->|Depends on| n17
  n128 -->|Depends on| n121
  n128 -->|Depends on| n119
  n128 -->|Depends on| n202
  n129 -->|Implements| n122
  n129 -->|Depends on| n119
  n129 -->|Depends on| n202
  n130 -->|Implements| n122
  n130 -->|Depends on| n3
  n130 -->|Depends on| n121
  n130 -->|Depends on| n119
  n130 -->|Depends on| n202
  n131 -->|Implements| n122
  n131 -->|Depends on| n6
  n131 -->|Depends on| n7
  n131 -->|Depends on| n19
  n131 -->|Depends on| n17
  n131 -->|Depends on| n121
  n131 -->|Depends on| n119
  n131 -->|Depends on| n202
  n132 -->|In| n12
  n132 -->|In| n24
  n132 -->|In| n28
  n132 -->|In| n1
  n132 -->|Serves| n334
  n134 -->|Serves| n334
  n134 -->|Applied by| n132
  n134 -->|Applied by| n208
  n135 -->|Serves| n334
  n136 -->|Serves| n327
  n136 -->|Depends on| n112
  n136 -->|Depends on| n108
  n136 -->|Depends on| n17
  n136 -->|Depends on| n165
  n136 -->|Depends on| n18
  n136 -->|Depends on| n173
  n136 -->|Depends on| n203
  n136 -->|Depends on| n107
  n137 -->|Serves| n327
  n137 -->|Depends on| n103
  n137 -->|Depends on| n155
  n137 -->|Depends on| n158
  n137 -->|Depends on| n18
  n137 -->|Depends on| n108
  n137 -->|Depends on| n213
  n137 -->|Depends on| n159
  n138 -->|Serves| n327
  n138 -->|Depends on| n108
  n138 -->|Depends on| n332
  n138 -->|Depends on| n139
  n138 -->|Depends on| n158
  n138 -->|Depends on| n155
  n138 -->|Depends on| n13
  n138 -->|Depends on| n5
  n138 -->|Depends on| n17
  n138 -->|Depends on| n160
  n138 -->|Depends on| n156
  n138 -->|Depends on| n146
  n138 -->|Depends on| n165
  n138 -->|Depends on| n173
  n138 -->|Depends on| n18
  n138 -->|Depends on| n203
  n138 -->|Depends on| n144
  n138 -->|Depends on| n142
  n138 -->|Depends on| n10
  n138 -->|Depends on| n107
  n138 -->|Depends on| n147
  n139 -->|Serves| n327
  n140 -->|Serves| n327
  n140 -->|Depends on| n112
  n140 -->|Depends on| n3
  n140 -->|Depends on| n19
  n140 -->|Depends on| n210
  n142 -->|Serves| n327
  n142 -->|Depends on| n108
  n142 -->|Depends on| n168
  n142 -->|Depends on| n156
  n142 -->|Depends on| n5
  n142 -->|Depends on| n17
  n142 -->|Depends on| n8
  n142 -->|Depends on| n143
  n144 -->|Serves| n327
  n145 -->|Serves| n327
  n146 -->|Serves| n327
  n146 -->|Depends on| n18
  n146 -->|Depends on| n203
  n146 -->|Depends on| n155
  n146 -->|Depends on| n158
  n146 -->|Depends on| n133
  n146 -->|Depends on| n145
  n146 -->|Depends on| n335
  n146 -->|Depends on| n108
  n146 -->|Depends on| n232
  n146 -->|Depends on| n135
  n146 -->|Depends on| n144
  n147 -->|Serves| n327
  n147 -->|Depends on| n332
  n147 -->|Depends on| n203
  n149 -->|Serves| n327
  n149 -->|Depends on| n9
  n149 -->|Depends on| n173
  n149 -->|Depends on| n109
  n149 -->|Depends on| n108
  n149 -->|Depends on| n329
  n149 -->|Depends on| n326
  n149 -->|Depends on| n145
  n149 -->|Depends on| n330
  n149 -->|Depends on| n331
  n149 -->|Depends on| n158
  n149 -->|Depends on| n5
  n149 -->|Depends on| n17
  n149 -->|Depends on| n156
  n149 -->|Depends on| n146
  n149 -->|Depends on| n18
  n149 -->|Depends on| n107
  n149 -->|Depends on| n209
  n149 -->|Depends on| n181
  n149 -->|Depends on| n175
  n149 -->|Depends on| n177
  n149 -->|Depends on| n185
  n149 -->|Depends on| n194
  n149 -->|Depends on| n191
  n149 -->|Depends on| n189
  n149 -->|Depends on| n179
  n150 -->|Serves| n193
  n150 -->|Applied by| n149
  n150 -->|Applied by| n163
  n151 -->|Serves| n334
  n151 -->|Depends on| n108
  n151 -->|Depends on| n158
  n151 -->|Depends on| n5
  n151 -->|Depends on| n17
  n151 -->|Depends on| n18
  n151 -->|Depends on| n210
  n152 -->|Serves| n334
  n152 -->|Depends on| n155
  n152 -->|Depends on| n18
  n152 -->|Depends on| n210
  n154 -->|Serves| n327
  n154 -->|Depends on| n108
  n154 -->|Depends on| n325
  n154 -->|Depends on| n153
  n154 -->|Depends on| n3
  n154 -->|Depends on| n152
  n154 -->|Depends on| n163
  n154 -->|Depends on| n208
  n155 -->|Serves| n327
  n155 -->|Depends on| n574
  n156 -->|Serves| n327
  n156 -->|Depends on| n108
  n156 -->|Depends on| n5
  n156 -->|Depends on| n17
  n156 -->|Depends on| n169
  n156 -->|Depends on| n18
  n156 -->|Depends on| n107
  n157 -->|Serves| n327
  n157 -->|Implements| n10
  n157 -->|Depends on| n5
  n157 -->|Depends on| n17
  n157 -->|Depends on| n8
  n157 -->|Depends on| n148
  n157 -->|Depends on| n23
  n158 -->|Serves| n327
  n158 -->|Depends on| n196
  n159 -->|Serves| n327
  n159 -->|Depends on| n202
  n160 -->|Serves| n327
  n160 -->|Depends on| n158
  n160 -->|Depends on| n162
  n160 -->|Depends on| n30
  n160 -->|Depends on| n9
  n160 -->|Depends on| n23
  n160 -->|Depends on| n8
  n160 -->|Depends on| n17
  n160 -->|Depends on| n155
  n160 -->|Depends on| n104
  n160 -->|Depends on| n203
  n160 -->|Depends on| n109
  n160 -->|Depends on| n18
  n161 -->|Serves| n334
  n161 -->|Applied by| n146
  n161 -->|Applied by| n163
  n163 -->|Serves| n327
  n163 -->|Depends on| n173
  n163 -->|Depends on| n103
  n163 -->|Depends on| n114
  n163 -->|Depends on| n108
  n163 -->|Depends on| n13
  n163 -->|Depends on| n5
  n163 -->|Depends on| n17
  n163 -->|Depends on| n18
  n163 -->|Depends on| n156
  n163 -->|Depends on| n210
  n163 -->|Depends on| n213
  n163 -->|Depends on| n183
  n163 -->|Depends on| n175
  n163 -->|Depends on| n191
  n163 -->|Depends on| n187
  n164 -->|Serves| n327
  n164 -->|Depends on| n5
  n164 -->|Depends on| n17
  n164 -->|Depends on| n108
  n164 -->|Depends on| n156
  n164 -->|Depends on| n141
  n165 -->|Serves| n327
  n165 -->|Depends on| n111
  n165 -->|Depends on| n108
  n165 -->|Depends on| n17
  n165 -->|Depends on| n18
  n165 -->|Depends on| n173
  n165 -->|Depends on| n203
  n166 -->|Refines| n327
  n167 -->|Accepts| n166
  n171 -->|Serves| n327
  n171 -->|Depends on| n172
  n173 -->|Serves| n327
  n173 -->|Depends on| n583
  n173 -->|Depends on| n575
  n173 -->|Depends on| n594
  n173 -->|Depends on| n590
  n173 -->|Depends on| n591
  n173 -->|Depends on| n592
  n173 -->|Depends on| n13
  n173 -->|Depends on| n5
  n173 -->|Depends on| n17
  n173 -->|Depends on| n205
  n174 -->|Serves| n327
  n174 -->|Applied by| n173
  n175 -->|Refines| n193
  n176 -->|Accepts| n175
  n177 -->|Refines| n193
  n178 -->|Accepts| n177
  n179 -->|Refines| n193
  n180 -->|Accepts| n179
  n181 -->|Refines| n193
  n182 -->|Accepts| n181
  n183 -->|Refines| n193
  n184 -->|Accepts| n183
  n185 -->|Refines| n193
  n186 -->|Accepts| n185
  n187 -->|Refines| n193
  n188 -->|Accepts| n187
  n189 -->|Refines| n191
  n189 -->|Depends on| n191
  n190 -->|Accepts| n189
  n191 -->|Refines| n193
  n192 -->|Accepts| n191
  n194 -->|Refines| n193
  n195 -->|Accepts| n194
  n196 -->|Refines| n336
  n197 -->|Accepts| n196
  n199 -->|Refines| n336
  n200 -->|Accepts| n199
  n201 -->|Written in| n208
  n201 -->|Depends on| n208
  n202 -->|Written in| n208
  n202 -->|Depends on| n208
  n203 -->|Written in| n208
  n203 -->|Depends on| n208
  n204 -->|Serves| n334
  n204 -->|Applied by| n203
  n204 -->|Applied by| n213
  n204 -->|Applied by| n202
  n204 -->|Applied by| n212
  n204 -->|Applied by| n201
  n205 -->|Written in| n208
  n206 -->|Written in| n208
  n207 -->|Written in| n208
  n209 -->|Written in| n208
  n210 -->|Written in| n208
  n211 -->|Written in| n208
  n212 -->|Written in| n208
  n212 -->|Depends on| n208
  n213 -->|Written in| n208
  n213 -->|Depends on| n208
  n214 -->|Written in| n208
  n215 -->|Serves| n334
  n217 -->|Serves| n334
  n219 -->|Serves| n334
  n222 -->|Serves| n334
  n223 -->|Serves| n334
  n225 -->|Serves| n334
  n227 -->|Serves| n334
  n228 -->|Serves| n334
  n232 -->|Serves| n334
  n235 -->|In| n12
  n235 -->|In| n28
  n235 -->|Serves| n328
  n237 -->|Serves| n327
  n237 -->|Applied by| n235
  n238 -->|Chooses| n251
  n238 -->|In| n12
  n238 -->|In| n28
  n238 -->|Serves| n328
  n239 -->|Chooses| n273
  n239 -->|In| n12
  n239 -->|In| n28
  n239 -->|Serves| n328
  n240 -->|Implements| n5
  n241 -->|Implements| n6
  n242 -->|Implements| n7
  n244 -->|Chooses| n284
  n244 -->|In| n12
  n244 -->|In| n28
  n244 -->|Serves| n328
  n245 -->|Implements| n2
  n245 -->|Uses| n218
  n246 -->|Chooses| n245
  n246 -->|In| n12
  n246 -->|In| n28
  n246 -->|Serves| n328
  n247 -->|Implements| n19
  n247 -->|Implements| n21
  n247 -->|Implements| n20
  n247 -->|Depends on| n248
  n247 -->|Depends on| n17
  n247 -->|Depends on| n112
  n247 -->|Depends on| n211
  n249 -->|Chooses| n256
  n249 -->|Chooses| n267
  n249 -->|In| n28
  n249 -->|Serves| n328
  n250 -->|Chooses| n258
  n250 -->|Chooses| n280
  n250 -->|Chooses| n268
  n250 -->|Chooses| n247
  n250 -->|In| n28
  n250 -->|Serves| n328
  n251 -->|Implements| n0
  n251 -->|Depends on| n5
  n251 -->|Depends on| n7
  n253 -->|Depends on| n6
  n253 -->|Depends on| n7
  n253 -->|Depends on| n5
  n253 -->|Depends on| n17
  n254 -->|Depends on| n6
  n254 -->|Depends on| n7
  n254 -->|Depends on| n5
  n254 -->|Depends on| n17
  n254 -->|Depends on| n255
  n254 -->|Depends on| n108
  n256 -->|Implements| n5
  n256 -->|Implements| n7
  n256 -->|Implements| n6
  n256 -->|Implements| n31
  n256 -->|Depends on| n17
  n256 -->|Depends on| n257
  n256 -->|Depends on| n211
  n258 -->|Implements| n26
  n258 -->|Implements| n27
  n258 -->|Depends on| n252
  n258 -->|Depends on| n211
  n259 -->|Implements| n4
  n259 -->|Depends on| n26
  n259 -->|Depends on| n112
  n259 -->|Depends on| n106
  n259 -->|Depends on| n211
  n260 -->|Implements| n8
  n261 -->|Chooses| n240
  n261 -->|Chooses| n242
  n261 -->|Chooses| n241
  n261 -->|Chooses| n264
  n261 -->|Chooses| n265
  n261 -->|Chooses| n266
  n261 -->|Chooses| n281
  n261 -->|Chooses| n270
  n261 -->|Chooses| n269
  n261 -->|In| n12
  n261 -->|Serves| n328
  n262 -->|Implements| n17
  n263 -->|Chooses| n262
  n263 -->|Chooses| n260
  n263 -->|Chooses| n259
  n263 -->|Chooses| n274
  n263 -->|In| n12
  n263 -->|In| n28
  n263 -->|Serves| n328
  n264 -->|Implements| n19
  n264 -->|Depends on| n288
  n264 -->|Depends on| n113
  n265 -->|Implements| n21
  n265 -->|Depends on| n288
  n266 -->|Implements| n26
  n266 -->|Depends on| n211
  n267 -->|Implements| n15
  n267 -->|Depends on| n7
  n267 -->|Depends on| n17
  n267 -->|Depends on| n108
  n267 -->|Depends on| n225
  n268 -->|Implements| n16
  n269 -->|Implements| n15
  n270 -->|Implements| n16
  n271 -->|Depends on| n253
  n271 -->|Depends on| n254
  n272 -->|Chooses| n271
  n272 -->|In| n12
  n272 -->|In| n28
  n272 -->|Serves| n328
  n273 -->|Implements| n30
  n273 -->|Uses| n231
  n273 -->|Uses| n224
  n274 -->|Implements| n9
  n275 -->|Chooses| n157
  n275 -->|In| n12
  n275 -->|In| n28
  n275 -->|Serves| n328
  n276 -->|Implements| n23
  n277 -->|Chooses| n276
  n277 -->|In| n28
  n277 -->|Serves| n328
  n278 -->|Chooses| n279
  n278 -->|In| n12
  n278 -->|Serves| n328
  n279 -->|Implements| n23
  n279 -->|Depends on| n108
  n279 -->|Depends on| n243
  n279 -->|Depends on| n142
  n279 -->|Depends on| n148
  n280 -->|Implements| n3
  n280 -->|Depends on| n282
  n280 -->|Depends on| n283
  n281 -->|Implements| n3
  n281 -->|Depends on| n113
  n284 -->|Implements| n18
  n284 -->|Depends on| n243
  n285 -->|Chooses| n289
  n285 -->|In| n12
  n285 -->|In| n28
  n285 -->|Serves| n328
  n286 -->|Implements| n13
  n286 -->|Uses| n229
  n286 -->|Depends on| n18
  n286 -->|Depends on| n107
  n287 -->|Chooses| n286
  n287 -->|In| n12
  n287 -->|In| n28
  n287 -->|Serves| n328
  n289 -->|Implements| n25
  n289 -->|Uses| n233
  n289 -->|Uses| n230
  n289 -->|Uses| n221
  n289 -->|Uses| n216
  n289 -->|Depends on| n211
  n290 -->|Serves| n327
  n290 -->|Applied by| n138
  n290 -->|Applied by| n86
  n291 -->|Serves| n334
  n291 -->|Applied by| n238
  n292 -->|Serves| n334
  n292 -->|Applied by| n138
  n292 -->|Applied by| n149
  n293 -->|Serves| n336
  n293 -->|Applied by| n519
  n293 -->|Applied by| n520
  n294 -->|Serves| n334
  n294 -->|Applied by| n144
  n294 -->|Applied by| n146
  n295 -->|Serves| n327
  n295 -->|Applied by| n81
  n295 -->|Applied by| n117
  n296 -->|Serves| n327
  n296 -->|Applied by| n29
  n296 -->|Applied by| n22
  n296 -->|Applied by| n14
  n296 -->|Applied by| n11
  n297 -->|Serves| n336
  n297 -->|Applied by| n520
  n297 -->|Applied by| n582
  n298 -->|Serves| n334
  n298 -->|Applied by| n138
  n298 -->|Applied by| n583
  n299 -->|Serves| n327
  n299 -->|Applied by| n568
  n300 -->|Serves| n327
  n300 -->|Applied by| n74
  n300 -->|Applied by| n166
  n300 -->|Applied by| n500
  n300 -->|Applied by| n497
  n301 -->|Serves| n327
  n301 -->|Applied by| n160
  n301 -->|Applied by| n30
  n301 -->|Applied by| n104
  n302 -->|Serves| n327
  n302 -->|Applied by| n138
  n302 -->|Applied by| n137
  n303 -->|Serves| n334
  n303 -->|Applied by| n151
  n303 -->|Applied by| n90
  n304 -->|Serves| n334
  n304 -->|Applied by| n138
  n304 -->|Applied by| n137
  n304 -->|Applied by| n154
  n304 -->|Applied by| n160
  n304 -->|Applied by| n149
  n305 -->|Serves| n336
  n305 -->|Applied by| n156
  n305 -->|Applied by| n138
  n305 -->|Applied by| n137
  n305 -->|Applied by| n158
  n305 -->|Applied by| n196
  n305 -->|Applied by| n74
  n306 -->|Serves| n336
  n306 -->|Applied by| n156
  n306 -->|Applied by| n149
  n306 -->|Applied by| n101
  n306 -->|Applied by| n94
  n306 -->|Applied by| n199
  n306 -->|Applied by| n198
  n307 -->|Serves| n327
  n307 -->|Applied by| n123
  n307 -->|Applied by| n565
  n308 -->|Serves| n334
  n308 -->|Applied by| n575
  n308 -->|Applied by| n173
  n308 -->|Applied by| n138
  n308 -->|Applied by| n11
  n308 -->|Applied by| n14
  n309 -->|Serves| n327
  n309 -->|Applied by| n149
  n309 -->|Applied by| n138
  n309 -->|Applied by| n156
  n310 -->|Serves| n334
  n310 -->|Applied by| n138
  n310 -->|Applied by| n583
  n311 -->|Serves| n334
  n311 -->|Applied by| n152
  n311 -->|Applied by| n136
  n312 -->|Serves| n327
  n312 -->|Applied by| n137
  n312 -->|Applied by| n146
  n312 -->|Applied by| n163
  n312 -->|Applied by| n22
  n313 -->|Serves| n336
  n313 -->|Applied by| n156
  n313 -->|Applied by| n101
  n313 -->|Applied by| n271
  n313 -->|Applied by| n272
  n313 -->|Applied by| n74
  n313 -->|Applied by| n149
  n313 -->|Applied by| n86
  n314 -->|Serves| n327
  n314 -->|Applied by| n249
  n314 -->|Applied by| n557
  n314 -->|Applied by| n546
  n314 -->|Applied by| n506
  n315 -->|Serves| n327
  n315 -->|Applied by| n18
  n315 -->|Applied by| n109
  n315 -->|Applied by| n105
  n315 -->|Applied by| n149
  n316 -->|Serves| n327
  n316 -->|Applied by| n275
  n316 -->|Applied by| n278
  n316 -->|Applied by| n277
  n317 -->|Serves| n336
  n317 -->|Applied by| n558
  n317 -->|Applied by| n555
  n317 -->|Applied by| n515
  n317 -->|Applied by| n514
  n318 -->|Serves| n327
  n318 -->|Applied by| n97
  n318 -->|Applied by| n91
  n318 -->|Applied by| n567
  n318 -->|Applied by| n572
  n318 -->|Applied by| n570
  n318 -->|Applied by| n538
  n318 -->|Applied by| n517
  n319 -->|Serves| n328
  n319 -->|Applied by| n263
  n319 -->|Applied by| n261
  n319 -->|Applied by| n250
  n319 -->|Applied by| n246
  n319 -->|Applied by| n285
  n319 -->|Applied by| n287
  n319 -->|Applied by| n239
  n319 -->|Applied by| n244
  n319 -->|Applied by| n481
  n319 -->|Applied by| n482
  n319 -->|Applied by| n488
  n319 -->|Applied by| n487
  n319 -->|Applied by| n485
  n319 -->|Applied by| n484
  n320 -->|Serves| n327
  n320 -->|Applied by| n74
  n320 -->|Applied by| n166
  n320 -->|Applied by| n492
  n320 -->|Applied by| n500
  n320 -->|Applied by| n503
  n321 -->|Serves| n327
  n321 -->|Applied by| n138
  n321 -->|Applied by| n165
  n322 -->|Serves| n327
  n322 -->|Applied by| n149
  n322 -->|Applied by| n503
  n323 -->|Serves| n327
  n323 -->|Applied by| n149
  n323 -->|Applied by| n163
  n323 -->|Applied by| n156
  n324 -->|Serves| n334
  n324 -->|Applied by| n583
  n324 -->|Applied by| n575
  n324 -->|Applied by| n203
  n324 -->|Applied by| n205
  n324 -->|Applied by| n209
  n324 -->|Applied by| n213
  n324 -->|Applied by| n210
  n324 -->|Applied by| n202
  n324 -->|Applied by| n201
  n324 -->|Applied by| n211
  n324 -->|Applied by| n212
  n332 -->|Refines| n327
  n333 -->|Accepts| n332
  n337 -->|Releases| n29
  n338 -->|Releases| n29
  n338 -->|Assembled by| n469
  n339 -->|Releases| n29
  n339 -->|Assembled by| n479
  n340 -->|Releases| n29
  n340 -->|Assembled by| n339
  n341 -->|Releases| n29
  n341 -->|Assembled by| n340
  n342 -->|Releases| n29
  n342 -->|Assembled by| n341
  n343 -->|Releases| n29
  n343 -->|Assembled by| n342
  n344 -->|Releases| n29
  n344 -->|Assembled by| n343
  n345 -->|Releases| n29
  n345 -->|Assembled by| n344
  n346 -->|Releases| n29
  n346 -->|Assembled by| n345
  n347 -->|Releases| n29
  n347 -->|Assembled by| n346
  n348 -->|Releases| n29
  n348 -->|Assembled by| n347
  n349 -->|Releases| n29
  n349 -->|Assembled by| n338
  n350 -->|Releases| n29
  n350 -->|Assembled by| n348
  n351 -->|Releases| n29
  n351 -->|Assembled by| n350
  n352 -->|Releases| n29
  n352 -->|Assembled by| n351
  n353 -->|Releases| n29
  n353 -->|Assembled by| n352
  n354 -->|Releases| n29
  n354 -->|Assembled by| n353
  n355 -->|Releases| n29
  n355 -->|Assembled by| n354
  n356 -->|Releases| n29
  n356 -->|Assembled by| n355
  n357 -->|Releases| n29
  n357 -->|Assembled by| n356
  n358 -->|Releases| n29
  n358 -->|Assembled by| n357
  n359 -->|Releases| n29
  n359 -->|Assembled by| n358
  n360 -->|Releases| n29
  n360 -->|Assembled by| n349
  n361 -->|Releases| n29
  n361 -->|Assembled by| n359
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
  n368 -->|Assembled by| n367
  n369 -->|Releases| n29
  n369 -->|Assembled by| n368
  n370 -->|Releases| n29
  n370 -->|Assembled by| n369
  n371 -->|Releases| n29
  n371 -->|Assembled by| n360
  n372 -->|Releases| n29
  n372 -->|Assembled by| n370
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
  n379 -->|Assembled by| n378
  n380 -->|Releases| n29
  n380 -->|Assembled by| n379
  n381 -->|Releases| n29
  n381 -->|Assembled by| n380
  n382 -->|Releases| n29
  n382 -->|Assembled by| n371
  n383 -->|Releases| n29
  n383 -->|Assembled by| n381
  n384 -->|Releases| n29
  n384 -->|Assembled by| n383
  n385 -->|Releases| n29
  n385 -->|Assembled by| n384
  n386 -->|Releases| n29
  n386 -->|Assembled by| n385
  n387 -->|Releases| n29
  n387 -->|Assembled by| n382
  n388 -->|Releases| n29
  n388 -->|Assembled by| n387
  n389 -->|Releases| n29
  n389 -->|Assembled by| n388
  n390 -->|Releases| n29
  n390 -->|Assembled by| n389
  n391 -->|Releases| n29
  n391 -->|Assembled by| n390
  n392 -->|Releases| n29
  n392 -->|Assembled by| n337
  n393 -->|Releases| n29
  n393 -->|Assembled by| n391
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
  n401 -->|Assembled by| n400
  n402 -->|Releases| n29
  n402 -->|Assembled by| n401
  n403 -->|Releases| n29
  n403 -->|Assembled by| n392
  n404 -->|Releases| n29
  n404 -->|Assembled by| n402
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
  n412 -->|Assembled by| n411
  n413 -->|Releases| n29
  n413 -->|Assembled by| n412
  n414 -->|Releases| n29
  n414 -->|Assembled by| n403
  n415 -->|Releases| n29
  n415 -->|Assembled by| n413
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
  n423 -->|Assembled by| n422
  n424 -->|Releases| n29
  n424 -->|Assembled by| n423
  n425 -->|Releases| n29
  n425 -->|Assembled by| n414
  n426 -->|Releases| n29
  n426 -->|Assembled by| n424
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
  n434 -->|Assembled by| n433
  n435 -->|Releases| n29
  n435 -->|Assembled by| n434
  n436 -->|Releases| n29
  n436 -->|Assembled by| n425
  n437 -->|Releases| n29
  n437 -->|Assembled by| n435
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
  n445 -->|Assembled by| n444
  n446 -->|Releases| n29
  n446 -->|Assembled by| n445
  n447 -->|Releases| n29
  n447 -->|Assembled by| n436
  n448 -->|Releases| n29
  n448 -->|Assembled by| n446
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
  n456 -->|Assembled by| n455
  n457 -->|Releases| n29
  n457 -->|Assembled by| n456
  n458 -->|Releases| n29
  n458 -->|Assembled by| n447
  n459 -->|Releases| n29
  n459 -->|Assembled by| n457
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
  n467 -->|Assembled by| n466
  n468 -->|Releases| n29
  n468 -->|Assembled by| n467
  n469 -->|Releases| n29
  n469 -->|Assembled by| n458
  n470 -->|Releases| n29
  n470 -->|Assembled by| n468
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
  n478 -->|Assembled by| n477
  n479 -->|Releases| n29
  n479 -->|Assembled by| n478
  n480 -->|In| n28
  n480 -->|Serves| n328
  n481 -->|In| n12
  n481 -->|In| n28
  n481 -->|Serves| n328
  n482 -->|In| n12
  n482 -->|In| n28
  n482 -->|Serves| n328
  n483 -->|Serves| n327
  n483 -->|Applied by| n22
  n484 -->|In| n12
  n484 -->|In| n28
  n484 -->|Serves| n328
  n485 -->|In| n12
  n485 -->|In| n28
  n485 -->|Serves| n328
  n486 -->|Serves| n328
  n486 -->|Applied by| n481
  n486 -->|Applied by| n482
  n486 -->|Applied by| n488
  n486 -->|Applied by| n487
  n486 -->|Applied by| n485
  n486 -->|Applied by| n484
  n486 -->|Applied by| n480
  n487 -->|In| n12
  n487 -->|In| n28
  n487 -->|Serves| n328
  n488 -->|In| n12
  n488 -->|In| n28
  n488 -->|Serves| n328
  n489 -->|Verifies| n499
  n489 -->|Verifies| n507
  n489 -->|In| n28
  n489 -->|Depends on| n505
  n489 -->|Depends on| n498
  n489 -->|Depends on| n212
  n490 -->|Verifies| n138
  n490 -->|Verifies| n165
  n490 -->|Verifies| n136
  n490 -->|Verifies| n594
  n490 -->|In| n28
  n490 -->|Depends on| n138
  n490 -->|Depends on| n19
  n490 -->|Depends on| n136
  n490 -->|Depends on| n105
  n490 -->|Depends on| n491
  n490 -->|Depends on| n212
  n492 -->|Verifies| n138
  n492 -->|Verifies| n156
  n492 -->|Verifies| n160
  n492 -->|Verifies| n165
  n492 -->|Verifies| n146
  n492 -->|Verifies| n273
  n492 -->|Verifies| n286
  n492 -->|Verifies| n284
  n492 -->|Verifies| n256
  n492 -->|Verifies| n262
  n492 -->|Verifies| n247
  n492 -->|Verifies| n274
  n492 -->|In| n28
  n492 -->|Depends on| n138
  n492 -->|Depends on| n19
  n492 -->|Depends on| n3
  n492 -->|Depends on| n496
  n492 -->|Depends on| n212
  n493 -->|Verifies| n135
  n493 -->|Verifies| n232
  n493 -->|In| n28
  n493 -->|Depends on| n135
  n493 -->|Depends on| n232
  n493 -->|Depends on| n494
  n493 -->|Depends on| n212
  n495 -->|Verifies| n139
  n495 -->|Verifies| n145
  n495 -->|Verifies| n144
  n495 -->|Verifies| n158
  n495 -->|Verifies| n155
  n495 -->|In| n28
  n495 -->|Depends on| n139
  n495 -->|Depends on| n145
  n495 -->|Depends on| n144
  n495 -->|Depends on| n158
  n495 -->|Depends on| n155
  n495 -->|Depends on| n504
  n495 -->|Depends on| n212
  n499 -->|Implements| n505
  n499 -->|Depends on| n498
  n500 -->|Verifies| n87
  n500 -->|Verifies| n137
  n500 -->|Verifies| n163
  n500 -->|Verifies| n152
  n500 -->|Verifies| n151
  n500 -->|Verifies| n280
  n500 -->|In| n28
  n500 -->|Depends on| n87
  n500 -->|Depends on| n497
  n500 -->|Depends on| n108
  n500 -->|Depends on| n5
  n500 -->|Depends on| n17
  n500 -->|Depends on| n19
  n500 -->|Depends on| n112
  n500 -->|Depends on| n212
  n502 -->|Verifies| n147
  n502 -->|In| n28
  n502 -->|Depends on| n147
  n502 -->|Depends on| n501
  n502 -->|Depends on| n212
  n503 -->|Verifies| n149
  n503 -->|In| n28
  n503 -->|Depends on| n149
  n503 -->|Depends on| n138
  n503 -->|Depends on| n19
  n503 -->|Depends on| n3
  n503 -->|Depends on| n212
  n506 -->|Chooses| n507
  n506 -->|Chooses| n499
  n506 -->|In| n28
  n507 -->|Implements| n505
  n507 -->|Depends on| n498
  n508 -->|Serves| n327
  n508 -->|Part of| n564
  n508 -->|Depends on| n19
  n508 -->|Depends on| n108
  n508 -->|Depends on| n112
  n508 -->|Depends on| n531
  n508 -->|Depends on| n522
  n508 -->|Depends on| n593
  n508 -->|Depends on| n559
  n509 -->|Verifies| n508
  n509 -->|In| n28
  n509 -->|Depends on| n508
  n509 -->|Depends on| n20
  n509 -->|Depends on| n112
  n509 -->|Depends on| n531
  n509 -->|Depends on| n510
  n509 -->|Depends on| n593
  n509 -->|Depends on| n212
  n511 -->|Serves| n327
  n511 -->|Part of| n564
  n511 -->|Depends on| n563
  n511 -->|Depends on| n535
  n511 -->|Depends on| n559
  n512 -->|Serves| n327
  n513 -->|Serves| n327
  n514 -->|In| n24
  n515 -->|In| n12
  n516 -->|Serves| n327
  n517 -->|Checks| n522
  n517 -->|Run by| n99
  n517 -->|Signed by| n536
  n518 -->|Checks| n522
  n518 -->|Run by| n82
  n518 -->|Signed by| n536
  n518 -->|Verifies| n240
  n518 -->|Verifies| n242
  n518 -->|Verifies| n241
  n518 -->|Verifies| n264
  n518 -->|Verifies| n265
  n518 -->|Verifies| n266
  n518 -->|Verifies| n281
  n518 -->|Verifies| n270
  n518 -->|Verifies| n269
  n518 -->|Verifies| n279
  n519 -->|Chooses| n545
  n519 -->|Chooses| n544
  n519 -->|In| n12
  n519 -->|In| n24
  n519 -->|Serves| n327
  n520 -->|In| n12
  n520 -->|Serves| n327
  n521 -->|Serves| n327
  n522 -->|Produced by| n29
  n523 -->|Serves| n327
  n524 -->|Serves| n327
  n525 -->|Its obligations| n524
  n525 -->|Its obligations| n533
  n525 -->|Its obligations| n512
  n525 -->|Its obligations| n516
  n525 -->|Its obligations| n513
  n525 -->|Its obligations| n523
  n525 -->|Its obligations| n521
  n528 -->|Checks| n526
  n528 -->|Run by| n540
  n528 -->|Signed by| n536
  n530 -->|Serves| n327
  n532 -->|Ships| n562
  n532 -->|Requires| n534
  n532 -->|Requires| n547
  n532 -->|Programs assembled for| n12
  n532 -->|Follows the policy| n537
  n533 -->|Serves| n327
  n534 -->|Signed by| n536
  n534 -->|Verifies| n543
  n537 -->|Its obligations| n524
  n537 -->|Its obligations| n513
  n538 -->|Ships| n522
  n538 -->|Ships| n526
  n538 -->|Deployed by| n74
  n538 -->|Programs assembled for| n12
  n538 -->|Follows the policy| n525
  n539 -->|Verifies| n540
  n539 -->|Verifies| n530
  n539 -->|In| n28
  n539 -->|Depends on| n540
  n539 -->|Depends on| n526
  n539 -->|Depends on| n530
  n539 -->|Depends on| n559
  n539 -->|Depends on| n529
  n539 -->|Depends on| n212
  n540 -->|Serves| n327
  n540 -->|Part of| n564
  n540 -->|Depends on| n526
  n540 -->|Depends on| n208
  n540 -->|Depends on| n530
  n540 -->|Depends on| n527
  n540 -->|Depends on| n559
  n541 -->|Verifies| n545
  n541 -->|Verifies| n544
  n541 -->|In| n28
  n541 -->|Depends on| n563
  n541 -->|Depends on| n535
  n541 -->|Depends on| n551
  n541 -->|Depends on| n108
  n541 -->|Depends on| n112
  n541 -->|Depends on| n282
  n541 -->|Depends on| n548
  n541 -->|Depends on| n212
  n543 -->|Depends on| n542
  n544 -->|Serves| n327
  n544 -->|Depends on| n108
  n544 -->|Depends on| n110
  n544 -->|Depends on| n112
  n544 -->|Depends on| n113
  n544 -->|Depends on| n282
  n544 -->|Depends on| n551
  n545 -->|Serves| n327
  n545 -->|Depends on| n563
  n545 -->|Depends on| n535
  n545 -->|Depends on| n548
  n545 -->|Depends on| n108
  n545 -->|Depends on| n551
  n546 -->|Chooses| n545
  n546 -->|Chooses| n544
  n546 -->|In| n28
  n547 -->|Signed by| n536
  n549 -->|Runs elsewhere| n532
  n549 -->|Its writer's settings| n548
  n550 -->|Serves| n327
  n550 -->|Part of| n564
  n550 -->|Depends on| n563
  n550 -->|Depends on| n535
  n550 -->|Depends on| n559
  n552 -->|Run by| n550
  n552 -->|Signed by| n536
  n554 -->|Requires| n552
  n554 -->|Deployed by| n511
  n554 -->|Programs assembled for| n12
  n554 -->|Follows the policy| n560
  n555 -->|In| n12
  n555 -->|In| n24
  n556 -->|Ships| n549
  n557 -->|In| n28
  n558 -->|In| n12
  n558 -->|In| n24
  n559 -->|Written in| n208
  n560 -->|Its obligations| n524
  n560 -->|Its obligations| n513
  n560 -->|Its obligations| n521
  n561 -->|Verifies| n550
  n561 -->|Verifies| n511
  n561 -->|In| n28
  n561 -->|Depends on| n550
  n561 -->|Depends on| n511
  n561 -->|Depends on| n563
  n561 -->|Depends on| n535
  n561 -->|Depends on| n553
  n561 -->|Depends on| n559
  n561 -->|Depends on| n212
  n564 -->|Deployed in| n12
  n565 -->|Chooses| n543
  n565 -->|In| n12
  n565 -->|In| n24
  n567 -->|Serves| n327
  n567 -->|Depends on| n108
  n567 -->|Depends on| n572
  n567 -->|Depends on| n5
  n567 -->|Depends on| n17
  n567 -->|Depends on| n8
  n567 -->|Depends on| n144
  n568 -->|In| n12
  n568 -->|In| n28
  n568 -->|Serves| n327
  n569 -->|Serves| n327
  n569 -->|Depends on| n112
  n569 -->|Depends on| n156
  n569 -->|Depends on| n108
  n569 -->|Depends on| n169
  n569 -->|Depends on| n5
  n569 -->|Depends on| n17
  n570 -->|Refines| n327
  n571 -->|Accepts| n570
  n575 -->|Serves| n327
  n575 -->|Depends on| n109
  n575 -->|Depends on| n205
  n579 -->|Written in| n208
  n580 -->|Serves| n327
  n580 -->|Applied by| n583
  n580 -->|Applied by| n25
  n581 -->|Serves| n327
  n581 -->|Applied by| n583
  n581 -->|Applied by| n575
  n581 -->|Applied by| n25
  n582 -->|In| n12
  n582 -->|In| n28
  n582 -->|Serves| n327
  n583 -->|Serves| n327
  n583 -->|Serves| n334
  n583 -->|Depends on| n25
  n583 -->|Depends on| n576
  n583 -->|Depends on| n579
  n583 -->|Depends on| n577
  n583 -->|Depends on| n578
  n583 -->|Depends on| n573
  n583 -->|Depends on| n5
  n583 -->|Depends on| n9
  n583 -->|Depends on| n23
  n583 -->|Depends on| n108
  n583 -->|Depends on| n17
  n583 -->|Depends on| n8
  n584 -->|Defined by| n587
  n584 -->|Read in| n590
  n584 -->|Depends on| n587
  n585 -->|Defined by| n587
  n585 -->|Read in| n590
  n585 -->|Depends on| n587
  n586 -->|Defined by| n587
  n586 -->|Read in| n590
  n586 -->|Depends on| n587
  n586 -->|Depends on| n590
  n588 -->|Defined by| n587
  n588 -->|Read in| n590
  n588 -->|Depends on| n587
  n588 -->|Depends on| n586
  n589 -->|Defined by| n587
  n589 -->|Read in| n590
  n589 -->|Depends on| n587
  n589 -->|Depends on| n591
  n589 -->|Depends on| n586
  n590 -->|Defined by| n587
  n590 -->|Read by| n583
  n590 -->|Uses| n220
  n592 -->|Serves| n327
  n592 -->|Depends on| n587
  n592 -->|Depends on| n591
  n592 -->|Depends on| n108
  n592 -->|Depends on| n585
  n592 -->|Depends on| n586
  n592 -->|Depends on| n588
  n592 -->|Depends on| n584
  n592 -->|Depends on| n589
  n592 -->|Depends on| n17
  n592 -->|Depends on| n18
  n592 -->|Depends on| n205
  n594 -->|Serves| n327
  n594 -->|Depends on| n105
  n594 -->|Depends on| n593
  n594 -->|Depends on| n111
  n594 -->|Depends on| n113
  n594 -->|Depends on| n17
  n594 -->|Depends on| n18
  n594 -->|Depends on| n205
  n22 -.->|Depends on| n18
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
