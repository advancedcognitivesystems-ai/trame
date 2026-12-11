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
    n31["Type checking<br/><small>Port</small>"]:::neutral
    n32["TypeScript compiler<br/><small>Port</small>"]:::neutral
    n33["Write log<br/><small>Port</small>"]:::neutral
  end
  subgraph branches["Trame · Branches"]
    n34["How a branch is classed<br/><small>Function</small>"]:::held
    n35["The branches of code<br/><small>Decision</small>"]:::neutral
    n36["Which branches are refused<br/><small>Decision</small>"]:::neutral
    n37["The scenarios run each branch both ways<br/><small>Architecture decision</small>"]:::held
    n38["Which branches the scenarios run both ways<br/><small>Decision</small>"]:::neutral
    n39["Every branch is classed by what decides it<br/><small>Architecture decision</small>"]:::held
    n40["A sample of two ways<br/><small>Function</small>"]:::held
    n41["The limit of the sample of two ways<br/><small>Decision</small>"]:::neutral
    n42["Where the sample's branch is<br/><small>Decision</small>"]:::neutral
    n43["What a dependency brings a branch<br/><small>Decision</small>"]:::neutral
  end
  subgraph browser["Trame · The page in a browser"]
    n44["Trame's page, assembled<br/><small>Architecture decision</small>"]:::unknown
    n45["The browser runs the page<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph command-scenarios["Trame · Scenarios of the commands"]
    n46["An adoption recorded<br/><small>Scenario</small>"]:::held
    n47["What an adoption is checked with<br/><small>Decision</small>"]:::neutral
    n48["An advance, in memory<br/><small>Scenario</small>"]:::held
    n49["What the engines an advance starts answer in a scenario<br/><small>Decision</small>"]:::neutral
    n50["What an amendment is checked with<br/><small>Decision</small>"]:::neutral
    n51["What the example is assembled for<br/><small>Decision</small>"]:::neutral
    n52["A body is read and checked<br/><small>Scenario</small>"]:::held
    n53["Bodies the reader is given<br/><small>Decision</small>"]:::neutral
    n54["The command line<br/><small>Scenario</small>"]:::held
    n55["A component assembled<br/><small>Scenario</small>"]:::held
    n56["A component run<br/><small>Scenario</small>"]:::held
    n57["Declarations published<br/><small>Scenario</small>"]:::held
    n58["The doctor<br/><small>Scenario</small>"]:::held
    n59["The engine's API<br/><small>Scenario</small>"]:::held
    n60["Evidence brought back<br/><small>Scenario</small>"]:::held
    n61["Evidence given for someone<br/><small>Scenario</small>"]:::held
    n62["An example's output written again<br/><small>Scenario</small>"]:::held
    n63["The examples of a project, met<br/><small>Scenario</small>"]:::held
    n64["A library carries kinds<br/><small>Scenario</small>"]:::held
    n65["The laws, tested by their command<br/><small>Scenario</small>"]:::held
    n66["A command of a library the project chooses<br/><small>Scenario</small>"]:::held
    n67["A library released<br/><small>Scenario</small>"]:::held
    n68["The manifest written<br/><small>Scenario</small>"]:::held
    n69["Measured on demand<br/><small>Scenario</small>"]:::held
    n70["Who a measure is recorded for<br/><small>Decision</small>"]:::neutral
    n71["The packages audited<br/><small>Scenario</small>"]:::held
    n72["The packages upgraded<br/><small>Scenario</small>"]:::held
    n73["The example's page, as it assembles it<br/><small>Scenario</small>"]:::held
    n74["The page delivered<br/><small>Scenario</small>"]:::held
    n75["Who a program is given, in the scenarios<br/><small>Decision</small>"]:::neutral
    n76["A program given the person who ships<br/><small>Scenario</small>"]:::held
    n77["A command of the project<br/><small>Scenario</small>"]:::held
    n78["A project repaired<br/><small>Scenario</small>"]:::held
    n79["What the scenarios ask of those projects<br/><small>Decision</small>"]:::neutral
    n80["A project started<br/><small>Scenario</small>"]:::held
    n81["A published value changed<br/><small>Scenario</small>"]:::held
    n82["The registry filled<br/><small>Scenario</small>"]:::held
    n83["Declarations rewritten<br/><small>Decision</small>"]:::neutral
    n84["What a program run in a scenario answers<br/><small>Decision</small>"]:::neutral
    n85["The projects of the repository the scenarios enter<br/><small>Decision</small>"]:::neutral
    n86["Shipments run, evidence given<br/><small>Scenario</small>"]:::held
    n87["Stages shipped in order<br/><small>Scenario</small>"]:::held
    n88["A Terraform module is checked<br/><small>Scenario</small>"]:::held
    n89["Terraform modules to check<br/><small>Decision</small>"]:::neutral
    n90["A value amended<br/><small>Scenario</small>"]:::held
    n91["Views asked of the example<br/><small>Decision</small>"]:::neutral
  end
  subgraph commands["Trame · Commands"]
    n92["The add-ons of a command the engine keeps<br/><small>Function</small>"]:::held
    n93["Advance<br/><small>Entry point</small>"]:::held
    n94["Amend<br/><small>Entry point</small>"]:::held
    n95["An amendment prepared<br/><small>Function</small>"]:::held
    n96["Assemble a component<br/><small>Entry point</small>"]:::held
    n97["Assembler<br/><small>Function</small>"]:::held
    n98["Audit the packages<br/><small>Entry point</small>"]:::held
    n99["A command of the project, or a view<br/><small>Entry point</small>"]:::held
    n100["Deliver<br/><small>Entry point</small>"]:::held
    n101["Ask the machine<br/><small>Entry point</small>"]:::held
    n102["Evidence brought back<br/><small>Function</small>"]:::held
    n103["Evidence given<br/><small>Function</small>"]:::held
    n104["How the evidence a command writes is sealed<br/><small>Function</small>"]:::held
    n105["Rewriting an example<br/><small>Function</small>"]:::held
    n106["Examples<br/><small>Entry point</small>"]:::held
    n107["Help<br/><small>Entry point</small>"]:::held
    n108["Start a project<br/><small>Entry point</small>"]:::held
    n109["Measure what the scenarios run<br/><small>Entry point</small>"]:::held
    n110["What the scenarios run is measured on demand, and kept as evidence<br/><small>Architecture decision</small>"]:::held
    n111["Preparation<br/><small>Function</small>"]:::held
    n112["What a person may do to a project, through the API<br/><small>Function</small>"]:::held
    n113["The project's commands<br/><small>Function</small>"]:::held
    n114["The project's page<br/><small>Function</small>"]:::held
    n115["Publish<br/><small>Entry point</small>"]:::held
    n116["Record evidence<br/><small>Entry point</small>"]:::held
    n117["A module of references<br/><small>Function</small>"]:::held
    n118["Fill the registry<br/><small>Entry point</small>"]:::held
    n119["Release a version<br/><small>Entry point</small>"]:::held
    n120["Render a view<br/><small>Function</small>"]:::held
    n121["Run a component<br/><small>Entry point</small>"]:::held
    n122["Ship<br/><small>Entry point</small>"]:::held
    n123["What a project takes, written<br/><small>Function</small>"]:::held
    n124["Test the laws<br/><small>Entry point</small>"]:::held
    n125["Upgrade<br/><small>Entry point</small>"]:::held
    n126["Write the manifest<br/><small>Entry point</small>"]:::held
  end
  subgraph conventions["Trame · Conventions"]
    n127["How an amendment is named<br/><small>Decision</small>"]:::neutral
    n128["Default rank<br/><small>Decision</small>"]:::neutral
    n129["Documentation comment<br/><small>Decision</small>"]:::neutral
    n130["The frozen API<br/><small>Standard</small>"]:::neutral
    n131["The commands the engine keeps<br/><small>Decision</small>"]:::neutral
    n132["The language's names<br/><small>Decision</small>"]:::neutral
    n133["Project layout<br/><small>Decision</small>"]:::neutral
    n134["The prelude's public API<br/><small>Decision</small>"]:::neutral
    n135["How a project starts<br/><small>Decision</small>"]:::neutral
    n136["Names of steps<br/><small>Decision</small>"]:::neutral
    n137["Trame's commands<br/><small>Standard</small>"]:::neutral
    n138["Trame's environment<br/><small>Standard</small>"]:::neutral
    n139["Order of the view groups<br/><small>Decision</small>"]:::neutral
    n140["What a project takes<br/><small>Decision</small>"]:::neutral
  end
  subgraph delivery["Trame · Delivery"]
    n141["How a bundle is led<br/><small>Decision</small>"]:::neutral
    n142["Style of a delivered page<br/><small>Syntax element</small>"]:::held
    n143["The names a bundle is led by<br/><small>Function</small>"]:::held
  end
  subgraph doctor["Trame · Doctor"]
    n144["Asking<br/><small>Function</small>"]:::held
    n145["The clock gives the day<br/><small>Implementation</small>"]:::held
    n146["What the doctor writes, runs and waits for<br/><small>Decision</small>"]:::neutral
    n147["What the engine needs of the machine<br/><small>Port</small>"]:::neutral
    n148["What the engine asks the machine<br/><small>Technical choice</small>"]:::held
    n149["A file written is read back<br/><small>Implementation</small>"]:::held
    n150["The installer installs what a manifest names and writes its lockfile<br/><small>Implementation</small>"]:::held
    n151["A program runs with the engine's loader, and prints what it says<br/><small>Implementation</small>"]:::held
    n152["The registry answers about the packages<br/><small>Implementation</small>"]:::held
    n153["A run is kept, and given back until a file it read changes<br/><small>Implementation</small>"]:::held
    n154["A server listens on a port the system gives<br/><small>Implementation</small>"]:::held
    n155["The time passes<br/><small>Implementation</small>"]:::held
    n156["A directory copied is the same as the original<br/><small>Implementation</small>"]:::held
  end
  subgraph documents["Trame · Documents"]
    n157["Documents written in the library's language<br/><small>Technical choice</small>"]:::held
    n158["Settings of the documents<br/><small>Decision</small>"]:::neutral
    n159["The punctuation is the language's<br/><small>Architecture decision</small>"]:::held
    n160["Visible text<br/><small>Function</small>"]:::held
  end
  subgraph engine["Trame · Engine"]
    n161["Assembly<br/><small>Function</small>"]:::held
    n162["Compilation API<br/><small>Function</small>"]:::held
    n163["Compiler<br/><small>Function</small>"]:::held
    n164["Cycles<br/><small>Function</small>"]:::held
    n165["Date bundle<br/><small>Function</small>"]:::held
    n166["Files an editor leaves<br/><small>Decision</small>"]:::neutral
    n167["The fingerprint of an engine<br/><small>Function</small>"]:::held
    n168["Length of a fingerprint<br/><small>Decision</small>"]:::neutral
    n169["Fingerprints<br/><small>Function</small>"]:::held
    n170["A measure in a fresh process<br/><small>Function</small>"]:::held
    n171["Pseudo-random generator<br/><small>Function</small>"]:::held
    n172["Graph<br/><small>Function</small>"]:::held
    n173["Judged harder<br/><small>Function</small>"]:::held
    n174["What tells a project's runs apart<br/><small>Decision</small>"]:::neutral
    n175["Laws<br/><small>Function</small>"]:::held
    n176["The laws are requirements<br/><small>Architecture decision</small>"]:::held
    n177["Lock<br/><small>Function</small>"]:::held
    n178["Machine outputs<br/><small>Function</small>"]:::held
    n179["The days of history a page offers<br/><small>Decision</small>"]:::neutral
    n180["Payload<br/><small>Function</small>"]:::held
    n181["Positions<br/><small>Function</small>"]:::held
    n182["Project<br/><small>Function</small>"]:::held
    n183["The runs of a project<br/><small>Function</small>"]:::held
    n184["References<br/><small>Function</small>"]:::held
    n185["The engine started again<br/><small>Function</small>"]:::held
    n186["A shipment's pipeline<br/><small>Function</small>"]:::held
    n187["Static reading<br/><small>Function</small>"]:::held
    n188["The language receives the graph's values<br/><small>Architecture decision</small>"]:::held
    n189["Options of the static reading<br/><small>Decision</small>"]:::neutral
    n190["Views<br/><small>Function</small>"]:::held
    n191["Watching a project<br/><small>Function</small>"]:::held
    n192["Wiring<br/><small>Function</small>"]:::held
  end
  subgraph generations["Trame · Generations"]
    n193["Accept a candidate<br/><small>Requirement</small>"]:::held
    n194["What a candidate needs to be accepted<br/><small>Acceptance criteria</small>"]:::held
    n195["What an advance assembles<br/><small>Decision</small>"]:::neutral
    n196["The engine a project runs<br/><small>Decision</small>"]:::neutral
    n197["Generations that share the language<br/><small>Decision</small>"]:::neutral
    n198["Records of the releases<br/><small>Function</small>"]:::held
    n199["Releases of the engine<br/><small>Decision</small>"]:::neutral
  end
  subgraph languages["Trame · Languages"]
    n200["Drivers<br/><small>Function</small>"]:::held
    n201["What a writer writes is read back before it is written<br/><small>Architecture decision</small>"]:::held
  end
  subgraph laws["Trame · Laws"]
    n202["Answers without crashing<br/><small>Requirement</small>"]:::held
    n203["Criteria of the answers without crashing<br/><small>Acceptance criteria</small>"]:::held
    n204["A blocking hole has an owner<br/><small>Requirement</small>"]:::held
    n205["Criteria of the owner of a blocking hole<br/><small>Acceptance criteria</small>"]:::held
    n206["The resolution returns only what it is given<br/><small>Requirement</small>"]:::held
    n207["Criteria of the closed resolution<br/><small>Acceptance criteria</small>"]:::held
    n208["Complete declaration<br/><small>Requirement</small>"]:::held
    n209["Criteria of the complete declaration<br/><small>Acceptance criteria</small>"]:::held
    n210["Complete declaration of a view<br/><small>Requirement</small>"]:::held
    n211["Criteria of the declaration of a view<br/><small>Acceptance criteria</small>"]:::held
    n212["A hole says what is wrong by its code<br/><small>Requirement</small>"]:::held
    n213["Criteria of the code of a hole<br/><small>Acceptance criteria</small>"]:::held
    n214["Produces only the intermediate format<br/><small>Requirement</small>"]:::held
    n215["Criteria of the intermediate format<br/><small>Acceptance criteria</small>"]:::held
    n216["The resolution does not depend on the order<br/><small>Requirement</small>"]:::held
    n217["Criteria of the resolution in any order<br/><small>Acceptance criteria</small>"]:::held
    n218["Same input, same answer<br/><small>Requirement</small>"]:::held
    n219["Criteria of the same answer<br/><small>Acceptance criteria</small>"]:::held
    n220["Kinds and views that can be trusted<br/><small>Goal</small>"]:::neutral
    n221["Without evidence, the status is unknown<br/><small>Requirement</small>"]:::held
    n222["Criteria of the status without evidence<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph libraries["Trame · Libraries"]
    n223["What belongs to a library<br/><small>Requirement</small>"]:::held
    n224["Criteria of what belongs to a library<br/><small>Acceptance criteria</small>"]:::held
    n225["Names of a library's releases<br/><small>Decision</small>"]:::neutral
    n226["A release is settled<br/><small>Requirement</small>"]:::held
    n227["Criteria of a settled release<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph messages["Trame · Messages"]
    n228["Messages of an advance<br/><small>Message catalog</small>"]:::neutral
    n229["Messages of the commands<br/><small>Message catalog</small>"]:::neutral
    n230["Messages of the compiler<br/><small>Message catalog</small>"]:::neutral
    n231["A catalog counts in its language<br/><small>Architecture decision</small>"]:::held
    n232["Messages of the drivers<br/><small>Message catalog</small>"]:::neutral
    n233["Words of Trame's views<br/><small>Message catalog</small>"]:::neutral
    n234["Words of the kinds<br/><small>Message catalog</small>"]:::neutral
    n235["Language<br/><small>Decision</small>"]:::neutral
    n236["Messages of the laws<br/><small>Message catalog</small>"]:::neutral
    n237["Messages of the outputs<br/><small>Message catalog</small>"]:::neutral
    n238["Messages of the platform<br/><small>Message catalog</small>"]:::neutral
    n239["Messages of the scenarios<br/><small>Message catalog</small>"]:::neutral
    n240["Messages of the views<br/><small>Message catalog</small>"]:::neutral
    n241["Words of the views<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Trame · Packages"]
    n242["Grammar of Bash<br/><small>Package</small>"]:::unknown
    n243["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n244["Grammar of CSS<br/><small>Package</small>"]:::held
    n245["The renderers of documents<br/><small>Package</small>"]:::neutral
    n246["esbuild<br/><small>Package</small>"]:::held
    n247["The commands every project runs<br/><small>Package</small>"]:::neutral
    n248["Grammar of HCL<br/><small>Package</small>"]:::held
    n249["Grammar of HTML<br/><small>Package</small>"]:::held
    n250["The judgment<br/><small>Package</small>"]:::neutral
    n251["The questions of the machine<br/><small>Package</small>"]:::neutral
    n252["Types of Node.js<br/><small>Package</small>"]:::held
    n253["npm's lockfile<br/><small>Standard</small>"]:::neutral
    n254["Audit of the packages<br/><small>Decision</small>"]:::neutral
    n255["The people of the repository<br/><small>Package</small>"]:::neutral
    n256["The signatures<br/><small>Package</small>"]:::neutral
    n257["The standard library<br/><small>Package</small>"]:::neutral
    n258["tsx<br/><small>Package</small>"]:::held
    n259["Grammar of TypeScript<br/><small>Package</small>"]:::held
    n260["TypeScript<br/><small>Package</small>"]:::held
    n261["Order of versions<br/><small>Function</small>"]:::held
    n262["web-tree-sitter<br/><small>Package</small>"]:::held
    n263["Grammar of YAML<br/><small>Package</small>"]:::unknown
  end
  subgraph page["Trame · The page"]
    n264["Bundle of the page<br/><small>Decision</small>"]:::neutral
    n265["How the engine makes a page<br/><small>Technical choice</small>"]:::held
    n266["The page's program<br/><small>Decision</small>"]:::neutral
    n267["The page is the library's<br/><small>Architecture decision</small>"]:::held
  end
  subgraph platform["Trame · Platform"]
    n268["Amendments go in the sources<br/><small>Technical choice</small>"]:::held
    n269["Checked by TypeScript 6<br/><small>Implementation</small>"]:::unknown
    n270["The TypeScript compiler reads the declarations<br/><small>Technical choice</small>"]:::unknown
    n271["System files, for reading<br/><small>Implementation</small>"]:::unknown
    n272["Trees on disk<br/><small>Implementation</small>"]:::unknown
    n273["System files, for writing<br/><small>Implementation</small>"]:::unknown
    n274["Each origin its source<br/><small>Technical choice</small>"]:::held
    n275["Where the engine's own files are<br/><small>Decision</small>"]:::neutral
    n276["The engine's own files sit beside its code<br/><small>Technical choice</small>"]:::held
    n277["esbuild<br/><small>Implementation</small>"]:::unknown
    n278["esbuild bundles the page's program<br/><small>Technical choice</small>"]:::unknown
    n279["Example process<br/><small>Function</small>"]:::held
    n280["Example project<br/><small>Decision</small>"]:::neutral
    n281["Scenarios write in memory, over the disk<br/><small>Technical choice</small>"]:::held
    n282["Scenarios run in memory<br/><small>Technical choice</small>"]:::held
    n283["Amendments in place<br/><small>Implementation</small>"]:::held
    n284["Lines shown on an exit in test<br/><small>Decision</small>"]:::neutral
    n285["Packages by their local path<br/><small>Implementation</small>"]:::held
    n286["Packages from the local registry<br/><small>Implementation</small>"]:::held
    n287["Where the local registry is<br/><small>Decision</small>"]:::neutral
    n288["What the scenarios run is measured by V8<br/><small>Technical choice</small>"]:::held
    n289["What the scenarios run is measured by V8<br/><small>Architecture decision</small>"]:::held
    n290["Files in memory, over the disk<br/><small>Implementation</small>"]:::held
    n291["Temporary directories in memory<br/><small>Decision</small>"]:::neutral
    n292["Terminal in memory<br/><small>Function</small>"]:::held
    n293["Command line<br/><small>Implementation</small>"]:::held
    n294["SHA-256 hashes<br/><small>Implementation</small>"]:::held
    n295["On a machine, Node.js reads, writes and runs<br/><small>Technical choice</small>"]:::unknown
    n296["Node paths<br/><small>Implementation</small>"]:::held
    n297["NodePlatform<br/><small>Technical choice</small>"]:::held
    n298["Node process<br/><small>Implementation</small>"]:::unknown
    n299["Node programs<br/><small>Implementation</small>"]:::unknown
    n300["Node terminal<br/><small>Implementation</small>"]:::unknown
    n301["No installer in test<br/><small>Implementation</small>"]:::held
    n302["No registry in test<br/><small>Function</small>"]:::held
    n303["npm installs<br/><small>Implementation</small>"]:::unknown
    n304["npm's reports<br/><small>Implementation</small>"]:::unknown
    n305["The sources of the origins are chosen<br/><small>Architecture decision</small>"]:::held
    n306["The sources of each origin<br/><small>Port</small>"]:::neutral
    n307["Packages by their origin<br/><small>Implementation</small>"]:::held
    n308["Each package comes from where its reference says<br/><small>Technical choice</small>"]:::held
    n309["TypeScript compiler<br/><small>Implementation</small>"]:::held
    n310["Results kept in the process<br/><small>Implementation</small>"]:::held
    n311["A run is kept while what it reads is as it was<br/><small>Technical choice</small>"]:::held
    n312["Runs kept in the process<br/><small>Implementation</small>"]:::held
    n313["In the scenarios, runs are kept in the process<br/><small>Technical choice</small>"]:::held
    n314["On a machine, runs are kept on disk<br/><small>Technical choice</small>"]:::unknown
    n315["Runs kept on disk<br/><small>Implementation</small>"]:::unknown
    n316["Stopped clock<br/><small>Function</small>"]:::held
    n317["System clock<br/><small>Implementation</small>"]:::unknown
    n318["Day of the scenarios<br/><small>Decision</small>"]:::neutral
    n319["Time of the scenarios<br/><small>Decision</small>"]:::neutral
    n320["Trame's prelude<br/><small>Implementation</small>"]:::held
    n321["tree-sitter reads the bodies<br/><small>Technical choice</small>"]:::unknown
    n322["tsx loader<br/><small>Implementation</small>"]:::held
    n323["tsx runs TypeScript<br/><small>Technical choice</small>"]:::held
    n324["Runner of TypeScript<br/><small>Decision</small>"]:::neutral
    n325["V8's coverage<br/><small>Implementation</small>"]:::held
    n326["tree-sitter in WebAssembly<br/><small>Implementation</small>"]:::unknown
  end
  subgraph principles["Trame · Principles"]
    n327["Who acts is declared<br/><small>Architecture decision</small>"]:::held
    n328["An amendment sits beside the value it changes<br/><small>Architecture decision</small>"]:::held
    n329["A change to a node is a claim<br/><small>Architecture decision</small>"]:::held
    n330["Trame runs the commands libraries offer<br/><small>Architecture decision</small>"]:::unknown
    n331["The data a product carries is a dataset<br/><small>Architecture decision</small>"]:::held
    n332["A product is delivered by a node of the graph<br/><small>Architecture decision</small>"]:::held
    n333["The engine: a graph like any product's<br/><small>Architecture decision</small>"]:::held
    n334["The engine is a provider, for Trame too<br/><small>Architecture decision</small>"]:::unknown
    n335["Every choice is a strategy of its domain<br/><small>Architecture decision</small>"]:::held
    n336["A literal in a body is an error<br/><small>Architecture decision</small>"]:::held
    n337["Evidence is sealed as its project chooses<br/><small>Architecture decision</small>"]:::unknown
    n338["Generations: frozen engines<br/><small>Architecture decision</small>"]:::held
    n339["The graph is written in TypeScript<br/><small>Architecture decision</small>"]:::held
    n340["The graph: the description of a product<br/><small>Architecture decision</small>"]:::held
    n341["The source carries the history<br/><small>Architecture decision</small>"]:::held
    n342["A key is made of its parts<br/><small>Architecture decision</small>"]:::held
    n343["A library is a Trame project, imported by path<br/><small>Architecture decision</small>"]:::held
    n344["A library is imported by its name<br/><small>Architecture decision</small>"]:::held
    n345["Every question of the machine is an add-on<br/><small>Architecture decision</small>"]:::unknown
    n346["Code holds no hidden decision<br/><small>Architecture decision</small>"]:::held
    n347["The prelude and the compiler know no kind of node<br/><small>Architecture decision</small>"]:::held
    n348["A literal in a kind or a view is an error<br/><small>Architecture decision</small>"]:::held
    n349["One output for each reader<br/><small>Architecture decision</small>"]:::held
    n350["The traversal API is the only way to read the graph<br/><small>Architecture decision</small>"]:::held
    n351["A package is used by its name<br/><small>Architecture decision</small>"]:::held
    n352["What a command does is played in memory first<br/><small>Architecture decision</small>"]:::held
    n353["The prelude: the runtime of the language<br/><small>Architecture decision</small>"]:::held
    n354["A run is kept while what it reads is as it was<br/><small>Architecture decision</small>"]:::unknown
    n355["Trame's SDLC runs with std's tooling<br/><small>Architecture decision</small>"]:::unknown
    n356["A version ships through the graph<br/><small>Architecture decision</small>"]:::unknown
    n357["A technology is chosen in one node<br/><small>Architecture decision</small>"]:::unknown
    n358["Trame builds Trame<br/><small>Architecture decision</small>"]:::held
    n359["An undecided value blocks; it does not crash<br/><small>Architecture decision</small>"]:::held
    n360["Without evidence, a status is unknown<br/><small>Architecture decision</small>"]:::held
    n361["Kinds and views: the vocabulary, as reviewed files<br/><small>Architecture decision</small>"]:::held
    n362["The words are in catalogs<br/><small>Architecture decision</small>"]:::held
  end
  subgraph product["Trame · Product"]
    n363["Candidate dates<br/><small>Decision</small>"]:::neutral
    n364["Claim sets<br/><small>Decision</small>"]:::neutral
    n365["A specification that runs<br/><small>Goal</small>"]:::neutral
    n366["A technology is changed in one node<br/><small>Goal</small>"]:::neutral
    n367["Nodes drawn per kind<br/><small>Decision</small>"]:::neutral
    n368["Owners drawn at random<br/><small>Decision</small>"]:::neutral
    n369["Values drawn by the laws<br/><small>Decision</small>"]:::neutral
    n370["Sort problems by severity<br/><small>Requirement</small>"]:::held
    n371["Criteria of the sort by severity<br/><small>Acceptance criteria</small>"]:::held
    n372["A single source of truth<br/><small>Goal</small>"]:::neutral
    n373["Every choice is a strategy of its domain<br/><small>Goal</small>"]:::neutral
    n374["Values drawn by the laws of a structure<br/><small>Decision</small>"]:::neutral
    n375["What is generic is written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Trame · Releases"]
    n376["Generation 1<br/><small>Release</small>"]:::neutral
    n377["Generation 10<br/><small>Release</small>"]:::neutral
    n378["Generation 100<br/><small>Release</small>"]:::neutral
    n379["Generation 101<br/><small>Release</small>"]:::neutral
    n380["Generation 102<br/><small>Release</small>"]:::neutral
    n381["Generation 103<br/><small>Release</small>"]:::neutral
    n382["Generation 104<br/><small>Release</small>"]:::neutral
    n383["Generation 105<br/><small>Release</small>"]:::neutral
    n384["Generation 106<br/><small>Release</small>"]:::neutral
    n385["Generation 107<br/><small>Release</small>"]:::neutral
    n386["Generation 108<br/><small>Release</small>"]:::neutral
    n387["Generation 109<br/><small>Release</small>"]:::neutral
    n388["Generation 11<br/><small>Release</small>"]:::neutral
    n389["Generation 110<br/><small>Release</small>"]:::neutral
    n390["Generation 111<br/><small>Release</small>"]:::neutral
    n391["Generation 112<br/><small>Release</small>"]:::neutral
    n392["Generation 113<br/><small>Release</small>"]:::neutral
    n393["Generation 114<br/><small>Release</small>"]:::neutral
    n394["Generation 115<br/><small>Release</small>"]:::neutral
    n395["Generation 116<br/><small>Release</small>"]:::neutral
    n396["Generation 117<br/><small>Release</small>"]:::neutral
    n397["Generation 118<br/><small>Release</small>"]:::neutral
    n398["Generation 119<br/><small>Release</small>"]:::neutral
    n399["Generation 12<br/><small>Release</small>"]:::neutral
    n400["Generation 120<br/><small>Release</small>"]:::neutral
    n401["Generation 121<br/><small>Release</small>"]:::neutral
    n402["Generation 122<br/><small>Release</small>"]:::neutral
    n403["Generation 123<br/><small>Release</small>"]:::neutral
    n404["Generation 124<br/><small>Release</small>"]:::neutral
    n405["Generation 125<br/><small>Release</small>"]:::neutral
    n406["Generation 126<br/><small>Release</small>"]:::neutral
    n407["Generation 127<br/><small>Release</small>"]:::neutral
    n408["Generation 128<br/><small>Release</small>"]:::neutral
    n409["Generation 129<br/><small>Release</small>"]:::neutral
    n410["Generation 13<br/><small>Release</small>"]:::neutral
    n411["Generation 130<br/><small>Release</small>"]:::neutral
    n412["Generation 131<br/><small>Release</small>"]:::neutral
    n413["Generation 132<br/><small>Release</small>"]:::neutral
    n414["Generation 133<br/><small>Release</small>"]:::neutral
    n415["Generation 134<br/><small>Release</small>"]:::neutral
    n416["Generation 135<br/><small>Release</small>"]:::neutral
    n417["Generation 136<br/><small>Release</small>"]:::neutral
    n418["Generation 137<br/><small>Release</small>"]:::neutral
    n419["Generation 138<br/><small>Release</small>"]:::neutral
    n420["Generation 139<br/><small>Release</small>"]:::neutral
    n421["Generation 14<br/><small>Release</small>"]:::neutral
    n422["Generation 140<br/><small>Release</small>"]:::neutral
    n423["Generation 141<br/><small>Release</small>"]:::neutral
    n424["Generation 142<br/><small>Release</small>"]:::neutral
    n425["Generation 143<br/><small>Release</small>"]:::neutral
    n426["Generation 144<br/><small>Release</small>"]:::neutral
    n427["Generation 145<br/><small>Release</small>"]:::neutral
    n428["Generation 146<br/><small>Release</small>"]:::neutral
    n429["Generation 147<br/><small>Release</small>"]:::neutral
    n430["Generation 148<br/><small>Release</small>"]:::neutral
    n431["Generation 149<br/><small>Release</small>"]:::neutral
    n432["Generation 15<br/><small>Release</small>"]:::neutral
    n433["Generation 150<br/><small>Release</small>"]:::neutral
    n434["Generation 151<br/><small>Release</small>"]:::neutral
    n435["Generation 152<br/><small>Release</small>"]:::neutral
    n436["Generation 153<br/><small>Release</small>"]:::neutral
    n437["Generation 154<br/><small>Release</small>"]:::neutral
    n438["Generation 155<br/><small>Release</small>"]:::neutral
    n439["Generation 156<br/><small>Release</small>"]:::neutral
    n440["Generation 157<br/><small>Release</small>"]:::neutral
    n441["Generation 158<br/><small>Release</small>"]:::neutral
    n442["Generation 159<br/><small>Release</small>"]:::neutral
    n443["Generation 16<br/><small>Release</small>"]:::neutral
    n444["Generation 160<br/><small>Release</small>"]:::neutral
    n445["Generation 161<br/><small>Release</small>"]:::neutral
    n446["Generation 17<br/><small>Release</small>"]:::neutral
    n447["Generation 18<br/><small>Release</small>"]:::neutral
    n448["Generation 19<br/><small>Release</small>"]:::neutral
    n449["Generation 2<br/><small>Release</small>"]:::neutral
    n450["Generation 20<br/><small>Release</small>"]:::neutral
    n451["Generation 21<br/><small>Release</small>"]:::neutral
    n452["Generation 22<br/><small>Release</small>"]:::neutral
    n453["Generation 23<br/><small>Release</small>"]:::neutral
    n454["Generation 24<br/><small>Release</small>"]:::neutral
    n455["Generation 25<br/><small>Release</small>"]:::neutral
    n456["Generation 26<br/><small>Release</small>"]:::neutral
    n457["Generation 27<br/><small>Release</small>"]:::neutral
    n458["Generation 28<br/><small>Release</small>"]:::neutral
    n459["Generation 29<br/><small>Release</small>"]:::neutral
    n460["Generation 3<br/><small>Release</small>"]:::neutral
    n461["Generation 30<br/><small>Release</small>"]:::neutral
    n462["Generation 31<br/><small>Release</small>"]:::neutral
    n463["Generation 32<br/><small>Release</small>"]:::neutral
    n464["Generation 33<br/><small>Release</small>"]:::neutral
    n465["Generation 34<br/><small>Release</small>"]:::neutral
    n466["Generation 35<br/><small>Release</small>"]:::neutral
    n467["Generation 36<br/><small>Release</small>"]:::neutral
    n468["Generation 37<br/><small>Release</small>"]:::neutral
    n469["Generation 38<br/><small>Release</small>"]:::neutral
    n470["Generation 39<br/><small>Release</small>"]:::neutral
    n471["Generation 4<br/><small>Release</small>"]:::neutral
    n472["Generation 40<br/><small>Release</small>"]:::neutral
    n473["Generation 41<br/><small>Release</small>"]:::neutral
    n474["Generation 42<br/><small>Release</small>"]:::neutral
    n475["Generation 43<br/><small>Release</small>"]:::neutral
    n476["Generation 44<br/><small>Release</small>"]:::neutral
    n477["Generation 45<br/><small>Release</small>"]:::neutral
    n478["Generation 46<br/><small>Release</small>"]:::neutral
    n479["Generation 47<br/><small>Release</small>"]:::neutral
    n480["Generation 48<br/><small>Release</small>"]:::neutral
    n481["Generation 49<br/><small>Release</small>"]:::neutral
    n482["Generation 5<br/><small>Release</small>"]:::neutral
    n483["Generation 50<br/><small>Release</small>"]:::neutral
    n484["Generation 51<br/><small>Release</small>"]:::neutral
    n485["Generation 52<br/><small>Release</small>"]:::neutral
    n486["Generation 53<br/><small>Release</small>"]:::neutral
    n487["Generation 54<br/><small>Release</small>"]:::neutral
    n488["Generation 55<br/><small>Release</small>"]:::neutral
    n489["Generation 56<br/><small>Release</small>"]:::neutral
    n490["Generation 57<br/><small>Release</small>"]:::neutral
    n491["Generation 58<br/><small>Release</small>"]:::neutral
    n492["Generation 59<br/><small>Release</small>"]:::neutral
    n493["Generation 6<br/><small>Release</small>"]:::neutral
    n494["Generation 60<br/><small>Release</small>"]:::neutral
    n495["Generation 61<br/><small>Release</small>"]:::neutral
    n496["Generation 62<br/><small>Release</small>"]:::neutral
    n497["Generation 63<br/><small>Release</small>"]:::neutral
    n498["Generation 64<br/><small>Release</small>"]:::neutral
    n499["Generation 65<br/><small>Release</small>"]:::neutral
    n500["Generation 66<br/><small>Release</small>"]:::neutral
    n501["Generation 67<br/><small>Release</small>"]:::neutral
    n502["Generation 68<br/><small>Release</small>"]:::neutral
    n503["Generation 69<br/><small>Release</small>"]:::neutral
    n504["Generation 7<br/><small>Release</small>"]:::neutral
    n505["Generation 70<br/><small>Release</small>"]:::neutral
    n506["Generation 71<br/><small>Release</small>"]:::neutral
    n507["Generation 72<br/><small>Release</small>"]:::neutral
    n508["Generation 73<br/><small>Release</small>"]:::neutral
    n509["Generation 74<br/><small>Release</small>"]:::neutral
    n510["Generation 75<br/><small>Release</small>"]:::neutral
    n511["Generation 76<br/><small>Release</small>"]:::neutral
    n512["Generation 77<br/><small>Release</small>"]:::neutral
    n513["Generation 78<br/><small>Release</small>"]:::neutral
    n514["Generation 79<br/><small>Release</small>"]:::neutral
    n515["Generation 8<br/><small>Release</small>"]:::neutral
    n516["Generation 80<br/><small>Release</small>"]:::neutral
    n517["Generation 81<br/><small>Release</small>"]:::neutral
    n518["Generation 82<br/><small>Release</small>"]:::neutral
    n519["Generation 83<br/><small>Release</small>"]:::neutral
    n520["Generation 84<br/><small>Release</small>"]:::neutral
    n521["Generation 85<br/><small>Release</small>"]:::neutral
    n522["Generation 86<br/><small>Release</small>"]:::neutral
    n523["Generation 87<br/><small>Release</small>"]:::neutral
    n524["Generation 88<br/><small>Release</small>"]:::neutral
    n525["Generation 89<br/><small>Release</small>"]:::neutral
    n526["Generation 9<br/><small>Release</small>"]:::neutral
    n527["Generation 90<br/><small>Release</small>"]:::neutral
    n528["Generation 91<br/><small>Release</small>"]:::neutral
    n529["Generation 92<br/><small>Release</small>"]:::neutral
    n530["Generation 93<br/><small>Release</small>"]:::neutral
    n531["Generation 94<br/><small>Release</small>"]:::neutral
    n532["Generation 95<br/><small>Release</small>"]:::neutral
    n533["Generation 96<br/><small>Release</small>"]:::neutral
    n534["Generation 97<br/><small>Release</small>"]:::neutral
    n535["Generation 98<br/><small>Release</small>"]:::neutral
    n536["Generation 99<br/><small>Release</small>"]:::neutral
  end
  subgraph rendering["Trame · Rendering"]
    n537["The formats of a command's documents<br/><small>Technical choice</small>"]:::held
    n538["Documents in Markdown<br/><small>Technical choice</small>"]:::held
    n539["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n540["Kinds and views say what; renderers say how<br/><small>Architecture decision</small>"]:::held
    n541["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n542["The page in HTML<br/><small>Technical choice</small>"]:::held
    n543["Trame's documents, rendered by the library of documents<br/><small>Architecture decision</small>"]:::held
    n544["Figures in the terminal, as text<br/><small>Technical choice</small>"]:::held
    n545["The terminal in plain text<br/><small>Technical choice</small>"]:::held
  end
  subgraph scenarios["Trame · Scenarios"]
    n546["Add-ons, in the order chosen<br/><small>Scenario</small>"]:::held
    n547["What an audience asks is written before the body<br/><small>Scenario</small>"]:::held
    n548["An entry point for callers to identify, in the example<br/><small>Decision</small>"]:::neutral
    n549["A body amended runs amended<br/><small>Scenario</small>"]:::held
    n550["A day an amendment of a body is in force<br/><small>Decision</small>"]:::neutral
    n551["Each branch classed by what decides it<br/><small>Scenario</small>"]:::held
    n552["Branches to class<br/><small>Decision</small>"]:::neutral
    n553["The described engine compiles the example<br/><small>Scenario</small>"]:::held
    n554["V8 counts each way<br/><small>Scenario</small>"]:::held
    n555["The documents write in the decided language<br/><small>Scenario</small>"]:::held
    n556["How the documents write what they show, checked<br/><small>Decision</small>"]:::neutral
    n557["EngineReckons<br/><small>Scenario</small>"]:::held
    n558["Shape of the example<br/><small>Decision</small>"]:::neutral
    n559["C7: the example plays signing in and being admitted (SignedInDrivers), the rules that guard a reservation<br/><small>Amendment</small>"]:::neutral
    n560["Expected differences on the example<br/><small>Decision</small>"]:::neutral
    n561["The names the sample add-ons give, and the order a choice gives them in: the second first.<br/><small>Decision</small>"]:::neutral
    n562["The first sample add-on<br/><small>Function</small>"]:::held
    n563["The graph as before<br/><small>Scenario</small>"]:::held
    n564["An entry point guarded by rules, in the example<br/><small>Decision</small>"]:::neutral
    n565["C7, the end: the example's support cancels only up to the agent's limit, a third rule that guards (AboveTheirLimit)<br/><small>Amendment</small>"]:::neutral
    n566["The rules that guard an entry point are built with it<br/><small>Scenario</small>"]:::held
    n567["What the scenario of the judgment answers<br/><small>Decision</small>"]:::neutral
    n568["A project judges harder, never softer<br/><small>Scenario</small>"]:::held
    n569["The laws of the kinds hold<br/><small>Scenario</small>"]:::held
    n570["What the engine's reckoning is checked with<br/><small>Decision</small>"]:::neutral
    n571["A sample extension point<br/><small>Port</small>"]:::neutral
    n572["The sample add-ons, second first<br/><small>Technical choice</small>"]:::held
    n573["The second sample add-on<br/><small>Function</small>"]:::held
  end
  subgraph sdlc["Trame · SDLC"]
    n574["Advance<br/><small>Entry point</small>"]:::held
    n575["A generation advanced in one command<br/><small>Scenario</small>"]:::held
    n576["Who advances, and what changes<br/><small>Decision</small>"]:::neutral
    n577["Set the repository's settings<br/><small>Entry point</small>"]:::held
    n578["The decisions of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n579["The rules of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n580["GitHub merges once it holds, asked in a session<br/><small>Technical choice</small>"]:::unknown
    n581["GitHub merges once it holds, asked by its command line<br/><small>Technical choice</small>"]:::unknown
    n582["The candidate is checked by programs<br/><small>Obligation</small>"]:::neutral
    n583["The candidate plays the laws<br/><small>Check</small>"]:::unknown
    n584["The candidate runs on the machine<br/><small>Check</small>"]:::unknown
    n585["The commands Trame takes from std<br/><small>Technical choice</small>"]:::held
    n586["The commands Trame takes from libs/commands<br/><small>Technical choice</small>"]:::unknown
    n587["What the scenarios run is measured<br/><small>Check</small>"]:::unknown
    n588["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n589["The candidate engine<br/><small>Artefact</small>"]:::unknown
    n590["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n591["The engine is verified<br/><small>Obligation</small>"]:::neutral
    n592["How a generation is made<br/><small>Policy</small>"]:::neutral
    n593["The graph page<br/><small>Artefact</small>"]:::unknown
    n594["How the graph page is opened<br/><small>Decision</small>"]:::neutral
    n595["The graph page opens<br/><small>Check</small>"]:::unknown
    n596["What the scenario of the graph page shows<br/><small>Decision</small>"]:::neutral
    n597["What the graph page is asked<br/><small>Function</small>"]:::held
    n598["How a generation advances<br/><small>Decision</small>"]:::neutral
    n599["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n600["The keys our people declare are those GitHub publishes<br/><small>Check</small>"]:::unknown
    n601["The language serves what it says<br/><small>Obligation</small>"]:::neutral
    n602["The machine has what Trame needs<br/><small>Check</small>"]:::unknown
    n603["How the repository merges into main<br/><small>Decision</small>"]:::neutral
    n604["D2, decided on 4 and 5 December: the repository's site is published on GitHub Pages by its workflow (SiteWorkflow)<br/><small>Amendment</small>"]:::neutral
    n605["C7: libs/access is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n606["C4: libs/signatures is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n607["Trame's maintainers<br/><small>Role</small>"]:::neutral
    n608["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n609["How a change merges<br/><small>Policy</small>"]:::neutral
    n610["The next generation<br/><small>Shipment</small>"]:::unknown
    n611["One site, made from the graphs<br/><small>Architecture decision</small>"]:::unknown
    n612["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
    n613["Open the graph page<br/><small>Entry point</small>"]:::held
    n614["Trame's settings, as std's commands read them<br/><small>Scenario</small>"]:::held
    n615["Trame's history is read on GitHub<br/><small>Scenario</small>"]:::held
    n616["Trame's history, on GitHub<br/><small>Technical choice</small>"]:::held
    n617["The machines Trame runs on<br/><small>Decision</small>"]:::neutral
    n618["What the machine runs, for Trame<br/><small>Function</small>"]:::unknown
    n619["Trame's page carries its day, and links to its history<br/><small>Architecture decision</small>"]:::held
    n620["Where Trame is, on the machine<br/><small>Technical choice</small>"]:::held
    n621["Where Trame is on GitHub<br/><small>Function</small>"]:::held
    n622["How a version is carried across Trame's repository<br/><small>Function</small>"]:::held
    n623["How Trame's pull requests are opened<br/><small>Function</small>"]:::held
    n624["Trame's settings in the scenarios<br/><small>Technical choice</small>"]:::held
    n625["How Trame's site is made<br/><small>Function</small>"]:::held
    n626["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n627["trame plan runs in the engine<br/><small>Check</small>"]:::unknown
    n628["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n629["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n630["Read the repository's settings<br/><small>Entry point</small>"]:::held
    n631["The repository's projects<br/><small>Decision</small>"]:::neutral
    n632["C7: libs/access is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n633["C4: libs/signatures is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n634["The repository is read from GitHub<br/><small>Check</small>"]:::unknown
    n635["The repository left by hand, in the scenario<br/><small>Decision</small>"]:::neutral
    n636["The repository as decided<br/><small>Shipment</small>"]:::unknown
    n637["The repository's work on a machine<br/><small>Technical choice</small>"]:::unknown
    n638["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n639["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n640["The SDLC on the machine<br/><small>Technical choice</small>"]:::unknown
    n641["What the programs of Trame's SDLC say<br/><small>Message catalog</small>"]:::neutral
    n642["How the repository is set<br/><small>Policy</small>"]:::neutral
    n643["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
    n644["The repository's site<br/><small>Artefact</small>"]:::unknown
    n645["The way of the site<br/><small>Policy</small>"]:::neutral
    n646["The site Trame takes from std<br/><small>Technical choice</small>"]:::held
    n647["When the site is made on GitHub<br/><small>Decision</small>"]:::neutral
    n648["C7: libs/access is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n649["C4: libs/signatures is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n650["The site on GitHub Pages<br/><small>Shipment</small>"]:::unknown
    n651["What the repository's site holds<br/><small>Decision</small>"]:::neutral
    n652["The site's workflow<br/><small>Artefact</small>"]:::unknown
    n653["The engine<br/><small>Artefact</small>"]:::unknown
    n654["Trame's repository<br/><small>Decision</small>"]:::neutral
    n655["Trame's SDLC<br/><small>Component</small>"]:::neutral
    n656["What the machine must also have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph shipping["Trame · Shipping"]
    n657["Every way, checked<br/><small>Technical choice</small>"]:::held
    n658["The key git signs with<br/><small>Technical choice</small>"]:::held
    n659["A measure recorded<br/><small>Function</small>"]:::held
    n660["Where measures are kept<br/><small>Decision</small>"]:::neutral
    n661["No key, in the scenarios<br/><small>Technical choice</small>"]:::held
    n662["Our keys, read on GitHub<br/><small>Technical choice</small>"]:::unknown
    n663["Trame's ways of sealing<br/><small>Technical choice</small>"]:::held
    n664["The fingerprint of a program<br/><small>Decision</small>"]:::neutral
    n665["Who a program is given<br/><small>Function</small>"]:::held
    n666["Evidence of the SDLC<br/><small>Function</small>"]:::held
    n667["The ways of sealing, in the scenarios<br/><small>Technical choice</small>"]:::held
    n668["The plan of a run elsewhere<br/><small>Function</small>"]:::held
    n669["Ship only what holds<br/><small>Requirement</small>"]:::held
    n670["Criteria of shipping only what holds<br/><small>Acceptance criteria</small>"]:::held
    n671["Where the SDLC's evidence is kept<br/><small>Decision</small>"]:::neutral
  end
  subgraph standards["Trame · Standards"]
    n672["The inspector protocol<br/><small>Standard</small>"]:::neutral
    n673["Source maps<br/><small>Standard</small>"]:::neutral
    n674["tree-sitter API<br/><small>Standard</small>"]:::neutral
    n675["TypeScript compiler API<br/><small>Standard</small>"]:::neutral
  end
  subgraph syntax["Trame · Syntax"]
    n676["What the engine's analyses answer<br/><small>Decision</small>"]:::neutral
    n677["What a check answered by a query reads<br/><small>Decision</small>"]:::neutral
    n678["Checks of a body<br/><small>Function</small>"]:::held
    n679["Captures<br/><small>Standard</small>"]:::neutral
    n680["Categories of literals<br/><small>Decision</small>"]:::neutral
    n681["How a literal is shown<br/><small>Decision</small>"]:::neutral
    n682["Roles of a literal<br/><small>Message catalog</small>"]:::neutral
    n683["tree-sitter says what it keeps aside<br/><small>Architecture decision</small>"]:::held
    n684["Every language is read alike, with tree-sitter<br/><small>Architecture decision</small>"]:::held
    n685["std's languages, read by the engine<br/><small>Technical choice</small>"]:::held
    n686["Syntax reader<br/><small>Function</small>"]:::held
  end
  subgraph terraform["Trame · Terraform"]
    n687["Attribute<br/><small>Syntax element</small>"]:::held
    n688["Comment<br/><small>Syntax element</small>"]:::held
    n689["Text<br/><small>Syntax element</small>"]:::held
    n690["HCL<br/><small>Standard</small>"]:::neutral
    n691["Value<br/><small>Syntax element</small>"]:::held
    n692["Module call<br/><small>Syntax element</small>"]:::held
    n693["Terraform<br/><small>Language</small>"]:::held
    n694["Checks of a Terraform module<br/><small>Function</small>"]:::held
    n695["What Terraform's resources may do<br/><small>Decision</small>"]:::neutral
    n696["Terraform modules<br/><small>Standard</small>"]:::neutral
    n697["Terraform's types<br/><small>Standard</small>"]:::neutral
    n698["Terraform writer<br/><small>Function</small>"]:::held
  end
  subgraph typescript["Trame · TypeScript"]
    n699["Names of a program<br/><small>Decision</small>"]:::neutral
    n700["TypeScript writer<br/><small>Function</small>"]:::held
  end
  n30 -->|Deployed in| n13
  n30 -->|Deployed in| n29
  n30 -->|Depends on| n5
  n34 -->|Serves| n373
  n34 -->|Depends on| n43
  n34 -->|Depends on| n36
  n34 -->|Depends on| n38
  n37 -->|Serves| n373
  n37 -->|Applied by| n38
  n37 -->|Applied by| n34
  n39 -->|Serves| n373
  n39 -->|Applied by| n35
  n39 -->|Applied by| n43
  n39 -->|Applied by| n36
  n39 -->|Applied by| n34
  n40 -->|Serves| n365
  n40 -->|Depends on| n41
  n44 -->|Serves| n365
  n44 -->|Applied by| n45
  n45 -->|In| n1
  n45 -->|Serves| n366
  n46 -->|Verifies| n116
  n46 -->|Verifies| n103
  n46 -->|In| n29
  n46 -->|Depends on| n116
  n46 -->|Depends on| n33
  n46 -->|Depends on| n20
  n46 -->|Depends on| n18
  n46 -->|Depends on| n133
  n46 -->|Depends on| n671
  n46 -->|Depends on| n47
  n46 -->|Depends on| n137
  n46 -->|Depends on| n239
  n48 -->|Verifies| n93
  n48 -->|Verifies| n167
  n48 -->|In| n29
  n48 -->|Depends on| n93
  n48 -->|Depends on| n21
  n48 -->|Depends on| n33
  n48 -->|Depends on| n28
  n48 -->|Depends on| n20
  n48 -->|Depends on| n18
  n48 -->|Depends on| n133
  n48 -->|Depends on| n6
  n48 -->|Depends on| n8
  n48 -->|Depends on| n137
  n48 -->|Depends on| n228
  n48 -->|Depends on| n49
  n48 -->|Depends on| n239
  n52 -->|Verifies| n686
  n52 -->|Verifies| n678
  n52 -->|Verifies| n326
  n52 -->|In| n29
  n52 -->|Depends on| n686
  n52 -->|Depends on| n678
  n52 -->|Depends on| n53
  n52 -->|Depends on| n232
  n52 -->|Depends on| n239
  n54 -->|Verifies| n293
  n54 -->|Verifies| n292
  n54 -->|In| n29
  n54 -->|Depends on| n5
  n54 -->|Depends on| n28
  n54 -->|Depends on| n137
  n54 -->|Depends on| n91
  n54 -->|Depends on| n238
  n54 -->|Depends on| n239
  n55 -->|Verifies| n96
  n55 -->|Verifies| n97
  n55 -->|Verifies| n161
  n55 -->|Verifies| n700
  n55 -->|Verifies| n698
  n55 -->|Verifies| n200
  n55 -->|Verifies| n316
  n55 -->|In| n29
  n55 -->|Depends on| n96
  n55 -->|Depends on| n33
  n55 -->|Depends on| n28
  n55 -->|Depends on| n137
  n55 -->|Depends on| n133
  n55 -->|Depends on| n51
  n55 -->|Depends on| n130
  n55 -->|Depends on| n229
  n55 -->|Depends on| n239
  n56 -->|Verifies| n121
  n56 -->|In| n29
  n56 -->|Depends on| n121
  n56 -->|Depends on| n21
  n56 -->|Depends on| n33
  n56 -->|Depends on| n137
  n56 -->|Depends on| n51
  n56 -->|Depends on| n84
  n56 -->|Depends on| n239
  n57 -->|Verifies| n115
  n57 -->|In| n29
  n57 -->|Depends on| n115
  n57 -->|Depends on| n33
  n57 -->|Depends on| n28
  n57 -->|Depends on| n20
  n57 -->|Depends on| n18
  n57 -->|Depends on| n133
  n57 -->|Depends on| n137
  n57 -->|Depends on| n229
  n57 -->|Depends on| n239
  n58 -->|Verifies| n101
  n58 -->|Verifies| n183
  n58 -->|Verifies| n312
  n58 -->|Verifies| n144
  n58 -->|Verifies| n145
  n58 -->|Verifies| n149
  n58 -->|Verifies| n156
  n58 -->|Verifies| n151
  n58 -->|Verifies| n153
  n58 -->|Verifies| n154
  n58 -->|Verifies| n155
  n58 -->|Verifies| n152
  n58 -->|Verifies| n150
  n58 -->|In| n29
  n58 -->|Depends on| n101
  n58 -->|Depends on| n21
  n58 -->|Depends on| n28
  n58 -->|Depends on| n146
  n58 -->|Depends on| n137
  n58 -->|Depends on| n229
  n58 -->|Depends on| n239
  n59 -->|Verifies| n111
  n59 -->|Verifies| n180
  n59 -->|Verifies| n165
  n59 -->|Verifies| n191
  n59 -->|In| n29
  n59 -->|Depends on| n111
  n59 -->|Depends on| n137
  n59 -->|Depends on| n133
  n59 -->|Depends on| n239
  n60 -->|Verifies| n102
  n60 -->|Verifies| n666
  n60 -->|In| n29
  n60 -->|Depends on| n102
  n60 -->|Depends on| n666
  n60 -->|Depends on| n8
  n60 -->|Depends on| n20
  n60 -->|Depends on| n18
  n60 -->|Depends on| n133
  n60 -->|Depends on| n3
  n60 -->|Depends on| n47
  n60 -->|Depends on| n79
  n60 -->|Depends on| n239
  n61 -->|Verifies| n116
  n61 -->|Verifies| n103
  n61 -->|In| n29
  n61 -->|Depends on| n116
  n61 -->|Depends on| n33
  n61 -->|Depends on| n20
  n61 -->|Depends on| n18
  n61 -->|Depends on| n133
  n61 -->|Depends on| n671
  n61 -->|Depends on| n79
  n61 -->|Depends on| n137
  n61 -->|Depends on| n239
  n62 -->|Verifies| n105
  n62 -->|In| n29
  n62 -->|Depends on| n105
  n62 -->|Depends on| n83
  n62 -->|Depends on| n239
  n63 -->|Verifies| n106
  n63 -->|In| n29
  n63 -->|Depends on| n106
  n63 -->|Depends on| n33
  n63 -->|Depends on| n137
  n63 -->|Depends on| n239
  n64 -->|Verifies| n163
  n64 -->|Verifies| n182
  n64 -->|In| n29
  n64 -->|Depends on| n163
  n64 -->|Depends on| n21
  n64 -->|Depends on| n20
  n64 -->|Depends on| n3
  n64 -->|Depends on| n85
  n64 -->|Depends on| n79
  n64 -->|Depends on| n666
  n64 -->|Depends on| n8
  n64 -->|Depends on| n239
  n65 -->|Verifies| n124
  n65 -->|In| n29
  n65 -->|Depends on| n124
  n65 -->|Depends on| n163
  n65 -->|Depends on| n190
  n65 -->|Depends on| n20
  n65 -->|Depends on| n28
  n65 -->|Depends on| n137
  n65 -->|Depends on| n229
  n65 -->|Depends on| n239
  n66 -->|Verifies| n99
  n66 -->|Verifies| n113
  n66 -->|Verifies| n107
  n66 -->|In| n29
  n66 -->|Depends on| n99
  n66 -->|Depends on| n107
  n66 -->|Depends on| n21
  n66 -->|Depends on| n28
  n66 -->|Depends on| n137
  n66 -->|Depends on| n79
  n66 -->|Depends on| n239
  n67 -->|Verifies| n119
  n67 -->|Verifies| n198
  n67 -->|Verifies| n286
  n67 -->|In| n29
  n67 -->|Depends on| n119
  n67 -->|Depends on| n21
  n67 -->|Depends on| n33
  n67 -->|Depends on| n28
  n67 -->|Depends on| n20
  n67 -->|Depends on| n18
  n67 -->|Depends on| n133
  n67 -->|Depends on| n85
  n67 -->|Depends on| n79
  n67 -->|Depends on| n137
  n67 -->|Depends on| n239
  n67 -->|Depends on| n671
  n68 -->|Verifies| n126
  n68 -->|Verifies| n307
  n68 -->|Verifies| n285
  n68 -->|Verifies| n301
  n68 -->|In| n29
  n68 -->|Depends on| n126
  n68 -->|Depends on| n21
  n68 -->|Depends on| n33
  n68 -->|Depends on| n6
  n68 -->|Depends on| n20
  n68 -->|Depends on| n18
  n68 -->|Depends on| n133
  n68 -->|Depends on| n85
  n68 -->|Depends on| n79
  n68 -->|Depends on| n137
  n68 -->|Depends on| n239
  n68 -->|Depends on| n132
  n69 -->|Verifies| n109
  n69 -->|Verifies| n111
  n69 -->|Verifies| n170
  n69 -->|Verifies| n185
  n69 -->|Verifies| n659
  n69 -->|Verifies| n112
  n69 -->|Verifies| n163
  n69 -->|In| n29
  n69 -->|Depends on| n109
  n69 -->|Depends on| n111
  n69 -->|Depends on| n112
  n69 -->|Depends on| n0
  n69 -->|Depends on| n28
  n69 -->|Depends on| n21
  n69 -->|Depends on| n8
  n69 -->|Depends on| n6
  n69 -->|Depends on| n18
  n69 -->|Depends on| n133
  n69 -->|Depends on| n660
  n69 -->|Depends on| n137
  n69 -->|Depends on| n70
  n69 -->|Depends on| n239
  n71 -->|Verifies| n98
  n71 -->|Verifies| n302
  n71 -->|In| n29
  n71 -->|Depends on| n98
  n71 -->|Depends on| n21
  n71 -->|Depends on| n33
  n71 -->|Depends on| n28
  n71 -->|Depends on| n85
  n71 -->|Depends on| n137
  n71 -->|Depends on| n239
  n71 -->|Depends on| n254
  n72 -->|Verifies| n125
  n72 -->|Verifies| n307
  n72 -->|Verifies| n285
  n72 -->|In| n29
  n72 -->|Depends on| n125
  n72 -->|Depends on| n21
  n72 -->|Depends on| n33
  n72 -->|Depends on| n20
  n72 -->|Depends on| n18
  n72 -->|Depends on| n133
  n72 -->|Depends on| n85
  n72 -->|Depends on| n137
  n72 -->|Depends on| n239
  n73 -->|Verifies| n114
  n73 -->|In| n29
  n73 -->|Depends on| n114
  n73 -->|Depends on| n111
  n73 -->|Depends on| n137
  n73 -->|Depends on| n239
  n74 -->|Verifies| n100
  n74 -->|Verifies| n143
  n74 -->|In| n29
  n74 -->|Depends on| n100
  n74 -->|Depends on| n21
  n74 -->|Depends on| n33
  n74 -->|Depends on| n85
  n74 -->|Depends on| n79
  n74 -->|Depends on| n137
  n74 -->|Depends on| n239
  n76 -->|Verifies| n665
  n76 -->|In| n29
  n76 -->|Depends on| n665
  n76 -->|Depends on| n75
  n76 -->|Depends on| n137
  n76 -->|Depends on| n239
  n77 -->|Verifies| n99
  n77 -->|Verifies| n113
  n77 -->|Verifies| n107
  n77 -->|Verifies| n120
  n77 -->|In| n29
  n77 -->|Depends on| n99
  n77 -->|Depends on| n107
  n77 -->|Depends on| n113
  n77 -->|Depends on| n111
  n77 -->|Depends on| n21
  n77 -->|Depends on| n28
  n77 -->|Depends on| n137
  n77 -->|Depends on| n79
  n77 -->|Depends on| n229
  n77 -->|Depends on| n239
  n78 -->|Verifies| n108
  n78 -->|Verifies| n92
  n78 -->|Verifies| n123
  n78 -->|In| n29
  n78 -->|Depends on| n108
  n78 -->|Depends on| n21
  n78 -->|Depends on| n33
  n78 -->|Depends on| n20
  n78 -->|Depends on| n18
  n78 -->|Depends on| n135
  n78 -->|Depends on| n79
  n78 -->|Depends on| n137
  n78 -->|Depends on| n239
  n78 -->|Depends on| n140
  n78 -->|Depends on| n133
  n80 -->|Verifies| n108
  n80 -->|Verifies| n117
  n80 -->|Verifies| n123
  n80 -->|In| n29
  n80 -->|Depends on| n108
  n80 -->|Depends on| n21
  n80 -->|Depends on| n33
  n80 -->|Depends on| n20
  n80 -->|Depends on| n18
  n80 -->|Depends on| n133
  n80 -->|Depends on| n85
  n80 -->|Depends on| n79
  n80 -->|Depends on| n135
  n80 -->|Depends on| n196
  n80 -->|Depends on| n137
  n80 -->|Depends on| n239
  n80 -->|Depends on| n132
  n80 -->|Depends on| n140
  n81 -->|Verifies| n115
  n81 -->|Verifies| n177
  n81 -->|In| n29
  n81 -->|Depends on| n115
  n81 -->|Depends on| n8
  n81 -->|Depends on| n6
  n81 -->|Depends on| n28
  n81 -->|Depends on| n20
  n81 -->|Depends on| n18
  n81 -->|Depends on| n133
  n81 -->|Depends on| n137
  n81 -->|Depends on| n184
  n81 -->|Depends on| n50
  n81 -->|Depends on| n237
  n81 -->|Depends on| n239
  n82 -->|Verifies| n118
  n82 -->|Verifies| n286
  n82 -->|In| n29
  n82 -->|Depends on| n118
  n82 -->|Depends on| n21
  n82 -->|Depends on| n33
  n82 -->|Depends on| n137
  n82 -->|Depends on| n239
  n82 -->|Depends on| n132
  n82 -->|Depends on| n79
  n86 -->|Verifies| n122
  n86 -->|Verifies| n116
  n86 -->|Verifies| n103
  n86 -->|Verifies| n666
  n86 -->|Verifies| n104
  n86 -->|Verifies| n186
  n86 -->|Verifies| n668
  n86 -->|Verifies| n294
  n86 -->|Verifies| n167
  n86 -->|In| n29
  n86 -->|Depends on| n122
  n86 -->|Depends on| n116
  n86 -->|Depends on| n21
  n86 -->|Depends on| n33
  n86 -->|Depends on| n28
  n86 -->|Depends on| n20
  n86 -->|Depends on| n18
  n86 -->|Depends on| n7
  n86 -->|Depends on| n8
  n86 -->|Depends on| n163
  n86 -->|Depends on| n3
  n86 -->|Depends on| n230
  n86 -->|Depends on| n133
  n86 -->|Depends on| n671
  n86 -->|Depends on| n85
  n86 -->|Depends on| n79
  n86 -->|Depends on| n137
  n86 -->|Depends on| n239
  n87 -->|Verifies| n122
  n87 -->|Verifies| n186
  n87 -->|In| n29
  n87 -->|Depends on| n122
  n87 -->|Depends on| n21
  n87 -->|Depends on| n28
  n87 -->|Depends on| n20
  n87 -->|Depends on| n18
  n87 -->|Depends on| n7
  n87 -->|Depends on| n8
  n87 -->|Depends on| n163
  n87 -->|Depends on| n3
  n87 -->|Depends on| n186
  n87 -->|Depends on| n229
  n87 -->|Depends on| n133
  n87 -->|Depends on| n671
  n87 -->|Depends on| n85
  n87 -->|Depends on| n79
  n87 -->|Depends on| n137
  n87 -->|Depends on| n239
  n88 -->|Verifies| n694
  n88 -->|In| n29
  n88 -->|Depends on| n686
  n88 -->|Depends on| n693
  n88 -->|Depends on| n694
  n88 -->|Depends on| n89
  n88 -->|Depends on| n239
  n90 -->|Verifies| n94
  n90 -->|Verifies| n95
  n90 -->|Verifies| n283
  n90 -->|In| n29
  n90 -->|Depends on| n94
  n90 -->|Depends on| n33
  n90 -->|Depends on| n20
  n90 -->|Depends on| n18
  n90 -->|Depends on| n137
  n90 -->|Depends on| n50
  n90 -->|Depends on| n239
  n92 -->|Serves| n365
  n92 -->|Depends on| n192
  n92 -->|Depends on| n229
  n93 -->|Serves| n365
  n93 -->|Part of| n30
  n93 -->|Depends on| n111
  n93 -->|Depends on| n167
  n93 -->|Depends on| n137
  n93 -->|Depends on| n133
  n93 -->|Depends on| n195
  n93 -->|Depends on| n193
  n93 -->|Depends on| n280
  n93 -->|Depends on| n318
  n93 -->|Depends on| n138
  n93 -->|Depends on| n22
  n93 -->|Depends on| n7
  n93 -->|Depends on| n6
  n93 -->|Depends on| n8
  n93 -->|Depends on| n18
  n93 -->|Depends on| n9
  n93 -->|Depends on| n168
  n93 -->|Depends on| n27
  n93 -->|Depends on| n229
  n93 -->|Depends on| n228
  n93 -->|Depends on| n196
  n93 -->|Depends on| n197
  n93 -->|Depends on| n199
  n93 -->|Depends on| n198
  n93 -->|Depends on| n3
  n93 -->|Depends on| n182
  n93 -->|Depends on| n132
  n94 -->|Serves| n372
  n94 -->|Part of| n30
  n94 -->|Depends on| n111
  n94 -->|Depends on| n95
  n94 -->|Depends on| n0
  n94 -->|Depends on| n27
  n94 -->|Depends on| n229
  n95 -->|Serves| n372
  n95 -->|Depends on| n111
  n95 -->|Depends on| n178
  n95 -->|Depends on| n19
  n95 -->|Depends on| n184
  n95 -->|Depends on| n182
  n95 -->|Depends on| n133
  n95 -->|Depends on| n18
  n95 -->|Depends on| n229
  n95 -->|Depends on| n127
  n96 -->|Serves| n365
  n96 -->|Part of| n30
  n96 -->|Depends on| n111
  n96 -->|Depends on| n97
  n96 -->|Depends on| n8
  n96 -->|Depends on| n18
  n96 -->|Depends on| n27
  n96 -->|Depends on| n229
  n97 -->|Serves| n365
  n97 -->|Depends on| n111
  n97 -->|Depends on| n161
  n97 -->|Depends on| n229
  n98 -->|Serves| n372
  n98 -->|Part of| n30
  n98 -->|Depends on| n111
  n98 -->|Depends on| n17
  n98 -->|Depends on| n254
  n98 -->|Depends on| n133
  n98 -->|Depends on| n6
  n98 -->|Depends on| n8
  n98 -->|Depends on| n18
  n98 -->|Depends on| n261
  n98 -->|Depends on| n27
  n98 -->|Depends on| n229
  n99 -->|Serves| n365
  n99 -->|Part of| n30
  n99 -->|Depends on| n137
  n99 -->|Depends on| n111
  n99 -->|Depends on| n120
  n99 -->|Depends on| n163
  n99 -->|Depends on| n190
  n99 -->|Depends on| n97
  n99 -->|Depends on| n113
  n99 -->|Depends on| n8
  n99 -->|Depends on| n18
  n99 -->|Depends on| n20
  n99 -->|Depends on| n27
  n99 -->|Depends on| n229
  n99 -->|Depends on| n0
  n99 -->|Depends on| n114
  n99 -->|Depends on| n112
  n100 -->|Serves| n365
  n100 -->|Part of| n30
  n100 -->|Depends on| n111
  n100 -->|Depends on| n161
  n100 -->|Depends on| n97
  n100 -->|Depends on| n2
  n100 -->|Depends on| n143
  n100 -->|Depends on| n264
  n100 -->|Depends on| n142
  n100 -->|Depends on| n6
  n100 -->|Depends on| n8
  n100 -->|Depends on| n18
  n100 -->|Depends on| n27
  n100 -->|Depends on| n229
  n101 -->|Serves| n365
  n101 -->|Part of| n30
  n101 -->|Depends on| n111
  n101 -->|Depends on| n147
  n101 -->|Depends on| n27
  n101 -->|Depends on| n229
  n101 -->|Depends on| n92
  n102 -->|Serves| n669
  n102 -->|Depends on| n666
  n102 -->|Depends on| n6
  n102 -->|Depends on| n18
  n102 -->|Depends on| n229
  n103 -->|Serves| n669
  n103 -->|Depends on| n137
  n103 -->|Depends on| n666
  n103 -->|Depends on| n229
  n104 -->|Serves| n365
  n104 -->|Depends on| n92
  n104 -->|Depends on| n229
  n105 -->|Serves| n365
  n105 -->|Depends on| n32
  n106 -->|Serves| n365
  n106 -->|Part of| n30
  n106 -->|Depends on| n111
  n106 -->|Depends on| n105
  n106 -->|Depends on| n6
  n106 -->|Depends on| n8
  n106 -->|Depends on| n18
  n106 -->|Depends on| n27
  n106 -->|Depends on| n137
  n106 -->|Depends on| n229
  n107 -->|Serves| n365
  n107 -->|Part of| n30
  n107 -->|Depends on| n111
  n107 -->|Depends on| n113
  n107 -->|Depends on| n190
  n107 -->|Depends on| n27
  n107 -->|Depends on| n229
  n108 -->|Serves| n372
  n108 -->|Part of| n30
  n108 -->|Depends on| n111
  n108 -->|Depends on| n133
  n108 -->|Depends on| n182
  n108 -->|Depends on| n19
  n108 -->|Depends on| n135
  n108 -->|Depends on| n196
  n108 -->|Depends on| n6
  n108 -->|Depends on| n8
  n108 -->|Depends on| n18
  n108 -->|Depends on| n27
  n108 -->|Depends on| n229
  n108 -->|Depends on| n20
  n108 -->|Depends on| n137
  n108 -->|Depends on| n117
  n108 -->|Depends on| n132
  n108 -->|Depends on| n92
  n108 -->|Depends on| n113
  n108 -->|Depends on| n123
  n108 -->|Depends on| n167
  n109 -->|Serves| n365
  n109 -->|Part of| n30
  n109 -->|Depends on| n111
  n109 -->|Depends on| n4
  n109 -->|Depends on| n27
  n110 -->|Serves| n373
  n110 -->|Applied by| n109
  n110 -->|Applied by| n170
  n110 -->|Applied by| n659
  n110 -->|Applied by| n660
  n111 -->|Serves| n365
  n111 -->|Depends on| n137
  n111 -->|Depends on| n163
  n111 -->|Depends on| n162
  n111 -->|Depends on| n175
  n111 -->|Depends on| n190
  n111 -->|Depends on| n177
  n111 -->|Depends on| n27
  n111 -->|Depends on| n20
  n111 -->|Depends on| n3
  n111 -->|Depends on| n370
  n111 -->|Depends on| n229
  n111 -->|Depends on| n133
  n111 -->|Depends on| n184
  n111 -->|Depends on| n113
  n111 -->|Depends on| n131
  n111 -->|Depends on| n178
  n111 -->|Depends on| n18
  n111 -->|Depends on| n6
  n111 -->|Depends on| n686
  n111 -->|Depends on| n180
  n111 -->|Depends on| n165
  n111 -->|Depends on| n170
  n111 -->|Depends on| n191
  n111 -->|Depends on| n182
  n112 -->|Serves| n365
  n112 -->|Depends on| n95
  n112 -->|Depends on| n103
  n112 -->|Depends on| n102
  n112 -->|Depends on| n666
  n112 -->|Depends on| n659
  n112 -->|Depends on| n104
  n112 -->|Depends on| n18
  n113 -->|Serves| n365
  n113 -->|Depends on| n192
  n113 -->|Depends on| n229
  n114 -->|Serves| n365
  n114 -->|Depends on| n266
  n114 -->|Depends on| n97
  n114 -->|Depends on| n161
  n114 -->|Depends on| n2
  n114 -->|Depends on| n143
  n114 -->|Depends on| n264
  n114 -->|Depends on| n18
  n114 -->|Depends on| n229
  n115 -->|Serves| n372
  n115 -->|Part of| n30
  n115 -->|Depends on| n111
  n115 -->|Depends on| n177
  n115 -->|Depends on| n8
  n115 -->|Depends on| n27
  n115 -->|Depends on| n229
  n116 -->|Serves| n669
  n116 -->|Part of| n30
  n116 -->|Depends on| n137
  n116 -->|Depends on| n111
  n116 -->|Depends on| n103
  n116 -->|Depends on| n666
  n116 -->|Depends on| n104
  n116 -->|Depends on| n8
  n116 -->|Depends on| n18
  n116 -->|Depends on| n27
  n116 -->|Depends on| n229
  n117 -->|Serves| n372
  n118 -->|Serves| n372
  n118 -->|Part of| n30
  n118 -->|Depends on| n111
  n118 -->|Depends on| n133
  n118 -->|Depends on| n182
  n118 -->|Depends on| n132
  n118 -->|Depends on| n6
  n118 -->|Depends on| n7
  n118 -->|Depends on| n18
  n118 -->|Depends on| n27
  n118 -->|Depends on| n229
  n119 -->|Serves| n372
  n119 -->|Part of| n30
  n119 -->|Depends on| n111
  n119 -->|Depends on| n133
  n119 -->|Depends on| n182
  n119 -->|Depends on| n178
  n119 -->|Depends on| n226
  n119 -->|Depends on| n225
  n119 -->|Depends on| n199
  n119 -->|Depends on| n198
  n119 -->|Depends on| n6
  n119 -->|Depends on| n8
  n119 -->|Depends on| n7
  n119 -->|Depends on| n18
  n119 -->|Depends on| n9
  n119 -->|Depends on| n168
  n119 -->|Depends on| n3
  n119 -->|Depends on| n27
  n119 -->|Depends on| n229
  n119 -->|Depends on| n228
  n119 -->|Depends on| n200
  n119 -->|Depends on| n122
  n119 -->|Depends on| n137
  n120 -->|Serves| n365
  n120 -->|Depends on| n111
  n120 -->|Depends on| n190
  n120 -->|Depends on| n27
  n121 -->|Serves| n365
  n121 -->|Part of| n30
  n121 -->|Depends on| n96
  n121 -->|Depends on| n20
  n122 -->|Serves| n669
  n122 -->|Part of| n30
  n122 -->|Depends on| n137
  n122 -->|Depends on| n111
  n122 -->|Depends on| n100
  n122 -->|Depends on| n161
  n122 -->|Depends on| n97
  n122 -->|Depends on| n666
  n122 -->|Depends on| n104
  n122 -->|Depends on| n668
  n122 -->|Depends on| n669
  n122 -->|Depends on| n2
  n122 -->|Depends on| n143
  n122 -->|Depends on| n664
  n122 -->|Depends on| n20
  n122 -->|Depends on| n113
  n122 -->|Depends on| n6
  n122 -->|Depends on| n8
  n122 -->|Depends on| n18
  n122 -->|Depends on| n27
  n122 -->|Depends on| n167
  n122 -->|Depends on| n229
  n122 -->|Depends on| n114
  n122 -->|Depends on| n686
  n122 -->|Depends on| n665
  n122 -->|Depends on| n112
  n122 -->|Depends on| n0
  n123 -->|Serves| n372
  n123 -->|Depends on| n140
  n123 -->|Depends on| n135
  n123 -->|Depends on| n133
  n123 -->|Depends on| n182
  n123 -->|Depends on| n117
  n123 -->|Depends on| n6
  n123 -->|Depends on| n18
  n123 -->|Depends on| n229
  n124 -->|Serves| n365
  n124 -->|Part of| n30
  n124 -->|Depends on| n111
  n124 -->|Depends on| n163
  n124 -->|Depends on| n190
  n124 -->|Depends on| n175
  n124 -->|Depends on| n27
  n124 -->|Depends on| n229
  n125 -->|Serves| n372
  n125 -->|Part of| n30
  n125 -->|Depends on| n111
  n125 -->|Depends on| n6
  n125 -->|Depends on| n8
  n125 -->|Depends on| n18
  n125 -->|Depends on| n261
  n125 -->|Depends on| n20
  n125 -->|Depends on| n137
  n125 -->|Depends on| n27
  n125 -->|Depends on| n229
  n126 -->|Serves| n372
  n126 -->|Part of| n30
  n126 -->|Depends on| n111
  n126 -->|Depends on| n133
  n126 -->|Depends on| n182
  n126 -->|Depends on| n6
  n126 -->|Depends on| n8
  n126 -->|Depends on| n132
  n126 -->|Depends on| n19
  n126 -->|Depends on| n196
  n126 -->|Depends on| n18
  n126 -->|Depends on| n16
  n126 -->|Depends on| n253
  n126 -->|Depends on| n27
  n126 -->|Depends on| n229
  n126 -->|Depends on| n20
  n126 -->|Depends on| n137
  n126 -->|Depends on| n189
  n143 -->|Serves| n365
  n143 -->|Depends on| n14
  n143 -->|Depends on| n141
  n144 -->|Serves| n365
  n144 -->|Depends on| n229
  n145 -->|Implements| n147
  n145 -->|Depends on| n3
  n145 -->|Depends on| n144
  n145 -->|Depends on| n229
  n148 -->|Chooses| n145
  n148 -->|Chooses| n149
  n148 -->|Chooses| n156
  n148 -->|Chooses| n151
  n148 -->|Chooses| n153
  n148 -->|Chooses| n154
  n148 -->|Chooses| n155
  n148 -->|Chooses| n152
  n148 -->|Chooses| n150
  n148 -->|In| n13
  n148 -->|In| n29
  n149 -->|Implements| n147
  n149 -->|Depends on| n7
  n149 -->|Depends on| n6
  n149 -->|Depends on| n8
  n149 -->|Depends on| n18
  n149 -->|Depends on| n146
  n149 -->|Depends on| n144
  n149 -->|Depends on| n229
  n150 -->|Implements| n147
  n150 -->|Depends on| n7
  n150 -->|Depends on| n6
  n150 -->|Depends on| n8
  n150 -->|Depends on| n16
  n150 -->|Depends on| n133
  n150 -->|Depends on| n18
  n150 -->|Depends on| n144
  n150 -->|Depends on| n229
  n151 -->|Implements| n147
  n151 -->|Depends on| n7
  n151 -->|Depends on| n8
  n151 -->|Depends on| n22
  n151 -->|Depends on| n18
  n151 -->|Depends on| n146
  n151 -->|Depends on| n144
  n151 -->|Depends on| n229
  n152 -->|Implements| n147
  n152 -->|Depends on| n17
  n152 -->|Depends on| n20
  n152 -->|Depends on| n144
  n152 -->|Depends on| n229
  n153 -->|Implements| n147
  n153 -->|Depends on| n7
  n153 -->|Depends on| n8
  n153 -->|Depends on| n11
  n153 -->|Depends on| n18
  n153 -->|Depends on| n146
  n153 -->|Depends on| n144
  n153 -->|Depends on| n229
  n154 -->|Implements| n147
  n154 -->|Depends on| n144
  n154 -->|Depends on| n229
  n155 -->|Implements| n147
  n155 -->|Depends on| n3
  n155 -->|Depends on| n146
  n155 -->|Depends on| n144
  n155 -->|Depends on| n229
  n156 -->|Implements| n147
  n156 -->|Depends on| n7
  n156 -->|Depends on| n8
  n156 -->|Depends on| n20
  n156 -->|Depends on| n18
  n156 -->|Depends on| n146
  n156 -->|Depends on| n144
  n156 -->|Depends on| n229
  n157 -->|In| n13
  n157 -->|In| n25
  n157 -->|In| n29
  n157 -->|In| n1
  n157 -->|Serves| n372
  n159 -->|Serves| n372
  n159 -->|Applied by| n157
  n159 -->|Applied by| n235
  n160 -->|Serves| n372
  n161 -->|Serves| n365
  n161 -->|Depends on| n137
  n161 -->|Depends on| n133
  n161 -->|Depends on| n18
  n161 -->|Depends on| n192
  n161 -->|Depends on| n19
  n161 -->|Depends on| n200
  n161 -->|Depends on| n230
  n161 -->|Depends on| n132
  n162 -->|Serves| n365
  n162 -->|Depends on| n128
  n162 -->|Depends on| n181
  n162 -->|Depends on| n184
  n162 -->|Depends on| n19
  n162 -->|Depends on| n133
  n162 -->|Depends on| n240
  n162 -->|Depends on| n186
  n162 -->|Depends on| n137
  n163 -->|Serves| n365
  n163 -->|Depends on| n133
  n163 -->|Depends on| n370
  n163 -->|Depends on| n164
  n163 -->|Depends on| n184
  n163 -->|Depends on| n181
  n163 -->|Depends on| n14
  n163 -->|Depends on| n6
  n163 -->|Depends on| n18
  n163 -->|Depends on| n187
  n163 -->|Depends on| n182
  n163 -->|Depends on| n172
  n163 -->|Depends on| n192
  n163 -->|Depends on| n200
  n163 -->|Depends on| n19
  n163 -->|Depends on| n230
  n163 -->|Depends on| n169
  n163 -->|Depends on| n167
  n163 -->|Depends on| n11
  n163 -->|Depends on| n173
  n163 -->|Depends on| n677
  n163 -->|Depends on| n676
  n163 -->|Depends on| n679
  n163 -->|Depends on| n34
  n163 -->|Depends on| n35
  n163 -->|Depends on| n4
  n164 -->|Serves| n365
  n165 -->|Serves| n365
  n165 -->|Depends on| n137
  n165 -->|Depends on| n185
  n165 -->|Depends on| n3
  n165 -->|Depends on| n237
  n167 -->|Serves| n365
  n167 -->|Depends on| n133
  n167 -->|Depends on| n195
  n167 -->|Depends on| n182
  n167 -->|Depends on| n6
  n167 -->|Depends on| n18
  n167 -->|Depends on| n9
  n167 -->|Depends on| n168
  n169 -->|Serves| n365
  n170 -->|Serves| n365
  n170 -->|Depends on| n137
  n170 -->|Depends on| n185
  n170 -->|Depends on| n237
  n171 -->|Serves| n365
  n172 -->|Serves| n365
  n172 -->|Depends on| n19
  n172 -->|Depends on| n230
  n172 -->|Depends on| n181
  n172 -->|Depends on| n184
  n172 -->|Depends on| n158
  n172 -->|Depends on| n171
  n172 -->|Depends on| n374
  n172 -->|Depends on| n133
  n172 -->|Depends on| n261
  n172 -->|Depends on| n160
  n172 -->|Depends on| n169
  n173 -->|Serves| n365
  n173 -->|Depends on| n370
  n173 -->|Depends on| n230
  n175 -->|Serves| n365
  n175 -->|Depends on| n10
  n175 -->|Depends on| n200
  n175 -->|Depends on| n134
  n175 -->|Depends on| n133
  n175 -->|Depends on| n367
  n175 -->|Depends on| n364
  n175 -->|Depends on| n171
  n175 -->|Depends on| n368
  n175 -->|Depends on| n369
  n175 -->|Depends on| n184
  n175 -->|Depends on| n6
  n175 -->|Depends on| n18
  n175 -->|Depends on| n182
  n175 -->|Depends on| n172
  n175 -->|Depends on| n19
  n175 -->|Depends on| n132
  n175 -->|Depends on| n236
  n175 -->|Depends on| n208
  n175 -->|Depends on| n202
  n175 -->|Depends on| n204
  n175 -->|Depends on| n212
  n175 -->|Depends on| n221
  n175 -->|Depends on| n218
  n175 -->|Depends on| n216
  n175 -->|Depends on| n206
  n176 -->|Serves| n220
  n176 -->|Applied by| n175
  n176 -->|Applied by| n190
  n177 -->|Serves| n372
  n177 -->|Depends on| n133
  n177 -->|Depends on| n184
  n177 -->|Depends on| n6
  n177 -->|Depends on| n18
  n177 -->|Depends on| n19
  n177 -->|Depends on| n237
  n178 -->|Serves| n372
  n178 -->|Depends on| n181
  n178 -->|Depends on| n19
  n178 -->|Depends on| n237
  n180 -->|Serves| n365
  n180 -->|Depends on| n133
  n180 -->|Depends on| n363
  n180 -->|Depends on| n179
  n180 -->|Depends on| n3
  n180 -->|Depends on| n178
  n180 -->|Depends on| n190
  n180 -->|Depends on| n235
  n181 -->|Serves| n365
  n181 -->|Depends on| n675
  n182 -->|Serves| n365
  n182 -->|Depends on| n133
  n182 -->|Depends on| n6
  n182 -->|Depends on| n18
  n182 -->|Depends on| n196
  n182 -->|Depends on| n19
  n182 -->|Depends on| n132
  n183 -->|Serves| n365
  n183 -->|Implements| n11
  n183 -->|Depends on| n6
  n183 -->|Depends on| n18
  n183 -->|Depends on| n9
  n183 -->|Depends on| n174
  n183 -->|Depends on| n24
  n184 -->|Serves| n365
  n184 -->|Depends on| n223
  n185 -->|Serves| n365
  n185 -->|Depends on| n20
  n186 -->|Serves| n365
  n186 -->|Depends on| n229
  n187 -->|Serves| n365
  n187 -->|Depends on| n184
  n187 -->|Depends on| n189
  n187 -->|Depends on| n32
  n187 -->|Depends on| n31
  n187 -->|Depends on| n10
  n187 -->|Depends on| n24
  n187 -->|Depends on| n9
  n187 -->|Depends on| n18
  n187 -->|Depends on| n181
  n187 -->|Depends on| n129
  n187 -->|Depends on| n230
  n187 -->|Depends on| n134
  n187 -->|Depends on| n19
  n188 -->|Serves| n372
  n188 -->|Applied by| n172
  n188 -->|Applied by| n190
  n190 -->|Serves| n365
  n190 -->|Depends on| n200
  n190 -->|Depends on| n128
  n190 -->|Depends on| n139
  n190 -->|Depends on| n133
  n190 -->|Depends on| n14
  n190 -->|Depends on| n6
  n190 -->|Depends on| n18
  n190 -->|Depends on| n19
  n190 -->|Depends on| n182
  n190 -->|Depends on| n237
  n190 -->|Depends on| n240
  n190 -->|Depends on| n210
  n190 -->|Depends on| n202
  n190 -->|Depends on| n218
  n190 -->|Depends on| n214
  n191 -->|Serves| n365
  n191 -->|Depends on| n6
  n191 -->|Depends on| n18
  n191 -->|Depends on| n133
  n191 -->|Depends on| n182
  n191 -->|Depends on| n166
  n192 -->|Serves| n365
  n192 -->|Depends on| n136
  n192 -->|Depends on| n133
  n192 -->|Depends on| n18
  n192 -->|Depends on| n19
  n192 -->|Depends on| n200
  n192 -->|Depends on| n230
  n193 -->|Refines| n365
  n194 -->|Accepts| n193
  n198 -->|Serves| n365
  n198 -->|Depends on| n199
  n200 -->|Serves| n365
  n200 -->|Depends on| n686
  n200 -->|Depends on| n678
  n200 -->|Depends on| n700
  n200 -->|Depends on| n693
  n200 -->|Depends on| n696
  n200 -->|Depends on| n698
  n200 -->|Depends on| n694
  n200 -->|Depends on| n14
  n200 -->|Depends on| n6
  n200 -->|Depends on| n18
  n200 -->|Depends on| n232
  n201 -->|Serves| n365
  n201 -->|Applied by| n200
  n202 -->|Refines| n220
  n203 -->|Accepts| n202
  n204 -->|Refines| n220
  n205 -->|Accepts| n204
  n206 -->|Refines| n220
  n207 -->|Accepts| n206
  n208 -->|Refines| n220
  n209 -->|Accepts| n208
  n210 -->|Refines| n220
  n211 -->|Accepts| n210
  n212 -->|Refines| n220
  n213 -->|Accepts| n212
  n214 -->|Refines| n220
  n215 -->|Accepts| n214
  n216 -->|Refines| n218
  n216 -->|Depends on| n218
  n217 -->|Accepts| n216
  n218 -->|Refines| n220
  n219 -->|Accepts| n218
  n221 -->|Refines| n220
  n222 -->|Accepts| n221
  n223 -->|Refines| n375
  n224 -->|Accepts| n223
  n226 -->|Refines| n375
  n227 -->|Accepts| n226
  n228 -->|Written in| n235
  n228 -->|Depends on| n235
  n229 -->|Written in| n235
  n229 -->|Depends on| n235
  n230 -->|Written in| n235
  n230 -->|Depends on| n235
  n231 -->|Serves| n372
  n231 -->|Applied by| n230
  n231 -->|Applied by| n240
  n231 -->|Applied by| n229
  n231 -->|Applied by| n239
  n231 -->|Applied by| n228
  n232 -->|Written in| n235
  n233 -->|Written in| n235
  n234 -->|Written in| n235
  n236 -->|Written in| n235
  n237 -->|Written in| n235
  n238 -->|Written in| n235
  n239 -->|Written in| n235
  n239 -->|Depends on| n235
  n240 -->|Written in| n235
  n240 -->|Depends on| n235
  n241 -->|Written in| n235
  n243 -->|Serves| n372
  n245 -->|Serves| n372
  n247 -->|Serves| n372
  n250 -->|Serves| n372
  n251 -->|Serves| n372
  n253 -->|Serves| n372
  n255 -->|Serves| n372
  n256 -->|Serves| n372
  n257 -->|Serves| n372
  n261 -->|Serves| n372
  n265 -->|In| n13
  n265 -->|In| n29
  n265 -->|Serves| n366
  n267 -->|Serves| n365
  n267 -->|Applied by| n265
  n268 -->|Chooses| n283
  n268 -->|In| n13
  n268 -->|In| n29
  n268 -->|Serves| n366
  n269 -->|Implements| n31
  n269 -->|Depends on| n32
  n269 -->|Depends on| n181
  n270 -->|Chooses| n309
  n270 -->|Chooses| n269
  n270 -->|In| n13
  n270 -->|In| n29
  n270 -->|Serves| n366
  n271 -->|Implements| n6
  n272 -->|Implements| n7
  n273 -->|Implements| n8
  n274 -->|Chooses| n285
  n274 -->|Chooses| n286
  n274 -->|In| n13
  n274 -->|In| n29
  n276 -->|Chooses| n320
  n276 -->|In| n13
  n276 -->|In| n29
  n276 -->|Serves| n366
  n277 -->|Implements| n2
  n277 -->|Uses| n246
  n278 -->|Chooses| n277
  n278 -->|In| n13
  n278 -->|In| n29
  n278 -->|Serves| n366
  n279 -->|Implements| n20
  n279 -->|Implements| n22
  n279 -->|Implements| n21
  n279 -->|Depends on| n280
  n279 -->|Depends on| n18
  n279 -->|Depends on| n137
  n279 -->|Depends on| n238
  n281 -->|Chooses| n290
  n281 -->|Chooses| n301
  n281 -->|In| n29
  n281 -->|Serves| n366
  n282 -->|Chooses| n292
  n282 -->|Chooses| n316
  n282 -->|Chooses| n302
  n282 -->|Chooses| n279
  n282 -->|In| n29
  n282 -->|Serves| n366
  n283 -->|Implements| n0
  n283 -->|Depends on| n6
  n283 -->|Depends on| n8
  n285 -->|Implements| n306
  n285 -->|Depends on| n7
  n285 -->|Depends on| n8
  n285 -->|Depends on| n6
  n285 -->|Depends on| n18
  n286 -->|Implements| n306
  n286 -->|Depends on| n7
  n286 -->|Depends on| n8
  n286 -->|Depends on| n6
  n286 -->|Depends on| n18
  n286 -->|Depends on| n287
  n286 -->|Depends on| n133
  n288 -->|Chooses| n325
  n288 -->|In| n13
  n288 -->|In| n29
  n289 -->|Serves| n366
  n289 -->|Applied by| n325
  n289 -->|Applied by| n288
  n290 -->|Implements| n6
  n290 -->|Implements| n8
  n290 -->|Implements| n7
  n290 -->|Implements| n33
  n290 -->|Depends on| n18
  n290 -->|Depends on| n291
  n290 -->|Depends on| n238
  n292 -->|Implements| n27
  n292 -->|Implements| n28
  n292 -->|Depends on| n284
  n292 -->|Depends on| n238
  n293 -->|Implements| n5
  n293 -->|Depends on| n27
  n293 -->|Depends on| n137
  n293 -->|Depends on| n131
  n293 -->|Depends on| n238
  n294 -->|Implements| n9
  n295 -->|Chooses| n271
  n295 -->|Chooses| n273
  n295 -->|Chooses| n272
  n295 -->|Chooses| n298
  n295 -->|Chooses| n299
  n295 -->|Chooses| n300
  n295 -->|Chooses| n317
  n295 -->|Chooses| n304
  n295 -->|Chooses| n303
  n295 -->|In| n13
  n295 -->|Serves| n366
  n296 -->|Implements| n18
  n297 -->|Chooses| n296
  n297 -->|Chooses| n294
  n297 -->|Chooses| n293
  n297 -->|Chooses| n310
  n297 -->|In| n13
  n297 -->|In| n29
  n297 -->|Serves| n366
  n298 -->|Implements| n20
  n298 -->|Depends on| n324
  n298 -->|Depends on| n138
  n299 -->|Implements| n22
  n299 -->|Depends on| n324
  n300 -->|Implements| n27
  n300 -->|Depends on| n238
  n301 -->|Implements| n16
  n301 -->|Depends on| n8
  n301 -->|Depends on| n18
  n301 -->|Depends on| n133
  n301 -->|Depends on| n253
  n302 -->|Implements| n17
  n303 -->|Implements| n16
  n304 -->|Implements| n17
  n305 -->|Serves| n366
  n305 -->|Applied by| n306
  n305 -->|Applied by| n274
  n305 -->|Applied by| n307
  n307 -->|Depends on| n306
  n308 -->|Chooses| n307
  n308 -->|In| n13
  n308 -->|In| n29
  n308 -->|Serves| n366
  n309 -->|Implements| n32
  n309 -->|Uses| n260
  n309 -->|Uses| n252
  n310 -->|Implements| n10
  n311 -->|Chooses| n183
  n311 -->|In| n13
  n311 -->|In| n29
  n311 -->|Serves| n366
  n312 -->|Implements| n24
  n313 -->|Chooses| n312
  n313 -->|In| n29
  n313 -->|Serves| n366
  n314 -->|Chooses| n315
  n314 -->|In| n13
  n314 -->|Serves| n366
  n315 -->|Implements| n24
  n315 -->|Depends on| n133
  n315 -->|Depends on| n275
  n315 -->|Depends on| n167
  n315 -->|Depends on| n174
  n316 -->|Implements| n3
  n316 -->|Depends on| n318
  n316 -->|Depends on| n319
  n317 -->|Implements| n3
  n317 -->|Depends on| n138
  n320 -->|Implements| n19
  n320 -->|Depends on| n275
  n321 -->|Chooses| n326
  n321 -->|In| n13
  n321 -->|In| n29
  n321 -->|Serves| n366
  n322 -->|Implements| n14
  n322 -->|Uses| n258
  n322 -->|Depends on| n19
  n322 -->|Depends on| n132
  n323 -->|Chooses| n322
  n323 -->|In| n13
  n323 -->|In| n29
  n323 -->|Serves| n366
  n325 -->|Implements| n4
  n325 -->|Depends on| n672
  n325 -->|Depends on| n673
  n326 -->|Implements| n26
  n326 -->|Uses| n262
  n326 -->|Uses| n259
  n326 -->|Uses| n249
  n326 -->|Uses| n244
  n326 -->|Uses| n242
  n326 -->|Uses| n263
  n326 -->|Depends on| n238
  n327 -->|Serves| n365
  n327 -->|Applied by| n163
  n327 -->|Applied by| n108
  n328 -->|Serves| n372
  n328 -->|Applied by| n268
  n329 -->|Serves| n372
  n329 -->|Applied by| n163
  n329 -->|Applied by| n175
  n330 -->|Serves| n375
  n330 -->|Applied by| n585
  n330 -->|Applied by| n586
  n331 -->|Serves| n372
  n331 -->|Applied by| n169
  n331 -->|Applied by| n172
  n332 -->|Serves| n365
  n332 -->|Applied by| n100
  n332 -->|Applied by| n142
  n333 -->|Serves| n365
  n333 -->|Applied by| n30
  n333 -->|Applied by| n23
  n333 -->|Applied by| n15
  n333 -->|Applied by| n12
  n334 -->|Serves| n375
  n334 -->|Applied by| n586
  n334 -->|Applied by| n685
  n335 -->|Serves| n373
  n336 -->|Serves| n372
  n336 -->|Applied by| n163
  n336 -->|Applied by| n686
  n337 -->|Serves| n365
  n337 -->|Applied by| n663
  n337 -->|Applied by| n667
  n337 -->|Applied by| n657
  n337 -->|Applied by| n658
  n337 -->|Applied by| n661
  n337 -->|Applied by| n662
  n338 -->|Serves| n365
  n338 -->|Applied by| n93
  n338 -->|Applied by| n193
  n338 -->|Applied by| n563
  n338 -->|Applied by| n560
  n339 -->|Serves| n365
  n339 -->|Applied by| n187
  n339 -->|Applied by| n32
  n339 -->|Applied by| n129
  n340 -->|Serves| n365
  n340 -->|Applied by| n163
  n340 -->|Applied by| n162
  n341 -->|Serves| n372
  n341 -->|Applied by| n177
  n341 -->|Applied by| n115
  n342 -->|Serves| n372
  n342 -->|Applied by| n163
  n342 -->|Applied by| n162
  n342 -->|Applied by| n180
  n342 -->|Applied by| n187
  n342 -->|Applied by| n175
  n343 -->|Serves| n375
  n343 -->|Applied by| n182
  n343 -->|Applied by| n163
  n343 -->|Applied by| n162
  n343 -->|Applied by| n184
  n343 -->|Applied by| n223
  n343 -->|Applied by| n93
  n344 -->|Serves| n375
  n344 -->|Applied by| n182
  n344 -->|Applied by| n175
  n344 -->|Applied by| n126
  n344 -->|Applied by| n119
  n344 -->|Applied by| n226
  n344 -->|Applied by| n225
  n345 -->|Serves| n365
  n345 -->|Applied by| n148
  n345 -->|Applied by| n656
  n346 -->|Serves| n372
  n346 -->|Applied by| n678
  n346 -->|Applied by| n200
  n346 -->|Applied by| n163
  n346 -->|Applied by| n12
  n346 -->|Applied by| n15
  n347 -->|Serves| n365
  n347 -->|Applied by| n175
  n347 -->|Applied by| n163
  n347 -->|Applied by| n182
  n348 -->|Serves| n372
  n348 -->|Applied by| n163
  n348 -->|Applied by| n686
  n349 -->|Serves| n372
  n349 -->|Applied by| n178
  n349 -->|Applied by| n161
  n350 -->|Serves| n365
  n350 -->|Applied by| n162
  n350 -->|Applied by| n172
  n350 -->|Applied by| n190
  n350 -->|Applied by| n23
  n351 -->|Serves| n375
  n351 -->|Applied by| n182
  n351 -->|Applied by| n126
  n351 -->|Applied by| n307
  n351 -->|Applied by| n308
  n351 -->|Applied by| n93
  n351 -->|Applied by| n175
  n351 -->|Applied by| n108
  n352 -->|Serves| n365
  n352 -->|Applied by| n281
  n352 -->|Applied by| n639
  n352 -->|Applied by| n624
  n352 -->|Applied by| n572
  n353 -->|Serves| n365
  n353 -->|Applied by| n19
  n353 -->|Applied by| n134
  n353 -->|Applied by| n130
  n353 -->|Applied by| n175
  n354 -->|Serves| n365
  n354 -->|Applied by| n311
  n354 -->|Applied by| n314
  n354 -->|Applied by| n313
  n355 -->|Serves| n375
  n355 -->|Applied by| n640
  n355 -->|Applied by| n637
  n355 -->|Applied by| n581
  n355 -->|Applied by| n580
  n356 -->|Serves| n365
  n356 -->|Applied by| n122
  n356 -->|Applied by| n116
  n356 -->|Applied by| n666
  n356 -->|Applied by| n671
  n356 -->|Applied by| n669
  n356 -->|Applied by| n610
  n356 -->|Applied by| n583
  n357 -->|Serves| n366
  n357 -->|Applied by| n297
  n357 -->|Applied by| n295
  n357 -->|Applied by| n282
  n357 -->|Applied by| n278
  n357 -->|Applied by| n321
  n357 -->|Applied by| n323
  n357 -->|Applied by| n270
  n357 -->|Applied by| n276
  n357 -->|Applied by| n538
  n357 -->|Applied by| n539
  n357 -->|Applied by| n545
  n357 -->|Applied by| n544
  n357 -->|Applied by| n542
  n357 -->|Applied by| n541
  n358 -->|Serves| n365
  n358 -->|Applied by| n93
  n358 -->|Applied by| n193
  n358 -->|Applied by| n553
  n358 -->|Applied by| n563
  n358 -->|Applied by| n569
  n359 -->|Serves| n365
  n359 -->|Applied by| n163
  n359 -->|Applied by| n192
  n360 -->|Serves| n365
  n360 -->|Applied by| n175
  n360 -->|Applied by| n569
  n361 -->|Serves| n365
  n361 -->|Applied by| n175
  n361 -->|Applied by| n190
  n361 -->|Applied by| n182
  n362 -->|Serves| n372
  n362 -->|Applied by| n686
  n362 -->|Applied by| n678
  n362 -->|Applied by| n230
  n362 -->|Applied by| n232
  n362 -->|Applied by| n236
  n362 -->|Applied by| n240
  n362 -->|Applied by| n237
  n362 -->|Applied by| n229
  n362 -->|Applied by| n228
  n362 -->|Applied by| n238
  n362 -->|Applied by| n239
  n370 -->|Refines| n365
  n371 -->|Accepts| n370
  n376 -->|Releases| n30
  n377 -->|Releases| n30
  n377 -->|Assembled by| n526
  n378 -->|Releases| n30
  n378 -->|Assembled by| n536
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
  n386 -->|Assembled by| n385
  n387 -->|Releases| n30
  n387 -->|Assembled by| n386
  n388 -->|Releases| n30
  n388 -->|Assembled by| n377
  n389 -->|Releases| n30
  n389 -->|Assembled by| n387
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
  n397 -->|Assembled by| n396
  n398 -->|Releases| n30
  n398 -->|Assembled by| n397
  n399 -->|Releases| n30
  n399 -->|Assembled by| n388
  n400 -->|Releases| n30
  n400 -->|Assembled by| n398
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
  n408 -->|Assembled by| n407
  n409 -->|Releases| n30
  n409 -->|Assembled by| n408
  n410 -->|Releases| n30
  n410 -->|Assembled by| n399
  n411 -->|Releases| n30
  n411 -->|Assembled by| n409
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
  n419 -->|Assembled by| n418
  n420 -->|Releases| n30
  n420 -->|Assembled by| n419
  n421 -->|Releases| n30
  n421 -->|Assembled by| n410
  n422 -->|Releases| n30
  n422 -->|Assembled by| n420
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
  n430 -->|Assembled by| n429
  n431 -->|Releases| n30
  n431 -->|Assembled by| n430
  n432 -->|Releases| n30
  n432 -->|Assembled by| n421
  n433 -->|Releases| n30
  n433 -->|Assembled by| n431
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
  n441 -->|Assembled by| n440
  n442 -->|Releases| n30
  n442 -->|Assembled by| n441
  n443 -->|Releases| n30
  n443 -->|Assembled by| n432
  n444 -->|Releases| n30
  n444 -->|Assembled by| n442
  n445 -->|Releases| n30
  n445 -->|Assembled by| n444
  n446 -->|Releases| n30
  n446 -->|Assembled by| n443
  n447 -->|Releases| n30
  n447 -->|Assembled by| n446
  n448 -->|Releases| n30
  n448 -->|Assembled by| n447
  n449 -->|Releases| n30
  n449 -->|Assembled by| n376
  n450 -->|Releases| n30
  n450 -->|Assembled by| n448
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
  n458 -->|Assembled by| n457
  n459 -->|Releases| n30
  n459 -->|Assembled by| n458
  n460 -->|Releases| n30
  n460 -->|Assembled by| n449
  n461 -->|Releases| n30
  n461 -->|Assembled by| n459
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
  n469 -->|Assembled by| n468
  n470 -->|Releases| n30
  n470 -->|Assembled by| n469
  n471 -->|Releases| n30
  n471 -->|Assembled by| n460
  n472 -->|Releases| n30
  n472 -->|Assembled by| n470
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
  n480 -->|Assembled by| n479
  n481 -->|Releases| n30
  n481 -->|Assembled by| n480
  n482 -->|Releases| n30
  n482 -->|Assembled by| n471
  n483 -->|Releases| n30
  n483 -->|Assembled by| n481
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
  n491 -->|Assembled by| n490
  n492 -->|Releases| n30
  n492 -->|Assembled by| n491
  n493 -->|Releases| n30
  n493 -->|Assembled by| n482
  n494 -->|Releases| n30
  n494 -->|Assembled by| n492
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
  n502 -->|Assembled by| n501
  n503 -->|Releases| n30
  n503 -->|Assembled by| n502
  n504 -->|Releases| n30
  n504 -->|Assembled by| n493
  n505 -->|Releases| n30
  n505 -->|Assembled by| n503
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
  n513 -->|Assembled by| n512
  n514 -->|Releases| n30
  n514 -->|Assembled by| n513
  n515 -->|Releases| n30
  n515 -->|Assembled by| n504
  n516 -->|Releases| n30
  n516 -->|Assembled by| n514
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
  n524 -->|Assembled by| n523
  n525 -->|Releases| n30
  n525 -->|Assembled by| n524
  n526 -->|Releases| n30
  n526 -->|Assembled by| n515
  n527 -->|Releases| n30
  n527 -->|Assembled by| n525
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
  n535 -->|Releases| n30
  n535 -->|Assembled by| n534
  n536 -->|Releases| n30
  n536 -->|Assembled by| n535
  n537 -->|In| n29
  n537 -->|Serves| n366
  n538 -->|In| n13
  n538 -->|In| n29
  n538 -->|Serves| n366
  n539 -->|In| n13
  n539 -->|In| n29
  n539 -->|Serves| n366
  n540 -->|Serves| n365
  n540 -->|Applied by| n23
  n541 -->|In| n13
  n541 -->|In| n29
  n541 -->|Serves| n366
  n542 -->|In| n13
  n542 -->|In| n29
  n542 -->|Serves| n366
  n543 -->|Serves| n366
  n543 -->|Applied by| n538
  n543 -->|Applied by| n539
  n543 -->|Applied by| n545
  n543 -->|Applied by| n544
  n543 -->|Applied by| n542
  n543 -->|Applied by| n541
  n543 -->|Applied by| n537
  n544 -->|In| n13
  n544 -->|In| n29
  n544 -->|Serves| n366
  n545 -->|In| n13
  n545 -->|In| n29
  n545 -->|Serves| n366
  n546 -->|Verifies| n562
  n546 -->|Verifies| n573
  n546 -->|In| n29
  n546 -->|Depends on| n571
  n546 -->|Depends on| n561
  n546 -->|Depends on| n239
  n547 -->|Verifies| n161
  n547 -->|Verifies| n700
  n547 -->|In| n29
  n547 -->|Depends on| n163
  n547 -->|Depends on| n20
  n547 -->|Depends on| n161
  n547 -->|Depends on| n3
  n547 -->|Depends on| n548
  n547 -->|Depends on| n239
  n549 -->|Verifies| n163
  n549 -->|Verifies| n192
  n549 -->|Verifies| n161
  n549 -->|Verifies| n700
  n549 -->|In| n29
  n549 -->|Depends on| n163
  n549 -->|Depends on| n20
  n549 -->|Depends on| n161
  n549 -->|Depends on| n130
  n549 -->|Depends on| n550
  n549 -->|Depends on| n239
  n551 -->|Verifies| n34
  n551 -->|Verifies| n163
  n551 -->|Verifies| n187
  n551 -->|In| n29
  n551 -->|Depends on| n34
  n551 -->|Depends on| n552
  n551 -->|Depends on| n163
  n551 -->|Depends on| n20
  n551 -->|Depends on| n3
  n551 -->|Depends on| n239
  n553 -->|Verifies| n163
  n553 -->|Verifies| n182
  n553 -->|Verifies| n187
  n553 -->|Verifies| n192
  n553 -->|Verifies| n172
  n553 -->|Verifies| n309
  n553 -->|Verifies| n322
  n553 -->|Verifies| n320
  n553 -->|Verifies| n290
  n553 -->|Verifies| n296
  n553 -->|Verifies| n279
  n553 -->|Verifies| n310
  n553 -->|In| n29
  n553 -->|Depends on| n163
  n553 -->|Depends on| n20
  n553 -->|Depends on| n3
  n553 -->|Depends on| n558
  n553 -->|Depends on| n239
  n554 -->|Verifies| n325
  n554 -->|Verifies| n40
  n554 -->|In| n29
  n554 -->|Depends on| n4
  n554 -->|Depends on| n40
  n554 -->|Depends on| n42
  n554 -->|Depends on| n239
  n555 -->|Verifies| n160
  n555 -->|Verifies| n261
  n555 -->|In| n29
  n555 -->|Depends on| n160
  n555 -->|Depends on| n261
  n555 -->|Depends on| n556
  n555 -->|Depends on| n239
  n557 -->|Verifies| n164
  n557 -->|Verifies| n171
  n557 -->|Verifies| n169
  n557 -->|Verifies| n184
  n557 -->|Verifies| n181
  n557 -->|In| n29
  n557 -->|Depends on| n164
  n557 -->|Depends on| n171
  n557 -->|Depends on| n169
  n557 -->|Depends on| n184
  n557 -->|Depends on| n181
  n557 -->|Depends on| n570
  n557 -->|Depends on| n239
  n559 -->|Amends| n558
  n562 -->|Implements| n571
  n562 -->|Depends on| n561
  n563 -->|Verifies| n111
  n563 -->|Verifies| n162
  n563 -->|Verifies| n190
  n563 -->|Verifies| n178
  n563 -->|Verifies| n177
  n563 -->|Verifies| n316
  n563 -->|In| n29
  n563 -->|Depends on| n111
  n563 -->|Depends on| n560
  n563 -->|Depends on| n133
  n563 -->|Depends on| n6
  n563 -->|Depends on| n18
  n563 -->|Depends on| n20
  n563 -->|Depends on| n137
  n563 -->|Depends on| n239
  n565 -->|Amends| n564
  n566 -->|Verifies| n161
  n566 -->|Verifies| n700
  n566 -->|In| n29
  n566 -->|Depends on| n163
  n566 -->|Depends on| n20
  n566 -->|Depends on| n161
  n566 -->|Depends on| n3
  n566 -->|Depends on| n564
  n566 -->|Depends on| n130
  n566 -->|Depends on| n239
  n568 -->|Verifies| n173
  n568 -->|In| n29
  n568 -->|Depends on| n173
  n568 -->|Depends on| n567
  n568 -->|Depends on| n239
  n569 -->|Verifies| n175
  n569 -->|In| n29
  n569 -->|Depends on| n175
  n569 -->|Depends on| n163
  n569 -->|Depends on| n20
  n569 -->|Depends on| n3
  n569 -->|Depends on| n239
  n572 -->|Chooses| n573
  n572 -->|Chooses| n562
  n572 -->|In| n29
  n573 -->|Implements| n571
  n573 -->|Depends on| n561
  n574 -->|Serves| n365
  n574 -->|Part of| n655
  n574 -->|Depends on| n20
  n574 -->|Depends on| n133
  n574 -->|Depends on| n137
  n574 -->|Depends on| n598
  n574 -->|Depends on| n589
  n574 -->|Depends on| n699
  n574 -->|Depends on| n641
  n575 -->|Verifies| n574
  n575 -->|In| n29
  n575 -->|Depends on| n574
  n575 -->|Depends on| n21
  n575 -->|Depends on| n137
  n575 -->|Depends on| n598
  n575 -->|Depends on| n576
  n575 -->|Depends on| n699
  n575 -->|Depends on| n239
  n577 -->|Serves| n365
  n577 -->|Part of| n655
  n577 -->|Depends on| n654
  n577 -->|Depends on| n603
  n577 -->|Depends on| n641
  n578 -->|Serves| n365
  n579 -->|Serves| n365
  n580 -->|In| n25
  n581 -->|In| n13
  n582 -->|Serves| n365
  n583 -->|Checks| n589
  n583 -->|Run by| n124
  n583 -->|Signed by| n607
  n584 -->|Checks| n589
  n584 -->|Run by| n101
  n584 -->|Signed by| n607
  n584 -->|Verifies| n271
  n584 -->|Verifies| n273
  n584 -->|Verifies| n272
  n584 -->|Verifies| n298
  n584 -->|Verifies| n299
  n584 -->|Verifies| n300
  n584 -->|Verifies| n317
  n584 -->|Verifies| n304
  n584 -->|Verifies| n303
  n584 -->|Verifies| n315
  n585 -->|Chooses| n623
  n585 -->|Chooses| n622
  n585 -->|In| n13
  n585 -->|In| n25
  n585 -->|Serves| n365
  n586 -->|In| n13
  n586 -->|Serves| n365
  n587 -->|Signed by| n607
  n588 -->|Serves| n365
  n589 -->|Produced by| n30
  n590 -->|Serves| n365
  n591 -->|Serves| n365
  n592 -->|Its obligations| n591
  n592 -->|Its obligations| n601
  n592 -->|Its obligations| n578
  n592 -->|Its obligations| n582
  n592 -->|Its obligations| n579
  n592 -->|Its obligations| n590
  n592 -->|Its obligations| n588
  n595 -->|Checks| n593
  n595 -->|Run by| n613
  n595 -->|Signed by| n607
  n597 -->|Serves| n365
  n599 -->|Ships| n653
  n599 -->|Requires| n602
  n599 -->|Requires| n627
  n599 -->|Requires| n600
  n599 -->|Programs assembled for| n13
  n599 -->|Follows the policy| n609
  n600 -->|Signed by| n607
  n601 -->|Serves| n365
  n602 -->|Signed by| n607
  n602 -->|Verifies| n618
  n604 -->|Amends (not in force)| n603
  n605 -->|Amends (not in force)| n603
  n606 -->|Amends (not in force)| n603
  n606 -->|Replaces (not in force)| n605
  n608 -->|Serves| n365
  n608 -->|Applied by| n626
  n609 -->|Its obligations| n591
  n609 -->|Its obligations| n579
  n610 -->|Ships| n589
  n610 -->|Ships| n593
  n610 -->|Requires| n587
  n610 -->|Deployed by| n93
  n610 -->|Programs assembled for| n13
  n610 -->|Follows the policy| n592
  n611 -->|Serves| n365
  n611 -->|Applied by| n625
  n611 -->|Applied by| n646
  n611 -->|Applied by| n650
  n611 -->|Applied by| n652
  n612 -->|Verifies| n613
  n612 -->|Verifies| n597
  n612 -->|In| n29
  n612 -->|Depends on| n613
  n612 -->|Depends on| n593
  n612 -->|Depends on| n597
  n612 -->|Depends on| n641
  n612 -->|Depends on| n596
  n612 -->|Depends on| n239
  n613 -->|Serves| n365
  n613 -->|Part of| n655
  n613 -->|Depends on| n593
  n613 -->|Depends on| n235
  n613 -->|Depends on| n597
  n613 -->|Depends on| n594
  n613 -->|Depends on| n641
  n614 -->|Verifies| n623
  n614 -->|Verifies| n622
  n614 -->|Verifies| n625
  n614 -->|In| n29
  n614 -->|Depends on| n644
  n614 -->|Depends on| n651
  n614 -->|Depends on| n654
  n614 -->|Depends on| n603
  n614 -->|Depends on| n631
  n614 -->|Depends on| n133
  n614 -->|Depends on| n137
  n614 -->|Depends on| n318
  n614 -->|Depends on| n239
  n615 -->|Verifies| n621
  n615 -->|In| n29
  n615 -->|Depends on| n654
  n615 -->|Depends on| n603
  n615 -->|Depends on| n133
  n615 -->|Depends on| n239
  n616 -->|In| n13
  n616 -->|In| n29
  n616 -->|Serves| n365
  n618 -->|Depends on| n617
  n619 -->|Serves| n365
  n619 -->|Applied by| n616
  n619 -->|Applied by| n620
  n620 -->|Chooses| n621
  n620 -->|In| n13
  n620 -->|Serves| n365
  n621 -->|Serves| n365
  n621 -->|Depends on| n654
  n621 -->|Depends on| n603
  n621 -->|Depends on| n133
  n622 -->|Serves| n365
  n622 -->|Depends on| n133
  n622 -->|Depends on| n135
  n622 -->|Depends on| n137
  n622 -->|Depends on| n138
  n622 -->|Depends on| n318
  n622 -->|Depends on| n631
  n623 -->|Serves| n365
  n623 -->|Depends on| n654
  n623 -->|Depends on| n603
  n623 -->|Depends on| n133
  n623 -->|Depends on| n631
  n624 -->|Chooses| n623
  n624 -->|Chooses| n622
  n624 -->|Chooses| n625
  n624 -->|Chooses| n621
  n624 -->|In| n29
  n625 -->|Serves| n365
  n625 -->|Depends on| n644
  n625 -->|Depends on| n651
  n625 -->|Depends on| n631
  n625 -->|Depends on| n133
  n625 -->|Depends on| n137
  n626 -->|In| n13
  n626 -->|In| n25
  n627 -->|Signed by| n607
  n629 -->|Runs elsewhere| n599
  n629 -->|Its writer's settings| n628
  n630 -->|Serves| n365
  n630 -->|Part of| n655
  n630 -->|Depends on| n654
  n630 -->|Depends on| n603
  n630 -->|Depends on| n641
  n632 -->|Amends (not in force)| n631
  n633 -->|Amends (not in force)| n631
  n633 -->|Replaces (not in force)| n632
  n634 -->|Run by| n630
  n634 -->|Signed by| n607
  n636 -->|Requires| n634
  n636 -->|Deployed by| n577
  n636 -->|Programs assembled for| n13
  n636 -->|Follows the policy| n642
  n637 -->|In| n13
  n637 -->|In| n25
  n638 -->|Ships| n629
  n638 -->|Ships| n652
  n639 -->|In| n29
  n640 -->|In| n13
  n640 -->|In| n25
  n641 -->|Written in| n235
  n642 -->|Its obligations| n591
  n642 -->|Its obligations| n579
  n642 -->|Its obligations| n588
  n643 -->|Verifies| n630
  n643 -->|Verifies| n577
  n643 -->|In| n29
  n643 -->|Depends on| n630
  n643 -->|Depends on| n577
  n643 -->|Depends on| n654
  n643 -->|Depends on| n603
  n643 -->|Depends on| n635
  n643 -->|Depends on| n641
  n643 -->|Depends on| n239
  n645 -->|Its obligations| n579
  n646 -->|Chooses| n625
  n646 -->|In| n13
  n646 -->|Serves| n365
  n648 -->|Amends (not in force)| n647
  n649 -->|Amends (not in force)| n647
  n649 -->|Replaces (not in force)| n648
  n650 -->|Ships| n644
  n650 -->|Programs assembled for| n13
  n650 -->|Follows the policy| n645
  n652 -->|Runs elsewhere| n650
  n652 -->|Its writer's settings| n647
  n652 -->|Makes available, once shipped| n644
  n655 -->|Deployed in| n13
  n656 -->|Chooses| n618
  n656 -->|In| n13
  n656 -->|In| n25
  n657 -->|In| n13
  n657 -->|In| n29
  n657 -->|Serves| n365
  n658 -->|In| n13
  n658 -->|Serves| n365
  n659 -->|Serves| n365
  n659 -->|Depends on| n133
  n659 -->|Depends on| n660
  n659 -->|Depends on| n6
  n659 -->|Depends on| n18
  n659 -->|Depends on| n229
  n661 -->|In| n29
  n661 -->|Serves| n365
  n662 -->|In| n13
  n662 -->|Serves| n365
  n663 -->|In| n13
  n663 -->|Serves| n365
  n665 -->|Serves| n365
  n665 -->|Depends on| n137
  n666 -->|Serves| n365
  n666 -->|Depends on| n133
  n666 -->|Depends on| n671
  n666 -->|Depends on| n6
  n666 -->|Depends on| n18
  n666 -->|Depends on| n9
  n666 -->|Depends on| n169
  n667 -->|In| n29
  n667 -->|Serves| n365
  n668 -->|Serves| n365
  n668 -->|Depends on| n137
  n668 -->|Depends on| n182
  n668 -->|Depends on| n133
  n668 -->|Depends on| n196
  n668 -->|Depends on| n6
  n668 -->|Depends on| n18
  n669 -->|Refines| n365
  n670 -->|Accepts| n669
  n678 -->|Serves| n365
  n678 -->|Depends on| n134
  n678 -->|Depends on| n232
  n682 -->|Written in| n235
  n683 -->|Serves| n365
  n683 -->|Applied by| n686
  n683 -->|Applied by| n26
  n684 -->|Serves| n365
  n684 -->|Applied by| n686
  n684 -->|Applied by| n678
  n684 -->|Applied by| n26
  n685 -->|In| n13
  n685 -->|In| n29
  n685 -->|Serves| n365
  n686 -->|Serves| n365
  n686 -->|Serves| n372
  n686 -->|Depends on| n26
  n686 -->|Depends on| n679
  n686 -->|Depends on| n682
  n686 -->|Depends on| n680
  n686 -->|Depends on| n681
  n686 -->|Depends on| n674
  n686 -->|Depends on| n6
  n686 -->|Depends on| n10
  n686 -->|Depends on| n24
  n686 -->|Depends on| n133
  n686 -->|Depends on| n18
  n686 -->|Depends on| n9
  n687 -->|Defined by| n690
  n687 -->|Read in| n693
  n687 -->|Depends on| n690
  n688 -->|Defined by| n690
  n688 -->|Read in| n693
  n688 -->|Depends on| n690
  n689 -->|Defined by| n690
  n689 -->|Read in| n693
  n689 -->|Depends on| n690
  n689 -->|Depends on| n693
  n691 -->|Defined by| n690
  n691 -->|Read in| n693
  n691 -->|Depends on| n690
  n691 -->|Depends on| n689
  n692 -->|Defined by| n690
  n692 -->|Read in| n693
  n692 -->|Depends on| n690
  n692 -->|Depends on| n696
  n692 -->|Depends on| n689
  n693 -->|Defined by| n690
  n693 -->|Read by| n686
  n693 -->|Uses| n248
  n694 -->|Serves| n365
  n694 -->|Depends on| n697
  n694 -->|Depends on| n690
  n694 -->|Depends on| n695
  n694 -->|Depends on| n232
  n698 -->|Serves| n365
  n698 -->|Depends on| n690
  n698 -->|Depends on| n696
  n698 -->|Depends on| n133
  n698 -->|Depends on| n688
  n698 -->|Depends on| n689
  n698 -->|Depends on| n691
  n698 -->|Depends on| n687
  n698 -->|Depends on| n692
  n698 -->|Depends on| n18
  n698 -->|Depends on| n19
  n698 -->|Depends on| n232
  n700 -->|Serves| n365
  n700 -->|Depends on| n130
  n700 -->|Depends on| n699
  n700 -->|Depends on| n136
  n700 -->|Depends on| n138
  n700 -->|Depends on| n18
  n700 -->|Depends on| n19
  n700 -->|Depends on| n232
  n23 -.->|Depends on| n19
  n677 -.->|Depends on| n679
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n559,n565,n604,n605,n606,n632,n633,n648,n649 stroke-dasharray:4 3
  style n604 opacity:0.5
  style n605 opacity:0.5
  style n606 opacity:0.5
  style n632 opacity:0.5
  style n633 opacity:0.5
  style n648 opacity:0.5
  style n649 opacity:0.5
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
