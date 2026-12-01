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
    n85["Rewriting an example<br/><small>Function</small>"]:::held
    n86["Examples<br/><small>Entry point</small>"]:::held
    n87["Help<br/><small>Entry point</small>"]:::held
    n88["Start a project<br/><small>Entry point</small>"]:::held
    n89["Preparation<br/><small>Function</small>"]:::held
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
    n139["Compilation API<br/><small>Function</small>"]:::held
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
    n152["The laws are requirements<br/><small>Architecture decision</small>"]:::held
    n153["Lock<br/><small>Function</small>"]:::held
    n154["Machine outputs<br/><small>Function</small>"]:::held
    n155["The days of history a page offers<br/><small>Decision</small>"]:::neutral
    n156["Payload<br/><small>Function</small>"]:::held
    n157["Positions<br/><small>Function</small>"]:::held
    n158["Project<br/><small>Function</small>"]:::held
    n159["The runs of a project<br/><small>Function</small>"]:::held
    n160["References<br/><small>Function</small>"]:::held
    n161["A shipment's pipeline<br/><small>Function</small>"]:::held
    n162["Static reading<br/><small>Function</small>"]:::held
    n163["The language receives the graph's values<br/><small>Architecture decision</small>"]:::held
    n164["Options of the static reading<br/><small>Decision</small>"]:::neutral
    n165["Views<br/><small>Function</small>"]:::held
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
    n177["Answers without crashing<br/><small>Requirement</small>"]:::held
    n178["Criteria of the answers without crashing<br/><small>Acceptance criteria</small>"]:::held
    n179["A blocking hole has an owner<br/><small>Requirement</small>"]:::held
    n180["Criteria of the owner of a blocking hole<br/><small>Acceptance criteria</small>"]:::held
    n181["The resolution returns only what it is given<br/><small>Requirement</small>"]:::held
    n182["Criteria of the closed resolution<br/><small>Acceptance criteria</small>"]:::held
    n183["Complete declaration<br/><small>Requirement</small>"]:::held
    n184["Criteria of the complete declaration<br/><small>Acceptance criteria</small>"]:::held
    n185["Complete declaration of a view<br/><small>Requirement</small>"]:::held
    n186["Criteria of the declaration of a view<br/><small>Acceptance criteria</small>"]:::held
    n187["A hole says what is wrong by its code<br/><small>Requirement</small>"]:::held
    n188["Criteria of the code of a hole<br/><small>Acceptance criteria</small>"]:::held
    n189["Produces only the intermediate format<br/><small>Requirement</small>"]:::held
    n190["Criteria of the intermediate format<br/><small>Acceptance criteria</small>"]:::held
    n191["The resolution does not depend on the order<br/><small>Requirement</small>"]:::held
    n192["Criteria of the resolution in any order<br/><small>Acceptance criteria</small>"]:::held
    n193["Same input, same answer<br/><small>Requirement</small>"]:::held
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
    n224["The judgment<br/><small>Package</small>"]:::neutral
    n225["The questions of the machine<br/><small>Package</small>"]:::neutral
    n226["Types of Node.js<br/><small>Package</small>"]:::held
    n227["npm's lockfile<br/><small>Standard</small>"]:::neutral
    n228["Audit of the packages<br/><small>Decision</small>"]:::neutral
    n229["The people of the repository<br/><small>Package</small>"]:::neutral
    n230["The standard library<br/><small>Package</small>"]:::neutral
    n231["tsx<br/><small>Package</small>"]:::held
    n232["Grammar of TypeScript<br/><small>Package</small>"]:::held
    n233["TypeScript<br/><small>Package</small>"]:::held
    n234["Order of versions<br/><small>Function</small>"]:::held
    n235["web-tree-sitter<br/><small>Package</small>"]:::held
  end
  subgraph page["Trame · The page"]
    n236["Bundle of the page<br/><small>Decision</small>"]:::neutral
    n237["How the engine makes a page<br/><small>Technical choice</small>"]:::held
    n238["The page's program<br/><small>Decision</small>"]:::neutral
    n239["The page is the library's<br/><small>Architecture decision</small>"]:::held
  end
  subgraph platform["Trame · Platform"]
    n240["Amendments go in the sources<br/><small>Technical choice</small>"]:::held
    n241["The TypeScript compiler reads the declarations<br/><small>Technical choice</small>"]:::held
    n242["System files, for reading<br/><small>Implementation</small>"]:::unknown
    n243["Trees on disk<br/><small>Implementation</small>"]:::unknown
    n244["System files, for writing<br/><small>Implementation</small>"]:::unknown
    n245["Where the engine's own files are<br/><small>Decision</small>"]:::neutral
    n246["The engine's own files sit beside its code<br/><small>Technical choice</small>"]:::held
    n247["esbuild<br/><small>Implementation</small>"]:::unknown
    n248["esbuild bundles the page's program<br/><small>Technical choice</small>"]:::unknown
    n249["Example process<br/><small>Function</small>"]:::held
    n250["Example project<br/><small>Decision</small>"]:::neutral
    n251["Scenarios write in memory, over the disk<br/><small>Technical choice</small>"]:::held
    n252["Scenarios run in memory<br/><small>Technical choice</small>"]:::held
    n253["Amendments in place<br/><small>Implementation</small>"]:::held
    n254["Lines shown on an exit in test<br/><small>Decision</small>"]:::neutral
    n255["Packages by their local path<br/><small>Implementation</small>"]:::neutral
    n256["Packages from the local registry<br/><small>Implementation</small>"]:::neutral
    n257["Where the local registry is<br/><small>Decision</small>"]:::neutral
    n258["Files in memory, over the disk<br/><small>Implementation</small>"]:::held
    n259["Temporary directories in memory<br/><small>Decision</small>"]:::neutral
    n260["Terminal in memory<br/><small>Function</small>"]:::held
    n261["Command line<br/><small>Implementation</small>"]:::held
    n262["SHA-256 hashes<br/><small>Implementation</small>"]:::held
    n263["On a machine, Node.js reads, writes and runs<br/><small>Technical choice</small>"]:::unknown
    n264["Node paths<br/><small>Implementation</small>"]:::held
    n265["NodePlatform<br/><small>Technical choice</small>"]:::held
    n266["Node process<br/><small>Implementation</small>"]:::unknown
    n267["Node programs<br/><small>Implementation</small>"]:::unknown
    n268["Node terminal<br/><small>Implementation</small>"]:::unknown
    n269["No installer in test<br/><small>Implementation</small>"]:::held
    n270["No registry in test<br/><small>Function</small>"]:::held
    n271["npm installs<br/><small>Implementation</small>"]:::unknown
    n272["npm's reports<br/><small>Implementation</small>"]:::unknown
    n273["Packages by their origin<br/><small>Implementation</small>"]:::held
    n274["Each package comes from where its reference says<br/><small>Technical choice</small>"]:::held
    n275["TypeScript compiler<br/><small>Implementation</small>"]:::held
    n276["Results kept in the process<br/><small>Implementation</small>"]:::held
    n277["A run is kept while what it reads is as it was<br/><small>Technical choice</small>"]:::held
    n278["Runs kept in the process<br/><small>Implementation</small>"]:::held
    n279["In the scenarios, runs are kept in the process<br/><small>Technical choice</small>"]:::held
    n280["On a machine, runs are kept on disk<br/><small>Technical choice</small>"]:::unknown
    n281["Runs kept on disk<br/><small>Implementation</small>"]:::unknown
    n282["Stopped clock<br/><small>Function</small>"]:::held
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
    n302["Generations: frozen engines<br/><small>Architecture decision</small>"]:::held
    n303["The graph is written in TypeScript<br/><small>Architecture decision</small>"]:::held
    n304["The graph: the description of a product<br/><small>Architecture decision</small>"]:::held
    n305["The source carries the history<br/><small>Architecture decision</small>"]:::held
    n306["A key is made of its parts<br/><small>Architecture decision</small>"]:::held
    n307["A library is a Trame project, imported by path<br/><small>Architecture decision</small>"]:::held
    n308["A library is imported by its name<br/><small>Architecture decision</small>"]:::held
    n309["Every question of the machine is an add-on<br/><small>Architecture decision</small>"]:::unknown
    n310["Code holds no hidden decision<br/><small>Architecture decision</small>"]:::held
    n311["The prelude and the compiler know no kind of node<br/><small>Architecture decision</small>"]:::held
    n312["A literal in a kind or a view is an error<br/><small>Architecture decision</small>"]:::held
    n313["One output for each reader<br/><small>Architecture decision</small>"]:::held
    n314["The traversal API is the only way to read the graph<br/><small>Architecture decision</small>"]:::held
    n315["A package is used by its name<br/><small>Architecture decision</small>"]:::held
    n316["What a command does is played in memory first<br/><small>Architecture decision</small>"]:::held
    n317["The prelude: the runtime of the language<br/><small>Architecture decision</small>"]:::held
    n318["A run is kept while what it reads is as it was<br/><small>Architecture decision</small>"]:::unknown
    n319["Trame's SDLC runs with std's tooling<br/><small>Architecture decision</small>"]:::unknown
    n320["A version ships through the graph<br/><small>Architecture decision</small>"]:::unknown
    n321["A technology is chosen in one node<br/><small>Architecture decision</small>"]:::unknown
    n322["Trame builds Trame<br/><small>Architecture decision</small>"]:::held
    n323["An undecided value blocks; it does not crash<br/><small>Architecture decision</small>"]:::held
    n324["Without evidence, a status is unknown<br/><small>Architecture decision</small>"]:::held
    n325["Kinds and views: the vocabulary, as reviewed files<br/><small>Architecture decision</small>"]:::held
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
    n334["Sort problems by severity<br/><small>Requirement</small>"]:::held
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
    n386["Generation 141<br/><small>Release</small>"]:::neutral
    n387["Generation 142<br/><small>Release</small>"]:::neutral
    n388["Generation 143<br/><small>Release</small>"]:::neutral
    n389["Generation 15<br/><small>Release</small>"]:::neutral
    n390["Generation 16<br/><small>Release</small>"]:::neutral
    n391["Generation 17<br/><small>Release</small>"]:::neutral
    n392["Generation 18<br/><small>Release</small>"]:::neutral
    n393["Generation 19<br/><small>Release</small>"]:::neutral
    n394["Generation 2<br/><small>Release</small>"]:::neutral
    n395["Generation 20<br/><small>Release</small>"]:::neutral
    n396["Generation 21<br/><small>Release</small>"]:::neutral
    n397["Generation 22<br/><small>Release</small>"]:::neutral
    n398["Generation 23<br/><small>Release</small>"]:::neutral
    n399["Generation 24<br/><small>Release</small>"]:::neutral
    n400["Generation 25<br/><small>Release</small>"]:::neutral
    n401["Generation 26<br/><small>Release</small>"]:::neutral
    n402["Generation 27<br/><small>Release</small>"]:::neutral
    n403["Generation 28<br/><small>Release</small>"]:::neutral
    n404["Generation 29<br/><small>Release</small>"]:::neutral
    n405["Generation 3<br/><small>Release</small>"]:::neutral
    n406["Generation 30<br/><small>Release</small>"]:::neutral
    n407["Generation 31<br/><small>Release</small>"]:::neutral
    n408["Generation 32<br/><small>Release</small>"]:::neutral
    n409["Generation 33<br/><small>Release</small>"]:::neutral
    n410["Generation 34<br/><small>Release</small>"]:::neutral
    n411["Generation 35<br/><small>Release</small>"]:::neutral
    n412["Generation 36<br/><small>Release</small>"]:::neutral
    n413["Generation 37<br/><small>Release</small>"]:::neutral
    n414["Generation 38<br/><small>Release</small>"]:::neutral
    n415["Generation 39<br/><small>Release</small>"]:::neutral
    n416["Generation 4<br/><small>Release</small>"]:::neutral
    n417["Generation 40<br/><small>Release</small>"]:::neutral
    n418["Generation 41<br/><small>Release</small>"]:::neutral
    n419["Generation 42<br/><small>Release</small>"]:::neutral
    n420["Generation 43<br/><small>Release</small>"]:::neutral
    n421["Generation 44<br/><small>Release</small>"]:::neutral
    n422["Generation 45<br/><small>Release</small>"]:::neutral
    n423["Generation 46<br/><small>Release</small>"]:::neutral
    n424["Generation 47<br/><small>Release</small>"]:::neutral
    n425["Generation 48<br/><small>Release</small>"]:::neutral
    n426["Generation 49<br/><small>Release</small>"]:::neutral
    n427["Generation 5<br/><small>Release</small>"]:::neutral
    n428["Generation 50<br/><small>Release</small>"]:::neutral
    n429["Generation 51<br/><small>Release</small>"]:::neutral
    n430["Generation 52<br/><small>Release</small>"]:::neutral
    n431["Generation 53<br/><small>Release</small>"]:::neutral
    n432["Generation 54<br/><small>Release</small>"]:::neutral
    n433["Generation 55<br/><small>Release</small>"]:::neutral
    n434["Generation 56<br/><small>Release</small>"]:::neutral
    n435["Generation 57<br/><small>Release</small>"]:::neutral
    n436["Generation 58<br/><small>Release</small>"]:::neutral
    n437["Generation 59<br/><small>Release</small>"]:::neutral
    n438["Generation 6<br/><small>Release</small>"]:::neutral
    n439["Generation 60<br/><small>Release</small>"]:::neutral
    n440["Generation 61<br/><small>Release</small>"]:::neutral
    n441["Generation 62<br/><small>Release</small>"]:::neutral
    n442["Generation 63<br/><small>Release</small>"]:::neutral
    n443["Generation 64<br/><small>Release</small>"]:::neutral
    n444["Generation 65<br/><small>Release</small>"]:::neutral
    n445["Generation 66<br/><small>Release</small>"]:::neutral
    n446["Generation 67<br/><small>Release</small>"]:::neutral
    n447["Generation 68<br/><small>Release</small>"]:::neutral
    n448["Generation 69<br/><small>Release</small>"]:::neutral
    n449["Generation 7<br/><small>Release</small>"]:::neutral
    n450["Generation 70<br/><small>Release</small>"]:::neutral
    n451["Generation 71<br/><small>Release</small>"]:::neutral
    n452["Generation 72<br/><small>Release</small>"]:::neutral
    n453["Generation 73<br/><small>Release</small>"]:::neutral
    n454["Generation 74<br/><small>Release</small>"]:::neutral
    n455["Generation 75<br/><small>Release</small>"]:::neutral
    n456["Generation 76<br/><small>Release</small>"]:::neutral
    n457["Generation 77<br/><small>Release</small>"]:::neutral
    n458["Generation 78<br/><small>Release</small>"]:::neutral
    n459["Generation 79<br/><small>Release</small>"]:::neutral
    n460["Generation 8<br/><small>Release</small>"]:::neutral
    n461["Generation 80<br/><small>Release</small>"]:::neutral
    n462["Generation 81<br/><small>Release</small>"]:::neutral
    n463["Generation 82<br/><small>Release</small>"]:::neutral
    n464["Generation 83<br/><small>Release</small>"]:::neutral
    n465["Generation 84<br/><small>Release</small>"]:::neutral
    n466["Generation 85<br/><small>Release</small>"]:::neutral
    n467["Generation 86<br/><small>Release</small>"]:::neutral
    n468["Generation 87<br/><small>Release</small>"]:::neutral
    n469["Generation 88<br/><small>Release</small>"]:::neutral
    n470["Generation 89<br/><small>Release</small>"]:::neutral
    n471["Generation 9<br/><small>Release</small>"]:::neutral
    n472["Generation 90<br/><small>Release</small>"]:::neutral
    n473["Generation 91<br/><small>Release</small>"]:::neutral
    n474["Generation 92<br/><small>Release</small>"]:::neutral
    n475["Generation 93<br/><small>Release</small>"]:::neutral
    n476["Generation 94<br/><small>Release</small>"]:::neutral
    n477["Generation 95<br/><small>Release</small>"]:::neutral
    n478["Generation 96<br/><small>Release</small>"]:::neutral
    n479["Generation 97<br/><small>Release</small>"]:::neutral
    n480["Generation 98<br/><small>Release</small>"]:::neutral
    n481["Generation 99<br/><small>Release</small>"]:::neutral
  end
  subgraph rendering["Trame · Rendering"]
    n482["The formats of a command's documents<br/><small>Technical choice</small>"]:::held
    n483["Documents in Markdown<br/><small>Technical choice</small>"]:::held
    n484["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n485["Kinds and views say what; renderers say how<br/><small>Architecture decision</small>"]:::held
    n486["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n487["The page in HTML<br/><small>Technical choice</small>"]:::held
    n488["Trame's documents, rendered by the library of documents<br/><small>Architecture decision</small>"]:::held
    n489["Figures in the terminal, as text<br/><small>Technical choice</small>"]:::held
    n490["The terminal in plain text<br/><small>Technical choice</small>"]:::held
  end
  subgraph scenarios["Trame · Scenarios"]
    n491["Add-ons, in the order chosen<br/><small>Scenario</small>"]:::held
    n492["A body amended runs amended<br/><small>Scenario</small>"]:::held
    n493["A day an amendment of a body is in force<br/><small>Decision</small>"]:::neutral
    n494["The described engine compiles the example<br/><small>Scenario</small>"]:::held
    n495["The documents write in the decided language<br/><small>Scenario</small>"]:::held
    n496["How the documents write what they show, checked<br/><small>Decision</small>"]:::neutral
    n497["EngineReckons<br/><small>Scenario</small>"]:::held
    n498["Shape of the example<br/><small>Decision</small>"]:::neutral
    n499["Expected differences on the example<br/><small>Decision</small>"]:::neutral
    n500["The names the sample add-ons give, and the order a choice gives them in: the second first.<br/><small>Decision</small>"]:::neutral
    n501["The first sample add-on<br/><small>Function</small>"]:::held
    n502["The graph as before<br/><small>Scenario</small>"]:::held
    n503["What the scenario of the judgment answers<br/><small>Decision</small>"]:::neutral
    n504["A project judges harder, never softer<br/><small>Scenario</small>"]:::held
    n505["The laws of the kinds hold<br/><small>Scenario</small>"]:::held
    n506["What the engine's reckoning is checked with<br/><small>Decision</small>"]:::neutral
    n507["A sample extension point<br/><small>Port</small>"]:::neutral
    n508["The sample add-ons, second first<br/><small>Technical choice</small>"]:::held
    n509["The second sample add-on<br/><small>Function</small>"]:::held
  end
  subgraph sdlc["Trame · SDLC"]
    n510["Advance<br/><small>Entry point</small>"]:::held
    n511["A generation advanced in one command<br/><small>Scenario</small>"]:::held
    n512["Who advances, and what changes<br/><small>Decision</small>"]:::neutral
    n513["Set the repository's settings<br/><small>Entry point</small>"]:::held
    n514["The decisions of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n515["The rules of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n516["GitHub merges once it holds, asked in a session<br/><small>Technical choice</small>"]:::unknown
    n517["GitHub merges once it holds, asked by its command line<br/><small>Technical choice</small>"]:::unknown
    n518["The candidate is checked by programs<br/><small>Obligation</small>"]:::neutral
    n519["The candidate plays the laws<br/><small>Check</small>"]:::unknown
    n520["The candidate runs on the machine<br/><small>Check</small>"]:::unknown
    n521["The commands Trame takes from std<br/><small>Technical choice</small>"]:::held
    n522["The commands Trame takes from libs/commands<br/><small>Technical choice</small>"]:::unknown
    n523["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n524["The candidate engine<br/><small>Artefact</small>"]:::unknown
    n525["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n526["The engine is verified<br/><small>Obligation</small>"]:::neutral
    n527["How a generation is made<br/><small>Policy</small>"]:::neutral
    n528["The graph page<br/><small>Artefact</small>"]:::unknown
    n529["How the graph page is opened<br/><small>Decision</small>"]:::neutral
    n530["The graph page opens<br/><small>Check</small>"]:::unknown
    n531["What the scenario of the graph page shows<br/><small>Decision</small>"]:::neutral
    n532["What the graph page is asked<br/><small>Function</small>"]:::held
    n533["How a generation advances<br/><small>Decision</small>"]:::neutral
    n534["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n535["The language serves what it says<br/><small>Obligation</small>"]:::neutral
    n536["The machine has what Trame needs<br/><small>Check</small>"]:::unknown
    n537["How the repository merges into main<br/><small>Decision</small>"]:::neutral
    n538["Trame's maintainers<br/><small>Role</small>"]:::neutral
    n539["How a change merges<br/><small>Policy</small>"]:::neutral
    n540["The next generation<br/><small>Shipment</small>"]:::unknown
    n541["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
    n542["Open the graph page<br/><small>Entry point</small>"]:::held
    n543["Trame's settings, as std's commands read them<br/><small>Scenario</small>"]:::held
    n544["The machines Trame runs on<br/><small>Decision</small>"]:::neutral
    n545["What the machine runs, for Trame<br/><small>Function</small>"]:::unknown
    n546["How a version is carried across Trame's repository<br/><small>Function</small>"]:::held
    n547["How Trame's pull requests are opened<br/><small>Function</small>"]:::held
    n548["Trame's settings in the scenarios<br/><small>Technical choice</small>"]:::held
    n549["trame plan runs in the engine<br/><small>Check</small>"]:::unknown
    n550["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n551["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n552["Read the repository's settings<br/><small>Entry point</small>"]:::held
    n553["The repository's projects<br/><small>Decision</small>"]:::neutral
    n554["The repository is read from GitHub<br/><small>Check</small>"]:::unknown
    n555["The repository left by hand, in the scenario<br/><small>Decision</small>"]:::neutral
    n556["The repository as decided<br/><small>Shipment</small>"]:::unknown
    n557["The repository's work on a machine<br/><small>Technical choice</small>"]:::unknown
    n558["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n559["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n560["The SDLC on the machine<br/><small>Technical choice</small>"]:::unknown
    n561["What the programs of Trame's SDLC say<br/><small>Message catalog</small>"]:::neutral
    n562["How the repository is set<br/><small>Policy</small>"]:::neutral
    n563["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
    n564["The engine<br/><small>Artefact</small>"]:::unknown
    n565["Trame's repository<br/><small>Decision</small>"]:::neutral
    n566["Trame's SDLC<br/><small>Component</small>"]:::neutral
    n567["What the machine must also have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph shipping["Trame · Shipping"]
    n568["The fingerprint of a program<br/><small>Decision</small>"]:::neutral
    n569["Evidence of the SDLC<br/><small>Function</small>"]:::held
    n570["Evidence sealed by attribution<br/><small>Technical choice</small>"]:::held
    n571["The plan of a run elsewhere<br/><small>Function</small>"]:::held
    n572["Ship only what holds<br/><small>Requirement</small>"]:::held
    n573["Criteria of shipping only what holds<br/><small>Acceptance criteria</small>"]:::held
    n574["Where the SDLC's evidence is kept<br/><small>Decision</small>"]:::neutral
  end
  subgraph standards["Trame · Standards"]
    n575["tree-sitter API<br/><small>Standard</small>"]:::neutral
    n576["TypeScript compiler API<br/><small>Standard</small>"]:::neutral
  end
  subgraph syntax["Trame · Syntax"]
    n577["What the engine's analyses answer<br/><small>Decision</small>"]:::neutral
    n578["What a check answered by a query reads<br/><small>Decision</small>"]:::neutral
    n579["Checks of a body<br/><small>Function</small>"]:::held
    n580["Captures<br/><small>Standard</small>"]:::neutral
    n581["Categories of literals<br/><small>Decision</small>"]:::neutral
    n582["How a literal is shown<br/><small>Decision</small>"]:::neutral
    n583["Roles of a literal<br/><small>Message catalog</small>"]:::neutral
    n584["tree-sitter says what it keeps aside<br/><small>Architecture decision</small>"]:::held
    n585["Every language is read alike, with tree-sitter<br/><small>Architecture decision</small>"]:::held
    n586["std's languages, read by the engine<br/><small>Technical choice</small>"]:::held
    n587["Syntax reader<br/><small>Function</small>"]:::held
  end
  subgraph terraform["Trame · Terraform"]
    n588["Attribute<br/><small>Syntax element</small>"]:::held
    n589["Comment<br/><small>Syntax element</small>"]:::held
    n590["Text<br/><small>Syntax element</small>"]:::held
    n591["HCL<br/><small>Standard</small>"]:::neutral
    n592["Value<br/><small>Syntax element</small>"]:::held
    n593["Module call<br/><small>Syntax element</small>"]:::held
    n594["Terraform<br/><small>Language</small>"]:::held
    n595["Checks of a Terraform module<br/><small>Function</small>"]:::held
    n596["What Terraform's resources may do<br/><small>Decision</small>"]:::neutral
    n597["Terraform modules<br/><small>Standard</small>"]:::neutral
    n598["Terraform's types<br/><small>Standard</small>"]:::neutral
    n599["Terraform writer<br/><small>Function</small>"]:::held
  end
  subgraph typescript["Trame · TypeScript"]
    n600["Names of a program<br/><small>Decision</small>"]:::neutral
    n601["TypeScript writer<br/><small>Function</small>"]:::held
  end
  n29 -->|Deployed in| n12
  n29 -->|Deployed in| n28
  n29 -->|Depends on| n4
  n32 -->|Serves| n329
  n32 -->|Applied by| n33
  n33 -->|In| n1
  n33 -->|Serves| n330
  n34 -->|Verifies| n93
  n34 -->|In| n28
  n34 -->|Depends on| n93
  n34 -->|Depends on| n31
  n34 -->|Depends on| n19
  n34 -->|Depends on| n17
  n34 -->|Depends on| n110
  n34 -->|Depends on| n574
  n34 -->|Depends on| n35
  n34 -->|Depends on| n114
  n34 -->|Depends on| n214
  n36 -->|Verifies| n76
  n36 -->|Verifies| n144
  n36 -->|In| n28
  n36 -->|Depends on| n76
  n36 -->|Depends on| n20
  n36 -->|Depends on| n31
  n36 -->|Depends on| n27
  n36 -->|Depends on| n19
  n36 -->|Depends on| n17
  n36 -->|Depends on| n110
  n36 -->|Depends on| n5
  n36 -->|Depends on| n7
  n36 -->|Depends on| n114
  n36 -->|Depends on| n203
  n36 -->|Depends on| n37
  n36 -->|Depends on| n214
  n40 -->|Verifies| n587
  n40 -->|Verifies| n579
  n40 -->|Verifies| n291
  n40 -->|In| n28
  n40 -->|Depends on| n587
  n40 -->|Depends on| n579
  n40 -->|Depends on| n41
  n40 -->|Depends on| n207
  n40 -->|Depends on| n214
  n42 -->|Verifies| n261
  n42 -->|Verifies| n260
  n42 -->|In| n28
  n42 -->|Depends on| n4
  n42 -->|Depends on| n27
  n42 -->|Depends on| n114
  n42 -->|Depends on| n74
  n42 -->|Depends on| n213
  n42 -->|Depends on| n214
  n43 -->|Verifies| n79
  n43 -->|Verifies| n80
  n43 -->|Verifies| n138
  n43 -->|Verifies| n601
  n43 -->|Verifies| n599
  n43 -->|Verifies| n175
  n43 -->|Verifies| n282
  n43 -->|In| n28
  n43 -->|Depends on| n79
  n43 -->|Depends on| n31
  n43 -->|Depends on| n27
  n43 -->|Depends on| n114
  n43 -->|Depends on| n110
  n43 -->|Depends on| n39
  n43 -->|Depends on| n107
  n43 -->|Depends on| n204
  n43 -->|Depends on| n214
  n44 -->|Verifies| n98
  n44 -->|In| n28
  n44 -->|Depends on| n98
  n44 -->|Depends on| n20
  n44 -->|Depends on| n31
  n44 -->|Depends on| n114
  n44 -->|Depends on| n39
  n44 -->|Depends on| n67
  n44 -->|Depends on| n214
  n45 -->|Verifies| n92
  n45 -->|In| n28
  n45 -->|Depends on| n92
  n45 -->|Depends on| n31
  n45 -->|Depends on| n27
  n45 -->|Depends on| n19
  n45 -->|Depends on| n17
  n45 -->|Depends on| n110
  n45 -->|Depends on| n114
  n45 -->|Depends on| n204
  n45 -->|Depends on| n214
  n46 -->|Verifies| n84
  n46 -->|Verifies| n159
  n46 -->|Verifies| n278
  n46 -->|Verifies| n121
  n46 -->|Verifies| n122
  n46 -->|Verifies| n126
  n46 -->|Verifies| n133
  n46 -->|Verifies| n128
  n46 -->|Verifies| n130
  n46 -->|Verifies| n131
  n46 -->|Verifies| n132
  n46 -->|Verifies| n129
  n46 -->|Verifies| n127
  n46 -->|In| n28
  n46 -->|Depends on| n84
  n46 -->|Depends on| n20
  n46 -->|Depends on| n27
  n46 -->|Depends on| n123
  n46 -->|Depends on| n114
  n46 -->|Depends on| n204
  n46 -->|Depends on| n214
  n47 -->|Verifies| n89
  n47 -->|Verifies| n156
  n47 -->|Verifies| n142
  n47 -->|Verifies| n166
  n47 -->|In| n28
  n47 -->|Depends on| n89
  n47 -->|Depends on| n114
  n47 -->|Depends on| n110
  n47 -->|Depends on| n214
  n48 -->|Verifies| n93
  n48 -->|In| n28
  n48 -->|Depends on| n93
  n48 -->|Depends on| n31
  n48 -->|Depends on| n19
  n48 -->|Depends on| n17
  n48 -->|Depends on| n110
  n48 -->|Depends on| n574
  n48 -->|Depends on| n62
  n48 -->|Depends on| n114
  n48 -->|Depends on| n214
  n49 -->|Verifies| n85
  n49 -->|In| n28
  n49 -->|Depends on| n85
  n49 -->|Depends on| n66
  n49 -->|Depends on| n214
  n50 -->|Verifies| n86
  n50 -->|In| n28
  n50 -->|Depends on| n86
  n50 -->|Depends on| n31
  n50 -->|Depends on| n114
  n50 -->|Depends on| n214
  n51 -->|Verifies| n140
  n51 -->|Verifies| n158
  n51 -->|In| n28
  n51 -->|Depends on| n140
  n51 -->|Depends on| n20
  n51 -->|Depends on| n19
  n51 -->|Depends on| n3
  n51 -->|Depends on| n68
  n51 -->|Depends on| n62
  n51 -->|Depends on| n569
  n51 -->|Depends on| n7
  n51 -->|Depends on| n214
  n52 -->|Verifies| n101
  n52 -->|In| n28
  n52 -->|Depends on| n101
  n52 -->|Depends on| n140
  n52 -->|Depends on| n165
  n52 -->|Depends on| n19
  n52 -->|Depends on| n27
  n52 -->|Depends on| n114
  n52 -->|Depends on| n204
  n52 -->|Depends on| n214
  n53 -->|Verifies| n82
  n53 -->|Verifies| n90
  n53 -->|Verifies| n87
  n53 -->|In| n28
  n53 -->|Depends on| n82
  n53 -->|Depends on| n87
  n53 -->|Depends on| n20
  n53 -->|Depends on| n27
  n53 -->|Depends on| n114
  n53 -->|Depends on| n62
  n53 -->|Depends on| n214
  n54 -->|Verifies| n96
  n54 -->|Verifies| n173
  n54 -->|Verifies| n256
  n54 -->|In| n28
  n54 -->|Depends on| n96
  n54 -->|Depends on| n20
  n54 -->|Depends on| n31
  n54 -->|Depends on| n27
  n54 -->|Depends on| n19
  n54 -->|Depends on| n17
  n54 -->|Depends on| n110
  n54 -->|Depends on| n68
  n54 -->|Depends on| n62
  n54 -->|Depends on| n114
  n54 -->|Depends on| n214
  n54 -->|Depends on| n574
  n55 -->|Verifies| n103
  n55 -->|Verifies| n273
  n55 -->|Verifies| n255
  n55 -->|Verifies| n269
  n55 -->|In| n28
  n55 -->|Depends on| n103
  n55 -->|Depends on| n20
  n55 -->|Depends on| n31
  n55 -->|Depends on| n5
  n55 -->|Depends on| n19
  n55 -->|Depends on| n17
  n55 -->|Depends on| n110
  n55 -->|Depends on| n68
  n55 -->|Depends on| n62
  n55 -->|Depends on| n114
  n55 -->|Depends on| n214
  n55 -->|Depends on| n109
  n56 -->|Verifies| n81
  n56 -->|Verifies| n270
  n56 -->|In| n28
  n56 -->|Depends on| n81
  n56 -->|Depends on| n20
  n56 -->|Depends on| n31
  n56 -->|Depends on| n27
  n56 -->|Depends on| n68
  n56 -->|Depends on| n114
  n56 -->|Depends on| n214
  n56 -->|Depends on| n228
  n57 -->|Verifies| n102
  n57 -->|Verifies| n273
  n57 -->|Verifies| n255
  n57 -->|In| n28
  n57 -->|Depends on| n102
  n57 -->|Depends on| n20
  n57 -->|Depends on| n31
  n57 -->|Depends on| n19
  n57 -->|Depends on| n17
  n57 -->|Depends on| n110
  n57 -->|Depends on| n68
  n57 -->|Depends on| n114
  n57 -->|Depends on| n214
  n58 -->|Verifies| n91
  n58 -->|In| n28
  n58 -->|Depends on| n91
  n58 -->|Depends on| n89
  n58 -->|Depends on| n114
  n58 -->|Depends on| n214
  n59 -->|Verifies| n83
  n59 -->|Verifies| n120
  n59 -->|In| n28
  n59 -->|Depends on| n83
  n59 -->|Depends on| n20
  n59 -->|Depends on| n31
  n59 -->|Depends on| n68
  n59 -->|Depends on| n62
  n59 -->|Depends on| n114
  n59 -->|Depends on| n214
  n60 -->|Verifies| n82
  n60 -->|Verifies| n90
  n60 -->|Verifies| n87
  n60 -->|Verifies| n97
  n60 -->|In| n28
  n60 -->|Depends on| n82
  n60 -->|Depends on| n87
  n60 -->|Depends on| n90
  n60 -->|Depends on| n89
  n60 -->|Depends on| n20
  n60 -->|Depends on| n27
  n60 -->|Depends on| n114
  n60 -->|Depends on| n62
  n60 -->|Depends on| n204
  n60 -->|Depends on| n214
  n61 -->|Verifies| n88
  n61 -->|Verifies| n75
  n61 -->|Verifies| n100
  n61 -->|In| n28
  n61 -->|Depends on| n88
  n61 -->|Depends on| n20
  n61 -->|Depends on| n31
  n61 -->|Depends on| n19
  n61 -->|Depends on| n17
  n61 -->|Depends on| n112
  n61 -->|Depends on| n62
  n61 -->|Depends on| n114
  n61 -->|Depends on| n214
  n61 -->|Depends on| n117
  n61 -->|Depends on| n110
  n63 -->|Verifies| n88
  n63 -->|Verifies| n94
  n63 -->|Verifies| n100
  n63 -->|In| n28
  n63 -->|Depends on| n88
  n63 -->|Depends on| n20
  n63 -->|Depends on| n31
  n63 -->|Depends on| n19
  n63 -->|Depends on| n17
  n63 -->|Depends on| n110
  n63 -->|Depends on| n68
  n63 -->|Depends on| n62
  n63 -->|Depends on| n112
  n63 -->|Depends on| n171
  n63 -->|Depends on| n114
  n63 -->|Depends on| n214
  n63 -->|Depends on| n109
  n63 -->|Depends on| n117
  n64 -->|Verifies| n92
  n64 -->|Verifies| n153
  n64 -->|In| n28
  n64 -->|Depends on| n92
  n64 -->|Depends on| n7
  n64 -->|Depends on| n5
  n64 -->|Depends on| n27
  n64 -->|Depends on| n19
  n64 -->|Depends on| n17
  n64 -->|Depends on| n110
  n64 -->|Depends on| n114
  n64 -->|Depends on| n160
  n64 -->|Depends on| n38
  n64 -->|Depends on| n212
  n64 -->|Depends on| n214
  n65 -->|Verifies| n95
  n65 -->|Verifies| n256
  n65 -->|In| n28
  n65 -->|Depends on| n95
  n65 -->|Depends on| n20
  n65 -->|Depends on| n31
  n65 -->|Depends on| n114
  n65 -->|Depends on| n214
  n65 -->|Depends on| n109
  n65 -->|Depends on| n62
  n69 -->|Verifies| n99
  n69 -->|Verifies| n93
  n69 -->|Verifies| n569
  n69 -->|Verifies| n161
  n69 -->|Verifies| n571
  n69 -->|Verifies| n262
  n69 -->|Verifies| n144
  n69 -->|In| n28
  n69 -->|Depends on| n99
  n69 -->|Depends on| n93
  n69 -->|Depends on| n20
  n69 -->|Depends on| n31
  n69 -->|Depends on| n27
  n69 -->|Depends on| n19
  n69 -->|Depends on| n17
  n69 -->|Depends on| n6
  n69 -->|Depends on| n7
  n69 -->|Depends on| n140
  n69 -->|Depends on| n3
  n69 -->|Depends on| n205
  n69 -->|Depends on| n110
  n69 -->|Depends on| n574
  n69 -->|Depends on| n68
  n69 -->|Depends on| n62
  n69 -->|Depends on| n114
  n69 -->|Depends on| n214
  n70 -->|Verifies| n99
  n70 -->|Verifies| n161
  n70 -->|In| n28
  n70 -->|Depends on| n99
  n70 -->|Depends on| n20
  n70 -->|Depends on| n27
  n70 -->|Depends on| n19
  n70 -->|Depends on| n17
  n70 -->|Depends on| n6
  n70 -->|Depends on| n7
  n70 -->|Depends on| n140
  n70 -->|Depends on| n3
  n70 -->|Depends on| n161
  n70 -->|Depends on| n204
  n70 -->|Depends on| n110
  n70 -->|Depends on| n574
  n70 -->|Depends on| n68
  n70 -->|Depends on| n62
  n70 -->|Depends on| n114
  n70 -->|Depends on| n214
  n71 -->|Verifies| n595
  n71 -->|In| n28
  n71 -->|Depends on| n587
  n71 -->|Depends on| n594
  n71 -->|Depends on| n595
  n71 -->|Depends on| n72
  n71 -->|Depends on| n214
  n73 -->|Verifies| n77
  n73 -->|Verifies| n78
  n73 -->|Verifies| n253
  n73 -->|In| n28
  n73 -->|Depends on| n77
  n73 -->|Depends on| n31
  n73 -->|Depends on| n19
  n73 -->|Depends on| n17
  n73 -->|Depends on| n114
  n73 -->|Depends on| n38
  n73 -->|Depends on| n214
  n75 -->|Serves| n329
  n75 -->|Depends on| n167
  n75 -->|Depends on| n204
  n76 -->|Serves| n329
  n76 -->|Part of| n29
  n76 -->|Depends on| n89
  n76 -->|Depends on| n144
  n76 -->|Depends on| n114
  n76 -->|Depends on| n110
  n76 -->|Depends on| n170
  n76 -->|Depends on| n168
  n76 -->|Depends on| n250
  n76 -->|Depends on| n284
  n76 -->|Depends on| n115
  n76 -->|Depends on| n21
  n76 -->|Depends on| n6
  n76 -->|Depends on| n5
  n76 -->|Depends on| n7
  n76 -->|Depends on| n17
  n76 -->|Depends on| n8
  n76 -->|Depends on| n145
  n76 -->|Depends on| n26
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
  n77 -->|Part of| n29
  n77 -->|Depends on| n89
  n77 -->|Depends on| n78
  n77 -->|Depends on| n0
  n77 -->|Depends on| n26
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
  n79 -->|Part of| n29
  n79 -->|Depends on| n89
  n79 -->|Depends on| n80
  n79 -->|Depends on| n7
  n79 -->|Depends on| n17
  n79 -->|Depends on| n26
  n79 -->|Depends on| n204
  n80 -->|Serves| n329
  n80 -->|Depends on| n89
  n80 -->|Depends on| n138
  n80 -->|Depends on| n204
  n81 -->|Serves| n336
  n81 -->|Part of| n29
  n81 -->|Depends on| n89
  n81 -->|Depends on| n16
  n81 -->|Depends on| n228
  n81 -->|Depends on| n110
  n81 -->|Depends on| n5
  n81 -->|Depends on| n7
  n81 -->|Depends on| n17
  n81 -->|Depends on| n234
  n81 -->|Depends on| n26
  n81 -->|Depends on| n204
  n82 -->|Serves| n329
  n82 -->|Part of| n29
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
  n82 -->|Depends on| n26
  n82 -->|Depends on| n204
  n82 -->|Depends on| n78
  n82 -->|Depends on| n0
  n82 -->|Depends on| n91
  n83 -->|Serves| n329
  n83 -->|Part of| n29
  n83 -->|Depends on| n89
  n83 -->|Depends on| n138
  n83 -->|Depends on| n80
  n83 -->|Depends on| n2
  n83 -->|Depends on| n120
  n83 -->|Depends on| n236
  n83 -->|Depends on| n119
  n83 -->|Depends on| n5
  n83 -->|Depends on| n7
  n83 -->|Depends on| n17
  n83 -->|Depends on| n26
  n83 -->|Depends on| n204
  n84 -->|Serves| n329
  n84 -->|Part of| n29
  n84 -->|Depends on| n89
  n84 -->|Depends on| n124
  n84 -->|Depends on| n26
  n84 -->|Depends on| n204
  n84 -->|Depends on| n75
  n85 -->|Serves| n329
  n85 -->|Depends on| n30
  n86 -->|Serves| n329
  n86 -->|Part of| n29
  n86 -->|Depends on| n89
  n86 -->|Depends on| n85
  n86 -->|Depends on| n5
  n86 -->|Depends on| n7
  n86 -->|Depends on| n17
  n86 -->|Depends on| n26
  n86 -->|Depends on| n114
  n86 -->|Depends on| n204
  n87 -->|Serves| n329
  n87 -->|Part of| n29
  n87 -->|Depends on| n89
  n87 -->|Depends on| n90
  n87 -->|Depends on| n165
  n87 -->|Depends on| n26
  n87 -->|Depends on| n204
  n88 -->|Serves| n336
  n88 -->|Part of| n29
  n88 -->|Depends on| n89
  n88 -->|Depends on| n110
  n88 -->|Depends on| n158
  n88 -->|Depends on| n18
  n88 -->|Depends on| n112
  n88 -->|Depends on| n171
  n88 -->|Depends on| n5
  n88 -->|Depends on| n7
  n88 -->|Depends on| n17
  n88 -->|Depends on| n26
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
  n89 -->|Depends on| n26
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
  n89 -->|Depends on| n587
  n89 -->|Depends on| n156
  n89 -->|Depends on| n142
  n89 -->|Depends on| n166
  n89 -->|Depends on| n158
  n90 -->|Serves| n329
  n90 -->|Depends on| n167
  n90 -->|Depends on| n204
  n91 -->|Serves| n329
  n91 -->|Depends on| n238
  n91 -->|Depends on| n80
  n91 -->|Depends on| n138
  n91 -->|Depends on| n2
  n91 -->|Depends on| n120
  n91 -->|Depends on| n236
  n91 -->|Depends on| n17
  n91 -->|Depends on| n204
  n92 -->|Serves| n336
  n92 -->|Part of| n29
  n92 -->|Depends on| n89
  n92 -->|Depends on| n153
  n92 -->|Depends on| n7
  n92 -->|Depends on| n26
  n92 -->|Depends on| n204
  n93 -->|Serves| n572
  n93 -->|Part of| n29
  n93 -->|Depends on| n114
  n93 -->|Depends on| n89
  n93 -->|Depends on| n569
  n93 -->|Depends on| n7
  n93 -->|Depends on| n17
  n93 -->|Depends on| n26
  n93 -->|Depends on| n204
  n94 -->|Serves| n336
  n95 -->|Serves| n336
  n95 -->|Part of| n29
  n95 -->|Depends on| n89
  n95 -->|Depends on| n110
  n95 -->|Depends on| n158
  n95 -->|Depends on| n109
  n95 -->|Depends on| n5
  n95 -->|Depends on| n6
  n95 -->|Depends on| n17
  n95 -->|Depends on| n26
  n95 -->|Depends on| n204
  n96 -->|Serves| n336
  n96 -->|Part of| n29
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
  n96 -->|Depends on| n26
  n96 -->|Depends on| n204
  n96 -->|Depends on| n203
  n96 -->|Depends on| n175
  n96 -->|Depends on| n99
  n96 -->|Depends on| n114
  n97 -->|Serves| n329
  n97 -->|Depends on| n89
  n97 -->|Depends on| n165
  n97 -->|Depends on| n26
  n98 -->|Serves| n329
  n98 -->|Part of| n29
  n98 -->|Depends on| n79
  n98 -->|Depends on| n19
  n99 -->|Serves| n572
  n99 -->|Part of| n29
  n99 -->|Depends on| n114
  n99 -->|Depends on| n89
  n99 -->|Depends on| n83
  n99 -->|Depends on| n138
  n99 -->|Depends on| n80
  n99 -->|Depends on| n569
  n99 -->|Depends on| n571
  n99 -->|Depends on| n572
  n99 -->|Depends on| n2
  n99 -->|Depends on| n120
  n99 -->|Depends on| n568
  n99 -->|Depends on| n19
  n99 -->|Depends on| n90
  n99 -->|Depends on| n5
  n99 -->|Depends on| n7
  n99 -->|Depends on| n17
  n99 -->|Depends on| n26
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
  n101 -->|Part of| n29
  n101 -->|Depends on| n89
  n101 -->|Depends on| n140
  n101 -->|Depends on| n165
  n101 -->|Depends on| n151
  n101 -->|Depends on| n26
  n101 -->|Depends on| n204
  n102 -->|Serves| n336
  n102 -->|Part of| n29
  n102 -->|Depends on| n89
  n102 -->|Depends on| n5
  n102 -->|Depends on| n7
  n102 -->|Depends on| n17
  n102 -->|Depends on| n234
  n102 -->|Depends on| n19
  n102 -->|Depends on| n114
  n102 -->|Depends on| n26
  n102 -->|Depends on| n204
  n103 -->|Serves| n336
  n103 -->|Part of| n29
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
  n103 -->|Depends on| n227
  n103 -->|Depends on| n26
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
  n125 -->|In| n28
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
  n134 -->|In| n24
  n134 -->|In| n28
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
  n140 -->|Depends on| n144
  n140 -->|Depends on| n10
  n140 -->|Depends on| n109
  n140 -->|Depends on| n149
  n140 -->|Depends on| n578
  n140 -->|Depends on| n577
  n140 -->|Depends on| n580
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
  n148 -->|Depends on| n234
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
  n157 -->|Depends on| n576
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
  n159 -->|Depends on| n23
  n160 -->|Serves| n329
  n160 -->|Depends on| n198
  n161 -->|Serves| n329
  n161 -->|Depends on| n204
  n162 -->|Serves| n329
  n162 -->|Depends on| n160
  n162 -->|Depends on| n164
  n162 -->|Depends on| n30
  n162 -->|Depends on| n9
  n162 -->|Depends on| n23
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
  n175 -->|Depends on| n587
  n175 -->|Depends on| n579
  n175 -->|Depends on| n601
  n175 -->|Depends on| n594
  n175 -->|Depends on| n597
  n175 -->|Depends on| n599
  n175 -->|Depends on| n595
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
  n225 -->|Serves| n336
  n227 -->|Serves| n336
  n229 -->|Serves| n336
  n230 -->|Serves| n336
  n234 -->|Serves| n336
  n237 -->|In| n12
  n237 -->|In| n28
  n237 -->|Serves| n330
  n239 -->|Serves| n329
  n239 -->|Applied by| n237
  n240 -->|Chooses| n253
  n240 -->|In| n12
  n240 -->|In| n28
  n240 -->|Serves| n330
  n241 -->|Chooses| n275
  n241 -->|In| n12
  n241 -->|In| n28
  n241 -->|Serves| n330
  n242 -->|Implements| n5
  n243 -->|Implements| n6
  n244 -->|Implements| n7
  n246 -->|Chooses| n286
  n246 -->|In| n12
  n246 -->|In| n28
  n246 -->|Serves| n330
  n247 -->|Implements| n2
  n247 -->|Uses| n220
  n248 -->|Chooses| n247
  n248 -->|In| n12
  n248 -->|In| n28
  n248 -->|Serves| n330
  n249 -->|Implements| n19
  n249 -->|Implements| n21
  n249 -->|Implements| n20
  n249 -->|Depends on| n250
  n249 -->|Depends on| n17
  n249 -->|Depends on| n114
  n249 -->|Depends on| n213
  n251 -->|Chooses| n258
  n251 -->|Chooses| n269
  n251 -->|In| n28
  n251 -->|Serves| n330
  n252 -->|Chooses| n260
  n252 -->|Chooses| n282
  n252 -->|Chooses| n270
  n252 -->|Chooses| n249
  n252 -->|In| n28
  n252 -->|Serves| n330
  n253 -->|Implements| n0
  n253 -->|Depends on| n5
  n253 -->|Depends on| n7
  n255 -->|Depends on| n6
  n255 -->|Depends on| n7
  n255 -->|Depends on| n5
  n255 -->|Depends on| n17
  n256 -->|Depends on| n6
  n256 -->|Depends on| n7
  n256 -->|Depends on| n5
  n256 -->|Depends on| n17
  n256 -->|Depends on| n257
  n256 -->|Depends on| n110
  n258 -->|Implements| n5
  n258 -->|Implements| n7
  n258 -->|Implements| n6
  n258 -->|Implements| n31
  n258 -->|Depends on| n17
  n258 -->|Depends on| n259
  n258 -->|Depends on| n213
  n260 -->|Implements| n26
  n260 -->|Implements| n27
  n260 -->|Depends on| n254
  n260 -->|Depends on| n213
  n261 -->|Implements| n4
  n261 -->|Depends on| n26
  n261 -->|Depends on| n114
  n261 -->|Depends on| n108
  n261 -->|Depends on| n213
  n262 -->|Implements| n8
  n263 -->|Chooses| n242
  n263 -->|Chooses| n244
  n263 -->|Chooses| n243
  n263 -->|Chooses| n266
  n263 -->|Chooses| n267
  n263 -->|Chooses| n268
  n263 -->|Chooses| n283
  n263 -->|Chooses| n272
  n263 -->|Chooses| n271
  n263 -->|In| n12
  n263 -->|Serves| n330
  n264 -->|Implements| n17
  n265 -->|Chooses| n264
  n265 -->|Chooses| n262
  n265 -->|Chooses| n261
  n265 -->|Chooses| n276
  n265 -->|In| n12
  n265 -->|In| n28
  n265 -->|Serves| n330
  n266 -->|Implements| n19
  n266 -->|Depends on| n290
  n266 -->|Depends on| n115
  n267 -->|Implements| n21
  n267 -->|Depends on| n290
  n268 -->|Implements| n26
  n268 -->|Depends on| n213
  n269 -->|Implements| n15
  n269 -->|Depends on| n7
  n269 -->|Depends on| n17
  n269 -->|Depends on| n110
  n269 -->|Depends on| n227
  n270 -->|Implements| n16
  n271 -->|Implements| n15
  n272 -->|Implements| n16
  n273 -->|Depends on| n255
  n273 -->|Depends on| n256
  n274 -->|Chooses| n273
  n274 -->|In| n12
  n274 -->|In| n28
  n274 -->|Serves| n330
  n275 -->|Implements| n30
  n275 -->|Uses| n233
  n275 -->|Uses| n226
  n276 -->|Implements| n9
  n277 -->|Chooses| n159
  n277 -->|In| n12
  n277 -->|In| n28
  n277 -->|Serves| n330
  n278 -->|Implements| n23
  n279 -->|Chooses| n278
  n279 -->|In| n28
  n279 -->|Serves| n330
  n280 -->|Chooses| n281
  n280 -->|In| n12
  n280 -->|Serves| n330
  n281 -->|Implements| n23
  n281 -->|Depends on| n110
  n281 -->|Depends on| n245
  n281 -->|Depends on| n144
  n281 -->|Depends on| n150
  n282 -->|Implements| n3
  n282 -->|Depends on| n284
  n282 -->|Depends on| n285
  n283 -->|Implements| n3
  n283 -->|Depends on| n115
  n286 -->|Implements| n18
  n286 -->|Depends on| n245
  n287 -->|Chooses| n291
  n287 -->|In| n12
  n287 -->|In| n28
  n287 -->|Serves| n330
  n288 -->|Implements| n13
  n288 -->|Uses| n231
  n288 -->|Depends on| n18
  n288 -->|Depends on| n109
  n289 -->|Chooses| n288
  n289 -->|In| n12
  n289 -->|In| n28
  n289 -->|Serves| n330
  n291 -->|Implements| n25
  n291 -->|Uses| n235
  n291 -->|Uses| n232
  n291 -->|Uses| n223
  n291 -->|Uses| n218
  n291 -->|Depends on| n213
  n292 -->|Serves| n329
  n292 -->|Applied by| n140
  n292 -->|Applied by| n88
  n293 -->|Serves| n336
  n293 -->|Applied by| n240
  n294 -->|Serves| n336
  n294 -->|Applied by| n140
  n294 -->|Applied by| n151
  n295 -->|Serves| n338
  n295 -->|Applied by| n521
  n295 -->|Applied by| n522
  n296 -->|Serves| n336
  n296 -->|Applied by| n146
  n296 -->|Applied by| n148
  n297 -->|Serves| n329
  n297 -->|Applied by| n83
  n297 -->|Applied by| n119
  n298 -->|Serves| n329
  n298 -->|Applied by| n29
  n298 -->|Applied by| n22
  n298 -->|Applied by| n14
  n298 -->|Applied by| n11
  n299 -->|Serves| n338
  n299 -->|Applied by| n522
  n299 -->|Applied by| n586
  n300 -->|Serves| n336
  n300 -->|Applied by| n140
  n300 -->|Applied by| n587
  n301 -->|Serves| n329
  n301 -->|Applied by| n570
  n302 -->|Serves| n329
  n302 -->|Applied by| n76
  n302 -->|Applied by| n168
  n302 -->|Applied by| n502
  n302 -->|Applied by| n499
  n303 -->|Serves| n329
  n303 -->|Applied by| n162
  n303 -->|Applied by| n30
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
  n309 -->|Applied by| n567
  n310 -->|Serves| n336
  n310 -->|Applied by| n579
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
  n312 -->|Applied by| n587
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
  n315 -->|Applied by| n273
  n315 -->|Applied by| n274
  n315 -->|Applied by| n76
  n315 -->|Applied by| n151
  n315 -->|Applied by| n88
  n316 -->|Serves| n329
  n316 -->|Applied by| n251
  n316 -->|Applied by| n559
  n316 -->|Applied by| n548
  n316 -->|Applied by| n508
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
  n319 -->|Applied by| n560
  n319 -->|Applied by| n557
  n319 -->|Applied by| n517
  n319 -->|Applied by| n516
  n320 -->|Serves| n329
  n320 -->|Applied by| n99
  n320 -->|Applied by| n93
  n320 -->|Applied by| n569
  n320 -->|Applied by| n574
  n320 -->|Applied by| n572
  n320 -->|Applied by| n540
  n320 -->|Applied by| n519
  n321 -->|Serves| n330
  n321 -->|Applied by| n265
  n321 -->|Applied by| n263
  n321 -->|Applied by| n252
  n321 -->|Applied by| n248
  n321 -->|Applied by| n287
  n321 -->|Applied by| n289
  n321 -->|Applied by| n241
  n321 -->|Applied by| n246
  n321 -->|Applied by| n483
  n321 -->|Applied by| n484
  n321 -->|Applied by| n490
  n321 -->|Applied by| n489
  n321 -->|Applied by| n487
  n321 -->|Applied by| n486
  n322 -->|Serves| n329
  n322 -->|Applied by| n76
  n322 -->|Applied by| n168
  n322 -->|Applied by| n494
  n322 -->|Applied by| n502
  n322 -->|Applied by| n505
  n323 -->|Serves| n329
  n323 -->|Applied by| n140
  n323 -->|Applied by| n167
  n324 -->|Serves| n329
  n324 -->|Applied by| n151
  n324 -->|Applied by| n505
  n325 -->|Serves| n329
  n325 -->|Applied by| n151
  n325 -->|Applied by| n165
  n325 -->|Applied by| n158
  n326 -->|Serves| n336
  n326 -->|Applied by| n587
  n326 -->|Applied by| n579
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
  n339 -->|Releases| n29
  n340 -->|Releases| n29
  n340 -->|Assembled by| n471
  n341 -->|Releases| n29
  n341 -->|Assembled by| n481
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
  n349 -->|Assembled by| n348
  n350 -->|Releases| n29
  n350 -->|Assembled by| n349
  n351 -->|Releases| n29
  n351 -->|Assembled by| n340
  n352 -->|Releases| n29
  n352 -->|Assembled by| n350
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
  n360 -->|Assembled by| n359
  n361 -->|Releases| n29
  n361 -->|Assembled by| n360
  n362 -->|Releases| n29
  n362 -->|Assembled by| n351
  n363 -->|Releases| n29
  n363 -->|Assembled by| n361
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
  n371 -->|Assembled by| n370
  n372 -->|Releases| n29
  n372 -->|Assembled by| n371
  n373 -->|Releases| n29
  n373 -->|Assembled by| n362
  n374 -->|Releases| n29
  n374 -->|Assembled by| n372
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
  n382 -->|Assembled by| n381
  n383 -->|Releases| n29
  n383 -->|Assembled by| n382
  n384 -->|Releases| n29
  n384 -->|Assembled by| n373
  n385 -->|Releases| n29
  n385 -->|Assembled by| n383
  n386 -->|Releases| n29
  n386 -->|Assembled by| n385
  n387 -->|Releases| n29
  n387 -->|Assembled by| n386
  n388 -->|Releases| n29
  n388 -->|Assembled by| n387
  n389 -->|Releases| n29
  n389 -->|Assembled by| n384
  n390 -->|Releases| n29
  n390 -->|Assembled by| n389
  n391 -->|Releases| n29
  n391 -->|Assembled by| n390
  n392 -->|Releases| n29
  n392 -->|Assembled by| n391
  n393 -->|Releases| n29
  n393 -->|Assembled by| n392
  n394 -->|Releases| n29
  n394 -->|Assembled by| n339
  n395 -->|Releases| n29
  n395 -->|Assembled by| n393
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
  n403 -->|Assembled by| n402
  n404 -->|Releases| n29
  n404 -->|Assembled by| n403
  n405 -->|Releases| n29
  n405 -->|Assembled by| n394
  n406 -->|Releases| n29
  n406 -->|Assembled by| n404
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
  n414 -->|Assembled by| n413
  n415 -->|Releases| n29
  n415 -->|Assembled by| n414
  n416 -->|Releases| n29
  n416 -->|Assembled by| n405
  n417 -->|Releases| n29
  n417 -->|Assembled by| n415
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
  n425 -->|Assembled by| n424
  n426 -->|Releases| n29
  n426 -->|Assembled by| n425
  n427 -->|Releases| n29
  n427 -->|Assembled by| n416
  n428 -->|Releases| n29
  n428 -->|Assembled by| n426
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
  n436 -->|Assembled by| n435
  n437 -->|Releases| n29
  n437 -->|Assembled by| n436
  n438 -->|Releases| n29
  n438 -->|Assembled by| n427
  n439 -->|Releases| n29
  n439 -->|Assembled by| n437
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
  n447 -->|Assembled by| n446
  n448 -->|Releases| n29
  n448 -->|Assembled by| n447
  n449 -->|Releases| n29
  n449 -->|Assembled by| n438
  n450 -->|Releases| n29
  n450 -->|Assembled by| n448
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
  n458 -->|Assembled by| n457
  n459 -->|Releases| n29
  n459 -->|Assembled by| n458
  n460 -->|Releases| n29
  n460 -->|Assembled by| n449
  n461 -->|Releases| n29
  n461 -->|Assembled by| n459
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
  n469 -->|Assembled by| n468
  n470 -->|Releases| n29
  n470 -->|Assembled by| n469
  n471 -->|Releases| n29
  n471 -->|Assembled by| n460
  n472 -->|Releases| n29
  n472 -->|Assembled by| n470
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
  n480 -->|Releases| n29
  n480 -->|Assembled by| n479
  n481 -->|Releases| n29
  n481 -->|Assembled by| n480
  n482 -->|In| n28
  n482 -->|Serves| n330
  n483 -->|In| n12
  n483 -->|In| n28
  n483 -->|Serves| n330
  n484 -->|In| n12
  n484 -->|In| n28
  n484 -->|Serves| n330
  n485 -->|Serves| n329
  n485 -->|Applied by| n22
  n486 -->|In| n12
  n486 -->|In| n28
  n486 -->|Serves| n330
  n487 -->|In| n12
  n487 -->|In| n28
  n487 -->|Serves| n330
  n488 -->|Serves| n330
  n488 -->|Applied by| n483
  n488 -->|Applied by| n484
  n488 -->|Applied by| n490
  n488 -->|Applied by| n489
  n488 -->|Applied by| n487
  n488 -->|Applied by| n486
  n488 -->|Applied by| n482
  n489 -->|In| n12
  n489 -->|In| n28
  n489 -->|Serves| n330
  n490 -->|In| n12
  n490 -->|In| n28
  n490 -->|Serves| n330
  n491 -->|Verifies| n501
  n491 -->|Verifies| n509
  n491 -->|In| n28
  n491 -->|Depends on| n507
  n491 -->|Depends on| n500
  n491 -->|Depends on| n214
  n492 -->|Verifies| n140
  n492 -->|Verifies| n167
  n492 -->|Verifies| n138
  n492 -->|Verifies| n601
  n492 -->|In| n28
  n492 -->|Depends on| n140
  n492 -->|Depends on| n19
  n492 -->|Depends on| n138
  n492 -->|Depends on| n107
  n492 -->|Depends on| n493
  n492 -->|Depends on| n214
  n494 -->|Verifies| n140
  n494 -->|Verifies| n158
  n494 -->|Verifies| n162
  n494 -->|Verifies| n167
  n494 -->|Verifies| n148
  n494 -->|Verifies| n275
  n494 -->|Verifies| n288
  n494 -->|Verifies| n286
  n494 -->|Verifies| n258
  n494 -->|Verifies| n264
  n494 -->|Verifies| n249
  n494 -->|Verifies| n276
  n494 -->|In| n28
  n494 -->|Depends on| n140
  n494 -->|Depends on| n19
  n494 -->|Depends on| n3
  n494 -->|Depends on| n498
  n494 -->|Depends on| n214
  n495 -->|Verifies| n137
  n495 -->|Verifies| n234
  n495 -->|In| n28
  n495 -->|Depends on| n137
  n495 -->|Depends on| n234
  n495 -->|Depends on| n496
  n495 -->|Depends on| n214
  n497 -->|Verifies| n141
  n497 -->|Verifies| n147
  n497 -->|Verifies| n146
  n497 -->|Verifies| n160
  n497 -->|Verifies| n157
  n497 -->|In| n28
  n497 -->|Depends on| n141
  n497 -->|Depends on| n147
  n497 -->|Depends on| n146
  n497 -->|Depends on| n160
  n497 -->|Depends on| n157
  n497 -->|Depends on| n506
  n497 -->|Depends on| n214
  n501 -->|Implements| n507
  n501 -->|Depends on| n500
  n502 -->|Verifies| n89
  n502 -->|Verifies| n139
  n502 -->|Verifies| n165
  n502 -->|Verifies| n154
  n502 -->|Verifies| n153
  n502 -->|Verifies| n282
  n502 -->|In| n28
  n502 -->|Depends on| n89
  n502 -->|Depends on| n499
  n502 -->|Depends on| n110
  n502 -->|Depends on| n5
  n502 -->|Depends on| n17
  n502 -->|Depends on| n19
  n502 -->|Depends on| n114
  n502 -->|Depends on| n214
  n504 -->|Verifies| n149
  n504 -->|In| n28
  n504 -->|Depends on| n149
  n504 -->|Depends on| n503
  n504 -->|Depends on| n214
  n505 -->|Verifies| n151
  n505 -->|In| n28
  n505 -->|Depends on| n151
  n505 -->|Depends on| n140
  n505 -->|Depends on| n19
  n505 -->|Depends on| n3
  n505 -->|Depends on| n214
  n508 -->|Chooses| n509
  n508 -->|Chooses| n501
  n508 -->|In| n28
  n509 -->|Implements| n507
  n509 -->|Depends on| n500
  n510 -->|Serves| n329
  n510 -->|Part of| n566
  n510 -->|Depends on| n19
  n510 -->|Depends on| n110
  n510 -->|Depends on| n114
  n510 -->|Depends on| n533
  n510 -->|Depends on| n524
  n510 -->|Depends on| n600
  n510 -->|Depends on| n561
  n511 -->|Verifies| n510
  n511 -->|In| n28
  n511 -->|Depends on| n510
  n511 -->|Depends on| n20
  n511 -->|Depends on| n114
  n511 -->|Depends on| n533
  n511 -->|Depends on| n512
  n511 -->|Depends on| n600
  n511 -->|Depends on| n214
  n513 -->|Serves| n329
  n513 -->|Part of| n566
  n513 -->|Depends on| n565
  n513 -->|Depends on| n537
  n513 -->|Depends on| n561
  n514 -->|Serves| n329
  n515 -->|Serves| n329
  n516 -->|In| n24
  n517 -->|In| n12
  n518 -->|Serves| n329
  n519 -->|Checks| n524
  n519 -->|Run by| n101
  n519 -->|Signed by| n538
  n520 -->|Checks| n524
  n520 -->|Run by| n84
  n520 -->|Signed by| n538
  n520 -->|Verifies| n242
  n520 -->|Verifies| n244
  n520 -->|Verifies| n243
  n520 -->|Verifies| n266
  n520 -->|Verifies| n267
  n520 -->|Verifies| n268
  n520 -->|Verifies| n283
  n520 -->|Verifies| n272
  n520 -->|Verifies| n271
  n520 -->|Verifies| n281
  n521 -->|Chooses| n547
  n521 -->|Chooses| n546
  n521 -->|In| n12
  n521 -->|In| n24
  n521 -->|Serves| n329
  n522 -->|In| n12
  n522 -->|Serves| n329
  n523 -->|Serves| n329
  n524 -->|Produced by| n29
  n525 -->|Serves| n329
  n526 -->|Serves| n329
  n527 -->|Its obligations| n526
  n527 -->|Its obligations| n535
  n527 -->|Its obligations| n514
  n527 -->|Its obligations| n518
  n527 -->|Its obligations| n515
  n527 -->|Its obligations| n525
  n527 -->|Its obligations| n523
  n530 -->|Checks| n528
  n530 -->|Run by| n542
  n530 -->|Signed by| n538
  n532 -->|Serves| n329
  n534 -->|Ships| n564
  n534 -->|Requires| n536
  n534 -->|Requires| n549
  n534 -->|Programs assembled for| n12
  n534 -->|Follows the policy| n539
  n535 -->|Serves| n329
  n536 -->|Signed by| n538
  n536 -->|Verifies| n545
  n539 -->|Its obligations| n526
  n539 -->|Its obligations| n515
  n540 -->|Ships| n524
  n540 -->|Ships| n528
  n540 -->|Deployed by| n76
  n540 -->|Programs assembled for| n12
  n540 -->|Follows the policy| n527
  n541 -->|Verifies| n542
  n541 -->|Verifies| n532
  n541 -->|In| n28
  n541 -->|Depends on| n542
  n541 -->|Depends on| n528
  n541 -->|Depends on| n532
  n541 -->|Depends on| n561
  n541 -->|Depends on| n531
  n541 -->|Depends on| n214
  n542 -->|Serves| n329
  n542 -->|Part of| n566
  n542 -->|Depends on| n528
  n542 -->|Depends on| n210
  n542 -->|Depends on| n532
  n542 -->|Depends on| n529
  n542 -->|Depends on| n561
  n543 -->|Verifies| n547
  n543 -->|Verifies| n546
  n543 -->|In| n28
  n543 -->|Depends on| n565
  n543 -->|Depends on| n537
  n543 -->|Depends on| n553
  n543 -->|Depends on| n110
  n543 -->|Depends on| n114
  n543 -->|Depends on| n284
  n543 -->|Depends on| n550
  n543 -->|Depends on| n214
  n545 -->|Depends on| n544
  n546 -->|Serves| n329
  n546 -->|Depends on| n110
  n546 -->|Depends on| n112
  n546 -->|Depends on| n114
  n546 -->|Depends on| n115
  n546 -->|Depends on| n284
  n546 -->|Depends on| n553
  n547 -->|Serves| n329
  n547 -->|Depends on| n565
  n547 -->|Depends on| n537
  n547 -->|Depends on| n550
  n547 -->|Depends on| n110
  n547 -->|Depends on| n553
  n548 -->|Chooses| n547
  n548 -->|Chooses| n546
  n548 -->|In| n28
  n549 -->|Signed by| n538
  n551 -->|Runs elsewhere| n534
  n551 -->|Its writer's settings| n550
  n552 -->|Serves| n329
  n552 -->|Part of| n566
  n552 -->|Depends on| n565
  n552 -->|Depends on| n537
  n552 -->|Depends on| n561
  n554 -->|Run by| n552
  n554 -->|Signed by| n538
  n556 -->|Requires| n554
  n556 -->|Deployed by| n513
  n556 -->|Programs assembled for| n12
  n556 -->|Follows the policy| n562
  n557 -->|In| n12
  n557 -->|In| n24
  n558 -->|Ships| n551
  n559 -->|In| n28
  n560 -->|In| n12
  n560 -->|In| n24
  n561 -->|Written in| n210
  n562 -->|Its obligations| n526
  n562 -->|Its obligations| n515
  n562 -->|Its obligations| n523
  n563 -->|Verifies| n552
  n563 -->|Verifies| n513
  n563 -->|In| n28
  n563 -->|Depends on| n552
  n563 -->|Depends on| n513
  n563 -->|Depends on| n565
  n563 -->|Depends on| n537
  n563 -->|Depends on| n555
  n563 -->|Depends on| n561
  n563 -->|Depends on| n214
  n566 -->|Deployed in| n12
  n567 -->|Chooses| n545
  n567 -->|In| n12
  n567 -->|In| n24
  n569 -->|Serves| n329
  n569 -->|Depends on| n110
  n569 -->|Depends on| n574
  n569 -->|Depends on| n5
  n569 -->|Depends on| n17
  n569 -->|Depends on| n8
  n569 -->|Depends on| n146
  n570 -->|In| n12
  n570 -->|In| n28
  n570 -->|Serves| n329
  n571 -->|Serves| n329
  n571 -->|Depends on| n114
  n571 -->|Depends on| n158
  n571 -->|Depends on| n110
  n571 -->|Depends on| n171
  n571 -->|Depends on| n5
  n571 -->|Depends on| n17
  n572 -->|Refines| n329
  n573 -->|Accepts| n572
  n579 -->|Serves| n329
  n579 -->|Depends on| n111
  n579 -->|Depends on| n207
  n583 -->|Written in| n210
  n584 -->|Serves| n329
  n584 -->|Applied by| n587
  n584 -->|Applied by| n25
  n585 -->|Serves| n329
  n585 -->|Applied by| n587
  n585 -->|Applied by| n579
  n585 -->|Applied by| n25
  n586 -->|In| n12
  n586 -->|In| n28
  n586 -->|Serves| n329
  n587 -->|Serves| n329
  n587 -->|Serves| n336
  n587 -->|Depends on| n25
  n587 -->|Depends on| n580
  n587 -->|Depends on| n583
  n587 -->|Depends on| n581
  n587 -->|Depends on| n582
  n587 -->|Depends on| n575
  n587 -->|Depends on| n5
  n587 -->|Depends on| n9
  n587 -->|Depends on| n23
  n587 -->|Depends on| n110
  n587 -->|Depends on| n17
  n587 -->|Depends on| n8
  n588 -->|Defined by| n591
  n588 -->|Read in| n594
  n588 -->|Depends on| n591
  n589 -->|Defined by| n591
  n589 -->|Read in| n594
  n589 -->|Depends on| n591
  n590 -->|Defined by| n591
  n590 -->|Read in| n594
  n590 -->|Depends on| n591
  n590 -->|Depends on| n594
  n592 -->|Defined by| n591
  n592 -->|Read in| n594
  n592 -->|Depends on| n591
  n592 -->|Depends on| n590
  n593 -->|Defined by| n591
  n593 -->|Read in| n594
  n593 -->|Depends on| n591
  n593 -->|Depends on| n597
  n593 -->|Depends on| n590
  n594 -->|Defined by| n591
  n594 -->|Read by| n587
  n594 -->|Uses| n222
  n595 -->|Serves| n329
  n595 -->|Depends on| n598
  n595 -->|Depends on| n591
  n595 -->|Depends on| n596
  n595 -->|Depends on| n207
  n599 -->|Serves| n329
  n599 -->|Depends on| n591
  n599 -->|Depends on| n597
  n599 -->|Depends on| n110
  n599 -->|Depends on| n589
  n599 -->|Depends on| n590
  n599 -->|Depends on| n592
  n599 -->|Depends on| n588
  n599 -->|Depends on| n593
  n599 -->|Depends on| n17
  n599 -->|Depends on| n18
  n599 -->|Depends on| n207
  n601 -->|Serves| n329
  n601 -->|Depends on| n107
  n601 -->|Depends on| n600
  n601 -->|Depends on| n113
  n601 -->|Depends on| n115
  n601 -->|Depends on| n17
  n601 -->|Depends on| n18
  n601 -->|Depends on| n207
  n22 -.->|Depends on| n18
  n578 -.->|Depends on| n580
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
