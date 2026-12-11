# Layers

*The graph in force on 11 December 2026, ordered by distance to the goals.*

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
    n44["Trame's page, assembled<br/><small>Architecture decision</small>"]:::held
    n45["The browser runs the page<br/><small>Technical choice</small>"]:::held
  end
  subgraph command-scenarios["Trame · Scenarios of the commands"]
    n46["An adoption recorded<br/><small>Scenario</small>"]:::held
    n47["What an adoption is checked with<br/><small>Decision</small>"]:::neutral
    n48["An advance, in memory<br/><small>Scenario</small>"]:::held
    n49["What the engines an advance starts answer in a scenario<br/><small>Decision</small>"]:::neutral
    n50["An advance that stops, or refuses its candidate<br/><small>Scenario</small>"]:::held
    n51["What an amendment is checked with<br/><small>Decision</small>"]:::neutral
    n52["What the example is assembled for<br/><small>Decision</small>"]:::neutral
    n53["A body is read and checked<br/><small>Scenario</small>"]:::held
    n54["Bodies the reader is given<br/><small>Decision</small>"]:::neutral
    n55["The command line<br/><small>Scenario</small>"]:::held
    n56["A component assembled<br/><small>Scenario</small>"]:::held
    n57["A component run<br/><small>Scenario</small>"]:::held
    n58["Declarations published<br/><small>Scenario</small>"]:::held
    n59["The doctor<br/><small>Scenario</small>"]:::held
    n60["The engine's API<br/><small>Scenario</small>"]:::held
    n61["Evidence brought back<br/><small>Scenario</small>"]:::held
    n62["Evidence given for someone<br/><small>Scenario</small>"]:::held
    n63["An example's output written again<br/><small>Scenario</small>"]:::held
    n64["The examples of a project, met<br/><small>Scenario</small>"]:::held
    n65["A library carries kinds<br/><small>Scenario</small>"]:::held
    n66["The laws, tested by their command<br/><small>Scenario</small>"]:::held
    n67["A command of a library the project chooses<br/><small>Scenario</small>"]:::held
    n68["A library released<br/><small>Scenario</small>"]:::held
    n69["The manifest written<br/><small>Scenario</small>"]:::held
    n70["Measured on demand<br/><small>Scenario</small>"]:::held
    n71["Who a measure is recorded for<br/><small>Decision</small>"]:::neutral
    n72["The packages audited<br/><small>Scenario</small>"]:::held
    n73["The packages upgraded<br/><small>Scenario</small>"]:::held
    n74["The example's page, as it assembles it<br/><small>Scenario</small>"]:::held
    n75["The page delivered<br/><small>Scenario</small>"]:::held
    n76["Who a program is given, in the scenarios<br/><small>Decision</small>"]:::neutral
    n77["A program given the person who ships<br/><small>Scenario</small>"]:::held
    n78["A command of the project<br/><small>Scenario</small>"]:::held
    n79["A project repaired<br/><small>Scenario</small>"]:::held
    n80["What the scenarios ask of those projects<br/><small>Decision</small>"]:::neutral
    n81["A project started<br/><small>Scenario</small>"]:::held
    n82["A published value changed<br/><small>Scenario</small>"]:::held
    n83["The registry filled<br/><small>Scenario</small>"]:::held
    n84["Declarations rewritten<br/><small>Decision</small>"]:::neutral
    n85["What a program run in a scenario answers<br/><small>Decision</small>"]:::neutral
    n86["The projects of the repository the scenarios enter<br/><small>Decision</small>"]:::neutral
    n87["Shipments run, evidence given<br/><small>Scenario</small>"]:::held
    n88["Stages shipped in order<br/><small>Scenario</small>"]:::held
    n89["A Terraform module is checked<br/><small>Scenario</small>"]:::held
    n90["Terraform modules to check<br/><small>Decision</small>"]:::neutral
    n91["A value amended<br/><small>Scenario</small>"]:::held
    n92["Views asked of the example<br/><small>Decision</small>"]:::neutral
  end
  subgraph commands["Trame · Commands"]
    n93["The add-ons of a command the engine keeps<br/><small>Function</small>"]:::held
    n94["Advance<br/><small>Entry point</small>"]:::held
    n95["Amend<br/><small>Entry point</small>"]:::held
    n96["An amendment prepared<br/><small>Function</small>"]:::held
    n97["Assemble a component<br/><small>Entry point</small>"]:::held
    n98["Assembler<br/><small>Function</small>"]:::held
    n99["Audit the packages<br/><small>Entry point</small>"]:::held
    n100["A command of the project, or a view<br/><small>Entry point</small>"]:::held
    n101["Deliver<br/><small>Entry point</small>"]:::held
    n102["Ask the machine<br/><small>Entry point</small>"]:::held
    n103["Evidence brought back<br/><small>Function</small>"]:::held
    n104["Evidence given<br/><small>Function</small>"]:::held
    n105["How the evidence a command writes is sealed<br/><small>Function</small>"]:::held
    n106["Rewriting an example<br/><small>Function</small>"]:::held
    n107["Examples<br/><small>Entry point</small>"]:::held
    n108["Help<br/><small>Entry point</small>"]:::held
    n109["Start a project<br/><small>Entry point</small>"]:::held
    n110["Measure what the scenarios run<br/><small>Entry point</small>"]:::held
    n111["What the scenarios run is measured on demand, and kept as evidence<br/><small>Architecture decision</small>"]:::held
    n112["Preparation<br/><small>Function</small>"]:::held
    n113["What a person may do to a project, through the API<br/><small>Function</small>"]:::held
    n114["The project's commands<br/><small>Function</small>"]:::held
    n115["The project's page<br/><small>Function</small>"]:::held
    n116["Publish<br/><small>Entry point</small>"]:::held
    n117["Record evidence<br/><small>Entry point</small>"]:::held
    n118["A module of references<br/><small>Function</small>"]:::held
    n119["Fill the registry<br/><small>Entry point</small>"]:::held
    n120["Release a version<br/><small>Entry point</small>"]:::held
    n121["Render a view<br/><small>Function</small>"]:::held
    n122["Run a component<br/><small>Entry point</small>"]:::held
    n123["Ship<br/><small>Entry point</small>"]:::held
    n124["What a project takes, written<br/><small>Function</small>"]:::held
    n125["Test the laws<br/><small>Entry point</small>"]:::held
    n126["Upgrade<br/><small>Entry point</small>"]:::held
    n127["Write the manifest<br/><small>Entry point</small>"]:::held
  end
  subgraph conventions["Trame · Conventions"]
    n128["How an amendment is named<br/><small>Decision</small>"]:::neutral
    n129["Default rank<br/><small>Decision</small>"]:::neutral
    n130["Documentation comment<br/><small>Decision</small>"]:::neutral
    n131["The frozen API<br/><small>Standard</small>"]:::neutral
    n132["The commands the engine keeps<br/><small>Decision</small>"]:::neutral
    n133["The language's names<br/><small>Decision</small>"]:::neutral
    n134["Project layout<br/><small>Decision</small>"]:::neutral
    n135["The prelude's public API<br/><small>Decision</small>"]:::neutral
    n136["How a project starts<br/><small>Decision</small>"]:::neutral
    n137["Names of steps<br/><small>Decision</small>"]:::neutral
    n138["Trame's commands<br/><small>Standard</small>"]:::neutral
    n139["Trame's environment<br/><small>Standard</small>"]:::neutral
    n140["Order of the view groups<br/><small>Decision</small>"]:::neutral
    n141["What a project takes<br/><small>Decision</small>"]:::neutral
  end
  subgraph delivery["Trame · Delivery"]
    n142["How a bundle is led<br/><small>Decision</small>"]:::neutral
    n143["Style of a delivered page<br/><small>Syntax element</small>"]:::held
    n144["The names a bundle is led by<br/><small>Function</small>"]:::held
  end
  subgraph doctor["Trame · Doctor"]
    n145["Asking<br/><small>Function</small>"]:::held
    n146["The clock gives the day<br/><small>Implementation</small>"]:::held
    n147["What the doctor writes, runs and waits for<br/><small>Decision</small>"]:::neutral
    n148["What the engine needs of the machine<br/><small>Port</small>"]:::neutral
    n149["What the engine asks the machine<br/><small>Technical choice</small>"]:::held
    n150["A file written is read back<br/><small>Implementation</small>"]:::held
    n151["The installer installs what a manifest names and writes its lockfile<br/><small>Implementation</small>"]:::held
    n152["A program runs with the engine's loader, and prints what it says<br/><small>Implementation</small>"]:::held
    n153["The registry answers about the packages<br/><small>Implementation</small>"]:::held
    n154["A run is kept, and given back until a file it read changes<br/><small>Implementation</small>"]:::held
    n155["A server listens on a port the system gives<br/><small>Implementation</small>"]:::held
    n156["The time passes<br/><small>Implementation</small>"]:::held
    n157["A directory copied is the same as the original<br/><small>Implementation</small>"]:::held
  end
  subgraph documents["Trame · Documents"]
    n158["Documents written in the library's language<br/><small>Technical choice</small>"]:::held
    n159["Settings of the documents<br/><small>Decision</small>"]:::neutral
    n160["The punctuation is the language's<br/><small>Architecture decision</small>"]:::held
    n161["Visible text<br/><small>Function</small>"]:::held
  end
  subgraph engine["Trame · Engine"]
    n162["Assembly<br/><small>Function</small>"]:::held
    n163["Compilation API<br/><small>Function</small>"]:::held
    n164["Compiler<br/><small>Function</small>"]:::held
    n165["Cycles<br/><small>Function</small>"]:::held
    n166["Date bundle<br/><small>Function</small>"]:::held
    n167["Files an editor leaves<br/><small>Decision</small>"]:::neutral
    n168["The fingerprint of an engine<br/><small>Function</small>"]:::held
    n169["Length of a fingerprint<br/><small>Decision</small>"]:::neutral
    n170["Fingerprints<br/><small>Function</small>"]:::held
    n171["A measure in a fresh process<br/><small>Function</small>"]:::held
    n172["Pseudo-random generator<br/><small>Function</small>"]:::held
    n173["Graph<br/><small>Function</small>"]:::held
    n174["Judged harder<br/><small>Function</small>"]:::held
    n175["What tells a project's runs apart<br/><small>Decision</small>"]:::neutral
    n176["Laws<br/><small>Function</small>"]:::held
    n177["The laws are requirements<br/><small>Architecture decision</small>"]:::held
    n178["Lock<br/><small>Function</small>"]:::held
    n179["Machine outputs<br/><small>Function</small>"]:::held
    n180["The days of history a page offers<br/><small>Decision</small>"]:::neutral
    n181["Payload<br/><small>Function</small>"]:::held
    n182["Positions<br/><small>Function</small>"]:::held
    n183["Project<br/><small>Function</small>"]:::held
    n184["The runs of a project<br/><small>Function</small>"]:::held
    n185["References<br/><small>Function</small>"]:::held
    n186["The engine started again<br/><small>Function</small>"]:::held
    n187["A shipment's pipeline<br/><small>Function</small>"]:::held
    n188["Static reading<br/><small>Function</small>"]:::held
    n189["The language receives the graph's values<br/><small>Architecture decision</small>"]:::held
    n190["Options of the static reading<br/><small>Decision</small>"]:::neutral
    n191["Views<br/><small>Function</small>"]:::held
    n192["Watching a project<br/><small>Function</small>"]:::held
    n193["Wiring<br/><small>Function</small>"]:::held
  end
  subgraph generations["Trame · Generations"]
    n194["Accept a candidate<br/><small>Requirement</small>"]:::held
    n195["What a candidate needs to be accepted<br/><small>Acceptance criteria</small>"]:::held
    n196["What an advance assembles<br/><small>Decision</small>"]:::neutral
    n197["The engine a project runs<br/><small>Decision</small>"]:::neutral
    n198["Generations that share the language<br/><small>Decision</small>"]:::neutral
    n199["Records of the releases<br/><small>Function</small>"]:::held
    n200["Releases of the engine<br/><small>Decision</small>"]:::neutral
  end
  subgraph languages["Trame · Languages"]
    n201["Drivers<br/><small>Function</small>"]:::held
    n202["What a writer writes is read back before it is written<br/><small>Architecture decision</small>"]:::held
  end
  subgraph laws["Trame · Laws"]
    n203["Answers without crashing<br/><small>Requirement</small>"]:::held
    n204["Criteria of the answers without crashing<br/><small>Acceptance criteria</small>"]:::held
    n205["A blocking hole has an owner<br/><small>Requirement</small>"]:::held
    n206["Criteria of the owner of a blocking hole<br/><small>Acceptance criteria</small>"]:::held
    n207["The resolution returns only what it is given<br/><small>Requirement</small>"]:::held
    n208["Criteria of the closed resolution<br/><small>Acceptance criteria</small>"]:::held
    n209["Complete declaration<br/><small>Requirement</small>"]:::held
    n210["Criteria of the complete declaration<br/><small>Acceptance criteria</small>"]:::held
    n211["Complete declaration of a view<br/><small>Requirement</small>"]:::held
    n212["Criteria of the declaration of a view<br/><small>Acceptance criteria</small>"]:::held
    n213["A hole says what is wrong by its code<br/><small>Requirement</small>"]:::held
    n214["Criteria of the code of a hole<br/><small>Acceptance criteria</small>"]:::held
    n215["Produces only the intermediate format<br/><small>Requirement</small>"]:::held
    n216["Criteria of the intermediate format<br/><small>Acceptance criteria</small>"]:::held
    n217["The resolution does not depend on the order<br/><small>Requirement</small>"]:::held
    n218["Criteria of the resolution in any order<br/><small>Acceptance criteria</small>"]:::held
    n219["Same input, same answer<br/><small>Requirement</small>"]:::held
    n220["Criteria of the same answer<br/><small>Acceptance criteria</small>"]:::held
    n221["Kinds and views that can be trusted<br/><small>Goal</small>"]:::neutral
    n222["Without evidence, the status is unknown<br/><small>Requirement</small>"]:::held
    n223["Criteria of the status without evidence<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph libraries["Trame · Libraries"]
    n224["What belongs to a library<br/><small>Requirement</small>"]:::held
    n225["Criteria of what belongs to a library<br/><small>Acceptance criteria</small>"]:::held
    n226["Names of a library's releases<br/><small>Decision</small>"]:::neutral
    n227["A release is settled<br/><small>Requirement</small>"]:::held
    n228["Criteria of a settled release<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph messages["Trame · Messages"]
    n229["Messages of an advance<br/><small>Message catalog</small>"]:::neutral
    n230["Messages of the commands<br/><small>Message catalog</small>"]:::neutral
    n231["Messages of the compiler<br/><small>Message catalog</small>"]:::neutral
    n232["A catalog counts in its language<br/><small>Architecture decision</small>"]:::held
    n233["Messages of the drivers<br/><small>Message catalog</small>"]:::neutral
    n234["Words of Trame's views<br/><small>Message catalog</small>"]:::neutral
    n235["Words of the kinds<br/><small>Message catalog</small>"]:::neutral
    n236["Language<br/><small>Decision</small>"]:::neutral
    n237["Messages of the laws<br/><small>Message catalog</small>"]:::neutral
    n238["Messages of the outputs<br/><small>Message catalog</small>"]:::neutral
    n239["Messages of the platform<br/><small>Message catalog</small>"]:::neutral
    n240["Messages of the scenarios<br/><small>Message catalog</small>"]:::neutral
    n241["Messages of the views<br/><small>Message catalog</small>"]:::neutral
    n242["Words of the views<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Trame · Packages"]
    n243["Grammar of Bash<br/><small>Package</small>"]:::held
    n244["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n245["Grammar of CSS<br/><small>Package</small>"]:::held
    n246["The renderers of documents<br/><small>Package</small>"]:::neutral
    n247["esbuild<br/><small>Package</small>"]:::held
    n248["The commands every project runs<br/><small>Package</small>"]:::neutral
    n249["Grammar of HCL<br/><small>Package</small>"]:::held
    n250["Grammar of HTML<br/><small>Package</small>"]:::held
    n251["The judgment<br/><small>Package</small>"]:::neutral
    n252["The questions of the machine<br/><small>Package</small>"]:::neutral
    n253["Types of Node.js<br/><small>Package</small>"]:::held
    n254["npm's lockfile<br/><small>Standard</small>"]:::neutral
    n255["Audit of the packages<br/><small>Decision</small>"]:::neutral
    n256["The people of the repository<br/><small>Package</small>"]:::neutral
    n257["The signatures<br/><small>Package</small>"]:::neutral
    n258["The standard library<br/><small>Package</small>"]:::neutral
    n259["tsx<br/><small>Package</small>"]:::held
    n260["Grammar of TypeScript<br/><small>Package</small>"]:::held
    n261["TypeScript<br/><small>Package</small>"]:::held
    n262["TypeScript 7<br/><small>Package</small>"]:::held
    n263["Order of versions<br/><small>Function</small>"]:::held
    n264["web-tree-sitter<br/><small>Package</small>"]:::held
    n265["Grammar of YAML<br/><small>Package</small>"]:::held
  end
  subgraph page["Trame · The page"]
    n266["Bundle of the page<br/><small>Decision</small>"]:::neutral
    n267["How the engine makes a page<br/><small>Technical choice</small>"]:::held
    n268["The page's program<br/><small>Decision</small>"]:::neutral
    n269["The page is the library's<br/><small>Architecture decision</small>"]:::held
  end
  subgraph platform["Trame · Platform"]
    n270["Amendments go in the sources<br/><small>Technical choice</small>"]:::held
    n271["Checked by TypeScript 7<br/><small>Implementation</small>"]:::held
    n272["Checked by TypeScript 6<br/><small>Implementation</small>"]:::neutral
    n273["The TypeScript compiler reads the declarations<br/><small>Technical choice</small>"]:::held
    n274["System files, for reading<br/><small>Implementation</small>"]:::unknown
    n275["Trees on disk<br/><small>Implementation</small>"]:::unknown
    n276["System files, for writing<br/><small>Implementation</small>"]:::unknown
    n277["Each origin its source<br/><small>Technical choice</small>"]:::held
    n278["Where the engine's own files are<br/><small>Decision</small>"]:::neutral
    n279["The engine's own files sit beside its code<br/><small>Technical choice</small>"]:::held
    n280["esbuild<br/><small>Implementation</small>"]:::unknown
    n281["esbuild bundles the page's program<br/><small>Technical choice</small>"]:::unknown
    n282["Example process<br/><small>Function</small>"]:::held
    n283["Example project<br/><small>Decision</small>"]:::neutral
    n284["Scenarios write in memory, over the disk<br/><small>Technical choice</small>"]:::held
    n285["Scenarios run in memory<br/><small>Technical choice</small>"]:::held
    n286["Amendments in place<br/><small>Implementation</small>"]:::held
    n287["Lines shown on an exit in test<br/><small>Decision</small>"]:::neutral
    n288["Packages by their local path<br/><small>Implementation</small>"]:::held
    n289["Packages from the local registry<br/><small>Implementation</small>"]:::held
    n290["Where the local registry is<br/><small>Decision</small>"]:::neutral
    n291["What the scenarios run is measured by V8<br/><small>Technical choice</small>"]:::held
    n292["What the scenarios run is measured by V8<br/><small>Architecture decision</small>"]:::held
    n293["Files in memory, over the disk<br/><small>Implementation</small>"]:::held
    n294["Temporary directories in memory<br/><small>Decision</small>"]:::neutral
    n295["Terminal in memory<br/><small>Function</small>"]:::held
    n296["Command line<br/><small>Implementation</small>"]:::held
    n297["SHA-256 hashes<br/><small>Implementation</small>"]:::held
    n298["On a machine, Node.js reads, writes and runs<br/><small>Technical choice</small>"]:::unknown
    n299["Node paths<br/><small>Implementation</small>"]:::held
    n300["NodePlatform<br/><small>Technical choice</small>"]:::held
    n301["Node process<br/><small>Implementation</small>"]:::unknown
    n302["Node programs<br/><small>Implementation</small>"]:::unknown
    n303["Node terminal<br/><small>Implementation</small>"]:::unknown
    n304["No installer in test<br/><small>Implementation</small>"]:::held
    n305["No registry in test<br/><small>Function</small>"]:::held
    n306["npm installs<br/><small>Implementation</small>"]:::unknown
    n307["npm's reports<br/><small>Implementation</small>"]:::unknown
    n308["The sources of the origins are chosen<br/><small>Architecture decision</small>"]:::held
    n309["The sources of each origin<br/><small>Port</small>"]:::neutral
    n310["Packages by their origin<br/><small>Implementation</small>"]:::held
    n311["Each package comes from where its reference says<br/><small>Technical choice</small>"]:::held
    n312["TypeScript compiler<br/><small>Implementation</small>"]:::held
    n313["Results kept in the process<br/><small>Implementation</small>"]:::held
    n314["A run is kept while what it reads is as it was<br/><small>Technical choice</small>"]:::held
    n315["Runs kept in the process<br/><small>Implementation</small>"]:::held
    n316["In the scenarios, runs are kept in the process<br/><small>Technical choice</small>"]:::held
    n317["On a machine, runs are kept on disk<br/><small>Technical choice</small>"]:::unknown
    n318["Runs kept on disk<br/><small>Implementation</small>"]:::unknown
    n319["Stopped clock<br/><small>Function</small>"]:::held
    n320["System clock<br/><small>Implementation</small>"]:::unknown
    n321["Day of the scenarios<br/><small>Decision</small>"]:::neutral
    n322["Time of the scenarios<br/><small>Decision</small>"]:::neutral
    n323["Trame's prelude<br/><small>Implementation</small>"]:::held
    n324["tree-sitter reads the bodies<br/><small>Technical choice</small>"]:::held
    n325["tsx loader<br/><small>Implementation</small>"]:::held
    n326["tsx runs TypeScript<br/><small>Technical choice</small>"]:::held
    n327["Types checked by TypeScript 7<br/><small>Technical choice</small>"]:::held
    n328["Runner of TypeScript<br/><small>Decision</small>"]:::neutral
    n329["V8's coverage<br/><small>Implementation</small>"]:::held
    n330["tree-sitter in WebAssembly<br/><small>Implementation</small>"]:::held
  end
  subgraph principles["Trame · Principles"]
    n331["Who acts is declared<br/><small>Architecture decision</small>"]:::held
    n332["An amendment sits beside the value it changes<br/><small>Architecture decision</small>"]:::held
    n333["A change to a node is a claim<br/><small>Architecture decision</small>"]:::held
    n334["Trame runs the commands libraries offer<br/><small>Architecture decision</small>"]:::unknown
    n335["The data a product carries is a dataset<br/><small>Architecture decision</small>"]:::held
    n336["A product is delivered by a node of the graph<br/><small>Architecture decision</small>"]:::held
    n337["The engine: a graph like any product's<br/><small>Architecture decision</small>"]:::held
    n338["The engine is a provider, for Trame too<br/><small>Architecture decision</small>"]:::unknown
    n339["Every choice is a strategy of its domain<br/><small>Architecture decision</small>"]:::held
    n340["A literal in a body is an error<br/><small>Architecture decision</small>"]:::held
    n341["Evidence is sealed as its project chooses<br/><small>Architecture decision</small>"]:::unknown
    n342["Generations: frozen engines<br/><small>Architecture decision</small>"]:::held
    n343["The graph is written in TypeScript<br/><small>Architecture decision</small>"]:::held
    n344["The graph: the description of a product<br/><small>Architecture decision</small>"]:::held
    n345["The source carries the history<br/><small>Architecture decision</small>"]:::held
    n346["A key is made of its parts<br/><small>Architecture decision</small>"]:::held
    n347["A library is a Trame project, imported by path<br/><small>Architecture decision</small>"]:::held
    n348["A library is imported by its name<br/><small>Architecture decision</small>"]:::held
    n349["Every question of the machine is an add-on<br/><small>Architecture decision</small>"]:::unknown
    n350["Code holds no hidden decision<br/><small>Architecture decision</small>"]:::held
    n351["The prelude and the compiler know no kind of node<br/><small>Architecture decision</small>"]:::held
    n352["A literal in a kind or a view is an error<br/><small>Architecture decision</small>"]:::held
    n353["One output for each reader<br/><small>Architecture decision</small>"]:::held
    n354["The traversal API is the only way to read the graph<br/><small>Architecture decision</small>"]:::held
    n355["A package is used by its name<br/><small>Architecture decision</small>"]:::held
    n356["What a command does is played in memory first<br/><small>Architecture decision</small>"]:::held
    n357["The prelude: the runtime of the language<br/><small>Architecture decision</small>"]:::held
    n358["A rule's cases are measured<br/><small>Architecture decision</small>"]:::held
    n359["A run is kept while what it reads is as it was<br/><small>Architecture decision</small>"]:::unknown
    n360["A scenario decides for itself<br/><small>Architecture decision</small>"]:::held
    n361["Trame's SDLC runs with std's tooling<br/><small>Architecture decision</small>"]:::unknown
    n362["A version ships through the graph<br/><small>Architecture decision</small>"]:::unknown
    n363["A technology is chosen in one node<br/><small>Architecture decision</small>"]:::unknown
    n364["Trame builds Trame<br/><small>Architecture decision</small>"]:::held
    n365["Types checked by TypeScript 7<br/><small>Architecture decision</small>"]:::held
    n366["An undecided value blocks; it does not crash<br/><small>Architecture decision</small>"]:::held
    n367["Without evidence, a status is unknown<br/><small>Architecture decision</small>"]:::held
    n368["Kinds and views: the vocabulary, as reviewed files<br/><small>Architecture decision</small>"]:::held
    n369["The words are in catalogs<br/><small>Architecture decision</small>"]:::held
  end
  subgraph product["Trame · Product"]
    n370["Candidate dates<br/><small>Decision</small>"]:::neutral
    n371["Claim sets<br/><small>Decision</small>"]:::neutral
    n372["A specification that runs<br/><small>Goal</small>"]:::neutral
    n373["A technology is changed in one node<br/><small>Goal</small>"]:::neutral
    n374["Nodes drawn per kind<br/><small>Decision</small>"]:::neutral
    n375["Owners drawn at random<br/><small>Decision</small>"]:::neutral
    n376["Values drawn by the laws<br/><small>Decision</small>"]:::neutral
    n377["Sort problems by severity<br/><small>Requirement</small>"]:::held
    n378["Criteria of the sort by severity<br/><small>Acceptance criteria</small>"]:::held
    n379["A single source of truth<br/><small>Goal</small>"]:::neutral
    n380["Every choice is a strategy of its domain<br/><small>Goal</small>"]:::neutral
    n381["Values drawn by the laws of a structure<br/><small>Decision</small>"]:::neutral
    n382["What is generic is written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Trame · Releases"]
    n383["Generation 1<br/><small>Release</small>"]:::neutral
    n384["Generation 10<br/><small>Release</small>"]:::neutral
    n385["Generation 100<br/><small>Release</small>"]:::neutral
    n386["Generation 101<br/><small>Release</small>"]:::neutral
    n387["Generation 102<br/><small>Release</small>"]:::neutral
    n388["Generation 103<br/><small>Release</small>"]:::neutral
    n389["Generation 104<br/><small>Release</small>"]:::neutral
    n390["Generation 105<br/><small>Release</small>"]:::neutral
    n391["Generation 106<br/><small>Release</small>"]:::neutral
    n392["Generation 107<br/><small>Release</small>"]:::neutral
    n393["Generation 108<br/><small>Release</small>"]:::neutral
    n394["Generation 109<br/><small>Release</small>"]:::neutral
    n395["Generation 11<br/><small>Release</small>"]:::neutral
    n396["Generation 110<br/><small>Release</small>"]:::neutral
    n397["Generation 111<br/><small>Release</small>"]:::neutral
    n398["Generation 112<br/><small>Release</small>"]:::neutral
    n399["Generation 113<br/><small>Release</small>"]:::neutral
    n400["Generation 114<br/><small>Release</small>"]:::neutral
    n401["Generation 115<br/><small>Release</small>"]:::neutral
    n402["Generation 116<br/><small>Release</small>"]:::neutral
    n403["Generation 117<br/><small>Release</small>"]:::neutral
    n404["Generation 118<br/><small>Release</small>"]:::neutral
    n405["Generation 119<br/><small>Release</small>"]:::neutral
    n406["Generation 12<br/><small>Release</small>"]:::neutral
    n407["Generation 120<br/><small>Release</small>"]:::neutral
    n408["Generation 121<br/><small>Release</small>"]:::neutral
    n409["Generation 122<br/><small>Release</small>"]:::neutral
    n410["Generation 123<br/><small>Release</small>"]:::neutral
    n411["Generation 124<br/><small>Release</small>"]:::neutral
    n412["Generation 125<br/><small>Release</small>"]:::neutral
    n413["Generation 126<br/><small>Release</small>"]:::neutral
    n414["Generation 127<br/><small>Release</small>"]:::neutral
    n415["Generation 128<br/><small>Release</small>"]:::neutral
    n416["Generation 129<br/><small>Release</small>"]:::neutral
    n417["Generation 13<br/><small>Release</small>"]:::neutral
    n418["Generation 130<br/><small>Release</small>"]:::neutral
    n419["Generation 131<br/><small>Release</small>"]:::neutral
    n420["Generation 132<br/><small>Release</small>"]:::neutral
    n421["Generation 133<br/><small>Release</small>"]:::neutral
    n422["Generation 134<br/><small>Release</small>"]:::neutral
    n423["Generation 135<br/><small>Release</small>"]:::neutral
    n424["Generation 136<br/><small>Release</small>"]:::neutral
    n425["Generation 137<br/><small>Release</small>"]:::neutral
    n426["Generation 138<br/><small>Release</small>"]:::neutral
    n427["Generation 139<br/><small>Release</small>"]:::neutral
    n428["Generation 14<br/><small>Release</small>"]:::neutral
    n429["Generation 140<br/><small>Release</small>"]:::neutral
    n430["Generation 141<br/><small>Release</small>"]:::neutral
    n431["Generation 142<br/><small>Release</small>"]:::neutral
    n432["Generation 143<br/><small>Release</small>"]:::neutral
    n433["Generation 144<br/><small>Release</small>"]:::neutral
    n434["Generation 145<br/><small>Release</small>"]:::neutral
    n435["Generation 146<br/><small>Release</small>"]:::neutral
    n436["Generation 147<br/><small>Release</small>"]:::neutral
    n437["Generation 148<br/><small>Release</small>"]:::neutral
    n438["Generation 149<br/><small>Release</small>"]:::neutral
    n439["Generation 15<br/><small>Release</small>"]:::neutral
    n440["Generation 150<br/><small>Release</small>"]:::neutral
    n441["Generation 151<br/><small>Release</small>"]:::neutral
    n442["Generation 152<br/><small>Release</small>"]:::neutral
    n443["Generation 153<br/><small>Release</small>"]:::neutral
    n444["Generation 154<br/><small>Release</small>"]:::neutral
    n445["Generation 155<br/><small>Release</small>"]:::neutral
    n446["Generation 156<br/><small>Release</small>"]:::neutral
    n447["Generation 157<br/><small>Release</small>"]:::neutral
    n448["Generation 158<br/><small>Release</small>"]:::neutral
    n449["Generation 159<br/><small>Release</small>"]:::neutral
    n450["Generation 16<br/><small>Release</small>"]:::neutral
    n451["Generation 160<br/><small>Release</small>"]:::neutral
    n452["Generation 161<br/><small>Release</small>"]:::neutral
    n453["Generation 162<br/><small>Release</small>"]:::neutral
    n454["Generation 163<br/><small>Release</small>"]:::neutral
    n455["Generation 164<br/><small>Release</small>"]:::neutral
    n456["Generation 17<br/><small>Release</small>"]:::neutral
    n457["Generation 18<br/><small>Release</small>"]:::neutral
    n458["Generation 19<br/><small>Release</small>"]:::neutral
    n459["Generation 2<br/><small>Release</small>"]:::neutral
    n460["Generation 20<br/><small>Release</small>"]:::neutral
    n461["Generation 21<br/><small>Release</small>"]:::neutral
    n462["Generation 22<br/><small>Release</small>"]:::neutral
    n463["Generation 23<br/><small>Release</small>"]:::neutral
    n464["Generation 24<br/><small>Release</small>"]:::neutral
    n465["Generation 25<br/><small>Release</small>"]:::neutral
    n466["Generation 26<br/><small>Release</small>"]:::neutral
    n467["Generation 27<br/><small>Release</small>"]:::neutral
    n468["Generation 28<br/><small>Release</small>"]:::neutral
    n469["Generation 29<br/><small>Release</small>"]:::neutral
    n470["Generation 3<br/><small>Release</small>"]:::neutral
    n471["Generation 30<br/><small>Release</small>"]:::neutral
    n472["Generation 31<br/><small>Release</small>"]:::neutral
    n473["Generation 32<br/><small>Release</small>"]:::neutral
    n474["Generation 33<br/><small>Release</small>"]:::neutral
    n475["Generation 34<br/><small>Release</small>"]:::neutral
    n476["Generation 35<br/><small>Release</small>"]:::neutral
    n477["Generation 36<br/><small>Release</small>"]:::neutral
    n478["Generation 37<br/><small>Release</small>"]:::neutral
    n479["Generation 38<br/><small>Release</small>"]:::neutral
    n480["Generation 39<br/><small>Release</small>"]:::neutral
    n481["Generation 4<br/><small>Release</small>"]:::neutral
    n482["Generation 40<br/><small>Release</small>"]:::neutral
    n483["Generation 41<br/><small>Release</small>"]:::neutral
    n484["Generation 42<br/><small>Release</small>"]:::neutral
    n485["Generation 43<br/><small>Release</small>"]:::neutral
    n486["Generation 44<br/><small>Release</small>"]:::neutral
    n487["Generation 45<br/><small>Release</small>"]:::neutral
    n488["Generation 46<br/><small>Release</small>"]:::neutral
    n489["Generation 47<br/><small>Release</small>"]:::neutral
    n490["Generation 48<br/><small>Release</small>"]:::neutral
    n491["Generation 49<br/><small>Release</small>"]:::neutral
    n492["Generation 5<br/><small>Release</small>"]:::neutral
    n493["Generation 50<br/><small>Release</small>"]:::neutral
    n494["Generation 51<br/><small>Release</small>"]:::neutral
    n495["Generation 52<br/><small>Release</small>"]:::neutral
    n496["Generation 53<br/><small>Release</small>"]:::neutral
    n497["Generation 54<br/><small>Release</small>"]:::neutral
    n498["Generation 55<br/><small>Release</small>"]:::neutral
    n499["Generation 56<br/><small>Release</small>"]:::neutral
    n500["Generation 57<br/><small>Release</small>"]:::neutral
    n501["Generation 58<br/><small>Release</small>"]:::neutral
    n502["Generation 59<br/><small>Release</small>"]:::neutral
    n503["Generation 6<br/><small>Release</small>"]:::neutral
    n504["Generation 60<br/><small>Release</small>"]:::neutral
    n505["Generation 61<br/><small>Release</small>"]:::neutral
    n506["Generation 62<br/><small>Release</small>"]:::neutral
    n507["Generation 63<br/><small>Release</small>"]:::neutral
    n508["Generation 64<br/><small>Release</small>"]:::neutral
    n509["Generation 65<br/><small>Release</small>"]:::neutral
    n510["Generation 66<br/><small>Release</small>"]:::neutral
    n511["Generation 67<br/><small>Release</small>"]:::neutral
    n512["Generation 68<br/><small>Release</small>"]:::neutral
    n513["Generation 69<br/><small>Release</small>"]:::neutral
    n514["Generation 7<br/><small>Release</small>"]:::neutral
    n515["Generation 70<br/><small>Release</small>"]:::neutral
    n516["Generation 71<br/><small>Release</small>"]:::neutral
    n517["Generation 72<br/><small>Release</small>"]:::neutral
    n518["Generation 73<br/><small>Release</small>"]:::neutral
    n519["Generation 74<br/><small>Release</small>"]:::neutral
    n520["Generation 75<br/><small>Release</small>"]:::neutral
    n521["Generation 76<br/><small>Release</small>"]:::neutral
    n522["Generation 77<br/><small>Release</small>"]:::neutral
    n523["Generation 78<br/><small>Release</small>"]:::neutral
    n524["Generation 79<br/><small>Release</small>"]:::neutral
    n525["Generation 8<br/><small>Release</small>"]:::neutral
    n526["Generation 80<br/><small>Release</small>"]:::neutral
    n527["Generation 81<br/><small>Release</small>"]:::neutral
    n528["Generation 82<br/><small>Release</small>"]:::neutral
    n529["Generation 83<br/><small>Release</small>"]:::neutral
    n530["Generation 84<br/><small>Release</small>"]:::neutral
    n531["Generation 85<br/><small>Release</small>"]:::neutral
    n532["Generation 86<br/><small>Release</small>"]:::neutral
    n533["Generation 87<br/><small>Release</small>"]:::neutral
    n534["Generation 88<br/><small>Release</small>"]:::neutral
    n535["Generation 89<br/><small>Release</small>"]:::neutral
    n536["Generation 9<br/><small>Release</small>"]:::neutral
    n537["Generation 90<br/><small>Release</small>"]:::neutral
    n538["Generation 91<br/><small>Release</small>"]:::neutral
    n539["Generation 92<br/><small>Release</small>"]:::neutral
    n540["Generation 93<br/><small>Release</small>"]:::neutral
    n541["Generation 94<br/><small>Release</small>"]:::neutral
    n542["Generation 95<br/><small>Release</small>"]:::neutral
    n543["Generation 96<br/><small>Release</small>"]:::neutral
    n544["Generation 97<br/><small>Release</small>"]:::neutral
    n545["Generation 98<br/><small>Release</small>"]:::neutral
    n546["Generation 99<br/><small>Release</small>"]:::neutral
  end
  subgraph rendering["Trame · Rendering"]
    n547["The formats of a command's documents<br/><small>Technical choice</small>"]:::held
    n548["Documents in Markdown<br/><small>Technical choice</small>"]:::held
    n549["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n550["Kinds and views say what; renderers say how<br/><small>Architecture decision</small>"]:::held
    n551["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n552["The page in HTML<br/><small>Technical choice</small>"]:::held
    n553["Trame's documents, rendered by the library of documents<br/><small>Architecture decision</small>"]:::held
    n554["Figures in the terminal, as text<br/><small>Technical choice</small>"]:::held
    n555["The terminal in plain text<br/><small>Technical choice</small>"]:::held
  end
  subgraph scenarios["Trame · Scenarios"]
    n556["Add-ons, in the order chosen<br/><small>Scenario</small>"]:::held
    n557["What an audience asks is written before the body<br/><small>Scenario</small>"]:::held
    n558["An entry point for callers to identify, in the example<br/><small>Decision</small>"]:::neutral
    n559["A body amended runs amended<br/><small>Scenario</small>"]:::held
    n560["A day an amendment of a body is in force<br/><small>Decision</small>"]:::neutral
    n561["Each branch classed by what decides it<br/><small>Scenario</small>"]:::held
    n562["Branches to class<br/><small>Decision</small>"]:::neutral
    n563["The described engine compiles the example<br/><small>Scenario</small>"]:::held
    n564["V8 counts each way<br/><small>Scenario</small>"]:::held
    n565["The documents write in the decided language<br/><small>Scenario</small>"]:::held
    n566["How the documents write what they show, checked<br/><small>Decision</small>"]:::neutral
    n567["EngineReckons<br/><small>Scenario</small>"]:::held
    n568["Shape of the example<br/><small>Decision</small>"]:::neutral
    n569["C7: the example plays signing in and being admitted (SignedInDrivers), the rules that guard a reservation<br/><small>Amendment</small>"]:::neutral
    n570["Expected differences on the example<br/><small>Decision</small>"]:::neutral
    n571["The names the sample add-ons give, and the order a choice gives them in: the second first.<br/><small>Decision</small>"]:::neutral
    n572["The first sample add-on<br/><small>Function</small>"]:::held
    n573["The graph as before<br/><small>Scenario</small>"]:::held
    n574["An entry point guarded by rules, in the example<br/><small>Decision</small>"]:::neutral
    n575["C7, the end: the example's support cancels only up to the agent's limit, a third rule that guards (AboveTheirLimit)<br/><small>Amendment</small>"]:::neutral
    n576["The rules that guard an entry point are built with it<br/><small>Scenario</small>"]:::held
    n577["What the scenario of the judgment answers<br/><small>Decision</small>"]:::neutral
    n578["A project judges harder, never softer<br/><small>Scenario</small>"]:::held
    n579["The laws of the kinds hold<br/><small>Scenario</small>"]:::held
    n580["What the engine's reckoning is checked with<br/><small>Decision</small>"]:::neutral
    n581["A sample extension point<br/><small>Port</small>"]:::neutral
    n582["The sample add-ons, second first<br/><small>Technical choice</small>"]:::held
    n583["The second sample add-on<br/><small>Function</small>"]:::held
    n584["A file with a type error<br/><small>Decision</small>"]:::neutral
    n585["TypeScript 7 checks as TypeScript 6 does<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["Trame · SDLC"]
    n586["Advance<br/><small>Entry point</small>"]:::held
    n587["A generation advanced in one command<br/><small>Scenario</small>"]:::held
    n588["Who advances, and what changes<br/><small>Decision</small>"]:::neutral
    n589["Set the repository's settings<br/><small>Entry point</small>"]:::held
    n590["The decisions of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n591["The rules of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n592["GitHub merges once it holds, asked in a session<br/><small>Technical choice</small>"]:::unknown
    n593["GitHub merges once it holds, asked by its command line<br/><small>Technical choice</small>"]:::unknown
    n594["The candidate is checked by programs<br/><small>Obligation</small>"]:::neutral
    n595["The candidate plays the laws<br/><small>Check</small>"]:::unknown
    n596["The candidate runs on the machine<br/><small>Check</small>"]:::unknown
    n597["The commands Trame takes from std<br/><small>Technical choice</small>"]:::held
    n598["The commands Trame takes from libs/commands<br/><small>Technical choice</small>"]:::unknown
    n599["What the scenarios run is measured<br/><small>Check</small>"]:::held
    n600["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n601["The candidate engine<br/><small>Artefact</small>"]:::unknown
    n602["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n603["The engine is verified<br/><small>Obligation</small>"]:::neutral
    n604["How a generation is made<br/><small>Policy</small>"]:::neutral
    n605["The graph page<br/><small>Artefact</small>"]:::held
    n606["How the graph page is opened<br/><small>Decision</small>"]:::neutral
    n607["The graph page opens<br/><small>Check</small>"]:::held
    n608["What the scenario of the graph page shows<br/><small>Decision</small>"]:::neutral
    n609["What the graph page is asked<br/><small>Function</small>"]:::held
    n610["How a generation advances<br/><small>Decision</small>"]:::neutral
    n611["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n612["The keys our people declare are those GitHub publishes<br/><small>Check</small>"]:::unknown
    n613["The language serves what it says<br/><small>Obligation</small>"]:::neutral
    n614["The machine has what Trame needs<br/><small>Check</small>"]:::unknown
    n615["How the repository merges into main<br/><small>Decision</small>"]:::neutral
    n616["D2, decided on 4 and 5 December: the repository's site is published on GitHub Pages by its workflow (SiteWorkflow)<br/><small>Amendment</small>"]:::neutral
    n617["C7: libs/access is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n618["C4: libs/signatures is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n619["Trame's maintainers<br/><small>Role</small>"]:::neutral
    n620["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n621["How a change merges<br/><small>Policy</small>"]:::neutral
    n622["The next generation<br/><small>Shipment</small>"]:::unknown
    n623["One site, made from the graphs<br/><small>Architecture decision</small>"]:::unknown
    n624["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
    n625["Open the graph page<br/><small>Entry point</small>"]:::held
    n626["Trame's settings, as std's commands read them<br/><small>Scenario</small>"]:::held
    n627["Trame's history is read on GitHub<br/><small>Scenario</small>"]:::held
    n628["Trame's history, on GitHub<br/><small>Technical choice</small>"]:::held
    n629["The machines Trame runs on<br/><small>Decision</small>"]:::neutral
    n630["What the machine runs, for Trame<br/><small>Function</small>"]:::unknown
    n631["Trame's page carries its day, and links to its history<br/><small>Architecture decision</small>"]:::held
    n632["Where Trame is, on the machine<br/><small>Technical choice</small>"]:::held
    n633["Where Trame is on GitHub<br/><small>Function</small>"]:::held
    n634["How a version is carried across Trame's repository<br/><small>Function</small>"]:::held
    n635["How Trame's pull requests are opened<br/><small>Function</small>"]:::held
    n636["Trame's settings in the scenarios<br/><small>Technical choice</small>"]:::held
    n637["How Trame's site is made<br/><small>Function</small>"]:::held
    n638["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n639["trame plan runs in the engine<br/><small>Check</small>"]:::unknown
    n640["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n641["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n642["Read the repository's settings<br/><small>Entry point</small>"]:::held
    n643["The repository's projects<br/><small>Decision</small>"]:::neutral
    n644["C7: libs/access is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n645["C4: libs/signatures is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n646["The repository is read from GitHub<br/><small>Check</small>"]:::unknown
    n647["The repository left by hand, in the scenario<br/><small>Decision</small>"]:::neutral
    n648["The repository as decided<br/><small>Shipment</small>"]:::unknown
    n649["The repository's work on a machine<br/><small>Technical choice</small>"]:::unknown
    n650["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n651["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n652["The SDLC on the machine<br/><small>Technical choice</small>"]:::unknown
    n653["What the programs of Trame's SDLC say<br/><small>Message catalog</small>"]:::neutral
    n654["How the repository is set<br/><small>Policy</small>"]:::neutral
    n655["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
    n656["The repository's site<br/><small>Artefact</small>"]:::unknown
    n657["The way of the site<br/><small>Policy</small>"]:::neutral
    n658["The site Trame takes from std<br/><small>Technical choice</small>"]:::held
    n659["When the site is made on GitHub<br/><small>Decision</small>"]:::neutral
    n660["C7: libs/access is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n661["C4: libs/signatures is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n662["The site on GitHub Pages<br/><small>Shipment</small>"]:::unknown
    n663["What the repository's site holds<br/><small>Decision</small>"]:::neutral
    n664["The site's workflow<br/><small>Artefact</small>"]:::held
    n665["The engine<br/><small>Artefact</small>"]:::unknown
    n666["Trame's repository<br/><small>Decision</small>"]:::neutral
    n667["Trame's SDLC<br/><small>Component</small>"]:::neutral
    n668["What the machine must also have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph shipping["Trame · Shipping"]
    n669["Every way, checked<br/><small>Technical choice</small>"]:::held
    n670["The key git signs with<br/><small>Technical choice</small>"]:::held
    n671["A measure recorded<br/><small>Function</small>"]:::held
    n672["Where measures are kept<br/><small>Decision</small>"]:::neutral
    n673["No key, in the scenarios<br/><small>Technical choice</small>"]:::held
    n674["Our keys, read on GitHub<br/><small>Technical choice</small>"]:::unknown
    n675["Trame's ways of sealing<br/><small>Technical choice</small>"]:::held
    n676["The fingerprint of a program<br/><small>Decision</small>"]:::neutral
    n677["Who a program is given<br/><small>Function</small>"]:::held
    n678["Evidence of the SDLC<br/><small>Function</small>"]:::held
    n679["The ways of sealing, in the scenarios<br/><small>Technical choice</small>"]:::held
    n680["The plan of a run elsewhere<br/><small>Function</small>"]:::held
    n681["Ship only what holds<br/><small>Requirement</small>"]:::held
    n682["Criteria of shipping only what holds<br/><small>Acceptance criteria</small>"]:::held
    n683["Where the SDLC's evidence is kept<br/><small>Decision</small>"]:::neutral
  end
  subgraph standards["Trame · Standards"]
    n684["The inspector protocol<br/><small>Standard</small>"]:::neutral
    n685["Source maps<br/><small>Standard</small>"]:::neutral
    n686["tree-sitter API<br/><small>Standard</small>"]:::neutral
    n687["TypeScript compiler API<br/><small>Standard</small>"]:::neutral
  end
  subgraph syntax["Trame · Syntax"]
    n688["What the engine's analyses answer<br/><small>Decision</small>"]:::neutral
    n689["What a check answered by a query reads<br/><small>Decision</small>"]:::neutral
    n690["Checks of a body<br/><small>Function</small>"]:::held
    n691["Captures<br/><small>Standard</small>"]:::neutral
    n692["Categories of literals<br/><small>Decision</small>"]:::neutral
    n693["How a literal is shown<br/><small>Decision</small>"]:::neutral
    n694["Roles of a literal<br/><small>Message catalog</small>"]:::neutral
    n695["tree-sitter says what it keeps aside<br/><small>Architecture decision</small>"]:::held
    n696["Every language is read alike, with tree-sitter<br/><small>Architecture decision</small>"]:::held
    n697["std's languages, read by the engine<br/><small>Technical choice</small>"]:::held
    n698["Syntax reader<br/><small>Function</small>"]:::held
  end
  subgraph terraform["Trame · Terraform"]
    n699["Attribute<br/><small>Syntax element</small>"]:::held
    n700["Comment<br/><small>Syntax element</small>"]:::held
    n701["Text<br/><small>Syntax element</small>"]:::held
    n702["HCL<br/><small>Standard</small>"]:::neutral
    n703["Value<br/><small>Syntax element</small>"]:::held
    n704["Module call<br/><small>Syntax element</small>"]:::held
    n705["Terraform<br/><small>Language</small>"]:::held
    n706["Checks of a Terraform module<br/><small>Function</small>"]:::held
    n707["What Terraform's resources may do<br/><small>Decision</small>"]:::neutral
    n708["Terraform modules<br/><small>Standard</small>"]:::neutral
    n709["Terraform's types<br/><small>Standard</small>"]:::neutral
    n710["Terraform writer<br/><small>Function</small>"]:::held
  end
  subgraph typescript["Trame · TypeScript"]
    n711["Names of a program<br/><small>Decision</small>"]:::neutral
    n712["TypeScript writer<br/><small>Function</small>"]:::held
  end
  n30 -->|Deployed in| n13
  n30 -->|Deployed in| n29
  n30 -->|Depends on| n5
  n34 -->|Serves| n380
  n34 -->|Depends on| n43
  n34 -->|Depends on| n36
  n34 -->|Depends on| n38
  n37 -->|Serves| n380
  n37 -->|Applied by| n38
  n37 -->|Applied by| n34
  n39 -->|Serves| n380
  n39 -->|Applied by| n35
  n39 -->|Applied by| n43
  n39 -->|Applied by| n36
  n39 -->|Applied by| n34
  n40 -->|Serves| n372
  n40 -->|Depends on| n41
  n44 -->|Serves| n372
  n44 -->|Applied by| n45
  n45 -->|In| n1
  n45 -->|Serves| n373
  n46 -->|Verifies| n117
  n46 -->|Verifies| n104
  n46 -->|In| n29
  n46 -->|Depends on| n117
  n46 -->|Depends on| n33
  n46 -->|Depends on| n20
  n46 -->|Depends on| n18
  n46 -->|Depends on| n134
  n46 -->|Depends on| n683
  n46 -->|Depends on| n47
  n46 -->|Depends on| n138
  n46 -->|Depends on| n240
  n48 -->|Verifies| n94
  n48 -->|Verifies| n168
  n48 -->|In| n29
  n48 -->|Depends on| n94
  n48 -->|Depends on| n21
  n48 -->|Depends on| n33
  n48 -->|Depends on| n28
  n48 -->|Depends on| n20
  n48 -->|Depends on| n18
  n48 -->|Depends on| n134
  n48 -->|Depends on| n6
  n48 -->|Depends on| n8
  n48 -->|Depends on| n138
  n48 -->|Depends on| n229
  n48 -->|Depends on| n49
  n48 -->|Depends on| n240
  n50 -->|Verifies| n94
  n50 -->|In| n29
  n50 -->|Depends on| n94
  n50 -->|Depends on| n21
  n50 -->|Depends on| n33
  n50 -->|Depends on| n28
  n50 -->|Depends on| n20
  n50 -->|Depends on| n18
  n50 -->|Depends on| n134
  n50 -->|Depends on| n6
  n50 -->|Depends on| n8
  n50 -->|Depends on| n138
  n50 -->|Depends on| n229
  n50 -->|Depends on| n49
  n50 -->|Depends on| n197
  n50 -->|Depends on| n230
  n50 -->|Depends on| n240
  n53 -->|Verifies| n698
  n53 -->|Verifies| n690
  n53 -->|Verifies| n330
  n53 -->|In| n29
  n53 -->|Depends on| n698
  n53 -->|Depends on| n690
  n53 -->|Depends on| n54
  n53 -->|Depends on| n233
  n53 -->|Depends on| n240
  n55 -->|Verifies| n296
  n55 -->|Verifies| n295
  n55 -->|In| n29
  n55 -->|Depends on| n5
  n55 -->|Depends on| n28
  n55 -->|Depends on| n138
  n55 -->|Depends on| n92
  n55 -->|Depends on| n239
  n55 -->|Depends on| n132
  n55 -->|Depends on| n240
  n56 -->|Verifies| n97
  n56 -->|Verifies| n98
  n56 -->|Verifies| n162
  n56 -->|Verifies| n712
  n56 -->|Verifies| n710
  n56 -->|Verifies| n201
  n56 -->|Verifies| n319
  n56 -->|In| n29
  n56 -->|Depends on| n97
  n56 -->|Depends on| n33
  n56 -->|Depends on| n28
  n56 -->|Depends on| n138
  n56 -->|Depends on| n134
  n56 -->|Depends on| n52
  n56 -->|Depends on| n131
  n56 -->|Depends on| n230
  n56 -->|Depends on| n240
  n57 -->|Verifies| n122
  n57 -->|In| n29
  n57 -->|Depends on| n122
  n57 -->|Depends on| n21
  n57 -->|Depends on| n33
  n57 -->|Depends on| n138
  n57 -->|Depends on| n52
  n57 -->|Depends on| n85
  n57 -->|Depends on| n240
  n58 -->|Verifies| n116
  n58 -->|In| n29
  n58 -->|Depends on| n116
  n58 -->|Depends on| n33
  n58 -->|Depends on| n28
  n58 -->|Depends on| n20
  n58 -->|Depends on| n18
  n58 -->|Depends on| n134
  n58 -->|Depends on| n138
  n58 -->|Depends on| n230
  n58 -->|Depends on| n240
  n59 -->|Verifies| n102
  n59 -->|Verifies| n184
  n59 -->|Verifies| n315
  n59 -->|Verifies| n145
  n59 -->|Verifies| n146
  n59 -->|Verifies| n150
  n59 -->|Verifies| n157
  n59 -->|Verifies| n152
  n59 -->|Verifies| n154
  n59 -->|Verifies| n155
  n59 -->|Verifies| n156
  n59 -->|Verifies| n153
  n59 -->|Verifies| n151
  n59 -->|In| n29
  n59 -->|Depends on| n102
  n59 -->|Depends on| n21
  n59 -->|Depends on| n28
  n59 -->|Depends on| n147
  n59 -->|Depends on| n138
  n59 -->|Depends on| n230
  n59 -->|Depends on| n240
  n60 -->|Verifies| n112
  n60 -->|Verifies| n181
  n60 -->|Verifies| n166
  n60 -->|Verifies| n192
  n60 -->|In| n29
  n60 -->|Depends on| n112
  n60 -->|Depends on| n138
  n60 -->|Depends on| n134
  n60 -->|Depends on| n240
  n61 -->|Verifies| n103
  n61 -->|Verifies| n678
  n61 -->|In| n29
  n61 -->|Depends on| n103
  n61 -->|Depends on| n678
  n61 -->|Depends on| n8
  n61 -->|Depends on| n20
  n61 -->|Depends on| n18
  n61 -->|Depends on| n134
  n61 -->|Depends on| n3
  n61 -->|Depends on| n47
  n61 -->|Depends on| n80
  n61 -->|Depends on| n240
  n62 -->|Verifies| n117
  n62 -->|Verifies| n104
  n62 -->|In| n29
  n62 -->|Depends on| n117
  n62 -->|Depends on| n33
  n62 -->|Depends on| n20
  n62 -->|Depends on| n18
  n62 -->|Depends on| n134
  n62 -->|Depends on| n683
  n62 -->|Depends on| n80
  n62 -->|Depends on| n138
  n62 -->|Depends on| n240
  n63 -->|Verifies| n106
  n63 -->|In| n29
  n63 -->|Depends on| n106
  n63 -->|Depends on| n84
  n63 -->|Depends on| n240
  n64 -->|Verifies| n107
  n64 -->|In| n29
  n64 -->|Depends on| n107
  n64 -->|Depends on| n33
  n64 -->|Depends on| n138
  n64 -->|Depends on| n240
  n65 -->|Verifies| n164
  n65 -->|Verifies| n183
  n65 -->|In| n29
  n65 -->|Depends on| n164
  n65 -->|Depends on| n21
  n65 -->|Depends on| n20
  n65 -->|Depends on| n3
  n65 -->|Depends on| n86
  n65 -->|Depends on| n80
  n65 -->|Depends on| n678
  n65 -->|Depends on| n8
  n65 -->|Depends on| n240
  n66 -->|Verifies| n125
  n66 -->|In| n29
  n66 -->|Depends on| n125
  n66 -->|Depends on| n164
  n66 -->|Depends on| n191
  n66 -->|Depends on| n20
  n66 -->|Depends on| n28
  n66 -->|Depends on| n138
  n66 -->|Depends on| n230
  n66 -->|Depends on| n240
  n67 -->|Verifies| n100
  n67 -->|Verifies| n114
  n67 -->|Verifies| n108
  n67 -->|In| n29
  n67 -->|Depends on| n100
  n67 -->|Depends on| n108
  n67 -->|Depends on| n21
  n67 -->|Depends on| n28
  n67 -->|Depends on| n138
  n67 -->|Depends on| n80
  n67 -->|Depends on| n240
  n68 -->|Verifies| n120
  n68 -->|Verifies| n199
  n68 -->|Verifies| n289
  n68 -->|In| n29
  n68 -->|Depends on| n120
  n68 -->|Depends on| n21
  n68 -->|Depends on| n33
  n68 -->|Depends on| n28
  n68 -->|Depends on| n20
  n68 -->|Depends on| n18
  n68 -->|Depends on| n134
  n68 -->|Depends on| n86
  n68 -->|Depends on| n80
  n68 -->|Depends on| n138
  n68 -->|Depends on| n240
  n68 -->|Depends on| n683
  n69 -->|Verifies| n127
  n69 -->|Verifies| n310
  n69 -->|Verifies| n288
  n69 -->|Verifies| n304
  n69 -->|In| n29
  n69 -->|Depends on| n127
  n69 -->|Depends on| n21
  n69 -->|Depends on| n33
  n69 -->|Depends on| n6
  n69 -->|Depends on| n20
  n69 -->|Depends on| n18
  n69 -->|Depends on| n134
  n69 -->|Depends on| n86
  n69 -->|Depends on| n80
  n69 -->|Depends on| n138
  n69 -->|Depends on| n240
  n69 -->|Depends on| n133
  n69 -->|Depends on| n8
  n70 -->|Verifies| n110
  n70 -->|Verifies| n112
  n70 -->|Verifies| n171
  n70 -->|Verifies| n186
  n70 -->|Verifies| n671
  n70 -->|Verifies| n113
  n70 -->|Verifies| n164
  n70 -->|In| n29
  n70 -->|Depends on| n110
  n70 -->|Depends on| n112
  n70 -->|Depends on| n113
  n70 -->|Depends on| n0
  n70 -->|Depends on| n28
  n70 -->|Depends on| n21
  n70 -->|Depends on| n8
  n70 -->|Depends on| n6
  n70 -->|Depends on| n18
  n70 -->|Depends on| n134
  n70 -->|Depends on| n672
  n70 -->|Depends on| n138
  n70 -->|Depends on| n71
  n70 -->|Depends on| n240
  n72 -->|Verifies| n99
  n72 -->|Verifies| n305
  n72 -->|In| n29
  n72 -->|Depends on| n99
  n72 -->|Depends on| n21
  n72 -->|Depends on| n33
  n72 -->|Depends on| n28
  n72 -->|Depends on| n86
  n72 -->|Depends on| n138
  n72 -->|Depends on| n240
  n72 -->|Depends on| n255
  n73 -->|Verifies| n126
  n73 -->|Verifies| n310
  n73 -->|Verifies| n288
  n73 -->|In| n29
  n73 -->|Depends on| n126
  n73 -->|Depends on| n21
  n73 -->|Depends on| n33
  n73 -->|Depends on| n20
  n73 -->|Depends on| n18
  n73 -->|Depends on| n134
  n73 -->|Depends on| n86
  n73 -->|Depends on| n138
  n73 -->|Depends on| n240
  n74 -->|Verifies| n115
  n74 -->|In| n29
  n74 -->|Depends on| n115
  n74 -->|Depends on| n112
  n74 -->|Depends on| n138
  n74 -->|Depends on| n240
  n75 -->|Verifies| n101
  n75 -->|Verifies| n144
  n75 -->|In| n29
  n75 -->|Depends on| n101
  n75 -->|Depends on| n21
  n75 -->|Depends on| n33
  n75 -->|Depends on| n86
  n75 -->|Depends on| n80
  n75 -->|Depends on| n138
  n75 -->|Depends on| n240
  n77 -->|Verifies| n677
  n77 -->|In| n29
  n77 -->|Depends on| n677
  n77 -->|Depends on| n76
  n77 -->|Depends on| n138
  n77 -->|Depends on| n240
  n78 -->|Verifies| n100
  n78 -->|Verifies| n114
  n78 -->|Verifies| n108
  n78 -->|Verifies| n121
  n78 -->|In| n29
  n78 -->|Depends on| n100
  n78 -->|Depends on| n108
  n78 -->|Depends on| n114
  n78 -->|Depends on| n112
  n78 -->|Depends on| n21
  n78 -->|Depends on| n28
  n78 -->|Depends on| n138
  n78 -->|Depends on| n80
  n78 -->|Depends on| n230
  n78 -->|Depends on| n240
  n79 -->|Verifies| n109
  n79 -->|Verifies| n93
  n79 -->|Verifies| n124
  n79 -->|In| n29
  n79 -->|Depends on| n109
  n79 -->|Depends on| n21
  n79 -->|Depends on| n33
  n79 -->|Depends on| n20
  n79 -->|Depends on| n18
  n79 -->|Depends on| n136
  n79 -->|Depends on| n80
  n79 -->|Depends on| n138
  n79 -->|Depends on| n240
  n79 -->|Depends on| n141
  n79 -->|Depends on| n134
  n81 -->|Verifies| n109
  n81 -->|Verifies| n118
  n81 -->|Verifies| n124
  n81 -->|In| n29
  n81 -->|Depends on| n109
  n81 -->|Depends on| n21
  n81 -->|Depends on| n33
  n81 -->|Depends on| n20
  n81 -->|Depends on| n18
  n81 -->|Depends on| n134
  n81 -->|Depends on| n86
  n81 -->|Depends on| n80
  n81 -->|Depends on| n136
  n81 -->|Depends on| n197
  n81 -->|Depends on| n138
  n81 -->|Depends on| n240
  n81 -->|Depends on| n133
  n81 -->|Depends on| n141
  n82 -->|Verifies| n116
  n82 -->|Verifies| n178
  n82 -->|In| n29
  n82 -->|Depends on| n116
  n82 -->|Depends on| n8
  n82 -->|Depends on| n6
  n82 -->|Depends on| n28
  n82 -->|Depends on| n20
  n82 -->|Depends on| n18
  n82 -->|Depends on| n134
  n82 -->|Depends on| n138
  n82 -->|Depends on| n185
  n82 -->|Depends on| n51
  n82 -->|Depends on| n238
  n82 -->|Depends on| n240
  n83 -->|Verifies| n119
  n83 -->|Verifies| n289
  n83 -->|In| n29
  n83 -->|Depends on| n119
  n83 -->|Depends on| n21
  n83 -->|Depends on| n33
  n83 -->|Depends on| n138
  n83 -->|Depends on| n240
  n83 -->|Depends on| n133
  n83 -->|Depends on| n80
  n87 -->|Verifies| n123
  n87 -->|Verifies| n117
  n87 -->|Verifies| n104
  n87 -->|Verifies| n678
  n87 -->|Verifies| n105
  n87 -->|Verifies| n187
  n87 -->|Verifies| n680
  n87 -->|Verifies| n297
  n87 -->|Verifies| n168
  n87 -->|In| n29
  n87 -->|Depends on| n123
  n87 -->|Depends on| n117
  n87 -->|Depends on| n21
  n87 -->|Depends on| n33
  n87 -->|Depends on| n28
  n87 -->|Depends on| n20
  n87 -->|Depends on| n18
  n87 -->|Depends on| n7
  n87 -->|Depends on| n8
  n87 -->|Depends on| n164
  n87 -->|Depends on| n3
  n87 -->|Depends on| n231
  n87 -->|Depends on| n134
  n87 -->|Depends on| n683
  n87 -->|Depends on| n86
  n87 -->|Depends on| n80
  n87 -->|Depends on| n138
  n87 -->|Depends on| n240
  n88 -->|Verifies| n123
  n88 -->|Verifies| n187
  n88 -->|In| n29
  n88 -->|Depends on| n123
  n88 -->|Depends on| n21
  n88 -->|Depends on| n28
  n88 -->|Depends on| n20
  n88 -->|Depends on| n18
  n88 -->|Depends on| n7
  n88 -->|Depends on| n8
  n88 -->|Depends on| n164
  n88 -->|Depends on| n3
  n88 -->|Depends on| n187
  n88 -->|Depends on| n230
  n88 -->|Depends on| n134
  n88 -->|Depends on| n683
  n88 -->|Depends on| n86
  n88 -->|Depends on| n80
  n88 -->|Depends on| n138
  n88 -->|Depends on| n240
  n89 -->|Verifies| n706
  n89 -->|In| n29
  n89 -->|Depends on| n698
  n89 -->|Depends on| n705
  n89 -->|Depends on| n706
  n89 -->|Depends on| n90
  n89 -->|Depends on| n240
  n91 -->|Verifies| n95
  n91 -->|Verifies| n96
  n91 -->|Verifies| n286
  n91 -->|In| n29
  n91 -->|Depends on| n95
  n91 -->|Depends on| n33
  n91 -->|Depends on| n20
  n91 -->|Depends on| n18
  n91 -->|Depends on| n138
  n91 -->|Depends on| n51
  n91 -->|Depends on| n240
  n93 -->|Serves| n372
  n93 -->|Depends on| n193
  n93 -->|Depends on| n230
  n94 -->|Serves| n372
  n94 -->|Part of| n30
  n94 -->|Depends on| n112
  n94 -->|Depends on| n168
  n94 -->|Depends on| n138
  n94 -->|Depends on| n134
  n94 -->|Depends on| n196
  n94 -->|Depends on| n194
  n94 -->|Depends on| n283
  n94 -->|Depends on| n321
  n94 -->|Depends on| n139
  n94 -->|Depends on| n22
  n94 -->|Depends on| n7
  n94 -->|Depends on| n6
  n94 -->|Depends on| n8
  n94 -->|Depends on| n18
  n94 -->|Depends on| n9
  n94 -->|Depends on| n169
  n94 -->|Depends on| n27
  n94 -->|Depends on| n230
  n94 -->|Depends on| n229
  n94 -->|Depends on| n197
  n94 -->|Depends on| n198
  n94 -->|Depends on| n200
  n94 -->|Depends on| n199
  n94 -->|Depends on| n3
  n94 -->|Depends on| n183
  n94 -->|Depends on| n133
  n95 -->|Serves| n379
  n95 -->|Part of| n30
  n95 -->|Depends on| n112
  n95 -->|Depends on| n96
  n95 -->|Depends on| n0
  n95 -->|Depends on| n27
  n95 -->|Depends on| n230
  n96 -->|Serves| n379
  n96 -->|Depends on| n112
  n96 -->|Depends on| n179
  n96 -->|Depends on| n19
  n96 -->|Depends on| n185
  n96 -->|Depends on| n183
  n96 -->|Depends on| n134
  n96 -->|Depends on| n18
  n96 -->|Depends on| n230
  n96 -->|Depends on| n128
  n97 -->|Serves| n372
  n97 -->|Part of| n30
  n97 -->|Depends on| n112
  n97 -->|Depends on| n98
  n97 -->|Depends on| n8
  n97 -->|Depends on| n18
  n97 -->|Depends on| n27
  n97 -->|Depends on| n230
  n98 -->|Serves| n372
  n98 -->|Depends on| n112
  n98 -->|Depends on| n162
  n98 -->|Depends on| n230
  n99 -->|Serves| n379
  n99 -->|Part of| n30
  n99 -->|Depends on| n112
  n99 -->|Depends on| n17
  n99 -->|Depends on| n255
  n99 -->|Depends on| n134
  n99 -->|Depends on| n6
  n99 -->|Depends on| n8
  n99 -->|Depends on| n18
  n99 -->|Depends on| n263
  n99 -->|Depends on| n27
  n99 -->|Depends on| n230
  n100 -->|Serves| n372
  n100 -->|Part of| n30
  n100 -->|Depends on| n138
  n100 -->|Depends on| n112
  n100 -->|Depends on| n121
  n100 -->|Depends on| n164
  n100 -->|Depends on| n191
  n100 -->|Depends on| n98
  n100 -->|Depends on| n114
  n100 -->|Depends on| n8
  n100 -->|Depends on| n18
  n100 -->|Depends on| n20
  n100 -->|Depends on| n27
  n100 -->|Depends on| n230
  n100 -->|Depends on| n0
  n100 -->|Depends on| n115
  n100 -->|Depends on| n113
  n101 -->|Serves| n372
  n101 -->|Part of| n30
  n101 -->|Depends on| n112
  n101 -->|Depends on| n162
  n101 -->|Depends on| n98
  n101 -->|Depends on| n2
  n101 -->|Depends on| n144
  n101 -->|Depends on| n266
  n101 -->|Depends on| n143
  n101 -->|Depends on| n6
  n101 -->|Depends on| n8
  n101 -->|Depends on| n18
  n101 -->|Depends on| n27
  n101 -->|Depends on| n230
  n102 -->|Serves| n372
  n102 -->|Part of| n30
  n102 -->|Depends on| n112
  n102 -->|Depends on| n148
  n102 -->|Depends on| n27
  n102 -->|Depends on| n230
  n102 -->|Depends on| n93
  n103 -->|Serves| n681
  n103 -->|Depends on| n678
  n103 -->|Depends on| n6
  n103 -->|Depends on| n18
  n103 -->|Depends on| n230
  n104 -->|Serves| n681
  n104 -->|Depends on| n138
  n104 -->|Depends on| n678
  n104 -->|Depends on| n230
  n105 -->|Serves| n372
  n105 -->|Depends on| n93
  n105 -->|Depends on| n230
  n106 -->|Serves| n372
  n106 -->|Depends on| n32
  n107 -->|Serves| n372
  n107 -->|Part of| n30
  n107 -->|Depends on| n112
  n107 -->|Depends on| n106
  n107 -->|Depends on| n6
  n107 -->|Depends on| n8
  n107 -->|Depends on| n18
  n107 -->|Depends on| n27
  n107 -->|Depends on| n138
  n107 -->|Depends on| n230
  n108 -->|Serves| n372
  n108 -->|Part of| n30
  n108 -->|Depends on| n112
  n108 -->|Depends on| n114
  n108 -->|Depends on| n191
  n108 -->|Depends on| n27
  n108 -->|Depends on| n230
  n109 -->|Serves| n379
  n109 -->|Part of| n30
  n109 -->|Depends on| n112
  n109 -->|Depends on| n134
  n109 -->|Depends on| n183
  n109 -->|Depends on| n19
  n109 -->|Depends on| n136
  n109 -->|Depends on| n197
  n109 -->|Depends on| n6
  n109 -->|Depends on| n8
  n109 -->|Depends on| n18
  n109 -->|Depends on| n27
  n109 -->|Depends on| n230
  n109 -->|Depends on| n20
  n109 -->|Depends on| n138
  n109 -->|Depends on| n118
  n109 -->|Depends on| n133
  n109 -->|Depends on| n93
  n109 -->|Depends on| n114
  n109 -->|Depends on| n124
  n109 -->|Depends on| n168
  n110 -->|Serves| n372
  n110 -->|Part of| n30
  n110 -->|Depends on| n112
  n110 -->|Depends on| n4
  n110 -->|Depends on| n27
  n111 -->|Serves| n380
  n111 -->|Applied by| n110
  n111 -->|Applied by| n171
  n111 -->|Applied by| n671
  n111 -->|Applied by| n672
  n112 -->|Serves| n372
  n112 -->|Depends on| n138
  n112 -->|Depends on| n164
  n112 -->|Depends on| n163
  n112 -->|Depends on| n176
  n112 -->|Depends on| n191
  n112 -->|Depends on| n178
  n112 -->|Depends on| n27
  n112 -->|Depends on| n20
  n112 -->|Depends on| n3
  n112 -->|Depends on| n377
  n112 -->|Depends on| n230
  n112 -->|Depends on| n134
  n112 -->|Depends on| n185
  n112 -->|Depends on| n114
  n112 -->|Depends on| n132
  n112 -->|Depends on| n179
  n112 -->|Depends on| n18
  n112 -->|Depends on| n6
  n112 -->|Depends on| n698
  n112 -->|Depends on| n181
  n112 -->|Depends on| n166
  n112 -->|Depends on| n171
  n112 -->|Depends on| n192
  n112 -->|Depends on| n183
  n113 -->|Serves| n372
  n113 -->|Depends on| n96
  n113 -->|Depends on| n104
  n113 -->|Depends on| n103
  n113 -->|Depends on| n678
  n113 -->|Depends on| n671
  n113 -->|Depends on| n105
  n113 -->|Depends on| n18
  n114 -->|Serves| n372
  n114 -->|Depends on| n193
  n114 -->|Depends on| n230
  n115 -->|Serves| n372
  n115 -->|Depends on| n268
  n115 -->|Depends on| n98
  n115 -->|Depends on| n162
  n115 -->|Depends on| n2
  n115 -->|Depends on| n144
  n115 -->|Depends on| n266
  n115 -->|Depends on| n18
  n115 -->|Depends on| n230
  n116 -->|Serves| n379
  n116 -->|Part of| n30
  n116 -->|Depends on| n112
  n116 -->|Depends on| n178
  n116 -->|Depends on| n8
  n116 -->|Depends on| n27
  n116 -->|Depends on| n230
  n117 -->|Serves| n681
  n117 -->|Part of| n30
  n117 -->|Depends on| n138
  n117 -->|Depends on| n112
  n117 -->|Depends on| n104
  n117 -->|Depends on| n678
  n117 -->|Depends on| n105
  n117 -->|Depends on| n8
  n117 -->|Depends on| n18
  n117 -->|Depends on| n27
  n117 -->|Depends on| n230
  n118 -->|Serves| n379
  n119 -->|Serves| n379
  n119 -->|Part of| n30
  n119 -->|Depends on| n112
  n119 -->|Depends on| n134
  n119 -->|Depends on| n183
  n119 -->|Depends on| n133
  n119 -->|Depends on| n6
  n119 -->|Depends on| n7
  n119 -->|Depends on| n18
  n119 -->|Depends on| n27
  n119 -->|Depends on| n230
  n120 -->|Serves| n379
  n120 -->|Part of| n30
  n120 -->|Depends on| n112
  n120 -->|Depends on| n134
  n120 -->|Depends on| n183
  n120 -->|Depends on| n179
  n120 -->|Depends on| n227
  n120 -->|Depends on| n226
  n120 -->|Depends on| n200
  n120 -->|Depends on| n199
  n120 -->|Depends on| n6
  n120 -->|Depends on| n8
  n120 -->|Depends on| n7
  n120 -->|Depends on| n18
  n120 -->|Depends on| n9
  n120 -->|Depends on| n169
  n120 -->|Depends on| n3
  n120 -->|Depends on| n27
  n120 -->|Depends on| n230
  n120 -->|Depends on| n229
  n120 -->|Depends on| n201
  n120 -->|Depends on| n123
  n120 -->|Depends on| n138
  n121 -->|Serves| n372
  n121 -->|Depends on| n112
  n121 -->|Depends on| n191
  n121 -->|Depends on| n27
  n122 -->|Serves| n372
  n122 -->|Part of| n30
  n122 -->|Depends on| n97
  n122 -->|Depends on| n20
  n123 -->|Serves| n681
  n123 -->|Part of| n30
  n123 -->|Depends on| n138
  n123 -->|Depends on| n112
  n123 -->|Depends on| n101
  n123 -->|Depends on| n162
  n123 -->|Depends on| n98
  n123 -->|Depends on| n678
  n123 -->|Depends on| n105
  n123 -->|Depends on| n680
  n123 -->|Depends on| n681
  n123 -->|Depends on| n2
  n123 -->|Depends on| n144
  n123 -->|Depends on| n676
  n123 -->|Depends on| n20
  n123 -->|Depends on| n114
  n123 -->|Depends on| n6
  n123 -->|Depends on| n8
  n123 -->|Depends on| n18
  n123 -->|Depends on| n27
  n123 -->|Depends on| n168
  n123 -->|Depends on| n230
  n123 -->|Depends on| n115
  n123 -->|Depends on| n698
  n123 -->|Depends on| n677
  n123 -->|Depends on| n113
  n123 -->|Depends on| n0
  n124 -->|Serves| n379
  n124 -->|Depends on| n141
  n124 -->|Depends on| n136
  n124 -->|Depends on| n134
  n124 -->|Depends on| n183
  n124 -->|Depends on| n118
  n124 -->|Depends on| n6
  n124 -->|Depends on| n18
  n124 -->|Depends on| n230
  n125 -->|Serves| n372
  n125 -->|Part of| n30
  n125 -->|Depends on| n112
  n125 -->|Depends on| n164
  n125 -->|Depends on| n191
  n125 -->|Depends on| n176
  n125 -->|Depends on| n27
  n125 -->|Depends on| n230
  n126 -->|Serves| n379
  n126 -->|Part of| n30
  n126 -->|Depends on| n112
  n126 -->|Depends on| n6
  n126 -->|Depends on| n8
  n126 -->|Depends on| n18
  n126 -->|Depends on| n263
  n126 -->|Depends on| n20
  n126 -->|Depends on| n138
  n126 -->|Depends on| n27
  n126 -->|Depends on| n230
  n127 -->|Serves| n379
  n127 -->|Part of| n30
  n127 -->|Depends on| n112
  n127 -->|Depends on| n134
  n127 -->|Depends on| n183
  n127 -->|Depends on| n6
  n127 -->|Depends on| n8
  n127 -->|Depends on| n133
  n127 -->|Depends on| n19
  n127 -->|Depends on| n197
  n127 -->|Depends on| n18
  n127 -->|Depends on| n16
  n127 -->|Depends on| n254
  n127 -->|Depends on| n27
  n127 -->|Depends on| n230
  n127 -->|Depends on| n20
  n127 -->|Depends on| n138
  n127 -->|Depends on| n190
  n144 -->|Serves| n372
  n144 -->|Depends on| n14
  n144 -->|Depends on| n142
  n145 -->|Serves| n372
  n145 -->|Depends on| n230
  n146 -->|Implements| n148
  n146 -->|Depends on| n3
  n146 -->|Depends on| n145
  n146 -->|Depends on| n230
  n149 -->|Chooses| n146
  n149 -->|Chooses| n150
  n149 -->|Chooses| n157
  n149 -->|Chooses| n152
  n149 -->|Chooses| n154
  n149 -->|Chooses| n155
  n149 -->|Chooses| n156
  n149 -->|Chooses| n153
  n149 -->|Chooses| n151
  n149 -->|In| n13
  n149 -->|In| n29
  n150 -->|Implements| n148
  n150 -->|Depends on| n7
  n150 -->|Depends on| n6
  n150 -->|Depends on| n8
  n150 -->|Depends on| n18
  n150 -->|Depends on| n147
  n150 -->|Depends on| n145
  n150 -->|Depends on| n230
  n151 -->|Implements| n148
  n151 -->|Depends on| n7
  n151 -->|Depends on| n6
  n151 -->|Depends on| n8
  n151 -->|Depends on| n16
  n151 -->|Depends on| n134
  n151 -->|Depends on| n18
  n151 -->|Depends on| n145
  n151 -->|Depends on| n230
  n152 -->|Implements| n148
  n152 -->|Depends on| n7
  n152 -->|Depends on| n8
  n152 -->|Depends on| n22
  n152 -->|Depends on| n18
  n152 -->|Depends on| n147
  n152 -->|Depends on| n145
  n152 -->|Depends on| n230
  n153 -->|Implements| n148
  n153 -->|Depends on| n17
  n153 -->|Depends on| n20
  n153 -->|Depends on| n145
  n153 -->|Depends on| n230
  n154 -->|Implements| n148
  n154 -->|Depends on| n7
  n154 -->|Depends on| n8
  n154 -->|Depends on| n11
  n154 -->|Depends on| n18
  n154 -->|Depends on| n147
  n154 -->|Depends on| n145
  n154 -->|Depends on| n230
  n155 -->|Implements| n148
  n155 -->|Depends on| n145
  n155 -->|Depends on| n230
  n156 -->|Implements| n148
  n156 -->|Depends on| n3
  n156 -->|Depends on| n147
  n156 -->|Depends on| n145
  n156 -->|Depends on| n230
  n157 -->|Implements| n148
  n157 -->|Depends on| n7
  n157 -->|Depends on| n8
  n157 -->|Depends on| n20
  n157 -->|Depends on| n18
  n157 -->|Depends on| n147
  n157 -->|Depends on| n145
  n157 -->|Depends on| n230
  n158 -->|In| n13
  n158 -->|In| n25
  n158 -->|In| n29
  n158 -->|In| n1
  n158 -->|Serves| n379
  n160 -->|Serves| n379
  n160 -->|Applied by| n158
  n160 -->|Applied by| n236
  n161 -->|Serves| n379
  n162 -->|Serves| n372
  n162 -->|Depends on| n138
  n162 -->|Depends on| n134
  n162 -->|Depends on| n18
  n162 -->|Depends on| n193
  n162 -->|Depends on| n19
  n162 -->|Depends on| n201
  n162 -->|Depends on| n231
  n162 -->|Depends on| n133
  n163 -->|Serves| n372
  n163 -->|Depends on| n129
  n163 -->|Depends on| n182
  n163 -->|Depends on| n185
  n163 -->|Depends on| n19
  n163 -->|Depends on| n134
  n163 -->|Depends on| n241
  n163 -->|Depends on| n187
  n163 -->|Depends on| n138
  n164 -->|Serves| n372
  n164 -->|Depends on| n134
  n164 -->|Depends on| n377
  n164 -->|Depends on| n165
  n164 -->|Depends on| n185
  n164 -->|Depends on| n182
  n164 -->|Depends on| n14
  n164 -->|Depends on| n6
  n164 -->|Depends on| n18
  n164 -->|Depends on| n188
  n164 -->|Depends on| n183
  n164 -->|Depends on| n173
  n164 -->|Depends on| n193
  n164 -->|Depends on| n201
  n164 -->|Depends on| n19
  n164 -->|Depends on| n231
  n164 -->|Depends on| n170
  n164 -->|Depends on| n168
  n164 -->|Depends on| n11
  n164 -->|Depends on| n174
  n164 -->|Depends on| n689
  n164 -->|Depends on| n688
  n164 -->|Depends on| n691
  n164 -->|Depends on| n34
  n164 -->|Depends on| n35
  n164 -->|Depends on| n4
  n165 -->|Serves| n372
  n166 -->|Serves| n372
  n166 -->|Depends on| n138
  n166 -->|Depends on| n186
  n166 -->|Depends on| n3
  n166 -->|Depends on| n238
  n168 -->|Serves| n372
  n168 -->|Depends on| n134
  n168 -->|Depends on| n196
  n168 -->|Depends on| n183
  n168 -->|Depends on| n6
  n168 -->|Depends on| n18
  n168 -->|Depends on| n9
  n168 -->|Depends on| n169
  n170 -->|Serves| n372
  n171 -->|Serves| n372
  n171 -->|Depends on| n138
  n171 -->|Depends on| n186
  n171 -->|Depends on| n238
  n172 -->|Serves| n372
  n173 -->|Serves| n372
  n173 -->|Depends on| n19
  n173 -->|Depends on| n231
  n173 -->|Depends on| n182
  n173 -->|Depends on| n185
  n173 -->|Depends on| n159
  n173 -->|Depends on| n172
  n173 -->|Depends on| n381
  n173 -->|Depends on| n134
  n173 -->|Depends on| n263
  n173 -->|Depends on| n161
  n173 -->|Depends on| n170
  n174 -->|Serves| n372
  n174 -->|Depends on| n377
  n174 -->|Depends on| n231
  n176 -->|Serves| n372
  n176 -->|Depends on| n10
  n176 -->|Depends on| n201
  n176 -->|Depends on| n135
  n176 -->|Depends on| n134
  n176 -->|Depends on| n374
  n176 -->|Depends on| n371
  n176 -->|Depends on| n172
  n176 -->|Depends on| n375
  n176 -->|Depends on| n376
  n176 -->|Depends on| n185
  n176 -->|Depends on| n6
  n176 -->|Depends on| n18
  n176 -->|Depends on| n183
  n176 -->|Depends on| n173
  n176 -->|Depends on| n19
  n176 -->|Depends on| n133
  n176 -->|Depends on| n237
  n176 -->|Depends on| n209
  n176 -->|Depends on| n203
  n176 -->|Depends on| n205
  n176 -->|Depends on| n213
  n176 -->|Depends on| n222
  n176 -->|Depends on| n219
  n176 -->|Depends on| n217
  n176 -->|Depends on| n207
  n177 -->|Serves| n221
  n177 -->|Applied by| n176
  n177 -->|Applied by| n191
  n178 -->|Serves| n379
  n178 -->|Depends on| n134
  n178 -->|Depends on| n185
  n178 -->|Depends on| n6
  n178 -->|Depends on| n18
  n178 -->|Depends on| n19
  n178 -->|Depends on| n238
  n179 -->|Serves| n379
  n179 -->|Depends on| n182
  n179 -->|Depends on| n19
  n179 -->|Depends on| n238
  n181 -->|Serves| n372
  n181 -->|Depends on| n134
  n181 -->|Depends on| n370
  n181 -->|Depends on| n180
  n181 -->|Depends on| n3
  n181 -->|Depends on| n179
  n181 -->|Depends on| n191
  n181 -->|Depends on| n236
  n182 -->|Serves| n372
  n182 -->|Depends on| n687
  n183 -->|Serves| n372
  n183 -->|Depends on| n134
  n183 -->|Depends on| n6
  n183 -->|Depends on| n18
  n183 -->|Depends on| n197
  n183 -->|Depends on| n19
  n183 -->|Depends on| n133
  n184 -->|Serves| n372
  n184 -->|Implements| n11
  n184 -->|Depends on| n6
  n184 -->|Depends on| n18
  n184 -->|Depends on| n9
  n184 -->|Depends on| n175
  n184 -->|Depends on| n24
  n185 -->|Serves| n372
  n185 -->|Depends on| n224
  n186 -->|Serves| n372
  n186 -->|Depends on| n20
  n187 -->|Serves| n372
  n187 -->|Depends on| n230
  n188 -->|Serves| n372
  n188 -->|Depends on| n185
  n188 -->|Depends on| n190
  n188 -->|Depends on| n32
  n188 -->|Depends on| n31
  n188 -->|Depends on| n10
  n188 -->|Depends on| n24
  n188 -->|Depends on| n9
  n188 -->|Depends on| n18
  n188 -->|Depends on| n182
  n188 -->|Depends on| n130
  n188 -->|Depends on| n231
  n188 -->|Depends on| n135
  n188 -->|Depends on| n19
  n189 -->|Serves| n379
  n189 -->|Applied by| n173
  n189 -->|Applied by| n191
  n191 -->|Serves| n372
  n191 -->|Depends on| n201
  n191 -->|Depends on| n129
  n191 -->|Depends on| n140
  n191 -->|Depends on| n134
  n191 -->|Depends on| n14
  n191 -->|Depends on| n6
  n191 -->|Depends on| n18
  n191 -->|Depends on| n19
  n191 -->|Depends on| n183
  n191 -->|Depends on| n238
  n191 -->|Depends on| n241
  n191 -->|Depends on| n211
  n191 -->|Depends on| n203
  n191 -->|Depends on| n219
  n191 -->|Depends on| n215
  n192 -->|Serves| n372
  n192 -->|Depends on| n6
  n192 -->|Depends on| n18
  n192 -->|Depends on| n134
  n192 -->|Depends on| n183
  n192 -->|Depends on| n167
  n193 -->|Serves| n372
  n193 -->|Depends on| n137
  n193 -->|Depends on| n134
  n193 -->|Depends on| n18
  n193 -->|Depends on| n19
  n193 -->|Depends on| n201
  n193 -->|Depends on| n231
  n194 -->|Refines| n372
  n195 -->|Accepts| n194
  n199 -->|Serves| n372
  n199 -->|Depends on| n200
  n201 -->|Serves| n372
  n201 -->|Depends on| n698
  n201 -->|Depends on| n690
  n201 -->|Depends on| n712
  n201 -->|Depends on| n705
  n201 -->|Depends on| n708
  n201 -->|Depends on| n710
  n201 -->|Depends on| n706
  n201 -->|Depends on| n14
  n201 -->|Depends on| n6
  n201 -->|Depends on| n18
  n201 -->|Depends on| n233
  n202 -->|Serves| n372
  n202 -->|Applied by| n201
  n203 -->|Refines| n221
  n204 -->|Accepts| n203
  n205 -->|Refines| n221
  n206 -->|Accepts| n205
  n207 -->|Refines| n221
  n208 -->|Accepts| n207
  n209 -->|Refines| n221
  n210 -->|Accepts| n209
  n211 -->|Refines| n221
  n212 -->|Accepts| n211
  n213 -->|Refines| n221
  n214 -->|Accepts| n213
  n215 -->|Refines| n221
  n216 -->|Accepts| n215
  n217 -->|Refines| n219
  n217 -->|Depends on| n219
  n218 -->|Accepts| n217
  n219 -->|Refines| n221
  n220 -->|Accepts| n219
  n222 -->|Refines| n221
  n223 -->|Accepts| n222
  n224 -->|Refines| n382
  n225 -->|Accepts| n224
  n227 -->|Refines| n382
  n228 -->|Accepts| n227
  n229 -->|Written in| n236
  n229 -->|Depends on| n236
  n230 -->|Written in| n236
  n230 -->|Depends on| n236
  n231 -->|Written in| n236
  n231 -->|Depends on| n236
  n232 -->|Serves| n379
  n232 -->|Applied by| n231
  n232 -->|Applied by| n241
  n232 -->|Applied by| n230
  n232 -->|Applied by| n240
  n232 -->|Applied by| n229
  n233 -->|Written in| n236
  n234 -->|Written in| n236
  n235 -->|Written in| n236
  n237 -->|Written in| n236
  n238 -->|Written in| n236
  n239 -->|Written in| n236
  n240 -->|Written in| n236
  n240 -->|Depends on| n236
  n241 -->|Written in| n236
  n241 -->|Depends on| n236
  n242 -->|Written in| n236
  n244 -->|Serves| n379
  n246 -->|Serves| n379
  n248 -->|Serves| n379
  n251 -->|Serves| n379
  n252 -->|Serves| n379
  n254 -->|Serves| n379
  n256 -->|Serves| n379
  n257 -->|Serves| n379
  n258 -->|Serves| n379
  n263 -->|Serves| n379
  n267 -->|In| n13
  n267 -->|In| n29
  n267 -->|Serves| n373
  n269 -->|Serves| n372
  n269 -->|Applied by| n267
  n270 -->|Chooses| n286
  n270 -->|In| n13
  n270 -->|In| n29
  n270 -->|Serves| n373
  n271 -->|Implements| n31
  n271 -->|Uses| n262
  n271 -->|Uses| n253
  n271 -->|Depends on| n182
  n271 -->|Depends on| n18
  n272 -->|Implements| n31
  n272 -->|Depends on| n32
  n272 -->|Depends on| n182
  n273 -->|Chooses| n312
  n273 -->|In| n13
  n273 -->|In| n29
  n273 -->|Serves| n373
  n274 -->|Implements| n6
  n275 -->|Implements| n7
  n276 -->|Implements| n8
  n277 -->|Chooses| n288
  n277 -->|Chooses| n289
  n277 -->|In| n13
  n277 -->|In| n29
  n279 -->|Chooses| n323
  n279 -->|In| n13
  n279 -->|In| n29
  n279 -->|Serves| n373
  n280 -->|Implements| n2
  n280 -->|Uses| n247
  n281 -->|Chooses| n280
  n281 -->|In| n13
  n281 -->|In| n29
  n281 -->|Serves| n373
  n282 -->|Implements| n20
  n282 -->|Implements| n22
  n282 -->|Implements| n21
  n282 -->|Depends on| n283
  n282 -->|Depends on| n18
  n282 -->|Depends on| n138
  n282 -->|Depends on| n239
  n284 -->|Chooses| n293
  n284 -->|Chooses| n304
  n284 -->|In| n29
  n284 -->|Serves| n373
  n285 -->|Chooses| n295
  n285 -->|Chooses| n319
  n285 -->|Chooses| n305
  n285 -->|Chooses| n282
  n285 -->|In| n29
  n285 -->|Serves| n373
  n286 -->|Implements| n0
  n286 -->|Depends on| n6
  n286 -->|Depends on| n8
  n288 -->|Implements| n309
  n288 -->|Depends on| n7
  n288 -->|Depends on| n8
  n288 -->|Depends on| n6
  n288 -->|Depends on| n18
  n289 -->|Implements| n309
  n289 -->|Depends on| n7
  n289 -->|Depends on| n8
  n289 -->|Depends on| n6
  n289 -->|Depends on| n18
  n289 -->|Depends on| n290
  n289 -->|Depends on| n134
  n291 -->|Chooses| n329
  n291 -->|In| n13
  n291 -->|In| n29
  n292 -->|Serves| n373
  n292 -->|Applied by| n329
  n292 -->|Applied by| n291
  n293 -->|Implements| n6
  n293 -->|Implements| n8
  n293 -->|Implements| n7
  n293 -->|Implements| n33
  n293 -->|Depends on| n18
  n293 -->|Depends on| n294
  n293 -->|Depends on| n239
  n295 -->|Implements| n27
  n295 -->|Implements| n28
  n295 -->|Depends on| n287
  n295 -->|Depends on| n239
  n296 -->|Implements| n5
  n296 -->|Depends on| n27
  n296 -->|Depends on| n138
  n296 -->|Depends on| n132
  n296 -->|Depends on| n239
  n297 -->|Implements| n9
  n298 -->|Chooses| n274
  n298 -->|Chooses| n276
  n298 -->|Chooses| n275
  n298 -->|Chooses| n301
  n298 -->|Chooses| n302
  n298 -->|Chooses| n303
  n298 -->|Chooses| n320
  n298 -->|Chooses| n307
  n298 -->|Chooses| n306
  n298 -->|In| n13
  n298 -->|Serves| n373
  n299 -->|Implements| n18
  n300 -->|Chooses| n299
  n300 -->|Chooses| n297
  n300 -->|Chooses| n296
  n300 -->|Chooses| n313
  n300 -->|In| n13
  n300 -->|In| n29
  n300 -->|Serves| n373
  n301 -->|Implements| n20
  n301 -->|Depends on| n328
  n301 -->|Depends on| n139
  n302 -->|Implements| n22
  n302 -->|Depends on| n328
  n303 -->|Implements| n27
  n303 -->|Depends on| n239
  n304 -->|Implements| n16
  n304 -->|Depends on| n8
  n304 -->|Depends on| n18
  n304 -->|Depends on| n134
  n304 -->|Depends on| n254
  n305 -->|Implements| n17
  n306 -->|Implements| n16
  n307 -->|Implements| n17
  n308 -->|Serves| n373
  n308 -->|Applied by| n309
  n308 -->|Applied by| n277
  n308 -->|Applied by| n310
  n310 -->|Depends on| n309
  n311 -->|Chooses| n310
  n311 -->|In| n13
  n311 -->|In| n29
  n311 -->|Serves| n373
  n312 -->|Implements| n32
  n312 -->|Uses| n261
  n312 -->|Uses| n253
  n313 -->|Implements| n10
  n314 -->|Chooses| n184
  n314 -->|In| n13
  n314 -->|In| n29
  n314 -->|Serves| n373
  n315 -->|Implements| n24
  n316 -->|Chooses| n315
  n316 -->|In| n29
  n316 -->|Serves| n373
  n317 -->|Chooses| n318
  n317 -->|In| n13
  n317 -->|Serves| n373
  n318 -->|Implements| n24
  n318 -->|Depends on| n134
  n318 -->|Depends on| n278
  n318 -->|Depends on| n168
  n318 -->|Depends on| n175
  n319 -->|Implements| n3
  n319 -->|Depends on| n321
  n319 -->|Depends on| n322
  n320 -->|Implements| n3
  n320 -->|Depends on| n139
  n323 -->|Implements| n19
  n323 -->|Depends on| n278
  n324 -->|Chooses| n330
  n324 -->|In| n13
  n324 -->|In| n29
  n324 -->|Serves| n373
  n325 -->|Implements| n14
  n325 -->|Uses| n259
  n325 -->|Depends on| n19
  n325 -->|Depends on| n133
  n326 -->|Chooses| n325
  n326 -->|In| n13
  n326 -->|In| n29
  n326 -->|Serves| n373
  n327 -->|Chooses| n271
  n327 -->|In| n13
  n327 -->|In| n29
  n327 -->|Serves| n373
  n329 -->|Implements| n4
  n329 -->|Depends on| n684
  n329 -->|Depends on| n685
  n330 -->|Implements| n26
  n330 -->|Uses| n264
  n330 -->|Uses| n260
  n330 -->|Uses| n250
  n330 -->|Uses| n245
  n330 -->|Uses| n243
  n330 -->|Uses| n265
  n330 -->|Depends on| n239
  n331 -->|Serves| n372
  n331 -->|Applied by| n164
  n331 -->|Applied by| n109
  n332 -->|Serves| n379
  n332 -->|Applied by| n270
  n333 -->|Serves| n379
  n333 -->|Applied by| n164
  n333 -->|Applied by| n176
  n334 -->|Serves| n382
  n334 -->|Applied by| n597
  n334 -->|Applied by| n598
  n335 -->|Serves| n379
  n335 -->|Applied by| n170
  n335 -->|Applied by| n173
  n336 -->|Serves| n372
  n336 -->|Applied by| n101
  n336 -->|Applied by| n143
  n337 -->|Serves| n372
  n337 -->|Applied by| n30
  n337 -->|Applied by| n23
  n337 -->|Applied by| n15
  n337 -->|Applied by| n12
  n338 -->|Serves| n382
  n338 -->|Applied by| n598
  n338 -->|Applied by| n697
  n339 -->|Serves| n380
  n340 -->|Serves| n379
  n340 -->|Applied by| n164
  n340 -->|Applied by| n698
  n341 -->|Serves| n372
  n341 -->|Applied by| n675
  n341 -->|Applied by| n679
  n341 -->|Applied by| n669
  n341 -->|Applied by| n670
  n341 -->|Applied by| n673
  n341 -->|Applied by| n674
  n342 -->|Serves| n372
  n342 -->|Applied by| n94
  n342 -->|Applied by| n194
  n342 -->|Applied by| n573
  n342 -->|Applied by| n570
  n343 -->|Serves| n372
  n343 -->|Applied by| n188
  n343 -->|Applied by| n32
  n343 -->|Applied by| n130
  n344 -->|Serves| n372
  n344 -->|Applied by| n164
  n344 -->|Applied by| n163
  n345 -->|Serves| n379
  n345 -->|Applied by| n178
  n345 -->|Applied by| n116
  n346 -->|Serves| n379
  n346 -->|Applied by| n164
  n346 -->|Applied by| n163
  n346 -->|Applied by| n181
  n346 -->|Applied by| n188
  n346 -->|Applied by| n176
  n347 -->|Serves| n382
  n347 -->|Applied by| n183
  n347 -->|Applied by| n164
  n347 -->|Applied by| n163
  n347 -->|Applied by| n185
  n347 -->|Applied by| n224
  n347 -->|Applied by| n94
  n348 -->|Serves| n382
  n348 -->|Applied by| n183
  n348 -->|Applied by| n176
  n348 -->|Applied by| n127
  n348 -->|Applied by| n120
  n348 -->|Applied by| n227
  n348 -->|Applied by| n226
  n349 -->|Serves| n372
  n349 -->|Applied by| n149
  n349 -->|Applied by| n668
  n350 -->|Serves| n379
  n350 -->|Applied by| n690
  n350 -->|Applied by| n201
  n350 -->|Applied by| n164
  n350 -->|Applied by| n12
  n350 -->|Applied by| n15
  n351 -->|Serves| n372
  n351 -->|Applied by| n176
  n351 -->|Applied by| n164
  n351 -->|Applied by| n183
  n352 -->|Serves| n379
  n352 -->|Applied by| n164
  n352 -->|Applied by| n698
  n353 -->|Serves| n379
  n353 -->|Applied by| n179
  n353 -->|Applied by| n162
  n354 -->|Serves| n372
  n354 -->|Applied by| n163
  n354 -->|Applied by| n173
  n354 -->|Applied by| n191
  n354 -->|Applied by| n23
  n355 -->|Serves| n382
  n355 -->|Applied by| n183
  n355 -->|Applied by| n127
  n355 -->|Applied by| n310
  n355 -->|Applied by| n311
  n355 -->|Applied by| n94
  n355 -->|Applied by| n176
  n355 -->|Applied by| n109
  n356 -->|Serves| n372
  n356 -->|Applied by| n284
  n356 -->|Applied by| n651
  n356 -->|Applied by| n636
  n356 -->|Applied by| n582
  n357 -->|Serves| n372
  n357 -->|Applied by| n19
  n357 -->|Applied by| n135
  n357 -->|Applied by| n131
  n357 -->|Applied by| n176
  n358 -->|Serves| n372
  n358 -->|Applied by| n173
  n358 -->|Applied by| n164
  n359 -->|Serves| n372
  n359 -->|Applied by| n314
  n359 -->|Applied by| n317
  n359 -->|Applied by| n316
  n360 -->|Serves| n372
  n360 -->|Applied by| n193
  n360 -->|Applied by| n173
  n360 -->|Applied by| n164
  n361 -->|Serves| n382
  n361 -->|Applied by| n652
  n361 -->|Applied by| n649
  n361 -->|Applied by| n593
  n361 -->|Applied by| n592
  n362 -->|Serves| n372
  n362 -->|Applied by| n123
  n362 -->|Applied by| n117
  n362 -->|Applied by| n678
  n362 -->|Applied by| n683
  n362 -->|Applied by| n681
  n362 -->|Applied by| n622
  n362 -->|Applied by| n595
  n363 -->|Serves| n373
  n363 -->|Applied by| n300
  n363 -->|Applied by| n298
  n363 -->|Applied by| n285
  n363 -->|Applied by| n281
  n363 -->|Applied by| n324
  n363 -->|Applied by| n326
  n363 -->|Applied by| n273
  n363 -->|Applied by| n279
  n363 -->|Applied by| n548
  n363 -->|Applied by| n549
  n363 -->|Applied by| n555
  n363 -->|Applied by| n554
  n363 -->|Applied by| n552
  n363 -->|Applied by| n551
  n364 -->|Serves| n372
  n364 -->|Applied by| n94
  n364 -->|Applied by| n194
  n364 -->|Applied by| n563
  n364 -->|Applied by| n573
  n364 -->|Applied by| n579
  n365 -->|Serves| n373
  n365 -->|Applied by| n31
  n365 -->|Applied by| n272
  n365 -->|Applied by| n271
  n365 -->|Applied by| n327
  n365 -->|Applied by| n262
  n366 -->|Serves| n372
  n366 -->|Applied by| n164
  n366 -->|Applied by| n193
  n367 -->|Serves| n372
  n367 -->|Applied by| n176
  n367 -->|Applied by| n579
  n368 -->|Serves| n372
  n368 -->|Applied by| n176
  n368 -->|Applied by| n191
  n368 -->|Applied by| n183
  n369 -->|Serves| n379
  n369 -->|Applied by| n698
  n369 -->|Applied by| n690
  n369 -->|Applied by| n231
  n369 -->|Applied by| n233
  n369 -->|Applied by| n237
  n369 -->|Applied by| n241
  n369 -->|Applied by| n238
  n369 -->|Applied by| n230
  n369 -->|Applied by| n229
  n369 -->|Applied by| n239
  n369 -->|Applied by| n240
  n377 -->|Refines| n372
  n378 -->|Accepts| n377
  n383 -->|Releases| n30
  n384 -->|Releases| n30
  n384 -->|Assembled by| n536
  n385 -->|Releases| n30
  n385 -->|Assembled by| n546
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
  n440 -->|Assembled by| n438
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
  n449 -->|Assembled by| n448
  n450 -->|Releases| n30
  n450 -->|Assembled by| n439
  n451 -->|Releases| n30
  n451 -->|Assembled by| n449
  n452 -->|Releases| n30
  n452 -->|Assembled by| n451
  n453 -->|Releases| n30
  n453 -->|Assembled by| n452
  n454 -->|Releases| n30
  n454 -->|Assembled by| n453
  n455 -->|Releases| n30
  n455 -->|Assembled by| n454
  n456 -->|Releases| n30
  n456 -->|Assembled by| n450
  n457 -->|Releases| n30
  n457 -->|Assembled by| n456
  n458 -->|Releases| n30
  n458 -->|Assembled by| n457
  n459 -->|Releases| n30
  n459 -->|Assembled by| n383
  n460 -->|Releases| n30
  n460 -->|Assembled by| n458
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
  n469 -->|Assembled by| n468
  n470 -->|Releases| n30
  n470 -->|Assembled by| n459
  n471 -->|Releases| n30
  n471 -->|Assembled by| n469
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
  n480 -->|Assembled by| n479
  n481 -->|Releases| n30
  n481 -->|Assembled by| n470
  n482 -->|Releases| n30
  n482 -->|Assembled by| n480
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
  n491 -->|Assembled by| n490
  n492 -->|Releases| n30
  n492 -->|Assembled by| n481
  n493 -->|Releases| n30
  n493 -->|Assembled by| n491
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
  n502 -->|Assembled by| n501
  n503 -->|Releases| n30
  n503 -->|Assembled by| n492
  n504 -->|Releases| n30
  n504 -->|Assembled by| n502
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
  n513 -->|Assembled by| n512
  n514 -->|Releases| n30
  n514 -->|Assembled by| n503
  n515 -->|Releases| n30
  n515 -->|Assembled by| n513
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
  n524 -->|Assembled by| n523
  n525 -->|Releases| n30
  n525 -->|Assembled by| n514
  n526 -->|Releases| n30
  n526 -->|Assembled by| n524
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
  n535 -->|Releases| n30
  n535 -->|Assembled by| n534
  n536 -->|Releases| n30
  n536 -->|Assembled by| n525
  n537 -->|Releases| n30
  n537 -->|Assembled by| n535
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
  n545 -->|Releases| n30
  n545 -->|Assembled by| n544
  n546 -->|Releases| n30
  n546 -->|Assembled by| n545
  n547 -->|In| n29
  n547 -->|Serves| n373
  n548 -->|In| n13
  n548 -->|In| n29
  n548 -->|Serves| n373
  n549 -->|In| n13
  n549 -->|In| n29
  n549 -->|Serves| n373
  n550 -->|Serves| n372
  n550 -->|Applied by| n23
  n551 -->|In| n13
  n551 -->|In| n29
  n551 -->|Serves| n373
  n552 -->|In| n13
  n552 -->|In| n29
  n552 -->|Serves| n373
  n553 -->|Serves| n373
  n553 -->|Applied by| n548
  n553 -->|Applied by| n549
  n553 -->|Applied by| n555
  n553 -->|Applied by| n554
  n553 -->|Applied by| n552
  n553 -->|Applied by| n551
  n553 -->|Applied by| n547
  n554 -->|In| n13
  n554 -->|In| n29
  n554 -->|Serves| n373
  n555 -->|In| n13
  n555 -->|In| n29
  n555 -->|Serves| n373
  n556 -->|Verifies| n572
  n556 -->|Verifies| n583
  n556 -->|In| n29
  n556 -->|Depends on| n581
  n556 -->|Depends on| n571
  n556 -->|Depends on| n240
  n557 -->|Verifies| n162
  n557 -->|Verifies| n712
  n557 -->|In| n29
  n557 -->|Depends on| n164
  n557 -->|Depends on| n20
  n557 -->|Depends on| n162
  n557 -->|Depends on| n3
  n557 -->|Depends on| n558
  n557 -->|Depends on| n240
  n559 -->|Verifies| n164
  n559 -->|Verifies| n193
  n559 -->|Verifies| n162
  n559 -->|Verifies| n712
  n559 -->|In| n29
  n559 -->|Depends on| n164
  n559 -->|Depends on| n20
  n559 -->|Depends on| n162
  n559 -->|Depends on| n131
  n559 -->|Depends on| n560
  n559 -->|Depends on| n240
  n561 -->|Verifies| n34
  n561 -->|Verifies| n164
  n561 -->|Verifies| n188
  n561 -->|In| n29
  n561 -->|Depends on| n34
  n561 -->|Depends on| n562
  n561 -->|Depends on| n164
  n561 -->|Depends on| n20
  n561 -->|Depends on| n3
  n561 -->|Depends on| n240
  n563 -->|Verifies| n164
  n563 -->|Verifies| n183
  n563 -->|Verifies| n188
  n563 -->|Verifies| n193
  n563 -->|Verifies| n173
  n563 -->|Verifies| n312
  n563 -->|Verifies| n325
  n563 -->|Verifies| n323
  n563 -->|Verifies| n293
  n563 -->|Verifies| n299
  n563 -->|Verifies| n282
  n563 -->|Verifies| n313
  n563 -->|In| n29
  n563 -->|Depends on| n164
  n563 -->|Depends on| n20
  n563 -->|Depends on| n3
  n563 -->|Depends on| n568
  n563 -->|Depends on| n240
  n564 -->|Verifies| n329
  n564 -->|Verifies| n40
  n564 -->|In| n29
  n564 -->|Depends on| n4
  n564 -->|Depends on| n40
  n564 -->|Depends on| n42
  n564 -->|Depends on| n240
  n565 -->|Verifies| n161
  n565 -->|Verifies| n263
  n565 -->|In| n29
  n565 -->|Depends on| n161
  n565 -->|Depends on| n263
  n565 -->|Depends on| n566
  n565 -->|Depends on| n240
  n567 -->|Verifies| n165
  n567 -->|Verifies| n172
  n567 -->|Verifies| n170
  n567 -->|Verifies| n185
  n567 -->|Verifies| n182
  n567 -->|In| n29
  n567 -->|Depends on| n165
  n567 -->|Depends on| n172
  n567 -->|Depends on| n170
  n567 -->|Depends on| n185
  n567 -->|Depends on| n182
  n567 -->|Depends on| n580
  n567 -->|Depends on| n240
  n569 -->|Amends| n568
  n572 -->|Implements| n581
  n572 -->|Depends on| n571
  n573 -->|Verifies| n112
  n573 -->|Verifies| n163
  n573 -->|Verifies| n191
  n573 -->|Verifies| n179
  n573 -->|Verifies| n178
  n573 -->|Verifies| n319
  n573 -->|In| n29
  n573 -->|Depends on| n112
  n573 -->|Depends on| n570
  n573 -->|Depends on| n134
  n573 -->|Depends on| n6
  n573 -->|Depends on| n18
  n573 -->|Depends on| n20
  n573 -->|Depends on| n138
  n573 -->|Depends on| n240
  n575 -->|Amends| n574
  n576 -->|Verifies| n162
  n576 -->|Verifies| n712
  n576 -->|In| n29
  n576 -->|Depends on| n164
  n576 -->|Depends on| n20
  n576 -->|Depends on| n162
  n576 -->|Depends on| n3
  n576 -->|Depends on| n574
  n576 -->|Depends on| n131
  n576 -->|Depends on| n240
  n578 -->|Verifies| n174
  n578 -->|In| n29
  n578 -->|Depends on| n174
  n578 -->|Depends on| n577
  n578 -->|Depends on| n240
  n579 -->|Verifies| n176
  n579 -->|In| n29
  n579 -->|Depends on| n176
  n579 -->|Depends on| n164
  n579 -->|Depends on| n20
  n579 -->|Depends on| n3
  n579 -->|Depends on| n240
  n582 -->|Chooses| n583
  n582 -->|Chooses| n572
  n582 -->|In| n29
  n583 -->|Implements| n581
  n583 -->|Depends on| n571
  n585 -->|Verifies| n272
  n585 -->|Verifies| n271
  n585 -->|In| n29
  n585 -->|Depends on| n31
  n585 -->|Depends on| n272
  n585 -->|Depends on| n190
  n585 -->|Depends on| n584
  n585 -->|Depends on| n20
  n585 -->|Depends on| n18
  n585 -->|Depends on| n240
  n586 -->|Serves| n372
  n586 -->|Part of| n667
  n586 -->|Depends on| n20
  n586 -->|Depends on| n134
  n586 -->|Depends on| n138
  n586 -->|Depends on| n610
  n586 -->|Depends on| n601
  n586 -->|Depends on| n711
  n586 -->|Depends on| n653
  n587 -->|Verifies| n586
  n587 -->|In| n29
  n587 -->|Depends on| n586
  n587 -->|Depends on| n21
  n587 -->|Depends on| n138
  n587 -->|Depends on| n610
  n587 -->|Depends on| n588
  n587 -->|Depends on| n711
  n587 -->|Depends on| n240
  n589 -->|Serves| n372
  n589 -->|Part of| n667
  n589 -->|Depends on| n666
  n589 -->|Depends on| n615
  n589 -->|Depends on| n653
  n590 -->|Serves| n372
  n591 -->|Serves| n372
  n592 -->|In| n25
  n593 -->|In| n13
  n594 -->|Serves| n372
  n595 -->|Checks| n601
  n595 -->|Run by| n125
  n595 -->|Signed by| n619
  n596 -->|Checks| n601
  n596 -->|Run by| n102
  n596 -->|Signed by| n619
  n596 -->|Verifies| n274
  n596 -->|Verifies| n276
  n596 -->|Verifies| n275
  n596 -->|Verifies| n301
  n596 -->|Verifies| n302
  n596 -->|Verifies| n303
  n596 -->|Verifies| n320
  n596 -->|Verifies| n307
  n596 -->|Verifies| n306
  n596 -->|Verifies| n318
  n597 -->|Chooses| n635
  n597 -->|Chooses| n634
  n597 -->|In| n13
  n597 -->|In| n25
  n597 -->|Serves| n372
  n598 -->|In| n13
  n598 -->|Serves| n372
  n599 -->|Signed by| n619
  n600 -->|Serves| n372
  n601 -->|Produced by| n30
  n602 -->|Serves| n372
  n603 -->|Serves| n372
  n604 -->|Its obligations| n603
  n604 -->|Its obligations| n613
  n604 -->|Its obligations| n590
  n604 -->|Its obligations| n594
  n604 -->|Its obligations| n591
  n604 -->|Its obligations| n602
  n604 -->|Its obligations| n600
  n607 -->|Checks| n605
  n607 -->|Run by| n625
  n607 -->|Signed by| n619
  n609 -->|Serves| n372
  n611 -->|Ships| n665
  n611 -->|Requires| n614
  n611 -->|Requires| n639
  n611 -->|Requires| n612
  n611 -->|Programs assembled for| n13
  n611 -->|Follows the policy| n621
  n612 -->|Signed by| n619
  n613 -->|Serves| n372
  n614 -->|Signed by| n619
  n614 -->|Verifies| n630
  n616 -->|Amends| n615
  n617 -->|Amends| n615
  n618 -->|Amends| n615
  n618 -->|Replaces| n617
  n620 -->|Serves| n372
  n620 -->|Applied by| n638
  n621 -->|Its obligations| n603
  n621 -->|Its obligations| n591
  n622 -->|Ships| n601
  n622 -->|Ships| n605
  n622 -->|Requires| n599
  n622 -->|Deployed by| n94
  n622 -->|Programs assembled for| n13
  n622 -->|Follows the policy| n604
  n623 -->|Serves| n372
  n623 -->|Applied by| n637
  n623 -->|Applied by| n658
  n623 -->|Applied by| n662
  n623 -->|Applied by| n664
  n624 -->|Verifies| n625
  n624 -->|Verifies| n609
  n624 -->|In| n29
  n624 -->|Depends on| n625
  n624 -->|Depends on| n605
  n624 -->|Depends on| n609
  n624 -->|Depends on| n653
  n624 -->|Depends on| n608
  n624 -->|Depends on| n240
  n625 -->|Serves| n372
  n625 -->|Part of| n667
  n625 -->|Depends on| n605
  n625 -->|Depends on| n236
  n625 -->|Depends on| n609
  n625 -->|Depends on| n606
  n625 -->|Depends on| n653
  n626 -->|Verifies| n635
  n626 -->|Verifies| n634
  n626 -->|Verifies| n637
  n626 -->|In| n29
  n626 -->|Depends on| n656
  n626 -->|Depends on| n663
  n626 -->|Depends on| n666
  n626 -->|Depends on| n615
  n626 -->|Depends on| n643
  n626 -->|Depends on| n134
  n626 -->|Depends on| n138
  n626 -->|Depends on| n321
  n626 -->|Depends on| n240
  n627 -->|Verifies| n633
  n627 -->|In| n29
  n627 -->|Depends on| n666
  n627 -->|Depends on| n615
  n627 -->|Depends on| n134
  n627 -->|Depends on| n240
  n628 -->|In| n13
  n628 -->|In| n29
  n628 -->|Serves| n372
  n630 -->|Depends on| n629
  n631 -->|Serves| n372
  n631 -->|Applied by| n628
  n631 -->|Applied by| n632
  n632 -->|Chooses| n633
  n632 -->|In| n13
  n632 -->|Serves| n372
  n633 -->|Serves| n372
  n633 -->|Depends on| n666
  n633 -->|Depends on| n615
  n633 -->|Depends on| n134
  n634 -->|Serves| n372
  n634 -->|Depends on| n134
  n634 -->|Depends on| n136
  n634 -->|Depends on| n138
  n634 -->|Depends on| n139
  n634 -->|Depends on| n321
  n634 -->|Depends on| n643
  n635 -->|Serves| n372
  n635 -->|Depends on| n666
  n635 -->|Depends on| n615
  n635 -->|Depends on| n134
  n635 -->|Depends on| n643
  n636 -->|Chooses| n635
  n636 -->|Chooses| n634
  n636 -->|Chooses| n637
  n636 -->|Chooses| n633
  n636 -->|In| n29
  n637 -->|Serves| n372
  n637 -->|Depends on| n656
  n637 -->|Depends on| n663
  n637 -->|Depends on| n643
  n637 -->|Depends on| n134
  n637 -->|Depends on| n138
  n638 -->|In| n13
  n638 -->|In| n25
  n639 -->|Signed by| n619
  n641 -->|Runs elsewhere| n611
  n641 -->|Its writer's settings| n640
  n642 -->|Serves| n372
  n642 -->|Part of| n667
  n642 -->|Depends on| n666
  n642 -->|Depends on| n615
  n642 -->|Depends on| n653
  n644 -->|Amends| n643
  n645 -->|Amends| n643
  n645 -->|Replaces| n644
  n646 -->|Run by| n642
  n646 -->|Signed by| n619
  n648 -->|Requires| n646
  n648 -->|Deployed by| n589
  n648 -->|Programs assembled for| n13
  n648 -->|Follows the policy| n654
  n649 -->|In| n13
  n649 -->|In| n25
  n650 -->|Ships| n641
  n650 -->|Ships| n664
  n651 -->|In| n29
  n652 -->|In| n13
  n652 -->|In| n25
  n653 -->|Written in| n236
  n654 -->|Its obligations| n603
  n654 -->|Its obligations| n591
  n654 -->|Its obligations| n600
  n655 -->|Verifies| n642
  n655 -->|Verifies| n589
  n655 -->|In| n29
  n655 -->|Depends on| n642
  n655 -->|Depends on| n589
  n655 -->|Depends on| n666
  n655 -->|Depends on| n615
  n655 -->|Depends on| n647
  n655 -->|Depends on| n653
  n655 -->|Depends on| n240
  n657 -->|Its obligations| n591
  n658 -->|Chooses| n637
  n658 -->|In| n13
  n658 -->|Serves| n372
  n660 -->|Amends| n659
  n661 -->|Amends| n659
  n661 -->|Replaces| n660
  n662 -->|Ships| n656
  n662 -->|Programs assembled for| n13
  n662 -->|Follows the policy| n657
  n664 -->|Runs elsewhere| n662
  n664 -->|Its writer's settings| n659
  n664 -->|Makes available, once shipped| n656
  n667 -->|Deployed in| n13
  n668 -->|Chooses| n630
  n668 -->|In| n13
  n668 -->|In| n25
  n669 -->|In| n13
  n669 -->|In| n29
  n669 -->|Serves| n372
  n670 -->|In| n13
  n670 -->|Serves| n372
  n671 -->|Serves| n372
  n671 -->|Depends on| n134
  n671 -->|Depends on| n672
  n671 -->|Depends on| n6
  n671 -->|Depends on| n18
  n671 -->|Depends on| n230
  n673 -->|In| n29
  n673 -->|Serves| n372
  n674 -->|In| n13
  n674 -->|Serves| n372
  n675 -->|In| n13
  n675 -->|Serves| n372
  n677 -->|Serves| n372
  n677 -->|Depends on| n138
  n678 -->|Serves| n372
  n678 -->|Depends on| n134
  n678 -->|Depends on| n683
  n678 -->|Depends on| n6
  n678 -->|Depends on| n18
  n678 -->|Depends on| n9
  n678 -->|Depends on| n170
  n679 -->|In| n29
  n679 -->|Serves| n372
  n680 -->|Serves| n372
  n680 -->|Depends on| n138
  n680 -->|Depends on| n183
  n680 -->|Depends on| n134
  n680 -->|Depends on| n6
  n680 -->|Depends on| n18
  n681 -->|Refines| n372
  n682 -->|Accepts| n681
  n690 -->|Serves| n372
  n690 -->|Depends on| n135
  n690 -->|Depends on| n233
  n694 -->|Written in| n236
  n695 -->|Serves| n372
  n695 -->|Applied by| n698
  n695 -->|Applied by| n26
  n696 -->|Serves| n372
  n696 -->|Applied by| n698
  n696 -->|Applied by| n690
  n696 -->|Applied by| n26
  n697 -->|In| n13
  n697 -->|In| n29
  n697 -->|Serves| n372
  n698 -->|Serves| n372
  n698 -->|Serves| n379
  n698 -->|Depends on| n26
  n698 -->|Depends on| n691
  n698 -->|Depends on| n694
  n698 -->|Depends on| n692
  n698 -->|Depends on| n693
  n698 -->|Depends on| n686
  n698 -->|Depends on| n6
  n698 -->|Depends on| n10
  n698 -->|Depends on| n24
  n698 -->|Depends on| n134
  n698 -->|Depends on| n18
  n698 -->|Depends on| n9
  n699 -->|Defined by| n702
  n699 -->|Read in| n705
  n699 -->|Depends on| n702
  n700 -->|Defined by| n702
  n700 -->|Read in| n705
  n700 -->|Depends on| n702
  n701 -->|Defined by| n702
  n701 -->|Read in| n705
  n701 -->|Depends on| n702
  n701 -->|Depends on| n705
  n703 -->|Defined by| n702
  n703 -->|Read in| n705
  n703 -->|Depends on| n702
  n703 -->|Depends on| n701
  n704 -->|Defined by| n702
  n704 -->|Read in| n705
  n704 -->|Depends on| n702
  n704 -->|Depends on| n708
  n704 -->|Depends on| n701
  n705 -->|Defined by| n702
  n705 -->|Read by| n698
  n705 -->|Uses| n249
  n706 -->|Serves| n372
  n706 -->|Depends on| n709
  n706 -->|Depends on| n702
  n706 -->|Depends on| n707
  n706 -->|Depends on| n233
  n710 -->|Serves| n372
  n710 -->|Depends on| n702
  n710 -->|Depends on| n708
  n710 -->|Depends on| n134
  n710 -->|Depends on| n700
  n710 -->|Depends on| n701
  n710 -->|Depends on| n703
  n710 -->|Depends on| n699
  n710 -->|Depends on| n704
  n710 -->|Depends on| n18
  n710 -->|Depends on| n19
  n710 -->|Depends on| n233
  n712 -->|Serves| n372
  n712 -->|Depends on| n131
  n712 -->|Depends on| n711
  n712 -->|Depends on| n137
  n712 -->|Depends on| n139
  n712 -->|Depends on| n18
  n712 -->|Depends on| n19
  n712 -->|Depends on| n233
  n23 -.->|Depends on| n19
  n689 -.->|Depends on| n691
  n617 -.-|Overlaps| n618
  n644 -.-|Overlaps| n645
  n660 -.-|Overlaps| n661
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n569,n575,n616,n617,n618,n644,n645,n660,n661 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
