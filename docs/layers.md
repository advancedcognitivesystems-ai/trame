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
    n50["An advance that stops, or refuses its candidate<br/><small>Scenario</small>"]:::held
    n51["What an amendment is checked with<br/><small>Decision</small>"]:::neutral
    n52["What the example is assembled for<br/><small>Decision</small>"]:::neutral
    n53["A body is read and checked<br/><small>Scenario</small>"]:::held
    n54["Bodies the reader is given<br/><small>Decision</small>"]:::neutral
    n55["What a project publishes, in a scenario<br/><small>Decision</small>"]:::neutral
    n56["The command line<br/><small>Scenario</small>"]:::held
    n57["A component assembled<br/><small>Scenario</small>"]:::held
    n58["A component run<br/><small>Scenario</small>"]:::held
    n59["Declarations published<br/><small>Scenario</small>"]:::held
    n60["The doctor<br/><small>Scenario</small>"]:::held
    n61["The engine's API<br/><small>Scenario</small>"]:::held
    n62["Evidence brought back<br/><small>Scenario</small>"]:::held
    n63["Evidence given for someone<br/><small>Scenario</small>"]:::held
    n64["An example's output written again<br/><small>Scenario</small>"]:::held
    n65["The examples of a project, met<br/><small>Scenario</small>"]:::held
    n66["A library carries kinds<br/><small>Scenario</small>"]:::held
    n67["The laws, tested by their command<br/><small>Scenario</small>"]:::held
    n68["A command of a library the project chooses<br/><small>Scenario</small>"]:::held
    n69["A library released<br/><small>Scenario</small>"]:::held
    n70["The manifest written<br/><small>Scenario</small>"]:::held
    n71["Measured on demand<br/><small>Scenario</small>"]:::held
    n72["Who a measure is recorded for<br/><small>Decision</small>"]:::neutral
    n73["The packages audited<br/><small>Scenario</small>"]:::held
    n74["The packages upgraded<br/><small>Scenario</small>"]:::held
    n75["The example's page, as it assembles it<br/><small>Scenario</small>"]:::held
    n76["The page delivered<br/><small>Scenario</small>"]:::held
    n77["Only the parts a project chooses are published<br/><small>Scenario</small>"]:::held
    n78["Who a program is given, in the scenarios<br/><small>Decision</small>"]:::neutral
    n79["A program given the person who ships<br/><small>Scenario</small>"]:::held
    n80["A command of the project<br/><small>Scenario</small>"]:::held
    n81["A project repaired<br/><small>Scenario</small>"]:::held
    n82["What the scenarios ask of those projects<br/><small>Decision</small>"]:::neutral
    n83["A project started<br/><small>Scenario</small>"]:::held
    n84["A published value changed<br/><small>Scenario</small>"]:::held
    n85["The registry filled<br/><small>Scenario</small>"]:::held
    n86["Declarations rewritten<br/><small>Decision</small>"]:::neutral
    n87["What a program run in a scenario answers<br/><small>Decision</small>"]:::neutral
    n88["The projects of the repository the scenarios enter<br/><small>Decision</small>"]:::neutral
    n89["Shipments run, evidence given<br/><small>Scenario</small>"]:::held
    n90["Stages shipped in order<br/><small>Scenario</small>"]:::held
    n91["A Terraform module is checked<br/><small>Scenario</small>"]:::held
    n92["Terraform modules to check<br/><small>Decision</small>"]:::neutral
    n93["A value amended<br/><small>Scenario</small>"]:::held
    n94["Views asked of the example<br/><small>Decision</small>"]:::neutral
  end
  subgraph commands["Trame · Commands"]
    n95["The add-ons of a command the engine keeps<br/><small>Function</small>"]:::held
    n96["Advance<br/><small>Entry point</small>"]:::held
    n97["Amend<br/><small>Entry point</small>"]:::held
    n98["An amendment prepared<br/><small>Function</small>"]:::held
    n99["Assemble a component<br/><small>Entry point</small>"]:::held
    n100["Assembler<br/><small>Function</small>"]:::held
    n101["Audit the packages<br/><small>Entry point</small>"]:::held
    n102["A command of the project, or a view<br/><small>Entry point</small>"]:::held
    n103["Deliver<br/><small>Entry point</small>"]:::held
    n104["Ask the machine<br/><small>Entry point</small>"]:::held
    n105["Evidence brought back<br/><small>Function</small>"]:::held
    n106["Evidence given<br/><small>Function</small>"]:::held
    n107["How the evidence a command writes is sealed<br/><small>Function</small>"]:::held
    n108["Rewriting an example<br/><small>Function</small>"]:::held
    n109["Examples<br/><small>Entry point</small>"]:::held
    n110["Help<br/><small>Entry point</small>"]:::held
    n111["Start a project<br/><small>Entry point</small>"]:::held
    n112["Measure what the scenarios run<br/><small>Entry point</small>"]:::held
    n113["What the scenarios run is measured on demand, and kept as evidence<br/><small>Architecture decision</small>"]:::held
    n114["Preparation<br/><small>Function</small>"]:::held
    n115["What a person may do to a project, through the API<br/><small>Function</small>"]:::held
    n116["The project's commands<br/><small>Function</small>"]:::held
    n117["The project's page<br/><small>Function</small>"]:::held
    n118["Publish<br/><small>Entry point</small>"]:::held
    n119["Record evidence<br/><small>Entry point</small>"]:::held
    n120["A module of references<br/><small>Function</small>"]:::held
    n121["Fill the registry<br/><small>Entry point</small>"]:::held
    n122["Release a version<br/><small>Entry point</small>"]:::held
    n123["Render a view<br/><small>Function</small>"]:::held
    n124["Run a component<br/><small>Entry point</small>"]:::held
    n125["Ship<br/><small>Entry point</small>"]:::held
    n126["What a project takes, written<br/><small>Function</small>"]:::held
    n127["Test the laws<br/><small>Entry point</small>"]:::held
    n128["Upgrade<br/><small>Entry point</small>"]:::held
    n129["Write the manifest<br/><small>Entry point</small>"]:::held
  end
  subgraph conventions["Trame · Conventions"]
    n130["How an amendment is named<br/><small>Decision</small>"]:::neutral
    n131["Default rank<br/><small>Decision</small>"]:::neutral
    n132["Documentation comment<br/><small>Decision</small>"]:::neutral
    n133["The frozen API<br/><small>Standard</small>"]:::neutral
    n134["The commands the engine keeps<br/><small>Decision</small>"]:::neutral
    n135["The language's names<br/><small>Decision</small>"]:::neutral
    n136["Project layout<br/><small>Decision</small>"]:::neutral
    n137["The prelude's public API<br/><small>Decision</small>"]:::neutral
    n138["How a project starts<br/><small>Decision</small>"]:::neutral
    n139["Names of steps<br/><small>Decision</small>"]:::neutral
    n140["Trame's commands<br/><small>Standard</small>"]:::neutral
    n141["Trame's environment<br/><small>Standard</small>"]:::neutral
    n142["Order of the view groups<br/><small>Decision</small>"]:::neutral
    n143["What a project takes<br/><small>Decision</small>"]:::neutral
  end
  subgraph delivery["Trame · Delivery"]
    n144["How a bundle is led<br/><small>Decision</small>"]:::neutral
    n145["Style of a delivered page<br/><small>Syntax element</small>"]:::held
    n146["The names a bundle is led by<br/><small>Function</small>"]:::held
  end
  subgraph doctor["Trame · Doctor"]
    n147["Asking<br/><small>Function</small>"]:::held
    n148["The clock gives the day<br/><small>Implementation</small>"]:::held
    n149["What the doctor writes, runs and waits for<br/><small>Decision</small>"]:::neutral
    n150["What the engine needs of the machine<br/><small>Port</small>"]:::neutral
    n151["What the engine asks the machine<br/><small>Technical choice</small>"]:::held
    n152["A file written is read back<br/><small>Implementation</small>"]:::held
    n153["The installer installs what a manifest names and writes its lockfile<br/><small>Implementation</small>"]:::held
    n154["A program runs with the engine's loader, and prints what it says<br/><small>Implementation</small>"]:::held
    n155["The registry answers about the packages<br/><small>Implementation</small>"]:::held
    n156["A run is kept, and given back until a file it read changes<br/><small>Implementation</small>"]:::held
    n157["A server listens on a port the system gives<br/><small>Implementation</small>"]:::held
    n158["The time passes<br/><small>Implementation</small>"]:::held
    n159["A directory copied is the same as the original<br/><small>Implementation</small>"]:::held
  end
  subgraph documents["Trame · Documents"]
    n160["Documents written in the library's language<br/><small>Technical choice</small>"]:::held
    n161["Settings of the documents<br/><small>Decision</small>"]:::neutral
    n162["The punctuation is the language's<br/><small>Architecture decision</small>"]:::held
    n163["Visible text<br/><small>Function</small>"]:::held
  end
  subgraph engine["Trame · Engine"]
    n164["Assembly<br/><small>Function</small>"]:::held
    n165["Compilation API<br/><small>Function</small>"]:::held
    n166["Compiler<br/><small>Function</small>"]:::held
    n167["Cycles<br/><small>Function</small>"]:::held
    n168["Date bundle<br/><small>Function</small>"]:::held
    n169["Files an editor leaves<br/><small>Decision</small>"]:::neutral
    n170["The fingerprint of an engine<br/><small>Function</small>"]:::held
    n171["Length of a fingerprint<br/><small>Decision</small>"]:::neutral
    n172["Fingerprints<br/><small>Function</small>"]:::held
    n173["A measure in a fresh process<br/><small>Function</small>"]:::held
    n174["Pseudo-random generator<br/><small>Function</small>"]:::held
    n175["Graph<br/><small>Function</small>"]:::held
    n176["Judged harder<br/><small>Function</small>"]:::held
    n177["What tells a project's runs apart<br/><small>Decision</small>"]:::neutral
    n178["Laws<br/><small>Function</small>"]:::held
    n179["The laws are requirements<br/><small>Architecture decision</small>"]:::held
    n180["Lock<br/><small>Function</small>"]:::held
    n181["Machine outputs<br/><small>Function</small>"]:::held
    n182["The days of history a page offers<br/><small>Decision</small>"]:::neutral
    n183["Payload<br/><small>Function</small>"]:::held
    n184["Positions<br/><small>Function</small>"]:::held
    n185["Project<br/><small>Function</small>"]:::held
    n186["The runs of a project<br/><small>Function</small>"]:::held
    n187["References<br/><small>Function</small>"]:::held
    n188["The engine started again<br/><small>Function</small>"]:::held
    n189["A shipment's pipeline<br/><small>Function</small>"]:::held
    n190["Static reading<br/><small>Function</small>"]:::held
    n191["The language receives the graph's values<br/><small>Architecture decision</small>"]:::held
    n192["Options of the static reading<br/><small>Decision</small>"]:::neutral
    n193["Views<br/><small>Function</small>"]:::held
    n194["Watching a project<br/><small>Function</small>"]:::held
    n195["Wiring<br/><small>Function</small>"]:::held
  end
  subgraph generations["Trame · Generations"]
    n196["Accept a candidate<br/><small>Requirement</small>"]:::held
    n197["What a candidate needs to be accepted<br/><small>Acceptance criteria</small>"]:::held
    n198["What an advance assembles<br/><small>Decision</small>"]:::neutral
    n199["The engine a project runs<br/><small>Decision</small>"]:::neutral
    n200["Generations that share the language<br/><small>Decision</small>"]:::neutral
    n201["Records of the releases<br/><small>Function</small>"]:::held
    n202["Releases of the engine<br/><small>Decision</small>"]:::neutral
  end
  subgraph languages["Trame · Languages"]
    n203["Drivers<br/><small>Function</small>"]:::held
    n204["What a writer writes is read back before it is written<br/><small>Architecture decision</small>"]:::held
  end
  subgraph laws["Trame · Laws"]
    n205["Answers without crashing<br/><small>Requirement</small>"]:::held
    n206["Criteria of the answers without crashing<br/><small>Acceptance criteria</small>"]:::held
    n207["A blocking hole has an owner<br/><small>Requirement</small>"]:::held
    n208["Criteria of the owner of a blocking hole<br/><small>Acceptance criteria</small>"]:::held
    n209["The resolution returns only what it is given<br/><small>Requirement</small>"]:::held
    n210["Criteria of the closed resolution<br/><small>Acceptance criteria</small>"]:::held
    n211["Complete declaration<br/><small>Requirement</small>"]:::held
    n212["Criteria of the complete declaration<br/><small>Acceptance criteria</small>"]:::held
    n213["Complete declaration of a view<br/><small>Requirement</small>"]:::held
    n214["Criteria of the declaration of a view<br/><small>Acceptance criteria</small>"]:::held
    n215["A hole says what is wrong by its code<br/><small>Requirement</small>"]:::held
    n216["Criteria of the code of a hole<br/><small>Acceptance criteria</small>"]:::held
    n217["Produces only the intermediate format<br/><small>Requirement</small>"]:::held
    n218["Criteria of the intermediate format<br/><small>Acceptance criteria</small>"]:::held
    n219["The resolution does not depend on the order<br/><small>Requirement</small>"]:::held
    n220["Criteria of the resolution in any order<br/><small>Acceptance criteria</small>"]:::held
    n221["Same input, same answer<br/><small>Requirement</small>"]:::held
    n222["Criteria of the same answer<br/><small>Acceptance criteria</small>"]:::held
    n223["Kinds and views that can be trusted<br/><small>Goal</small>"]:::neutral
    n224["Without evidence, the status is unknown<br/><small>Requirement</small>"]:::held
    n225["Criteria of the status without evidence<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph libraries["Trame · Libraries"]
    n226["What belongs to a library<br/><small>Requirement</small>"]:::held
    n227["Criteria of what belongs to a library<br/><small>Acceptance criteria</small>"]:::held
    n228["Names of a library's releases<br/><small>Decision</small>"]:::neutral
    n229["A release is settled<br/><small>Requirement</small>"]:::held
    n230["Criteria of a settled release<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph messages["Trame · Messages"]
    n231["Messages of an advance<br/><small>Message catalog</small>"]:::neutral
    n232["Messages of the commands<br/><small>Message catalog</small>"]:::neutral
    n233["Messages of the compiler<br/><small>Message catalog</small>"]:::neutral
    n234["A catalog counts in its language<br/><small>Architecture decision</small>"]:::held
    n235["Messages of the drivers<br/><small>Message catalog</small>"]:::neutral
    n236["Words of Trame's views<br/><small>Message catalog</small>"]:::neutral
    n237["Words of the kinds<br/><small>Message catalog</small>"]:::neutral
    n238["Language<br/><small>Decision</small>"]:::neutral
    n239["Messages of the laws<br/><small>Message catalog</small>"]:::neutral
    n240["Messages of the outputs<br/><small>Message catalog</small>"]:::neutral
    n241["Messages of the platform<br/><small>Message catalog</small>"]:::neutral
    n242["Messages of the scenarios<br/><small>Message catalog</small>"]:::neutral
    n243["Messages of the views<br/><small>Message catalog</small>"]:::neutral
    n244["Words of the views<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Trame · Packages"]
    n245["Grammar of Bash<br/><small>Package</small>"]:::unknown
    n246["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n247["Grammar of CSS<br/><small>Package</small>"]:::held
    n248["The renderers of documents<br/><small>Package</small>"]:::neutral
    n249["esbuild<br/><small>Package</small>"]:::held
    n250["The commands every project runs<br/><small>Package</small>"]:::neutral
    n251["Grammar of HCL<br/><small>Package</small>"]:::held
    n252["Grammar of HTML<br/><small>Package</small>"]:::held
    n253["The judgment<br/><small>Package</small>"]:::neutral
    n254["The questions of the machine<br/><small>Package</small>"]:::neutral
    n255["Types of Node.js<br/><small>Package</small>"]:::held
    n256["npm's lockfile<br/><small>Standard</small>"]:::neutral
    n257["Audit of the packages<br/><small>Decision</small>"]:::neutral
    n258["The people of the repository<br/><small>Package</small>"]:::neutral
    n259["The signatures<br/><small>Package</small>"]:::neutral
    n260["The standard library<br/><small>Package</small>"]:::neutral
    n261["tsx<br/><small>Package</small>"]:::held
    n262["Grammar of TypeScript<br/><small>Package</small>"]:::held
    n263["TypeScript<br/><small>Package</small>"]:::held
    n264["TypeScript 7<br/><small>Package</small>"]:::unknown
    n265["Order of versions<br/><small>Function</small>"]:::held
    n266["web-tree-sitter<br/><small>Package</small>"]:::held
    n267["Grammar of YAML<br/><small>Package</small>"]:::unknown
  end
  subgraph page["Trame · The page"]
    n268["Bundle of the page<br/><small>Decision</small>"]:::neutral
    n269["How the engine makes a page<br/><small>Technical choice</small>"]:::held
    n270["The page's program<br/><small>Decision</small>"]:::neutral
    n271["The page is the library's<br/><small>Architecture decision</small>"]:::held
  end
  subgraph platform["Trame · Platform"]
    n272["Amendments go in the sources<br/><small>Technical choice</small>"]:::held
    n273["Checked by TypeScript 7<br/><small>Implementation</small>"]:::unknown
    n274["Checked by TypeScript 6<br/><small>Implementation</small>"]:::neutral
    n275["The TypeScript compiler reads the declarations<br/><small>Technical choice</small>"]:::held
    n276["System files, for reading<br/><small>Implementation</small>"]:::unknown
    n277["Trees on disk<br/><small>Implementation</small>"]:::unknown
    n278["System files, for writing<br/><small>Implementation</small>"]:::unknown
    n279["Each origin its source<br/><small>Technical choice</small>"]:::held
    n280["Where the engine's own files are<br/><small>Decision</small>"]:::neutral
    n281["The engine's own files sit beside its code<br/><small>Technical choice</small>"]:::held
    n282["esbuild<br/><small>Implementation</small>"]:::unknown
    n283["esbuild bundles the page's program<br/><small>Technical choice</small>"]:::unknown
    n284["Example process<br/><small>Function</small>"]:::held
    n285["Example project<br/><small>Decision</small>"]:::neutral
    n286["Scenarios write in memory, over the disk<br/><small>Technical choice</small>"]:::held
    n287["Scenarios run in memory<br/><small>Technical choice</small>"]:::held
    n288["Amendments in place<br/><small>Implementation</small>"]:::held
    n289["Lines shown on an exit in test<br/><small>Decision</small>"]:::neutral
    n290["Packages by their local path<br/><small>Implementation</small>"]:::held
    n291["Packages from the local registry<br/><small>Implementation</small>"]:::held
    n292["Where the local registry is<br/><small>Decision</small>"]:::neutral
    n293["What the scenarios run is measured by V8<br/><small>Technical choice</small>"]:::held
    n294["What the scenarios run is measured by V8<br/><small>Architecture decision</small>"]:::held
    n295["Files in memory, over the disk<br/><small>Implementation</small>"]:::held
    n296["Temporary directories in memory<br/><small>Decision</small>"]:::neutral
    n297["Terminal in memory<br/><small>Function</small>"]:::held
    n298["Command line<br/><small>Implementation</small>"]:::held
    n299["SHA-256 hashes<br/><small>Implementation</small>"]:::held
    n300["On a machine, Node.js reads, writes and runs<br/><small>Technical choice</small>"]:::unknown
    n301["Node paths<br/><small>Implementation</small>"]:::held
    n302["NodePlatform<br/><small>Technical choice</small>"]:::held
    n303["Node process<br/><small>Implementation</small>"]:::unknown
    n304["Node programs<br/><small>Implementation</small>"]:::unknown
    n305["Node terminal<br/><small>Implementation</small>"]:::unknown
    n306["No installer in test<br/><small>Implementation</small>"]:::held
    n307["No registry in test<br/><small>Function</small>"]:::held
    n308["npm installs<br/><small>Implementation</small>"]:::unknown
    n309["npm's reports<br/><small>Implementation</small>"]:::unknown
    n310["The sources of the origins are chosen<br/><small>Architecture decision</small>"]:::held
    n311["The sources of each origin<br/><small>Port</small>"]:::neutral
    n312["Packages by their origin<br/><small>Implementation</small>"]:::held
    n313["Each package comes from where its reference says<br/><small>Technical choice</small>"]:::held
    n314["TypeScript compiler<br/><small>Implementation</small>"]:::held
    n315["Results kept in the process<br/><small>Implementation</small>"]:::held
    n316["A run is kept while what it reads is as it was<br/><small>Technical choice</small>"]:::held
    n317["Runs kept in the process<br/><small>Implementation</small>"]:::held
    n318["In the scenarios, runs are kept in the process<br/><small>Technical choice</small>"]:::held
    n319["On a machine, runs are kept on disk<br/><small>Technical choice</small>"]:::unknown
    n320["Runs kept on disk<br/><small>Implementation</small>"]:::unknown
    n321["Stopped clock<br/><small>Function</small>"]:::held
    n322["System clock<br/><small>Implementation</small>"]:::unknown
    n323["Day of the scenarios<br/><small>Decision</small>"]:::neutral
    n324["Time of the scenarios<br/><small>Decision</small>"]:::neutral
    n325["Trame's prelude<br/><small>Implementation</small>"]:::held
    n326["tree-sitter reads the bodies<br/><small>Technical choice</small>"]:::unknown
    n327["tsx loader<br/><small>Implementation</small>"]:::held
    n328["tsx runs TypeScript<br/><small>Technical choice</small>"]:::held
    n329["Types checked by TypeScript 7<br/><small>Technical choice</small>"]:::unknown
    n330["Runner of TypeScript<br/><small>Decision</small>"]:::neutral
    n331["V8's coverage<br/><small>Implementation</small>"]:::held
    n332["tree-sitter in WebAssembly<br/><small>Implementation</small>"]:::unknown
  end
  subgraph principles["Trame · Principles"]
    n333["Who acts is declared<br/><small>Architecture decision</small>"]:::held
    n334["An amendment sits beside the value it changes<br/><small>Architecture decision</small>"]:::held
    n335["A change to a node is a claim<br/><small>Architecture decision</small>"]:::held
    n336["Trame runs the commands libraries offer<br/><small>Architecture decision</small>"]:::unknown
    n337["The data a product carries is a dataset<br/><small>Architecture decision</small>"]:::held
    n338["A product is delivered by a node of the graph<br/><small>Architecture decision</small>"]:::held
    n339["The engine: a graph like any product's<br/><small>Architecture decision</small>"]:::held
    n340["The engine is a provider, for Trame too<br/><small>Architecture decision</small>"]:::unknown
    n341["Every choice is a strategy of its domain<br/><small>Architecture decision</small>"]:::held
    n342["A literal in a body is an error<br/><small>Architecture decision</small>"]:::held
    n343["Evidence is sealed as its project chooses<br/><small>Architecture decision</small>"]:::unknown
    n344["Generations: frozen engines<br/><small>Architecture decision</small>"]:::held
    n345["The graph is written in TypeScript<br/><small>Architecture decision</small>"]:::held
    n346["The graph: the description of a product<br/><small>Architecture decision</small>"]:::held
    n347["The source carries the history<br/><small>Architecture decision</small>"]:::held
    n348["A key is made of its parts<br/><small>Architecture decision</small>"]:::held
    n349["A library is a Trame project, imported by path<br/><small>Architecture decision</small>"]:::held
    n350["A library is imported by its name<br/><small>Architecture decision</small>"]:::held
    n351["Every question of the machine is an add-on<br/><small>Architecture decision</small>"]:::unknown
    n352["Code holds no hidden decision<br/><small>Architecture decision</small>"]:::held
    n353["The prelude and the compiler know no kind of node<br/><small>Architecture decision</small>"]:::held
    n354["A literal in a kind or a view is an error<br/><small>Architecture decision</small>"]:::held
    n355["One output for each reader<br/><small>Architecture decision</small>"]:::held
    n356["The traversal API is the only way to read the graph<br/><small>Architecture decision</small>"]:::held
    n357["A package is used by its name<br/><small>Architecture decision</small>"]:::held
    n358["What a command does is played in memory first<br/><small>Architecture decision</small>"]:::held
    n359["The prelude: the runtime of the language<br/><small>Architecture decision</small>"]:::held
    n360["A project chooses the parts it publishes<br/><small>Architecture decision</small>"]:::held
    n361["A rule's cases are measured<br/><small>Architecture decision</small>"]:::held
    n362["A run is kept while what it reads is as it was<br/><small>Architecture decision</small>"]:::unknown
    n363["A scenario decides for itself<br/><small>Architecture decision</small>"]:::held
    n364["Trame's SDLC runs with std's tooling<br/><small>Architecture decision</small>"]:::unknown
    n365["A version ships through the graph<br/><small>Architecture decision</small>"]:::unknown
    n366["A technology is chosen in one node<br/><small>Architecture decision</small>"]:::unknown
    n367["Trame builds Trame<br/><small>Architecture decision</small>"]:::held
    n368["Types checked by TypeScript 7<br/><small>Architecture decision</small>"]:::unknown
    n369["An undecided value blocks; it does not crash<br/><small>Architecture decision</small>"]:::held
    n370["Without evidence, a status is unknown<br/><small>Architecture decision</small>"]:::held
    n371["Kinds and views: the vocabulary, as reviewed files<br/><small>Architecture decision</small>"]:::held
    n372["The words are in catalogs<br/><small>Architecture decision</small>"]:::held
  end
  subgraph product["Trame · Product"]
    n373["Candidate dates<br/><small>Decision</small>"]:::neutral
    n374["Claim sets<br/><small>Decision</small>"]:::neutral
    n375["A specification that runs<br/><small>Goal</small>"]:::neutral
    n376["A technology is changed in one node<br/><small>Goal</small>"]:::neutral
    n377["Nodes drawn per kind<br/><small>Decision</small>"]:::neutral
    n378["Owners drawn at random<br/><small>Decision</small>"]:::neutral
    n379["Values drawn by the laws<br/><small>Decision</small>"]:::neutral
    n380["Sort problems by severity<br/><small>Requirement</small>"]:::held
    n381["Criteria of the sort by severity<br/><small>Acceptance criteria</small>"]:::held
    n382["A single source of truth<br/><small>Goal</small>"]:::neutral
    n383["Every choice is a strategy of its domain<br/><small>Goal</small>"]:::neutral
    n384["Values drawn by the laws of a structure<br/><small>Decision</small>"]:::neutral
    n385["What is generic is written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Trame · Releases"]
    n386["Generation 1<br/><small>Release</small>"]:::neutral
    n387["Generation 10<br/><small>Release</small>"]:::neutral
    n388["Generation 100<br/><small>Release</small>"]:::neutral
    n389["Generation 101<br/><small>Release</small>"]:::neutral
    n390["Generation 102<br/><small>Release</small>"]:::neutral
    n391["Generation 103<br/><small>Release</small>"]:::neutral
    n392["Generation 104<br/><small>Release</small>"]:::neutral
    n393["Generation 105<br/><small>Release</small>"]:::neutral
    n394["Generation 106<br/><small>Release</small>"]:::neutral
    n395["Generation 107<br/><small>Release</small>"]:::neutral
    n396["Generation 108<br/><small>Release</small>"]:::neutral
    n397["Generation 109<br/><small>Release</small>"]:::neutral
    n398["Generation 11<br/><small>Release</small>"]:::neutral
    n399["Generation 110<br/><small>Release</small>"]:::neutral
    n400["Generation 111<br/><small>Release</small>"]:::neutral
    n401["Generation 112<br/><small>Release</small>"]:::neutral
    n402["Generation 113<br/><small>Release</small>"]:::neutral
    n403["Generation 114<br/><small>Release</small>"]:::neutral
    n404["Generation 115<br/><small>Release</small>"]:::neutral
    n405["Generation 116<br/><small>Release</small>"]:::neutral
    n406["Generation 117<br/><small>Release</small>"]:::neutral
    n407["Generation 118<br/><small>Release</small>"]:::neutral
    n408["Generation 119<br/><small>Release</small>"]:::neutral
    n409["Generation 12<br/><small>Release</small>"]:::neutral
    n410["Generation 120<br/><small>Release</small>"]:::neutral
    n411["Generation 121<br/><small>Release</small>"]:::neutral
    n412["Generation 122<br/><small>Release</small>"]:::neutral
    n413["Generation 123<br/><small>Release</small>"]:::neutral
    n414["Generation 124<br/><small>Release</small>"]:::neutral
    n415["Generation 125<br/><small>Release</small>"]:::neutral
    n416["Generation 126<br/><small>Release</small>"]:::neutral
    n417["Generation 127<br/><small>Release</small>"]:::neutral
    n418["Generation 128<br/><small>Release</small>"]:::neutral
    n419["Generation 129<br/><small>Release</small>"]:::neutral
    n420["Generation 13<br/><small>Release</small>"]:::neutral
    n421["Generation 130<br/><small>Release</small>"]:::neutral
    n422["Generation 131<br/><small>Release</small>"]:::neutral
    n423["Generation 132<br/><small>Release</small>"]:::neutral
    n424["Generation 133<br/><small>Release</small>"]:::neutral
    n425["Generation 134<br/><small>Release</small>"]:::neutral
    n426["Generation 135<br/><small>Release</small>"]:::neutral
    n427["Generation 136<br/><small>Release</small>"]:::neutral
    n428["Generation 137<br/><small>Release</small>"]:::neutral
    n429["Generation 138<br/><small>Release</small>"]:::neutral
    n430["Generation 139<br/><small>Release</small>"]:::neutral
    n431["Generation 14<br/><small>Release</small>"]:::neutral
    n432["Generation 140<br/><small>Release</small>"]:::neutral
    n433["Generation 141<br/><small>Release</small>"]:::neutral
    n434["Generation 142<br/><small>Release</small>"]:::neutral
    n435["Generation 143<br/><small>Release</small>"]:::neutral
    n436["Generation 144<br/><small>Release</small>"]:::neutral
    n437["Generation 145<br/><small>Release</small>"]:::neutral
    n438["Generation 146<br/><small>Release</small>"]:::neutral
    n439["Generation 147<br/><small>Release</small>"]:::neutral
    n440["Generation 148<br/><small>Release</small>"]:::neutral
    n441["Generation 149<br/><small>Release</small>"]:::neutral
    n442["Generation 15<br/><small>Release</small>"]:::neutral
    n443["Generation 150<br/><small>Release</small>"]:::neutral
    n444["Generation 151<br/><small>Release</small>"]:::neutral
    n445["Generation 152<br/><small>Release</small>"]:::neutral
    n446["Generation 153<br/><small>Release</small>"]:::neutral
    n447["Generation 154<br/><small>Release</small>"]:::neutral
    n448["Generation 155<br/><small>Release</small>"]:::neutral
    n449["Generation 156<br/><small>Release</small>"]:::neutral
    n450["Generation 157<br/><small>Release</small>"]:::neutral
    n451["Generation 158<br/><small>Release</small>"]:::neutral
    n452["Generation 159<br/><small>Release</small>"]:::neutral
    n453["Generation 16<br/><small>Release</small>"]:::neutral
    n454["Generation 160<br/><small>Release</small>"]:::neutral
    n455["Generation 161<br/><small>Release</small>"]:::neutral
    n456["Generation 162<br/><small>Release</small>"]:::neutral
    n457["Generation 163<br/><small>Release</small>"]:::neutral
    n458["Generation 164<br/><small>Release</small>"]:::neutral
    n459["Generation 17<br/><small>Release</small>"]:::neutral
    n460["Generation 18<br/><small>Release</small>"]:::neutral
    n461["Generation 19<br/><small>Release</small>"]:::neutral
    n462["Generation 2<br/><small>Release</small>"]:::neutral
    n463["Generation 20<br/><small>Release</small>"]:::neutral
    n464["Generation 21<br/><small>Release</small>"]:::neutral
    n465["Generation 22<br/><small>Release</small>"]:::neutral
    n466["Generation 23<br/><small>Release</small>"]:::neutral
    n467["Generation 24<br/><small>Release</small>"]:::neutral
    n468["Generation 25<br/><small>Release</small>"]:::neutral
    n469["Generation 26<br/><small>Release</small>"]:::neutral
    n470["Generation 27<br/><small>Release</small>"]:::neutral
    n471["Generation 28<br/><small>Release</small>"]:::neutral
    n472["Generation 29<br/><small>Release</small>"]:::neutral
    n473["Generation 3<br/><small>Release</small>"]:::neutral
    n474["Generation 30<br/><small>Release</small>"]:::neutral
    n475["Generation 31<br/><small>Release</small>"]:::neutral
    n476["Generation 32<br/><small>Release</small>"]:::neutral
    n477["Generation 33<br/><small>Release</small>"]:::neutral
    n478["Generation 34<br/><small>Release</small>"]:::neutral
    n479["Generation 35<br/><small>Release</small>"]:::neutral
    n480["Generation 36<br/><small>Release</small>"]:::neutral
    n481["Generation 37<br/><small>Release</small>"]:::neutral
    n482["Generation 38<br/><small>Release</small>"]:::neutral
    n483["Generation 39<br/><small>Release</small>"]:::neutral
    n484["Generation 4<br/><small>Release</small>"]:::neutral
    n485["Generation 40<br/><small>Release</small>"]:::neutral
    n486["Generation 41<br/><small>Release</small>"]:::neutral
    n487["Generation 42<br/><small>Release</small>"]:::neutral
    n488["Generation 43<br/><small>Release</small>"]:::neutral
    n489["Generation 44<br/><small>Release</small>"]:::neutral
    n490["Generation 45<br/><small>Release</small>"]:::neutral
    n491["Generation 46<br/><small>Release</small>"]:::neutral
    n492["Generation 47<br/><small>Release</small>"]:::neutral
    n493["Generation 48<br/><small>Release</small>"]:::neutral
    n494["Generation 49<br/><small>Release</small>"]:::neutral
    n495["Generation 5<br/><small>Release</small>"]:::neutral
    n496["Generation 50<br/><small>Release</small>"]:::neutral
    n497["Generation 51<br/><small>Release</small>"]:::neutral
    n498["Generation 52<br/><small>Release</small>"]:::neutral
    n499["Generation 53<br/><small>Release</small>"]:::neutral
    n500["Generation 54<br/><small>Release</small>"]:::neutral
    n501["Generation 55<br/><small>Release</small>"]:::neutral
    n502["Generation 56<br/><small>Release</small>"]:::neutral
    n503["Generation 57<br/><small>Release</small>"]:::neutral
    n504["Generation 58<br/><small>Release</small>"]:::neutral
    n505["Generation 59<br/><small>Release</small>"]:::neutral
    n506["Generation 6<br/><small>Release</small>"]:::neutral
    n507["Generation 60<br/><small>Release</small>"]:::neutral
    n508["Generation 61<br/><small>Release</small>"]:::neutral
    n509["Generation 62<br/><small>Release</small>"]:::neutral
    n510["Generation 63<br/><small>Release</small>"]:::neutral
    n511["Generation 64<br/><small>Release</small>"]:::neutral
    n512["Generation 65<br/><small>Release</small>"]:::neutral
    n513["Generation 66<br/><small>Release</small>"]:::neutral
    n514["Generation 67<br/><small>Release</small>"]:::neutral
    n515["Generation 68<br/><small>Release</small>"]:::neutral
    n516["Generation 69<br/><small>Release</small>"]:::neutral
    n517["Generation 7<br/><small>Release</small>"]:::neutral
    n518["Generation 70<br/><small>Release</small>"]:::neutral
    n519["Generation 71<br/><small>Release</small>"]:::neutral
    n520["Generation 72<br/><small>Release</small>"]:::neutral
    n521["Generation 73<br/><small>Release</small>"]:::neutral
    n522["Generation 74<br/><small>Release</small>"]:::neutral
    n523["Generation 75<br/><small>Release</small>"]:::neutral
    n524["Generation 76<br/><small>Release</small>"]:::neutral
    n525["Generation 77<br/><small>Release</small>"]:::neutral
    n526["Generation 78<br/><small>Release</small>"]:::neutral
    n527["Generation 79<br/><small>Release</small>"]:::neutral
    n528["Generation 8<br/><small>Release</small>"]:::neutral
    n529["Generation 80<br/><small>Release</small>"]:::neutral
    n530["Generation 81<br/><small>Release</small>"]:::neutral
    n531["Generation 82<br/><small>Release</small>"]:::neutral
    n532["Generation 83<br/><small>Release</small>"]:::neutral
    n533["Generation 84<br/><small>Release</small>"]:::neutral
    n534["Generation 85<br/><small>Release</small>"]:::neutral
    n535["Generation 86<br/><small>Release</small>"]:::neutral
    n536["Generation 87<br/><small>Release</small>"]:::neutral
    n537["Generation 88<br/><small>Release</small>"]:::neutral
    n538["Generation 89<br/><small>Release</small>"]:::neutral
    n539["Generation 9<br/><small>Release</small>"]:::neutral
    n540["Generation 90<br/><small>Release</small>"]:::neutral
    n541["Generation 91<br/><small>Release</small>"]:::neutral
    n542["Generation 92<br/><small>Release</small>"]:::neutral
    n543["Generation 93<br/><small>Release</small>"]:::neutral
    n544["Generation 94<br/><small>Release</small>"]:::neutral
    n545["Generation 95<br/><small>Release</small>"]:::neutral
    n546["Generation 96<br/><small>Release</small>"]:::neutral
    n547["Generation 97<br/><small>Release</small>"]:::neutral
    n548["Generation 98<br/><small>Release</small>"]:::neutral
    n549["Generation 99<br/><small>Release</small>"]:::neutral
  end
  subgraph rendering["Trame · Rendering"]
    n550["The formats of a command's documents<br/><small>Technical choice</small>"]:::held
    n551["Documents in Markdown<br/><small>Technical choice</small>"]:::held
    n552["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n553["Kinds and views say what; renderers say how<br/><small>Architecture decision</small>"]:::held
    n554["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n555["The page in HTML<br/><small>Technical choice</small>"]:::held
    n556["Trame's documents, rendered by the library of documents<br/><small>Architecture decision</small>"]:::held
    n557["Figures in the terminal, as text<br/><small>Technical choice</small>"]:::held
    n558["The terminal in plain text<br/><small>Technical choice</small>"]:::held
  end
  subgraph scenarios["Trame · Scenarios"]
    n559["Add-ons, in the order chosen<br/><small>Scenario</small>"]:::held
    n560["What an audience asks is written before the body<br/><small>Scenario</small>"]:::held
    n561["An entry point for callers to identify, in the example<br/><small>Decision</small>"]:::neutral
    n562["A body amended runs amended<br/><small>Scenario</small>"]:::held
    n563["A day an amendment of a body is in force<br/><small>Decision</small>"]:::neutral
    n564["Each branch classed by what decides it<br/><small>Scenario</small>"]:::held
    n565["Branches to class<br/><small>Decision</small>"]:::neutral
    n566["The described engine compiles the example<br/><small>Scenario</small>"]:::held
    n567["V8 counts each way<br/><small>Scenario</small>"]:::held
    n568["The documents write in the decided language<br/><small>Scenario</small>"]:::held
    n569["How the documents write what they show, checked<br/><small>Decision</small>"]:::neutral
    n570["EngineReckons<br/><small>Scenario</small>"]:::held
    n571["Shape of the example<br/><small>Decision</small>"]:::neutral
    n572["C7: the example plays signing in and being admitted (SignedInDrivers), the rules that guard a reservation<br/><small>Amendment</small>"]:::neutral
    n573["Expected differences on the example<br/><small>Decision</small>"]:::neutral
    n574["The names the sample add-ons give, and the order a choice gives them in: the second first.<br/><small>Decision</small>"]:::neutral
    n575["The first sample add-on<br/><small>Function</small>"]:::held
    n576["The graph as before<br/><small>Scenario</small>"]:::held
    n577["An entry point guarded by rules, in the example<br/><small>Decision</small>"]:::neutral
    n578["C7, the end: the example's support cancels only up to the agent's limit, a third rule that guards (AboveTheirLimit)<br/><small>Amendment</small>"]:::neutral
    n579["The rules that guard an entry point are built with it<br/><small>Scenario</small>"]:::held
    n580["What the scenario of the judgment answers<br/><small>Decision</small>"]:::neutral
    n581["A project judges harder, never softer<br/><small>Scenario</small>"]:::held
    n582["The laws of the kinds hold<br/><small>Scenario</small>"]:::held
    n583["What the engine's reckoning is checked with<br/><small>Decision</small>"]:::neutral
    n584["A sample extension point<br/><small>Port</small>"]:::neutral
    n585["The sample add-ons, second first<br/><small>Technical choice</small>"]:::held
    n586["The second sample add-on<br/><small>Function</small>"]:::held
    n587["A file with a type error<br/><small>Decision</small>"]:::neutral
    n588["TypeScript 7 checks as TypeScript 6 does<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["Trame · SDLC"]
    n589["Advance<br/><small>Entry point</small>"]:::held
    n590["A generation advanced in one command<br/><small>Scenario</small>"]:::held
    n591["Who advances, and what changes<br/><small>Decision</small>"]:::neutral
    n592["Set the repository's settings<br/><small>Entry point</small>"]:::held
    n593["The decisions of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n594["The rules of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n595["GitHub merges once it holds, asked in a session<br/><small>Technical choice</small>"]:::unknown
    n596["GitHub merges once it holds, asked by its command line<br/><small>Technical choice</small>"]:::unknown
    n597["The candidate is checked by programs<br/><small>Obligation</small>"]:::neutral
    n598["The candidate plays the laws<br/><small>Check</small>"]:::unknown
    n599["The candidate runs on the machine<br/><small>Check</small>"]:::unknown
    n600["The commands Trame takes from std<br/><small>Technical choice</small>"]:::held
    n601["The commands Trame takes from libs/commands<br/><small>Technical choice</small>"]:::unknown
    n602["What the scenarios run is measured<br/><small>Check</small>"]:::unknown
    n603["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n604["The candidate engine<br/><small>Artefact</small>"]:::unknown
    n605["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n606["The engine is verified<br/><small>Obligation</small>"]:::neutral
    n607["How a generation is made<br/><small>Policy</small>"]:::neutral
    n608["The graph page<br/><small>Artefact</small>"]:::unknown
    n609["How the graph page is opened<br/><small>Decision</small>"]:::neutral
    n610["The graph page opens<br/><small>Check</small>"]:::unknown
    n611["What the scenario of the graph page shows<br/><small>Decision</small>"]:::neutral
    n612["What the graph page is asked<br/><small>Function</small>"]:::held
    n613["How a generation advances<br/><small>Decision</small>"]:::neutral
    n614["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n615["The keys our people declare are those GitHub publishes<br/><small>Check</small>"]:::unknown
    n616["The language serves what it says<br/><small>Obligation</small>"]:::neutral
    n617["The machine has what Trame needs<br/><small>Check</small>"]:::unknown
    n618["How the repository merges into main<br/><small>Decision</small>"]:::neutral
    n619["D2, decided on 4 and 5 December: the repository's site is published on GitHub Pages by its workflow (SiteWorkflow)<br/><small>Amendment</small>"]:::neutral
    n620["C7: libs/access is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n621["C4: libs/signatures is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n622["Trame's maintainers<br/><small>Role</small>"]:::neutral
    n623["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n624["How a change merges<br/><small>Policy</small>"]:::neutral
    n625["The next generation<br/><small>Shipment</small>"]:::unknown
    n626["One site, made from the graphs<br/><small>Architecture decision</small>"]:::unknown
    n627["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
    n628["Open the graph page<br/><small>Entry point</small>"]:::held
    n629["Trame's settings, as std's commands read them<br/><small>Scenario</small>"]:::held
    n630["Trame's history is read on GitHub<br/><small>Scenario</small>"]:::held
    n631["Trame's history, on GitHub<br/><small>Technical choice</small>"]:::held
    n632["The machines Trame runs on<br/><small>Decision</small>"]:::neutral
    n633["What the machine runs, for Trame<br/><small>Function</small>"]:::unknown
    n634["Trame's page carries its day, and links to its history<br/><small>Architecture decision</small>"]:::held
    n635["Where Trame is, on the machine<br/><small>Technical choice</small>"]:::held
    n636["Where Trame is on GitHub<br/><small>Function</small>"]:::held
    n637["How a version is carried across Trame's repository<br/><small>Function</small>"]:::held
    n638["How Trame's pull requests are opened<br/><small>Function</small>"]:::held
    n639["Trame's settings in the scenarios<br/><small>Technical choice</small>"]:::held
    n640["How Trame's site is made<br/><small>Function</small>"]:::held
    n641["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n642["trame plan runs in the engine<br/><small>Check</small>"]:::unknown
    n643["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n644["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n645["Read the repository's settings<br/><small>Entry point</small>"]:::held
    n646["The repository's projects<br/><small>Decision</small>"]:::neutral
    n647["C7: libs/access is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n648["C4: libs/signatures is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n649["The repository is read from GitHub<br/><small>Check</small>"]:::unknown
    n650["The repository left by hand, in the scenario<br/><small>Decision</small>"]:::neutral
    n651["The repository as decided<br/><small>Shipment</small>"]:::unknown
    n652["The repository's work on a machine<br/><small>Technical choice</small>"]:::unknown
    n653["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n654["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n655["The SDLC on the machine<br/><small>Technical choice</small>"]:::unknown
    n656["What the programs of Trame's SDLC say<br/><small>Message catalog</small>"]:::neutral
    n657["How the repository is set<br/><small>Policy</small>"]:::neutral
    n658["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
    n659["The repository's site<br/><small>Artefact</small>"]:::unknown
    n660["The way of the site<br/><small>Policy</small>"]:::neutral
    n661["The site Trame takes from std<br/><small>Technical choice</small>"]:::held
    n662["When the site is made on GitHub<br/><small>Decision</small>"]:::neutral
    n663["C7: libs/access is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n664["C4: libs/signatures is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n665["The site on GitHub Pages<br/><small>Shipment</small>"]:::unknown
    n666["What the repository's site holds<br/><small>Decision</small>"]:::neutral
    n667["The site's workflow<br/><small>Artefact</small>"]:::unknown
    n668["The engine<br/><small>Artefact</small>"]:::unknown
    n669["Trame's repository<br/><small>Decision</small>"]:::neutral
    n670["Trame's SDLC<br/><small>Component</small>"]:::neutral
    n671["What the machine must also have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph shipping["Trame · Shipping"]
    n672["Every way, checked<br/><small>Technical choice</small>"]:::held
    n673["The key git signs with<br/><small>Technical choice</small>"]:::held
    n674["A measure recorded<br/><small>Function</small>"]:::held
    n675["Where measures are kept<br/><small>Decision</small>"]:::neutral
    n676["No key, in the scenarios<br/><small>Technical choice</small>"]:::held
    n677["Our keys, read on GitHub<br/><small>Technical choice</small>"]:::unknown
    n678["Trame's ways of sealing<br/><small>Technical choice</small>"]:::held
    n679["The fingerprint of a program<br/><small>Decision</small>"]:::neutral
    n680["Who a program is given<br/><small>Function</small>"]:::held
    n681["Evidence of the SDLC<br/><small>Function</small>"]:::held
    n682["The ways of sealing, in the scenarios<br/><small>Technical choice</small>"]:::held
    n683["The plan of a run elsewhere<br/><small>Function</small>"]:::held
    n684["Ship only what holds<br/><small>Requirement</small>"]:::held
    n685["Criteria of shipping only what holds<br/><small>Acceptance criteria</small>"]:::held
    n686["Where the SDLC's evidence is kept<br/><small>Decision</small>"]:::neutral
  end
  subgraph standards["Trame · Standards"]
    n687["The inspector protocol<br/><small>Standard</small>"]:::neutral
    n688["Source maps<br/><small>Standard</small>"]:::neutral
    n689["tree-sitter API<br/><small>Standard</small>"]:::neutral
    n690["TypeScript compiler API<br/><small>Standard</small>"]:::neutral
  end
  subgraph syntax["Trame · Syntax"]
    n691["What the engine's analyses answer<br/><small>Decision</small>"]:::neutral
    n692["What a check answered by a query reads<br/><small>Decision</small>"]:::neutral
    n693["Checks of a body<br/><small>Function</small>"]:::held
    n694["Captures<br/><small>Standard</small>"]:::neutral
    n695["Categories of literals<br/><small>Decision</small>"]:::neutral
    n696["How a literal is shown<br/><small>Decision</small>"]:::neutral
    n697["Roles of a literal<br/><small>Message catalog</small>"]:::neutral
    n698["tree-sitter says what it keeps aside<br/><small>Architecture decision</small>"]:::held
    n699["Every language is read alike, with tree-sitter<br/><small>Architecture decision</small>"]:::held
    n700["std's languages, read by the engine<br/><small>Technical choice</small>"]:::held
    n701["Syntax reader<br/><small>Function</small>"]:::held
  end
  subgraph terraform["Trame · Terraform"]
    n702["Attribute<br/><small>Syntax element</small>"]:::held
    n703["Comment<br/><small>Syntax element</small>"]:::held
    n704["Text<br/><small>Syntax element</small>"]:::held
    n705["HCL<br/><small>Standard</small>"]:::neutral
    n706["Value<br/><small>Syntax element</small>"]:::held
    n707["Module call<br/><small>Syntax element</small>"]:::held
    n708["Terraform<br/><small>Language</small>"]:::held
    n709["Checks of a Terraform module<br/><small>Function</small>"]:::held
    n710["What Terraform's resources may do<br/><small>Decision</small>"]:::neutral
    n711["Terraform modules<br/><small>Standard</small>"]:::neutral
    n712["Terraform's types<br/><small>Standard</small>"]:::neutral
    n713["Terraform writer<br/><small>Function</small>"]:::held
  end
  subgraph typescript["Trame · TypeScript"]
    n714["Names of a program<br/><small>Decision</small>"]:::neutral
    n715["TypeScript writer<br/><small>Function</small>"]:::held
  end
  n30 -->|Deployed in| n13
  n30 -->|Deployed in| n29
  n30 -->|Depends on| n5
  n34 -->|Serves| n383
  n34 -->|Depends on| n43
  n34 -->|Depends on| n36
  n34 -->|Depends on| n38
  n37 -->|Serves| n383
  n37 -->|Applied by| n38
  n37 -->|Applied by| n34
  n39 -->|Serves| n383
  n39 -->|Applied by| n35
  n39 -->|Applied by| n43
  n39 -->|Applied by| n36
  n39 -->|Applied by| n34
  n40 -->|Serves| n375
  n40 -->|Depends on| n41
  n44 -->|Serves| n375
  n44 -->|Applied by| n45
  n45 -->|In| n1
  n45 -->|Serves| n376
  n46 -->|Verifies| n119
  n46 -->|Verifies| n106
  n46 -->|In| n29
  n46 -->|Depends on| n119
  n46 -->|Depends on| n33
  n46 -->|Depends on| n20
  n46 -->|Depends on| n18
  n46 -->|Depends on| n136
  n46 -->|Depends on| n686
  n46 -->|Depends on| n47
  n46 -->|Depends on| n140
  n46 -->|Depends on| n242
  n48 -->|Verifies| n96
  n48 -->|Verifies| n170
  n48 -->|In| n29
  n48 -->|Depends on| n96
  n48 -->|Depends on| n21
  n48 -->|Depends on| n33
  n48 -->|Depends on| n28
  n48 -->|Depends on| n20
  n48 -->|Depends on| n18
  n48 -->|Depends on| n136
  n48 -->|Depends on| n6
  n48 -->|Depends on| n8
  n48 -->|Depends on| n140
  n48 -->|Depends on| n231
  n48 -->|Depends on| n49
  n48 -->|Depends on| n242
  n50 -->|Verifies| n96
  n50 -->|In| n29
  n50 -->|Depends on| n96
  n50 -->|Depends on| n21
  n50 -->|Depends on| n33
  n50 -->|Depends on| n28
  n50 -->|Depends on| n20
  n50 -->|Depends on| n18
  n50 -->|Depends on| n136
  n50 -->|Depends on| n6
  n50 -->|Depends on| n8
  n50 -->|Depends on| n140
  n50 -->|Depends on| n231
  n50 -->|Depends on| n49
  n50 -->|Depends on| n199
  n50 -->|Depends on| n232
  n50 -->|Depends on| n242
  n53 -->|Verifies| n701
  n53 -->|Verifies| n693
  n53 -->|Verifies| n332
  n53 -->|In| n29
  n53 -->|Depends on| n701
  n53 -->|Depends on| n693
  n53 -->|Depends on| n54
  n53 -->|Depends on| n235
  n53 -->|Depends on| n242
  n56 -->|Verifies| n298
  n56 -->|Verifies| n297
  n56 -->|In| n29
  n56 -->|Depends on| n5
  n56 -->|Depends on| n28
  n56 -->|Depends on| n140
  n56 -->|Depends on| n94
  n56 -->|Depends on| n241
  n56 -->|Depends on| n134
  n56 -->|Depends on| n242
  n57 -->|Verifies| n99
  n57 -->|Verifies| n100
  n57 -->|Verifies| n164
  n57 -->|Verifies| n715
  n57 -->|Verifies| n713
  n57 -->|Verifies| n203
  n57 -->|Verifies| n321
  n57 -->|In| n29
  n57 -->|Depends on| n99
  n57 -->|Depends on| n33
  n57 -->|Depends on| n28
  n57 -->|Depends on| n140
  n57 -->|Depends on| n136
  n57 -->|Depends on| n52
  n57 -->|Depends on| n133
  n57 -->|Depends on| n232
  n57 -->|Depends on| n242
  n58 -->|Verifies| n124
  n58 -->|In| n29
  n58 -->|Depends on| n124
  n58 -->|Depends on| n21
  n58 -->|Depends on| n33
  n58 -->|Depends on| n140
  n58 -->|Depends on| n52
  n58 -->|Depends on| n87
  n58 -->|Depends on| n242
  n59 -->|Verifies| n118
  n59 -->|In| n29
  n59 -->|Depends on| n118
  n59 -->|Depends on| n33
  n59 -->|Depends on| n28
  n59 -->|Depends on| n20
  n59 -->|Depends on| n18
  n59 -->|Depends on| n136
  n59 -->|Depends on| n140
  n59 -->|Depends on| n232
  n59 -->|Depends on| n242
  n60 -->|Verifies| n104
  n60 -->|Verifies| n186
  n60 -->|Verifies| n317
  n60 -->|Verifies| n147
  n60 -->|Verifies| n148
  n60 -->|Verifies| n152
  n60 -->|Verifies| n159
  n60 -->|Verifies| n154
  n60 -->|Verifies| n156
  n60 -->|Verifies| n157
  n60 -->|Verifies| n158
  n60 -->|Verifies| n155
  n60 -->|Verifies| n153
  n60 -->|In| n29
  n60 -->|Depends on| n104
  n60 -->|Depends on| n21
  n60 -->|Depends on| n28
  n60 -->|Depends on| n149
  n60 -->|Depends on| n140
  n60 -->|Depends on| n232
  n60 -->|Depends on| n242
  n61 -->|Verifies| n114
  n61 -->|Verifies| n183
  n61 -->|Verifies| n168
  n61 -->|Verifies| n194
  n61 -->|In| n29
  n61 -->|Depends on| n114
  n61 -->|Depends on| n140
  n61 -->|Depends on| n136
  n61 -->|Depends on| n242
  n62 -->|Verifies| n105
  n62 -->|Verifies| n681
  n62 -->|In| n29
  n62 -->|Depends on| n105
  n62 -->|Depends on| n681
  n62 -->|Depends on| n8
  n62 -->|Depends on| n20
  n62 -->|Depends on| n18
  n62 -->|Depends on| n136
  n62 -->|Depends on| n3
  n62 -->|Depends on| n47
  n62 -->|Depends on| n82
  n62 -->|Depends on| n242
  n63 -->|Verifies| n119
  n63 -->|Verifies| n106
  n63 -->|In| n29
  n63 -->|Depends on| n119
  n63 -->|Depends on| n33
  n63 -->|Depends on| n20
  n63 -->|Depends on| n18
  n63 -->|Depends on| n136
  n63 -->|Depends on| n686
  n63 -->|Depends on| n82
  n63 -->|Depends on| n140
  n63 -->|Depends on| n242
  n64 -->|Verifies| n108
  n64 -->|In| n29
  n64 -->|Depends on| n108
  n64 -->|Depends on| n86
  n64 -->|Depends on| n242
  n65 -->|Verifies| n109
  n65 -->|In| n29
  n65 -->|Depends on| n109
  n65 -->|Depends on| n33
  n65 -->|Depends on| n140
  n65 -->|Depends on| n242
  n66 -->|Verifies| n166
  n66 -->|Verifies| n185
  n66 -->|In| n29
  n66 -->|Depends on| n166
  n66 -->|Depends on| n21
  n66 -->|Depends on| n20
  n66 -->|Depends on| n3
  n66 -->|Depends on| n88
  n66 -->|Depends on| n82
  n66 -->|Depends on| n681
  n66 -->|Depends on| n8
  n66 -->|Depends on| n242
  n67 -->|Verifies| n127
  n67 -->|In| n29
  n67 -->|Depends on| n127
  n67 -->|Depends on| n166
  n67 -->|Depends on| n193
  n67 -->|Depends on| n20
  n67 -->|Depends on| n28
  n67 -->|Depends on| n140
  n67 -->|Depends on| n232
  n67 -->|Depends on| n242
  n68 -->|Verifies| n102
  n68 -->|Verifies| n116
  n68 -->|Verifies| n110
  n68 -->|In| n29
  n68 -->|Depends on| n102
  n68 -->|Depends on| n110
  n68 -->|Depends on| n21
  n68 -->|Depends on| n28
  n68 -->|Depends on| n140
  n68 -->|Depends on| n82
  n68 -->|Depends on| n242
  n69 -->|Verifies| n122
  n69 -->|Verifies| n201
  n69 -->|Verifies| n291
  n69 -->|In| n29
  n69 -->|Depends on| n122
  n69 -->|Depends on| n21
  n69 -->|Depends on| n33
  n69 -->|Depends on| n28
  n69 -->|Depends on| n20
  n69 -->|Depends on| n18
  n69 -->|Depends on| n136
  n69 -->|Depends on| n88
  n69 -->|Depends on| n82
  n69 -->|Depends on| n140
  n69 -->|Depends on| n242
  n69 -->|Depends on| n686
  n70 -->|Verifies| n129
  n70 -->|Verifies| n312
  n70 -->|Verifies| n290
  n70 -->|Verifies| n306
  n70 -->|In| n29
  n70 -->|Depends on| n129
  n70 -->|Depends on| n21
  n70 -->|Depends on| n33
  n70 -->|Depends on| n6
  n70 -->|Depends on| n20
  n70 -->|Depends on| n18
  n70 -->|Depends on| n136
  n70 -->|Depends on| n88
  n70 -->|Depends on| n82
  n70 -->|Depends on| n140
  n70 -->|Depends on| n242
  n70 -->|Depends on| n135
  n70 -->|Depends on| n8
  n71 -->|Verifies| n112
  n71 -->|Verifies| n114
  n71 -->|Verifies| n173
  n71 -->|Verifies| n188
  n71 -->|Verifies| n674
  n71 -->|Verifies| n115
  n71 -->|Verifies| n166
  n71 -->|In| n29
  n71 -->|Depends on| n112
  n71 -->|Depends on| n114
  n71 -->|Depends on| n115
  n71 -->|Depends on| n0
  n71 -->|Depends on| n28
  n71 -->|Depends on| n21
  n71 -->|Depends on| n8
  n71 -->|Depends on| n6
  n71 -->|Depends on| n18
  n71 -->|Depends on| n136
  n71 -->|Depends on| n675
  n71 -->|Depends on| n140
  n71 -->|Depends on| n72
  n71 -->|Depends on| n242
  n73 -->|Verifies| n101
  n73 -->|Verifies| n307
  n73 -->|In| n29
  n73 -->|Depends on| n101
  n73 -->|Depends on| n21
  n73 -->|Depends on| n33
  n73 -->|Depends on| n28
  n73 -->|Depends on| n88
  n73 -->|Depends on| n140
  n73 -->|Depends on| n242
  n73 -->|Depends on| n257
  n74 -->|Verifies| n128
  n74 -->|Verifies| n312
  n74 -->|Verifies| n290
  n74 -->|In| n29
  n74 -->|Depends on| n128
  n74 -->|Depends on| n21
  n74 -->|Depends on| n33
  n74 -->|Depends on| n20
  n74 -->|Depends on| n18
  n74 -->|Depends on| n136
  n74 -->|Depends on| n88
  n74 -->|Depends on| n140
  n74 -->|Depends on| n242
  n75 -->|Verifies| n117
  n75 -->|In| n29
  n75 -->|Depends on| n117
  n75 -->|Depends on| n114
  n75 -->|Depends on| n140
  n75 -->|Depends on| n242
  n76 -->|Verifies| n103
  n76 -->|Verifies| n146
  n76 -->|In| n29
  n76 -->|Depends on| n103
  n76 -->|Depends on| n21
  n76 -->|Depends on| n33
  n76 -->|Depends on| n88
  n76 -->|Depends on| n82
  n76 -->|Depends on| n140
  n76 -->|Depends on| n242
  n77 -->|Verifies| n118
  n77 -->|Verifies| n180
  n77 -->|Verifies| n166
  n77 -->|In| n29
  n77 -->|Depends on| n118
  n77 -->|Depends on| n21
  n77 -->|Depends on| n33
  n77 -->|Depends on| n20
  n77 -->|Depends on| n18
  n77 -->|Depends on| n136
  n77 -->|Depends on| n140
  n77 -->|Depends on| n88
  n77 -->|Depends on| n55
  n77 -->|Depends on| n242
  n79 -->|Verifies| n680
  n79 -->|In| n29
  n79 -->|Depends on| n680
  n79 -->|Depends on| n78
  n79 -->|Depends on| n140
  n79 -->|Depends on| n242
  n80 -->|Verifies| n102
  n80 -->|Verifies| n116
  n80 -->|Verifies| n110
  n80 -->|Verifies| n123
  n80 -->|In| n29
  n80 -->|Depends on| n102
  n80 -->|Depends on| n110
  n80 -->|Depends on| n116
  n80 -->|Depends on| n114
  n80 -->|Depends on| n21
  n80 -->|Depends on| n28
  n80 -->|Depends on| n140
  n80 -->|Depends on| n82
  n80 -->|Depends on| n232
  n80 -->|Depends on| n242
  n81 -->|Verifies| n111
  n81 -->|Verifies| n95
  n81 -->|Verifies| n126
  n81 -->|In| n29
  n81 -->|Depends on| n111
  n81 -->|Depends on| n21
  n81 -->|Depends on| n33
  n81 -->|Depends on| n20
  n81 -->|Depends on| n18
  n81 -->|Depends on| n138
  n81 -->|Depends on| n82
  n81 -->|Depends on| n140
  n81 -->|Depends on| n242
  n81 -->|Depends on| n143
  n81 -->|Depends on| n136
  n83 -->|Verifies| n111
  n83 -->|Verifies| n120
  n83 -->|Verifies| n126
  n83 -->|In| n29
  n83 -->|Depends on| n111
  n83 -->|Depends on| n21
  n83 -->|Depends on| n33
  n83 -->|Depends on| n20
  n83 -->|Depends on| n18
  n83 -->|Depends on| n136
  n83 -->|Depends on| n88
  n83 -->|Depends on| n82
  n83 -->|Depends on| n138
  n83 -->|Depends on| n199
  n83 -->|Depends on| n140
  n83 -->|Depends on| n242
  n83 -->|Depends on| n135
  n83 -->|Depends on| n143
  n84 -->|Verifies| n118
  n84 -->|Verifies| n180
  n84 -->|In| n29
  n84 -->|Depends on| n118
  n84 -->|Depends on| n8
  n84 -->|Depends on| n6
  n84 -->|Depends on| n28
  n84 -->|Depends on| n20
  n84 -->|Depends on| n18
  n84 -->|Depends on| n136
  n84 -->|Depends on| n140
  n84 -->|Depends on| n187
  n84 -->|Depends on| n51
  n84 -->|Depends on| n240
  n84 -->|Depends on| n242
  n85 -->|Verifies| n121
  n85 -->|Verifies| n291
  n85 -->|In| n29
  n85 -->|Depends on| n121
  n85 -->|Depends on| n21
  n85 -->|Depends on| n33
  n85 -->|Depends on| n140
  n85 -->|Depends on| n242
  n85 -->|Depends on| n135
  n85 -->|Depends on| n82
  n89 -->|Verifies| n125
  n89 -->|Verifies| n119
  n89 -->|Verifies| n106
  n89 -->|Verifies| n681
  n89 -->|Verifies| n107
  n89 -->|Verifies| n189
  n89 -->|Verifies| n683
  n89 -->|Verifies| n299
  n89 -->|Verifies| n170
  n89 -->|In| n29
  n89 -->|Depends on| n125
  n89 -->|Depends on| n119
  n89 -->|Depends on| n21
  n89 -->|Depends on| n33
  n89 -->|Depends on| n28
  n89 -->|Depends on| n20
  n89 -->|Depends on| n18
  n89 -->|Depends on| n7
  n89 -->|Depends on| n8
  n89 -->|Depends on| n166
  n89 -->|Depends on| n3
  n89 -->|Depends on| n233
  n89 -->|Depends on| n136
  n89 -->|Depends on| n686
  n89 -->|Depends on| n88
  n89 -->|Depends on| n82
  n89 -->|Depends on| n140
  n89 -->|Depends on| n242
  n90 -->|Verifies| n125
  n90 -->|Verifies| n189
  n90 -->|In| n29
  n90 -->|Depends on| n125
  n90 -->|Depends on| n21
  n90 -->|Depends on| n28
  n90 -->|Depends on| n20
  n90 -->|Depends on| n18
  n90 -->|Depends on| n7
  n90 -->|Depends on| n8
  n90 -->|Depends on| n166
  n90 -->|Depends on| n3
  n90 -->|Depends on| n189
  n90 -->|Depends on| n232
  n90 -->|Depends on| n136
  n90 -->|Depends on| n686
  n90 -->|Depends on| n88
  n90 -->|Depends on| n82
  n90 -->|Depends on| n140
  n90 -->|Depends on| n242
  n91 -->|Verifies| n709
  n91 -->|In| n29
  n91 -->|Depends on| n701
  n91 -->|Depends on| n708
  n91 -->|Depends on| n709
  n91 -->|Depends on| n92
  n91 -->|Depends on| n242
  n93 -->|Verifies| n97
  n93 -->|Verifies| n98
  n93 -->|Verifies| n288
  n93 -->|In| n29
  n93 -->|Depends on| n97
  n93 -->|Depends on| n33
  n93 -->|Depends on| n20
  n93 -->|Depends on| n18
  n93 -->|Depends on| n140
  n93 -->|Depends on| n51
  n93 -->|Depends on| n242
  n95 -->|Serves| n375
  n95 -->|Depends on| n195
  n95 -->|Depends on| n232
  n96 -->|Serves| n375
  n96 -->|Part of| n30
  n96 -->|Depends on| n114
  n96 -->|Depends on| n170
  n96 -->|Depends on| n140
  n96 -->|Depends on| n136
  n96 -->|Depends on| n198
  n96 -->|Depends on| n196
  n96 -->|Depends on| n285
  n96 -->|Depends on| n323
  n96 -->|Depends on| n141
  n96 -->|Depends on| n22
  n96 -->|Depends on| n7
  n96 -->|Depends on| n6
  n96 -->|Depends on| n8
  n96 -->|Depends on| n18
  n96 -->|Depends on| n9
  n96 -->|Depends on| n171
  n96 -->|Depends on| n27
  n96 -->|Depends on| n232
  n96 -->|Depends on| n231
  n96 -->|Depends on| n199
  n96 -->|Depends on| n200
  n96 -->|Depends on| n202
  n96 -->|Depends on| n201
  n96 -->|Depends on| n3
  n96 -->|Depends on| n185
  n96 -->|Depends on| n135
  n97 -->|Serves| n382
  n97 -->|Part of| n30
  n97 -->|Depends on| n114
  n97 -->|Depends on| n98
  n97 -->|Depends on| n0
  n97 -->|Depends on| n27
  n97 -->|Depends on| n232
  n98 -->|Serves| n382
  n98 -->|Depends on| n114
  n98 -->|Depends on| n181
  n98 -->|Depends on| n19
  n98 -->|Depends on| n187
  n98 -->|Depends on| n185
  n98 -->|Depends on| n136
  n98 -->|Depends on| n18
  n98 -->|Depends on| n232
  n98 -->|Depends on| n130
  n99 -->|Serves| n375
  n99 -->|Part of| n30
  n99 -->|Depends on| n114
  n99 -->|Depends on| n100
  n99 -->|Depends on| n8
  n99 -->|Depends on| n18
  n99 -->|Depends on| n27
  n99 -->|Depends on| n232
  n100 -->|Serves| n375
  n100 -->|Depends on| n114
  n100 -->|Depends on| n164
  n100 -->|Depends on| n232
  n101 -->|Serves| n382
  n101 -->|Part of| n30
  n101 -->|Depends on| n114
  n101 -->|Depends on| n17
  n101 -->|Depends on| n257
  n101 -->|Depends on| n136
  n101 -->|Depends on| n6
  n101 -->|Depends on| n8
  n101 -->|Depends on| n18
  n101 -->|Depends on| n265
  n101 -->|Depends on| n27
  n101 -->|Depends on| n232
  n102 -->|Serves| n375
  n102 -->|Part of| n30
  n102 -->|Depends on| n140
  n102 -->|Depends on| n114
  n102 -->|Depends on| n123
  n102 -->|Depends on| n166
  n102 -->|Depends on| n193
  n102 -->|Depends on| n100
  n102 -->|Depends on| n116
  n102 -->|Depends on| n8
  n102 -->|Depends on| n18
  n102 -->|Depends on| n20
  n102 -->|Depends on| n27
  n102 -->|Depends on| n232
  n102 -->|Depends on| n0
  n102 -->|Depends on| n117
  n102 -->|Depends on| n115
  n103 -->|Serves| n375
  n103 -->|Part of| n30
  n103 -->|Depends on| n114
  n103 -->|Depends on| n164
  n103 -->|Depends on| n100
  n103 -->|Depends on| n2
  n103 -->|Depends on| n146
  n103 -->|Depends on| n268
  n103 -->|Depends on| n145
  n103 -->|Depends on| n6
  n103 -->|Depends on| n8
  n103 -->|Depends on| n18
  n103 -->|Depends on| n27
  n103 -->|Depends on| n232
  n104 -->|Serves| n375
  n104 -->|Part of| n30
  n104 -->|Depends on| n114
  n104 -->|Depends on| n150
  n104 -->|Depends on| n27
  n104 -->|Depends on| n232
  n104 -->|Depends on| n95
  n105 -->|Serves| n684
  n105 -->|Depends on| n681
  n105 -->|Depends on| n6
  n105 -->|Depends on| n18
  n105 -->|Depends on| n232
  n106 -->|Serves| n684
  n106 -->|Depends on| n140
  n106 -->|Depends on| n681
  n106 -->|Depends on| n232
  n107 -->|Serves| n375
  n107 -->|Depends on| n95
  n107 -->|Depends on| n232
  n108 -->|Serves| n375
  n108 -->|Depends on| n32
  n109 -->|Serves| n375
  n109 -->|Part of| n30
  n109 -->|Depends on| n114
  n109 -->|Depends on| n108
  n109 -->|Depends on| n6
  n109 -->|Depends on| n8
  n109 -->|Depends on| n18
  n109 -->|Depends on| n27
  n109 -->|Depends on| n140
  n109 -->|Depends on| n232
  n110 -->|Serves| n375
  n110 -->|Part of| n30
  n110 -->|Depends on| n114
  n110 -->|Depends on| n116
  n110 -->|Depends on| n193
  n110 -->|Depends on| n27
  n110 -->|Depends on| n232
  n111 -->|Serves| n382
  n111 -->|Part of| n30
  n111 -->|Depends on| n114
  n111 -->|Depends on| n136
  n111 -->|Depends on| n185
  n111 -->|Depends on| n19
  n111 -->|Depends on| n138
  n111 -->|Depends on| n199
  n111 -->|Depends on| n6
  n111 -->|Depends on| n8
  n111 -->|Depends on| n18
  n111 -->|Depends on| n27
  n111 -->|Depends on| n232
  n111 -->|Depends on| n20
  n111 -->|Depends on| n140
  n111 -->|Depends on| n120
  n111 -->|Depends on| n135
  n111 -->|Depends on| n95
  n111 -->|Depends on| n116
  n111 -->|Depends on| n126
  n111 -->|Depends on| n170
  n112 -->|Serves| n375
  n112 -->|Part of| n30
  n112 -->|Depends on| n114
  n112 -->|Depends on| n4
  n112 -->|Depends on| n27
  n113 -->|Serves| n383
  n113 -->|Applied by| n112
  n113 -->|Applied by| n173
  n113 -->|Applied by| n674
  n113 -->|Applied by| n675
  n114 -->|Serves| n375
  n114 -->|Depends on| n140
  n114 -->|Depends on| n166
  n114 -->|Depends on| n165
  n114 -->|Depends on| n178
  n114 -->|Depends on| n193
  n114 -->|Depends on| n180
  n114 -->|Depends on| n27
  n114 -->|Depends on| n20
  n114 -->|Depends on| n3
  n114 -->|Depends on| n380
  n114 -->|Depends on| n232
  n114 -->|Depends on| n136
  n114 -->|Depends on| n187
  n114 -->|Depends on| n116
  n114 -->|Depends on| n134
  n114 -->|Depends on| n181
  n114 -->|Depends on| n18
  n114 -->|Depends on| n6
  n114 -->|Depends on| n701
  n114 -->|Depends on| n183
  n114 -->|Depends on| n168
  n114 -->|Depends on| n173
  n114 -->|Depends on| n194
  n114 -->|Depends on| n185
  n115 -->|Serves| n375
  n115 -->|Depends on| n98
  n115 -->|Depends on| n106
  n115 -->|Depends on| n105
  n115 -->|Depends on| n681
  n115 -->|Depends on| n674
  n115 -->|Depends on| n107
  n115 -->|Depends on| n18
  n116 -->|Serves| n375
  n116 -->|Depends on| n195
  n116 -->|Depends on| n232
  n117 -->|Serves| n375
  n117 -->|Depends on| n270
  n117 -->|Depends on| n100
  n117 -->|Depends on| n164
  n117 -->|Depends on| n2
  n117 -->|Depends on| n146
  n117 -->|Depends on| n268
  n117 -->|Depends on| n18
  n117 -->|Depends on| n232
  n118 -->|Serves| n382
  n118 -->|Part of| n30
  n118 -->|Depends on| n114
  n118 -->|Depends on| n180
  n118 -->|Depends on| n8
  n118 -->|Depends on| n27
  n118 -->|Depends on| n232
  n119 -->|Serves| n684
  n119 -->|Part of| n30
  n119 -->|Depends on| n140
  n119 -->|Depends on| n114
  n119 -->|Depends on| n106
  n119 -->|Depends on| n681
  n119 -->|Depends on| n107
  n119 -->|Depends on| n8
  n119 -->|Depends on| n18
  n119 -->|Depends on| n27
  n119 -->|Depends on| n232
  n120 -->|Serves| n382
  n121 -->|Serves| n382
  n121 -->|Part of| n30
  n121 -->|Depends on| n114
  n121 -->|Depends on| n136
  n121 -->|Depends on| n185
  n121 -->|Depends on| n135
  n121 -->|Depends on| n6
  n121 -->|Depends on| n7
  n121 -->|Depends on| n18
  n121 -->|Depends on| n27
  n121 -->|Depends on| n232
  n122 -->|Serves| n382
  n122 -->|Part of| n30
  n122 -->|Depends on| n114
  n122 -->|Depends on| n136
  n122 -->|Depends on| n185
  n122 -->|Depends on| n181
  n122 -->|Depends on| n229
  n122 -->|Depends on| n228
  n122 -->|Depends on| n202
  n122 -->|Depends on| n201
  n122 -->|Depends on| n6
  n122 -->|Depends on| n8
  n122 -->|Depends on| n7
  n122 -->|Depends on| n18
  n122 -->|Depends on| n9
  n122 -->|Depends on| n171
  n122 -->|Depends on| n3
  n122 -->|Depends on| n27
  n122 -->|Depends on| n232
  n122 -->|Depends on| n231
  n122 -->|Depends on| n203
  n122 -->|Depends on| n125
  n122 -->|Depends on| n140
  n123 -->|Serves| n375
  n123 -->|Depends on| n114
  n123 -->|Depends on| n193
  n123 -->|Depends on| n27
  n124 -->|Serves| n375
  n124 -->|Part of| n30
  n124 -->|Depends on| n99
  n124 -->|Depends on| n20
  n125 -->|Serves| n684
  n125 -->|Part of| n30
  n125 -->|Depends on| n140
  n125 -->|Depends on| n114
  n125 -->|Depends on| n103
  n125 -->|Depends on| n164
  n125 -->|Depends on| n100
  n125 -->|Depends on| n681
  n125 -->|Depends on| n107
  n125 -->|Depends on| n683
  n125 -->|Depends on| n684
  n125 -->|Depends on| n2
  n125 -->|Depends on| n146
  n125 -->|Depends on| n679
  n125 -->|Depends on| n20
  n125 -->|Depends on| n116
  n125 -->|Depends on| n6
  n125 -->|Depends on| n8
  n125 -->|Depends on| n18
  n125 -->|Depends on| n27
  n125 -->|Depends on| n170
  n125 -->|Depends on| n232
  n125 -->|Depends on| n117
  n125 -->|Depends on| n701
  n125 -->|Depends on| n680
  n125 -->|Depends on| n115
  n125 -->|Depends on| n0
  n126 -->|Serves| n382
  n126 -->|Depends on| n143
  n126 -->|Depends on| n138
  n126 -->|Depends on| n136
  n126 -->|Depends on| n185
  n126 -->|Depends on| n120
  n126 -->|Depends on| n6
  n126 -->|Depends on| n18
  n126 -->|Depends on| n232
  n127 -->|Serves| n375
  n127 -->|Part of| n30
  n127 -->|Depends on| n114
  n127 -->|Depends on| n166
  n127 -->|Depends on| n193
  n127 -->|Depends on| n178
  n127 -->|Depends on| n27
  n127 -->|Depends on| n232
  n128 -->|Serves| n382
  n128 -->|Part of| n30
  n128 -->|Depends on| n114
  n128 -->|Depends on| n6
  n128 -->|Depends on| n8
  n128 -->|Depends on| n18
  n128 -->|Depends on| n265
  n128 -->|Depends on| n20
  n128 -->|Depends on| n140
  n128 -->|Depends on| n27
  n128 -->|Depends on| n232
  n129 -->|Serves| n382
  n129 -->|Part of| n30
  n129 -->|Depends on| n114
  n129 -->|Depends on| n136
  n129 -->|Depends on| n185
  n129 -->|Depends on| n6
  n129 -->|Depends on| n8
  n129 -->|Depends on| n135
  n129 -->|Depends on| n19
  n129 -->|Depends on| n199
  n129 -->|Depends on| n18
  n129 -->|Depends on| n16
  n129 -->|Depends on| n256
  n129 -->|Depends on| n27
  n129 -->|Depends on| n232
  n129 -->|Depends on| n20
  n129 -->|Depends on| n140
  n129 -->|Depends on| n192
  n146 -->|Serves| n375
  n146 -->|Depends on| n14
  n146 -->|Depends on| n144
  n147 -->|Serves| n375
  n147 -->|Depends on| n232
  n148 -->|Implements| n150
  n148 -->|Depends on| n3
  n148 -->|Depends on| n147
  n148 -->|Depends on| n232
  n151 -->|Chooses| n148
  n151 -->|Chooses| n152
  n151 -->|Chooses| n159
  n151 -->|Chooses| n154
  n151 -->|Chooses| n156
  n151 -->|Chooses| n157
  n151 -->|Chooses| n158
  n151 -->|Chooses| n155
  n151 -->|Chooses| n153
  n151 -->|In| n13
  n151 -->|In| n29
  n152 -->|Implements| n150
  n152 -->|Depends on| n7
  n152 -->|Depends on| n6
  n152 -->|Depends on| n8
  n152 -->|Depends on| n18
  n152 -->|Depends on| n149
  n152 -->|Depends on| n147
  n152 -->|Depends on| n232
  n153 -->|Implements| n150
  n153 -->|Depends on| n7
  n153 -->|Depends on| n6
  n153 -->|Depends on| n8
  n153 -->|Depends on| n16
  n153 -->|Depends on| n136
  n153 -->|Depends on| n18
  n153 -->|Depends on| n147
  n153 -->|Depends on| n232
  n154 -->|Implements| n150
  n154 -->|Depends on| n7
  n154 -->|Depends on| n8
  n154 -->|Depends on| n22
  n154 -->|Depends on| n18
  n154 -->|Depends on| n149
  n154 -->|Depends on| n147
  n154 -->|Depends on| n232
  n155 -->|Implements| n150
  n155 -->|Depends on| n17
  n155 -->|Depends on| n20
  n155 -->|Depends on| n147
  n155 -->|Depends on| n232
  n156 -->|Implements| n150
  n156 -->|Depends on| n7
  n156 -->|Depends on| n8
  n156 -->|Depends on| n11
  n156 -->|Depends on| n18
  n156 -->|Depends on| n149
  n156 -->|Depends on| n147
  n156 -->|Depends on| n232
  n157 -->|Implements| n150
  n157 -->|Depends on| n147
  n157 -->|Depends on| n232
  n158 -->|Implements| n150
  n158 -->|Depends on| n3
  n158 -->|Depends on| n149
  n158 -->|Depends on| n147
  n158 -->|Depends on| n232
  n159 -->|Implements| n150
  n159 -->|Depends on| n7
  n159 -->|Depends on| n8
  n159 -->|Depends on| n20
  n159 -->|Depends on| n18
  n159 -->|Depends on| n149
  n159 -->|Depends on| n147
  n159 -->|Depends on| n232
  n160 -->|In| n13
  n160 -->|In| n25
  n160 -->|In| n29
  n160 -->|In| n1
  n160 -->|Serves| n382
  n162 -->|Serves| n382
  n162 -->|Applied by| n160
  n162 -->|Applied by| n238
  n163 -->|Serves| n382
  n164 -->|Serves| n375
  n164 -->|Depends on| n140
  n164 -->|Depends on| n136
  n164 -->|Depends on| n18
  n164 -->|Depends on| n195
  n164 -->|Depends on| n19
  n164 -->|Depends on| n203
  n164 -->|Depends on| n233
  n164 -->|Depends on| n135
  n165 -->|Serves| n375
  n165 -->|Depends on| n131
  n165 -->|Depends on| n184
  n165 -->|Depends on| n187
  n165 -->|Depends on| n19
  n165 -->|Depends on| n136
  n165 -->|Depends on| n243
  n165 -->|Depends on| n189
  n165 -->|Depends on| n140
  n166 -->|Serves| n375
  n166 -->|Depends on| n136
  n166 -->|Depends on| n380
  n166 -->|Depends on| n167
  n166 -->|Depends on| n187
  n166 -->|Depends on| n184
  n166 -->|Depends on| n14
  n166 -->|Depends on| n6
  n166 -->|Depends on| n18
  n166 -->|Depends on| n190
  n166 -->|Depends on| n185
  n166 -->|Depends on| n175
  n166 -->|Depends on| n195
  n166 -->|Depends on| n203
  n166 -->|Depends on| n19
  n166 -->|Depends on| n233
  n166 -->|Depends on| n172
  n166 -->|Depends on| n170
  n166 -->|Depends on| n11
  n166 -->|Depends on| n176
  n166 -->|Depends on| n692
  n166 -->|Depends on| n691
  n166 -->|Depends on| n694
  n166 -->|Depends on| n34
  n166 -->|Depends on| n35
  n166 -->|Depends on| n4
  n167 -->|Serves| n375
  n168 -->|Serves| n375
  n168 -->|Depends on| n140
  n168 -->|Depends on| n188
  n168 -->|Depends on| n3
  n168 -->|Depends on| n240
  n170 -->|Serves| n375
  n170 -->|Depends on| n136
  n170 -->|Depends on| n198
  n170 -->|Depends on| n185
  n170 -->|Depends on| n6
  n170 -->|Depends on| n18
  n170 -->|Depends on| n9
  n170 -->|Depends on| n171
  n172 -->|Serves| n375
  n173 -->|Serves| n375
  n173 -->|Depends on| n140
  n173 -->|Depends on| n188
  n173 -->|Depends on| n240
  n174 -->|Serves| n375
  n175 -->|Serves| n375
  n175 -->|Depends on| n19
  n175 -->|Depends on| n233
  n175 -->|Depends on| n184
  n175 -->|Depends on| n187
  n175 -->|Depends on| n161
  n175 -->|Depends on| n174
  n175 -->|Depends on| n384
  n175 -->|Depends on| n136
  n175 -->|Depends on| n265
  n175 -->|Depends on| n163
  n175 -->|Depends on| n172
  n176 -->|Serves| n375
  n176 -->|Depends on| n380
  n176 -->|Depends on| n233
  n178 -->|Serves| n375
  n178 -->|Depends on| n10
  n178 -->|Depends on| n203
  n178 -->|Depends on| n137
  n178 -->|Depends on| n136
  n178 -->|Depends on| n377
  n178 -->|Depends on| n374
  n178 -->|Depends on| n174
  n178 -->|Depends on| n378
  n178 -->|Depends on| n379
  n178 -->|Depends on| n187
  n178 -->|Depends on| n6
  n178 -->|Depends on| n18
  n178 -->|Depends on| n185
  n178 -->|Depends on| n175
  n178 -->|Depends on| n19
  n178 -->|Depends on| n135
  n178 -->|Depends on| n239
  n178 -->|Depends on| n211
  n178 -->|Depends on| n205
  n178 -->|Depends on| n207
  n178 -->|Depends on| n215
  n178 -->|Depends on| n224
  n178 -->|Depends on| n221
  n178 -->|Depends on| n219
  n178 -->|Depends on| n209
  n179 -->|Serves| n223
  n179 -->|Applied by| n178
  n179 -->|Applied by| n193
  n180 -->|Serves| n382
  n180 -->|Depends on| n136
  n180 -->|Depends on| n187
  n180 -->|Depends on| n6
  n180 -->|Depends on| n18
  n180 -->|Depends on| n19
  n180 -->|Depends on| n240
  n181 -->|Serves| n382
  n181 -->|Depends on| n184
  n181 -->|Depends on| n19
  n181 -->|Depends on| n240
  n183 -->|Serves| n375
  n183 -->|Depends on| n136
  n183 -->|Depends on| n373
  n183 -->|Depends on| n182
  n183 -->|Depends on| n3
  n183 -->|Depends on| n181
  n183 -->|Depends on| n193
  n183 -->|Depends on| n238
  n184 -->|Serves| n375
  n184 -->|Depends on| n690
  n185 -->|Serves| n375
  n185 -->|Depends on| n136
  n185 -->|Depends on| n6
  n185 -->|Depends on| n18
  n185 -->|Depends on| n199
  n185 -->|Depends on| n19
  n185 -->|Depends on| n135
  n186 -->|Serves| n375
  n186 -->|Implements| n11
  n186 -->|Depends on| n6
  n186 -->|Depends on| n18
  n186 -->|Depends on| n9
  n186 -->|Depends on| n177
  n186 -->|Depends on| n24
  n187 -->|Serves| n375
  n187 -->|Depends on| n226
  n188 -->|Serves| n375
  n188 -->|Depends on| n20
  n189 -->|Serves| n375
  n189 -->|Depends on| n232
  n190 -->|Serves| n375
  n190 -->|Depends on| n187
  n190 -->|Depends on| n192
  n190 -->|Depends on| n32
  n190 -->|Depends on| n31
  n190 -->|Depends on| n10
  n190 -->|Depends on| n24
  n190 -->|Depends on| n9
  n190 -->|Depends on| n18
  n190 -->|Depends on| n184
  n190 -->|Depends on| n132
  n190 -->|Depends on| n233
  n190 -->|Depends on| n137
  n190 -->|Depends on| n19
  n191 -->|Serves| n382
  n191 -->|Applied by| n175
  n191 -->|Applied by| n193
  n193 -->|Serves| n375
  n193 -->|Depends on| n203
  n193 -->|Depends on| n131
  n193 -->|Depends on| n142
  n193 -->|Depends on| n136
  n193 -->|Depends on| n14
  n193 -->|Depends on| n6
  n193 -->|Depends on| n18
  n193 -->|Depends on| n19
  n193 -->|Depends on| n185
  n193 -->|Depends on| n240
  n193 -->|Depends on| n243
  n193 -->|Depends on| n213
  n193 -->|Depends on| n205
  n193 -->|Depends on| n221
  n193 -->|Depends on| n217
  n194 -->|Serves| n375
  n194 -->|Depends on| n6
  n194 -->|Depends on| n18
  n194 -->|Depends on| n136
  n194 -->|Depends on| n185
  n194 -->|Depends on| n169
  n195 -->|Serves| n375
  n195 -->|Depends on| n139
  n195 -->|Depends on| n136
  n195 -->|Depends on| n18
  n195 -->|Depends on| n19
  n195 -->|Depends on| n203
  n195 -->|Depends on| n233
  n196 -->|Refines| n375
  n197 -->|Accepts| n196
  n201 -->|Serves| n375
  n201 -->|Depends on| n202
  n203 -->|Serves| n375
  n203 -->|Depends on| n701
  n203 -->|Depends on| n693
  n203 -->|Depends on| n715
  n203 -->|Depends on| n708
  n203 -->|Depends on| n711
  n203 -->|Depends on| n713
  n203 -->|Depends on| n709
  n203 -->|Depends on| n14
  n203 -->|Depends on| n6
  n203 -->|Depends on| n18
  n203 -->|Depends on| n235
  n204 -->|Serves| n375
  n204 -->|Applied by| n203
  n205 -->|Refines| n223
  n206 -->|Accepts| n205
  n207 -->|Refines| n223
  n208 -->|Accepts| n207
  n209 -->|Refines| n223
  n210 -->|Accepts| n209
  n211 -->|Refines| n223
  n212 -->|Accepts| n211
  n213 -->|Refines| n223
  n214 -->|Accepts| n213
  n215 -->|Refines| n223
  n216 -->|Accepts| n215
  n217 -->|Refines| n223
  n218 -->|Accepts| n217
  n219 -->|Refines| n221
  n219 -->|Depends on| n221
  n220 -->|Accepts| n219
  n221 -->|Refines| n223
  n222 -->|Accepts| n221
  n224 -->|Refines| n223
  n225 -->|Accepts| n224
  n226 -->|Refines| n385
  n227 -->|Accepts| n226
  n229 -->|Refines| n385
  n230 -->|Accepts| n229
  n231 -->|Written in| n238
  n231 -->|Depends on| n238
  n232 -->|Written in| n238
  n232 -->|Depends on| n238
  n233 -->|Written in| n238
  n233 -->|Depends on| n238
  n234 -->|Serves| n382
  n234 -->|Applied by| n233
  n234 -->|Applied by| n243
  n234 -->|Applied by| n232
  n234 -->|Applied by| n242
  n234 -->|Applied by| n231
  n235 -->|Written in| n238
  n236 -->|Written in| n238
  n237 -->|Written in| n238
  n239 -->|Written in| n238
  n240 -->|Written in| n238
  n241 -->|Written in| n238
  n242 -->|Written in| n238
  n242 -->|Depends on| n238
  n243 -->|Written in| n238
  n243 -->|Depends on| n238
  n244 -->|Written in| n238
  n246 -->|Serves| n382
  n248 -->|Serves| n382
  n250 -->|Serves| n382
  n253 -->|Serves| n382
  n254 -->|Serves| n382
  n256 -->|Serves| n382
  n258 -->|Serves| n382
  n259 -->|Serves| n382
  n260 -->|Serves| n382
  n265 -->|Serves| n382
  n269 -->|In| n13
  n269 -->|In| n29
  n269 -->|Serves| n376
  n271 -->|Serves| n375
  n271 -->|Applied by| n269
  n272 -->|Chooses| n288
  n272 -->|In| n13
  n272 -->|In| n29
  n272 -->|Serves| n376
  n273 -->|Implements| n31
  n273 -->|Uses| n264
  n273 -->|Uses| n255
  n273 -->|Depends on| n184
  n273 -->|Depends on| n18
  n274 -->|Implements| n31
  n274 -->|Depends on| n32
  n274 -->|Depends on| n184
  n275 -->|Chooses| n314
  n275 -->|In| n13
  n275 -->|In| n29
  n275 -->|Serves| n376
  n276 -->|Implements| n6
  n277 -->|Implements| n7
  n278 -->|Implements| n8
  n279 -->|Chooses| n290
  n279 -->|Chooses| n291
  n279 -->|In| n13
  n279 -->|In| n29
  n281 -->|Chooses| n325
  n281 -->|In| n13
  n281 -->|In| n29
  n281 -->|Serves| n376
  n282 -->|Implements| n2
  n282 -->|Uses| n249
  n283 -->|Chooses| n282
  n283 -->|In| n13
  n283 -->|In| n29
  n283 -->|Serves| n376
  n284 -->|Implements| n20
  n284 -->|Implements| n22
  n284 -->|Implements| n21
  n284 -->|Depends on| n285
  n284 -->|Depends on| n18
  n284 -->|Depends on| n140
  n284 -->|Depends on| n241
  n286 -->|Chooses| n295
  n286 -->|Chooses| n306
  n286 -->|In| n29
  n286 -->|Serves| n376
  n287 -->|Chooses| n297
  n287 -->|Chooses| n321
  n287 -->|Chooses| n307
  n287 -->|Chooses| n284
  n287 -->|In| n29
  n287 -->|Serves| n376
  n288 -->|Implements| n0
  n288 -->|Depends on| n6
  n288 -->|Depends on| n8
  n290 -->|Implements| n311
  n290 -->|Depends on| n7
  n290 -->|Depends on| n8
  n290 -->|Depends on| n6
  n290 -->|Depends on| n18
  n291 -->|Implements| n311
  n291 -->|Depends on| n7
  n291 -->|Depends on| n8
  n291 -->|Depends on| n6
  n291 -->|Depends on| n18
  n291 -->|Depends on| n292
  n291 -->|Depends on| n136
  n293 -->|Chooses| n331
  n293 -->|In| n13
  n293 -->|In| n29
  n294 -->|Serves| n376
  n294 -->|Applied by| n331
  n294 -->|Applied by| n293
  n295 -->|Implements| n6
  n295 -->|Implements| n8
  n295 -->|Implements| n7
  n295 -->|Implements| n33
  n295 -->|Depends on| n18
  n295 -->|Depends on| n296
  n295 -->|Depends on| n241
  n297 -->|Implements| n27
  n297 -->|Implements| n28
  n297 -->|Depends on| n289
  n297 -->|Depends on| n241
  n298 -->|Implements| n5
  n298 -->|Depends on| n27
  n298 -->|Depends on| n140
  n298 -->|Depends on| n134
  n298 -->|Depends on| n241
  n299 -->|Implements| n9
  n300 -->|Chooses| n276
  n300 -->|Chooses| n278
  n300 -->|Chooses| n277
  n300 -->|Chooses| n303
  n300 -->|Chooses| n304
  n300 -->|Chooses| n305
  n300 -->|Chooses| n322
  n300 -->|Chooses| n309
  n300 -->|Chooses| n308
  n300 -->|In| n13
  n300 -->|Serves| n376
  n301 -->|Implements| n18
  n302 -->|Chooses| n301
  n302 -->|Chooses| n299
  n302 -->|Chooses| n298
  n302 -->|Chooses| n315
  n302 -->|In| n13
  n302 -->|In| n29
  n302 -->|Serves| n376
  n303 -->|Implements| n20
  n303 -->|Depends on| n330
  n303 -->|Depends on| n141
  n304 -->|Implements| n22
  n304 -->|Depends on| n330
  n305 -->|Implements| n27
  n305 -->|Depends on| n241
  n306 -->|Implements| n16
  n306 -->|Depends on| n8
  n306 -->|Depends on| n18
  n306 -->|Depends on| n136
  n306 -->|Depends on| n256
  n307 -->|Implements| n17
  n308 -->|Implements| n16
  n309 -->|Implements| n17
  n310 -->|Serves| n376
  n310 -->|Applied by| n311
  n310 -->|Applied by| n279
  n310 -->|Applied by| n312
  n312 -->|Depends on| n311
  n313 -->|Chooses| n312
  n313 -->|In| n13
  n313 -->|In| n29
  n313 -->|Serves| n376
  n314 -->|Implements| n32
  n314 -->|Uses| n263
  n314 -->|Uses| n255
  n315 -->|Implements| n10
  n316 -->|Chooses| n186
  n316 -->|In| n13
  n316 -->|In| n29
  n316 -->|Serves| n376
  n317 -->|Implements| n24
  n318 -->|Chooses| n317
  n318 -->|In| n29
  n318 -->|Serves| n376
  n319 -->|Chooses| n320
  n319 -->|In| n13
  n319 -->|Serves| n376
  n320 -->|Implements| n24
  n320 -->|Depends on| n136
  n320 -->|Depends on| n280
  n320 -->|Depends on| n170
  n320 -->|Depends on| n177
  n321 -->|Implements| n3
  n321 -->|Depends on| n323
  n321 -->|Depends on| n324
  n322 -->|Implements| n3
  n322 -->|Depends on| n141
  n325 -->|Implements| n19
  n325 -->|Depends on| n280
  n326 -->|Chooses| n332
  n326 -->|In| n13
  n326 -->|In| n29
  n326 -->|Serves| n376
  n327 -->|Implements| n14
  n327 -->|Uses| n261
  n327 -->|Depends on| n19
  n327 -->|Depends on| n135
  n328 -->|Chooses| n327
  n328 -->|In| n13
  n328 -->|In| n29
  n328 -->|Serves| n376
  n329 -->|Chooses| n273
  n329 -->|In| n13
  n329 -->|In| n29
  n329 -->|Serves| n376
  n331 -->|Implements| n4
  n331 -->|Depends on| n687
  n331 -->|Depends on| n688
  n332 -->|Implements| n26
  n332 -->|Uses| n266
  n332 -->|Uses| n262
  n332 -->|Uses| n252
  n332 -->|Uses| n247
  n332 -->|Uses| n245
  n332 -->|Uses| n267
  n332 -->|Depends on| n241
  n333 -->|Serves| n375
  n333 -->|Applied by| n166
  n333 -->|Applied by| n111
  n334 -->|Serves| n382
  n334 -->|Applied by| n272
  n335 -->|Serves| n382
  n335 -->|Applied by| n166
  n335 -->|Applied by| n178
  n336 -->|Serves| n385
  n336 -->|Applied by| n600
  n336 -->|Applied by| n601
  n337 -->|Serves| n382
  n337 -->|Applied by| n172
  n337 -->|Applied by| n175
  n338 -->|Serves| n375
  n338 -->|Applied by| n103
  n338 -->|Applied by| n145
  n339 -->|Serves| n375
  n339 -->|Applied by| n30
  n339 -->|Applied by| n23
  n339 -->|Applied by| n15
  n339 -->|Applied by| n12
  n340 -->|Serves| n385
  n340 -->|Applied by| n601
  n340 -->|Applied by| n700
  n341 -->|Serves| n383
  n342 -->|Serves| n382
  n342 -->|Applied by| n166
  n342 -->|Applied by| n701
  n343 -->|Serves| n375
  n343 -->|Applied by| n678
  n343 -->|Applied by| n682
  n343 -->|Applied by| n672
  n343 -->|Applied by| n673
  n343 -->|Applied by| n676
  n343 -->|Applied by| n677
  n344 -->|Serves| n375
  n344 -->|Applied by| n96
  n344 -->|Applied by| n196
  n344 -->|Applied by| n576
  n344 -->|Applied by| n573
  n345 -->|Serves| n375
  n345 -->|Applied by| n190
  n345 -->|Applied by| n32
  n345 -->|Applied by| n132
  n346 -->|Serves| n375
  n346 -->|Applied by| n166
  n346 -->|Applied by| n165
  n347 -->|Serves| n382
  n347 -->|Applied by| n180
  n347 -->|Applied by| n118
  n348 -->|Serves| n382
  n348 -->|Applied by| n166
  n348 -->|Applied by| n165
  n348 -->|Applied by| n183
  n348 -->|Applied by| n190
  n348 -->|Applied by| n178
  n349 -->|Serves| n385
  n349 -->|Applied by| n185
  n349 -->|Applied by| n166
  n349 -->|Applied by| n165
  n349 -->|Applied by| n187
  n349 -->|Applied by| n226
  n349 -->|Applied by| n96
  n350 -->|Serves| n385
  n350 -->|Applied by| n185
  n350 -->|Applied by| n178
  n350 -->|Applied by| n129
  n350 -->|Applied by| n122
  n350 -->|Applied by| n229
  n350 -->|Applied by| n228
  n351 -->|Serves| n375
  n351 -->|Applied by| n151
  n351 -->|Applied by| n671
  n352 -->|Serves| n382
  n352 -->|Applied by| n693
  n352 -->|Applied by| n203
  n352 -->|Applied by| n166
  n352 -->|Applied by| n12
  n352 -->|Applied by| n15
  n353 -->|Serves| n375
  n353 -->|Applied by| n178
  n353 -->|Applied by| n166
  n353 -->|Applied by| n185
  n354 -->|Serves| n382
  n354 -->|Applied by| n166
  n354 -->|Applied by| n701
  n355 -->|Serves| n382
  n355 -->|Applied by| n181
  n355 -->|Applied by| n164
  n356 -->|Serves| n375
  n356 -->|Applied by| n165
  n356 -->|Applied by| n175
  n356 -->|Applied by| n193
  n356 -->|Applied by| n23
  n357 -->|Serves| n385
  n357 -->|Applied by| n185
  n357 -->|Applied by| n129
  n357 -->|Applied by| n312
  n357 -->|Applied by| n313
  n357 -->|Applied by| n96
  n357 -->|Applied by| n178
  n357 -->|Applied by| n111
  n358 -->|Serves| n375
  n358 -->|Applied by| n286
  n358 -->|Applied by| n654
  n358 -->|Applied by| n639
  n358 -->|Applied by| n585
  n359 -->|Serves| n375
  n359 -->|Applied by| n19
  n359 -->|Applied by| n137
  n359 -->|Applied by| n133
  n359 -->|Applied by| n178
  n360 -->|Serves| n382
  n360 -->|Applied by| n166
  n360 -->|Applied by| n180
  n360 -->|Applied by| n118
  n361 -->|Serves| n375
  n361 -->|Applied by| n175
  n361 -->|Applied by| n166
  n362 -->|Serves| n375
  n362 -->|Applied by| n316
  n362 -->|Applied by| n319
  n362 -->|Applied by| n318
  n363 -->|Serves| n375
  n363 -->|Applied by| n195
  n363 -->|Applied by| n175
  n363 -->|Applied by| n166
  n364 -->|Serves| n385
  n364 -->|Applied by| n655
  n364 -->|Applied by| n652
  n364 -->|Applied by| n596
  n364 -->|Applied by| n595
  n365 -->|Serves| n375
  n365 -->|Applied by| n125
  n365 -->|Applied by| n119
  n365 -->|Applied by| n681
  n365 -->|Applied by| n686
  n365 -->|Applied by| n684
  n365 -->|Applied by| n625
  n365 -->|Applied by| n598
  n366 -->|Serves| n376
  n366 -->|Applied by| n302
  n366 -->|Applied by| n300
  n366 -->|Applied by| n287
  n366 -->|Applied by| n283
  n366 -->|Applied by| n326
  n366 -->|Applied by| n328
  n366 -->|Applied by| n275
  n366 -->|Applied by| n281
  n366 -->|Applied by| n551
  n366 -->|Applied by| n552
  n366 -->|Applied by| n558
  n366 -->|Applied by| n557
  n366 -->|Applied by| n555
  n366 -->|Applied by| n554
  n367 -->|Serves| n375
  n367 -->|Applied by| n96
  n367 -->|Applied by| n196
  n367 -->|Applied by| n566
  n367 -->|Applied by| n576
  n367 -->|Applied by| n582
  n368 -->|Serves| n376
  n368 -->|Applied by| n31
  n368 -->|Applied by| n274
  n368 -->|Applied by| n273
  n368 -->|Applied by| n329
  n368 -->|Applied by| n264
  n369 -->|Serves| n375
  n369 -->|Applied by| n166
  n369 -->|Applied by| n195
  n370 -->|Serves| n375
  n370 -->|Applied by| n178
  n370 -->|Applied by| n582
  n371 -->|Serves| n375
  n371 -->|Applied by| n178
  n371 -->|Applied by| n193
  n371 -->|Applied by| n185
  n372 -->|Serves| n382
  n372 -->|Applied by| n701
  n372 -->|Applied by| n693
  n372 -->|Applied by| n233
  n372 -->|Applied by| n235
  n372 -->|Applied by| n239
  n372 -->|Applied by| n243
  n372 -->|Applied by| n240
  n372 -->|Applied by| n232
  n372 -->|Applied by| n231
  n372 -->|Applied by| n241
  n372 -->|Applied by| n242
  n380 -->|Refines| n375
  n381 -->|Accepts| n380
  n386 -->|Releases| n30
  n387 -->|Releases| n30
  n387 -->|Assembled by| n539
  n388 -->|Releases| n30
  n388 -->|Assembled by| n549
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
  n397 -->|Assembled by| n396
  n398 -->|Releases| n30
  n398 -->|Assembled by| n387
  n399 -->|Releases| n30
  n399 -->|Assembled by| n397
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
  n408 -->|Assembled by| n407
  n409 -->|Releases| n30
  n409 -->|Assembled by| n398
  n410 -->|Releases| n30
  n410 -->|Assembled by| n408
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
  n419 -->|Assembled by| n418
  n420 -->|Releases| n30
  n420 -->|Assembled by| n409
  n421 -->|Releases| n30
  n421 -->|Assembled by| n419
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
  n430 -->|Assembled by| n429
  n431 -->|Releases| n30
  n431 -->|Assembled by| n420
  n432 -->|Releases| n30
  n432 -->|Assembled by| n430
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
  n441 -->|Assembled by| n440
  n442 -->|Releases| n30
  n442 -->|Assembled by| n431
  n443 -->|Releases| n30
  n443 -->|Assembled by| n441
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
  n452 -->|Assembled by| n451
  n453 -->|Releases| n30
  n453 -->|Assembled by| n442
  n454 -->|Releases| n30
  n454 -->|Assembled by| n452
  n455 -->|Releases| n30
  n455 -->|Assembled by| n454
  n456 -->|Releases| n30
  n456 -->|Assembled by| n455
  n457 -->|Releases| n30
  n457 -->|Assembled by| n456
  n458 -->|Releases| n30
  n458 -->|Assembled by| n457
  n459 -->|Releases| n30
  n459 -->|Assembled by| n453
  n460 -->|Releases| n30
  n460 -->|Assembled by| n459
  n461 -->|Releases| n30
  n461 -->|Assembled by| n460
  n462 -->|Releases| n30
  n462 -->|Assembled by| n386
  n463 -->|Releases| n30
  n463 -->|Assembled by| n461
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
  n471 -->|Assembled by| n470
  n472 -->|Releases| n30
  n472 -->|Assembled by| n471
  n473 -->|Releases| n30
  n473 -->|Assembled by| n462
  n474 -->|Releases| n30
  n474 -->|Assembled by| n472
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
  n482 -->|Assembled by| n481
  n483 -->|Releases| n30
  n483 -->|Assembled by| n482
  n484 -->|Releases| n30
  n484 -->|Assembled by| n473
  n485 -->|Releases| n30
  n485 -->|Assembled by| n483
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
  n493 -->|Assembled by| n492
  n494 -->|Releases| n30
  n494 -->|Assembled by| n493
  n495 -->|Releases| n30
  n495 -->|Assembled by| n484
  n496 -->|Releases| n30
  n496 -->|Assembled by| n494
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
  n504 -->|Assembled by| n503
  n505 -->|Releases| n30
  n505 -->|Assembled by| n504
  n506 -->|Releases| n30
  n506 -->|Assembled by| n495
  n507 -->|Releases| n30
  n507 -->|Assembled by| n505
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
  n515 -->|Assembled by| n514
  n516 -->|Releases| n30
  n516 -->|Assembled by| n515
  n517 -->|Releases| n30
  n517 -->|Assembled by| n506
  n518 -->|Releases| n30
  n518 -->|Assembled by| n516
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
  n526 -->|Assembled by| n525
  n527 -->|Releases| n30
  n527 -->|Assembled by| n526
  n528 -->|Releases| n30
  n528 -->|Assembled by| n517
  n529 -->|Releases| n30
  n529 -->|Assembled by| n527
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
  n537 -->|Releases| n30
  n537 -->|Assembled by| n536
  n538 -->|Releases| n30
  n538 -->|Assembled by| n537
  n539 -->|Releases| n30
  n539 -->|Assembled by| n528
  n540 -->|Releases| n30
  n540 -->|Assembled by| n538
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
  n547 -->|Releases| n30
  n547 -->|Assembled by| n546
  n548 -->|Releases| n30
  n548 -->|Assembled by| n547
  n549 -->|Releases| n30
  n549 -->|Assembled by| n548
  n550 -->|In| n29
  n550 -->|Serves| n376
  n551 -->|In| n13
  n551 -->|In| n29
  n551 -->|Serves| n376
  n552 -->|In| n13
  n552 -->|In| n29
  n552 -->|Serves| n376
  n553 -->|Serves| n375
  n553 -->|Applied by| n23
  n554 -->|In| n13
  n554 -->|In| n29
  n554 -->|Serves| n376
  n555 -->|In| n13
  n555 -->|In| n29
  n555 -->|Serves| n376
  n556 -->|Serves| n376
  n556 -->|Applied by| n551
  n556 -->|Applied by| n552
  n556 -->|Applied by| n558
  n556 -->|Applied by| n557
  n556 -->|Applied by| n555
  n556 -->|Applied by| n554
  n556 -->|Applied by| n550
  n557 -->|In| n13
  n557 -->|In| n29
  n557 -->|Serves| n376
  n558 -->|In| n13
  n558 -->|In| n29
  n558 -->|Serves| n376
  n559 -->|Verifies| n575
  n559 -->|Verifies| n586
  n559 -->|In| n29
  n559 -->|Depends on| n584
  n559 -->|Depends on| n574
  n559 -->|Depends on| n242
  n560 -->|Verifies| n164
  n560 -->|Verifies| n715
  n560 -->|In| n29
  n560 -->|Depends on| n166
  n560 -->|Depends on| n20
  n560 -->|Depends on| n164
  n560 -->|Depends on| n3
  n560 -->|Depends on| n561
  n560 -->|Depends on| n242
  n562 -->|Verifies| n166
  n562 -->|Verifies| n195
  n562 -->|Verifies| n164
  n562 -->|Verifies| n715
  n562 -->|In| n29
  n562 -->|Depends on| n166
  n562 -->|Depends on| n20
  n562 -->|Depends on| n164
  n562 -->|Depends on| n133
  n562 -->|Depends on| n563
  n562 -->|Depends on| n242
  n564 -->|Verifies| n34
  n564 -->|Verifies| n166
  n564 -->|Verifies| n190
  n564 -->|In| n29
  n564 -->|Depends on| n34
  n564 -->|Depends on| n565
  n564 -->|Depends on| n166
  n564 -->|Depends on| n20
  n564 -->|Depends on| n3
  n564 -->|Depends on| n242
  n566 -->|Verifies| n166
  n566 -->|Verifies| n185
  n566 -->|Verifies| n190
  n566 -->|Verifies| n195
  n566 -->|Verifies| n175
  n566 -->|Verifies| n314
  n566 -->|Verifies| n327
  n566 -->|Verifies| n325
  n566 -->|Verifies| n295
  n566 -->|Verifies| n301
  n566 -->|Verifies| n284
  n566 -->|Verifies| n315
  n566 -->|In| n29
  n566 -->|Depends on| n166
  n566 -->|Depends on| n20
  n566 -->|Depends on| n3
  n566 -->|Depends on| n571
  n566 -->|Depends on| n242
  n567 -->|Verifies| n331
  n567 -->|Verifies| n40
  n567 -->|In| n29
  n567 -->|Depends on| n4
  n567 -->|Depends on| n40
  n567 -->|Depends on| n42
  n567 -->|Depends on| n242
  n568 -->|Verifies| n163
  n568 -->|Verifies| n265
  n568 -->|In| n29
  n568 -->|Depends on| n163
  n568 -->|Depends on| n265
  n568 -->|Depends on| n569
  n568 -->|Depends on| n242
  n570 -->|Verifies| n167
  n570 -->|Verifies| n174
  n570 -->|Verifies| n172
  n570 -->|Verifies| n187
  n570 -->|Verifies| n184
  n570 -->|In| n29
  n570 -->|Depends on| n167
  n570 -->|Depends on| n174
  n570 -->|Depends on| n172
  n570 -->|Depends on| n187
  n570 -->|Depends on| n184
  n570 -->|Depends on| n583
  n570 -->|Depends on| n242
  n572 -->|Amends| n571
  n575 -->|Implements| n584
  n575 -->|Depends on| n574
  n576 -->|Verifies| n114
  n576 -->|Verifies| n165
  n576 -->|Verifies| n193
  n576 -->|Verifies| n181
  n576 -->|Verifies| n180
  n576 -->|Verifies| n321
  n576 -->|In| n29
  n576 -->|Depends on| n114
  n576 -->|Depends on| n573
  n576 -->|Depends on| n136
  n576 -->|Depends on| n6
  n576 -->|Depends on| n18
  n576 -->|Depends on| n20
  n576 -->|Depends on| n140
  n576 -->|Depends on| n242
  n578 -->|Amends| n577
  n579 -->|Verifies| n164
  n579 -->|Verifies| n715
  n579 -->|In| n29
  n579 -->|Depends on| n166
  n579 -->|Depends on| n20
  n579 -->|Depends on| n164
  n579 -->|Depends on| n3
  n579 -->|Depends on| n577
  n579 -->|Depends on| n133
  n579 -->|Depends on| n242
  n581 -->|Verifies| n176
  n581 -->|In| n29
  n581 -->|Depends on| n176
  n581 -->|Depends on| n580
  n581 -->|Depends on| n242
  n582 -->|Verifies| n178
  n582 -->|In| n29
  n582 -->|Depends on| n178
  n582 -->|Depends on| n166
  n582 -->|Depends on| n20
  n582 -->|Depends on| n3
  n582 -->|Depends on| n242
  n585 -->|Chooses| n586
  n585 -->|Chooses| n575
  n585 -->|In| n29
  n586 -->|Implements| n584
  n586 -->|Depends on| n574
  n588 -->|Verifies| n274
  n588 -->|Verifies| n273
  n588 -->|In| n29
  n588 -->|Depends on| n31
  n588 -->|Depends on| n274
  n588 -->|Depends on| n192
  n588 -->|Depends on| n587
  n588 -->|Depends on| n20
  n588 -->|Depends on| n18
  n588 -->|Depends on| n242
  n589 -->|Serves| n375
  n589 -->|Part of| n670
  n589 -->|Depends on| n20
  n589 -->|Depends on| n136
  n589 -->|Depends on| n140
  n589 -->|Depends on| n613
  n589 -->|Depends on| n604
  n589 -->|Depends on| n714
  n589 -->|Depends on| n656
  n590 -->|Verifies| n589
  n590 -->|In| n29
  n590 -->|Depends on| n589
  n590 -->|Depends on| n21
  n590 -->|Depends on| n140
  n590 -->|Depends on| n613
  n590 -->|Depends on| n591
  n590 -->|Depends on| n714
  n590 -->|Depends on| n242
  n592 -->|Serves| n375
  n592 -->|Part of| n670
  n592 -->|Depends on| n669
  n592 -->|Depends on| n618
  n592 -->|Depends on| n656
  n593 -->|Serves| n375
  n594 -->|Serves| n375
  n595 -->|In| n25
  n596 -->|In| n13
  n597 -->|Serves| n375
  n598 -->|Checks| n604
  n598 -->|Run by| n127
  n598 -->|Signed by| n622
  n599 -->|Checks| n604
  n599 -->|Run by| n104
  n599 -->|Signed by| n622
  n599 -->|Verifies| n276
  n599 -->|Verifies| n278
  n599 -->|Verifies| n277
  n599 -->|Verifies| n303
  n599 -->|Verifies| n304
  n599 -->|Verifies| n305
  n599 -->|Verifies| n322
  n599 -->|Verifies| n309
  n599 -->|Verifies| n308
  n599 -->|Verifies| n320
  n600 -->|Chooses| n638
  n600 -->|Chooses| n637
  n600 -->|In| n13
  n600 -->|In| n25
  n600 -->|Serves| n375
  n601 -->|In| n13
  n601 -->|Serves| n375
  n602 -->|Signed by| n622
  n603 -->|Serves| n375
  n604 -->|Produced by| n30
  n605 -->|Serves| n375
  n606 -->|Serves| n375
  n607 -->|Its obligations| n606
  n607 -->|Its obligations| n616
  n607 -->|Its obligations| n593
  n607 -->|Its obligations| n597
  n607 -->|Its obligations| n594
  n607 -->|Its obligations| n605
  n607 -->|Its obligations| n603
  n610 -->|Checks| n608
  n610 -->|Run by| n628
  n610 -->|Signed by| n622
  n612 -->|Serves| n375
  n614 -->|Ships| n668
  n614 -->|Requires| n617
  n614 -->|Requires| n642
  n614 -->|Requires| n615
  n614 -->|Programs assembled for| n13
  n614 -->|Follows the policy| n624
  n615 -->|Signed by| n622
  n616 -->|Serves| n375
  n617 -->|Signed by| n622
  n617 -->|Verifies| n633
  n619 -->|Amends (not in force)| n618
  n620 -->|Amends (not in force)| n618
  n621 -->|Amends (not in force)| n618
  n621 -->|Replaces (not in force)| n620
  n623 -->|Serves| n375
  n623 -->|Applied by| n641
  n624 -->|Its obligations| n606
  n624 -->|Its obligations| n594
  n625 -->|Ships| n604
  n625 -->|Ships| n608
  n625 -->|Requires| n602
  n625 -->|Deployed by| n96
  n625 -->|Programs assembled for| n13
  n625 -->|Follows the policy| n607
  n626 -->|Serves| n375
  n626 -->|Applied by| n640
  n626 -->|Applied by| n661
  n626 -->|Applied by| n665
  n626 -->|Applied by| n667
  n627 -->|Verifies| n628
  n627 -->|Verifies| n612
  n627 -->|In| n29
  n627 -->|Depends on| n628
  n627 -->|Depends on| n608
  n627 -->|Depends on| n612
  n627 -->|Depends on| n656
  n627 -->|Depends on| n611
  n627 -->|Depends on| n242
  n628 -->|Serves| n375
  n628 -->|Part of| n670
  n628 -->|Depends on| n608
  n628 -->|Depends on| n238
  n628 -->|Depends on| n612
  n628 -->|Depends on| n609
  n628 -->|Depends on| n656
  n629 -->|Verifies| n638
  n629 -->|Verifies| n637
  n629 -->|Verifies| n640
  n629 -->|In| n29
  n629 -->|Depends on| n659
  n629 -->|Depends on| n666
  n629 -->|Depends on| n669
  n629 -->|Depends on| n618
  n629 -->|Depends on| n646
  n629 -->|Depends on| n136
  n629 -->|Depends on| n140
  n629 -->|Depends on| n323
  n629 -->|Depends on| n242
  n630 -->|Verifies| n636
  n630 -->|In| n29
  n630 -->|Depends on| n669
  n630 -->|Depends on| n618
  n630 -->|Depends on| n136
  n630 -->|Depends on| n242
  n631 -->|In| n13
  n631 -->|In| n29
  n631 -->|Serves| n375
  n633 -->|Depends on| n632
  n634 -->|Serves| n375
  n634 -->|Applied by| n631
  n634 -->|Applied by| n635
  n635 -->|Chooses| n636
  n635 -->|In| n13
  n635 -->|Serves| n375
  n636 -->|Serves| n375
  n636 -->|Depends on| n669
  n636 -->|Depends on| n618
  n636 -->|Depends on| n136
  n637 -->|Serves| n375
  n637 -->|Depends on| n136
  n637 -->|Depends on| n138
  n637 -->|Depends on| n140
  n637 -->|Depends on| n141
  n637 -->|Depends on| n323
  n637 -->|Depends on| n646
  n638 -->|Serves| n375
  n638 -->|Depends on| n669
  n638 -->|Depends on| n618
  n638 -->|Depends on| n136
  n638 -->|Depends on| n646
  n639 -->|Chooses| n638
  n639 -->|Chooses| n637
  n639 -->|Chooses| n640
  n639 -->|Chooses| n636
  n639 -->|In| n29
  n640 -->|Serves| n375
  n640 -->|Depends on| n659
  n640 -->|Depends on| n666
  n640 -->|Depends on| n646
  n640 -->|Depends on| n136
  n640 -->|Depends on| n140
  n641 -->|In| n13
  n641 -->|In| n25
  n642 -->|Signed by| n622
  n644 -->|Runs elsewhere| n614
  n644 -->|Its writer's settings| n643
  n645 -->|Serves| n375
  n645 -->|Part of| n670
  n645 -->|Depends on| n669
  n645 -->|Depends on| n618
  n645 -->|Depends on| n656
  n647 -->|Amends (not in force)| n646
  n648 -->|Amends (not in force)| n646
  n648 -->|Replaces (not in force)| n647
  n649 -->|Run by| n645
  n649 -->|Signed by| n622
  n651 -->|Requires| n649
  n651 -->|Deployed by| n592
  n651 -->|Programs assembled for| n13
  n651 -->|Follows the policy| n657
  n652 -->|In| n13
  n652 -->|In| n25
  n653 -->|Ships| n644
  n653 -->|Ships| n667
  n654 -->|In| n29
  n655 -->|In| n13
  n655 -->|In| n25
  n656 -->|Written in| n238
  n657 -->|Its obligations| n606
  n657 -->|Its obligations| n594
  n657 -->|Its obligations| n603
  n658 -->|Verifies| n645
  n658 -->|Verifies| n592
  n658 -->|In| n29
  n658 -->|Depends on| n645
  n658 -->|Depends on| n592
  n658 -->|Depends on| n669
  n658 -->|Depends on| n618
  n658 -->|Depends on| n650
  n658 -->|Depends on| n656
  n658 -->|Depends on| n242
  n660 -->|Its obligations| n594
  n661 -->|Chooses| n640
  n661 -->|In| n13
  n661 -->|Serves| n375
  n663 -->|Amends (not in force)| n662
  n664 -->|Amends (not in force)| n662
  n664 -->|Replaces (not in force)| n663
  n665 -->|Ships| n659
  n665 -->|Programs assembled for| n13
  n665 -->|Follows the policy| n660
  n667 -->|Runs elsewhere| n665
  n667 -->|Its writer's settings| n662
  n667 -->|Makes available, once shipped| n659
  n670 -->|Deployed in| n13
  n671 -->|Chooses| n633
  n671 -->|In| n13
  n671 -->|In| n25
  n672 -->|In| n13
  n672 -->|In| n29
  n672 -->|Serves| n375
  n673 -->|In| n13
  n673 -->|Serves| n375
  n674 -->|Serves| n375
  n674 -->|Depends on| n136
  n674 -->|Depends on| n675
  n674 -->|Depends on| n6
  n674 -->|Depends on| n18
  n674 -->|Depends on| n232
  n676 -->|In| n29
  n676 -->|Serves| n375
  n677 -->|In| n13
  n677 -->|Serves| n375
  n678 -->|In| n13
  n678 -->|Serves| n375
  n680 -->|Serves| n375
  n680 -->|Depends on| n140
  n681 -->|Serves| n375
  n681 -->|Depends on| n136
  n681 -->|Depends on| n686
  n681 -->|Depends on| n6
  n681 -->|Depends on| n18
  n681 -->|Depends on| n9
  n681 -->|Depends on| n172
  n682 -->|In| n29
  n682 -->|Serves| n375
  n683 -->|Serves| n375
  n683 -->|Depends on| n140
  n683 -->|Depends on| n185
  n683 -->|Depends on| n136
  n683 -->|Depends on| n6
  n683 -->|Depends on| n18
  n684 -->|Refines| n375
  n685 -->|Accepts| n684
  n693 -->|Serves| n375
  n693 -->|Depends on| n137
  n693 -->|Depends on| n235
  n697 -->|Written in| n238
  n698 -->|Serves| n375
  n698 -->|Applied by| n701
  n698 -->|Applied by| n26
  n699 -->|Serves| n375
  n699 -->|Applied by| n701
  n699 -->|Applied by| n693
  n699 -->|Applied by| n26
  n700 -->|In| n13
  n700 -->|In| n29
  n700 -->|Serves| n375
  n701 -->|Serves| n375
  n701 -->|Serves| n382
  n701 -->|Depends on| n26
  n701 -->|Depends on| n694
  n701 -->|Depends on| n697
  n701 -->|Depends on| n695
  n701 -->|Depends on| n696
  n701 -->|Depends on| n689
  n701 -->|Depends on| n6
  n701 -->|Depends on| n10
  n701 -->|Depends on| n24
  n701 -->|Depends on| n136
  n701 -->|Depends on| n18
  n701 -->|Depends on| n9
  n702 -->|Defined by| n705
  n702 -->|Read in| n708
  n702 -->|Depends on| n705
  n703 -->|Defined by| n705
  n703 -->|Read in| n708
  n703 -->|Depends on| n705
  n704 -->|Defined by| n705
  n704 -->|Read in| n708
  n704 -->|Depends on| n705
  n704 -->|Depends on| n708
  n706 -->|Defined by| n705
  n706 -->|Read in| n708
  n706 -->|Depends on| n705
  n706 -->|Depends on| n704
  n707 -->|Defined by| n705
  n707 -->|Read in| n708
  n707 -->|Depends on| n705
  n707 -->|Depends on| n711
  n707 -->|Depends on| n704
  n708 -->|Defined by| n705
  n708 -->|Read by| n701
  n708 -->|Uses| n251
  n709 -->|Serves| n375
  n709 -->|Depends on| n712
  n709 -->|Depends on| n705
  n709 -->|Depends on| n710
  n709 -->|Depends on| n235
  n713 -->|Serves| n375
  n713 -->|Depends on| n705
  n713 -->|Depends on| n711
  n713 -->|Depends on| n136
  n713 -->|Depends on| n703
  n713 -->|Depends on| n704
  n713 -->|Depends on| n706
  n713 -->|Depends on| n702
  n713 -->|Depends on| n707
  n713 -->|Depends on| n18
  n713 -->|Depends on| n19
  n713 -->|Depends on| n235
  n715 -->|Serves| n375
  n715 -->|Depends on| n133
  n715 -->|Depends on| n714
  n715 -->|Depends on| n139
  n715 -->|Depends on| n141
  n715 -->|Depends on| n18
  n715 -->|Depends on| n19
  n715 -->|Depends on| n235
  n23 -.->|Depends on| n19
  n692 -.->|Depends on| n694
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n572,n578,n619,n620,n621,n647,n648,n663,n664 stroke-dasharray:4 3
  style n619 opacity:0.5
  style n620 opacity:0.5
  style n621 opacity:0.5
  style n647 opacity:0.5
  style n648 opacity:0.5
  style n663 opacity:0.5
  style n664 opacity:0.5
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
