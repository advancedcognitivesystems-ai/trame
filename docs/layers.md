# Layers

*The graph in force on 10 December 2026, ordered by distance to the goals.*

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
    n43["Trame's page, assembled<br/><small>Architecture decision</small>"]:::held
    n44["The browser runs the page<br/><small>Technical choice</small>"]:::held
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
    n103["How the evidence a command writes is sealed<br/><small>Function</small>"]:::held
    n104["Rewriting an example<br/><small>Function</small>"]:::held
    n105["Examples<br/><small>Entry point</small>"]:::held
    n106["Help<br/><small>Entry point</small>"]:::held
    n107["Start a project<br/><small>Entry point</small>"]:::held
    n108["Measure what the scenarios run<br/><small>Entry point</small>"]:::held
    n109["What the scenarios run is measured on demand, and kept as evidence<br/><small>Architecture decision</small>"]:::held
    n110["Preparation<br/><small>Function</small>"]:::held
    n111["What a person may do to a project, through the API<br/><small>Function</small>"]:::held
    n112["The project's commands<br/><small>Function</small>"]:::held
    n113["The project's page<br/><small>Function</small>"]:::held
    n114["Publish<br/><small>Entry point</small>"]:::held
    n115["Record evidence<br/><small>Entry point</small>"]:::held
    n116["A module of references<br/><small>Function</small>"]:::held
    n117["Fill the registry<br/><small>Entry point</small>"]:::held
    n118["Release a version<br/><small>Entry point</small>"]:::held
    n119["Render a view<br/><small>Function</small>"]:::held
    n120["Run a component<br/><small>Entry point</small>"]:::held
    n121["Ship<br/><small>Entry point</small>"]:::held
    n122["What a project takes, written<br/><small>Function</small>"]:::held
    n123["Test the laws<br/><small>Entry point</small>"]:::held
    n124["Upgrade<br/><small>Entry point</small>"]:::held
    n125["Write the manifest<br/><small>Entry point</small>"]:::held
  end
  subgraph conventions["Trame · Conventions"]
    n126["How an amendment is named<br/><small>Decision</small>"]:::neutral
    n127["Default rank<br/><small>Decision</small>"]:::neutral
    n128["Documentation comment<br/><small>Decision</small>"]:::neutral
    n129["The frozen API<br/><small>Standard</small>"]:::neutral
    n130["The commands the engine keeps<br/><small>Decision</small>"]:::neutral
    n131["The language's names<br/><small>Decision</small>"]:::neutral
    n132["Project layout<br/><small>Decision</small>"]:::neutral
    n133["The prelude's public API<br/><small>Decision</small>"]:::neutral
    n134["How a project starts<br/><small>Decision</small>"]:::neutral
    n135["Names of steps<br/><small>Decision</small>"]:::neutral
    n136["Trame's commands<br/><small>Standard</small>"]:::neutral
    n137["Trame's environment<br/><small>Standard</small>"]:::neutral
    n138["Order of the view groups<br/><small>Decision</small>"]:::neutral
    n139["What a project takes<br/><small>Decision</small>"]:::neutral
  end
  subgraph delivery["Trame · Delivery"]
    n140["How a bundle is led<br/><small>Decision</small>"]:::neutral
    n141["Style of a delivered page<br/><small>Syntax element</small>"]:::held
    n142["The names a bundle is led by<br/><small>Function</small>"]:::held
  end
  subgraph doctor["Trame · Doctor"]
    n143["Asking<br/><small>Function</small>"]:::held
    n144["The clock gives the day<br/><small>Implementation</small>"]:::held
    n145["What the doctor writes, runs and waits for<br/><small>Decision</small>"]:::neutral
    n146["What the engine needs of the machine<br/><small>Port</small>"]:::neutral
    n147["What the engine asks the machine<br/><small>Technical choice</small>"]:::held
    n148["A file written is read back<br/><small>Implementation</small>"]:::held
    n149["The installer installs what a manifest names and writes its lockfile<br/><small>Implementation</small>"]:::held
    n150["A program runs with the engine's loader, and prints what it says<br/><small>Implementation</small>"]:::held
    n151["The registry answers about the packages<br/><small>Implementation</small>"]:::held
    n152["A run is kept, and given back until a file it read changes<br/><small>Implementation</small>"]:::held
    n153["A server listens on a port the system gives<br/><small>Implementation</small>"]:::held
    n154["The time passes<br/><small>Implementation</small>"]:::held
    n155["A directory copied is the same as the original<br/><small>Implementation</small>"]:::held
  end
  subgraph documents["Trame · Documents"]
    n156["Documents written in the library's language<br/><small>Technical choice</small>"]:::held
    n157["Settings of the documents<br/><small>Decision</small>"]:::neutral
    n158["The punctuation is the language's<br/><small>Architecture decision</small>"]:::held
    n159["Visible text<br/><small>Function</small>"]:::held
  end
  subgraph engine["Trame · Engine"]
    n160["Assembly<br/><small>Function</small>"]:::held
    n161["Compilation API<br/><small>Function</small>"]:::held
    n162["Compiler<br/><small>Function</small>"]:::held
    n163["Cycles<br/><small>Function</small>"]:::held
    n164["Date bundle<br/><small>Function</small>"]:::held
    n165["Files an editor leaves<br/><small>Decision</small>"]:::neutral
    n166["The fingerprint of an engine<br/><small>Function</small>"]:::held
    n167["Length of a fingerprint<br/><small>Decision</small>"]:::neutral
    n168["Fingerprints<br/><small>Function</small>"]:::held
    n169["A measure in a fresh process<br/><small>Function</small>"]:::held
    n170["Pseudo-random generator<br/><small>Function</small>"]:::held
    n171["Graph<br/><small>Function</small>"]:::held
    n172["Judged harder<br/><small>Function</small>"]:::held
    n173["What tells a project's runs apart<br/><small>Decision</small>"]:::neutral
    n174["Laws<br/><small>Function</small>"]:::held
    n175["The laws are requirements<br/><small>Architecture decision</small>"]:::held
    n176["Lock<br/><small>Function</small>"]:::held
    n177["Machine outputs<br/><small>Function</small>"]:::held
    n178["The days of history a page offers<br/><small>Decision</small>"]:::neutral
    n179["Payload<br/><small>Function</small>"]:::held
    n180["Positions<br/><small>Function</small>"]:::held
    n181["Project<br/><small>Function</small>"]:::held
    n182["The runs of a project<br/><small>Function</small>"]:::held
    n183["References<br/><small>Function</small>"]:::held
    n184["The engine started again<br/><small>Function</small>"]:::held
    n185["A shipment's pipeline<br/><small>Function</small>"]:::held
    n186["Static reading<br/><small>Function</small>"]:::held
    n187["The language receives the graph's values<br/><small>Architecture decision</small>"]:::held
    n188["Options of the static reading<br/><small>Decision</small>"]:::neutral
    n189["Views<br/><small>Function</small>"]:::held
    n190["Watching a project<br/><small>Function</small>"]:::held
    n191["Wiring<br/><small>Function</small>"]:::held
  end
  subgraph generations["Trame · Generations"]
    n192["Accept a candidate<br/><small>Requirement</small>"]:::held
    n193["What a candidate needs to be accepted<br/><small>Acceptance criteria</small>"]:::held
    n194["What an advance assembles<br/><small>Decision</small>"]:::neutral
    n195["The engine a project runs<br/><small>Decision</small>"]:::neutral
    n196["Generations that share the language<br/><small>Decision</small>"]:::neutral
    n197["Records of the releases<br/><small>Function</small>"]:::held
    n198["Releases of the engine<br/><small>Decision</small>"]:::neutral
  end
  subgraph languages["Trame · Languages"]
    n199["Drivers<br/><small>Function</small>"]:::held
    n200["What a writer writes is read back before it is written<br/><small>Architecture decision</small>"]:::held
  end
  subgraph laws["Trame · Laws"]
    n201["Answers without crashing<br/><small>Requirement</small>"]:::held
    n202["Criteria of the answers without crashing<br/><small>Acceptance criteria</small>"]:::held
    n203["A blocking hole has an owner<br/><small>Requirement</small>"]:::held
    n204["Criteria of the owner of a blocking hole<br/><small>Acceptance criteria</small>"]:::held
    n205["The resolution returns only what it is given<br/><small>Requirement</small>"]:::held
    n206["Criteria of the closed resolution<br/><small>Acceptance criteria</small>"]:::held
    n207["Complete declaration<br/><small>Requirement</small>"]:::held
    n208["Criteria of the complete declaration<br/><small>Acceptance criteria</small>"]:::held
    n209["Complete declaration of a view<br/><small>Requirement</small>"]:::held
    n210["Criteria of the declaration of a view<br/><small>Acceptance criteria</small>"]:::held
    n211["A hole says what is wrong by its code<br/><small>Requirement</small>"]:::held
    n212["Criteria of the code of a hole<br/><small>Acceptance criteria</small>"]:::held
    n213["Produces only the intermediate format<br/><small>Requirement</small>"]:::held
    n214["Criteria of the intermediate format<br/><small>Acceptance criteria</small>"]:::held
    n215["The resolution does not depend on the order<br/><small>Requirement</small>"]:::held
    n216["Criteria of the resolution in any order<br/><small>Acceptance criteria</small>"]:::held
    n217["Same input, same answer<br/><small>Requirement</small>"]:::held
    n218["Criteria of the same answer<br/><small>Acceptance criteria</small>"]:::held
    n219["Kinds and views that can be trusted<br/><small>Goal</small>"]:::neutral
    n220["Without evidence, the status is unknown<br/><small>Requirement</small>"]:::held
    n221["Criteria of the status without evidence<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph libraries["Trame · Libraries"]
    n222["What belongs to a library<br/><small>Requirement</small>"]:::held
    n223["Criteria of what belongs to a library<br/><small>Acceptance criteria</small>"]:::held
    n224["Names of a library's releases<br/><small>Decision</small>"]:::neutral
    n225["A release is settled<br/><small>Requirement</small>"]:::held
    n226["Criteria of a settled release<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph messages["Trame · Messages"]
    n227["Messages of an advance<br/><small>Message catalog</small>"]:::neutral
    n228["Messages of the commands<br/><small>Message catalog</small>"]:::neutral
    n229["Messages of the compiler<br/><small>Message catalog</small>"]:::neutral
    n230["A catalog counts in its language<br/><small>Architecture decision</small>"]:::held
    n231["Messages of the drivers<br/><small>Message catalog</small>"]:::neutral
    n232["Words of Trame's views<br/><small>Message catalog</small>"]:::neutral
    n233["Words of the kinds<br/><small>Message catalog</small>"]:::neutral
    n234["Language<br/><small>Decision</small>"]:::neutral
    n235["Messages of the laws<br/><small>Message catalog</small>"]:::neutral
    n236["Messages of the outputs<br/><small>Message catalog</small>"]:::neutral
    n237["Messages of the platform<br/><small>Message catalog</small>"]:::neutral
    n238["Messages of the scenarios<br/><small>Message catalog</small>"]:::neutral
    n239["Messages of the views<br/><small>Message catalog</small>"]:::neutral
    n240["Words of the views<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Trame · Packages"]
    n241["Grammar of Bash<br/><small>Package</small>"]:::held
    n242["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n243["Grammar of CSS<br/><small>Package</small>"]:::held
    n244["The renderers of documents<br/><small>Package</small>"]:::neutral
    n245["esbuild<br/><small>Package</small>"]:::held
    n246["The commands every project runs<br/><small>Package</small>"]:::neutral
    n247["Grammar of HCL<br/><small>Package</small>"]:::held
    n248["Grammar of HTML<br/><small>Package</small>"]:::held
    n249["The judgment<br/><small>Package</small>"]:::neutral
    n250["The questions of the machine<br/><small>Package</small>"]:::neutral
    n251["Types of Node.js<br/><small>Package</small>"]:::held
    n252["npm's lockfile<br/><small>Standard</small>"]:::neutral
    n253["Audit of the packages<br/><small>Decision</small>"]:::neutral
    n254["The people of the repository<br/><small>Package</small>"]:::neutral
    n255["The signatures<br/><small>Package</small>"]:::neutral
    n256["The standard library<br/><small>Package</small>"]:::neutral
    n257["tsx<br/><small>Package</small>"]:::held
    n258["Grammar of TypeScript<br/><small>Package</small>"]:::held
    n259["TypeScript<br/><small>Package</small>"]:::held
    n260["Order of versions<br/><small>Function</small>"]:::held
    n261["web-tree-sitter<br/><small>Package</small>"]:::held
    n262["Grammar of YAML<br/><small>Package</small>"]:::held
  end
  subgraph page["Trame · The page"]
    n263["Bundle of the page<br/><small>Decision</small>"]:::neutral
    n264["How the engine makes a page<br/><small>Technical choice</small>"]:::held
    n265["The page's program<br/><small>Decision</small>"]:::neutral
    n266["The page is the library's<br/><small>Architecture decision</small>"]:::held
  end
  subgraph platform["Trame · Platform"]
    n267["Amendments go in the sources<br/><small>Technical choice</small>"]:::held
    n268["The TypeScript compiler reads the declarations<br/><small>Technical choice</small>"]:::held
    n269["System files, for reading<br/><small>Implementation</small>"]:::held
    n270["Trees on disk<br/><small>Implementation</small>"]:::held
    n271["System files, for writing<br/><small>Implementation</small>"]:::held
    n272["Each origin its source<br/><small>Technical choice</small>"]:::held
    n273["Where the engine's own files are<br/><small>Decision</small>"]:::neutral
    n274["The engine's own files sit beside its code<br/><small>Technical choice</small>"]:::held
    n275["esbuild<br/><small>Implementation</small>"]:::unknown
    n276["esbuild bundles the page's program<br/><small>Technical choice</small>"]:::unknown
    n277["Example process<br/><small>Function</small>"]:::held
    n278["Example project<br/><small>Decision</small>"]:::neutral
    n279["Scenarios write in memory, over the disk<br/><small>Technical choice</small>"]:::held
    n280["Scenarios run in memory<br/><small>Technical choice</small>"]:::held
    n281["Amendments in place<br/><small>Implementation</small>"]:::held
    n282["Lines shown on an exit in test<br/><small>Decision</small>"]:::neutral
    n283["Packages by their local path<br/><small>Implementation</small>"]:::held
    n284["Packages from the local registry<br/><small>Implementation</small>"]:::held
    n285["Where the local registry is<br/><small>Decision</small>"]:::neutral
    n286["What the scenarios run is measured by V8<br/><small>Technical choice</small>"]:::held
    n287["What the scenarios run is measured by V8<br/><small>Architecture decision</small>"]:::held
    n288["Files in memory, over the disk<br/><small>Implementation</small>"]:::held
    n289["Temporary directories in memory<br/><small>Decision</small>"]:::neutral
    n290["Terminal in memory<br/><small>Function</small>"]:::held
    n291["Command line<br/><small>Implementation</small>"]:::held
    n292["SHA-256 hashes<br/><small>Implementation</small>"]:::held
    n293["On a machine, Node.js reads, writes and runs<br/><small>Technical choice</small>"]:::held
    n294["Node paths<br/><small>Implementation</small>"]:::held
    n295["NodePlatform<br/><small>Technical choice</small>"]:::held
    n296["Node process<br/><small>Implementation</small>"]:::held
    n297["Node programs<br/><small>Implementation</small>"]:::held
    n298["Node terminal<br/><small>Implementation</small>"]:::held
    n299["No installer in test<br/><small>Implementation</small>"]:::held
    n300["No registry in test<br/><small>Function</small>"]:::held
    n301["npm installs<br/><small>Implementation</small>"]:::held
    n302["npm's reports<br/><small>Implementation</small>"]:::held
    n303["The sources of the origins are chosen<br/><small>Architecture decision</small>"]:::held
    n304["The sources of each origin<br/><small>Port</small>"]:::neutral
    n305["Packages by their origin<br/><small>Implementation</small>"]:::held
    n306["Each package comes from where its reference says<br/><small>Technical choice</small>"]:::held
    n307["TypeScript compiler<br/><small>Implementation</small>"]:::held
    n308["Results kept in the process<br/><small>Implementation</small>"]:::held
    n309["A run is kept while what it reads is as it was<br/><small>Technical choice</small>"]:::held
    n310["Runs kept in the process<br/><small>Implementation</small>"]:::held
    n311["In the scenarios, runs are kept in the process<br/><small>Technical choice</small>"]:::held
    n312["On a machine, runs are kept on disk<br/><small>Technical choice</small>"]:::held
    n313["Runs kept on disk<br/><small>Implementation</small>"]:::held
    n314["Stopped clock<br/><small>Function</small>"]:::held
    n315["System clock<br/><small>Implementation</small>"]:::held
    n316["Day of the scenarios<br/><small>Decision</small>"]:::neutral
    n317["Time of the scenarios<br/><small>Decision</small>"]:::neutral
    n318["Trame's prelude<br/><small>Implementation</small>"]:::held
    n319["tree-sitter reads the bodies<br/><small>Technical choice</small>"]:::held
    n320["tsx loader<br/><small>Implementation</small>"]:::held
    n321["tsx runs TypeScript<br/><small>Technical choice</small>"]:::held
    n322["Runner of TypeScript<br/><small>Decision</small>"]:::neutral
    n323["V8's coverage<br/><small>Implementation</small>"]:::held
    n324["tree-sitter in WebAssembly<br/><small>Implementation</small>"]:::held
  end
  subgraph principles["Trame · Principles"]
    n325["Who acts is declared<br/><small>Architecture decision</small>"]:::held
    n326["An amendment sits beside the value it changes<br/><small>Architecture decision</small>"]:::held
    n327["A change to a node is a claim<br/><small>Architecture decision</small>"]:::held
    n328["Trame runs the commands libraries offer<br/><small>Architecture decision</small>"]:::unknown
    n329["The data a product carries is a dataset<br/><small>Architecture decision</small>"]:::held
    n330["A product is delivered by a node of the graph<br/><small>Architecture decision</small>"]:::held
    n331["The engine: a graph like any product's<br/><small>Architecture decision</small>"]:::held
    n332["The engine is a provider, for Trame too<br/><small>Architecture decision</small>"]:::unknown
    n333["Every choice is a strategy of its domain<br/><small>Architecture decision</small>"]:::held
    n334["A literal in a body is an error<br/><small>Architecture decision</small>"]:::held
    n335["Evidence is sealed as its project chooses<br/><small>Architecture decision</small>"]:::unknown
    n336["Generations: frozen engines<br/><small>Architecture decision</small>"]:::held
    n337["The graph is written in TypeScript<br/><small>Architecture decision</small>"]:::held
    n338["The graph: the description of a product<br/><small>Architecture decision</small>"]:::held
    n339["The source carries the history<br/><small>Architecture decision</small>"]:::held
    n340["A key is made of its parts<br/><small>Architecture decision</small>"]:::held
    n341["A library is a Trame project, imported by path<br/><small>Architecture decision</small>"]:::held
    n342["A library is imported by its name<br/><small>Architecture decision</small>"]:::held
    n343["Every question of the machine is an add-on<br/><small>Architecture decision</small>"]:::unknown
    n344["Code holds no hidden decision<br/><small>Architecture decision</small>"]:::held
    n345["The prelude and the compiler know no kind of node<br/><small>Architecture decision</small>"]:::held
    n346["A literal in a kind or a view is an error<br/><small>Architecture decision</small>"]:::held
    n347["One output for each reader<br/><small>Architecture decision</small>"]:::held
    n348["The traversal API is the only way to read the graph<br/><small>Architecture decision</small>"]:::held
    n349["A package is used by its name<br/><small>Architecture decision</small>"]:::held
    n350["What a command does is played in memory first<br/><small>Architecture decision</small>"]:::held
    n351["The prelude: the runtime of the language<br/><small>Architecture decision</small>"]:::held
    n352["A run is kept while what it reads is as it was<br/><small>Architecture decision</small>"]:::held
    n353["Trame's SDLC runs with std's tooling<br/><small>Architecture decision</small>"]:::unknown
    n354["A version ships through the graph<br/><small>Architecture decision</small>"]:::unknown
    n355["A technology is chosen in one node<br/><small>Architecture decision</small>"]:::unknown
    n356["Trame builds Trame<br/><small>Architecture decision</small>"]:::held
    n357["An undecided value blocks; it does not crash<br/><small>Architecture decision</small>"]:::held
    n358["Without evidence, a status is unknown<br/><small>Architecture decision</small>"]:::held
    n359["Kinds and views: the vocabulary, as reviewed files<br/><small>Architecture decision</small>"]:::held
    n360["The words are in catalogs<br/><small>Architecture decision</small>"]:::held
  end
  subgraph product["Trame · Product"]
    n361["Candidate dates<br/><small>Decision</small>"]:::neutral
    n362["Claim sets<br/><small>Decision</small>"]:::neutral
    n363["A specification that runs<br/><small>Goal</small>"]:::neutral
    n364["A technology is changed in one node<br/><small>Goal</small>"]:::neutral
    n365["Nodes drawn per kind<br/><small>Decision</small>"]:::neutral
    n366["Owners drawn at random<br/><small>Decision</small>"]:::neutral
    n367["Values drawn by the laws<br/><small>Decision</small>"]:::neutral
    n368["Sort problems by severity<br/><small>Requirement</small>"]:::held
    n369["Criteria of the sort by severity<br/><small>Acceptance criteria</small>"]:::held
    n370["A single source of truth<br/><small>Goal</small>"]:::neutral
    n371["Every choice is a strategy of its domain<br/><small>Goal</small>"]:::neutral
    n372["Values drawn by the laws of a structure<br/><small>Decision</small>"]:::neutral
    n373["What is generic is written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Trame · Releases"]
    n374["Generation 1<br/><small>Release</small>"]:::neutral
    n375["Generation 10<br/><small>Release</small>"]:::neutral
    n376["Generation 100<br/><small>Release</small>"]:::neutral
    n377["Generation 101<br/><small>Release</small>"]:::neutral
    n378["Generation 102<br/><small>Release</small>"]:::neutral
    n379["Generation 103<br/><small>Release</small>"]:::neutral
    n380["Generation 104<br/><small>Release</small>"]:::neutral
    n381["Generation 105<br/><small>Release</small>"]:::neutral
    n382["Generation 106<br/><small>Release</small>"]:::neutral
    n383["Generation 107<br/><small>Release</small>"]:::neutral
    n384["Generation 108<br/><small>Release</small>"]:::neutral
    n385["Generation 109<br/><small>Release</small>"]:::neutral
    n386["Generation 11<br/><small>Release</small>"]:::neutral
    n387["Generation 110<br/><small>Release</small>"]:::neutral
    n388["Generation 111<br/><small>Release</small>"]:::neutral
    n389["Generation 112<br/><small>Release</small>"]:::neutral
    n390["Generation 113<br/><small>Release</small>"]:::neutral
    n391["Generation 114<br/><small>Release</small>"]:::neutral
    n392["Generation 115<br/><small>Release</small>"]:::neutral
    n393["Generation 116<br/><small>Release</small>"]:::neutral
    n394["Generation 117<br/><small>Release</small>"]:::neutral
    n395["Generation 118<br/><small>Release</small>"]:::neutral
    n396["Generation 119<br/><small>Release</small>"]:::neutral
    n397["Generation 12<br/><small>Release</small>"]:::neutral
    n398["Generation 120<br/><small>Release</small>"]:::neutral
    n399["Generation 121<br/><small>Release</small>"]:::neutral
    n400["Generation 122<br/><small>Release</small>"]:::neutral
    n401["Generation 123<br/><small>Release</small>"]:::neutral
    n402["Generation 124<br/><small>Release</small>"]:::neutral
    n403["Generation 125<br/><small>Release</small>"]:::neutral
    n404["Generation 126<br/><small>Release</small>"]:::neutral
    n405["Generation 127<br/><small>Release</small>"]:::neutral
    n406["Generation 128<br/><small>Release</small>"]:::neutral
    n407["Generation 129<br/><small>Release</small>"]:::neutral
    n408["Generation 13<br/><small>Release</small>"]:::neutral
    n409["Generation 130<br/><small>Release</small>"]:::neutral
    n410["Generation 131<br/><small>Release</small>"]:::neutral
    n411["Generation 132<br/><small>Release</small>"]:::neutral
    n412["Generation 133<br/><small>Release</small>"]:::neutral
    n413["Generation 134<br/><small>Release</small>"]:::neutral
    n414["Generation 135<br/><small>Release</small>"]:::neutral
    n415["Generation 136<br/><small>Release</small>"]:::neutral
    n416["Generation 137<br/><small>Release</small>"]:::neutral
    n417["Generation 138<br/><small>Release</small>"]:::neutral
    n418["Generation 139<br/><small>Release</small>"]:::neutral
    n419["Generation 14<br/><small>Release</small>"]:::neutral
    n420["Generation 140<br/><small>Release</small>"]:::neutral
    n421["Generation 141<br/><small>Release</small>"]:::neutral
    n422["Generation 142<br/><small>Release</small>"]:::neutral
    n423["Generation 143<br/><small>Release</small>"]:::neutral
    n424["Generation 144<br/><small>Release</small>"]:::neutral
    n425["Generation 145<br/><small>Release</small>"]:::neutral
    n426["Generation 146<br/><small>Release</small>"]:::neutral
    n427["Generation 147<br/><small>Release</small>"]:::neutral
    n428["Generation 148<br/><small>Release</small>"]:::neutral
    n429["Generation 149<br/><small>Release</small>"]:::neutral
    n430["Generation 15<br/><small>Release</small>"]:::neutral
    n431["Generation 150<br/><small>Release</small>"]:::neutral
    n432["Generation 151<br/><small>Release</small>"]:::neutral
    n433["Generation 152<br/><small>Release</small>"]:::neutral
    n434["Generation 153<br/><small>Release</small>"]:::neutral
    n435["Generation 154<br/><small>Release</small>"]:::neutral
    n436["Generation 155<br/><small>Release</small>"]:::neutral
    n437["Generation 156<br/><small>Release</small>"]:::neutral
    n438["Generation 157<br/><small>Release</small>"]:::neutral
    n439["Generation 158<br/><small>Release</small>"]:::neutral
    n440["Generation 159<br/><small>Release</small>"]:::neutral
    n441["Generation 16<br/><small>Release</small>"]:::neutral
    n442["Generation 160<br/><small>Release</small>"]:::neutral
    n443["Generation 161<br/><small>Release</small>"]:::neutral
    n444["Generation 17<br/><small>Release</small>"]:::neutral
    n445["Generation 18<br/><small>Release</small>"]:::neutral
    n446["Generation 19<br/><small>Release</small>"]:::neutral
    n447["Generation 2<br/><small>Release</small>"]:::neutral
    n448["Generation 20<br/><small>Release</small>"]:::neutral
    n449["Generation 21<br/><small>Release</small>"]:::neutral
    n450["Generation 22<br/><small>Release</small>"]:::neutral
    n451["Generation 23<br/><small>Release</small>"]:::neutral
    n452["Generation 24<br/><small>Release</small>"]:::neutral
    n453["Generation 25<br/><small>Release</small>"]:::neutral
    n454["Generation 26<br/><small>Release</small>"]:::neutral
    n455["Generation 27<br/><small>Release</small>"]:::neutral
    n456["Generation 28<br/><small>Release</small>"]:::neutral
    n457["Generation 29<br/><small>Release</small>"]:::neutral
    n458["Generation 3<br/><small>Release</small>"]:::neutral
    n459["Generation 30<br/><small>Release</small>"]:::neutral
    n460["Generation 31<br/><small>Release</small>"]:::neutral
    n461["Generation 32<br/><small>Release</small>"]:::neutral
    n462["Generation 33<br/><small>Release</small>"]:::neutral
    n463["Generation 34<br/><small>Release</small>"]:::neutral
    n464["Generation 35<br/><small>Release</small>"]:::neutral
    n465["Generation 36<br/><small>Release</small>"]:::neutral
    n466["Generation 37<br/><small>Release</small>"]:::neutral
    n467["Generation 38<br/><small>Release</small>"]:::neutral
    n468["Generation 39<br/><small>Release</small>"]:::neutral
    n469["Generation 4<br/><small>Release</small>"]:::neutral
    n470["Generation 40<br/><small>Release</small>"]:::neutral
    n471["Generation 41<br/><small>Release</small>"]:::neutral
    n472["Generation 42<br/><small>Release</small>"]:::neutral
    n473["Generation 43<br/><small>Release</small>"]:::neutral
    n474["Generation 44<br/><small>Release</small>"]:::neutral
    n475["Generation 45<br/><small>Release</small>"]:::neutral
    n476["Generation 46<br/><small>Release</small>"]:::neutral
    n477["Generation 47<br/><small>Release</small>"]:::neutral
    n478["Generation 48<br/><small>Release</small>"]:::neutral
    n479["Generation 49<br/><small>Release</small>"]:::neutral
    n480["Generation 5<br/><small>Release</small>"]:::neutral
    n481["Generation 50<br/><small>Release</small>"]:::neutral
    n482["Generation 51<br/><small>Release</small>"]:::neutral
    n483["Generation 52<br/><small>Release</small>"]:::neutral
    n484["Generation 53<br/><small>Release</small>"]:::neutral
    n485["Generation 54<br/><small>Release</small>"]:::neutral
    n486["Generation 55<br/><small>Release</small>"]:::neutral
    n487["Generation 56<br/><small>Release</small>"]:::neutral
    n488["Generation 57<br/><small>Release</small>"]:::neutral
    n489["Generation 58<br/><small>Release</small>"]:::neutral
    n490["Generation 59<br/><small>Release</small>"]:::neutral
    n491["Generation 6<br/><small>Release</small>"]:::neutral
    n492["Generation 60<br/><small>Release</small>"]:::neutral
    n493["Generation 61<br/><small>Release</small>"]:::neutral
    n494["Generation 62<br/><small>Release</small>"]:::neutral
    n495["Generation 63<br/><small>Release</small>"]:::neutral
    n496["Generation 64<br/><small>Release</small>"]:::neutral
    n497["Generation 65<br/><small>Release</small>"]:::neutral
    n498["Generation 66<br/><small>Release</small>"]:::neutral
    n499["Generation 67<br/><small>Release</small>"]:::neutral
    n500["Generation 68<br/><small>Release</small>"]:::neutral
    n501["Generation 69<br/><small>Release</small>"]:::neutral
    n502["Generation 7<br/><small>Release</small>"]:::neutral
    n503["Generation 70<br/><small>Release</small>"]:::neutral
    n504["Generation 71<br/><small>Release</small>"]:::neutral
    n505["Generation 72<br/><small>Release</small>"]:::neutral
    n506["Generation 73<br/><small>Release</small>"]:::neutral
    n507["Generation 74<br/><small>Release</small>"]:::neutral
    n508["Generation 75<br/><small>Release</small>"]:::neutral
    n509["Generation 76<br/><small>Release</small>"]:::neutral
    n510["Generation 77<br/><small>Release</small>"]:::neutral
    n511["Generation 78<br/><small>Release</small>"]:::neutral
    n512["Generation 79<br/><small>Release</small>"]:::neutral
    n513["Generation 8<br/><small>Release</small>"]:::neutral
    n514["Generation 80<br/><small>Release</small>"]:::neutral
    n515["Generation 81<br/><small>Release</small>"]:::neutral
    n516["Generation 82<br/><small>Release</small>"]:::neutral
    n517["Generation 83<br/><small>Release</small>"]:::neutral
    n518["Generation 84<br/><small>Release</small>"]:::neutral
    n519["Generation 85<br/><small>Release</small>"]:::neutral
    n520["Generation 86<br/><small>Release</small>"]:::neutral
    n521["Generation 87<br/><small>Release</small>"]:::neutral
    n522["Generation 88<br/><small>Release</small>"]:::neutral
    n523["Generation 89<br/><small>Release</small>"]:::neutral
    n524["Generation 9<br/><small>Release</small>"]:::neutral
    n525["Generation 90<br/><small>Release</small>"]:::neutral
    n526["Generation 91<br/><small>Release</small>"]:::neutral
    n527["Generation 92<br/><small>Release</small>"]:::neutral
    n528["Generation 93<br/><small>Release</small>"]:::neutral
    n529["Generation 94<br/><small>Release</small>"]:::neutral
    n530["Generation 95<br/><small>Release</small>"]:::neutral
    n531["Generation 96<br/><small>Release</small>"]:::neutral
    n532["Generation 97<br/><small>Release</small>"]:::neutral
    n533["Generation 98<br/><small>Release</small>"]:::neutral
    n534["Generation 99<br/><small>Release</small>"]:::neutral
  end
  subgraph rendering["Trame · Rendering"]
    n535["The formats of a command's documents<br/><small>Technical choice</small>"]:::held
    n536["Documents in Markdown<br/><small>Technical choice</small>"]:::held
    n537["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n538["Kinds and views say what; renderers say how<br/><small>Architecture decision</small>"]:::held
    n539["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n540["The page in HTML<br/><small>Technical choice</small>"]:::held
    n541["Trame's documents, rendered by the library of documents<br/><small>Architecture decision</small>"]:::held
    n542["Figures in the terminal, as text<br/><small>Technical choice</small>"]:::held
    n543["The terminal in plain text<br/><small>Technical choice</small>"]:::held
  end
  subgraph scenarios["Trame · Scenarios"]
    n544["Add-ons, in the order chosen<br/><small>Scenario</small>"]:::held
    n545["What an audience asks is written before the body<br/><small>Scenario</small>"]:::held
    n546["An entry point for callers to identify, in the example<br/><small>Decision</small>"]:::neutral
    n547["A body amended runs amended<br/><small>Scenario</small>"]:::held
    n548["A day an amendment of a body is in force<br/><small>Decision</small>"]:::neutral
    n549["Each branch classed by what decides it<br/><small>Scenario</small>"]:::held
    n550["Branches to class<br/><small>Decision</small>"]:::neutral
    n551["The described engine compiles the example<br/><small>Scenario</small>"]:::held
    n552["V8 counts each way<br/><small>Scenario</small>"]:::held
    n553["The documents write in the decided language<br/><small>Scenario</small>"]:::held
    n554["How the documents write what they show, checked<br/><small>Decision</small>"]:::neutral
    n555["EngineReckons<br/><small>Scenario</small>"]:::held
    n556["Shape of the example<br/><small>Decision</small>"]:::neutral
    n557["C7: the example plays signing in and being admitted (SignedInDrivers), the rules that guard a reservation<br/><small>Amendment</small>"]:::neutral
    n558["Expected differences on the example<br/><small>Decision</small>"]:::neutral
    n559["The names the sample add-ons give, and the order a choice gives them in: the second first.<br/><small>Decision</small>"]:::neutral
    n560["The first sample add-on<br/><small>Function</small>"]:::held
    n561["The graph as before<br/><small>Scenario</small>"]:::held
    n562["An entry point guarded by rules, in the example<br/><small>Decision</small>"]:::neutral
    n563["C7, the end: the example's support cancels only up to the agent's limit, a third rule that guards (AboveTheirLimit)<br/><small>Amendment</small>"]:::neutral
    n564["The rules that guard an entry point are built with it<br/><small>Scenario</small>"]:::held
    n565["What the scenario of the judgment answers<br/><small>Decision</small>"]:::neutral
    n566["A project judges harder, never softer<br/><small>Scenario</small>"]:::held
    n567["The laws of the kinds hold<br/><small>Scenario</small>"]:::held
    n568["What the engine's reckoning is checked with<br/><small>Decision</small>"]:::neutral
    n569["A sample extension point<br/><small>Port</small>"]:::neutral
    n570["The sample add-ons, second first<br/><small>Technical choice</small>"]:::held
    n571["The second sample add-on<br/><small>Function</small>"]:::held
  end
  subgraph sdlc["Trame · SDLC"]
    n572["Advance<br/><small>Entry point</small>"]:::held
    n573["A generation advanced in one command<br/><small>Scenario</small>"]:::held
    n574["Who advances, and what changes<br/><small>Decision</small>"]:::neutral
    n575["Set the repository's settings<br/><small>Entry point</small>"]:::held
    n576["The decisions of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n577["The rules of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n578["GitHub merges once it holds, asked in a session<br/><small>Technical choice</small>"]:::unknown
    n579["GitHub merges once it holds, asked by its command line<br/><small>Technical choice</small>"]:::unknown
    n580["The candidate is checked by programs<br/><small>Obligation</small>"]:::neutral
    n581["The candidate plays the laws<br/><small>Check</small>"]:::held
    n582["The candidate runs on the machine<br/><small>Check</small>"]:::held
    n583["The commands Trame takes from std<br/><small>Technical choice</small>"]:::held
    n584["The commands Trame takes from libs/commands<br/><small>Technical choice</small>"]:::unknown
    n585["What the scenarios run is measured<br/><small>Check</small>"]:::unknown
    n586["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n587["The candidate engine<br/><small>Artefact</small>"]:::held
    n588["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n589["The engine is verified<br/><small>Obligation</small>"]:::neutral
    n590["How a generation is made<br/><small>Policy</small>"]:::neutral
    n591["The graph page<br/><small>Artefact</small>"]:::held
    n592["How the graph page is opened<br/><small>Decision</small>"]:::neutral
    n593["The graph page opens<br/><small>Check</small>"]:::held
    n594["What the scenario of the graph page shows<br/><small>Decision</small>"]:::neutral
    n595["What the graph page is asked<br/><small>Function</small>"]:::held
    n596["How a generation advances<br/><small>Decision</small>"]:::neutral
    n597["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n598["The keys our people declare are those GitHub publishes<br/><small>Check</small>"]:::unknown
    n599["The language serves what it says<br/><small>Obligation</small>"]:::neutral
    n600["The machine has what Trame needs<br/><small>Check</small>"]:::unknown
    n601["How the repository merges into main<br/><small>Decision</small>"]:::neutral
    n602["D2, decided on 4 and 5 December: the repository's site is published on GitHub Pages by its workflow (SiteWorkflow)<br/><small>Amendment</small>"]:::neutral
    n603["C7: libs/access is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n604["C4: libs/signatures is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n605["Trame's maintainers<br/><small>Role</small>"]:::neutral
    n606["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n607["How a change merges<br/><small>Policy</small>"]:::neutral
    n608["The next generation<br/><small>Shipment</small>"]:::unknown
    n609["One site, made from the graphs<br/><small>Architecture decision</small>"]:::unknown
    n610["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
    n611["Open the graph page<br/><small>Entry point</small>"]:::held
    n612["Trame's settings, as std's commands read them<br/><small>Scenario</small>"]:::held
    n613["Trame's history is read on GitHub<br/><small>Scenario</small>"]:::held
    n614["Trame's history, on GitHub<br/><small>Technical choice</small>"]:::held
    n615["The machines Trame runs on<br/><small>Decision</small>"]:::neutral
    n616["What the machine runs, for Trame<br/><small>Function</small>"]:::unknown
    n617["Trame's page carries its day, and links to its history<br/><small>Architecture decision</small>"]:::held
    n618["Where Trame is, on the machine<br/><small>Technical choice</small>"]:::held
    n619["Where Trame is on GitHub<br/><small>Function</small>"]:::held
    n620["How a version is carried across Trame's repository<br/><small>Function</small>"]:::held
    n621["How Trame's pull requests are opened<br/><small>Function</small>"]:::held
    n622["Trame's settings in the scenarios<br/><small>Technical choice</small>"]:::held
    n623["How Trame's site is made<br/><small>Function</small>"]:::held
    n624["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n625["trame plan runs in the engine<br/><small>Check</small>"]:::unknown
    n626["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n627["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n628["Read the repository's settings<br/><small>Entry point</small>"]:::held
    n629["The repository's projects<br/><small>Decision</small>"]:::neutral
    n630["C7: libs/access is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n631["C4: libs/signatures is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n632["The repository is read from GitHub<br/><small>Check</small>"]:::unknown
    n633["The repository left by hand, in the scenario<br/><small>Decision</small>"]:::neutral
    n634["The repository as decided<br/><small>Shipment</small>"]:::unknown
    n635["The repository's work on a machine<br/><small>Technical choice</small>"]:::unknown
    n636["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n637["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n638["The SDLC on the machine<br/><small>Technical choice</small>"]:::unknown
    n639["What the programs of Trame's SDLC say<br/><small>Message catalog</small>"]:::neutral
    n640["How the repository is set<br/><small>Policy</small>"]:::neutral
    n641["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
    n642["The repository's site<br/><small>Artefact</small>"]:::unknown
    n643["The way of the site<br/><small>Policy</small>"]:::neutral
    n644["The site Trame takes from std<br/><small>Technical choice</small>"]:::held
    n645["When the site is made on GitHub<br/><small>Decision</small>"]:::neutral
    n646["C7: libs/access is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n647["C4: libs/signatures is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n648["The site on GitHub Pages<br/><small>Shipment</small>"]:::unknown
    n649["What the repository's site holds<br/><small>Decision</small>"]:::neutral
    n650["The site's workflow<br/><small>Artefact</small>"]:::unknown
    n651["The engine<br/><small>Artefact</small>"]:::unknown
    n652["Trame's repository<br/><small>Decision</small>"]:::neutral
    n653["Trame's SDLC<br/><small>Component</small>"]:::neutral
    n654["What the machine must also have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph shipping["Trame · Shipping"]
    n655["Every way, checked<br/><small>Technical choice</small>"]:::held
    n656["The key git signs with<br/><small>Technical choice</small>"]:::held
    n657["A measure recorded<br/><small>Function</small>"]:::held
    n658["Where measures are kept<br/><small>Decision</small>"]:::neutral
    n659["No key, in the scenarios<br/><small>Technical choice</small>"]:::held
    n660["Our keys, read on GitHub<br/><small>Technical choice</small>"]:::unknown
    n661["Trame's ways of sealing<br/><small>Technical choice</small>"]:::held
    n662["The fingerprint of a program<br/><small>Decision</small>"]:::neutral
    n663["Who a program is given<br/><small>Function</small>"]:::held
    n664["Evidence of the SDLC<br/><small>Function</small>"]:::held
    n665["The ways of sealing, in the scenarios<br/><small>Technical choice</small>"]:::held
    n666["The plan of a run elsewhere<br/><small>Function</small>"]:::held
    n667["Ship only what holds<br/><small>Requirement</small>"]:::held
    n668["Criteria of shipping only what holds<br/><small>Acceptance criteria</small>"]:::held
    n669["Where the SDLC's evidence is kept<br/><small>Decision</small>"]:::neutral
  end
  subgraph standards["Trame · Standards"]
    n670["The inspector protocol<br/><small>Standard</small>"]:::neutral
    n671["Source maps<br/><small>Standard</small>"]:::neutral
    n672["tree-sitter API<br/><small>Standard</small>"]:::neutral
    n673["TypeScript compiler API<br/><small>Standard</small>"]:::neutral
  end
  subgraph syntax["Trame · Syntax"]
    n674["What the engine's analyses answer<br/><small>Decision</small>"]:::neutral
    n675["What a check answered by a query reads<br/><small>Decision</small>"]:::neutral
    n676["Checks of a body<br/><small>Function</small>"]:::held
    n677["Captures<br/><small>Standard</small>"]:::neutral
    n678["Categories of literals<br/><small>Decision</small>"]:::neutral
    n679["How a literal is shown<br/><small>Decision</small>"]:::neutral
    n680["Roles of a literal<br/><small>Message catalog</small>"]:::neutral
    n681["tree-sitter says what it keeps aside<br/><small>Architecture decision</small>"]:::held
    n682["Every language is read alike, with tree-sitter<br/><small>Architecture decision</small>"]:::held
    n683["std's languages, read by the engine<br/><small>Technical choice</small>"]:::held
    n684["Syntax reader<br/><small>Function</small>"]:::held
  end
  subgraph terraform["Trame · Terraform"]
    n685["Attribute<br/><small>Syntax element</small>"]:::held
    n686["Comment<br/><small>Syntax element</small>"]:::held
    n687["Text<br/><small>Syntax element</small>"]:::held
    n688["HCL<br/><small>Standard</small>"]:::neutral
    n689["Value<br/><small>Syntax element</small>"]:::held
    n690["Module call<br/><small>Syntax element</small>"]:::held
    n691["Terraform<br/><small>Language</small>"]:::held
    n692["Checks of a Terraform module<br/><small>Function</small>"]:::held
    n693["What Terraform's resources may do<br/><small>Decision</small>"]:::neutral
    n694["Terraform modules<br/><small>Standard</small>"]:::neutral
    n695["Terraform's types<br/><small>Standard</small>"]:::neutral
    n696["Terraform writer<br/><small>Function</small>"]:::held
  end
  subgraph typescript["Trame · TypeScript"]
    n697["Names of a program<br/><small>Decision</small>"]:::neutral
    n698["TypeScript writer<br/><small>Function</small>"]:::held
  end
  n30 -->|Deployed in| n13
  n30 -->|Deployed in| n29
  n30 -->|Depends on| n5
  n33 -->|Serves| n371
  n33 -->|Depends on| n42
  n33 -->|Depends on| n35
  n33 -->|Depends on| n37
  n36 -->|Serves| n371
  n36 -->|Applied by| n37
  n36 -->|Applied by| n33
  n38 -->|Serves| n371
  n38 -->|Applied by| n34
  n38 -->|Applied by| n42
  n38 -->|Applied by| n35
  n38 -->|Applied by| n33
  n39 -->|Serves| n363
  n39 -->|Depends on| n40
  n43 -->|Serves| n363
  n43 -->|Applied by| n44
  n44 -->|In| n1
  n44 -->|Serves| n364
  n45 -->|Verifies| n115
  n45 -->|Verifies| n102
  n45 -->|In| n29
  n45 -->|Depends on| n115
  n45 -->|Depends on| n32
  n45 -->|Depends on| n20
  n45 -->|Depends on| n18
  n45 -->|Depends on| n132
  n45 -->|Depends on| n669
  n45 -->|Depends on| n46
  n45 -->|Depends on| n136
  n45 -->|Depends on| n238
  n47 -->|Verifies| n92
  n47 -->|Verifies| n166
  n47 -->|In| n29
  n47 -->|Depends on| n92
  n47 -->|Depends on| n21
  n47 -->|Depends on| n32
  n47 -->|Depends on| n28
  n47 -->|Depends on| n20
  n47 -->|Depends on| n18
  n47 -->|Depends on| n132
  n47 -->|Depends on| n6
  n47 -->|Depends on| n8
  n47 -->|Depends on| n136
  n47 -->|Depends on| n227
  n47 -->|Depends on| n48
  n47 -->|Depends on| n238
  n51 -->|Verifies| n684
  n51 -->|Verifies| n676
  n51 -->|Verifies| n324
  n51 -->|In| n29
  n51 -->|Depends on| n684
  n51 -->|Depends on| n676
  n51 -->|Depends on| n52
  n51 -->|Depends on| n231
  n51 -->|Depends on| n238
  n53 -->|Verifies| n291
  n53 -->|Verifies| n290
  n53 -->|In| n29
  n53 -->|Depends on| n5
  n53 -->|Depends on| n28
  n53 -->|Depends on| n136
  n53 -->|Depends on| n90
  n53 -->|Depends on| n237
  n53 -->|Depends on| n238
  n54 -->|Verifies| n95
  n54 -->|Verifies| n96
  n54 -->|Verifies| n160
  n54 -->|Verifies| n698
  n54 -->|Verifies| n696
  n54 -->|Verifies| n199
  n54 -->|Verifies| n314
  n54 -->|In| n29
  n54 -->|Depends on| n95
  n54 -->|Depends on| n32
  n54 -->|Depends on| n28
  n54 -->|Depends on| n136
  n54 -->|Depends on| n132
  n54 -->|Depends on| n50
  n54 -->|Depends on| n129
  n54 -->|Depends on| n228
  n54 -->|Depends on| n238
  n55 -->|Verifies| n120
  n55 -->|In| n29
  n55 -->|Depends on| n120
  n55 -->|Depends on| n21
  n55 -->|Depends on| n32
  n55 -->|Depends on| n136
  n55 -->|Depends on| n50
  n55 -->|Depends on| n83
  n55 -->|Depends on| n238
  n56 -->|Verifies| n114
  n56 -->|In| n29
  n56 -->|Depends on| n114
  n56 -->|Depends on| n32
  n56 -->|Depends on| n28
  n56 -->|Depends on| n20
  n56 -->|Depends on| n18
  n56 -->|Depends on| n132
  n56 -->|Depends on| n136
  n56 -->|Depends on| n228
  n56 -->|Depends on| n238
  n57 -->|Verifies| n100
  n57 -->|Verifies| n182
  n57 -->|Verifies| n310
  n57 -->|Verifies| n143
  n57 -->|Verifies| n144
  n57 -->|Verifies| n148
  n57 -->|Verifies| n155
  n57 -->|Verifies| n150
  n57 -->|Verifies| n152
  n57 -->|Verifies| n153
  n57 -->|Verifies| n154
  n57 -->|Verifies| n151
  n57 -->|Verifies| n149
  n57 -->|In| n29
  n57 -->|Depends on| n100
  n57 -->|Depends on| n21
  n57 -->|Depends on| n28
  n57 -->|Depends on| n145
  n57 -->|Depends on| n136
  n57 -->|Depends on| n228
  n57 -->|Depends on| n238
  n58 -->|Verifies| n110
  n58 -->|Verifies| n179
  n58 -->|Verifies| n164
  n58 -->|Verifies| n190
  n58 -->|In| n29
  n58 -->|Depends on| n110
  n58 -->|Depends on| n136
  n58 -->|Depends on| n132
  n58 -->|Depends on| n238
  n59 -->|Verifies| n101
  n59 -->|Verifies| n664
  n59 -->|In| n29
  n59 -->|Depends on| n101
  n59 -->|Depends on| n664
  n59 -->|Depends on| n8
  n59 -->|Depends on| n20
  n59 -->|Depends on| n18
  n59 -->|Depends on| n132
  n59 -->|Depends on| n3
  n59 -->|Depends on| n46
  n59 -->|Depends on| n78
  n59 -->|Depends on| n238
  n60 -->|Verifies| n115
  n60 -->|Verifies| n102
  n60 -->|In| n29
  n60 -->|Depends on| n115
  n60 -->|Depends on| n32
  n60 -->|Depends on| n20
  n60 -->|Depends on| n18
  n60 -->|Depends on| n132
  n60 -->|Depends on| n669
  n60 -->|Depends on| n78
  n60 -->|Depends on| n136
  n60 -->|Depends on| n238
  n61 -->|Verifies| n104
  n61 -->|In| n29
  n61 -->|Depends on| n104
  n61 -->|Depends on| n82
  n61 -->|Depends on| n238
  n62 -->|Verifies| n105
  n62 -->|In| n29
  n62 -->|Depends on| n105
  n62 -->|Depends on| n32
  n62 -->|Depends on| n136
  n62 -->|Depends on| n238
  n63 -->|Verifies| n162
  n63 -->|Verifies| n181
  n63 -->|In| n29
  n63 -->|Depends on| n162
  n63 -->|Depends on| n21
  n63 -->|Depends on| n20
  n63 -->|Depends on| n3
  n63 -->|Depends on| n84
  n63 -->|Depends on| n78
  n63 -->|Depends on| n664
  n63 -->|Depends on| n8
  n63 -->|Depends on| n238
  n64 -->|Verifies| n123
  n64 -->|In| n29
  n64 -->|Depends on| n123
  n64 -->|Depends on| n162
  n64 -->|Depends on| n189
  n64 -->|Depends on| n20
  n64 -->|Depends on| n28
  n64 -->|Depends on| n136
  n64 -->|Depends on| n228
  n64 -->|Depends on| n238
  n65 -->|Verifies| n98
  n65 -->|Verifies| n112
  n65 -->|Verifies| n106
  n65 -->|In| n29
  n65 -->|Depends on| n98
  n65 -->|Depends on| n106
  n65 -->|Depends on| n21
  n65 -->|Depends on| n28
  n65 -->|Depends on| n136
  n65 -->|Depends on| n78
  n65 -->|Depends on| n238
  n66 -->|Verifies| n118
  n66 -->|Verifies| n197
  n66 -->|Verifies| n284
  n66 -->|In| n29
  n66 -->|Depends on| n118
  n66 -->|Depends on| n21
  n66 -->|Depends on| n32
  n66 -->|Depends on| n28
  n66 -->|Depends on| n20
  n66 -->|Depends on| n18
  n66 -->|Depends on| n132
  n66 -->|Depends on| n84
  n66 -->|Depends on| n78
  n66 -->|Depends on| n136
  n66 -->|Depends on| n238
  n66 -->|Depends on| n669
  n67 -->|Verifies| n125
  n67 -->|Verifies| n305
  n67 -->|Verifies| n283
  n67 -->|Verifies| n299
  n67 -->|In| n29
  n67 -->|Depends on| n125
  n67 -->|Depends on| n21
  n67 -->|Depends on| n32
  n67 -->|Depends on| n6
  n67 -->|Depends on| n20
  n67 -->|Depends on| n18
  n67 -->|Depends on| n132
  n67 -->|Depends on| n84
  n67 -->|Depends on| n78
  n67 -->|Depends on| n136
  n67 -->|Depends on| n238
  n67 -->|Depends on| n131
  n68 -->|Verifies| n108
  n68 -->|Verifies| n110
  n68 -->|Verifies| n169
  n68 -->|Verifies| n184
  n68 -->|Verifies| n657
  n68 -->|Verifies| n111
  n68 -->|Verifies| n162
  n68 -->|In| n29
  n68 -->|Depends on| n108
  n68 -->|Depends on| n110
  n68 -->|Depends on| n111
  n68 -->|Depends on| n0
  n68 -->|Depends on| n28
  n68 -->|Depends on| n21
  n68 -->|Depends on| n8
  n68 -->|Depends on| n6
  n68 -->|Depends on| n18
  n68 -->|Depends on| n132
  n68 -->|Depends on| n658
  n68 -->|Depends on| n136
  n68 -->|Depends on| n69
  n68 -->|Depends on| n238
  n70 -->|Verifies| n97
  n70 -->|Verifies| n300
  n70 -->|In| n29
  n70 -->|Depends on| n97
  n70 -->|Depends on| n21
  n70 -->|Depends on| n32
  n70 -->|Depends on| n28
  n70 -->|Depends on| n84
  n70 -->|Depends on| n136
  n70 -->|Depends on| n238
  n70 -->|Depends on| n253
  n71 -->|Verifies| n124
  n71 -->|Verifies| n305
  n71 -->|Verifies| n283
  n71 -->|In| n29
  n71 -->|Depends on| n124
  n71 -->|Depends on| n21
  n71 -->|Depends on| n32
  n71 -->|Depends on| n20
  n71 -->|Depends on| n18
  n71 -->|Depends on| n132
  n71 -->|Depends on| n84
  n71 -->|Depends on| n136
  n71 -->|Depends on| n238
  n72 -->|Verifies| n113
  n72 -->|In| n29
  n72 -->|Depends on| n113
  n72 -->|Depends on| n110
  n72 -->|Depends on| n136
  n72 -->|Depends on| n238
  n73 -->|Verifies| n99
  n73 -->|Verifies| n142
  n73 -->|In| n29
  n73 -->|Depends on| n99
  n73 -->|Depends on| n21
  n73 -->|Depends on| n32
  n73 -->|Depends on| n84
  n73 -->|Depends on| n78
  n73 -->|Depends on| n136
  n73 -->|Depends on| n238
  n75 -->|Verifies| n663
  n75 -->|In| n29
  n75 -->|Depends on| n663
  n75 -->|Depends on| n74
  n75 -->|Depends on| n136
  n75 -->|Depends on| n238
  n76 -->|Verifies| n98
  n76 -->|Verifies| n112
  n76 -->|Verifies| n106
  n76 -->|Verifies| n119
  n76 -->|In| n29
  n76 -->|Depends on| n98
  n76 -->|Depends on| n106
  n76 -->|Depends on| n112
  n76 -->|Depends on| n110
  n76 -->|Depends on| n21
  n76 -->|Depends on| n28
  n76 -->|Depends on| n136
  n76 -->|Depends on| n78
  n76 -->|Depends on| n228
  n76 -->|Depends on| n238
  n77 -->|Verifies| n107
  n77 -->|Verifies| n91
  n77 -->|Verifies| n122
  n77 -->|In| n29
  n77 -->|Depends on| n107
  n77 -->|Depends on| n21
  n77 -->|Depends on| n32
  n77 -->|Depends on| n20
  n77 -->|Depends on| n18
  n77 -->|Depends on| n134
  n77 -->|Depends on| n78
  n77 -->|Depends on| n136
  n77 -->|Depends on| n238
  n77 -->|Depends on| n139
  n77 -->|Depends on| n132
  n79 -->|Verifies| n107
  n79 -->|Verifies| n116
  n79 -->|Verifies| n122
  n79 -->|In| n29
  n79 -->|Depends on| n107
  n79 -->|Depends on| n21
  n79 -->|Depends on| n32
  n79 -->|Depends on| n20
  n79 -->|Depends on| n18
  n79 -->|Depends on| n132
  n79 -->|Depends on| n84
  n79 -->|Depends on| n78
  n79 -->|Depends on| n134
  n79 -->|Depends on| n195
  n79 -->|Depends on| n136
  n79 -->|Depends on| n238
  n79 -->|Depends on| n131
  n79 -->|Depends on| n139
  n80 -->|Verifies| n114
  n80 -->|Verifies| n176
  n80 -->|In| n29
  n80 -->|Depends on| n114
  n80 -->|Depends on| n8
  n80 -->|Depends on| n6
  n80 -->|Depends on| n28
  n80 -->|Depends on| n20
  n80 -->|Depends on| n18
  n80 -->|Depends on| n132
  n80 -->|Depends on| n136
  n80 -->|Depends on| n183
  n80 -->|Depends on| n49
  n80 -->|Depends on| n236
  n80 -->|Depends on| n238
  n81 -->|Verifies| n117
  n81 -->|Verifies| n284
  n81 -->|In| n29
  n81 -->|Depends on| n117
  n81 -->|Depends on| n21
  n81 -->|Depends on| n32
  n81 -->|Depends on| n136
  n81 -->|Depends on| n238
  n81 -->|Depends on| n131
  n81 -->|Depends on| n78
  n85 -->|Verifies| n121
  n85 -->|Verifies| n115
  n85 -->|Verifies| n102
  n85 -->|Verifies| n664
  n85 -->|Verifies| n103
  n85 -->|Verifies| n185
  n85 -->|Verifies| n666
  n85 -->|Verifies| n292
  n85 -->|Verifies| n166
  n85 -->|In| n29
  n85 -->|Depends on| n121
  n85 -->|Depends on| n115
  n85 -->|Depends on| n21
  n85 -->|Depends on| n32
  n85 -->|Depends on| n28
  n85 -->|Depends on| n20
  n85 -->|Depends on| n18
  n85 -->|Depends on| n7
  n85 -->|Depends on| n8
  n85 -->|Depends on| n162
  n85 -->|Depends on| n3
  n85 -->|Depends on| n229
  n85 -->|Depends on| n132
  n85 -->|Depends on| n669
  n85 -->|Depends on| n84
  n85 -->|Depends on| n78
  n85 -->|Depends on| n136
  n85 -->|Depends on| n238
  n86 -->|Verifies| n121
  n86 -->|Verifies| n185
  n86 -->|In| n29
  n86 -->|Depends on| n121
  n86 -->|Depends on| n21
  n86 -->|Depends on| n28
  n86 -->|Depends on| n20
  n86 -->|Depends on| n18
  n86 -->|Depends on| n7
  n86 -->|Depends on| n8
  n86 -->|Depends on| n162
  n86 -->|Depends on| n3
  n86 -->|Depends on| n185
  n86 -->|Depends on| n228
  n86 -->|Depends on| n132
  n86 -->|Depends on| n669
  n86 -->|Depends on| n84
  n86 -->|Depends on| n78
  n86 -->|Depends on| n136
  n86 -->|Depends on| n238
  n87 -->|Verifies| n692
  n87 -->|In| n29
  n87 -->|Depends on| n684
  n87 -->|Depends on| n691
  n87 -->|Depends on| n692
  n87 -->|Depends on| n88
  n87 -->|Depends on| n238
  n89 -->|Verifies| n93
  n89 -->|Verifies| n94
  n89 -->|Verifies| n281
  n89 -->|In| n29
  n89 -->|Depends on| n93
  n89 -->|Depends on| n32
  n89 -->|Depends on| n20
  n89 -->|Depends on| n18
  n89 -->|Depends on| n136
  n89 -->|Depends on| n49
  n89 -->|Depends on| n238
  n91 -->|Serves| n363
  n91 -->|Depends on| n191
  n91 -->|Depends on| n228
  n92 -->|Serves| n363
  n92 -->|Part of| n30
  n92 -->|Depends on| n110
  n92 -->|Depends on| n166
  n92 -->|Depends on| n136
  n92 -->|Depends on| n132
  n92 -->|Depends on| n194
  n92 -->|Depends on| n192
  n92 -->|Depends on| n278
  n92 -->|Depends on| n316
  n92 -->|Depends on| n137
  n92 -->|Depends on| n22
  n92 -->|Depends on| n7
  n92 -->|Depends on| n6
  n92 -->|Depends on| n8
  n92 -->|Depends on| n18
  n92 -->|Depends on| n9
  n92 -->|Depends on| n167
  n92 -->|Depends on| n27
  n92 -->|Depends on| n228
  n92 -->|Depends on| n227
  n92 -->|Depends on| n195
  n92 -->|Depends on| n196
  n92 -->|Depends on| n198
  n92 -->|Depends on| n197
  n92 -->|Depends on| n3
  n92 -->|Depends on| n181
  n92 -->|Depends on| n131
  n93 -->|Serves| n370
  n93 -->|Part of| n30
  n93 -->|Depends on| n110
  n93 -->|Depends on| n94
  n93 -->|Depends on| n0
  n93 -->|Depends on| n27
  n93 -->|Depends on| n228
  n94 -->|Serves| n370
  n94 -->|Depends on| n110
  n94 -->|Depends on| n177
  n94 -->|Depends on| n19
  n94 -->|Depends on| n183
  n94 -->|Depends on| n181
  n94 -->|Depends on| n132
  n94 -->|Depends on| n18
  n94 -->|Depends on| n228
  n94 -->|Depends on| n126
  n95 -->|Serves| n363
  n95 -->|Part of| n30
  n95 -->|Depends on| n110
  n95 -->|Depends on| n96
  n95 -->|Depends on| n8
  n95 -->|Depends on| n18
  n95 -->|Depends on| n27
  n95 -->|Depends on| n228
  n96 -->|Serves| n363
  n96 -->|Depends on| n110
  n96 -->|Depends on| n160
  n96 -->|Depends on| n228
  n97 -->|Serves| n370
  n97 -->|Part of| n30
  n97 -->|Depends on| n110
  n97 -->|Depends on| n17
  n97 -->|Depends on| n253
  n97 -->|Depends on| n132
  n97 -->|Depends on| n6
  n97 -->|Depends on| n8
  n97 -->|Depends on| n18
  n97 -->|Depends on| n260
  n97 -->|Depends on| n27
  n97 -->|Depends on| n228
  n98 -->|Serves| n363
  n98 -->|Part of| n30
  n98 -->|Depends on| n136
  n98 -->|Depends on| n110
  n98 -->|Depends on| n119
  n98 -->|Depends on| n162
  n98 -->|Depends on| n189
  n98 -->|Depends on| n96
  n98 -->|Depends on| n112
  n98 -->|Depends on| n8
  n98 -->|Depends on| n18
  n98 -->|Depends on| n20
  n98 -->|Depends on| n27
  n98 -->|Depends on| n228
  n98 -->|Depends on| n0
  n98 -->|Depends on| n113
  n98 -->|Depends on| n111
  n99 -->|Serves| n363
  n99 -->|Part of| n30
  n99 -->|Depends on| n110
  n99 -->|Depends on| n160
  n99 -->|Depends on| n96
  n99 -->|Depends on| n2
  n99 -->|Depends on| n142
  n99 -->|Depends on| n263
  n99 -->|Depends on| n141
  n99 -->|Depends on| n6
  n99 -->|Depends on| n8
  n99 -->|Depends on| n18
  n99 -->|Depends on| n27
  n99 -->|Depends on| n228
  n100 -->|Serves| n363
  n100 -->|Part of| n30
  n100 -->|Depends on| n110
  n100 -->|Depends on| n146
  n100 -->|Depends on| n27
  n100 -->|Depends on| n228
  n100 -->|Depends on| n91
  n101 -->|Serves| n667
  n101 -->|Depends on| n664
  n101 -->|Depends on| n6
  n101 -->|Depends on| n18
  n101 -->|Depends on| n228
  n102 -->|Serves| n667
  n102 -->|Depends on| n136
  n102 -->|Depends on| n664
  n102 -->|Depends on| n228
  n103 -->|Serves| n363
  n103 -->|Depends on| n91
  n103 -->|Depends on| n228
  n104 -->|Serves| n363
  n104 -->|Depends on| n31
  n105 -->|Serves| n363
  n105 -->|Part of| n30
  n105 -->|Depends on| n110
  n105 -->|Depends on| n104
  n105 -->|Depends on| n6
  n105 -->|Depends on| n8
  n105 -->|Depends on| n18
  n105 -->|Depends on| n27
  n105 -->|Depends on| n136
  n105 -->|Depends on| n228
  n106 -->|Serves| n363
  n106 -->|Part of| n30
  n106 -->|Depends on| n110
  n106 -->|Depends on| n112
  n106 -->|Depends on| n189
  n106 -->|Depends on| n27
  n106 -->|Depends on| n228
  n107 -->|Serves| n370
  n107 -->|Part of| n30
  n107 -->|Depends on| n110
  n107 -->|Depends on| n132
  n107 -->|Depends on| n181
  n107 -->|Depends on| n19
  n107 -->|Depends on| n134
  n107 -->|Depends on| n195
  n107 -->|Depends on| n6
  n107 -->|Depends on| n8
  n107 -->|Depends on| n18
  n107 -->|Depends on| n27
  n107 -->|Depends on| n228
  n107 -->|Depends on| n20
  n107 -->|Depends on| n136
  n107 -->|Depends on| n116
  n107 -->|Depends on| n131
  n107 -->|Depends on| n91
  n107 -->|Depends on| n112
  n107 -->|Depends on| n122
  n107 -->|Depends on| n166
  n108 -->|Serves| n363
  n108 -->|Part of| n30
  n108 -->|Depends on| n110
  n108 -->|Depends on| n4
  n108 -->|Depends on| n27
  n109 -->|Serves| n371
  n109 -->|Applied by| n108
  n109 -->|Applied by| n169
  n109 -->|Applied by| n657
  n109 -->|Applied by| n658
  n110 -->|Serves| n363
  n110 -->|Depends on| n136
  n110 -->|Depends on| n162
  n110 -->|Depends on| n161
  n110 -->|Depends on| n174
  n110 -->|Depends on| n189
  n110 -->|Depends on| n176
  n110 -->|Depends on| n27
  n110 -->|Depends on| n20
  n110 -->|Depends on| n3
  n110 -->|Depends on| n368
  n110 -->|Depends on| n228
  n110 -->|Depends on| n132
  n110 -->|Depends on| n183
  n110 -->|Depends on| n112
  n110 -->|Depends on| n130
  n110 -->|Depends on| n177
  n110 -->|Depends on| n18
  n110 -->|Depends on| n6
  n110 -->|Depends on| n684
  n110 -->|Depends on| n179
  n110 -->|Depends on| n164
  n110 -->|Depends on| n169
  n110 -->|Depends on| n190
  n110 -->|Depends on| n181
  n111 -->|Serves| n363
  n111 -->|Depends on| n94
  n111 -->|Depends on| n102
  n111 -->|Depends on| n101
  n111 -->|Depends on| n664
  n111 -->|Depends on| n657
  n111 -->|Depends on| n103
  n111 -->|Depends on| n18
  n112 -->|Serves| n363
  n112 -->|Depends on| n191
  n112 -->|Depends on| n228
  n113 -->|Serves| n363
  n113 -->|Depends on| n265
  n113 -->|Depends on| n96
  n113 -->|Depends on| n160
  n113 -->|Depends on| n2
  n113 -->|Depends on| n142
  n113 -->|Depends on| n263
  n113 -->|Depends on| n18
  n113 -->|Depends on| n228
  n114 -->|Serves| n370
  n114 -->|Part of| n30
  n114 -->|Depends on| n110
  n114 -->|Depends on| n176
  n114 -->|Depends on| n8
  n114 -->|Depends on| n27
  n114 -->|Depends on| n228
  n115 -->|Serves| n667
  n115 -->|Part of| n30
  n115 -->|Depends on| n136
  n115 -->|Depends on| n110
  n115 -->|Depends on| n102
  n115 -->|Depends on| n664
  n115 -->|Depends on| n103
  n115 -->|Depends on| n8
  n115 -->|Depends on| n18
  n115 -->|Depends on| n27
  n115 -->|Depends on| n228
  n116 -->|Serves| n370
  n117 -->|Serves| n370
  n117 -->|Part of| n30
  n117 -->|Depends on| n110
  n117 -->|Depends on| n132
  n117 -->|Depends on| n181
  n117 -->|Depends on| n131
  n117 -->|Depends on| n6
  n117 -->|Depends on| n7
  n117 -->|Depends on| n18
  n117 -->|Depends on| n27
  n117 -->|Depends on| n228
  n118 -->|Serves| n370
  n118 -->|Part of| n30
  n118 -->|Depends on| n110
  n118 -->|Depends on| n132
  n118 -->|Depends on| n181
  n118 -->|Depends on| n177
  n118 -->|Depends on| n225
  n118 -->|Depends on| n224
  n118 -->|Depends on| n198
  n118 -->|Depends on| n197
  n118 -->|Depends on| n6
  n118 -->|Depends on| n8
  n118 -->|Depends on| n7
  n118 -->|Depends on| n18
  n118 -->|Depends on| n9
  n118 -->|Depends on| n167
  n118 -->|Depends on| n3
  n118 -->|Depends on| n27
  n118 -->|Depends on| n228
  n118 -->|Depends on| n227
  n118 -->|Depends on| n199
  n118 -->|Depends on| n121
  n118 -->|Depends on| n136
  n119 -->|Serves| n363
  n119 -->|Depends on| n110
  n119 -->|Depends on| n189
  n119 -->|Depends on| n27
  n120 -->|Serves| n363
  n120 -->|Part of| n30
  n120 -->|Depends on| n95
  n120 -->|Depends on| n20
  n121 -->|Serves| n667
  n121 -->|Part of| n30
  n121 -->|Depends on| n136
  n121 -->|Depends on| n110
  n121 -->|Depends on| n99
  n121 -->|Depends on| n160
  n121 -->|Depends on| n96
  n121 -->|Depends on| n664
  n121 -->|Depends on| n103
  n121 -->|Depends on| n666
  n121 -->|Depends on| n667
  n121 -->|Depends on| n2
  n121 -->|Depends on| n142
  n121 -->|Depends on| n662
  n121 -->|Depends on| n20
  n121 -->|Depends on| n112
  n121 -->|Depends on| n6
  n121 -->|Depends on| n8
  n121 -->|Depends on| n18
  n121 -->|Depends on| n27
  n121 -->|Depends on| n166
  n121 -->|Depends on| n228
  n121 -->|Depends on| n113
  n121 -->|Depends on| n684
  n121 -->|Depends on| n663
  n121 -->|Depends on| n111
  n121 -->|Depends on| n0
  n122 -->|Serves| n370
  n122 -->|Depends on| n139
  n122 -->|Depends on| n134
  n122 -->|Depends on| n132
  n122 -->|Depends on| n181
  n122 -->|Depends on| n116
  n122 -->|Depends on| n6
  n122 -->|Depends on| n18
  n122 -->|Depends on| n228
  n123 -->|Serves| n363
  n123 -->|Part of| n30
  n123 -->|Depends on| n110
  n123 -->|Depends on| n162
  n123 -->|Depends on| n189
  n123 -->|Depends on| n174
  n123 -->|Depends on| n27
  n123 -->|Depends on| n228
  n124 -->|Serves| n370
  n124 -->|Part of| n30
  n124 -->|Depends on| n110
  n124 -->|Depends on| n6
  n124 -->|Depends on| n8
  n124 -->|Depends on| n18
  n124 -->|Depends on| n260
  n124 -->|Depends on| n20
  n124 -->|Depends on| n136
  n124 -->|Depends on| n27
  n124 -->|Depends on| n228
  n125 -->|Serves| n370
  n125 -->|Part of| n30
  n125 -->|Depends on| n110
  n125 -->|Depends on| n132
  n125 -->|Depends on| n181
  n125 -->|Depends on| n6
  n125 -->|Depends on| n8
  n125 -->|Depends on| n131
  n125 -->|Depends on| n19
  n125 -->|Depends on| n195
  n125 -->|Depends on| n18
  n125 -->|Depends on| n16
  n125 -->|Depends on| n252
  n125 -->|Depends on| n27
  n125 -->|Depends on| n228
  n125 -->|Depends on| n20
  n125 -->|Depends on| n136
  n142 -->|Serves| n363
  n142 -->|Depends on| n14
  n142 -->|Depends on| n140
  n143 -->|Serves| n363
  n143 -->|Depends on| n228
  n144 -->|Implements| n146
  n144 -->|Depends on| n3
  n144 -->|Depends on| n143
  n144 -->|Depends on| n228
  n147 -->|Chooses| n144
  n147 -->|Chooses| n148
  n147 -->|Chooses| n155
  n147 -->|Chooses| n150
  n147 -->|Chooses| n152
  n147 -->|Chooses| n153
  n147 -->|Chooses| n154
  n147 -->|Chooses| n151
  n147 -->|Chooses| n149
  n147 -->|In| n13
  n147 -->|In| n29
  n148 -->|Implements| n146
  n148 -->|Depends on| n7
  n148 -->|Depends on| n6
  n148 -->|Depends on| n8
  n148 -->|Depends on| n18
  n148 -->|Depends on| n145
  n148 -->|Depends on| n143
  n148 -->|Depends on| n228
  n149 -->|Implements| n146
  n149 -->|Depends on| n7
  n149 -->|Depends on| n6
  n149 -->|Depends on| n8
  n149 -->|Depends on| n16
  n149 -->|Depends on| n132
  n149 -->|Depends on| n18
  n149 -->|Depends on| n143
  n149 -->|Depends on| n228
  n150 -->|Implements| n146
  n150 -->|Depends on| n7
  n150 -->|Depends on| n8
  n150 -->|Depends on| n22
  n150 -->|Depends on| n18
  n150 -->|Depends on| n145
  n150 -->|Depends on| n143
  n150 -->|Depends on| n228
  n151 -->|Implements| n146
  n151 -->|Depends on| n17
  n151 -->|Depends on| n20
  n151 -->|Depends on| n143
  n151 -->|Depends on| n228
  n152 -->|Implements| n146
  n152 -->|Depends on| n7
  n152 -->|Depends on| n8
  n152 -->|Depends on| n11
  n152 -->|Depends on| n18
  n152 -->|Depends on| n145
  n152 -->|Depends on| n143
  n152 -->|Depends on| n228
  n153 -->|Implements| n146
  n153 -->|Depends on| n143
  n153 -->|Depends on| n228
  n154 -->|Implements| n146
  n154 -->|Depends on| n3
  n154 -->|Depends on| n145
  n154 -->|Depends on| n143
  n154 -->|Depends on| n228
  n155 -->|Implements| n146
  n155 -->|Depends on| n7
  n155 -->|Depends on| n8
  n155 -->|Depends on| n20
  n155 -->|Depends on| n18
  n155 -->|Depends on| n145
  n155 -->|Depends on| n143
  n155 -->|Depends on| n228
  n156 -->|In| n13
  n156 -->|In| n25
  n156 -->|In| n29
  n156 -->|In| n1
  n156 -->|Serves| n370
  n158 -->|Serves| n370
  n158 -->|Applied by| n156
  n158 -->|Applied by| n234
  n159 -->|Serves| n370
  n160 -->|Serves| n363
  n160 -->|Depends on| n136
  n160 -->|Depends on| n132
  n160 -->|Depends on| n18
  n160 -->|Depends on| n191
  n160 -->|Depends on| n19
  n160 -->|Depends on| n199
  n160 -->|Depends on| n229
  n160 -->|Depends on| n131
  n161 -->|Serves| n363
  n161 -->|Depends on| n127
  n161 -->|Depends on| n180
  n161 -->|Depends on| n183
  n161 -->|Depends on| n19
  n161 -->|Depends on| n132
  n161 -->|Depends on| n239
  n161 -->|Depends on| n185
  n161 -->|Depends on| n136
  n162 -->|Serves| n363
  n162 -->|Depends on| n132
  n162 -->|Depends on| n368
  n162 -->|Depends on| n163
  n162 -->|Depends on| n183
  n162 -->|Depends on| n180
  n162 -->|Depends on| n14
  n162 -->|Depends on| n6
  n162 -->|Depends on| n18
  n162 -->|Depends on| n186
  n162 -->|Depends on| n181
  n162 -->|Depends on| n171
  n162 -->|Depends on| n191
  n162 -->|Depends on| n199
  n162 -->|Depends on| n19
  n162 -->|Depends on| n229
  n162 -->|Depends on| n168
  n162 -->|Depends on| n166
  n162 -->|Depends on| n11
  n162 -->|Depends on| n131
  n162 -->|Depends on| n172
  n162 -->|Depends on| n675
  n162 -->|Depends on| n674
  n162 -->|Depends on| n677
  n162 -->|Depends on| n33
  n162 -->|Depends on| n34
  n162 -->|Depends on| n4
  n163 -->|Serves| n363
  n164 -->|Serves| n363
  n164 -->|Depends on| n136
  n164 -->|Depends on| n184
  n164 -->|Depends on| n3
  n164 -->|Depends on| n236
  n166 -->|Serves| n363
  n166 -->|Depends on| n132
  n166 -->|Depends on| n194
  n166 -->|Depends on| n181
  n166 -->|Depends on| n6
  n166 -->|Depends on| n18
  n166 -->|Depends on| n9
  n166 -->|Depends on| n167
  n168 -->|Serves| n363
  n169 -->|Serves| n363
  n169 -->|Depends on| n136
  n169 -->|Depends on| n184
  n169 -->|Depends on| n236
  n170 -->|Serves| n363
  n171 -->|Serves| n363
  n171 -->|Depends on| n19
  n171 -->|Depends on| n229
  n171 -->|Depends on| n180
  n171 -->|Depends on| n183
  n171 -->|Depends on| n157
  n171 -->|Depends on| n170
  n171 -->|Depends on| n372
  n171 -->|Depends on| n132
  n171 -->|Depends on| n260
  n171 -->|Depends on| n159
  n171 -->|Depends on| n168
  n172 -->|Serves| n363
  n172 -->|Depends on| n368
  n172 -->|Depends on| n229
  n174 -->|Serves| n363
  n174 -->|Depends on| n10
  n174 -->|Depends on| n199
  n174 -->|Depends on| n133
  n174 -->|Depends on| n132
  n174 -->|Depends on| n365
  n174 -->|Depends on| n362
  n174 -->|Depends on| n170
  n174 -->|Depends on| n366
  n174 -->|Depends on| n367
  n174 -->|Depends on| n183
  n174 -->|Depends on| n6
  n174 -->|Depends on| n18
  n174 -->|Depends on| n181
  n174 -->|Depends on| n171
  n174 -->|Depends on| n19
  n174 -->|Depends on| n131
  n174 -->|Depends on| n235
  n174 -->|Depends on| n207
  n174 -->|Depends on| n201
  n174 -->|Depends on| n203
  n174 -->|Depends on| n211
  n174 -->|Depends on| n220
  n174 -->|Depends on| n217
  n174 -->|Depends on| n215
  n174 -->|Depends on| n205
  n175 -->|Serves| n219
  n175 -->|Applied by| n174
  n175 -->|Applied by| n189
  n176 -->|Serves| n370
  n176 -->|Depends on| n132
  n176 -->|Depends on| n183
  n176 -->|Depends on| n6
  n176 -->|Depends on| n18
  n176 -->|Depends on| n19
  n176 -->|Depends on| n236
  n177 -->|Serves| n370
  n177 -->|Depends on| n180
  n177 -->|Depends on| n19
  n177 -->|Depends on| n236
  n179 -->|Serves| n363
  n179 -->|Depends on| n132
  n179 -->|Depends on| n361
  n179 -->|Depends on| n178
  n179 -->|Depends on| n3
  n179 -->|Depends on| n177
  n179 -->|Depends on| n189
  n179 -->|Depends on| n234
  n180 -->|Serves| n363
  n180 -->|Depends on| n673
  n181 -->|Serves| n363
  n181 -->|Depends on| n132
  n181 -->|Depends on| n6
  n181 -->|Depends on| n18
  n181 -->|Depends on| n195
  n181 -->|Depends on| n19
  n181 -->|Depends on| n131
  n182 -->|Serves| n363
  n182 -->|Implements| n11
  n182 -->|Depends on| n6
  n182 -->|Depends on| n18
  n182 -->|Depends on| n9
  n182 -->|Depends on| n173
  n182 -->|Depends on| n24
  n183 -->|Serves| n363
  n183 -->|Depends on| n222
  n184 -->|Serves| n363
  n184 -->|Depends on| n20
  n185 -->|Serves| n363
  n185 -->|Depends on| n228
  n186 -->|Serves| n363
  n186 -->|Depends on| n183
  n186 -->|Depends on| n188
  n186 -->|Depends on| n31
  n186 -->|Depends on| n10
  n186 -->|Depends on| n24
  n186 -->|Depends on| n9
  n186 -->|Depends on| n18
  n186 -->|Depends on| n180
  n186 -->|Depends on| n128
  n186 -->|Depends on| n229
  n186 -->|Depends on| n133
  n186 -->|Depends on| n19
  n187 -->|Serves| n370
  n187 -->|Applied by| n171
  n187 -->|Applied by| n189
  n189 -->|Serves| n363
  n189 -->|Depends on| n199
  n189 -->|Depends on| n127
  n189 -->|Depends on| n138
  n189 -->|Depends on| n132
  n189 -->|Depends on| n14
  n189 -->|Depends on| n6
  n189 -->|Depends on| n18
  n189 -->|Depends on| n19
  n189 -->|Depends on| n181
  n189 -->|Depends on| n236
  n189 -->|Depends on| n239
  n189 -->|Depends on| n209
  n189 -->|Depends on| n201
  n189 -->|Depends on| n217
  n189 -->|Depends on| n213
  n190 -->|Serves| n363
  n190 -->|Depends on| n6
  n190 -->|Depends on| n18
  n190 -->|Depends on| n132
  n190 -->|Depends on| n181
  n190 -->|Depends on| n165
  n191 -->|Serves| n363
  n191 -->|Depends on| n135
  n191 -->|Depends on| n132
  n191 -->|Depends on| n18
  n191 -->|Depends on| n19
  n191 -->|Depends on| n199
  n191 -->|Depends on| n229
  n192 -->|Refines| n363
  n193 -->|Accepts| n192
  n197 -->|Serves| n363
  n197 -->|Depends on| n198
  n199 -->|Serves| n363
  n199 -->|Depends on| n684
  n199 -->|Depends on| n676
  n199 -->|Depends on| n698
  n199 -->|Depends on| n691
  n199 -->|Depends on| n694
  n199 -->|Depends on| n696
  n199 -->|Depends on| n692
  n199 -->|Depends on| n14
  n199 -->|Depends on| n6
  n199 -->|Depends on| n18
  n199 -->|Depends on| n231
  n200 -->|Serves| n363
  n200 -->|Applied by| n199
  n201 -->|Refines| n219
  n202 -->|Accepts| n201
  n203 -->|Refines| n219
  n204 -->|Accepts| n203
  n205 -->|Refines| n219
  n206 -->|Accepts| n205
  n207 -->|Refines| n219
  n208 -->|Accepts| n207
  n209 -->|Refines| n219
  n210 -->|Accepts| n209
  n211 -->|Refines| n219
  n212 -->|Accepts| n211
  n213 -->|Refines| n219
  n214 -->|Accepts| n213
  n215 -->|Refines| n217
  n215 -->|Depends on| n217
  n216 -->|Accepts| n215
  n217 -->|Refines| n219
  n218 -->|Accepts| n217
  n220 -->|Refines| n219
  n221 -->|Accepts| n220
  n222 -->|Refines| n373
  n223 -->|Accepts| n222
  n225 -->|Refines| n373
  n226 -->|Accepts| n225
  n227 -->|Written in| n234
  n227 -->|Depends on| n234
  n228 -->|Written in| n234
  n228 -->|Depends on| n234
  n229 -->|Written in| n234
  n229 -->|Depends on| n234
  n230 -->|Serves| n370
  n230 -->|Applied by| n229
  n230 -->|Applied by| n239
  n230 -->|Applied by| n228
  n230 -->|Applied by| n238
  n230 -->|Applied by| n227
  n231 -->|Written in| n234
  n232 -->|Written in| n234
  n233 -->|Written in| n234
  n235 -->|Written in| n234
  n236 -->|Written in| n234
  n237 -->|Written in| n234
  n238 -->|Written in| n234
  n238 -->|Depends on| n234
  n239 -->|Written in| n234
  n239 -->|Depends on| n234
  n240 -->|Written in| n234
  n242 -->|Serves| n370
  n244 -->|Serves| n370
  n246 -->|Serves| n370
  n249 -->|Serves| n370
  n250 -->|Serves| n370
  n252 -->|Serves| n370
  n254 -->|Serves| n370
  n255 -->|Serves| n370
  n256 -->|Serves| n370
  n260 -->|Serves| n370
  n264 -->|In| n13
  n264 -->|In| n29
  n264 -->|Serves| n364
  n266 -->|Serves| n363
  n266 -->|Applied by| n264
  n267 -->|Chooses| n281
  n267 -->|In| n13
  n267 -->|In| n29
  n267 -->|Serves| n364
  n268 -->|Chooses| n307
  n268 -->|In| n13
  n268 -->|In| n29
  n268 -->|Serves| n364
  n269 -->|Implements| n6
  n270 -->|Implements| n7
  n271 -->|Implements| n8
  n272 -->|Chooses| n283
  n272 -->|Chooses| n284
  n272 -->|In| n13
  n272 -->|In| n29
  n274 -->|Chooses| n318
  n274 -->|In| n13
  n274 -->|In| n29
  n274 -->|Serves| n364
  n275 -->|Implements| n2
  n275 -->|Uses| n245
  n276 -->|Chooses| n275
  n276 -->|In| n13
  n276 -->|In| n29
  n276 -->|Serves| n364
  n277 -->|Implements| n20
  n277 -->|Implements| n22
  n277 -->|Implements| n21
  n277 -->|Depends on| n278
  n277 -->|Depends on| n18
  n277 -->|Depends on| n136
  n277 -->|Depends on| n237
  n279 -->|Chooses| n288
  n279 -->|Chooses| n299
  n279 -->|In| n29
  n279 -->|Serves| n364
  n280 -->|Chooses| n290
  n280 -->|Chooses| n314
  n280 -->|Chooses| n300
  n280 -->|Chooses| n277
  n280 -->|In| n29
  n280 -->|Serves| n364
  n281 -->|Implements| n0
  n281 -->|Depends on| n6
  n281 -->|Depends on| n8
  n283 -->|Implements| n304
  n283 -->|Depends on| n7
  n283 -->|Depends on| n8
  n283 -->|Depends on| n6
  n283 -->|Depends on| n18
  n284 -->|Implements| n304
  n284 -->|Depends on| n7
  n284 -->|Depends on| n8
  n284 -->|Depends on| n6
  n284 -->|Depends on| n18
  n284 -->|Depends on| n285
  n284 -->|Depends on| n132
  n286 -->|Chooses| n323
  n286 -->|In| n13
  n286 -->|In| n29
  n287 -->|Serves| n364
  n287 -->|Applied by| n323
  n287 -->|Applied by| n286
  n288 -->|Implements| n6
  n288 -->|Implements| n8
  n288 -->|Implements| n7
  n288 -->|Implements| n32
  n288 -->|Depends on| n18
  n288 -->|Depends on| n289
  n288 -->|Depends on| n237
  n290 -->|Implements| n27
  n290 -->|Implements| n28
  n290 -->|Depends on| n282
  n290 -->|Depends on| n237
  n291 -->|Implements| n5
  n291 -->|Depends on| n27
  n291 -->|Depends on| n136
  n291 -->|Depends on| n130
  n291 -->|Depends on| n237
  n292 -->|Implements| n9
  n293 -->|Chooses| n269
  n293 -->|Chooses| n271
  n293 -->|Chooses| n270
  n293 -->|Chooses| n296
  n293 -->|Chooses| n297
  n293 -->|Chooses| n298
  n293 -->|Chooses| n315
  n293 -->|Chooses| n302
  n293 -->|Chooses| n301
  n293 -->|In| n13
  n293 -->|Serves| n364
  n294 -->|Implements| n18
  n295 -->|Chooses| n294
  n295 -->|Chooses| n292
  n295 -->|Chooses| n291
  n295 -->|Chooses| n308
  n295 -->|In| n13
  n295 -->|In| n29
  n295 -->|Serves| n364
  n296 -->|Implements| n20
  n296 -->|Depends on| n322
  n296 -->|Depends on| n137
  n297 -->|Implements| n22
  n297 -->|Depends on| n322
  n298 -->|Implements| n27
  n298 -->|Depends on| n237
  n299 -->|Implements| n16
  n299 -->|Depends on| n8
  n299 -->|Depends on| n18
  n299 -->|Depends on| n132
  n299 -->|Depends on| n252
  n300 -->|Implements| n17
  n301 -->|Implements| n16
  n302 -->|Implements| n17
  n303 -->|Serves| n364
  n303 -->|Applied by| n304
  n303 -->|Applied by| n272
  n303 -->|Applied by| n305
  n305 -->|Depends on| n304
  n306 -->|Chooses| n305
  n306 -->|In| n13
  n306 -->|In| n29
  n306 -->|Serves| n364
  n307 -->|Implements| n31
  n307 -->|Uses| n259
  n307 -->|Uses| n251
  n308 -->|Implements| n10
  n309 -->|Chooses| n182
  n309 -->|In| n13
  n309 -->|In| n29
  n309 -->|Serves| n364
  n310 -->|Implements| n24
  n311 -->|Chooses| n310
  n311 -->|In| n29
  n311 -->|Serves| n364
  n312 -->|Chooses| n313
  n312 -->|In| n13
  n312 -->|Serves| n364
  n313 -->|Implements| n24
  n313 -->|Depends on| n132
  n313 -->|Depends on| n273
  n313 -->|Depends on| n166
  n313 -->|Depends on| n173
  n314 -->|Implements| n3
  n314 -->|Depends on| n316
  n314 -->|Depends on| n317
  n315 -->|Implements| n3
  n315 -->|Depends on| n137
  n318 -->|Implements| n19
  n318 -->|Depends on| n273
  n319 -->|Chooses| n324
  n319 -->|In| n13
  n319 -->|In| n29
  n319 -->|Serves| n364
  n320 -->|Implements| n14
  n320 -->|Uses| n257
  n320 -->|Depends on| n19
  n320 -->|Depends on| n131
  n321 -->|Chooses| n320
  n321 -->|In| n13
  n321 -->|In| n29
  n321 -->|Serves| n364
  n323 -->|Implements| n4
  n323 -->|Depends on| n670
  n323 -->|Depends on| n671
  n324 -->|Implements| n26
  n324 -->|Uses| n261
  n324 -->|Uses| n258
  n324 -->|Uses| n248
  n324 -->|Uses| n243
  n324 -->|Uses| n241
  n324 -->|Uses| n262
  n324 -->|Depends on| n237
  n325 -->|Serves| n363
  n325 -->|Applied by| n162
  n325 -->|Applied by| n107
  n326 -->|Serves| n370
  n326 -->|Applied by| n267
  n327 -->|Serves| n370
  n327 -->|Applied by| n162
  n327 -->|Applied by| n174
  n328 -->|Serves| n373
  n328 -->|Applied by| n583
  n328 -->|Applied by| n584
  n329 -->|Serves| n370
  n329 -->|Applied by| n168
  n329 -->|Applied by| n171
  n330 -->|Serves| n363
  n330 -->|Applied by| n99
  n330 -->|Applied by| n141
  n331 -->|Serves| n363
  n331 -->|Applied by| n30
  n331 -->|Applied by| n23
  n331 -->|Applied by| n15
  n331 -->|Applied by| n12
  n332 -->|Serves| n373
  n332 -->|Applied by| n584
  n332 -->|Applied by| n683
  n333 -->|Serves| n371
  n334 -->|Serves| n370
  n334 -->|Applied by| n162
  n334 -->|Applied by| n684
  n335 -->|Serves| n363
  n335 -->|Applied by| n661
  n335 -->|Applied by| n665
  n335 -->|Applied by| n655
  n335 -->|Applied by| n656
  n335 -->|Applied by| n659
  n335 -->|Applied by| n660
  n336 -->|Serves| n363
  n336 -->|Applied by| n92
  n336 -->|Applied by| n192
  n336 -->|Applied by| n561
  n336 -->|Applied by| n558
  n337 -->|Serves| n363
  n337 -->|Applied by| n186
  n337 -->|Applied by| n31
  n337 -->|Applied by| n128
  n338 -->|Serves| n363
  n338 -->|Applied by| n162
  n338 -->|Applied by| n161
  n339 -->|Serves| n370
  n339 -->|Applied by| n176
  n339 -->|Applied by| n114
  n340 -->|Serves| n370
  n340 -->|Applied by| n162
  n340 -->|Applied by| n161
  n340 -->|Applied by| n179
  n340 -->|Applied by| n186
  n340 -->|Applied by| n174
  n341 -->|Serves| n373
  n341 -->|Applied by| n181
  n341 -->|Applied by| n162
  n341 -->|Applied by| n161
  n341 -->|Applied by| n183
  n341 -->|Applied by| n222
  n341 -->|Applied by| n92
  n342 -->|Serves| n373
  n342 -->|Applied by| n181
  n342 -->|Applied by| n174
  n342 -->|Applied by| n125
  n342 -->|Applied by| n118
  n342 -->|Applied by| n225
  n342 -->|Applied by| n224
  n343 -->|Serves| n363
  n343 -->|Applied by| n147
  n343 -->|Applied by| n654
  n344 -->|Serves| n370
  n344 -->|Applied by| n676
  n344 -->|Applied by| n199
  n344 -->|Applied by| n162
  n344 -->|Applied by| n12
  n344 -->|Applied by| n15
  n345 -->|Serves| n363
  n345 -->|Applied by| n174
  n345 -->|Applied by| n162
  n345 -->|Applied by| n181
  n346 -->|Serves| n370
  n346 -->|Applied by| n162
  n346 -->|Applied by| n684
  n347 -->|Serves| n370
  n347 -->|Applied by| n177
  n347 -->|Applied by| n160
  n348 -->|Serves| n363
  n348 -->|Applied by| n161
  n348 -->|Applied by| n171
  n348 -->|Applied by| n189
  n348 -->|Applied by| n23
  n349 -->|Serves| n373
  n349 -->|Applied by| n181
  n349 -->|Applied by| n125
  n349 -->|Applied by| n305
  n349 -->|Applied by| n306
  n349 -->|Applied by| n92
  n349 -->|Applied by| n174
  n349 -->|Applied by| n107
  n350 -->|Serves| n363
  n350 -->|Applied by| n279
  n350 -->|Applied by| n637
  n350 -->|Applied by| n622
  n350 -->|Applied by| n570
  n351 -->|Serves| n363
  n351 -->|Applied by| n19
  n351 -->|Applied by| n133
  n351 -->|Applied by| n129
  n351 -->|Applied by| n174
  n352 -->|Serves| n363
  n352 -->|Applied by| n309
  n352 -->|Applied by| n312
  n352 -->|Applied by| n311
  n353 -->|Serves| n373
  n353 -->|Applied by| n638
  n353 -->|Applied by| n635
  n353 -->|Applied by| n579
  n353 -->|Applied by| n578
  n354 -->|Serves| n363
  n354 -->|Applied by| n121
  n354 -->|Applied by| n115
  n354 -->|Applied by| n664
  n354 -->|Applied by| n669
  n354 -->|Applied by| n667
  n354 -->|Applied by| n608
  n354 -->|Applied by| n581
  n355 -->|Serves| n364
  n355 -->|Applied by| n295
  n355 -->|Applied by| n293
  n355 -->|Applied by| n280
  n355 -->|Applied by| n276
  n355 -->|Applied by| n319
  n355 -->|Applied by| n321
  n355 -->|Applied by| n268
  n355 -->|Applied by| n274
  n355 -->|Applied by| n536
  n355 -->|Applied by| n537
  n355 -->|Applied by| n543
  n355 -->|Applied by| n542
  n355 -->|Applied by| n540
  n355 -->|Applied by| n539
  n356 -->|Serves| n363
  n356 -->|Applied by| n92
  n356 -->|Applied by| n192
  n356 -->|Applied by| n551
  n356 -->|Applied by| n561
  n356 -->|Applied by| n567
  n357 -->|Serves| n363
  n357 -->|Applied by| n162
  n357 -->|Applied by| n191
  n358 -->|Serves| n363
  n358 -->|Applied by| n174
  n358 -->|Applied by| n567
  n359 -->|Serves| n363
  n359 -->|Applied by| n174
  n359 -->|Applied by| n189
  n359 -->|Applied by| n181
  n360 -->|Serves| n370
  n360 -->|Applied by| n684
  n360 -->|Applied by| n676
  n360 -->|Applied by| n229
  n360 -->|Applied by| n231
  n360 -->|Applied by| n235
  n360 -->|Applied by| n239
  n360 -->|Applied by| n236
  n360 -->|Applied by| n228
  n360 -->|Applied by| n227
  n360 -->|Applied by| n237
  n360 -->|Applied by| n238
  n368 -->|Refines| n363
  n369 -->|Accepts| n368
  n374 -->|Releases| n30
  n375 -->|Releases| n30
  n375 -->|Assembled by| n524
  n376 -->|Releases| n30
  n376 -->|Assembled by| n534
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
  n384 -->|Assembled by| n383
  n385 -->|Releases| n30
  n385 -->|Assembled by| n384
  n386 -->|Releases| n30
  n386 -->|Assembled by| n375
  n387 -->|Releases| n30
  n387 -->|Assembled by| n385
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
  n395 -->|Assembled by| n394
  n396 -->|Releases| n30
  n396 -->|Assembled by| n395
  n397 -->|Releases| n30
  n397 -->|Assembled by| n386
  n398 -->|Releases| n30
  n398 -->|Assembled by| n396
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
  n406 -->|Assembled by| n405
  n407 -->|Releases| n30
  n407 -->|Assembled by| n406
  n408 -->|Releases| n30
  n408 -->|Assembled by| n397
  n409 -->|Releases| n30
  n409 -->|Assembled by| n407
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
  n417 -->|Assembled by| n416
  n418 -->|Releases| n30
  n418 -->|Assembled by| n417
  n419 -->|Releases| n30
  n419 -->|Assembled by| n408
  n420 -->|Releases| n30
  n420 -->|Assembled by| n418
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
  n428 -->|Assembled by| n427
  n429 -->|Releases| n30
  n429 -->|Assembled by| n428
  n430 -->|Releases| n30
  n430 -->|Assembled by| n419
  n431 -->|Releases| n30
  n431 -->|Assembled by| n429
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
  n439 -->|Assembled by| n438
  n440 -->|Releases| n30
  n440 -->|Assembled by| n439
  n441 -->|Releases| n30
  n441 -->|Assembled by| n430
  n442 -->|Releases| n30
  n442 -->|Assembled by| n440
  n443 -->|Releases| n30
  n443 -->|Assembled by| n442
  n444 -->|Releases| n30
  n444 -->|Assembled by| n441
  n445 -->|Releases| n30
  n445 -->|Assembled by| n444
  n446 -->|Releases| n30
  n446 -->|Assembled by| n445
  n447 -->|Releases| n30
  n447 -->|Assembled by| n374
  n448 -->|Releases| n30
  n448 -->|Assembled by| n446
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
  n457 -->|Assembled by| n456
  n458 -->|Releases| n30
  n458 -->|Assembled by| n447
  n459 -->|Releases| n30
  n459 -->|Assembled by| n457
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
  n468 -->|Assembled by| n467
  n469 -->|Releases| n30
  n469 -->|Assembled by| n458
  n470 -->|Releases| n30
  n470 -->|Assembled by| n468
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
  n479 -->|Releases| n30
  n479 -->|Assembled by| n478
  n480 -->|Releases| n30
  n480 -->|Assembled by| n469
  n481 -->|Releases| n30
  n481 -->|Assembled by| n479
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
  n487 -->|Assembled by| n486
  n488 -->|Releases| n30
  n488 -->|Assembled by| n487
  n489 -->|Releases| n30
  n489 -->|Assembled by| n488
  n490 -->|Releases| n30
  n490 -->|Assembled by| n489
  n491 -->|Releases| n30
  n491 -->|Assembled by| n480
  n492 -->|Releases| n30
  n492 -->|Assembled by| n490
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
  n498 -->|Assembled by| n497
  n499 -->|Releases| n30
  n499 -->|Assembled by| n498
  n500 -->|Releases| n30
  n500 -->|Assembled by| n499
  n501 -->|Releases| n30
  n501 -->|Assembled by| n500
  n502 -->|Releases| n30
  n502 -->|Assembled by| n491
  n503 -->|Releases| n30
  n503 -->|Assembled by| n501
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
  n509 -->|Assembled by| n508
  n510 -->|Releases| n30
  n510 -->|Assembled by| n509
  n511 -->|Releases| n30
  n511 -->|Assembled by| n510
  n512 -->|Releases| n30
  n512 -->|Assembled by| n511
  n513 -->|Releases| n30
  n513 -->|Assembled by| n502
  n514 -->|Releases| n30
  n514 -->|Assembled by| n512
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
  n520 -->|Assembled by| n519
  n521 -->|Releases| n30
  n521 -->|Assembled by| n520
  n522 -->|Releases| n30
  n522 -->|Assembled by| n521
  n523 -->|Releases| n30
  n523 -->|Assembled by| n522
  n524 -->|Releases| n30
  n524 -->|Assembled by| n513
  n525 -->|Releases| n30
  n525 -->|Assembled by| n523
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
  n531 -->|Releases| n30
  n531 -->|Assembled by| n530
  n532 -->|Releases| n30
  n532 -->|Assembled by| n531
  n533 -->|Releases| n30
  n533 -->|Assembled by| n532
  n534 -->|Releases| n30
  n534 -->|Assembled by| n533
  n535 -->|In| n29
  n535 -->|Serves| n364
  n536 -->|In| n13
  n536 -->|In| n29
  n536 -->|Serves| n364
  n537 -->|In| n13
  n537 -->|In| n29
  n537 -->|Serves| n364
  n538 -->|Serves| n363
  n538 -->|Applied by| n23
  n539 -->|In| n13
  n539 -->|In| n29
  n539 -->|Serves| n364
  n540 -->|In| n13
  n540 -->|In| n29
  n540 -->|Serves| n364
  n541 -->|Serves| n364
  n541 -->|Applied by| n536
  n541 -->|Applied by| n537
  n541 -->|Applied by| n543
  n541 -->|Applied by| n542
  n541 -->|Applied by| n540
  n541 -->|Applied by| n539
  n541 -->|Applied by| n535
  n542 -->|In| n13
  n542 -->|In| n29
  n542 -->|Serves| n364
  n543 -->|In| n13
  n543 -->|In| n29
  n543 -->|Serves| n364
  n544 -->|Verifies| n560
  n544 -->|Verifies| n571
  n544 -->|In| n29
  n544 -->|Depends on| n569
  n544 -->|Depends on| n559
  n544 -->|Depends on| n238
  n545 -->|Verifies| n160
  n545 -->|Verifies| n698
  n545 -->|In| n29
  n545 -->|Depends on| n162
  n545 -->|Depends on| n20
  n545 -->|Depends on| n160
  n545 -->|Depends on| n3
  n545 -->|Depends on| n546
  n545 -->|Depends on| n238
  n547 -->|Verifies| n162
  n547 -->|Verifies| n191
  n547 -->|Verifies| n160
  n547 -->|Verifies| n698
  n547 -->|In| n29
  n547 -->|Depends on| n162
  n547 -->|Depends on| n20
  n547 -->|Depends on| n160
  n547 -->|Depends on| n129
  n547 -->|Depends on| n548
  n547 -->|Depends on| n238
  n549 -->|Verifies| n33
  n549 -->|Verifies| n162
  n549 -->|Verifies| n186
  n549 -->|In| n29
  n549 -->|Depends on| n33
  n549 -->|Depends on| n550
  n549 -->|Depends on| n162
  n549 -->|Depends on| n20
  n549 -->|Depends on| n3
  n549 -->|Depends on| n238
  n551 -->|Verifies| n162
  n551 -->|Verifies| n181
  n551 -->|Verifies| n186
  n551 -->|Verifies| n191
  n551 -->|Verifies| n171
  n551 -->|Verifies| n307
  n551 -->|Verifies| n320
  n551 -->|Verifies| n318
  n551 -->|Verifies| n288
  n551 -->|Verifies| n294
  n551 -->|Verifies| n277
  n551 -->|Verifies| n308
  n551 -->|In| n29
  n551 -->|Depends on| n162
  n551 -->|Depends on| n20
  n551 -->|Depends on| n3
  n551 -->|Depends on| n556
  n551 -->|Depends on| n238
  n552 -->|Verifies| n323
  n552 -->|Verifies| n39
  n552 -->|In| n29
  n552 -->|Depends on| n4
  n552 -->|Depends on| n39
  n552 -->|Depends on| n41
  n552 -->|Depends on| n238
  n553 -->|Verifies| n159
  n553 -->|Verifies| n260
  n553 -->|In| n29
  n553 -->|Depends on| n159
  n553 -->|Depends on| n260
  n553 -->|Depends on| n554
  n553 -->|Depends on| n238
  n555 -->|Verifies| n163
  n555 -->|Verifies| n170
  n555 -->|Verifies| n168
  n555 -->|Verifies| n183
  n555 -->|Verifies| n180
  n555 -->|In| n29
  n555 -->|Depends on| n163
  n555 -->|Depends on| n170
  n555 -->|Depends on| n168
  n555 -->|Depends on| n183
  n555 -->|Depends on| n180
  n555 -->|Depends on| n568
  n555 -->|Depends on| n238
  n557 -->|Amends| n556
  n560 -->|Implements| n569
  n560 -->|Depends on| n559
  n561 -->|Verifies| n110
  n561 -->|Verifies| n161
  n561 -->|Verifies| n189
  n561 -->|Verifies| n177
  n561 -->|Verifies| n176
  n561 -->|Verifies| n314
  n561 -->|In| n29
  n561 -->|Depends on| n110
  n561 -->|Depends on| n558
  n561 -->|Depends on| n132
  n561 -->|Depends on| n6
  n561 -->|Depends on| n18
  n561 -->|Depends on| n20
  n561 -->|Depends on| n136
  n561 -->|Depends on| n238
  n563 -->|Amends| n562
  n564 -->|Verifies| n160
  n564 -->|Verifies| n698
  n564 -->|In| n29
  n564 -->|Depends on| n162
  n564 -->|Depends on| n20
  n564 -->|Depends on| n160
  n564 -->|Depends on| n3
  n564 -->|Depends on| n562
  n564 -->|Depends on| n129
  n564 -->|Depends on| n238
  n566 -->|Verifies| n172
  n566 -->|In| n29
  n566 -->|Depends on| n172
  n566 -->|Depends on| n565
  n566 -->|Depends on| n238
  n567 -->|Verifies| n174
  n567 -->|In| n29
  n567 -->|Depends on| n174
  n567 -->|Depends on| n162
  n567 -->|Depends on| n20
  n567 -->|Depends on| n3
  n567 -->|Depends on| n238
  n570 -->|Chooses| n571
  n570 -->|Chooses| n560
  n570 -->|In| n29
  n571 -->|Implements| n569
  n571 -->|Depends on| n559
  n572 -->|Serves| n363
  n572 -->|Part of| n653
  n572 -->|Depends on| n20
  n572 -->|Depends on| n132
  n572 -->|Depends on| n136
  n572 -->|Depends on| n596
  n572 -->|Depends on| n587
  n572 -->|Depends on| n697
  n572 -->|Depends on| n639
  n573 -->|Verifies| n572
  n573 -->|In| n29
  n573 -->|Depends on| n572
  n573 -->|Depends on| n21
  n573 -->|Depends on| n136
  n573 -->|Depends on| n596
  n573 -->|Depends on| n574
  n573 -->|Depends on| n697
  n573 -->|Depends on| n238
  n575 -->|Serves| n363
  n575 -->|Part of| n653
  n575 -->|Depends on| n652
  n575 -->|Depends on| n601
  n575 -->|Depends on| n639
  n576 -->|Serves| n363
  n577 -->|Serves| n363
  n578 -->|In| n25
  n579 -->|In| n13
  n580 -->|Serves| n363
  n581 -->|Checks| n587
  n581 -->|Run by| n123
  n581 -->|Signed by| n605
  n582 -->|Checks| n587
  n582 -->|Run by| n100
  n582 -->|Signed by| n605
  n582 -->|Verifies| n269
  n582 -->|Verifies| n271
  n582 -->|Verifies| n270
  n582 -->|Verifies| n296
  n582 -->|Verifies| n297
  n582 -->|Verifies| n298
  n582 -->|Verifies| n315
  n582 -->|Verifies| n302
  n582 -->|Verifies| n301
  n582 -->|Verifies| n313
  n583 -->|Chooses| n621
  n583 -->|Chooses| n620
  n583 -->|In| n13
  n583 -->|In| n25
  n583 -->|Serves| n363
  n584 -->|In| n13
  n584 -->|Serves| n363
  n585 -->|Signed by| n605
  n586 -->|Serves| n363
  n587 -->|Produced by| n30
  n588 -->|Serves| n363
  n589 -->|Serves| n363
  n590 -->|Its obligations| n589
  n590 -->|Its obligations| n599
  n590 -->|Its obligations| n576
  n590 -->|Its obligations| n580
  n590 -->|Its obligations| n577
  n590 -->|Its obligations| n588
  n590 -->|Its obligations| n586
  n593 -->|Checks| n591
  n593 -->|Run by| n611
  n593 -->|Signed by| n605
  n595 -->|Serves| n363
  n597 -->|Ships| n651
  n597 -->|Requires| n600
  n597 -->|Requires| n625
  n597 -->|Requires| n598
  n597 -->|Programs assembled for| n13
  n597 -->|Follows the policy| n607
  n598 -->|Signed by| n605
  n599 -->|Serves| n363
  n600 -->|Signed by| n605
  n600 -->|Verifies| n616
  n602 -->|Amends| n601
  n603 -->|Amends| n601
  n604 -->|Amends| n601
  n604 -->|Replaces| n603
  n606 -->|Serves| n363
  n606 -->|Applied by| n624
  n607 -->|Its obligations| n589
  n607 -->|Its obligations| n577
  n608 -->|Ships| n587
  n608 -->|Ships| n591
  n608 -->|Requires| n585
  n608 -->|Deployed by| n92
  n608 -->|Programs assembled for| n13
  n608 -->|Follows the policy| n590
  n609 -->|Serves| n363
  n609 -->|Applied by| n623
  n609 -->|Applied by| n644
  n609 -->|Applied by| n648
  n609 -->|Applied by| n650
  n610 -->|Verifies| n611
  n610 -->|Verifies| n595
  n610 -->|In| n29
  n610 -->|Depends on| n611
  n610 -->|Depends on| n591
  n610 -->|Depends on| n595
  n610 -->|Depends on| n639
  n610 -->|Depends on| n594
  n610 -->|Depends on| n238
  n611 -->|Serves| n363
  n611 -->|Part of| n653
  n611 -->|Depends on| n591
  n611 -->|Depends on| n234
  n611 -->|Depends on| n595
  n611 -->|Depends on| n592
  n611 -->|Depends on| n639
  n612 -->|Verifies| n621
  n612 -->|Verifies| n620
  n612 -->|Verifies| n623
  n612 -->|In| n29
  n612 -->|Depends on| n642
  n612 -->|Depends on| n649
  n612 -->|Depends on| n652
  n612 -->|Depends on| n601
  n612 -->|Depends on| n629
  n612 -->|Depends on| n132
  n612 -->|Depends on| n136
  n612 -->|Depends on| n316
  n612 -->|Depends on| n238
  n613 -->|Verifies| n619
  n613 -->|In| n29
  n613 -->|Depends on| n652
  n613 -->|Depends on| n601
  n613 -->|Depends on| n132
  n613 -->|Depends on| n238
  n614 -->|In| n13
  n614 -->|In| n29
  n614 -->|Serves| n363
  n616 -->|Depends on| n615
  n617 -->|Serves| n363
  n617 -->|Applied by| n614
  n617 -->|Applied by| n618
  n618 -->|Chooses| n619
  n618 -->|In| n13
  n618 -->|Serves| n363
  n619 -->|Serves| n363
  n619 -->|Depends on| n652
  n619 -->|Depends on| n601
  n619 -->|Depends on| n132
  n620 -->|Serves| n363
  n620 -->|Depends on| n132
  n620 -->|Depends on| n134
  n620 -->|Depends on| n136
  n620 -->|Depends on| n137
  n620 -->|Depends on| n316
  n620 -->|Depends on| n629
  n621 -->|Serves| n363
  n621 -->|Depends on| n652
  n621 -->|Depends on| n601
  n621 -->|Depends on| n132
  n621 -->|Depends on| n629
  n622 -->|Chooses| n621
  n622 -->|Chooses| n620
  n622 -->|Chooses| n623
  n622 -->|Chooses| n619
  n622 -->|In| n29
  n623 -->|Serves| n363
  n623 -->|Depends on| n642
  n623 -->|Depends on| n649
  n623 -->|Depends on| n629
  n623 -->|Depends on| n132
  n623 -->|Depends on| n136
  n624 -->|In| n13
  n624 -->|In| n25
  n625 -->|Signed by| n605
  n627 -->|Runs elsewhere| n597
  n627 -->|Its writer's settings| n626
  n628 -->|Serves| n363
  n628 -->|Part of| n653
  n628 -->|Depends on| n652
  n628 -->|Depends on| n601
  n628 -->|Depends on| n639
  n630 -->|Amends| n629
  n631 -->|Amends| n629
  n631 -->|Replaces| n630
  n632 -->|Run by| n628
  n632 -->|Signed by| n605
  n634 -->|Requires| n632
  n634 -->|Deployed by| n575
  n634 -->|Programs assembled for| n13
  n634 -->|Follows the policy| n640
  n635 -->|In| n13
  n635 -->|In| n25
  n636 -->|Ships| n627
  n636 -->|Ships| n650
  n637 -->|In| n29
  n638 -->|In| n13
  n638 -->|In| n25
  n639 -->|Written in| n234
  n640 -->|Its obligations| n589
  n640 -->|Its obligations| n577
  n640 -->|Its obligations| n586
  n641 -->|Verifies| n628
  n641 -->|Verifies| n575
  n641 -->|In| n29
  n641 -->|Depends on| n628
  n641 -->|Depends on| n575
  n641 -->|Depends on| n652
  n641 -->|Depends on| n601
  n641 -->|Depends on| n633
  n641 -->|Depends on| n639
  n641 -->|Depends on| n238
  n643 -->|Its obligations| n577
  n644 -->|Chooses| n623
  n644 -->|In| n13
  n644 -->|Serves| n363
  n646 -->|Amends| n645
  n647 -->|Amends| n645
  n647 -->|Replaces| n646
  n648 -->|Ships| n642
  n648 -->|Programs assembled for| n13
  n648 -->|Follows the policy| n643
  n650 -->|Runs elsewhere| n648
  n650 -->|Its writer's settings| n645
  n650 -->|Makes available, once shipped| n642
  n653 -->|Deployed in| n13
  n654 -->|Chooses| n616
  n654 -->|In| n13
  n654 -->|In| n25
  n655 -->|In| n13
  n655 -->|In| n29
  n655 -->|Serves| n363
  n656 -->|In| n13
  n656 -->|Serves| n363
  n657 -->|Serves| n363
  n657 -->|Depends on| n132
  n657 -->|Depends on| n658
  n657 -->|Depends on| n6
  n657 -->|Depends on| n18
  n657 -->|Depends on| n228
  n659 -->|In| n29
  n659 -->|Serves| n363
  n660 -->|In| n13
  n660 -->|Serves| n363
  n661 -->|In| n13
  n661 -->|Serves| n363
  n663 -->|Serves| n363
  n663 -->|Depends on| n136
  n664 -->|Serves| n363
  n664 -->|Depends on| n132
  n664 -->|Depends on| n669
  n664 -->|Depends on| n6
  n664 -->|Depends on| n18
  n664 -->|Depends on| n9
  n664 -->|Depends on| n168
  n665 -->|In| n29
  n665 -->|Serves| n363
  n666 -->|Serves| n363
  n666 -->|Depends on| n136
  n666 -->|Depends on| n181
  n666 -->|Depends on| n132
  n666 -->|Depends on| n195
  n666 -->|Depends on| n6
  n666 -->|Depends on| n18
  n667 -->|Refines| n363
  n668 -->|Accepts| n667
  n676 -->|Serves| n363
  n676 -->|Depends on| n133
  n676 -->|Depends on| n231
  n680 -->|Written in| n234
  n681 -->|Serves| n363
  n681 -->|Applied by| n684
  n681 -->|Applied by| n26
  n682 -->|Serves| n363
  n682 -->|Applied by| n684
  n682 -->|Applied by| n676
  n682 -->|Applied by| n26
  n683 -->|In| n13
  n683 -->|In| n29
  n683 -->|Serves| n363
  n684 -->|Serves| n363
  n684 -->|Serves| n370
  n684 -->|Depends on| n26
  n684 -->|Depends on| n677
  n684 -->|Depends on| n680
  n684 -->|Depends on| n678
  n684 -->|Depends on| n679
  n684 -->|Depends on| n672
  n684 -->|Depends on| n6
  n684 -->|Depends on| n10
  n684 -->|Depends on| n24
  n684 -->|Depends on| n132
  n684 -->|Depends on| n18
  n684 -->|Depends on| n9
  n685 -->|Defined by| n688
  n685 -->|Read in| n691
  n685 -->|Depends on| n688
  n686 -->|Defined by| n688
  n686 -->|Read in| n691
  n686 -->|Depends on| n688
  n687 -->|Defined by| n688
  n687 -->|Read in| n691
  n687 -->|Depends on| n688
  n687 -->|Depends on| n691
  n689 -->|Defined by| n688
  n689 -->|Read in| n691
  n689 -->|Depends on| n688
  n689 -->|Depends on| n687
  n690 -->|Defined by| n688
  n690 -->|Read in| n691
  n690 -->|Depends on| n688
  n690 -->|Depends on| n694
  n690 -->|Depends on| n687
  n691 -->|Defined by| n688
  n691 -->|Read by| n684
  n691 -->|Uses| n247
  n692 -->|Serves| n363
  n692 -->|Depends on| n695
  n692 -->|Depends on| n688
  n692 -->|Depends on| n693
  n692 -->|Depends on| n231
  n696 -->|Serves| n363
  n696 -->|Depends on| n688
  n696 -->|Depends on| n694
  n696 -->|Depends on| n132
  n696 -->|Depends on| n686
  n696 -->|Depends on| n687
  n696 -->|Depends on| n689
  n696 -->|Depends on| n685
  n696 -->|Depends on| n690
  n696 -->|Depends on| n18
  n696 -->|Depends on| n19
  n696 -->|Depends on| n231
  n698 -->|Serves| n363
  n698 -->|Depends on| n129
  n698 -->|Depends on| n697
  n698 -->|Depends on| n135
  n698 -->|Depends on| n137
  n698 -->|Depends on| n18
  n698 -->|Depends on| n19
  n698 -->|Depends on| n231
  n23 -.->|Depends on| n19
  n675 -.->|Depends on| n677
  n603 -.-|Overlaps| n604
  n630 -.-|Overlaps| n631
  n646 -.-|Overlaps| n647
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n557,n563,n602,n603,n604,n630,n631,n646,n647 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
