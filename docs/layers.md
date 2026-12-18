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
    n23["What a project reads besides its libraries<br/><small>Port</small>"]:::neutral
    n24["Where readings are kept<br/><small>Port</small>"]:::neutral
    n25["Rendering does not read the graph<br/><small>Architecture rule</small>"]:::held
    n26["Where runs are kept<br/><small>Port</small>"]:::neutral
    n27["A session of Claude Code<br/><small>Environment</small>"]:::neutral
    n28["Syntax trees<br/><small>Port</small>"]:::neutral
    n29["Terminal<br/><small>Port</small>"]:::neutral
    n30["Terminal log<br/><small>Port</small>"]:::neutral
    n31["Test<br/><small>Environment</small>"]:::neutral
    n32["Trame on the command line<br/><small>Component</small>"]:::neutral
    n33["Type checking<br/><small>Port</small>"]:::neutral
    n34["TypeScript compiler<br/><small>Port</small>"]:::neutral
    n35["Write log<br/><small>Port</small>"]:::neutral
  end
  subgraph branches["Trame · Branches"]
    n36["How a branch is classed<br/><small>Function</small>"]:::held
    n37["The branches of code<br/><small>Decision</small>"]:::neutral
    n38["Which branches are refused<br/><small>Decision</small>"]:::neutral
    n39["The scenarios run each branch both ways<br/><small>Architecture decision</small>"]:::held
    n40["Which branches the scenarios run both ways<br/><small>Decision</small>"]:::neutral
    n41["Every branch is classed by what decides it<br/><small>Architecture decision</small>"]:::held
    n42["A sample of two ways<br/><small>Function</small>"]:::held
    n43["The limit of the sample of two ways<br/><small>Decision</small>"]:::neutral
    n44["Where the sample's branch is<br/><small>Decision</small>"]:::neutral
    n45["What a dependency brings a branch<br/><small>Decision</small>"]:::neutral
  end
  subgraph browser["Trame · The page in a browser"]
    n46["Trame's page, assembled<br/><small>Architecture decision</small>"]:::held
    n47["The browser runs the page<br/><small>Technical choice</small>"]:::held
  end
  subgraph command-scenarios["Trame · Scenarios of the commands"]
    n48["An adoption recorded<br/><small>Scenario</small>"]:::held
    n49["What an adoption is checked with<br/><small>Decision</small>"]:::neutral
    n50["An advance, in memory<br/><small>Scenario</small>"]:::held
    n51["What the engines an advance starts answer in a scenario<br/><small>Decision</small>"]:::neutral
    n52["An advance that stops, or refuses its candidate<br/><small>Scenario</small>"]:::held
    n53["What an amendment is checked with<br/><small>Decision</small>"]:::neutral
    n54["What the example is assembled for<br/><small>Decision</small>"]:::neutral
    n55["A body is read and checked<br/><small>Scenario</small>"]:::held
    n56["Bodies the reader is given<br/><small>Decision</small>"]:::neutral
    n57["What a project publishes, in a scenario<br/><small>Decision</small>"]:::neutral
    n58["The command line<br/><small>Scenario</small>"]:::held
    n59["A component assembled<br/><small>Scenario</small>"]:::held
    n60["A component run<br/><small>Scenario</small>"]:::held
    n61["Declarations published<br/><small>Scenario</small>"]:::held
    n62["The doctor<br/><small>Scenario</small>"]:::held
    n63["The engine's API<br/><small>Scenario</small>"]:::held
    n64["Evidence brought back<br/><small>Scenario</small>"]:::held
    n65["Evidence given for someone<br/><small>Scenario</small>"]:::held
    n66["An example's output written again<br/><small>Scenario</small>"]:::held
    n67["The examples of a project, met<br/><small>Scenario</small>"]:::held
    n68["A library carries kinds<br/><small>Scenario</small>"]:::held
    n69["The laws, tested by their command<br/><small>Scenario</small>"]:::held
    n70["A command of a library the project chooses<br/><small>Scenario</small>"]:::held
    n71["A library released<br/><small>Scenario</small>"]:::held
    n72["The manifest written<br/><small>Scenario</small>"]:::held
    n73["Measured on demand<br/><small>Scenario</small>"]:::held
    n74["Who a measure is recorded for<br/><small>Decision</small>"]:::neutral
    n75["The packages audited<br/><small>Scenario</small>"]:::held
    n76["A project's packages installed where they lie<br/><small>Scenario</small>"]:::held
    n77["The packages upgraded<br/><small>Scenario</small>"]:::held
    n78["The example's page, as it assembles it<br/><small>Scenario</small>"]:::held
    n79["The page delivered<br/><small>Scenario</small>"]:::held
    n80["A part of a value removed<br/><small>Scenario</small>"]:::held
    n81["Only the parts a project chooses are published<br/><small>Scenario</small>"]:::held
    n82["Who a program is given, in the scenarios<br/><small>Decision</small>"]:::neutral
    n83["A program given the person who ships<br/><small>Scenario</small>"]:::held
    n84["A command of the project<br/><small>Scenario</small>"]:::held
    n85["A project repaired<br/><small>Scenario</small>"]:::held
    n86["What the scenarios ask of those projects<br/><small>Decision</small>"]:::neutral
    n87["A project started<br/><small>Scenario</small>"]:::held
    n88["A published value changed<br/><small>Scenario</small>"]:::held
    n89["The registry filled<br/><small>Scenario</small>"]:::held
    n90["Declarations rewritten<br/><small>Decision</small>"]:::neutral
    n91["What a program run in a scenario answers<br/><small>Decision</small>"]:::neutral
    n92["The projects of the repository the scenarios enter<br/><small>Decision</small>"]:::neutral
    n93["Shipments run, evidence given<br/><small>Scenario</small>"]:::held
    n94["Stages shipped in order<br/><small>Scenario</small>"]:::held
    n95["A Terraform module is checked<br/><small>Scenario</small>"]:::held
    n96["Terraform modules to check<br/><small>Decision</small>"]:::neutral
    n97["A value amended<br/><small>Scenario</small>"]:::held
    n98["Views asked of the example<br/><small>Decision</small>"]:::neutral
  end
  subgraph commands["Trame · Commands"]
    n99["The add-ons of a command the engine keeps<br/><small>Function</small>"]:::held
    n100["Advance<br/><small>Entry point</small>"]:::held
    n101["Amend<br/><small>Entry point</small>"]:::held
    n102["An amendment prepared<br/><small>Function</small>"]:::held
    n103["Assemble a component<br/><small>Entry point</small>"]:::held
    n104["Assembler<br/><small>Function</small>"]:::held
    n105["Audit the packages<br/><small>Entry point</small>"]:::held
    n106["A command of the project, or a view<br/><small>Entry point</small>"]:::held
    n107["Deliver<br/><small>Entry point</small>"]:::held
    n108["Ask the machine<br/><small>Entry point</small>"]:::held
    n109["Evidence brought back<br/><small>Function</small>"]:::held
    n110["Evidence given<br/><small>Function</small>"]:::held
    n111["How the evidence a command writes is sealed<br/><small>Function</small>"]:::held
    n112["Rewriting an example<br/><small>Function</small>"]:::held
    n113["Examples<br/><small>Entry point</small>"]:::held
    n114["Help<br/><small>Entry point</small>"]:::held
    n115["Start a project<br/><small>Entry point</small>"]:::held
    n116["Install the packages the project reads<br/><small>Entry point</small>"]:::held
    n117["A project's packages installed by the engine, from the graph<br/><small>Architecture decision</small>"]:::held
    n118["Measure what the scenarios run<br/><small>Entry point</small>"]:::held
    n119["What the scenarios run is measured on demand, and kept as evidence<br/><small>Architecture decision</small>"]:::held
    n120["Preparation<br/><small>Function</small>"]:::held
    n121["What a person may do to a project, through the API<br/><small>Function</small>"]:::held
    n122["The project's commands<br/><small>Function</small>"]:::held
    n123["The project's page<br/><small>Function</small>"]:::held
    n124["Publish<br/><small>Entry point</small>"]:::held
    n125["Record evidence<br/><small>Entry point</small>"]:::held
    n126["A module of references<br/><small>Function</small>"]:::held
    n127["Fill the registry<br/><small>Entry point</small>"]:::held
    n128["Release a version<br/><small>Entry point</small>"]:::held
    n129["Render a view<br/><small>Function</small>"]:::held
    n130["Run a component<br/><small>Entry point</small>"]:::held
    n131["Ship<br/><small>Entry point</small>"]:::held
    n132["What a project takes, written<br/><small>Function</small>"]:::held
    n133["Test the laws<br/><small>Entry point</small>"]:::held
    n134["Upgrade<br/><small>Entry point</small>"]:::held
    n135["Write the manifest<br/><small>Entry point</small>"]:::held
  end
  subgraph conventions["Trame · Conventions"]
    n136["How an amendment is named<br/><small>Decision</small>"]:::neutral
    n137["Default rank<br/><small>Decision</small>"]:::neutral
    n138["Documentation comment<br/><small>Decision</small>"]:::neutral
    n139["The frozen API<br/><small>Standard</small>"]:::neutral
    n140["trame install, on the command line<br/><small>Standard</small>"]:::neutral
    n141["Installing a project's packages, kept<br/><small>Amendment</small>"]:::neutral
    n142["The commands the engine keeps<br/><small>Decision</small>"]:::neutral
    n143["The language's names<br/><small>Decision</small>"]:::neutral
    n144["Project layout<br/><small>Decision</small>"]:::neutral
    n145["The prelude's public API<br/><small>Decision</small>"]:::neutral
    n146["How a project starts<br/><small>Decision</small>"]:::neutral
    n147["Names of steps<br/><small>Decision</small>"]:::neutral
    n148["Trame's commands<br/><small>Standard</small>"]:::neutral
    n149["Trame's environment<br/><small>Standard</small>"]:::neutral
    n150["Order of the view groups<br/><small>Decision</small>"]:::neutral
    n151["What a project takes<br/><small>Decision</small>"]:::neutral
  end
  subgraph delivery["Trame · Delivery"]
    n152["How a bundle is led<br/><small>Decision</small>"]:::neutral
    n153["Style of a delivered page<br/><small>Syntax element</small>"]:::held
    n154["The names a bundle is led by<br/><small>Function</small>"]:::held
  end
  subgraph doctor["Trame · Doctor"]
    n155["Asking<br/><small>Function</small>"]:::held
    n156["The clock gives the day<br/><small>Implementation</small>"]:::held
    n157["What the doctor writes, runs and waits for<br/><small>Decision</small>"]:::neutral
    n158["What the engine needs of the machine<br/><small>Port</small>"]:::neutral
    n159["What the engine asks the machine<br/><small>Technical choice</small>"]:::held
    n160["A file written is read back<br/><small>Implementation</small>"]:::held
    n161["The installer installs what a manifest names and writes its lockfile<br/><small>Implementation</small>"]:::held
    n162["A program runs with the engine's loader, and prints what it says<br/><small>Implementation</small>"]:::held
    n163["The registry answers about the packages<br/><small>Implementation</small>"]:::held
    n164["A run is kept, and given back until a file it read changes<br/><small>Implementation</small>"]:::held
    n165["A server listens on a port the system gives<br/><small>Implementation</small>"]:::held
    n166["The time passes<br/><small>Implementation</small>"]:::held
    n167["A directory copied is the same as the original<br/><small>Implementation</small>"]:::held
  end
  subgraph documents["Trame · Documents"]
    n168["Documents written in the library's language<br/><small>Technical choice</small>"]:::held
    n169["Settings of the documents<br/><small>Decision</small>"]:::neutral
    n170["The punctuation is the language's<br/><small>Architecture decision</small>"]:::held
    n171["Visible text<br/><small>Function</small>"]:::held
  end
  subgraph engine["Trame · Engine"]
    n172["Assembly<br/><small>Function</small>"]:::held
    n173["Compilation API<br/><small>Function</small>"]:::held
    n174["Compiler<br/><small>Function</small>"]:::held
    n175["Cycles<br/><small>Function</small>"]:::held
    n176["Date bundle<br/><small>Function</small>"]:::held
    n177["Files an editor leaves<br/><small>Decision</small>"]:::neutral
    n178["The fingerprint of an engine<br/><small>Function</small>"]:::held
    n179["Length of a fingerprint<br/><small>Decision</small>"]:::neutral
    n180["Fingerprints<br/><small>Function</small>"]:::held
    n181["A measure in a fresh process<br/><small>Function</small>"]:::held
    n182["Pseudo-random generator<br/><small>Function</small>"]:::held
    n183["Graph<br/><small>Function</small>"]:::held
    n184["Judged harder<br/><small>Function</small>"]:::held
    n185["What tells a project's runs apart<br/><small>Decision</small>"]:::neutral
    n186["Laws<br/><small>Function</small>"]:::held
    n187["The laws are requirements<br/><small>Architecture decision</small>"]:::held
    n188["Lock<br/><small>Function</small>"]:::held
    n189["Machine outputs<br/><small>Function</small>"]:::held
    n190["Where the packages a project reads lie<br/><small>Function</small>"]:::held
    n191["The days of history a page offers<br/><small>Decision</small>"]:::neutral
    n192["Payload<br/><small>Function</small>"]:::held
    n193["Positions<br/><small>Function</small>"]:::held
    n194["Project<br/><small>Function</small>"]:::held
    n195["The runs of a project<br/><small>Function</small>"]:::held
    n196["References<br/><small>Function</small>"]:::held
    n197["The engine started again<br/><small>Function</small>"]:::held
    n198["A shipment's pipeline<br/><small>Function</small>"]:::held
    n199["Static reading<br/><small>Function</small>"]:::held
    n200["The language receives the graph's values<br/><small>Architecture decision</small>"]:::held
    n201["Options of the static reading<br/><small>Decision</small>"]:::neutral
    n202["Views<br/><small>Function</small>"]:::held
    n203["Watching a project<br/><small>Function</small>"]:::held
    n204["Wiring<br/><small>Function</small>"]:::held
  end
  subgraph generations["Trame · Generations"]
    n205["Accept a candidate<br/><small>Requirement</small>"]:::held
    n206["What a candidate needs to be accepted<br/><small>Acceptance criteria</small>"]:::held
    n207["What an advance assembles<br/><small>Decision</small>"]:::neutral
    n208["The engine a project runs<br/><small>Decision</small>"]:::neutral
    n209["Generations that share the language<br/><small>Decision</small>"]:::neutral
    n210["Records of the releases<br/><small>Function</small>"]:::held
    n211["Releases of the engine<br/><small>Decision</small>"]:::neutral
  end
  subgraph languages["Trame · Languages"]
    n212["Drivers<br/><small>Function</small>"]:::held
    n213["What a writer writes is read back before it is written<br/><small>Architecture decision</small>"]:::held
  end
  subgraph laws["Trame · Laws"]
    n214["Answers without crashing<br/><small>Requirement</small>"]:::held
    n215["Criteria of the answers without crashing<br/><small>Acceptance criteria</small>"]:::held
    n216["A blocking hole has an owner<br/><small>Requirement</small>"]:::held
    n217["Criteria of the owner of a blocking hole<br/><small>Acceptance criteria</small>"]:::held
    n218["The resolution returns only what it is given<br/><small>Requirement</small>"]:::held
    n219["Criteria of the closed resolution<br/><small>Acceptance criteria</small>"]:::held
    n220["Complete declaration<br/><small>Requirement</small>"]:::held
    n221["Criteria of the complete declaration<br/><small>Acceptance criteria</small>"]:::held
    n222["Complete declaration of a view<br/><small>Requirement</small>"]:::held
    n223["Criteria of the declaration of a view<br/><small>Acceptance criteria</small>"]:::held
    n224["A hole says what is wrong by its code<br/><small>Requirement</small>"]:::held
    n225["Criteria of the code of a hole<br/><small>Acceptance criteria</small>"]:::held
    n226["Produces only the intermediate format<br/><small>Requirement</small>"]:::held
    n227["Criteria of the intermediate format<br/><small>Acceptance criteria</small>"]:::held
    n228["The resolution does not depend on the order<br/><small>Requirement</small>"]:::held
    n229["Criteria of the resolution in any order<br/><small>Acceptance criteria</small>"]:::held
    n230["Same input, same answer<br/><small>Requirement</small>"]:::held
    n231["Criteria of the same answer<br/><small>Acceptance criteria</small>"]:::held
    n232["Kinds and views that can be trusted<br/><small>Goal</small>"]:::neutral
    n233["Without evidence, the status is unknown<br/><small>Requirement</small>"]:::held
    n234["Criteria of the status without evidence<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph libraries["Trame · Libraries"]
    n235["What belongs to a library<br/><small>Requirement</small>"]:::held
    n236["Criteria of what belongs to a library<br/><small>Acceptance criteria</small>"]:::held
    n237["Names of a library's releases<br/><small>Decision</small>"]:::neutral
    n238["A release is settled<br/><small>Requirement</small>"]:::held
    n239["Criteria of a settled release<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph messages["Trame · Messages"]
    n240["Messages of an advance<br/><small>Message catalog</small>"]:::neutral
    n241["Messages of the commands<br/><small>Message catalog</small>"]:::neutral
    n242["Messages of the compiler<br/><small>Message catalog</small>"]:::neutral
    n243["A catalog counts in its language<br/><small>Architecture decision</small>"]:::held
    n244["Messages of the drivers<br/><small>Message catalog</small>"]:::neutral
    n245["Words of Trame's views<br/><small>Message catalog</small>"]:::neutral
    n246["Words of the kinds<br/><small>Message catalog</small>"]:::neutral
    n247["Language<br/><small>Decision</small>"]:::neutral
    n248["Messages of the laws<br/><small>Message catalog</small>"]:::neutral
    n249["Messages of the outputs<br/><small>Message catalog</small>"]:::neutral
    n250["Messages of the platform<br/><small>Message catalog</small>"]:::neutral
    n251["Messages of the scenarios<br/><small>Message catalog</small>"]:::neutral
    n252["Messages of the views<br/><small>Message catalog</small>"]:::neutral
    n253["Words of the views<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Trame · Packages"]
    n254["Grammar of Bash<br/><small>Package</small>"]:::held
    n255["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n256["Grammar of CSS<br/><small>Package</small>"]:::held
    n257["The renderers of documents<br/><small>Package</small>"]:::neutral
    n258["esbuild<br/><small>Package</small>"]:::held
    n259["The commands every project runs<br/><small>Package</small>"]:::neutral
    n260["Grammar of HCL<br/><small>Package</small>"]:::held
    n261["Grammar of HTML<br/><small>Package</small>"]:::held
    n262["The judgment<br/><small>Package</small>"]:::neutral
    n263["The questions of the machine<br/><small>Package</small>"]:::neutral
    n264["Types of Node.js<br/><small>Package</small>"]:::held
    n265["npm's clean install<br/><small>Standard</small>"]:::neutral
    n266["npm<br/><small>Package</small>"]:::neutral
    n267["npm's lockfile<br/><small>Standard</small>"]:::neutral
    n268["Audit of the packages<br/><small>Decision</small>"]:::neutral
    n269["The people of the repository<br/><small>Package</small>"]:::neutral
    n270["The signatures<br/><small>Package</small>"]:::neutral
    n271["The standard library<br/><small>Package</small>"]:::neutral
    n272["tsx<br/><small>Package</small>"]:::held
    n273["Grammar of TypeScript<br/><small>Package</small>"]:::held
    n274["TypeScript<br/><small>Package</small>"]:::held
    n275["TypeScript 7<br/><small>Package</small>"]:::held
    n276["Order of versions<br/><small>Function</small>"]:::held
    n277["web-tree-sitter<br/><small>Package</small>"]:::held
    n278["Grammar of YAML<br/><small>Package</small>"]:::held
  end
  subgraph page["Trame · The page"]
    n279["Bundle of the page<br/><small>Decision</small>"]:::neutral
    n280["How the engine makes a page<br/><small>Technical choice</small>"]:::held
    n281["The page's program<br/><small>Decision</small>"]:::neutral
    n282["The page is the library's<br/><small>Architecture decision</small>"]:::held
  end
  subgraph platform["Trame · Platform"]
    n283["One place for every engine<br/><small>Function</small>"]:::held
    n284["Amendments go in the sources<br/><small>Technical choice</small>"]:::held
    n285["Checked by TypeScript 7<br/><small>Implementation</small>"]:::held
    n286["Checked by TypeScript 6<br/><small>Implementation</small>"]:::neutral
    n287["The TypeScript compiler reads the declarations<br/><small>Technical choice</small>"]:::held
    n288["System files, for reading<br/><small>Implementation</small>"]:::held
    n289["Trees on disk<br/><small>Implementation</small>"]:::held
    n290["System files, for writing<br/><small>Implementation</small>"]:::held
    n291["Each origin its source<br/><small>Technical choice</small>"]:::held
    n292["Where the engine's own files are<br/><small>Decision</small>"]:::neutral
    n293["The engine's own files sit beside its code<br/><small>Technical choice</small>"]:::held
    n294["esbuild<br/><small>Implementation</small>"]:::unknown
    n295["esbuild bundles the page's program<br/><small>Technical choice</small>"]:::unknown
    n296["Example process<br/><small>Function</small>"]:::held
    n297["Example project<br/><small>Decision</small>"]:::neutral
    n298["Scenarios write in memory, over the disk<br/><small>Technical choice</small>"]:::held
    n299["Scenarios run in memory<br/><small>Technical choice</small>"]:::held
    n300["Amendments in place<br/><small>Implementation</small>"]:::held
    n301["Lines shown on an exit in test<br/><small>Decision</small>"]:::neutral
    n302["Packages by their local path<br/><small>Implementation</small>"]:::held
    n303["Packages from the local registry<br/><small>Implementation</small>"]:::held
    n304["Where the local registry is<br/><small>Decision</small>"]:::neutral
    n305["What the scenarios run is measured by V8<br/><small>Technical choice</small>"]:::held
    n306["What the scenarios run is measured by V8<br/><small>Architecture decision</small>"]:::held
    n307["Files in memory, over the disk<br/><small>Implementation</small>"]:::held
    n308["Temporary directories in memory<br/><small>Decision</small>"]:::neutral
    n309["Terminal in memory<br/><small>Function</small>"]:::held
    n310["Command line<br/><small>Implementation</small>"]:::held
    n311["SHA-256 hashes<br/><small>Implementation</small>"]:::held
    n312["On a machine, Node.js reads, writes and runs<br/><small>Technical choice</small>"]:::held
    n313["Node paths<br/><small>Implementation</small>"]:::held
    n314["NodePlatform<br/><small>Technical choice</small>"]:::held
    n315["Node process<br/><small>Implementation</small>"]:::held
    n316["Node programs<br/><small>Implementation</small>"]:::held
    n317["Node terminal<br/><small>Implementation</small>"]:::held
    n318["No installer in test<br/><small>Implementation</small>"]:::held
    n319["No registry in test<br/><small>Function</small>"]:::held
    n320["npm installs<br/><small>Implementation</small>"]:::held
    n321["npm on this machine<br/><small>Technical choice</small>"]:::unknown
    n322["npm's reports<br/><small>Implementation</small>"]:::held
    n323["The sources of the origins are chosen<br/><small>Architecture decision</small>"]:::held
    n324["The origins of the scenarios<br/><small>Technical choice</small>"]:::held
    n325["Packages by their origin<br/><small>Implementation</small>"]:::held
    n326["Each package comes from where its reference says<br/><small>Technical choice</small>"]:::held
    n327["A project reaches Trame from npm<br/><small>Architecture decision</small>"]:::unknown
    n328["Readings are kept on disk, by the code that reads<br/><small>Technical choice</small>"]:::held
    n329["Readings kept on disk<br/><small>Implementation</small>"]:::held
    n330["TypeScript compiler<br/><small>Implementation</small>"]:::held
    n331["Results kept in the process<br/><small>Implementation</small>"]:::held
    n332["A run is kept while what it reads is as it was<br/><small>Technical choice</small>"]:::held
    n333["Runs kept in the process<br/><small>Implementation</small>"]:::held
    n334["In the scenarios, runs are kept in the process<br/><small>Technical choice</small>"]:::held
    n335["On a machine, runs are kept on disk<br/><small>Technical choice</small>"]:::held
    n336["Runs kept on disk<br/><small>Implementation</small>"]:::held
    n337["Stopped clock<br/><small>Function</small>"]:::held
    n338["System clock<br/><small>Implementation</small>"]:::held
    n339["Day of the scenarios<br/><small>Decision</small>"]:::neutral
    n340["Time of the scenarios<br/><small>Decision</small>"]:::neutral
    n341["Trame's names on npm<br/><small>Technical choice</small>"]:::unknown
    n342["Trame's prelude<br/><small>Implementation</small>"]:::held
    n343["tree-sitter reads the bodies<br/><small>Technical choice</small>"]:::held
    n344["tsx loader<br/><small>Implementation</small>"]:::held
    n345["tsx runs TypeScript<br/><small>Technical choice</small>"]:::held
    n346["Types checked by TypeScript 7<br/><small>Technical choice</small>"]:::held
    n347["Runner of TypeScript<br/><small>Decision</small>"]:::neutral
    n348["V8's coverage<br/><small>Implementation</small>"]:::held
    n349["tree-sitter in WebAssembly<br/><small>Implementation</small>"]:::held
  end
  subgraph principles["Trame · Principles"]
    n350["Who acts is declared<br/><small>Architecture decision</small>"]:::held
    n351["An amendment sits beside the value it changes<br/><small>Architecture decision</small>"]:::held
    n352["A change to a node is a claim<br/><small>Architecture decision</small>"]:::held
    n353["Trame runs the commands libraries offer<br/><small>Architecture decision</small>"]:::unknown
    n354["The data a product carries is a dataset<br/><small>Architecture decision</small>"]:::held
    n355["A product is delivered by a node of the graph<br/><small>Architecture decision</small>"]:::held
    n356["The engine: a graph like any product's<br/><small>Architecture decision</small>"]:::held
    n357["The engine is a provider, for Trame too<br/><small>Architecture decision</small>"]:::unknown
    n358["Every choice is a strategy of its domain<br/><small>Architecture decision</small>"]:::held
    n359["A literal in a body is an error<br/><small>Architecture decision</small>"]:::held
    n360["Evidence is sealed as its project chooses<br/><small>Architecture decision</small>"]:::unknown
    n361["Generations: frozen engines<br/><small>Architecture decision</small>"]:::held
    n362["The graph is written in TypeScript<br/><small>Architecture decision</small>"]:::held
    n363["The graph: the description of a product<br/><small>Architecture decision</small>"]:::held
    n364["The source carries the history<br/><small>Architecture decision</small>"]:::held
    n365["A key is made of its parts<br/><small>Architecture decision</small>"]:::held
    n366["A library is a Trame project, imported by path<br/><small>Architecture decision</small>"]:::held
    n367["A library is imported by its name<br/><small>Architecture decision</small>"]:::held
    n368["Every question of the machine is an add-on<br/><small>Architecture decision</small>"]:::unknown
    n369["Code holds no hidden decision<br/><small>Architecture decision</small>"]:::held
    n370["The prelude and the compiler know no kind of node<br/><small>Architecture decision</small>"]:::held
    n371["A literal in a kind or a view is an error<br/><small>Architecture decision</small>"]:::held
    n372["One output for each reader<br/><small>Architecture decision</small>"]:::held
    n373["The traversal API is the only way to read the graph<br/><small>Architecture decision</small>"]:::held
    n374["A package is used by its name<br/><small>Architecture decision</small>"]:::held
    n375["What a command does is played in memory first<br/><small>Architecture decision</small>"]:::held
    n376["The prelude: the runtime of the language<br/><small>Architecture decision</small>"]:::held
    n377["A project chooses the parts it publishes<br/><small>Architecture decision</small>"]:::held
    n378["A reading is kept by the code that reads<br/><small>Architecture decision</small>"]:::held
    n379["A part of a value is removed by a removal<br/><small>Architecture decision</small>"]:::held
    n380["A rule's cases are measured<br/><small>Architecture decision</small>"]:::held
    n381["A run is kept while what it reads is as it was<br/><small>Architecture decision</small>"]:::held
    n382["A scenario decides for itself<br/><small>Architecture decision</small>"]:::held
    n383["Trame's SDLC runs with std's tooling<br/><small>Architecture decision</small>"]:::unknown
    n384["A version ships through the graph<br/><small>Architecture decision</small>"]:::held
    n385["A technology is chosen in one node<br/><small>Architecture decision</small>"]:::unknown
    n386["Trame builds Trame<br/><small>Architecture decision</small>"]:::held
    n387["Types checked by TypeScript 7<br/><small>Architecture decision</small>"]:::held
    n388["An undecided value blocks; it does not crash<br/><small>Architecture decision</small>"]:::held
    n389["Without evidence, a status is unknown<br/><small>Architecture decision</small>"]:::held
    n390["Kinds and views: the vocabulary, as reviewed files<br/><small>Architecture decision</small>"]:::held
    n391["The words are in catalogs<br/><small>Architecture decision</small>"]:::held
  end
  subgraph product["Trame · Product"]
    n392["Candidate dates<br/><small>Decision</small>"]:::neutral
    n393["Claim sets<br/><small>Decision</small>"]:::neutral
    n394["A specification that runs<br/><small>Goal</small>"]:::neutral
    n395["A technology is changed in one node<br/><small>Goal</small>"]:::neutral
    n396["Nodes drawn per kind<br/><small>Decision</small>"]:::neutral
    n397["Owners drawn at random<br/><small>Decision</small>"]:::neutral
    n398["Values drawn by the laws<br/><small>Decision</small>"]:::neutral
    n399["Sort problems by severity<br/><small>Requirement</small>"]:::held
    n400["Criteria of the sort by severity<br/><small>Acceptance criteria</small>"]:::held
    n401["A single source of truth<br/><small>Goal</small>"]:::neutral
    n402["Every choice is a strategy of its domain<br/><small>Goal</small>"]:::neutral
    n403["Values drawn by the laws of a structure<br/><small>Decision</small>"]:::neutral
    n404["What is generic is written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Trame · Releases"]
    n405["Generation 1<br/><small>Release</small>"]:::neutral
    n406["Generation 10<br/><small>Release</small>"]:::neutral
    n407["Generation 100<br/><small>Release</small>"]:::neutral
    n408["Generation 101<br/><small>Release</small>"]:::neutral
    n409["Generation 102<br/><small>Release</small>"]:::neutral
    n410["Generation 103<br/><small>Release</small>"]:::neutral
    n411["Generation 104<br/><small>Release</small>"]:::neutral
    n412["Generation 105<br/><small>Release</small>"]:::neutral
    n413["Generation 106<br/><small>Release</small>"]:::neutral
    n414["Generation 107<br/><small>Release</small>"]:::neutral
    n415["Generation 108<br/><small>Release</small>"]:::neutral
    n416["Generation 109<br/><small>Release</small>"]:::neutral
    n417["Generation 11<br/><small>Release</small>"]:::neutral
    n418["Generation 110<br/><small>Release</small>"]:::neutral
    n419["Generation 111<br/><small>Release</small>"]:::neutral
    n420["Generation 112<br/><small>Release</small>"]:::neutral
    n421["Generation 113<br/><small>Release</small>"]:::neutral
    n422["Generation 114<br/><small>Release</small>"]:::neutral
    n423["Generation 115<br/><small>Release</small>"]:::neutral
    n424["Generation 116<br/><small>Release</small>"]:::neutral
    n425["Generation 117<br/><small>Release</small>"]:::neutral
    n426["Generation 118<br/><small>Release</small>"]:::neutral
    n427["Generation 119<br/><small>Release</small>"]:::neutral
    n428["Generation 12<br/><small>Release</small>"]:::neutral
    n429["Generation 120<br/><small>Release</small>"]:::neutral
    n430["Generation 121<br/><small>Release</small>"]:::neutral
    n431["Generation 122<br/><small>Release</small>"]:::neutral
    n432["Generation 123<br/><small>Release</small>"]:::neutral
    n433["Generation 124<br/><small>Release</small>"]:::neutral
    n434["Generation 125<br/><small>Release</small>"]:::neutral
    n435["Generation 126<br/><small>Release</small>"]:::neutral
    n436["Generation 127<br/><small>Release</small>"]:::neutral
    n437["Generation 128<br/><small>Release</small>"]:::neutral
    n438["Generation 129<br/><small>Release</small>"]:::neutral
    n439["Generation 13<br/><small>Release</small>"]:::neutral
    n440["Generation 130<br/><small>Release</small>"]:::neutral
    n441["Generation 131<br/><small>Release</small>"]:::neutral
    n442["Generation 132<br/><small>Release</small>"]:::neutral
    n443["Generation 133<br/><small>Release</small>"]:::neutral
    n444["Generation 134<br/><small>Release</small>"]:::neutral
    n445["Generation 135<br/><small>Release</small>"]:::neutral
    n446["Generation 136<br/><small>Release</small>"]:::neutral
    n447["Generation 137<br/><small>Release</small>"]:::neutral
    n448["Generation 138<br/><small>Release</small>"]:::neutral
    n449["Generation 139<br/><small>Release</small>"]:::neutral
    n450["Generation 14<br/><small>Release</small>"]:::neutral
    n451["Generation 140<br/><small>Release</small>"]:::neutral
    n452["Generation 141<br/><small>Release</small>"]:::neutral
    n453["Generation 142<br/><small>Release</small>"]:::neutral
    n454["Generation 143<br/><small>Release</small>"]:::neutral
    n455["Generation 144<br/><small>Release</small>"]:::neutral
    n456["Generation 145<br/><small>Release</small>"]:::neutral
    n457["Generation 146<br/><small>Release</small>"]:::neutral
    n458["Generation 147<br/><small>Release</small>"]:::neutral
    n459["Generation 148<br/><small>Release</small>"]:::neutral
    n460["Generation 149<br/><small>Release</small>"]:::neutral
    n461["Generation 15<br/><small>Release</small>"]:::neutral
    n462["Generation 150<br/><small>Release</small>"]:::neutral
    n463["Generation 151<br/><small>Release</small>"]:::neutral
    n464["Generation 152<br/><small>Release</small>"]:::neutral
    n465["Generation 153<br/><small>Release</small>"]:::neutral
    n466["Generation 154<br/><small>Release</small>"]:::neutral
    n467["Generation 155<br/><small>Release</small>"]:::neutral
    n468["Generation 156<br/><small>Release</small>"]:::neutral
    n469["Generation 157<br/><small>Release</small>"]:::neutral
    n470["Generation 158<br/><small>Release</small>"]:::neutral
    n471["Generation 159<br/><small>Release</small>"]:::neutral
    n472["Generation 16<br/><small>Release</small>"]:::neutral
    n473["Generation 160<br/><small>Release</small>"]:::neutral
    n474["Generation 161<br/><small>Release</small>"]:::neutral
    n475["Generation 162<br/><small>Release</small>"]:::neutral
    n476["Generation 163<br/><small>Release</small>"]:::neutral
    n477["Generation 164<br/><small>Release</small>"]:::neutral
    n478["Generation 165<br/><small>Release</small>"]:::neutral
    n479["Generation 166<br/><small>Release</small>"]:::neutral
    n480["Generation 167<br/><small>Release</small>"]:::neutral
    n481["Generation 168<br/><small>Release</small>"]:::neutral
    n482["Generation 169<br/><small>Release</small>"]:::neutral
    n483["Generation 17<br/><small>Release</small>"]:::neutral
    n484["Generation 170<br/><small>Release</small>"]:::neutral
    n485["Generation 171<br/><small>Release</small>"]:::neutral
    n486["Generation 172<br/><small>Release</small>"]:::neutral
    n487["Generation 173<br/><small>Release</small>"]:::neutral
    n488["Generation 174<br/><small>Release</small>"]:::neutral
    n489["Generation 175<br/><small>Release</small>"]:::neutral
    n490["Generation 18<br/><small>Release</small>"]:::neutral
    n491["Generation 19<br/><small>Release</small>"]:::neutral
    n492["Generation 2<br/><small>Release</small>"]:::neutral
    n493["Generation 20<br/><small>Release</small>"]:::neutral
    n494["Generation 21<br/><small>Release</small>"]:::neutral
    n495["Generation 22<br/><small>Release</small>"]:::neutral
    n496["Generation 23<br/><small>Release</small>"]:::neutral
    n497["Generation 24<br/><small>Release</small>"]:::neutral
    n498["Generation 25<br/><small>Release</small>"]:::neutral
    n499["Generation 26<br/><small>Release</small>"]:::neutral
    n500["Generation 27<br/><small>Release</small>"]:::neutral
    n501["Generation 28<br/><small>Release</small>"]:::neutral
    n502["Generation 29<br/><small>Release</small>"]:::neutral
    n503["Generation 3<br/><small>Release</small>"]:::neutral
    n504["Generation 30<br/><small>Release</small>"]:::neutral
    n505["Generation 31<br/><small>Release</small>"]:::neutral
    n506["Generation 32<br/><small>Release</small>"]:::neutral
    n507["Generation 33<br/><small>Release</small>"]:::neutral
    n508["Generation 34<br/><small>Release</small>"]:::neutral
    n509["Generation 35<br/><small>Release</small>"]:::neutral
    n510["Generation 36<br/><small>Release</small>"]:::neutral
    n511["Generation 37<br/><small>Release</small>"]:::neutral
    n512["Generation 38<br/><small>Release</small>"]:::neutral
    n513["Generation 39<br/><small>Release</small>"]:::neutral
    n514["Generation 4<br/><small>Release</small>"]:::neutral
    n515["Generation 40<br/><small>Release</small>"]:::neutral
    n516["Generation 41<br/><small>Release</small>"]:::neutral
    n517["Generation 42<br/><small>Release</small>"]:::neutral
    n518["Generation 43<br/><small>Release</small>"]:::neutral
    n519["Generation 44<br/><small>Release</small>"]:::neutral
    n520["Generation 45<br/><small>Release</small>"]:::neutral
    n521["Generation 46<br/><small>Release</small>"]:::neutral
    n522["Generation 47<br/><small>Release</small>"]:::neutral
    n523["Generation 48<br/><small>Release</small>"]:::neutral
    n524["Generation 49<br/><small>Release</small>"]:::neutral
    n525["Generation 5<br/><small>Release</small>"]:::neutral
    n526["Generation 50<br/><small>Release</small>"]:::neutral
    n527["Generation 51<br/><small>Release</small>"]:::neutral
    n528["Generation 52<br/><small>Release</small>"]:::neutral
    n529["Generation 53<br/><small>Release</small>"]:::neutral
    n530["Generation 54<br/><small>Release</small>"]:::neutral
    n531["Generation 55<br/><small>Release</small>"]:::neutral
    n532["Generation 56<br/><small>Release</small>"]:::neutral
    n533["Generation 57<br/><small>Release</small>"]:::neutral
    n534["Generation 58<br/><small>Release</small>"]:::neutral
    n535["Generation 59<br/><small>Release</small>"]:::neutral
    n536["Generation 6<br/><small>Release</small>"]:::neutral
    n537["Generation 60<br/><small>Release</small>"]:::neutral
    n538["Generation 61<br/><small>Release</small>"]:::neutral
    n539["Generation 62<br/><small>Release</small>"]:::neutral
    n540["Generation 63<br/><small>Release</small>"]:::neutral
    n541["Generation 64<br/><small>Release</small>"]:::neutral
    n542["Generation 65<br/><small>Release</small>"]:::neutral
    n543["Generation 66<br/><small>Release</small>"]:::neutral
    n544["Generation 67<br/><small>Release</small>"]:::neutral
    n545["Generation 68<br/><small>Release</small>"]:::neutral
    n546["Generation 69<br/><small>Release</small>"]:::neutral
    n547["Generation 7<br/><small>Release</small>"]:::neutral
    n548["Generation 70<br/><small>Release</small>"]:::neutral
    n549["Generation 71<br/><small>Release</small>"]:::neutral
    n550["Generation 72<br/><small>Release</small>"]:::neutral
    n551["Generation 73<br/><small>Release</small>"]:::neutral
    n552["Generation 74<br/><small>Release</small>"]:::neutral
    n553["Generation 75<br/><small>Release</small>"]:::neutral
    n554["Generation 76<br/><small>Release</small>"]:::neutral
    n555["Generation 77<br/><small>Release</small>"]:::neutral
    n556["Generation 78<br/><small>Release</small>"]:::neutral
    n557["Generation 79<br/><small>Release</small>"]:::neutral
    n558["Generation 8<br/><small>Release</small>"]:::neutral
    n559["Generation 80<br/><small>Release</small>"]:::neutral
    n560["Generation 81<br/><small>Release</small>"]:::neutral
    n561["Generation 82<br/><small>Release</small>"]:::neutral
    n562["Generation 83<br/><small>Release</small>"]:::neutral
    n563["Generation 84<br/><small>Release</small>"]:::neutral
    n564["Generation 85<br/><small>Release</small>"]:::neutral
    n565["Generation 86<br/><small>Release</small>"]:::neutral
    n566["Generation 87<br/><small>Release</small>"]:::neutral
    n567["Generation 88<br/><small>Release</small>"]:::neutral
    n568["Generation 89<br/><small>Release</small>"]:::neutral
    n569["Generation 9<br/><small>Release</small>"]:::neutral
    n570["Generation 90<br/><small>Release</small>"]:::neutral
    n571["Generation 91<br/><small>Release</small>"]:::neutral
    n572["Generation 92<br/><small>Release</small>"]:::neutral
    n573["Generation 93<br/><small>Release</small>"]:::neutral
    n574["Generation 94<br/><small>Release</small>"]:::neutral
    n575["Generation 95<br/><small>Release</small>"]:::neutral
    n576["Generation 96<br/><small>Release</small>"]:::neutral
    n577["Generation 97<br/><small>Release</small>"]:::neutral
    n578["Generation 98<br/><small>Release</small>"]:::neutral
    n579["Generation 99<br/><small>Release</small>"]:::neutral
  end
  subgraph rendering["Trame · Rendering"]
    n580["The formats of a command's documents<br/><small>Technical choice</small>"]:::held
    n581["Documents in Markdown<br/><small>Technical choice</small>"]:::held
    n582["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n583["Kinds and views say what; renderers say how<br/><small>Architecture decision</small>"]:::held
    n584["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n585["The page in HTML<br/><small>Technical choice</small>"]:::held
    n586["Trame's documents, rendered by the library of documents<br/><small>Architecture decision</small>"]:::held
    n587["Figures in the terminal, as text<br/><small>Technical choice</small>"]:::held
    n588["The terminal in plain text<br/><small>Technical choice</small>"]:::held
  end
  subgraph scenarios["Trame · Scenarios"]
    n589["Add-ons, in the order chosen<br/><small>Scenario</small>"]:::held
    n590["What an audience asks is written before the body<br/><small>Scenario</small>"]:::held
    n591["An entry point for callers to identify, in the example<br/><small>Decision</small>"]:::neutral
    n592["A body amended runs amended<br/><small>Scenario</small>"]:::held
    n593["A day an amendment of a body is in force<br/><small>Decision</small>"]:::neutral
    n594["Each branch classed by what decides it<br/><small>Scenario</small>"]:::held
    n595["Branches to class<br/><small>Decision</small>"]:::neutral
    n596["The described engine compiles the example<br/><small>Scenario</small>"]:::held
    n597["V8 counts each way<br/><small>Scenario</small>"]:::held
    n598["The documents write in the decided language<br/><small>Scenario</small>"]:::held
    n599["How the documents write what they show, checked<br/><small>Decision</small>"]:::neutral
    n600["EngineReckons<br/><small>Scenario</small>"]:::held
    n601["Shape of the example<br/><small>Decision</small>"]:::neutral
    n602["C7: the example plays signing in and being admitted (SignedInDrivers), the rules that guard a reservation<br/><small>Amendment</small>"]:::neutral
    n603["Expected differences on the example<br/><small>Decision</small>"]:::neutral
    n604["The names the sample add-ons give, and the order a choice gives them in: the second first.<br/><small>Decision</small>"]:::neutral
    n605["The first sample add-on<br/><small>Function</small>"]:::held
    n606["The graph as before<br/><small>Scenario</small>"]:::held
    n607["An entry point guarded by rules, in the example<br/><small>Decision</small>"]:::neutral
    n608["C7, the end: the example's support cancels only up to the agent's limit, a third rule that guards (AboveTheirLimit)<br/><small>Amendment</small>"]:::neutral
    n609["The rules that guard an entry point are built with it<br/><small>Scenario</small>"]:::held
    n610["What the scenario of the judgment answers<br/><small>Decision</small>"]:::neutral
    n611["A project judges harder, never softer<br/><small>Scenario</small>"]:::held
    n612["The laws of the kinds hold<br/><small>Scenario</small>"]:::held
    n613["What the engine's reckoning is checked with<br/><small>Decision</small>"]:::neutral
    n614["A sample extension point<br/><small>Port</small>"]:::neutral
    n615["The sample add-ons, second first<br/><small>Technical choice</small>"]:::held
    n616["The second sample add-on<br/><small>Function</small>"]:::held
    n617["A file with a type error<br/><small>Decision</small>"]:::neutral
    n618["TypeScript 7 checks as TypeScript 6 does<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["Trame · SDLC"]
    n619["Advance<br/><small>Entry point</small>"]:::held
    n620["A generation advanced in one command<br/><small>Scenario</small>"]:::held
    n621["Who advances, and what changes<br/><small>Decision</small>"]:::neutral
    n622["Set the repository's settings<br/><small>Entry point</small>"]:::held
    n623["The decisions of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n624["The rules of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n625["GitHub merges once it holds, asked in a session<br/><small>Technical choice</small>"]:::unknown
    n626["GitHub merges once it holds, asked by its command line<br/><small>Technical choice</small>"]:::unknown
    n627["The candidate is checked by programs<br/><small>Obligation</small>"]:::neutral
    n628["The candidate plays the laws<br/><small>Check</small>"]:::held
    n629["The candidate runs on the machine<br/><small>Check</small>"]:::held
    n630["The commands Trame takes from std<br/><small>Technical choice</small>"]:::held
    n631["The commands Trame takes from libs/commands<br/><small>Technical choice</small>"]:::unknown
    n632["What the scenarios run is measured<br/><small>Check</small>"]:::held
    n633["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n634["The candidate engine<br/><small>Artefact</small>"]:::held
    n635["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n636["The engine is verified<br/><small>Obligation</small>"]:::neutral
    n637["How a generation is made<br/><small>Policy</small>"]:::neutral
    n638["The language's generations, on npm<br/><small>Implementation</small>"]:::unknown
    n639["Trame's generations published from a machine<br/><small>Technical choice</small>"]:::unknown
    n640["The graph page<br/><small>Artefact</small>"]:::held
    n641["How the graph page is opened<br/><small>Decision</small>"]:::neutral
    n642["The graph page opens<br/><small>Check</small>"]:::held
    n643["What the scenario of the graph page shows<br/><small>Decision</small>"]:::neutral
    n644["What the graph page is asked<br/><small>Function</small>"]:::held
    n645["How a generation advances<br/><small>Decision</small>"]:::neutral
    n646["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n647["The keys our people declare are those GitHub publishes<br/><small>Check</small>"]:::unknown
    n648["The language serves what it says<br/><small>Obligation</small>"]:::neutral
    n649["The machine has what Trame needs<br/><small>Check</small>"]:::unknown
    n650["How the repository merges into main<br/><small>Decision</small>"]:::neutral
    n651["D2, decided on 4 and 5 December: the repository's site is published on GitHub Pages by its workflow (SiteWorkflow)<br/><small>Amendment</small>"]:::neutral
    n652["C7: libs/access is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n653["C4: libs/signatures is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n654["Trame's maintainers<br/><small>Role</small>"]:::neutral
    n655["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n656["How a change merges<br/><small>Policy</small>"]:::neutral
    n657["The next generation<br/><small>Shipment</small>"]:::held
    n658["How a generation is published on npm<br/><small>Decision</small>"]:::neutral
    n659["The npm workflow<br/><small>Artefact</small>"]:::unknown
    n660["One site, made from the graphs<br/><small>Architecture decision</small>"]:::unknown
    n661["On npm<br/><small>Shipment</small>"]:::unknown
    n662["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
    n663["Open the graph page<br/><small>Entry point</small>"]:::held
    n664["Trame's settings, as std's commands read them<br/><small>Scenario</small>"]:::held
    n665["Trame's history is read on GitHub<br/><small>Scenario</small>"]:::held
    n666["Trame's history, on GitHub<br/><small>Technical choice</small>"]:::held
    n667["The machines Trame runs on<br/><small>Decision</small>"]:::neutral
    n668["What the machine runs, for Trame<br/><small>Function</small>"]:::unknown
    n669["Trame's page carries its day, and links to its history<br/><small>Architecture decision</small>"]:::held
    n670["Where Trame is, on the machine<br/><small>Technical choice</small>"]:::held
    n671["Where Trame is on GitHub<br/><small>Function</small>"]:::held
    n672["How a version is carried across Trame's repository<br/><small>Function</small>"]:::held
    n673["How Trame's pull requests are opened<br/><small>Function</small>"]:::held
    n674["Trame's settings in the scenarios<br/><small>Technical choice</small>"]:::held
    n675["How Trame's site is made<br/><small>Function</small>"]:::held
    n676["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n677["trame plan runs in the engine<br/><small>Check</small>"]:::unknown
    n678["The workflow that publishes on npm installs nothing besides<br/><small>Removal</small>"]:::neutral
    n679["The pull requests' workflow installs nothing besides<br/><small>Removal</small>"]:::neutral
    n680["The repository brought onto npm by one command<br/><small>Architecture decision</small>"]:::unknown
    n681["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n682["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n683["What a project of Trame's repository reads<br/><small>Function</small>"]:::held
    n684["What a project reads, as the repository says<br/><small>Technical choice</small>"]:::held
    n685["What a project reads is said once<br/><small>Architecture decision</small>"]:::held
    n686["Read the repository's settings<br/><small>Entry point</small>"]:::held
    n687["The repository's projects<br/><small>Decision</small>"]:::neutral
    n688["C7: libs/access is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n689["C4: libs/signatures is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n690["Trame in public: libs/npm is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n691["Trame reads Poselia: its scenarios compile it<br/><small>Amendment</small>"]:::neutral
    n692["The repository is read from GitHub<br/><small>Check</small>"]:::unknown
    n693["The repository left by hand, in the scenario<br/><small>Decision</small>"]:::neutral
    n694["The repository as decided<br/><small>Shipment</small>"]:::unknown
    n695["The repository's work on a machine<br/><small>Technical choice</small>"]:::unknown
    n696["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n697["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n698["The SDLC on the machine<br/><small>Technical choice</small>"]:::unknown
    n699["What the programs of Trame's SDLC say<br/><small>Message catalog</small>"]:::neutral
    n700["How the repository is set<br/><small>Policy</small>"]:::neutral
    n701["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
    n702["The repository's site<br/><small>Artefact</small>"]:::unknown
    n703["The way of the site<br/><small>Policy</small>"]:::neutral
    n704["The site Trame takes from std<br/><small>Technical choice</small>"]:::held
    n705["When the site is made on GitHub<br/><small>Decision</small>"]:::neutral
    n706["C7: libs/access is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n707["C4: libs/signatures is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n708["The site on GitHub Pages<br/><small>Shipment</small>"]:::unknown
    n709["What the repository's site holds<br/><small>Decision</small>"]:::neutral
    n710["The site's workflow<br/><small>Artefact</small>"]:::unknown
    n711["What it states, published<br/><small>Obligation</small>"]:::neutral
    n712["The engine<br/><small>Artefact</small>"]:::unknown
    n713["The engine on npm<br/><small>Architecture decision</small>"]:::unknown
    n714["Trame's repository<br/><small>Decision</small>"]:::neutral
    n715["Trame's SDLC<br/><small>Component</small>"]:::neutral
    n716["What the machine must also have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph shipping["Trame · Shipping"]
    n717["Every way, checked<br/><small>Technical choice</small>"]:::held
    n718["The key git signs with<br/><small>Technical choice</small>"]:::held
    n719["A measure recorded<br/><small>Function</small>"]:::held
    n720["Where measures are kept<br/><small>Decision</small>"]:::neutral
    n721["No key, in the scenarios<br/><small>Technical choice</small>"]:::held
    n722["Our keys, read on GitHub<br/><small>Technical choice</small>"]:::unknown
    n723["Trame's ways of sealing<br/><small>Technical choice</small>"]:::held
    n724["The fingerprint of a program<br/><small>Decision</small>"]:::neutral
    n725["Who a program is given<br/><small>Function</small>"]:::held
    n726["Evidence of the SDLC<br/><small>Function</small>"]:::held
    n727["The ways of sealing, in the scenarios<br/><small>Technical choice</small>"]:::held
    n728["The plan of a run elsewhere<br/><small>Function</small>"]:::held
    n729["Ship only what holds<br/><small>Requirement</small>"]:::held
    n730["Criteria of shipping only what holds<br/><small>Acceptance criteria</small>"]:::held
    n731["Where the SDLC's evidence is kept<br/><small>Decision</small>"]:::neutral
  end
  subgraph standards["Trame · Standards"]
    n732["The inspector protocol<br/><small>Standard</small>"]:::neutral
    n733["Source maps<br/><small>Standard</small>"]:::neutral
    n734["tree-sitter API<br/><small>Standard</small>"]:::neutral
    n735["TypeScript compiler API<br/><small>Standard</small>"]:::neutral
  end
  subgraph syntax["Trame · Syntax"]
    n736["What the engine's analyses answer<br/><small>Decision</small>"]:::neutral
    n737["What a check answered by a query reads<br/><small>Decision</small>"]:::neutral
    n738["Checks of a body<br/><small>Function</small>"]:::held
    n739["Captures<br/><small>Standard</small>"]:::neutral
    n740["Categories of literals<br/><small>Decision</small>"]:::neutral
    n741["How a literal is shown<br/><small>Decision</small>"]:::neutral
    n742["Roles of a literal<br/><small>Message catalog</small>"]:::neutral
    n743["tree-sitter says what it keeps aside<br/><small>Architecture decision</small>"]:::held
    n744["Every language is read alike, with tree-sitter<br/><small>Architecture decision</small>"]:::held
    n745["std's languages, read by the engine<br/><small>Technical choice</small>"]:::held
    n746["Syntax reader<br/><small>Function</small>"]:::held
  end
  subgraph terraform["Trame · Terraform"]
    n747["Attribute<br/><small>Syntax element</small>"]:::held
    n748["Comment<br/><small>Syntax element</small>"]:::held
    n749["Text<br/><small>Syntax element</small>"]:::held
    n750["HCL<br/><small>Standard</small>"]:::neutral
    n751["Value<br/><small>Syntax element</small>"]:::held
    n752["Module call<br/><small>Syntax element</small>"]:::held
    n753["Terraform<br/><small>Language</small>"]:::held
    n754["Checks of a Terraform module<br/><small>Function</small>"]:::held
    n755["What Terraform's resources may do<br/><small>Decision</small>"]:::neutral
    n756["Terraform modules<br/><small>Standard</small>"]:::neutral
    n757["Terraform's types<br/><small>Standard</small>"]:::neutral
    n758["Terraform writer<br/><small>Function</small>"]:::held
  end
  subgraph typescript["Trame · TypeScript"]
    n759["Names of a program<br/><small>Decision</small>"]:::neutral
    n760["TypeScript writer<br/><small>Function</small>"]:::held
  end
  n32 -->|Deployed in| n13
  n32 -->|Deployed in| n31
  n32 -->|Depends on| n5
  n36 -->|Serves| n402
  n36 -->|Depends on| n45
  n36 -->|Depends on| n38
  n36 -->|Depends on| n40
  n39 -->|Serves| n402
  n39 -->|Applied by| n40
  n39 -->|Applied by| n36
  n41 -->|Serves| n402
  n41 -->|Applied by| n37
  n41 -->|Applied by| n45
  n41 -->|Applied by| n38
  n41 -->|Applied by| n36
  n42 -->|Serves| n394
  n42 -->|Depends on| n43
  n46 -->|Serves| n394
  n46 -->|Applied by| n47
  n47 -->|In| n1
  n47 -->|Serves| n395
  n48 -->|Verifies| n125
  n48 -->|Verifies| n110
  n48 -->|In| n31
  n48 -->|Depends on| n125
  n48 -->|Depends on| n35
  n48 -->|Depends on| n20
  n48 -->|Depends on| n18
  n48 -->|Depends on| n144
  n48 -->|Depends on| n731
  n48 -->|Depends on| n49
  n48 -->|Depends on| n148
  n48 -->|Depends on| n251
  n50 -->|Verifies| n100
  n50 -->|Verifies| n178
  n50 -->|In| n31
  n50 -->|Depends on| n100
  n50 -->|Depends on| n21
  n50 -->|Depends on| n35
  n50 -->|Depends on| n30
  n50 -->|Depends on| n20
  n50 -->|Depends on| n18
  n50 -->|Depends on| n144
  n50 -->|Depends on| n6
  n50 -->|Depends on| n8
  n50 -->|Depends on| n148
  n50 -->|Depends on| n240
  n50 -->|Depends on| n51
  n50 -->|Depends on| n251
  n52 -->|Verifies| n100
  n52 -->|In| n31
  n52 -->|Depends on| n100
  n52 -->|Depends on| n21
  n52 -->|Depends on| n35
  n52 -->|Depends on| n30
  n52 -->|Depends on| n20
  n52 -->|Depends on| n18
  n52 -->|Depends on| n144
  n52 -->|Depends on| n6
  n52 -->|Depends on| n8
  n52 -->|Depends on| n148
  n52 -->|Depends on| n240
  n52 -->|Depends on| n51
  n52 -->|Depends on| n208
  n52 -->|Depends on| n241
  n52 -->|Depends on| n251
  n55 -->|Verifies| n746
  n55 -->|Verifies| n738
  n55 -->|Verifies| n349
  n55 -->|In| n31
  n55 -->|Depends on| n746
  n55 -->|Depends on| n738
  n55 -->|Depends on| n56
  n55 -->|Depends on| n244
  n55 -->|Depends on| n251
  n58 -->|Verifies| n310
  n58 -->|Verifies| n309
  n58 -->|In| n31
  n58 -->|Depends on| n5
  n58 -->|Depends on| n30
  n58 -->|Depends on| n148
  n58 -->|Depends on| n98
  n58 -->|Depends on| n250
  n58 -->|Depends on| n142
  n58 -->|Depends on| n251
  n59 -->|Verifies| n103
  n59 -->|Verifies| n104
  n59 -->|Verifies| n172
  n59 -->|Verifies| n760
  n59 -->|Verifies| n758
  n59 -->|Verifies| n212
  n59 -->|Verifies| n337
  n59 -->|In| n31
  n59 -->|Depends on| n103
  n59 -->|Depends on| n35
  n59 -->|Depends on| n30
  n59 -->|Depends on| n148
  n59 -->|Depends on| n144
  n59 -->|Depends on| n54
  n59 -->|Depends on| n139
  n59 -->|Depends on| n241
  n59 -->|Depends on| n251
  n60 -->|Verifies| n130
  n60 -->|In| n31
  n60 -->|Depends on| n130
  n60 -->|Depends on| n21
  n60 -->|Depends on| n35
  n60 -->|Depends on| n148
  n60 -->|Depends on| n54
  n60 -->|Depends on| n91
  n60 -->|Depends on| n251
  n61 -->|Verifies| n124
  n61 -->|In| n31
  n61 -->|Depends on| n124
  n61 -->|Depends on| n35
  n61 -->|Depends on| n30
  n61 -->|Depends on| n20
  n61 -->|Depends on| n18
  n61 -->|Depends on| n144
  n61 -->|Depends on| n148
  n61 -->|Depends on| n241
  n61 -->|Depends on| n251
  n62 -->|Verifies| n108
  n62 -->|Verifies| n195
  n62 -->|Verifies| n333
  n62 -->|Verifies| n155
  n62 -->|Verifies| n156
  n62 -->|Verifies| n160
  n62 -->|Verifies| n167
  n62 -->|Verifies| n162
  n62 -->|Verifies| n164
  n62 -->|Verifies| n165
  n62 -->|Verifies| n166
  n62 -->|Verifies| n163
  n62 -->|Verifies| n161
  n62 -->|In| n31
  n62 -->|Depends on| n108
  n62 -->|Depends on| n21
  n62 -->|Depends on| n30
  n62 -->|Depends on| n157
  n62 -->|Depends on| n148
  n62 -->|Depends on| n241
  n62 -->|Depends on| n251
  n63 -->|Verifies| n120
  n63 -->|Verifies| n192
  n63 -->|Verifies| n176
  n63 -->|Verifies| n203
  n63 -->|In| n31
  n63 -->|Depends on| n120
  n63 -->|Depends on| n148
  n63 -->|Depends on| n144
  n63 -->|Depends on| n251
  n64 -->|Verifies| n109
  n64 -->|Verifies| n726
  n64 -->|In| n31
  n64 -->|Depends on| n109
  n64 -->|Depends on| n726
  n64 -->|Depends on| n8
  n64 -->|Depends on| n20
  n64 -->|Depends on| n18
  n64 -->|Depends on| n144
  n64 -->|Depends on| n3
  n64 -->|Depends on| n49
  n64 -->|Depends on| n86
  n64 -->|Depends on| n251
  n65 -->|Verifies| n125
  n65 -->|Verifies| n110
  n65 -->|In| n31
  n65 -->|Depends on| n125
  n65 -->|Depends on| n35
  n65 -->|Depends on| n20
  n65 -->|Depends on| n18
  n65 -->|Depends on| n144
  n65 -->|Depends on| n731
  n65 -->|Depends on| n86
  n65 -->|Depends on| n148
  n65 -->|Depends on| n251
  n66 -->|Verifies| n112
  n66 -->|In| n31
  n66 -->|Depends on| n112
  n66 -->|Depends on| n90
  n66 -->|Depends on| n251
  n67 -->|Verifies| n113
  n67 -->|In| n31
  n67 -->|Depends on| n113
  n67 -->|Depends on| n35
  n67 -->|Depends on| n148
  n67 -->|Depends on| n251
  n68 -->|Verifies| n174
  n68 -->|Verifies| n194
  n68 -->|In| n31
  n68 -->|Depends on| n174
  n68 -->|Depends on| n21
  n68 -->|Depends on| n20
  n68 -->|Depends on| n3
  n68 -->|Depends on| n92
  n68 -->|Depends on| n86
  n68 -->|Depends on| n726
  n68 -->|Depends on| n8
  n68 -->|Depends on| n251
  n69 -->|Verifies| n133
  n69 -->|In| n31
  n69 -->|Depends on| n133
  n69 -->|Depends on| n174
  n69 -->|Depends on| n202
  n69 -->|Depends on| n20
  n69 -->|Depends on| n30
  n69 -->|Depends on| n148
  n69 -->|Depends on| n241
  n69 -->|Depends on| n251
  n70 -->|Verifies| n106
  n70 -->|Verifies| n122
  n70 -->|Verifies| n114
  n70 -->|In| n31
  n70 -->|Depends on| n106
  n70 -->|Depends on| n114
  n70 -->|Depends on| n21
  n70 -->|Depends on| n30
  n70 -->|Depends on| n148
  n70 -->|Depends on| n86
  n70 -->|Depends on| n251
  n71 -->|Verifies| n128
  n71 -->|Verifies| n210
  n71 -->|Verifies| n303
  n71 -->|In| n31
  n71 -->|Depends on| n128
  n71 -->|Depends on| n21
  n71 -->|Depends on| n35
  n71 -->|Depends on| n30
  n71 -->|Depends on| n20
  n71 -->|Depends on| n18
  n71 -->|Depends on| n144
  n71 -->|Depends on| n92
  n71 -->|Depends on| n86
  n71 -->|Depends on| n148
  n71 -->|Depends on| n251
  n71 -->|Depends on| n731
  n72 -->|Verifies| n135
  n72 -->|Verifies| n325
  n72 -->|Verifies| n302
  n72 -->|Verifies| n318
  n72 -->|In| n31
  n72 -->|Depends on| n135
  n72 -->|Depends on| n21
  n72 -->|Depends on| n35
  n72 -->|Depends on| n6
  n72 -->|Depends on| n20
  n72 -->|Depends on| n18
  n72 -->|Depends on| n144
  n72 -->|Depends on| n92
  n72 -->|Depends on| n86
  n72 -->|Depends on| n148
  n72 -->|Depends on| n251
  n72 -->|Depends on| n143
  n72 -->|Depends on| n8
  n73 -->|Verifies| n118
  n73 -->|Verifies| n120
  n73 -->|Verifies| n181
  n73 -->|Verifies| n197
  n73 -->|Verifies| n719
  n73 -->|Verifies| n121
  n73 -->|Verifies| n174
  n73 -->|In| n31
  n73 -->|Depends on| n118
  n73 -->|Depends on| n120
  n73 -->|Depends on| n121
  n73 -->|Depends on| n0
  n73 -->|Depends on| n30
  n73 -->|Depends on| n21
  n73 -->|Depends on| n8
  n73 -->|Depends on| n6
  n73 -->|Depends on| n18
  n73 -->|Depends on| n144
  n73 -->|Depends on| n720
  n73 -->|Depends on| n148
  n73 -->|Depends on| n74
  n73 -->|Depends on| n251
  n75 -->|Verifies| n105
  n75 -->|Verifies| n319
  n75 -->|In| n31
  n75 -->|Depends on| n105
  n75 -->|Depends on| n21
  n75 -->|Depends on| n35
  n75 -->|Depends on| n30
  n75 -->|Depends on| n92
  n75 -->|Depends on| n148
  n75 -->|Depends on| n251
  n75 -->|Depends on| n268
  n76 -->|Verifies| n116
  n76 -->|Verifies| n190
  n76 -->|Verifies| n318
  n76 -->|Verifies| n683
  n76 -->|In| n31
  n76 -->|Depends on| n116
  n76 -->|Depends on| n190
  n76 -->|Depends on| n7
  n76 -->|Depends on| n6
  n76 -->|Depends on| n18
  n76 -->|Depends on| n20
  n76 -->|Depends on| n30
  n76 -->|Depends on| n140
  n76 -->|Depends on| n241
  n76 -->|Depends on| n251
  n77 -->|Verifies| n134
  n77 -->|Verifies| n325
  n77 -->|Verifies| n302
  n77 -->|In| n31
  n77 -->|Depends on| n134
  n77 -->|Depends on| n21
  n77 -->|Depends on| n35
  n77 -->|Depends on| n20
  n77 -->|Depends on| n18
  n77 -->|Depends on| n144
  n77 -->|Depends on| n92
  n77 -->|Depends on| n148
  n77 -->|Depends on| n251
  n78 -->|Verifies| n123
  n78 -->|In| n31
  n78 -->|Depends on| n123
  n78 -->|Depends on| n120
  n78 -->|Depends on| n148
  n78 -->|Depends on| n251
  n79 -->|Verifies| n107
  n79 -->|Verifies| n154
  n79 -->|In| n31
  n79 -->|Depends on| n107
  n79 -->|Depends on| n21
  n79 -->|Depends on| n35
  n79 -->|Depends on| n92
  n79 -->|Depends on| n86
  n79 -->|Depends on| n148
  n79 -->|Depends on| n251
  n80 -->|Verifies| n174
  n80 -->|In| n31
  n80 -->|Depends on| n174
  n80 -->|Depends on| n21
  n80 -->|Depends on| n20
  n80 -->|Depends on| n3
  n80 -->|Depends on| n92
  n80 -->|Depends on| n57
  n80 -->|Depends on| n251
  n81 -->|Verifies| n124
  n81 -->|Verifies| n188
  n81 -->|Verifies| n174
  n81 -->|In| n31
  n81 -->|Depends on| n124
  n81 -->|Depends on| n21
  n81 -->|Depends on| n35
  n81 -->|Depends on| n20
  n81 -->|Depends on| n18
  n81 -->|Depends on| n144
  n81 -->|Depends on| n148
  n81 -->|Depends on| n92
  n81 -->|Depends on| n57
  n81 -->|Depends on| n251
  n83 -->|Verifies| n725
  n83 -->|In| n31
  n83 -->|Depends on| n725
  n83 -->|Depends on| n82
  n83 -->|Depends on| n148
  n83 -->|Depends on| n251
  n84 -->|Verifies| n106
  n84 -->|Verifies| n122
  n84 -->|Verifies| n114
  n84 -->|Verifies| n129
  n84 -->|In| n31
  n84 -->|Depends on| n106
  n84 -->|Depends on| n114
  n84 -->|Depends on| n122
  n84 -->|Depends on| n120
  n84 -->|Depends on| n21
  n84 -->|Depends on| n30
  n84 -->|Depends on| n148
  n84 -->|Depends on| n86
  n84 -->|Depends on| n241
  n84 -->|Depends on| n251
  n85 -->|Verifies| n115
  n85 -->|Verifies| n99
  n85 -->|Verifies| n132
  n85 -->|In| n31
  n85 -->|Depends on| n115
  n85 -->|Depends on| n21
  n85 -->|Depends on| n35
  n85 -->|Depends on| n20
  n85 -->|Depends on| n18
  n85 -->|Depends on| n146
  n85 -->|Depends on| n86
  n85 -->|Depends on| n148
  n85 -->|Depends on| n251
  n85 -->|Depends on| n151
  n85 -->|Depends on| n144
  n87 -->|Verifies| n115
  n87 -->|Verifies| n126
  n87 -->|Verifies| n132
  n87 -->|In| n31
  n87 -->|Depends on| n115
  n87 -->|Depends on| n21
  n87 -->|Depends on| n35
  n87 -->|Depends on| n20
  n87 -->|Depends on| n18
  n87 -->|Depends on| n144
  n87 -->|Depends on| n92
  n87 -->|Depends on| n86
  n87 -->|Depends on| n146
  n87 -->|Depends on| n208
  n87 -->|Depends on| n148
  n87 -->|Depends on| n251
  n87 -->|Depends on| n143
  n87 -->|Depends on| n151
  n88 -->|Verifies| n124
  n88 -->|Verifies| n188
  n88 -->|In| n31
  n88 -->|Depends on| n124
  n88 -->|Depends on| n8
  n88 -->|Depends on| n6
  n88 -->|Depends on| n30
  n88 -->|Depends on| n20
  n88 -->|Depends on| n18
  n88 -->|Depends on| n144
  n88 -->|Depends on| n148
  n88 -->|Depends on| n196
  n88 -->|Depends on| n53
  n88 -->|Depends on| n249
  n88 -->|Depends on| n251
  n89 -->|Verifies| n127
  n89 -->|Verifies| n303
  n89 -->|In| n31
  n89 -->|Depends on| n127
  n89 -->|Depends on| n21
  n89 -->|Depends on| n35
  n89 -->|Depends on| n148
  n89 -->|Depends on| n251
  n89 -->|Depends on| n143
  n89 -->|Depends on| n86
  n93 -->|Verifies| n131
  n93 -->|Verifies| n125
  n93 -->|Verifies| n110
  n93 -->|Verifies| n726
  n93 -->|Verifies| n111
  n93 -->|Verifies| n198
  n93 -->|Verifies| n728
  n93 -->|Verifies| n311
  n93 -->|Verifies| n178
  n93 -->|In| n31
  n93 -->|Depends on| n131
  n93 -->|Depends on| n125
  n93 -->|Depends on| n21
  n93 -->|Depends on| n35
  n93 -->|Depends on| n30
  n93 -->|Depends on| n20
  n93 -->|Depends on| n18
  n93 -->|Depends on| n7
  n93 -->|Depends on| n8
  n93 -->|Depends on| n174
  n93 -->|Depends on| n3
  n93 -->|Depends on| n242
  n93 -->|Depends on| n144
  n93 -->|Depends on| n731
  n93 -->|Depends on| n92
  n93 -->|Depends on| n86
  n93 -->|Depends on| n148
  n93 -->|Depends on| n251
  n94 -->|Verifies| n131
  n94 -->|Verifies| n198
  n94 -->|In| n31
  n94 -->|Depends on| n131
  n94 -->|Depends on| n21
  n94 -->|Depends on| n30
  n94 -->|Depends on| n20
  n94 -->|Depends on| n18
  n94 -->|Depends on| n7
  n94 -->|Depends on| n8
  n94 -->|Depends on| n174
  n94 -->|Depends on| n3
  n94 -->|Depends on| n198
  n94 -->|Depends on| n241
  n94 -->|Depends on| n144
  n94 -->|Depends on| n731
  n94 -->|Depends on| n92
  n94 -->|Depends on| n86
  n94 -->|Depends on| n148
  n94 -->|Depends on| n251
  n95 -->|Verifies| n754
  n95 -->|In| n31
  n95 -->|Depends on| n746
  n95 -->|Depends on| n753
  n95 -->|Depends on| n754
  n95 -->|Depends on| n96
  n95 -->|Depends on| n251
  n97 -->|Verifies| n101
  n97 -->|Verifies| n102
  n97 -->|Verifies| n300
  n97 -->|In| n31
  n97 -->|Depends on| n101
  n97 -->|Depends on| n35
  n97 -->|Depends on| n20
  n97 -->|Depends on| n18
  n97 -->|Depends on| n148
  n97 -->|Depends on| n53
  n97 -->|Depends on| n251
  n99 -->|Serves| n394
  n99 -->|Depends on| n204
  n99 -->|Depends on| n241
  n100 -->|Serves| n394
  n100 -->|Part of| n32
  n100 -->|Depends on| n120
  n100 -->|Depends on| n178
  n100 -->|Depends on| n148
  n100 -->|Depends on| n144
  n100 -->|Depends on| n207
  n100 -->|Depends on| n205
  n100 -->|Depends on| n297
  n100 -->|Depends on| n339
  n100 -->|Depends on| n149
  n100 -->|Depends on| n22
  n100 -->|Depends on| n7
  n100 -->|Depends on| n6
  n100 -->|Depends on| n8
  n100 -->|Depends on| n18
  n100 -->|Depends on| n9
  n100 -->|Depends on| n179
  n100 -->|Depends on| n29
  n100 -->|Depends on| n241
  n100 -->|Depends on| n240
  n100 -->|Depends on| n208
  n100 -->|Depends on| n209
  n100 -->|Depends on| n211
  n100 -->|Depends on| n210
  n100 -->|Depends on| n3
  n100 -->|Depends on| n194
  n100 -->|Depends on| n143
  n100 -->|Depends on| n212
  n100 -->|Depends on| n146
  n101 -->|Serves| n401
  n101 -->|Part of| n32
  n101 -->|Depends on| n120
  n101 -->|Depends on| n102
  n101 -->|Depends on| n0
  n101 -->|Depends on| n29
  n101 -->|Depends on| n241
  n102 -->|Serves| n401
  n102 -->|Depends on| n120
  n102 -->|Depends on| n189
  n102 -->|Depends on| n19
  n102 -->|Depends on| n196
  n102 -->|Depends on| n194
  n102 -->|Depends on| n144
  n102 -->|Depends on| n18
  n102 -->|Depends on| n241
  n102 -->|Depends on| n136
  n103 -->|Serves| n394
  n103 -->|Part of| n32
  n103 -->|Depends on| n120
  n103 -->|Depends on| n104
  n103 -->|Depends on| n8
  n103 -->|Depends on| n18
  n103 -->|Depends on| n29
  n103 -->|Depends on| n241
  n104 -->|Serves| n394
  n104 -->|Depends on| n120
  n104 -->|Depends on| n172
  n104 -->|Depends on| n241
  n105 -->|Serves| n401
  n105 -->|Part of| n32
  n105 -->|Depends on| n120
  n105 -->|Depends on| n17
  n105 -->|Depends on| n268
  n105 -->|Depends on| n144
  n105 -->|Depends on| n6
  n105 -->|Depends on| n8
  n105 -->|Depends on| n18
  n105 -->|Depends on| n276
  n105 -->|Depends on| n29
  n105 -->|Depends on| n241
  n106 -->|Serves| n394
  n106 -->|Part of| n32
  n106 -->|Depends on| n148
  n106 -->|Depends on| n120
  n106 -->|Depends on| n129
  n106 -->|Depends on| n174
  n106 -->|Depends on| n202
  n106 -->|Depends on| n104
  n106 -->|Depends on| n122
  n106 -->|Depends on| n8
  n106 -->|Depends on| n18
  n106 -->|Depends on| n20
  n106 -->|Depends on| n29
  n106 -->|Depends on| n241
  n106 -->|Depends on| n0
  n106 -->|Depends on| n123
  n106 -->|Depends on| n121
  n107 -->|Serves| n394
  n107 -->|Part of| n32
  n107 -->|Depends on| n120
  n107 -->|Depends on| n172
  n107 -->|Depends on| n104
  n107 -->|Depends on| n2
  n107 -->|Depends on| n154
  n107 -->|Depends on| n279
  n107 -->|Depends on| n153
  n107 -->|Depends on| n6
  n107 -->|Depends on| n8
  n107 -->|Depends on| n18
  n107 -->|Depends on| n29
  n107 -->|Depends on| n241
  n108 -->|Serves| n394
  n108 -->|Part of| n32
  n108 -->|Depends on| n120
  n108 -->|Depends on| n158
  n108 -->|Depends on| n29
  n108 -->|Depends on| n241
  n108 -->|Depends on| n99
  n109 -->|Serves| n729
  n109 -->|Depends on| n726
  n109 -->|Depends on| n6
  n109 -->|Depends on| n18
  n109 -->|Depends on| n241
  n110 -->|Serves| n729
  n110 -->|Depends on| n148
  n110 -->|Depends on| n726
  n110 -->|Depends on| n241
  n111 -->|Serves| n394
  n111 -->|Depends on| n99
  n111 -->|Depends on| n241
  n112 -->|Serves| n394
  n112 -->|Depends on| n34
  n113 -->|Serves| n394
  n113 -->|Part of| n32
  n113 -->|Depends on| n120
  n113 -->|Depends on| n112
  n113 -->|Depends on| n6
  n113 -->|Depends on| n8
  n113 -->|Depends on| n18
  n113 -->|Depends on| n29
  n113 -->|Depends on| n148
  n113 -->|Depends on| n241
  n114 -->|Serves| n394
  n114 -->|Part of| n32
  n114 -->|Depends on| n120
  n114 -->|Depends on| n122
  n114 -->|Depends on| n202
  n114 -->|Depends on| n29
  n114 -->|Depends on| n241
  n115 -->|Serves| n401
  n115 -->|Part of| n32
  n115 -->|Depends on| n120
  n115 -->|Depends on| n144
  n115 -->|Depends on| n194
  n115 -->|Depends on| n19
  n115 -->|Depends on| n146
  n115 -->|Depends on| n208
  n115 -->|Depends on| n6
  n115 -->|Depends on| n8
  n115 -->|Depends on| n18
  n115 -->|Depends on| n29
  n115 -->|Depends on| n241
  n115 -->|Depends on| n20
  n115 -->|Depends on| n148
  n115 -->|Depends on| n126
  n115 -->|Depends on| n143
  n115 -->|Depends on| n99
  n115 -->|Depends on| n122
  n115 -->|Depends on| n132
  n115 -->|Depends on| n178
  n116 -->|Serves| n401
  n116 -->|Part of| n32
  n116 -->|Depends on| n120
  n116 -->|Depends on| n190
  n116 -->|Depends on| n16
  n116 -->|Depends on| n6
  n116 -->|Depends on| n18
  n116 -->|Depends on| n29
  n116 -->|Depends on| n241
  n117 -->|Serves| n401
  n117 -->|Applied by| n190
  n117 -->|Applied by| n116
  n118 -->|Serves| n394
  n118 -->|Part of| n32
  n118 -->|Depends on| n120
  n118 -->|Depends on| n4
  n118 -->|Depends on| n29
  n119 -->|Serves| n402
  n119 -->|Applied by| n118
  n119 -->|Applied by| n181
  n119 -->|Applied by| n719
  n119 -->|Applied by| n720
  n120 -->|Serves| n394
  n120 -->|Depends on| n148
  n120 -->|Depends on| n174
  n120 -->|Depends on| n173
  n120 -->|Depends on| n186
  n120 -->|Depends on| n202
  n120 -->|Depends on| n188
  n120 -->|Depends on| n29
  n120 -->|Depends on| n20
  n120 -->|Depends on| n3
  n120 -->|Depends on| n399
  n120 -->|Depends on| n241
  n120 -->|Depends on| n144
  n120 -->|Depends on| n196
  n120 -->|Depends on| n122
  n120 -->|Depends on| n142
  n120 -->|Depends on| n189
  n120 -->|Depends on| n18
  n120 -->|Depends on| n6
  n120 -->|Depends on| n746
  n120 -->|Depends on| n192
  n120 -->|Depends on| n176
  n120 -->|Depends on| n181
  n120 -->|Depends on| n203
  n120 -->|Depends on| n194
  n121 -->|Serves| n394
  n121 -->|Depends on| n102
  n121 -->|Depends on| n110
  n121 -->|Depends on| n109
  n121 -->|Depends on| n726
  n121 -->|Depends on| n719
  n121 -->|Depends on| n111
  n121 -->|Depends on| n18
  n122 -->|Serves| n394
  n122 -->|Depends on| n204
  n122 -->|Depends on| n241
  n123 -->|Serves| n394
  n123 -->|Depends on| n281
  n123 -->|Depends on| n104
  n123 -->|Depends on| n172
  n123 -->|Depends on| n2
  n123 -->|Depends on| n154
  n123 -->|Depends on| n279
  n123 -->|Depends on| n18
  n123 -->|Depends on| n241
  n124 -->|Serves| n401
  n124 -->|Part of| n32
  n124 -->|Depends on| n120
  n124 -->|Depends on| n188
  n124 -->|Depends on| n8
  n124 -->|Depends on| n29
  n124 -->|Depends on| n241
  n125 -->|Serves| n729
  n125 -->|Part of| n32
  n125 -->|Depends on| n148
  n125 -->|Depends on| n120
  n125 -->|Depends on| n110
  n125 -->|Depends on| n726
  n125 -->|Depends on| n111
  n125 -->|Depends on| n8
  n125 -->|Depends on| n18
  n125 -->|Depends on| n29
  n125 -->|Depends on| n241
  n126 -->|Serves| n401
  n127 -->|Serves| n401
  n127 -->|Part of| n32
  n127 -->|Depends on| n120
  n127 -->|Depends on| n144
  n127 -->|Depends on| n194
  n127 -->|Depends on| n143
  n127 -->|Depends on| n6
  n127 -->|Depends on| n7
  n127 -->|Depends on| n18
  n127 -->|Depends on| n29
  n127 -->|Depends on| n241
  n128 -->|Serves| n401
  n128 -->|Part of| n32
  n128 -->|Depends on| n120
  n128 -->|Depends on| n144
  n128 -->|Depends on| n194
  n128 -->|Depends on| n189
  n128 -->|Depends on| n238
  n128 -->|Depends on| n237
  n128 -->|Depends on| n211
  n128 -->|Depends on| n210
  n128 -->|Depends on| n6
  n128 -->|Depends on| n8
  n128 -->|Depends on| n7
  n128 -->|Depends on| n18
  n128 -->|Depends on| n9
  n128 -->|Depends on| n179
  n128 -->|Depends on| n3
  n128 -->|Depends on| n29
  n128 -->|Depends on| n241
  n128 -->|Depends on| n240
  n128 -->|Depends on| n212
  n128 -->|Depends on| n131
  n128 -->|Depends on| n148
  n129 -->|Serves| n394
  n129 -->|Depends on| n120
  n129 -->|Depends on| n202
  n129 -->|Depends on| n29
  n130 -->|Serves| n394
  n130 -->|Part of| n32
  n130 -->|Depends on| n103
  n130 -->|Depends on| n20
  n131 -->|Serves| n729
  n131 -->|Part of| n32
  n131 -->|Depends on| n148
  n131 -->|Depends on| n120
  n131 -->|Depends on| n107
  n131 -->|Depends on| n172
  n131 -->|Depends on| n104
  n131 -->|Depends on| n726
  n131 -->|Depends on| n111
  n131 -->|Depends on| n728
  n131 -->|Depends on| n729
  n131 -->|Depends on| n2
  n131 -->|Depends on| n154
  n131 -->|Depends on| n724
  n131 -->|Depends on| n20
  n131 -->|Depends on| n122
  n131 -->|Depends on| n6
  n131 -->|Depends on| n8
  n131 -->|Depends on| n18
  n131 -->|Depends on| n29
  n131 -->|Depends on| n178
  n131 -->|Depends on| n241
  n131 -->|Depends on| n123
  n131 -->|Depends on| n746
  n131 -->|Depends on| n725
  n131 -->|Depends on| n121
  n131 -->|Depends on| n0
  n132 -->|Serves| n401
  n132 -->|Depends on| n151
  n132 -->|Depends on| n146
  n132 -->|Depends on| n144
  n132 -->|Depends on| n194
  n132 -->|Depends on| n126
  n132 -->|Depends on| n6
  n132 -->|Depends on| n18
  n132 -->|Depends on| n241
  n133 -->|Serves| n394
  n133 -->|Part of| n32
  n133 -->|Depends on| n120
  n133 -->|Depends on| n174
  n133 -->|Depends on| n202
  n133 -->|Depends on| n186
  n133 -->|Depends on| n29
  n133 -->|Depends on| n241
  n134 -->|Serves| n401
  n134 -->|Part of| n32
  n134 -->|Depends on| n120
  n134 -->|Depends on| n6
  n134 -->|Depends on| n8
  n134 -->|Depends on| n18
  n134 -->|Depends on| n276
  n134 -->|Depends on| n20
  n134 -->|Depends on| n148
  n134 -->|Depends on| n29
  n134 -->|Depends on| n241
  n135 -->|Serves| n401
  n135 -->|Part of| n32
  n135 -->|Depends on| n120
  n135 -->|Depends on| n144
  n135 -->|Depends on| n194
  n135 -->|Depends on| n6
  n135 -->|Depends on| n8
  n135 -->|Depends on| n143
  n135 -->|Depends on| n19
  n135 -->|Depends on| n208
  n135 -->|Depends on| n18
  n135 -->|Depends on| n16
  n135 -->|Depends on| n267
  n135 -->|Depends on| n29
  n135 -->|Depends on| n241
  n135 -->|Depends on| n20
  n135 -->|Depends on| n148
  n135 -->|Depends on| n201
  n141 -->|Amends| n142
  n154 -->|Serves| n394
  n154 -->|Depends on| n14
  n154 -->|Depends on| n152
  n155 -->|Serves| n394
  n155 -->|Depends on| n241
  n156 -->|Implements| n158
  n156 -->|Depends on| n3
  n156 -->|Depends on| n155
  n156 -->|Depends on| n241
  n159 -->|Chooses| n156
  n159 -->|Chooses| n160
  n159 -->|Chooses| n167
  n159 -->|Chooses| n162
  n159 -->|Chooses| n164
  n159 -->|Chooses| n165
  n159 -->|Chooses| n166
  n159 -->|Chooses| n163
  n159 -->|Chooses| n161
  n159 -->|In| n13
  n159 -->|In| n31
  n160 -->|Implements| n158
  n160 -->|Depends on| n7
  n160 -->|Depends on| n6
  n160 -->|Depends on| n8
  n160 -->|Depends on| n18
  n160 -->|Depends on| n157
  n160 -->|Depends on| n155
  n160 -->|Depends on| n241
  n161 -->|Implements| n158
  n161 -->|Depends on| n7
  n161 -->|Depends on| n6
  n161 -->|Depends on| n8
  n161 -->|Depends on| n16
  n161 -->|Depends on| n144
  n161 -->|Depends on| n18
  n161 -->|Depends on| n155
  n161 -->|Depends on| n241
  n162 -->|Implements| n158
  n162 -->|Depends on| n7
  n162 -->|Depends on| n8
  n162 -->|Depends on| n22
  n162 -->|Depends on| n18
  n162 -->|Depends on| n157
  n162 -->|Depends on| n155
  n162 -->|Depends on| n241
  n163 -->|Implements| n158
  n163 -->|Depends on| n17
  n163 -->|Depends on| n20
  n163 -->|Depends on| n155
  n163 -->|Depends on| n241
  n164 -->|Implements| n158
  n164 -->|Depends on| n7
  n164 -->|Depends on| n8
  n164 -->|Depends on| n11
  n164 -->|Depends on| n18
  n164 -->|Depends on| n157
  n164 -->|Depends on| n155
  n164 -->|Depends on| n241
  n165 -->|Implements| n158
  n165 -->|Depends on| n155
  n165 -->|Depends on| n241
  n166 -->|Implements| n158
  n166 -->|Depends on| n3
  n166 -->|Depends on| n157
  n166 -->|Depends on| n155
  n166 -->|Depends on| n241
  n167 -->|Implements| n158
  n167 -->|Depends on| n7
  n167 -->|Depends on| n8
  n167 -->|Depends on| n20
  n167 -->|Depends on| n18
  n167 -->|Depends on| n157
  n167 -->|Depends on| n155
  n167 -->|Depends on| n241
  n168 -->|In| n13
  n168 -->|In| n27
  n168 -->|In| n31
  n168 -->|In| n1
  n168 -->|Serves| n401
  n170 -->|Serves| n401
  n170 -->|Applied by| n168
  n170 -->|Applied by| n247
  n171 -->|Serves| n401
  n172 -->|Serves| n394
  n172 -->|Depends on| n148
  n172 -->|Depends on| n144
  n172 -->|Depends on| n18
  n172 -->|Depends on| n204
  n172 -->|Depends on| n19
  n172 -->|Depends on| n212
  n172 -->|Depends on| n242
  n172 -->|Depends on| n143
  n173 -->|Serves| n394
  n173 -->|Depends on| n137
  n173 -->|Depends on| n193
  n173 -->|Depends on| n196
  n173 -->|Depends on| n19
  n173 -->|Depends on| n144
  n173 -->|Depends on| n252
  n173 -->|Depends on| n198
  n173 -->|Depends on| n148
  n174 -->|Serves| n394
  n174 -->|Depends on| n144
  n174 -->|Depends on| n399
  n174 -->|Depends on| n175
  n174 -->|Depends on| n196
  n174 -->|Depends on| n193
  n174 -->|Depends on| n14
  n174 -->|Depends on| n6
  n174 -->|Depends on| n18
  n174 -->|Depends on| n199
  n174 -->|Depends on| n194
  n174 -->|Depends on| n183
  n174 -->|Depends on| n204
  n174 -->|Depends on| n212
  n174 -->|Depends on| n19
  n174 -->|Depends on| n242
  n174 -->|Depends on| n180
  n174 -->|Depends on| n178
  n174 -->|Depends on| n11
  n174 -->|Depends on| n184
  n174 -->|Depends on| n737
  n174 -->|Depends on| n736
  n174 -->|Depends on| n739
  n174 -->|Depends on| n36
  n174 -->|Depends on| n37
  n174 -->|Depends on| n4
  n175 -->|Serves| n394
  n176 -->|Serves| n394
  n176 -->|Depends on| n148
  n176 -->|Depends on| n197
  n176 -->|Depends on| n3
  n176 -->|Depends on| n249
  n178 -->|Serves| n394
  n178 -->|Depends on| n144
  n178 -->|Depends on| n207
  n178 -->|Depends on| n194
  n178 -->|Depends on| n6
  n178 -->|Depends on| n18
  n178 -->|Depends on| n9
  n178 -->|Depends on| n179
  n180 -->|Serves| n394
  n181 -->|Serves| n394
  n181 -->|Depends on| n148
  n181 -->|Depends on| n197
  n181 -->|Depends on| n249
  n182 -->|Serves| n394
  n183 -->|Serves| n394
  n183 -->|Depends on| n19
  n183 -->|Depends on| n242
  n183 -->|Depends on| n193
  n183 -->|Depends on| n196
  n183 -->|Depends on| n169
  n183 -->|Depends on| n182
  n183 -->|Depends on| n403
  n183 -->|Depends on| n144
  n183 -->|Depends on| n276
  n183 -->|Depends on| n171
  n183 -->|Depends on| n180
  n184 -->|Serves| n394
  n184 -->|Depends on| n399
  n184 -->|Depends on| n242
  n186 -->|Serves| n394
  n186 -->|Depends on| n10
  n186 -->|Depends on| n212
  n186 -->|Depends on| n145
  n186 -->|Depends on| n144
  n186 -->|Depends on| n396
  n186 -->|Depends on| n393
  n186 -->|Depends on| n182
  n186 -->|Depends on| n397
  n186 -->|Depends on| n398
  n186 -->|Depends on| n196
  n186 -->|Depends on| n6
  n186 -->|Depends on| n18
  n186 -->|Depends on| n194
  n186 -->|Depends on| n183
  n186 -->|Depends on| n19
  n186 -->|Depends on| n143
  n186 -->|Depends on| n248
  n186 -->|Depends on| n220
  n186 -->|Depends on| n214
  n186 -->|Depends on| n216
  n186 -->|Depends on| n224
  n186 -->|Depends on| n233
  n186 -->|Depends on| n230
  n186 -->|Depends on| n228
  n186 -->|Depends on| n218
  n187 -->|Serves| n232
  n187 -->|Applied by| n186
  n187 -->|Applied by| n202
  n188 -->|Serves| n401
  n188 -->|Depends on| n144
  n188 -->|Depends on| n196
  n188 -->|Depends on| n6
  n188 -->|Depends on| n18
  n188 -->|Depends on| n19
  n188 -->|Depends on| n249
  n189 -->|Serves| n401
  n189 -->|Depends on| n193
  n189 -->|Depends on| n19
  n189 -->|Depends on| n249
  n190 -->|Serves| n394
  n190 -->|Depends on| n194
  n190 -->|Depends on| n6
  n190 -->|Depends on| n18
  n190 -->|Depends on| n144
  n190 -->|Depends on| n23
  n192 -->|Serves| n394
  n192 -->|Depends on| n144
  n192 -->|Depends on| n392
  n192 -->|Depends on| n191
  n192 -->|Depends on| n3
  n192 -->|Depends on| n189
  n192 -->|Depends on| n202
  n192 -->|Depends on| n247
  n193 -->|Serves| n394
  n193 -->|Depends on| n735
  n194 -->|Serves| n394
  n194 -->|Depends on| n144
  n194 -->|Depends on| n6
  n194 -->|Depends on| n18
  n194 -->|Depends on| n208
  n194 -->|Depends on| n19
  n194 -->|Depends on| n143
  n195 -->|Serves| n394
  n195 -->|Implements| n11
  n195 -->|Depends on| n6
  n195 -->|Depends on| n18
  n195 -->|Depends on| n9
  n195 -->|Depends on| n185
  n195 -->|Depends on| n26
  n196 -->|Serves| n394
  n196 -->|Depends on| n235
  n197 -->|Serves| n394
  n197 -->|Depends on| n20
  n198 -->|Serves| n394
  n198 -->|Depends on| n241
  n199 -->|Serves| n394
  n199 -->|Depends on| n196
  n199 -->|Depends on| n201
  n199 -->|Depends on| n34
  n199 -->|Depends on| n33
  n199 -->|Depends on| n10
  n199 -->|Depends on| n24
  n199 -->|Depends on| n9
  n199 -->|Depends on| n18
  n199 -->|Depends on| n193
  n199 -->|Depends on| n138
  n199 -->|Depends on| n242
  n199 -->|Depends on| n145
  n199 -->|Depends on| n19
  n200 -->|Serves| n401
  n200 -->|Applied by| n183
  n200 -->|Applied by| n202
  n202 -->|Serves| n394
  n202 -->|Depends on| n212
  n202 -->|Depends on| n137
  n202 -->|Depends on| n150
  n202 -->|Depends on| n144
  n202 -->|Depends on| n14
  n202 -->|Depends on| n6
  n202 -->|Depends on| n18
  n202 -->|Depends on| n19
  n202 -->|Depends on| n194
  n202 -->|Depends on| n249
  n202 -->|Depends on| n252
  n202 -->|Depends on| n222
  n202 -->|Depends on| n214
  n202 -->|Depends on| n230
  n202 -->|Depends on| n226
  n203 -->|Serves| n394
  n203 -->|Depends on| n6
  n203 -->|Depends on| n18
  n203 -->|Depends on| n144
  n203 -->|Depends on| n194
  n203 -->|Depends on| n177
  n204 -->|Serves| n394
  n204 -->|Depends on| n147
  n204 -->|Depends on| n144
  n204 -->|Depends on| n18
  n204 -->|Depends on| n19
  n204 -->|Depends on| n212
  n204 -->|Depends on| n242
  n204 -->|Depends on| n180
  n205 -->|Refines| n394
  n206 -->|Accepts| n205
  n210 -->|Serves| n394
  n210 -->|Depends on| n211
  n212 -->|Serves| n394
  n212 -->|Depends on| n746
  n212 -->|Depends on| n738
  n212 -->|Depends on| n760
  n212 -->|Depends on| n753
  n212 -->|Depends on| n756
  n212 -->|Depends on| n758
  n212 -->|Depends on| n754
  n212 -->|Depends on| n14
  n212 -->|Depends on| n6
  n212 -->|Depends on| n18
  n212 -->|Depends on| n244
  n213 -->|Serves| n394
  n213 -->|Applied by| n212
  n214 -->|Refines| n232
  n215 -->|Accepts| n214
  n216 -->|Refines| n232
  n217 -->|Accepts| n216
  n218 -->|Refines| n232
  n219 -->|Accepts| n218
  n220 -->|Refines| n232
  n221 -->|Accepts| n220
  n222 -->|Refines| n232
  n223 -->|Accepts| n222
  n224 -->|Refines| n232
  n225 -->|Accepts| n224
  n226 -->|Refines| n232
  n227 -->|Accepts| n226
  n228 -->|Refines| n230
  n228 -->|Depends on| n230
  n229 -->|Accepts| n228
  n230 -->|Refines| n232
  n231 -->|Accepts| n230
  n233 -->|Refines| n232
  n234 -->|Accepts| n233
  n235 -->|Refines| n404
  n236 -->|Accepts| n235
  n238 -->|Refines| n404
  n239 -->|Accepts| n238
  n240 -->|Written in| n247
  n240 -->|Depends on| n247
  n241 -->|Written in| n247
  n241 -->|Depends on| n247
  n242 -->|Written in| n247
  n242 -->|Depends on| n247
  n243 -->|Serves| n401
  n243 -->|Applied by| n242
  n243 -->|Applied by| n252
  n243 -->|Applied by| n241
  n243 -->|Applied by| n251
  n243 -->|Applied by| n240
  n244 -->|Written in| n247
  n245 -->|Written in| n247
  n246 -->|Written in| n247
  n248 -->|Written in| n247
  n249 -->|Written in| n247
  n250 -->|Written in| n247
  n251 -->|Written in| n247
  n251 -->|Depends on| n247
  n252 -->|Written in| n247
  n252 -->|Depends on| n247
  n253 -->|Written in| n247
  n255 -->|Serves| n401
  n257 -->|Serves| n401
  n259 -->|Serves| n401
  n262 -->|Serves| n401
  n263 -->|Serves| n401
  n265 -->|Serves| n401
  n266 -->|Serves| n401
  n267 -->|Serves| n401
  n269 -->|Serves| n401
  n270 -->|Serves| n401
  n271 -->|Serves| n401
  n276 -->|Serves| n401
  n280 -->|In| n13
  n280 -->|In| n31
  n280 -->|Serves| n395
  n282 -->|Serves| n394
  n282 -->|Applied by| n280
  n283 -->|Depends on| n144
  n284 -->|Chooses| n300
  n284 -->|In| n13
  n284 -->|In| n31
  n284 -->|Serves| n395
  n285 -->|Implements| n33
  n285 -->|Uses| n275
  n285 -->|Uses| n264
  n285 -->|Depends on| n193
  n285 -->|Depends on| n18
  n286 -->|Implements| n33
  n286 -->|Depends on| n34
  n286 -->|Depends on| n193
  n287 -->|Chooses| n330
  n287 -->|In| n13
  n287 -->|In| n31
  n287 -->|Serves| n395
  n288 -->|Implements| n6
  n289 -->|Implements| n7
  n290 -->|Implements| n8
  n291 -->|Chooses| n302
  n291 -->|Chooses| n303
  n291 -->|In| n13
  n293 -->|Chooses| n342
  n293 -->|In| n13
  n293 -->|In| n31
  n293 -->|Serves| n395
  n294 -->|Implements| n2
  n294 -->|Uses| n258
  n295 -->|Chooses| n294
  n295 -->|In| n13
  n295 -->|In| n31
  n295 -->|Serves| n395
  n296 -->|Implements| n20
  n296 -->|Implements| n22
  n296 -->|Implements| n21
  n296 -->|Depends on| n297
  n296 -->|Depends on| n18
  n296 -->|Depends on| n148
  n296 -->|Depends on| n250
  n298 -->|Chooses| n307
  n298 -->|Chooses| n318
  n298 -->|In| n31
  n298 -->|Serves| n395
  n299 -->|Chooses| n309
  n299 -->|Chooses| n337
  n299 -->|Chooses| n319
  n299 -->|Chooses| n296
  n299 -->|In| n31
  n299 -->|Serves| n395
  n300 -->|Implements| n0
  n300 -->|Depends on| n6
  n300 -->|Depends on| n8
  n302 -->|Depends on| n7
  n302 -->|Depends on| n8
  n302 -->|Depends on| n6
  n302 -->|Depends on| n18
  n303 -->|Depends on| n7
  n303 -->|Depends on| n8
  n303 -->|Depends on| n6
  n303 -->|Depends on| n18
  n303 -->|Depends on| n304
  n303 -->|Depends on| n144
  n305 -->|Chooses| n348
  n305 -->|In| n13
  n305 -->|In| n31
  n306 -->|Serves| n395
  n306 -->|Applied by| n348
  n306 -->|Applied by| n305
  n307 -->|Implements| n6
  n307 -->|Implements| n8
  n307 -->|Implements| n7
  n307 -->|Implements| n35
  n307 -->|Depends on| n18
  n307 -->|Depends on| n308
  n307 -->|Depends on| n250
  n309 -->|Implements| n29
  n309 -->|Implements| n30
  n309 -->|Depends on| n301
  n309 -->|Depends on| n250
  n310 -->|Implements| n5
  n310 -->|Depends on| n29
  n310 -->|Depends on| n148
  n310 -->|Depends on| n142
  n310 -->|Depends on| n250
  n311 -->|Implements| n9
  n312 -->|Chooses| n288
  n312 -->|Chooses| n290
  n312 -->|Chooses| n289
  n312 -->|Chooses| n315
  n312 -->|Chooses| n316
  n312 -->|Chooses| n317
  n312 -->|Chooses| n338
  n312 -->|Chooses| n322
  n312 -->|Chooses| n320
  n312 -->|In| n13
  n312 -->|Serves| n395
  n313 -->|Implements| n18
  n314 -->|Chooses| n313
  n314 -->|Chooses| n311
  n314 -->|Chooses| n310
  n314 -->|Chooses| n331
  n314 -->|In| n13
  n314 -->|In| n31
  n314 -->|Serves| n395
  n315 -->|Implements| n20
  n315 -->|Depends on| n347
  n315 -->|Depends on| n149
  n316 -->|Implements| n22
  n316 -->|Depends on| n347
  n317 -->|Implements| n29
  n317 -->|Depends on| n250
  n318 -->|Implements| n16
  n318 -->|Depends on| n8
  n318 -->|Depends on| n18
  n318 -->|Depends on| n144
  n318 -->|Depends on| n267
  n319 -->|Implements| n17
  n320 -->|Implements| n16
  n320 -->|Depends on| n265
  n321 -->|In| n13
  n322 -->|Implements| n17
  n323 -->|Serves| n395
  n323 -->|Applied by| n291
  n323 -->|Applied by| n324
  n323 -->|Applied by| n325
  n324 -->|Chooses| n302
  n324 -->|Chooses| n303
  n324 -->|In| n31
  n326 -->|Chooses| n325
  n326 -->|In| n13
  n326 -->|In| n31
  n326 -->|Serves| n395
  n327 -->|Serves| n395
  n327 -->|Applied by| n291
  n327 -->|Applied by| n321
  n327 -->|Applied by| n341
  n328 -->|Chooses| n329
  n328 -->|In| n13
  n328 -->|In| n31
  n328 -->|Serves| n395
  n329 -->|Implements| n24
  n329 -->|Depends on| n144
  n329 -->|Depends on| n292
  n329 -->|Depends on| n283
  n329 -->|Depends on| n185
  n330 -->|Implements| n34
  n330 -->|Uses| n274
  n330 -->|Uses| n264
  n331 -->|Implements| n10
  n332 -->|Chooses| n195
  n332 -->|In| n13
  n332 -->|In| n31
  n332 -->|Serves| n395
  n333 -->|Implements| n26
  n334 -->|Chooses| n333
  n334 -->|In| n31
  n334 -->|Serves| n395
  n335 -->|Chooses| n336
  n335 -->|In| n13
  n335 -->|Serves| n395
  n336 -->|Implements| n26
  n336 -->|Depends on| n144
  n336 -->|Depends on| n292
  n336 -->|Depends on| n178
  n336 -->|Depends on| n185
  n337 -->|Implements| n3
  n337 -->|Depends on| n339
  n337 -->|Depends on| n340
  n338 -->|Implements| n3
  n338 -->|Depends on| n149
  n341 -->|In| n13
  n342 -->|Implements| n19
  n342 -->|Depends on| n292
  n343 -->|Chooses| n349
  n343 -->|In| n13
  n343 -->|In| n31
  n343 -->|Serves| n395
  n344 -->|Implements| n14
  n344 -->|Uses| n272
  n344 -->|Depends on| n19
  n344 -->|Depends on| n143
  n345 -->|Chooses| n344
  n345 -->|In| n13
  n345 -->|In| n31
  n345 -->|Serves| n395
  n346 -->|Chooses| n285
  n346 -->|In| n13
  n346 -->|In| n31
  n346 -->|Serves| n395
  n348 -->|Implements| n4
  n348 -->|Depends on| n732
  n348 -->|Depends on| n733
  n349 -->|Implements| n28
  n349 -->|Uses| n277
  n349 -->|Uses| n273
  n349 -->|Uses| n261
  n349 -->|Uses| n256
  n349 -->|Uses| n254
  n349 -->|Uses| n278
  n349 -->|Depends on| n250
  n350 -->|Serves| n394
  n350 -->|Applied by| n174
  n350 -->|Applied by| n115
  n351 -->|Serves| n401
  n351 -->|Applied by| n284
  n352 -->|Serves| n401
  n352 -->|Applied by| n174
  n352 -->|Applied by| n186
  n353 -->|Serves| n404
  n353 -->|Applied by| n630
  n353 -->|Applied by| n631
  n354 -->|Serves| n401
  n354 -->|Applied by| n180
  n354 -->|Applied by| n183
  n355 -->|Serves| n394
  n355 -->|Applied by| n107
  n355 -->|Applied by| n153
  n356 -->|Serves| n394
  n356 -->|Applied by| n32
  n356 -->|Applied by| n25
  n356 -->|Applied by| n15
  n356 -->|Applied by| n12
  n357 -->|Serves| n404
  n357 -->|Applied by| n631
  n357 -->|Applied by| n745
  n358 -->|Serves| n402
  n359 -->|Serves| n401
  n359 -->|Applied by| n174
  n359 -->|Applied by| n746
  n360 -->|Serves| n394
  n360 -->|Applied by| n723
  n360 -->|Applied by| n727
  n360 -->|Applied by| n717
  n360 -->|Applied by| n718
  n360 -->|Applied by| n721
  n360 -->|Applied by| n722
  n361 -->|Serves| n394
  n361 -->|Applied by| n100
  n361 -->|Applied by| n205
  n361 -->|Applied by| n606
  n361 -->|Applied by| n603
  n362 -->|Serves| n394
  n362 -->|Applied by| n199
  n362 -->|Applied by| n34
  n362 -->|Applied by| n138
  n363 -->|Serves| n394
  n363 -->|Applied by| n174
  n363 -->|Applied by| n173
  n364 -->|Serves| n401
  n364 -->|Applied by| n188
  n364 -->|Applied by| n124
  n365 -->|Serves| n401
  n365 -->|Applied by| n174
  n365 -->|Applied by| n173
  n365 -->|Applied by| n192
  n365 -->|Applied by| n199
  n365 -->|Applied by| n186
  n366 -->|Serves| n404
  n366 -->|Applied by| n194
  n366 -->|Applied by| n174
  n366 -->|Applied by| n173
  n366 -->|Applied by| n196
  n366 -->|Applied by| n235
  n366 -->|Applied by| n100
  n367 -->|Serves| n404
  n367 -->|Applied by| n194
  n367 -->|Applied by| n186
  n367 -->|Applied by| n135
  n367 -->|Applied by| n128
  n367 -->|Applied by| n238
  n367 -->|Applied by| n237
  n368 -->|Serves| n394
  n368 -->|Applied by| n159
  n368 -->|Applied by| n716
  n369 -->|Serves| n401
  n369 -->|Applied by| n738
  n369 -->|Applied by| n212
  n369 -->|Applied by| n174
  n369 -->|Applied by| n12
  n369 -->|Applied by| n15
  n370 -->|Serves| n394
  n370 -->|Applied by| n186
  n370 -->|Applied by| n174
  n370 -->|Applied by| n194
  n371 -->|Serves| n401
  n371 -->|Applied by| n174
  n371 -->|Applied by| n746
  n372 -->|Serves| n401
  n372 -->|Applied by| n189
  n372 -->|Applied by| n172
  n373 -->|Serves| n394
  n373 -->|Applied by| n173
  n373 -->|Applied by| n183
  n373 -->|Applied by| n202
  n373 -->|Applied by| n25
  n374 -->|Serves| n404
  n374 -->|Applied by| n194
  n374 -->|Applied by| n135
  n374 -->|Applied by| n325
  n374 -->|Applied by| n326
  n374 -->|Applied by| n100
  n374 -->|Applied by| n186
  n374 -->|Applied by| n115
  n375 -->|Serves| n394
  n375 -->|Applied by| n298
  n375 -->|Applied by| n697
  n375 -->|Applied by| n674
  n375 -->|Applied by| n615
  n376 -->|Serves| n394
  n376 -->|Applied by| n19
  n376 -->|Applied by| n145
  n376 -->|Applied by| n139
  n376 -->|Applied by| n186
  n377 -->|Serves| n401
  n377 -->|Applied by| n174
  n377 -->|Applied by| n188
  n377 -->|Applied by| n124
  n378 -->|Serves| n394
  n378 -->|Applied by| n328
  n379 -->|Serves| n401
  n379 -->|Applied by| n174
  n380 -->|Serves| n394
  n380 -->|Applied by| n183
  n380 -->|Applied by| n174
  n381 -->|Serves| n394
  n381 -->|Applied by| n332
  n381 -->|Applied by| n335
  n381 -->|Applied by| n334
  n382 -->|Serves| n394
  n382 -->|Applied by| n204
  n382 -->|Applied by| n183
  n382 -->|Applied by| n174
  n383 -->|Serves| n404
  n383 -->|Applied by| n698
  n383 -->|Applied by| n695
  n383 -->|Applied by| n626
  n383 -->|Applied by| n625
  n384 -->|Serves| n394
  n384 -->|Applied by| n131
  n384 -->|Applied by| n125
  n384 -->|Applied by| n726
  n384 -->|Applied by| n731
  n384 -->|Applied by| n729
  n384 -->|Applied by| n657
  n384 -->|Applied by| n628
  n385 -->|Serves| n395
  n385 -->|Applied by| n314
  n385 -->|Applied by| n312
  n385 -->|Applied by| n299
  n385 -->|Applied by| n295
  n385 -->|Applied by| n343
  n385 -->|Applied by| n345
  n385 -->|Applied by| n287
  n385 -->|Applied by| n293
  n385 -->|Applied by| n581
  n385 -->|Applied by| n582
  n385 -->|Applied by| n588
  n385 -->|Applied by| n587
  n385 -->|Applied by| n585
  n385 -->|Applied by| n584
  n386 -->|Serves| n394
  n386 -->|Applied by| n100
  n386 -->|Applied by| n205
  n386 -->|Applied by| n596
  n386 -->|Applied by| n606
  n386 -->|Applied by| n612
  n387 -->|Serves| n395
  n387 -->|Applied by| n33
  n387 -->|Applied by| n286
  n387 -->|Applied by| n285
  n387 -->|Applied by| n346
  n387 -->|Applied by| n275
  n388 -->|Serves| n394
  n388 -->|Applied by| n174
  n388 -->|Applied by| n204
  n389 -->|Serves| n394
  n389 -->|Applied by| n186
  n389 -->|Applied by| n612
  n390 -->|Serves| n394
  n390 -->|Applied by| n186
  n390 -->|Applied by| n202
  n390 -->|Applied by| n194
  n391 -->|Serves| n401
  n391 -->|Applied by| n746
  n391 -->|Applied by| n738
  n391 -->|Applied by| n242
  n391 -->|Applied by| n244
  n391 -->|Applied by| n248
  n391 -->|Applied by| n252
  n391 -->|Applied by| n249
  n391 -->|Applied by| n241
  n391 -->|Applied by| n240
  n391 -->|Applied by| n250
  n391 -->|Applied by| n251
  n399 -->|Refines| n394
  n400 -->|Accepts| n399
  n405 -->|Releases| n32
  n406 -->|Releases| n32
  n406 -->|Assembled by| n569
  n407 -->|Releases| n32
  n407 -->|Assembled by| n579
  n408 -->|Releases| n32
  n408 -->|Assembled by| n407
  n409 -->|Releases| n32
  n409 -->|Assembled by| n408
  n410 -->|Releases| n32
  n410 -->|Assembled by| n409
  n411 -->|Releases| n32
  n411 -->|Assembled by| n410
  n412 -->|Releases| n32
  n412 -->|Assembled by| n411
  n413 -->|Releases| n32
  n413 -->|Assembled by| n412
  n414 -->|Releases| n32
  n414 -->|Assembled by| n413
  n415 -->|Releases| n32
  n415 -->|Assembled by| n414
  n416 -->|Releases| n32
  n416 -->|Assembled by| n415
  n417 -->|Releases| n32
  n417 -->|Assembled by| n406
  n418 -->|Releases| n32
  n418 -->|Assembled by| n416
  n419 -->|Releases| n32
  n419 -->|Assembled by| n418
  n420 -->|Releases| n32
  n420 -->|Assembled by| n419
  n421 -->|Releases| n32
  n421 -->|Assembled by| n420
  n422 -->|Releases| n32
  n422 -->|Assembled by| n421
  n423 -->|Releases| n32
  n423 -->|Assembled by| n422
  n424 -->|Releases| n32
  n424 -->|Assembled by| n423
  n425 -->|Releases| n32
  n425 -->|Assembled by| n424
  n426 -->|Releases| n32
  n426 -->|Assembled by| n425
  n427 -->|Releases| n32
  n427 -->|Assembled by| n426
  n428 -->|Releases| n32
  n428 -->|Assembled by| n417
  n429 -->|Releases| n32
  n429 -->|Assembled by| n427
  n430 -->|Releases| n32
  n430 -->|Assembled by| n429
  n431 -->|Releases| n32
  n431 -->|Assembled by| n430
  n432 -->|Releases| n32
  n432 -->|Assembled by| n431
  n433 -->|Releases| n32
  n433 -->|Assembled by| n432
  n434 -->|Releases| n32
  n434 -->|Assembled by| n433
  n435 -->|Releases| n32
  n435 -->|Assembled by| n434
  n436 -->|Releases| n32
  n436 -->|Assembled by| n435
  n437 -->|Releases| n32
  n437 -->|Assembled by| n436
  n438 -->|Releases| n32
  n438 -->|Assembled by| n437
  n439 -->|Releases| n32
  n439 -->|Assembled by| n428
  n440 -->|Releases| n32
  n440 -->|Assembled by| n438
  n441 -->|Releases| n32
  n441 -->|Assembled by| n440
  n442 -->|Releases| n32
  n442 -->|Assembled by| n441
  n443 -->|Releases| n32
  n443 -->|Assembled by| n442
  n444 -->|Releases| n32
  n444 -->|Assembled by| n443
  n445 -->|Releases| n32
  n445 -->|Assembled by| n444
  n446 -->|Releases| n32
  n446 -->|Assembled by| n445
  n447 -->|Releases| n32
  n447 -->|Assembled by| n446
  n448 -->|Releases| n32
  n448 -->|Assembled by| n447
  n449 -->|Releases| n32
  n449 -->|Assembled by| n448
  n450 -->|Releases| n32
  n450 -->|Assembled by| n439
  n451 -->|Releases| n32
  n451 -->|Assembled by| n449
  n452 -->|Releases| n32
  n452 -->|Assembled by| n451
  n453 -->|Releases| n32
  n453 -->|Assembled by| n452
  n454 -->|Releases| n32
  n454 -->|Assembled by| n453
  n455 -->|Releases| n32
  n455 -->|Assembled by| n454
  n456 -->|Releases| n32
  n456 -->|Assembled by| n455
  n457 -->|Releases| n32
  n457 -->|Assembled by| n456
  n458 -->|Releases| n32
  n458 -->|Assembled by| n457
  n459 -->|Releases| n32
  n459 -->|Assembled by| n458
  n460 -->|Releases| n32
  n460 -->|Assembled by| n459
  n461 -->|Releases| n32
  n461 -->|Assembled by| n450
  n462 -->|Releases| n32
  n462 -->|Assembled by| n460
  n463 -->|Releases| n32
  n463 -->|Assembled by| n462
  n464 -->|Releases| n32
  n464 -->|Assembled by| n463
  n465 -->|Releases| n32
  n465 -->|Assembled by| n464
  n466 -->|Releases| n32
  n466 -->|Assembled by| n465
  n467 -->|Releases| n32
  n467 -->|Assembled by| n466
  n468 -->|Releases| n32
  n468 -->|Assembled by| n467
  n469 -->|Releases| n32
  n469 -->|Assembled by| n468
  n470 -->|Releases| n32
  n470 -->|Assembled by| n469
  n471 -->|Releases| n32
  n471 -->|Assembled by| n470
  n472 -->|Releases| n32
  n472 -->|Assembled by| n461
  n473 -->|Releases| n32
  n473 -->|Assembled by| n471
  n474 -->|Releases| n32
  n474 -->|Assembled by| n473
  n475 -->|Releases| n32
  n475 -->|Assembled by| n474
  n476 -->|Releases| n32
  n476 -->|Assembled by| n475
  n477 -->|Releases| n32
  n477 -->|Assembled by| n476
  n478 -->|Releases| n32
  n478 -->|Assembled by| n477
  n479 -->|Releases| n32
  n479 -->|Assembled by| n478
  n480 -->|Releases| n32
  n480 -->|Assembled by| n479
  n481 -->|Releases| n32
  n481 -->|Assembled by| n480
  n482 -->|Releases| n32
  n482 -->|Assembled by| n481
  n483 -->|Releases| n32
  n483 -->|Assembled by| n472
  n484 -->|Releases| n32
  n484 -->|Assembled by| n482
  n485 -->|Releases| n32
  n485 -->|Assembled by| n484
  n486 -->|Releases| n32
  n486 -->|Assembled by| n485
  n487 -->|Releases| n32
  n487 -->|Assembled by| n486
  n488 -->|Releases| n32
  n488 -->|Assembled by| n487
  n489 -->|Releases| n32
  n489 -->|Assembled by| n488
  n490 -->|Releases| n32
  n490 -->|Assembled by| n483
  n491 -->|Releases| n32
  n491 -->|Assembled by| n490
  n492 -->|Releases| n32
  n492 -->|Assembled by| n405
  n493 -->|Releases| n32
  n493 -->|Assembled by| n491
  n494 -->|Releases| n32
  n494 -->|Assembled by| n493
  n495 -->|Releases| n32
  n495 -->|Assembled by| n494
  n496 -->|Releases| n32
  n496 -->|Assembled by| n495
  n497 -->|Releases| n32
  n497 -->|Assembled by| n496
  n498 -->|Releases| n32
  n498 -->|Assembled by| n497
  n499 -->|Releases| n32
  n499 -->|Assembled by| n498
  n500 -->|Releases| n32
  n500 -->|Assembled by| n499
  n501 -->|Releases| n32
  n501 -->|Assembled by| n500
  n502 -->|Releases| n32
  n502 -->|Assembled by| n501
  n503 -->|Releases| n32
  n503 -->|Assembled by| n492
  n504 -->|Releases| n32
  n504 -->|Assembled by| n502
  n505 -->|Releases| n32
  n505 -->|Assembled by| n504
  n506 -->|Releases| n32
  n506 -->|Assembled by| n505
  n507 -->|Releases| n32
  n507 -->|Assembled by| n506
  n508 -->|Releases| n32
  n508 -->|Assembled by| n507
  n509 -->|Releases| n32
  n509 -->|Assembled by| n508
  n510 -->|Releases| n32
  n510 -->|Assembled by| n509
  n511 -->|Releases| n32
  n511 -->|Assembled by| n510
  n512 -->|Releases| n32
  n512 -->|Assembled by| n511
  n513 -->|Releases| n32
  n513 -->|Assembled by| n512
  n514 -->|Releases| n32
  n514 -->|Assembled by| n503
  n515 -->|Releases| n32
  n515 -->|Assembled by| n513
  n516 -->|Releases| n32
  n516 -->|Assembled by| n515
  n517 -->|Releases| n32
  n517 -->|Assembled by| n516
  n518 -->|Releases| n32
  n518 -->|Assembled by| n517
  n519 -->|Releases| n32
  n519 -->|Assembled by| n518
  n520 -->|Releases| n32
  n520 -->|Assembled by| n519
  n521 -->|Releases| n32
  n521 -->|Assembled by| n520
  n522 -->|Releases| n32
  n522 -->|Assembled by| n521
  n523 -->|Releases| n32
  n523 -->|Assembled by| n522
  n524 -->|Releases| n32
  n524 -->|Assembled by| n523
  n525 -->|Releases| n32
  n525 -->|Assembled by| n514
  n526 -->|Releases| n32
  n526 -->|Assembled by| n524
  n527 -->|Releases| n32
  n527 -->|Assembled by| n526
  n528 -->|Releases| n32
  n528 -->|Assembled by| n527
  n529 -->|Releases| n32
  n529 -->|Assembled by| n528
  n530 -->|Releases| n32
  n530 -->|Assembled by| n529
  n531 -->|Releases| n32
  n531 -->|Assembled by| n530
  n532 -->|Releases| n32
  n532 -->|Assembled by| n531
  n533 -->|Releases| n32
  n533 -->|Assembled by| n532
  n534 -->|Releases| n32
  n534 -->|Assembled by| n533
  n535 -->|Releases| n32
  n535 -->|Assembled by| n534
  n536 -->|Releases| n32
  n536 -->|Assembled by| n525
  n537 -->|Releases| n32
  n537 -->|Assembled by| n535
  n538 -->|Releases| n32
  n538 -->|Assembled by| n537
  n539 -->|Releases| n32
  n539 -->|Assembled by| n538
  n540 -->|Releases| n32
  n540 -->|Assembled by| n539
  n541 -->|Releases| n32
  n541 -->|Assembled by| n540
  n542 -->|Releases| n32
  n542 -->|Assembled by| n541
  n543 -->|Releases| n32
  n543 -->|Assembled by| n542
  n544 -->|Releases| n32
  n544 -->|Assembled by| n543
  n545 -->|Releases| n32
  n545 -->|Assembled by| n544
  n546 -->|Releases| n32
  n546 -->|Assembled by| n545
  n547 -->|Releases| n32
  n547 -->|Assembled by| n536
  n548 -->|Releases| n32
  n548 -->|Assembled by| n546
  n549 -->|Releases| n32
  n549 -->|Assembled by| n548
  n550 -->|Releases| n32
  n550 -->|Assembled by| n549
  n551 -->|Releases| n32
  n551 -->|Assembled by| n550
  n552 -->|Releases| n32
  n552 -->|Assembled by| n551
  n553 -->|Releases| n32
  n553 -->|Assembled by| n552
  n554 -->|Releases| n32
  n554 -->|Assembled by| n553
  n555 -->|Releases| n32
  n555 -->|Assembled by| n554
  n556 -->|Releases| n32
  n556 -->|Assembled by| n555
  n557 -->|Releases| n32
  n557 -->|Assembled by| n556
  n558 -->|Releases| n32
  n558 -->|Assembled by| n547
  n559 -->|Releases| n32
  n559 -->|Assembled by| n557
  n560 -->|Releases| n32
  n560 -->|Assembled by| n559
  n561 -->|Releases| n32
  n561 -->|Assembled by| n560
  n562 -->|Releases| n32
  n562 -->|Assembled by| n561
  n563 -->|Releases| n32
  n563 -->|Assembled by| n562
  n564 -->|Releases| n32
  n564 -->|Assembled by| n563
  n565 -->|Releases| n32
  n565 -->|Assembled by| n564
  n566 -->|Releases| n32
  n566 -->|Assembled by| n565
  n567 -->|Releases| n32
  n567 -->|Assembled by| n566
  n568 -->|Releases| n32
  n568 -->|Assembled by| n567
  n569 -->|Releases| n32
  n569 -->|Assembled by| n558
  n570 -->|Releases| n32
  n570 -->|Assembled by| n568
  n571 -->|Releases| n32
  n571 -->|Assembled by| n570
  n572 -->|Releases| n32
  n572 -->|Assembled by| n571
  n573 -->|Releases| n32
  n573 -->|Assembled by| n572
  n574 -->|Releases| n32
  n574 -->|Assembled by| n573
  n575 -->|Releases| n32
  n575 -->|Assembled by| n574
  n576 -->|Releases| n32
  n576 -->|Assembled by| n575
  n577 -->|Releases| n32
  n577 -->|Assembled by| n576
  n578 -->|Releases| n32
  n578 -->|Assembled by| n577
  n579 -->|Releases| n32
  n579 -->|Assembled by| n578
  n580 -->|In| n31
  n580 -->|Serves| n395
  n581 -->|In| n13
  n581 -->|In| n31
  n581 -->|Serves| n395
  n582 -->|In| n13
  n582 -->|In| n31
  n582 -->|Serves| n395
  n583 -->|Serves| n394
  n583 -->|Applied by| n25
  n584 -->|In| n13
  n584 -->|In| n31
  n584 -->|Serves| n395
  n585 -->|In| n13
  n585 -->|In| n31
  n585 -->|Serves| n395
  n586 -->|Serves| n395
  n586 -->|Applied by| n581
  n586 -->|Applied by| n582
  n586 -->|Applied by| n588
  n586 -->|Applied by| n587
  n586 -->|Applied by| n585
  n586 -->|Applied by| n584
  n586 -->|Applied by| n580
  n587 -->|In| n13
  n587 -->|In| n31
  n587 -->|Serves| n395
  n588 -->|In| n13
  n588 -->|In| n31
  n588 -->|Serves| n395
  n589 -->|Verifies| n605
  n589 -->|Verifies| n616
  n589 -->|In| n31
  n589 -->|Depends on| n614
  n589 -->|Depends on| n604
  n589 -->|Depends on| n251
  n590 -->|Verifies| n172
  n590 -->|Verifies| n760
  n590 -->|In| n31
  n590 -->|Depends on| n174
  n590 -->|Depends on| n20
  n590 -->|Depends on| n172
  n590 -->|Depends on| n3
  n590 -->|Depends on| n591
  n590 -->|Depends on| n251
  n592 -->|Verifies| n174
  n592 -->|Verifies| n204
  n592 -->|Verifies| n172
  n592 -->|Verifies| n760
  n592 -->|In| n31
  n592 -->|Depends on| n174
  n592 -->|Depends on| n20
  n592 -->|Depends on| n172
  n592 -->|Depends on| n139
  n592 -->|Depends on| n593
  n592 -->|Depends on| n251
  n594 -->|Verifies| n36
  n594 -->|Verifies| n174
  n594 -->|Verifies| n199
  n594 -->|In| n31
  n594 -->|Depends on| n36
  n594 -->|Depends on| n595
  n594 -->|Depends on| n174
  n594 -->|Depends on| n20
  n594 -->|Depends on| n3
  n594 -->|Depends on| n251
  n596 -->|Verifies| n174
  n596 -->|Verifies| n194
  n596 -->|Verifies| n199
  n596 -->|Verifies| n204
  n596 -->|Verifies| n183
  n596 -->|Verifies| n330
  n596 -->|Verifies| n344
  n596 -->|Verifies| n342
  n596 -->|Verifies| n307
  n596 -->|Verifies| n313
  n596 -->|Verifies| n296
  n596 -->|Verifies| n331
  n596 -->|Verifies| n329
  n596 -->|Verifies| n283
  n596 -->|In| n31
  n596 -->|Depends on| n174
  n596 -->|Depends on| n20
  n596 -->|Depends on| n3
  n596 -->|Depends on| n601
  n596 -->|Depends on| n251
  n597 -->|Verifies| n348
  n597 -->|Verifies| n42
  n597 -->|In| n31
  n597 -->|Depends on| n4
  n597 -->|Depends on| n42
  n597 -->|Depends on| n44
  n597 -->|Depends on| n251
  n598 -->|Verifies| n171
  n598 -->|Verifies| n276
  n598 -->|In| n31
  n598 -->|Depends on| n171
  n598 -->|Depends on| n276
  n598 -->|Depends on| n599
  n598 -->|Depends on| n251
  n600 -->|Verifies| n175
  n600 -->|Verifies| n182
  n600 -->|Verifies| n180
  n600 -->|Verifies| n196
  n600 -->|Verifies| n193
  n600 -->|In| n31
  n600 -->|Depends on| n175
  n600 -->|Depends on| n182
  n600 -->|Depends on| n180
  n600 -->|Depends on| n196
  n600 -->|Depends on| n193
  n600 -->|Depends on| n613
  n600 -->|Depends on| n251
  n602 -->|Amends| n601
  n605 -->|Implements| n614
  n605 -->|Depends on| n604
  n606 -->|Verifies| n120
  n606 -->|Verifies| n173
  n606 -->|Verifies| n202
  n606 -->|Verifies| n189
  n606 -->|Verifies| n188
  n606 -->|Verifies| n337
  n606 -->|In| n31
  n606 -->|Depends on| n120
  n606 -->|Depends on| n603
  n606 -->|Depends on| n144
  n606 -->|Depends on| n6
  n606 -->|Depends on| n18
  n606 -->|Depends on| n20
  n606 -->|Depends on| n148
  n606 -->|Depends on| n251
  n608 -->|Amends| n607
  n609 -->|Verifies| n172
  n609 -->|Verifies| n760
  n609 -->|In| n31
  n609 -->|Depends on| n174
  n609 -->|Depends on| n20
  n609 -->|Depends on| n172
  n609 -->|Depends on| n3
  n609 -->|Depends on| n607
  n609 -->|Depends on| n139
  n609 -->|Depends on| n251
  n611 -->|Verifies| n184
  n611 -->|In| n31
  n611 -->|Depends on| n184
  n611 -->|Depends on| n610
  n611 -->|Depends on| n251
  n612 -->|Verifies| n186
  n612 -->|In| n31
  n612 -->|Depends on| n186
  n612 -->|Depends on| n174
  n612 -->|Depends on| n20
  n612 -->|Depends on| n3
  n612 -->|Depends on| n251
  n615 -->|Chooses| n616
  n615 -->|Chooses| n605
  n615 -->|In| n31
  n616 -->|Implements| n614
  n616 -->|Depends on| n604
  n618 -->|Verifies| n286
  n618 -->|Verifies| n285
  n618 -->|In| n31
  n618 -->|Depends on| n33
  n618 -->|Depends on| n286
  n618 -->|Depends on| n201
  n618 -->|Depends on| n617
  n618 -->|Depends on| n20
  n618 -->|Depends on| n18
  n618 -->|Depends on| n251
  n619 -->|Serves| n394
  n619 -->|Part of| n715
  n619 -->|Depends on| n20
  n619 -->|Depends on| n144
  n619 -->|Depends on| n148
  n619 -->|Depends on| n645
  n619 -->|Depends on| n634
  n619 -->|Depends on| n759
  n619 -->|Depends on| n699
  n620 -->|Verifies| n619
  n620 -->|In| n31
  n620 -->|Depends on| n619
  n620 -->|Depends on| n21
  n620 -->|Depends on| n148
  n620 -->|Depends on| n645
  n620 -->|Depends on| n621
  n620 -->|Depends on| n759
  n620 -->|Depends on| n251
  n622 -->|Serves| n394
  n622 -->|Part of| n715
  n622 -->|Depends on| n714
  n622 -->|Depends on| n650
  n622 -->|Depends on| n699
  n623 -->|Serves| n394
  n624 -->|Serves| n394
  n625 -->|In| n27
  n626 -->|In| n13
  n627 -->|Serves| n394
  n628 -->|Checks| n634
  n628 -->|Run by| n133
  n628 -->|Signed by| n654
  n629 -->|Checks| n634
  n629 -->|Run by| n108
  n629 -->|Signed by| n654
  n629 -->|Verifies| n288
  n629 -->|Verifies| n290
  n629 -->|Verifies| n289
  n629 -->|Verifies| n315
  n629 -->|Verifies| n316
  n629 -->|Verifies| n317
  n629 -->|Verifies| n338
  n629 -->|Verifies| n322
  n629 -->|Verifies| n320
  n629 -->|Verifies| n336
  n630 -->|Chooses| n673
  n630 -->|Chooses| n672
  n630 -->|In| n13
  n630 -->|In| n27
  n630 -->|Serves| n394
  n631 -->|In| n13
  n631 -->|Serves| n394
  n632 -->|Signed by| n654
  n633 -->|Serves| n394
  n634 -->|Produced by| n32
  n635 -->|Serves| n394
  n636 -->|Serves| n394
  n637 -->|Its obligations| n636
  n637 -->|Its obligations| n648
  n637 -->|Its obligations| n623
  n637 -->|Its obligations| n627
  n637 -->|Its obligations| n624
  n637 -->|Its obligations| n635
  n637 -->|Its obligations| n633
  n638 -->|Depends on| n210
  n638 -->|Depends on| n6
  n638 -->|Depends on| n7
  n638 -->|Depends on| n18
  n638 -->|Depends on| n144
  n638 -->|Depends on| n143
  n638 -->|Depends on| n146
  n639 -->|Chooses| n638
  n639 -->|In| n13
  n639 -->|Serves| n394
  n642 -->|Checks| n640
  n642 -->|Run by| n663
  n642 -->|Signed by| n654
  n644 -->|Serves| n394
  n646 -->|Ships| n712
  n646 -->|Requires| n649
  n646 -->|Requires| n677
  n646 -->|Requires| n647
  n646 -->|Programs assembled for| n13
  n646 -->|Follows the policy| n656
  n647 -->|Signed by| n654
  n648 -->|Serves| n394
  n649 -->|Signed by| n654
  n649 -->|Verifies| n668
  n651 -->|Amends| n650
  n652 -->|Amends| n650
  n653 -->|Amends| n650
  n653 -->|Replaces| n652
  n655 -->|Serves| n394
  n655 -->|Applied by| n676
  n656 -->|Its obligations| n636
  n656 -->|Its obligations| n624
  n656 -->|Its obligations| n711
  n657 -->|Ships| n634
  n657 -->|Ships| n640
  n657 -->|Requires| n632
  n657 -->|Deployed by| n100
  n657 -->|Programs assembled for| n13
  n657 -->|Follows the policy| n637
  n659 -->|Runs elsewhere| n661
  n659 -->|Its writer's settings| n658
  n660 -->|Serves| n394
  n660 -->|Applied by| n675
  n660 -->|Applied by| n704
  n660 -->|Applied by| n708
  n660 -->|Applied by| n710
  n661 -->|Ships| n712
  n661 -->|Programs assembled for| n13
  n662 -->|Verifies| n663
  n662 -->|Verifies| n644
  n662 -->|In| n31
  n662 -->|Depends on| n663
  n662 -->|Depends on| n640
  n662 -->|Depends on| n644
  n662 -->|Depends on| n699
  n662 -->|Depends on| n643
  n662 -->|Depends on| n251
  n663 -->|Serves| n394
  n663 -->|Part of| n715
  n663 -->|Depends on| n640
  n663 -->|Depends on| n247
  n663 -->|Depends on| n644
  n663 -->|Depends on| n641
  n663 -->|Depends on| n699
  n664 -->|Verifies| n673
  n664 -->|Verifies| n672
  n664 -->|Verifies| n675
  n664 -->|In| n31
  n664 -->|Depends on| n702
  n664 -->|Depends on| n709
  n664 -->|Depends on| n714
  n664 -->|Depends on| n650
  n664 -->|Depends on| n687
  n664 -->|Depends on| n144
  n664 -->|Depends on| n148
  n664 -->|Depends on| n339
  n664 -->|Depends on| n251
  n665 -->|Verifies| n671
  n665 -->|In| n31
  n665 -->|Depends on| n714
  n665 -->|Depends on| n650
  n665 -->|Depends on| n144
  n665 -->|Depends on| n251
  n666 -->|In| n13
  n666 -->|In| n31
  n666 -->|Serves| n394
  n668 -->|Depends on| n667
  n669 -->|Serves| n394
  n669 -->|Applied by| n666
  n669 -->|Applied by| n670
  n670 -->|Chooses| n671
  n670 -->|In| n13
  n670 -->|Serves| n394
  n671 -->|Serves| n394
  n671 -->|Depends on| n714
  n671 -->|Depends on| n650
  n671 -->|Depends on| n144
  n672 -->|Serves| n394
  n672 -->|Depends on| n144
  n672 -->|Depends on| n146
  n672 -->|Depends on| n148
  n672 -->|Depends on| n149
  n672 -->|Depends on| n339
  n672 -->|Depends on| n687
  n673 -->|Serves| n394
  n673 -->|Depends on| n714
  n673 -->|Depends on| n650
  n673 -->|Depends on| n144
  n673 -->|Depends on| n687
  n674 -->|Chooses| n673
  n674 -->|Chooses| n672
  n674 -->|Chooses| n675
  n674 -->|Chooses| n671
  n674 -->|In| n31
  n675 -->|Serves| n394
  n675 -->|Depends on| n702
  n675 -->|Depends on| n709
  n675 -->|Depends on| n687
  n675 -->|Depends on| n144
  n675 -->|Depends on| n148
  n676 -->|In| n13
  n676 -->|In| n27
  n677 -->|Signed by| n654
  n678 -->|Removes| n658
  n679 -->|Removes| n681
  n680 -->|Serves| n394
  n680 -->|Applied by| n639
  n682 -->|Runs elsewhere| n646
  n682 -->|Its writer's settings| n681
  n683 -->|Serves| n401
  n683 -->|Implements| n23
  n683 -->|Depends on| n687
  n683 -->|Depends on| n18
  n684 -->|Chooses| n683
  n684 -->|In| n13
  n684 -->|In| n31
  n684 -->|Serves| n401
  n685 -->|Serves| n401
  n685 -->|Applied by| n684
  n686 -->|Serves| n394
  n686 -->|Part of| n715
  n686 -->|Depends on| n714
  n686 -->|Depends on| n650
  n686 -->|Depends on| n699
  n688 -->|Amends| n687
  n689 -->|Amends| n687
  n689 -->|Replaces| n688
  n690 -->|Amends| n687
  n690 -->|Replaces| n689
  n691 -->|Amends| n687
  n691 -->|Replaces| n690
  n692 -->|Run by| n686
  n692 -->|Signed by| n654
  n694 -->|Requires| n692
  n694 -->|Deployed by| n622
  n694 -->|Programs assembled for| n13
  n694 -->|Follows the policy| n700
  n695 -->|In| n13
  n695 -->|In| n27
  n696 -->|Ships| n682
  n696 -->|Ships| n710
  n696 -->|Ships| n659
  n697 -->|In| n31
  n698 -->|In| n13
  n698 -->|In| n27
  n699 -->|Written in| n247
  n700 -->|Its obligations| n636
  n700 -->|Its obligations| n624
  n700 -->|Its obligations| n633
  n701 -->|Verifies| n686
  n701 -->|Verifies| n622
  n701 -->|In| n31
  n701 -->|Depends on| n686
  n701 -->|Depends on| n622
  n701 -->|Depends on| n714
  n701 -->|Depends on| n650
  n701 -->|Depends on| n693
  n701 -->|Depends on| n699
  n701 -->|Depends on| n251
  n703 -->|Its obligations| n624
  n704 -->|Chooses| n675
  n704 -->|In| n13
  n704 -->|Serves| n394
  n706 -->|Amends| n705
  n707 -->|Amends| n705
  n707 -->|Replaces| n706
  n708 -->|Ships| n702
  n708 -->|Programs assembled for| n13
  n708 -->|Follows the policy| n703
  n710 -->|Runs elsewhere| n708
  n710 -->|Its writer's settings| n705
  n710 -->|Makes available, once shipped| n702
  n711 -->|Serves| n401
  n713 -->|Serves| n394
  n713 -->|Applied by| n638
  n713 -->|Applied by| n639
  n713 -->|Applied by| n658
  n715 -->|Deployed in| n13
  n716 -->|Chooses| n668
  n716 -->|In| n13
  n716 -->|In| n27
  n717 -->|In| n13
  n717 -->|In| n31
  n717 -->|Serves| n394
  n718 -->|In| n13
  n718 -->|Serves| n394
  n719 -->|Serves| n394
  n719 -->|Depends on| n144
  n719 -->|Depends on| n720
  n719 -->|Depends on| n6
  n719 -->|Depends on| n18
  n719 -->|Depends on| n241
  n721 -->|In| n31
  n721 -->|Serves| n394
  n722 -->|In| n13
  n722 -->|Serves| n394
  n723 -->|In| n13
  n723 -->|Serves| n394
  n725 -->|Serves| n394
  n725 -->|Depends on| n148
  n726 -->|Serves| n394
  n726 -->|Depends on| n144
  n726 -->|Depends on| n731
  n726 -->|Depends on| n6
  n726 -->|Depends on| n18
  n726 -->|Depends on| n9
  n726 -->|Depends on| n180
  n727 -->|In| n31
  n727 -->|Serves| n394
  n728 -->|Serves| n394
  n728 -->|Depends on| n148
  n728 -->|Depends on| n194
  n728 -->|Depends on| n190
  n728 -->|Depends on| n144
  n728 -->|Depends on| n6
  n728 -->|Depends on| n18
  n729 -->|Refines| n394
  n730 -->|Accepts| n729
  n738 -->|Serves| n394
  n738 -->|Depends on| n145
  n738 -->|Depends on| n244
  n742 -->|Written in| n247
  n743 -->|Serves| n394
  n743 -->|Applied by| n746
  n743 -->|Applied by| n28
  n744 -->|Serves| n394
  n744 -->|Applied by| n746
  n744 -->|Applied by| n738
  n744 -->|Applied by| n28
  n745 -->|In| n13
  n745 -->|In| n31
  n745 -->|Serves| n394
  n746 -->|Serves| n394
  n746 -->|Serves| n401
  n746 -->|Depends on| n28
  n746 -->|Depends on| n739
  n746 -->|Depends on| n742
  n746 -->|Depends on| n740
  n746 -->|Depends on| n741
  n746 -->|Depends on| n734
  n746 -->|Depends on| n6
  n746 -->|Depends on| n10
  n746 -->|Depends on| n24
  n746 -->|Depends on| n144
  n746 -->|Depends on| n18
  n746 -->|Depends on| n9
  n747 -->|Defined by| n750
  n747 -->|Read in| n753
  n747 -->|Depends on| n750
  n748 -->|Defined by| n750
  n748 -->|Read in| n753
  n748 -->|Depends on| n750
  n749 -->|Defined by| n750
  n749 -->|Read in| n753
  n749 -->|Depends on| n750
  n749 -->|Depends on| n753
  n751 -->|Defined by| n750
  n751 -->|Read in| n753
  n751 -->|Depends on| n750
  n751 -->|Depends on| n749
  n752 -->|Defined by| n750
  n752 -->|Read in| n753
  n752 -->|Depends on| n750
  n752 -->|Depends on| n756
  n752 -->|Depends on| n749
  n753 -->|Defined by| n750
  n753 -->|Read by| n746
  n753 -->|Uses| n260
  n754 -->|Serves| n394
  n754 -->|Depends on| n757
  n754 -->|Depends on| n750
  n754 -->|Depends on| n755
  n754 -->|Depends on| n244
  n758 -->|Serves| n394
  n758 -->|Depends on| n750
  n758 -->|Depends on| n756
  n758 -->|Depends on| n144
  n758 -->|Depends on| n748
  n758 -->|Depends on| n749
  n758 -->|Depends on| n751
  n758 -->|Depends on| n747
  n758 -->|Depends on| n752
  n758 -->|Depends on| n18
  n758 -->|Depends on| n19
  n758 -->|Depends on| n244
  n760 -->|Serves| n394
  n760 -->|Depends on| n139
  n760 -->|Depends on| n759
  n760 -->|Depends on| n147
  n760 -->|Depends on| n149
  n760 -->|Depends on| n18
  n760 -->|Depends on| n19
  n760 -->|Depends on| n244
  n24 -.->|Depends on| n26
  n25 -.->|Depends on| n19
  n737 -.->|Depends on| n739
  n652 -.-|Overlaps| n653
  n688 -.-|Overlaps| n689
  n688 -.-|Overlaps| n690
  n688 -.-|Overlaps| n691
  n689 -.-|Overlaps| n690
  n689 -.-|Overlaps| n691
  n690 -.-|Overlaps| n691
  n706 -.-|Overlaps| n707
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n141,n602,n608,n651,n652,n653,n678,n679,n688,n689,n690,n691,n706,n707 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
