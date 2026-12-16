# Layers

*The graph in force on 16 December 2026, ordered by distance to the goals.*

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
    n23["Where readings are kept<br/><small>Port</small>"]:::neutral
    n24["Rendering does not read the graph<br/><small>Architecture rule</small>"]:::held
    n25["Where runs are kept<br/><small>Port</small>"]:::neutral
    n26["A session of Claude Code<br/><small>Environment</small>"]:::neutral
    n27["Syntax trees<br/><small>Port</small>"]:::neutral
    n28["Terminal<br/><small>Port</small>"]:::neutral
    n29["Terminal log<br/><small>Port</small>"]:::neutral
    n30["Test<br/><small>Environment</small>"]:::neutral
    n31["Trame on the command line<br/><small>Component</small>"]:::neutral
    n32["Type checking<br/><small>Port</small>"]:::neutral
    n33["TypeScript compiler<br/><small>Port</small>"]:::neutral
    n34["Write log<br/><small>Port</small>"]:::neutral
  end
  subgraph branches["Trame · Branches"]
    n35["How a branch is classed<br/><small>Function</small>"]:::held
    n36["The branches of code<br/><small>Decision</small>"]:::neutral
    n37["Which branches are refused<br/><small>Decision</small>"]:::neutral
    n38["The scenarios run each branch both ways<br/><small>Architecture decision</small>"]:::held
    n39["Which branches the scenarios run both ways<br/><small>Decision</small>"]:::neutral
    n40["Every branch is classed by what decides it<br/><small>Architecture decision</small>"]:::held
    n41["A sample of two ways<br/><small>Function</small>"]:::held
    n42["The limit of the sample of two ways<br/><small>Decision</small>"]:::neutral
    n43["Where the sample's branch is<br/><small>Decision</small>"]:::neutral
    n44["What a dependency brings a branch<br/><small>Decision</small>"]:::neutral
  end
  subgraph browser["Trame · The page in a browser"]
    n45["Trame's page, assembled<br/><small>Architecture decision</small>"]:::held
    n46["The browser runs the page<br/><small>Technical choice</small>"]:::held
  end
  subgraph command-scenarios["Trame · Scenarios of the commands"]
    n47["An adoption recorded<br/><small>Scenario</small>"]:::held
    n48["What an adoption is checked with<br/><small>Decision</small>"]:::neutral
    n49["An advance, in memory<br/><small>Scenario</small>"]:::held
    n50["What the engines an advance starts answer in a scenario<br/><small>Decision</small>"]:::neutral
    n51["An advance that stops, or refuses its candidate<br/><small>Scenario</small>"]:::held
    n52["What an amendment is checked with<br/><small>Decision</small>"]:::neutral
    n53["What the example is assembled for<br/><small>Decision</small>"]:::neutral
    n54["A body is read and checked<br/><small>Scenario</small>"]:::held
    n55["Bodies the reader is given<br/><small>Decision</small>"]:::neutral
    n56["What a project publishes, in a scenario<br/><small>Decision</small>"]:::neutral
    n57["The command line<br/><small>Scenario</small>"]:::held
    n58["A component assembled<br/><small>Scenario</small>"]:::held
    n59["A component run<br/><small>Scenario</small>"]:::held
    n60["Declarations published<br/><small>Scenario</small>"]:::held
    n61["The doctor<br/><small>Scenario</small>"]:::held
    n62["The engine's API<br/><small>Scenario</small>"]:::held
    n63["Evidence brought back<br/><small>Scenario</small>"]:::held
    n64["Evidence given for someone<br/><small>Scenario</small>"]:::held
    n65["An example's output written again<br/><small>Scenario</small>"]:::held
    n66["The examples of a project, met<br/><small>Scenario</small>"]:::held
    n67["A library carries kinds<br/><small>Scenario</small>"]:::held
    n68["The laws, tested by their command<br/><small>Scenario</small>"]:::held
    n69["A command of a library the project chooses<br/><small>Scenario</small>"]:::held
    n70["A library released<br/><small>Scenario</small>"]:::held
    n71["The manifest written<br/><small>Scenario</small>"]:::held
    n72["Measured on demand<br/><small>Scenario</small>"]:::held
    n73["Who a measure is recorded for<br/><small>Decision</small>"]:::neutral
    n74["The packages audited<br/><small>Scenario</small>"]:::held
    n75["The packages upgraded<br/><small>Scenario</small>"]:::held
    n76["The example's page, as it assembles it<br/><small>Scenario</small>"]:::held
    n77["The page delivered<br/><small>Scenario</small>"]:::held
    n78["A part of a value removed<br/><small>Scenario</small>"]:::held
    n79["Only the parts a project chooses are published<br/><small>Scenario</small>"]:::held
    n80["Who a program is given, in the scenarios<br/><small>Decision</small>"]:::neutral
    n81["A program given the person who ships<br/><small>Scenario</small>"]:::held
    n82["A command of the project<br/><small>Scenario</small>"]:::held
    n83["A project repaired<br/><small>Scenario</small>"]:::held
    n84["What the scenarios ask of those projects<br/><small>Decision</small>"]:::neutral
    n85["A project started<br/><small>Scenario</small>"]:::held
    n86["A published value changed<br/><small>Scenario</small>"]:::held
    n87["The registry filled<br/><small>Scenario</small>"]:::held
    n88["Declarations rewritten<br/><small>Decision</small>"]:::neutral
    n89["What a program run in a scenario answers<br/><small>Decision</small>"]:::neutral
    n90["The projects of the repository the scenarios enter<br/><small>Decision</small>"]:::neutral
    n91["Shipments run, evidence given<br/><small>Scenario</small>"]:::held
    n92["Stages shipped in order<br/><small>Scenario</small>"]:::held
    n93["A Terraform module is checked<br/><small>Scenario</small>"]:::held
    n94["Terraform modules to check<br/><small>Decision</small>"]:::neutral
    n95["A value amended<br/><small>Scenario</small>"]:::held
    n96["Views asked of the example<br/><small>Decision</small>"]:::neutral
  end
  subgraph commands["Trame · Commands"]
    n97["The add-ons of a command the engine keeps<br/><small>Function</small>"]:::held
    n98["Advance<br/><small>Entry point</small>"]:::held
    n99["Amend<br/><small>Entry point</small>"]:::held
    n100["An amendment prepared<br/><small>Function</small>"]:::held
    n101["Assemble a component<br/><small>Entry point</small>"]:::held
    n102["Assembler<br/><small>Function</small>"]:::held
    n103["Audit the packages<br/><small>Entry point</small>"]:::held
    n104["A command of the project, or a view<br/><small>Entry point</small>"]:::held
    n105["Deliver<br/><small>Entry point</small>"]:::held
    n106["Ask the machine<br/><small>Entry point</small>"]:::held
    n107["Evidence brought back<br/><small>Function</small>"]:::held
    n108["Evidence given<br/><small>Function</small>"]:::held
    n109["How the evidence a command writes is sealed<br/><small>Function</small>"]:::held
    n110["Rewriting an example<br/><small>Function</small>"]:::held
    n111["Examples<br/><small>Entry point</small>"]:::held
    n112["Help<br/><small>Entry point</small>"]:::held
    n113["Start a project<br/><small>Entry point</small>"]:::held
    n114["Measure what the scenarios run<br/><small>Entry point</small>"]:::held
    n115["What the scenarios run is measured on demand, and kept as evidence<br/><small>Architecture decision</small>"]:::held
    n116["Preparation<br/><small>Function</small>"]:::held
    n117["What a person may do to a project, through the API<br/><small>Function</small>"]:::held
    n118["The project's commands<br/><small>Function</small>"]:::held
    n119["The project's page<br/><small>Function</small>"]:::held
    n120["Publish<br/><small>Entry point</small>"]:::held
    n121["Record evidence<br/><small>Entry point</small>"]:::held
    n122["A module of references<br/><small>Function</small>"]:::held
    n123["Fill the registry<br/><small>Entry point</small>"]:::held
    n124["Release a version<br/><small>Entry point</small>"]:::held
    n125["Render a view<br/><small>Function</small>"]:::held
    n126["Run a component<br/><small>Entry point</small>"]:::held
    n127["Ship<br/><small>Entry point</small>"]:::held
    n128["What a project takes, written<br/><small>Function</small>"]:::held
    n129["Test the laws<br/><small>Entry point</small>"]:::held
    n130["Upgrade<br/><small>Entry point</small>"]:::held
    n131["Write the manifest<br/><small>Entry point</small>"]:::held
  end
  subgraph conventions["Trame · Conventions"]
    n132["How an amendment is named<br/><small>Decision</small>"]:::neutral
    n133["Default rank<br/><small>Decision</small>"]:::neutral
    n134["Documentation comment<br/><small>Decision</small>"]:::neutral
    n135["The frozen API<br/><small>Standard</small>"]:::neutral
    n136["The commands the engine keeps<br/><small>Decision</small>"]:::neutral
    n137["The language's names<br/><small>Decision</small>"]:::neutral
    n138["Project layout<br/><small>Decision</small>"]:::neutral
    n139["The prelude's public API<br/><small>Decision</small>"]:::neutral
    n140["How a project starts<br/><small>Decision</small>"]:::neutral
    n141["Names of steps<br/><small>Decision</small>"]:::neutral
    n142["Trame's commands<br/><small>Standard</small>"]:::neutral
    n143["Trame's environment<br/><small>Standard</small>"]:::neutral
    n144["Order of the view groups<br/><small>Decision</small>"]:::neutral
    n145["What a project takes<br/><small>Decision</small>"]:::neutral
  end
  subgraph delivery["Trame · Delivery"]
    n146["How a bundle is led<br/><small>Decision</small>"]:::neutral
    n147["Style of a delivered page<br/><small>Syntax element</small>"]:::held
    n148["The names a bundle is led by<br/><small>Function</small>"]:::held
  end
  subgraph doctor["Trame · Doctor"]
    n149["Asking<br/><small>Function</small>"]:::held
    n150["The clock gives the day<br/><small>Implementation</small>"]:::held
    n151["What the doctor writes, runs and waits for<br/><small>Decision</small>"]:::neutral
    n152["What the engine needs of the machine<br/><small>Port</small>"]:::neutral
    n153["What the engine asks the machine<br/><small>Technical choice</small>"]:::held
    n154["A file written is read back<br/><small>Implementation</small>"]:::held
    n155["The installer installs what a manifest names and writes its lockfile<br/><small>Implementation</small>"]:::held
    n156["A program runs with the engine's loader, and prints what it says<br/><small>Implementation</small>"]:::held
    n157["The registry answers about the packages<br/><small>Implementation</small>"]:::held
    n158["A run is kept, and given back until a file it read changes<br/><small>Implementation</small>"]:::held
    n159["A server listens on a port the system gives<br/><small>Implementation</small>"]:::held
    n160["The time passes<br/><small>Implementation</small>"]:::held
    n161["A directory copied is the same as the original<br/><small>Implementation</small>"]:::held
  end
  subgraph documents["Trame · Documents"]
    n162["Documents written in the library's language<br/><small>Technical choice</small>"]:::held
    n163["Settings of the documents<br/><small>Decision</small>"]:::neutral
    n164["The punctuation is the language's<br/><small>Architecture decision</small>"]:::held
    n165["Visible text<br/><small>Function</small>"]:::held
  end
  subgraph engine["Trame · Engine"]
    n166["Assembly<br/><small>Function</small>"]:::held
    n167["Compilation API<br/><small>Function</small>"]:::held
    n168["Compiler<br/><small>Function</small>"]:::held
    n169["Cycles<br/><small>Function</small>"]:::held
    n170["Date bundle<br/><small>Function</small>"]:::held
    n171["Files an editor leaves<br/><small>Decision</small>"]:::neutral
    n172["The fingerprint of an engine<br/><small>Function</small>"]:::held
    n173["Length of a fingerprint<br/><small>Decision</small>"]:::neutral
    n174["Fingerprints<br/><small>Function</small>"]:::held
    n175["A measure in a fresh process<br/><small>Function</small>"]:::held
    n176["Pseudo-random generator<br/><small>Function</small>"]:::held
    n177["Graph<br/><small>Function</small>"]:::held
    n178["Judged harder<br/><small>Function</small>"]:::held
    n179["What tells a project's runs apart<br/><small>Decision</small>"]:::neutral
    n180["Laws<br/><small>Function</small>"]:::held
    n181["The laws are requirements<br/><small>Architecture decision</small>"]:::held
    n182["Lock<br/><small>Function</small>"]:::held
    n183["Machine outputs<br/><small>Function</small>"]:::held
    n184["The days of history a page offers<br/><small>Decision</small>"]:::neutral
    n185["Payload<br/><small>Function</small>"]:::held
    n186["Positions<br/><small>Function</small>"]:::held
    n187["Project<br/><small>Function</small>"]:::held
    n188["The runs of a project<br/><small>Function</small>"]:::held
    n189["References<br/><small>Function</small>"]:::held
    n190["The engine started again<br/><small>Function</small>"]:::held
    n191["A shipment's pipeline<br/><small>Function</small>"]:::held
    n192["Static reading<br/><small>Function</small>"]:::held
    n193["The language receives the graph's values<br/><small>Architecture decision</small>"]:::held
    n194["Options of the static reading<br/><small>Decision</small>"]:::neutral
    n195["Views<br/><small>Function</small>"]:::held
    n196["Watching a project<br/><small>Function</small>"]:::held
    n197["Wiring<br/><small>Function</small>"]:::held
  end
  subgraph generations["Trame · Generations"]
    n198["Accept a candidate<br/><small>Requirement</small>"]:::held
    n199["What a candidate needs to be accepted<br/><small>Acceptance criteria</small>"]:::held
    n200["What an advance assembles<br/><small>Decision</small>"]:::neutral
    n201["The engine a project runs<br/><small>Decision</small>"]:::neutral
    n202["Generations that share the language<br/><small>Decision</small>"]:::neutral
    n203["Records of the releases<br/><small>Function</small>"]:::held
    n204["Releases of the engine<br/><small>Decision</small>"]:::neutral
  end
  subgraph languages["Trame · Languages"]
    n205["Drivers<br/><small>Function</small>"]:::held
    n206["What a writer writes is read back before it is written<br/><small>Architecture decision</small>"]:::held
  end
  subgraph laws["Trame · Laws"]
    n207["Answers without crashing<br/><small>Requirement</small>"]:::held
    n208["Criteria of the answers without crashing<br/><small>Acceptance criteria</small>"]:::held
    n209["A blocking hole has an owner<br/><small>Requirement</small>"]:::held
    n210["Criteria of the owner of a blocking hole<br/><small>Acceptance criteria</small>"]:::held
    n211["The resolution returns only what it is given<br/><small>Requirement</small>"]:::held
    n212["Criteria of the closed resolution<br/><small>Acceptance criteria</small>"]:::held
    n213["Complete declaration<br/><small>Requirement</small>"]:::held
    n214["Criteria of the complete declaration<br/><small>Acceptance criteria</small>"]:::held
    n215["Complete declaration of a view<br/><small>Requirement</small>"]:::held
    n216["Criteria of the declaration of a view<br/><small>Acceptance criteria</small>"]:::held
    n217["A hole says what is wrong by its code<br/><small>Requirement</small>"]:::held
    n218["Criteria of the code of a hole<br/><small>Acceptance criteria</small>"]:::held
    n219["Produces only the intermediate format<br/><small>Requirement</small>"]:::held
    n220["Criteria of the intermediate format<br/><small>Acceptance criteria</small>"]:::held
    n221["The resolution does not depend on the order<br/><small>Requirement</small>"]:::held
    n222["Criteria of the resolution in any order<br/><small>Acceptance criteria</small>"]:::held
    n223["Same input, same answer<br/><small>Requirement</small>"]:::held
    n224["Criteria of the same answer<br/><small>Acceptance criteria</small>"]:::held
    n225["Kinds and views that can be trusted<br/><small>Goal</small>"]:::neutral
    n226["Without evidence, the status is unknown<br/><small>Requirement</small>"]:::held
    n227["Criteria of the status without evidence<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph libraries["Trame · Libraries"]
    n228["What belongs to a library<br/><small>Requirement</small>"]:::held
    n229["Criteria of what belongs to a library<br/><small>Acceptance criteria</small>"]:::held
    n230["Names of a library's releases<br/><small>Decision</small>"]:::neutral
    n231["A release is settled<br/><small>Requirement</small>"]:::held
    n232["Criteria of a settled release<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph messages["Trame · Messages"]
    n233["Messages of an advance<br/><small>Message catalog</small>"]:::neutral
    n234["Messages of the commands<br/><small>Message catalog</small>"]:::neutral
    n235["Messages of the compiler<br/><small>Message catalog</small>"]:::neutral
    n236["A catalog counts in its language<br/><small>Architecture decision</small>"]:::held
    n237["Messages of the drivers<br/><small>Message catalog</small>"]:::neutral
    n238["Words of Trame's views<br/><small>Message catalog</small>"]:::neutral
    n239["Words of the kinds<br/><small>Message catalog</small>"]:::neutral
    n240["Language<br/><small>Decision</small>"]:::neutral
    n241["Messages of the laws<br/><small>Message catalog</small>"]:::neutral
    n242["Messages of the outputs<br/><small>Message catalog</small>"]:::neutral
    n243["Messages of the platform<br/><small>Message catalog</small>"]:::neutral
    n244["Messages of the scenarios<br/><small>Message catalog</small>"]:::neutral
    n245["Messages of the views<br/><small>Message catalog</small>"]:::neutral
    n246["Words of the views<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Trame · Packages"]
    n247["Grammar of Bash<br/><small>Package</small>"]:::held
    n248["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n249["Grammar of CSS<br/><small>Package</small>"]:::held
    n250["The renderers of documents<br/><small>Package</small>"]:::neutral
    n251["esbuild<br/><small>Package</small>"]:::held
    n252["The commands every project runs<br/><small>Package</small>"]:::neutral
    n253["Grammar of HCL<br/><small>Package</small>"]:::held
    n254["Grammar of HTML<br/><small>Package</small>"]:::held
    n255["The judgment<br/><small>Package</small>"]:::neutral
    n256["The questions of the machine<br/><small>Package</small>"]:::neutral
    n257["Types of Node.js<br/><small>Package</small>"]:::held
    n258["npm's lockfile<br/><small>Standard</small>"]:::neutral
    n259["Audit of the packages<br/><small>Decision</small>"]:::neutral
    n260["The people of the repository<br/><small>Package</small>"]:::neutral
    n261["The signatures<br/><small>Package</small>"]:::neutral
    n262["The standard library<br/><small>Package</small>"]:::neutral
    n263["tsx<br/><small>Package</small>"]:::held
    n264["Grammar of TypeScript<br/><small>Package</small>"]:::held
    n265["TypeScript<br/><small>Package</small>"]:::held
    n266["TypeScript 7<br/><small>Package</small>"]:::held
    n267["Order of versions<br/><small>Function</small>"]:::held
    n268["web-tree-sitter<br/><small>Package</small>"]:::held
    n269["Grammar of YAML<br/><small>Package</small>"]:::held
  end
  subgraph page["Trame · The page"]
    n270["Bundle of the page<br/><small>Decision</small>"]:::neutral
    n271["How the engine makes a page<br/><small>Technical choice</small>"]:::held
    n272["The page's program<br/><small>Decision</small>"]:::neutral
    n273["The page is the library's<br/><small>Architecture decision</small>"]:::held
  end
  subgraph platform["Trame · Platform"]
    n274["One place for every engine<br/><small>Function</small>"]:::held
    n275["Amendments go in the sources<br/><small>Technical choice</small>"]:::held
    n276["Checked by TypeScript 7<br/><small>Implementation</small>"]:::held
    n277["Checked by TypeScript 6<br/><small>Implementation</small>"]:::neutral
    n278["The TypeScript compiler reads the declarations<br/><small>Technical choice</small>"]:::held
    n279["System files, for reading<br/><small>Implementation</small>"]:::unknown
    n280["Trees on disk<br/><small>Implementation</small>"]:::unknown
    n281["System files, for writing<br/><small>Implementation</small>"]:::unknown
    n282["Each origin its source<br/><small>Technical choice</small>"]:::held
    n283["Where the engine's own files are<br/><small>Decision</small>"]:::neutral
    n284["The engine's own files sit beside its code<br/><small>Technical choice</small>"]:::held
    n285["esbuild<br/><small>Implementation</small>"]:::unknown
    n286["esbuild bundles the page's program<br/><small>Technical choice</small>"]:::unknown
    n287["Example process<br/><small>Function</small>"]:::held
    n288["Example project<br/><small>Decision</small>"]:::neutral
    n289["Scenarios write in memory, over the disk<br/><small>Technical choice</small>"]:::held
    n290["Scenarios run in memory<br/><small>Technical choice</small>"]:::held
    n291["Amendments in place<br/><small>Implementation</small>"]:::held
    n292["Lines shown on an exit in test<br/><small>Decision</small>"]:::neutral
    n293["Packages by their local path<br/><small>Implementation</small>"]:::held
    n294["Packages from the local registry<br/><small>Implementation</small>"]:::held
    n295["Where the local registry is<br/><small>Decision</small>"]:::neutral
    n296["What the scenarios run is measured by V8<br/><small>Technical choice</small>"]:::held
    n297["What the scenarios run is measured by V8<br/><small>Architecture decision</small>"]:::held
    n298["Files in memory, over the disk<br/><small>Implementation</small>"]:::held
    n299["Temporary directories in memory<br/><small>Decision</small>"]:::neutral
    n300["Terminal in memory<br/><small>Function</small>"]:::held
    n301["Command line<br/><small>Implementation</small>"]:::held
    n302["SHA-256 hashes<br/><small>Implementation</small>"]:::held
    n303["On a machine, Node.js reads, writes and runs<br/><small>Technical choice</small>"]:::unknown
    n304["Node paths<br/><small>Implementation</small>"]:::held
    n305["NodePlatform<br/><small>Technical choice</small>"]:::held
    n306["Node process<br/><small>Implementation</small>"]:::unknown
    n307["Node programs<br/><small>Implementation</small>"]:::unknown
    n308["Node terminal<br/><small>Implementation</small>"]:::unknown
    n309["No installer in test<br/><small>Implementation</small>"]:::held
    n310["No registry in test<br/><small>Function</small>"]:::held
    n311["npm installs<br/><small>Implementation</small>"]:::unknown
    n312["npm's reports<br/><small>Implementation</small>"]:::unknown
    n313["The sources of the origins are chosen<br/><small>Architecture decision</small>"]:::held
    n314["Packages by their origin<br/><small>Implementation</small>"]:::held
    n315["Each package comes from where its reference says<br/><small>Technical choice</small>"]:::held
    n316["Readings are kept on disk, by the code that reads<br/><small>Technical choice</small>"]:::held
    n317["Readings kept on disk<br/><small>Implementation</small>"]:::held
    n318["TypeScript compiler<br/><small>Implementation</small>"]:::held
    n319["Results kept in the process<br/><small>Implementation</small>"]:::held
    n320["A run is kept while what it reads is as it was<br/><small>Technical choice</small>"]:::held
    n321["Runs kept in the process<br/><small>Implementation</small>"]:::held
    n322["In the scenarios, runs are kept in the process<br/><small>Technical choice</small>"]:::held
    n323["On a machine, runs are kept on disk<br/><small>Technical choice</small>"]:::unknown
    n324["Runs kept on disk<br/><small>Implementation</small>"]:::unknown
    n325["Stopped clock<br/><small>Function</small>"]:::held
    n326["System clock<br/><small>Implementation</small>"]:::unknown
    n327["Day of the scenarios<br/><small>Decision</small>"]:::neutral
    n328["Time of the scenarios<br/><small>Decision</small>"]:::neutral
    n329["Trame's prelude<br/><small>Implementation</small>"]:::held
    n330["tree-sitter reads the bodies<br/><small>Technical choice</small>"]:::held
    n331["tsx loader<br/><small>Implementation</small>"]:::held
    n332["tsx runs TypeScript<br/><small>Technical choice</small>"]:::held
    n333["Types checked by TypeScript 7<br/><small>Technical choice</small>"]:::held
    n334["Runner of TypeScript<br/><small>Decision</small>"]:::neutral
    n335["V8's coverage<br/><small>Implementation</small>"]:::held
    n336["tree-sitter in WebAssembly<br/><small>Implementation</small>"]:::held
  end
  subgraph principles["Trame · Principles"]
    n337["Who acts is declared<br/><small>Architecture decision</small>"]:::held
    n338["An amendment sits beside the value it changes<br/><small>Architecture decision</small>"]:::held
    n339["A change to a node is a claim<br/><small>Architecture decision</small>"]:::held
    n340["Trame runs the commands libraries offer<br/><small>Architecture decision</small>"]:::unknown
    n341["The data a product carries is a dataset<br/><small>Architecture decision</small>"]:::held
    n342["A product is delivered by a node of the graph<br/><small>Architecture decision</small>"]:::held
    n343["The engine: a graph like any product's<br/><small>Architecture decision</small>"]:::held
    n344["The engine is a provider, for Trame too<br/><small>Architecture decision</small>"]:::unknown
    n345["Every choice is a strategy of its domain<br/><small>Architecture decision</small>"]:::held
    n346["A literal in a body is an error<br/><small>Architecture decision</small>"]:::held
    n347["Evidence is sealed as its project chooses<br/><small>Architecture decision</small>"]:::unknown
    n348["Generations: frozen engines<br/><small>Architecture decision</small>"]:::held
    n349["The graph is written in TypeScript<br/><small>Architecture decision</small>"]:::held
    n350["The graph: the description of a product<br/><small>Architecture decision</small>"]:::held
    n351["The source carries the history<br/><small>Architecture decision</small>"]:::held
    n352["A key is made of its parts<br/><small>Architecture decision</small>"]:::held
    n353["A library is a Trame project, imported by path<br/><small>Architecture decision</small>"]:::held
    n354["A library is imported by its name<br/><small>Architecture decision</small>"]:::held
    n355["Every question of the machine is an add-on<br/><small>Architecture decision</small>"]:::unknown
    n356["Code holds no hidden decision<br/><small>Architecture decision</small>"]:::held
    n357["The prelude and the compiler know no kind of node<br/><small>Architecture decision</small>"]:::held
    n358["A literal in a kind or a view is an error<br/><small>Architecture decision</small>"]:::held
    n359["One output for each reader<br/><small>Architecture decision</small>"]:::held
    n360["The traversal API is the only way to read the graph<br/><small>Architecture decision</small>"]:::held
    n361["A package is used by its name<br/><small>Architecture decision</small>"]:::held
    n362["What a command does is played in memory first<br/><small>Architecture decision</small>"]:::held
    n363["The prelude: the runtime of the language<br/><small>Architecture decision</small>"]:::held
    n364["A project chooses the parts it publishes<br/><small>Architecture decision</small>"]:::held
    n365["A reading is kept by the code that reads<br/><small>Architecture decision</small>"]:::held
    n366["A part of a value is removed by a removal<br/><small>Architecture decision</small>"]:::held
    n367["A rule's cases are measured<br/><small>Architecture decision</small>"]:::held
    n368["A run is kept while what it reads is as it was<br/><small>Architecture decision</small>"]:::unknown
    n369["A scenario decides for itself<br/><small>Architecture decision</small>"]:::held
    n370["Trame's SDLC runs with std's tooling<br/><small>Architecture decision</small>"]:::unknown
    n371["A version ships through the graph<br/><small>Architecture decision</small>"]:::unknown
    n372["A technology is chosen in one node<br/><small>Architecture decision</small>"]:::unknown
    n373["Trame builds Trame<br/><small>Architecture decision</small>"]:::held
    n374["Types checked by TypeScript 7<br/><small>Architecture decision</small>"]:::held
    n375["An undecided value blocks; it does not crash<br/><small>Architecture decision</small>"]:::held
    n376["Without evidence, a status is unknown<br/><small>Architecture decision</small>"]:::held
    n377["Kinds and views: the vocabulary, as reviewed files<br/><small>Architecture decision</small>"]:::held
    n378["The words are in catalogs<br/><small>Architecture decision</small>"]:::held
  end
  subgraph product["Trame · Product"]
    n379["Candidate dates<br/><small>Decision</small>"]:::neutral
    n380["Claim sets<br/><small>Decision</small>"]:::neutral
    n381["A specification that runs<br/><small>Goal</small>"]:::neutral
    n382["A technology is changed in one node<br/><small>Goal</small>"]:::neutral
    n383["Nodes drawn per kind<br/><small>Decision</small>"]:::neutral
    n384["Owners drawn at random<br/><small>Decision</small>"]:::neutral
    n385["Values drawn by the laws<br/><small>Decision</small>"]:::neutral
    n386["Sort problems by severity<br/><small>Requirement</small>"]:::held
    n387["Criteria of the sort by severity<br/><small>Acceptance criteria</small>"]:::held
    n388["A single source of truth<br/><small>Goal</small>"]:::neutral
    n389["Every choice is a strategy of its domain<br/><small>Goal</small>"]:::neutral
    n390["Values drawn by the laws of a structure<br/><small>Decision</small>"]:::neutral
    n391["What is generic is written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Trame · Releases"]
    n392["Generation 1<br/><small>Release</small>"]:::neutral
    n393["Generation 10<br/><small>Release</small>"]:::neutral
    n394["Generation 100<br/><small>Release</small>"]:::neutral
    n395["Generation 101<br/><small>Release</small>"]:::neutral
    n396["Generation 102<br/><small>Release</small>"]:::neutral
    n397["Generation 103<br/><small>Release</small>"]:::neutral
    n398["Generation 104<br/><small>Release</small>"]:::neutral
    n399["Generation 105<br/><small>Release</small>"]:::neutral
    n400["Generation 106<br/><small>Release</small>"]:::neutral
    n401["Generation 107<br/><small>Release</small>"]:::neutral
    n402["Generation 108<br/><small>Release</small>"]:::neutral
    n403["Generation 109<br/><small>Release</small>"]:::neutral
    n404["Generation 11<br/><small>Release</small>"]:::neutral
    n405["Generation 110<br/><small>Release</small>"]:::neutral
    n406["Generation 111<br/><small>Release</small>"]:::neutral
    n407["Generation 112<br/><small>Release</small>"]:::neutral
    n408["Generation 113<br/><small>Release</small>"]:::neutral
    n409["Generation 114<br/><small>Release</small>"]:::neutral
    n410["Generation 115<br/><small>Release</small>"]:::neutral
    n411["Generation 116<br/><small>Release</small>"]:::neutral
    n412["Generation 117<br/><small>Release</small>"]:::neutral
    n413["Generation 118<br/><small>Release</small>"]:::neutral
    n414["Generation 119<br/><small>Release</small>"]:::neutral
    n415["Generation 12<br/><small>Release</small>"]:::neutral
    n416["Generation 120<br/><small>Release</small>"]:::neutral
    n417["Generation 121<br/><small>Release</small>"]:::neutral
    n418["Generation 122<br/><small>Release</small>"]:::neutral
    n419["Generation 123<br/><small>Release</small>"]:::neutral
    n420["Generation 124<br/><small>Release</small>"]:::neutral
    n421["Generation 125<br/><small>Release</small>"]:::neutral
    n422["Generation 126<br/><small>Release</small>"]:::neutral
    n423["Generation 127<br/><small>Release</small>"]:::neutral
    n424["Generation 128<br/><small>Release</small>"]:::neutral
    n425["Generation 129<br/><small>Release</small>"]:::neutral
    n426["Generation 13<br/><small>Release</small>"]:::neutral
    n427["Generation 130<br/><small>Release</small>"]:::neutral
    n428["Generation 131<br/><small>Release</small>"]:::neutral
    n429["Generation 132<br/><small>Release</small>"]:::neutral
    n430["Generation 133<br/><small>Release</small>"]:::neutral
    n431["Generation 134<br/><small>Release</small>"]:::neutral
    n432["Generation 135<br/><small>Release</small>"]:::neutral
    n433["Generation 136<br/><small>Release</small>"]:::neutral
    n434["Generation 137<br/><small>Release</small>"]:::neutral
    n435["Generation 138<br/><small>Release</small>"]:::neutral
    n436["Generation 139<br/><small>Release</small>"]:::neutral
    n437["Generation 14<br/><small>Release</small>"]:::neutral
    n438["Generation 140<br/><small>Release</small>"]:::neutral
    n439["Generation 141<br/><small>Release</small>"]:::neutral
    n440["Generation 142<br/><small>Release</small>"]:::neutral
    n441["Generation 143<br/><small>Release</small>"]:::neutral
    n442["Generation 144<br/><small>Release</small>"]:::neutral
    n443["Generation 145<br/><small>Release</small>"]:::neutral
    n444["Generation 146<br/><small>Release</small>"]:::neutral
    n445["Generation 147<br/><small>Release</small>"]:::neutral
    n446["Generation 148<br/><small>Release</small>"]:::neutral
    n447["Generation 149<br/><small>Release</small>"]:::neutral
    n448["Generation 15<br/><small>Release</small>"]:::neutral
    n449["Generation 150<br/><small>Release</small>"]:::neutral
    n450["Generation 151<br/><small>Release</small>"]:::neutral
    n451["Generation 152<br/><small>Release</small>"]:::neutral
    n452["Generation 153<br/><small>Release</small>"]:::neutral
    n453["Generation 154<br/><small>Release</small>"]:::neutral
    n454["Generation 155<br/><small>Release</small>"]:::neutral
    n455["Generation 156<br/><small>Release</small>"]:::neutral
    n456["Generation 157<br/><small>Release</small>"]:::neutral
    n457["Generation 158<br/><small>Release</small>"]:::neutral
    n458["Generation 159<br/><small>Release</small>"]:::neutral
    n459["Generation 16<br/><small>Release</small>"]:::neutral
    n460["Generation 160<br/><small>Release</small>"]:::neutral
    n461["Generation 161<br/><small>Release</small>"]:::neutral
    n462["Generation 162<br/><small>Release</small>"]:::neutral
    n463["Generation 163<br/><small>Release</small>"]:::neutral
    n464["Generation 164<br/><small>Release</small>"]:::neutral
    n465["Generation 165<br/><small>Release</small>"]:::neutral
    n466["Generation 166<br/><small>Release</small>"]:::neutral
    n467["Generation 167<br/><small>Release</small>"]:::neutral
    n468["Generation 168<br/><small>Release</small>"]:::neutral
    n469["Generation 169<br/><small>Release</small>"]:::neutral
    n470["Generation 17<br/><small>Release</small>"]:::neutral
    n471["Generation 170<br/><small>Release</small>"]:::neutral
    n472["Generation 171<br/><small>Release</small>"]:::neutral
    n473["Generation 18<br/><small>Release</small>"]:::neutral
    n474["Generation 19<br/><small>Release</small>"]:::neutral
    n475["Generation 2<br/><small>Release</small>"]:::neutral
    n476["Generation 20<br/><small>Release</small>"]:::neutral
    n477["Generation 21<br/><small>Release</small>"]:::neutral
    n478["Generation 22<br/><small>Release</small>"]:::neutral
    n479["Generation 23<br/><small>Release</small>"]:::neutral
    n480["Generation 24<br/><small>Release</small>"]:::neutral
    n481["Generation 25<br/><small>Release</small>"]:::neutral
    n482["Generation 26<br/><small>Release</small>"]:::neutral
    n483["Generation 27<br/><small>Release</small>"]:::neutral
    n484["Generation 28<br/><small>Release</small>"]:::neutral
    n485["Generation 29<br/><small>Release</small>"]:::neutral
    n486["Generation 3<br/><small>Release</small>"]:::neutral
    n487["Generation 30<br/><small>Release</small>"]:::neutral
    n488["Generation 31<br/><small>Release</small>"]:::neutral
    n489["Generation 32<br/><small>Release</small>"]:::neutral
    n490["Generation 33<br/><small>Release</small>"]:::neutral
    n491["Generation 34<br/><small>Release</small>"]:::neutral
    n492["Generation 35<br/><small>Release</small>"]:::neutral
    n493["Generation 36<br/><small>Release</small>"]:::neutral
    n494["Generation 37<br/><small>Release</small>"]:::neutral
    n495["Generation 38<br/><small>Release</small>"]:::neutral
    n496["Generation 39<br/><small>Release</small>"]:::neutral
    n497["Generation 4<br/><small>Release</small>"]:::neutral
    n498["Generation 40<br/><small>Release</small>"]:::neutral
    n499["Generation 41<br/><small>Release</small>"]:::neutral
    n500["Generation 42<br/><small>Release</small>"]:::neutral
    n501["Generation 43<br/><small>Release</small>"]:::neutral
    n502["Generation 44<br/><small>Release</small>"]:::neutral
    n503["Generation 45<br/><small>Release</small>"]:::neutral
    n504["Generation 46<br/><small>Release</small>"]:::neutral
    n505["Generation 47<br/><small>Release</small>"]:::neutral
    n506["Generation 48<br/><small>Release</small>"]:::neutral
    n507["Generation 49<br/><small>Release</small>"]:::neutral
    n508["Generation 5<br/><small>Release</small>"]:::neutral
    n509["Generation 50<br/><small>Release</small>"]:::neutral
    n510["Generation 51<br/><small>Release</small>"]:::neutral
    n511["Generation 52<br/><small>Release</small>"]:::neutral
    n512["Generation 53<br/><small>Release</small>"]:::neutral
    n513["Generation 54<br/><small>Release</small>"]:::neutral
    n514["Generation 55<br/><small>Release</small>"]:::neutral
    n515["Generation 56<br/><small>Release</small>"]:::neutral
    n516["Generation 57<br/><small>Release</small>"]:::neutral
    n517["Generation 58<br/><small>Release</small>"]:::neutral
    n518["Generation 59<br/><small>Release</small>"]:::neutral
    n519["Generation 6<br/><small>Release</small>"]:::neutral
    n520["Generation 60<br/><small>Release</small>"]:::neutral
    n521["Generation 61<br/><small>Release</small>"]:::neutral
    n522["Generation 62<br/><small>Release</small>"]:::neutral
    n523["Generation 63<br/><small>Release</small>"]:::neutral
    n524["Generation 64<br/><small>Release</small>"]:::neutral
    n525["Generation 65<br/><small>Release</small>"]:::neutral
    n526["Generation 66<br/><small>Release</small>"]:::neutral
    n527["Generation 67<br/><small>Release</small>"]:::neutral
    n528["Generation 68<br/><small>Release</small>"]:::neutral
    n529["Generation 69<br/><small>Release</small>"]:::neutral
    n530["Generation 7<br/><small>Release</small>"]:::neutral
    n531["Generation 70<br/><small>Release</small>"]:::neutral
    n532["Generation 71<br/><small>Release</small>"]:::neutral
    n533["Generation 72<br/><small>Release</small>"]:::neutral
    n534["Generation 73<br/><small>Release</small>"]:::neutral
    n535["Generation 74<br/><small>Release</small>"]:::neutral
    n536["Generation 75<br/><small>Release</small>"]:::neutral
    n537["Generation 76<br/><small>Release</small>"]:::neutral
    n538["Generation 77<br/><small>Release</small>"]:::neutral
    n539["Generation 78<br/><small>Release</small>"]:::neutral
    n540["Generation 79<br/><small>Release</small>"]:::neutral
    n541["Generation 8<br/><small>Release</small>"]:::neutral
    n542["Generation 80<br/><small>Release</small>"]:::neutral
    n543["Generation 81<br/><small>Release</small>"]:::neutral
    n544["Generation 82<br/><small>Release</small>"]:::neutral
    n545["Generation 83<br/><small>Release</small>"]:::neutral
    n546["Generation 84<br/><small>Release</small>"]:::neutral
    n547["Generation 85<br/><small>Release</small>"]:::neutral
    n548["Generation 86<br/><small>Release</small>"]:::neutral
    n549["Generation 87<br/><small>Release</small>"]:::neutral
    n550["Generation 88<br/><small>Release</small>"]:::neutral
    n551["Generation 89<br/><small>Release</small>"]:::neutral
    n552["Generation 9<br/><small>Release</small>"]:::neutral
    n553["Generation 90<br/><small>Release</small>"]:::neutral
    n554["Generation 91<br/><small>Release</small>"]:::neutral
    n555["Generation 92<br/><small>Release</small>"]:::neutral
    n556["Generation 93<br/><small>Release</small>"]:::neutral
    n557["Generation 94<br/><small>Release</small>"]:::neutral
    n558["Generation 95<br/><small>Release</small>"]:::neutral
    n559["Generation 96<br/><small>Release</small>"]:::neutral
    n560["Generation 97<br/><small>Release</small>"]:::neutral
    n561["Generation 98<br/><small>Release</small>"]:::neutral
    n562["Generation 99<br/><small>Release</small>"]:::neutral
  end
  subgraph rendering["Trame · Rendering"]
    n563["The formats of a command's documents<br/><small>Technical choice</small>"]:::held
    n564["Documents in Markdown<br/><small>Technical choice</small>"]:::held
    n565["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n566["Kinds and views say what; renderers say how<br/><small>Architecture decision</small>"]:::held
    n567["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n568["The page in HTML<br/><small>Technical choice</small>"]:::held
    n569["Trame's documents, rendered by the library of documents<br/><small>Architecture decision</small>"]:::held
    n570["Figures in the terminal, as text<br/><small>Technical choice</small>"]:::held
    n571["The terminal in plain text<br/><small>Technical choice</small>"]:::held
  end
  subgraph scenarios["Trame · Scenarios"]
    n572["Add-ons, in the order chosen<br/><small>Scenario</small>"]:::held
    n573["What an audience asks is written before the body<br/><small>Scenario</small>"]:::held
    n574["An entry point for callers to identify, in the example<br/><small>Decision</small>"]:::neutral
    n575["A body amended runs amended<br/><small>Scenario</small>"]:::held
    n576["A day an amendment of a body is in force<br/><small>Decision</small>"]:::neutral
    n577["Each branch classed by what decides it<br/><small>Scenario</small>"]:::held
    n578["Branches to class<br/><small>Decision</small>"]:::neutral
    n579["The described engine compiles the example<br/><small>Scenario</small>"]:::held
    n580["V8 counts each way<br/><small>Scenario</small>"]:::held
    n581["The documents write in the decided language<br/><small>Scenario</small>"]:::held
    n582["How the documents write what they show, checked<br/><small>Decision</small>"]:::neutral
    n583["EngineReckons<br/><small>Scenario</small>"]:::held
    n584["Shape of the example<br/><small>Decision</small>"]:::neutral
    n585["C7: the example plays signing in and being admitted (SignedInDrivers), the rules that guard a reservation<br/><small>Amendment</small>"]:::neutral
    n586["Expected differences on the example<br/><small>Decision</small>"]:::neutral
    n587["The names the sample add-ons give, and the order a choice gives them in: the second first.<br/><small>Decision</small>"]:::neutral
    n588["The first sample add-on<br/><small>Function</small>"]:::held
    n589["The graph as before<br/><small>Scenario</small>"]:::held
    n590["An entry point guarded by rules, in the example<br/><small>Decision</small>"]:::neutral
    n591["C7, the end: the example's support cancels only up to the agent's limit, a third rule that guards (AboveTheirLimit)<br/><small>Amendment</small>"]:::neutral
    n592["The rules that guard an entry point are built with it<br/><small>Scenario</small>"]:::held
    n593["What the scenario of the judgment answers<br/><small>Decision</small>"]:::neutral
    n594["A project judges harder, never softer<br/><small>Scenario</small>"]:::held
    n595["The laws of the kinds hold<br/><small>Scenario</small>"]:::held
    n596["What the engine's reckoning is checked with<br/><small>Decision</small>"]:::neutral
    n597["A sample extension point<br/><small>Port</small>"]:::neutral
    n598["The sample add-ons, second first<br/><small>Technical choice</small>"]:::held
    n599["The second sample add-on<br/><small>Function</small>"]:::held
    n600["A file with a type error<br/><small>Decision</small>"]:::neutral
    n601["TypeScript 7 checks as TypeScript 6 does<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["Trame · SDLC"]
    n602["Advance<br/><small>Entry point</small>"]:::held
    n603["A generation advanced in one command<br/><small>Scenario</small>"]:::held
    n604["Who advances, and what changes<br/><small>Decision</small>"]:::neutral
    n605["Set the repository's settings<br/><small>Entry point</small>"]:::held
    n606["The decisions of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n607["The rules of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n608["GitHub merges once it holds, asked in a session<br/><small>Technical choice</small>"]:::unknown
    n609["GitHub merges once it holds, asked by its command line<br/><small>Technical choice</small>"]:::unknown
    n610["The candidate is checked by programs<br/><small>Obligation</small>"]:::neutral
    n611["The candidate plays the laws<br/><small>Check</small>"]:::unknown
    n612["The candidate runs on the machine<br/><small>Check</small>"]:::unknown
    n613["The commands Trame takes from std<br/><small>Technical choice</small>"]:::held
    n614["The commands Trame takes from libs/commands<br/><small>Technical choice</small>"]:::unknown
    n615["What the scenarios run is measured<br/><small>Check</small>"]:::held
    n616["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n617["The candidate engine<br/><small>Artefact</small>"]:::unknown
    n618["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n619["The engine is verified<br/><small>Obligation</small>"]:::neutral
    n620["How a generation is made<br/><small>Policy</small>"]:::neutral
    n621["The graph page<br/><small>Artefact</small>"]:::held
    n622["How the graph page is opened<br/><small>Decision</small>"]:::neutral
    n623["The graph page opens<br/><small>Check</small>"]:::held
    n624["What the scenario of the graph page shows<br/><small>Decision</small>"]:::neutral
    n625["What the graph page is asked<br/><small>Function</small>"]:::held
    n626["How a generation advances<br/><small>Decision</small>"]:::neutral
    n627["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n628["The keys our people declare are those GitHub publishes<br/><small>Check</small>"]:::unknown
    n629["The language serves what it says<br/><small>Obligation</small>"]:::neutral
    n630["The machine has what Trame needs<br/><small>Check</small>"]:::unknown
    n631["How the repository merges into main<br/><small>Decision</small>"]:::neutral
    n632["D2, decided on 4 and 5 December: the repository's site is published on GitHub Pages by its workflow (SiteWorkflow)<br/><small>Amendment</small>"]:::neutral
    n633["C7: libs/access is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n634["C4: libs/signatures is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n635["Trame's maintainers<br/><small>Role</small>"]:::neutral
    n636["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n637["How a change merges<br/><small>Policy</small>"]:::neutral
    n638["The next generation<br/><small>Shipment</small>"]:::unknown
    n639["One site, made from the graphs<br/><small>Architecture decision</small>"]:::unknown
    n640["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
    n641["Open the graph page<br/><small>Entry point</small>"]:::held
    n642["Trame's settings, as std's commands read them<br/><small>Scenario</small>"]:::held
    n643["Trame's history is read on GitHub<br/><small>Scenario</small>"]:::held
    n644["Trame's history, on GitHub<br/><small>Technical choice</small>"]:::held
    n645["The machines Trame runs on<br/><small>Decision</small>"]:::neutral
    n646["What the machine runs, for Trame<br/><small>Function</small>"]:::unknown
    n647["Trame's page carries its day, and links to its history<br/><small>Architecture decision</small>"]:::held
    n648["Where Trame is, on the machine<br/><small>Technical choice</small>"]:::held
    n649["Where Trame is on GitHub<br/><small>Function</small>"]:::held
    n650["How a version is carried across Trame's repository<br/><small>Function</small>"]:::held
    n651["How Trame's pull requests are opened<br/><small>Function</small>"]:::held
    n652["Trame's settings in the scenarios<br/><small>Technical choice</small>"]:::held
    n653["How Trame's site is made<br/><small>Function</small>"]:::held
    n654["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n655["trame plan runs in the engine<br/><small>Check</small>"]:::unknown
    n656["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n657["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n658["Read the repository's settings<br/><small>Entry point</small>"]:::held
    n659["The repository's projects<br/><small>Decision</small>"]:::neutral
    n660["C7: libs/access is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n661["C4: libs/signatures is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n662["Trame in public: libs/npm is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n663["The repository is read from GitHub<br/><small>Check</small>"]:::unknown
    n664["The repository left by hand, in the scenario<br/><small>Decision</small>"]:::neutral
    n665["The repository as decided<br/><small>Shipment</small>"]:::unknown
    n666["The repository's work on a machine<br/><small>Technical choice</small>"]:::unknown
    n667["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n668["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n669["The SDLC on the machine<br/><small>Technical choice</small>"]:::unknown
    n670["What the programs of Trame's SDLC say<br/><small>Message catalog</small>"]:::neutral
    n671["How the repository is set<br/><small>Policy</small>"]:::neutral
    n672["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
    n673["The repository's site<br/><small>Artefact</small>"]:::unknown
    n674["The way of the site<br/><small>Policy</small>"]:::neutral
    n675["The site Trame takes from std<br/><small>Technical choice</small>"]:::held
    n676["When the site is made on GitHub<br/><small>Decision</small>"]:::neutral
    n677["C7: libs/access is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n678["C4: libs/signatures is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n679["The site on GitHub Pages<br/><small>Shipment</small>"]:::unknown
    n680["What the repository's site holds<br/><small>Decision</small>"]:::neutral
    n681["The site's workflow<br/><small>Artefact</small>"]:::unknown
    n682["What it states, published<br/><small>Obligation</small>"]:::neutral
    n683["The engine<br/><small>Artefact</small>"]:::unknown
    n684["Trame's repository<br/><small>Decision</small>"]:::neutral
    n685["Trame's SDLC<br/><small>Component</small>"]:::neutral
    n686["What the machine must also have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph shipping["Trame · Shipping"]
    n687["Every way, checked<br/><small>Technical choice</small>"]:::held
    n688["The key git signs with<br/><small>Technical choice</small>"]:::held
    n689["A measure recorded<br/><small>Function</small>"]:::held
    n690["Where measures are kept<br/><small>Decision</small>"]:::neutral
    n691["No key, in the scenarios<br/><small>Technical choice</small>"]:::held
    n692["Our keys, read on GitHub<br/><small>Technical choice</small>"]:::unknown
    n693["Trame's ways of sealing<br/><small>Technical choice</small>"]:::held
    n694["The fingerprint of a program<br/><small>Decision</small>"]:::neutral
    n695["Who a program is given<br/><small>Function</small>"]:::held
    n696["Evidence of the SDLC<br/><small>Function</small>"]:::held
    n697["The ways of sealing, in the scenarios<br/><small>Technical choice</small>"]:::held
    n698["The plan of a run elsewhere<br/><small>Function</small>"]:::held
    n699["Ship only what holds<br/><small>Requirement</small>"]:::held
    n700["Criteria of shipping only what holds<br/><small>Acceptance criteria</small>"]:::held
    n701["Where the SDLC's evidence is kept<br/><small>Decision</small>"]:::neutral
  end
  subgraph standards["Trame · Standards"]
    n702["The inspector protocol<br/><small>Standard</small>"]:::neutral
    n703["Source maps<br/><small>Standard</small>"]:::neutral
    n704["tree-sitter API<br/><small>Standard</small>"]:::neutral
    n705["TypeScript compiler API<br/><small>Standard</small>"]:::neutral
  end
  subgraph syntax["Trame · Syntax"]
    n706["What the engine's analyses answer<br/><small>Decision</small>"]:::neutral
    n707["What a check answered by a query reads<br/><small>Decision</small>"]:::neutral
    n708["Checks of a body<br/><small>Function</small>"]:::held
    n709["Captures<br/><small>Standard</small>"]:::neutral
    n710["Categories of literals<br/><small>Decision</small>"]:::neutral
    n711["How a literal is shown<br/><small>Decision</small>"]:::neutral
    n712["Roles of a literal<br/><small>Message catalog</small>"]:::neutral
    n713["tree-sitter says what it keeps aside<br/><small>Architecture decision</small>"]:::held
    n714["Every language is read alike, with tree-sitter<br/><small>Architecture decision</small>"]:::held
    n715["std's languages, read by the engine<br/><small>Technical choice</small>"]:::held
    n716["Syntax reader<br/><small>Function</small>"]:::held
  end
  subgraph terraform["Trame · Terraform"]
    n717["Attribute<br/><small>Syntax element</small>"]:::held
    n718["Comment<br/><small>Syntax element</small>"]:::held
    n719["Text<br/><small>Syntax element</small>"]:::held
    n720["HCL<br/><small>Standard</small>"]:::neutral
    n721["Value<br/><small>Syntax element</small>"]:::held
    n722["Module call<br/><small>Syntax element</small>"]:::held
    n723["Terraform<br/><small>Language</small>"]:::held
    n724["Checks of a Terraform module<br/><small>Function</small>"]:::held
    n725["What Terraform's resources may do<br/><small>Decision</small>"]:::neutral
    n726["Terraform modules<br/><small>Standard</small>"]:::neutral
    n727["Terraform's types<br/><small>Standard</small>"]:::neutral
    n728["Terraform writer<br/><small>Function</small>"]:::held
  end
  subgraph typescript["Trame · TypeScript"]
    n729["Names of a program<br/><small>Decision</small>"]:::neutral
    n730["TypeScript writer<br/><small>Function</small>"]:::held
  end
  n31 -->|Deployed in| n13
  n31 -->|Deployed in| n30
  n31 -->|Depends on| n5
  n35 -->|Serves| n389
  n35 -->|Depends on| n44
  n35 -->|Depends on| n37
  n35 -->|Depends on| n39
  n38 -->|Serves| n389
  n38 -->|Applied by| n39
  n38 -->|Applied by| n35
  n40 -->|Serves| n389
  n40 -->|Applied by| n36
  n40 -->|Applied by| n44
  n40 -->|Applied by| n37
  n40 -->|Applied by| n35
  n41 -->|Serves| n381
  n41 -->|Depends on| n42
  n45 -->|Serves| n381
  n45 -->|Applied by| n46
  n46 -->|In| n1
  n46 -->|Serves| n382
  n47 -->|Verifies| n121
  n47 -->|Verifies| n108
  n47 -->|In| n30
  n47 -->|Depends on| n121
  n47 -->|Depends on| n34
  n47 -->|Depends on| n20
  n47 -->|Depends on| n18
  n47 -->|Depends on| n138
  n47 -->|Depends on| n701
  n47 -->|Depends on| n48
  n47 -->|Depends on| n142
  n47 -->|Depends on| n244
  n49 -->|Verifies| n98
  n49 -->|Verifies| n172
  n49 -->|In| n30
  n49 -->|Depends on| n98
  n49 -->|Depends on| n21
  n49 -->|Depends on| n34
  n49 -->|Depends on| n29
  n49 -->|Depends on| n20
  n49 -->|Depends on| n18
  n49 -->|Depends on| n138
  n49 -->|Depends on| n6
  n49 -->|Depends on| n8
  n49 -->|Depends on| n142
  n49 -->|Depends on| n233
  n49 -->|Depends on| n50
  n49 -->|Depends on| n244
  n51 -->|Verifies| n98
  n51 -->|In| n30
  n51 -->|Depends on| n98
  n51 -->|Depends on| n21
  n51 -->|Depends on| n34
  n51 -->|Depends on| n29
  n51 -->|Depends on| n20
  n51 -->|Depends on| n18
  n51 -->|Depends on| n138
  n51 -->|Depends on| n6
  n51 -->|Depends on| n8
  n51 -->|Depends on| n142
  n51 -->|Depends on| n233
  n51 -->|Depends on| n50
  n51 -->|Depends on| n201
  n51 -->|Depends on| n234
  n51 -->|Depends on| n244
  n54 -->|Verifies| n716
  n54 -->|Verifies| n708
  n54 -->|Verifies| n336
  n54 -->|In| n30
  n54 -->|Depends on| n716
  n54 -->|Depends on| n708
  n54 -->|Depends on| n55
  n54 -->|Depends on| n237
  n54 -->|Depends on| n244
  n57 -->|Verifies| n301
  n57 -->|Verifies| n300
  n57 -->|In| n30
  n57 -->|Depends on| n5
  n57 -->|Depends on| n29
  n57 -->|Depends on| n142
  n57 -->|Depends on| n96
  n57 -->|Depends on| n243
  n57 -->|Depends on| n136
  n57 -->|Depends on| n244
  n58 -->|Verifies| n101
  n58 -->|Verifies| n102
  n58 -->|Verifies| n166
  n58 -->|Verifies| n730
  n58 -->|Verifies| n728
  n58 -->|Verifies| n205
  n58 -->|Verifies| n325
  n58 -->|In| n30
  n58 -->|Depends on| n101
  n58 -->|Depends on| n34
  n58 -->|Depends on| n29
  n58 -->|Depends on| n142
  n58 -->|Depends on| n138
  n58 -->|Depends on| n53
  n58 -->|Depends on| n135
  n58 -->|Depends on| n234
  n58 -->|Depends on| n244
  n59 -->|Verifies| n126
  n59 -->|In| n30
  n59 -->|Depends on| n126
  n59 -->|Depends on| n21
  n59 -->|Depends on| n34
  n59 -->|Depends on| n142
  n59 -->|Depends on| n53
  n59 -->|Depends on| n89
  n59 -->|Depends on| n244
  n60 -->|Verifies| n120
  n60 -->|In| n30
  n60 -->|Depends on| n120
  n60 -->|Depends on| n34
  n60 -->|Depends on| n29
  n60 -->|Depends on| n20
  n60 -->|Depends on| n18
  n60 -->|Depends on| n138
  n60 -->|Depends on| n142
  n60 -->|Depends on| n234
  n60 -->|Depends on| n244
  n61 -->|Verifies| n106
  n61 -->|Verifies| n188
  n61 -->|Verifies| n321
  n61 -->|Verifies| n149
  n61 -->|Verifies| n150
  n61 -->|Verifies| n154
  n61 -->|Verifies| n161
  n61 -->|Verifies| n156
  n61 -->|Verifies| n158
  n61 -->|Verifies| n159
  n61 -->|Verifies| n160
  n61 -->|Verifies| n157
  n61 -->|Verifies| n155
  n61 -->|In| n30
  n61 -->|Depends on| n106
  n61 -->|Depends on| n21
  n61 -->|Depends on| n29
  n61 -->|Depends on| n151
  n61 -->|Depends on| n142
  n61 -->|Depends on| n234
  n61 -->|Depends on| n244
  n62 -->|Verifies| n116
  n62 -->|Verifies| n185
  n62 -->|Verifies| n170
  n62 -->|Verifies| n196
  n62 -->|In| n30
  n62 -->|Depends on| n116
  n62 -->|Depends on| n142
  n62 -->|Depends on| n138
  n62 -->|Depends on| n244
  n63 -->|Verifies| n107
  n63 -->|Verifies| n696
  n63 -->|In| n30
  n63 -->|Depends on| n107
  n63 -->|Depends on| n696
  n63 -->|Depends on| n8
  n63 -->|Depends on| n20
  n63 -->|Depends on| n18
  n63 -->|Depends on| n138
  n63 -->|Depends on| n3
  n63 -->|Depends on| n48
  n63 -->|Depends on| n84
  n63 -->|Depends on| n244
  n64 -->|Verifies| n121
  n64 -->|Verifies| n108
  n64 -->|In| n30
  n64 -->|Depends on| n121
  n64 -->|Depends on| n34
  n64 -->|Depends on| n20
  n64 -->|Depends on| n18
  n64 -->|Depends on| n138
  n64 -->|Depends on| n701
  n64 -->|Depends on| n84
  n64 -->|Depends on| n142
  n64 -->|Depends on| n244
  n65 -->|Verifies| n110
  n65 -->|In| n30
  n65 -->|Depends on| n110
  n65 -->|Depends on| n88
  n65 -->|Depends on| n244
  n66 -->|Verifies| n111
  n66 -->|In| n30
  n66 -->|Depends on| n111
  n66 -->|Depends on| n34
  n66 -->|Depends on| n142
  n66 -->|Depends on| n244
  n67 -->|Verifies| n168
  n67 -->|Verifies| n187
  n67 -->|In| n30
  n67 -->|Depends on| n168
  n67 -->|Depends on| n21
  n67 -->|Depends on| n20
  n67 -->|Depends on| n3
  n67 -->|Depends on| n90
  n67 -->|Depends on| n84
  n67 -->|Depends on| n696
  n67 -->|Depends on| n8
  n67 -->|Depends on| n244
  n68 -->|Verifies| n129
  n68 -->|In| n30
  n68 -->|Depends on| n129
  n68 -->|Depends on| n168
  n68 -->|Depends on| n195
  n68 -->|Depends on| n20
  n68 -->|Depends on| n29
  n68 -->|Depends on| n142
  n68 -->|Depends on| n234
  n68 -->|Depends on| n244
  n69 -->|Verifies| n104
  n69 -->|Verifies| n118
  n69 -->|Verifies| n112
  n69 -->|In| n30
  n69 -->|Depends on| n104
  n69 -->|Depends on| n112
  n69 -->|Depends on| n21
  n69 -->|Depends on| n29
  n69 -->|Depends on| n142
  n69 -->|Depends on| n84
  n69 -->|Depends on| n244
  n70 -->|Verifies| n124
  n70 -->|Verifies| n203
  n70 -->|Verifies| n294
  n70 -->|In| n30
  n70 -->|Depends on| n124
  n70 -->|Depends on| n21
  n70 -->|Depends on| n34
  n70 -->|Depends on| n29
  n70 -->|Depends on| n20
  n70 -->|Depends on| n18
  n70 -->|Depends on| n138
  n70 -->|Depends on| n90
  n70 -->|Depends on| n84
  n70 -->|Depends on| n142
  n70 -->|Depends on| n244
  n70 -->|Depends on| n701
  n71 -->|Verifies| n131
  n71 -->|Verifies| n314
  n71 -->|Verifies| n293
  n71 -->|Verifies| n309
  n71 -->|In| n30
  n71 -->|Depends on| n131
  n71 -->|Depends on| n21
  n71 -->|Depends on| n34
  n71 -->|Depends on| n6
  n71 -->|Depends on| n20
  n71 -->|Depends on| n18
  n71 -->|Depends on| n138
  n71 -->|Depends on| n90
  n71 -->|Depends on| n84
  n71 -->|Depends on| n142
  n71 -->|Depends on| n244
  n71 -->|Depends on| n137
  n71 -->|Depends on| n8
  n72 -->|Verifies| n114
  n72 -->|Verifies| n116
  n72 -->|Verifies| n175
  n72 -->|Verifies| n190
  n72 -->|Verifies| n689
  n72 -->|Verifies| n117
  n72 -->|Verifies| n168
  n72 -->|In| n30
  n72 -->|Depends on| n114
  n72 -->|Depends on| n116
  n72 -->|Depends on| n117
  n72 -->|Depends on| n0
  n72 -->|Depends on| n29
  n72 -->|Depends on| n21
  n72 -->|Depends on| n8
  n72 -->|Depends on| n6
  n72 -->|Depends on| n18
  n72 -->|Depends on| n138
  n72 -->|Depends on| n690
  n72 -->|Depends on| n142
  n72 -->|Depends on| n73
  n72 -->|Depends on| n244
  n74 -->|Verifies| n103
  n74 -->|Verifies| n310
  n74 -->|In| n30
  n74 -->|Depends on| n103
  n74 -->|Depends on| n21
  n74 -->|Depends on| n34
  n74 -->|Depends on| n29
  n74 -->|Depends on| n90
  n74 -->|Depends on| n142
  n74 -->|Depends on| n244
  n74 -->|Depends on| n259
  n75 -->|Verifies| n130
  n75 -->|Verifies| n314
  n75 -->|Verifies| n293
  n75 -->|In| n30
  n75 -->|Depends on| n130
  n75 -->|Depends on| n21
  n75 -->|Depends on| n34
  n75 -->|Depends on| n20
  n75 -->|Depends on| n18
  n75 -->|Depends on| n138
  n75 -->|Depends on| n90
  n75 -->|Depends on| n142
  n75 -->|Depends on| n244
  n76 -->|Verifies| n119
  n76 -->|In| n30
  n76 -->|Depends on| n119
  n76 -->|Depends on| n116
  n76 -->|Depends on| n142
  n76 -->|Depends on| n244
  n77 -->|Verifies| n105
  n77 -->|Verifies| n148
  n77 -->|In| n30
  n77 -->|Depends on| n105
  n77 -->|Depends on| n21
  n77 -->|Depends on| n34
  n77 -->|Depends on| n90
  n77 -->|Depends on| n84
  n77 -->|Depends on| n142
  n77 -->|Depends on| n244
  n78 -->|Verifies| n168
  n78 -->|In| n30
  n78 -->|Depends on| n168
  n78 -->|Depends on| n21
  n78 -->|Depends on| n20
  n78 -->|Depends on| n3
  n78 -->|Depends on| n90
  n78 -->|Depends on| n56
  n78 -->|Depends on| n244
  n79 -->|Verifies| n120
  n79 -->|Verifies| n182
  n79 -->|Verifies| n168
  n79 -->|In| n30
  n79 -->|Depends on| n120
  n79 -->|Depends on| n21
  n79 -->|Depends on| n34
  n79 -->|Depends on| n20
  n79 -->|Depends on| n18
  n79 -->|Depends on| n138
  n79 -->|Depends on| n142
  n79 -->|Depends on| n90
  n79 -->|Depends on| n56
  n79 -->|Depends on| n244
  n81 -->|Verifies| n695
  n81 -->|In| n30
  n81 -->|Depends on| n695
  n81 -->|Depends on| n80
  n81 -->|Depends on| n142
  n81 -->|Depends on| n244
  n82 -->|Verifies| n104
  n82 -->|Verifies| n118
  n82 -->|Verifies| n112
  n82 -->|Verifies| n125
  n82 -->|In| n30
  n82 -->|Depends on| n104
  n82 -->|Depends on| n112
  n82 -->|Depends on| n118
  n82 -->|Depends on| n116
  n82 -->|Depends on| n21
  n82 -->|Depends on| n29
  n82 -->|Depends on| n142
  n82 -->|Depends on| n84
  n82 -->|Depends on| n234
  n82 -->|Depends on| n244
  n83 -->|Verifies| n113
  n83 -->|Verifies| n97
  n83 -->|Verifies| n128
  n83 -->|In| n30
  n83 -->|Depends on| n113
  n83 -->|Depends on| n21
  n83 -->|Depends on| n34
  n83 -->|Depends on| n20
  n83 -->|Depends on| n18
  n83 -->|Depends on| n140
  n83 -->|Depends on| n84
  n83 -->|Depends on| n142
  n83 -->|Depends on| n244
  n83 -->|Depends on| n145
  n83 -->|Depends on| n138
  n85 -->|Verifies| n113
  n85 -->|Verifies| n122
  n85 -->|Verifies| n128
  n85 -->|In| n30
  n85 -->|Depends on| n113
  n85 -->|Depends on| n21
  n85 -->|Depends on| n34
  n85 -->|Depends on| n20
  n85 -->|Depends on| n18
  n85 -->|Depends on| n138
  n85 -->|Depends on| n90
  n85 -->|Depends on| n84
  n85 -->|Depends on| n140
  n85 -->|Depends on| n201
  n85 -->|Depends on| n142
  n85 -->|Depends on| n244
  n85 -->|Depends on| n137
  n85 -->|Depends on| n145
  n86 -->|Verifies| n120
  n86 -->|Verifies| n182
  n86 -->|In| n30
  n86 -->|Depends on| n120
  n86 -->|Depends on| n8
  n86 -->|Depends on| n6
  n86 -->|Depends on| n29
  n86 -->|Depends on| n20
  n86 -->|Depends on| n18
  n86 -->|Depends on| n138
  n86 -->|Depends on| n142
  n86 -->|Depends on| n189
  n86 -->|Depends on| n52
  n86 -->|Depends on| n242
  n86 -->|Depends on| n244
  n87 -->|Verifies| n123
  n87 -->|Verifies| n294
  n87 -->|In| n30
  n87 -->|Depends on| n123
  n87 -->|Depends on| n21
  n87 -->|Depends on| n34
  n87 -->|Depends on| n142
  n87 -->|Depends on| n244
  n87 -->|Depends on| n137
  n87 -->|Depends on| n84
  n91 -->|Verifies| n127
  n91 -->|Verifies| n121
  n91 -->|Verifies| n108
  n91 -->|Verifies| n696
  n91 -->|Verifies| n109
  n91 -->|Verifies| n191
  n91 -->|Verifies| n698
  n91 -->|Verifies| n302
  n91 -->|Verifies| n172
  n91 -->|In| n30
  n91 -->|Depends on| n127
  n91 -->|Depends on| n121
  n91 -->|Depends on| n21
  n91 -->|Depends on| n34
  n91 -->|Depends on| n29
  n91 -->|Depends on| n20
  n91 -->|Depends on| n18
  n91 -->|Depends on| n7
  n91 -->|Depends on| n8
  n91 -->|Depends on| n168
  n91 -->|Depends on| n3
  n91 -->|Depends on| n235
  n91 -->|Depends on| n138
  n91 -->|Depends on| n701
  n91 -->|Depends on| n90
  n91 -->|Depends on| n84
  n91 -->|Depends on| n142
  n91 -->|Depends on| n244
  n92 -->|Verifies| n127
  n92 -->|Verifies| n191
  n92 -->|In| n30
  n92 -->|Depends on| n127
  n92 -->|Depends on| n21
  n92 -->|Depends on| n29
  n92 -->|Depends on| n20
  n92 -->|Depends on| n18
  n92 -->|Depends on| n7
  n92 -->|Depends on| n8
  n92 -->|Depends on| n168
  n92 -->|Depends on| n3
  n92 -->|Depends on| n191
  n92 -->|Depends on| n234
  n92 -->|Depends on| n138
  n92 -->|Depends on| n701
  n92 -->|Depends on| n90
  n92 -->|Depends on| n84
  n92 -->|Depends on| n142
  n92 -->|Depends on| n244
  n93 -->|Verifies| n724
  n93 -->|In| n30
  n93 -->|Depends on| n716
  n93 -->|Depends on| n723
  n93 -->|Depends on| n724
  n93 -->|Depends on| n94
  n93 -->|Depends on| n244
  n95 -->|Verifies| n99
  n95 -->|Verifies| n100
  n95 -->|Verifies| n291
  n95 -->|In| n30
  n95 -->|Depends on| n99
  n95 -->|Depends on| n34
  n95 -->|Depends on| n20
  n95 -->|Depends on| n18
  n95 -->|Depends on| n142
  n95 -->|Depends on| n52
  n95 -->|Depends on| n244
  n97 -->|Serves| n381
  n97 -->|Depends on| n197
  n97 -->|Depends on| n234
  n98 -->|Serves| n381
  n98 -->|Part of| n31
  n98 -->|Depends on| n116
  n98 -->|Depends on| n172
  n98 -->|Depends on| n142
  n98 -->|Depends on| n138
  n98 -->|Depends on| n200
  n98 -->|Depends on| n198
  n98 -->|Depends on| n288
  n98 -->|Depends on| n327
  n98 -->|Depends on| n143
  n98 -->|Depends on| n22
  n98 -->|Depends on| n7
  n98 -->|Depends on| n6
  n98 -->|Depends on| n8
  n98 -->|Depends on| n18
  n98 -->|Depends on| n9
  n98 -->|Depends on| n173
  n98 -->|Depends on| n28
  n98 -->|Depends on| n234
  n98 -->|Depends on| n233
  n98 -->|Depends on| n201
  n98 -->|Depends on| n202
  n98 -->|Depends on| n204
  n98 -->|Depends on| n203
  n98 -->|Depends on| n3
  n98 -->|Depends on| n187
  n98 -->|Depends on| n137
  n99 -->|Serves| n388
  n99 -->|Part of| n31
  n99 -->|Depends on| n116
  n99 -->|Depends on| n100
  n99 -->|Depends on| n0
  n99 -->|Depends on| n28
  n99 -->|Depends on| n234
  n100 -->|Serves| n388
  n100 -->|Depends on| n116
  n100 -->|Depends on| n183
  n100 -->|Depends on| n19
  n100 -->|Depends on| n189
  n100 -->|Depends on| n187
  n100 -->|Depends on| n138
  n100 -->|Depends on| n18
  n100 -->|Depends on| n234
  n100 -->|Depends on| n132
  n101 -->|Serves| n381
  n101 -->|Part of| n31
  n101 -->|Depends on| n116
  n101 -->|Depends on| n102
  n101 -->|Depends on| n8
  n101 -->|Depends on| n18
  n101 -->|Depends on| n28
  n101 -->|Depends on| n234
  n102 -->|Serves| n381
  n102 -->|Depends on| n116
  n102 -->|Depends on| n166
  n102 -->|Depends on| n234
  n103 -->|Serves| n388
  n103 -->|Part of| n31
  n103 -->|Depends on| n116
  n103 -->|Depends on| n17
  n103 -->|Depends on| n259
  n103 -->|Depends on| n138
  n103 -->|Depends on| n6
  n103 -->|Depends on| n8
  n103 -->|Depends on| n18
  n103 -->|Depends on| n267
  n103 -->|Depends on| n28
  n103 -->|Depends on| n234
  n104 -->|Serves| n381
  n104 -->|Part of| n31
  n104 -->|Depends on| n142
  n104 -->|Depends on| n116
  n104 -->|Depends on| n125
  n104 -->|Depends on| n168
  n104 -->|Depends on| n195
  n104 -->|Depends on| n102
  n104 -->|Depends on| n118
  n104 -->|Depends on| n8
  n104 -->|Depends on| n18
  n104 -->|Depends on| n20
  n104 -->|Depends on| n28
  n104 -->|Depends on| n234
  n104 -->|Depends on| n0
  n104 -->|Depends on| n119
  n104 -->|Depends on| n117
  n105 -->|Serves| n381
  n105 -->|Part of| n31
  n105 -->|Depends on| n116
  n105 -->|Depends on| n166
  n105 -->|Depends on| n102
  n105 -->|Depends on| n2
  n105 -->|Depends on| n148
  n105 -->|Depends on| n270
  n105 -->|Depends on| n147
  n105 -->|Depends on| n6
  n105 -->|Depends on| n8
  n105 -->|Depends on| n18
  n105 -->|Depends on| n28
  n105 -->|Depends on| n234
  n106 -->|Serves| n381
  n106 -->|Part of| n31
  n106 -->|Depends on| n116
  n106 -->|Depends on| n152
  n106 -->|Depends on| n28
  n106 -->|Depends on| n234
  n106 -->|Depends on| n97
  n107 -->|Serves| n699
  n107 -->|Depends on| n696
  n107 -->|Depends on| n6
  n107 -->|Depends on| n18
  n107 -->|Depends on| n234
  n108 -->|Serves| n699
  n108 -->|Depends on| n142
  n108 -->|Depends on| n696
  n108 -->|Depends on| n234
  n109 -->|Serves| n381
  n109 -->|Depends on| n97
  n109 -->|Depends on| n234
  n110 -->|Serves| n381
  n110 -->|Depends on| n33
  n111 -->|Serves| n381
  n111 -->|Part of| n31
  n111 -->|Depends on| n116
  n111 -->|Depends on| n110
  n111 -->|Depends on| n6
  n111 -->|Depends on| n8
  n111 -->|Depends on| n18
  n111 -->|Depends on| n28
  n111 -->|Depends on| n142
  n111 -->|Depends on| n234
  n112 -->|Serves| n381
  n112 -->|Part of| n31
  n112 -->|Depends on| n116
  n112 -->|Depends on| n118
  n112 -->|Depends on| n195
  n112 -->|Depends on| n28
  n112 -->|Depends on| n234
  n113 -->|Serves| n388
  n113 -->|Part of| n31
  n113 -->|Depends on| n116
  n113 -->|Depends on| n138
  n113 -->|Depends on| n187
  n113 -->|Depends on| n19
  n113 -->|Depends on| n140
  n113 -->|Depends on| n201
  n113 -->|Depends on| n6
  n113 -->|Depends on| n8
  n113 -->|Depends on| n18
  n113 -->|Depends on| n28
  n113 -->|Depends on| n234
  n113 -->|Depends on| n20
  n113 -->|Depends on| n142
  n113 -->|Depends on| n122
  n113 -->|Depends on| n137
  n113 -->|Depends on| n97
  n113 -->|Depends on| n118
  n113 -->|Depends on| n128
  n113 -->|Depends on| n172
  n114 -->|Serves| n381
  n114 -->|Part of| n31
  n114 -->|Depends on| n116
  n114 -->|Depends on| n4
  n114 -->|Depends on| n28
  n115 -->|Serves| n389
  n115 -->|Applied by| n114
  n115 -->|Applied by| n175
  n115 -->|Applied by| n689
  n115 -->|Applied by| n690
  n116 -->|Serves| n381
  n116 -->|Depends on| n142
  n116 -->|Depends on| n168
  n116 -->|Depends on| n167
  n116 -->|Depends on| n180
  n116 -->|Depends on| n195
  n116 -->|Depends on| n182
  n116 -->|Depends on| n28
  n116 -->|Depends on| n20
  n116 -->|Depends on| n3
  n116 -->|Depends on| n386
  n116 -->|Depends on| n234
  n116 -->|Depends on| n138
  n116 -->|Depends on| n189
  n116 -->|Depends on| n118
  n116 -->|Depends on| n136
  n116 -->|Depends on| n183
  n116 -->|Depends on| n18
  n116 -->|Depends on| n6
  n116 -->|Depends on| n716
  n116 -->|Depends on| n185
  n116 -->|Depends on| n170
  n116 -->|Depends on| n175
  n116 -->|Depends on| n196
  n116 -->|Depends on| n187
  n117 -->|Serves| n381
  n117 -->|Depends on| n100
  n117 -->|Depends on| n108
  n117 -->|Depends on| n107
  n117 -->|Depends on| n696
  n117 -->|Depends on| n689
  n117 -->|Depends on| n109
  n117 -->|Depends on| n18
  n118 -->|Serves| n381
  n118 -->|Depends on| n197
  n118 -->|Depends on| n234
  n119 -->|Serves| n381
  n119 -->|Depends on| n272
  n119 -->|Depends on| n102
  n119 -->|Depends on| n166
  n119 -->|Depends on| n2
  n119 -->|Depends on| n148
  n119 -->|Depends on| n270
  n119 -->|Depends on| n18
  n119 -->|Depends on| n234
  n120 -->|Serves| n388
  n120 -->|Part of| n31
  n120 -->|Depends on| n116
  n120 -->|Depends on| n182
  n120 -->|Depends on| n8
  n120 -->|Depends on| n28
  n120 -->|Depends on| n234
  n121 -->|Serves| n699
  n121 -->|Part of| n31
  n121 -->|Depends on| n142
  n121 -->|Depends on| n116
  n121 -->|Depends on| n108
  n121 -->|Depends on| n696
  n121 -->|Depends on| n109
  n121 -->|Depends on| n8
  n121 -->|Depends on| n18
  n121 -->|Depends on| n28
  n121 -->|Depends on| n234
  n122 -->|Serves| n388
  n123 -->|Serves| n388
  n123 -->|Part of| n31
  n123 -->|Depends on| n116
  n123 -->|Depends on| n138
  n123 -->|Depends on| n187
  n123 -->|Depends on| n137
  n123 -->|Depends on| n6
  n123 -->|Depends on| n7
  n123 -->|Depends on| n18
  n123 -->|Depends on| n28
  n123 -->|Depends on| n234
  n124 -->|Serves| n388
  n124 -->|Part of| n31
  n124 -->|Depends on| n116
  n124 -->|Depends on| n138
  n124 -->|Depends on| n187
  n124 -->|Depends on| n183
  n124 -->|Depends on| n231
  n124 -->|Depends on| n230
  n124 -->|Depends on| n204
  n124 -->|Depends on| n203
  n124 -->|Depends on| n6
  n124 -->|Depends on| n8
  n124 -->|Depends on| n7
  n124 -->|Depends on| n18
  n124 -->|Depends on| n9
  n124 -->|Depends on| n173
  n124 -->|Depends on| n3
  n124 -->|Depends on| n28
  n124 -->|Depends on| n234
  n124 -->|Depends on| n233
  n124 -->|Depends on| n205
  n124 -->|Depends on| n127
  n124 -->|Depends on| n142
  n125 -->|Serves| n381
  n125 -->|Depends on| n116
  n125 -->|Depends on| n195
  n125 -->|Depends on| n28
  n126 -->|Serves| n381
  n126 -->|Part of| n31
  n126 -->|Depends on| n101
  n126 -->|Depends on| n20
  n127 -->|Serves| n699
  n127 -->|Part of| n31
  n127 -->|Depends on| n142
  n127 -->|Depends on| n116
  n127 -->|Depends on| n105
  n127 -->|Depends on| n166
  n127 -->|Depends on| n102
  n127 -->|Depends on| n696
  n127 -->|Depends on| n109
  n127 -->|Depends on| n698
  n127 -->|Depends on| n699
  n127 -->|Depends on| n2
  n127 -->|Depends on| n148
  n127 -->|Depends on| n694
  n127 -->|Depends on| n20
  n127 -->|Depends on| n118
  n127 -->|Depends on| n6
  n127 -->|Depends on| n8
  n127 -->|Depends on| n18
  n127 -->|Depends on| n28
  n127 -->|Depends on| n172
  n127 -->|Depends on| n234
  n127 -->|Depends on| n119
  n127 -->|Depends on| n716
  n127 -->|Depends on| n695
  n127 -->|Depends on| n117
  n127 -->|Depends on| n0
  n128 -->|Serves| n388
  n128 -->|Depends on| n145
  n128 -->|Depends on| n140
  n128 -->|Depends on| n138
  n128 -->|Depends on| n187
  n128 -->|Depends on| n122
  n128 -->|Depends on| n6
  n128 -->|Depends on| n18
  n128 -->|Depends on| n234
  n129 -->|Serves| n381
  n129 -->|Part of| n31
  n129 -->|Depends on| n116
  n129 -->|Depends on| n168
  n129 -->|Depends on| n195
  n129 -->|Depends on| n180
  n129 -->|Depends on| n28
  n129 -->|Depends on| n234
  n130 -->|Serves| n388
  n130 -->|Part of| n31
  n130 -->|Depends on| n116
  n130 -->|Depends on| n6
  n130 -->|Depends on| n8
  n130 -->|Depends on| n18
  n130 -->|Depends on| n267
  n130 -->|Depends on| n20
  n130 -->|Depends on| n142
  n130 -->|Depends on| n28
  n130 -->|Depends on| n234
  n131 -->|Serves| n388
  n131 -->|Part of| n31
  n131 -->|Depends on| n116
  n131 -->|Depends on| n138
  n131 -->|Depends on| n187
  n131 -->|Depends on| n6
  n131 -->|Depends on| n8
  n131 -->|Depends on| n137
  n131 -->|Depends on| n19
  n131 -->|Depends on| n201
  n131 -->|Depends on| n18
  n131 -->|Depends on| n16
  n131 -->|Depends on| n258
  n131 -->|Depends on| n28
  n131 -->|Depends on| n234
  n131 -->|Depends on| n20
  n131 -->|Depends on| n142
  n131 -->|Depends on| n194
  n148 -->|Serves| n381
  n148 -->|Depends on| n14
  n148 -->|Depends on| n146
  n149 -->|Serves| n381
  n149 -->|Depends on| n234
  n150 -->|Implements| n152
  n150 -->|Depends on| n3
  n150 -->|Depends on| n149
  n150 -->|Depends on| n234
  n153 -->|Chooses| n150
  n153 -->|Chooses| n154
  n153 -->|Chooses| n161
  n153 -->|Chooses| n156
  n153 -->|Chooses| n158
  n153 -->|Chooses| n159
  n153 -->|Chooses| n160
  n153 -->|Chooses| n157
  n153 -->|Chooses| n155
  n153 -->|In| n13
  n153 -->|In| n30
  n154 -->|Implements| n152
  n154 -->|Depends on| n7
  n154 -->|Depends on| n6
  n154 -->|Depends on| n8
  n154 -->|Depends on| n18
  n154 -->|Depends on| n151
  n154 -->|Depends on| n149
  n154 -->|Depends on| n234
  n155 -->|Implements| n152
  n155 -->|Depends on| n7
  n155 -->|Depends on| n6
  n155 -->|Depends on| n8
  n155 -->|Depends on| n16
  n155 -->|Depends on| n138
  n155 -->|Depends on| n18
  n155 -->|Depends on| n149
  n155 -->|Depends on| n234
  n156 -->|Implements| n152
  n156 -->|Depends on| n7
  n156 -->|Depends on| n8
  n156 -->|Depends on| n22
  n156 -->|Depends on| n18
  n156 -->|Depends on| n151
  n156 -->|Depends on| n149
  n156 -->|Depends on| n234
  n157 -->|Implements| n152
  n157 -->|Depends on| n17
  n157 -->|Depends on| n20
  n157 -->|Depends on| n149
  n157 -->|Depends on| n234
  n158 -->|Implements| n152
  n158 -->|Depends on| n7
  n158 -->|Depends on| n8
  n158 -->|Depends on| n11
  n158 -->|Depends on| n18
  n158 -->|Depends on| n151
  n158 -->|Depends on| n149
  n158 -->|Depends on| n234
  n159 -->|Implements| n152
  n159 -->|Depends on| n149
  n159 -->|Depends on| n234
  n160 -->|Implements| n152
  n160 -->|Depends on| n3
  n160 -->|Depends on| n151
  n160 -->|Depends on| n149
  n160 -->|Depends on| n234
  n161 -->|Implements| n152
  n161 -->|Depends on| n7
  n161 -->|Depends on| n8
  n161 -->|Depends on| n20
  n161 -->|Depends on| n18
  n161 -->|Depends on| n151
  n161 -->|Depends on| n149
  n161 -->|Depends on| n234
  n162 -->|In| n13
  n162 -->|In| n26
  n162 -->|In| n30
  n162 -->|In| n1
  n162 -->|Serves| n388
  n164 -->|Serves| n388
  n164 -->|Applied by| n162
  n164 -->|Applied by| n240
  n165 -->|Serves| n388
  n166 -->|Serves| n381
  n166 -->|Depends on| n142
  n166 -->|Depends on| n138
  n166 -->|Depends on| n18
  n166 -->|Depends on| n197
  n166 -->|Depends on| n19
  n166 -->|Depends on| n205
  n166 -->|Depends on| n235
  n166 -->|Depends on| n137
  n167 -->|Serves| n381
  n167 -->|Depends on| n133
  n167 -->|Depends on| n186
  n167 -->|Depends on| n189
  n167 -->|Depends on| n19
  n167 -->|Depends on| n138
  n167 -->|Depends on| n245
  n167 -->|Depends on| n191
  n167 -->|Depends on| n142
  n168 -->|Serves| n381
  n168 -->|Depends on| n138
  n168 -->|Depends on| n386
  n168 -->|Depends on| n169
  n168 -->|Depends on| n189
  n168 -->|Depends on| n186
  n168 -->|Depends on| n14
  n168 -->|Depends on| n6
  n168 -->|Depends on| n18
  n168 -->|Depends on| n192
  n168 -->|Depends on| n187
  n168 -->|Depends on| n177
  n168 -->|Depends on| n197
  n168 -->|Depends on| n205
  n168 -->|Depends on| n19
  n168 -->|Depends on| n235
  n168 -->|Depends on| n174
  n168 -->|Depends on| n172
  n168 -->|Depends on| n11
  n168 -->|Depends on| n178
  n168 -->|Depends on| n707
  n168 -->|Depends on| n706
  n168 -->|Depends on| n709
  n168 -->|Depends on| n35
  n168 -->|Depends on| n36
  n168 -->|Depends on| n4
  n169 -->|Serves| n381
  n170 -->|Serves| n381
  n170 -->|Depends on| n142
  n170 -->|Depends on| n190
  n170 -->|Depends on| n3
  n170 -->|Depends on| n242
  n172 -->|Serves| n381
  n172 -->|Depends on| n138
  n172 -->|Depends on| n200
  n172 -->|Depends on| n187
  n172 -->|Depends on| n6
  n172 -->|Depends on| n18
  n172 -->|Depends on| n9
  n172 -->|Depends on| n173
  n174 -->|Serves| n381
  n175 -->|Serves| n381
  n175 -->|Depends on| n142
  n175 -->|Depends on| n190
  n175 -->|Depends on| n242
  n176 -->|Serves| n381
  n177 -->|Serves| n381
  n177 -->|Depends on| n19
  n177 -->|Depends on| n235
  n177 -->|Depends on| n186
  n177 -->|Depends on| n189
  n177 -->|Depends on| n163
  n177 -->|Depends on| n176
  n177 -->|Depends on| n390
  n177 -->|Depends on| n138
  n177 -->|Depends on| n267
  n177 -->|Depends on| n165
  n177 -->|Depends on| n174
  n178 -->|Serves| n381
  n178 -->|Depends on| n386
  n178 -->|Depends on| n235
  n180 -->|Serves| n381
  n180 -->|Depends on| n10
  n180 -->|Depends on| n205
  n180 -->|Depends on| n139
  n180 -->|Depends on| n138
  n180 -->|Depends on| n383
  n180 -->|Depends on| n380
  n180 -->|Depends on| n176
  n180 -->|Depends on| n384
  n180 -->|Depends on| n385
  n180 -->|Depends on| n189
  n180 -->|Depends on| n6
  n180 -->|Depends on| n18
  n180 -->|Depends on| n187
  n180 -->|Depends on| n177
  n180 -->|Depends on| n19
  n180 -->|Depends on| n137
  n180 -->|Depends on| n241
  n180 -->|Depends on| n213
  n180 -->|Depends on| n207
  n180 -->|Depends on| n209
  n180 -->|Depends on| n217
  n180 -->|Depends on| n226
  n180 -->|Depends on| n223
  n180 -->|Depends on| n221
  n180 -->|Depends on| n211
  n181 -->|Serves| n225
  n181 -->|Applied by| n180
  n181 -->|Applied by| n195
  n182 -->|Serves| n388
  n182 -->|Depends on| n138
  n182 -->|Depends on| n189
  n182 -->|Depends on| n6
  n182 -->|Depends on| n18
  n182 -->|Depends on| n19
  n182 -->|Depends on| n242
  n183 -->|Serves| n388
  n183 -->|Depends on| n186
  n183 -->|Depends on| n19
  n183 -->|Depends on| n242
  n185 -->|Serves| n381
  n185 -->|Depends on| n138
  n185 -->|Depends on| n379
  n185 -->|Depends on| n184
  n185 -->|Depends on| n3
  n185 -->|Depends on| n183
  n185 -->|Depends on| n195
  n185 -->|Depends on| n240
  n186 -->|Serves| n381
  n186 -->|Depends on| n705
  n187 -->|Serves| n381
  n187 -->|Depends on| n138
  n187 -->|Depends on| n6
  n187 -->|Depends on| n18
  n187 -->|Depends on| n201
  n187 -->|Depends on| n19
  n187 -->|Depends on| n137
  n188 -->|Serves| n381
  n188 -->|Implements| n11
  n188 -->|Depends on| n6
  n188 -->|Depends on| n18
  n188 -->|Depends on| n9
  n188 -->|Depends on| n179
  n188 -->|Depends on| n25
  n189 -->|Serves| n381
  n189 -->|Depends on| n228
  n190 -->|Serves| n381
  n190 -->|Depends on| n20
  n191 -->|Serves| n381
  n191 -->|Depends on| n234
  n192 -->|Serves| n381
  n192 -->|Depends on| n189
  n192 -->|Depends on| n194
  n192 -->|Depends on| n33
  n192 -->|Depends on| n32
  n192 -->|Depends on| n10
  n192 -->|Depends on| n23
  n192 -->|Depends on| n9
  n192 -->|Depends on| n18
  n192 -->|Depends on| n186
  n192 -->|Depends on| n134
  n192 -->|Depends on| n235
  n192 -->|Depends on| n139
  n192 -->|Depends on| n19
  n193 -->|Serves| n388
  n193 -->|Applied by| n177
  n193 -->|Applied by| n195
  n195 -->|Serves| n381
  n195 -->|Depends on| n205
  n195 -->|Depends on| n133
  n195 -->|Depends on| n144
  n195 -->|Depends on| n138
  n195 -->|Depends on| n14
  n195 -->|Depends on| n6
  n195 -->|Depends on| n18
  n195 -->|Depends on| n19
  n195 -->|Depends on| n187
  n195 -->|Depends on| n242
  n195 -->|Depends on| n245
  n195 -->|Depends on| n215
  n195 -->|Depends on| n207
  n195 -->|Depends on| n223
  n195 -->|Depends on| n219
  n196 -->|Serves| n381
  n196 -->|Depends on| n6
  n196 -->|Depends on| n18
  n196 -->|Depends on| n138
  n196 -->|Depends on| n187
  n196 -->|Depends on| n171
  n197 -->|Serves| n381
  n197 -->|Depends on| n141
  n197 -->|Depends on| n138
  n197 -->|Depends on| n18
  n197 -->|Depends on| n19
  n197 -->|Depends on| n205
  n197 -->|Depends on| n235
  n197 -->|Depends on| n174
  n198 -->|Refines| n381
  n199 -->|Accepts| n198
  n203 -->|Serves| n381
  n203 -->|Depends on| n204
  n205 -->|Serves| n381
  n205 -->|Depends on| n716
  n205 -->|Depends on| n708
  n205 -->|Depends on| n730
  n205 -->|Depends on| n723
  n205 -->|Depends on| n726
  n205 -->|Depends on| n728
  n205 -->|Depends on| n724
  n205 -->|Depends on| n14
  n205 -->|Depends on| n6
  n205 -->|Depends on| n18
  n205 -->|Depends on| n237
  n206 -->|Serves| n381
  n206 -->|Applied by| n205
  n207 -->|Refines| n225
  n208 -->|Accepts| n207
  n209 -->|Refines| n225
  n210 -->|Accepts| n209
  n211 -->|Refines| n225
  n212 -->|Accepts| n211
  n213 -->|Refines| n225
  n214 -->|Accepts| n213
  n215 -->|Refines| n225
  n216 -->|Accepts| n215
  n217 -->|Refines| n225
  n218 -->|Accepts| n217
  n219 -->|Refines| n225
  n220 -->|Accepts| n219
  n221 -->|Refines| n223
  n221 -->|Depends on| n223
  n222 -->|Accepts| n221
  n223 -->|Refines| n225
  n224 -->|Accepts| n223
  n226 -->|Refines| n225
  n227 -->|Accepts| n226
  n228 -->|Refines| n391
  n229 -->|Accepts| n228
  n231 -->|Refines| n391
  n232 -->|Accepts| n231
  n233 -->|Written in| n240
  n233 -->|Depends on| n240
  n234 -->|Written in| n240
  n234 -->|Depends on| n240
  n235 -->|Written in| n240
  n235 -->|Depends on| n240
  n236 -->|Serves| n388
  n236 -->|Applied by| n235
  n236 -->|Applied by| n245
  n236 -->|Applied by| n234
  n236 -->|Applied by| n244
  n236 -->|Applied by| n233
  n237 -->|Written in| n240
  n238 -->|Written in| n240
  n239 -->|Written in| n240
  n241 -->|Written in| n240
  n242 -->|Written in| n240
  n243 -->|Written in| n240
  n244 -->|Written in| n240
  n244 -->|Depends on| n240
  n245 -->|Written in| n240
  n245 -->|Depends on| n240
  n246 -->|Written in| n240
  n248 -->|Serves| n388
  n250 -->|Serves| n388
  n252 -->|Serves| n388
  n255 -->|Serves| n388
  n256 -->|Serves| n388
  n258 -->|Serves| n388
  n260 -->|Serves| n388
  n261 -->|Serves| n388
  n262 -->|Serves| n388
  n267 -->|Serves| n388
  n271 -->|In| n13
  n271 -->|In| n30
  n271 -->|Serves| n382
  n273 -->|Serves| n381
  n273 -->|Applied by| n271
  n274 -->|Depends on| n138
  n275 -->|Chooses| n291
  n275 -->|In| n13
  n275 -->|In| n30
  n275 -->|Serves| n382
  n276 -->|Implements| n32
  n276 -->|Uses| n266
  n276 -->|Uses| n257
  n276 -->|Depends on| n186
  n276 -->|Depends on| n18
  n277 -->|Implements| n32
  n277 -->|Depends on| n33
  n277 -->|Depends on| n186
  n278 -->|Chooses| n318
  n278 -->|In| n13
  n278 -->|In| n30
  n278 -->|Serves| n382
  n279 -->|Implements| n6
  n280 -->|Implements| n7
  n281 -->|Implements| n8
  n282 -->|Chooses| n293
  n282 -->|Chooses| n294
  n282 -->|In| n13
  n282 -->|In| n30
  n284 -->|Chooses| n329
  n284 -->|In| n13
  n284 -->|In| n30
  n284 -->|Serves| n382
  n285 -->|Implements| n2
  n285 -->|Uses| n251
  n286 -->|Chooses| n285
  n286 -->|In| n13
  n286 -->|In| n30
  n286 -->|Serves| n382
  n287 -->|Implements| n20
  n287 -->|Implements| n22
  n287 -->|Implements| n21
  n287 -->|Depends on| n288
  n287 -->|Depends on| n18
  n287 -->|Depends on| n142
  n287 -->|Depends on| n243
  n289 -->|Chooses| n298
  n289 -->|Chooses| n309
  n289 -->|In| n30
  n289 -->|Serves| n382
  n290 -->|Chooses| n300
  n290 -->|Chooses| n325
  n290 -->|Chooses| n310
  n290 -->|Chooses| n287
  n290 -->|In| n30
  n290 -->|Serves| n382
  n291 -->|Implements| n0
  n291 -->|Depends on| n6
  n291 -->|Depends on| n8
  n293 -->|Depends on| n7
  n293 -->|Depends on| n8
  n293 -->|Depends on| n6
  n293 -->|Depends on| n18
  n294 -->|Depends on| n7
  n294 -->|Depends on| n8
  n294 -->|Depends on| n6
  n294 -->|Depends on| n18
  n294 -->|Depends on| n295
  n294 -->|Depends on| n138
  n296 -->|Chooses| n335
  n296 -->|In| n13
  n296 -->|In| n30
  n297 -->|Serves| n382
  n297 -->|Applied by| n335
  n297 -->|Applied by| n296
  n298 -->|Implements| n6
  n298 -->|Implements| n8
  n298 -->|Implements| n7
  n298 -->|Implements| n34
  n298 -->|Depends on| n18
  n298 -->|Depends on| n299
  n298 -->|Depends on| n243
  n300 -->|Implements| n28
  n300 -->|Implements| n29
  n300 -->|Depends on| n292
  n300 -->|Depends on| n243
  n301 -->|Implements| n5
  n301 -->|Depends on| n28
  n301 -->|Depends on| n142
  n301 -->|Depends on| n136
  n301 -->|Depends on| n243
  n302 -->|Implements| n9
  n303 -->|Chooses| n279
  n303 -->|Chooses| n281
  n303 -->|Chooses| n280
  n303 -->|Chooses| n306
  n303 -->|Chooses| n307
  n303 -->|Chooses| n308
  n303 -->|Chooses| n326
  n303 -->|Chooses| n312
  n303 -->|Chooses| n311
  n303 -->|In| n13
  n303 -->|Serves| n382
  n304 -->|Implements| n18
  n305 -->|Chooses| n304
  n305 -->|Chooses| n302
  n305 -->|Chooses| n301
  n305 -->|Chooses| n319
  n305 -->|In| n13
  n305 -->|In| n30
  n305 -->|Serves| n382
  n306 -->|Implements| n20
  n306 -->|Depends on| n334
  n306 -->|Depends on| n143
  n307 -->|Implements| n22
  n307 -->|Depends on| n334
  n308 -->|Implements| n28
  n308 -->|Depends on| n243
  n309 -->|Implements| n16
  n309 -->|Depends on| n8
  n309 -->|Depends on| n18
  n309 -->|Depends on| n138
  n309 -->|Depends on| n258
  n310 -->|Implements| n17
  n311 -->|Implements| n16
  n312 -->|Implements| n17
  n313 -->|Serves| n382
  n313 -->|Applied by| n282
  n313 -->|Applied by| n314
  n315 -->|Chooses| n314
  n315 -->|In| n13
  n315 -->|In| n30
  n315 -->|Serves| n382
  n316 -->|Chooses| n317
  n316 -->|In| n13
  n316 -->|In| n30
  n316 -->|Serves| n382
  n317 -->|Implements| n23
  n317 -->|Depends on| n138
  n317 -->|Depends on| n283
  n317 -->|Depends on| n274
  n317 -->|Depends on| n179
  n318 -->|Implements| n33
  n318 -->|Uses| n265
  n318 -->|Uses| n257
  n319 -->|Implements| n10
  n320 -->|Chooses| n188
  n320 -->|In| n13
  n320 -->|In| n30
  n320 -->|Serves| n382
  n321 -->|Implements| n25
  n322 -->|Chooses| n321
  n322 -->|In| n30
  n322 -->|Serves| n382
  n323 -->|Chooses| n324
  n323 -->|In| n13
  n323 -->|Serves| n382
  n324 -->|Implements| n25
  n324 -->|Depends on| n138
  n324 -->|Depends on| n283
  n324 -->|Depends on| n172
  n324 -->|Depends on| n179
  n325 -->|Implements| n3
  n325 -->|Depends on| n327
  n325 -->|Depends on| n328
  n326 -->|Implements| n3
  n326 -->|Depends on| n143
  n329 -->|Implements| n19
  n329 -->|Depends on| n283
  n330 -->|Chooses| n336
  n330 -->|In| n13
  n330 -->|In| n30
  n330 -->|Serves| n382
  n331 -->|Implements| n14
  n331 -->|Uses| n263
  n331 -->|Depends on| n19
  n331 -->|Depends on| n137
  n332 -->|Chooses| n331
  n332 -->|In| n13
  n332 -->|In| n30
  n332 -->|Serves| n382
  n333 -->|Chooses| n276
  n333 -->|In| n13
  n333 -->|In| n30
  n333 -->|Serves| n382
  n335 -->|Implements| n4
  n335 -->|Depends on| n702
  n335 -->|Depends on| n703
  n336 -->|Implements| n27
  n336 -->|Uses| n268
  n336 -->|Uses| n264
  n336 -->|Uses| n254
  n336 -->|Uses| n249
  n336 -->|Uses| n247
  n336 -->|Uses| n269
  n336 -->|Depends on| n243
  n337 -->|Serves| n381
  n337 -->|Applied by| n168
  n337 -->|Applied by| n113
  n338 -->|Serves| n388
  n338 -->|Applied by| n275
  n339 -->|Serves| n388
  n339 -->|Applied by| n168
  n339 -->|Applied by| n180
  n340 -->|Serves| n391
  n340 -->|Applied by| n613
  n340 -->|Applied by| n614
  n341 -->|Serves| n388
  n341 -->|Applied by| n174
  n341 -->|Applied by| n177
  n342 -->|Serves| n381
  n342 -->|Applied by| n105
  n342 -->|Applied by| n147
  n343 -->|Serves| n381
  n343 -->|Applied by| n31
  n343 -->|Applied by| n24
  n343 -->|Applied by| n15
  n343 -->|Applied by| n12
  n344 -->|Serves| n391
  n344 -->|Applied by| n614
  n344 -->|Applied by| n715
  n345 -->|Serves| n389
  n346 -->|Serves| n388
  n346 -->|Applied by| n168
  n346 -->|Applied by| n716
  n347 -->|Serves| n381
  n347 -->|Applied by| n693
  n347 -->|Applied by| n697
  n347 -->|Applied by| n687
  n347 -->|Applied by| n688
  n347 -->|Applied by| n691
  n347 -->|Applied by| n692
  n348 -->|Serves| n381
  n348 -->|Applied by| n98
  n348 -->|Applied by| n198
  n348 -->|Applied by| n589
  n348 -->|Applied by| n586
  n349 -->|Serves| n381
  n349 -->|Applied by| n192
  n349 -->|Applied by| n33
  n349 -->|Applied by| n134
  n350 -->|Serves| n381
  n350 -->|Applied by| n168
  n350 -->|Applied by| n167
  n351 -->|Serves| n388
  n351 -->|Applied by| n182
  n351 -->|Applied by| n120
  n352 -->|Serves| n388
  n352 -->|Applied by| n168
  n352 -->|Applied by| n167
  n352 -->|Applied by| n185
  n352 -->|Applied by| n192
  n352 -->|Applied by| n180
  n353 -->|Serves| n391
  n353 -->|Applied by| n187
  n353 -->|Applied by| n168
  n353 -->|Applied by| n167
  n353 -->|Applied by| n189
  n353 -->|Applied by| n228
  n353 -->|Applied by| n98
  n354 -->|Serves| n391
  n354 -->|Applied by| n187
  n354 -->|Applied by| n180
  n354 -->|Applied by| n131
  n354 -->|Applied by| n124
  n354 -->|Applied by| n231
  n354 -->|Applied by| n230
  n355 -->|Serves| n381
  n355 -->|Applied by| n153
  n355 -->|Applied by| n686
  n356 -->|Serves| n388
  n356 -->|Applied by| n708
  n356 -->|Applied by| n205
  n356 -->|Applied by| n168
  n356 -->|Applied by| n12
  n356 -->|Applied by| n15
  n357 -->|Serves| n381
  n357 -->|Applied by| n180
  n357 -->|Applied by| n168
  n357 -->|Applied by| n187
  n358 -->|Serves| n388
  n358 -->|Applied by| n168
  n358 -->|Applied by| n716
  n359 -->|Serves| n388
  n359 -->|Applied by| n183
  n359 -->|Applied by| n166
  n360 -->|Serves| n381
  n360 -->|Applied by| n167
  n360 -->|Applied by| n177
  n360 -->|Applied by| n195
  n360 -->|Applied by| n24
  n361 -->|Serves| n391
  n361 -->|Applied by| n187
  n361 -->|Applied by| n131
  n361 -->|Applied by| n314
  n361 -->|Applied by| n315
  n361 -->|Applied by| n98
  n361 -->|Applied by| n180
  n361 -->|Applied by| n113
  n362 -->|Serves| n381
  n362 -->|Applied by| n289
  n362 -->|Applied by| n668
  n362 -->|Applied by| n652
  n362 -->|Applied by| n598
  n363 -->|Serves| n381
  n363 -->|Applied by| n19
  n363 -->|Applied by| n139
  n363 -->|Applied by| n135
  n363 -->|Applied by| n180
  n364 -->|Serves| n388
  n364 -->|Applied by| n168
  n364 -->|Applied by| n182
  n364 -->|Applied by| n120
  n365 -->|Serves| n381
  n365 -->|Applied by| n316
  n366 -->|Serves| n388
  n366 -->|Applied by| n168
  n367 -->|Serves| n381
  n367 -->|Applied by| n177
  n367 -->|Applied by| n168
  n368 -->|Serves| n381
  n368 -->|Applied by| n320
  n368 -->|Applied by| n323
  n368 -->|Applied by| n322
  n369 -->|Serves| n381
  n369 -->|Applied by| n197
  n369 -->|Applied by| n177
  n369 -->|Applied by| n168
  n370 -->|Serves| n391
  n370 -->|Applied by| n669
  n370 -->|Applied by| n666
  n370 -->|Applied by| n609
  n370 -->|Applied by| n608
  n371 -->|Serves| n381
  n371 -->|Applied by| n127
  n371 -->|Applied by| n121
  n371 -->|Applied by| n696
  n371 -->|Applied by| n701
  n371 -->|Applied by| n699
  n371 -->|Applied by| n638
  n371 -->|Applied by| n611
  n372 -->|Serves| n382
  n372 -->|Applied by| n305
  n372 -->|Applied by| n303
  n372 -->|Applied by| n290
  n372 -->|Applied by| n286
  n372 -->|Applied by| n330
  n372 -->|Applied by| n332
  n372 -->|Applied by| n278
  n372 -->|Applied by| n284
  n372 -->|Applied by| n564
  n372 -->|Applied by| n565
  n372 -->|Applied by| n571
  n372 -->|Applied by| n570
  n372 -->|Applied by| n568
  n372 -->|Applied by| n567
  n373 -->|Serves| n381
  n373 -->|Applied by| n98
  n373 -->|Applied by| n198
  n373 -->|Applied by| n579
  n373 -->|Applied by| n589
  n373 -->|Applied by| n595
  n374 -->|Serves| n382
  n374 -->|Applied by| n32
  n374 -->|Applied by| n277
  n374 -->|Applied by| n276
  n374 -->|Applied by| n333
  n374 -->|Applied by| n266
  n375 -->|Serves| n381
  n375 -->|Applied by| n168
  n375 -->|Applied by| n197
  n376 -->|Serves| n381
  n376 -->|Applied by| n180
  n376 -->|Applied by| n595
  n377 -->|Serves| n381
  n377 -->|Applied by| n180
  n377 -->|Applied by| n195
  n377 -->|Applied by| n187
  n378 -->|Serves| n388
  n378 -->|Applied by| n716
  n378 -->|Applied by| n708
  n378 -->|Applied by| n235
  n378 -->|Applied by| n237
  n378 -->|Applied by| n241
  n378 -->|Applied by| n245
  n378 -->|Applied by| n242
  n378 -->|Applied by| n234
  n378 -->|Applied by| n233
  n378 -->|Applied by| n243
  n378 -->|Applied by| n244
  n386 -->|Refines| n381
  n387 -->|Accepts| n386
  n392 -->|Releases| n31
  n393 -->|Releases| n31
  n393 -->|Assembled by| n552
  n394 -->|Releases| n31
  n394 -->|Assembled by| n562
  n395 -->|Releases| n31
  n395 -->|Assembled by| n394
  n396 -->|Releases| n31
  n396 -->|Assembled by| n395
  n397 -->|Releases| n31
  n397 -->|Assembled by| n396
  n398 -->|Releases| n31
  n398 -->|Assembled by| n397
  n399 -->|Releases| n31
  n399 -->|Assembled by| n398
  n400 -->|Releases| n31
  n400 -->|Assembled by| n399
  n401 -->|Releases| n31
  n401 -->|Assembled by| n400
  n402 -->|Releases| n31
  n402 -->|Assembled by| n401
  n403 -->|Releases| n31
  n403 -->|Assembled by| n402
  n404 -->|Releases| n31
  n404 -->|Assembled by| n393
  n405 -->|Releases| n31
  n405 -->|Assembled by| n403
  n406 -->|Releases| n31
  n406 -->|Assembled by| n405
  n407 -->|Releases| n31
  n407 -->|Assembled by| n406
  n408 -->|Releases| n31
  n408 -->|Assembled by| n407
  n409 -->|Releases| n31
  n409 -->|Assembled by| n408
  n410 -->|Releases| n31
  n410 -->|Assembled by| n409
  n411 -->|Releases| n31
  n411 -->|Assembled by| n410
  n412 -->|Releases| n31
  n412 -->|Assembled by| n411
  n413 -->|Releases| n31
  n413 -->|Assembled by| n412
  n414 -->|Releases| n31
  n414 -->|Assembled by| n413
  n415 -->|Releases| n31
  n415 -->|Assembled by| n404
  n416 -->|Releases| n31
  n416 -->|Assembled by| n414
  n417 -->|Releases| n31
  n417 -->|Assembled by| n416
  n418 -->|Releases| n31
  n418 -->|Assembled by| n417
  n419 -->|Releases| n31
  n419 -->|Assembled by| n418
  n420 -->|Releases| n31
  n420 -->|Assembled by| n419
  n421 -->|Releases| n31
  n421 -->|Assembled by| n420
  n422 -->|Releases| n31
  n422 -->|Assembled by| n421
  n423 -->|Releases| n31
  n423 -->|Assembled by| n422
  n424 -->|Releases| n31
  n424 -->|Assembled by| n423
  n425 -->|Releases| n31
  n425 -->|Assembled by| n424
  n426 -->|Releases| n31
  n426 -->|Assembled by| n415
  n427 -->|Releases| n31
  n427 -->|Assembled by| n425
  n428 -->|Releases| n31
  n428 -->|Assembled by| n427
  n429 -->|Releases| n31
  n429 -->|Assembled by| n428
  n430 -->|Releases| n31
  n430 -->|Assembled by| n429
  n431 -->|Releases| n31
  n431 -->|Assembled by| n430
  n432 -->|Releases| n31
  n432 -->|Assembled by| n431
  n433 -->|Releases| n31
  n433 -->|Assembled by| n432
  n434 -->|Releases| n31
  n434 -->|Assembled by| n433
  n435 -->|Releases| n31
  n435 -->|Assembled by| n434
  n436 -->|Releases| n31
  n436 -->|Assembled by| n435
  n437 -->|Releases| n31
  n437 -->|Assembled by| n426
  n438 -->|Releases| n31
  n438 -->|Assembled by| n436
  n439 -->|Releases| n31
  n439 -->|Assembled by| n438
  n440 -->|Releases| n31
  n440 -->|Assembled by| n439
  n441 -->|Releases| n31
  n441 -->|Assembled by| n440
  n442 -->|Releases| n31
  n442 -->|Assembled by| n441
  n443 -->|Releases| n31
  n443 -->|Assembled by| n442
  n444 -->|Releases| n31
  n444 -->|Assembled by| n443
  n445 -->|Releases| n31
  n445 -->|Assembled by| n444
  n446 -->|Releases| n31
  n446 -->|Assembled by| n445
  n447 -->|Releases| n31
  n447 -->|Assembled by| n446
  n448 -->|Releases| n31
  n448 -->|Assembled by| n437
  n449 -->|Releases| n31
  n449 -->|Assembled by| n447
  n450 -->|Releases| n31
  n450 -->|Assembled by| n449
  n451 -->|Releases| n31
  n451 -->|Assembled by| n450
  n452 -->|Releases| n31
  n452 -->|Assembled by| n451
  n453 -->|Releases| n31
  n453 -->|Assembled by| n452
  n454 -->|Releases| n31
  n454 -->|Assembled by| n453
  n455 -->|Releases| n31
  n455 -->|Assembled by| n454
  n456 -->|Releases| n31
  n456 -->|Assembled by| n455
  n457 -->|Releases| n31
  n457 -->|Assembled by| n456
  n458 -->|Releases| n31
  n458 -->|Assembled by| n457
  n459 -->|Releases| n31
  n459 -->|Assembled by| n448
  n460 -->|Releases| n31
  n460 -->|Assembled by| n458
  n461 -->|Releases| n31
  n461 -->|Assembled by| n460
  n462 -->|Releases| n31
  n462 -->|Assembled by| n461
  n463 -->|Releases| n31
  n463 -->|Assembled by| n462
  n464 -->|Releases| n31
  n464 -->|Assembled by| n463
  n465 -->|Releases| n31
  n465 -->|Assembled by| n464
  n466 -->|Releases| n31
  n466 -->|Assembled by| n465
  n467 -->|Releases| n31
  n467 -->|Assembled by| n466
  n468 -->|Releases| n31
  n468 -->|Assembled by| n467
  n469 -->|Releases| n31
  n469 -->|Assembled by| n468
  n470 -->|Releases| n31
  n470 -->|Assembled by| n459
  n471 -->|Releases| n31
  n471 -->|Assembled by| n469
  n472 -->|Releases| n31
  n472 -->|Assembled by| n471
  n473 -->|Releases| n31
  n473 -->|Assembled by| n470
  n474 -->|Releases| n31
  n474 -->|Assembled by| n473
  n475 -->|Releases| n31
  n475 -->|Assembled by| n392
  n476 -->|Releases| n31
  n476 -->|Assembled by| n474
  n477 -->|Releases| n31
  n477 -->|Assembled by| n476
  n478 -->|Releases| n31
  n478 -->|Assembled by| n477
  n479 -->|Releases| n31
  n479 -->|Assembled by| n478
  n480 -->|Releases| n31
  n480 -->|Assembled by| n479
  n481 -->|Releases| n31
  n481 -->|Assembled by| n480
  n482 -->|Releases| n31
  n482 -->|Assembled by| n481
  n483 -->|Releases| n31
  n483 -->|Assembled by| n482
  n484 -->|Releases| n31
  n484 -->|Assembled by| n483
  n485 -->|Releases| n31
  n485 -->|Assembled by| n484
  n486 -->|Releases| n31
  n486 -->|Assembled by| n475
  n487 -->|Releases| n31
  n487 -->|Assembled by| n485
  n488 -->|Releases| n31
  n488 -->|Assembled by| n487
  n489 -->|Releases| n31
  n489 -->|Assembled by| n488
  n490 -->|Releases| n31
  n490 -->|Assembled by| n489
  n491 -->|Releases| n31
  n491 -->|Assembled by| n490
  n492 -->|Releases| n31
  n492 -->|Assembled by| n491
  n493 -->|Releases| n31
  n493 -->|Assembled by| n492
  n494 -->|Releases| n31
  n494 -->|Assembled by| n493
  n495 -->|Releases| n31
  n495 -->|Assembled by| n494
  n496 -->|Releases| n31
  n496 -->|Assembled by| n495
  n497 -->|Releases| n31
  n497 -->|Assembled by| n486
  n498 -->|Releases| n31
  n498 -->|Assembled by| n496
  n499 -->|Releases| n31
  n499 -->|Assembled by| n498
  n500 -->|Releases| n31
  n500 -->|Assembled by| n499
  n501 -->|Releases| n31
  n501 -->|Assembled by| n500
  n502 -->|Releases| n31
  n502 -->|Assembled by| n501
  n503 -->|Releases| n31
  n503 -->|Assembled by| n502
  n504 -->|Releases| n31
  n504 -->|Assembled by| n503
  n505 -->|Releases| n31
  n505 -->|Assembled by| n504
  n506 -->|Releases| n31
  n506 -->|Assembled by| n505
  n507 -->|Releases| n31
  n507 -->|Assembled by| n506
  n508 -->|Releases| n31
  n508 -->|Assembled by| n497
  n509 -->|Releases| n31
  n509 -->|Assembled by| n507
  n510 -->|Releases| n31
  n510 -->|Assembled by| n509
  n511 -->|Releases| n31
  n511 -->|Assembled by| n510
  n512 -->|Releases| n31
  n512 -->|Assembled by| n511
  n513 -->|Releases| n31
  n513 -->|Assembled by| n512
  n514 -->|Releases| n31
  n514 -->|Assembled by| n513
  n515 -->|Releases| n31
  n515 -->|Assembled by| n514
  n516 -->|Releases| n31
  n516 -->|Assembled by| n515
  n517 -->|Releases| n31
  n517 -->|Assembled by| n516
  n518 -->|Releases| n31
  n518 -->|Assembled by| n517
  n519 -->|Releases| n31
  n519 -->|Assembled by| n508
  n520 -->|Releases| n31
  n520 -->|Assembled by| n518
  n521 -->|Releases| n31
  n521 -->|Assembled by| n520
  n522 -->|Releases| n31
  n522 -->|Assembled by| n521
  n523 -->|Releases| n31
  n523 -->|Assembled by| n522
  n524 -->|Releases| n31
  n524 -->|Assembled by| n523
  n525 -->|Releases| n31
  n525 -->|Assembled by| n524
  n526 -->|Releases| n31
  n526 -->|Assembled by| n525
  n527 -->|Releases| n31
  n527 -->|Assembled by| n526
  n528 -->|Releases| n31
  n528 -->|Assembled by| n527
  n529 -->|Releases| n31
  n529 -->|Assembled by| n528
  n530 -->|Releases| n31
  n530 -->|Assembled by| n519
  n531 -->|Releases| n31
  n531 -->|Assembled by| n529
  n532 -->|Releases| n31
  n532 -->|Assembled by| n531
  n533 -->|Releases| n31
  n533 -->|Assembled by| n532
  n534 -->|Releases| n31
  n534 -->|Assembled by| n533
  n535 -->|Releases| n31
  n535 -->|Assembled by| n534
  n536 -->|Releases| n31
  n536 -->|Assembled by| n535
  n537 -->|Releases| n31
  n537 -->|Assembled by| n536
  n538 -->|Releases| n31
  n538 -->|Assembled by| n537
  n539 -->|Releases| n31
  n539 -->|Assembled by| n538
  n540 -->|Releases| n31
  n540 -->|Assembled by| n539
  n541 -->|Releases| n31
  n541 -->|Assembled by| n530
  n542 -->|Releases| n31
  n542 -->|Assembled by| n540
  n543 -->|Releases| n31
  n543 -->|Assembled by| n542
  n544 -->|Releases| n31
  n544 -->|Assembled by| n543
  n545 -->|Releases| n31
  n545 -->|Assembled by| n544
  n546 -->|Releases| n31
  n546 -->|Assembled by| n545
  n547 -->|Releases| n31
  n547 -->|Assembled by| n546
  n548 -->|Releases| n31
  n548 -->|Assembled by| n547
  n549 -->|Releases| n31
  n549 -->|Assembled by| n548
  n550 -->|Releases| n31
  n550 -->|Assembled by| n549
  n551 -->|Releases| n31
  n551 -->|Assembled by| n550
  n552 -->|Releases| n31
  n552 -->|Assembled by| n541
  n553 -->|Releases| n31
  n553 -->|Assembled by| n551
  n554 -->|Releases| n31
  n554 -->|Assembled by| n553
  n555 -->|Releases| n31
  n555 -->|Assembled by| n554
  n556 -->|Releases| n31
  n556 -->|Assembled by| n555
  n557 -->|Releases| n31
  n557 -->|Assembled by| n556
  n558 -->|Releases| n31
  n558 -->|Assembled by| n557
  n559 -->|Releases| n31
  n559 -->|Assembled by| n558
  n560 -->|Releases| n31
  n560 -->|Assembled by| n559
  n561 -->|Releases| n31
  n561 -->|Assembled by| n560
  n562 -->|Releases| n31
  n562 -->|Assembled by| n561
  n563 -->|In| n30
  n563 -->|Serves| n382
  n564 -->|In| n13
  n564 -->|In| n30
  n564 -->|Serves| n382
  n565 -->|In| n13
  n565 -->|In| n30
  n565 -->|Serves| n382
  n566 -->|Serves| n381
  n566 -->|Applied by| n24
  n567 -->|In| n13
  n567 -->|In| n30
  n567 -->|Serves| n382
  n568 -->|In| n13
  n568 -->|In| n30
  n568 -->|Serves| n382
  n569 -->|Serves| n382
  n569 -->|Applied by| n564
  n569 -->|Applied by| n565
  n569 -->|Applied by| n571
  n569 -->|Applied by| n570
  n569 -->|Applied by| n568
  n569 -->|Applied by| n567
  n569 -->|Applied by| n563
  n570 -->|In| n13
  n570 -->|In| n30
  n570 -->|Serves| n382
  n571 -->|In| n13
  n571 -->|In| n30
  n571 -->|Serves| n382
  n572 -->|Verifies| n588
  n572 -->|Verifies| n599
  n572 -->|In| n30
  n572 -->|Depends on| n597
  n572 -->|Depends on| n587
  n572 -->|Depends on| n244
  n573 -->|Verifies| n166
  n573 -->|Verifies| n730
  n573 -->|In| n30
  n573 -->|Depends on| n168
  n573 -->|Depends on| n20
  n573 -->|Depends on| n166
  n573 -->|Depends on| n3
  n573 -->|Depends on| n574
  n573 -->|Depends on| n244
  n575 -->|Verifies| n168
  n575 -->|Verifies| n197
  n575 -->|Verifies| n166
  n575 -->|Verifies| n730
  n575 -->|In| n30
  n575 -->|Depends on| n168
  n575 -->|Depends on| n20
  n575 -->|Depends on| n166
  n575 -->|Depends on| n135
  n575 -->|Depends on| n576
  n575 -->|Depends on| n244
  n577 -->|Verifies| n35
  n577 -->|Verifies| n168
  n577 -->|Verifies| n192
  n577 -->|In| n30
  n577 -->|Depends on| n35
  n577 -->|Depends on| n578
  n577 -->|Depends on| n168
  n577 -->|Depends on| n20
  n577 -->|Depends on| n3
  n577 -->|Depends on| n244
  n579 -->|Verifies| n168
  n579 -->|Verifies| n187
  n579 -->|Verifies| n192
  n579 -->|Verifies| n197
  n579 -->|Verifies| n177
  n579 -->|Verifies| n318
  n579 -->|Verifies| n331
  n579 -->|Verifies| n329
  n579 -->|Verifies| n298
  n579 -->|Verifies| n304
  n579 -->|Verifies| n287
  n579 -->|Verifies| n319
  n579 -->|Verifies| n317
  n579 -->|Verifies| n274
  n579 -->|In| n30
  n579 -->|Depends on| n168
  n579 -->|Depends on| n20
  n579 -->|Depends on| n3
  n579 -->|Depends on| n584
  n579 -->|Depends on| n244
  n580 -->|Verifies| n335
  n580 -->|Verifies| n41
  n580 -->|In| n30
  n580 -->|Depends on| n4
  n580 -->|Depends on| n41
  n580 -->|Depends on| n43
  n580 -->|Depends on| n244
  n581 -->|Verifies| n165
  n581 -->|Verifies| n267
  n581 -->|In| n30
  n581 -->|Depends on| n165
  n581 -->|Depends on| n267
  n581 -->|Depends on| n582
  n581 -->|Depends on| n244
  n583 -->|Verifies| n169
  n583 -->|Verifies| n176
  n583 -->|Verifies| n174
  n583 -->|Verifies| n189
  n583 -->|Verifies| n186
  n583 -->|In| n30
  n583 -->|Depends on| n169
  n583 -->|Depends on| n176
  n583 -->|Depends on| n174
  n583 -->|Depends on| n189
  n583 -->|Depends on| n186
  n583 -->|Depends on| n596
  n583 -->|Depends on| n244
  n585 -->|Amends| n584
  n588 -->|Implements| n597
  n588 -->|Depends on| n587
  n589 -->|Verifies| n116
  n589 -->|Verifies| n167
  n589 -->|Verifies| n195
  n589 -->|Verifies| n183
  n589 -->|Verifies| n182
  n589 -->|Verifies| n325
  n589 -->|In| n30
  n589 -->|Depends on| n116
  n589 -->|Depends on| n586
  n589 -->|Depends on| n138
  n589 -->|Depends on| n6
  n589 -->|Depends on| n18
  n589 -->|Depends on| n20
  n589 -->|Depends on| n142
  n589 -->|Depends on| n244
  n591 -->|Amends| n590
  n592 -->|Verifies| n166
  n592 -->|Verifies| n730
  n592 -->|In| n30
  n592 -->|Depends on| n168
  n592 -->|Depends on| n20
  n592 -->|Depends on| n166
  n592 -->|Depends on| n3
  n592 -->|Depends on| n590
  n592 -->|Depends on| n135
  n592 -->|Depends on| n244
  n594 -->|Verifies| n178
  n594 -->|In| n30
  n594 -->|Depends on| n178
  n594 -->|Depends on| n593
  n594 -->|Depends on| n244
  n595 -->|Verifies| n180
  n595 -->|In| n30
  n595 -->|Depends on| n180
  n595 -->|Depends on| n168
  n595 -->|Depends on| n20
  n595 -->|Depends on| n3
  n595 -->|Depends on| n244
  n598 -->|Chooses| n599
  n598 -->|Chooses| n588
  n598 -->|In| n30
  n599 -->|Implements| n597
  n599 -->|Depends on| n587
  n601 -->|Verifies| n277
  n601 -->|Verifies| n276
  n601 -->|In| n30
  n601 -->|Depends on| n32
  n601 -->|Depends on| n277
  n601 -->|Depends on| n194
  n601 -->|Depends on| n600
  n601 -->|Depends on| n20
  n601 -->|Depends on| n18
  n601 -->|Depends on| n244
  n602 -->|Serves| n381
  n602 -->|Part of| n685
  n602 -->|Depends on| n20
  n602 -->|Depends on| n138
  n602 -->|Depends on| n142
  n602 -->|Depends on| n626
  n602 -->|Depends on| n617
  n602 -->|Depends on| n729
  n602 -->|Depends on| n670
  n603 -->|Verifies| n602
  n603 -->|In| n30
  n603 -->|Depends on| n602
  n603 -->|Depends on| n21
  n603 -->|Depends on| n142
  n603 -->|Depends on| n626
  n603 -->|Depends on| n604
  n603 -->|Depends on| n729
  n603 -->|Depends on| n244
  n605 -->|Serves| n381
  n605 -->|Part of| n685
  n605 -->|Depends on| n684
  n605 -->|Depends on| n631
  n605 -->|Depends on| n670
  n606 -->|Serves| n381
  n607 -->|Serves| n381
  n608 -->|In| n26
  n609 -->|In| n13
  n610 -->|Serves| n381
  n611 -->|Checks| n617
  n611 -->|Run by| n129
  n611 -->|Signed by| n635
  n612 -->|Checks| n617
  n612 -->|Run by| n106
  n612 -->|Signed by| n635
  n612 -->|Verifies| n279
  n612 -->|Verifies| n281
  n612 -->|Verifies| n280
  n612 -->|Verifies| n306
  n612 -->|Verifies| n307
  n612 -->|Verifies| n308
  n612 -->|Verifies| n326
  n612 -->|Verifies| n312
  n612 -->|Verifies| n311
  n612 -->|Verifies| n324
  n613 -->|Chooses| n651
  n613 -->|Chooses| n650
  n613 -->|In| n13
  n613 -->|In| n26
  n613 -->|Serves| n381
  n614 -->|In| n13
  n614 -->|Serves| n381
  n615 -->|Signed by| n635
  n616 -->|Serves| n381
  n617 -->|Produced by| n31
  n618 -->|Serves| n381
  n619 -->|Serves| n381
  n620 -->|Its obligations| n619
  n620 -->|Its obligations| n629
  n620 -->|Its obligations| n606
  n620 -->|Its obligations| n610
  n620 -->|Its obligations| n607
  n620 -->|Its obligations| n618
  n620 -->|Its obligations| n616
  n623 -->|Checks| n621
  n623 -->|Run by| n641
  n623 -->|Signed by| n635
  n625 -->|Serves| n381
  n627 -->|Ships| n683
  n627 -->|Requires| n630
  n627 -->|Requires| n655
  n627 -->|Requires| n628
  n627 -->|Programs assembled for| n13
  n627 -->|Follows the policy| n637
  n628 -->|Signed by| n635
  n629 -->|Serves| n381
  n630 -->|Signed by| n635
  n630 -->|Verifies| n646
  n632 -->|Amends| n631
  n633 -->|Amends| n631
  n634 -->|Amends| n631
  n634 -->|Replaces| n633
  n636 -->|Serves| n381
  n636 -->|Applied by| n654
  n637 -->|Its obligations| n619
  n637 -->|Its obligations| n607
  n637 -->|Its obligations| n682
  n638 -->|Ships| n617
  n638 -->|Ships| n621
  n638 -->|Requires| n615
  n638 -->|Deployed by| n98
  n638 -->|Programs assembled for| n13
  n638 -->|Follows the policy| n620
  n639 -->|Serves| n381
  n639 -->|Applied by| n653
  n639 -->|Applied by| n675
  n639 -->|Applied by| n679
  n639 -->|Applied by| n681
  n640 -->|Verifies| n641
  n640 -->|Verifies| n625
  n640 -->|In| n30
  n640 -->|Depends on| n641
  n640 -->|Depends on| n621
  n640 -->|Depends on| n625
  n640 -->|Depends on| n670
  n640 -->|Depends on| n624
  n640 -->|Depends on| n244
  n641 -->|Serves| n381
  n641 -->|Part of| n685
  n641 -->|Depends on| n621
  n641 -->|Depends on| n240
  n641 -->|Depends on| n625
  n641 -->|Depends on| n622
  n641 -->|Depends on| n670
  n642 -->|Verifies| n651
  n642 -->|Verifies| n650
  n642 -->|Verifies| n653
  n642 -->|In| n30
  n642 -->|Depends on| n673
  n642 -->|Depends on| n680
  n642 -->|Depends on| n684
  n642 -->|Depends on| n631
  n642 -->|Depends on| n659
  n642 -->|Depends on| n138
  n642 -->|Depends on| n142
  n642 -->|Depends on| n327
  n642 -->|Depends on| n244
  n643 -->|Verifies| n649
  n643 -->|In| n30
  n643 -->|Depends on| n684
  n643 -->|Depends on| n631
  n643 -->|Depends on| n138
  n643 -->|Depends on| n244
  n644 -->|In| n13
  n644 -->|In| n30
  n644 -->|Serves| n381
  n646 -->|Depends on| n645
  n647 -->|Serves| n381
  n647 -->|Applied by| n644
  n647 -->|Applied by| n648
  n648 -->|Chooses| n649
  n648 -->|In| n13
  n648 -->|Serves| n381
  n649 -->|Serves| n381
  n649 -->|Depends on| n684
  n649 -->|Depends on| n631
  n649 -->|Depends on| n138
  n650 -->|Serves| n381
  n650 -->|Depends on| n138
  n650 -->|Depends on| n140
  n650 -->|Depends on| n142
  n650 -->|Depends on| n143
  n650 -->|Depends on| n327
  n650 -->|Depends on| n659
  n651 -->|Serves| n381
  n651 -->|Depends on| n684
  n651 -->|Depends on| n631
  n651 -->|Depends on| n138
  n651 -->|Depends on| n659
  n652 -->|Chooses| n651
  n652 -->|Chooses| n650
  n652 -->|Chooses| n653
  n652 -->|Chooses| n649
  n652 -->|In| n30
  n653 -->|Serves| n381
  n653 -->|Depends on| n673
  n653 -->|Depends on| n680
  n653 -->|Depends on| n659
  n653 -->|Depends on| n138
  n653 -->|Depends on| n142
  n654 -->|In| n13
  n654 -->|In| n26
  n655 -->|Signed by| n635
  n657 -->|Runs elsewhere| n627
  n657 -->|Its writer's settings| n656
  n658 -->|Serves| n381
  n658 -->|Part of| n685
  n658 -->|Depends on| n684
  n658 -->|Depends on| n631
  n658 -->|Depends on| n670
  n660 -->|Amends| n659
  n661 -->|Amends| n659
  n661 -->|Replaces| n660
  n662 -->|Amends| n659
  n662 -->|Replaces| n661
  n663 -->|Run by| n658
  n663 -->|Signed by| n635
  n665 -->|Requires| n663
  n665 -->|Deployed by| n605
  n665 -->|Programs assembled for| n13
  n665 -->|Follows the policy| n671
  n666 -->|In| n13
  n666 -->|In| n26
  n667 -->|Ships| n657
  n667 -->|Ships| n681
  n668 -->|In| n30
  n669 -->|In| n13
  n669 -->|In| n26
  n670 -->|Written in| n240
  n671 -->|Its obligations| n619
  n671 -->|Its obligations| n607
  n671 -->|Its obligations| n616
  n672 -->|Verifies| n658
  n672 -->|Verifies| n605
  n672 -->|In| n30
  n672 -->|Depends on| n658
  n672 -->|Depends on| n605
  n672 -->|Depends on| n684
  n672 -->|Depends on| n631
  n672 -->|Depends on| n664
  n672 -->|Depends on| n670
  n672 -->|Depends on| n244
  n674 -->|Its obligations| n607
  n675 -->|Chooses| n653
  n675 -->|In| n13
  n675 -->|Serves| n381
  n677 -->|Amends| n676
  n678 -->|Amends| n676
  n678 -->|Replaces| n677
  n679 -->|Ships| n673
  n679 -->|Programs assembled for| n13
  n679 -->|Follows the policy| n674
  n681 -->|Runs elsewhere| n679
  n681 -->|Its writer's settings| n676
  n681 -->|Makes available, once shipped| n673
  n682 -->|Serves| n388
  n685 -->|Deployed in| n13
  n686 -->|Chooses| n646
  n686 -->|In| n13
  n686 -->|In| n26
  n687 -->|In| n13
  n687 -->|In| n30
  n687 -->|Serves| n381
  n688 -->|In| n13
  n688 -->|Serves| n381
  n689 -->|Serves| n381
  n689 -->|Depends on| n138
  n689 -->|Depends on| n690
  n689 -->|Depends on| n6
  n689 -->|Depends on| n18
  n689 -->|Depends on| n234
  n691 -->|In| n30
  n691 -->|Serves| n381
  n692 -->|In| n13
  n692 -->|Serves| n381
  n693 -->|In| n13
  n693 -->|Serves| n381
  n695 -->|Serves| n381
  n695 -->|Depends on| n142
  n696 -->|Serves| n381
  n696 -->|Depends on| n138
  n696 -->|Depends on| n701
  n696 -->|Depends on| n6
  n696 -->|Depends on| n18
  n696 -->|Depends on| n9
  n696 -->|Depends on| n174
  n697 -->|In| n30
  n697 -->|Serves| n381
  n698 -->|Serves| n381
  n698 -->|Depends on| n142
  n698 -->|Depends on| n187
  n698 -->|Depends on| n138
  n698 -->|Depends on| n6
  n698 -->|Depends on| n18
  n699 -->|Refines| n381
  n700 -->|Accepts| n699
  n708 -->|Serves| n381
  n708 -->|Depends on| n139
  n708 -->|Depends on| n237
  n712 -->|Written in| n240
  n713 -->|Serves| n381
  n713 -->|Applied by| n716
  n713 -->|Applied by| n27
  n714 -->|Serves| n381
  n714 -->|Applied by| n716
  n714 -->|Applied by| n708
  n714 -->|Applied by| n27
  n715 -->|In| n13
  n715 -->|In| n30
  n715 -->|Serves| n381
  n716 -->|Serves| n381
  n716 -->|Serves| n388
  n716 -->|Depends on| n27
  n716 -->|Depends on| n709
  n716 -->|Depends on| n712
  n716 -->|Depends on| n710
  n716 -->|Depends on| n711
  n716 -->|Depends on| n704
  n716 -->|Depends on| n6
  n716 -->|Depends on| n10
  n716 -->|Depends on| n23
  n716 -->|Depends on| n138
  n716 -->|Depends on| n18
  n716 -->|Depends on| n9
  n717 -->|Defined by| n720
  n717 -->|Read in| n723
  n717 -->|Depends on| n720
  n718 -->|Defined by| n720
  n718 -->|Read in| n723
  n718 -->|Depends on| n720
  n719 -->|Defined by| n720
  n719 -->|Read in| n723
  n719 -->|Depends on| n720
  n719 -->|Depends on| n723
  n721 -->|Defined by| n720
  n721 -->|Read in| n723
  n721 -->|Depends on| n720
  n721 -->|Depends on| n719
  n722 -->|Defined by| n720
  n722 -->|Read in| n723
  n722 -->|Depends on| n720
  n722 -->|Depends on| n726
  n722 -->|Depends on| n719
  n723 -->|Defined by| n720
  n723 -->|Read by| n716
  n723 -->|Uses| n253
  n724 -->|Serves| n381
  n724 -->|Depends on| n727
  n724 -->|Depends on| n720
  n724 -->|Depends on| n725
  n724 -->|Depends on| n237
  n728 -->|Serves| n381
  n728 -->|Depends on| n720
  n728 -->|Depends on| n726
  n728 -->|Depends on| n138
  n728 -->|Depends on| n718
  n728 -->|Depends on| n719
  n728 -->|Depends on| n721
  n728 -->|Depends on| n717
  n728 -->|Depends on| n722
  n728 -->|Depends on| n18
  n728 -->|Depends on| n19
  n728 -->|Depends on| n237
  n730 -->|Serves| n381
  n730 -->|Depends on| n135
  n730 -->|Depends on| n729
  n730 -->|Depends on| n141
  n730 -->|Depends on| n143
  n730 -->|Depends on| n18
  n730 -->|Depends on| n19
  n730 -->|Depends on| n237
  n23 -.->|Depends on| n25
  n24 -.->|Depends on| n19
  n707 -.->|Depends on| n709
  n633 -.-|Overlaps| n634
  n660 -.-|Overlaps| n661
  n660 -.-|Overlaps| n662
  n661 -.-|Overlaps| n662
  n677 -.-|Overlaps| n678
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n585,n591,n632,n633,n634,n660,n661,n662,n677,n678 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
