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
    n261["TypeScript 7<br/><small>Package</small>"]:::unknown
    n262["Order of versions<br/><small>Function</small>"]:::held
    n263["web-tree-sitter<br/><small>Package</small>"]:::held
    n264["Grammar of YAML<br/><small>Package</small>"]:::unknown
  end
  subgraph page["Trame · The page"]
    n265["Bundle of the page<br/><small>Decision</small>"]:::neutral
    n266["How the engine makes a page<br/><small>Technical choice</small>"]:::held
    n267["The page's program<br/><small>Decision</small>"]:::neutral
    n268["The page is the library's<br/><small>Architecture decision</small>"]:::held
  end
  subgraph platform["Trame · Platform"]
    n269["Amendments go in the sources<br/><small>Technical choice</small>"]:::held
    n270["Checked by TypeScript 7<br/><small>Implementation</small>"]:::unknown
    n271["Checked by TypeScript 6<br/><small>Implementation</small>"]:::neutral
    n272["The TypeScript compiler reads the declarations<br/><small>Technical choice</small>"]:::held
    n273["System files, for reading<br/><small>Implementation</small>"]:::unknown
    n274["Trees on disk<br/><small>Implementation</small>"]:::unknown
    n275["System files, for writing<br/><small>Implementation</small>"]:::unknown
    n276["Each origin its source<br/><small>Technical choice</small>"]:::held
    n277["Where the engine's own files are<br/><small>Decision</small>"]:::neutral
    n278["The engine's own files sit beside its code<br/><small>Technical choice</small>"]:::held
    n279["esbuild<br/><small>Implementation</small>"]:::unknown
    n280["esbuild bundles the page's program<br/><small>Technical choice</small>"]:::unknown
    n281["Example process<br/><small>Function</small>"]:::held
    n282["Example project<br/><small>Decision</small>"]:::neutral
    n283["Scenarios write in memory, over the disk<br/><small>Technical choice</small>"]:::held
    n284["Scenarios run in memory<br/><small>Technical choice</small>"]:::held
    n285["Amendments in place<br/><small>Implementation</small>"]:::held
    n286["Lines shown on an exit in test<br/><small>Decision</small>"]:::neutral
    n287["Packages by their local path<br/><small>Implementation</small>"]:::held
    n288["Packages from the local registry<br/><small>Implementation</small>"]:::held
    n289["Where the local registry is<br/><small>Decision</small>"]:::neutral
    n290["What the scenarios run is measured by V8<br/><small>Technical choice</small>"]:::held
    n291["What the scenarios run is measured by V8<br/><small>Architecture decision</small>"]:::held
    n292["Files in memory, over the disk<br/><small>Implementation</small>"]:::held
    n293["Temporary directories in memory<br/><small>Decision</small>"]:::neutral
    n294["Terminal in memory<br/><small>Function</small>"]:::held
    n295["Command line<br/><small>Implementation</small>"]:::held
    n296["SHA-256 hashes<br/><small>Implementation</small>"]:::held
    n297["On a machine, Node.js reads, writes and runs<br/><small>Technical choice</small>"]:::unknown
    n298["Node paths<br/><small>Implementation</small>"]:::held
    n299["NodePlatform<br/><small>Technical choice</small>"]:::held
    n300["Node process<br/><small>Implementation</small>"]:::unknown
    n301["Node programs<br/><small>Implementation</small>"]:::unknown
    n302["Node terminal<br/><small>Implementation</small>"]:::unknown
    n303["No installer in test<br/><small>Implementation</small>"]:::held
    n304["No registry in test<br/><small>Function</small>"]:::held
    n305["npm installs<br/><small>Implementation</small>"]:::unknown
    n306["npm's reports<br/><small>Implementation</small>"]:::unknown
    n307["The sources of the origins are chosen<br/><small>Architecture decision</small>"]:::held
    n308["The sources of each origin<br/><small>Port</small>"]:::neutral
    n309["Packages by their origin<br/><small>Implementation</small>"]:::held
    n310["Each package comes from where its reference says<br/><small>Technical choice</small>"]:::held
    n311["TypeScript compiler<br/><small>Implementation</small>"]:::held
    n312["Results kept in the process<br/><small>Implementation</small>"]:::held
    n313["A run is kept while what it reads is as it was<br/><small>Technical choice</small>"]:::held
    n314["Runs kept in the process<br/><small>Implementation</small>"]:::held
    n315["In the scenarios, runs are kept in the process<br/><small>Technical choice</small>"]:::held
    n316["On a machine, runs are kept on disk<br/><small>Technical choice</small>"]:::unknown
    n317["Runs kept on disk<br/><small>Implementation</small>"]:::unknown
    n318["Stopped clock<br/><small>Function</small>"]:::held
    n319["System clock<br/><small>Implementation</small>"]:::unknown
    n320["Day of the scenarios<br/><small>Decision</small>"]:::neutral
    n321["Time of the scenarios<br/><small>Decision</small>"]:::neutral
    n322["Trame's prelude<br/><small>Implementation</small>"]:::held
    n323["tree-sitter reads the bodies<br/><small>Technical choice</small>"]:::unknown
    n324["tsx loader<br/><small>Implementation</small>"]:::held
    n325["tsx runs TypeScript<br/><small>Technical choice</small>"]:::held
    n326["Types checked by TypeScript 7<br/><small>Technical choice</small>"]:::unknown
    n327["Runner of TypeScript<br/><small>Decision</small>"]:::neutral
    n328["V8's coverage<br/><small>Implementation</small>"]:::held
    n329["tree-sitter in WebAssembly<br/><small>Implementation</small>"]:::unknown
  end
  subgraph principles["Trame · Principles"]
    n330["Who acts is declared<br/><small>Architecture decision</small>"]:::held
    n331["An amendment sits beside the value it changes<br/><small>Architecture decision</small>"]:::held
    n332["A change to a node is a claim<br/><small>Architecture decision</small>"]:::held
    n333["Trame runs the commands libraries offer<br/><small>Architecture decision</small>"]:::unknown
    n334["The data a product carries is a dataset<br/><small>Architecture decision</small>"]:::held
    n335["A product is delivered by a node of the graph<br/><small>Architecture decision</small>"]:::held
    n336["The engine: a graph like any product's<br/><small>Architecture decision</small>"]:::held
    n337["The engine is a provider, for Trame too<br/><small>Architecture decision</small>"]:::unknown
    n338["Every choice is a strategy of its domain<br/><small>Architecture decision</small>"]:::held
    n339["A literal in a body is an error<br/><small>Architecture decision</small>"]:::held
    n340["Evidence is sealed as its project chooses<br/><small>Architecture decision</small>"]:::unknown
    n341["Generations: frozen engines<br/><small>Architecture decision</small>"]:::held
    n342["The graph is written in TypeScript<br/><small>Architecture decision</small>"]:::held
    n343["The graph: the description of a product<br/><small>Architecture decision</small>"]:::held
    n344["The source carries the history<br/><small>Architecture decision</small>"]:::held
    n345["A key is made of its parts<br/><small>Architecture decision</small>"]:::held
    n346["A library is a Trame project, imported by path<br/><small>Architecture decision</small>"]:::held
    n347["A library is imported by its name<br/><small>Architecture decision</small>"]:::held
    n348["Every question of the machine is an add-on<br/><small>Architecture decision</small>"]:::unknown
    n349["Code holds no hidden decision<br/><small>Architecture decision</small>"]:::held
    n350["The prelude and the compiler know no kind of node<br/><small>Architecture decision</small>"]:::held
    n351["A literal in a kind or a view is an error<br/><small>Architecture decision</small>"]:::held
    n352["One output for each reader<br/><small>Architecture decision</small>"]:::held
    n353["The traversal API is the only way to read the graph<br/><small>Architecture decision</small>"]:::held
    n354["A package is used by its name<br/><small>Architecture decision</small>"]:::held
    n355["What a command does is played in memory first<br/><small>Architecture decision</small>"]:::held
    n356["The prelude: the runtime of the language<br/><small>Architecture decision</small>"]:::held
    n357["A run is kept while what it reads is as it was<br/><small>Architecture decision</small>"]:::unknown
    n358["Trame's SDLC runs with std's tooling<br/><small>Architecture decision</small>"]:::unknown
    n359["A version ships through the graph<br/><small>Architecture decision</small>"]:::unknown
    n360["A technology is chosen in one node<br/><small>Architecture decision</small>"]:::unknown
    n361["Trame builds Trame<br/><small>Architecture decision</small>"]:::held
    n362["Types checked by TypeScript 7<br/><small>Architecture decision</small>"]:::unknown
    n363["An undecided value blocks; it does not crash<br/><small>Architecture decision</small>"]:::held
    n364["Without evidence, a status is unknown<br/><small>Architecture decision</small>"]:::held
    n365["Kinds and views: the vocabulary, as reviewed files<br/><small>Architecture decision</small>"]:::held
    n366["The words are in catalogs<br/><small>Architecture decision</small>"]:::held
  end
  subgraph product["Trame · Product"]
    n367["Candidate dates<br/><small>Decision</small>"]:::neutral
    n368["Claim sets<br/><small>Decision</small>"]:::neutral
    n369["A specification that runs<br/><small>Goal</small>"]:::neutral
    n370["A technology is changed in one node<br/><small>Goal</small>"]:::neutral
    n371["Nodes drawn per kind<br/><small>Decision</small>"]:::neutral
    n372["Owners drawn at random<br/><small>Decision</small>"]:::neutral
    n373["Values drawn by the laws<br/><small>Decision</small>"]:::neutral
    n374["Sort problems by severity<br/><small>Requirement</small>"]:::held
    n375["Criteria of the sort by severity<br/><small>Acceptance criteria</small>"]:::held
    n376["A single source of truth<br/><small>Goal</small>"]:::neutral
    n377["Every choice is a strategy of its domain<br/><small>Goal</small>"]:::neutral
    n378["Values drawn by the laws of a structure<br/><small>Decision</small>"]:::neutral
    n379["What is generic is written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Trame · Releases"]
    n380["Generation 1<br/><small>Release</small>"]:::neutral
    n381["Generation 10<br/><small>Release</small>"]:::neutral
    n382["Generation 100<br/><small>Release</small>"]:::neutral
    n383["Generation 101<br/><small>Release</small>"]:::neutral
    n384["Generation 102<br/><small>Release</small>"]:::neutral
    n385["Generation 103<br/><small>Release</small>"]:::neutral
    n386["Generation 104<br/><small>Release</small>"]:::neutral
    n387["Generation 105<br/><small>Release</small>"]:::neutral
    n388["Generation 106<br/><small>Release</small>"]:::neutral
    n389["Generation 107<br/><small>Release</small>"]:::neutral
    n390["Generation 108<br/><small>Release</small>"]:::neutral
    n391["Generation 109<br/><small>Release</small>"]:::neutral
    n392["Generation 11<br/><small>Release</small>"]:::neutral
    n393["Generation 110<br/><small>Release</small>"]:::neutral
    n394["Generation 111<br/><small>Release</small>"]:::neutral
    n395["Generation 112<br/><small>Release</small>"]:::neutral
    n396["Generation 113<br/><small>Release</small>"]:::neutral
    n397["Generation 114<br/><small>Release</small>"]:::neutral
    n398["Generation 115<br/><small>Release</small>"]:::neutral
    n399["Generation 116<br/><small>Release</small>"]:::neutral
    n400["Generation 117<br/><small>Release</small>"]:::neutral
    n401["Generation 118<br/><small>Release</small>"]:::neutral
    n402["Generation 119<br/><small>Release</small>"]:::neutral
    n403["Generation 12<br/><small>Release</small>"]:::neutral
    n404["Generation 120<br/><small>Release</small>"]:::neutral
    n405["Generation 121<br/><small>Release</small>"]:::neutral
    n406["Generation 122<br/><small>Release</small>"]:::neutral
    n407["Generation 123<br/><small>Release</small>"]:::neutral
    n408["Generation 124<br/><small>Release</small>"]:::neutral
    n409["Generation 125<br/><small>Release</small>"]:::neutral
    n410["Generation 126<br/><small>Release</small>"]:::neutral
    n411["Generation 127<br/><small>Release</small>"]:::neutral
    n412["Generation 128<br/><small>Release</small>"]:::neutral
    n413["Generation 129<br/><small>Release</small>"]:::neutral
    n414["Generation 13<br/><small>Release</small>"]:::neutral
    n415["Generation 130<br/><small>Release</small>"]:::neutral
    n416["Generation 131<br/><small>Release</small>"]:::neutral
    n417["Generation 132<br/><small>Release</small>"]:::neutral
    n418["Generation 133<br/><small>Release</small>"]:::neutral
    n419["Generation 134<br/><small>Release</small>"]:::neutral
    n420["Generation 135<br/><small>Release</small>"]:::neutral
    n421["Generation 136<br/><small>Release</small>"]:::neutral
    n422["Generation 137<br/><small>Release</small>"]:::neutral
    n423["Generation 138<br/><small>Release</small>"]:::neutral
    n424["Generation 139<br/><small>Release</small>"]:::neutral
    n425["Generation 14<br/><small>Release</small>"]:::neutral
    n426["Generation 140<br/><small>Release</small>"]:::neutral
    n427["Generation 141<br/><small>Release</small>"]:::neutral
    n428["Generation 142<br/><small>Release</small>"]:::neutral
    n429["Generation 143<br/><small>Release</small>"]:::neutral
    n430["Generation 144<br/><small>Release</small>"]:::neutral
    n431["Generation 145<br/><small>Release</small>"]:::neutral
    n432["Generation 146<br/><small>Release</small>"]:::neutral
    n433["Generation 147<br/><small>Release</small>"]:::neutral
    n434["Generation 148<br/><small>Release</small>"]:::neutral
    n435["Generation 149<br/><small>Release</small>"]:::neutral
    n436["Generation 15<br/><small>Release</small>"]:::neutral
    n437["Generation 150<br/><small>Release</small>"]:::neutral
    n438["Generation 151<br/><small>Release</small>"]:::neutral
    n439["Generation 152<br/><small>Release</small>"]:::neutral
    n440["Generation 153<br/><small>Release</small>"]:::neutral
    n441["Generation 154<br/><small>Release</small>"]:::neutral
    n442["Generation 155<br/><small>Release</small>"]:::neutral
    n443["Generation 156<br/><small>Release</small>"]:::neutral
    n444["Generation 157<br/><small>Release</small>"]:::neutral
    n445["Generation 158<br/><small>Release</small>"]:::neutral
    n446["Generation 159<br/><small>Release</small>"]:::neutral
    n447["Generation 16<br/><small>Release</small>"]:::neutral
    n448["Generation 160<br/><small>Release</small>"]:::neutral
    n449["Generation 161<br/><small>Release</small>"]:::neutral
    n450["Generation 162<br/><small>Release</small>"]:::neutral
    n451["Generation 17<br/><small>Release</small>"]:::neutral
    n452["Generation 18<br/><small>Release</small>"]:::neutral
    n453["Generation 19<br/><small>Release</small>"]:::neutral
    n454["Generation 2<br/><small>Release</small>"]:::neutral
    n455["Generation 20<br/><small>Release</small>"]:::neutral
    n456["Generation 21<br/><small>Release</small>"]:::neutral
    n457["Generation 22<br/><small>Release</small>"]:::neutral
    n458["Generation 23<br/><small>Release</small>"]:::neutral
    n459["Generation 24<br/><small>Release</small>"]:::neutral
    n460["Generation 25<br/><small>Release</small>"]:::neutral
    n461["Generation 26<br/><small>Release</small>"]:::neutral
    n462["Generation 27<br/><small>Release</small>"]:::neutral
    n463["Generation 28<br/><small>Release</small>"]:::neutral
    n464["Generation 29<br/><small>Release</small>"]:::neutral
    n465["Generation 3<br/><small>Release</small>"]:::neutral
    n466["Generation 30<br/><small>Release</small>"]:::neutral
    n467["Generation 31<br/><small>Release</small>"]:::neutral
    n468["Generation 32<br/><small>Release</small>"]:::neutral
    n469["Generation 33<br/><small>Release</small>"]:::neutral
    n470["Generation 34<br/><small>Release</small>"]:::neutral
    n471["Generation 35<br/><small>Release</small>"]:::neutral
    n472["Generation 36<br/><small>Release</small>"]:::neutral
    n473["Generation 37<br/><small>Release</small>"]:::neutral
    n474["Generation 38<br/><small>Release</small>"]:::neutral
    n475["Generation 39<br/><small>Release</small>"]:::neutral
    n476["Generation 4<br/><small>Release</small>"]:::neutral
    n477["Generation 40<br/><small>Release</small>"]:::neutral
    n478["Generation 41<br/><small>Release</small>"]:::neutral
    n479["Generation 42<br/><small>Release</small>"]:::neutral
    n480["Generation 43<br/><small>Release</small>"]:::neutral
    n481["Generation 44<br/><small>Release</small>"]:::neutral
    n482["Generation 45<br/><small>Release</small>"]:::neutral
    n483["Generation 46<br/><small>Release</small>"]:::neutral
    n484["Generation 47<br/><small>Release</small>"]:::neutral
    n485["Generation 48<br/><small>Release</small>"]:::neutral
    n486["Generation 49<br/><small>Release</small>"]:::neutral
    n487["Generation 5<br/><small>Release</small>"]:::neutral
    n488["Generation 50<br/><small>Release</small>"]:::neutral
    n489["Generation 51<br/><small>Release</small>"]:::neutral
    n490["Generation 52<br/><small>Release</small>"]:::neutral
    n491["Generation 53<br/><small>Release</small>"]:::neutral
    n492["Generation 54<br/><small>Release</small>"]:::neutral
    n493["Generation 55<br/><small>Release</small>"]:::neutral
    n494["Generation 56<br/><small>Release</small>"]:::neutral
    n495["Generation 57<br/><small>Release</small>"]:::neutral
    n496["Generation 58<br/><small>Release</small>"]:::neutral
    n497["Generation 59<br/><small>Release</small>"]:::neutral
    n498["Generation 6<br/><small>Release</small>"]:::neutral
    n499["Generation 60<br/><small>Release</small>"]:::neutral
    n500["Generation 61<br/><small>Release</small>"]:::neutral
    n501["Generation 62<br/><small>Release</small>"]:::neutral
    n502["Generation 63<br/><small>Release</small>"]:::neutral
    n503["Generation 64<br/><small>Release</small>"]:::neutral
    n504["Generation 65<br/><small>Release</small>"]:::neutral
    n505["Generation 66<br/><small>Release</small>"]:::neutral
    n506["Generation 67<br/><small>Release</small>"]:::neutral
    n507["Generation 68<br/><small>Release</small>"]:::neutral
    n508["Generation 69<br/><small>Release</small>"]:::neutral
    n509["Generation 7<br/><small>Release</small>"]:::neutral
    n510["Generation 70<br/><small>Release</small>"]:::neutral
    n511["Generation 71<br/><small>Release</small>"]:::neutral
    n512["Generation 72<br/><small>Release</small>"]:::neutral
    n513["Generation 73<br/><small>Release</small>"]:::neutral
    n514["Generation 74<br/><small>Release</small>"]:::neutral
    n515["Generation 75<br/><small>Release</small>"]:::neutral
    n516["Generation 76<br/><small>Release</small>"]:::neutral
    n517["Generation 77<br/><small>Release</small>"]:::neutral
    n518["Generation 78<br/><small>Release</small>"]:::neutral
    n519["Generation 79<br/><small>Release</small>"]:::neutral
    n520["Generation 8<br/><small>Release</small>"]:::neutral
    n521["Generation 80<br/><small>Release</small>"]:::neutral
    n522["Generation 81<br/><small>Release</small>"]:::neutral
    n523["Generation 82<br/><small>Release</small>"]:::neutral
    n524["Generation 83<br/><small>Release</small>"]:::neutral
    n525["Generation 84<br/><small>Release</small>"]:::neutral
    n526["Generation 85<br/><small>Release</small>"]:::neutral
    n527["Generation 86<br/><small>Release</small>"]:::neutral
    n528["Generation 87<br/><small>Release</small>"]:::neutral
    n529["Generation 88<br/><small>Release</small>"]:::neutral
    n530["Generation 89<br/><small>Release</small>"]:::neutral
    n531["Generation 9<br/><small>Release</small>"]:::neutral
    n532["Generation 90<br/><small>Release</small>"]:::neutral
    n533["Generation 91<br/><small>Release</small>"]:::neutral
    n534["Generation 92<br/><small>Release</small>"]:::neutral
    n535["Generation 93<br/><small>Release</small>"]:::neutral
    n536["Generation 94<br/><small>Release</small>"]:::neutral
    n537["Generation 95<br/><small>Release</small>"]:::neutral
    n538["Generation 96<br/><small>Release</small>"]:::neutral
    n539["Generation 97<br/><small>Release</small>"]:::neutral
    n540["Generation 98<br/><small>Release</small>"]:::neutral
    n541["Generation 99<br/><small>Release</small>"]:::neutral
  end
  subgraph rendering["Trame · Rendering"]
    n542["The formats of a command's documents<br/><small>Technical choice</small>"]:::held
    n543["Documents in Markdown<br/><small>Technical choice</small>"]:::held
    n544["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n545["Kinds and views say what; renderers say how<br/><small>Architecture decision</small>"]:::held
    n546["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n547["The page in HTML<br/><small>Technical choice</small>"]:::held
    n548["Trame's documents, rendered by the library of documents<br/><small>Architecture decision</small>"]:::held
    n549["Figures in the terminal, as text<br/><small>Technical choice</small>"]:::held
    n550["The terminal in plain text<br/><small>Technical choice</small>"]:::held
  end
  subgraph scenarios["Trame · Scenarios"]
    n551["Add-ons, in the order chosen<br/><small>Scenario</small>"]:::held
    n552["What an audience asks is written before the body<br/><small>Scenario</small>"]:::held
    n553["An entry point for callers to identify, in the example<br/><small>Decision</small>"]:::neutral
    n554["A body amended runs amended<br/><small>Scenario</small>"]:::held
    n555["A day an amendment of a body is in force<br/><small>Decision</small>"]:::neutral
    n556["Each branch classed by what decides it<br/><small>Scenario</small>"]:::held
    n557["Branches to class<br/><small>Decision</small>"]:::neutral
    n558["The described engine compiles the example<br/><small>Scenario</small>"]:::held
    n559["V8 counts each way<br/><small>Scenario</small>"]:::held
    n560["The documents write in the decided language<br/><small>Scenario</small>"]:::held
    n561["How the documents write what they show, checked<br/><small>Decision</small>"]:::neutral
    n562["EngineReckons<br/><small>Scenario</small>"]:::held
    n563["Shape of the example<br/><small>Decision</small>"]:::neutral
    n564["C7: the example plays signing in and being admitted (SignedInDrivers), the rules that guard a reservation<br/><small>Amendment</small>"]:::neutral
    n565["Expected differences on the example<br/><small>Decision</small>"]:::neutral
    n566["The names the sample add-ons give, and the order a choice gives them in: the second first.<br/><small>Decision</small>"]:::neutral
    n567["The first sample add-on<br/><small>Function</small>"]:::held
    n568["The graph as before<br/><small>Scenario</small>"]:::held
    n569["An entry point guarded by rules, in the example<br/><small>Decision</small>"]:::neutral
    n570["C7, the end: the example's support cancels only up to the agent's limit, a third rule that guards (AboveTheirLimit)<br/><small>Amendment</small>"]:::neutral
    n571["The rules that guard an entry point are built with it<br/><small>Scenario</small>"]:::held
    n572["What the scenario of the judgment answers<br/><small>Decision</small>"]:::neutral
    n573["A project judges harder, never softer<br/><small>Scenario</small>"]:::held
    n574["The laws of the kinds hold<br/><small>Scenario</small>"]:::held
    n575["What the engine's reckoning is checked with<br/><small>Decision</small>"]:::neutral
    n576["A sample extension point<br/><small>Port</small>"]:::neutral
    n577["The sample add-ons, second first<br/><small>Technical choice</small>"]:::held
    n578["The second sample add-on<br/><small>Function</small>"]:::held
    n579["A file with a type error<br/><small>Decision</small>"]:::neutral
    n580["TypeScript 7 checks as TypeScript 6 does<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["Trame · SDLC"]
    n581["Advance<br/><small>Entry point</small>"]:::held
    n582["A generation advanced in one command<br/><small>Scenario</small>"]:::held
    n583["Who advances, and what changes<br/><small>Decision</small>"]:::neutral
    n584["Set the repository's settings<br/><small>Entry point</small>"]:::held
    n585["The decisions of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n586["The rules of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n587["GitHub merges once it holds, asked in a session<br/><small>Technical choice</small>"]:::unknown
    n588["GitHub merges once it holds, asked by its command line<br/><small>Technical choice</small>"]:::unknown
    n589["The candidate is checked by programs<br/><small>Obligation</small>"]:::neutral
    n590["The candidate plays the laws<br/><small>Check</small>"]:::unknown
    n591["The candidate runs on the machine<br/><small>Check</small>"]:::unknown
    n592["The commands Trame takes from std<br/><small>Technical choice</small>"]:::held
    n593["The commands Trame takes from libs/commands<br/><small>Technical choice</small>"]:::unknown
    n594["What the scenarios run is measured<br/><small>Check</small>"]:::unknown
    n595["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n596["The candidate engine<br/><small>Artefact</small>"]:::unknown
    n597["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n598["The engine is verified<br/><small>Obligation</small>"]:::neutral
    n599["How a generation is made<br/><small>Policy</small>"]:::neutral
    n600["The graph page<br/><small>Artefact</small>"]:::unknown
    n601["How the graph page is opened<br/><small>Decision</small>"]:::neutral
    n602["The graph page opens<br/><small>Check</small>"]:::unknown
    n603["What the scenario of the graph page shows<br/><small>Decision</small>"]:::neutral
    n604["What the graph page is asked<br/><small>Function</small>"]:::held
    n605["How a generation advances<br/><small>Decision</small>"]:::neutral
    n606["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n607["The keys our people declare are those GitHub publishes<br/><small>Check</small>"]:::unknown
    n608["The language serves what it says<br/><small>Obligation</small>"]:::neutral
    n609["The machine has what Trame needs<br/><small>Check</small>"]:::unknown
    n610["How the repository merges into main<br/><small>Decision</small>"]:::neutral
    n611["D2, decided on 4 and 5 December: the repository's site is published on GitHub Pages by its workflow (SiteWorkflow)<br/><small>Amendment</small>"]:::neutral
    n612["C7: libs/access is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n613["C4: libs/signatures is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n614["Trame's maintainers<br/><small>Role</small>"]:::neutral
    n615["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n616["How a change merges<br/><small>Policy</small>"]:::neutral
    n617["The next generation<br/><small>Shipment</small>"]:::unknown
    n618["One site, made from the graphs<br/><small>Architecture decision</small>"]:::unknown
    n619["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
    n620["Open the graph page<br/><small>Entry point</small>"]:::held
    n621["Trame's settings, as std's commands read them<br/><small>Scenario</small>"]:::held
    n622["Trame's history is read on GitHub<br/><small>Scenario</small>"]:::held
    n623["Trame's history, on GitHub<br/><small>Technical choice</small>"]:::held
    n624["The machines Trame runs on<br/><small>Decision</small>"]:::neutral
    n625["What the machine runs, for Trame<br/><small>Function</small>"]:::unknown
    n626["Trame's page carries its day, and links to its history<br/><small>Architecture decision</small>"]:::held
    n627["Where Trame is, on the machine<br/><small>Technical choice</small>"]:::held
    n628["Where Trame is on GitHub<br/><small>Function</small>"]:::held
    n629["How a version is carried across Trame's repository<br/><small>Function</small>"]:::held
    n630["How Trame's pull requests are opened<br/><small>Function</small>"]:::held
    n631["Trame's settings in the scenarios<br/><small>Technical choice</small>"]:::held
    n632["How Trame's site is made<br/><small>Function</small>"]:::held
    n633["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n634["trame plan runs in the engine<br/><small>Check</small>"]:::unknown
    n635["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n636["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n637["Read the repository's settings<br/><small>Entry point</small>"]:::held
    n638["The repository's projects<br/><small>Decision</small>"]:::neutral
    n639["C7: libs/access is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n640["C4: libs/signatures is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n641["The repository is read from GitHub<br/><small>Check</small>"]:::unknown
    n642["The repository left by hand, in the scenario<br/><small>Decision</small>"]:::neutral
    n643["The repository as decided<br/><small>Shipment</small>"]:::unknown
    n644["The repository's work on a machine<br/><small>Technical choice</small>"]:::unknown
    n645["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n646["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n647["The SDLC on the machine<br/><small>Technical choice</small>"]:::unknown
    n648["What the programs of Trame's SDLC say<br/><small>Message catalog</small>"]:::neutral
    n649["How the repository is set<br/><small>Policy</small>"]:::neutral
    n650["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
    n651["The repository's site<br/><small>Artefact</small>"]:::unknown
    n652["The way of the site<br/><small>Policy</small>"]:::neutral
    n653["The site Trame takes from std<br/><small>Technical choice</small>"]:::held
    n654["When the site is made on GitHub<br/><small>Decision</small>"]:::neutral
    n655["C7: libs/access is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n656["C4: libs/signatures is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n657["The site on GitHub Pages<br/><small>Shipment</small>"]:::unknown
    n658["What the repository's site holds<br/><small>Decision</small>"]:::neutral
    n659["The site's workflow<br/><small>Artefact</small>"]:::unknown
    n660["The engine<br/><small>Artefact</small>"]:::unknown
    n661["Trame's repository<br/><small>Decision</small>"]:::neutral
    n662["Trame's SDLC<br/><small>Component</small>"]:::neutral
    n663["What the machine must also have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph shipping["Trame · Shipping"]
    n664["Every way, checked<br/><small>Technical choice</small>"]:::held
    n665["The key git signs with<br/><small>Technical choice</small>"]:::held
    n666["A measure recorded<br/><small>Function</small>"]:::held
    n667["Where measures are kept<br/><small>Decision</small>"]:::neutral
    n668["No key, in the scenarios<br/><small>Technical choice</small>"]:::held
    n669["Our keys, read on GitHub<br/><small>Technical choice</small>"]:::unknown
    n670["Trame's ways of sealing<br/><small>Technical choice</small>"]:::held
    n671["The fingerprint of a program<br/><small>Decision</small>"]:::neutral
    n672["Who a program is given<br/><small>Function</small>"]:::held
    n673["Evidence of the SDLC<br/><small>Function</small>"]:::held
    n674["The ways of sealing, in the scenarios<br/><small>Technical choice</small>"]:::held
    n675["The plan of a run elsewhere<br/><small>Function</small>"]:::held
    n676["Ship only what holds<br/><small>Requirement</small>"]:::held
    n677["Criteria of shipping only what holds<br/><small>Acceptance criteria</small>"]:::held
    n678["Where the SDLC's evidence is kept<br/><small>Decision</small>"]:::neutral
  end
  subgraph standards["Trame · Standards"]
    n679["The inspector protocol<br/><small>Standard</small>"]:::neutral
    n680["Source maps<br/><small>Standard</small>"]:::neutral
    n681["tree-sitter API<br/><small>Standard</small>"]:::neutral
    n682["TypeScript compiler API<br/><small>Standard</small>"]:::neutral
  end
  subgraph syntax["Trame · Syntax"]
    n683["What the engine's analyses answer<br/><small>Decision</small>"]:::neutral
    n684["What a check answered by a query reads<br/><small>Decision</small>"]:::neutral
    n685["Checks of a body<br/><small>Function</small>"]:::held
    n686["Captures<br/><small>Standard</small>"]:::neutral
    n687["Categories of literals<br/><small>Decision</small>"]:::neutral
    n688["How a literal is shown<br/><small>Decision</small>"]:::neutral
    n689["Roles of a literal<br/><small>Message catalog</small>"]:::neutral
    n690["tree-sitter says what it keeps aside<br/><small>Architecture decision</small>"]:::held
    n691["Every language is read alike, with tree-sitter<br/><small>Architecture decision</small>"]:::held
    n692["std's languages, read by the engine<br/><small>Technical choice</small>"]:::held
    n693["Syntax reader<br/><small>Function</small>"]:::held
  end
  subgraph terraform["Trame · Terraform"]
    n694["Attribute<br/><small>Syntax element</small>"]:::held
    n695["Comment<br/><small>Syntax element</small>"]:::held
    n696["Text<br/><small>Syntax element</small>"]:::held
    n697["HCL<br/><small>Standard</small>"]:::neutral
    n698["Value<br/><small>Syntax element</small>"]:::held
    n699["Module call<br/><small>Syntax element</small>"]:::held
    n700["Terraform<br/><small>Language</small>"]:::held
    n701["Checks of a Terraform module<br/><small>Function</small>"]:::held
    n702["What Terraform's resources may do<br/><small>Decision</small>"]:::neutral
    n703["Terraform modules<br/><small>Standard</small>"]:::neutral
    n704["Terraform's types<br/><small>Standard</small>"]:::neutral
    n705["Terraform writer<br/><small>Function</small>"]:::held
  end
  subgraph typescript["Trame · TypeScript"]
    n706["Names of a program<br/><small>Decision</small>"]:::neutral
    n707["TypeScript writer<br/><small>Function</small>"]:::held
  end
  n30 -->|Deployed in| n13
  n30 -->|Deployed in| n29
  n30 -->|Depends on| n5
  n34 -->|Serves| n377
  n34 -->|Depends on| n43
  n34 -->|Depends on| n36
  n34 -->|Depends on| n38
  n37 -->|Serves| n377
  n37 -->|Applied by| n38
  n37 -->|Applied by| n34
  n39 -->|Serves| n377
  n39 -->|Applied by| n35
  n39 -->|Applied by| n43
  n39 -->|Applied by| n36
  n39 -->|Applied by| n34
  n40 -->|Serves| n369
  n40 -->|Depends on| n41
  n44 -->|Serves| n369
  n44 -->|Applied by| n45
  n45 -->|In| n1
  n45 -->|Serves| n370
  n46 -->|Verifies| n116
  n46 -->|Verifies| n103
  n46 -->|In| n29
  n46 -->|Depends on| n116
  n46 -->|Depends on| n33
  n46 -->|Depends on| n20
  n46 -->|Depends on| n18
  n46 -->|Depends on| n133
  n46 -->|Depends on| n678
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
  n52 -->|Verifies| n693
  n52 -->|Verifies| n685
  n52 -->|Verifies| n329
  n52 -->|In| n29
  n52 -->|Depends on| n693
  n52 -->|Depends on| n685
  n52 -->|Depends on| n53
  n52 -->|Depends on| n232
  n52 -->|Depends on| n239
  n54 -->|Verifies| n295
  n54 -->|Verifies| n294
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
  n55 -->|Verifies| n707
  n55 -->|Verifies| n705
  n55 -->|Verifies| n200
  n55 -->|Verifies| n318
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
  n58 -->|Verifies| n314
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
  n60 -->|Verifies| n673
  n60 -->|In| n29
  n60 -->|Depends on| n102
  n60 -->|Depends on| n673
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
  n61 -->|Depends on| n678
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
  n64 -->|Depends on| n673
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
  n67 -->|Verifies| n288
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
  n67 -->|Depends on| n678
  n68 -->|Verifies| n126
  n68 -->|Verifies| n309
  n68 -->|Verifies| n287
  n68 -->|Verifies| n303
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
  n69 -->|Verifies| n666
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
  n69 -->|Depends on| n667
  n69 -->|Depends on| n137
  n69 -->|Depends on| n70
  n69 -->|Depends on| n239
  n71 -->|Verifies| n98
  n71 -->|Verifies| n304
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
  n72 -->|Verifies| n309
  n72 -->|Verifies| n287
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
  n76 -->|Verifies| n672
  n76 -->|In| n29
  n76 -->|Depends on| n672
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
  n82 -->|Verifies| n288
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
  n86 -->|Verifies| n673
  n86 -->|Verifies| n104
  n86 -->|Verifies| n186
  n86 -->|Verifies| n675
  n86 -->|Verifies| n296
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
  n86 -->|Depends on| n678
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
  n87 -->|Depends on| n678
  n87 -->|Depends on| n85
  n87 -->|Depends on| n79
  n87 -->|Depends on| n137
  n87 -->|Depends on| n239
  n88 -->|Verifies| n701
  n88 -->|In| n29
  n88 -->|Depends on| n693
  n88 -->|Depends on| n700
  n88 -->|Depends on| n701
  n88 -->|Depends on| n89
  n88 -->|Depends on| n239
  n90 -->|Verifies| n94
  n90 -->|Verifies| n95
  n90 -->|Verifies| n285
  n90 -->|In| n29
  n90 -->|Depends on| n94
  n90 -->|Depends on| n33
  n90 -->|Depends on| n20
  n90 -->|Depends on| n18
  n90 -->|Depends on| n137
  n90 -->|Depends on| n50
  n90 -->|Depends on| n239
  n92 -->|Serves| n369
  n92 -->|Depends on| n192
  n92 -->|Depends on| n229
  n93 -->|Serves| n369
  n93 -->|Part of| n30
  n93 -->|Depends on| n111
  n93 -->|Depends on| n167
  n93 -->|Depends on| n137
  n93 -->|Depends on| n133
  n93 -->|Depends on| n195
  n93 -->|Depends on| n193
  n93 -->|Depends on| n282
  n93 -->|Depends on| n320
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
  n94 -->|Serves| n376
  n94 -->|Part of| n30
  n94 -->|Depends on| n111
  n94 -->|Depends on| n95
  n94 -->|Depends on| n0
  n94 -->|Depends on| n27
  n94 -->|Depends on| n229
  n95 -->|Serves| n376
  n95 -->|Depends on| n111
  n95 -->|Depends on| n178
  n95 -->|Depends on| n19
  n95 -->|Depends on| n184
  n95 -->|Depends on| n182
  n95 -->|Depends on| n133
  n95 -->|Depends on| n18
  n95 -->|Depends on| n229
  n95 -->|Depends on| n127
  n96 -->|Serves| n369
  n96 -->|Part of| n30
  n96 -->|Depends on| n111
  n96 -->|Depends on| n97
  n96 -->|Depends on| n8
  n96 -->|Depends on| n18
  n96 -->|Depends on| n27
  n96 -->|Depends on| n229
  n97 -->|Serves| n369
  n97 -->|Depends on| n111
  n97 -->|Depends on| n161
  n97 -->|Depends on| n229
  n98 -->|Serves| n376
  n98 -->|Part of| n30
  n98 -->|Depends on| n111
  n98 -->|Depends on| n17
  n98 -->|Depends on| n254
  n98 -->|Depends on| n133
  n98 -->|Depends on| n6
  n98 -->|Depends on| n8
  n98 -->|Depends on| n18
  n98 -->|Depends on| n262
  n98 -->|Depends on| n27
  n98 -->|Depends on| n229
  n99 -->|Serves| n369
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
  n100 -->|Serves| n369
  n100 -->|Part of| n30
  n100 -->|Depends on| n111
  n100 -->|Depends on| n161
  n100 -->|Depends on| n97
  n100 -->|Depends on| n2
  n100 -->|Depends on| n143
  n100 -->|Depends on| n265
  n100 -->|Depends on| n142
  n100 -->|Depends on| n6
  n100 -->|Depends on| n8
  n100 -->|Depends on| n18
  n100 -->|Depends on| n27
  n100 -->|Depends on| n229
  n101 -->|Serves| n369
  n101 -->|Part of| n30
  n101 -->|Depends on| n111
  n101 -->|Depends on| n147
  n101 -->|Depends on| n27
  n101 -->|Depends on| n229
  n101 -->|Depends on| n92
  n102 -->|Serves| n676
  n102 -->|Depends on| n673
  n102 -->|Depends on| n6
  n102 -->|Depends on| n18
  n102 -->|Depends on| n229
  n103 -->|Serves| n676
  n103 -->|Depends on| n137
  n103 -->|Depends on| n673
  n103 -->|Depends on| n229
  n104 -->|Serves| n369
  n104 -->|Depends on| n92
  n104 -->|Depends on| n229
  n105 -->|Serves| n369
  n105 -->|Depends on| n32
  n106 -->|Serves| n369
  n106 -->|Part of| n30
  n106 -->|Depends on| n111
  n106 -->|Depends on| n105
  n106 -->|Depends on| n6
  n106 -->|Depends on| n8
  n106 -->|Depends on| n18
  n106 -->|Depends on| n27
  n106 -->|Depends on| n137
  n106 -->|Depends on| n229
  n107 -->|Serves| n369
  n107 -->|Part of| n30
  n107 -->|Depends on| n111
  n107 -->|Depends on| n113
  n107 -->|Depends on| n190
  n107 -->|Depends on| n27
  n107 -->|Depends on| n229
  n108 -->|Serves| n376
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
  n109 -->|Serves| n369
  n109 -->|Part of| n30
  n109 -->|Depends on| n111
  n109 -->|Depends on| n4
  n109 -->|Depends on| n27
  n110 -->|Serves| n377
  n110 -->|Applied by| n109
  n110 -->|Applied by| n170
  n110 -->|Applied by| n666
  n110 -->|Applied by| n667
  n111 -->|Serves| n369
  n111 -->|Depends on| n137
  n111 -->|Depends on| n163
  n111 -->|Depends on| n162
  n111 -->|Depends on| n175
  n111 -->|Depends on| n190
  n111 -->|Depends on| n177
  n111 -->|Depends on| n27
  n111 -->|Depends on| n20
  n111 -->|Depends on| n3
  n111 -->|Depends on| n374
  n111 -->|Depends on| n229
  n111 -->|Depends on| n133
  n111 -->|Depends on| n184
  n111 -->|Depends on| n113
  n111 -->|Depends on| n131
  n111 -->|Depends on| n178
  n111 -->|Depends on| n18
  n111 -->|Depends on| n6
  n111 -->|Depends on| n693
  n111 -->|Depends on| n180
  n111 -->|Depends on| n165
  n111 -->|Depends on| n170
  n111 -->|Depends on| n191
  n111 -->|Depends on| n182
  n112 -->|Serves| n369
  n112 -->|Depends on| n95
  n112 -->|Depends on| n103
  n112 -->|Depends on| n102
  n112 -->|Depends on| n673
  n112 -->|Depends on| n666
  n112 -->|Depends on| n104
  n112 -->|Depends on| n18
  n113 -->|Serves| n369
  n113 -->|Depends on| n192
  n113 -->|Depends on| n229
  n114 -->|Serves| n369
  n114 -->|Depends on| n267
  n114 -->|Depends on| n97
  n114 -->|Depends on| n161
  n114 -->|Depends on| n2
  n114 -->|Depends on| n143
  n114 -->|Depends on| n265
  n114 -->|Depends on| n18
  n114 -->|Depends on| n229
  n115 -->|Serves| n376
  n115 -->|Part of| n30
  n115 -->|Depends on| n111
  n115 -->|Depends on| n177
  n115 -->|Depends on| n8
  n115 -->|Depends on| n27
  n115 -->|Depends on| n229
  n116 -->|Serves| n676
  n116 -->|Part of| n30
  n116 -->|Depends on| n137
  n116 -->|Depends on| n111
  n116 -->|Depends on| n103
  n116 -->|Depends on| n673
  n116 -->|Depends on| n104
  n116 -->|Depends on| n8
  n116 -->|Depends on| n18
  n116 -->|Depends on| n27
  n116 -->|Depends on| n229
  n117 -->|Serves| n376
  n118 -->|Serves| n376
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
  n119 -->|Serves| n376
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
  n120 -->|Serves| n369
  n120 -->|Depends on| n111
  n120 -->|Depends on| n190
  n120 -->|Depends on| n27
  n121 -->|Serves| n369
  n121 -->|Part of| n30
  n121 -->|Depends on| n96
  n121 -->|Depends on| n20
  n122 -->|Serves| n676
  n122 -->|Part of| n30
  n122 -->|Depends on| n137
  n122 -->|Depends on| n111
  n122 -->|Depends on| n100
  n122 -->|Depends on| n161
  n122 -->|Depends on| n97
  n122 -->|Depends on| n673
  n122 -->|Depends on| n104
  n122 -->|Depends on| n675
  n122 -->|Depends on| n676
  n122 -->|Depends on| n2
  n122 -->|Depends on| n143
  n122 -->|Depends on| n671
  n122 -->|Depends on| n20
  n122 -->|Depends on| n113
  n122 -->|Depends on| n6
  n122 -->|Depends on| n8
  n122 -->|Depends on| n18
  n122 -->|Depends on| n27
  n122 -->|Depends on| n167
  n122 -->|Depends on| n229
  n122 -->|Depends on| n114
  n122 -->|Depends on| n693
  n122 -->|Depends on| n672
  n122 -->|Depends on| n112
  n122 -->|Depends on| n0
  n123 -->|Serves| n376
  n123 -->|Depends on| n140
  n123 -->|Depends on| n135
  n123 -->|Depends on| n133
  n123 -->|Depends on| n182
  n123 -->|Depends on| n117
  n123 -->|Depends on| n6
  n123 -->|Depends on| n18
  n123 -->|Depends on| n229
  n124 -->|Serves| n369
  n124 -->|Part of| n30
  n124 -->|Depends on| n111
  n124 -->|Depends on| n163
  n124 -->|Depends on| n190
  n124 -->|Depends on| n175
  n124 -->|Depends on| n27
  n124 -->|Depends on| n229
  n125 -->|Serves| n376
  n125 -->|Part of| n30
  n125 -->|Depends on| n111
  n125 -->|Depends on| n6
  n125 -->|Depends on| n8
  n125 -->|Depends on| n18
  n125 -->|Depends on| n262
  n125 -->|Depends on| n20
  n125 -->|Depends on| n137
  n125 -->|Depends on| n27
  n125 -->|Depends on| n229
  n126 -->|Serves| n376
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
  n143 -->|Serves| n369
  n143 -->|Depends on| n14
  n143 -->|Depends on| n141
  n144 -->|Serves| n369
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
  n157 -->|Serves| n376
  n159 -->|Serves| n376
  n159 -->|Applied by| n157
  n159 -->|Applied by| n235
  n160 -->|Serves| n376
  n161 -->|Serves| n369
  n161 -->|Depends on| n137
  n161 -->|Depends on| n133
  n161 -->|Depends on| n18
  n161 -->|Depends on| n192
  n161 -->|Depends on| n19
  n161 -->|Depends on| n200
  n161 -->|Depends on| n230
  n161 -->|Depends on| n132
  n162 -->|Serves| n369
  n162 -->|Depends on| n128
  n162 -->|Depends on| n181
  n162 -->|Depends on| n184
  n162 -->|Depends on| n19
  n162 -->|Depends on| n133
  n162 -->|Depends on| n240
  n162 -->|Depends on| n186
  n162 -->|Depends on| n137
  n163 -->|Serves| n369
  n163 -->|Depends on| n133
  n163 -->|Depends on| n374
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
  n163 -->|Depends on| n684
  n163 -->|Depends on| n683
  n163 -->|Depends on| n686
  n163 -->|Depends on| n34
  n163 -->|Depends on| n35
  n163 -->|Depends on| n4
  n164 -->|Serves| n369
  n165 -->|Serves| n369
  n165 -->|Depends on| n137
  n165 -->|Depends on| n185
  n165 -->|Depends on| n3
  n165 -->|Depends on| n237
  n167 -->|Serves| n369
  n167 -->|Depends on| n133
  n167 -->|Depends on| n195
  n167 -->|Depends on| n182
  n167 -->|Depends on| n6
  n167 -->|Depends on| n18
  n167 -->|Depends on| n9
  n167 -->|Depends on| n168
  n169 -->|Serves| n369
  n170 -->|Serves| n369
  n170 -->|Depends on| n137
  n170 -->|Depends on| n185
  n170 -->|Depends on| n237
  n171 -->|Serves| n369
  n172 -->|Serves| n369
  n172 -->|Depends on| n19
  n172 -->|Depends on| n230
  n172 -->|Depends on| n181
  n172 -->|Depends on| n184
  n172 -->|Depends on| n158
  n172 -->|Depends on| n171
  n172 -->|Depends on| n378
  n172 -->|Depends on| n133
  n172 -->|Depends on| n262
  n172 -->|Depends on| n160
  n172 -->|Depends on| n169
  n173 -->|Serves| n369
  n173 -->|Depends on| n374
  n173 -->|Depends on| n230
  n175 -->|Serves| n369
  n175 -->|Depends on| n10
  n175 -->|Depends on| n200
  n175 -->|Depends on| n134
  n175 -->|Depends on| n133
  n175 -->|Depends on| n371
  n175 -->|Depends on| n368
  n175 -->|Depends on| n171
  n175 -->|Depends on| n372
  n175 -->|Depends on| n373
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
  n177 -->|Serves| n376
  n177 -->|Depends on| n133
  n177 -->|Depends on| n184
  n177 -->|Depends on| n6
  n177 -->|Depends on| n18
  n177 -->|Depends on| n19
  n177 -->|Depends on| n237
  n178 -->|Serves| n376
  n178 -->|Depends on| n181
  n178 -->|Depends on| n19
  n178 -->|Depends on| n237
  n180 -->|Serves| n369
  n180 -->|Depends on| n133
  n180 -->|Depends on| n367
  n180 -->|Depends on| n179
  n180 -->|Depends on| n3
  n180 -->|Depends on| n178
  n180 -->|Depends on| n190
  n180 -->|Depends on| n235
  n181 -->|Serves| n369
  n181 -->|Depends on| n682
  n182 -->|Serves| n369
  n182 -->|Depends on| n133
  n182 -->|Depends on| n6
  n182 -->|Depends on| n18
  n182 -->|Depends on| n196
  n182 -->|Depends on| n19
  n182 -->|Depends on| n132
  n183 -->|Serves| n369
  n183 -->|Implements| n11
  n183 -->|Depends on| n6
  n183 -->|Depends on| n18
  n183 -->|Depends on| n9
  n183 -->|Depends on| n174
  n183 -->|Depends on| n24
  n184 -->|Serves| n369
  n184 -->|Depends on| n223
  n185 -->|Serves| n369
  n185 -->|Depends on| n20
  n186 -->|Serves| n369
  n186 -->|Depends on| n229
  n187 -->|Serves| n369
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
  n188 -->|Serves| n376
  n188 -->|Applied by| n172
  n188 -->|Applied by| n190
  n190 -->|Serves| n369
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
  n191 -->|Serves| n369
  n191 -->|Depends on| n6
  n191 -->|Depends on| n18
  n191 -->|Depends on| n133
  n191 -->|Depends on| n182
  n191 -->|Depends on| n166
  n192 -->|Serves| n369
  n192 -->|Depends on| n136
  n192 -->|Depends on| n133
  n192 -->|Depends on| n18
  n192 -->|Depends on| n19
  n192 -->|Depends on| n200
  n192 -->|Depends on| n230
  n193 -->|Refines| n369
  n194 -->|Accepts| n193
  n198 -->|Serves| n369
  n198 -->|Depends on| n199
  n200 -->|Serves| n369
  n200 -->|Depends on| n693
  n200 -->|Depends on| n685
  n200 -->|Depends on| n707
  n200 -->|Depends on| n700
  n200 -->|Depends on| n703
  n200 -->|Depends on| n705
  n200 -->|Depends on| n701
  n200 -->|Depends on| n14
  n200 -->|Depends on| n6
  n200 -->|Depends on| n18
  n200 -->|Depends on| n232
  n201 -->|Serves| n369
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
  n223 -->|Refines| n379
  n224 -->|Accepts| n223
  n226 -->|Refines| n379
  n227 -->|Accepts| n226
  n228 -->|Written in| n235
  n228 -->|Depends on| n235
  n229 -->|Written in| n235
  n229 -->|Depends on| n235
  n230 -->|Written in| n235
  n230 -->|Depends on| n235
  n231 -->|Serves| n376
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
  n243 -->|Serves| n376
  n245 -->|Serves| n376
  n247 -->|Serves| n376
  n250 -->|Serves| n376
  n251 -->|Serves| n376
  n253 -->|Serves| n376
  n255 -->|Serves| n376
  n256 -->|Serves| n376
  n257 -->|Serves| n376
  n262 -->|Serves| n376
  n266 -->|In| n13
  n266 -->|In| n29
  n266 -->|Serves| n370
  n268 -->|Serves| n369
  n268 -->|Applied by| n266
  n269 -->|Chooses| n285
  n269 -->|In| n13
  n269 -->|In| n29
  n269 -->|Serves| n370
  n270 -->|Implements| n31
  n270 -->|Uses| n261
  n270 -->|Uses| n252
  n270 -->|Depends on| n181
  n270 -->|Depends on| n18
  n271 -->|Implements| n31
  n271 -->|Depends on| n32
  n271 -->|Depends on| n181
  n272 -->|Chooses| n311
  n272 -->|In| n13
  n272 -->|In| n29
  n272 -->|Serves| n370
  n273 -->|Implements| n6
  n274 -->|Implements| n7
  n275 -->|Implements| n8
  n276 -->|Chooses| n287
  n276 -->|Chooses| n288
  n276 -->|In| n13
  n276 -->|In| n29
  n278 -->|Chooses| n322
  n278 -->|In| n13
  n278 -->|In| n29
  n278 -->|Serves| n370
  n279 -->|Implements| n2
  n279 -->|Uses| n246
  n280 -->|Chooses| n279
  n280 -->|In| n13
  n280 -->|In| n29
  n280 -->|Serves| n370
  n281 -->|Implements| n20
  n281 -->|Implements| n22
  n281 -->|Implements| n21
  n281 -->|Depends on| n282
  n281 -->|Depends on| n18
  n281 -->|Depends on| n137
  n281 -->|Depends on| n238
  n283 -->|Chooses| n292
  n283 -->|Chooses| n303
  n283 -->|In| n29
  n283 -->|Serves| n370
  n284 -->|Chooses| n294
  n284 -->|Chooses| n318
  n284 -->|Chooses| n304
  n284 -->|Chooses| n281
  n284 -->|In| n29
  n284 -->|Serves| n370
  n285 -->|Implements| n0
  n285 -->|Depends on| n6
  n285 -->|Depends on| n8
  n287 -->|Implements| n308
  n287 -->|Depends on| n7
  n287 -->|Depends on| n8
  n287 -->|Depends on| n6
  n287 -->|Depends on| n18
  n288 -->|Implements| n308
  n288 -->|Depends on| n7
  n288 -->|Depends on| n8
  n288 -->|Depends on| n6
  n288 -->|Depends on| n18
  n288 -->|Depends on| n289
  n288 -->|Depends on| n133
  n290 -->|Chooses| n328
  n290 -->|In| n13
  n290 -->|In| n29
  n291 -->|Serves| n370
  n291 -->|Applied by| n328
  n291 -->|Applied by| n290
  n292 -->|Implements| n6
  n292 -->|Implements| n8
  n292 -->|Implements| n7
  n292 -->|Implements| n33
  n292 -->|Depends on| n18
  n292 -->|Depends on| n293
  n292 -->|Depends on| n238
  n294 -->|Implements| n27
  n294 -->|Implements| n28
  n294 -->|Depends on| n286
  n294 -->|Depends on| n238
  n295 -->|Implements| n5
  n295 -->|Depends on| n27
  n295 -->|Depends on| n137
  n295 -->|Depends on| n131
  n295 -->|Depends on| n238
  n296 -->|Implements| n9
  n297 -->|Chooses| n273
  n297 -->|Chooses| n275
  n297 -->|Chooses| n274
  n297 -->|Chooses| n300
  n297 -->|Chooses| n301
  n297 -->|Chooses| n302
  n297 -->|Chooses| n319
  n297 -->|Chooses| n306
  n297 -->|Chooses| n305
  n297 -->|In| n13
  n297 -->|Serves| n370
  n298 -->|Implements| n18
  n299 -->|Chooses| n298
  n299 -->|Chooses| n296
  n299 -->|Chooses| n295
  n299 -->|Chooses| n312
  n299 -->|In| n13
  n299 -->|In| n29
  n299 -->|Serves| n370
  n300 -->|Implements| n20
  n300 -->|Depends on| n327
  n300 -->|Depends on| n138
  n301 -->|Implements| n22
  n301 -->|Depends on| n327
  n302 -->|Implements| n27
  n302 -->|Depends on| n238
  n303 -->|Implements| n16
  n303 -->|Depends on| n8
  n303 -->|Depends on| n18
  n303 -->|Depends on| n133
  n303 -->|Depends on| n253
  n304 -->|Implements| n17
  n305 -->|Implements| n16
  n306 -->|Implements| n17
  n307 -->|Serves| n370
  n307 -->|Applied by| n308
  n307 -->|Applied by| n276
  n307 -->|Applied by| n309
  n309 -->|Depends on| n308
  n310 -->|Chooses| n309
  n310 -->|In| n13
  n310 -->|In| n29
  n310 -->|Serves| n370
  n311 -->|Implements| n32
  n311 -->|Uses| n260
  n311 -->|Uses| n252
  n312 -->|Implements| n10
  n313 -->|Chooses| n183
  n313 -->|In| n13
  n313 -->|In| n29
  n313 -->|Serves| n370
  n314 -->|Implements| n24
  n315 -->|Chooses| n314
  n315 -->|In| n29
  n315 -->|Serves| n370
  n316 -->|Chooses| n317
  n316 -->|In| n13
  n316 -->|Serves| n370
  n317 -->|Implements| n24
  n317 -->|Depends on| n133
  n317 -->|Depends on| n277
  n317 -->|Depends on| n167
  n317 -->|Depends on| n174
  n318 -->|Implements| n3
  n318 -->|Depends on| n320
  n318 -->|Depends on| n321
  n319 -->|Implements| n3
  n319 -->|Depends on| n138
  n322 -->|Implements| n19
  n322 -->|Depends on| n277
  n323 -->|Chooses| n329
  n323 -->|In| n13
  n323 -->|In| n29
  n323 -->|Serves| n370
  n324 -->|Implements| n14
  n324 -->|Uses| n258
  n324 -->|Depends on| n19
  n324 -->|Depends on| n132
  n325 -->|Chooses| n324
  n325 -->|In| n13
  n325 -->|In| n29
  n325 -->|Serves| n370
  n326 -->|Chooses| n270
  n326 -->|In| n13
  n326 -->|In| n29
  n326 -->|Serves| n370
  n328 -->|Implements| n4
  n328 -->|Depends on| n679
  n328 -->|Depends on| n680
  n329 -->|Implements| n26
  n329 -->|Uses| n263
  n329 -->|Uses| n259
  n329 -->|Uses| n249
  n329 -->|Uses| n244
  n329 -->|Uses| n242
  n329 -->|Uses| n264
  n329 -->|Depends on| n238
  n330 -->|Serves| n369
  n330 -->|Applied by| n163
  n330 -->|Applied by| n108
  n331 -->|Serves| n376
  n331 -->|Applied by| n269
  n332 -->|Serves| n376
  n332 -->|Applied by| n163
  n332 -->|Applied by| n175
  n333 -->|Serves| n379
  n333 -->|Applied by| n592
  n333 -->|Applied by| n593
  n334 -->|Serves| n376
  n334 -->|Applied by| n169
  n334 -->|Applied by| n172
  n335 -->|Serves| n369
  n335 -->|Applied by| n100
  n335 -->|Applied by| n142
  n336 -->|Serves| n369
  n336 -->|Applied by| n30
  n336 -->|Applied by| n23
  n336 -->|Applied by| n15
  n336 -->|Applied by| n12
  n337 -->|Serves| n379
  n337 -->|Applied by| n593
  n337 -->|Applied by| n692
  n338 -->|Serves| n377
  n339 -->|Serves| n376
  n339 -->|Applied by| n163
  n339 -->|Applied by| n693
  n340 -->|Serves| n369
  n340 -->|Applied by| n670
  n340 -->|Applied by| n674
  n340 -->|Applied by| n664
  n340 -->|Applied by| n665
  n340 -->|Applied by| n668
  n340 -->|Applied by| n669
  n341 -->|Serves| n369
  n341 -->|Applied by| n93
  n341 -->|Applied by| n193
  n341 -->|Applied by| n568
  n341 -->|Applied by| n565
  n342 -->|Serves| n369
  n342 -->|Applied by| n187
  n342 -->|Applied by| n32
  n342 -->|Applied by| n129
  n343 -->|Serves| n369
  n343 -->|Applied by| n163
  n343 -->|Applied by| n162
  n344 -->|Serves| n376
  n344 -->|Applied by| n177
  n344 -->|Applied by| n115
  n345 -->|Serves| n376
  n345 -->|Applied by| n163
  n345 -->|Applied by| n162
  n345 -->|Applied by| n180
  n345 -->|Applied by| n187
  n345 -->|Applied by| n175
  n346 -->|Serves| n379
  n346 -->|Applied by| n182
  n346 -->|Applied by| n163
  n346 -->|Applied by| n162
  n346 -->|Applied by| n184
  n346 -->|Applied by| n223
  n346 -->|Applied by| n93
  n347 -->|Serves| n379
  n347 -->|Applied by| n182
  n347 -->|Applied by| n175
  n347 -->|Applied by| n126
  n347 -->|Applied by| n119
  n347 -->|Applied by| n226
  n347 -->|Applied by| n225
  n348 -->|Serves| n369
  n348 -->|Applied by| n148
  n348 -->|Applied by| n663
  n349 -->|Serves| n376
  n349 -->|Applied by| n685
  n349 -->|Applied by| n200
  n349 -->|Applied by| n163
  n349 -->|Applied by| n12
  n349 -->|Applied by| n15
  n350 -->|Serves| n369
  n350 -->|Applied by| n175
  n350 -->|Applied by| n163
  n350 -->|Applied by| n182
  n351 -->|Serves| n376
  n351 -->|Applied by| n163
  n351 -->|Applied by| n693
  n352 -->|Serves| n376
  n352 -->|Applied by| n178
  n352 -->|Applied by| n161
  n353 -->|Serves| n369
  n353 -->|Applied by| n162
  n353 -->|Applied by| n172
  n353 -->|Applied by| n190
  n353 -->|Applied by| n23
  n354 -->|Serves| n379
  n354 -->|Applied by| n182
  n354 -->|Applied by| n126
  n354 -->|Applied by| n309
  n354 -->|Applied by| n310
  n354 -->|Applied by| n93
  n354 -->|Applied by| n175
  n354 -->|Applied by| n108
  n355 -->|Serves| n369
  n355 -->|Applied by| n283
  n355 -->|Applied by| n646
  n355 -->|Applied by| n631
  n355 -->|Applied by| n577
  n356 -->|Serves| n369
  n356 -->|Applied by| n19
  n356 -->|Applied by| n134
  n356 -->|Applied by| n130
  n356 -->|Applied by| n175
  n357 -->|Serves| n369
  n357 -->|Applied by| n313
  n357 -->|Applied by| n316
  n357 -->|Applied by| n315
  n358 -->|Serves| n379
  n358 -->|Applied by| n647
  n358 -->|Applied by| n644
  n358 -->|Applied by| n588
  n358 -->|Applied by| n587
  n359 -->|Serves| n369
  n359 -->|Applied by| n122
  n359 -->|Applied by| n116
  n359 -->|Applied by| n673
  n359 -->|Applied by| n678
  n359 -->|Applied by| n676
  n359 -->|Applied by| n617
  n359 -->|Applied by| n590
  n360 -->|Serves| n370
  n360 -->|Applied by| n299
  n360 -->|Applied by| n297
  n360 -->|Applied by| n284
  n360 -->|Applied by| n280
  n360 -->|Applied by| n323
  n360 -->|Applied by| n325
  n360 -->|Applied by| n272
  n360 -->|Applied by| n278
  n360 -->|Applied by| n543
  n360 -->|Applied by| n544
  n360 -->|Applied by| n550
  n360 -->|Applied by| n549
  n360 -->|Applied by| n547
  n360 -->|Applied by| n546
  n361 -->|Serves| n369
  n361 -->|Applied by| n93
  n361 -->|Applied by| n193
  n361 -->|Applied by| n558
  n361 -->|Applied by| n568
  n361 -->|Applied by| n574
  n362 -->|Serves| n370
  n362 -->|Applied by| n31
  n362 -->|Applied by| n271
  n362 -->|Applied by| n270
  n362 -->|Applied by| n326
  n362 -->|Applied by| n261
  n363 -->|Serves| n369
  n363 -->|Applied by| n163
  n363 -->|Applied by| n192
  n364 -->|Serves| n369
  n364 -->|Applied by| n175
  n364 -->|Applied by| n574
  n365 -->|Serves| n369
  n365 -->|Applied by| n175
  n365 -->|Applied by| n190
  n365 -->|Applied by| n182
  n366 -->|Serves| n376
  n366 -->|Applied by| n693
  n366 -->|Applied by| n685
  n366 -->|Applied by| n230
  n366 -->|Applied by| n232
  n366 -->|Applied by| n236
  n366 -->|Applied by| n240
  n366 -->|Applied by| n237
  n366 -->|Applied by| n229
  n366 -->|Applied by| n228
  n366 -->|Applied by| n238
  n366 -->|Applied by| n239
  n374 -->|Refines| n369
  n375 -->|Accepts| n374
  n380 -->|Releases| n30
  n381 -->|Releases| n30
  n381 -->|Assembled by| n531
  n382 -->|Releases| n30
  n382 -->|Assembled by| n541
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
  n388 -->|Assembled by| n387
  n389 -->|Releases| n30
  n389 -->|Assembled by| n388
  n390 -->|Releases| n30
  n390 -->|Assembled by| n389
  n391 -->|Releases| n30
  n391 -->|Assembled by| n390
  n392 -->|Releases| n30
  n392 -->|Assembled by| n381
  n393 -->|Releases| n30
  n393 -->|Assembled by| n391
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
  n402 -->|Assembled by| n401
  n403 -->|Releases| n30
  n403 -->|Assembled by| n392
  n404 -->|Releases| n30
  n404 -->|Assembled by| n402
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
  n413 -->|Assembled by| n412
  n414 -->|Releases| n30
  n414 -->|Assembled by| n403
  n415 -->|Releases| n30
  n415 -->|Assembled by| n413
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
  n424 -->|Assembled by| n423
  n425 -->|Releases| n30
  n425 -->|Assembled by| n414
  n426 -->|Releases| n30
  n426 -->|Assembled by| n424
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
  n435 -->|Assembled by| n434
  n436 -->|Releases| n30
  n436 -->|Assembled by| n425
  n437 -->|Releases| n30
  n437 -->|Assembled by| n435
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
  n446 -->|Assembled by| n445
  n447 -->|Releases| n30
  n447 -->|Assembled by| n436
  n448 -->|Releases| n30
  n448 -->|Assembled by| n446
  n449 -->|Releases| n30
  n449 -->|Assembled by| n448
  n450 -->|Releases| n30
  n450 -->|Assembled by| n449
  n451 -->|Releases| n30
  n451 -->|Assembled by| n447
  n452 -->|Releases| n30
  n452 -->|Assembled by| n451
  n453 -->|Releases| n30
  n453 -->|Assembled by| n452
  n454 -->|Releases| n30
  n454 -->|Assembled by| n380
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
  n531 -->|Releases| n30
  n531 -->|Assembled by| n520
  n532 -->|Releases| n30
  n532 -->|Assembled by| n530
  n533 -->|Releases| n30
  n533 -->|Assembled by| n532
  n534 -->|Releases| n30
  n534 -->|Assembled by| n533
  n535 -->|Releases| n30
  n535 -->|Assembled by| n534
  n536 -->|Releases| n30
  n536 -->|Assembled by| n535
  n537 -->|Releases| n30
  n537 -->|Assembled by| n536
  n538 -->|Releases| n30
  n538 -->|Assembled by| n537
  n539 -->|Releases| n30
  n539 -->|Assembled by| n538
  n540 -->|Releases| n30
  n540 -->|Assembled by| n539
  n541 -->|Releases| n30
  n541 -->|Assembled by| n540
  n542 -->|In| n29
  n542 -->|Serves| n370
  n543 -->|In| n13
  n543 -->|In| n29
  n543 -->|Serves| n370
  n544 -->|In| n13
  n544 -->|In| n29
  n544 -->|Serves| n370
  n545 -->|Serves| n369
  n545 -->|Applied by| n23
  n546 -->|In| n13
  n546 -->|In| n29
  n546 -->|Serves| n370
  n547 -->|In| n13
  n547 -->|In| n29
  n547 -->|Serves| n370
  n548 -->|Serves| n370
  n548 -->|Applied by| n543
  n548 -->|Applied by| n544
  n548 -->|Applied by| n550
  n548 -->|Applied by| n549
  n548 -->|Applied by| n547
  n548 -->|Applied by| n546
  n548 -->|Applied by| n542
  n549 -->|In| n13
  n549 -->|In| n29
  n549 -->|Serves| n370
  n550 -->|In| n13
  n550 -->|In| n29
  n550 -->|Serves| n370
  n551 -->|Verifies| n567
  n551 -->|Verifies| n578
  n551 -->|In| n29
  n551 -->|Depends on| n576
  n551 -->|Depends on| n566
  n551 -->|Depends on| n239
  n552 -->|Verifies| n161
  n552 -->|Verifies| n707
  n552 -->|In| n29
  n552 -->|Depends on| n163
  n552 -->|Depends on| n20
  n552 -->|Depends on| n161
  n552 -->|Depends on| n3
  n552 -->|Depends on| n553
  n552 -->|Depends on| n239
  n554 -->|Verifies| n163
  n554 -->|Verifies| n192
  n554 -->|Verifies| n161
  n554 -->|Verifies| n707
  n554 -->|In| n29
  n554 -->|Depends on| n163
  n554 -->|Depends on| n20
  n554 -->|Depends on| n161
  n554 -->|Depends on| n130
  n554 -->|Depends on| n555
  n554 -->|Depends on| n239
  n556 -->|Verifies| n34
  n556 -->|Verifies| n163
  n556 -->|Verifies| n187
  n556 -->|In| n29
  n556 -->|Depends on| n34
  n556 -->|Depends on| n557
  n556 -->|Depends on| n163
  n556 -->|Depends on| n20
  n556 -->|Depends on| n3
  n556 -->|Depends on| n239
  n558 -->|Verifies| n163
  n558 -->|Verifies| n182
  n558 -->|Verifies| n187
  n558 -->|Verifies| n192
  n558 -->|Verifies| n172
  n558 -->|Verifies| n311
  n558 -->|Verifies| n324
  n558 -->|Verifies| n322
  n558 -->|Verifies| n292
  n558 -->|Verifies| n298
  n558 -->|Verifies| n281
  n558 -->|Verifies| n312
  n558 -->|In| n29
  n558 -->|Depends on| n163
  n558 -->|Depends on| n20
  n558 -->|Depends on| n3
  n558 -->|Depends on| n563
  n558 -->|Depends on| n239
  n559 -->|Verifies| n328
  n559 -->|Verifies| n40
  n559 -->|In| n29
  n559 -->|Depends on| n4
  n559 -->|Depends on| n40
  n559 -->|Depends on| n42
  n559 -->|Depends on| n239
  n560 -->|Verifies| n160
  n560 -->|Verifies| n262
  n560 -->|In| n29
  n560 -->|Depends on| n160
  n560 -->|Depends on| n262
  n560 -->|Depends on| n561
  n560 -->|Depends on| n239
  n562 -->|Verifies| n164
  n562 -->|Verifies| n171
  n562 -->|Verifies| n169
  n562 -->|Verifies| n184
  n562 -->|Verifies| n181
  n562 -->|In| n29
  n562 -->|Depends on| n164
  n562 -->|Depends on| n171
  n562 -->|Depends on| n169
  n562 -->|Depends on| n184
  n562 -->|Depends on| n181
  n562 -->|Depends on| n575
  n562 -->|Depends on| n239
  n564 -->|Amends| n563
  n567 -->|Implements| n576
  n567 -->|Depends on| n566
  n568 -->|Verifies| n111
  n568 -->|Verifies| n162
  n568 -->|Verifies| n190
  n568 -->|Verifies| n178
  n568 -->|Verifies| n177
  n568 -->|Verifies| n318
  n568 -->|In| n29
  n568 -->|Depends on| n111
  n568 -->|Depends on| n565
  n568 -->|Depends on| n133
  n568 -->|Depends on| n6
  n568 -->|Depends on| n18
  n568 -->|Depends on| n20
  n568 -->|Depends on| n137
  n568 -->|Depends on| n239
  n570 -->|Amends| n569
  n571 -->|Verifies| n161
  n571 -->|Verifies| n707
  n571 -->|In| n29
  n571 -->|Depends on| n163
  n571 -->|Depends on| n20
  n571 -->|Depends on| n161
  n571 -->|Depends on| n3
  n571 -->|Depends on| n569
  n571 -->|Depends on| n130
  n571 -->|Depends on| n239
  n573 -->|Verifies| n173
  n573 -->|In| n29
  n573 -->|Depends on| n173
  n573 -->|Depends on| n572
  n573 -->|Depends on| n239
  n574 -->|Verifies| n175
  n574 -->|In| n29
  n574 -->|Depends on| n175
  n574 -->|Depends on| n163
  n574 -->|Depends on| n20
  n574 -->|Depends on| n3
  n574 -->|Depends on| n239
  n577 -->|Chooses| n578
  n577 -->|Chooses| n567
  n577 -->|In| n29
  n578 -->|Implements| n576
  n578 -->|Depends on| n566
  n580 -->|Verifies| n271
  n580 -->|Verifies| n270
  n580 -->|In| n29
  n580 -->|Depends on| n31
  n580 -->|Depends on| n271
  n580 -->|Depends on| n189
  n580 -->|Depends on| n579
  n580 -->|Depends on| n20
  n580 -->|Depends on| n18
  n580 -->|Depends on| n239
  n581 -->|Serves| n369
  n581 -->|Part of| n662
  n581 -->|Depends on| n20
  n581 -->|Depends on| n133
  n581 -->|Depends on| n137
  n581 -->|Depends on| n605
  n581 -->|Depends on| n596
  n581 -->|Depends on| n706
  n581 -->|Depends on| n648
  n582 -->|Verifies| n581
  n582 -->|In| n29
  n582 -->|Depends on| n581
  n582 -->|Depends on| n21
  n582 -->|Depends on| n137
  n582 -->|Depends on| n605
  n582 -->|Depends on| n583
  n582 -->|Depends on| n706
  n582 -->|Depends on| n239
  n584 -->|Serves| n369
  n584 -->|Part of| n662
  n584 -->|Depends on| n661
  n584 -->|Depends on| n610
  n584 -->|Depends on| n648
  n585 -->|Serves| n369
  n586 -->|Serves| n369
  n587 -->|In| n25
  n588 -->|In| n13
  n589 -->|Serves| n369
  n590 -->|Checks| n596
  n590 -->|Run by| n124
  n590 -->|Signed by| n614
  n591 -->|Checks| n596
  n591 -->|Run by| n101
  n591 -->|Signed by| n614
  n591 -->|Verifies| n273
  n591 -->|Verifies| n275
  n591 -->|Verifies| n274
  n591 -->|Verifies| n300
  n591 -->|Verifies| n301
  n591 -->|Verifies| n302
  n591 -->|Verifies| n319
  n591 -->|Verifies| n306
  n591 -->|Verifies| n305
  n591 -->|Verifies| n317
  n592 -->|Chooses| n630
  n592 -->|Chooses| n629
  n592 -->|In| n13
  n592 -->|In| n25
  n592 -->|Serves| n369
  n593 -->|In| n13
  n593 -->|Serves| n369
  n594 -->|Signed by| n614
  n595 -->|Serves| n369
  n596 -->|Produced by| n30
  n597 -->|Serves| n369
  n598 -->|Serves| n369
  n599 -->|Its obligations| n598
  n599 -->|Its obligations| n608
  n599 -->|Its obligations| n585
  n599 -->|Its obligations| n589
  n599 -->|Its obligations| n586
  n599 -->|Its obligations| n597
  n599 -->|Its obligations| n595
  n602 -->|Checks| n600
  n602 -->|Run by| n620
  n602 -->|Signed by| n614
  n604 -->|Serves| n369
  n606 -->|Ships| n660
  n606 -->|Requires| n609
  n606 -->|Requires| n634
  n606 -->|Requires| n607
  n606 -->|Programs assembled for| n13
  n606 -->|Follows the policy| n616
  n607 -->|Signed by| n614
  n608 -->|Serves| n369
  n609 -->|Signed by| n614
  n609 -->|Verifies| n625
  n611 -->|Amends (not in force)| n610
  n612 -->|Amends (not in force)| n610
  n613 -->|Amends (not in force)| n610
  n613 -->|Replaces (not in force)| n612
  n615 -->|Serves| n369
  n615 -->|Applied by| n633
  n616 -->|Its obligations| n598
  n616 -->|Its obligations| n586
  n617 -->|Ships| n596
  n617 -->|Ships| n600
  n617 -->|Requires| n594
  n617 -->|Deployed by| n93
  n617 -->|Programs assembled for| n13
  n617 -->|Follows the policy| n599
  n618 -->|Serves| n369
  n618 -->|Applied by| n632
  n618 -->|Applied by| n653
  n618 -->|Applied by| n657
  n618 -->|Applied by| n659
  n619 -->|Verifies| n620
  n619 -->|Verifies| n604
  n619 -->|In| n29
  n619 -->|Depends on| n620
  n619 -->|Depends on| n600
  n619 -->|Depends on| n604
  n619 -->|Depends on| n648
  n619 -->|Depends on| n603
  n619 -->|Depends on| n239
  n620 -->|Serves| n369
  n620 -->|Part of| n662
  n620 -->|Depends on| n600
  n620 -->|Depends on| n235
  n620 -->|Depends on| n604
  n620 -->|Depends on| n601
  n620 -->|Depends on| n648
  n621 -->|Verifies| n630
  n621 -->|Verifies| n629
  n621 -->|Verifies| n632
  n621 -->|In| n29
  n621 -->|Depends on| n651
  n621 -->|Depends on| n658
  n621 -->|Depends on| n661
  n621 -->|Depends on| n610
  n621 -->|Depends on| n638
  n621 -->|Depends on| n133
  n621 -->|Depends on| n137
  n621 -->|Depends on| n320
  n621 -->|Depends on| n239
  n622 -->|Verifies| n628
  n622 -->|In| n29
  n622 -->|Depends on| n661
  n622 -->|Depends on| n610
  n622 -->|Depends on| n133
  n622 -->|Depends on| n239
  n623 -->|In| n13
  n623 -->|In| n29
  n623 -->|Serves| n369
  n625 -->|Depends on| n624
  n626 -->|Serves| n369
  n626 -->|Applied by| n623
  n626 -->|Applied by| n627
  n627 -->|Chooses| n628
  n627 -->|In| n13
  n627 -->|Serves| n369
  n628 -->|Serves| n369
  n628 -->|Depends on| n661
  n628 -->|Depends on| n610
  n628 -->|Depends on| n133
  n629 -->|Serves| n369
  n629 -->|Depends on| n133
  n629 -->|Depends on| n135
  n629 -->|Depends on| n137
  n629 -->|Depends on| n138
  n629 -->|Depends on| n320
  n629 -->|Depends on| n638
  n630 -->|Serves| n369
  n630 -->|Depends on| n661
  n630 -->|Depends on| n610
  n630 -->|Depends on| n133
  n630 -->|Depends on| n638
  n631 -->|Chooses| n630
  n631 -->|Chooses| n629
  n631 -->|Chooses| n632
  n631 -->|Chooses| n628
  n631 -->|In| n29
  n632 -->|Serves| n369
  n632 -->|Depends on| n651
  n632 -->|Depends on| n658
  n632 -->|Depends on| n638
  n632 -->|Depends on| n133
  n632 -->|Depends on| n137
  n633 -->|In| n13
  n633 -->|In| n25
  n634 -->|Signed by| n614
  n636 -->|Runs elsewhere| n606
  n636 -->|Its writer's settings| n635
  n637 -->|Serves| n369
  n637 -->|Part of| n662
  n637 -->|Depends on| n661
  n637 -->|Depends on| n610
  n637 -->|Depends on| n648
  n639 -->|Amends (not in force)| n638
  n640 -->|Amends (not in force)| n638
  n640 -->|Replaces (not in force)| n639
  n641 -->|Run by| n637
  n641 -->|Signed by| n614
  n643 -->|Requires| n641
  n643 -->|Deployed by| n584
  n643 -->|Programs assembled for| n13
  n643 -->|Follows the policy| n649
  n644 -->|In| n13
  n644 -->|In| n25
  n645 -->|Ships| n636
  n645 -->|Ships| n659
  n646 -->|In| n29
  n647 -->|In| n13
  n647 -->|In| n25
  n648 -->|Written in| n235
  n649 -->|Its obligations| n598
  n649 -->|Its obligations| n586
  n649 -->|Its obligations| n595
  n650 -->|Verifies| n637
  n650 -->|Verifies| n584
  n650 -->|In| n29
  n650 -->|Depends on| n637
  n650 -->|Depends on| n584
  n650 -->|Depends on| n661
  n650 -->|Depends on| n610
  n650 -->|Depends on| n642
  n650 -->|Depends on| n648
  n650 -->|Depends on| n239
  n652 -->|Its obligations| n586
  n653 -->|Chooses| n632
  n653 -->|In| n13
  n653 -->|Serves| n369
  n655 -->|Amends (not in force)| n654
  n656 -->|Amends (not in force)| n654
  n656 -->|Replaces (not in force)| n655
  n657 -->|Ships| n651
  n657 -->|Programs assembled for| n13
  n657 -->|Follows the policy| n652
  n659 -->|Runs elsewhere| n657
  n659 -->|Its writer's settings| n654
  n659 -->|Makes available, once shipped| n651
  n662 -->|Deployed in| n13
  n663 -->|Chooses| n625
  n663 -->|In| n13
  n663 -->|In| n25
  n664 -->|In| n13
  n664 -->|In| n29
  n664 -->|Serves| n369
  n665 -->|In| n13
  n665 -->|Serves| n369
  n666 -->|Serves| n369
  n666 -->|Depends on| n133
  n666 -->|Depends on| n667
  n666 -->|Depends on| n6
  n666 -->|Depends on| n18
  n666 -->|Depends on| n229
  n668 -->|In| n29
  n668 -->|Serves| n369
  n669 -->|In| n13
  n669 -->|Serves| n369
  n670 -->|In| n13
  n670 -->|Serves| n369
  n672 -->|Serves| n369
  n672 -->|Depends on| n137
  n673 -->|Serves| n369
  n673 -->|Depends on| n133
  n673 -->|Depends on| n678
  n673 -->|Depends on| n6
  n673 -->|Depends on| n18
  n673 -->|Depends on| n9
  n673 -->|Depends on| n169
  n674 -->|In| n29
  n674 -->|Serves| n369
  n675 -->|Serves| n369
  n675 -->|Depends on| n137
  n675 -->|Depends on| n182
  n675 -->|Depends on| n133
  n675 -->|Depends on| n196
  n675 -->|Depends on| n6
  n675 -->|Depends on| n18
  n676 -->|Refines| n369
  n677 -->|Accepts| n676
  n685 -->|Serves| n369
  n685 -->|Depends on| n134
  n685 -->|Depends on| n232
  n689 -->|Written in| n235
  n690 -->|Serves| n369
  n690 -->|Applied by| n693
  n690 -->|Applied by| n26
  n691 -->|Serves| n369
  n691 -->|Applied by| n693
  n691 -->|Applied by| n685
  n691 -->|Applied by| n26
  n692 -->|In| n13
  n692 -->|In| n29
  n692 -->|Serves| n369
  n693 -->|Serves| n369
  n693 -->|Serves| n376
  n693 -->|Depends on| n26
  n693 -->|Depends on| n686
  n693 -->|Depends on| n689
  n693 -->|Depends on| n687
  n693 -->|Depends on| n688
  n693 -->|Depends on| n681
  n693 -->|Depends on| n6
  n693 -->|Depends on| n10
  n693 -->|Depends on| n24
  n693 -->|Depends on| n133
  n693 -->|Depends on| n18
  n693 -->|Depends on| n9
  n694 -->|Defined by| n697
  n694 -->|Read in| n700
  n694 -->|Depends on| n697
  n695 -->|Defined by| n697
  n695 -->|Read in| n700
  n695 -->|Depends on| n697
  n696 -->|Defined by| n697
  n696 -->|Read in| n700
  n696 -->|Depends on| n697
  n696 -->|Depends on| n700
  n698 -->|Defined by| n697
  n698 -->|Read in| n700
  n698 -->|Depends on| n697
  n698 -->|Depends on| n696
  n699 -->|Defined by| n697
  n699 -->|Read in| n700
  n699 -->|Depends on| n697
  n699 -->|Depends on| n703
  n699 -->|Depends on| n696
  n700 -->|Defined by| n697
  n700 -->|Read by| n693
  n700 -->|Uses| n248
  n701 -->|Serves| n369
  n701 -->|Depends on| n704
  n701 -->|Depends on| n697
  n701 -->|Depends on| n702
  n701 -->|Depends on| n232
  n705 -->|Serves| n369
  n705 -->|Depends on| n697
  n705 -->|Depends on| n703
  n705 -->|Depends on| n133
  n705 -->|Depends on| n695
  n705 -->|Depends on| n696
  n705 -->|Depends on| n698
  n705 -->|Depends on| n694
  n705 -->|Depends on| n699
  n705 -->|Depends on| n18
  n705 -->|Depends on| n19
  n705 -->|Depends on| n232
  n707 -->|Serves| n369
  n707 -->|Depends on| n130
  n707 -->|Depends on| n706
  n707 -->|Depends on| n136
  n707 -->|Depends on| n138
  n707 -->|Depends on| n18
  n707 -->|Depends on| n19
  n707 -->|Depends on| n232
  n23 -.->|Depends on| n19
  n684 -.->|Depends on| n686
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n564,n570,n611,n612,n613,n639,n640,n655,n656 stroke-dasharray:4 3
  style n611 opacity:0.5
  style n612 opacity:0.5
  style n613 opacity:0.5
  style n639 opacity:0.5
  style n640 opacity:0.5
  style n655 opacity:0.5
  style n656 opacity:0.5
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
