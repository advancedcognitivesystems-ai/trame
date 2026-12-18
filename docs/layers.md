# Layers

*The graph in force on 18 December 2026, ordered by distance to the goals.*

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
    n75["A project's packages installed where they lie<br/><small>Scenario</small>"]:::held
    n76["The packages upgraded<br/><small>Scenario</small>"]:::held
    n77["The example's page, as it assembles it<br/><small>Scenario</small>"]:::held
    n78["The page delivered<br/><small>Scenario</small>"]:::held
    n79["A part of a value removed<br/><small>Scenario</small>"]:::held
    n80["Only the parts a project chooses are published<br/><small>Scenario</small>"]:::held
    n81["Who a program is given, in the scenarios<br/><small>Decision</small>"]:::neutral
    n82["A program given the person who ships<br/><small>Scenario</small>"]:::held
    n83["A command of the project<br/><small>Scenario</small>"]:::held
    n84["A project repaired<br/><small>Scenario</small>"]:::held
    n85["What the scenarios ask of those projects<br/><small>Decision</small>"]:::neutral
    n86["A project started<br/><small>Scenario</small>"]:::held
    n87["A published value changed<br/><small>Scenario</small>"]:::held
    n88["The registry filled<br/><small>Scenario</small>"]:::held
    n89["Declarations rewritten<br/><small>Decision</small>"]:::neutral
    n90["What a program run in a scenario answers<br/><small>Decision</small>"]:::neutral
    n91["The projects of the repository the scenarios enter<br/><small>Decision</small>"]:::neutral
    n92["Shipments run, evidence given<br/><small>Scenario</small>"]:::held
    n93["Stages shipped in order<br/><small>Scenario</small>"]:::held
    n94["A Terraform module is checked<br/><small>Scenario</small>"]:::held
    n95["Terraform modules to check<br/><small>Decision</small>"]:::neutral
    n96["A value amended<br/><small>Scenario</small>"]:::held
    n97["Views asked of the example<br/><small>Decision</small>"]:::neutral
  end
  subgraph commands["Trame · Commands"]
    n98["The add-ons of a command the engine keeps<br/><small>Function</small>"]:::held
    n99["Advance<br/><small>Entry point</small>"]:::held
    n100["Amend<br/><small>Entry point</small>"]:::held
    n101["An amendment prepared<br/><small>Function</small>"]:::held
    n102["Assemble a component<br/><small>Entry point</small>"]:::held
    n103["Assembler<br/><small>Function</small>"]:::held
    n104["Audit the packages<br/><small>Entry point</small>"]:::held
    n105["A command of the project, or a view<br/><small>Entry point</small>"]:::held
    n106["Deliver<br/><small>Entry point</small>"]:::held
    n107["Ask the machine<br/><small>Entry point</small>"]:::held
    n108["Evidence brought back<br/><small>Function</small>"]:::held
    n109["Evidence given<br/><small>Function</small>"]:::held
    n110["How the evidence a command writes is sealed<br/><small>Function</small>"]:::held
    n111["Rewriting an example<br/><small>Function</small>"]:::held
    n112["Examples<br/><small>Entry point</small>"]:::held
    n113["Help<br/><small>Entry point</small>"]:::held
    n114["Start a project<br/><small>Entry point</small>"]:::held
    n115["Install the packages the project reads<br/><small>Entry point</small>"]:::held
    n116["A project's packages installed by the engine, from the graph<br/><small>Architecture decision</small>"]:::held
    n117["Measure what the scenarios run<br/><small>Entry point</small>"]:::held
    n118["What the scenarios run is measured on demand, and kept as evidence<br/><small>Architecture decision</small>"]:::held
    n119["Preparation<br/><small>Function</small>"]:::held
    n120["What a person may do to a project, through the API<br/><small>Function</small>"]:::held
    n121["The project's commands<br/><small>Function</small>"]:::held
    n122["The project's page<br/><small>Function</small>"]:::held
    n123["Publish<br/><small>Entry point</small>"]:::held
    n124["Record evidence<br/><small>Entry point</small>"]:::held
    n125["A module of references<br/><small>Function</small>"]:::held
    n126["Fill the registry<br/><small>Entry point</small>"]:::held
    n127["Release a version<br/><small>Entry point</small>"]:::held
    n128["Render a view<br/><small>Function</small>"]:::held
    n129["Run a component<br/><small>Entry point</small>"]:::held
    n130["Ship<br/><small>Entry point</small>"]:::held
    n131["What a project takes, written<br/><small>Function</small>"]:::held
    n132["Test the laws<br/><small>Entry point</small>"]:::held
    n133["Upgrade<br/><small>Entry point</small>"]:::held
    n134["Write the manifest<br/><small>Entry point</small>"]:::held
  end
  subgraph conventions["Trame · Conventions"]
    n135["How an amendment is named<br/><small>Decision</small>"]:::neutral
    n136["Default rank<br/><small>Decision</small>"]:::neutral
    n137["Documentation comment<br/><small>Decision</small>"]:::neutral
    n138["The frozen API<br/><small>Standard</small>"]:::neutral
    n139["trame install, on the command line<br/><small>Standard</small>"]:::neutral
    n140["Installing a project's packages, kept<br/><small>Amendment</small>"]:::neutral
    n141["The commands the engine keeps<br/><small>Decision</small>"]:::neutral
    n142["The language's names<br/><small>Decision</small>"]:::neutral
    n143["Project layout<br/><small>Decision</small>"]:::neutral
    n144["The prelude's public API<br/><small>Decision</small>"]:::neutral
    n145["How a project starts<br/><small>Decision</small>"]:::neutral
    n146["Names of steps<br/><small>Decision</small>"]:::neutral
    n147["Trame's commands<br/><small>Standard</small>"]:::neutral
    n148["Trame's environment<br/><small>Standard</small>"]:::neutral
    n149["Order of the view groups<br/><small>Decision</small>"]:::neutral
    n150["What a project takes<br/><small>Decision</small>"]:::neutral
  end
  subgraph delivery["Trame · Delivery"]
    n151["How a bundle is led<br/><small>Decision</small>"]:::neutral
    n152["Style of a delivered page<br/><small>Syntax element</small>"]:::held
    n153["The names a bundle is led by<br/><small>Function</small>"]:::held
  end
  subgraph doctor["Trame · Doctor"]
    n154["Asking<br/><small>Function</small>"]:::held
    n155["The clock gives the day<br/><small>Implementation</small>"]:::held
    n156["What the doctor writes, runs and waits for<br/><small>Decision</small>"]:::neutral
    n157["What the engine needs of the machine<br/><small>Port</small>"]:::neutral
    n158["What the engine asks the machine<br/><small>Technical choice</small>"]:::held
    n159["A file written is read back<br/><small>Implementation</small>"]:::held
    n160["The installer installs what a manifest names and writes its lockfile<br/><small>Implementation</small>"]:::held
    n161["A program runs with the engine's loader, and prints what it says<br/><small>Implementation</small>"]:::held
    n162["The registry answers about the packages<br/><small>Implementation</small>"]:::held
    n163["A run is kept, and given back until a file it read changes<br/><small>Implementation</small>"]:::held
    n164["A server listens on a port the system gives<br/><small>Implementation</small>"]:::held
    n165["The time passes<br/><small>Implementation</small>"]:::held
    n166["A directory copied is the same as the original<br/><small>Implementation</small>"]:::held
  end
  subgraph documents["Trame · Documents"]
    n167["Documents written in the library's language<br/><small>Technical choice</small>"]:::held
    n168["Settings of the documents<br/><small>Decision</small>"]:::neutral
    n169["The punctuation is the language's<br/><small>Architecture decision</small>"]:::held
    n170["Visible text<br/><small>Function</small>"]:::held
  end
  subgraph engine["Trame · Engine"]
    n171["Assembly<br/><small>Function</small>"]:::held
    n172["Compilation API<br/><small>Function</small>"]:::held
    n173["Compiler<br/><small>Function</small>"]:::held
    n174["Cycles<br/><small>Function</small>"]:::held
    n175["Date bundle<br/><small>Function</small>"]:::held
    n176["Files an editor leaves<br/><small>Decision</small>"]:::neutral
    n177["The fingerprint of an engine<br/><small>Function</small>"]:::held
    n178["Length of a fingerprint<br/><small>Decision</small>"]:::neutral
    n179["Fingerprints<br/><small>Function</small>"]:::held
    n180["A measure in a fresh process<br/><small>Function</small>"]:::held
    n181["Pseudo-random generator<br/><small>Function</small>"]:::held
    n182["Graph<br/><small>Function</small>"]:::held
    n183["Judged harder<br/><small>Function</small>"]:::held
    n184["What tells a project's runs apart<br/><small>Decision</small>"]:::neutral
    n185["Laws<br/><small>Function</small>"]:::held
    n186["The laws are requirements<br/><small>Architecture decision</small>"]:::held
    n187["Lock<br/><small>Function</small>"]:::held
    n188["Machine outputs<br/><small>Function</small>"]:::held
    n189["Where the packages a project reads lie<br/><small>Function</small>"]:::held
    n190["The days of history a page offers<br/><small>Decision</small>"]:::neutral
    n191["Payload<br/><small>Function</small>"]:::held
    n192["Positions<br/><small>Function</small>"]:::held
    n193["Project<br/><small>Function</small>"]:::held
    n194["The runs of a project<br/><small>Function</small>"]:::held
    n195["References<br/><small>Function</small>"]:::held
    n196["The engine started again<br/><small>Function</small>"]:::held
    n197["A shipment's pipeline<br/><small>Function</small>"]:::held
    n198["Static reading<br/><small>Function</small>"]:::held
    n199["The language receives the graph's values<br/><small>Architecture decision</small>"]:::held
    n200["Options of the static reading<br/><small>Decision</small>"]:::neutral
    n201["Views<br/><small>Function</small>"]:::held
    n202["Watching a project<br/><small>Function</small>"]:::held
    n203["Wiring<br/><small>Function</small>"]:::held
  end
  subgraph generations["Trame · Generations"]
    n204["Accept a candidate<br/><small>Requirement</small>"]:::held
    n205["What a candidate needs to be accepted<br/><small>Acceptance criteria</small>"]:::held
    n206["What an advance assembles<br/><small>Decision</small>"]:::neutral
    n207["The engine a project runs<br/><small>Decision</small>"]:::neutral
    n208["Generations that share the language<br/><small>Decision</small>"]:::neutral
    n209["Records of the releases<br/><small>Function</small>"]:::held
    n210["Releases of the engine<br/><small>Decision</small>"]:::neutral
  end
  subgraph languages["Trame · Languages"]
    n211["Drivers<br/><small>Function</small>"]:::held
    n212["What a writer writes is read back before it is written<br/><small>Architecture decision</small>"]:::held
  end
  subgraph laws["Trame · Laws"]
    n213["Answers without crashing<br/><small>Requirement</small>"]:::held
    n214["Criteria of the answers without crashing<br/><small>Acceptance criteria</small>"]:::held
    n215["A blocking hole has an owner<br/><small>Requirement</small>"]:::held
    n216["Criteria of the owner of a blocking hole<br/><small>Acceptance criteria</small>"]:::held
    n217["The resolution returns only what it is given<br/><small>Requirement</small>"]:::held
    n218["Criteria of the closed resolution<br/><small>Acceptance criteria</small>"]:::held
    n219["Complete declaration<br/><small>Requirement</small>"]:::held
    n220["Criteria of the complete declaration<br/><small>Acceptance criteria</small>"]:::held
    n221["Complete declaration of a view<br/><small>Requirement</small>"]:::held
    n222["Criteria of the declaration of a view<br/><small>Acceptance criteria</small>"]:::held
    n223["A hole says what is wrong by its code<br/><small>Requirement</small>"]:::held
    n224["Criteria of the code of a hole<br/><small>Acceptance criteria</small>"]:::held
    n225["Produces only the intermediate format<br/><small>Requirement</small>"]:::held
    n226["Criteria of the intermediate format<br/><small>Acceptance criteria</small>"]:::held
    n227["The resolution does not depend on the order<br/><small>Requirement</small>"]:::held
    n228["Criteria of the resolution in any order<br/><small>Acceptance criteria</small>"]:::held
    n229["Same input, same answer<br/><small>Requirement</small>"]:::held
    n230["Criteria of the same answer<br/><small>Acceptance criteria</small>"]:::held
    n231["Kinds and views that can be trusted<br/><small>Goal</small>"]:::neutral
    n232["Without evidence, the status is unknown<br/><small>Requirement</small>"]:::held
    n233["Criteria of the status without evidence<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph libraries["Trame · Libraries"]
    n234["What belongs to a library<br/><small>Requirement</small>"]:::held
    n235["Criteria of what belongs to a library<br/><small>Acceptance criteria</small>"]:::held
    n236["Names of a library's releases<br/><small>Decision</small>"]:::neutral
    n237["A release is settled<br/><small>Requirement</small>"]:::held
    n238["Criteria of a settled release<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph messages["Trame · Messages"]
    n239["Messages of an advance<br/><small>Message catalog</small>"]:::neutral
    n240["Messages of the commands<br/><small>Message catalog</small>"]:::neutral
    n241["Messages of the compiler<br/><small>Message catalog</small>"]:::neutral
    n242["A catalog counts in its language<br/><small>Architecture decision</small>"]:::held
    n243["Messages of the drivers<br/><small>Message catalog</small>"]:::neutral
    n244["Words of Trame's views<br/><small>Message catalog</small>"]:::neutral
    n245["Words of the kinds<br/><small>Message catalog</small>"]:::neutral
    n246["Language<br/><small>Decision</small>"]:::neutral
    n247["Messages of the laws<br/><small>Message catalog</small>"]:::neutral
    n248["Messages of the outputs<br/><small>Message catalog</small>"]:::neutral
    n249["Messages of the platform<br/><small>Message catalog</small>"]:::neutral
    n250["Messages of the scenarios<br/><small>Message catalog</small>"]:::neutral
    n251["Messages of the views<br/><small>Message catalog</small>"]:::neutral
    n252["Words of the views<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Trame · Packages"]
    n253["Grammar of Bash<br/><small>Package</small>"]:::held
    n254["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n255["Grammar of CSS<br/><small>Package</small>"]:::held
    n256["The renderers of documents<br/><small>Package</small>"]:::neutral
    n257["esbuild<br/><small>Package</small>"]:::held
    n258["The commands every project runs<br/><small>Package</small>"]:::neutral
    n259["Grammar of HCL<br/><small>Package</small>"]:::held
    n260["Grammar of HTML<br/><small>Package</small>"]:::held
    n261["The judgment<br/><small>Package</small>"]:::neutral
    n262["The questions of the machine<br/><small>Package</small>"]:::neutral
    n263["Types of Node.js<br/><small>Package</small>"]:::held
    n264["npm's clean install<br/><small>Standard</small>"]:::neutral
    n265["npm<br/><small>Package</small>"]:::neutral
    n266["npm's lockfile<br/><small>Standard</small>"]:::neutral
    n267["Audit of the packages<br/><small>Decision</small>"]:::neutral
    n268["The people of the repository<br/><small>Package</small>"]:::neutral
    n269["The signatures<br/><small>Package</small>"]:::neutral
    n270["The standard library<br/><small>Package</small>"]:::neutral
    n271["tsx<br/><small>Package</small>"]:::held
    n272["Grammar of TypeScript<br/><small>Package</small>"]:::held
    n273["TypeScript<br/><small>Package</small>"]:::held
    n274["TypeScript 7<br/><small>Package</small>"]:::held
    n275["Order of versions<br/><small>Function</small>"]:::held
    n276["web-tree-sitter<br/><small>Package</small>"]:::held
    n277["Grammar of YAML<br/><small>Package</small>"]:::held
  end
  subgraph page["Trame · The page"]
    n278["Bundle of the page<br/><small>Decision</small>"]:::neutral
    n279["How the engine makes a page<br/><small>Technical choice</small>"]:::held
    n280["The page's program<br/><small>Decision</small>"]:::neutral
    n281["The page is the library's<br/><small>Architecture decision</small>"]:::held
  end
  subgraph platform["Trame · Platform"]
    n282["One place for every engine<br/><small>Function</small>"]:::held
    n283["Amendments go in the sources<br/><small>Technical choice</small>"]:::held
    n284["Checked by TypeScript 7<br/><small>Implementation</small>"]:::held
    n285["Checked by TypeScript 6<br/><small>Implementation</small>"]:::neutral
    n286["The TypeScript compiler reads the declarations<br/><small>Technical choice</small>"]:::held
    n287["System files, for reading<br/><small>Implementation</small>"]:::held
    n288["Trees on disk<br/><small>Implementation</small>"]:::held
    n289["System files, for writing<br/><small>Implementation</small>"]:::held
    n290["Each origin its source<br/><small>Technical choice</small>"]:::held
    n291["Where the engine's own files are<br/><small>Decision</small>"]:::neutral
    n292["The engine's own files sit beside its code<br/><small>Technical choice</small>"]:::held
    n293["esbuild<br/><small>Implementation</small>"]:::unknown
    n294["esbuild bundles the page's program<br/><small>Technical choice</small>"]:::unknown
    n295["Example process<br/><small>Function</small>"]:::held
    n296["Example project<br/><small>Decision</small>"]:::neutral
    n297["Scenarios write in memory, over the disk<br/><small>Technical choice</small>"]:::held
    n298["Scenarios run in memory<br/><small>Technical choice</small>"]:::held
    n299["Amendments in place<br/><small>Implementation</small>"]:::held
    n300["Lines shown on an exit in test<br/><small>Decision</small>"]:::neutral
    n301["Packages by their local path<br/><small>Implementation</small>"]:::held
    n302["Packages from the local registry<br/><small>Implementation</small>"]:::held
    n303["Where the local registry is<br/><small>Decision</small>"]:::neutral
    n304["What the scenarios run is measured by V8<br/><small>Technical choice</small>"]:::held
    n305["What the scenarios run is measured by V8<br/><small>Architecture decision</small>"]:::held
    n306["Files in memory, over the disk<br/><small>Implementation</small>"]:::held
    n307["Temporary directories in memory<br/><small>Decision</small>"]:::neutral
    n308["Terminal in memory<br/><small>Function</small>"]:::held
    n309["Command line<br/><small>Implementation</small>"]:::held
    n310["SHA-256 hashes<br/><small>Implementation</small>"]:::held
    n311["On a machine, Node.js reads, writes and runs<br/><small>Technical choice</small>"]:::held
    n312["Node paths<br/><small>Implementation</small>"]:::held
    n313["NodePlatform<br/><small>Technical choice</small>"]:::held
    n314["Node process<br/><small>Implementation</small>"]:::held
    n315["Node programs<br/><small>Implementation</small>"]:::held
    n316["Node terminal<br/><small>Implementation</small>"]:::held
    n317["No installer in test<br/><small>Implementation</small>"]:::held
    n318["No registry in test<br/><small>Function</small>"]:::held
    n319["npm installs<br/><small>Implementation</small>"]:::held
    n320["npm on this machine<br/><small>Technical choice</small>"]:::unknown
    n321["npm's reports<br/><small>Implementation</small>"]:::held
    n322["The sources of the origins are chosen<br/><small>Architecture decision</small>"]:::held
    n323["The origins of the scenarios<br/><small>Technical choice</small>"]:::held
    n324["Packages by their origin<br/><small>Implementation</small>"]:::held
    n325["Each package comes from where its reference says<br/><small>Technical choice</small>"]:::held
    n326["A project reaches Trame from npm<br/><small>Architecture decision</small>"]:::unknown
    n327["Readings are kept on disk, by the code that reads<br/><small>Technical choice</small>"]:::held
    n328["Readings kept on disk<br/><small>Implementation</small>"]:::held
    n329["TypeScript compiler<br/><small>Implementation</small>"]:::held
    n330["Results kept in the process<br/><small>Implementation</small>"]:::held
    n331["A run is kept while what it reads is as it was<br/><small>Technical choice</small>"]:::held
    n332["Runs kept in the process<br/><small>Implementation</small>"]:::held
    n333["In the scenarios, runs are kept in the process<br/><small>Technical choice</small>"]:::held
    n334["On a machine, runs are kept on disk<br/><small>Technical choice</small>"]:::held
    n335["Runs kept on disk<br/><small>Implementation</small>"]:::held
    n336["Stopped clock<br/><small>Function</small>"]:::held
    n337["System clock<br/><small>Implementation</small>"]:::held
    n338["Day of the scenarios<br/><small>Decision</small>"]:::neutral
    n339["Time of the scenarios<br/><small>Decision</small>"]:::neutral
    n340["Trame's names on npm<br/><small>Technical choice</small>"]:::unknown
    n341["Trame's prelude<br/><small>Implementation</small>"]:::held
    n342["tree-sitter reads the bodies<br/><small>Technical choice</small>"]:::held
    n343["tsx loader<br/><small>Implementation</small>"]:::held
    n344["tsx runs TypeScript<br/><small>Technical choice</small>"]:::held
    n345["Types checked by TypeScript 7<br/><small>Technical choice</small>"]:::held
    n346["Runner of TypeScript<br/><small>Decision</small>"]:::neutral
    n347["V8's coverage<br/><small>Implementation</small>"]:::held
    n348["tree-sitter in WebAssembly<br/><small>Implementation</small>"]:::held
  end
  subgraph principles["Trame · Principles"]
    n349["Who acts is declared<br/><small>Architecture decision</small>"]:::held
    n350["An amendment sits beside the value it changes<br/><small>Architecture decision</small>"]:::held
    n351["A change to a node is a claim<br/><small>Architecture decision</small>"]:::held
    n352["Trame runs the commands libraries offer<br/><small>Architecture decision</small>"]:::unknown
    n353["The data a product carries is a dataset<br/><small>Architecture decision</small>"]:::held
    n354["A product is delivered by a node of the graph<br/><small>Architecture decision</small>"]:::held
    n355["The engine: a graph like any product's<br/><small>Architecture decision</small>"]:::held
    n356["The engine is a provider, for Trame too<br/><small>Architecture decision</small>"]:::unknown
    n357["Every choice is a strategy of its domain<br/><small>Architecture decision</small>"]:::held
    n358["A literal in a body is an error<br/><small>Architecture decision</small>"]:::held
    n359["Evidence is sealed as its project chooses<br/><small>Architecture decision</small>"]:::unknown
    n360["Generations: frozen engines<br/><small>Architecture decision</small>"]:::held
    n361["The graph is written in TypeScript<br/><small>Architecture decision</small>"]:::held
    n362["The graph: the description of a product<br/><small>Architecture decision</small>"]:::held
    n363["The source carries the history<br/><small>Architecture decision</small>"]:::held
    n364["A key is made of its parts<br/><small>Architecture decision</small>"]:::held
    n365["A library is a Trame project, imported by path<br/><small>Architecture decision</small>"]:::held
    n366["A library is imported by its name<br/><small>Architecture decision</small>"]:::held
    n367["Every question of the machine is an add-on<br/><small>Architecture decision</small>"]:::unknown
    n368["Code holds no hidden decision<br/><small>Architecture decision</small>"]:::held
    n369["The prelude and the compiler know no kind of node<br/><small>Architecture decision</small>"]:::held
    n370["A literal in a kind or a view is an error<br/><small>Architecture decision</small>"]:::held
    n371["One output for each reader<br/><small>Architecture decision</small>"]:::held
    n372["The traversal API is the only way to read the graph<br/><small>Architecture decision</small>"]:::held
    n373["A package is used by its name<br/><small>Architecture decision</small>"]:::held
    n374["What a command does is played in memory first<br/><small>Architecture decision</small>"]:::held
    n375["The prelude: the runtime of the language<br/><small>Architecture decision</small>"]:::held
    n376["A project chooses the parts it publishes<br/><small>Architecture decision</small>"]:::held
    n377["A reading is kept by the code that reads<br/><small>Architecture decision</small>"]:::held
    n378["A part of a value is removed by a removal<br/><small>Architecture decision</small>"]:::held
    n379["A rule's cases are measured<br/><small>Architecture decision</small>"]:::held
    n380["A run is kept while what it reads is as it was<br/><small>Architecture decision</small>"]:::held
    n381["A scenario decides for itself<br/><small>Architecture decision</small>"]:::held
    n382["Trame's SDLC runs with std's tooling<br/><small>Architecture decision</small>"]:::unknown
    n383["A version ships through the graph<br/><small>Architecture decision</small>"]:::held
    n384["A technology is chosen in one node<br/><small>Architecture decision</small>"]:::unknown
    n385["Trame builds Trame<br/><small>Architecture decision</small>"]:::held
    n386["Types checked by TypeScript 7<br/><small>Architecture decision</small>"]:::held
    n387["An undecided value blocks; it does not crash<br/><small>Architecture decision</small>"]:::held
    n388["Without evidence, a status is unknown<br/><small>Architecture decision</small>"]:::held
    n389["Kinds and views: the vocabulary, as reviewed files<br/><small>Architecture decision</small>"]:::held
    n390["The words are in catalogs<br/><small>Architecture decision</small>"]:::held
  end
  subgraph product["Trame · Product"]
    n391["Candidate dates<br/><small>Decision</small>"]:::neutral
    n392["Claim sets<br/><small>Decision</small>"]:::neutral
    n393["A specification that runs<br/><small>Goal</small>"]:::neutral
    n394["A technology is changed in one node<br/><small>Goal</small>"]:::neutral
    n395["Nodes drawn per kind<br/><small>Decision</small>"]:::neutral
    n396["Owners drawn at random<br/><small>Decision</small>"]:::neutral
    n397["Values drawn by the laws<br/><small>Decision</small>"]:::neutral
    n398["Sort problems by severity<br/><small>Requirement</small>"]:::held
    n399["Criteria of the sort by severity<br/><small>Acceptance criteria</small>"]:::held
    n400["A single source of truth<br/><small>Goal</small>"]:::neutral
    n401["Every choice is a strategy of its domain<br/><small>Goal</small>"]:::neutral
    n402["Values drawn by the laws of a structure<br/><small>Decision</small>"]:::neutral
    n403["What is generic is written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Trame · Releases"]
    n404["Generation 1<br/><small>Release</small>"]:::neutral
    n405["Generation 10<br/><small>Release</small>"]:::neutral
    n406["Generation 100<br/><small>Release</small>"]:::neutral
    n407["Generation 101<br/><small>Release</small>"]:::neutral
    n408["Generation 102<br/><small>Release</small>"]:::neutral
    n409["Generation 103<br/><small>Release</small>"]:::neutral
    n410["Generation 104<br/><small>Release</small>"]:::neutral
    n411["Generation 105<br/><small>Release</small>"]:::neutral
    n412["Generation 106<br/><small>Release</small>"]:::neutral
    n413["Generation 107<br/><small>Release</small>"]:::neutral
    n414["Generation 108<br/><small>Release</small>"]:::neutral
    n415["Generation 109<br/><small>Release</small>"]:::neutral
    n416["Generation 11<br/><small>Release</small>"]:::neutral
    n417["Generation 110<br/><small>Release</small>"]:::neutral
    n418["Generation 111<br/><small>Release</small>"]:::neutral
    n419["Generation 112<br/><small>Release</small>"]:::neutral
    n420["Generation 113<br/><small>Release</small>"]:::neutral
    n421["Generation 114<br/><small>Release</small>"]:::neutral
    n422["Generation 115<br/><small>Release</small>"]:::neutral
    n423["Generation 116<br/><small>Release</small>"]:::neutral
    n424["Generation 117<br/><small>Release</small>"]:::neutral
    n425["Generation 118<br/><small>Release</small>"]:::neutral
    n426["Generation 119<br/><small>Release</small>"]:::neutral
    n427["Generation 12<br/><small>Release</small>"]:::neutral
    n428["Generation 120<br/><small>Release</small>"]:::neutral
    n429["Generation 121<br/><small>Release</small>"]:::neutral
    n430["Generation 122<br/><small>Release</small>"]:::neutral
    n431["Generation 123<br/><small>Release</small>"]:::neutral
    n432["Generation 124<br/><small>Release</small>"]:::neutral
    n433["Generation 125<br/><small>Release</small>"]:::neutral
    n434["Generation 126<br/><small>Release</small>"]:::neutral
    n435["Generation 127<br/><small>Release</small>"]:::neutral
    n436["Generation 128<br/><small>Release</small>"]:::neutral
    n437["Generation 129<br/><small>Release</small>"]:::neutral
    n438["Generation 13<br/><small>Release</small>"]:::neutral
    n439["Generation 130<br/><small>Release</small>"]:::neutral
    n440["Generation 131<br/><small>Release</small>"]:::neutral
    n441["Generation 132<br/><small>Release</small>"]:::neutral
    n442["Generation 133<br/><small>Release</small>"]:::neutral
    n443["Generation 134<br/><small>Release</small>"]:::neutral
    n444["Generation 135<br/><small>Release</small>"]:::neutral
    n445["Generation 136<br/><small>Release</small>"]:::neutral
    n446["Generation 137<br/><small>Release</small>"]:::neutral
    n447["Generation 138<br/><small>Release</small>"]:::neutral
    n448["Generation 139<br/><small>Release</small>"]:::neutral
    n449["Generation 14<br/><small>Release</small>"]:::neutral
    n450["Generation 140<br/><small>Release</small>"]:::neutral
    n451["Generation 141<br/><small>Release</small>"]:::neutral
    n452["Generation 142<br/><small>Release</small>"]:::neutral
    n453["Generation 143<br/><small>Release</small>"]:::neutral
    n454["Generation 144<br/><small>Release</small>"]:::neutral
    n455["Generation 145<br/><small>Release</small>"]:::neutral
    n456["Generation 146<br/><small>Release</small>"]:::neutral
    n457["Generation 147<br/><small>Release</small>"]:::neutral
    n458["Generation 148<br/><small>Release</small>"]:::neutral
    n459["Generation 149<br/><small>Release</small>"]:::neutral
    n460["Generation 15<br/><small>Release</small>"]:::neutral
    n461["Generation 150<br/><small>Release</small>"]:::neutral
    n462["Generation 151<br/><small>Release</small>"]:::neutral
    n463["Generation 152<br/><small>Release</small>"]:::neutral
    n464["Generation 153<br/><small>Release</small>"]:::neutral
    n465["Generation 154<br/><small>Release</small>"]:::neutral
    n466["Generation 155<br/><small>Release</small>"]:::neutral
    n467["Generation 156<br/><small>Release</small>"]:::neutral
    n468["Generation 157<br/><small>Release</small>"]:::neutral
    n469["Generation 158<br/><small>Release</small>"]:::neutral
    n470["Generation 159<br/><small>Release</small>"]:::neutral
    n471["Generation 16<br/><small>Release</small>"]:::neutral
    n472["Generation 160<br/><small>Release</small>"]:::neutral
    n473["Generation 161<br/><small>Release</small>"]:::neutral
    n474["Generation 162<br/><small>Release</small>"]:::neutral
    n475["Generation 163<br/><small>Release</small>"]:::neutral
    n476["Generation 164<br/><small>Release</small>"]:::neutral
    n477["Generation 165<br/><small>Release</small>"]:::neutral
    n478["Generation 166<br/><small>Release</small>"]:::neutral
    n479["Generation 167<br/><small>Release</small>"]:::neutral
    n480["Generation 168<br/><small>Release</small>"]:::neutral
    n481["Generation 169<br/><small>Release</small>"]:::neutral
    n482["Generation 17<br/><small>Release</small>"]:::neutral
    n483["Generation 170<br/><small>Release</small>"]:::neutral
    n484["Generation 171<br/><small>Release</small>"]:::neutral
    n485["Generation 172<br/><small>Release</small>"]:::neutral
    n486["Generation 173<br/><small>Release</small>"]:::neutral
    n487["Generation 174<br/><small>Release</small>"]:::neutral
    n488["Generation 18<br/><small>Release</small>"]:::neutral
    n489["Generation 19<br/><small>Release</small>"]:::neutral
    n490["Generation 2<br/><small>Release</small>"]:::neutral
    n491["Generation 20<br/><small>Release</small>"]:::neutral
    n492["Generation 21<br/><small>Release</small>"]:::neutral
    n493["Generation 22<br/><small>Release</small>"]:::neutral
    n494["Generation 23<br/><small>Release</small>"]:::neutral
    n495["Generation 24<br/><small>Release</small>"]:::neutral
    n496["Generation 25<br/><small>Release</small>"]:::neutral
    n497["Generation 26<br/><small>Release</small>"]:::neutral
    n498["Generation 27<br/><small>Release</small>"]:::neutral
    n499["Generation 28<br/><small>Release</small>"]:::neutral
    n500["Generation 29<br/><small>Release</small>"]:::neutral
    n501["Generation 3<br/><small>Release</small>"]:::neutral
    n502["Generation 30<br/><small>Release</small>"]:::neutral
    n503["Generation 31<br/><small>Release</small>"]:::neutral
    n504["Generation 32<br/><small>Release</small>"]:::neutral
    n505["Generation 33<br/><small>Release</small>"]:::neutral
    n506["Generation 34<br/><small>Release</small>"]:::neutral
    n507["Generation 35<br/><small>Release</small>"]:::neutral
    n508["Generation 36<br/><small>Release</small>"]:::neutral
    n509["Generation 37<br/><small>Release</small>"]:::neutral
    n510["Generation 38<br/><small>Release</small>"]:::neutral
    n511["Generation 39<br/><small>Release</small>"]:::neutral
    n512["Generation 4<br/><small>Release</small>"]:::neutral
    n513["Generation 40<br/><small>Release</small>"]:::neutral
    n514["Generation 41<br/><small>Release</small>"]:::neutral
    n515["Generation 42<br/><small>Release</small>"]:::neutral
    n516["Generation 43<br/><small>Release</small>"]:::neutral
    n517["Generation 44<br/><small>Release</small>"]:::neutral
    n518["Generation 45<br/><small>Release</small>"]:::neutral
    n519["Generation 46<br/><small>Release</small>"]:::neutral
    n520["Generation 47<br/><small>Release</small>"]:::neutral
    n521["Generation 48<br/><small>Release</small>"]:::neutral
    n522["Generation 49<br/><small>Release</small>"]:::neutral
    n523["Generation 5<br/><small>Release</small>"]:::neutral
    n524["Generation 50<br/><small>Release</small>"]:::neutral
    n525["Generation 51<br/><small>Release</small>"]:::neutral
    n526["Generation 52<br/><small>Release</small>"]:::neutral
    n527["Generation 53<br/><small>Release</small>"]:::neutral
    n528["Generation 54<br/><small>Release</small>"]:::neutral
    n529["Generation 55<br/><small>Release</small>"]:::neutral
    n530["Generation 56<br/><small>Release</small>"]:::neutral
    n531["Generation 57<br/><small>Release</small>"]:::neutral
    n532["Generation 58<br/><small>Release</small>"]:::neutral
    n533["Generation 59<br/><small>Release</small>"]:::neutral
    n534["Generation 6<br/><small>Release</small>"]:::neutral
    n535["Generation 60<br/><small>Release</small>"]:::neutral
    n536["Generation 61<br/><small>Release</small>"]:::neutral
    n537["Generation 62<br/><small>Release</small>"]:::neutral
    n538["Generation 63<br/><small>Release</small>"]:::neutral
    n539["Generation 64<br/><small>Release</small>"]:::neutral
    n540["Generation 65<br/><small>Release</small>"]:::neutral
    n541["Generation 66<br/><small>Release</small>"]:::neutral
    n542["Generation 67<br/><small>Release</small>"]:::neutral
    n543["Generation 68<br/><small>Release</small>"]:::neutral
    n544["Generation 69<br/><small>Release</small>"]:::neutral
    n545["Generation 7<br/><small>Release</small>"]:::neutral
    n546["Generation 70<br/><small>Release</small>"]:::neutral
    n547["Generation 71<br/><small>Release</small>"]:::neutral
    n548["Generation 72<br/><small>Release</small>"]:::neutral
    n549["Generation 73<br/><small>Release</small>"]:::neutral
    n550["Generation 74<br/><small>Release</small>"]:::neutral
    n551["Generation 75<br/><small>Release</small>"]:::neutral
    n552["Generation 76<br/><small>Release</small>"]:::neutral
    n553["Generation 77<br/><small>Release</small>"]:::neutral
    n554["Generation 78<br/><small>Release</small>"]:::neutral
    n555["Generation 79<br/><small>Release</small>"]:::neutral
    n556["Generation 8<br/><small>Release</small>"]:::neutral
    n557["Generation 80<br/><small>Release</small>"]:::neutral
    n558["Generation 81<br/><small>Release</small>"]:::neutral
    n559["Generation 82<br/><small>Release</small>"]:::neutral
    n560["Generation 83<br/><small>Release</small>"]:::neutral
    n561["Generation 84<br/><small>Release</small>"]:::neutral
    n562["Generation 85<br/><small>Release</small>"]:::neutral
    n563["Generation 86<br/><small>Release</small>"]:::neutral
    n564["Generation 87<br/><small>Release</small>"]:::neutral
    n565["Generation 88<br/><small>Release</small>"]:::neutral
    n566["Generation 89<br/><small>Release</small>"]:::neutral
    n567["Generation 9<br/><small>Release</small>"]:::neutral
    n568["Generation 90<br/><small>Release</small>"]:::neutral
    n569["Generation 91<br/><small>Release</small>"]:::neutral
    n570["Generation 92<br/><small>Release</small>"]:::neutral
    n571["Generation 93<br/><small>Release</small>"]:::neutral
    n572["Generation 94<br/><small>Release</small>"]:::neutral
    n573["Generation 95<br/><small>Release</small>"]:::neutral
    n574["Generation 96<br/><small>Release</small>"]:::neutral
    n575["Generation 97<br/><small>Release</small>"]:::neutral
    n576["Generation 98<br/><small>Release</small>"]:::neutral
    n577["Generation 99<br/><small>Release</small>"]:::neutral
  end
  subgraph rendering["Trame · Rendering"]
    n578["The formats of a command's documents<br/><small>Technical choice</small>"]:::held
    n579["Documents in Markdown<br/><small>Technical choice</small>"]:::held
    n580["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n581["Kinds and views say what; renderers say how<br/><small>Architecture decision</small>"]:::held
    n582["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n583["The page in HTML<br/><small>Technical choice</small>"]:::held
    n584["Trame's documents, rendered by the library of documents<br/><small>Architecture decision</small>"]:::held
    n585["Figures in the terminal, as text<br/><small>Technical choice</small>"]:::held
    n586["The terminal in plain text<br/><small>Technical choice</small>"]:::held
  end
  subgraph scenarios["Trame · Scenarios"]
    n587["Add-ons, in the order chosen<br/><small>Scenario</small>"]:::held
    n588["What an audience asks is written before the body<br/><small>Scenario</small>"]:::held
    n589["An entry point for callers to identify, in the example<br/><small>Decision</small>"]:::neutral
    n590["A body amended runs amended<br/><small>Scenario</small>"]:::held
    n591["A day an amendment of a body is in force<br/><small>Decision</small>"]:::neutral
    n592["Each branch classed by what decides it<br/><small>Scenario</small>"]:::held
    n593["Branches to class<br/><small>Decision</small>"]:::neutral
    n594["The described engine compiles the example<br/><small>Scenario</small>"]:::held
    n595["V8 counts each way<br/><small>Scenario</small>"]:::held
    n596["The documents write in the decided language<br/><small>Scenario</small>"]:::held
    n597["How the documents write what they show, checked<br/><small>Decision</small>"]:::neutral
    n598["EngineReckons<br/><small>Scenario</small>"]:::held
    n599["Shape of the example<br/><small>Decision</small>"]:::neutral
    n600["C7: the example plays signing in and being admitted (SignedInDrivers), the rules that guard a reservation<br/><small>Amendment</small>"]:::neutral
    n601["Expected differences on the example<br/><small>Decision</small>"]:::neutral
    n602["The names the sample add-ons give, and the order a choice gives them in: the second first.<br/><small>Decision</small>"]:::neutral
    n603["The first sample add-on<br/><small>Function</small>"]:::held
    n604["The graph as before<br/><small>Scenario</small>"]:::held
    n605["An entry point guarded by rules, in the example<br/><small>Decision</small>"]:::neutral
    n606["C7, the end: the example's support cancels only up to the agent's limit, a third rule that guards (AboveTheirLimit)<br/><small>Amendment</small>"]:::neutral
    n607["The rules that guard an entry point are built with it<br/><small>Scenario</small>"]:::held
    n608["What the scenario of the judgment answers<br/><small>Decision</small>"]:::neutral
    n609["A project judges harder, never softer<br/><small>Scenario</small>"]:::held
    n610["The laws of the kinds hold<br/><small>Scenario</small>"]:::held
    n611["What the engine's reckoning is checked with<br/><small>Decision</small>"]:::neutral
    n612["A sample extension point<br/><small>Port</small>"]:::neutral
    n613["The sample add-ons, second first<br/><small>Technical choice</small>"]:::held
    n614["The second sample add-on<br/><small>Function</small>"]:::held
    n615["A file with a type error<br/><small>Decision</small>"]:::neutral
    n616["TypeScript 7 checks as TypeScript 6 does<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["Trame · SDLC"]
    n617["Advance<br/><small>Entry point</small>"]:::held
    n618["A generation advanced in one command<br/><small>Scenario</small>"]:::held
    n619["Who advances, and what changes<br/><small>Decision</small>"]:::neutral
    n620["Set the repository's settings<br/><small>Entry point</small>"]:::held
    n621["The decisions of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n622["The rules of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n623["GitHub merges once it holds, asked in a session<br/><small>Technical choice</small>"]:::unknown
    n624["GitHub merges once it holds, asked by its command line<br/><small>Technical choice</small>"]:::unknown
    n625["The candidate is checked by programs<br/><small>Obligation</small>"]:::neutral
    n626["The candidate plays the laws<br/><small>Check</small>"]:::held
    n627["The candidate runs on the machine<br/><small>Check</small>"]:::held
    n628["The commands Trame takes from std<br/><small>Technical choice</small>"]:::held
    n629["The commands Trame takes from libs/commands<br/><small>Technical choice</small>"]:::unknown
    n630["What the scenarios run is measured<br/><small>Check</small>"]:::held
    n631["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n632["The candidate engine<br/><small>Artefact</small>"]:::held
    n633["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n634["The engine is verified<br/><small>Obligation</small>"]:::neutral
    n635["How a generation is made<br/><small>Policy</small>"]:::neutral
    n636["The language's generations, on npm<br/><small>Implementation</small>"]:::unknown
    n637["Trame's generations published from a machine<br/><small>Technical choice</small>"]:::unknown
    n638["The graph page<br/><small>Artefact</small>"]:::held
    n639["How the graph page is opened<br/><small>Decision</small>"]:::neutral
    n640["The graph page opens<br/><small>Check</small>"]:::held
    n641["What the scenario of the graph page shows<br/><small>Decision</small>"]:::neutral
    n642["What the graph page is asked<br/><small>Function</small>"]:::held
    n643["How a generation advances<br/><small>Decision</small>"]:::neutral
    n644["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n645["The keys our people declare are those GitHub publishes<br/><small>Check</small>"]:::unknown
    n646["The language serves what it says<br/><small>Obligation</small>"]:::neutral
    n647["The machine has what Trame needs<br/><small>Check</small>"]:::unknown
    n648["How the repository merges into main<br/><small>Decision</small>"]:::neutral
    n649["D2, decided on 4 and 5 December: the repository's site is published on GitHub Pages by its workflow (SiteWorkflow)<br/><small>Amendment</small>"]:::neutral
    n650["C7: libs/access is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n651["C4: libs/signatures is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n652["Trame's maintainers<br/><small>Role</small>"]:::neutral
    n653["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n654["How a change merges<br/><small>Policy</small>"]:::neutral
    n655["The next generation<br/><small>Shipment</small>"]:::held
    n656["How a generation is published on npm<br/><small>Decision</small>"]:::neutral
    n657["The npm workflow<br/><small>Artefact</small>"]:::held
    n658["One site, made from the graphs<br/><small>Architecture decision</small>"]:::unknown
    n659["On npm<br/><small>Shipment</small>"]:::unknown
    n660["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
    n661["Open the graph page<br/><small>Entry point</small>"]:::held
    n662["Trame's settings, as std's commands read them<br/><small>Scenario</small>"]:::held
    n663["Trame's history is read on GitHub<br/><small>Scenario</small>"]:::held
    n664["Trame's history, on GitHub<br/><small>Technical choice</small>"]:::held
    n665["The machines Trame runs on<br/><small>Decision</small>"]:::neutral
    n666["What the machine runs, for Trame<br/><small>Function</small>"]:::unknown
    n667["Trame's page carries its day, and links to its history<br/><small>Architecture decision</small>"]:::held
    n668["Where Trame is, on the machine<br/><small>Technical choice</small>"]:::held
    n669["Where Trame is on GitHub<br/><small>Function</small>"]:::held
    n670["How a version is carried across Trame's repository<br/><small>Function</small>"]:::held
    n671["How Trame's pull requests are opened<br/><small>Function</small>"]:::held
    n672["Trame's settings in the scenarios<br/><small>Technical choice</small>"]:::held
    n673["How Trame's site is made<br/><small>Function</small>"]:::held
    n674["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n675["trame plan runs in the engine<br/><small>Check</small>"]:::unknown
    n676["The repository brought onto npm by one command<br/><small>Architecture decision</small>"]:::unknown
    n677["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n678["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n679["Read the repository's settings<br/><small>Entry point</small>"]:::held
    n680["The repository's projects<br/><small>Decision</small>"]:::neutral
    n681["C7: libs/access is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n682["C4: libs/signatures is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n683["Trame in public: libs/npm is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n684["The repository is read from GitHub<br/><small>Check</small>"]:::unknown
    n685["The repository left by hand, in the scenario<br/><small>Decision</small>"]:::neutral
    n686["The repository as decided<br/><small>Shipment</small>"]:::unknown
    n687["The repository's work on a machine<br/><small>Technical choice</small>"]:::unknown
    n688["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n689["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n690["The SDLC on the machine<br/><small>Technical choice</small>"]:::unknown
    n691["What the programs of Trame's SDLC say<br/><small>Message catalog</small>"]:::neutral
    n692["How the repository is set<br/><small>Policy</small>"]:::neutral
    n693["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
    n694["The repository's site<br/><small>Artefact</small>"]:::unknown
    n695["The way of the site<br/><small>Policy</small>"]:::neutral
    n696["The site Trame takes from std<br/><small>Technical choice</small>"]:::held
    n697["When the site is made on GitHub<br/><small>Decision</small>"]:::neutral
    n698["C7: libs/access is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n699["C4: libs/signatures is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n700["The site on GitHub Pages<br/><small>Shipment</small>"]:::unknown
    n701["What the repository's site holds<br/><small>Decision</small>"]:::neutral
    n702["The site's workflow<br/><small>Artefact</small>"]:::held
    n703["What it states, published<br/><small>Obligation</small>"]:::neutral
    n704["The engine<br/><small>Artefact</small>"]:::unknown
    n705["The engine on npm<br/><small>Architecture decision</small>"]:::unknown
    n706["Trame's repository<br/><small>Decision</small>"]:::neutral
    n707["Trame's SDLC<br/><small>Component</small>"]:::neutral
    n708["What the machine must also have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph shipping["Trame · Shipping"]
    n709["Every way, checked<br/><small>Technical choice</small>"]:::held
    n710["The key git signs with<br/><small>Technical choice</small>"]:::held
    n711["A measure recorded<br/><small>Function</small>"]:::held
    n712["Where measures are kept<br/><small>Decision</small>"]:::neutral
    n713["No key, in the scenarios<br/><small>Technical choice</small>"]:::held
    n714["Our keys, read on GitHub<br/><small>Technical choice</small>"]:::unknown
    n715["Trame's ways of sealing<br/><small>Technical choice</small>"]:::held
    n716["The fingerprint of a program<br/><small>Decision</small>"]:::neutral
    n717["Who a program is given<br/><small>Function</small>"]:::held
    n718["Evidence of the SDLC<br/><small>Function</small>"]:::held
    n719["The ways of sealing, in the scenarios<br/><small>Technical choice</small>"]:::held
    n720["The plan of a run elsewhere<br/><small>Function</small>"]:::held
    n721["Ship only what holds<br/><small>Requirement</small>"]:::held
    n722["Criteria of shipping only what holds<br/><small>Acceptance criteria</small>"]:::held
    n723["Where the SDLC's evidence is kept<br/><small>Decision</small>"]:::neutral
  end
  subgraph standards["Trame · Standards"]
    n724["The inspector protocol<br/><small>Standard</small>"]:::neutral
    n725["Source maps<br/><small>Standard</small>"]:::neutral
    n726["tree-sitter API<br/><small>Standard</small>"]:::neutral
    n727["TypeScript compiler API<br/><small>Standard</small>"]:::neutral
  end
  subgraph syntax["Trame · Syntax"]
    n728["What the engine's analyses answer<br/><small>Decision</small>"]:::neutral
    n729["What a check answered by a query reads<br/><small>Decision</small>"]:::neutral
    n730["Checks of a body<br/><small>Function</small>"]:::held
    n731["Captures<br/><small>Standard</small>"]:::neutral
    n732["Categories of literals<br/><small>Decision</small>"]:::neutral
    n733["How a literal is shown<br/><small>Decision</small>"]:::neutral
    n734["Roles of a literal<br/><small>Message catalog</small>"]:::neutral
    n735["tree-sitter says what it keeps aside<br/><small>Architecture decision</small>"]:::held
    n736["Every language is read alike, with tree-sitter<br/><small>Architecture decision</small>"]:::held
    n737["std's languages, read by the engine<br/><small>Technical choice</small>"]:::held
    n738["Syntax reader<br/><small>Function</small>"]:::held
  end
  subgraph terraform["Trame · Terraform"]
    n739["Attribute<br/><small>Syntax element</small>"]:::held
    n740["Comment<br/><small>Syntax element</small>"]:::held
    n741["Text<br/><small>Syntax element</small>"]:::held
    n742["HCL<br/><small>Standard</small>"]:::neutral
    n743["Value<br/><small>Syntax element</small>"]:::held
    n744["Module call<br/><small>Syntax element</small>"]:::held
    n745["Terraform<br/><small>Language</small>"]:::held
    n746["Checks of a Terraform module<br/><small>Function</small>"]:::held
    n747["What Terraform's resources may do<br/><small>Decision</small>"]:::neutral
    n748["Terraform modules<br/><small>Standard</small>"]:::neutral
    n749["Terraform's types<br/><small>Standard</small>"]:::neutral
    n750["Terraform writer<br/><small>Function</small>"]:::held
  end
  subgraph typescript["Trame · TypeScript"]
    n751["Names of a program<br/><small>Decision</small>"]:::neutral
    n752["TypeScript writer<br/><small>Function</small>"]:::held
  end
  n31 -->|Deployed in| n13
  n31 -->|Deployed in| n30
  n31 -->|Depends on| n5
  n35 -->|Serves| n401
  n35 -->|Depends on| n44
  n35 -->|Depends on| n37
  n35 -->|Depends on| n39
  n38 -->|Serves| n401
  n38 -->|Applied by| n39
  n38 -->|Applied by| n35
  n40 -->|Serves| n401
  n40 -->|Applied by| n36
  n40 -->|Applied by| n44
  n40 -->|Applied by| n37
  n40 -->|Applied by| n35
  n41 -->|Serves| n393
  n41 -->|Depends on| n42
  n45 -->|Serves| n393
  n45 -->|Applied by| n46
  n46 -->|In| n1
  n46 -->|Serves| n394
  n47 -->|Verifies| n124
  n47 -->|Verifies| n109
  n47 -->|In| n30
  n47 -->|Depends on| n124
  n47 -->|Depends on| n34
  n47 -->|Depends on| n20
  n47 -->|Depends on| n18
  n47 -->|Depends on| n143
  n47 -->|Depends on| n723
  n47 -->|Depends on| n48
  n47 -->|Depends on| n147
  n47 -->|Depends on| n250
  n49 -->|Verifies| n99
  n49 -->|Verifies| n177
  n49 -->|In| n30
  n49 -->|Depends on| n99
  n49 -->|Depends on| n21
  n49 -->|Depends on| n34
  n49 -->|Depends on| n29
  n49 -->|Depends on| n20
  n49 -->|Depends on| n18
  n49 -->|Depends on| n143
  n49 -->|Depends on| n6
  n49 -->|Depends on| n8
  n49 -->|Depends on| n147
  n49 -->|Depends on| n239
  n49 -->|Depends on| n50
  n49 -->|Depends on| n250
  n51 -->|Verifies| n99
  n51 -->|In| n30
  n51 -->|Depends on| n99
  n51 -->|Depends on| n21
  n51 -->|Depends on| n34
  n51 -->|Depends on| n29
  n51 -->|Depends on| n20
  n51 -->|Depends on| n18
  n51 -->|Depends on| n143
  n51 -->|Depends on| n6
  n51 -->|Depends on| n8
  n51 -->|Depends on| n147
  n51 -->|Depends on| n239
  n51 -->|Depends on| n50
  n51 -->|Depends on| n207
  n51 -->|Depends on| n240
  n51 -->|Depends on| n250
  n54 -->|Verifies| n738
  n54 -->|Verifies| n730
  n54 -->|Verifies| n348
  n54 -->|In| n30
  n54 -->|Depends on| n738
  n54 -->|Depends on| n730
  n54 -->|Depends on| n55
  n54 -->|Depends on| n243
  n54 -->|Depends on| n250
  n57 -->|Verifies| n309
  n57 -->|Verifies| n308
  n57 -->|In| n30
  n57 -->|Depends on| n5
  n57 -->|Depends on| n29
  n57 -->|Depends on| n147
  n57 -->|Depends on| n97
  n57 -->|Depends on| n249
  n57 -->|Depends on| n141
  n57 -->|Depends on| n250
  n58 -->|Verifies| n102
  n58 -->|Verifies| n103
  n58 -->|Verifies| n171
  n58 -->|Verifies| n752
  n58 -->|Verifies| n750
  n58 -->|Verifies| n211
  n58 -->|Verifies| n336
  n58 -->|In| n30
  n58 -->|Depends on| n102
  n58 -->|Depends on| n34
  n58 -->|Depends on| n29
  n58 -->|Depends on| n147
  n58 -->|Depends on| n143
  n58 -->|Depends on| n53
  n58 -->|Depends on| n138
  n58 -->|Depends on| n240
  n58 -->|Depends on| n250
  n59 -->|Verifies| n129
  n59 -->|In| n30
  n59 -->|Depends on| n129
  n59 -->|Depends on| n21
  n59 -->|Depends on| n34
  n59 -->|Depends on| n147
  n59 -->|Depends on| n53
  n59 -->|Depends on| n90
  n59 -->|Depends on| n250
  n60 -->|Verifies| n123
  n60 -->|In| n30
  n60 -->|Depends on| n123
  n60 -->|Depends on| n34
  n60 -->|Depends on| n29
  n60 -->|Depends on| n20
  n60 -->|Depends on| n18
  n60 -->|Depends on| n143
  n60 -->|Depends on| n147
  n60 -->|Depends on| n240
  n60 -->|Depends on| n250
  n61 -->|Verifies| n107
  n61 -->|Verifies| n194
  n61 -->|Verifies| n332
  n61 -->|Verifies| n154
  n61 -->|Verifies| n155
  n61 -->|Verifies| n159
  n61 -->|Verifies| n166
  n61 -->|Verifies| n161
  n61 -->|Verifies| n163
  n61 -->|Verifies| n164
  n61 -->|Verifies| n165
  n61 -->|Verifies| n162
  n61 -->|Verifies| n160
  n61 -->|In| n30
  n61 -->|Depends on| n107
  n61 -->|Depends on| n21
  n61 -->|Depends on| n29
  n61 -->|Depends on| n156
  n61 -->|Depends on| n147
  n61 -->|Depends on| n240
  n61 -->|Depends on| n250
  n62 -->|Verifies| n119
  n62 -->|Verifies| n191
  n62 -->|Verifies| n175
  n62 -->|Verifies| n202
  n62 -->|In| n30
  n62 -->|Depends on| n119
  n62 -->|Depends on| n147
  n62 -->|Depends on| n143
  n62 -->|Depends on| n250
  n63 -->|Verifies| n108
  n63 -->|Verifies| n718
  n63 -->|In| n30
  n63 -->|Depends on| n108
  n63 -->|Depends on| n718
  n63 -->|Depends on| n8
  n63 -->|Depends on| n20
  n63 -->|Depends on| n18
  n63 -->|Depends on| n143
  n63 -->|Depends on| n3
  n63 -->|Depends on| n48
  n63 -->|Depends on| n85
  n63 -->|Depends on| n250
  n64 -->|Verifies| n124
  n64 -->|Verifies| n109
  n64 -->|In| n30
  n64 -->|Depends on| n124
  n64 -->|Depends on| n34
  n64 -->|Depends on| n20
  n64 -->|Depends on| n18
  n64 -->|Depends on| n143
  n64 -->|Depends on| n723
  n64 -->|Depends on| n85
  n64 -->|Depends on| n147
  n64 -->|Depends on| n250
  n65 -->|Verifies| n111
  n65 -->|In| n30
  n65 -->|Depends on| n111
  n65 -->|Depends on| n89
  n65 -->|Depends on| n250
  n66 -->|Verifies| n112
  n66 -->|In| n30
  n66 -->|Depends on| n112
  n66 -->|Depends on| n34
  n66 -->|Depends on| n147
  n66 -->|Depends on| n250
  n67 -->|Verifies| n173
  n67 -->|Verifies| n193
  n67 -->|In| n30
  n67 -->|Depends on| n173
  n67 -->|Depends on| n21
  n67 -->|Depends on| n20
  n67 -->|Depends on| n3
  n67 -->|Depends on| n91
  n67 -->|Depends on| n85
  n67 -->|Depends on| n718
  n67 -->|Depends on| n8
  n67 -->|Depends on| n250
  n68 -->|Verifies| n132
  n68 -->|In| n30
  n68 -->|Depends on| n132
  n68 -->|Depends on| n173
  n68 -->|Depends on| n201
  n68 -->|Depends on| n20
  n68 -->|Depends on| n29
  n68 -->|Depends on| n147
  n68 -->|Depends on| n240
  n68 -->|Depends on| n250
  n69 -->|Verifies| n105
  n69 -->|Verifies| n121
  n69 -->|Verifies| n113
  n69 -->|In| n30
  n69 -->|Depends on| n105
  n69 -->|Depends on| n113
  n69 -->|Depends on| n21
  n69 -->|Depends on| n29
  n69 -->|Depends on| n147
  n69 -->|Depends on| n85
  n69 -->|Depends on| n250
  n70 -->|Verifies| n127
  n70 -->|Verifies| n209
  n70 -->|Verifies| n302
  n70 -->|In| n30
  n70 -->|Depends on| n127
  n70 -->|Depends on| n21
  n70 -->|Depends on| n34
  n70 -->|Depends on| n29
  n70 -->|Depends on| n20
  n70 -->|Depends on| n18
  n70 -->|Depends on| n143
  n70 -->|Depends on| n91
  n70 -->|Depends on| n85
  n70 -->|Depends on| n147
  n70 -->|Depends on| n250
  n70 -->|Depends on| n723
  n71 -->|Verifies| n134
  n71 -->|Verifies| n324
  n71 -->|Verifies| n301
  n71 -->|Verifies| n317
  n71 -->|In| n30
  n71 -->|Depends on| n134
  n71 -->|Depends on| n21
  n71 -->|Depends on| n34
  n71 -->|Depends on| n6
  n71 -->|Depends on| n20
  n71 -->|Depends on| n18
  n71 -->|Depends on| n143
  n71 -->|Depends on| n91
  n71 -->|Depends on| n85
  n71 -->|Depends on| n147
  n71 -->|Depends on| n250
  n71 -->|Depends on| n142
  n71 -->|Depends on| n8
  n72 -->|Verifies| n117
  n72 -->|Verifies| n119
  n72 -->|Verifies| n180
  n72 -->|Verifies| n196
  n72 -->|Verifies| n711
  n72 -->|Verifies| n120
  n72 -->|Verifies| n173
  n72 -->|In| n30
  n72 -->|Depends on| n117
  n72 -->|Depends on| n119
  n72 -->|Depends on| n120
  n72 -->|Depends on| n0
  n72 -->|Depends on| n29
  n72 -->|Depends on| n21
  n72 -->|Depends on| n8
  n72 -->|Depends on| n6
  n72 -->|Depends on| n18
  n72 -->|Depends on| n143
  n72 -->|Depends on| n712
  n72 -->|Depends on| n147
  n72 -->|Depends on| n73
  n72 -->|Depends on| n250
  n74 -->|Verifies| n104
  n74 -->|Verifies| n318
  n74 -->|In| n30
  n74 -->|Depends on| n104
  n74 -->|Depends on| n21
  n74 -->|Depends on| n34
  n74 -->|Depends on| n29
  n74 -->|Depends on| n91
  n74 -->|Depends on| n147
  n74 -->|Depends on| n250
  n74 -->|Depends on| n267
  n75 -->|Verifies| n115
  n75 -->|Verifies| n189
  n75 -->|Verifies| n317
  n75 -->|In| n30
  n75 -->|Depends on| n115
  n75 -->|Depends on| n189
  n75 -->|Depends on| n7
  n75 -->|Depends on| n6
  n75 -->|Depends on| n18
  n75 -->|Depends on| n20
  n75 -->|Depends on| n29
  n75 -->|Depends on| n139
  n75 -->|Depends on| n240
  n75 -->|Depends on| n250
  n76 -->|Verifies| n133
  n76 -->|Verifies| n324
  n76 -->|Verifies| n301
  n76 -->|In| n30
  n76 -->|Depends on| n133
  n76 -->|Depends on| n21
  n76 -->|Depends on| n34
  n76 -->|Depends on| n20
  n76 -->|Depends on| n18
  n76 -->|Depends on| n143
  n76 -->|Depends on| n91
  n76 -->|Depends on| n147
  n76 -->|Depends on| n250
  n77 -->|Verifies| n122
  n77 -->|In| n30
  n77 -->|Depends on| n122
  n77 -->|Depends on| n119
  n77 -->|Depends on| n147
  n77 -->|Depends on| n250
  n78 -->|Verifies| n106
  n78 -->|Verifies| n153
  n78 -->|In| n30
  n78 -->|Depends on| n106
  n78 -->|Depends on| n21
  n78 -->|Depends on| n34
  n78 -->|Depends on| n91
  n78 -->|Depends on| n85
  n78 -->|Depends on| n147
  n78 -->|Depends on| n250
  n79 -->|Verifies| n173
  n79 -->|In| n30
  n79 -->|Depends on| n173
  n79 -->|Depends on| n21
  n79 -->|Depends on| n20
  n79 -->|Depends on| n3
  n79 -->|Depends on| n91
  n79 -->|Depends on| n56
  n79 -->|Depends on| n250
  n80 -->|Verifies| n123
  n80 -->|Verifies| n187
  n80 -->|Verifies| n173
  n80 -->|In| n30
  n80 -->|Depends on| n123
  n80 -->|Depends on| n21
  n80 -->|Depends on| n34
  n80 -->|Depends on| n20
  n80 -->|Depends on| n18
  n80 -->|Depends on| n143
  n80 -->|Depends on| n147
  n80 -->|Depends on| n91
  n80 -->|Depends on| n56
  n80 -->|Depends on| n250
  n82 -->|Verifies| n717
  n82 -->|In| n30
  n82 -->|Depends on| n717
  n82 -->|Depends on| n81
  n82 -->|Depends on| n147
  n82 -->|Depends on| n250
  n83 -->|Verifies| n105
  n83 -->|Verifies| n121
  n83 -->|Verifies| n113
  n83 -->|Verifies| n128
  n83 -->|In| n30
  n83 -->|Depends on| n105
  n83 -->|Depends on| n113
  n83 -->|Depends on| n121
  n83 -->|Depends on| n119
  n83 -->|Depends on| n21
  n83 -->|Depends on| n29
  n83 -->|Depends on| n147
  n83 -->|Depends on| n85
  n83 -->|Depends on| n240
  n83 -->|Depends on| n250
  n84 -->|Verifies| n114
  n84 -->|Verifies| n98
  n84 -->|Verifies| n131
  n84 -->|In| n30
  n84 -->|Depends on| n114
  n84 -->|Depends on| n21
  n84 -->|Depends on| n34
  n84 -->|Depends on| n20
  n84 -->|Depends on| n18
  n84 -->|Depends on| n145
  n84 -->|Depends on| n85
  n84 -->|Depends on| n147
  n84 -->|Depends on| n250
  n84 -->|Depends on| n150
  n84 -->|Depends on| n143
  n86 -->|Verifies| n114
  n86 -->|Verifies| n125
  n86 -->|Verifies| n131
  n86 -->|In| n30
  n86 -->|Depends on| n114
  n86 -->|Depends on| n21
  n86 -->|Depends on| n34
  n86 -->|Depends on| n20
  n86 -->|Depends on| n18
  n86 -->|Depends on| n143
  n86 -->|Depends on| n91
  n86 -->|Depends on| n85
  n86 -->|Depends on| n145
  n86 -->|Depends on| n207
  n86 -->|Depends on| n147
  n86 -->|Depends on| n250
  n86 -->|Depends on| n142
  n86 -->|Depends on| n150
  n87 -->|Verifies| n123
  n87 -->|Verifies| n187
  n87 -->|In| n30
  n87 -->|Depends on| n123
  n87 -->|Depends on| n8
  n87 -->|Depends on| n6
  n87 -->|Depends on| n29
  n87 -->|Depends on| n20
  n87 -->|Depends on| n18
  n87 -->|Depends on| n143
  n87 -->|Depends on| n147
  n87 -->|Depends on| n195
  n87 -->|Depends on| n52
  n87 -->|Depends on| n248
  n87 -->|Depends on| n250
  n88 -->|Verifies| n126
  n88 -->|Verifies| n302
  n88 -->|In| n30
  n88 -->|Depends on| n126
  n88 -->|Depends on| n21
  n88 -->|Depends on| n34
  n88 -->|Depends on| n147
  n88 -->|Depends on| n250
  n88 -->|Depends on| n142
  n88 -->|Depends on| n85
  n92 -->|Verifies| n130
  n92 -->|Verifies| n124
  n92 -->|Verifies| n109
  n92 -->|Verifies| n718
  n92 -->|Verifies| n110
  n92 -->|Verifies| n197
  n92 -->|Verifies| n720
  n92 -->|Verifies| n310
  n92 -->|Verifies| n177
  n92 -->|In| n30
  n92 -->|Depends on| n130
  n92 -->|Depends on| n124
  n92 -->|Depends on| n21
  n92 -->|Depends on| n34
  n92 -->|Depends on| n29
  n92 -->|Depends on| n20
  n92 -->|Depends on| n18
  n92 -->|Depends on| n7
  n92 -->|Depends on| n8
  n92 -->|Depends on| n173
  n92 -->|Depends on| n3
  n92 -->|Depends on| n241
  n92 -->|Depends on| n143
  n92 -->|Depends on| n723
  n92 -->|Depends on| n91
  n92 -->|Depends on| n85
  n92 -->|Depends on| n147
  n92 -->|Depends on| n250
  n93 -->|Verifies| n130
  n93 -->|Verifies| n197
  n93 -->|In| n30
  n93 -->|Depends on| n130
  n93 -->|Depends on| n21
  n93 -->|Depends on| n29
  n93 -->|Depends on| n20
  n93 -->|Depends on| n18
  n93 -->|Depends on| n7
  n93 -->|Depends on| n8
  n93 -->|Depends on| n173
  n93 -->|Depends on| n3
  n93 -->|Depends on| n197
  n93 -->|Depends on| n240
  n93 -->|Depends on| n143
  n93 -->|Depends on| n723
  n93 -->|Depends on| n91
  n93 -->|Depends on| n85
  n93 -->|Depends on| n147
  n93 -->|Depends on| n250
  n94 -->|Verifies| n746
  n94 -->|In| n30
  n94 -->|Depends on| n738
  n94 -->|Depends on| n745
  n94 -->|Depends on| n746
  n94 -->|Depends on| n95
  n94 -->|Depends on| n250
  n96 -->|Verifies| n100
  n96 -->|Verifies| n101
  n96 -->|Verifies| n299
  n96 -->|In| n30
  n96 -->|Depends on| n100
  n96 -->|Depends on| n34
  n96 -->|Depends on| n20
  n96 -->|Depends on| n18
  n96 -->|Depends on| n147
  n96 -->|Depends on| n52
  n96 -->|Depends on| n250
  n98 -->|Serves| n393
  n98 -->|Depends on| n203
  n98 -->|Depends on| n240
  n99 -->|Serves| n393
  n99 -->|Part of| n31
  n99 -->|Depends on| n119
  n99 -->|Depends on| n177
  n99 -->|Depends on| n147
  n99 -->|Depends on| n143
  n99 -->|Depends on| n206
  n99 -->|Depends on| n204
  n99 -->|Depends on| n296
  n99 -->|Depends on| n338
  n99 -->|Depends on| n148
  n99 -->|Depends on| n22
  n99 -->|Depends on| n7
  n99 -->|Depends on| n6
  n99 -->|Depends on| n8
  n99 -->|Depends on| n18
  n99 -->|Depends on| n9
  n99 -->|Depends on| n178
  n99 -->|Depends on| n28
  n99 -->|Depends on| n240
  n99 -->|Depends on| n239
  n99 -->|Depends on| n207
  n99 -->|Depends on| n208
  n99 -->|Depends on| n210
  n99 -->|Depends on| n209
  n99 -->|Depends on| n3
  n99 -->|Depends on| n193
  n99 -->|Depends on| n142
  n99 -->|Depends on| n211
  n99 -->|Depends on| n145
  n100 -->|Serves| n400
  n100 -->|Part of| n31
  n100 -->|Depends on| n119
  n100 -->|Depends on| n101
  n100 -->|Depends on| n0
  n100 -->|Depends on| n28
  n100 -->|Depends on| n240
  n101 -->|Serves| n400
  n101 -->|Depends on| n119
  n101 -->|Depends on| n188
  n101 -->|Depends on| n19
  n101 -->|Depends on| n195
  n101 -->|Depends on| n193
  n101 -->|Depends on| n143
  n101 -->|Depends on| n18
  n101 -->|Depends on| n240
  n101 -->|Depends on| n135
  n102 -->|Serves| n393
  n102 -->|Part of| n31
  n102 -->|Depends on| n119
  n102 -->|Depends on| n103
  n102 -->|Depends on| n8
  n102 -->|Depends on| n18
  n102 -->|Depends on| n28
  n102 -->|Depends on| n240
  n103 -->|Serves| n393
  n103 -->|Depends on| n119
  n103 -->|Depends on| n171
  n103 -->|Depends on| n240
  n104 -->|Serves| n400
  n104 -->|Part of| n31
  n104 -->|Depends on| n119
  n104 -->|Depends on| n17
  n104 -->|Depends on| n267
  n104 -->|Depends on| n143
  n104 -->|Depends on| n6
  n104 -->|Depends on| n8
  n104 -->|Depends on| n18
  n104 -->|Depends on| n275
  n104 -->|Depends on| n28
  n104 -->|Depends on| n240
  n105 -->|Serves| n393
  n105 -->|Part of| n31
  n105 -->|Depends on| n147
  n105 -->|Depends on| n119
  n105 -->|Depends on| n128
  n105 -->|Depends on| n173
  n105 -->|Depends on| n201
  n105 -->|Depends on| n103
  n105 -->|Depends on| n121
  n105 -->|Depends on| n8
  n105 -->|Depends on| n18
  n105 -->|Depends on| n20
  n105 -->|Depends on| n28
  n105 -->|Depends on| n240
  n105 -->|Depends on| n0
  n105 -->|Depends on| n122
  n105 -->|Depends on| n120
  n106 -->|Serves| n393
  n106 -->|Part of| n31
  n106 -->|Depends on| n119
  n106 -->|Depends on| n171
  n106 -->|Depends on| n103
  n106 -->|Depends on| n2
  n106 -->|Depends on| n153
  n106 -->|Depends on| n278
  n106 -->|Depends on| n152
  n106 -->|Depends on| n6
  n106 -->|Depends on| n8
  n106 -->|Depends on| n18
  n106 -->|Depends on| n28
  n106 -->|Depends on| n240
  n107 -->|Serves| n393
  n107 -->|Part of| n31
  n107 -->|Depends on| n119
  n107 -->|Depends on| n157
  n107 -->|Depends on| n28
  n107 -->|Depends on| n240
  n107 -->|Depends on| n98
  n108 -->|Serves| n721
  n108 -->|Depends on| n718
  n108 -->|Depends on| n6
  n108 -->|Depends on| n18
  n108 -->|Depends on| n240
  n109 -->|Serves| n721
  n109 -->|Depends on| n147
  n109 -->|Depends on| n718
  n109 -->|Depends on| n240
  n110 -->|Serves| n393
  n110 -->|Depends on| n98
  n110 -->|Depends on| n240
  n111 -->|Serves| n393
  n111 -->|Depends on| n33
  n112 -->|Serves| n393
  n112 -->|Part of| n31
  n112 -->|Depends on| n119
  n112 -->|Depends on| n111
  n112 -->|Depends on| n6
  n112 -->|Depends on| n8
  n112 -->|Depends on| n18
  n112 -->|Depends on| n28
  n112 -->|Depends on| n147
  n112 -->|Depends on| n240
  n113 -->|Serves| n393
  n113 -->|Part of| n31
  n113 -->|Depends on| n119
  n113 -->|Depends on| n121
  n113 -->|Depends on| n201
  n113 -->|Depends on| n28
  n113 -->|Depends on| n240
  n114 -->|Serves| n400
  n114 -->|Part of| n31
  n114 -->|Depends on| n119
  n114 -->|Depends on| n143
  n114 -->|Depends on| n193
  n114 -->|Depends on| n19
  n114 -->|Depends on| n145
  n114 -->|Depends on| n207
  n114 -->|Depends on| n6
  n114 -->|Depends on| n8
  n114 -->|Depends on| n18
  n114 -->|Depends on| n28
  n114 -->|Depends on| n240
  n114 -->|Depends on| n20
  n114 -->|Depends on| n147
  n114 -->|Depends on| n125
  n114 -->|Depends on| n142
  n114 -->|Depends on| n98
  n114 -->|Depends on| n121
  n114 -->|Depends on| n131
  n114 -->|Depends on| n177
  n115 -->|Serves| n400
  n115 -->|Part of| n31
  n115 -->|Depends on| n119
  n115 -->|Depends on| n189
  n115 -->|Depends on| n16
  n115 -->|Depends on| n6
  n115 -->|Depends on| n18
  n115 -->|Depends on| n28
  n115 -->|Depends on| n240
  n116 -->|Serves| n400
  n116 -->|Applied by| n189
  n116 -->|Applied by| n115
  n117 -->|Serves| n393
  n117 -->|Part of| n31
  n117 -->|Depends on| n119
  n117 -->|Depends on| n4
  n117 -->|Depends on| n28
  n118 -->|Serves| n401
  n118 -->|Applied by| n117
  n118 -->|Applied by| n180
  n118 -->|Applied by| n711
  n118 -->|Applied by| n712
  n119 -->|Serves| n393
  n119 -->|Depends on| n147
  n119 -->|Depends on| n173
  n119 -->|Depends on| n172
  n119 -->|Depends on| n185
  n119 -->|Depends on| n201
  n119 -->|Depends on| n187
  n119 -->|Depends on| n28
  n119 -->|Depends on| n20
  n119 -->|Depends on| n3
  n119 -->|Depends on| n398
  n119 -->|Depends on| n240
  n119 -->|Depends on| n143
  n119 -->|Depends on| n195
  n119 -->|Depends on| n121
  n119 -->|Depends on| n141
  n119 -->|Depends on| n188
  n119 -->|Depends on| n18
  n119 -->|Depends on| n6
  n119 -->|Depends on| n738
  n119 -->|Depends on| n191
  n119 -->|Depends on| n175
  n119 -->|Depends on| n180
  n119 -->|Depends on| n202
  n119 -->|Depends on| n193
  n120 -->|Serves| n393
  n120 -->|Depends on| n101
  n120 -->|Depends on| n109
  n120 -->|Depends on| n108
  n120 -->|Depends on| n718
  n120 -->|Depends on| n711
  n120 -->|Depends on| n110
  n120 -->|Depends on| n18
  n121 -->|Serves| n393
  n121 -->|Depends on| n203
  n121 -->|Depends on| n240
  n122 -->|Serves| n393
  n122 -->|Depends on| n280
  n122 -->|Depends on| n103
  n122 -->|Depends on| n171
  n122 -->|Depends on| n2
  n122 -->|Depends on| n153
  n122 -->|Depends on| n278
  n122 -->|Depends on| n18
  n122 -->|Depends on| n240
  n123 -->|Serves| n400
  n123 -->|Part of| n31
  n123 -->|Depends on| n119
  n123 -->|Depends on| n187
  n123 -->|Depends on| n8
  n123 -->|Depends on| n28
  n123 -->|Depends on| n240
  n124 -->|Serves| n721
  n124 -->|Part of| n31
  n124 -->|Depends on| n147
  n124 -->|Depends on| n119
  n124 -->|Depends on| n109
  n124 -->|Depends on| n718
  n124 -->|Depends on| n110
  n124 -->|Depends on| n8
  n124 -->|Depends on| n18
  n124 -->|Depends on| n28
  n124 -->|Depends on| n240
  n125 -->|Serves| n400
  n126 -->|Serves| n400
  n126 -->|Part of| n31
  n126 -->|Depends on| n119
  n126 -->|Depends on| n143
  n126 -->|Depends on| n193
  n126 -->|Depends on| n142
  n126 -->|Depends on| n6
  n126 -->|Depends on| n7
  n126 -->|Depends on| n18
  n126 -->|Depends on| n28
  n126 -->|Depends on| n240
  n127 -->|Serves| n400
  n127 -->|Part of| n31
  n127 -->|Depends on| n119
  n127 -->|Depends on| n143
  n127 -->|Depends on| n193
  n127 -->|Depends on| n188
  n127 -->|Depends on| n237
  n127 -->|Depends on| n236
  n127 -->|Depends on| n210
  n127 -->|Depends on| n209
  n127 -->|Depends on| n6
  n127 -->|Depends on| n8
  n127 -->|Depends on| n7
  n127 -->|Depends on| n18
  n127 -->|Depends on| n9
  n127 -->|Depends on| n178
  n127 -->|Depends on| n3
  n127 -->|Depends on| n28
  n127 -->|Depends on| n240
  n127 -->|Depends on| n239
  n127 -->|Depends on| n211
  n127 -->|Depends on| n130
  n127 -->|Depends on| n147
  n128 -->|Serves| n393
  n128 -->|Depends on| n119
  n128 -->|Depends on| n201
  n128 -->|Depends on| n28
  n129 -->|Serves| n393
  n129 -->|Part of| n31
  n129 -->|Depends on| n102
  n129 -->|Depends on| n20
  n130 -->|Serves| n721
  n130 -->|Part of| n31
  n130 -->|Depends on| n147
  n130 -->|Depends on| n119
  n130 -->|Depends on| n106
  n130 -->|Depends on| n171
  n130 -->|Depends on| n103
  n130 -->|Depends on| n718
  n130 -->|Depends on| n110
  n130 -->|Depends on| n720
  n130 -->|Depends on| n721
  n130 -->|Depends on| n2
  n130 -->|Depends on| n153
  n130 -->|Depends on| n716
  n130 -->|Depends on| n20
  n130 -->|Depends on| n121
  n130 -->|Depends on| n6
  n130 -->|Depends on| n8
  n130 -->|Depends on| n18
  n130 -->|Depends on| n28
  n130 -->|Depends on| n177
  n130 -->|Depends on| n240
  n130 -->|Depends on| n122
  n130 -->|Depends on| n738
  n130 -->|Depends on| n717
  n130 -->|Depends on| n120
  n130 -->|Depends on| n0
  n131 -->|Serves| n400
  n131 -->|Depends on| n150
  n131 -->|Depends on| n145
  n131 -->|Depends on| n143
  n131 -->|Depends on| n193
  n131 -->|Depends on| n125
  n131 -->|Depends on| n6
  n131 -->|Depends on| n18
  n131 -->|Depends on| n240
  n132 -->|Serves| n393
  n132 -->|Part of| n31
  n132 -->|Depends on| n119
  n132 -->|Depends on| n173
  n132 -->|Depends on| n201
  n132 -->|Depends on| n185
  n132 -->|Depends on| n28
  n132 -->|Depends on| n240
  n133 -->|Serves| n400
  n133 -->|Part of| n31
  n133 -->|Depends on| n119
  n133 -->|Depends on| n6
  n133 -->|Depends on| n8
  n133 -->|Depends on| n18
  n133 -->|Depends on| n275
  n133 -->|Depends on| n20
  n133 -->|Depends on| n147
  n133 -->|Depends on| n28
  n133 -->|Depends on| n240
  n134 -->|Serves| n400
  n134 -->|Part of| n31
  n134 -->|Depends on| n119
  n134 -->|Depends on| n143
  n134 -->|Depends on| n193
  n134 -->|Depends on| n6
  n134 -->|Depends on| n8
  n134 -->|Depends on| n142
  n134 -->|Depends on| n19
  n134 -->|Depends on| n207
  n134 -->|Depends on| n18
  n134 -->|Depends on| n16
  n134 -->|Depends on| n266
  n134 -->|Depends on| n28
  n134 -->|Depends on| n240
  n134 -->|Depends on| n20
  n134 -->|Depends on| n147
  n134 -->|Depends on| n200
  n140 -->|Amends| n141
  n153 -->|Serves| n393
  n153 -->|Depends on| n14
  n153 -->|Depends on| n151
  n154 -->|Serves| n393
  n154 -->|Depends on| n240
  n155 -->|Implements| n157
  n155 -->|Depends on| n3
  n155 -->|Depends on| n154
  n155 -->|Depends on| n240
  n158 -->|Chooses| n155
  n158 -->|Chooses| n159
  n158 -->|Chooses| n166
  n158 -->|Chooses| n161
  n158 -->|Chooses| n163
  n158 -->|Chooses| n164
  n158 -->|Chooses| n165
  n158 -->|Chooses| n162
  n158 -->|Chooses| n160
  n158 -->|In| n13
  n158 -->|In| n30
  n159 -->|Implements| n157
  n159 -->|Depends on| n7
  n159 -->|Depends on| n6
  n159 -->|Depends on| n8
  n159 -->|Depends on| n18
  n159 -->|Depends on| n156
  n159 -->|Depends on| n154
  n159 -->|Depends on| n240
  n160 -->|Implements| n157
  n160 -->|Depends on| n7
  n160 -->|Depends on| n6
  n160 -->|Depends on| n8
  n160 -->|Depends on| n16
  n160 -->|Depends on| n143
  n160 -->|Depends on| n18
  n160 -->|Depends on| n154
  n160 -->|Depends on| n240
  n161 -->|Implements| n157
  n161 -->|Depends on| n7
  n161 -->|Depends on| n8
  n161 -->|Depends on| n22
  n161 -->|Depends on| n18
  n161 -->|Depends on| n156
  n161 -->|Depends on| n154
  n161 -->|Depends on| n240
  n162 -->|Implements| n157
  n162 -->|Depends on| n17
  n162 -->|Depends on| n20
  n162 -->|Depends on| n154
  n162 -->|Depends on| n240
  n163 -->|Implements| n157
  n163 -->|Depends on| n7
  n163 -->|Depends on| n8
  n163 -->|Depends on| n11
  n163 -->|Depends on| n18
  n163 -->|Depends on| n156
  n163 -->|Depends on| n154
  n163 -->|Depends on| n240
  n164 -->|Implements| n157
  n164 -->|Depends on| n154
  n164 -->|Depends on| n240
  n165 -->|Implements| n157
  n165 -->|Depends on| n3
  n165 -->|Depends on| n156
  n165 -->|Depends on| n154
  n165 -->|Depends on| n240
  n166 -->|Implements| n157
  n166 -->|Depends on| n7
  n166 -->|Depends on| n8
  n166 -->|Depends on| n20
  n166 -->|Depends on| n18
  n166 -->|Depends on| n156
  n166 -->|Depends on| n154
  n166 -->|Depends on| n240
  n167 -->|In| n13
  n167 -->|In| n26
  n167 -->|In| n30
  n167 -->|In| n1
  n167 -->|Serves| n400
  n169 -->|Serves| n400
  n169 -->|Applied by| n167
  n169 -->|Applied by| n246
  n170 -->|Serves| n400
  n171 -->|Serves| n393
  n171 -->|Depends on| n147
  n171 -->|Depends on| n143
  n171 -->|Depends on| n18
  n171 -->|Depends on| n203
  n171 -->|Depends on| n19
  n171 -->|Depends on| n211
  n171 -->|Depends on| n241
  n171 -->|Depends on| n142
  n172 -->|Serves| n393
  n172 -->|Depends on| n136
  n172 -->|Depends on| n192
  n172 -->|Depends on| n195
  n172 -->|Depends on| n19
  n172 -->|Depends on| n143
  n172 -->|Depends on| n251
  n172 -->|Depends on| n197
  n172 -->|Depends on| n147
  n173 -->|Serves| n393
  n173 -->|Depends on| n143
  n173 -->|Depends on| n398
  n173 -->|Depends on| n174
  n173 -->|Depends on| n195
  n173 -->|Depends on| n192
  n173 -->|Depends on| n14
  n173 -->|Depends on| n6
  n173 -->|Depends on| n18
  n173 -->|Depends on| n198
  n173 -->|Depends on| n193
  n173 -->|Depends on| n182
  n173 -->|Depends on| n203
  n173 -->|Depends on| n211
  n173 -->|Depends on| n19
  n173 -->|Depends on| n241
  n173 -->|Depends on| n179
  n173 -->|Depends on| n177
  n173 -->|Depends on| n11
  n173 -->|Depends on| n183
  n173 -->|Depends on| n729
  n173 -->|Depends on| n728
  n173 -->|Depends on| n731
  n173 -->|Depends on| n35
  n173 -->|Depends on| n36
  n173 -->|Depends on| n4
  n174 -->|Serves| n393
  n175 -->|Serves| n393
  n175 -->|Depends on| n147
  n175 -->|Depends on| n196
  n175 -->|Depends on| n3
  n175 -->|Depends on| n248
  n177 -->|Serves| n393
  n177 -->|Depends on| n143
  n177 -->|Depends on| n206
  n177 -->|Depends on| n193
  n177 -->|Depends on| n6
  n177 -->|Depends on| n18
  n177 -->|Depends on| n9
  n177 -->|Depends on| n178
  n179 -->|Serves| n393
  n180 -->|Serves| n393
  n180 -->|Depends on| n147
  n180 -->|Depends on| n196
  n180 -->|Depends on| n248
  n181 -->|Serves| n393
  n182 -->|Serves| n393
  n182 -->|Depends on| n19
  n182 -->|Depends on| n241
  n182 -->|Depends on| n192
  n182 -->|Depends on| n195
  n182 -->|Depends on| n168
  n182 -->|Depends on| n181
  n182 -->|Depends on| n402
  n182 -->|Depends on| n143
  n182 -->|Depends on| n275
  n182 -->|Depends on| n170
  n182 -->|Depends on| n179
  n183 -->|Serves| n393
  n183 -->|Depends on| n398
  n183 -->|Depends on| n241
  n185 -->|Serves| n393
  n185 -->|Depends on| n10
  n185 -->|Depends on| n211
  n185 -->|Depends on| n144
  n185 -->|Depends on| n143
  n185 -->|Depends on| n395
  n185 -->|Depends on| n392
  n185 -->|Depends on| n181
  n185 -->|Depends on| n396
  n185 -->|Depends on| n397
  n185 -->|Depends on| n195
  n185 -->|Depends on| n6
  n185 -->|Depends on| n18
  n185 -->|Depends on| n193
  n185 -->|Depends on| n182
  n185 -->|Depends on| n19
  n185 -->|Depends on| n142
  n185 -->|Depends on| n247
  n185 -->|Depends on| n219
  n185 -->|Depends on| n213
  n185 -->|Depends on| n215
  n185 -->|Depends on| n223
  n185 -->|Depends on| n232
  n185 -->|Depends on| n229
  n185 -->|Depends on| n227
  n185 -->|Depends on| n217
  n186 -->|Serves| n231
  n186 -->|Applied by| n185
  n186 -->|Applied by| n201
  n187 -->|Serves| n400
  n187 -->|Depends on| n143
  n187 -->|Depends on| n195
  n187 -->|Depends on| n6
  n187 -->|Depends on| n18
  n187 -->|Depends on| n19
  n187 -->|Depends on| n248
  n188 -->|Serves| n400
  n188 -->|Depends on| n192
  n188 -->|Depends on| n19
  n188 -->|Depends on| n248
  n189 -->|Serves| n393
  n189 -->|Depends on| n193
  n189 -->|Depends on| n6
  n189 -->|Depends on| n18
  n189 -->|Depends on| n143
  n191 -->|Serves| n393
  n191 -->|Depends on| n143
  n191 -->|Depends on| n391
  n191 -->|Depends on| n190
  n191 -->|Depends on| n3
  n191 -->|Depends on| n188
  n191 -->|Depends on| n201
  n191 -->|Depends on| n246
  n192 -->|Serves| n393
  n192 -->|Depends on| n727
  n193 -->|Serves| n393
  n193 -->|Depends on| n143
  n193 -->|Depends on| n6
  n193 -->|Depends on| n18
  n193 -->|Depends on| n207
  n193 -->|Depends on| n19
  n193 -->|Depends on| n142
  n194 -->|Serves| n393
  n194 -->|Implements| n11
  n194 -->|Depends on| n6
  n194 -->|Depends on| n18
  n194 -->|Depends on| n9
  n194 -->|Depends on| n184
  n194 -->|Depends on| n25
  n195 -->|Serves| n393
  n195 -->|Depends on| n234
  n196 -->|Serves| n393
  n196 -->|Depends on| n20
  n197 -->|Serves| n393
  n197 -->|Depends on| n240
  n198 -->|Serves| n393
  n198 -->|Depends on| n195
  n198 -->|Depends on| n200
  n198 -->|Depends on| n33
  n198 -->|Depends on| n32
  n198 -->|Depends on| n10
  n198 -->|Depends on| n23
  n198 -->|Depends on| n9
  n198 -->|Depends on| n18
  n198 -->|Depends on| n192
  n198 -->|Depends on| n137
  n198 -->|Depends on| n241
  n198 -->|Depends on| n144
  n198 -->|Depends on| n19
  n199 -->|Serves| n400
  n199 -->|Applied by| n182
  n199 -->|Applied by| n201
  n201 -->|Serves| n393
  n201 -->|Depends on| n211
  n201 -->|Depends on| n136
  n201 -->|Depends on| n149
  n201 -->|Depends on| n143
  n201 -->|Depends on| n14
  n201 -->|Depends on| n6
  n201 -->|Depends on| n18
  n201 -->|Depends on| n19
  n201 -->|Depends on| n193
  n201 -->|Depends on| n248
  n201 -->|Depends on| n251
  n201 -->|Depends on| n221
  n201 -->|Depends on| n213
  n201 -->|Depends on| n229
  n201 -->|Depends on| n225
  n202 -->|Serves| n393
  n202 -->|Depends on| n6
  n202 -->|Depends on| n18
  n202 -->|Depends on| n143
  n202 -->|Depends on| n193
  n202 -->|Depends on| n176
  n203 -->|Serves| n393
  n203 -->|Depends on| n146
  n203 -->|Depends on| n143
  n203 -->|Depends on| n18
  n203 -->|Depends on| n19
  n203 -->|Depends on| n211
  n203 -->|Depends on| n241
  n203 -->|Depends on| n179
  n204 -->|Refines| n393
  n205 -->|Accepts| n204
  n209 -->|Serves| n393
  n209 -->|Depends on| n210
  n211 -->|Serves| n393
  n211 -->|Depends on| n738
  n211 -->|Depends on| n730
  n211 -->|Depends on| n752
  n211 -->|Depends on| n745
  n211 -->|Depends on| n748
  n211 -->|Depends on| n750
  n211 -->|Depends on| n746
  n211 -->|Depends on| n14
  n211 -->|Depends on| n6
  n211 -->|Depends on| n18
  n211 -->|Depends on| n243
  n212 -->|Serves| n393
  n212 -->|Applied by| n211
  n213 -->|Refines| n231
  n214 -->|Accepts| n213
  n215 -->|Refines| n231
  n216 -->|Accepts| n215
  n217 -->|Refines| n231
  n218 -->|Accepts| n217
  n219 -->|Refines| n231
  n220 -->|Accepts| n219
  n221 -->|Refines| n231
  n222 -->|Accepts| n221
  n223 -->|Refines| n231
  n224 -->|Accepts| n223
  n225 -->|Refines| n231
  n226 -->|Accepts| n225
  n227 -->|Refines| n229
  n227 -->|Depends on| n229
  n228 -->|Accepts| n227
  n229 -->|Refines| n231
  n230 -->|Accepts| n229
  n232 -->|Refines| n231
  n233 -->|Accepts| n232
  n234 -->|Refines| n403
  n235 -->|Accepts| n234
  n237 -->|Refines| n403
  n238 -->|Accepts| n237
  n239 -->|Written in| n246
  n239 -->|Depends on| n246
  n240 -->|Written in| n246
  n240 -->|Depends on| n246
  n241 -->|Written in| n246
  n241 -->|Depends on| n246
  n242 -->|Serves| n400
  n242 -->|Applied by| n241
  n242 -->|Applied by| n251
  n242 -->|Applied by| n240
  n242 -->|Applied by| n250
  n242 -->|Applied by| n239
  n243 -->|Written in| n246
  n244 -->|Written in| n246
  n245 -->|Written in| n246
  n247 -->|Written in| n246
  n248 -->|Written in| n246
  n249 -->|Written in| n246
  n250 -->|Written in| n246
  n250 -->|Depends on| n246
  n251 -->|Written in| n246
  n251 -->|Depends on| n246
  n252 -->|Written in| n246
  n254 -->|Serves| n400
  n256 -->|Serves| n400
  n258 -->|Serves| n400
  n261 -->|Serves| n400
  n262 -->|Serves| n400
  n264 -->|Serves| n400
  n265 -->|Serves| n400
  n266 -->|Serves| n400
  n268 -->|Serves| n400
  n269 -->|Serves| n400
  n270 -->|Serves| n400
  n275 -->|Serves| n400
  n279 -->|In| n13
  n279 -->|In| n30
  n279 -->|Serves| n394
  n281 -->|Serves| n393
  n281 -->|Applied by| n279
  n282 -->|Depends on| n143
  n283 -->|Chooses| n299
  n283 -->|In| n13
  n283 -->|In| n30
  n283 -->|Serves| n394
  n284 -->|Implements| n32
  n284 -->|Uses| n274
  n284 -->|Uses| n263
  n284 -->|Depends on| n192
  n284 -->|Depends on| n18
  n285 -->|Implements| n32
  n285 -->|Depends on| n33
  n285 -->|Depends on| n192
  n286 -->|Chooses| n329
  n286 -->|In| n13
  n286 -->|In| n30
  n286 -->|Serves| n394
  n287 -->|Implements| n6
  n288 -->|Implements| n7
  n289 -->|Implements| n8
  n290 -->|Chooses| n301
  n290 -->|Chooses| n302
  n290 -->|In| n13
  n292 -->|Chooses| n341
  n292 -->|In| n13
  n292 -->|In| n30
  n292 -->|Serves| n394
  n293 -->|Implements| n2
  n293 -->|Uses| n257
  n294 -->|Chooses| n293
  n294 -->|In| n13
  n294 -->|In| n30
  n294 -->|Serves| n394
  n295 -->|Implements| n20
  n295 -->|Implements| n22
  n295 -->|Implements| n21
  n295 -->|Depends on| n296
  n295 -->|Depends on| n18
  n295 -->|Depends on| n147
  n295 -->|Depends on| n249
  n297 -->|Chooses| n306
  n297 -->|Chooses| n317
  n297 -->|In| n30
  n297 -->|Serves| n394
  n298 -->|Chooses| n308
  n298 -->|Chooses| n336
  n298 -->|Chooses| n318
  n298 -->|Chooses| n295
  n298 -->|In| n30
  n298 -->|Serves| n394
  n299 -->|Implements| n0
  n299 -->|Depends on| n6
  n299 -->|Depends on| n8
  n301 -->|Depends on| n7
  n301 -->|Depends on| n8
  n301 -->|Depends on| n6
  n301 -->|Depends on| n18
  n302 -->|Depends on| n7
  n302 -->|Depends on| n8
  n302 -->|Depends on| n6
  n302 -->|Depends on| n18
  n302 -->|Depends on| n303
  n302 -->|Depends on| n143
  n304 -->|Chooses| n347
  n304 -->|In| n13
  n304 -->|In| n30
  n305 -->|Serves| n394
  n305 -->|Applied by| n347
  n305 -->|Applied by| n304
  n306 -->|Implements| n6
  n306 -->|Implements| n8
  n306 -->|Implements| n7
  n306 -->|Implements| n34
  n306 -->|Depends on| n18
  n306 -->|Depends on| n307
  n306 -->|Depends on| n249
  n308 -->|Implements| n28
  n308 -->|Implements| n29
  n308 -->|Depends on| n300
  n308 -->|Depends on| n249
  n309 -->|Implements| n5
  n309 -->|Depends on| n28
  n309 -->|Depends on| n147
  n309 -->|Depends on| n141
  n309 -->|Depends on| n249
  n310 -->|Implements| n9
  n311 -->|Chooses| n287
  n311 -->|Chooses| n289
  n311 -->|Chooses| n288
  n311 -->|Chooses| n314
  n311 -->|Chooses| n315
  n311 -->|Chooses| n316
  n311 -->|Chooses| n337
  n311 -->|Chooses| n321
  n311 -->|Chooses| n319
  n311 -->|In| n13
  n311 -->|Serves| n394
  n312 -->|Implements| n18
  n313 -->|Chooses| n312
  n313 -->|Chooses| n310
  n313 -->|Chooses| n309
  n313 -->|Chooses| n330
  n313 -->|In| n13
  n313 -->|In| n30
  n313 -->|Serves| n394
  n314 -->|Implements| n20
  n314 -->|Depends on| n346
  n314 -->|Depends on| n148
  n315 -->|Implements| n22
  n315 -->|Depends on| n346
  n316 -->|Implements| n28
  n316 -->|Depends on| n249
  n317 -->|Implements| n16
  n317 -->|Depends on| n8
  n317 -->|Depends on| n18
  n317 -->|Depends on| n143
  n317 -->|Depends on| n266
  n318 -->|Implements| n17
  n319 -->|Implements| n16
  n319 -->|Depends on| n264
  n320 -->|In| n13
  n321 -->|Implements| n17
  n322 -->|Serves| n394
  n322 -->|Applied by| n290
  n322 -->|Applied by| n323
  n322 -->|Applied by| n324
  n323 -->|Chooses| n301
  n323 -->|Chooses| n302
  n323 -->|In| n30
  n325 -->|Chooses| n324
  n325 -->|In| n13
  n325 -->|In| n30
  n325 -->|Serves| n394
  n326 -->|Serves| n394
  n326 -->|Applied by| n290
  n326 -->|Applied by| n320
  n326 -->|Applied by| n340
  n327 -->|Chooses| n328
  n327 -->|In| n13
  n327 -->|In| n30
  n327 -->|Serves| n394
  n328 -->|Implements| n23
  n328 -->|Depends on| n143
  n328 -->|Depends on| n291
  n328 -->|Depends on| n282
  n328 -->|Depends on| n184
  n329 -->|Implements| n33
  n329 -->|Uses| n273
  n329 -->|Uses| n263
  n330 -->|Implements| n10
  n331 -->|Chooses| n194
  n331 -->|In| n13
  n331 -->|In| n30
  n331 -->|Serves| n394
  n332 -->|Implements| n25
  n333 -->|Chooses| n332
  n333 -->|In| n30
  n333 -->|Serves| n394
  n334 -->|Chooses| n335
  n334 -->|In| n13
  n334 -->|Serves| n394
  n335 -->|Implements| n25
  n335 -->|Depends on| n143
  n335 -->|Depends on| n291
  n335 -->|Depends on| n177
  n335 -->|Depends on| n184
  n336 -->|Implements| n3
  n336 -->|Depends on| n338
  n336 -->|Depends on| n339
  n337 -->|Implements| n3
  n337 -->|Depends on| n148
  n340 -->|In| n13
  n341 -->|Implements| n19
  n341 -->|Depends on| n291
  n342 -->|Chooses| n348
  n342 -->|In| n13
  n342 -->|In| n30
  n342 -->|Serves| n394
  n343 -->|Implements| n14
  n343 -->|Uses| n271
  n343 -->|Depends on| n19
  n343 -->|Depends on| n142
  n344 -->|Chooses| n343
  n344 -->|In| n13
  n344 -->|In| n30
  n344 -->|Serves| n394
  n345 -->|Chooses| n284
  n345 -->|In| n13
  n345 -->|In| n30
  n345 -->|Serves| n394
  n347 -->|Implements| n4
  n347 -->|Depends on| n724
  n347 -->|Depends on| n725
  n348 -->|Implements| n27
  n348 -->|Uses| n276
  n348 -->|Uses| n272
  n348 -->|Uses| n260
  n348 -->|Uses| n255
  n348 -->|Uses| n253
  n348 -->|Uses| n277
  n348 -->|Depends on| n249
  n349 -->|Serves| n393
  n349 -->|Applied by| n173
  n349 -->|Applied by| n114
  n350 -->|Serves| n400
  n350 -->|Applied by| n283
  n351 -->|Serves| n400
  n351 -->|Applied by| n173
  n351 -->|Applied by| n185
  n352 -->|Serves| n403
  n352 -->|Applied by| n628
  n352 -->|Applied by| n629
  n353 -->|Serves| n400
  n353 -->|Applied by| n179
  n353 -->|Applied by| n182
  n354 -->|Serves| n393
  n354 -->|Applied by| n106
  n354 -->|Applied by| n152
  n355 -->|Serves| n393
  n355 -->|Applied by| n31
  n355 -->|Applied by| n24
  n355 -->|Applied by| n15
  n355 -->|Applied by| n12
  n356 -->|Serves| n403
  n356 -->|Applied by| n629
  n356 -->|Applied by| n737
  n357 -->|Serves| n401
  n358 -->|Serves| n400
  n358 -->|Applied by| n173
  n358 -->|Applied by| n738
  n359 -->|Serves| n393
  n359 -->|Applied by| n715
  n359 -->|Applied by| n719
  n359 -->|Applied by| n709
  n359 -->|Applied by| n710
  n359 -->|Applied by| n713
  n359 -->|Applied by| n714
  n360 -->|Serves| n393
  n360 -->|Applied by| n99
  n360 -->|Applied by| n204
  n360 -->|Applied by| n604
  n360 -->|Applied by| n601
  n361 -->|Serves| n393
  n361 -->|Applied by| n198
  n361 -->|Applied by| n33
  n361 -->|Applied by| n137
  n362 -->|Serves| n393
  n362 -->|Applied by| n173
  n362 -->|Applied by| n172
  n363 -->|Serves| n400
  n363 -->|Applied by| n187
  n363 -->|Applied by| n123
  n364 -->|Serves| n400
  n364 -->|Applied by| n173
  n364 -->|Applied by| n172
  n364 -->|Applied by| n191
  n364 -->|Applied by| n198
  n364 -->|Applied by| n185
  n365 -->|Serves| n403
  n365 -->|Applied by| n193
  n365 -->|Applied by| n173
  n365 -->|Applied by| n172
  n365 -->|Applied by| n195
  n365 -->|Applied by| n234
  n365 -->|Applied by| n99
  n366 -->|Serves| n403
  n366 -->|Applied by| n193
  n366 -->|Applied by| n185
  n366 -->|Applied by| n134
  n366 -->|Applied by| n127
  n366 -->|Applied by| n237
  n366 -->|Applied by| n236
  n367 -->|Serves| n393
  n367 -->|Applied by| n158
  n367 -->|Applied by| n708
  n368 -->|Serves| n400
  n368 -->|Applied by| n730
  n368 -->|Applied by| n211
  n368 -->|Applied by| n173
  n368 -->|Applied by| n12
  n368 -->|Applied by| n15
  n369 -->|Serves| n393
  n369 -->|Applied by| n185
  n369 -->|Applied by| n173
  n369 -->|Applied by| n193
  n370 -->|Serves| n400
  n370 -->|Applied by| n173
  n370 -->|Applied by| n738
  n371 -->|Serves| n400
  n371 -->|Applied by| n188
  n371 -->|Applied by| n171
  n372 -->|Serves| n393
  n372 -->|Applied by| n172
  n372 -->|Applied by| n182
  n372 -->|Applied by| n201
  n372 -->|Applied by| n24
  n373 -->|Serves| n403
  n373 -->|Applied by| n193
  n373 -->|Applied by| n134
  n373 -->|Applied by| n324
  n373 -->|Applied by| n325
  n373 -->|Applied by| n99
  n373 -->|Applied by| n185
  n373 -->|Applied by| n114
  n374 -->|Serves| n393
  n374 -->|Applied by| n297
  n374 -->|Applied by| n689
  n374 -->|Applied by| n672
  n374 -->|Applied by| n613
  n375 -->|Serves| n393
  n375 -->|Applied by| n19
  n375 -->|Applied by| n144
  n375 -->|Applied by| n138
  n375 -->|Applied by| n185
  n376 -->|Serves| n400
  n376 -->|Applied by| n173
  n376 -->|Applied by| n187
  n376 -->|Applied by| n123
  n377 -->|Serves| n393
  n377 -->|Applied by| n327
  n378 -->|Serves| n400
  n378 -->|Applied by| n173
  n379 -->|Serves| n393
  n379 -->|Applied by| n182
  n379 -->|Applied by| n173
  n380 -->|Serves| n393
  n380 -->|Applied by| n331
  n380 -->|Applied by| n334
  n380 -->|Applied by| n333
  n381 -->|Serves| n393
  n381 -->|Applied by| n203
  n381 -->|Applied by| n182
  n381 -->|Applied by| n173
  n382 -->|Serves| n403
  n382 -->|Applied by| n690
  n382 -->|Applied by| n687
  n382 -->|Applied by| n624
  n382 -->|Applied by| n623
  n383 -->|Serves| n393
  n383 -->|Applied by| n130
  n383 -->|Applied by| n124
  n383 -->|Applied by| n718
  n383 -->|Applied by| n723
  n383 -->|Applied by| n721
  n383 -->|Applied by| n655
  n383 -->|Applied by| n626
  n384 -->|Serves| n394
  n384 -->|Applied by| n313
  n384 -->|Applied by| n311
  n384 -->|Applied by| n298
  n384 -->|Applied by| n294
  n384 -->|Applied by| n342
  n384 -->|Applied by| n344
  n384 -->|Applied by| n286
  n384 -->|Applied by| n292
  n384 -->|Applied by| n579
  n384 -->|Applied by| n580
  n384 -->|Applied by| n586
  n384 -->|Applied by| n585
  n384 -->|Applied by| n583
  n384 -->|Applied by| n582
  n385 -->|Serves| n393
  n385 -->|Applied by| n99
  n385 -->|Applied by| n204
  n385 -->|Applied by| n594
  n385 -->|Applied by| n604
  n385 -->|Applied by| n610
  n386 -->|Serves| n394
  n386 -->|Applied by| n32
  n386 -->|Applied by| n285
  n386 -->|Applied by| n284
  n386 -->|Applied by| n345
  n386 -->|Applied by| n274
  n387 -->|Serves| n393
  n387 -->|Applied by| n173
  n387 -->|Applied by| n203
  n388 -->|Serves| n393
  n388 -->|Applied by| n185
  n388 -->|Applied by| n610
  n389 -->|Serves| n393
  n389 -->|Applied by| n185
  n389 -->|Applied by| n201
  n389 -->|Applied by| n193
  n390 -->|Serves| n400
  n390 -->|Applied by| n738
  n390 -->|Applied by| n730
  n390 -->|Applied by| n241
  n390 -->|Applied by| n243
  n390 -->|Applied by| n247
  n390 -->|Applied by| n251
  n390 -->|Applied by| n248
  n390 -->|Applied by| n240
  n390 -->|Applied by| n239
  n390 -->|Applied by| n249
  n390 -->|Applied by| n250
  n398 -->|Refines| n393
  n399 -->|Accepts| n398
  n404 -->|Releases| n31
  n405 -->|Releases| n31
  n405 -->|Assembled by| n567
  n406 -->|Releases| n31
  n406 -->|Assembled by| n577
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
  n472 -->|Assembled by| n470
  n473 -->|Releases| n31
  n473 -->|Assembled by| n472
  n474 -->|Releases| n31
  n474 -->|Assembled by| n473
  n475 -->|Releases| n31
  n475 -->|Assembled by| n474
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
  n482 -->|Assembled by| n471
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
  n488 -->|Assembled by| n482
  n489 -->|Releases| n31
  n489 -->|Assembled by| n488
  n490 -->|Releases| n31
  n490 -->|Assembled by| n404
  n491 -->|Releases| n31
  n491 -->|Assembled by| n489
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
  n497 -->|Assembled by| n496
  n498 -->|Releases| n31
  n498 -->|Assembled by| n497
  n499 -->|Releases| n31
  n499 -->|Assembled by| n498
  n500 -->|Releases| n31
  n500 -->|Assembled by| n499
  n501 -->|Releases| n31
  n501 -->|Assembled by| n490
  n502 -->|Releases| n31
  n502 -->|Assembled by| n500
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
  n508 -->|Assembled by| n507
  n509 -->|Releases| n31
  n509 -->|Assembled by| n508
  n510 -->|Releases| n31
  n510 -->|Assembled by| n509
  n511 -->|Releases| n31
  n511 -->|Assembled by| n510
  n512 -->|Releases| n31
  n512 -->|Assembled by| n501
  n513 -->|Releases| n31
  n513 -->|Assembled by| n511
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
  n519 -->|Assembled by| n518
  n520 -->|Releases| n31
  n520 -->|Assembled by| n519
  n521 -->|Releases| n31
  n521 -->|Assembled by| n520
  n522 -->|Releases| n31
  n522 -->|Assembled by| n521
  n523 -->|Releases| n31
  n523 -->|Assembled by| n512
  n524 -->|Releases| n31
  n524 -->|Assembled by| n522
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
  n530 -->|Assembled by| n529
  n531 -->|Releases| n31
  n531 -->|Assembled by| n530
  n532 -->|Releases| n31
  n532 -->|Assembled by| n531
  n533 -->|Releases| n31
  n533 -->|Assembled by| n532
  n534 -->|Releases| n31
  n534 -->|Assembled by| n523
  n535 -->|Releases| n31
  n535 -->|Assembled by| n533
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
  n541 -->|Assembled by| n540
  n542 -->|Releases| n31
  n542 -->|Assembled by| n541
  n543 -->|Releases| n31
  n543 -->|Assembled by| n542
  n544 -->|Releases| n31
  n544 -->|Assembled by| n543
  n545 -->|Releases| n31
  n545 -->|Assembled by| n534
  n546 -->|Releases| n31
  n546 -->|Assembled by| n544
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
  n552 -->|Assembled by| n551
  n553 -->|Releases| n31
  n553 -->|Assembled by| n552
  n554 -->|Releases| n31
  n554 -->|Assembled by| n553
  n555 -->|Releases| n31
  n555 -->|Assembled by| n554
  n556 -->|Releases| n31
  n556 -->|Assembled by| n545
  n557 -->|Releases| n31
  n557 -->|Assembled by| n555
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
  n563 -->|Releases| n31
  n563 -->|Assembled by| n562
  n564 -->|Releases| n31
  n564 -->|Assembled by| n563
  n565 -->|Releases| n31
  n565 -->|Assembled by| n564
  n566 -->|Releases| n31
  n566 -->|Assembled by| n565
  n567 -->|Releases| n31
  n567 -->|Assembled by| n556
  n568 -->|Releases| n31
  n568 -->|Assembled by| n566
  n569 -->|Releases| n31
  n569 -->|Assembled by| n568
  n570 -->|Releases| n31
  n570 -->|Assembled by| n569
  n571 -->|Releases| n31
  n571 -->|Assembled by| n570
  n572 -->|Releases| n31
  n572 -->|Assembled by| n571
  n573 -->|Releases| n31
  n573 -->|Assembled by| n572
  n574 -->|Releases| n31
  n574 -->|Assembled by| n573
  n575 -->|Releases| n31
  n575 -->|Assembled by| n574
  n576 -->|Releases| n31
  n576 -->|Assembled by| n575
  n577 -->|Releases| n31
  n577 -->|Assembled by| n576
  n578 -->|In| n30
  n578 -->|Serves| n394
  n579 -->|In| n13
  n579 -->|In| n30
  n579 -->|Serves| n394
  n580 -->|In| n13
  n580 -->|In| n30
  n580 -->|Serves| n394
  n581 -->|Serves| n393
  n581 -->|Applied by| n24
  n582 -->|In| n13
  n582 -->|In| n30
  n582 -->|Serves| n394
  n583 -->|In| n13
  n583 -->|In| n30
  n583 -->|Serves| n394
  n584 -->|Serves| n394
  n584 -->|Applied by| n579
  n584 -->|Applied by| n580
  n584 -->|Applied by| n586
  n584 -->|Applied by| n585
  n584 -->|Applied by| n583
  n584 -->|Applied by| n582
  n584 -->|Applied by| n578
  n585 -->|In| n13
  n585 -->|In| n30
  n585 -->|Serves| n394
  n586 -->|In| n13
  n586 -->|In| n30
  n586 -->|Serves| n394
  n587 -->|Verifies| n603
  n587 -->|Verifies| n614
  n587 -->|In| n30
  n587 -->|Depends on| n612
  n587 -->|Depends on| n602
  n587 -->|Depends on| n250
  n588 -->|Verifies| n171
  n588 -->|Verifies| n752
  n588 -->|In| n30
  n588 -->|Depends on| n173
  n588 -->|Depends on| n20
  n588 -->|Depends on| n171
  n588 -->|Depends on| n3
  n588 -->|Depends on| n589
  n588 -->|Depends on| n250
  n590 -->|Verifies| n173
  n590 -->|Verifies| n203
  n590 -->|Verifies| n171
  n590 -->|Verifies| n752
  n590 -->|In| n30
  n590 -->|Depends on| n173
  n590 -->|Depends on| n20
  n590 -->|Depends on| n171
  n590 -->|Depends on| n138
  n590 -->|Depends on| n591
  n590 -->|Depends on| n250
  n592 -->|Verifies| n35
  n592 -->|Verifies| n173
  n592 -->|Verifies| n198
  n592 -->|In| n30
  n592 -->|Depends on| n35
  n592 -->|Depends on| n593
  n592 -->|Depends on| n173
  n592 -->|Depends on| n20
  n592 -->|Depends on| n3
  n592 -->|Depends on| n250
  n594 -->|Verifies| n173
  n594 -->|Verifies| n193
  n594 -->|Verifies| n198
  n594 -->|Verifies| n203
  n594 -->|Verifies| n182
  n594 -->|Verifies| n329
  n594 -->|Verifies| n343
  n594 -->|Verifies| n341
  n594 -->|Verifies| n306
  n594 -->|Verifies| n312
  n594 -->|Verifies| n295
  n594 -->|Verifies| n330
  n594 -->|Verifies| n328
  n594 -->|Verifies| n282
  n594 -->|In| n30
  n594 -->|Depends on| n173
  n594 -->|Depends on| n20
  n594 -->|Depends on| n3
  n594 -->|Depends on| n599
  n594 -->|Depends on| n250
  n595 -->|Verifies| n347
  n595 -->|Verifies| n41
  n595 -->|In| n30
  n595 -->|Depends on| n4
  n595 -->|Depends on| n41
  n595 -->|Depends on| n43
  n595 -->|Depends on| n250
  n596 -->|Verifies| n170
  n596 -->|Verifies| n275
  n596 -->|In| n30
  n596 -->|Depends on| n170
  n596 -->|Depends on| n275
  n596 -->|Depends on| n597
  n596 -->|Depends on| n250
  n598 -->|Verifies| n174
  n598 -->|Verifies| n181
  n598 -->|Verifies| n179
  n598 -->|Verifies| n195
  n598 -->|Verifies| n192
  n598 -->|In| n30
  n598 -->|Depends on| n174
  n598 -->|Depends on| n181
  n598 -->|Depends on| n179
  n598 -->|Depends on| n195
  n598 -->|Depends on| n192
  n598 -->|Depends on| n611
  n598 -->|Depends on| n250
  n600 -->|Amends| n599
  n603 -->|Implements| n612
  n603 -->|Depends on| n602
  n604 -->|Verifies| n119
  n604 -->|Verifies| n172
  n604 -->|Verifies| n201
  n604 -->|Verifies| n188
  n604 -->|Verifies| n187
  n604 -->|Verifies| n336
  n604 -->|In| n30
  n604 -->|Depends on| n119
  n604 -->|Depends on| n601
  n604 -->|Depends on| n143
  n604 -->|Depends on| n6
  n604 -->|Depends on| n18
  n604 -->|Depends on| n20
  n604 -->|Depends on| n147
  n604 -->|Depends on| n250
  n606 -->|Amends| n605
  n607 -->|Verifies| n171
  n607 -->|Verifies| n752
  n607 -->|In| n30
  n607 -->|Depends on| n173
  n607 -->|Depends on| n20
  n607 -->|Depends on| n171
  n607 -->|Depends on| n3
  n607 -->|Depends on| n605
  n607 -->|Depends on| n138
  n607 -->|Depends on| n250
  n609 -->|Verifies| n183
  n609 -->|In| n30
  n609 -->|Depends on| n183
  n609 -->|Depends on| n608
  n609 -->|Depends on| n250
  n610 -->|Verifies| n185
  n610 -->|In| n30
  n610 -->|Depends on| n185
  n610 -->|Depends on| n173
  n610 -->|Depends on| n20
  n610 -->|Depends on| n3
  n610 -->|Depends on| n250
  n613 -->|Chooses| n614
  n613 -->|Chooses| n603
  n613 -->|In| n30
  n614 -->|Implements| n612
  n614 -->|Depends on| n602
  n616 -->|Verifies| n285
  n616 -->|Verifies| n284
  n616 -->|In| n30
  n616 -->|Depends on| n32
  n616 -->|Depends on| n285
  n616 -->|Depends on| n200
  n616 -->|Depends on| n615
  n616 -->|Depends on| n20
  n616 -->|Depends on| n18
  n616 -->|Depends on| n250
  n617 -->|Serves| n393
  n617 -->|Part of| n707
  n617 -->|Depends on| n20
  n617 -->|Depends on| n143
  n617 -->|Depends on| n147
  n617 -->|Depends on| n643
  n617 -->|Depends on| n632
  n617 -->|Depends on| n751
  n617 -->|Depends on| n691
  n618 -->|Verifies| n617
  n618 -->|In| n30
  n618 -->|Depends on| n617
  n618 -->|Depends on| n21
  n618 -->|Depends on| n147
  n618 -->|Depends on| n643
  n618 -->|Depends on| n619
  n618 -->|Depends on| n751
  n618 -->|Depends on| n250
  n620 -->|Serves| n393
  n620 -->|Part of| n707
  n620 -->|Depends on| n706
  n620 -->|Depends on| n648
  n620 -->|Depends on| n691
  n621 -->|Serves| n393
  n622 -->|Serves| n393
  n623 -->|In| n26
  n624 -->|In| n13
  n625 -->|Serves| n393
  n626 -->|Checks| n632
  n626 -->|Run by| n132
  n626 -->|Signed by| n652
  n627 -->|Checks| n632
  n627 -->|Run by| n107
  n627 -->|Signed by| n652
  n627 -->|Verifies| n287
  n627 -->|Verifies| n289
  n627 -->|Verifies| n288
  n627 -->|Verifies| n314
  n627 -->|Verifies| n315
  n627 -->|Verifies| n316
  n627 -->|Verifies| n337
  n627 -->|Verifies| n321
  n627 -->|Verifies| n319
  n627 -->|Verifies| n335
  n628 -->|Chooses| n671
  n628 -->|Chooses| n670
  n628 -->|In| n13
  n628 -->|In| n26
  n628 -->|Serves| n393
  n629 -->|In| n13
  n629 -->|Serves| n393
  n630 -->|Signed by| n652
  n631 -->|Serves| n393
  n632 -->|Produced by| n31
  n633 -->|Serves| n393
  n634 -->|Serves| n393
  n635 -->|Its obligations| n634
  n635 -->|Its obligations| n646
  n635 -->|Its obligations| n621
  n635 -->|Its obligations| n625
  n635 -->|Its obligations| n622
  n635 -->|Its obligations| n633
  n635 -->|Its obligations| n631
  n636 -->|Depends on| n209
  n636 -->|Depends on| n6
  n636 -->|Depends on| n7
  n636 -->|Depends on| n18
  n636 -->|Depends on| n143
  n636 -->|Depends on| n142
  n636 -->|Depends on| n145
  n637 -->|Chooses| n636
  n637 -->|In| n13
  n637 -->|Serves| n393
  n640 -->|Checks| n638
  n640 -->|Run by| n661
  n640 -->|Signed by| n652
  n642 -->|Serves| n393
  n644 -->|Ships| n704
  n644 -->|Requires| n647
  n644 -->|Requires| n675
  n644 -->|Requires| n645
  n644 -->|Programs assembled for| n13
  n644 -->|Follows the policy| n654
  n645 -->|Signed by| n652
  n646 -->|Serves| n393
  n647 -->|Signed by| n652
  n647 -->|Verifies| n666
  n649 -->|Amends| n648
  n650 -->|Amends| n648
  n651 -->|Amends| n648
  n651 -->|Replaces| n650
  n653 -->|Serves| n393
  n653 -->|Applied by| n674
  n654 -->|Its obligations| n634
  n654 -->|Its obligations| n622
  n654 -->|Its obligations| n703
  n655 -->|Ships| n632
  n655 -->|Ships| n638
  n655 -->|Requires| n630
  n655 -->|Deployed by| n99
  n655 -->|Programs assembled for| n13
  n655 -->|Follows the policy| n635
  n657 -->|Runs elsewhere| n659
  n657 -->|Its writer's settings| n656
  n658 -->|Serves| n393
  n658 -->|Applied by| n673
  n658 -->|Applied by| n696
  n658 -->|Applied by| n700
  n658 -->|Applied by| n702
  n659 -->|Ships| n704
  n659 -->|Programs assembled for| n13
  n660 -->|Verifies| n661
  n660 -->|Verifies| n642
  n660 -->|In| n30
  n660 -->|Depends on| n661
  n660 -->|Depends on| n638
  n660 -->|Depends on| n642
  n660 -->|Depends on| n691
  n660 -->|Depends on| n641
  n660 -->|Depends on| n250
  n661 -->|Serves| n393
  n661 -->|Part of| n707
  n661 -->|Depends on| n638
  n661 -->|Depends on| n246
  n661 -->|Depends on| n642
  n661 -->|Depends on| n639
  n661 -->|Depends on| n691
  n662 -->|Verifies| n671
  n662 -->|Verifies| n670
  n662 -->|Verifies| n673
  n662 -->|In| n30
  n662 -->|Depends on| n694
  n662 -->|Depends on| n701
  n662 -->|Depends on| n706
  n662 -->|Depends on| n648
  n662 -->|Depends on| n680
  n662 -->|Depends on| n143
  n662 -->|Depends on| n147
  n662 -->|Depends on| n338
  n662 -->|Depends on| n250
  n663 -->|Verifies| n669
  n663 -->|In| n30
  n663 -->|Depends on| n706
  n663 -->|Depends on| n648
  n663 -->|Depends on| n143
  n663 -->|Depends on| n250
  n664 -->|In| n13
  n664 -->|In| n30
  n664 -->|Serves| n393
  n666 -->|Depends on| n665
  n667 -->|Serves| n393
  n667 -->|Applied by| n664
  n667 -->|Applied by| n668
  n668 -->|Chooses| n669
  n668 -->|In| n13
  n668 -->|Serves| n393
  n669 -->|Serves| n393
  n669 -->|Depends on| n706
  n669 -->|Depends on| n648
  n669 -->|Depends on| n143
  n670 -->|Serves| n393
  n670 -->|Depends on| n143
  n670 -->|Depends on| n145
  n670 -->|Depends on| n147
  n670 -->|Depends on| n148
  n670 -->|Depends on| n338
  n670 -->|Depends on| n680
  n671 -->|Serves| n393
  n671 -->|Depends on| n706
  n671 -->|Depends on| n648
  n671 -->|Depends on| n143
  n671 -->|Depends on| n680
  n672 -->|Chooses| n671
  n672 -->|Chooses| n670
  n672 -->|Chooses| n673
  n672 -->|Chooses| n669
  n672 -->|In| n30
  n673 -->|Serves| n393
  n673 -->|Depends on| n694
  n673 -->|Depends on| n701
  n673 -->|Depends on| n680
  n673 -->|Depends on| n143
  n673 -->|Depends on| n147
  n674 -->|In| n13
  n674 -->|In| n26
  n675 -->|Signed by| n652
  n676 -->|Serves| n393
  n676 -->|Applied by| n637
  n678 -->|Runs elsewhere| n644
  n678 -->|Its writer's settings| n677
  n679 -->|Serves| n393
  n679 -->|Part of| n707
  n679 -->|Depends on| n706
  n679 -->|Depends on| n648
  n679 -->|Depends on| n691
  n681 -->|Amends| n680
  n682 -->|Amends| n680
  n682 -->|Replaces| n681
  n683 -->|Amends| n680
  n683 -->|Replaces| n682
  n684 -->|Run by| n679
  n684 -->|Signed by| n652
  n686 -->|Requires| n684
  n686 -->|Deployed by| n620
  n686 -->|Programs assembled for| n13
  n686 -->|Follows the policy| n692
  n687 -->|In| n13
  n687 -->|In| n26
  n688 -->|Ships| n678
  n688 -->|Ships| n702
  n688 -->|Ships| n657
  n689 -->|In| n30
  n690 -->|In| n13
  n690 -->|In| n26
  n691 -->|Written in| n246
  n692 -->|Its obligations| n634
  n692 -->|Its obligations| n622
  n692 -->|Its obligations| n631
  n693 -->|Verifies| n679
  n693 -->|Verifies| n620
  n693 -->|In| n30
  n693 -->|Depends on| n679
  n693 -->|Depends on| n620
  n693 -->|Depends on| n706
  n693 -->|Depends on| n648
  n693 -->|Depends on| n685
  n693 -->|Depends on| n691
  n693 -->|Depends on| n250
  n695 -->|Its obligations| n622
  n696 -->|Chooses| n673
  n696 -->|In| n13
  n696 -->|Serves| n393
  n698 -->|Amends| n697
  n699 -->|Amends| n697
  n699 -->|Replaces| n698
  n700 -->|Ships| n694
  n700 -->|Programs assembled for| n13
  n700 -->|Follows the policy| n695
  n702 -->|Runs elsewhere| n700
  n702 -->|Its writer's settings| n697
  n702 -->|Makes available, once shipped| n694
  n703 -->|Serves| n400
  n705 -->|Serves| n393
  n705 -->|Applied by| n636
  n705 -->|Applied by| n637
  n705 -->|Applied by| n656
  n707 -->|Deployed in| n13
  n708 -->|Chooses| n666
  n708 -->|In| n13
  n708 -->|In| n26
  n709 -->|In| n13
  n709 -->|In| n30
  n709 -->|Serves| n393
  n710 -->|In| n13
  n710 -->|Serves| n393
  n711 -->|Serves| n393
  n711 -->|Depends on| n143
  n711 -->|Depends on| n712
  n711 -->|Depends on| n6
  n711 -->|Depends on| n18
  n711 -->|Depends on| n240
  n713 -->|In| n30
  n713 -->|Serves| n393
  n714 -->|In| n13
  n714 -->|Serves| n393
  n715 -->|In| n13
  n715 -->|Serves| n393
  n717 -->|Serves| n393
  n717 -->|Depends on| n147
  n718 -->|Serves| n393
  n718 -->|Depends on| n143
  n718 -->|Depends on| n723
  n718 -->|Depends on| n6
  n718 -->|Depends on| n18
  n718 -->|Depends on| n9
  n718 -->|Depends on| n179
  n719 -->|In| n30
  n719 -->|Serves| n393
  n720 -->|Serves| n393
  n720 -->|Depends on| n147
  n720 -->|Depends on| n193
  n720 -->|Depends on| n189
  n720 -->|Depends on| n143
  n720 -->|Depends on| n6
  n720 -->|Depends on| n18
  n721 -->|Refines| n393
  n722 -->|Accepts| n721
  n730 -->|Serves| n393
  n730 -->|Depends on| n144
  n730 -->|Depends on| n243
  n734 -->|Written in| n246
  n735 -->|Serves| n393
  n735 -->|Applied by| n738
  n735 -->|Applied by| n27
  n736 -->|Serves| n393
  n736 -->|Applied by| n738
  n736 -->|Applied by| n730
  n736 -->|Applied by| n27
  n737 -->|In| n13
  n737 -->|In| n30
  n737 -->|Serves| n393
  n738 -->|Serves| n393
  n738 -->|Serves| n400
  n738 -->|Depends on| n27
  n738 -->|Depends on| n731
  n738 -->|Depends on| n734
  n738 -->|Depends on| n732
  n738 -->|Depends on| n733
  n738 -->|Depends on| n726
  n738 -->|Depends on| n6
  n738 -->|Depends on| n10
  n738 -->|Depends on| n23
  n738 -->|Depends on| n143
  n738 -->|Depends on| n18
  n738 -->|Depends on| n9
  n739 -->|Defined by| n742
  n739 -->|Read in| n745
  n739 -->|Depends on| n742
  n740 -->|Defined by| n742
  n740 -->|Read in| n745
  n740 -->|Depends on| n742
  n741 -->|Defined by| n742
  n741 -->|Read in| n745
  n741 -->|Depends on| n742
  n741 -->|Depends on| n745
  n743 -->|Defined by| n742
  n743 -->|Read in| n745
  n743 -->|Depends on| n742
  n743 -->|Depends on| n741
  n744 -->|Defined by| n742
  n744 -->|Read in| n745
  n744 -->|Depends on| n742
  n744 -->|Depends on| n748
  n744 -->|Depends on| n741
  n745 -->|Defined by| n742
  n745 -->|Read by| n738
  n745 -->|Uses| n259
  n746 -->|Serves| n393
  n746 -->|Depends on| n749
  n746 -->|Depends on| n742
  n746 -->|Depends on| n747
  n746 -->|Depends on| n243
  n750 -->|Serves| n393
  n750 -->|Depends on| n742
  n750 -->|Depends on| n748
  n750 -->|Depends on| n143
  n750 -->|Depends on| n740
  n750 -->|Depends on| n741
  n750 -->|Depends on| n743
  n750 -->|Depends on| n739
  n750 -->|Depends on| n744
  n750 -->|Depends on| n18
  n750 -->|Depends on| n19
  n750 -->|Depends on| n243
  n752 -->|Serves| n393
  n752 -->|Depends on| n138
  n752 -->|Depends on| n751
  n752 -->|Depends on| n146
  n752 -->|Depends on| n148
  n752 -->|Depends on| n18
  n752 -->|Depends on| n19
  n752 -->|Depends on| n243
  n23 -.->|Depends on| n25
  n24 -.->|Depends on| n19
  n729 -.->|Depends on| n731
  n650 -.-|Overlaps| n651
  n681 -.-|Overlaps| n682
  n681 -.-|Overlaps| n683
  n682 -.-|Overlaps| n683
  n698 -.-|Overlaps| n699
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n140,n600,n606,n649,n650,n651,n681,n682,n683,n698,n699 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
