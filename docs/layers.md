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
    n23["Page resources<br/><small>Port</small>"]:::neutral
    n24["Where runs are kept<br/><small>Port</small>"]:::neutral
    n25["A session of Claude Code<br/><small>Environment</small>"]:::neutral
    n26["Signatures<br/><small>Port</small>"]:::neutral
    n27["Syntax trees<br/><small>Port</small>"]:::neutral
    n28["Terminal<br/><small>Port</small>"]:::neutral
    n29["Terminal log<br/><small>Port</small>"]:::neutral
    n30["Test<br/><small>Environment</small>"]:::neutral
    n31["Trame on the command line<br/><small>Component</small>"]:::neutral
    n32["TypeScript compiler<br/><small>Port</small>"]:::neutral
    n33["Write log<br/><small>Port</small>"]:::neutral
  end
  subgraph browser["Trame · The page in a browser"]
    n34["Trame's page, assembled<br/><small>Architecture decision</small>"]:::held
    n35["The browser runs the page<br/><small>Technical choice</small>"]:::held
  end
  subgraph command-scenarios["Trame · Scenarios of the commands"]
    n36["An adoption recorded<br/><small>Scenario</small>"]:::held
    n37["What an adoption is checked with<br/><small>Decision</small>"]:::neutral
    n38["An advance, in memory<br/><small>Scenario</small>"]:::held
    n39["What the engines an advance starts answer in a scenario<br/><small>Decision</small>"]:::neutral
    n40["What an amendment is checked with<br/><small>Decision</small>"]:::neutral
    n41["What the example is assembled for<br/><small>Decision</small>"]:::neutral
    n42["A body is read and checked<br/><small>Scenario</small>"]:::held
    n43["Bodies the reader is given<br/><small>Decision</small>"]:::neutral
    n44["The command line<br/><small>Scenario</small>"]:::held
    n45["A component assembled<br/><small>Scenario</small>"]:::held
    n46["A component run<br/><small>Scenario</small>"]:::held
    n47["Declarations published<br/><small>Scenario</small>"]:::held
    n48["The doctor<br/><small>Scenario</small>"]:::held
    n49["The engine's API<br/><small>Scenario</small>"]:::held
    n50["Evidence given for someone<br/><small>Scenario</small>"]:::held
    n51["An example's output written again<br/><small>Scenario</small>"]:::held
    n52["The examples of a project, met<br/><small>Scenario</small>"]:::held
    n53["A library carries kinds<br/><small>Scenario</small>"]:::held
    n54["The laws, tested by their command<br/><small>Scenario</small>"]:::held
    n55["A command of a library the project chooses<br/><small>Scenario</small>"]:::held
    n56["A library released<br/><small>Scenario</small>"]:::held
    n57["The manifest written<br/><small>Scenario</small>"]:::held
    n58["The packages audited<br/><small>Scenario</small>"]:::held
    n59["The packages upgraded<br/><small>Scenario</small>"]:::held
    n60["The example's page, as it assembles it<br/><small>Scenario</small>"]:::held
    n61["The page delivered<br/><small>Scenario</small>"]:::held
    n62["A command of the project<br/><small>Scenario</small>"]:::held
    n63["A project repaired<br/><small>Scenario</small>"]:::held
    n64["What the scenarios ask of those projects<br/><small>Decision</small>"]:::neutral
    n65["A project started<br/><small>Scenario</small>"]:::held
    n66["A published value changed<br/><small>Scenario</small>"]:::held
    n67["The registry filled<br/><small>Scenario</small>"]:::held
    n68["Declarations rewritten<br/><small>Decision</small>"]:::neutral
    n69["What a program run in a scenario answers<br/><small>Decision</small>"]:::neutral
    n70["The projects of the repository the scenarios enter<br/><small>Decision</small>"]:::neutral
    n71["Shipments run, evidence given<br/><small>Scenario</small>"]:::held
    n72["Stages shipped in order<br/><small>Scenario</small>"]:::held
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
    n85["Rewriting an example<br/><small>Function</small>"]:::held
    n86["Examples<br/><small>Entry point</small>"]:::held
    n87["Help<br/><small>Entry point</small>"]:::held
    n88["Start a project<br/><small>Entry point</small>"]:::held
    n89["Preparation<br/><small>Function</small>"]:::violated
    n90["The project's commands<br/><small>Function</small>"]:::held
    n91["The project's page<br/><small>Function</small>"]:::held
    n92["Publish<br/><small>Entry point</small>"]:::held
    n93["Record evidence<br/><small>Entry point</small>"]:::held
    n94["A module of references<br/><small>Function</small>"]:::held
    n95["Fill the registry<br/><small>Entry point</small>"]:::held
    n96["Release a version<br/><small>Entry point</small>"]:::held
    n97["Render a view<br/><small>Function</small>"]:::held
    n98["Run a component<br/><small>Entry point</small>"]:::held
    n99["Ship<br/><small>Entry point</small>"]:::held
    n100["What a project takes, written<br/><small>Function</small>"]:::held
    n101["Test the laws<br/><small>Entry point</small>"]:::held
    n102["Upgrade<br/><small>Entry point</small>"]:::held
    n103["Write the manifest<br/><small>Entry point</small>"]:::held
  end
  subgraph conventions["Trame · Conventions"]
    n104["How an amendment is named<br/><small>Decision</small>"]:::neutral
    n105["Default rank<br/><small>Decision</small>"]:::neutral
    n106["Documentation comment<br/><small>Decision</small>"]:::neutral
    n107["The frozen API<br/><small>Standard</small>"]:::neutral
    n108["The commands the engine keeps<br/><small>Decision</small>"]:::neutral
    n109["The language's names<br/><small>Decision</small>"]:::neutral
    n110["Project layout<br/><small>Decision</small>"]:::neutral
    n111["The prelude's public API<br/><small>Decision</small>"]:::neutral
    n112["How a project starts<br/><small>Decision</small>"]:::neutral
    n113["Names of steps<br/><small>Decision</small>"]:::neutral
    n114["Trame's commands<br/><small>Standard</small>"]:::neutral
    n115["Trame's environment<br/><small>Standard</small>"]:::neutral
    n116["Order of the view groups<br/><small>Decision</small>"]:::neutral
    n117["What a project takes<br/><small>Decision</small>"]:::neutral
  end
  subgraph delivery["Trame · Delivery"]
    n118["How a bundle is led<br/><small>Decision</small>"]:::neutral
    n119["Style of a delivered page<br/><small>Syntax element</small>"]:::held
    n120["The names a bundle is led by<br/><small>Function</small>"]:::held
  end
  subgraph doctor["Trame · Doctor"]
    n121["Asking<br/><small>Function</small>"]:::held
    n122["The clock gives the day<br/><small>Implementation</small>"]:::held
    n123["What the doctor writes, runs and waits for<br/><small>Decision</small>"]:::neutral
    n124["What the engine needs of the machine<br/><small>Port</small>"]:::neutral
    n125["What the engine asks the machine<br/><small>Technical choice</small>"]:::held
    n126["A file written is read back<br/><small>Implementation</small>"]:::held
    n127["The installer installs what a manifest names and writes its lockfile<br/><small>Implementation</small>"]:::held
    n128["A program runs with the engine's loader, and prints what it says<br/><small>Implementation</small>"]:::held
    n129["The registry answers about the packages<br/><small>Implementation</small>"]:::held
    n130["A run is kept, and given back until a file it read changes<br/><small>Implementation</small>"]:::held
    n131["A server listens on a port the system gives<br/><small>Implementation</small>"]:::held
    n132["The time passes<br/><small>Implementation</small>"]:::held
    n133["A directory copied is the same as the original<br/><small>Implementation</small>"]:::held
  end
  subgraph documents["Trame · Documents"]
    n134["Documents written in the library's language<br/><small>Technical choice</small>"]:::held
    n135["Settings of the documents<br/><small>Decision</small>"]:::neutral
    n136["The punctuation is the language's<br/><small>Architecture decision</small>"]:::held
    n137["Visible text<br/><small>Function</small>"]:::held
  end
  subgraph engine["Trame · Engine"]
    n138["Assembly<br/><small>Function</small>"]:::held
    n139["Compilation API<br/><small>Function</small>"]:::violated
    n140["Compiler<br/><small>Function</small>"]:::held
    n141["Cycles<br/><small>Function</small>"]:::held
    n142["Date bundle<br/><small>Function</small>"]:::held
    n143["Files an editor leaves<br/><small>Decision</small>"]:::neutral
    n144["The fingerprint of an engine<br/><small>Function</small>"]:::held
    n145["Length of a fingerprint<br/><small>Decision</small>"]:::neutral
    n146["Fingerprints<br/><small>Function</small>"]:::held
    n147["Pseudo-random generator<br/><small>Function</small>"]:::held
    n148["Graph<br/><small>Function</small>"]:::held
    n149["Judged harder<br/><small>Function</small>"]:::held
    n150["What tells a project's runs apart<br/><small>Decision</small>"]:::neutral
    n151["Laws<br/><small>Function</small>"]:::held
    n152["The laws are requirements<br/><small>Architecture decision</small>"]:::violated
    n153["Lock<br/><small>Function</small>"]:::violated
    n154["Machine outputs<br/><small>Function</small>"]:::violated
    n155["The days of history a page offers<br/><small>Decision</small>"]:::neutral
    n156["Payload<br/><small>Function</small>"]:::held
    n157["Positions<br/><small>Function</small>"]:::held
    n158["Project<br/><small>Function</small>"]:::held
    n159["The runs of a project<br/><small>Function</small>"]:::held
    n160["References<br/><small>Function</small>"]:::held
    n161["A shipment's pipeline<br/><small>Function</small>"]:::held
    n162["Static reading<br/><small>Function</small>"]:::held
    n163["The language receives the graph's values<br/><small>Architecture decision</small>"]:::violated
    n164["Options of the static reading<br/><small>Decision</small>"]:::neutral
    n165["Views<br/><small>Function</small>"]:::violated
    n166["Watching a project<br/><small>Function</small>"]:::held
    n167["Wiring<br/><small>Function</small>"]:::held
  end
  subgraph generations["Trame · Generations"]
    n168["Accept a candidate<br/><small>Requirement</small>"]:::held
    n169["What a candidate needs to be accepted<br/><small>Acceptance criteria</small>"]:::held
    n170["What an advance assembles<br/><small>Decision</small>"]:::neutral
    n171["The engine a project runs<br/><small>Decision</small>"]:::neutral
    n172["Generations that share the language<br/><small>Decision</small>"]:::neutral
    n173["Records of the releases<br/><small>Function</small>"]:::held
    n174["Releases of the engine<br/><small>Decision</small>"]:::neutral
  end
  subgraph languages["Trame · Languages"]
    n175["Drivers<br/><small>Function</small>"]:::held
    n176["What a writer writes is read back before it is written<br/><small>Architecture decision</small>"]:::held
  end
  subgraph laws["Trame · Laws"]
    n177["Answers without crashing<br/><small>Requirement</small>"]:::violated
    n178["Criteria of the answers without crashing<br/><small>Acceptance criteria</small>"]:::held
    n179["A blocking hole has an owner<br/><small>Requirement</small>"]:::held
    n180["Criteria of the owner of a blocking hole<br/><small>Acceptance criteria</small>"]:::held
    n181["The resolution returns only what it is given<br/><small>Requirement</small>"]:::held
    n182["Criteria of the closed resolution<br/><small>Acceptance criteria</small>"]:::held
    n183["Complete declaration<br/><small>Requirement</small>"]:::held
    n184["Criteria of the complete declaration<br/><small>Acceptance criteria</small>"]:::held
    n185["Complete declaration of a view<br/><small>Requirement</small>"]:::violated
    n186["Criteria of the declaration of a view<br/><small>Acceptance criteria</small>"]:::held
    n187["A hole says what is wrong by its code<br/><small>Requirement</small>"]:::held
    n188["Criteria of the code of a hole<br/><small>Acceptance criteria</small>"]:::held
    n189["Produces only the intermediate format<br/><small>Requirement</small>"]:::violated
    n190["Criteria of the intermediate format<br/><small>Acceptance criteria</small>"]:::held
    n191["The resolution does not depend on the order<br/><small>Requirement</small>"]:::held
    n192["Criteria of the resolution in any order<br/><small>Acceptance criteria</small>"]:::held
    n193["Same input, same answer<br/><small>Requirement</small>"]:::violated
    n194["Criteria of the same answer<br/><small>Acceptance criteria</small>"]:::held
    n195["Kinds and views that can be trusted<br/><small>Goal</small>"]:::neutral
    n196["Without evidence, the status is unknown<br/><small>Requirement</small>"]:::held
    n197["Criteria of the status without evidence<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph libraries["Trame · Libraries"]
    n198["What belongs to a library<br/><small>Requirement</small>"]:::held
    n199["Criteria of what belongs to a library<br/><small>Acceptance criteria</small>"]:::held
    n200["Names of a library's releases<br/><small>Decision</small>"]:::neutral
    n201["A release is settled<br/><small>Requirement</small>"]:::held
    n202["Criteria of a settled release<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph messages["Trame · Messages"]
    n203["Messages of an advance<br/><small>Message catalog</small>"]:::neutral
    n204["Messages of the commands<br/><small>Message catalog</small>"]:::neutral
    n205["Messages of the compiler<br/><small>Message catalog</small>"]:::neutral
    n206["A catalog counts in its language<br/><small>Architecture decision</small>"]:::held
    n207["Messages of the drivers<br/><small>Message catalog</small>"]:::neutral
    n208["Words of Trame's views<br/><small>Message catalog</small>"]:::neutral
    n209["Words of the kinds<br/><small>Message catalog</small>"]:::neutral
    n210["Language<br/><small>Decision</small>"]:::neutral
    n211["Messages of the laws<br/><small>Message catalog</small>"]:::neutral
    n212["Messages of the outputs<br/><small>Message catalog</small>"]:::neutral
    n213["Messages of the platform<br/><small>Message catalog</small>"]:::neutral
    n214["Messages of the scenarios<br/><small>Message catalog</small>"]:::neutral
    n215["Messages of the views<br/><small>Message catalog</small>"]:::neutral
    n216["Words of the views<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Trame · Packages"]
    n217["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n218["Grammar of CSS<br/><small>Package</small>"]:::held
    n219["The renderers of documents<br/><small>Package</small>"]:::neutral
    n220["esbuild<br/><small>Package</small>"]:::held
    n221["The commands every project runs<br/><small>Package</small>"]:::neutral
    n222["Grammar of HCL<br/><small>Package</small>"]:::held
    n223["Grammar of HTML<br/><small>Package</small>"]:::held
    n224["The questions of the machine<br/><small>Package</small>"]:::neutral
    n225["Types of Node.js<br/><small>Package</small>"]:::held
    n226["npm's lockfile<br/><small>Standard</small>"]:::neutral
    n227["Audit of the packages<br/><small>Decision</small>"]:::neutral
    n228["The people of the repository<br/><small>Package</small>"]:::neutral
    n229["The standard library<br/><small>Package</small>"]:::neutral
    n230["tsx<br/><small>Package</small>"]:::held
    n231["Grammar of TypeScript<br/><small>Package</small>"]:::held
    n232["TypeScript<br/><small>Package</small>"]:::held
    n233["Order of versions<br/><small>Function</small>"]:::held
    n234["web-tree-sitter<br/><small>Package</small>"]:::held
  end
  subgraph page["Trame · The page"]
    n235["Bundle of the page<br/><small>Decision</small>"]:::neutral
    n236["How the engine makes a page<br/><small>Technical choice</small>"]:::held
    n237["The page's program<br/><small>Decision</small>"]:::neutral
    n238["The page is the library's<br/><small>Architecture decision</small>"]:::held
  end
  subgraph platform["Trame · Platform"]
    n239["Amendments go in the sources<br/><small>Technical choice</small>"]:::held
    n240["The TypeScript compiler reads the declarations<br/><small>Technical choice</small>"]:::held
    n241["System files, for reading<br/><small>Implementation</small>"]:::unknown
    n242["Trees on disk<br/><small>Implementation</small>"]:::unknown
    n243["System files, for writing<br/><small>Implementation</small>"]:::unknown
    n244["Where the engine's own files are<br/><small>Decision</small>"]:::neutral
    n245["The engine's own files sit beside its code<br/><small>Technical choice</small>"]:::unknown
    n246["esbuild<br/><small>Implementation</small>"]:::unknown
    n247["esbuild bundles the page's program<br/><small>Technical choice</small>"]:::unknown
    n248["Example process<br/><small>Function</small>"]:::held
    n249["Example project<br/><small>Decision</small>"]:::neutral
    n250["Scenarios write in memory, over the disk<br/><small>Technical choice</small>"]:::held
    n251["Scenarios run in memory<br/><small>Technical choice</small>"]:::violated
    n252["Amendments in place<br/><small>Implementation</small>"]:::held
    n253["Lines shown on an exit in test<br/><small>Decision</small>"]:::neutral
    n254["Packages by their local path<br/><small>Implementation</small>"]:::neutral
    n255["Packages from the local registry<br/><small>Implementation</small>"]:::neutral
    n256["Where the local registry is<br/><small>Decision</small>"]:::neutral
    n257["Files in memory, over the disk<br/><small>Implementation</small>"]:::held
    n258["Temporary directories in memory<br/><small>Decision</small>"]:::neutral
    n259["Terminal in memory<br/><small>Function</small>"]:::held
    n260["Command line<br/><small>Implementation</small>"]:::held
    n261["SHA-256 hashes<br/><small>Implementation</small>"]:::held
    n262["On a machine, Node.js reads, writes and runs<br/><small>Technical choice</small>"]:::unknown
    n263["Node paths<br/><small>Implementation</small>"]:::held
    n264["NodePlatform<br/><small>Technical choice</small>"]:::held
    n265["Node process<br/><small>Implementation</small>"]:::unknown
    n266["Node programs<br/><small>Implementation</small>"]:::unknown
    n267["Node terminal<br/><small>Implementation</small>"]:::unknown
    n268["No installer in test<br/><small>Implementation</small>"]:::held
    n269["No registry in test<br/><small>Function</small>"]:::held
    n270["npm installs<br/><small>Implementation</small>"]:::unknown
    n271["npm's reports<br/><small>Implementation</small>"]:::unknown
    n272["Packages by their origin<br/><small>Implementation</small>"]:::held
    n273["Each package comes from where its reference says<br/><small>Technical choice</small>"]:::held
    n274["Page resources<br/><small>Implementation</small>"]:::unknown
    n275["TypeScript compiler<br/><small>Implementation</small>"]:::held
    n276["Results kept in the process<br/><small>Implementation</small>"]:::held
    n277["A run is kept while what it reads is as it was<br/><small>Technical choice</small>"]:::held
    n278["Runs kept in the process<br/><small>Implementation</small>"]:::held
    n279["In the scenarios, runs are kept in the process<br/><small>Technical choice</small>"]:::held
    n280["On a machine, runs are kept on disk<br/><small>Technical choice</small>"]:::unknown
    n281["Runs kept on disk<br/><small>Implementation</small>"]:::unknown
    n282["Stopped clock<br/><small>Function</small>"]:::violated
    n283["System clock<br/><small>Implementation</small>"]:::unknown
    n284["Day of the scenarios<br/><small>Decision</small>"]:::neutral
    n285["Time of the scenarios<br/><small>Decision</small>"]:::neutral
    n286["Trame's prelude<br/><small>Implementation</small>"]:::held
    n287["tree-sitter reads the bodies<br/><small>Technical choice</small>"]:::held
    n288["tsx loader<br/><small>Implementation</small>"]:::held
    n289["tsx runs TypeScript<br/><small>Technical choice</small>"]:::held
    n290["Runner of TypeScript<br/><small>Decision</small>"]:::neutral
    n291["tree-sitter in WebAssembly<br/><small>Implementation</small>"]:::held
  end
  subgraph principles["Trame · Principles"]
    n292["Who acts is declared<br/><small>Architecture decision</small>"]:::held
    n293["An amendment sits beside the value it changes<br/><small>Architecture decision</small>"]:::held
    n294["A change to a node is a claim<br/><small>Architecture decision</small>"]:::held
    n295["Trame runs the commands libraries offer<br/><small>Architecture decision</small>"]:::unknown
    n296["The data a product carries is a dataset<br/><small>Architecture decision</small>"]:::held
    n297["A product is delivered by a node of the graph<br/><small>Architecture decision</small>"]:::held
    n298["The engine: a graph like any product's<br/><small>Architecture decision</small>"]:::held
    n299["The engine is a provider, for Trame too<br/><small>Architecture decision</small>"]:::unknown
    n300["A literal in a body is an error<br/><small>Architecture decision</small>"]:::held
    n301["Evidence is sealed<br/><small>Architecture decision</small>"]:::held
    n302["Generations: frozen engines<br/><small>Architecture decision</small>"]:::violated
    n303["The graph is written in TypeScript<br/><small>Architecture decision</small>"]:::held
    n304["The graph: the description of a product<br/><small>Architecture decision</small>"]:::violated
    n305["The source carries the history<br/><small>Architecture decision</small>"]:::violated
    n306["A key is made of its parts<br/><small>Architecture decision</small>"]:::violated
    n307["A library is a Trame project, imported by path<br/><small>Architecture decision</small>"]:::violated
    n308["A library is imported by its name<br/><small>Architecture decision</small>"]:::held
    n309["Every question of the machine is an add-on<br/><small>Architecture decision</small>"]:::unknown
    n310["Code holds no hidden decision<br/><small>Architecture decision</small>"]:::held
    n311["The prelude and the compiler know no kind of node<br/><small>Architecture decision</small>"]:::held
    n312["A literal in a kind or a view is an error<br/><small>Architecture decision</small>"]:::held
    n313["One output for each reader<br/><small>Architecture decision</small>"]:::violated
    n314["The traversal API is the only way to read the graph<br/><small>Architecture decision</small>"]:::violated
    n315["A package is used by its name<br/><small>Architecture decision</small>"]:::held
    n316["What a command does is played in memory first<br/><small>Architecture decision</small>"]:::held
    n317["The prelude: the runtime of the language<br/><small>Architecture decision</small>"]:::held
    n318["A run is kept while what it reads is as it was<br/><small>Architecture decision</small>"]:::unknown
    n319["Trame's SDLC runs with std's tooling<br/><small>Architecture decision</small>"]:::unknown
    n320["A version ships through the graph<br/><small>Architecture decision</small>"]:::violated
    n321["A technology is chosen in one node<br/><small>Architecture decision</small>"]:::violated
    n322["Trame builds Trame<br/><small>Architecture decision</small>"]:::violated
    n323["An undecided value blocks; it does not crash<br/><small>Architecture decision</small>"]:::held
    n324["Without evidence, a status is unknown<br/><small>Architecture decision</small>"]:::held
    n325["Kinds and views: the vocabulary, as reviewed files<br/><small>Architecture decision</small>"]:::violated
    n326["The words are in catalogs<br/><small>Architecture decision</small>"]:::held
  end
  subgraph product["Trame · Product"]
    n327["Candidate dates<br/><small>Decision</small>"]:::neutral
    n328["Claim sets<br/><small>Decision</small>"]:::neutral
    n329["A specification that runs<br/><small>Goal</small>"]:::neutral
    n330["A technology is changed in one node<br/><small>Goal</small>"]:::neutral
    n331["Nodes drawn per kind<br/><small>Decision</small>"]:::neutral
    n332["Owners drawn at random<br/><small>Decision</small>"]:::neutral
    n333["Values drawn by the laws<br/><small>Decision</small>"]:::neutral
    n334["Sort problems by severity<br/><small>Requirement</small>"]:::violated
    n335["Criteria of the sort by severity<br/><small>Acceptance criteria</small>"]:::held
    n336["A single source of truth<br/><small>Goal</small>"]:::neutral
    n337["Values drawn by the laws of a structure<br/><small>Decision</small>"]:::neutral
    n338["What is generic is written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Trame · Releases"]
    n339["Generation 1<br/><small>Release</small>"]:::neutral
    n340["Generation 10<br/><small>Release</small>"]:::neutral
    n341["Generation 100<br/><small>Release</small>"]:::neutral
    n342["Generation 101<br/><small>Release</small>"]:::neutral
    n343["Generation 102<br/><small>Release</small>"]:::neutral
    n344["Generation 103<br/><small>Release</small>"]:::neutral
    n345["Generation 104<br/><small>Release</small>"]:::neutral
    n346["Generation 105<br/><small>Release</small>"]:::neutral
    n347["Generation 106<br/><small>Release</small>"]:::neutral
    n348["Generation 107<br/><small>Release</small>"]:::neutral
    n349["Generation 108<br/><small>Release</small>"]:::neutral
    n350["Generation 109<br/><small>Release</small>"]:::neutral
    n351["Generation 11<br/><small>Release</small>"]:::neutral
    n352["Generation 110<br/><small>Release</small>"]:::neutral
    n353["Generation 111<br/><small>Release</small>"]:::neutral
    n354["Generation 112<br/><small>Release</small>"]:::neutral
    n355["Generation 113<br/><small>Release</small>"]:::neutral
    n356["Generation 114<br/><small>Release</small>"]:::neutral
    n357["Generation 115<br/><small>Release</small>"]:::neutral
    n358["Generation 116<br/><small>Release</small>"]:::neutral
    n359["Generation 117<br/><small>Release</small>"]:::neutral
    n360["Generation 118<br/><small>Release</small>"]:::neutral
    n361["Generation 119<br/><small>Release</small>"]:::neutral
    n362["Generation 12<br/><small>Release</small>"]:::neutral
    n363["Generation 120<br/><small>Release</small>"]:::neutral
    n364["Generation 121<br/><small>Release</small>"]:::neutral
    n365["Generation 122<br/><small>Release</small>"]:::neutral
    n366["Generation 123<br/><small>Release</small>"]:::neutral
    n367["Generation 124<br/><small>Release</small>"]:::neutral
    n368["Generation 125<br/><small>Release</small>"]:::neutral
    n369["Generation 126<br/><small>Release</small>"]:::neutral
    n370["Generation 127<br/><small>Release</small>"]:::neutral
    n371["Generation 128<br/><small>Release</small>"]:::neutral
    n372["Generation 129<br/><small>Release</small>"]:::neutral
    n373["Generation 13<br/><small>Release</small>"]:::neutral
    n374["Generation 130<br/><small>Release</small>"]:::neutral
    n375["Generation 131<br/><small>Release</small>"]:::neutral
    n376["Generation 132<br/><small>Release</small>"]:::neutral
    n377["Generation 133<br/><small>Release</small>"]:::neutral
    n378["Generation 134<br/><small>Release</small>"]:::neutral
    n379["Generation 135<br/><small>Release</small>"]:::neutral
    n380["Generation 136<br/><small>Release</small>"]:::neutral
    n381["Generation 137<br/><small>Release</small>"]:::neutral
    n382["Generation 138<br/><small>Release</small>"]:::neutral
    n383["Generation 139<br/><small>Release</small>"]:::neutral
    n384["Generation 14<br/><small>Release</small>"]:::neutral
    n385["Generation 140<br/><small>Release</small>"]:::neutral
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
    n499["The graph as before<br/><small>Scenario</small>"]:::violated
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
    n516["The candidate plays the laws<br/><small>Check</small>"]:::unknown
    n517["The candidate runs on the machine<br/><small>Check</small>"]:::unknown
    n518["The commands Trame takes from std<br/><small>Technical choice</small>"]:::held
    n519["The commands Trame takes from libs/commands<br/><small>Technical choice</small>"]:::unknown
    n520["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n521["The candidate engine<br/><small>Artefact</small>"]:::unknown
    n522["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n523["The engine is verified<br/><small>Obligation</small>"]:::neutral
    n524["How a generation is made<br/><small>Policy</small>"]:::neutral
    n525["The graph page<br/><small>Artefact</small>"]:::held
    n526["How the graph page is opened<br/><small>Decision</small>"]:::neutral
    n527["The graph page opens<br/><small>Check</small>"]:::held
    n528["What the scenario of the graph page shows<br/><small>Decision</small>"]:::neutral
    n529["What the graph page is asked<br/><small>Function</small>"]:::held
    n530["How a generation advances<br/><small>Decision</small>"]:::neutral
    n531["Into the main branch<br/><small>Shipment</small>"]:::violated
    n532["The language serves what it says<br/><small>Obligation</small>"]:::neutral
    n533["The machine has what Trame needs<br/><small>Check</small>"]:::unknown
    n534["How the repository merges into main<br/><small>Decision</small>"]:::neutral
    n535["Trame's maintainers<br/><small>Role</small>"]:::neutral
    n536["How a change merges<br/><small>Policy</small>"]:::neutral
    n537["The next generation<br/><small>Shipment</small>"]:::violated
    n538["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
    n539["Open the graph page<br/><small>Entry point</small>"]:::held
    n540["Trame's settings, as std's commands read them<br/><small>Scenario</small>"]:::held
    n541["The machines Trame runs on<br/><small>Decision</small>"]:::neutral
    n542["What the machine runs, for Trame<br/><small>Function</small>"]:::unknown
    n543["How a version is carried across Trame's repository<br/><small>Function</small>"]:::held
    n544["How Trame's pull requests are opened<br/><small>Function</small>"]:::held
    n545["Trame's settings in the scenarios<br/><small>Technical choice</small>"]:::held
    n546["The page's program<br/><small>Artefact</small>"]:::held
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
    n566["Attribution<br/><small>Function</small>"]:::held
    n567["The fingerprint of a program<br/><small>Decision</small>"]:::neutral
    n568["Evidence of the SDLC<br/><small>Function</small>"]:::held
    n569["Evidence sealed by attribution<br/><small>Technical choice</small>"]:::held
    n570["The plan of a run elsewhere<br/><small>Function</small>"]:::held
    n571["Ship only what holds<br/><small>Requirement</small>"]:::held
    n572["Criteria of shipping only what holds<br/><small>Acceptance criteria</small>"]:::held
    n573["Where the SDLC's evidence is kept<br/><small>Decision</small>"]:::neutral
  end
  subgraph standards["Trame · Standards"]
    n574["tree-sitter API<br/><small>Standard</small>"]:::neutral
    n575["TypeScript compiler API<br/><small>Standard</small>"]:::neutral
  end
  subgraph syntax["Trame · Syntax"]
    n576["Checks of a body<br/><small>Function</small>"]:::held
    n577["Captures<br/><small>Standard</small>"]:::neutral
    n578["Categories of literals<br/><small>Decision</small>"]:::neutral
    n579["How a literal is shown<br/><small>Decision</small>"]:::neutral
    n580["Roles of a literal<br/><small>Message catalog</small>"]:::neutral
    n581["tree-sitter says what it keeps aside<br/><small>Architecture decision</small>"]:::held
    n582["Every language is read alike, with tree-sitter<br/><small>Architecture decision</small>"]:::held
    n583["std's languages, read by the engine<br/><small>Technical choice</small>"]:::held
    n584["Syntax reader<br/><small>Function</small>"]:::held
  end
  subgraph terraform["Trame · Terraform"]
    n585["Attribute<br/><small>Syntax element</small>"]:::held
    n586["Comment<br/><small>Syntax element</small>"]:::held
    n587["Text<br/><small>Syntax element</small>"]:::held
    n588["HCL<br/><small>Standard</small>"]:::neutral
    n589["Value<br/><small>Syntax element</small>"]:::held
    n590["Module call<br/><small>Syntax element</small>"]:::held
    n591["Terraform<br/><small>Language</small>"]:::held
    n592["Terraform modules<br/><small>Standard</small>"]:::neutral
    n593["Terraform writer<br/><small>Function</small>"]:::held
  end
  subgraph typescript["Trame · TypeScript"]
    n594["Names of a program<br/><small>Decision</small>"]:::neutral
    n595["TypeScript writer<br/><small>Function</small>"]:::held
  end
  n31 -->|Deployed in| n12
  n31 -->|Deployed in| n30
  n31 -->|Depends on| n4
  n34 -->|Serves| n329
  n34 -->|Applied by| n35
  n35 -->|In| n1
  n35 -->|Serves| n330
  n36 -->|Verifies| n93
  n36 -->|In| n30
  n36 -->|Depends on| n93
  n36 -->|Depends on| n33
  n36 -->|Depends on| n19
  n36 -->|Depends on| n17
  n36 -->|Depends on| n110
  n36 -->|Depends on| n573
  n36 -->|Depends on| n37
  n36 -->|Depends on| n114
  n36 -->|Depends on| n26
  n36 -->|Depends on| n214
  n38 -->|Verifies| n76
  n38 -->|Verifies| n144
  n38 -->|In| n30
  n38 -->|Depends on| n76
  n38 -->|Depends on| n20
  n38 -->|Depends on| n33
  n38 -->|Depends on| n29
  n38 -->|Depends on| n19
  n38 -->|Depends on| n17
  n38 -->|Depends on| n110
  n38 -->|Depends on| n5
  n38 -->|Depends on| n7
  n38 -->|Depends on| n114
  n38 -->|Depends on| n203
  n38 -->|Depends on| n39
  n38 -->|Depends on| n214
  n42 -->|Verifies| n584
  n42 -->|Verifies| n576
  n42 -->|Verifies| n291
  n42 -->|In| n30
  n42 -->|Depends on| n584
  n42 -->|Depends on| n576
  n42 -->|Depends on| n43
  n42 -->|Depends on| n207
  n42 -->|Depends on| n214
  n44 -->|Verifies| n260
  n44 -->|Verifies| n259
  n44 -->|In| n30
  n44 -->|Depends on| n4
  n44 -->|Depends on| n29
  n44 -->|Depends on| n114
  n44 -->|Depends on| n74
  n44 -->|Depends on| n213
  n44 -->|Depends on| n214
  n45 -->|Verifies| n79
  n45 -->|Verifies| n80
  n45 -->|Verifies| n138
  n45 -->|Verifies| n595
  n45 -->|Verifies| n593
  n45 -->|Verifies| n175
  n45 -->|Verifies| n282
  n45 -->|In| n30
  n45 -->|Depends on| n79
  n45 -->|Depends on| n33
  n45 -->|Depends on| n29
  n45 -->|Depends on| n114
  n45 -->|Depends on| n110
  n45 -->|Depends on| n41
  n45 -->|Depends on| n107
  n45 -->|Depends on| n204
  n45 -->|Depends on| n214
  n46 -->|Verifies| n98
  n46 -->|In| n30
  n46 -->|Depends on| n98
  n46 -->|Depends on| n20
  n46 -->|Depends on| n33
  n46 -->|Depends on| n114
  n46 -->|Depends on| n41
  n46 -->|Depends on| n69
  n46 -->|Depends on| n214
  n47 -->|Verifies| n92
  n47 -->|In| n30
  n47 -->|Depends on| n92
  n47 -->|Depends on| n33
  n47 -->|Depends on| n29
  n47 -->|Depends on| n19
  n47 -->|Depends on| n17
  n47 -->|Depends on| n110
  n47 -->|Depends on| n114
  n47 -->|Depends on| n204
  n47 -->|Depends on| n214
  n48 -->|Verifies| n84
  n48 -->|Verifies| n159
  n48 -->|Verifies| n278
  n48 -->|Verifies| n121
  n48 -->|Verifies| n122
  n48 -->|Verifies| n126
  n48 -->|Verifies| n133
  n48 -->|Verifies| n128
  n48 -->|Verifies| n130
  n48 -->|Verifies| n131
  n48 -->|Verifies| n132
  n48 -->|Verifies| n129
  n48 -->|Verifies| n127
  n48 -->|In| n30
  n48 -->|Depends on| n84
  n48 -->|Depends on| n20
  n48 -->|Depends on| n29
  n48 -->|Depends on| n123
  n48 -->|Depends on| n114
  n48 -->|Depends on| n204
  n48 -->|Depends on| n214
  n49 -->|Verifies| n89
  n49 -->|Verifies| n156
  n49 -->|Verifies| n142
  n49 -->|Verifies| n166
  n49 -->|In| n30
  n49 -->|Depends on| n89
  n49 -->|Depends on| n114
  n49 -->|Depends on| n110
  n49 -->|Depends on| n214
  n50 -->|Verifies| n93
  n50 -->|In| n30
  n50 -->|Depends on| n93
  n50 -->|Depends on| n33
  n50 -->|Depends on| n19
  n50 -->|Depends on| n17
  n50 -->|Depends on| n110
  n50 -->|Depends on| n573
  n50 -->|Depends on| n64
  n50 -->|Depends on| n114
  n50 -->|Depends on| n26
  n50 -->|Depends on| n214
  n51 -->|Verifies| n85
  n51 -->|In| n30
  n51 -->|Depends on| n85
  n51 -->|Depends on| n68
  n51 -->|Depends on| n214
  n52 -->|Verifies| n86
  n52 -->|In| n30
  n52 -->|Depends on| n86
  n52 -->|Depends on| n33
  n52 -->|Depends on| n114
  n52 -->|Depends on| n214
  n53 -->|Verifies| n140
  n53 -->|Verifies| n158
  n53 -->|In| n30
  n53 -->|Depends on| n140
  n53 -->|Depends on| n20
  n53 -->|Depends on| n19
  n53 -->|Depends on| n3
  n53 -->|Depends on| n70
  n53 -->|Depends on| n64
  n53 -->|Depends on| n568
  n53 -->|Depends on| n7
  n53 -->|Depends on| n214
  n54 -->|Verifies| n101
  n54 -->|In| n30
  n54 -->|Depends on| n101
  n54 -->|Depends on| n140
  n54 -->|Depends on| n165
  n54 -->|Depends on| n19
  n54 -->|Depends on| n29
  n54 -->|Depends on| n114
  n54 -->|Depends on| n204
  n54 -->|Depends on| n214
  n55 -->|Verifies| n82
  n55 -->|Verifies| n90
  n55 -->|Verifies| n87
  n55 -->|In| n30
  n55 -->|Depends on| n82
  n55 -->|Depends on| n87
  n55 -->|Depends on| n20
  n55 -->|Depends on| n29
  n55 -->|Depends on| n114
  n55 -->|Depends on| n64
  n55 -->|Depends on| n214
  n56 -->|Verifies| n96
  n56 -->|Verifies| n173
  n56 -->|Verifies| n255
  n56 -->|In| n30
  n56 -->|Depends on| n96
  n56 -->|Depends on| n20
  n56 -->|Depends on| n33
  n56 -->|Depends on| n29
  n56 -->|Depends on| n19
  n56 -->|Depends on| n17
  n56 -->|Depends on| n110
  n56 -->|Depends on| n70
  n56 -->|Depends on| n64
  n56 -->|Depends on| n114
  n56 -->|Depends on| n214
  n56 -->|Depends on| n573
  n57 -->|Verifies| n103
  n57 -->|Verifies| n272
  n57 -->|Verifies| n254
  n57 -->|Verifies| n268
  n57 -->|In| n30
  n57 -->|Depends on| n103
  n57 -->|Depends on| n20
  n57 -->|Depends on| n33
  n57 -->|Depends on| n5
  n57 -->|Depends on| n19
  n57 -->|Depends on| n17
  n57 -->|Depends on| n110
  n57 -->|Depends on| n70
  n57 -->|Depends on| n64
  n57 -->|Depends on| n114
  n57 -->|Depends on| n214
  n57 -->|Depends on| n109
  n58 -->|Verifies| n81
  n58 -->|Verifies| n269
  n58 -->|In| n30
  n58 -->|Depends on| n81
  n58 -->|Depends on| n20
  n58 -->|Depends on| n33
  n58 -->|Depends on| n29
  n58 -->|Depends on| n70
  n58 -->|Depends on| n114
  n58 -->|Depends on| n214
  n58 -->|Depends on| n227
  n59 -->|Verifies| n102
  n59 -->|Verifies| n272
  n59 -->|Verifies| n254
  n59 -->|In| n30
  n59 -->|Depends on| n102
  n59 -->|Depends on| n20
  n59 -->|Depends on| n33
  n59 -->|Depends on| n19
  n59 -->|Depends on| n17
  n59 -->|Depends on| n110
  n59 -->|Depends on| n70
  n59 -->|Depends on| n114
  n59 -->|Depends on| n214
  n60 -->|Verifies| n91
  n60 -->|In| n30
  n60 -->|Depends on| n91
  n60 -->|Depends on| n89
  n60 -->|Depends on| n114
  n60 -->|Depends on| n214
  n61 -->|Verifies| n83
  n61 -->|Verifies| n120
  n61 -->|In| n30
  n61 -->|Depends on| n83
  n61 -->|Depends on| n20
  n61 -->|Depends on| n33
  n61 -->|Depends on| n70
  n61 -->|Depends on| n64
  n61 -->|Depends on| n114
  n61 -->|Depends on| n214
  n62 -->|Verifies| n82
  n62 -->|Verifies| n90
  n62 -->|Verifies| n87
  n62 -->|Verifies| n97
  n62 -->|In| n30
  n62 -->|Depends on| n82
  n62 -->|Depends on| n87
  n62 -->|Depends on| n90
  n62 -->|Depends on| n89
  n62 -->|Depends on| n20
  n62 -->|Depends on| n29
  n62 -->|Depends on| n114
  n62 -->|Depends on| n64
  n62 -->|Depends on| n204
  n62 -->|Depends on| n214
  n63 -->|Verifies| n88
  n63 -->|Verifies| n75
  n63 -->|Verifies| n100
  n63 -->|In| n30
  n63 -->|Depends on| n88
  n63 -->|Depends on| n20
  n63 -->|Depends on| n33
  n63 -->|Depends on| n19
  n63 -->|Depends on| n17
  n63 -->|Depends on| n112
  n63 -->|Depends on| n64
  n63 -->|Depends on| n114
  n63 -->|Depends on| n214
  n63 -->|Depends on| n117
  n63 -->|Depends on| n110
  n65 -->|Verifies| n88
  n65 -->|Verifies| n94
  n65 -->|Verifies| n100
  n65 -->|In| n30
  n65 -->|Depends on| n88
  n65 -->|Depends on| n20
  n65 -->|Depends on| n33
  n65 -->|Depends on| n19
  n65 -->|Depends on| n17
  n65 -->|Depends on| n110
  n65 -->|Depends on| n70
  n65 -->|Depends on| n64
  n65 -->|Depends on| n112
  n65 -->|Depends on| n171
  n65 -->|Depends on| n114
  n65 -->|Depends on| n214
  n65 -->|Depends on| n109
  n65 -->|Depends on| n117
  n66 -->|Verifies| n92
  n66 -->|Verifies| n153
  n66 -->|In| n30
  n66 -->|Depends on| n92
  n66 -->|Depends on| n7
  n66 -->|Depends on| n5
  n66 -->|Depends on| n29
  n66 -->|Depends on| n19
  n66 -->|Depends on| n17
  n66 -->|Depends on| n110
  n66 -->|Depends on| n114
  n66 -->|Depends on| n160
  n66 -->|Depends on| n40
  n66 -->|Depends on| n212
  n66 -->|Depends on| n214
  n67 -->|Verifies| n95
  n67 -->|Verifies| n255
  n67 -->|In| n30
  n67 -->|Depends on| n95
  n67 -->|Depends on| n20
  n67 -->|Depends on| n33
  n67 -->|Depends on| n114
  n67 -->|Depends on| n214
  n67 -->|Depends on| n109
  n67 -->|Depends on| n64
  n71 -->|Verifies| n99
  n71 -->|Verifies| n93
  n71 -->|Verifies| n568
  n71 -->|Verifies| n161
  n71 -->|Verifies| n570
  n71 -->|Verifies| n261
  n71 -->|Verifies| n566
  n71 -->|Verifies| n144
  n71 -->|In| n30
  n71 -->|Depends on| n99
  n71 -->|Depends on| n93
  n71 -->|Depends on| n20
  n71 -->|Depends on| n33
  n71 -->|Depends on| n29
  n71 -->|Depends on| n19
  n71 -->|Depends on| n17
  n71 -->|Depends on| n6
  n71 -->|Depends on| n26
  n71 -->|Depends on| n7
  n71 -->|Depends on| n140
  n71 -->|Depends on| n3
  n71 -->|Depends on| n205
  n71 -->|Depends on| n110
  n71 -->|Depends on| n573
  n71 -->|Depends on| n70
  n71 -->|Depends on| n64
  n71 -->|Depends on| n114
  n71 -->|Depends on| n214
  n72 -->|Verifies| n99
  n72 -->|Verifies| n161
  n72 -->|In| n30
  n72 -->|Depends on| n99
  n72 -->|Depends on| n20
  n72 -->|Depends on| n29
  n72 -->|Depends on| n19
  n72 -->|Depends on| n17
  n72 -->|Depends on| n6
  n72 -->|Depends on| n7
  n72 -->|Depends on| n140
  n72 -->|Depends on| n3
  n72 -->|Depends on| n161
  n72 -->|Depends on| n204
  n72 -->|Depends on| n110
  n72 -->|Depends on| n573
  n72 -->|Depends on| n70
  n72 -->|Depends on| n64
  n72 -->|Depends on| n114
  n72 -->|Depends on| n214
  n73 -->|Verifies| n77
  n73 -->|Verifies| n78
  n73 -->|Verifies| n252
  n73 -->|In| n30
  n73 -->|Depends on| n77
  n73 -->|Depends on| n33
  n73 -->|Depends on| n19
  n73 -->|Depends on| n17
  n73 -->|Depends on| n114
  n73 -->|Depends on| n40
  n73 -->|Depends on| n214
  n75 -->|Serves| n329
  n75 -->|Depends on| n167
  n75 -->|Depends on| n204
  n76 -->|Serves| n329
  n76 -->|Part of| n31
  n76 -->|Depends on| n89
  n76 -->|Depends on| n144
  n76 -->|Depends on| n114
  n76 -->|Depends on| n110
  n76 -->|Depends on| n170
  n76 -->|Depends on| n168
  n76 -->|Depends on| n249
  n76 -->|Depends on| n284
  n76 -->|Depends on| n115
  n76 -->|Depends on| n21
  n76 -->|Depends on| n6
  n76 -->|Depends on| n5
  n76 -->|Depends on| n7
  n76 -->|Depends on| n17
  n76 -->|Depends on| n8
  n76 -->|Depends on| n145
  n76 -->|Depends on| n28
  n76 -->|Depends on| n204
  n76 -->|Depends on| n203
  n76 -->|Depends on| n171
  n76 -->|Depends on| n172
  n76 -->|Depends on| n174
  n76 -->|Depends on| n173
  n76 -->|Depends on| n3
  n76 -->|Depends on| n158
  n76 -->|Depends on| n109
  n77 -->|Serves| n336
  n77 -->|Part of| n31
  n77 -->|Depends on| n89
  n77 -->|Depends on| n78
  n77 -->|Depends on| n0
  n77 -->|Depends on| n28
  n77 -->|Depends on| n204
  n78 -->|Serves| n336
  n78 -->|Depends on| n89
  n78 -->|Depends on| n154
  n78 -->|Depends on| n18
  n78 -->|Depends on| n160
  n78 -->|Depends on| n158
  n78 -->|Depends on| n110
  n78 -->|Depends on| n17
  n78 -->|Depends on| n204
  n78 -->|Depends on| n104
  n79 -->|Serves| n329
  n79 -->|Part of| n31
  n79 -->|Depends on| n89
  n79 -->|Depends on| n80
  n79 -->|Depends on| n7
  n79 -->|Depends on| n17
  n79 -->|Depends on| n28
  n79 -->|Depends on| n204
  n80 -->|Serves| n329
  n80 -->|Depends on| n89
  n80 -->|Depends on| n138
  n80 -->|Depends on| n204
  n81 -->|Serves| n336
  n81 -->|Part of| n31
  n81 -->|Depends on| n89
  n81 -->|Depends on| n16
  n81 -->|Depends on| n227
  n81 -->|Depends on| n110
  n81 -->|Depends on| n5
  n81 -->|Depends on| n7
  n81 -->|Depends on| n17
  n81 -->|Depends on| n233
  n81 -->|Depends on| n28
  n81 -->|Depends on| n204
  n82 -->|Serves| n329
  n82 -->|Part of| n31
  n82 -->|Depends on| n114
  n82 -->|Depends on| n89
  n82 -->|Depends on| n97
  n82 -->|Depends on| n140
  n82 -->|Depends on| n165
  n82 -->|Depends on| n80
  n82 -->|Depends on| n90
  n82 -->|Depends on| n7
  n82 -->|Depends on| n17
  n82 -->|Depends on| n19
  n82 -->|Depends on| n28
  n82 -->|Depends on| n204
  n82 -->|Depends on| n78
  n82 -->|Depends on| n0
  n82 -->|Depends on| n91
  n83 -->|Serves| n329
  n83 -->|Part of| n31
  n83 -->|Depends on| n89
  n83 -->|Depends on| n138
  n83 -->|Depends on| n80
  n83 -->|Depends on| n2
  n83 -->|Depends on| n120
  n83 -->|Depends on| n235
  n83 -->|Depends on| n119
  n83 -->|Depends on| n5
  n83 -->|Depends on| n7
  n83 -->|Depends on| n17
  n83 -->|Depends on| n28
  n83 -->|Depends on| n204
  n84 -->|Serves| n329
  n84 -->|Part of| n31
  n84 -->|Depends on| n89
  n84 -->|Depends on| n124
  n84 -->|Depends on| n28
  n84 -->|Depends on| n204
  n84 -->|Depends on| n75
  n85 -->|Serves| n329
  n85 -->|Depends on| n32
  n86 -->|Serves| n329
  n86 -->|Part of| n31
  n86 -->|Depends on| n89
  n86 -->|Depends on| n85
  n86 -->|Depends on| n5
  n86 -->|Depends on| n7
  n86 -->|Depends on| n17
  n86 -->|Depends on| n28
  n86 -->|Depends on| n114
  n86 -->|Depends on| n204
  n87 -->|Serves| n329
  n87 -->|Part of| n31
  n87 -->|Depends on| n89
  n87 -->|Depends on| n90
  n87 -->|Depends on| n165
  n87 -->|Depends on| n28
  n87 -->|Depends on| n204
  n88 -->|Serves| n336
  n88 -->|Part of| n31
  n88 -->|Depends on| n89
  n88 -->|Depends on| n110
  n88 -->|Depends on| n158
  n88 -->|Depends on| n18
  n88 -->|Depends on| n112
  n88 -->|Depends on| n171
  n88 -->|Depends on| n5
  n88 -->|Depends on| n7
  n88 -->|Depends on| n17
  n88 -->|Depends on| n28
  n88 -->|Depends on| n204
  n88 -->|Depends on| n19
  n88 -->|Depends on| n114
  n88 -->|Depends on| n94
  n88 -->|Depends on| n109
  n88 -->|Depends on| n75
  n88 -->|Depends on| n90
  n88 -->|Depends on| n100
  n88 -->|Depends on| n144
  n89 -->|Serves| n329
  n89 -->|Depends on| n114
  n89 -->|Depends on| n140
  n89 -->|Depends on| n139
  n89 -->|Depends on| n151
  n89 -->|Depends on| n165
  n89 -->|Depends on| n153
  n89 -->|Depends on| n28
  n89 -->|Depends on| n19
  n89 -->|Depends on| n3
  n89 -->|Depends on| n334
  n89 -->|Depends on| n204
  n89 -->|Depends on| n110
  n89 -->|Depends on| n160
  n89 -->|Depends on| n90
  n89 -->|Depends on| n108
  n89 -->|Depends on| n154
  n89 -->|Depends on| n17
  n89 -->|Depends on| n5
  n89 -->|Depends on| n584
  n89 -->|Depends on| n156
  n89 -->|Depends on| n142
  n89 -->|Depends on| n166
  n89 -->|Depends on| n158
  n90 -->|Serves| n329
  n90 -->|Depends on| n167
  n90 -->|Depends on| n204
  n91 -->|Serves| n329
  n91 -->|Depends on| n237
  n91 -->|Depends on| n80
  n91 -->|Depends on| n138
  n91 -->|Depends on| n2
  n91 -->|Depends on| n120
  n91 -->|Depends on| n235
  n91 -->|Depends on| n17
  n91 -->|Depends on| n204
  n92 -->|Serves| n336
  n92 -->|Part of| n31
  n92 -->|Depends on| n89
  n92 -->|Depends on| n153
  n92 -->|Depends on| n7
  n92 -->|Depends on| n28
  n92 -->|Depends on| n204
  n93 -->|Serves| n571
  n93 -->|Part of| n31
  n93 -->|Depends on| n114
  n93 -->|Depends on| n89
  n93 -->|Depends on| n568
  n93 -->|Depends on| n7
  n93 -->|Depends on| n17
  n93 -->|Depends on| n28
  n93 -->|Depends on| n204
  n94 -->|Serves| n336
  n95 -->|Serves| n336
  n95 -->|Part of| n31
  n95 -->|Depends on| n89
  n95 -->|Depends on| n110
  n95 -->|Depends on| n158
  n95 -->|Depends on| n109
  n95 -->|Depends on| n5
  n95 -->|Depends on| n6
  n95 -->|Depends on| n17
  n95 -->|Depends on| n28
  n95 -->|Depends on| n204
  n96 -->|Serves| n336
  n96 -->|Part of| n31
  n96 -->|Depends on| n89
  n96 -->|Depends on| n110
  n96 -->|Depends on| n158
  n96 -->|Depends on| n154
  n96 -->|Depends on| n201
  n96 -->|Depends on| n200
  n96 -->|Depends on| n174
  n96 -->|Depends on| n173
  n96 -->|Depends on| n5
  n96 -->|Depends on| n7
  n96 -->|Depends on| n6
  n96 -->|Depends on| n17
  n96 -->|Depends on| n8
  n96 -->|Depends on| n145
  n96 -->|Depends on| n3
  n96 -->|Depends on| n28
  n96 -->|Depends on| n204
  n96 -->|Depends on| n203
  n96 -->|Depends on| n175
  n96 -->|Depends on| n99
  n96 -->|Depends on| n114
  n97 -->|Serves| n329
  n97 -->|Depends on| n89
  n97 -->|Depends on| n165
  n97 -->|Depends on| n28
  n98 -->|Serves| n329
  n98 -->|Part of| n31
  n98 -->|Depends on| n79
  n98 -->|Depends on| n19
  n99 -->|Serves| n571
  n99 -->|Part of| n31
  n99 -->|Depends on| n114
  n99 -->|Depends on| n89
  n99 -->|Depends on| n83
  n99 -->|Depends on| n138
  n99 -->|Depends on| n80
  n99 -->|Depends on| n568
  n99 -->|Depends on| n570
  n99 -->|Depends on| n571
  n99 -->|Depends on| n2
  n99 -->|Depends on| n120
  n99 -->|Depends on| n567
  n99 -->|Depends on| n19
  n99 -->|Depends on| n90
  n99 -->|Depends on| n5
  n99 -->|Depends on| n7
  n99 -->|Depends on| n17
  n99 -->|Depends on| n28
  n99 -->|Depends on| n144
  n99 -->|Depends on| n204
  n99 -->|Depends on| n91
  n100 -->|Serves| n336
  n100 -->|Depends on| n117
  n100 -->|Depends on| n112
  n100 -->|Depends on| n110
  n100 -->|Depends on| n158
  n100 -->|Depends on| n94
  n100 -->|Depends on| n5
  n100 -->|Depends on| n17
  n100 -->|Depends on| n204
  n101 -->|Serves| n329
  n101 -->|Part of| n31
  n101 -->|Depends on| n89
  n101 -->|Depends on| n140
  n101 -->|Depends on| n165
  n101 -->|Depends on| n151
  n101 -->|Depends on| n28
  n101 -->|Depends on| n204
  n102 -->|Serves| n336
  n102 -->|Part of| n31
  n102 -->|Depends on| n89
  n102 -->|Depends on| n5
  n102 -->|Depends on| n7
  n102 -->|Depends on| n17
  n102 -->|Depends on| n233
  n102 -->|Depends on| n19
  n102 -->|Depends on| n114
  n102 -->|Depends on| n28
  n102 -->|Depends on| n204
  n103 -->|Serves| n336
  n103 -->|Part of| n31
  n103 -->|Depends on| n89
  n103 -->|Depends on| n110
  n103 -->|Depends on| n158
  n103 -->|Depends on| n5
  n103 -->|Depends on| n7
  n103 -->|Depends on| n109
  n103 -->|Depends on| n18
  n103 -->|Depends on| n171
  n103 -->|Depends on| n17
  n103 -->|Depends on| n15
  n103 -->|Depends on| n226
  n103 -->|Depends on| n28
  n103 -->|Depends on| n204
  n103 -->|Depends on| n19
  n103 -->|Depends on| n114
  n120 -->|Serves| n329
  n120 -->|Depends on| n13
  n120 -->|Depends on| n118
  n121 -->|Serves| n329
  n121 -->|Depends on| n204
  n122 -->|Implements| n124
  n122 -->|Depends on| n3
  n122 -->|Depends on| n121
  n122 -->|Depends on| n204
  n125 -->|Chooses| n122
  n125 -->|Chooses| n126
  n125 -->|Chooses| n133
  n125 -->|Chooses| n128
  n125 -->|Chooses| n130
  n125 -->|Chooses| n131
  n125 -->|Chooses| n132
  n125 -->|Chooses| n129
  n125 -->|Chooses| n127
  n125 -->|In| n12
  n125 -->|In| n30
  n126 -->|Implements| n124
  n126 -->|Depends on| n6
  n126 -->|Depends on| n5
  n126 -->|Depends on| n7
  n126 -->|Depends on| n17
  n126 -->|Depends on| n123
  n126 -->|Depends on| n121
  n126 -->|Depends on| n204
  n127 -->|Implements| n124
  n127 -->|Depends on| n6
  n127 -->|Depends on| n5
  n127 -->|Depends on| n7
  n127 -->|Depends on| n15
  n127 -->|Depends on| n110
  n127 -->|Depends on| n17
  n127 -->|Depends on| n121
  n127 -->|Depends on| n204
  n128 -->|Implements| n124
  n128 -->|Depends on| n6
  n128 -->|Depends on| n7
  n128 -->|Depends on| n21
  n128 -->|Depends on| n17
  n128 -->|Depends on| n123
  n128 -->|Depends on| n121
  n128 -->|Depends on| n204
  n129 -->|Implements| n124
  n129 -->|Depends on| n16
  n129 -->|Depends on| n19
  n129 -->|Depends on| n121
  n129 -->|Depends on| n204
  n130 -->|Implements| n124
  n130 -->|Depends on| n6
  n130 -->|Depends on| n7
  n130 -->|Depends on| n10
  n130 -->|Depends on| n17
  n130 -->|Depends on| n123
  n130 -->|Depends on| n121
  n130 -->|Depends on| n204
  n131 -->|Implements| n124
  n131 -->|Depends on| n121
  n131 -->|Depends on| n204
  n132 -->|Implements| n124
  n132 -->|Depends on| n3
  n132 -->|Depends on| n123
  n132 -->|Depends on| n121
  n132 -->|Depends on| n204
  n133 -->|Implements| n124
  n133 -->|Depends on| n6
  n133 -->|Depends on| n7
  n133 -->|Depends on| n19
  n133 -->|Depends on| n17
  n133 -->|Depends on| n123
  n133 -->|Depends on| n121
  n133 -->|Depends on| n204
  n134 -->|In| n12
  n134 -->|In| n25
  n134 -->|In| n30
  n134 -->|In| n1
  n134 -->|Serves| n336
  n136 -->|Serves| n336
  n136 -->|Applied by| n134
  n136 -->|Applied by| n210
  n137 -->|Serves| n336
  n138 -->|Serves| n329
  n138 -->|Depends on| n114
  n138 -->|Depends on| n110
  n138 -->|Depends on| n17
  n138 -->|Depends on| n167
  n138 -->|Depends on| n18
  n138 -->|Depends on| n175
  n138 -->|Depends on| n205
  n138 -->|Depends on| n109
  n139 -->|Serves| n329
  n139 -->|Depends on| n105
  n139 -->|Depends on| n157
  n139 -->|Depends on| n160
  n139 -->|Depends on| n18
  n139 -->|Depends on| n110
  n139 -->|Depends on| n215
  n139 -->|Depends on| n161
  n140 -->|Serves| n329
  n140 -->|Depends on| n110
  n140 -->|Depends on| n334
  n140 -->|Depends on| n141
  n140 -->|Depends on| n160
  n140 -->|Depends on| n157
  n140 -->|Depends on| n13
  n140 -->|Depends on| n5
  n140 -->|Depends on| n17
  n140 -->|Depends on| n162
  n140 -->|Depends on| n158
  n140 -->|Depends on| n148
  n140 -->|Depends on| n167
  n140 -->|Depends on| n175
  n140 -->|Depends on| n18
  n140 -->|Depends on| n205
  n140 -->|Depends on| n146
  n140 -->|Depends on| n26
  n140 -->|Depends on| n144
  n140 -->|Depends on| n10
  n140 -->|Depends on| n109
  n140 -->|Depends on| n149
  n141 -->|Serves| n329
  n142 -->|Serves| n329
  n142 -->|Depends on| n114
  n142 -->|Depends on| n3
  n142 -->|Depends on| n19
  n142 -->|Depends on| n212
  n144 -->|Serves| n329
  n144 -->|Depends on| n110
  n144 -->|Depends on| n170
  n144 -->|Depends on| n158
  n144 -->|Depends on| n5
  n144 -->|Depends on| n17
  n144 -->|Depends on| n8
  n144 -->|Depends on| n145
  n146 -->|Serves| n329
  n147 -->|Serves| n329
  n148 -->|Serves| n329
  n148 -->|Depends on| n18
  n148 -->|Depends on| n205
  n148 -->|Depends on| n157
  n148 -->|Depends on| n160
  n148 -->|Depends on| n135
  n148 -->|Depends on| n147
  n148 -->|Depends on| n337
  n148 -->|Depends on| n110
  n148 -->|Depends on| n233
  n148 -->|Depends on| n137
  n148 -->|Depends on| n146
  n149 -->|Serves| n329
  n149 -->|Depends on| n334
  n149 -->|Depends on| n205
  n151 -->|Serves| n329
  n151 -->|Depends on| n9
  n151 -->|Depends on| n175
  n151 -->|Depends on| n111
  n151 -->|Depends on| n110
  n151 -->|Depends on| n331
  n151 -->|Depends on| n328
  n151 -->|Depends on| n147
  n151 -->|Depends on| n332
  n151 -->|Depends on| n333
  n151 -->|Depends on| n160
  n151 -->|Depends on| n5
  n151 -->|Depends on| n17
  n151 -->|Depends on| n158
  n151 -->|Depends on| n148
  n151 -->|Depends on| n18
  n151 -->|Depends on| n109
  n151 -->|Depends on| n211
  n151 -->|Depends on| n183
  n151 -->|Depends on| n177
  n151 -->|Depends on| n179
  n151 -->|Depends on| n187
  n151 -->|Depends on| n196
  n151 -->|Depends on| n193
  n151 -->|Depends on| n191
  n151 -->|Depends on| n181
  n152 -->|Serves| n195
  n152 -->|Applied by| n151
  n152 -->|Applied by| n165
  n153 -->|Serves| n336
  n153 -->|Depends on| n110
  n153 -->|Depends on| n160
  n153 -->|Depends on| n5
  n153 -->|Depends on| n17
  n153 -->|Depends on| n18
  n153 -->|Depends on| n212
  n154 -->|Serves| n336
  n154 -->|Depends on| n157
  n154 -->|Depends on| n18
  n154 -->|Depends on| n212
  n156 -->|Serves| n329
  n156 -->|Depends on| n110
  n156 -->|Depends on| n327
  n156 -->|Depends on| n155
  n156 -->|Depends on| n3
  n156 -->|Depends on| n154
  n156 -->|Depends on| n165
  n156 -->|Depends on| n210
  n157 -->|Serves| n329
  n157 -->|Depends on| n575
  n158 -->|Serves| n329
  n158 -->|Depends on| n110
  n158 -->|Depends on| n5
  n158 -->|Depends on| n17
  n158 -->|Depends on| n171
  n158 -->|Depends on| n18
  n158 -->|Depends on| n109
  n159 -->|Serves| n329
  n159 -->|Implements| n10
  n159 -->|Depends on| n5
  n159 -->|Depends on| n17
  n159 -->|Depends on| n8
  n159 -->|Depends on| n150
  n159 -->|Depends on| n24
  n160 -->|Serves| n329
  n160 -->|Depends on| n198
  n161 -->|Serves| n329
  n161 -->|Depends on| n204
  n162 -->|Serves| n329
  n162 -->|Depends on| n160
  n162 -->|Depends on| n164
  n162 -->|Depends on| n32
  n162 -->|Depends on| n9
  n162 -->|Depends on| n24
  n162 -->|Depends on| n8
  n162 -->|Depends on| n17
  n162 -->|Depends on| n157
  n162 -->|Depends on| n106
  n162 -->|Depends on| n205
  n162 -->|Depends on| n111
  n162 -->|Depends on| n18
  n163 -->|Serves| n336
  n163 -->|Applied by| n148
  n163 -->|Applied by| n165
  n165 -->|Serves| n329
  n165 -->|Depends on| n175
  n165 -->|Depends on| n105
  n165 -->|Depends on| n116
  n165 -->|Depends on| n110
  n165 -->|Depends on| n13
  n165 -->|Depends on| n5
  n165 -->|Depends on| n17
  n165 -->|Depends on| n18
  n165 -->|Depends on| n158
  n165 -->|Depends on| n212
  n165 -->|Depends on| n215
  n165 -->|Depends on| n185
  n165 -->|Depends on| n177
  n165 -->|Depends on| n193
  n165 -->|Depends on| n189
  n166 -->|Serves| n329
  n166 -->|Depends on| n5
  n166 -->|Depends on| n17
  n166 -->|Depends on| n110
  n166 -->|Depends on| n158
  n166 -->|Depends on| n143
  n167 -->|Serves| n329
  n167 -->|Depends on| n113
  n167 -->|Depends on| n110
  n167 -->|Depends on| n17
  n167 -->|Depends on| n18
  n167 -->|Depends on| n175
  n167 -->|Depends on| n205
  n168 -->|Refines| n329
  n169 -->|Accepts| n168
  n173 -->|Serves| n329
  n173 -->|Depends on| n174
  n175 -->|Serves| n329
  n175 -->|Depends on| n584
  n175 -->|Depends on| n576
  n175 -->|Depends on| n595
  n175 -->|Depends on| n591
  n175 -->|Depends on| n592
  n175 -->|Depends on| n593
  n175 -->|Depends on| n13
  n175 -->|Depends on| n5
  n175 -->|Depends on| n17
  n175 -->|Depends on| n207
  n176 -->|Serves| n329
  n176 -->|Applied by| n175
  n177 -->|Refines| n195
  n178 -->|Accepts| n177
  n179 -->|Refines| n195
  n180 -->|Accepts| n179
  n181 -->|Refines| n195
  n182 -->|Accepts| n181
  n183 -->|Refines| n195
  n184 -->|Accepts| n183
  n185 -->|Refines| n195
  n186 -->|Accepts| n185
  n187 -->|Refines| n195
  n188 -->|Accepts| n187
  n189 -->|Refines| n195
  n190 -->|Accepts| n189
  n191 -->|Refines| n193
  n191 -->|Depends on| n193
  n192 -->|Accepts| n191
  n193 -->|Refines| n195
  n194 -->|Accepts| n193
  n196 -->|Refines| n195
  n197 -->|Accepts| n196
  n198 -->|Refines| n338
  n199 -->|Accepts| n198
  n201 -->|Refines| n338
  n202 -->|Accepts| n201
  n203 -->|Written in| n210
  n203 -->|Depends on| n210
  n204 -->|Written in| n210
  n204 -->|Depends on| n210
  n205 -->|Written in| n210
  n205 -->|Depends on| n210
  n206 -->|Serves| n336
  n206 -->|Applied by| n205
  n206 -->|Applied by| n215
  n206 -->|Applied by| n204
  n206 -->|Applied by| n214
  n206 -->|Applied by| n203
  n207 -->|Written in| n210
  n208 -->|Written in| n210
  n209 -->|Written in| n210
  n211 -->|Written in| n210
  n212 -->|Written in| n210
  n213 -->|Written in| n210
  n214 -->|Written in| n210
  n214 -->|Depends on| n210
  n215 -->|Written in| n210
  n215 -->|Depends on| n210
  n216 -->|Written in| n210
  n217 -->|Serves| n336
  n219 -->|Serves| n336
  n221 -->|Serves| n336
  n224 -->|Serves| n336
  n226 -->|Serves| n336
  n228 -->|Serves| n336
  n229 -->|Serves| n336
  n233 -->|Serves| n336
  n236 -->|In| n12
  n236 -->|In| n30
  n236 -->|Serves| n330
  n238 -->|Serves| n329
  n238 -->|Applied by| n236
  n239 -->|Chooses| n252
  n239 -->|In| n12
  n239 -->|In| n30
  n239 -->|Serves| n330
  n240 -->|Chooses| n275
  n240 -->|In| n12
  n240 -->|In| n30
  n240 -->|Serves| n330
  n241 -->|Implements| n5
  n242 -->|Implements| n6
  n243 -->|Implements| n7
  n245 -->|Chooses| n286
  n245 -->|Chooses| n274
  n245 -->|In| n12
  n245 -->|In| n30
  n245 -->|Serves| n330
  n246 -->|Implements| n2
  n246 -->|Uses| n220
  n247 -->|Chooses| n246
  n247 -->|In| n12
  n247 -->|In| n30
  n247 -->|Serves| n330
  n248 -->|Implements| n19
  n248 -->|Implements| n21
  n248 -->|Implements| n20
  n248 -->|Depends on| n249
  n248 -->|Depends on| n17
  n248 -->|Depends on| n114
  n248 -->|Depends on| n213
  n250 -->|Chooses| n257
  n250 -->|Chooses| n268
  n250 -->|In| n30
  n250 -->|Serves| n330
  n251 -->|Chooses| n259
  n251 -->|Chooses| n282
  n251 -->|Chooses| n269
  n251 -->|Chooses| n248
  n251 -->|In| n30
  n251 -->|Serves| n330
  n252 -->|Implements| n0
  n252 -->|Depends on| n5
  n252 -->|Depends on| n7
  n254 -->|Depends on| n6
  n254 -->|Depends on| n7
  n254 -->|Depends on| n5
  n254 -->|Depends on| n17
  n255 -->|Depends on| n6
  n255 -->|Depends on| n7
  n255 -->|Depends on| n5
  n255 -->|Depends on| n17
  n255 -->|Depends on| n256
  n255 -->|Depends on| n110
  n257 -->|Implements| n5
  n257 -->|Implements| n7
  n257 -->|Implements| n6
  n257 -->|Implements| n33
  n257 -->|Depends on| n17
  n257 -->|Depends on| n258
  n257 -->|Depends on| n213
  n259 -->|Implements| n28
  n259 -->|Implements| n29
  n259 -->|Depends on| n253
  n259 -->|Depends on| n213
  n260 -->|Implements| n4
  n260 -->|Depends on| n28
  n260 -->|Depends on| n114
  n260 -->|Depends on| n108
  n260 -->|Depends on| n213
  n261 -->|Implements| n8
  n262 -->|Chooses| n241
  n262 -->|Chooses| n243
  n262 -->|Chooses| n242
  n262 -->|Chooses| n265
  n262 -->|Chooses| n266
  n262 -->|Chooses| n267
  n262 -->|Chooses| n283
  n262 -->|Chooses| n271
  n262 -->|Chooses| n270
  n262 -->|In| n12
  n262 -->|Serves| n330
  n263 -->|Implements| n17
  n264 -->|Chooses| n263
  n264 -->|Chooses| n261
  n264 -->|Chooses| n260
  n264 -->|Chooses| n276
  n264 -->|In| n12
  n264 -->|In| n30
  n264 -->|Serves| n330
  n265 -->|Implements| n19
  n265 -->|Depends on| n290
  n265 -->|Depends on| n115
  n266 -->|Implements| n21
  n266 -->|Depends on| n290
  n267 -->|Implements| n28
  n267 -->|Depends on| n213
  n268 -->|Implements| n15
  n268 -->|Depends on| n7
  n268 -->|Depends on| n17
  n268 -->|Depends on| n110
  n268 -->|Depends on| n226
  n269 -->|Implements| n16
  n270 -->|Implements| n15
  n271 -->|Implements| n16
  n272 -->|Depends on| n254
  n272 -->|Depends on| n255
  n273 -->|Chooses| n272
  n273 -->|In| n12
  n273 -->|In| n30
  n273 -->|Serves| n330
  n274 -->|Implements| n23
  n274 -->|Depends on| n244
  n274 -->|Depends on| n110
  n274 -->|Depends on| n170
  n275 -->|Implements| n32
  n275 -->|Uses| n232
  n275 -->|Uses| n225
  n276 -->|Implements| n9
  n277 -->|Chooses| n159
  n277 -->|In| n12
  n277 -->|In| n30
  n277 -->|Serves| n330
  n278 -->|Implements| n24
  n279 -->|Chooses| n278
  n279 -->|In| n30
  n279 -->|Serves| n330
  n280 -->|Chooses| n281
  n280 -->|In| n12
  n280 -->|Serves| n330
  n281 -->|Implements| n24
  n281 -->|Depends on| n110
  n281 -->|Depends on| n244
  n281 -->|Depends on| n144
  n281 -->|Depends on| n150
  n282 -->|Implements| n3
  n282 -->|Depends on| n284
  n282 -->|Depends on| n285
  n283 -->|Implements| n3
  n283 -->|Depends on| n115
  n286 -->|Implements| n18
  n286 -->|Depends on| n244
  n287 -->|Chooses| n291
  n287 -->|In| n12
  n287 -->|In| n30
  n287 -->|Serves| n330
  n288 -->|Implements| n13
  n288 -->|Uses| n230
  n288 -->|Depends on| n18
  n288 -->|Depends on| n109
  n289 -->|Chooses| n288
  n289 -->|In| n12
  n289 -->|In| n30
  n289 -->|Serves| n330
  n291 -->|Implements| n27
  n291 -->|Uses| n234
  n291 -->|Uses| n231
  n291 -->|Uses| n223
  n291 -->|Uses| n218
  n291 -->|Depends on| n213
  n292 -->|Serves| n329
  n292 -->|Applied by| n140
  n292 -->|Applied by| n88
  n293 -->|Serves| n336
  n293 -->|Applied by| n239
  n294 -->|Serves| n336
  n294 -->|Applied by| n140
  n294 -->|Applied by| n151
  n295 -->|Serves| n338
  n295 -->|Applied by| n518
  n295 -->|Applied by| n519
  n296 -->|Serves| n336
  n296 -->|Applied by| n146
  n296 -->|Applied by| n148
  n297 -->|Serves| n329
  n297 -->|Applied by| n83
  n297 -->|Applied by| n119
  n298 -->|Serves| n329
  n298 -->|Applied by| n31
  n298 -->|Applied by| n22
  n298 -->|Applied by| n14
  n298 -->|Applied by| n11
  n299 -->|Serves| n338
  n299 -->|Applied by| n519
  n299 -->|Applied by| n583
  n300 -->|Serves| n336
  n300 -->|Applied by| n140
  n300 -->|Applied by| n584
  n301 -->|Serves| n329
  n301 -->|Applied by| n569
  n302 -->|Serves| n329
  n302 -->|Applied by| n76
  n302 -->|Applied by| n168
  n302 -->|Applied by| n499
  n302 -->|Applied by| n496
  n303 -->|Serves| n329
  n303 -->|Applied by| n162
  n303 -->|Applied by| n32
  n303 -->|Applied by| n106
  n304 -->|Serves| n329
  n304 -->|Applied by| n140
  n304 -->|Applied by| n139
  n305 -->|Serves| n336
  n305 -->|Applied by| n153
  n305 -->|Applied by| n92
  n306 -->|Serves| n336
  n306 -->|Applied by| n140
  n306 -->|Applied by| n139
  n306 -->|Applied by| n156
  n306 -->|Applied by| n162
  n306 -->|Applied by| n151
  n307 -->|Serves| n338
  n307 -->|Applied by| n158
  n307 -->|Applied by| n140
  n307 -->|Applied by| n139
  n307 -->|Applied by| n160
  n307 -->|Applied by| n198
  n307 -->|Applied by| n76
  n308 -->|Serves| n338
  n308 -->|Applied by| n158
  n308 -->|Applied by| n151
  n308 -->|Applied by| n103
  n308 -->|Applied by| n96
  n308 -->|Applied by| n201
  n308 -->|Applied by| n200
  n309 -->|Serves| n329
  n309 -->|Applied by| n125
  n309 -->|Applied by| n565
  n310 -->|Serves| n336
  n310 -->|Applied by| n576
  n310 -->|Applied by| n175
  n310 -->|Applied by| n140
  n310 -->|Applied by| n11
  n310 -->|Applied by| n14
  n311 -->|Serves| n329
  n311 -->|Applied by| n151
  n311 -->|Applied by| n140
  n311 -->|Applied by| n158
  n312 -->|Serves| n336
  n312 -->|Applied by| n140
  n312 -->|Applied by| n584
  n313 -->|Serves| n336
  n313 -->|Applied by| n154
  n313 -->|Applied by| n138
  n314 -->|Serves| n329
  n314 -->|Applied by| n139
  n314 -->|Applied by| n148
  n314 -->|Applied by| n165
  n314 -->|Applied by| n22
  n315 -->|Serves| n338
  n315 -->|Applied by| n158
  n315 -->|Applied by| n103
  n315 -->|Applied by| n272
  n315 -->|Applied by| n273
  n315 -->|Applied by| n76
  n315 -->|Applied by| n151
  n315 -->|Applied by| n88
  n316 -->|Serves| n329
  n316 -->|Applied by| n250
  n316 -->|Applied by| n557
  n316 -->|Applied by| n545
  n316 -->|Applied by| n505
  n317 -->|Serves| n329
  n317 -->|Applied by| n18
  n317 -->|Applied by| n111
  n317 -->|Applied by| n107
  n317 -->|Applied by| n151
  n318 -->|Serves| n329
  n318 -->|Applied by| n277
  n318 -->|Applied by| n280
  n318 -->|Applied by| n279
  n319 -->|Serves| n338
  n319 -->|Applied by| n558
  n319 -->|Applied by| n555
  n319 -->|Applied by| n514
  n319 -->|Applied by| n513
  n320 -->|Serves| n329
  n320 -->|Applied by| n99
  n320 -->|Applied by| n93
  n320 -->|Applied by| n568
  n320 -->|Applied by| n573
  n320 -->|Applied by| n571
  n320 -->|Applied by| n537
  n320 -->|Applied by| n516
  n321 -->|Serves| n330
  n321 -->|Applied by| n264
  n321 -->|Applied by| n262
  n321 -->|Applied by| n251
  n321 -->|Applied by| n247
  n321 -->|Applied by| n287
  n321 -->|Applied by| n289
  n321 -->|Applied by| n240
  n321 -->|Applied by| n245
  n321 -->|Applied by| n480
  n321 -->|Applied by| n481
  n321 -->|Applied by| n487
  n321 -->|Applied by| n486
  n321 -->|Applied by| n484
  n321 -->|Applied by| n483
  n322 -->|Serves| n329
  n322 -->|Applied by| n76
  n322 -->|Applied by| n168
  n322 -->|Applied by| n491
  n322 -->|Applied by| n499
  n322 -->|Applied by| n502
  n323 -->|Serves| n329
  n323 -->|Applied by| n140
  n323 -->|Applied by| n167
  n324 -->|Serves| n329
  n324 -->|Applied by| n151
  n324 -->|Applied by| n502
  n325 -->|Serves| n329
  n325 -->|Applied by| n151
  n325 -->|Applied by| n165
  n325 -->|Applied by| n158
  n326 -->|Serves| n336
  n326 -->|Applied by| n584
  n326 -->|Applied by| n576
  n326 -->|Applied by| n205
  n326 -->|Applied by| n207
  n326 -->|Applied by| n211
  n326 -->|Applied by| n215
  n326 -->|Applied by| n212
  n326 -->|Applied by| n204
  n326 -->|Applied by| n203
  n326 -->|Applied by| n213
  n326 -->|Applied by| n214
  n334 -->|Refines| n329
  n335 -->|Accepts| n334
  n339 -->|Releases| n31
  n340 -->|Releases| n31
  n340 -->|Assembled by| n468
  n341 -->|Releases| n31
  n341 -->|Assembled by| n478
  n342 -->|Releases| n31
  n342 -->|Assembled by| n341
  n343 -->|Releases| n31
  n343 -->|Assembled by| n342
  n344 -->|Releases| n31
  n344 -->|Assembled by| n343
  n345 -->|Releases| n31
  n345 -->|Assembled by| n344
  n346 -->|Releases| n31
  n346 -->|Assembled by| n345
  n347 -->|Releases| n31
  n347 -->|Assembled by| n346
  n348 -->|Releases| n31
  n348 -->|Assembled by| n347
  n349 -->|Releases| n31
  n349 -->|Assembled by| n348
  n350 -->|Releases| n31
  n350 -->|Assembled by| n349
  n351 -->|Releases| n31
  n351 -->|Assembled by| n340
  n352 -->|Releases| n31
  n352 -->|Assembled by| n350
  n353 -->|Releases| n31
  n353 -->|Assembled by| n352
  n354 -->|Releases| n31
  n354 -->|Assembled by| n353
  n355 -->|Releases| n31
  n355 -->|Assembled by| n354
  n356 -->|Releases| n31
  n356 -->|Assembled by| n355
  n357 -->|Releases| n31
  n357 -->|Assembled by| n356
  n358 -->|Releases| n31
  n358 -->|Assembled by| n357
  n359 -->|Releases| n31
  n359 -->|Assembled by| n358
  n360 -->|Releases| n31
  n360 -->|Assembled by| n359
  n361 -->|Releases| n31
  n361 -->|Assembled by| n360
  n362 -->|Releases| n31
  n362 -->|Assembled by| n351
  n363 -->|Releases| n31
  n363 -->|Assembled by| n361
  n364 -->|Releases| n31
  n364 -->|Assembled by| n363
  n365 -->|Releases| n31
  n365 -->|Assembled by| n364
  n366 -->|Releases| n31
  n366 -->|Assembled by| n365
  n367 -->|Releases| n31
  n367 -->|Assembled by| n366
  n368 -->|Releases| n31
  n368 -->|Assembled by| n367
  n369 -->|Releases| n31
  n369 -->|Assembled by| n368
  n370 -->|Releases| n31
  n370 -->|Assembled by| n369
  n371 -->|Releases| n31
  n371 -->|Assembled by| n370
  n372 -->|Releases| n31
  n372 -->|Assembled by| n371
  n373 -->|Releases| n31
  n373 -->|Assembled by| n362
  n374 -->|Releases| n31
  n374 -->|Assembled by| n372
  n375 -->|Releases| n31
  n375 -->|Assembled by| n374
  n376 -->|Releases| n31
  n376 -->|Assembled by| n375
  n377 -->|Releases| n31
  n377 -->|Assembled by| n376
  n378 -->|Releases| n31
  n378 -->|Assembled by| n377
  n379 -->|Releases| n31
  n379 -->|Assembled by| n378
  n380 -->|Releases| n31
  n380 -->|Assembled by| n379
  n381 -->|Releases| n31
  n381 -->|Assembled by| n380
  n382 -->|Releases| n31
  n382 -->|Assembled by| n381
  n383 -->|Releases| n31
  n383 -->|Assembled by| n382
  n384 -->|Releases| n31
  n384 -->|Assembled by| n373
  n385 -->|Releases| n31
  n385 -->|Assembled by| n383
  n386 -->|Releases| n31
  n386 -->|Assembled by| n384
  n387 -->|Releases| n31
  n387 -->|Assembled by| n386
  n388 -->|Releases| n31
  n388 -->|Assembled by| n387
  n389 -->|Releases| n31
  n389 -->|Assembled by| n388
  n390 -->|Releases| n31
  n390 -->|Assembled by| n389
  n391 -->|Releases| n31
  n391 -->|Assembled by| n339
  n392 -->|Releases| n31
  n392 -->|Assembled by| n390
  n393 -->|Releases| n31
  n393 -->|Assembled by| n392
  n394 -->|Releases| n31
  n394 -->|Assembled by| n393
  n395 -->|Releases| n31
  n395 -->|Assembled by| n394
  n396 -->|Releases| n31
  n396 -->|Assembled by| n395
  n397 -->|Releases| n31
  n397 -->|Assembled by| n396
  n398 -->|Releases| n31
  n398 -->|Assembled by| n397
  n399 -->|Releases| n31
  n399 -->|Assembled by| n398
  n400 -->|Releases| n31
  n400 -->|Assembled by| n399
  n401 -->|Releases| n31
  n401 -->|Assembled by| n400
  n402 -->|Releases| n31
  n402 -->|Assembled by| n391
  n403 -->|Releases| n31
  n403 -->|Assembled by| n401
  n404 -->|Releases| n31
  n404 -->|Assembled by| n403
  n405 -->|Releases| n31
  n405 -->|Assembled by| n404
  n406 -->|Releases| n31
  n406 -->|Assembled by| n405
  n407 -->|Releases| n31
  n407 -->|Assembled by| n406
  n408 -->|Releases| n31
  n408 -->|Assembled by| n407
  n409 -->|Releases| n31
  n409 -->|Assembled by| n408
  n410 -->|Releases| n31
  n410 -->|Assembled by| n409
  n411 -->|Releases| n31
  n411 -->|Assembled by| n410
  n412 -->|Releases| n31
  n412 -->|Assembled by| n411
  n413 -->|Releases| n31
  n413 -->|Assembled by| n402
  n414 -->|Releases| n31
  n414 -->|Assembled by| n412
  n415 -->|Releases| n31
  n415 -->|Assembled by| n414
  n416 -->|Releases| n31
  n416 -->|Assembled by| n415
  n417 -->|Releases| n31
  n417 -->|Assembled by| n416
  n418 -->|Releases| n31
  n418 -->|Assembled by| n417
  n419 -->|Releases| n31
  n419 -->|Assembled by| n418
  n420 -->|Releases| n31
  n420 -->|Assembled by| n419
  n421 -->|Releases| n31
  n421 -->|Assembled by| n420
  n422 -->|Releases| n31
  n422 -->|Assembled by| n421
  n423 -->|Releases| n31
  n423 -->|Assembled by| n422
  n424 -->|Releases| n31
  n424 -->|Assembled by| n413
  n425 -->|Releases| n31
  n425 -->|Assembled by| n423
  n426 -->|Releases| n31
  n426 -->|Assembled by| n425
  n427 -->|Releases| n31
  n427 -->|Assembled by| n426
  n428 -->|Releases| n31
  n428 -->|Assembled by| n427
  n429 -->|Releases| n31
  n429 -->|Assembled by| n428
  n430 -->|Releases| n31
  n430 -->|Assembled by| n429
  n431 -->|Releases| n31
  n431 -->|Assembled by| n430
  n432 -->|Releases| n31
  n432 -->|Assembled by| n431
  n433 -->|Releases| n31
  n433 -->|Assembled by| n432
  n434 -->|Releases| n31
  n434 -->|Assembled by| n433
  n435 -->|Releases| n31
  n435 -->|Assembled by| n424
  n436 -->|Releases| n31
  n436 -->|Assembled by| n434
  n437 -->|Releases| n31
  n437 -->|Assembled by| n436
  n438 -->|Releases| n31
  n438 -->|Assembled by| n437
  n439 -->|Releases| n31
  n439 -->|Assembled by| n438
  n440 -->|Releases| n31
  n440 -->|Assembled by| n439
  n441 -->|Releases| n31
  n441 -->|Assembled by| n440
  n442 -->|Releases| n31
  n442 -->|Assembled by| n441
  n443 -->|Releases| n31
  n443 -->|Assembled by| n442
  n444 -->|Releases| n31
  n444 -->|Assembled by| n443
  n445 -->|Releases| n31
  n445 -->|Assembled by| n444
  n446 -->|Releases| n31
  n446 -->|Assembled by| n435
  n447 -->|Releases| n31
  n447 -->|Assembled by| n445
  n448 -->|Releases| n31
  n448 -->|Assembled by| n447
  n449 -->|Releases| n31
  n449 -->|Assembled by| n448
  n450 -->|Releases| n31
  n450 -->|Assembled by| n449
  n451 -->|Releases| n31
  n451 -->|Assembled by| n450
  n452 -->|Releases| n31
  n452 -->|Assembled by| n451
  n453 -->|Releases| n31
  n453 -->|Assembled by| n452
  n454 -->|Releases| n31
  n454 -->|Assembled by| n453
  n455 -->|Releases| n31
  n455 -->|Assembled by| n454
  n456 -->|Releases| n31
  n456 -->|Assembled by| n455
  n457 -->|Releases| n31
  n457 -->|Assembled by| n446
  n458 -->|Releases| n31
  n458 -->|Assembled by| n456
  n459 -->|Releases| n31
  n459 -->|Assembled by| n458
  n460 -->|Releases| n31
  n460 -->|Assembled by| n459
  n461 -->|Releases| n31
  n461 -->|Assembled by| n460
  n462 -->|Releases| n31
  n462 -->|Assembled by| n461
  n463 -->|Releases| n31
  n463 -->|Assembled by| n462
  n464 -->|Releases| n31
  n464 -->|Assembled by| n463
  n465 -->|Releases| n31
  n465 -->|Assembled by| n464
  n466 -->|Releases| n31
  n466 -->|Assembled by| n465
  n467 -->|Releases| n31
  n467 -->|Assembled by| n466
  n468 -->|Releases| n31
  n468 -->|Assembled by| n457
  n469 -->|Releases| n31
  n469 -->|Assembled by| n467
  n470 -->|Releases| n31
  n470 -->|Assembled by| n469
  n471 -->|Releases| n31
  n471 -->|Assembled by| n470
  n472 -->|Releases| n31
  n472 -->|Assembled by| n471
  n473 -->|Releases| n31
  n473 -->|Assembled by| n472
  n474 -->|Releases| n31
  n474 -->|Assembled by| n473
  n475 -->|Releases| n31
  n475 -->|Assembled by| n474
  n476 -->|Releases| n31
  n476 -->|Assembled by| n475
  n477 -->|Releases| n31
  n477 -->|Assembled by| n476
  n478 -->|Releases| n31
  n478 -->|Assembled by| n477
  n479 -->|In| n30
  n479 -->|Serves| n330
  n480 -->|In| n12
  n480 -->|In| n30
  n480 -->|Serves| n330
  n481 -->|In| n12
  n481 -->|In| n30
  n481 -->|Serves| n330
  n482 -->|Serves| n329
  n482 -->|Applied by| n22
  n483 -->|In| n12
  n483 -->|In| n30
  n483 -->|Serves| n330
  n484 -->|In| n12
  n484 -->|In| n30
  n484 -->|Serves| n330
  n485 -->|Serves| n330
  n485 -->|Applied by| n480
  n485 -->|Applied by| n481
  n485 -->|Applied by| n487
  n485 -->|Applied by| n486
  n485 -->|Applied by| n484
  n485 -->|Applied by| n483
  n485 -->|Applied by| n479
  n486 -->|In| n12
  n486 -->|In| n30
  n486 -->|Serves| n330
  n487 -->|In| n12
  n487 -->|In| n30
  n487 -->|Serves| n330
  n488 -->|Verifies| n498
  n488 -->|Verifies| n506
  n488 -->|In| n30
  n488 -->|Depends on| n504
  n488 -->|Depends on| n497
  n488 -->|Depends on| n214
  n489 -->|Verifies| n140
  n489 -->|Verifies| n167
  n489 -->|Verifies| n138
  n489 -->|Verifies| n595
  n489 -->|In| n30
  n489 -->|Depends on| n140
  n489 -->|Depends on| n19
  n489 -->|Depends on| n138
  n489 -->|Depends on| n107
  n489 -->|Depends on| n490
  n489 -->|Depends on| n214
  n491 -->|Verifies| n140
  n491 -->|Verifies| n158
  n491 -->|Verifies| n162
  n491 -->|Verifies| n167
  n491 -->|Verifies| n148
  n491 -->|Verifies| n275
  n491 -->|Verifies| n288
  n491 -->|Verifies| n286
  n491 -->|Verifies| n257
  n491 -->|Verifies| n263
  n491 -->|Verifies| n248
  n491 -->|Verifies| n276
  n491 -->|In| n30
  n491 -->|Depends on| n140
  n491 -->|Depends on| n19
  n491 -->|Depends on| n3
  n491 -->|Depends on| n495
  n491 -->|Depends on| n214
  n492 -->|Verifies| n137
  n492 -->|Verifies| n233
  n492 -->|In| n30
  n492 -->|Depends on| n137
  n492 -->|Depends on| n233
  n492 -->|Depends on| n493
  n492 -->|Depends on| n214
  n494 -->|Verifies| n141
  n494 -->|Verifies| n147
  n494 -->|Verifies| n146
  n494 -->|Verifies| n160
  n494 -->|Verifies| n157
  n494 -->|In| n30
  n494 -->|Depends on| n141
  n494 -->|Depends on| n147
  n494 -->|Depends on| n146
  n494 -->|Depends on| n160
  n494 -->|Depends on| n157
  n494 -->|Depends on| n503
  n494 -->|Depends on| n214
  n498 -->|Implements| n504
  n498 -->|Depends on| n497
  n499 -->|Verifies| n89
  n499 -->|Verifies| n139
  n499 -->|Verifies| n165
  n499 -->|Verifies| n154
  n499 -->|Verifies| n153
  n499 -->|Verifies| n282
  n499 -->|In| n30
  n499 -->|Depends on| n89
  n499 -->|Depends on| n496
  n499 -->|Depends on| n110
  n499 -->|Depends on| n5
  n499 -->|Depends on| n17
  n499 -->|Depends on| n19
  n499 -->|Depends on| n114
  n499 -->|Depends on| n214
  n501 -->|Verifies| n149
  n501 -->|In| n30
  n501 -->|Depends on| n149
  n501 -->|Depends on| n500
  n501 -->|Depends on| n214
  n502 -->|Verifies| n151
  n502 -->|In| n30
  n502 -->|Depends on| n151
  n502 -->|Depends on| n140
  n502 -->|Depends on| n19
  n502 -->|Depends on| n3
  n502 -->|Depends on| n214
  n505 -->|Chooses| n506
  n505 -->|Chooses| n498
  n505 -->|In| n30
  n506 -->|Implements| n504
  n506 -->|Depends on| n497
  n507 -->|Serves| n329
  n507 -->|Part of| n564
  n507 -->|Depends on| n19
  n507 -->|Depends on| n110
  n507 -->|Depends on| n114
  n507 -->|Depends on| n530
  n507 -->|Depends on| n521
  n507 -->|Depends on| n594
  n507 -->|Depends on| n559
  n508 -->|Verifies| n507
  n508 -->|In| n30
  n508 -->|Depends on| n507
  n508 -->|Depends on| n20
  n508 -->|Depends on| n114
  n508 -->|Depends on| n530
  n508 -->|Depends on| n509
  n508 -->|Depends on| n594
  n508 -->|Depends on| n214
  n510 -->|Serves| n329
  n510 -->|Part of| n564
  n510 -->|Depends on| n563
  n510 -->|Depends on| n534
  n510 -->|Depends on| n559
  n511 -->|Serves| n329
  n512 -->|Serves| n329
  n513 -->|In| n25
  n514 -->|In| n12
  n515 -->|Serves| n329
  n516 -->|Checks| n521
  n516 -->|Run by| n101
  n516 -->|Signed by| n535
  n517 -->|Checks| n521
  n517 -->|Run by| n84
  n517 -->|Signed by| n535
  n517 -->|Verifies| n241
  n517 -->|Verifies| n243
  n517 -->|Verifies| n242
  n517 -->|Verifies| n265
  n517 -->|Verifies| n266
  n517 -->|Verifies| n267
  n517 -->|Verifies| n283
  n517 -->|Verifies| n271
  n517 -->|Verifies| n270
  n517 -->|Verifies| n281
  n518 -->|Chooses| n544
  n518 -->|Chooses| n543
  n518 -->|In| n12
  n518 -->|In| n25
  n518 -->|Serves| n329
  n519 -->|In| n12
  n519 -->|Serves| n329
  n520 -->|Serves| n329
  n521 -->|Produced by| n31
  n522 -->|Serves| n329
  n523 -->|Serves| n329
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
  n529 -->|Serves| n329
  n531 -->|Ships| n562
  n531 -->|Requires| n533
  n531 -->|Requires| n547
  n531 -->|Programs assembled for| n12
  n531 -->|Follows the policy| n536
  n532 -->|Serves| n329
  n533 -->|Signed by| n535
  n533 -->|Verifies| n542
  n536 -->|Its obligations| n523
  n536 -->|Its obligations| n512
  n537 -->|Ships| n521
  n537 -->|Ships| n546
  n537 -->|Ships| n525
  n537 -->|Deployed by| n76
  n537 -->|Programs assembled for| n12
  n537 -->|Follows the policy| n524
  n538 -->|Verifies| n539
  n538 -->|Verifies| n529
  n538 -->|In| n30
  n538 -->|Depends on| n539
  n538 -->|Depends on| n525
  n538 -->|Depends on| n529
  n538 -->|Depends on| n559
  n538 -->|Depends on| n528
  n538 -->|Depends on| n214
  n539 -->|Serves| n329
  n539 -->|Part of| n564
  n539 -->|Depends on| n525
  n539 -->|Depends on| n210
  n539 -->|Depends on| n529
  n539 -->|Depends on| n526
  n539 -->|Depends on| n559
  n540 -->|Verifies| n544
  n540 -->|Verifies| n543
  n540 -->|In| n30
  n540 -->|Depends on| n563
  n540 -->|Depends on| n534
  n540 -->|Depends on| n551
  n540 -->|Depends on| n110
  n540 -->|Depends on| n114
  n540 -->|Depends on| n284
  n540 -->|Depends on| n548
  n540 -->|Depends on| n214
  n542 -->|Depends on| n541
  n543 -->|Serves| n329
  n543 -->|Depends on| n110
  n543 -->|Depends on| n112
  n543 -->|Depends on| n114
  n543 -->|Depends on| n115
  n543 -->|Depends on| n284
  n543 -->|Depends on| n551
  n544 -->|Serves| n329
  n544 -->|Depends on| n563
  n544 -->|Depends on| n534
  n544 -->|Depends on| n548
  n544 -->|Depends on| n110
  n544 -->|Depends on| n551
  n545 -->|Chooses| n544
  n545 -->|Chooses| n543
  n545 -->|In| n30
  n546 -->|Assembled for| n1
  n547 -->|Signed by| n535
  n549 -->|Runs elsewhere| n531
  n549 -->|Its writer's settings| n548
  n550 -->|Serves| n329
  n550 -->|Part of| n564
  n550 -->|Depends on| n563
  n550 -->|Depends on| n534
  n550 -->|Depends on| n559
  n552 -->|Run by| n550
  n552 -->|Signed by| n535
  n554 -->|Requires| n552
  n554 -->|Deployed by| n510
  n554 -->|Programs assembled for| n12
  n554 -->|Follows the policy| n560
  n555 -->|In| n12
  n555 -->|In| n25
  n556 -->|Ships| n549
  n557 -->|In| n30
  n558 -->|In| n12
  n558 -->|In| n25
  n559 -->|Written in| n210
  n560 -->|Its obligations| n523
  n560 -->|Its obligations| n512
  n560 -->|Its obligations| n520
  n561 -->|Verifies| n550
  n561 -->|Verifies| n510
  n561 -->|In| n30
  n561 -->|Depends on| n550
  n561 -->|Depends on| n510
  n561 -->|Depends on| n563
  n561 -->|Depends on| n534
  n561 -->|Depends on| n553
  n561 -->|Depends on| n559
  n561 -->|Depends on| n214
  n564 -->|Deployed in| n12
  n565 -->|Chooses| n542
  n565 -->|In| n12
  n565 -->|In| n25
  n566 -->|Implements| n26
  n566 -->|Depends on| n8
  n568 -->|Serves| n329
  n568 -->|Depends on| n110
  n568 -->|Depends on| n573
  n568 -->|Depends on| n5
  n568 -->|Depends on| n17
  n568 -->|Depends on| n8
  n568 -->|Depends on| n146
  n568 -->|Depends on| n26
  n569 -->|Chooses| n566
  n569 -->|In| n12
  n569 -->|In| n30
  n569 -->|Serves| n329
  n570 -->|Serves| n329
  n570 -->|Depends on| n114
  n570 -->|Depends on| n158
  n570 -->|Depends on| n110
  n570 -->|Depends on| n171
  n570 -->|Depends on| n5
  n570 -->|Depends on| n17
  n571 -->|Refines| n329
  n572 -->|Accepts| n571
  n576 -->|Serves| n329
  n576 -->|Depends on| n111
  n576 -->|Depends on| n207
  n580 -->|Written in| n210
  n581 -->|Serves| n329
  n581 -->|Applied by| n584
  n581 -->|Applied by| n27
  n582 -->|Serves| n329
  n582 -->|Applied by| n584
  n582 -->|Applied by| n576
  n582 -->|Applied by| n27
  n583 -->|In| n12
  n583 -->|In| n30
  n583 -->|Serves| n329
  n584 -->|Serves| n329
  n584 -->|Serves| n336
  n584 -->|Depends on| n27
  n584 -->|Depends on| n577
  n584 -->|Depends on| n580
  n584 -->|Depends on| n578
  n584 -->|Depends on| n579
  n584 -->|Depends on| n574
  n584 -->|Depends on| n5
  n584 -->|Depends on| n9
  n584 -->|Depends on| n24
  n584 -->|Depends on| n110
  n584 -->|Depends on| n17
  n584 -->|Depends on| n8
  n585 -->|Defined by| n588
  n585 -->|Read in| n591
  n585 -->|Depends on| n588
  n586 -->|Defined by| n588
  n586 -->|Read in| n591
  n586 -->|Depends on| n588
  n587 -->|Defined by| n588
  n587 -->|Read in| n591
  n587 -->|Depends on| n588
  n587 -->|Depends on| n591
  n589 -->|Defined by| n588
  n589 -->|Read in| n591
  n589 -->|Depends on| n588
  n589 -->|Depends on| n587
  n590 -->|Defined by| n588
  n590 -->|Read in| n591
  n590 -->|Depends on| n588
  n590 -->|Depends on| n592
  n590 -->|Depends on| n587
  n591 -->|Defined by| n588
  n591 -->|Read by| n584
  n591 -->|Uses| n222
  n593 -->|Serves| n329
  n593 -->|Depends on| n588
  n593 -->|Depends on| n592
  n593 -->|Depends on| n110
  n593 -->|Depends on| n586
  n593 -->|Depends on| n587
  n593 -->|Depends on| n589
  n593 -->|Depends on| n585
  n593 -->|Depends on| n590
  n593 -->|Depends on| n17
  n593 -->|Depends on| n18
  n593 -->|Depends on| n207
  n595 -->|Serves| n329
  n595 -->|Depends on| n107
  n595 -->|Depends on| n594
  n595 -->|Depends on| n113
  n595 -->|Depends on| n115
  n595 -->|Depends on| n17
  n595 -->|Depends on| n18
  n595 -->|Depends on| n207
  n22 -.->|Depends on| n18
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
