# Layers

*The graph in force on 30 November 2026, ordered by distance to the goals.*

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
    n25["Signatures<br/><small>Port</small>"]:::neutral
    n26["Syntax trees<br/><small>Port</small>"]:::neutral
    n27["Terminal<br/><small>Port</small>"]:::neutral
    n28["Terminal log<br/><small>Port</small>"]:::neutral
    n29["Test<br/><small>Environment</small>"]:::neutral
    n30["Trame on the command line<br/><small>Component</small>"]:::neutral
    n31["TypeScript compiler<br/><small>Port</small>"]:::neutral
    n32["Write log<br/><small>Port</small>"]:::neutral
  end
  subgraph browser["Trame · The page in a browser"]
    n33["Trame's page, assembled<br/><small>Architecture decision</small>"]:::held
    n34["The browser runs the page<br/><small>Technical choice</small>"]:::held
  end
  subgraph command-scenarios["Trame · Scenarios of the commands"]
    n35["An adoption recorded<br/><small>Scenario</small>"]:::held
    n36["What an adoption is checked with<br/><small>Decision</small>"]:::neutral
    n37["An advance, in memory<br/><small>Scenario</small>"]:::held
    n38["What the engines an advance starts answer in a scenario<br/><small>Decision</small>"]:::neutral
    n39["What an amendment is checked with<br/><small>Decision</small>"]:::neutral
    n40["What the example is assembled for<br/><small>Decision</small>"]:::neutral
    n41["A body is read and checked<br/><small>Scenario</small>"]:::held
    n42["Bodies the reader is given<br/><small>Decision</small>"]:::neutral
    n43["The command line<br/><small>Scenario</small>"]:::held
    n44["A component assembled<br/><small>Scenario</small>"]:::held
    n45["A component run<br/><small>Scenario</small>"]:::held
    n46["Declarations published<br/><small>Scenario</small>"]:::held
    n47["The doctor<br/><small>Scenario</small>"]:::held
    n48["The engine's API<br/><small>Scenario</small>"]:::held
    n49["Evidence given for someone<br/><small>Scenario</small>"]:::held
    n50["An example's output written again<br/><small>Scenario</small>"]:::held
    n51["The examples of a project, met<br/><small>Scenario</small>"]:::held
    n52["A library carries kinds<br/><small>Scenario</small>"]:::held
    n53["The laws, tested by their command<br/><small>Scenario</small>"]:::held
    n54["A command of a library the project chooses<br/><small>Scenario</small>"]:::held
    n55["A library released<br/><small>Scenario</small>"]:::held
    n56["The manifest written<br/><small>Scenario</small>"]:::held
    n57["The packages audited<br/><small>Scenario</small>"]:::held
    n58["The packages upgraded<br/><small>Scenario</small>"]:::held
    n59["The example's page, as it assembles it<br/><small>Scenario</small>"]:::held
    n60["The page delivered<br/><small>Scenario</small>"]:::held
    n61["A command of the project<br/><small>Scenario</small>"]:::held
    n62["A project repaired<br/><small>Scenario</small>"]:::held
    n63["What the scenarios ask of those projects<br/><small>Decision</small>"]:::neutral
    n64["A project started<br/><small>Scenario</small>"]:::held
    n65["A published value changed<br/><small>Scenario</small>"]:::held
    n66["The registry filled<br/><small>Scenario</small>"]:::held
    n67["Declarations rewritten<br/><small>Decision</small>"]:::neutral
    n68["What a program run in a scenario answers<br/><small>Decision</small>"]:::neutral
    n69["The projects of the repository the scenarios enter<br/><small>Decision</small>"]:::neutral
    n70["Shipments run, evidence given<br/><small>Scenario</small>"]:::held
    n71["Stages shipped in order<br/><small>Scenario</small>"]:::held
    n72["A value amended<br/><small>Scenario</small>"]:::held
    n73["Views asked of the example<br/><small>Decision</small>"]:::neutral
  end
  subgraph commands["Trame · Commands"]
    n74["The add-ons of a command the engine keeps<br/><small>Function</small>"]:::held
    n75["Advance<br/><small>Entry point</small>"]:::held
    n76["Amend<br/><small>Entry point</small>"]:::held
    n77["An amendment prepared<br/><small>Function</small>"]:::held
    n78["Assemble a component<br/><small>Entry point</small>"]:::held
    n79["Assembler<br/><small>Function</small>"]:::held
    n80["Audit the packages<br/><small>Entry point</small>"]:::held
    n81["A command of the project, or a view<br/><small>Entry point</small>"]:::held
    n82["Deliver<br/><small>Entry point</small>"]:::held
    n83["Ask the machine<br/><small>Entry point</small>"]:::held
    n84["Rewriting an example<br/><small>Function</small>"]:::held
    n85["Examples<br/><small>Entry point</small>"]:::held
    n86["Help<br/><small>Entry point</small>"]:::held
    n87["Start a project<br/><small>Entry point</small>"]:::held
    n88["Preparation<br/><small>Function</small>"]:::held
    n89["The project's commands<br/><small>Function</small>"]:::held
    n90["The project's page<br/><small>Function</small>"]:::held
    n91["Publish<br/><small>Entry point</small>"]:::held
    n92["Record evidence<br/><small>Entry point</small>"]:::held
    n93["A module of references<br/><small>Function</small>"]:::held
    n94["Fill the registry<br/><small>Entry point</small>"]:::held
    n95["Release a version<br/><small>Entry point</small>"]:::held
    n96["Render a view<br/><small>Function</small>"]:::held
    n97["Run a component<br/><small>Entry point</small>"]:::held
    n98["Ship<br/><small>Entry point</small>"]:::held
    n99["What a project takes, written<br/><small>Function</small>"]:::held
    n100["Test the laws<br/><small>Entry point</small>"]:::held
    n101["Upgrade<br/><small>Entry point</small>"]:::held
    n102["Write the manifest<br/><small>Entry point</small>"]:::held
  end
  subgraph conventions["Trame · Conventions"]
    n103["How an amendment is named<br/><small>Decision</small>"]:::neutral
    n104["Default rank<br/><small>Decision</small>"]:::neutral
    n105["Documentation comment<br/><small>Decision</small>"]:::neutral
    n106["The frozen API<br/><small>Standard</small>"]:::neutral
    n107["The commands the engine keeps<br/><small>Decision</small>"]:::neutral
    n108["The language's names<br/><small>Decision</small>"]:::neutral
    n109["Project layout<br/><small>Decision</small>"]:::neutral
    n110["The prelude's public API<br/><small>Decision</small>"]:::neutral
    n111["How a project starts<br/><small>Decision</small>"]:::neutral
    n112["Names of steps<br/><small>Decision</small>"]:::neutral
    n113["Trame's commands<br/><small>Standard</small>"]:::neutral
    n114["Trame's environment<br/><small>Standard</small>"]:::neutral
    n115["Order of the view groups<br/><small>Decision</small>"]:::neutral
    n116["What a project takes<br/><small>Decision</small>"]:::neutral
  end
  subgraph delivery["Trame · Delivery"]
    n117["How a bundle is led<br/><small>Decision</small>"]:::neutral
    n118["Style of a delivered page<br/><small>Syntax element</small>"]:::held
    n119["The names a bundle is led by<br/><small>Function</small>"]:::held
  end
  subgraph doctor["Trame · Doctor"]
    n120["Asking<br/><small>Function</small>"]:::held
    n121["The clock gives the day<br/><small>Implementation</small>"]:::held
    n122["What the doctor writes, runs and waits for<br/><small>Decision</small>"]:::neutral
    n123["What the engine needs of the machine<br/><small>Port</small>"]:::neutral
    n124["What the engine asks the machine<br/><small>Technical choice</small>"]:::held
    n125["A file written is read back<br/><small>Implementation</small>"]:::held
    n126["The installer installs what a manifest names and writes its lockfile<br/><small>Implementation</small>"]:::held
    n127["A program runs with the engine's loader, and prints what it says<br/><small>Implementation</small>"]:::held
    n128["The registry answers about the packages<br/><small>Implementation</small>"]:::held
    n129["A run is kept, and given back until a file it read changes<br/><small>Implementation</small>"]:::held
    n130["A server listens on a port the system gives<br/><small>Implementation</small>"]:::held
    n131["The time passes<br/><small>Implementation</small>"]:::held
    n132["A directory copied is the same as the original<br/><small>Implementation</small>"]:::held
  end
  subgraph documents["Trame · Documents"]
    n133["Documents written in the library's language<br/><small>Technical choice</small>"]:::held
    n134["Settings of the documents<br/><small>Decision</small>"]:::neutral
    n135["The punctuation is the language's<br/><small>Architecture decision</small>"]:::held
    n136["Visible text<br/><small>Function</small>"]:::held
  end
  subgraph engine["Trame · Engine"]
    n137["Assembly<br/><small>Function</small>"]:::held
    n138["Compilation API<br/><small>Function</small>"]:::held
    n139["Compiler<br/><small>Function</small>"]:::held
    n140["Cycles<br/><small>Function</small>"]:::held
    n141["Date bundle<br/><small>Function</small>"]:::held
    n142["Files an editor leaves<br/><small>Decision</small>"]:::neutral
    n143["The fingerprint of an engine<br/><small>Function</small>"]:::held
    n144["Length of a fingerprint<br/><small>Decision</small>"]:::neutral
    n145["Fingerprints<br/><small>Function</small>"]:::held
    n146["Pseudo-random generator<br/><small>Function</small>"]:::held
    n147["Graph<br/><small>Function</small>"]:::held
    n148["Judged harder<br/><small>Function</small>"]:::held
    n149["What tells a project's runs apart<br/><small>Decision</small>"]:::neutral
    n150["Laws<br/><small>Function</small>"]:::held
    n151["The laws are requirements<br/><small>Architecture decision</small>"]:::held
    n152["Lock<br/><small>Function</small>"]:::held
    n153["Machine outputs<br/><small>Function</small>"]:::held
    n154["The days of history a page offers<br/><small>Decision</small>"]:::neutral
    n155["Payload<br/><small>Function</small>"]:::held
    n156["Positions<br/><small>Function</small>"]:::held
    n157["Project<br/><small>Function</small>"]:::held
    n158["The runs of a project<br/><small>Function</small>"]:::held
    n159["References<br/><small>Function</small>"]:::held
    n160["A shipment's pipeline<br/><small>Function</small>"]:::held
    n161["Static reading<br/><small>Function</small>"]:::held
    n162["The language receives the graph's values<br/><small>Architecture decision</small>"]:::held
    n163["Options of the static reading<br/><small>Decision</small>"]:::neutral
    n164["Views<br/><small>Function</small>"]:::held
    n165["Watching a project<br/><small>Function</small>"]:::held
    n166["Wiring<br/><small>Function</small>"]:::held
  end
  subgraph generations["Trame · Generations"]
    n167["Accept a candidate<br/><small>Requirement</small>"]:::held
    n168["What a candidate needs to be accepted<br/><small>Acceptance criteria</small>"]:::held
    n169["What an advance assembles<br/><small>Decision</small>"]:::neutral
    n170["The engine a project runs<br/><small>Decision</small>"]:::neutral
    n171["Generations that share the language<br/><small>Decision</small>"]:::neutral
    n172["Records of the releases<br/><small>Function</small>"]:::held
    n173["Releases of the engine<br/><small>Decision</small>"]:::neutral
  end
  subgraph languages["Trame · Languages"]
    n174["Drivers<br/><small>Function</small>"]:::held
    n175["What a writer writes is read back before it is written<br/><small>Architecture decision</small>"]:::held
  end
  subgraph laws["Trame · Laws"]
    n176["Answers without crashing<br/><small>Requirement</small>"]:::held
    n177["Criteria of the answers without crashing<br/><small>Acceptance criteria</small>"]:::held
    n178["A blocking hole has an owner<br/><small>Requirement</small>"]:::held
    n179["Criteria of the owner of a blocking hole<br/><small>Acceptance criteria</small>"]:::held
    n180["The resolution returns only what it is given<br/><small>Requirement</small>"]:::held
    n181["Criteria of the closed resolution<br/><small>Acceptance criteria</small>"]:::held
    n182["Complete declaration<br/><small>Requirement</small>"]:::held
    n183["Criteria of the complete declaration<br/><small>Acceptance criteria</small>"]:::held
    n184["Complete declaration of a view<br/><small>Requirement</small>"]:::held
    n185["Criteria of the declaration of a view<br/><small>Acceptance criteria</small>"]:::held
    n186["A hole says what is wrong by its code<br/><small>Requirement</small>"]:::held
    n187["Criteria of the code of a hole<br/><small>Acceptance criteria</small>"]:::held
    n188["Produces only the intermediate format<br/><small>Requirement</small>"]:::held
    n189["Criteria of the intermediate format<br/><small>Acceptance criteria</small>"]:::held
    n190["The resolution does not depend on the order<br/><small>Requirement</small>"]:::held
    n191["Criteria of the resolution in any order<br/><small>Acceptance criteria</small>"]:::held
    n192["Same input, same answer<br/><small>Requirement</small>"]:::held
    n193["Criteria of the same answer<br/><small>Acceptance criteria</small>"]:::held
    n194["Kinds and views that can be trusted<br/><small>Goal</small>"]:::neutral
    n195["Without evidence, the status is unknown<br/><small>Requirement</small>"]:::held
    n196["Criteria of the status without evidence<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph libraries["Trame · Libraries"]
    n197["What belongs to a library<br/><small>Requirement</small>"]:::held
    n198["Criteria of what belongs to a library<br/><small>Acceptance criteria</small>"]:::held
    n199["Names of a library's releases<br/><small>Decision</small>"]:::neutral
    n200["A release is settled<br/><small>Requirement</small>"]:::held
    n201["Criteria of a settled release<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph messages["Trame · Messages"]
    n202["Messages of an advance<br/><small>Message catalog</small>"]:::neutral
    n203["Messages of the commands<br/><small>Message catalog</small>"]:::neutral
    n204["Messages of the compiler<br/><small>Message catalog</small>"]:::neutral
    n205["A catalog counts in its language<br/><small>Architecture decision</small>"]:::held
    n206["Messages of the drivers<br/><small>Message catalog</small>"]:::neutral
    n207["Words of Trame's views<br/><small>Message catalog</small>"]:::neutral
    n208["Words of the kinds<br/><small>Message catalog</small>"]:::neutral
    n209["Language<br/><small>Decision</small>"]:::neutral
    n210["Messages of the laws<br/><small>Message catalog</small>"]:::neutral
    n211["Messages of the outputs<br/><small>Message catalog</small>"]:::neutral
    n212["Messages of the platform<br/><small>Message catalog</small>"]:::neutral
    n213["Messages of the scenarios<br/><small>Message catalog</small>"]:::neutral
    n214["Messages of the views<br/><small>Message catalog</small>"]:::neutral
    n215["Words of the views<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Trame · Packages"]
    n216["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n217["Grammar of CSS<br/><small>Package</small>"]:::held
    n218["The renderers of documents<br/><small>Package</small>"]:::neutral
    n219["esbuild<br/><small>Package</small>"]:::held
    n220["The commands every project runs<br/><small>Package</small>"]:::neutral
    n221["Grammar of HCL<br/><small>Package</small>"]:::held
    n222["Grammar of HTML<br/><small>Package</small>"]:::held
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
    n240["System files, for reading<br/><small>Implementation</small>"]:::held
    n241["Trees on disk<br/><small>Implementation</small>"]:::held
    n242["System files, for writing<br/><small>Implementation</small>"]:::held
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
    n261["On a machine, Node.js reads, writes and runs<br/><small>Technical choice</small>"]:::held
    n262["Node paths<br/><small>Implementation</small>"]:::held
    n263["NodePlatform<br/><small>Technical choice</small>"]:::held
    n264["Node process<br/><small>Implementation</small>"]:::held
    n265["Node programs<br/><small>Implementation</small>"]:::held
    n266["Node terminal<br/><small>Implementation</small>"]:::held
    n267["No installer in test<br/><small>Implementation</small>"]:::held
    n268["No registry in test<br/><small>Function</small>"]:::held
    n269["npm installs<br/><small>Implementation</small>"]:::held
    n270["npm's reports<br/><small>Implementation</small>"]:::held
    n271["Packages by their origin<br/><small>Implementation</small>"]:::held
    n272["Each package comes from where its reference says<br/><small>Technical choice</small>"]:::held
    n273["TypeScript compiler<br/><small>Implementation</small>"]:::held
    n274["Results kept in the process<br/><small>Implementation</small>"]:::held
    n275["A run is kept while what it reads is as it was<br/><small>Technical choice</small>"]:::held
    n276["Runs kept in the process<br/><small>Implementation</small>"]:::held
    n277["In the scenarios, runs are kept in the process<br/><small>Technical choice</small>"]:::held
    n278["On a machine, runs are kept on disk<br/><small>Technical choice</small>"]:::held
    n279["Runs kept on disk<br/><small>Implementation</small>"]:::held
    n280["Stopped clock<br/><small>Function</small>"]:::held
    n281["System clock<br/><small>Implementation</small>"]:::held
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
    n316["A run is kept while what it reads is as it was<br/><small>Architecture decision</small>"]:::held
    n317["Trame's SDLC runs with std's tooling<br/><small>Architecture decision</small>"]:::unknown
    n318["A version ships through the graph<br/><small>Architecture decision</small>"]:::held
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
    n386["Generation 15<br/><small>Release</small>"]:::neutral
    n387["Generation 16<br/><small>Release</small>"]:::neutral
    n388["Generation 17<br/><small>Release</small>"]:::neutral
    n389["Generation 18<br/><small>Release</small>"]:::neutral
    n390["Generation 19<br/><small>Release</small>"]:::neutral
    n391["Generation 2<br/><small>Release</small>"]:::neutral
    n392["Generation 20<br/><small>Release</small>"]:::neutral
    n393["Generation 21<br/><small>Release</small>"]:::neutral
    n394["Generation 22<br/><small>Release</small>"]:::neutral
    n395["Generation 23<br/><small>Release</small>"]:::neutral
    n396["Generation 24<br/><small>Release</small>"]:::neutral
    n397["Generation 25<br/><small>Release</small>"]:::neutral
    n398["Generation 26<br/><small>Release</small>"]:::neutral
    n399["Generation 27<br/><small>Release</small>"]:::neutral
    n400["Generation 28<br/><small>Release</small>"]:::neutral
    n401["Generation 29<br/><small>Release</small>"]:::neutral
    n402["Generation 3<br/><small>Release</small>"]:::neutral
    n403["Generation 30<br/><small>Release</small>"]:::neutral
    n404["Generation 31<br/><small>Release</small>"]:::neutral
    n405["Generation 32<br/><small>Release</small>"]:::neutral
    n406["Generation 33<br/><small>Release</small>"]:::neutral
    n407["Generation 34<br/><small>Release</small>"]:::neutral
    n408["Generation 35<br/><small>Release</small>"]:::neutral
    n409["Generation 36<br/><small>Release</small>"]:::neutral
    n410["Generation 37<br/><small>Release</small>"]:::neutral
    n411["Generation 38<br/><small>Release</small>"]:::neutral
    n412["Generation 39<br/><small>Release</small>"]:::neutral
    n413["Generation 4<br/><small>Release</small>"]:::neutral
    n414["Generation 40<br/><small>Release</small>"]:::neutral
    n415["Generation 41<br/><small>Release</small>"]:::neutral
    n416["Generation 42<br/><small>Release</small>"]:::neutral
    n417["Generation 43<br/><small>Release</small>"]:::neutral
    n418["Generation 44<br/><small>Release</small>"]:::neutral
    n419["Generation 45<br/><small>Release</small>"]:::neutral
    n420["Generation 46<br/><small>Release</small>"]:::neutral
    n421["Generation 47<br/><small>Release</small>"]:::neutral
    n422["Generation 48<br/><small>Release</small>"]:::neutral
    n423["Generation 49<br/><small>Release</small>"]:::neutral
    n424["Generation 5<br/><small>Release</small>"]:::neutral
    n425["Generation 50<br/><small>Release</small>"]:::neutral
    n426["Generation 51<br/><small>Release</small>"]:::neutral
    n427["Generation 52<br/><small>Release</small>"]:::neutral
    n428["Generation 53<br/><small>Release</small>"]:::neutral
    n429["Generation 54<br/><small>Release</small>"]:::neutral
    n430["Generation 55<br/><small>Release</small>"]:::neutral
    n431["Generation 56<br/><small>Release</small>"]:::neutral
    n432["Generation 57<br/><small>Release</small>"]:::neutral
    n433["Generation 58<br/><small>Release</small>"]:::neutral
    n434["Generation 59<br/><small>Release</small>"]:::neutral
    n435["Generation 6<br/><small>Release</small>"]:::neutral
    n436["Generation 60<br/><small>Release</small>"]:::neutral
    n437["Generation 61<br/><small>Release</small>"]:::neutral
    n438["Generation 62<br/><small>Release</small>"]:::neutral
    n439["Generation 63<br/><small>Release</small>"]:::neutral
    n440["Generation 64<br/><small>Release</small>"]:::neutral
    n441["Generation 65<br/><small>Release</small>"]:::neutral
    n442["Generation 66<br/><small>Release</small>"]:::neutral
    n443["Generation 67<br/><small>Release</small>"]:::neutral
    n444["Generation 68<br/><small>Release</small>"]:::neutral
    n445["Generation 69<br/><small>Release</small>"]:::neutral
    n446["Generation 7<br/><small>Release</small>"]:::neutral
    n447["Generation 70<br/><small>Release</small>"]:::neutral
    n448["Generation 71<br/><small>Release</small>"]:::neutral
    n449["Generation 72<br/><small>Release</small>"]:::neutral
    n450["Generation 73<br/><small>Release</small>"]:::neutral
    n451["Generation 74<br/><small>Release</small>"]:::neutral
    n452["Generation 75<br/><small>Release</small>"]:::neutral
    n453["Generation 76<br/><small>Release</small>"]:::neutral
    n454["Generation 77<br/><small>Release</small>"]:::neutral
    n455["Generation 78<br/><small>Release</small>"]:::neutral
    n456["Generation 79<br/><small>Release</small>"]:::neutral
    n457["Generation 8<br/><small>Release</small>"]:::neutral
    n458["Generation 80<br/><small>Release</small>"]:::neutral
    n459["Generation 81<br/><small>Release</small>"]:::neutral
    n460["Generation 82<br/><small>Release</small>"]:::neutral
    n461["Generation 83<br/><small>Release</small>"]:::neutral
    n462["Generation 84<br/><small>Release</small>"]:::neutral
    n463["Generation 85<br/><small>Release</small>"]:::neutral
    n464["Generation 86<br/><small>Release</small>"]:::neutral
    n465["Generation 87<br/><small>Release</small>"]:::neutral
    n466["Generation 88<br/><small>Release</small>"]:::neutral
    n467["Generation 89<br/><small>Release</small>"]:::neutral
    n468["Generation 9<br/><small>Release</small>"]:::neutral
    n469["Generation 90<br/><small>Release</small>"]:::neutral
    n470["Generation 91<br/><small>Release</small>"]:::neutral
    n471["Generation 92<br/><small>Release</small>"]:::neutral
    n472["Generation 93<br/><small>Release</small>"]:::neutral
    n473["Generation 94<br/><small>Release</small>"]:::neutral
    n474["Generation 95<br/><small>Release</small>"]:::neutral
    n475["Generation 96<br/><small>Release</small>"]:::neutral
    n476["Generation 97<br/><small>Release</small>"]:::neutral
    n477["Generation 98<br/><small>Release</small>"]:::neutral
    n478["Generation 99<br/><small>Release</small>"]:::neutral
  end
  subgraph rendering["Trame · Rendering"]
    n479["The formats of a command's documents<br/><small>Technical choice</small>"]:::held
    n480["Documents in Markdown<br/><small>Technical choice</small>"]:::held
    n481["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n482["Kinds and views say what; renderers say how<br/><small>Architecture decision</small>"]:::held
    n483["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n484["The page in HTML<br/><small>Technical choice</small>"]:::held
    n485["Trame's documents, rendered by the library of documents<br/><small>Architecture decision</small>"]:::held
    n486["Figures in the terminal, as text<br/><small>Technical choice</small>"]:::held
    n487["The terminal in plain text<br/><small>Technical choice</small>"]:::held
  end
  subgraph scenarios["Trame · Scenarios"]
    n488["Add-ons, in the order chosen<br/><small>Scenario</small>"]:::held
    n489["A body amended runs amended<br/><small>Scenario</small>"]:::held
    n490["A day an amendment of a body is in force<br/><small>Decision</small>"]:::neutral
    n491["The described engine compiles the example<br/><small>Scenario</small>"]:::held
    n492["The documents write in the decided language<br/><small>Scenario</small>"]:::held
    n493["How the documents write what they show, checked<br/><small>Decision</small>"]:::neutral
    n494["EngineReckons<br/><small>Scenario</small>"]:::held
    n495["Shape of the example<br/><small>Decision</small>"]:::neutral
    n496["Expected differences on the example<br/><small>Decision</small>"]:::neutral
    n497["The names the sample add-ons give, and the order a choice gives them in: the second first.<br/><small>Decision</small>"]:::neutral
    n498["The first sample add-on<br/><small>Function</small>"]:::held
    n499["The graph as before<br/><small>Scenario</small>"]:::held
    n500["What the scenario of the judgment answers<br/><small>Decision</small>"]:::neutral
    n501["A project judges harder, never softer<br/><small>Scenario</small>"]:::held
    n502["The laws of the kinds hold<br/><small>Scenario</small>"]:::held
    n503["What the engine's reckoning is checked with<br/><small>Decision</small>"]:::neutral
    n504["A sample extension point<br/><small>Port</small>"]:::neutral
    n505["The sample add-ons, second first<br/><small>Technical choice</small>"]:::held
    n506["The second sample add-on<br/><small>Function</small>"]:::held
  end
  subgraph sdlc["Trame · SDLC"]
    n507["Advance<br/><small>Entry point</small>"]:::held
    n508["A generation advanced in one command<br/><small>Scenario</small>"]:::held
    n509["Who advances, and what changes<br/><small>Decision</small>"]:::neutral
    n510["Set the repository's settings<br/><small>Entry point</small>"]:::held
    n511["The decisions of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n512["The rules of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n513["GitHub merges once it holds, asked in a session<br/><small>Technical choice</small>"]:::unknown
    n514["GitHub merges once it holds, asked by its command line<br/><small>Technical choice</small>"]:::unknown
    n515["The candidate is checked by programs<br/><small>Obligation</small>"]:::neutral
    n516["The candidate plays the laws<br/><small>Check</small>"]:::held
    n517["The candidate runs on the machine<br/><small>Check</small>"]:::held
    n518["The commands Trame takes from std<br/><small>Technical choice</small>"]:::held
    n519["The commands Trame takes from libs/commands<br/><small>Technical choice</small>"]:::unknown
    n520["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n521["The candidate engine<br/><small>Artefact</small>"]:::held
    n522["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n523["The engine is verified<br/><small>Obligation</small>"]:::neutral
    n524["How a generation is made<br/><small>Policy</small>"]:::neutral
    n525["The graph page<br/><small>Artefact</small>"]:::held
    n526["How the graph page is opened<br/><small>Decision</small>"]:::neutral
    n527["The graph page opens<br/><small>Check</small>"]:::held
    n528["What the scenario of the graph page shows<br/><small>Decision</small>"]:::neutral
    n529["What the graph page is asked<br/><small>Function</small>"]:::held
    n530["How a generation advances<br/><small>Decision</small>"]:::neutral
    n531["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n532["The language serves what it says<br/><small>Obligation</small>"]:::neutral
    n533["The machine has what Trame needs<br/><small>Check</small>"]:::unknown
    n534["How the repository merges into main<br/><small>Decision</small>"]:::neutral
    n535["Trame's maintainers<br/><small>Role</small>"]:::neutral
    n536["How a change merges<br/><small>Policy</small>"]:::neutral
    n537["The next generation<br/><small>Shipment</small>"]:::held
    n538["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
    n539["Open the graph page<br/><small>Entry point</small>"]:::held
    n540["Trame's settings, as std's commands read them<br/><small>Scenario</small>"]:::held
    n541["The machines Trame runs on<br/><small>Decision</small>"]:::neutral
    n542["What the machine runs, for Trame<br/><small>Function</small>"]:::unknown
    n543["How a version is carried across Trame's repository<br/><small>Function</small>"]:::held
    n544["How Trame's pull requests are opened<br/><small>Function</small>"]:::held
    n545["Trame's settings in the scenarios<br/><small>Technical choice</small>"]:::held
    n546["trame plan runs in the engine<br/><small>Check</small>"]:::unknown
    n547["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n548["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n549["Read the repository's settings<br/><small>Entry point</small>"]:::held
    n550["The repository's projects<br/><small>Decision</small>"]:::neutral
    n551["The repository is read from GitHub<br/><small>Check</small>"]:::unknown
    n552["The repository left by hand, in the scenario<br/><small>Decision</small>"]:::neutral
    n553["The repository as decided<br/><small>Shipment</small>"]:::unknown
    n554["The repository's work on a machine<br/><small>Technical choice</small>"]:::unknown
    n555["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n556["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n557["The SDLC on the machine<br/><small>Technical choice</small>"]:::unknown
    n558["What the programs of Trame's SDLC say<br/><small>Message catalog</small>"]:::neutral
    n559["How the repository is set<br/><small>Policy</small>"]:::neutral
    n560["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
    n561["The engine<br/><small>Artefact</small>"]:::unknown
    n562["Trame's repository<br/><small>Decision</small>"]:::neutral
    n563["Trame's SDLC<br/><small>Component</small>"]:::neutral
    n564["What the machine must also have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph shipping["Trame · Shipping"]
    n565["Attribution<br/><small>Function</small>"]:::held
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
  n30 -->|Deployed in| n12
  n30 -->|Deployed in| n29
  n30 -->|Depends on| n4
  n33 -->|Serves| n327
  n33 -->|Applied by| n34
  n34 -->|In| n1
  n34 -->|Serves| n328
  n35 -->|Verifies| n92
  n35 -->|In| n29
  n35 -->|Depends on| n92
  n35 -->|Depends on| n32
  n35 -->|Depends on| n19
  n35 -->|Depends on| n17
  n35 -->|Depends on| n109
  n35 -->|Depends on| n572
  n35 -->|Depends on| n36
  n35 -->|Depends on| n113
  n35 -->|Depends on| n25
  n35 -->|Depends on| n213
  n37 -->|Verifies| n75
  n37 -->|Verifies| n143
  n37 -->|In| n29
  n37 -->|Depends on| n75
  n37 -->|Depends on| n20
  n37 -->|Depends on| n32
  n37 -->|Depends on| n28
  n37 -->|Depends on| n19
  n37 -->|Depends on| n17
  n37 -->|Depends on| n109
  n37 -->|Depends on| n5
  n37 -->|Depends on| n7
  n37 -->|Depends on| n113
  n37 -->|Depends on| n202
  n37 -->|Depends on| n38
  n37 -->|Depends on| n213
  n41 -->|Verifies| n583
  n41 -->|Verifies| n575
  n41 -->|Verifies| n289
  n41 -->|In| n29
  n41 -->|Depends on| n583
  n41 -->|Depends on| n575
  n41 -->|Depends on| n42
  n41 -->|Depends on| n206
  n41 -->|Depends on| n213
  n43 -->|Verifies| n259
  n43 -->|Verifies| n258
  n43 -->|In| n29
  n43 -->|Depends on| n4
  n43 -->|Depends on| n28
  n43 -->|Depends on| n113
  n43 -->|Depends on| n73
  n43 -->|Depends on| n212
  n43 -->|Depends on| n213
  n44 -->|Verifies| n78
  n44 -->|Verifies| n79
  n44 -->|Verifies| n137
  n44 -->|Verifies| n594
  n44 -->|Verifies| n592
  n44 -->|Verifies| n174
  n44 -->|Verifies| n280
  n44 -->|In| n29
  n44 -->|Depends on| n78
  n44 -->|Depends on| n32
  n44 -->|Depends on| n28
  n44 -->|Depends on| n113
  n44 -->|Depends on| n109
  n44 -->|Depends on| n40
  n44 -->|Depends on| n106
  n44 -->|Depends on| n203
  n44 -->|Depends on| n213
  n45 -->|Verifies| n97
  n45 -->|In| n29
  n45 -->|Depends on| n97
  n45 -->|Depends on| n20
  n45 -->|Depends on| n32
  n45 -->|Depends on| n113
  n45 -->|Depends on| n40
  n45 -->|Depends on| n68
  n45 -->|Depends on| n213
  n46 -->|Verifies| n91
  n46 -->|In| n29
  n46 -->|Depends on| n91
  n46 -->|Depends on| n32
  n46 -->|Depends on| n28
  n46 -->|Depends on| n19
  n46 -->|Depends on| n17
  n46 -->|Depends on| n109
  n46 -->|Depends on| n113
  n46 -->|Depends on| n203
  n46 -->|Depends on| n213
  n47 -->|Verifies| n83
  n47 -->|Verifies| n158
  n47 -->|Verifies| n276
  n47 -->|Verifies| n120
  n47 -->|Verifies| n121
  n47 -->|Verifies| n125
  n47 -->|Verifies| n132
  n47 -->|Verifies| n127
  n47 -->|Verifies| n129
  n47 -->|Verifies| n130
  n47 -->|Verifies| n131
  n47 -->|Verifies| n128
  n47 -->|Verifies| n126
  n47 -->|In| n29
  n47 -->|Depends on| n83
  n47 -->|Depends on| n20
  n47 -->|Depends on| n28
  n47 -->|Depends on| n122
  n47 -->|Depends on| n113
  n47 -->|Depends on| n203
  n47 -->|Depends on| n213
  n48 -->|Verifies| n88
  n48 -->|Verifies| n155
  n48 -->|Verifies| n141
  n48 -->|Verifies| n165
  n48 -->|In| n29
  n48 -->|Depends on| n88
  n48 -->|Depends on| n113
  n48 -->|Depends on| n109
  n48 -->|Depends on| n213
  n49 -->|Verifies| n92
  n49 -->|In| n29
  n49 -->|Depends on| n92
  n49 -->|Depends on| n32
  n49 -->|Depends on| n19
  n49 -->|Depends on| n17
  n49 -->|Depends on| n109
  n49 -->|Depends on| n572
  n49 -->|Depends on| n63
  n49 -->|Depends on| n113
  n49 -->|Depends on| n25
  n49 -->|Depends on| n213
  n50 -->|Verifies| n84
  n50 -->|In| n29
  n50 -->|Depends on| n84
  n50 -->|Depends on| n67
  n50 -->|Depends on| n213
  n51 -->|Verifies| n85
  n51 -->|In| n29
  n51 -->|Depends on| n85
  n51 -->|Depends on| n32
  n51 -->|Depends on| n113
  n51 -->|Depends on| n213
  n52 -->|Verifies| n139
  n52 -->|Verifies| n157
  n52 -->|In| n29
  n52 -->|Depends on| n139
  n52 -->|Depends on| n20
  n52 -->|Depends on| n19
  n52 -->|Depends on| n3
  n52 -->|Depends on| n69
  n52 -->|Depends on| n63
  n52 -->|Depends on| n567
  n52 -->|Depends on| n7
  n52 -->|Depends on| n213
  n53 -->|Verifies| n100
  n53 -->|In| n29
  n53 -->|Depends on| n100
  n53 -->|Depends on| n139
  n53 -->|Depends on| n164
  n53 -->|Depends on| n19
  n53 -->|Depends on| n28
  n53 -->|Depends on| n113
  n53 -->|Depends on| n203
  n53 -->|Depends on| n213
  n54 -->|Verifies| n81
  n54 -->|Verifies| n89
  n54 -->|Verifies| n86
  n54 -->|In| n29
  n54 -->|Depends on| n81
  n54 -->|Depends on| n86
  n54 -->|Depends on| n20
  n54 -->|Depends on| n28
  n54 -->|Depends on| n113
  n54 -->|Depends on| n63
  n54 -->|Depends on| n213
  n55 -->|Verifies| n95
  n55 -->|Verifies| n172
  n55 -->|Verifies| n254
  n55 -->|In| n29
  n55 -->|Depends on| n95
  n55 -->|Depends on| n20
  n55 -->|Depends on| n32
  n55 -->|Depends on| n28
  n55 -->|Depends on| n19
  n55 -->|Depends on| n17
  n55 -->|Depends on| n109
  n55 -->|Depends on| n69
  n55 -->|Depends on| n63
  n55 -->|Depends on| n113
  n55 -->|Depends on| n213
  n55 -->|Depends on| n572
  n56 -->|Verifies| n102
  n56 -->|Verifies| n271
  n56 -->|Verifies| n253
  n56 -->|Verifies| n267
  n56 -->|In| n29
  n56 -->|Depends on| n102
  n56 -->|Depends on| n20
  n56 -->|Depends on| n32
  n56 -->|Depends on| n5
  n56 -->|Depends on| n19
  n56 -->|Depends on| n17
  n56 -->|Depends on| n109
  n56 -->|Depends on| n69
  n56 -->|Depends on| n63
  n56 -->|Depends on| n113
  n56 -->|Depends on| n213
  n56 -->|Depends on| n108
  n57 -->|Verifies| n80
  n57 -->|Verifies| n268
  n57 -->|In| n29
  n57 -->|Depends on| n80
  n57 -->|Depends on| n20
  n57 -->|Depends on| n32
  n57 -->|Depends on| n28
  n57 -->|Depends on| n69
  n57 -->|Depends on| n113
  n57 -->|Depends on| n213
  n57 -->|Depends on| n226
  n58 -->|Verifies| n101
  n58 -->|Verifies| n271
  n58 -->|Verifies| n253
  n58 -->|In| n29
  n58 -->|Depends on| n101
  n58 -->|Depends on| n20
  n58 -->|Depends on| n32
  n58 -->|Depends on| n19
  n58 -->|Depends on| n17
  n58 -->|Depends on| n109
  n58 -->|Depends on| n69
  n58 -->|Depends on| n113
  n58 -->|Depends on| n213
  n59 -->|Verifies| n90
  n59 -->|In| n29
  n59 -->|Depends on| n90
  n59 -->|Depends on| n88
  n59 -->|Depends on| n113
  n59 -->|Depends on| n213
  n60 -->|Verifies| n82
  n60 -->|Verifies| n119
  n60 -->|In| n29
  n60 -->|Depends on| n82
  n60 -->|Depends on| n20
  n60 -->|Depends on| n32
  n60 -->|Depends on| n69
  n60 -->|Depends on| n63
  n60 -->|Depends on| n113
  n60 -->|Depends on| n213
  n61 -->|Verifies| n81
  n61 -->|Verifies| n89
  n61 -->|Verifies| n86
  n61 -->|Verifies| n96
  n61 -->|In| n29
  n61 -->|Depends on| n81
  n61 -->|Depends on| n86
  n61 -->|Depends on| n89
  n61 -->|Depends on| n88
  n61 -->|Depends on| n20
  n61 -->|Depends on| n28
  n61 -->|Depends on| n113
  n61 -->|Depends on| n63
  n61 -->|Depends on| n203
  n61 -->|Depends on| n213
  n62 -->|Verifies| n87
  n62 -->|Verifies| n74
  n62 -->|Verifies| n99
  n62 -->|In| n29
  n62 -->|Depends on| n87
  n62 -->|Depends on| n20
  n62 -->|Depends on| n32
  n62 -->|Depends on| n19
  n62 -->|Depends on| n17
  n62 -->|Depends on| n111
  n62 -->|Depends on| n63
  n62 -->|Depends on| n113
  n62 -->|Depends on| n213
  n62 -->|Depends on| n116
  n62 -->|Depends on| n109
  n64 -->|Verifies| n87
  n64 -->|Verifies| n93
  n64 -->|Verifies| n99
  n64 -->|In| n29
  n64 -->|Depends on| n87
  n64 -->|Depends on| n20
  n64 -->|Depends on| n32
  n64 -->|Depends on| n19
  n64 -->|Depends on| n17
  n64 -->|Depends on| n109
  n64 -->|Depends on| n69
  n64 -->|Depends on| n63
  n64 -->|Depends on| n111
  n64 -->|Depends on| n170
  n64 -->|Depends on| n113
  n64 -->|Depends on| n213
  n64 -->|Depends on| n108
  n64 -->|Depends on| n116
  n65 -->|Verifies| n91
  n65 -->|Verifies| n152
  n65 -->|In| n29
  n65 -->|Depends on| n91
  n65 -->|Depends on| n7
  n65 -->|Depends on| n5
  n65 -->|Depends on| n28
  n65 -->|Depends on| n19
  n65 -->|Depends on| n17
  n65 -->|Depends on| n109
  n65 -->|Depends on| n113
  n65 -->|Depends on| n159
  n65 -->|Depends on| n39
  n65 -->|Depends on| n211
  n65 -->|Depends on| n213
  n66 -->|Verifies| n94
  n66 -->|Verifies| n254
  n66 -->|In| n29
  n66 -->|Depends on| n94
  n66 -->|Depends on| n20
  n66 -->|Depends on| n32
  n66 -->|Depends on| n113
  n66 -->|Depends on| n213
  n66 -->|Depends on| n108
  n66 -->|Depends on| n63
  n70 -->|Verifies| n98
  n70 -->|Verifies| n92
  n70 -->|Verifies| n567
  n70 -->|Verifies| n160
  n70 -->|Verifies| n569
  n70 -->|Verifies| n260
  n70 -->|Verifies| n565
  n70 -->|Verifies| n143
  n70 -->|In| n29
  n70 -->|Depends on| n98
  n70 -->|Depends on| n92
  n70 -->|Depends on| n20
  n70 -->|Depends on| n32
  n70 -->|Depends on| n28
  n70 -->|Depends on| n19
  n70 -->|Depends on| n17
  n70 -->|Depends on| n6
  n70 -->|Depends on| n25
  n70 -->|Depends on| n7
  n70 -->|Depends on| n139
  n70 -->|Depends on| n3
  n70 -->|Depends on| n204
  n70 -->|Depends on| n109
  n70 -->|Depends on| n572
  n70 -->|Depends on| n69
  n70 -->|Depends on| n63
  n70 -->|Depends on| n113
  n70 -->|Depends on| n213
  n71 -->|Verifies| n98
  n71 -->|Verifies| n160
  n71 -->|In| n29
  n71 -->|Depends on| n98
  n71 -->|Depends on| n20
  n71 -->|Depends on| n28
  n71 -->|Depends on| n19
  n71 -->|Depends on| n17
  n71 -->|Depends on| n6
  n71 -->|Depends on| n7
  n71 -->|Depends on| n139
  n71 -->|Depends on| n3
  n71 -->|Depends on| n160
  n71 -->|Depends on| n203
  n71 -->|Depends on| n109
  n71 -->|Depends on| n572
  n71 -->|Depends on| n69
  n71 -->|Depends on| n63
  n71 -->|Depends on| n113
  n71 -->|Depends on| n213
  n72 -->|Verifies| n76
  n72 -->|Verifies| n77
  n72 -->|Verifies| n251
  n72 -->|In| n29
  n72 -->|Depends on| n76
  n72 -->|Depends on| n32
  n72 -->|Depends on| n19
  n72 -->|Depends on| n17
  n72 -->|Depends on| n113
  n72 -->|Depends on| n39
  n72 -->|Depends on| n213
  n74 -->|Serves| n327
  n74 -->|Depends on| n166
  n74 -->|Depends on| n203
  n75 -->|Serves| n327
  n75 -->|Part of| n30
  n75 -->|Depends on| n88
  n75 -->|Depends on| n143
  n75 -->|Depends on| n113
  n75 -->|Depends on| n109
  n75 -->|Depends on| n169
  n75 -->|Depends on| n167
  n75 -->|Depends on| n248
  n75 -->|Depends on| n282
  n75 -->|Depends on| n114
  n75 -->|Depends on| n21
  n75 -->|Depends on| n6
  n75 -->|Depends on| n5
  n75 -->|Depends on| n7
  n75 -->|Depends on| n17
  n75 -->|Depends on| n8
  n75 -->|Depends on| n144
  n75 -->|Depends on| n27
  n75 -->|Depends on| n203
  n75 -->|Depends on| n202
  n75 -->|Depends on| n170
  n75 -->|Depends on| n171
  n75 -->|Depends on| n173
  n75 -->|Depends on| n172
  n75 -->|Depends on| n3
  n75 -->|Depends on| n157
  n75 -->|Depends on| n108
  n76 -->|Serves| n334
  n76 -->|Part of| n30
  n76 -->|Depends on| n88
  n76 -->|Depends on| n77
  n76 -->|Depends on| n0
  n76 -->|Depends on| n27
  n76 -->|Depends on| n203
  n77 -->|Serves| n334
  n77 -->|Depends on| n88
  n77 -->|Depends on| n153
  n77 -->|Depends on| n18
  n77 -->|Depends on| n159
  n77 -->|Depends on| n157
  n77 -->|Depends on| n109
  n77 -->|Depends on| n17
  n77 -->|Depends on| n203
  n77 -->|Depends on| n103
  n78 -->|Serves| n327
  n78 -->|Part of| n30
  n78 -->|Depends on| n88
  n78 -->|Depends on| n79
  n78 -->|Depends on| n7
  n78 -->|Depends on| n17
  n78 -->|Depends on| n27
  n78 -->|Depends on| n203
  n79 -->|Serves| n327
  n79 -->|Depends on| n88
  n79 -->|Depends on| n137
  n79 -->|Depends on| n203
  n80 -->|Serves| n334
  n80 -->|Part of| n30
  n80 -->|Depends on| n88
  n80 -->|Depends on| n16
  n80 -->|Depends on| n226
  n80 -->|Depends on| n109
  n80 -->|Depends on| n5
  n80 -->|Depends on| n7
  n80 -->|Depends on| n17
  n80 -->|Depends on| n232
  n80 -->|Depends on| n27
  n80 -->|Depends on| n203
  n81 -->|Serves| n327
  n81 -->|Part of| n30
  n81 -->|Depends on| n113
  n81 -->|Depends on| n88
  n81 -->|Depends on| n96
  n81 -->|Depends on| n139
  n81 -->|Depends on| n164
  n81 -->|Depends on| n79
  n81 -->|Depends on| n89
  n81 -->|Depends on| n7
  n81 -->|Depends on| n17
  n81 -->|Depends on| n19
  n81 -->|Depends on| n27
  n81 -->|Depends on| n203
  n81 -->|Depends on| n77
  n81 -->|Depends on| n0
  n81 -->|Depends on| n90
  n82 -->|Serves| n327
  n82 -->|Part of| n30
  n82 -->|Depends on| n88
  n82 -->|Depends on| n137
  n82 -->|Depends on| n79
  n82 -->|Depends on| n2
  n82 -->|Depends on| n119
  n82 -->|Depends on| n234
  n82 -->|Depends on| n118
  n82 -->|Depends on| n5
  n82 -->|Depends on| n7
  n82 -->|Depends on| n17
  n82 -->|Depends on| n27
  n82 -->|Depends on| n203
  n83 -->|Serves| n327
  n83 -->|Part of| n30
  n83 -->|Depends on| n88
  n83 -->|Depends on| n123
  n83 -->|Depends on| n27
  n83 -->|Depends on| n203
  n83 -->|Depends on| n74
  n84 -->|Serves| n327
  n84 -->|Depends on| n31
  n85 -->|Serves| n327
  n85 -->|Part of| n30
  n85 -->|Depends on| n88
  n85 -->|Depends on| n84
  n85 -->|Depends on| n5
  n85 -->|Depends on| n7
  n85 -->|Depends on| n17
  n85 -->|Depends on| n27
  n85 -->|Depends on| n113
  n85 -->|Depends on| n203
  n86 -->|Serves| n327
  n86 -->|Part of| n30
  n86 -->|Depends on| n88
  n86 -->|Depends on| n89
  n86 -->|Depends on| n164
  n86 -->|Depends on| n27
  n86 -->|Depends on| n203
  n87 -->|Serves| n334
  n87 -->|Part of| n30
  n87 -->|Depends on| n88
  n87 -->|Depends on| n109
  n87 -->|Depends on| n157
  n87 -->|Depends on| n18
  n87 -->|Depends on| n111
  n87 -->|Depends on| n170
  n87 -->|Depends on| n5
  n87 -->|Depends on| n7
  n87 -->|Depends on| n17
  n87 -->|Depends on| n27
  n87 -->|Depends on| n203
  n87 -->|Depends on| n19
  n87 -->|Depends on| n113
  n87 -->|Depends on| n93
  n87 -->|Depends on| n108
  n87 -->|Depends on| n74
  n87 -->|Depends on| n89
  n87 -->|Depends on| n99
  n87 -->|Depends on| n143
  n88 -->|Serves| n327
  n88 -->|Depends on| n113
  n88 -->|Depends on| n139
  n88 -->|Depends on| n138
  n88 -->|Depends on| n150
  n88 -->|Depends on| n164
  n88 -->|Depends on| n152
  n88 -->|Depends on| n27
  n88 -->|Depends on| n19
  n88 -->|Depends on| n3
  n88 -->|Depends on| n332
  n88 -->|Depends on| n203
  n88 -->|Depends on| n109
  n88 -->|Depends on| n159
  n88 -->|Depends on| n89
  n88 -->|Depends on| n107
  n88 -->|Depends on| n153
  n88 -->|Depends on| n17
  n88 -->|Depends on| n5
  n88 -->|Depends on| n583
  n88 -->|Depends on| n155
  n88 -->|Depends on| n141
  n88 -->|Depends on| n165
  n88 -->|Depends on| n157
  n89 -->|Serves| n327
  n89 -->|Depends on| n166
  n89 -->|Depends on| n203
  n90 -->|Serves| n327
  n90 -->|Depends on| n236
  n90 -->|Depends on| n79
  n90 -->|Depends on| n137
  n90 -->|Depends on| n2
  n90 -->|Depends on| n119
  n90 -->|Depends on| n234
  n90 -->|Depends on| n17
  n90 -->|Depends on| n203
  n91 -->|Serves| n334
  n91 -->|Part of| n30
  n91 -->|Depends on| n88
  n91 -->|Depends on| n152
  n91 -->|Depends on| n7
  n91 -->|Depends on| n27
  n91 -->|Depends on| n203
  n92 -->|Serves| n570
  n92 -->|Part of| n30
  n92 -->|Depends on| n113
  n92 -->|Depends on| n88
  n92 -->|Depends on| n567
  n92 -->|Depends on| n7
  n92 -->|Depends on| n17
  n92 -->|Depends on| n27
  n92 -->|Depends on| n203
  n93 -->|Serves| n334
  n94 -->|Serves| n334
  n94 -->|Part of| n30
  n94 -->|Depends on| n88
  n94 -->|Depends on| n109
  n94 -->|Depends on| n157
  n94 -->|Depends on| n108
  n94 -->|Depends on| n5
  n94 -->|Depends on| n6
  n94 -->|Depends on| n17
  n94 -->|Depends on| n27
  n94 -->|Depends on| n203
  n95 -->|Serves| n334
  n95 -->|Part of| n30
  n95 -->|Depends on| n88
  n95 -->|Depends on| n109
  n95 -->|Depends on| n157
  n95 -->|Depends on| n153
  n95 -->|Depends on| n200
  n95 -->|Depends on| n199
  n95 -->|Depends on| n173
  n95 -->|Depends on| n172
  n95 -->|Depends on| n5
  n95 -->|Depends on| n7
  n95 -->|Depends on| n6
  n95 -->|Depends on| n17
  n95 -->|Depends on| n8
  n95 -->|Depends on| n144
  n95 -->|Depends on| n3
  n95 -->|Depends on| n27
  n95 -->|Depends on| n203
  n95 -->|Depends on| n202
  n95 -->|Depends on| n174
  n95 -->|Depends on| n98
  n95 -->|Depends on| n113
  n96 -->|Serves| n327
  n96 -->|Depends on| n88
  n96 -->|Depends on| n164
  n96 -->|Depends on| n27
  n97 -->|Serves| n327
  n97 -->|Part of| n30
  n97 -->|Depends on| n78
  n97 -->|Depends on| n19
  n98 -->|Serves| n570
  n98 -->|Part of| n30
  n98 -->|Depends on| n113
  n98 -->|Depends on| n88
  n98 -->|Depends on| n82
  n98 -->|Depends on| n137
  n98 -->|Depends on| n79
  n98 -->|Depends on| n567
  n98 -->|Depends on| n569
  n98 -->|Depends on| n570
  n98 -->|Depends on| n2
  n98 -->|Depends on| n119
  n98 -->|Depends on| n566
  n98 -->|Depends on| n19
  n98 -->|Depends on| n89
  n98 -->|Depends on| n5
  n98 -->|Depends on| n7
  n98 -->|Depends on| n17
  n98 -->|Depends on| n27
  n98 -->|Depends on| n143
  n98 -->|Depends on| n203
  n98 -->|Depends on| n90
  n99 -->|Serves| n334
  n99 -->|Depends on| n116
  n99 -->|Depends on| n111
  n99 -->|Depends on| n109
  n99 -->|Depends on| n157
  n99 -->|Depends on| n93
  n99 -->|Depends on| n5
  n99 -->|Depends on| n17
  n99 -->|Depends on| n203
  n100 -->|Serves| n327
  n100 -->|Part of| n30
  n100 -->|Depends on| n88
  n100 -->|Depends on| n139
  n100 -->|Depends on| n164
  n100 -->|Depends on| n150
  n100 -->|Depends on| n27
  n100 -->|Depends on| n203
  n101 -->|Serves| n334
  n101 -->|Part of| n30
  n101 -->|Depends on| n88
  n101 -->|Depends on| n5
  n101 -->|Depends on| n7
  n101 -->|Depends on| n17
  n101 -->|Depends on| n232
  n101 -->|Depends on| n19
  n101 -->|Depends on| n113
  n101 -->|Depends on| n27
  n101 -->|Depends on| n203
  n102 -->|Serves| n334
  n102 -->|Part of| n30
  n102 -->|Depends on| n88
  n102 -->|Depends on| n109
  n102 -->|Depends on| n157
  n102 -->|Depends on| n5
  n102 -->|Depends on| n7
  n102 -->|Depends on| n108
  n102 -->|Depends on| n18
  n102 -->|Depends on| n170
  n102 -->|Depends on| n17
  n102 -->|Depends on| n15
  n102 -->|Depends on| n225
  n102 -->|Depends on| n27
  n102 -->|Depends on| n203
  n102 -->|Depends on| n19
  n102 -->|Depends on| n113
  n119 -->|Serves| n327
  n119 -->|Depends on| n13
  n119 -->|Depends on| n117
  n120 -->|Serves| n327
  n120 -->|Depends on| n203
  n121 -->|Implements| n123
  n121 -->|Depends on| n3
  n121 -->|Depends on| n120
  n121 -->|Depends on| n203
  n124 -->|Chooses| n121
  n124 -->|Chooses| n125
  n124 -->|Chooses| n132
  n124 -->|Chooses| n127
  n124 -->|Chooses| n129
  n124 -->|Chooses| n130
  n124 -->|Chooses| n131
  n124 -->|Chooses| n128
  n124 -->|Chooses| n126
  n124 -->|In| n12
  n124 -->|In| n29
  n125 -->|Implements| n123
  n125 -->|Depends on| n6
  n125 -->|Depends on| n5
  n125 -->|Depends on| n7
  n125 -->|Depends on| n17
  n125 -->|Depends on| n122
  n125 -->|Depends on| n120
  n125 -->|Depends on| n203
  n126 -->|Implements| n123
  n126 -->|Depends on| n6
  n126 -->|Depends on| n5
  n126 -->|Depends on| n7
  n126 -->|Depends on| n15
  n126 -->|Depends on| n109
  n126 -->|Depends on| n17
  n126 -->|Depends on| n120
  n126 -->|Depends on| n203
  n127 -->|Implements| n123
  n127 -->|Depends on| n6
  n127 -->|Depends on| n7
  n127 -->|Depends on| n21
  n127 -->|Depends on| n17
  n127 -->|Depends on| n122
  n127 -->|Depends on| n120
  n127 -->|Depends on| n203
  n128 -->|Implements| n123
  n128 -->|Depends on| n16
  n128 -->|Depends on| n19
  n128 -->|Depends on| n120
  n128 -->|Depends on| n203
  n129 -->|Implements| n123
  n129 -->|Depends on| n6
  n129 -->|Depends on| n7
  n129 -->|Depends on| n10
  n129 -->|Depends on| n17
  n129 -->|Depends on| n122
  n129 -->|Depends on| n120
  n129 -->|Depends on| n203
  n130 -->|Implements| n123
  n130 -->|Depends on| n120
  n130 -->|Depends on| n203
  n131 -->|Implements| n123
  n131 -->|Depends on| n3
  n131 -->|Depends on| n122
  n131 -->|Depends on| n120
  n131 -->|Depends on| n203
  n132 -->|Implements| n123
  n132 -->|Depends on| n6
  n132 -->|Depends on| n7
  n132 -->|Depends on| n19
  n132 -->|Depends on| n17
  n132 -->|Depends on| n122
  n132 -->|Depends on| n120
  n132 -->|Depends on| n203
  n133 -->|In| n12
  n133 -->|In| n24
  n133 -->|In| n29
  n133 -->|In| n1
  n133 -->|Serves| n334
  n135 -->|Serves| n334
  n135 -->|Applied by| n133
  n135 -->|Applied by| n209
  n136 -->|Serves| n334
  n137 -->|Serves| n327
  n137 -->|Depends on| n113
  n137 -->|Depends on| n109
  n137 -->|Depends on| n17
  n137 -->|Depends on| n166
  n137 -->|Depends on| n18
  n137 -->|Depends on| n174
  n137 -->|Depends on| n204
  n137 -->|Depends on| n108
  n138 -->|Serves| n327
  n138 -->|Depends on| n104
  n138 -->|Depends on| n156
  n138 -->|Depends on| n159
  n138 -->|Depends on| n18
  n138 -->|Depends on| n109
  n138 -->|Depends on| n214
  n138 -->|Depends on| n160
  n139 -->|Serves| n327
  n139 -->|Depends on| n109
  n139 -->|Depends on| n332
  n139 -->|Depends on| n140
  n139 -->|Depends on| n159
  n139 -->|Depends on| n156
  n139 -->|Depends on| n13
  n139 -->|Depends on| n5
  n139 -->|Depends on| n17
  n139 -->|Depends on| n161
  n139 -->|Depends on| n157
  n139 -->|Depends on| n147
  n139 -->|Depends on| n166
  n139 -->|Depends on| n174
  n139 -->|Depends on| n18
  n139 -->|Depends on| n204
  n139 -->|Depends on| n145
  n139 -->|Depends on| n25
  n139 -->|Depends on| n143
  n139 -->|Depends on| n10
  n139 -->|Depends on| n108
  n139 -->|Depends on| n148
  n140 -->|Serves| n327
  n141 -->|Serves| n327
  n141 -->|Depends on| n113
  n141 -->|Depends on| n3
  n141 -->|Depends on| n19
  n141 -->|Depends on| n211
  n143 -->|Serves| n327
  n143 -->|Depends on| n109
  n143 -->|Depends on| n169
  n143 -->|Depends on| n157
  n143 -->|Depends on| n5
  n143 -->|Depends on| n17
  n143 -->|Depends on| n8
  n143 -->|Depends on| n144
  n145 -->|Serves| n327
  n146 -->|Serves| n327
  n147 -->|Serves| n327
  n147 -->|Depends on| n18
  n147 -->|Depends on| n204
  n147 -->|Depends on| n156
  n147 -->|Depends on| n159
  n147 -->|Depends on| n134
  n147 -->|Depends on| n146
  n147 -->|Depends on| n335
  n147 -->|Depends on| n109
  n147 -->|Depends on| n232
  n147 -->|Depends on| n136
  n147 -->|Depends on| n145
  n148 -->|Serves| n327
  n148 -->|Depends on| n332
  n148 -->|Depends on| n204
  n150 -->|Serves| n327
  n150 -->|Depends on| n9
  n150 -->|Depends on| n174
  n150 -->|Depends on| n110
  n150 -->|Depends on| n109
  n150 -->|Depends on| n329
  n150 -->|Depends on| n326
  n150 -->|Depends on| n146
  n150 -->|Depends on| n330
  n150 -->|Depends on| n331
  n150 -->|Depends on| n159
  n150 -->|Depends on| n5
  n150 -->|Depends on| n17
  n150 -->|Depends on| n157
  n150 -->|Depends on| n147
  n150 -->|Depends on| n18
  n150 -->|Depends on| n108
  n150 -->|Depends on| n210
  n150 -->|Depends on| n182
  n150 -->|Depends on| n176
  n150 -->|Depends on| n178
  n150 -->|Depends on| n186
  n150 -->|Depends on| n195
  n150 -->|Depends on| n192
  n150 -->|Depends on| n190
  n150 -->|Depends on| n180
  n151 -->|Serves| n194
  n151 -->|Applied by| n150
  n151 -->|Applied by| n164
  n152 -->|Serves| n334
  n152 -->|Depends on| n109
  n152 -->|Depends on| n159
  n152 -->|Depends on| n5
  n152 -->|Depends on| n17
  n152 -->|Depends on| n18
  n152 -->|Depends on| n211
  n153 -->|Serves| n334
  n153 -->|Depends on| n156
  n153 -->|Depends on| n18
  n153 -->|Depends on| n211
  n155 -->|Serves| n327
  n155 -->|Depends on| n109
  n155 -->|Depends on| n325
  n155 -->|Depends on| n154
  n155 -->|Depends on| n3
  n155 -->|Depends on| n153
  n155 -->|Depends on| n164
  n155 -->|Depends on| n209
  n156 -->|Serves| n327
  n156 -->|Depends on| n574
  n157 -->|Serves| n327
  n157 -->|Depends on| n109
  n157 -->|Depends on| n5
  n157 -->|Depends on| n17
  n157 -->|Depends on| n170
  n157 -->|Depends on| n18
  n157 -->|Depends on| n108
  n158 -->|Serves| n327
  n158 -->|Implements| n10
  n158 -->|Depends on| n5
  n158 -->|Depends on| n17
  n158 -->|Depends on| n8
  n158 -->|Depends on| n149
  n158 -->|Depends on| n23
  n159 -->|Serves| n327
  n159 -->|Depends on| n197
  n160 -->|Serves| n327
  n160 -->|Depends on| n203
  n161 -->|Serves| n327
  n161 -->|Depends on| n159
  n161 -->|Depends on| n163
  n161 -->|Depends on| n31
  n161 -->|Depends on| n9
  n161 -->|Depends on| n23
  n161 -->|Depends on| n8
  n161 -->|Depends on| n17
  n161 -->|Depends on| n156
  n161 -->|Depends on| n105
  n161 -->|Depends on| n204
  n161 -->|Depends on| n110
  n161 -->|Depends on| n18
  n162 -->|Serves| n334
  n162 -->|Applied by| n147
  n162 -->|Applied by| n164
  n164 -->|Serves| n327
  n164 -->|Depends on| n174
  n164 -->|Depends on| n104
  n164 -->|Depends on| n115
  n164 -->|Depends on| n109
  n164 -->|Depends on| n13
  n164 -->|Depends on| n5
  n164 -->|Depends on| n17
  n164 -->|Depends on| n18
  n164 -->|Depends on| n157
  n164 -->|Depends on| n211
  n164 -->|Depends on| n214
  n164 -->|Depends on| n184
  n164 -->|Depends on| n176
  n164 -->|Depends on| n192
  n164 -->|Depends on| n188
  n165 -->|Serves| n327
  n165 -->|Depends on| n5
  n165 -->|Depends on| n17
  n165 -->|Depends on| n109
  n165 -->|Depends on| n157
  n165 -->|Depends on| n142
  n166 -->|Serves| n327
  n166 -->|Depends on| n112
  n166 -->|Depends on| n109
  n166 -->|Depends on| n17
  n166 -->|Depends on| n18
  n166 -->|Depends on| n174
  n166 -->|Depends on| n204
  n167 -->|Refines| n327
  n168 -->|Accepts| n167
  n172 -->|Serves| n327
  n172 -->|Depends on| n173
  n174 -->|Serves| n327
  n174 -->|Depends on| n583
  n174 -->|Depends on| n575
  n174 -->|Depends on| n594
  n174 -->|Depends on| n590
  n174 -->|Depends on| n591
  n174 -->|Depends on| n592
  n174 -->|Depends on| n13
  n174 -->|Depends on| n5
  n174 -->|Depends on| n17
  n174 -->|Depends on| n206
  n175 -->|Serves| n327
  n175 -->|Applied by| n174
  n176 -->|Refines| n194
  n177 -->|Accepts| n176
  n178 -->|Refines| n194
  n179 -->|Accepts| n178
  n180 -->|Refines| n194
  n181 -->|Accepts| n180
  n182 -->|Refines| n194
  n183 -->|Accepts| n182
  n184 -->|Refines| n194
  n185 -->|Accepts| n184
  n186 -->|Refines| n194
  n187 -->|Accepts| n186
  n188 -->|Refines| n194
  n189 -->|Accepts| n188
  n190 -->|Refines| n192
  n190 -->|Depends on| n192
  n191 -->|Accepts| n190
  n192 -->|Refines| n194
  n193 -->|Accepts| n192
  n195 -->|Refines| n194
  n196 -->|Accepts| n195
  n197 -->|Refines| n336
  n198 -->|Accepts| n197
  n200 -->|Refines| n336
  n201 -->|Accepts| n200
  n202 -->|Written in| n209
  n202 -->|Depends on| n209
  n203 -->|Written in| n209
  n203 -->|Depends on| n209
  n204 -->|Written in| n209
  n204 -->|Depends on| n209
  n205 -->|Serves| n334
  n205 -->|Applied by| n204
  n205 -->|Applied by| n214
  n205 -->|Applied by| n203
  n205 -->|Applied by| n213
  n205 -->|Applied by| n202
  n206 -->|Written in| n209
  n207 -->|Written in| n209
  n208 -->|Written in| n209
  n210 -->|Written in| n209
  n211 -->|Written in| n209
  n212 -->|Written in| n209
  n213 -->|Written in| n209
  n213 -->|Depends on| n209
  n214 -->|Written in| n209
  n214 -->|Depends on| n209
  n215 -->|Written in| n209
  n216 -->|Serves| n334
  n218 -->|Serves| n334
  n220 -->|Serves| n334
  n223 -->|Serves| n334
  n225 -->|Serves| n334
  n227 -->|Serves| n334
  n228 -->|Serves| n334
  n232 -->|Serves| n334
  n235 -->|In| n12
  n235 -->|In| n29
  n235 -->|Serves| n328
  n237 -->|Serves| n327
  n237 -->|Applied by| n235
  n238 -->|Chooses| n251
  n238 -->|In| n12
  n238 -->|In| n29
  n238 -->|Serves| n328
  n239 -->|Chooses| n273
  n239 -->|In| n12
  n239 -->|In| n29
  n239 -->|Serves| n328
  n240 -->|Implements| n5
  n241 -->|Implements| n6
  n242 -->|Implements| n7
  n244 -->|Chooses| n284
  n244 -->|In| n12
  n244 -->|In| n29
  n244 -->|Serves| n328
  n245 -->|Implements| n2
  n245 -->|Uses| n219
  n246 -->|Chooses| n245
  n246 -->|In| n12
  n246 -->|In| n29
  n246 -->|Serves| n328
  n247 -->|Implements| n19
  n247 -->|Implements| n21
  n247 -->|Implements| n20
  n247 -->|Depends on| n248
  n247 -->|Depends on| n17
  n247 -->|Depends on| n113
  n247 -->|Depends on| n212
  n249 -->|Chooses| n256
  n249 -->|Chooses| n267
  n249 -->|In| n29
  n249 -->|Serves| n328
  n250 -->|Chooses| n258
  n250 -->|Chooses| n280
  n250 -->|Chooses| n268
  n250 -->|Chooses| n247
  n250 -->|In| n29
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
  n254 -->|Depends on| n109
  n256 -->|Implements| n5
  n256 -->|Implements| n7
  n256 -->|Implements| n6
  n256 -->|Implements| n32
  n256 -->|Depends on| n17
  n256 -->|Depends on| n257
  n256 -->|Depends on| n212
  n258 -->|Implements| n27
  n258 -->|Implements| n28
  n258 -->|Depends on| n252
  n258 -->|Depends on| n212
  n259 -->|Implements| n4
  n259 -->|Depends on| n27
  n259 -->|Depends on| n113
  n259 -->|Depends on| n107
  n259 -->|Depends on| n212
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
  n263 -->|In| n29
  n263 -->|Serves| n328
  n264 -->|Implements| n19
  n264 -->|Depends on| n288
  n264 -->|Depends on| n114
  n265 -->|Implements| n21
  n265 -->|Depends on| n288
  n266 -->|Implements| n27
  n266 -->|Depends on| n212
  n267 -->|Implements| n15
  n267 -->|Depends on| n7
  n267 -->|Depends on| n17
  n267 -->|Depends on| n109
  n267 -->|Depends on| n225
  n268 -->|Implements| n16
  n269 -->|Implements| n15
  n270 -->|Implements| n16
  n271 -->|Depends on| n253
  n271 -->|Depends on| n254
  n272 -->|Chooses| n271
  n272 -->|In| n12
  n272 -->|In| n29
  n272 -->|Serves| n328
  n273 -->|Implements| n31
  n273 -->|Uses| n231
  n273 -->|Uses| n224
  n274 -->|Implements| n9
  n275 -->|Chooses| n158
  n275 -->|In| n12
  n275 -->|In| n29
  n275 -->|Serves| n328
  n276 -->|Implements| n23
  n277 -->|Chooses| n276
  n277 -->|In| n29
  n277 -->|Serves| n328
  n278 -->|Chooses| n279
  n278 -->|In| n12
  n278 -->|Serves| n328
  n279 -->|Implements| n23
  n279 -->|Depends on| n109
  n279 -->|Depends on| n243
  n279 -->|Depends on| n143
  n279 -->|Depends on| n149
  n280 -->|Implements| n3
  n280 -->|Depends on| n282
  n280 -->|Depends on| n283
  n281 -->|Implements| n3
  n281 -->|Depends on| n114
  n284 -->|Implements| n18
  n284 -->|Depends on| n243
  n285 -->|Chooses| n289
  n285 -->|In| n12
  n285 -->|In| n29
  n285 -->|Serves| n328
  n286 -->|Implements| n13
  n286 -->|Uses| n229
  n286 -->|Depends on| n18
  n286 -->|Depends on| n108
  n287 -->|Chooses| n286
  n287 -->|In| n12
  n287 -->|In| n29
  n287 -->|Serves| n328
  n289 -->|Implements| n26
  n289 -->|Uses| n233
  n289 -->|Uses| n230
  n289 -->|Uses| n222
  n289 -->|Uses| n217
  n289 -->|Depends on| n212
  n290 -->|Serves| n327
  n290 -->|Applied by| n139
  n290 -->|Applied by| n87
  n291 -->|Serves| n334
  n291 -->|Applied by| n238
  n292 -->|Serves| n334
  n292 -->|Applied by| n139
  n292 -->|Applied by| n150
  n293 -->|Serves| n336
  n293 -->|Applied by| n518
  n293 -->|Applied by| n519
  n294 -->|Serves| n334
  n294 -->|Applied by| n145
  n294 -->|Applied by| n147
  n295 -->|Serves| n327
  n295 -->|Applied by| n82
  n295 -->|Applied by| n118
  n296 -->|Serves| n327
  n296 -->|Applied by| n30
  n296 -->|Applied by| n22
  n296 -->|Applied by| n14
  n296 -->|Applied by| n11
  n297 -->|Serves| n336
  n297 -->|Applied by| n519
  n297 -->|Applied by| n582
  n298 -->|Serves| n334
  n298 -->|Applied by| n139
  n298 -->|Applied by| n583
  n299 -->|Serves| n327
  n299 -->|Applied by| n568
  n300 -->|Serves| n327
  n300 -->|Applied by| n75
  n300 -->|Applied by| n167
  n300 -->|Applied by| n499
  n300 -->|Applied by| n496
  n301 -->|Serves| n327
  n301 -->|Applied by| n161
  n301 -->|Applied by| n31
  n301 -->|Applied by| n105
  n302 -->|Serves| n327
  n302 -->|Applied by| n139
  n302 -->|Applied by| n138
  n303 -->|Serves| n334
  n303 -->|Applied by| n152
  n303 -->|Applied by| n91
  n304 -->|Serves| n334
  n304 -->|Applied by| n139
  n304 -->|Applied by| n138
  n304 -->|Applied by| n155
  n304 -->|Applied by| n161
  n304 -->|Applied by| n150
  n305 -->|Serves| n336
  n305 -->|Applied by| n157
  n305 -->|Applied by| n139
  n305 -->|Applied by| n138
  n305 -->|Applied by| n159
  n305 -->|Applied by| n197
  n305 -->|Applied by| n75
  n306 -->|Serves| n336
  n306 -->|Applied by| n157
  n306 -->|Applied by| n150
  n306 -->|Applied by| n102
  n306 -->|Applied by| n95
  n306 -->|Applied by| n200
  n306 -->|Applied by| n199
  n307 -->|Serves| n327
  n307 -->|Applied by| n124
  n307 -->|Applied by| n564
  n308 -->|Serves| n334
  n308 -->|Applied by| n575
  n308 -->|Applied by| n174
  n308 -->|Applied by| n139
  n308 -->|Applied by| n11
  n308 -->|Applied by| n14
  n309 -->|Serves| n327
  n309 -->|Applied by| n150
  n309 -->|Applied by| n139
  n309 -->|Applied by| n157
  n310 -->|Serves| n334
  n310 -->|Applied by| n139
  n310 -->|Applied by| n583
  n311 -->|Serves| n334
  n311 -->|Applied by| n153
  n311 -->|Applied by| n137
  n312 -->|Serves| n327
  n312 -->|Applied by| n138
  n312 -->|Applied by| n147
  n312 -->|Applied by| n164
  n312 -->|Applied by| n22
  n313 -->|Serves| n336
  n313 -->|Applied by| n157
  n313 -->|Applied by| n102
  n313 -->|Applied by| n271
  n313 -->|Applied by| n272
  n313 -->|Applied by| n75
  n313 -->|Applied by| n150
  n313 -->|Applied by| n87
  n314 -->|Serves| n327
  n314 -->|Applied by| n249
  n314 -->|Applied by| n556
  n314 -->|Applied by| n545
  n314 -->|Applied by| n505
  n315 -->|Serves| n327
  n315 -->|Applied by| n18
  n315 -->|Applied by| n110
  n315 -->|Applied by| n106
  n315 -->|Applied by| n150
  n316 -->|Serves| n327
  n316 -->|Applied by| n275
  n316 -->|Applied by| n278
  n316 -->|Applied by| n277
  n317 -->|Serves| n336
  n317 -->|Applied by| n557
  n317 -->|Applied by| n554
  n317 -->|Applied by| n514
  n317 -->|Applied by| n513
  n318 -->|Serves| n327
  n318 -->|Applied by| n98
  n318 -->|Applied by| n92
  n318 -->|Applied by| n567
  n318 -->|Applied by| n572
  n318 -->|Applied by| n570
  n318 -->|Applied by| n537
  n318 -->|Applied by| n516
  n319 -->|Serves| n328
  n319 -->|Applied by| n263
  n319 -->|Applied by| n261
  n319 -->|Applied by| n250
  n319 -->|Applied by| n246
  n319 -->|Applied by| n285
  n319 -->|Applied by| n287
  n319 -->|Applied by| n239
  n319 -->|Applied by| n244
  n319 -->|Applied by| n480
  n319 -->|Applied by| n481
  n319 -->|Applied by| n487
  n319 -->|Applied by| n486
  n319 -->|Applied by| n484
  n319 -->|Applied by| n483
  n320 -->|Serves| n327
  n320 -->|Applied by| n75
  n320 -->|Applied by| n167
  n320 -->|Applied by| n491
  n320 -->|Applied by| n499
  n320 -->|Applied by| n502
  n321 -->|Serves| n327
  n321 -->|Applied by| n139
  n321 -->|Applied by| n166
  n322 -->|Serves| n327
  n322 -->|Applied by| n150
  n322 -->|Applied by| n502
  n323 -->|Serves| n327
  n323 -->|Applied by| n150
  n323 -->|Applied by| n164
  n323 -->|Applied by| n157
  n324 -->|Serves| n334
  n324 -->|Applied by| n583
  n324 -->|Applied by| n575
  n324 -->|Applied by| n204
  n324 -->|Applied by| n206
  n324 -->|Applied by| n210
  n324 -->|Applied by| n214
  n324 -->|Applied by| n211
  n324 -->|Applied by| n203
  n324 -->|Applied by| n202
  n324 -->|Applied by| n212
  n324 -->|Applied by| n213
  n332 -->|Refines| n327
  n333 -->|Accepts| n332
  n337 -->|Releases| n30
  n338 -->|Releases| n30
  n338 -->|Assembled by| n468
  n339 -->|Releases| n30
  n339 -->|Assembled by| n478
  n340 -->|Releases| n30
  n340 -->|Assembled by| n339
  n341 -->|Releases| n30
  n341 -->|Assembled by| n340
  n342 -->|Releases| n30
  n342 -->|Assembled by| n341
  n343 -->|Releases| n30
  n343 -->|Assembled by| n342
  n344 -->|Releases| n30
  n344 -->|Assembled by| n343
  n345 -->|Releases| n30
  n345 -->|Assembled by| n344
  n346 -->|Releases| n30
  n346 -->|Assembled by| n345
  n347 -->|Releases| n30
  n347 -->|Assembled by| n346
  n348 -->|Releases| n30
  n348 -->|Assembled by| n347
  n349 -->|Releases| n30
  n349 -->|Assembled by| n338
  n350 -->|Releases| n30
  n350 -->|Assembled by| n348
  n351 -->|Releases| n30
  n351 -->|Assembled by| n350
  n352 -->|Releases| n30
  n352 -->|Assembled by| n351
  n353 -->|Releases| n30
  n353 -->|Assembled by| n352
  n354 -->|Releases| n30
  n354 -->|Assembled by| n353
  n355 -->|Releases| n30
  n355 -->|Assembled by| n354
  n356 -->|Releases| n30
  n356 -->|Assembled by| n355
  n357 -->|Releases| n30
  n357 -->|Assembled by| n356
  n358 -->|Releases| n30
  n358 -->|Assembled by| n357
  n359 -->|Releases| n30
  n359 -->|Assembled by| n358
  n360 -->|Releases| n30
  n360 -->|Assembled by| n349
  n361 -->|Releases| n30
  n361 -->|Assembled by| n359
  n362 -->|Releases| n30
  n362 -->|Assembled by| n361
  n363 -->|Releases| n30
  n363 -->|Assembled by| n362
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
  n371 -->|Assembled by| n360
  n372 -->|Releases| n30
  n372 -->|Assembled by| n370
  n373 -->|Releases| n30
  n373 -->|Assembled by| n372
  n374 -->|Releases| n30
  n374 -->|Assembled by| n373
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
  n382 -->|Assembled by| n371
  n383 -->|Releases| n30
  n383 -->|Assembled by| n381
  n384 -->|Releases| n30
  n384 -->|Assembled by| n383
  n385 -->|Releases| n30
  n385 -->|Assembled by| n384
  n386 -->|Releases| n30
  n386 -->|Assembled by| n382
  n387 -->|Releases| n30
  n387 -->|Assembled by| n386
  n388 -->|Releases| n30
  n388 -->|Assembled by| n387
  n389 -->|Releases| n30
  n389 -->|Assembled by| n388
  n390 -->|Releases| n30
  n390 -->|Assembled by| n389
  n391 -->|Releases| n30
  n391 -->|Assembled by| n337
  n392 -->|Releases| n30
  n392 -->|Assembled by| n390
  n393 -->|Releases| n30
  n393 -->|Assembled by| n392
  n394 -->|Releases| n30
  n394 -->|Assembled by| n393
  n395 -->|Releases| n30
  n395 -->|Assembled by| n394
  n396 -->|Releases| n30
  n396 -->|Assembled by| n395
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
  n402 -->|Assembled by| n391
  n403 -->|Releases| n30
  n403 -->|Assembled by| n401
  n404 -->|Releases| n30
  n404 -->|Assembled by| n403
  n405 -->|Releases| n30
  n405 -->|Assembled by| n404
  n406 -->|Releases| n30
  n406 -->|Assembled by| n405
  n407 -->|Releases| n30
  n407 -->|Assembled by| n406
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
  n413 -->|Assembled by| n402
  n414 -->|Releases| n30
  n414 -->|Assembled by| n412
  n415 -->|Releases| n30
  n415 -->|Assembled by| n414
  n416 -->|Releases| n30
  n416 -->|Assembled by| n415
  n417 -->|Releases| n30
  n417 -->|Assembled by| n416
  n418 -->|Releases| n30
  n418 -->|Assembled by| n417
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
  n424 -->|Assembled by| n413
  n425 -->|Releases| n30
  n425 -->|Assembled by| n423
  n426 -->|Releases| n30
  n426 -->|Assembled by| n425
  n427 -->|Releases| n30
  n427 -->|Assembled by| n426
  n428 -->|Releases| n30
  n428 -->|Assembled by| n427
  n429 -->|Releases| n30
  n429 -->|Assembled by| n428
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
  n435 -->|Assembled by| n424
  n436 -->|Releases| n30
  n436 -->|Assembled by| n434
  n437 -->|Releases| n30
  n437 -->|Assembled by| n436
  n438 -->|Releases| n30
  n438 -->|Assembled by| n437
  n439 -->|Releases| n30
  n439 -->|Assembled by| n438
  n440 -->|Releases| n30
  n440 -->|Assembled by| n439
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
  n446 -->|Assembled by| n435
  n447 -->|Releases| n30
  n447 -->|Assembled by| n445
  n448 -->|Releases| n30
  n448 -->|Assembled by| n447
  n449 -->|Releases| n30
  n449 -->|Assembled by| n448
  n450 -->|Releases| n30
  n450 -->|Assembled by| n449
  n451 -->|Releases| n30
  n451 -->|Assembled by| n450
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
  n457 -->|Assembled by| n446
  n458 -->|Releases| n30
  n458 -->|Assembled by| n456
  n459 -->|Releases| n30
  n459 -->|Assembled by| n458
  n460 -->|Releases| n30
  n460 -->|Assembled by| n459
  n461 -->|Releases| n30
  n461 -->|Assembled by| n460
  n462 -->|Releases| n30
  n462 -->|Assembled by| n461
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
  n468 -->|Assembled by| n457
  n469 -->|Releases| n30
  n469 -->|Assembled by| n467
  n470 -->|Releases| n30
  n470 -->|Assembled by| n469
  n471 -->|Releases| n30
  n471 -->|Assembled by| n470
  n472 -->|Releases| n30
  n472 -->|Assembled by| n471
  n473 -->|Releases| n30
  n473 -->|Assembled by| n472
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
  n479 -->|In| n29
  n479 -->|Serves| n328
  n480 -->|In| n12
  n480 -->|In| n29
  n480 -->|Serves| n328
  n481 -->|In| n12
  n481 -->|In| n29
  n481 -->|Serves| n328
  n482 -->|Serves| n327
  n482 -->|Applied by| n22
  n483 -->|In| n12
  n483 -->|In| n29
  n483 -->|Serves| n328
  n484 -->|In| n12
  n484 -->|In| n29
  n484 -->|Serves| n328
  n485 -->|Serves| n328
  n485 -->|Applied by| n480
  n485 -->|Applied by| n481
  n485 -->|Applied by| n487
  n485 -->|Applied by| n486
  n485 -->|Applied by| n484
  n485 -->|Applied by| n483
  n485 -->|Applied by| n479
  n486 -->|In| n12
  n486 -->|In| n29
  n486 -->|Serves| n328
  n487 -->|In| n12
  n487 -->|In| n29
  n487 -->|Serves| n328
  n488 -->|Verifies| n498
  n488 -->|Verifies| n506
  n488 -->|In| n29
  n488 -->|Depends on| n504
  n488 -->|Depends on| n497
  n488 -->|Depends on| n213
  n489 -->|Verifies| n139
  n489 -->|Verifies| n166
  n489 -->|Verifies| n137
  n489 -->|Verifies| n594
  n489 -->|In| n29
  n489 -->|Depends on| n139
  n489 -->|Depends on| n19
  n489 -->|Depends on| n137
  n489 -->|Depends on| n106
  n489 -->|Depends on| n490
  n489 -->|Depends on| n213
  n491 -->|Verifies| n139
  n491 -->|Verifies| n157
  n491 -->|Verifies| n161
  n491 -->|Verifies| n166
  n491 -->|Verifies| n147
  n491 -->|Verifies| n273
  n491 -->|Verifies| n286
  n491 -->|Verifies| n284
  n491 -->|Verifies| n256
  n491 -->|Verifies| n262
  n491 -->|Verifies| n247
  n491 -->|Verifies| n274
  n491 -->|In| n29
  n491 -->|Depends on| n139
  n491 -->|Depends on| n19
  n491 -->|Depends on| n3
  n491 -->|Depends on| n495
  n491 -->|Depends on| n213
  n492 -->|Verifies| n136
  n492 -->|Verifies| n232
  n492 -->|In| n29
  n492 -->|Depends on| n136
  n492 -->|Depends on| n232
  n492 -->|Depends on| n493
  n492 -->|Depends on| n213
  n494 -->|Verifies| n140
  n494 -->|Verifies| n146
  n494 -->|Verifies| n145
  n494 -->|Verifies| n159
  n494 -->|Verifies| n156
  n494 -->|In| n29
  n494 -->|Depends on| n140
  n494 -->|Depends on| n146
  n494 -->|Depends on| n145
  n494 -->|Depends on| n159
  n494 -->|Depends on| n156
  n494 -->|Depends on| n503
  n494 -->|Depends on| n213
  n498 -->|Implements| n504
  n498 -->|Depends on| n497
  n499 -->|Verifies| n88
  n499 -->|Verifies| n138
  n499 -->|Verifies| n164
  n499 -->|Verifies| n153
  n499 -->|Verifies| n152
  n499 -->|Verifies| n280
  n499 -->|In| n29
  n499 -->|Depends on| n88
  n499 -->|Depends on| n496
  n499 -->|Depends on| n109
  n499 -->|Depends on| n5
  n499 -->|Depends on| n17
  n499 -->|Depends on| n19
  n499 -->|Depends on| n113
  n499 -->|Depends on| n213
  n501 -->|Verifies| n148
  n501 -->|In| n29
  n501 -->|Depends on| n148
  n501 -->|Depends on| n500
  n501 -->|Depends on| n213
  n502 -->|Verifies| n150
  n502 -->|In| n29
  n502 -->|Depends on| n150
  n502 -->|Depends on| n139
  n502 -->|Depends on| n19
  n502 -->|Depends on| n3
  n502 -->|Depends on| n213
  n505 -->|Chooses| n506
  n505 -->|Chooses| n498
  n505 -->|In| n29
  n506 -->|Implements| n504
  n506 -->|Depends on| n497
  n507 -->|Serves| n327
  n507 -->|Part of| n563
  n507 -->|Depends on| n19
  n507 -->|Depends on| n109
  n507 -->|Depends on| n113
  n507 -->|Depends on| n530
  n507 -->|Depends on| n521
  n507 -->|Depends on| n593
  n507 -->|Depends on| n558
  n508 -->|Verifies| n507
  n508 -->|In| n29
  n508 -->|Depends on| n507
  n508 -->|Depends on| n20
  n508 -->|Depends on| n113
  n508 -->|Depends on| n530
  n508 -->|Depends on| n509
  n508 -->|Depends on| n593
  n508 -->|Depends on| n213
  n510 -->|Serves| n327
  n510 -->|Part of| n563
  n510 -->|Depends on| n562
  n510 -->|Depends on| n534
  n510 -->|Depends on| n558
  n511 -->|Serves| n327
  n512 -->|Serves| n327
  n513 -->|In| n24
  n514 -->|In| n12
  n515 -->|Serves| n327
  n516 -->|Checks| n521
  n516 -->|Run by| n100
  n516 -->|Signed by| n535
  n517 -->|Checks| n521
  n517 -->|Run by| n83
  n517 -->|Signed by| n535
  n517 -->|Verifies| n240
  n517 -->|Verifies| n242
  n517 -->|Verifies| n241
  n517 -->|Verifies| n264
  n517 -->|Verifies| n265
  n517 -->|Verifies| n266
  n517 -->|Verifies| n281
  n517 -->|Verifies| n270
  n517 -->|Verifies| n269
  n517 -->|Verifies| n279
  n518 -->|Chooses| n544
  n518 -->|Chooses| n543
  n518 -->|In| n12
  n518 -->|In| n24
  n518 -->|Serves| n327
  n519 -->|In| n12
  n519 -->|Serves| n327
  n520 -->|Serves| n327
  n521 -->|Produced by| n30
  n522 -->|Serves| n327
  n523 -->|Serves| n327
  n524 -->|Its obligations| n523
  n524 -->|Its obligations| n532
  n524 -->|Its obligations| n511
  n524 -->|Its obligations| n515
  n524 -->|Its obligations| n512
  n524 -->|Its obligations| n522
  n524 -->|Its obligations| n520
  n527 -->|Checks| n525
  n527 -->|Run by| n539
  n527 -->|Signed by| n535
  n529 -->|Serves| n327
  n531 -->|Ships| n561
  n531 -->|Requires| n533
  n531 -->|Requires| n546
  n531 -->|Programs assembled for| n12
  n531 -->|Follows the policy| n536
  n532 -->|Serves| n327
  n533 -->|Signed by| n535
  n533 -->|Verifies| n542
  n536 -->|Its obligations| n523
  n536 -->|Its obligations| n512
  n537 -->|Ships| n521
  n537 -->|Ships| n525
  n537 -->|Deployed by| n75
  n537 -->|Programs assembled for| n12
  n537 -->|Follows the policy| n524
  n538 -->|Verifies| n539
  n538 -->|Verifies| n529
  n538 -->|In| n29
  n538 -->|Depends on| n539
  n538 -->|Depends on| n525
  n538 -->|Depends on| n529
  n538 -->|Depends on| n558
  n538 -->|Depends on| n528
  n538 -->|Depends on| n213
  n539 -->|Serves| n327
  n539 -->|Part of| n563
  n539 -->|Depends on| n525
  n539 -->|Depends on| n209
  n539 -->|Depends on| n529
  n539 -->|Depends on| n526
  n539 -->|Depends on| n558
  n540 -->|Verifies| n544
  n540 -->|Verifies| n543
  n540 -->|In| n29
  n540 -->|Depends on| n562
  n540 -->|Depends on| n534
  n540 -->|Depends on| n550
  n540 -->|Depends on| n109
  n540 -->|Depends on| n113
  n540 -->|Depends on| n282
  n540 -->|Depends on| n547
  n540 -->|Depends on| n213
  n542 -->|Depends on| n541
  n543 -->|Serves| n327
  n543 -->|Depends on| n109
  n543 -->|Depends on| n111
  n543 -->|Depends on| n113
  n543 -->|Depends on| n114
  n543 -->|Depends on| n282
  n543 -->|Depends on| n550
  n544 -->|Serves| n327
  n544 -->|Depends on| n562
  n544 -->|Depends on| n534
  n544 -->|Depends on| n547
  n544 -->|Depends on| n109
  n544 -->|Depends on| n550
  n545 -->|Chooses| n544
  n545 -->|Chooses| n543
  n545 -->|In| n29
  n546 -->|Signed by| n535
  n548 -->|Runs elsewhere| n531
  n548 -->|Its writer's settings| n547
  n549 -->|Serves| n327
  n549 -->|Part of| n563
  n549 -->|Depends on| n562
  n549 -->|Depends on| n534
  n549 -->|Depends on| n558
  n551 -->|Run by| n549
  n551 -->|Signed by| n535
  n553 -->|Requires| n551
  n553 -->|Deployed by| n510
  n553 -->|Programs assembled for| n12
  n553 -->|Follows the policy| n559
  n554 -->|In| n12
  n554 -->|In| n24
  n555 -->|Ships| n548
  n556 -->|In| n29
  n557 -->|In| n12
  n557 -->|In| n24
  n558 -->|Written in| n209
  n559 -->|Its obligations| n523
  n559 -->|Its obligations| n512
  n559 -->|Its obligations| n520
  n560 -->|Verifies| n549
  n560 -->|Verifies| n510
  n560 -->|In| n29
  n560 -->|Depends on| n549
  n560 -->|Depends on| n510
  n560 -->|Depends on| n562
  n560 -->|Depends on| n534
  n560 -->|Depends on| n552
  n560 -->|Depends on| n558
  n560 -->|Depends on| n213
  n563 -->|Deployed in| n12
  n564 -->|Chooses| n542
  n564 -->|In| n12
  n564 -->|In| n24
  n565 -->|Implements| n25
  n565 -->|Depends on| n8
  n567 -->|Serves| n327
  n567 -->|Depends on| n109
  n567 -->|Depends on| n572
  n567 -->|Depends on| n5
  n567 -->|Depends on| n17
  n567 -->|Depends on| n8
  n567 -->|Depends on| n145
  n567 -->|Depends on| n25
  n568 -->|Chooses| n565
  n568 -->|In| n12
  n568 -->|In| n29
  n568 -->|Serves| n327
  n569 -->|Serves| n327
  n569 -->|Depends on| n113
  n569 -->|Depends on| n157
  n569 -->|Depends on| n109
  n569 -->|Depends on| n170
  n569 -->|Depends on| n5
  n569 -->|Depends on| n17
  n570 -->|Refines| n327
  n571 -->|Accepts| n570
  n575 -->|Serves| n327
  n575 -->|Depends on| n110
  n575 -->|Depends on| n206
  n579 -->|Written in| n209
  n580 -->|Serves| n327
  n580 -->|Applied by| n583
  n580 -->|Applied by| n26
  n581 -->|Serves| n327
  n581 -->|Applied by| n583
  n581 -->|Applied by| n575
  n581 -->|Applied by| n26
  n582 -->|In| n12
  n582 -->|In| n29
  n582 -->|Serves| n327
  n583 -->|Serves| n327
  n583 -->|Serves| n334
  n583 -->|Depends on| n26
  n583 -->|Depends on| n576
  n583 -->|Depends on| n579
  n583 -->|Depends on| n577
  n583 -->|Depends on| n578
  n583 -->|Depends on| n573
  n583 -->|Depends on| n5
  n583 -->|Depends on| n9
  n583 -->|Depends on| n23
  n583 -->|Depends on| n109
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
  n590 -->|Uses| n221
  n592 -->|Serves| n327
  n592 -->|Depends on| n587
  n592 -->|Depends on| n591
  n592 -->|Depends on| n109
  n592 -->|Depends on| n585
  n592 -->|Depends on| n586
  n592 -->|Depends on| n588
  n592 -->|Depends on| n584
  n592 -->|Depends on| n589
  n592 -->|Depends on| n17
  n592 -->|Depends on| n18
  n592 -->|Depends on| n206
  n594 -->|Serves| n327
  n594 -->|Depends on| n106
  n594 -->|Depends on| n593
  n594 -->|Depends on| n112
  n594 -->|Depends on| n114
  n594 -->|Depends on| n17
  n594 -->|Depends on| n18
  n594 -->|Depends on| n206
  n22 -.->|Depends on| n18
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
