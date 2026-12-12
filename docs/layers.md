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
    n45["Trame's page, assembled<br/><small>Architecture decision</small>"]:::unknown
    n46["The browser runs the page<br/><small>Technical choice</small>"]:::unknown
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
    n247["Grammar of Bash<br/><small>Package</small>"]:::unknown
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
    n266["TypeScript 7<br/><small>Package</small>"]:::unknown
    n267["Order of versions<br/><small>Function</small>"]:::held
    n268["web-tree-sitter<br/><small>Package</small>"]:::held
    n269["Grammar of YAML<br/><small>Package</small>"]:::unknown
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
    n276["Checked by TypeScript 7<br/><small>Implementation</small>"]:::unknown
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
    n314["The sources of each origin<br/><small>Port</small>"]:::neutral
    n315["Packages by their origin<br/><small>Implementation</small>"]:::held
    n316["Each package comes from where its reference says<br/><small>Technical choice</small>"]:::held
    n317["Readings are kept on disk, by the code that reads<br/><small>Technical choice</small>"]:::held
    n318["Readings kept on disk<br/><small>Implementation</small>"]:::held
    n319["TypeScript compiler<br/><small>Implementation</small>"]:::held
    n320["Results kept in the process<br/><small>Implementation</small>"]:::held
    n321["A run is kept while what it reads is as it was<br/><small>Technical choice</small>"]:::held
    n322["Runs kept in the process<br/><small>Implementation</small>"]:::held
    n323["In the scenarios, runs are kept in the process<br/><small>Technical choice</small>"]:::held
    n324["On a machine, runs are kept on disk<br/><small>Technical choice</small>"]:::unknown
    n325["Runs kept on disk<br/><small>Implementation</small>"]:::unknown
    n326["Stopped clock<br/><small>Function</small>"]:::held
    n327["System clock<br/><small>Implementation</small>"]:::unknown
    n328["Day of the scenarios<br/><small>Decision</small>"]:::neutral
    n329["Time of the scenarios<br/><small>Decision</small>"]:::neutral
    n330["Trame's prelude<br/><small>Implementation</small>"]:::held
    n331["tree-sitter reads the bodies<br/><small>Technical choice</small>"]:::unknown
    n332["tsx loader<br/><small>Implementation</small>"]:::held
    n333["tsx runs TypeScript<br/><small>Technical choice</small>"]:::held
    n334["Types checked by TypeScript 7<br/><small>Technical choice</small>"]:::unknown
    n335["Runner of TypeScript<br/><small>Decision</small>"]:::neutral
    n336["V8's coverage<br/><small>Implementation</small>"]:::held
    n337["tree-sitter in WebAssembly<br/><small>Implementation</small>"]:::unknown
  end
  subgraph principles["Trame · Principles"]
    n338["Who acts is declared<br/><small>Architecture decision</small>"]:::held
    n339["An amendment sits beside the value it changes<br/><small>Architecture decision</small>"]:::held
    n340["A change to a node is a claim<br/><small>Architecture decision</small>"]:::held
    n341["Trame runs the commands libraries offer<br/><small>Architecture decision</small>"]:::unknown
    n342["The data a product carries is a dataset<br/><small>Architecture decision</small>"]:::held
    n343["A product is delivered by a node of the graph<br/><small>Architecture decision</small>"]:::held
    n344["The engine: a graph like any product's<br/><small>Architecture decision</small>"]:::held
    n345["The engine is a provider, for Trame too<br/><small>Architecture decision</small>"]:::unknown
    n346["Every choice is a strategy of its domain<br/><small>Architecture decision</small>"]:::held
    n347["A literal in a body is an error<br/><small>Architecture decision</small>"]:::held
    n348["Evidence is sealed as its project chooses<br/><small>Architecture decision</small>"]:::unknown
    n349["Generations: frozen engines<br/><small>Architecture decision</small>"]:::held
    n350["The graph is written in TypeScript<br/><small>Architecture decision</small>"]:::held
    n351["The graph: the description of a product<br/><small>Architecture decision</small>"]:::held
    n352["The source carries the history<br/><small>Architecture decision</small>"]:::held
    n353["A key is made of its parts<br/><small>Architecture decision</small>"]:::held
    n354["A library is a Trame project, imported by path<br/><small>Architecture decision</small>"]:::held
    n355["A library is imported by its name<br/><small>Architecture decision</small>"]:::held
    n356["Every question of the machine is an add-on<br/><small>Architecture decision</small>"]:::unknown
    n357["Code holds no hidden decision<br/><small>Architecture decision</small>"]:::held
    n358["The prelude and the compiler know no kind of node<br/><small>Architecture decision</small>"]:::held
    n359["A literal in a kind or a view is an error<br/><small>Architecture decision</small>"]:::held
    n360["One output for each reader<br/><small>Architecture decision</small>"]:::held
    n361["The traversal API is the only way to read the graph<br/><small>Architecture decision</small>"]:::held
    n362["A package is used by its name<br/><small>Architecture decision</small>"]:::held
    n363["What a command does is played in memory first<br/><small>Architecture decision</small>"]:::held
    n364["The prelude: the runtime of the language<br/><small>Architecture decision</small>"]:::held
    n365["A project chooses the parts it publishes<br/><small>Architecture decision</small>"]:::held
    n366["A reading is kept by the code that reads<br/><small>Architecture decision</small>"]:::held
    n367["A part of a value is removed by a removal<br/><small>Architecture decision</small>"]:::held
    n368["A rule's cases are measured<br/><small>Architecture decision</small>"]:::held
    n369["A run is kept while what it reads is as it was<br/><small>Architecture decision</small>"]:::unknown
    n370["A scenario decides for itself<br/><small>Architecture decision</small>"]:::held
    n371["Trame's SDLC runs with std's tooling<br/><small>Architecture decision</small>"]:::unknown
    n372["A version ships through the graph<br/><small>Architecture decision</small>"]:::unknown
    n373["A technology is chosen in one node<br/><small>Architecture decision</small>"]:::unknown
    n374["Trame builds Trame<br/><small>Architecture decision</small>"]:::held
    n375["Types checked by TypeScript 7<br/><small>Architecture decision</small>"]:::unknown
    n376["An undecided value blocks; it does not crash<br/><small>Architecture decision</small>"]:::held
    n377["Without evidence, a status is unknown<br/><small>Architecture decision</small>"]:::held
    n378["Kinds and views: the vocabulary, as reviewed files<br/><small>Architecture decision</small>"]:::held
    n379["The words are in catalogs<br/><small>Architecture decision</small>"]:::held
  end
  subgraph product["Trame · Product"]
    n380["Candidate dates<br/><small>Decision</small>"]:::neutral
    n381["Claim sets<br/><small>Decision</small>"]:::neutral
    n382["A specification that runs<br/><small>Goal</small>"]:::neutral
    n383["A technology is changed in one node<br/><small>Goal</small>"]:::neutral
    n384["Nodes drawn per kind<br/><small>Decision</small>"]:::neutral
    n385["Owners drawn at random<br/><small>Decision</small>"]:::neutral
    n386["Values drawn by the laws<br/><small>Decision</small>"]:::neutral
    n387["Sort problems by severity<br/><small>Requirement</small>"]:::held
    n388["Criteria of the sort by severity<br/><small>Acceptance criteria</small>"]:::held
    n389["A single source of truth<br/><small>Goal</small>"]:::neutral
    n390["Every choice is a strategy of its domain<br/><small>Goal</small>"]:::neutral
    n391["Values drawn by the laws of a structure<br/><small>Decision</small>"]:::neutral
    n392["What is generic is written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Trame · Releases"]
    n393["Generation 1<br/><small>Release</small>"]:::neutral
    n394["Generation 10<br/><small>Release</small>"]:::neutral
    n395["Generation 100<br/><small>Release</small>"]:::neutral
    n396["Generation 101<br/><small>Release</small>"]:::neutral
    n397["Generation 102<br/><small>Release</small>"]:::neutral
    n398["Generation 103<br/><small>Release</small>"]:::neutral
    n399["Generation 104<br/><small>Release</small>"]:::neutral
    n400["Generation 105<br/><small>Release</small>"]:::neutral
    n401["Generation 106<br/><small>Release</small>"]:::neutral
    n402["Generation 107<br/><small>Release</small>"]:::neutral
    n403["Generation 108<br/><small>Release</small>"]:::neutral
    n404["Generation 109<br/><small>Release</small>"]:::neutral
    n405["Generation 11<br/><small>Release</small>"]:::neutral
    n406["Generation 110<br/><small>Release</small>"]:::neutral
    n407["Generation 111<br/><small>Release</small>"]:::neutral
    n408["Generation 112<br/><small>Release</small>"]:::neutral
    n409["Generation 113<br/><small>Release</small>"]:::neutral
    n410["Generation 114<br/><small>Release</small>"]:::neutral
    n411["Generation 115<br/><small>Release</small>"]:::neutral
    n412["Generation 116<br/><small>Release</small>"]:::neutral
    n413["Generation 117<br/><small>Release</small>"]:::neutral
    n414["Generation 118<br/><small>Release</small>"]:::neutral
    n415["Generation 119<br/><small>Release</small>"]:::neutral
    n416["Generation 12<br/><small>Release</small>"]:::neutral
    n417["Generation 120<br/><small>Release</small>"]:::neutral
    n418["Generation 121<br/><small>Release</small>"]:::neutral
    n419["Generation 122<br/><small>Release</small>"]:::neutral
    n420["Generation 123<br/><small>Release</small>"]:::neutral
    n421["Generation 124<br/><small>Release</small>"]:::neutral
    n422["Generation 125<br/><small>Release</small>"]:::neutral
    n423["Generation 126<br/><small>Release</small>"]:::neutral
    n424["Generation 127<br/><small>Release</small>"]:::neutral
    n425["Generation 128<br/><small>Release</small>"]:::neutral
    n426["Generation 129<br/><small>Release</small>"]:::neutral
    n427["Generation 13<br/><small>Release</small>"]:::neutral
    n428["Generation 130<br/><small>Release</small>"]:::neutral
    n429["Generation 131<br/><small>Release</small>"]:::neutral
    n430["Generation 132<br/><small>Release</small>"]:::neutral
    n431["Generation 133<br/><small>Release</small>"]:::neutral
    n432["Generation 134<br/><small>Release</small>"]:::neutral
    n433["Generation 135<br/><small>Release</small>"]:::neutral
    n434["Generation 136<br/><small>Release</small>"]:::neutral
    n435["Generation 137<br/><small>Release</small>"]:::neutral
    n436["Generation 138<br/><small>Release</small>"]:::neutral
    n437["Generation 139<br/><small>Release</small>"]:::neutral
    n438["Generation 14<br/><small>Release</small>"]:::neutral
    n439["Generation 140<br/><small>Release</small>"]:::neutral
    n440["Generation 141<br/><small>Release</small>"]:::neutral
    n441["Generation 142<br/><small>Release</small>"]:::neutral
    n442["Generation 143<br/><small>Release</small>"]:::neutral
    n443["Generation 144<br/><small>Release</small>"]:::neutral
    n444["Generation 145<br/><small>Release</small>"]:::neutral
    n445["Generation 146<br/><small>Release</small>"]:::neutral
    n446["Generation 147<br/><small>Release</small>"]:::neutral
    n447["Generation 148<br/><small>Release</small>"]:::neutral
    n448["Generation 149<br/><small>Release</small>"]:::neutral
    n449["Generation 15<br/><small>Release</small>"]:::neutral
    n450["Generation 150<br/><small>Release</small>"]:::neutral
    n451["Generation 151<br/><small>Release</small>"]:::neutral
    n452["Generation 152<br/><small>Release</small>"]:::neutral
    n453["Generation 153<br/><small>Release</small>"]:::neutral
    n454["Generation 154<br/><small>Release</small>"]:::neutral
    n455["Generation 155<br/><small>Release</small>"]:::neutral
    n456["Generation 156<br/><small>Release</small>"]:::neutral
    n457["Generation 157<br/><small>Release</small>"]:::neutral
    n458["Generation 158<br/><small>Release</small>"]:::neutral
    n459["Generation 159<br/><small>Release</small>"]:::neutral
    n460["Generation 16<br/><small>Release</small>"]:::neutral
    n461["Generation 160<br/><small>Release</small>"]:::neutral
    n462["Generation 161<br/><small>Release</small>"]:::neutral
    n463["Generation 162<br/><small>Release</small>"]:::neutral
    n464["Generation 163<br/><small>Release</small>"]:::neutral
    n465["Generation 164<br/><small>Release</small>"]:::neutral
    n466["Generation 165<br/><small>Release</small>"]:::neutral
    n467["Generation 166<br/><small>Release</small>"]:::neutral
    n468["Generation 167<br/><small>Release</small>"]:::neutral
    n469["Generation 168<br/><small>Release</small>"]:::neutral
    n470["Generation 169<br/><small>Release</small>"]:::neutral
    n471["Generation 17<br/><small>Release</small>"]:::neutral
    n472["Generation 18<br/><small>Release</small>"]:::neutral
    n473["Generation 19<br/><small>Release</small>"]:::neutral
    n474["Generation 2<br/><small>Release</small>"]:::neutral
    n475["Generation 20<br/><small>Release</small>"]:::neutral
    n476["Generation 21<br/><small>Release</small>"]:::neutral
    n477["Generation 22<br/><small>Release</small>"]:::neutral
    n478["Generation 23<br/><small>Release</small>"]:::neutral
    n479["Generation 24<br/><small>Release</small>"]:::neutral
    n480["Generation 25<br/><small>Release</small>"]:::neutral
    n481["Generation 26<br/><small>Release</small>"]:::neutral
    n482["Generation 27<br/><small>Release</small>"]:::neutral
    n483["Generation 28<br/><small>Release</small>"]:::neutral
    n484["Generation 29<br/><small>Release</small>"]:::neutral
    n485["Generation 3<br/><small>Release</small>"]:::neutral
    n486["Generation 30<br/><small>Release</small>"]:::neutral
    n487["Generation 31<br/><small>Release</small>"]:::neutral
    n488["Generation 32<br/><small>Release</small>"]:::neutral
    n489["Generation 33<br/><small>Release</small>"]:::neutral
    n490["Generation 34<br/><small>Release</small>"]:::neutral
    n491["Generation 35<br/><small>Release</small>"]:::neutral
    n492["Generation 36<br/><small>Release</small>"]:::neutral
    n493["Generation 37<br/><small>Release</small>"]:::neutral
    n494["Generation 38<br/><small>Release</small>"]:::neutral
    n495["Generation 39<br/><small>Release</small>"]:::neutral
    n496["Generation 4<br/><small>Release</small>"]:::neutral
    n497["Generation 40<br/><small>Release</small>"]:::neutral
    n498["Generation 41<br/><small>Release</small>"]:::neutral
    n499["Generation 42<br/><small>Release</small>"]:::neutral
    n500["Generation 43<br/><small>Release</small>"]:::neutral
    n501["Generation 44<br/><small>Release</small>"]:::neutral
    n502["Generation 45<br/><small>Release</small>"]:::neutral
    n503["Generation 46<br/><small>Release</small>"]:::neutral
    n504["Generation 47<br/><small>Release</small>"]:::neutral
    n505["Generation 48<br/><small>Release</small>"]:::neutral
    n506["Generation 49<br/><small>Release</small>"]:::neutral
    n507["Generation 5<br/><small>Release</small>"]:::neutral
    n508["Generation 50<br/><small>Release</small>"]:::neutral
    n509["Generation 51<br/><small>Release</small>"]:::neutral
    n510["Generation 52<br/><small>Release</small>"]:::neutral
    n511["Generation 53<br/><small>Release</small>"]:::neutral
    n512["Generation 54<br/><small>Release</small>"]:::neutral
    n513["Generation 55<br/><small>Release</small>"]:::neutral
    n514["Generation 56<br/><small>Release</small>"]:::neutral
    n515["Generation 57<br/><small>Release</small>"]:::neutral
    n516["Generation 58<br/><small>Release</small>"]:::neutral
    n517["Generation 59<br/><small>Release</small>"]:::neutral
    n518["Generation 6<br/><small>Release</small>"]:::neutral
    n519["Generation 60<br/><small>Release</small>"]:::neutral
    n520["Generation 61<br/><small>Release</small>"]:::neutral
    n521["Generation 62<br/><small>Release</small>"]:::neutral
    n522["Generation 63<br/><small>Release</small>"]:::neutral
    n523["Generation 64<br/><small>Release</small>"]:::neutral
    n524["Generation 65<br/><small>Release</small>"]:::neutral
    n525["Generation 66<br/><small>Release</small>"]:::neutral
    n526["Generation 67<br/><small>Release</small>"]:::neutral
    n527["Generation 68<br/><small>Release</small>"]:::neutral
    n528["Generation 69<br/><small>Release</small>"]:::neutral
    n529["Generation 7<br/><small>Release</small>"]:::neutral
    n530["Generation 70<br/><small>Release</small>"]:::neutral
    n531["Generation 71<br/><small>Release</small>"]:::neutral
    n532["Generation 72<br/><small>Release</small>"]:::neutral
    n533["Generation 73<br/><small>Release</small>"]:::neutral
    n534["Generation 74<br/><small>Release</small>"]:::neutral
    n535["Generation 75<br/><small>Release</small>"]:::neutral
    n536["Generation 76<br/><small>Release</small>"]:::neutral
    n537["Generation 77<br/><small>Release</small>"]:::neutral
    n538["Generation 78<br/><small>Release</small>"]:::neutral
    n539["Generation 79<br/><small>Release</small>"]:::neutral
    n540["Generation 8<br/><small>Release</small>"]:::neutral
    n541["Generation 80<br/><small>Release</small>"]:::neutral
    n542["Generation 81<br/><small>Release</small>"]:::neutral
    n543["Generation 82<br/><small>Release</small>"]:::neutral
    n544["Generation 83<br/><small>Release</small>"]:::neutral
    n545["Generation 84<br/><small>Release</small>"]:::neutral
    n546["Generation 85<br/><small>Release</small>"]:::neutral
    n547["Generation 86<br/><small>Release</small>"]:::neutral
    n548["Generation 87<br/><small>Release</small>"]:::neutral
    n549["Generation 88<br/><small>Release</small>"]:::neutral
    n550["Generation 89<br/><small>Release</small>"]:::neutral
    n551["Generation 9<br/><small>Release</small>"]:::neutral
    n552["Generation 90<br/><small>Release</small>"]:::neutral
    n553["Generation 91<br/><small>Release</small>"]:::neutral
    n554["Generation 92<br/><small>Release</small>"]:::neutral
    n555["Generation 93<br/><small>Release</small>"]:::neutral
    n556["Generation 94<br/><small>Release</small>"]:::neutral
    n557["Generation 95<br/><small>Release</small>"]:::neutral
    n558["Generation 96<br/><small>Release</small>"]:::neutral
    n559["Generation 97<br/><small>Release</small>"]:::neutral
    n560["Generation 98<br/><small>Release</small>"]:::neutral
    n561["Generation 99<br/><small>Release</small>"]:::neutral
  end
  subgraph rendering["Trame · Rendering"]
    n562["The formats of a command's documents<br/><small>Technical choice</small>"]:::held
    n563["Documents in Markdown<br/><small>Technical choice</small>"]:::held
    n564["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n565["Kinds and views say what; renderers say how<br/><small>Architecture decision</small>"]:::held
    n566["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n567["The page in HTML<br/><small>Technical choice</small>"]:::held
    n568["Trame's documents, rendered by the library of documents<br/><small>Architecture decision</small>"]:::held
    n569["Figures in the terminal, as text<br/><small>Technical choice</small>"]:::held
    n570["The terminal in plain text<br/><small>Technical choice</small>"]:::held
  end
  subgraph scenarios["Trame · Scenarios"]
    n571["Add-ons, in the order chosen<br/><small>Scenario</small>"]:::held
    n572["What an audience asks is written before the body<br/><small>Scenario</small>"]:::held
    n573["An entry point for callers to identify, in the example<br/><small>Decision</small>"]:::neutral
    n574["A body amended runs amended<br/><small>Scenario</small>"]:::held
    n575["A day an amendment of a body is in force<br/><small>Decision</small>"]:::neutral
    n576["Each branch classed by what decides it<br/><small>Scenario</small>"]:::held
    n577["Branches to class<br/><small>Decision</small>"]:::neutral
    n578["The described engine compiles the example<br/><small>Scenario</small>"]:::held
    n579["V8 counts each way<br/><small>Scenario</small>"]:::held
    n580["The documents write in the decided language<br/><small>Scenario</small>"]:::held
    n581["How the documents write what they show, checked<br/><small>Decision</small>"]:::neutral
    n582["EngineReckons<br/><small>Scenario</small>"]:::held
    n583["Shape of the example<br/><small>Decision</small>"]:::neutral
    n584["C7: the example plays signing in and being admitted (SignedInDrivers), the rules that guard a reservation<br/><small>Amendment</small>"]:::neutral
    n585["Expected differences on the example<br/><small>Decision</small>"]:::neutral
    n586["The names the sample add-ons give, and the order a choice gives them in: the second first.<br/><small>Decision</small>"]:::neutral
    n587["The first sample add-on<br/><small>Function</small>"]:::held
    n588["The graph as before<br/><small>Scenario</small>"]:::held
    n589["An entry point guarded by rules, in the example<br/><small>Decision</small>"]:::neutral
    n590["C7, the end: the example's support cancels only up to the agent's limit, a third rule that guards (AboveTheirLimit)<br/><small>Amendment</small>"]:::neutral
    n591["The rules that guard an entry point are built with it<br/><small>Scenario</small>"]:::held
    n592["What the scenario of the judgment answers<br/><small>Decision</small>"]:::neutral
    n593["A project judges harder, never softer<br/><small>Scenario</small>"]:::held
    n594["The laws of the kinds hold<br/><small>Scenario</small>"]:::held
    n595["What the engine's reckoning is checked with<br/><small>Decision</small>"]:::neutral
    n596["A sample extension point<br/><small>Port</small>"]:::neutral
    n597["The sample add-ons, second first<br/><small>Technical choice</small>"]:::held
    n598["The second sample add-on<br/><small>Function</small>"]:::held
    n599["A file with a type error<br/><small>Decision</small>"]:::neutral
    n600["TypeScript 7 checks as TypeScript 6 does<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["Trame · SDLC"]
    n601["Advance<br/><small>Entry point</small>"]:::held
    n602["A generation advanced in one command<br/><small>Scenario</small>"]:::held
    n603["Who advances, and what changes<br/><small>Decision</small>"]:::neutral
    n604["Set the repository's settings<br/><small>Entry point</small>"]:::held
    n605["The decisions of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n606["The rules of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n607["GitHub merges once it holds, asked in a session<br/><small>Technical choice</small>"]:::unknown
    n608["GitHub merges once it holds, asked by its command line<br/><small>Technical choice</small>"]:::unknown
    n609["The candidate is checked by programs<br/><small>Obligation</small>"]:::neutral
    n610["The candidate plays the laws<br/><small>Check</small>"]:::unknown
    n611["The candidate runs on the machine<br/><small>Check</small>"]:::unknown
    n612["The commands Trame takes from std<br/><small>Technical choice</small>"]:::held
    n613["The commands Trame takes from libs/commands<br/><small>Technical choice</small>"]:::unknown
    n614["What the scenarios run is measured<br/><small>Check</small>"]:::unknown
    n615["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n616["The candidate engine<br/><small>Artefact</small>"]:::unknown
    n617["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n618["The engine is verified<br/><small>Obligation</small>"]:::neutral
    n619["How a generation is made<br/><small>Policy</small>"]:::neutral
    n620["The graph page<br/><small>Artefact</small>"]:::unknown
    n621["How the graph page is opened<br/><small>Decision</small>"]:::neutral
    n622["The graph page opens<br/><small>Check</small>"]:::unknown
    n623["What the scenario of the graph page shows<br/><small>Decision</small>"]:::neutral
    n624["What the graph page is asked<br/><small>Function</small>"]:::held
    n625["How a generation advances<br/><small>Decision</small>"]:::neutral
    n626["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n627["The keys our people declare are those GitHub publishes<br/><small>Check</small>"]:::unknown
    n628["The language serves what it says<br/><small>Obligation</small>"]:::neutral
    n629["The machine has what Trame needs<br/><small>Check</small>"]:::unknown
    n630["How the repository merges into main<br/><small>Decision</small>"]:::neutral
    n631["D2, decided on 4 and 5 December: the repository's site is published on GitHub Pages by its workflow (SiteWorkflow)<br/><small>Amendment</small>"]:::neutral
    n632["C7: libs/access is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n633["C4: libs/signatures is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n634["Trame's maintainers<br/><small>Role</small>"]:::neutral
    n635["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n636["How a change merges<br/><small>Policy</small>"]:::neutral
    n637["The next generation<br/><small>Shipment</small>"]:::unknown
    n638["One site, made from the graphs<br/><small>Architecture decision</small>"]:::unknown
    n639["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
    n640["Open the graph page<br/><small>Entry point</small>"]:::held
    n641["Trame's settings, as std's commands read them<br/><small>Scenario</small>"]:::held
    n642["Trame's history is read on GitHub<br/><small>Scenario</small>"]:::held
    n643["Trame's history, on GitHub<br/><small>Technical choice</small>"]:::held
    n644["The machines Trame runs on<br/><small>Decision</small>"]:::neutral
    n645["What the machine runs, for Trame<br/><small>Function</small>"]:::unknown
    n646["Trame's page carries its day, and links to its history<br/><small>Architecture decision</small>"]:::held
    n647["Where Trame is, on the machine<br/><small>Technical choice</small>"]:::held
    n648["Where Trame is on GitHub<br/><small>Function</small>"]:::held
    n649["How a version is carried across Trame's repository<br/><small>Function</small>"]:::held
    n650["How Trame's pull requests are opened<br/><small>Function</small>"]:::held
    n651["Trame's settings in the scenarios<br/><small>Technical choice</small>"]:::held
    n652["How Trame's site is made<br/><small>Function</small>"]:::held
    n653["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n654["trame plan runs in the engine<br/><small>Check</small>"]:::unknown
    n655["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n656["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n657["Read the repository's settings<br/><small>Entry point</small>"]:::held
    n658["The repository's projects<br/><small>Decision</small>"]:::neutral
    n659["C7: libs/access is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n660["C4: libs/signatures is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n661["The repository is read from GitHub<br/><small>Check</small>"]:::unknown
    n662["The repository left by hand, in the scenario<br/><small>Decision</small>"]:::neutral
    n663["The repository as decided<br/><small>Shipment</small>"]:::unknown
    n664["The repository's work on a machine<br/><small>Technical choice</small>"]:::unknown
    n665["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n666["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n667["The SDLC on the machine<br/><small>Technical choice</small>"]:::unknown
    n668["What the programs of Trame's SDLC say<br/><small>Message catalog</small>"]:::neutral
    n669["How the repository is set<br/><small>Policy</small>"]:::neutral
    n670["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
    n671["The repository's site<br/><small>Artefact</small>"]:::unknown
    n672["The way of the site<br/><small>Policy</small>"]:::neutral
    n673["The site Trame takes from std<br/><small>Technical choice</small>"]:::held
    n674["When the site is made on GitHub<br/><small>Decision</small>"]:::neutral
    n675["C7: libs/access is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n676["C4: libs/signatures is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n677["The site on GitHub Pages<br/><small>Shipment</small>"]:::unknown
    n678["What the repository's site holds<br/><small>Decision</small>"]:::neutral
    n679["The site's workflow<br/><small>Artefact</small>"]:::unknown
    n680["What it states, published<br/><small>Obligation</small>"]:::neutral
    n681["The engine<br/><small>Artefact</small>"]:::unknown
    n682["Trame's repository<br/><small>Decision</small>"]:::neutral
    n683["Trame's SDLC<br/><small>Component</small>"]:::neutral
    n684["What the machine must also have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph shipping["Trame · Shipping"]
    n685["Every way, checked<br/><small>Technical choice</small>"]:::held
    n686["The key git signs with<br/><small>Technical choice</small>"]:::held
    n687["A measure recorded<br/><small>Function</small>"]:::held
    n688["Where measures are kept<br/><small>Decision</small>"]:::neutral
    n689["No key, in the scenarios<br/><small>Technical choice</small>"]:::held
    n690["Our keys, read on GitHub<br/><small>Technical choice</small>"]:::unknown
    n691["Trame's ways of sealing<br/><small>Technical choice</small>"]:::held
    n692["The fingerprint of a program<br/><small>Decision</small>"]:::neutral
    n693["Who a program is given<br/><small>Function</small>"]:::held
    n694["Evidence of the SDLC<br/><small>Function</small>"]:::held
    n695["The ways of sealing, in the scenarios<br/><small>Technical choice</small>"]:::held
    n696["The plan of a run elsewhere<br/><small>Function</small>"]:::held
    n697["Ship only what holds<br/><small>Requirement</small>"]:::held
    n698["Criteria of shipping only what holds<br/><small>Acceptance criteria</small>"]:::held
    n699["Where the SDLC's evidence is kept<br/><small>Decision</small>"]:::neutral
  end
  subgraph standards["Trame · Standards"]
    n700["The inspector protocol<br/><small>Standard</small>"]:::neutral
    n701["Source maps<br/><small>Standard</small>"]:::neutral
    n702["tree-sitter API<br/><small>Standard</small>"]:::neutral
    n703["TypeScript compiler API<br/><small>Standard</small>"]:::neutral
  end
  subgraph syntax["Trame · Syntax"]
    n704["What the engine's analyses answer<br/><small>Decision</small>"]:::neutral
    n705["What a check answered by a query reads<br/><small>Decision</small>"]:::neutral
    n706["Checks of a body<br/><small>Function</small>"]:::held
    n707["Captures<br/><small>Standard</small>"]:::neutral
    n708["Categories of literals<br/><small>Decision</small>"]:::neutral
    n709["How a literal is shown<br/><small>Decision</small>"]:::neutral
    n710["Roles of a literal<br/><small>Message catalog</small>"]:::neutral
    n711["tree-sitter says what it keeps aside<br/><small>Architecture decision</small>"]:::held
    n712["Every language is read alike, with tree-sitter<br/><small>Architecture decision</small>"]:::held
    n713["std's languages, read by the engine<br/><small>Technical choice</small>"]:::held
    n714["Syntax reader<br/><small>Function</small>"]:::held
  end
  subgraph terraform["Trame · Terraform"]
    n715["Attribute<br/><small>Syntax element</small>"]:::held
    n716["Comment<br/><small>Syntax element</small>"]:::held
    n717["Text<br/><small>Syntax element</small>"]:::held
    n718["HCL<br/><small>Standard</small>"]:::neutral
    n719["Value<br/><small>Syntax element</small>"]:::held
    n720["Module call<br/><small>Syntax element</small>"]:::held
    n721["Terraform<br/><small>Language</small>"]:::held
    n722["Checks of a Terraform module<br/><small>Function</small>"]:::held
    n723["What Terraform's resources may do<br/><small>Decision</small>"]:::neutral
    n724["Terraform modules<br/><small>Standard</small>"]:::neutral
    n725["Terraform's types<br/><small>Standard</small>"]:::neutral
    n726["Terraform writer<br/><small>Function</small>"]:::held
  end
  subgraph typescript["Trame · TypeScript"]
    n727["Names of a program<br/><small>Decision</small>"]:::neutral
    n728["TypeScript writer<br/><small>Function</small>"]:::held
  end
  n31 -->|Deployed in| n13
  n31 -->|Deployed in| n30
  n31 -->|Depends on| n5
  n35 -->|Serves| n390
  n35 -->|Depends on| n44
  n35 -->|Depends on| n37
  n35 -->|Depends on| n39
  n38 -->|Serves| n390
  n38 -->|Applied by| n39
  n38 -->|Applied by| n35
  n40 -->|Serves| n390
  n40 -->|Applied by| n36
  n40 -->|Applied by| n44
  n40 -->|Applied by| n37
  n40 -->|Applied by| n35
  n41 -->|Serves| n382
  n41 -->|Depends on| n42
  n45 -->|Serves| n382
  n45 -->|Applied by| n46
  n46 -->|In| n1
  n46 -->|Serves| n383
  n47 -->|Verifies| n121
  n47 -->|Verifies| n108
  n47 -->|In| n30
  n47 -->|Depends on| n121
  n47 -->|Depends on| n34
  n47 -->|Depends on| n20
  n47 -->|Depends on| n18
  n47 -->|Depends on| n138
  n47 -->|Depends on| n699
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
  n54 -->|Verifies| n714
  n54 -->|Verifies| n706
  n54 -->|Verifies| n337
  n54 -->|In| n30
  n54 -->|Depends on| n714
  n54 -->|Depends on| n706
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
  n58 -->|Verifies| n728
  n58 -->|Verifies| n726
  n58 -->|Verifies| n205
  n58 -->|Verifies| n326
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
  n61 -->|Verifies| n322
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
  n63 -->|Verifies| n694
  n63 -->|In| n30
  n63 -->|Depends on| n107
  n63 -->|Depends on| n694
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
  n64 -->|Depends on| n699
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
  n67 -->|Depends on| n694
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
  n70 -->|Depends on| n699
  n71 -->|Verifies| n131
  n71 -->|Verifies| n315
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
  n72 -->|Verifies| n687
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
  n72 -->|Depends on| n688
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
  n75 -->|Verifies| n315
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
  n81 -->|Verifies| n693
  n81 -->|In| n30
  n81 -->|Depends on| n693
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
  n91 -->|Verifies| n694
  n91 -->|Verifies| n109
  n91 -->|Verifies| n191
  n91 -->|Verifies| n696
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
  n91 -->|Depends on| n699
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
  n92 -->|Depends on| n699
  n92 -->|Depends on| n90
  n92 -->|Depends on| n84
  n92 -->|Depends on| n142
  n92 -->|Depends on| n244
  n93 -->|Verifies| n722
  n93 -->|In| n30
  n93 -->|Depends on| n714
  n93 -->|Depends on| n721
  n93 -->|Depends on| n722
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
  n97 -->|Serves| n382
  n97 -->|Depends on| n197
  n97 -->|Depends on| n234
  n98 -->|Serves| n382
  n98 -->|Part of| n31
  n98 -->|Depends on| n116
  n98 -->|Depends on| n172
  n98 -->|Depends on| n142
  n98 -->|Depends on| n138
  n98 -->|Depends on| n200
  n98 -->|Depends on| n198
  n98 -->|Depends on| n288
  n98 -->|Depends on| n328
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
  n99 -->|Serves| n389
  n99 -->|Part of| n31
  n99 -->|Depends on| n116
  n99 -->|Depends on| n100
  n99 -->|Depends on| n0
  n99 -->|Depends on| n28
  n99 -->|Depends on| n234
  n100 -->|Serves| n389
  n100 -->|Depends on| n116
  n100 -->|Depends on| n183
  n100 -->|Depends on| n19
  n100 -->|Depends on| n189
  n100 -->|Depends on| n187
  n100 -->|Depends on| n138
  n100 -->|Depends on| n18
  n100 -->|Depends on| n234
  n100 -->|Depends on| n132
  n101 -->|Serves| n382
  n101 -->|Part of| n31
  n101 -->|Depends on| n116
  n101 -->|Depends on| n102
  n101 -->|Depends on| n8
  n101 -->|Depends on| n18
  n101 -->|Depends on| n28
  n101 -->|Depends on| n234
  n102 -->|Serves| n382
  n102 -->|Depends on| n116
  n102 -->|Depends on| n166
  n102 -->|Depends on| n234
  n103 -->|Serves| n389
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
  n104 -->|Serves| n382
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
  n105 -->|Serves| n382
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
  n106 -->|Serves| n382
  n106 -->|Part of| n31
  n106 -->|Depends on| n116
  n106 -->|Depends on| n152
  n106 -->|Depends on| n28
  n106 -->|Depends on| n234
  n106 -->|Depends on| n97
  n107 -->|Serves| n697
  n107 -->|Depends on| n694
  n107 -->|Depends on| n6
  n107 -->|Depends on| n18
  n107 -->|Depends on| n234
  n108 -->|Serves| n697
  n108 -->|Depends on| n142
  n108 -->|Depends on| n694
  n108 -->|Depends on| n234
  n109 -->|Serves| n382
  n109 -->|Depends on| n97
  n109 -->|Depends on| n234
  n110 -->|Serves| n382
  n110 -->|Depends on| n33
  n111 -->|Serves| n382
  n111 -->|Part of| n31
  n111 -->|Depends on| n116
  n111 -->|Depends on| n110
  n111 -->|Depends on| n6
  n111 -->|Depends on| n8
  n111 -->|Depends on| n18
  n111 -->|Depends on| n28
  n111 -->|Depends on| n142
  n111 -->|Depends on| n234
  n112 -->|Serves| n382
  n112 -->|Part of| n31
  n112 -->|Depends on| n116
  n112 -->|Depends on| n118
  n112 -->|Depends on| n195
  n112 -->|Depends on| n28
  n112 -->|Depends on| n234
  n113 -->|Serves| n389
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
  n114 -->|Serves| n382
  n114 -->|Part of| n31
  n114 -->|Depends on| n116
  n114 -->|Depends on| n4
  n114 -->|Depends on| n28
  n115 -->|Serves| n390
  n115 -->|Applied by| n114
  n115 -->|Applied by| n175
  n115 -->|Applied by| n687
  n115 -->|Applied by| n688
  n116 -->|Serves| n382
  n116 -->|Depends on| n142
  n116 -->|Depends on| n168
  n116 -->|Depends on| n167
  n116 -->|Depends on| n180
  n116 -->|Depends on| n195
  n116 -->|Depends on| n182
  n116 -->|Depends on| n28
  n116 -->|Depends on| n20
  n116 -->|Depends on| n3
  n116 -->|Depends on| n387
  n116 -->|Depends on| n234
  n116 -->|Depends on| n138
  n116 -->|Depends on| n189
  n116 -->|Depends on| n118
  n116 -->|Depends on| n136
  n116 -->|Depends on| n183
  n116 -->|Depends on| n18
  n116 -->|Depends on| n6
  n116 -->|Depends on| n714
  n116 -->|Depends on| n185
  n116 -->|Depends on| n170
  n116 -->|Depends on| n175
  n116 -->|Depends on| n196
  n116 -->|Depends on| n187
  n117 -->|Serves| n382
  n117 -->|Depends on| n100
  n117 -->|Depends on| n108
  n117 -->|Depends on| n107
  n117 -->|Depends on| n694
  n117 -->|Depends on| n687
  n117 -->|Depends on| n109
  n117 -->|Depends on| n18
  n118 -->|Serves| n382
  n118 -->|Depends on| n197
  n118 -->|Depends on| n234
  n119 -->|Serves| n382
  n119 -->|Depends on| n272
  n119 -->|Depends on| n102
  n119 -->|Depends on| n166
  n119 -->|Depends on| n2
  n119 -->|Depends on| n148
  n119 -->|Depends on| n270
  n119 -->|Depends on| n18
  n119 -->|Depends on| n234
  n120 -->|Serves| n389
  n120 -->|Part of| n31
  n120 -->|Depends on| n116
  n120 -->|Depends on| n182
  n120 -->|Depends on| n8
  n120 -->|Depends on| n28
  n120 -->|Depends on| n234
  n121 -->|Serves| n697
  n121 -->|Part of| n31
  n121 -->|Depends on| n142
  n121 -->|Depends on| n116
  n121 -->|Depends on| n108
  n121 -->|Depends on| n694
  n121 -->|Depends on| n109
  n121 -->|Depends on| n8
  n121 -->|Depends on| n18
  n121 -->|Depends on| n28
  n121 -->|Depends on| n234
  n122 -->|Serves| n389
  n123 -->|Serves| n389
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
  n124 -->|Serves| n389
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
  n125 -->|Serves| n382
  n125 -->|Depends on| n116
  n125 -->|Depends on| n195
  n125 -->|Depends on| n28
  n126 -->|Serves| n382
  n126 -->|Part of| n31
  n126 -->|Depends on| n101
  n126 -->|Depends on| n20
  n127 -->|Serves| n697
  n127 -->|Part of| n31
  n127 -->|Depends on| n142
  n127 -->|Depends on| n116
  n127 -->|Depends on| n105
  n127 -->|Depends on| n166
  n127 -->|Depends on| n102
  n127 -->|Depends on| n694
  n127 -->|Depends on| n109
  n127 -->|Depends on| n696
  n127 -->|Depends on| n697
  n127 -->|Depends on| n2
  n127 -->|Depends on| n148
  n127 -->|Depends on| n692
  n127 -->|Depends on| n20
  n127 -->|Depends on| n118
  n127 -->|Depends on| n6
  n127 -->|Depends on| n8
  n127 -->|Depends on| n18
  n127 -->|Depends on| n28
  n127 -->|Depends on| n172
  n127 -->|Depends on| n234
  n127 -->|Depends on| n119
  n127 -->|Depends on| n714
  n127 -->|Depends on| n693
  n127 -->|Depends on| n117
  n127 -->|Depends on| n0
  n128 -->|Serves| n389
  n128 -->|Depends on| n145
  n128 -->|Depends on| n140
  n128 -->|Depends on| n138
  n128 -->|Depends on| n187
  n128 -->|Depends on| n122
  n128 -->|Depends on| n6
  n128 -->|Depends on| n18
  n128 -->|Depends on| n234
  n129 -->|Serves| n382
  n129 -->|Part of| n31
  n129 -->|Depends on| n116
  n129 -->|Depends on| n168
  n129 -->|Depends on| n195
  n129 -->|Depends on| n180
  n129 -->|Depends on| n28
  n129 -->|Depends on| n234
  n130 -->|Serves| n389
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
  n131 -->|Serves| n389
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
  n148 -->|Serves| n382
  n148 -->|Depends on| n14
  n148 -->|Depends on| n146
  n149 -->|Serves| n382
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
  n162 -->|Serves| n389
  n164 -->|Serves| n389
  n164 -->|Applied by| n162
  n164 -->|Applied by| n240
  n165 -->|Serves| n389
  n166 -->|Serves| n382
  n166 -->|Depends on| n142
  n166 -->|Depends on| n138
  n166 -->|Depends on| n18
  n166 -->|Depends on| n197
  n166 -->|Depends on| n19
  n166 -->|Depends on| n205
  n166 -->|Depends on| n235
  n166 -->|Depends on| n137
  n167 -->|Serves| n382
  n167 -->|Depends on| n133
  n167 -->|Depends on| n186
  n167 -->|Depends on| n189
  n167 -->|Depends on| n19
  n167 -->|Depends on| n138
  n167 -->|Depends on| n245
  n167 -->|Depends on| n191
  n167 -->|Depends on| n142
  n168 -->|Serves| n382
  n168 -->|Depends on| n138
  n168 -->|Depends on| n387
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
  n168 -->|Depends on| n705
  n168 -->|Depends on| n704
  n168 -->|Depends on| n707
  n168 -->|Depends on| n35
  n168 -->|Depends on| n36
  n168 -->|Depends on| n4
  n169 -->|Serves| n382
  n170 -->|Serves| n382
  n170 -->|Depends on| n142
  n170 -->|Depends on| n190
  n170 -->|Depends on| n3
  n170 -->|Depends on| n242
  n172 -->|Serves| n382
  n172 -->|Depends on| n138
  n172 -->|Depends on| n200
  n172 -->|Depends on| n187
  n172 -->|Depends on| n6
  n172 -->|Depends on| n18
  n172 -->|Depends on| n9
  n172 -->|Depends on| n173
  n174 -->|Serves| n382
  n175 -->|Serves| n382
  n175 -->|Depends on| n142
  n175 -->|Depends on| n190
  n175 -->|Depends on| n242
  n176 -->|Serves| n382
  n177 -->|Serves| n382
  n177 -->|Depends on| n19
  n177 -->|Depends on| n235
  n177 -->|Depends on| n186
  n177 -->|Depends on| n189
  n177 -->|Depends on| n163
  n177 -->|Depends on| n176
  n177 -->|Depends on| n391
  n177 -->|Depends on| n138
  n177 -->|Depends on| n267
  n177 -->|Depends on| n165
  n177 -->|Depends on| n174
  n178 -->|Serves| n382
  n178 -->|Depends on| n387
  n178 -->|Depends on| n235
  n180 -->|Serves| n382
  n180 -->|Depends on| n10
  n180 -->|Depends on| n205
  n180 -->|Depends on| n139
  n180 -->|Depends on| n138
  n180 -->|Depends on| n384
  n180 -->|Depends on| n381
  n180 -->|Depends on| n176
  n180 -->|Depends on| n385
  n180 -->|Depends on| n386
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
  n182 -->|Serves| n389
  n182 -->|Depends on| n138
  n182 -->|Depends on| n189
  n182 -->|Depends on| n6
  n182 -->|Depends on| n18
  n182 -->|Depends on| n19
  n182 -->|Depends on| n242
  n183 -->|Serves| n389
  n183 -->|Depends on| n186
  n183 -->|Depends on| n19
  n183 -->|Depends on| n242
  n185 -->|Serves| n382
  n185 -->|Depends on| n138
  n185 -->|Depends on| n380
  n185 -->|Depends on| n184
  n185 -->|Depends on| n3
  n185 -->|Depends on| n183
  n185 -->|Depends on| n195
  n185 -->|Depends on| n240
  n186 -->|Serves| n382
  n186 -->|Depends on| n703
  n187 -->|Serves| n382
  n187 -->|Depends on| n138
  n187 -->|Depends on| n6
  n187 -->|Depends on| n18
  n187 -->|Depends on| n201
  n187 -->|Depends on| n19
  n187 -->|Depends on| n137
  n188 -->|Serves| n382
  n188 -->|Implements| n11
  n188 -->|Depends on| n6
  n188 -->|Depends on| n18
  n188 -->|Depends on| n9
  n188 -->|Depends on| n179
  n188 -->|Depends on| n25
  n189 -->|Serves| n382
  n189 -->|Depends on| n228
  n190 -->|Serves| n382
  n190 -->|Depends on| n20
  n191 -->|Serves| n382
  n191 -->|Depends on| n234
  n192 -->|Serves| n382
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
  n193 -->|Serves| n389
  n193 -->|Applied by| n177
  n193 -->|Applied by| n195
  n195 -->|Serves| n382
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
  n196 -->|Serves| n382
  n196 -->|Depends on| n6
  n196 -->|Depends on| n18
  n196 -->|Depends on| n138
  n196 -->|Depends on| n187
  n196 -->|Depends on| n171
  n197 -->|Serves| n382
  n197 -->|Depends on| n141
  n197 -->|Depends on| n138
  n197 -->|Depends on| n18
  n197 -->|Depends on| n19
  n197 -->|Depends on| n205
  n197 -->|Depends on| n235
  n197 -->|Depends on| n174
  n198 -->|Refines| n382
  n199 -->|Accepts| n198
  n203 -->|Serves| n382
  n203 -->|Depends on| n204
  n205 -->|Serves| n382
  n205 -->|Depends on| n714
  n205 -->|Depends on| n706
  n205 -->|Depends on| n728
  n205 -->|Depends on| n721
  n205 -->|Depends on| n724
  n205 -->|Depends on| n726
  n205 -->|Depends on| n722
  n205 -->|Depends on| n14
  n205 -->|Depends on| n6
  n205 -->|Depends on| n18
  n205 -->|Depends on| n237
  n206 -->|Serves| n382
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
  n228 -->|Refines| n392
  n229 -->|Accepts| n228
  n231 -->|Refines| n392
  n232 -->|Accepts| n231
  n233 -->|Written in| n240
  n233 -->|Depends on| n240
  n234 -->|Written in| n240
  n234 -->|Depends on| n240
  n235 -->|Written in| n240
  n235 -->|Depends on| n240
  n236 -->|Serves| n389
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
  n248 -->|Serves| n389
  n250 -->|Serves| n389
  n252 -->|Serves| n389
  n255 -->|Serves| n389
  n256 -->|Serves| n389
  n258 -->|Serves| n389
  n260 -->|Serves| n389
  n261 -->|Serves| n389
  n262 -->|Serves| n389
  n267 -->|Serves| n389
  n271 -->|In| n13
  n271 -->|In| n30
  n271 -->|Serves| n383
  n273 -->|Serves| n382
  n273 -->|Applied by| n271
  n274 -->|Depends on| n138
  n275 -->|Chooses| n291
  n275 -->|In| n13
  n275 -->|In| n30
  n275 -->|Serves| n383
  n276 -->|Implements| n32
  n276 -->|Uses| n266
  n276 -->|Uses| n257
  n276 -->|Depends on| n186
  n276 -->|Depends on| n18
  n277 -->|Implements| n32
  n277 -->|Depends on| n33
  n277 -->|Depends on| n186
  n278 -->|Chooses| n319
  n278 -->|In| n13
  n278 -->|In| n30
  n278 -->|Serves| n383
  n279 -->|Implements| n6
  n280 -->|Implements| n7
  n281 -->|Implements| n8
  n282 -->|Chooses| n293
  n282 -->|Chooses| n294
  n282 -->|In| n13
  n282 -->|In| n30
  n284 -->|Chooses| n330
  n284 -->|In| n13
  n284 -->|In| n30
  n284 -->|Serves| n383
  n285 -->|Implements| n2
  n285 -->|Uses| n251
  n286 -->|Chooses| n285
  n286 -->|In| n13
  n286 -->|In| n30
  n286 -->|Serves| n383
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
  n289 -->|Serves| n383
  n290 -->|Chooses| n300
  n290 -->|Chooses| n326
  n290 -->|Chooses| n310
  n290 -->|Chooses| n287
  n290 -->|In| n30
  n290 -->|Serves| n383
  n291 -->|Implements| n0
  n291 -->|Depends on| n6
  n291 -->|Depends on| n8
  n293 -->|Implements| n314
  n293 -->|Depends on| n7
  n293 -->|Depends on| n8
  n293 -->|Depends on| n6
  n293 -->|Depends on| n18
  n294 -->|Implements| n314
  n294 -->|Depends on| n7
  n294 -->|Depends on| n8
  n294 -->|Depends on| n6
  n294 -->|Depends on| n18
  n294 -->|Depends on| n295
  n294 -->|Depends on| n138
  n296 -->|Chooses| n336
  n296 -->|In| n13
  n296 -->|In| n30
  n297 -->|Serves| n383
  n297 -->|Applied by| n336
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
  n303 -->|Chooses| n327
  n303 -->|Chooses| n312
  n303 -->|Chooses| n311
  n303 -->|In| n13
  n303 -->|Serves| n383
  n304 -->|Implements| n18
  n305 -->|Chooses| n304
  n305 -->|Chooses| n302
  n305 -->|Chooses| n301
  n305 -->|Chooses| n320
  n305 -->|In| n13
  n305 -->|In| n30
  n305 -->|Serves| n383
  n306 -->|Implements| n20
  n306 -->|Depends on| n335
  n306 -->|Depends on| n143
  n307 -->|Implements| n22
  n307 -->|Depends on| n335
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
  n313 -->|Serves| n383
  n313 -->|Applied by| n314
  n313 -->|Applied by| n282
  n313 -->|Applied by| n315
  n315 -->|Depends on| n314
  n316 -->|Chooses| n315
  n316 -->|In| n13
  n316 -->|In| n30
  n316 -->|Serves| n383
  n317 -->|Chooses| n318
  n317 -->|In| n13
  n317 -->|In| n30
  n317 -->|Serves| n383
  n318 -->|Implements| n23
  n318 -->|Depends on| n138
  n318 -->|Depends on| n283
  n318 -->|Depends on| n274
  n318 -->|Depends on| n179
  n319 -->|Implements| n33
  n319 -->|Uses| n265
  n319 -->|Uses| n257
  n320 -->|Implements| n10
  n321 -->|Chooses| n188
  n321 -->|In| n13
  n321 -->|In| n30
  n321 -->|Serves| n383
  n322 -->|Implements| n25
  n323 -->|Chooses| n322
  n323 -->|In| n30
  n323 -->|Serves| n383
  n324 -->|Chooses| n325
  n324 -->|In| n13
  n324 -->|Serves| n383
  n325 -->|Implements| n25
  n325 -->|Depends on| n138
  n325 -->|Depends on| n283
  n325 -->|Depends on| n172
  n325 -->|Depends on| n179
  n326 -->|Implements| n3
  n326 -->|Depends on| n328
  n326 -->|Depends on| n329
  n327 -->|Implements| n3
  n327 -->|Depends on| n143
  n330 -->|Implements| n19
  n330 -->|Depends on| n283
  n331 -->|Chooses| n337
  n331 -->|In| n13
  n331 -->|In| n30
  n331 -->|Serves| n383
  n332 -->|Implements| n14
  n332 -->|Uses| n263
  n332 -->|Depends on| n19
  n332 -->|Depends on| n137
  n333 -->|Chooses| n332
  n333 -->|In| n13
  n333 -->|In| n30
  n333 -->|Serves| n383
  n334 -->|Chooses| n276
  n334 -->|In| n13
  n334 -->|In| n30
  n334 -->|Serves| n383
  n336 -->|Implements| n4
  n336 -->|Depends on| n700
  n336 -->|Depends on| n701
  n337 -->|Implements| n27
  n337 -->|Uses| n268
  n337 -->|Uses| n264
  n337 -->|Uses| n254
  n337 -->|Uses| n249
  n337 -->|Uses| n247
  n337 -->|Uses| n269
  n337 -->|Depends on| n243
  n338 -->|Serves| n382
  n338 -->|Applied by| n168
  n338 -->|Applied by| n113
  n339 -->|Serves| n389
  n339 -->|Applied by| n275
  n340 -->|Serves| n389
  n340 -->|Applied by| n168
  n340 -->|Applied by| n180
  n341 -->|Serves| n392
  n341 -->|Applied by| n612
  n341 -->|Applied by| n613
  n342 -->|Serves| n389
  n342 -->|Applied by| n174
  n342 -->|Applied by| n177
  n343 -->|Serves| n382
  n343 -->|Applied by| n105
  n343 -->|Applied by| n147
  n344 -->|Serves| n382
  n344 -->|Applied by| n31
  n344 -->|Applied by| n24
  n344 -->|Applied by| n15
  n344 -->|Applied by| n12
  n345 -->|Serves| n392
  n345 -->|Applied by| n613
  n345 -->|Applied by| n713
  n346 -->|Serves| n390
  n347 -->|Serves| n389
  n347 -->|Applied by| n168
  n347 -->|Applied by| n714
  n348 -->|Serves| n382
  n348 -->|Applied by| n691
  n348 -->|Applied by| n695
  n348 -->|Applied by| n685
  n348 -->|Applied by| n686
  n348 -->|Applied by| n689
  n348 -->|Applied by| n690
  n349 -->|Serves| n382
  n349 -->|Applied by| n98
  n349 -->|Applied by| n198
  n349 -->|Applied by| n588
  n349 -->|Applied by| n585
  n350 -->|Serves| n382
  n350 -->|Applied by| n192
  n350 -->|Applied by| n33
  n350 -->|Applied by| n134
  n351 -->|Serves| n382
  n351 -->|Applied by| n168
  n351 -->|Applied by| n167
  n352 -->|Serves| n389
  n352 -->|Applied by| n182
  n352 -->|Applied by| n120
  n353 -->|Serves| n389
  n353 -->|Applied by| n168
  n353 -->|Applied by| n167
  n353 -->|Applied by| n185
  n353 -->|Applied by| n192
  n353 -->|Applied by| n180
  n354 -->|Serves| n392
  n354 -->|Applied by| n187
  n354 -->|Applied by| n168
  n354 -->|Applied by| n167
  n354 -->|Applied by| n189
  n354 -->|Applied by| n228
  n354 -->|Applied by| n98
  n355 -->|Serves| n392
  n355 -->|Applied by| n187
  n355 -->|Applied by| n180
  n355 -->|Applied by| n131
  n355 -->|Applied by| n124
  n355 -->|Applied by| n231
  n355 -->|Applied by| n230
  n356 -->|Serves| n382
  n356 -->|Applied by| n153
  n356 -->|Applied by| n684
  n357 -->|Serves| n389
  n357 -->|Applied by| n706
  n357 -->|Applied by| n205
  n357 -->|Applied by| n168
  n357 -->|Applied by| n12
  n357 -->|Applied by| n15
  n358 -->|Serves| n382
  n358 -->|Applied by| n180
  n358 -->|Applied by| n168
  n358 -->|Applied by| n187
  n359 -->|Serves| n389
  n359 -->|Applied by| n168
  n359 -->|Applied by| n714
  n360 -->|Serves| n389
  n360 -->|Applied by| n183
  n360 -->|Applied by| n166
  n361 -->|Serves| n382
  n361 -->|Applied by| n167
  n361 -->|Applied by| n177
  n361 -->|Applied by| n195
  n361 -->|Applied by| n24
  n362 -->|Serves| n392
  n362 -->|Applied by| n187
  n362 -->|Applied by| n131
  n362 -->|Applied by| n315
  n362 -->|Applied by| n316
  n362 -->|Applied by| n98
  n362 -->|Applied by| n180
  n362 -->|Applied by| n113
  n363 -->|Serves| n382
  n363 -->|Applied by| n289
  n363 -->|Applied by| n666
  n363 -->|Applied by| n651
  n363 -->|Applied by| n597
  n364 -->|Serves| n382
  n364 -->|Applied by| n19
  n364 -->|Applied by| n139
  n364 -->|Applied by| n135
  n364 -->|Applied by| n180
  n365 -->|Serves| n389
  n365 -->|Applied by| n168
  n365 -->|Applied by| n182
  n365 -->|Applied by| n120
  n366 -->|Serves| n382
  n366 -->|Applied by| n317
  n367 -->|Serves| n389
  n367 -->|Applied by| n168
  n368 -->|Serves| n382
  n368 -->|Applied by| n177
  n368 -->|Applied by| n168
  n369 -->|Serves| n382
  n369 -->|Applied by| n321
  n369 -->|Applied by| n324
  n369 -->|Applied by| n323
  n370 -->|Serves| n382
  n370 -->|Applied by| n197
  n370 -->|Applied by| n177
  n370 -->|Applied by| n168
  n371 -->|Serves| n392
  n371 -->|Applied by| n667
  n371 -->|Applied by| n664
  n371 -->|Applied by| n608
  n371 -->|Applied by| n607
  n372 -->|Serves| n382
  n372 -->|Applied by| n127
  n372 -->|Applied by| n121
  n372 -->|Applied by| n694
  n372 -->|Applied by| n699
  n372 -->|Applied by| n697
  n372 -->|Applied by| n637
  n372 -->|Applied by| n610
  n373 -->|Serves| n383
  n373 -->|Applied by| n305
  n373 -->|Applied by| n303
  n373 -->|Applied by| n290
  n373 -->|Applied by| n286
  n373 -->|Applied by| n331
  n373 -->|Applied by| n333
  n373 -->|Applied by| n278
  n373 -->|Applied by| n284
  n373 -->|Applied by| n563
  n373 -->|Applied by| n564
  n373 -->|Applied by| n570
  n373 -->|Applied by| n569
  n373 -->|Applied by| n567
  n373 -->|Applied by| n566
  n374 -->|Serves| n382
  n374 -->|Applied by| n98
  n374 -->|Applied by| n198
  n374 -->|Applied by| n578
  n374 -->|Applied by| n588
  n374 -->|Applied by| n594
  n375 -->|Serves| n383
  n375 -->|Applied by| n32
  n375 -->|Applied by| n277
  n375 -->|Applied by| n276
  n375 -->|Applied by| n334
  n375 -->|Applied by| n266
  n376 -->|Serves| n382
  n376 -->|Applied by| n168
  n376 -->|Applied by| n197
  n377 -->|Serves| n382
  n377 -->|Applied by| n180
  n377 -->|Applied by| n594
  n378 -->|Serves| n382
  n378 -->|Applied by| n180
  n378 -->|Applied by| n195
  n378 -->|Applied by| n187
  n379 -->|Serves| n389
  n379 -->|Applied by| n714
  n379 -->|Applied by| n706
  n379 -->|Applied by| n235
  n379 -->|Applied by| n237
  n379 -->|Applied by| n241
  n379 -->|Applied by| n245
  n379 -->|Applied by| n242
  n379 -->|Applied by| n234
  n379 -->|Applied by| n233
  n379 -->|Applied by| n243
  n379 -->|Applied by| n244
  n387 -->|Refines| n382
  n388 -->|Accepts| n387
  n393 -->|Releases| n31
  n394 -->|Releases| n31
  n394 -->|Assembled by| n551
  n395 -->|Releases| n31
  n395 -->|Assembled by| n561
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
  n404 -->|Assembled by| n403
  n405 -->|Releases| n31
  n405 -->|Assembled by| n394
  n406 -->|Releases| n31
  n406 -->|Assembled by| n404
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
  n415 -->|Assembled by| n414
  n416 -->|Releases| n31
  n416 -->|Assembled by| n405
  n417 -->|Releases| n31
  n417 -->|Assembled by| n415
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
  n426 -->|Assembled by| n425
  n427 -->|Releases| n31
  n427 -->|Assembled by| n416
  n428 -->|Releases| n31
  n428 -->|Assembled by| n426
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
  n437 -->|Assembled by| n436
  n438 -->|Releases| n31
  n438 -->|Assembled by| n427
  n439 -->|Releases| n31
  n439 -->|Assembled by| n437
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
  n448 -->|Assembled by| n447
  n449 -->|Releases| n31
  n449 -->|Assembled by| n438
  n450 -->|Releases| n31
  n450 -->|Assembled by| n448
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
  n459 -->|Assembled by| n458
  n460 -->|Releases| n31
  n460 -->|Assembled by| n449
  n461 -->|Releases| n31
  n461 -->|Assembled by| n459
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
  n470 -->|Assembled by| n469
  n471 -->|Releases| n31
  n471 -->|Assembled by| n460
  n472 -->|Releases| n31
  n472 -->|Assembled by| n471
  n473 -->|Releases| n31
  n473 -->|Assembled by| n472
  n474 -->|Releases| n31
  n474 -->|Assembled by| n393
  n475 -->|Releases| n31
  n475 -->|Assembled by| n473
  n476 -->|Releases| n31
  n476 -->|Assembled by| n475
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
  n485 -->|Assembled by| n474
  n486 -->|Releases| n31
  n486 -->|Assembled by| n484
  n487 -->|Releases| n31
  n487 -->|Assembled by| n486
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
  n496 -->|Assembled by| n485
  n497 -->|Releases| n31
  n497 -->|Assembled by| n495
  n498 -->|Releases| n31
  n498 -->|Assembled by| n497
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
  n507 -->|Assembled by| n496
  n508 -->|Releases| n31
  n508 -->|Assembled by| n506
  n509 -->|Releases| n31
  n509 -->|Assembled by| n508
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
  n518 -->|Assembled by| n507
  n519 -->|Releases| n31
  n519 -->|Assembled by| n517
  n520 -->|Releases| n31
  n520 -->|Assembled by| n519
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
  n529 -->|Assembled by| n518
  n530 -->|Releases| n31
  n530 -->|Assembled by| n528
  n531 -->|Releases| n31
  n531 -->|Assembled by| n530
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
  n540 -->|Assembled by| n529
  n541 -->|Releases| n31
  n541 -->|Assembled by| n539
  n542 -->|Releases| n31
  n542 -->|Assembled by| n541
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
  n551 -->|Assembled by| n540
  n552 -->|Releases| n31
  n552 -->|Assembled by| n550
  n553 -->|Releases| n31
  n553 -->|Assembled by| n552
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
  n562 -->|In| n30
  n562 -->|Serves| n383
  n563 -->|In| n13
  n563 -->|In| n30
  n563 -->|Serves| n383
  n564 -->|In| n13
  n564 -->|In| n30
  n564 -->|Serves| n383
  n565 -->|Serves| n382
  n565 -->|Applied by| n24
  n566 -->|In| n13
  n566 -->|In| n30
  n566 -->|Serves| n383
  n567 -->|In| n13
  n567 -->|In| n30
  n567 -->|Serves| n383
  n568 -->|Serves| n383
  n568 -->|Applied by| n563
  n568 -->|Applied by| n564
  n568 -->|Applied by| n570
  n568 -->|Applied by| n569
  n568 -->|Applied by| n567
  n568 -->|Applied by| n566
  n568 -->|Applied by| n562
  n569 -->|In| n13
  n569 -->|In| n30
  n569 -->|Serves| n383
  n570 -->|In| n13
  n570 -->|In| n30
  n570 -->|Serves| n383
  n571 -->|Verifies| n587
  n571 -->|Verifies| n598
  n571 -->|In| n30
  n571 -->|Depends on| n596
  n571 -->|Depends on| n586
  n571 -->|Depends on| n244
  n572 -->|Verifies| n166
  n572 -->|Verifies| n728
  n572 -->|In| n30
  n572 -->|Depends on| n168
  n572 -->|Depends on| n20
  n572 -->|Depends on| n166
  n572 -->|Depends on| n3
  n572 -->|Depends on| n573
  n572 -->|Depends on| n244
  n574 -->|Verifies| n168
  n574 -->|Verifies| n197
  n574 -->|Verifies| n166
  n574 -->|Verifies| n728
  n574 -->|In| n30
  n574 -->|Depends on| n168
  n574 -->|Depends on| n20
  n574 -->|Depends on| n166
  n574 -->|Depends on| n135
  n574 -->|Depends on| n575
  n574 -->|Depends on| n244
  n576 -->|Verifies| n35
  n576 -->|Verifies| n168
  n576 -->|Verifies| n192
  n576 -->|In| n30
  n576 -->|Depends on| n35
  n576 -->|Depends on| n577
  n576 -->|Depends on| n168
  n576 -->|Depends on| n20
  n576 -->|Depends on| n3
  n576 -->|Depends on| n244
  n578 -->|Verifies| n168
  n578 -->|Verifies| n187
  n578 -->|Verifies| n192
  n578 -->|Verifies| n197
  n578 -->|Verifies| n177
  n578 -->|Verifies| n319
  n578 -->|Verifies| n332
  n578 -->|Verifies| n330
  n578 -->|Verifies| n298
  n578 -->|Verifies| n304
  n578 -->|Verifies| n287
  n578 -->|Verifies| n320
  n578 -->|Verifies| n318
  n578 -->|Verifies| n274
  n578 -->|In| n30
  n578 -->|Depends on| n168
  n578 -->|Depends on| n20
  n578 -->|Depends on| n3
  n578 -->|Depends on| n583
  n578 -->|Depends on| n244
  n579 -->|Verifies| n336
  n579 -->|Verifies| n41
  n579 -->|In| n30
  n579 -->|Depends on| n4
  n579 -->|Depends on| n41
  n579 -->|Depends on| n43
  n579 -->|Depends on| n244
  n580 -->|Verifies| n165
  n580 -->|Verifies| n267
  n580 -->|In| n30
  n580 -->|Depends on| n165
  n580 -->|Depends on| n267
  n580 -->|Depends on| n581
  n580 -->|Depends on| n244
  n582 -->|Verifies| n169
  n582 -->|Verifies| n176
  n582 -->|Verifies| n174
  n582 -->|Verifies| n189
  n582 -->|Verifies| n186
  n582 -->|In| n30
  n582 -->|Depends on| n169
  n582 -->|Depends on| n176
  n582 -->|Depends on| n174
  n582 -->|Depends on| n189
  n582 -->|Depends on| n186
  n582 -->|Depends on| n595
  n582 -->|Depends on| n244
  n584 -->|Amends| n583
  n587 -->|Implements| n596
  n587 -->|Depends on| n586
  n588 -->|Verifies| n116
  n588 -->|Verifies| n167
  n588 -->|Verifies| n195
  n588 -->|Verifies| n183
  n588 -->|Verifies| n182
  n588 -->|Verifies| n326
  n588 -->|In| n30
  n588 -->|Depends on| n116
  n588 -->|Depends on| n585
  n588 -->|Depends on| n138
  n588 -->|Depends on| n6
  n588 -->|Depends on| n18
  n588 -->|Depends on| n20
  n588 -->|Depends on| n142
  n588 -->|Depends on| n244
  n590 -->|Amends| n589
  n591 -->|Verifies| n166
  n591 -->|Verifies| n728
  n591 -->|In| n30
  n591 -->|Depends on| n168
  n591 -->|Depends on| n20
  n591 -->|Depends on| n166
  n591 -->|Depends on| n3
  n591 -->|Depends on| n589
  n591 -->|Depends on| n135
  n591 -->|Depends on| n244
  n593 -->|Verifies| n178
  n593 -->|In| n30
  n593 -->|Depends on| n178
  n593 -->|Depends on| n592
  n593 -->|Depends on| n244
  n594 -->|Verifies| n180
  n594 -->|In| n30
  n594 -->|Depends on| n180
  n594 -->|Depends on| n168
  n594 -->|Depends on| n20
  n594 -->|Depends on| n3
  n594 -->|Depends on| n244
  n597 -->|Chooses| n598
  n597 -->|Chooses| n587
  n597 -->|In| n30
  n598 -->|Implements| n596
  n598 -->|Depends on| n586
  n600 -->|Verifies| n277
  n600 -->|Verifies| n276
  n600 -->|In| n30
  n600 -->|Depends on| n32
  n600 -->|Depends on| n277
  n600 -->|Depends on| n194
  n600 -->|Depends on| n599
  n600 -->|Depends on| n20
  n600 -->|Depends on| n18
  n600 -->|Depends on| n244
  n601 -->|Serves| n382
  n601 -->|Part of| n683
  n601 -->|Depends on| n20
  n601 -->|Depends on| n138
  n601 -->|Depends on| n142
  n601 -->|Depends on| n625
  n601 -->|Depends on| n616
  n601 -->|Depends on| n727
  n601 -->|Depends on| n668
  n602 -->|Verifies| n601
  n602 -->|In| n30
  n602 -->|Depends on| n601
  n602 -->|Depends on| n21
  n602 -->|Depends on| n142
  n602 -->|Depends on| n625
  n602 -->|Depends on| n603
  n602 -->|Depends on| n727
  n602 -->|Depends on| n244
  n604 -->|Serves| n382
  n604 -->|Part of| n683
  n604 -->|Depends on| n682
  n604 -->|Depends on| n630
  n604 -->|Depends on| n668
  n605 -->|Serves| n382
  n606 -->|Serves| n382
  n607 -->|In| n26
  n608 -->|In| n13
  n609 -->|Serves| n382
  n610 -->|Checks| n616
  n610 -->|Run by| n129
  n610 -->|Signed by| n634
  n611 -->|Checks| n616
  n611 -->|Run by| n106
  n611 -->|Signed by| n634
  n611 -->|Verifies| n279
  n611 -->|Verifies| n281
  n611 -->|Verifies| n280
  n611 -->|Verifies| n306
  n611 -->|Verifies| n307
  n611 -->|Verifies| n308
  n611 -->|Verifies| n327
  n611 -->|Verifies| n312
  n611 -->|Verifies| n311
  n611 -->|Verifies| n325
  n612 -->|Chooses| n650
  n612 -->|Chooses| n649
  n612 -->|In| n13
  n612 -->|In| n26
  n612 -->|Serves| n382
  n613 -->|In| n13
  n613 -->|Serves| n382
  n614 -->|Signed by| n634
  n615 -->|Serves| n382
  n616 -->|Produced by| n31
  n617 -->|Serves| n382
  n618 -->|Serves| n382
  n619 -->|Its obligations| n618
  n619 -->|Its obligations| n628
  n619 -->|Its obligations| n605
  n619 -->|Its obligations| n609
  n619 -->|Its obligations| n606
  n619 -->|Its obligations| n617
  n619 -->|Its obligations| n615
  n622 -->|Checks| n620
  n622 -->|Run by| n640
  n622 -->|Signed by| n634
  n624 -->|Serves| n382
  n626 -->|Ships| n681
  n626 -->|Requires| n629
  n626 -->|Requires| n654
  n626 -->|Requires| n627
  n626 -->|Programs assembled for| n13
  n626 -->|Follows the policy| n636
  n627 -->|Signed by| n634
  n628 -->|Serves| n382
  n629 -->|Signed by| n634
  n629 -->|Verifies| n645
  n631 -->|Amends (not in force)| n630
  n632 -->|Amends (not in force)| n630
  n633 -->|Amends (not in force)| n630
  n633 -->|Replaces (not in force)| n632
  n635 -->|Serves| n382
  n635 -->|Applied by| n653
  n636 -->|Its obligations| n618
  n636 -->|Its obligations| n606
  n636 -->|Its obligations| n680
  n637 -->|Ships| n616
  n637 -->|Ships| n620
  n637 -->|Requires| n614
  n637 -->|Deployed by| n98
  n637 -->|Programs assembled for| n13
  n637 -->|Follows the policy| n619
  n638 -->|Serves| n382
  n638 -->|Applied by| n652
  n638 -->|Applied by| n673
  n638 -->|Applied by| n677
  n638 -->|Applied by| n679
  n639 -->|Verifies| n640
  n639 -->|Verifies| n624
  n639 -->|In| n30
  n639 -->|Depends on| n640
  n639 -->|Depends on| n620
  n639 -->|Depends on| n624
  n639 -->|Depends on| n668
  n639 -->|Depends on| n623
  n639 -->|Depends on| n244
  n640 -->|Serves| n382
  n640 -->|Part of| n683
  n640 -->|Depends on| n620
  n640 -->|Depends on| n240
  n640 -->|Depends on| n624
  n640 -->|Depends on| n621
  n640 -->|Depends on| n668
  n641 -->|Verifies| n650
  n641 -->|Verifies| n649
  n641 -->|Verifies| n652
  n641 -->|In| n30
  n641 -->|Depends on| n671
  n641 -->|Depends on| n678
  n641 -->|Depends on| n682
  n641 -->|Depends on| n630
  n641 -->|Depends on| n658
  n641 -->|Depends on| n138
  n641 -->|Depends on| n142
  n641 -->|Depends on| n328
  n641 -->|Depends on| n244
  n642 -->|Verifies| n648
  n642 -->|In| n30
  n642 -->|Depends on| n682
  n642 -->|Depends on| n630
  n642 -->|Depends on| n138
  n642 -->|Depends on| n244
  n643 -->|In| n13
  n643 -->|In| n30
  n643 -->|Serves| n382
  n645 -->|Depends on| n644
  n646 -->|Serves| n382
  n646 -->|Applied by| n643
  n646 -->|Applied by| n647
  n647 -->|Chooses| n648
  n647 -->|In| n13
  n647 -->|Serves| n382
  n648 -->|Serves| n382
  n648 -->|Depends on| n682
  n648 -->|Depends on| n630
  n648 -->|Depends on| n138
  n649 -->|Serves| n382
  n649 -->|Depends on| n138
  n649 -->|Depends on| n140
  n649 -->|Depends on| n142
  n649 -->|Depends on| n143
  n649 -->|Depends on| n328
  n649 -->|Depends on| n658
  n650 -->|Serves| n382
  n650 -->|Depends on| n682
  n650 -->|Depends on| n630
  n650 -->|Depends on| n138
  n650 -->|Depends on| n658
  n651 -->|Chooses| n650
  n651 -->|Chooses| n649
  n651 -->|Chooses| n652
  n651 -->|Chooses| n648
  n651 -->|In| n30
  n652 -->|Serves| n382
  n652 -->|Depends on| n671
  n652 -->|Depends on| n678
  n652 -->|Depends on| n658
  n652 -->|Depends on| n138
  n652 -->|Depends on| n142
  n653 -->|In| n13
  n653 -->|In| n26
  n654 -->|Signed by| n634
  n656 -->|Runs elsewhere| n626
  n656 -->|Its writer's settings| n655
  n657 -->|Serves| n382
  n657 -->|Part of| n683
  n657 -->|Depends on| n682
  n657 -->|Depends on| n630
  n657 -->|Depends on| n668
  n659 -->|Amends (not in force)| n658
  n660 -->|Amends (not in force)| n658
  n660 -->|Replaces (not in force)| n659
  n661 -->|Run by| n657
  n661 -->|Signed by| n634
  n663 -->|Requires| n661
  n663 -->|Deployed by| n604
  n663 -->|Programs assembled for| n13
  n663 -->|Follows the policy| n669
  n664 -->|In| n13
  n664 -->|In| n26
  n665 -->|Ships| n656
  n665 -->|Ships| n679
  n666 -->|In| n30
  n667 -->|In| n13
  n667 -->|In| n26
  n668 -->|Written in| n240
  n669 -->|Its obligations| n618
  n669 -->|Its obligations| n606
  n669 -->|Its obligations| n615
  n670 -->|Verifies| n657
  n670 -->|Verifies| n604
  n670 -->|In| n30
  n670 -->|Depends on| n657
  n670 -->|Depends on| n604
  n670 -->|Depends on| n682
  n670 -->|Depends on| n630
  n670 -->|Depends on| n662
  n670 -->|Depends on| n668
  n670 -->|Depends on| n244
  n672 -->|Its obligations| n606
  n673 -->|Chooses| n652
  n673 -->|In| n13
  n673 -->|Serves| n382
  n675 -->|Amends (not in force)| n674
  n676 -->|Amends (not in force)| n674
  n676 -->|Replaces (not in force)| n675
  n677 -->|Ships| n671
  n677 -->|Programs assembled for| n13
  n677 -->|Follows the policy| n672
  n679 -->|Runs elsewhere| n677
  n679 -->|Its writer's settings| n674
  n679 -->|Makes available, once shipped| n671
  n680 -->|Serves| n389
  n683 -->|Deployed in| n13
  n684 -->|Chooses| n645
  n684 -->|In| n13
  n684 -->|In| n26
  n685 -->|In| n13
  n685 -->|In| n30
  n685 -->|Serves| n382
  n686 -->|In| n13
  n686 -->|Serves| n382
  n687 -->|Serves| n382
  n687 -->|Depends on| n138
  n687 -->|Depends on| n688
  n687 -->|Depends on| n6
  n687 -->|Depends on| n18
  n687 -->|Depends on| n234
  n689 -->|In| n30
  n689 -->|Serves| n382
  n690 -->|In| n13
  n690 -->|Serves| n382
  n691 -->|In| n13
  n691 -->|Serves| n382
  n693 -->|Serves| n382
  n693 -->|Depends on| n142
  n694 -->|Serves| n382
  n694 -->|Depends on| n138
  n694 -->|Depends on| n699
  n694 -->|Depends on| n6
  n694 -->|Depends on| n18
  n694 -->|Depends on| n9
  n694 -->|Depends on| n174
  n695 -->|In| n30
  n695 -->|Serves| n382
  n696 -->|Serves| n382
  n696 -->|Depends on| n142
  n696 -->|Depends on| n187
  n696 -->|Depends on| n138
  n696 -->|Depends on| n6
  n696 -->|Depends on| n18
  n697 -->|Refines| n382
  n698 -->|Accepts| n697
  n706 -->|Serves| n382
  n706 -->|Depends on| n139
  n706 -->|Depends on| n237
  n710 -->|Written in| n240
  n711 -->|Serves| n382
  n711 -->|Applied by| n714
  n711 -->|Applied by| n27
  n712 -->|Serves| n382
  n712 -->|Applied by| n714
  n712 -->|Applied by| n706
  n712 -->|Applied by| n27
  n713 -->|In| n13
  n713 -->|In| n30
  n713 -->|Serves| n382
  n714 -->|Serves| n382
  n714 -->|Serves| n389
  n714 -->|Depends on| n27
  n714 -->|Depends on| n707
  n714 -->|Depends on| n710
  n714 -->|Depends on| n708
  n714 -->|Depends on| n709
  n714 -->|Depends on| n702
  n714 -->|Depends on| n6
  n714 -->|Depends on| n10
  n714 -->|Depends on| n23
  n714 -->|Depends on| n138
  n714 -->|Depends on| n18
  n714 -->|Depends on| n9
  n715 -->|Defined by| n718
  n715 -->|Read in| n721
  n715 -->|Depends on| n718
  n716 -->|Defined by| n718
  n716 -->|Read in| n721
  n716 -->|Depends on| n718
  n717 -->|Defined by| n718
  n717 -->|Read in| n721
  n717 -->|Depends on| n718
  n717 -->|Depends on| n721
  n719 -->|Defined by| n718
  n719 -->|Read in| n721
  n719 -->|Depends on| n718
  n719 -->|Depends on| n717
  n720 -->|Defined by| n718
  n720 -->|Read in| n721
  n720 -->|Depends on| n718
  n720 -->|Depends on| n724
  n720 -->|Depends on| n717
  n721 -->|Defined by| n718
  n721 -->|Read by| n714
  n721 -->|Uses| n253
  n722 -->|Serves| n382
  n722 -->|Depends on| n725
  n722 -->|Depends on| n718
  n722 -->|Depends on| n723
  n722 -->|Depends on| n237
  n726 -->|Serves| n382
  n726 -->|Depends on| n718
  n726 -->|Depends on| n724
  n726 -->|Depends on| n138
  n726 -->|Depends on| n716
  n726 -->|Depends on| n717
  n726 -->|Depends on| n719
  n726 -->|Depends on| n715
  n726 -->|Depends on| n720
  n726 -->|Depends on| n18
  n726 -->|Depends on| n19
  n726 -->|Depends on| n237
  n728 -->|Serves| n382
  n728 -->|Depends on| n135
  n728 -->|Depends on| n727
  n728 -->|Depends on| n141
  n728 -->|Depends on| n143
  n728 -->|Depends on| n18
  n728 -->|Depends on| n19
  n728 -->|Depends on| n237
  n23 -.->|Depends on| n25
  n24 -.->|Depends on| n19
  n705 -.->|Depends on| n707
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n584,n590,n631,n632,n633,n659,n660,n675,n676 stroke-dasharray:4 3
  style n631 opacity:0.5
  style n632 opacity:0.5
  style n633 opacity:0.5
  style n659 opacity:0.5
  style n660 opacity:0.5
  style n675 opacity:0.5
  style n676 opacity:0.5
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
