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
    n48["Evidence brought back<br/><small>Scenario</small>"]:::held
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
    n72["A Terraform module is checked<br/><small>Scenario</small>"]:::held
    n73["Terraform modules to check<br/><small>Decision</small>"]:::neutral
    n74["A value amended<br/><small>Scenario</small>"]:::held
    n75["Views asked of the example<br/><small>Decision</small>"]:::neutral
  end
  subgraph commands["Trame · Commands"]
    n76["The add-ons of a command the engine keeps<br/><small>Function</small>"]:::held
    n77["Advance<br/><small>Entry point</small>"]:::held
    n78["Amend<br/><small>Entry point</small>"]:::held
    n79["An amendment prepared<br/><small>Function</small>"]:::held
    n80["Assemble a component<br/><small>Entry point</small>"]:::held
    n81["Assembler<br/><small>Function</small>"]:::held
    n82["Audit the packages<br/><small>Entry point</small>"]:::held
    n83["A command of the project, or a view<br/><small>Entry point</small>"]:::held
    n84["Deliver<br/><small>Entry point</small>"]:::held
    n85["Ask the machine<br/><small>Entry point</small>"]:::held
    n86["Evidence brought back<br/><small>Function</small>"]:::held
    n87["Evidence given<br/><small>Function</small>"]:::held
    n88["Rewriting an example<br/><small>Function</small>"]:::held
    n89["Examples<br/><small>Entry point</small>"]:::held
    n90["Help<br/><small>Entry point</small>"]:::held
    n91["Start a project<br/><small>Entry point</small>"]:::held
    n92["Preparation<br/><small>Function</small>"]:::held
    n93["The project's commands<br/><small>Function</small>"]:::held
    n94["The project's page<br/><small>Function</small>"]:::held
    n95["Publish<br/><small>Entry point</small>"]:::held
    n96["Record evidence<br/><small>Entry point</small>"]:::held
    n97["A module of references<br/><small>Function</small>"]:::held
    n98["Fill the registry<br/><small>Entry point</small>"]:::held
    n99["Release a version<br/><small>Entry point</small>"]:::held
    n100["Render a view<br/><small>Function</small>"]:::held
    n101["Run a component<br/><small>Entry point</small>"]:::held
    n102["Ship<br/><small>Entry point</small>"]:::held
    n103["What a project takes, written<br/><small>Function</small>"]:::held
    n104["Test the laws<br/><small>Entry point</small>"]:::held
    n105["Upgrade<br/><small>Entry point</small>"]:::held
    n106["Write the manifest<br/><small>Entry point</small>"]:::held
  end
  subgraph conventions["Trame · Conventions"]
    n107["How an amendment is named<br/><small>Decision</small>"]:::neutral
    n108["Default rank<br/><small>Decision</small>"]:::neutral
    n109["Documentation comment<br/><small>Decision</small>"]:::neutral
    n110["The frozen API<br/><small>Standard</small>"]:::neutral
    n111["The commands the engine keeps<br/><small>Decision</small>"]:::neutral
    n112["The language's names<br/><small>Decision</small>"]:::neutral
    n113["Project layout<br/><small>Decision</small>"]:::neutral
    n114["The prelude's public API<br/><small>Decision</small>"]:::neutral
    n115["How a project starts<br/><small>Decision</small>"]:::neutral
    n116["Names of steps<br/><small>Decision</small>"]:::neutral
    n117["Trame's commands<br/><small>Standard</small>"]:::neutral
    n118["Trame's environment<br/><small>Standard</small>"]:::neutral
    n119["Order of the view groups<br/><small>Decision</small>"]:::neutral
    n120["What a project takes<br/><small>Decision</small>"]:::neutral
  end
  subgraph delivery["Trame · Delivery"]
    n121["How a bundle is led<br/><small>Decision</small>"]:::neutral
    n122["Style of a delivered page<br/><small>Syntax element</small>"]:::held
    n123["The names a bundle is led by<br/><small>Function</small>"]:::held
  end
  subgraph doctor["Trame · Doctor"]
    n124["Asking<br/><small>Function</small>"]:::held
    n125["The clock gives the day<br/><small>Implementation</small>"]:::held
    n126["What the doctor writes, runs and waits for<br/><small>Decision</small>"]:::neutral
    n127["What the engine needs of the machine<br/><small>Port</small>"]:::neutral
    n128["What the engine asks the machine<br/><small>Technical choice</small>"]:::held
    n129["A file written is read back<br/><small>Implementation</small>"]:::held
    n130["The installer installs what a manifest names and writes its lockfile<br/><small>Implementation</small>"]:::held
    n131["A program runs with the engine's loader, and prints what it says<br/><small>Implementation</small>"]:::held
    n132["The registry answers about the packages<br/><small>Implementation</small>"]:::held
    n133["A run is kept, and given back until a file it read changes<br/><small>Implementation</small>"]:::held
    n134["A server listens on a port the system gives<br/><small>Implementation</small>"]:::held
    n135["The time passes<br/><small>Implementation</small>"]:::held
    n136["A directory copied is the same as the original<br/><small>Implementation</small>"]:::held
  end
  subgraph documents["Trame · Documents"]
    n137["Documents written in the library's language<br/><small>Technical choice</small>"]:::held
    n138["Settings of the documents<br/><small>Decision</small>"]:::neutral
    n139["The punctuation is the language's<br/><small>Architecture decision</small>"]:::held
    n140["Visible text<br/><small>Function</small>"]:::held
  end
  subgraph engine["Trame · Engine"]
    n141["Assembly<br/><small>Function</small>"]:::held
    n142["Compilation API<br/><small>Function</small>"]:::held
    n143["Compiler<br/><small>Function</small>"]:::held
    n144["Cycles<br/><small>Function</small>"]:::held
    n145["Date bundle<br/><small>Function</small>"]:::held
    n146["Files an editor leaves<br/><small>Decision</small>"]:::neutral
    n147["The fingerprint of an engine<br/><small>Function</small>"]:::held
    n148["Length of a fingerprint<br/><small>Decision</small>"]:::neutral
    n149["Fingerprints<br/><small>Function</small>"]:::held
    n150["Pseudo-random generator<br/><small>Function</small>"]:::held
    n151["Graph<br/><small>Function</small>"]:::held
    n152["Judged harder<br/><small>Function</small>"]:::held
    n153["What tells a project's runs apart<br/><small>Decision</small>"]:::neutral
    n154["Laws<br/><small>Function</small>"]:::held
    n155["The laws are requirements<br/><small>Architecture decision</small>"]:::held
    n156["Lock<br/><small>Function</small>"]:::held
    n157["Machine outputs<br/><small>Function</small>"]:::held
    n158["The days of history a page offers<br/><small>Decision</small>"]:::neutral
    n159["Payload<br/><small>Function</small>"]:::held
    n160["Positions<br/><small>Function</small>"]:::held
    n161["Project<br/><small>Function</small>"]:::held
    n162["The runs of a project<br/><small>Function</small>"]:::held
    n163["References<br/><small>Function</small>"]:::held
    n164["A shipment's pipeline<br/><small>Function</small>"]:::held
    n165["Static reading<br/><small>Function</small>"]:::held
    n166["The language receives the graph's values<br/><small>Architecture decision</small>"]:::held
    n167["Options of the static reading<br/><small>Decision</small>"]:::neutral
    n168["Views<br/><small>Function</small>"]:::held
    n169["Watching a project<br/><small>Function</small>"]:::held
    n170["Wiring<br/><small>Function</small>"]:::held
  end
  subgraph generations["Trame · Generations"]
    n171["Accept a candidate<br/><small>Requirement</small>"]:::held
    n172["What a candidate needs to be accepted<br/><small>Acceptance criteria</small>"]:::held
    n173["What an advance assembles<br/><small>Decision</small>"]:::neutral
    n174["The engine a project runs<br/><small>Decision</small>"]:::neutral
    n175["Generations that share the language<br/><small>Decision</small>"]:::neutral
    n176["Records of the releases<br/><small>Function</small>"]:::held
    n177["Releases of the engine<br/><small>Decision</small>"]:::neutral
  end
  subgraph languages["Trame · Languages"]
    n178["Drivers<br/><small>Function</small>"]:::held
    n179["What a writer writes is read back before it is written<br/><small>Architecture decision</small>"]:::held
  end
  subgraph laws["Trame · Laws"]
    n180["Answers without crashing<br/><small>Requirement</small>"]:::held
    n181["Criteria of the answers without crashing<br/><small>Acceptance criteria</small>"]:::held
    n182["A blocking hole has an owner<br/><small>Requirement</small>"]:::held
    n183["Criteria of the owner of a blocking hole<br/><small>Acceptance criteria</small>"]:::held
    n184["The resolution returns only what it is given<br/><small>Requirement</small>"]:::held
    n185["Criteria of the closed resolution<br/><small>Acceptance criteria</small>"]:::held
    n186["Complete declaration<br/><small>Requirement</small>"]:::held
    n187["Criteria of the complete declaration<br/><small>Acceptance criteria</small>"]:::held
    n188["Complete declaration of a view<br/><small>Requirement</small>"]:::held
    n189["Criteria of the declaration of a view<br/><small>Acceptance criteria</small>"]:::held
    n190["A hole says what is wrong by its code<br/><small>Requirement</small>"]:::held
    n191["Criteria of the code of a hole<br/><small>Acceptance criteria</small>"]:::held
    n192["Produces only the intermediate format<br/><small>Requirement</small>"]:::held
    n193["Criteria of the intermediate format<br/><small>Acceptance criteria</small>"]:::held
    n194["The resolution does not depend on the order<br/><small>Requirement</small>"]:::held
    n195["Criteria of the resolution in any order<br/><small>Acceptance criteria</small>"]:::held
    n196["Same input, same answer<br/><small>Requirement</small>"]:::held
    n197["Criteria of the same answer<br/><small>Acceptance criteria</small>"]:::held
    n198["Kinds and views that can be trusted<br/><small>Goal</small>"]:::neutral
    n199["Without evidence, the status is unknown<br/><small>Requirement</small>"]:::held
    n200["Criteria of the status without evidence<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph libraries["Trame · Libraries"]
    n201["What belongs to a library<br/><small>Requirement</small>"]:::held
    n202["Criteria of what belongs to a library<br/><small>Acceptance criteria</small>"]:::held
    n203["Names of a library's releases<br/><small>Decision</small>"]:::neutral
    n204["A release is settled<br/><small>Requirement</small>"]:::held
    n205["Criteria of a settled release<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph messages["Trame · Messages"]
    n206["Messages of an advance<br/><small>Message catalog</small>"]:::neutral
    n207["Messages of the commands<br/><small>Message catalog</small>"]:::neutral
    n208["Messages of the compiler<br/><small>Message catalog</small>"]:::neutral
    n209["A catalog counts in its language<br/><small>Architecture decision</small>"]:::held
    n210["Messages of the drivers<br/><small>Message catalog</small>"]:::neutral
    n211["Words of Trame's views<br/><small>Message catalog</small>"]:::neutral
    n212["Words of the kinds<br/><small>Message catalog</small>"]:::neutral
    n213["Language<br/><small>Decision</small>"]:::neutral
    n214["Messages of the laws<br/><small>Message catalog</small>"]:::neutral
    n215["Messages of the outputs<br/><small>Message catalog</small>"]:::neutral
    n216["Messages of the platform<br/><small>Message catalog</small>"]:::neutral
    n217["Messages of the scenarios<br/><small>Message catalog</small>"]:::neutral
    n218["Messages of the views<br/><small>Message catalog</small>"]:::neutral
    n219["Words of the views<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Trame · Packages"]
    n220["Grammar of Bash<br/><small>Package</small>"]:::unknown
    n221["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n222["Grammar of CSS<br/><small>Package</small>"]:::held
    n223["The renderers of documents<br/><small>Package</small>"]:::neutral
    n224["esbuild<br/><small>Package</small>"]:::held
    n225["The commands every project runs<br/><small>Package</small>"]:::neutral
    n226["Grammar of HCL<br/><small>Package</small>"]:::held
    n227["Grammar of HTML<br/><small>Package</small>"]:::held
    n228["The judgment<br/><small>Package</small>"]:::neutral
    n229["The questions of the machine<br/><small>Package</small>"]:::neutral
    n230["Types of Node.js<br/><small>Package</small>"]:::held
    n231["npm's lockfile<br/><small>Standard</small>"]:::neutral
    n232["Audit of the packages<br/><small>Decision</small>"]:::neutral
    n233["The people of the repository<br/><small>Package</small>"]:::neutral
    n234["The standard library<br/><small>Package</small>"]:::neutral
    n235["tsx<br/><small>Package</small>"]:::held
    n236["Grammar of TypeScript<br/><small>Package</small>"]:::held
    n237["TypeScript<br/><small>Package</small>"]:::held
    n238["Order of versions<br/><small>Function</small>"]:::held
    n239["web-tree-sitter<br/><small>Package</small>"]:::held
    n240["Grammar of YAML<br/><small>Package</small>"]:::unknown
  end
  subgraph page["Trame · The page"]
    n241["Bundle of the page<br/><small>Decision</small>"]:::neutral
    n242["How the engine makes a page<br/><small>Technical choice</small>"]:::held
    n243["The page's program<br/><small>Decision</small>"]:::neutral
    n244["The page is the library's<br/><small>Architecture decision</small>"]:::held
  end
  subgraph platform["Trame · Platform"]
    n245["Amendments go in the sources<br/><small>Technical choice</small>"]:::held
    n246["The TypeScript compiler reads the declarations<br/><small>Technical choice</small>"]:::held
    n247["System files, for reading<br/><small>Implementation</small>"]:::unknown
    n248["Trees on disk<br/><small>Implementation</small>"]:::unknown
    n249["System files, for writing<br/><small>Implementation</small>"]:::unknown
    n250["Where the engine's own files are<br/><small>Decision</small>"]:::neutral
    n251["The engine's own files sit beside its code<br/><small>Technical choice</small>"]:::held
    n252["esbuild<br/><small>Implementation</small>"]:::unknown
    n253["esbuild bundles the page's program<br/><small>Technical choice</small>"]:::unknown
    n254["Example process<br/><small>Function</small>"]:::held
    n255["Example project<br/><small>Decision</small>"]:::neutral
    n256["Scenarios write in memory, over the disk<br/><small>Technical choice</small>"]:::held
    n257["Scenarios run in memory<br/><small>Technical choice</small>"]:::held
    n258["Amendments in place<br/><small>Implementation</small>"]:::held
    n259["Lines shown on an exit in test<br/><small>Decision</small>"]:::neutral
    n260["Packages by their local path<br/><small>Implementation</small>"]:::neutral
    n261["Packages from the local registry<br/><small>Implementation</small>"]:::neutral
    n262["Where the local registry is<br/><small>Decision</small>"]:::neutral
    n263["Files in memory, over the disk<br/><small>Implementation</small>"]:::held
    n264["Temporary directories in memory<br/><small>Decision</small>"]:::neutral
    n265["Terminal in memory<br/><small>Function</small>"]:::held
    n266["Command line<br/><small>Implementation</small>"]:::held
    n267["SHA-256 hashes<br/><small>Implementation</small>"]:::held
    n268["On a machine, Node.js reads, writes and runs<br/><small>Technical choice</small>"]:::unknown
    n269["Node paths<br/><small>Implementation</small>"]:::held
    n270["NodePlatform<br/><small>Technical choice</small>"]:::held
    n271["Node process<br/><small>Implementation</small>"]:::unknown
    n272["Node programs<br/><small>Implementation</small>"]:::unknown
    n273["Node terminal<br/><small>Implementation</small>"]:::unknown
    n274["No installer in test<br/><small>Implementation</small>"]:::held
    n275["No registry in test<br/><small>Function</small>"]:::held
    n276["npm installs<br/><small>Implementation</small>"]:::unknown
    n277["npm's reports<br/><small>Implementation</small>"]:::unknown
    n278["Packages by their origin<br/><small>Implementation</small>"]:::held
    n279["Each package comes from where its reference says<br/><small>Technical choice</small>"]:::held
    n280["TypeScript compiler<br/><small>Implementation</small>"]:::held
    n281["Results kept in the process<br/><small>Implementation</small>"]:::held
    n282["A run is kept while what it reads is as it was<br/><small>Technical choice</small>"]:::held
    n283["Runs kept in the process<br/><small>Implementation</small>"]:::held
    n284["In the scenarios, runs are kept in the process<br/><small>Technical choice</small>"]:::held
    n285["On a machine, runs are kept on disk<br/><small>Technical choice</small>"]:::unknown
    n286["Runs kept on disk<br/><small>Implementation</small>"]:::unknown
    n287["Stopped clock<br/><small>Function</small>"]:::held
    n288["System clock<br/><small>Implementation</small>"]:::unknown
    n289["Day of the scenarios<br/><small>Decision</small>"]:::neutral
    n290["Time of the scenarios<br/><small>Decision</small>"]:::neutral
    n291["Trame's prelude<br/><small>Implementation</small>"]:::held
    n292["tree-sitter reads the bodies<br/><small>Technical choice</small>"]:::unknown
    n293["tsx loader<br/><small>Implementation</small>"]:::held
    n294["tsx runs TypeScript<br/><small>Technical choice</small>"]:::held
    n295["Runner of TypeScript<br/><small>Decision</small>"]:::neutral
    n296["tree-sitter in WebAssembly<br/><small>Implementation</small>"]:::unknown
  end
  subgraph principles["Trame · Principles"]
    n297["Who acts is declared<br/><small>Architecture decision</small>"]:::held
    n298["An amendment sits beside the value it changes<br/><small>Architecture decision</small>"]:::held
    n299["A change to a node is a claim<br/><small>Architecture decision</small>"]:::held
    n300["Trame runs the commands libraries offer<br/><small>Architecture decision</small>"]:::unknown
    n301["The data a product carries is a dataset<br/><small>Architecture decision</small>"]:::held
    n302["A product is delivered by a node of the graph<br/><small>Architecture decision</small>"]:::held
    n303["The engine: a graph like any product's<br/><small>Architecture decision</small>"]:::held
    n304["The engine is a provider, for Trame too<br/><small>Architecture decision</small>"]:::unknown
    n305["A literal in a body is an error<br/><small>Architecture decision</small>"]:::held
    n306["Evidence is sealed<br/><small>Architecture decision</small>"]:::held
    n307["Generations: frozen engines<br/><small>Architecture decision</small>"]:::held
    n308["The graph is written in TypeScript<br/><small>Architecture decision</small>"]:::held
    n309["The graph: the description of a product<br/><small>Architecture decision</small>"]:::held
    n310["The source carries the history<br/><small>Architecture decision</small>"]:::held
    n311["A key is made of its parts<br/><small>Architecture decision</small>"]:::held
    n312["A library is a Trame project, imported by path<br/><small>Architecture decision</small>"]:::held
    n313["A library is imported by its name<br/><small>Architecture decision</small>"]:::held
    n314["Every question of the machine is an add-on<br/><small>Architecture decision</small>"]:::unknown
    n315["Code holds no hidden decision<br/><small>Architecture decision</small>"]:::held
    n316["The prelude and the compiler know no kind of node<br/><small>Architecture decision</small>"]:::held
    n317["A literal in a kind or a view is an error<br/><small>Architecture decision</small>"]:::held
    n318["One output for each reader<br/><small>Architecture decision</small>"]:::held
    n319["The traversal API is the only way to read the graph<br/><small>Architecture decision</small>"]:::held
    n320["A package is used by its name<br/><small>Architecture decision</small>"]:::held
    n321["What a command does is played in memory first<br/><small>Architecture decision</small>"]:::held
    n322["The prelude: the runtime of the language<br/><small>Architecture decision</small>"]:::held
    n323["A run is kept while what it reads is as it was<br/><small>Architecture decision</small>"]:::unknown
    n324["Trame's SDLC runs with std's tooling<br/><small>Architecture decision</small>"]:::unknown
    n325["A version ships through the graph<br/><small>Architecture decision</small>"]:::unknown
    n326["A technology is chosen in one node<br/><small>Architecture decision</small>"]:::unknown
    n327["Trame builds Trame<br/><small>Architecture decision</small>"]:::held
    n328["An undecided value blocks; it does not crash<br/><small>Architecture decision</small>"]:::held
    n329["Without evidence, a status is unknown<br/><small>Architecture decision</small>"]:::held
    n330["Kinds and views: the vocabulary, as reviewed files<br/><small>Architecture decision</small>"]:::held
    n331["The words are in catalogs<br/><small>Architecture decision</small>"]:::held
  end
  subgraph product["Trame · Product"]
    n332["Candidate dates<br/><small>Decision</small>"]:::neutral
    n333["Claim sets<br/><small>Decision</small>"]:::neutral
    n334["A specification that runs<br/><small>Goal</small>"]:::neutral
    n335["A technology is changed in one node<br/><small>Goal</small>"]:::neutral
    n336["Nodes drawn per kind<br/><small>Decision</small>"]:::neutral
    n337["Owners drawn at random<br/><small>Decision</small>"]:::neutral
    n338["Values drawn by the laws<br/><small>Decision</small>"]:::neutral
    n339["Sort problems by severity<br/><small>Requirement</small>"]:::held
    n340["Criteria of the sort by severity<br/><small>Acceptance criteria</small>"]:::held
    n341["A single source of truth<br/><small>Goal</small>"]:::neutral
    n342["Values drawn by the laws of a structure<br/><small>Decision</small>"]:::neutral
    n343["What is generic is written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Trame · Releases"]
    n344["Generation 1<br/><small>Release</small>"]:::neutral
    n345["Generation 10<br/><small>Release</small>"]:::neutral
    n346["Generation 100<br/><small>Release</small>"]:::neutral
    n347["Generation 101<br/><small>Release</small>"]:::neutral
    n348["Generation 102<br/><small>Release</small>"]:::neutral
    n349["Generation 103<br/><small>Release</small>"]:::neutral
    n350["Generation 104<br/><small>Release</small>"]:::neutral
    n351["Generation 105<br/><small>Release</small>"]:::neutral
    n352["Generation 106<br/><small>Release</small>"]:::neutral
    n353["Generation 107<br/><small>Release</small>"]:::neutral
    n354["Generation 108<br/><small>Release</small>"]:::neutral
    n355["Generation 109<br/><small>Release</small>"]:::neutral
    n356["Generation 11<br/><small>Release</small>"]:::neutral
    n357["Generation 110<br/><small>Release</small>"]:::neutral
    n358["Generation 111<br/><small>Release</small>"]:::neutral
    n359["Generation 112<br/><small>Release</small>"]:::neutral
    n360["Generation 113<br/><small>Release</small>"]:::neutral
    n361["Generation 114<br/><small>Release</small>"]:::neutral
    n362["Generation 115<br/><small>Release</small>"]:::neutral
    n363["Generation 116<br/><small>Release</small>"]:::neutral
    n364["Generation 117<br/><small>Release</small>"]:::neutral
    n365["Generation 118<br/><small>Release</small>"]:::neutral
    n366["Generation 119<br/><small>Release</small>"]:::neutral
    n367["Generation 12<br/><small>Release</small>"]:::neutral
    n368["Generation 120<br/><small>Release</small>"]:::neutral
    n369["Generation 121<br/><small>Release</small>"]:::neutral
    n370["Generation 122<br/><small>Release</small>"]:::neutral
    n371["Generation 123<br/><small>Release</small>"]:::neutral
    n372["Generation 124<br/><small>Release</small>"]:::neutral
    n373["Generation 125<br/><small>Release</small>"]:::neutral
    n374["Generation 126<br/><small>Release</small>"]:::neutral
    n375["Generation 127<br/><small>Release</small>"]:::neutral
    n376["Generation 128<br/><small>Release</small>"]:::neutral
    n377["Generation 129<br/><small>Release</small>"]:::neutral
    n378["Generation 13<br/><small>Release</small>"]:::neutral
    n379["Generation 130<br/><small>Release</small>"]:::neutral
    n380["Generation 131<br/><small>Release</small>"]:::neutral
    n381["Generation 132<br/><small>Release</small>"]:::neutral
    n382["Generation 133<br/><small>Release</small>"]:::neutral
    n383["Generation 134<br/><small>Release</small>"]:::neutral
    n384["Generation 135<br/><small>Release</small>"]:::neutral
    n385["Generation 136<br/><small>Release</small>"]:::neutral
    n386["Generation 137<br/><small>Release</small>"]:::neutral
    n387["Generation 138<br/><small>Release</small>"]:::neutral
    n388["Generation 139<br/><small>Release</small>"]:::neutral
    n389["Generation 14<br/><small>Release</small>"]:::neutral
    n390["Generation 140<br/><small>Release</small>"]:::neutral
    n391["Generation 141<br/><small>Release</small>"]:::neutral
    n392["Generation 142<br/><small>Release</small>"]:::neutral
    n393["Generation 143<br/><small>Release</small>"]:::neutral
    n394["Generation 144<br/><small>Release</small>"]:::neutral
    n395["Generation 145<br/><small>Release</small>"]:::neutral
    n396["Generation 146<br/><small>Release</small>"]:::neutral
    n397["Generation 147<br/><small>Release</small>"]:::neutral
    n398["Generation 148<br/><small>Release</small>"]:::neutral
    n399["Generation 15<br/><small>Release</small>"]:::neutral
    n400["Generation 16<br/><small>Release</small>"]:::neutral
    n401["Generation 17<br/><small>Release</small>"]:::neutral
    n402["Generation 18<br/><small>Release</small>"]:::neutral
    n403["Generation 19<br/><small>Release</small>"]:::neutral
    n404["Generation 2<br/><small>Release</small>"]:::neutral
    n405["Generation 20<br/><small>Release</small>"]:::neutral
    n406["Generation 21<br/><small>Release</small>"]:::neutral
    n407["Generation 22<br/><small>Release</small>"]:::neutral
    n408["Generation 23<br/><small>Release</small>"]:::neutral
    n409["Generation 24<br/><small>Release</small>"]:::neutral
    n410["Generation 25<br/><small>Release</small>"]:::neutral
    n411["Generation 26<br/><small>Release</small>"]:::neutral
    n412["Generation 27<br/><small>Release</small>"]:::neutral
    n413["Generation 28<br/><small>Release</small>"]:::neutral
    n414["Generation 29<br/><small>Release</small>"]:::neutral
    n415["Generation 3<br/><small>Release</small>"]:::neutral
    n416["Generation 30<br/><small>Release</small>"]:::neutral
    n417["Generation 31<br/><small>Release</small>"]:::neutral
    n418["Generation 32<br/><small>Release</small>"]:::neutral
    n419["Generation 33<br/><small>Release</small>"]:::neutral
    n420["Generation 34<br/><small>Release</small>"]:::neutral
    n421["Generation 35<br/><small>Release</small>"]:::neutral
    n422["Generation 36<br/><small>Release</small>"]:::neutral
    n423["Generation 37<br/><small>Release</small>"]:::neutral
    n424["Generation 38<br/><small>Release</small>"]:::neutral
    n425["Generation 39<br/><small>Release</small>"]:::neutral
    n426["Generation 4<br/><small>Release</small>"]:::neutral
    n427["Generation 40<br/><small>Release</small>"]:::neutral
    n428["Generation 41<br/><small>Release</small>"]:::neutral
    n429["Generation 42<br/><small>Release</small>"]:::neutral
    n430["Generation 43<br/><small>Release</small>"]:::neutral
    n431["Generation 44<br/><small>Release</small>"]:::neutral
    n432["Generation 45<br/><small>Release</small>"]:::neutral
    n433["Generation 46<br/><small>Release</small>"]:::neutral
    n434["Generation 47<br/><small>Release</small>"]:::neutral
    n435["Generation 48<br/><small>Release</small>"]:::neutral
    n436["Generation 49<br/><small>Release</small>"]:::neutral
    n437["Generation 5<br/><small>Release</small>"]:::neutral
    n438["Generation 50<br/><small>Release</small>"]:::neutral
    n439["Generation 51<br/><small>Release</small>"]:::neutral
    n440["Generation 52<br/><small>Release</small>"]:::neutral
    n441["Generation 53<br/><small>Release</small>"]:::neutral
    n442["Generation 54<br/><small>Release</small>"]:::neutral
    n443["Generation 55<br/><small>Release</small>"]:::neutral
    n444["Generation 56<br/><small>Release</small>"]:::neutral
    n445["Generation 57<br/><small>Release</small>"]:::neutral
    n446["Generation 58<br/><small>Release</small>"]:::neutral
    n447["Generation 59<br/><small>Release</small>"]:::neutral
    n448["Generation 6<br/><small>Release</small>"]:::neutral
    n449["Generation 60<br/><small>Release</small>"]:::neutral
    n450["Generation 61<br/><small>Release</small>"]:::neutral
    n451["Generation 62<br/><small>Release</small>"]:::neutral
    n452["Generation 63<br/><small>Release</small>"]:::neutral
    n453["Generation 64<br/><small>Release</small>"]:::neutral
    n454["Generation 65<br/><small>Release</small>"]:::neutral
    n455["Generation 66<br/><small>Release</small>"]:::neutral
    n456["Generation 67<br/><small>Release</small>"]:::neutral
    n457["Generation 68<br/><small>Release</small>"]:::neutral
    n458["Generation 69<br/><small>Release</small>"]:::neutral
    n459["Generation 7<br/><small>Release</small>"]:::neutral
    n460["Generation 70<br/><small>Release</small>"]:::neutral
    n461["Generation 71<br/><small>Release</small>"]:::neutral
    n462["Generation 72<br/><small>Release</small>"]:::neutral
    n463["Generation 73<br/><small>Release</small>"]:::neutral
    n464["Generation 74<br/><small>Release</small>"]:::neutral
    n465["Generation 75<br/><small>Release</small>"]:::neutral
    n466["Generation 76<br/><small>Release</small>"]:::neutral
    n467["Generation 77<br/><small>Release</small>"]:::neutral
    n468["Generation 78<br/><small>Release</small>"]:::neutral
    n469["Generation 79<br/><small>Release</small>"]:::neutral
    n470["Generation 8<br/><small>Release</small>"]:::neutral
    n471["Generation 80<br/><small>Release</small>"]:::neutral
    n472["Generation 81<br/><small>Release</small>"]:::neutral
    n473["Generation 82<br/><small>Release</small>"]:::neutral
    n474["Generation 83<br/><small>Release</small>"]:::neutral
    n475["Generation 84<br/><small>Release</small>"]:::neutral
    n476["Generation 85<br/><small>Release</small>"]:::neutral
    n477["Generation 86<br/><small>Release</small>"]:::neutral
    n478["Generation 87<br/><small>Release</small>"]:::neutral
    n479["Generation 88<br/><small>Release</small>"]:::neutral
    n480["Generation 89<br/><small>Release</small>"]:::neutral
    n481["Generation 9<br/><small>Release</small>"]:::neutral
    n482["Generation 90<br/><small>Release</small>"]:::neutral
    n483["Generation 91<br/><small>Release</small>"]:::neutral
    n484["Generation 92<br/><small>Release</small>"]:::neutral
    n485["Generation 93<br/><small>Release</small>"]:::neutral
    n486["Generation 94<br/><small>Release</small>"]:::neutral
    n487["Generation 95<br/><small>Release</small>"]:::neutral
    n488["Generation 96<br/><small>Release</small>"]:::neutral
    n489["Generation 97<br/><small>Release</small>"]:::neutral
    n490["Generation 98<br/><small>Release</small>"]:::neutral
    n491["Generation 99<br/><small>Release</small>"]:::neutral
  end
  subgraph rendering["Trame · Rendering"]
    n492["The formats of a command's documents<br/><small>Technical choice</small>"]:::held
    n493["Documents in Markdown<br/><small>Technical choice</small>"]:::held
    n494["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n495["Kinds and views say what; renderers say how<br/><small>Architecture decision</small>"]:::held
    n496["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n497["The page in HTML<br/><small>Technical choice</small>"]:::held
    n498["Trame's documents, rendered by the library of documents<br/><small>Architecture decision</small>"]:::held
    n499["Figures in the terminal, as text<br/><small>Technical choice</small>"]:::held
    n500["The terminal in plain text<br/><small>Technical choice</small>"]:::held
  end
  subgraph scenarios["Trame · Scenarios"]
    n501["Add-ons, in the order chosen<br/><small>Scenario</small>"]:::held
    n502["A body amended runs amended<br/><small>Scenario</small>"]:::held
    n503["A day an amendment of a body is in force<br/><small>Decision</small>"]:::neutral
    n504["The described engine compiles the example<br/><small>Scenario</small>"]:::held
    n505["The documents write in the decided language<br/><small>Scenario</small>"]:::held
    n506["How the documents write what they show, checked<br/><small>Decision</small>"]:::neutral
    n507["EngineReckons<br/><small>Scenario</small>"]:::held
    n508["Shape of the example<br/><small>Decision</small>"]:::neutral
    n509["Expected differences on the example<br/><small>Decision</small>"]:::neutral
    n510["The names the sample add-ons give, and the order a choice gives them in: the second first.<br/><small>Decision</small>"]:::neutral
    n511["The first sample add-on<br/><small>Function</small>"]:::held
    n512["The graph as before<br/><small>Scenario</small>"]:::held
    n513["What the scenario of the judgment answers<br/><small>Decision</small>"]:::neutral
    n514["A project judges harder, never softer<br/><small>Scenario</small>"]:::held
    n515["The laws of the kinds hold<br/><small>Scenario</small>"]:::held
    n516["What the engine's reckoning is checked with<br/><small>Decision</small>"]:::neutral
    n517["A sample extension point<br/><small>Port</small>"]:::neutral
    n518["The sample add-ons, second first<br/><small>Technical choice</small>"]:::held
    n519["The second sample add-on<br/><small>Function</small>"]:::held
  end
  subgraph sdlc["Trame · SDLC"]
    n520["Advance<br/><small>Entry point</small>"]:::held
    n521["A generation advanced in one command<br/><small>Scenario</small>"]:::held
    n522["Who advances, and what changes<br/><small>Decision</small>"]:::neutral
    n523["Set the repository's settings<br/><small>Entry point</small>"]:::held
    n524["The decisions of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n525["The rules of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n526["GitHub merges once it holds, asked in a session<br/><small>Technical choice</small>"]:::unknown
    n527["GitHub merges once it holds, asked by its command line<br/><small>Technical choice</small>"]:::unknown
    n528["The candidate is checked by programs<br/><small>Obligation</small>"]:::neutral
    n529["The candidate plays the laws<br/><small>Check</small>"]:::unknown
    n530["The candidate runs on the machine<br/><small>Check</small>"]:::unknown
    n531["The commands Trame takes from std<br/><small>Technical choice</small>"]:::held
    n532["The commands Trame takes from libs/commands<br/><small>Technical choice</small>"]:::unknown
    n533["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n534["The candidate engine<br/><small>Artefact</small>"]:::unknown
    n535["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n536["The engine is verified<br/><small>Obligation</small>"]:::neutral
    n537["How a generation is made<br/><small>Policy</small>"]:::neutral
    n538["The graph page<br/><small>Artefact</small>"]:::unknown
    n539["How the graph page is opened<br/><small>Decision</small>"]:::neutral
    n540["The graph page opens<br/><small>Check</small>"]:::unknown
    n541["What the scenario of the graph page shows<br/><small>Decision</small>"]:::neutral
    n542["What the graph page is asked<br/><small>Function</small>"]:::held
    n543["How a generation advances<br/><small>Decision</small>"]:::neutral
    n544["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n545["The language serves what it says<br/><small>Obligation</small>"]:::neutral
    n546["The machine has what Trame needs<br/><small>Check</small>"]:::unknown
    n547["How the repository merges into main<br/><small>Decision</small>"]:::neutral
    n548["Trame's maintainers<br/><small>Role</small>"]:::neutral
    n549["How a change merges<br/><small>Policy</small>"]:::neutral
    n550["The next generation<br/><small>Shipment</small>"]:::unknown
    n551["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
    n552["Open the graph page<br/><small>Entry point</small>"]:::held
    n553["Trame's settings, as std's commands read them<br/><small>Scenario</small>"]:::held
    n554["The machines Trame runs on<br/><small>Decision</small>"]:::neutral
    n555["What the machine runs, for Trame<br/><small>Function</small>"]:::unknown
    n556["How a version is carried across Trame's repository<br/><small>Function</small>"]:::held
    n557["How Trame's pull requests are opened<br/><small>Function</small>"]:::held
    n558["Trame's settings in the scenarios<br/><small>Technical choice</small>"]:::held
    n559["trame plan runs in the engine<br/><small>Check</small>"]:::unknown
    n560["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n561["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n562["Read the repository's settings<br/><small>Entry point</small>"]:::held
    n563["The repository's projects<br/><small>Decision</small>"]:::neutral
    n564["The repository is read from GitHub<br/><small>Check</small>"]:::unknown
    n565["The repository left by hand, in the scenario<br/><small>Decision</small>"]:::neutral
    n566["The repository as decided<br/><small>Shipment</small>"]:::unknown
    n567["The repository's work on a machine<br/><small>Technical choice</small>"]:::unknown
    n568["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n569["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n570["The SDLC on the machine<br/><small>Technical choice</small>"]:::unknown
    n571["What the programs of Trame's SDLC say<br/><small>Message catalog</small>"]:::neutral
    n572["How the repository is set<br/><small>Policy</small>"]:::neutral
    n573["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
    n574["The engine<br/><small>Artefact</small>"]:::unknown
    n575["Trame's repository<br/><small>Decision</small>"]:::neutral
    n576["Trame's SDLC<br/><small>Component</small>"]:::neutral
    n577["What the machine must also have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph shipping["Trame · Shipping"]
    n578["The fingerprint of a program<br/><small>Decision</small>"]:::neutral
    n579["Evidence of the SDLC<br/><small>Function</small>"]:::held
    n580["Evidence sealed by attribution<br/><small>Technical choice</small>"]:::held
    n581["The plan of a run elsewhere<br/><small>Function</small>"]:::held
    n582["Ship only what holds<br/><small>Requirement</small>"]:::held
    n583["Criteria of shipping only what holds<br/><small>Acceptance criteria</small>"]:::held
    n584["Where the SDLC's evidence is kept<br/><small>Decision</small>"]:::neutral
  end
  subgraph standards["Trame · Standards"]
    n585["tree-sitter API<br/><small>Standard</small>"]:::neutral
    n586["TypeScript compiler API<br/><small>Standard</small>"]:::neutral
  end
  subgraph syntax["Trame · Syntax"]
    n587["What the engine's analyses answer<br/><small>Decision</small>"]:::neutral
    n588["What a check answered by a query reads<br/><small>Decision</small>"]:::neutral
    n589["Checks of a body<br/><small>Function</small>"]:::held
    n590["Captures<br/><small>Standard</small>"]:::neutral
    n591["Categories of literals<br/><small>Decision</small>"]:::neutral
    n592["How a literal is shown<br/><small>Decision</small>"]:::neutral
    n593["Roles of a literal<br/><small>Message catalog</small>"]:::neutral
    n594["tree-sitter says what it keeps aside<br/><small>Architecture decision</small>"]:::held
    n595["Every language is read alike, with tree-sitter<br/><small>Architecture decision</small>"]:::held
    n596["std's languages, read by the engine<br/><small>Technical choice</small>"]:::held
    n597["Syntax reader<br/><small>Function</small>"]:::held
  end
  subgraph terraform["Trame · Terraform"]
    n598["Attribute<br/><small>Syntax element</small>"]:::held
    n599["Comment<br/><small>Syntax element</small>"]:::held
    n600["Text<br/><small>Syntax element</small>"]:::held
    n601["HCL<br/><small>Standard</small>"]:::neutral
    n602["Value<br/><small>Syntax element</small>"]:::held
    n603["Module call<br/><small>Syntax element</small>"]:::held
    n604["Terraform<br/><small>Language</small>"]:::held
    n605["Checks of a Terraform module<br/><small>Function</small>"]:::held
    n606["What Terraform's resources may do<br/><small>Decision</small>"]:::neutral
    n607["Terraform modules<br/><small>Standard</small>"]:::neutral
    n608["Terraform's types<br/><small>Standard</small>"]:::neutral
    n609["Terraform writer<br/><small>Function</small>"]:::held
  end
  subgraph typescript["Trame · TypeScript"]
    n610["Names of a program<br/><small>Decision</small>"]:::neutral
    n611["TypeScript writer<br/><small>Function</small>"]:::held
  end
  n29 -->|Deployed in| n12
  n29 -->|Deployed in| n28
  n29 -->|Depends on| n4
  n32 -->|Serves| n334
  n32 -->|Applied by| n33
  n33 -->|In| n1
  n33 -->|Serves| n335
  n34 -->|Verifies| n96
  n34 -->|Verifies| n87
  n34 -->|In| n28
  n34 -->|Depends on| n96
  n34 -->|Depends on| n31
  n34 -->|Depends on| n19
  n34 -->|Depends on| n17
  n34 -->|Depends on| n113
  n34 -->|Depends on| n584
  n34 -->|Depends on| n35
  n34 -->|Depends on| n117
  n34 -->|Depends on| n217
  n36 -->|Verifies| n77
  n36 -->|Verifies| n147
  n36 -->|In| n28
  n36 -->|Depends on| n77
  n36 -->|Depends on| n20
  n36 -->|Depends on| n31
  n36 -->|Depends on| n27
  n36 -->|Depends on| n19
  n36 -->|Depends on| n17
  n36 -->|Depends on| n113
  n36 -->|Depends on| n5
  n36 -->|Depends on| n7
  n36 -->|Depends on| n117
  n36 -->|Depends on| n206
  n36 -->|Depends on| n37
  n36 -->|Depends on| n217
  n40 -->|Verifies| n597
  n40 -->|Verifies| n589
  n40 -->|Verifies| n296
  n40 -->|In| n28
  n40 -->|Depends on| n597
  n40 -->|Depends on| n589
  n40 -->|Depends on| n41
  n40 -->|Depends on| n210
  n40 -->|Depends on| n217
  n42 -->|Verifies| n266
  n42 -->|Verifies| n265
  n42 -->|In| n28
  n42 -->|Depends on| n4
  n42 -->|Depends on| n27
  n42 -->|Depends on| n117
  n42 -->|Depends on| n75
  n42 -->|Depends on| n216
  n42 -->|Depends on| n217
  n43 -->|Verifies| n80
  n43 -->|Verifies| n81
  n43 -->|Verifies| n141
  n43 -->|Verifies| n611
  n43 -->|Verifies| n609
  n43 -->|Verifies| n178
  n43 -->|Verifies| n287
  n43 -->|In| n28
  n43 -->|Depends on| n80
  n43 -->|Depends on| n31
  n43 -->|Depends on| n27
  n43 -->|Depends on| n117
  n43 -->|Depends on| n113
  n43 -->|Depends on| n39
  n43 -->|Depends on| n110
  n43 -->|Depends on| n207
  n43 -->|Depends on| n217
  n44 -->|Verifies| n101
  n44 -->|In| n28
  n44 -->|Depends on| n101
  n44 -->|Depends on| n20
  n44 -->|Depends on| n31
  n44 -->|Depends on| n117
  n44 -->|Depends on| n39
  n44 -->|Depends on| n68
  n44 -->|Depends on| n217
  n45 -->|Verifies| n95
  n45 -->|In| n28
  n45 -->|Depends on| n95
  n45 -->|Depends on| n31
  n45 -->|Depends on| n27
  n45 -->|Depends on| n19
  n45 -->|Depends on| n17
  n45 -->|Depends on| n113
  n45 -->|Depends on| n117
  n45 -->|Depends on| n207
  n45 -->|Depends on| n217
  n46 -->|Verifies| n85
  n46 -->|Verifies| n162
  n46 -->|Verifies| n283
  n46 -->|Verifies| n124
  n46 -->|Verifies| n125
  n46 -->|Verifies| n129
  n46 -->|Verifies| n136
  n46 -->|Verifies| n131
  n46 -->|Verifies| n133
  n46 -->|Verifies| n134
  n46 -->|Verifies| n135
  n46 -->|Verifies| n132
  n46 -->|Verifies| n130
  n46 -->|In| n28
  n46 -->|Depends on| n85
  n46 -->|Depends on| n20
  n46 -->|Depends on| n27
  n46 -->|Depends on| n126
  n46 -->|Depends on| n117
  n46 -->|Depends on| n207
  n46 -->|Depends on| n217
  n47 -->|Verifies| n92
  n47 -->|Verifies| n159
  n47 -->|Verifies| n145
  n47 -->|Verifies| n169
  n47 -->|In| n28
  n47 -->|Depends on| n92
  n47 -->|Depends on| n117
  n47 -->|Depends on| n113
  n47 -->|Depends on| n217
  n48 -->|Verifies| n86
  n48 -->|Verifies| n579
  n48 -->|In| n28
  n48 -->|Depends on| n86
  n48 -->|Depends on| n579
  n48 -->|Depends on| n7
  n48 -->|Depends on| n19
  n48 -->|Depends on| n17
  n48 -->|Depends on| n113
  n48 -->|Depends on| n3
  n48 -->|Depends on| n35
  n48 -->|Depends on| n63
  n48 -->|Depends on| n217
  n49 -->|Verifies| n96
  n49 -->|Verifies| n87
  n49 -->|In| n28
  n49 -->|Depends on| n96
  n49 -->|Depends on| n31
  n49 -->|Depends on| n19
  n49 -->|Depends on| n17
  n49 -->|Depends on| n113
  n49 -->|Depends on| n584
  n49 -->|Depends on| n63
  n49 -->|Depends on| n117
  n49 -->|Depends on| n217
  n50 -->|Verifies| n88
  n50 -->|In| n28
  n50 -->|Depends on| n88
  n50 -->|Depends on| n67
  n50 -->|Depends on| n217
  n51 -->|Verifies| n89
  n51 -->|In| n28
  n51 -->|Depends on| n89
  n51 -->|Depends on| n31
  n51 -->|Depends on| n117
  n51 -->|Depends on| n217
  n52 -->|Verifies| n143
  n52 -->|Verifies| n161
  n52 -->|In| n28
  n52 -->|Depends on| n143
  n52 -->|Depends on| n20
  n52 -->|Depends on| n19
  n52 -->|Depends on| n3
  n52 -->|Depends on| n69
  n52 -->|Depends on| n63
  n52 -->|Depends on| n579
  n52 -->|Depends on| n7
  n52 -->|Depends on| n217
  n53 -->|Verifies| n104
  n53 -->|In| n28
  n53 -->|Depends on| n104
  n53 -->|Depends on| n143
  n53 -->|Depends on| n168
  n53 -->|Depends on| n19
  n53 -->|Depends on| n27
  n53 -->|Depends on| n117
  n53 -->|Depends on| n207
  n53 -->|Depends on| n217
  n54 -->|Verifies| n83
  n54 -->|Verifies| n93
  n54 -->|Verifies| n90
  n54 -->|In| n28
  n54 -->|Depends on| n83
  n54 -->|Depends on| n90
  n54 -->|Depends on| n20
  n54 -->|Depends on| n27
  n54 -->|Depends on| n117
  n54 -->|Depends on| n63
  n54 -->|Depends on| n217
  n55 -->|Verifies| n99
  n55 -->|Verifies| n176
  n55 -->|Verifies| n261
  n55 -->|In| n28
  n55 -->|Depends on| n99
  n55 -->|Depends on| n20
  n55 -->|Depends on| n31
  n55 -->|Depends on| n27
  n55 -->|Depends on| n19
  n55 -->|Depends on| n17
  n55 -->|Depends on| n113
  n55 -->|Depends on| n69
  n55 -->|Depends on| n63
  n55 -->|Depends on| n117
  n55 -->|Depends on| n217
  n55 -->|Depends on| n584
  n56 -->|Verifies| n106
  n56 -->|Verifies| n278
  n56 -->|Verifies| n260
  n56 -->|Verifies| n274
  n56 -->|In| n28
  n56 -->|Depends on| n106
  n56 -->|Depends on| n20
  n56 -->|Depends on| n31
  n56 -->|Depends on| n5
  n56 -->|Depends on| n19
  n56 -->|Depends on| n17
  n56 -->|Depends on| n113
  n56 -->|Depends on| n69
  n56 -->|Depends on| n63
  n56 -->|Depends on| n117
  n56 -->|Depends on| n217
  n56 -->|Depends on| n112
  n57 -->|Verifies| n82
  n57 -->|Verifies| n275
  n57 -->|In| n28
  n57 -->|Depends on| n82
  n57 -->|Depends on| n20
  n57 -->|Depends on| n31
  n57 -->|Depends on| n27
  n57 -->|Depends on| n69
  n57 -->|Depends on| n117
  n57 -->|Depends on| n217
  n57 -->|Depends on| n232
  n58 -->|Verifies| n105
  n58 -->|Verifies| n278
  n58 -->|Verifies| n260
  n58 -->|In| n28
  n58 -->|Depends on| n105
  n58 -->|Depends on| n20
  n58 -->|Depends on| n31
  n58 -->|Depends on| n19
  n58 -->|Depends on| n17
  n58 -->|Depends on| n113
  n58 -->|Depends on| n69
  n58 -->|Depends on| n117
  n58 -->|Depends on| n217
  n59 -->|Verifies| n94
  n59 -->|In| n28
  n59 -->|Depends on| n94
  n59 -->|Depends on| n92
  n59 -->|Depends on| n117
  n59 -->|Depends on| n217
  n60 -->|Verifies| n84
  n60 -->|Verifies| n123
  n60 -->|In| n28
  n60 -->|Depends on| n84
  n60 -->|Depends on| n20
  n60 -->|Depends on| n31
  n60 -->|Depends on| n69
  n60 -->|Depends on| n63
  n60 -->|Depends on| n117
  n60 -->|Depends on| n217
  n61 -->|Verifies| n83
  n61 -->|Verifies| n93
  n61 -->|Verifies| n90
  n61 -->|Verifies| n100
  n61 -->|In| n28
  n61 -->|Depends on| n83
  n61 -->|Depends on| n90
  n61 -->|Depends on| n93
  n61 -->|Depends on| n92
  n61 -->|Depends on| n20
  n61 -->|Depends on| n27
  n61 -->|Depends on| n117
  n61 -->|Depends on| n63
  n61 -->|Depends on| n207
  n61 -->|Depends on| n217
  n62 -->|Verifies| n91
  n62 -->|Verifies| n76
  n62 -->|Verifies| n103
  n62 -->|In| n28
  n62 -->|Depends on| n91
  n62 -->|Depends on| n20
  n62 -->|Depends on| n31
  n62 -->|Depends on| n19
  n62 -->|Depends on| n17
  n62 -->|Depends on| n115
  n62 -->|Depends on| n63
  n62 -->|Depends on| n117
  n62 -->|Depends on| n217
  n62 -->|Depends on| n120
  n62 -->|Depends on| n113
  n64 -->|Verifies| n91
  n64 -->|Verifies| n97
  n64 -->|Verifies| n103
  n64 -->|In| n28
  n64 -->|Depends on| n91
  n64 -->|Depends on| n20
  n64 -->|Depends on| n31
  n64 -->|Depends on| n19
  n64 -->|Depends on| n17
  n64 -->|Depends on| n113
  n64 -->|Depends on| n69
  n64 -->|Depends on| n63
  n64 -->|Depends on| n115
  n64 -->|Depends on| n174
  n64 -->|Depends on| n117
  n64 -->|Depends on| n217
  n64 -->|Depends on| n112
  n64 -->|Depends on| n120
  n65 -->|Verifies| n95
  n65 -->|Verifies| n156
  n65 -->|In| n28
  n65 -->|Depends on| n95
  n65 -->|Depends on| n7
  n65 -->|Depends on| n5
  n65 -->|Depends on| n27
  n65 -->|Depends on| n19
  n65 -->|Depends on| n17
  n65 -->|Depends on| n113
  n65 -->|Depends on| n117
  n65 -->|Depends on| n163
  n65 -->|Depends on| n38
  n65 -->|Depends on| n215
  n65 -->|Depends on| n217
  n66 -->|Verifies| n98
  n66 -->|Verifies| n261
  n66 -->|In| n28
  n66 -->|Depends on| n98
  n66 -->|Depends on| n20
  n66 -->|Depends on| n31
  n66 -->|Depends on| n117
  n66 -->|Depends on| n217
  n66 -->|Depends on| n112
  n66 -->|Depends on| n63
  n70 -->|Verifies| n102
  n70 -->|Verifies| n96
  n70 -->|Verifies| n87
  n70 -->|Verifies| n579
  n70 -->|Verifies| n164
  n70 -->|Verifies| n581
  n70 -->|Verifies| n267
  n70 -->|Verifies| n147
  n70 -->|In| n28
  n70 -->|Depends on| n102
  n70 -->|Depends on| n96
  n70 -->|Depends on| n20
  n70 -->|Depends on| n31
  n70 -->|Depends on| n27
  n70 -->|Depends on| n19
  n70 -->|Depends on| n17
  n70 -->|Depends on| n6
  n70 -->|Depends on| n7
  n70 -->|Depends on| n143
  n70 -->|Depends on| n3
  n70 -->|Depends on| n208
  n70 -->|Depends on| n113
  n70 -->|Depends on| n584
  n70 -->|Depends on| n69
  n70 -->|Depends on| n63
  n70 -->|Depends on| n117
  n70 -->|Depends on| n217
  n71 -->|Verifies| n102
  n71 -->|Verifies| n164
  n71 -->|In| n28
  n71 -->|Depends on| n102
  n71 -->|Depends on| n20
  n71 -->|Depends on| n27
  n71 -->|Depends on| n19
  n71 -->|Depends on| n17
  n71 -->|Depends on| n6
  n71 -->|Depends on| n7
  n71 -->|Depends on| n143
  n71 -->|Depends on| n3
  n71 -->|Depends on| n164
  n71 -->|Depends on| n207
  n71 -->|Depends on| n113
  n71 -->|Depends on| n584
  n71 -->|Depends on| n69
  n71 -->|Depends on| n63
  n71 -->|Depends on| n117
  n71 -->|Depends on| n217
  n72 -->|Verifies| n605
  n72 -->|In| n28
  n72 -->|Depends on| n597
  n72 -->|Depends on| n604
  n72 -->|Depends on| n605
  n72 -->|Depends on| n73
  n72 -->|Depends on| n217
  n74 -->|Verifies| n78
  n74 -->|Verifies| n79
  n74 -->|Verifies| n258
  n74 -->|In| n28
  n74 -->|Depends on| n78
  n74 -->|Depends on| n31
  n74 -->|Depends on| n19
  n74 -->|Depends on| n17
  n74 -->|Depends on| n117
  n74 -->|Depends on| n38
  n74 -->|Depends on| n217
  n76 -->|Serves| n334
  n76 -->|Depends on| n170
  n76 -->|Depends on| n207
  n77 -->|Serves| n334
  n77 -->|Part of| n29
  n77 -->|Depends on| n92
  n77 -->|Depends on| n147
  n77 -->|Depends on| n117
  n77 -->|Depends on| n113
  n77 -->|Depends on| n173
  n77 -->|Depends on| n171
  n77 -->|Depends on| n255
  n77 -->|Depends on| n289
  n77 -->|Depends on| n118
  n77 -->|Depends on| n21
  n77 -->|Depends on| n6
  n77 -->|Depends on| n5
  n77 -->|Depends on| n7
  n77 -->|Depends on| n17
  n77 -->|Depends on| n8
  n77 -->|Depends on| n148
  n77 -->|Depends on| n26
  n77 -->|Depends on| n207
  n77 -->|Depends on| n206
  n77 -->|Depends on| n174
  n77 -->|Depends on| n175
  n77 -->|Depends on| n177
  n77 -->|Depends on| n176
  n77 -->|Depends on| n3
  n77 -->|Depends on| n161
  n77 -->|Depends on| n112
  n78 -->|Serves| n341
  n78 -->|Part of| n29
  n78 -->|Depends on| n92
  n78 -->|Depends on| n79
  n78 -->|Depends on| n0
  n78 -->|Depends on| n26
  n78 -->|Depends on| n207
  n79 -->|Serves| n341
  n79 -->|Depends on| n92
  n79 -->|Depends on| n157
  n79 -->|Depends on| n18
  n79 -->|Depends on| n163
  n79 -->|Depends on| n161
  n79 -->|Depends on| n113
  n79 -->|Depends on| n17
  n79 -->|Depends on| n207
  n79 -->|Depends on| n107
  n80 -->|Serves| n334
  n80 -->|Part of| n29
  n80 -->|Depends on| n92
  n80 -->|Depends on| n81
  n80 -->|Depends on| n7
  n80 -->|Depends on| n17
  n80 -->|Depends on| n26
  n80 -->|Depends on| n207
  n81 -->|Serves| n334
  n81 -->|Depends on| n92
  n81 -->|Depends on| n141
  n81 -->|Depends on| n207
  n82 -->|Serves| n341
  n82 -->|Part of| n29
  n82 -->|Depends on| n92
  n82 -->|Depends on| n16
  n82 -->|Depends on| n232
  n82 -->|Depends on| n113
  n82 -->|Depends on| n5
  n82 -->|Depends on| n7
  n82 -->|Depends on| n17
  n82 -->|Depends on| n238
  n82 -->|Depends on| n26
  n82 -->|Depends on| n207
  n83 -->|Serves| n334
  n83 -->|Part of| n29
  n83 -->|Depends on| n117
  n83 -->|Depends on| n92
  n83 -->|Depends on| n100
  n83 -->|Depends on| n143
  n83 -->|Depends on| n168
  n83 -->|Depends on| n81
  n83 -->|Depends on| n93
  n83 -->|Depends on| n7
  n83 -->|Depends on| n17
  n83 -->|Depends on| n19
  n83 -->|Depends on| n26
  n83 -->|Depends on| n207
  n83 -->|Depends on| n79
  n83 -->|Depends on| n0
  n83 -->|Depends on| n94
  n83 -->|Depends on| n87
  n83 -->|Depends on| n86
  n83 -->|Depends on| n579
  n84 -->|Serves| n334
  n84 -->|Part of| n29
  n84 -->|Depends on| n92
  n84 -->|Depends on| n141
  n84 -->|Depends on| n81
  n84 -->|Depends on| n2
  n84 -->|Depends on| n123
  n84 -->|Depends on| n241
  n84 -->|Depends on| n122
  n84 -->|Depends on| n5
  n84 -->|Depends on| n7
  n84 -->|Depends on| n17
  n84 -->|Depends on| n26
  n84 -->|Depends on| n207
  n85 -->|Serves| n334
  n85 -->|Part of| n29
  n85 -->|Depends on| n92
  n85 -->|Depends on| n127
  n85 -->|Depends on| n26
  n85 -->|Depends on| n207
  n85 -->|Depends on| n76
  n86 -->|Serves| n582
  n86 -->|Depends on| n579
  n86 -->|Depends on| n5
  n86 -->|Depends on| n17
  n86 -->|Depends on| n207
  n87 -->|Serves| n582
  n87 -->|Depends on| n117
  n87 -->|Depends on| n579
  n87 -->|Depends on| n207
  n88 -->|Serves| n334
  n88 -->|Depends on| n30
  n89 -->|Serves| n334
  n89 -->|Part of| n29
  n89 -->|Depends on| n92
  n89 -->|Depends on| n88
  n89 -->|Depends on| n5
  n89 -->|Depends on| n7
  n89 -->|Depends on| n17
  n89 -->|Depends on| n26
  n89 -->|Depends on| n117
  n89 -->|Depends on| n207
  n90 -->|Serves| n334
  n90 -->|Part of| n29
  n90 -->|Depends on| n92
  n90 -->|Depends on| n93
  n90 -->|Depends on| n168
  n90 -->|Depends on| n26
  n90 -->|Depends on| n207
  n91 -->|Serves| n341
  n91 -->|Part of| n29
  n91 -->|Depends on| n92
  n91 -->|Depends on| n113
  n91 -->|Depends on| n161
  n91 -->|Depends on| n18
  n91 -->|Depends on| n115
  n91 -->|Depends on| n174
  n91 -->|Depends on| n5
  n91 -->|Depends on| n7
  n91 -->|Depends on| n17
  n91 -->|Depends on| n26
  n91 -->|Depends on| n207
  n91 -->|Depends on| n19
  n91 -->|Depends on| n117
  n91 -->|Depends on| n97
  n91 -->|Depends on| n112
  n91 -->|Depends on| n76
  n91 -->|Depends on| n93
  n91 -->|Depends on| n103
  n91 -->|Depends on| n147
  n92 -->|Serves| n334
  n92 -->|Depends on| n117
  n92 -->|Depends on| n143
  n92 -->|Depends on| n142
  n92 -->|Depends on| n154
  n92 -->|Depends on| n168
  n92 -->|Depends on| n156
  n92 -->|Depends on| n26
  n92 -->|Depends on| n19
  n92 -->|Depends on| n3
  n92 -->|Depends on| n339
  n92 -->|Depends on| n207
  n92 -->|Depends on| n113
  n92 -->|Depends on| n163
  n92 -->|Depends on| n93
  n92 -->|Depends on| n111
  n92 -->|Depends on| n157
  n92 -->|Depends on| n17
  n92 -->|Depends on| n5
  n92 -->|Depends on| n597
  n92 -->|Depends on| n159
  n92 -->|Depends on| n145
  n92 -->|Depends on| n169
  n92 -->|Depends on| n161
  n93 -->|Serves| n334
  n93 -->|Depends on| n170
  n93 -->|Depends on| n207
  n94 -->|Serves| n334
  n94 -->|Depends on| n243
  n94 -->|Depends on| n81
  n94 -->|Depends on| n141
  n94 -->|Depends on| n2
  n94 -->|Depends on| n123
  n94 -->|Depends on| n241
  n94 -->|Depends on| n17
  n94 -->|Depends on| n207
  n95 -->|Serves| n341
  n95 -->|Part of| n29
  n95 -->|Depends on| n92
  n95 -->|Depends on| n156
  n95 -->|Depends on| n7
  n95 -->|Depends on| n26
  n95 -->|Depends on| n207
  n96 -->|Serves| n582
  n96 -->|Part of| n29
  n96 -->|Depends on| n117
  n96 -->|Depends on| n92
  n96 -->|Depends on| n87
  n96 -->|Depends on| n579
  n96 -->|Depends on| n7
  n96 -->|Depends on| n17
  n96 -->|Depends on| n26
  n96 -->|Depends on| n207
  n97 -->|Serves| n341
  n98 -->|Serves| n341
  n98 -->|Part of| n29
  n98 -->|Depends on| n92
  n98 -->|Depends on| n113
  n98 -->|Depends on| n161
  n98 -->|Depends on| n112
  n98 -->|Depends on| n5
  n98 -->|Depends on| n6
  n98 -->|Depends on| n17
  n98 -->|Depends on| n26
  n98 -->|Depends on| n207
  n99 -->|Serves| n341
  n99 -->|Part of| n29
  n99 -->|Depends on| n92
  n99 -->|Depends on| n113
  n99 -->|Depends on| n161
  n99 -->|Depends on| n157
  n99 -->|Depends on| n204
  n99 -->|Depends on| n203
  n99 -->|Depends on| n177
  n99 -->|Depends on| n176
  n99 -->|Depends on| n5
  n99 -->|Depends on| n7
  n99 -->|Depends on| n6
  n99 -->|Depends on| n17
  n99 -->|Depends on| n8
  n99 -->|Depends on| n148
  n99 -->|Depends on| n3
  n99 -->|Depends on| n26
  n99 -->|Depends on| n207
  n99 -->|Depends on| n206
  n99 -->|Depends on| n178
  n99 -->|Depends on| n102
  n99 -->|Depends on| n117
  n100 -->|Serves| n334
  n100 -->|Depends on| n92
  n100 -->|Depends on| n168
  n100 -->|Depends on| n26
  n101 -->|Serves| n334
  n101 -->|Part of| n29
  n101 -->|Depends on| n80
  n101 -->|Depends on| n19
  n102 -->|Serves| n582
  n102 -->|Part of| n29
  n102 -->|Depends on| n117
  n102 -->|Depends on| n92
  n102 -->|Depends on| n84
  n102 -->|Depends on| n141
  n102 -->|Depends on| n81
  n102 -->|Depends on| n579
  n102 -->|Depends on| n581
  n102 -->|Depends on| n582
  n102 -->|Depends on| n2
  n102 -->|Depends on| n123
  n102 -->|Depends on| n578
  n102 -->|Depends on| n19
  n102 -->|Depends on| n93
  n102 -->|Depends on| n5
  n102 -->|Depends on| n7
  n102 -->|Depends on| n17
  n102 -->|Depends on| n26
  n102 -->|Depends on| n147
  n102 -->|Depends on| n207
  n102 -->|Depends on| n94
  n102 -->|Depends on| n597
  n103 -->|Serves| n341
  n103 -->|Depends on| n120
  n103 -->|Depends on| n115
  n103 -->|Depends on| n113
  n103 -->|Depends on| n161
  n103 -->|Depends on| n97
  n103 -->|Depends on| n5
  n103 -->|Depends on| n17
  n103 -->|Depends on| n207
  n104 -->|Serves| n334
  n104 -->|Part of| n29
  n104 -->|Depends on| n92
  n104 -->|Depends on| n143
  n104 -->|Depends on| n168
  n104 -->|Depends on| n154
  n104 -->|Depends on| n26
  n104 -->|Depends on| n207
  n105 -->|Serves| n341
  n105 -->|Part of| n29
  n105 -->|Depends on| n92
  n105 -->|Depends on| n5
  n105 -->|Depends on| n7
  n105 -->|Depends on| n17
  n105 -->|Depends on| n238
  n105 -->|Depends on| n19
  n105 -->|Depends on| n117
  n105 -->|Depends on| n26
  n105 -->|Depends on| n207
  n106 -->|Serves| n341
  n106 -->|Part of| n29
  n106 -->|Depends on| n92
  n106 -->|Depends on| n113
  n106 -->|Depends on| n161
  n106 -->|Depends on| n5
  n106 -->|Depends on| n7
  n106 -->|Depends on| n112
  n106 -->|Depends on| n18
  n106 -->|Depends on| n174
  n106 -->|Depends on| n17
  n106 -->|Depends on| n15
  n106 -->|Depends on| n231
  n106 -->|Depends on| n26
  n106 -->|Depends on| n207
  n106 -->|Depends on| n19
  n106 -->|Depends on| n117
  n123 -->|Serves| n334
  n123 -->|Depends on| n13
  n123 -->|Depends on| n121
  n124 -->|Serves| n334
  n124 -->|Depends on| n207
  n125 -->|Implements| n127
  n125 -->|Depends on| n3
  n125 -->|Depends on| n124
  n125 -->|Depends on| n207
  n128 -->|Chooses| n125
  n128 -->|Chooses| n129
  n128 -->|Chooses| n136
  n128 -->|Chooses| n131
  n128 -->|Chooses| n133
  n128 -->|Chooses| n134
  n128 -->|Chooses| n135
  n128 -->|Chooses| n132
  n128 -->|Chooses| n130
  n128 -->|In| n12
  n128 -->|In| n28
  n129 -->|Implements| n127
  n129 -->|Depends on| n6
  n129 -->|Depends on| n5
  n129 -->|Depends on| n7
  n129 -->|Depends on| n17
  n129 -->|Depends on| n126
  n129 -->|Depends on| n124
  n129 -->|Depends on| n207
  n130 -->|Implements| n127
  n130 -->|Depends on| n6
  n130 -->|Depends on| n5
  n130 -->|Depends on| n7
  n130 -->|Depends on| n15
  n130 -->|Depends on| n113
  n130 -->|Depends on| n17
  n130 -->|Depends on| n124
  n130 -->|Depends on| n207
  n131 -->|Implements| n127
  n131 -->|Depends on| n6
  n131 -->|Depends on| n7
  n131 -->|Depends on| n21
  n131 -->|Depends on| n17
  n131 -->|Depends on| n126
  n131 -->|Depends on| n124
  n131 -->|Depends on| n207
  n132 -->|Implements| n127
  n132 -->|Depends on| n16
  n132 -->|Depends on| n19
  n132 -->|Depends on| n124
  n132 -->|Depends on| n207
  n133 -->|Implements| n127
  n133 -->|Depends on| n6
  n133 -->|Depends on| n7
  n133 -->|Depends on| n10
  n133 -->|Depends on| n17
  n133 -->|Depends on| n126
  n133 -->|Depends on| n124
  n133 -->|Depends on| n207
  n134 -->|Implements| n127
  n134 -->|Depends on| n124
  n134 -->|Depends on| n207
  n135 -->|Implements| n127
  n135 -->|Depends on| n3
  n135 -->|Depends on| n126
  n135 -->|Depends on| n124
  n135 -->|Depends on| n207
  n136 -->|Implements| n127
  n136 -->|Depends on| n6
  n136 -->|Depends on| n7
  n136 -->|Depends on| n19
  n136 -->|Depends on| n17
  n136 -->|Depends on| n126
  n136 -->|Depends on| n124
  n136 -->|Depends on| n207
  n137 -->|In| n12
  n137 -->|In| n24
  n137 -->|In| n28
  n137 -->|In| n1
  n137 -->|Serves| n341
  n139 -->|Serves| n341
  n139 -->|Applied by| n137
  n139 -->|Applied by| n213
  n140 -->|Serves| n341
  n141 -->|Serves| n334
  n141 -->|Depends on| n117
  n141 -->|Depends on| n113
  n141 -->|Depends on| n17
  n141 -->|Depends on| n170
  n141 -->|Depends on| n18
  n141 -->|Depends on| n178
  n141 -->|Depends on| n208
  n141 -->|Depends on| n112
  n142 -->|Serves| n334
  n142 -->|Depends on| n108
  n142 -->|Depends on| n160
  n142 -->|Depends on| n163
  n142 -->|Depends on| n18
  n142 -->|Depends on| n113
  n142 -->|Depends on| n218
  n142 -->|Depends on| n164
  n142 -->|Depends on| n117
  n143 -->|Serves| n334
  n143 -->|Depends on| n113
  n143 -->|Depends on| n339
  n143 -->|Depends on| n144
  n143 -->|Depends on| n163
  n143 -->|Depends on| n160
  n143 -->|Depends on| n13
  n143 -->|Depends on| n5
  n143 -->|Depends on| n17
  n143 -->|Depends on| n165
  n143 -->|Depends on| n161
  n143 -->|Depends on| n151
  n143 -->|Depends on| n170
  n143 -->|Depends on| n178
  n143 -->|Depends on| n18
  n143 -->|Depends on| n208
  n143 -->|Depends on| n149
  n143 -->|Depends on| n147
  n143 -->|Depends on| n10
  n143 -->|Depends on| n112
  n143 -->|Depends on| n152
  n143 -->|Depends on| n588
  n143 -->|Depends on| n587
  n143 -->|Depends on| n590
  n144 -->|Serves| n334
  n145 -->|Serves| n334
  n145 -->|Depends on| n117
  n145 -->|Depends on| n3
  n145 -->|Depends on| n19
  n145 -->|Depends on| n215
  n147 -->|Serves| n334
  n147 -->|Depends on| n113
  n147 -->|Depends on| n173
  n147 -->|Depends on| n161
  n147 -->|Depends on| n5
  n147 -->|Depends on| n17
  n147 -->|Depends on| n8
  n147 -->|Depends on| n148
  n149 -->|Serves| n334
  n150 -->|Serves| n334
  n151 -->|Serves| n334
  n151 -->|Depends on| n18
  n151 -->|Depends on| n208
  n151 -->|Depends on| n160
  n151 -->|Depends on| n163
  n151 -->|Depends on| n138
  n151 -->|Depends on| n150
  n151 -->|Depends on| n342
  n151 -->|Depends on| n113
  n151 -->|Depends on| n238
  n151 -->|Depends on| n140
  n151 -->|Depends on| n149
  n152 -->|Serves| n334
  n152 -->|Depends on| n339
  n152 -->|Depends on| n208
  n154 -->|Serves| n334
  n154 -->|Depends on| n9
  n154 -->|Depends on| n178
  n154 -->|Depends on| n114
  n154 -->|Depends on| n113
  n154 -->|Depends on| n336
  n154 -->|Depends on| n333
  n154 -->|Depends on| n150
  n154 -->|Depends on| n337
  n154 -->|Depends on| n338
  n154 -->|Depends on| n163
  n154 -->|Depends on| n5
  n154 -->|Depends on| n17
  n154 -->|Depends on| n161
  n154 -->|Depends on| n151
  n154 -->|Depends on| n18
  n154 -->|Depends on| n112
  n154 -->|Depends on| n214
  n154 -->|Depends on| n186
  n154 -->|Depends on| n180
  n154 -->|Depends on| n182
  n154 -->|Depends on| n190
  n154 -->|Depends on| n199
  n154 -->|Depends on| n196
  n154 -->|Depends on| n194
  n154 -->|Depends on| n184
  n155 -->|Serves| n198
  n155 -->|Applied by| n154
  n155 -->|Applied by| n168
  n156 -->|Serves| n341
  n156 -->|Depends on| n113
  n156 -->|Depends on| n163
  n156 -->|Depends on| n5
  n156 -->|Depends on| n17
  n156 -->|Depends on| n18
  n156 -->|Depends on| n215
  n157 -->|Serves| n341
  n157 -->|Depends on| n160
  n157 -->|Depends on| n18
  n157 -->|Depends on| n215
  n159 -->|Serves| n334
  n159 -->|Depends on| n113
  n159 -->|Depends on| n332
  n159 -->|Depends on| n158
  n159 -->|Depends on| n3
  n159 -->|Depends on| n157
  n159 -->|Depends on| n168
  n159 -->|Depends on| n213
  n160 -->|Serves| n334
  n160 -->|Depends on| n586
  n161 -->|Serves| n334
  n161 -->|Depends on| n113
  n161 -->|Depends on| n5
  n161 -->|Depends on| n17
  n161 -->|Depends on| n174
  n161 -->|Depends on| n18
  n161 -->|Depends on| n112
  n162 -->|Serves| n334
  n162 -->|Implements| n10
  n162 -->|Depends on| n5
  n162 -->|Depends on| n17
  n162 -->|Depends on| n8
  n162 -->|Depends on| n153
  n162 -->|Depends on| n23
  n163 -->|Serves| n334
  n163 -->|Depends on| n201
  n164 -->|Serves| n334
  n164 -->|Depends on| n207
  n165 -->|Serves| n334
  n165 -->|Depends on| n163
  n165 -->|Depends on| n167
  n165 -->|Depends on| n30
  n165 -->|Depends on| n9
  n165 -->|Depends on| n23
  n165 -->|Depends on| n8
  n165 -->|Depends on| n17
  n165 -->|Depends on| n160
  n165 -->|Depends on| n109
  n165 -->|Depends on| n208
  n165 -->|Depends on| n114
  n165 -->|Depends on| n18
  n166 -->|Serves| n341
  n166 -->|Applied by| n151
  n166 -->|Applied by| n168
  n168 -->|Serves| n334
  n168 -->|Depends on| n178
  n168 -->|Depends on| n108
  n168 -->|Depends on| n119
  n168 -->|Depends on| n113
  n168 -->|Depends on| n13
  n168 -->|Depends on| n5
  n168 -->|Depends on| n17
  n168 -->|Depends on| n18
  n168 -->|Depends on| n161
  n168 -->|Depends on| n215
  n168 -->|Depends on| n218
  n168 -->|Depends on| n188
  n168 -->|Depends on| n180
  n168 -->|Depends on| n196
  n168 -->|Depends on| n192
  n169 -->|Serves| n334
  n169 -->|Depends on| n5
  n169 -->|Depends on| n17
  n169 -->|Depends on| n113
  n169 -->|Depends on| n161
  n169 -->|Depends on| n146
  n170 -->|Serves| n334
  n170 -->|Depends on| n116
  n170 -->|Depends on| n113
  n170 -->|Depends on| n17
  n170 -->|Depends on| n18
  n170 -->|Depends on| n178
  n170 -->|Depends on| n208
  n171 -->|Refines| n334
  n172 -->|Accepts| n171
  n176 -->|Serves| n334
  n176 -->|Depends on| n177
  n178 -->|Serves| n334
  n178 -->|Depends on| n597
  n178 -->|Depends on| n589
  n178 -->|Depends on| n611
  n178 -->|Depends on| n604
  n178 -->|Depends on| n607
  n178 -->|Depends on| n609
  n178 -->|Depends on| n605
  n178 -->|Depends on| n13
  n178 -->|Depends on| n5
  n178 -->|Depends on| n17
  n178 -->|Depends on| n210
  n179 -->|Serves| n334
  n179 -->|Applied by| n178
  n180 -->|Refines| n198
  n181 -->|Accepts| n180
  n182 -->|Refines| n198
  n183 -->|Accepts| n182
  n184 -->|Refines| n198
  n185 -->|Accepts| n184
  n186 -->|Refines| n198
  n187 -->|Accepts| n186
  n188 -->|Refines| n198
  n189 -->|Accepts| n188
  n190 -->|Refines| n198
  n191 -->|Accepts| n190
  n192 -->|Refines| n198
  n193 -->|Accepts| n192
  n194 -->|Refines| n196
  n194 -->|Depends on| n196
  n195 -->|Accepts| n194
  n196 -->|Refines| n198
  n197 -->|Accepts| n196
  n199 -->|Refines| n198
  n200 -->|Accepts| n199
  n201 -->|Refines| n343
  n202 -->|Accepts| n201
  n204 -->|Refines| n343
  n205 -->|Accepts| n204
  n206 -->|Written in| n213
  n206 -->|Depends on| n213
  n207 -->|Written in| n213
  n207 -->|Depends on| n213
  n208 -->|Written in| n213
  n208 -->|Depends on| n213
  n209 -->|Serves| n341
  n209 -->|Applied by| n208
  n209 -->|Applied by| n218
  n209 -->|Applied by| n207
  n209 -->|Applied by| n217
  n209 -->|Applied by| n206
  n210 -->|Written in| n213
  n211 -->|Written in| n213
  n212 -->|Written in| n213
  n214 -->|Written in| n213
  n215 -->|Written in| n213
  n216 -->|Written in| n213
  n217 -->|Written in| n213
  n217 -->|Depends on| n213
  n218 -->|Written in| n213
  n218 -->|Depends on| n213
  n219 -->|Written in| n213
  n221 -->|Serves| n341
  n223 -->|Serves| n341
  n225 -->|Serves| n341
  n228 -->|Serves| n341
  n229 -->|Serves| n341
  n231 -->|Serves| n341
  n233 -->|Serves| n341
  n234 -->|Serves| n341
  n238 -->|Serves| n341
  n242 -->|In| n12
  n242 -->|In| n28
  n242 -->|Serves| n335
  n244 -->|Serves| n334
  n244 -->|Applied by| n242
  n245 -->|Chooses| n258
  n245 -->|In| n12
  n245 -->|In| n28
  n245 -->|Serves| n335
  n246 -->|Chooses| n280
  n246 -->|In| n12
  n246 -->|In| n28
  n246 -->|Serves| n335
  n247 -->|Implements| n5
  n248 -->|Implements| n6
  n249 -->|Implements| n7
  n251 -->|Chooses| n291
  n251 -->|In| n12
  n251 -->|In| n28
  n251 -->|Serves| n335
  n252 -->|Implements| n2
  n252 -->|Uses| n224
  n253 -->|Chooses| n252
  n253 -->|In| n12
  n253 -->|In| n28
  n253 -->|Serves| n335
  n254 -->|Implements| n19
  n254 -->|Implements| n21
  n254 -->|Implements| n20
  n254 -->|Depends on| n255
  n254 -->|Depends on| n17
  n254 -->|Depends on| n117
  n254 -->|Depends on| n216
  n256 -->|Chooses| n263
  n256 -->|Chooses| n274
  n256 -->|In| n28
  n256 -->|Serves| n335
  n257 -->|Chooses| n265
  n257 -->|Chooses| n287
  n257 -->|Chooses| n275
  n257 -->|Chooses| n254
  n257 -->|In| n28
  n257 -->|Serves| n335
  n258 -->|Implements| n0
  n258 -->|Depends on| n5
  n258 -->|Depends on| n7
  n260 -->|Depends on| n6
  n260 -->|Depends on| n7
  n260 -->|Depends on| n5
  n260 -->|Depends on| n17
  n261 -->|Depends on| n6
  n261 -->|Depends on| n7
  n261 -->|Depends on| n5
  n261 -->|Depends on| n17
  n261 -->|Depends on| n262
  n261 -->|Depends on| n113
  n263 -->|Implements| n5
  n263 -->|Implements| n7
  n263 -->|Implements| n6
  n263 -->|Implements| n31
  n263 -->|Depends on| n17
  n263 -->|Depends on| n264
  n263 -->|Depends on| n216
  n265 -->|Implements| n26
  n265 -->|Implements| n27
  n265 -->|Depends on| n259
  n265 -->|Depends on| n216
  n266 -->|Implements| n4
  n266 -->|Depends on| n26
  n266 -->|Depends on| n117
  n266 -->|Depends on| n111
  n266 -->|Depends on| n216
  n267 -->|Implements| n8
  n268 -->|Chooses| n247
  n268 -->|Chooses| n249
  n268 -->|Chooses| n248
  n268 -->|Chooses| n271
  n268 -->|Chooses| n272
  n268 -->|Chooses| n273
  n268 -->|Chooses| n288
  n268 -->|Chooses| n277
  n268 -->|Chooses| n276
  n268 -->|In| n12
  n268 -->|Serves| n335
  n269 -->|Implements| n17
  n270 -->|Chooses| n269
  n270 -->|Chooses| n267
  n270 -->|Chooses| n266
  n270 -->|Chooses| n281
  n270 -->|In| n12
  n270 -->|In| n28
  n270 -->|Serves| n335
  n271 -->|Implements| n19
  n271 -->|Depends on| n295
  n271 -->|Depends on| n118
  n272 -->|Implements| n21
  n272 -->|Depends on| n295
  n273 -->|Implements| n26
  n273 -->|Depends on| n216
  n274 -->|Implements| n15
  n274 -->|Depends on| n7
  n274 -->|Depends on| n17
  n274 -->|Depends on| n113
  n274 -->|Depends on| n231
  n275 -->|Implements| n16
  n276 -->|Implements| n15
  n277 -->|Implements| n16
  n278 -->|Depends on| n260
  n278 -->|Depends on| n261
  n279 -->|Chooses| n278
  n279 -->|In| n12
  n279 -->|In| n28
  n279 -->|Serves| n335
  n280 -->|Implements| n30
  n280 -->|Uses| n237
  n280 -->|Uses| n230
  n281 -->|Implements| n9
  n282 -->|Chooses| n162
  n282 -->|In| n12
  n282 -->|In| n28
  n282 -->|Serves| n335
  n283 -->|Implements| n23
  n284 -->|Chooses| n283
  n284 -->|In| n28
  n284 -->|Serves| n335
  n285 -->|Chooses| n286
  n285 -->|In| n12
  n285 -->|Serves| n335
  n286 -->|Implements| n23
  n286 -->|Depends on| n113
  n286 -->|Depends on| n250
  n286 -->|Depends on| n147
  n286 -->|Depends on| n153
  n287 -->|Implements| n3
  n287 -->|Depends on| n289
  n287 -->|Depends on| n290
  n288 -->|Implements| n3
  n288 -->|Depends on| n118
  n291 -->|Implements| n18
  n291 -->|Depends on| n250
  n292 -->|Chooses| n296
  n292 -->|In| n12
  n292 -->|In| n28
  n292 -->|Serves| n335
  n293 -->|Implements| n13
  n293 -->|Uses| n235
  n293 -->|Depends on| n18
  n293 -->|Depends on| n112
  n294 -->|Chooses| n293
  n294 -->|In| n12
  n294 -->|In| n28
  n294 -->|Serves| n335
  n296 -->|Implements| n25
  n296 -->|Uses| n239
  n296 -->|Uses| n236
  n296 -->|Uses| n227
  n296 -->|Uses| n222
  n296 -->|Uses| n220
  n296 -->|Uses| n240
  n296 -->|Depends on| n216
  n297 -->|Serves| n334
  n297 -->|Applied by| n143
  n297 -->|Applied by| n91
  n298 -->|Serves| n341
  n298 -->|Applied by| n245
  n299 -->|Serves| n341
  n299 -->|Applied by| n143
  n299 -->|Applied by| n154
  n300 -->|Serves| n343
  n300 -->|Applied by| n531
  n300 -->|Applied by| n532
  n301 -->|Serves| n341
  n301 -->|Applied by| n149
  n301 -->|Applied by| n151
  n302 -->|Serves| n334
  n302 -->|Applied by| n84
  n302 -->|Applied by| n122
  n303 -->|Serves| n334
  n303 -->|Applied by| n29
  n303 -->|Applied by| n22
  n303 -->|Applied by| n14
  n303 -->|Applied by| n11
  n304 -->|Serves| n343
  n304 -->|Applied by| n532
  n304 -->|Applied by| n596
  n305 -->|Serves| n341
  n305 -->|Applied by| n143
  n305 -->|Applied by| n597
  n306 -->|Serves| n334
  n306 -->|Applied by| n580
  n307 -->|Serves| n334
  n307 -->|Applied by| n77
  n307 -->|Applied by| n171
  n307 -->|Applied by| n512
  n307 -->|Applied by| n509
  n308 -->|Serves| n334
  n308 -->|Applied by| n165
  n308 -->|Applied by| n30
  n308 -->|Applied by| n109
  n309 -->|Serves| n334
  n309 -->|Applied by| n143
  n309 -->|Applied by| n142
  n310 -->|Serves| n341
  n310 -->|Applied by| n156
  n310 -->|Applied by| n95
  n311 -->|Serves| n341
  n311 -->|Applied by| n143
  n311 -->|Applied by| n142
  n311 -->|Applied by| n159
  n311 -->|Applied by| n165
  n311 -->|Applied by| n154
  n312 -->|Serves| n343
  n312 -->|Applied by| n161
  n312 -->|Applied by| n143
  n312 -->|Applied by| n142
  n312 -->|Applied by| n163
  n312 -->|Applied by| n201
  n312 -->|Applied by| n77
  n313 -->|Serves| n343
  n313 -->|Applied by| n161
  n313 -->|Applied by| n154
  n313 -->|Applied by| n106
  n313 -->|Applied by| n99
  n313 -->|Applied by| n204
  n313 -->|Applied by| n203
  n314 -->|Serves| n334
  n314 -->|Applied by| n128
  n314 -->|Applied by| n577
  n315 -->|Serves| n341
  n315 -->|Applied by| n589
  n315 -->|Applied by| n178
  n315 -->|Applied by| n143
  n315 -->|Applied by| n11
  n315 -->|Applied by| n14
  n316 -->|Serves| n334
  n316 -->|Applied by| n154
  n316 -->|Applied by| n143
  n316 -->|Applied by| n161
  n317 -->|Serves| n341
  n317 -->|Applied by| n143
  n317 -->|Applied by| n597
  n318 -->|Serves| n341
  n318 -->|Applied by| n157
  n318 -->|Applied by| n141
  n319 -->|Serves| n334
  n319 -->|Applied by| n142
  n319 -->|Applied by| n151
  n319 -->|Applied by| n168
  n319 -->|Applied by| n22
  n320 -->|Serves| n343
  n320 -->|Applied by| n161
  n320 -->|Applied by| n106
  n320 -->|Applied by| n278
  n320 -->|Applied by| n279
  n320 -->|Applied by| n77
  n320 -->|Applied by| n154
  n320 -->|Applied by| n91
  n321 -->|Serves| n334
  n321 -->|Applied by| n256
  n321 -->|Applied by| n569
  n321 -->|Applied by| n558
  n321 -->|Applied by| n518
  n322 -->|Serves| n334
  n322 -->|Applied by| n18
  n322 -->|Applied by| n114
  n322 -->|Applied by| n110
  n322 -->|Applied by| n154
  n323 -->|Serves| n334
  n323 -->|Applied by| n282
  n323 -->|Applied by| n285
  n323 -->|Applied by| n284
  n324 -->|Serves| n343
  n324 -->|Applied by| n570
  n324 -->|Applied by| n567
  n324 -->|Applied by| n527
  n324 -->|Applied by| n526
  n325 -->|Serves| n334
  n325 -->|Applied by| n102
  n325 -->|Applied by| n96
  n325 -->|Applied by| n579
  n325 -->|Applied by| n584
  n325 -->|Applied by| n582
  n325 -->|Applied by| n550
  n325 -->|Applied by| n529
  n326 -->|Serves| n335
  n326 -->|Applied by| n270
  n326 -->|Applied by| n268
  n326 -->|Applied by| n257
  n326 -->|Applied by| n253
  n326 -->|Applied by| n292
  n326 -->|Applied by| n294
  n326 -->|Applied by| n246
  n326 -->|Applied by| n251
  n326 -->|Applied by| n493
  n326 -->|Applied by| n494
  n326 -->|Applied by| n500
  n326 -->|Applied by| n499
  n326 -->|Applied by| n497
  n326 -->|Applied by| n496
  n327 -->|Serves| n334
  n327 -->|Applied by| n77
  n327 -->|Applied by| n171
  n327 -->|Applied by| n504
  n327 -->|Applied by| n512
  n327 -->|Applied by| n515
  n328 -->|Serves| n334
  n328 -->|Applied by| n143
  n328 -->|Applied by| n170
  n329 -->|Serves| n334
  n329 -->|Applied by| n154
  n329 -->|Applied by| n515
  n330 -->|Serves| n334
  n330 -->|Applied by| n154
  n330 -->|Applied by| n168
  n330 -->|Applied by| n161
  n331 -->|Serves| n341
  n331 -->|Applied by| n597
  n331 -->|Applied by| n589
  n331 -->|Applied by| n208
  n331 -->|Applied by| n210
  n331 -->|Applied by| n214
  n331 -->|Applied by| n218
  n331 -->|Applied by| n215
  n331 -->|Applied by| n207
  n331 -->|Applied by| n206
  n331 -->|Applied by| n216
  n331 -->|Applied by| n217
  n339 -->|Refines| n334
  n340 -->|Accepts| n339
  n344 -->|Releases| n29
  n345 -->|Releases| n29
  n345 -->|Assembled by| n481
  n346 -->|Releases| n29
  n346 -->|Assembled by| n491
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
  n354 -->|Assembled by| n353
  n355 -->|Releases| n29
  n355 -->|Assembled by| n354
  n356 -->|Releases| n29
  n356 -->|Assembled by| n345
  n357 -->|Releases| n29
  n357 -->|Assembled by| n355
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
  n365 -->|Assembled by| n364
  n366 -->|Releases| n29
  n366 -->|Assembled by| n365
  n367 -->|Releases| n29
  n367 -->|Assembled by| n356
  n368 -->|Releases| n29
  n368 -->|Assembled by| n366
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
  n376 -->|Assembled by| n375
  n377 -->|Releases| n29
  n377 -->|Assembled by| n376
  n378 -->|Releases| n29
  n378 -->|Assembled by| n367
  n379 -->|Releases| n29
  n379 -->|Assembled by| n377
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
  n387 -->|Assembled by| n386
  n388 -->|Releases| n29
  n388 -->|Assembled by| n387
  n389 -->|Releases| n29
  n389 -->|Assembled by| n378
  n390 -->|Releases| n29
  n390 -->|Assembled by| n388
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
  n396 -->|Assembled by| n395
  n397 -->|Releases| n29
  n397 -->|Assembled by| n396
  n398 -->|Releases| n29
  n398 -->|Assembled by| n397
  n399 -->|Releases| n29
  n399 -->|Assembled by| n389
  n400 -->|Releases| n29
  n400 -->|Assembled by| n399
  n401 -->|Releases| n29
  n401 -->|Assembled by| n400
  n402 -->|Releases| n29
  n402 -->|Assembled by| n401
  n403 -->|Releases| n29
  n403 -->|Assembled by| n402
  n404 -->|Releases| n29
  n404 -->|Assembled by| n344
  n405 -->|Releases| n29
  n405 -->|Assembled by| n403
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
  n414 -->|Assembled by| n413
  n415 -->|Releases| n29
  n415 -->|Assembled by| n404
  n416 -->|Releases| n29
  n416 -->|Assembled by| n414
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
  n425 -->|Assembled by| n424
  n426 -->|Releases| n29
  n426 -->|Assembled by| n415
  n427 -->|Releases| n29
  n427 -->|Assembled by| n425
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
  n436 -->|Assembled by| n435
  n437 -->|Releases| n29
  n437 -->|Assembled by| n426
  n438 -->|Releases| n29
  n438 -->|Assembled by| n436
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
  n447 -->|Assembled by| n446
  n448 -->|Releases| n29
  n448 -->|Assembled by| n437
  n449 -->|Releases| n29
  n449 -->|Assembled by| n447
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
  n458 -->|Assembled by| n457
  n459 -->|Releases| n29
  n459 -->|Assembled by| n448
  n460 -->|Releases| n29
  n460 -->|Assembled by| n458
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
  n469 -->|Assembled by| n468
  n470 -->|Releases| n29
  n470 -->|Assembled by| n459
  n471 -->|Releases| n29
  n471 -->|Assembled by| n469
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
  n480 -->|Releases| n29
  n480 -->|Assembled by| n479
  n481 -->|Releases| n29
  n481 -->|Assembled by| n470
  n482 -->|Releases| n29
  n482 -->|Assembled by| n480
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
  n489 -->|Releases| n29
  n489 -->|Assembled by| n488
  n490 -->|Releases| n29
  n490 -->|Assembled by| n489
  n491 -->|Releases| n29
  n491 -->|Assembled by| n490
  n492 -->|In| n28
  n492 -->|Serves| n335
  n493 -->|In| n12
  n493 -->|In| n28
  n493 -->|Serves| n335
  n494 -->|In| n12
  n494 -->|In| n28
  n494 -->|Serves| n335
  n495 -->|Serves| n334
  n495 -->|Applied by| n22
  n496 -->|In| n12
  n496 -->|In| n28
  n496 -->|Serves| n335
  n497 -->|In| n12
  n497 -->|In| n28
  n497 -->|Serves| n335
  n498 -->|Serves| n335
  n498 -->|Applied by| n493
  n498 -->|Applied by| n494
  n498 -->|Applied by| n500
  n498 -->|Applied by| n499
  n498 -->|Applied by| n497
  n498 -->|Applied by| n496
  n498 -->|Applied by| n492
  n499 -->|In| n12
  n499 -->|In| n28
  n499 -->|Serves| n335
  n500 -->|In| n12
  n500 -->|In| n28
  n500 -->|Serves| n335
  n501 -->|Verifies| n511
  n501 -->|Verifies| n519
  n501 -->|In| n28
  n501 -->|Depends on| n517
  n501 -->|Depends on| n510
  n501 -->|Depends on| n217
  n502 -->|Verifies| n143
  n502 -->|Verifies| n170
  n502 -->|Verifies| n141
  n502 -->|Verifies| n611
  n502 -->|In| n28
  n502 -->|Depends on| n143
  n502 -->|Depends on| n19
  n502 -->|Depends on| n141
  n502 -->|Depends on| n110
  n502 -->|Depends on| n503
  n502 -->|Depends on| n217
  n504 -->|Verifies| n143
  n504 -->|Verifies| n161
  n504 -->|Verifies| n165
  n504 -->|Verifies| n170
  n504 -->|Verifies| n151
  n504 -->|Verifies| n280
  n504 -->|Verifies| n293
  n504 -->|Verifies| n291
  n504 -->|Verifies| n263
  n504 -->|Verifies| n269
  n504 -->|Verifies| n254
  n504 -->|Verifies| n281
  n504 -->|In| n28
  n504 -->|Depends on| n143
  n504 -->|Depends on| n19
  n504 -->|Depends on| n3
  n504 -->|Depends on| n508
  n504 -->|Depends on| n217
  n505 -->|Verifies| n140
  n505 -->|Verifies| n238
  n505 -->|In| n28
  n505 -->|Depends on| n140
  n505 -->|Depends on| n238
  n505 -->|Depends on| n506
  n505 -->|Depends on| n217
  n507 -->|Verifies| n144
  n507 -->|Verifies| n150
  n507 -->|Verifies| n149
  n507 -->|Verifies| n163
  n507 -->|Verifies| n160
  n507 -->|In| n28
  n507 -->|Depends on| n144
  n507 -->|Depends on| n150
  n507 -->|Depends on| n149
  n507 -->|Depends on| n163
  n507 -->|Depends on| n160
  n507 -->|Depends on| n516
  n507 -->|Depends on| n217
  n511 -->|Implements| n517
  n511 -->|Depends on| n510
  n512 -->|Verifies| n92
  n512 -->|Verifies| n142
  n512 -->|Verifies| n168
  n512 -->|Verifies| n157
  n512 -->|Verifies| n156
  n512 -->|Verifies| n287
  n512 -->|In| n28
  n512 -->|Depends on| n92
  n512 -->|Depends on| n509
  n512 -->|Depends on| n113
  n512 -->|Depends on| n5
  n512 -->|Depends on| n17
  n512 -->|Depends on| n19
  n512 -->|Depends on| n117
  n512 -->|Depends on| n217
  n514 -->|Verifies| n152
  n514 -->|In| n28
  n514 -->|Depends on| n152
  n514 -->|Depends on| n513
  n514 -->|Depends on| n217
  n515 -->|Verifies| n154
  n515 -->|In| n28
  n515 -->|Depends on| n154
  n515 -->|Depends on| n143
  n515 -->|Depends on| n19
  n515 -->|Depends on| n3
  n515 -->|Depends on| n217
  n518 -->|Chooses| n519
  n518 -->|Chooses| n511
  n518 -->|In| n28
  n519 -->|Implements| n517
  n519 -->|Depends on| n510
  n520 -->|Serves| n334
  n520 -->|Part of| n576
  n520 -->|Depends on| n19
  n520 -->|Depends on| n113
  n520 -->|Depends on| n117
  n520 -->|Depends on| n543
  n520 -->|Depends on| n534
  n520 -->|Depends on| n610
  n520 -->|Depends on| n571
  n521 -->|Verifies| n520
  n521 -->|In| n28
  n521 -->|Depends on| n520
  n521 -->|Depends on| n20
  n521 -->|Depends on| n117
  n521 -->|Depends on| n543
  n521 -->|Depends on| n522
  n521 -->|Depends on| n610
  n521 -->|Depends on| n217
  n523 -->|Serves| n334
  n523 -->|Part of| n576
  n523 -->|Depends on| n575
  n523 -->|Depends on| n547
  n523 -->|Depends on| n571
  n524 -->|Serves| n334
  n525 -->|Serves| n334
  n526 -->|In| n24
  n527 -->|In| n12
  n528 -->|Serves| n334
  n529 -->|Checks| n534
  n529 -->|Run by| n104
  n529 -->|Signed by| n548
  n530 -->|Checks| n534
  n530 -->|Run by| n85
  n530 -->|Signed by| n548
  n530 -->|Verifies| n247
  n530 -->|Verifies| n249
  n530 -->|Verifies| n248
  n530 -->|Verifies| n271
  n530 -->|Verifies| n272
  n530 -->|Verifies| n273
  n530 -->|Verifies| n288
  n530 -->|Verifies| n277
  n530 -->|Verifies| n276
  n530 -->|Verifies| n286
  n531 -->|Chooses| n557
  n531 -->|Chooses| n556
  n531 -->|In| n12
  n531 -->|In| n24
  n531 -->|Serves| n334
  n532 -->|In| n12
  n532 -->|Serves| n334
  n533 -->|Serves| n334
  n534 -->|Produced by| n29
  n535 -->|Serves| n334
  n536 -->|Serves| n334
  n537 -->|Its obligations| n536
  n537 -->|Its obligations| n545
  n537 -->|Its obligations| n524
  n537 -->|Its obligations| n528
  n537 -->|Its obligations| n525
  n537 -->|Its obligations| n535
  n537 -->|Its obligations| n533
  n540 -->|Checks| n538
  n540 -->|Run by| n552
  n540 -->|Signed by| n548
  n542 -->|Serves| n334
  n544 -->|Ships| n574
  n544 -->|Requires| n546
  n544 -->|Requires| n559
  n544 -->|Programs assembled for| n12
  n544 -->|Follows the policy| n549
  n545 -->|Serves| n334
  n546 -->|Signed by| n548
  n546 -->|Verifies| n555
  n549 -->|Its obligations| n536
  n549 -->|Its obligations| n525
  n550 -->|Ships| n534
  n550 -->|Ships| n538
  n550 -->|Deployed by| n77
  n550 -->|Programs assembled for| n12
  n550 -->|Follows the policy| n537
  n551 -->|Verifies| n552
  n551 -->|Verifies| n542
  n551 -->|In| n28
  n551 -->|Depends on| n552
  n551 -->|Depends on| n538
  n551 -->|Depends on| n542
  n551 -->|Depends on| n571
  n551 -->|Depends on| n541
  n551 -->|Depends on| n217
  n552 -->|Serves| n334
  n552 -->|Part of| n576
  n552 -->|Depends on| n538
  n552 -->|Depends on| n213
  n552 -->|Depends on| n542
  n552 -->|Depends on| n539
  n552 -->|Depends on| n571
  n553 -->|Verifies| n557
  n553 -->|Verifies| n556
  n553 -->|In| n28
  n553 -->|Depends on| n575
  n553 -->|Depends on| n547
  n553 -->|Depends on| n563
  n553 -->|Depends on| n113
  n553 -->|Depends on| n117
  n553 -->|Depends on| n289
  n553 -->|Depends on| n560
  n553 -->|Depends on| n217
  n555 -->|Depends on| n554
  n556 -->|Serves| n334
  n556 -->|Depends on| n113
  n556 -->|Depends on| n115
  n556 -->|Depends on| n117
  n556 -->|Depends on| n118
  n556 -->|Depends on| n289
  n556 -->|Depends on| n563
  n557 -->|Serves| n334
  n557 -->|Depends on| n575
  n557 -->|Depends on| n547
  n557 -->|Depends on| n560
  n557 -->|Depends on| n113
  n557 -->|Depends on| n563
  n558 -->|Chooses| n557
  n558 -->|Chooses| n556
  n558 -->|In| n28
  n559 -->|Signed by| n548
  n561 -->|Runs elsewhere| n544
  n561 -->|Its writer's settings| n560
  n562 -->|Serves| n334
  n562 -->|Part of| n576
  n562 -->|Depends on| n575
  n562 -->|Depends on| n547
  n562 -->|Depends on| n571
  n564 -->|Run by| n562
  n564 -->|Signed by| n548
  n566 -->|Requires| n564
  n566 -->|Deployed by| n523
  n566 -->|Programs assembled for| n12
  n566 -->|Follows the policy| n572
  n567 -->|In| n12
  n567 -->|In| n24
  n568 -->|Ships| n561
  n569 -->|In| n28
  n570 -->|In| n12
  n570 -->|In| n24
  n571 -->|Written in| n213
  n572 -->|Its obligations| n536
  n572 -->|Its obligations| n525
  n572 -->|Its obligations| n533
  n573 -->|Verifies| n562
  n573 -->|Verifies| n523
  n573 -->|In| n28
  n573 -->|Depends on| n562
  n573 -->|Depends on| n523
  n573 -->|Depends on| n575
  n573 -->|Depends on| n547
  n573 -->|Depends on| n565
  n573 -->|Depends on| n571
  n573 -->|Depends on| n217
  n576 -->|Deployed in| n12
  n577 -->|Chooses| n555
  n577 -->|In| n12
  n577 -->|In| n24
  n579 -->|Serves| n334
  n579 -->|Depends on| n113
  n579 -->|Depends on| n584
  n579 -->|Depends on| n5
  n579 -->|Depends on| n17
  n579 -->|Depends on| n8
  n579 -->|Depends on| n149
  n580 -->|In| n12
  n580 -->|In| n28
  n580 -->|Serves| n334
  n581 -->|Serves| n334
  n581 -->|Depends on| n117
  n581 -->|Depends on| n161
  n581 -->|Depends on| n113
  n581 -->|Depends on| n174
  n581 -->|Depends on| n5
  n581 -->|Depends on| n17
  n582 -->|Refines| n334
  n583 -->|Accepts| n582
  n589 -->|Serves| n334
  n589 -->|Depends on| n114
  n589 -->|Depends on| n210
  n593 -->|Written in| n213
  n594 -->|Serves| n334
  n594 -->|Applied by| n597
  n594 -->|Applied by| n25
  n595 -->|Serves| n334
  n595 -->|Applied by| n597
  n595 -->|Applied by| n589
  n595 -->|Applied by| n25
  n596 -->|In| n12
  n596 -->|In| n28
  n596 -->|Serves| n334
  n597 -->|Serves| n334
  n597 -->|Serves| n341
  n597 -->|Depends on| n25
  n597 -->|Depends on| n590
  n597 -->|Depends on| n593
  n597 -->|Depends on| n591
  n597 -->|Depends on| n592
  n597 -->|Depends on| n585
  n597 -->|Depends on| n5
  n597 -->|Depends on| n9
  n597 -->|Depends on| n23
  n597 -->|Depends on| n113
  n597 -->|Depends on| n17
  n597 -->|Depends on| n8
  n598 -->|Defined by| n601
  n598 -->|Read in| n604
  n598 -->|Depends on| n601
  n599 -->|Defined by| n601
  n599 -->|Read in| n604
  n599 -->|Depends on| n601
  n600 -->|Defined by| n601
  n600 -->|Read in| n604
  n600 -->|Depends on| n601
  n600 -->|Depends on| n604
  n602 -->|Defined by| n601
  n602 -->|Read in| n604
  n602 -->|Depends on| n601
  n602 -->|Depends on| n600
  n603 -->|Defined by| n601
  n603 -->|Read in| n604
  n603 -->|Depends on| n601
  n603 -->|Depends on| n607
  n603 -->|Depends on| n600
  n604 -->|Defined by| n601
  n604 -->|Read by| n597
  n604 -->|Uses| n226
  n605 -->|Serves| n334
  n605 -->|Depends on| n608
  n605 -->|Depends on| n601
  n605 -->|Depends on| n606
  n605 -->|Depends on| n210
  n609 -->|Serves| n334
  n609 -->|Depends on| n601
  n609 -->|Depends on| n607
  n609 -->|Depends on| n113
  n609 -->|Depends on| n599
  n609 -->|Depends on| n600
  n609 -->|Depends on| n602
  n609 -->|Depends on| n598
  n609 -->|Depends on| n603
  n609 -->|Depends on| n17
  n609 -->|Depends on| n18
  n609 -->|Depends on| n210
  n611 -->|Serves| n334
  n611 -->|Depends on| n110
  n611 -->|Depends on| n610
  n611 -->|Depends on| n116
  n611 -->|Depends on| n118
  n611 -->|Depends on| n17
  n611 -->|Depends on| n18
  n611 -->|Depends on| n210
  n22 -.->|Depends on| n18
  n588 -.->|Depends on| n590
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
