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
    n357["A rule's cases are measured<br/><small>Architecture decision</small>"]:::held
    n358["A run is kept while what it reads is as it was<br/><small>Architecture decision</small>"]:::unknown
    n359["A scenario decides for itself<br/><small>Architecture decision</small>"]:::held
    n360["Trame's SDLC runs with std's tooling<br/><small>Architecture decision</small>"]:::unknown
    n361["A version ships through the graph<br/><small>Architecture decision</small>"]:::unknown
    n362["A technology is chosen in one node<br/><small>Architecture decision</small>"]:::unknown
    n363["Trame builds Trame<br/><small>Architecture decision</small>"]:::held
    n364["Types checked by TypeScript 7<br/><small>Architecture decision</small>"]:::unknown
    n365["An undecided value blocks; it does not crash<br/><small>Architecture decision</small>"]:::held
    n366["Without evidence, a status is unknown<br/><small>Architecture decision</small>"]:::held
    n367["Kinds and views: the vocabulary, as reviewed files<br/><small>Architecture decision</small>"]:::held
    n368["The words are in catalogs<br/><small>Architecture decision</small>"]:::held
  end
  subgraph product["Trame · Product"]
    n369["Candidate dates<br/><small>Decision</small>"]:::neutral
    n370["Claim sets<br/><small>Decision</small>"]:::neutral
    n371["A specification that runs<br/><small>Goal</small>"]:::neutral
    n372["A technology is changed in one node<br/><small>Goal</small>"]:::neutral
    n373["Nodes drawn per kind<br/><small>Decision</small>"]:::neutral
    n374["Owners drawn at random<br/><small>Decision</small>"]:::neutral
    n375["Values drawn by the laws<br/><small>Decision</small>"]:::neutral
    n376["Sort problems by severity<br/><small>Requirement</small>"]:::held
    n377["Criteria of the sort by severity<br/><small>Acceptance criteria</small>"]:::held
    n378["A single source of truth<br/><small>Goal</small>"]:::neutral
    n379["Every choice is a strategy of its domain<br/><small>Goal</small>"]:::neutral
    n380["Values drawn by the laws of a structure<br/><small>Decision</small>"]:::neutral
    n381["What is generic is written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Trame · Releases"]
    n382["Generation 1<br/><small>Release</small>"]:::neutral
    n383["Generation 10<br/><small>Release</small>"]:::neutral
    n384["Generation 100<br/><small>Release</small>"]:::neutral
    n385["Generation 101<br/><small>Release</small>"]:::neutral
    n386["Generation 102<br/><small>Release</small>"]:::neutral
    n387["Generation 103<br/><small>Release</small>"]:::neutral
    n388["Generation 104<br/><small>Release</small>"]:::neutral
    n389["Generation 105<br/><small>Release</small>"]:::neutral
    n390["Generation 106<br/><small>Release</small>"]:::neutral
    n391["Generation 107<br/><small>Release</small>"]:::neutral
    n392["Generation 108<br/><small>Release</small>"]:::neutral
    n393["Generation 109<br/><small>Release</small>"]:::neutral
    n394["Generation 11<br/><small>Release</small>"]:::neutral
    n395["Generation 110<br/><small>Release</small>"]:::neutral
    n396["Generation 111<br/><small>Release</small>"]:::neutral
    n397["Generation 112<br/><small>Release</small>"]:::neutral
    n398["Generation 113<br/><small>Release</small>"]:::neutral
    n399["Generation 114<br/><small>Release</small>"]:::neutral
    n400["Generation 115<br/><small>Release</small>"]:::neutral
    n401["Generation 116<br/><small>Release</small>"]:::neutral
    n402["Generation 117<br/><small>Release</small>"]:::neutral
    n403["Generation 118<br/><small>Release</small>"]:::neutral
    n404["Generation 119<br/><small>Release</small>"]:::neutral
    n405["Generation 12<br/><small>Release</small>"]:::neutral
    n406["Generation 120<br/><small>Release</small>"]:::neutral
    n407["Generation 121<br/><small>Release</small>"]:::neutral
    n408["Generation 122<br/><small>Release</small>"]:::neutral
    n409["Generation 123<br/><small>Release</small>"]:::neutral
    n410["Generation 124<br/><small>Release</small>"]:::neutral
    n411["Generation 125<br/><small>Release</small>"]:::neutral
    n412["Generation 126<br/><small>Release</small>"]:::neutral
    n413["Generation 127<br/><small>Release</small>"]:::neutral
    n414["Generation 128<br/><small>Release</small>"]:::neutral
    n415["Generation 129<br/><small>Release</small>"]:::neutral
    n416["Generation 13<br/><small>Release</small>"]:::neutral
    n417["Generation 130<br/><small>Release</small>"]:::neutral
    n418["Generation 131<br/><small>Release</small>"]:::neutral
    n419["Generation 132<br/><small>Release</small>"]:::neutral
    n420["Generation 133<br/><small>Release</small>"]:::neutral
    n421["Generation 134<br/><small>Release</small>"]:::neutral
    n422["Generation 135<br/><small>Release</small>"]:::neutral
    n423["Generation 136<br/><small>Release</small>"]:::neutral
    n424["Generation 137<br/><small>Release</small>"]:::neutral
    n425["Generation 138<br/><small>Release</small>"]:::neutral
    n426["Generation 139<br/><small>Release</small>"]:::neutral
    n427["Generation 14<br/><small>Release</small>"]:::neutral
    n428["Generation 140<br/><small>Release</small>"]:::neutral
    n429["Generation 141<br/><small>Release</small>"]:::neutral
    n430["Generation 142<br/><small>Release</small>"]:::neutral
    n431["Generation 143<br/><small>Release</small>"]:::neutral
    n432["Generation 144<br/><small>Release</small>"]:::neutral
    n433["Generation 145<br/><small>Release</small>"]:::neutral
    n434["Generation 146<br/><small>Release</small>"]:::neutral
    n435["Generation 147<br/><small>Release</small>"]:::neutral
    n436["Generation 148<br/><small>Release</small>"]:::neutral
    n437["Generation 149<br/><small>Release</small>"]:::neutral
    n438["Generation 15<br/><small>Release</small>"]:::neutral
    n439["Generation 150<br/><small>Release</small>"]:::neutral
    n440["Generation 151<br/><small>Release</small>"]:::neutral
    n441["Generation 152<br/><small>Release</small>"]:::neutral
    n442["Generation 153<br/><small>Release</small>"]:::neutral
    n443["Generation 154<br/><small>Release</small>"]:::neutral
    n444["Generation 155<br/><small>Release</small>"]:::neutral
    n445["Generation 156<br/><small>Release</small>"]:::neutral
    n446["Generation 157<br/><small>Release</small>"]:::neutral
    n447["Generation 158<br/><small>Release</small>"]:::neutral
    n448["Generation 159<br/><small>Release</small>"]:::neutral
    n449["Generation 16<br/><small>Release</small>"]:::neutral
    n450["Generation 160<br/><small>Release</small>"]:::neutral
    n451["Generation 161<br/><small>Release</small>"]:::neutral
    n452["Generation 162<br/><small>Release</small>"]:::neutral
    n453["Generation 163<br/><small>Release</small>"]:::neutral
    n454["Generation 17<br/><small>Release</small>"]:::neutral
    n455["Generation 18<br/><small>Release</small>"]:::neutral
    n456["Generation 19<br/><small>Release</small>"]:::neutral
    n457["Generation 2<br/><small>Release</small>"]:::neutral
    n458["Generation 20<br/><small>Release</small>"]:::neutral
    n459["Generation 21<br/><small>Release</small>"]:::neutral
    n460["Generation 22<br/><small>Release</small>"]:::neutral
    n461["Generation 23<br/><small>Release</small>"]:::neutral
    n462["Generation 24<br/><small>Release</small>"]:::neutral
    n463["Generation 25<br/><small>Release</small>"]:::neutral
    n464["Generation 26<br/><small>Release</small>"]:::neutral
    n465["Generation 27<br/><small>Release</small>"]:::neutral
    n466["Generation 28<br/><small>Release</small>"]:::neutral
    n467["Generation 29<br/><small>Release</small>"]:::neutral
    n468["Generation 3<br/><small>Release</small>"]:::neutral
    n469["Generation 30<br/><small>Release</small>"]:::neutral
    n470["Generation 31<br/><small>Release</small>"]:::neutral
    n471["Generation 32<br/><small>Release</small>"]:::neutral
    n472["Generation 33<br/><small>Release</small>"]:::neutral
    n473["Generation 34<br/><small>Release</small>"]:::neutral
    n474["Generation 35<br/><small>Release</small>"]:::neutral
    n475["Generation 36<br/><small>Release</small>"]:::neutral
    n476["Generation 37<br/><small>Release</small>"]:::neutral
    n477["Generation 38<br/><small>Release</small>"]:::neutral
    n478["Generation 39<br/><small>Release</small>"]:::neutral
    n479["Generation 4<br/><small>Release</small>"]:::neutral
    n480["Generation 40<br/><small>Release</small>"]:::neutral
    n481["Generation 41<br/><small>Release</small>"]:::neutral
    n482["Generation 42<br/><small>Release</small>"]:::neutral
    n483["Generation 43<br/><small>Release</small>"]:::neutral
    n484["Generation 44<br/><small>Release</small>"]:::neutral
    n485["Generation 45<br/><small>Release</small>"]:::neutral
    n486["Generation 46<br/><small>Release</small>"]:::neutral
    n487["Generation 47<br/><small>Release</small>"]:::neutral
    n488["Generation 48<br/><small>Release</small>"]:::neutral
    n489["Generation 49<br/><small>Release</small>"]:::neutral
    n490["Generation 5<br/><small>Release</small>"]:::neutral
    n491["Generation 50<br/><small>Release</small>"]:::neutral
    n492["Generation 51<br/><small>Release</small>"]:::neutral
    n493["Generation 52<br/><small>Release</small>"]:::neutral
    n494["Generation 53<br/><small>Release</small>"]:::neutral
    n495["Generation 54<br/><small>Release</small>"]:::neutral
    n496["Generation 55<br/><small>Release</small>"]:::neutral
    n497["Generation 56<br/><small>Release</small>"]:::neutral
    n498["Generation 57<br/><small>Release</small>"]:::neutral
    n499["Generation 58<br/><small>Release</small>"]:::neutral
    n500["Generation 59<br/><small>Release</small>"]:::neutral
    n501["Generation 6<br/><small>Release</small>"]:::neutral
    n502["Generation 60<br/><small>Release</small>"]:::neutral
    n503["Generation 61<br/><small>Release</small>"]:::neutral
    n504["Generation 62<br/><small>Release</small>"]:::neutral
    n505["Generation 63<br/><small>Release</small>"]:::neutral
    n506["Generation 64<br/><small>Release</small>"]:::neutral
    n507["Generation 65<br/><small>Release</small>"]:::neutral
    n508["Generation 66<br/><small>Release</small>"]:::neutral
    n509["Generation 67<br/><small>Release</small>"]:::neutral
    n510["Generation 68<br/><small>Release</small>"]:::neutral
    n511["Generation 69<br/><small>Release</small>"]:::neutral
    n512["Generation 7<br/><small>Release</small>"]:::neutral
    n513["Generation 70<br/><small>Release</small>"]:::neutral
    n514["Generation 71<br/><small>Release</small>"]:::neutral
    n515["Generation 72<br/><small>Release</small>"]:::neutral
    n516["Generation 73<br/><small>Release</small>"]:::neutral
    n517["Generation 74<br/><small>Release</small>"]:::neutral
    n518["Generation 75<br/><small>Release</small>"]:::neutral
    n519["Generation 76<br/><small>Release</small>"]:::neutral
    n520["Generation 77<br/><small>Release</small>"]:::neutral
    n521["Generation 78<br/><small>Release</small>"]:::neutral
    n522["Generation 79<br/><small>Release</small>"]:::neutral
    n523["Generation 8<br/><small>Release</small>"]:::neutral
    n524["Generation 80<br/><small>Release</small>"]:::neutral
    n525["Generation 81<br/><small>Release</small>"]:::neutral
    n526["Generation 82<br/><small>Release</small>"]:::neutral
    n527["Generation 83<br/><small>Release</small>"]:::neutral
    n528["Generation 84<br/><small>Release</small>"]:::neutral
    n529["Generation 85<br/><small>Release</small>"]:::neutral
    n530["Generation 86<br/><small>Release</small>"]:::neutral
    n531["Generation 87<br/><small>Release</small>"]:::neutral
    n532["Generation 88<br/><small>Release</small>"]:::neutral
    n533["Generation 89<br/><small>Release</small>"]:::neutral
    n534["Generation 9<br/><small>Release</small>"]:::neutral
    n535["Generation 90<br/><small>Release</small>"]:::neutral
    n536["Generation 91<br/><small>Release</small>"]:::neutral
    n537["Generation 92<br/><small>Release</small>"]:::neutral
    n538["Generation 93<br/><small>Release</small>"]:::neutral
    n539["Generation 94<br/><small>Release</small>"]:::neutral
    n540["Generation 95<br/><small>Release</small>"]:::neutral
    n541["Generation 96<br/><small>Release</small>"]:::neutral
    n542["Generation 97<br/><small>Release</small>"]:::neutral
    n543["Generation 98<br/><small>Release</small>"]:::neutral
    n544["Generation 99<br/><small>Release</small>"]:::neutral
  end
  subgraph rendering["Trame · Rendering"]
    n545["The formats of a command's documents<br/><small>Technical choice</small>"]:::held
    n546["Documents in Markdown<br/><small>Technical choice</small>"]:::held
    n547["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n548["Kinds and views say what; renderers say how<br/><small>Architecture decision</small>"]:::held
    n549["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n550["The page in HTML<br/><small>Technical choice</small>"]:::held
    n551["Trame's documents, rendered by the library of documents<br/><small>Architecture decision</small>"]:::held
    n552["Figures in the terminal, as text<br/><small>Technical choice</small>"]:::held
    n553["The terminal in plain text<br/><small>Technical choice</small>"]:::held
  end
  subgraph scenarios["Trame · Scenarios"]
    n554["Add-ons, in the order chosen<br/><small>Scenario</small>"]:::held
    n555["What an audience asks is written before the body<br/><small>Scenario</small>"]:::held
    n556["An entry point for callers to identify, in the example<br/><small>Decision</small>"]:::neutral
    n557["A body amended runs amended<br/><small>Scenario</small>"]:::held
    n558["A day an amendment of a body is in force<br/><small>Decision</small>"]:::neutral
    n559["Each branch classed by what decides it<br/><small>Scenario</small>"]:::held
    n560["Branches to class<br/><small>Decision</small>"]:::neutral
    n561["The described engine compiles the example<br/><small>Scenario</small>"]:::held
    n562["V8 counts each way<br/><small>Scenario</small>"]:::held
    n563["The documents write in the decided language<br/><small>Scenario</small>"]:::held
    n564["How the documents write what they show, checked<br/><small>Decision</small>"]:::neutral
    n565["EngineReckons<br/><small>Scenario</small>"]:::held
    n566["Shape of the example<br/><small>Decision</small>"]:::neutral
    n567["C7: the example plays signing in and being admitted (SignedInDrivers), the rules that guard a reservation<br/><small>Amendment</small>"]:::neutral
    n568["Expected differences on the example<br/><small>Decision</small>"]:::neutral
    n569["The names the sample add-ons give, and the order a choice gives them in: the second first.<br/><small>Decision</small>"]:::neutral
    n570["The first sample add-on<br/><small>Function</small>"]:::held
    n571["The graph as before<br/><small>Scenario</small>"]:::held
    n572["An entry point guarded by rules, in the example<br/><small>Decision</small>"]:::neutral
    n573["C7, the end: the example's support cancels only up to the agent's limit, a third rule that guards (AboveTheirLimit)<br/><small>Amendment</small>"]:::neutral
    n574["The rules that guard an entry point are built with it<br/><small>Scenario</small>"]:::held
    n575["What the scenario of the judgment answers<br/><small>Decision</small>"]:::neutral
    n576["A project judges harder, never softer<br/><small>Scenario</small>"]:::held
    n577["The laws of the kinds hold<br/><small>Scenario</small>"]:::held
    n578["What the engine's reckoning is checked with<br/><small>Decision</small>"]:::neutral
    n579["A sample extension point<br/><small>Port</small>"]:::neutral
    n580["The sample add-ons, second first<br/><small>Technical choice</small>"]:::held
    n581["The second sample add-on<br/><small>Function</small>"]:::held
    n582["A file with a type error<br/><small>Decision</small>"]:::neutral
    n583["TypeScript 7 checks as TypeScript 6 does<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["Trame · SDLC"]
    n584["Advance<br/><small>Entry point</small>"]:::held
    n585["A generation advanced in one command<br/><small>Scenario</small>"]:::held
    n586["Who advances, and what changes<br/><small>Decision</small>"]:::neutral
    n587["Set the repository's settings<br/><small>Entry point</small>"]:::held
    n588["The decisions of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n589["The rules of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n590["GitHub merges once it holds, asked in a session<br/><small>Technical choice</small>"]:::unknown
    n591["GitHub merges once it holds, asked by its command line<br/><small>Technical choice</small>"]:::unknown
    n592["The candidate is checked by programs<br/><small>Obligation</small>"]:::neutral
    n593["The candidate plays the laws<br/><small>Check</small>"]:::unknown
    n594["The candidate runs on the machine<br/><small>Check</small>"]:::unknown
    n595["The commands Trame takes from std<br/><small>Technical choice</small>"]:::held
    n596["The commands Trame takes from libs/commands<br/><small>Technical choice</small>"]:::unknown
    n597["What the scenarios run is measured<br/><small>Check</small>"]:::unknown
    n598["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n599["The candidate engine<br/><small>Artefact</small>"]:::unknown
    n600["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n601["The engine is verified<br/><small>Obligation</small>"]:::neutral
    n602["How a generation is made<br/><small>Policy</small>"]:::neutral
    n603["The graph page<br/><small>Artefact</small>"]:::unknown
    n604["How the graph page is opened<br/><small>Decision</small>"]:::neutral
    n605["The graph page opens<br/><small>Check</small>"]:::unknown
    n606["What the scenario of the graph page shows<br/><small>Decision</small>"]:::neutral
    n607["What the graph page is asked<br/><small>Function</small>"]:::held
    n608["How a generation advances<br/><small>Decision</small>"]:::neutral
    n609["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n610["The keys our people declare are those GitHub publishes<br/><small>Check</small>"]:::unknown
    n611["The language serves what it says<br/><small>Obligation</small>"]:::neutral
    n612["The machine has what Trame needs<br/><small>Check</small>"]:::unknown
    n613["How the repository merges into main<br/><small>Decision</small>"]:::neutral
    n614["D2, decided on 4 and 5 December: the repository's site is published on GitHub Pages by its workflow (SiteWorkflow)<br/><small>Amendment</small>"]:::neutral
    n615["C7: libs/access is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n616["C4: libs/signatures is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n617["Trame's maintainers<br/><small>Role</small>"]:::neutral
    n618["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n619["How a change merges<br/><small>Policy</small>"]:::neutral
    n620["The next generation<br/><small>Shipment</small>"]:::unknown
    n621["One site, made from the graphs<br/><small>Architecture decision</small>"]:::unknown
    n622["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
    n623["Open the graph page<br/><small>Entry point</small>"]:::held
    n624["Trame's settings, as std's commands read them<br/><small>Scenario</small>"]:::held
    n625["Trame's history is read on GitHub<br/><small>Scenario</small>"]:::held
    n626["Trame's history, on GitHub<br/><small>Technical choice</small>"]:::held
    n627["The machines Trame runs on<br/><small>Decision</small>"]:::neutral
    n628["What the machine runs, for Trame<br/><small>Function</small>"]:::unknown
    n629["Trame's page carries its day, and links to its history<br/><small>Architecture decision</small>"]:::held
    n630["Where Trame is, on the machine<br/><small>Technical choice</small>"]:::held
    n631["Where Trame is on GitHub<br/><small>Function</small>"]:::held
    n632["How a version is carried across Trame's repository<br/><small>Function</small>"]:::held
    n633["How Trame's pull requests are opened<br/><small>Function</small>"]:::held
    n634["Trame's settings in the scenarios<br/><small>Technical choice</small>"]:::held
    n635["How Trame's site is made<br/><small>Function</small>"]:::held
    n636["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n637["trame plan runs in the engine<br/><small>Check</small>"]:::unknown
    n638["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n639["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n640["Read the repository's settings<br/><small>Entry point</small>"]:::held
    n641["The repository's projects<br/><small>Decision</small>"]:::neutral
    n642["C7: libs/access is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n643["C4: libs/signatures is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n644["The repository is read from GitHub<br/><small>Check</small>"]:::unknown
    n645["The repository left by hand, in the scenario<br/><small>Decision</small>"]:::neutral
    n646["The repository as decided<br/><small>Shipment</small>"]:::unknown
    n647["The repository's work on a machine<br/><small>Technical choice</small>"]:::unknown
    n648["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n649["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n650["The SDLC on the machine<br/><small>Technical choice</small>"]:::unknown
    n651["What the programs of Trame's SDLC say<br/><small>Message catalog</small>"]:::neutral
    n652["How the repository is set<br/><small>Policy</small>"]:::neutral
    n653["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
    n654["The repository's site<br/><small>Artefact</small>"]:::unknown
    n655["The way of the site<br/><small>Policy</small>"]:::neutral
    n656["The site Trame takes from std<br/><small>Technical choice</small>"]:::held
    n657["When the site is made on GitHub<br/><small>Decision</small>"]:::neutral
    n658["C7: libs/access is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n659["C4: libs/signatures is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n660["The site on GitHub Pages<br/><small>Shipment</small>"]:::unknown
    n661["What the repository's site holds<br/><small>Decision</small>"]:::neutral
    n662["The site's workflow<br/><small>Artefact</small>"]:::unknown
    n663["The engine<br/><small>Artefact</small>"]:::unknown
    n664["Trame's repository<br/><small>Decision</small>"]:::neutral
    n665["Trame's SDLC<br/><small>Component</small>"]:::neutral
    n666["What the machine must also have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph shipping["Trame · Shipping"]
    n667["Every way, checked<br/><small>Technical choice</small>"]:::held
    n668["The key git signs with<br/><small>Technical choice</small>"]:::held
    n669["A measure recorded<br/><small>Function</small>"]:::held
    n670["Where measures are kept<br/><small>Decision</small>"]:::neutral
    n671["No key, in the scenarios<br/><small>Technical choice</small>"]:::held
    n672["Our keys, read on GitHub<br/><small>Technical choice</small>"]:::unknown
    n673["Trame's ways of sealing<br/><small>Technical choice</small>"]:::held
    n674["The fingerprint of a program<br/><small>Decision</small>"]:::neutral
    n675["Who a program is given<br/><small>Function</small>"]:::held
    n676["Evidence of the SDLC<br/><small>Function</small>"]:::held
    n677["The ways of sealing, in the scenarios<br/><small>Technical choice</small>"]:::held
    n678["The plan of a run elsewhere<br/><small>Function</small>"]:::held
    n679["Ship only what holds<br/><small>Requirement</small>"]:::held
    n680["Criteria of shipping only what holds<br/><small>Acceptance criteria</small>"]:::held
    n681["Where the SDLC's evidence is kept<br/><small>Decision</small>"]:::neutral
  end
  subgraph standards["Trame · Standards"]
    n682["The inspector protocol<br/><small>Standard</small>"]:::neutral
    n683["Source maps<br/><small>Standard</small>"]:::neutral
    n684["tree-sitter API<br/><small>Standard</small>"]:::neutral
    n685["TypeScript compiler API<br/><small>Standard</small>"]:::neutral
  end
  subgraph syntax["Trame · Syntax"]
    n686["What the engine's analyses answer<br/><small>Decision</small>"]:::neutral
    n687["What a check answered by a query reads<br/><small>Decision</small>"]:::neutral
    n688["Checks of a body<br/><small>Function</small>"]:::held
    n689["Captures<br/><small>Standard</small>"]:::neutral
    n690["Categories of literals<br/><small>Decision</small>"]:::neutral
    n691["How a literal is shown<br/><small>Decision</small>"]:::neutral
    n692["Roles of a literal<br/><small>Message catalog</small>"]:::neutral
    n693["tree-sitter says what it keeps aside<br/><small>Architecture decision</small>"]:::held
    n694["Every language is read alike, with tree-sitter<br/><small>Architecture decision</small>"]:::held
    n695["std's languages, read by the engine<br/><small>Technical choice</small>"]:::held
    n696["Syntax reader<br/><small>Function</small>"]:::held
  end
  subgraph terraform["Trame · Terraform"]
    n697["Attribute<br/><small>Syntax element</small>"]:::held
    n698["Comment<br/><small>Syntax element</small>"]:::held
    n699["Text<br/><small>Syntax element</small>"]:::held
    n700["HCL<br/><small>Standard</small>"]:::neutral
    n701["Value<br/><small>Syntax element</small>"]:::held
    n702["Module call<br/><small>Syntax element</small>"]:::held
    n703["Terraform<br/><small>Language</small>"]:::held
    n704["Checks of a Terraform module<br/><small>Function</small>"]:::held
    n705["What Terraform's resources may do<br/><small>Decision</small>"]:::neutral
    n706["Terraform modules<br/><small>Standard</small>"]:::neutral
    n707["Terraform's types<br/><small>Standard</small>"]:::neutral
    n708["Terraform writer<br/><small>Function</small>"]:::held
  end
  subgraph typescript["Trame · TypeScript"]
    n709["Names of a program<br/><small>Decision</small>"]:::neutral
    n710["TypeScript writer<br/><small>Function</small>"]:::held
  end
  n30 -->|Deployed in| n13
  n30 -->|Deployed in| n29
  n30 -->|Depends on| n5
  n34 -->|Serves| n379
  n34 -->|Depends on| n43
  n34 -->|Depends on| n36
  n34 -->|Depends on| n38
  n37 -->|Serves| n379
  n37 -->|Applied by| n38
  n37 -->|Applied by| n34
  n39 -->|Serves| n379
  n39 -->|Applied by| n35
  n39 -->|Applied by| n43
  n39 -->|Applied by| n36
  n39 -->|Applied by| n34
  n40 -->|Serves| n371
  n40 -->|Depends on| n41
  n44 -->|Serves| n371
  n44 -->|Applied by| n45
  n45 -->|In| n1
  n45 -->|Serves| n372
  n46 -->|Verifies| n116
  n46 -->|Verifies| n103
  n46 -->|In| n29
  n46 -->|Depends on| n116
  n46 -->|Depends on| n33
  n46 -->|Depends on| n20
  n46 -->|Depends on| n18
  n46 -->|Depends on| n133
  n46 -->|Depends on| n681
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
  n52 -->|Verifies| n696
  n52 -->|Verifies| n688
  n52 -->|Verifies| n329
  n52 -->|In| n29
  n52 -->|Depends on| n696
  n52 -->|Depends on| n688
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
  n55 -->|Verifies| n710
  n55 -->|Verifies| n708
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
  n60 -->|Verifies| n676
  n60 -->|In| n29
  n60 -->|Depends on| n102
  n60 -->|Depends on| n676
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
  n61 -->|Depends on| n681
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
  n64 -->|Depends on| n676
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
  n67 -->|Depends on| n681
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
  n69 -->|Verifies| n669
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
  n69 -->|Depends on| n670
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
  n76 -->|Verifies| n675
  n76 -->|In| n29
  n76 -->|Depends on| n675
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
  n86 -->|Verifies| n676
  n86 -->|Verifies| n104
  n86 -->|Verifies| n186
  n86 -->|Verifies| n678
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
  n86 -->|Depends on| n681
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
  n87 -->|Depends on| n681
  n87 -->|Depends on| n85
  n87 -->|Depends on| n79
  n87 -->|Depends on| n137
  n87 -->|Depends on| n239
  n88 -->|Verifies| n704
  n88 -->|In| n29
  n88 -->|Depends on| n696
  n88 -->|Depends on| n703
  n88 -->|Depends on| n704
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
  n92 -->|Serves| n371
  n92 -->|Depends on| n192
  n92 -->|Depends on| n229
  n93 -->|Serves| n371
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
  n94 -->|Serves| n378
  n94 -->|Part of| n30
  n94 -->|Depends on| n111
  n94 -->|Depends on| n95
  n94 -->|Depends on| n0
  n94 -->|Depends on| n27
  n94 -->|Depends on| n229
  n95 -->|Serves| n378
  n95 -->|Depends on| n111
  n95 -->|Depends on| n178
  n95 -->|Depends on| n19
  n95 -->|Depends on| n184
  n95 -->|Depends on| n182
  n95 -->|Depends on| n133
  n95 -->|Depends on| n18
  n95 -->|Depends on| n229
  n95 -->|Depends on| n127
  n96 -->|Serves| n371
  n96 -->|Part of| n30
  n96 -->|Depends on| n111
  n96 -->|Depends on| n97
  n96 -->|Depends on| n8
  n96 -->|Depends on| n18
  n96 -->|Depends on| n27
  n96 -->|Depends on| n229
  n97 -->|Serves| n371
  n97 -->|Depends on| n111
  n97 -->|Depends on| n161
  n97 -->|Depends on| n229
  n98 -->|Serves| n378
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
  n99 -->|Serves| n371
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
  n100 -->|Serves| n371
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
  n101 -->|Serves| n371
  n101 -->|Part of| n30
  n101 -->|Depends on| n111
  n101 -->|Depends on| n147
  n101 -->|Depends on| n27
  n101 -->|Depends on| n229
  n101 -->|Depends on| n92
  n102 -->|Serves| n679
  n102 -->|Depends on| n676
  n102 -->|Depends on| n6
  n102 -->|Depends on| n18
  n102 -->|Depends on| n229
  n103 -->|Serves| n679
  n103 -->|Depends on| n137
  n103 -->|Depends on| n676
  n103 -->|Depends on| n229
  n104 -->|Serves| n371
  n104 -->|Depends on| n92
  n104 -->|Depends on| n229
  n105 -->|Serves| n371
  n105 -->|Depends on| n32
  n106 -->|Serves| n371
  n106 -->|Part of| n30
  n106 -->|Depends on| n111
  n106 -->|Depends on| n105
  n106 -->|Depends on| n6
  n106 -->|Depends on| n8
  n106 -->|Depends on| n18
  n106 -->|Depends on| n27
  n106 -->|Depends on| n137
  n106 -->|Depends on| n229
  n107 -->|Serves| n371
  n107 -->|Part of| n30
  n107 -->|Depends on| n111
  n107 -->|Depends on| n113
  n107 -->|Depends on| n190
  n107 -->|Depends on| n27
  n107 -->|Depends on| n229
  n108 -->|Serves| n378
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
  n109 -->|Serves| n371
  n109 -->|Part of| n30
  n109 -->|Depends on| n111
  n109 -->|Depends on| n4
  n109 -->|Depends on| n27
  n110 -->|Serves| n379
  n110 -->|Applied by| n109
  n110 -->|Applied by| n170
  n110 -->|Applied by| n669
  n110 -->|Applied by| n670
  n111 -->|Serves| n371
  n111 -->|Depends on| n137
  n111 -->|Depends on| n163
  n111 -->|Depends on| n162
  n111 -->|Depends on| n175
  n111 -->|Depends on| n190
  n111 -->|Depends on| n177
  n111 -->|Depends on| n27
  n111 -->|Depends on| n20
  n111 -->|Depends on| n3
  n111 -->|Depends on| n376
  n111 -->|Depends on| n229
  n111 -->|Depends on| n133
  n111 -->|Depends on| n184
  n111 -->|Depends on| n113
  n111 -->|Depends on| n131
  n111 -->|Depends on| n178
  n111 -->|Depends on| n18
  n111 -->|Depends on| n6
  n111 -->|Depends on| n696
  n111 -->|Depends on| n180
  n111 -->|Depends on| n165
  n111 -->|Depends on| n170
  n111 -->|Depends on| n191
  n111 -->|Depends on| n182
  n112 -->|Serves| n371
  n112 -->|Depends on| n95
  n112 -->|Depends on| n103
  n112 -->|Depends on| n102
  n112 -->|Depends on| n676
  n112 -->|Depends on| n669
  n112 -->|Depends on| n104
  n112 -->|Depends on| n18
  n113 -->|Serves| n371
  n113 -->|Depends on| n192
  n113 -->|Depends on| n229
  n114 -->|Serves| n371
  n114 -->|Depends on| n267
  n114 -->|Depends on| n97
  n114 -->|Depends on| n161
  n114 -->|Depends on| n2
  n114 -->|Depends on| n143
  n114 -->|Depends on| n265
  n114 -->|Depends on| n18
  n114 -->|Depends on| n229
  n115 -->|Serves| n378
  n115 -->|Part of| n30
  n115 -->|Depends on| n111
  n115 -->|Depends on| n177
  n115 -->|Depends on| n8
  n115 -->|Depends on| n27
  n115 -->|Depends on| n229
  n116 -->|Serves| n679
  n116 -->|Part of| n30
  n116 -->|Depends on| n137
  n116 -->|Depends on| n111
  n116 -->|Depends on| n103
  n116 -->|Depends on| n676
  n116 -->|Depends on| n104
  n116 -->|Depends on| n8
  n116 -->|Depends on| n18
  n116 -->|Depends on| n27
  n116 -->|Depends on| n229
  n117 -->|Serves| n378
  n118 -->|Serves| n378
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
  n119 -->|Serves| n378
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
  n120 -->|Serves| n371
  n120 -->|Depends on| n111
  n120 -->|Depends on| n190
  n120 -->|Depends on| n27
  n121 -->|Serves| n371
  n121 -->|Part of| n30
  n121 -->|Depends on| n96
  n121 -->|Depends on| n20
  n122 -->|Serves| n679
  n122 -->|Part of| n30
  n122 -->|Depends on| n137
  n122 -->|Depends on| n111
  n122 -->|Depends on| n100
  n122 -->|Depends on| n161
  n122 -->|Depends on| n97
  n122 -->|Depends on| n676
  n122 -->|Depends on| n104
  n122 -->|Depends on| n678
  n122 -->|Depends on| n679
  n122 -->|Depends on| n2
  n122 -->|Depends on| n143
  n122 -->|Depends on| n674
  n122 -->|Depends on| n20
  n122 -->|Depends on| n113
  n122 -->|Depends on| n6
  n122 -->|Depends on| n8
  n122 -->|Depends on| n18
  n122 -->|Depends on| n27
  n122 -->|Depends on| n167
  n122 -->|Depends on| n229
  n122 -->|Depends on| n114
  n122 -->|Depends on| n696
  n122 -->|Depends on| n675
  n122 -->|Depends on| n112
  n122 -->|Depends on| n0
  n123 -->|Serves| n378
  n123 -->|Depends on| n140
  n123 -->|Depends on| n135
  n123 -->|Depends on| n133
  n123 -->|Depends on| n182
  n123 -->|Depends on| n117
  n123 -->|Depends on| n6
  n123 -->|Depends on| n18
  n123 -->|Depends on| n229
  n124 -->|Serves| n371
  n124 -->|Part of| n30
  n124 -->|Depends on| n111
  n124 -->|Depends on| n163
  n124 -->|Depends on| n190
  n124 -->|Depends on| n175
  n124 -->|Depends on| n27
  n124 -->|Depends on| n229
  n125 -->|Serves| n378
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
  n126 -->|Serves| n378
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
  n143 -->|Serves| n371
  n143 -->|Depends on| n14
  n143 -->|Depends on| n141
  n144 -->|Serves| n371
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
  n157 -->|Serves| n378
  n159 -->|Serves| n378
  n159 -->|Applied by| n157
  n159 -->|Applied by| n235
  n160 -->|Serves| n378
  n161 -->|Serves| n371
  n161 -->|Depends on| n137
  n161 -->|Depends on| n133
  n161 -->|Depends on| n18
  n161 -->|Depends on| n192
  n161 -->|Depends on| n19
  n161 -->|Depends on| n200
  n161 -->|Depends on| n230
  n161 -->|Depends on| n132
  n162 -->|Serves| n371
  n162 -->|Depends on| n128
  n162 -->|Depends on| n181
  n162 -->|Depends on| n184
  n162 -->|Depends on| n19
  n162 -->|Depends on| n133
  n162 -->|Depends on| n240
  n162 -->|Depends on| n186
  n162 -->|Depends on| n137
  n163 -->|Serves| n371
  n163 -->|Depends on| n133
  n163 -->|Depends on| n376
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
  n163 -->|Depends on| n687
  n163 -->|Depends on| n686
  n163 -->|Depends on| n689
  n163 -->|Depends on| n34
  n163 -->|Depends on| n35
  n163 -->|Depends on| n4
  n164 -->|Serves| n371
  n165 -->|Serves| n371
  n165 -->|Depends on| n137
  n165 -->|Depends on| n185
  n165 -->|Depends on| n3
  n165 -->|Depends on| n237
  n167 -->|Serves| n371
  n167 -->|Depends on| n133
  n167 -->|Depends on| n195
  n167 -->|Depends on| n182
  n167 -->|Depends on| n6
  n167 -->|Depends on| n18
  n167 -->|Depends on| n9
  n167 -->|Depends on| n168
  n169 -->|Serves| n371
  n170 -->|Serves| n371
  n170 -->|Depends on| n137
  n170 -->|Depends on| n185
  n170 -->|Depends on| n237
  n171 -->|Serves| n371
  n172 -->|Serves| n371
  n172 -->|Depends on| n19
  n172 -->|Depends on| n230
  n172 -->|Depends on| n181
  n172 -->|Depends on| n184
  n172 -->|Depends on| n158
  n172 -->|Depends on| n171
  n172 -->|Depends on| n380
  n172 -->|Depends on| n133
  n172 -->|Depends on| n262
  n172 -->|Depends on| n160
  n172 -->|Depends on| n169
  n173 -->|Serves| n371
  n173 -->|Depends on| n376
  n173 -->|Depends on| n230
  n175 -->|Serves| n371
  n175 -->|Depends on| n10
  n175 -->|Depends on| n200
  n175 -->|Depends on| n134
  n175 -->|Depends on| n133
  n175 -->|Depends on| n373
  n175 -->|Depends on| n370
  n175 -->|Depends on| n171
  n175 -->|Depends on| n374
  n175 -->|Depends on| n375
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
  n177 -->|Serves| n378
  n177 -->|Depends on| n133
  n177 -->|Depends on| n184
  n177 -->|Depends on| n6
  n177 -->|Depends on| n18
  n177 -->|Depends on| n19
  n177 -->|Depends on| n237
  n178 -->|Serves| n378
  n178 -->|Depends on| n181
  n178 -->|Depends on| n19
  n178 -->|Depends on| n237
  n180 -->|Serves| n371
  n180 -->|Depends on| n133
  n180 -->|Depends on| n369
  n180 -->|Depends on| n179
  n180 -->|Depends on| n3
  n180 -->|Depends on| n178
  n180 -->|Depends on| n190
  n180 -->|Depends on| n235
  n181 -->|Serves| n371
  n181 -->|Depends on| n685
  n182 -->|Serves| n371
  n182 -->|Depends on| n133
  n182 -->|Depends on| n6
  n182 -->|Depends on| n18
  n182 -->|Depends on| n196
  n182 -->|Depends on| n19
  n182 -->|Depends on| n132
  n183 -->|Serves| n371
  n183 -->|Implements| n11
  n183 -->|Depends on| n6
  n183 -->|Depends on| n18
  n183 -->|Depends on| n9
  n183 -->|Depends on| n174
  n183 -->|Depends on| n24
  n184 -->|Serves| n371
  n184 -->|Depends on| n223
  n185 -->|Serves| n371
  n185 -->|Depends on| n20
  n186 -->|Serves| n371
  n186 -->|Depends on| n229
  n187 -->|Serves| n371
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
  n188 -->|Serves| n378
  n188 -->|Applied by| n172
  n188 -->|Applied by| n190
  n190 -->|Serves| n371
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
  n191 -->|Serves| n371
  n191 -->|Depends on| n6
  n191 -->|Depends on| n18
  n191 -->|Depends on| n133
  n191 -->|Depends on| n182
  n191 -->|Depends on| n166
  n192 -->|Serves| n371
  n192 -->|Depends on| n136
  n192 -->|Depends on| n133
  n192 -->|Depends on| n18
  n192 -->|Depends on| n19
  n192 -->|Depends on| n200
  n192 -->|Depends on| n230
  n193 -->|Refines| n371
  n194 -->|Accepts| n193
  n198 -->|Serves| n371
  n198 -->|Depends on| n199
  n200 -->|Serves| n371
  n200 -->|Depends on| n696
  n200 -->|Depends on| n688
  n200 -->|Depends on| n710
  n200 -->|Depends on| n703
  n200 -->|Depends on| n706
  n200 -->|Depends on| n708
  n200 -->|Depends on| n704
  n200 -->|Depends on| n14
  n200 -->|Depends on| n6
  n200 -->|Depends on| n18
  n200 -->|Depends on| n232
  n201 -->|Serves| n371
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
  n223 -->|Refines| n381
  n224 -->|Accepts| n223
  n226 -->|Refines| n381
  n227 -->|Accepts| n226
  n228 -->|Written in| n235
  n228 -->|Depends on| n235
  n229 -->|Written in| n235
  n229 -->|Depends on| n235
  n230 -->|Written in| n235
  n230 -->|Depends on| n235
  n231 -->|Serves| n378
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
  n243 -->|Serves| n378
  n245 -->|Serves| n378
  n247 -->|Serves| n378
  n250 -->|Serves| n378
  n251 -->|Serves| n378
  n253 -->|Serves| n378
  n255 -->|Serves| n378
  n256 -->|Serves| n378
  n257 -->|Serves| n378
  n262 -->|Serves| n378
  n266 -->|In| n13
  n266 -->|In| n29
  n266 -->|Serves| n372
  n268 -->|Serves| n371
  n268 -->|Applied by| n266
  n269 -->|Chooses| n285
  n269 -->|In| n13
  n269 -->|In| n29
  n269 -->|Serves| n372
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
  n272 -->|Serves| n372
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
  n278 -->|Serves| n372
  n279 -->|Implements| n2
  n279 -->|Uses| n246
  n280 -->|Chooses| n279
  n280 -->|In| n13
  n280 -->|In| n29
  n280 -->|Serves| n372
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
  n283 -->|Serves| n372
  n284 -->|Chooses| n294
  n284 -->|Chooses| n318
  n284 -->|Chooses| n304
  n284 -->|Chooses| n281
  n284 -->|In| n29
  n284 -->|Serves| n372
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
  n291 -->|Serves| n372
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
  n297 -->|Serves| n372
  n298 -->|Implements| n18
  n299 -->|Chooses| n298
  n299 -->|Chooses| n296
  n299 -->|Chooses| n295
  n299 -->|Chooses| n312
  n299 -->|In| n13
  n299 -->|In| n29
  n299 -->|Serves| n372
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
  n307 -->|Serves| n372
  n307 -->|Applied by| n308
  n307 -->|Applied by| n276
  n307 -->|Applied by| n309
  n309 -->|Depends on| n308
  n310 -->|Chooses| n309
  n310 -->|In| n13
  n310 -->|In| n29
  n310 -->|Serves| n372
  n311 -->|Implements| n32
  n311 -->|Uses| n260
  n311 -->|Uses| n252
  n312 -->|Implements| n10
  n313 -->|Chooses| n183
  n313 -->|In| n13
  n313 -->|In| n29
  n313 -->|Serves| n372
  n314 -->|Implements| n24
  n315 -->|Chooses| n314
  n315 -->|In| n29
  n315 -->|Serves| n372
  n316 -->|Chooses| n317
  n316 -->|In| n13
  n316 -->|Serves| n372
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
  n323 -->|Serves| n372
  n324 -->|Implements| n14
  n324 -->|Uses| n258
  n324 -->|Depends on| n19
  n324 -->|Depends on| n132
  n325 -->|Chooses| n324
  n325 -->|In| n13
  n325 -->|In| n29
  n325 -->|Serves| n372
  n326 -->|Chooses| n270
  n326 -->|In| n13
  n326 -->|In| n29
  n326 -->|Serves| n372
  n328 -->|Implements| n4
  n328 -->|Depends on| n682
  n328 -->|Depends on| n683
  n329 -->|Implements| n26
  n329 -->|Uses| n263
  n329 -->|Uses| n259
  n329 -->|Uses| n249
  n329 -->|Uses| n244
  n329 -->|Uses| n242
  n329 -->|Uses| n264
  n329 -->|Depends on| n238
  n330 -->|Serves| n371
  n330 -->|Applied by| n163
  n330 -->|Applied by| n108
  n331 -->|Serves| n378
  n331 -->|Applied by| n269
  n332 -->|Serves| n378
  n332 -->|Applied by| n163
  n332 -->|Applied by| n175
  n333 -->|Serves| n381
  n333 -->|Applied by| n595
  n333 -->|Applied by| n596
  n334 -->|Serves| n378
  n334 -->|Applied by| n169
  n334 -->|Applied by| n172
  n335 -->|Serves| n371
  n335 -->|Applied by| n100
  n335 -->|Applied by| n142
  n336 -->|Serves| n371
  n336 -->|Applied by| n30
  n336 -->|Applied by| n23
  n336 -->|Applied by| n15
  n336 -->|Applied by| n12
  n337 -->|Serves| n381
  n337 -->|Applied by| n596
  n337 -->|Applied by| n695
  n338 -->|Serves| n379
  n339 -->|Serves| n378
  n339 -->|Applied by| n163
  n339 -->|Applied by| n696
  n340 -->|Serves| n371
  n340 -->|Applied by| n673
  n340 -->|Applied by| n677
  n340 -->|Applied by| n667
  n340 -->|Applied by| n668
  n340 -->|Applied by| n671
  n340 -->|Applied by| n672
  n341 -->|Serves| n371
  n341 -->|Applied by| n93
  n341 -->|Applied by| n193
  n341 -->|Applied by| n571
  n341 -->|Applied by| n568
  n342 -->|Serves| n371
  n342 -->|Applied by| n187
  n342 -->|Applied by| n32
  n342 -->|Applied by| n129
  n343 -->|Serves| n371
  n343 -->|Applied by| n163
  n343 -->|Applied by| n162
  n344 -->|Serves| n378
  n344 -->|Applied by| n177
  n344 -->|Applied by| n115
  n345 -->|Serves| n378
  n345 -->|Applied by| n163
  n345 -->|Applied by| n162
  n345 -->|Applied by| n180
  n345 -->|Applied by| n187
  n345 -->|Applied by| n175
  n346 -->|Serves| n381
  n346 -->|Applied by| n182
  n346 -->|Applied by| n163
  n346 -->|Applied by| n162
  n346 -->|Applied by| n184
  n346 -->|Applied by| n223
  n346 -->|Applied by| n93
  n347 -->|Serves| n381
  n347 -->|Applied by| n182
  n347 -->|Applied by| n175
  n347 -->|Applied by| n126
  n347 -->|Applied by| n119
  n347 -->|Applied by| n226
  n347 -->|Applied by| n225
  n348 -->|Serves| n371
  n348 -->|Applied by| n148
  n348 -->|Applied by| n666
  n349 -->|Serves| n378
  n349 -->|Applied by| n688
  n349 -->|Applied by| n200
  n349 -->|Applied by| n163
  n349 -->|Applied by| n12
  n349 -->|Applied by| n15
  n350 -->|Serves| n371
  n350 -->|Applied by| n175
  n350 -->|Applied by| n163
  n350 -->|Applied by| n182
  n351 -->|Serves| n378
  n351 -->|Applied by| n163
  n351 -->|Applied by| n696
  n352 -->|Serves| n378
  n352 -->|Applied by| n178
  n352 -->|Applied by| n161
  n353 -->|Serves| n371
  n353 -->|Applied by| n162
  n353 -->|Applied by| n172
  n353 -->|Applied by| n190
  n353 -->|Applied by| n23
  n354 -->|Serves| n381
  n354 -->|Applied by| n182
  n354 -->|Applied by| n126
  n354 -->|Applied by| n309
  n354 -->|Applied by| n310
  n354 -->|Applied by| n93
  n354 -->|Applied by| n175
  n354 -->|Applied by| n108
  n355 -->|Serves| n371
  n355 -->|Applied by| n283
  n355 -->|Applied by| n649
  n355 -->|Applied by| n634
  n355 -->|Applied by| n580
  n356 -->|Serves| n371
  n356 -->|Applied by| n19
  n356 -->|Applied by| n134
  n356 -->|Applied by| n130
  n356 -->|Applied by| n175
  n357 -->|Serves| n371
  n357 -->|Applied by| n172
  n357 -->|Applied by| n163
  n358 -->|Serves| n371
  n358 -->|Applied by| n313
  n358 -->|Applied by| n316
  n358 -->|Applied by| n315
  n359 -->|Serves| n371
  n359 -->|Applied by| n192
  n359 -->|Applied by| n172
  n359 -->|Applied by| n163
  n360 -->|Serves| n381
  n360 -->|Applied by| n650
  n360 -->|Applied by| n647
  n360 -->|Applied by| n591
  n360 -->|Applied by| n590
  n361 -->|Serves| n371
  n361 -->|Applied by| n122
  n361 -->|Applied by| n116
  n361 -->|Applied by| n676
  n361 -->|Applied by| n681
  n361 -->|Applied by| n679
  n361 -->|Applied by| n620
  n361 -->|Applied by| n593
  n362 -->|Serves| n372
  n362 -->|Applied by| n299
  n362 -->|Applied by| n297
  n362 -->|Applied by| n284
  n362 -->|Applied by| n280
  n362 -->|Applied by| n323
  n362 -->|Applied by| n325
  n362 -->|Applied by| n272
  n362 -->|Applied by| n278
  n362 -->|Applied by| n546
  n362 -->|Applied by| n547
  n362 -->|Applied by| n553
  n362 -->|Applied by| n552
  n362 -->|Applied by| n550
  n362 -->|Applied by| n549
  n363 -->|Serves| n371
  n363 -->|Applied by| n93
  n363 -->|Applied by| n193
  n363 -->|Applied by| n561
  n363 -->|Applied by| n571
  n363 -->|Applied by| n577
  n364 -->|Serves| n372
  n364 -->|Applied by| n31
  n364 -->|Applied by| n271
  n364 -->|Applied by| n270
  n364 -->|Applied by| n326
  n364 -->|Applied by| n261
  n365 -->|Serves| n371
  n365 -->|Applied by| n163
  n365 -->|Applied by| n192
  n366 -->|Serves| n371
  n366 -->|Applied by| n175
  n366 -->|Applied by| n577
  n367 -->|Serves| n371
  n367 -->|Applied by| n175
  n367 -->|Applied by| n190
  n367 -->|Applied by| n182
  n368 -->|Serves| n378
  n368 -->|Applied by| n696
  n368 -->|Applied by| n688
  n368 -->|Applied by| n230
  n368 -->|Applied by| n232
  n368 -->|Applied by| n236
  n368 -->|Applied by| n240
  n368 -->|Applied by| n237
  n368 -->|Applied by| n229
  n368 -->|Applied by| n228
  n368 -->|Applied by| n238
  n368 -->|Applied by| n239
  n376 -->|Refines| n371
  n377 -->|Accepts| n376
  n382 -->|Releases| n30
  n383 -->|Releases| n30
  n383 -->|Assembled by| n534
  n384 -->|Releases| n30
  n384 -->|Assembled by| n544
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
  n437 -->|Assembled by| n436
  n438 -->|Releases| n30
  n438 -->|Assembled by| n427
  n439 -->|Releases| n30
  n439 -->|Assembled by| n437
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
  n447 -->|Assembled by| n446
  n448 -->|Releases| n30
  n448 -->|Assembled by| n447
  n449 -->|Releases| n30
  n449 -->|Assembled by| n438
  n450 -->|Releases| n30
  n450 -->|Assembled by| n448
  n451 -->|Releases| n30
  n451 -->|Assembled by| n450
  n452 -->|Releases| n30
  n452 -->|Assembled by| n451
  n453 -->|Releases| n30
  n453 -->|Assembled by| n452
  n454 -->|Releases| n30
  n454 -->|Assembled by| n449
  n455 -->|Releases| n30
  n455 -->|Assembled by| n454
  n456 -->|Releases| n30
  n456 -->|Assembled by| n455
  n457 -->|Releases| n30
  n457 -->|Assembled by| n382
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
  n479 -->|Releases| n30
  n479 -->|Assembled by| n468
  n480 -->|Releases| n30
  n480 -->|Assembled by| n478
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
  n487 -->|Assembled by| n486
  n488 -->|Releases| n30
  n488 -->|Assembled by| n487
  n489 -->|Releases| n30
  n489 -->|Assembled by| n488
  n490 -->|Releases| n30
  n490 -->|Assembled by| n479
  n491 -->|Releases| n30
  n491 -->|Assembled by| n489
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
  n498 -->|Assembled by| n497
  n499 -->|Releases| n30
  n499 -->|Assembled by| n498
  n500 -->|Releases| n30
  n500 -->|Assembled by| n499
  n501 -->|Releases| n30
  n501 -->|Assembled by| n490
  n502 -->|Releases| n30
  n502 -->|Assembled by| n500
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
  n509 -->|Assembled by| n508
  n510 -->|Releases| n30
  n510 -->|Assembled by| n509
  n511 -->|Releases| n30
  n511 -->|Assembled by| n510
  n512 -->|Releases| n30
  n512 -->|Assembled by| n501
  n513 -->|Releases| n30
  n513 -->|Assembled by| n511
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
  n520 -->|Assembled by| n519
  n521 -->|Releases| n30
  n521 -->|Assembled by| n520
  n522 -->|Releases| n30
  n522 -->|Assembled by| n521
  n523 -->|Releases| n30
  n523 -->|Assembled by| n512
  n524 -->|Releases| n30
  n524 -->|Assembled by| n522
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
  n531 -->|Assembled by| n530
  n532 -->|Releases| n30
  n532 -->|Assembled by| n531
  n533 -->|Releases| n30
  n533 -->|Assembled by| n532
  n534 -->|Releases| n30
  n534 -->|Assembled by| n523
  n535 -->|Releases| n30
  n535 -->|Assembled by| n533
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
  n542 -->|Releases| n30
  n542 -->|Assembled by| n541
  n543 -->|Releases| n30
  n543 -->|Assembled by| n542
  n544 -->|Releases| n30
  n544 -->|Assembled by| n543
  n545 -->|In| n29
  n545 -->|Serves| n372
  n546 -->|In| n13
  n546 -->|In| n29
  n546 -->|Serves| n372
  n547 -->|In| n13
  n547 -->|In| n29
  n547 -->|Serves| n372
  n548 -->|Serves| n371
  n548 -->|Applied by| n23
  n549 -->|In| n13
  n549 -->|In| n29
  n549 -->|Serves| n372
  n550 -->|In| n13
  n550 -->|In| n29
  n550 -->|Serves| n372
  n551 -->|Serves| n372
  n551 -->|Applied by| n546
  n551 -->|Applied by| n547
  n551 -->|Applied by| n553
  n551 -->|Applied by| n552
  n551 -->|Applied by| n550
  n551 -->|Applied by| n549
  n551 -->|Applied by| n545
  n552 -->|In| n13
  n552 -->|In| n29
  n552 -->|Serves| n372
  n553 -->|In| n13
  n553 -->|In| n29
  n553 -->|Serves| n372
  n554 -->|Verifies| n570
  n554 -->|Verifies| n581
  n554 -->|In| n29
  n554 -->|Depends on| n579
  n554 -->|Depends on| n569
  n554 -->|Depends on| n239
  n555 -->|Verifies| n161
  n555 -->|Verifies| n710
  n555 -->|In| n29
  n555 -->|Depends on| n163
  n555 -->|Depends on| n20
  n555 -->|Depends on| n161
  n555 -->|Depends on| n3
  n555 -->|Depends on| n556
  n555 -->|Depends on| n239
  n557 -->|Verifies| n163
  n557 -->|Verifies| n192
  n557 -->|Verifies| n161
  n557 -->|Verifies| n710
  n557 -->|In| n29
  n557 -->|Depends on| n163
  n557 -->|Depends on| n20
  n557 -->|Depends on| n161
  n557 -->|Depends on| n130
  n557 -->|Depends on| n558
  n557 -->|Depends on| n239
  n559 -->|Verifies| n34
  n559 -->|Verifies| n163
  n559 -->|Verifies| n187
  n559 -->|In| n29
  n559 -->|Depends on| n34
  n559 -->|Depends on| n560
  n559 -->|Depends on| n163
  n559 -->|Depends on| n20
  n559 -->|Depends on| n3
  n559 -->|Depends on| n239
  n561 -->|Verifies| n163
  n561 -->|Verifies| n182
  n561 -->|Verifies| n187
  n561 -->|Verifies| n192
  n561 -->|Verifies| n172
  n561 -->|Verifies| n311
  n561 -->|Verifies| n324
  n561 -->|Verifies| n322
  n561 -->|Verifies| n292
  n561 -->|Verifies| n298
  n561 -->|Verifies| n281
  n561 -->|Verifies| n312
  n561 -->|In| n29
  n561 -->|Depends on| n163
  n561 -->|Depends on| n20
  n561 -->|Depends on| n3
  n561 -->|Depends on| n566
  n561 -->|Depends on| n239
  n562 -->|Verifies| n328
  n562 -->|Verifies| n40
  n562 -->|In| n29
  n562 -->|Depends on| n4
  n562 -->|Depends on| n40
  n562 -->|Depends on| n42
  n562 -->|Depends on| n239
  n563 -->|Verifies| n160
  n563 -->|Verifies| n262
  n563 -->|In| n29
  n563 -->|Depends on| n160
  n563 -->|Depends on| n262
  n563 -->|Depends on| n564
  n563 -->|Depends on| n239
  n565 -->|Verifies| n164
  n565 -->|Verifies| n171
  n565 -->|Verifies| n169
  n565 -->|Verifies| n184
  n565 -->|Verifies| n181
  n565 -->|In| n29
  n565 -->|Depends on| n164
  n565 -->|Depends on| n171
  n565 -->|Depends on| n169
  n565 -->|Depends on| n184
  n565 -->|Depends on| n181
  n565 -->|Depends on| n578
  n565 -->|Depends on| n239
  n567 -->|Amends| n566
  n570 -->|Implements| n579
  n570 -->|Depends on| n569
  n571 -->|Verifies| n111
  n571 -->|Verifies| n162
  n571 -->|Verifies| n190
  n571 -->|Verifies| n178
  n571 -->|Verifies| n177
  n571 -->|Verifies| n318
  n571 -->|In| n29
  n571 -->|Depends on| n111
  n571 -->|Depends on| n568
  n571 -->|Depends on| n133
  n571 -->|Depends on| n6
  n571 -->|Depends on| n18
  n571 -->|Depends on| n20
  n571 -->|Depends on| n137
  n571 -->|Depends on| n239
  n573 -->|Amends| n572
  n574 -->|Verifies| n161
  n574 -->|Verifies| n710
  n574 -->|In| n29
  n574 -->|Depends on| n163
  n574 -->|Depends on| n20
  n574 -->|Depends on| n161
  n574 -->|Depends on| n3
  n574 -->|Depends on| n572
  n574 -->|Depends on| n130
  n574 -->|Depends on| n239
  n576 -->|Verifies| n173
  n576 -->|In| n29
  n576 -->|Depends on| n173
  n576 -->|Depends on| n575
  n576 -->|Depends on| n239
  n577 -->|Verifies| n175
  n577 -->|In| n29
  n577 -->|Depends on| n175
  n577 -->|Depends on| n163
  n577 -->|Depends on| n20
  n577 -->|Depends on| n3
  n577 -->|Depends on| n239
  n580 -->|Chooses| n581
  n580 -->|Chooses| n570
  n580 -->|In| n29
  n581 -->|Implements| n579
  n581 -->|Depends on| n569
  n583 -->|Verifies| n271
  n583 -->|Verifies| n270
  n583 -->|In| n29
  n583 -->|Depends on| n31
  n583 -->|Depends on| n271
  n583 -->|Depends on| n189
  n583 -->|Depends on| n582
  n583 -->|Depends on| n20
  n583 -->|Depends on| n18
  n583 -->|Depends on| n239
  n584 -->|Serves| n371
  n584 -->|Part of| n665
  n584 -->|Depends on| n20
  n584 -->|Depends on| n133
  n584 -->|Depends on| n137
  n584 -->|Depends on| n608
  n584 -->|Depends on| n599
  n584 -->|Depends on| n709
  n584 -->|Depends on| n651
  n585 -->|Verifies| n584
  n585 -->|In| n29
  n585 -->|Depends on| n584
  n585 -->|Depends on| n21
  n585 -->|Depends on| n137
  n585 -->|Depends on| n608
  n585 -->|Depends on| n586
  n585 -->|Depends on| n709
  n585 -->|Depends on| n239
  n587 -->|Serves| n371
  n587 -->|Part of| n665
  n587 -->|Depends on| n664
  n587 -->|Depends on| n613
  n587 -->|Depends on| n651
  n588 -->|Serves| n371
  n589 -->|Serves| n371
  n590 -->|In| n25
  n591 -->|In| n13
  n592 -->|Serves| n371
  n593 -->|Checks| n599
  n593 -->|Run by| n124
  n593 -->|Signed by| n617
  n594 -->|Checks| n599
  n594 -->|Run by| n101
  n594 -->|Signed by| n617
  n594 -->|Verifies| n273
  n594 -->|Verifies| n275
  n594 -->|Verifies| n274
  n594 -->|Verifies| n300
  n594 -->|Verifies| n301
  n594 -->|Verifies| n302
  n594 -->|Verifies| n319
  n594 -->|Verifies| n306
  n594 -->|Verifies| n305
  n594 -->|Verifies| n317
  n595 -->|Chooses| n633
  n595 -->|Chooses| n632
  n595 -->|In| n13
  n595 -->|In| n25
  n595 -->|Serves| n371
  n596 -->|In| n13
  n596 -->|Serves| n371
  n597 -->|Signed by| n617
  n598 -->|Serves| n371
  n599 -->|Produced by| n30
  n600 -->|Serves| n371
  n601 -->|Serves| n371
  n602 -->|Its obligations| n601
  n602 -->|Its obligations| n611
  n602 -->|Its obligations| n588
  n602 -->|Its obligations| n592
  n602 -->|Its obligations| n589
  n602 -->|Its obligations| n600
  n602 -->|Its obligations| n598
  n605 -->|Checks| n603
  n605 -->|Run by| n623
  n605 -->|Signed by| n617
  n607 -->|Serves| n371
  n609 -->|Ships| n663
  n609 -->|Requires| n612
  n609 -->|Requires| n637
  n609 -->|Requires| n610
  n609 -->|Programs assembled for| n13
  n609 -->|Follows the policy| n619
  n610 -->|Signed by| n617
  n611 -->|Serves| n371
  n612 -->|Signed by| n617
  n612 -->|Verifies| n628
  n614 -->|Amends (not in force)| n613
  n615 -->|Amends (not in force)| n613
  n616 -->|Amends (not in force)| n613
  n616 -->|Replaces (not in force)| n615
  n618 -->|Serves| n371
  n618 -->|Applied by| n636
  n619 -->|Its obligations| n601
  n619 -->|Its obligations| n589
  n620 -->|Ships| n599
  n620 -->|Ships| n603
  n620 -->|Requires| n597
  n620 -->|Deployed by| n93
  n620 -->|Programs assembled for| n13
  n620 -->|Follows the policy| n602
  n621 -->|Serves| n371
  n621 -->|Applied by| n635
  n621 -->|Applied by| n656
  n621 -->|Applied by| n660
  n621 -->|Applied by| n662
  n622 -->|Verifies| n623
  n622 -->|Verifies| n607
  n622 -->|In| n29
  n622 -->|Depends on| n623
  n622 -->|Depends on| n603
  n622 -->|Depends on| n607
  n622 -->|Depends on| n651
  n622 -->|Depends on| n606
  n622 -->|Depends on| n239
  n623 -->|Serves| n371
  n623 -->|Part of| n665
  n623 -->|Depends on| n603
  n623 -->|Depends on| n235
  n623 -->|Depends on| n607
  n623 -->|Depends on| n604
  n623 -->|Depends on| n651
  n624 -->|Verifies| n633
  n624 -->|Verifies| n632
  n624 -->|Verifies| n635
  n624 -->|In| n29
  n624 -->|Depends on| n654
  n624 -->|Depends on| n661
  n624 -->|Depends on| n664
  n624 -->|Depends on| n613
  n624 -->|Depends on| n641
  n624 -->|Depends on| n133
  n624 -->|Depends on| n137
  n624 -->|Depends on| n320
  n624 -->|Depends on| n239
  n625 -->|Verifies| n631
  n625 -->|In| n29
  n625 -->|Depends on| n664
  n625 -->|Depends on| n613
  n625 -->|Depends on| n133
  n625 -->|Depends on| n239
  n626 -->|In| n13
  n626 -->|In| n29
  n626 -->|Serves| n371
  n628 -->|Depends on| n627
  n629 -->|Serves| n371
  n629 -->|Applied by| n626
  n629 -->|Applied by| n630
  n630 -->|Chooses| n631
  n630 -->|In| n13
  n630 -->|Serves| n371
  n631 -->|Serves| n371
  n631 -->|Depends on| n664
  n631 -->|Depends on| n613
  n631 -->|Depends on| n133
  n632 -->|Serves| n371
  n632 -->|Depends on| n133
  n632 -->|Depends on| n135
  n632 -->|Depends on| n137
  n632 -->|Depends on| n138
  n632 -->|Depends on| n320
  n632 -->|Depends on| n641
  n633 -->|Serves| n371
  n633 -->|Depends on| n664
  n633 -->|Depends on| n613
  n633 -->|Depends on| n133
  n633 -->|Depends on| n641
  n634 -->|Chooses| n633
  n634 -->|Chooses| n632
  n634 -->|Chooses| n635
  n634 -->|Chooses| n631
  n634 -->|In| n29
  n635 -->|Serves| n371
  n635 -->|Depends on| n654
  n635 -->|Depends on| n661
  n635 -->|Depends on| n641
  n635 -->|Depends on| n133
  n635 -->|Depends on| n137
  n636 -->|In| n13
  n636 -->|In| n25
  n637 -->|Signed by| n617
  n639 -->|Runs elsewhere| n609
  n639 -->|Its writer's settings| n638
  n640 -->|Serves| n371
  n640 -->|Part of| n665
  n640 -->|Depends on| n664
  n640 -->|Depends on| n613
  n640 -->|Depends on| n651
  n642 -->|Amends (not in force)| n641
  n643 -->|Amends (not in force)| n641
  n643 -->|Replaces (not in force)| n642
  n644 -->|Run by| n640
  n644 -->|Signed by| n617
  n646 -->|Requires| n644
  n646 -->|Deployed by| n587
  n646 -->|Programs assembled for| n13
  n646 -->|Follows the policy| n652
  n647 -->|In| n13
  n647 -->|In| n25
  n648 -->|Ships| n639
  n648 -->|Ships| n662
  n649 -->|In| n29
  n650 -->|In| n13
  n650 -->|In| n25
  n651 -->|Written in| n235
  n652 -->|Its obligations| n601
  n652 -->|Its obligations| n589
  n652 -->|Its obligations| n598
  n653 -->|Verifies| n640
  n653 -->|Verifies| n587
  n653 -->|In| n29
  n653 -->|Depends on| n640
  n653 -->|Depends on| n587
  n653 -->|Depends on| n664
  n653 -->|Depends on| n613
  n653 -->|Depends on| n645
  n653 -->|Depends on| n651
  n653 -->|Depends on| n239
  n655 -->|Its obligations| n589
  n656 -->|Chooses| n635
  n656 -->|In| n13
  n656 -->|Serves| n371
  n658 -->|Amends (not in force)| n657
  n659 -->|Amends (not in force)| n657
  n659 -->|Replaces (not in force)| n658
  n660 -->|Ships| n654
  n660 -->|Programs assembled for| n13
  n660 -->|Follows the policy| n655
  n662 -->|Runs elsewhere| n660
  n662 -->|Its writer's settings| n657
  n662 -->|Makes available, once shipped| n654
  n665 -->|Deployed in| n13
  n666 -->|Chooses| n628
  n666 -->|In| n13
  n666 -->|In| n25
  n667 -->|In| n13
  n667 -->|In| n29
  n667 -->|Serves| n371
  n668 -->|In| n13
  n668 -->|Serves| n371
  n669 -->|Serves| n371
  n669 -->|Depends on| n133
  n669 -->|Depends on| n670
  n669 -->|Depends on| n6
  n669 -->|Depends on| n18
  n669 -->|Depends on| n229
  n671 -->|In| n29
  n671 -->|Serves| n371
  n672 -->|In| n13
  n672 -->|Serves| n371
  n673 -->|In| n13
  n673 -->|Serves| n371
  n675 -->|Serves| n371
  n675 -->|Depends on| n137
  n676 -->|Serves| n371
  n676 -->|Depends on| n133
  n676 -->|Depends on| n681
  n676 -->|Depends on| n6
  n676 -->|Depends on| n18
  n676 -->|Depends on| n9
  n676 -->|Depends on| n169
  n677 -->|In| n29
  n677 -->|Serves| n371
  n678 -->|Serves| n371
  n678 -->|Depends on| n137
  n678 -->|Depends on| n182
  n678 -->|Depends on| n133
  n678 -->|Depends on| n196
  n678 -->|Depends on| n6
  n678 -->|Depends on| n18
  n679 -->|Refines| n371
  n680 -->|Accepts| n679
  n688 -->|Serves| n371
  n688 -->|Depends on| n134
  n688 -->|Depends on| n232
  n692 -->|Written in| n235
  n693 -->|Serves| n371
  n693 -->|Applied by| n696
  n693 -->|Applied by| n26
  n694 -->|Serves| n371
  n694 -->|Applied by| n696
  n694 -->|Applied by| n688
  n694 -->|Applied by| n26
  n695 -->|In| n13
  n695 -->|In| n29
  n695 -->|Serves| n371
  n696 -->|Serves| n371
  n696 -->|Serves| n378
  n696 -->|Depends on| n26
  n696 -->|Depends on| n689
  n696 -->|Depends on| n692
  n696 -->|Depends on| n690
  n696 -->|Depends on| n691
  n696 -->|Depends on| n684
  n696 -->|Depends on| n6
  n696 -->|Depends on| n10
  n696 -->|Depends on| n24
  n696 -->|Depends on| n133
  n696 -->|Depends on| n18
  n696 -->|Depends on| n9
  n697 -->|Defined by| n700
  n697 -->|Read in| n703
  n697 -->|Depends on| n700
  n698 -->|Defined by| n700
  n698 -->|Read in| n703
  n698 -->|Depends on| n700
  n699 -->|Defined by| n700
  n699 -->|Read in| n703
  n699 -->|Depends on| n700
  n699 -->|Depends on| n703
  n701 -->|Defined by| n700
  n701 -->|Read in| n703
  n701 -->|Depends on| n700
  n701 -->|Depends on| n699
  n702 -->|Defined by| n700
  n702 -->|Read in| n703
  n702 -->|Depends on| n700
  n702 -->|Depends on| n706
  n702 -->|Depends on| n699
  n703 -->|Defined by| n700
  n703 -->|Read by| n696
  n703 -->|Uses| n248
  n704 -->|Serves| n371
  n704 -->|Depends on| n707
  n704 -->|Depends on| n700
  n704 -->|Depends on| n705
  n704 -->|Depends on| n232
  n708 -->|Serves| n371
  n708 -->|Depends on| n700
  n708 -->|Depends on| n706
  n708 -->|Depends on| n133
  n708 -->|Depends on| n698
  n708 -->|Depends on| n699
  n708 -->|Depends on| n701
  n708 -->|Depends on| n697
  n708 -->|Depends on| n702
  n708 -->|Depends on| n18
  n708 -->|Depends on| n19
  n708 -->|Depends on| n232
  n710 -->|Serves| n371
  n710 -->|Depends on| n130
  n710 -->|Depends on| n709
  n710 -->|Depends on| n136
  n710 -->|Depends on| n138
  n710 -->|Depends on| n18
  n710 -->|Depends on| n19
  n710 -->|Depends on| n232
  n23 -.->|Depends on| n19
  n687 -.->|Depends on| n689
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n567,n573,n614,n615,n616,n642,n643,n658,n659 stroke-dasharray:4 3
  style n614 opacity:0.5
  style n615 opacity:0.5
  style n616 opacity:0.5
  style n642 opacity:0.5
  style n643 opacity:0.5
  style n658 opacity:0.5
  style n659 opacity:0.5
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
