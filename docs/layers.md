# Layers

*The graph in force on 17 December 2026, ordered by distance to the goals.*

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
    n258["npm<br/><small>Package</small>"]:::neutral
    n259["npm's lockfile<br/><small>Standard</small>"]:::neutral
    n260["Audit of the packages<br/><small>Decision</small>"]:::neutral
    n261["The people of the repository<br/><small>Package</small>"]:::neutral
    n262["The signatures<br/><small>Package</small>"]:::neutral
    n263["The standard library<br/><small>Package</small>"]:::neutral
    n264["tsx<br/><small>Package</small>"]:::held
    n265["Grammar of TypeScript<br/><small>Package</small>"]:::held
    n266["TypeScript<br/><small>Package</small>"]:::held
    n267["TypeScript 7<br/><small>Package</small>"]:::held
    n268["Order of versions<br/><small>Function</small>"]:::held
    n269["web-tree-sitter<br/><small>Package</small>"]:::held
    n270["Grammar of YAML<br/><small>Package</small>"]:::held
  end
  subgraph page["Trame · The page"]
    n271["Bundle of the page<br/><small>Decision</small>"]:::neutral
    n272["How the engine makes a page<br/><small>Technical choice</small>"]:::held
    n273["The page's program<br/><small>Decision</small>"]:::neutral
    n274["The page is the library's<br/><small>Architecture decision</small>"]:::held
  end
  subgraph platform["Trame · Platform"]
    n275["One place for every engine<br/><small>Function</small>"]:::held
    n276["Amendments go in the sources<br/><small>Technical choice</small>"]:::held
    n277["Checked by TypeScript 7<br/><small>Implementation</small>"]:::held
    n278["Checked by TypeScript 6<br/><small>Implementation</small>"]:::neutral
    n279["The TypeScript compiler reads the declarations<br/><small>Technical choice</small>"]:::held
    n280["System files, for reading<br/><small>Implementation</small>"]:::held
    n281["Trees on disk<br/><small>Implementation</small>"]:::held
    n282["System files, for writing<br/><small>Implementation</small>"]:::held
    n283["Each origin its source<br/><small>Technical choice</small>"]:::held
    n284["Where the engine's own files are<br/><small>Decision</small>"]:::neutral
    n285["The engine's own files sit beside its code<br/><small>Technical choice</small>"]:::held
    n286["esbuild<br/><small>Implementation</small>"]:::unknown
    n287["esbuild bundles the page's program<br/><small>Technical choice</small>"]:::unknown
    n288["Example process<br/><small>Function</small>"]:::held
    n289["Example project<br/><small>Decision</small>"]:::neutral
    n290["Scenarios write in memory, over the disk<br/><small>Technical choice</small>"]:::held
    n291["Scenarios run in memory<br/><small>Technical choice</small>"]:::held
    n292["Amendments in place<br/><small>Implementation</small>"]:::held
    n293["Lines shown on an exit in test<br/><small>Decision</small>"]:::neutral
    n294["Packages by their local path<br/><small>Implementation</small>"]:::held
    n295["Packages from the local registry<br/><small>Implementation</small>"]:::held
    n296["Where the local registry is<br/><small>Decision</small>"]:::neutral
    n297["What the scenarios run is measured by V8<br/><small>Technical choice</small>"]:::held
    n298["What the scenarios run is measured by V8<br/><small>Architecture decision</small>"]:::held
    n299["Files in memory, over the disk<br/><small>Implementation</small>"]:::held
    n300["Temporary directories in memory<br/><small>Decision</small>"]:::neutral
    n301["Terminal in memory<br/><small>Function</small>"]:::held
    n302["Command line<br/><small>Implementation</small>"]:::held
    n303["SHA-256 hashes<br/><small>Implementation</small>"]:::held
    n304["On a machine, Node.js reads, writes and runs<br/><small>Technical choice</small>"]:::held
    n305["Node paths<br/><small>Implementation</small>"]:::held
    n306["NodePlatform<br/><small>Technical choice</small>"]:::held
    n307["Node process<br/><small>Implementation</small>"]:::held
    n308["Node programs<br/><small>Implementation</small>"]:::held
    n309["Node terminal<br/><small>Implementation</small>"]:::held
    n310["No installer in test<br/><small>Implementation</small>"]:::held
    n311["No registry in test<br/><small>Function</small>"]:::held
    n312["npm installs<br/><small>Implementation</small>"]:::held
    n313["npm on this machine<br/><small>Technical choice</small>"]:::unknown
    n314["npm's reports<br/><small>Implementation</small>"]:::held
    n315["The sources of the origins are chosen<br/><small>Architecture decision</small>"]:::held
    n316["The origins of the scenarios<br/><small>Technical choice</small>"]:::held
    n317["Packages by their origin<br/><small>Implementation</small>"]:::held
    n318["Each package comes from where its reference says<br/><small>Technical choice</small>"]:::held
    n319["A project reaches Trame from npm<br/><small>Architecture decision</small>"]:::unknown
    n320["Readings are kept on disk, by the code that reads<br/><small>Technical choice</small>"]:::held
    n321["Readings kept on disk<br/><small>Implementation</small>"]:::held
    n322["TypeScript compiler<br/><small>Implementation</small>"]:::held
    n323["Results kept in the process<br/><small>Implementation</small>"]:::held
    n324["A run is kept while what it reads is as it was<br/><small>Technical choice</small>"]:::held
    n325["Runs kept in the process<br/><small>Implementation</small>"]:::held
    n326["In the scenarios, runs are kept in the process<br/><small>Technical choice</small>"]:::held
    n327["On a machine, runs are kept on disk<br/><small>Technical choice</small>"]:::held
    n328["Runs kept on disk<br/><small>Implementation</small>"]:::held
    n329["Stopped clock<br/><small>Function</small>"]:::held
    n330["System clock<br/><small>Implementation</small>"]:::held
    n331["Day of the scenarios<br/><small>Decision</small>"]:::neutral
    n332["Time of the scenarios<br/><small>Decision</small>"]:::neutral
    n333["Trame's names on npm<br/><small>Technical choice</small>"]:::unknown
    n334["Trame's prelude<br/><small>Implementation</small>"]:::held
    n335["tree-sitter reads the bodies<br/><small>Technical choice</small>"]:::held
    n336["tsx loader<br/><small>Implementation</small>"]:::held
    n337["tsx runs TypeScript<br/><small>Technical choice</small>"]:::held
    n338["Types checked by TypeScript 7<br/><small>Technical choice</small>"]:::held
    n339["Runner of TypeScript<br/><small>Decision</small>"]:::neutral
    n340["V8's coverage<br/><small>Implementation</small>"]:::held
    n341["tree-sitter in WebAssembly<br/><small>Implementation</small>"]:::held
  end
  subgraph principles["Trame · Principles"]
    n342["Who acts is declared<br/><small>Architecture decision</small>"]:::held
    n343["An amendment sits beside the value it changes<br/><small>Architecture decision</small>"]:::held
    n344["A change to a node is a claim<br/><small>Architecture decision</small>"]:::held
    n345["Trame runs the commands libraries offer<br/><small>Architecture decision</small>"]:::unknown
    n346["The data a product carries is a dataset<br/><small>Architecture decision</small>"]:::held
    n347["A product is delivered by a node of the graph<br/><small>Architecture decision</small>"]:::held
    n348["The engine: a graph like any product's<br/><small>Architecture decision</small>"]:::held
    n349["The engine is a provider, for Trame too<br/><small>Architecture decision</small>"]:::unknown
    n350["Every choice is a strategy of its domain<br/><small>Architecture decision</small>"]:::held
    n351["A literal in a body is an error<br/><small>Architecture decision</small>"]:::held
    n352["Evidence is sealed as its project chooses<br/><small>Architecture decision</small>"]:::unknown
    n353["Generations: frozen engines<br/><small>Architecture decision</small>"]:::held
    n354["The graph is written in TypeScript<br/><small>Architecture decision</small>"]:::held
    n355["The graph: the description of a product<br/><small>Architecture decision</small>"]:::held
    n356["The source carries the history<br/><small>Architecture decision</small>"]:::held
    n357["A key is made of its parts<br/><small>Architecture decision</small>"]:::held
    n358["A library is a Trame project, imported by path<br/><small>Architecture decision</small>"]:::held
    n359["A library is imported by its name<br/><small>Architecture decision</small>"]:::held
    n360["Every question of the machine is an add-on<br/><small>Architecture decision</small>"]:::unknown
    n361["Code holds no hidden decision<br/><small>Architecture decision</small>"]:::held
    n362["The prelude and the compiler know no kind of node<br/><small>Architecture decision</small>"]:::held
    n363["A literal in a kind or a view is an error<br/><small>Architecture decision</small>"]:::held
    n364["One output for each reader<br/><small>Architecture decision</small>"]:::held
    n365["The traversal API is the only way to read the graph<br/><small>Architecture decision</small>"]:::held
    n366["A package is used by its name<br/><small>Architecture decision</small>"]:::held
    n367["What a command does is played in memory first<br/><small>Architecture decision</small>"]:::held
    n368["The prelude: the runtime of the language<br/><small>Architecture decision</small>"]:::held
    n369["A project chooses the parts it publishes<br/><small>Architecture decision</small>"]:::held
    n370["A reading is kept by the code that reads<br/><small>Architecture decision</small>"]:::held
    n371["A part of a value is removed by a removal<br/><small>Architecture decision</small>"]:::held
    n372["A rule's cases are measured<br/><small>Architecture decision</small>"]:::held
    n373["A run is kept while what it reads is as it was<br/><small>Architecture decision</small>"]:::held
    n374["A scenario decides for itself<br/><small>Architecture decision</small>"]:::held
    n375["Trame's SDLC runs with std's tooling<br/><small>Architecture decision</small>"]:::unknown
    n376["A version ships through the graph<br/><small>Architecture decision</small>"]:::held
    n377["A technology is chosen in one node<br/><small>Architecture decision</small>"]:::unknown
    n378["Trame builds Trame<br/><small>Architecture decision</small>"]:::held
    n379["Types checked by TypeScript 7<br/><small>Architecture decision</small>"]:::held
    n380["An undecided value blocks; it does not crash<br/><small>Architecture decision</small>"]:::held
    n381["Without evidence, a status is unknown<br/><small>Architecture decision</small>"]:::held
    n382["Kinds and views: the vocabulary, as reviewed files<br/><small>Architecture decision</small>"]:::held
    n383["The words are in catalogs<br/><small>Architecture decision</small>"]:::held
  end
  subgraph product["Trame · Product"]
    n384["Candidate dates<br/><small>Decision</small>"]:::neutral
    n385["Claim sets<br/><small>Decision</small>"]:::neutral
    n386["A specification that runs<br/><small>Goal</small>"]:::neutral
    n387["A technology is changed in one node<br/><small>Goal</small>"]:::neutral
    n388["Nodes drawn per kind<br/><small>Decision</small>"]:::neutral
    n389["Owners drawn at random<br/><small>Decision</small>"]:::neutral
    n390["Values drawn by the laws<br/><small>Decision</small>"]:::neutral
    n391["Sort problems by severity<br/><small>Requirement</small>"]:::held
    n392["Criteria of the sort by severity<br/><small>Acceptance criteria</small>"]:::held
    n393["A single source of truth<br/><small>Goal</small>"]:::neutral
    n394["Every choice is a strategy of its domain<br/><small>Goal</small>"]:::neutral
    n395["Values drawn by the laws of a structure<br/><small>Decision</small>"]:::neutral
    n396["What is generic is written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Trame · Releases"]
    n397["Generation 1<br/><small>Release</small>"]:::neutral
    n398["Generation 10<br/><small>Release</small>"]:::neutral
    n399["Generation 100<br/><small>Release</small>"]:::neutral
    n400["Generation 101<br/><small>Release</small>"]:::neutral
    n401["Generation 102<br/><small>Release</small>"]:::neutral
    n402["Generation 103<br/><small>Release</small>"]:::neutral
    n403["Generation 104<br/><small>Release</small>"]:::neutral
    n404["Generation 105<br/><small>Release</small>"]:::neutral
    n405["Generation 106<br/><small>Release</small>"]:::neutral
    n406["Generation 107<br/><small>Release</small>"]:::neutral
    n407["Generation 108<br/><small>Release</small>"]:::neutral
    n408["Generation 109<br/><small>Release</small>"]:::neutral
    n409["Generation 11<br/><small>Release</small>"]:::neutral
    n410["Generation 110<br/><small>Release</small>"]:::neutral
    n411["Generation 111<br/><small>Release</small>"]:::neutral
    n412["Generation 112<br/><small>Release</small>"]:::neutral
    n413["Generation 113<br/><small>Release</small>"]:::neutral
    n414["Generation 114<br/><small>Release</small>"]:::neutral
    n415["Generation 115<br/><small>Release</small>"]:::neutral
    n416["Generation 116<br/><small>Release</small>"]:::neutral
    n417["Generation 117<br/><small>Release</small>"]:::neutral
    n418["Generation 118<br/><small>Release</small>"]:::neutral
    n419["Generation 119<br/><small>Release</small>"]:::neutral
    n420["Generation 12<br/><small>Release</small>"]:::neutral
    n421["Generation 120<br/><small>Release</small>"]:::neutral
    n422["Generation 121<br/><small>Release</small>"]:::neutral
    n423["Generation 122<br/><small>Release</small>"]:::neutral
    n424["Generation 123<br/><small>Release</small>"]:::neutral
    n425["Generation 124<br/><small>Release</small>"]:::neutral
    n426["Generation 125<br/><small>Release</small>"]:::neutral
    n427["Generation 126<br/><small>Release</small>"]:::neutral
    n428["Generation 127<br/><small>Release</small>"]:::neutral
    n429["Generation 128<br/><small>Release</small>"]:::neutral
    n430["Generation 129<br/><small>Release</small>"]:::neutral
    n431["Generation 13<br/><small>Release</small>"]:::neutral
    n432["Generation 130<br/><small>Release</small>"]:::neutral
    n433["Generation 131<br/><small>Release</small>"]:::neutral
    n434["Generation 132<br/><small>Release</small>"]:::neutral
    n435["Generation 133<br/><small>Release</small>"]:::neutral
    n436["Generation 134<br/><small>Release</small>"]:::neutral
    n437["Generation 135<br/><small>Release</small>"]:::neutral
    n438["Generation 136<br/><small>Release</small>"]:::neutral
    n439["Generation 137<br/><small>Release</small>"]:::neutral
    n440["Generation 138<br/><small>Release</small>"]:::neutral
    n441["Generation 139<br/><small>Release</small>"]:::neutral
    n442["Generation 14<br/><small>Release</small>"]:::neutral
    n443["Generation 140<br/><small>Release</small>"]:::neutral
    n444["Generation 141<br/><small>Release</small>"]:::neutral
    n445["Generation 142<br/><small>Release</small>"]:::neutral
    n446["Generation 143<br/><small>Release</small>"]:::neutral
    n447["Generation 144<br/><small>Release</small>"]:::neutral
    n448["Generation 145<br/><small>Release</small>"]:::neutral
    n449["Generation 146<br/><small>Release</small>"]:::neutral
    n450["Generation 147<br/><small>Release</small>"]:::neutral
    n451["Generation 148<br/><small>Release</small>"]:::neutral
    n452["Generation 149<br/><small>Release</small>"]:::neutral
    n453["Generation 15<br/><small>Release</small>"]:::neutral
    n454["Generation 150<br/><small>Release</small>"]:::neutral
    n455["Generation 151<br/><small>Release</small>"]:::neutral
    n456["Generation 152<br/><small>Release</small>"]:::neutral
    n457["Generation 153<br/><small>Release</small>"]:::neutral
    n458["Generation 154<br/><small>Release</small>"]:::neutral
    n459["Generation 155<br/><small>Release</small>"]:::neutral
    n460["Generation 156<br/><small>Release</small>"]:::neutral
    n461["Generation 157<br/><small>Release</small>"]:::neutral
    n462["Generation 158<br/><small>Release</small>"]:::neutral
    n463["Generation 159<br/><small>Release</small>"]:::neutral
    n464["Generation 16<br/><small>Release</small>"]:::neutral
    n465["Generation 160<br/><small>Release</small>"]:::neutral
    n466["Generation 161<br/><small>Release</small>"]:::neutral
    n467["Generation 162<br/><small>Release</small>"]:::neutral
    n468["Generation 163<br/><small>Release</small>"]:::neutral
    n469["Generation 164<br/><small>Release</small>"]:::neutral
    n470["Generation 165<br/><small>Release</small>"]:::neutral
    n471["Generation 166<br/><small>Release</small>"]:::neutral
    n472["Generation 167<br/><small>Release</small>"]:::neutral
    n473["Generation 168<br/><small>Release</small>"]:::neutral
    n474["Generation 169<br/><small>Release</small>"]:::neutral
    n475["Generation 17<br/><small>Release</small>"]:::neutral
    n476["Generation 170<br/><small>Release</small>"]:::neutral
    n477["Generation 171<br/><small>Release</small>"]:::neutral
    n478["Generation 172<br/><small>Release</small>"]:::neutral
    n479["Generation 173<br/><small>Release</small>"]:::neutral
    n480["Generation 18<br/><small>Release</small>"]:::neutral
    n481["Generation 19<br/><small>Release</small>"]:::neutral
    n482["Generation 2<br/><small>Release</small>"]:::neutral
    n483["Generation 20<br/><small>Release</small>"]:::neutral
    n484["Generation 21<br/><small>Release</small>"]:::neutral
    n485["Generation 22<br/><small>Release</small>"]:::neutral
    n486["Generation 23<br/><small>Release</small>"]:::neutral
    n487["Generation 24<br/><small>Release</small>"]:::neutral
    n488["Generation 25<br/><small>Release</small>"]:::neutral
    n489["Generation 26<br/><small>Release</small>"]:::neutral
    n490["Generation 27<br/><small>Release</small>"]:::neutral
    n491["Generation 28<br/><small>Release</small>"]:::neutral
    n492["Generation 29<br/><small>Release</small>"]:::neutral
    n493["Generation 3<br/><small>Release</small>"]:::neutral
    n494["Generation 30<br/><small>Release</small>"]:::neutral
    n495["Generation 31<br/><small>Release</small>"]:::neutral
    n496["Generation 32<br/><small>Release</small>"]:::neutral
    n497["Generation 33<br/><small>Release</small>"]:::neutral
    n498["Generation 34<br/><small>Release</small>"]:::neutral
    n499["Generation 35<br/><small>Release</small>"]:::neutral
    n500["Generation 36<br/><small>Release</small>"]:::neutral
    n501["Generation 37<br/><small>Release</small>"]:::neutral
    n502["Generation 38<br/><small>Release</small>"]:::neutral
    n503["Generation 39<br/><small>Release</small>"]:::neutral
    n504["Generation 4<br/><small>Release</small>"]:::neutral
    n505["Generation 40<br/><small>Release</small>"]:::neutral
    n506["Generation 41<br/><small>Release</small>"]:::neutral
    n507["Generation 42<br/><small>Release</small>"]:::neutral
    n508["Generation 43<br/><small>Release</small>"]:::neutral
    n509["Generation 44<br/><small>Release</small>"]:::neutral
    n510["Generation 45<br/><small>Release</small>"]:::neutral
    n511["Generation 46<br/><small>Release</small>"]:::neutral
    n512["Generation 47<br/><small>Release</small>"]:::neutral
    n513["Generation 48<br/><small>Release</small>"]:::neutral
    n514["Generation 49<br/><small>Release</small>"]:::neutral
    n515["Generation 5<br/><small>Release</small>"]:::neutral
    n516["Generation 50<br/><small>Release</small>"]:::neutral
    n517["Generation 51<br/><small>Release</small>"]:::neutral
    n518["Generation 52<br/><small>Release</small>"]:::neutral
    n519["Generation 53<br/><small>Release</small>"]:::neutral
    n520["Generation 54<br/><small>Release</small>"]:::neutral
    n521["Generation 55<br/><small>Release</small>"]:::neutral
    n522["Generation 56<br/><small>Release</small>"]:::neutral
    n523["Generation 57<br/><small>Release</small>"]:::neutral
    n524["Generation 58<br/><small>Release</small>"]:::neutral
    n525["Generation 59<br/><small>Release</small>"]:::neutral
    n526["Generation 6<br/><small>Release</small>"]:::neutral
    n527["Generation 60<br/><small>Release</small>"]:::neutral
    n528["Generation 61<br/><small>Release</small>"]:::neutral
    n529["Generation 62<br/><small>Release</small>"]:::neutral
    n530["Generation 63<br/><small>Release</small>"]:::neutral
    n531["Generation 64<br/><small>Release</small>"]:::neutral
    n532["Generation 65<br/><small>Release</small>"]:::neutral
    n533["Generation 66<br/><small>Release</small>"]:::neutral
    n534["Generation 67<br/><small>Release</small>"]:::neutral
    n535["Generation 68<br/><small>Release</small>"]:::neutral
    n536["Generation 69<br/><small>Release</small>"]:::neutral
    n537["Generation 7<br/><small>Release</small>"]:::neutral
    n538["Generation 70<br/><small>Release</small>"]:::neutral
    n539["Generation 71<br/><small>Release</small>"]:::neutral
    n540["Generation 72<br/><small>Release</small>"]:::neutral
    n541["Generation 73<br/><small>Release</small>"]:::neutral
    n542["Generation 74<br/><small>Release</small>"]:::neutral
    n543["Generation 75<br/><small>Release</small>"]:::neutral
    n544["Generation 76<br/><small>Release</small>"]:::neutral
    n545["Generation 77<br/><small>Release</small>"]:::neutral
    n546["Generation 78<br/><small>Release</small>"]:::neutral
    n547["Generation 79<br/><small>Release</small>"]:::neutral
    n548["Generation 8<br/><small>Release</small>"]:::neutral
    n549["Generation 80<br/><small>Release</small>"]:::neutral
    n550["Generation 81<br/><small>Release</small>"]:::neutral
    n551["Generation 82<br/><small>Release</small>"]:::neutral
    n552["Generation 83<br/><small>Release</small>"]:::neutral
    n553["Generation 84<br/><small>Release</small>"]:::neutral
    n554["Generation 85<br/><small>Release</small>"]:::neutral
    n555["Generation 86<br/><small>Release</small>"]:::neutral
    n556["Generation 87<br/><small>Release</small>"]:::neutral
    n557["Generation 88<br/><small>Release</small>"]:::neutral
    n558["Generation 89<br/><small>Release</small>"]:::neutral
    n559["Generation 9<br/><small>Release</small>"]:::neutral
    n560["Generation 90<br/><small>Release</small>"]:::neutral
    n561["Generation 91<br/><small>Release</small>"]:::neutral
    n562["Generation 92<br/><small>Release</small>"]:::neutral
    n563["Generation 93<br/><small>Release</small>"]:::neutral
    n564["Generation 94<br/><small>Release</small>"]:::neutral
    n565["Generation 95<br/><small>Release</small>"]:::neutral
    n566["Generation 96<br/><small>Release</small>"]:::neutral
    n567["Generation 97<br/><small>Release</small>"]:::neutral
    n568["Generation 98<br/><small>Release</small>"]:::neutral
    n569["Generation 99<br/><small>Release</small>"]:::neutral
  end
  subgraph rendering["Trame · Rendering"]
    n570["The formats of a command's documents<br/><small>Technical choice</small>"]:::held
    n571["Documents in Markdown<br/><small>Technical choice</small>"]:::held
    n572["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n573["Kinds and views say what; renderers say how<br/><small>Architecture decision</small>"]:::held
    n574["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n575["The page in HTML<br/><small>Technical choice</small>"]:::held
    n576["Trame's documents, rendered by the library of documents<br/><small>Architecture decision</small>"]:::held
    n577["Figures in the terminal, as text<br/><small>Technical choice</small>"]:::held
    n578["The terminal in plain text<br/><small>Technical choice</small>"]:::held
  end
  subgraph scenarios["Trame · Scenarios"]
    n579["Add-ons, in the order chosen<br/><small>Scenario</small>"]:::held
    n580["What an audience asks is written before the body<br/><small>Scenario</small>"]:::held
    n581["An entry point for callers to identify, in the example<br/><small>Decision</small>"]:::neutral
    n582["A body amended runs amended<br/><small>Scenario</small>"]:::held
    n583["A day an amendment of a body is in force<br/><small>Decision</small>"]:::neutral
    n584["Each branch classed by what decides it<br/><small>Scenario</small>"]:::held
    n585["Branches to class<br/><small>Decision</small>"]:::neutral
    n586["The described engine compiles the example<br/><small>Scenario</small>"]:::held
    n587["V8 counts each way<br/><small>Scenario</small>"]:::held
    n588["The documents write in the decided language<br/><small>Scenario</small>"]:::held
    n589["How the documents write what they show, checked<br/><small>Decision</small>"]:::neutral
    n590["EngineReckons<br/><small>Scenario</small>"]:::held
    n591["Shape of the example<br/><small>Decision</small>"]:::neutral
    n592["C7: the example plays signing in and being admitted (SignedInDrivers), the rules that guard a reservation<br/><small>Amendment</small>"]:::neutral
    n593["Expected differences on the example<br/><small>Decision</small>"]:::neutral
    n594["The names the sample add-ons give, and the order a choice gives them in: the second first.<br/><small>Decision</small>"]:::neutral
    n595["The first sample add-on<br/><small>Function</small>"]:::held
    n596["The graph as before<br/><small>Scenario</small>"]:::held
    n597["An entry point guarded by rules, in the example<br/><small>Decision</small>"]:::neutral
    n598["C7, the end: the example's support cancels only up to the agent's limit, a third rule that guards (AboveTheirLimit)<br/><small>Amendment</small>"]:::neutral
    n599["The rules that guard an entry point are built with it<br/><small>Scenario</small>"]:::held
    n600["What the scenario of the judgment answers<br/><small>Decision</small>"]:::neutral
    n601["A project judges harder, never softer<br/><small>Scenario</small>"]:::held
    n602["The laws of the kinds hold<br/><small>Scenario</small>"]:::held
    n603["What the engine's reckoning is checked with<br/><small>Decision</small>"]:::neutral
    n604["A sample extension point<br/><small>Port</small>"]:::neutral
    n605["The sample add-ons, second first<br/><small>Technical choice</small>"]:::held
    n606["The second sample add-on<br/><small>Function</small>"]:::held
    n607["A file with a type error<br/><small>Decision</small>"]:::neutral
    n608["TypeScript 7 checks as TypeScript 6 does<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["Trame · SDLC"]
    n609["Advance<br/><small>Entry point</small>"]:::held
    n610["A generation advanced in one command<br/><small>Scenario</small>"]:::held
    n611["Who advances, and what changes<br/><small>Decision</small>"]:::neutral
    n612["Set the repository's settings<br/><small>Entry point</small>"]:::held
    n613["The decisions of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n614["The rules of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n615["GitHub merges once it holds, asked in a session<br/><small>Technical choice</small>"]:::unknown
    n616["GitHub merges once it holds, asked by its command line<br/><small>Technical choice</small>"]:::unknown
    n617["The candidate is checked by programs<br/><small>Obligation</small>"]:::neutral
    n618["The candidate plays the laws<br/><small>Check</small>"]:::held
    n619["The candidate runs on the machine<br/><small>Check</small>"]:::held
    n620["The commands Trame takes from std<br/><small>Technical choice</small>"]:::held
    n621["The commands Trame takes from libs/commands<br/><small>Technical choice</small>"]:::unknown
    n622["What the scenarios run is measured<br/><small>Check</small>"]:::held
    n623["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n624["The candidate engine<br/><small>Artefact</small>"]:::held
    n625["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n626["The engine is verified<br/><small>Obligation</small>"]:::neutral
    n627["How a generation is made<br/><small>Policy</small>"]:::neutral
    n628["The language's generations, on npm<br/><small>Implementation</small>"]:::unknown
    n629["Trame's generations published from a machine<br/><small>Technical choice</small>"]:::unknown
    n630["The graph page<br/><small>Artefact</small>"]:::held
    n631["How the graph page is opened<br/><small>Decision</small>"]:::neutral
    n632["The graph page opens<br/><small>Check</small>"]:::held
    n633["What the scenario of the graph page shows<br/><small>Decision</small>"]:::neutral
    n634["What the graph page is asked<br/><small>Function</small>"]:::held
    n635["How a generation advances<br/><small>Decision</small>"]:::neutral
    n636["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n637["The keys our people declare are those GitHub publishes<br/><small>Check</small>"]:::unknown
    n638["The language serves what it says<br/><small>Obligation</small>"]:::neutral
    n639["The machine has what Trame needs<br/><small>Check</small>"]:::unknown
    n640["How the repository merges into main<br/><small>Decision</small>"]:::neutral
    n641["D2, decided on 4 and 5 December: the repository's site is published on GitHub Pages by its workflow (SiteWorkflow)<br/><small>Amendment</small>"]:::neutral
    n642["C7: libs/access is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n643["C4: libs/signatures is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n644["Trame's maintainers<br/><small>Role</small>"]:::neutral
    n645["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n646["How a change merges<br/><small>Policy</small>"]:::neutral
    n647["The next generation<br/><small>Shipment</small>"]:::held
    n648["How a generation is published on npm<br/><small>Decision</small>"]:::neutral
    n649["The npm workflow<br/><small>Artefact</small>"]:::held
    n650["One site, made from the graphs<br/><small>Architecture decision</small>"]:::unknown
    n651["On npm<br/><small>Shipment</small>"]:::unknown
    n652["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
    n653["Open the graph page<br/><small>Entry point</small>"]:::held
    n654["Trame's settings, as std's commands read them<br/><small>Scenario</small>"]:::held
    n655["Trame's history is read on GitHub<br/><small>Scenario</small>"]:::held
    n656["Trame's history, on GitHub<br/><small>Technical choice</small>"]:::held
    n657["The machines Trame runs on<br/><small>Decision</small>"]:::neutral
    n658["What the machine runs, for Trame<br/><small>Function</small>"]:::unknown
    n659["Trame's page carries its day, and links to its history<br/><small>Architecture decision</small>"]:::held
    n660["Where Trame is, on the machine<br/><small>Technical choice</small>"]:::held
    n661["Where Trame is on GitHub<br/><small>Function</small>"]:::held
    n662["How a version is carried across Trame's repository<br/><small>Function</small>"]:::held
    n663["How Trame's pull requests are opened<br/><small>Function</small>"]:::held
    n664["Trame's settings in the scenarios<br/><small>Technical choice</small>"]:::held
    n665["How Trame's site is made<br/><small>Function</small>"]:::held
    n666["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n667["trame plan runs in the engine<br/><small>Check</small>"]:::unknown
    n668["The repository brought onto npm by one command<br/><small>Architecture decision</small>"]:::unknown
    n669["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n670["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n671["Read the repository's settings<br/><small>Entry point</small>"]:::held
    n672["The repository's projects<br/><small>Decision</small>"]:::neutral
    n673["C7: libs/access is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n674["C4: libs/signatures is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n675["Trame in public: libs/npm is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n676["The repository is read from GitHub<br/><small>Check</small>"]:::unknown
    n677["The repository left by hand, in the scenario<br/><small>Decision</small>"]:::neutral
    n678["The repository as decided<br/><small>Shipment</small>"]:::unknown
    n679["The repository's work on a machine<br/><small>Technical choice</small>"]:::unknown
    n680["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n681["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n682["The SDLC on the machine<br/><small>Technical choice</small>"]:::unknown
    n683["What the programs of Trame's SDLC say<br/><small>Message catalog</small>"]:::neutral
    n684["How the repository is set<br/><small>Policy</small>"]:::neutral
    n685["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
    n686["The repository's site<br/><small>Artefact</small>"]:::unknown
    n687["The way of the site<br/><small>Policy</small>"]:::neutral
    n688["The site Trame takes from std<br/><small>Technical choice</small>"]:::held
    n689["When the site is made on GitHub<br/><small>Decision</small>"]:::neutral
    n690["C7: libs/access is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n691["C4: libs/signatures is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n692["The site on GitHub Pages<br/><small>Shipment</small>"]:::unknown
    n693["What the repository's site holds<br/><small>Decision</small>"]:::neutral
    n694["The site's workflow<br/><small>Artefact</small>"]:::held
    n695["What it states, published<br/><small>Obligation</small>"]:::neutral
    n696["The engine<br/><small>Artefact</small>"]:::unknown
    n697["The engine on npm<br/><small>Architecture decision</small>"]:::unknown
    n698["Trame's repository<br/><small>Decision</small>"]:::neutral
    n699["Trame's SDLC<br/><small>Component</small>"]:::neutral
    n700["What the machine must also have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph shipping["Trame · Shipping"]
    n701["Every way, checked<br/><small>Technical choice</small>"]:::held
    n702["The key git signs with<br/><small>Technical choice</small>"]:::held
    n703["A measure recorded<br/><small>Function</small>"]:::held
    n704["Where measures are kept<br/><small>Decision</small>"]:::neutral
    n705["No key, in the scenarios<br/><small>Technical choice</small>"]:::held
    n706["Our keys, read on GitHub<br/><small>Technical choice</small>"]:::unknown
    n707["Trame's ways of sealing<br/><small>Technical choice</small>"]:::held
    n708["The fingerprint of a program<br/><small>Decision</small>"]:::neutral
    n709["Who a program is given<br/><small>Function</small>"]:::held
    n710["Evidence of the SDLC<br/><small>Function</small>"]:::held
    n711["The ways of sealing, in the scenarios<br/><small>Technical choice</small>"]:::held
    n712["The plan of a run elsewhere<br/><small>Function</small>"]:::held
    n713["Ship only what holds<br/><small>Requirement</small>"]:::held
    n714["Criteria of shipping only what holds<br/><small>Acceptance criteria</small>"]:::held
    n715["Where the SDLC's evidence is kept<br/><small>Decision</small>"]:::neutral
  end
  subgraph standards["Trame · Standards"]
    n716["The inspector protocol<br/><small>Standard</small>"]:::neutral
    n717["Source maps<br/><small>Standard</small>"]:::neutral
    n718["tree-sitter API<br/><small>Standard</small>"]:::neutral
    n719["TypeScript compiler API<br/><small>Standard</small>"]:::neutral
  end
  subgraph syntax["Trame · Syntax"]
    n720["What the engine's analyses answer<br/><small>Decision</small>"]:::neutral
    n721["What a check answered by a query reads<br/><small>Decision</small>"]:::neutral
    n722["Checks of a body<br/><small>Function</small>"]:::held
    n723["Captures<br/><small>Standard</small>"]:::neutral
    n724["Categories of literals<br/><small>Decision</small>"]:::neutral
    n725["How a literal is shown<br/><small>Decision</small>"]:::neutral
    n726["Roles of a literal<br/><small>Message catalog</small>"]:::neutral
    n727["tree-sitter says what it keeps aside<br/><small>Architecture decision</small>"]:::held
    n728["Every language is read alike, with tree-sitter<br/><small>Architecture decision</small>"]:::held
    n729["std's languages, read by the engine<br/><small>Technical choice</small>"]:::held
    n730["Syntax reader<br/><small>Function</small>"]:::held
  end
  subgraph terraform["Trame · Terraform"]
    n731["Attribute<br/><small>Syntax element</small>"]:::held
    n732["Comment<br/><small>Syntax element</small>"]:::held
    n733["Text<br/><small>Syntax element</small>"]:::held
    n734["HCL<br/><small>Standard</small>"]:::neutral
    n735["Value<br/><small>Syntax element</small>"]:::held
    n736["Module call<br/><small>Syntax element</small>"]:::held
    n737["Terraform<br/><small>Language</small>"]:::held
    n738["Checks of a Terraform module<br/><small>Function</small>"]:::held
    n739["What Terraform's resources may do<br/><small>Decision</small>"]:::neutral
    n740["Terraform modules<br/><small>Standard</small>"]:::neutral
    n741["Terraform's types<br/><small>Standard</small>"]:::neutral
    n742["Terraform writer<br/><small>Function</small>"]:::held
  end
  subgraph typescript["Trame · TypeScript"]
    n743["Names of a program<br/><small>Decision</small>"]:::neutral
    n744["TypeScript writer<br/><small>Function</small>"]:::held
  end
  n31 -->|Deployed in| n13
  n31 -->|Deployed in| n30
  n31 -->|Depends on| n5
  n35 -->|Serves| n394
  n35 -->|Depends on| n44
  n35 -->|Depends on| n37
  n35 -->|Depends on| n39
  n38 -->|Serves| n394
  n38 -->|Applied by| n39
  n38 -->|Applied by| n35
  n40 -->|Serves| n394
  n40 -->|Applied by| n36
  n40 -->|Applied by| n44
  n40 -->|Applied by| n37
  n40 -->|Applied by| n35
  n41 -->|Serves| n386
  n41 -->|Depends on| n42
  n45 -->|Serves| n386
  n45 -->|Applied by| n46
  n46 -->|In| n1
  n46 -->|Serves| n387
  n47 -->|Verifies| n121
  n47 -->|Verifies| n108
  n47 -->|In| n30
  n47 -->|Depends on| n121
  n47 -->|Depends on| n34
  n47 -->|Depends on| n20
  n47 -->|Depends on| n18
  n47 -->|Depends on| n138
  n47 -->|Depends on| n715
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
  n54 -->|Verifies| n730
  n54 -->|Verifies| n722
  n54 -->|Verifies| n341
  n54 -->|In| n30
  n54 -->|Depends on| n730
  n54 -->|Depends on| n722
  n54 -->|Depends on| n55
  n54 -->|Depends on| n237
  n54 -->|Depends on| n244
  n57 -->|Verifies| n302
  n57 -->|Verifies| n301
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
  n58 -->|Verifies| n744
  n58 -->|Verifies| n742
  n58 -->|Verifies| n205
  n58 -->|Verifies| n329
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
  n61 -->|Verifies| n325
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
  n63 -->|Verifies| n710
  n63 -->|In| n30
  n63 -->|Depends on| n107
  n63 -->|Depends on| n710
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
  n64 -->|Depends on| n715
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
  n67 -->|Depends on| n710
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
  n70 -->|Verifies| n295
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
  n70 -->|Depends on| n715
  n71 -->|Verifies| n131
  n71 -->|Verifies| n317
  n71 -->|Verifies| n294
  n71 -->|Verifies| n310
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
  n72 -->|Verifies| n703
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
  n72 -->|Depends on| n704
  n72 -->|Depends on| n142
  n72 -->|Depends on| n73
  n72 -->|Depends on| n244
  n74 -->|Verifies| n103
  n74 -->|Verifies| n311
  n74 -->|In| n30
  n74 -->|Depends on| n103
  n74 -->|Depends on| n21
  n74 -->|Depends on| n34
  n74 -->|Depends on| n29
  n74 -->|Depends on| n90
  n74 -->|Depends on| n142
  n74 -->|Depends on| n244
  n74 -->|Depends on| n260
  n75 -->|Verifies| n130
  n75 -->|Verifies| n317
  n75 -->|Verifies| n294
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
  n81 -->|Verifies| n709
  n81 -->|In| n30
  n81 -->|Depends on| n709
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
  n87 -->|Verifies| n295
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
  n91 -->|Verifies| n710
  n91 -->|Verifies| n109
  n91 -->|Verifies| n191
  n91 -->|Verifies| n712
  n91 -->|Verifies| n303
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
  n91 -->|Depends on| n715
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
  n92 -->|Depends on| n715
  n92 -->|Depends on| n90
  n92 -->|Depends on| n84
  n92 -->|Depends on| n142
  n92 -->|Depends on| n244
  n93 -->|Verifies| n738
  n93 -->|In| n30
  n93 -->|Depends on| n730
  n93 -->|Depends on| n737
  n93 -->|Depends on| n738
  n93 -->|Depends on| n94
  n93 -->|Depends on| n244
  n95 -->|Verifies| n99
  n95 -->|Verifies| n100
  n95 -->|Verifies| n292
  n95 -->|In| n30
  n95 -->|Depends on| n99
  n95 -->|Depends on| n34
  n95 -->|Depends on| n20
  n95 -->|Depends on| n18
  n95 -->|Depends on| n142
  n95 -->|Depends on| n52
  n95 -->|Depends on| n244
  n97 -->|Serves| n386
  n97 -->|Depends on| n197
  n97 -->|Depends on| n234
  n98 -->|Serves| n386
  n98 -->|Part of| n31
  n98 -->|Depends on| n116
  n98 -->|Depends on| n172
  n98 -->|Depends on| n142
  n98 -->|Depends on| n138
  n98 -->|Depends on| n200
  n98 -->|Depends on| n198
  n98 -->|Depends on| n289
  n98 -->|Depends on| n331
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
  n98 -->|Depends on| n205
  n98 -->|Depends on| n140
  n99 -->|Serves| n393
  n99 -->|Part of| n31
  n99 -->|Depends on| n116
  n99 -->|Depends on| n100
  n99 -->|Depends on| n0
  n99 -->|Depends on| n28
  n99 -->|Depends on| n234
  n100 -->|Serves| n393
  n100 -->|Depends on| n116
  n100 -->|Depends on| n183
  n100 -->|Depends on| n19
  n100 -->|Depends on| n189
  n100 -->|Depends on| n187
  n100 -->|Depends on| n138
  n100 -->|Depends on| n18
  n100 -->|Depends on| n234
  n100 -->|Depends on| n132
  n101 -->|Serves| n386
  n101 -->|Part of| n31
  n101 -->|Depends on| n116
  n101 -->|Depends on| n102
  n101 -->|Depends on| n8
  n101 -->|Depends on| n18
  n101 -->|Depends on| n28
  n101 -->|Depends on| n234
  n102 -->|Serves| n386
  n102 -->|Depends on| n116
  n102 -->|Depends on| n166
  n102 -->|Depends on| n234
  n103 -->|Serves| n393
  n103 -->|Part of| n31
  n103 -->|Depends on| n116
  n103 -->|Depends on| n17
  n103 -->|Depends on| n260
  n103 -->|Depends on| n138
  n103 -->|Depends on| n6
  n103 -->|Depends on| n8
  n103 -->|Depends on| n18
  n103 -->|Depends on| n268
  n103 -->|Depends on| n28
  n103 -->|Depends on| n234
  n104 -->|Serves| n386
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
  n105 -->|Serves| n386
  n105 -->|Part of| n31
  n105 -->|Depends on| n116
  n105 -->|Depends on| n166
  n105 -->|Depends on| n102
  n105 -->|Depends on| n2
  n105 -->|Depends on| n148
  n105 -->|Depends on| n271
  n105 -->|Depends on| n147
  n105 -->|Depends on| n6
  n105 -->|Depends on| n8
  n105 -->|Depends on| n18
  n105 -->|Depends on| n28
  n105 -->|Depends on| n234
  n106 -->|Serves| n386
  n106 -->|Part of| n31
  n106 -->|Depends on| n116
  n106 -->|Depends on| n152
  n106 -->|Depends on| n28
  n106 -->|Depends on| n234
  n106 -->|Depends on| n97
  n107 -->|Serves| n713
  n107 -->|Depends on| n710
  n107 -->|Depends on| n6
  n107 -->|Depends on| n18
  n107 -->|Depends on| n234
  n108 -->|Serves| n713
  n108 -->|Depends on| n142
  n108 -->|Depends on| n710
  n108 -->|Depends on| n234
  n109 -->|Serves| n386
  n109 -->|Depends on| n97
  n109 -->|Depends on| n234
  n110 -->|Serves| n386
  n110 -->|Depends on| n33
  n111 -->|Serves| n386
  n111 -->|Part of| n31
  n111 -->|Depends on| n116
  n111 -->|Depends on| n110
  n111 -->|Depends on| n6
  n111 -->|Depends on| n8
  n111 -->|Depends on| n18
  n111 -->|Depends on| n28
  n111 -->|Depends on| n142
  n111 -->|Depends on| n234
  n112 -->|Serves| n386
  n112 -->|Part of| n31
  n112 -->|Depends on| n116
  n112 -->|Depends on| n118
  n112 -->|Depends on| n195
  n112 -->|Depends on| n28
  n112 -->|Depends on| n234
  n113 -->|Serves| n393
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
  n114 -->|Serves| n386
  n114 -->|Part of| n31
  n114 -->|Depends on| n116
  n114 -->|Depends on| n4
  n114 -->|Depends on| n28
  n115 -->|Serves| n394
  n115 -->|Applied by| n114
  n115 -->|Applied by| n175
  n115 -->|Applied by| n703
  n115 -->|Applied by| n704
  n116 -->|Serves| n386
  n116 -->|Depends on| n142
  n116 -->|Depends on| n168
  n116 -->|Depends on| n167
  n116 -->|Depends on| n180
  n116 -->|Depends on| n195
  n116 -->|Depends on| n182
  n116 -->|Depends on| n28
  n116 -->|Depends on| n20
  n116 -->|Depends on| n3
  n116 -->|Depends on| n391
  n116 -->|Depends on| n234
  n116 -->|Depends on| n138
  n116 -->|Depends on| n189
  n116 -->|Depends on| n118
  n116 -->|Depends on| n136
  n116 -->|Depends on| n183
  n116 -->|Depends on| n18
  n116 -->|Depends on| n6
  n116 -->|Depends on| n730
  n116 -->|Depends on| n185
  n116 -->|Depends on| n170
  n116 -->|Depends on| n175
  n116 -->|Depends on| n196
  n116 -->|Depends on| n187
  n117 -->|Serves| n386
  n117 -->|Depends on| n100
  n117 -->|Depends on| n108
  n117 -->|Depends on| n107
  n117 -->|Depends on| n710
  n117 -->|Depends on| n703
  n117 -->|Depends on| n109
  n117 -->|Depends on| n18
  n118 -->|Serves| n386
  n118 -->|Depends on| n197
  n118 -->|Depends on| n234
  n119 -->|Serves| n386
  n119 -->|Depends on| n273
  n119 -->|Depends on| n102
  n119 -->|Depends on| n166
  n119 -->|Depends on| n2
  n119 -->|Depends on| n148
  n119 -->|Depends on| n271
  n119 -->|Depends on| n18
  n119 -->|Depends on| n234
  n120 -->|Serves| n393
  n120 -->|Part of| n31
  n120 -->|Depends on| n116
  n120 -->|Depends on| n182
  n120 -->|Depends on| n8
  n120 -->|Depends on| n28
  n120 -->|Depends on| n234
  n121 -->|Serves| n713
  n121 -->|Part of| n31
  n121 -->|Depends on| n142
  n121 -->|Depends on| n116
  n121 -->|Depends on| n108
  n121 -->|Depends on| n710
  n121 -->|Depends on| n109
  n121 -->|Depends on| n8
  n121 -->|Depends on| n18
  n121 -->|Depends on| n28
  n121 -->|Depends on| n234
  n122 -->|Serves| n393
  n123 -->|Serves| n393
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
  n124 -->|Serves| n393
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
  n125 -->|Serves| n386
  n125 -->|Depends on| n116
  n125 -->|Depends on| n195
  n125 -->|Depends on| n28
  n126 -->|Serves| n386
  n126 -->|Part of| n31
  n126 -->|Depends on| n101
  n126 -->|Depends on| n20
  n127 -->|Serves| n713
  n127 -->|Part of| n31
  n127 -->|Depends on| n142
  n127 -->|Depends on| n116
  n127 -->|Depends on| n105
  n127 -->|Depends on| n166
  n127 -->|Depends on| n102
  n127 -->|Depends on| n710
  n127 -->|Depends on| n109
  n127 -->|Depends on| n712
  n127 -->|Depends on| n713
  n127 -->|Depends on| n2
  n127 -->|Depends on| n148
  n127 -->|Depends on| n708
  n127 -->|Depends on| n20
  n127 -->|Depends on| n118
  n127 -->|Depends on| n6
  n127 -->|Depends on| n8
  n127 -->|Depends on| n18
  n127 -->|Depends on| n28
  n127 -->|Depends on| n172
  n127 -->|Depends on| n234
  n127 -->|Depends on| n119
  n127 -->|Depends on| n730
  n127 -->|Depends on| n709
  n127 -->|Depends on| n117
  n127 -->|Depends on| n0
  n128 -->|Serves| n393
  n128 -->|Depends on| n145
  n128 -->|Depends on| n140
  n128 -->|Depends on| n138
  n128 -->|Depends on| n187
  n128 -->|Depends on| n122
  n128 -->|Depends on| n6
  n128 -->|Depends on| n18
  n128 -->|Depends on| n234
  n129 -->|Serves| n386
  n129 -->|Part of| n31
  n129 -->|Depends on| n116
  n129 -->|Depends on| n168
  n129 -->|Depends on| n195
  n129 -->|Depends on| n180
  n129 -->|Depends on| n28
  n129 -->|Depends on| n234
  n130 -->|Serves| n393
  n130 -->|Part of| n31
  n130 -->|Depends on| n116
  n130 -->|Depends on| n6
  n130 -->|Depends on| n8
  n130 -->|Depends on| n18
  n130 -->|Depends on| n268
  n130 -->|Depends on| n20
  n130 -->|Depends on| n142
  n130 -->|Depends on| n28
  n130 -->|Depends on| n234
  n131 -->|Serves| n393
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
  n131 -->|Depends on| n259
  n131 -->|Depends on| n28
  n131 -->|Depends on| n234
  n131 -->|Depends on| n20
  n131 -->|Depends on| n142
  n131 -->|Depends on| n194
  n148 -->|Serves| n386
  n148 -->|Depends on| n14
  n148 -->|Depends on| n146
  n149 -->|Serves| n386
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
  n162 -->|Serves| n393
  n164 -->|Serves| n393
  n164 -->|Applied by| n162
  n164 -->|Applied by| n240
  n165 -->|Serves| n393
  n166 -->|Serves| n386
  n166 -->|Depends on| n142
  n166 -->|Depends on| n138
  n166 -->|Depends on| n18
  n166 -->|Depends on| n197
  n166 -->|Depends on| n19
  n166 -->|Depends on| n205
  n166 -->|Depends on| n235
  n166 -->|Depends on| n137
  n167 -->|Serves| n386
  n167 -->|Depends on| n133
  n167 -->|Depends on| n186
  n167 -->|Depends on| n189
  n167 -->|Depends on| n19
  n167 -->|Depends on| n138
  n167 -->|Depends on| n245
  n167 -->|Depends on| n191
  n167 -->|Depends on| n142
  n168 -->|Serves| n386
  n168 -->|Depends on| n138
  n168 -->|Depends on| n391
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
  n168 -->|Depends on| n721
  n168 -->|Depends on| n720
  n168 -->|Depends on| n723
  n168 -->|Depends on| n35
  n168 -->|Depends on| n36
  n168 -->|Depends on| n4
  n169 -->|Serves| n386
  n170 -->|Serves| n386
  n170 -->|Depends on| n142
  n170 -->|Depends on| n190
  n170 -->|Depends on| n3
  n170 -->|Depends on| n242
  n172 -->|Serves| n386
  n172 -->|Depends on| n138
  n172 -->|Depends on| n200
  n172 -->|Depends on| n187
  n172 -->|Depends on| n6
  n172 -->|Depends on| n18
  n172 -->|Depends on| n9
  n172 -->|Depends on| n173
  n174 -->|Serves| n386
  n175 -->|Serves| n386
  n175 -->|Depends on| n142
  n175 -->|Depends on| n190
  n175 -->|Depends on| n242
  n176 -->|Serves| n386
  n177 -->|Serves| n386
  n177 -->|Depends on| n19
  n177 -->|Depends on| n235
  n177 -->|Depends on| n186
  n177 -->|Depends on| n189
  n177 -->|Depends on| n163
  n177 -->|Depends on| n176
  n177 -->|Depends on| n395
  n177 -->|Depends on| n138
  n177 -->|Depends on| n268
  n177 -->|Depends on| n165
  n177 -->|Depends on| n174
  n178 -->|Serves| n386
  n178 -->|Depends on| n391
  n178 -->|Depends on| n235
  n180 -->|Serves| n386
  n180 -->|Depends on| n10
  n180 -->|Depends on| n205
  n180 -->|Depends on| n139
  n180 -->|Depends on| n138
  n180 -->|Depends on| n388
  n180 -->|Depends on| n385
  n180 -->|Depends on| n176
  n180 -->|Depends on| n389
  n180 -->|Depends on| n390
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
  n182 -->|Serves| n393
  n182 -->|Depends on| n138
  n182 -->|Depends on| n189
  n182 -->|Depends on| n6
  n182 -->|Depends on| n18
  n182 -->|Depends on| n19
  n182 -->|Depends on| n242
  n183 -->|Serves| n393
  n183 -->|Depends on| n186
  n183 -->|Depends on| n19
  n183 -->|Depends on| n242
  n185 -->|Serves| n386
  n185 -->|Depends on| n138
  n185 -->|Depends on| n384
  n185 -->|Depends on| n184
  n185 -->|Depends on| n3
  n185 -->|Depends on| n183
  n185 -->|Depends on| n195
  n185 -->|Depends on| n240
  n186 -->|Serves| n386
  n186 -->|Depends on| n719
  n187 -->|Serves| n386
  n187 -->|Depends on| n138
  n187 -->|Depends on| n6
  n187 -->|Depends on| n18
  n187 -->|Depends on| n201
  n187 -->|Depends on| n19
  n187 -->|Depends on| n137
  n188 -->|Serves| n386
  n188 -->|Implements| n11
  n188 -->|Depends on| n6
  n188 -->|Depends on| n18
  n188 -->|Depends on| n9
  n188 -->|Depends on| n179
  n188 -->|Depends on| n25
  n189 -->|Serves| n386
  n189 -->|Depends on| n228
  n190 -->|Serves| n386
  n190 -->|Depends on| n20
  n191 -->|Serves| n386
  n191 -->|Depends on| n234
  n192 -->|Serves| n386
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
  n193 -->|Serves| n393
  n193 -->|Applied by| n177
  n193 -->|Applied by| n195
  n195 -->|Serves| n386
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
  n196 -->|Serves| n386
  n196 -->|Depends on| n6
  n196 -->|Depends on| n18
  n196 -->|Depends on| n138
  n196 -->|Depends on| n187
  n196 -->|Depends on| n171
  n197 -->|Serves| n386
  n197 -->|Depends on| n141
  n197 -->|Depends on| n138
  n197 -->|Depends on| n18
  n197 -->|Depends on| n19
  n197 -->|Depends on| n205
  n197 -->|Depends on| n235
  n197 -->|Depends on| n174
  n198 -->|Refines| n386
  n199 -->|Accepts| n198
  n203 -->|Serves| n386
  n203 -->|Depends on| n204
  n205 -->|Serves| n386
  n205 -->|Depends on| n730
  n205 -->|Depends on| n722
  n205 -->|Depends on| n744
  n205 -->|Depends on| n737
  n205 -->|Depends on| n740
  n205 -->|Depends on| n742
  n205 -->|Depends on| n738
  n205 -->|Depends on| n14
  n205 -->|Depends on| n6
  n205 -->|Depends on| n18
  n205 -->|Depends on| n237
  n206 -->|Serves| n386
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
  n228 -->|Refines| n396
  n229 -->|Accepts| n228
  n231 -->|Refines| n396
  n232 -->|Accepts| n231
  n233 -->|Written in| n240
  n233 -->|Depends on| n240
  n234 -->|Written in| n240
  n234 -->|Depends on| n240
  n235 -->|Written in| n240
  n235 -->|Depends on| n240
  n236 -->|Serves| n393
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
  n248 -->|Serves| n393
  n250 -->|Serves| n393
  n252 -->|Serves| n393
  n255 -->|Serves| n393
  n256 -->|Serves| n393
  n258 -->|Serves| n393
  n259 -->|Serves| n393
  n261 -->|Serves| n393
  n262 -->|Serves| n393
  n263 -->|Serves| n393
  n268 -->|Serves| n393
  n272 -->|In| n13
  n272 -->|In| n30
  n272 -->|Serves| n387
  n274 -->|Serves| n386
  n274 -->|Applied by| n272
  n275 -->|Depends on| n138
  n276 -->|Chooses| n292
  n276 -->|In| n13
  n276 -->|In| n30
  n276 -->|Serves| n387
  n277 -->|Implements| n32
  n277 -->|Uses| n267
  n277 -->|Uses| n257
  n277 -->|Depends on| n186
  n277 -->|Depends on| n18
  n278 -->|Implements| n32
  n278 -->|Depends on| n33
  n278 -->|Depends on| n186
  n279 -->|Chooses| n322
  n279 -->|In| n13
  n279 -->|In| n30
  n279 -->|Serves| n387
  n280 -->|Implements| n6
  n281 -->|Implements| n7
  n282 -->|Implements| n8
  n283 -->|Chooses| n294
  n283 -->|Chooses| n295
  n283 -->|In| n13
  n285 -->|Chooses| n334
  n285 -->|In| n13
  n285 -->|In| n30
  n285 -->|Serves| n387
  n286 -->|Implements| n2
  n286 -->|Uses| n251
  n287 -->|Chooses| n286
  n287 -->|In| n13
  n287 -->|In| n30
  n287 -->|Serves| n387
  n288 -->|Implements| n20
  n288 -->|Implements| n22
  n288 -->|Implements| n21
  n288 -->|Depends on| n289
  n288 -->|Depends on| n18
  n288 -->|Depends on| n142
  n288 -->|Depends on| n243
  n290 -->|Chooses| n299
  n290 -->|Chooses| n310
  n290 -->|In| n30
  n290 -->|Serves| n387
  n291 -->|Chooses| n301
  n291 -->|Chooses| n329
  n291 -->|Chooses| n311
  n291 -->|Chooses| n288
  n291 -->|In| n30
  n291 -->|Serves| n387
  n292 -->|Implements| n0
  n292 -->|Depends on| n6
  n292 -->|Depends on| n8
  n294 -->|Depends on| n7
  n294 -->|Depends on| n8
  n294 -->|Depends on| n6
  n294 -->|Depends on| n18
  n295 -->|Depends on| n7
  n295 -->|Depends on| n8
  n295 -->|Depends on| n6
  n295 -->|Depends on| n18
  n295 -->|Depends on| n296
  n295 -->|Depends on| n138
  n297 -->|Chooses| n340
  n297 -->|In| n13
  n297 -->|In| n30
  n298 -->|Serves| n387
  n298 -->|Applied by| n340
  n298 -->|Applied by| n297
  n299 -->|Implements| n6
  n299 -->|Implements| n8
  n299 -->|Implements| n7
  n299 -->|Implements| n34
  n299 -->|Depends on| n18
  n299 -->|Depends on| n300
  n299 -->|Depends on| n243
  n301 -->|Implements| n28
  n301 -->|Implements| n29
  n301 -->|Depends on| n293
  n301 -->|Depends on| n243
  n302 -->|Implements| n5
  n302 -->|Depends on| n28
  n302 -->|Depends on| n142
  n302 -->|Depends on| n136
  n302 -->|Depends on| n243
  n303 -->|Implements| n9
  n304 -->|Chooses| n280
  n304 -->|Chooses| n282
  n304 -->|Chooses| n281
  n304 -->|Chooses| n307
  n304 -->|Chooses| n308
  n304 -->|Chooses| n309
  n304 -->|Chooses| n330
  n304 -->|Chooses| n314
  n304 -->|Chooses| n312
  n304 -->|In| n13
  n304 -->|Serves| n387
  n305 -->|Implements| n18
  n306 -->|Chooses| n305
  n306 -->|Chooses| n303
  n306 -->|Chooses| n302
  n306 -->|Chooses| n323
  n306 -->|In| n13
  n306 -->|In| n30
  n306 -->|Serves| n387
  n307 -->|Implements| n20
  n307 -->|Depends on| n339
  n307 -->|Depends on| n143
  n308 -->|Implements| n22
  n308 -->|Depends on| n339
  n309 -->|Implements| n28
  n309 -->|Depends on| n243
  n310 -->|Implements| n16
  n310 -->|Depends on| n8
  n310 -->|Depends on| n18
  n310 -->|Depends on| n138
  n310 -->|Depends on| n259
  n311 -->|Implements| n17
  n312 -->|Implements| n16
  n313 -->|In| n13
  n314 -->|Implements| n17
  n315 -->|Serves| n387
  n315 -->|Applied by| n283
  n315 -->|Applied by| n316
  n315 -->|Applied by| n317
  n316 -->|Chooses| n294
  n316 -->|Chooses| n295
  n316 -->|In| n30
  n318 -->|Chooses| n317
  n318 -->|In| n13
  n318 -->|In| n30
  n318 -->|Serves| n387
  n319 -->|Serves| n387
  n319 -->|Applied by| n283
  n319 -->|Applied by| n313
  n319 -->|Applied by| n333
  n320 -->|Chooses| n321
  n320 -->|In| n13
  n320 -->|In| n30
  n320 -->|Serves| n387
  n321 -->|Implements| n23
  n321 -->|Depends on| n138
  n321 -->|Depends on| n284
  n321 -->|Depends on| n275
  n321 -->|Depends on| n179
  n322 -->|Implements| n33
  n322 -->|Uses| n266
  n322 -->|Uses| n257
  n323 -->|Implements| n10
  n324 -->|Chooses| n188
  n324 -->|In| n13
  n324 -->|In| n30
  n324 -->|Serves| n387
  n325 -->|Implements| n25
  n326 -->|Chooses| n325
  n326 -->|In| n30
  n326 -->|Serves| n387
  n327 -->|Chooses| n328
  n327 -->|In| n13
  n327 -->|Serves| n387
  n328 -->|Implements| n25
  n328 -->|Depends on| n138
  n328 -->|Depends on| n284
  n328 -->|Depends on| n172
  n328 -->|Depends on| n179
  n329 -->|Implements| n3
  n329 -->|Depends on| n331
  n329 -->|Depends on| n332
  n330 -->|Implements| n3
  n330 -->|Depends on| n143
  n333 -->|In| n13
  n334 -->|Implements| n19
  n334 -->|Depends on| n284
  n335 -->|Chooses| n341
  n335 -->|In| n13
  n335 -->|In| n30
  n335 -->|Serves| n387
  n336 -->|Implements| n14
  n336 -->|Uses| n264
  n336 -->|Depends on| n19
  n336 -->|Depends on| n137
  n337 -->|Chooses| n336
  n337 -->|In| n13
  n337 -->|In| n30
  n337 -->|Serves| n387
  n338 -->|Chooses| n277
  n338 -->|In| n13
  n338 -->|In| n30
  n338 -->|Serves| n387
  n340 -->|Implements| n4
  n340 -->|Depends on| n716
  n340 -->|Depends on| n717
  n341 -->|Implements| n27
  n341 -->|Uses| n269
  n341 -->|Uses| n265
  n341 -->|Uses| n254
  n341 -->|Uses| n249
  n341 -->|Uses| n247
  n341 -->|Uses| n270
  n341 -->|Depends on| n243
  n342 -->|Serves| n386
  n342 -->|Applied by| n168
  n342 -->|Applied by| n113
  n343 -->|Serves| n393
  n343 -->|Applied by| n276
  n344 -->|Serves| n393
  n344 -->|Applied by| n168
  n344 -->|Applied by| n180
  n345 -->|Serves| n396
  n345 -->|Applied by| n620
  n345 -->|Applied by| n621
  n346 -->|Serves| n393
  n346 -->|Applied by| n174
  n346 -->|Applied by| n177
  n347 -->|Serves| n386
  n347 -->|Applied by| n105
  n347 -->|Applied by| n147
  n348 -->|Serves| n386
  n348 -->|Applied by| n31
  n348 -->|Applied by| n24
  n348 -->|Applied by| n15
  n348 -->|Applied by| n12
  n349 -->|Serves| n396
  n349 -->|Applied by| n621
  n349 -->|Applied by| n729
  n350 -->|Serves| n394
  n351 -->|Serves| n393
  n351 -->|Applied by| n168
  n351 -->|Applied by| n730
  n352 -->|Serves| n386
  n352 -->|Applied by| n707
  n352 -->|Applied by| n711
  n352 -->|Applied by| n701
  n352 -->|Applied by| n702
  n352 -->|Applied by| n705
  n352 -->|Applied by| n706
  n353 -->|Serves| n386
  n353 -->|Applied by| n98
  n353 -->|Applied by| n198
  n353 -->|Applied by| n596
  n353 -->|Applied by| n593
  n354 -->|Serves| n386
  n354 -->|Applied by| n192
  n354 -->|Applied by| n33
  n354 -->|Applied by| n134
  n355 -->|Serves| n386
  n355 -->|Applied by| n168
  n355 -->|Applied by| n167
  n356 -->|Serves| n393
  n356 -->|Applied by| n182
  n356 -->|Applied by| n120
  n357 -->|Serves| n393
  n357 -->|Applied by| n168
  n357 -->|Applied by| n167
  n357 -->|Applied by| n185
  n357 -->|Applied by| n192
  n357 -->|Applied by| n180
  n358 -->|Serves| n396
  n358 -->|Applied by| n187
  n358 -->|Applied by| n168
  n358 -->|Applied by| n167
  n358 -->|Applied by| n189
  n358 -->|Applied by| n228
  n358 -->|Applied by| n98
  n359 -->|Serves| n396
  n359 -->|Applied by| n187
  n359 -->|Applied by| n180
  n359 -->|Applied by| n131
  n359 -->|Applied by| n124
  n359 -->|Applied by| n231
  n359 -->|Applied by| n230
  n360 -->|Serves| n386
  n360 -->|Applied by| n153
  n360 -->|Applied by| n700
  n361 -->|Serves| n393
  n361 -->|Applied by| n722
  n361 -->|Applied by| n205
  n361 -->|Applied by| n168
  n361 -->|Applied by| n12
  n361 -->|Applied by| n15
  n362 -->|Serves| n386
  n362 -->|Applied by| n180
  n362 -->|Applied by| n168
  n362 -->|Applied by| n187
  n363 -->|Serves| n393
  n363 -->|Applied by| n168
  n363 -->|Applied by| n730
  n364 -->|Serves| n393
  n364 -->|Applied by| n183
  n364 -->|Applied by| n166
  n365 -->|Serves| n386
  n365 -->|Applied by| n167
  n365 -->|Applied by| n177
  n365 -->|Applied by| n195
  n365 -->|Applied by| n24
  n366 -->|Serves| n396
  n366 -->|Applied by| n187
  n366 -->|Applied by| n131
  n366 -->|Applied by| n317
  n366 -->|Applied by| n318
  n366 -->|Applied by| n98
  n366 -->|Applied by| n180
  n366 -->|Applied by| n113
  n367 -->|Serves| n386
  n367 -->|Applied by| n290
  n367 -->|Applied by| n681
  n367 -->|Applied by| n664
  n367 -->|Applied by| n605
  n368 -->|Serves| n386
  n368 -->|Applied by| n19
  n368 -->|Applied by| n139
  n368 -->|Applied by| n135
  n368 -->|Applied by| n180
  n369 -->|Serves| n393
  n369 -->|Applied by| n168
  n369 -->|Applied by| n182
  n369 -->|Applied by| n120
  n370 -->|Serves| n386
  n370 -->|Applied by| n320
  n371 -->|Serves| n393
  n371 -->|Applied by| n168
  n372 -->|Serves| n386
  n372 -->|Applied by| n177
  n372 -->|Applied by| n168
  n373 -->|Serves| n386
  n373 -->|Applied by| n324
  n373 -->|Applied by| n327
  n373 -->|Applied by| n326
  n374 -->|Serves| n386
  n374 -->|Applied by| n197
  n374 -->|Applied by| n177
  n374 -->|Applied by| n168
  n375 -->|Serves| n396
  n375 -->|Applied by| n682
  n375 -->|Applied by| n679
  n375 -->|Applied by| n616
  n375 -->|Applied by| n615
  n376 -->|Serves| n386
  n376 -->|Applied by| n127
  n376 -->|Applied by| n121
  n376 -->|Applied by| n710
  n376 -->|Applied by| n715
  n376 -->|Applied by| n713
  n376 -->|Applied by| n647
  n376 -->|Applied by| n618
  n377 -->|Serves| n387
  n377 -->|Applied by| n306
  n377 -->|Applied by| n304
  n377 -->|Applied by| n291
  n377 -->|Applied by| n287
  n377 -->|Applied by| n335
  n377 -->|Applied by| n337
  n377 -->|Applied by| n279
  n377 -->|Applied by| n285
  n377 -->|Applied by| n571
  n377 -->|Applied by| n572
  n377 -->|Applied by| n578
  n377 -->|Applied by| n577
  n377 -->|Applied by| n575
  n377 -->|Applied by| n574
  n378 -->|Serves| n386
  n378 -->|Applied by| n98
  n378 -->|Applied by| n198
  n378 -->|Applied by| n586
  n378 -->|Applied by| n596
  n378 -->|Applied by| n602
  n379 -->|Serves| n387
  n379 -->|Applied by| n32
  n379 -->|Applied by| n278
  n379 -->|Applied by| n277
  n379 -->|Applied by| n338
  n379 -->|Applied by| n267
  n380 -->|Serves| n386
  n380 -->|Applied by| n168
  n380 -->|Applied by| n197
  n381 -->|Serves| n386
  n381 -->|Applied by| n180
  n381 -->|Applied by| n602
  n382 -->|Serves| n386
  n382 -->|Applied by| n180
  n382 -->|Applied by| n195
  n382 -->|Applied by| n187
  n383 -->|Serves| n393
  n383 -->|Applied by| n730
  n383 -->|Applied by| n722
  n383 -->|Applied by| n235
  n383 -->|Applied by| n237
  n383 -->|Applied by| n241
  n383 -->|Applied by| n245
  n383 -->|Applied by| n242
  n383 -->|Applied by| n234
  n383 -->|Applied by| n233
  n383 -->|Applied by| n243
  n383 -->|Applied by| n244
  n391 -->|Refines| n386
  n392 -->|Accepts| n391
  n397 -->|Releases| n31
  n398 -->|Releases| n31
  n398 -->|Assembled by| n559
  n399 -->|Releases| n31
  n399 -->|Assembled by| n569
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
  n405 -->|Assembled by| n404
  n406 -->|Releases| n31
  n406 -->|Assembled by| n405
  n407 -->|Releases| n31
  n407 -->|Assembled by| n406
  n408 -->|Releases| n31
  n408 -->|Assembled by| n407
  n409 -->|Releases| n31
  n409 -->|Assembled by| n398
  n410 -->|Releases| n31
  n410 -->|Assembled by| n408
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
  n416 -->|Assembled by| n415
  n417 -->|Releases| n31
  n417 -->|Assembled by| n416
  n418 -->|Releases| n31
  n418 -->|Assembled by| n417
  n419 -->|Releases| n31
  n419 -->|Assembled by| n418
  n420 -->|Releases| n31
  n420 -->|Assembled by| n409
  n421 -->|Releases| n31
  n421 -->|Assembled by| n419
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
  n427 -->|Assembled by| n426
  n428 -->|Releases| n31
  n428 -->|Assembled by| n427
  n429 -->|Releases| n31
  n429 -->|Assembled by| n428
  n430 -->|Releases| n31
  n430 -->|Assembled by| n429
  n431 -->|Releases| n31
  n431 -->|Assembled by| n420
  n432 -->|Releases| n31
  n432 -->|Assembled by| n430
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
  n438 -->|Assembled by| n437
  n439 -->|Releases| n31
  n439 -->|Assembled by| n438
  n440 -->|Releases| n31
  n440 -->|Assembled by| n439
  n441 -->|Releases| n31
  n441 -->|Assembled by| n440
  n442 -->|Releases| n31
  n442 -->|Assembled by| n431
  n443 -->|Releases| n31
  n443 -->|Assembled by| n441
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
  n449 -->|Assembled by| n448
  n450 -->|Releases| n31
  n450 -->|Assembled by| n449
  n451 -->|Releases| n31
  n451 -->|Assembled by| n450
  n452 -->|Releases| n31
  n452 -->|Assembled by| n451
  n453 -->|Releases| n31
  n453 -->|Assembled by| n442
  n454 -->|Releases| n31
  n454 -->|Assembled by| n452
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
  n460 -->|Assembled by| n459
  n461 -->|Releases| n31
  n461 -->|Assembled by| n460
  n462 -->|Releases| n31
  n462 -->|Assembled by| n461
  n463 -->|Releases| n31
  n463 -->|Assembled by| n462
  n464 -->|Releases| n31
  n464 -->|Assembled by| n453
  n465 -->|Releases| n31
  n465 -->|Assembled by| n463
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
  n471 -->|Assembled by| n470
  n472 -->|Releases| n31
  n472 -->|Assembled by| n471
  n473 -->|Releases| n31
  n473 -->|Assembled by| n472
  n474 -->|Releases| n31
  n474 -->|Assembled by| n473
  n475 -->|Releases| n31
  n475 -->|Assembled by| n464
  n476 -->|Releases| n31
  n476 -->|Assembled by| n474
  n477 -->|Releases| n31
  n477 -->|Assembled by| n476
  n478 -->|Releases| n31
  n478 -->|Assembled by| n477
  n479 -->|Releases| n31
  n479 -->|Assembled by| n478
  n480 -->|Releases| n31
  n480 -->|Assembled by| n475
  n481 -->|Releases| n31
  n481 -->|Assembled by| n480
  n482 -->|Releases| n31
  n482 -->|Assembled by| n397
  n483 -->|Releases| n31
  n483 -->|Assembled by| n481
  n484 -->|Releases| n31
  n484 -->|Assembled by| n483
  n485 -->|Releases| n31
  n485 -->|Assembled by| n484
  n486 -->|Releases| n31
  n486 -->|Assembled by| n485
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
  n493 -->|Assembled by| n482
  n494 -->|Releases| n31
  n494 -->|Assembled by| n492
  n495 -->|Releases| n31
  n495 -->|Assembled by| n494
  n496 -->|Releases| n31
  n496 -->|Assembled by| n495
  n497 -->|Releases| n31
  n497 -->|Assembled by| n496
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
  n504 -->|Assembled by| n493
  n505 -->|Releases| n31
  n505 -->|Assembled by| n503
  n506 -->|Releases| n31
  n506 -->|Assembled by| n505
  n507 -->|Releases| n31
  n507 -->|Assembled by| n506
  n508 -->|Releases| n31
  n508 -->|Assembled by| n507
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
  n515 -->|Assembled by| n504
  n516 -->|Releases| n31
  n516 -->|Assembled by| n514
  n517 -->|Releases| n31
  n517 -->|Assembled by| n516
  n518 -->|Releases| n31
  n518 -->|Assembled by| n517
  n519 -->|Releases| n31
  n519 -->|Assembled by| n518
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
  n526 -->|Assembled by| n515
  n527 -->|Releases| n31
  n527 -->|Assembled by| n525
  n528 -->|Releases| n31
  n528 -->|Assembled by| n527
  n529 -->|Releases| n31
  n529 -->|Assembled by| n528
  n530 -->|Releases| n31
  n530 -->|Assembled by| n529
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
  n537 -->|Assembled by| n526
  n538 -->|Releases| n31
  n538 -->|Assembled by| n536
  n539 -->|Releases| n31
  n539 -->|Assembled by| n538
  n540 -->|Releases| n31
  n540 -->|Assembled by| n539
  n541 -->|Releases| n31
  n541 -->|Assembled by| n540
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
  n548 -->|Assembled by| n537
  n549 -->|Releases| n31
  n549 -->|Assembled by| n547
  n550 -->|Releases| n31
  n550 -->|Assembled by| n549
  n551 -->|Releases| n31
  n551 -->|Assembled by| n550
  n552 -->|Releases| n31
  n552 -->|Assembled by| n551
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
  n559 -->|Assembled by| n548
  n560 -->|Releases| n31
  n560 -->|Assembled by| n558
  n561 -->|Releases| n31
  n561 -->|Assembled by| n560
  n562 -->|Releases| n31
  n562 -->|Assembled by| n561
  n563 -->|Releases| n31
  n563 -->|Assembled by| n562
  n564 -->|Releases| n31
  n564 -->|Assembled by| n563
  n565 -->|Releases| n31
  n565 -->|Assembled by| n564
  n566 -->|Releases| n31
  n566 -->|Assembled by| n565
  n567 -->|Releases| n31
  n567 -->|Assembled by| n566
  n568 -->|Releases| n31
  n568 -->|Assembled by| n567
  n569 -->|Releases| n31
  n569 -->|Assembled by| n568
  n570 -->|In| n30
  n570 -->|Serves| n387
  n571 -->|In| n13
  n571 -->|In| n30
  n571 -->|Serves| n387
  n572 -->|In| n13
  n572 -->|In| n30
  n572 -->|Serves| n387
  n573 -->|Serves| n386
  n573 -->|Applied by| n24
  n574 -->|In| n13
  n574 -->|In| n30
  n574 -->|Serves| n387
  n575 -->|In| n13
  n575 -->|In| n30
  n575 -->|Serves| n387
  n576 -->|Serves| n387
  n576 -->|Applied by| n571
  n576 -->|Applied by| n572
  n576 -->|Applied by| n578
  n576 -->|Applied by| n577
  n576 -->|Applied by| n575
  n576 -->|Applied by| n574
  n576 -->|Applied by| n570
  n577 -->|In| n13
  n577 -->|In| n30
  n577 -->|Serves| n387
  n578 -->|In| n13
  n578 -->|In| n30
  n578 -->|Serves| n387
  n579 -->|Verifies| n595
  n579 -->|Verifies| n606
  n579 -->|In| n30
  n579 -->|Depends on| n604
  n579 -->|Depends on| n594
  n579 -->|Depends on| n244
  n580 -->|Verifies| n166
  n580 -->|Verifies| n744
  n580 -->|In| n30
  n580 -->|Depends on| n168
  n580 -->|Depends on| n20
  n580 -->|Depends on| n166
  n580 -->|Depends on| n3
  n580 -->|Depends on| n581
  n580 -->|Depends on| n244
  n582 -->|Verifies| n168
  n582 -->|Verifies| n197
  n582 -->|Verifies| n166
  n582 -->|Verifies| n744
  n582 -->|In| n30
  n582 -->|Depends on| n168
  n582 -->|Depends on| n20
  n582 -->|Depends on| n166
  n582 -->|Depends on| n135
  n582 -->|Depends on| n583
  n582 -->|Depends on| n244
  n584 -->|Verifies| n35
  n584 -->|Verifies| n168
  n584 -->|Verifies| n192
  n584 -->|In| n30
  n584 -->|Depends on| n35
  n584 -->|Depends on| n585
  n584 -->|Depends on| n168
  n584 -->|Depends on| n20
  n584 -->|Depends on| n3
  n584 -->|Depends on| n244
  n586 -->|Verifies| n168
  n586 -->|Verifies| n187
  n586 -->|Verifies| n192
  n586 -->|Verifies| n197
  n586 -->|Verifies| n177
  n586 -->|Verifies| n322
  n586 -->|Verifies| n336
  n586 -->|Verifies| n334
  n586 -->|Verifies| n299
  n586 -->|Verifies| n305
  n586 -->|Verifies| n288
  n586 -->|Verifies| n323
  n586 -->|Verifies| n321
  n586 -->|Verifies| n275
  n586 -->|In| n30
  n586 -->|Depends on| n168
  n586 -->|Depends on| n20
  n586 -->|Depends on| n3
  n586 -->|Depends on| n591
  n586 -->|Depends on| n244
  n587 -->|Verifies| n340
  n587 -->|Verifies| n41
  n587 -->|In| n30
  n587 -->|Depends on| n4
  n587 -->|Depends on| n41
  n587 -->|Depends on| n43
  n587 -->|Depends on| n244
  n588 -->|Verifies| n165
  n588 -->|Verifies| n268
  n588 -->|In| n30
  n588 -->|Depends on| n165
  n588 -->|Depends on| n268
  n588 -->|Depends on| n589
  n588 -->|Depends on| n244
  n590 -->|Verifies| n169
  n590 -->|Verifies| n176
  n590 -->|Verifies| n174
  n590 -->|Verifies| n189
  n590 -->|Verifies| n186
  n590 -->|In| n30
  n590 -->|Depends on| n169
  n590 -->|Depends on| n176
  n590 -->|Depends on| n174
  n590 -->|Depends on| n189
  n590 -->|Depends on| n186
  n590 -->|Depends on| n603
  n590 -->|Depends on| n244
  n592 -->|Amends| n591
  n595 -->|Implements| n604
  n595 -->|Depends on| n594
  n596 -->|Verifies| n116
  n596 -->|Verifies| n167
  n596 -->|Verifies| n195
  n596 -->|Verifies| n183
  n596 -->|Verifies| n182
  n596 -->|Verifies| n329
  n596 -->|In| n30
  n596 -->|Depends on| n116
  n596 -->|Depends on| n593
  n596 -->|Depends on| n138
  n596 -->|Depends on| n6
  n596 -->|Depends on| n18
  n596 -->|Depends on| n20
  n596 -->|Depends on| n142
  n596 -->|Depends on| n244
  n598 -->|Amends| n597
  n599 -->|Verifies| n166
  n599 -->|Verifies| n744
  n599 -->|In| n30
  n599 -->|Depends on| n168
  n599 -->|Depends on| n20
  n599 -->|Depends on| n166
  n599 -->|Depends on| n3
  n599 -->|Depends on| n597
  n599 -->|Depends on| n135
  n599 -->|Depends on| n244
  n601 -->|Verifies| n178
  n601 -->|In| n30
  n601 -->|Depends on| n178
  n601 -->|Depends on| n600
  n601 -->|Depends on| n244
  n602 -->|Verifies| n180
  n602 -->|In| n30
  n602 -->|Depends on| n180
  n602 -->|Depends on| n168
  n602 -->|Depends on| n20
  n602 -->|Depends on| n3
  n602 -->|Depends on| n244
  n605 -->|Chooses| n606
  n605 -->|Chooses| n595
  n605 -->|In| n30
  n606 -->|Implements| n604
  n606 -->|Depends on| n594
  n608 -->|Verifies| n278
  n608 -->|Verifies| n277
  n608 -->|In| n30
  n608 -->|Depends on| n32
  n608 -->|Depends on| n278
  n608 -->|Depends on| n194
  n608 -->|Depends on| n607
  n608 -->|Depends on| n20
  n608 -->|Depends on| n18
  n608 -->|Depends on| n244
  n609 -->|Serves| n386
  n609 -->|Part of| n699
  n609 -->|Depends on| n20
  n609 -->|Depends on| n138
  n609 -->|Depends on| n142
  n609 -->|Depends on| n635
  n609 -->|Depends on| n624
  n609 -->|Depends on| n743
  n609 -->|Depends on| n683
  n610 -->|Verifies| n609
  n610 -->|In| n30
  n610 -->|Depends on| n609
  n610 -->|Depends on| n21
  n610 -->|Depends on| n142
  n610 -->|Depends on| n635
  n610 -->|Depends on| n611
  n610 -->|Depends on| n743
  n610 -->|Depends on| n244
  n612 -->|Serves| n386
  n612 -->|Part of| n699
  n612 -->|Depends on| n698
  n612 -->|Depends on| n640
  n612 -->|Depends on| n683
  n613 -->|Serves| n386
  n614 -->|Serves| n386
  n615 -->|In| n26
  n616 -->|In| n13
  n617 -->|Serves| n386
  n618 -->|Checks| n624
  n618 -->|Run by| n129
  n618 -->|Signed by| n644
  n619 -->|Checks| n624
  n619 -->|Run by| n106
  n619 -->|Signed by| n644
  n619 -->|Verifies| n280
  n619 -->|Verifies| n282
  n619 -->|Verifies| n281
  n619 -->|Verifies| n307
  n619 -->|Verifies| n308
  n619 -->|Verifies| n309
  n619 -->|Verifies| n330
  n619 -->|Verifies| n314
  n619 -->|Verifies| n312
  n619 -->|Verifies| n328
  n620 -->|Chooses| n663
  n620 -->|Chooses| n662
  n620 -->|In| n13
  n620 -->|In| n26
  n620 -->|Serves| n386
  n621 -->|In| n13
  n621 -->|Serves| n386
  n622 -->|Signed by| n644
  n623 -->|Serves| n386
  n624 -->|Produced by| n31
  n625 -->|Serves| n386
  n626 -->|Serves| n386
  n627 -->|Its obligations| n626
  n627 -->|Its obligations| n638
  n627 -->|Its obligations| n613
  n627 -->|Its obligations| n617
  n627 -->|Its obligations| n614
  n627 -->|Its obligations| n625
  n627 -->|Its obligations| n623
  n628 -->|Depends on| n203
  n628 -->|Depends on| n6
  n628 -->|Depends on| n7
  n628 -->|Depends on| n18
  n628 -->|Depends on| n138
  n628 -->|Depends on| n137
  n628 -->|Depends on| n140
  n629 -->|Chooses| n628
  n629 -->|In| n13
  n629 -->|Serves| n386
  n632 -->|Checks| n630
  n632 -->|Run by| n653
  n632 -->|Signed by| n644
  n634 -->|Serves| n386
  n636 -->|Ships| n696
  n636 -->|Requires| n639
  n636 -->|Requires| n667
  n636 -->|Requires| n637
  n636 -->|Programs assembled for| n13
  n636 -->|Follows the policy| n646
  n637 -->|Signed by| n644
  n638 -->|Serves| n386
  n639 -->|Signed by| n644
  n639 -->|Verifies| n658
  n641 -->|Amends| n640
  n642 -->|Amends| n640
  n643 -->|Amends| n640
  n643 -->|Replaces| n642
  n645 -->|Serves| n386
  n645 -->|Applied by| n666
  n646 -->|Its obligations| n626
  n646 -->|Its obligations| n614
  n646 -->|Its obligations| n695
  n647 -->|Ships| n624
  n647 -->|Ships| n630
  n647 -->|Requires| n622
  n647 -->|Deployed by| n98
  n647 -->|Programs assembled for| n13
  n647 -->|Follows the policy| n627
  n649 -->|Runs elsewhere| n651
  n649 -->|Its writer's settings| n648
  n650 -->|Serves| n386
  n650 -->|Applied by| n665
  n650 -->|Applied by| n688
  n650 -->|Applied by| n692
  n650 -->|Applied by| n694
  n651 -->|Ships| n696
  n651 -->|Programs assembled for| n13
  n652 -->|Verifies| n653
  n652 -->|Verifies| n634
  n652 -->|In| n30
  n652 -->|Depends on| n653
  n652 -->|Depends on| n630
  n652 -->|Depends on| n634
  n652 -->|Depends on| n683
  n652 -->|Depends on| n633
  n652 -->|Depends on| n244
  n653 -->|Serves| n386
  n653 -->|Part of| n699
  n653 -->|Depends on| n630
  n653 -->|Depends on| n240
  n653 -->|Depends on| n634
  n653 -->|Depends on| n631
  n653 -->|Depends on| n683
  n654 -->|Verifies| n663
  n654 -->|Verifies| n662
  n654 -->|Verifies| n665
  n654 -->|In| n30
  n654 -->|Depends on| n686
  n654 -->|Depends on| n693
  n654 -->|Depends on| n698
  n654 -->|Depends on| n640
  n654 -->|Depends on| n672
  n654 -->|Depends on| n138
  n654 -->|Depends on| n142
  n654 -->|Depends on| n331
  n654 -->|Depends on| n244
  n655 -->|Verifies| n661
  n655 -->|In| n30
  n655 -->|Depends on| n698
  n655 -->|Depends on| n640
  n655 -->|Depends on| n138
  n655 -->|Depends on| n244
  n656 -->|In| n13
  n656 -->|In| n30
  n656 -->|Serves| n386
  n658 -->|Depends on| n657
  n659 -->|Serves| n386
  n659 -->|Applied by| n656
  n659 -->|Applied by| n660
  n660 -->|Chooses| n661
  n660 -->|In| n13
  n660 -->|Serves| n386
  n661 -->|Serves| n386
  n661 -->|Depends on| n698
  n661 -->|Depends on| n640
  n661 -->|Depends on| n138
  n662 -->|Serves| n386
  n662 -->|Depends on| n138
  n662 -->|Depends on| n140
  n662 -->|Depends on| n142
  n662 -->|Depends on| n143
  n662 -->|Depends on| n331
  n662 -->|Depends on| n672
  n663 -->|Serves| n386
  n663 -->|Depends on| n698
  n663 -->|Depends on| n640
  n663 -->|Depends on| n138
  n663 -->|Depends on| n672
  n664 -->|Chooses| n663
  n664 -->|Chooses| n662
  n664 -->|Chooses| n665
  n664 -->|Chooses| n661
  n664 -->|In| n30
  n665 -->|Serves| n386
  n665 -->|Depends on| n686
  n665 -->|Depends on| n693
  n665 -->|Depends on| n672
  n665 -->|Depends on| n138
  n665 -->|Depends on| n142
  n666 -->|In| n13
  n666 -->|In| n26
  n667 -->|Signed by| n644
  n668 -->|Serves| n386
  n668 -->|Applied by| n629
  n670 -->|Runs elsewhere| n636
  n670 -->|Its writer's settings| n669
  n671 -->|Serves| n386
  n671 -->|Part of| n699
  n671 -->|Depends on| n698
  n671 -->|Depends on| n640
  n671 -->|Depends on| n683
  n673 -->|Amends| n672
  n674 -->|Amends| n672
  n674 -->|Replaces| n673
  n675 -->|Amends| n672
  n675 -->|Replaces| n674
  n676 -->|Run by| n671
  n676 -->|Signed by| n644
  n678 -->|Requires| n676
  n678 -->|Deployed by| n612
  n678 -->|Programs assembled for| n13
  n678 -->|Follows the policy| n684
  n679 -->|In| n13
  n679 -->|In| n26
  n680 -->|Ships| n670
  n680 -->|Ships| n694
  n680 -->|Ships| n649
  n681 -->|In| n30
  n682 -->|In| n13
  n682 -->|In| n26
  n683 -->|Written in| n240
  n684 -->|Its obligations| n626
  n684 -->|Its obligations| n614
  n684 -->|Its obligations| n623
  n685 -->|Verifies| n671
  n685 -->|Verifies| n612
  n685 -->|In| n30
  n685 -->|Depends on| n671
  n685 -->|Depends on| n612
  n685 -->|Depends on| n698
  n685 -->|Depends on| n640
  n685 -->|Depends on| n677
  n685 -->|Depends on| n683
  n685 -->|Depends on| n244
  n687 -->|Its obligations| n614
  n688 -->|Chooses| n665
  n688 -->|In| n13
  n688 -->|Serves| n386
  n690 -->|Amends| n689
  n691 -->|Amends| n689
  n691 -->|Replaces| n690
  n692 -->|Ships| n686
  n692 -->|Programs assembled for| n13
  n692 -->|Follows the policy| n687
  n694 -->|Runs elsewhere| n692
  n694 -->|Its writer's settings| n689
  n694 -->|Makes available, once shipped| n686
  n695 -->|Serves| n393
  n697 -->|Serves| n386
  n697 -->|Applied by| n628
  n697 -->|Applied by| n629
  n697 -->|Applied by| n648
  n699 -->|Deployed in| n13
  n700 -->|Chooses| n658
  n700 -->|In| n13
  n700 -->|In| n26
  n701 -->|In| n13
  n701 -->|In| n30
  n701 -->|Serves| n386
  n702 -->|In| n13
  n702 -->|Serves| n386
  n703 -->|Serves| n386
  n703 -->|Depends on| n138
  n703 -->|Depends on| n704
  n703 -->|Depends on| n6
  n703 -->|Depends on| n18
  n703 -->|Depends on| n234
  n705 -->|In| n30
  n705 -->|Serves| n386
  n706 -->|In| n13
  n706 -->|Serves| n386
  n707 -->|In| n13
  n707 -->|Serves| n386
  n709 -->|Serves| n386
  n709 -->|Depends on| n142
  n710 -->|Serves| n386
  n710 -->|Depends on| n138
  n710 -->|Depends on| n715
  n710 -->|Depends on| n6
  n710 -->|Depends on| n18
  n710 -->|Depends on| n9
  n710 -->|Depends on| n174
  n711 -->|In| n30
  n711 -->|Serves| n386
  n712 -->|Serves| n386
  n712 -->|Depends on| n142
  n712 -->|Depends on| n187
  n712 -->|Depends on| n138
  n712 -->|Depends on| n6
  n712 -->|Depends on| n18
  n713 -->|Refines| n386
  n714 -->|Accepts| n713
  n722 -->|Serves| n386
  n722 -->|Depends on| n139
  n722 -->|Depends on| n237
  n726 -->|Written in| n240
  n727 -->|Serves| n386
  n727 -->|Applied by| n730
  n727 -->|Applied by| n27
  n728 -->|Serves| n386
  n728 -->|Applied by| n730
  n728 -->|Applied by| n722
  n728 -->|Applied by| n27
  n729 -->|In| n13
  n729 -->|In| n30
  n729 -->|Serves| n386
  n730 -->|Serves| n386
  n730 -->|Serves| n393
  n730 -->|Depends on| n27
  n730 -->|Depends on| n723
  n730 -->|Depends on| n726
  n730 -->|Depends on| n724
  n730 -->|Depends on| n725
  n730 -->|Depends on| n718
  n730 -->|Depends on| n6
  n730 -->|Depends on| n10
  n730 -->|Depends on| n23
  n730 -->|Depends on| n138
  n730 -->|Depends on| n18
  n730 -->|Depends on| n9
  n731 -->|Defined by| n734
  n731 -->|Read in| n737
  n731 -->|Depends on| n734
  n732 -->|Defined by| n734
  n732 -->|Read in| n737
  n732 -->|Depends on| n734
  n733 -->|Defined by| n734
  n733 -->|Read in| n737
  n733 -->|Depends on| n734
  n733 -->|Depends on| n737
  n735 -->|Defined by| n734
  n735 -->|Read in| n737
  n735 -->|Depends on| n734
  n735 -->|Depends on| n733
  n736 -->|Defined by| n734
  n736 -->|Read in| n737
  n736 -->|Depends on| n734
  n736 -->|Depends on| n740
  n736 -->|Depends on| n733
  n737 -->|Defined by| n734
  n737 -->|Read by| n730
  n737 -->|Uses| n253
  n738 -->|Serves| n386
  n738 -->|Depends on| n741
  n738 -->|Depends on| n734
  n738 -->|Depends on| n739
  n738 -->|Depends on| n237
  n742 -->|Serves| n386
  n742 -->|Depends on| n734
  n742 -->|Depends on| n740
  n742 -->|Depends on| n138
  n742 -->|Depends on| n732
  n742 -->|Depends on| n733
  n742 -->|Depends on| n735
  n742 -->|Depends on| n731
  n742 -->|Depends on| n736
  n742 -->|Depends on| n18
  n742 -->|Depends on| n19
  n742 -->|Depends on| n237
  n744 -->|Serves| n386
  n744 -->|Depends on| n135
  n744 -->|Depends on| n743
  n744 -->|Depends on| n141
  n744 -->|Depends on| n143
  n744 -->|Depends on| n18
  n744 -->|Depends on| n19
  n744 -->|Depends on| n237
  n23 -.->|Depends on| n25
  n24 -.->|Depends on| n19
  n721 -.->|Depends on| n723
  n642 -.-|Overlaps| n643
  n673 -.-|Overlaps| n674
  n673 -.-|Overlaps| n675
  n674 -.-|Overlaps| n675
  n690 -.-|Overlaps| n691
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n592,n598,n641,n642,n643,n673,n674,n675,n690,n691 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
