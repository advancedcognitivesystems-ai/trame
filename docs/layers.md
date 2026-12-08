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
    n31["TypeScript compiler<br/><small>Port</small>"]:::neutral
    n32["Write log<br/><small>Port</small>"]:::neutral
  end
  subgraph branches["Trame · Branches"]
    n33["How a branch is classed<br/><small>Function</small>"]:::held
    n34["The branches of code<br/><small>Decision</small>"]:::neutral
    n35["Which branches are refused<br/><small>Decision</small>"]:::neutral
    n36["The scenarios run each branch both ways<br/><small>Architecture decision</small>"]:::held
    n37["Which branches the scenarios run both ways<br/><small>Decision</small>"]:::neutral
    n38["Every branch is classed by what decides it<br/><small>Architecture decision</small>"]:::held
    n39["A sample of two ways<br/><small>Function</small>"]:::held
    n40["The limit of the sample of two ways<br/><small>Decision</small>"]:::neutral
    n41["Where the sample's branch is<br/><small>Decision</small>"]:::neutral
    n42["What a dependency brings a branch<br/><small>Decision</small>"]:::neutral
  end
  subgraph browser["Trame · The page in a browser"]
    n43["Trame's page, assembled<br/><small>Architecture decision</small>"]:::unknown
    n44["The browser runs the page<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph command-scenarios["Trame · Scenarios of the commands"]
    n45["An adoption recorded<br/><small>Scenario</small>"]:::held
    n46["What an adoption is checked with<br/><small>Decision</small>"]:::neutral
    n47["An advance, in memory<br/><small>Scenario</small>"]:::held
    n48["What the engines an advance starts answer in a scenario<br/><small>Decision</small>"]:::neutral
    n49["What an amendment is checked with<br/><small>Decision</small>"]:::neutral
    n50["What the example is assembled for<br/><small>Decision</small>"]:::neutral
    n51["A body is read and checked<br/><small>Scenario</small>"]:::held
    n52["Bodies the reader is given<br/><small>Decision</small>"]:::neutral
    n53["The command line<br/><small>Scenario</small>"]:::held
    n54["A component assembled<br/><small>Scenario</small>"]:::held
    n55["A component run<br/><small>Scenario</small>"]:::held
    n56["Declarations published<br/><small>Scenario</small>"]:::held
    n57["The doctor<br/><small>Scenario</small>"]:::held
    n58["The engine's API<br/><small>Scenario</small>"]:::held
    n59["Evidence brought back<br/><small>Scenario</small>"]:::held
    n60["Evidence given for someone<br/><small>Scenario</small>"]:::held
    n61["An example's output written again<br/><small>Scenario</small>"]:::held
    n62["The examples of a project, met<br/><small>Scenario</small>"]:::held
    n63["A library carries kinds<br/><small>Scenario</small>"]:::held
    n64["The laws, tested by their command<br/><small>Scenario</small>"]:::held
    n65["A command of a library the project chooses<br/><small>Scenario</small>"]:::held
    n66["A library released<br/><small>Scenario</small>"]:::held
    n67["The manifest written<br/><small>Scenario</small>"]:::held
    n68["The packages audited<br/><small>Scenario</small>"]:::held
    n69["The packages upgraded<br/><small>Scenario</small>"]:::held
    n70["The example's page, as it assembles it<br/><small>Scenario</small>"]:::held
    n71["The page delivered<br/><small>Scenario</small>"]:::held
    n72["Who a program is given, in the scenarios<br/><small>Decision</small>"]:::neutral
    n73["A program given the person who ships<br/><small>Scenario</small>"]:::held
    n74["A command of the project<br/><small>Scenario</small>"]:::held
    n75["A project repaired<br/><small>Scenario</small>"]:::held
    n76["What the scenarios ask of those projects<br/><small>Decision</small>"]:::neutral
    n77["A project started<br/><small>Scenario</small>"]:::held
    n78["A published value changed<br/><small>Scenario</small>"]:::held
    n79["The registry filled<br/><small>Scenario</small>"]:::held
    n80["Declarations rewritten<br/><small>Decision</small>"]:::neutral
    n81["What a program run in a scenario answers<br/><small>Decision</small>"]:::neutral
    n82["The projects of the repository the scenarios enter<br/><small>Decision</small>"]:::neutral
    n83["Shipments run, evidence given<br/><small>Scenario</small>"]:::held
    n84["Stages shipped in order<br/><small>Scenario</small>"]:::held
    n85["A Terraform module is checked<br/><small>Scenario</small>"]:::held
    n86["Terraform modules to check<br/><small>Decision</small>"]:::neutral
    n87["A value amended<br/><small>Scenario</small>"]:::held
    n88["Views asked of the example<br/><small>Decision</small>"]:::neutral
  end
  subgraph commands["Trame · Commands"]
    n89["The add-ons of a command the engine keeps<br/><small>Function</small>"]:::held
    n90["Advance<br/><small>Entry point</small>"]:::held
    n91["Amend<br/><small>Entry point</small>"]:::held
    n92["An amendment prepared<br/><small>Function</small>"]:::held
    n93["Assemble a component<br/><small>Entry point</small>"]:::held
    n94["Assembler<br/><small>Function</small>"]:::held
    n95["Audit the packages<br/><small>Entry point</small>"]:::held
    n96["A command of the project, or a view<br/><small>Entry point</small>"]:::held
    n97["Deliver<br/><small>Entry point</small>"]:::held
    n98["Ask the machine<br/><small>Entry point</small>"]:::held
    n99["Evidence brought back<br/><small>Function</small>"]:::held
    n100["Evidence given<br/><small>Function</small>"]:::held
    n101["Rewriting an example<br/><small>Function</small>"]:::held
    n102["Examples<br/><small>Entry point</small>"]:::held
    n103["Help<br/><small>Entry point</small>"]:::held
    n104["Start a project<br/><small>Entry point</small>"]:::held
    n105["Preparation<br/><small>Function</small>"]:::held
    n106["The project's commands<br/><small>Function</small>"]:::held
    n107["The project's page<br/><small>Function</small>"]:::held
    n108["Publish<br/><small>Entry point</small>"]:::held
    n109["Record evidence<br/><small>Entry point</small>"]:::held
    n110["A module of references<br/><small>Function</small>"]:::held
    n111["Fill the registry<br/><small>Entry point</small>"]:::held
    n112["Release a version<br/><small>Entry point</small>"]:::held
    n113["Render a view<br/><small>Function</small>"]:::held
    n114["Run a component<br/><small>Entry point</small>"]:::held
    n115["Ship<br/><small>Entry point</small>"]:::held
    n116["What a project takes, written<br/><small>Function</small>"]:::held
    n117["Test the laws<br/><small>Entry point</small>"]:::held
    n118["Upgrade<br/><small>Entry point</small>"]:::held
    n119["Write the manifest<br/><small>Entry point</small>"]:::held
  end
  subgraph conventions["Trame · Conventions"]
    n120["How an amendment is named<br/><small>Decision</small>"]:::neutral
    n121["Default rank<br/><small>Decision</small>"]:::neutral
    n122["Documentation comment<br/><small>Decision</small>"]:::neutral
    n123["The frozen API<br/><small>Standard</small>"]:::neutral
    n124["The commands the engine keeps<br/><small>Decision</small>"]:::neutral
    n125["The language's names<br/><small>Decision</small>"]:::neutral
    n126["Project layout<br/><small>Decision</small>"]:::neutral
    n127["The prelude's public API<br/><small>Decision</small>"]:::neutral
    n128["How a project starts<br/><small>Decision</small>"]:::neutral
    n129["Names of steps<br/><small>Decision</small>"]:::neutral
    n130["Trame's commands<br/><small>Standard</small>"]:::neutral
    n131["Trame's environment<br/><small>Standard</small>"]:::neutral
    n132["Order of the view groups<br/><small>Decision</small>"]:::neutral
    n133["What a project takes<br/><small>Decision</small>"]:::neutral
  end
  subgraph delivery["Trame · Delivery"]
    n134["How a bundle is led<br/><small>Decision</small>"]:::neutral
    n135["Style of a delivered page<br/><small>Syntax element</small>"]:::held
    n136["The names a bundle is led by<br/><small>Function</small>"]:::held
  end
  subgraph doctor["Trame · Doctor"]
    n137["Asking<br/><small>Function</small>"]:::held
    n138["The clock gives the day<br/><small>Implementation</small>"]:::held
    n139["What the doctor writes, runs and waits for<br/><small>Decision</small>"]:::neutral
    n140["What the engine needs of the machine<br/><small>Port</small>"]:::neutral
    n141["What the engine asks the machine<br/><small>Technical choice</small>"]:::held
    n142["A file written is read back<br/><small>Implementation</small>"]:::held
    n143["The installer installs what a manifest names and writes its lockfile<br/><small>Implementation</small>"]:::held
    n144["A program runs with the engine's loader, and prints what it says<br/><small>Implementation</small>"]:::held
    n145["The registry answers about the packages<br/><small>Implementation</small>"]:::held
    n146["A run is kept, and given back until a file it read changes<br/><small>Implementation</small>"]:::held
    n147["A server listens on a port the system gives<br/><small>Implementation</small>"]:::held
    n148["The time passes<br/><small>Implementation</small>"]:::held
    n149["A directory copied is the same as the original<br/><small>Implementation</small>"]:::held
  end
  subgraph documents["Trame · Documents"]
    n150["Documents written in the library's language<br/><small>Technical choice</small>"]:::held
    n151["Settings of the documents<br/><small>Decision</small>"]:::neutral
    n152["The punctuation is the language's<br/><small>Architecture decision</small>"]:::held
    n153["Visible text<br/><small>Function</small>"]:::held
  end
  subgraph engine["Trame · Engine"]
    n154["Assembly<br/><small>Function</small>"]:::held
    n155["Compilation API<br/><small>Function</small>"]:::held
    n156["Compiler<br/><small>Function</small>"]:::held
    n157["Cycles<br/><small>Function</small>"]:::held
    n158["Date bundle<br/><small>Function</small>"]:::held
    n159["Files an editor leaves<br/><small>Decision</small>"]:::neutral
    n160["The fingerprint of an engine<br/><small>Function</small>"]:::held
    n161["Length of a fingerprint<br/><small>Decision</small>"]:::neutral
    n162["Fingerprints<br/><small>Function</small>"]:::held
    n163["Pseudo-random generator<br/><small>Function</small>"]:::held
    n164["Graph<br/><small>Function</small>"]:::held
    n165["Judged harder<br/><small>Function</small>"]:::held
    n166["What tells a project's runs apart<br/><small>Decision</small>"]:::neutral
    n167["Laws<br/><small>Function</small>"]:::held
    n168["The laws are requirements<br/><small>Architecture decision</small>"]:::held
    n169["Lock<br/><small>Function</small>"]:::held
    n170["Machine outputs<br/><small>Function</small>"]:::held
    n171["The days of history a page offers<br/><small>Decision</small>"]:::neutral
    n172["Payload<br/><small>Function</small>"]:::held
    n173["Positions<br/><small>Function</small>"]:::held
    n174["Project<br/><small>Function</small>"]:::held
    n175["The runs of a project<br/><small>Function</small>"]:::held
    n176["References<br/><small>Function</small>"]:::held
    n177["A shipment's pipeline<br/><small>Function</small>"]:::held
    n178["Static reading<br/><small>Function</small>"]:::held
    n179["The language receives the graph's values<br/><small>Architecture decision</small>"]:::held
    n180["Options of the static reading<br/><small>Decision</small>"]:::neutral
    n181["Views<br/><small>Function</small>"]:::held
    n182["Watching a project<br/><small>Function</small>"]:::held
    n183["Wiring<br/><small>Function</small>"]:::held
  end
  subgraph generations["Trame · Generations"]
    n184["Accept a candidate<br/><small>Requirement</small>"]:::held
    n185["What a candidate needs to be accepted<br/><small>Acceptance criteria</small>"]:::held
    n186["What an advance assembles<br/><small>Decision</small>"]:::neutral
    n187["The engine a project runs<br/><small>Decision</small>"]:::neutral
    n188["Generations that share the language<br/><small>Decision</small>"]:::neutral
    n189["Records of the releases<br/><small>Function</small>"]:::held
    n190["Releases of the engine<br/><small>Decision</small>"]:::neutral
  end
  subgraph languages["Trame · Languages"]
    n191["Drivers<br/><small>Function</small>"]:::held
    n192["What a writer writes is read back before it is written<br/><small>Architecture decision</small>"]:::held
  end
  subgraph laws["Trame · Laws"]
    n193["Answers without crashing<br/><small>Requirement</small>"]:::held
    n194["Criteria of the answers without crashing<br/><small>Acceptance criteria</small>"]:::held
    n195["A blocking hole has an owner<br/><small>Requirement</small>"]:::held
    n196["Criteria of the owner of a blocking hole<br/><small>Acceptance criteria</small>"]:::held
    n197["The resolution returns only what it is given<br/><small>Requirement</small>"]:::held
    n198["Criteria of the closed resolution<br/><small>Acceptance criteria</small>"]:::held
    n199["Complete declaration<br/><small>Requirement</small>"]:::held
    n200["Criteria of the complete declaration<br/><small>Acceptance criteria</small>"]:::held
    n201["Complete declaration of a view<br/><small>Requirement</small>"]:::held
    n202["Criteria of the declaration of a view<br/><small>Acceptance criteria</small>"]:::held
    n203["A hole says what is wrong by its code<br/><small>Requirement</small>"]:::held
    n204["Criteria of the code of a hole<br/><small>Acceptance criteria</small>"]:::held
    n205["Produces only the intermediate format<br/><small>Requirement</small>"]:::held
    n206["Criteria of the intermediate format<br/><small>Acceptance criteria</small>"]:::held
    n207["The resolution does not depend on the order<br/><small>Requirement</small>"]:::held
    n208["Criteria of the resolution in any order<br/><small>Acceptance criteria</small>"]:::held
    n209["Same input, same answer<br/><small>Requirement</small>"]:::held
    n210["Criteria of the same answer<br/><small>Acceptance criteria</small>"]:::held
    n211["Kinds and views that can be trusted<br/><small>Goal</small>"]:::neutral
    n212["Without evidence, the status is unknown<br/><small>Requirement</small>"]:::held
    n213["Criteria of the status without evidence<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph libraries["Trame · Libraries"]
    n214["What belongs to a library<br/><small>Requirement</small>"]:::held
    n215["Criteria of what belongs to a library<br/><small>Acceptance criteria</small>"]:::held
    n216["Names of a library's releases<br/><small>Decision</small>"]:::neutral
    n217["A release is settled<br/><small>Requirement</small>"]:::held
    n218["Criteria of a settled release<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph messages["Trame · Messages"]
    n219["Messages of an advance<br/><small>Message catalog</small>"]:::neutral
    n220["Messages of the commands<br/><small>Message catalog</small>"]:::neutral
    n221["Messages of the compiler<br/><small>Message catalog</small>"]:::neutral
    n222["A catalog counts in its language<br/><small>Architecture decision</small>"]:::held
    n223["Messages of the drivers<br/><small>Message catalog</small>"]:::neutral
    n224["Words of Trame's views<br/><small>Message catalog</small>"]:::neutral
    n225["Words of the kinds<br/><small>Message catalog</small>"]:::neutral
    n226["Language<br/><small>Decision</small>"]:::neutral
    n227["Messages of the laws<br/><small>Message catalog</small>"]:::neutral
    n228["Messages of the outputs<br/><small>Message catalog</small>"]:::neutral
    n229["Messages of the platform<br/><small>Message catalog</small>"]:::neutral
    n230["Messages of the scenarios<br/><small>Message catalog</small>"]:::neutral
    n231["Messages of the views<br/><small>Message catalog</small>"]:::neutral
    n232["Words of the views<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Trame · Packages"]
    n233["Grammar of Bash<br/><small>Package</small>"]:::unknown
    n234["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n235["Grammar of CSS<br/><small>Package</small>"]:::held
    n236["The renderers of documents<br/><small>Package</small>"]:::neutral
    n237["esbuild<br/><small>Package</small>"]:::held
    n238["The commands every project runs<br/><small>Package</small>"]:::neutral
    n239["Grammar of HCL<br/><small>Package</small>"]:::held
    n240["Grammar of HTML<br/><small>Package</small>"]:::held
    n241["The judgment<br/><small>Package</small>"]:::neutral
    n242["The questions of the machine<br/><small>Package</small>"]:::neutral
    n243["Types of Node.js<br/><small>Package</small>"]:::held
    n244["npm's lockfile<br/><small>Standard</small>"]:::neutral
    n245["Audit of the packages<br/><small>Decision</small>"]:::neutral
    n246["The people of the repository<br/><small>Package</small>"]:::neutral
    n247["The standard library<br/><small>Package</small>"]:::neutral
    n248["tsx<br/><small>Package</small>"]:::held
    n249["Grammar of TypeScript<br/><small>Package</small>"]:::held
    n250["TypeScript<br/><small>Package</small>"]:::held
    n251["Order of versions<br/><small>Function</small>"]:::held
    n252["web-tree-sitter<br/><small>Package</small>"]:::held
    n253["Grammar of YAML<br/><small>Package</small>"]:::unknown
  end
  subgraph page["Trame · The page"]
    n254["Bundle of the page<br/><small>Decision</small>"]:::neutral
    n255["How the engine makes a page<br/><small>Technical choice</small>"]:::held
    n256["The page's program<br/><small>Decision</small>"]:::neutral
    n257["The page is the library's<br/><small>Architecture decision</small>"]:::held
  end
  subgraph platform["Trame · Platform"]
    n258["Amendments go in the sources<br/><small>Technical choice</small>"]:::held
    n259["The TypeScript compiler reads the declarations<br/><small>Technical choice</small>"]:::held
    n260["System files, for reading<br/><small>Implementation</small>"]:::unknown
    n261["Trees on disk<br/><small>Implementation</small>"]:::unknown
    n262["System files, for writing<br/><small>Implementation</small>"]:::unknown
    n263["Each origin its source<br/><small>Technical choice</small>"]:::held
    n264["Where the engine's own files are<br/><small>Decision</small>"]:::neutral
    n265["The engine's own files sit beside its code<br/><small>Technical choice</small>"]:::held
    n266["esbuild<br/><small>Implementation</small>"]:::unknown
    n267["esbuild bundles the page's program<br/><small>Technical choice</small>"]:::unknown
    n268["Example process<br/><small>Function</small>"]:::held
    n269["Example project<br/><small>Decision</small>"]:::neutral
    n270["Scenarios write in memory, over the disk<br/><small>Technical choice</small>"]:::held
    n271["Scenarios run in memory<br/><small>Technical choice</small>"]:::held
    n272["Amendments in place<br/><small>Implementation</small>"]:::held
    n273["Lines shown on an exit in test<br/><small>Decision</small>"]:::neutral
    n274["Packages by their local path<br/><small>Implementation</small>"]:::held
    n275["Packages from the local registry<br/><small>Implementation</small>"]:::held
    n276["Where the local registry is<br/><small>Decision</small>"]:::neutral
    n277["What the scenarios run is measured by V8<br/><small>Technical choice</small>"]:::held
    n278["What the scenarios run is measured by V8<br/><small>Architecture decision</small>"]:::held
    n279["Files in memory, over the disk<br/><small>Implementation</small>"]:::held
    n280["Temporary directories in memory<br/><small>Decision</small>"]:::neutral
    n281["Terminal in memory<br/><small>Function</small>"]:::held
    n282["Command line<br/><small>Implementation</small>"]:::held
    n283["SHA-256 hashes<br/><small>Implementation</small>"]:::held
    n284["On a machine, Node.js reads, writes and runs<br/><small>Technical choice</small>"]:::unknown
    n285["Node paths<br/><small>Implementation</small>"]:::held
    n286["NodePlatform<br/><small>Technical choice</small>"]:::held
    n287["Node process<br/><small>Implementation</small>"]:::unknown
    n288["Node programs<br/><small>Implementation</small>"]:::unknown
    n289["Node terminal<br/><small>Implementation</small>"]:::unknown
    n290["No installer in test<br/><small>Implementation</small>"]:::held
    n291["No registry in test<br/><small>Function</small>"]:::held
    n292["npm installs<br/><small>Implementation</small>"]:::unknown
    n293["npm's reports<br/><small>Implementation</small>"]:::unknown
    n294["The sources of the origins are chosen<br/><small>Architecture decision</small>"]:::held
    n295["The sources of each origin<br/><small>Port</small>"]:::neutral
    n296["Packages by their origin<br/><small>Implementation</small>"]:::held
    n297["Each package comes from where its reference says<br/><small>Technical choice</small>"]:::held
    n298["TypeScript compiler<br/><small>Implementation</small>"]:::held
    n299["Results kept in the process<br/><small>Implementation</small>"]:::held
    n300["A run is kept while what it reads is as it was<br/><small>Technical choice</small>"]:::held
    n301["Runs kept in the process<br/><small>Implementation</small>"]:::held
    n302["In the scenarios, runs are kept in the process<br/><small>Technical choice</small>"]:::held
    n303["On a machine, runs are kept on disk<br/><small>Technical choice</small>"]:::unknown
    n304["Runs kept on disk<br/><small>Implementation</small>"]:::unknown
    n305["Stopped clock<br/><small>Function</small>"]:::held
    n306["System clock<br/><small>Implementation</small>"]:::unknown
    n307["Day of the scenarios<br/><small>Decision</small>"]:::neutral
    n308["Time of the scenarios<br/><small>Decision</small>"]:::neutral
    n309["Trame's prelude<br/><small>Implementation</small>"]:::held
    n310["tree-sitter reads the bodies<br/><small>Technical choice</small>"]:::unknown
    n311["tsx loader<br/><small>Implementation</small>"]:::held
    n312["tsx runs TypeScript<br/><small>Technical choice</small>"]:::held
    n313["Runner of TypeScript<br/><small>Decision</small>"]:::neutral
    n314["V8's coverage<br/><small>Implementation</small>"]:::held
    n315["tree-sitter in WebAssembly<br/><small>Implementation</small>"]:::unknown
  end
  subgraph principles["Trame · Principles"]
    n316["Who acts is declared<br/><small>Architecture decision</small>"]:::held
    n317["An amendment sits beside the value it changes<br/><small>Architecture decision</small>"]:::held
    n318["A change to a node is a claim<br/><small>Architecture decision</small>"]:::held
    n319["Trame runs the commands libraries offer<br/><small>Architecture decision</small>"]:::unknown
    n320["The data a product carries is a dataset<br/><small>Architecture decision</small>"]:::held
    n321["A product is delivered by a node of the graph<br/><small>Architecture decision</small>"]:::held
    n322["The engine: a graph like any product's<br/><small>Architecture decision</small>"]:::held
    n323["The engine is a provider, for Trame too<br/><small>Architecture decision</small>"]:::unknown
    n324["Every choice is a strategy of its domain<br/><small>Architecture decision</small>"]:::held
    n325["A literal in a body is an error<br/><small>Architecture decision</small>"]:::held
    n326["Evidence is sealed<br/><small>Architecture decision</small>"]:::held
    n327["Generations: frozen engines<br/><small>Architecture decision</small>"]:::held
    n328["The graph is written in TypeScript<br/><small>Architecture decision</small>"]:::held
    n329["The graph: the description of a product<br/><small>Architecture decision</small>"]:::held
    n330["The source carries the history<br/><small>Architecture decision</small>"]:::held
    n331["A key is made of its parts<br/><small>Architecture decision</small>"]:::held
    n332["A library is a Trame project, imported by path<br/><small>Architecture decision</small>"]:::held
    n333["A library is imported by its name<br/><small>Architecture decision</small>"]:::held
    n334["Every question of the machine is an add-on<br/><small>Architecture decision</small>"]:::unknown
    n335["Code holds no hidden decision<br/><small>Architecture decision</small>"]:::held
    n336["The prelude and the compiler know no kind of node<br/><small>Architecture decision</small>"]:::held
    n337["A literal in a kind or a view is an error<br/><small>Architecture decision</small>"]:::held
    n338["One output for each reader<br/><small>Architecture decision</small>"]:::held
    n339["The traversal API is the only way to read the graph<br/><small>Architecture decision</small>"]:::held
    n340["A package is used by its name<br/><small>Architecture decision</small>"]:::held
    n341["What a command does is played in memory first<br/><small>Architecture decision</small>"]:::held
    n342["The prelude: the runtime of the language<br/><small>Architecture decision</small>"]:::held
    n343["A run is kept while what it reads is as it was<br/><small>Architecture decision</small>"]:::unknown
    n344["Trame's SDLC runs with std's tooling<br/><small>Architecture decision</small>"]:::unknown
    n345["A version ships through the graph<br/><small>Architecture decision</small>"]:::unknown
    n346["A technology is chosen in one node<br/><small>Architecture decision</small>"]:::unknown
    n347["Trame builds Trame<br/><small>Architecture decision</small>"]:::held
    n348["An undecided value blocks; it does not crash<br/><small>Architecture decision</small>"]:::held
    n349["Without evidence, a status is unknown<br/><small>Architecture decision</small>"]:::held
    n350["Kinds and views: the vocabulary, as reviewed files<br/><small>Architecture decision</small>"]:::held
    n351["The words are in catalogs<br/><small>Architecture decision</small>"]:::held
  end
  subgraph product["Trame · Product"]
    n352["Candidate dates<br/><small>Decision</small>"]:::neutral
    n353["Claim sets<br/><small>Decision</small>"]:::neutral
    n354["A specification that runs<br/><small>Goal</small>"]:::neutral
    n355["A technology is changed in one node<br/><small>Goal</small>"]:::neutral
    n356["Nodes drawn per kind<br/><small>Decision</small>"]:::neutral
    n357["Owners drawn at random<br/><small>Decision</small>"]:::neutral
    n358["Values drawn by the laws<br/><small>Decision</small>"]:::neutral
    n359["Sort problems by severity<br/><small>Requirement</small>"]:::held
    n360["Criteria of the sort by severity<br/><small>Acceptance criteria</small>"]:::held
    n361["A single source of truth<br/><small>Goal</small>"]:::neutral
    n362["Every choice is a strategy of its domain<br/><small>Goal</small>"]:::neutral
    n363["Values drawn by the laws of a structure<br/><small>Decision</small>"]:::neutral
    n364["What is generic is written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Trame · Releases"]
    n365["Generation 1<br/><small>Release</small>"]:::neutral
    n366["Generation 10<br/><small>Release</small>"]:::neutral
    n367["Generation 100<br/><small>Release</small>"]:::neutral
    n368["Generation 101<br/><small>Release</small>"]:::neutral
    n369["Generation 102<br/><small>Release</small>"]:::neutral
    n370["Generation 103<br/><small>Release</small>"]:::neutral
    n371["Generation 104<br/><small>Release</small>"]:::neutral
    n372["Generation 105<br/><small>Release</small>"]:::neutral
    n373["Generation 106<br/><small>Release</small>"]:::neutral
    n374["Generation 107<br/><small>Release</small>"]:::neutral
    n375["Generation 108<br/><small>Release</small>"]:::neutral
    n376["Generation 109<br/><small>Release</small>"]:::neutral
    n377["Generation 11<br/><small>Release</small>"]:::neutral
    n378["Generation 110<br/><small>Release</small>"]:::neutral
    n379["Generation 111<br/><small>Release</small>"]:::neutral
    n380["Generation 112<br/><small>Release</small>"]:::neutral
    n381["Generation 113<br/><small>Release</small>"]:::neutral
    n382["Generation 114<br/><small>Release</small>"]:::neutral
    n383["Generation 115<br/><small>Release</small>"]:::neutral
    n384["Generation 116<br/><small>Release</small>"]:::neutral
    n385["Generation 117<br/><small>Release</small>"]:::neutral
    n386["Generation 118<br/><small>Release</small>"]:::neutral
    n387["Generation 119<br/><small>Release</small>"]:::neutral
    n388["Generation 12<br/><small>Release</small>"]:::neutral
    n389["Generation 120<br/><small>Release</small>"]:::neutral
    n390["Generation 121<br/><small>Release</small>"]:::neutral
    n391["Generation 122<br/><small>Release</small>"]:::neutral
    n392["Generation 123<br/><small>Release</small>"]:::neutral
    n393["Generation 124<br/><small>Release</small>"]:::neutral
    n394["Generation 125<br/><small>Release</small>"]:::neutral
    n395["Generation 126<br/><small>Release</small>"]:::neutral
    n396["Generation 127<br/><small>Release</small>"]:::neutral
    n397["Generation 128<br/><small>Release</small>"]:::neutral
    n398["Generation 129<br/><small>Release</small>"]:::neutral
    n399["Generation 13<br/><small>Release</small>"]:::neutral
    n400["Generation 130<br/><small>Release</small>"]:::neutral
    n401["Generation 131<br/><small>Release</small>"]:::neutral
    n402["Generation 132<br/><small>Release</small>"]:::neutral
    n403["Generation 133<br/><small>Release</small>"]:::neutral
    n404["Generation 134<br/><small>Release</small>"]:::neutral
    n405["Generation 135<br/><small>Release</small>"]:::neutral
    n406["Generation 136<br/><small>Release</small>"]:::neutral
    n407["Generation 137<br/><small>Release</small>"]:::neutral
    n408["Generation 138<br/><small>Release</small>"]:::neutral
    n409["Generation 139<br/><small>Release</small>"]:::neutral
    n410["Generation 14<br/><small>Release</small>"]:::neutral
    n411["Generation 140<br/><small>Release</small>"]:::neutral
    n412["Generation 141<br/><small>Release</small>"]:::neutral
    n413["Generation 142<br/><small>Release</small>"]:::neutral
    n414["Generation 143<br/><small>Release</small>"]:::neutral
    n415["Generation 144<br/><small>Release</small>"]:::neutral
    n416["Generation 145<br/><small>Release</small>"]:::neutral
    n417["Generation 146<br/><small>Release</small>"]:::neutral
    n418["Generation 147<br/><small>Release</small>"]:::neutral
    n419["Generation 148<br/><small>Release</small>"]:::neutral
    n420["Generation 149<br/><small>Release</small>"]:::neutral
    n421["Generation 15<br/><small>Release</small>"]:::neutral
    n422["Generation 150<br/><small>Release</small>"]:::neutral
    n423["Generation 151<br/><small>Release</small>"]:::neutral
    n424["Generation 152<br/><small>Release</small>"]:::neutral
    n425["Generation 153<br/><small>Release</small>"]:::neutral
    n426["Generation 154<br/><small>Release</small>"]:::neutral
    n427["Generation 155<br/><small>Release</small>"]:::neutral
    n428["Generation 156<br/><small>Release</small>"]:::neutral
    n429["Generation 16<br/><small>Release</small>"]:::neutral
    n430["Generation 17<br/><small>Release</small>"]:::neutral
    n431["Generation 18<br/><small>Release</small>"]:::neutral
    n432["Generation 19<br/><small>Release</small>"]:::neutral
    n433["Generation 2<br/><small>Release</small>"]:::neutral
    n434["Generation 20<br/><small>Release</small>"]:::neutral
    n435["Generation 21<br/><small>Release</small>"]:::neutral
    n436["Generation 22<br/><small>Release</small>"]:::neutral
    n437["Generation 23<br/><small>Release</small>"]:::neutral
    n438["Generation 24<br/><small>Release</small>"]:::neutral
    n439["Generation 25<br/><small>Release</small>"]:::neutral
    n440["Generation 26<br/><small>Release</small>"]:::neutral
    n441["Generation 27<br/><small>Release</small>"]:::neutral
    n442["Generation 28<br/><small>Release</small>"]:::neutral
    n443["Generation 29<br/><small>Release</small>"]:::neutral
    n444["Generation 3<br/><small>Release</small>"]:::neutral
    n445["Generation 30<br/><small>Release</small>"]:::neutral
    n446["Generation 31<br/><small>Release</small>"]:::neutral
    n447["Generation 32<br/><small>Release</small>"]:::neutral
    n448["Generation 33<br/><small>Release</small>"]:::neutral
    n449["Generation 34<br/><small>Release</small>"]:::neutral
    n450["Generation 35<br/><small>Release</small>"]:::neutral
    n451["Generation 36<br/><small>Release</small>"]:::neutral
    n452["Generation 37<br/><small>Release</small>"]:::neutral
    n453["Generation 38<br/><small>Release</small>"]:::neutral
    n454["Generation 39<br/><small>Release</small>"]:::neutral
    n455["Generation 4<br/><small>Release</small>"]:::neutral
    n456["Generation 40<br/><small>Release</small>"]:::neutral
    n457["Generation 41<br/><small>Release</small>"]:::neutral
    n458["Generation 42<br/><small>Release</small>"]:::neutral
    n459["Generation 43<br/><small>Release</small>"]:::neutral
    n460["Generation 44<br/><small>Release</small>"]:::neutral
    n461["Generation 45<br/><small>Release</small>"]:::neutral
    n462["Generation 46<br/><small>Release</small>"]:::neutral
    n463["Generation 47<br/><small>Release</small>"]:::neutral
    n464["Generation 48<br/><small>Release</small>"]:::neutral
    n465["Generation 49<br/><small>Release</small>"]:::neutral
    n466["Generation 5<br/><small>Release</small>"]:::neutral
    n467["Generation 50<br/><small>Release</small>"]:::neutral
    n468["Generation 51<br/><small>Release</small>"]:::neutral
    n469["Generation 52<br/><small>Release</small>"]:::neutral
    n470["Generation 53<br/><small>Release</small>"]:::neutral
    n471["Generation 54<br/><small>Release</small>"]:::neutral
    n472["Generation 55<br/><small>Release</small>"]:::neutral
    n473["Generation 56<br/><small>Release</small>"]:::neutral
    n474["Generation 57<br/><small>Release</small>"]:::neutral
    n475["Generation 58<br/><small>Release</small>"]:::neutral
    n476["Generation 59<br/><small>Release</small>"]:::neutral
    n477["Generation 6<br/><small>Release</small>"]:::neutral
    n478["Generation 60<br/><small>Release</small>"]:::neutral
    n479["Generation 61<br/><small>Release</small>"]:::neutral
    n480["Generation 62<br/><small>Release</small>"]:::neutral
    n481["Generation 63<br/><small>Release</small>"]:::neutral
    n482["Generation 64<br/><small>Release</small>"]:::neutral
    n483["Generation 65<br/><small>Release</small>"]:::neutral
    n484["Generation 66<br/><small>Release</small>"]:::neutral
    n485["Generation 67<br/><small>Release</small>"]:::neutral
    n486["Generation 68<br/><small>Release</small>"]:::neutral
    n487["Generation 69<br/><small>Release</small>"]:::neutral
    n488["Generation 7<br/><small>Release</small>"]:::neutral
    n489["Generation 70<br/><small>Release</small>"]:::neutral
    n490["Generation 71<br/><small>Release</small>"]:::neutral
    n491["Generation 72<br/><small>Release</small>"]:::neutral
    n492["Generation 73<br/><small>Release</small>"]:::neutral
    n493["Generation 74<br/><small>Release</small>"]:::neutral
    n494["Generation 75<br/><small>Release</small>"]:::neutral
    n495["Generation 76<br/><small>Release</small>"]:::neutral
    n496["Generation 77<br/><small>Release</small>"]:::neutral
    n497["Generation 78<br/><small>Release</small>"]:::neutral
    n498["Generation 79<br/><small>Release</small>"]:::neutral
    n499["Generation 8<br/><small>Release</small>"]:::neutral
    n500["Generation 80<br/><small>Release</small>"]:::neutral
    n501["Generation 81<br/><small>Release</small>"]:::neutral
    n502["Generation 82<br/><small>Release</small>"]:::neutral
    n503["Generation 83<br/><small>Release</small>"]:::neutral
    n504["Generation 84<br/><small>Release</small>"]:::neutral
    n505["Generation 85<br/><small>Release</small>"]:::neutral
    n506["Generation 86<br/><small>Release</small>"]:::neutral
    n507["Generation 87<br/><small>Release</small>"]:::neutral
    n508["Generation 88<br/><small>Release</small>"]:::neutral
    n509["Generation 89<br/><small>Release</small>"]:::neutral
    n510["Generation 9<br/><small>Release</small>"]:::neutral
    n511["Generation 90<br/><small>Release</small>"]:::neutral
    n512["Generation 91<br/><small>Release</small>"]:::neutral
    n513["Generation 92<br/><small>Release</small>"]:::neutral
    n514["Generation 93<br/><small>Release</small>"]:::neutral
    n515["Generation 94<br/><small>Release</small>"]:::neutral
    n516["Generation 95<br/><small>Release</small>"]:::neutral
    n517["Generation 96<br/><small>Release</small>"]:::neutral
    n518["Generation 97<br/><small>Release</small>"]:::neutral
    n519["Generation 98<br/><small>Release</small>"]:::neutral
    n520["Generation 99<br/><small>Release</small>"]:::neutral
  end
  subgraph rendering["Trame · Rendering"]
    n521["The formats of a command's documents<br/><small>Technical choice</small>"]:::held
    n522["Documents in Markdown<br/><small>Technical choice</small>"]:::held
    n523["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n524["Kinds and views say what; renderers say how<br/><small>Architecture decision</small>"]:::held
    n525["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n526["The page in HTML<br/><small>Technical choice</small>"]:::held
    n527["Trame's documents, rendered by the library of documents<br/><small>Architecture decision</small>"]:::held
    n528["Figures in the terminal, as text<br/><small>Technical choice</small>"]:::held
    n529["The terminal in plain text<br/><small>Technical choice</small>"]:::held
  end
  subgraph scenarios["Trame · Scenarios"]
    n530["Add-ons, in the order chosen<br/><small>Scenario</small>"]:::held
    n531["What an audience asks is written before the body<br/><small>Scenario</small>"]:::held
    n532["An entry point for callers to identify, in the example<br/><small>Decision</small>"]:::neutral
    n533["A body amended runs amended<br/><small>Scenario</small>"]:::held
    n534["A day an amendment of a body is in force<br/><small>Decision</small>"]:::neutral
    n535["Each branch classed by what decides it<br/><small>Scenario</small>"]:::held
    n536["Branches to class<br/><small>Decision</small>"]:::neutral
    n537["The described engine compiles the example<br/><small>Scenario</small>"]:::held
    n538["V8 counts each way<br/><small>Scenario</small>"]:::held
    n539["The documents write in the decided language<br/><small>Scenario</small>"]:::held
    n540["How the documents write what they show, checked<br/><small>Decision</small>"]:::neutral
    n541["EngineReckons<br/><small>Scenario</small>"]:::held
    n542["Shape of the example<br/><small>Decision</small>"]:::neutral
    n543["C7: the example plays signing in and being admitted (SignedInDrivers), and the rules that guard a reservation (GuardedByRules)<br/><small>Amendment</small>"]:::neutral
    n544["Expected differences on the example<br/><small>Decision</small>"]:::neutral
    n545["The names the sample add-ons give, and the order a choice gives them in: the second first.<br/><small>Decision</small>"]:::neutral
    n546["The first sample add-on<br/><small>Function</small>"]:::held
    n547["The graph as before<br/><small>Scenario</small>"]:::held
    n548["An entry point guarded by rules, in the example<br/><small>Decision</small>"]:::neutral
    n549["The rules that guard an entry point are built with it<br/><small>Scenario</small>"]:::held
    n550["What the scenario of the judgment answers<br/><small>Decision</small>"]:::neutral
    n551["A project judges harder, never softer<br/><small>Scenario</small>"]:::held
    n552["The laws of the kinds hold<br/><small>Scenario</small>"]:::held
    n553["What the engine's reckoning is checked with<br/><small>Decision</small>"]:::neutral
    n554["A sample extension point<br/><small>Port</small>"]:::neutral
    n555["The sample add-ons, second first<br/><small>Technical choice</small>"]:::held
    n556["The second sample add-on<br/><small>Function</small>"]:::held
  end
  subgraph sdlc["Trame · SDLC"]
    n557["Advance<br/><small>Entry point</small>"]:::held
    n558["A generation advanced in one command<br/><small>Scenario</small>"]:::held
    n559["Who advances, and what changes<br/><small>Decision</small>"]:::neutral
    n560["Set the repository's settings<br/><small>Entry point</small>"]:::held
    n561["The decisions of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n562["The rules of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n563["GitHub merges once it holds, asked in a session<br/><small>Technical choice</small>"]:::unknown
    n564["GitHub merges once it holds, asked by its command line<br/><small>Technical choice</small>"]:::unknown
    n565["The candidate is checked by programs<br/><small>Obligation</small>"]:::neutral
    n566["The candidate plays the laws<br/><small>Check</small>"]:::unknown
    n567["The candidate runs on the machine<br/><small>Check</small>"]:::unknown
    n568["The commands Trame takes from std<br/><small>Technical choice</small>"]:::held
    n569["The commands Trame takes from libs/commands<br/><small>Technical choice</small>"]:::unknown
    n570["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n571["The candidate engine<br/><small>Artefact</small>"]:::unknown
    n572["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n573["The engine is verified<br/><small>Obligation</small>"]:::neutral
    n574["How a generation is made<br/><small>Policy</small>"]:::neutral
    n575["The graph page<br/><small>Artefact</small>"]:::unknown
    n576["How the graph page is opened<br/><small>Decision</small>"]:::neutral
    n577["The graph page opens<br/><small>Check</small>"]:::unknown
    n578["What the scenario of the graph page shows<br/><small>Decision</small>"]:::neutral
    n579["What the graph page is asked<br/><small>Function</small>"]:::held
    n580["How a generation advances<br/><small>Decision</small>"]:::neutral
    n581["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n582["The language serves what it says<br/><small>Obligation</small>"]:::neutral
    n583["The machine has what Trame needs<br/><small>Check</small>"]:::unknown
    n584["How the repository merges into main<br/><small>Decision</small>"]:::neutral
    n585["D2, decided on 4 and 5 December: the repository's site is published on GitHub Pages by its workflow (SiteWorkflow)<br/><small>Amendment</small>"]:::neutral
    n586["C7: libs/access is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n587["Trame's maintainers<br/><small>Role</small>"]:::neutral
    n588["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n589["How a change merges<br/><small>Policy</small>"]:::neutral
    n590["The next generation<br/><small>Shipment</small>"]:::unknown
    n591["One site, made from the graphs<br/><small>Architecture decision</small>"]:::unknown
    n592["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
    n593["Open the graph page<br/><small>Entry point</small>"]:::held
    n594["Trame's settings, as std's commands read them<br/><small>Scenario</small>"]:::held
    n595["The machines Trame runs on<br/><small>Decision</small>"]:::neutral
    n596["What the machine runs, for Trame<br/><small>Function</small>"]:::unknown
    n597["How a version is carried across Trame's repository<br/><small>Function</small>"]:::held
    n598["How Trame's pull requests are opened<br/><small>Function</small>"]:::held
    n599["Trame's settings in the scenarios<br/><small>Technical choice</small>"]:::held
    n600["How Trame's site is made<br/><small>Function</small>"]:::held
    n601["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n602["trame plan runs in the engine<br/><small>Check</small>"]:::unknown
    n603["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n604["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n605["Read the repository's settings<br/><small>Entry point</small>"]:::held
    n606["The repository's projects<br/><small>Decision</small>"]:::neutral
    n607["C7: libs/access is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n608["The repository is read from GitHub<br/><small>Check</small>"]:::unknown
    n609["The repository left by hand, in the scenario<br/><small>Decision</small>"]:::neutral
    n610["The repository as decided<br/><small>Shipment</small>"]:::unknown
    n611["The repository's work on a machine<br/><small>Technical choice</small>"]:::unknown
    n612["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n613["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n614["The SDLC on the machine<br/><small>Technical choice</small>"]:::unknown
    n615["What the programs of Trame's SDLC say<br/><small>Message catalog</small>"]:::neutral
    n616["How the repository is set<br/><small>Policy</small>"]:::neutral
    n617["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
    n618["The repository's site<br/><small>Artefact</small>"]:::unknown
    n619["The way of the site<br/><small>Policy</small>"]:::neutral
    n620["The site Trame takes from std<br/><small>Technical choice</small>"]:::held
    n621["When the site is made on GitHub<br/><small>Decision</small>"]:::neutral
    n622["C7: libs/access is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n623["The site on GitHub Pages<br/><small>Shipment</small>"]:::unknown
    n624["What the repository's site holds<br/><small>Decision</small>"]:::neutral
    n625["The site's workflow<br/><small>Artefact</small>"]:::unknown
    n626["The engine<br/><small>Artefact</small>"]:::unknown
    n627["Trame's repository<br/><small>Decision</small>"]:::neutral
    n628["Trame's SDLC<br/><small>Component</small>"]:::neutral
    n629["What the machine must also have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph shipping["Trame · Shipping"]
    n630["The fingerprint of a program<br/><small>Decision</small>"]:::neutral
    n631["Who a program is given<br/><small>Function</small>"]:::held
    n632["Evidence of the SDLC<br/><small>Function</small>"]:::held
    n633["Evidence sealed by attribution<br/><small>Technical choice</small>"]:::held
    n634["The plan of a run elsewhere<br/><small>Function</small>"]:::held
    n635["Ship only what holds<br/><small>Requirement</small>"]:::held
    n636["Criteria of shipping only what holds<br/><small>Acceptance criteria</small>"]:::held
    n637["Where the SDLC's evidence is kept<br/><small>Decision</small>"]:::neutral
  end
  subgraph standards["Trame · Standards"]
    n638["The inspector protocol<br/><small>Standard</small>"]:::neutral
    n639["Source maps<br/><small>Standard</small>"]:::neutral
    n640["tree-sitter API<br/><small>Standard</small>"]:::neutral
    n641["TypeScript compiler API<br/><small>Standard</small>"]:::neutral
  end
  subgraph syntax["Trame · Syntax"]
    n642["What the engine's analyses answer<br/><small>Decision</small>"]:::neutral
    n643["What a check answered by a query reads<br/><small>Decision</small>"]:::neutral
    n644["Checks of a body<br/><small>Function</small>"]:::held
    n645["Captures<br/><small>Standard</small>"]:::neutral
    n646["Categories of literals<br/><small>Decision</small>"]:::neutral
    n647["How a literal is shown<br/><small>Decision</small>"]:::neutral
    n648["Roles of a literal<br/><small>Message catalog</small>"]:::neutral
    n649["tree-sitter says what it keeps aside<br/><small>Architecture decision</small>"]:::held
    n650["Every language is read alike, with tree-sitter<br/><small>Architecture decision</small>"]:::held
    n651["std's languages, read by the engine<br/><small>Technical choice</small>"]:::held
    n652["Syntax reader<br/><small>Function</small>"]:::held
  end
  subgraph terraform["Trame · Terraform"]
    n653["Attribute<br/><small>Syntax element</small>"]:::held
    n654["Comment<br/><small>Syntax element</small>"]:::held
    n655["Text<br/><small>Syntax element</small>"]:::held
    n656["HCL<br/><small>Standard</small>"]:::neutral
    n657["Value<br/><small>Syntax element</small>"]:::held
    n658["Module call<br/><small>Syntax element</small>"]:::held
    n659["Terraform<br/><small>Language</small>"]:::held
    n660["Checks of a Terraform module<br/><small>Function</small>"]:::held
    n661["What Terraform's resources may do<br/><small>Decision</small>"]:::neutral
    n662["Terraform modules<br/><small>Standard</small>"]:::neutral
    n663["Terraform's types<br/><small>Standard</small>"]:::neutral
    n664["Terraform writer<br/><small>Function</small>"]:::held
  end
  subgraph typescript["Trame · TypeScript"]
    n665["Names of a program<br/><small>Decision</small>"]:::neutral
    n666["TypeScript writer<br/><small>Function</small>"]:::held
  end
  n30 -->|Deployed in| n13
  n30 -->|Deployed in| n29
  n30 -->|Depends on| n5
  n33 -->|Serves| n362
  n33 -->|Depends on| n42
  n33 -->|Depends on| n35
  n33 -->|Depends on| n37
  n36 -->|Serves| n362
  n36 -->|Applied by| n37
  n36 -->|Applied by| n33
  n38 -->|Serves| n362
  n38 -->|Applied by| n34
  n38 -->|Applied by| n42
  n38 -->|Applied by| n35
  n38 -->|Applied by| n33
  n39 -->|Serves| n354
  n39 -->|Depends on| n40
  n43 -->|Serves| n354
  n43 -->|Applied by| n44
  n44 -->|In| n1
  n44 -->|Serves| n355
  n45 -->|Verifies| n109
  n45 -->|Verifies| n100
  n45 -->|In| n29
  n45 -->|Depends on| n109
  n45 -->|Depends on| n32
  n45 -->|Depends on| n20
  n45 -->|Depends on| n18
  n45 -->|Depends on| n126
  n45 -->|Depends on| n637
  n45 -->|Depends on| n46
  n45 -->|Depends on| n130
  n45 -->|Depends on| n230
  n47 -->|Verifies| n90
  n47 -->|Verifies| n160
  n47 -->|In| n29
  n47 -->|Depends on| n90
  n47 -->|Depends on| n21
  n47 -->|Depends on| n32
  n47 -->|Depends on| n28
  n47 -->|Depends on| n20
  n47 -->|Depends on| n18
  n47 -->|Depends on| n126
  n47 -->|Depends on| n6
  n47 -->|Depends on| n8
  n47 -->|Depends on| n130
  n47 -->|Depends on| n219
  n47 -->|Depends on| n48
  n47 -->|Depends on| n230
  n51 -->|Verifies| n652
  n51 -->|Verifies| n644
  n51 -->|Verifies| n315
  n51 -->|In| n29
  n51 -->|Depends on| n652
  n51 -->|Depends on| n644
  n51 -->|Depends on| n52
  n51 -->|Depends on| n223
  n51 -->|Depends on| n230
  n53 -->|Verifies| n282
  n53 -->|Verifies| n281
  n53 -->|In| n29
  n53 -->|Depends on| n5
  n53 -->|Depends on| n28
  n53 -->|Depends on| n130
  n53 -->|Depends on| n88
  n53 -->|Depends on| n229
  n53 -->|Depends on| n230
  n54 -->|Verifies| n93
  n54 -->|Verifies| n94
  n54 -->|Verifies| n154
  n54 -->|Verifies| n666
  n54 -->|Verifies| n664
  n54 -->|Verifies| n191
  n54 -->|Verifies| n305
  n54 -->|In| n29
  n54 -->|Depends on| n93
  n54 -->|Depends on| n32
  n54 -->|Depends on| n28
  n54 -->|Depends on| n130
  n54 -->|Depends on| n126
  n54 -->|Depends on| n50
  n54 -->|Depends on| n123
  n54 -->|Depends on| n220
  n54 -->|Depends on| n230
  n55 -->|Verifies| n114
  n55 -->|In| n29
  n55 -->|Depends on| n114
  n55 -->|Depends on| n21
  n55 -->|Depends on| n32
  n55 -->|Depends on| n130
  n55 -->|Depends on| n50
  n55 -->|Depends on| n81
  n55 -->|Depends on| n230
  n56 -->|Verifies| n108
  n56 -->|In| n29
  n56 -->|Depends on| n108
  n56 -->|Depends on| n32
  n56 -->|Depends on| n28
  n56 -->|Depends on| n20
  n56 -->|Depends on| n18
  n56 -->|Depends on| n126
  n56 -->|Depends on| n130
  n56 -->|Depends on| n220
  n56 -->|Depends on| n230
  n57 -->|Verifies| n98
  n57 -->|Verifies| n175
  n57 -->|Verifies| n301
  n57 -->|Verifies| n137
  n57 -->|Verifies| n138
  n57 -->|Verifies| n142
  n57 -->|Verifies| n149
  n57 -->|Verifies| n144
  n57 -->|Verifies| n146
  n57 -->|Verifies| n147
  n57 -->|Verifies| n148
  n57 -->|Verifies| n145
  n57 -->|Verifies| n143
  n57 -->|In| n29
  n57 -->|Depends on| n98
  n57 -->|Depends on| n21
  n57 -->|Depends on| n28
  n57 -->|Depends on| n139
  n57 -->|Depends on| n130
  n57 -->|Depends on| n220
  n57 -->|Depends on| n230
  n58 -->|Verifies| n105
  n58 -->|Verifies| n172
  n58 -->|Verifies| n158
  n58 -->|Verifies| n182
  n58 -->|In| n29
  n58 -->|Depends on| n105
  n58 -->|Depends on| n130
  n58 -->|Depends on| n126
  n58 -->|Depends on| n230
  n59 -->|Verifies| n99
  n59 -->|Verifies| n632
  n59 -->|In| n29
  n59 -->|Depends on| n99
  n59 -->|Depends on| n632
  n59 -->|Depends on| n8
  n59 -->|Depends on| n20
  n59 -->|Depends on| n18
  n59 -->|Depends on| n126
  n59 -->|Depends on| n3
  n59 -->|Depends on| n46
  n59 -->|Depends on| n76
  n59 -->|Depends on| n230
  n60 -->|Verifies| n109
  n60 -->|Verifies| n100
  n60 -->|In| n29
  n60 -->|Depends on| n109
  n60 -->|Depends on| n32
  n60 -->|Depends on| n20
  n60 -->|Depends on| n18
  n60 -->|Depends on| n126
  n60 -->|Depends on| n637
  n60 -->|Depends on| n76
  n60 -->|Depends on| n130
  n60 -->|Depends on| n230
  n61 -->|Verifies| n101
  n61 -->|In| n29
  n61 -->|Depends on| n101
  n61 -->|Depends on| n80
  n61 -->|Depends on| n230
  n62 -->|Verifies| n102
  n62 -->|In| n29
  n62 -->|Depends on| n102
  n62 -->|Depends on| n32
  n62 -->|Depends on| n130
  n62 -->|Depends on| n230
  n63 -->|Verifies| n156
  n63 -->|Verifies| n174
  n63 -->|In| n29
  n63 -->|Depends on| n156
  n63 -->|Depends on| n21
  n63 -->|Depends on| n20
  n63 -->|Depends on| n3
  n63 -->|Depends on| n82
  n63 -->|Depends on| n76
  n63 -->|Depends on| n632
  n63 -->|Depends on| n8
  n63 -->|Depends on| n230
  n64 -->|Verifies| n117
  n64 -->|In| n29
  n64 -->|Depends on| n117
  n64 -->|Depends on| n156
  n64 -->|Depends on| n181
  n64 -->|Depends on| n20
  n64 -->|Depends on| n28
  n64 -->|Depends on| n130
  n64 -->|Depends on| n220
  n64 -->|Depends on| n230
  n65 -->|Verifies| n96
  n65 -->|Verifies| n106
  n65 -->|Verifies| n103
  n65 -->|In| n29
  n65 -->|Depends on| n96
  n65 -->|Depends on| n103
  n65 -->|Depends on| n21
  n65 -->|Depends on| n28
  n65 -->|Depends on| n130
  n65 -->|Depends on| n76
  n65 -->|Depends on| n230
  n66 -->|Verifies| n112
  n66 -->|Verifies| n189
  n66 -->|Verifies| n275
  n66 -->|In| n29
  n66 -->|Depends on| n112
  n66 -->|Depends on| n21
  n66 -->|Depends on| n32
  n66 -->|Depends on| n28
  n66 -->|Depends on| n20
  n66 -->|Depends on| n18
  n66 -->|Depends on| n126
  n66 -->|Depends on| n82
  n66 -->|Depends on| n76
  n66 -->|Depends on| n130
  n66 -->|Depends on| n230
  n66 -->|Depends on| n637
  n67 -->|Verifies| n119
  n67 -->|Verifies| n296
  n67 -->|Verifies| n274
  n67 -->|Verifies| n290
  n67 -->|In| n29
  n67 -->|Depends on| n119
  n67 -->|Depends on| n21
  n67 -->|Depends on| n32
  n67 -->|Depends on| n6
  n67 -->|Depends on| n20
  n67 -->|Depends on| n18
  n67 -->|Depends on| n126
  n67 -->|Depends on| n82
  n67 -->|Depends on| n76
  n67 -->|Depends on| n130
  n67 -->|Depends on| n230
  n67 -->|Depends on| n125
  n68 -->|Verifies| n95
  n68 -->|Verifies| n291
  n68 -->|In| n29
  n68 -->|Depends on| n95
  n68 -->|Depends on| n21
  n68 -->|Depends on| n32
  n68 -->|Depends on| n28
  n68 -->|Depends on| n82
  n68 -->|Depends on| n130
  n68 -->|Depends on| n230
  n68 -->|Depends on| n245
  n69 -->|Verifies| n118
  n69 -->|Verifies| n296
  n69 -->|Verifies| n274
  n69 -->|In| n29
  n69 -->|Depends on| n118
  n69 -->|Depends on| n21
  n69 -->|Depends on| n32
  n69 -->|Depends on| n20
  n69 -->|Depends on| n18
  n69 -->|Depends on| n126
  n69 -->|Depends on| n82
  n69 -->|Depends on| n130
  n69 -->|Depends on| n230
  n70 -->|Verifies| n107
  n70 -->|In| n29
  n70 -->|Depends on| n107
  n70 -->|Depends on| n105
  n70 -->|Depends on| n130
  n70 -->|Depends on| n230
  n71 -->|Verifies| n97
  n71 -->|Verifies| n136
  n71 -->|In| n29
  n71 -->|Depends on| n97
  n71 -->|Depends on| n21
  n71 -->|Depends on| n32
  n71 -->|Depends on| n82
  n71 -->|Depends on| n76
  n71 -->|Depends on| n130
  n71 -->|Depends on| n230
  n73 -->|Verifies| n631
  n73 -->|In| n29
  n73 -->|Depends on| n631
  n73 -->|Depends on| n72
  n73 -->|Depends on| n130
  n73 -->|Depends on| n230
  n74 -->|Verifies| n96
  n74 -->|Verifies| n106
  n74 -->|Verifies| n103
  n74 -->|Verifies| n113
  n74 -->|In| n29
  n74 -->|Depends on| n96
  n74 -->|Depends on| n103
  n74 -->|Depends on| n106
  n74 -->|Depends on| n105
  n74 -->|Depends on| n21
  n74 -->|Depends on| n28
  n74 -->|Depends on| n130
  n74 -->|Depends on| n76
  n74 -->|Depends on| n220
  n74 -->|Depends on| n230
  n75 -->|Verifies| n104
  n75 -->|Verifies| n89
  n75 -->|Verifies| n116
  n75 -->|In| n29
  n75 -->|Depends on| n104
  n75 -->|Depends on| n21
  n75 -->|Depends on| n32
  n75 -->|Depends on| n20
  n75 -->|Depends on| n18
  n75 -->|Depends on| n128
  n75 -->|Depends on| n76
  n75 -->|Depends on| n130
  n75 -->|Depends on| n230
  n75 -->|Depends on| n133
  n75 -->|Depends on| n126
  n77 -->|Verifies| n104
  n77 -->|Verifies| n110
  n77 -->|Verifies| n116
  n77 -->|In| n29
  n77 -->|Depends on| n104
  n77 -->|Depends on| n21
  n77 -->|Depends on| n32
  n77 -->|Depends on| n20
  n77 -->|Depends on| n18
  n77 -->|Depends on| n126
  n77 -->|Depends on| n82
  n77 -->|Depends on| n76
  n77 -->|Depends on| n128
  n77 -->|Depends on| n187
  n77 -->|Depends on| n130
  n77 -->|Depends on| n230
  n77 -->|Depends on| n125
  n77 -->|Depends on| n133
  n78 -->|Verifies| n108
  n78 -->|Verifies| n169
  n78 -->|In| n29
  n78 -->|Depends on| n108
  n78 -->|Depends on| n8
  n78 -->|Depends on| n6
  n78 -->|Depends on| n28
  n78 -->|Depends on| n20
  n78 -->|Depends on| n18
  n78 -->|Depends on| n126
  n78 -->|Depends on| n130
  n78 -->|Depends on| n176
  n78 -->|Depends on| n49
  n78 -->|Depends on| n228
  n78 -->|Depends on| n230
  n79 -->|Verifies| n111
  n79 -->|Verifies| n275
  n79 -->|In| n29
  n79 -->|Depends on| n111
  n79 -->|Depends on| n21
  n79 -->|Depends on| n32
  n79 -->|Depends on| n130
  n79 -->|Depends on| n230
  n79 -->|Depends on| n125
  n79 -->|Depends on| n76
  n83 -->|Verifies| n115
  n83 -->|Verifies| n109
  n83 -->|Verifies| n100
  n83 -->|Verifies| n632
  n83 -->|Verifies| n177
  n83 -->|Verifies| n634
  n83 -->|Verifies| n283
  n83 -->|Verifies| n160
  n83 -->|In| n29
  n83 -->|Depends on| n115
  n83 -->|Depends on| n109
  n83 -->|Depends on| n21
  n83 -->|Depends on| n32
  n83 -->|Depends on| n28
  n83 -->|Depends on| n20
  n83 -->|Depends on| n18
  n83 -->|Depends on| n7
  n83 -->|Depends on| n8
  n83 -->|Depends on| n156
  n83 -->|Depends on| n3
  n83 -->|Depends on| n221
  n83 -->|Depends on| n126
  n83 -->|Depends on| n637
  n83 -->|Depends on| n82
  n83 -->|Depends on| n76
  n83 -->|Depends on| n130
  n83 -->|Depends on| n230
  n84 -->|Verifies| n115
  n84 -->|Verifies| n177
  n84 -->|In| n29
  n84 -->|Depends on| n115
  n84 -->|Depends on| n21
  n84 -->|Depends on| n28
  n84 -->|Depends on| n20
  n84 -->|Depends on| n18
  n84 -->|Depends on| n7
  n84 -->|Depends on| n8
  n84 -->|Depends on| n156
  n84 -->|Depends on| n3
  n84 -->|Depends on| n177
  n84 -->|Depends on| n220
  n84 -->|Depends on| n126
  n84 -->|Depends on| n637
  n84 -->|Depends on| n82
  n84 -->|Depends on| n76
  n84 -->|Depends on| n130
  n84 -->|Depends on| n230
  n85 -->|Verifies| n660
  n85 -->|In| n29
  n85 -->|Depends on| n652
  n85 -->|Depends on| n659
  n85 -->|Depends on| n660
  n85 -->|Depends on| n86
  n85 -->|Depends on| n230
  n87 -->|Verifies| n91
  n87 -->|Verifies| n92
  n87 -->|Verifies| n272
  n87 -->|In| n29
  n87 -->|Depends on| n91
  n87 -->|Depends on| n32
  n87 -->|Depends on| n20
  n87 -->|Depends on| n18
  n87 -->|Depends on| n130
  n87 -->|Depends on| n49
  n87 -->|Depends on| n230
  n89 -->|Serves| n354
  n89 -->|Depends on| n183
  n89 -->|Depends on| n220
  n90 -->|Serves| n354
  n90 -->|Part of| n30
  n90 -->|Depends on| n105
  n90 -->|Depends on| n160
  n90 -->|Depends on| n130
  n90 -->|Depends on| n126
  n90 -->|Depends on| n186
  n90 -->|Depends on| n184
  n90 -->|Depends on| n269
  n90 -->|Depends on| n307
  n90 -->|Depends on| n131
  n90 -->|Depends on| n22
  n90 -->|Depends on| n7
  n90 -->|Depends on| n6
  n90 -->|Depends on| n8
  n90 -->|Depends on| n18
  n90 -->|Depends on| n9
  n90 -->|Depends on| n161
  n90 -->|Depends on| n27
  n90 -->|Depends on| n220
  n90 -->|Depends on| n219
  n90 -->|Depends on| n187
  n90 -->|Depends on| n188
  n90 -->|Depends on| n190
  n90 -->|Depends on| n189
  n90 -->|Depends on| n3
  n90 -->|Depends on| n174
  n90 -->|Depends on| n125
  n91 -->|Serves| n361
  n91 -->|Part of| n30
  n91 -->|Depends on| n105
  n91 -->|Depends on| n92
  n91 -->|Depends on| n0
  n91 -->|Depends on| n27
  n91 -->|Depends on| n220
  n92 -->|Serves| n361
  n92 -->|Depends on| n105
  n92 -->|Depends on| n170
  n92 -->|Depends on| n19
  n92 -->|Depends on| n176
  n92 -->|Depends on| n174
  n92 -->|Depends on| n126
  n92 -->|Depends on| n18
  n92 -->|Depends on| n220
  n92 -->|Depends on| n120
  n93 -->|Serves| n354
  n93 -->|Part of| n30
  n93 -->|Depends on| n105
  n93 -->|Depends on| n94
  n93 -->|Depends on| n8
  n93 -->|Depends on| n18
  n93 -->|Depends on| n27
  n93 -->|Depends on| n220
  n94 -->|Serves| n354
  n94 -->|Depends on| n105
  n94 -->|Depends on| n154
  n94 -->|Depends on| n220
  n95 -->|Serves| n361
  n95 -->|Part of| n30
  n95 -->|Depends on| n105
  n95 -->|Depends on| n17
  n95 -->|Depends on| n245
  n95 -->|Depends on| n126
  n95 -->|Depends on| n6
  n95 -->|Depends on| n8
  n95 -->|Depends on| n18
  n95 -->|Depends on| n251
  n95 -->|Depends on| n27
  n95 -->|Depends on| n220
  n96 -->|Serves| n354
  n96 -->|Part of| n30
  n96 -->|Depends on| n130
  n96 -->|Depends on| n105
  n96 -->|Depends on| n113
  n96 -->|Depends on| n156
  n96 -->|Depends on| n181
  n96 -->|Depends on| n94
  n96 -->|Depends on| n106
  n96 -->|Depends on| n8
  n96 -->|Depends on| n18
  n96 -->|Depends on| n20
  n96 -->|Depends on| n27
  n96 -->|Depends on| n220
  n96 -->|Depends on| n92
  n96 -->|Depends on| n0
  n96 -->|Depends on| n107
  n96 -->|Depends on| n100
  n96 -->|Depends on| n99
  n96 -->|Depends on| n632
  n97 -->|Serves| n354
  n97 -->|Part of| n30
  n97 -->|Depends on| n105
  n97 -->|Depends on| n154
  n97 -->|Depends on| n94
  n97 -->|Depends on| n2
  n97 -->|Depends on| n136
  n97 -->|Depends on| n254
  n97 -->|Depends on| n135
  n97 -->|Depends on| n6
  n97 -->|Depends on| n8
  n97 -->|Depends on| n18
  n97 -->|Depends on| n27
  n97 -->|Depends on| n220
  n98 -->|Serves| n354
  n98 -->|Part of| n30
  n98 -->|Depends on| n105
  n98 -->|Depends on| n140
  n98 -->|Depends on| n27
  n98 -->|Depends on| n220
  n98 -->|Depends on| n89
  n99 -->|Serves| n635
  n99 -->|Depends on| n632
  n99 -->|Depends on| n6
  n99 -->|Depends on| n18
  n99 -->|Depends on| n220
  n100 -->|Serves| n635
  n100 -->|Depends on| n130
  n100 -->|Depends on| n632
  n100 -->|Depends on| n220
  n101 -->|Serves| n354
  n101 -->|Depends on| n31
  n102 -->|Serves| n354
  n102 -->|Part of| n30
  n102 -->|Depends on| n105
  n102 -->|Depends on| n101
  n102 -->|Depends on| n6
  n102 -->|Depends on| n8
  n102 -->|Depends on| n18
  n102 -->|Depends on| n27
  n102 -->|Depends on| n130
  n102 -->|Depends on| n220
  n103 -->|Serves| n354
  n103 -->|Part of| n30
  n103 -->|Depends on| n105
  n103 -->|Depends on| n106
  n103 -->|Depends on| n181
  n103 -->|Depends on| n27
  n103 -->|Depends on| n220
  n104 -->|Serves| n361
  n104 -->|Part of| n30
  n104 -->|Depends on| n105
  n104 -->|Depends on| n126
  n104 -->|Depends on| n174
  n104 -->|Depends on| n19
  n104 -->|Depends on| n128
  n104 -->|Depends on| n187
  n104 -->|Depends on| n6
  n104 -->|Depends on| n8
  n104 -->|Depends on| n18
  n104 -->|Depends on| n27
  n104 -->|Depends on| n220
  n104 -->|Depends on| n20
  n104 -->|Depends on| n130
  n104 -->|Depends on| n110
  n104 -->|Depends on| n125
  n104 -->|Depends on| n89
  n104 -->|Depends on| n106
  n104 -->|Depends on| n116
  n104 -->|Depends on| n160
  n105 -->|Serves| n354
  n105 -->|Depends on| n130
  n105 -->|Depends on| n156
  n105 -->|Depends on| n155
  n105 -->|Depends on| n167
  n105 -->|Depends on| n181
  n105 -->|Depends on| n169
  n105 -->|Depends on| n27
  n105 -->|Depends on| n20
  n105 -->|Depends on| n3
  n105 -->|Depends on| n359
  n105 -->|Depends on| n220
  n105 -->|Depends on| n126
  n105 -->|Depends on| n176
  n105 -->|Depends on| n106
  n105 -->|Depends on| n124
  n105 -->|Depends on| n170
  n105 -->|Depends on| n18
  n105 -->|Depends on| n6
  n105 -->|Depends on| n652
  n105 -->|Depends on| n172
  n105 -->|Depends on| n158
  n105 -->|Depends on| n182
  n105 -->|Depends on| n174
  n106 -->|Serves| n354
  n106 -->|Depends on| n183
  n106 -->|Depends on| n220
  n107 -->|Serves| n354
  n107 -->|Depends on| n256
  n107 -->|Depends on| n94
  n107 -->|Depends on| n154
  n107 -->|Depends on| n2
  n107 -->|Depends on| n136
  n107 -->|Depends on| n254
  n107 -->|Depends on| n18
  n107 -->|Depends on| n220
  n108 -->|Serves| n361
  n108 -->|Part of| n30
  n108 -->|Depends on| n105
  n108 -->|Depends on| n169
  n108 -->|Depends on| n8
  n108 -->|Depends on| n27
  n108 -->|Depends on| n220
  n109 -->|Serves| n635
  n109 -->|Part of| n30
  n109 -->|Depends on| n130
  n109 -->|Depends on| n105
  n109 -->|Depends on| n100
  n109 -->|Depends on| n632
  n109 -->|Depends on| n8
  n109 -->|Depends on| n18
  n109 -->|Depends on| n27
  n109 -->|Depends on| n220
  n110 -->|Serves| n361
  n111 -->|Serves| n361
  n111 -->|Part of| n30
  n111 -->|Depends on| n105
  n111 -->|Depends on| n126
  n111 -->|Depends on| n174
  n111 -->|Depends on| n125
  n111 -->|Depends on| n6
  n111 -->|Depends on| n7
  n111 -->|Depends on| n18
  n111 -->|Depends on| n27
  n111 -->|Depends on| n220
  n112 -->|Serves| n361
  n112 -->|Part of| n30
  n112 -->|Depends on| n105
  n112 -->|Depends on| n126
  n112 -->|Depends on| n174
  n112 -->|Depends on| n170
  n112 -->|Depends on| n217
  n112 -->|Depends on| n216
  n112 -->|Depends on| n190
  n112 -->|Depends on| n189
  n112 -->|Depends on| n6
  n112 -->|Depends on| n8
  n112 -->|Depends on| n7
  n112 -->|Depends on| n18
  n112 -->|Depends on| n9
  n112 -->|Depends on| n161
  n112 -->|Depends on| n3
  n112 -->|Depends on| n27
  n112 -->|Depends on| n220
  n112 -->|Depends on| n219
  n112 -->|Depends on| n191
  n112 -->|Depends on| n115
  n112 -->|Depends on| n130
  n113 -->|Serves| n354
  n113 -->|Depends on| n105
  n113 -->|Depends on| n181
  n113 -->|Depends on| n27
  n114 -->|Serves| n354
  n114 -->|Part of| n30
  n114 -->|Depends on| n93
  n114 -->|Depends on| n20
  n115 -->|Serves| n635
  n115 -->|Part of| n30
  n115 -->|Depends on| n130
  n115 -->|Depends on| n105
  n115 -->|Depends on| n97
  n115 -->|Depends on| n154
  n115 -->|Depends on| n94
  n115 -->|Depends on| n632
  n115 -->|Depends on| n634
  n115 -->|Depends on| n635
  n115 -->|Depends on| n2
  n115 -->|Depends on| n136
  n115 -->|Depends on| n630
  n115 -->|Depends on| n20
  n115 -->|Depends on| n106
  n115 -->|Depends on| n6
  n115 -->|Depends on| n8
  n115 -->|Depends on| n18
  n115 -->|Depends on| n27
  n115 -->|Depends on| n160
  n115 -->|Depends on| n220
  n115 -->|Depends on| n107
  n115 -->|Depends on| n652
  n115 -->|Depends on| n631
  n116 -->|Serves| n361
  n116 -->|Depends on| n133
  n116 -->|Depends on| n128
  n116 -->|Depends on| n126
  n116 -->|Depends on| n174
  n116 -->|Depends on| n110
  n116 -->|Depends on| n6
  n116 -->|Depends on| n18
  n116 -->|Depends on| n220
  n117 -->|Serves| n354
  n117 -->|Part of| n30
  n117 -->|Depends on| n105
  n117 -->|Depends on| n156
  n117 -->|Depends on| n181
  n117 -->|Depends on| n167
  n117 -->|Depends on| n27
  n117 -->|Depends on| n220
  n118 -->|Serves| n361
  n118 -->|Part of| n30
  n118 -->|Depends on| n105
  n118 -->|Depends on| n6
  n118 -->|Depends on| n8
  n118 -->|Depends on| n18
  n118 -->|Depends on| n251
  n118 -->|Depends on| n20
  n118 -->|Depends on| n130
  n118 -->|Depends on| n27
  n118 -->|Depends on| n220
  n119 -->|Serves| n361
  n119 -->|Part of| n30
  n119 -->|Depends on| n105
  n119 -->|Depends on| n126
  n119 -->|Depends on| n174
  n119 -->|Depends on| n6
  n119 -->|Depends on| n8
  n119 -->|Depends on| n125
  n119 -->|Depends on| n19
  n119 -->|Depends on| n187
  n119 -->|Depends on| n18
  n119 -->|Depends on| n16
  n119 -->|Depends on| n244
  n119 -->|Depends on| n27
  n119 -->|Depends on| n220
  n119 -->|Depends on| n20
  n119 -->|Depends on| n130
  n136 -->|Serves| n354
  n136 -->|Depends on| n14
  n136 -->|Depends on| n134
  n137 -->|Serves| n354
  n137 -->|Depends on| n220
  n138 -->|Implements| n140
  n138 -->|Depends on| n3
  n138 -->|Depends on| n137
  n138 -->|Depends on| n220
  n141 -->|Chooses| n138
  n141 -->|Chooses| n142
  n141 -->|Chooses| n149
  n141 -->|Chooses| n144
  n141 -->|Chooses| n146
  n141 -->|Chooses| n147
  n141 -->|Chooses| n148
  n141 -->|Chooses| n145
  n141 -->|Chooses| n143
  n141 -->|In| n13
  n141 -->|In| n29
  n142 -->|Implements| n140
  n142 -->|Depends on| n7
  n142 -->|Depends on| n6
  n142 -->|Depends on| n8
  n142 -->|Depends on| n18
  n142 -->|Depends on| n139
  n142 -->|Depends on| n137
  n142 -->|Depends on| n220
  n143 -->|Implements| n140
  n143 -->|Depends on| n7
  n143 -->|Depends on| n6
  n143 -->|Depends on| n8
  n143 -->|Depends on| n16
  n143 -->|Depends on| n126
  n143 -->|Depends on| n18
  n143 -->|Depends on| n137
  n143 -->|Depends on| n220
  n144 -->|Implements| n140
  n144 -->|Depends on| n7
  n144 -->|Depends on| n8
  n144 -->|Depends on| n22
  n144 -->|Depends on| n18
  n144 -->|Depends on| n139
  n144 -->|Depends on| n137
  n144 -->|Depends on| n220
  n145 -->|Implements| n140
  n145 -->|Depends on| n17
  n145 -->|Depends on| n20
  n145 -->|Depends on| n137
  n145 -->|Depends on| n220
  n146 -->|Implements| n140
  n146 -->|Depends on| n7
  n146 -->|Depends on| n8
  n146 -->|Depends on| n11
  n146 -->|Depends on| n18
  n146 -->|Depends on| n139
  n146 -->|Depends on| n137
  n146 -->|Depends on| n220
  n147 -->|Implements| n140
  n147 -->|Depends on| n137
  n147 -->|Depends on| n220
  n148 -->|Implements| n140
  n148 -->|Depends on| n3
  n148 -->|Depends on| n139
  n148 -->|Depends on| n137
  n148 -->|Depends on| n220
  n149 -->|Implements| n140
  n149 -->|Depends on| n7
  n149 -->|Depends on| n8
  n149 -->|Depends on| n20
  n149 -->|Depends on| n18
  n149 -->|Depends on| n139
  n149 -->|Depends on| n137
  n149 -->|Depends on| n220
  n150 -->|In| n13
  n150 -->|In| n25
  n150 -->|In| n29
  n150 -->|In| n1
  n150 -->|Serves| n361
  n152 -->|Serves| n361
  n152 -->|Applied by| n150
  n152 -->|Applied by| n226
  n153 -->|Serves| n361
  n154 -->|Serves| n354
  n154 -->|Depends on| n130
  n154 -->|Depends on| n126
  n154 -->|Depends on| n18
  n154 -->|Depends on| n183
  n154 -->|Depends on| n19
  n154 -->|Depends on| n191
  n154 -->|Depends on| n221
  n154 -->|Depends on| n125
  n155 -->|Serves| n354
  n155 -->|Depends on| n121
  n155 -->|Depends on| n173
  n155 -->|Depends on| n176
  n155 -->|Depends on| n19
  n155 -->|Depends on| n126
  n155 -->|Depends on| n231
  n155 -->|Depends on| n177
  n155 -->|Depends on| n130
  n156 -->|Serves| n354
  n156 -->|Depends on| n126
  n156 -->|Depends on| n359
  n156 -->|Depends on| n157
  n156 -->|Depends on| n176
  n156 -->|Depends on| n173
  n156 -->|Depends on| n14
  n156 -->|Depends on| n6
  n156 -->|Depends on| n18
  n156 -->|Depends on| n178
  n156 -->|Depends on| n174
  n156 -->|Depends on| n164
  n156 -->|Depends on| n183
  n156 -->|Depends on| n191
  n156 -->|Depends on| n19
  n156 -->|Depends on| n221
  n156 -->|Depends on| n162
  n156 -->|Depends on| n160
  n156 -->|Depends on| n11
  n156 -->|Depends on| n125
  n156 -->|Depends on| n165
  n156 -->|Depends on| n643
  n156 -->|Depends on| n642
  n156 -->|Depends on| n645
  n156 -->|Depends on| n33
  n156 -->|Depends on| n34
  n156 -->|Depends on| n4
  n157 -->|Serves| n354
  n158 -->|Serves| n354
  n158 -->|Depends on| n130
  n158 -->|Depends on| n3
  n158 -->|Depends on| n20
  n158 -->|Depends on| n228
  n160 -->|Serves| n354
  n160 -->|Depends on| n126
  n160 -->|Depends on| n186
  n160 -->|Depends on| n174
  n160 -->|Depends on| n6
  n160 -->|Depends on| n18
  n160 -->|Depends on| n9
  n160 -->|Depends on| n161
  n162 -->|Serves| n354
  n163 -->|Serves| n354
  n164 -->|Serves| n354
  n164 -->|Depends on| n19
  n164 -->|Depends on| n221
  n164 -->|Depends on| n173
  n164 -->|Depends on| n176
  n164 -->|Depends on| n151
  n164 -->|Depends on| n163
  n164 -->|Depends on| n363
  n164 -->|Depends on| n126
  n164 -->|Depends on| n251
  n164 -->|Depends on| n153
  n164 -->|Depends on| n162
  n165 -->|Serves| n354
  n165 -->|Depends on| n359
  n165 -->|Depends on| n221
  n167 -->|Serves| n354
  n167 -->|Depends on| n10
  n167 -->|Depends on| n191
  n167 -->|Depends on| n127
  n167 -->|Depends on| n126
  n167 -->|Depends on| n356
  n167 -->|Depends on| n353
  n167 -->|Depends on| n163
  n167 -->|Depends on| n357
  n167 -->|Depends on| n358
  n167 -->|Depends on| n176
  n167 -->|Depends on| n6
  n167 -->|Depends on| n18
  n167 -->|Depends on| n174
  n167 -->|Depends on| n164
  n167 -->|Depends on| n19
  n167 -->|Depends on| n125
  n167 -->|Depends on| n227
  n167 -->|Depends on| n199
  n167 -->|Depends on| n193
  n167 -->|Depends on| n195
  n167 -->|Depends on| n203
  n167 -->|Depends on| n212
  n167 -->|Depends on| n209
  n167 -->|Depends on| n207
  n167 -->|Depends on| n197
  n168 -->|Serves| n211
  n168 -->|Applied by| n167
  n168 -->|Applied by| n181
  n169 -->|Serves| n361
  n169 -->|Depends on| n126
  n169 -->|Depends on| n176
  n169 -->|Depends on| n6
  n169 -->|Depends on| n18
  n169 -->|Depends on| n19
  n169 -->|Depends on| n228
  n170 -->|Serves| n361
  n170 -->|Depends on| n173
  n170 -->|Depends on| n19
  n170 -->|Depends on| n228
  n172 -->|Serves| n354
  n172 -->|Depends on| n126
  n172 -->|Depends on| n352
  n172 -->|Depends on| n171
  n172 -->|Depends on| n3
  n172 -->|Depends on| n170
  n172 -->|Depends on| n181
  n172 -->|Depends on| n226
  n173 -->|Serves| n354
  n173 -->|Depends on| n641
  n174 -->|Serves| n354
  n174 -->|Depends on| n126
  n174 -->|Depends on| n6
  n174 -->|Depends on| n18
  n174 -->|Depends on| n187
  n174 -->|Depends on| n19
  n174 -->|Depends on| n125
  n175 -->|Serves| n354
  n175 -->|Implements| n11
  n175 -->|Depends on| n6
  n175 -->|Depends on| n18
  n175 -->|Depends on| n9
  n175 -->|Depends on| n166
  n175 -->|Depends on| n24
  n176 -->|Serves| n354
  n176 -->|Depends on| n214
  n177 -->|Serves| n354
  n177 -->|Depends on| n220
  n178 -->|Serves| n354
  n178 -->|Depends on| n176
  n178 -->|Depends on| n180
  n178 -->|Depends on| n31
  n178 -->|Depends on| n10
  n178 -->|Depends on| n24
  n178 -->|Depends on| n9
  n178 -->|Depends on| n18
  n178 -->|Depends on| n173
  n178 -->|Depends on| n122
  n178 -->|Depends on| n221
  n178 -->|Depends on| n127
  n178 -->|Depends on| n19
  n179 -->|Serves| n361
  n179 -->|Applied by| n164
  n179 -->|Applied by| n181
  n181 -->|Serves| n354
  n181 -->|Depends on| n191
  n181 -->|Depends on| n121
  n181 -->|Depends on| n132
  n181 -->|Depends on| n126
  n181 -->|Depends on| n14
  n181 -->|Depends on| n6
  n181 -->|Depends on| n18
  n181 -->|Depends on| n19
  n181 -->|Depends on| n174
  n181 -->|Depends on| n228
  n181 -->|Depends on| n231
  n181 -->|Depends on| n201
  n181 -->|Depends on| n193
  n181 -->|Depends on| n209
  n181 -->|Depends on| n205
  n182 -->|Serves| n354
  n182 -->|Depends on| n6
  n182 -->|Depends on| n18
  n182 -->|Depends on| n126
  n182 -->|Depends on| n174
  n182 -->|Depends on| n159
  n183 -->|Serves| n354
  n183 -->|Depends on| n129
  n183 -->|Depends on| n126
  n183 -->|Depends on| n18
  n183 -->|Depends on| n19
  n183 -->|Depends on| n191
  n183 -->|Depends on| n221
  n184 -->|Refines| n354
  n185 -->|Accepts| n184
  n189 -->|Serves| n354
  n189 -->|Depends on| n190
  n191 -->|Serves| n354
  n191 -->|Depends on| n652
  n191 -->|Depends on| n644
  n191 -->|Depends on| n666
  n191 -->|Depends on| n659
  n191 -->|Depends on| n662
  n191 -->|Depends on| n664
  n191 -->|Depends on| n660
  n191 -->|Depends on| n14
  n191 -->|Depends on| n6
  n191 -->|Depends on| n18
  n191 -->|Depends on| n223
  n192 -->|Serves| n354
  n192 -->|Applied by| n191
  n193 -->|Refines| n211
  n194 -->|Accepts| n193
  n195 -->|Refines| n211
  n196 -->|Accepts| n195
  n197 -->|Refines| n211
  n198 -->|Accepts| n197
  n199 -->|Refines| n211
  n200 -->|Accepts| n199
  n201 -->|Refines| n211
  n202 -->|Accepts| n201
  n203 -->|Refines| n211
  n204 -->|Accepts| n203
  n205 -->|Refines| n211
  n206 -->|Accepts| n205
  n207 -->|Refines| n209
  n207 -->|Depends on| n209
  n208 -->|Accepts| n207
  n209 -->|Refines| n211
  n210 -->|Accepts| n209
  n212 -->|Refines| n211
  n213 -->|Accepts| n212
  n214 -->|Refines| n364
  n215 -->|Accepts| n214
  n217 -->|Refines| n364
  n218 -->|Accepts| n217
  n219 -->|Written in| n226
  n219 -->|Depends on| n226
  n220 -->|Written in| n226
  n220 -->|Depends on| n226
  n221 -->|Written in| n226
  n221 -->|Depends on| n226
  n222 -->|Serves| n361
  n222 -->|Applied by| n221
  n222 -->|Applied by| n231
  n222 -->|Applied by| n220
  n222 -->|Applied by| n230
  n222 -->|Applied by| n219
  n223 -->|Written in| n226
  n224 -->|Written in| n226
  n225 -->|Written in| n226
  n227 -->|Written in| n226
  n228 -->|Written in| n226
  n229 -->|Written in| n226
  n230 -->|Written in| n226
  n230 -->|Depends on| n226
  n231 -->|Written in| n226
  n231 -->|Depends on| n226
  n232 -->|Written in| n226
  n234 -->|Serves| n361
  n236 -->|Serves| n361
  n238 -->|Serves| n361
  n241 -->|Serves| n361
  n242 -->|Serves| n361
  n244 -->|Serves| n361
  n246 -->|Serves| n361
  n247 -->|Serves| n361
  n251 -->|Serves| n361
  n255 -->|In| n13
  n255 -->|In| n29
  n255 -->|Serves| n355
  n257 -->|Serves| n354
  n257 -->|Applied by| n255
  n258 -->|Chooses| n272
  n258 -->|In| n13
  n258 -->|In| n29
  n258 -->|Serves| n355
  n259 -->|Chooses| n298
  n259 -->|In| n13
  n259 -->|In| n29
  n259 -->|Serves| n355
  n260 -->|Implements| n6
  n261 -->|Implements| n7
  n262 -->|Implements| n8
  n263 -->|Chooses| n274
  n263 -->|Chooses| n275
  n263 -->|In| n13
  n263 -->|In| n29
  n265 -->|Chooses| n309
  n265 -->|In| n13
  n265 -->|In| n29
  n265 -->|Serves| n355
  n266 -->|Implements| n2
  n266 -->|Uses| n237
  n267 -->|Chooses| n266
  n267 -->|In| n13
  n267 -->|In| n29
  n267 -->|Serves| n355
  n268 -->|Implements| n20
  n268 -->|Implements| n22
  n268 -->|Implements| n21
  n268 -->|Depends on| n269
  n268 -->|Depends on| n18
  n268 -->|Depends on| n130
  n268 -->|Depends on| n229
  n270 -->|Chooses| n279
  n270 -->|Chooses| n290
  n270 -->|In| n29
  n270 -->|Serves| n355
  n271 -->|Chooses| n281
  n271 -->|Chooses| n305
  n271 -->|Chooses| n291
  n271 -->|Chooses| n268
  n271 -->|In| n29
  n271 -->|Serves| n355
  n272 -->|Implements| n0
  n272 -->|Depends on| n6
  n272 -->|Depends on| n8
  n274 -->|Implements| n295
  n274 -->|Depends on| n7
  n274 -->|Depends on| n8
  n274 -->|Depends on| n6
  n274 -->|Depends on| n18
  n275 -->|Implements| n295
  n275 -->|Depends on| n7
  n275 -->|Depends on| n8
  n275 -->|Depends on| n6
  n275 -->|Depends on| n18
  n275 -->|Depends on| n276
  n275 -->|Depends on| n126
  n277 -->|Chooses| n314
  n277 -->|In| n13
  n277 -->|In| n29
  n278 -->|Serves| n355
  n278 -->|Applied by| n314
  n278 -->|Applied by| n277
  n279 -->|Implements| n6
  n279 -->|Implements| n8
  n279 -->|Implements| n7
  n279 -->|Implements| n32
  n279 -->|Depends on| n18
  n279 -->|Depends on| n280
  n279 -->|Depends on| n229
  n281 -->|Implements| n27
  n281 -->|Implements| n28
  n281 -->|Depends on| n273
  n281 -->|Depends on| n229
  n282 -->|Implements| n5
  n282 -->|Depends on| n27
  n282 -->|Depends on| n130
  n282 -->|Depends on| n124
  n282 -->|Depends on| n229
  n283 -->|Implements| n9
  n284 -->|Chooses| n260
  n284 -->|Chooses| n262
  n284 -->|Chooses| n261
  n284 -->|Chooses| n287
  n284 -->|Chooses| n288
  n284 -->|Chooses| n289
  n284 -->|Chooses| n306
  n284 -->|Chooses| n293
  n284 -->|Chooses| n292
  n284 -->|In| n13
  n284 -->|Serves| n355
  n285 -->|Implements| n18
  n286 -->|Chooses| n285
  n286 -->|Chooses| n283
  n286 -->|Chooses| n282
  n286 -->|Chooses| n299
  n286 -->|In| n13
  n286 -->|In| n29
  n286 -->|Serves| n355
  n287 -->|Implements| n20
  n287 -->|Depends on| n313
  n287 -->|Depends on| n131
  n288 -->|Implements| n22
  n288 -->|Depends on| n313
  n289 -->|Implements| n27
  n289 -->|Depends on| n229
  n290 -->|Implements| n16
  n290 -->|Depends on| n8
  n290 -->|Depends on| n18
  n290 -->|Depends on| n126
  n290 -->|Depends on| n244
  n291 -->|Implements| n17
  n292 -->|Implements| n16
  n293 -->|Implements| n17
  n294 -->|Serves| n355
  n294 -->|Applied by| n295
  n294 -->|Applied by| n263
  n294 -->|Applied by| n296
  n296 -->|Depends on| n295
  n297 -->|Chooses| n296
  n297 -->|In| n13
  n297 -->|In| n29
  n297 -->|Serves| n355
  n298 -->|Implements| n31
  n298 -->|Uses| n250
  n298 -->|Uses| n243
  n299 -->|Implements| n10
  n300 -->|Chooses| n175
  n300 -->|In| n13
  n300 -->|In| n29
  n300 -->|Serves| n355
  n301 -->|Implements| n24
  n302 -->|Chooses| n301
  n302 -->|In| n29
  n302 -->|Serves| n355
  n303 -->|Chooses| n304
  n303 -->|In| n13
  n303 -->|Serves| n355
  n304 -->|Implements| n24
  n304 -->|Depends on| n126
  n304 -->|Depends on| n264
  n304 -->|Depends on| n160
  n304 -->|Depends on| n166
  n305 -->|Implements| n3
  n305 -->|Depends on| n307
  n305 -->|Depends on| n308
  n306 -->|Implements| n3
  n306 -->|Depends on| n131
  n309 -->|Implements| n19
  n309 -->|Depends on| n264
  n310 -->|Chooses| n315
  n310 -->|In| n13
  n310 -->|In| n29
  n310 -->|Serves| n355
  n311 -->|Implements| n14
  n311 -->|Uses| n248
  n311 -->|Depends on| n19
  n311 -->|Depends on| n125
  n312 -->|Chooses| n311
  n312 -->|In| n13
  n312 -->|In| n29
  n312 -->|Serves| n355
  n314 -->|Implements| n4
  n314 -->|Depends on| n638
  n314 -->|Depends on| n639
  n315 -->|Implements| n26
  n315 -->|Uses| n252
  n315 -->|Uses| n249
  n315 -->|Uses| n240
  n315 -->|Uses| n235
  n315 -->|Uses| n233
  n315 -->|Uses| n253
  n315 -->|Depends on| n229
  n316 -->|Serves| n354
  n316 -->|Applied by| n156
  n316 -->|Applied by| n104
  n317 -->|Serves| n361
  n317 -->|Applied by| n258
  n318 -->|Serves| n361
  n318 -->|Applied by| n156
  n318 -->|Applied by| n167
  n319 -->|Serves| n364
  n319 -->|Applied by| n568
  n319 -->|Applied by| n569
  n320 -->|Serves| n361
  n320 -->|Applied by| n162
  n320 -->|Applied by| n164
  n321 -->|Serves| n354
  n321 -->|Applied by| n97
  n321 -->|Applied by| n135
  n322 -->|Serves| n354
  n322 -->|Applied by| n30
  n322 -->|Applied by| n23
  n322 -->|Applied by| n15
  n322 -->|Applied by| n12
  n323 -->|Serves| n364
  n323 -->|Applied by| n569
  n323 -->|Applied by| n651
  n324 -->|Serves| n362
  n325 -->|Serves| n361
  n325 -->|Applied by| n156
  n325 -->|Applied by| n652
  n326 -->|Serves| n354
  n326 -->|Applied by| n633
  n327 -->|Serves| n354
  n327 -->|Applied by| n90
  n327 -->|Applied by| n184
  n327 -->|Applied by| n547
  n327 -->|Applied by| n544
  n328 -->|Serves| n354
  n328 -->|Applied by| n178
  n328 -->|Applied by| n31
  n328 -->|Applied by| n122
  n329 -->|Serves| n354
  n329 -->|Applied by| n156
  n329 -->|Applied by| n155
  n330 -->|Serves| n361
  n330 -->|Applied by| n169
  n330 -->|Applied by| n108
  n331 -->|Serves| n361
  n331 -->|Applied by| n156
  n331 -->|Applied by| n155
  n331 -->|Applied by| n172
  n331 -->|Applied by| n178
  n331 -->|Applied by| n167
  n332 -->|Serves| n364
  n332 -->|Applied by| n174
  n332 -->|Applied by| n156
  n332 -->|Applied by| n155
  n332 -->|Applied by| n176
  n332 -->|Applied by| n214
  n332 -->|Applied by| n90
  n333 -->|Serves| n364
  n333 -->|Applied by| n174
  n333 -->|Applied by| n167
  n333 -->|Applied by| n119
  n333 -->|Applied by| n112
  n333 -->|Applied by| n217
  n333 -->|Applied by| n216
  n334 -->|Serves| n354
  n334 -->|Applied by| n141
  n334 -->|Applied by| n629
  n335 -->|Serves| n361
  n335 -->|Applied by| n644
  n335 -->|Applied by| n191
  n335 -->|Applied by| n156
  n335 -->|Applied by| n12
  n335 -->|Applied by| n15
  n336 -->|Serves| n354
  n336 -->|Applied by| n167
  n336 -->|Applied by| n156
  n336 -->|Applied by| n174
  n337 -->|Serves| n361
  n337 -->|Applied by| n156
  n337 -->|Applied by| n652
  n338 -->|Serves| n361
  n338 -->|Applied by| n170
  n338 -->|Applied by| n154
  n339 -->|Serves| n354
  n339 -->|Applied by| n155
  n339 -->|Applied by| n164
  n339 -->|Applied by| n181
  n339 -->|Applied by| n23
  n340 -->|Serves| n364
  n340 -->|Applied by| n174
  n340 -->|Applied by| n119
  n340 -->|Applied by| n296
  n340 -->|Applied by| n297
  n340 -->|Applied by| n90
  n340 -->|Applied by| n167
  n340 -->|Applied by| n104
  n341 -->|Serves| n354
  n341 -->|Applied by| n270
  n341 -->|Applied by| n613
  n341 -->|Applied by| n599
  n341 -->|Applied by| n555
  n342 -->|Serves| n354
  n342 -->|Applied by| n19
  n342 -->|Applied by| n127
  n342 -->|Applied by| n123
  n342 -->|Applied by| n167
  n343 -->|Serves| n354
  n343 -->|Applied by| n300
  n343 -->|Applied by| n303
  n343 -->|Applied by| n302
  n344 -->|Serves| n364
  n344 -->|Applied by| n614
  n344 -->|Applied by| n611
  n344 -->|Applied by| n564
  n344 -->|Applied by| n563
  n345 -->|Serves| n354
  n345 -->|Applied by| n115
  n345 -->|Applied by| n109
  n345 -->|Applied by| n632
  n345 -->|Applied by| n637
  n345 -->|Applied by| n635
  n345 -->|Applied by| n590
  n345 -->|Applied by| n566
  n346 -->|Serves| n355
  n346 -->|Applied by| n286
  n346 -->|Applied by| n284
  n346 -->|Applied by| n271
  n346 -->|Applied by| n267
  n346 -->|Applied by| n310
  n346 -->|Applied by| n312
  n346 -->|Applied by| n259
  n346 -->|Applied by| n265
  n346 -->|Applied by| n522
  n346 -->|Applied by| n523
  n346 -->|Applied by| n529
  n346 -->|Applied by| n528
  n346 -->|Applied by| n526
  n346 -->|Applied by| n525
  n347 -->|Serves| n354
  n347 -->|Applied by| n90
  n347 -->|Applied by| n184
  n347 -->|Applied by| n537
  n347 -->|Applied by| n547
  n347 -->|Applied by| n552
  n348 -->|Serves| n354
  n348 -->|Applied by| n156
  n348 -->|Applied by| n183
  n349 -->|Serves| n354
  n349 -->|Applied by| n167
  n349 -->|Applied by| n552
  n350 -->|Serves| n354
  n350 -->|Applied by| n167
  n350 -->|Applied by| n181
  n350 -->|Applied by| n174
  n351 -->|Serves| n361
  n351 -->|Applied by| n652
  n351 -->|Applied by| n644
  n351 -->|Applied by| n221
  n351 -->|Applied by| n223
  n351 -->|Applied by| n227
  n351 -->|Applied by| n231
  n351 -->|Applied by| n228
  n351 -->|Applied by| n220
  n351 -->|Applied by| n219
  n351 -->|Applied by| n229
  n351 -->|Applied by| n230
  n359 -->|Refines| n354
  n360 -->|Accepts| n359
  n365 -->|Releases| n30
  n366 -->|Releases| n30
  n366 -->|Assembled by| n510
  n367 -->|Releases| n30
  n367 -->|Assembled by| n520
  n368 -->|Releases| n30
  n368 -->|Assembled by| n367
  n369 -->|Releases| n30
  n369 -->|Assembled by| n368
  n370 -->|Releases| n30
  n370 -->|Assembled by| n369
  n371 -->|Releases| n30
  n371 -->|Assembled by| n370
  n372 -->|Releases| n30
  n372 -->|Assembled by| n371
  n373 -->|Releases| n30
  n373 -->|Assembled by| n372
  n374 -->|Releases| n30
  n374 -->|Assembled by| n373
  n375 -->|Releases| n30
  n375 -->|Assembled by| n374
  n376 -->|Releases| n30
  n376 -->|Assembled by| n375
  n377 -->|Releases| n30
  n377 -->|Assembled by| n366
  n378 -->|Releases| n30
  n378 -->|Assembled by| n376
  n379 -->|Releases| n30
  n379 -->|Assembled by| n378
  n380 -->|Releases| n30
  n380 -->|Assembled by| n379
  n381 -->|Releases| n30
  n381 -->|Assembled by| n380
  n382 -->|Releases| n30
  n382 -->|Assembled by| n381
  n383 -->|Releases| n30
  n383 -->|Assembled by| n382
  n384 -->|Releases| n30
  n384 -->|Assembled by| n383
  n385 -->|Releases| n30
  n385 -->|Assembled by| n384
  n386 -->|Releases| n30
  n386 -->|Assembled by| n385
  n387 -->|Releases| n30
  n387 -->|Assembled by| n386
  n388 -->|Releases| n30
  n388 -->|Assembled by| n377
  n389 -->|Releases| n30
  n389 -->|Assembled by| n387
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
  n398 -->|Assembled by| n397
  n399 -->|Releases| n30
  n399 -->|Assembled by| n388
  n400 -->|Releases| n30
  n400 -->|Assembled by| n398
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
  n409 -->|Assembled by| n408
  n410 -->|Releases| n30
  n410 -->|Assembled by| n399
  n411 -->|Releases| n30
  n411 -->|Assembled by| n409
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
  n420 -->|Assembled by| n419
  n421 -->|Releases| n30
  n421 -->|Assembled by| n410
  n422 -->|Releases| n30
  n422 -->|Assembled by| n420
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
  n429 -->|Assembled by| n421
  n430 -->|Releases| n30
  n430 -->|Assembled by| n429
  n431 -->|Releases| n30
  n431 -->|Assembled by| n430
  n432 -->|Releases| n30
  n432 -->|Assembled by| n431
  n433 -->|Releases| n30
  n433 -->|Assembled by| n365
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
  n465 -->|Assembled by| n464
  n466 -->|Releases| n30
  n466 -->|Assembled by| n455
  n467 -->|Releases| n30
  n467 -->|Assembled by| n465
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
  n473 -->|Assembled by| n472
  n474 -->|Releases| n30
  n474 -->|Assembled by| n473
  n475 -->|Releases| n30
  n475 -->|Assembled by| n474
  n476 -->|Releases| n30
  n476 -->|Assembled by| n475
  n477 -->|Releases| n30
  n477 -->|Assembled by| n466
  n478 -->|Releases| n30
  n478 -->|Assembled by| n476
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
  n484 -->|Assembled by| n483
  n485 -->|Releases| n30
  n485 -->|Assembled by| n484
  n486 -->|Releases| n30
  n486 -->|Assembled by| n485
  n487 -->|Releases| n30
  n487 -->|Assembled by| n486
  n488 -->|Releases| n30
  n488 -->|Assembled by| n477
  n489 -->|Releases| n30
  n489 -->|Assembled by| n487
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
  n495 -->|Assembled by| n494
  n496 -->|Releases| n30
  n496 -->|Assembled by| n495
  n497 -->|Releases| n30
  n497 -->|Assembled by| n496
  n498 -->|Releases| n30
  n498 -->|Assembled by| n497
  n499 -->|Releases| n30
  n499 -->|Assembled by| n488
  n500 -->|Releases| n30
  n500 -->|Assembled by| n498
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
  n506 -->|Assembled by| n505
  n507 -->|Releases| n30
  n507 -->|Assembled by| n506
  n508 -->|Releases| n30
  n508 -->|Assembled by| n507
  n509 -->|Releases| n30
  n509 -->|Assembled by| n508
  n510 -->|Releases| n30
  n510 -->|Assembled by| n499
  n511 -->|Releases| n30
  n511 -->|Assembled by| n509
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
  n517 -->|Assembled by| n516
  n518 -->|Releases| n30
  n518 -->|Assembled by| n517
  n519 -->|Releases| n30
  n519 -->|Assembled by| n518
  n520 -->|Releases| n30
  n520 -->|Assembled by| n519
  n521 -->|In| n29
  n521 -->|Serves| n355
  n522 -->|In| n13
  n522 -->|In| n29
  n522 -->|Serves| n355
  n523 -->|In| n13
  n523 -->|In| n29
  n523 -->|Serves| n355
  n524 -->|Serves| n354
  n524 -->|Applied by| n23
  n525 -->|In| n13
  n525 -->|In| n29
  n525 -->|Serves| n355
  n526 -->|In| n13
  n526 -->|In| n29
  n526 -->|Serves| n355
  n527 -->|Serves| n355
  n527 -->|Applied by| n522
  n527 -->|Applied by| n523
  n527 -->|Applied by| n529
  n527 -->|Applied by| n528
  n527 -->|Applied by| n526
  n527 -->|Applied by| n525
  n527 -->|Applied by| n521
  n528 -->|In| n13
  n528 -->|In| n29
  n528 -->|Serves| n355
  n529 -->|In| n13
  n529 -->|In| n29
  n529 -->|Serves| n355
  n530 -->|Verifies| n546
  n530 -->|Verifies| n556
  n530 -->|In| n29
  n530 -->|Depends on| n554
  n530 -->|Depends on| n545
  n530 -->|Depends on| n230
  n531 -->|Verifies| n154
  n531 -->|Verifies| n666
  n531 -->|In| n29
  n531 -->|Depends on| n156
  n531 -->|Depends on| n20
  n531 -->|Depends on| n154
  n531 -->|Depends on| n3
  n531 -->|Depends on| n532
  n531 -->|Depends on| n230
  n533 -->|Verifies| n156
  n533 -->|Verifies| n183
  n533 -->|Verifies| n154
  n533 -->|Verifies| n666
  n533 -->|In| n29
  n533 -->|Depends on| n156
  n533 -->|Depends on| n20
  n533 -->|Depends on| n154
  n533 -->|Depends on| n123
  n533 -->|Depends on| n534
  n533 -->|Depends on| n230
  n535 -->|Verifies| n33
  n535 -->|Verifies| n156
  n535 -->|Verifies| n178
  n535 -->|In| n29
  n535 -->|Depends on| n33
  n535 -->|Depends on| n536
  n535 -->|Depends on| n156
  n535 -->|Depends on| n20
  n535 -->|Depends on| n3
  n535 -->|Depends on| n230
  n537 -->|Verifies| n156
  n537 -->|Verifies| n174
  n537 -->|Verifies| n178
  n537 -->|Verifies| n183
  n537 -->|Verifies| n164
  n537 -->|Verifies| n298
  n537 -->|Verifies| n311
  n537 -->|Verifies| n309
  n537 -->|Verifies| n279
  n537 -->|Verifies| n285
  n537 -->|Verifies| n268
  n537 -->|Verifies| n299
  n537 -->|In| n29
  n537 -->|Depends on| n156
  n537 -->|Depends on| n20
  n537 -->|Depends on| n3
  n537 -->|Depends on| n542
  n537 -->|Depends on| n230
  n538 -->|Verifies| n314
  n538 -->|Verifies| n39
  n538 -->|In| n29
  n538 -->|Depends on| n4
  n538 -->|Depends on| n39
  n538 -->|Depends on| n41
  n538 -->|Depends on| n230
  n539 -->|Verifies| n153
  n539 -->|Verifies| n251
  n539 -->|In| n29
  n539 -->|Depends on| n153
  n539 -->|Depends on| n251
  n539 -->|Depends on| n540
  n539 -->|Depends on| n230
  n541 -->|Verifies| n157
  n541 -->|Verifies| n163
  n541 -->|Verifies| n162
  n541 -->|Verifies| n176
  n541 -->|Verifies| n173
  n541 -->|In| n29
  n541 -->|Depends on| n157
  n541 -->|Depends on| n163
  n541 -->|Depends on| n162
  n541 -->|Depends on| n176
  n541 -->|Depends on| n173
  n541 -->|Depends on| n553
  n541 -->|Depends on| n230
  n543 -->|Amends| n542
  n546 -->|Implements| n554
  n546 -->|Depends on| n545
  n547 -->|Verifies| n105
  n547 -->|Verifies| n155
  n547 -->|Verifies| n181
  n547 -->|Verifies| n170
  n547 -->|Verifies| n169
  n547 -->|Verifies| n305
  n547 -->|In| n29
  n547 -->|Depends on| n105
  n547 -->|Depends on| n544
  n547 -->|Depends on| n126
  n547 -->|Depends on| n6
  n547 -->|Depends on| n18
  n547 -->|Depends on| n20
  n547 -->|Depends on| n130
  n547 -->|Depends on| n230
  n549 -->|Verifies| n154
  n549 -->|Verifies| n666
  n549 -->|In| n29
  n549 -->|Depends on| n156
  n549 -->|Depends on| n20
  n549 -->|Depends on| n154
  n549 -->|Depends on| n3
  n549 -->|Depends on| n548
  n549 -->|Depends on| n123
  n549 -->|Depends on| n230
  n551 -->|Verifies| n165
  n551 -->|In| n29
  n551 -->|Depends on| n165
  n551 -->|Depends on| n550
  n551 -->|Depends on| n230
  n552 -->|Verifies| n167
  n552 -->|In| n29
  n552 -->|Depends on| n167
  n552 -->|Depends on| n156
  n552 -->|Depends on| n20
  n552 -->|Depends on| n3
  n552 -->|Depends on| n230
  n555 -->|Chooses| n556
  n555 -->|Chooses| n546
  n555 -->|In| n29
  n556 -->|Implements| n554
  n556 -->|Depends on| n545
  n557 -->|Serves| n354
  n557 -->|Part of| n628
  n557 -->|Depends on| n20
  n557 -->|Depends on| n126
  n557 -->|Depends on| n130
  n557 -->|Depends on| n580
  n557 -->|Depends on| n571
  n557 -->|Depends on| n665
  n557 -->|Depends on| n615
  n558 -->|Verifies| n557
  n558 -->|In| n29
  n558 -->|Depends on| n557
  n558 -->|Depends on| n21
  n558 -->|Depends on| n130
  n558 -->|Depends on| n580
  n558 -->|Depends on| n559
  n558 -->|Depends on| n665
  n558 -->|Depends on| n230
  n560 -->|Serves| n354
  n560 -->|Part of| n628
  n560 -->|Depends on| n627
  n560 -->|Depends on| n584
  n560 -->|Depends on| n615
  n561 -->|Serves| n354
  n562 -->|Serves| n354
  n563 -->|In| n25
  n564 -->|In| n13
  n565 -->|Serves| n354
  n566 -->|Checks| n571
  n566 -->|Run by| n117
  n566 -->|Signed by| n587
  n567 -->|Checks| n571
  n567 -->|Run by| n98
  n567 -->|Signed by| n587
  n567 -->|Verifies| n260
  n567 -->|Verifies| n262
  n567 -->|Verifies| n261
  n567 -->|Verifies| n287
  n567 -->|Verifies| n288
  n567 -->|Verifies| n289
  n567 -->|Verifies| n306
  n567 -->|Verifies| n293
  n567 -->|Verifies| n292
  n567 -->|Verifies| n304
  n568 -->|Chooses| n598
  n568 -->|Chooses| n597
  n568 -->|In| n13
  n568 -->|In| n25
  n568 -->|Serves| n354
  n569 -->|In| n13
  n569 -->|Serves| n354
  n570 -->|Serves| n354
  n571 -->|Produced by| n30
  n572 -->|Serves| n354
  n573 -->|Serves| n354
  n574 -->|Its obligations| n573
  n574 -->|Its obligations| n582
  n574 -->|Its obligations| n561
  n574 -->|Its obligations| n565
  n574 -->|Its obligations| n562
  n574 -->|Its obligations| n572
  n574 -->|Its obligations| n570
  n577 -->|Checks| n575
  n577 -->|Run by| n593
  n577 -->|Signed by| n587
  n579 -->|Serves| n354
  n581 -->|Ships| n626
  n581 -->|Requires| n583
  n581 -->|Requires| n602
  n581 -->|Programs assembled for| n13
  n581 -->|Follows the policy| n589
  n582 -->|Serves| n354
  n583 -->|Signed by| n587
  n583 -->|Verifies| n596
  n585 -->|Amends (not in force)| n584
  n586 -->|Amends (not in force)| n584
  n588 -->|Serves| n354
  n588 -->|Applied by| n601
  n589 -->|Its obligations| n573
  n589 -->|Its obligations| n562
  n590 -->|Ships| n571
  n590 -->|Ships| n575
  n590 -->|Deployed by| n90
  n590 -->|Programs assembled for| n13
  n590 -->|Follows the policy| n574
  n591 -->|Serves| n354
  n591 -->|Applied by| n600
  n591 -->|Applied by| n620
  n591 -->|Applied by| n623
  n591 -->|Applied by| n625
  n592 -->|Verifies| n593
  n592 -->|Verifies| n579
  n592 -->|In| n29
  n592 -->|Depends on| n593
  n592 -->|Depends on| n575
  n592 -->|Depends on| n579
  n592 -->|Depends on| n615
  n592 -->|Depends on| n578
  n592 -->|Depends on| n230
  n593 -->|Serves| n354
  n593 -->|Part of| n628
  n593 -->|Depends on| n575
  n593 -->|Depends on| n226
  n593 -->|Depends on| n579
  n593 -->|Depends on| n576
  n593 -->|Depends on| n615
  n594 -->|Verifies| n598
  n594 -->|Verifies| n597
  n594 -->|Verifies| n600
  n594 -->|In| n29
  n594 -->|Depends on| n618
  n594 -->|Depends on| n624
  n594 -->|Depends on| n627
  n594 -->|Depends on| n584
  n594 -->|Depends on| n606
  n594 -->|Depends on| n126
  n594 -->|Depends on| n130
  n594 -->|Depends on| n307
  n594 -->|Depends on| n230
  n596 -->|Depends on| n595
  n597 -->|Serves| n354
  n597 -->|Depends on| n126
  n597 -->|Depends on| n128
  n597 -->|Depends on| n130
  n597 -->|Depends on| n131
  n597 -->|Depends on| n307
  n597 -->|Depends on| n606
  n598 -->|Serves| n354
  n598 -->|Depends on| n627
  n598 -->|Depends on| n584
  n598 -->|Depends on| n126
  n598 -->|Depends on| n606
  n599 -->|Chooses| n598
  n599 -->|Chooses| n597
  n599 -->|Chooses| n600
  n599 -->|In| n29
  n600 -->|Serves| n354
  n600 -->|Depends on| n618
  n600 -->|Depends on| n624
  n600 -->|Depends on| n606
  n600 -->|Depends on| n126
  n600 -->|Depends on| n130
  n601 -->|In| n13
  n601 -->|In| n25
  n602 -->|Signed by| n587
  n604 -->|Runs elsewhere| n581
  n604 -->|Its writer's settings| n603
  n605 -->|Serves| n354
  n605 -->|Part of| n628
  n605 -->|Depends on| n627
  n605 -->|Depends on| n584
  n605 -->|Depends on| n615
  n607 -->|Amends (not in force)| n606
  n608 -->|Run by| n605
  n608 -->|Signed by| n587
  n610 -->|Requires| n608
  n610 -->|Deployed by| n560
  n610 -->|Programs assembled for| n13
  n610 -->|Follows the policy| n616
  n611 -->|In| n13
  n611 -->|In| n25
  n612 -->|Ships| n604
  n612 -->|Ships| n625
  n613 -->|In| n29
  n614 -->|In| n13
  n614 -->|In| n25
  n615 -->|Written in| n226
  n616 -->|Its obligations| n573
  n616 -->|Its obligations| n562
  n616 -->|Its obligations| n570
  n617 -->|Verifies| n605
  n617 -->|Verifies| n560
  n617 -->|In| n29
  n617 -->|Depends on| n605
  n617 -->|Depends on| n560
  n617 -->|Depends on| n627
  n617 -->|Depends on| n584
  n617 -->|Depends on| n609
  n617 -->|Depends on| n615
  n617 -->|Depends on| n230
  n619 -->|Its obligations| n562
  n620 -->|Chooses| n600
  n620 -->|In| n13
  n620 -->|Serves| n354
  n622 -->|Amends (not in force)| n621
  n623 -->|Ships| n618
  n623 -->|Programs assembled for| n13
  n623 -->|Follows the policy| n619
  n625 -->|Runs elsewhere| n623
  n625 -->|Its writer's settings| n621
  n625 -->|Makes available, once shipped| n618
  n628 -->|Deployed in| n13
  n629 -->|Chooses| n596
  n629 -->|In| n13
  n629 -->|In| n25
  n631 -->|Serves| n354
  n631 -->|Depends on| n130
  n632 -->|Serves| n354
  n632 -->|Depends on| n126
  n632 -->|Depends on| n637
  n632 -->|Depends on| n6
  n632 -->|Depends on| n18
  n632 -->|Depends on| n9
  n632 -->|Depends on| n162
  n633 -->|In| n13
  n633 -->|In| n29
  n633 -->|Serves| n354
  n634 -->|Serves| n354
  n634 -->|Depends on| n130
  n634 -->|Depends on| n174
  n634 -->|Depends on| n126
  n634 -->|Depends on| n187
  n634 -->|Depends on| n6
  n634 -->|Depends on| n18
  n635 -->|Refines| n354
  n636 -->|Accepts| n635
  n644 -->|Serves| n354
  n644 -->|Depends on| n127
  n644 -->|Depends on| n223
  n648 -->|Written in| n226
  n649 -->|Serves| n354
  n649 -->|Applied by| n652
  n649 -->|Applied by| n26
  n650 -->|Serves| n354
  n650 -->|Applied by| n652
  n650 -->|Applied by| n644
  n650 -->|Applied by| n26
  n651 -->|In| n13
  n651 -->|In| n29
  n651 -->|Serves| n354
  n652 -->|Serves| n354
  n652 -->|Serves| n361
  n652 -->|Depends on| n26
  n652 -->|Depends on| n645
  n652 -->|Depends on| n648
  n652 -->|Depends on| n646
  n652 -->|Depends on| n647
  n652 -->|Depends on| n640
  n652 -->|Depends on| n6
  n652 -->|Depends on| n10
  n652 -->|Depends on| n24
  n652 -->|Depends on| n126
  n652 -->|Depends on| n18
  n652 -->|Depends on| n9
  n653 -->|Defined by| n656
  n653 -->|Read in| n659
  n653 -->|Depends on| n656
  n654 -->|Defined by| n656
  n654 -->|Read in| n659
  n654 -->|Depends on| n656
  n655 -->|Defined by| n656
  n655 -->|Read in| n659
  n655 -->|Depends on| n656
  n655 -->|Depends on| n659
  n657 -->|Defined by| n656
  n657 -->|Read in| n659
  n657 -->|Depends on| n656
  n657 -->|Depends on| n655
  n658 -->|Defined by| n656
  n658 -->|Read in| n659
  n658 -->|Depends on| n656
  n658 -->|Depends on| n662
  n658 -->|Depends on| n655
  n659 -->|Defined by| n656
  n659 -->|Read by| n652
  n659 -->|Uses| n239
  n660 -->|Serves| n354
  n660 -->|Depends on| n663
  n660 -->|Depends on| n656
  n660 -->|Depends on| n661
  n660 -->|Depends on| n223
  n664 -->|Serves| n354
  n664 -->|Depends on| n656
  n664 -->|Depends on| n662
  n664 -->|Depends on| n126
  n664 -->|Depends on| n654
  n664 -->|Depends on| n655
  n664 -->|Depends on| n657
  n664 -->|Depends on| n653
  n664 -->|Depends on| n658
  n664 -->|Depends on| n18
  n664 -->|Depends on| n19
  n664 -->|Depends on| n223
  n666 -->|Serves| n354
  n666 -->|Depends on| n123
  n666 -->|Depends on| n665
  n666 -->|Depends on| n129
  n666 -->|Depends on| n131
  n666 -->|Depends on| n18
  n666 -->|Depends on| n19
  n666 -->|Depends on| n223
  n23 -.->|Depends on| n19
  n643 -.->|Depends on| n645
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n543,n585,n586,n607,n622 stroke-dasharray:4 3
  style n585 opacity:0.5
  style n586 opacity:0.5
  style n607 opacity:0.5
  style n622 opacity:0.5
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
