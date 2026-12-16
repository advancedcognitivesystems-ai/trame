# Layers

*The graph in force on 16 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph appearance["Documents · Appearance"]
    n0["Drawing of the explorer<br/><small>Decision</small>"]:::neutral
    n1["Drawing of a graph<br/><small>Decision</small>"]:::neutral
    n2["Legend of a graph<br/><small>Decision</small>"]:::neutral
    n3["Motion<br/><small>Decision</small>"]:::neutral
    n4["Narrow screen<br/><small>Decision</small>"]:::neutral
    n5["Opacities<br/><small>Decision</small>"]:::neutral
    n6["Page layout<br/><small>Decision</small>"]:::neutral
    n7["Palette<br/><small>Decision</small>"]:::neutral
    n8["Radii<br/><small>Decision</small>"]:::neutral
    n9["Spacing<br/><small>Decision</small>"]:::neutral
    n10["Strokes<br/><small>Decision</small>"]:::neutral
    n11["Drawing of a timeline<br/><small>Decision</small>"]:::neutral
    n12["Type scale<br/><small>Decision</small>"]:::neutral
    n13["Typography<br/><small>Decision</small>"]:::neutral
  end
  subgraph browser["Documents · The page in a browser"]
    n14["Amendments sent to trame dev<br/><small>Implementation</small>"]:::neutral
    n15["The browser's gzip<br/><small>Implementation</small>"]:::neutral
    n16["Evidence sent to trame dev<br/><small>Implementation</small>"]:::neutral
    n17["The globals of the page, and trame dev<br/><small>Implementation</small>"]:::neutral
    n18["Local storage<br/><small>Implementation</small>"]:::neutral
    n19["The browser's window<br/><small>Implementation</small>"]:::neutral
    n20["Decompression<br/><small>Port</small>"]:::neutral
    n21["Explorer of a graph<br/><small>Function</small>"]:::held
    n22["Feed of the graph<br/><small>Port</small>"]:::neutral
    n23["Amendments from the page<br/><small>Port</small>"]:::neutral
    n24["The page in a browser<br/><small>Component</small>"]:::neutral
    n25["Evidence from the page<br/><small>Port</small>"]:::neutral
    n26["Memory of the page<br/><small>Port</small>"]:::neutral
    n27["Window of the page<br/><small>Port</small>"]:::neutral
    n28["Show the graph<br/><small>Entry point</small>"]:::unknown
    n29["The page is assembled<br/><small>Architecture decision</small>"]:::held
  end
  subgraph compositions["Documents · Compositions"]
    n30["Answers in every format<br/><small>Technical choice</small>"]:::neutral
    n31["In the language decided<br/><small>Technical choice</small>"]:::neutral
    n32["Documents in their syntaxes<br/><small>Technical choice</small>"]:::neutral
    n33["The documents' choices, taken whole<br/><small>Architecture decision</small>"]:::neutral
    n34["The page in a browser<br/><small>Technical choice</small>"]:::neutral
    n35["The page made on a machine<br/><small>Technical choice</small>"]:::neutral
  end
  subgraph html["Documents · HTML"]
    n36["Attribute presence<br/><small>Syntax element</small>"]:::held
    n37["Attribute selector<br/><small>Syntax element</small>"]:::held
    n38["Class selector<br/><small>Syntax element</small>"]:::held
    n39["Declaration<br/><small>Syntax element</small>"]:::held
    n40["Rule<br/><small>Syntax element</small>"]:::held
    n41["Variable<br/><small>Syntax element</small>"]:::held
    n42["Custom property<br/><small>Syntax element</small>"]:::held
    n43["DOCTYPE<br/><small>Syntax element</small>"]:::held
    n44["Escaped text<br/><small>Syntax element</small>"]:::held
    n45["Attributes<br/><small>Syntax element</small>"]:::held
    n46["Element over several lines<br/><small>Syntax element</small>"]:::held
    n47["HTML element<br/><small>Syntax element</small>"]:::held
    n48["End tag<br/><small>Syntax element</small>"]:::held
    n49["Heading of a rank<br/><small>Syntax element</small>"]:::held
    n50["Start tag<br/><small>Syntax element</small>"]:::held
    n51["JSON in a script<br/><small>Syntax element</small>"]:::held
    n52["Media feature<br/><small>Syntax element</small>"]:::held
    n53["Media rule<br/><small>Syntax element</small>"]:::held
    n54["Negation<br/><small>Syntax element</small>"]:::held
    n55["Path data<br/><small>Syntax element</small>"]:::held
    n56["Script<br/><small>Syntax element</small>"]:::held
    n57["Selector list<br/><small>Syntax element</small>"]:::held
    n58["Self-closing tag<br/><small>Syntax element</small>"]:::held
  end
  subgraph language["Documents · Language"]
    n59["Dates<br/><small>Function</small>"]:::held
    n60["The language of the documents<br/><small>Port</small>"]:::neutral
    n61["The language the documents are written in<br/><small>Decision</small>"]:::neutral
    n62["In the language decided<br/><small>Function</small>"]:::held
    n63["Lists<br/><small>Function</small>"]:::held
    n64["How a number is written<br/><small>Decision</small>"]:::neutral
    n65["Punctuation<br/><small>Function</small>"]:::held
    n66["The documents speak the views' language<br/><small>Architecture decision</small>"]:::held
    n67["Values with their units<br/><small>Function</small>"]:::held
    n68["The language of the library's words<br/><small>Decision</small>"]:::neutral
  end
  subgraph markdown["Documents · Markdown"]
    n69["Anchor<br/><small>Syntax element</small>"]:::held
    n70["Backtick string<br/><small>Syntax element</small>"]:::held
    n71["Blank line<br/><small>Syntax element</small>"]:::held
    n72["Block quote<br/><small>Syntax element</small>"]:::held
    n73["Sequence of blocks<br/><small>Syntax element</small>"]:::held
    n74["Code block<br/><small>Syntax element</small>"]:::held
    n75["Code span<br/><small>Syntax element</small>"]:::held
    n76["CommonMark<br/><small>Standard</small>"]:::neutral
    n77["Collapsible block<br/><small>Syntax element</small>"]:::held
    n78["Emphasis<br/><small>Syntax element</small>"]:::held
    n79["GitHub Flavored Markdown<br/><small>Standard</small>"]:::neutral
    n80["Heading<br/><small>Syntax element</small>"]:::held
    n81["Link<br/><small>Syntax element</small>"]:::held
    n82["List item<br/><small>Syntax element</small>"]:::held
    n83["Relative reference<br/><small>Syntax element</small>"]:::held
    n84["Small text<br/><small>Syntax element</small>"]:::held
    n85["Strong emphasis<br/><small>Syntax element</small>"]:::held
    n86["Table<br/><small>Syntax element</small>"]:::held
    n87["Table cell<br/><small>Syntax element</small>"]:::held
    n88["Delimiter row<br/><small>Syntax element</small>"]:::held
    n89["Table row<br/><small>Syntax element</small>"]:::held
  end
  subgraph markup["Documents · Documents in the page"]
    n90["Around the documents<br/><small>Decision</small>"]:::neutral
    n91["Documents in the page<br/><small>Decision</small>"]:::neutral
    n92["The explorer of a graph<br/><small>Decision</small>"]:::neutral
    n93["Figures in the page<br/><small>Decision</small>"]:::neutral
  end
  subgraph mermaid["Documents · Mermaid"]
    n94["Class definition<br/><small>Syntax element</small>"]:::held
    n95["Flowchart<br/><small>Syntax element</small>"]:::held
    n96["Gantt chart<br/><small>Syntax element</small>"]:::held
    n97["Name in a Gantt chart<br/><small>Syntax element</small>"]:::held
    n98["Section<br/><small>Syntax element</small>"]:::held
    n99["Task<br/><small>Syntax element</small>"]:::held
    n100["Mermaid<br/><small>Standard</small>"]:::neutral
    n101["Label<br/><small>Syntax element</small>"]:::held
    n102["Link<br/><small>Syntax element</small>"]:::held
    n103["Node<br/><small>Syntax element</small>"]:::held
    n104["Milestone<br/><small>Syntax element</small>"]:::held
    n105["Node style<br/><small>Syntax element</small>"]:::held
    n106["Style properties<br/><small>Syntax element</small>"]:::held
    n107["Subgraph<br/><small>Syntax element</small>"]:::held
  end
  subgraph packages["Documents · Packages"]
    n108["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n109["The judgment<br/><small>Package</small>"]:::neutral
    n110["Trame<br/><small>Package</small>"]:::neutral
    n111["The people of the repository<br/><small>Package</small>"]:::neutral
    n112["std<br/><small>Package</small>"]:::neutral
  end
  subgraph page["Documents · The page"]
    n113["Banner<br/><small>Syntax element</small>"]:::held
    n114["Brand<br/><small>Syntax element</small>"]:::held
    n115["State of the compilation<br/><small>Syntax element</small>"]:::held
    n116["Dates<br/><small>Syntax element</small>"]:::held
    n117["What trame dev serves<br/><small>Decision</small>"]:::neutral
    n118["Head of the document<br/><small>Syntax element</small>"]:::held
    n119["Document picker<br/><small>Syntax element</small>"]:::held
    n120["Arrowheads of the figures<br/><small>Syntax element</small>"]:::held
    n121["Fonts<br/><small>Syntax element</small>"]:::held
    n122["Packing the graph<br/><small>Port</small>"]:::neutral
    n123["gzip, in base64<br/><small>Implementation</small>"]:::held
    n124["Logo<br/><small>Syntax element</small>"]:::held
    n125["Files for tools in the page<br/><small>Decision</small>"]:::neutral
    n126["Main area<br/><small>Syntax element</small>"]:::held
    n127["Rules of a narrow screen<br/><small>Syntax element</small>"]:::held
    n128["Style sheet of a narrow screen<br/><small>Style sheet</small>"]:::neutral
    n129["Navigation<br/><small>Syntax element</small>"]:::held
    n130["A page carries its graph compressed<br/><small>Decision</small>"]:::neutral
    n131["Page<br/><small>Function</small>"]:::held
    n132["Document of the page<br/><small>Syntax element</small>"]:::held
    n133["Regions of the page<br/><small>Decision</small>"]:::neutral
    n134["Scripts of the page<br/><small>Syntax element</small>"]:::held
    n135["Where the page's style sheets are<br/><small>Decision</small>"]:::neutral
    n136["The page's style sheets<br/><small>Port</small>"]:::neutral
    n137["Style sheet of the page<br/><small>Style sheet</small>"]:::neutral
    n138["Words of the page<br/><small>Message catalog</small>"]:::neutral
    n139["The renderings of a document<br/><small>Vocabulary</small>"]:::neutral
    n140["Choice of rendering<br/><small>Syntax element</small>"]:::held
    n141["Style sheets beside the library<br/><small>Implementation</small>"]:::held
    n142["Shell<br/><small>Syntax element</small>"]:::held
    n143["Side bar<br/><small>Syntax element</small>"]:::held
    n144["Style of the standalone document<br/><small>Decision</small>"]:::neutral
    n145["Colours of a status<br/><small>Syntax element</small>"]:::held
    n146["A style sheet writes no value<br/><small>Architecture decision</small>"]:::held
    n147["Theme<br/><small>Syntax element</small>"]:::held
    n148["The page<br/><small>Decision</small>"]:::neutral
  end
  subgraph product["Documents · Product"]
    n149["Documents rendered once, for every project<br/><small>Goal</small>"]:::neutral
    n150["A graph shown in a page, for every project<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Documents · Releases"]
    n151["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n152["Version 0.1.1<br/><small>Release</small>"]:::neutral
    n153["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n154["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n155["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n156["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n157["Version 0.5.1<br/><small>Release</small>"]:::neutral
    n158["Version 0.5.2<br/><small>Release</small>"]:::neutral
    n159["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n160["Version 0.6.1<br/><small>Release</small>"]:::neutral
    n161["Version 0.6.2<br/><small>Release</small>"]:::neutral
    n162["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n163["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n164["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph rendering["Documents · Rendering"]
    n165["Documents at a terminal<br/><small>Function</small>"]:::held
    n166["Documents in Markdown<br/><small>Function</small>"]:::held
    n167["Common rendering<br/><small>Function</small>"]:::held
    n168["Names of the documents<br/><small>Standard</small>"]:::neutral
    n169["Figures of the documents written as files<br/><small>Port</small>"]:::neutral
    n170["Rendering of the files<br/><small>Function</small>"]:::held
    n171["Syntax of the documents written as files<br/><small>Port</small>"]:::neutral
    n172["HTML writer<br/><small>Function</small>"]:::held
    n173["Markdown writer<br/><small>Function</small>"]:::held
    n174["Mermaid diagrams<br/><small>Function</small>"]:::held
    n175["How Mermaid figures are drawn<br/><small>Decision</small>"]:::neutral
    n176["One renderer, its syntax a choice<br/><small>Architecture decision</small>"]:::held
    n177["Figures of the page<br/><small>Port</small>"]:::neutral
    n178["Rendering in the page<br/><small>Function</small>"]:::held
    n179["Syntax of the page<br/><small>Port</small>"]:::neutral
    n180["Plain text writer<br/><small>Function</small>"]:::held
    n181["The renderer<br/><small>Function</small>"]:::held
    n182["Words of the renderers<br/><small>Message catalog</small>"]:::neutral
    n183["Places in a sentence<br/><small>Decision</small>"]:::neutral
    n184["Figures in SVG<br/><small>Function</small>"]:::held
    n185["Figures of the terminal<br/><small>Port</small>"]:::neutral
    n186["Rendering in the terminal<br/><small>Function</small>"]:::held
    n187["Syntax of the terminal<br/><small>Port</small>"]:::neutral
    n188["Figures as text<br/><small>Function</small>"]:::held
    n189["Heading levels of Markdown documents<br/><small>Decision</small>"]:::neutral
  end
  subgraph samples["Documents · Samples"]
    n190["The documents the scenarios render<br/><small>Decision</small>"]:::neutral
    n191["What a view may leave out<br/><small>Decision</small>"]:::neutral
  end
  subgraph scenarios["Documents · Scenarios"]
    n192["Answers written in their formats<br/><small>Scenario</small>"]:::held
    n193["The documents in the page<br/><small>Scenario</small>"]:::held
    n194["The documents, rendered<br/><small>Scenario</small>"]:::held
    n195["What the scenarios read and expect<br/><small>Decision</small>"]:::neutral
    n196["What the scenarios expect<br/><small>Decision</small>"]:::neutral
    n197["What the page expects<br/><small>Decision</small>"]:::neutral
    n198["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n199["Files in Markdown<br/><small>Technical choice</small>"]:::held
    n200["The formats of the answers<br/><small>Technical choice</small>"]:::held
    n201["The scenarios render as a project does<br/><small>Architecture decision</small>"]:::held
    n202["The scenarios' language<br/><small>Technical choice</small>"]:::held
    n203["Read by the engine<br/><small>Technical choice</small>"]:::held
    n204["The language of the documents, written<br/><small>Scenario</small>"]:::held
    n205["A page asked for<br/><small>Decision</small>"]:::neutral
    n206["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n207["The page in HTML<br/><small>Technical choice</small>"]:::held
    n208["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n209["Style sheets read beside the library<br/><small>Technical choice</small>"]:::held
    n210["Figures at a terminal, as text<br/><small>Technical choice</small>"]:::held
    n211["The terminal in text<br/><small>Technical choice</small>"]:::held
    n212["Test<br/><small>Environment</small>"]:::neutral
    n213["The explorer of a large graph<br/><small>Scenario</small>"]:::held
    n214["A page made<br/><small>Scenario</small>"]:::held
    n215["What a view may leave out, rendered<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["Documents · SDLC"]
    n216["Its code verified<br/><small>Obligation</small>"]:::neutral
    n217["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n218["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n219["The next version<br/><small>Shipment</small>"]:::held
    n220["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n221["The npm workflow<br/><small>Artefact</small>"]:::unknown
    n222["On npm<br/><small>Shipment</small>"]:::held
    n223["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n224["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n225["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n226["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n227["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n228["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n229["What it states, published<br/><small>Obligation</small>"]:::neutral
    n230["The renderers of documents<br/><small>Artefact</small>"]:::held
    n231["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Documents · What it takes"]
    n232["Browser<br/><small>Environment</small>"]:::neutral
    n233["commands<br/><small>Package</small>"]:::neutral
    n234["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n235["Local<br/><small>Environment</small>"]:::neutral
    n236["The company's names on npm, chosen<br/><small>Technical choice</small>"]:::unknown
    n237["Our names on npm, here<br/><small>Function</small>"]:::unknown
    n238["npm<br/><small>Package</small>"]:::neutral
    n239["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n240["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::held
    n241["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph text["Documents · Terminal text"]
    n242["Box drawing<br/><small>Standard</small>"]:::neutral
    n243["Code lines<br/><small>Syntax element</small>"]:::held
    n244["Columns<br/><small>Syntax element</small>"]:::held
    n245["Item line<br/><small>Syntax element</small>"]:::held
    n246["Padded cell<br/><small>Syntax element</small>"]:::held
    n247["Path step<br/><small>Syntax element</small>"]:::held
    n248["Columns in the terminal<br/><small>Decision</small>"]:::neutral
    n249["Lines of the terminal<br/><small>Syntax element</small>"]:::held
    n250["Terminal text<br/><small>Decision</small>"]:::neutral
    n251["Tree branch<br/><small>Syntax element</small>"]:::held
  end
  n14 -->|Implements| n23
  n14 -->|Depends on| n148
  n14 -->|Depends on| n117
  n15 -->|Implements| n20
  n15 -->|Depends on| n130
  n16 -->|Implements| n25
  n16 -->|Depends on| n148
  n16 -->|Depends on| n117
  n17 -->|Implements| n22
  n17 -->|Depends on| n148
  n17 -->|Depends on| n117
  n18 -->|Implements| n26
  n18 -->|Depends on| n148
  n19 -->|Implements| n27
  n19 -->|Depends on| n52
  n21 -->|Serves| n150
  n21 -->|Depends on| n148
  n21 -->|Depends on| n91
  n21 -->|Depends on| n93
  n21 -->|Depends on| n92
  n21 -->|Depends on| n0
  n21 -->|Depends on| n47
  n21 -->|Depends on| n50
  n21 -->|Depends on| n58
  n21 -->|Depends on| n55
  n21 -->|Depends on| n39
  n21 -->|Depends on| n44
  n21 -->|Depends on| n167
  n21 -->|Depends on| n138
  n21 -->|Depends on| n182
  n21 -->|Depends on| n65
  n28 -->|Serves| n150
  n28 -->|Part of| n24
  n28 -->|Depends on| n27
  n28 -->|Depends on| n26
  n28 -->|Depends on| n22
  n28 -->|Depends on| n20
  n28 -->|Depends on| n23
  n28 -->|Depends on| n25
  n28 -->|Depends on| n21
  n28 -->|Depends on| n167
  n28 -->|Depends on| n148
  n28 -->|Depends on| n133
  n28 -->|Depends on| n139
  n28 -->|Depends on| n125
  n28 -->|Depends on| n91
  n28 -->|Depends on| n90
  n28 -->|Depends on| n92
  n28 -->|Depends on| n0
  n28 -->|Depends on| n168
  n28 -->|Depends on| n183
  n28 -->|Depends on| n65
  n28 -->|Depends on| n60
  n28 -->|Depends on| n47
  n28 -->|Depends on| n44
  n28 -->|Depends on| n37
  n28 -->|Depends on| n36
  n28 -->|Depends on| n57
  n28 -->|Depends on| n38
  n28 -->|Depends on| n138
  n29 -->|Serves| n150
  n29 -->|Applied by| n24
  n29 -->|Applied by| n21
  n30 -->|Chooses| n165
  n30 -->|Chooses| n166
  n30 -->|Serves| n149
  n31 -->|Chooses| n62
  n31 -->|Serves| n149
  n32 -->|Chooses| n62
  n32 -->|Chooses| n173
  n32 -->|Chooses| n174
  n32 -->|Chooses| n180
  n32 -->|Chooses| n188
  n32 -->|Chooses| n172
  n32 -->|Chooses| n184
  n32 -->|Takes| n31
  n32 -->|Serves| n149
  n33 -->|Serves| n149
  n33 -->|Serves| n150
  n33 -->|Applied by| n31
  n33 -->|Applied by| n32
  n33 -->|Applied by| n30
  n33 -->|Applied by| n35
  n33 -->|Applied by| n34
  n34 -->|Chooses| n62
  n34 -->|Chooses| n19
  n34 -->|Chooses| n18
  n34 -->|Chooses| n17
  n34 -->|Chooses| n14
  n34 -->|Chooses| n16
  n34 -->|Chooses| n15
  n34 -->|Takes| n31
  n34 -->|Serves| n150
  n35 -->|Chooses| n141
  n35 -->|Chooses| n123
  n35 -->|Serves| n150
  n42 -->|Depends on| n39
  n46 -->|Depends on| n50
  n46 -->|Depends on| n48
  n47 -->|Depends on| n50
  n47 -->|Depends on| n48
  n49 -->|Depends on| n47
  n50 -->|Depends on| n45
  n56 -->|Depends on| n47
  n58 -->|Depends on| n45
  n59 -->|Serves| n149
  n59 -->|Depends on| n60
  n62 -->|Serves| n149
  n62 -->|Implements| n60
  n62 -->|Depends on| n61
  n63 -->|Serves| n149
  n63 -->|Depends on| n60
  n65 -->|Serves| n149
  n65 -->|Depends on| n60
  n66 -->|Serves| n149
  n66 -->|Applied by| n59
  n66 -->|Applied by| n63
  n66 -->|Applied by| n65
  n66 -->|Applied by| n67
  n66 -->|Applied by| n62
  n67 -->|Serves| n149
  n67 -->|Depends on| n64
  n69 -->|Depends on| n47
  n70 -->|Defined by| n76
  n70 -->|Depends on| n76
  n71 -->|Defined by| n76
  n71 -->|Depends on| n76
  n72 -->|Defined by| n76
  n72 -->|Depends on| n76
  n73 -->|Defined by| n76
  n73 -->|Depends on| n76
  n73 -->|Depends on| n71
  n74 -->|Defined by| n76
  n74 -->|Depends on| n76
  n74 -->|Depends on| n70
  n75 -->|Defined by| n76
  n75 -->|Depends on| n76
  n75 -->|Depends on| n70
  n77 -->|Depends on| n50
  n77 -->|Depends on| n48
  n77 -->|Depends on| n47
  n77 -->|Depends on| n71
  n78 -->|Defined by| n76
  n78 -->|Depends on| n76
  n80 -->|Defined by| n76
  n80 -->|Depends on| n76
  n81 -->|Defined by| n76
  n81 -->|Depends on| n76
  n82 -->|Defined by| n76
  n82 -->|Depends on| n76
  n84 -->|Depends on| n47
  n85 -->|Defined by| n76
  n85 -->|Depends on| n76
  n86 -->|Defined by| n79
  n86 -->|Depends on| n79
  n86 -->|Depends on| n89
  n86 -->|Depends on| n88
  n87 -->|Defined by| n79
  n87 -->|Depends on| n79
  n87 -->|Depends on| n76
  n88 -->|Defined by| n79
  n88 -->|Depends on| n79
  n89 -->|Defined by| n79
  n89 -->|Depends on| n79
  n89 -->|Depends on| n76
  n94 -->|Defined by| n100
  n94 -->|Depends on| n100
  n94 -->|Depends on| n106
  n95 -->|Defined by| n100
  n95 -->|Depends on| n100
  n96 -->|Defined by| n100
  n96 -->|Depends on| n100
  n97 -->|Defined by| n100
  n97 -->|Depends on| n100
  n98 -->|Defined by| n100
  n98 -->|Depends on| n100
  n98 -->|Depends on| n97
  n99 -->|Defined by| n100
  n99 -->|Depends on| n100
  n99 -->|Depends on| n97
  n101 -->|Defined by| n100
  n101 -->|Depends on| n100
  n102 -->|Defined by| n100
  n102 -->|Depends on| n100
  n102 -->|Depends on| n101
  n103 -->|Defined by| n100
  n103 -->|Depends on| n100
  n103 -->|Depends on| n101
  n104 -->|Defined by| n100
  n104 -->|Depends on| n100
  n104 -->|Depends on| n99
  n105 -->|Defined by| n100
  n105 -->|Depends on| n100
  n105 -->|Depends on| n106
  n106 -->|Defined by| n100
  n106 -->|Depends on| n100
  n107 -->|Defined by| n100
  n107 -->|Depends on| n100
  n107 -->|Depends on| n101
  n108 -->|Serves| n149
  n109 -->|Serves| n149
  n110 -->|Serves| n149
  n111 -->|Serves| n149
  n112 -->|Serves| n149
  n113 -->|Defined by| n148
  n113 -->|Depends on| n148
  n113 -->|Depends on| n133
  n113 -->|Depends on| n47
  n114 -->|Defined by| n148
  n114 -->|Depends on| n148
  n114 -->|Depends on| n124
  n114 -->|Depends on| n46
  n114 -->|Depends on| n47
  n115 -->|Defined by| n148
  n115 -->|Depends on| n148
  n115 -->|Depends on| n133
  n115 -->|Depends on| n47
  n116 -->|Defined by| n148
  n116 -->|Depends on| n148
  n116 -->|Depends on| n133
  n116 -->|Depends on| n46
  n116 -->|Depends on| n47
  n118 -->|Defined by| n148
  n118 -->|Depends on| n148
  n118 -->|Depends on| n133
  n118 -->|Depends on| n46
  n118 -->|Depends on| n47
  n118 -->|Depends on| n140
  n119 -->|Defined by| n148
  n119 -->|Depends on| n148
  n119 -->|Depends on| n133
  n119 -->|Depends on| n46
  n119 -->|Depends on| n47
  n120 -->|Defined by| n148
  n120 -->|Depends on| n148
  n120 -->|Depends on| n93
  n120 -->|Depends on| n1
  n120 -->|Depends on| n46
  n120 -->|Depends on| n47
  n120 -->|Depends on| n58
  n120 -->|Depends on| n55
  n121 -->|Depends on| n50
  n123 -->|Implements| n122
  n123 -->|Depends on| n130
  n124 -->|Defined by| n148
  n124 -->|Depends on| n148
  n124 -->|Depends on| n7
  n124 -->|Depends on| n46
  n124 -->|Depends on| n47
  n124 -->|Depends on| n58
  n124 -->|Depends on| n41
  n126 -->|Defined by| n148
  n126 -->|Depends on| n148
  n126 -->|Depends on| n133
  n126 -->|Depends on| n46
  n126 -->|Depends on| n47
  n126 -->|Depends on| n113
  n126 -->|Depends on| n118
  n127 -->|Defined by| n148
  n127 -->|Depends on| n148
  n127 -->|Depends on| n53
  n127 -->|Depends on| n52
  n128 -->|Uses the variables of| n9
  n128 -->|Uses the variables of| n12
  n128 -->|Uses the variables of| n6
  n128 -->|Styles| n131
  n129 -->|Defined by| n148
  n129 -->|Depends on| n148
  n129 -->|Depends on| n133
  n129 -->|Depends on| n47
  n131 -->|Serves| n150
  n131 -->|Depends on| n144
  n131 -->|Depends on| n7
  n131 -->|Depends on| n13
  n131 -->|Depends on| n4
  n131 -->|Depends on| n9
  n131 -->|Depends on| n8
  n131 -->|Depends on| n12
  n131 -->|Depends on| n5
  n131 -->|Depends on| n10
  n131 -->|Depends on| n3
  n131 -->|Depends on| n6
  n131 -->|Depends on| n136
  n131 -->|Depends on| n142
  n131 -->|Depends on| n147
  n131 -->|Depends on| n145
  n131 -->|Depends on| n127
  n131 -->|Depends on| n121
  n131 -->|Depends on| n134
  n131 -->|Depends on| n132
  n131 -->|Depends on| n40
  n131 -->|Depends on| n39
  n131 -->|Depends on| n138
  n131 -->|Depends on| n60
  n132 -->|Defined by| n148
  n132 -->|Depends on| n148
  n132 -->|Depends on| n43
  n132 -->|Depends on| n50
  n132 -->|Depends on| n48
  n132 -->|Depends on| n47
  n134 -->|Defined by| n148
  n134 -->|Depends on| n148
  n134 -->|Depends on| n56
  n134 -->|Depends on| n51
  n137 -->|Uses the variables of| n7
  n137 -->|Uses the variables of| n13
  n137 -->|Uses the variables of| n9
  n137 -->|Uses the variables of| n8
  n137 -->|Uses the variables of| n12
  n137 -->|Uses the variables of| n5
  n137 -->|Uses the variables of| n10
  n137 -->|Uses the variables of| n3
  n137 -->|Uses the variables of| n6
  n137 -->|Styles| n131
  n138 -->|Written in| n68
  n138 -->|Depends on| n68
  n140 -->|Defined by| n148
  n140 -->|Depends on| n148
  n140 -->|Depends on| n139
  n140 -->|Depends on| n133
  n140 -->|Depends on| n46
  n140 -->|Depends on| n47
  n141 -->|Implements| n136
  n141 -->|Depends on| n135
  n142 -->|Defined by| n148
  n142 -->|Depends on| n148
  n142 -->|Depends on| n46
  n142 -->|Depends on| n143
  n142 -->|Depends on| n126
  n142 -->|Depends on| n120
  n143 -->|Defined by| n148
  n143 -->|Depends on| n148
  n143 -->|Depends on| n46
  n143 -->|Depends on| n114
  n143 -->|Depends on| n115
  n143 -->|Depends on| n116
  n143 -->|Depends on| n129
  n143 -->|Depends on| n119
  n145 -->|Defined by| n148
  n145 -->|Depends on| n148
  n145 -->|Depends on| n40
  n145 -->|Depends on| n39
  n145 -->|Depends on| n41
  n145 -->|Depends on| n38
  n146 -->|Serves| n150
  n146 -->|Applied by| n137
  n146 -->|Applied by| n128
  n146 -->|Applied by| n147
  n146 -->|Applied by| n127
  n146 -->|Applied by| n131
  n147 -->|Defined by| n148
  n147 -->|Depends on| n148
  n147 -->|Depends on| n40
  n147 -->|Depends on| n53
  n147 -->|Depends on| n52
  n147 -->|Depends on| n37
  n147 -->|Depends on| n54
  n147 -->|Depends on| n42
  n147 -->|Depends on| n39
  n151 -->|Serves| n149
  n152 -->|Serves| n149
  n153 -->|Serves| n149
  n154 -->|Serves| n149
  n155 -->|Serves| n149
  n156 -->|Serves| n149
  n156 -->|Serves| n150
  n157 -->|Serves| n149
  n157 -->|Serves| n150
  n158 -->|Serves| n149
  n158 -->|Serves| n150
  n159 -->|Serves| n149
  n159 -->|Serves| n150
  n160 -->|Serves| n149
  n160 -->|Serves| n150
  n161 -->|Serves| n149
  n161 -->|Serves| n150
  n162 -->|Serves| n149
  n162 -->|Serves| n150
  n163 -->|Serves| n149
  n163 -->|Serves| n150
  n164 -->|Serves| n149
  n164 -->|Serves| n150
  n165 -->|Serves| n149
  n165 -->|Depends on| n186
  n166 -->|Serves| n149
  n166 -->|Depends on| n170
  n167 -->|Serves| n149
  n167 -->|Depends on| n183
  n167 -->|Depends on| n59
  n167 -->|Depends on| n63
  n167 -->|Depends on| n182
  n167 -->|Depends on| n67
  n168 -->|Serves| n150
  n170 -->|Serves| n149
  n170 -->|Depends on| n181
  n170 -->|Depends on| n171
  n172 -->|Serves| n150
  n172 -->|Implements| n179
  n172 -->|Depends on| n177
  n172 -->|Depends on| n91
  n172 -->|Depends on| n148
  n172 -->|Depends on| n47
  n172 -->|Depends on| n49
  n172 -->|Depends on| n44
  n172 -->|Depends on| n65
  n172 -->|Depends on| n183
  n172 -->|Depends on| n182
  n173 -->|Serves| n149
  n173 -->|Implements| n171
  n173 -->|Depends on| n169
  n173 -->|Depends on| n189
  n173 -->|Depends on| n65
  n173 -->|Depends on| n73
  n173 -->|Depends on| n80
  n173 -->|Depends on| n82
  n173 -->|Depends on| n72
  n173 -->|Depends on| n74
  n173 -->|Depends on| n78
  n173 -->|Depends on| n85
  n173 -->|Depends on| n75
  n173 -->|Depends on| n81
  n173 -->|Depends on| n83
  n173 -->|Depends on| n87
  n173 -->|Depends on| n86
  n173 -->|Depends on| n69
  n173 -->|Depends on| n77
  n173 -->|Depends on| n182
  n174 -->|Serves| n149
  n174 -->|Implements| n169
  n174 -->|Depends on| n100
  n174 -->|Depends on| n175
  n174 -->|Depends on| n7
  n174 -->|Depends on| n84
  n174 -->|Depends on| n95
  n174 -->|Depends on| n103
  n174 -->|Depends on| n107
  n174 -->|Depends on| n102
  n174 -->|Depends on| n94
  n174 -->|Depends on| n105
  n174 -->|Depends on| n96
  n174 -->|Depends on| n98
  n174 -->|Depends on| n99
  n174 -->|Depends on| n104
  n174 -->|Depends on| n59
  n174 -->|Depends on| n182
  n176 -->|Serves| n149
  n176 -->|Applied by| n181
  n176 -->|Applied by| n170
  n176 -->|Applied by| n186
  n176 -->|Applied by| n178
  n176 -->|Applied by| n173
  n176 -->|Applied by| n180
  n176 -->|Applied by| n172
  n176 -->|Applied by| n174
  n176 -->|Applied by| n188
  n176 -->|Applied by| n184
  n178 -->|Serves| n150
  n178 -->|Depends on| n181
  n178 -->|Depends on| n179
  n180 -->|Serves| n149
  n180 -->|Implements| n187
  n180 -->|Depends on| n185
  n180 -->|Depends on| n250
  n180 -->|Depends on| n248
  n180 -->|Depends on| n65
  n180 -->|Depends on| n246
  n180 -->|Depends on| n244
  n180 -->|Depends on| n245
  n180 -->|Depends on| n243
  n180 -->|Depends on| n249
  n180 -->|Depends on| n182
  n181 -->|Serves| n149
  n181 -->|Depends on| n167
  n181 -->|Depends on| n182
  n182 -->|Written in| n68
  n184 -->|Serves| n150
  n184 -->|Implements| n177
  n184 -->|Depends on| n91
  n184 -->|Depends on| n93
  n184 -->|Depends on| n148
  n184 -->|Depends on| n1
  n184 -->|Depends on| n11
  n184 -->|Depends on| n2
  n184 -->|Depends on| n47
  n184 -->|Depends on| n58
  n184 -->|Depends on| n55
  n184 -->|Depends on| n39
  n184 -->|Depends on| n44
  n184 -->|Depends on| n167
  n184 -->|Depends on| n59
  n184 -->|Depends on| n138
  n184 -->|Depends on| n182
  n184 -->|Depends on| n65
  n186 -->|Serves| n149
  n186 -->|Depends on| n181
  n186 -->|Depends on| n187
  n188 -->|Serves| n149
  n188 -->|Implements| n185
  n188 -->|Depends on| n167
  n188 -->|Depends on| n248
  n188 -->|Depends on| n65
  n188 -->|Depends on| n246
  n188 -->|Depends on| n244
  n188 -->|Depends on| n251
  n188 -->|Depends on| n247
  n188 -->|Depends on| n59
  n188 -->|Depends on| n182
  n192 -->|Verifies| n165
  n192 -->|Verifies| n166
  n192 -->|In| n212
  n192 -->|Depends on| n167
  n192 -->|Depends on| n190
  n192 -->|Depends on| n196
  n192 -->|Depends on| n208
  n193 -->|Verifies| n178
  n193 -->|Verifies| n172
  n193 -->|Verifies| n184
  n193 -->|In| n212
  n193 -->|Depends on| n178
  n193 -->|Depends on| n190
  n193 -->|Depends on| n197
  n193 -->|Depends on| n208
  n194 -->|Verifies| n167
  n194 -->|Verifies| n181
  n194 -->|Verifies| n170
  n194 -->|Verifies| n186
  n194 -->|Verifies| n173
  n194 -->|Verifies| n180
  n194 -->|Verifies| n174
  n194 -->|Verifies| n188
  n194 -->|In| n212
  n194 -->|Depends on| n170
  n194 -->|Depends on| n186
  n194 -->|Depends on| n167
  n194 -->|Depends on| n190
  n194 -->|Depends on| n196
  n194 -->|Depends on| n208
  n198 -->|Chooses| n174
  n198 -->|In| n212
  n198 -->|Serves| n149
  n199 -->|Chooses| n173
  n199 -->|In| n212
  n199 -->|Serves| n149
  n200 -->|Chooses| n165
  n200 -->|Chooses| n166
  n200 -->|In| n212
  n200 -->|Serves| n149
  n201 -->|Serves| n149
  n201 -->|Applied by| n202
  n201 -->|Applied by| n199
  n201 -->|Applied by| n198
  n201 -->|Applied by| n211
  n201 -->|Applied by| n210
  n201 -->|Applied by| n203
  n201 -->|Applied by| n200
  n201 -->|Applied by| n207
  n201 -->|Applied by| n206
  n201 -->|Applied by| n209
  n202 -->|Chooses| n62
  n202 -->|In| n212
  n202 -->|Serves| n149
  n203 -->|In| n212
  n203 -->|Serves| n149
  n204 -->|Verifies| n59
  n204 -->|Verifies| n63
  n204 -->|Verifies| n65
  n204 -->|Verifies| n67
  n204 -->|Verifies| n62
  n204 -->|In| n212
  n204 -->|Depends on| n59
  n204 -->|Depends on| n63
  n204 -->|Depends on| n65
  n204 -->|Depends on| n67
  n204 -->|Depends on| n61
  n204 -->|Depends on| n195
  n204 -->|Depends on| n208
  n206 -->|Chooses| n184
  n206 -->|In| n212
  n206 -->|Serves| n150
  n207 -->|Chooses| n172
  n207 -->|In| n212
  n207 -->|Serves| n150
  n208 -->|Written in| n68
  n209 -->|Chooses| n141
  n209 -->|In| n212
  n209 -->|Serves| n150
  n210 -->|Chooses| n188
  n210 -->|In| n212
  n210 -->|Serves| n149
  n211 -->|Chooses| n180
  n211 -->|In| n212
  n211 -->|Serves| n149
  n213 -->|Verifies| n21
  n213 -->|In| n212
  n213 -->|Depends on| n21
  n213 -->|Depends on| n190
  n213 -->|Depends on| n138
  n213 -->|Depends on| n44
  n213 -->|Depends on| n208
  n214 -->|Verifies| n131
  n214 -->|Verifies| n141
  n214 -->|In| n212
  n214 -->|Depends on| n131
  n214 -->|Depends on| n205
  n214 -->|Depends on| n134
  n214 -->|Depends on| n43
  n214 -->|Depends on| n138
  n214 -->|Depends on| n208
  n215 -->|Verifies| n167
  n215 -->|Verifies| n181
  n215 -->|Verifies| n170
  n215 -->|Verifies| n186
  n215 -->|Verifies| n178
  n215 -->|Verifies| n173
  n215 -->|Verifies| n180
  n215 -->|Verifies| n172
  n215 -->|Verifies| n174
  n215 -->|Verifies| n188
  n215 -->|Verifies| n184
  n215 -->|Verifies| n21
  n215 -->|In| n212
  n215 -->|Depends on| n170
  n215 -->|Depends on| n186
  n215 -->|Depends on| n178
  n215 -->|Depends on| n167
  n215 -->|Depends on| n21
  n215 -->|Depends on| n191
  n215 -->|Depends on| n190
  n215 -->|Depends on| n1
  n215 -->|Depends on| n92
  n215 -->|Depends on| n138
  n215 -->|Depends on| n44
  n215 -->|Depends on| n208
  n216 -->|Serves| n149
  n217 -->|Serves| n149
  n218 -->|Serves| n149
  n218 -->|Applied by| n223
  n219 -->|Ships| n230
  n219 -->|Follows the policy| n231
  n221 -->|Runs elsewhere| n222
  n221 -->|Its writer's settings| n220
  n222 -->|Ships| n230
  n222 -->|Programs assembled for| n235
  n223 -->|In| n235
  n224 -->|Serves| n149
  n226 -->|Runs elsewhere| n219
  n226 -->|Its writer's settings| n225
  n227 -->|Serves| n149
  n228 -->|Ships| n226
  n228 -->|Ships| n221
  n229 -->|Serves| n149
  n231 -->|Its obligations| n216
  n231 -->|Its obligations| n227
  n231 -->|Its obligations| n217
  n231 -->|Its obligations| n224
  n231 -->|Its obligations| n229
  n233 -->|Serves| n149
  n234 -->|Chooses| n62
  n234 -->|Chooses| n173
  n234 -->|Chooses| n174
  n234 -->|Chooses| n180
  n234 -->|Chooses| n188
  n234 -->|Chooses| n172
  n234 -->|Chooses| n184
  n234 -->|Chooses| n165
  n234 -->|Chooses| n166
  n234 -->|Chooses| n141
  n234 -->|Chooses| n123
  n234 -->|In| n235
  n236 -->|Chooses| n237
  n236 -->|In| n235
  n237 -->|Serves| n149
  n238 -->|Serves| n149
  n239 -->|Chooses| n62
  n239 -->|Chooses| n19
  n239 -->|Chooses| n18
  n239 -->|Chooses| n17
  n239 -->|Chooses| n14
  n239 -->|Chooses| n16
  n239 -->|Chooses| n15
  n239 -->|Takes| n34
  n239 -->|In| n232
  n240 -->|In| n235
  n241 -->|Serves| n149
  n241 -->|Applied by| n234
  n241 -->|Applied by| n239
  n241 -->|Applied by| n236
  n241 -->|Applied by| n240
  n243 -->|Defined by| n250
  n243 -->|Depends on| n250
  n244 -->|Defined by| n250
  n244 -->|Depends on| n250
  n244 -->|Depends on| n246
  n244 -->|Depends on| n248
  n245 -->|Defined by| n250
  n245 -->|Depends on| n250
  n246 -->|Defined by| n250
  n246 -->|Depends on| n250
  n246 -->|Depends on| n248
  n247 -->|Defined by| n250
  n247 -->|Depends on| n250
  n247 -->|Depends on| n242
  n249 -->|Defined by| n250
  n249 -->|Depends on| n250
  n251 -->|Defined by| n250
  n251 -->|Depends on| n250
  n251 -->|Depends on| n242
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
