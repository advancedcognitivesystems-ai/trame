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
    n77["A part of a value removed<br/><small>Scenario</small>"]:::held
    n78["Only the parts a project chooses are published<br/><small>Scenario</small>"]:::held
    n79["Who a program is given, in the scenarios<br/><small>Decision</small>"]:::neutral
    n80["A program given the person who ships<br/><small>Scenario</small>"]:::held
    n81["A command of the project<br/><small>Scenario</small>"]:::held
    n82["A project repaired<br/><small>Scenario</small>"]:::held
    n83["What the scenarios ask of those projects<br/><small>Decision</small>"]:::neutral
    n84["A project started<br/><small>Scenario</small>"]:::held
    n85["A published value changed<br/><small>Scenario</small>"]:::held
    n86["The registry filled<br/><small>Scenario</small>"]:::held
    n87["Declarations rewritten<br/><small>Decision</small>"]:::neutral
    n88["What a program run in a scenario answers<br/><small>Decision</small>"]:::neutral
    n89["The projects of the repository the scenarios enter<br/><small>Decision</small>"]:::neutral
    n90["Shipments run, evidence given<br/><small>Scenario</small>"]:::held
    n91["Stages shipped in order<br/><small>Scenario</small>"]:::held
    n92["A Terraform module is checked<br/><small>Scenario</small>"]:::held
    n93["Terraform modules to check<br/><small>Decision</small>"]:::neutral
    n94["A value amended<br/><small>Scenario</small>"]:::held
    n95["Views asked of the example<br/><small>Decision</small>"]:::neutral
  end
  subgraph commands["Trame · Commands"]
    n96["The add-ons of a command the engine keeps<br/><small>Function</small>"]:::held
    n97["Advance<br/><small>Entry point</small>"]:::held
    n98["Amend<br/><small>Entry point</small>"]:::held
    n99["An amendment prepared<br/><small>Function</small>"]:::held
    n100["Assemble a component<br/><small>Entry point</small>"]:::held
    n101["Assembler<br/><small>Function</small>"]:::held
    n102["Audit the packages<br/><small>Entry point</small>"]:::held
    n103["A command of the project, or a view<br/><small>Entry point</small>"]:::held
    n104["Deliver<br/><small>Entry point</small>"]:::held
    n105["Ask the machine<br/><small>Entry point</small>"]:::held
    n106["Evidence brought back<br/><small>Function</small>"]:::held
    n107["Evidence given<br/><small>Function</small>"]:::held
    n108["How the evidence a command writes is sealed<br/><small>Function</small>"]:::held
    n109["Rewriting an example<br/><small>Function</small>"]:::held
    n110["Examples<br/><small>Entry point</small>"]:::held
    n111["Help<br/><small>Entry point</small>"]:::held
    n112["Start a project<br/><small>Entry point</small>"]:::held
    n113["Measure what the scenarios run<br/><small>Entry point</small>"]:::held
    n114["What the scenarios run is measured on demand, and kept as evidence<br/><small>Architecture decision</small>"]:::held
    n115["Preparation<br/><small>Function</small>"]:::held
    n116["What a person may do to a project, through the API<br/><small>Function</small>"]:::held
    n117["The project's commands<br/><small>Function</small>"]:::held
    n118["The project's page<br/><small>Function</small>"]:::held
    n119["Publish<br/><small>Entry point</small>"]:::held
    n120["Record evidence<br/><small>Entry point</small>"]:::held
    n121["A module of references<br/><small>Function</small>"]:::held
    n122["Fill the registry<br/><small>Entry point</small>"]:::held
    n123["Release a version<br/><small>Entry point</small>"]:::held
    n124["Render a view<br/><small>Function</small>"]:::held
    n125["Run a component<br/><small>Entry point</small>"]:::held
    n126["Ship<br/><small>Entry point</small>"]:::held
    n127["What a project takes, written<br/><small>Function</small>"]:::held
    n128["Test the laws<br/><small>Entry point</small>"]:::held
    n129["Upgrade<br/><small>Entry point</small>"]:::held
    n130["Write the manifest<br/><small>Entry point</small>"]:::held
  end
  subgraph conventions["Trame · Conventions"]
    n131["How an amendment is named<br/><small>Decision</small>"]:::neutral
    n132["Default rank<br/><small>Decision</small>"]:::neutral
    n133["Documentation comment<br/><small>Decision</small>"]:::neutral
    n134["The frozen API<br/><small>Standard</small>"]:::neutral
    n135["The commands the engine keeps<br/><small>Decision</small>"]:::neutral
    n136["The language's names<br/><small>Decision</small>"]:::neutral
    n137["Project layout<br/><small>Decision</small>"]:::neutral
    n138["The prelude's public API<br/><small>Decision</small>"]:::neutral
    n139["How a project starts<br/><small>Decision</small>"]:::neutral
    n140["Names of steps<br/><small>Decision</small>"]:::neutral
    n141["Trame's commands<br/><small>Standard</small>"]:::neutral
    n142["Trame's environment<br/><small>Standard</small>"]:::neutral
    n143["Order of the view groups<br/><small>Decision</small>"]:::neutral
    n144["What a project takes<br/><small>Decision</small>"]:::neutral
  end
  subgraph delivery["Trame · Delivery"]
    n145["How a bundle is led<br/><small>Decision</small>"]:::neutral
    n146["Style of a delivered page<br/><small>Syntax element</small>"]:::held
    n147["The names a bundle is led by<br/><small>Function</small>"]:::held
  end
  subgraph doctor["Trame · Doctor"]
    n148["Asking<br/><small>Function</small>"]:::held
    n149["The clock gives the day<br/><small>Implementation</small>"]:::held
    n150["What the doctor writes, runs and waits for<br/><small>Decision</small>"]:::neutral
    n151["What the engine needs of the machine<br/><small>Port</small>"]:::neutral
    n152["What the engine asks the machine<br/><small>Technical choice</small>"]:::held
    n153["A file written is read back<br/><small>Implementation</small>"]:::held
    n154["The installer installs what a manifest names and writes its lockfile<br/><small>Implementation</small>"]:::held
    n155["A program runs with the engine's loader, and prints what it says<br/><small>Implementation</small>"]:::held
    n156["The registry answers about the packages<br/><small>Implementation</small>"]:::held
    n157["A run is kept, and given back until a file it read changes<br/><small>Implementation</small>"]:::held
    n158["A server listens on a port the system gives<br/><small>Implementation</small>"]:::held
    n159["The time passes<br/><small>Implementation</small>"]:::held
    n160["A directory copied is the same as the original<br/><small>Implementation</small>"]:::held
  end
  subgraph documents["Trame · Documents"]
    n161["Documents written in the library's language<br/><small>Technical choice</small>"]:::held
    n162["Settings of the documents<br/><small>Decision</small>"]:::neutral
    n163["The punctuation is the language's<br/><small>Architecture decision</small>"]:::held
    n164["Visible text<br/><small>Function</small>"]:::held
  end
  subgraph engine["Trame · Engine"]
    n165["Assembly<br/><small>Function</small>"]:::held
    n166["Compilation API<br/><small>Function</small>"]:::held
    n167["Compiler<br/><small>Function</small>"]:::held
    n168["Cycles<br/><small>Function</small>"]:::held
    n169["Date bundle<br/><small>Function</small>"]:::held
    n170["Files an editor leaves<br/><small>Decision</small>"]:::neutral
    n171["The fingerprint of an engine<br/><small>Function</small>"]:::held
    n172["Length of a fingerprint<br/><small>Decision</small>"]:::neutral
    n173["Fingerprints<br/><small>Function</small>"]:::held
    n174["A measure in a fresh process<br/><small>Function</small>"]:::held
    n175["Pseudo-random generator<br/><small>Function</small>"]:::held
    n176["Graph<br/><small>Function</small>"]:::held
    n177["Judged harder<br/><small>Function</small>"]:::held
    n178["What tells a project's runs apart<br/><small>Decision</small>"]:::neutral
    n179["Laws<br/><small>Function</small>"]:::held
    n180["The laws are requirements<br/><small>Architecture decision</small>"]:::held
    n181["Lock<br/><small>Function</small>"]:::held
    n182["Machine outputs<br/><small>Function</small>"]:::held
    n183["The days of history a page offers<br/><small>Decision</small>"]:::neutral
    n184["Payload<br/><small>Function</small>"]:::held
    n185["Positions<br/><small>Function</small>"]:::held
    n186["Project<br/><small>Function</small>"]:::held
    n187["The runs of a project<br/><small>Function</small>"]:::held
    n188["References<br/><small>Function</small>"]:::held
    n189["The engine started again<br/><small>Function</small>"]:::held
    n190["A shipment's pipeline<br/><small>Function</small>"]:::held
    n191["Static reading<br/><small>Function</small>"]:::held
    n192["The language receives the graph's values<br/><small>Architecture decision</small>"]:::held
    n193["Options of the static reading<br/><small>Decision</small>"]:::neutral
    n194["Views<br/><small>Function</small>"]:::held
    n195["Watching a project<br/><small>Function</small>"]:::held
    n196["Wiring<br/><small>Function</small>"]:::held
  end
  subgraph generations["Trame · Generations"]
    n197["Accept a candidate<br/><small>Requirement</small>"]:::held
    n198["What a candidate needs to be accepted<br/><small>Acceptance criteria</small>"]:::held
    n199["What an advance assembles<br/><small>Decision</small>"]:::neutral
    n200["The engine a project runs<br/><small>Decision</small>"]:::neutral
    n201["Generations that share the language<br/><small>Decision</small>"]:::neutral
    n202["Records of the releases<br/><small>Function</small>"]:::held
    n203["Releases of the engine<br/><small>Decision</small>"]:::neutral
  end
  subgraph languages["Trame · Languages"]
    n204["Drivers<br/><small>Function</small>"]:::held
    n205["What a writer writes is read back before it is written<br/><small>Architecture decision</small>"]:::held
  end
  subgraph laws["Trame · Laws"]
    n206["Answers without crashing<br/><small>Requirement</small>"]:::held
    n207["Criteria of the answers without crashing<br/><small>Acceptance criteria</small>"]:::held
    n208["A blocking hole has an owner<br/><small>Requirement</small>"]:::held
    n209["Criteria of the owner of a blocking hole<br/><small>Acceptance criteria</small>"]:::held
    n210["The resolution returns only what it is given<br/><small>Requirement</small>"]:::held
    n211["Criteria of the closed resolution<br/><small>Acceptance criteria</small>"]:::held
    n212["Complete declaration<br/><small>Requirement</small>"]:::held
    n213["Criteria of the complete declaration<br/><small>Acceptance criteria</small>"]:::held
    n214["Complete declaration of a view<br/><small>Requirement</small>"]:::held
    n215["Criteria of the declaration of a view<br/><small>Acceptance criteria</small>"]:::held
    n216["A hole says what is wrong by its code<br/><small>Requirement</small>"]:::held
    n217["Criteria of the code of a hole<br/><small>Acceptance criteria</small>"]:::held
    n218["Produces only the intermediate format<br/><small>Requirement</small>"]:::held
    n219["Criteria of the intermediate format<br/><small>Acceptance criteria</small>"]:::held
    n220["The resolution does not depend on the order<br/><small>Requirement</small>"]:::held
    n221["Criteria of the resolution in any order<br/><small>Acceptance criteria</small>"]:::held
    n222["Same input, same answer<br/><small>Requirement</small>"]:::held
    n223["Criteria of the same answer<br/><small>Acceptance criteria</small>"]:::held
    n224["Kinds and views that can be trusted<br/><small>Goal</small>"]:::neutral
    n225["Without evidence, the status is unknown<br/><small>Requirement</small>"]:::held
    n226["Criteria of the status without evidence<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph libraries["Trame · Libraries"]
    n227["What belongs to a library<br/><small>Requirement</small>"]:::held
    n228["Criteria of what belongs to a library<br/><small>Acceptance criteria</small>"]:::held
    n229["Names of a library's releases<br/><small>Decision</small>"]:::neutral
    n230["A release is settled<br/><small>Requirement</small>"]:::held
    n231["Criteria of a settled release<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph messages["Trame · Messages"]
    n232["Messages of an advance<br/><small>Message catalog</small>"]:::neutral
    n233["Messages of the commands<br/><small>Message catalog</small>"]:::neutral
    n234["Messages of the compiler<br/><small>Message catalog</small>"]:::neutral
    n235["A catalog counts in its language<br/><small>Architecture decision</small>"]:::held
    n236["Messages of the drivers<br/><small>Message catalog</small>"]:::neutral
    n237["Words of Trame's views<br/><small>Message catalog</small>"]:::neutral
    n238["Words of the kinds<br/><small>Message catalog</small>"]:::neutral
    n239["Language<br/><small>Decision</small>"]:::neutral
    n240["Messages of the laws<br/><small>Message catalog</small>"]:::neutral
    n241["Messages of the outputs<br/><small>Message catalog</small>"]:::neutral
    n242["Messages of the platform<br/><small>Message catalog</small>"]:::neutral
    n243["Messages of the scenarios<br/><small>Message catalog</small>"]:::neutral
    n244["Messages of the views<br/><small>Message catalog</small>"]:::neutral
    n245["Words of the views<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Trame · Packages"]
    n246["Grammar of Bash<br/><small>Package</small>"]:::unknown
    n247["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n248["Grammar of CSS<br/><small>Package</small>"]:::held
    n249["The renderers of documents<br/><small>Package</small>"]:::neutral
    n250["esbuild<br/><small>Package</small>"]:::held
    n251["The commands every project runs<br/><small>Package</small>"]:::neutral
    n252["Grammar of HCL<br/><small>Package</small>"]:::held
    n253["Grammar of HTML<br/><small>Package</small>"]:::held
    n254["The judgment<br/><small>Package</small>"]:::neutral
    n255["The questions of the machine<br/><small>Package</small>"]:::neutral
    n256["Types of Node.js<br/><small>Package</small>"]:::held
    n257["npm's lockfile<br/><small>Standard</small>"]:::neutral
    n258["Audit of the packages<br/><small>Decision</small>"]:::neutral
    n259["The people of the repository<br/><small>Package</small>"]:::neutral
    n260["The signatures<br/><small>Package</small>"]:::neutral
    n261["The standard library<br/><small>Package</small>"]:::neutral
    n262["tsx<br/><small>Package</small>"]:::held
    n263["Grammar of TypeScript<br/><small>Package</small>"]:::held
    n264["TypeScript<br/><small>Package</small>"]:::held
    n265["TypeScript 7<br/><small>Package</small>"]:::unknown
    n266["Order of versions<br/><small>Function</small>"]:::held
    n267["web-tree-sitter<br/><small>Package</small>"]:::held
    n268["Grammar of YAML<br/><small>Package</small>"]:::unknown
  end
  subgraph page["Trame · The page"]
    n269["Bundle of the page<br/><small>Decision</small>"]:::neutral
    n270["How the engine makes a page<br/><small>Technical choice</small>"]:::held
    n271["The page's program<br/><small>Decision</small>"]:::neutral
    n272["The page is the library's<br/><small>Architecture decision</small>"]:::held
  end
  subgraph platform["Trame · Platform"]
    n273["Amendments go in the sources<br/><small>Technical choice</small>"]:::held
    n274["Checked by TypeScript 7<br/><small>Implementation</small>"]:::unknown
    n275["Checked by TypeScript 6<br/><small>Implementation</small>"]:::neutral
    n276["The TypeScript compiler reads the declarations<br/><small>Technical choice</small>"]:::held
    n277["System files, for reading<br/><small>Implementation</small>"]:::unknown
    n278["Trees on disk<br/><small>Implementation</small>"]:::unknown
    n279["System files, for writing<br/><small>Implementation</small>"]:::unknown
    n280["Each origin its source<br/><small>Technical choice</small>"]:::held
    n281["Where the engine's own files are<br/><small>Decision</small>"]:::neutral
    n282["The engine's own files sit beside its code<br/><small>Technical choice</small>"]:::held
    n283["esbuild<br/><small>Implementation</small>"]:::unknown
    n284["esbuild bundles the page's program<br/><small>Technical choice</small>"]:::unknown
    n285["Example process<br/><small>Function</small>"]:::held
    n286["Example project<br/><small>Decision</small>"]:::neutral
    n287["Scenarios write in memory, over the disk<br/><small>Technical choice</small>"]:::held
    n288["Scenarios run in memory<br/><small>Technical choice</small>"]:::held
    n289["Amendments in place<br/><small>Implementation</small>"]:::held
    n290["Lines shown on an exit in test<br/><small>Decision</small>"]:::neutral
    n291["Packages by their local path<br/><small>Implementation</small>"]:::held
    n292["Packages from the local registry<br/><small>Implementation</small>"]:::held
    n293["Where the local registry is<br/><small>Decision</small>"]:::neutral
    n294["What the scenarios run is measured by V8<br/><small>Technical choice</small>"]:::held
    n295["What the scenarios run is measured by V8<br/><small>Architecture decision</small>"]:::held
    n296["Files in memory, over the disk<br/><small>Implementation</small>"]:::held
    n297["Temporary directories in memory<br/><small>Decision</small>"]:::neutral
    n298["Terminal in memory<br/><small>Function</small>"]:::held
    n299["Command line<br/><small>Implementation</small>"]:::held
    n300["SHA-256 hashes<br/><small>Implementation</small>"]:::held
    n301["On a machine, Node.js reads, writes and runs<br/><small>Technical choice</small>"]:::unknown
    n302["Node paths<br/><small>Implementation</small>"]:::held
    n303["NodePlatform<br/><small>Technical choice</small>"]:::held
    n304["Node process<br/><small>Implementation</small>"]:::unknown
    n305["Node programs<br/><small>Implementation</small>"]:::unknown
    n306["Node terminal<br/><small>Implementation</small>"]:::unknown
    n307["No installer in test<br/><small>Implementation</small>"]:::held
    n308["No registry in test<br/><small>Function</small>"]:::held
    n309["npm installs<br/><small>Implementation</small>"]:::unknown
    n310["npm's reports<br/><small>Implementation</small>"]:::unknown
    n311["The sources of the origins are chosen<br/><small>Architecture decision</small>"]:::held
    n312["The sources of each origin<br/><small>Port</small>"]:::neutral
    n313["Packages by their origin<br/><small>Implementation</small>"]:::held
    n314["Each package comes from where its reference says<br/><small>Technical choice</small>"]:::held
    n315["TypeScript compiler<br/><small>Implementation</small>"]:::held
    n316["Results kept in the process<br/><small>Implementation</small>"]:::held
    n317["A run is kept while what it reads is as it was<br/><small>Technical choice</small>"]:::held
    n318["Runs kept in the process<br/><small>Implementation</small>"]:::held
    n319["In the scenarios, runs are kept in the process<br/><small>Technical choice</small>"]:::held
    n320["On a machine, runs are kept on disk<br/><small>Technical choice</small>"]:::unknown
    n321["Runs kept on disk<br/><small>Implementation</small>"]:::unknown
    n322["Stopped clock<br/><small>Function</small>"]:::held
    n323["System clock<br/><small>Implementation</small>"]:::unknown
    n324["Day of the scenarios<br/><small>Decision</small>"]:::neutral
    n325["Time of the scenarios<br/><small>Decision</small>"]:::neutral
    n326["Trame's prelude<br/><small>Implementation</small>"]:::held
    n327["tree-sitter reads the bodies<br/><small>Technical choice</small>"]:::unknown
    n328["tsx loader<br/><small>Implementation</small>"]:::held
    n329["tsx runs TypeScript<br/><small>Technical choice</small>"]:::held
    n330["Types checked by TypeScript 7<br/><small>Technical choice</small>"]:::unknown
    n331["Runner of TypeScript<br/><small>Decision</small>"]:::neutral
    n332["V8's coverage<br/><small>Implementation</small>"]:::held
    n333["tree-sitter in WebAssembly<br/><small>Implementation</small>"]:::unknown
  end
  subgraph principles["Trame · Principles"]
    n334["Who acts is declared<br/><small>Architecture decision</small>"]:::held
    n335["An amendment sits beside the value it changes<br/><small>Architecture decision</small>"]:::held
    n336["A change to a node is a claim<br/><small>Architecture decision</small>"]:::held
    n337["Trame runs the commands libraries offer<br/><small>Architecture decision</small>"]:::unknown
    n338["The data a product carries is a dataset<br/><small>Architecture decision</small>"]:::held
    n339["A product is delivered by a node of the graph<br/><small>Architecture decision</small>"]:::held
    n340["The engine: a graph like any product's<br/><small>Architecture decision</small>"]:::held
    n341["The engine is a provider, for Trame too<br/><small>Architecture decision</small>"]:::unknown
    n342["Every choice is a strategy of its domain<br/><small>Architecture decision</small>"]:::held
    n343["A literal in a body is an error<br/><small>Architecture decision</small>"]:::held
    n344["Evidence is sealed as its project chooses<br/><small>Architecture decision</small>"]:::unknown
    n345["Generations: frozen engines<br/><small>Architecture decision</small>"]:::held
    n346["The graph is written in TypeScript<br/><small>Architecture decision</small>"]:::held
    n347["The graph: the description of a product<br/><small>Architecture decision</small>"]:::held
    n348["The source carries the history<br/><small>Architecture decision</small>"]:::held
    n349["A key is made of its parts<br/><small>Architecture decision</small>"]:::held
    n350["A library is a Trame project, imported by path<br/><small>Architecture decision</small>"]:::held
    n351["A library is imported by its name<br/><small>Architecture decision</small>"]:::held
    n352["Every question of the machine is an add-on<br/><small>Architecture decision</small>"]:::unknown
    n353["Code holds no hidden decision<br/><small>Architecture decision</small>"]:::held
    n354["The prelude and the compiler know no kind of node<br/><small>Architecture decision</small>"]:::held
    n355["A literal in a kind or a view is an error<br/><small>Architecture decision</small>"]:::held
    n356["One output for each reader<br/><small>Architecture decision</small>"]:::held
    n357["The traversal API is the only way to read the graph<br/><small>Architecture decision</small>"]:::held
    n358["A package is used by its name<br/><small>Architecture decision</small>"]:::held
    n359["What a command does is played in memory first<br/><small>Architecture decision</small>"]:::held
    n360["The prelude: the runtime of the language<br/><small>Architecture decision</small>"]:::held
    n361["A project chooses the parts it publishes<br/><small>Architecture decision</small>"]:::held
    n362["A part of a value is removed by a removal<br/><small>Architecture decision</small>"]:::held
    n363["A rule's cases are measured<br/><small>Architecture decision</small>"]:::held
    n364["A run is kept while what it reads is as it was<br/><small>Architecture decision</small>"]:::unknown
    n365["A scenario decides for itself<br/><small>Architecture decision</small>"]:::held
    n366["Trame's SDLC runs with std's tooling<br/><small>Architecture decision</small>"]:::unknown
    n367["A version ships through the graph<br/><small>Architecture decision</small>"]:::unknown
    n368["A technology is chosen in one node<br/><small>Architecture decision</small>"]:::unknown
    n369["Trame builds Trame<br/><small>Architecture decision</small>"]:::held
    n370["Types checked by TypeScript 7<br/><small>Architecture decision</small>"]:::unknown
    n371["An undecided value blocks; it does not crash<br/><small>Architecture decision</small>"]:::held
    n372["Without evidence, a status is unknown<br/><small>Architecture decision</small>"]:::held
    n373["Kinds and views: the vocabulary, as reviewed files<br/><small>Architecture decision</small>"]:::held
    n374["The words are in catalogs<br/><small>Architecture decision</small>"]:::held
  end
  subgraph product["Trame · Product"]
    n375["Candidate dates<br/><small>Decision</small>"]:::neutral
    n376["Claim sets<br/><small>Decision</small>"]:::neutral
    n377["A specification that runs<br/><small>Goal</small>"]:::neutral
    n378["A technology is changed in one node<br/><small>Goal</small>"]:::neutral
    n379["Nodes drawn per kind<br/><small>Decision</small>"]:::neutral
    n380["Owners drawn at random<br/><small>Decision</small>"]:::neutral
    n381["Values drawn by the laws<br/><small>Decision</small>"]:::neutral
    n382["Sort problems by severity<br/><small>Requirement</small>"]:::held
    n383["Criteria of the sort by severity<br/><small>Acceptance criteria</small>"]:::held
    n384["A single source of truth<br/><small>Goal</small>"]:::neutral
    n385["Every choice is a strategy of its domain<br/><small>Goal</small>"]:::neutral
    n386["Values drawn by the laws of a structure<br/><small>Decision</small>"]:::neutral
    n387["What is generic is written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Trame · Releases"]
    n388["Generation 1<br/><small>Release</small>"]:::neutral
    n389["Generation 10<br/><small>Release</small>"]:::neutral
    n390["Generation 100<br/><small>Release</small>"]:::neutral
    n391["Generation 101<br/><small>Release</small>"]:::neutral
    n392["Generation 102<br/><small>Release</small>"]:::neutral
    n393["Generation 103<br/><small>Release</small>"]:::neutral
    n394["Generation 104<br/><small>Release</small>"]:::neutral
    n395["Generation 105<br/><small>Release</small>"]:::neutral
    n396["Generation 106<br/><small>Release</small>"]:::neutral
    n397["Generation 107<br/><small>Release</small>"]:::neutral
    n398["Generation 108<br/><small>Release</small>"]:::neutral
    n399["Generation 109<br/><small>Release</small>"]:::neutral
    n400["Generation 11<br/><small>Release</small>"]:::neutral
    n401["Generation 110<br/><small>Release</small>"]:::neutral
    n402["Generation 111<br/><small>Release</small>"]:::neutral
    n403["Generation 112<br/><small>Release</small>"]:::neutral
    n404["Generation 113<br/><small>Release</small>"]:::neutral
    n405["Generation 114<br/><small>Release</small>"]:::neutral
    n406["Generation 115<br/><small>Release</small>"]:::neutral
    n407["Generation 116<br/><small>Release</small>"]:::neutral
    n408["Generation 117<br/><small>Release</small>"]:::neutral
    n409["Generation 118<br/><small>Release</small>"]:::neutral
    n410["Generation 119<br/><small>Release</small>"]:::neutral
    n411["Generation 12<br/><small>Release</small>"]:::neutral
    n412["Generation 120<br/><small>Release</small>"]:::neutral
    n413["Generation 121<br/><small>Release</small>"]:::neutral
    n414["Generation 122<br/><small>Release</small>"]:::neutral
    n415["Generation 123<br/><small>Release</small>"]:::neutral
    n416["Generation 124<br/><small>Release</small>"]:::neutral
    n417["Generation 125<br/><small>Release</small>"]:::neutral
    n418["Generation 126<br/><small>Release</small>"]:::neutral
    n419["Generation 127<br/><small>Release</small>"]:::neutral
    n420["Generation 128<br/><small>Release</small>"]:::neutral
    n421["Generation 129<br/><small>Release</small>"]:::neutral
    n422["Generation 13<br/><small>Release</small>"]:::neutral
    n423["Generation 130<br/><small>Release</small>"]:::neutral
    n424["Generation 131<br/><small>Release</small>"]:::neutral
    n425["Generation 132<br/><small>Release</small>"]:::neutral
    n426["Generation 133<br/><small>Release</small>"]:::neutral
    n427["Generation 134<br/><small>Release</small>"]:::neutral
    n428["Generation 135<br/><small>Release</small>"]:::neutral
    n429["Generation 136<br/><small>Release</small>"]:::neutral
    n430["Generation 137<br/><small>Release</small>"]:::neutral
    n431["Generation 138<br/><small>Release</small>"]:::neutral
    n432["Generation 139<br/><small>Release</small>"]:::neutral
    n433["Generation 14<br/><small>Release</small>"]:::neutral
    n434["Generation 140<br/><small>Release</small>"]:::neutral
    n435["Generation 141<br/><small>Release</small>"]:::neutral
    n436["Generation 142<br/><small>Release</small>"]:::neutral
    n437["Generation 143<br/><small>Release</small>"]:::neutral
    n438["Generation 144<br/><small>Release</small>"]:::neutral
    n439["Generation 145<br/><small>Release</small>"]:::neutral
    n440["Generation 146<br/><small>Release</small>"]:::neutral
    n441["Generation 147<br/><small>Release</small>"]:::neutral
    n442["Generation 148<br/><small>Release</small>"]:::neutral
    n443["Generation 149<br/><small>Release</small>"]:::neutral
    n444["Generation 15<br/><small>Release</small>"]:::neutral
    n445["Generation 150<br/><small>Release</small>"]:::neutral
    n446["Generation 151<br/><small>Release</small>"]:::neutral
    n447["Generation 152<br/><small>Release</small>"]:::neutral
    n448["Generation 153<br/><small>Release</small>"]:::neutral
    n449["Generation 154<br/><small>Release</small>"]:::neutral
    n450["Generation 155<br/><small>Release</small>"]:::neutral
    n451["Generation 156<br/><small>Release</small>"]:::neutral
    n452["Generation 157<br/><small>Release</small>"]:::neutral
    n453["Generation 158<br/><small>Release</small>"]:::neutral
    n454["Generation 159<br/><small>Release</small>"]:::neutral
    n455["Generation 16<br/><small>Release</small>"]:::neutral
    n456["Generation 160<br/><small>Release</small>"]:::neutral
    n457["Generation 161<br/><small>Release</small>"]:::neutral
    n458["Generation 162<br/><small>Release</small>"]:::neutral
    n459["Generation 163<br/><small>Release</small>"]:::neutral
    n460["Generation 164<br/><small>Release</small>"]:::neutral
    n461["Generation 165<br/><small>Release</small>"]:::neutral
    n462["Generation 166<br/><small>Release</small>"]:::neutral
    n463["Generation 167<br/><small>Release</small>"]:::neutral
    n464["Generation 168<br/><small>Release</small>"]:::neutral
    n465["Generation 17<br/><small>Release</small>"]:::neutral
    n466["Generation 18<br/><small>Release</small>"]:::neutral
    n467["Generation 19<br/><small>Release</small>"]:::neutral
    n468["Generation 2<br/><small>Release</small>"]:::neutral
    n469["Generation 20<br/><small>Release</small>"]:::neutral
    n470["Generation 21<br/><small>Release</small>"]:::neutral
    n471["Generation 22<br/><small>Release</small>"]:::neutral
    n472["Generation 23<br/><small>Release</small>"]:::neutral
    n473["Generation 24<br/><small>Release</small>"]:::neutral
    n474["Generation 25<br/><small>Release</small>"]:::neutral
    n475["Generation 26<br/><small>Release</small>"]:::neutral
    n476["Generation 27<br/><small>Release</small>"]:::neutral
    n477["Generation 28<br/><small>Release</small>"]:::neutral
    n478["Generation 29<br/><small>Release</small>"]:::neutral
    n479["Generation 3<br/><small>Release</small>"]:::neutral
    n480["Generation 30<br/><small>Release</small>"]:::neutral
    n481["Generation 31<br/><small>Release</small>"]:::neutral
    n482["Generation 32<br/><small>Release</small>"]:::neutral
    n483["Generation 33<br/><small>Release</small>"]:::neutral
    n484["Generation 34<br/><small>Release</small>"]:::neutral
    n485["Generation 35<br/><small>Release</small>"]:::neutral
    n486["Generation 36<br/><small>Release</small>"]:::neutral
    n487["Generation 37<br/><small>Release</small>"]:::neutral
    n488["Generation 38<br/><small>Release</small>"]:::neutral
    n489["Generation 39<br/><small>Release</small>"]:::neutral
    n490["Generation 4<br/><small>Release</small>"]:::neutral
    n491["Generation 40<br/><small>Release</small>"]:::neutral
    n492["Generation 41<br/><small>Release</small>"]:::neutral
    n493["Generation 42<br/><small>Release</small>"]:::neutral
    n494["Generation 43<br/><small>Release</small>"]:::neutral
    n495["Generation 44<br/><small>Release</small>"]:::neutral
    n496["Generation 45<br/><small>Release</small>"]:::neutral
    n497["Generation 46<br/><small>Release</small>"]:::neutral
    n498["Generation 47<br/><small>Release</small>"]:::neutral
    n499["Generation 48<br/><small>Release</small>"]:::neutral
    n500["Generation 49<br/><small>Release</small>"]:::neutral
    n501["Generation 5<br/><small>Release</small>"]:::neutral
    n502["Generation 50<br/><small>Release</small>"]:::neutral
    n503["Generation 51<br/><small>Release</small>"]:::neutral
    n504["Generation 52<br/><small>Release</small>"]:::neutral
    n505["Generation 53<br/><small>Release</small>"]:::neutral
    n506["Generation 54<br/><small>Release</small>"]:::neutral
    n507["Generation 55<br/><small>Release</small>"]:::neutral
    n508["Generation 56<br/><small>Release</small>"]:::neutral
    n509["Generation 57<br/><small>Release</small>"]:::neutral
    n510["Generation 58<br/><small>Release</small>"]:::neutral
    n511["Generation 59<br/><small>Release</small>"]:::neutral
    n512["Generation 6<br/><small>Release</small>"]:::neutral
    n513["Generation 60<br/><small>Release</small>"]:::neutral
    n514["Generation 61<br/><small>Release</small>"]:::neutral
    n515["Generation 62<br/><small>Release</small>"]:::neutral
    n516["Generation 63<br/><small>Release</small>"]:::neutral
    n517["Generation 64<br/><small>Release</small>"]:::neutral
    n518["Generation 65<br/><small>Release</small>"]:::neutral
    n519["Generation 66<br/><small>Release</small>"]:::neutral
    n520["Generation 67<br/><small>Release</small>"]:::neutral
    n521["Generation 68<br/><small>Release</small>"]:::neutral
    n522["Generation 69<br/><small>Release</small>"]:::neutral
    n523["Generation 7<br/><small>Release</small>"]:::neutral
    n524["Generation 70<br/><small>Release</small>"]:::neutral
    n525["Generation 71<br/><small>Release</small>"]:::neutral
    n526["Generation 72<br/><small>Release</small>"]:::neutral
    n527["Generation 73<br/><small>Release</small>"]:::neutral
    n528["Generation 74<br/><small>Release</small>"]:::neutral
    n529["Generation 75<br/><small>Release</small>"]:::neutral
    n530["Generation 76<br/><small>Release</small>"]:::neutral
    n531["Generation 77<br/><small>Release</small>"]:::neutral
    n532["Generation 78<br/><small>Release</small>"]:::neutral
    n533["Generation 79<br/><small>Release</small>"]:::neutral
    n534["Generation 8<br/><small>Release</small>"]:::neutral
    n535["Generation 80<br/><small>Release</small>"]:::neutral
    n536["Generation 81<br/><small>Release</small>"]:::neutral
    n537["Generation 82<br/><small>Release</small>"]:::neutral
    n538["Generation 83<br/><small>Release</small>"]:::neutral
    n539["Generation 84<br/><small>Release</small>"]:::neutral
    n540["Generation 85<br/><small>Release</small>"]:::neutral
    n541["Generation 86<br/><small>Release</small>"]:::neutral
    n542["Generation 87<br/><small>Release</small>"]:::neutral
    n543["Generation 88<br/><small>Release</small>"]:::neutral
    n544["Generation 89<br/><small>Release</small>"]:::neutral
    n545["Generation 9<br/><small>Release</small>"]:::neutral
    n546["Generation 90<br/><small>Release</small>"]:::neutral
    n547["Generation 91<br/><small>Release</small>"]:::neutral
    n548["Generation 92<br/><small>Release</small>"]:::neutral
    n549["Generation 93<br/><small>Release</small>"]:::neutral
    n550["Generation 94<br/><small>Release</small>"]:::neutral
    n551["Generation 95<br/><small>Release</small>"]:::neutral
    n552["Generation 96<br/><small>Release</small>"]:::neutral
    n553["Generation 97<br/><small>Release</small>"]:::neutral
    n554["Generation 98<br/><small>Release</small>"]:::neutral
    n555["Generation 99<br/><small>Release</small>"]:::neutral
  end
  subgraph rendering["Trame · Rendering"]
    n556["The formats of a command's documents<br/><small>Technical choice</small>"]:::held
    n557["Documents in Markdown<br/><small>Technical choice</small>"]:::held
    n558["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n559["Kinds and views say what; renderers say how<br/><small>Architecture decision</small>"]:::held
    n560["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n561["The page in HTML<br/><small>Technical choice</small>"]:::held
    n562["Trame's documents, rendered by the library of documents<br/><small>Architecture decision</small>"]:::held
    n563["Figures in the terminal, as text<br/><small>Technical choice</small>"]:::held
    n564["The terminal in plain text<br/><small>Technical choice</small>"]:::held
  end
  subgraph scenarios["Trame · Scenarios"]
    n565["Add-ons, in the order chosen<br/><small>Scenario</small>"]:::held
    n566["What an audience asks is written before the body<br/><small>Scenario</small>"]:::held
    n567["An entry point for callers to identify, in the example<br/><small>Decision</small>"]:::neutral
    n568["A body amended runs amended<br/><small>Scenario</small>"]:::held
    n569["A day an amendment of a body is in force<br/><small>Decision</small>"]:::neutral
    n570["Each branch classed by what decides it<br/><small>Scenario</small>"]:::held
    n571["Branches to class<br/><small>Decision</small>"]:::neutral
    n572["The described engine compiles the example<br/><small>Scenario</small>"]:::held
    n573["V8 counts each way<br/><small>Scenario</small>"]:::held
    n574["The documents write in the decided language<br/><small>Scenario</small>"]:::held
    n575["How the documents write what they show, checked<br/><small>Decision</small>"]:::neutral
    n576["EngineReckons<br/><small>Scenario</small>"]:::held
    n577["Shape of the example<br/><small>Decision</small>"]:::neutral
    n578["C7: the example plays signing in and being admitted (SignedInDrivers), the rules that guard a reservation<br/><small>Amendment</small>"]:::neutral
    n579["Expected differences on the example<br/><small>Decision</small>"]:::neutral
    n580["The names the sample add-ons give, and the order a choice gives them in: the second first.<br/><small>Decision</small>"]:::neutral
    n581["The first sample add-on<br/><small>Function</small>"]:::held
    n582["The graph as before<br/><small>Scenario</small>"]:::held
    n583["An entry point guarded by rules, in the example<br/><small>Decision</small>"]:::neutral
    n584["C7, the end: the example's support cancels only up to the agent's limit, a third rule that guards (AboveTheirLimit)<br/><small>Amendment</small>"]:::neutral
    n585["The rules that guard an entry point are built with it<br/><small>Scenario</small>"]:::held
    n586["What the scenario of the judgment answers<br/><small>Decision</small>"]:::neutral
    n587["A project judges harder, never softer<br/><small>Scenario</small>"]:::held
    n588["The laws of the kinds hold<br/><small>Scenario</small>"]:::held
    n589["What the engine's reckoning is checked with<br/><small>Decision</small>"]:::neutral
    n590["A sample extension point<br/><small>Port</small>"]:::neutral
    n591["The sample add-ons, second first<br/><small>Technical choice</small>"]:::held
    n592["The second sample add-on<br/><small>Function</small>"]:::held
    n593["A file with a type error<br/><small>Decision</small>"]:::neutral
    n594["TypeScript 7 checks as TypeScript 6 does<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["Trame · SDLC"]
    n595["Advance<br/><small>Entry point</small>"]:::held
    n596["A generation advanced in one command<br/><small>Scenario</small>"]:::held
    n597["Who advances, and what changes<br/><small>Decision</small>"]:::neutral
    n598["Set the repository's settings<br/><small>Entry point</small>"]:::held
    n599["The decisions of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n600["The rules of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n601["GitHub merges once it holds, asked in a session<br/><small>Technical choice</small>"]:::unknown
    n602["GitHub merges once it holds, asked by its command line<br/><small>Technical choice</small>"]:::unknown
    n603["The candidate is checked by programs<br/><small>Obligation</small>"]:::neutral
    n604["The candidate plays the laws<br/><small>Check</small>"]:::unknown
    n605["The candidate runs on the machine<br/><small>Check</small>"]:::unknown
    n606["The commands Trame takes from std<br/><small>Technical choice</small>"]:::held
    n607["The commands Trame takes from libs/commands<br/><small>Technical choice</small>"]:::unknown
    n608["What the scenarios run is measured<br/><small>Check</small>"]:::unknown
    n609["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n610["The candidate engine<br/><small>Artefact</small>"]:::unknown
    n611["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n612["The engine is verified<br/><small>Obligation</small>"]:::neutral
    n613["How a generation is made<br/><small>Policy</small>"]:::neutral
    n614["The graph page<br/><small>Artefact</small>"]:::unknown
    n615["How the graph page is opened<br/><small>Decision</small>"]:::neutral
    n616["The graph page opens<br/><small>Check</small>"]:::unknown
    n617["What the scenario of the graph page shows<br/><small>Decision</small>"]:::neutral
    n618["What the graph page is asked<br/><small>Function</small>"]:::held
    n619["How a generation advances<br/><small>Decision</small>"]:::neutral
    n620["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n621["The keys our people declare are those GitHub publishes<br/><small>Check</small>"]:::unknown
    n622["The language serves what it says<br/><small>Obligation</small>"]:::neutral
    n623["The machine has what Trame needs<br/><small>Check</small>"]:::unknown
    n624["How the repository merges into main<br/><small>Decision</small>"]:::neutral
    n625["D2, decided on 4 and 5 December: the repository's site is published on GitHub Pages by its workflow (SiteWorkflow)<br/><small>Amendment</small>"]:::neutral
    n626["C7: libs/access is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n627["C4: libs/signatures is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n628["Trame's maintainers<br/><small>Role</small>"]:::neutral
    n629["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n630["How a change merges<br/><small>Policy</small>"]:::neutral
    n631["The next generation<br/><small>Shipment</small>"]:::unknown
    n632["One site, made from the graphs<br/><small>Architecture decision</small>"]:::unknown
    n633["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
    n634["Open the graph page<br/><small>Entry point</small>"]:::held
    n635["Trame's settings, as std's commands read them<br/><small>Scenario</small>"]:::held
    n636["Trame's history is read on GitHub<br/><small>Scenario</small>"]:::held
    n637["Trame's history, on GitHub<br/><small>Technical choice</small>"]:::held
    n638["The machines Trame runs on<br/><small>Decision</small>"]:::neutral
    n639["What the machine runs, for Trame<br/><small>Function</small>"]:::unknown
    n640["Trame's page carries its day, and links to its history<br/><small>Architecture decision</small>"]:::held
    n641["Where Trame is, on the machine<br/><small>Technical choice</small>"]:::held
    n642["Where Trame is on GitHub<br/><small>Function</small>"]:::held
    n643["How a version is carried across Trame's repository<br/><small>Function</small>"]:::held
    n644["How Trame's pull requests are opened<br/><small>Function</small>"]:::held
    n645["Trame's settings in the scenarios<br/><small>Technical choice</small>"]:::held
    n646["How Trame's site is made<br/><small>Function</small>"]:::held
    n647["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n648["trame plan runs in the engine<br/><small>Check</small>"]:::unknown
    n649["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n650["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n651["Read the repository's settings<br/><small>Entry point</small>"]:::held
    n652["The repository's projects<br/><small>Decision</small>"]:::neutral
    n653["C7: libs/access is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n654["C4: libs/signatures is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n655["The repository is read from GitHub<br/><small>Check</small>"]:::unknown
    n656["The repository left by hand, in the scenario<br/><small>Decision</small>"]:::neutral
    n657["The repository as decided<br/><small>Shipment</small>"]:::unknown
    n658["The repository's work on a machine<br/><small>Technical choice</small>"]:::unknown
    n659["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n660["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n661["The SDLC on the machine<br/><small>Technical choice</small>"]:::unknown
    n662["What the programs of Trame's SDLC say<br/><small>Message catalog</small>"]:::neutral
    n663["How the repository is set<br/><small>Policy</small>"]:::neutral
    n664["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
    n665["The repository's site<br/><small>Artefact</small>"]:::unknown
    n666["The way of the site<br/><small>Policy</small>"]:::neutral
    n667["The site Trame takes from std<br/><small>Technical choice</small>"]:::held
    n668["When the site is made on GitHub<br/><small>Decision</small>"]:::neutral
    n669["C7: libs/access is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n670["C4: libs/signatures is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n671["The site on GitHub Pages<br/><small>Shipment</small>"]:::unknown
    n672["What the repository's site holds<br/><small>Decision</small>"]:::neutral
    n673["The site's workflow<br/><small>Artefact</small>"]:::unknown
    n674["What it states, published<br/><small>Obligation</small>"]:::neutral
    n675["The engine<br/><small>Artefact</small>"]:::unknown
    n676["Trame's repository<br/><small>Decision</small>"]:::neutral
    n677["Trame's SDLC<br/><small>Component</small>"]:::neutral
    n678["What the machine must also have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph shipping["Trame · Shipping"]
    n679["Every way, checked<br/><small>Technical choice</small>"]:::held
    n680["The key git signs with<br/><small>Technical choice</small>"]:::held
    n681["A measure recorded<br/><small>Function</small>"]:::held
    n682["Where measures are kept<br/><small>Decision</small>"]:::neutral
    n683["No key, in the scenarios<br/><small>Technical choice</small>"]:::held
    n684["Our keys, read on GitHub<br/><small>Technical choice</small>"]:::unknown
    n685["Trame's ways of sealing<br/><small>Technical choice</small>"]:::held
    n686["The fingerprint of a program<br/><small>Decision</small>"]:::neutral
    n687["Who a program is given<br/><small>Function</small>"]:::held
    n688["Evidence of the SDLC<br/><small>Function</small>"]:::held
    n689["The ways of sealing, in the scenarios<br/><small>Technical choice</small>"]:::held
    n690["The plan of a run elsewhere<br/><small>Function</small>"]:::held
    n691["Ship only what holds<br/><small>Requirement</small>"]:::held
    n692["Criteria of shipping only what holds<br/><small>Acceptance criteria</small>"]:::held
    n693["Where the SDLC's evidence is kept<br/><small>Decision</small>"]:::neutral
  end
  subgraph standards["Trame · Standards"]
    n694["The inspector protocol<br/><small>Standard</small>"]:::neutral
    n695["Source maps<br/><small>Standard</small>"]:::neutral
    n696["tree-sitter API<br/><small>Standard</small>"]:::neutral
    n697["TypeScript compiler API<br/><small>Standard</small>"]:::neutral
  end
  subgraph syntax["Trame · Syntax"]
    n698["What the engine's analyses answer<br/><small>Decision</small>"]:::neutral
    n699["What a check answered by a query reads<br/><small>Decision</small>"]:::neutral
    n700["Checks of a body<br/><small>Function</small>"]:::held
    n701["Captures<br/><small>Standard</small>"]:::neutral
    n702["Categories of literals<br/><small>Decision</small>"]:::neutral
    n703["How a literal is shown<br/><small>Decision</small>"]:::neutral
    n704["Roles of a literal<br/><small>Message catalog</small>"]:::neutral
    n705["tree-sitter says what it keeps aside<br/><small>Architecture decision</small>"]:::held
    n706["Every language is read alike, with tree-sitter<br/><small>Architecture decision</small>"]:::held
    n707["std's languages, read by the engine<br/><small>Technical choice</small>"]:::held
    n708["Syntax reader<br/><small>Function</small>"]:::held
  end
  subgraph terraform["Trame · Terraform"]
    n709["Attribute<br/><small>Syntax element</small>"]:::held
    n710["Comment<br/><small>Syntax element</small>"]:::held
    n711["Text<br/><small>Syntax element</small>"]:::held
    n712["HCL<br/><small>Standard</small>"]:::neutral
    n713["Value<br/><small>Syntax element</small>"]:::held
    n714["Module call<br/><small>Syntax element</small>"]:::held
    n715["Terraform<br/><small>Language</small>"]:::held
    n716["Checks of a Terraform module<br/><small>Function</small>"]:::held
    n717["What Terraform's resources may do<br/><small>Decision</small>"]:::neutral
    n718["Terraform modules<br/><small>Standard</small>"]:::neutral
    n719["Terraform's types<br/><small>Standard</small>"]:::neutral
    n720["Terraform writer<br/><small>Function</small>"]:::held
  end
  subgraph typescript["Trame · TypeScript"]
    n721["Names of a program<br/><small>Decision</small>"]:::neutral
    n722["TypeScript writer<br/><small>Function</small>"]:::held
  end
  n30 -->|Deployed in| n13
  n30 -->|Deployed in| n29
  n30 -->|Depends on| n5
  n34 -->|Serves| n385
  n34 -->|Depends on| n43
  n34 -->|Depends on| n36
  n34 -->|Depends on| n38
  n37 -->|Serves| n385
  n37 -->|Applied by| n38
  n37 -->|Applied by| n34
  n39 -->|Serves| n385
  n39 -->|Applied by| n35
  n39 -->|Applied by| n43
  n39 -->|Applied by| n36
  n39 -->|Applied by| n34
  n40 -->|Serves| n377
  n40 -->|Depends on| n41
  n44 -->|Serves| n377
  n44 -->|Applied by| n45
  n45 -->|In| n1
  n45 -->|Serves| n378
  n46 -->|Verifies| n120
  n46 -->|Verifies| n107
  n46 -->|In| n29
  n46 -->|Depends on| n120
  n46 -->|Depends on| n33
  n46 -->|Depends on| n20
  n46 -->|Depends on| n18
  n46 -->|Depends on| n137
  n46 -->|Depends on| n693
  n46 -->|Depends on| n47
  n46 -->|Depends on| n141
  n46 -->|Depends on| n243
  n48 -->|Verifies| n97
  n48 -->|Verifies| n171
  n48 -->|In| n29
  n48 -->|Depends on| n97
  n48 -->|Depends on| n21
  n48 -->|Depends on| n33
  n48 -->|Depends on| n28
  n48 -->|Depends on| n20
  n48 -->|Depends on| n18
  n48 -->|Depends on| n137
  n48 -->|Depends on| n6
  n48 -->|Depends on| n8
  n48 -->|Depends on| n141
  n48 -->|Depends on| n232
  n48 -->|Depends on| n49
  n48 -->|Depends on| n243
  n50 -->|Verifies| n97
  n50 -->|In| n29
  n50 -->|Depends on| n97
  n50 -->|Depends on| n21
  n50 -->|Depends on| n33
  n50 -->|Depends on| n28
  n50 -->|Depends on| n20
  n50 -->|Depends on| n18
  n50 -->|Depends on| n137
  n50 -->|Depends on| n6
  n50 -->|Depends on| n8
  n50 -->|Depends on| n141
  n50 -->|Depends on| n232
  n50 -->|Depends on| n49
  n50 -->|Depends on| n200
  n50 -->|Depends on| n233
  n50 -->|Depends on| n243
  n53 -->|Verifies| n708
  n53 -->|Verifies| n700
  n53 -->|Verifies| n333
  n53 -->|In| n29
  n53 -->|Depends on| n708
  n53 -->|Depends on| n700
  n53 -->|Depends on| n54
  n53 -->|Depends on| n236
  n53 -->|Depends on| n243
  n56 -->|Verifies| n299
  n56 -->|Verifies| n298
  n56 -->|In| n29
  n56 -->|Depends on| n5
  n56 -->|Depends on| n28
  n56 -->|Depends on| n141
  n56 -->|Depends on| n95
  n56 -->|Depends on| n242
  n56 -->|Depends on| n135
  n56 -->|Depends on| n243
  n57 -->|Verifies| n100
  n57 -->|Verifies| n101
  n57 -->|Verifies| n165
  n57 -->|Verifies| n722
  n57 -->|Verifies| n720
  n57 -->|Verifies| n204
  n57 -->|Verifies| n322
  n57 -->|In| n29
  n57 -->|Depends on| n100
  n57 -->|Depends on| n33
  n57 -->|Depends on| n28
  n57 -->|Depends on| n141
  n57 -->|Depends on| n137
  n57 -->|Depends on| n52
  n57 -->|Depends on| n134
  n57 -->|Depends on| n233
  n57 -->|Depends on| n243
  n58 -->|Verifies| n125
  n58 -->|In| n29
  n58 -->|Depends on| n125
  n58 -->|Depends on| n21
  n58 -->|Depends on| n33
  n58 -->|Depends on| n141
  n58 -->|Depends on| n52
  n58 -->|Depends on| n88
  n58 -->|Depends on| n243
  n59 -->|Verifies| n119
  n59 -->|In| n29
  n59 -->|Depends on| n119
  n59 -->|Depends on| n33
  n59 -->|Depends on| n28
  n59 -->|Depends on| n20
  n59 -->|Depends on| n18
  n59 -->|Depends on| n137
  n59 -->|Depends on| n141
  n59 -->|Depends on| n233
  n59 -->|Depends on| n243
  n60 -->|Verifies| n105
  n60 -->|Verifies| n187
  n60 -->|Verifies| n318
  n60 -->|Verifies| n148
  n60 -->|Verifies| n149
  n60 -->|Verifies| n153
  n60 -->|Verifies| n160
  n60 -->|Verifies| n155
  n60 -->|Verifies| n157
  n60 -->|Verifies| n158
  n60 -->|Verifies| n159
  n60 -->|Verifies| n156
  n60 -->|Verifies| n154
  n60 -->|In| n29
  n60 -->|Depends on| n105
  n60 -->|Depends on| n21
  n60 -->|Depends on| n28
  n60 -->|Depends on| n150
  n60 -->|Depends on| n141
  n60 -->|Depends on| n233
  n60 -->|Depends on| n243
  n61 -->|Verifies| n115
  n61 -->|Verifies| n184
  n61 -->|Verifies| n169
  n61 -->|Verifies| n195
  n61 -->|In| n29
  n61 -->|Depends on| n115
  n61 -->|Depends on| n141
  n61 -->|Depends on| n137
  n61 -->|Depends on| n243
  n62 -->|Verifies| n106
  n62 -->|Verifies| n688
  n62 -->|In| n29
  n62 -->|Depends on| n106
  n62 -->|Depends on| n688
  n62 -->|Depends on| n8
  n62 -->|Depends on| n20
  n62 -->|Depends on| n18
  n62 -->|Depends on| n137
  n62 -->|Depends on| n3
  n62 -->|Depends on| n47
  n62 -->|Depends on| n83
  n62 -->|Depends on| n243
  n63 -->|Verifies| n120
  n63 -->|Verifies| n107
  n63 -->|In| n29
  n63 -->|Depends on| n120
  n63 -->|Depends on| n33
  n63 -->|Depends on| n20
  n63 -->|Depends on| n18
  n63 -->|Depends on| n137
  n63 -->|Depends on| n693
  n63 -->|Depends on| n83
  n63 -->|Depends on| n141
  n63 -->|Depends on| n243
  n64 -->|Verifies| n109
  n64 -->|In| n29
  n64 -->|Depends on| n109
  n64 -->|Depends on| n87
  n64 -->|Depends on| n243
  n65 -->|Verifies| n110
  n65 -->|In| n29
  n65 -->|Depends on| n110
  n65 -->|Depends on| n33
  n65 -->|Depends on| n141
  n65 -->|Depends on| n243
  n66 -->|Verifies| n167
  n66 -->|Verifies| n186
  n66 -->|In| n29
  n66 -->|Depends on| n167
  n66 -->|Depends on| n21
  n66 -->|Depends on| n20
  n66 -->|Depends on| n3
  n66 -->|Depends on| n89
  n66 -->|Depends on| n83
  n66 -->|Depends on| n688
  n66 -->|Depends on| n8
  n66 -->|Depends on| n243
  n67 -->|Verifies| n128
  n67 -->|In| n29
  n67 -->|Depends on| n128
  n67 -->|Depends on| n167
  n67 -->|Depends on| n194
  n67 -->|Depends on| n20
  n67 -->|Depends on| n28
  n67 -->|Depends on| n141
  n67 -->|Depends on| n233
  n67 -->|Depends on| n243
  n68 -->|Verifies| n103
  n68 -->|Verifies| n117
  n68 -->|Verifies| n111
  n68 -->|In| n29
  n68 -->|Depends on| n103
  n68 -->|Depends on| n111
  n68 -->|Depends on| n21
  n68 -->|Depends on| n28
  n68 -->|Depends on| n141
  n68 -->|Depends on| n83
  n68 -->|Depends on| n243
  n69 -->|Verifies| n123
  n69 -->|Verifies| n202
  n69 -->|Verifies| n292
  n69 -->|In| n29
  n69 -->|Depends on| n123
  n69 -->|Depends on| n21
  n69 -->|Depends on| n33
  n69 -->|Depends on| n28
  n69 -->|Depends on| n20
  n69 -->|Depends on| n18
  n69 -->|Depends on| n137
  n69 -->|Depends on| n89
  n69 -->|Depends on| n83
  n69 -->|Depends on| n141
  n69 -->|Depends on| n243
  n69 -->|Depends on| n693
  n70 -->|Verifies| n130
  n70 -->|Verifies| n313
  n70 -->|Verifies| n291
  n70 -->|Verifies| n307
  n70 -->|In| n29
  n70 -->|Depends on| n130
  n70 -->|Depends on| n21
  n70 -->|Depends on| n33
  n70 -->|Depends on| n6
  n70 -->|Depends on| n20
  n70 -->|Depends on| n18
  n70 -->|Depends on| n137
  n70 -->|Depends on| n89
  n70 -->|Depends on| n83
  n70 -->|Depends on| n141
  n70 -->|Depends on| n243
  n70 -->|Depends on| n136
  n70 -->|Depends on| n8
  n71 -->|Verifies| n113
  n71 -->|Verifies| n115
  n71 -->|Verifies| n174
  n71 -->|Verifies| n189
  n71 -->|Verifies| n681
  n71 -->|Verifies| n116
  n71 -->|Verifies| n167
  n71 -->|In| n29
  n71 -->|Depends on| n113
  n71 -->|Depends on| n115
  n71 -->|Depends on| n116
  n71 -->|Depends on| n0
  n71 -->|Depends on| n28
  n71 -->|Depends on| n21
  n71 -->|Depends on| n8
  n71 -->|Depends on| n6
  n71 -->|Depends on| n18
  n71 -->|Depends on| n137
  n71 -->|Depends on| n682
  n71 -->|Depends on| n141
  n71 -->|Depends on| n72
  n71 -->|Depends on| n243
  n73 -->|Verifies| n102
  n73 -->|Verifies| n308
  n73 -->|In| n29
  n73 -->|Depends on| n102
  n73 -->|Depends on| n21
  n73 -->|Depends on| n33
  n73 -->|Depends on| n28
  n73 -->|Depends on| n89
  n73 -->|Depends on| n141
  n73 -->|Depends on| n243
  n73 -->|Depends on| n258
  n74 -->|Verifies| n129
  n74 -->|Verifies| n313
  n74 -->|Verifies| n291
  n74 -->|In| n29
  n74 -->|Depends on| n129
  n74 -->|Depends on| n21
  n74 -->|Depends on| n33
  n74 -->|Depends on| n20
  n74 -->|Depends on| n18
  n74 -->|Depends on| n137
  n74 -->|Depends on| n89
  n74 -->|Depends on| n141
  n74 -->|Depends on| n243
  n75 -->|Verifies| n118
  n75 -->|In| n29
  n75 -->|Depends on| n118
  n75 -->|Depends on| n115
  n75 -->|Depends on| n141
  n75 -->|Depends on| n243
  n76 -->|Verifies| n104
  n76 -->|Verifies| n147
  n76 -->|In| n29
  n76 -->|Depends on| n104
  n76 -->|Depends on| n21
  n76 -->|Depends on| n33
  n76 -->|Depends on| n89
  n76 -->|Depends on| n83
  n76 -->|Depends on| n141
  n76 -->|Depends on| n243
  n77 -->|Verifies| n167
  n77 -->|In| n29
  n77 -->|Depends on| n167
  n77 -->|Depends on| n21
  n77 -->|Depends on| n20
  n77 -->|Depends on| n3
  n77 -->|Depends on| n89
  n77 -->|Depends on| n55
  n77 -->|Depends on| n243
  n78 -->|Verifies| n119
  n78 -->|Verifies| n181
  n78 -->|Verifies| n167
  n78 -->|In| n29
  n78 -->|Depends on| n119
  n78 -->|Depends on| n21
  n78 -->|Depends on| n33
  n78 -->|Depends on| n20
  n78 -->|Depends on| n18
  n78 -->|Depends on| n137
  n78 -->|Depends on| n141
  n78 -->|Depends on| n89
  n78 -->|Depends on| n55
  n78 -->|Depends on| n243
  n80 -->|Verifies| n687
  n80 -->|In| n29
  n80 -->|Depends on| n687
  n80 -->|Depends on| n79
  n80 -->|Depends on| n141
  n80 -->|Depends on| n243
  n81 -->|Verifies| n103
  n81 -->|Verifies| n117
  n81 -->|Verifies| n111
  n81 -->|Verifies| n124
  n81 -->|In| n29
  n81 -->|Depends on| n103
  n81 -->|Depends on| n111
  n81 -->|Depends on| n117
  n81 -->|Depends on| n115
  n81 -->|Depends on| n21
  n81 -->|Depends on| n28
  n81 -->|Depends on| n141
  n81 -->|Depends on| n83
  n81 -->|Depends on| n233
  n81 -->|Depends on| n243
  n82 -->|Verifies| n112
  n82 -->|Verifies| n96
  n82 -->|Verifies| n127
  n82 -->|In| n29
  n82 -->|Depends on| n112
  n82 -->|Depends on| n21
  n82 -->|Depends on| n33
  n82 -->|Depends on| n20
  n82 -->|Depends on| n18
  n82 -->|Depends on| n139
  n82 -->|Depends on| n83
  n82 -->|Depends on| n141
  n82 -->|Depends on| n243
  n82 -->|Depends on| n144
  n82 -->|Depends on| n137
  n84 -->|Verifies| n112
  n84 -->|Verifies| n121
  n84 -->|Verifies| n127
  n84 -->|In| n29
  n84 -->|Depends on| n112
  n84 -->|Depends on| n21
  n84 -->|Depends on| n33
  n84 -->|Depends on| n20
  n84 -->|Depends on| n18
  n84 -->|Depends on| n137
  n84 -->|Depends on| n89
  n84 -->|Depends on| n83
  n84 -->|Depends on| n139
  n84 -->|Depends on| n200
  n84 -->|Depends on| n141
  n84 -->|Depends on| n243
  n84 -->|Depends on| n136
  n84 -->|Depends on| n144
  n85 -->|Verifies| n119
  n85 -->|Verifies| n181
  n85 -->|In| n29
  n85 -->|Depends on| n119
  n85 -->|Depends on| n8
  n85 -->|Depends on| n6
  n85 -->|Depends on| n28
  n85 -->|Depends on| n20
  n85 -->|Depends on| n18
  n85 -->|Depends on| n137
  n85 -->|Depends on| n141
  n85 -->|Depends on| n188
  n85 -->|Depends on| n51
  n85 -->|Depends on| n241
  n85 -->|Depends on| n243
  n86 -->|Verifies| n122
  n86 -->|Verifies| n292
  n86 -->|In| n29
  n86 -->|Depends on| n122
  n86 -->|Depends on| n21
  n86 -->|Depends on| n33
  n86 -->|Depends on| n141
  n86 -->|Depends on| n243
  n86 -->|Depends on| n136
  n86 -->|Depends on| n83
  n90 -->|Verifies| n126
  n90 -->|Verifies| n120
  n90 -->|Verifies| n107
  n90 -->|Verifies| n688
  n90 -->|Verifies| n108
  n90 -->|Verifies| n190
  n90 -->|Verifies| n690
  n90 -->|Verifies| n300
  n90 -->|Verifies| n171
  n90 -->|In| n29
  n90 -->|Depends on| n126
  n90 -->|Depends on| n120
  n90 -->|Depends on| n21
  n90 -->|Depends on| n33
  n90 -->|Depends on| n28
  n90 -->|Depends on| n20
  n90 -->|Depends on| n18
  n90 -->|Depends on| n7
  n90 -->|Depends on| n8
  n90 -->|Depends on| n167
  n90 -->|Depends on| n3
  n90 -->|Depends on| n234
  n90 -->|Depends on| n137
  n90 -->|Depends on| n693
  n90 -->|Depends on| n89
  n90 -->|Depends on| n83
  n90 -->|Depends on| n141
  n90 -->|Depends on| n243
  n91 -->|Verifies| n126
  n91 -->|Verifies| n190
  n91 -->|In| n29
  n91 -->|Depends on| n126
  n91 -->|Depends on| n21
  n91 -->|Depends on| n28
  n91 -->|Depends on| n20
  n91 -->|Depends on| n18
  n91 -->|Depends on| n7
  n91 -->|Depends on| n8
  n91 -->|Depends on| n167
  n91 -->|Depends on| n3
  n91 -->|Depends on| n190
  n91 -->|Depends on| n233
  n91 -->|Depends on| n137
  n91 -->|Depends on| n693
  n91 -->|Depends on| n89
  n91 -->|Depends on| n83
  n91 -->|Depends on| n141
  n91 -->|Depends on| n243
  n92 -->|Verifies| n716
  n92 -->|In| n29
  n92 -->|Depends on| n708
  n92 -->|Depends on| n715
  n92 -->|Depends on| n716
  n92 -->|Depends on| n93
  n92 -->|Depends on| n243
  n94 -->|Verifies| n98
  n94 -->|Verifies| n99
  n94 -->|Verifies| n289
  n94 -->|In| n29
  n94 -->|Depends on| n98
  n94 -->|Depends on| n33
  n94 -->|Depends on| n20
  n94 -->|Depends on| n18
  n94 -->|Depends on| n141
  n94 -->|Depends on| n51
  n94 -->|Depends on| n243
  n96 -->|Serves| n377
  n96 -->|Depends on| n196
  n96 -->|Depends on| n233
  n97 -->|Serves| n377
  n97 -->|Part of| n30
  n97 -->|Depends on| n115
  n97 -->|Depends on| n171
  n97 -->|Depends on| n141
  n97 -->|Depends on| n137
  n97 -->|Depends on| n199
  n97 -->|Depends on| n197
  n97 -->|Depends on| n286
  n97 -->|Depends on| n324
  n97 -->|Depends on| n142
  n97 -->|Depends on| n22
  n97 -->|Depends on| n7
  n97 -->|Depends on| n6
  n97 -->|Depends on| n8
  n97 -->|Depends on| n18
  n97 -->|Depends on| n9
  n97 -->|Depends on| n172
  n97 -->|Depends on| n27
  n97 -->|Depends on| n233
  n97 -->|Depends on| n232
  n97 -->|Depends on| n200
  n97 -->|Depends on| n201
  n97 -->|Depends on| n203
  n97 -->|Depends on| n202
  n97 -->|Depends on| n3
  n97 -->|Depends on| n186
  n97 -->|Depends on| n136
  n98 -->|Serves| n384
  n98 -->|Part of| n30
  n98 -->|Depends on| n115
  n98 -->|Depends on| n99
  n98 -->|Depends on| n0
  n98 -->|Depends on| n27
  n98 -->|Depends on| n233
  n99 -->|Serves| n384
  n99 -->|Depends on| n115
  n99 -->|Depends on| n182
  n99 -->|Depends on| n19
  n99 -->|Depends on| n188
  n99 -->|Depends on| n186
  n99 -->|Depends on| n137
  n99 -->|Depends on| n18
  n99 -->|Depends on| n233
  n99 -->|Depends on| n131
  n100 -->|Serves| n377
  n100 -->|Part of| n30
  n100 -->|Depends on| n115
  n100 -->|Depends on| n101
  n100 -->|Depends on| n8
  n100 -->|Depends on| n18
  n100 -->|Depends on| n27
  n100 -->|Depends on| n233
  n101 -->|Serves| n377
  n101 -->|Depends on| n115
  n101 -->|Depends on| n165
  n101 -->|Depends on| n233
  n102 -->|Serves| n384
  n102 -->|Part of| n30
  n102 -->|Depends on| n115
  n102 -->|Depends on| n17
  n102 -->|Depends on| n258
  n102 -->|Depends on| n137
  n102 -->|Depends on| n6
  n102 -->|Depends on| n8
  n102 -->|Depends on| n18
  n102 -->|Depends on| n266
  n102 -->|Depends on| n27
  n102 -->|Depends on| n233
  n103 -->|Serves| n377
  n103 -->|Part of| n30
  n103 -->|Depends on| n141
  n103 -->|Depends on| n115
  n103 -->|Depends on| n124
  n103 -->|Depends on| n167
  n103 -->|Depends on| n194
  n103 -->|Depends on| n101
  n103 -->|Depends on| n117
  n103 -->|Depends on| n8
  n103 -->|Depends on| n18
  n103 -->|Depends on| n20
  n103 -->|Depends on| n27
  n103 -->|Depends on| n233
  n103 -->|Depends on| n0
  n103 -->|Depends on| n118
  n103 -->|Depends on| n116
  n104 -->|Serves| n377
  n104 -->|Part of| n30
  n104 -->|Depends on| n115
  n104 -->|Depends on| n165
  n104 -->|Depends on| n101
  n104 -->|Depends on| n2
  n104 -->|Depends on| n147
  n104 -->|Depends on| n269
  n104 -->|Depends on| n146
  n104 -->|Depends on| n6
  n104 -->|Depends on| n8
  n104 -->|Depends on| n18
  n104 -->|Depends on| n27
  n104 -->|Depends on| n233
  n105 -->|Serves| n377
  n105 -->|Part of| n30
  n105 -->|Depends on| n115
  n105 -->|Depends on| n151
  n105 -->|Depends on| n27
  n105 -->|Depends on| n233
  n105 -->|Depends on| n96
  n106 -->|Serves| n691
  n106 -->|Depends on| n688
  n106 -->|Depends on| n6
  n106 -->|Depends on| n18
  n106 -->|Depends on| n233
  n107 -->|Serves| n691
  n107 -->|Depends on| n141
  n107 -->|Depends on| n688
  n107 -->|Depends on| n233
  n108 -->|Serves| n377
  n108 -->|Depends on| n96
  n108 -->|Depends on| n233
  n109 -->|Serves| n377
  n109 -->|Depends on| n32
  n110 -->|Serves| n377
  n110 -->|Part of| n30
  n110 -->|Depends on| n115
  n110 -->|Depends on| n109
  n110 -->|Depends on| n6
  n110 -->|Depends on| n8
  n110 -->|Depends on| n18
  n110 -->|Depends on| n27
  n110 -->|Depends on| n141
  n110 -->|Depends on| n233
  n111 -->|Serves| n377
  n111 -->|Part of| n30
  n111 -->|Depends on| n115
  n111 -->|Depends on| n117
  n111 -->|Depends on| n194
  n111 -->|Depends on| n27
  n111 -->|Depends on| n233
  n112 -->|Serves| n384
  n112 -->|Part of| n30
  n112 -->|Depends on| n115
  n112 -->|Depends on| n137
  n112 -->|Depends on| n186
  n112 -->|Depends on| n19
  n112 -->|Depends on| n139
  n112 -->|Depends on| n200
  n112 -->|Depends on| n6
  n112 -->|Depends on| n8
  n112 -->|Depends on| n18
  n112 -->|Depends on| n27
  n112 -->|Depends on| n233
  n112 -->|Depends on| n20
  n112 -->|Depends on| n141
  n112 -->|Depends on| n121
  n112 -->|Depends on| n136
  n112 -->|Depends on| n96
  n112 -->|Depends on| n117
  n112 -->|Depends on| n127
  n112 -->|Depends on| n171
  n113 -->|Serves| n377
  n113 -->|Part of| n30
  n113 -->|Depends on| n115
  n113 -->|Depends on| n4
  n113 -->|Depends on| n27
  n114 -->|Serves| n385
  n114 -->|Applied by| n113
  n114 -->|Applied by| n174
  n114 -->|Applied by| n681
  n114 -->|Applied by| n682
  n115 -->|Serves| n377
  n115 -->|Depends on| n141
  n115 -->|Depends on| n167
  n115 -->|Depends on| n166
  n115 -->|Depends on| n179
  n115 -->|Depends on| n194
  n115 -->|Depends on| n181
  n115 -->|Depends on| n27
  n115 -->|Depends on| n20
  n115 -->|Depends on| n3
  n115 -->|Depends on| n382
  n115 -->|Depends on| n233
  n115 -->|Depends on| n137
  n115 -->|Depends on| n188
  n115 -->|Depends on| n117
  n115 -->|Depends on| n135
  n115 -->|Depends on| n182
  n115 -->|Depends on| n18
  n115 -->|Depends on| n6
  n115 -->|Depends on| n708
  n115 -->|Depends on| n184
  n115 -->|Depends on| n169
  n115 -->|Depends on| n174
  n115 -->|Depends on| n195
  n115 -->|Depends on| n186
  n116 -->|Serves| n377
  n116 -->|Depends on| n99
  n116 -->|Depends on| n107
  n116 -->|Depends on| n106
  n116 -->|Depends on| n688
  n116 -->|Depends on| n681
  n116 -->|Depends on| n108
  n116 -->|Depends on| n18
  n117 -->|Serves| n377
  n117 -->|Depends on| n196
  n117 -->|Depends on| n233
  n118 -->|Serves| n377
  n118 -->|Depends on| n271
  n118 -->|Depends on| n101
  n118 -->|Depends on| n165
  n118 -->|Depends on| n2
  n118 -->|Depends on| n147
  n118 -->|Depends on| n269
  n118 -->|Depends on| n18
  n118 -->|Depends on| n233
  n119 -->|Serves| n384
  n119 -->|Part of| n30
  n119 -->|Depends on| n115
  n119 -->|Depends on| n181
  n119 -->|Depends on| n8
  n119 -->|Depends on| n27
  n119 -->|Depends on| n233
  n120 -->|Serves| n691
  n120 -->|Part of| n30
  n120 -->|Depends on| n141
  n120 -->|Depends on| n115
  n120 -->|Depends on| n107
  n120 -->|Depends on| n688
  n120 -->|Depends on| n108
  n120 -->|Depends on| n8
  n120 -->|Depends on| n18
  n120 -->|Depends on| n27
  n120 -->|Depends on| n233
  n121 -->|Serves| n384
  n122 -->|Serves| n384
  n122 -->|Part of| n30
  n122 -->|Depends on| n115
  n122 -->|Depends on| n137
  n122 -->|Depends on| n186
  n122 -->|Depends on| n136
  n122 -->|Depends on| n6
  n122 -->|Depends on| n7
  n122 -->|Depends on| n18
  n122 -->|Depends on| n27
  n122 -->|Depends on| n233
  n123 -->|Serves| n384
  n123 -->|Part of| n30
  n123 -->|Depends on| n115
  n123 -->|Depends on| n137
  n123 -->|Depends on| n186
  n123 -->|Depends on| n182
  n123 -->|Depends on| n230
  n123 -->|Depends on| n229
  n123 -->|Depends on| n203
  n123 -->|Depends on| n202
  n123 -->|Depends on| n6
  n123 -->|Depends on| n8
  n123 -->|Depends on| n7
  n123 -->|Depends on| n18
  n123 -->|Depends on| n9
  n123 -->|Depends on| n172
  n123 -->|Depends on| n3
  n123 -->|Depends on| n27
  n123 -->|Depends on| n233
  n123 -->|Depends on| n232
  n123 -->|Depends on| n204
  n123 -->|Depends on| n126
  n123 -->|Depends on| n141
  n124 -->|Serves| n377
  n124 -->|Depends on| n115
  n124 -->|Depends on| n194
  n124 -->|Depends on| n27
  n125 -->|Serves| n377
  n125 -->|Part of| n30
  n125 -->|Depends on| n100
  n125 -->|Depends on| n20
  n126 -->|Serves| n691
  n126 -->|Part of| n30
  n126 -->|Depends on| n141
  n126 -->|Depends on| n115
  n126 -->|Depends on| n104
  n126 -->|Depends on| n165
  n126 -->|Depends on| n101
  n126 -->|Depends on| n688
  n126 -->|Depends on| n108
  n126 -->|Depends on| n690
  n126 -->|Depends on| n691
  n126 -->|Depends on| n2
  n126 -->|Depends on| n147
  n126 -->|Depends on| n686
  n126 -->|Depends on| n20
  n126 -->|Depends on| n117
  n126 -->|Depends on| n6
  n126 -->|Depends on| n8
  n126 -->|Depends on| n18
  n126 -->|Depends on| n27
  n126 -->|Depends on| n171
  n126 -->|Depends on| n233
  n126 -->|Depends on| n118
  n126 -->|Depends on| n708
  n126 -->|Depends on| n687
  n126 -->|Depends on| n116
  n126 -->|Depends on| n0
  n127 -->|Serves| n384
  n127 -->|Depends on| n144
  n127 -->|Depends on| n139
  n127 -->|Depends on| n137
  n127 -->|Depends on| n186
  n127 -->|Depends on| n121
  n127 -->|Depends on| n6
  n127 -->|Depends on| n18
  n127 -->|Depends on| n233
  n128 -->|Serves| n377
  n128 -->|Part of| n30
  n128 -->|Depends on| n115
  n128 -->|Depends on| n167
  n128 -->|Depends on| n194
  n128 -->|Depends on| n179
  n128 -->|Depends on| n27
  n128 -->|Depends on| n233
  n129 -->|Serves| n384
  n129 -->|Part of| n30
  n129 -->|Depends on| n115
  n129 -->|Depends on| n6
  n129 -->|Depends on| n8
  n129 -->|Depends on| n18
  n129 -->|Depends on| n266
  n129 -->|Depends on| n20
  n129 -->|Depends on| n141
  n129 -->|Depends on| n27
  n129 -->|Depends on| n233
  n130 -->|Serves| n384
  n130 -->|Part of| n30
  n130 -->|Depends on| n115
  n130 -->|Depends on| n137
  n130 -->|Depends on| n186
  n130 -->|Depends on| n6
  n130 -->|Depends on| n8
  n130 -->|Depends on| n136
  n130 -->|Depends on| n19
  n130 -->|Depends on| n200
  n130 -->|Depends on| n18
  n130 -->|Depends on| n16
  n130 -->|Depends on| n257
  n130 -->|Depends on| n27
  n130 -->|Depends on| n233
  n130 -->|Depends on| n20
  n130 -->|Depends on| n141
  n130 -->|Depends on| n193
  n147 -->|Serves| n377
  n147 -->|Depends on| n14
  n147 -->|Depends on| n145
  n148 -->|Serves| n377
  n148 -->|Depends on| n233
  n149 -->|Implements| n151
  n149 -->|Depends on| n3
  n149 -->|Depends on| n148
  n149 -->|Depends on| n233
  n152 -->|Chooses| n149
  n152 -->|Chooses| n153
  n152 -->|Chooses| n160
  n152 -->|Chooses| n155
  n152 -->|Chooses| n157
  n152 -->|Chooses| n158
  n152 -->|Chooses| n159
  n152 -->|Chooses| n156
  n152 -->|Chooses| n154
  n152 -->|In| n13
  n152 -->|In| n29
  n153 -->|Implements| n151
  n153 -->|Depends on| n7
  n153 -->|Depends on| n6
  n153 -->|Depends on| n8
  n153 -->|Depends on| n18
  n153 -->|Depends on| n150
  n153 -->|Depends on| n148
  n153 -->|Depends on| n233
  n154 -->|Implements| n151
  n154 -->|Depends on| n7
  n154 -->|Depends on| n6
  n154 -->|Depends on| n8
  n154 -->|Depends on| n16
  n154 -->|Depends on| n137
  n154 -->|Depends on| n18
  n154 -->|Depends on| n148
  n154 -->|Depends on| n233
  n155 -->|Implements| n151
  n155 -->|Depends on| n7
  n155 -->|Depends on| n8
  n155 -->|Depends on| n22
  n155 -->|Depends on| n18
  n155 -->|Depends on| n150
  n155 -->|Depends on| n148
  n155 -->|Depends on| n233
  n156 -->|Implements| n151
  n156 -->|Depends on| n17
  n156 -->|Depends on| n20
  n156 -->|Depends on| n148
  n156 -->|Depends on| n233
  n157 -->|Implements| n151
  n157 -->|Depends on| n7
  n157 -->|Depends on| n8
  n157 -->|Depends on| n11
  n157 -->|Depends on| n18
  n157 -->|Depends on| n150
  n157 -->|Depends on| n148
  n157 -->|Depends on| n233
  n158 -->|Implements| n151
  n158 -->|Depends on| n148
  n158 -->|Depends on| n233
  n159 -->|Implements| n151
  n159 -->|Depends on| n3
  n159 -->|Depends on| n150
  n159 -->|Depends on| n148
  n159 -->|Depends on| n233
  n160 -->|Implements| n151
  n160 -->|Depends on| n7
  n160 -->|Depends on| n8
  n160 -->|Depends on| n20
  n160 -->|Depends on| n18
  n160 -->|Depends on| n150
  n160 -->|Depends on| n148
  n160 -->|Depends on| n233
  n161 -->|In| n13
  n161 -->|In| n25
  n161 -->|In| n29
  n161 -->|In| n1
  n161 -->|Serves| n384
  n163 -->|Serves| n384
  n163 -->|Applied by| n161
  n163 -->|Applied by| n239
  n164 -->|Serves| n384
  n165 -->|Serves| n377
  n165 -->|Depends on| n141
  n165 -->|Depends on| n137
  n165 -->|Depends on| n18
  n165 -->|Depends on| n196
  n165 -->|Depends on| n19
  n165 -->|Depends on| n204
  n165 -->|Depends on| n234
  n165 -->|Depends on| n136
  n166 -->|Serves| n377
  n166 -->|Depends on| n132
  n166 -->|Depends on| n185
  n166 -->|Depends on| n188
  n166 -->|Depends on| n19
  n166 -->|Depends on| n137
  n166 -->|Depends on| n244
  n166 -->|Depends on| n190
  n166 -->|Depends on| n141
  n167 -->|Serves| n377
  n167 -->|Depends on| n137
  n167 -->|Depends on| n382
  n167 -->|Depends on| n168
  n167 -->|Depends on| n188
  n167 -->|Depends on| n185
  n167 -->|Depends on| n14
  n167 -->|Depends on| n6
  n167 -->|Depends on| n18
  n167 -->|Depends on| n191
  n167 -->|Depends on| n186
  n167 -->|Depends on| n176
  n167 -->|Depends on| n196
  n167 -->|Depends on| n204
  n167 -->|Depends on| n19
  n167 -->|Depends on| n234
  n167 -->|Depends on| n173
  n167 -->|Depends on| n171
  n167 -->|Depends on| n11
  n167 -->|Depends on| n177
  n167 -->|Depends on| n699
  n167 -->|Depends on| n698
  n167 -->|Depends on| n701
  n167 -->|Depends on| n34
  n167 -->|Depends on| n35
  n167 -->|Depends on| n4
  n168 -->|Serves| n377
  n169 -->|Serves| n377
  n169 -->|Depends on| n141
  n169 -->|Depends on| n189
  n169 -->|Depends on| n3
  n169 -->|Depends on| n241
  n171 -->|Serves| n377
  n171 -->|Depends on| n137
  n171 -->|Depends on| n199
  n171 -->|Depends on| n186
  n171 -->|Depends on| n6
  n171 -->|Depends on| n18
  n171 -->|Depends on| n9
  n171 -->|Depends on| n172
  n173 -->|Serves| n377
  n174 -->|Serves| n377
  n174 -->|Depends on| n141
  n174 -->|Depends on| n189
  n174 -->|Depends on| n241
  n175 -->|Serves| n377
  n176 -->|Serves| n377
  n176 -->|Depends on| n19
  n176 -->|Depends on| n234
  n176 -->|Depends on| n185
  n176 -->|Depends on| n188
  n176 -->|Depends on| n162
  n176 -->|Depends on| n175
  n176 -->|Depends on| n386
  n176 -->|Depends on| n137
  n176 -->|Depends on| n266
  n176 -->|Depends on| n164
  n176 -->|Depends on| n173
  n177 -->|Serves| n377
  n177 -->|Depends on| n382
  n177 -->|Depends on| n234
  n179 -->|Serves| n377
  n179 -->|Depends on| n10
  n179 -->|Depends on| n204
  n179 -->|Depends on| n138
  n179 -->|Depends on| n137
  n179 -->|Depends on| n379
  n179 -->|Depends on| n376
  n179 -->|Depends on| n175
  n179 -->|Depends on| n380
  n179 -->|Depends on| n381
  n179 -->|Depends on| n188
  n179 -->|Depends on| n6
  n179 -->|Depends on| n18
  n179 -->|Depends on| n186
  n179 -->|Depends on| n176
  n179 -->|Depends on| n19
  n179 -->|Depends on| n136
  n179 -->|Depends on| n240
  n179 -->|Depends on| n212
  n179 -->|Depends on| n206
  n179 -->|Depends on| n208
  n179 -->|Depends on| n216
  n179 -->|Depends on| n225
  n179 -->|Depends on| n222
  n179 -->|Depends on| n220
  n179 -->|Depends on| n210
  n180 -->|Serves| n224
  n180 -->|Applied by| n179
  n180 -->|Applied by| n194
  n181 -->|Serves| n384
  n181 -->|Depends on| n137
  n181 -->|Depends on| n188
  n181 -->|Depends on| n6
  n181 -->|Depends on| n18
  n181 -->|Depends on| n19
  n181 -->|Depends on| n241
  n182 -->|Serves| n384
  n182 -->|Depends on| n185
  n182 -->|Depends on| n19
  n182 -->|Depends on| n241
  n184 -->|Serves| n377
  n184 -->|Depends on| n137
  n184 -->|Depends on| n375
  n184 -->|Depends on| n183
  n184 -->|Depends on| n3
  n184 -->|Depends on| n182
  n184 -->|Depends on| n194
  n184 -->|Depends on| n239
  n185 -->|Serves| n377
  n185 -->|Depends on| n697
  n186 -->|Serves| n377
  n186 -->|Depends on| n137
  n186 -->|Depends on| n6
  n186 -->|Depends on| n18
  n186 -->|Depends on| n200
  n186 -->|Depends on| n19
  n186 -->|Depends on| n136
  n187 -->|Serves| n377
  n187 -->|Implements| n11
  n187 -->|Depends on| n6
  n187 -->|Depends on| n18
  n187 -->|Depends on| n9
  n187 -->|Depends on| n178
  n187 -->|Depends on| n24
  n188 -->|Serves| n377
  n188 -->|Depends on| n227
  n189 -->|Serves| n377
  n189 -->|Depends on| n20
  n190 -->|Serves| n377
  n190 -->|Depends on| n233
  n191 -->|Serves| n377
  n191 -->|Depends on| n188
  n191 -->|Depends on| n193
  n191 -->|Depends on| n32
  n191 -->|Depends on| n31
  n191 -->|Depends on| n10
  n191 -->|Depends on| n24
  n191 -->|Depends on| n9
  n191 -->|Depends on| n18
  n191 -->|Depends on| n185
  n191 -->|Depends on| n133
  n191 -->|Depends on| n234
  n191 -->|Depends on| n138
  n191 -->|Depends on| n19
  n192 -->|Serves| n384
  n192 -->|Applied by| n176
  n192 -->|Applied by| n194
  n194 -->|Serves| n377
  n194 -->|Depends on| n204
  n194 -->|Depends on| n132
  n194 -->|Depends on| n143
  n194 -->|Depends on| n137
  n194 -->|Depends on| n14
  n194 -->|Depends on| n6
  n194 -->|Depends on| n18
  n194 -->|Depends on| n19
  n194 -->|Depends on| n186
  n194 -->|Depends on| n241
  n194 -->|Depends on| n244
  n194 -->|Depends on| n214
  n194 -->|Depends on| n206
  n194 -->|Depends on| n222
  n194 -->|Depends on| n218
  n195 -->|Serves| n377
  n195 -->|Depends on| n6
  n195 -->|Depends on| n18
  n195 -->|Depends on| n137
  n195 -->|Depends on| n186
  n195 -->|Depends on| n170
  n196 -->|Serves| n377
  n196 -->|Depends on| n140
  n196 -->|Depends on| n137
  n196 -->|Depends on| n18
  n196 -->|Depends on| n19
  n196 -->|Depends on| n204
  n196 -->|Depends on| n234
  n196 -->|Depends on| n173
  n197 -->|Refines| n377
  n198 -->|Accepts| n197
  n202 -->|Serves| n377
  n202 -->|Depends on| n203
  n204 -->|Serves| n377
  n204 -->|Depends on| n708
  n204 -->|Depends on| n700
  n204 -->|Depends on| n722
  n204 -->|Depends on| n715
  n204 -->|Depends on| n718
  n204 -->|Depends on| n720
  n204 -->|Depends on| n716
  n204 -->|Depends on| n14
  n204 -->|Depends on| n6
  n204 -->|Depends on| n18
  n204 -->|Depends on| n236
  n205 -->|Serves| n377
  n205 -->|Applied by| n204
  n206 -->|Refines| n224
  n207 -->|Accepts| n206
  n208 -->|Refines| n224
  n209 -->|Accepts| n208
  n210 -->|Refines| n224
  n211 -->|Accepts| n210
  n212 -->|Refines| n224
  n213 -->|Accepts| n212
  n214 -->|Refines| n224
  n215 -->|Accepts| n214
  n216 -->|Refines| n224
  n217 -->|Accepts| n216
  n218 -->|Refines| n224
  n219 -->|Accepts| n218
  n220 -->|Refines| n222
  n220 -->|Depends on| n222
  n221 -->|Accepts| n220
  n222 -->|Refines| n224
  n223 -->|Accepts| n222
  n225 -->|Refines| n224
  n226 -->|Accepts| n225
  n227 -->|Refines| n387
  n228 -->|Accepts| n227
  n230 -->|Refines| n387
  n231 -->|Accepts| n230
  n232 -->|Written in| n239
  n232 -->|Depends on| n239
  n233 -->|Written in| n239
  n233 -->|Depends on| n239
  n234 -->|Written in| n239
  n234 -->|Depends on| n239
  n235 -->|Serves| n384
  n235 -->|Applied by| n234
  n235 -->|Applied by| n244
  n235 -->|Applied by| n233
  n235 -->|Applied by| n243
  n235 -->|Applied by| n232
  n236 -->|Written in| n239
  n237 -->|Written in| n239
  n238 -->|Written in| n239
  n240 -->|Written in| n239
  n241 -->|Written in| n239
  n242 -->|Written in| n239
  n243 -->|Written in| n239
  n243 -->|Depends on| n239
  n244 -->|Written in| n239
  n244 -->|Depends on| n239
  n245 -->|Written in| n239
  n247 -->|Serves| n384
  n249 -->|Serves| n384
  n251 -->|Serves| n384
  n254 -->|Serves| n384
  n255 -->|Serves| n384
  n257 -->|Serves| n384
  n259 -->|Serves| n384
  n260 -->|Serves| n384
  n261 -->|Serves| n384
  n266 -->|Serves| n384
  n270 -->|In| n13
  n270 -->|In| n29
  n270 -->|Serves| n378
  n272 -->|Serves| n377
  n272 -->|Applied by| n270
  n273 -->|Chooses| n289
  n273 -->|In| n13
  n273 -->|In| n29
  n273 -->|Serves| n378
  n274 -->|Implements| n31
  n274 -->|Uses| n265
  n274 -->|Uses| n256
  n274 -->|Depends on| n185
  n274 -->|Depends on| n18
  n275 -->|Implements| n31
  n275 -->|Depends on| n32
  n275 -->|Depends on| n185
  n276 -->|Chooses| n315
  n276 -->|In| n13
  n276 -->|In| n29
  n276 -->|Serves| n378
  n277 -->|Implements| n6
  n278 -->|Implements| n7
  n279 -->|Implements| n8
  n280 -->|Chooses| n291
  n280 -->|Chooses| n292
  n280 -->|In| n13
  n280 -->|In| n29
  n282 -->|Chooses| n326
  n282 -->|In| n13
  n282 -->|In| n29
  n282 -->|Serves| n378
  n283 -->|Implements| n2
  n283 -->|Uses| n250
  n284 -->|Chooses| n283
  n284 -->|In| n13
  n284 -->|In| n29
  n284 -->|Serves| n378
  n285 -->|Implements| n20
  n285 -->|Implements| n22
  n285 -->|Implements| n21
  n285 -->|Depends on| n286
  n285 -->|Depends on| n18
  n285 -->|Depends on| n141
  n285 -->|Depends on| n242
  n287 -->|Chooses| n296
  n287 -->|Chooses| n307
  n287 -->|In| n29
  n287 -->|Serves| n378
  n288 -->|Chooses| n298
  n288 -->|Chooses| n322
  n288 -->|Chooses| n308
  n288 -->|Chooses| n285
  n288 -->|In| n29
  n288 -->|Serves| n378
  n289 -->|Implements| n0
  n289 -->|Depends on| n6
  n289 -->|Depends on| n8
  n291 -->|Implements| n312
  n291 -->|Depends on| n7
  n291 -->|Depends on| n8
  n291 -->|Depends on| n6
  n291 -->|Depends on| n18
  n292 -->|Implements| n312
  n292 -->|Depends on| n7
  n292 -->|Depends on| n8
  n292 -->|Depends on| n6
  n292 -->|Depends on| n18
  n292 -->|Depends on| n293
  n292 -->|Depends on| n137
  n294 -->|Chooses| n332
  n294 -->|In| n13
  n294 -->|In| n29
  n295 -->|Serves| n378
  n295 -->|Applied by| n332
  n295 -->|Applied by| n294
  n296 -->|Implements| n6
  n296 -->|Implements| n8
  n296 -->|Implements| n7
  n296 -->|Implements| n33
  n296 -->|Depends on| n18
  n296 -->|Depends on| n297
  n296 -->|Depends on| n242
  n298 -->|Implements| n27
  n298 -->|Implements| n28
  n298 -->|Depends on| n290
  n298 -->|Depends on| n242
  n299 -->|Implements| n5
  n299 -->|Depends on| n27
  n299 -->|Depends on| n141
  n299 -->|Depends on| n135
  n299 -->|Depends on| n242
  n300 -->|Implements| n9
  n301 -->|Chooses| n277
  n301 -->|Chooses| n279
  n301 -->|Chooses| n278
  n301 -->|Chooses| n304
  n301 -->|Chooses| n305
  n301 -->|Chooses| n306
  n301 -->|Chooses| n323
  n301 -->|Chooses| n310
  n301 -->|Chooses| n309
  n301 -->|In| n13
  n301 -->|Serves| n378
  n302 -->|Implements| n18
  n303 -->|Chooses| n302
  n303 -->|Chooses| n300
  n303 -->|Chooses| n299
  n303 -->|Chooses| n316
  n303 -->|In| n13
  n303 -->|In| n29
  n303 -->|Serves| n378
  n304 -->|Implements| n20
  n304 -->|Depends on| n331
  n304 -->|Depends on| n142
  n305 -->|Implements| n22
  n305 -->|Depends on| n331
  n306 -->|Implements| n27
  n306 -->|Depends on| n242
  n307 -->|Implements| n16
  n307 -->|Depends on| n8
  n307 -->|Depends on| n18
  n307 -->|Depends on| n137
  n307 -->|Depends on| n257
  n308 -->|Implements| n17
  n309 -->|Implements| n16
  n310 -->|Implements| n17
  n311 -->|Serves| n378
  n311 -->|Applied by| n312
  n311 -->|Applied by| n280
  n311 -->|Applied by| n313
  n313 -->|Depends on| n312
  n314 -->|Chooses| n313
  n314 -->|In| n13
  n314 -->|In| n29
  n314 -->|Serves| n378
  n315 -->|Implements| n32
  n315 -->|Uses| n264
  n315 -->|Uses| n256
  n316 -->|Implements| n10
  n317 -->|Chooses| n187
  n317 -->|In| n13
  n317 -->|In| n29
  n317 -->|Serves| n378
  n318 -->|Implements| n24
  n319 -->|Chooses| n318
  n319 -->|In| n29
  n319 -->|Serves| n378
  n320 -->|Chooses| n321
  n320 -->|In| n13
  n320 -->|Serves| n378
  n321 -->|Implements| n24
  n321 -->|Depends on| n137
  n321 -->|Depends on| n281
  n321 -->|Depends on| n171
  n321 -->|Depends on| n178
  n322 -->|Implements| n3
  n322 -->|Depends on| n324
  n322 -->|Depends on| n325
  n323 -->|Implements| n3
  n323 -->|Depends on| n142
  n326 -->|Implements| n19
  n326 -->|Depends on| n281
  n327 -->|Chooses| n333
  n327 -->|In| n13
  n327 -->|In| n29
  n327 -->|Serves| n378
  n328 -->|Implements| n14
  n328 -->|Uses| n262
  n328 -->|Depends on| n19
  n328 -->|Depends on| n136
  n329 -->|Chooses| n328
  n329 -->|In| n13
  n329 -->|In| n29
  n329 -->|Serves| n378
  n330 -->|Chooses| n274
  n330 -->|In| n13
  n330 -->|In| n29
  n330 -->|Serves| n378
  n332 -->|Implements| n4
  n332 -->|Depends on| n694
  n332 -->|Depends on| n695
  n333 -->|Implements| n26
  n333 -->|Uses| n267
  n333 -->|Uses| n263
  n333 -->|Uses| n253
  n333 -->|Uses| n248
  n333 -->|Uses| n246
  n333 -->|Uses| n268
  n333 -->|Depends on| n242
  n334 -->|Serves| n377
  n334 -->|Applied by| n167
  n334 -->|Applied by| n112
  n335 -->|Serves| n384
  n335 -->|Applied by| n273
  n336 -->|Serves| n384
  n336 -->|Applied by| n167
  n336 -->|Applied by| n179
  n337 -->|Serves| n387
  n337 -->|Applied by| n606
  n337 -->|Applied by| n607
  n338 -->|Serves| n384
  n338 -->|Applied by| n173
  n338 -->|Applied by| n176
  n339 -->|Serves| n377
  n339 -->|Applied by| n104
  n339 -->|Applied by| n146
  n340 -->|Serves| n377
  n340 -->|Applied by| n30
  n340 -->|Applied by| n23
  n340 -->|Applied by| n15
  n340 -->|Applied by| n12
  n341 -->|Serves| n387
  n341 -->|Applied by| n607
  n341 -->|Applied by| n707
  n342 -->|Serves| n385
  n343 -->|Serves| n384
  n343 -->|Applied by| n167
  n343 -->|Applied by| n708
  n344 -->|Serves| n377
  n344 -->|Applied by| n685
  n344 -->|Applied by| n689
  n344 -->|Applied by| n679
  n344 -->|Applied by| n680
  n344 -->|Applied by| n683
  n344 -->|Applied by| n684
  n345 -->|Serves| n377
  n345 -->|Applied by| n97
  n345 -->|Applied by| n197
  n345 -->|Applied by| n582
  n345 -->|Applied by| n579
  n346 -->|Serves| n377
  n346 -->|Applied by| n191
  n346 -->|Applied by| n32
  n346 -->|Applied by| n133
  n347 -->|Serves| n377
  n347 -->|Applied by| n167
  n347 -->|Applied by| n166
  n348 -->|Serves| n384
  n348 -->|Applied by| n181
  n348 -->|Applied by| n119
  n349 -->|Serves| n384
  n349 -->|Applied by| n167
  n349 -->|Applied by| n166
  n349 -->|Applied by| n184
  n349 -->|Applied by| n191
  n349 -->|Applied by| n179
  n350 -->|Serves| n387
  n350 -->|Applied by| n186
  n350 -->|Applied by| n167
  n350 -->|Applied by| n166
  n350 -->|Applied by| n188
  n350 -->|Applied by| n227
  n350 -->|Applied by| n97
  n351 -->|Serves| n387
  n351 -->|Applied by| n186
  n351 -->|Applied by| n179
  n351 -->|Applied by| n130
  n351 -->|Applied by| n123
  n351 -->|Applied by| n230
  n351 -->|Applied by| n229
  n352 -->|Serves| n377
  n352 -->|Applied by| n152
  n352 -->|Applied by| n678
  n353 -->|Serves| n384
  n353 -->|Applied by| n700
  n353 -->|Applied by| n204
  n353 -->|Applied by| n167
  n353 -->|Applied by| n12
  n353 -->|Applied by| n15
  n354 -->|Serves| n377
  n354 -->|Applied by| n179
  n354 -->|Applied by| n167
  n354 -->|Applied by| n186
  n355 -->|Serves| n384
  n355 -->|Applied by| n167
  n355 -->|Applied by| n708
  n356 -->|Serves| n384
  n356 -->|Applied by| n182
  n356 -->|Applied by| n165
  n357 -->|Serves| n377
  n357 -->|Applied by| n166
  n357 -->|Applied by| n176
  n357 -->|Applied by| n194
  n357 -->|Applied by| n23
  n358 -->|Serves| n387
  n358 -->|Applied by| n186
  n358 -->|Applied by| n130
  n358 -->|Applied by| n313
  n358 -->|Applied by| n314
  n358 -->|Applied by| n97
  n358 -->|Applied by| n179
  n358 -->|Applied by| n112
  n359 -->|Serves| n377
  n359 -->|Applied by| n287
  n359 -->|Applied by| n660
  n359 -->|Applied by| n645
  n359 -->|Applied by| n591
  n360 -->|Serves| n377
  n360 -->|Applied by| n19
  n360 -->|Applied by| n138
  n360 -->|Applied by| n134
  n360 -->|Applied by| n179
  n361 -->|Serves| n384
  n361 -->|Applied by| n167
  n361 -->|Applied by| n181
  n361 -->|Applied by| n119
  n362 -->|Serves| n384
  n362 -->|Applied by| n167
  n363 -->|Serves| n377
  n363 -->|Applied by| n176
  n363 -->|Applied by| n167
  n364 -->|Serves| n377
  n364 -->|Applied by| n317
  n364 -->|Applied by| n320
  n364 -->|Applied by| n319
  n365 -->|Serves| n377
  n365 -->|Applied by| n196
  n365 -->|Applied by| n176
  n365 -->|Applied by| n167
  n366 -->|Serves| n387
  n366 -->|Applied by| n661
  n366 -->|Applied by| n658
  n366 -->|Applied by| n602
  n366 -->|Applied by| n601
  n367 -->|Serves| n377
  n367 -->|Applied by| n126
  n367 -->|Applied by| n120
  n367 -->|Applied by| n688
  n367 -->|Applied by| n693
  n367 -->|Applied by| n691
  n367 -->|Applied by| n631
  n367 -->|Applied by| n604
  n368 -->|Serves| n378
  n368 -->|Applied by| n303
  n368 -->|Applied by| n301
  n368 -->|Applied by| n288
  n368 -->|Applied by| n284
  n368 -->|Applied by| n327
  n368 -->|Applied by| n329
  n368 -->|Applied by| n276
  n368 -->|Applied by| n282
  n368 -->|Applied by| n557
  n368 -->|Applied by| n558
  n368 -->|Applied by| n564
  n368 -->|Applied by| n563
  n368 -->|Applied by| n561
  n368 -->|Applied by| n560
  n369 -->|Serves| n377
  n369 -->|Applied by| n97
  n369 -->|Applied by| n197
  n369 -->|Applied by| n572
  n369 -->|Applied by| n582
  n369 -->|Applied by| n588
  n370 -->|Serves| n378
  n370 -->|Applied by| n31
  n370 -->|Applied by| n275
  n370 -->|Applied by| n274
  n370 -->|Applied by| n330
  n370 -->|Applied by| n265
  n371 -->|Serves| n377
  n371 -->|Applied by| n167
  n371 -->|Applied by| n196
  n372 -->|Serves| n377
  n372 -->|Applied by| n179
  n372 -->|Applied by| n588
  n373 -->|Serves| n377
  n373 -->|Applied by| n179
  n373 -->|Applied by| n194
  n373 -->|Applied by| n186
  n374 -->|Serves| n384
  n374 -->|Applied by| n708
  n374 -->|Applied by| n700
  n374 -->|Applied by| n234
  n374 -->|Applied by| n236
  n374 -->|Applied by| n240
  n374 -->|Applied by| n244
  n374 -->|Applied by| n241
  n374 -->|Applied by| n233
  n374 -->|Applied by| n232
  n374 -->|Applied by| n242
  n374 -->|Applied by| n243
  n382 -->|Refines| n377
  n383 -->|Accepts| n382
  n388 -->|Releases| n30
  n389 -->|Releases| n30
  n389 -->|Assembled by| n545
  n390 -->|Releases| n30
  n390 -->|Assembled by| n555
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
  n399 -->|Assembled by| n398
  n400 -->|Releases| n30
  n400 -->|Assembled by| n389
  n401 -->|Releases| n30
  n401 -->|Assembled by| n399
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
  n410 -->|Assembled by| n409
  n411 -->|Releases| n30
  n411 -->|Assembled by| n400
  n412 -->|Releases| n30
  n412 -->|Assembled by| n410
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
  n421 -->|Assembled by| n420
  n422 -->|Releases| n30
  n422 -->|Assembled by| n411
  n423 -->|Releases| n30
  n423 -->|Assembled by| n421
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
  n432 -->|Assembled by| n431
  n433 -->|Releases| n30
  n433 -->|Assembled by| n422
  n434 -->|Releases| n30
  n434 -->|Assembled by| n432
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
  n443 -->|Assembled by| n442
  n444 -->|Releases| n30
  n444 -->|Assembled by| n433
  n445 -->|Releases| n30
  n445 -->|Assembled by| n443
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
  n454 -->|Assembled by| n453
  n455 -->|Releases| n30
  n455 -->|Assembled by| n444
  n456 -->|Releases| n30
  n456 -->|Assembled by| n454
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
  n465 -->|Assembled by| n455
  n466 -->|Releases| n30
  n466 -->|Assembled by| n465
  n467 -->|Releases| n30
  n467 -->|Assembled by| n466
  n468 -->|Releases| n30
  n468 -->|Assembled by| n388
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
  n545 -->|Releases| n30
  n545 -->|Assembled by| n534
  n546 -->|Releases| n30
  n546 -->|Assembled by| n544
  n547 -->|Releases| n30
  n547 -->|Assembled by| n546
  n548 -->|Releases| n30
  n548 -->|Assembled by| n547
  n549 -->|Releases| n30
  n549 -->|Assembled by| n548
  n550 -->|Releases| n30
  n550 -->|Assembled by| n549
  n551 -->|Releases| n30
  n551 -->|Assembled by| n550
  n552 -->|Releases| n30
  n552 -->|Assembled by| n551
  n553 -->|Releases| n30
  n553 -->|Assembled by| n552
  n554 -->|Releases| n30
  n554 -->|Assembled by| n553
  n555 -->|Releases| n30
  n555 -->|Assembled by| n554
  n556 -->|In| n29
  n556 -->|Serves| n378
  n557 -->|In| n13
  n557 -->|In| n29
  n557 -->|Serves| n378
  n558 -->|In| n13
  n558 -->|In| n29
  n558 -->|Serves| n378
  n559 -->|Serves| n377
  n559 -->|Applied by| n23
  n560 -->|In| n13
  n560 -->|In| n29
  n560 -->|Serves| n378
  n561 -->|In| n13
  n561 -->|In| n29
  n561 -->|Serves| n378
  n562 -->|Serves| n378
  n562 -->|Applied by| n557
  n562 -->|Applied by| n558
  n562 -->|Applied by| n564
  n562 -->|Applied by| n563
  n562 -->|Applied by| n561
  n562 -->|Applied by| n560
  n562 -->|Applied by| n556
  n563 -->|In| n13
  n563 -->|In| n29
  n563 -->|Serves| n378
  n564 -->|In| n13
  n564 -->|In| n29
  n564 -->|Serves| n378
  n565 -->|Verifies| n581
  n565 -->|Verifies| n592
  n565 -->|In| n29
  n565 -->|Depends on| n590
  n565 -->|Depends on| n580
  n565 -->|Depends on| n243
  n566 -->|Verifies| n165
  n566 -->|Verifies| n722
  n566 -->|In| n29
  n566 -->|Depends on| n167
  n566 -->|Depends on| n20
  n566 -->|Depends on| n165
  n566 -->|Depends on| n3
  n566 -->|Depends on| n567
  n566 -->|Depends on| n243
  n568 -->|Verifies| n167
  n568 -->|Verifies| n196
  n568 -->|Verifies| n165
  n568 -->|Verifies| n722
  n568 -->|In| n29
  n568 -->|Depends on| n167
  n568 -->|Depends on| n20
  n568 -->|Depends on| n165
  n568 -->|Depends on| n134
  n568 -->|Depends on| n569
  n568 -->|Depends on| n243
  n570 -->|Verifies| n34
  n570 -->|Verifies| n167
  n570 -->|Verifies| n191
  n570 -->|In| n29
  n570 -->|Depends on| n34
  n570 -->|Depends on| n571
  n570 -->|Depends on| n167
  n570 -->|Depends on| n20
  n570 -->|Depends on| n3
  n570 -->|Depends on| n243
  n572 -->|Verifies| n167
  n572 -->|Verifies| n186
  n572 -->|Verifies| n191
  n572 -->|Verifies| n196
  n572 -->|Verifies| n176
  n572 -->|Verifies| n315
  n572 -->|Verifies| n328
  n572 -->|Verifies| n326
  n572 -->|Verifies| n296
  n572 -->|Verifies| n302
  n572 -->|Verifies| n285
  n572 -->|Verifies| n316
  n572 -->|In| n29
  n572 -->|Depends on| n167
  n572 -->|Depends on| n20
  n572 -->|Depends on| n3
  n572 -->|Depends on| n577
  n572 -->|Depends on| n243
  n573 -->|Verifies| n332
  n573 -->|Verifies| n40
  n573 -->|In| n29
  n573 -->|Depends on| n4
  n573 -->|Depends on| n40
  n573 -->|Depends on| n42
  n573 -->|Depends on| n243
  n574 -->|Verifies| n164
  n574 -->|Verifies| n266
  n574 -->|In| n29
  n574 -->|Depends on| n164
  n574 -->|Depends on| n266
  n574 -->|Depends on| n575
  n574 -->|Depends on| n243
  n576 -->|Verifies| n168
  n576 -->|Verifies| n175
  n576 -->|Verifies| n173
  n576 -->|Verifies| n188
  n576 -->|Verifies| n185
  n576 -->|In| n29
  n576 -->|Depends on| n168
  n576 -->|Depends on| n175
  n576 -->|Depends on| n173
  n576 -->|Depends on| n188
  n576 -->|Depends on| n185
  n576 -->|Depends on| n589
  n576 -->|Depends on| n243
  n578 -->|Amends| n577
  n581 -->|Implements| n590
  n581 -->|Depends on| n580
  n582 -->|Verifies| n115
  n582 -->|Verifies| n166
  n582 -->|Verifies| n194
  n582 -->|Verifies| n182
  n582 -->|Verifies| n181
  n582 -->|Verifies| n322
  n582 -->|In| n29
  n582 -->|Depends on| n115
  n582 -->|Depends on| n579
  n582 -->|Depends on| n137
  n582 -->|Depends on| n6
  n582 -->|Depends on| n18
  n582 -->|Depends on| n20
  n582 -->|Depends on| n141
  n582 -->|Depends on| n243
  n584 -->|Amends| n583
  n585 -->|Verifies| n165
  n585 -->|Verifies| n722
  n585 -->|In| n29
  n585 -->|Depends on| n167
  n585 -->|Depends on| n20
  n585 -->|Depends on| n165
  n585 -->|Depends on| n3
  n585 -->|Depends on| n583
  n585 -->|Depends on| n134
  n585 -->|Depends on| n243
  n587 -->|Verifies| n177
  n587 -->|In| n29
  n587 -->|Depends on| n177
  n587 -->|Depends on| n586
  n587 -->|Depends on| n243
  n588 -->|Verifies| n179
  n588 -->|In| n29
  n588 -->|Depends on| n179
  n588 -->|Depends on| n167
  n588 -->|Depends on| n20
  n588 -->|Depends on| n3
  n588 -->|Depends on| n243
  n591 -->|Chooses| n592
  n591 -->|Chooses| n581
  n591 -->|In| n29
  n592 -->|Implements| n590
  n592 -->|Depends on| n580
  n594 -->|Verifies| n275
  n594 -->|Verifies| n274
  n594 -->|In| n29
  n594 -->|Depends on| n31
  n594 -->|Depends on| n275
  n594 -->|Depends on| n193
  n594 -->|Depends on| n593
  n594 -->|Depends on| n20
  n594 -->|Depends on| n18
  n594 -->|Depends on| n243
  n595 -->|Serves| n377
  n595 -->|Part of| n677
  n595 -->|Depends on| n20
  n595 -->|Depends on| n137
  n595 -->|Depends on| n141
  n595 -->|Depends on| n619
  n595 -->|Depends on| n610
  n595 -->|Depends on| n721
  n595 -->|Depends on| n662
  n596 -->|Verifies| n595
  n596 -->|In| n29
  n596 -->|Depends on| n595
  n596 -->|Depends on| n21
  n596 -->|Depends on| n141
  n596 -->|Depends on| n619
  n596 -->|Depends on| n597
  n596 -->|Depends on| n721
  n596 -->|Depends on| n243
  n598 -->|Serves| n377
  n598 -->|Part of| n677
  n598 -->|Depends on| n676
  n598 -->|Depends on| n624
  n598 -->|Depends on| n662
  n599 -->|Serves| n377
  n600 -->|Serves| n377
  n601 -->|In| n25
  n602 -->|In| n13
  n603 -->|Serves| n377
  n604 -->|Checks| n610
  n604 -->|Run by| n128
  n604 -->|Signed by| n628
  n605 -->|Checks| n610
  n605 -->|Run by| n105
  n605 -->|Signed by| n628
  n605 -->|Verifies| n277
  n605 -->|Verifies| n279
  n605 -->|Verifies| n278
  n605 -->|Verifies| n304
  n605 -->|Verifies| n305
  n605 -->|Verifies| n306
  n605 -->|Verifies| n323
  n605 -->|Verifies| n310
  n605 -->|Verifies| n309
  n605 -->|Verifies| n321
  n606 -->|Chooses| n644
  n606 -->|Chooses| n643
  n606 -->|In| n13
  n606 -->|In| n25
  n606 -->|Serves| n377
  n607 -->|In| n13
  n607 -->|Serves| n377
  n608 -->|Signed by| n628
  n609 -->|Serves| n377
  n610 -->|Produced by| n30
  n611 -->|Serves| n377
  n612 -->|Serves| n377
  n613 -->|Its obligations| n612
  n613 -->|Its obligations| n622
  n613 -->|Its obligations| n599
  n613 -->|Its obligations| n603
  n613 -->|Its obligations| n600
  n613 -->|Its obligations| n611
  n613 -->|Its obligations| n609
  n616 -->|Checks| n614
  n616 -->|Run by| n634
  n616 -->|Signed by| n628
  n618 -->|Serves| n377
  n620 -->|Ships| n675
  n620 -->|Requires| n623
  n620 -->|Requires| n648
  n620 -->|Requires| n621
  n620 -->|Programs assembled for| n13
  n620 -->|Follows the policy| n630
  n621 -->|Signed by| n628
  n622 -->|Serves| n377
  n623 -->|Signed by| n628
  n623 -->|Verifies| n639
  n625 -->|Amends (not in force)| n624
  n626 -->|Amends (not in force)| n624
  n627 -->|Amends (not in force)| n624
  n627 -->|Replaces (not in force)| n626
  n629 -->|Serves| n377
  n629 -->|Applied by| n647
  n630 -->|Its obligations| n612
  n630 -->|Its obligations| n600
  n630 -->|Its obligations| n674
  n631 -->|Ships| n610
  n631 -->|Ships| n614
  n631 -->|Requires| n608
  n631 -->|Deployed by| n97
  n631 -->|Programs assembled for| n13
  n631 -->|Follows the policy| n613
  n632 -->|Serves| n377
  n632 -->|Applied by| n646
  n632 -->|Applied by| n667
  n632 -->|Applied by| n671
  n632 -->|Applied by| n673
  n633 -->|Verifies| n634
  n633 -->|Verifies| n618
  n633 -->|In| n29
  n633 -->|Depends on| n634
  n633 -->|Depends on| n614
  n633 -->|Depends on| n618
  n633 -->|Depends on| n662
  n633 -->|Depends on| n617
  n633 -->|Depends on| n243
  n634 -->|Serves| n377
  n634 -->|Part of| n677
  n634 -->|Depends on| n614
  n634 -->|Depends on| n239
  n634 -->|Depends on| n618
  n634 -->|Depends on| n615
  n634 -->|Depends on| n662
  n635 -->|Verifies| n644
  n635 -->|Verifies| n643
  n635 -->|Verifies| n646
  n635 -->|In| n29
  n635 -->|Depends on| n665
  n635 -->|Depends on| n672
  n635 -->|Depends on| n676
  n635 -->|Depends on| n624
  n635 -->|Depends on| n652
  n635 -->|Depends on| n137
  n635 -->|Depends on| n141
  n635 -->|Depends on| n324
  n635 -->|Depends on| n243
  n636 -->|Verifies| n642
  n636 -->|In| n29
  n636 -->|Depends on| n676
  n636 -->|Depends on| n624
  n636 -->|Depends on| n137
  n636 -->|Depends on| n243
  n637 -->|In| n13
  n637 -->|In| n29
  n637 -->|Serves| n377
  n639 -->|Depends on| n638
  n640 -->|Serves| n377
  n640 -->|Applied by| n637
  n640 -->|Applied by| n641
  n641 -->|Chooses| n642
  n641 -->|In| n13
  n641 -->|Serves| n377
  n642 -->|Serves| n377
  n642 -->|Depends on| n676
  n642 -->|Depends on| n624
  n642 -->|Depends on| n137
  n643 -->|Serves| n377
  n643 -->|Depends on| n137
  n643 -->|Depends on| n139
  n643 -->|Depends on| n141
  n643 -->|Depends on| n142
  n643 -->|Depends on| n324
  n643 -->|Depends on| n652
  n644 -->|Serves| n377
  n644 -->|Depends on| n676
  n644 -->|Depends on| n624
  n644 -->|Depends on| n137
  n644 -->|Depends on| n652
  n645 -->|Chooses| n644
  n645 -->|Chooses| n643
  n645 -->|Chooses| n646
  n645 -->|Chooses| n642
  n645 -->|In| n29
  n646 -->|Serves| n377
  n646 -->|Depends on| n665
  n646 -->|Depends on| n672
  n646 -->|Depends on| n652
  n646 -->|Depends on| n137
  n646 -->|Depends on| n141
  n647 -->|In| n13
  n647 -->|In| n25
  n648 -->|Signed by| n628
  n650 -->|Runs elsewhere| n620
  n650 -->|Its writer's settings| n649
  n651 -->|Serves| n377
  n651 -->|Part of| n677
  n651 -->|Depends on| n676
  n651 -->|Depends on| n624
  n651 -->|Depends on| n662
  n653 -->|Amends (not in force)| n652
  n654 -->|Amends (not in force)| n652
  n654 -->|Replaces (not in force)| n653
  n655 -->|Run by| n651
  n655 -->|Signed by| n628
  n657 -->|Requires| n655
  n657 -->|Deployed by| n598
  n657 -->|Programs assembled for| n13
  n657 -->|Follows the policy| n663
  n658 -->|In| n13
  n658 -->|In| n25
  n659 -->|Ships| n650
  n659 -->|Ships| n673
  n660 -->|In| n29
  n661 -->|In| n13
  n661 -->|In| n25
  n662 -->|Written in| n239
  n663 -->|Its obligations| n612
  n663 -->|Its obligations| n600
  n663 -->|Its obligations| n609
  n664 -->|Verifies| n651
  n664 -->|Verifies| n598
  n664 -->|In| n29
  n664 -->|Depends on| n651
  n664 -->|Depends on| n598
  n664 -->|Depends on| n676
  n664 -->|Depends on| n624
  n664 -->|Depends on| n656
  n664 -->|Depends on| n662
  n664 -->|Depends on| n243
  n666 -->|Its obligations| n600
  n667 -->|Chooses| n646
  n667 -->|In| n13
  n667 -->|Serves| n377
  n669 -->|Amends (not in force)| n668
  n670 -->|Amends (not in force)| n668
  n670 -->|Replaces (not in force)| n669
  n671 -->|Ships| n665
  n671 -->|Programs assembled for| n13
  n671 -->|Follows the policy| n666
  n673 -->|Runs elsewhere| n671
  n673 -->|Its writer's settings| n668
  n673 -->|Makes available, once shipped| n665
  n674 -->|Serves| n384
  n677 -->|Deployed in| n13
  n678 -->|Chooses| n639
  n678 -->|In| n13
  n678 -->|In| n25
  n679 -->|In| n13
  n679 -->|In| n29
  n679 -->|Serves| n377
  n680 -->|In| n13
  n680 -->|Serves| n377
  n681 -->|Serves| n377
  n681 -->|Depends on| n137
  n681 -->|Depends on| n682
  n681 -->|Depends on| n6
  n681 -->|Depends on| n18
  n681 -->|Depends on| n233
  n683 -->|In| n29
  n683 -->|Serves| n377
  n684 -->|In| n13
  n684 -->|Serves| n377
  n685 -->|In| n13
  n685 -->|Serves| n377
  n687 -->|Serves| n377
  n687 -->|Depends on| n141
  n688 -->|Serves| n377
  n688 -->|Depends on| n137
  n688 -->|Depends on| n693
  n688 -->|Depends on| n6
  n688 -->|Depends on| n18
  n688 -->|Depends on| n9
  n688 -->|Depends on| n173
  n689 -->|In| n29
  n689 -->|Serves| n377
  n690 -->|Serves| n377
  n690 -->|Depends on| n141
  n690 -->|Depends on| n186
  n690 -->|Depends on| n137
  n690 -->|Depends on| n6
  n690 -->|Depends on| n18
  n691 -->|Refines| n377
  n692 -->|Accepts| n691
  n700 -->|Serves| n377
  n700 -->|Depends on| n138
  n700 -->|Depends on| n236
  n704 -->|Written in| n239
  n705 -->|Serves| n377
  n705 -->|Applied by| n708
  n705 -->|Applied by| n26
  n706 -->|Serves| n377
  n706 -->|Applied by| n708
  n706 -->|Applied by| n700
  n706 -->|Applied by| n26
  n707 -->|In| n13
  n707 -->|In| n29
  n707 -->|Serves| n377
  n708 -->|Serves| n377
  n708 -->|Serves| n384
  n708 -->|Depends on| n26
  n708 -->|Depends on| n701
  n708 -->|Depends on| n704
  n708 -->|Depends on| n702
  n708 -->|Depends on| n703
  n708 -->|Depends on| n696
  n708 -->|Depends on| n6
  n708 -->|Depends on| n10
  n708 -->|Depends on| n24
  n708 -->|Depends on| n137
  n708 -->|Depends on| n18
  n708 -->|Depends on| n9
  n709 -->|Defined by| n712
  n709 -->|Read in| n715
  n709 -->|Depends on| n712
  n710 -->|Defined by| n712
  n710 -->|Read in| n715
  n710 -->|Depends on| n712
  n711 -->|Defined by| n712
  n711 -->|Read in| n715
  n711 -->|Depends on| n712
  n711 -->|Depends on| n715
  n713 -->|Defined by| n712
  n713 -->|Read in| n715
  n713 -->|Depends on| n712
  n713 -->|Depends on| n711
  n714 -->|Defined by| n712
  n714 -->|Read in| n715
  n714 -->|Depends on| n712
  n714 -->|Depends on| n718
  n714 -->|Depends on| n711
  n715 -->|Defined by| n712
  n715 -->|Read by| n708
  n715 -->|Uses| n252
  n716 -->|Serves| n377
  n716 -->|Depends on| n719
  n716 -->|Depends on| n712
  n716 -->|Depends on| n717
  n716 -->|Depends on| n236
  n720 -->|Serves| n377
  n720 -->|Depends on| n712
  n720 -->|Depends on| n718
  n720 -->|Depends on| n137
  n720 -->|Depends on| n710
  n720 -->|Depends on| n711
  n720 -->|Depends on| n713
  n720 -->|Depends on| n709
  n720 -->|Depends on| n714
  n720 -->|Depends on| n18
  n720 -->|Depends on| n19
  n720 -->|Depends on| n236
  n722 -->|Serves| n377
  n722 -->|Depends on| n134
  n722 -->|Depends on| n721
  n722 -->|Depends on| n140
  n722 -->|Depends on| n142
  n722 -->|Depends on| n18
  n722 -->|Depends on| n19
  n722 -->|Depends on| n236
  n23 -.->|Depends on| n19
  n699 -.->|Depends on| n701
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n578,n584,n625,n626,n627,n653,n654,n669,n670 stroke-dasharray:4 3
  style n625 opacity:0.5
  style n626 opacity:0.5
  style n627 opacity:0.5
  style n653 opacity:0.5
  style n654 opacity:0.5
  style n669 opacity:0.5
  style n670 opacity:0.5
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
