# Layers

*The graph in force on 29 November 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph architecture["Trame · Architecture"]
    n0["Where an amendment goes<br/><small>Port</small>"]:::neutral
    n1["Browser<br/><small>Environment</small>"]:::neutral
    n2["Bundler<br/><small>Port</small>"]:::neutral
    n3["Clock<br/><small>Port</small>"]:::neutral
    n4["Command line<br/><small>Port</small>"]:::neutral
    n5["File reading<br/><small>Port</small>"]:::neutral
    n6["File trees<br/><small>Port</small>"]:::neutral
    n7["File writing<br/><small>Port</small>"]:::neutral
    n8["Hashing<br/><small>Port</small>"]:::neutral
    n9["Results kept<br/><small>Port</small>"]:::neutral
    n10["Runs kept<br/><small>Port</small>"]:::neutral
    n11["Effects come from the vocabulary<br/><small>Architecture rule</small>"]:::held
    n12["Local<br/><small>Environment</small>"]:::neutral
    n13["Module loader<br/><small>Port</small>"]:::neutral
    n14["Only commands write<br/><small>Architecture rule</small>"]:::held
    n15["Packages installed<br/><small>Port</small>"]:::neutral
    n16["Reports on packages<br/><small>Port</small>"]:::neutral
    n17["Paths<br/><small>Port</small>"]:::neutral
    n18["Prelude<br/><small>Port</small>"]:::neutral
    n19["Process<br/><small>Port</small>"]:::neutral
    n20["Process log<br/><small>Port</small>"]:::neutral
    n21["Programs<br/><small>Port</small>"]:::neutral
    n22["Rendering does not read the graph<br/><small>Architecture rule</small>"]:::held
    n23["Page resources<br/><small>Port</small>"]:::neutral
    n24["Where runs are kept<br/><small>Port</small>"]:::neutral
    n25["A session of Claude Code<br/><small>Environment</small>"]:::neutral
    n26["Signatures<br/><small>Port</small>"]:::neutral
    n27["Syntax trees<br/><small>Port</small>"]:::neutral
    n28["Terminal<br/><small>Port</small>"]:::neutral
    n29["Terminal log<br/><small>Port</small>"]:::neutral
    n30["Test<br/><small>Environment</small>"]:::neutral
    n31["Trame on the command line<br/><small>Component</small>"]:::neutral
    n32["TypeScript compiler<br/><small>Port</small>"]:::neutral
    n33["Write log<br/><small>Port</small>"]:::neutral
  end
  subgraph browser["Trame · The page in a browser"]
    n34["Trame's page, assembled<br/><small>Architecture decision</small>"]:::held
    n35["The browser runs the page<br/><small>Technical choice</small>"]:::held
  end
  subgraph command-scenarios["Trame · Scenarios of the commands"]
    n36["An advance, in memory<br/><small>Scenario</small>"]:::held
    n37["What the engines an advance starts answer in a scenario<br/><small>Decision</small>"]:::neutral
    n38["What an amendment is checked with<br/><small>Decision</small>"]:::neutral
    n39["What the example is assembled for<br/><small>Decision</small>"]:::neutral
    n40["A body is read and checked<br/><small>Scenario</small>"]:::held
    n41["Bodies the reader is given<br/><small>Decision</small>"]:::neutral
    n42["A build planned<br/><small>Scenario</small>"]:::held
    n43["The command line<br/><small>Scenario</small>"]:::held
    n44["A component assembled<br/><small>Scenario</small>"]:::held
    n45["A component run<br/><small>Scenario</small>"]:::held
    n46["Declarations published<br/><small>Scenario</small>"]:::held
    n47["trame dev<br/><small>Scenario</small>"]:::held
    n48["What trame dev is shown in a scenario<br/><small>Decision</small>"]:::neutral
    n49["The doctor<br/><small>Scenario</small>"]:::held
    n50["The engine's API<br/><small>Scenario</small>"]:::held
    n51["Evidence given for someone<br/><small>Scenario</small>"]:::held
    n52["An example's output written again<br/><small>Scenario</small>"]:::held
    n53["The examples of a project, met<br/><small>Scenario</small>"]:::held
    n54["A library carries kinds<br/><small>Scenario</small>"]:::held
    n55["The laws, tested by their command<br/><small>Scenario</small>"]:::held
    n56["A command of a library the project chooses<br/><small>Scenario</small>"]:::held
    n57["A library released<br/><small>Scenario</small>"]:::held
    n58["The manifest written<br/><small>Scenario</small>"]:::held
    n59["The packages audited<br/><small>Scenario</small>"]:::held
    n60["The packages upgraded<br/><small>Scenario</small>"]:::held
    n61["The page delivered<br/><small>Scenario</small>"]:::held
    n62["The page exported<br/><small>Scenario</small>"]:::held
    n63["The page of the graph<br/><small>Scenario</small>"]:::held
    n64["The graph in the intermediate format<br/><small>Scenario</small>"]:::held
    n65["What a plan is checked with<br/><small>Decision</small>"]:::neutral
    n66["A command of the project<br/><small>Scenario</small>"]:::held
    n67["A project repaired<br/><small>Scenario</small>"]:::held
    n68["What the scenarios ask of those projects<br/><small>Decision</small>"]:::neutral
    n69["A project started<br/><small>Scenario</small>"]:::held
    n70["A published value changed<br/><small>Scenario</small>"]:::held
    n71["The registry filled<br/><small>Scenario</small>"]:::held
    n72["Declarations rewritten<br/><small>Decision</small>"]:::neutral
    n73["What a program run in a scenario answers<br/><small>Decision</small>"]:::neutral
    n74["The projects of the repository the scenarios enter<br/><small>Decision</small>"]:::neutral
    n75["Shipments run, evidence given<br/><small>Scenario</small>"]:::held
    n76["The snapshot, taken by its command<br/><small>Scenario</small>"]:::held
    n77["Stages shipped in order<br/><small>Scenario</small>"]:::held
    n78["What an SVG figure opens with<br/><small>Decision</small>"]:::neutral
    n79["A value amended<br/><small>Scenario</small>"]:::held
    n80["Views asked of the example<br/><small>Decision</small>"]:::neutral
    n81["A view in the terminal<br/><small>Scenario</small>"]:::held
  end
  subgraph commands["Trame · Commands"]
    n82["The add-ons of a command the engine keeps<br/><small>Function</small>"]:::held
    n83["Advance<br/><small>Entry point</small>"]:::held
    n84["Amend<br/><small>Entry point</small>"]:::held
    n85["An amendment prepared<br/><small>Function</small>"]:::held
    n86["Assemble a component<br/><small>Entry point</small>"]:::held
    n87["Assembler<br/><small>Function</small>"]:::held
    n88["Audit the packages<br/><small>Entry point</small>"]:::held
    n89["Build<br/><small>Entry point</small>"]:::held
    n90["A command of the project, or a view<br/><small>Entry point</small>"]:::held
    n91["Deliver<br/><small>Entry point</small>"]:::held
    n92["Start trame dev<br/><small>Entry point</small>"]:::held
    n93["Ask the machine<br/><small>Entry point</small>"]:::held
    n94["Payload<br/><small>Entry point</small>"]:::held
    n95["Rewriting an example<br/><small>Function</small>"]:::held
    n96["Examples<br/><small>Entry point</small>"]:::held
    n97["Export the page<br/><small>Entry point</small>"]:::held
    n98["Help<br/><small>Entry point</small>"]:::held
    n99["Start a project<br/><small>Entry point</small>"]:::held
    n100["Plan a build<br/><small>Entry point</small>"]:::held
    n101["Preparation<br/><small>Function</small>"]:::held
    n102["The project's commands<br/><small>Function</small>"]:::held
    n103["Publish<br/><small>Entry point</small>"]:::held
    n104["Record evidence<br/><small>Entry point</small>"]:::held
    n105["A module of references<br/><small>Function</small>"]:::held
    n106["Fill the registry<br/><small>Entry point</small>"]:::held
    n107["Release a version<br/><small>Entry point</small>"]:::held
    n108["Render a view<br/><small>Function</small>"]:::held
    n109["Run a component<br/><small>Entry point</small>"]:::held
    n110["Ship<br/><small>Entry point</small>"]:::held
    n111["Show a view<br/><small>Entry point</small>"]:::held
    n112["Take the snapshot<br/><small>Entry point</small>"]:::held
    n113["Test the laws<br/><small>Entry point</small>"]:::held
    n114["Upgrade<br/><small>Entry point</small>"]:::held
    n115["Write the manifest<br/><small>Entry point</small>"]:::held
  end
  subgraph conventions["Trame · Conventions"]
    n116["How an amendment is named<br/><small>Decision</small>"]:::neutral
    n117["Default rank<br/><small>Decision</small>"]:::neutral
    n118["Documentation comment<br/><small>Decision</small>"]:::neutral
    n119["The frozen API<br/><small>Standard</small>"]:::neutral
    n120["The commands the engine keeps<br/><small>Decision</small>"]:::neutral
    n121["The language's names<br/><small>Decision</small>"]:::neutral
    n122["Project layout<br/><small>Decision</small>"]:::neutral
    n123["The prelude's public API<br/><small>Decision</small>"]:::neutral
    n124["How a project starts<br/><small>Decision</small>"]:::neutral
    n125["Names of steps<br/><small>Decision</small>"]:::neutral
    n126["Trame's commands<br/><small>Standard</small>"]:::neutral
    n127["Trame's environment<br/><small>Standard</small>"]:::neutral
    n128["Order of the view groups<br/><small>Decision</small>"]:::neutral
  end
  subgraph delivery["Trame · Delivery"]
    n129["How a bundle is led<br/><small>Decision</small>"]:::neutral
    n130["Style of a delivered page<br/><small>Syntax element</small>"]:::held
    n131["The names a bundle is led by<br/><small>Function</small>"]:::held
  end
  subgraph doctor["Trame · Doctor"]
    n132["Asking<br/><small>Function</small>"]:::held
    n133["The clock gives the day<br/><small>Implementation</small>"]:::held
    n134["What the doctor writes, runs and waits for<br/><small>Decision</small>"]:::neutral
    n135["What the engine needs of the machine<br/><small>Port</small>"]:::neutral
    n136["What the engine asks the machine<br/><small>Technical choice</small>"]:::held
    n137["A file written is read back<br/><small>Implementation</small>"]:::held
    n138["The installer installs what a manifest names and writes its lockfile<br/><small>Implementation</small>"]:::held
    n139["A program runs with the engine's loader, and prints what it says<br/><small>Implementation</small>"]:::held
    n140["The registry answers about the packages<br/><small>Implementation</small>"]:::held
    n141["A run is kept, and given back until a file it read changes<br/><small>Implementation</small>"]:::held
    n142["A server listens on a port the system gives<br/><small>Implementation</small>"]:::held
    n143["The time passes<br/><small>Implementation</small>"]:::held
    n144["A directory copied is the same as the original<br/><small>Implementation</small>"]:::held
  end
  subgraph documents["Trame · Documents"]
    n145["Documents written in Trame's language<br/><small>Technical choice</small>"]:::held
    n146["Settings of the documents<br/><small>Decision</small>"]:::neutral
    n147["The documents in Trame's language<br/><small>Function</small>"]:::held
    n148["The punctuation is the language's<br/><small>Architecture decision</small>"]:::held
    n149["Visible text<br/><small>Function</small>"]:::held
  end
  subgraph engine["Trame · Engine"]
    n150["Assembly<br/><small>Function</small>"]:::held
    n151["Compilation API<br/><small>Function</small>"]:::held
    n152["Compiler<br/><small>Function</small>"]:::held
    n153["Cycles<br/><small>Function</small>"]:::held
    n154["Date bundle<br/><small>Function</small>"]:::held
    n155["trame dev server<br/><small>Function</small>"]:::held
    n156["Files an editor leaves<br/><small>Decision</small>"]:::neutral
    n157["The fingerprint of an engine<br/><small>Function</small>"]:::held
    n158["Length of a fingerprint<br/><small>Decision</small>"]:::neutral
    n159["Fingerprints<br/><small>Function</small>"]:::held
    n160["Pseudo-random generator<br/><small>Function</small>"]:::held
    n161["Graph<br/><small>Function</small>"]:::held
    n162["Judged harder<br/><small>Function</small>"]:::held
    n163["What tells a project's runs apart<br/><small>Decision</small>"]:::neutral
    n164["Laws<br/><small>Function</small>"]:::held
    n165["The laws are requirements<br/><small>Architecture decision</small>"]:::held
    n166["Lock<br/><small>Function</small>"]:::held
    n167["Machine outputs<br/><small>Function</small>"]:::held
    n168["The days of history a page offers<br/><small>Decision</small>"]:::neutral
    n169["Payload<br/><small>Function</small>"]:::held
    n170["Positions<br/><small>Function</small>"]:::held
    n171["Project<br/><small>Function</small>"]:::held
    n172["The runs of a project<br/><small>Function</small>"]:::held
    n173["References<br/><small>Function</small>"]:::held
    n174["A shipment's pipeline<br/><small>Function</small>"]:::held
    n175["Static reading<br/><small>Function</small>"]:::held
    n176["The language receives the graph's values<br/><small>Architecture decision</small>"]:::held
    n177["Options of the static reading<br/><small>Decision</small>"]:::neutral
    n178["Views<br/><small>Function</small>"]:::held
    n179["Watching a project<br/><small>Function</small>"]:::held
    n180["Wiring<br/><small>Function</small>"]:::held
  end
  subgraph generations["Trame · Generations"]
    n181["Accept a candidate<br/><small>Requirement</small>"]:::held
    n182["What a candidate needs to be accepted<br/><small>Acceptance criteria</small>"]:::held
    n183["What an advance assembles<br/><small>Decision</small>"]:::neutral
    n184["The engine a project runs<br/><small>Decision</small>"]:::neutral
    n185["Generations that share the language<br/><small>Decision</small>"]:::neutral
    n186["Records of the releases<br/><small>Function</small>"]:::held
    n187["Releases of the engine<br/><small>Decision</small>"]:::neutral
  end
  subgraph languages["Trame · Languages"]
    n188["Drivers<br/><small>Function</small>"]:::held
    n189["What a writer writes is read back before it is written<br/><small>Architecture decision</small>"]:::held
  end
  subgraph laws["Trame · Laws"]
    n190["Answers without crashing<br/><small>Requirement</small>"]:::held
    n191["Criteria of the answers without crashing<br/><small>Acceptance criteria</small>"]:::held
    n192["A blocking hole has an owner<br/><small>Requirement</small>"]:::held
    n193["Criteria of the owner of a blocking hole<br/><small>Acceptance criteria</small>"]:::held
    n194["The resolution returns only what it is given<br/><small>Requirement</small>"]:::held
    n195["Criteria of the closed resolution<br/><small>Acceptance criteria</small>"]:::held
    n196["Complete declaration<br/><small>Requirement</small>"]:::held
    n197["Criteria of the complete declaration<br/><small>Acceptance criteria</small>"]:::held
    n198["Complete declaration of a view<br/><small>Requirement</small>"]:::held
    n199["Criteria of the declaration of a view<br/><small>Acceptance criteria</small>"]:::held
    n200["A hole says what is wrong by its code<br/><small>Requirement</small>"]:::held
    n201["Criteria of the code of a hole<br/><small>Acceptance criteria</small>"]:::held
    n202["Produces only the intermediate format<br/><small>Requirement</small>"]:::held
    n203["Criteria of the intermediate format<br/><small>Acceptance criteria</small>"]:::held
    n204["The resolution does not depend on the order<br/><small>Requirement</small>"]:::held
    n205["Criteria of the resolution in any order<br/><small>Acceptance criteria</small>"]:::held
    n206["Same input, same answer<br/><small>Requirement</small>"]:::held
    n207["Criteria of the same answer<br/><small>Acceptance criteria</small>"]:::held
    n208["Kinds and views that can be trusted<br/><small>Goal</small>"]:::neutral
    n209["Without evidence, the status is unknown<br/><small>Requirement</small>"]:::held
    n210["Criteria of the status without evidence<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph libraries["Trame · Libraries"]
    n211["What belongs to a library<br/><small>Requirement</small>"]:::held
    n212["Criteria of what belongs to a library<br/><small>Acceptance criteria</small>"]:::held
    n213["Names of a library's releases<br/><small>Decision</small>"]:::neutral
    n214["A release is settled<br/><small>Requirement</small>"]:::held
    n215["Criteria of a settled release<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph messages["Trame · Messages"]
    n216["Messages of an advance<br/><small>Message catalog</small>"]:::neutral
    n217["Messages of the commands<br/><small>Message catalog</small>"]:::neutral
    n218["Messages of the compiler<br/><small>Message catalog</small>"]:::neutral
    n219["A catalog counts in its language<br/><small>Architecture decision</small>"]:::held
    n220["Messages of trame dev<br/><small>Message catalog</small>"]:::neutral
    n221["Messages of the drivers<br/><small>Message catalog</small>"]:::neutral
    n222["Words of Trame's views<br/><small>Message catalog</small>"]:::neutral
    n223["Words of the kinds<br/><small>Message catalog</small>"]:::neutral
    n224["Language<br/><small>Decision</small>"]:::neutral
    n225["Messages of the laws<br/><small>Message catalog</small>"]:::neutral
    n226["Messages of the outputs<br/><small>Message catalog</small>"]:::neutral
    n227["Messages of the platform<br/><small>Message catalog</small>"]:::neutral
    n228["Messages of the scenarios<br/><small>Message catalog</small>"]:::neutral
    n229["Messages of the views<br/><small>Message catalog</small>"]:::neutral
    n230["Words of the views<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Trame · Packages"]
    n231["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n232["Grammar of CSS<br/><small>Package</small>"]:::held
    n233["The renderers of documents<br/><small>Package</small>"]:::neutral
    n234["esbuild<br/><small>Package</small>"]:::held
    n235["The commands every project runs<br/><small>Package</small>"]:::neutral
    n236["Grammar of HCL<br/><small>Package</small>"]:::held
    n237["Grammar of HTML<br/><small>Package</small>"]:::held
    n238["The questions of the machine<br/><small>Package</small>"]:::neutral
    n239["Types of Node.js<br/><small>Package</small>"]:::held
    n240["npm's lockfile<br/><small>Standard</small>"]:::neutral
    n241["Audit of the packages<br/><small>Decision</small>"]:::neutral
    n242["The people of the repository<br/><small>Package</small>"]:::neutral
    n243["The standard library<br/><small>Package</small>"]:::neutral
    n244["tsx<br/><small>Package</small>"]:::held
    n245["Grammar of TypeScript<br/><small>Package</small>"]:::held
    n246["TypeScript<br/><small>Package</small>"]:::held
    n247["Order of versions<br/><small>Function</small>"]:::held
    n248["web-tree-sitter<br/><small>Package</small>"]:::held
  end
  subgraph page["Trame · The page"]
    n249["Bundle of the page<br/><small>Decision</small>"]:::neutral
    n250["How the engine makes a page<br/><small>Technical choice</small>"]:::held
    n251["The page's program, bundled<br/><small>Function</small>"]:::held
    n252["The page is the library's<br/><small>Architecture decision</small>"]:::held
  end
  subgraph platform["Trame · Platform"]
    n253["Amendments go in the sources<br/><small>Technical choice</small>"]:::held
    n254["The TypeScript compiler reads the declarations<br/><small>Technical choice</small>"]:::held
    n255["System files, for reading<br/><small>Implementation</small>"]:::held
    n256["Trees on disk<br/><small>Implementation</small>"]:::held
    n257["System files, for writing<br/><small>Implementation</small>"]:::held
    n258["Where the engine's own files are<br/><small>Decision</small>"]:::neutral
    n259["The engine's own files sit beside its code<br/><small>Technical choice</small>"]:::held
    n260["esbuild<br/><small>Implementation</small>"]:::held
    n261["esbuild bundles the page's program<br/><small>Technical choice</small>"]:::held
    n262["Example process<br/><small>Function</small>"]:::held
    n263["Example project<br/><small>Decision</small>"]:::neutral
    n264["Scenarios write in memory, over the disk<br/><small>Technical choice</small>"]:::held
    n265["Scenarios run in memory<br/><small>Technical choice</small>"]:::held
    n266["Amendments in place<br/><small>Implementation</small>"]:::held
    n267["Lines shown on an exit in test<br/><small>Decision</small>"]:::neutral
    n268["Packages by their local path<br/><small>Implementation</small>"]:::neutral
    n269["Packages from the local registry<br/><small>Implementation</small>"]:::neutral
    n270["Where the local registry is<br/><small>Decision</small>"]:::neutral
    n271["Files in memory, over the disk<br/><small>Implementation</small>"]:::held
    n272["Temporary directories in memory<br/><small>Decision</small>"]:::neutral
    n273["Terminal in memory<br/><small>Function</small>"]:::held
    n274["Command line<br/><small>Implementation</small>"]:::held
    n275["SHA-256 hashes<br/><small>Implementation</small>"]:::held
    n276["On a machine, Node.js reads, writes and runs<br/><small>Technical choice</small>"]:::held
    n277["Node paths<br/><small>Implementation</small>"]:::held
    n278["NodePlatform<br/><small>Technical choice</small>"]:::held
    n279["Node process<br/><small>Implementation</small>"]:::held
    n280["Node programs<br/><small>Implementation</small>"]:::held
    n281["Node terminal<br/><small>Implementation</small>"]:::held
    n282["No installer in test<br/><small>Implementation</small>"]:::held
    n283["No registry in test<br/><small>Function</small>"]:::held
    n284["npm installs<br/><small>Implementation</small>"]:::held
    n285["npm's reports<br/><small>Implementation</small>"]:::held
    n286["Packages by their origin<br/><small>Implementation</small>"]:::held
    n287["Each package comes from where its reference says<br/><small>Technical choice</small>"]:::held
    n288["Page resources<br/><small>Implementation</small>"]:::held
    n289["TypeScript compiler<br/><small>Implementation</small>"]:::held
    n290["Results kept in the process<br/><small>Implementation</small>"]:::held
    n291["A run is kept while what it reads is as it was<br/><small>Technical choice</small>"]:::held
    n292["Runs kept in the process<br/><small>Implementation</small>"]:::held
    n293["In the scenarios, runs are kept in the process<br/><small>Technical choice</small>"]:::held
    n294["On a machine, runs are kept on disk<br/><small>Technical choice</small>"]:::held
    n295["Runs kept on disk<br/><small>Implementation</small>"]:::held
    n296["Stopped clock<br/><small>Function</small>"]:::held
    n297["System clock<br/><small>Implementation</small>"]:::held
    n298["Day of the scenarios<br/><small>Decision</small>"]:::neutral
    n299["Time of the scenarios<br/><small>Decision</small>"]:::neutral
    n300["Trame's prelude<br/><small>Implementation</small>"]:::held
    n301["tree-sitter reads the bodies<br/><small>Technical choice</small>"]:::held
    n302["tsx loader<br/><small>Implementation</small>"]:::held
    n303["tsx runs TypeScript<br/><small>Technical choice</small>"]:::held
    n304["Runner of TypeScript<br/><small>Decision</small>"]:::neutral
    n305["tree-sitter in WebAssembly<br/><small>Implementation</small>"]:::held
  end
  subgraph principles["Trame · Principles"]
    n306["Who acts is declared<br/><small>Architecture decision</small>"]:::held
    n307["An amendment sits beside the value it changes<br/><small>Architecture decision</small>"]:::held
    n308["A change to a node is a claim<br/><small>Architecture decision</small>"]:::held
    n309["Trame runs the commands libraries offer<br/><small>Architecture decision</small>"]:::unknown
    n310["The data a product carries is a dataset<br/><small>Architecture decision</small>"]:::held
    n311["A product is delivered by a node of the graph<br/><small>Architecture decision</small>"]:::held
    n312["The engine: a graph like any product's<br/><small>Architecture decision</small>"]:::held
    n313["The engine is a provider, for Trame too<br/><small>Architecture decision</small>"]:::unknown
    n314["A literal in a body is an error<br/><small>Architecture decision</small>"]:::held
    n315["Evidence is sealed<br/><small>Architecture decision</small>"]:::held
    n316["Generations: frozen engines<br/><small>Architecture decision</small>"]:::held
    n317["The graph is written in TypeScript<br/><small>Architecture decision</small>"]:::held
    n318["The graph: the description of a product<br/><small>Architecture decision</small>"]:::held
    n319["The source carries the history<br/><small>Architecture decision</small>"]:::held
    n320["A key is made of its parts<br/><small>Architecture decision</small>"]:::held
    n321["A library is a Trame project, imported by path<br/><small>Architecture decision</small>"]:::held
    n322["A library is imported by its name<br/><small>Architecture decision</small>"]:::held
    n323["Every question of the machine is an add-on<br/><small>Architecture decision</small>"]:::unknown
    n324["Code holds no hidden decision<br/><small>Architecture decision</small>"]:::held
    n325["The prelude and the compiler know no kind of node<br/><small>Architecture decision</small>"]:::held
    n326["A literal in a kind or a view is an error<br/><small>Architecture decision</small>"]:::held
    n327["One output for each reader<br/><small>Architecture decision</small>"]:::held
    n328["The traversal API is the only way to read the graph<br/><small>Architecture decision</small>"]:::held
    n329["A package is used by its name<br/><small>Architecture decision</small>"]:::held
    n330["What a command does is played in memory first<br/><small>Architecture decision</small>"]:::held
    n331["The prelude: the runtime of the language<br/><small>Architecture decision</small>"]:::held
    n332["A run is kept while what it reads is as it was<br/><small>Architecture decision</small>"]:::held
    n333["Trame's SDLC runs with std's tooling<br/><small>Architecture decision</small>"]:::unknown
    n334["A version ships through the graph<br/><small>Architecture decision</small>"]:::held
    n335["A technology is chosen in one node<br/><small>Architecture decision</small>"]:::held
    n336["Trame builds Trame<br/><small>Architecture decision</small>"]:::held
    n337["An undecided value blocks; it does not crash<br/><small>Architecture decision</small>"]:::held
    n338["Without evidence, a status is unknown<br/><small>Architecture decision</small>"]:::held
    n339["Kinds and views: the vocabulary, as reviewed files<br/><small>Architecture decision</small>"]:::held
    n340["The words are in catalogs<br/><small>Architecture decision</small>"]:::held
  end
  subgraph product["Trame · Product"]
    n341["Candidate dates<br/><small>Decision</small>"]:::neutral
    n342["Claim sets<br/><small>Decision</small>"]:::neutral
    n343["A specification that runs<br/><small>Goal</small>"]:::neutral
    n344["A technology is changed in one node<br/><small>Goal</small>"]:::neutral
    n345["Nodes drawn per kind<br/><small>Decision</small>"]:::neutral
    n346["Owners drawn at random<br/><small>Decision</small>"]:::neutral
    n347["Values drawn by the laws<br/><small>Decision</small>"]:::neutral
    n348["Sort problems by severity<br/><small>Requirement</small>"]:::held
    n349["Criteria of the sort by severity<br/><small>Acceptance criteria</small>"]:::held
    n350["A single source of truth<br/><small>Goal</small>"]:::neutral
    n351["Values drawn by the laws of a structure<br/><small>Decision</small>"]:::neutral
    n352["What is generic is written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Trame · Releases"]
    n353["Generation 1<br/><small>Release</small>"]:::neutral
    n354["Generation 10<br/><small>Release</small>"]:::neutral
    n355["Generation 100<br/><small>Release</small>"]:::neutral
    n356["Generation 101<br/><small>Release</small>"]:::neutral
    n357["Generation 102<br/><small>Release</small>"]:::neutral
    n358["Generation 103<br/><small>Release</small>"]:::neutral
    n359["Generation 104<br/><small>Release</small>"]:::neutral
    n360["Generation 105<br/><small>Release</small>"]:::neutral
    n361["Generation 106<br/><small>Release</small>"]:::neutral
    n362["Generation 107<br/><small>Release</small>"]:::neutral
    n363["Generation 108<br/><small>Release</small>"]:::neutral
    n364["Generation 109<br/><small>Release</small>"]:::neutral
    n365["Generation 11<br/><small>Release</small>"]:::neutral
    n366["Generation 110<br/><small>Release</small>"]:::neutral
    n367["Generation 111<br/><small>Release</small>"]:::neutral
    n368["Generation 112<br/><small>Release</small>"]:::neutral
    n369["Generation 113<br/><small>Release</small>"]:::neutral
    n370["Generation 114<br/><small>Release</small>"]:::neutral
    n371["Generation 115<br/><small>Release</small>"]:::neutral
    n372["Generation 116<br/><small>Release</small>"]:::neutral
    n373["Generation 117<br/><small>Release</small>"]:::neutral
    n374["Generation 118<br/><small>Release</small>"]:::neutral
    n375["Generation 119<br/><small>Release</small>"]:::neutral
    n376["Generation 12<br/><small>Release</small>"]:::neutral
    n377["Generation 120<br/><small>Release</small>"]:::neutral
    n378["Generation 121<br/><small>Release</small>"]:::neutral
    n379["Generation 122<br/><small>Release</small>"]:::neutral
    n380["Generation 123<br/><small>Release</small>"]:::neutral
    n381["Generation 124<br/><small>Release</small>"]:::neutral
    n382["Generation 125<br/><small>Release</small>"]:::neutral
    n383["Generation 126<br/><small>Release</small>"]:::neutral
    n384["Generation 127<br/><small>Release</small>"]:::neutral
    n385["Generation 128<br/><small>Release</small>"]:::neutral
    n386["Generation 129<br/><small>Release</small>"]:::neutral
    n387["Generation 13<br/><small>Release</small>"]:::neutral
    n388["Generation 130<br/><small>Release</small>"]:::neutral
    n389["Generation 131<br/><small>Release</small>"]:::neutral
    n390["Generation 132<br/><small>Release</small>"]:::neutral
    n391["Generation 133<br/><small>Release</small>"]:::neutral
    n392["Generation 134<br/><small>Release</small>"]:::neutral
    n393["Generation 135<br/><small>Release</small>"]:::neutral
    n394["Generation 136<br/><small>Release</small>"]:::neutral
    n395["Generation 137<br/><small>Release</small>"]:::neutral
    n396["Generation 138<br/><small>Release</small>"]:::neutral
    n397["Generation 14<br/><small>Release</small>"]:::neutral
    n398["Generation 15<br/><small>Release</small>"]:::neutral
    n399["Generation 16<br/><small>Release</small>"]:::neutral
    n400["Generation 17<br/><small>Release</small>"]:::neutral
    n401["Generation 18<br/><small>Release</small>"]:::neutral
    n402["Generation 19<br/><small>Release</small>"]:::neutral
    n403["Generation 2<br/><small>Release</small>"]:::neutral
    n404["Generation 20<br/><small>Release</small>"]:::neutral
    n405["Generation 21<br/><small>Release</small>"]:::neutral
    n406["Generation 22<br/><small>Release</small>"]:::neutral
    n407["Generation 23<br/><small>Release</small>"]:::neutral
    n408["Generation 24<br/><small>Release</small>"]:::neutral
    n409["Generation 25<br/><small>Release</small>"]:::neutral
    n410["Generation 26<br/><small>Release</small>"]:::neutral
    n411["Generation 27<br/><small>Release</small>"]:::neutral
    n412["Generation 28<br/><small>Release</small>"]:::neutral
    n413["Generation 29<br/><small>Release</small>"]:::neutral
    n414["Generation 3<br/><small>Release</small>"]:::neutral
    n415["Generation 30<br/><small>Release</small>"]:::neutral
    n416["Generation 31<br/><small>Release</small>"]:::neutral
    n417["Generation 32<br/><small>Release</small>"]:::neutral
    n418["Generation 33<br/><small>Release</small>"]:::neutral
    n419["Generation 34<br/><small>Release</small>"]:::neutral
    n420["Generation 35<br/><small>Release</small>"]:::neutral
    n421["Generation 36<br/><small>Release</small>"]:::neutral
    n422["Generation 37<br/><small>Release</small>"]:::neutral
    n423["Generation 38<br/><small>Release</small>"]:::neutral
    n424["Generation 39<br/><small>Release</small>"]:::neutral
    n425["Generation 4<br/><small>Release</small>"]:::neutral
    n426["Generation 40<br/><small>Release</small>"]:::neutral
    n427["Generation 41<br/><small>Release</small>"]:::neutral
    n428["Generation 42<br/><small>Release</small>"]:::neutral
    n429["Generation 43<br/><small>Release</small>"]:::neutral
    n430["Generation 44<br/><small>Release</small>"]:::neutral
    n431["Generation 45<br/><small>Release</small>"]:::neutral
    n432["Generation 46<br/><small>Release</small>"]:::neutral
    n433["Generation 47<br/><small>Release</small>"]:::neutral
    n434["Generation 48<br/><small>Release</small>"]:::neutral
    n435["Generation 49<br/><small>Release</small>"]:::neutral
    n436["Generation 5<br/><small>Release</small>"]:::neutral
    n437["Generation 50<br/><small>Release</small>"]:::neutral
    n438["Generation 51<br/><small>Release</small>"]:::neutral
    n439["Generation 52<br/><small>Release</small>"]:::neutral
    n440["Generation 53<br/><small>Release</small>"]:::neutral
    n441["Generation 54<br/><small>Release</small>"]:::neutral
    n442["Generation 55<br/><small>Release</small>"]:::neutral
    n443["Generation 56<br/><small>Release</small>"]:::neutral
    n444["Generation 57<br/><small>Release</small>"]:::neutral
    n445["Generation 58<br/><small>Release</small>"]:::neutral
    n446["Generation 59<br/><small>Release</small>"]:::neutral
    n447["Generation 6<br/><small>Release</small>"]:::neutral
    n448["Generation 60<br/><small>Release</small>"]:::neutral
    n449["Generation 61<br/><small>Release</small>"]:::neutral
    n450["Generation 62<br/><small>Release</small>"]:::neutral
    n451["Generation 63<br/><small>Release</small>"]:::neutral
    n452["Generation 64<br/><small>Release</small>"]:::neutral
    n453["Generation 65<br/><small>Release</small>"]:::neutral
    n454["Generation 66<br/><small>Release</small>"]:::neutral
    n455["Generation 67<br/><small>Release</small>"]:::neutral
    n456["Generation 68<br/><small>Release</small>"]:::neutral
    n457["Generation 69<br/><small>Release</small>"]:::neutral
    n458["Generation 7<br/><small>Release</small>"]:::neutral
    n459["Generation 70<br/><small>Release</small>"]:::neutral
    n460["Generation 71<br/><small>Release</small>"]:::neutral
    n461["Generation 72<br/><small>Release</small>"]:::neutral
    n462["Generation 73<br/><small>Release</small>"]:::neutral
    n463["Generation 74<br/><small>Release</small>"]:::neutral
    n464["Generation 75<br/><small>Release</small>"]:::neutral
    n465["Generation 76<br/><small>Release</small>"]:::neutral
    n466["Generation 77<br/><small>Release</small>"]:::neutral
    n467["Generation 78<br/><small>Release</small>"]:::neutral
    n468["Generation 79<br/><small>Release</small>"]:::neutral
    n469["Generation 8<br/><small>Release</small>"]:::neutral
    n470["Generation 80<br/><small>Release</small>"]:::neutral
    n471["Generation 81<br/><small>Release</small>"]:::neutral
    n472["Generation 82<br/><small>Release</small>"]:::neutral
    n473["Generation 83<br/><small>Release</small>"]:::neutral
    n474["Generation 84<br/><small>Release</small>"]:::neutral
    n475["Generation 85<br/><small>Release</small>"]:::neutral
    n476["Generation 86<br/><small>Release</small>"]:::neutral
    n477["Generation 87<br/><small>Release</small>"]:::neutral
    n478["Generation 88<br/><small>Release</small>"]:::neutral
    n479["Generation 89<br/><small>Release</small>"]:::neutral
    n480["Generation 9<br/><small>Release</small>"]:::neutral
    n481["Generation 90<br/><small>Release</small>"]:::neutral
    n482["Generation 91<br/><small>Release</small>"]:::neutral
    n483["Generation 92<br/><small>Release</small>"]:::neutral
    n484["Generation 93<br/><small>Release</small>"]:::neutral
    n485["Generation 94<br/><small>Release</small>"]:::neutral
    n486["Generation 95<br/><small>Release</small>"]:::neutral
    n487["Generation 96<br/><small>Release</small>"]:::neutral
    n488["Generation 97<br/><small>Release</small>"]:::neutral
    n489["Generation 98<br/><small>Release</small>"]:::neutral
    n490["Generation 99<br/><small>Release</small>"]:::neutral
  end
  subgraph rendering["Trame · Rendering"]
    n491["The formats of a command's documents<br/><small>Technical choice</small>"]:::held
    n492["Documents in Markdown<br/><small>Technical choice</small>"]:::held
    n493["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n494["Kinds and views say what; renderers say how<br/><small>Architecture decision</small>"]:::held
    n495["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n496["The page in HTML<br/><small>Technical choice</small>"]:::held
    n497["Trame's documents, rendered by the library of documents<br/><small>Architecture decision</small>"]:::held
    n498["Figures in the terminal, as text<br/><small>Technical choice</small>"]:::held
    n499["The terminal in plain text<br/><small>Technical choice</small>"]:::held
  end
  subgraph scenarios["Trame · Scenarios"]
    n500["Add-ons, in the order chosen<br/><small>Scenario</small>"]:::held
    n501["A body amended runs amended<br/><small>Scenario</small>"]:::held
    n502["A day an amendment of a body is in force<br/><small>Decision</small>"]:::neutral
    n503["The build writes the same documents as the engine in place<br/><small>Scenario</small>"]:::held
    n504["The described engine compiles the example<br/><small>Scenario</small>"]:::held
    n505["The documents write in the decided language<br/><small>Scenario</small>"]:::held
    n506["How the documents write what they show, checked<br/><small>Decision</small>"]:::neutral
    n507["EngineReckons<br/><small>Scenario</small>"]:::held
    n508["Shape of the example<br/><small>Decision</small>"]:::neutral
    n509["Expected differences on the example<br/><small>Decision</small>"]:::neutral
    n510["The names the sample add-ons give, and the order a choice gives them in: the second first.<br/><small>Decision</small>"]:::neutral
    n511["The first sample add-on<br/><small>Function</small>"]:::held
    n512["What the scenario of the judgment answers<br/><small>Decision</small>"]:::neutral
    n513["A project judges harder, never softer<br/><small>Scenario</small>"]:::held
    n514["The laws of the kinds hold<br/><small>Scenario</small>"]:::held
    n515["What the engine's reckoning is checked with<br/><small>Decision</small>"]:::neutral
    n516["A sample extension point<br/><small>Port</small>"]:::neutral
    n517["The sample add-ons, second first<br/><small>Technical choice</small>"]:::held
    n518["The second sample add-on<br/><small>Function</small>"]:::held
  end
  subgraph sdlc["Trame · SDLC"]
    n519["Advance<br/><small>Entry point</small>"]:::held
    n520["A generation advanced in one command<br/><small>Scenario</small>"]:::held
    n521["Who advances, and what changes<br/><small>Decision</small>"]:::neutral
    n522["Set the repository's settings<br/><small>Entry point</small>"]:::held
    n523["The decisions of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n524["The rules of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n525["GitHub merges once it holds, asked in a session<br/><small>Technical choice</small>"]:::unknown
    n526["GitHub merges once it holds, asked by its command line<br/><small>Technical choice</small>"]:::unknown
    n527["The candidate is checked by programs<br/><small>Obligation</small>"]:::neutral
    n528["The candidate plays the laws<br/><small>Check</small>"]:::held
    n529["The candidate runs on the machine<br/><small>Check</small>"]:::held
    n530["The commands Trame takes from std<br/><small>Technical choice</small>"]:::held
    n531["The commands Trame takes from libs/commands<br/><small>Technical choice</small>"]:::unknown
    n532["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n533["The candidate engine<br/><small>Artefact</small>"]:::held
    n534["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n535["The engine is verified<br/><small>Obligation</small>"]:::neutral
    n536["How a generation is made<br/><small>Policy</small>"]:::neutral
    n537["The graph page<br/><small>Artefact</small>"]:::held
    n538["How the graph page is opened<br/><small>Decision</small>"]:::neutral
    n539["The graph page opens<br/><small>Check</small>"]:::held
    n540["What the scenario of the graph page shows<br/><small>Decision</small>"]:::neutral
    n541["What the graph page is asked<br/><small>Function</small>"]:::held
    n542["How a generation advances<br/><small>Decision</small>"]:::neutral
    n543["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n544["The language serves what it says<br/><small>Obligation</small>"]:::neutral
    n545["The machine has what Trame needs<br/><small>Check</small>"]:::unknown
    n546["How the repository merges into main<br/><small>Decision</small>"]:::neutral
    n547["Trame's maintainers<br/><small>Role</small>"]:::neutral
    n548["How a change merges<br/><small>Policy</small>"]:::neutral
    n549["The next generation<br/><small>Shipment</small>"]:::held
    n550["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
    n551["Open the graph page<br/><small>Entry point</small>"]:::held
    n552["Trame's settings, as std's commands read them<br/><small>Scenario</small>"]:::held
    n553["The machines Trame runs on<br/><small>Decision</small>"]:::neutral
    n554["What the machine runs, for Trame<br/><small>Function</small>"]:::unknown
    n555["How a version is carried across Trame's repository<br/><small>Function</small>"]:::held
    n556["How Trame's pull requests are opened<br/><small>Function</small>"]:::held
    n557["Trame's settings in the scenarios<br/><small>Technical choice</small>"]:::held
    n558["The page's program<br/><small>Artefact</small>"]:::held
    n559["trame plan runs in the engine<br/><small>Check</small>"]:::unknown
    n560["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n561["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n562["Read the repository's settings<br/><small>Entry point</small>"]:::held
    n563["The repository's projects<br/><small>Decision</small>"]:::neutral
    n564["The repository is read from GitHub<br/><small>Check</small>"]:::unknown
    n565["The repository left by hand, in the scenario<br/><small>Decision</small>"]:::neutral
    n566["The repository as decided<br/><small>Shipment</small>"]:::unknown
    n567["The repository's work on a machine<br/><small>Technical choice</small>"]:::unknown
    n568["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n569["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n570["The SDLC on the machine<br/><small>Technical choice</small>"]:::unknown
    n571["What the programs of Trame's SDLC say<br/><small>Message catalog</small>"]:::neutral
    n572["How the repository is set<br/><small>Policy</small>"]:::neutral
    n573["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
    n574["The engine<br/><small>Artefact</small>"]:::unknown
    n575["Trame's repository<br/><small>Decision</small>"]:::neutral
    n576["Trame's SDLC<br/><small>Component</small>"]:::neutral
    n577["What the machine must also have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph shipping["Trame · Shipping"]
    n578["Attribution<br/><small>Function</small>"]:::held
    n579["The fingerprint of a program<br/><small>Decision</small>"]:::neutral
    n580["Evidence of the SDLC<br/><small>Function</small>"]:::held
    n581["Evidence sealed by attribution<br/><small>Technical choice</small>"]:::held
    n582["The plan of a run elsewhere<br/><small>Function</small>"]:::held
    n583["Ship only what holds<br/><small>Requirement</small>"]:::held
    n584["Criteria of shipping only what holds<br/><small>Acceptance criteria</small>"]:::held
    n585["Where the SDLC's evidence is kept<br/><small>Decision</small>"]:::neutral
  end
  subgraph standards["Trame · Standards"]
    n586["tree-sitter API<br/><small>Standard</small>"]:::neutral
    n587["TypeScript compiler API<br/><small>Standard</small>"]:::neutral
  end
  subgraph syntax["Trame · Syntax"]
    n588["Checks of a body<br/><small>Function</small>"]:::held
    n589["Captures<br/><small>Standard</small>"]:::neutral
    n590["Categories of literals<br/><small>Decision</small>"]:::neutral
    n591["How a literal is shown<br/><small>Decision</small>"]:::neutral
    n592["Roles of a literal<br/><small>Message catalog</small>"]:::neutral
    n593["tree-sitter says what it keeps aside<br/><small>Architecture decision</small>"]:::held
    n594["Every language is read alike, with tree-sitter<br/><small>Architecture decision</small>"]:::held
    n595["std's languages, read by the engine<br/><small>Technical choice</small>"]:::held
    n596["Syntax reader<br/><small>Function</small>"]:::held
  end
  subgraph terraform["Trame · Terraform"]
    n597["Attribute<br/><small>Syntax element</small>"]:::held
    n598["Comment<br/><small>Syntax element</small>"]:::held
    n599["Text<br/><small>Syntax element</small>"]:::held
    n600["HCL<br/><small>Standard</small>"]:::neutral
    n601["Value<br/><small>Syntax element</small>"]:::held
    n602["Module call<br/><small>Syntax element</small>"]:::held
    n603["Terraform<br/><small>Language</small>"]:::held
    n604["Terraform modules<br/><small>Standard</small>"]:::neutral
    n605["Terraform writer<br/><small>Function</small>"]:::held
  end
  subgraph typescript["Trame · TypeScript"]
    n606["Names of a program<br/><small>Decision</small>"]:::neutral
    n607["TypeScript writer<br/><small>Function</small>"]:::held
  end
  n31 -->|Deployed in| n12
  n31 -->|Deployed in| n30
  n31 -->|Depends on| n4
  n34 -->|Serves| n343
  n34 -->|Applied by| n35
  n35 -->|In| n1
  n35 -->|Serves| n344
  n36 -->|Verifies| n83
  n36 -->|Verifies| n157
  n36 -->|In| n30
  n36 -->|Depends on| n83
  n36 -->|Depends on| n20
  n36 -->|Depends on| n33
  n36 -->|Depends on| n29
  n36 -->|Depends on| n19
  n36 -->|Depends on| n17
  n36 -->|Depends on| n122
  n36 -->|Depends on| n5
  n36 -->|Depends on| n7
  n36 -->|Depends on| n126
  n36 -->|Depends on| n216
  n36 -->|Depends on| n37
  n36 -->|Depends on| n228
  n40 -->|Verifies| n596
  n40 -->|Verifies| n588
  n40 -->|Verifies| n305
  n40 -->|In| n30
  n40 -->|Depends on| n596
  n40 -->|Depends on| n588
  n40 -->|Depends on| n41
  n40 -->|Depends on| n221
  n40 -->|Depends on| n228
  n42 -->|Verifies| n100
  n42 -->|In| n30
  n42 -->|Depends on| n89
  n42 -->|Depends on| n100
  n42 -->|Depends on| n33
  n42 -->|Depends on| n29
  n42 -->|Depends on| n7
  n42 -->|Depends on| n19
  n42 -->|Depends on| n17
  n42 -->|Depends on| n122
  n42 -->|Depends on| n65
  n42 -->|Depends on| n126
  n42 -->|Depends on| n217
  n42 -->|Depends on| n228
  n43 -->|Verifies| n274
  n43 -->|Verifies| n273
  n43 -->|In| n30
  n43 -->|Depends on| n4
  n43 -->|Depends on| n29
  n43 -->|Depends on| n126
  n43 -->|Depends on| n80
  n43 -->|Depends on| n227
  n43 -->|Depends on| n228
  n44 -->|Verifies| n86
  n44 -->|Verifies| n87
  n44 -->|Verifies| n150
  n44 -->|Verifies| n607
  n44 -->|Verifies| n605
  n44 -->|Verifies| n188
  n44 -->|Verifies| n296
  n44 -->|In| n30
  n44 -->|Depends on| n86
  n44 -->|Depends on| n33
  n44 -->|Depends on| n29
  n44 -->|Depends on| n126
  n44 -->|Depends on| n122
  n44 -->|Depends on| n39
  n44 -->|Depends on| n119
  n44 -->|Depends on| n217
  n44 -->|Depends on| n228
  n45 -->|Verifies| n109
  n45 -->|In| n30
  n45 -->|Depends on| n109
  n45 -->|Depends on| n20
  n45 -->|Depends on| n33
  n45 -->|Depends on| n126
  n45 -->|Depends on| n39
  n45 -->|Depends on| n73
  n45 -->|Depends on| n228
  n46 -->|Verifies| n103
  n46 -->|In| n30
  n46 -->|Depends on| n103
  n46 -->|Depends on| n33
  n46 -->|Depends on| n29
  n46 -->|Depends on| n19
  n46 -->|Depends on| n17
  n46 -->|Depends on| n122
  n46 -->|Depends on| n126
  n46 -->|Depends on| n217
  n46 -->|Depends on| n228
  n47 -->|Verifies| n92
  n47 -->|Verifies| n155
  n47 -->|Verifies| n179
  n47 -->|In| n30
  n47 -->|Depends on| n94
  n47 -->|Depends on| n92
  n47 -->|Depends on| n20
  n47 -->|Depends on| n29
  n47 -->|Depends on| n7
  n47 -->|Depends on| n19
  n47 -->|Depends on| n17
  n47 -->|Depends on| n122
  n47 -->|Depends on| n171
  n47 -->|Depends on| n126
  n47 -->|Depends on| n226
  n47 -->|Depends on| n48
  n47 -->|Depends on| n38
  n47 -->|Depends on| n228
  n49 -->|Verifies| n93
  n49 -->|Verifies| n172
  n49 -->|Verifies| n292
  n49 -->|Verifies| n132
  n49 -->|Verifies| n133
  n49 -->|Verifies| n137
  n49 -->|Verifies| n144
  n49 -->|Verifies| n139
  n49 -->|Verifies| n141
  n49 -->|Verifies| n142
  n49 -->|Verifies| n143
  n49 -->|Verifies| n140
  n49 -->|Verifies| n138
  n49 -->|In| n30
  n49 -->|Depends on| n93
  n49 -->|Depends on| n20
  n49 -->|Depends on| n29
  n49 -->|Depends on| n134
  n49 -->|Depends on| n126
  n49 -->|Depends on| n217
  n49 -->|Depends on| n228
  n50 -->|Verifies| n101
  n50 -->|In| n30
  n50 -->|Depends on| n101
  n50 -->|Depends on| n126
  n50 -->|Depends on| n122
  n50 -->|Depends on| n228
  n51 -->|Verifies| n104
  n51 -->|In| n30
  n51 -->|Depends on| n104
  n51 -->|Depends on| n33
  n51 -->|Depends on| n19
  n51 -->|Depends on| n17
  n51 -->|Depends on| n122
  n51 -->|Depends on| n585
  n51 -->|Depends on| n68
  n51 -->|Depends on| n126
  n51 -->|Depends on| n26
  n51 -->|Depends on| n228
  n52 -->|Verifies| n95
  n52 -->|In| n30
  n52 -->|Depends on| n95
  n52 -->|Depends on| n72
  n52 -->|Depends on| n228
  n53 -->|Verifies| n96
  n53 -->|In| n30
  n53 -->|Depends on| n96
  n53 -->|Depends on| n33
  n53 -->|Depends on| n126
  n53 -->|Depends on| n228
  n54 -->|Verifies| n152
  n54 -->|Verifies| n171
  n54 -->|In| n30
  n54 -->|Depends on| n152
  n54 -->|Depends on| n20
  n54 -->|Depends on| n19
  n54 -->|Depends on| n3
  n54 -->|Depends on| n74
  n54 -->|Depends on| n68
  n54 -->|Depends on| n580
  n54 -->|Depends on| n7
  n54 -->|Depends on| n228
  n55 -->|Verifies| n113
  n55 -->|In| n30
  n55 -->|Depends on| n113
  n55 -->|Depends on| n152
  n55 -->|Depends on| n178
  n55 -->|Depends on| n19
  n55 -->|Depends on| n29
  n55 -->|Depends on| n126
  n55 -->|Depends on| n217
  n55 -->|Depends on| n228
  n56 -->|Verifies| n90
  n56 -->|Verifies| n102
  n56 -->|Verifies| n98
  n56 -->|In| n30
  n56 -->|Depends on| n90
  n56 -->|Depends on| n98
  n56 -->|Depends on| n20
  n56 -->|Depends on| n29
  n56 -->|Depends on| n126
  n56 -->|Depends on| n68
  n56 -->|Depends on| n228
  n57 -->|Verifies| n107
  n57 -->|Verifies| n186
  n57 -->|Verifies| n269
  n57 -->|In| n30
  n57 -->|Depends on| n107
  n57 -->|Depends on| n20
  n57 -->|Depends on| n33
  n57 -->|Depends on| n29
  n57 -->|Depends on| n19
  n57 -->|Depends on| n17
  n57 -->|Depends on| n122
  n57 -->|Depends on| n74
  n57 -->|Depends on| n68
  n57 -->|Depends on| n126
  n57 -->|Depends on| n228
  n57 -->|Depends on| n585
  n58 -->|Verifies| n115
  n58 -->|Verifies| n286
  n58 -->|Verifies| n268
  n58 -->|Verifies| n282
  n58 -->|In| n30
  n58 -->|Depends on| n115
  n58 -->|Depends on| n20
  n58 -->|Depends on| n33
  n58 -->|Depends on| n5
  n58 -->|Depends on| n19
  n58 -->|Depends on| n17
  n58 -->|Depends on| n122
  n58 -->|Depends on| n74
  n58 -->|Depends on| n68
  n58 -->|Depends on| n126
  n58 -->|Depends on| n228
  n58 -->|Depends on| n121
  n59 -->|Verifies| n88
  n59 -->|Verifies| n283
  n59 -->|In| n30
  n59 -->|Depends on| n88
  n59 -->|Depends on| n20
  n59 -->|Depends on| n33
  n59 -->|Depends on| n29
  n59 -->|Depends on| n74
  n59 -->|Depends on| n126
  n59 -->|Depends on| n228
  n59 -->|Depends on| n241
  n60 -->|Verifies| n114
  n60 -->|Verifies| n286
  n60 -->|Verifies| n268
  n60 -->|In| n30
  n60 -->|Depends on| n114
  n60 -->|Depends on| n20
  n60 -->|Depends on| n33
  n60 -->|Depends on| n19
  n60 -->|Depends on| n17
  n60 -->|Depends on| n122
  n60 -->|Depends on| n74
  n60 -->|Depends on| n126
  n60 -->|Depends on| n228
  n61 -->|Verifies| n91
  n61 -->|Verifies| n131
  n61 -->|In| n30
  n61 -->|Depends on| n91
  n61 -->|Depends on| n20
  n61 -->|Depends on| n33
  n61 -->|Depends on| n74
  n61 -->|Depends on| n68
  n61 -->|Depends on| n126
  n61 -->|Depends on| n228
  n62 -->|Verifies| n97
  n62 -->|Verifies| n154
  n62 -->|In| n30
  n62 -->|Depends on| n94
  n62 -->|Depends on| n97
  n62 -->|Depends on| n20
  n62 -->|Depends on| n33
  n62 -->|Depends on| n29
  n62 -->|Depends on| n171
  n62 -->|Depends on| n19
  n62 -->|Depends on| n17
  n62 -->|Depends on| n122
  n62 -->|Depends on| n126
  n62 -->|Depends on| n228
  n63 -->|Verifies| n251
  n63 -->|Verifies| n260
  n63 -->|Verifies| n288
  n63 -->|In| n30
  n63 -->|Depends on| n94
  n63 -->|Depends on| n251
  n63 -->|Depends on| n171
  n63 -->|Depends on| n19
  n63 -->|Depends on| n3
  n63 -->|Depends on| n29
  n63 -->|Depends on| n126
  n63 -->|Depends on| n228
  n64 -->|Verifies| n94
  n64 -->|Verifies| n169
  n64 -->|In| n30
  n64 -->|Depends on| n94
  n64 -->|Depends on| n29
  n64 -->|Depends on| n126
  n64 -->|Depends on| n228
  n64 -->|Depends on| n78
  n66 -->|Verifies| n90
  n66 -->|Verifies| n102
  n66 -->|Verifies| n98
  n66 -->|In| n30
  n66 -->|Depends on| n90
  n66 -->|Depends on| n98
  n66 -->|Depends on| n102
  n66 -->|Depends on| n101
  n66 -->|Depends on| n20
  n66 -->|Depends on| n29
  n66 -->|Depends on| n126
  n66 -->|Depends on| n68
  n66 -->|Depends on| n217
  n66 -->|Depends on| n228
  n67 -->|Verifies| n99
  n67 -->|Verifies| n82
  n67 -->|In| n30
  n67 -->|Depends on| n99
  n67 -->|Depends on| n20
  n67 -->|Depends on| n33
  n67 -->|Depends on| n19
  n67 -->|Depends on| n17
  n67 -->|Depends on| n124
  n67 -->|Depends on| n68
  n67 -->|Depends on| n126
  n67 -->|Depends on| n228
  n69 -->|Verifies| n99
  n69 -->|Verifies| n105
  n69 -->|In| n30
  n69 -->|Depends on| n99
  n69 -->|Depends on| n20
  n69 -->|Depends on| n33
  n69 -->|Depends on| n19
  n69 -->|Depends on| n17
  n69 -->|Depends on| n122
  n69 -->|Depends on| n74
  n69 -->|Depends on| n68
  n69 -->|Depends on| n124
  n69 -->|Depends on| n184
  n69 -->|Depends on| n126
  n69 -->|Depends on| n228
  n69 -->|Depends on| n121
  n70 -->|Verifies| n103
  n70 -->|Verifies| n166
  n70 -->|In| n30
  n70 -->|Depends on| n103
  n70 -->|Depends on| n7
  n70 -->|Depends on| n5
  n70 -->|Depends on| n29
  n70 -->|Depends on| n19
  n70 -->|Depends on| n17
  n70 -->|Depends on| n122
  n70 -->|Depends on| n126
  n70 -->|Depends on| n173
  n70 -->|Depends on| n38
  n70 -->|Depends on| n226
  n70 -->|Depends on| n228
  n71 -->|Verifies| n106
  n71 -->|Verifies| n269
  n71 -->|In| n30
  n71 -->|Depends on| n106
  n71 -->|Depends on| n20
  n71 -->|Depends on| n33
  n71 -->|Depends on| n126
  n71 -->|Depends on| n228
  n71 -->|Depends on| n121
  n71 -->|Depends on| n68
  n75 -->|Verifies| n110
  n75 -->|Verifies| n104
  n75 -->|Verifies| n580
  n75 -->|Verifies| n174
  n75 -->|Verifies| n582
  n75 -->|Verifies| n275
  n75 -->|Verifies| n578
  n75 -->|Verifies| n157
  n75 -->|In| n30
  n75 -->|Depends on| n110
  n75 -->|Depends on| n104
  n75 -->|Depends on| n20
  n75 -->|Depends on| n33
  n75 -->|Depends on| n29
  n75 -->|Depends on| n19
  n75 -->|Depends on| n17
  n75 -->|Depends on| n6
  n75 -->|Depends on| n26
  n75 -->|Depends on| n7
  n75 -->|Depends on| n152
  n75 -->|Depends on| n3
  n75 -->|Depends on| n218
  n75 -->|Depends on| n122
  n75 -->|Depends on| n585
  n75 -->|Depends on| n74
  n75 -->|Depends on| n68
  n75 -->|Depends on| n126
  n75 -->|Depends on| n228
  n76 -->|Verifies| n112
  n76 -->|In| n30
  n76 -->|Depends on| n112
  n76 -->|Depends on| n33
  n76 -->|Depends on| n5
  n76 -->|Depends on| n19
  n76 -->|Depends on| n17
  n76 -->|Depends on| n122
  n76 -->|Depends on| n126
  n76 -->|Depends on| n228
  n77 -->|Verifies| n110
  n77 -->|Verifies| n174
  n77 -->|In| n30
  n77 -->|Depends on| n110
  n77 -->|Depends on| n20
  n77 -->|Depends on| n29
  n77 -->|Depends on| n19
  n77 -->|Depends on| n17
  n77 -->|Depends on| n6
  n77 -->|Depends on| n7
  n77 -->|Depends on| n152
  n77 -->|Depends on| n3
  n77 -->|Depends on| n174
  n77 -->|Depends on| n217
  n77 -->|Depends on| n122
  n77 -->|Depends on| n585
  n77 -->|Depends on| n74
  n77 -->|Depends on| n68
  n77 -->|Depends on| n126
  n77 -->|Depends on| n228
  n79 -->|Verifies| n84
  n79 -->|Verifies| n85
  n79 -->|Verifies| n266
  n79 -->|In| n30
  n79 -->|Depends on| n84
  n79 -->|Depends on| n33
  n79 -->|Depends on| n19
  n79 -->|Depends on| n17
  n79 -->|Depends on| n126
  n79 -->|Depends on| n38
  n79 -->|Depends on| n228
  n81 -->|Verifies| n111
  n81 -->|Verifies| n90
  n81 -->|Verifies| n108
  n81 -->|In| n30
  n81 -->|Depends on| n111
  n81 -->|Depends on| n90
  n81 -->|Depends on| n29
  n81 -->|Depends on| n126
  n81 -->|Depends on| n80
  n81 -->|Depends on| n228
  n82 -->|Serves| n343
  n82 -->|Depends on| n180
  n82 -->|Depends on| n217
  n83 -->|Serves| n343
  n83 -->|Part of| n31
  n83 -->|Depends on| n101
  n83 -->|Depends on| n157
  n83 -->|Depends on| n126
  n83 -->|Depends on| n122
  n83 -->|Depends on| n183
  n83 -->|Depends on| n181
  n83 -->|Depends on| n263
  n83 -->|Depends on| n298
  n83 -->|Depends on| n127
  n83 -->|Depends on| n21
  n83 -->|Depends on| n6
  n83 -->|Depends on| n5
  n83 -->|Depends on| n7
  n83 -->|Depends on| n17
  n83 -->|Depends on| n8
  n83 -->|Depends on| n158
  n83 -->|Depends on| n28
  n83 -->|Depends on| n217
  n83 -->|Depends on| n216
  n83 -->|Depends on| n184
  n83 -->|Depends on| n185
  n83 -->|Depends on| n187
  n83 -->|Depends on| n186
  n83 -->|Depends on| n3
  n83 -->|Depends on| n171
  n83 -->|Depends on| n121
  n84 -->|Serves| n350
  n84 -->|Part of| n31
  n84 -->|Depends on| n101
  n84 -->|Depends on| n85
  n84 -->|Depends on| n0
  n84 -->|Depends on| n28
  n84 -->|Depends on| n217
  n85 -->|Serves| n350
  n85 -->|Depends on| n101
  n85 -->|Depends on| n167
  n85 -->|Depends on| n18
  n85 -->|Depends on| n173
  n85 -->|Depends on| n171
  n85 -->|Depends on| n122
  n85 -->|Depends on| n17
  n85 -->|Depends on| n217
  n85 -->|Depends on| n116
  n86 -->|Serves| n343
  n86 -->|Part of| n31
  n86 -->|Depends on| n101
  n86 -->|Depends on| n87
  n86 -->|Depends on| n7
  n86 -->|Depends on| n17
  n86 -->|Depends on| n28
  n86 -->|Depends on| n217
  n87 -->|Serves| n343
  n87 -->|Depends on| n101
  n87 -->|Depends on| n150
  n87 -->|Depends on| n217
  n88 -->|Serves| n350
  n88 -->|Part of| n31
  n88 -->|Depends on| n101
  n88 -->|Depends on| n16
  n88 -->|Depends on| n241
  n88 -->|Depends on| n122
  n88 -->|Depends on| n5
  n88 -->|Depends on| n7
  n88 -->|Depends on| n17
  n88 -->|Depends on| n247
  n88 -->|Depends on| n28
  n88 -->|Depends on| n217
  n89 -->|Serves| n343
  n89 -->|Part of| n31
  n89 -->|Depends on| n122
  n89 -->|Depends on| n101
  n89 -->|Depends on| n167
  n89 -->|Depends on| n7
  n89 -->|Depends on| n17
  n89 -->|Depends on| n28
  n89 -->|Depends on| n217
  n90 -->|Serves| n343
  n90 -->|Part of| n31
  n90 -->|Depends on| n126
  n90 -->|Depends on| n101
  n90 -->|Depends on| n108
  n90 -->|Depends on| n152
  n90 -->|Depends on| n178
  n90 -->|Depends on| n87
  n90 -->|Depends on| n102
  n90 -->|Depends on| n7
  n90 -->|Depends on| n17
  n90 -->|Depends on| n19
  n90 -->|Depends on| n28
  n90 -->|Depends on| n217
  n90 -->|Depends on| n85
  n90 -->|Depends on| n0
  n91 -->|Serves| n343
  n91 -->|Part of| n31
  n91 -->|Depends on| n101
  n91 -->|Depends on| n150
  n91 -->|Depends on| n87
  n91 -->|Depends on| n2
  n91 -->|Depends on| n131
  n91 -->|Depends on| n249
  n91 -->|Depends on| n130
  n91 -->|Depends on| n5
  n91 -->|Depends on| n7
  n91 -->|Depends on| n17
  n91 -->|Depends on| n28
  n91 -->|Depends on| n217
  n92 -->|Serves| n343
  n92 -->|Part of| n31
  n92 -->|Depends on| n101
  n92 -->|Depends on| n155
  n92 -->|Depends on| n85
  n92 -->|Depends on| n0
  n93 -->|Serves| n343
  n93 -->|Part of| n31
  n93 -->|Depends on| n101
  n93 -->|Depends on| n135
  n93 -->|Depends on| n28
  n93 -->|Depends on| n217
  n93 -->|Depends on| n82
  n94 -->|Serves| n343
  n94 -->|Part of| n31
  n94 -->|Depends on| n101
  n94 -->|Depends on| n169
  n94 -->|Depends on| n28
  n95 -->|Serves| n343
  n95 -->|Depends on| n32
  n96 -->|Serves| n343
  n96 -->|Part of| n31
  n96 -->|Depends on| n101
  n96 -->|Depends on| n95
  n96 -->|Depends on| n5
  n96 -->|Depends on| n7
  n96 -->|Depends on| n17
  n96 -->|Depends on| n28
  n96 -->|Depends on| n126
  n96 -->|Depends on| n217
  n97 -->|Serves| n343
  n97 -->|Part of| n31
  n97 -->|Depends on| n122
  n97 -->|Depends on| n101
  n97 -->|Depends on| n154
  n97 -->|Depends on| n251
  n97 -->|Depends on| n126
  n97 -->|Depends on| n171
  n97 -->|Depends on| n7
  n97 -->|Depends on| n17
  n97 -->|Depends on| n28
  n97 -->|Depends on| n217
  n98 -->|Serves| n343
  n98 -->|Part of| n31
  n98 -->|Depends on| n101
  n98 -->|Depends on| n102
  n98 -->|Depends on| n178
  n98 -->|Depends on| n28
  n98 -->|Depends on| n217
  n99 -->|Serves| n350
  n99 -->|Part of| n31
  n99 -->|Depends on| n101
  n99 -->|Depends on| n122
  n99 -->|Depends on| n171
  n99 -->|Depends on| n18
  n99 -->|Depends on| n124
  n99 -->|Depends on| n184
  n99 -->|Depends on| n5
  n99 -->|Depends on| n7
  n99 -->|Depends on| n17
  n99 -->|Depends on| n28
  n99 -->|Depends on| n217
  n99 -->|Depends on| n19
  n99 -->|Depends on| n126
  n99 -->|Depends on| n105
  n99 -->|Depends on| n121
  n99 -->|Depends on| n82
  n99 -->|Depends on| n102
  n100 -->|Serves| n343
  n100 -->|Part of| n31
  n100 -->|Depends on| n122
  n100 -->|Depends on| n101
  n100 -->|Depends on| n167
  n100 -->|Depends on| n5
  n100 -->|Depends on| n17
  n100 -->|Depends on| n28
  n100 -->|Depends on| n217
  n101 -->|Serves| n343
  n101 -->|Depends on| n126
  n101 -->|Depends on| n152
  n101 -->|Depends on| n151
  n101 -->|Depends on| n164
  n101 -->|Depends on| n178
  n101 -->|Depends on| n166
  n101 -->|Depends on| n28
  n101 -->|Depends on| n19
  n101 -->|Depends on| n3
  n101 -->|Depends on| n348
  n101 -->|Depends on| n217
  n101 -->|Depends on| n122
  n101 -->|Depends on| n173
  n101 -->|Depends on| n102
  n101 -->|Depends on| n120
  n101 -->|Depends on| n167
  n101 -->|Depends on| n17
  n101 -->|Depends on| n5
  n101 -->|Depends on| n596
  n101 -->|Depends on| n169
  n101 -->|Depends on| n154
  n101 -->|Depends on| n179
  n101 -->|Depends on| n251
  n101 -->|Depends on| n171
  n102 -->|Serves| n343
  n102 -->|Depends on| n180
  n102 -->|Depends on| n217
  n103 -->|Serves| n350
  n103 -->|Part of| n31
  n103 -->|Depends on| n101
  n103 -->|Depends on| n166
  n103 -->|Depends on| n7
  n103 -->|Depends on| n28
  n103 -->|Depends on| n217
  n104 -->|Serves| n583
  n104 -->|Part of| n31
  n104 -->|Depends on| n126
  n104 -->|Depends on| n101
  n104 -->|Depends on| n580
  n104 -->|Depends on| n7
  n104 -->|Depends on| n17
  n104 -->|Depends on| n28
  n104 -->|Depends on| n217
  n105 -->|Serves| n350
  n106 -->|Serves| n350
  n106 -->|Part of| n31
  n106 -->|Depends on| n101
  n106 -->|Depends on| n122
  n106 -->|Depends on| n171
  n106 -->|Depends on| n121
  n106 -->|Depends on| n5
  n106 -->|Depends on| n6
  n106 -->|Depends on| n17
  n106 -->|Depends on| n28
  n106 -->|Depends on| n217
  n107 -->|Serves| n350
  n107 -->|Part of| n31
  n107 -->|Depends on| n101
  n107 -->|Depends on| n122
  n107 -->|Depends on| n171
  n107 -->|Depends on| n167
  n107 -->|Depends on| n214
  n107 -->|Depends on| n213
  n107 -->|Depends on| n187
  n107 -->|Depends on| n186
  n107 -->|Depends on| n5
  n107 -->|Depends on| n7
  n107 -->|Depends on| n6
  n107 -->|Depends on| n17
  n107 -->|Depends on| n8
  n107 -->|Depends on| n158
  n107 -->|Depends on| n3
  n107 -->|Depends on| n28
  n107 -->|Depends on| n217
  n107 -->|Depends on| n216
  n107 -->|Depends on| n188
  n107 -->|Depends on| n110
  n107 -->|Depends on| n126
  n108 -->|Serves| n343
  n108 -->|Depends on| n101
  n108 -->|Depends on| n178
  n108 -->|Depends on| n28
  n109 -->|Serves| n343
  n109 -->|Part of| n31
  n109 -->|Depends on| n86
  n109 -->|Depends on| n19
  n110 -->|Serves| n583
  n110 -->|Part of| n31
  n110 -->|Depends on| n126
  n110 -->|Depends on| n101
  n110 -->|Depends on| n91
  n110 -->|Depends on| n150
  n110 -->|Depends on| n87
  n110 -->|Depends on| n580
  n110 -->|Depends on| n582
  n110 -->|Depends on| n583
  n110 -->|Depends on| n2
  n110 -->|Depends on| n131
  n110 -->|Depends on| n579
  n110 -->|Depends on| n19
  n110 -->|Depends on| n102
  n110 -->|Depends on| n5
  n110 -->|Depends on| n7
  n110 -->|Depends on| n17
  n110 -->|Depends on| n28
  n110 -->|Depends on| n157
  n110 -->|Depends on| n217
  n111 -->|Serves| n343
  n111 -->|Part of| n31
  n111 -->|Depends on| n101
  n111 -->|Depends on| n108
  n112 -->|Serves| n350
  n112 -->|Part of| n31
  n112 -->|Depends on| n122
  n112 -->|Depends on| n101
  n112 -->|Depends on| n167
  n112 -->|Depends on| n7
  n112 -->|Depends on| n17
  n112 -->|Depends on| n28
  n112 -->|Depends on| n217
  n113 -->|Serves| n343
  n113 -->|Part of| n31
  n113 -->|Depends on| n101
  n113 -->|Depends on| n152
  n113 -->|Depends on| n178
  n113 -->|Depends on| n164
  n113 -->|Depends on| n28
  n113 -->|Depends on| n217
  n114 -->|Serves| n350
  n114 -->|Part of| n31
  n114 -->|Depends on| n101
  n114 -->|Depends on| n5
  n114 -->|Depends on| n7
  n114 -->|Depends on| n17
  n114 -->|Depends on| n247
  n114 -->|Depends on| n19
  n114 -->|Depends on| n126
  n114 -->|Depends on| n28
  n114 -->|Depends on| n217
  n115 -->|Serves| n350
  n115 -->|Part of| n31
  n115 -->|Depends on| n101
  n115 -->|Depends on| n122
  n115 -->|Depends on| n171
  n115 -->|Depends on| n5
  n115 -->|Depends on| n7
  n115 -->|Depends on| n121
  n115 -->|Depends on| n18
  n115 -->|Depends on| n184
  n115 -->|Depends on| n17
  n115 -->|Depends on| n15
  n115 -->|Depends on| n240
  n115 -->|Depends on| n28
  n115 -->|Depends on| n217
  n115 -->|Depends on| n19
  n115 -->|Depends on| n126
  n131 -->|Serves| n343
  n131 -->|Depends on| n13
  n131 -->|Depends on| n129
  n132 -->|Serves| n343
  n132 -->|Depends on| n217
  n133 -->|Implements| n135
  n133 -->|Depends on| n3
  n133 -->|Depends on| n132
  n133 -->|Depends on| n217
  n136 -->|Chooses| n133
  n136 -->|Chooses| n137
  n136 -->|Chooses| n144
  n136 -->|Chooses| n139
  n136 -->|Chooses| n141
  n136 -->|Chooses| n142
  n136 -->|Chooses| n143
  n136 -->|Chooses| n140
  n136 -->|Chooses| n138
  n136 -->|In| n12
  n136 -->|In| n30
  n137 -->|Implements| n135
  n137 -->|Depends on| n6
  n137 -->|Depends on| n5
  n137 -->|Depends on| n7
  n137 -->|Depends on| n17
  n137 -->|Depends on| n134
  n137 -->|Depends on| n132
  n137 -->|Depends on| n217
  n138 -->|Implements| n135
  n138 -->|Depends on| n6
  n138 -->|Depends on| n5
  n138 -->|Depends on| n7
  n138 -->|Depends on| n15
  n138 -->|Depends on| n122
  n138 -->|Depends on| n17
  n138 -->|Depends on| n132
  n138 -->|Depends on| n217
  n139 -->|Implements| n135
  n139 -->|Depends on| n6
  n139 -->|Depends on| n7
  n139 -->|Depends on| n21
  n139 -->|Depends on| n17
  n139 -->|Depends on| n134
  n139 -->|Depends on| n132
  n139 -->|Depends on| n217
  n140 -->|Implements| n135
  n140 -->|Depends on| n16
  n140 -->|Depends on| n19
  n140 -->|Depends on| n132
  n140 -->|Depends on| n217
  n141 -->|Implements| n135
  n141 -->|Depends on| n6
  n141 -->|Depends on| n7
  n141 -->|Depends on| n10
  n141 -->|Depends on| n17
  n141 -->|Depends on| n134
  n141 -->|Depends on| n132
  n141 -->|Depends on| n217
  n142 -->|Implements| n135
  n142 -->|Depends on| n132
  n142 -->|Depends on| n217
  n143 -->|Implements| n135
  n143 -->|Depends on| n3
  n143 -->|Depends on| n134
  n143 -->|Depends on| n132
  n143 -->|Depends on| n217
  n144 -->|Implements| n135
  n144 -->|Depends on| n6
  n144 -->|Depends on| n7
  n144 -->|Depends on| n19
  n144 -->|Depends on| n17
  n144 -->|Depends on| n134
  n144 -->|Depends on| n132
  n144 -->|Depends on| n217
  n145 -->|Chooses| n147
  n145 -->|In| n12
  n145 -->|In| n25
  n145 -->|In| n30
  n145 -->|In| n1
  n145 -->|Serves| n350
  n147 -->|Depends on| n224
  n148 -->|Serves| n350
  n148 -->|Applied by| n147
  n148 -->|Applied by| n145
  n148 -->|Applied by| n224
  n149 -->|Serves| n350
  n150 -->|Serves| n343
  n150 -->|Depends on| n126
  n150 -->|Depends on| n122
  n150 -->|Depends on| n17
  n150 -->|Depends on| n180
  n150 -->|Depends on| n18
  n150 -->|Depends on| n188
  n150 -->|Depends on| n218
  n150 -->|Depends on| n121
  n151 -->|Serves| n343
  n151 -->|Depends on| n117
  n151 -->|Depends on| n170
  n151 -->|Depends on| n173
  n151 -->|Depends on| n18
  n151 -->|Depends on| n122
  n151 -->|Depends on| n229
  n151 -->|Depends on| n174
  n152 -->|Serves| n343
  n152 -->|Depends on| n122
  n152 -->|Depends on| n348
  n152 -->|Depends on| n153
  n152 -->|Depends on| n173
  n152 -->|Depends on| n170
  n152 -->|Depends on| n13
  n152 -->|Depends on| n5
  n152 -->|Depends on| n17
  n152 -->|Depends on| n175
  n152 -->|Depends on| n171
  n152 -->|Depends on| n161
  n152 -->|Depends on| n180
  n152 -->|Depends on| n188
  n152 -->|Depends on| n18
  n152 -->|Depends on| n218
  n152 -->|Depends on| n159
  n152 -->|Depends on| n26
  n152 -->|Depends on| n157
  n152 -->|Depends on| n10
  n152 -->|Depends on| n121
  n152 -->|Depends on| n162
  n153 -->|Serves| n343
  n154 -->|Serves| n343
  n154 -->|Depends on| n126
  n154 -->|Depends on| n3
  n154 -->|Depends on| n19
  n154 -->|Depends on| n226
  n155 -->|Serves| n343
  n155 -->|Depends on| n126
  n155 -->|Depends on| n122
  n155 -->|Depends on| n28
  n155 -->|Depends on| n3
  n155 -->|Depends on| n179
  n155 -->|Depends on| n17
  n155 -->|Depends on| n171
  n155 -->|Depends on| n154
  n155 -->|Depends on| n251
  n155 -->|Depends on| n224
  n155 -->|Depends on| n220
  n157 -->|Serves| n343
  n157 -->|Depends on| n122
  n157 -->|Depends on| n183
  n157 -->|Depends on| n171
  n157 -->|Depends on| n5
  n157 -->|Depends on| n17
  n157 -->|Depends on| n8
  n157 -->|Depends on| n158
  n159 -->|Serves| n343
  n160 -->|Serves| n343
  n161 -->|Serves| n343
  n161 -->|Depends on| n18
  n161 -->|Depends on| n218
  n161 -->|Depends on| n170
  n161 -->|Depends on| n173
  n161 -->|Depends on| n146
  n161 -->|Depends on| n160
  n161 -->|Depends on| n351
  n161 -->|Depends on| n122
  n161 -->|Depends on| n247
  n161 -->|Depends on| n149
  n161 -->|Depends on| n159
  n162 -->|Serves| n343
  n162 -->|Depends on| n348
  n162 -->|Depends on| n218
  n164 -->|Serves| n343
  n164 -->|Depends on| n9
  n164 -->|Depends on| n188
  n164 -->|Depends on| n123
  n164 -->|Depends on| n122
  n164 -->|Depends on| n345
  n164 -->|Depends on| n342
  n164 -->|Depends on| n160
  n164 -->|Depends on| n346
  n164 -->|Depends on| n347
  n164 -->|Depends on| n173
  n164 -->|Depends on| n5
  n164 -->|Depends on| n17
  n164 -->|Depends on| n171
  n164 -->|Depends on| n161
  n164 -->|Depends on| n18
  n164 -->|Depends on| n121
  n164 -->|Depends on| n225
  n164 -->|Depends on| n196
  n164 -->|Depends on| n190
  n164 -->|Depends on| n192
  n164 -->|Depends on| n200
  n164 -->|Depends on| n209
  n164 -->|Depends on| n206
  n164 -->|Depends on| n204
  n164 -->|Depends on| n194
  n165 -->|Serves| n208
  n165 -->|Applied by| n164
  n165 -->|Applied by| n178
  n166 -->|Serves| n350
  n166 -->|Depends on| n122
  n166 -->|Depends on| n173
  n166 -->|Depends on| n5
  n166 -->|Depends on| n17
  n166 -->|Depends on| n18
  n166 -->|Depends on| n226
  n167 -->|Serves| n350
  n167 -->|Depends on| n170
  n167 -->|Depends on| n18
  n167 -->|Depends on| n226
  n169 -->|Serves| n343
  n169 -->|Depends on| n122
  n169 -->|Depends on| n341
  n169 -->|Depends on| n168
  n169 -->|Depends on| n3
  n169 -->|Depends on| n167
  n169 -->|Depends on| n178
  n169 -->|Depends on| n224
  n170 -->|Serves| n343
  n170 -->|Depends on| n587
  n171 -->|Serves| n343
  n171 -->|Depends on| n122
  n171 -->|Depends on| n5
  n171 -->|Depends on| n17
  n171 -->|Depends on| n184
  n171 -->|Depends on| n18
  n171 -->|Depends on| n121
  n172 -->|Serves| n343
  n172 -->|Implements| n10
  n172 -->|Depends on| n5
  n172 -->|Depends on| n17
  n172 -->|Depends on| n8
  n172 -->|Depends on| n163
  n172 -->|Depends on| n24
  n173 -->|Serves| n343
  n173 -->|Depends on| n211
  n174 -->|Serves| n343
  n174 -->|Depends on| n217
  n175 -->|Serves| n343
  n175 -->|Depends on| n173
  n175 -->|Depends on| n177
  n175 -->|Depends on| n32
  n175 -->|Depends on| n9
  n175 -->|Depends on| n24
  n175 -->|Depends on| n8
  n175 -->|Depends on| n17
  n175 -->|Depends on| n170
  n175 -->|Depends on| n118
  n175 -->|Depends on| n218
  n175 -->|Depends on| n123
  n175 -->|Depends on| n18
  n176 -->|Serves| n350
  n176 -->|Applied by| n161
  n176 -->|Applied by| n178
  n178 -->|Serves| n343
  n178 -->|Depends on| n188
  n178 -->|Depends on| n117
  n178 -->|Depends on| n128
  n178 -->|Depends on| n122
  n178 -->|Depends on| n13
  n178 -->|Depends on| n5
  n178 -->|Depends on| n17
  n178 -->|Depends on| n18
  n178 -->|Depends on| n171
  n178 -->|Depends on| n226
  n178 -->|Depends on| n229
  n178 -->|Depends on| n198
  n178 -->|Depends on| n190
  n178 -->|Depends on| n206
  n178 -->|Depends on| n202
  n179 -->|Serves| n343
  n179 -->|Depends on| n5
  n179 -->|Depends on| n17
  n179 -->|Depends on| n122
  n179 -->|Depends on| n171
  n179 -->|Depends on| n156
  n180 -->|Serves| n343
  n180 -->|Depends on| n125
  n180 -->|Depends on| n122
  n180 -->|Depends on| n17
  n180 -->|Depends on| n18
  n180 -->|Depends on| n188
  n180 -->|Depends on| n218
  n181 -->|Refines| n343
  n182 -->|Accepts| n181
  n186 -->|Serves| n343
  n186 -->|Depends on| n187
  n188 -->|Serves| n343
  n188 -->|Depends on| n596
  n188 -->|Depends on| n588
  n188 -->|Depends on| n607
  n188 -->|Depends on| n603
  n188 -->|Depends on| n604
  n188 -->|Depends on| n605
  n188 -->|Depends on| n13
  n188 -->|Depends on| n5
  n188 -->|Depends on| n17
  n188 -->|Depends on| n221
  n189 -->|Serves| n343
  n189 -->|Applied by| n188
  n190 -->|Refines| n208
  n191 -->|Accepts| n190
  n192 -->|Refines| n208
  n193 -->|Accepts| n192
  n194 -->|Refines| n208
  n195 -->|Accepts| n194
  n196 -->|Refines| n208
  n197 -->|Accepts| n196
  n198 -->|Refines| n208
  n199 -->|Accepts| n198
  n200 -->|Refines| n208
  n201 -->|Accepts| n200
  n202 -->|Refines| n208
  n203 -->|Accepts| n202
  n204 -->|Refines| n206
  n204 -->|Depends on| n206
  n205 -->|Accepts| n204
  n206 -->|Refines| n208
  n207 -->|Accepts| n206
  n209 -->|Refines| n208
  n210 -->|Accepts| n209
  n211 -->|Refines| n352
  n212 -->|Accepts| n211
  n214 -->|Refines| n352
  n215 -->|Accepts| n214
  n216 -->|Written in| n224
  n216 -->|Depends on| n224
  n217 -->|Written in| n224
  n217 -->|Depends on| n224
  n218 -->|Written in| n224
  n218 -->|Depends on| n224
  n219 -->|Serves| n350
  n219 -->|Applied by| n218
  n219 -->|Applied by| n229
  n219 -->|Applied by| n220
  n219 -->|Applied by| n217
  n219 -->|Applied by| n228
  n219 -->|Applied by| n216
  n220 -->|Written in| n224
  n220 -->|Depends on| n224
  n221 -->|Written in| n224
  n222 -->|Written in| n224
  n223 -->|Written in| n224
  n225 -->|Written in| n224
  n226 -->|Written in| n224
  n227 -->|Written in| n224
  n228 -->|Written in| n224
  n228 -->|Depends on| n224
  n229 -->|Written in| n224
  n229 -->|Depends on| n224
  n230 -->|Written in| n224
  n231 -->|Serves| n350
  n233 -->|Serves| n350
  n235 -->|Serves| n350
  n238 -->|Serves| n350
  n240 -->|Serves| n350
  n242 -->|Serves| n350
  n243 -->|Serves| n350
  n247 -->|Serves| n350
  n250 -->|In| n12
  n250 -->|In| n30
  n250 -->|Serves| n344
  n251 -->|Serves| n343
  n251 -->|Depends on| n249
  n251 -->|Depends on| n23
  n251 -->|Depends on| n2
  n252 -->|Serves| n343
  n252 -->|Applied by| n251
  n252 -->|Applied by| n250
  n253 -->|Chooses| n266
  n253 -->|In| n12
  n253 -->|In| n30
  n253 -->|Serves| n344
  n254 -->|Chooses| n289
  n254 -->|In| n12
  n254 -->|In| n30
  n254 -->|Serves| n344
  n255 -->|Implements| n5
  n256 -->|Implements| n6
  n257 -->|Implements| n7
  n259 -->|Chooses| n300
  n259 -->|Chooses| n288
  n259 -->|In| n12
  n259 -->|In| n30
  n259 -->|Serves| n344
  n260 -->|Implements| n2
  n260 -->|Uses| n234
  n261 -->|Chooses| n260
  n261 -->|In| n12
  n261 -->|In| n30
  n261 -->|Serves| n344
  n262 -->|Implements| n19
  n262 -->|Implements| n21
  n262 -->|Implements| n20
  n262 -->|Depends on| n263
  n262 -->|Depends on| n17
  n262 -->|Depends on| n126
  n262 -->|Depends on| n227
  n264 -->|Chooses| n271
  n264 -->|Chooses| n282
  n264 -->|In| n30
  n264 -->|Serves| n344
  n265 -->|Chooses| n273
  n265 -->|Chooses| n296
  n265 -->|Chooses| n283
  n265 -->|Chooses| n262
  n265 -->|In| n30
  n265 -->|Serves| n344
  n266 -->|Implements| n0
  n266 -->|Depends on| n5
  n266 -->|Depends on| n7
  n268 -->|Depends on| n6
  n268 -->|Depends on| n7
  n268 -->|Depends on| n5
  n268 -->|Depends on| n17
  n269 -->|Depends on| n6
  n269 -->|Depends on| n7
  n269 -->|Depends on| n5
  n269 -->|Depends on| n17
  n269 -->|Depends on| n270
  n269 -->|Depends on| n122
  n271 -->|Implements| n5
  n271 -->|Implements| n7
  n271 -->|Implements| n6
  n271 -->|Implements| n33
  n271 -->|Depends on| n17
  n271 -->|Depends on| n272
  n271 -->|Depends on| n227
  n273 -->|Implements| n28
  n273 -->|Implements| n29
  n273 -->|Depends on| n267
  n273 -->|Depends on| n227
  n274 -->|Implements| n4
  n274 -->|Depends on| n28
  n274 -->|Depends on| n126
  n274 -->|Depends on| n120
  n274 -->|Depends on| n227
  n275 -->|Implements| n8
  n276 -->|Chooses| n255
  n276 -->|Chooses| n257
  n276 -->|Chooses| n256
  n276 -->|Chooses| n279
  n276 -->|Chooses| n280
  n276 -->|Chooses| n281
  n276 -->|Chooses| n297
  n276 -->|Chooses| n285
  n276 -->|Chooses| n284
  n276 -->|In| n12
  n276 -->|Serves| n344
  n277 -->|Implements| n17
  n278 -->|Chooses| n277
  n278 -->|Chooses| n275
  n278 -->|Chooses| n274
  n278 -->|Chooses| n290
  n278 -->|In| n12
  n278 -->|In| n30
  n278 -->|Serves| n344
  n279 -->|Implements| n19
  n279 -->|Depends on| n304
  n279 -->|Depends on| n127
  n280 -->|Implements| n21
  n280 -->|Depends on| n304
  n281 -->|Implements| n28
  n281 -->|Depends on| n227
  n282 -->|Implements| n15
  n282 -->|Depends on| n7
  n282 -->|Depends on| n17
  n282 -->|Depends on| n122
  n282 -->|Depends on| n240
  n283 -->|Implements| n16
  n284 -->|Implements| n15
  n285 -->|Implements| n16
  n286 -->|Depends on| n268
  n286 -->|Depends on| n269
  n287 -->|Chooses| n286
  n287 -->|In| n12
  n287 -->|In| n30
  n287 -->|Serves| n344
  n288 -->|Implements| n23
  n288 -->|Depends on| n258
  n288 -->|Depends on| n122
  n288 -->|Depends on| n183
  n289 -->|Implements| n32
  n289 -->|Uses| n246
  n289 -->|Uses| n239
  n290 -->|Implements| n9
  n291 -->|Chooses| n172
  n291 -->|In| n12
  n291 -->|In| n30
  n291 -->|Serves| n344
  n292 -->|Implements| n24
  n293 -->|Chooses| n292
  n293 -->|In| n30
  n293 -->|Serves| n344
  n294 -->|Chooses| n295
  n294 -->|In| n12
  n294 -->|Serves| n344
  n295 -->|Implements| n24
  n295 -->|Depends on| n122
  n295 -->|Depends on| n258
  n295 -->|Depends on| n157
  n295 -->|Depends on| n163
  n296 -->|Implements| n3
  n296 -->|Depends on| n298
  n296 -->|Depends on| n299
  n297 -->|Implements| n3
  n297 -->|Depends on| n127
  n300 -->|Implements| n18
  n300 -->|Depends on| n258
  n301 -->|Chooses| n305
  n301 -->|In| n12
  n301 -->|In| n30
  n301 -->|Serves| n344
  n302 -->|Implements| n13
  n302 -->|Uses| n244
  n302 -->|Depends on| n18
  n302 -->|Depends on| n121
  n303 -->|Chooses| n302
  n303 -->|In| n12
  n303 -->|In| n30
  n303 -->|Serves| n344
  n305 -->|Implements| n27
  n305 -->|Uses| n248
  n305 -->|Uses| n245
  n305 -->|Uses| n237
  n305 -->|Uses| n232
  n305 -->|Depends on| n227
  n306 -->|Serves| n343
  n306 -->|Applied by| n152
  n306 -->|Applied by| n99
  n307 -->|Serves| n350
  n307 -->|Applied by| n253
  n308 -->|Serves| n350
  n308 -->|Applied by| n152
  n308 -->|Applied by| n164
  n309 -->|Serves| n352
  n309 -->|Applied by| n530
  n309 -->|Applied by| n531
  n310 -->|Serves| n350
  n310 -->|Applied by| n159
  n310 -->|Applied by| n161
  n311 -->|Serves| n343
  n311 -->|Applied by| n91
  n311 -->|Applied by| n130
  n312 -->|Serves| n343
  n312 -->|Applied by| n31
  n312 -->|Applied by| n22
  n312 -->|Applied by| n14
  n312 -->|Applied by| n11
  n313 -->|Serves| n352
  n313 -->|Applied by| n531
  n313 -->|Applied by| n595
  n314 -->|Serves| n350
  n314 -->|Applied by| n152
  n314 -->|Applied by| n596
  n315 -->|Serves| n343
  n315 -->|Applied by| n581
  n316 -->|Serves| n343
  n316 -->|Applied by| n83
  n316 -->|Applied by| n181
  n316 -->|Applied by| n503
  n316 -->|Applied by| n509
  n317 -->|Serves| n343
  n317 -->|Applied by| n175
  n317 -->|Applied by| n32
  n317 -->|Applied by| n118
  n318 -->|Serves| n343
  n318 -->|Applied by| n152
  n318 -->|Applied by| n89
  n319 -->|Serves| n350
  n319 -->|Applied by| n166
  n319 -->|Applied by| n103
  n320 -->|Serves| n350
  n320 -->|Applied by| n152
  n320 -->|Applied by| n151
  n320 -->|Applied by| n169
  n320 -->|Applied by| n175
  n320 -->|Applied by| n164
  n321 -->|Serves| n352
  n321 -->|Applied by| n171
  n321 -->|Applied by| n152
  n321 -->|Applied by| n151
  n321 -->|Applied by| n173
  n321 -->|Applied by| n211
  n321 -->|Applied by| n83
  n322 -->|Serves| n352
  n322 -->|Applied by| n171
  n322 -->|Applied by| n164
  n322 -->|Applied by| n115
  n322 -->|Applied by| n107
  n322 -->|Applied by| n214
  n322 -->|Applied by| n213
  n323 -->|Serves| n343
  n323 -->|Applied by| n136
  n323 -->|Applied by| n577
  n324 -->|Serves| n350
  n324 -->|Applied by| n588
  n324 -->|Applied by| n188
  n324 -->|Applied by| n152
  n324 -->|Applied by| n11
  n324 -->|Applied by| n14
  n325 -->|Serves| n343
  n325 -->|Applied by| n164
  n325 -->|Applied by| n152
  n325 -->|Applied by| n171
  n326 -->|Serves| n350
  n326 -->|Applied by| n152
  n326 -->|Applied by| n596
  n327 -->|Serves| n350
  n327 -->|Applied by| n89
  n327 -->|Applied by| n112
  n327 -->|Applied by| n167
  n327 -->|Applied by| n150
  n328 -->|Serves| n343
  n328 -->|Applied by| n151
  n328 -->|Applied by| n161
  n328 -->|Applied by| n178
  n328 -->|Applied by| n22
  n329 -->|Serves| n352
  n329 -->|Applied by| n171
  n329 -->|Applied by| n115
  n329 -->|Applied by| n286
  n329 -->|Applied by| n287
  n329 -->|Applied by| n83
  n329 -->|Applied by| n164
  n329 -->|Applied by| n99
  n330 -->|Serves| n343
  n330 -->|Applied by| n264
  n330 -->|Applied by| n569
  n330 -->|Applied by| n557
  n330 -->|Applied by| n517
  n331 -->|Serves| n343
  n331 -->|Applied by| n18
  n331 -->|Applied by| n123
  n331 -->|Applied by| n119
  n331 -->|Applied by| n164
  n332 -->|Serves| n343
  n332 -->|Applied by| n291
  n332 -->|Applied by| n294
  n332 -->|Applied by| n293
  n333 -->|Serves| n352
  n333 -->|Applied by| n570
  n333 -->|Applied by| n567
  n333 -->|Applied by| n526
  n333 -->|Applied by| n525
  n334 -->|Serves| n343
  n334 -->|Applied by| n110
  n334 -->|Applied by| n104
  n334 -->|Applied by| n580
  n334 -->|Applied by| n585
  n334 -->|Applied by| n583
  n334 -->|Applied by| n549
  n334 -->|Applied by| n528
  n335 -->|Serves| n344
  n335 -->|Applied by| n278
  n335 -->|Applied by| n276
  n335 -->|Applied by| n265
  n335 -->|Applied by| n261
  n335 -->|Applied by| n301
  n335 -->|Applied by| n303
  n335 -->|Applied by| n254
  n335 -->|Applied by| n259
  n335 -->|Applied by| n492
  n335 -->|Applied by| n493
  n335 -->|Applied by| n499
  n335 -->|Applied by| n498
  n335 -->|Applied by| n496
  n335 -->|Applied by| n495
  n336 -->|Serves| n343
  n336 -->|Applied by| n83
  n336 -->|Applied by| n181
  n336 -->|Applied by| n504
  n336 -->|Applied by| n503
  n336 -->|Applied by| n514
  n337 -->|Serves| n343
  n337 -->|Applied by| n152
  n337 -->|Applied by| n180
  n338 -->|Serves| n343
  n338 -->|Applied by| n164
  n338 -->|Applied by| n514
  n339 -->|Serves| n343
  n339 -->|Applied by| n164
  n339 -->|Applied by| n178
  n339 -->|Applied by| n171
  n340 -->|Serves| n350
  n340 -->|Applied by| n596
  n340 -->|Applied by| n588
  n340 -->|Applied by| n218
  n340 -->|Applied by| n221
  n340 -->|Applied by| n225
  n340 -->|Applied by| n229
  n340 -->|Applied by| n226
  n340 -->|Applied by| n220
  n340 -->|Applied by| n217
  n340 -->|Applied by| n216
  n340 -->|Applied by| n227
  n340 -->|Applied by| n228
  n348 -->|Refines| n343
  n349 -->|Accepts| n348
  n353 -->|Releases| n31
  n354 -->|Releases| n31
  n354 -->|Assembled by| n480
  n355 -->|Releases| n31
  n355 -->|Assembled by| n490
  n356 -->|Releases| n31
  n356 -->|Assembled by| n355
  n357 -->|Releases| n31
  n357 -->|Assembled by| n356
  n358 -->|Releases| n31
  n358 -->|Assembled by| n357
  n359 -->|Releases| n31
  n359 -->|Assembled by| n358
  n360 -->|Releases| n31
  n360 -->|Assembled by| n359
  n361 -->|Releases| n31
  n361 -->|Assembled by| n360
  n362 -->|Releases| n31
  n362 -->|Assembled by| n361
  n363 -->|Releases| n31
  n363 -->|Assembled by| n362
  n364 -->|Releases| n31
  n364 -->|Assembled by| n363
  n365 -->|Releases| n31
  n365 -->|Assembled by| n354
  n366 -->|Releases| n31
  n366 -->|Assembled by| n364
  n367 -->|Releases| n31
  n367 -->|Assembled by| n366
  n368 -->|Releases| n31
  n368 -->|Assembled by| n367
  n369 -->|Releases| n31
  n369 -->|Assembled by| n368
  n370 -->|Releases| n31
  n370 -->|Assembled by| n369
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
  n376 -->|Assembled by| n365
  n377 -->|Releases| n31
  n377 -->|Assembled by| n375
  n378 -->|Releases| n31
  n378 -->|Assembled by| n377
  n379 -->|Releases| n31
  n379 -->|Assembled by| n378
  n380 -->|Releases| n31
  n380 -->|Assembled by| n379
  n381 -->|Releases| n31
  n381 -->|Assembled by| n380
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
  n387 -->|Assembled by| n376
  n388 -->|Releases| n31
  n388 -->|Assembled by| n386
  n389 -->|Releases| n31
  n389 -->|Assembled by| n388
  n390 -->|Releases| n31
  n390 -->|Assembled by| n389
  n391 -->|Releases| n31
  n391 -->|Assembled by| n390
  n392 -->|Releases| n31
  n392 -->|Assembled by| n391
  n393 -->|Releases| n31
  n393 -->|Assembled by| n392
  n394 -->|Releases| n31
  n394 -->|Assembled by| n393
  n395 -->|Releases| n31
  n395 -->|Assembled by| n394
  n396 -->|Releases| n31
  n396 -->|Assembled by| n395
  n397 -->|Releases| n31
  n397 -->|Assembled by| n387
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
  n403 -->|Assembled by| n353
  n404 -->|Releases| n31
  n404 -->|Assembled by| n402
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
  n413 -->|Assembled by| n412
  n414 -->|Releases| n31
  n414 -->|Assembled by| n403
  n415 -->|Releases| n31
  n415 -->|Assembled by| n413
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
  n424 -->|Assembled by| n423
  n425 -->|Releases| n31
  n425 -->|Assembled by| n414
  n426 -->|Releases| n31
  n426 -->|Assembled by| n424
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
  n432 -->|Assembled by| n431
  n433 -->|Releases| n31
  n433 -->|Assembled by| n432
  n434 -->|Releases| n31
  n434 -->|Assembled by| n433
  n435 -->|Releases| n31
  n435 -->|Assembled by| n434
  n436 -->|Releases| n31
  n436 -->|Assembled by| n425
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
  n491 -->|In| n12
  n491 -->|In| n30
  n491 -->|Serves| n344
  n492 -->|In| n12
  n492 -->|In| n30
  n492 -->|Serves| n344
  n493 -->|In| n12
  n493 -->|In| n30
  n493 -->|Serves| n344
  n494 -->|Serves| n343
  n494 -->|Applied by| n22
  n495 -->|In| n12
  n495 -->|In| n30
  n495 -->|Serves| n344
  n496 -->|In| n12
  n496 -->|In| n30
  n496 -->|Serves| n344
  n497 -->|Serves| n344
  n497 -->|Applied by| n492
  n497 -->|Applied by| n493
  n497 -->|Applied by| n499
  n497 -->|Applied by| n498
  n497 -->|Applied by| n496
  n497 -->|Applied by| n495
  n497 -->|Applied by| n491
  n498 -->|In| n12
  n498 -->|In| n30
  n498 -->|Serves| n344
  n499 -->|In| n12
  n499 -->|In| n30
  n499 -->|Serves| n344
  n500 -->|Verifies| n511
  n500 -->|Verifies| n518
  n500 -->|In| n30
  n500 -->|Depends on| n516
  n500 -->|Depends on| n510
  n500 -->|Depends on| n228
  n501 -->|Verifies| n152
  n501 -->|Verifies| n180
  n501 -->|Verifies| n150
  n501 -->|Verifies| n607
  n501 -->|In| n30
  n501 -->|Depends on| n152
  n501 -->|Depends on| n19
  n501 -->|Depends on| n150
  n501 -->|Depends on| n119
  n501 -->|Depends on| n502
  n501 -->|Depends on| n228
  n503 -->|Verifies| n89
  n503 -->|Verifies| n101
  n503 -->|Verifies| n151
  n503 -->|Verifies| n178
  n503 -->|Verifies| n167
  n503 -->|Verifies| n166
  n503 -->|Verifies| n271
  n503 -->|Verifies| n273
  n503 -->|Verifies| n296
  n503 -->|In| n30
  n503 -->|Depends on| n89
  n503 -->|Depends on| n509
  n503 -->|Depends on| n33
  n503 -->|Depends on| n29
  n503 -->|Depends on| n122
  n503 -->|Depends on| n5
  n503 -->|Depends on| n17
  n503 -->|Depends on| n19
  n503 -->|Depends on| n126
  n503 -->|Depends on| n217
  n503 -->|Depends on| n228
  n504 -->|Verifies| n152
  n504 -->|Verifies| n171
  n504 -->|Verifies| n175
  n504 -->|Verifies| n180
  n504 -->|Verifies| n161
  n504 -->|Verifies| n289
  n504 -->|Verifies| n302
  n504 -->|Verifies| n300
  n504 -->|Verifies| n271
  n504 -->|Verifies| n277
  n504 -->|Verifies| n262
  n504 -->|Verifies| n290
  n504 -->|In| n30
  n504 -->|Depends on| n152
  n504 -->|Depends on| n19
  n504 -->|Depends on| n3
  n504 -->|Depends on| n508
  n504 -->|Depends on| n228
  n505 -->|Verifies| n149
  n505 -->|Verifies| n247
  n505 -->|Verifies| n147
  n505 -->|In| n30
  n505 -->|Depends on| n149
  n505 -->|Depends on| n224
  n505 -->|Depends on| n247
  n505 -->|Depends on| n506
  n505 -->|Depends on| n228
  n507 -->|Verifies| n153
  n507 -->|Verifies| n160
  n507 -->|Verifies| n159
  n507 -->|Verifies| n173
  n507 -->|Verifies| n170
  n507 -->|In| n30
  n507 -->|Depends on| n153
  n507 -->|Depends on| n160
  n507 -->|Depends on| n159
  n507 -->|Depends on| n173
  n507 -->|Depends on| n170
  n507 -->|Depends on| n515
  n507 -->|Depends on| n228
  n511 -->|Implements| n516
  n511 -->|Depends on| n510
  n513 -->|Verifies| n162
  n513 -->|In| n30
  n513 -->|Depends on| n162
  n513 -->|Depends on| n512
  n513 -->|Depends on| n228
  n514 -->|Verifies| n164
  n514 -->|In| n30
  n514 -->|Depends on| n164
  n514 -->|Depends on| n152
  n514 -->|Depends on| n19
  n514 -->|Depends on| n3
  n514 -->|Depends on| n228
  n517 -->|Chooses| n518
  n517 -->|Chooses| n511
  n517 -->|In| n30
  n518 -->|Implements| n516
  n518 -->|Depends on| n510
  n519 -->|Serves| n343
  n519 -->|Part of| n576
  n519 -->|Depends on| n19
  n519 -->|Depends on| n122
  n519 -->|Depends on| n126
  n519 -->|Depends on| n542
  n519 -->|Depends on| n533
  n519 -->|Depends on| n606
  n519 -->|Depends on| n571
  n520 -->|Verifies| n519
  n520 -->|In| n30
  n520 -->|Depends on| n519
  n520 -->|Depends on| n20
  n520 -->|Depends on| n126
  n520 -->|Depends on| n542
  n520 -->|Depends on| n521
  n520 -->|Depends on| n606
  n520 -->|Depends on| n228
  n522 -->|Serves| n343
  n522 -->|Part of| n576
  n522 -->|Depends on| n575
  n522 -->|Depends on| n546
  n522 -->|Depends on| n571
  n523 -->|Serves| n343
  n524 -->|Serves| n343
  n525 -->|In| n25
  n526 -->|In| n12
  n527 -->|Serves| n343
  n528 -->|Checks| n533
  n528 -->|Run by| n113
  n528 -->|Signed by| n547
  n529 -->|Checks| n533
  n529 -->|Run by| n93
  n529 -->|Signed by| n547
  n529 -->|Verifies| n255
  n529 -->|Verifies| n257
  n529 -->|Verifies| n256
  n529 -->|Verifies| n279
  n529 -->|Verifies| n280
  n529 -->|Verifies| n281
  n529 -->|Verifies| n297
  n529 -->|Verifies| n285
  n529 -->|Verifies| n284
  n529 -->|Verifies| n295
  n530 -->|Chooses| n556
  n530 -->|Chooses| n555
  n530 -->|In| n12
  n530 -->|In| n25
  n530 -->|Serves| n343
  n531 -->|In| n12
  n531 -->|Serves| n343
  n532 -->|Serves| n343
  n533 -->|Produced by| n31
  n534 -->|Serves| n343
  n535 -->|Serves| n343
  n536 -->|Its obligations| n535
  n536 -->|Its obligations| n544
  n536 -->|Its obligations| n523
  n536 -->|Its obligations| n527
  n536 -->|Its obligations| n524
  n536 -->|Its obligations| n534
  n536 -->|Its obligations| n532
  n537 -->|Produced by| n97
  n539 -->|Checks| n537
  n539 -->|Run by| n551
  n539 -->|Signed by| n547
  n541 -->|Serves| n343
  n543 -->|Ships| n574
  n543 -->|Requires| n545
  n543 -->|Requires| n559
  n543 -->|Programs assembled for| n12
  n543 -->|Follows the policy| n548
  n544 -->|Serves| n343
  n545 -->|Signed by| n547
  n545 -->|Verifies| n554
  n548 -->|Its obligations| n535
  n548 -->|Its obligations| n524
  n549 -->|Ships| n533
  n549 -->|Ships| n558
  n549 -->|Ships| n537
  n549 -->|Deployed by| n83
  n549 -->|Programs assembled for| n12
  n549 -->|Follows the policy| n536
  n550 -->|Verifies| n551
  n550 -->|Verifies| n541
  n550 -->|In| n30
  n550 -->|Depends on| n551
  n550 -->|Depends on| n537
  n550 -->|Depends on| n541
  n550 -->|Depends on| n571
  n550 -->|Depends on| n540
  n550 -->|Depends on| n228
  n551 -->|Serves| n343
  n551 -->|Part of| n576
  n551 -->|Depends on| n537
  n551 -->|Depends on| n224
  n551 -->|Depends on| n541
  n551 -->|Depends on| n538
  n551 -->|Depends on| n571
  n552 -->|Verifies| n556
  n552 -->|Verifies| n555
  n552 -->|In| n30
  n552 -->|Depends on| n575
  n552 -->|Depends on| n546
  n552 -->|Depends on| n563
  n552 -->|Depends on| n122
  n552 -->|Depends on| n126
  n552 -->|Depends on| n298
  n552 -->|Depends on| n560
  n552 -->|Depends on| n228
  n554 -->|Depends on| n553
  n555 -->|Serves| n343
  n555 -->|Depends on| n122
  n555 -->|Depends on| n124
  n555 -->|Depends on| n126
  n555 -->|Depends on| n127
  n555 -->|Depends on| n298
  n555 -->|Depends on| n563
  n556 -->|Serves| n343
  n556 -->|Depends on| n575
  n556 -->|Depends on| n546
  n556 -->|Depends on| n560
  n556 -->|Depends on| n122
  n556 -->|Depends on| n563
  n557 -->|Chooses| n556
  n557 -->|Chooses| n555
  n557 -->|In| n30
  n558 -->|Assembled for| n1
  n559 -->|Signed by| n547
  n561 -->|Runs elsewhere| n543
  n561 -->|Its writer's settings| n560
  n562 -->|Serves| n343
  n562 -->|Part of| n576
  n562 -->|Depends on| n575
  n562 -->|Depends on| n546
  n562 -->|Depends on| n571
  n564 -->|Run by| n562
  n564 -->|Signed by| n547
  n566 -->|Requires| n564
  n566 -->|Deployed by| n522
  n566 -->|Programs assembled for| n12
  n566 -->|Follows the policy| n572
  n567 -->|In| n12
  n567 -->|In| n25
  n568 -->|Ships| n561
  n569 -->|In| n30
  n570 -->|In| n12
  n570 -->|In| n25
  n571 -->|Written in| n224
  n572 -->|Its obligations| n535
  n572 -->|Its obligations| n524
  n572 -->|Its obligations| n532
  n573 -->|Verifies| n562
  n573 -->|Verifies| n522
  n573 -->|In| n30
  n573 -->|Depends on| n562
  n573 -->|Depends on| n522
  n573 -->|Depends on| n575
  n573 -->|Depends on| n546
  n573 -->|Depends on| n565
  n573 -->|Depends on| n571
  n573 -->|Depends on| n228
  n576 -->|Deployed in| n12
  n577 -->|Chooses| n554
  n577 -->|In| n12
  n577 -->|In| n25
  n578 -->|Implements| n26
  n578 -->|Depends on| n8
  n580 -->|Serves| n343
  n580 -->|Depends on| n122
  n580 -->|Depends on| n585
  n580 -->|Depends on| n5
  n580 -->|Depends on| n17
  n580 -->|Depends on| n8
  n580 -->|Depends on| n159
  n580 -->|Depends on| n26
  n581 -->|Chooses| n578
  n581 -->|In| n12
  n581 -->|In| n30
  n581 -->|Serves| n343
  n582 -->|Serves| n343
  n582 -->|Depends on| n126
  n582 -->|Depends on| n171
  n582 -->|Depends on| n122
  n582 -->|Depends on| n184
  n582 -->|Depends on| n5
  n582 -->|Depends on| n17
  n583 -->|Refines| n343
  n584 -->|Accepts| n583
  n588 -->|Serves| n343
  n588 -->|Depends on| n123
  n588 -->|Depends on| n221
  n592 -->|Written in| n224
  n593 -->|Serves| n343
  n593 -->|Applied by| n596
  n593 -->|Applied by| n27
  n594 -->|Serves| n343
  n594 -->|Applied by| n596
  n594 -->|Applied by| n588
  n594 -->|Applied by| n27
  n595 -->|In| n12
  n595 -->|In| n30
  n595 -->|Serves| n343
  n596 -->|Serves| n343
  n596 -->|Serves| n350
  n596 -->|Depends on| n27
  n596 -->|Depends on| n589
  n596 -->|Depends on| n592
  n596 -->|Depends on| n590
  n596 -->|Depends on| n591
  n596 -->|Depends on| n586
  n596 -->|Depends on| n5
  n596 -->|Depends on| n9
  n596 -->|Depends on| n24
  n596 -->|Depends on| n122
  n596 -->|Depends on| n17
  n596 -->|Depends on| n8
  n597 -->|Defined by| n600
  n597 -->|Read in| n603
  n597 -->|Depends on| n600
  n598 -->|Defined by| n600
  n598 -->|Read in| n603
  n598 -->|Depends on| n600
  n599 -->|Defined by| n600
  n599 -->|Read in| n603
  n599 -->|Depends on| n600
  n599 -->|Depends on| n603
  n601 -->|Defined by| n600
  n601 -->|Read in| n603
  n601 -->|Depends on| n600
  n601 -->|Depends on| n599
  n602 -->|Defined by| n600
  n602 -->|Read in| n603
  n602 -->|Depends on| n600
  n602 -->|Depends on| n604
  n602 -->|Depends on| n599
  n603 -->|Defined by| n600
  n603 -->|Read by| n596
  n603 -->|Uses| n236
  n605 -->|Serves| n343
  n605 -->|Depends on| n600
  n605 -->|Depends on| n604
  n605 -->|Depends on| n122
  n605 -->|Depends on| n598
  n605 -->|Depends on| n599
  n605 -->|Depends on| n601
  n605 -->|Depends on| n597
  n605 -->|Depends on| n602
  n605 -->|Depends on| n17
  n605 -->|Depends on| n18
  n605 -->|Depends on| n221
  n607 -->|Serves| n343
  n607 -->|Depends on| n119
  n607 -->|Depends on| n606
  n607 -->|Depends on| n125
  n607 -->|Depends on| n127
  n607 -->|Depends on| n17
  n607 -->|Depends on| n18
  n607 -->|Depends on| n221
  n22 -.->|Depends on| n18
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
