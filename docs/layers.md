# Layers

*The graph in force on 9 December 2026, ordered by distance to the goals.*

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
    n38["Every branch is classed by what decides it<br/><small>Architecture decision</small>"]:::held
    n39["A sample of two ways<br/><small>Function</small>"]:::held
    n40["The limit of the sample of two ways<br/><small>Decision</small>"]:::neutral
    n41["Where the sample's branch is<br/><small>Decision</small>"]:::neutral
    n42["What a dependency brings a branch<br/><small>Decision</small>"]:::neutral
  end
  subgraph browser["Trame · The page in a browser"]
    n43["Trame's page, assembled<br/><small>Architecture decision</small>"]:::unknown
    n44["The browser runs the page<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph command-scenarios["Trame · Scenarios of the commands"]
    n45["An adoption recorded<br/><small>Scenario</small>"]:::held
    n46["What an adoption is checked with<br/><small>Decision</small>"]:::neutral
    n47["An advance, in memory<br/><small>Scenario</small>"]:::held
    n48["What the engines an advance starts answer in a scenario<br/><small>Decision</small>"]:::neutral
    n49["What an amendment is checked with<br/><small>Decision</small>"]:::neutral
    n50["What the example is assembled for<br/><small>Decision</small>"]:::neutral
    n51["A body is read and checked<br/><small>Scenario</small>"]:::held
    n52["Bodies the reader is given<br/><small>Decision</small>"]:::neutral
    n53["The command line<br/><small>Scenario</small>"]:::held
    n54["A component assembled<br/><small>Scenario</small>"]:::held
    n55["A component run<br/><small>Scenario</small>"]:::violated
    n56["Declarations published<br/><small>Scenario</small>"]:::held
    n57["The doctor<br/><small>Scenario</small>"]:::held
    n58["The engine's API<br/><small>Scenario</small>"]:::held
    n59["Evidence brought back<br/><small>Scenario</small>"]:::held
    n60["Evidence given for someone<br/><small>Scenario</small>"]:::held
    n61["An example's output written again<br/><small>Scenario</small>"]:::held
    n62["The examples of a project, met<br/><small>Scenario</small>"]:::held
    n63["A library carries kinds<br/><small>Scenario</small>"]:::held
    n64["The laws, tested by their command<br/><small>Scenario</small>"]:::held
    n65["A command of a library the project chooses<br/><small>Scenario</small>"]:::violated
    n66["A library released<br/><small>Scenario</small>"]:::held
    n67["The manifest written<br/><small>Scenario</small>"]:::held
    n68["Measured on demand<br/><small>Scenario</small>"]:::held
    n69["Who a measure is recorded for<br/><small>Decision</small>"]:::neutral
    n70["The packages audited<br/><small>Scenario</small>"]:::held
    n71["The packages upgraded<br/><small>Scenario</small>"]:::held
    n72["The example's page, as it assembles it<br/><small>Scenario</small>"]:::held
    n73["The page delivered<br/><small>Scenario</small>"]:::held
    n74["Who a program is given, in the scenarios<br/><small>Decision</small>"]:::neutral
    n75["A program given the person who ships<br/><small>Scenario</small>"]:::held
    n76["A command of the project<br/><small>Scenario</small>"]:::violated
    n77["A project repaired<br/><small>Scenario</small>"]:::violated
    n78["What the scenarios ask of those projects<br/><small>Decision</small>"]:::neutral
    n79["A project started<br/><small>Scenario</small>"]:::held
    n80["A published value changed<br/><small>Scenario</small>"]:::held
    n81["The registry filled<br/><small>Scenario</small>"]:::held
    n82["Declarations rewritten<br/><small>Decision</small>"]:::neutral
    n83["What a program run in a scenario answers<br/><small>Decision</small>"]:::neutral
    n84["The projects of the repository the scenarios enter<br/><small>Decision</small>"]:::neutral
    n85["Shipments run, evidence given<br/><small>Scenario</small>"]:::held
    n86["Stages shipped in order<br/><small>Scenario</small>"]:::held
    n87["A Terraform module is checked<br/><small>Scenario</small>"]:::held
    n88["Terraform modules to check<br/><small>Decision</small>"]:::neutral
    n89["A value amended<br/><small>Scenario</small>"]:::held
    n90["Views asked of the example<br/><small>Decision</small>"]:::neutral
  end
  subgraph commands["Trame · Commands"]
    n91["The add-ons of a command the engine keeps<br/><small>Function</small>"]:::violated
    n92["Advance<br/><small>Entry point</small>"]:::held
    n93["Amend<br/><small>Entry point</small>"]:::held
    n94["An amendment prepared<br/><small>Function</small>"]:::held
    n95["Assemble a component<br/><small>Entry point</small>"]:::held
    n96["Assembler<br/><small>Function</small>"]:::held
    n97["Audit the packages<br/><small>Entry point</small>"]:::held
    n98["A command of the project, or a view<br/><small>Entry point</small>"]:::violated
    n99["Deliver<br/><small>Entry point</small>"]:::held
    n100["Ask the machine<br/><small>Entry point</small>"]:::held
    n101["Evidence brought back<br/><small>Function</small>"]:::held
    n102["Evidence given<br/><small>Function</small>"]:::held
    n103["Rewriting an example<br/><small>Function</small>"]:::held
    n104["Examples<br/><small>Entry point</small>"]:::held
    n105["Help<br/><small>Entry point</small>"]:::violated
    n106["Start a project<br/><small>Entry point</small>"]:::violated
    n107["Measure what the scenarios run<br/><small>Entry point</small>"]:::held
    n108["What the scenarios run is measured on demand, and kept as evidence<br/><small>Architecture decision</small>"]:::held
    n109["Preparation<br/><small>Function</small>"]:::held
    n110["The project's commands<br/><small>Function</small>"]:::violated
    n111["The project's page<br/><small>Function</small>"]:::held
    n112["Publish<br/><small>Entry point</small>"]:::held
    n113["Record evidence<br/><small>Entry point</small>"]:::held
    n114["A module of references<br/><small>Function</small>"]:::held
    n115["Fill the registry<br/><small>Entry point</small>"]:::held
    n116["Release a version<br/><small>Entry point</small>"]:::held
    n117["Render a view<br/><small>Function</small>"]:::violated
    n118["Run a component<br/><small>Entry point</small>"]:::violated
    n119["Ship<br/><small>Entry point</small>"]:::held
    n120["What a project takes, written<br/><small>Function</small>"]:::violated
    n121["Test the laws<br/><small>Entry point</small>"]:::held
    n122["Upgrade<br/><small>Entry point</small>"]:::held
    n123["Write the manifest<br/><small>Entry point</small>"]:::held
  end
  subgraph conventions["Trame · Conventions"]
    n124["How an amendment is named<br/><small>Decision</small>"]:::neutral
    n125["Default rank<br/><small>Decision</small>"]:::neutral
    n126["Documentation comment<br/><small>Decision</small>"]:::neutral
    n127["The frozen API<br/><small>Standard</small>"]:::neutral
    n128["The commands the engine keeps<br/><small>Decision</small>"]:::neutral
    n129["The language's names<br/><small>Decision</small>"]:::neutral
    n130["Project layout<br/><small>Decision</small>"]:::neutral
    n131["The prelude's public API<br/><small>Decision</small>"]:::neutral
    n132["How a project starts<br/><small>Decision</small>"]:::neutral
    n133["Names of steps<br/><small>Decision</small>"]:::neutral
    n134["Trame's commands<br/><small>Standard</small>"]:::neutral
    n135["Trame's environment<br/><small>Standard</small>"]:::neutral
    n136["Order of the view groups<br/><small>Decision</small>"]:::neutral
    n137["What a project takes<br/><small>Decision</small>"]:::neutral
  end
  subgraph delivery["Trame · Delivery"]
    n138["How a bundle is led<br/><small>Decision</small>"]:::neutral
    n139["Style of a delivered page<br/><small>Syntax element</small>"]:::held
    n140["The names a bundle is led by<br/><small>Function</small>"]:::held
  end
  subgraph doctor["Trame · Doctor"]
    n141["Asking<br/><small>Function</small>"]:::held
    n142["The clock gives the day<br/><small>Implementation</small>"]:::held
    n143["What the doctor writes, runs and waits for<br/><small>Decision</small>"]:::neutral
    n144["What the engine needs of the machine<br/><small>Port</small>"]:::neutral
    n145["What the engine asks the machine<br/><small>Technical choice</small>"]:::held
    n146["A file written is read back<br/><small>Implementation</small>"]:::held
    n147["The installer installs what a manifest names and writes its lockfile<br/><small>Implementation</small>"]:::held
    n148["A program runs with the engine's loader, and prints what it says<br/><small>Implementation</small>"]:::held
    n149["The registry answers about the packages<br/><small>Implementation</small>"]:::held
    n150["A run is kept, and given back until a file it read changes<br/><small>Implementation</small>"]:::held
    n151["A server listens on a port the system gives<br/><small>Implementation</small>"]:::held
    n152["The time passes<br/><small>Implementation</small>"]:::held
    n153["A directory copied is the same as the original<br/><small>Implementation</small>"]:::held
  end
  subgraph documents["Trame · Documents"]
    n154["Documents written in the library's language<br/><small>Technical choice</small>"]:::held
    n155["Settings of the documents<br/><small>Decision</small>"]:::neutral
    n156["The punctuation is the language's<br/><small>Architecture decision</small>"]:::held
    n157["Visible text<br/><small>Function</small>"]:::held
  end
  subgraph engine["Trame · Engine"]
    n158["Assembly<br/><small>Function</small>"]:::held
    n159["Compilation API<br/><small>Function</small>"]:::held
    n160["Compiler<br/><small>Function</small>"]:::held
    n161["Cycles<br/><small>Function</small>"]:::held
    n162["Date bundle<br/><small>Function</small>"]:::held
    n163["Files an editor leaves<br/><small>Decision</small>"]:::neutral
    n164["The fingerprint of an engine<br/><small>Function</small>"]:::held
    n165["Length of a fingerprint<br/><small>Decision</small>"]:::neutral
    n166["Fingerprints<br/><small>Function</small>"]:::held
    n167["A measure in a fresh process<br/><small>Function</small>"]:::held
    n168["Pseudo-random generator<br/><small>Function</small>"]:::held
    n169["Graph<br/><small>Function</small>"]:::held
    n170["Judged harder<br/><small>Function</small>"]:::held
    n171["What tells a project's runs apart<br/><small>Decision</small>"]:::neutral
    n172["Laws<br/><small>Function</small>"]:::held
    n173["The laws are requirements<br/><small>Architecture decision</small>"]:::held
    n174["Lock<br/><small>Function</small>"]:::held
    n175["Machine outputs<br/><small>Function</small>"]:::held
    n176["The days of history a page offers<br/><small>Decision</small>"]:::neutral
    n177["Payload<br/><small>Function</small>"]:::held
    n178["Positions<br/><small>Function</small>"]:::held
    n179["Project<br/><small>Function</small>"]:::held
    n180["The runs of a project<br/><small>Function</small>"]:::held
    n181["References<br/><small>Function</small>"]:::held
    n182["The engine started again<br/><small>Function</small>"]:::held
    n183["A shipment's pipeline<br/><small>Function</small>"]:::held
    n184["Static reading<br/><small>Function</small>"]:::held
    n185["The language receives the graph's values<br/><small>Architecture decision</small>"]:::held
    n186["Options of the static reading<br/><small>Decision</small>"]:::neutral
    n187["Views<br/><small>Function</small>"]:::held
    n188["Watching a project<br/><small>Function</small>"]:::held
    n189["Wiring<br/><small>Function</small>"]:::held
  end
  subgraph generations["Trame · Generations"]
    n190["Accept a candidate<br/><small>Requirement</small>"]:::held
    n191["What a candidate needs to be accepted<br/><small>Acceptance criteria</small>"]:::held
    n192["What an advance assembles<br/><small>Decision</small>"]:::neutral
    n193["The engine a project runs<br/><small>Decision</small>"]:::neutral
    n194["Generations that share the language<br/><small>Decision</small>"]:::neutral
    n195["Records of the releases<br/><small>Function</small>"]:::held
    n196["Releases of the engine<br/><small>Decision</small>"]:::neutral
  end
  subgraph languages["Trame · Languages"]
    n197["Drivers<br/><small>Function</small>"]:::held
    n198["What a writer writes is read back before it is written<br/><small>Architecture decision</small>"]:::held
  end
  subgraph laws["Trame · Laws"]
    n199["Answers without crashing<br/><small>Requirement</small>"]:::held
    n200["Criteria of the answers without crashing<br/><small>Acceptance criteria</small>"]:::held
    n201["A blocking hole has an owner<br/><small>Requirement</small>"]:::held
    n202["Criteria of the owner of a blocking hole<br/><small>Acceptance criteria</small>"]:::held
    n203["The resolution returns only what it is given<br/><small>Requirement</small>"]:::held
    n204["Criteria of the closed resolution<br/><small>Acceptance criteria</small>"]:::held
    n205["Complete declaration<br/><small>Requirement</small>"]:::held
    n206["Criteria of the complete declaration<br/><small>Acceptance criteria</small>"]:::held
    n207["Complete declaration of a view<br/><small>Requirement</small>"]:::held
    n208["Criteria of the declaration of a view<br/><small>Acceptance criteria</small>"]:::held
    n209["A hole says what is wrong by its code<br/><small>Requirement</small>"]:::held
    n210["Criteria of the code of a hole<br/><small>Acceptance criteria</small>"]:::held
    n211["Produces only the intermediate format<br/><small>Requirement</small>"]:::held
    n212["Criteria of the intermediate format<br/><small>Acceptance criteria</small>"]:::held
    n213["The resolution does not depend on the order<br/><small>Requirement</small>"]:::held
    n214["Criteria of the resolution in any order<br/><small>Acceptance criteria</small>"]:::held
    n215["Same input, same answer<br/><small>Requirement</small>"]:::held
    n216["Criteria of the same answer<br/><small>Acceptance criteria</small>"]:::held
    n217["Kinds and views that can be trusted<br/><small>Goal</small>"]:::neutral
    n218["Without evidence, the status is unknown<br/><small>Requirement</small>"]:::held
    n219["Criteria of the status without evidence<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph libraries["Trame · Libraries"]
    n220["What belongs to a library<br/><small>Requirement</small>"]:::held
    n221["Criteria of what belongs to a library<br/><small>Acceptance criteria</small>"]:::held
    n222["Names of a library's releases<br/><small>Decision</small>"]:::neutral
    n223["A release is settled<br/><small>Requirement</small>"]:::held
    n224["Criteria of a settled release<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph messages["Trame · Messages"]
    n225["Messages of an advance<br/><small>Message catalog</small>"]:::neutral
    n226["Messages of the commands<br/><small>Message catalog</small>"]:::neutral
    n227["Messages of the compiler<br/><small>Message catalog</small>"]:::neutral
    n228["A catalog counts in its language<br/><small>Architecture decision</small>"]:::held
    n229["Messages of the drivers<br/><small>Message catalog</small>"]:::neutral
    n230["Words of Trame's views<br/><small>Message catalog</small>"]:::neutral
    n231["Words of the kinds<br/><small>Message catalog</small>"]:::neutral
    n232["Language<br/><small>Decision</small>"]:::neutral
    n233["Messages of the laws<br/><small>Message catalog</small>"]:::neutral
    n234["Messages of the outputs<br/><small>Message catalog</small>"]:::neutral
    n235["Messages of the platform<br/><small>Message catalog</small>"]:::neutral
    n236["Messages of the scenarios<br/><small>Message catalog</small>"]:::neutral
    n237["Messages of the views<br/><small>Message catalog</small>"]:::neutral
    n238["Words of the views<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Trame · Packages"]
    n239["Grammar of Bash<br/><small>Package</small>"]:::held
    n240["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n241["Grammar of CSS<br/><small>Package</small>"]:::held
    n242["The renderers of documents<br/><small>Package</small>"]:::neutral
    n243["esbuild<br/><small>Package</small>"]:::held
    n244["The commands every project runs<br/><small>Package</small>"]:::neutral
    n245["Grammar of HCL<br/><small>Package</small>"]:::held
    n246["Grammar of HTML<br/><small>Package</small>"]:::held
    n247["The judgment<br/><small>Package</small>"]:::neutral
    n248["The questions of the machine<br/><small>Package</small>"]:::neutral
    n249["Types of Node.js<br/><small>Package</small>"]:::held
    n250["npm's lockfile<br/><small>Standard</small>"]:::neutral
    n251["Audit of the packages<br/><small>Decision</small>"]:::neutral
    n252["The people of the repository<br/><small>Package</small>"]:::neutral
    n253["The standard library<br/><small>Package</small>"]:::neutral
    n254["tsx<br/><small>Package</small>"]:::held
    n255["Grammar of TypeScript<br/><small>Package</small>"]:::held
    n256["TypeScript<br/><small>Package</small>"]:::held
    n257["Order of versions<br/><small>Function</small>"]:::held
    n258["web-tree-sitter<br/><small>Package</small>"]:::held
    n259["Grammar of YAML<br/><small>Package</small>"]:::held
  end
  subgraph page["Trame · The page"]
    n260["Bundle of the page<br/><small>Decision</small>"]:::neutral
    n261["How the engine makes a page<br/><small>Technical choice</small>"]:::held
    n262["The page's program<br/><small>Decision</small>"]:::neutral
    n263["The page is the library's<br/><small>Architecture decision</small>"]:::held
  end
  subgraph platform["Trame · Platform"]
    n264["Amendments go in the sources<br/><small>Technical choice</small>"]:::held
    n265["The TypeScript compiler reads the declarations<br/><small>Technical choice</small>"]:::held
    n266["System files, for reading<br/><small>Implementation</small>"]:::unknown
    n267["Trees on disk<br/><small>Implementation</small>"]:::unknown
    n268["System files, for writing<br/><small>Implementation</small>"]:::unknown
    n269["Each origin its source<br/><small>Technical choice</small>"]:::held
    n270["Where the engine's own files are<br/><small>Decision</small>"]:::neutral
    n271["The engine's own files sit beside its code<br/><small>Technical choice</small>"]:::held
    n272["esbuild<br/><small>Implementation</small>"]:::unknown
    n273["esbuild bundles the page's program<br/><small>Technical choice</small>"]:::unknown
    n274["Example process<br/><small>Function</small>"]:::held
    n275["Example project<br/><small>Decision</small>"]:::neutral
    n276["Scenarios write in memory, over the disk<br/><small>Technical choice</small>"]:::held
    n277["Scenarios run in memory<br/><small>Technical choice</small>"]:::held
    n278["Amendments in place<br/><small>Implementation</small>"]:::held
    n279["Lines shown on an exit in test<br/><small>Decision</small>"]:::neutral
    n280["Packages by their local path<br/><small>Implementation</small>"]:::held
    n281["Packages from the local registry<br/><small>Implementation</small>"]:::held
    n282["Where the local registry is<br/><small>Decision</small>"]:::neutral
    n283["What the scenarios run is measured by V8<br/><small>Technical choice</small>"]:::held
    n284["What the scenarios run is measured by V8<br/><small>Architecture decision</small>"]:::held
    n285["Files in memory, over the disk<br/><small>Implementation</small>"]:::held
    n286["Temporary directories in memory<br/><small>Decision</small>"]:::neutral
    n287["Terminal in memory<br/><small>Function</small>"]:::held
    n288["Command line<br/><small>Implementation</small>"]:::held
    n289["SHA-256 hashes<br/><small>Implementation</small>"]:::held
    n290["On a machine, Node.js reads, writes and runs<br/><small>Technical choice</small>"]:::unknown
    n291["Node paths<br/><small>Implementation</small>"]:::held
    n292["NodePlatform<br/><small>Technical choice</small>"]:::held
    n293["Node process<br/><small>Implementation</small>"]:::unknown
    n294["Node programs<br/><small>Implementation</small>"]:::unknown
    n295["Node terminal<br/><small>Implementation</small>"]:::unknown
    n296["No installer in test<br/><small>Implementation</small>"]:::held
    n297["No registry in test<br/><small>Function</small>"]:::held
    n298["npm installs<br/><small>Implementation</small>"]:::unknown
    n299["npm's reports<br/><small>Implementation</small>"]:::unknown
    n300["The sources of the origins are chosen<br/><small>Architecture decision</small>"]:::held
    n301["The sources of each origin<br/><small>Port</small>"]:::neutral
    n302["Packages by their origin<br/><small>Implementation</small>"]:::held
    n303["Each package comes from where its reference says<br/><small>Technical choice</small>"]:::held
    n304["TypeScript compiler<br/><small>Implementation</small>"]:::held
    n305["Results kept in the process<br/><small>Implementation</small>"]:::held
    n306["A run is kept while what it reads is as it was<br/><small>Technical choice</small>"]:::held
    n307["Runs kept in the process<br/><small>Implementation</small>"]:::held
    n308["In the scenarios, runs are kept in the process<br/><small>Technical choice</small>"]:::held
    n309["On a machine, runs are kept on disk<br/><small>Technical choice</small>"]:::unknown
    n310["Runs kept on disk<br/><small>Implementation</small>"]:::unknown
    n311["Stopped clock<br/><small>Function</small>"]:::held
    n312["System clock<br/><small>Implementation</small>"]:::unknown
    n313["Day of the scenarios<br/><small>Decision</small>"]:::neutral
    n314["Time of the scenarios<br/><small>Decision</small>"]:::neutral
    n315["Trame's prelude<br/><small>Implementation</small>"]:::held
    n316["tree-sitter reads the bodies<br/><small>Technical choice</small>"]:::held
    n317["tsx loader<br/><small>Implementation</small>"]:::held
    n318["tsx runs TypeScript<br/><small>Technical choice</small>"]:::held
    n319["Runner of TypeScript<br/><small>Decision</small>"]:::neutral
    n320["V8's coverage<br/><small>Implementation</small>"]:::held
    n321["tree-sitter in WebAssembly<br/><small>Implementation</small>"]:::held
  end
  subgraph principles["Trame · Principles"]
    n322["Who acts is declared<br/><small>Architecture decision</small>"]:::violated
    n323["An amendment sits beside the value it changes<br/><small>Architecture decision</small>"]:::held
    n324["A change to a node is a claim<br/><small>Architecture decision</small>"]:::held
    n325["Trame runs the commands libraries offer<br/><small>Architecture decision</small>"]:::unknown
    n326["The data a product carries is a dataset<br/><small>Architecture decision</small>"]:::held
    n327["A product is delivered by a node of the graph<br/><small>Architecture decision</small>"]:::held
    n328["The engine: a graph like any product's<br/><small>Architecture decision</small>"]:::held
    n329["The engine is a provider, for Trame too<br/><small>Architecture decision</small>"]:::unknown
    n330["Every choice is a strategy of its domain<br/><small>Architecture decision</small>"]:::held
    n331["A literal in a body is an error<br/><small>Architecture decision</small>"]:::held
    n332["Evidence is sealed<br/><small>Architecture decision</small>"]:::held
    n333["Generations: frozen engines<br/><small>Architecture decision</small>"]:::held
    n334["The graph is written in TypeScript<br/><small>Architecture decision</small>"]:::held
    n335["The graph: the description of a product<br/><small>Architecture decision</small>"]:::held
    n336["The source carries the history<br/><small>Architecture decision</small>"]:::held
    n337["A key is made of its parts<br/><small>Architecture decision</small>"]:::held
    n338["A library is a Trame project, imported by path<br/><small>Architecture decision</small>"]:::held
    n339["A library is imported by its name<br/><small>Architecture decision</small>"]:::held
    n340["Every question of the machine is an add-on<br/><small>Architecture decision</small>"]:::unknown
    n341["Code holds no hidden decision<br/><small>Architecture decision</small>"]:::held
    n342["The prelude and the compiler know no kind of node<br/><small>Architecture decision</small>"]:::held
    n343["A literal in a kind or a view is an error<br/><small>Architecture decision</small>"]:::held
    n344["One output for each reader<br/><small>Architecture decision</small>"]:::held
    n345["The traversal API is the only way to read the graph<br/><small>Architecture decision</small>"]:::held
    n346["A package is used by its name<br/><small>Architecture decision</small>"]:::violated
    n347["What a command does is played in memory first<br/><small>Architecture decision</small>"]:::held
    n348["The prelude: the runtime of the language<br/><small>Architecture decision</small>"]:::held
    n349["A run is kept while what it reads is as it was<br/><small>Architecture decision</small>"]:::unknown
    n350["Trame's SDLC runs with std's tooling<br/><small>Architecture decision</small>"]:::unknown
    n351["A version ships through the graph<br/><small>Architecture decision</small>"]:::violated
    n352["A technology is chosen in one node<br/><small>Architecture decision</small>"]:::unknown
    n353["Trame builds Trame<br/><small>Architecture decision</small>"]:::held
    n354["An undecided value blocks; it does not crash<br/><small>Architecture decision</small>"]:::held
    n355["Without evidence, a status is unknown<br/><small>Architecture decision</small>"]:::held
    n356["Kinds and views: the vocabulary, as reviewed files<br/><small>Architecture decision</small>"]:::held
    n357["The words are in catalogs<br/><small>Architecture decision</small>"]:::held
  end
  subgraph product["Trame · Product"]
    n358["Candidate dates<br/><small>Decision</small>"]:::neutral
    n359["Claim sets<br/><small>Decision</small>"]:::neutral
    n360["A specification that runs<br/><small>Goal</small>"]:::neutral
    n361["A technology is changed in one node<br/><small>Goal</small>"]:::neutral
    n362["Nodes drawn per kind<br/><small>Decision</small>"]:::neutral
    n363["Owners drawn at random<br/><small>Decision</small>"]:::neutral
    n364["Values drawn by the laws<br/><small>Decision</small>"]:::neutral
    n365["Sort problems by severity<br/><small>Requirement</small>"]:::held
    n366["Criteria of the sort by severity<br/><small>Acceptance criteria</small>"]:::held
    n367["A single source of truth<br/><small>Goal</small>"]:::neutral
    n368["Every choice is a strategy of its domain<br/><small>Goal</small>"]:::neutral
    n369["Values drawn by the laws of a structure<br/><small>Decision</small>"]:::neutral
    n370["What is generic is written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Trame · Releases"]
    n371["Generation 1<br/><small>Release</small>"]:::neutral
    n372["Generation 10<br/><small>Release</small>"]:::neutral
    n373["Generation 100<br/><small>Release</small>"]:::neutral
    n374["Generation 101<br/><small>Release</small>"]:::neutral
    n375["Generation 102<br/><small>Release</small>"]:::neutral
    n376["Generation 103<br/><small>Release</small>"]:::neutral
    n377["Generation 104<br/><small>Release</small>"]:::neutral
    n378["Generation 105<br/><small>Release</small>"]:::neutral
    n379["Generation 106<br/><small>Release</small>"]:::neutral
    n380["Generation 107<br/><small>Release</small>"]:::neutral
    n381["Generation 108<br/><small>Release</small>"]:::neutral
    n382["Generation 109<br/><small>Release</small>"]:::neutral
    n383["Generation 11<br/><small>Release</small>"]:::neutral
    n384["Generation 110<br/><small>Release</small>"]:::neutral
    n385["Generation 111<br/><small>Release</small>"]:::neutral
    n386["Generation 112<br/><small>Release</small>"]:::neutral
    n387["Generation 113<br/><small>Release</small>"]:::neutral
    n388["Generation 114<br/><small>Release</small>"]:::neutral
    n389["Generation 115<br/><small>Release</small>"]:::neutral
    n390["Generation 116<br/><small>Release</small>"]:::neutral
    n391["Generation 117<br/><small>Release</small>"]:::neutral
    n392["Generation 118<br/><small>Release</small>"]:::neutral
    n393["Generation 119<br/><small>Release</small>"]:::neutral
    n394["Generation 12<br/><small>Release</small>"]:::neutral
    n395["Generation 120<br/><small>Release</small>"]:::neutral
    n396["Generation 121<br/><small>Release</small>"]:::neutral
    n397["Generation 122<br/><small>Release</small>"]:::neutral
    n398["Generation 123<br/><small>Release</small>"]:::neutral
    n399["Generation 124<br/><small>Release</small>"]:::neutral
    n400["Generation 125<br/><small>Release</small>"]:::neutral
    n401["Generation 126<br/><small>Release</small>"]:::neutral
    n402["Generation 127<br/><small>Release</small>"]:::neutral
    n403["Generation 128<br/><small>Release</small>"]:::neutral
    n404["Generation 129<br/><small>Release</small>"]:::neutral
    n405["Generation 13<br/><small>Release</small>"]:::neutral
    n406["Generation 130<br/><small>Release</small>"]:::neutral
    n407["Generation 131<br/><small>Release</small>"]:::neutral
    n408["Generation 132<br/><small>Release</small>"]:::neutral
    n409["Generation 133<br/><small>Release</small>"]:::neutral
    n410["Generation 134<br/><small>Release</small>"]:::neutral
    n411["Generation 135<br/><small>Release</small>"]:::neutral
    n412["Generation 136<br/><small>Release</small>"]:::neutral
    n413["Generation 137<br/><small>Release</small>"]:::neutral
    n414["Generation 138<br/><small>Release</small>"]:::neutral
    n415["Generation 139<br/><small>Release</small>"]:::neutral
    n416["Generation 14<br/><small>Release</small>"]:::neutral
    n417["Generation 140<br/><small>Release</small>"]:::neutral
    n418["Generation 141<br/><small>Release</small>"]:::neutral
    n419["Generation 142<br/><small>Release</small>"]:::neutral
    n420["Generation 143<br/><small>Release</small>"]:::neutral
    n421["Generation 144<br/><small>Release</small>"]:::neutral
    n422["Generation 145<br/><small>Release</small>"]:::neutral
    n423["Generation 146<br/><small>Release</small>"]:::neutral
    n424["Generation 147<br/><small>Release</small>"]:::neutral
    n425["Generation 148<br/><small>Release</small>"]:::neutral
    n426["Generation 149<br/><small>Release</small>"]:::neutral
    n427["Generation 15<br/><small>Release</small>"]:::neutral
    n428["Generation 150<br/><small>Release</small>"]:::neutral
    n429["Generation 151<br/><small>Release</small>"]:::neutral
    n430["Generation 152<br/><small>Release</small>"]:::neutral
    n431["Generation 153<br/><small>Release</small>"]:::neutral
    n432["Generation 154<br/><small>Release</small>"]:::neutral
    n433["Generation 155<br/><small>Release</small>"]:::neutral
    n434["Generation 156<br/><small>Release</small>"]:::neutral
    n435["Generation 157<br/><small>Release</small>"]:::neutral
    n436["Generation 158<br/><small>Release</small>"]:::neutral
    n437["Generation 16<br/><small>Release</small>"]:::neutral
    n438["Generation 17<br/><small>Release</small>"]:::neutral
    n439["Generation 18<br/><small>Release</small>"]:::neutral
    n440["Generation 19<br/><small>Release</small>"]:::neutral
    n441["Generation 2<br/><small>Release</small>"]:::neutral
    n442["Generation 20<br/><small>Release</small>"]:::neutral
    n443["Generation 21<br/><small>Release</small>"]:::neutral
    n444["Generation 22<br/><small>Release</small>"]:::neutral
    n445["Generation 23<br/><small>Release</small>"]:::neutral
    n446["Generation 24<br/><small>Release</small>"]:::neutral
    n447["Generation 25<br/><small>Release</small>"]:::neutral
    n448["Generation 26<br/><small>Release</small>"]:::neutral
    n449["Generation 27<br/><small>Release</small>"]:::neutral
    n450["Generation 28<br/><small>Release</small>"]:::neutral
    n451["Generation 29<br/><small>Release</small>"]:::neutral
    n452["Generation 3<br/><small>Release</small>"]:::neutral
    n453["Generation 30<br/><small>Release</small>"]:::neutral
    n454["Generation 31<br/><small>Release</small>"]:::neutral
    n455["Generation 32<br/><small>Release</small>"]:::neutral
    n456["Generation 33<br/><small>Release</small>"]:::neutral
    n457["Generation 34<br/><small>Release</small>"]:::neutral
    n458["Generation 35<br/><small>Release</small>"]:::neutral
    n459["Generation 36<br/><small>Release</small>"]:::neutral
    n460["Generation 37<br/><small>Release</small>"]:::neutral
    n461["Generation 38<br/><small>Release</small>"]:::neutral
    n462["Generation 39<br/><small>Release</small>"]:::neutral
    n463["Generation 4<br/><small>Release</small>"]:::neutral
    n464["Generation 40<br/><small>Release</small>"]:::neutral
    n465["Generation 41<br/><small>Release</small>"]:::neutral
    n466["Generation 42<br/><small>Release</small>"]:::neutral
    n467["Generation 43<br/><small>Release</small>"]:::neutral
    n468["Generation 44<br/><small>Release</small>"]:::neutral
    n469["Generation 45<br/><small>Release</small>"]:::neutral
    n470["Generation 46<br/><small>Release</small>"]:::neutral
    n471["Generation 47<br/><small>Release</small>"]:::neutral
    n472["Generation 48<br/><small>Release</small>"]:::neutral
    n473["Generation 49<br/><small>Release</small>"]:::neutral
    n474["Generation 5<br/><small>Release</small>"]:::neutral
    n475["Generation 50<br/><small>Release</small>"]:::neutral
    n476["Generation 51<br/><small>Release</small>"]:::neutral
    n477["Generation 52<br/><small>Release</small>"]:::neutral
    n478["Generation 53<br/><small>Release</small>"]:::neutral
    n479["Generation 54<br/><small>Release</small>"]:::neutral
    n480["Generation 55<br/><small>Release</small>"]:::neutral
    n481["Generation 56<br/><small>Release</small>"]:::neutral
    n482["Generation 57<br/><small>Release</small>"]:::neutral
    n483["Generation 58<br/><small>Release</small>"]:::neutral
    n484["Generation 59<br/><small>Release</small>"]:::neutral
    n485["Generation 6<br/><small>Release</small>"]:::neutral
    n486["Generation 60<br/><small>Release</small>"]:::neutral
    n487["Generation 61<br/><small>Release</small>"]:::neutral
    n488["Generation 62<br/><small>Release</small>"]:::neutral
    n489["Generation 63<br/><small>Release</small>"]:::neutral
    n490["Generation 64<br/><small>Release</small>"]:::neutral
    n491["Generation 65<br/><small>Release</small>"]:::neutral
    n492["Generation 66<br/><small>Release</small>"]:::neutral
    n493["Generation 67<br/><small>Release</small>"]:::neutral
    n494["Generation 68<br/><small>Release</small>"]:::neutral
    n495["Generation 69<br/><small>Release</small>"]:::neutral
    n496["Generation 7<br/><small>Release</small>"]:::neutral
    n497["Generation 70<br/><small>Release</small>"]:::neutral
    n498["Generation 71<br/><small>Release</small>"]:::neutral
    n499["Generation 72<br/><small>Release</small>"]:::neutral
    n500["Generation 73<br/><small>Release</small>"]:::neutral
    n501["Generation 74<br/><small>Release</small>"]:::neutral
    n502["Generation 75<br/><small>Release</small>"]:::neutral
    n503["Generation 76<br/><small>Release</small>"]:::neutral
    n504["Generation 77<br/><small>Release</small>"]:::neutral
    n505["Generation 78<br/><small>Release</small>"]:::neutral
    n506["Generation 79<br/><small>Release</small>"]:::neutral
    n507["Generation 8<br/><small>Release</small>"]:::neutral
    n508["Generation 80<br/><small>Release</small>"]:::neutral
    n509["Generation 81<br/><small>Release</small>"]:::neutral
    n510["Generation 82<br/><small>Release</small>"]:::neutral
    n511["Generation 83<br/><small>Release</small>"]:::neutral
    n512["Generation 84<br/><small>Release</small>"]:::neutral
    n513["Generation 85<br/><small>Release</small>"]:::neutral
    n514["Generation 86<br/><small>Release</small>"]:::neutral
    n515["Generation 87<br/><small>Release</small>"]:::neutral
    n516["Generation 88<br/><small>Release</small>"]:::neutral
    n517["Generation 89<br/><small>Release</small>"]:::neutral
    n518["Generation 9<br/><small>Release</small>"]:::neutral
    n519["Generation 90<br/><small>Release</small>"]:::neutral
    n520["Generation 91<br/><small>Release</small>"]:::neutral
    n521["Generation 92<br/><small>Release</small>"]:::neutral
    n522["Generation 93<br/><small>Release</small>"]:::neutral
    n523["Generation 94<br/><small>Release</small>"]:::neutral
    n524["Generation 95<br/><small>Release</small>"]:::neutral
    n525["Generation 96<br/><small>Release</small>"]:::neutral
    n526["Generation 97<br/><small>Release</small>"]:::neutral
    n527["Generation 98<br/><small>Release</small>"]:::neutral
    n528["Generation 99<br/><small>Release</small>"]:::neutral
  end
  subgraph rendering["Trame · Rendering"]
    n529["The formats of a command's documents<br/><small>Technical choice</small>"]:::held
    n530["Documents in Markdown<br/><small>Technical choice</small>"]:::held
    n531["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n532["Kinds and views say what; renderers say how<br/><small>Architecture decision</small>"]:::held
    n533["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n534["The page in HTML<br/><small>Technical choice</small>"]:::held
    n535["Trame's documents, rendered by the library of documents<br/><small>Architecture decision</small>"]:::held
    n536["Figures in the terminal, as text<br/><small>Technical choice</small>"]:::held
    n537["The terminal in plain text<br/><small>Technical choice</small>"]:::held
  end
  subgraph scenarios["Trame · Scenarios"]
    n538["Add-ons, in the order chosen<br/><small>Scenario</small>"]:::held
    n539["What an audience asks is written before the body<br/><small>Scenario</small>"]:::held
    n540["An entry point for callers to identify, in the example<br/><small>Decision</small>"]:::neutral
    n541["A body amended runs amended<br/><small>Scenario</small>"]:::held
    n542["A day an amendment of a body is in force<br/><small>Decision</small>"]:::neutral
    n543["Each branch classed by what decides it<br/><small>Scenario</small>"]:::held
    n544["Branches to class<br/><small>Decision</small>"]:::neutral
    n545["The described engine compiles the example<br/><small>Scenario</small>"]:::held
    n546["V8 counts each way<br/><small>Scenario</small>"]:::held
    n547["The documents write in the decided language<br/><small>Scenario</small>"]:::held
    n548["How the documents write what they show, checked<br/><small>Decision</small>"]:::neutral
    n549["EngineReckons<br/><small>Scenario</small>"]:::held
    n550["Shape of the example<br/><small>Decision</small>"]:::neutral
    n551["C7: the example plays signing in and being admitted (SignedInDrivers), and the rules that guard a reservation (GuardedByRules)<br/><small>Amendment</small>"]:::neutral
    n552["Expected differences on the example<br/><small>Decision</small>"]:::neutral
    n553["The names the sample add-ons give, and the order a choice gives them in: the second first.<br/><small>Decision</small>"]:::neutral
    n554["The first sample add-on<br/><small>Function</small>"]:::held
    n555["The graph as before<br/><small>Scenario</small>"]:::held
    n556["An entry point guarded by rules, in the example<br/><small>Decision</small>"]:::neutral
    n557["The rules that guard an entry point are built with it<br/><small>Scenario</small>"]:::held
    n558["What the scenario of the judgment answers<br/><small>Decision</small>"]:::neutral
    n559["A project judges harder, never softer<br/><small>Scenario</small>"]:::held
    n560["The laws of the kinds hold<br/><small>Scenario</small>"]:::held
    n561["What the engine's reckoning is checked with<br/><small>Decision</small>"]:::neutral
    n562["A sample extension point<br/><small>Port</small>"]:::neutral
    n563["The sample add-ons, second first<br/><small>Technical choice</small>"]:::held
    n564["The second sample add-on<br/><small>Function</small>"]:::held
  end
  subgraph sdlc["Trame · SDLC"]
    n565["Advance<br/><small>Entry point</small>"]:::held
    n566["A generation advanced in one command<br/><small>Scenario</small>"]:::held
    n567["Who advances, and what changes<br/><small>Decision</small>"]:::neutral
    n568["Set the repository's settings<br/><small>Entry point</small>"]:::held
    n569["The decisions of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n570["The rules of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n571["GitHub merges once it holds, asked in a session<br/><small>Technical choice</small>"]:::unknown
    n572["GitHub merges once it holds, asked by its command line<br/><small>Technical choice</small>"]:::unknown
    n573["The candidate is checked by programs<br/><small>Obligation</small>"]:::neutral
    n574["The candidate plays the laws<br/><small>Check</small>"]:::unknown
    n575["The candidate runs on the machine<br/><small>Check</small>"]:::unknown
    n576["The commands Trame takes from std<br/><small>Technical choice</small>"]:::held
    n577["The commands Trame takes from libs/commands<br/><small>Technical choice</small>"]:::unknown
    n578["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n579["The candidate engine<br/><small>Artefact</small>"]:::unknown
    n580["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n581["The engine is verified<br/><small>Obligation</small>"]:::neutral
    n582["How a generation is made<br/><small>Policy</small>"]:::neutral
    n583["The graph page<br/><small>Artefact</small>"]:::unknown
    n584["How the graph page is opened<br/><small>Decision</small>"]:::neutral
    n585["The graph page opens<br/><small>Check</small>"]:::unknown
    n586["What the scenario of the graph page shows<br/><small>Decision</small>"]:::neutral
    n587["What the graph page is asked<br/><small>Function</small>"]:::held
    n588["How a generation advances<br/><small>Decision</small>"]:::neutral
    n589["Into the main branch<br/><small>Shipment</small>"]:::violated
    n590["The language serves what it says<br/><small>Obligation</small>"]:::neutral
    n591["The machine has what Trame needs<br/><small>Check</small>"]:::unknown
    n592["How the repository merges into main<br/><small>Decision</small>"]:::neutral
    n593["D2, decided on 4 and 5 December: the repository's site is published on GitHub Pages by its workflow (SiteWorkflow)<br/><small>Amendment</small>"]:::neutral
    n594["C7: libs/access is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n595["Trame's maintainers<br/><small>Role</small>"]:::neutral
    n596["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n597["How a change merges<br/><small>Policy</small>"]:::neutral
    n598["The next generation<br/><small>Shipment</small>"]:::violated
    n599["One site, made from the graphs<br/><small>Architecture decision</small>"]:::unknown
    n600["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
    n601["Open the graph page<br/><small>Entry point</small>"]:::held
    n602["Trame's settings, as std's commands read them<br/><small>Scenario</small>"]:::held
    n603["The machines Trame runs on<br/><small>Decision</small>"]:::neutral
    n604["What the machine runs, for Trame<br/><small>Function</small>"]:::unknown
    n605["How a version is carried across Trame's repository<br/><small>Function</small>"]:::held
    n606["How Trame's pull requests are opened<br/><small>Function</small>"]:::held
    n607["Trame's settings in the scenarios<br/><small>Technical choice</small>"]:::held
    n608["How Trame's site is made<br/><small>Function</small>"]:::held
    n609["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n610["trame plan runs in the engine<br/><small>Check</small>"]:::unknown
    n611["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n612["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n613["Read the repository's settings<br/><small>Entry point</small>"]:::held
    n614["The repository's projects<br/><small>Decision</small>"]:::neutral
    n615["C7: libs/access is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n616["The repository is read from GitHub<br/><small>Check</small>"]:::unknown
    n617["The repository left by hand, in the scenario<br/><small>Decision</small>"]:::neutral
    n618["The repository as decided<br/><small>Shipment</small>"]:::unknown
    n619["The repository's work on a machine<br/><small>Technical choice</small>"]:::unknown
    n620["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n621["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n622["The SDLC on the machine<br/><small>Technical choice</small>"]:::unknown
    n623["What the programs of Trame's SDLC say<br/><small>Message catalog</small>"]:::neutral
    n624["How the repository is set<br/><small>Policy</small>"]:::neutral
    n625["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
    n626["The repository's site<br/><small>Artefact</small>"]:::unknown
    n627["The way of the site<br/><small>Policy</small>"]:::neutral
    n628["The site Trame takes from std<br/><small>Technical choice</small>"]:::held
    n629["When the site is made on GitHub<br/><small>Decision</small>"]:::neutral
    n630["C7: libs/access is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n631["The site on GitHub Pages<br/><small>Shipment</small>"]:::unknown
    n632["What the repository's site holds<br/><small>Decision</small>"]:::neutral
    n633["The site's workflow<br/><small>Artefact</small>"]:::unknown
    n634["The engine<br/><small>Artefact</small>"]:::unknown
    n635["Trame's repository<br/><small>Decision</small>"]:::neutral
    n636["Trame's SDLC<br/><small>Component</small>"]:::neutral
    n637["What the machine must also have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph shipping["Trame · Shipping"]
    n638["A measure recorded<br/><small>Function</small>"]:::held
    n639["Where measures are kept<br/><small>Decision</small>"]:::neutral
    n640["The fingerprint of a program<br/><small>Decision</small>"]:::neutral
    n641["Who a program is given<br/><small>Function</small>"]:::held
    n642["Evidence of the SDLC<br/><small>Function</small>"]:::held
    n643["Evidence sealed by attribution<br/><small>Technical choice</small>"]:::held
    n644["The plan of a run elsewhere<br/><small>Function</small>"]:::held
    n645["Ship only what holds<br/><small>Requirement</small>"]:::held
    n646["Criteria of shipping only what holds<br/><small>Acceptance criteria</small>"]:::held
    n647["Where the SDLC's evidence is kept<br/><small>Decision</small>"]:::neutral
  end
  subgraph standards["Trame · Standards"]
    n648["The inspector protocol<br/><small>Standard</small>"]:::neutral
    n649["Source maps<br/><small>Standard</small>"]:::neutral
    n650["tree-sitter API<br/><small>Standard</small>"]:::neutral
    n651["TypeScript compiler API<br/><small>Standard</small>"]:::neutral
  end
  subgraph syntax["Trame · Syntax"]
    n652["What the engine's analyses answer<br/><small>Decision</small>"]:::neutral
    n653["What a check answered by a query reads<br/><small>Decision</small>"]:::neutral
    n654["Checks of a body<br/><small>Function</small>"]:::held
    n655["Captures<br/><small>Standard</small>"]:::neutral
    n656["Categories of literals<br/><small>Decision</small>"]:::neutral
    n657["How a literal is shown<br/><small>Decision</small>"]:::neutral
    n658["Roles of a literal<br/><small>Message catalog</small>"]:::neutral
    n659["tree-sitter says what it keeps aside<br/><small>Architecture decision</small>"]:::held
    n660["Every language is read alike, with tree-sitter<br/><small>Architecture decision</small>"]:::held
    n661["std's languages, read by the engine<br/><small>Technical choice</small>"]:::held
    n662["Syntax reader<br/><small>Function</small>"]:::held
  end
  subgraph terraform["Trame · Terraform"]
    n663["Attribute<br/><small>Syntax element</small>"]:::held
    n664["Comment<br/><small>Syntax element</small>"]:::held
    n665["Text<br/><small>Syntax element</small>"]:::held
    n666["HCL<br/><small>Standard</small>"]:::neutral
    n667["Value<br/><small>Syntax element</small>"]:::held
    n668["Module call<br/><small>Syntax element</small>"]:::held
    n669["Terraform<br/><small>Language</small>"]:::held
    n670["Checks of a Terraform module<br/><small>Function</small>"]:::held
    n671["What Terraform's resources may do<br/><small>Decision</small>"]:::neutral
    n672["Terraform modules<br/><small>Standard</small>"]:::neutral
    n673["Terraform's types<br/><small>Standard</small>"]:::neutral
    n674["Terraform writer<br/><small>Function</small>"]:::held
  end
  subgraph typescript["Trame · TypeScript"]
    n675["Names of a program<br/><small>Decision</small>"]:::neutral
    n676["TypeScript writer<br/><small>Function</small>"]:::held
  end
  n30 -->|Deployed in| n13
  n30 -->|Deployed in| n29
  n30 -->|Depends on| n5
  n33 -->|Serves| n368
  n33 -->|Depends on| n42
  n33 -->|Depends on| n35
  n33 -->|Depends on| n37
  n36 -->|Serves| n368
  n36 -->|Applied by| n37
  n36 -->|Applied by| n33
  n38 -->|Serves| n368
  n38 -->|Applied by| n34
  n38 -->|Applied by| n42
  n38 -->|Applied by| n35
  n38 -->|Applied by| n33
  n39 -->|Serves| n360
  n39 -->|Depends on| n40
  n43 -->|Serves| n360
  n43 -->|Applied by| n44
  n44 -->|In| n1
  n44 -->|Serves| n361
  n45 -->|Verifies| n113
  n45 -->|Verifies| n102
  n45 -->|In| n29
  n45 -->|Depends on| n113
  n45 -->|Depends on| n32
  n45 -->|Depends on| n20
  n45 -->|Depends on| n18
  n45 -->|Depends on| n130
  n45 -->|Depends on| n647
  n45 -->|Depends on| n46
  n45 -->|Depends on| n134
  n45 -->|Depends on| n236
  n47 -->|Verifies| n92
  n47 -->|Verifies| n164
  n47 -->|In| n29
  n47 -->|Depends on| n92
  n47 -->|Depends on| n21
  n47 -->|Depends on| n32
  n47 -->|Depends on| n28
  n47 -->|Depends on| n20
  n47 -->|Depends on| n18
  n47 -->|Depends on| n130
  n47 -->|Depends on| n6
  n47 -->|Depends on| n8
  n47 -->|Depends on| n134
  n47 -->|Depends on| n225
  n47 -->|Depends on| n48
  n47 -->|Depends on| n236
  n51 -->|Verifies| n662
  n51 -->|Verifies| n654
  n51 -->|Verifies| n321
  n51 -->|In| n29
  n51 -->|Depends on| n662
  n51 -->|Depends on| n654
  n51 -->|Depends on| n52
  n51 -->|Depends on| n229
  n51 -->|Depends on| n236
  n53 -->|Verifies| n288
  n53 -->|Verifies| n287
  n53 -->|In| n29
  n53 -->|Depends on| n5
  n53 -->|Depends on| n28
  n53 -->|Depends on| n134
  n53 -->|Depends on| n90
  n53 -->|Depends on| n235
  n53 -->|Depends on| n236
  n54 -->|Verifies| n95
  n54 -->|Verifies| n96
  n54 -->|Verifies| n158
  n54 -->|Verifies| n676
  n54 -->|Verifies| n674
  n54 -->|Verifies| n197
  n54 -->|Verifies| n311
  n54 -->|In| n29
  n54 -->|Depends on| n95
  n54 -->|Depends on| n32
  n54 -->|Depends on| n28
  n54 -->|Depends on| n134
  n54 -->|Depends on| n130
  n54 -->|Depends on| n50
  n54 -->|Depends on| n127
  n54 -->|Depends on| n226
  n54 -->|Depends on| n236
  n55 -->|Verifies| n118
  n55 -->|In| n29
  n55 -->|Depends on| n118
  n55 -->|Depends on| n21
  n55 -->|Depends on| n32
  n55 -->|Depends on| n134
  n55 -->|Depends on| n50
  n55 -->|Depends on| n83
  n55 -->|Depends on| n236
  n56 -->|Verifies| n112
  n56 -->|In| n29
  n56 -->|Depends on| n112
  n56 -->|Depends on| n32
  n56 -->|Depends on| n28
  n56 -->|Depends on| n20
  n56 -->|Depends on| n18
  n56 -->|Depends on| n130
  n56 -->|Depends on| n134
  n56 -->|Depends on| n226
  n56 -->|Depends on| n236
  n57 -->|Verifies| n100
  n57 -->|Verifies| n180
  n57 -->|Verifies| n307
  n57 -->|Verifies| n141
  n57 -->|Verifies| n142
  n57 -->|Verifies| n146
  n57 -->|Verifies| n153
  n57 -->|Verifies| n148
  n57 -->|Verifies| n150
  n57 -->|Verifies| n151
  n57 -->|Verifies| n152
  n57 -->|Verifies| n149
  n57 -->|Verifies| n147
  n57 -->|In| n29
  n57 -->|Depends on| n100
  n57 -->|Depends on| n21
  n57 -->|Depends on| n28
  n57 -->|Depends on| n143
  n57 -->|Depends on| n134
  n57 -->|Depends on| n226
  n57 -->|Depends on| n236
  n58 -->|Verifies| n109
  n58 -->|Verifies| n177
  n58 -->|Verifies| n162
  n58 -->|Verifies| n188
  n58 -->|In| n29
  n58 -->|Depends on| n109
  n58 -->|Depends on| n134
  n58 -->|Depends on| n130
  n58 -->|Depends on| n236
  n59 -->|Verifies| n101
  n59 -->|Verifies| n642
  n59 -->|In| n29
  n59 -->|Depends on| n101
  n59 -->|Depends on| n642
  n59 -->|Depends on| n8
  n59 -->|Depends on| n20
  n59 -->|Depends on| n18
  n59 -->|Depends on| n130
  n59 -->|Depends on| n3
  n59 -->|Depends on| n46
  n59 -->|Depends on| n78
  n59 -->|Depends on| n236
  n60 -->|Verifies| n113
  n60 -->|Verifies| n102
  n60 -->|In| n29
  n60 -->|Depends on| n113
  n60 -->|Depends on| n32
  n60 -->|Depends on| n20
  n60 -->|Depends on| n18
  n60 -->|Depends on| n130
  n60 -->|Depends on| n647
  n60 -->|Depends on| n78
  n60 -->|Depends on| n134
  n60 -->|Depends on| n236
  n61 -->|Verifies| n103
  n61 -->|In| n29
  n61 -->|Depends on| n103
  n61 -->|Depends on| n82
  n61 -->|Depends on| n236
  n62 -->|Verifies| n104
  n62 -->|In| n29
  n62 -->|Depends on| n104
  n62 -->|Depends on| n32
  n62 -->|Depends on| n134
  n62 -->|Depends on| n236
  n63 -->|Verifies| n160
  n63 -->|Verifies| n179
  n63 -->|In| n29
  n63 -->|Depends on| n160
  n63 -->|Depends on| n21
  n63 -->|Depends on| n20
  n63 -->|Depends on| n3
  n63 -->|Depends on| n84
  n63 -->|Depends on| n78
  n63 -->|Depends on| n642
  n63 -->|Depends on| n8
  n63 -->|Depends on| n236
  n64 -->|Verifies| n121
  n64 -->|In| n29
  n64 -->|Depends on| n121
  n64 -->|Depends on| n160
  n64 -->|Depends on| n187
  n64 -->|Depends on| n20
  n64 -->|Depends on| n28
  n64 -->|Depends on| n134
  n64 -->|Depends on| n226
  n64 -->|Depends on| n236
  n65 -->|Verifies| n98
  n65 -->|Verifies| n110
  n65 -->|Verifies| n105
  n65 -->|In| n29
  n65 -->|Depends on| n98
  n65 -->|Depends on| n105
  n65 -->|Depends on| n21
  n65 -->|Depends on| n28
  n65 -->|Depends on| n134
  n65 -->|Depends on| n78
  n65 -->|Depends on| n236
  n66 -->|Verifies| n116
  n66 -->|Verifies| n195
  n66 -->|Verifies| n281
  n66 -->|In| n29
  n66 -->|Depends on| n116
  n66 -->|Depends on| n21
  n66 -->|Depends on| n32
  n66 -->|Depends on| n28
  n66 -->|Depends on| n20
  n66 -->|Depends on| n18
  n66 -->|Depends on| n130
  n66 -->|Depends on| n84
  n66 -->|Depends on| n78
  n66 -->|Depends on| n134
  n66 -->|Depends on| n236
  n66 -->|Depends on| n647
  n67 -->|Verifies| n123
  n67 -->|Verifies| n302
  n67 -->|Verifies| n280
  n67 -->|Verifies| n296
  n67 -->|In| n29
  n67 -->|Depends on| n123
  n67 -->|Depends on| n21
  n67 -->|Depends on| n32
  n67 -->|Depends on| n6
  n67 -->|Depends on| n20
  n67 -->|Depends on| n18
  n67 -->|Depends on| n130
  n67 -->|Depends on| n84
  n67 -->|Depends on| n78
  n67 -->|Depends on| n134
  n67 -->|Depends on| n236
  n67 -->|Depends on| n129
  n68 -->|Verifies| n107
  n68 -->|Verifies| n109
  n68 -->|Verifies| n167
  n68 -->|Verifies| n182
  n68 -->|Verifies| n638
  n68 -->|Verifies| n160
  n68 -->|In| n29
  n68 -->|Depends on| n107
  n68 -->|Depends on| n109
  n68 -->|Depends on| n638
  n68 -->|Depends on| n28
  n68 -->|Depends on| n21
  n68 -->|Depends on| n8
  n68 -->|Depends on| n18
  n68 -->|Depends on| n134
  n68 -->|Depends on| n69
  n68 -->|Depends on| n236
  n70 -->|Verifies| n97
  n70 -->|Verifies| n297
  n70 -->|In| n29
  n70 -->|Depends on| n97
  n70 -->|Depends on| n21
  n70 -->|Depends on| n32
  n70 -->|Depends on| n28
  n70 -->|Depends on| n84
  n70 -->|Depends on| n134
  n70 -->|Depends on| n236
  n70 -->|Depends on| n251
  n71 -->|Verifies| n122
  n71 -->|Verifies| n302
  n71 -->|Verifies| n280
  n71 -->|In| n29
  n71 -->|Depends on| n122
  n71 -->|Depends on| n21
  n71 -->|Depends on| n32
  n71 -->|Depends on| n20
  n71 -->|Depends on| n18
  n71 -->|Depends on| n130
  n71 -->|Depends on| n84
  n71 -->|Depends on| n134
  n71 -->|Depends on| n236
  n72 -->|Verifies| n111
  n72 -->|In| n29
  n72 -->|Depends on| n111
  n72 -->|Depends on| n109
  n72 -->|Depends on| n134
  n72 -->|Depends on| n236
  n73 -->|Verifies| n99
  n73 -->|Verifies| n140
  n73 -->|In| n29
  n73 -->|Depends on| n99
  n73 -->|Depends on| n21
  n73 -->|Depends on| n32
  n73 -->|Depends on| n84
  n73 -->|Depends on| n78
  n73 -->|Depends on| n134
  n73 -->|Depends on| n236
  n75 -->|Verifies| n641
  n75 -->|In| n29
  n75 -->|Depends on| n641
  n75 -->|Depends on| n74
  n75 -->|Depends on| n134
  n75 -->|Depends on| n236
  n76 -->|Verifies| n98
  n76 -->|Verifies| n110
  n76 -->|Verifies| n105
  n76 -->|Verifies| n117
  n76 -->|In| n29
  n76 -->|Depends on| n98
  n76 -->|Depends on| n105
  n76 -->|Depends on| n110
  n76 -->|Depends on| n109
  n76 -->|Depends on| n21
  n76 -->|Depends on| n28
  n76 -->|Depends on| n134
  n76 -->|Depends on| n78
  n76 -->|Depends on| n226
  n76 -->|Depends on| n236
  n77 -->|Verifies| n106
  n77 -->|Verifies| n91
  n77 -->|Verifies| n120
  n77 -->|In| n29
  n77 -->|Depends on| n106
  n77 -->|Depends on| n21
  n77 -->|Depends on| n32
  n77 -->|Depends on| n20
  n77 -->|Depends on| n18
  n77 -->|Depends on| n132
  n77 -->|Depends on| n78
  n77 -->|Depends on| n134
  n77 -->|Depends on| n236
  n77 -->|Depends on| n137
  n77 -->|Depends on| n130
  n79 -->|Verifies| n106
  n79 -->|Verifies| n114
  n79 -->|Verifies| n120
  n79 -->|In| n29
  n79 -->|Depends on| n106
  n79 -->|Depends on| n21
  n79 -->|Depends on| n32
  n79 -->|Depends on| n20
  n79 -->|Depends on| n18
  n79 -->|Depends on| n130
  n79 -->|Depends on| n84
  n79 -->|Depends on| n78
  n79 -->|Depends on| n132
  n79 -->|Depends on| n193
  n79 -->|Depends on| n134
  n79 -->|Depends on| n236
  n79 -->|Depends on| n129
  n79 -->|Depends on| n137
  n80 -->|Verifies| n112
  n80 -->|Verifies| n174
  n80 -->|In| n29
  n80 -->|Depends on| n112
  n80 -->|Depends on| n8
  n80 -->|Depends on| n6
  n80 -->|Depends on| n28
  n80 -->|Depends on| n20
  n80 -->|Depends on| n18
  n80 -->|Depends on| n130
  n80 -->|Depends on| n134
  n80 -->|Depends on| n181
  n80 -->|Depends on| n49
  n80 -->|Depends on| n234
  n80 -->|Depends on| n236
  n81 -->|Verifies| n115
  n81 -->|Verifies| n281
  n81 -->|In| n29
  n81 -->|Depends on| n115
  n81 -->|Depends on| n21
  n81 -->|Depends on| n32
  n81 -->|Depends on| n134
  n81 -->|Depends on| n236
  n81 -->|Depends on| n129
  n81 -->|Depends on| n78
  n85 -->|Verifies| n119
  n85 -->|Verifies| n113
  n85 -->|Verifies| n102
  n85 -->|Verifies| n642
  n85 -->|Verifies| n183
  n85 -->|Verifies| n644
  n85 -->|Verifies| n289
  n85 -->|Verifies| n164
  n85 -->|In| n29
  n85 -->|Depends on| n119
  n85 -->|Depends on| n113
  n85 -->|Depends on| n21
  n85 -->|Depends on| n32
  n85 -->|Depends on| n28
  n85 -->|Depends on| n20
  n85 -->|Depends on| n18
  n85 -->|Depends on| n7
  n85 -->|Depends on| n8
  n85 -->|Depends on| n160
  n85 -->|Depends on| n3
  n85 -->|Depends on| n227
  n85 -->|Depends on| n130
  n85 -->|Depends on| n647
  n85 -->|Depends on| n84
  n85 -->|Depends on| n78
  n85 -->|Depends on| n134
  n85 -->|Depends on| n236
  n86 -->|Verifies| n119
  n86 -->|Verifies| n183
  n86 -->|In| n29
  n86 -->|Depends on| n119
  n86 -->|Depends on| n21
  n86 -->|Depends on| n28
  n86 -->|Depends on| n20
  n86 -->|Depends on| n18
  n86 -->|Depends on| n7
  n86 -->|Depends on| n8
  n86 -->|Depends on| n160
  n86 -->|Depends on| n3
  n86 -->|Depends on| n183
  n86 -->|Depends on| n226
  n86 -->|Depends on| n130
  n86 -->|Depends on| n647
  n86 -->|Depends on| n84
  n86 -->|Depends on| n78
  n86 -->|Depends on| n134
  n86 -->|Depends on| n236
  n87 -->|Verifies| n670
  n87 -->|In| n29
  n87 -->|Depends on| n662
  n87 -->|Depends on| n669
  n87 -->|Depends on| n670
  n87 -->|Depends on| n88
  n87 -->|Depends on| n236
  n89 -->|Verifies| n93
  n89 -->|Verifies| n94
  n89 -->|Verifies| n278
  n89 -->|In| n29
  n89 -->|Depends on| n93
  n89 -->|Depends on| n32
  n89 -->|Depends on| n20
  n89 -->|Depends on| n18
  n89 -->|Depends on| n134
  n89 -->|Depends on| n49
  n89 -->|Depends on| n236
  n91 -->|Serves| n360
  n91 -->|Depends on| n189
  n91 -->|Depends on| n226
  n92 -->|Serves| n360
  n92 -->|Part of| n30
  n92 -->|Depends on| n109
  n92 -->|Depends on| n164
  n92 -->|Depends on| n134
  n92 -->|Depends on| n130
  n92 -->|Depends on| n192
  n92 -->|Depends on| n190
  n92 -->|Depends on| n275
  n92 -->|Depends on| n313
  n92 -->|Depends on| n135
  n92 -->|Depends on| n22
  n92 -->|Depends on| n7
  n92 -->|Depends on| n6
  n92 -->|Depends on| n8
  n92 -->|Depends on| n18
  n92 -->|Depends on| n9
  n92 -->|Depends on| n165
  n92 -->|Depends on| n27
  n92 -->|Depends on| n226
  n92 -->|Depends on| n225
  n92 -->|Depends on| n193
  n92 -->|Depends on| n194
  n92 -->|Depends on| n196
  n92 -->|Depends on| n195
  n92 -->|Depends on| n3
  n92 -->|Depends on| n179
  n92 -->|Depends on| n129
  n93 -->|Serves| n367
  n93 -->|Part of| n30
  n93 -->|Depends on| n109
  n93 -->|Depends on| n94
  n93 -->|Depends on| n0
  n93 -->|Depends on| n27
  n93 -->|Depends on| n226
  n94 -->|Serves| n367
  n94 -->|Depends on| n109
  n94 -->|Depends on| n175
  n94 -->|Depends on| n19
  n94 -->|Depends on| n181
  n94 -->|Depends on| n179
  n94 -->|Depends on| n130
  n94 -->|Depends on| n18
  n94 -->|Depends on| n226
  n94 -->|Depends on| n124
  n95 -->|Serves| n360
  n95 -->|Part of| n30
  n95 -->|Depends on| n109
  n95 -->|Depends on| n96
  n95 -->|Depends on| n8
  n95 -->|Depends on| n18
  n95 -->|Depends on| n27
  n95 -->|Depends on| n226
  n96 -->|Serves| n360
  n96 -->|Depends on| n109
  n96 -->|Depends on| n158
  n96 -->|Depends on| n226
  n97 -->|Serves| n367
  n97 -->|Part of| n30
  n97 -->|Depends on| n109
  n97 -->|Depends on| n17
  n97 -->|Depends on| n251
  n97 -->|Depends on| n130
  n97 -->|Depends on| n6
  n97 -->|Depends on| n8
  n97 -->|Depends on| n18
  n97 -->|Depends on| n257
  n97 -->|Depends on| n27
  n97 -->|Depends on| n226
  n98 -->|Serves| n360
  n98 -->|Part of| n30
  n98 -->|Depends on| n134
  n98 -->|Depends on| n109
  n98 -->|Depends on| n117
  n98 -->|Depends on| n160
  n98 -->|Depends on| n187
  n98 -->|Depends on| n96
  n98 -->|Depends on| n110
  n98 -->|Depends on| n8
  n98 -->|Depends on| n18
  n98 -->|Depends on| n20
  n98 -->|Depends on| n27
  n98 -->|Depends on| n226
  n98 -->|Depends on| n94
  n98 -->|Depends on| n0
  n98 -->|Depends on| n111
  n98 -->|Depends on| n102
  n98 -->|Depends on| n101
  n98 -->|Depends on| n642
  n98 -->|Depends on| n638
  n99 -->|Serves| n360
  n99 -->|Part of| n30
  n99 -->|Depends on| n109
  n99 -->|Depends on| n158
  n99 -->|Depends on| n96
  n99 -->|Depends on| n2
  n99 -->|Depends on| n140
  n99 -->|Depends on| n260
  n99 -->|Depends on| n139
  n99 -->|Depends on| n6
  n99 -->|Depends on| n8
  n99 -->|Depends on| n18
  n99 -->|Depends on| n27
  n99 -->|Depends on| n226
  n100 -->|Serves| n360
  n100 -->|Part of| n30
  n100 -->|Depends on| n109
  n100 -->|Depends on| n144
  n100 -->|Depends on| n27
  n100 -->|Depends on| n226
  n100 -->|Depends on| n91
  n101 -->|Serves| n645
  n101 -->|Depends on| n642
  n101 -->|Depends on| n6
  n101 -->|Depends on| n18
  n101 -->|Depends on| n226
  n102 -->|Serves| n645
  n102 -->|Depends on| n134
  n102 -->|Depends on| n642
  n102 -->|Depends on| n226
  n103 -->|Serves| n360
  n103 -->|Depends on| n31
  n104 -->|Serves| n360
  n104 -->|Part of| n30
  n104 -->|Depends on| n109
  n104 -->|Depends on| n103
  n104 -->|Depends on| n6
  n104 -->|Depends on| n8
  n104 -->|Depends on| n18
  n104 -->|Depends on| n27
  n104 -->|Depends on| n134
  n104 -->|Depends on| n226
  n105 -->|Serves| n360
  n105 -->|Part of| n30
  n105 -->|Depends on| n109
  n105 -->|Depends on| n110
  n105 -->|Depends on| n187
  n105 -->|Depends on| n27
  n105 -->|Depends on| n226
  n106 -->|Serves| n367
  n106 -->|Part of| n30
  n106 -->|Depends on| n109
  n106 -->|Depends on| n130
  n106 -->|Depends on| n179
  n106 -->|Depends on| n19
  n106 -->|Depends on| n132
  n106 -->|Depends on| n193
  n106 -->|Depends on| n6
  n106 -->|Depends on| n8
  n106 -->|Depends on| n18
  n106 -->|Depends on| n27
  n106 -->|Depends on| n226
  n106 -->|Depends on| n20
  n106 -->|Depends on| n134
  n106 -->|Depends on| n114
  n106 -->|Depends on| n129
  n106 -->|Depends on| n91
  n106 -->|Depends on| n110
  n106 -->|Depends on| n120
  n106 -->|Depends on| n164
  n107 -->|Serves| n360
  n107 -->|Part of| n30
  n107 -->|Depends on| n109
  n107 -->|Depends on| n4
  n107 -->|Depends on| n27
  n108 -->|Serves| n368
  n108 -->|Applied by| n107
  n108 -->|Applied by| n167
  n108 -->|Applied by| n638
  n108 -->|Applied by| n639
  n109 -->|Serves| n360
  n109 -->|Depends on| n134
  n109 -->|Depends on| n160
  n109 -->|Depends on| n159
  n109 -->|Depends on| n172
  n109 -->|Depends on| n187
  n109 -->|Depends on| n174
  n109 -->|Depends on| n27
  n109 -->|Depends on| n20
  n109 -->|Depends on| n3
  n109 -->|Depends on| n365
  n109 -->|Depends on| n226
  n109 -->|Depends on| n130
  n109 -->|Depends on| n181
  n109 -->|Depends on| n110
  n109 -->|Depends on| n128
  n109 -->|Depends on| n175
  n109 -->|Depends on| n18
  n109 -->|Depends on| n6
  n109 -->|Depends on| n662
  n109 -->|Depends on| n177
  n109 -->|Depends on| n162
  n109 -->|Depends on| n167
  n109 -->|Depends on| n188
  n109 -->|Depends on| n179
  n110 -->|Serves| n360
  n110 -->|Depends on| n189
  n110 -->|Depends on| n226
  n111 -->|Serves| n360
  n111 -->|Depends on| n262
  n111 -->|Depends on| n96
  n111 -->|Depends on| n158
  n111 -->|Depends on| n2
  n111 -->|Depends on| n140
  n111 -->|Depends on| n260
  n111 -->|Depends on| n18
  n111 -->|Depends on| n226
  n112 -->|Serves| n367
  n112 -->|Part of| n30
  n112 -->|Depends on| n109
  n112 -->|Depends on| n174
  n112 -->|Depends on| n8
  n112 -->|Depends on| n27
  n112 -->|Depends on| n226
  n113 -->|Serves| n645
  n113 -->|Part of| n30
  n113 -->|Depends on| n134
  n113 -->|Depends on| n109
  n113 -->|Depends on| n102
  n113 -->|Depends on| n642
  n113 -->|Depends on| n8
  n113 -->|Depends on| n18
  n113 -->|Depends on| n27
  n113 -->|Depends on| n226
  n114 -->|Serves| n367
  n115 -->|Serves| n367
  n115 -->|Part of| n30
  n115 -->|Depends on| n109
  n115 -->|Depends on| n130
  n115 -->|Depends on| n179
  n115 -->|Depends on| n129
  n115 -->|Depends on| n6
  n115 -->|Depends on| n7
  n115 -->|Depends on| n18
  n115 -->|Depends on| n27
  n115 -->|Depends on| n226
  n116 -->|Serves| n367
  n116 -->|Part of| n30
  n116 -->|Depends on| n109
  n116 -->|Depends on| n130
  n116 -->|Depends on| n179
  n116 -->|Depends on| n175
  n116 -->|Depends on| n223
  n116 -->|Depends on| n222
  n116 -->|Depends on| n196
  n116 -->|Depends on| n195
  n116 -->|Depends on| n6
  n116 -->|Depends on| n8
  n116 -->|Depends on| n7
  n116 -->|Depends on| n18
  n116 -->|Depends on| n9
  n116 -->|Depends on| n165
  n116 -->|Depends on| n3
  n116 -->|Depends on| n27
  n116 -->|Depends on| n226
  n116 -->|Depends on| n225
  n116 -->|Depends on| n197
  n116 -->|Depends on| n119
  n116 -->|Depends on| n134
  n117 -->|Serves| n360
  n117 -->|Depends on| n109
  n117 -->|Depends on| n187
  n117 -->|Depends on| n27
  n118 -->|Serves| n360
  n118 -->|Part of| n30
  n118 -->|Depends on| n95
  n118 -->|Depends on| n20
  n119 -->|Serves| n645
  n119 -->|Part of| n30
  n119 -->|Depends on| n134
  n119 -->|Depends on| n109
  n119 -->|Depends on| n99
  n119 -->|Depends on| n158
  n119 -->|Depends on| n96
  n119 -->|Depends on| n642
  n119 -->|Depends on| n644
  n119 -->|Depends on| n645
  n119 -->|Depends on| n2
  n119 -->|Depends on| n140
  n119 -->|Depends on| n640
  n119 -->|Depends on| n20
  n119 -->|Depends on| n110
  n119 -->|Depends on| n6
  n119 -->|Depends on| n8
  n119 -->|Depends on| n18
  n119 -->|Depends on| n27
  n119 -->|Depends on| n164
  n119 -->|Depends on| n226
  n119 -->|Depends on| n111
  n119 -->|Depends on| n662
  n119 -->|Depends on| n641
  n120 -->|Serves| n367
  n120 -->|Depends on| n137
  n120 -->|Depends on| n132
  n120 -->|Depends on| n130
  n120 -->|Depends on| n179
  n120 -->|Depends on| n114
  n120 -->|Depends on| n6
  n120 -->|Depends on| n18
  n120 -->|Depends on| n226
  n121 -->|Serves| n360
  n121 -->|Part of| n30
  n121 -->|Depends on| n109
  n121 -->|Depends on| n160
  n121 -->|Depends on| n187
  n121 -->|Depends on| n172
  n121 -->|Depends on| n27
  n121 -->|Depends on| n226
  n122 -->|Serves| n367
  n122 -->|Part of| n30
  n122 -->|Depends on| n109
  n122 -->|Depends on| n6
  n122 -->|Depends on| n8
  n122 -->|Depends on| n18
  n122 -->|Depends on| n257
  n122 -->|Depends on| n20
  n122 -->|Depends on| n134
  n122 -->|Depends on| n27
  n122 -->|Depends on| n226
  n123 -->|Serves| n367
  n123 -->|Part of| n30
  n123 -->|Depends on| n109
  n123 -->|Depends on| n130
  n123 -->|Depends on| n179
  n123 -->|Depends on| n6
  n123 -->|Depends on| n8
  n123 -->|Depends on| n129
  n123 -->|Depends on| n19
  n123 -->|Depends on| n193
  n123 -->|Depends on| n18
  n123 -->|Depends on| n16
  n123 -->|Depends on| n250
  n123 -->|Depends on| n27
  n123 -->|Depends on| n226
  n123 -->|Depends on| n20
  n123 -->|Depends on| n134
  n140 -->|Serves| n360
  n140 -->|Depends on| n14
  n140 -->|Depends on| n138
  n141 -->|Serves| n360
  n141 -->|Depends on| n226
  n142 -->|Implements| n144
  n142 -->|Depends on| n3
  n142 -->|Depends on| n141
  n142 -->|Depends on| n226
  n145 -->|Chooses| n142
  n145 -->|Chooses| n146
  n145 -->|Chooses| n153
  n145 -->|Chooses| n148
  n145 -->|Chooses| n150
  n145 -->|Chooses| n151
  n145 -->|Chooses| n152
  n145 -->|Chooses| n149
  n145 -->|Chooses| n147
  n145 -->|In| n13
  n145 -->|In| n29
  n146 -->|Implements| n144
  n146 -->|Depends on| n7
  n146 -->|Depends on| n6
  n146 -->|Depends on| n8
  n146 -->|Depends on| n18
  n146 -->|Depends on| n143
  n146 -->|Depends on| n141
  n146 -->|Depends on| n226
  n147 -->|Implements| n144
  n147 -->|Depends on| n7
  n147 -->|Depends on| n6
  n147 -->|Depends on| n8
  n147 -->|Depends on| n16
  n147 -->|Depends on| n130
  n147 -->|Depends on| n18
  n147 -->|Depends on| n141
  n147 -->|Depends on| n226
  n148 -->|Implements| n144
  n148 -->|Depends on| n7
  n148 -->|Depends on| n8
  n148 -->|Depends on| n22
  n148 -->|Depends on| n18
  n148 -->|Depends on| n143
  n148 -->|Depends on| n141
  n148 -->|Depends on| n226
  n149 -->|Implements| n144
  n149 -->|Depends on| n17
  n149 -->|Depends on| n20
  n149 -->|Depends on| n141
  n149 -->|Depends on| n226
  n150 -->|Implements| n144
  n150 -->|Depends on| n7
  n150 -->|Depends on| n8
  n150 -->|Depends on| n11
  n150 -->|Depends on| n18
  n150 -->|Depends on| n143
  n150 -->|Depends on| n141
  n150 -->|Depends on| n226
  n151 -->|Implements| n144
  n151 -->|Depends on| n141
  n151 -->|Depends on| n226
  n152 -->|Implements| n144
  n152 -->|Depends on| n3
  n152 -->|Depends on| n143
  n152 -->|Depends on| n141
  n152 -->|Depends on| n226
  n153 -->|Implements| n144
  n153 -->|Depends on| n7
  n153 -->|Depends on| n8
  n153 -->|Depends on| n20
  n153 -->|Depends on| n18
  n153 -->|Depends on| n143
  n153 -->|Depends on| n141
  n153 -->|Depends on| n226
  n154 -->|In| n13
  n154 -->|In| n25
  n154 -->|In| n29
  n154 -->|In| n1
  n154 -->|Serves| n367
  n156 -->|Serves| n367
  n156 -->|Applied by| n154
  n156 -->|Applied by| n232
  n157 -->|Serves| n367
  n158 -->|Serves| n360
  n158 -->|Depends on| n134
  n158 -->|Depends on| n130
  n158 -->|Depends on| n18
  n158 -->|Depends on| n189
  n158 -->|Depends on| n19
  n158 -->|Depends on| n197
  n158 -->|Depends on| n227
  n158 -->|Depends on| n129
  n159 -->|Serves| n360
  n159 -->|Depends on| n125
  n159 -->|Depends on| n178
  n159 -->|Depends on| n181
  n159 -->|Depends on| n19
  n159 -->|Depends on| n130
  n159 -->|Depends on| n237
  n159 -->|Depends on| n183
  n159 -->|Depends on| n134
  n160 -->|Serves| n360
  n160 -->|Depends on| n130
  n160 -->|Depends on| n365
  n160 -->|Depends on| n161
  n160 -->|Depends on| n181
  n160 -->|Depends on| n178
  n160 -->|Depends on| n14
  n160 -->|Depends on| n6
  n160 -->|Depends on| n18
  n160 -->|Depends on| n184
  n160 -->|Depends on| n179
  n160 -->|Depends on| n169
  n160 -->|Depends on| n189
  n160 -->|Depends on| n197
  n160 -->|Depends on| n19
  n160 -->|Depends on| n227
  n160 -->|Depends on| n166
  n160 -->|Depends on| n164
  n160 -->|Depends on| n11
  n160 -->|Depends on| n129
  n160 -->|Depends on| n170
  n160 -->|Depends on| n653
  n160 -->|Depends on| n652
  n160 -->|Depends on| n655
  n160 -->|Depends on| n33
  n160 -->|Depends on| n34
  n160 -->|Depends on| n4
  n161 -->|Serves| n360
  n162 -->|Serves| n360
  n162 -->|Depends on| n134
  n162 -->|Depends on| n182
  n162 -->|Depends on| n3
  n162 -->|Depends on| n234
  n164 -->|Serves| n360
  n164 -->|Depends on| n130
  n164 -->|Depends on| n192
  n164 -->|Depends on| n179
  n164 -->|Depends on| n6
  n164 -->|Depends on| n18
  n164 -->|Depends on| n9
  n164 -->|Depends on| n165
  n166 -->|Serves| n360
  n167 -->|Serves| n360
  n167 -->|Depends on| n134
  n167 -->|Depends on| n182
  n167 -->|Depends on| n234
  n168 -->|Serves| n360
  n169 -->|Serves| n360
  n169 -->|Depends on| n19
  n169 -->|Depends on| n227
  n169 -->|Depends on| n178
  n169 -->|Depends on| n181
  n169 -->|Depends on| n155
  n169 -->|Depends on| n168
  n169 -->|Depends on| n369
  n169 -->|Depends on| n130
  n169 -->|Depends on| n257
  n169 -->|Depends on| n157
  n169 -->|Depends on| n166
  n170 -->|Serves| n360
  n170 -->|Depends on| n365
  n170 -->|Depends on| n227
  n172 -->|Serves| n360
  n172 -->|Depends on| n10
  n172 -->|Depends on| n197
  n172 -->|Depends on| n131
  n172 -->|Depends on| n130
  n172 -->|Depends on| n362
  n172 -->|Depends on| n359
  n172 -->|Depends on| n168
  n172 -->|Depends on| n363
  n172 -->|Depends on| n364
  n172 -->|Depends on| n181
  n172 -->|Depends on| n6
  n172 -->|Depends on| n18
  n172 -->|Depends on| n179
  n172 -->|Depends on| n169
  n172 -->|Depends on| n19
  n172 -->|Depends on| n129
  n172 -->|Depends on| n233
  n172 -->|Depends on| n205
  n172 -->|Depends on| n199
  n172 -->|Depends on| n201
  n172 -->|Depends on| n209
  n172 -->|Depends on| n218
  n172 -->|Depends on| n215
  n172 -->|Depends on| n213
  n172 -->|Depends on| n203
  n173 -->|Serves| n217
  n173 -->|Applied by| n172
  n173 -->|Applied by| n187
  n174 -->|Serves| n367
  n174 -->|Depends on| n130
  n174 -->|Depends on| n181
  n174 -->|Depends on| n6
  n174 -->|Depends on| n18
  n174 -->|Depends on| n19
  n174 -->|Depends on| n234
  n175 -->|Serves| n367
  n175 -->|Depends on| n178
  n175 -->|Depends on| n19
  n175 -->|Depends on| n234
  n177 -->|Serves| n360
  n177 -->|Depends on| n130
  n177 -->|Depends on| n358
  n177 -->|Depends on| n176
  n177 -->|Depends on| n3
  n177 -->|Depends on| n175
  n177 -->|Depends on| n187
  n177 -->|Depends on| n232
  n178 -->|Serves| n360
  n178 -->|Depends on| n651
  n179 -->|Serves| n360
  n179 -->|Depends on| n130
  n179 -->|Depends on| n6
  n179 -->|Depends on| n18
  n179 -->|Depends on| n193
  n179 -->|Depends on| n19
  n179 -->|Depends on| n129
  n180 -->|Serves| n360
  n180 -->|Implements| n11
  n180 -->|Depends on| n6
  n180 -->|Depends on| n18
  n180 -->|Depends on| n9
  n180 -->|Depends on| n171
  n180 -->|Depends on| n24
  n181 -->|Serves| n360
  n181 -->|Depends on| n220
  n182 -->|Serves| n360
  n182 -->|Depends on| n20
  n183 -->|Serves| n360
  n183 -->|Depends on| n226
  n184 -->|Serves| n360
  n184 -->|Depends on| n181
  n184 -->|Depends on| n186
  n184 -->|Depends on| n31
  n184 -->|Depends on| n10
  n184 -->|Depends on| n24
  n184 -->|Depends on| n9
  n184 -->|Depends on| n18
  n184 -->|Depends on| n178
  n184 -->|Depends on| n126
  n184 -->|Depends on| n227
  n184 -->|Depends on| n131
  n184 -->|Depends on| n19
  n185 -->|Serves| n367
  n185 -->|Applied by| n169
  n185 -->|Applied by| n187
  n187 -->|Serves| n360
  n187 -->|Depends on| n197
  n187 -->|Depends on| n125
  n187 -->|Depends on| n136
  n187 -->|Depends on| n130
  n187 -->|Depends on| n14
  n187 -->|Depends on| n6
  n187 -->|Depends on| n18
  n187 -->|Depends on| n19
  n187 -->|Depends on| n179
  n187 -->|Depends on| n234
  n187 -->|Depends on| n237
  n187 -->|Depends on| n207
  n187 -->|Depends on| n199
  n187 -->|Depends on| n215
  n187 -->|Depends on| n211
  n188 -->|Serves| n360
  n188 -->|Depends on| n6
  n188 -->|Depends on| n18
  n188 -->|Depends on| n130
  n188 -->|Depends on| n179
  n188 -->|Depends on| n163
  n189 -->|Serves| n360
  n189 -->|Depends on| n133
  n189 -->|Depends on| n130
  n189 -->|Depends on| n18
  n189 -->|Depends on| n19
  n189 -->|Depends on| n197
  n189 -->|Depends on| n227
  n190 -->|Refines| n360
  n191 -->|Accepts| n190
  n195 -->|Serves| n360
  n195 -->|Depends on| n196
  n197 -->|Serves| n360
  n197 -->|Depends on| n662
  n197 -->|Depends on| n654
  n197 -->|Depends on| n676
  n197 -->|Depends on| n669
  n197 -->|Depends on| n672
  n197 -->|Depends on| n674
  n197 -->|Depends on| n670
  n197 -->|Depends on| n14
  n197 -->|Depends on| n6
  n197 -->|Depends on| n18
  n197 -->|Depends on| n229
  n198 -->|Serves| n360
  n198 -->|Applied by| n197
  n199 -->|Refines| n217
  n200 -->|Accepts| n199
  n201 -->|Refines| n217
  n202 -->|Accepts| n201
  n203 -->|Refines| n217
  n204 -->|Accepts| n203
  n205 -->|Refines| n217
  n206 -->|Accepts| n205
  n207 -->|Refines| n217
  n208 -->|Accepts| n207
  n209 -->|Refines| n217
  n210 -->|Accepts| n209
  n211 -->|Refines| n217
  n212 -->|Accepts| n211
  n213 -->|Refines| n215
  n213 -->|Depends on| n215
  n214 -->|Accepts| n213
  n215 -->|Refines| n217
  n216 -->|Accepts| n215
  n218 -->|Refines| n217
  n219 -->|Accepts| n218
  n220 -->|Refines| n370
  n221 -->|Accepts| n220
  n223 -->|Refines| n370
  n224 -->|Accepts| n223
  n225 -->|Written in| n232
  n225 -->|Depends on| n232
  n226 -->|Written in| n232
  n226 -->|Depends on| n232
  n227 -->|Written in| n232
  n227 -->|Depends on| n232
  n228 -->|Serves| n367
  n228 -->|Applied by| n227
  n228 -->|Applied by| n237
  n228 -->|Applied by| n226
  n228 -->|Applied by| n236
  n228 -->|Applied by| n225
  n229 -->|Written in| n232
  n230 -->|Written in| n232
  n231 -->|Written in| n232
  n233 -->|Written in| n232
  n234 -->|Written in| n232
  n235 -->|Written in| n232
  n236 -->|Written in| n232
  n236 -->|Depends on| n232
  n237 -->|Written in| n232
  n237 -->|Depends on| n232
  n238 -->|Written in| n232
  n240 -->|Serves| n367
  n242 -->|Serves| n367
  n244 -->|Serves| n367
  n247 -->|Serves| n367
  n248 -->|Serves| n367
  n250 -->|Serves| n367
  n252 -->|Serves| n367
  n253 -->|Serves| n367
  n257 -->|Serves| n367
  n261 -->|In| n13
  n261 -->|In| n29
  n261 -->|Serves| n361
  n263 -->|Serves| n360
  n263 -->|Applied by| n261
  n264 -->|Chooses| n278
  n264 -->|In| n13
  n264 -->|In| n29
  n264 -->|Serves| n361
  n265 -->|Chooses| n304
  n265 -->|In| n13
  n265 -->|In| n29
  n265 -->|Serves| n361
  n266 -->|Implements| n6
  n267 -->|Implements| n7
  n268 -->|Implements| n8
  n269 -->|Chooses| n280
  n269 -->|Chooses| n281
  n269 -->|In| n13
  n269 -->|In| n29
  n271 -->|Chooses| n315
  n271 -->|In| n13
  n271 -->|In| n29
  n271 -->|Serves| n361
  n272 -->|Implements| n2
  n272 -->|Uses| n243
  n273 -->|Chooses| n272
  n273 -->|In| n13
  n273 -->|In| n29
  n273 -->|Serves| n361
  n274 -->|Implements| n20
  n274 -->|Implements| n22
  n274 -->|Implements| n21
  n274 -->|Depends on| n275
  n274 -->|Depends on| n18
  n274 -->|Depends on| n134
  n274 -->|Depends on| n235
  n276 -->|Chooses| n285
  n276 -->|Chooses| n296
  n276 -->|In| n29
  n276 -->|Serves| n361
  n277 -->|Chooses| n287
  n277 -->|Chooses| n311
  n277 -->|Chooses| n297
  n277 -->|Chooses| n274
  n277 -->|In| n29
  n277 -->|Serves| n361
  n278 -->|Implements| n0
  n278 -->|Depends on| n6
  n278 -->|Depends on| n8
  n280 -->|Implements| n301
  n280 -->|Depends on| n7
  n280 -->|Depends on| n8
  n280 -->|Depends on| n6
  n280 -->|Depends on| n18
  n281 -->|Implements| n301
  n281 -->|Depends on| n7
  n281 -->|Depends on| n8
  n281 -->|Depends on| n6
  n281 -->|Depends on| n18
  n281 -->|Depends on| n282
  n281 -->|Depends on| n130
  n283 -->|Chooses| n320
  n283 -->|In| n13
  n283 -->|In| n29
  n284 -->|Serves| n361
  n284 -->|Applied by| n320
  n284 -->|Applied by| n283
  n285 -->|Implements| n6
  n285 -->|Implements| n8
  n285 -->|Implements| n7
  n285 -->|Implements| n32
  n285 -->|Depends on| n18
  n285 -->|Depends on| n286
  n285 -->|Depends on| n235
  n287 -->|Implements| n27
  n287 -->|Implements| n28
  n287 -->|Depends on| n279
  n287 -->|Depends on| n235
  n288 -->|Implements| n5
  n288 -->|Depends on| n27
  n288 -->|Depends on| n134
  n288 -->|Depends on| n128
  n288 -->|Depends on| n235
  n289 -->|Implements| n9
  n290 -->|Chooses| n266
  n290 -->|Chooses| n268
  n290 -->|Chooses| n267
  n290 -->|Chooses| n293
  n290 -->|Chooses| n294
  n290 -->|Chooses| n295
  n290 -->|Chooses| n312
  n290 -->|Chooses| n299
  n290 -->|Chooses| n298
  n290 -->|In| n13
  n290 -->|Serves| n361
  n291 -->|Implements| n18
  n292 -->|Chooses| n291
  n292 -->|Chooses| n289
  n292 -->|Chooses| n288
  n292 -->|Chooses| n305
  n292 -->|In| n13
  n292 -->|In| n29
  n292 -->|Serves| n361
  n293 -->|Implements| n20
  n293 -->|Depends on| n319
  n293 -->|Depends on| n135
  n294 -->|Implements| n22
  n294 -->|Depends on| n319
  n295 -->|Implements| n27
  n295 -->|Depends on| n235
  n296 -->|Implements| n16
  n296 -->|Depends on| n8
  n296 -->|Depends on| n18
  n296 -->|Depends on| n130
  n296 -->|Depends on| n250
  n297 -->|Implements| n17
  n298 -->|Implements| n16
  n299 -->|Implements| n17
  n300 -->|Serves| n361
  n300 -->|Applied by| n301
  n300 -->|Applied by| n269
  n300 -->|Applied by| n302
  n302 -->|Depends on| n301
  n303 -->|Chooses| n302
  n303 -->|In| n13
  n303 -->|In| n29
  n303 -->|Serves| n361
  n304 -->|Implements| n31
  n304 -->|Uses| n256
  n304 -->|Uses| n249
  n305 -->|Implements| n10
  n306 -->|Chooses| n180
  n306 -->|In| n13
  n306 -->|In| n29
  n306 -->|Serves| n361
  n307 -->|Implements| n24
  n308 -->|Chooses| n307
  n308 -->|In| n29
  n308 -->|Serves| n361
  n309 -->|Chooses| n310
  n309 -->|In| n13
  n309 -->|Serves| n361
  n310 -->|Implements| n24
  n310 -->|Depends on| n130
  n310 -->|Depends on| n270
  n310 -->|Depends on| n164
  n310 -->|Depends on| n171
  n311 -->|Implements| n3
  n311 -->|Depends on| n313
  n311 -->|Depends on| n314
  n312 -->|Implements| n3
  n312 -->|Depends on| n135
  n315 -->|Implements| n19
  n315 -->|Depends on| n270
  n316 -->|Chooses| n321
  n316 -->|In| n13
  n316 -->|In| n29
  n316 -->|Serves| n361
  n317 -->|Implements| n14
  n317 -->|Uses| n254
  n317 -->|Depends on| n19
  n317 -->|Depends on| n129
  n318 -->|Chooses| n317
  n318 -->|In| n13
  n318 -->|In| n29
  n318 -->|Serves| n361
  n320 -->|Implements| n4
  n320 -->|Depends on| n648
  n320 -->|Depends on| n649
  n321 -->|Implements| n26
  n321 -->|Uses| n258
  n321 -->|Uses| n255
  n321 -->|Uses| n246
  n321 -->|Uses| n241
  n321 -->|Uses| n239
  n321 -->|Uses| n259
  n321 -->|Depends on| n235
  n322 -->|Serves| n360
  n322 -->|Applied by| n160
  n322 -->|Applied by| n106
  n323 -->|Serves| n367
  n323 -->|Applied by| n264
  n324 -->|Serves| n367
  n324 -->|Applied by| n160
  n324 -->|Applied by| n172
  n325 -->|Serves| n370
  n325 -->|Applied by| n576
  n325 -->|Applied by| n577
  n326 -->|Serves| n367
  n326 -->|Applied by| n166
  n326 -->|Applied by| n169
  n327 -->|Serves| n360
  n327 -->|Applied by| n99
  n327 -->|Applied by| n139
  n328 -->|Serves| n360
  n328 -->|Applied by| n30
  n328 -->|Applied by| n23
  n328 -->|Applied by| n15
  n328 -->|Applied by| n12
  n329 -->|Serves| n370
  n329 -->|Applied by| n577
  n329 -->|Applied by| n661
  n330 -->|Serves| n368
  n331 -->|Serves| n367
  n331 -->|Applied by| n160
  n331 -->|Applied by| n662
  n332 -->|Serves| n360
  n332 -->|Applied by| n643
  n333 -->|Serves| n360
  n333 -->|Applied by| n92
  n333 -->|Applied by| n190
  n333 -->|Applied by| n555
  n333 -->|Applied by| n552
  n334 -->|Serves| n360
  n334 -->|Applied by| n184
  n334 -->|Applied by| n31
  n334 -->|Applied by| n126
  n335 -->|Serves| n360
  n335 -->|Applied by| n160
  n335 -->|Applied by| n159
  n336 -->|Serves| n367
  n336 -->|Applied by| n174
  n336 -->|Applied by| n112
  n337 -->|Serves| n367
  n337 -->|Applied by| n160
  n337 -->|Applied by| n159
  n337 -->|Applied by| n177
  n337 -->|Applied by| n184
  n337 -->|Applied by| n172
  n338 -->|Serves| n370
  n338 -->|Applied by| n179
  n338 -->|Applied by| n160
  n338 -->|Applied by| n159
  n338 -->|Applied by| n181
  n338 -->|Applied by| n220
  n338 -->|Applied by| n92
  n339 -->|Serves| n370
  n339 -->|Applied by| n179
  n339 -->|Applied by| n172
  n339 -->|Applied by| n123
  n339 -->|Applied by| n116
  n339 -->|Applied by| n223
  n339 -->|Applied by| n222
  n340 -->|Serves| n360
  n340 -->|Applied by| n145
  n340 -->|Applied by| n637
  n341 -->|Serves| n367
  n341 -->|Applied by| n654
  n341 -->|Applied by| n197
  n341 -->|Applied by| n160
  n341 -->|Applied by| n12
  n341 -->|Applied by| n15
  n342 -->|Serves| n360
  n342 -->|Applied by| n172
  n342 -->|Applied by| n160
  n342 -->|Applied by| n179
  n343 -->|Serves| n367
  n343 -->|Applied by| n160
  n343 -->|Applied by| n662
  n344 -->|Serves| n367
  n344 -->|Applied by| n175
  n344 -->|Applied by| n158
  n345 -->|Serves| n360
  n345 -->|Applied by| n159
  n345 -->|Applied by| n169
  n345 -->|Applied by| n187
  n345 -->|Applied by| n23
  n346 -->|Serves| n370
  n346 -->|Applied by| n179
  n346 -->|Applied by| n123
  n346 -->|Applied by| n302
  n346 -->|Applied by| n303
  n346 -->|Applied by| n92
  n346 -->|Applied by| n172
  n346 -->|Applied by| n106
  n347 -->|Serves| n360
  n347 -->|Applied by| n276
  n347 -->|Applied by| n621
  n347 -->|Applied by| n607
  n347 -->|Applied by| n563
  n348 -->|Serves| n360
  n348 -->|Applied by| n19
  n348 -->|Applied by| n131
  n348 -->|Applied by| n127
  n348 -->|Applied by| n172
  n349 -->|Serves| n360
  n349 -->|Applied by| n306
  n349 -->|Applied by| n309
  n349 -->|Applied by| n308
  n350 -->|Serves| n370
  n350 -->|Applied by| n622
  n350 -->|Applied by| n619
  n350 -->|Applied by| n572
  n350 -->|Applied by| n571
  n351 -->|Serves| n360
  n351 -->|Applied by| n119
  n351 -->|Applied by| n113
  n351 -->|Applied by| n642
  n351 -->|Applied by| n647
  n351 -->|Applied by| n645
  n351 -->|Applied by| n598
  n351 -->|Applied by| n574
  n352 -->|Serves| n361
  n352 -->|Applied by| n292
  n352 -->|Applied by| n290
  n352 -->|Applied by| n277
  n352 -->|Applied by| n273
  n352 -->|Applied by| n316
  n352 -->|Applied by| n318
  n352 -->|Applied by| n265
  n352 -->|Applied by| n271
  n352 -->|Applied by| n530
  n352 -->|Applied by| n531
  n352 -->|Applied by| n537
  n352 -->|Applied by| n536
  n352 -->|Applied by| n534
  n352 -->|Applied by| n533
  n353 -->|Serves| n360
  n353 -->|Applied by| n92
  n353 -->|Applied by| n190
  n353 -->|Applied by| n545
  n353 -->|Applied by| n555
  n353 -->|Applied by| n560
  n354 -->|Serves| n360
  n354 -->|Applied by| n160
  n354 -->|Applied by| n189
  n355 -->|Serves| n360
  n355 -->|Applied by| n172
  n355 -->|Applied by| n560
  n356 -->|Serves| n360
  n356 -->|Applied by| n172
  n356 -->|Applied by| n187
  n356 -->|Applied by| n179
  n357 -->|Serves| n367
  n357 -->|Applied by| n662
  n357 -->|Applied by| n654
  n357 -->|Applied by| n227
  n357 -->|Applied by| n229
  n357 -->|Applied by| n233
  n357 -->|Applied by| n237
  n357 -->|Applied by| n234
  n357 -->|Applied by| n226
  n357 -->|Applied by| n225
  n357 -->|Applied by| n235
  n357 -->|Applied by| n236
  n365 -->|Refines| n360
  n366 -->|Accepts| n365
  n371 -->|Releases| n30
  n372 -->|Releases| n30
  n372 -->|Assembled by| n518
  n373 -->|Releases| n30
  n373 -->|Assembled by| n528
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
  n382 -->|Assembled by| n381
  n383 -->|Releases| n30
  n383 -->|Assembled by| n372
  n384 -->|Releases| n30
  n384 -->|Assembled by| n382
  n385 -->|Releases| n30
  n385 -->|Assembled by| n384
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
  n394 -->|Assembled by| n383
  n395 -->|Releases| n30
  n395 -->|Assembled by| n393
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
  n402 -->|Assembled by| n401
  n403 -->|Releases| n30
  n403 -->|Assembled by| n402
  n404 -->|Releases| n30
  n404 -->|Assembled by| n403
  n405 -->|Releases| n30
  n405 -->|Assembled by| n394
  n406 -->|Releases| n30
  n406 -->|Assembled by| n404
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
  n413 -->|Assembled by| n412
  n414 -->|Releases| n30
  n414 -->|Assembled by| n413
  n415 -->|Releases| n30
  n415 -->|Assembled by| n414
  n416 -->|Releases| n30
  n416 -->|Assembled by| n405
  n417 -->|Releases| n30
  n417 -->|Assembled by| n415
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
  n424 -->|Assembled by| n423
  n425 -->|Releases| n30
  n425 -->|Assembled by| n424
  n426 -->|Releases| n30
  n426 -->|Assembled by| n425
  n427 -->|Releases| n30
  n427 -->|Assembled by| n416
  n428 -->|Releases| n30
  n428 -->|Assembled by| n426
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
  n435 -->|Assembled by| n434
  n436 -->|Releases| n30
  n436 -->|Assembled by| n435
  n437 -->|Releases| n30
  n437 -->|Assembled by| n427
  n438 -->|Releases| n30
  n438 -->|Assembled by| n437
  n439 -->|Releases| n30
  n439 -->|Assembled by| n438
  n440 -->|Releases| n30
  n440 -->|Assembled by| n439
  n441 -->|Releases| n30
  n441 -->|Assembled by| n371
  n442 -->|Releases| n30
  n442 -->|Assembled by| n440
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
  n450 -->|Assembled by| n449
  n451 -->|Releases| n30
  n451 -->|Assembled by| n450
  n452 -->|Releases| n30
  n452 -->|Assembled by| n441
  n453 -->|Releases| n30
  n453 -->|Assembled by| n451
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
  n461 -->|Assembled by| n460
  n462 -->|Releases| n30
  n462 -->|Assembled by| n461
  n463 -->|Releases| n30
  n463 -->|Assembled by| n452
  n464 -->|Releases| n30
  n464 -->|Assembled by| n462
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
  n472 -->|Assembled by| n471
  n473 -->|Releases| n30
  n473 -->|Assembled by| n472
  n474 -->|Releases| n30
  n474 -->|Assembled by| n463
  n475 -->|Releases| n30
  n475 -->|Assembled by| n473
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
  n483 -->|Assembled by| n482
  n484 -->|Releases| n30
  n484 -->|Assembled by| n483
  n485 -->|Releases| n30
  n485 -->|Assembled by| n474
  n486 -->|Releases| n30
  n486 -->|Assembled by| n484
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
  n494 -->|Assembled by| n493
  n495 -->|Releases| n30
  n495 -->|Assembled by| n494
  n496 -->|Releases| n30
  n496 -->|Assembled by| n485
  n497 -->|Releases| n30
  n497 -->|Assembled by| n495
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
  n505 -->|Assembled by| n504
  n506 -->|Releases| n30
  n506 -->|Assembled by| n505
  n507 -->|Releases| n30
  n507 -->|Assembled by| n496
  n508 -->|Releases| n30
  n508 -->|Assembled by| n506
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
  n516 -->|Releases| n30
  n516 -->|Assembled by| n515
  n517 -->|Releases| n30
  n517 -->|Assembled by| n516
  n518 -->|Releases| n30
  n518 -->|Assembled by| n507
  n519 -->|Releases| n30
  n519 -->|Assembled by| n517
  n520 -->|Releases| n30
  n520 -->|Assembled by| n519
  n521 -->|Releases| n30
  n521 -->|Assembled by| n520
  n522 -->|Releases| n30
  n522 -->|Assembled by| n521
  n523 -->|Releases| n30
  n523 -->|Assembled by| n522
  n524 -->|Releases| n30
  n524 -->|Assembled by| n523
  n525 -->|Releases| n30
  n525 -->|Assembled by| n524
  n526 -->|Releases| n30
  n526 -->|Assembled by| n525
  n527 -->|Releases| n30
  n527 -->|Assembled by| n526
  n528 -->|Releases| n30
  n528 -->|Assembled by| n527
  n529 -->|In| n29
  n529 -->|Serves| n361
  n530 -->|In| n13
  n530 -->|In| n29
  n530 -->|Serves| n361
  n531 -->|In| n13
  n531 -->|In| n29
  n531 -->|Serves| n361
  n532 -->|Serves| n360
  n532 -->|Applied by| n23
  n533 -->|In| n13
  n533 -->|In| n29
  n533 -->|Serves| n361
  n534 -->|In| n13
  n534 -->|In| n29
  n534 -->|Serves| n361
  n535 -->|Serves| n361
  n535 -->|Applied by| n530
  n535 -->|Applied by| n531
  n535 -->|Applied by| n537
  n535 -->|Applied by| n536
  n535 -->|Applied by| n534
  n535 -->|Applied by| n533
  n535 -->|Applied by| n529
  n536 -->|In| n13
  n536 -->|In| n29
  n536 -->|Serves| n361
  n537 -->|In| n13
  n537 -->|In| n29
  n537 -->|Serves| n361
  n538 -->|Verifies| n554
  n538 -->|Verifies| n564
  n538 -->|In| n29
  n538 -->|Depends on| n562
  n538 -->|Depends on| n553
  n538 -->|Depends on| n236
  n539 -->|Verifies| n158
  n539 -->|Verifies| n676
  n539 -->|In| n29
  n539 -->|Depends on| n160
  n539 -->|Depends on| n20
  n539 -->|Depends on| n158
  n539 -->|Depends on| n3
  n539 -->|Depends on| n540
  n539 -->|Depends on| n236
  n541 -->|Verifies| n160
  n541 -->|Verifies| n189
  n541 -->|Verifies| n158
  n541 -->|Verifies| n676
  n541 -->|In| n29
  n541 -->|Depends on| n160
  n541 -->|Depends on| n20
  n541 -->|Depends on| n158
  n541 -->|Depends on| n127
  n541 -->|Depends on| n542
  n541 -->|Depends on| n236
  n543 -->|Verifies| n33
  n543 -->|Verifies| n160
  n543 -->|Verifies| n184
  n543 -->|In| n29
  n543 -->|Depends on| n33
  n543 -->|Depends on| n544
  n543 -->|Depends on| n160
  n543 -->|Depends on| n20
  n543 -->|Depends on| n3
  n543 -->|Depends on| n236
  n545 -->|Verifies| n160
  n545 -->|Verifies| n179
  n545 -->|Verifies| n184
  n545 -->|Verifies| n189
  n545 -->|Verifies| n169
  n545 -->|Verifies| n304
  n545 -->|Verifies| n317
  n545 -->|Verifies| n315
  n545 -->|Verifies| n285
  n545 -->|Verifies| n291
  n545 -->|Verifies| n274
  n545 -->|Verifies| n305
  n545 -->|In| n29
  n545 -->|Depends on| n160
  n545 -->|Depends on| n20
  n545 -->|Depends on| n3
  n545 -->|Depends on| n550
  n545 -->|Depends on| n236
  n546 -->|Verifies| n320
  n546 -->|Verifies| n39
  n546 -->|In| n29
  n546 -->|Depends on| n4
  n546 -->|Depends on| n39
  n546 -->|Depends on| n41
  n546 -->|Depends on| n236
  n547 -->|Verifies| n157
  n547 -->|Verifies| n257
  n547 -->|In| n29
  n547 -->|Depends on| n157
  n547 -->|Depends on| n257
  n547 -->|Depends on| n548
  n547 -->|Depends on| n236
  n549 -->|Verifies| n161
  n549 -->|Verifies| n168
  n549 -->|Verifies| n166
  n549 -->|Verifies| n181
  n549 -->|Verifies| n178
  n549 -->|In| n29
  n549 -->|Depends on| n161
  n549 -->|Depends on| n168
  n549 -->|Depends on| n166
  n549 -->|Depends on| n181
  n549 -->|Depends on| n178
  n549 -->|Depends on| n561
  n549 -->|Depends on| n236
  n551 -->|Amends| n550
  n554 -->|Implements| n562
  n554 -->|Depends on| n553
  n555 -->|Verifies| n109
  n555 -->|Verifies| n159
  n555 -->|Verifies| n187
  n555 -->|Verifies| n175
  n555 -->|Verifies| n174
  n555 -->|Verifies| n311
  n555 -->|In| n29
  n555 -->|Depends on| n109
  n555 -->|Depends on| n552
  n555 -->|Depends on| n130
  n555 -->|Depends on| n6
  n555 -->|Depends on| n18
  n555 -->|Depends on| n20
  n555 -->|Depends on| n134
  n555 -->|Depends on| n236
  n557 -->|Verifies| n158
  n557 -->|Verifies| n676
  n557 -->|In| n29
  n557 -->|Depends on| n160
  n557 -->|Depends on| n20
  n557 -->|Depends on| n158
  n557 -->|Depends on| n3
  n557 -->|Depends on| n556
  n557 -->|Depends on| n127
  n557 -->|Depends on| n236
  n559 -->|Verifies| n170
  n559 -->|In| n29
  n559 -->|Depends on| n170
  n559 -->|Depends on| n558
  n559 -->|Depends on| n236
  n560 -->|Verifies| n172
  n560 -->|In| n29
  n560 -->|Depends on| n172
  n560 -->|Depends on| n160
  n560 -->|Depends on| n20
  n560 -->|Depends on| n3
  n560 -->|Depends on| n236
  n563 -->|Chooses| n564
  n563 -->|Chooses| n554
  n563 -->|In| n29
  n564 -->|Implements| n562
  n564 -->|Depends on| n553
  n565 -->|Serves| n360
  n565 -->|Part of| n636
  n565 -->|Depends on| n20
  n565 -->|Depends on| n130
  n565 -->|Depends on| n134
  n565 -->|Depends on| n588
  n565 -->|Depends on| n579
  n565 -->|Depends on| n675
  n565 -->|Depends on| n623
  n566 -->|Verifies| n565
  n566 -->|In| n29
  n566 -->|Depends on| n565
  n566 -->|Depends on| n21
  n566 -->|Depends on| n134
  n566 -->|Depends on| n588
  n566 -->|Depends on| n567
  n566 -->|Depends on| n675
  n566 -->|Depends on| n236
  n568 -->|Serves| n360
  n568 -->|Part of| n636
  n568 -->|Depends on| n635
  n568 -->|Depends on| n592
  n568 -->|Depends on| n623
  n569 -->|Serves| n360
  n570 -->|Serves| n360
  n571 -->|In| n25
  n572 -->|In| n13
  n573 -->|Serves| n360
  n574 -->|Checks| n579
  n574 -->|Run by| n121
  n574 -->|Signed by| n595
  n575 -->|Checks| n579
  n575 -->|Run by| n100
  n575 -->|Signed by| n595
  n575 -->|Verifies| n266
  n575 -->|Verifies| n268
  n575 -->|Verifies| n267
  n575 -->|Verifies| n293
  n575 -->|Verifies| n294
  n575 -->|Verifies| n295
  n575 -->|Verifies| n312
  n575 -->|Verifies| n299
  n575 -->|Verifies| n298
  n575 -->|Verifies| n310
  n576 -->|Chooses| n606
  n576 -->|Chooses| n605
  n576 -->|In| n13
  n576 -->|In| n25
  n576 -->|Serves| n360
  n577 -->|In| n13
  n577 -->|Serves| n360
  n578 -->|Serves| n360
  n579 -->|Produced by| n30
  n580 -->|Serves| n360
  n581 -->|Serves| n360
  n582 -->|Its obligations| n581
  n582 -->|Its obligations| n590
  n582 -->|Its obligations| n569
  n582 -->|Its obligations| n573
  n582 -->|Its obligations| n570
  n582 -->|Its obligations| n580
  n582 -->|Its obligations| n578
  n585 -->|Checks| n583
  n585 -->|Run by| n601
  n585 -->|Signed by| n595
  n587 -->|Serves| n360
  n589 -->|Ships| n634
  n589 -->|Requires| n591
  n589 -->|Requires| n610
  n589 -->|Programs assembled for| n13
  n589 -->|Follows the policy| n597
  n590 -->|Serves| n360
  n591 -->|Signed by| n595
  n591 -->|Verifies| n604
  n593 -->|Amends| n592
  n594 -->|Amends| n592
  n596 -->|Serves| n360
  n596 -->|Applied by| n609
  n597 -->|Its obligations| n581
  n597 -->|Its obligations| n570
  n598 -->|Ships| n579
  n598 -->|Ships| n583
  n598 -->|Deployed by| n92
  n598 -->|Programs assembled for| n13
  n598 -->|Follows the policy| n582
  n599 -->|Serves| n360
  n599 -->|Applied by| n608
  n599 -->|Applied by| n628
  n599 -->|Applied by| n631
  n599 -->|Applied by| n633
  n600 -->|Verifies| n601
  n600 -->|Verifies| n587
  n600 -->|In| n29
  n600 -->|Depends on| n601
  n600 -->|Depends on| n583
  n600 -->|Depends on| n587
  n600 -->|Depends on| n623
  n600 -->|Depends on| n586
  n600 -->|Depends on| n236
  n601 -->|Serves| n360
  n601 -->|Part of| n636
  n601 -->|Depends on| n583
  n601 -->|Depends on| n232
  n601 -->|Depends on| n587
  n601 -->|Depends on| n584
  n601 -->|Depends on| n623
  n602 -->|Verifies| n606
  n602 -->|Verifies| n605
  n602 -->|Verifies| n608
  n602 -->|In| n29
  n602 -->|Depends on| n626
  n602 -->|Depends on| n632
  n602 -->|Depends on| n635
  n602 -->|Depends on| n592
  n602 -->|Depends on| n614
  n602 -->|Depends on| n130
  n602 -->|Depends on| n134
  n602 -->|Depends on| n313
  n602 -->|Depends on| n236
  n604 -->|Depends on| n603
  n605 -->|Serves| n360
  n605 -->|Depends on| n130
  n605 -->|Depends on| n132
  n605 -->|Depends on| n134
  n605 -->|Depends on| n135
  n605 -->|Depends on| n313
  n605 -->|Depends on| n614
  n606 -->|Serves| n360
  n606 -->|Depends on| n635
  n606 -->|Depends on| n592
  n606 -->|Depends on| n130
  n606 -->|Depends on| n614
  n607 -->|Chooses| n606
  n607 -->|Chooses| n605
  n607 -->|Chooses| n608
  n607 -->|In| n29
  n608 -->|Serves| n360
  n608 -->|Depends on| n626
  n608 -->|Depends on| n632
  n608 -->|Depends on| n614
  n608 -->|Depends on| n130
  n608 -->|Depends on| n134
  n609 -->|In| n13
  n609 -->|In| n25
  n610 -->|Signed by| n595
  n612 -->|Runs elsewhere| n589
  n612 -->|Its writer's settings| n611
  n613 -->|Serves| n360
  n613 -->|Part of| n636
  n613 -->|Depends on| n635
  n613 -->|Depends on| n592
  n613 -->|Depends on| n623
  n615 -->|Amends| n614
  n616 -->|Run by| n613
  n616 -->|Signed by| n595
  n618 -->|Requires| n616
  n618 -->|Deployed by| n568
  n618 -->|Programs assembled for| n13
  n618 -->|Follows the policy| n624
  n619 -->|In| n13
  n619 -->|In| n25
  n620 -->|Ships| n612
  n620 -->|Ships| n633
  n621 -->|In| n29
  n622 -->|In| n13
  n622 -->|In| n25
  n623 -->|Written in| n232
  n624 -->|Its obligations| n581
  n624 -->|Its obligations| n570
  n624 -->|Its obligations| n578
  n625 -->|Verifies| n613
  n625 -->|Verifies| n568
  n625 -->|In| n29
  n625 -->|Depends on| n613
  n625 -->|Depends on| n568
  n625 -->|Depends on| n635
  n625 -->|Depends on| n592
  n625 -->|Depends on| n617
  n625 -->|Depends on| n623
  n625 -->|Depends on| n236
  n627 -->|Its obligations| n570
  n628 -->|Chooses| n608
  n628 -->|In| n13
  n628 -->|Serves| n360
  n630 -->|Amends| n629
  n631 -->|Ships| n626
  n631 -->|Programs assembled for| n13
  n631 -->|Follows the policy| n627
  n633 -->|Runs elsewhere| n631
  n633 -->|Its writer's settings| n629
  n633 -->|Makes available, once shipped| n626
  n636 -->|Deployed in| n13
  n637 -->|Chooses| n604
  n637 -->|In| n13
  n637 -->|In| n25
  n638 -->|Serves| n360
  n638 -->|Depends on| n130
  n638 -->|Depends on| n639
  n638 -->|Depends on| n6
  n638 -->|Depends on| n18
  n638 -->|Depends on| n226
  n641 -->|Serves| n360
  n641 -->|Depends on| n134
  n642 -->|Serves| n360
  n642 -->|Depends on| n130
  n642 -->|Depends on| n647
  n642 -->|Depends on| n6
  n642 -->|Depends on| n18
  n642 -->|Depends on| n9
  n642 -->|Depends on| n166
  n643 -->|In| n13
  n643 -->|In| n29
  n643 -->|Serves| n360
  n644 -->|Serves| n360
  n644 -->|Depends on| n134
  n644 -->|Depends on| n179
  n644 -->|Depends on| n130
  n644 -->|Depends on| n193
  n644 -->|Depends on| n6
  n644 -->|Depends on| n18
  n645 -->|Refines| n360
  n646 -->|Accepts| n645
  n654 -->|Serves| n360
  n654 -->|Depends on| n131
  n654 -->|Depends on| n229
  n658 -->|Written in| n232
  n659 -->|Serves| n360
  n659 -->|Applied by| n662
  n659 -->|Applied by| n26
  n660 -->|Serves| n360
  n660 -->|Applied by| n662
  n660 -->|Applied by| n654
  n660 -->|Applied by| n26
  n661 -->|In| n13
  n661 -->|In| n29
  n661 -->|Serves| n360
  n662 -->|Serves| n360
  n662 -->|Serves| n367
  n662 -->|Depends on| n26
  n662 -->|Depends on| n655
  n662 -->|Depends on| n658
  n662 -->|Depends on| n656
  n662 -->|Depends on| n657
  n662 -->|Depends on| n650
  n662 -->|Depends on| n6
  n662 -->|Depends on| n10
  n662 -->|Depends on| n24
  n662 -->|Depends on| n130
  n662 -->|Depends on| n18
  n662 -->|Depends on| n9
  n663 -->|Defined by| n666
  n663 -->|Read in| n669
  n663 -->|Depends on| n666
  n664 -->|Defined by| n666
  n664 -->|Read in| n669
  n664 -->|Depends on| n666
  n665 -->|Defined by| n666
  n665 -->|Read in| n669
  n665 -->|Depends on| n666
  n665 -->|Depends on| n669
  n667 -->|Defined by| n666
  n667 -->|Read in| n669
  n667 -->|Depends on| n666
  n667 -->|Depends on| n665
  n668 -->|Defined by| n666
  n668 -->|Read in| n669
  n668 -->|Depends on| n666
  n668 -->|Depends on| n672
  n668 -->|Depends on| n665
  n669 -->|Defined by| n666
  n669 -->|Read by| n662
  n669 -->|Uses| n245
  n670 -->|Serves| n360
  n670 -->|Depends on| n673
  n670 -->|Depends on| n666
  n670 -->|Depends on| n671
  n670 -->|Depends on| n229
  n674 -->|Serves| n360
  n674 -->|Depends on| n666
  n674 -->|Depends on| n672
  n674 -->|Depends on| n130
  n674 -->|Depends on| n664
  n674 -->|Depends on| n665
  n674 -->|Depends on| n667
  n674 -->|Depends on| n663
  n674 -->|Depends on| n668
  n674 -->|Depends on| n18
  n674 -->|Depends on| n19
  n674 -->|Depends on| n229
  n676 -->|Serves| n360
  n676 -->|Depends on| n127
  n676 -->|Depends on| n675
  n676 -->|Depends on| n133
  n676 -->|Depends on| n135
  n676 -->|Depends on| n18
  n676 -->|Depends on| n19
  n676 -->|Depends on| n229
  n23 -.->|Depends on| n19
  n653 -.->|Depends on| n655
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n551,n593,n594,n615,n630 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
