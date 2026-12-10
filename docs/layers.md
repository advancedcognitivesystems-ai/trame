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
    n55["A component run<br/><small>Scenario</small>"]:::held
    n56["Declarations published<br/><small>Scenario</small>"]:::held
    n57["The doctor<br/><small>Scenario</small>"]:::held
    n58["The engine's API<br/><small>Scenario</small>"]:::held
    n59["Evidence brought back<br/><small>Scenario</small>"]:::held
    n60["Evidence given for someone<br/><small>Scenario</small>"]:::held
    n61["An example's output written again<br/><small>Scenario</small>"]:::held
    n62["The examples of a project, met<br/><small>Scenario</small>"]:::held
    n63["A library carries kinds<br/><small>Scenario</small>"]:::held
    n64["The laws, tested by their command<br/><small>Scenario</small>"]:::held
    n65["A command of a library the project chooses<br/><small>Scenario</small>"]:::held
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
    n76["A command of the project<br/><small>Scenario</small>"]:::held
    n77["A project repaired<br/><small>Scenario</small>"]:::held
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
    n91["The add-ons of a command the engine keeps<br/><small>Function</small>"]:::held
    n92["Advance<br/><small>Entry point</small>"]:::held
    n93["Amend<br/><small>Entry point</small>"]:::held
    n94["An amendment prepared<br/><small>Function</small>"]:::held
    n95["Assemble a component<br/><small>Entry point</small>"]:::held
    n96["Assembler<br/><small>Function</small>"]:::held
    n97["Audit the packages<br/><small>Entry point</small>"]:::held
    n98["A command of the project, or a view<br/><small>Entry point</small>"]:::held
    n99["Deliver<br/><small>Entry point</small>"]:::held
    n100["Ask the machine<br/><small>Entry point</small>"]:::held
    n101["Evidence brought back<br/><small>Function</small>"]:::held
    n102["Evidence given<br/><small>Function</small>"]:::held
    n103["Rewriting an example<br/><small>Function</small>"]:::held
    n104["Examples<br/><small>Entry point</small>"]:::held
    n105["Help<br/><small>Entry point</small>"]:::held
    n106["Start a project<br/><small>Entry point</small>"]:::held
    n107["Measure what the scenarios run<br/><small>Entry point</small>"]:::held
    n108["What the scenarios run is measured on demand, and kept as evidence<br/><small>Architecture decision</small>"]:::held
    n109["Preparation<br/><small>Function</small>"]:::held
    n110["What a person may do to a project, through the API<br/><small>Function</small>"]:::held
    n111["The project's commands<br/><small>Function</small>"]:::held
    n112["The project's page<br/><small>Function</small>"]:::held
    n113["Publish<br/><small>Entry point</small>"]:::held
    n114["Record evidence<br/><small>Entry point</small>"]:::held
    n115["A module of references<br/><small>Function</small>"]:::held
    n116["Fill the registry<br/><small>Entry point</small>"]:::held
    n117["Release a version<br/><small>Entry point</small>"]:::held
    n118["Render a view<br/><small>Function</small>"]:::held
    n119["Run a component<br/><small>Entry point</small>"]:::held
    n120["Ship<br/><small>Entry point</small>"]:::held
    n121["What a project takes, written<br/><small>Function</small>"]:::held
    n122["Test the laws<br/><small>Entry point</small>"]:::held
    n123["Upgrade<br/><small>Entry point</small>"]:::held
    n124["Write the manifest<br/><small>Entry point</small>"]:::held
  end
  subgraph conventions["Trame · Conventions"]
    n125["How an amendment is named<br/><small>Decision</small>"]:::neutral
    n126["Default rank<br/><small>Decision</small>"]:::neutral
    n127["Documentation comment<br/><small>Decision</small>"]:::neutral
    n128["The frozen API<br/><small>Standard</small>"]:::neutral
    n129["The commands the engine keeps<br/><small>Decision</small>"]:::neutral
    n130["The language's names<br/><small>Decision</small>"]:::neutral
    n131["Project layout<br/><small>Decision</small>"]:::neutral
    n132["The prelude's public API<br/><small>Decision</small>"]:::neutral
    n133["How a project starts<br/><small>Decision</small>"]:::neutral
    n134["Names of steps<br/><small>Decision</small>"]:::neutral
    n135["Trame's commands<br/><small>Standard</small>"]:::neutral
    n136["Trame's environment<br/><small>Standard</small>"]:::neutral
    n137["Order of the view groups<br/><small>Decision</small>"]:::neutral
    n138["What a project takes<br/><small>Decision</small>"]:::neutral
  end
  subgraph delivery["Trame · Delivery"]
    n139["How a bundle is led<br/><small>Decision</small>"]:::neutral
    n140["Style of a delivered page<br/><small>Syntax element</small>"]:::held
    n141["The names a bundle is led by<br/><small>Function</small>"]:::held
  end
  subgraph doctor["Trame · Doctor"]
    n142["Asking<br/><small>Function</small>"]:::held
    n143["The clock gives the day<br/><small>Implementation</small>"]:::held
    n144["What the doctor writes, runs and waits for<br/><small>Decision</small>"]:::neutral
    n145["What the engine needs of the machine<br/><small>Port</small>"]:::neutral
    n146["What the engine asks the machine<br/><small>Technical choice</small>"]:::held
    n147["A file written is read back<br/><small>Implementation</small>"]:::held
    n148["The installer installs what a manifest names and writes its lockfile<br/><small>Implementation</small>"]:::held
    n149["A program runs with the engine's loader, and prints what it says<br/><small>Implementation</small>"]:::held
    n150["The registry answers about the packages<br/><small>Implementation</small>"]:::held
    n151["A run is kept, and given back until a file it read changes<br/><small>Implementation</small>"]:::held
    n152["A server listens on a port the system gives<br/><small>Implementation</small>"]:::held
    n153["The time passes<br/><small>Implementation</small>"]:::held
    n154["A directory copied is the same as the original<br/><small>Implementation</small>"]:::held
  end
  subgraph documents["Trame · Documents"]
    n155["Documents written in the library's language<br/><small>Technical choice</small>"]:::held
    n156["Settings of the documents<br/><small>Decision</small>"]:::neutral
    n157["The punctuation is the language's<br/><small>Architecture decision</small>"]:::held
    n158["Visible text<br/><small>Function</small>"]:::held
  end
  subgraph engine["Trame · Engine"]
    n159["Assembly<br/><small>Function</small>"]:::held
    n160["Compilation API<br/><small>Function</small>"]:::held
    n161["Compiler<br/><small>Function</small>"]:::held
    n162["Cycles<br/><small>Function</small>"]:::held
    n163["Date bundle<br/><small>Function</small>"]:::held
    n164["Files an editor leaves<br/><small>Decision</small>"]:::neutral
    n165["The fingerprint of an engine<br/><small>Function</small>"]:::held
    n166["Length of a fingerprint<br/><small>Decision</small>"]:::neutral
    n167["Fingerprints<br/><small>Function</small>"]:::held
    n168["A measure in a fresh process<br/><small>Function</small>"]:::held
    n169["Pseudo-random generator<br/><small>Function</small>"]:::held
    n170["Graph<br/><small>Function</small>"]:::held
    n171["Judged harder<br/><small>Function</small>"]:::held
    n172["What tells a project's runs apart<br/><small>Decision</small>"]:::neutral
    n173["Laws<br/><small>Function</small>"]:::held
    n174["The laws are requirements<br/><small>Architecture decision</small>"]:::held
    n175["Lock<br/><small>Function</small>"]:::held
    n176["Machine outputs<br/><small>Function</small>"]:::held
    n177["The days of history a page offers<br/><small>Decision</small>"]:::neutral
    n178["Payload<br/><small>Function</small>"]:::held
    n179["Positions<br/><small>Function</small>"]:::held
    n180["Project<br/><small>Function</small>"]:::held
    n181["The runs of a project<br/><small>Function</small>"]:::held
    n182["References<br/><small>Function</small>"]:::held
    n183["The engine started again<br/><small>Function</small>"]:::held
    n184["A shipment's pipeline<br/><small>Function</small>"]:::held
    n185["Static reading<br/><small>Function</small>"]:::held
    n186["The language receives the graph's values<br/><small>Architecture decision</small>"]:::held
    n187["Options of the static reading<br/><small>Decision</small>"]:::neutral
    n188["Views<br/><small>Function</small>"]:::held
    n189["Watching a project<br/><small>Function</small>"]:::held
    n190["Wiring<br/><small>Function</small>"]:::held
  end
  subgraph generations["Trame · Generations"]
    n191["Accept a candidate<br/><small>Requirement</small>"]:::held
    n192["What a candidate needs to be accepted<br/><small>Acceptance criteria</small>"]:::held
    n193["What an advance assembles<br/><small>Decision</small>"]:::neutral
    n194["The engine a project runs<br/><small>Decision</small>"]:::neutral
    n195["Generations that share the language<br/><small>Decision</small>"]:::neutral
    n196["Records of the releases<br/><small>Function</small>"]:::held
    n197["Releases of the engine<br/><small>Decision</small>"]:::neutral
  end
  subgraph languages["Trame · Languages"]
    n198["Drivers<br/><small>Function</small>"]:::held
    n199["What a writer writes is read back before it is written<br/><small>Architecture decision</small>"]:::held
  end
  subgraph laws["Trame · Laws"]
    n200["Answers without crashing<br/><small>Requirement</small>"]:::held
    n201["Criteria of the answers without crashing<br/><small>Acceptance criteria</small>"]:::held
    n202["A blocking hole has an owner<br/><small>Requirement</small>"]:::held
    n203["Criteria of the owner of a blocking hole<br/><small>Acceptance criteria</small>"]:::held
    n204["The resolution returns only what it is given<br/><small>Requirement</small>"]:::held
    n205["Criteria of the closed resolution<br/><small>Acceptance criteria</small>"]:::held
    n206["Complete declaration<br/><small>Requirement</small>"]:::held
    n207["Criteria of the complete declaration<br/><small>Acceptance criteria</small>"]:::held
    n208["Complete declaration of a view<br/><small>Requirement</small>"]:::held
    n209["Criteria of the declaration of a view<br/><small>Acceptance criteria</small>"]:::held
    n210["A hole says what is wrong by its code<br/><small>Requirement</small>"]:::held
    n211["Criteria of the code of a hole<br/><small>Acceptance criteria</small>"]:::held
    n212["Produces only the intermediate format<br/><small>Requirement</small>"]:::held
    n213["Criteria of the intermediate format<br/><small>Acceptance criteria</small>"]:::held
    n214["The resolution does not depend on the order<br/><small>Requirement</small>"]:::held
    n215["Criteria of the resolution in any order<br/><small>Acceptance criteria</small>"]:::held
    n216["Same input, same answer<br/><small>Requirement</small>"]:::held
    n217["Criteria of the same answer<br/><small>Acceptance criteria</small>"]:::held
    n218["Kinds and views that can be trusted<br/><small>Goal</small>"]:::neutral
    n219["Without evidence, the status is unknown<br/><small>Requirement</small>"]:::held
    n220["Criteria of the status without evidence<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph libraries["Trame · Libraries"]
    n221["What belongs to a library<br/><small>Requirement</small>"]:::held
    n222["Criteria of what belongs to a library<br/><small>Acceptance criteria</small>"]:::held
    n223["Names of a library's releases<br/><small>Decision</small>"]:::neutral
    n224["A release is settled<br/><small>Requirement</small>"]:::held
    n225["Criteria of a settled release<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph messages["Trame · Messages"]
    n226["Messages of an advance<br/><small>Message catalog</small>"]:::neutral
    n227["Messages of the commands<br/><small>Message catalog</small>"]:::neutral
    n228["Messages of the compiler<br/><small>Message catalog</small>"]:::neutral
    n229["A catalog counts in its language<br/><small>Architecture decision</small>"]:::held
    n230["Messages of the drivers<br/><small>Message catalog</small>"]:::neutral
    n231["Words of Trame's views<br/><small>Message catalog</small>"]:::neutral
    n232["Words of the kinds<br/><small>Message catalog</small>"]:::neutral
    n233["Language<br/><small>Decision</small>"]:::neutral
    n234["Messages of the laws<br/><small>Message catalog</small>"]:::neutral
    n235["Messages of the outputs<br/><small>Message catalog</small>"]:::neutral
    n236["Messages of the platform<br/><small>Message catalog</small>"]:::neutral
    n237["Messages of the scenarios<br/><small>Message catalog</small>"]:::neutral
    n238["Messages of the views<br/><small>Message catalog</small>"]:::neutral
    n239["Words of the views<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Trame · Packages"]
    n240["Grammar of Bash<br/><small>Package</small>"]:::unknown
    n241["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n242["Grammar of CSS<br/><small>Package</small>"]:::held
    n243["The renderers of documents<br/><small>Package</small>"]:::neutral
    n244["esbuild<br/><small>Package</small>"]:::held
    n245["The commands every project runs<br/><small>Package</small>"]:::neutral
    n246["Grammar of HCL<br/><small>Package</small>"]:::held
    n247["Grammar of HTML<br/><small>Package</small>"]:::held
    n248["The judgment<br/><small>Package</small>"]:::neutral
    n249["The questions of the machine<br/><small>Package</small>"]:::neutral
    n250["Types of Node.js<br/><small>Package</small>"]:::held
    n251["npm's lockfile<br/><small>Standard</small>"]:::neutral
    n252["Audit of the packages<br/><small>Decision</small>"]:::neutral
    n253["The people of the repository<br/><small>Package</small>"]:::neutral
    n254["The standard library<br/><small>Package</small>"]:::neutral
    n255["tsx<br/><small>Package</small>"]:::held
    n256["Grammar of TypeScript<br/><small>Package</small>"]:::held
    n257["TypeScript<br/><small>Package</small>"]:::held
    n258["Order of versions<br/><small>Function</small>"]:::held
    n259["web-tree-sitter<br/><small>Package</small>"]:::held
    n260["Grammar of YAML<br/><small>Package</small>"]:::unknown
  end
  subgraph page["Trame · The page"]
    n261["Bundle of the page<br/><small>Decision</small>"]:::neutral
    n262["How the engine makes a page<br/><small>Technical choice</small>"]:::held
    n263["The page's program<br/><small>Decision</small>"]:::neutral
    n264["The page is the library's<br/><small>Architecture decision</small>"]:::held
  end
  subgraph platform["Trame · Platform"]
    n265["Amendments go in the sources<br/><small>Technical choice</small>"]:::held
    n266["The TypeScript compiler reads the declarations<br/><small>Technical choice</small>"]:::held
    n267["System files, for reading<br/><small>Implementation</small>"]:::unknown
    n268["Trees on disk<br/><small>Implementation</small>"]:::unknown
    n269["System files, for writing<br/><small>Implementation</small>"]:::unknown
    n270["Each origin its source<br/><small>Technical choice</small>"]:::held
    n271["Where the engine's own files are<br/><small>Decision</small>"]:::neutral
    n272["The engine's own files sit beside its code<br/><small>Technical choice</small>"]:::held
    n273["esbuild<br/><small>Implementation</small>"]:::unknown
    n274["esbuild bundles the page's program<br/><small>Technical choice</small>"]:::unknown
    n275["Example process<br/><small>Function</small>"]:::held
    n276["Example project<br/><small>Decision</small>"]:::neutral
    n277["Scenarios write in memory, over the disk<br/><small>Technical choice</small>"]:::held
    n278["Scenarios run in memory<br/><small>Technical choice</small>"]:::held
    n279["Amendments in place<br/><small>Implementation</small>"]:::held
    n280["Lines shown on an exit in test<br/><small>Decision</small>"]:::neutral
    n281["Packages by their local path<br/><small>Implementation</small>"]:::held
    n282["Packages from the local registry<br/><small>Implementation</small>"]:::held
    n283["Where the local registry is<br/><small>Decision</small>"]:::neutral
    n284["What the scenarios run is measured by V8<br/><small>Technical choice</small>"]:::held
    n285["What the scenarios run is measured by V8<br/><small>Architecture decision</small>"]:::held
    n286["Files in memory, over the disk<br/><small>Implementation</small>"]:::held
    n287["Temporary directories in memory<br/><small>Decision</small>"]:::neutral
    n288["Terminal in memory<br/><small>Function</small>"]:::held
    n289["Command line<br/><small>Implementation</small>"]:::held
    n290["SHA-256 hashes<br/><small>Implementation</small>"]:::held
    n291["On a machine, Node.js reads, writes and runs<br/><small>Technical choice</small>"]:::unknown
    n292["Node paths<br/><small>Implementation</small>"]:::held
    n293["NodePlatform<br/><small>Technical choice</small>"]:::held
    n294["Node process<br/><small>Implementation</small>"]:::unknown
    n295["Node programs<br/><small>Implementation</small>"]:::unknown
    n296["Node terminal<br/><small>Implementation</small>"]:::unknown
    n297["No installer in test<br/><small>Implementation</small>"]:::held
    n298["No registry in test<br/><small>Function</small>"]:::held
    n299["npm installs<br/><small>Implementation</small>"]:::unknown
    n300["npm's reports<br/><small>Implementation</small>"]:::unknown
    n301["The sources of the origins are chosen<br/><small>Architecture decision</small>"]:::held
    n302["The sources of each origin<br/><small>Port</small>"]:::neutral
    n303["Packages by their origin<br/><small>Implementation</small>"]:::held
    n304["Each package comes from where its reference says<br/><small>Technical choice</small>"]:::held
    n305["TypeScript compiler<br/><small>Implementation</small>"]:::held
    n306["Results kept in the process<br/><small>Implementation</small>"]:::held
    n307["A run is kept while what it reads is as it was<br/><small>Technical choice</small>"]:::held
    n308["Runs kept in the process<br/><small>Implementation</small>"]:::held
    n309["In the scenarios, runs are kept in the process<br/><small>Technical choice</small>"]:::held
    n310["On a machine, runs are kept on disk<br/><small>Technical choice</small>"]:::unknown
    n311["Runs kept on disk<br/><small>Implementation</small>"]:::unknown
    n312["Stopped clock<br/><small>Function</small>"]:::held
    n313["System clock<br/><small>Implementation</small>"]:::unknown
    n314["Day of the scenarios<br/><small>Decision</small>"]:::neutral
    n315["Time of the scenarios<br/><small>Decision</small>"]:::neutral
    n316["Trame's prelude<br/><small>Implementation</small>"]:::held
    n317["tree-sitter reads the bodies<br/><small>Technical choice</small>"]:::unknown
    n318["tsx loader<br/><small>Implementation</small>"]:::held
    n319["tsx runs TypeScript<br/><small>Technical choice</small>"]:::held
    n320["Runner of TypeScript<br/><small>Decision</small>"]:::neutral
    n321["V8's coverage<br/><small>Implementation</small>"]:::held
    n322["tree-sitter in WebAssembly<br/><small>Implementation</small>"]:::unknown
  end
  subgraph principles["Trame · Principles"]
    n323["Who acts is declared<br/><small>Architecture decision</small>"]:::held
    n324["An amendment sits beside the value it changes<br/><small>Architecture decision</small>"]:::held
    n325["A change to a node is a claim<br/><small>Architecture decision</small>"]:::held
    n326["Trame runs the commands libraries offer<br/><small>Architecture decision</small>"]:::unknown
    n327["The data a product carries is a dataset<br/><small>Architecture decision</small>"]:::held
    n328["A product is delivered by a node of the graph<br/><small>Architecture decision</small>"]:::held
    n329["The engine: a graph like any product's<br/><small>Architecture decision</small>"]:::held
    n330["The engine is a provider, for Trame too<br/><small>Architecture decision</small>"]:::unknown
    n331["Every choice is a strategy of its domain<br/><small>Architecture decision</small>"]:::held
    n332["A literal in a body is an error<br/><small>Architecture decision</small>"]:::held
    n333["Evidence is sealed<br/><small>Architecture decision</small>"]:::held
    n334["Generations: frozen engines<br/><small>Architecture decision</small>"]:::held
    n335["The graph is written in TypeScript<br/><small>Architecture decision</small>"]:::held
    n336["The graph: the description of a product<br/><small>Architecture decision</small>"]:::held
    n337["The source carries the history<br/><small>Architecture decision</small>"]:::held
    n338["A key is made of its parts<br/><small>Architecture decision</small>"]:::held
    n339["A library is a Trame project, imported by path<br/><small>Architecture decision</small>"]:::held
    n340["A library is imported by its name<br/><small>Architecture decision</small>"]:::held
    n341["Every question of the machine is an add-on<br/><small>Architecture decision</small>"]:::unknown
    n342["Code holds no hidden decision<br/><small>Architecture decision</small>"]:::held
    n343["The prelude and the compiler know no kind of node<br/><small>Architecture decision</small>"]:::held
    n344["A literal in a kind or a view is an error<br/><small>Architecture decision</small>"]:::held
    n345["One output for each reader<br/><small>Architecture decision</small>"]:::held
    n346["The traversal API is the only way to read the graph<br/><small>Architecture decision</small>"]:::held
    n347["A package is used by its name<br/><small>Architecture decision</small>"]:::held
    n348["What a command does is played in memory first<br/><small>Architecture decision</small>"]:::held
    n349["The prelude: the runtime of the language<br/><small>Architecture decision</small>"]:::held
    n350["A run is kept while what it reads is as it was<br/><small>Architecture decision</small>"]:::unknown
    n351["Trame's SDLC runs with std's tooling<br/><small>Architecture decision</small>"]:::unknown
    n352["A version ships through the graph<br/><small>Architecture decision</small>"]:::unknown
    n353["A technology is chosen in one node<br/><small>Architecture decision</small>"]:::unknown
    n354["Trame builds Trame<br/><small>Architecture decision</small>"]:::held
    n355["An undecided value blocks; it does not crash<br/><small>Architecture decision</small>"]:::held
    n356["Without evidence, a status is unknown<br/><small>Architecture decision</small>"]:::held
    n357["Kinds and views: the vocabulary, as reviewed files<br/><small>Architecture decision</small>"]:::held
    n358["The words are in catalogs<br/><small>Architecture decision</small>"]:::held
  end
  subgraph product["Trame · Product"]
    n359["Candidate dates<br/><small>Decision</small>"]:::neutral
    n360["Claim sets<br/><small>Decision</small>"]:::neutral
    n361["A specification that runs<br/><small>Goal</small>"]:::neutral
    n362["A technology is changed in one node<br/><small>Goal</small>"]:::neutral
    n363["Nodes drawn per kind<br/><small>Decision</small>"]:::neutral
    n364["Owners drawn at random<br/><small>Decision</small>"]:::neutral
    n365["Values drawn by the laws<br/><small>Decision</small>"]:::neutral
    n366["Sort problems by severity<br/><small>Requirement</small>"]:::held
    n367["Criteria of the sort by severity<br/><small>Acceptance criteria</small>"]:::held
    n368["A single source of truth<br/><small>Goal</small>"]:::neutral
    n369["Every choice is a strategy of its domain<br/><small>Goal</small>"]:::neutral
    n370["Values drawn by the laws of a structure<br/><small>Decision</small>"]:::neutral
    n371["What is generic is written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Trame · Releases"]
    n372["Generation 1<br/><small>Release</small>"]:::neutral
    n373["Generation 10<br/><small>Release</small>"]:::neutral
    n374["Generation 100<br/><small>Release</small>"]:::neutral
    n375["Generation 101<br/><small>Release</small>"]:::neutral
    n376["Generation 102<br/><small>Release</small>"]:::neutral
    n377["Generation 103<br/><small>Release</small>"]:::neutral
    n378["Generation 104<br/><small>Release</small>"]:::neutral
    n379["Generation 105<br/><small>Release</small>"]:::neutral
    n380["Generation 106<br/><small>Release</small>"]:::neutral
    n381["Generation 107<br/><small>Release</small>"]:::neutral
    n382["Generation 108<br/><small>Release</small>"]:::neutral
    n383["Generation 109<br/><small>Release</small>"]:::neutral
    n384["Generation 11<br/><small>Release</small>"]:::neutral
    n385["Generation 110<br/><small>Release</small>"]:::neutral
    n386["Generation 111<br/><small>Release</small>"]:::neutral
    n387["Generation 112<br/><small>Release</small>"]:::neutral
    n388["Generation 113<br/><small>Release</small>"]:::neutral
    n389["Generation 114<br/><small>Release</small>"]:::neutral
    n390["Generation 115<br/><small>Release</small>"]:::neutral
    n391["Generation 116<br/><small>Release</small>"]:::neutral
    n392["Generation 117<br/><small>Release</small>"]:::neutral
    n393["Generation 118<br/><small>Release</small>"]:::neutral
    n394["Generation 119<br/><small>Release</small>"]:::neutral
    n395["Generation 12<br/><small>Release</small>"]:::neutral
    n396["Generation 120<br/><small>Release</small>"]:::neutral
    n397["Generation 121<br/><small>Release</small>"]:::neutral
    n398["Generation 122<br/><small>Release</small>"]:::neutral
    n399["Generation 123<br/><small>Release</small>"]:::neutral
    n400["Generation 124<br/><small>Release</small>"]:::neutral
    n401["Generation 125<br/><small>Release</small>"]:::neutral
    n402["Generation 126<br/><small>Release</small>"]:::neutral
    n403["Generation 127<br/><small>Release</small>"]:::neutral
    n404["Generation 128<br/><small>Release</small>"]:::neutral
    n405["Generation 129<br/><small>Release</small>"]:::neutral
    n406["Generation 13<br/><small>Release</small>"]:::neutral
    n407["Generation 130<br/><small>Release</small>"]:::neutral
    n408["Generation 131<br/><small>Release</small>"]:::neutral
    n409["Generation 132<br/><small>Release</small>"]:::neutral
    n410["Generation 133<br/><small>Release</small>"]:::neutral
    n411["Generation 134<br/><small>Release</small>"]:::neutral
    n412["Generation 135<br/><small>Release</small>"]:::neutral
    n413["Generation 136<br/><small>Release</small>"]:::neutral
    n414["Generation 137<br/><small>Release</small>"]:::neutral
    n415["Generation 138<br/><small>Release</small>"]:::neutral
    n416["Generation 139<br/><small>Release</small>"]:::neutral
    n417["Generation 14<br/><small>Release</small>"]:::neutral
    n418["Generation 140<br/><small>Release</small>"]:::neutral
    n419["Generation 141<br/><small>Release</small>"]:::neutral
    n420["Generation 142<br/><small>Release</small>"]:::neutral
    n421["Generation 143<br/><small>Release</small>"]:::neutral
    n422["Generation 144<br/><small>Release</small>"]:::neutral
    n423["Generation 145<br/><small>Release</small>"]:::neutral
    n424["Generation 146<br/><small>Release</small>"]:::neutral
    n425["Generation 147<br/><small>Release</small>"]:::neutral
    n426["Generation 148<br/><small>Release</small>"]:::neutral
    n427["Generation 149<br/><small>Release</small>"]:::neutral
    n428["Generation 15<br/><small>Release</small>"]:::neutral
    n429["Generation 150<br/><small>Release</small>"]:::neutral
    n430["Generation 151<br/><small>Release</small>"]:::neutral
    n431["Generation 152<br/><small>Release</small>"]:::neutral
    n432["Generation 153<br/><small>Release</small>"]:::neutral
    n433["Generation 154<br/><small>Release</small>"]:::neutral
    n434["Generation 155<br/><small>Release</small>"]:::neutral
    n435["Generation 156<br/><small>Release</small>"]:::neutral
    n436["Generation 157<br/><small>Release</small>"]:::neutral
    n437["Generation 158<br/><small>Release</small>"]:::neutral
    n438["Generation 159<br/><small>Release</small>"]:::neutral
    n439["Generation 16<br/><small>Release</small>"]:::neutral
    n440["Generation 17<br/><small>Release</small>"]:::neutral
    n441["Generation 18<br/><small>Release</small>"]:::neutral
    n442["Generation 19<br/><small>Release</small>"]:::neutral
    n443["Generation 2<br/><small>Release</small>"]:::neutral
    n444["Generation 20<br/><small>Release</small>"]:::neutral
    n445["Generation 21<br/><small>Release</small>"]:::neutral
    n446["Generation 22<br/><small>Release</small>"]:::neutral
    n447["Generation 23<br/><small>Release</small>"]:::neutral
    n448["Generation 24<br/><small>Release</small>"]:::neutral
    n449["Generation 25<br/><small>Release</small>"]:::neutral
    n450["Generation 26<br/><small>Release</small>"]:::neutral
    n451["Generation 27<br/><small>Release</small>"]:::neutral
    n452["Generation 28<br/><small>Release</small>"]:::neutral
    n453["Generation 29<br/><small>Release</small>"]:::neutral
    n454["Generation 3<br/><small>Release</small>"]:::neutral
    n455["Generation 30<br/><small>Release</small>"]:::neutral
    n456["Generation 31<br/><small>Release</small>"]:::neutral
    n457["Generation 32<br/><small>Release</small>"]:::neutral
    n458["Generation 33<br/><small>Release</small>"]:::neutral
    n459["Generation 34<br/><small>Release</small>"]:::neutral
    n460["Generation 35<br/><small>Release</small>"]:::neutral
    n461["Generation 36<br/><small>Release</small>"]:::neutral
    n462["Generation 37<br/><small>Release</small>"]:::neutral
    n463["Generation 38<br/><small>Release</small>"]:::neutral
    n464["Generation 39<br/><small>Release</small>"]:::neutral
    n465["Generation 4<br/><small>Release</small>"]:::neutral
    n466["Generation 40<br/><small>Release</small>"]:::neutral
    n467["Generation 41<br/><small>Release</small>"]:::neutral
    n468["Generation 42<br/><small>Release</small>"]:::neutral
    n469["Generation 43<br/><small>Release</small>"]:::neutral
    n470["Generation 44<br/><small>Release</small>"]:::neutral
    n471["Generation 45<br/><small>Release</small>"]:::neutral
    n472["Generation 46<br/><small>Release</small>"]:::neutral
    n473["Generation 47<br/><small>Release</small>"]:::neutral
    n474["Generation 48<br/><small>Release</small>"]:::neutral
    n475["Generation 49<br/><small>Release</small>"]:::neutral
    n476["Generation 5<br/><small>Release</small>"]:::neutral
    n477["Generation 50<br/><small>Release</small>"]:::neutral
    n478["Generation 51<br/><small>Release</small>"]:::neutral
    n479["Generation 52<br/><small>Release</small>"]:::neutral
    n480["Generation 53<br/><small>Release</small>"]:::neutral
    n481["Generation 54<br/><small>Release</small>"]:::neutral
    n482["Generation 55<br/><small>Release</small>"]:::neutral
    n483["Generation 56<br/><small>Release</small>"]:::neutral
    n484["Generation 57<br/><small>Release</small>"]:::neutral
    n485["Generation 58<br/><small>Release</small>"]:::neutral
    n486["Generation 59<br/><small>Release</small>"]:::neutral
    n487["Generation 6<br/><small>Release</small>"]:::neutral
    n488["Generation 60<br/><small>Release</small>"]:::neutral
    n489["Generation 61<br/><small>Release</small>"]:::neutral
    n490["Generation 62<br/><small>Release</small>"]:::neutral
    n491["Generation 63<br/><small>Release</small>"]:::neutral
    n492["Generation 64<br/><small>Release</small>"]:::neutral
    n493["Generation 65<br/><small>Release</small>"]:::neutral
    n494["Generation 66<br/><small>Release</small>"]:::neutral
    n495["Generation 67<br/><small>Release</small>"]:::neutral
    n496["Generation 68<br/><small>Release</small>"]:::neutral
    n497["Generation 69<br/><small>Release</small>"]:::neutral
    n498["Generation 7<br/><small>Release</small>"]:::neutral
    n499["Generation 70<br/><small>Release</small>"]:::neutral
    n500["Generation 71<br/><small>Release</small>"]:::neutral
    n501["Generation 72<br/><small>Release</small>"]:::neutral
    n502["Generation 73<br/><small>Release</small>"]:::neutral
    n503["Generation 74<br/><small>Release</small>"]:::neutral
    n504["Generation 75<br/><small>Release</small>"]:::neutral
    n505["Generation 76<br/><small>Release</small>"]:::neutral
    n506["Generation 77<br/><small>Release</small>"]:::neutral
    n507["Generation 78<br/><small>Release</small>"]:::neutral
    n508["Generation 79<br/><small>Release</small>"]:::neutral
    n509["Generation 8<br/><small>Release</small>"]:::neutral
    n510["Generation 80<br/><small>Release</small>"]:::neutral
    n511["Generation 81<br/><small>Release</small>"]:::neutral
    n512["Generation 82<br/><small>Release</small>"]:::neutral
    n513["Generation 83<br/><small>Release</small>"]:::neutral
    n514["Generation 84<br/><small>Release</small>"]:::neutral
    n515["Generation 85<br/><small>Release</small>"]:::neutral
    n516["Generation 86<br/><small>Release</small>"]:::neutral
    n517["Generation 87<br/><small>Release</small>"]:::neutral
    n518["Generation 88<br/><small>Release</small>"]:::neutral
    n519["Generation 89<br/><small>Release</small>"]:::neutral
    n520["Generation 9<br/><small>Release</small>"]:::neutral
    n521["Generation 90<br/><small>Release</small>"]:::neutral
    n522["Generation 91<br/><small>Release</small>"]:::neutral
    n523["Generation 92<br/><small>Release</small>"]:::neutral
    n524["Generation 93<br/><small>Release</small>"]:::neutral
    n525["Generation 94<br/><small>Release</small>"]:::neutral
    n526["Generation 95<br/><small>Release</small>"]:::neutral
    n527["Generation 96<br/><small>Release</small>"]:::neutral
    n528["Generation 97<br/><small>Release</small>"]:::neutral
    n529["Generation 98<br/><small>Release</small>"]:::neutral
    n530["Generation 99<br/><small>Release</small>"]:::neutral
  end
  subgraph rendering["Trame · Rendering"]
    n531["The formats of a command's documents<br/><small>Technical choice</small>"]:::held
    n532["Documents in Markdown<br/><small>Technical choice</small>"]:::held
    n533["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n534["Kinds and views say what; renderers say how<br/><small>Architecture decision</small>"]:::held
    n535["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n536["The page in HTML<br/><small>Technical choice</small>"]:::held
    n537["Trame's documents, rendered by the library of documents<br/><small>Architecture decision</small>"]:::held
    n538["Figures in the terminal, as text<br/><small>Technical choice</small>"]:::held
    n539["The terminal in plain text<br/><small>Technical choice</small>"]:::held
  end
  subgraph scenarios["Trame · Scenarios"]
    n540["Add-ons, in the order chosen<br/><small>Scenario</small>"]:::held
    n541["What an audience asks is written before the body<br/><small>Scenario</small>"]:::held
    n542["An entry point for callers to identify, in the example<br/><small>Decision</small>"]:::neutral
    n543["A body amended runs amended<br/><small>Scenario</small>"]:::held
    n544["A day an amendment of a body is in force<br/><small>Decision</small>"]:::neutral
    n545["Each branch classed by what decides it<br/><small>Scenario</small>"]:::held
    n546["Branches to class<br/><small>Decision</small>"]:::neutral
    n547["The described engine compiles the example<br/><small>Scenario</small>"]:::held
    n548["V8 counts each way<br/><small>Scenario</small>"]:::held
    n549["The documents write in the decided language<br/><small>Scenario</small>"]:::held
    n550["How the documents write what they show, checked<br/><small>Decision</small>"]:::neutral
    n551["EngineReckons<br/><small>Scenario</small>"]:::held
    n552["Shape of the example<br/><small>Decision</small>"]:::neutral
    n553["C7: the example plays signing in and being admitted (SignedInDrivers), and the rules that guard a reservation (GuardedByRules)<br/><small>Amendment</small>"]:::neutral
    n554["Expected differences on the example<br/><small>Decision</small>"]:::neutral
    n555["The names the sample add-ons give, and the order a choice gives them in: the second first.<br/><small>Decision</small>"]:::neutral
    n556["The first sample add-on<br/><small>Function</small>"]:::held
    n557["The graph as before<br/><small>Scenario</small>"]:::held
    n558["An entry point guarded by rules, in the example<br/><small>Decision</small>"]:::neutral
    n559["The rules that guard an entry point are built with it<br/><small>Scenario</small>"]:::held
    n560["What the scenario of the judgment answers<br/><small>Decision</small>"]:::neutral
    n561["A project judges harder, never softer<br/><small>Scenario</small>"]:::held
    n562["The laws of the kinds hold<br/><small>Scenario</small>"]:::held
    n563["What the engine's reckoning is checked with<br/><small>Decision</small>"]:::neutral
    n564["A sample extension point<br/><small>Port</small>"]:::neutral
    n565["The sample add-ons, second first<br/><small>Technical choice</small>"]:::held
    n566["The second sample add-on<br/><small>Function</small>"]:::held
  end
  subgraph sdlc["Trame · SDLC"]
    n567["Advance<br/><small>Entry point</small>"]:::held
    n568["A generation advanced in one command<br/><small>Scenario</small>"]:::held
    n569["Who advances, and what changes<br/><small>Decision</small>"]:::neutral
    n570["Set the repository's settings<br/><small>Entry point</small>"]:::held
    n571["The decisions of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n572["The rules of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n573["GitHub merges once it holds, asked in a session<br/><small>Technical choice</small>"]:::unknown
    n574["GitHub merges once it holds, asked by its command line<br/><small>Technical choice</small>"]:::unknown
    n575["The candidate is checked by programs<br/><small>Obligation</small>"]:::neutral
    n576["The candidate plays the laws<br/><small>Check</small>"]:::unknown
    n577["The candidate runs on the machine<br/><small>Check</small>"]:::unknown
    n578["The commands Trame takes from std<br/><small>Technical choice</small>"]:::held
    n579["The commands Trame takes from libs/commands<br/><small>Technical choice</small>"]:::unknown
    n580["What the scenarios run is measured<br/><small>Check</small>"]:::unknown
    n581["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n582["The candidate engine<br/><small>Artefact</small>"]:::unknown
    n583["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n584["The engine is verified<br/><small>Obligation</small>"]:::neutral
    n585["How a generation is made<br/><small>Policy</small>"]:::neutral
    n586["The graph page<br/><small>Artefact</small>"]:::unknown
    n587["How the graph page is opened<br/><small>Decision</small>"]:::neutral
    n588["The graph page opens<br/><small>Check</small>"]:::unknown
    n589["What the scenario of the graph page shows<br/><small>Decision</small>"]:::neutral
    n590["What the graph page is asked<br/><small>Function</small>"]:::held
    n591["How a generation advances<br/><small>Decision</small>"]:::neutral
    n592["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n593["The language serves what it says<br/><small>Obligation</small>"]:::neutral
    n594["The machine has what Trame needs<br/><small>Check</small>"]:::unknown
    n595["How the repository merges into main<br/><small>Decision</small>"]:::neutral
    n596["D2, decided on 4 and 5 December: the repository's site is published on GitHub Pages by its workflow (SiteWorkflow)<br/><small>Amendment</small>"]:::neutral
    n597["C7: libs/access is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n598["Trame's maintainers<br/><small>Role</small>"]:::neutral
    n599["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n600["How a change merges<br/><small>Policy</small>"]:::neutral
    n601["The next generation<br/><small>Shipment</small>"]:::unknown
    n602["One site, made from the graphs<br/><small>Architecture decision</small>"]:::unknown
    n603["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
    n604["Open the graph page<br/><small>Entry point</small>"]:::held
    n605["Trame's settings, as std's commands read them<br/><small>Scenario</small>"]:::held
    n606["The machines Trame runs on<br/><small>Decision</small>"]:::neutral
    n607["What the machine runs, for Trame<br/><small>Function</small>"]:::unknown
    n608["How a version is carried across Trame's repository<br/><small>Function</small>"]:::held
    n609["How Trame's pull requests are opened<br/><small>Function</small>"]:::held
    n610["Trame's settings in the scenarios<br/><small>Technical choice</small>"]:::held
    n611["How Trame's site is made<br/><small>Function</small>"]:::held
    n612["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n613["trame plan runs in the engine<br/><small>Check</small>"]:::unknown
    n614["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n615["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n616["Read the repository's settings<br/><small>Entry point</small>"]:::held
    n617["The repository's projects<br/><small>Decision</small>"]:::neutral
    n618["C7: libs/access is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n619["The repository is read from GitHub<br/><small>Check</small>"]:::unknown
    n620["The repository left by hand, in the scenario<br/><small>Decision</small>"]:::neutral
    n621["The repository as decided<br/><small>Shipment</small>"]:::unknown
    n622["The repository's work on a machine<br/><small>Technical choice</small>"]:::unknown
    n623["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n624["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n625["The SDLC on the machine<br/><small>Technical choice</small>"]:::unknown
    n626["What the programs of Trame's SDLC say<br/><small>Message catalog</small>"]:::neutral
    n627["How the repository is set<br/><small>Policy</small>"]:::neutral
    n628["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
    n629["The repository's site<br/><small>Artefact</small>"]:::unknown
    n630["The way of the site<br/><small>Policy</small>"]:::neutral
    n631["The site Trame takes from std<br/><small>Technical choice</small>"]:::held
    n632["When the site is made on GitHub<br/><small>Decision</small>"]:::neutral
    n633["C7: libs/access is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n634["The site on GitHub Pages<br/><small>Shipment</small>"]:::unknown
    n635["What the repository's site holds<br/><small>Decision</small>"]:::neutral
    n636["The site's workflow<br/><small>Artefact</small>"]:::unknown
    n637["The engine<br/><small>Artefact</small>"]:::unknown
    n638["Trame's repository<br/><small>Decision</small>"]:::neutral
    n639["Trame's SDLC<br/><small>Component</small>"]:::neutral
    n640["What the machine must also have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph shipping["Trame · Shipping"]
    n641["A measure recorded<br/><small>Function</small>"]:::held
    n642["Where measures are kept<br/><small>Decision</small>"]:::neutral
    n643["The fingerprint of a program<br/><small>Decision</small>"]:::neutral
    n644["Who a program is given<br/><small>Function</small>"]:::held
    n645["Evidence of the SDLC<br/><small>Function</small>"]:::held
    n646["Evidence sealed by attribution<br/><small>Technical choice</small>"]:::held
    n647["The plan of a run elsewhere<br/><small>Function</small>"]:::held
    n648["Ship only what holds<br/><small>Requirement</small>"]:::held
    n649["Criteria of shipping only what holds<br/><small>Acceptance criteria</small>"]:::held
    n650["Where the SDLC's evidence is kept<br/><small>Decision</small>"]:::neutral
  end
  subgraph standards["Trame · Standards"]
    n651["The inspector protocol<br/><small>Standard</small>"]:::neutral
    n652["Source maps<br/><small>Standard</small>"]:::neutral
    n653["tree-sitter API<br/><small>Standard</small>"]:::neutral
    n654["TypeScript compiler API<br/><small>Standard</small>"]:::neutral
  end
  subgraph syntax["Trame · Syntax"]
    n655["What the engine's analyses answer<br/><small>Decision</small>"]:::neutral
    n656["What a check answered by a query reads<br/><small>Decision</small>"]:::neutral
    n657["Checks of a body<br/><small>Function</small>"]:::held
    n658["Captures<br/><small>Standard</small>"]:::neutral
    n659["Categories of literals<br/><small>Decision</small>"]:::neutral
    n660["How a literal is shown<br/><small>Decision</small>"]:::neutral
    n661["Roles of a literal<br/><small>Message catalog</small>"]:::neutral
    n662["tree-sitter says what it keeps aside<br/><small>Architecture decision</small>"]:::held
    n663["Every language is read alike, with tree-sitter<br/><small>Architecture decision</small>"]:::held
    n664["std's languages, read by the engine<br/><small>Technical choice</small>"]:::held
    n665["Syntax reader<br/><small>Function</small>"]:::held
  end
  subgraph terraform["Trame · Terraform"]
    n666["Attribute<br/><small>Syntax element</small>"]:::held
    n667["Comment<br/><small>Syntax element</small>"]:::held
    n668["Text<br/><small>Syntax element</small>"]:::held
    n669["HCL<br/><small>Standard</small>"]:::neutral
    n670["Value<br/><small>Syntax element</small>"]:::held
    n671["Module call<br/><small>Syntax element</small>"]:::held
    n672["Terraform<br/><small>Language</small>"]:::held
    n673["Checks of a Terraform module<br/><small>Function</small>"]:::held
    n674["What Terraform's resources may do<br/><small>Decision</small>"]:::neutral
    n675["Terraform modules<br/><small>Standard</small>"]:::neutral
    n676["Terraform's types<br/><small>Standard</small>"]:::neutral
    n677["Terraform writer<br/><small>Function</small>"]:::held
  end
  subgraph typescript["Trame · TypeScript"]
    n678["Names of a program<br/><small>Decision</small>"]:::neutral
    n679["TypeScript writer<br/><small>Function</small>"]:::held
  end
  n30 -->|Deployed in| n13
  n30 -->|Deployed in| n29
  n30 -->|Depends on| n5
  n33 -->|Serves| n369
  n33 -->|Depends on| n42
  n33 -->|Depends on| n35
  n33 -->|Depends on| n37
  n36 -->|Serves| n369
  n36 -->|Applied by| n37
  n36 -->|Applied by| n33
  n38 -->|Serves| n369
  n38 -->|Applied by| n34
  n38 -->|Applied by| n42
  n38 -->|Applied by| n35
  n38 -->|Applied by| n33
  n39 -->|Serves| n361
  n39 -->|Depends on| n40
  n43 -->|Serves| n361
  n43 -->|Applied by| n44
  n44 -->|In| n1
  n44 -->|Serves| n362
  n45 -->|Verifies| n114
  n45 -->|Verifies| n102
  n45 -->|In| n29
  n45 -->|Depends on| n114
  n45 -->|Depends on| n32
  n45 -->|Depends on| n20
  n45 -->|Depends on| n18
  n45 -->|Depends on| n131
  n45 -->|Depends on| n650
  n45 -->|Depends on| n46
  n45 -->|Depends on| n135
  n45 -->|Depends on| n237
  n47 -->|Verifies| n92
  n47 -->|Verifies| n165
  n47 -->|In| n29
  n47 -->|Depends on| n92
  n47 -->|Depends on| n21
  n47 -->|Depends on| n32
  n47 -->|Depends on| n28
  n47 -->|Depends on| n20
  n47 -->|Depends on| n18
  n47 -->|Depends on| n131
  n47 -->|Depends on| n6
  n47 -->|Depends on| n8
  n47 -->|Depends on| n135
  n47 -->|Depends on| n226
  n47 -->|Depends on| n48
  n47 -->|Depends on| n237
  n51 -->|Verifies| n665
  n51 -->|Verifies| n657
  n51 -->|Verifies| n322
  n51 -->|In| n29
  n51 -->|Depends on| n665
  n51 -->|Depends on| n657
  n51 -->|Depends on| n52
  n51 -->|Depends on| n230
  n51 -->|Depends on| n237
  n53 -->|Verifies| n289
  n53 -->|Verifies| n288
  n53 -->|In| n29
  n53 -->|Depends on| n5
  n53 -->|Depends on| n28
  n53 -->|Depends on| n135
  n53 -->|Depends on| n90
  n53 -->|Depends on| n236
  n53 -->|Depends on| n237
  n54 -->|Verifies| n95
  n54 -->|Verifies| n96
  n54 -->|Verifies| n159
  n54 -->|Verifies| n679
  n54 -->|Verifies| n677
  n54 -->|Verifies| n198
  n54 -->|Verifies| n312
  n54 -->|In| n29
  n54 -->|Depends on| n95
  n54 -->|Depends on| n32
  n54 -->|Depends on| n28
  n54 -->|Depends on| n135
  n54 -->|Depends on| n131
  n54 -->|Depends on| n50
  n54 -->|Depends on| n128
  n54 -->|Depends on| n227
  n54 -->|Depends on| n237
  n55 -->|Verifies| n119
  n55 -->|In| n29
  n55 -->|Depends on| n119
  n55 -->|Depends on| n21
  n55 -->|Depends on| n32
  n55 -->|Depends on| n135
  n55 -->|Depends on| n50
  n55 -->|Depends on| n83
  n55 -->|Depends on| n237
  n56 -->|Verifies| n113
  n56 -->|In| n29
  n56 -->|Depends on| n113
  n56 -->|Depends on| n32
  n56 -->|Depends on| n28
  n56 -->|Depends on| n20
  n56 -->|Depends on| n18
  n56 -->|Depends on| n131
  n56 -->|Depends on| n135
  n56 -->|Depends on| n227
  n56 -->|Depends on| n237
  n57 -->|Verifies| n100
  n57 -->|Verifies| n181
  n57 -->|Verifies| n308
  n57 -->|Verifies| n142
  n57 -->|Verifies| n143
  n57 -->|Verifies| n147
  n57 -->|Verifies| n154
  n57 -->|Verifies| n149
  n57 -->|Verifies| n151
  n57 -->|Verifies| n152
  n57 -->|Verifies| n153
  n57 -->|Verifies| n150
  n57 -->|Verifies| n148
  n57 -->|In| n29
  n57 -->|Depends on| n100
  n57 -->|Depends on| n21
  n57 -->|Depends on| n28
  n57 -->|Depends on| n144
  n57 -->|Depends on| n135
  n57 -->|Depends on| n227
  n57 -->|Depends on| n237
  n58 -->|Verifies| n109
  n58 -->|Verifies| n178
  n58 -->|Verifies| n163
  n58 -->|Verifies| n189
  n58 -->|In| n29
  n58 -->|Depends on| n109
  n58 -->|Depends on| n135
  n58 -->|Depends on| n131
  n58 -->|Depends on| n237
  n59 -->|Verifies| n101
  n59 -->|Verifies| n645
  n59 -->|In| n29
  n59 -->|Depends on| n101
  n59 -->|Depends on| n645
  n59 -->|Depends on| n8
  n59 -->|Depends on| n20
  n59 -->|Depends on| n18
  n59 -->|Depends on| n131
  n59 -->|Depends on| n3
  n59 -->|Depends on| n46
  n59 -->|Depends on| n78
  n59 -->|Depends on| n237
  n60 -->|Verifies| n114
  n60 -->|Verifies| n102
  n60 -->|In| n29
  n60 -->|Depends on| n114
  n60 -->|Depends on| n32
  n60 -->|Depends on| n20
  n60 -->|Depends on| n18
  n60 -->|Depends on| n131
  n60 -->|Depends on| n650
  n60 -->|Depends on| n78
  n60 -->|Depends on| n135
  n60 -->|Depends on| n237
  n61 -->|Verifies| n103
  n61 -->|In| n29
  n61 -->|Depends on| n103
  n61 -->|Depends on| n82
  n61 -->|Depends on| n237
  n62 -->|Verifies| n104
  n62 -->|In| n29
  n62 -->|Depends on| n104
  n62 -->|Depends on| n32
  n62 -->|Depends on| n135
  n62 -->|Depends on| n237
  n63 -->|Verifies| n161
  n63 -->|Verifies| n180
  n63 -->|In| n29
  n63 -->|Depends on| n161
  n63 -->|Depends on| n21
  n63 -->|Depends on| n20
  n63 -->|Depends on| n3
  n63 -->|Depends on| n84
  n63 -->|Depends on| n78
  n63 -->|Depends on| n645
  n63 -->|Depends on| n8
  n63 -->|Depends on| n237
  n64 -->|Verifies| n122
  n64 -->|In| n29
  n64 -->|Depends on| n122
  n64 -->|Depends on| n161
  n64 -->|Depends on| n188
  n64 -->|Depends on| n20
  n64 -->|Depends on| n28
  n64 -->|Depends on| n135
  n64 -->|Depends on| n227
  n64 -->|Depends on| n237
  n65 -->|Verifies| n98
  n65 -->|Verifies| n111
  n65 -->|Verifies| n105
  n65 -->|In| n29
  n65 -->|Depends on| n98
  n65 -->|Depends on| n105
  n65 -->|Depends on| n21
  n65 -->|Depends on| n28
  n65 -->|Depends on| n135
  n65 -->|Depends on| n78
  n65 -->|Depends on| n237
  n66 -->|Verifies| n117
  n66 -->|Verifies| n196
  n66 -->|Verifies| n282
  n66 -->|In| n29
  n66 -->|Depends on| n117
  n66 -->|Depends on| n21
  n66 -->|Depends on| n32
  n66 -->|Depends on| n28
  n66 -->|Depends on| n20
  n66 -->|Depends on| n18
  n66 -->|Depends on| n131
  n66 -->|Depends on| n84
  n66 -->|Depends on| n78
  n66 -->|Depends on| n135
  n66 -->|Depends on| n237
  n66 -->|Depends on| n650
  n67 -->|Verifies| n124
  n67 -->|Verifies| n303
  n67 -->|Verifies| n281
  n67 -->|Verifies| n297
  n67 -->|In| n29
  n67 -->|Depends on| n124
  n67 -->|Depends on| n21
  n67 -->|Depends on| n32
  n67 -->|Depends on| n6
  n67 -->|Depends on| n20
  n67 -->|Depends on| n18
  n67 -->|Depends on| n131
  n67 -->|Depends on| n84
  n67 -->|Depends on| n78
  n67 -->|Depends on| n135
  n67 -->|Depends on| n237
  n67 -->|Depends on| n130
  n68 -->|Verifies| n107
  n68 -->|Verifies| n109
  n68 -->|Verifies| n168
  n68 -->|Verifies| n183
  n68 -->|Verifies| n641
  n68 -->|Verifies| n110
  n68 -->|Verifies| n161
  n68 -->|In| n29
  n68 -->|Depends on| n107
  n68 -->|Depends on| n109
  n68 -->|Depends on| n110
  n68 -->|Depends on| n0
  n68 -->|Depends on| n28
  n68 -->|Depends on| n21
  n68 -->|Depends on| n8
  n68 -->|Depends on| n6
  n68 -->|Depends on| n18
  n68 -->|Depends on| n131
  n68 -->|Depends on| n642
  n68 -->|Depends on| n135
  n68 -->|Depends on| n69
  n68 -->|Depends on| n237
  n70 -->|Verifies| n97
  n70 -->|Verifies| n298
  n70 -->|In| n29
  n70 -->|Depends on| n97
  n70 -->|Depends on| n21
  n70 -->|Depends on| n32
  n70 -->|Depends on| n28
  n70 -->|Depends on| n84
  n70 -->|Depends on| n135
  n70 -->|Depends on| n237
  n70 -->|Depends on| n252
  n71 -->|Verifies| n123
  n71 -->|Verifies| n303
  n71 -->|Verifies| n281
  n71 -->|In| n29
  n71 -->|Depends on| n123
  n71 -->|Depends on| n21
  n71 -->|Depends on| n32
  n71 -->|Depends on| n20
  n71 -->|Depends on| n18
  n71 -->|Depends on| n131
  n71 -->|Depends on| n84
  n71 -->|Depends on| n135
  n71 -->|Depends on| n237
  n72 -->|Verifies| n112
  n72 -->|In| n29
  n72 -->|Depends on| n112
  n72 -->|Depends on| n109
  n72 -->|Depends on| n135
  n72 -->|Depends on| n237
  n73 -->|Verifies| n99
  n73 -->|Verifies| n141
  n73 -->|In| n29
  n73 -->|Depends on| n99
  n73 -->|Depends on| n21
  n73 -->|Depends on| n32
  n73 -->|Depends on| n84
  n73 -->|Depends on| n78
  n73 -->|Depends on| n135
  n73 -->|Depends on| n237
  n75 -->|Verifies| n644
  n75 -->|In| n29
  n75 -->|Depends on| n644
  n75 -->|Depends on| n74
  n75 -->|Depends on| n135
  n75 -->|Depends on| n237
  n76 -->|Verifies| n98
  n76 -->|Verifies| n111
  n76 -->|Verifies| n105
  n76 -->|Verifies| n118
  n76 -->|In| n29
  n76 -->|Depends on| n98
  n76 -->|Depends on| n105
  n76 -->|Depends on| n111
  n76 -->|Depends on| n109
  n76 -->|Depends on| n21
  n76 -->|Depends on| n28
  n76 -->|Depends on| n135
  n76 -->|Depends on| n78
  n76 -->|Depends on| n227
  n76 -->|Depends on| n237
  n77 -->|Verifies| n106
  n77 -->|Verifies| n91
  n77 -->|Verifies| n121
  n77 -->|In| n29
  n77 -->|Depends on| n106
  n77 -->|Depends on| n21
  n77 -->|Depends on| n32
  n77 -->|Depends on| n20
  n77 -->|Depends on| n18
  n77 -->|Depends on| n133
  n77 -->|Depends on| n78
  n77 -->|Depends on| n135
  n77 -->|Depends on| n237
  n77 -->|Depends on| n138
  n77 -->|Depends on| n131
  n79 -->|Verifies| n106
  n79 -->|Verifies| n115
  n79 -->|Verifies| n121
  n79 -->|In| n29
  n79 -->|Depends on| n106
  n79 -->|Depends on| n21
  n79 -->|Depends on| n32
  n79 -->|Depends on| n20
  n79 -->|Depends on| n18
  n79 -->|Depends on| n131
  n79 -->|Depends on| n84
  n79 -->|Depends on| n78
  n79 -->|Depends on| n133
  n79 -->|Depends on| n194
  n79 -->|Depends on| n135
  n79 -->|Depends on| n237
  n79 -->|Depends on| n130
  n79 -->|Depends on| n138
  n80 -->|Verifies| n113
  n80 -->|Verifies| n175
  n80 -->|In| n29
  n80 -->|Depends on| n113
  n80 -->|Depends on| n8
  n80 -->|Depends on| n6
  n80 -->|Depends on| n28
  n80 -->|Depends on| n20
  n80 -->|Depends on| n18
  n80 -->|Depends on| n131
  n80 -->|Depends on| n135
  n80 -->|Depends on| n182
  n80 -->|Depends on| n49
  n80 -->|Depends on| n235
  n80 -->|Depends on| n237
  n81 -->|Verifies| n116
  n81 -->|Verifies| n282
  n81 -->|In| n29
  n81 -->|Depends on| n116
  n81 -->|Depends on| n21
  n81 -->|Depends on| n32
  n81 -->|Depends on| n135
  n81 -->|Depends on| n237
  n81 -->|Depends on| n130
  n81 -->|Depends on| n78
  n85 -->|Verifies| n120
  n85 -->|Verifies| n114
  n85 -->|Verifies| n102
  n85 -->|Verifies| n645
  n85 -->|Verifies| n184
  n85 -->|Verifies| n647
  n85 -->|Verifies| n290
  n85 -->|Verifies| n165
  n85 -->|In| n29
  n85 -->|Depends on| n120
  n85 -->|Depends on| n114
  n85 -->|Depends on| n21
  n85 -->|Depends on| n32
  n85 -->|Depends on| n28
  n85 -->|Depends on| n20
  n85 -->|Depends on| n18
  n85 -->|Depends on| n7
  n85 -->|Depends on| n8
  n85 -->|Depends on| n161
  n85 -->|Depends on| n3
  n85 -->|Depends on| n228
  n85 -->|Depends on| n131
  n85 -->|Depends on| n650
  n85 -->|Depends on| n84
  n85 -->|Depends on| n78
  n85 -->|Depends on| n135
  n85 -->|Depends on| n237
  n86 -->|Verifies| n120
  n86 -->|Verifies| n184
  n86 -->|In| n29
  n86 -->|Depends on| n120
  n86 -->|Depends on| n21
  n86 -->|Depends on| n28
  n86 -->|Depends on| n20
  n86 -->|Depends on| n18
  n86 -->|Depends on| n7
  n86 -->|Depends on| n8
  n86 -->|Depends on| n161
  n86 -->|Depends on| n3
  n86 -->|Depends on| n184
  n86 -->|Depends on| n227
  n86 -->|Depends on| n131
  n86 -->|Depends on| n650
  n86 -->|Depends on| n84
  n86 -->|Depends on| n78
  n86 -->|Depends on| n135
  n86 -->|Depends on| n237
  n87 -->|Verifies| n673
  n87 -->|In| n29
  n87 -->|Depends on| n665
  n87 -->|Depends on| n672
  n87 -->|Depends on| n673
  n87 -->|Depends on| n88
  n87 -->|Depends on| n237
  n89 -->|Verifies| n93
  n89 -->|Verifies| n94
  n89 -->|Verifies| n279
  n89 -->|In| n29
  n89 -->|Depends on| n93
  n89 -->|Depends on| n32
  n89 -->|Depends on| n20
  n89 -->|Depends on| n18
  n89 -->|Depends on| n135
  n89 -->|Depends on| n49
  n89 -->|Depends on| n237
  n91 -->|Serves| n361
  n91 -->|Depends on| n190
  n91 -->|Depends on| n227
  n92 -->|Serves| n361
  n92 -->|Part of| n30
  n92 -->|Depends on| n109
  n92 -->|Depends on| n165
  n92 -->|Depends on| n135
  n92 -->|Depends on| n131
  n92 -->|Depends on| n193
  n92 -->|Depends on| n191
  n92 -->|Depends on| n276
  n92 -->|Depends on| n314
  n92 -->|Depends on| n136
  n92 -->|Depends on| n22
  n92 -->|Depends on| n7
  n92 -->|Depends on| n6
  n92 -->|Depends on| n8
  n92 -->|Depends on| n18
  n92 -->|Depends on| n9
  n92 -->|Depends on| n166
  n92 -->|Depends on| n27
  n92 -->|Depends on| n227
  n92 -->|Depends on| n226
  n92 -->|Depends on| n194
  n92 -->|Depends on| n195
  n92 -->|Depends on| n197
  n92 -->|Depends on| n196
  n92 -->|Depends on| n3
  n92 -->|Depends on| n180
  n92 -->|Depends on| n130
  n93 -->|Serves| n368
  n93 -->|Part of| n30
  n93 -->|Depends on| n109
  n93 -->|Depends on| n94
  n93 -->|Depends on| n0
  n93 -->|Depends on| n27
  n93 -->|Depends on| n227
  n94 -->|Serves| n368
  n94 -->|Depends on| n109
  n94 -->|Depends on| n176
  n94 -->|Depends on| n19
  n94 -->|Depends on| n182
  n94 -->|Depends on| n180
  n94 -->|Depends on| n131
  n94 -->|Depends on| n18
  n94 -->|Depends on| n227
  n94 -->|Depends on| n125
  n95 -->|Serves| n361
  n95 -->|Part of| n30
  n95 -->|Depends on| n109
  n95 -->|Depends on| n96
  n95 -->|Depends on| n8
  n95 -->|Depends on| n18
  n95 -->|Depends on| n27
  n95 -->|Depends on| n227
  n96 -->|Serves| n361
  n96 -->|Depends on| n109
  n96 -->|Depends on| n159
  n96 -->|Depends on| n227
  n97 -->|Serves| n368
  n97 -->|Part of| n30
  n97 -->|Depends on| n109
  n97 -->|Depends on| n17
  n97 -->|Depends on| n252
  n97 -->|Depends on| n131
  n97 -->|Depends on| n6
  n97 -->|Depends on| n8
  n97 -->|Depends on| n18
  n97 -->|Depends on| n258
  n97 -->|Depends on| n27
  n97 -->|Depends on| n227
  n98 -->|Serves| n361
  n98 -->|Part of| n30
  n98 -->|Depends on| n135
  n98 -->|Depends on| n109
  n98 -->|Depends on| n118
  n98 -->|Depends on| n161
  n98 -->|Depends on| n188
  n98 -->|Depends on| n96
  n98 -->|Depends on| n111
  n98 -->|Depends on| n8
  n98 -->|Depends on| n18
  n98 -->|Depends on| n20
  n98 -->|Depends on| n27
  n98 -->|Depends on| n227
  n98 -->|Depends on| n0
  n98 -->|Depends on| n112
  n98 -->|Depends on| n110
  n99 -->|Serves| n361
  n99 -->|Part of| n30
  n99 -->|Depends on| n109
  n99 -->|Depends on| n159
  n99 -->|Depends on| n96
  n99 -->|Depends on| n2
  n99 -->|Depends on| n141
  n99 -->|Depends on| n261
  n99 -->|Depends on| n140
  n99 -->|Depends on| n6
  n99 -->|Depends on| n8
  n99 -->|Depends on| n18
  n99 -->|Depends on| n27
  n99 -->|Depends on| n227
  n100 -->|Serves| n361
  n100 -->|Part of| n30
  n100 -->|Depends on| n109
  n100 -->|Depends on| n145
  n100 -->|Depends on| n27
  n100 -->|Depends on| n227
  n100 -->|Depends on| n91
  n101 -->|Serves| n648
  n101 -->|Depends on| n645
  n101 -->|Depends on| n6
  n101 -->|Depends on| n18
  n101 -->|Depends on| n227
  n102 -->|Serves| n648
  n102 -->|Depends on| n135
  n102 -->|Depends on| n645
  n102 -->|Depends on| n227
  n103 -->|Serves| n361
  n103 -->|Depends on| n31
  n104 -->|Serves| n361
  n104 -->|Part of| n30
  n104 -->|Depends on| n109
  n104 -->|Depends on| n103
  n104 -->|Depends on| n6
  n104 -->|Depends on| n8
  n104 -->|Depends on| n18
  n104 -->|Depends on| n27
  n104 -->|Depends on| n135
  n104 -->|Depends on| n227
  n105 -->|Serves| n361
  n105 -->|Part of| n30
  n105 -->|Depends on| n109
  n105 -->|Depends on| n111
  n105 -->|Depends on| n188
  n105 -->|Depends on| n27
  n105 -->|Depends on| n227
  n106 -->|Serves| n368
  n106 -->|Part of| n30
  n106 -->|Depends on| n109
  n106 -->|Depends on| n131
  n106 -->|Depends on| n180
  n106 -->|Depends on| n19
  n106 -->|Depends on| n133
  n106 -->|Depends on| n194
  n106 -->|Depends on| n6
  n106 -->|Depends on| n8
  n106 -->|Depends on| n18
  n106 -->|Depends on| n27
  n106 -->|Depends on| n227
  n106 -->|Depends on| n20
  n106 -->|Depends on| n135
  n106 -->|Depends on| n115
  n106 -->|Depends on| n130
  n106 -->|Depends on| n91
  n106 -->|Depends on| n111
  n106 -->|Depends on| n121
  n106 -->|Depends on| n165
  n107 -->|Serves| n361
  n107 -->|Part of| n30
  n107 -->|Depends on| n109
  n107 -->|Depends on| n4
  n107 -->|Depends on| n27
  n108 -->|Serves| n369
  n108 -->|Applied by| n107
  n108 -->|Applied by| n168
  n108 -->|Applied by| n641
  n108 -->|Applied by| n642
  n109 -->|Serves| n361
  n109 -->|Depends on| n135
  n109 -->|Depends on| n161
  n109 -->|Depends on| n160
  n109 -->|Depends on| n173
  n109 -->|Depends on| n188
  n109 -->|Depends on| n175
  n109 -->|Depends on| n27
  n109 -->|Depends on| n20
  n109 -->|Depends on| n3
  n109 -->|Depends on| n366
  n109 -->|Depends on| n227
  n109 -->|Depends on| n131
  n109 -->|Depends on| n182
  n109 -->|Depends on| n111
  n109 -->|Depends on| n129
  n109 -->|Depends on| n176
  n109 -->|Depends on| n18
  n109 -->|Depends on| n6
  n109 -->|Depends on| n665
  n109 -->|Depends on| n178
  n109 -->|Depends on| n163
  n109 -->|Depends on| n168
  n109 -->|Depends on| n189
  n109 -->|Depends on| n180
  n110 -->|Serves| n361
  n110 -->|Depends on| n94
  n110 -->|Depends on| n102
  n110 -->|Depends on| n101
  n110 -->|Depends on| n645
  n110 -->|Depends on| n641
  n110 -->|Depends on| n18
  n111 -->|Serves| n361
  n111 -->|Depends on| n190
  n111 -->|Depends on| n227
  n112 -->|Serves| n361
  n112 -->|Depends on| n263
  n112 -->|Depends on| n96
  n112 -->|Depends on| n159
  n112 -->|Depends on| n2
  n112 -->|Depends on| n141
  n112 -->|Depends on| n261
  n112 -->|Depends on| n18
  n112 -->|Depends on| n227
  n113 -->|Serves| n368
  n113 -->|Part of| n30
  n113 -->|Depends on| n109
  n113 -->|Depends on| n175
  n113 -->|Depends on| n8
  n113 -->|Depends on| n27
  n113 -->|Depends on| n227
  n114 -->|Serves| n648
  n114 -->|Part of| n30
  n114 -->|Depends on| n135
  n114 -->|Depends on| n109
  n114 -->|Depends on| n102
  n114 -->|Depends on| n645
  n114 -->|Depends on| n8
  n114 -->|Depends on| n18
  n114 -->|Depends on| n27
  n114 -->|Depends on| n227
  n115 -->|Serves| n368
  n116 -->|Serves| n368
  n116 -->|Part of| n30
  n116 -->|Depends on| n109
  n116 -->|Depends on| n131
  n116 -->|Depends on| n180
  n116 -->|Depends on| n130
  n116 -->|Depends on| n6
  n116 -->|Depends on| n7
  n116 -->|Depends on| n18
  n116 -->|Depends on| n27
  n116 -->|Depends on| n227
  n117 -->|Serves| n368
  n117 -->|Part of| n30
  n117 -->|Depends on| n109
  n117 -->|Depends on| n131
  n117 -->|Depends on| n180
  n117 -->|Depends on| n176
  n117 -->|Depends on| n224
  n117 -->|Depends on| n223
  n117 -->|Depends on| n197
  n117 -->|Depends on| n196
  n117 -->|Depends on| n6
  n117 -->|Depends on| n8
  n117 -->|Depends on| n7
  n117 -->|Depends on| n18
  n117 -->|Depends on| n9
  n117 -->|Depends on| n166
  n117 -->|Depends on| n3
  n117 -->|Depends on| n27
  n117 -->|Depends on| n227
  n117 -->|Depends on| n226
  n117 -->|Depends on| n198
  n117 -->|Depends on| n120
  n117 -->|Depends on| n135
  n118 -->|Serves| n361
  n118 -->|Depends on| n109
  n118 -->|Depends on| n188
  n118 -->|Depends on| n27
  n119 -->|Serves| n361
  n119 -->|Part of| n30
  n119 -->|Depends on| n95
  n119 -->|Depends on| n20
  n120 -->|Serves| n648
  n120 -->|Part of| n30
  n120 -->|Depends on| n135
  n120 -->|Depends on| n109
  n120 -->|Depends on| n99
  n120 -->|Depends on| n159
  n120 -->|Depends on| n96
  n120 -->|Depends on| n645
  n120 -->|Depends on| n647
  n120 -->|Depends on| n648
  n120 -->|Depends on| n2
  n120 -->|Depends on| n141
  n120 -->|Depends on| n643
  n120 -->|Depends on| n20
  n120 -->|Depends on| n111
  n120 -->|Depends on| n6
  n120 -->|Depends on| n8
  n120 -->|Depends on| n18
  n120 -->|Depends on| n27
  n120 -->|Depends on| n165
  n120 -->|Depends on| n227
  n120 -->|Depends on| n112
  n120 -->|Depends on| n665
  n120 -->|Depends on| n644
  n120 -->|Depends on| n110
  n120 -->|Depends on| n0
  n121 -->|Serves| n368
  n121 -->|Depends on| n138
  n121 -->|Depends on| n133
  n121 -->|Depends on| n131
  n121 -->|Depends on| n180
  n121 -->|Depends on| n115
  n121 -->|Depends on| n6
  n121 -->|Depends on| n18
  n121 -->|Depends on| n227
  n122 -->|Serves| n361
  n122 -->|Part of| n30
  n122 -->|Depends on| n109
  n122 -->|Depends on| n161
  n122 -->|Depends on| n188
  n122 -->|Depends on| n173
  n122 -->|Depends on| n27
  n122 -->|Depends on| n227
  n123 -->|Serves| n368
  n123 -->|Part of| n30
  n123 -->|Depends on| n109
  n123 -->|Depends on| n6
  n123 -->|Depends on| n8
  n123 -->|Depends on| n18
  n123 -->|Depends on| n258
  n123 -->|Depends on| n20
  n123 -->|Depends on| n135
  n123 -->|Depends on| n27
  n123 -->|Depends on| n227
  n124 -->|Serves| n368
  n124 -->|Part of| n30
  n124 -->|Depends on| n109
  n124 -->|Depends on| n131
  n124 -->|Depends on| n180
  n124 -->|Depends on| n6
  n124 -->|Depends on| n8
  n124 -->|Depends on| n130
  n124 -->|Depends on| n19
  n124 -->|Depends on| n194
  n124 -->|Depends on| n18
  n124 -->|Depends on| n16
  n124 -->|Depends on| n251
  n124 -->|Depends on| n27
  n124 -->|Depends on| n227
  n124 -->|Depends on| n20
  n124 -->|Depends on| n135
  n141 -->|Serves| n361
  n141 -->|Depends on| n14
  n141 -->|Depends on| n139
  n142 -->|Serves| n361
  n142 -->|Depends on| n227
  n143 -->|Implements| n145
  n143 -->|Depends on| n3
  n143 -->|Depends on| n142
  n143 -->|Depends on| n227
  n146 -->|Chooses| n143
  n146 -->|Chooses| n147
  n146 -->|Chooses| n154
  n146 -->|Chooses| n149
  n146 -->|Chooses| n151
  n146 -->|Chooses| n152
  n146 -->|Chooses| n153
  n146 -->|Chooses| n150
  n146 -->|Chooses| n148
  n146 -->|In| n13
  n146 -->|In| n29
  n147 -->|Implements| n145
  n147 -->|Depends on| n7
  n147 -->|Depends on| n6
  n147 -->|Depends on| n8
  n147 -->|Depends on| n18
  n147 -->|Depends on| n144
  n147 -->|Depends on| n142
  n147 -->|Depends on| n227
  n148 -->|Implements| n145
  n148 -->|Depends on| n7
  n148 -->|Depends on| n6
  n148 -->|Depends on| n8
  n148 -->|Depends on| n16
  n148 -->|Depends on| n131
  n148 -->|Depends on| n18
  n148 -->|Depends on| n142
  n148 -->|Depends on| n227
  n149 -->|Implements| n145
  n149 -->|Depends on| n7
  n149 -->|Depends on| n8
  n149 -->|Depends on| n22
  n149 -->|Depends on| n18
  n149 -->|Depends on| n144
  n149 -->|Depends on| n142
  n149 -->|Depends on| n227
  n150 -->|Implements| n145
  n150 -->|Depends on| n17
  n150 -->|Depends on| n20
  n150 -->|Depends on| n142
  n150 -->|Depends on| n227
  n151 -->|Implements| n145
  n151 -->|Depends on| n7
  n151 -->|Depends on| n8
  n151 -->|Depends on| n11
  n151 -->|Depends on| n18
  n151 -->|Depends on| n144
  n151 -->|Depends on| n142
  n151 -->|Depends on| n227
  n152 -->|Implements| n145
  n152 -->|Depends on| n142
  n152 -->|Depends on| n227
  n153 -->|Implements| n145
  n153 -->|Depends on| n3
  n153 -->|Depends on| n144
  n153 -->|Depends on| n142
  n153 -->|Depends on| n227
  n154 -->|Implements| n145
  n154 -->|Depends on| n7
  n154 -->|Depends on| n8
  n154 -->|Depends on| n20
  n154 -->|Depends on| n18
  n154 -->|Depends on| n144
  n154 -->|Depends on| n142
  n154 -->|Depends on| n227
  n155 -->|In| n13
  n155 -->|In| n25
  n155 -->|In| n29
  n155 -->|In| n1
  n155 -->|Serves| n368
  n157 -->|Serves| n368
  n157 -->|Applied by| n155
  n157 -->|Applied by| n233
  n158 -->|Serves| n368
  n159 -->|Serves| n361
  n159 -->|Depends on| n135
  n159 -->|Depends on| n131
  n159 -->|Depends on| n18
  n159 -->|Depends on| n190
  n159 -->|Depends on| n19
  n159 -->|Depends on| n198
  n159 -->|Depends on| n228
  n159 -->|Depends on| n130
  n160 -->|Serves| n361
  n160 -->|Depends on| n126
  n160 -->|Depends on| n179
  n160 -->|Depends on| n182
  n160 -->|Depends on| n19
  n160 -->|Depends on| n131
  n160 -->|Depends on| n238
  n160 -->|Depends on| n184
  n160 -->|Depends on| n135
  n161 -->|Serves| n361
  n161 -->|Depends on| n131
  n161 -->|Depends on| n366
  n161 -->|Depends on| n162
  n161 -->|Depends on| n182
  n161 -->|Depends on| n179
  n161 -->|Depends on| n14
  n161 -->|Depends on| n6
  n161 -->|Depends on| n18
  n161 -->|Depends on| n185
  n161 -->|Depends on| n180
  n161 -->|Depends on| n170
  n161 -->|Depends on| n190
  n161 -->|Depends on| n198
  n161 -->|Depends on| n19
  n161 -->|Depends on| n228
  n161 -->|Depends on| n167
  n161 -->|Depends on| n165
  n161 -->|Depends on| n11
  n161 -->|Depends on| n130
  n161 -->|Depends on| n171
  n161 -->|Depends on| n656
  n161 -->|Depends on| n655
  n161 -->|Depends on| n658
  n161 -->|Depends on| n33
  n161 -->|Depends on| n34
  n161 -->|Depends on| n4
  n162 -->|Serves| n361
  n163 -->|Serves| n361
  n163 -->|Depends on| n135
  n163 -->|Depends on| n183
  n163 -->|Depends on| n3
  n163 -->|Depends on| n235
  n165 -->|Serves| n361
  n165 -->|Depends on| n131
  n165 -->|Depends on| n193
  n165 -->|Depends on| n180
  n165 -->|Depends on| n6
  n165 -->|Depends on| n18
  n165 -->|Depends on| n9
  n165 -->|Depends on| n166
  n167 -->|Serves| n361
  n168 -->|Serves| n361
  n168 -->|Depends on| n135
  n168 -->|Depends on| n183
  n168 -->|Depends on| n235
  n169 -->|Serves| n361
  n170 -->|Serves| n361
  n170 -->|Depends on| n19
  n170 -->|Depends on| n228
  n170 -->|Depends on| n179
  n170 -->|Depends on| n182
  n170 -->|Depends on| n156
  n170 -->|Depends on| n169
  n170 -->|Depends on| n370
  n170 -->|Depends on| n131
  n170 -->|Depends on| n258
  n170 -->|Depends on| n158
  n170 -->|Depends on| n167
  n171 -->|Serves| n361
  n171 -->|Depends on| n366
  n171 -->|Depends on| n228
  n173 -->|Serves| n361
  n173 -->|Depends on| n10
  n173 -->|Depends on| n198
  n173 -->|Depends on| n132
  n173 -->|Depends on| n131
  n173 -->|Depends on| n363
  n173 -->|Depends on| n360
  n173 -->|Depends on| n169
  n173 -->|Depends on| n364
  n173 -->|Depends on| n365
  n173 -->|Depends on| n182
  n173 -->|Depends on| n6
  n173 -->|Depends on| n18
  n173 -->|Depends on| n180
  n173 -->|Depends on| n170
  n173 -->|Depends on| n19
  n173 -->|Depends on| n130
  n173 -->|Depends on| n234
  n173 -->|Depends on| n206
  n173 -->|Depends on| n200
  n173 -->|Depends on| n202
  n173 -->|Depends on| n210
  n173 -->|Depends on| n219
  n173 -->|Depends on| n216
  n173 -->|Depends on| n214
  n173 -->|Depends on| n204
  n174 -->|Serves| n218
  n174 -->|Applied by| n173
  n174 -->|Applied by| n188
  n175 -->|Serves| n368
  n175 -->|Depends on| n131
  n175 -->|Depends on| n182
  n175 -->|Depends on| n6
  n175 -->|Depends on| n18
  n175 -->|Depends on| n19
  n175 -->|Depends on| n235
  n176 -->|Serves| n368
  n176 -->|Depends on| n179
  n176 -->|Depends on| n19
  n176 -->|Depends on| n235
  n178 -->|Serves| n361
  n178 -->|Depends on| n131
  n178 -->|Depends on| n359
  n178 -->|Depends on| n177
  n178 -->|Depends on| n3
  n178 -->|Depends on| n176
  n178 -->|Depends on| n188
  n178 -->|Depends on| n233
  n179 -->|Serves| n361
  n179 -->|Depends on| n654
  n180 -->|Serves| n361
  n180 -->|Depends on| n131
  n180 -->|Depends on| n6
  n180 -->|Depends on| n18
  n180 -->|Depends on| n194
  n180 -->|Depends on| n19
  n180 -->|Depends on| n130
  n181 -->|Serves| n361
  n181 -->|Implements| n11
  n181 -->|Depends on| n6
  n181 -->|Depends on| n18
  n181 -->|Depends on| n9
  n181 -->|Depends on| n172
  n181 -->|Depends on| n24
  n182 -->|Serves| n361
  n182 -->|Depends on| n221
  n183 -->|Serves| n361
  n183 -->|Depends on| n20
  n184 -->|Serves| n361
  n184 -->|Depends on| n227
  n185 -->|Serves| n361
  n185 -->|Depends on| n182
  n185 -->|Depends on| n187
  n185 -->|Depends on| n31
  n185 -->|Depends on| n10
  n185 -->|Depends on| n24
  n185 -->|Depends on| n9
  n185 -->|Depends on| n18
  n185 -->|Depends on| n179
  n185 -->|Depends on| n127
  n185 -->|Depends on| n228
  n185 -->|Depends on| n132
  n185 -->|Depends on| n19
  n186 -->|Serves| n368
  n186 -->|Applied by| n170
  n186 -->|Applied by| n188
  n188 -->|Serves| n361
  n188 -->|Depends on| n198
  n188 -->|Depends on| n126
  n188 -->|Depends on| n137
  n188 -->|Depends on| n131
  n188 -->|Depends on| n14
  n188 -->|Depends on| n6
  n188 -->|Depends on| n18
  n188 -->|Depends on| n19
  n188 -->|Depends on| n180
  n188 -->|Depends on| n235
  n188 -->|Depends on| n238
  n188 -->|Depends on| n208
  n188 -->|Depends on| n200
  n188 -->|Depends on| n216
  n188 -->|Depends on| n212
  n189 -->|Serves| n361
  n189 -->|Depends on| n6
  n189 -->|Depends on| n18
  n189 -->|Depends on| n131
  n189 -->|Depends on| n180
  n189 -->|Depends on| n164
  n190 -->|Serves| n361
  n190 -->|Depends on| n134
  n190 -->|Depends on| n131
  n190 -->|Depends on| n18
  n190 -->|Depends on| n19
  n190 -->|Depends on| n198
  n190 -->|Depends on| n228
  n191 -->|Refines| n361
  n192 -->|Accepts| n191
  n196 -->|Serves| n361
  n196 -->|Depends on| n197
  n198 -->|Serves| n361
  n198 -->|Depends on| n665
  n198 -->|Depends on| n657
  n198 -->|Depends on| n679
  n198 -->|Depends on| n672
  n198 -->|Depends on| n675
  n198 -->|Depends on| n677
  n198 -->|Depends on| n673
  n198 -->|Depends on| n14
  n198 -->|Depends on| n6
  n198 -->|Depends on| n18
  n198 -->|Depends on| n230
  n199 -->|Serves| n361
  n199 -->|Applied by| n198
  n200 -->|Refines| n218
  n201 -->|Accepts| n200
  n202 -->|Refines| n218
  n203 -->|Accepts| n202
  n204 -->|Refines| n218
  n205 -->|Accepts| n204
  n206 -->|Refines| n218
  n207 -->|Accepts| n206
  n208 -->|Refines| n218
  n209 -->|Accepts| n208
  n210 -->|Refines| n218
  n211 -->|Accepts| n210
  n212 -->|Refines| n218
  n213 -->|Accepts| n212
  n214 -->|Refines| n216
  n214 -->|Depends on| n216
  n215 -->|Accepts| n214
  n216 -->|Refines| n218
  n217 -->|Accepts| n216
  n219 -->|Refines| n218
  n220 -->|Accepts| n219
  n221 -->|Refines| n371
  n222 -->|Accepts| n221
  n224 -->|Refines| n371
  n225 -->|Accepts| n224
  n226 -->|Written in| n233
  n226 -->|Depends on| n233
  n227 -->|Written in| n233
  n227 -->|Depends on| n233
  n228 -->|Written in| n233
  n228 -->|Depends on| n233
  n229 -->|Serves| n368
  n229 -->|Applied by| n228
  n229 -->|Applied by| n238
  n229 -->|Applied by| n227
  n229 -->|Applied by| n237
  n229 -->|Applied by| n226
  n230 -->|Written in| n233
  n231 -->|Written in| n233
  n232 -->|Written in| n233
  n234 -->|Written in| n233
  n235 -->|Written in| n233
  n236 -->|Written in| n233
  n237 -->|Written in| n233
  n237 -->|Depends on| n233
  n238 -->|Written in| n233
  n238 -->|Depends on| n233
  n239 -->|Written in| n233
  n241 -->|Serves| n368
  n243 -->|Serves| n368
  n245 -->|Serves| n368
  n248 -->|Serves| n368
  n249 -->|Serves| n368
  n251 -->|Serves| n368
  n253 -->|Serves| n368
  n254 -->|Serves| n368
  n258 -->|Serves| n368
  n262 -->|In| n13
  n262 -->|In| n29
  n262 -->|Serves| n362
  n264 -->|Serves| n361
  n264 -->|Applied by| n262
  n265 -->|Chooses| n279
  n265 -->|In| n13
  n265 -->|In| n29
  n265 -->|Serves| n362
  n266 -->|Chooses| n305
  n266 -->|In| n13
  n266 -->|In| n29
  n266 -->|Serves| n362
  n267 -->|Implements| n6
  n268 -->|Implements| n7
  n269 -->|Implements| n8
  n270 -->|Chooses| n281
  n270 -->|Chooses| n282
  n270 -->|In| n13
  n270 -->|In| n29
  n272 -->|Chooses| n316
  n272 -->|In| n13
  n272 -->|In| n29
  n272 -->|Serves| n362
  n273 -->|Implements| n2
  n273 -->|Uses| n244
  n274 -->|Chooses| n273
  n274 -->|In| n13
  n274 -->|In| n29
  n274 -->|Serves| n362
  n275 -->|Implements| n20
  n275 -->|Implements| n22
  n275 -->|Implements| n21
  n275 -->|Depends on| n276
  n275 -->|Depends on| n18
  n275 -->|Depends on| n135
  n275 -->|Depends on| n236
  n277 -->|Chooses| n286
  n277 -->|Chooses| n297
  n277 -->|In| n29
  n277 -->|Serves| n362
  n278 -->|Chooses| n288
  n278 -->|Chooses| n312
  n278 -->|Chooses| n298
  n278 -->|Chooses| n275
  n278 -->|In| n29
  n278 -->|Serves| n362
  n279 -->|Implements| n0
  n279 -->|Depends on| n6
  n279 -->|Depends on| n8
  n281 -->|Implements| n302
  n281 -->|Depends on| n7
  n281 -->|Depends on| n8
  n281 -->|Depends on| n6
  n281 -->|Depends on| n18
  n282 -->|Implements| n302
  n282 -->|Depends on| n7
  n282 -->|Depends on| n8
  n282 -->|Depends on| n6
  n282 -->|Depends on| n18
  n282 -->|Depends on| n283
  n282 -->|Depends on| n131
  n284 -->|Chooses| n321
  n284 -->|In| n13
  n284 -->|In| n29
  n285 -->|Serves| n362
  n285 -->|Applied by| n321
  n285 -->|Applied by| n284
  n286 -->|Implements| n6
  n286 -->|Implements| n8
  n286 -->|Implements| n7
  n286 -->|Implements| n32
  n286 -->|Depends on| n18
  n286 -->|Depends on| n287
  n286 -->|Depends on| n236
  n288 -->|Implements| n27
  n288 -->|Implements| n28
  n288 -->|Depends on| n280
  n288 -->|Depends on| n236
  n289 -->|Implements| n5
  n289 -->|Depends on| n27
  n289 -->|Depends on| n135
  n289 -->|Depends on| n129
  n289 -->|Depends on| n236
  n290 -->|Implements| n9
  n291 -->|Chooses| n267
  n291 -->|Chooses| n269
  n291 -->|Chooses| n268
  n291 -->|Chooses| n294
  n291 -->|Chooses| n295
  n291 -->|Chooses| n296
  n291 -->|Chooses| n313
  n291 -->|Chooses| n300
  n291 -->|Chooses| n299
  n291 -->|In| n13
  n291 -->|Serves| n362
  n292 -->|Implements| n18
  n293 -->|Chooses| n292
  n293 -->|Chooses| n290
  n293 -->|Chooses| n289
  n293 -->|Chooses| n306
  n293 -->|In| n13
  n293 -->|In| n29
  n293 -->|Serves| n362
  n294 -->|Implements| n20
  n294 -->|Depends on| n320
  n294 -->|Depends on| n136
  n295 -->|Implements| n22
  n295 -->|Depends on| n320
  n296 -->|Implements| n27
  n296 -->|Depends on| n236
  n297 -->|Implements| n16
  n297 -->|Depends on| n8
  n297 -->|Depends on| n18
  n297 -->|Depends on| n131
  n297 -->|Depends on| n251
  n298 -->|Implements| n17
  n299 -->|Implements| n16
  n300 -->|Implements| n17
  n301 -->|Serves| n362
  n301 -->|Applied by| n302
  n301 -->|Applied by| n270
  n301 -->|Applied by| n303
  n303 -->|Depends on| n302
  n304 -->|Chooses| n303
  n304 -->|In| n13
  n304 -->|In| n29
  n304 -->|Serves| n362
  n305 -->|Implements| n31
  n305 -->|Uses| n257
  n305 -->|Uses| n250
  n306 -->|Implements| n10
  n307 -->|Chooses| n181
  n307 -->|In| n13
  n307 -->|In| n29
  n307 -->|Serves| n362
  n308 -->|Implements| n24
  n309 -->|Chooses| n308
  n309 -->|In| n29
  n309 -->|Serves| n362
  n310 -->|Chooses| n311
  n310 -->|In| n13
  n310 -->|Serves| n362
  n311 -->|Implements| n24
  n311 -->|Depends on| n131
  n311 -->|Depends on| n271
  n311 -->|Depends on| n165
  n311 -->|Depends on| n172
  n312 -->|Implements| n3
  n312 -->|Depends on| n314
  n312 -->|Depends on| n315
  n313 -->|Implements| n3
  n313 -->|Depends on| n136
  n316 -->|Implements| n19
  n316 -->|Depends on| n271
  n317 -->|Chooses| n322
  n317 -->|In| n13
  n317 -->|In| n29
  n317 -->|Serves| n362
  n318 -->|Implements| n14
  n318 -->|Uses| n255
  n318 -->|Depends on| n19
  n318 -->|Depends on| n130
  n319 -->|Chooses| n318
  n319 -->|In| n13
  n319 -->|In| n29
  n319 -->|Serves| n362
  n321 -->|Implements| n4
  n321 -->|Depends on| n651
  n321 -->|Depends on| n652
  n322 -->|Implements| n26
  n322 -->|Uses| n259
  n322 -->|Uses| n256
  n322 -->|Uses| n247
  n322 -->|Uses| n242
  n322 -->|Uses| n240
  n322 -->|Uses| n260
  n322 -->|Depends on| n236
  n323 -->|Serves| n361
  n323 -->|Applied by| n161
  n323 -->|Applied by| n106
  n324 -->|Serves| n368
  n324 -->|Applied by| n265
  n325 -->|Serves| n368
  n325 -->|Applied by| n161
  n325 -->|Applied by| n173
  n326 -->|Serves| n371
  n326 -->|Applied by| n578
  n326 -->|Applied by| n579
  n327 -->|Serves| n368
  n327 -->|Applied by| n167
  n327 -->|Applied by| n170
  n328 -->|Serves| n361
  n328 -->|Applied by| n99
  n328 -->|Applied by| n140
  n329 -->|Serves| n361
  n329 -->|Applied by| n30
  n329 -->|Applied by| n23
  n329 -->|Applied by| n15
  n329 -->|Applied by| n12
  n330 -->|Serves| n371
  n330 -->|Applied by| n579
  n330 -->|Applied by| n664
  n331 -->|Serves| n369
  n332 -->|Serves| n368
  n332 -->|Applied by| n161
  n332 -->|Applied by| n665
  n333 -->|Serves| n361
  n333 -->|Applied by| n646
  n334 -->|Serves| n361
  n334 -->|Applied by| n92
  n334 -->|Applied by| n191
  n334 -->|Applied by| n557
  n334 -->|Applied by| n554
  n335 -->|Serves| n361
  n335 -->|Applied by| n185
  n335 -->|Applied by| n31
  n335 -->|Applied by| n127
  n336 -->|Serves| n361
  n336 -->|Applied by| n161
  n336 -->|Applied by| n160
  n337 -->|Serves| n368
  n337 -->|Applied by| n175
  n337 -->|Applied by| n113
  n338 -->|Serves| n368
  n338 -->|Applied by| n161
  n338 -->|Applied by| n160
  n338 -->|Applied by| n178
  n338 -->|Applied by| n185
  n338 -->|Applied by| n173
  n339 -->|Serves| n371
  n339 -->|Applied by| n180
  n339 -->|Applied by| n161
  n339 -->|Applied by| n160
  n339 -->|Applied by| n182
  n339 -->|Applied by| n221
  n339 -->|Applied by| n92
  n340 -->|Serves| n371
  n340 -->|Applied by| n180
  n340 -->|Applied by| n173
  n340 -->|Applied by| n124
  n340 -->|Applied by| n117
  n340 -->|Applied by| n224
  n340 -->|Applied by| n223
  n341 -->|Serves| n361
  n341 -->|Applied by| n146
  n341 -->|Applied by| n640
  n342 -->|Serves| n368
  n342 -->|Applied by| n657
  n342 -->|Applied by| n198
  n342 -->|Applied by| n161
  n342 -->|Applied by| n12
  n342 -->|Applied by| n15
  n343 -->|Serves| n361
  n343 -->|Applied by| n173
  n343 -->|Applied by| n161
  n343 -->|Applied by| n180
  n344 -->|Serves| n368
  n344 -->|Applied by| n161
  n344 -->|Applied by| n665
  n345 -->|Serves| n368
  n345 -->|Applied by| n176
  n345 -->|Applied by| n159
  n346 -->|Serves| n361
  n346 -->|Applied by| n160
  n346 -->|Applied by| n170
  n346 -->|Applied by| n188
  n346 -->|Applied by| n23
  n347 -->|Serves| n371
  n347 -->|Applied by| n180
  n347 -->|Applied by| n124
  n347 -->|Applied by| n303
  n347 -->|Applied by| n304
  n347 -->|Applied by| n92
  n347 -->|Applied by| n173
  n347 -->|Applied by| n106
  n348 -->|Serves| n361
  n348 -->|Applied by| n277
  n348 -->|Applied by| n624
  n348 -->|Applied by| n610
  n348 -->|Applied by| n565
  n349 -->|Serves| n361
  n349 -->|Applied by| n19
  n349 -->|Applied by| n132
  n349 -->|Applied by| n128
  n349 -->|Applied by| n173
  n350 -->|Serves| n361
  n350 -->|Applied by| n307
  n350 -->|Applied by| n310
  n350 -->|Applied by| n309
  n351 -->|Serves| n371
  n351 -->|Applied by| n625
  n351 -->|Applied by| n622
  n351 -->|Applied by| n574
  n351 -->|Applied by| n573
  n352 -->|Serves| n361
  n352 -->|Applied by| n120
  n352 -->|Applied by| n114
  n352 -->|Applied by| n645
  n352 -->|Applied by| n650
  n352 -->|Applied by| n648
  n352 -->|Applied by| n601
  n352 -->|Applied by| n576
  n353 -->|Serves| n362
  n353 -->|Applied by| n293
  n353 -->|Applied by| n291
  n353 -->|Applied by| n278
  n353 -->|Applied by| n274
  n353 -->|Applied by| n317
  n353 -->|Applied by| n319
  n353 -->|Applied by| n266
  n353 -->|Applied by| n272
  n353 -->|Applied by| n532
  n353 -->|Applied by| n533
  n353 -->|Applied by| n539
  n353 -->|Applied by| n538
  n353 -->|Applied by| n536
  n353 -->|Applied by| n535
  n354 -->|Serves| n361
  n354 -->|Applied by| n92
  n354 -->|Applied by| n191
  n354 -->|Applied by| n547
  n354 -->|Applied by| n557
  n354 -->|Applied by| n562
  n355 -->|Serves| n361
  n355 -->|Applied by| n161
  n355 -->|Applied by| n190
  n356 -->|Serves| n361
  n356 -->|Applied by| n173
  n356 -->|Applied by| n562
  n357 -->|Serves| n361
  n357 -->|Applied by| n173
  n357 -->|Applied by| n188
  n357 -->|Applied by| n180
  n358 -->|Serves| n368
  n358 -->|Applied by| n665
  n358 -->|Applied by| n657
  n358 -->|Applied by| n228
  n358 -->|Applied by| n230
  n358 -->|Applied by| n234
  n358 -->|Applied by| n238
  n358 -->|Applied by| n235
  n358 -->|Applied by| n227
  n358 -->|Applied by| n226
  n358 -->|Applied by| n236
  n358 -->|Applied by| n237
  n366 -->|Refines| n361
  n367 -->|Accepts| n366
  n372 -->|Releases| n30
  n373 -->|Releases| n30
  n373 -->|Assembled by| n520
  n374 -->|Releases| n30
  n374 -->|Assembled by| n530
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
  n424 -->|Assembled by| n423
  n425 -->|Releases| n30
  n425 -->|Assembled by| n424
  n426 -->|Releases| n30
  n426 -->|Assembled by| n425
  n427 -->|Releases| n30
  n427 -->|Assembled by| n426
  n428 -->|Releases| n30
  n428 -->|Assembled by| n417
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
  n440 -->|Assembled by| n439
  n441 -->|Releases| n30
  n441 -->|Assembled by| n440
  n442 -->|Releases| n30
  n442 -->|Assembled by| n441
  n443 -->|Releases| n30
  n443 -->|Assembled by| n372
  n444 -->|Releases| n30
  n444 -->|Assembled by| n442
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
  n452 -->|Assembled by| n451
  n453 -->|Releases| n30
  n453 -->|Assembled by| n452
  n454 -->|Releases| n30
  n454 -->|Assembled by| n443
  n455 -->|Releases| n30
  n455 -->|Assembled by| n453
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
  n463 -->|Assembled by| n462
  n464 -->|Releases| n30
  n464 -->|Assembled by| n463
  n465 -->|Releases| n30
  n465 -->|Assembled by| n454
  n466 -->|Releases| n30
  n466 -->|Assembled by| n464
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
  n474 -->|Assembled by| n473
  n475 -->|Releases| n30
  n475 -->|Assembled by| n474
  n476 -->|Releases| n30
  n476 -->|Assembled by| n465
  n477 -->|Releases| n30
  n477 -->|Assembled by| n475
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
  n485 -->|Assembled by| n484
  n486 -->|Releases| n30
  n486 -->|Assembled by| n485
  n487 -->|Releases| n30
  n487 -->|Assembled by| n476
  n488 -->|Releases| n30
  n488 -->|Assembled by| n486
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
  n496 -->|Assembled by| n495
  n497 -->|Releases| n30
  n497 -->|Assembled by| n496
  n498 -->|Releases| n30
  n498 -->|Assembled by| n487
  n499 -->|Releases| n30
  n499 -->|Assembled by| n497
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
  n507 -->|Assembled by| n506
  n508 -->|Releases| n30
  n508 -->|Assembled by| n507
  n509 -->|Releases| n30
  n509 -->|Assembled by| n498
  n510 -->|Releases| n30
  n510 -->|Assembled by| n508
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
  n518 -->|Assembled by| n517
  n519 -->|Releases| n30
  n519 -->|Assembled by| n518
  n520 -->|Releases| n30
  n520 -->|Assembled by| n509
  n521 -->|Releases| n30
  n521 -->|Assembled by| n519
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
  n529 -->|Releases| n30
  n529 -->|Assembled by| n528
  n530 -->|Releases| n30
  n530 -->|Assembled by| n529
  n531 -->|In| n29
  n531 -->|Serves| n362
  n532 -->|In| n13
  n532 -->|In| n29
  n532 -->|Serves| n362
  n533 -->|In| n13
  n533 -->|In| n29
  n533 -->|Serves| n362
  n534 -->|Serves| n361
  n534 -->|Applied by| n23
  n535 -->|In| n13
  n535 -->|In| n29
  n535 -->|Serves| n362
  n536 -->|In| n13
  n536 -->|In| n29
  n536 -->|Serves| n362
  n537 -->|Serves| n362
  n537 -->|Applied by| n532
  n537 -->|Applied by| n533
  n537 -->|Applied by| n539
  n537 -->|Applied by| n538
  n537 -->|Applied by| n536
  n537 -->|Applied by| n535
  n537 -->|Applied by| n531
  n538 -->|In| n13
  n538 -->|In| n29
  n538 -->|Serves| n362
  n539 -->|In| n13
  n539 -->|In| n29
  n539 -->|Serves| n362
  n540 -->|Verifies| n556
  n540 -->|Verifies| n566
  n540 -->|In| n29
  n540 -->|Depends on| n564
  n540 -->|Depends on| n555
  n540 -->|Depends on| n237
  n541 -->|Verifies| n159
  n541 -->|Verifies| n679
  n541 -->|In| n29
  n541 -->|Depends on| n161
  n541 -->|Depends on| n20
  n541 -->|Depends on| n159
  n541 -->|Depends on| n3
  n541 -->|Depends on| n542
  n541 -->|Depends on| n237
  n543 -->|Verifies| n161
  n543 -->|Verifies| n190
  n543 -->|Verifies| n159
  n543 -->|Verifies| n679
  n543 -->|In| n29
  n543 -->|Depends on| n161
  n543 -->|Depends on| n20
  n543 -->|Depends on| n159
  n543 -->|Depends on| n128
  n543 -->|Depends on| n544
  n543 -->|Depends on| n237
  n545 -->|Verifies| n33
  n545 -->|Verifies| n161
  n545 -->|Verifies| n185
  n545 -->|In| n29
  n545 -->|Depends on| n33
  n545 -->|Depends on| n546
  n545 -->|Depends on| n161
  n545 -->|Depends on| n20
  n545 -->|Depends on| n3
  n545 -->|Depends on| n237
  n547 -->|Verifies| n161
  n547 -->|Verifies| n180
  n547 -->|Verifies| n185
  n547 -->|Verifies| n190
  n547 -->|Verifies| n170
  n547 -->|Verifies| n305
  n547 -->|Verifies| n318
  n547 -->|Verifies| n316
  n547 -->|Verifies| n286
  n547 -->|Verifies| n292
  n547 -->|Verifies| n275
  n547 -->|Verifies| n306
  n547 -->|In| n29
  n547 -->|Depends on| n161
  n547 -->|Depends on| n20
  n547 -->|Depends on| n3
  n547 -->|Depends on| n552
  n547 -->|Depends on| n237
  n548 -->|Verifies| n321
  n548 -->|Verifies| n39
  n548 -->|In| n29
  n548 -->|Depends on| n4
  n548 -->|Depends on| n39
  n548 -->|Depends on| n41
  n548 -->|Depends on| n237
  n549 -->|Verifies| n158
  n549 -->|Verifies| n258
  n549 -->|In| n29
  n549 -->|Depends on| n158
  n549 -->|Depends on| n258
  n549 -->|Depends on| n550
  n549 -->|Depends on| n237
  n551 -->|Verifies| n162
  n551 -->|Verifies| n169
  n551 -->|Verifies| n167
  n551 -->|Verifies| n182
  n551 -->|Verifies| n179
  n551 -->|In| n29
  n551 -->|Depends on| n162
  n551 -->|Depends on| n169
  n551 -->|Depends on| n167
  n551 -->|Depends on| n182
  n551 -->|Depends on| n179
  n551 -->|Depends on| n563
  n551 -->|Depends on| n237
  n553 -->|Amends| n552
  n556 -->|Implements| n564
  n556 -->|Depends on| n555
  n557 -->|Verifies| n109
  n557 -->|Verifies| n160
  n557 -->|Verifies| n188
  n557 -->|Verifies| n176
  n557 -->|Verifies| n175
  n557 -->|Verifies| n312
  n557 -->|In| n29
  n557 -->|Depends on| n109
  n557 -->|Depends on| n554
  n557 -->|Depends on| n131
  n557 -->|Depends on| n6
  n557 -->|Depends on| n18
  n557 -->|Depends on| n20
  n557 -->|Depends on| n135
  n557 -->|Depends on| n237
  n559 -->|Verifies| n159
  n559 -->|Verifies| n679
  n559 -->|In| n29
  n559 -->|Depends on| n161
  n559 -->|Depends on| n20
  n559 -->|Depends on| n159
  n559 -->|Depends on| n3
  n559 -->|Depends on| n558
  n559 -->|Depends on| n128
  n559 -->|Depends on| n237
  n561 -->|Verifies| n171
  n561 -->|In| n29
  n561 -->|Depends on| n171
  n561 -->|Depends on| n560
  n561 -->|Depends on| n237
  n562 -->|Verifies| n173
  n562 -->|In| n29
  n562 -->|Depends on| n173
  n562 -->|Depends on| n161
  n562 -->|Depends on| n20
  n562 -->|Depends on| n3
  n562 -->|Depends on| n237
  n565 -->|Chooses| n566
  n565 -->|Chooses| n556
  n565 -->|In| n29
  n566 -->|Implements| n564
  n566 -->|Depends on| n555
  n567 -->|Serves| n361
  n567 -->|Part of| n639
  n567 -->|Depends on| n20
  n567 -->|Depends on| n131
  n567 -->|Depends on| n135
  n567 -->|Depends on| n591
  n567 -->|Depends on| n582
  n567 -->|Depends on| n678
  n567 -->|Depends on| n626
  n568 -->|Verifies| n567
  n568 -->|In| n29
  n568 -->|Depends on| n567
  n568 -->|Depends on| n21
  n568 -->|Depends on| n135
  n568 -->|Depends on| n591
  n568 -->|Depends on| n569
  n568 -->|Depends on| n678
  n568 -->|Depends on| n237
  n570 -->|Serves| n361
  n570 -->|Part of| n639
  n570 -->|Depends on| n638
  n570 -->|Depends on| n595
  n570 -->|Depends on| n626
  n571 -->|Serves| n361
  n572 -->|Serves| n361
  n573 -->|In| n25
  n574 -->|In| n13
  n575 -->|Serves| n361
  n576 -->|Checks| n582
  n576 -->|Run by| n122
  n576 -->|Signed by| n598
  n577 -->|Checks| n582
  n577 -->|Run by| n100
  n577 -->|Signed by| n598
  n577 -->|Verifies| n267
  n577 -->|Verifies| n269
  n577 -->|Verifies| n268
  n577 -->|Verifies| n294
  n577 -->|Verifies| n295
  n577 -->|Verifies| n296
  n577 -->|Verifies| n313
  n577 -->|Verifies| n300
  n577 -->|Verifies| n299
  n577 -->|Verifies| n311
  n578 -->|Chooses| n609
  n578 -->|Chooses| n608
  n578 -->|In| n13
  n578 -->|In| n25
  n578 -->|Serves| n361
  n579 -->|In| n13
  n579 -->|Serves| n361
  n580 -->|Signed by| n598
  n581 -->|Serves| n361
  n582 -->|Produced by| n30
  n583 -->|Serves| n361
  n584 -->|Serves| n361
  n585 -->|Its obligations| n584
  n585 -->|Its obligations| n593
  n585 -->|Its obligations| n571
  n585 -->|Its obligations| n575
  n585 -->|Its obligations| n572
  n585 -->|Its obligations| n583
  n585 -->|Its obligations| n581
  n588 -->|Checks| n586
  n588 -->|Run by| n604
  n588 -->|Signed by| n598
  n590 -->|Serves| n361
  n592 -->|Ships| n637
  n592 -->|Requires| n594
  n592 -->|Requires| n613
  n592 -->|Programs assembled for| n13
  n592 -->|Follows the policy| n600
  n593 -->|Serves| n361
  n594 -->|Signed by| n598
  n594 -->|Verifies| n607
  n596 -->|Amends (not in force)| n595
  n597 -->|Amends (not in force)| n595
  n599 -->|Serves| n361
  n599 -->|Applied by| n612
  n600 -->|Its obligations| n584
  n600 -->|Its obligations| n572
  n601 -->|Ships| n582
  n601 -->|Ships| n586
  n601 -->|Requires| n580
  n601 -->|Deployed by| n92
  n601 -->|Programs assembled for| n13
  n601 -->|Follows the policy| n585
  n602 -->|Serves| n361
  n602 -->|Applied by| n611
  n602 -->|Applied by| n631
  n602 -->|Applied by| n634
  n602 -->|Applied by| n636
  n603 -->|Verifies| n604
  n603 -->|Verifies| n590
  n603 -->|In| n29
  n603 -->|Depends on| n604
  n603 -->|Depends on| n586
  n603 -->|Depends on| n590
  n603 -->|Depends on| n626
  n603 -->|Depends on| n589
  n603 -->|Depends on| n237
  n604 -->|Serves| n361
  n604 -->|Part of| n639
  n604 -->|Depends on| n586
  n604 -->|Depends on| n233
  n604 -->|Depends on| n590
  n604 -->|Depends on| n587
  n604 -->|Depends on| n626
  n605 -->|Verifies| n609
  n605 -->|Verifies| n608
  n605 -->|Verifies| n611
  n605 -->|In| n29
  n605 -->|Depends on| n629
  n605 -->|Depends on| n635
  n605 -->|Depends on| n638
  n605 -->|Depends on| n595
  n605 -->|Depends on| n617
  n605 -->|Depends on| n131
  n605 -->|Depends on| n135
  n605 -->|Depends on| n314
  n605 -->|Depends on| n237
  n607 -->|Depends on| n606
  n608 -->|Serves| n361
  n608 -->|Depends on| n131
  n608 -->|Depends on| n133
  n608 -->|Depends on| n135
  n608 -->|Depends on| n136
  n608 -->|Depends on| n314
  n608 -->|Depends on| n617
  n609 -->|Serves| n361
  n609 -->|Depends on| n638
  n609 -->|Depends on| n595
  n609 -->|Depends on| n131
  n609 -->|Depends on| n617
  n610 -->|Chooses| n609
  n610 -->|Chooses| n608
  n610 -->|Chooses| n611
  n610 -->|In| n29
  n611 -->|Serves| n361
  n611 -->|Depends on| n629
  n611 -->|Depends on| n635
  n611 -->|Depends on| n617
  n611 -->|Depends on| n131
  n611 -->|Depends on| n135
  n612 -->|In| n13
  n612 -->|In| n25
  n613 -->|Signed by| n598
  n615 -->|Runs elsewhere| n592
  n615 -->|Its writer's settings| n614
  n616 -->|Serves| n361
  n616 -->|Part of| n639
  n616 -->|Depends on| n638
  n616 -->|Depends on| n595
  n616 -->|Depends on| n626
  n618 -->|Amends (not in force)| n617
  n619 -->|Run by| n616
  n619 -->|Signed by| n598
  n621 -->|Requires| n619
  n621 -->|Deployed by| n570
  n621 -->|Programs assembled for| n13
  n621 -->|Follows the policy| n627
  n622 -->|In| n13
  n622 -->|In| n25
  n623 -->|Ships| n615
  n623 -->|Ships| n636
  n624 -->|In| n29
  n625 -->|In| n13
  n625 -->|In| n25
  n626 -->|Written in| n233
  n627 -->|Its obligations| n584
  n627 -->|Its obligations| n572
  n627 -->|Its obligations| n581
  n628 -->|Verifies| n616
  n628 -->|Verifies| n570
  n628 -->|In| n29
  n628 -->|Depends on| n616
  n628 -->|Depends on| n570
  n628 -->|Depends on| n638
  n628 -->|Depends on| n595
  n628 -->|Depends on| n620
  n628 -->|Depends on| n626
  n628 -->|Depends on| n237
  n630 -->|Its obligations| n572
  n631 -->|Chooses| n611
  n631 -->|In| n13
  n631 -->|Serves| n361
  n633 -->|Amends (not in force)| n632
  n634 -->|Ships| n629
  n634 -->|Programs assembled for| n13
  n634 -->|Follows the policy| n630
  n636 -->|Runs elsewhere| n634
  n636 -->|Its writer's settings| n632
  n636 -->|Makes available, once shipped| n629
  n639 -->|Deployed in| n13
  n640 -->|Chooses| n607
  n640 -->|In| n13
  n640 -->|In| n25
  n641 -->|Serves| n361
  n641 -->|Depends on| n131
  n641 -->|Depends on| n642
  n641 -->|Depends on| n6
  n641 -->|Depends on| n18
  n641 -->|Depends on| n227
  n644 -->|Serves| n361
  n644 -->|Depends on| n135
  n645 -->|Serves| n361
  n645 -->|Depends on| n131
  n645 -->|Depends on| n650
  n645 -->|Depends on| n6
  n645 -->|Depends on| n18
  n645 -->|Depends on| n9
  n645 -->|Depends on| n167
  n646 -->|In| n13
  n646 -->|In| n29
  n646 -->|Serves| n361
  n647 -->|Serves| n361
  n647 -->|Depends on| n135
  n647 -->|Depends on| n180
  n647 -->|Depends on| n131
  n647 -->|Depends on| n194
  n647 -->|Depends on| n6
  n647 -->|Depends on| n18
  n648 -->|Refines| n361
  n649 -->|Accepts| n648
  n657 -->|Serves| n361
  n657 -->|Depends on| n132
  n657 -->|Depends on| n230
  n661 -->|Written in| n233
  n662 -->|Serves| n361
  n662 -->|Applied by| n665
  n662 -->|Applied by| n26
  n663 -->|Serves| n361
  n663 -->|Applied by| n665
  n663 -->|Applied by| n657
  n663 -->|Applied by| n26
  n664 -->|In| n13
  n664 -->|In| n29
  n664 -->|Serves| n361
  n665 -->|Serves| n361
  n665 -->|Serves| n368
  n665 -->|Depends on| n26
  n665 -->|Depends on| n658
  n665 -->|Depends on| n661
  n665 -->|Depends on| n659
  n665 -->|Depends on| n660
  n665 -->|Depends on| n653
  n665 -->|Depends on| n6
  n665 -->|Depends on| n10
  n665 -->|Depends on| n24
  n665 -->|Depends on| n131
  n665 -->|Depends on| n18
  n665 -->|Depends on| n9
  n666 -->|Defined by| n669
  n666 -->|Read in| n672
  n666 -->|Depends on| n669
  n667 -->|Defined by| n669
  n667 -->|Read in| n672
  n667 -->|Depends on| n669
  n668 -->|Defined by| n669
  n668 -->|Read in| n672
  n668 -->|Depends on| n669
  n668 -->|Depends on| n672
  n670 -->|Defined by| n669
  n670 -->|Read in| n672
  n670 -->|Depends on| n669
  n670 -->|Depends on| n668
  n671 -->|Defined by| n669
  n671 -->|Read in| n672
  n671 -->|Depends on| n669
  n671 -->|Depends on| n675
  n671 -->|Depends on| n668
  n672 -->|Defined by| n669
  n672 -->|Read by| n665
  n672 -->|Uses| n246
  n673 -->|Serves| n361
  n673 -->|Depends on| n676
  n673 -->|Depends on| n669
  n673 -->|Depends on| n674
  n673 -->|Depends on| n230
  n677 -->|Serves| n361
  n677 -->|Depends on| n669
  n677 -->|Depends on| n675
  n677 -->|Depends on| n131
  n677 -->|Depends on| n667
  n677 -->|Depends on| n668
  n677 -->|Depends on| n670
  n677 -->|Depends on| n666
  n677 -->|Depends on| n671
  n677 -->|Depends on| n18
  n677 -->|Depends on| n19
  n677 -->|Depends on| n230
  n679 -->|Serves| n361
  n679 -->|Depends on| n128
  n679 -->|Depends on| n678
  n679 -->|Depends on| n134
  n679 -->|Depends on| n136
  n679 -->|Depends on| n18
  n679 -->|Depends on| n19
  n679 -->|Depends on| n230
  n23 -.->|Depends on| n19
  n656 -.->|Depends on| n658
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n553,n596,n597,n618,n633 stroke-dasharray:4 3
  style n596 opacity:0.5
  style n597 opacity:0.5
  style n618 opacity:0.5
  style n633 opacity:0.5
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
