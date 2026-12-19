# Layers

*The graph in force on 19 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph approvals["Trame · Approvals"]
    n0["Approval of the example's shape, which plays signing in<br/><small>Approval</small>"]:::neutral
    n1["Approval of the example's entry point guarded by an agent's limit<br/><small>Approval</small>"]:::neutral
    n2["Approval of libs/access's check required on each pull request<br/><small>Approval</small>"]:::neutral
    n3["Approval of libs/signatures's check required on each pull request<br/><small>Approval</small>"]:::neutral
    n4["Approval of the repository's site on GitHub Pages<br/><small>Approval</small>"]:::neutral
    n5["Approval of the npm workflow installing nothing besides<br/><small>Approval</small>"]:::neutral
    n6["Approval of the pull requests' workflow installing nothing besides<br/><small>Approval</small>"]:::neutral
    n7["Approval of libs/signatures as a project of the repository<br/><small>Approval</small>"]:::neutral
    n8["Approval of libs/npm as a project of the repository<br/><small>Approval</small>"]:::neutral
    n9["Approval of Trame reading Poselia, since replaced<br/><small>Approval</small>"]:::neutral
    n10["Approval of Trame reading examples/staged<br/><small>Approval</small>"]:::neutral
    n11["Approval of libs/access as a project of the repository<br/><small>Approval</small>"]:::neutral
    n12["Approval of the scenarios' application, Trame's own<br/><small>Approval</small>"]:::neutral
    n13["Approval of the page the scenarios deliver<br/><small>Approval</small>"]:::neutral
    n14["Approval of libs/signatures's graph on the site<br/><small>Approval</small>"]:::neutral
    n15["Approval of libs/access's graph on the site<br/><small>Approval</small>"]:::neutral
  end
  subgraph architecture["Trame · Architecture"]
    n16["Where an amendment goes<br/><small>Port</small>"]:::neutral
    n17["Browser<br/><small>Environment</small>"]:::neutral
    n18["Bundler<br/><small>Port</small>"]:::neutral
    n19["Clock<br/><small>Port</small>"]:::neutral
    n20["What the code ran<br/><small>Port</small>"]:::neutral
    n21["Command line<br/><small>Port</small>"]:::neutral
    n22["File reading<br/><small>Port</small>"]:::neutral
    n23["File trees<br/><small>Port</small>"]:::neutral
    n24["File writing<br/><small>Port</small>"]:::neutral
    n25["Hashing<br/><small>Port</small>"]:::neutral
    n26["Results kept<br/><small>Port</small>"]:::neutral
    n27["Runs kept<br/><small>Port</small>"]:::neutral
    n28["Effects come from the vocabulary<br/><small>Architecture rule</small>"]:::held
    n29["Local<br/><small>Environment</small>"]:::neutral
    n30["Module loader<br/><small>Port</small>"]:::neutral
    n31["Only commands write<br/><small>Architecture rule</small>"]:::held
    n32["Packages installed<br/><small>Port</small>"]:::neutral
    n33["Reports on packages<br/><small>Port</small>"]:::neutral
    n34["Paths<br/><small>Port</small>"]:::neutral
    n35["Prelude<br/><small>Port</small>"]:::neutral
    n36["Process<br/><small>Port</small>"]:::neutral
    n37["Process log<br/><small>Port</small>"]:::neutral
    n38["Programs<br/><small>Port</small>"]:::neutral
    n39["What a project reads besides its libraries<br/><small>Port</small>"]:::neutral
    n40["Where readings are kept<br/><small>Port</small>"]:::neutral
    n41["Rendering does not read the graph<br/><small>Architecture rule</small>"]:::held
    n42["Where runs are kept<br/><small>Port</small>"]:::neutral
    n43["A session of Claude Code<br/><small>Environment</small>"]:::neutral
    n44["Syntax trees<br/><small>Port</small>"]:::neutral
    n45["Terminal<br/><small>Port</small>"]:::neutral
    n46["Terminal log<br/><small>Port</small>"]:::neutral
    n47["Test<br/><small>Environment</small>"]:::neutral
    n48["Trame on the command line<br/><small>Component</small>"]:::neutral
    n49["Type checking<br/><small>Port</small>"]:::neutral
    n50["TypeScript compiler<br/><small>Port</small>"]:::neutral
    n51["Write log<br/><small>Port</small>"]:::neutral
  end
  subgraph branches["Trame · Branches"]
    n52["How a branch is classed<br/><small>Function</small>"]:::held
    n53["The branches of code<br/><small>Decision</small>"]:::neutral
    n54["Which branches are refused<br/><small>Decision</small>"]:::neutral
    n55["The scenarios run each branch both ways<br/><small>Architecture decision</small>"]:::held
    n56["Which branches the scenarios run both ways<br/><small>Decision</small>"]:::neutral
    n57["Every branch is classed by what decides it<br/><small>Architecture decision</small>"]:::held
    n58["A sample of two ways<br/><small>Function</small>"]:::held
    n59["The limit of the sample of two ways<br/><small>Decision</small>"]:::neutral
    n60["Where the sample's branch is<br/><small>Decision</small>"]:::neutral
    n61["What a dependency brings a branch<br/><small>Decision</small>"]:::neutral
  end
  subgraph browser["Trame · The page in a browser"]
    n62["Trame's page, assembled<br/><small>Architecture decision</small>"]:::held
    n63["The browser runs the page<br/><small>Technical choice</small>"]:::held
  end
  subgraph command-scenarios["Trame · Scenarios of the commands"]
    n64["An adoption recorded<br/><small>Scenario</small>"]:::held
    n65["What an adoption is checked with<br/><small>Decision</small>"]:::neutral
    n66["An advance, in memory<br/><small>Scenario</small>"]:::held
    n67["What the engines an advance starts answer in a scenario<br/><small>Decision</small>"]:::neutral
    n68["An advance that stops, or refuses its candidate<br/><small>Scenario</small>"]:::held
    n69["What an amendment is checked with<br/><small>Decision</small>"]:::neutral
    n70["What the example is assembled for<br/><small>Decision</small>"]:::neutral
    n71["A body is read and checked<br/><small>Scenario</small>"]:::held
    n72["Bodies the reader is given<br/><small>Decision</small>"]:::neutral
    n73["What a project publishes, in a scenario<br/><small>Decision</small>"]:::neutral
    n74["The command line<br/><small>Scenario</small>"]:::held
    n75["A component assembled<br/><small>Scenario</small>"]:::held
    n76["A component run<br/><small>Scenario</small>"]:::held
    n77["Declarations published<br/><small>Scenario</small>"]:::held
    n78["The doctor<br/><small>Scenario</small>"]:::held
    n79["The engine's API<br/><small>Scenario</small>"]:::held
    n80["Evidence brought back<br/><small>Scenario</small>"]:::held
    n81["Evidence given for someone<br/><small>Scenario</small>"]:::held
    n82["An example's output written again<br/><small>Scenario</small>"]:::held
    n83["The examples of a project, met<br/><small>Scenario</small>"]:::held
    n84["A library carries kinds<br/><small>Scenario</small>"]:::held
    n85["The laws, tested by their command<br/><small>Scenario</small>"]:::held
    n86["A command of a library the project chooses<br/><small>Scenario</small>"]:::held
    n87["A library released<br/><small>Scenario</small>"]:::held
    n88["The manifest written<br/><small>Scenario</small>"]:::held
    n89["Measured on demand<br/><small>Scenario</small>"]:::held
    n90["Who a measure is recorded for<br/><small>Decision</small>"]:::neutral
    n91["The packages audited<br/><small>Scenario</small>"]:::held
    n92["A project's packages installed where they lie<br/><small>Scenario</small>"]:::held
    n93["The packages upgraded<br/><small>Scenario</small>"]:::held
    n94["The example's page, as it assembles it<br/><small>Scenario</small>"]:::held
    n95["The page delivered<br/><small>Scenario</small>"]:::held
    n96["A part of a value removed<br/><small>Scenario</small>"]:::held
    n97["Only the parts a project chooses are published<br/><small>Scenario</small>"]:::held
    n98["Who a program is given, in the scenarios<br/><small>Decision</small>"]:::neutral
    n99["A program given the person who ships<br/><small>Scenario</small>"]:::held
    n100["A command of the project<br/><small>Scenario</small>"]:::held
    n101["A project repaired<br/><small>Scenario</small>"]:::held
    n102["What the scenarios ask of those projects<br/><small>Decision</small>"]:::neutral
    n103["A project started<br/><small>Scenario</small>"]:::held
    n104["A published value changed<br/><small>Scenario</small>"]:::held
    n105["The registry filled<br/><small>Scenario</small>"]:::held
    n106["Declarations rewritten<br/><small>Decision</small>"]:::neutral
    n107["What a program run in a scenario answers<br/><small>Decision</small>"]:::neutral
    n108["The application of the scenarios is Trame's own<br/><small>Amendment</small>"]:::neutral
    n109["The page the scenarios deliver<br/><small>Amendment</small>"]:::neutral
    n110["The projects of the repository the scenarios enter<br/><small>Decision</small>"]:::neutral
    n111["Shipments run, evidence given<br/><small>Scenario</small>"]:::held
    n112["Stages shipped in order<br/><small>Scenario</small>"]:::held
    n113["A Terraform module is checked<br/><small>Scenario</small>"]:::held
    n114["Terraform modules to check<br/><small>Decision</small>"]:::neutral
    n115["A value amended<br/><small>Scenario</small>"]:::held
    n116["Views asked of the example<br/><small>Decision</small>"]:::neutral
  end
  subgraph commands["Trame · Commands"]
    n117["The add-ons of a command the engine keeps<br/><small>Function</small>"]:::held
    n118["Advance<br/><small>Entry point</small>"]:::held
    n119["Amend<br/><small>Entry point</small>"]:::held
    n120["An amendment prepared<br/><small>Function</small>"]:::held
    n121["Assemble a component<br/><small>Entry point</small>"]:::held
    n122["Assembler<br/><small>Function</small>"]:::held
    n123["Audit the packages<br/><small>Entry point</small>"]:::held
    n124["A command of the project, or a view<br/><small>Entry point</small>"]:::held
    n125["Deliver<br/><small>Entry point</small>"]:::held
    n126["Ask the machine<br/><small>Entry point</small>"]:::held
    n127["Evidence brought back<br/><small>Function</small>"]:::held
    n128["Evidence given<br/><small>Function</small>"]:::held
    n129["How the evidence a command writes is sealed<br/><small>Function</small>"]:::held
    n130["Rewriting an example<br/><small>Function</small>"]:::held
    n131["Examples<br/><small>Entry point</small>"]:::held
    n132["Help<br/><small>Entry point</small>"]:::held
    n133["Start a project<br/><small>Entry point</small>"]:::held
    n134["Install the packages the project reads<br/><small>Entry point</small>"]:::held
    n135["A project's packages installed by the engine, from the graph<br/><small>Architecture decision</small>"]:::held
    n136["Measure what the scenarios run<br/><small>Entry point</small>"]:::held
    n137["What the scenarios run is measured on demand, and kept as evidence<br/><small>Architecture decision</small>"]:::held
    n138["Preparation<br/><small>Function</small>"]:::held
    n139["What a person may do to a project, through the API<br/><small>Function</small>"]:::held
    n140["The project's commands<br/><small>Function</small>"]:::held
    n141["The project's page<br/><small>Function</small>"]:::held
    n142["Publish<br/><small>Entry point</small>"]:::held
    n143["Record evidence<br/><small>Entry point</small>"]:::held
    n144["A module of references<br/><small>Function</small>"]:::held
    n145["Fill the registry<br/><small>Entry point</small>"]:::held
    n146["Release a version<br/><small>Entry point</small>"]:::held
    n147["Render a view<br/><small>Function</small>"]:::held
    n148["Run a component<br/><small>Entry point</small>"]:::held
    n149["Ship<br/><small>Entry point</small>"]:::held
    n150["What a project takes, written<br/><small>Function</small>"]:::held
    n151["Test the laws<br/><small>Entry point</small>"]:::held
    n152["Upgrade<br/><small>Entry point</small>"]:::held
    n153["Write the manifest<br/><small>Entry point</small>"]:::held
  end
  subgraph conventions["Trame · Conventions"]
    n154["How an amendment is named<br/><small>Decision</small>"]:::neutral
    n155["Default rank<br/><small>Decision</small>"]:::neutral
    n156["Documentation comment<br/><small>Decision</small>"]:::neutral
    n157["The frozen API<br/><small>Standard</small>"]:::neutral
    n158["trame install, on the command line<br/><small>Standard</small>"]:::neutral
    n159["Installing a project's packages, kept<br/><small>Amendment</small>"]:::neutral
    n160["The commands the engine keeps<br/><small>Decision</small>"]:::neutral
    n161["The language's names<br/><small>Decision</small>"]:::neutral
    n162["Project layout<br/><small>Decision</small>"]:::neutral
    n163["The prelude's public API<br/><small>Decision</small>"]:::neutral
    n164["How a project starts<br/><small>Decision</small>"]:::neutral
    n165["Names of steps<br/><small>Decision</small>"]:::neutral
    n166["Trame's commands<br/><small>Standard</small>"]:::neutral
    n167["Trame's environment<br/><small>Standard</small>"]:::neutral
    n168["Order of the view groups<br/><small>Decision</small>"]:::neutral
    n169["What a project takes<br/><small>Decision</small>"]:::neutral
  end
  subgraph delivery["Trame · Delivery"]
    n170["How a bundle is led<br/><small>Decision</small>"]:::neutral
    n171["Style of a delivered page<br/><small>Syntax element</small>"]:::held
    n172["The names a bundle is led by<br/><small>Function</small>"]:::held
  end
  subgraph doctor["Trame · Doctor"]
    n173["Asking<br/><small>Function</small>"]:::held
    n174["The clock gives the day<br/><small>Implementation</small>"]:::held
    n175["What the doctor writes, runs and waits for<br/><small>Decision</small>"]:::neutral
    n176["What the engine needs of the machine<br/><small>Port</small>"]:::neutral
    n177["What the engine asks the machine<br/><small>Technical choice</small>"]:::held
    n178["A file written is read back<br/><small>Implementation</small>"]:::held
    n179["The installer installs what a manifest names and writes its lockfile<br/><small>Implementation</small>"]:::held
    n180["A program runs with the engine's loader, and prints what it says<br/><small>Implementation</small>"]:::held
    n181["The registry answers about the packages<br/><small>Implementation</small>"]:::held
    n182["A run is kept, and given back until a file it read changes<br/><small>Implementation</small>"]:::held
    n183["A server listens on a port the system gives<br/><small>Implementation</small>"]:::held
    n184["The time passes<br/><small>Implementation</small>"]:::held
    n185["A directory copied is the same as the original<br/><small>Implementation</small>"]:::held
  end
  subgraph documents["Trame · Documents"]
    n186["Documents written in the library's language<br/><small>Technical choice</small>"]:::held
    n187["Settings of the documents<br/><small>Decision</small>"]:::neutral
    n188["The punctuation is the language's<br/><small>Architecture decision</small>"]:::held
    n189["Visible text<br/><small>Function</small>"]:::held
  end
  subgraph engine["Trame · Engine"]
    n190["Assembly<br/><small>Function</small>"]:::held
    n191["Compilation API<br/><small>Function</small>"]:::held
    n192["Compiler<br/><small>Function</small>"]:::held
    n193["Cycles<br/><small>Function</small>"]:::held
    n194["Date bundle<br/><small>Function</small>"]:::held
    n195["Files an editor leaves<br/><small>Decision</small>"]:::neutral
    n196["The fingerprint of an engine<br/><small>Function</small>"]:::held
    n197["Length of a fingerprint<br/><small>Decision</small>"]:::neutral
    n198["Fingerprints<br/><small>Function</small>"]:::held
    n199["A measure in a fresh process<br/><small>Function</small>"]:::held
    n200["Pseudo-random generator<br/><small>Function</small>"]:::held
    n201["Graph<br/><small>Function</small>"]:::held
    n202["Judged harder<br/><small>Function</small>"]:::held
    n203["What tells a project's runs apart<br/><small>Decision</small>"]:::neutral
    n204["Laws<br/><small>Function</small>"]:::held
    n205["The laws are requirements<br/><small>Architecture decision</small>"]:::held
    n206["Lock<br/><small>Function</small>"]:::held
    n207["Machine outputs<br/><small>Function</small>"]:::held
    n208["Where the packages a project reads lie<br/><small>Function</small>"]:::held
    n209["The days of history a page offers<br/><small>Decision</small>"]:::neutral
    n210["Payload<br/><small>Function</small>"]:::held
    n211["Positions<br/><small>Function</small>"]:::held
    n212["Project<br/><small>Function</small>"]:::held
    n213["The runs of a project<br/><small>Function</small>"]:::held
    n214["References<br/><small>Function</small>"]:::held
    n215["The engine started again<br/><small>Function</small>"]:::held
    n216["A shipment's pipeline<br/><small>Function</small>"]:::held
    n217["Static reading<br/><small>Function</small>"]:::held
    n218["The language receives the graph's values<br/><small>Architecture decision</small>"]:::held
    n219["Options of the static reading<br/><small>Decision</small>"]:::neutral
    n220["Views<br/><small>Function</small>"]:::held
    n221["Watching a project<br/><small>Function</small>"]:::held
    n222["Wiring<br/><small>Function</small>"]:::held
  end
  subgraph generations["Trame · Generations"]
    n223["Accept a candidate<br/><small>Requirement</small>"]:::held
    n224["What a candidate needs to be accepted<br/><small>Acceptance criteria</small>"]:::held
    n225["What an advance assembles<br/><small>Decision</small>"]:::neutral
    n226["The engine a project runs<br/><small>Decision</small>"]:::neutral
    n227["Generations that share the language<br/><small>Decision</small>"]:::neutral
    n228["Records of the releases<br/><small>Function</small>"]:::held
    n229["Releases of the engine<br/><small>Decision</small>"]:::neutral
  end
  subgraph languages["Trame · Languages"]
    n230["Drivers<br/><small>Function</small>"]:::held
    n231["What a writer writes is read back before it is written<br/><small>Architecture decision</small>"]:::held
  end
  subgraph laws["Trame · Laws"]
    n232["Answers without crashing<br/><small>Requirement</small>"]:::held
    n233["Criteria of the answers without crashing<br/><small>Acceptance criteria</small>"]:::held
    n234["A blocking hole has an owner<br/><small>Requirement</small>"]:::held
    n235["Criteria of the owner of a blocking hole<br/><small>Acceptance criteria</small>"]:::held
    n236["The resolution returns only what it is given<br/><small>Requirement</small>"]:::held
    n237["Criteria of the closed resolution<br/><small>Acceptance criteria</small>"]:::held
    n238["Complete declaration<br/><small>Requirement</small>"]:::held
    n239["Criteria of the complete declaration<br/><small>Acceptance criteria</small>"]:::held
    n240["Complete declaration of a view<br/><small>Requirement</small>"]:::held
    n241["Criteria of the declaration of a view<br/><small>Acceptance criteria</small>"]:::held
    n242["A hole says what is wrong by its code<br/><small>Requirement</small>"]:::held
    n243["Criteria of the code of a hole<br/><small>Acceptance criteria</small>"]:::held
    n244["Produces only the intermediate format<br/><small>Requirement</small>"]:::held
    n245["Criteria of the intermediate format<br/><small>Acceptance criteria</small>"]:::held
    n246["The resolution does not depend on the order<br/><small>Requirement</small>"]:::held
    n247["Criteria of the resolution in any order<br/><small>Acceptance criteria</small>"]:::held
    n248["Same input, same answer<br/><small>Requirement</small>"]:::held
    n249["Criteria of the same answer<br/><small>Acceptance criteria</small>"]:::held
    n250["Kinds and views that can be trusted<br/><small>Goal</small>"]:::neutral
    n251["Without evidence, the status is unknown<br/><small>Requirement</small>"]:::held
    n252["Criteria of the status without evidence<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph libraries["Trame · Libraries"]
    n253["What belongs to a library<br/><small>Requirement</small>"]:::held
    n254["Criteria of what belongs to a library<br/><small>Acceptance criteria</small>"]:::held
    n255["Names of a library's releases<br/><small>Decision</small>"]:::neutral
    n256["A release is settled<br/><small>Requirement</small>"]:::held
    n257["Criteria of a settled release<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph messages["Trame · Messages"]
    n258["Messages of an advance<br/><small>Message catalog</small>"]:::neutral
    n259["Messages of the commands<br/><small>Message catalog</small>"]:::neutral
    n260["Messages of the compiler<br/><small>Message catalog</small>"]:::neutral
    n261["A catalog counts in its language<br/><small>Architecture decision</small>"]:::held
    n262["Messages of the drivers<br/><small>Message catalog</small>"]:::neutral
    n263["Words of Trame's views<br/><small>Message catalog</small>"]:::neutral
    n264["Words of the kinds<br/><small>Message catalog</small>"]:::neutral
    n265["Language<br/><small>Decision</small>"]:::neutral
    n266["Messages of the laws<br/><small>Message catalog</small>"]:::neutral
    n267["Messages of the outputs<br/><small>Message catalog</small>"]:::neutral
    n268["Messages of the platform<br/><small>Message catalog</small>"]:::neutral
    n269["Messages of the scenarios<br/><small>Message catalog</small>"]:::neutral
    n270["Messages of the views<br/><small>Message catalog</small>"]:::neutral
    n271["Words of the views<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Trame · Packages"]
    n272["Grammar of Bash<br/><small>Package</small>"]:::held
    n273["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n274["Grammar of CSS<br/><small>Package</small>"]:::held
    n275["The renderers of documents<br/><small>Package</small>"]:::neutral
    n276["esbuild<br/><small>Package</small>"]:::held
    n277["The commands every project runs<br/><small>Package</small>"]:::neutral
    n278["Grammar of HCL<br/><small>Package</small>"]:::held
    n279["Grammar of HTML<br/><small>Package</small>"]:::held
    n280["The judgment<br/><small>Package</small>"]:::neutral
    n281["The questions of the machine<br/><small>Package</small>"]:::neutral
    n282["Types of Node.js<br/><small>Package</small>"]:::held
    n283["npm's clean install<br/><small>Standard</small>"]:::neutral
    n284["npm<br/><small>Package</small>"]:::neutral
    n285["npm's lockfile<br/><small>Standard</small>"]:::neutral
    n286["Audit of the packages<br/><small>Decision</small>"]:::neutral
    n287["The people of the repository<br/><small>Package</small>"]:::neutral
    n288["The signatures<br/><small>Package</small>"]:::neutral
    n289["The standard library<br/><small>Package</small>"]:::neutral
    n290["tsx<br/><small>Package</small>"]:::held
    n291["Grammar of TypeScript<br/><small>Package</small>"]:::held
    n292["TypeScript<br/><small>Package</small>"]:::held
    n293["TypeScript 7<br/><small>Package</small>"]:::held
    n294["Order of versions<br/><small>Function</small>"]:::held
    n295["web-tree-sitter<br/><small>Package</small>"]:::held
    n296["Grammar of YAML<br/><small>Package</small>"]:::held
  end
  subgraph page["Trame · The page"]
    n297["Bundle of the page<br/><small>Decision</small>"]:::neutral
    n298["How the engine makes a page<br/><small>Technical choice</small>"]:::held
    n299["The page's program<br/><small>Decision</small>"]:::neutral
    n300["The page is the library's<br/><small>Architecture decision</small>"]:::held
  end
  subgraph platform["Trame · Platform"]
    n301["One place for every engine<br/><small>Function</small>"]:::held
    n302["Amendments go in the sources<br/><small>Technical choice</small>"]:::held
    n303["Checked by TypeScript 7<br/><small>Implementation</small>"]:::held
    n304["Checked by TypeScript 6<br/><small>Implementation</small>"]:::neutral
    n305["The TypeScript compiler reads the declarations<br/><small>Technical choice</small>"]:::held
    n306["System files, for reading<br/><small>Implementation</small>"]:::held
    n307["Trees on disk<br/><small>Implementation</small>"]:::held
    n308["System files, for writing<br/><small>Implementation</small>"]:::held
    n309["Each origin its source<br/><small>Technical choice</small>"]:::held
    n310["Where the engine's own files are<br/><small>Decision</small>"]:::neutral
    n311["The engine's own files sit beside its code<br/><small>Technical choice</small>"]:::held
    n312["esbuild<br/><small>Implementation</small>"]:::unknown
    n313["esbuild bundles the page's program<br/><small>Technical choice</small>"]:::unknown
    n314["Example process<br/><small>Function</small>"]:::held
    n315["Example project<br/><small>Decision</small>"]:::neutral
    n316["Scenarios write in memory, over the disk<br/><small>Technical choice</small>"]:::held
    n317["Scenarios run in memory<br/><small>Technical choice</small>"]:::held
    n318["Amendments in place<br/><small>Implementation</small>"]:::held
    n319["Lines shown on an exit in test<br/><small>Decision</small>"]:::neutral
    n320["Packages by their local path<br/><small>Implementation</small>"]:::held
    n321["Packages from the local registry<br/><small>Implementation</small>"]:::held
    n322["Where the local registry is<br/><small>Decision</small>"]:::neutral
    n323["What the scenarios run is measured by V8<br/><small>Technical choice</small>"]:::held
    n324["What the scenarios run is measured by V8<br/><small>Architecture decision</small>"]:::held
    n325["Files in memory, over the disk<br/><small>Implementation</small>"]:::held
    n326["Temporary directories in memory<br/><small>Decision</small>"]:::neutral
    n327["Terminal in memory<br/><small>Function</small>"]:::held
    n328["Command line<br/><small>Implementation</small>"]:::held
    n329["SHA-256 hashes<br/><small>Implementation</small>"]:::held
    n330["On a machine, Node.js reads, writes and runs<br/><small>Technical choice</small>"]:::held
    n331["Node paths<br/><small>Implementation</small>"]:::held
    n332["NodePlatform<br/><small>Technical choice</small>"]:::held
    n333["Node process<br/><small>Implementation</small>"]:::held
    n334["Node programs<br/><small>Implementation</small>"]:::held
    n335["Node terminal<br/><small>Implementation</small>"]:::held
    n336["No installer in test<br/><small>Implementation</small>"]:::held
    n337["No registry in test<br/><small>Function</small>"]:::held
    n338["npm installs<br/><small>Implementation</small>"]:::held
    n339["npm on this machine<br/><small>Technical choice</small>"]:::unknown
    n340["npm's reports<br/><small>Implementation</small>"]:::held
    n341["The sources of the origins are chosen<br/><small>Architecture decision</small>"]:::held
    n342["The origins of the scenarios<br/><small>Technical choice</small>"]:::held
    n343["Packages by their origin<br/><small>Implementation</small>"]:::held
    n344["Each package comes from where its reference says<br/><small>Technical choice</small>"]:::held
    n345["A project reaches Trame from npm<br/><small>Architecture decision</small>"]:::unknown
    n346["Readings are kept on disk, by the code that reads<br/><small>Technical choice</small>"]:::held
    n347["Readings kept on disk<br/><small>Implementation</small>"]:::held
    n348["TypeScript compiler<br/><small>Implementation</small>"]:::held
    n349["Results kept in the process<br/><small>Implementation</small>"]:::held
    n350["A run is kept while what it reads is as it was<br/><small>Technical choice</small>"]:::held
    n351["Runs kept in the process<br/><small>Implementation</small>"]:::held
    n352["In the scenarios, runs are kept in the process<br/><small>Technical choice</small>"]:::held
    n353["On a machine, runs are kept on disk<br/><small>Technical choice</small>"]:::held
    n354["Runs kept on disk<br/><small>Implementation</small>"]:::held
    n355["Stopped clock<br/><small>Function</small>"]:::held
    n356["System clock<br/><small>Implementation</small>"]:::held
    n357["Day of the scenarios<br/><small>Decision</small>"]:::neutral
    n358["Time of the scenarios<br/><small>Decision</small>"]:::neutral
    n359["Trame's names on npm<br/><small>Technical choice</small>"]:::unknown
    n360["Trame's prelude<br/><small>Implementation</small>"]:::held
    n361["tree-sitter reads the bodies<br/><small>Technical choice</small>"]:::held
    n362["tsx loader<br/><small>Implementation</small>"]:::held
    n363["tsx runs TypeScript<br/><small>Technical choice</small>"]:::held
    n364["Types checked by TypeScript 7<br/><small>Technical choice</small>"]:::held
    n365["Runner of TypeScript<br/><small>Decision</small>"]:::neutral
    n366["V8's coverage<br/><small>Implementation</small>"]:::held
    n367["tree-sitter in WebAssembly<br/><small>Implementation</small>"]:::held
  end
  subgraph principles["Trame · Principles"]
    n368["Who acts is declared<br/><small>Architecture decision</small>"]:::held
    n369["An amendment sits beside the value it changes<br/><small>Architecture decision</small>"]:::held
    n370["A change to a node is a claim<br/><small>Architecture decision</small>"]:::held
    n371["Trame runs the commands libraries offer<br/><small>Architecture decision</small>"]:::unknown
    n372["The data a product carries is a dataset<br/><small>Architecture decision</small>"]:::held
    n373["A product is delivered by a node of the graph<br/><small>Architecture decision</small>"]:::held
    n374["The engine: a graph like any product's<br/><small>Architecture decision</small>"]:::held
    n375["The engine is a provider, for Trame too<br/><small>Architecture decision</small>"]:::unknown
    n376["Every choice is a strategy of its domain<br/><small>Architecture decision</small>"]:::held
    n377["A literal in a body is an error<br/><small>Architecture decision</small>"]:::held
    n378["Evidence is sealed as its project chooses<br/><small>Architecture decision</small>"]:::unknown
    n379["Generations: frozen engines<br/><small>Architecture decision</small>"]:::held
    n380["The graph is written in TypeScript<br/><small>Architecture decision</small>"]:::held
    n381["The graph: the description of a product<br/><small>Architecture decision</small>"]:::held
    n382["The source carries the history<br/><small>Architecture decision</small>"]:::held
    n383["A key is made of its parts<br/><small>Architecture decision</small>"]:::held
    n384["A library is a Trame project, imported by path<br/><small>Architecture decision</small>"]:::held
    n385["A library is imported by its name<br/><small>Architecture decision</small>"]:::held
    n386["Every question of the machine is an add-on<br/><small>Architecture decision</small>"]:::unknown
    n387["Code holds no hidden decision<br/><small>Architecture decision</small>"]:::held
    n388["The prelude and the compiler know no kind of node<br/><small>Architecture decision</small>"]:::held
    n389["A literal in a kind or a view is an error<br/><small>Architecture decision</small>"]:::held
    n390["One output for each reader<br/><small>Architecture decision</small>"]:::held
    n391["The traversal API is the only way to read the graph<br/><small>Architecture decision</small>"]:::held
    n392["A package is used by its name<br/><small>Architecture decision</small>"]:::held
    n393["What a command does is played in memory first<br/><small>Architecture decision</small>"]:::held
    n394["The prelude: the runtime of the language<br/><small>Architecture decision</small>"]:::held
    n395["A project chooses the parts it publishes<br/><small>Architecture decision</small>"]:::held
    n396["A reading is kept by the code that reads<br/><small>Architecture decision</small>"]:::held
    n397["A part of a value is removed by a removal<br/><small>Architecture decision</small>"]:::held
    n398["A rule's cases are measured<br/><small>Architecture decision</small>"]:::held
    n399["A run is kept while what it reads is as it was<br/><small>Architecture decision</small>"]:::held
    n400["A scenario decides for itself<br/><small>Architecture decision</small>"]:::held
    n401["Trame's SDLC runs with std's tooling<br/><small>Architecture decision</small>"]:::unknown
    n402["A version ships through the graph<br/><small>Architecture decision</small>"]:::held
    n403["A technology is chosen in one node<br/><small>Architecture decision</small>"]:::unknown
    n404["Trame builds Trame<br/><small>Architecture decision</small>"]:::held
    n405["Types checked by TypeScript 7<br/><small>Architecture decision</small>"]:::held
    n406["An undecided value blocks; it does not crash<br/><small>Architecture decision</small>"]:::held
    n407["Without evidence, a status is unknown<br/><small>Architecture decision</small>"]:::held
    n408["Kinds and views: the vocabulary, as reviewed files<br/><small>Architecture decision</small>"]:::held
    n409["The words are in catalogs<br/><small>Architecture decision</small>"]:::held
  end
  subgraph product["Trame · Product"]
    n410["Candidate dates<br/><small>Decision</small>"]:::neutral
    n411["Claim sets<br/><small>Decision</small>"]:::neutral
    n412["A specification that runs<br/><small>Goal</small>"]:::neutral
    n413["A technology is changed in one node<br/><small>Goal</small>"]:::neutral
    n414["Nodes drawn per kind<br/><small>Decision</small>"]:::neutral
    n415["Owners drawn at random<br/><small>Decision</small>"]:::neutral
    n416["Values drawn by the laws<br/><small>Decision</small>"]:::neutral
    n417["Sort problems by severity<br/><small>Requirement</small>"]:::held
    n418["Criteria of the sort by severity<br/><small>Acceptance criteria</small>"]:::held
    n419["A single source of truth<br/><small>Goal</small>"]:::neutral
    n420["Every choice is a strategy of its domain<br/><small>Goal</small>"]:::neutral
    n421["Values drawn by the laws of a structure<br/><small>Decision</small>"]:::neutral
    n422["What is generic is written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Trame · Releases"]
    n423["Generation 1<br/><small>Release</small>"]:::neutral
    n424["Generation 10<br/><small>Release</small>"]:::neutral
    n425["Generation 100<br/><small>Release</small>"]:::neutral
    n426["Generation 101<br/><small>Release</small>"]:::neutral
    n427["Generation 102<br/><small>Release</small>"]:::neutral
    n428["Generation 103<br/><small>Release</small>"]:::neutral
    n429["Generation 104<br/><small>Release</small>"]:::neutral
    n430["Generation 105<br/><small>Release</small>"]:::neutral
    n431["Generation 106<br/><small>Release</small>"]:::neutral
    n432["Generation 107<br/><small>Release</small>"]:::neutral
    n433["Generation 108<br/><small>Release</small>"]:::neutral
    n434["Generation 109<br/><small>Release</small>"]:::neutral
    n435["Generation 11<br/><small>Release</small>"]:::neutral
    n436["Generation 110<br/><small>Release</small>"]:::neutral
    n437["Generation 111<br/><small>Release</small>"]:::neutral
    n438["Generation 112<br/><small>Release</small>"]:::neutral
    n439["Generation 113<br/><small>Release</small>"]:::neutral
    n440["Generation 114<br/><small>Release</small>"]:::neutral
    n441["Generation 115<br/><small>Release</small>"]:::neutral
    n442["Generation 116<br/><small>Release</small>"]:::neutral
    n443["Generation 117<br/><small>Release</small>"]:::neutral
    n444["Generation 118<br/><small>Release</small>"]:::neutral
    n445["Generation 119<br/><small>Release</small>"]:::neutral
    n446["Generation 12<br/><small>Release</small>"]:::neutral
    n447["Generation 120<br/><small>Release</small>"]:::neutral
    n448["Generation 121<br/><small>Release</small>"]:::neutral
    n449["Generation 122<br/><small>Release</small>"]:::neutral
    n450["Generation 123<br/><small>Release</small>"]:::neutral
    n451["Generation 124<br/><small>Release</small>"]:::neutral
    n452["Generation 125<br/><small>Release</small>"]:::neutral
    n453["Generation 126<br/><small>Release</small>"]:::neutral
    n454["Generation 127<br/><small>Release</small>"]:::neutral
    n455["Generation 128<br/><small>Release</small>"]:::neutral
    n456["Generation 129<br/><small>Release</small>"]:::neutral
    n457["Generation 13<br/><small>Release</small>"]:::neutral
    n458["Generation 130<br/><small>Release</small>"]:::neutral
    n459["Generation 131<br/><small>Release</small>"]:::neutral
    n460["Generation 132<br/><small>Release</small>"]:::neutral
    n461["Generation 133<br/><small>Release</small>"]:::neutral
    n462["Generation 134<br/><small>Release</small>"]:::neutral
    n463["Generation 135<br/><small>Release</small>"]:::neutral
    n464["Generation 136<br/><small>Release</small>"]:::neutral
    n465["Generation 137<br/><small>Release</small>"]:::neutral
    n466["Generation 138<br/><small>Release</small>"]:::neutral
    n467["Generation 139<br/><small>Release</small>"]:::neutral
    n468["Generation 14<br/><small>Release</small>"]:::neutral
    n469["Generation 140<br/><small>Release</small>"]:::neutral
    n470["Generation 141<br/><small>Release</small>"]:::neutral
    n471["Generation 142<br/><small>Release</small>"]:::neutral
    n472["Generation 143<br/><small>Release</small>"]:::neutral
    n473["Generation 144<br/><small>Release</small>"]:::neutral
    n474["Generation 145<br/><small>Release</small>"]:::neutral
    n475["Generation 146<br/><small>Release</small>"]:::neutral
    n476["Generation 147<br/><small>Release</small>"]:::neutral
    n477["Generation 148<br/><small>Release</small>"]:::neutral
    n478["Generation 149<br/><small>Release</small>"]:::neutral
    n479["Generation 15<br/><small>Release</small>"]:::neutral
    n480["Generation 150<br/><small>Release</small>"]:::neutral
    n481["Generation 151<br/><small>Release</small>"]:::neutral
    n482["Generation 152<br/><small>Release</small>"]:::neutral
    n483["Generation 153<br/><small>Release</small>"]:::neutral
    n484["Generation 154<br/><small>Release</small>"]:::neutral
    n485["Generation 155<br/><small>Release</small>"]:::neutral
    n486["Generation 156<br/><small>Release</small>"]:::neutral
    n487["Generation 157<br/><small>Release</small>"]:::neutral
    n488["Generation 158<br/><small>Release</small>"]:::neutral
    n489["Generation 159<br/><small>Release</small>"]:::neutral
    n490["Generation 16<br/><small>Release</small>"]:::neutral
    n491["Generation 160<br/><small>Release</small>"]:::neutral
    n492["Generation 161<br/><small>Release</small>"]:::neutral
    n493["Generation 162<br/><small>Release</small>"]:::neutral
    n494["Generation 163<br/><small>Release</small>"]:::neutral
    n495["Generation 164<br/><small>Release</small>"]:::neutral
    n496["Generation 165<br/><small>Release</small>"]:::neutral
    n497["Generation 166<br/><small>Release</small>"]:::neutral
    n498["Generation 167<br/><small>Release</small>"]:::neutral
    n499["Generation 168<br/><small>Release</small>"]:::neutral
    n500["Generation 169<br/><small>Release</small>"]:::neutral
    n501["Generation 17<br/><small>Release</small>"]:::neutral
    n502["Generation 170<br/><small>Release</small>"]:::neutral
    n503["Generation 171<br/><small>Release</small>"]:::neutral
    n504["Generation 172<br/><small>Release</small>"]:::neutral
    n505["Generation 173<br/><small>Release</small>"]:::neutral
    n506["Generation 174<br/><small>Release</small>"]:::neutral
    n507["Generation 175<br/><small>Release</small>"]:::neutral
    n508["Generation 18<br/><small>Release</small>"]:::neutral
    n509["Generation 19<br/><small>Release</small>"]:::neutral
    n510["Generation 2<br/><small>Release</small>"]:::neutral
    n511["Generation 20<br/><small>Release</small>"]:::neutral
    n512["Generation 21<br/><small>Release</small>"]:::neutral
    n513["Generation 22<br/><small>Release</small>"]:::neutral
    n514["Generation 23<br/><small>Release</small>"]:::neutral
    n515["Generation 24<br/><small>Release</small>"]:::neutral
    n516["Generation 25<br/><small>Release</small>"]:::neutral
    n517["Generation 26<br/><small>Release</small>"]:::neutral
    n518["Generation 27<br/><small>Release</small>"]:::neutral
    n519["Generation 28<br/><small>Release</small>"]:::neutral
    n520["Generation 29<br/><small>Release</small>"]:::neutral
    n521["Generation 3<br/><small>Release</small>"]:::neutral
    n522["Generation 30<br/><small>Release</small>"]:::neutral
    n523["Generation 31<br/><small>Release</small>"]:::neutral
    n524["Generation 32<br/><small>Release</small>"]:::neutral
    n525["Generation 33<br/><small>Release</small>"]:::neutral
    n526["Generation 34<br/><small>Release</small>"]:::neutral
    n527["Generation 35<br/><small>Release</small>"]:::neutral
    n528["Generation 36<br/><small>Release</small>"]:::neutral
    n529["Generation 37<br/><small>Release</small>"]:::neutral
    n530["Generation 38<br/><small>Release</small>"]:::neutral
    n531["Generation 39<br/><small>Release</small>"]:::neutral
    n532["Generation 4<br/><small>Release</small>"]:::neutral
    n533["Generation 40<br/><small>Release</small>"]:::neutral
    n534["Generation 41<br/><small>Release</small>"]:::neutral
    n535["Generation 42<br/><small>Release</small>"]:::neutral
    n536["Generation 43<br/><small>Release</small>"]:::neutral
    n537["Generation 44<br/><small>Release</small>"]:::neutral
    n538["Generation 45<br/><small>Release</small>"]:::neutral
    n539["Generation 46<br/><small>Release</small>"]:::neutral
    n540["Generation 47<br/><small>Release</small>"]:::neutral
    n541["Generation 48<br/><small>Release</small>"]:::neutral
    n542["Generation 49<br/><small>Release</small>"]:::neutral
    n543["Generation 5<br/><small>Release</small>"]:::neutral
    n544["Generation 50<br/><small>Release</small>"]:::neutral
    n545["Generation 51<br/><small>Release</small>"]:::neutral
    n546["Generation 52<br/><small>Release</small>"]:::neutral
    n547["Generation 53<br/><small>Release</small>"]:::neutral
    n548["Generation 54<br/><small>Release</small>"]:::neutral
    n549["Generation 55<br/><small>Release</small>"]:::neutral
    n550["Generation 56<br/><small>Release</small>"]:::neutral
    n551["Generation 57<br/><small>Release</small>"]:::neutral
    n552["Generation 58<br/><small>Release</small>"]:::neutral
    n553["Generation 59<br/><small>Release</small>"]:::neutral
    n554["Generation 6<br/><small>Release</small>"]:::neutral
    n555["Generation 60<br/><small>Release</small>"]:::neutral
    n556["Generation 61<br/><small>Release</small>"]:::neutral
    n557["Generation 62<br/><small>Release</small>"]:::neutral
    n558["Generation 63<br/><small>Release</small>"]:::neutral
    n559["Generation 64<br/><small>Release</small>"]:::neutral
    n560["Generation 65<br/><small>Release</small>"]:::neutral
    n561["Generation 66<br/><small>Release</small>"]:::neutral
    n562["Generation 67<br/><small>Release</small>"]:::neutral
    n563["Generation 68<br/><small>Release</small>"]:::neutral
    n564["Generation 69<br/><small>Release</small>"]:::neutral
    n565["Generation 7<br/><small>Release</small>"]:::neutral
    n566["Generation 70<br/><small>Release</small>"]:::neutral
    n567["Generation 71<br/><small>Release</small>"]:::neutral
    n568["Generation 72<br/><small>Release</small>"]:::neutral
    n569["Generation 73<br/><small>Release</small>"]:::neutral
    n570["Generation 74<br/><small>Release</small>"]:::neutral
    n571["Generation 75<br/><small>Release</small>"]:::neutral
    n572["Generation 76<br/><small>Release</small>"]:::neutral
    n573["Generation 77<br/><small>Release</small>"]:::neutral
    n574["Generation 78<br/><small>Release</small>"]:::neutral
    n575["Generation 79<br/><small>Release</small>"]:::neutral
    n576["Generation 8<br/><small>Release</small>"]:::neutral
    n577["Generation 80<br/><small>Release</small>"]:::neutral
    n578["Generation 81<br/><small>Release</small>"]:::neutral
    n579["Generation 82<br/><small>Release</small>"]:::neutral
    n580["Generation 83<br/><small>Release</small>"]:::neutral
    n581["Generation 84<br/><small>Release</small>"]:::neutral
    n582["Generation 85<br/><small>Release</small>"]:::neutral
    n583["Generation 86<br/><small>Release</small>"]:::neutral
    n584["Generation 87<br/><small>Release</small>"]:::neutral
    n585["Generation 88<br/><small>Release</small>"]:::neutral
    n586["Generation 89<br/><small>Release</small>"]:::neutral
    n587["Generation 9<br/><small>Release</small>"]:::neutral
    n588["Generation 90<br/><small>Release</small>"]:::neutral
    n589["Generation 91<br/><small>Release</small>"]:::neutral
    n590["Generation 92<br/><small>Release</small>"]:::neutral
    n591["Generation 93<br/><small>Release</small>"]:::neutral
    n592["Generation 94<br/><small>Release</small>"]:::neutral
    n593["Generation 95<br/><small>Release</small>"]:::neutral
    n594["Generation 96<br/><small>Release</small>"]:::neutral
    n595["Generation 97<br/><small>Release</small>"]:::neutral
    n596["Generation 98<br/><small>Release</small>"]:::neutral
    n597["Generation 99<br/><small>Release</small>"]:::neutral
  end
  subgraph rendering["Trame · Rendering"]
    n598["The formats of a command's documents<br/><small>Technical choice</small>"]:::held
    n599["Documents in Markdown<br/><small>Technical choice</small>"]:::held
    n600["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n601["Kinds and views say what; renderers say how<br/><small>Architecture decision</small>"]:::held
    n602["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n603["The page in HTML<br/><small>Technical choice</small>"]:::held
    n604["Trame's documents, rendered by the library of documents<br/><small>Architecture decision</small>"]:::held
    n605["Figures in the terminal, as text<br/><small>Technical choice</small>"]:::held
    n606["The terminal in plain text<br/><small>Technical choice</small>"]:::held
  end
  subgraph scenarios["Trame · Scenarios"]
    n607["Add-ons, in the order chosen<br/><small>Scenario</small>"]:::held
    n608["What an audience asks is written before the body<br/><small>Scenario</small>"]:::held
    n609["An entry point for callers to identify, in the example<br/><small>Decision</small>"]:::neutral
    n610["A body amended runs amended<br/><small>Scenario</small>"]:::held
    n611["A day an amendment of a body is in force<br/><small>Decision</small>"]:::neutral
    n612["Each branch classed by what decides it<br/><small>Scenario</small>"]:::held
    n613["Branches to class<br/><small>Decision</small>"]:::neutral
    n614["The described engine compiles the example<br/><small>Scenario</small>"]:::held
    n615["V8 counts each way<br/><small>Scenario</small>"]:::held
    n616["The documents write in the decided language<br/><small>Scenario</small>"]:::held
    n617["How the documents write what they show, checked<br/><small>Decision</small>"]:::neutral
    n618["EngineReckons<br/><small>Scenario</small>"]:::held
    n619["Shape of the example<br/><small>Decision</small>"]:::neutral
    n620["C7: the example plays signing in and being admitted (SignedInDrivers), the rules that guard a reservation<br/><small>Amendment</small>"]:::neutral
    n621["Expected differences on the example<br/><small>Decision</small>"]:::neutral
    n622["The names the sample add-ons give, and the order a choice gives them in: the second first.<br/><small>Decision</small>"]:::neutral
    n623["The first sample add-on<br/><small>Function</small>"]:::held
    n624["The graph as before<br/><small>Scenario</small>"]:::held
    n625["An entry point guarded by rules, in the example<br/><small>Decision</small>"]:::neutral
    n626["C7, the end: the example's support cancels only up to the agent's limit, a third rule that guards (AboveTheirLimit)<br/><small>Amendment</small>"]:::neutral
    n627["The rules that guard an entry point are built with it<br/><small>Scenario</small>"]:::held
    n628["What the scenario of the judgment answers<br/><small>Decision</small>"]:::neutral
    n629["A project judges harder, never softer<br/><small>Scenario</small>"]:::held
    n630["The laws of the kinds hold<br/><small>Scenario</small>"]:::held
    n631["What the engine's reckoning is checked with<br/><small>Decision</small>"]:::neutral
    n632["A sample extension point<br/><small>Port</small>"]:::neutral
    n633["The sample add-ons, second first<br/><small>Technical choice</small>"]:::held
    n634["The second sample add-on<br/><small>Function</small>"]:::held
    n635["A file with a type error<br/><small>Decision</small>"]:::neutral
    n636["TypeScript 7 checks as TypeScript 6 does<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["Trame · SDLC"]
    n637["Advance<br/><small>Entry point</small>"]:::held
    n638["A generation advanced in one command<br/><small>Scenario</small>"]:::held
    n639["Who advances, and what changes<br/><small>Decision</small>"]:::neutral
    n640["Set the repository's settings<br/><small>Entry point</small>"]:::held
    n641["The decisions of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n642["The rules of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n643["GitHub merges once it holds, asked in a session<br/><small>Technical choice</small>"]:::unknown
    n644["GitHub merges once it holds, asked by its command line<br/><small>Technical choice</small>"]:::unknown
    n645["The candidate is checked by programs<br/><small>Obligation</small>"]:::neutral
    n646["The candidate plays the laws<br/><small>Check</small>"]:::held
    n647["The candidate runs on the machine<br/><small>Check</small>"]:::held
    n648["The commands Trame takes from std<br/><small>Technical choice</small>"]:::held
    n649["The commands Trame takes from libs/commands<br/><small>Technical choice</small>"]:::unknown
    n650["What the scenarios run is measured<br/><small>Check</small>"]:::held
    n651["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n652["The candidate engine<br/><small>Artefact</small>"]:::held
    n653["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n654["The engine is verified<br/><small>Obligation</small>"]:::neutral
    n655["How a generation is made<br/><small>Policy</small>"]:::neutral
    n656["The language's generations, on npm<br/><small>Implementation</small>"]:::unknown
    n657["Trame's generations published from a machine<br/><small>Technical choice</small>"]:::unknown
    n658["The graph page<br/><small>Artefact</small>"]:::held
    n659["How the graph page is opened<br/><small>Decision</small>"]:::neutral
    n660["The graph page opens<br/><small>Check</small>"]:::held
    n661["What the scenario of the graph page shows<br/><small>Decision</small>"]:::neutral
    n662["What the graph page is asked<br/><small>Function</small>"]:::held
    n663["How a generation advances<br/><small>Decision</small>"]:::neutral
    n664["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n665["The keys our people declare are those GitHub publishes<br/><small>Check</small>"]:::unknown
    n666["The language serves what it says<br/><small>Obligation</small>"]:::neutral
    n667["The machine has what Trame needs<br/><small>Check</small>"]:::unknown
    n668["How the repository merges into main<br/><small>Decision</small>"]:::neutral
    n669["D2, decided on 4 and 5 December: the repository's site is published on GitHub Pages by its workflow (SiteWorkflow)<br/><small>Amendment</small>"]:::neutral
    n670["C7: libs/access is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n671["C4: libs/signatures is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n672["Trame's maintainers<br/><small>Role</small>"]:::neutral
    n673["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n674["How a change merges<br/><small>Policy</small>"]:::neutral
    n675["The next generation<br/><small>Shipment</small>"]:::held
    n676["How a generation is published on npm<br/><small>Decision</small>"]:::neutral
    n677["The npm workflow<br/><small>Artefact</small>"]:::held
    n678["One site, made from the graphs<br/><small>Architecture decision</small>"]:::unknown
    n679["On npm<br/><small>Shipment</small>"]:::unknown
    n680["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
    n681["Open the graph page<br/><small>Entry point</small>"]:::held
    n682["Trame's settings, as std's commands read them<br/><small>Scenario</small>"]:::held
    n683["Trame's history is read on GitHub<br/><small>Scenario</small>"]:::held
    n684["Trame's history, on GitHub<br/><small>Technical choice</small>"]:::held
    n685["The machines Trame runs on<br/><small>Decision</small>"]:::neutral
    n686["What the machine runs, for Trame<br/><small>Function</small>"]:::unknown
    n687["Trame's page carries its day, and links to its history<br/><small>Architecture decision</small>"]:::held
    n688["Where Trame is, on the machine<br/><small>Technical choice</small>"]:::held
    n689["Where Trame is on GitHub<br/><small>Function</small>"]:::held
    n690["How a version is carried across Trame's repository<br/><small>Function</small>"]:::held
    n691["How Trame's pull requests are opened<br/><small>Function</small>"]:::held
    n692["Trame's settings in the scenarios<br/><small>Technical choice</small>"]:::held
    n693["How Trame's site is made<br/><small>Function</small>"]:::held
    n694["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n695["trame plan runs in the engine<br/><small>Check</small>"]:::unknown
    n696["The workflow that publishes on npm installs nothing besides<br/><small>Removal</small>"]:::neutral
    n697["The pull requests' workflow installs nothing besides<br/><small>Removal</small>"]:::neutral
    n698["The repository brought onto npm by one command<br/><small>Architecture decision</small>"]:::unknown
    n699["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n700["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n701["What a project of Trame's repository reads<br/><small>Function</small>"]:::held
    n702["What a project reads, as the repository says<br/><small>Technical choice</small>"]:::held
    n703["What a project reads is said once<br/><small>Architecture decision</small>"]:::held
    n704["Read the repository's settings<br/><small>Entry point</small>"]:::held
    n705["The repository's projects<br/><small>Decision</small>"]:::neutral
    n706["C7: libs/access is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n707["C4: libs/signatures is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n708["Trame in public: libs/npm is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n709["Trame reads Poselia: its scenarios compile it<br/><small>Amendment</small>"]:::neutral
    n710["Trame reads the application of its scenarios, its own<br/><small>Amendment</small>"]:::neutral
    n711["The repository is read from GitHub<br/><small>Check</small>"]:::unknown
    n712["The repository left by hand, in the scenario<br/><small>Decision</small>"]:::neutral
    n713["The repository as decided<br/><small>Shipment</small>"]:::unknown
    n714["The repository's work on a machine<br/><small>Technical choice</small>"]:::unknown
    n715["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n716["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n717["The SDLC on the machine<br/><small>Technical choice</small>"]:::unknown
    n718["What the programs of Trame's SDLC say<br/><small>Message catalog</small>"]:::neutral
    n719["How the repository is set<br/><small>Policy</small>"]:::neutral
    n720["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
    n721["The repository's site<br/><small>Artefact</small>"]:::unknown
    n722["The way of the site<br/><small>Policy</small>"]:::neutral
    n723["The site Trame takes from std<br/><small>Technical choice</small>"]:::held
    n724["When the site is made on GitHub<br/><small>Decision</small>"]:::neutral
    n725["C7: libs/access is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n726["C4: libs/signatures is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n727["The site on GitHub Pages<br/><small>Shipment</small>"]:::unknown
    n728["What the repository's site holds<br/><small>Decision</small>"]:::neutral
    n729["The site's workflow<br/><small>Artefact</small>"]:::held
    n730["What it states, published<br/><small>Obligation</small>"]:::neutral
    n731["The engine<br/><small>Artefact</small>"]:::unknown
    n732["The engine on npm<br/><small>Architecture decision</small>"]:::unknown
    n733["Trame's repository<br/><small>Decision</small>"]:::neutral
    n734["Trame's SDLC<br/><small>Component</small>"]:::neutral
    n735["What the machine must also have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph shipping["Trame · Shipping"]
    n736["Every way, checked<br/><small>Technical choice</small>"]:::held
    n737["The key git signs with<br/><small>Technical choice</small>"]:::held
    n738["A measure recorded<br/><small>Function</small>"]:::held
    n739["Where measures are kept<br/><small>Decision</small>"]:::neutral
    n740["No key, in the scenarios<br/><small>Technical choice</small>"]:::held
    n741["Our keys, read on GitHub<br/><small>Technical choice</small>"]:::unknown
    n742["Trame's ways of sealing<br/><small>Technical choice</small>"]:::held
    n743["The fingerprint of a program<br/><small>Decision</small>"]:::neutral
    n744["Who a program is given<br/><small>Function</small>"]:::held
    n745["Evidence of the SDLC<br/><small>Function</small>"]:::held
    n746["The ways of sealing, in the scenarios<br/><small>Technical choice</small>"]:::held
    n747["The plan of a run elsewhere<br/><small>Function</small>"]:::held
    n748["Ship only what holds<br/><small>Requirement</small>"]:::held
    n749["Criteria of shipping only what holds<br/><small>Acceptance criteria</small>"]:::held
    n750["Where the SDLC's evidence is kept<br/><small>Decision</small>"]:::neutral
  end
  subgraph standards["Trame · Standards"]
    n751["The inspector protocol<br/><small>Standard</small>"]:::neutral
    n752["Source maps<br/><small>Standard</small>"]:::neutral
    n753["tree-sitter API<br/><small>Standard</small>"]:::neutral
    n754["TypeScript compiler API<br/><small>Standard</small>"]:::neutral
  end
  subgraph syntax["Trame · Syntax"]
    n755["What the engine's analyses answer<br/><small>Decision</small>"]:::neutral
    n756["What a check answered by a query reads<br/><small>Decision</small>"]:::neutral
    n757["Checks of a body<br/><small>Function</small>"]:::held
    n758["Captures<br/><small>Standard</small>"]:::neutral
    n759["Categories of literals<br/><small>Decision</small>"]:::neutral
    n760["How a literal is shown<br/><small>Decision</small>"]:::neutral
    n761["Roles of a literal<br/><small>Message catalog</small>"]:::neutral
    n762["tree-sitter says what it keeps aside<br/><small>Architecture decision</small>"]:::held
    n763["Every language is read alike, with tree-sitter<br/><small>Architecture decision</small>"]:::held
    n764["std's languages, read by the engine<br/><small>Technical choice</small>"]:::held
    n765["Syntax reader<br/><small>Function</small>"]:::held
  end
  subgraph terraform["Trame · Terraform"]
    n766["Attribute<br/><small>Syntax element</small>"]:::held
    n767["Comment<br/><small>Syntax element</small>"]:::held
    n768["Text<br/><small>Syntax element</small>"]:::held
    n769["HCL<br/><small>Standard</small>"]:::neutral
    n770["Value<br/><small>Syntax element</small>"]:::held
    n771["Module call<br/><small>Syntax element</small>"]:::held
    n772["Terraform<br/><small>Language</small>"]:::held
    n773["Checks of a Terraform module<br/><small>Function</small>"]:::held
    n774["What Terraform's resources may do<br/><small>Decision</small>"]:::neutral
    n775["Terraform modules<br/><small>Standard</small>"]:::neutral
    n776["Terraform's types<br/><small>Standard</small>"]:::neutral
    n777["Terraform writer<br/><small>Function</small>"]:::held
  end
  subgraph typescript["Trame · TypeScript"]
    n778["Names of a program<br/><small>Decision</small>"]:::neutral
    n779["TypeScript writer<br/><small>Function</small>"]:::held
  end
  n0 -->|Approves| n620
  n1 -->|Approves| n626
  n2 -->|Approves| n670
  n3 -->|Approves| n671
  n4 -->|Approves| n669
  n5 -->|Approves| n696
  n6 -->|Approves| n697
  n7 -->|Approves| n707
  n8 -->|Approves| n708
  n9 -->|Approves| n709
  n10 -->|Approves| n710
  n11 -->|Approves| n706
  n12 -->|Approves| n108
  n13 -->|Approves| n109
  n14 -->|Approves| n726
  n15 -->|Approves| n725
  n48 -->|Deployed in| n29
  n48 -->|Deployed in| n47
  n48 -->|Depends on| n21
  n52 -->|Serves| n420
  n52 -->|Depends on| n61
  n52 -->|Depends on| n54
  n52 -->|Depends on| n56
  n55 -->|Serves| n420
  n55 -->|Applied by| n56
  n55 -->|Applied by| n52
  n57 -->|Serves| n420
  n57 -->|Applied by| n53
  n57 -->|Applied by| n61
  n57 -->|Applied by| n54
  n57 -->|Applied by| n52
  n58 -->|Serves| n412
  n58 -->|Depends on| n59
  n62 -->|Serves| n412
  n62 -->|Applied by| n63
  n63 -->|In| n17
  n63 -->|Serves| n413
  n64 -->|Verifies| n143
  n64 -->|Verifies| n128
  n64 -->|In| n47
  n64 -->|Depends on| n143
  n64 -->|Depends on| n51
  n64 -->|Depends on| n36
  n64 -->|Depends on| n34
  n64 -->|Depends on| n162
  n64 -->|Depends on| n750
  n64 -->|Depends on| n65
  n64 -->|Depends on| n166
  n64 -->|Depends on| n269
  n66 -->|Verifies| n118
  n66 -->|Verifies| n196
  n66 -->|In| n47
  n66 -->|Depends on| n118
  n66 -->|Depends on| n37
  n66 -->|Depends on| n51
  n66 -->|Depends on| n46
  n66 -->|Depends on| n36
  n66 -->|Depends on| n34
  n66 -->|Depends on| n162
  n66 -->|Depends on| n22
  n66 -->|Depends on| n24
  n66 -->|Depends on| n166
  n66 -->|Depends on| n258
  n66 -->|Depends on| n67
  n66 -->|Depends on| n269
  n68 -->|Verifies| n118
  n68 -->|In| n47
  n68 -->|Depends on| n118
  n68 -->|Depends on| n37
  n68 -->|Depends on| n51
  n68 -->|Depends on| n46
  n68 -->|Depends on| n36
  n68 -->|Depends on| n34
  n68 -->|Depends on| n162
  n68 -->|Depends on| n22
  n68 -->|Depends on| n24
  n68 -->|Depends on| n166
  n68 -->|Depends on| n258
  n68 -->|Depends on| n67
  n68 -->|Depends on| n226
  n68 -->|Depends on| n259
  n68 -->|Depends on| n269
  n71 -->|Verifies| n765
  n71 -->|Verifies| n757
  n71 -->|Verifies| n367
  n71 -->|In| n47
  n71 -->|Depends on| n765
  n71 -->|Depends on| n757
  n71 -->|Depends on| n72
  n71 -->|Depends on| n262
  n71 -->|Depends on| n269
  n74 -->|Verifies| n328
  n74 -->|Verifies| n327
  n74 -->|In| n47
  n74 -->|Depends on| n21
  n74 -->|Depends on| n46
  n74 -->|Depends on| n166
  n74 -->|Depends on| n116
  n74 -->|Depends on| n268
  n74 -->|Depends on| n160
  n74 -->|Depends on| n269
  n75 -->|Verifies| n121
  n75 -->|Verifies| n122
  n75 -->|Verifies| n190
  n75 -->|Verifies| n779
  n75 -->|Verifies| n777
  n75 -->|Verifies| n230
  n75 -->|Verifies| n355
  n75 -->|In| n47
  n75 -->|Depends on| n121
  n75 -->|Depends on| n51
  n75 -->|Depends on| n46
  n75 -->|Depends on| n166
  n75 -->|Depends on| n162
  n75 -->|Depends on| n70
  n75 -->|Depends on| n157
  n75 -->|Depends on| n259
  n75 -->|Depends on| n269
  n76 -->|Verifies| n148
  n76 -->|In| n47
  n76 -->|Depends on| n148
  n76 -->|Depends on| n37
  n76 -->|Depends on| n51
  n76 -->|Depends on| n166
  n76 -->|Depends on| n70
  n76 -->|Depends on| n107
  n76 -->|Depends on| n269
  n77 -->|Verifies| n142
  n77 -->|In| n47
  n77 -->|Depends on| n142
  n77 -->|Depends on| n51
  n77 -->|Depends on| n46
  n77 -->|Depends on| n36
  n77 -->|Depends on| n34
  n77 -->|Depends on| n162
  n77 -->|Depends on| n166
  n77 -->|Depends on| n259
  n77 -->|Depends on| n269
  n78 -->|Verifies| n126
  n78 -->|Verifies| n213
  n78 -->|Verifies| n351
  n78 -->|Verifies| n173
  n78 -->|Verifies| n174
  n78 -->|Verifies| n178
  n78 -->|Verifies| n185
  n78 -->|Verifies| n180
  n78 -->|Verifies| n182
  n78 -->|Verifies| n183
  n78 -->|Verifies| n184
  n78 -->|Verifies| n181
  n78 -->|Verifies| n179
  n78 -->|In| n47
  n78 -->|Depends on| n126
  n78 -->|Depends on| n37
  n78 -->|Depends on| n46
  n78 -->|Depends on| n175
  n78 -->|Depends on| n166
  n78 -->|Depends on| n259
  n78 -->|Depends on| n269
  n79 -->|Verifies| n138
  n79 -->|Verifies| n210
  n79 -->|Verifies| n194
  n79 -->|Verifies| n221
  n79 -->|In| n47
  n79 -->|Depends on| n138
  n79 -->|Depends on| n166
  n79 -->|Depends on| n162
  n79 -->|Depends on| n269
  n80 -->|Verifies| n127
  n80 -->|Verifies| n745
  n80 -->|In| n47
  n80 -->|Depends on| n127
  n80 -->|Depends on| n745
  n80 -->|Depends on| n24
  n80 -->|Depends on| n36
  n80 -->|Depends on| n34
  n80 -->|Depends on| n162
  n80 -->|Depends on| n19
  n80 -->|Depends on| n65
  n80 -->|Depends on| n102
  n80 -->|Depends on| n269
  n81 -->|Verifies| n143
  n81 -->|Verifies| n128
  n81 -->|In| n47
  n81 -->|Depends on| n143
  n81 -->|Depends on| n51
  n81 -->|Depends on| n36
  n81 -->|Depends on| n34
  n81 -->|Depends on| n162
  n81 -->|Depends on| n750
  n81 -->|Depends on| n102
  n81 -->|Depends on| n166
  n81 -->|Depends on| n269
  n82 -->|Verifies| n130
  n82 -->|In| n47
  n82 -->|Depends on| n130
  n82 -->|Depends on| n106
  n82 -->|Depends on| n269
  n83 -->|Verifies| n131
  n83 -->|In| n47
  n83 -->|Depends on| n131
  n83 -->|Depends on| n51
  n83 -->|Depends on| n166
  n83 -->|Depends on| n269
  n84 -->|Verifies| n192
  n84 -->|Verifies| n212
  n84 -->|In| n47
  n84 -->|Depends on| n192
  n84 -->|Depends on| n37
  n84 -->|Depends on| n36
  n84 -->|Depends on| n19
  n84 -->|Depends on| n110
  n84 -->|Depends on| n102
  n84 -->|Depends on| n745
  n84 -->|Depends on| n24
  n84 -->|Depends on| n269
  n85 -->|Verifies| n151
  n85 -->|In| n47
  n85 -->|Depends on| n151
  n85 -->|Depends on| n192
  n85 -->|Depends on| n220
  n85 -->|Depends on| n36
  n85 -->|Depends on| n46
  n85 -->|Depends on| n166
  n85 -->|Depends on| n259
  n85 -->|Depends on| n269
  n86 -->|Verifies| n124
  n86 -->|Verifies| n140
  n86 -->|Verifies| n132
  n86 -->|In| n47
  n86 -->|Depends on| n124
  n86 -->|Depends on| n132
  n86 -->|Depends on| n37
  n86 -->|Depends on| n46
  n86 -->|Depends on| n166
  n86 -->|Depends on| n102
  n86 -->|Depends on| n269
  n87 -->|Verifies| n146
  n87 -->|Verifies| n228
  n87 -->|Verifies| n321
  n87 -->|In| n47
  n87 -->|Depends on| n146
  n87 -->|Depends on| n37
  n87 -->|Depends on| n51
  n87 -->|Depends on| n46
  n87 -->|Depends on| n36
  n87 -->|Depends on| n34
  n87 -->|Depends on| n162
  n87 -->|Depends on| n110
  n87 -->|Depends on| n102
  n87 -->|Depends on| n166
  n87 -->|Depends on| n269
  n87 -->|Depends on| n750
  n88 -->|Verifies| n153
  n88 -->|Verifies| n343
  n88 -->|Verifies| n320
  n88 -->|Verifies| n336
  n88 -->|In| n47
  n88 -->|Depends on| n153
  n88 -->|Depends on| n37
  n88 -->|Depends on| n51
  n88 -->|Depends on| n22
  n88 -->|Depends on| n36
  n88 -->|Depends on| n34
  n88 -->|Depends on| n162
  n88 -->|Depends on| n110
  n88 -->|Depends on| n102
  n88 -->|Depends on| n166
  n88 -->|Depends on| n269
  n88 -->|Depends on| n161
  n88 -->|Depends on| n24
  n89 -->|Verifies| n136
  n89 -->|Verifies| n138
  n89 -->|Verifies| n199
  n89 -->|Verifies| n215
  n89 -->|Verifies| n738
  n89 -->|Verifies| n139
  n89 -->|Verifies| n192
  n89 -->|In| n47
  n89 -->|Depends on| n136
  n89 -->|Depends on| n138
  n89 -->|Depends on| n139
  n89 -->|Depends on| n16
  n89 -->|Depends on| n46
  n89 -->|Depends on| n37
  n89 -->|Depends on| n24
  n89 -->|Depends on| n22
  n89 -->|Depends on| n34
  n89 -->|Depends on| n162
  n89 -->|Depends on| n739
  n89 -->|Depends on| n166
  n89 -->|Depends on| n90
  n89 -->|Depends on| n269
  n91 -->|Verifies| n123
  n91 -->|Verifies| n337
  n91 -->|In| n47
  n91 -->|Depends on| n123
  n91 -->|Depends on| n37
  n91 -->|Depends on| n51
  n91 -->|Depends on| n46
  n91 -->|Depends on| n110
  n91 -->|Depends on| n166
  n91 -->|Depends on| n269
  n91 -->|Depends on| n286
  n92 -->|Verifies| n134
  n92 -->|Verifies| n208
  n92 -->|Verifies| n336
  n92 -->|Verifies| n701
  n92 -->|In| n47
  n92 -->|Depends on| n134
  n92 -->|Depends on| n208
  n92 -->|Depends on| n23
  n92 -->|Depends on| n22
  n92 -->|Depends on| n34
  n92 -->|Depends on| n36
  n92 -->|Depends on| n46
  n92 -->|Depends on| n158
  n92 -->|Depends on| n259
  n92 -->|Depends on| n269
  n93 -->|Verifies| n152
  n93 -->|Verifies| n343
  n93 -->|Verifies| n320
  n93 -->|In| n47
  n93 -->|Depends on| n152
  n93 -->|Depends on| n37
  n93 -->|Depends on| n51
  n93 -->|Depends on| n36
  n93 -->|Depends on| n34
  n93 -->|Depends on| n162
  n93 -->|Depends on| n110
  n93 -->|Depends on| n166
  n93 -->|Depends on| n269
  n94 -->|Verifies| n141
  n94 -->|In| n47
  n94 -->|Depends on| n141
  n94 -->|Depends on| n138
  n94 -->|Depends on| n166
  n94 -->|Depends on| n269
  n95 -->|Verifies| n125
  n95 -->|Verifies| n172
  n95 -->|In| n47
  n95 -->|Depends on| n125
  n95 -->|Depends on| n37
  n95 -->|Depends on| n51
  n95 -->|Depends on| n110
  n95 -->|Depends on| n102
  n95 -->|Depends on| n166
  n95 -->|Depends on| n269
  n96 -->|Verifies| n192
  n96 -->|In| n47
  n96 -->|Depends on| n192
  n96 -->|Depends on| n37
  n96 -->|Depends on| n36
  n96 -->|Depends on| n19
  n96 -->|Depends on| n110
  n96 -->|Depends on| n73
  n96 -->|Depends on| n269
  n97 -->|Verifies| n142
  n97 -->|Verifies| n206
  n97 -->|Verifies| n192
  n97 -->|In| n47
  n97 -->|Depends on| n142
  n97 -->|Depends on| n37
  n97 -->|Depends on| n51
  n97 -->|Depends on| n36
  n97 -->|Depends on| n34
  n97 -->|Depends on| n162
  n97 -->|Depends on| n166
  n97 -->|Depends on| n110
  n97 -->|Depends on| n73
  n97 -->|Depends on| n269
  n99 -->|Verifies| n744
  n99 -->|In| n47
  n99 -->|Depends on| n744
  n99 -->|Depends on| n98
  n99 -->|Depends on| n166
  n99 -->|Depends on| n269
  n100 -->|Verifies| n124
  n100 -->|Verifies| n140
  n100 -->|Verifies| n132
  n100 -->|Verifies| n147
  n100 -->|In| n47
  n100 -->|Depends on| n124
  n100 -->|Depends on| n132
  n100 -->|Depends on| n140
  n100 -->|Depends on| n138
  n100 -->|Depends on| n37
  n100 -->|Depends on| n46
  n100 -->|Depends on| n166
  n100 -->|Depends on| n102
  n100 -->|Depends on| n259
  n100 -->|Depends on| n269
  n101 -->|Verifies| n133
  n101 -->|Verifies| n117
  n101 -->|Verifies| n150
  n101 -->|In| n47
  n101 -->|Depends on| n133
  n101 -->|Depends on| n37
  n101 -->|Depends on| n51
  n101 -->|Depends on| n36
  n101 -->|Depends on| n34
  n101 -->|Depends on| n164
  n101 -->|Depends on| n102
  n101 -->|Depends on| n166
  n101 -->|Depends on| n269
  n101 -->|Depends on| n169
  n101 -->|Depends on| n162
  n103 -->|Verifies| n133
  n103 -->|Verifies| n144
  n103 -->|Verifies| n150
  n103 -->|In| n47
  n103 -->|Depends on| n133
  n103 -->|Depends on| n37
  n103 -->|Depends on| n51
  n103 -->|Depends on| n36
  n103 -->|Depends on| n34
  n103 -->|Depends on| n162
  n103 -->|Depends on| n110
  n103 -->|Depends on| n102
  n103 -->|Depends on| n164
  n103 -->|Depends on| n226
  n103 -->|Depends on| n166
  n103 -->|Depends on| n269
  n103 -->|Depends on| n161
  n103 -->|Depends on| n169
  n104 -->|Verifies| n142
  n104 -->|Verifies| n206
  n104 -->|In| n47
  n104 -->|Depends on| n142
  n104 -->|Depends on| n24
  n104 -->|Depends on| n22
  n104 -->|Depends on| n46
  n104 -->|Depends on| n36
  n104 -->|Depends on| n34
  n104 -->|Depends on| n162
  n104 -->|Depends on| n166
  n104 -->|Depends on| n214
  n104 -->|Depends on| n69
  n104 -->|Depends on| n267
  n104 -->|Depends on| n269
  n105 -->|Verifies| n145
  n105 -->|Verifies| n321
  n105 -->|In| n47
  n105 -->|Depends on| n145
  n105 -->|Depends on| n37
  n105 -->|Depends on| n51
  n105 -->|Depends on| n166
  n105 -->|Depends on| n269
  n105 -->|Depends on| n161
  n105 -->|Depends on| n102
  n108 -->|Amends| n110
  n109 -->|Amends| n102
  n111 -->|Verifies| n149
  n111 -->|Verifies| n143
  n111 -->|Verifies| n128
  n111 -->|Verifies| n745
  n111 -->|Verifies| n129
  n111 -->|Verifies| n216
  n111 -->|Verifies| n747
  n111 -->|Verifies| n329
  n111 -->|Verifies| n196
  n111 -->|In| n47
  n111 -->|Depends on| n149
  n111 -->|Depends on| n143
  n111 -->|Depends on| n37
  n111 -->|Depends on| n51
  n111 -->|Depends on| n46
  n111 -->|Depends on| n36
  n111 -->|Depends on| n34
  n111 -->|Depends on| n23
  n111 -->|Depends on| n24
  n111 -->|Depends on| n192
  n111 -->|Depends on| n19
  n111 -->|Depends on| n260
  n111 -->|Depends on| n162
  n111 -->|Depends on| n750
  n111 -->|Depends on| n110
  n111 -->|Depends on| n102
  n111 -->|Depends on| n166
  n111 -->|Depends on| n269
  n112 -->|Verifies| n149
  n112 -->|Verifies| n216
  n112 -->|In| n47
  n112 -->|Depends on| n149
  n112 -->|Depends on| n37
  n112 -->|Depends on| n46
  n112 -->|Depends on| n36
  n112 -->|Depends on| n34
  n112 -->|Depends on| n23
  n112 -->|Depends on| n24
  n112 -->|Depends on| n192
  n112 -->|Depends on| n19
  n112 -->|Depends on| n216
  n112 -->|Depends on| n259
  n112 -->|Depends on| n162
  n112 -->|Depends on| n750
  n112 -->|Depends on| n110
  n112 -->|Depends on| n102
  n112 -->|Depends on| n166
  n112 -->|Depends on| n269
  n113 -->|Verifies| n773
  n113 -->|In| n47
  n113 -->|Depends on| n765
  n113 -->|Depends on| n772
  n113 -->|Depends on| n773
  n113 -->|Depends on| n114
  n113 -->|Depends on| n269
  n115 -->|Verifies| n119
  n115 -->|Verifies| n120
  n115 -->|Verifies| n318
  n115 -->|In| n47
  n115 -->|Depends on| n119
  n115 -->|Depends on| n51
  n115 -->|Depends on| n36
  n115 -->|Depends on| n34
  n115 -->|Depends on| n166
  n115 -->|Depends on| n69
  n115 -->|Depends on| n269
  n117 -->|Serves| n412
  n117 -->|Depends on| n222
  n117 -->|Depends on| n259
  n118 -->|Serves| n412
  n118 -->|Part of| n48
  n118 -->|Depends on| n138
  n118 -->|Depends on| n196
  n118 -->|Depends on| n166
  n118 -->|Depends on| n162
  n118 -->|Depends on| n225
  n118 -->|Depends on| n223
  n118 -->|Depends on| n315
  n118 -->|Depends on| n357
  n118 -->|Depends on| n167
  n118 -->|Depends on| n38
  n118 -->|Depends on| n23
  n118 -->|Depends on| n22
  n118 -->|Depends on| n24
  n118 -->|Depends on| n34
  n118 -->|Depends on| n25
  n118 -->|Depends on| n197
  n118 -->|Depends on| n45
  n118 -->|Depends on| n259
  n118 -->|Depends on| n258
  n118 -->|Depends on| n226
  n118 -->|Depends on| n227
  n118 -->|Depends on| n229
  n118 -->|Depends on| n228
  n118 -->|Depends on| n19
  n118 -->|Depends on| n212
  n118 -->|Depends on| n161
  n118 -->|Depends on| n230
  n118 -->|Depends on| n164
  n119 -->|Serves| n419
  n119 -->|Part of| n48
  n119 -->|Depends on| n138
  n119 -->|Depends on| n120
  n119 -->|Depends on| n16
  n119 -->|Depends on| n45
  n119 -->|Depends on| n259
  n120 -->|Serves| n419
  n120 -->|Depends on| n138
  n120 -->|Depends on| n207
  n120 -->|Depends on| n35
  n120 -->|Depends on| n214
  n120 -->|Depends on| n212
  n120 -->|Depends on| n162
  n120 -->|Depends on| n34
  n120 -->|Depends on| n259
  n120 -->|Depends on| n154
  n121 -->|Serves| n412
  n121 -->|Part of| n48
  n121 -->|Depends on| n138
  n121 -->|Depends on| n122
  n121 -->|Depends on| n24
  n121 -->|Depends on| n34
  n121 -->|Depends on| n45
  n121 -->|Depends on| n259
  n122 -->|Serves| n412
  n122 -->|Depends on| n138
  n122 -->|Depends on| n190
  n122 -->|Depends on| n259
  n123 -->|Serves| n419
  n123 -->|Part of| n48
  n123 -->|Depends on| n138
  n123 -->|Depends on| n33
  n123 -->|Depends on| n286
  n123 -->|Depends on| n162
  n123 -->|Depends on| n22
  n123 -->|Depends on| n24
  n123 -->|Depends on| n34
  n123 -->|Depends on| n294
  n123 -->|Depends on| n45
  n123 -->|Depends on| n259
  n124 -->|Serves| n412
  n124 -->|Part of| n48
  n124 -->|Depends on| n166
  n124 -->|Depends on| n138
  n124 -->|Depends on| n147
  n124 -->|Depends on| n192
  n124 -->|Depends on| n220
  n124 -->|Depends on| n122
  n124 -->|Depends on| n140
  n124 -->|Depends on| n24
  n124 -->|Depends on| n34
  n124 -->|Depends on| n36
  n124 -->|Depends on| n45
  n124 -->|Depends on| n259
  n124 -->|Depends on| n16
  n124 -->|Depends on| n141
  n124 -->|Depends on| n139
  n125 -->|Serves| n412
  n125 -->|Part of| n48
  n125 -->|Depends on| n138
  n125 -->|Depends on| n190
  n125 -->|Depends on| n122
  n125 -->|Depends on| n18
  n125 -->|Depends on| n172
  n125 -->|Depends on| n297
  n125 -->|Depends on| n171
  n125 -->|Depends on| n22
  n125 -->|Depends on| n24
  n125 -->|Depends on| n34
  n125 -->|Depends on| n45
  n125 -->|Depends on| n259
  n126 -->|Serves| n412
  n126 -->|Part of| n48
  n126 -->|Depends on| n138
  n126 -->|Depends on| n176
  n126 -->|Depends on| n45
  n126 -->|Depends on| n259
  n126 -->|Depends on| n117
  n127 -->|Serves| n748
  n127 -->|Depends on| n745
  n127 -->|Depends on| n22
  n127 -->|Depends on| n34
  n127 -->|Depends on| n259
  n128 -->|Serves| n748
  n128 -->|Depends on| n166
  n128 -->|Depends on| n745
  n128 -->|Depends on| n259
  n129 -->|Serves| n412
  n129 -->|Depends on| n117
  n129 -->|Depends on| n259
  n130 -->|Serves| n412
  n130 -->|Depends on| n50
  n131 -->|Serves| n412
  n131 -->|Part of| n48
  n131 -->|Depends on| n138
  n131 -->|Depends on| n130
  n131 -->|Depends on| n22
  n131 -->|Depends on| n24
  n131 -->|Depends on| n34
  n131 -->|Depends on| n45
  n131 -->|Depends on| n166
  n131 -->|Depends on| n259
  n132 -->|Serves| n412
  n132 -->|Part of| n48
  n132 -->|Depends on| n138
  n132 -->|Depends on| n140
  n132 -->|Depends on| n220
  n132 -->|Depends on| n45
  n132 -->|Depends on| n259
  n133 -->|Serves| n419
  n133 -->|Part of| n48
  n133 -->|Depends on| n138
  n133 -->|Depends on| n162
  n133 -->|Depends on| n212
  n133 -->|Depends on| n35
  n133 -->|Depends on| n164
  n133 -->|Depends on| n226
  n133 -->|Depends on| n22
  n133 -->|Depends on| n24
  n133 -->|Depends on| n34
  n133 -->|Depends on| n45
  n133 -->|Depends on| n259
  n133 -->|Depends on| n36
  n133 -->|Depends on| n166
  n133 -->|Depends on| n144
  n133 -->|Depends on| n161
  n133 -->|Depends on| n117
  n133 -->|Depends on| n140
  n133 -->|Depends on| n150
  n133 -->|Depends on| n196
  n134 -->|Serves| n419
  n134 -->|Part of| n48
  n134 -->|Depends on| n138
  n134 -->|Depends on| n208
  n134 -->|Depends on| n32
  n134 -->|Depends on| n22
  n134 -->|Depends on| n34
  n134 -->|Depends on| n45
  n134 -->|Depends on| n259
  n135 -->|Serves| n419
  n135 -->|Applied by| n208
  n135 -->|Applied by| n134
  n136 -->|Serves| n412
  n136 -->|Part of| n48
  n136 -->|Depends on| n138
  n136 -->|Depends on| n20
  n136 -->|Depends on| n45
  n137 -->|Serves| n420
  n137 -->|Applied by| n136
  n137 -->|Applied by| n199
  n137 -->|Applied by| n738
  n137 -->|Applied by| n739
  n138 -->|Serves| n412
  n138 -->|Depends on| n166
  n138 -->|Depends on| n192
  n138 -->|Depends on| n191
  n138 -->|Depends on| n204
  n138 -->|Depends on| n220
  n138 -->|Depends on| n206
  n138 -->|Depends on| n45
  n138 -->|Depends on| n36
  n138 -->|Depends on| n19
  n138 -->|Depends on| n417
  n138 -->|Depends on| n259
  n138 -->|Depends on| n162
  n138 -->|Depends on| n214
  n138 -->|Depends on| n140
  n138 -->|Depends on| n160
  n138 -->|Depends on| n207
  n138 -->|Depends on| n34
  n138 -->|Depends on| n22
  n138 -->|Depends on| n765
  n138 -->|Depends on| n210
  n138 -->|Depends on| n194
  n138 -->|Depends on| n199
  n138 -->|Depends on| n221
  n138 -->|Depends on| n212
  n139 -->|Serves| n412
  n139 -->|Depends on| n120
  n139 -->|Depends on| n128
  n139 -->|Depends on| n127
  n139 -->|Depends on| n745
  n139 -->|Depends on| n738
  n139 -->|Depends on| n129
  n139 -->|Depends on| n34
  n140 -->|Serves| n412
  n140 -->|Depends on| n222
  n140 -->|Depends on| n259
  n141 -->|Serves| n412
  n141 -->|Depends on| n299
  n141 -->|Depends on| n122
  n141 -->|Depends on| n190
  n141 -->|Depends on| n18
  n141 -->|Depends on| n172
  n141 -->|Depends on| n297
  n141 -->|Depends on| n34
  n141 -->|Depends on| n259
  n142 -->|Serves| n419
  n142 -->|Part of| n48
  n142 -->|Depends on| n138
  n142 -->|Depends on| n206
  n142 -->|Depends on| n24
  n142 -->|Depends on| n45
  n142 -->|Depends on| n259
  n143 -->|Serves| n748
  n143 -->|Part of| n48
  n143 -->|Depends on| n166
  n143 -->|Depends on| n138
  n143 -->|Depends on| n128
  n143 -->|Depends on| n745
  n143 -->|Depends on| n129
  n143 -->|Depends on| n24
  n143 -->|Depends on| n34
  n143 -->|Depends on| n45
  n143 -->|Depends on| n259
  n144 -->|Serves| n419
  n145 -->|Serves| n419
  n145 -->|Part of| n48
  n145 -->|Depends on| n138
  n145 -->|Depends on| n162
  n145 -->|Depends on| n212
  n145 -->|Depends on| n161
  n145 -->|Depends on| n22
  n145 -->|Depends on| n23
  n145 -->|Depends on| n34
  n145 -->|Depends on| n45
  n145 -->|Depends on| n259
  n146 -->|Serves| n419
  n146 -->|Part of| n48
  n146 -->|Depends on| n138
  n146 -->|Depends on| n162
  n146 -->|Depends on| n212
  n146 -->|Depends on| n207
  n146 -->|Depends on| n256
  n146 -->|Depends on| n255
  n146 -->|Depends on| n229
  n146 -->|Depends on| n228
  n146 -->|Depends on| n22
  n146 -->|Depends on| n24
  n146 -->|Depends on| n23
  n146 -->|Depends on| n34
  n146 -->|Depends on| n25
  n146 -->|Depends on| n197
  n146 -->|Depends on| n19
  n146 -->|Depends on| n45
  n146 -->|Depends on| n259
  n146 -->|Depends on| n258
  n146 -->|Depends on| n230
  n146 -->|Depends on| n149
  n146 -->|Depends on| n166
  n147 -->|Serves| n412
  n147 -->|Depends on| n138
  n147 -->|Depends on| n220
  n147 -->|Depends on| n45
  n148 -->|Serves| n412
  n148 -->|Part of| n48
  n148 -->|Depends on| n121
  n148 -->|Depends on| n36
  n149 -->|Serves| n748
  n149 -->|Part of| n48
  n149 -->|Depends on| n166
  n149 -->|Depends on| n138
  n149 -->|Depends on| n125
  n149 -->|Depends on| n190
  n149 -->|Depends on| n122
  n149 -->|Depends on| n745
  n149 -->|Depends on| n129
  n149 -->|Depends on| n747
  n149 -->|Depends on| n748
  n149 -->|Depends on| n18
  n149 -->|Depends on| n172
  n149 -->|Depends on| n743
  n149 -->|Depends on| n36
  n149 -->|Depends on| n140
  n149 -->|Depends on| n22
  n149 -->|Depends on| n24
  n149 -->|Depends on| n34
  n149 -->|Depends on| n45
  n149 -->|Depends on| n196
  n149 -->|Depends on| n259
  n149 -->|Depends on| n141
  n149 -->|Depends on| n765
  n149 -->|Depends on| n744
  n149 -->|Depends on| n139
  n149 -->|Depends on| n16
  n150 -->|Serves| n419
  n150 -->|Depends on| n169
  n150 -->|Depends on| n164
  n150 -->|Depends on| n162
  n150 -->|Depends on| n212
  n150 -->|Depends on| n144
  n150 -->|Depends on| n22
  n150 -->|Depends on| n34
  n150 -->|Depends on| n259
  n151 -->|Serves| n412
  n151 -->|Part of| n48
  n151 -->|Depends on| n138
  n151 -->|Depends on| n192
  n151 -->|Depends on| n220
  n151 -->|Depends on| n204
  n151 -->|Depends on| n45
  n151 -->|Depends on| n259
  n152 -->|Serves| n419
  n152 -->|Part of| n48
  n152 -->|Depends on| n138
  n152 -->|Depends on| n22
  n152 -->|Depends on| n24
  n152 -->|Depends on| n34
  n152 -->|Depends on| n294
  n152 -->|Depends on| n36
  n152 -->|Depends on| n166
  n152 -->|Depends on| n45
  n152 -->|Depends on| n259
  n153 -->|Serves| n419
  n153 -->|Part of| n48
  n153 -->|Depends on| n138
  n153 -->|Depends on| n162
  n153 -->|Depends on| n212
  n153 -->|Depends on| n22
  n153 -->|Depends on| n24
  n153 -->|Depends on| n161
  n153 -->|Depends on| n35
  n153 -->|Depends on| n226
  n153 -->|Depends on| n34
  n153 -->|Depends on| n32
  n153 -->|Depends on| n285
  n153 -->|Depends on| n45
  n153 -->|Depends on| n259
  n153 -->|Depends on| n36
  n153 -->|Depends on| n166
  n153 -->|Depends on| n219
  n159 -->|Amends| n160
  n172 -->|Serves| n412
  n172 -->|Depends on| n30
  n172 -->|Depends on| n170
  n173 -->|Serves| n412
  n173 -->|Depends on| n259
  n174 -->|Implements| n176
  n174 -->|Depends on| n19
  n174 -->|Depends on| n173
  n174 -->|Depends on| n259
  n177 -->|Chooses| n174
  n177 -->|Chooses| n178
  n177 -->|Chooses| n185
  n177 -->|Chooses| n180
  n177 -->|Chooses| n182
  n177 -->|Chooses| n183
  n177 -->|Chooses| n184
  n177 -->|Chooses| n181
  n177 -->|Chooses| n179
  n177 -->|In| n29
  n177 -->|In| n47
  n178 -->|Implements| n176
  n178 -->|Depends on| n23
  n178 -->|Depends on| n22
  n178 -->|Depends on| n24
  n178 -->|Depends on| n34
  n178 -->|Depends on| n175
  n178 -->|Depends on| n173
  n178 -->|Depends on| n259
  n179 -->|Implements| n176
  n179 -->|Depends on| n23
  n179 -->|Depends on| n22
  n179 -->|Depends on| n24
  n179 -->|Depends on| n32
  n179 -->|Depends on| n162
  n179 -->|Depends on| n34
  n179 -->|Depends on| n173
  n179 -->|Depends on| n259
  n180 -->|Implements| n176
  n180 -->|Depends on| n23
  n180 -->|Depends on| n24
  n180 -->|Depends on| n38
  n180 -->|Depends on| n34
  n180 -->|Depends on| n175
  n180 -->|Depends on| n173
  n180 -->|Depends on| n259
  n181 -->|Implements| n176
  n181 -->|Depends on| n33
  n181 -->|Depends on| n36
  n181 -->|Depends on| n173
  n181 -->|Depends on| n259
  n182 -->|Implements| n176
  n182 -->|Depends on| n23
  n182 -->|Depends on| n24
  n182 -->|Depends on| n27
  n182 -->|Depends on| n34
  n182 -->|Depends on| n175
  n182 -->|Depends on| n173
  n182 -->|Depends on| n259
  n183 -->|Implements| n176
  n183 -->|Depends on| n173
  n183 -->|Depends on| n259
  n184 -->|Implements| n176
  n184 -->|Depends on| n19
  n184 -->|Depends on| n175
  n184 -->|Depends on| n173
  n184 -->|Depends on| n259
  n185 -->|Implements| n176
  n185 -->|Depends on| n23
  n185 -->|Depends on| n24
  n185 -->|Depends on| n36
  n185 -->|Depends on| n34
  n185 -->|Depends on| n175
  n185 -->|Depends on| n173
  n185 -->|Depends on| n259
  n186 -->|In| n29
  n186 -->|In| n43
  n186 -->|In| n47
  n186 -->|In| n17
  n186 -->|Serves| n419
  n188 -->|Serves| n419
  n188 -->|Applied by| n186
  n188 -->|Applied by| n265
  n189 -->|Serves| n419
  n190 -->|Serves| n412
  n190 -->|Depends on| n166
  n190 -->|Depends on| n162
  n190 -->|Depends on| n34
  n190 -->|Depends on| n222
  n190 -->|Depends on| n35
  n190 -->|Depends on| n230
  n190 -->|Depends on| n260
  n190 -->|Depends on| n161
  n191 -->|Serves| n412
  n191 -->|Depends on| n155
  n191 -->|Depends on| n211
  n191 -->|Depends on| n214
  n191 -->|Depends on| n35
  n191 -->|Depends on| n162
  n191 -->|Depends on| n270
  n191 -->|Depends on| n216
  n191 -->|Depends on| n166
  n192 -->|Serves| n412
  n192 -->|Depends on| n162
  n192 -->|Depends on| n417
  n192 -->|Depends on| n193
  n192 -->|Depends on| n214
  n192 -->|Depends on| n211
  n192 -->|Depends on| n30
  n192 -->|Depends on| n22
  n192 -->|Depends on| n34
  n192 -->|Depends on| n217
  n192 -->|Depends on| n212
  n192 -->|Depends on| n201
  n192 -->|Depends on| n222
  n192 -->|Depends on| n230
  n192 -->|Depends on| n35
  n192 -->|Depends on| n260
  n192 -->|Depends on| n198
  n192 -->|Depends on| n196
  n192 -->|Depends on| n27
  n192 -->|Depends on| n202
  n192 -->|Depends on| n756
  n192 -->|Depends on| n755
  n192 -->|Depends on| n758
  n192 -->|Depends on| n52
  n192 -->|Depends on| n53
  n192 -->|Depends on| n20
  n193 -->|Serves| n412
  n194 -->|Serves| n412
  n194 -->|Depends on| n166
  n194 -->|Depends on| n215
  n194 -->|Depends on| n19
  n194 -->|Depends on| n267
  n196 -->|Serves| n412
  n196 -->|Depends on| n162
  n196 -->|Depends on| n225
  n196 -->|Depends on| n212
  n196 -->|Depends on| n22
  n196 -->|Depends on| n34
  n196 -->|Depends on| n25
  n196 -->|Depends on| n197
  n198 -->|Serves| n412
  n199 -->|Serves| n412
  n199 -->|Depends on| n166
  n199 -->|Depends on| n215
  n199 -->|Depends on| n267
  n200 -->|Serves| n412
  n201 -->|Serves| n412
  n201 -->|Depends on| n35
  n201 -->|Depends on| n260
  n201 -->|Depends on| n211
  n201 -->|Depends on| n214
  n201 -->|Depends on| n187
  n201 -->|Depends on| n200
  n201 -->|Depends on| n421
  n201 -->|Depends on| n162
  n201 -->|Depends on| n294
  n201 -->|Depends on| n189
  n201 -->|Depends on| n198
  n202 -->|Serves| n412
  n202 -->|Depends on| n417
  n202 -->|Depends on| n260
  n204 -->|Serves| n412
  n204 -->|Depends on| n26
  n204 -->|Depends on| n230
  n204 -->|Depends on| n163
  n204 -->|Depends on| n162
  n204 -->|Depends on| n414
  n204 -->|Depends on| n411
  n204 -->|Depends on| n200
  n204 -->|Depends on| n415
  n204 -->|Depends on| n416
  n204 -->|Depends on| n214
  n204 -->|Depends on| n22
  n204 -->|Depends on| n34
  n204 -->|Depends on| n212
  n204 -->|Depends on| n201
  n204 -->|Depends on| n35
  n204 -->|Depends on| n161
  n204 -->|Depends on| n266
  n204 -->|Depends on| n238
  n204 -->|Depends on| n232
  n204 -->|Depends on| n234
  n204 -->|Depends on| n242
  n204 -->|Depends on| n251
  n204 -->|Depends on| n248
  n204 -->|Depends on| n246
  n204 -->|Depends on| n236
  n205 -->|Serves| n250
  n205 -->|Applied by| n204
  n205 -->|Applied by| n220
  n206 -->|Serves| n419
  n206 -->|Depends on| n162
  n206 -->|Depends on| n214
  n206 -->|Depends on| n22
  n206 -->|Depends on| n34
  n206 -->|Depends on| n35
  n206 -->|Depends on| n267
  n207 -->|Serves| n419
  n207 -->|Depends on| n211
  n207 -->|Depends on| n35
  n207 -->|Depends on| n267
  n208 -->|Serves| n412
  n208 -->|Depends on| n212
  n208 -->|Depends on| n22
  n208 -->|Depends on| n34
  n208 -->|Depends on| n162
  n208 -->|Depends on| n39
  n210 -->|Serves| n412
  n210 -->|Depends on| n162
  n210 -->|Depends on| n410
  n210 -->|Depends on| n209
  n210 -->|Depends on| n19
  n210 -->|Depends on| n207
  n210 -->|Depends on| n220
  n210 -->|Depends on| n265
  n211 -->|Serves| n412
  n211 -->|Depends on| n754
  n212 -->|Serves| n412
  n212 -->|Depends on| n162
  n212 -->|Depends on| n22
  n212 -->|Depends on| n34
  n212 -->|Depends on| n226
  n212 -->|Depends on| n35
  n212 -->|Depends on| n161
  n213 -->|Serves| n412
  n213 -->|Implements| n27
  n213 -->|Depends on| n22
  n213 -->|Depends on| n34
  n213 -->|Depends on| n25
  n213 -->|Depends on| n203
  n213 -->|Depends on| n42
  n214 -->|Serves| n412
  n214 -->|Depends on| n253
  n215 -->|Serves| n412
  n215 -->|Depends on| n36
  n216 -->|Serves| n412
  n216 -->|Depends on| n259
  n217 -->|Serves| n412
  n217 -->|Depends on| n214
  n217 -->|Depends on| n219
  n217 -->|Depends on| n50
  n217 -->|Depends on| n49
  n217 -->|Depends on| n26
  n217 -->|Depends on| n40
  n217 -->|Depends on| n25
  n217 -->|Depends on| n34
  n217 -->|Depends on| n211
  n217 -->|Depends on| n156
  n217 -->|Depends on| n260
  n217 -->|Depends on| n163
  n217 -->|Depends on| n35
  n218 -->|Serves| n419
  n218 -->|Applied by| n201
  n218 -->|Applied by| n220
  n220 -->|Serves| n412
  n220 -->|Depends on| n230
  n220 -->|Depends on| n155
  n220 -->|Depends on| n168
  n220 -->|Depends on| n162
  n220 -->|Depends on| n30
  n220 -->|Depends on| n22
  n220 -->|Depends on| n34
  n220 -->|Depends on| n35
  n220 -->|Depends on| n212
  n220 -->|Depends on| n267
  n220 -->|Depends on| n270
  n220 -->|Depends on| n240
  n220 -->|Depends on| n232
  n220 -->|Depends on| n248
  n220 -->|Depends on| n244
  n221 -->|Serves| n412
  n221 -->|Depends on| n22
  n221 -->|Depends on| n34
  n221 -->|Depends on| n162
  n221 -->|Depends on| n212
  n221 -->|Depends on| n195
  n222 -->|Serves| n412
  n222 -->|Depends on| n165
  n222 -->|Depends on| n162
  n222 -->|Depends on| n34
  n222 -->|Depends on| n35
  n222 -->|Depends on| n230
  n222 -->|Depends on| n260
  n222 -->|Depends on| n198
  n223 -->|Refines| n412
  n224 -->|Accepts| n223
  n228 -->|Serves| n412
  n228 -->|Depends on| n229
  n230 -->|Serves| n412
  n230 -->|Depends on| n765
  n230 -->|Depends on| n757
  n230 -->|Depends on| n779
  n230 -->|Depends on| n772
  n230 -->|Depends on| n775
  n230 -->|Depends on| n777
  n230 -->|Depends on| n773
  n230 -->|Depends on| n30
  n230 -->|Depends on| n22
  n230 -->|Depends on| n34
  n230 -->|Depends on| n262
  n231 -->|Serves| n412
  n231 -->|Applied by| n230
  n232 -->|Refines| n250
  n233 -->|Accepts| n232
  n234 -->|Refines| n250
  n235 -->|Accepts| n234
  n236 -->|Refines| n250
  n237 -->|Accepts| n236
  n238 -->|Refines| n250
  n239 -->|Accepts| n238
  n240 -->|Refines| n250
  n241 -->|Accepts| n240
  n242 -->|Refines| n250
  n243 -->|Accepts| n242
  n244 -->|Refines| n250
  n245 -->|Accepts| n244
  n246 -->|Refines| n248
  n246 -->|Depends on| n248
  n247 -->|Accepts| n246
  n248 -->|Refines| n250
  n249 -->|Accepts| n248
  n251 -->|Refines| n250
  n252 -->|Accepts| n251
  n253 -->|Refines| n422
  n254 -->|Accepts| n253
  n256 -->|Refines| n422
  n257 -->|Accepts| n256
  n258 -->|Written in| n265
  n258 -->|Depends on| n265
  n259 -->|Written in| n265
  n259 -->|Depends on| n265
  n260 -->|Written in| n265
  n260 -->|Depends on| n265
  n261 -->|Serves| n419
  n261 -->|Applied by| n260
  n261 -->|Applied by| n270
  n261 -->|Applied by| n259
  n261 -->|Applied by| n269
  n261 -->|Applied by| n258
  n262 -->|Written in| n265
  n263 -->|Written in| n265
  n264 -->|Written in| n265
  n266 -->|Written in| n265
  n267 -->|Written in| n265
  n268 -->|Written in| n265
  n269 -->|Written in| n265
  n269 -->|Depends on| n265
  n270 -->|Written in| n265
  n270 -->|Depends on| n265
  n271 -->|Written in| n265
  n273 -->|Serves| n419
  n275 -->|Serves| n419
  n277 -->|Serves| n419
  n280 -->|Serves| n419
  n281 -->|Serves| n419
  n283 -->|Serves| n419
  n284 -->|Serves| n419
  n285 -->|Serves| n419
  n287 -->|Serves| n419
  n288 -->|Serves| n419
  n289 -->|Serves| n419
  n294 -->|Serves| n419
  n298 -->|In| n29
  n298 -->|In| n47
  n298 -->|Serves| n413
  n300 -->|Serves| n412
  n300 -->|Applied by| n298
  n301 -->|Depends on| n162
  n302 -->|Chooses| n318
  n302 -->|In| n29
  n302 -->|In| n47
  n302 -->|Serves| n413
  n303 -->|Implements| n49
  n303 -->|Uses| n293
  n303 -->|Uses| n282
  n303 -->|Depends on| n211
  n303 -->|Depends on| n34
  n304 -->|Implements| n49
  n304 -->|Depends on| n50
  n304 -->|Depends on| n211
  n305 -->|Chooses| n348
  n305 -->|In| n29
  n305 -->|In| n47
  n305 -->|Serves| n413
  n306 -->|Implements| n22
  n307 -->|Implements| n23
  n308 -->|Implements| n24
  n309 -->|Chooses| n320
  n309 -->|Chooses| n321
  n309 -->|In| n29
  n311 -->|Chooses| n360
  n311 -->|In| n29
  n311 -->|In| n47
  n311 -->|Serves| n413
  n312 -->|Implements| n18
  n312 -->|Uses| n276
  n313 -->|Chooses| n312
  n313 -->|In| n29
  n313 -->|In| n47
  n313 -->|Serves| n413
  n314 -->|Implements| n36
  n314 -->|Implements| n38
  n314 -->|Implements| n37
  n314 -->|Depends on| n315
  n314 -->|Depends on| n34
  n314 -->|Depends on| n166
  n314 -->|Depends on| n268
  n316 -->|Chooses| n325
  n316 -->|Chooses| n336
  n316 -->|In| n47
  n316 -->|Serves| n413
  n317 -->|Chooses| n327
  n317 -->|Chooses| n355
  n317 -->|Chooses| n337
  n317 -->|Chooses| n314
  n317 -->|In| n47
  n317 -->|Serves| n413
  n318 -->|Implements| n16
  n318 -->|Depends on| n22
  n318 -->|Depends on| n24
  n320 -->|Depends on| n23
  n320 -->|Depends on| n24
  n320 -->|Depends on| n22
  n320 -->|Depends on| n34
  n321 -->|Depends on| n23
  n321 -->|Depends on| n24
  n321 -->|Depends on| n22
  n321 -->|Depends on| n34
  n321 -->|Depends on| n322
  n321 -->|Depends on| n162
  n323 -->|Chooses| n366
  n323 -->|In| n29
  n323 -->|In| n47
  n324 -->|Serves| n413
  n324 -->|Applied by| n366
  n324 -->|Applied by| n323
  n325 -->|Implements| n22
  n325 -->|Implements| n24
  n325 -->|Implements| n23
  n325 -->|Implements| n51
  n325 -->|Depends on| n34
  n325 -->|Depends on| n326
  n325 -->|Depends on| n268
  n327 -->|Implements| n45
  n327 -->|Implements| n46
  n327 -->|Depends on| n319
  n327 -->|Depends on| n268
  n328 -->|Implements| n21
  n328 -->|Depends on| n45
  n328 -->|Depends on| n166
  n328 -->|Depends on| n160
  n328 -->|Depends on| n268
  n329 -->|Implements| n25
  n330 -->|Chooses| n306
  n330 -->|Chooses| n308
  n330 -->|Chooses| n307
  n330 -->|Chooses| n333
  n330 -->|Chooses| n334
  n330 -->|Chooses| n335
  n330 -->|Chooses| n356
  n330 -->|Chooses| n340
  n330 -->|Chooses| n338
  n330 -->|In| n29
  n330 -->|Serves| n413
  n331 -->|Implements| n34
  n332 -->|Chooses| n331
  n332 -->|Chooses| n329
  n332 -->|Chooses| n328
  n332 -->|Chooses| n349
  n332 -->|In| n29
  n332 -->|In| n47
  n332 -->|Serves| n413
  n333 -->|Implements| n36
  n333 -->|Depends on| n365
  n333 -->|Depends on| n167
  n334 -->|Implements| n38
  n334 -->|Depends on| n365
  n335 -->|Implements| n45
  n335 -->|Depends on| n268
  n336 -->|Implements| n32
  n336 -->|Depends on| n24
  n336 -->|Depends on| n34
  n336 -->|Depends on| n162
  n336 -->|Depends on| n285
  n337 -->|Implements| n33
  n338 -->|Implements| n32
  n338 -->|Depends on| n283
  n339 -->|In| n29
  n340 -->|Implements| n33
  n341 -->|Serves| n413
  n341 -->|Applied by| n309
  n341 -->|Applied by| n342
  n341 -->|Applied by| n343
  n342 -->|Chooses| n320
  n342 -->|Chooses| n321
  n342 -->|In| n47
  n344 -->|Chooses| n343
  n344 -->|In| n29
  n344 -->|In| n47
  n344 -->|Serves| n413
  n345 -->|Serves| n413
  n345 -->|Applied by| n309
  n345 -->|Applied by| n339
  n345 -->|Applied by| n359
  n346 -->|Chooses| n347
  n346 -->|In| n29
  n346 -->|In| n47
  n346 -->|Serves| n413
  n347 -->|Implements| n40
  n347 -->|Depends on| n162
  n347 -->|Depends on| n310
  n347 -->|Depends on| n301
  n347 -->|Depends on| n203
  n348 -->|Implements| n50
  n348 -->|Uses| n292
  n348 -->|Uses| n282
  n349 -->|Implements| n26
  n350 -->|Chooses| n213
  n350 -->|In| n29
  n350 -->|In| n47
  n350 -->|Serves| n413
  n351 -->|Implements| n42
  n352 -->|Chooses| n351
  n352 -->|In| n47
  n352 -->|Serves| n413
  n353 -->|Chooses| n354
  n353 -->|In| n29
  n353 -->|Serves| n413
  n354 -->|Implements| n42
  n354 -->|Depends on| n162
  n354 -->|Depends on| n310
  n354 -->|Depends on| n196
  n354 -->|Depends on| n203
  n355 -->|Implements| n19
  n355 -->|Depends on| n357
  n355 -->|Depends on| n358
  n356 -->|Implements| n19
  n356 -->|Depends on| n167
  n359 -->|In| n29
  n360 -->|Implements| n35
  n360 -->|Depends on| n310
  n361 -->|Chooses| n367
  n361 -->|In| n29
  n361 -->|In| n47
  n361 -->|Serves| n413
  n362 -->|Implements| n30
  n362 -->|Uses| n290
  n362 -->|Depends on| n35
  n362 -->|Depends on| n161
  n363 -->|Chooses| n362
  n363 -->|In| n29
  n363 -->|In| n47
  n363 -->|Serves| n413
  n364 -->|Chooses| n303
  n364 -->|In| n29
  n364 -->|In| n47
  n364 -->|Serves| n413
  n366 -->|Implements| n20
  n366 -->|Depends on| n751
  n366 -->|Depends on| n752
  n367 -->|Implements| n44
  n367 -->|Uses| n295
  n367 -->|Uses| n291
  n367 -->|Uses| n279
  n367 -->|Uses| n274
  n367 -->|Uses| n272
  n367 -->|Uses| n296
  n367 -->|Depends on| n268
  n368 -->|Serves| n412
  n368 -->|Applied by| n192
  n368 -->|Applied by| n133
  n369 -->|Serves| n419
  n369 -->|Applied by| n302
  n370 -->|Serves| n419
  n370 -->|Applied by| n192
  n370 -->|Applied by| n204
  n371 -->|Serves| n422
  n371 -->|Applied by| n648
  n371 -->|Applied by| n649
  n372 -->|Serves| n419
  n372 -->|Applied by| n198
  n372 -->|Applied by| n201
  n373 -->|Serves| n412
  n373 -->|Applied by| n125
  n373 -->|Applied by| n171
  n374 -->|Serves| n412
  n374 -->|Applied by| n48
  n374 -->|Applied by| n41
  n374 -->|Applied by| n31
  n374 -->|Applied by| n28
  n375 -->|Serves| n422
  n375 -->|Applied by| n649
  n375 -->|Applied by| n764
  n376 -->|Serves| n420
  n377 -->|Serves| n419
  n377 -->|Applied by| n192
  n377 -->|Applied by| n765
  n378 -->|Serves| n412
  n378 -->|Applied by| n742
  n378 -->|Applied by| n746
  n378 -->|Applied by| n736
  n378 -->|Applied by| n737
  n378 -->|Applied by| n740
  n378 -->|Applied by| n741
  n379 -->|Serves| n412
  n379 -->|Applied by| n118
  n379 -->|Applied by| n223
  n379 -->|Applied by| n624
  n379 -->|Applied by| n621
  n380 -->|Serves| n412
  n380 -->|Applied by| n217
  n380 -->|Applied by| n50
  n380 -->|Applied by| n156
  n381 -->|Serves| n412
  n381 -->|Applied by| n192
  n381 -->|Applied by| n191
  n382 -->|Serves| n419
  n382 -->|Applied by| n206
  n382 -->|Applied by| n142
  n383 -->|Serves| n419
  n383 -->|Applied by| n192
  n383 -->|Applied by| n191
  n383 -->|Applied by| n210
  n383 -->|Applied by| n217
  n383 -->|Applied by| n204
  n384 -->|Serves| n422
  n384 -->|Applied by| n212
  n384 -->|Applied by| n192
  n384 -->|Applied by| n191
  n384 -->|Applied by| n214
  n384 -->|Applied by| n253
  n384 -->|Applied by| n118
  n385 -->|Serves| n422
  n385 -->|Applied by| n212
  n385 -->|Applied by| n204
  n385 -->|Applied by| n153
  n385 -->|Applied by| n146
  n385 -->|Applied by| n256
  n385 -->|Applied by| n255
  n386 -->|Serves| n412
  n386 -->|Applied by| n177
  n386 -->|Applied by| n735
  n387 -->|Serves| n419
  n387 -->|Applied by| n757
  n387 -->|Applied by| n230
  n387 -->|Applied by| n192
  n387 -->|Applied by| n28
  n387 -->|Applied by| n31
  n388 -->|Serves| n412
  n388 -->|Applied by| n204
  n388 -->|Applied by| n192
  n388 -->|Applied by| n212
  n389 -->|Serves| n419
  n389 -->|Applied by| n192
  n389 -->|Applied by| n765
  n390 -->|Serves| n419
  n390 -->|Applied by| n207
  n390 -->|Applied by| n190
  n391 -->|Serves| n412
  n391 -->|Applied by| n191
  n391 -->|Applied by| n201
  n391 -->|Applied by| n220
  n391 -->|Applied by| n41
  n392 -->|Serves| n422
  n392 -->|Applied by| n212
  n392 -->|Applied by| n153
  n392 -->|Applied by| n343
  n392 -->|Applied by| n344
  n392 -->|Applied by| n118
  n392 -->|Applied by| n204
  n392 -->|Applied by| n133
  n393 -->|Serves| n412
  n393 -->|Applied by| n316
  n393 -->|Applied by| n716
  n393 -->|Applied by| n692
  n393 -->|Applied by| n633
  n394 -->|Serves| n412
  n394 -->|Applied by| n35
  n394 -->|Applied by| n163
  n394 -->|Applied by| n157
  n394 -->|Applied by| n204
  n395 -->|Serves| n419
  n395 -->|Applied by| n192
  n395 -->|Applied by| n206
  n395 -->|Applied by| n142
  n396 -->|Serves| n412
  n396 -->|Applied by| n346
  n397 -->|Serves| n419
  n397 -->|Applied by| n192
  n398 -->|Serves| n412
  n398 -->|Applied by| n201
  n398 -->|Applied by| n192
  n399 -->|Serves| n412
  n399 -->|Applied by| n350
  n399 -->|Applied by| n353
  n399 -->|Applied by| n352
  n400 -->|Serves| n412
  n400 -->|Applied by| n222
  n400 -->|Applied by| n201
  n400 -->|Applied by| n192
  n401 -->|Serves| n422
  n401 -->|Applied by| n717
  n401 -->|Applied by| n714
  n401 -->|Applied by| n644
  n401 -->|Applied by| n643
  n402 -->|Serves| n412
  n402 -->|Applied by| n149
  n402 -->|Applied by| n143
  n402 -->|Applied by| n745
  n402 -->|Applied by| n750
  n402 -->|Applied by| n748
  n402 -->|Applied by| n675
  n402 -->|Applied by| n646
  n403 -->|Serves| n413
  n403 -->|Applied by| n332
  n403 -->|Applied by| n330
  n403 -->|Applied by| n317
  n403 -->|Applied by| n313
  n403 -->|Applied by| n361
  n403 -->|Applied by| n363
  n403 -->|Applied by| n305
  n403 -->|Applied by| n311
  n403 -->|Applied by| n599
  n403 -->|Applied by| n600
  n403 -->|Applied by| n606
  n403 -->|Applied by| n605
  n403 -->|Applied by| n603
  n403 -->|Applied by| n602
  n404 -->|Serves| n412
  n404 -->|Applied by| n118
  n404 -->|Applied by| n223
  n404 -->|Applied by| n614
  n404 -->|Applied by| n624
  n404 -->|Applied by| n630
  n405 -->|Serves| n413
  n405 -->|Applied by| n49
  n405 -->|Applied by| n304
  n405 -->|Applied by| n303
  n405 -->|Applied by| n364
  n405 -->|Applied by| n293
  n406 -->|Serves| n412
  n406 -->|Applied by| n192
  n406 -->|Applied by| n222
  n407 -->|Serves| n412
  n407 -->|Applied by| n204
  n407 -->|Applied by| n630
  n408 -->|Serves| n412
  n408 -->|Applied by| n204
  n408 -->|Applied by| n220
  n408 -->|Applied by| n212
  n409 -->|Serves| n419
  n409 -->|Applied by| n765
  n409 -->|Applied by| n757
  n409 -->|Applied by| n260
  n409 -->|Applied by| n262
  n409 -->|Applied by| n266
  n409 -->|Applied by| n270
  n409 -->|Applied by| n267
  n409 -->|Applied by| n259
  n409 -->|Applied by| n258
  n409 -->|Applied by| n268
  n409 -->|Applied by| n269
  n417 -->|Refines| n412
  n418 -->|Accepts| n417
  n423 -->|Releases| n48
  n424 -->|Releases| n48
  n424 -->|Assembled by| n587
  n425 -->|Releases| n48
  n425 -->|Assembled by| n597
  n426 -->|Releases| n48
  n426 -->|Assembled by| n425
  n427 -->|Releases| n48
  n427 -->|Assembled by| n426
  n428 -->|Releases| n48
  n428 -->|Assembled by| n427
  n429 -->|Releases| n48
  n429 -->|Assembled by| n428
  n430 -->|Releases| n48
  n430 -->|Assembled by| n429
  n431 -->|Releases| n48
  n431 -->|Assembled by| n430
  n432 -->|Releases| n48
  n432 -->|Assembled by| n431
  n433 -->|Releases| n48
  n433 -->|Assembled by| n432
  n434 -->|Releases| n48
  n434 -->|Assembled by| n433
  n435 -->|Releases| n48
  n435 -->|Assembled by| n424
  n436 -->|Releases| n48
  n436 -->|Assembled by| n434
  n437 -->|Releases| n48
  n437 -->|Assembled by| n436
  n438 -->|Releases| n48
  n438 -->|Assembled by| n437
  n439 -->|Releases| n48
  n439 -->|Assembled by| n438
  n440 -->|Releases| n48
  n440 -->|Assembled by| n439
  n441 -->|Releases| n48
  n441 -->|Assembled by| n440
  n442 -->|Releases| n48
  n442 -->|Assembled by| n441
  n443 -->|Releases| n48
  n443 -->|Assembled by| n442
  n444 -->|Releases| n48
  n444 -->|Assembled by| n443
  n445 -->|Releases| n48
  n445 -->|Assembled by| n444
  n446 -->|Releases| n48
  n446 -->|Assembled by| n435
  n447 -->|Releases| n48
  n447 -->|Assembled by| n445
  n448 -->|Releases| n48
  n448 -->|Assembled by| n447
  n449 -->|Releases| n48
  n449 -->|Assembled by| n448
  n450 -->|Releases| n48
  n450 -->|Assembled by| n449
  n451 -->|Releases| n48
  n451 -->|Assembled by| n450
  n452 -->|Releases| n48
  n452 -->|Assembled by| n451
  n453 -->|Releases| n48
  n453 -->|Assembled by| n452
  n454 -->|Releases| n48
  n454 -->|Assembled by| n453
  n455 -->|Releases| n48
  n455 -->|Assembled by| n454
  n456 -->|Releases| n48
  n456 -->|Assembled by| n455
  n457 -->|Releases| n48
  n457 -->|Assembled by| n446
  n458 -->|Releases| n48
  n458 -->|Assembled by| n456
  n459 -->|Releases| n48
  n459 -->|Assembled by| n458
  n460 -->|Releases| n48
  n460 -->|Assembled by| n459
  n461 -->|Releases| n48
  n461 -->|Assembled by| n460
  n462 -->|Releases| n48
  n462 -->|Assembled by| n461
  n463 -->|Releases| n48
  n463 -->|Assembled by| n462
  n464 -->|Releases| n48
  n464 -->|Assembled by| n463
  n465 -->|Releases| n48
  n465 -->|Assembled by| n464
  n466 -->|Releases| n48
  n466 -->|Assembled by| n465
  n467 -->|Releases| n48
  n467 -->|Assembled by| n466
  n468 -->|Releases| n48
  n468 -->|Assembled by| n457
  n469 -->|Releases| n48
  n469 -->|Assembled by| n467
  n470 -->|Releases| n48
  n470 -->|Assembled by| n469
  n471 -->|Releases| n48
  n471 -->|Assembled by| n470
  n472 -->|Releases| n48
  n472 -->|Assembled by| n471
  n473 -->|Releases| n48
  n473 -->|Assembled by| n472
  n474 -->|Releases| n48
  n474 -->|Assembled by| n473
  n475 -->|Releases| n48
  n475 -->|Assembled by| n474
  n476 -->|Releases| n48
  n476 -->|Assembled by| n475
  n477 -->|Releases| n48
  n477 -->|Assembled by| n476
  n478 -->|Releases| n48
  n478 -->|Assembled by| n477
  n479 -->|Releases| n48
  n479 -->|Assembled by| n468
  n480 -->|Releases| n48
  n480 -->|Assembled by| n478
  n481 -->|Releases| n48
  n481 -->|Assembled by| n480
  n482 -->|Releases| n48
  n482 -->|Assembled by| n481
  n483 -->|Releases| n48
  n483 -->|Assembled by| n482
  n484 -->|Releases| n48
  n484 -->|Assembled by| n483
  n485 -->|Releases| n48
  n485 -->|Assembled by| n484
  n486 -->|Releases| n48
  n486 -->|Assembled by| n485
  n487 -->|Releases| n48
  n487 -->|Assembled by| n486
  n488 -->|Releases| n48
  n488 -->|Assembled by| n487
  n489 -->|Releases| n48
  n489 -->|Assembled by| n488
  n490 -->|Releases| n48
  n490 -->|Assembled by| n479
  n491 -->|Releases| n48
  n491 -->|Assembled by| n489
  n492 -->|Releases| n48
  n492 -->|Assembled by| n491
  n493 -->|Releases| n48
  n493 -->|Assembled by| n492
  n494 -->|Releases| n48
  n494 -->|Assembled by| n493
  n495 -->|Releases| n48
  n495 -->|Assembled by| n494
  n496 -->|Releases| n48
  n496 -->|Assembled by| n495
  n497 -->|Releases| n48
  n497 -->|Assembled by| n496
  n498 -->|Releases| n48
  n498 -->|Assembled by| n497
  n499 -->|Releases| n48
  n499 -->|Assembled by| n498
  n500 -->|Releases| n48
  n500 -->|Assembled by| n499
  n501 -->|Releases| n48
  n501 -->|Assembled by| n490
  n502 -->|Releases| n48
  n502 -->|Assembled by| n500
  n503 -->|Releases| n48
  n503 -->|Assembled by| n502
  n504 -->|Releases| n48
  n504 -->|Assembled by| n503
  n505 -->|Releases| n48
  n505 -->|Assembled by| n504
  n506 -->|Releases| n48
  n506 -->|Assembled by| n505
  n507 -->|Releases| n48
  n507 -->|Assembled by| n506
  n508 -->|Releases| n48
  n508 -->|Assembled by| n501
  n509 -->|Releases| n48
  n509 -->|Assembled by| n508
  n510 -->|Releases| n48
  n510 -->|Assembled by| n423
  n511 -->|Releases| n48
  n511 -->|Assembled by| n509
  n512 -->|Releases| n48
  n512 -->|Assembled by| n511
  n513 -->|Releases| n48
  n513 -->|Assembled by| n512
  n514 -->|Releases| n48
  n514 -->|Assembled by| n513
  n515 -->|Releases| n48
  n515 -->|Assembled by| n514
  n516 -->|Releases| n48
  n516 -->|Assembled by| n515
  n517 -->|Releases| n48
  n517 -->|Assembled by| n516
  n518 -->|Releases| n48
  n518 -->|Assembled by| n517
  n519 -->|Releases| n48
  n519 -->|Assembled by| n518
  n520 -->|Releases| n48
  n520 -->|Assembled by| n519
  n521 -->|Releases| n48
  n521 -->|Assembled by| n510
  n522 -->|Releases| n48
  n522 -->|Assembled by| n520
  n523 -->|Releases| n48
  n523 -->|Assembled by| n522
  n524 -->|Releases| n48
  n524 -->|Assembled by| n523
  n525 -->|Releases| n48
  n525 -->|Assembled by| n524
  n526 -->|Releases| n48
  n526 -->|Assembled by| n525
  n527 -->|Releases| n48
  n527 -->|Assembled by| n526
  n528 -->|Releases| n48
  n528 -->|Assembled by| n527
  n529 -->|Releases| n48
  n529 -->|Assembled by| n528
  n530 -->|Releases| n48
  n530 -->|Assembled by| n529
  n531 -->|Releases| n48
  n531 -->|Assembled by| n530
  n532 -->|Releases| n48
  n532 -->|Assembled by| n521
  n533 -->|Releases| n48
  n533 -->|Assembled by| n531
  n534 -->|Releases| n48
  n534 -->|Assembled by| n533
  n535 -->|Releases| n48
  n535 -->|Assembled by| n534
  n536 -->|Releases| n48
  n536 -->|Assembled by| n535
  n537 -->|Releases| n48
  n537 -->|Assembled by| n536
  n538 -->|Releases| n48
  n538 -->|Assembled by| n537
  n539 -->|Releases| n48
  n539 -->|Assembled by| n538
  n540 -->|Releases| n48
  n540 -->|Assembled by| n539
  n541 -->|Releases| n48
  n541 -->|Assembled by| n540
  n542 -->|Releases| n48
  n542 -->|Assembled by| n541
  n543 -->|Releases| n48
  n543 -->|Assembled by| n532
  n544 -->|Releases| n48
  n544 -->|Assembled by| n542
  n545 -->|Releases| n48
  n545 -->|Assembled by| n544
  n546 -->|Releases| n48
  n546 -->|Assembled by| n545
  n547 -->|Releases| n48
  n547 -->|Assembled by| n546
  n548 -->|Releases| n48
  n548 -->|Assembled by| n547
  n549 -->|Releases| n48
  n549 -->|Assembled by| n548
  n550 -->|Releases| n48
  n550 -->|Assembled by| n549
  n551 -->|Releases| n48
  n551 -->|Assembled by| n550
  n552 -->|Releases| n48
  n552 -->|Assembled by| n551
  n553 -->|Releases| n48
  n553 -->|Assembled by| n552
  n554 -->|Releases| n48
  n554 -->|Assembled by| n543
  n555 -->|Releases| n48
  n555 -->|Assembled by| n553
  n556 -->|Releases| n48
  n556 -->|Assembled by| n555
  n557 -->|Releases| n48
  n557 -->|Assembled by| n556
  n558 -->|Releases| n48
  n558 -->|Assembled by| n557
  n559 -->|Releases| n48
  n559 -->|Assembled by| n558
  n560 -->|Releases| n48
  n560 -->|Assembled by| n559
  n561 -->|Releases| n48
  n561 -->|Assembled by| n560
  n562 -->|Releases| n48
  n562 -->|Assembled by| n561
  n563 -->|Releases| n48
  n563 -->|Assembled by| n562
  n564 -->|Releases| n48
  n564 -->|Assembled by| n563
  n565 -->|Releases| n48
  n565 -->|Assembled by| n554
  n566 -->|Releases| n48
  n566 -->|Assembled by| n564
  n567 -->|Releases| n48
  n567 -->|Assembled by| n566
  n568 -->|Releases| n48
  n568 -->|Assembled by| n567
  n569 -->|Releases| n48
  n569 -->|Assembled by| n568
  n570 -->|Releases| n48
  n570 -->|Assembled by| n569
  n571 -->|Releases| n48
  n571 -->|Assembled by| n570
  n572 -->|Releases| n48
  n572 -->|Assembled by| n571
  n573 -->|Releases| n48
  n573 -->|Assembled by| n572
  n574 -->|Releases| n48
  n574 -->|Assembled by| n573
  n575 -->|Releases| n48
  n575 -->|Assembled by| n574
  n576 -->|Releases| n48
  n576 -->|Assembled by| n565
  n577 -->|Releases| n48
  n577 -->|Assembled by| n575
  n578 -->|Releases| n48
  n578 -->|Assembled by| n577
  n579 -->|Releases| n48
  n579 -->|Assembled by| n578
  n580 -->|Releases| n48
  n580 -->|Assembled by| n579
  n581 -->|Releases| n48
  n581 -->|Assembled by| n580
  n582 -->|Releases| n48
  n582 -->|Assembled by| n581
  n583 -->|Releases| n48
  n583 -->|Assembled by| n582
  n584 -->|Releases| n48
  n584 -->|Assembled by| n583
  n585 -->|Releases| n48
  n585 -->|Assembled by| n584
  n586 -->|Releases| n48
  n586 -->|Assembled by| n585
  n587 -->|Releases| n48
  n587 -->|Assembled by| n576
  n588 -->|Releases| n48
  n588 -->|Assembled by| n586
  n589 -->|Releases| n48
  n589 -->|Assembled by| n588
  n590 -->|Releases| n48
  n590 -->|Assembled by| n589
  n591 -->|Releases| n48
  n591 -->|Assembled by| n590
  n592 -->|Releases| n48
  n592 -->|Assembled by| n591
  n593 -->|Releases| n48
  n593 -->|Assembled by| n592
  n594 -->|Releases| n48
  n594 -->|Assembled by| n593
  n595 -->|Releases| n48
  n595 -->|Assembled by| n594
  n596 -->|Releases| n48
  n596 -->|Assembled by| n595
  n597 -->|Releases| n48
  n597 -->|Assembled by| n596
  n598 -->|In| n47
  n598 -->|Serves| n413
  n599 -->|In| n29
  n599 -->|In| n47
  n599 -->|Serves| n413
  n600 -->|In| n29
  n600 -->|In| n47
  n600 -->|Serves| n413
  n601 -->|Serves| n412
  n601 -->|Applied by| n41
  n602 -->|In| n29
  n602 -->|In| n47
  n602 -->|Serves| n413
  n603 -->|In| n29
  n603 -->|In| n47
  n603 -->|Serves| n413
  n604 -->|Serves| n413
  n604 -->|Applied by| n599
  n604 -->|Applied by| n600
  n604 -->|Applied by| n606
  n604 -->|Applied by| n605
  n604 -->|Applied by| n603
  n604 -->|Applied by| n602
  n604 -->|Applied by| n598
  n605 -->|In| n29
  n605 -->|In| n47
  n605 -->|Serves| n413
  n606 -->|In| n29
  n606 -->|In| n47
  n606 -->|Serves| n413
  n607 -->|Verifies| n623
  n607 -->|Verifies| n634
  n607 -->|In| n47
  n607 -->|Depends on| n632
  n607 -->|Depends on| n622
  n607 -->|Depends on| n269
  n608 -->|Verifies| n190
  n608 -->|Verifies| n779
  n608 -->|In| n47
  n608 -->|Depends on| n192
  n608 -->|Depends on| n36
  n608 -->|Depends on| n190
  n608 -->|Depends on| n19
  n608 -->|Depends on| n609
  n608 -->|Depends on| n269
  n610 -->|Verifies| n192
  n610 -->|Verifies| n222
  n610 -->|Verifies| n190
  n610 -->|Verifies| n779
  n610 -->|In| n47
  n610 -->|Depends on| n192
  n610 -->|Depends on| n36
  n610 -->|Depends on| n190
  n610 -->|Depends on| n157
  n610 -->|Depends on| n611
  n610 -->|Depends on| n269
  n612 -->|Verifies| n52
  n612 -->|Verifies| n192
  n612 -->|Verifies| n217
  n612 -->|In| n47
  n612 -->|Depends on| n52
  n612 -->|Depends on| n613
  n612 -->|Depends on| n192
  n612 -->|Depends on| n36
  n612 -->|Depends on| n19
  n612 -->|Depends on| n269
  n614 -->|Verifies| n192
  n614 -->|Verifies| n212
  n614 -->|Verifies| n217
  n614 -->|Verifies| n222
  n614 -->|Verifies| n201
  n614 -->|Verifies| n348
  n614 -->|Verifies| n362
  n614 -->|Verifies| n360
  n614 -->|Verifies| n325
  n614 -->|Verifies| n331
  n614 -->|Verifies| n314
  n614 -->|Verifies| n349
  n614 -->|Verifies| n347
  n614 -->|Verifies| n301
  n614 -->|In| n47
  n614 -->|Depends on| n192
  n614 -->|Depends on| n36
  n614 -->|Depends on| n19
  n614 -->|Depends on| n619
  n614 -->|Depends on| n269
  n615 -->|Verifies| n366
  n615 -->|Verifies| n58
  n615 -->|In| n47
  n615 -->|Depends on| n20
  n615 -->|Depends on| n58
  n615 -->|Depends on| n60
  n615 -->|Depends on| n269
  n616 -->|Verifies| n189
  n616 -->|Verifies| n294
  n616 -->|In| n47
  n616 -->|Depends on| n189
  n616 -->|Depends on| n294
  n616 -->|Depends on| n617
  n616 -->|Depends on| n269
  n618 -->|Verifies| n193
  n618 -->|Verifies| n200
  n618 -->|Verifies| n198
  n618 -->|Verifies| n214
  n618 -->|Verifies| n211
  n618 -->|In| n47
  n618 -->|Depends on| n193
  n618 -->|Depends on| n200
  n618 -->|Depends on| n198
  n618 -->|Depends on| n214
  n618 -->|Depends on| n211
  n618 -->|Depends on| n631
  n618 -->|Depends on| n269
  n620 -->|Amends| n619
  n623 -->|Implements| n632
  n623 -->|Depends on| n622
  n624 -->|Verifies| n138
  n624 -->|Verifies| n191
  n624 -->|Verifies| n220
  n624 -->|Verifies| n207
  n624 -->|Verifies| n206
  n624 -->|Verifies| n355
  n624 -->|In| n47
  n624 -->|Depends on| n138
  n624 -->|Depends on| n621
  n624 -->|Depends on| n162
  n624 -->|Depends on| n22
  n624 -->|Depends on| n34
  n624 -->|Depends on| n36
  n624 -->|Depends on| n166
  n624 -->|Depends on| n269
  n626 -->|Amends| n625
  n627 -->|Verifies| n190
  n627 -->|Verifies| n779
  n627 -->|In| n47
  n627 -->|Depends on| n192
  n627 -->|Depends on| n36
  n627 -->|Depends on| n190
  n627 -->|Depends on| n19
  n627 -->|Depends on| n625
  n627 -->|Depends on| n157
  n627 -->|Depends on| n269
  n629 -->|Verifies| n202
  n629 -->|In| n47
  n629 -->|Depends on| n202
  n629 -->|Depends on| n628
  n629 -->|Depends on| n269
  n630 -->|Verifies| n204
  n630 -->|In| n47
  n630 -->|Depends on| n204
  n630 -->|Depends on| n192
  n630 -->|Depends on| n36
  n630 -->|Depends on| n19
  n630 -->|Depends on| n269
  n633 -->|Chooses| n634
  n633 -->|Chooses| n623
  n633 -->|In| n47
  n634 -->|Implements| n632
  n634 -->|Depends on| n622
  n636 -->|Verifies| n304
  n636 -->|Verifies| n303
  n636 -->|In| n47
  n636 -->|Depends on| n49
  n636 -->|Depends on| n304
  n636 -->|Depends on| n219
  n636 -->|Depends on| n635
  n636 -->|Depends on| n36
  n636 -->|Depends on| n34
  n636 -->|Depends on| n269
  n637 -->|Serves| n412
  n637 -->|Part of| n734
  n637 -->|Depends on| n36
  n637 -->|Depends on| n162
  n637 -->|Depends on| n166
  n637 -->|Depends on| n663
  n637 -->|Depends on| n652
  n637 -->|Depends on| n778
  n637 -->|Depends on| n718
  n638 -->|Verifies| n637
  n638 -->|In| n47
  n638 -->|Depends on| n637
  n638 -->|Depends on| n37
  n638 -->|Depends on| n166
  n638 -->|Depends on| n663
  n638 -->|Depends on| n639
  n638 -->|Depends on| n778
  n638 -->|Depends on| n269
  n640 -->|Serves| n412
  n640 -->|Part of| n734
  n640 -->|Depends on| n733
  n640 -->|Depends on| n668
  n640 -->|Depends on| n718
  n641 -->|Serves| n412
  n642 -->|Serves| n412
  n643 -->|In| n43
  n644 -->|In| n29
  n645 -->|Serves| n412
  n646 -->|Checks| n652
  n646 -->|Run by| n151
  n646 -->|Signed by| n672
  n647 -->|Checks| n652
  n647 -->|Run by| n126
  n647 -->|Signed by| n672
  n647 -->|Verifies| n306
  n647 -->|Verifies| n308
  n647 -->|Verifies| n307
  n647 -->|Verifies| n333
  n647 -->|Verifies| n334
  n647 -->|Verifies| n335
  n647 -->|Verifies| n356
  n647 -->|Verifies| n340
  n647 -->|Verifies| n338
  n647 -->|Verifies| n354
  n648 -->|Chooses| n691
  n648 -->|Chooses| n690
  n648 -->|In| n29
  n648 -->|In| n43
  n648 -->|Serves| n412
  n649 -->|In| n29
  n649 -->|Serves| n412
  n650 -->|Signed by| n672
  n651 -->|Serves| n412
  n652 -->|Produced by| n48
  n653 -->|Serves| n412
  n654 -->|Serves| n412
  n655 -->|Its obligations| n654
  n655 -->|Its obligations| n666
  n655 -->|Its obligations| n641
  n655 -->|Its obligations| n645
  n655 -->|Its obligations| n642
  n655 -->|Its obligations| n653
  n655 -->|Its obligations| n651
  n656 -->|Depends on| n228
  n656 -->|Depends on| n22
  n656 -->|Depends on| n23
  n656 -->|Depends on| n34
  n656 -->|Depends on| n162
  n656 -->|Depends on| n161
  n656 -->|Depends on| n164
  n657 -->|Chooses| n656
  n657 -->|In| n29
  n657 -->|Serves| n412
  n660 -->|Checks| n658
  n660 -->|Run by| n681
  n660 -->|Signed by| n672
  n662 -->|Serves| n412
  n664 -->|Ships| n731
  n664 -->|Requires| n667
  n664 -->|Requires| n695
  n664 -->|Requires| n665
  n664 -->|Programs assembled for| n29
  n664 -->|Follows the policy| n674
  n665 -->|Signed by| n672
  n666 -->|Serves| n412
  n667 -->|Signed by| n672
  n667 -->|Verifies| n686
  n669 -->|Amends| n668
  n670 -->|Amends| n668
  n671 -->|Amends| n668
  n671 -->|Replaces| n670
  n673 -->|Serves| n412
  n673 -->|Applied by| n694
  n674 -->|Its obligations| n654
  n674 -->|Its obligations| n642
  n674 -->|Its obligations| n730
  n675 -->|Ships| n652
  n675 -->|Ships| n658
  n675 -->|Requires| n650
  n675 -->|Deployed by| n118
  n675 -->|Programs assembled for| n29
  n675 -->|Follows the policy| n655
  n677 -->|Runs elsewhere| n679
  n677 -->|Its writer's settings| n676
  n678 -->|Serves| n412
  n678 -->|Applied by| n693
  n678 -->|Applied by| n723
  n678 -->|Applied by| n727
  n678 -->|Applied by| n729
  n679 -->|Ships| n731
  n679 -->|Programs assembled for| n29
  n680 -->|Verifies| n681
  n680 -->|Verifies| n662
  n680 -->|In| n47
  n680 -->|Depends on| n681
  n680 -->|Depends on| n658
  n680 -->|Depends on| n662
  n680 -->|Depends on| n718
  n680 -->|Depends on| n661
  n680 -->|Depends on| n269
  n681 -->|Serves| n412
  n681 -->|Part of| n734
  n681 -->|Depends on| n658
  n681 -->|Depends on| n265
  n681 -->|Depends on| n662
  n681 -->|Depends on| n659
  n681 -->|Depends on| n718
  n682 -->|Verifies| n691
  n682 -->|Verifies| n690
  n682 -->|Verifies| n693
  n682 -->|In| n47
  n682 -->|Depends on| n721
  n682 -->|Depends on| n728
  n682 -->|Depends on| n733
  n682 -->|Depends on| n668
  n682 -->|Depends on| n705
  n682 -->|Depends on| n162
  n682 -->|Depends on| n166
  n682 -->|Depends on| n357
  n682 -->|Depends on| n269
  n683 -->|Verifies| n689
  n683 -->|In| n47
  n683 -->|Depends on| n733
  n683 -->|Depends on| n668
  n683 -->|Depends on| n162
  n683 -->|Depends on| n269
  n684 -->|In| n29
  n684 -->|In| n47
  n684 -->|Serves| n412
  n686 -->|Depends on| n685
  n687 -->|Serves| n412
  n687 -->|Applied by| n684
  n687 -->|Applied by| n688
  n688 -->|Chooses| n689
  n688 -->|In| n29
  n688 -->|Serves| n412
  n689 -->|Serves| n412
  n689 -->|Depends on| n733
  n689 -->|Depends on| n668
  n689 -->|Depends on| n162
  n690 -->|Serves| n412
  n690 -->|Depends on| n162
  n690 -->|Depends on| n164
  n690 -->|Depends on| n166
  n690 -->|Depends on| n167
  n690 -->|Depends on| n357
  n690 -->|Depends on| n705
  n691 -->|Serves| n412
  n691 -->|Depends on| n733
  n691 -->|Depends on| n668
  n691 -->|Depends on| n162
  n691 -->|Depends on| n705
  n692 -->|Chooses| n691
  n692 -->|Chooses| n690
  n692 -->|Chooses| n693
  n692 -->|Chooses| n689
  n692 -->|In| n47
  n693 -->|Serves| n412
  n693 -->|Depends on| n721
  n693 -->|Depends on| n728
  n693 -->|Depends on| n705
  n693 -->|Depends on| n162
  n693 -->|Depends on| n166
  n694 -->|In| n29
  n694 -->|In| n43
  n695 -->|Signed by| n672
  n696 -->|Removes| n676
  n697 -->|Removes| n699
  n698 -->|Serves| n412
  n698 -->|Applied by| n657
  n700 -->|Runs elsewhere| n664
  n700 -->|Its writer's settings| n699
  n701 -->|Serves| n419
  n701 -->|Implements| n39
  n701 -->|Depends on| n705
  n701 -->|Depends on| n34
  n702 -->|Chooses| n701
  n702 -->|In| n29
  n702 -->|In| n47
  n702 -->|Serves| n419
  n703 -->|Serves| n419
  n703 -->|Applied by| n702
  n704 -->|Serves| n412
  n704 -->|Part of| n734
  n704 -->|Depends on| n733
  n704 -->|Depends on| n668
  n704 -->|Depends on| n718
  n706 -->|Amends| n705
  n707 -->|Amends| n705
  n707 -->|Replaces| n706
  n708 -->|Amends| n705
  n708 -->|Replaces| n707
  n709 -->|Amends| n705
  n709 -->|Replaces| n708
  n710 -->|Amends| n705
  n710 -->|Replaces| n709
  n711 -->|Run by| n704
  n711 -->|Signed by| n672
  n713 -->|Requires| n711
  n713 -->|Deployed by| n640
  n713 -->|Programs assembled for| n29
  n713 -->|Follows the policy| n719
  n714 -->|In| n29
  n714 -->|In| n43
  n715 -->|Ships| n700
  n715 -->|Ships| n729
  n715 -->|Ships| n677
  n716 -->|In| n47
  n717 -->|In| n29
  n717 -->|In| n43
  n718 -->|Written in| n265
  n719 -->|Its obligations| n654
  n719 -->|Its obligations| n642
  n719 -->|Its obligations| n651
  n720 -->|Verifies| n704
  n720 -->|Verifies| n640
  n720 -->|In| n47
  n720 -->|Depends on| n704
  n720 -->|Depends on| n640
  n720 -->|Depends on| n733
  n720 -->|Depends on| n668
  n720 -->|Depends on| n712
  n720 -->|Depends on| n718
  n720 -->|Depends on| n269
  n722 -->|Its obligations| n642
  n723 -->|Chooses| n693
  n723 -->|In| n29
  n723 -->|Serves| n412
  n725 -->|Amends| n724
  n726 -->|Amends| n724
  n726 -->|Replaces| n725
  n727 -->|Ships| n721
  n727 -->|Programs assembled for| n29
  n727 -->|Follows the policy| n722
  n729 -->|Runs elsewhere| n727
  n729 -->|Its writer's settings| n724
  n729 -->|Makes available, once shipped| n721
  n730 -->|Serves| n419
  n732 -->|Serves| n412
  n732 -->|Applied by| n656
  n732 -->|Applied by| n657
  n732 -->|Applied by| n676
  n734 -->|Deployed in| n29
  n735 -->|Chooses| n686
  n735 -->|In| n29
  n735 -->|In| n43
  n736 -->|In| n29
  n736 -->|In| n47
  n736 -->|Serves| n412
  n737 -->|In| n29
  n737 -->|Serves| n412
  n738 -->|Serves| n412
  n738 -->|Depends on| n162
  n738 -->|Depends on| n739
  n738 -->|Depends on| n22
  n738 -->|Depends on| n34
  n738 -->|Depends on| n259
  n740 -->|In| n47
  n740 -->|Serves| n412
  n741 -->|In| n29
  n741 -->|Serves| n412
  n742 -->|In| n29
  n742 -->|Serves| n412
  n744 -->|Serves| n412
  n744 -->|Depends on| n166
  n745 -->|Serves| n412
  n745 -->|Depends on| n162
  n745 -->|Depends on| n750
  n745 -->|Depends on| n22
  n745 -->|Depends on| n34
  n745 -->|Depends on| n25
  n745 -->|Depends on| n198
  n746 -->|In| n47
  n746 -->|Serves| n412
  n747 -->|Serves| n412
  n747 -->|Depends on| n166
  n747 -->|Depends on| n212
  n747 -->|Depends on| n208
  n747 -->|Depends on| n162
  n747 -->|Depends on| n22
  n747 -->|Depends on| n34
  n748 -->|Refines| n412
  n749 -->|Accepts| n748
  n757 -->|Serves| n412
  n757 -->|Depends on| n163
  n757 -->|Depends on| n262
  n761 -->|Written in| n265
  n762 -->|Serves| n412
  n762 -->|Applied by| n765
  n762 -->|Applied by| n44
  n763 -->|Serves| n412
  n763 -->|Applied by| n765
  n763 -->|Applied by| n757
  n763 -->|Applied by| n44
  n764 -->|In| n29
  n764 -->|In| n47
  n764 -->|Serves| n412
  n765 -->|Serves| n412
  n765 -->|Serves| n419
  n765 -->|Depends on| n44
  n765 -->|Depends on| n758
  n765 -->|Depends on| n761
  n765 -->|Depends on| n759
  n765 -->|Depends on| n760
  n765 -->|Depends on| n753
  n765 -->|Depends on| n22
  n765 -->|Depends on| n26
  n765 -->|Depends on| n40
  n765 -->|Depends on| n162
  n765 -->|Depends on| n34
  n765 -->|Depends on| n25
  n766 -->|Defined by| n769
  n766 -->|Read in| n772
  n766 -->|Depends on| n769
  n767 -->|Defined by| n769
  n767 -->|Read in| n772
  n767 -->|Depends on| n769
  n768 -->|Defined by| n769
  n768 -->|Read in| n772
  n768 -->|Depends on| n769
  n768 -->|Depends on| n772
  n770 -->|Defined by| n769
  n770 -->|Read in| n772
  n770 -->|Depends on| n769
  n770 -->|Depends on| n768
  n771 -->|Defined by| n769
  n771 -->|Read in| n772
  n771 -->|Depends on| n769
  n771 -->|Depends on| n775
  n771 -->|Depends on| n768
  n772 -->|Defined by| n769
  n772 -->|Read by| n765
  n772 -->|Uses| n278
  n773 -->|Serves| n412
  n773 -->|Depends on| n776
  n773 -->|Depends on| n769
  n773 -->|Depends on| n774
  n773 -->|Depends on| n262
  n777 -->|Serves| n412
  n777 -->|Depends on| n769
  n777 -->|Depends on| n775
  n777 -->|Depends on| n162
  n777 -->|Depends on| n767
  n777 -->|Depends on| n768
  n777 -->|Depends on| n770
  n777 -->|Depends on| n766
  n777 -->|Depends on| n771
  n777 -->|Depends on| n34
  n777 -->|Depends on| n35
  n777 -->|Depends on| n262
  n779 -->|Serves| n412
  n779 -->|Depends on| n157
  n779 -->|Depends on| n778
  n779 -->|Depends on| n165
  n779 -->|Depends on| n167
  n779 -->|Depends on| n34
  n779 -->|Depends on| n35
  n779 -->|Depends on| n262
  n40 -.->|Depends on| n42
  n41 -.->|Depends on| n35
  n756 -.->|Depends on| n758
  n670 -.-|Overlaps| n671
  n706 -.-|Overlaps| n707
  n706 -.-|Overlaps| n708
  n706 -.-|Overlaps| n709
  n706 -.-|Overlaps| n710
  n707 -.-|Overlaps| n708
  n707 -.-|Overlaps| n709
  n707 -.-|Overlaps| n710
  n708 -.-|Overlaps| n709
  n708 -.-|Overlaps| n710
  n709 -.-|Overlaps| n710
  n725 -.-|Overlaps| n726
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n0,n1,n2,n3,n4,n5,n6,n7,n8,n9,n10,n11,n12,n13,n14,n15,n108,n109,n159,n620,n626,n669,n670,n671,n696,n697,n706,n707,n708,n709,n710,n725,n726 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
