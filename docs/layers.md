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
    n92["The application of the scenarios is Trame's own<br/><small>Amendment</small>"]:::neutral
    n93["The page the scenarios deliver<br/><small>Amendment</small>"]:::neutral
    n94["The projects of the repository the scenarios enter<br/><small>Decision</small>"]:::neutral
    n95["Shipments run, evidence given<br/><small>Scenario</small>"]:::held
    n96["Stages shipped in order<br/><small>Scenario</small>"]:::held
    n97["A Terraform module is checked<br/><small>Scenario</small>"]:::held
    n98["Terraform modules to check<br/><small>Decision</small>"]:::neutral
    n99["A value amended<br/><small>Scenario</small>"]:::held
    n100["Views asked of the example<br/><small>Decision</small>"]:::neutral
  end
  subgraph commands["Trame · Commands"]
    n101["The add-ons of a command the engine keeps<br/><small>Function</small>"]:::held
    n102["Advance<br/><small>Entry point</small>"]:::held
    n103["Amend<br/><small>Entry point</small>"]:::held
    n104["An amendment prepared<br/><small>Function</small>"]:::held
    n105["Assemble a component<br/><small>Entry point</small>"]:::held
    n106["Assembler<br/><small>Function</small>"]:::held
    n107["Audit the packages<br/><small>Entry point</small>"]:::held
    n108["A command of the project, or a view<br/><small>Entry point</small>"]:::held
    n109["Deliver<br/><small>Entry point</small>"]:::held
    n110["Ask the machine<br/><small>Entry point</small>"]:::held
    n111["Evidence brought back<br/><small>Function</small>"]:::held
    n112["Evidence given<br/><small>Function</small>"]:::held
    n113["How the evidence a command writes is sealed<br/><small>Function</small>"]:::held
    n114["Rewriting an example<br/><small>Function</small>"]:::held
    n115["Examples<br/><small>Entry point</small>"]:::held
    n116["Help<br/><small>Entry point</small>"]:::held
    n117["Start a project<br/><small>Entry point</small>"]:::held
    n118["Install the packages the project reads<br/><small>Entry point</small>"]:::held
    n119["A project's packages installed by the engine, from the graph<br/><small>Architecture decision</small>"]:::held
    n120["Measure what the scenarios run<br/><small>Entry point</small>"]:::held
    n121["What the scenarios run is measured on demand, and kept as evidence<br/><small>Architecture decision</small>"]:::held
    n122["Preparation<br/><small>Function</small>"]:::held
    n123["What a person may do to a project, through the API<br/><small>Function</small>"]:::held
    n124["The project's commands<br/><small>Function</small>"]:::held
    n125["The project's page<br/><small>Function</small>"]:::held
    n126["Publish<br/><small>Entry point</small>"]:::held
    n127["Record evidence<br/><small>Entry point</small>"]:::held
    n128["A module of references<br/><small>Function</small>"]:::held
    n129["Fill the registry<br/><small>Entry point</small>"]:::held
    n130["Release a version<br/><small>Entry point</small>"]:::held
    n131["Render a view<br/><small>Function</small>"]:::held
    n132["Run a component<br/><small>Entry point</small>"]:::held
    n133["Ship<br/><small>Entry point</small>"]:::held
    n134["What a project takes, written<br/><small>Function</small>"]:::held
    n135["Test the laws<br/><small>Entry point</small>"]:::held
    n136["Upgrade<br/><small>Entry point</small>"]:::held
    n137["Write the manifest<br/><small>Entry point</small>"]:::held
  end
  subgraph conventions["Trame · Conventions"]
    n138["How an amendment is named<br/><small>Decision</small>"]:::neutral
    n139["Default rank<br/><small>Decision</small>"]:::neutral
    n140["Documentation comment<br/><small>Decision</small>"]:::neutral
    n141["The frozen API<br/><small>Standard</small>"]:::neutral
    n142["trame install, on the command line<br/><small>Standard</small>"]:::neutral
    n143["Installing a project's packages, kept<br/><small>Amendment</small>"]:::neutral
    n144["The commands the engine keeps<br/><small>Decision</small>"]:::neutral
    n145["The language's names<br/><small>Decision</small>"]:::neutral
    n146["Project layout<br/><small>Decision</small>"]:::neutral
    n147["The prelude's public API<br/><small>Decision</small>"]:::neutral
    n148["How a project starts<br/><small>Decision</small>"]:::neutral
    n149["Names of steps<br/><small>Decision</small>"]:::neutral
    n150["Trame's commands<br/><small>Standard</small>"]:::neutral
    n151["Trame's environment<br/><small>Standard</small>"]:::neutral
    n152["Order of the view groups<br/><small>Decision</small>"]:::neutral
    n153["What a project takes<br/><small>Decision</small>"]:::neutral
  end
  subgraph delivery["Trame · Delivery"]
    n154["How a bundle is led<br/><small>Decision</small>"]:::neutral
    n155["Style of a delivered page<br/><small>Syntax element</small>"]:::held
    n156["The names a bundle is led by<br/><small>Function</small>"]:::held
  end
  subgraph doctor["Trame · Doctor"]
    n157["Asking<br/><small>Function</small>"]:::held
    n158["The clock gives the day<br/><small>Implementation</small>"]:::held
    n159["What the doctor writes, runs and waits for<br/><small>Decision</small>"]:::neutral
    n160["What the engine needs of the machine<br/><small>Port</small>"]:::neutral
    n161["What the engine asks the machine<br/><small>Technical choice</small>"]:::held
    n162["A file written is read back<br/><small>Implementation</small>"]:::held
    n163["The installer installs what a manifest names and writes its lockfile<br/><small>Implementation</small>"]:::held
    n164["A program runs with the engine's loader, and prints what it says<br/><small>Implementation</small>"]:::held
    n165["The registry answers about the packages<br/><small>Implementation</small>"]:::held
    n166["A run is kept, and given back until a file it read changes<br/><small>Implementation</small>"]:::held
    n167["A server listens on a port the system gives<br/><small>Implementation</small>"]:::held
    n168["The time passes<br/><small>Implementation</small>"]:::held
    n169["A directory copied is the same as the original<br/><small>Implementation</small>"]:::held
  end
  subgraph documents["Trame · Documents"]
    n170["Documents written in the library's language<br/><small>Technical choice</small>"]:::held
    n171["Settings of the documents<br/><small>Decision</small>"]:::neutral
    n172["The punctuation is the language's<br/><small>Architecture decision</small>"]:::held
    n173["Visible text<br/><small>Function</small>"]:::held
  end
  subgraph engine["Trame · Engine"]
    n174["Assembly<br/><small>Function</small>"]:::held
    n175["Compilation API<br/><small>Function</small>"]:::held
    n176["Compiler<br/><small>Function</small>"]:::held
    n177["Cycles<br/><small>Function</small>"]:::held
    n178["Date bundle<br/><small>Function</small>"]:::held
    n179["Files an editor leaves<br/><small>Decision</small>"]:::neutral
    n180["The fingerprint of an engine<br/><small>Function</small>"]:::held
    n181["Length of a fingerprint<br/><small>Decision</small>"]:::neutral
    n182["Fingerprints<br/><small>Function</small>"]:::held
    n183["A measure in a fresh process<br/><small>Function</small>"]:::held
    n184["Pseudo-random generator<br/><small>Function</small>"]:::held
    n185["Graph<br/><small>Function</small>"]:::held
    n186["Judged harder<br/><small>Function</small>"]:::held
    n187["What tells a project's runs apart<br/><small>Decision</small>"]:::neutral
    n188["Laws<br/><small>Function</small>"]:::held
    n189["The laws are requirements<br/><small>Architecture decision</small>"]:::held
    n190["Lock<br/><small>Function</small>"]:::held
    n191["Machine outputs<br/><small>Function</small>"]:::held
    n192["Where the packages a project reads lie<br/><small>Function</small>"]:::held
    n193["The days of history a page offers<br/><small>Decision</small>"]:::neutral
    n194["Payload<br/><small>Function</small>"]:::held
    n195["Positions<br/><small>Function</small>"]:::held
    n196["Project<br/><small>Function</small>"]:::held
    n197["The runs of a project<br/><small>Function</small>"]:::held
    n198["References<br/><small>Function</small>"]:::held
    n199["The engine started again<br/><small>Function</small>"]:::held
    n200["A shipment's pipeline<br/><small>Function</small>"]:::held
    n201["Static reading<br/><small>Function</small>"]:::held
    n202["The language receives the graph's values<br/><small>Architecture decision</small>"]:::held
    n203["Options of the static reading<br/><small>Decision</small>"]:::neutral
    n204["Views<br/><small>Function</small>"]:::held
    n205["Watching a project<br/><small>Function</small>"]:::held
    n206["Wiring<br/><small>Function</small>"]:::held
  end
  subgraph generations["Trame · Generations"]
    n207["Accept a candidate<br/><small>Requirement</small>"]:::held
    n208["What a candidate needs to be accepted<br/><small>Acceptance criteria</small>"]:::held
    n209["What an advance assembles<br/><small>Decision</small>"]:::neutral
    n210["The engine a project runs<br/><small>Decision</small>"]:::neutral
    n211["Generations that share the language<br/><small>Decision</small>"]:::neutral
    n212["Records of the releases<br/><small>Function</small>"]:::held
    n213["Releases of the engine<br/><small>Decision</small>"]:::neutral
  end
  subgraph languages["Trame · Languages"]
    n214["Drivers<br/><small>Function</small>"]:::held
    n215["What a writer writes is read back before it is written<br/><small>Architecture decision</small>"]:::held
  end
  subgraph laws["Trame · Laws"]
    n216["Answers without crashing<br/><small>Requirement</small>"]:::held
    n217["Criteria of the answers without crashing<br/><small>Acceptance criteria</small>"]:::held
    n218["A blocking hole has an owner<br/><small>Requirement</small>"]:::held
    n219["Criteria of the owner of a blocking hole<br/><small>Acceptance criteria</small>"]:::held
    n220["The resolution returns only what it is given<br/><small>Requirement</small>"]:::held
    n221["Criteria of the closed resolution<br/><small>Acceptance criteria</small>"]:::held
    n222["Complete declaration<br/><small>Requirement</small>"]:::held
    n223["Criteria of the complete declaration<br/><small>Acceptance criteria</small>"]:::held
    n224["Complete declaration of a view<br/><small>Requirement</small>"]:::held
    n225["Criteria of the declaration of a view<br/><small>Acceptance criteria</small>"]:::held
    n226["A hole says what is wrong by its code<br/><small>Requirement</small>"]:::held
    n227["Criteria of the code of a hole<br/><small>Acceptance criteria</small>"]:::held
    n228["Produces only the intermediate format<br/><small>Requirement</small>"]:::held
    n229["Criteria of the intermediate format<br/><small>Acceptance criteria</small>"]:::held
    n230["The resolution does not depend on the order<br/><small>Requirement</small>"]:::held
    n231["Criteria of the resolution in any order<br/><small>Acceptance criteria</small>"]:::held
    n232["Same input, same answer<br/><small>Requirement</small>"]:::held
    n233["Criteria of the same answer<br/><small>Acceptance criteria</small>"]:::held
    n234["Kinds and views that can be trusted<br/><small>Goal</small>"]:::neutral
    n235["Without evidence, the status is unknown<br/><small>Requirement</small>"]:::held
    n236["Criteria of the status without evidence<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph libraries["Trame · Libraries"]
    n237["What belongs to a library<br/><small>Requirement</small>"]:::held
    n238["Criteria of what belongs to a library<br/><small>Acceptance criteria</small>"]:::held
    n239["Names of a library's releases<br/><small>Decision</small>"]:::neutral
    n240["A release is settled<br/><small>Requirement</small>"]:::held
    n241["Criteria of a settled release<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph messages["Trame · Messages"]
    n242["Messages of an advance<br/><small>Message catalog</small>"]:::neutral
    n243["Messages of the commands<br/><small>Message catalog</small>"]:::neutral
    n244["Messages of the compiler<br/><small>Message catalog</small>"]:::neutral
    n245["A catalog counts in its language<br/><small>Architecture decision</small>"]:::held
    n246["Messages of the drivers<br/><small>Message catalog</small>"]:::neutral
    n247["Words of Trame's views<br/><small>Message catalog</small>"]:::neutral
    n248["Words of the kinds<br/><small>Message catalog</small>"]:::neutral
    n249["Language<br/><small>Decision</small>"]:::neutral
    n250["Messages of the laws<br/><small>Message catalog</small>"]:::neutral
    n251["Messages of the outputs<br/><small>Message catalog</small>"]:::neutral
    n252["Messages of the platform<br/><small>Message catalog</small>"]:::neutral
    n253["Messages of the scenarios<br/><small>Message catalog</small>"]:::neutral
    n254["Messages of the views<br/><small>Message catalog</small>"]:::neutral
    n255["Words of the views<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Trame · Packages"]
    n256["Grammar of Bash<br/><small>Package</small>"]:::held
    n257["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n258["Grammar of CSS<br/><small>Package</small>"]:::held
    n259["The renderers of documents<br/><small>Package</small>"]:::neutral
    n260["esbuild<br/><small>Package</small>"]:::held
    n261["The commands every project runs<br/><small>Package</small>"]:::neutral
    n262["Grammar of HCL<br/><small>Package</small>"]:::held
    n263["Grammar of HTML<br/><small>Package</small>"]:::held
    n264["The judgment<br/><small>Package</small>"]:::neutral
    n265["The questions of the machine<br/><small>Package</small>"]:::neutral
    n266["Types of Node.js<br/><small>Package</small>"]:::held
    n267["npm's clean install<br/><small>Standard</small>"]:::neutral
    n268["npm<br/><small>Package</small>"]:::neutral
    n269["npm's lockfile<br/><small>Standard</small>"]:::neutral
    n270["Audit of the packages<br/><small>Decision</small>"]:::neutral
    n271["The people of the repository<br/><small>Package</small>"]:::neutral
    n272["The signatures<br/><small>Package</small>"]:::neutral
    n273["The standard library<br/><small>Package</small>"]:::neutral
    n274["tsx<br/><small>Package</small>"]:::held
    n275["Grammar of TypeScript<br/><small>Package</small>"]:::held
    n276["TypeScript<br/><small>Package</small>"]:::held
    n277["TypeScript 7<br/><small>Package</small>"]:::held
    n278["Order of versions<br/><small>Function</small>"]:::held
    n279["web-tree-sitter<br/><small>Package</small>"]:::held
    n280["Grammar of YAML<br/><small>Package</small>"]:::held
  end
  subgraph page["Trame · The page"]
    n281["Bundle of the page<br/><small>Decision</small>"]:::neutral
    n282["How the engine makes a page<br/><small>Technical choice</small>"]:::held
    n283["The page's program<br/><small>Decision</small>"]:::neutral
    n284["The page is the library's<br/><small>Architecture decision</small>"]:::held
  end
  subgraph platform["Trame · Platform"]
    n285["One place for every engine<br/><small>Function</small>"]:::held
    n286["Amendments go in the sources<br/><small>Technical choice</small>"]:::held
    n287["Checked by TypeScript 7<br/><small>Implementation</small>"]:::held
    n288["Checked by TypeScript 6<br/><small>Implementation</small>"]:::neutral
    n289["The TypeScript compiler reads the declarations<br/><small>Technical choice</small>"]:::held
    n290["System files, for reading<br/><small>Implementation</small>"]:::held
    n291["Trees on disk<br/><small>Implementation</small>"]:::held
    n292["System files, for writing<br/><small>Implementation</small>"]:::held
    n293["Each origin its source<br/><small>Technical choice</small>"]:::held
    n294["Where the engine's own files are<br/><small>Decision</small>"]:::neutral
    n295["The engine's own files sit beside its code<br/><small>Technical choice</small>"]:::held
    n296["esbuild<br/><small>Implementation</small>"]:::unknown
    n297["esbuild bundles the page's program<br/><small>Technical choice</small>"]:::unknown
    n298["Example process<br/><small>Function</small>"]:::held
    n299["Example project<br/><small>Decision</small>"]:::neutral
    n300["Scenarios write in memory, over the disk<br/><small>Technical choice</small>"]:::held
    n301["Scenarios run in memory<br/><small>Technical choice</small>"]:::held
    n302["Amendments in place<br/><small>Implementation</small>"]:::held
    n303["Lines shown on an exit in test<br/><small>Decision</small>"]:::neutral
    n304["Packages by their local path<br/><small>Implementation</small>"]:::held
    n305["Packages from the local registry<br/><small>Implementation</small>"]:::held
    n306["Where the local registry is<br/><small>Decision</small>"]:::neutral
    n307["What the scenarios run is measured by V8<br/><small>Technical choice</small>"]:::held
    n308["What the scenarios run is measured by V8<br/><small>Architecture decision</small>"]:::held
    n309["Files in memory, over the disk<br/><small>Implementation</small>"]:::held
    n310["Temporary directories in memory<br/><small>Decision</small>"]:::neutral
    n311["Terminal in memory<br/><small>Function</small>"]:::held
    n312["Command line<br/><small>Implementation</small>"]:::held
    n313["SHA-256 hashes<br/><small>Implementation</small>"]:::held
    n314["On a machine, Node.js reads, writes and runs<br/><small>Technical choice</small>"]:::held
    n315["Node paths<br/><small>Implementation</small>"]:::held
    n316["NodePlatform<br/><small>Technical choice</small>"]:::held
    n317["Node process<br/><small>Implementation</small>"]:::held
    n318["Node programs<br/><small>Implementation</small>"]:::held
    n319["Node terminal<br/><small>Implementation</small>"]:::held
    n320["No installer in test<br/><small>Implementation</small>"]:::held
    n321["No registry in test<br/><small>Function</small>"]:::held
    n322["npm installs<br/><small>Implementation</small>"]:::held
    n323["npm on this machine<br/><small>Technical choice</small>"]:::unknown
    n324["npm's reports<br/><small>Implementation</small>"]:::held
    n325["The sources of the origins are chosen<br/><small>Architecture decision</small>"]:::held
    n326["The origins of the scenarios<br/><small>Technical choice</small>"]:::held
    n327["Packages by their origin<br/><small>Implementation</small>"]:::held
    n328["Each package comes from where its reference says<br/><small>Technical choice</small>"]:::held
    n329["A project reaches Trame from npm<br/><small>Architecture decision</small>"]:::unknown
    n330["Readings are kept on disk, by the code that reads<br/><small>Technical choice</small>"]:::held
    n331["Readings kept on disk<br/><small>Implementation</small>"]:::held
    n332["TypeScript compiler<br/><small>Implementation</small>"]:::held
    n333["Results kept in the process<br/><small>Implementation</small>"]:::held
    n334["A run is kept while what it reads is as it was<br/><small>Technical choice</small>"]:::held
    n335["Runs kept in the process<br/><small>Implementation</small>"]:::held
    n336["In the scenarios, runs are kept in the process<br/><small>Technical choice</small>"]:::held
    n337["On a machine, runs are kept on disk<br/><small>Technical choice</small>"]:::held
    n338["Runs kept on disk<br/><small>Implementation</small>"]:::held
    n339["Stopped clock<br/><small>Function</small>"]:::held
    n340["System clock<br/><small>Implementation</small>"]:::held
    n341["Day of the scenarios<br/><small>Decision</small>"]:::neutral
    n342["Time of the scenarios<br/><small>Decision</small>"]:::neutral
    n343["Trame's names on npm<br/><small>Technical choice</small>"]:::unknown
    n344["Trame's prelude<br/><small>Implementation</small>"]:::held
    n345["tree-sitter reads the bodies<br/><small>Technical choice</small>"]:::held
    n346["tsx loader<br/><small>Implementation</small>"]:::held
    n347["tsx runs TypeScript<br/><small>Technical choice</small>"]:::held
    n348["Types checked by TypeScript 7<br/><small>Technical choice</small>"]:::held
    n349["Runner of TypeScript<br/><small>Decision</small>"]:::neutral
    n350["V8's coverage<br/><small>Implementation</small>"]:::held
    n351["tree-sitter in WebAssembly<br/><small>Implementation</small>"]:::held
  end
  subgraph principles["Trame · Principles"]
    n352["Who acts is declared<br/><small>Architecture decision</small>"]:::held
    n353["An amendment sits beside the value it changes<br/><small>Architecture decision</small>"]:::held
    n354["A change to a node is a claim<br/><small>Architecture decision</small>"]:::held
    n355["Trame runs the commands libraries offer<br/><small>Architecture decision</small>"]:::unknown
    n356["The data a product carries is a dataset<br/><small>Architecture decision</small>"]:::held
    n357["A product is delivered by a node of the graph<br/><small>Architecture decision</small>"]:::held
    n358["The engine: a graph like any product's<br/><small>Architecture decision</small>"]:::held
    n359["The engine is a provider, for Trame too<br/><small>Architecture decision</small>"]:::unknown
    n360["Every choice is a strategy of its domain<br/><small>Architecture decision</small>"]:::held
    n361["A literal in a body is an error<br/><small>Architecture decision</small>"]:::held
    n362["Evidence is sealed as its project chooses<br/><small>Architecture decision</small>"]:::unknown
    n363["Generations: frozen engines<br/><small>Architecture decision</small>"]:::held
    n364["The graph is written in TypeScript<br/><small>Architecture decision</small>"]:::held
    n365["The graph: the description of a product<br/><small>Architecture decision</small>"]:::held
    n366["The source carries the history<br/><small>Architecture decision</small>"]:::held
    n367["A key is made of its parts<br/><small>Architecture decision</small>"]:::held
    n368["A library is a Trame project, imported by path<br/><small>Architecture decision</small>"]:::held
    n369["A library is imported by its name<br/><small>Architecture decision</small>"]:::held
    n370["Every question of the machine is an add-on<br/><small>Architecture decision</small>"]:::unknown
    n371["Code holds no hidden decision<br/><small>Architecture decision</small>"]:::held
    n372["The prelude and the compiler know no kind of node<br/><small>Architecture decision</small>"]:::held
    n373["A literal in a kind or a view is an error<br/><small>Architecture decision</small>"]:::held
    n374["One output for each reader<br/><small>Architecture decision</small>"]:::held
    n375["The traversal API is the only way to read the graph<br/><small>Architecture decision</small>"]:::held
    n376["A package is used by its name<br/><small>Architecture decision</small>"]:::held
    n377["What a command does is played in memory first<br/><small>Architecture decision</small>"]:::held
    n378["The prelude: the runtime of the language<br/><small>Architecture decision</small>"]:::held
    n379["A project chooses the parts it publishes<br/><small>Architecture decision</small>"]:::held
    n380["A reading is kept by the code that reads<br/><small>Architecture decision</small>"]:::held
    n381["A part of a value is removed by a removal<br/><small>Architecture decision</small>"]:::held
    n382["A rule's cases are measured<br/><small>Architecture decision</small>"]:::held
    n383["A run is kept while what it reads is as it was<br/><small>Architecture decision</small>"]:::held
    n384["A scenario decides for itself<br/><small>Architecture decision</small>"]:::held
    n385["Trame's SDLC runs with std's tooling<br/><small>Architecture decision</small>"]:::unknown
    n386["A version ships through the graph<br/><small>Architecture decision</small>"]:::held
    n387["A technology is chosen in one node<br/><small>Architecture decision</small>"]:::unknown
    n388["Trame builds Trame<br/><small>Architecture decision</small>"]:::held
    n389["Types checked by TypeScript 7<br/><small>Architecture decision</small>"]:::held
    n390["An undecided value blocks; it does not crash<br/><small>Architecture decision</small>"]:::held
    n391["Without evidence, a status is unknown<br/><small>Architecture decision</small>"]:::held
    n392["Kinds and views: the vocabulary, as reviewed files<br/><small>Architecture decision</small>"]:::held
    n393["The words are in catalogs<br/><small>Architecture decision</small>"]:::held
  end
  subgraph product["Trame · Product"]
    n394["Candidate dates<br/><small>Decision</small>"]:::neutral
    n395["Claim sets<br/><small>Decision</small>"]:::neutral
    n396["A specification that runs<br/><small>Goal</small>"]:::neutral
    n397["A technology is changed in one node<br/><small>Goal</small>"]:::neutral
    n398["Nodes drawn per kind<br/><small>Decision</small>"]:::neutral
    n399["Owners drawn at random<br/><small>Decision</small>"]:::neutral
    n400["Values drawn by the laws<br/><small>Decision</small>"]:::neutral
    n401["Sort problems by severity<br/><small>Requirement</small>"]:::held
    n402["Criteria of the sort by severity<br/><small>Acceptance criteria</small>"]:::held
    n403["A single source of truth<br/><small>Goal</small>"]:::neutral
    n404["Every choice is a strategy of its domain<br/><small>Goal</small>"]:::neutral
    n405["Values drawn by the laws of a structure<br/><small>Decision</small>"]:::neutral
    n406["What is generic is written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Trame · Releases"]
    n407["Generation 1<br/><small>Release</small>"]:::neutral
    n408["Generation 10<br/><small>Release</small>"]:::neutral
    n409["Generation 100<br/><small>Release</small>"]:::neutral
    n410["Generation 101<br/><small>Release</small>"]:::neutral
    n411["Generation 102<br/><small>Release</small>"]:::neutral
    n412["Generation 103<br/><small>Release</small>"]:::neutral
    n413["Generation 104<br/><small>Release</small>"]:::neutral
    n414["Generation 105<br/><small>Release</small>"]:::neutral
    n415["Generation 106<br/><small>Release</small>"]:::neutral
    n416["Generation 107<br/><small>Release</small>"]:::neutral
    n417["Generation 108<br/><small>Release</small>"]:::neutral
    n418["Generation 109<br/><small>Release</small>"]:::neutral
    n419["Generation 11<br/><small>Release</small>"]:::neutral
    n420["Generation 110<br/><small>Release</small>"]:::neutral
    n421["Generation 111<br/><small>Release</small>"]:::neutral
    n422["Generation 112<br/><small>Release</small>"]:::neutral
    n423["Generation 113<br/><small>Release</small>"]:::neutral
    n424["Generation 114<br/><small>Release</small>"]:::neutral
    n425["Generation 115<br/><small>Release</small>"]:::neutral
    n426["Generation 116<br/><small>Release</small>"]:::neutral
    n427["Generation 117<br/><small>Release</small>"]:::neutral
    n428["Generation 118<br/><small>Release</small>"]:::neutral
    n429["Generation 119<br/><small>Release</small>"]:::neutral
    n430["Generation 12<br/><small>Release</small>"]:::neutral
    n431["Generation 120<br/><small>Release</small>"]:::neutral
    n432["Generation 121<br/><small>Release</small>"]:::neutral
    n433["Generation 122<br/><small>Release</small>"]:::neutral
    n434["Generation 123<br/><small>Release</small>"]:::neutral
    n435["Generation 124<br/><small>Release</small>"]:::neutral
    n436["Generation 125<br/><small>Release</small>"]:::neutral
    n437["Generation 126<br/><small>Release</small>"]:::neutral
    n438["Generation 127<br/><small>Release</small>"]:::neutral
    n439["Generation 128<br/><small>Release</small>"]:::neutral
    n440["Generation 129<br/><small>Release</small>"]:::neutral
    n441["Generation 13<br/><small>Release</small>"]:::neutral
    n442["Generation 130<br/><small>Release</small>"]:::neutral
    n443["Generation 131<br/><small>Release</small>"]:::neutral
    n444["Generation 132<br/><small>Release</small>"]:::neutral
    n445["Generation 133<br/><small>Release</small>"]:::neutral
    n446["Generation 134<br/><small>Release</small>"]:::neutral
    n447["Generation 135<br/><small>Release</small>"]:::neutral
    n448["Generation 136<br/><small>Release</small>"]:::neutral
    n449["Generation 137<br/><small>Release</small>"]:::neutral
    n450["Generation 138<br/><small>Release</small>"]:::neutral
    n451["Generation 139<br/><small>Release</small>"]:::neutral
    n452["Generation 14<br/><small>Release</small>"]:::neutral
    n453["Generation 140<br/><small>Release</small>"]:::neutral
    n454["Generation 141<br/><small>Release</small>"]:::neutral
    n455["Generation 142<br/><small>Release</small>"]:::neutral
    n456["Generation 143<br/><small>Release</small>"]:::neutral
    n457["Generation 144<br/><small>Release</small>"]:::neutral
    n458["Generation 145<br/><small>Release</small>"]:::neutral
    n459["Generation 146<br/><small>Release</small>"]:::neutral
    n460["Generation 147<br/><small>Release</small>"]:::neutral
    n461["Generation 148<br/><small>Release</small>"]:::neutral
    n462["Generation 149<br/><small>Release</small>"]:::neutral
    n463["Generation 15<br/><small>Release</small>"]:::neutral
    n464["Generation 150<br/><small>Release</small>"]:::neutral
    n465["Generation 151<br/><small>Release</small>"]:::neutral
    n466["Generation 152<br/><small>Release</small>"]:::neutral
    n467["Generation 153<br/><small>Release</small>"]:::neutral
    n468["Generation 154<br/><small>Release</small>"]:::neutral
    n469["Generation 155<br/><small>Release</small>"]:::neutral
    n470["Generation 156<br/><small>Release</small>"]:::neutral
    n471["Generation 157<br/><small>Release</small>"]:::neutral
    n472["Generation 158<br/><small>Release</small>"]:::neutral
    n473["Generation 159<br/><small>Release</small>"]:::neutral
    n474["Generation 16<br/><small>Release</small>"]:::neutral
    n475["Generation 160<br/><small>Release</small>"]:::neutral
    n476["Generation 161<br/><small>Release</small>"]:::neutral
    n477["Generation 162<br/><small>Release</small>"]:::neutral
    n478["Generation 163<br/><small>Release</small>"]:::neutral
    n479["Generation 164<br/><small>Release</small>"]:::neutral
    n480["Generation 165<br/><small>Release</small>"]:::neutral
    n481["Generation 166<br/><small>Release</small>"]:::neutral
    n482["Generation 167<br/><small>Release</small>"]:::neutral
    n483["Generation 168<br/><small>Release</small>"]:::neutral
    n484["Generation 169<br/><small>Release</small>"]:::neutral
    n485["Generation 17<br/><small>Release</small>"]:::neutral
    n486["Generation 170<br/><small>Release</small>"]:::neutral
    n487["Generation 171<br/><small>Release</small>"]:::neutral
    n488["Generation 172<br/><small>Release</small>"]:::neutral
    n489["Generation 173<br/><small>Release</small>"]:::neutral
    n490["Generation 174<br/><small>Release</small>"]:::neutral
    n491["Generation 175<br/><small>Release</small>"]:::neutral
    n492["Generation 18<br/><small>Release</small>"]:::neutral
    n493["Generation 19<br/><small>Release</small>"]:::neutral
    n494["Generation 2<br/><small>Release</small>"]:::neutral
    n495["Generation 20<br/><small>Release</small>"]:::neutral
    n496["Generation 21<br/><small>Release</small>"]:::neutral
    n497["Generation 22<br/><small>Release</small>"]:::neutral
    n498["Generation 23<br/><small>Release</small>"]:::neutral
    n499["Generation 24<br/><small>Release</small>"]:::neutral
    n500["Generation 25<br/><small>Release</small>"]:::neutral
    n501["Generation 26<br/><small>Release</small>"]:::neutral
    n502["Generation 27<br/><small>Release</small>"]:::neutral
    n503["Generation 28<br/><small>Release</small>"]:::neutral
    n504["Generation 29<br/><small>Release</small>"]:::neutral
    n505["Generation 3<br/><small>Release</small>"]:::neutral
    n506["Generation 30<br/><small>Release</small>"]:::neutral
    n507["Generation 31<br/><small>Release</small>"]:::neutral
    n508["Generation 32<br/><small>Release</small>"]:::neutral
    n509["Generation 33<br/><small>Release</small>"]:::neutral
    n510["Generation 34<br/><small>Release</small>"]:::neutral
    n511["Generation 35<br/><small>Release</small>"]:::neutral
    n512["Generation 36<br/><small>Release</small>"]:::neutral
    n513["Generation 37<br/><small>Release</small>"]:::neutral
    n514["Generation 38<br/><small>Release</small>"]:::neutral
    n515["Generation 39<br/><small>Release</small>"]:::neutral
    n516["Generation 4<br/><small>Release</small>"]:::neutral
    n517["Generation 40<br/><small>Release</small>"]:::neutral
    n518["Generation 41<br/><small>Release</small>"]:::neutral
    n519["Generation 42<br/><small>Release</small>"]:::neutral
    n520["Generation 43<br/><small>Release</small>"]:::neutral
    n521["Generation 44<br/><small>Release</small>"]:::neutral
    n522["Generation 45<br/><small>Release</small>"]:::neutral
    n523["Generation 46<br/><small>Release</small>"]:::neutral
    n524["Generation 47<br/><small>Release</small>"]:::neutral
    n525["Generation 48<br/><small>Release</small>"]:::neutral
    n526["Generation 49<br/><small>Release</small>"]:::neutral
    n527["Generation 5<br/><small>Release</small>"]:::neutral
    n528["Generation 50<br/><small>Release</small>"]:::neutral
    n529["Generation 51<br/><small>Release</small>"]:::neutral
    n530["Generation 52<br/><small>Release</small>"]:::neutral
    n531["Generation 53<br/><small>Release</small>"]:::neutral
    n532["Generation 54<br/><small>Release</small>"]:::neutral
    n533["Generation 55<br/><small>Release</small>"]:::neutral
    n534["Generation 56<br/><small>Release</small>"]:::neutral
    n535["Generation 57<br/><small>Release</small>"]:::neutral
    n536["Generation 58<br/><small>Release</small>"]:::neutral
    n537["Generation 59<br/><small>Release</small>"]:::neutral
    n538["Generation 6<br/><small>Release</small>"]:::neutral
    n539["Generation 60<br/><small>Release</small>"]:::neutral
    n540["Generation 61<br/><small>Release</small>"]:::neutral
    n541["Generation 62<br/><small>Release</small>"]:::neutral
    n542["Generation 63<br/><small>Release</small>"]:::neutral
    n543["Generation 64<br/><small>Release</small>"]:::neutral
    n544["Generation 65<br/><small>Release</small>"]:::neutral
    n545["Generation 66<br/><small>Release</small>"]:::neutral
    n546["Generation 67<br/><small>Release</small>"]:::neutral
    n547["Generation 68<br/><small>Release</small>"]:::neutral
    n548["Generation 69<br/><small>Release</small>"]:::neutral
    n549["Generation 7<br/><small>Release</small>"]:::neutral
    n550["Generation 70<br/><small>Release</small>"]:::neutral
    n551["Generation 71<br/><small>Release</small>"]:::neutral
    n552["Generation 72<br/><small>Release</small>"]:::neutral
    n553["Generation 73<br/><small>Release</small>"]:::neutral
    n554["Generation 74<br/><small>Release</small>"]:::neutral
    n555["Generation 75<br/><small>Release</small>"]:::neutral
    n556["Generation 76<br/><small>Release</small>"]:::neutral
    n557["Generation 77<br/><small>Release</small>"]:::neutral
    n558["Generation 78<br/><small>Release</small>"]:::neutral
    n559["Generation 79<br/><small>Release</small>"]:::neutral
    n560["Generation 8<br/><small>Release</small>"]:::neutral
    n561["Generation 80<br/><small>Release</small>"]:::neutral
    n562["Generation 81<br/><small>Release</small>"]:::neutral
    n563["Generation 82<br/><small>Release</small>"]:::neutral
    n564["Generation 83<br/><small>Release</small>"]:::neutral
    n565["Generation 84<br/><small>Release</small>"]:::neutral
    n566["Generation 85<br/><small>Release</small>"]:::neutral
    n567["Generation 86<br/><small>Release</small>"]:::neutral
    n568["Generation 87<br/><small>Release</small>"]:::neutral
    n569["Generation 88<br/><small>Release</small>"]:::neutral
    n570["Generation 89<br/><small>Release</small>"]:::neutral
    n571["Generation 9<br/><small>Release</small>"]:::neutral
    n572["Generation 90<br/><small>Release</small>"]:::neutral
    n573["Generation 91<br/><small>Release</small>"]:::neutral
    n574["Generation 92<br/><small>Release</small>"]:::neutral
    n575["Generation 93<br/><small>Release</small>"]:::neutral
    n576["Generation 94<br/><small>Release</small>"]:::neutral
    n577["Generation 95<br/><small>Release</small>"]:::neutral
    n578["Generation 96<br/><small>Release</small>"]:::neutral
    n579["Generation 97<br/><small>Release</small>"]:::neutral
    n580["Generation 98<br/><small>Release</small>"]:::neutral
    n581["Generation 99<br/><small>Release</small>"]:::neutral
  end
  subgraph rendering["Trame · Rendering"]
    n582["The formats of a command's documents<br/><small>Technical choice</small>"]:::held
    n583["Documents in Markdown<br/><small>Technical choice</small>"]:::held
    n584["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n585["Kinds and views say what; renderers say how<br/><small>Architecture decision</small>"]:::held
    n586["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n587["The page in HTML<br/><small>Technical choice</small>"]:::held
    n588["Trame's documents, rendered by the library of documents<br/><small>Architecture decision</small>"]:::held
    n589["Figures in the terminal, as text<br/><small>Technical choice</small>"]:::held
    n590["The terminal in plain text<br/><small>Technical choice</small>"]:::held
  end
  subgraph scenarios["Trame · Scenarios"]
    n591["Add-ons, in the order chosen<br/><small>Scenario</small>"]:::held
    n592["What an audience asks is written before the body<br/><small>Scenario</small>"]:::held
    n593["An entry point for callers to identify, in the example<br/><small>Decision</small>"]:::neutral
    n594["A body amended runs amended<br/><small>Scenario</small>"]:::held
    n595["A day an amendment of a body is in force<br/><small>Decision</small>"]:::neutral
    n596["Each branch classed by what decides it<br/><small>Scenario</small>"]:::held
    n597["Branches to class<br/><small>Decision</small>"]:::neutral
    n598["The described engine compiles the example<br/><small>Scenario</small>"]:::held
    n599["V8 counts each way<br/><small>Scenario</small>"]:::held
    n600["The documents write in the decided language<br/><small>Scenario</small>"]:::held
    n601["How the documents write what they show, checked<br/><small>Decision</small>"]:::neutral
    n602["EngineReckons<br/><small>Scenario</small>"]:::held
    n603["Shape of the example<br/><small>Decision</small>"]:::neutral
    n604["C7: the example plays signing in and being admitted (SignedInDrivers), the rules that guard a reservation<br/><small>Amendment</small>"]:::neutral
    n605["Expected differences on the example<br/><small>Decision</small>"]:::neutral
    n606["The names the sample add-ons give, and the order a choice gives them in: the second first.<br/><small>Decision</small>"]:::neutral
    n607["The first sample add-on<br/><small>Function</small>"]:::held
    n608["The graph as before<br/><small>Scenario</small>"]:::held
    n609["An entry point guarded by rules, in the example<br/><small>Decision</small>"]:::neutral
    n610["C7, the end: the example's support cancels only up to the agent's limit, a third rule that guards (AboveTheirLimit)<br/><small>Amendment</small>"]:::neutral
    n611["The rules that guard an entry point are built with it<br/><small>Scenario</small>"]:::held
    n612["What the scenario of the judgment answers<br/><small>Decision</small>"]:::neutral
    n613["A project judges harder, never softer<br/><small>Scenario</small>"]:::held
    n614["The laws of the kinds hold<br/><small>Scenario</small>"]:::held
    n615["What the engine's reckoning is checked with<br/><small>Decision</small>"]:::neutral
    n616["A sample extension point<br/><small>Port</small>"]:::neutral
    n617["The sample add-ons, second first<br/><small>Technical choice</small>"]:::held
    n618["The second sample add-on<br/><small>Function</small>"]:::held
    n619["A file with a type error<br/><small>Decision</small>"]:::neutral
    n620["TypeScript 7 checks as TypeScript 6 does<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["Trame · SDLC"]
    n621["Advance<br/><small>Entry point</small>"]:::held
    n622["A generation advanced in one command<br/><small>Scenario</small>"]:::held
    n623["Who advances, and what changes<br/><small>Decision</small>"]:::neutral
    n624["Set the repository's settings<br/><small>Entry point</small>"]:::held
    n625["The decisions of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n626["The rules of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n627["GitHub merges once it holds, asked in a session<br/><small>Technical choice</small>"]:::unknown
    n628["GitHub merges once it holds, asked by its command line<br/><small>Technical choice</small>"]:::unknown
    n629["The candidate is checked by programs<br/><small>Obligation</small>"]:::neutral
    n630["The candidate plays the laws<br/><small>Check</small>"]:::held
    n631["The candidate runs on the machine<br/><small>Check</small>"]:::held
    n632["The commands Trame takes from std<br/><small>Technical choice</small>"]:::held
    n633["The commands Trame takes from libs/commands<br/><small>Technical choice</small>"]:::unknown
    n634["What the scenarios run is measured<br/><small>Check</small>"]:::held
    n635["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n636["The candidate engine<br/><small>Artefact</small>"]:::held
    n637["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n638["The engine is verified<br/><small>Obligation</small>"]:::neutral
    n639["How a generation is made<br/><small>Policy</small>"]:::neutral
    n640["The language's generations, on npm<br/><small>Implementation</small>"]:::unknown
    n641["Trame's generations published from a machine<br/><small>Technical choice</small>"]:::unknown
    n642["The graph page<br/><small>Artefact</small>"]:::held
    n643["How the graph page is opened<br/><small>Decision</small>"]:::neutral
    n644["The graph page opens<br/><small>Check</small>"]:::held
    n645["What the scenario of the graph page shows<br/><small>Decision</small>"]:::neutral
    n646["What the graph page is asked<br/><small>Function</small>"]:::held
    n647["How a generation advances<br/><small>Decision</small>"]:::neutral
    n648["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n649["The keys our people declare are those GitHub publishes<br/><small>Check</small>"]:::unknown
    n650["The language serves what it says<br/><small>Obligation</small>"]:::neutral
    n651["The machine has what Trame needs<br/><small>Check</small>"]:::unknown
    n652["How the repository merges into main<br/><small>Decision</small>"]:::neutral
    n653["D2, decided on 4 and 5 December: the repository's site is published on GitHub Pages by its workflow (SiteWorkflow)<br/><small>Amendment</small>"]:::neutral
    n654["C7: libs/access is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n655["C4: libs/signatures is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n656["Trame's maintainers<br/><small>Role</small>"]:::neutral
    n657["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n658["How a change merges<br/><small>Policy</small>"]:::neutral
    n659["The next generation<br/><small>Shipment</small>"]:::held
    n660["How a generation is published on npm<br/><small>Decision</small>"]:::neutral
    n661["The npm workflow<br/><small>Artefact</small>"]:::held
    n662["One site, made from the graphs<br/><small>Architecture decision</small>"]:::unknown
    n663["On npm<br/><small>Shipment</small>"]:::unknown
    n664["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
    n665["Open the graph page<br/><small>Entry point</small>"]:::held
    n666["Trame's settings, as std's commands read them<br/><small>Scenario</small>"]:::held
    n667["Trame's history is read on GitHub<br/><small>Scenario</small>"]:::held
    n668["Trame's history, on GitHub<br/><small>Technical choice</small>"]:::held
    n669["The machines Trame runs on<br/><small>Decision</small>"]:::neutral
    n670["What the machine runs, for Trame<br/><small>Function</small>"]:::unknown
    n671["Trame's page carries its day, and links to its history<br/><small>Architecture decision</small>"]:::held
    n672["Where Trame is, on the machine<br/><small>Technical choice</small>"]:::held
    n673["Where Trame is on GitHub<br/><small>Function</small>"]:::held
    n674["How a version is carried across Trame's repository<br/><small>Function</small>"]:::held
    n675["How Trame's pull requests are opened<br/><small>Function</small>"]:::held
    n676["Trame's settings in the scenarios<br/><small>Technical choice</small>"]:::held
    n677["How Trame's site is made<br/><small>Function</small>"]:::held
    n678["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n679["trame plan runs in the engine<br/><small>Check</small>"]:::unknown
    n680["The workflow that publishes on npm installs nothing besides<br/><small>Removal</small>"]:::neutral
    n681["The pull requests' workflow installs nothing besides<br/><small>Removal</small>"]:::neutral
    n682["The repository brought onto npm by one command<br/><small>Architecture decision</small>"]:::unknown
    n683["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n684["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n685["What a project of Trame's repository reads<br/><small>Function</small>"]:::held
    n686["What a project reads, as the repository says<br/><small>Technical choice</small>"]:::held
    n687["What a project reads is said once<br/><small>Architecture decision</small>"]:::held
    n688["Read the repository's settings<br/><small>Entry point</small>"]:::held
    n689["The repository's projects<br/><small>Decision</small>"]:::neutral
    n690["C7: libs/access is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n691["C4: libs/signatures is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n692["Trame in public: libs/npm is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n693["Trame reads Poselia: its scenarios compile it<br/><small>Amendment</small>"]:::neutral
    n694["Trame reads the application of its scenarios, its own<br/><small>Amendment</small>"]:::neutral
    n695["The repository is read from GitHub<br/><small>Check</small>"]:::unknown
    n696["The repository left by hand, in the scenario<br/><small>Decision</small>"]:::neutral
    n697["The repository as decided<br/><small>Shipment</small>"]:::unknown
    n698["The repository's work on a machine<br/><small>Technical choice</small>"]:::unknown
    n699["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n700["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n701["The SDLC on the machine<br/><small>Technical choice</small>"]:::unknown
    n702["What the programs of Trame's SDLC say<br/><small>Message catalog</small>"]:::neutral
    n703["How the repository is set<br/><small>Policy</small>"]:::neutral
    n704["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
    n705["The repository's site<br/><small>Artefact</small>"]:::unknown
    n706["The way of the site<br/><small>Policy</small>"]:::neutral
    n707["The site Trame takes from std<br/><small>Technical choice</small>"]:::held
    n708["When the site is made on GitHub<br/><small>Decision</small>"]:::neutral
    n709["C7: libs/access is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n710["C4: libs/signatures is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n711["The site on GitHub Pages<br/><small>Shipment</small>"]:::unknown
    n712["What the repository's site holds<br/><small>Decision</small>"]:::neutral
    n713["The site's workflow<br/><small>Artefact</small>"]:::held
    n714["What it states, published<br/><small>Obligation</small>"]:::neutral
    n715["The engine<br/><small>Artefact</small>"]:::unknown
    n716["The engine on npm<br/><small>Architecture decision</small>"]:::unknown
    n717["Trame's repository<br/><small>Decision</small>"]:::neutral
    n718["Trame's SDLC<br/><small>Component</small>"]:::neutral
    n719["What the machine must also have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph shipping["Trame · Shipping"]
    n720["Every way, checked<br/><small>Technical choice</small>"]:::held
    n721["The key git signs with<br/><small>Technical choice</small>"]:::held
    n722["A measure recorded<br/><small>Function</small>"]:::held
    n723["Where measures are kept<br/><small>Decision</small>"]:::neutral
    n724["No key, in the scenarios<br/><small>Technical choice</small>"]:::held
    n725["Our keys, read on GitHub<br/><small>Technical choice</small>"]:::unknown
    n726["Trame's ways of sealing<br/><small>Technical choice</small>"]:::held
    n727["The fingerprint of a program<br/><small>Decision</small>"]:::neutral
    n728["Who a program is given<br/><small>Function</small>"]:::held
    n729["Evidence of the SDLC<br/><small>Function</small>"]:::held
    n730["The ways of sealing, in the scenarios<br/><small>Technical choice</small>"]:::held
    n731["The plan of a run elsewhere<br/><small>Function</small>"]:::held
    n732["Ship only what holds<br/><small>Requirement</small>"]:::held
    n733["Criteria of shipping only what holds<br/><small>Acceptance criteria</small>"]:::held
    n734["Where the SDLC's evidence is kept<br/><small>Decision</small>"]:::neutral
  end
  subgraph standards["Trame · Standards"]
    n735["The inspector protocol<br/><small>Standard</small>"]:::neutral
    n736["Source maps<br/><small>Standard</small>"]:::neutral
    n737["tree-sitter API<br/><small>Standard</small>"]:::neutral
    n738["TypeScript compiler API<br/><small>Standard</small>"]:::neutral
  end
  subgraph syntax["Trame · Syntax"]
    n739["What the engine's analyses answer<br/><small>Decision</small>"]:::neutral
    n740["What a check answered by a query reads<br/><small>Decision</small>"]:::neutral
    n741["Checks of a body<br/><small>Function</small>"]:::held
    n742["Captures<br/><small>Standard</small>"]:::neutral
    n743["Categories of literals<br/><small>Decision</small>"]:::neutral
    n744["How a literal is shown<br/><small>Decision</small>"]:::neutral
    n745["Roles of a literal<br/><small>Message catalog</small>"]:::neutral
    n746["tree-sitter says what it keeps aside<br/><small>Architecture decision</small>"]:::held
    n747["Every language is read alike, with tree-sitter<br/><small>Architecture decision</small>"]:::held
    n748["std's languages, read by the engine<br/><small>Technical choice</small>"]:::held
    n749["Syntax reader<br/><small>Function</small>"]:::held
  end
  subgraph terraform["Trame · Terraform"]
    n750["Attribute<br/><small>Syntax element</small>"]:::held
    n751["Comment<br/><small>Syntax element</small>"]:::held
    n752["Text<br/><small>Syntax element</small>"]:::held
    n753["HCL<br/><small>Standard</small>"]:::neutral
    n754["Value<br/><small>Syntax element</small>"]:::held
    n755["Module call<br/><small>Syntax element</small>"]:::held
    n756["Terraform<br/><small>Language</small>"]:::held
    n757["Checks of a Terraform module<br/><small>Function</small>"]:::held
    n758["What Terraform's resources may do<br/><small>Decision</small>"]:::neutral
    n759["Terraform modules<br/><small>Standard</small>"]:::neutral
    n760["Terraform's types<br/><small>Standard</small>"]:::neutral
    n761["Terraform writer<br/><small>Function</small>"]:::held
  end
  subgraph typescript["Trame · TypeScript"]
    n762["Names of a program<br/><small>Decision</small>"]:::neutral
    n763["TypeScript writer<br/><small>Function</small>"]:::held
  end
  n32 -->|Deployed in| n13
  n32 -->|Deployed in| n31
  n32 -->|Depends on| n5
  n36 -->|Serves| n404
  n36 -->|Depends on| n45
  n36 -->|Depends on| n38
  n36 -->|Depends on| n40
  n39 -->|Serves| n404
  n39 -->|Applied by| n40
  n39 -->|Applied by| n36
  n41 -->|Serves| n404
  n41 -->|Applied by| n37
  n41 -->|Applied by| n45
  n41 -->|Applied by| n38
  n41 -->|Applied by| n36
  n42 -->|Serves| n396
  n42 -->|Depends on| n43
  n46 -->|Serves| n396
  n46 -->|Applied by| n47
  n47 -->|In| n1
  n47 -->|Serves| n397
  n48 -->|Verifies| n127
  n48 -->|Verifies| n112
  n48 -->|In| n31
  n48 -->|Depends on| n127
  n48 -->|Depends on| n35
  n48 -->|Depends on| n20
  n48 -->|Depends on| n18
  n48 -->|Depends on| n146
  n48 -->|Depends on| n734
  n48 -->|Depends on| n49
  n48 -->|Depends on| n150
  n48 -->|Depends on| n253
  n50 -->|Verifies| n102
  n50 -->|Verifies| n180
  n50 -->|In| n31
  n50 -->|Depends on| n102
  n50 -->|Depends on| n21
  n50 -->|Depends on| n35
  n50 -->|Depends on| n30
  n50 -->|Depends on| n20
  n50 -->|Depends on| n18
  n50 -->|Depends on| n146
  n50 -->|Depends on| n6
  n50 -->|Depends on| n8
  n50 -->|Depends on| n150
  n50 -->|Depends on| n242
  n50 -->|Depends on| n51
  n50 -->|Depends on| n253
  n52 -->|Verifies| n102
  n52 -->|In| n31
  n52 -->|Depends on| n102
  n52 -->|Depends on| n21
  n52 -->|Depends on| n35
  n52 -->|Depends on| n30
  n52 -->|Depends on| n20
  n52 -->|Depends on| n18
  n52 -->|Depends on| n146
  n52 -->|Depends on| n6
  n52 -->|Depends on| n8
  n52 -->|Depends on| n150
  n52 -->|Depends on| n242
  n52 -->|Depends on| n51
  n52 -->|Depends on| n210
  n52 -->|Depends on| n243
  n52 -->|Depends on| n253
  n55 -->|Verifies| n749
  n55 -->|Verifies| n741
  n55 -->|Verifies| n351
  n55 -->|In| n31
  n55 -->|Depends on| n749
  n55 -->|Depends on| n741
  n55 -->|Depends on| n56
  n55 -->|Depends on| n246
  n55 -->|Depends on| n253
  n58 -->|Verifies| n312
  n58 -->|Verifies| n311
  n58 -->|In| n31
  n58 -->|Depends on| n5
  n58 -->|Depends on| n30
  n58 -->|Depends on| n150
  n58 -->|Depends on| n100
  n58 -->|Depends on| n252
  n58 -->|Depends on| n144
  n58 -->|Depends on| n253
  n59 -->|Verifies| n105
  n59 -->|Verifies| n106
  n59 -->|Verifies| n174
  n59 -->|Verifies| n763
  n59 -->|Verifies| n761
  n59 -->|Verifies| n214
  n59 -->|Verifies| n339
  n59 -->|In| n31
  n59 -->|Depends on| n105
  n59 -->|Depends on| n35
  n59 -->|Depends on| n30
  n59 -->|Depends on| n150
  n59 -->|Depends on| n146
  n59 -->|Depends on| n54
  n59 -->|Depends on| n141
  n59 -->|Depends on| n243
  n59 -->|Depends on| n253
  n60 -->|Verifies| n132
  n60 -->|In| n31
  n60 -->|Depends on| n132
  n60 -->|Depends on| n21
  n60 -->|Depends on| n35
  n60 -->|Depends on| n150
  n60 -->|Depends on| n54
  n60 -->|Depends on| n91
  n60 -->|Depends on| n253
  n61 -->|Verifies| n126
  n61 -->|In| n31
  n61 -->|Depends on| n126
  n61 -->|Depends on| n35
  n61 -->|Depends on| n30
  n61 -->|Depends on| n20
  n61 -->|Depends on| n18
  n61 -->|Depends on| n146
  n61 -->|Depends on| n150
  n61 -->|Depends on| n243
  n61 -->|Depends on| n253
  n62 -->|Verifies| n110
  n62 -->|Verifies| n197
  n62 -->|Verifies| n335
  n62 -->|Verifies| n157
  n62 -->|Verifies| n158
  n62 -->|Verifies| n162
  n62 -->|Verifies| n169
  n62 -->|Verifies| n164
  n62 -->|Verifies| n166
  n62 -->|Verifies| n167
  n62 -->|Verifies| n168
  n62 -->|Verifies| n165
  n62 -->|Verifies| n163
  n62 -->|In| n31
  n62 -->|Depends on| n110
  n62 -->|Depends on| n21
  n62 -->|Depends on| n30
  n62 -->|Depends on| n159
  n62 -->|Depends on| n150
  n62 -->|Depends on| n243
  n62 -->|Depends on| n253
  n63 -->|Verifies| n122
  n63 -->|Verifies| n194
  n63 -->|Verifies| n178
  n63 -->|Verifies| n205
  n63 -->|In| n31
  n63 -->|Depends on| n122
  n63 -->|Depends on| n150
  n63 -->|Depends on| n146
  n63 -->|Depends on| n253
  n64 -->|Verifies| n111
  n64 -->|Verifies| n729
  n64 -->|In| n31
  n64 -->|Depends on| n111
  n64 -->|Depends on| n729
  n64 -->|Depends on| n8
  n64 -->|Depends on| n20
  n64 -->|Depends on| n18
  n64 -->|Depends on| n146
  n64 -->|Depends on| n3
  n64 -->|Depends on| n49
  n64 -->|Depends on| n86
  n64 -->|Depends on| n253
  n65 -->|Verifies| n127
  n65 -->|Verifies| n112
  n65 -->|In| n31
  n65 -->|Depends on| n127
  n65 -->|Depends on| n35
  n65 -->|Depends on| n20
  n65 -->|Depends on| n18
  n65 -->|Depends on| n146
  n65 -->|Depends on| n734
  n65 -->|Depends on| n86
  n65 -->|Depends on| n150
  n65 -->|Depends on| n253
  n66 -->|Verifies| n114
  n66 -->|In| n31
  n66 -->|Depends on| n114
  n66 -->|Depends on| n90
  n66 -->|Depends on| n253
  n67 -->|Verifies| n115
  n67 -->|In| n31
  n67 -->|Depends on| n115
  n67 -->|Depends on| n35
  n67 -->|Depends on| n150
  n67 -->|Depends on| n253
  n68 -->|Verifies| n176
  n68 -->|Verifies| n196
  n68 -->|In| n31
  n68 -->|Depends on| n176
  n68 -->|Depends on| n21
  n68 -->|Depends on| n20
  n68 -->|Depends on| n3
  n68 -->|Depends on| n94
  n68 -->|Depends on| n86
  n68 -->|Depends on| n729
  n68 -->|Depends on| n8
  n68 -->|Depends on| n253
  n69 -->|Verifies| n135
  n69 -->|In| n31
  n69 -->|Depends on| n135
  n69 -->|Depends on| n176
  n69 -->|Depends on| n204
  n69 -->|Depends on| n20
  n69 -->|Depends on| n30
  n69 -->|Depends on| n150
  n69 -->|Depends on| n243
  n69 -->|Depends on| n253
  n70 -->|Verifies| n108
  n70 -->|Verifies| n124
  n70 -->|Verifies| n116
  n70 -->|In| n31
  n70 -->|Depends on| n108
  n70 -->|Depends on| n116
  n70 -->|Depends on| n21
  n70 -->|Depends on| n30
  n70 -->|Depends on| n150
  n70 -->|Depends on| n86
  n70 -->|Depends on| n253
  n71 -->|Verifies| n130
  n71 -->|Verifies| n212
  n71 -->|Verifies| n305
  n71 -->|In| n31
  n71 -->|Depends on| n130
  n71 -->|Depends on| n21
  n71 -->|Depends on| n35
  n71 -->|Depends on| n30
  n71 -->|Depends on| n20
  n71 -->|Depends on| n18
  n71 -->|Depends on| n146
  n71 -->|Depends on| n94
  n71 -->|Depends on| n86
  n71 -->|Depends on| n150
  n71 -->|Depends on| n253
  n71 -->|Depends on| n734
  n72 -->|Verifies| n137
  n72 -->|Verifies| n327
  n72 -->|Verifies| n304
  n72 -->|Verifies| n320
  n72 -->|In| n31
  n72 -->|Depends on| n137
  n72 -->|Depends on| n21
  n72 -->|Depends on| n35
  n72 -->|Depends on| n6
  n72 -->|Depends on| n20
  n72 -->|Depends on| n18
  n72 -->|Depends on| n146
  n72 -->|Depends on| n94
  n72 -->|Depends on| n86
  n72 -->|Depends on| n150
  n72 -->|Depends on| n253
  n72 -->|Depends on| n145
  n72 -->|Depends on| n8
  n73 -->|Verifies| n120
  n73 -->|Verifies| n122
  n73 -->|Verifies| n183
  n73 -->|Verifies| n199
  n73 -->|Verifies| n722
  n73 -->|Verifies| n123
  n73 -->|Verifies| n176
  n73 -->|In| n31
  n73 -->|Depends on| n120
  n73 -->|Depends on| n122
  n73 -->|Depends on| n123
  n73 -->|Depends on| n0
  n73 -->|Depends on| n30
  n73 -->|Depends on| n21
  n73 -->|Depends on| n8
  n73 -->|Depends on| n6
  n73 -->|Depends on| n18
  n73 -->|Depends on| n146
  n73 -->|Depends on| n723
  n73 -->|Depends on| n150
  n73 -->|Depends on| n74
  n73 -->|Depends on| n253
  n75 -->|Verifies| n107
  n75 -->|Verifies| n321
  n75 -->|In| n31
  n75 -->|Depends on| n107
  n75 -->|Depends on| n21
  n75 -->|Depends on| n35
  n75 -->|Depends on| n30
  n75 -->|Depends on| n94
  n75 -->|Depends on| n150
  n75 -->|Depends on| n253
  n75 -->|Depends on| n270
  n76 -->|Verifies| n118
  n76 -->|Verifies| n192
  n76 -->|Verifies| n320
  n76 -->|Verifies| n685
  n76 -->|In| n31
  n76 -->|Depends on| n118
  n76 -->|Depends on| n192
  n76 -->|Depends on| n7
  n76 -->|Depends on| n6
  n76 -->|Depends on| n18
  n76 -->|Depends on| n20
  n76 -->|Depends on| n30
  n76 -->|Depends on| n142
  n76 -->|Depends on| n243
  n76 -->|Depends on| n253
  n77 -->|Verifies| n136
  n77 -->|Verifies| n327
  n77 -->|Verifies| n304
  n77 -->|In| n31
  n77 -->|Depends on| n136
  n77 -->|Depends on| n21
  n77 -->|Depends on| n35
  n77 -->|Depends on| n20
  n77 -->|Depends on| n18
  n77 -->|Depends on| n146
  n77 -->|Depends on| n94
  n77 -->|Depends on| n150
  n77 -->|Depends on| n253
  n78 -->|Verifies| n125
  n78 -->|In| n31
  n78 -->|Depends on| n125
  n78 -->|Depends on| n122
  n78 -->|Depends on| n150
  n78 -->|Depends on| n253
  n79 -->|Verifies| n109
  n79 -->|Verifies| n156
  n79 -->|In| n31
  n79 -->|Depends on| n109
  n79 -->|Depends on| n21
  n79 -->|Depends on| n35
  n79 -->|Depends on| n94
  n79 -->|Depends on| n86
  n79 -->|Depends on| n150
  n79 -->|Depends on| n253
  n80 -->|Verifies| n176
  n80 -->|In| n31
  n80 -->|Depends on| n176
  n80 -->|Depends on| n21
  n80 -->|Depends on| n20
  n80 -->|Depends on| n3
  n80 -->|Depends on| n94
  n80 -->|Depends on| n57
  n80 -->|Depends on| n253
  n81 -->|Verifies| n126
  n81 -->|Verifies| n190
  n81 -->|Verifies| n176
  n81 -->|In| n31
  n81 -->|Depends on| n126
  n81 -->|Depends on| n21
  n81 -->|Depends on| n35
  n81 -->|Depends on| n20
  n81 -->|Depends on| n18
  n81 -->|Depends on| n146
  n81 -->|Depends on| n150
  n81 -->|Depends on| n94
  n81 -->|Depends on| n57
  n81 -->|Depends on| n253
  n83 -->|Verifies| n728
  n83 -->|In| n31
  n83 -->|Depends on| n728
  n83 -->|Depends on| n82
  n83 -->|Depends on| n150
  n83 -->|Depends on| n253
  n84 -->|Verifies| n108
  n84 -->|Verifies| n124
  n84 -->|Verifies| n116
  n84 -->|Verifies| n131
  n84 -->|In| n31
  n84 -->|Depends on| n108
  n84 -->|Depends on| n116
  n84 -->|Depends on| n124
  n84 -->|Depends on| n122
  n84 -->|Depends on| n21
  n84 -->|Depends on| n30
  n84 -->|Depends on| n150
  n84 -->|Depends on| n86
  n84 -->|Depends on| n243
  n84 -->|Depends on| n253
  n85 -->|Verifies| n117
  n85 -->|Verifies| n101
  n85 -->|Verifies| n134
  n85 -->|In| n31
  n85 -->|Depends on| n117
  n85 -->|Depends on| n21
  n85 -->|Depends on| n35
  n85 -->|Depends on| n20
  n85 -->|Depends on| n18
  n85 -->|Depends on| n148
  n85 -->|Depends on| n86
  n85 -->|Depends on| n150
  n85 -->|Depends on| n253
  n85 -->|Depends on| n153
  n85 -->|Depends on| n146
  n87 -->|Verifies| n117
  n87 -->|Verifies| n128
  n87 -->|Verifies| n134
  n87 -->|In| n31
  n87 -->|Depends on| n117
  n87 -->|Depends on| n21
  n87 -->|Depends on| n35
  n87 -->|Depends on| n20
  n87 -->|Depends on| n18
  n87 -->|Depends on| n146
  n87 -->|Depends on| n94
  n87 -->|Depends on| n86
  n87 -->|Depends on| n148
  n87 -->|Depends on| n210
  n87 -->|Depends on| n150
  n87 -->|Depends on| n253
  n87 -->|Depends on| n145
  n87 -->|Depends on| n153
  n88 -->|Verifies| n126
  n88 -->|Verifies| n190
  n88 -->|In| n31
  n88 -->|Depends on| n126
  n88 -->|Depends on| n8
  n88 -->|Depends on| n6
  n88 -->|Depends on| n30
  n88 -->|Depends on| n20
  n88 -->|Depends on| n18
  n88 -->|Depends on| n146
  n88 -->|Depends on| n150
  n88 -->|Depends on| n198
  n88 -->|Depends on| n53
  n88 -->|Depends on| n251
  n88 -->|Depends on| n253
  n89 -->|Verifies| n129
  n89 -->|Verifies| n305
  n89 -->|In| n31
  n89 -->|Depends on| n129
  n89 -->|Depends on| n21
  n89 -->|Depends on| n35
  n89 -->|Depends on| n150
  n89 -->|Depends on| n253
  n89 -->|Depends on| n145
  n89 -->|Depends on| n86
  n92 -->|Amends| n94
  n93 -->|Amends| n86
  n95 -->|Verifies| n133
  n95 -->|Verifies| n127
  n95 -->|Verifies| n112
  n95 -->|Verifies| n729
  n95 -->|Verifies| n113
  n95 -->|Verifies| n200
  n95 -->|Verifies| n731
  n95 -->|Verifies| n313
  n95 -->|Verifies| n180
  n95 -->|In| n31
  n95 -->|Depends on| n133
  n95 -->|Depends on| n127
  n95 -->|Depends on| n21
  n95 -->|Depends on| n35
  n95 -->|Depends on| n30
  n95 -->|Depends on| n20
  n95 -->|Depends on| n18
  n95 -->|Depends on| n7
  n95 -->|Depends on| n8
  n95 -->|Depends on| n176
  n95 -->|Depends on| n3
  n95 -->|Depends on| n244
  n95 -->|Depends on| n146
  n95 -->|Depends on| n734
  n95 -->|Depends on| n94
  n95 -->|Depends on| n86
  n95 -->|Depends on| n150
  n95 -->|Depends on| n253
  n96 -->|Verifies| n133
  n96 -->|Verifies| n200
  n96 -->|In| n31
  n96 -->|Depends on| n133
  n96 -->|Depends on| n21
  n96 -->|Depends on| n30
  n96 -->|Depends on| n20
  n96 -->|Depends on| n18
  n96 -->|Depends on| n7
  n96 -->|Depends on| n8
  n96 -->|Depends on| n176
  n96 -->|Depends on| n3
  n96 -->|Depends on| n200
  n96 -->|Depends on| n243
  n96 -->|Depends on| n146
  n96 -->|Depends on| n734
  n96 -->|Depends on| n94
  n96 -->|Depends on| n86
  n96 -->|Depends on| n150
  n96 -->|Depends on| n253
  n97 -->|Verifies| n757
  n97 -->|In| n31
  n97 -->|Depends on| n749
  n97 -->|Depends on| n756
  n97 -->|Depends on| n757
  n97 -->|Depends on| n98
  n97 -->|Depends on| n253
  n99 -->|Verifies| n103
  n99 -->|Verifies| n104
  n99 -->|Verifies| n302
  n99 -->|In| n31
  n99 -->|Depends on| n103
  n99 -->|Depends on| n35
  n99 -->|Depends on| n20
  n99 -->|Depends on| n18
  n99 -->|Depends on| n150
  n99 -->|Depends on| n53
  n99 -->|Depends on| n253
  n101 -->|Serves| n396
  n101 -->|Depends on| n206
  n101 -->|Depends on| n243
  n102 -->|Serves| n396
  n102 -->|Part of| n32
  n102 -->|Depends on| n122
  n102 -->|Depends on| n180
  n102 -->|Depends on| n150
  n102 -->|Depends on| n146
  n102 -->|Depends on| n209
  n102 -->|Depends on| n207
  n102 -->|Depends on| n299
  n102 -->|Depends on| n341
  n102 -->|Depends on| n151
  n102 -->|Depends on| n22
  n102 -->|Depends on| n7
  n102 -->|Depends on| n6
  n102 -->|Depends on| n8
  n102 -->|Depends on| n18
  n102 -->|Depends on| n9
  n102 -->|Depends on| n181
  n102 -->|Depends on| n29
  n102 -->|Depends on| n243
  n102 -->|Depends on| n242
  n102 -->|Depends on| n210
  n102 -->|Depends on| n211
  n102 -->|Depends on| n213
  n102 -->|Depends on| n212
  n102 -->|Depends on| n3
  n102 -->|Depends on| n196
  n102 -->|Depends on| n145
  n102 -->|Depends on| n214
  n102 -->|Depends on| n148
  n103 -->|Serves| n403
  n103 -->|Part of| n32
  n103 -->|Depends on| n122
  n103 -->|Depends on| n104
  n103 -->|Depends on| n0
  n103 -->|Depends on| n29
  n103 -->|Depends on| n243
  n104 -->|Serves| n403
  n104 -->|Depends on| n122
  n104 -->|Depends on| n191
  n104 -->|Depends on| n19
  n104 -->|Depends on| n198
  n104 -->|Depends on| n196
  n104 -->|Depends on| n146
  n104 -->|Depends on| n18
  n104 -->|Depends on| n243
  n104 -->|Depends on| n138
  n105 -->|Serves| n396
  n105 -->|Part of| n32
  n105 -->|Depends on| n122
  n105 -->|Depends on| n106
  n105 -->|Depends on| n8
  n105 -->|Depends on| n18
  n105 -->|Depends on| n29
  n105 -->|Depends on| n243
  n106 -->|Serves| n396
  n106 -->|Depends on| n122
  n106 -->|Depends on| n174
  n106 -->|Depends on| n243
  n107 -->|Serves| n403
  n107 -->|Part of| n32
  n107 -->|Depends on| n122
  n107 -->|Depends on| n17
  n107 -->|Depends on| n270
  n107 -->|Depends on| n146
  n107 -->|Depends on| n6
  n107 -->|Depends on| n8
  n107 -->|Depends on| n18
  n107 -->|Depends on| n278
  n107 -->|Depends on| n29
  n107 -->|Depends on| n243
  n108 -->|Serves| n396
  n108 -->|Part of| n32
  n108 -->|Depends on| n150
  n108 -->|Depends on| n122
  n108 -->|Depends on| n131
  n108 -->|Depends on| n176
  n108 -->|Depends on| n204
  n108 -->|Depends on| n106
  n108 -->|Depends on| n124
  n108 -->|Depends on| n8
  n108 -->|Depends on| n18
  n108 -->|Depends on| n20
  n108 -->|Depends on| n29
  n108 -->|Depends on| n243
  n108 -->|Depends on| n0
  n108 -->|Depends on| n125
  n108 -->|Depends on| n123
  n109 -->|Serves| n396
  n109 -->|Part of| n32
  n109 -->|Depends on| n122
  n109 -->|Depends on| n174
  n109 -->|Depends on| n106
  n109 -->|Depends on| n2
  n109 -->|Depends on| n156
  n109 -->|Depends on| n281
  n109 -->|Depends on| n155
  n109 -->|Depends on| n6
  n109 -->|Depends on| n8
  n109 -->|Depends on| n18
  n109 -->|Depends on| n29
  n109 -->|Depends on| n243
  n110 -->|Serves| n396
  n110 -->|Part of| n32
  n110 -->|Depends on| n122
  n110 -->|Depends on| n160
  n110 -->|Depends on| n29
  n110 -->|Depends on| n243
  n110 -->|Depends on| n101
  n111 -->|Serves| n732
  n111 -->|Depends on| n729
  n111 -->|Depends on| n6
  n111 -->|Depends on| n18
  n111 -->|Depends on| n243
  n112 -->|Serves| n732
  n112 -->|Depends on| n150
  n112 -->|Depends on| n729
  n112 -->|Depends on| n243
  n113 -->|Serves| n396
  n113 -->|Depends on| n101
  n113 -->|Depends on| n243
  n114 -->|Serves| n396
  n114 -->|Depends on| n34
  n115 -->|Serves| n396
  n115 -->|Part of| n32
  n115 -->|Depends on| n122
  n115 -->|Depends on| n114
  n115 -->|Depends on| n6
  n115 -->|Depends on| n8
  n115 -->|Depends on| n18
  n115 -->|Depends on| n29
  n115 -->|Depends on| n150
  n115 -->|Depends on| n243
  n116 -->|Serves| n396
  n116 -->|Part of| n32
  n116 -->|Depends on| n122
  n116 -->|Depends on| n124
  n116 -->|Depends on| n204
  n116 -->|Depends on| n29
  n116 -->|Depends on| n243
  n117 -->|Serves| n403
  n117 -->|Part of| n32
  n117 -->|Depends on| n122
  n117 -->|Depends on| n146
  n117 -->|Depends on| n196
  n117 -->|Depends on| n19
  n117 -->|Depends on| n148
  n117 -->|Depends on| n210
  n117 -->|Depends on| n6
  n117 -->|Depends on| n8
  n117 -->|Depends on| n18
  n117 -->|Depends on| n29
  n117 -->|Depends on| n243
  n117 -->|Depends on| n20
  n117 -->|Depends on| n150
  n117 -->|Depends on| n128
  n117 -->|Depends on| n145
  n117 -->|Depends on| n101
  n117 -->|Depends on| n124
  n117 -->|Depends on| n134
  n117 -->|Depends on| n180
  n118 -->|Serves| n403
  n118 -->|Part of| n32
  n118 -->|Depends on| n122
  n118 -->|Depends on| n192
  n118 -->|Depends on| n16
  n118 -->|Depends on| n6
  n118 -->|Depends on| n18
  n118 -->|Depends on| n29
  n118 -->|Depends on| n243
  n119 -->|Serves| n403
  n119 -->|Applied by| n192
  n119 -->|Applied by| n118
  n120 -->|Serves| n396
  n120 -->|Part of| n32
  n120 -->|Depends on| n122
  n120 -->|Depends on| n4
  n120 -->|Depends on| n29
  n121 -->|Serves| n404
  n121 -->|Applied by| n120
  n121 -->|Applied by| n183
  n121 -->|Applied by| n722
  n121 -->|Applied by| n723
  n122 -->|Serves| n396
  n122 -->|Depends on| n150
  n122 -->|Depends on| n176
  n122 -->|Depends on| n175
  n122 -->|Depends on| n188
  n122 -->|Depends on| n204
  n122 -->|Depends on| n190
  n122 -->|Depends on| n29
  n122 -->|Depends on| n20
  n122 -->|Depends on| n3
  n122 -->|Depends on| n401
  n122 -->|Depends on| n243
  n122 -->|Depends on| n146
  n122 -->|Depends on| n198
  n122 -->|Depends on| n124
  n122 -->|Depends on| n144
  n122 -->|Depends on| n191
  n122 -->|Depends on| n18
  n122 -->|Depends on| n6
  n122 -->|Depends on| n749
  n122 -->|Depends on| n194
  n122 -->|Depends on| n178
  n122 -->|Depends on| n183
  n122 -->|Depends on| n205
  n122 -->|Depends on| n196
  n123 -->|Serves| n396
  n123 -->|Depends on| n104
  n123 -->|Depends on| n112
  n123 -->|Depends on| n111
  n123 -->|Depends on| n729
  n123 -->|Depends on| n722
  n123 -->|Depends on| n113
  n123 -->|Depends on| n18
  n124 -->|Serves| n396
  n124 -->|Depends on| n206
  n124 -->|Depends on| n243
  n125 -->|Serves| n396
  n125 -->|Depends on| n283
  n125 -->|Depends on| n106
  n125 -->|Depends on| n174
  n125 -->|Depends on| n2
  n125 -->|Depends on| n156
  n125 -->|Depends on| n281
  n125 -->|Depends on| n18
  n125 -->|Depends on| n243
  n126 -->|Serves| n403
  n126 -->|Part of| n32
  n126 -->|Depends on| n122
  n126 -->|Depends on| n190
  n126 -->|Depends on| n8
  n126 -->|Depends on| n29
  n126 -->|Depends on| n243
  n127 -->|Serves| n732
  n127 -->|Part of| n32
  n127 -->|Depends on| n150
  n127 -->|Depends on| n122
  n127 -->|Depends on| n112
  n127 -->|Depends on| n729
  n127 -->|Depends on| n113
  n127 -->|Depends on| n8
  n127 -->|Depends on| n18
  n127 -->|Depends on| n29
  n127 -->|Depends on| n243
  n128 -->|Serves| n403
  n129 -->|Serves| n403
  n129 -->|Part of| n32
  n129 -->|Depends on| n122
  n129 -->|Depends on| n146
  n129 -->|Depends on| n196
  n129 -->|Depends on| n145
  n129 -->|Depends on| n6
  n129 -->|Depends on| n7
  n129 -->|Depends on| n18
  n129 -->|Depends on| n29
  n129 -->|Depends on| n243
  n130 -->|Serves| n403
  n130 -->|Part of| n32
  n130 -->|Depends on| n122
  n130 -->|Depends on| n146
  n130 -->|Depends on| n196
  n130 -->|Depends on| n191
  n130 -->|Depends on| n240
  n130 -->|Depends on| n239
  n130 -->|Depends on| n213
  n130 -->|Depends on| n212
  n130 -->|Depends on| n6
  n130 -->|Depends on| n8
  n130 -->|Depends on| n7
  n130 -->|Depends on| n18
  n130 -->|Depends on| n9
  n130 -->|Depends on| n181
  n130 -->|Depends on| n3
  n130 -->|Depends on| n29
  n130 -->|Depends on| n243
  n130 -->|Depends on| n242
  n130 -->|Depends on| n214
  n130 -->|Depends on| n133
  n130 -->|Depends on| n150
  n131 -->|Serves| n396
  n131 -->|Depends on| n122
  n131 -->|Depends on| n204
  n131 -->|Depends on| n29
  n132 -->|Serves| n396
  n132 -->|Part of| n32
  n132 -->|Depends on| n105
  n132 -->|Depends on| n20
  n133 -->|Serves| n732
  n133 -->|Part of| n32
  n133 -->|Depends on| n150
  n133 -->|Depends on| n122
  n133 -->|Depends on| n109
  n133 -->|Depends on| n174
  n133 -->|Depends on| n106
  n133 -->|Depends on| n729
  n133 -->|Depends on| n113
  n133 -->|Depends on| n731
  n133 -->|Depends on| n732
  n133 -->|Depends on| n2
  n133 -->|Depends on| n156
  n133 -->|Depends on| n727
  n133 -->|Depends on| n20
  n133 -->|Depends on| n124
  n133 -->|Depends on| n6
  n133 -->|Depends on| n8
  n133 -->|Depends on| n18
  n133 -->|Depends on| n29
  n133 -->|Depends on| n180
  n133 -->|Depends on| n243
  n133 -->|Depends on| n125
  n133 -->|Depends on| n749
  n133 -->|Depends on| n728
  n133 -->|Depends on| n123
  n133 -->|Depends on| n0
  n134 -->|Serves| n403
  n134 -->|Depends on| n153
  n134 -->|Depends on| n148
  n134 -->|Depends on| n146
  n134 -->|Depends on| n196
  n134 -->|Depends on| n128
  n134 -->|Depends on| n6
  n134 -->|Depends on| n18
  n134 -->|Depends on| n243
  n135 -->|Serves| n396
  n135 -->|Part of| n32
  n135 -->|Depends on| n122
  n135 -->|Depends on| n176
  n135 -->|Depends on| n204
  n135 -->|Depends on| n188
  n135 -->|Depends on| n29
  n135 -->|Depends on| n243
  n136 -->|Serves| n403
  n136 -->|Part of| n32
  n136 -->|Depends on| n122
  n136 -->|Depends on| n6
  n136 -->|Depends on| n8
  n136 -->|Depends on| n18
  n136 -->|Depends on| n278
  n136 -->|Depends on| n20
  n136 -->|Depends on| n150
  n136 -->|Depends on| n29
  n136 -->|Depends on| n243
  n137 -->|Serves| n403
  n137 -->|Part of| n32
  n137 -->|Depends on| n122
  n137 -->|Depends on| n146
  n137 -->|Depends on| n196
  n137 -->|Depends on| n6
  n137 -->|Depends on| n8
  n137 -->|Depends on| n145
  n137 -->|Depends on| n19
  n137 -->|Depends on| n210
  n137 -->|Depends on| n18
  n137 -->|Depends on| n16
  n137 -->|Depends on| n269
  n137 -->|Depends on| n29
  n137 -->|Depends on| n243
  n137 -->|Depends on| n20
  n137 -->|Depends on| n150
  n137 -->|Depends on| n203
  n143 -->|Amends| n144
  n156 -->|Serves| n396
  n156 -->|Depends on| n14
  n156 -->|Depends on| n154
  n157 -->|Serves| n396
  n157 -->|Depends on| n243
  n158 -->|Implements| n160
  n158 -->|Depends on| n3
  n158 -->|Depends on| n157
  n158 -->|Depends on| n243
  n161 -->|Chooses| n158
  n161 -->|Chooses| n162
  n161 -->|Chooses| n169
  n161 -->|Chooses| n164
  n161 -->|Chooses| n166
  n161 -->|Chooses| n167
  n161 -->|Chooses| n168
  n161 -->|Chooses| n165
  n161 -->|Chooses| n163
  n161 -->|In| n13
  n161 -->|In| n31
  n162 -->|Implements| n160
  n162 -->|Depends on| n7
  n162 -->|Depends on| n6
  n162 -->|Depends on| n8
  n162 -->|Depends on| n18
  n162 -->|Depends on| n159
  n162 -->|Depends on| n157
  n162 -->|Depends on| n243
  n163 -->|Implements| n160
  n163 -->|Depends on| n7
  n163 -->|Depends on| n6
  n163 -->|Depends on| n8
  n163 -->|Depends on| n16
  n163 -->|Depends on| n146
  n163 -->|Depends on| n18
  n163 -->|Depends on| n157
  n163 -->|Depends on| n243
  n164 -->|Implements| n160
  n164 -->|Depends on| n7
  n164 -->|Depends on| n8
  n164 -->|Depends on| n22
  n164 -->|Depends on| n18
  n164 -->|Depends on| n159
  n164 -->|Depends on| n157
  n164 -->|Depends on| n243
  n165 -->|Implements| n160
  n165 -->|Depends on| n17
  n165 -->|Depends on| n20
  n165 -->|Depends on| n157
  n165 -->|Depends on| n243
  n166 -->|Implements| n160
  n166 -->|Depends on| n7
  n166 -->|Depends on| n8
  n166 -->|Depends on| n11
  n166 -->|Depends on| n18
  n166 -->|Depends on| n159
  n166 -->|Depends on| n157
  n166 -->|Depends on| n243
  n167 -->|Implements| n160
  n167 -->|Depends on| n157
  n167 -->|Depends on| n243
  n168 -->|Implements| n160
  n168 -->|Depends on| n3
  n168 -->|Depends on| n159
  n168 -->|Depends on| n157
  n168 -->|Depends on| n243
  n169 -->|Implements| n160
  n169 -->|Depends on| n7
  n169 -->|Depends on| n8
  n169 -->|Depends on| n20
  n169 -->|Depends on| n18
  n169 -->|Depends on| n159
  n169 -->|Depends on| n157
  n169 -->|Depends on| n243
  n170 -->|In| n13
  n170 -->|In| n27
  n170 -->|In| n31
  n170 -->|In| n1
  n170 -->|Serves| n403
  n172 -->|Serves| n403
  n172 -->|Applied by| n170
  n172 -->|Applied by| n249
  n173 -->|Serves| n403
  n174 -->|Serves| n396
  n174 -->|Depends on| n150
  n174 -->|Depends on| n146
  n174 -->|Depends on| n18
  n174 -->|Depends on| n206
  n174 -->|Depends on| n19
  n174 -->|Depends on| n214
  n174 -->|Depends on| n244
  n174 -->|Depends on| n145
  n175 -->|Serves| n396
  n175 -->|Depends on| n139
  n175 -->|Depends on| n195
  n175 -->|Depends on| n198
  n175 -->|Depends on| n19
  n175 -->|Depends on| n146
  n175 -->|Depends on| n254
  n175 -->|Depends on| n200
  n175 -->|Depends on| n150
  n176 -->|Serves| n396
  n176 -->|Depends on| n146
  n176 -->|Depends on| n401
  n176 -->|Depends on| n177
  n176 -->|Depends on| n198
  n176 -->|Depends on| n195
  n176 -->|Depends on| n14
  n176 -->|Depends on| n6
  n176 -->|Depends on| n18
  n176 -->|Depends on| n201
  n176 -->|Depends on| n196
  n176 -->|Depends on| n185
  n176 -->|Depends on| n206
  n176 -->|Depends on| n214
  n176 -->|Depends on| n19
  n176 -->|Depends on| n244
  n176 -->|Depends on| n182
  n176 -->|Depends on| n180
  n176 -->|Depends on| n11
  n176 -->|Depends on| n186
  n176 -->|Depends on| n740
  n176 -->|Depends on| n739
  n176 -->|Depends on| n742
  n176 -->|Depends on| n36
  n176 -->|Depends on| n37
  n176 -->|Depends on| n4
  n177 -->|Serves| n396
  n178 -->|Serves| n396
  n178 -->|Depends on| n150
  n178 -->|Depends on| n199
  n178 -->|Depends on| n3
  n178 -->|Depends on| n251
  n180 -->|Serves| n396
  n180 -->|Depends on| n146
  n180 -->|Depends on| n209
  n180 -->|Depends on| n196
  n180 -->|Depends on| n6
  n180 -->|Depends on| n18
  n180 -->|Depends on| n9
  n180 -->|Depends on| n181
  n182 -->|Serves| n396
  n183 -->|Serves| n396
  n183 -->|Depends on| n150
  n183 -->|Depends on| n199
  n183 -->|Depends on| n251
  n184 -->|Serves| n396
  n185 -->|Serves| n396
  n185 -->|Depends on| n19
  n185 -->|Depends on| n244
  n185 -->|Depends on| n195
  n185 -->|Depends on| n198
  n185 -->|Depends on| n171
  n185 -->|Depends on| n184
  n185 -->|Depends on| n405
  n185 -->|Depends on| n146
  n185 -->|Depends on| n278
  n185 -->|Depends on| n173
  n185 -->|Depends on| n182
  n186 -->|Serves| n396
  n186 -->|Depends on| n401
  n186 -->|Depends on| n244
  n188 -->|Serves| n396
  n188 -->|Depends on| n10
  n188 -->|Depends on| n214
  n188 -->|Depends on| n147
  n188 -->|Depends on| n146
  n188 -->|Depends on| n398
  n188 -->|Depends on| n395
  n188 -->|Depends on| n184
  n188 -->|Depends on| n399
  n188 -->|Depends on| n400
  n188 -->|Depends on| n198
  n188 -->|Depends on| n6
  n188 -->|Depends on| n18
  n188 -->|Depends on| n196
  n188 -->|Depends on| n185
  n188 -->|Depends on| n19
  n188 -->|Depends on| n145
  n188 -->|Depends on| n250
  n188 -->|Depends on| n222
  n188 -->|Depends on| n216
  n188 -->|Depends on| n218
  n188 -->|Depends on| n226
  n188 -->|Depends on| n235
  n188 -->|Depends on| n232
  n188 -->|Depends on| n230
  n188 -->|Depends on| n220
  n189 -->|Serves| n234
  n189 -->|Applied by| n188
  n189 -->|Applied by| n204
  n190 -->|Serves| n403
  n190 -->|Depends on| n146
  n190 -->|Depends on| n198
  n190 -->|Depends on| n6
  n190 -->|Depends on| n18
  n190 -->|Depends on| n19
  n190 -->|Depends on| n251
  n191 -->|Serves| n403
  n191 -->|Depends on| n195
  n191 -->|Depends on| n19
  n191 -->|Depends on| n251
  n192 -->|Serves| n396
  n192 -->|Depends on| n196
  n192 -->|Depends on| n6
  n192 -->|Depends on| n18
  n192 -->|Depends on| n146
  n192 -->|Depends on| n23
  n194 -->|Serves| n396
  n194 -->|Depends on| n146
  n194 -->|Depends on| n394
  n194 -->|Depends on| n193
  n194 -->|Depends on| n3
  n194 -->|Depends on| n191
  n194 -->|Depends on| n204
  n194 -->|Depends on| n249
  n195 -->|Serves| n396
  n195 -->|Depends on| n738
  n196 -->|Serves| n396
  n196 -->|Depends on| n146
  n196 -->|Depends on| n6
  n196 -->|Depends on| n18
  n196 -->|Depends on| n210
  n196 -->|Depends on| n19
  n196 -->|Depends on| n145
  n197 -->|Serves| n396
  n197 -->|Implements| n11
  n197 -->|Depends on| n6
  n197 -->|Depends on| n18
  n197 -->|Depends on| n9
  n197 -->|Depends on| n187
  n197 -->|Depends on| n26
  n198 -->|Serves| n396
  n198 -->|Depends on| n237
  n199 -->|Serves| n396
  n199 -->|Depends on| n20
  n200 -->|Serves| n396
  n200 -->|Depends on| n243
  n201 -->|Serves| n396
  n201 -->|Depends on| n198
  n201 -->|Depends on| n203
  n201 -->|Depends on| n34
  n201 -->|Depends on| n33
  n201 -->|Depends on| n10
  n201 -->|Depends on| n24
  n201 -->|Depends on| n9
  n201 -->|Depends on| n18
  n201 -->|Depends on| n195
  n201 -->|Depends on| n140
  n201 -->|Depends on| n244
  n201 -->|Depends on| n147
  n201 -->|Depends on| n19
  n202 -->|Serves| n403
  n202 -->|Applied by| n185
  n202 -->|Applied by| n204
  n204 -->|Serves| n396
  n204 -->|Depends on| n214
  n204 -->|Depends on| n139
  n204 -->|Depends on| n152
  n204 -->|Depends on| n146
  n204 -->|Depends on| n14
  n204 -->|Depends on| n6
  n204 -->|Depends on| n18
  n204 -->|Depends on| n19
  n204 -->|Depends on| n196
  n204 -->|Depends on| n251
  n204 -->|Depends on| n254
  n204 -->|Depends on| n224
  n204 -->|Depends on| n216
  n204 -->|Depends on| n232
  n204 -->|Depends on| n228
  n205 -->|Serves| n396
  n205 -->|Depends on| n6
  n205 -->|Depends on| n18
  n205 -->|Depends on| n146
  n205 -->|Depends on| n196
  n205 -->|Depends on| n179
  n206 -->|Serves| n396
  n206 -->|Depends on| n149
  n206 -->|Depends on| n146
  n206 -->|Depends on| n18
  n206 -->|Depends on| n19
  n206 -->|Depends on| n214
  n206 -->|Depends on| n244
  n206 -->|Depends on| n182
  n207 -->|Refines| n396
  n208 -->|Accepts| n207
  n212 -->|Serves| n396
  n212 -->|Depends on| n213
  n214 -->|Serves| n396
  n214 -->|Depends on| n749
  n214 -->|Depends on| n741
  n214 -->|Depends on| n763
  n214 -->|Depends on| n756
  n214 -->|Depends on| n759
  n214 -->|Depends on| n761
  n214 -->|Depends on| n757
  n214 -->|Depends on| n14
  n214 -->|Depends on| n6
  n214 -->|Depends on| n18
  n214 -->|Depends on| n246
  n215 -->|Serves| n396
  n215 -->|Applied by| n214
  n216 -->|Refines| n234
  n217 -->|Accepts| n216
  n218 -->|Refines| n234
  n219 -->|Accepts| n218
  n220 -->|Refines| n234
  n221 -->|Accepts| n220
  n222 -->|Refines| n234
  n223 -->|Accepts| n222
  n224 -->|Refines| n234
  n225 -->|Accepts| n224
  n226 -->|Refines| n234
  n227 -->|Accepts| n226
  n228 -->|Refines| n234
  n229 -->|Accepts| n228
  n230 -->|Refines| n232
  n230 -->|Depends on| n232
  n231 -->|Accepts| n230
  n232 -->|Refines| n234
  n233 -->|Accepts| n232
  n235 -->|Refines| n234
  n236 -->|Accepts| n235
  n237 -->|Refines| n406
  n238 -->|Accepts| n237
  n240 -->|Refines| n406
  n241 -->|Accepts| n240
  n242 -->|Written in| n249
  n242 -->|Depends on| n249
  n243 -->|Written in| n249
  n243 -->|Depends on| n249
  n244 -->|Written in| n249
  n244 -->|Depends on| n249
  n245 -->|Serves| n403
  n245 -->|Applied by| n244
  n245 -->|Applied by| n254
  n245 -->|Applied by| n243
  n245 -->|Applied by| n253
  n245 -->|Applied by| n242
  n246 -->|Written in| n249
  n247 -->|Written in| n249
  n248 -->|Written in| n249
  n250 -->|Written in| n249
  n251 -->|Written in| n249
  n252 -->|Written in| n249
  n253 -->|Written in| n249
  n253 -->|Depends on| n249
  n254 -->|Written in| n249
  n254 -->|Depends on| n249
  n255 -->|Written in| n249
  n257 -->|Serves| n403
  n259 -->|Serves| n403
  n261 -->|Serves| n403
  n264 -->|Serves| n403
  n265 -->|Serves| n403
  n267 -->|Serves| n403
  n268 -->|Serves| n403
  n269 -->|Serves| n403
  n271 -->|Serves| n403
  n272 -->|Serves| n403
  n273 -->|Serves| n403
  n278 -->|Serves| n403
  n282 -->|In| n13
  n282 -->|In| n31
  n282 -->|Serves| n397
  n284 -->|Serves| n396
  n284 -->|Applied by| n282
  n285 -->|Depends on| n146
  n286 -->|Chooses| n302
  n286 -->|In| n13
  n286 -->|In| n31
  n286 -->|Serves| n397
  n287 -->|Implements| n33
  n287 -->|Uses| n277
  n287 -->|Uses| n266
  n287 -->|Depends on| n195
  n287 -->|Depends on| n18
  n288 -->|Implements| n33
  n288 -->|Depends on| n34
  n288 -->|Depends on| n195
  n289 -->|Chooses| n332
  n289 -->|In| n13
  n289 -->|In| n31
  n289 -->|Serves| n397
  n290 -->|Implements| n6
  n291 -->|Implements| n7
  n292 -->|Implements| n8
  n293 -->|Chooses| n304
  n293 -->|Chooses| n305
  n293 -->|In| n13
  n295 -->|Chooses| n344
  n295 -->|In| n13
  n295 -->|In| n31
  n295 -->|Serves| n397
  n296 -->|Implements| n2
  n296 -->|Uses| n260
  n297 -->|Chooses| n296
  n297 -->|In| n13
  n297 -->|In| n31
  n297 -->|Serves| n397
  n298 -->|Implements| n20
  n298 -->|Implements| n22
  n298 -->|Implements| n21
  n298 -->|Depends on| n299
  n298 -->|Depends on| n18
  n298 -->|Depends on| n150
  n298 -->|Depends on| n252
  n300 -->|Chooses| n309
  n300 -->|Chooses| n320
  n300 -->|In| n31
  n300 -->|Serves| n397
  n301 -->|Chooses| n311
  n301 -->|Chooses| n339
  n301 -->|Chooses| n321
  n301 -->|Chooses| n298
  n301 -->|In| n31
  n301 -->|Serves| n397
  n302 -->|Implements| n0
  n302 -->|Depends on| n6
  n302 -->|Depends on| n8
  n304 -->|Depends on| n7
  n304 -->|Depends on| n8
  n304 -->|Depends on| n6
  n304 -->|Depends on| n18
  n305 -->|Depends on| n7
  n305 -->|Depends on| n8
  n305 -->|Depends on| n6
  n305 -->|Depends on| n18
  n305 -->|Depends on| n306
  n305 -->|Depends on| n146
  n307 -->|Chooses| n350
  n307 -->|In| n13
  n307 -->|In| n31
  n308 -->|Serves| n397
  n308 -->|Applied by| n350
  n308 -->|Applied by| n307
  n309 -->|Implements| n6
  n309 -->|Implements| n8
  n309 -->|Implements| n7
  n309 -->|Implements| n35
  n309 -->|Depends on| n18
  n309 -->|Depends on| n310
  n309 -->|Depends on| n252
  n311 -->|Implements| n29
  n311 -->|Implements| n30
  n311 -->|Depends on| n303
  n311 -->|Depends on| n252
  n312 -->|Implements| n5
  n312 -->|Depends on| n29
  n312 -->|Depends on| n150
  n312 -->|Depends on| n144
  n312 -->|Depends on| n252
  n313 -->|Implements| n9
  n314 -->|Chooses| n290
  n314 -->|Chooses| n292
  n314 -->|Chooses| n291
  n314 -->|Chooses| n317
  n314 -->|Chooses| n318
  n314 -->|Chooses| n319
  n314 -->|Chooses| n340
  n314 -->|Chooses| n324
  n314 -->|Chooses| n322
  n314 -->|In| n13
  n314 -->|Serves| n397
  n315 -->|Implements| n18
  n316 -->|Chooses| n315
  n316 -->|Chooses| n313
  n316 -->|Chooses| n312
  n316 -->|Chooses| n333
  n316 -->|In| n13
  n316 -->|In| n31
  n316 -->|Serves| n397
  n317 -->|Implements| n20
  n317 -->|Depends on| n349
  n317 -->|Depends on| n151
  n318 -->|Implements| n22
  n318 -->|Depends on| n349
  n319 -->|Implements| n29
  n319 -->|Depends on| n252
  n320 -->|Implements| n16
  n320 -->|Depends on| n8
  n320 -->|Depends on| n18
  n320 -->|Depends on| n146
  n320 -->|Depends on| n269
  n321 -->|Implements| n17
  n322 -->|Implements| n16
  n322 -->|Depends on| n267
  n323 -->|In| n13
  n324 -->|Implements| n17
  n325 -->|Serves| n397
  n325 -->|Applied by| n293
  n325 -->|Applied by| n326
  n325 -->|Applied by| n327
  n326 -->|Chooses| n304
  n326 -->|Chooses| n305
  n326 -->|In| n31
  n328 -->|Chooses| n327
  n328 -->|In| n13
  n328 -->|In| n31
  n328 -->|Serves| n397
  n329 -->|Serves| n397
  n329 -->|Applied by| n293
  n329 -->|Applied by| n323
  n329 -->|Applied by| n343
  n330 -->|Chooses| n331
  n330 -->|In| n13
  n330 -->|In| n31
  n330 -->|Serves| n397
  n331 -->|Implements| n24
  n331 -->|Depends on| n146
  n331 -->|Depends on| n294
  n331 -->|Depends on| n285
  n331 -->|Depends on| n187
  n332 -->|Implements| n34
  n332 -->|Uses| n276
  n332 -->|Uses| n266
  n333 -->|Implements| n10
  n334 -->|Chooses| n197
  n334 -->|In| n13
  n334 -->|In| n31
  n334 -->|Serves| n397
  n335 -->|Implements| n26
  n336 -->|Chooses| n335
  n336 -->|In| n31
  n336 -->|Serves| n397
  n337 -->|Chooses| n338
  n337 -->|In| n13
  n337 -->|Serves| n397
  n338 -->|Implements| n26
  n338 -->|Depends on| n146
  n338 -->|Depends on| n294
  n338 -->|Depends on| n180
  n338 -->|Depends on| n187
  n339 -->|Implements| n3
  n339 -->|Depends on| n341
  n339 -->|Depends on| n342
  n340 -->|Implements| n3
  n340 -->|Depends on| n151
  n343 -->|In| n13
  n344 -->|Implements| n19
  n344 -->|Depends on| n294
  n345 -->|Chooses| n351
  n345 -->|In| n13
  n345 -->|In| n31
  n345 -->|Serves| n397
  n346 -->|Implements| n14
  n346 -->|Uses| n274
  n346 -->|Depends on| n19
  n346 -->|Depends on| n145
  n347 -->|Chooses| n346
  n347 -->|In| n13
  n347 -->|In| n31
  n347 -->|Serves| n397
  n348 -->|Chooses| n287
  n348 -->|In| n13
  n348 -->|In| n31
  n348 -->|Serves| n397
  n350 -->|Implements| n4
  n350 -->|Depends on| n735
  n350 -->|Depends on| n736
  n351 -->|Implements| n28
  n351 -->|Uses| n279
  n351 -->|Uses| n275
  n351 -->|Uses| n263
  n351 -->|Uses| n258
  n351 -->|Uses| n256
  n351 -->|Uses| n280
  n351 -->|Depends on| n252
  n352 -->|Serves| n396
  n352 -->|Applied by| n176
  n352 -->|Applied by| n117
  n353 -->|Serves| n403
  n353 -->|Applied by| n286
  n354 -->|Serves| n403
  n354 -->|Applied by| n176
  n354 -->|Applied by| n188
  n355 -->|Serves| n406
  n355 -->|Applied by| n632
  n355 -->|Applied by| n633
  n356 -->|Serves| n403
  n356 -->|Applied by| n182
  n356 -->|Applied by| n185
  n357 -->|Serves| n396
  n357 -->|Applied by| n109
  n357 -->|Applied by| n155
  n358 -->|Serves| n396
  n358 -->|Applied by| n32
  n358 -->|Applied by| n25
  n358 -->|Applied by| n15
  n358 -->|Applied by| n12
  n359 -->|Serves| n406
  n359 -->|Applied by| n633
  n359 -->|Applied by| n748
  n360 -->|Serves| n404
  n361 -->|Serves| n403
  n361 -->|Applied by| n176
  n361 -->|Applied by| n749
  n362 -->|Serves| n396
  n362 -->|Applied by| n726
  n362 -->|Applied by| n730
  n362 -->|Applied by| n720
  n362 -->|Applied by| n721
  n362 -->|Applied by| n724
  n362 -->|Applied by| n725
  n363 -->|Serves| n396
  n363 -->|Applied by| n102
  n363 -->|Applied by| n207
  n363 -->|Applied by| n608
  n363 -->|Applied by| n605
  n364 -->|Serves| n396
  n364 -->|Applied by| n201
  n364 -->|Applied by| n34
  n364 -->|Applied by| n140
  n365 -->|Serves| n396
  n365 -->|Applied by| n176
  n365 -->|Applied by| n175
  n366 -->|Serves| n403
  n366 -->|Applied by| n190
  n366 -->|Applied by| n126
  n367 -->|Serves| n403
  n367 -->|Applied by| n176
  n367 -->|Applied by| n175
  n367 -->|Applied by| n194
  n367 -->|Applied by| n201
  n367 -->|Applied by| n188
  n368 -->|Serves| n406
  n368 -->|Applied by| n196
  n368 -->|Applied by| n176
  n368 -->|Applied by| n175
  n368 -->|Applied by| n198
  n368 -->|Applied by| n237
  n368 -->|Applied by| n102
  n369 -->|Serves| n406
  n369 -->|Applied by| n196
  n369 -->|Applied by| n188
  n369 -->|Applied by| n137
  n369 -->|Applied by| n130
  n369 -->|Applied by| n240
  n369 -->|Applied by| n239
  n370 -->|Serves| n396
  n370 -->|Applied by| n161
  n370 -->|Applied by| n719
  n371 -->|Serves| n403
  n371 -->|Applied by| n741
  n371 -->|Applied by| n214
  n371 -->|Applied by| n176
  n371 -->|Applied by| n12
  n371 -->|Applied by| n15
  n372 -->|Serves| n396
  n372 -->|Applied by| n188
  n372 -->|Applied by| n176
  n372 -->|Applied by| n196
  n373 -->|Serves| n403
  n373 -->|Applied by| n176
  n373 -->|Applied by| n749
  n374 -->|Serves| n403
  n374 -->|Applied by| n191
  n374 -->|Applied by| n174
  n375 -->|Serves| n396
  n375 -->|Applied by| n175
  n375 -->|Applied by| n185
  n375 -->|Applied by| n204
  n375 -->|Applied by| n25
  n376 -->|Serves| n406
  n376 -->|Applied by| n196
  n376 -->|Applied by| n137
  n376 -->|Applied by| n327
  n376 -->|Applied by| n328
  n376 -->|Applied by| n102
  n376 -->|Applied by| n188
  n376 -->|Applied by| n117
  n377 -->|Serves| n396
  n377 -->|Applied by| n300
  n377 -->|Applied by| n700
  n377 -->|Applied by| n676
  n377 -->|Applied by| n617
  n378 -->|Serves| n396
  n378 -->|Applied by| n19
  n378 -->|Applied by| n147
  n378 -->|Applied by| n141
  n378 -->|Applied by| n188
  n379 -->|Serves| n403
  n379 -->|Applied by| n176
  n379 -->|Applied by| n190
  n379 -->|Applied by| n126
  n380 -->|Serves| n396
  n380 -->|Applied by| n330
  n381 -->|Serves| n403
  n381 -->|Applied by| n176
  n382 -->|Serves| n396
  n382 -->|Applied by| n185
  n382 -->|Applied by| n176
  n383 -->|Serves| n396
  n383 -->|Applied by| n334
  n383 -->|Applied by| n337
  n383 -->|Applied by| n336
  n384 -->|Serves| n396
  n384 -->|Applied by| n206
  n384 -->|Applied by| n185
  n384 -->|Applied by| n176
  n385 -->|Serves| n406
  n385 -->|Applied by| n701
  n385 -->|Applied by| n698
  n385 -->|Applied by| n628
  n385 -->|Applied by| n627
  n386 -->|Serves| n396
  n386 -->|Applied by| n133
  n386 -->|Applied by| n127
  n386 -->|Applied by| n729
  n386 -->|Applied by| n734
  n386 -->|Applied by| n732
  n386 -->|Applied by| n659
  n386 -->|Applied by| n630
  n387 -->|Serves| n397
  n387 -->|Applied by| n316
  n387 -->|Applied by| n314
  n387 -->|Applied by| n301
  n387 -->|Applied by| n297
  n387 -->|Applied by| n345
  n387 -->|Applied by| n347
  n387 -->|Applied by| n289
  n387 -->|Applied by| n295
  n387 -->|Applied by| n583
  n387 -->|Applied by| n584
  n387 -->|Applied by| n590
  n387 -->|Applied by| n589
  n387 -->|Applied by| n587
  n387 -->|Applied by| n586
  n388 -->|Serves| n396
  n388 -->|Applied by| n102
  n388 -->|Applied by| n207
  n388 -->|Applied by| n598
  n388 -->|Applied by| n608
  n388 -->|Applied by| n614
  n389 -->|Serves| n397
  n389 -->|Applied by| n33
  n389 -->|Applied by| n288
  n389 -->|Applied by| n287
  n389 -->|Applied by| n348
  n389 -->|Applied by| n277
  n390 -->|Serves| n396
  n390 -->|Applied by| n176
  n390 -->|Applied by| n206
  n391 -->|Serves| n396
  n391 -->|Applied by| n188
  n391 -->|Applied by| n614
  n392 -->|Serves| n396
  n392 -->|Applied by| n188
  n392 -->|Applied by| n204
  n392 -->|Applied by| n196
  n393 -->|Serves| n403
  n393 -->|Applied by| n749
  n393 -->|Applied by| n741
  n393 -->|Applied by| n244
  n393 -->|Applied by| n246
  n393 -->|Applied by| n250
  n393 -->|Applied by| n254
  n393 -->|Applied by| n251
  n393 -->|Applied by| n243
  n393 -->|Applied by| n242
  n393 -->|Applied by| n252
  n393 -->|Applied by| n253
  n401 -->|Refines| n396
  n402 -->|Accepts| n401
  n407 -->|Releases| n32
  n408 -->|Releases| n32
  n408 -->|Assembled by| n571
  n409 -->|Releases| n32
  n409 -->|Assembled by| n581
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
  n417 -->|Assembled by| n416
  n418 -->|Releases| n32
  n418 -->|Assembled by| n417
  n419 -->|Releases| n32
  n419 -->|Assembled by| n408
  n420 -->|Releases| n32
  n420 -->|Assembled by| n418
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
  n428 -->|Assembled by| n427
  n429 -->|Releases| n32
  n429 -->|Assembled by| n428
  n430 -->|Releases| n32
  n430 -->|Assembled by| n419
  n431 -->|Releases| n32
  n431 -->|Assembled by| n429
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
  n439 -->|Assembled by| n438
  n440 -->|Releases| n32
  n440 -->|Assembled by| n439
  n441 -->|Releases| n32
  n441 -->|Assembled by| n430
  n442 -->|Releases| n32
  n442 -->|Assembled by| n440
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
  n450 -->|Assembled by| n449
  n451 -->|Releases| n32
  n451 -->|Assembled by| n450
  n452 -->|Releases| n32
  n452 -->|Assembled by| n441
  n453 -->|Releases| n32
  n453 -->|Assembled by| n451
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
  n461 -->|Assembled by| n460
  n462 -->|Releases| n32
  n462 -->|Assembled by| n461
  n463 -->|Releases| n32
  n463 -->|Assembled by| n452
  n464 -->|Releases| n32
  n464 -->|Assembled by| n462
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
  n472 -->|Assembled by| n471
  n473 -->|Releases| n32
  n473 -->|Assembled by| n472
  n474 -->|Releases| n32
  n474 -->|Assembled by| n463
  n475 -->|Releases| n32
  n475 -->|Assembled by| n473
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
  n483 -->|Assembled by| n482
  n484 -->|Releases| n32
  n484 -->|Assembled by| n483
  n485 -->|Releases| n32
  n485 -->|Assembled by| n474
  n486 -->|Releases| n32
  n486 -->|Assembled by| n484
  n487 -->|Releases| n32
  n487 -->|Assembled by| n486
  n488 -->|Releases| n32
  n488 -->|Assembled by| n487
  n489 -->|Releases| n32
  n489 -->|Assembled by| n488
  n490 -->|Releases| n32
  n490 -->|Assembled by| n489
  n491 -->|Releases| n32
  n491 -->|Assembled by| n490
  n492 -->|Releases| n32
  n492 -->|Assembled by| n485
  n493 -->|Releases| n32
  n493 -->|Assembled by| n492
  n494 -->|Releases| n32
  n494 -->|Assembled by| n407
  n495 -->|Releases| n32
  n495 -->|Assembled by| n493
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
  n503 -->|Assembled by| n502
  n504 -->|Releases| n32
  n504 -->|Assembled by| n503
  n505 -->|Releases| n32
  n505 -->|Assembled by| n494
  n506 -->|Releases| n32
  n506 -->|Assembled by| n504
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
  n514 -->|Assembled by| n513
  n515 -->|Releases| n32
  n515 -->|Assembled by| n514
  n516 -->|Releases| n32
  n516 -->|Assembled by| n505
  n517 -->|Releases| n32
  n517 -->|Assembled by| n515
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
  n525 -->|Assembled by| n524
  n526 -->|Releases| n32
  n526 -->|Assembled by| n525
  n527 -->|Releases| n32
  n527 -->|Assembled by| n516
  n528 -->|Releases| n32
  n528 -->|Assembled by| n526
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
  n536 -->|Assembled by| n535
  n537 -->|Releases| n32
  n537 -->|Assembled by| n536
  n538 -->|Releases| n32
  n538 -->|Assembled by| n527
  n539 -->|Releases| n32
  n539 -->|Assembled by| n537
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
  n547 -->|Assembled by| n546
  n548 -->|Releases| n32
  n548 -->|Assembled by| n547
  n549 -->|Releases| n32
  n549 -->|Assembled by| n538
  n550 -->|Releases| n32
  n550 -->|Assembled by| n548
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
  n558 -->|Assembled by| n557
  n559 -->|Releases| n32
  n559 -->|Assembled by| n558
  n560 -->|Releases| n32
  n560 -->|Assembled by| n549
  n561 -->|Releases| n32
  n561 -->|Assembled by| n559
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
  n569 -->|Assembled by| n568
  n570 -->|Releases| n32
  n570 -->|Assembled by| n569
  n571 -->|Releases| n32
  n571 -->|Assembled by| n560
  n572 -->|Releases| n32
  n572 -->|Assembled by| n570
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
  n580 -->|Releases| n32
  n580 -->|Assembled by| n579
  n581 -->|Releases| n32
  n581 -->|Assembled by| n580
  n582 -->|In| n31
  n582 -->|Serves| n397
  n583 -->|In| n13
  n583 -->|In| n31
  n583 -->|Serves| n397
  n584 -->|In| n13
  n584 -->|In| n31
  n584 -->|Serves| n397
  n585 -->|Serves| n396
  n585 -->|Applied by| n25
  n586 -->|In| n13
  n586 -->|In| n31
  n586 -->|Serves| n397
  n587 -->|In| n13
  n587 -->|In| n31
  n587 -->|Serves| n397
  n588 -->|Serves| n397
  n588 -->|Applied by| n583
  n588 -->|Applied by| n584
  n588 -->|Applied by| n590
  n588 -->|Applied by| n589
  n588 -->|Applied by| n587
  n588 -->|Applied by| n586
  n588 -->|Applied by| n582
  n589 -->|In| n13
  n589 -->|In| n31
  n589 -->|Serves| n397
  n590 -->|In| n13
  n590 -->|In| n31
  n590 -->|Serves| n397
  n591 -->|Verifies| n607
  n591 -->|Verifies| n618
  n591 -->|In| n31
  n591 -->|Depends on| n616
  n591 -->|Depends on| n606
  n591 -->|Depends on| n253
  n592 -->|Verifies| n174
  n592 -->|Verifies| n763
  n592 -->|In| n31
  n592 -->|Depends on| n176
  n592 -->|Depends on| n20
  n592 -->|Depends on| n174
  n592 -->|Depends on| n3
  n592 -->|Depends on| n593
  n592 -->|Depends on| n253
  n594 -->|Verifies| n176
  n594 -->|Verifies| n206
  n594 -->|Verifies| n174
  n594 -->|Verifies| n763
  n594 -->|In| n31
  n594 -->|Depends on| n176
  n594 -->|Depends on| n20
  n594 -->|Depends on| n174
  n594 -->|Depends on| n141
  n594 -->|Depends on| n595
  n594 -->|Depends on| n253
  n596 -->|Verifies| n36
  n596 -->|Verifies| n176
  n596 -->|Verifies| n201
  n596 -->|In| n31
  n596 -->|Depends on| n36
  n596 -->|Depends on| n597
  n596 -->|Depends on| n176
  n596 -->|Depends on| n20
  n596 -->|Depends on| n3
  n596 -->|Depends on| n253
  n598 -->|Verifies| n176
  n598 -->|Verifies| n196
  n598 -->|Verifies| n201
  n598 -->|Verifies| n206
  n598 -->|Verifies| n185
  n598 -->|Verifies| n332
  n598 -->|Verifies| n346
  n598 -->|Verifies| n344
  n598 -->|Verifies| n309
  n598 -->|Verifies| n315
  n598 -->|Verifies| n298
  n598 -->|Verifies| n333
  n598 -->|Verifies| n331
  n598 -->|Verifies| n285
  n598 -->|In| n31
  n598 -->|Depends on| n176
  n598 -->|Depends on| n20
  n598 -->|Depends on| n3
  n598 -->|Depends on| n603
  n598 -->|Depends on| n253
  n599 -->|Verifies| n350
  n599 -->|Verifies| n42
  n599 -->|In| n31
  n599 -->|Depends on| n4
  n599 -->|Depends on| n42
  n599 -->|Depends on| n44
  n599 -->|Depends on| n253
  n600 -->|Verifies| n173
  n600 -->|Verifies| n278
  n600 -->|In| n31
  n600 -->|Depends on| n173
  n600 -->|Depends on| n278
  n600 -->|Depends on| n601
  n600 -->|Depends on| n253
  n602 -->|Verifies| n177
  n602 -->|Verifies| n184
  n602 -->|Verifies| n182
  n602 -->|Verifies| n198
  n602 -->|Verifies| n195
  n602 -->|In| n31
  n602 -->|Depends on| n177
  n602 -->|Depends on| n184
  n602 -->|Depends on| n182
  n602 -->|Depends on| n198
  n602 -->|Depends on| n195
  n602 -->|Depends on| n615
  n602 -->|Depends on| n253
  n604 -->|Amends| n603
  n607 -->|Implements| n616
  n607 -->|Depends on| n606
  n608 -->|Verifies| n122
  n608 -->|Verifies| n175
  n608 -->|Verifies| n204
  n608 -->|Verifies| n191
  n608 -->|Verifies| n190
  n608 -->|Verifies| n339
  n608 -->|In| n31
  n608 -->|Depends on| n122
  n608 -->|Depends on| n605
  n608 -->|Depends on| n146
  n608 -->|Depends on| n6
  n608 -->|Depends on| n18
  n608 -->|Depends on| n20
  n608 -->|Depends on| n150
  n608 -->|Depends on| n253
  n610 -->|Amends| n609
  n611 -->|Verifies| n174
  n611 -->|Verifies| n763
  n611 -->|In| n31
  n611 -->|Depends on| n176
  n611 -->|Depends on| n20
  n611 -->|Depends on| n174
  n611 -->|Depends on| n3
  n611 -->|Depends on| n609
  n611 -->|Depends on| n141
  n611 -->|Depends on| n253
  n613 -->|Verifies| n186
  n613 -->|In| n31
  n613 -->|Depends on| n186
  n613 -->|Depends on| n612
  n613 -->|Depends on| n253
  n614 -->|Verifies| n188
  n614 -->|In| n31
  n614 -->|Depends on| n188
  n614 -->|Depends on| n176
  n614 -->|Depends on| n20
  n614 -->|Depends on| n3
  n614 -->|Depends on| n253
  n617 -->|Chooses| n618
  n617 -->|Chooses| n607
  n617 -->|In| n31
  n618 -->|Implements| n616
  n618 -->|Depends on| n606
  n620 -->|Verifies| n288
  n620 -->|Verifies| n287
  n620 -->|In| n31
  n620 -->|Depends on| n33
  n620 -->|Depends on| n288
  n620 -->|Depends on| n203
  n620 -->|Depends on| n619
  n620 -->|Depends on| n20
  n620 -->|Depends on| n18
  n620 -->|Depends on| n253
  n621 -->|Serves| n396
  n621 -->|Part of| n718
  n621 -->|Depends on| n20
  n621 -->|Depends on| n146
  n621 -->|Depends on| n150
  n621 -->|Depends on| n647
  n621 -->|Depends on| n636
  n621 -->|Depends on| n762
  n621 -->|Depends on| n702
  n622 -->|Verifies| n621
  n622 -->|In| n31
  n622 -->|Depends on| n621
  n622 -->|Depends on| n21
  n622 -->|Depends on| n150
  n622 -->|Depends on| n647
  n622 -->|Depends on| n623
  n622 -->|Depends on| n762
  n622 -->|Depends on| n253
  n624 -->|Serves| n396
  n624 -->|Part of| n718
  n624 -->|Depends on| n717
  n624 -->|Depends on| n652
  n624 -->|Depends on| n702
  n625 -->|Serves| n396
  n626 -->|Serves| n396
  n627 -->|In| n27
  n628 -->|In| n13
  n629 -->|Serves| n396
  n630 -->|Checks| n636
  n630 -->|Run by| n135
  n630 -->|Signed by| n656
  n631 -->|Checks| n636
  n631 -->|Run by| n110
  n631 -->|Signed by| n656
  n631 -->|Verifies| n290
  n631 -->|Verifies| n292
  n631 -->|Verifies| n291
  n631 -->|Verifies| n317
  n631 -->|Verifies| n318
  n631 -->|Verifies| n319
  n631 -->|Verifies| n340
  n631 -->|Verifies| n324
  n631 -->|Verifies| n322
  n631 -->|Verifies| n338
  n632 -->|Chooses| n675
  n632 -->|Chooses| n674
  n632 -->|In| n13
  n632 -->|In| n27
  n632 -->|Serves| n396
  n633 -->|In| n13
  n633 -->|Serves| n396
  n634 -->|Signed by| n656
  n635 -->|Serves| n396
  n636 -->|Produced by| n32
  n637 -->|Serves| n396
  n638 -->|Serves| n396
  n639 -->|Its obligations| n638
  n639 -->|Its obligations| n650
  n639 -->|Its obligations| n625
  n639 -->|Its obligations| n629
  n639 -->|Its obligations| n626
  n639 -->|Its obligations| n637
  n639 -->|Its obligations| n635
  n640 -->|Depends on| n212
  n640 -->|Depends on| n6
  n640 -->|Depends on| n7
  n640 -->|Depends on| n18
  n640 -->|Depends on| n146
  n640 -->|Depends on| n145
  n640 -->|Depends on| n148
  n641 -->|Chooses| n640
  n641 -->|In| n13
  n641 -->|Serves| n396
  n644 -->|Checks| n642
  n644 -->|Run by| n665
  n644 -->|Signed by| n656
  n646 -->|Serves| n396
  n648 -->|Ships| n715
  n648 -->|Requires| n651
  n648 -->|Requires| n679
  n648 -->|Requires| n649
  n648 -->|Programs assembled for| n13
  n648 -->|Follows the policy| n658
  n649 -->|Signed by| n656
  n650 -->|Serves| n396
  n651 -->|Signed by| n656
  n651 -->|Verifies| n670
  n653 -->|Amends| n652
  n654 -->|Amends| n652
  n655 -->|Amends| n652
  n655 -->|Replaces| n654
  n657 -->|Serves| n396
  n657 -->|Applied by| n678
  n658 -->|Its obligations| n638
  n658 -->|Its obligations| n626
  n658 -->|Its obligations| n714
  n659 -->|Ships| n636
  n659 -->|Ships| n642
  n659 -->|Requires| n634
  n659 -->|Deployed by| n102
  n659 -->|Programs assembled for| n13
  n659 -->|Follows the policy| n639
  n661 -->|Runs elsewhere| n663
  n661 -->|Its writer's settings| n660
  n662 -->|Serves| n396
  n662 -->|Applied by| n677
  n662 -->|Applied by| n707
  n662 -->|Applied by| n711
  n662 -->|Applied by| n713
  n663 -->|Ships| n715
  n663 -->|Programs assembled for| n13
  n664 -->|Verifies| n665
  n664 -->|Verifies| n646
  n664 -->|In| n31
  n664 -->|Depends on| n665
  n664 -->|Depends on| n642
  n664 -->|Depends on| n646
  n664 -->|Depends on| n702
  n664 -->|Depends on| n645
  n664 -->|Depends on| n253
  n665 -->|Serves| n396
  n665 -->|Part of| n718
  n665 -->|Depends on| n642
  n665 -->|Depends on| n249
  n665 -->|Depends on| n646
  n665 -->|Depends on| n643
  n665 -->|Depends on| n702
  n666 -->|Verifies| n675
  n666 -->|Verifies| n674
  n666 -->|Verifies| n677
  n666 -->|In| n31
  n666 -->|Depends on| n705
  n666 -->|Depends on| n712
  n666 -->|Depends on| n717
  n666 -->|Depends on| n652
  n666 -->|Depends on| n689
  n666 -->|Depends on| n146
  n666 -->|Depends on| n150
  n666 -->|Depends on| n341
  n666 -->|Depends on| n253
  n667 -->|Verifies| n673
  n667 -->|In| n31
  n667 -->|Depends on| n717
  n667 -->|Depends on| n652
  n667 -->|Depends on| n146
  n667 -->|Depends on| n253
  n668 -->|In| n13
  n668 -->|In| n31
  n668 -->|Serves| n396
  n670 -->|Depends on| n669
  n671 -->|Serves| n396
  n671 -->|Applied by| n668
  n671 -->|Applied by| n672
  n672 -->|Chooses| n673
  n672 -->|In| n13
  n672 -->|Serves| n396
  n673 -->|Serves| n396
  n673 -->|Depends on| n717
  n673 -->|Depends on| n652
  n673 -->|Depends on| n146
  n674 -->|Serves| n396
  n674 -->|Depends on| n146
  n674 -->|Depends on| n148
  n674 -->|Depends on| n150
  n674 -->|Depends on| n151
  n674 -->|Depends on| n341
  n674 -->|Depends on| n689
  n675 -->|Serves| n396
  n675 -->|Depends on| n717
  n675 -->|Depends on| n652
  n675 -->|Depends on| n146
  n675 -->|Depends on| n689
  n676 -->|Chooses| n675
  n676 -->|Chooses| n674
  n676 -->|Chooses| n677
  n676 -->|Chooses| n673
  n676 -->|In| n31
  n677 -->|Serves| n396
  n677 -->|Depends on| n705
  n677 -->|Depends on| n712
  n677 -->|Depends on| n689
  n677 -->|Depends on| n146
  n677 -->|Depends on| n150
  n678 -->|In| n13
  n678 -->|In| n27
  n679 -->|Signed by| n656
  n680 -->|Removes| n660
  n681 -->|Removes| n683
  n682 -->|Serves| n396
  n682 -->|Applied by| n641
  n684 -->|Runs elsewhere| n648
  n684 -->|Its writer's settings| n683
  n685 -->|Serves| n403
  n685 -->|Implements| n23
  n685 -->|Depends on| n689
  n685 -->|Depends on| n18
  n686 -->|Chooses| n685
  n686 -->|In| n13
  n686 -->|In| n31
  n686 -->|Serves| n403
  n687 -->|Serves| n403
  n687 -->|Applied by| n686
  n688 -->|Serves| n396
  n688 -->|Part of| n718
  n688 -->|Depends on| n717
  n688 -->|Depends on| n652
  n688 -->|Depends on| n702
  n690 -->|Amends| n689
  n691 -->|Amends| n689
  n691 -->|Replaces| n690
  n692 -->|Amends| n689
  n692 -->|Replaces| n691
  n693 -->|Amends| n689
  n693 -->|Replaces| n692
  n694 -->|Amends| n689
  n694 -->|Replaces| n693
  n695 -->|Run by| n688
  n695 -->|Signed by| n656
  n697 -->|Requires| n695
  n697 -->|Deployed by| n624
  n697 -->|Programs assembled for| n13
  n697 -->|Follows the policy| n703
  n698 -->|In| n13
  n698 -->|In| n27
  n699 -->|Ships| n684
  n699 -->|Ships| n713
  n699 -->|Ships| n661
  n700 -->|In| n31
  n701 -->|In| n13
  n701 -->|In| n27
  n702 -->|Written in| n249
  n703 -->|Its obligations| n638
  n703 -->|Its obligations| n626
  n703 -->|Its obligations| n635
  n704 -->|Verifies| n688
  n704 -->|Verifies| n624
  n704 -->|In| n31
  n704 -->|Depends on| n688
  n704 -->|Depends on| n624
  n704 -->|Depends on| n717
  n704 -->|Depends on| n652
  n704 -->|Depends on| n696
  n704 -->|Depends on| n702
  n704 -->|Depends on| n253
  n706 -->|Its obligations| n626
  n707 -->|Chooses| n677
  n707 -->|In| n13
  n707 -->|Serves| n396
  n709 -->|Amends| n708
  n710 -->|Amends| n708
  n710 -->|Replaces| n709
  n711 -->|Ships| n705
  n711 -->|Programs assembled for| n13
  n711 -->|Follows the policy| n706
  n713 -->|Runs elsewhere| n711
  n713 -->|Its writer's settings| n708
  n713 -->|Makes available, once shipped| n705
  n714 -->|Serves| n403
  n716 -->|Serves| n396
  n716 -->|Applied by| n640
  n716 -->|Applied by| n641
  n716 -->|Applied by| n660
  n718 -->|Deployed in| n13
  n719 -->|Chooses| n670
  n719 -->|In| n13
  n719 -->|In| n27
  n720 -->|In| n13
  n720 -->|In| n31
  n720 -->|Serves| n396
  n721 -->|In| n13
  n721 -->|Serves| n396
  n722 -->|Serves| n396
  n722 -->|Depends on| n146
  n722 -->|Depends on| n723
  n722 -->|Depends on| n6
  n722 -->|Depends on| n18
  n722 -->|Depends on| n243
  n724 -->|In| n31
  n724 -->|Serves| n396
  n725 -->|In| n13
  n725 -->|Serves| n396
  n726 -->|In| n13
  n726 -->|Serves| n396
  n728 -->|Serves| n396
  n728 -->|Depends on| n150
  n729 -->|Serves| n396
  n729 -->|Depends on| n146
  n729 -->|Depends on| n734
  n729 -->|Depends on| n6
  n729 -->|Depends on| n18
  n729 -->|Depends on| n9
  n729 -->|Depends on| n182
  n730 -->|In| n31
  n730 -->|Serves| n396
  n731 -->|Serves| n396
  n731 -->|Depends on| n150
  n731 -->|Depends on| n196
  n731 -->|Depends on| n192
  n731 -->|Depends on| n146
  n731 -->|Depends on| n6
  n731 -->|Depends on| n18
  n732 -->|Refines| n396
  n733 -->|Accepts| n732
  n741 -->|Serves| n396
  n741 -->|Depends on| n147
  n741 -->|Depends on| n246
  n745 -->|Written in| n249
  n746 -->|Serves| n396
  n746 -->|Applied by| n749
  n746 -->|Applied by| n28
  n747 -->|Serves| n396
  n747 -->|Applied by| n749
  n747 -->|Applied by| n741
  n747 -->|Applied by| n28
  n748 -->|In| n13
  n748 -->|In| n31
  n748 -->|Serves| n396
  n749 -->|Serves| n396
  n749 -->|Serves| n403
  n749 -->|Depends on| n28
  n749 -->|Depends on| n742
  n749 -->|Depends on| n745
  n749 -->|Depends on| n743
  n749 -->|Depends on| n744
  n749 -->|Depends on| n737
  n749 -->|Depends on| n6
  n749 -->|Depends on| n10
  n749 -->|Depends on| n24
  n749 -->|Depends on| n146
  n749 -->|Depends on| n18
  n749 -->|Depends on| n9
  n750 -->|Defined by| n753
  n750 -->|Read in| n756
  n750 -->|Depends on| n753
  n751 -->|Defined by| n753
  n751 -->|Read in| n756
  n751 -->|Depends on| n753
  n752 -->|Defined by| n753
  n752 -->|Read in| n756
  n752 -->|Depends on| n753
  n752 -->|Depends on| n756
  n754 -->|Defined by| n753
  n754 -->|Read in| n756
  n754 -->|Depends on| n753
  n754 -->|Depends on| n752
  n755 -->|Defined by| n753
  n755 -->|Read in| n756
  n755 -->|Depends on| n753
  n755 -->|Depends on| n759
  n755 -->|Depends on| n752
  n756 -->|Defined by| n753
  n756 -->|Read by| n749
  n756 -->|Uses| n262
  n757 -->|Serves| n396
  n757 -->|Depends on| n760
  n757 -->|Depends on| n753
  n757 -->|Depends on| n758
  n757 -->|Depends on| n246
  n761 -->|Serves| n396
  n761 -->|Depends on| n753
  n761 -->|Depends on| n759
  n761 -->|Depends on| n146
  n761 -->|Depends on| n751
  n761 -->|Depends on| n752
  n761 -->|Depends on| n754
  n761 -->|Depends on| n750
  n761 -->|Depends on| n755
  n761 -->|Depends on| n18
  n761 -->|Depends on| n19
  n761 -->|Depends on| n246
  n763 -->|Serves| n396
  n763 -->|Depends on| n141
  n763 -->|Depends on| n762
  n763 -->|Depends on| n149
  n763 -->|Depends on| n151
  n763 -->|Depends on| n18
  n763 -->|Depends on| n19
  n763 -->|Depends on| n246
  n24 -.->|Depends on| n26
  n25 -.->|Depends on| n19
  n740 -.->|Depends on| n742
  n654 -.-|Overlaps| n655
  n690 -.-|Overlaps| n691
  n690 -.-|Overlaps| n692
  n690 -.-|Overlaps| n693
  n690 -.-|Overlaps| n694
  n691 -.-|Overlaps| n692
  n691 -.-|Overlaps| n693
  n691 -.-|Overlaps| n694
  n692 -.-|Overlaps| n693
  n692 -.-|Overlaps| n694
  n693 -.-|Overlaps| n694
  n709 -.-|Overlaps| n710
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n92,n93,n143,n604,n610,n653,n654,n655,n680,n681,n690,n691,n692,n693,n694,n709,n710 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
