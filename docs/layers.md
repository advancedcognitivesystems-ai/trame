# Layers

*The graph in force on 8 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph architecture["Trame · Architecture"]
    n0["Where an amendment goes<br/><small>Port</small>"]:::neutral
    n1["Browser<br/><small>Environment</small>"]:::neutral
    n2["Bundler<br/><small>Port</small>"]:::neutral
    n3["Clock<br/><small>Port</small>"]:::neutral
    n4["What the code ran<br/><small>Port</small>"]:::neutral
    n5["Command line<br/><small>Port</small>"]:::neutral
    n6["Counted by V8<br/><small>Environment</small>"]:::neutral
    n7["File reading<br/><small>Port</small>"]:::neutral
    n8["File trees<br/><small>Port</small>"]:::neutral
    n9["File writing<br/><small>Port</small>"]:::neutral
    n10["Hashing<br/><small>Port</small>"]:::neutral
    n11["Results kept<br/><small>Port</small>"]:::neutral
    n12["Runs kept<br/><small>Port</small>"]:::neutral
    n13["Effects come from the vocabulary<br/><small>Architecture rule</small>"]:::held
    n14["Local<br/><small>Environment</small>"]:::neutral
    n15["Module loader<br/><small>Port</small>"]:::neutral
    n16["Only commands write<br/><small>Architecture rule</small>"]:::held
    n17["Packages installed<br/><small>Port</small>"]:::neutral
    n18["Reports on packages<br/><small>Port</small>"]:::neutral
    n19["Paths<br/><small>Port</small>"]:::neutral
    n20["Prelude<br/><small>Port</small>"]:::neutral
    n21["Process<br/><small>Port</small>"]:::neutral
    n22["Process log<br/><small>Port</small>"]:::neutral
    n23["Programs<br/><small>Port</small>"]:::neutral
    n24["Rendering does not read the graph<br/><small>Architecture rule</small>"]:::held
    n25["Where runs are kept<br/><small>Port</small>"]:::neutral
    n26["A session of Claude Code<br/><small>Environment</small>"]:::neutral
    n27["Syntax trees<br/><small>Port</small>"]:::neutral
    n28["Terminal<br/><small>Port</small>"]:::neutral
    n29["Terminal log<br/><small>Port</small>"]:::neutral
    n30["Test<br/><small>Environment</small>"]:::neutral
    n31["Trame on the command line<br/><small>Component</small>"]:::neutral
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
    n40["Nothing measured<br/><small>Function</small>"]:::held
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
    n70["The packages audited<br/><small>Scenario</small>"]:::held
    n71["The packages upgraded<br/><small>Scenario</small>"]:::held
    n72["The example's page, as it assembles it<br/><small>Scenario</small>"]:::held
    n73["The page delivered<br/><small>Scenario</small>"]:::held
    n74["Who a program is given, in the scenarios<br/><small>Decision</small>"]:::neutral
    n75["A program given the person who ships<br/><small>Scenario</small>"]:::held
    n76["A command of the project<br/><small>Scenario</small>"]:::held
    n77["A project repaired<br/><small>Scenario</small>"]:::held
    n78["What the scenarios ask of those projects<br/><small>Decision</small>"]:::neutral
    n79["A project started<br/><small>Scenario</small>"]:::held
    n80["A published value changed<br/><small>Scenario</small>"]:::held
    n81["The registry filled<br/><small>Scenario</small>"]:::held
    n82["Declarations rewritten<br/><small>Decision</small>"]:::neutral
    n83["What a program run in a scenario answers<br/><small>Decision</small>"]:::neutral
    n84["The projects of the repository the scenarios enter<br/><small>Decision</small>"]:::neutral
    n85["Shipments run, evidence given<br/><small>Scenario</small>"]:::held
    n86["Stages shipped in order<br/><small>Scenario</small>"]:::held
    n87["A Terraform module is checked<br/><small>Scenario</small>"]:::held
    n88["Terraform modules to check<br/><small>Decision</small>"]:::neutral
    n89["A value amended<br/><small>Scenario</small>"]:::held
    n90["Views asked of the example<br/><small>Decision</small>"]:::neutral
  end
  subgraph commands["Trame · Commands"]
    n91["The add-ons of a command the engine keeps<br/><small>Function</small>"]:::held
    n92["Advance<br/><small>Entry point</small>"]:::held
    n93["Amend<br/><small>Entry point</small>"]:::held
    n94["An amendment prepared<br/><small>Function</small>"]:::held
    n95["Assemble a component<br/><small>Entry point</small>"]:::held
    n96["Assembler<br/><small>Function</small>"]:::held
    n97["Audit the packages<br/><small>Entry point</small>"]:::held
    n98["A command of the project, or a view<br/><small>Entry point</small>"]:::held
    n99["Deliver<br/><small>Entry point</small>"]:::held
    n100["Ask the machine<br/><small>Entry point</small>"]:::held
    n101["Evidence brought back<br/><small>Function</small>"]:::held
    n102["Evidence given<br/><small>Function</small>"]:::held
    n103["Rewriting an example<br/><small>Function</small>"]:::held
    n104["Examples<br/><small>Entry point</small>"]:::held
    n105["Help<br/><small>Entry point</small>"]:::held
    n106["Start a project<br/><small>Entry point</small>"]:::held
    n107["Preparation<br/><small>Function</small>"]:::held
    n108["The project's commands<br/><small>Function</small>"]:::held
    n109["The project's page<br/><small>Function</small>"]:::held
    n110["Publish<br/><small>Entry point</small>"]:::held
    n111["Record evidence<br/><small>Entry point</small>"]:::held
    n112["A module of references<br/><small>Function</small>"]:::held
    n113["Fill the registry<br/><small>Entry point</small>"]:::held
    n114["Release a version<br/><small>Entry point</small>"]:::held
    n115["Render a view<br/><small>Function</small>"]:::held
    n116["Run a component<br/><small>Entry point</small>"]:::held
    n117["Ship<br/><small>Entry point</small>"]:::held
    n118["What a project takes, written<br/><small>Function</small>"]:::held
    n119["Test the laws<br/><small>Entry point</small>"]:::held
    n120["Upgrade<br/><small>Entry point</small>"]:::held
    n121["Write the manifest<br/><small>Entry point</small>"]:::held
  end
  subgraph conventions["Trame · Conventions"]
    n122["How an amendment is named<br/><small>Decision</small>"]:::neutral
    n123["Default rank<br/><small>Decision</small>"]:::neutral
    n124["Documentation comment<br/><small>Decision</small>"]:::neutral
    n125["The frozen API<br/><small>Standard</small>"]:::neutral
    n126["The commands the engine keeps<br/><small>Decision</small>"]:::neutral
    n127["The language's names<br/><small>Decision</small>"]:::neutral
    n128["Project layout<br/><small>Decision</small>"]:::neutral
    n129["The prelude's public API<br/><small>Decision</small>"]:::neutral
    n130["How a project starts<br/><small>Decision</small>"]:::neutral
    n131["Names of steps<br/><small>Decision</small>"]:::neutral
    n132["Trame's commands<br/><small>Standard</small>"]:::neutral
    n133["Trame's environment<br/><small>Standard</small>"]:::neutral
    n134["Order of the view groups<br/><small>Decision</small>"]:::neutral
    n135["What a project takes<br/><small>Decision</small>"]:::neutral
  end
  subgraph delivery["Trame · Delivery"]
    n136["How a bundle is led<br/><small>Decision</small>"]:::neutral
    n137["Style of a delivered page<br/><small>Syntax element</small>"]:::held
    n138["The names a bundle is led by<br/><small>Function</small>"]:::held
  end
  subgraph doctor["Trame · Doctor"]
    n139["Asking<br/><small>Function</small>"]:::held
    n140["The clock gives the day<br/><small>Implementation</small>"]:::held
    n141["What the doctor writes, runs and waits for<br/><small>Decision</small>"]:::neutral
    n142["What the engine needs of the machine<br/><small>Port</small>"]:::neutral
    n143["What the engine asks the machine<br/><small>Technical choice</small>"]:::held
    n144["A file written is read back<br/><small>Implementation</small>"]:::held
    n145["The installer installs what a manifest names and writes its lockfile<br/><small>Implementation</small>"]:::held
    n146["A program runs with the engine's loader, and prints what it says<br/><small>Implementation</small>"]:::held
    n147["The registry answers about the packages<br/><small>Implementation</small>"]:::held
    n148["A run is kept, and given back until a file it read changes<br/><small>Implementation</small>"]:::held
    n149["A server listens on a port the system gives<br/><small>Implementation</small>"]:::held
    n150["The time passes<br/><small>Implementation</small>"]:::held
    n151["A directory copied is the same as the original<br/><small>Implementation</small>"]:::held
  end
  subgraph documents["Trame · Documents"]
    n152["Documents written in the library's language<br/><small>Technical choice</small>"]:::held
    n153["Settings of the documents<br/><small>Decision</small>"]:::neutral
    n154["The punctuation is the language's<br/><small>Architecture decision</small>"]:::held
    n155["Visible text<br/><small>Function</small>"]:::held
  end
  subgraph engine["Trame · Engine"]
    n156["Assembly<br/><small>Function</small>"]:::held
    n157["Compilation API<br/><small>Function</small>"]:::held
    n158["Compiler<br/><small>Function</small>"]:::held
    n159["Cycles<br/><small>Function</small>"]:::held
    n160["Date bundle<br/><small>Function</small>"]:::held
    n161["Files an editor leaves<br/><small>Decision</small>"]:::neutral
    n162["The fingerprint of an engine<br/><small>Function</small>"]:::held
    n163["Length of a fingerprint<br/><small>Decision</small>"]:::neutral
    n164["Fingerprints<br/><small>Function</small>"]:::held
    n165["Pseudo-random generator<br/><small>Function</small>"]:::held
    n166["Graph<br/><small>Function</small>"]:::held
    n167["Judged harder<br/><small>Function</small>"]:::held
    n168["What tells a project's runs apart<br/><small>Decision</small>"]:::neutral
    n169["Laws<br/><small>Function</small>"]:::held
    n170["The laws are requirements<br/><small>Architecture decision</small>"]:::held
    n171["Lock<br/><small>Function</small>"]:::held
    n172["Machine outputs<br/><small>Function</small>"]:::held
    n173["The days of history a page offers<br/><small>Decision</small>"]:::neutral
    n174["Payload<br/><small>Function</small>"]:::held
    n175["Positions<br/><small>Function</small>"]:::held
    n176["Project<br/><small>Function</small>"]:::held
    n177["The runs of a project<br/><small>Function</small>"]:::held
    n178["References<br/><small>Function</small>"]:::held
    n179["A shipment's pipeline<br/><small>Function</small>"]:::held
    n180["Static reading<br/><small>Function</small>"]:::held
    n181["The language receives the graph's values<br/><small>Architecture decision</small>"]:::held
    n182["Options of the static reading<br/><small>Decision</small>"]:::neutral
    n183["Views<br/><small>Function</small>"]:::held
    n184["Watching a project<br/><small>Function</small>"]:::held
    n185["Wiring<br/><small>Function</small>"]:::held
  end
  subgraph generations["Trame · Generations"]
    n186["Accept a candidate<br/><small>Requirement</small>"]:::held
    n187["What a candidate needs to be accepted<br/><small>Acceptance criteria</small>"]:::held
    n188["What an advance assembles<br/><small>Decision</small>"]:::neutral
    n189["The engine a project runs<br/><small>Decision</small>"]:::neutral
    n190["Generations that share the language<br/><small>Decision</small>"]:::neutral
    n191["Records of the releases<br/><small>Function</small>"]:::held
    n192["Releases of the engine<br/><small>Decision</small>"]:::neutral
  end
  subgraph languages["Trame · Languages"]
    n193["Drivers<br/><small>Function</small>"]:::held
    n194["What a writer writes is read back before it is written<br/><small>Architecture decision</small>"]:::held
  end
  subgraph laws["Trame · Laws"]
    n195["Answers without crashing<br/><small>Requirement</small>"]:::held
    n196["Criteria of the answers without crashing<br/><small>Acceptance criteria</small>"]:::held
    n197["A blocking hole has an owner<br/><small>Requirement</small>"]:::held
    n198["Criteria of the owner of a blocking hole<br/><small>Acceptance criteria</small>"]:::held
    n199["The resolution returns only what it is given<br/><small>Requirement</small>"]:::held
    n200["Criteria of the closed resolution<br/><small>Acceptance criteria</small>"]:::held
    n201["Complete declaration<br/><small>Requirement</small>"]:::held
    n202["Criteria of the complete declaration<br/><small>Acceptance criteria</small>"]:::held
    n203["Complete declaration of a view<br/><small>Requirement</small>"]:::held
    n204["Criteria of the declaration of a view<br/><small>Acceptance criteria</small>"]:::held
    n205["A hole says what is wrong by its code<br/><small>Requirement</small>"]:::held
    n206["Criteria of the code of a hole<br/><small>Acceptance criteria</small>"]:::held
    n207["Produces only the intermediate format<br/><small>Requirement</small>"]:::held
    n208["Criteria of the intermediate format<br/><small>Acceptance criteria</small>"]:::held
    n209["The resolution does not depend on the order<br/><small>Requirement</small>"]:::held
    n210["Criteria of the resolution in any order<br/><small>Acceptance criteria</small>"]:::held
    n211["Same input, same answer<br/><small>Requirement</small>"]:::held
    n212["Criteria of the same answer<br/><small>Acceptance criteria</small>"]:::held
    n213["Kinds and views that can be trusted<br/><small>Goal</small>"]:::neutral
    n214["Without evidence, the status is unknown<br/><small>Requirement</small>"]:::held
    n215["Criteria of the status without evidence<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph libraries["Trame · Libraries"]
    n216["What belongs to a library<br/><small>Requirement</small>"]:::held
    n217["Criteria of what belongs to a library<br/><small>Acceptance criteria</small>"]:::held
    n218["Names of a library's releases<br/><small>Decision</small>"]:::neutral
    n219["A release is settled<br/><small>Requirement</small>"]:::held
    n220["Criteria of a settled release<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph messages["Trame · Messages"]
    n221["Messages of an advance<br/><small>Message catalog</small>"]:::neutral
    n222["Messages of the commands<br/><small>Message catalog</small>"]:::neutral
    n223["Messages of the compiler<br/><small>Message catalog</small>"]:::neutral
    n224["A catalog counts in its language<br/><small>Architecture decision</small>"]:::held
    n225["Messages of the drivers<br/><small>Message catalog</small>"]:::neutral
    n226["Words of Trame's views<br/><small>Message catalog</small>"]:::neutral
    n227["Words of the kinds<br/><small>Message catalog</small>"]:::neutral
    n228["Language<br/><small>Decision</small>"]:::neutral
    n229["Messages of the laws<br/><small>Message catalog</small>"]:::neutral
    n230["Messages of the outputs<br/><small>Message catalog</small>"]:::neutral
    n231["Messages of the platform<br/><small>Message catalog</small>"]:::neutral
    n232["Messages of the scenarios<br/><small>Message catalog</small>"]:::neutral
    n233["Messages of the views<br/><small>Message catalog</small>"]:::neutral
    n234["Words of the views<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Trame · Packages"]
    n235["Grammar of Bash<br/><small>Package</small>"]:::held
    n236["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n237["Grammar of CSS<br/><small>Package</small>"]:::held
    n238["The renderers of documents<br/><small>Package</small>"]:::neutral
    n239["esbuild<br/><small>Package</small>"]:::held
    n240["The commands every project runs<br/><small>Package</small>"]:::neutral
    n241["Grammar of HCL<br/><small>Package</small>"]:::held
    n242["Grammar of HTML<br/><small>Package</small>"]:::held
    n243["The judgment<br/><small>Package</small>"]:::neutral
    n244["The questions of the machine<br/><small>Package</small>"]:::neutral
    n245["Types of Node.js<br/><small>Package</small>"]:::held
    n246["npm's lockfile<br/><small>Standard</small>"]:::neutral
    n247["Audit of the packages<br/><small>Decision</small>"]:::neutral
    n248["The people of the repository<br/><small>Package</small>"]:::neutral
    n249["The standard library<br/><small>Package</small>"]:::neutral
    n250["tsx<br/><small>Package</small>"]:::held
    n251["Grammar of TypeScript<br/><small>Package</small>"]:::held
    n252["TypeScript<br/><small>Package</small>"]:::held
    n253["Order of versions<br/><small>Function</small>"]:::held
    n254["web-tree-sitter<br/><small>Package</small>"]:::held
    n255["Grammar of YAML<br/><small>Package</small>"]:::held
  end
  subgraph page["Trame · The page"]
    n256["Bundle of the page<br/><small>Decision</small>"]:::neutral
    n257["How the engine makes a page<br/><small>Technical choice</small>"]:::held
    n258["The page's program<br/><small>Decision</small>"]:::neutral
    n259["The page is the library's<br/><small>Architecture decision</small>"]:::held
  end
  subgraph platform["Trame · Platform"]
    n260["Amendments go in the sources<br/><small>Technical choice</small>"]:::held
    n261["The TypeScript compiler reads the declarations<br/><small>Technical choice</small>"]:::held
    n262["System files, for reading<br/><small>Implementation</small>"]:::unknown
    n263["Trees on disk<br/><small>Implementation</small>"]:::unknown
    n264["System files, for writing<br/><small>Implementation</small>"]:::unknown
    n265["Each origin its source<br/><small>Technical choice</small>"]:::held
    n266["Where the engine's own files are<br/><small>Decision</small>"]:::neutral
    n267["The engine's own files sit beside its code<br/><small>Technical choice</small>"]:::held
    n268["esbuild<br/><small>Implementation</small>"]:::unknown
    n269["esbuild bundles the page's program<br/><small>Technical choice</small>"]:::unknown
    n270["Example process<br/><small>Function</small>"]:::held
    n271["Example project<br/><small>Decision</small>"]:::neutral
    n272["Scenarios write in memory, over the disk<br/><small>Technical choice</small>"]:::held
    n273["Scenarios run in memory<br/><small>Technical choice</small>"]:::held
    n274["Amendments in place<br/><small>Implementation</small>"]:::held
    n275["Lines shown on an exit in test<br/><small>Decision</small>"]:::neutral
    n276["Packages by their local path<br/><small>Implementation</small>"]:::held
    n277["Packages from the local registry<br/><small>Implementation</small>"]:::held
    n278["Where the local registry is<br/><small>Decision</small>"]:::neutral
    n279["What the scenarios run is measured by V8<br/><small>Technical choice</small>"]:::held
    n280["What the scenarios run is measured by V8, on the machine<br/><small>Architecture decision</small>"]:::held
    n281["Files in memory, over the disk<br/><small>Implementation</small>"]:::held
    n282["Temporary directories in memory<br/><small>Decision</small>"]:::neutral
    n283["Terminal in memory<br/><small>Function</small>"]:::held
    n284["Command line<br/><small>Implementation</small>"]:::held
    n285["SHA-256 hashes<br/><small>Implementation</small>"]:::held
    n286["On a machine, Node.js reads, writes and runs<br/><small>Technical choice</small>"]:::unknown
    n287["Node paths<br/><small>Implementation</small>"]:::held
    n288["NodePlatform<br/><small>Technical choice</small>"]:::held
    n289["Node process<br/><small>Implementation</small>"]:::unknown
    n290["Node programs<br/><small>Implementation</small>"]:::unknown
    n291["Node terminal<br/><small>Implementation</small>"]:::unknown
    n292["No installer in test<br/><small>Implementation</small>"]:::held
    n293["No registry in test<br/><small>Function</small>"]:::held
    n294["Nothing measured in the engine's scenarios<br/><small>Technical choice</small>"]:::held
    n295["npm installs<br/><small>Implementation</small>"]:::unknown
    n296["npm's reports<br/><small>Implementation</small>"]:::unknown
    n297["The sources of the origins are chosen<br/><small>Architecture decision</small>"]:::held
    n298["The sources of each origin<br/><small>Port</small>"]:::neutral
    n299["Packages by their origin<br/><small>Implementation</small>"]:::held
    n300["Each package comes from where its reference says<br/><small>Technical choice</small>"]:::held
    n301["TypeScript compiler<br/><small>Implementation</small>"]:::held
    n302["Results kept in the process<br/><small>Implementation</small>"]:::held
    n303["A run is kept while what it reads is as it was<br/><small>Technical choice</small>"]:::held
    n304["Runs kept in the process<br/><small>Implementation</small>"]:::held
    n305["In the scenarios, runs are kept in the process<br/><small>Technical choice</small>"]:::held
    n306["On a machine, runs are kept on disk<br/><small>Technical choice</small>"]:::unknown
    n307["Runs kept on disk<br/><small>Implementation</small>"]:::unknown
    n308["Stopped clock<br/><small>Function</small>"]:::held
    n309["System clock<br/><small>Implementation</small>"]:::unknown
    n310["Day of the scenarios<br/><small>Decision</small>"]:::neutral
    n311["Time of the scenarios<br/><small>Decision</small>"]:::neutral
    n312["Trame's prelude<br/><small>Implementation</small>"]:::held
    n313["tree-sitter reads the bodies<br/><small>Technical choice</small>"]:::held
    n314["tsx loader<br/><small>Implementation</small>"]:::held
    n315["tsx runs TypeScript<br/><small>Technical choice</small>"]:::held
    n316["Runner of TypeScript<br/><small>Decision</small>"]:::neutral
    n317["V8's coverage<br/><small>Implementation</small>"]:::held
    n318["tree-sitter in WebAssembly<br/><small>Implementation</small>"]:::held
  end
  subgraph principles["Trame · Principles"]
    n319["Who acts is declared<br/><small>Architecture decision</small>"]:::held
    n320["An amendment sits beside the value it changes<br/><small>Architecture decision</small>"]:::held
    n321["A change to a node is a claim<br/><small>Architecture decision</small>"]:::held
    n322["Trame runs the commands libraries offer<br/><small>Architecture decision</small>"]:::unknown
    n323["The data a product carries is a dataset<br/><small>Architecture decision</small>"]:::held
    n324["A product is delivered by a node of the graph<br/><small>Architecture decision</small>"]:::held
    n325["The engine: a graph like any product's<br/><small>Architecture decision</small>"]:::held
    n326["The engine is a provider, for Trame too<br/><small>Architecture decision</small>"]:::unknown
    n327["Every choice is a strategy of its domain<br/><small>Architecture decision</small>"]:::held
    n328["A literal in a body is an error<br/><small>Architecture decision</small>"]:::held
    n329["Evidence is sealed<br/><small>Architecture decision</small>"]:::held
    n330["Generations: frozen engines<br/><small>Architecture decision</small>"]:::held
    n331["The graph is written in TypeScript<br/><small>Architecture decision</small>"]:::held
    n332["The graph: the description of a product<br/><small>Architecture decision</small>"]:::held
    n333["The source carries the history<br/><small>Architecture decision</small>"]:::held
    n334["A key is made of its parts<br/><small>Architecture decision</small>"]:::held
    n335["A library is a Trame project, imported by path<br/><small>Architecture decision</small>"]:::held
    n336["A library is imported by its name<br/><small>Architecture decision</small>"]:::held
    n337["Every question of the machine is an add-on<br/><small>Architecture decision</small>"]:::unknown
    n338["Code holds no hidden decision<br/><small>Architecture decision</small>"]:::held
    n339["The prelude and the compiler know no kind of node<br/><small>Architecture decision</small>"]:::held
    n340["A literal in a kind or a view is an error<br/><small>Architecture decision</small>"]:::held
    n341["One output for each reader<br/><small>Architecture decision</small>"]:::held
    n342["The traversal API is the only way to read the graph<br/><small>Architecture decision</small>"]:::held
    n343["A package is used by its name<br/><small>Architecture decision</small>"]:::held
    n344["What a command does is played in memory first<br/><small>Architecture decision</small>"]:::held
    n345["The prelude: the runtime of the language<br/><small>Architecture decision</small>"]:::held
    n346["A run is kept while what it reads is as it was<br/><small>Architecture decision</small>"]:::unknown
    n347["Trame's SDLC runs with std's tooling<br/><small>Architecture decision</small>"]:::unknown
    n348["A version ships through the graph<br/><small>Architecture decision</small>"]:::unknown
    n349["A technology is chosen in one node<br/><small>Architecture decision</small>"]:::unknown
    n350["Trame builds Trame<br/><small>Architecture decision</small>"]:::held
    n351["An undecided value blocks; it does not crash<br/><small>Architecture decision</small>"]:::held
    n352["Without evidence, a status is unknown<br/><small>Architecture decision</small>"]:::held
    n353["Kinds and views: the vocabulary, as reviewed files<br/><small>Architecture decision</small>"]:::held
    n354["The words are in catalogs<br/><small>Architecture decision</small>"]:::held
  end
  subgraph product["Trame · Product"]
    n355["Candidate dates<br/><small>Decision</small>"]:::neutral
    n356["Claim sets<br/><small>Decision</small>"]:::neutral
    n357["A specification that runs<br/><small>Goal</small>"]:::neutral
    n358["A technology is changed in one node<br/><small>Goal</small>"]:::neutral
    n359["Nodes drawn per kind<br/><small>Decision</small>"]:::neutral
    n360["Owners drawn at random<br/><small>Decision</small>"]:::neutral
    n361["Values drawn by the laws<br/><small>Decision</small>"]:::neutral
    n362["Sort problems by severity<br/><small>Requirement</small>"]:::held
    n363["Criteria of the sort by severity<br/><small>Acceptance criteria</small>"]:::held
    n364["A single source of truth<br/><small>Goal</small>"]:::neutral
    n365["Every choice is a strategy of its domain<br/><small>Goal</small>"]:::neutral
    n366["Values drawn by the laws of a structure<br/><small>Decision</small>"]:::neutral
    n367["What is generic is written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Trame · Releases"]
    n368["Generation 1<br/><small>Release</small>"]:::neutral
    n369["Generation 10<br/><small>Release</small>"]:::neutral
    n370["Generation 100<br/><small>Release</small>"]:::neutral
    n371["Generation 101<br/><small>Release</small>"]:::neutral
    n372["Generation 102<br/><small>Release</small>"]:::neutral
    n373["Generation 103<br/><small>Release</small>"]:::neutral
    n374["Generation 104<br/><small>Release</small>"]:::neutral
    n375["Generation 105<br/><small>Release</small>"]:::neutral
    n376["Generation 106<br/><small>Release</small>"]:::neutral
    n377["Generation 107<br/><small>Release</small>"]:::neutral
    n378["Generation 108<br/><small>Release</small>"]:::neutral
    n379["Generation 109<br/><small>Release</small>"]:::neutral
    n380["Generation 11<br/><small>Release</small>"]:::neutral
    n381["Generation 110<br/><small>Release</small>"]:::neutral
    n382["Generation 111<br/><small>Release</small>"]:::neutral
    n383["Generation 112<br/><small>Release</small>"]:::neutral
    n384["Generation 113<br/><small>Release</small>"]:::neutral
    n385["Generation 114<br/><small>Release</small>"]:::neutral
    n386["Generation 115<br/><small>Release</small>"]:::neutral
    n387["Generation 116<br/><small>Release</small>"]:::neutral
    n388["Generation 117<br/><small>Release</small>"]:::neutral
    n389["Generation 118<br/><small>Release</small>"]:::neutral
    n390["Generation 119<br/><small>Release</small>"]:::neutral
    n391["Generation 12<br/><small>Release</small>"]:::neutral
    n392["Generation 120<br/><small>Release</small>"]:::neutral
    n393["Generation 121<br/><small>Release</small>"]:::neutral
    n394["Generation 122<br/><small>Release</small>"]:::neutral
    n395["Generation 123<br/><small>Release</small>"]:::neutral
    n396["Generation 124<br/><small>Release</small>"]:::neutral
    n397["Generation 125<br/><small>Release</small>"]:::neutral
    n398["Generation 126<br/><small>Release</small>"]:::neutral
    n399["Generation 127<br/><small>Release</small>"]:::neutral
    n400["Generation 128<br/><small>Release</small>"]:::neutral
    n401["Generation 129<br/><small>Release</small>"]:::neutral
    n402["Generation 13<br/><small>Release</small>"]:::neutral
    n403["Generation 130<br/><small>Release</small>"]:::neutral
    n404["Generation 131<br/><small>Release</small>"]:::neutral
    n405["Generation 132<br/><small>Release</small>"]:::neutral
    n406["Generation 133<br/><small>Release</small>"]:::neutral
    n407["Generation 134<br/><small>Release</small>"]:::neutral
    n408["Generation 135<br/><small>Release</small>"]:::neutral
    n409["Generation 136<br/><small>Release</small>"]:::neutral
    n410["Generation 137<br/><small>Release</small>"]:::neutral
    n411["Generation 138<br/><small>Release</small>"]:::neutral
    n412["Generation 139<br/><small>Release</small>"]:::neutral
    n413["Generation 14<br/><small>Release</small>"]:::neutral
    n414["Generation 140<br/><small>Release</small>"]:::neutral
    n415["Generation 141<br/><small>Release</small>"]:::neutral
    n416["Generation 142<br/><small>Release</small>"]:::neutral
    n417["Generation 143<br/><small>Release</small>"]:::neutral
    n418["Generation 144<br/><small>Release</small>"]:::neutral
    n419["Generation 145<br/><small>Release</small>"]:::neutral
    n420["Generation 146<br/><small>Release</small>"]:::neutral
    n421["Generation 147<br/><small>Release</small>"]:::neutral
    n422["Generation 148<br/><small>Release</small>"]:::neutral
    n423["Generation 149<br/><small>Release</small>"]:::neutral
    n424["Generation 15<br/><small>Release</small>"]:::neutral
    n425["Generation 150<br/><small>Release</small>"]:::neutral
    n426["Generation 151<br/><small>Release</small>"]:::neutral
    n427["Generation 152<br/><small>Release</small>"]:::neutral
    n428["Generation 153<br/><small>Release</small>"]:::neutral
    n429["Generation 154<br/><small>Release</small>"]:::neutral
    n430["Generation 155<br/><small>Release</small>"]:::neutral
    n431["Generation 156<br/><small>Release</small>"]:::neutral
    n432["Generation 16<br/><small>Release</small>"]:::neutral
    n433["Generation 17<br/><small>Release</small>"]:::neutral
    n434["Generation 18<br/><small>Release</small>"]:::neutral
    n435["Generation 19<br/><small>Release</small>"]:::neutral
    n436["Generation 2<br/><small>Release</small>"]:::neutral
    n437["Generation 20<br/><small>Release</small>"]:::neutral
    n438["Generation 21<br/><small>Release</small>"]:::neutral
    n439["Generation 22<br/><small>Release</small>"]:::neutral
    n440["Generation 23<br/><small>Release</small>"]:::neutral
    n441["Generation 24<br/><small>Release</small>"]:::neutral
    n442["Generation 25<br/><small>Release</small>"]:::neutral
    n443["Generation 26<br/><small>Release</small>"]:::neutral
    n444["Generation 27<br/><small>Release</small>"]:::neutral
    n445["Generation 28<br/><small>Release</small>"]:::neutral
    n446["Generation 29<br/><small>Release</small>"]:::neutral
    n447["Generation 3<br/><small>Release</small>"]:::neutral
    n448["Generation 30<br/><small>Release</small>"]:::neutral
    n449["Generation 31<br/><small>Release</small>"]:::neutral
    n450["Generation 32<br/><small>Release</small>"]:::neutral
    n451["Generation 33<br/><small>Release</small>"]:::neutral
    n452["Generation 34<br/><small>Release</small>"]:::neutral
    n453["Generation 35<br/><small>Release</small>"]:::neutral
    n454["Generation 36<br/><small>Release</small>"]:::neutral
    n455["Generation 37<br/><small>Release</small>"]:::neutral
    n456["Generation 38<br/><small>Release</small>"]:::neutral
    n457["Generation 39<br/><small>Release</small>"]:::neutral
    n458["Generation 4<br/><small>Release</small>"]:::neutral
    n459["Generation 40<br/><small>Release</small>"]:::neutral
    n460["Generation 41<br/><small>Release</small>"]:::neutral
    n461["Generation 42<br/><small>Release</small>"]:::neutral
    n462["Generation 43<br/><small>Release</small>"]:::neutral
    n463["Generation 44<br/><small>Release</small>"]:::neutral
    n464["Generation 45<br/><small>Release</small>"]:::neutral
    n465["Generation 46<br/><small>Release</small>"]:::neutral
    n466["Generation 47<br/><small>Release</small>"]:::neutral
    n467["Generation 48<br/><small>Release</small>"]:::neutral
    n468["Generation 49<br/><small>Release</small>"]:::neutral
    n469["Generation 5<br/><small>Release</small>"]:::neutral
    n470["Generation 50<br/><small>Release</small>"]:::neutral
    n471["Generation 51<br/><small>Release</small>"]:::neutral
    n472["Generation 52<br/><small>Release</small>"]:::neutral
    n473["Generation 53<br/><small>Release</small>"]:::neutral
    n474["Generation 54<br/><small>Release</small>"]:::neutral
    n475["Generation 55<br/><small>Release</small>"]:::neutral
    n476["Generation 56<br/><small>Release</small>"]:::neutral
    n477["Generation 57<br/><small>Release</small>"]:::neutral
    n478["Generation 58<br/><small>Release</small>"]:::neutral
    n479["Generation 59<br/><small>Release</small>"]:::neutral
    n480["Generation 6<br/><small>Release</small>"]:::neutral
    n481["Generation 60<br/><small>Release</small>"]:::neutral
    n482["Generation 61<br/><small>Release</small>"]:::neutral
    n483["Generation 62<br/><small>Release</small>"]:::neutral
    n484["Generation 63<br/><small>Release</small>"]:::neutral
    n485["Generation 64<br/><small>Release</small>"]:::neutral
    n486["Generation 65<br/><small>Release</small>"]:::neutral
    n487["Generation 66<br/><small>Release</small>"]:::neutral
    n488["Generation 67<br/><small>Release</small>"]:::neutral
    n489["Generation 68<br/><small>Release</small>"]:::neutral
    n490["Generation 69<br/><small>Release</small>"]:::neutral
    n491["Generation 7<br/><small>Release</small>"]:::neutral
    n492["Generation 70<br/><small>Release</small>"]:::neutral
    n493["Generation 71<br/><small>Release</small>"]:::neutral
    n494["Generation 72<br/><small>Release</small>"]:::neutral
    n495["Generation 73<br/><small>Release</small>"]:::neutral
    n496["Generation 74<br/><small>Release</small>"]:::neutral
    n497["Generation 75<br/><small>Release</small>"]:::neutral
    n498["Generation 76<br/><small>Release</small>"]:::neutral
    n499["Generation 77<br/><small>Release</small>"]:::neutral
    n500["Generation 78<br/><small>Release</small>"]:::neutral
    n501["Generation 79<br/><small>Release</small>"]:::neutral
    n502["Generation 8<br/><small>Release</small>"]:::neutral
    n503["Generation 80<br/><small>Release</small>"]:::neutral
    n504["Generation 81<br/><small>Release</small>"]:::neutral
    n505["Generation 82<br/><small>Release</small>"]:::neutral
    n506["Generation 83<br/><small>Release</small>"]:::neutral
    n507["Generation 84<br/><small>Release</small>"]:::neutral
    n508["Generation 85<br/><small>Release</small>"]:::neutral
    n509["Generation 86<br/><small>Release</small>"]:::neutral
    n510["Generation 87<br/><small>Release</small>"]:::neutral
    n511["Generation 88<br/><small>Release</small>"]:::neutral
    n512["Generation 89<br/><small>Release</small>"]:::neutral
    n513["Generation 9<br/><small>Release</small>"]:::neutral
    n514["Generation 90<br/><small>Release</small>"]:::neutral
    n515["Generation 91<br/><small>Release</small>"]:::neutral
    n516["Generation 92<br/><small>Release</small>"]:::neutral
    n517["Generation 93<br/><small>Release</small>"]:::neutral
    n518["Generation 94<br/><small>Release</small>"]:::neutral
    n519["Generation 95<br/><small>Release</small>"]:::neutral
    n520["Generation 96<br/><small>Release</small>"]:::neutral
    n521["Generation 97<br/><small>Release</small>"]:::neutral
    n522["Generation 98<br/><small>Release</small>"]:::neutral
    n523["Generation 99<br/><small>Release</small>"]:::neutral
  end
  subgraph rendering["Trame · Rendering"]
    n524["The formats of a command's documents<br/><small>Technical choice</small>"]:::held
    n525["Documents in Markdown<br/><small>Technical choice</small>"]:::held
    n526["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n527["Kinds and views say what; renderers say how<br/><small>Architecture decision</small>"]:::held
    n528["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n529["The page in HTML<br/><small>Technical choice</small>"]:::held
    n530["Trame's documents, rendered by the library of documents<br/><small>Architecture decision</small>"]:::held
    n531["Figures in the terminal, as text<br/><small>Technical choice</small>"]:::held
    n532["The terminal in plain text<br/><small>Technical choice</small>"]:::held
  end
  subgraph scenarios["Trame · Scenarios"]
    n533["Add-ons, in the order chosen<br/><small>Scenario</small>"]:::held
    n534["What an audience asks is written before the body<br/><small>Scenario</small>"]:::held
    n535["An entry point for callers to identify, in the example<br/><small>Decision</small>"]:::neutral
    n536["A body amended runs amended<br/><small>Scenario</small>"]:::held
    n537["A day an amendment of a body is in force<br/><small>Decision</small>"]:::neutral
    n538["Each branch classed by what decides it<br/><small>Scenario</small>"]:::held
    n539["Branches to class<br/><small>Decision</small>"]:::neutral
    n540["The described engine compiles the example<br/><small>Scenario</small>"]:::held
    n541["V8 counts each way<br/><small>Scenario</small>"]:::held
    n542["The documents write in the decided language<br/><small>Scenario</small>"]:::held
    n543["How the documents write what they show, checked<br/><small>Decision</small>"]:::neutral
    n544["EngineReckons<br/><small>Scenario</small>"]:::held
    n545["Shape of the example<br/><small>Decision</small>"]:::neutral
    n546["C7: the example plays signing in and being admitted (SignedInDrivers), and the rules that guard a reservation (GuardedByRules)<br/><small>Amendment</small>"]:::neutral
    n547["Expected differences on the example<br/><small>Decision</small>"]:::neutral
    n548["The names the sample add-ons give, and the order a choice gives them in: the second first.<br/><small>Decision</small>"]:::neutral
    n549["The first sample add-on<br/><small>Function</small>"]:::held
    n550["The graph as before<br/><small>Scenario</small>"]:::held
    n551["An entry point guarded by rules, in the example<br/><small>Decision</small>"]:::neutral
    n552["The rules that guard an entry point are built with it<br/><small>Scenario</small>"]:::held
    n553["What the scenario of the judgment answers<br/><small>Decision</small>"]:::neutral
    n554["A project judges harder, never softer<br/><small>Scenario</small>"]:::held
    n555["The laws of the kinds hold<br/><small>Scenario</small>"]:::held
    n556["What the engine's reckoning is checked with<br/><small>Decision</small>"]:::neutral
    n557["A sample extension point<br/><small>Port</small>"]:::neutral
    n558["The sample add-ons, second first<br/><small>Technical choice</small>"]:::held
    n559["The second sample add-on<br/><small>Function</small>"]:::held
  end
  subgraph sdlc["Trame · SDLC"]
    n560["Advance<br/><small>Entry point</small>"]:::held
    n561["A generation advanced in one command<br/><small>Scenario</small>"]:::held
    n562["Who advances, and what changes<br/><small>Decision</small>"]:::neutral
    n563["Set the repository's settings<br/><small>Entry point</small>"]:::held
    n564["The decisions of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n565["The rules of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n566["GitHub merges once it holds, asked in a session<br/><small>Technical choice</small>"]:::unknown
    n567["GitHub merges once it holds, asked by its command line<br/><small>Technical choice</small>"]:::unknown
    n568["The candidate is checked by programs<br/><small>Obligation</small>"]:::neutral
    n569["The candidate plays the laws<br/><small>Check</small>"]:::unknown
    n570["The candidate runs on the machine<br/><small>Check</small>"]:::unknown
    n571["The commands Trame takes from std<br/><small>Technical choice</small>"]:::held
    n572["The commands Trame takes from libs/commands<br/><small>Technical choice</small>"]:::unknown
    n573["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n574["The candidate engine<br/><small>Artefact</small>"]:::unknown
    n575["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n576["The engine is verified<br/><small>Obligation</small>"]:::neutral
    n577["How a generation is made<br/><small>Policy</small>"]:::neutral
    n578["The graph page<br/><small>Artefact</small>"]:::held
    n579["How the graph page is opened<br/><small>Decision</small>"]:::neutral
    n580["The graph page opens<br/><small>Check</small>"]:::held
    n581["What the scenario of the graph page shows<br/><small>Decision</small>"]:::neutral
    n582["What the graph page is asked<br/><small>Function</small>"]:::held
    n583["How a generation advances<br/><small>Decision</small>"]:::neutral
    n584["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n585["The language serves what it says<br/><small>Obligation</small>"]:::neutral
    n586["The machine has what Trame needs<br/><small>Check</small>"]:::unknown
    n587["How the repository merges into main<br/><small>Decision</small>"]:::neutral
    n588["D2, decided on 4 and 5 December: the repository's site is published on GitHub Pages by its workflow (SiteWorkflow)<br/><small>Amendment</small>"]:::neutral
    n589["C7: libs/access is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n590["Trame's maintainers<br/><small>Role</small>"]:::neutral
    n591["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n592["How a change merges<br/><small>Policy</small>"]:::neutral
    n593["The next generation<br/><small>Shipment</small>"]:::unknown
    n594["One site, made from the graphs<br/><small>Architecture decision</small>"]:::unknown
    n595["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
    n596["Open the graph page<br/><small>Entry point</small>"]:::held
    n597["Trame's settings, as std's commands read them<br/><small>Scenario</small>"]:::held
    n598["The machines Trame runs on<br/><small>Decision</small>"]:::neutral
    n599["What the machine runs, for Trame<br/><small>Function</small>"]:::unknown
    n600["How a version is carried across Trame's repository<br/><small>Function</small>"]:::held
    n601["How Trame's pull requests are opened<br/><small>Function</small>"]:::held
    n602["Trame's settings in the scenarios<br/><small>Technical choice</small>"]:::held
    n603["How Trame's site is made<br/><small>Function</small>"]:::held
    n604["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n605["trame plan runs in the engine<br/><small>Check</small>"]:::unknown
    n606["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n607["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n608["Read the repository's settings<br/><small>Entry point</small>"]:::held
    n609["The repository's projects<br/><small>Decision</small>"]:::neutral
    n610["C7: libs/access is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n611["The repository is read from GitHub<br/><small>Check</small>"]:::unknown
    n612["The repository left by hand, in the scenario<br/><small>Decision</small>"]:::neutral
    n613["The repository as decided<br/><small>Shipment</small>"]:::unknown
    n614["The repository's work on a machine<br/><small>Technical choice</small>"]:::unknown
    n615["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n616["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n617["The SDLC on the machine<br/><small>Technical choice</small>"]:::unknown
    n618["What the programs of Trame's SDLC say<br/><small>Message catalog</small>"]:::neutral
    n619["How the repository is set<br/><small>Policy</small>"]:::neutral
    n620["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
    n621["The repository's site<br/><small>Artefact</small>"]:::unknown
    n622["The way of the site<br/><small>Policy</small>"]:::neutral
    n623["The site Trame takes from std<br/><small>Technical choice</small>"]:::held
    n624["When the site is made on GitHub<br/><small>Decision</small>"]:::neutral
    n625["C7: libs/access is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n626["The site on GitHub Pages<br/><small>Shipment</small>"]:::unknown
    n627["What the repository's site holds<br/><small>Decision</small>"]:::neutral
    n628["The site's workflow<br/><small>Artefact</small>"]:::unknown
    n629["The engine<br/><small>Artefact</small>"]:::unknown
    n630["Trame's repository<br/><small>Decision</small>"]:::neutral
    n631["Trame's SDLC<br/><small>Component</small>"]:::neutral
    n632["What the machine must also have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph shipping["Trame · Shipping"]
    n633["The fingerprint of a program<br/><small>Decision</small>"]:::neutral
    n634["Who a program is given<br/><small>Function</small>"]:::held
    n635["Evidence of the SDLC<br/><small>Function</small>"]:::held
    n636["Evidence sealed by attribution<br/><small>Technical choice</small>"]:::held
    n637["The plan of a run elsewhere<br/><small>Function</small>"]:::held
    n638["Ship only what holds<br/><small>Requirement</small>"]:::held
    n639["Criteria of shipping only what holds<br/><small>Acceptance criteria</small>"]:::held
    n640["Where the SDLC's evidence is kept<br/><small>Decision</small>"]:::neutral
  end
  subgraph standards["Trame · Standards"]
    n641["The inspector protocol<br/><small>Standard</small>"]:::neutral
    n642["Source maps<br/><small>Standard</small>"]:::neutral
    n643["tree-sitter API<br/><small>Standard</small>"]:::neutral
    n644["TypeScript compiler API<br/><small>Standard</small>"]:::neutral
  end
  subgraph syntax["Trame · Syntax"]
    n645["What the engine's analyses answer<br/><small>Decision</small>"]:::neutral
    n646["What a check answered by a query reads<br/><small>Decision</small>"]:::neutral
    n647["Checks of a body<br/><small>Function</small>"]:::held
    n648["Captures<br/><small>Standard</small>"]:::neutral
    n649["Categories of literals<br/><small>Decision</small>"]:::neutral
    n650["How a literal is shown<br/><small>Decision</small>"]:::neutral
    n651["Roles of a literal<br/><small>Message catalog</small>"]:::neutral
    n652["tree-sitter says what it keeps aside<br/><small>Architecture decision</small>"]:::held
    n653["Every language is read alike, with tree-sitter<br/><small>Architecture decision</small>"]:::held
    n654["std's languages, read by the engine<br/><small>Technical choice</small>"]:::held
    n655["Syntax reader<br/><small>Function</small>"]:::held
  end
  subgraph terraform["Trame · Terraform"]
    n656["Attribute<br/><small>Syntax element</small>"]:::held
    n657["Comment<br/><small>Syntax element</small>"]:::held
    n658["Text<br/><small>Syntax element</small>"]:::held
    n659["HCL<br/><small>Standard</small>"]:::neutral
    n660["Value<br/><small>Syntax element</small>"]:::held
    n661["Module call<br/><small>Syntax element</small>"]:::held
    n662["Terraform<br/><small>Language</small>"]:::held
    n663["Checks of a Terraform module<br/><small>Function</small>"]:::held
    n664["What Terraform's resources may do<br/><small>Decision</small>"]:::neutral
    n665["Terraform modules<br/><small>Standard</small>"]:::neutral
    n666["Terraform's types<br/><small>Standard</small>"]:::neutral
    n667["Terraform writer<br/><small>Function</small>"]:::held
  end
  subgraph typescript["Trame · TypeScript"]
    n668["Names of a program<br/><small>Decision</small>"]:::neutral
    n669["TypeScript writer<br/><small>Function</small>"]:::held
  end
  n31 -->|Deployed in| n14
  n31 -->|Deployed in| n30
  n31 -->|Depends on| n5
  n34 -->|Serves| n365
  n34 -->|Depends on| n44
  n34 -->|Depends on| n36
  n34 -->|Depends on| n38
  n37 -->|Serves| n365
  n37 -->|Applied by| n38
  n37 -->|Applied by| n34
  n37 -->|Applied by| n40
  n39 -->|Serves| n365
  n39 -->|Applied by| n35
  n39 -->|Applied by| n44
  n39 -->|Applied by| n36
  n39 -->|Applied by| n34
  n40 -->|Serves| n357
  n40 -->|Implements| n4
  n41 -->|Serves| n357
  n41 -->|Depends on| n42
  n45 -->|Serves| n357
  n45 -->|Applied by| n46
  n46 -->|In| n1
  n46 -->|Serves| n358
  n47 -->|Verifies| n111
  n47 -->|Verifies| n102
  n47 -->|In| n30
  n47 -->|Depends on| n111
  n47 -->|Depends on| n33
  n47 -->|Depends on| n21
  n47 -->|Depends on| n19
  n47 -->|Depends on| n128
  n47 -->|Depends on| n640
  n47 -->|Depends on| n48
  n47 -->|Depends on| n132
  n47 -->|Depends on| n232
  n49 -->|Verifies| n92
  n49 -->|Verifies| n162
  n49 -->|In| n30
  n49 -->|Depends on| n92
  n49 -->|Depends on| n22
  n49 -->|Depends on| n33
  n49 -->|Depends on| n29
  n49 -->|Depends on| n21
  n49 -->|Depends on| n19
  n49 -->|Depends on| n128
  n49 -->|Depends on| n7
  n49 -->|Depends on| n9
  n49 -->|Depends on| n132
  n49 -->|Depends on| n221
  n49 -->|Depends on| n50
  n49 -->|Depends on| n232
  n53 -->|Verifies| n655
  n53 -->|Verifies| n647
  n53 -->|Verifies| n318
  n53 -->|In| n30
  n53 -->|Depends on| n655
  n53 -->|Depends on| n647
  n53 -->|Depends on| n54
  n53 -->|Depends on| n225
  n53 -->|Depends on| n232
  n55 -->|Verifies| n284
  n55 -->|Verifies| n283
  n55 -->|In| n30
  n55 -->|Depends on| n5
  n55 -->|Depends on| n29
  n55 -->|Depends on| n132
  n55 -->|Depends on| n90
  n55 -->|Depends on| n231
  n55 -->|Depends on| n232
  n56 -->|Verifies| n95
  n56 -->|Verifies| n96
  n56 -->|Verifies| n156
  n56 -->|Verifies| n669
  n56 -->|Verifies| n667
  n56 -->|Verifies| n193
  n56 -->|Verifies| n308
  n56 -->|In| n30
  n56 -->|Depends on| n95
  n56 -->|Depends on| n33
  n56 -->|Depends on| n29
  n56 -->|Depends on| n132
  n56 -->|Depends on| n128
  n56 -->|Depends on| n52
  n56 -->|Depends on| n125
  n56 -->|Depends on| n222
  n56 -->|Depends on| n232
  n57 -->|Verifies| n116
  n57 -->|In| n30
  n57 -->|Depends on| n116
  n57 -->|Depends on| n22
  n57 -->|Depends on| n33
  n57 -->|Depends on| n132
  n57 -->|Depends on| n52
  n57 -->|Depends on| n83
  n57 -->|Depends on| n232
  n58 -->|Verifies| n110
  n58 -->|In| n30
  n58 -->|Depends on| n110
  n58 -->|Depends on| n33
  n58 -->|Depends on| n29
  n58 -->|Depends on| n21
  n58 -->|Depends on| n19
  n58 -->|Depends on| n128
  n58 -->|Depends on| n132
  n58 -->|Depends on| n222
  n58 -->|Depends on| n232
  n59 -->|Verifies| n100
  n59 -->|Verifies| n177
  n59 -->|Verifies| n304
  n59 -->|Verifies| n139
  n59 -->|Verifies| n140
  n59 -->|Verifies| n144
  n59 -->|Verifies| n151
  n59 -->|Verifies| n146
  n59 -->|Verifies| n148
  n59 -->|Verifies| n149
  n59 -->|Verifies| n150
  n59 -->|Verifies| n147
  n59 -->|Verifies| n145
  n59 -->|In| n30
  n59 -->|Depends on| n100
  n59 -->|Depends on| n22
  n59 -->|Depends on| n29
  n59 -->|Depends on| n141
  n59 -->|Depends on| n132
  n59 -->|Depends on| n222
  n59 -->|Depends on| n232
  n60 -->|Verifies| n107
  n60 -->|Verifies| n174
  n60 -->|Verifies| n160
  n60 -->|Verifies| n184
  n60 -->|In| n30
  n60 -->|Depends on| n107
  n60 -->|Depends on| n132
  n60 -->|Depends on| n128
  n60 -->|Depends on| n232
  n61 -->|Verifies| n101
  n61 -->|Verifies| n635
  n61 -->|In| n30
  n61 -->|Depends on| n101
  n61 -->|Depends on| n635
  n61 -->|Depends on| n9
  n61 -->|Depends on| n21
  n61 -->|Depends on| n19
  n61 -->|Depends on| n128
  n61 -->|Depends on| n3
  n61 -->|Depends on| n48
  n61 -->|Depends on| n78
  n61 -->|Depends on| n232
  n62 -->|Verifies| n111
  n62 -->|Verifies| n102
  n62 -->|In| n30
  n62 -->|Depends on| n111
  n62 -->|Depends on| n33
  n62 -->|Depends on| n21
  n62 -->|Depends on| n19
  n62 -->|Depends on| n128
  n62 -->|Depends on| n640
  n62 -->|Depends on| n78
  n62 -->|Depends on| n132
  n62 -->|Depends on| n232
  n63 -->|Verifies| n103
  n63 -->|In| n30
  n63 -->|Depends on| n103
  n63 -->|Depends on| n82
  n63 -->|Depends on| n232
  n64 -->|Verifies| n104
  n64 -->|In| n30
  n64 -->|Depends on| n104
  n64 -->|Depends on| n33
  n64 -->|Depends on| n132
  n64 -->|Depends on| n232
  n65 -->|Verifies| n158
  n65 -->|Verifies| n176
  n65 -->|In| n30
  n65 -->|Depends on| n158
  n65 -->|Depends on| n22
  n65 -->|Depends on| n21
  n65 -->|Depends on| n3
  n65 -->|Depends on| n84
  n65 -->|Depends on| n78
  n65 -->|Depends on| n635
  n65 -->|Depends on| n9
  n65 -->|Depends on| n232
  n66 -->|Verifies| n119
  n66 -->|In| n30
  n66 -->|Depends on| n119
  n66 -->|Depends on| n158
  n66 -->|Depends on| n183
  n66 -->|Depends on| n21
  n66 -->|Depends on| n29
  n66 -->|Depends on| n132
  n66 -->|Depends on| n222
  n66 -->|Depends on| n232
  n67 -->|Verifies| n98
  n67 -->|Verifies| n108
  n67 -->|Verifies| n105
  n67 -->|In| n30
  n67 -->|Depends on| n98
  n67 -->|Depends on| n105
  n67 -->|Depends on| n22
  n67 -->|Depends on| n29
  n67 -->|Depends on| n132
  n67 -->|Depends on| n78
  n67 -->|Depends on| n232
  n68 -->|Verifies| n114
  n68 -->|Verifies| n191
  n68 -->|Verifies| n277
  n68 -->|In| n30
  n68 -->|Depends on| n114
  n68 -->|Depends on| n22
  n68 -->|Depends on| n33
  n68 -->|Depends on| n29
  n68 -->|Depends on| n21
  n68 -->|Depends on| n19
  n68 -->|Depends on| n128
  n68 -->|Depends on| n84
  n68 -->|Depends on| n78
  n68 -->|Depends on| n132
  n68 -->|Depends on| n232
  n68 -->|Depends on| n640
  n69 -->|Verifies| n121
  n69 -->|Verifies| n299
  n69 -->|Verifies| n276
  n69 -->|Verifies| n292
  n69 -->|In| n30
  n69 -->|Depends on| n121
  n69 -->|Depends on| n22
  n69 -->|Depends on| n33
  n69 -->|Depends on| n7
  n69 -->|Depends on| n21
  n69 -->|Depends on| n19
  n69 -->|Depends on| n128
  n69 -->|Depends on| n84
  n69 -->|Depends on| n78
  n69 -->|Depends on| n132
  n69 -->|Depends on| n232
  n69 -->|Depends on| n127
  n70 -->|Verifies| n97
  n70 -->|Verifies| n293
  n70 -->|In| n30
  n70 -->|Depends on| n97
  n70 -->|Depends on| n22
  n70 -->|Depends on| n33
  n70 -->|Depends on| n29
  n70 -->|Depends on| n84
  n70 -->|Depends on| n132
  n70 -->|Depends on| n232
  n70 -->|Depends on| n247
  n71 -->|Verifies| n120
  n71 -->|Verifies| n299
  n71 -->|Verifies| n276
  n71 -->|In| n30
  n71 -->|Depends on| n120
  n71 -->|Depends on| n22
  n71 -->|Depends on| n33
  n71 -->|Depends on| n21
  n71 -->|Depends on| n19
  n71 -->|Depends on| n128
  n71 -->|Depends on| n84
  n71 -->|Depends on| n132
  n71 -->|Depends on| n232
  n72 -->|Verifies| n109
  n72 -->|In| n30
  n72 -->|Depends on| n109
  n72 -->|Depends on| n107
  n72 -->|Depends on| n132
  n72 -->|Depends on| n232
  n73 -->|Verifies| n99
  n73 -->|Verifies| n138
  n73 -->|In| n30
  n73 -->|Depends on| n99
  n73 -->|Depends on| n22
  n73 -->|Depends on| n33
  n73 -->|Depends on| n84
  n73 -->|Depends on| n78
  n73 -->|Depends on| n132
  n73 -->|Depends on| n232
  n75 -->|Verifies| n634
  n75 -->|In| n30
  n75 -->|Depends on| n634
  n75 -->|Depends on| n74
  n75 -->|Depends on| n132
  n75 -->|Depends on| n232
  n76 -->|Verifies| n98
  n76 -->|Verifies| n108
  n76 -->|Verifies| n105
  n76 -->|Verifies| n115
  n76 -->|In| n30
  n76 -->|Depends on| n98
  n76 -->|Depends on| n105
  n76 -->|Depends on| n108
  n76 -->|Depends on| n107
  n76 -->|Depends on| n22
  n76 -->|Depends on| n29
  n76 -->|Depends on| n132
  n76 -->|Depends on| n78
  n76 -->|Depends on| n222
  n76 -->|Depends on| n232
  n77 -->|Verifies| n106
  n77 -->|Verifies| n91
  n77 -->|Verifies| n118
  n77 -->|In| n30
  n77 -->|Depends on| n106
  n77 -->|Depends on| n22
  n77 -->|Depends on| n33
  n77 -->|Depends on| n21
  n77 -->|Depends on| n19
  n77 -->|Depends on| n130
  n77 -->|Depends on| n78
  n77 -->|Depends on| n132
  n77 -->|Depends on| n232
  n77 -->|Depends on| n135
  n77 -->|Depends on| n128
  n79 -->|Verifies| n106
  n79 -->|Verifies| n112
  n79 -->|Verifies| n118
  n79 -->|In| n30
  n79 -->|Depends on| n106
  n79 -->|Depends on| n22
  n79 -->|Depends on| n33
  n79 -->|Depends on| n21
  n79 -->|Depends on| n19
  n79 -->|Depends on| n128
  n79 -->|Depends on| n84
  n79 -->|Depends on| n78
  n79 -->|Depends on| n130
  n79 -->|Depends on| n189
  n79 -->|Depends on| n132
  n79 -->|Depends on| n232
  n79 -->|Depends on| n127
  n79 -->|Depends on| n135
  n80 -->|Verifies| n110
  n80 -->|Verifies| n171
  n80 -->|In| n30
  n80 -->|Depends on| n110
  n80 -->|Depends on| n9
  n80 -->|Depends on| n7
  n80 -->|Depends on| n29
  n80 -->|Depends on| n21
  n80 -->|Depends on| n19
  n80 -->|Depends on| n128
  n80 -->|Depends on| n132
  n80 -->|Depends on| n178
  n80 -->|Depends on| n51
  n80 -->|Depends on| n230
  n80 -->|Depends on| n232
  n81 -->|Verifies| n113
  n81 -->|Verifies| n277
  n81 -->|In| n30
  n81 -->|Depends on| n113
  n81 -->|Depends on| n22
  n81 -->|Depends on| n33
  n81 -->|Depends on| n132
  n81 -->|Depends on| n232
  n81 -->|Depends on| n127
  n81 -->|Depends on| n78
  n85 -->|Verifies| n117
  n85 -->|Verifies| n111
  n85 -->|Verifies| n102
  n85 -->|Verifies| n635
  n85 -->|Verifies| n179
  n85 -->|Verifies| n637
  n85 -->|Verifies| n285
  n85 -->|Verifies| n162
  n85 -->|In| n30
  n85 -->|Depends on| n117
  n85 -->|Depends on| n111
  n85 -->|Depends on| n22
  n85 -->|Depends on| n33
  n85 -->|Depends on| n29
  n85 -->|Depends on| n21
  n85 -->|Depends on| n19
  n85 -->|Depends on| n8
  n85 -->|Depends on| n9
  n85 -->|Depends on| n158
  n85 -->|Depends on| n3
  n85 -->|Depends on| n223
  n85 -->|Depends on| n128
  n85 -->|Depends on| n640
  n85 -->|Depends on| n84
  n85 -->|Depends on| n78
  n85 -->|Depends on| n132
  n85 -->|Depends on| n232
  n86 -->|Verifies| n117
  n86 -->|Verifies| n179
  n86 -->|In| n30
  n86 -->|Depends on| n117
  n86 -->|Depends on| n22
  n86 -->|Depends on| n29
  n86 -->|Depends on| n21
  n86 -->|Depends on| n19
  n86 -->|Depends on| n8
  n86 -->|Depends on| n9
  n86 -->|Depends on| n158
  n86 -->|Depends on| n3
  n86 -->|Depends on| n179
  n86 -->|Depends on| n222
  n86 -->|Depends on| n128
  n86 -->|Depends on| n640
  n86 -->|Depends on| n84
  n86 -->|Depends on| n78
  n86 -->|Depends on| n132
  n86 -->|Depends on| n232
  n87 -->|Verifies| n663
  n87 -->|In| n30
  n87 -->|Depends on| n655
  n87 -->|Depends on| n662
  n87 -->|Depends on| n663
  n87 -->|Depends on| n88
  n87 -->|Depends on| n232
  n89 -->|Verifies| n93
  n89 -->|Verifies| n94
  n89 -->|Verifies| n274
  n89 -->|In| n30
  n89 -->|Depends on| n93
  n89 -->|Depends on| n33
  n89 -->|Depends on| n21
  n89 -->|Depends on| n19
  n89 -->|Depends on| n132
  n89 -->|Depends on| n51
  n89 -->|Depends on| n232
  n91 -->|Serves| n357
  n91 -->|Depends on| n185
  n91 -->|Depends on| n222
  n92 -->|Serves| n357
  n92 -->|Part of| n31
  n92 -->|Depends on| n107
  n92 -->|Depends on| n162
  n92 -->|Depends on| n132
  n92 -->|Depends on| n128
  n92 -->|Depends on| n188
  n92 -->|Depends on| n186
  n92 -->|Depends on| n271
  n92 -->|Depends on| n310
  n92 -->|Depends on| n133
  n92 -->|Depends on| n23
  n92 -->|Depends on| n8
  n92 -->|Depends on| n7
  n92 -->|Depends on| n9
  n92 -->|Depends on| n19
  n92 -->|Depends on| n10
  n92 -->|Depends on| n163
  n92 -->|Depends on| n28
  n92 -->|Depends on| n222
  n92 -->|Depends on| n221
  n92 -->|Depends on| n189
  n92 -->|Depends on| n190
  n92 -->|Depends on| n192
  n92 -->|Depends on| n191
  n92 -->|Depends on| n3
  n92 -->|Depends on| n176
  n92 -->|Depends on| n127
  n93 -->|Serves| n364
  n93 -->|Part of| n31
  n93 -->|Depends on| n107
  n93 -->|Depends on| n94
  n93 -->|Depends on| n0
  n93 -->|Depends on| n28
  n93 -->|Depends on| n222
  n94 -->|Serves| n364
  n94 -->|Depends on| n107
  n94 -->|Depends on| n172
  n94 -->|Depends on| n20
  n94 -->|Depends on| n178
  n94 -->|Depends on| n176
  n94 -->|Depends on| n128
  n94 -->|Depends on| n19
  n94 -->|Depends on| n222
  n94 -->|Depends on| n122
  n95 -->|Serves| n357
  n95 -->|Part of| n31
  n95 -->|Depends on| n107
  n95 -->|Depends on| n96
  n95 -->|Depends on| n9
  n95 -->|Depends on| n19
  n95 -->|Depends on| n28
  n95 -->|Depends on| n222
  n96 -->|Serves| n357
  n96 -->|Depends on| n107
  n96 -->|Depends on| n156
  n96 -->|Depends on| n222
  n97 -->|Serves| n364
  n97 -->|Part of| n31
  n97 -->|Depends on| n107
  n97 -->|Depends on| n18
  n97 -->|Depends on| n247
  n97 -->|Depends on| n128
  n97 -->|Depends on| n7
  n97 -->|Depends on| n9
  n97 -->|Depends on| n19
  n97 -->|Depends on| n253
  n97 -->|Depends on| n28
  n97 -->|Depends on| n222
  n98 -->|Serves| n357
  n98 -->|Part of| n31
  n98 -->|Depends on| n132
  n98 -->|Depends on| n107
  n98 -->|Depends on| n115
  n98 -->|Depends on| n158
  n98 -->|Depends on| n183
  n98 -->|Depends on| n96
  n98 -->|Depends on| n108
  n98 -->|Depends on| n9
  n98 -->|Depends on| n19
  n98 -->|Depends on| n21
  n98 -->|Depends on| n28
  n98 -->|Depends on| n222
  n98 -->|Depends on| n94
  n98 -->|Depends on| n0
  n98 -->|Depends on| n109
  n98 -->|Depends on| n102
  n98 -->|Depends on| n101
  n98 -->|Depends on| n635
  n99 -->|Serves| n357
  n99 -->|Part of| n31
  n99 -->|Depends on| n107
  n99 -->|Depends on| n156
  n99 -->|Depends on| n96
  n99 -->|Depends on| n2
  n99 -->|Depends on| n138
  n99 -->|Depends on| n256
  n99 -->|Depends on| n137
  n99 -->|Depends on| n7
  n99 -->|Depends on| n9
  n99 -->|Depends on| n19
  n99 -->|Depends on| n28
  n99 -->|Depends on| n222
  n100 -->|Serves| n357
  n100 -->|Part of| n31
  n100 -->|Depends on| n107
  n100 -->|Depends on| n142
  n100 -->|Depends on| n28
  n100 -->|Depends on| n222
  n100 -->|Depends on| n91
  n101 -->|Serves| n638
  n101 -->|Depends on| n635
  n101 -->|Depends on| n7
  n101 -->|Depends on| n19
  n101 -->|Depends on| n222
  n102 -->|Serves| n638
  n102 -->|Depends on| n132
  n102 -->|Depends on| n635
  n102 -->|Depends on| n222
  n103 -->|Serves| n357
  n103 -->|Depends on| n32
  n104 -->|Serves| n357
  n104 -->|Part of| n31
  n104 -->|Depends on| n107
  n104 -->|Depends on| n103
  n104 -->|Depends on| n7
  n104 -->|Depends on| n9
  n104 -->|Depends on| n19
  n104 -->|Depends on| n28
  n104 -->|Depends on| n132
  n104 -->|Depends on| n222
  n105 -->|Serves| n357
  n105 -->|Part of| n31
  n105 -->|Depends on| n107
  n105 -->|Depends on| n108
  n105 -->|Depends on| n183
  n105 -->|Depends on| n28
  n105 -->|Depends on| n222
  n106 -->|Serves| n364
  n106 -->|Part of| n31
  n106 -->|Depends on| n107
  n106 -->|Depends on| n128
  n106 -->|Depends on| n176
  n106 -->|Depends on| n20
  n106 -->|Depends on| n130
  n106 -->|Depends on| n189
  n106 -->|Depends on| n7
  n106 -->|Depends on| n9
  n106 -->|Depends on| n19
  n106 -->|Depends on| n28
  n106 -->|Depends on| n222
  n106 -->|Depends on| n21
  n106 -->|Depends on| n132
  n106 -->|Depends on| n112
  n106 -->|Depends on| n127
  n106 -->|Depends on| n91
  n106 -->|Depends on| n108
  n106 -->|Depends on| n118
  n106 -->|Depends on| n162
  n107 -->|Serves| n357
  n107 -->|Depends on| n132
  n107 -->|Depends on| n158
  n107 -->|Depends on| n157
  n107 -->|Depends on| n169
  n107 -->|Depends on| n183
  n107 -->|Depends on| n171
  n107 -->|Depends on| n28
  n107 -->|Depends on| n21
  n107 -->|Depends on| n3
  n107 -->|Depends on| n362
  n107 -->|Depends on| n222
  n107 -->|Depends on| n128
  n107 -->|Depends on| n178
  n107 -->|Depends on| n108
  n107 -->|Depends on| n126
  n107 -->|Depends on| n172
  n107 -->|Depends on| n19
  n107 -->|Depends on| n7
  n107 -->|Depends on| n655
  n107 -->|Depends on| n174
  n107 -->|Depends on| n160
  n107 -->|Depends on| n184
  n107 -->|Depends on| n176
  n108 -->|Serves| n357
  n108 -->|Depends on| n185
  n108 -->|Depends on| n222
  n109 -->|Serves| n357
  n109 -->|Depends on| n258
  n109 -->|Depends on| n96
  n109 -->|Depends on| n156
  n109 -->|Depends on| n2
  n109 -->|Depends on| n138
  n109 -->|Depends on| n256
  n109 -->|Depends on| n19
  n109 -->|Depends on| n222
  n110 -->|Serves| n364
  n110 -->|Part of| n31
  n110 -->|Depends on| n107
  n110 -->|Depends on| n171
  n110 -->|Depends on| n9
  n110 -->|Depends on| n28
  n110 -->|Depends on| n222
  n111 -->|Serves| n638
  n111 -->|Part of| n31
  n111 -->|Depends on| n132
  n111 -->|Depends on| n107
  n111 -->|Depends on| n102
  n111 -->|Depends on| n635
  n111 -->|Depends on| n9
  n111 -->|Depends on| n19
  n111 -->|Depends on| n28
  n111 -->|Depends on| n222
  n112 -->|Serves| n364
  n113 -->|Serves| n364
  n113 -->|Part of| n31
  n113 -->|Depends on| n107
  n113 -->|Depends on| n128
  n113 -->|Depends on| n176
  n113 -->|Depends on| n127
  n113 -->|Depends on| n7
  n113 -->|Depends on| n8
  n113 -->|Depends on| n19
  n113 -->|Depends on| n28
  n113 -->|Depends on| n222
  n114 -->|Serves| n364
  n114 -->|Part of| n31
  n114 -->|Depends on| n107
  n114 -->|Depends on| n128
  n114 -->|Depends on| n176
  n114 -->|Depends on| n172
  n114 -->|Depends on| n219
  n114 -->|Depends on| n218
  n114 -->|Depends on| n192
  n114 -->|Depends on| n191
  n114 -->|Depends on| n7
  n114 -->|Depends on| n9
  n114 -->|Depends on| n8
  n114 -->|Depends on| n19
  n114 -->|Depends on| n10
  n114 -->|Depends on| n163
  n114 -->|Depends on| n3
  n114 -->|Depends on| n28
  n114 -->|Depends on| n222
  n114 -->|Depends on| n221
  n114 -->|Depends on| n193
  n114 -->|Depends on| n117
  n114 -->|Depends on| n132
  n115 -->|Serves| n357
  n115 -->|Depends on| n107
  n115 -->|Depends on| n183
  n115 -->|Depends on| n28
  n116 -->|Serves| n357
  n116 -->|Part of| n31
  n116 -->|Depends on| n95
  n116 -->|Depends on| n21
  n117 -->|Serves| n638
  n117 -->|Part of| n31
  n117 -->|Depends on| n132
  n117 -->|Depends on| n107
  n117 -->|Depends on| n99
  n117 -->|Depends on| n156
  n117 -->|Depends on| n96
  n117 -->|Depends on| n635
  n117 -->|Depends on| n637
  n117 -->|Depends on| n638
  n117 -->|Depends on| n2
  n117 -->|Depends on| n138
  n117 -->|Depends on| n633
  n117 -->|Depends on| n21
  n117 -->|Depends on| n108
  n117 -->|Depends on| n7
  n117 -->|Depends on| n9
  n117 -->|Depends on| n19
  n117 -->|Depends on| n28
  n117 -->|Depends on| n162
  n117 -->|Depends on| n222
  n117 -->|Depends on| n109
  n117 -->|Depends on| n655
  n117 -->|Depends on| n634
  n118 -->|Serves| n364
  n118 -->|Depends on| n135
  n118 -->|Depends on| n130
  n118 -->|Depends on| n128
  n118 -->|Depends on| n176
  n118 -->|Depends on| n112
  n118 -->|Depends on| n7
  n118 -->|Depends on| n19
  n118 -->|Depends on| n222
  n119 -->|Serves| n357
  n119 -->|Part of| n31
  n119 -->|Depends on| n107
  n119 -->|Depends on| n158
  n119 -->|Depends on| n183
  n119 -->|Depends on| n169
  n119 -->|Depends on| n28
  n119 -->|Depends on| n222
  n120 -->|Serves| n364
  n120 -->|Part of| n31
  n120 -->|Depends on| n107
  n120 -->|Depends on| n7
  n120 -->|Depends on| n9
  n120 -->|Depends on| n19
  n120 -->|Depends on| n253
  n120 -->|Depends on| n21
  n120 -->|Depends on| n132
  n120 -->|Depends on| n28
  n120 -->|Depends on| n222
  n121 -->|Serves| n364
  n121 -->|Part of| n31
  n121 -->|Depends on| n107
  n121 -->|Depends on| n128
  n121 -->|Depends on| n176
  n121 -->|Depends on| n7
  n121 -->|Depends on| n9
  n121 -->|Depends on| n127
  n121 -->|Depends on| n20
  n121 -->|Depends on| n189
  n121 -->|Depends on| n19
  n121 -->|Depends on| n17
  n121 -->|Depends on| n246
  n121 -->|Depends on| n28
  n121 -->|Depends on| n222
  n121 -->|Depends on| n21
  n121 -->|Depends on| n132
  n138 -->|Serves| n357
  n138 -->|Depends on| n15
  n138 -->|Depends on| n136
  n139 -->|Serves| n357
  n139 -->|Depends on| n222
  n140 -->|Implements| n142
  n140 -->|Depends on| n3
  n140 -->|Depends on| n139
  n140 -->|Depends on| n222
  n143 -->|Chooses| n140
  n143 -->|Chooses| n144
  n143 -->|Chooses| n151
  n143 -->|Chooses| n146
  n143 -->|Chooses| n148
  n143 -->|Chooses| n149
  n143 -->|Chooses| n150
  n143 -->|Chooses| n147
  n143 -->|Chooses| n145
  n143 -->|In| n14
  n143 -->|In| n30
  n144 -->|Implements| n142
  n144 -->|Depends on| n8
  n144 -->|Depends on| n7
  n144 -->|Depends on| n9
  n144 -->|Depends on| n19
  n144 -->|Depends on| n141
  n144 -->|Depends on| n139
  n144 -->|Depends on| n222
  n145 -->|Implements| n142
  n145 -->|Depends on| n8
  n145 -->|Depends on| n7
  n145 -->|Depends on| n9
  n145 -->|Depends on| n17
  n145 -->|Depends on| n128
  n145 -->|Depends on| n19
  n145 -->|Depends on| n139
  n145 -->|Depends on| n222
  n146 -->|Implements| n142
  n146 -->|Depends on| n8
  n146 -->|Depends on| n9
  n146 -->|Depends on| n23
  n146 -->|Depends on| n19
  n146 -->|Depends on| n141
  n146 -->|Depends on| n139
  n146 -->|Depends on| n222
  n147 -->|Implements| n142
  n147 -->|Depends on| n18
  n147 -->|Depends on| n21
  n147 -->|Depends on| n139
  n147 -->|Depends on| n222
  n148 -->|Implements| n142
  n148 -->|Depends on| n8
  n148 -->|Depends on| n9
  n148 -->|Depends on| n12
  n148 -->|Depends on| n19
  n148 -->|Depends on| n141
  n148 -->|Depends on| n139
  n148 -->|Depends on| n222
  n149 -->|Implements| n142
  n149 -->|Depends on| n139
  n149 -->|Depends on| n222
  n150 -->|Implements| n142
  n150 -->|Depends on| n3
  n150 -->|Depends on| n141
  n150 -->|Depends on| n139
  n150 -->|Depends on| n222
  n151 -->|Implements| n142
  n151 -->|Depends on| n8
  n151 -->|Depends on| n9
  n151 -->|Depends on| n21
  n151 -->|Depends on| n19
  n151 -->|Depends on| n141
  n151 -->|Depends on| n139
  n151 -->|Depends on| n222
  n152 -->|In| n14
  n152 -->|In| n26
  n152 -->|In| n30
  n152 -->|In| n1
  n152 -->|Serves| n364
  n154 -->|Serves| n364
  n154 -->|Applied by| n152
  n154 -->|Applied by| n228
  n155 -->|Serves| n364
  n156 -->|Serves| n357
  n156 -->|Depends on| n132
  n156 -->|Depends on| n128
  n156 -->|Depends on| n19
  n156 -->|Depends on| n185
  n156 -->|Depends on| n20
  n156 -->|Depends on| n193
  n156 -->|Depends on| n223
  n156 -->|Depends on| n127
  n157 -->|Serves| n357
  n157 -->|Depends on| n123
  n157 -->|Depends on| n175
  n157 -->|Depends on| n178
  n157 -->|Depends on| n20
  n157 -->|Depends on| n128
  n157 -->|Depends on| n233
  n157 -->|Depends on| n179
  n157 -->|Depends on| n132
  n158 -->|Serves| n357
  n158 -->|Depends on| n128
  n158 -->|Depends on| n362
  n158 -->|Depends on| n159
  n158 -->|Depends on| n178
  n158 -->|Depends on| n175
  n158 -->|Depends on| n15
  n158 -->|Depends on| n7
  n158 -->|Depends on| n19
  n158 -->|Depends on| n180
  n158 -->|Depends on| n176
  n158 -->|Depends on| n166
  n158 -->|Depends on| n185
  n158 -->|Depends on| n193
  n158 -->|Depends on| n20
  n158 -->|Depends on| n223
  n158 -->|Depends on| n164
  n158 -->|Depends on| n162
  n158 -->|Depends on| n12
  n158 -->|Depends on| n127
  n158 -->|Depends on| n167
  n158 -->|Depends on| n646
  n158 -->|Depends on| n645
  n158 -->|Depends on| n648
  n158 -->|Depends on| n34
  n158 -->|Depends on| n35
  n158 -->|Depends on| n4
  n159 -->|Serves| n357
  n160 -->|Serves| n357
  n160 -->|Depends on| n132
  n160 -->|Depends on| n3
  n160 -->|Depends on| n21
  n160 -->|Depends on| n230
  n162 -->|Serves| n357
  n162 -->|Depends on| n128
  n162 -->|Depends on| n188
  n162 -->|Depends on| n176
  n162 -->|Depends on| n7
  n162 -->|Depends on| n19
  n162 -->|Depends on| n10
  n162 -->|Depends on| n163
  n164 -->|Serves| n357
  n165 -->|Serves| n357
  n166 -->|Serves| n357
  n166 -->|Depends on| n20
  n166 -->|Depends on| n223
  n166 -->|Depends on| n175
  n166 -->|Depends on| n178
  n166 -->|Depends on| n153
  n166 -->|Depends on| n165
  n166 -->|Depends on| n366
  n166 -->|Depends on| n128
  n166 -->|Depends on| n253
  n166 -->|Depends on| n155
  n166 -->|Depends on| n164
  n167 -->|Serves| n357
  n167 -->|Depends on| n362
  n167 -->|Depends on| n223
  n169 -->|Serves| n357
  n169 -->|Depends on| n11
  n169 -->|Depends on| n193
  n169 -->|Depends on| n129
  n169 -->|Depends on| n128
  n169 -->|Depends on| n359
  n169 -->|Depends on| n356
  n169 -->|Depends on| n165
  n169 -->|Depends on| n360
  n169 -->|Depends on| n361
  n169 -->|Depends on| n178
  n169 -->|Depends on| n7
  n169 -->|Depends on| n19
  n169 -->|Depends on| n176
  n169 -->|Depends on| n166
  n169 -->|Depends on| n20
  n169 -->|Depends on| n127
  n169 -->|Depends on| n229
  n169 -->|Depends on| n201
  n169 -->|Depends on| n195
  n169 -->|Depends on| n197
  n169 -->|Depends on| n205
  n169 -->|Depends on| n214
  n169 -->|Depends on| n211
  n169 -->|Depends on| n209
  n169 -->|Depends on| n199
  n170 -->|Serves| n213
  n170 -->|Applied by| n169
  n170 -->|Applied by| n183
  n171 -->|Serves| n364
  n171 -->|Depends on| n128
  n171 -->|Depends on| n178
  n171 -->|Depends on| n7
  n171 -->|Depends on| n19
  n171 -->|Depends on| n20
  n171 -->|Depends on| n230
  n172 -->|Serves| n364
  n172 -->|Depends on| n175
  n172 -->|Depends on| n20
  n172 -->|Depends on| n230
  n174 -->|Serves| n357
  n174 -->|Depends on| n128
  n174 -->|Depends on| n355
  n174 -->|Depends on| n173
  n174 -->|Depends on| n3
  n174 -->|Depends on| n172
  n174 -->|Depends on| n183
  n174 -->|Depends on| n228
  n175 -->|Serves| n357
  n175 -->|Depends on| n644
  n176 -->|Serves| n357
  n176 -->|Depends on| n128
  n176 -->|Depends on| n7
  n176 -->|Depends on| n19
  n176 -->|Depends on| n189
  n176 -->|Depends on| n20
  n176 -->|Depends on| n127
  n177 -->|Serves| n357
  n177 -->|Implements| n12
  n177 -->|Depends on| n7
  n177 -->|Depends on| n19
  n177 -->|Depends on| n10
  n177 -->|Depends on| n168
  n177 -->|Depends on| n25
  n178 -->|Serves| n357
  n178 -->|Depends on| n216
  n179 -->|Serves| n357
  n179 -->|Depends on| n222
  n180 -->|Serves| n357
  n180 -->|Depends on| n178
  n180 -->|Depends on| n182
  n180 -->|Depends on| n32
  n180 -->|Depends on| n11
  n180 -->|Depends on| n25
  n180 -->|Depends on| n10
  n180 -->|Depends on| n19
  n180 -->|Depends on| n175
  n180 -->|Depends on| n124
  n180 -->|Depends on| n223
  n180 -->|Depends on| n129
  n180 -->|Depends on| n20
  n181 -->|Serves| n364
  n181 -->|Applied by| n166
  n181 -->|Applied by| n183
  n183 -->|Serves| n357
  n183 -->|Depends on| n193
  n183 -->|Depends on| n123
  n183 -->|Depends on| n134
  n183 -->|Depends on| n128
  n183 -->|Depends on| n15
  n183 -->|Depends on| n7
  n183 -->|Depends on| n19
  n183 -->|Depends on| n20
  n183 -->|Depends on| n176
  n183 -->|Depends on| n230
  n183 -->|Depends on| n233
  n183 -->|Depends on| n203
  n183 -->|Depends on| n195
  n183 -->|Depends on| n211
  n183 -->|Depends on| n207
  n184 -->|Serves| n357
  n184 -->|Depends on| n7
  n184 -->|Depends on| n19
  n184 -->|Depends on| n128
  n184 -->|Depends on| n176
  n184 -->|Depends on| n161
  n185 -->|Serves| n357
  n185 -->|Depends on| n131
  n185 -->|Depends on| n128
  n185 -->|Depends on| n19
  n185 -->|Depends on| n20
  n185 -->|Depends on| n193
  n185 -->|Depends on| n223
  n186 -->|Refines| n357
  n187 -->|Accepts| n186
  n191 -->|Serves| n357
  n191 -->|Depends on| n192
  n193 -->|Serves| n357
  n193 -->|Depends on| n655
  n193 -->|Depends on| n647
  n193 -->|Depends on| n669
  n193 -->|Depends on| n662
  n193 -->|Depends on| n665
  n193 -->|Depends on| n667
  n193 -->|Depends on| n663
  n193 -->|Depends on| n15
  n193 -->|Depends on| n7
  n193 -->|Depends on| n19
  n193 -->|Depends on| n225
  n194 -->|Serves| n357
  n194 -->|Applied by| n193
  n195 -->|Refines| n213
  n196 -->|Accepts| n195
  n197 -->|Refines| n213
  n198 -->|Accepts| n197
  n199 -->|Refines| n213
  n200 -->|Accepts| n199
  n201 -->|Refines| n213
  n202 -->|Accepts| n201
  n203 -->|Refines| n213
  n204 -->|Accepts| n203
  n205 -->|Refines| n213
  n206 -->|Accepts| n205
  n207 -->|Refines| n213
  n208 -->|Accepts| n207
  n209 -->|Refines| n211
  n209 -->|Depends on| n211
  n210 -->|Accepts| n209
  n211 -->|Refines| n213
  n212 -->|Accepts| n211
  n214 -->|Refines| n213
  n215 -->|Accepts| n214
  n216 -->|Refines| n367
  n217 -->|Accepts| n216
  n219 -->|Refines| n367
  n220 -->|Accepts| n219
  n221 -->|Written in| n228
  n221 -->|Depends on| n228
  n222 -->|Written in| n228
  n222 -->|Depends on| n228
  n223 -->|Written in| n228
  n223 -->|Depends on| n228
  n224 -->|Serves| n364
  n224 -->|Applied by| n223
  n224 -->|Applied by| n233
  n224 -->|Applied by| n222
  n224 -->|Applied by| n232
  n224 -->|Applied by| n221
  n225 -->|Written in| n228
  n226 -->|Written in| n228
  n227 -->|Written in| n228
  n229 -->|Written in| n228
  n230 -->|Written in| n228
  n231 -->|Written in| n228
  n232 -->|Written in| n228
  n232 -->|Depends on| n228
  n233 -->|Written in| n228
  n233 -->|Depends on| n228
  n234 -->|Written in| n228
  n236 -->|Serves| n364
  n238 -->|Serves| n364
  n240 -->|Serves| n364
  n243 -->|Serves| n364
  n244 -->|Serves| n364
  n246 -->|Serves| n364
  n248 -->|Serves| n364
  n249 -->|Serves| n364
  n253 -->|Serves| n364
  n257 -->|In| n14
  n257 -->|In| n30
  n257 -->|Serves| n358
  n259 -->|Serves| n357
  n259 -->|Applied by| n257
  n260 -->|Chooses| n274
  n260 -->|In| n14
  n260 -->|In| n30
  n260 -->|Serves| n358
  n261 -->|Chooses| n301
  n261 -->|In| n14
  n261 -->|In| n30
  n261 -->|Serves| n358
  n262 -->|Implements| n7
  n263 -->|Implements| n8
  n264 -->|Implements| n9
  n265 -->|Chooses| n276
  n265 -->|Chooses| n277
  n265 -->|In| n14
  n265 -->|In| n30
  n267 -->|Chooses| n312
  n267 -->|In| n14
  n267 -->|In| n30
  n267 -->|In| n6
  n267 -->|Serves| n358
  n268 -->|Implements| n2
  n268 -->|Uses| n239
  n269 -->|Chooses| n268
  n269 -->|In| n14
  n269 -->|In| n30
  n269 -->|Serves| n358
  n270 -->|Implements| n21
  n270 -->|Implements| n23
  n270 -->|Implements| n22
  n270 -->|Depends on| n271
  n270 -->|Depends on| n19
  n270 -->|Depends on| n132
  n270 -->|Depends on| n231
  n272 -->|Chooses| n281
  n272 -->|Chooses| n292
  n272 -->|In| n30
  n272 -->|Serves| n358
  n273 -->|Chooses| n283
  n273 -->|Chooses| n308
  n273 -->|Chooses| n293
  n273 -->|Chooses| n270
  n273 -->|In| n30
  n273 -->|Serves| n358
  n274 -->|Implements| n0
  n274 -->|Depends on| n7
  n274 -->|Depends on| n9
  n276 -->|Implements| n298
  n276 -->|Depends on| n8
  n276 -->|Depends on| n9
  n276 -->|Depends on| n7
  n276 -->|Depends on| n19
  n277 -->|Implements| n298
  n277 -->|Depends on| n8
  n277 -->|Depends on| n9
  n277 -->|Depends on| n7
  n277 -->|Depends on| n19
  n277 -->|Depends on| n278
  n277 -->|Depends on| n128
  n279 -->|Chooses| n317
  n279 -->|In| n14
  n279 -->|In| n6
  n280 -->|Serves| n358
  n280 -->|Applied by| n317
  n280 -->|Applied by| n279
  n280 -->|Applied by| n294
  n281 -->|Implements| n7
  n281 -->|Implements| n9
  n281 -->|Implements| n8
  n281 -->|Implements| n33
  n281 -->|Depends on| n19
  n281 -->|Depends on| n282
  n281 -->|Depends on| n231
  n283 -->|Implements| n28
  n283 -->|Implements| n29
  n283 -->|Depends on| n275
  n283 -->|Depends on| n231
  n284 -->|Implements| n5
  n284 -->|Depends on| n28
  n284 -->|Depends on| n132
  n284 -->|Depends on| n126
  n284 -->|Depends on| n231
  n285 -->|Implements| n10
  n286 -->|Chooses| n262
  n286 -->|Chooses| n264
  n286 -->|Chooses| n263
  n286 -->|Chooses| n289
  n286 -->|Chooses| n290
  n286 -->|Chooses| n291
  n286 -->|Chooses| n309
  n286 -->|Chooses| n296
  n286 -->|Chooses| n295
  n286 -->|In| n14
  n286 -->|Serves| n358
  n287 -->|Implements| n19
  n288 -->|Chooses| n287
  n288 -->|Chooses| n285
  n288 -->|Chooses| n284
  n288 -->|Chooses| n302
  n288 -->|In| n14
  n288 -->|In| n30
  n288 -->|In| n6
  n288 -->|Serves| n358
  n289 -->|Implements| n21
  n289 -->|Depends on| n316
  n289 -->|Depends on| n133
  n290 -->|Implements| n23
  n290 -->|Depends on| n316
  n291 -->|Implements| n28
  n291 -->|Depends on| n231
  n292 -->|Implements| n17
  n292 -->|Depends on| n9
  n292 -->|Depends on| n19
  n292 -->|Depends on| n128
  n292 -->|Depends on| n246
  n293 -->|Implements| n18
  n294 -->|Chooses| n40
  n294 -->|In| n30
  n295 -->|Implements| n17
  n296 -->|Implements| n18
  n297 -->|Serves| n358
  n297 -->|Applied by| n298
  n297 -->|Applied by| n265
  n297 -->|Applied by| n299
  n299 -->|Depends on| n298
  n300 -->|Chooses| n299
  n300 -->|In| n14
  n300 -->|In| n30
  n300 -->|Serves| n358
  n301 -->|Implements| n32
  n301 -->|Uses| n252
  n301 -->|Uses| n245
  n302 -->|Implements| n11
  n303 -->|Chooses| n177
  n303 -->|In| n14
  n303 -->|In| n30
  n303 -->|Serves| n358
  n304 -->|Implements| n25
  n305 -->|Chooses| n304
  n305 -->|In| n30
  n305 -->|Serves| n358
  n306 -->|Chooses| n307
  n306 -->|In| n14
  n306 -->|Serves| n358
  n307 -->|Implements| n25
  n307 -->|Depends on| n128
  n307 -->|Depends on| n266
  n307 -->|Depends on| n162
  n307 -->|Depends on| n168
  n308 -->|Implements| n3
  n308 -->|Depends on| n310
  n308 -->|Depends on| n311
  n309 -->|Implements| n3
  n309 -->|Depends on| n133
  n312 -->|Implements| n20
  n312 -->|Depends on| n266
  n313 -->|Chooses| n318
  n313 -->|In| n14
  n313 -->|In| n30
  n313 -->|Serves| n358
  n314 -->|Implements| n15
  n314 -->|Uses| n250
  n314 -->|Depends on| n20
  n314 -->|Depends on| n127
  n315 -->|Chooses| n314
  n315 -->|In| n14
  n315 -->|In| n30
  n315 -->|Serves| n358
  n317 -->|Implements| n4
  n317 -->|Depends on| n641
  n317 -->|Depends on| n642
  n318 -->|Implements| n27
  n318 -->|Uses| n254
  n318 -->|Uses| n251
  n318 -->|Uses| n242
  n318 -->|Uses| n237
  n318 -->|Uses| n235
  n318 -->|Uses| n255
  n318 -->|Depends on| n231
  n319 -->|Serves| n357
  n319 -->|Applied by| n158
  n319 -->|Applied by| n106
  n320 -->|Serves| n364
  n320 -->|Applied by| n260
  n321 -->|Serves| n364
  n321 -->|Applied by| n158
  n321 -->|Applied by| n169
  n322 -->|Serves| n367
  n322 -->|Applied by| n571
  n322 -->|Applied by| n572
  n323 -->|Serves| n364
  n323 -->|Applied by| n164
  n323 -->|Applied by| n166
  n324 -->|Serves| n357
  n324 -->|Applied by| n99
  n324 -->|Applied by| n137
  n325 -->|Serves| n357
  n325 -->|Applied by| n31
  n325 -->|Applied by| n24
  n325 -->|Applied by| n16
  n325 -->|Applied by| n13
  n326 -->|Serves| n367
  n326 -->|Applied by| n572
  n326 -->|Applied by| n654
  n327 -->|Serves| n365
  n328 -->|Serves| n364
  n328 -->|Applied by| n158
  n328 -->|Applied by| n655
  n329 -->|Serves| n357
  n329 -->|Applied by| n636
  n330 -->|Serves| n357
  n330 -->|Applied by| n92
  n330 -->|Applied by| n186
  n330 -->|Applied by| n550
  n330 -->|Applied by| n547
  n331 -->|Serves| n357
  n331 -->|Applied by| n180
  n331 -->|Applied by| n32
  n331 -->|Applied by| n124
  n332 -->|Serves| n357
  n332 -->|Applied by| n158
  n332 -->|Applied by| n157
  n333 -->|Serves| n364
  n333 -->|Applied by| n171
  n333 -->|Applied by| n110
  n334 -->|Serves| n364
  n334 -->|Applied by| n158
  n334 -->|Applied by| n157
  n334 -->|Applied by| n174
  n334 -->|Applied by| n180
  n334 -->|Applied by| n169
  n335 -->|Serves| n367
  n335 -->|Applied by| n176
  n335 -->|Applied by| n158
  n335 -->|Applied by| n157
  n335 -->|Applied by| n178
  n335 -->|Applied by| n216
  n335 -->|Applied by| n92
  n336 -->|Serves| n367
  n336 -->|Applied by| n176
  n336 -->|Applied by| n169
  n336 -->|Applied by| n121
  n336 -->|Applied by| n114
  n336 -->|Applied by| n219
  n336 -->|Applied by| n218
  n337 -->|Serves| n357
  n337 -->|Applied by| n143
  n337 -->|Applied by| n632
  n338 -->|Serves| n364
  n338 -->|Applied by| n647
  n338 -->|Applied by| n193
  n338 -->|Applied by| n158
  n338 -->|Applied by| n13
  n338 -->|Applied by| n16
  n339 -->|Serves| n357
  n339 -->|Applied by| n169
  n339 -->|Applied by| n158
  n339 -->|Applied by| n176
  n340 -->|Serves| n364
  n340 -->|Applied by| n158
  n340 -->|Applied by| n655
  n341 -->|Serves| n364
  n341 -->|Applied by| n172
  n341 -->|Applied by| n156
  n342 -->|Serves| n357
  n342 -->|Applied by| n157
  n342 -->|Applied by| n166
  n342 -->|Applied by| n183
  n342 -->|Applied by| n24
  n343 -->|Serves| n367
  n343 -->|Applied by| n176
  n343 -->|Applied by| n121
  n343 -->|Applied by| n299
  n343 -->|Applied by| n300
  n343 -->|Applied by| n92
  n343 -->|Applied by| n169
  n343 -->|Applied by| n106
  n344 -->|Serves| n357
  n344 -->|Applied by| n272
  n344 -->|Applied by| n616
  n344 -->|Applied by| n602
  n344 -->|Applied by| n558
  n345 -->|Serves| n357
  n345 -->|Applied by| n20
  n345 -->|Applied by| n129
  n345 -->|Applied by| n125
  n345 -->|Applied by| n169
  n346 -->|Serves| n357
  n346 -->|Applied by| n303
  n346 -->|Applied by| n306
  n346 -->|Applied by| n305
  n347 -->|Serves| n367
  n347 -->|Applied by| n617
  n347 -->|Applied by| n614
  n347 -->|Applied by| n567
  n347 -->|Applied by| n566
  n348 -->|Serves| n357
  n348 -->|Applied by| n117
  n348 -->|Applied by| n111
  n348 -->|Applied by| n635
  n348 -->|Applied by| n640
  n348 -->|Applied by| n638
  n348 -->|Applied by| n593
  n348 -->|Applied by| n569
  n349 -->|Serves| n358
  n349 -->|Applied by| n288
  n349 -->|Applied by| n286
  n349 -->|Applied by| n273
  n349 -->|Applied by| n269
  n349 -->|Applied by| n313
  n349 -->|Applied by| n315
  n349 -->|Applied by| n261
  n349 -->|Applied by| n267
  n349 -->|Applied by| n525
  n349 -->|Applied by| n526
  n349 -->|Applied by| n532
  n349 -->|Applied by| n531
  n349 -->|Applied by| n529
  n349 -->|Applied by| n528
  n350 -->|Serves| n357
  n350 -->|Applied by| n92
  n350 -->|Applied by| n186
  n350 -->|Applied by| n540
  n350 -->|Applied by| n550
  n350 -->|Applied by| n555
  n351 -->|Serves| n357
  n351 -->|Applied by| n158
  n351 -->|Applied by| n185
  n352 -->|Serves| n357
  n352 -->|Applied by| n169
  n352 -->|Applied by| n555
  n353 -->|Serves| n357
  n353 -->|Applied by| n169
  n353 -->|Applied by| n183
  n353 -->|Applied by| n176
  n354 -->|Serves| n364
  n354 -->|Applied by| n655
  n354 -->|Applied by| n647
  n354 -->|Applied by| n223
  n354 -->|Applied by| n225
  n354 -->|Applied by| n229
  n354 -->|Applied by| n233
  n354 -->|Applied by| n230
  n354 -->|Applied by| n222
  n354 -->|Applied by| n221
  n354 -->|Applied by| n231
  n354 -->|Applied by| n232
  n362 -->|Refines| n357
  n363 -->|Accepts| n362
  n368 -->|Releases| n31
  n369 -->|Releases| n31
  n369 -->|Assembled by| n513
  n370 -->|Releases| n31
  n370 -->|Assembled by| n523
  n371 -->|Releases| n31
  n371 -->|Assembled by| n370
  n372 -->|Releases| n31
  n372 -->|Assembled by| n371
  n373 -->|Releases| n31
  n373 -->|Assembled by| n372
  n374 -->|Releases| n31
  n374 -->|Assembled by| n373
  n375 -->|Releases| n31
  n375 -->|Assembled by| n374
  n376 -->|Releases| n31
  n376 -->|Assembled by| n375
  n377 -->|Releases| n31
  n377 -->|Assembled by| n376
  n378 -->|Releases| n31
  n378 -->|Assembled by| n377
  n379 -->|Releases| n31
  n379 -->|Assembled by| n378
  n380 -->|Releases| n31
  n380 -->|Assembled by| n369
  n381 -->|Releases| n31
  n381 -->|Assembled by| n379
  n382 -->|Releases| n31
  n382 -->|Assembled by| n381
  n383 -->|Releases| n31
  n383 -->|Assembled by| n382
  n384 -->|Releases| n31
  n384 -->|Assembled by| n383
  n385 -->|Releases| n31
  n385 -->|Assembled by| n384
  n386 -->|Releases| n31
  n386 -->|Assembled by| n385
  n387 -->|Releases| n31
  n387 -->|Assembled by| n386
  n388 -->|Releases| n31
  n388 -->|Assembled by| n387
  n389 -->|Releases| n31
  n389 -->|Assembled by| n388
  n390 -->|Releases| n31
  n390 -->|Assembled by| n389
  n391 -->|Releases| n31
  n391 -->|Assembled by| n380
  n392 -->|Releases| n31
  n392 -->|Assembled by| n390
  n393 -->|Releases| n31
  n393 -->|Assembled by| n392
  n394 -->|Releases| n31
  n394 -->|Assembled by| n393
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
  n402 -->|Assembled by| n391
  n403 -->|Releases| n31
  n403 -->|Assembled by| n401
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
  n409 -->|Assembled by| n408
  n410 -->|Releases| n31
  n410 -->|Assembled by| n409
  n411 -->|Releases| n31
  n411 -->|Assembled by| n410
  n412 -->|Releases| n31
  n412 -->|Assembled by| n411
  n413 -->|Releases| n31
  n413 -->|Assembled by| n402
  n414 -->|Releases| n31
  n414 -->|Assembled by| n412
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
  n420 -->|Assembled by| n419
  n421 -->|Releases| n31
  n421 -->|Assembled by| n420
  n422 -->|Releases| n31
  n422 -->|Assembled by| n421
  n423 -->|Releases| n31
  n423 -->|Assembled by| n422
  n424 -->|Releases| n31
  n424 -->|Assembled by| n413
  n425 -->|Releases| n31
  n425 -->|Assembled by| n423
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
  n431 -->|Assembled by| n430
  n432 -->|Releases| n31
  n432 -->|Assembled by| n424
  n433 -->|Releases| n31
  n433 -->|Assembled by| n432
  n434 -->|Releases| n31
  n434 -->|Assembled by| n433
  n435 -->|Releases| n31
  n435 -->|Assembled by| n434
  n436 -->|Releases| n31
  n436 -->|Assembled by| n368
  n437 -->|Releases| n31
  n437 -->|Assembled by| n435
  n438 -->|Releases| n31
  n438 -->|Assembled by| n437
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
  n447 -->|Assembled by| n436
  n448 -->|Releases| n31
  n448 -->|Assembled by| n446
  n449 -->|Releases| n31
  n449 -->|Assembled by| n448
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
  n458 -->|Assembled by| n447
  n459 -->|Releases| n31
  n459 -->|Assembled by| n457
  n460 -->|Releases| n31
  n460 -->|Assembled by| n459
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
  n469 -->|Assembled by| n458
  n470 -->|Releases| n31
  n470 -->|Assembled by| n468
  n471 -->|Releases| n31
  n471 -->|Assembled by| n470
  n472 -->|Releases| n31
  n472 -->|Assembled by| n471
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
  n480 -->|Assembled by| n469
  n481 -->|Releases| n31
  n481 -->|Assembled by| n479
  n482 -->|Releases| n31
  n482 -->|Assembled by| n481
  n483 -->|Releases| n31
  n483 -->|Assembled by| n482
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
  n491 -->|Assembled by| n480
  n492 -->|Releases| n31
  n492 -->|Assembled by| n490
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
  n501 -->|Assembled by| n500
  n502 -->|Releases| n31
  n502 -->|Assembled by| n491
  n503 -->|Releases| n31
  n503 -->|Assembled by| n501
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
  n512 -->|Assembled by| n511
  n513 -->|Releases| n31
  n513 -->|Assembled by| n502
  n514 -->|Releases| n31
  n514 -->|Assembled by| n512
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
  n523 -->|Assembled by| n522
  n524 -->|In| n30
  n524 -->|Serves| n358
  n525 -->|In| n14
  n525 -->|In| n30
  n525 -->|Serves| n358
  n526 -->|In| n14
  n526 -->|In| n30
  n526 -->|Serves| n358
  n527 -->|Serves| n357
  n527 -->|Applied by| n24
  n528 -->|In| n14
  n528 -->|In| n30
  n528 -->|Serves| n358
  n529 -->|In| n14
  n529 -->|In| n30
  n529 -->|Serves| n358
  n530 -->|Serves| n358
  n530 -->|Applied by| n525
  n530 -->|Applied by| n526
  n530 -->|Applied by| n532
  n530 -->|Applied by| n531
  n530 -->|Applied by| n529
  n530 -->|Applied by| n528
  n530 -->|Applied by| n524
  n531 -->|In| n14
  n531 -->|In| n30
  n531 -->|Serves| n358
  n532 -->|In| n14
  n532 -->|In| n30
  n532 -->|Serves| n358
  n533 -->|Verifies| n549
  n533 -->|Verifies| n559
  n533 -->|In| n30
  n533 -->|Depends on| n557
  n533 -->|Depends on| n548
  n533 -->|Depends on| n232
  n534 -->|Verifies| n156
  n534 -->|Verifies| n669
  n534 -->|In| n30
  n534 -->|Depends on| n158
  n534 -->|Depends on| n21
  n534 -->|Depends on| n156
  n534 -->|Depends on| n3
  n534 -->|Depends on| n535
  n534 -->|Depends on| n232
  n536 -->|Verifies| n158
  n536 -->|Verifies| n185
  n536 -->|Verifies| n156
  n536 -->|Verifies| n669
  n536 -->|In| n30
  n536 -->|Depends on| n158
  n536 -->|Depends on| n21
  n536 -->|Depends on| n156
  n536 -->|Depends on| n125
  n536 -->|Depends on| n537
  n536 -->|Depends on| n232
  n538 -->|Verifies| n34
  n538 -->|Verifies| n158
  n538 -->|Verifies| n180
  n538 -->|Verifies| n40
  n538 -->|In| n30
  n538 -->|Depends on| n34
  n538 -->|Depends on| n539
  n538 -->|Depends on| n158
  n538 -->|Depends on| n21
  n538 -->|Depends on| n3
  n538 -->|Depends on| n232
  n540 -->|Verifies| n158
  n540 -->|Verifies| n176
  n540 -->|Verifies| n180
  n540 -->|Verifies| n185
  n540 -->|Verifies| n166
  n540 -->|Verifies| n301
  n540 -->|Verifies| n314
  n540 -->|Verifies| n312
  n540 -->|Verifies| n281
  n540 -->|Verifies| n287
  n540 -->|Verifies| n270
  n540 -->|Verifies| n302
  n540 -->|In| n30
  n540 -->|Depends on| n158
  n540 -->|Depends on| n21
  n540 -->|Depends on| n3
  n540 -->|Depends on| n545
  n540 -->|Depends on| n232
  n541 -->|Verifies| n317
  n541 -->|Verifies| n41
  n541 -->|In| n6
  n541 -->|Depends on| n4
  n541 -->|Depends on| n41
  n541 -->|Depends on| n43
  n541 -->|Depends on| n232
  n542 -->|Verifies| n155
  n542 -->|Verifies| n253
  n542 -->|In| n30
  n542 -->|Depends on| n155
  n542 -->|Depends on| n253
  n542 -->|Depends on| n543
  n542 -->|Depends on| n232
  n544 -->|Verifies| n159
  n544 -->|Verifies| n165
  n544 -->|Verifies| n164
  n544 -->|Verifies| n178
  n544 -->|Verifies| n175
  n544 -->|In| n30
  n544 -->|Depends on| n159
  n544 -->|Depends on| n165
  n544 -->|Depends on| n164
  n544 -->|Depends on| n178
  n544 -->|Depends on| n175
  n544 -->|Depends on| n556
  n544 -->|Depends on| n232
  n546 -->|Amends| n545
  n549 -->|Implements| n557
  n549 -->|Depends on| n548
  n550 -->|Verifies| n107
  n550 -->|Verifies| n157
  n550 -->|Verifies| n183
  n550 -->|Verifies| n172
  n550 -->|Verifies| n171
  n550 -->|Verifies| n308
  n550 -->|In| n30
  n550 -->|Depends on| n107
  n550 -->|Depends on| n547
  n550 -->|Depends on| n128
  n550 -->|Depends on| n7
  n550 -->|Depends on| n19
  n550 -->|Depends on| n21
  n550 -->|Depends on| n132
  n550 -->|Depends on| n232
  n552 -->|Verifies| n156
  n552 -->|Verifies| n669
  n552 -->|In| n30
  n552 -->|Depends on| n158
  n552 -->|Depends on| n21
  n552 -->|Depends on| n156
  n552 -->|Depends on| n3
  n552 -->|Depends on| n551
  n552 -->|Depends on| n125
  n552 -->|Depends on| n232
  n554 -->|Verifies| n167
  n554 -->|In| n30
  n554 -->|Depends on| n167
  n554 -->|Depends on| n553
  n554 -->|Depends on| n232
  n555 -->|Verifies| n169
  n555 -->|In| n30
  n555 -->|Depends on| n169
  n555 -->|Depends on| n158
  n555 -->|Depends on| n21
  n555 -->|Depends on| n3
  n555 -->|Depends on| n232
  n558 -->|Chooses| n559
  n558 -->|Chooses| n549
  n558 -->|In| n30
  n559 -->|Implements| n557
  n559 -->|Depends on| n548
  n560 -->|Serves| n357
  n560 -->|Part of| n631
  n560 -->|Depends on| n21
  n560 -->|Depends on| n128
  n560 -->|Depends on| n132
  n560 -->|Depends on| n583
  n560 -->|Depends on| n574
  n560 -->|Depends on| n668
  n560 -->|Depends on| n618
  n561 -->|Verifies| n560
  n561 -->|In| n30
  n561 -->|Depends on| n560
  n561 -->|Depends on| n22
  n561 -->|Depends on| n132
  n561 -->|Depends on| n583
  n561 -->|Depends on| n562
  n561 -->|Depends on| n668
  n561 -->|Depends on| n232
  n563 -->|Serves| n357
  n563 -->|Part of| n631
  n563 -->|Depends on| n630
  n563 -->|Depends on| n587
  n563 -->|Depends on| n618
  n564 -->|Serves| n357
  n565 -->|Serves| n357
  n566 -->|In| n26
  n567 -->|In| n14
  n568 -->|Serves| n357
  n569 -->|Checks| n574
  n569 -->|Run by| n119
  n569 -->|Signed by| n590
  n570 -->|Checks| n574
  n570 -->|Run by| n100
  n570 -->|Signed by| n590
  n570 -->|Verifies| n262
  n570 -->|Verifies| n264
  n570 -->|Verifies| n263
  n570 -->|Verifies| n289
  n570 -->|Verifies| n290
  n570 -->|Verifies| n291
  n570 -->|Verifies| n309
  n570 -->|Verifies| n296
  n570 -->|Verifies| n295
  n570 -->|Verifies| n307
  n571 -->|Chooses| n601
  n571 -->|Chooses| n600
  n571 -->|In| n14
  n571 -->|In| n26
  n571 -->|Serves| n357
  n572 -->|In| n14
  n572 -->|Serves| n357
  n573 -->|Serves| n357
  n574 -->|Produced by| n31
  n575 -->|Serves| n357
  n576 -->|Serves| n357
  n577 -->|Its obligations| n576
  n577 -->|Its obligations| n585
  n577 -->|Its obligations| n564
  n577 -->|Its obligations| n568
  n577 -->|Its obligations| n565
  n577 -->|Its obligations| n575
  n577 -->|Its obligations| n573
  n580 -->|Checks| n578
  n580 -->|Run by| n596
  n580 -->|Signed by| n590
  n582 -->|Serves| n357
  n584 -->|Ships| n629
  n584 -->|Requires| n586
  n584 -->|Requires| n605
  n584 -->|Programs assembled for| n14
  n584 -->|Follows the policy| n592
  n585 -->|Serves| n357
  n586 -->|Signed by| n590
  n586 -->|Verifies| n599
  n588 -->|Amends| n587
  n589 -->|Amends| n587
  n591 -->|Serves| n357
  n591 -->|Applied by| n604
  n592 -->|Its obligations| n576
  n592 -->|Its obligations| n565
  n593 -->|Ships| n574
  n593 -->|Ships| n578
  n593 -->|Deployed by| n92
  n593 -->|Programs assembled for| n14
  n593 -->|Follows the policy| n577
  n594 -->|Serves| n357
  n594 -->|Applied by| n603
  n594 -->|Applied by| n623
  n594 -->|Applied by| n626
  n594 -->|Applied by| n628
  n595 -->|Verifies| n596
  n595 -->|Verifies| n582
  n595 -->|In| n30
  n595 -->|Depends on| n596
  n595 -->|Depends on| n578
  n595 -->|Depends on| n582
  n595 -->|Depends on| n618
  n595 -->|Depends on| n581
  n595 -->|Depends on| n232
  n596 -->|Serves| n357
  n596 -->|Part of| n631
  n596 -->|Depends on| n578
  n596 -->|Depends on| n228
  n596 -->|Depends on| n582
  n596 -->|Depends on| n579
  n596 -->|Depends on| n618
  n597 -->|Verifies| n601
  n597 -->|Verifies| n600
  n597 -->|Verifies| n603
  n597 -->|In| n30
  n597 -->|Depends on| n621
  n597 -->|Depends on| n627
  n597 -->|Depends on| n630
  n597 -->|Depends on| n587
  n597 -->|Depends on| n609
  n597 -->|Depends on| n128
  n597 -->|Depends on| n132
  n597 -->|Depends on| n310
  n597 -->|Depends on| n232
  n599 -->|Depends on| n598
  n600 -->|Serves| n357
  n600 -->|Depends on| n128
  n600 -->|Depends on| n130
  n600 -->|Depends on| n132
  n600 -->|Depends on| n133
  n600 -->|Depends on| n310
  n600 -->|Depends on| n609
  n601 -->|Serves| n357
  n601 -->|Depends on| n630
  n601 -->|Depends on| n587
  n601 -->|Depends on| n128
  n601 -->|Depends on| n609
  n602 -->|Chooses| n601
  n602 -->|Chooses| n600
  n602 -->|Chooses| n603
  n602 -->|In| n30
  n603 -->|Serves| n357
  n603 -->|Depends on| n621
  n603 -->|Depends on| n627
  n603 -->|Depends on| n609
  n603 -->|Depends on| n128
  n603 -->|Depends on| n132
  n604 -->|In| n14
  n604 -->|In| n26
  n605 -->|Signed by| n590
  n607 -->|Runs elsewhere| n584
  n607 -->|Its writer's settings| n606
  n608 -->|Serves| n357
  n608 -->|Part of| n631
  n608 -->|Depends on| n630
  n608 -->|Depends on| n587
  n608 -->|Depends on| n618
  n610 -->|Amends| n609
  n611 -->|Run by| n608
  n611 -->|Signed by| n590
  n613 -->|Requires| n611
  n613 -->|Deployed by| n563
  n613 -->|Programs assembled for| n14
  n613 -->|Follows the policy| n619
  n614 -->|In| n14
  n614 -->|In| n26
  n615 -->|Ships| n607
  n615 -->|Ships| n628
  n616 -->|In| n30
  n617 -->|In| n14
  n617 -->|In| n26
  n618 -->|Written in| n228
  n619 -->|Its obligations| n576
  n619 -->|Its obligations| n565
  n619 -->|Its obligations| n573
  n620 -->|Verifies| n608
  n620 -->|Verifies| n563
  n620 -->|In| n30
  n620 -->|Depends on| n608
  n620 -->|Depends on| n563
  n620 -->|Depends on| n630
  n620 -->|Depends on| n587
  n620 -->|Depends on| n612
  n620 -->|Depends on| n618
  n620 -->|Depends on| n232
  n622 -->|Its obligations| n565
  n623 -->|Chooses| n603
  n623 -->|In| n14
  n623 -->|Serves| n357
  n625 -->|Amends| n624
  n626 -->|Ships| n621
  n626 -->|Programs assembled for| n14
  n626 -->|Follows the policy| n622
  n628 -->|Runs elsewhere| n626
  n628 -->|Its writer's settings| n624
  n628 -->|Makes available, once shipped| n621
  n631 -->|Deployed in| n14
  n632 -->|Chooses| n599
  n632 -->|In| n14
  n632 -->|In| n26
  n634 -->|Serves| n357
  n634 -->|Depends on| n132
  n635 -->|Serves| n357
  n635 -->|Depends on| n128
  n635 -->|Depends on| n640
  n635 -->|Depends on| n7
  n635 -->|Depends on| n19
  n635 -->|Depends on| n10
  n635 -->|Depends on| n164
  n636 -->|In| n14
  n636 -->|In| n30
  n636 -->|Serves| n357
  n637 -->|Serves| n357
  n637 -->|Depends on| n132
  n637 -->|Depends on| n176
  n637 -->|Depends on| n128
  n637 -->|Depends on| n189
  n637 -->|Depends on| n7
  n637 -->|Depends on| n19
  n638 -->|Refines| n357
  n639 -->|Accepts| n638
  n647 -->|Serves| n357
  n647 -->|Depends on| n129
  n647 -->|Depends on| n225
  n651 -->|Written in| n228
  n652 -->|Serves| n357
  n652 -->|Applied by| n655
  n652 -->|Applied by| n27
  n653 -->|Serves| n357
  n653 -->|Applied by| n655
  n653 -->|Applied by| n647
  n653 -->|Applied by| n27
  n654 -->|In| n14
  n654 -->|In| n30
  n654 -->|Serves| n357
  n655 -->|Serves| n357
  n655 -->|Serves| n364
  n655 -->|Depends on| n27
  n655 -->|Depends on| n648
  n655 -->|Depends on| n651
  n655 -->|Depends on| n649
  n655 -->|Depends on| n650
  n655 -->|Depends on| n643
  n655 -->|Depends on| n7
  n655 -->|Depends on| n11
  n655 -->|Depends on| n25
  n655 -->|Depends on| n128
  n655 -->|Depends on| n19
  n655 -->|Depends on| n10
  n656 -->|Defined by| n659
  n656 -->|Read in| n662
  n656 -->|Depends on| n659
  n657 -->|Defined by| n659
  n657 -->|Read in| n662
  n657 -->|Depends on| n659
  n658 -->|Defined by| n659
  n658 -->|Read in| n662
  n658 -->|Depends on| n659
  n658 -->|Depends on| n662
  n660 -->|Defined by| n659
  n660 -->|Read in| n662
  n660 -->|Depends on| n659
  n660 -->|Depends on| n658
  n661 -->|Defined by| n659
  n661 -->|Read in| n662
  n661 -->|Depends on| n659
  n661 -->|Depends on| n665
  n661 -->|Depends on| n658
  n662 -->|Defined by| n659
  n662 -->|Read by| n655
  n662 -->|Uses| n241
  n663 -->|Serves| n357
  n663 -->|Depends on| n666
  n663 -->|Depends on| n659
  n663 -->|Depends on| n664
  n663 -->|Depends on| n225
  n667 -->|Serves| n357
  n667 -->|Depends on| n659
  n667 -->|Depends on| n665
  n667 -->|Depends on| n128
  n667 -->|Depends on| n657
  n667 -->|Depends on| n658
  n667 -->|Depends on| n660
  n667 -->|Depends on| n656
  n667 -->|Depends on| n661
  n667 -->|Depends on| n19
  n667 -->|Depends on| n20
  n667 -->|Depends on| n225
  n669 -->|Serves| n357
  n669 -->|Depends on| n125
  n669 -->|Depends on| n668
  n669 -->|Depends on| n131
  n669 -->|Depends on| n133
  n669 -->|Depends on| n19
  n669 -->|Depends on| n20
  n669 -->|Depends on| n225
  n24 -.->|Depends on| n20
  n646 -.->|Depends on| n648
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n546,n588,n589,n610,n625 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
