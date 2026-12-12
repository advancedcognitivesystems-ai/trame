# Layers

*The graph in force on 12 December 2026, ordered by distance to the goals.*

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
  end
  subgraph rendering["Documents · Rendering"]
    n164["Documents at a terminal<br/><small>Function</small>"]:::held
    n165["Documents in Markdown<br/><small>Function</small>"]:::held
    n166["Common rendering<br/><small>Function</small>"]:::held
    n167["Names of the documents<br/><small>Standard</small>"]:::neutral
    n168["Figures of the documents written as files<br/><small>Port</small>"]:::neutral
    n169["Rendering of the files<br/><small>Function</small>"]:::held
    n170["Syntax of the documents written as files<br/><small>Port</small>"]:::neutral
    n171["HTML writer<br/><small>Function</small>"]:::held
    n172["Markdown writer<br/><small>Function</small>"]:::held
    n173["Mermaid diagrams<br/><small>Function</small>"]:::held
    n174["How Mermaid figures are drawn<br/><small>Decision</small>"]:::neutral
    n175["One renderer, its syntax a choice<br/><small>Architecture decision</small>"]:::held
    n176["Figures of the page<br/><small>Port</small>"]:::neutral
    n177["Rendering in the page<br/><small>Function</small>"]:::held
    n178["Syntax of the page<br/><small>Port</small>"]:::neutral
    n179["Plain text writer<br/><small>Function</small>"]:::held
    n180["The renderer<br/><small>Function</small>"]:::held
    n181["Words of the renderers<br/><small>Message catalog</small>"]:::neutral
    n182["Places in a sentence<br/><small>Decision</small>"]:::neutral
    n183["Figures in SVG<br/><small>Function</small>"]:::held
    n184["Figures of the terminal<br/><small>Port</small>"]:::neutral
    n185["Rendering in the terminal<br/><small>Function</small>"]:::held
    n186["Syntax of the terminal<br/><small>Port</small>"]:::neutral
    n187["Figures as text<br/><small>Function</small>"]:::held
    n188["Heading levels of Markdown documents<br/><small>Decision</small>"]:::neutral
  end
  subgraph samples["Documents · Samples"]
    n189["The documents the scenarios render<br/><small>Decision</small>"]:::neutral
    n190["What a view may leave out<br/><small>Decision</small>"]:::neutral
  end
  subgraph scenarios["Documents · Scenarios"]
    n191["Answers written in their formats<br/><small>Scenario</small>"]:::held
    n192["The documents in the page<br/><small>Scenario</small>"]:::held
    n193["The documents, rendered<br/><small>Scenario</small>"]:::held
    n194["What the scenarios read and expect<br/><small>Decision</small>"]:::neutral
    n195["What the scenarios expect<br/><small>Decision</small>"]:::neutral
    n196["What the page expects<br/><small>Decision</small>"]:::neutral
    n197["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n198["Files in Markdown<br/><small>Technical choice</small>"]:::held
    n199["The formats of the answers<br/><small>Technical choice</small>"]:::held
    n200["The scenarios render as a project does<br/><small>Architecture decision</small>"]:::held
    n201["The scenarios' language<br/><small>Technical choice</small>"]:::held
    n202["Read by the engine<br/><small>Technical choice</small>"]:::held
    n203["The language of the documents, written<br/><small>Scenario</small>"]:::held
    n204["A page asked for<br/><small>Decision</small>"]:::neutral
    n205["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n206["The page in HTML<br/><small>Technical choice</small>"]:::held
    n207["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n208["Style sheets read beside the library<br/><small>Technical choice</small>"]:::held
    n209["Figures at a terminal, as text<br/><small>Technical choice</small>"]:::held
    n210["The terminal in text<br/><small>Technical choice</small>"]:::held
    n211["Test<br/><small>Environment</small>"]:::neutral
    n212["The explorer of a large graph<br/><small>Scenario</small>"]:::held
    n213["A page made<br/><small>Scenario</small>"]:::held
    n214["What a view may leave out, rendered<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["Documents · SDLC"]
    n215["Its code verified<br/><small>Obligation</small>"]:::neutral
    n216["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n217["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n218["The next version<br/><small>Shipment</small>"]:::unknown
    n219["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n220["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n221["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n222["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n223["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n224["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n225["What it states, published<br/><small>Obligation</small>"]:::neutral
    n226["The renderers of documents<br/><small>Artefact</small>"]:::unknown
    n227["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Documents · What it takes"]
    n228["Browser<br/><small>Environment</small>"]:::neutral
    n229["commands<br/><small>Package</small>"]:::neutral
    n230["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n231["Local<br/><small>Environment</small>"]:::neutral
    n232["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n233["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph text["Documents · Terminal text"]
    n234["Box drawing<br/><small>Standard</small>"]:::neutral
    n235["Code lines<br/><small>Syntax element</small>"]:::held
    n236["Columns<br/><small>Syntax element</small>"]:::held
    n237["Item line<br/><small>Syntax element</small>"]:::held
    n238["Padded cell<br/><small>Syntax element</small>"]:::held
    n239["Path step<br/><small>Syntax element</small>"]:::held
    n240["Columns in the terminal<br/><small>Decision</small>"]:::neutral
    n241["Lines of the terminal<br/><small>Syntax element</small>"]:::held
    n242["Terminal text<br/><small>Decision</small>"]:::neutral
    n243["Tree branch<br/><small>Syntax element</small>"]:::held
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
  n21 -->|Depends on| n166
  n21 -->|Depends on| n138
  n21 -->|Depends on| n181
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
  n28 -->|Depends on| n166
  n28 -->|Depends on| n148
  n28 -->|Depends on| n133
  n28 -->|Depends on| n139
  n28 -->|Depends on| n125
  n28 -->|Depends on| n91
  n28 -->|Depends on| n90
  n28 -->|Depends on| n92
  n28 -->|Depends on| n0
  n28 -->|Depends on| n167
  n28 -->|Depends on| n182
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
  n30 -->|Chooses| n164
  n30 -->|Chooses| n165
  n30 -->|Serves| n149
  n31 -->|Chooses| n62
  n31 -->|Serves| n149
  n32 -->|Chooses| n62
  n32 -->|Chooses| n172
  n32 -->|Chooses| n173
  n32 -->|Chooses| n179
  n32 -->|Chooses| n187
  n32 -->|Chooses| n171
  n32 -->|Chooses| n183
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
  n164 -->|Depends on| n185
  n165 -->|Serves| n149
  n165 -->|Depends on| n169
  n166 -->|Serves| n149
  n166 -->|Depends on| n182
  n166 -->|Depends on| n59
  n166 -->|Depends on| n63
  n166 -->|Depends on| n181
  n166 -->|Depends on| n67
  n167 -->|Serves| n150
  n169 -->|Serves| n149
  n169 -->|Depends on| n180
  n169 -->|Depends on| n170
  n171 -->|Serves| n150
  n171 -->|Implements| n178
  n171 -->|Depends on| n176
  n171 -->|Depends on| n91
  n171 -->|Depends on| n148
  n171 -->|Depends on| n47
  n171 -->|Depends on| n49
  n171 -->|Depends on| n44
  n171 -->|Depends on| n65
  n171 -->|Depends on| n182
  n171 -->|Depends on| n181
  n172 -->|Serves| n149
  n172 -->|Implements| n170
  n172 -->|Depends on| n168
  n172 -->|Depends on| n188
  n172 -->|Depends on| n65
  n172 -->|Depends on| n73
  n172 -->|Depends on| n80
  n172 -->|Depends on| n82
  n172 -->|Depends on| n72
  n172 -->|Depends on| n74
  n172 -->|Depends on| n78
  n172 -->|Depends on| n85
  n172 -->|Depends on| n75
  n172 -->|Depends on| n81
  n172 -->|Depends on| n83
  n172 -->|Depends on| n87
  n172 -->|Depends on| n86
  n172 -->|Depends on| n69
  n172 -->|Depends on| n77
  n172 -->|Depends on| n181
  n173 -->|Serves| n149
  n173 -->|Implements| n168
  n173 -->|Depends on| n100
  n173 -->|Depends on| n174
  n173 -->|Depends on| n7
  n173 -->|Depends on| n84
  n173 -->|Depends on| n95
  n173 -->|Depends on| n103
  n173 -->|Depends on| n107
  n173 -->|Depends on| n102
  n173 -->|Depends on| n94
  n173 -->|Depends on| n105
  n173 -->|Depends on| n96
  n173 -->|Depends on| n98
  n173 -->|Depends on| n99
  n173 -->|Depends on| n104
  n173 -->|Depends on| n59
  n173 -->|Depends on| n181
  n175 -->|Serves| n149
  n175 -->|Applied by| n180
  n175 -->|Applied by| n169
  n175 -->|Applied by| n185
  n175 -->|Applied by| n177
  n175 -->|Applied by| n172
  n175 -->|Applied by| n179
  n175 -->|Applied by| n171
  n175 -->|Applied by| n173
  n175 -->|Applied by| n187
  n175 -->|Applied by| n183
  n177 -->|Serves| n150
  n177 -->|Depends on| n180
  n177 -->|Depends on| n178
  n179 -->|Serves| n149
  n179 -->|Implements| n186
  n179 -->|Depends on| n184
  n179 -->|Depends on| n242
  n179 -->|Depends on| n240
  n179 -->|Depends on| n65
  n179 -->|Depends on| n238
  n179 -->|Depends on| n236
  n179 -->|Depends on| n237
  n179 -->|Depends on| n235
  n179 -->|Depends on| n241
  n179 -->|Depends on| n181
  n180 -->|Serves| n149
  n180 -->|Depends on| n166
  n180 -->|Depends on| n181
  n181 -->|Written in| n68
  n183 -->|Serves| n150
  n183 -->|Implements| n176
  n183 -->|Depends on| n91
  n183 -->|Depends on| n93
  n183 -->|Depends on| n148
  n183 -->|Depends on| n1
  n183 -->|Depends on| n11
  n183 -->|Depends on| n2
  n183 -->|Depends on| n47
  n183 -->|Depends on| n58
  n183 -->|Depends on| n55
  n183 -->|Depends on| n39
  n183 -->|Depends on| n44
  n183 -->|Depends on| n166
  n183 -->|Depends on| n59
  n183 -->|Depends on| n138
  n183 -->|Depends on| n181
  n183 -->|Depends on| n65
  n185 -->|Serves| n149
  n185 -->|Depends on| n180
  n185 -->|Depends on| n186
  n187 -->|Serves| n149
  n187 -->|Implements| n184
  n187 -->|Depends on| n166
  n187 -->|Depends on| n240
  n187 -->|Depends on| n65
  n187 -->|Depends on| n238
  n187 -->|Depends on| n236
  n187 -->|Depends on| n243
  n187 -->|Depends on| n239
  n187 -->|Depends on| n59
  n187 -->|Depends on| n181
  n191 -->|Verifies| n164
  n191 -->|Verifies| n165
  n191 -->|In| n211
  n191 -->|Depends on| n166
  n191 -->|Depends on| n189
  n191 -->|Depends on| n195
  n191 -->|Depends on| n207
  n192 -->|Verifies| n177
  n192 -->|Verifies| n171
  n192 -->|Verifies| n183
  n192 -->|In| n211
  n192 -->|Depends on| n177
  n192 -->|Depends on| n189
  n192 -->|Depends on| n196
  n192 -->|Depends on| n207
  n193 -->|Verifies| n166
  n193 -->|Verifies| n180
  n193 -->|Verifies| n169
  n193 -->|Verifies| n185
  n193 -->|Verifies| n172
  n193 -->|Verifies| n179
  n193 -->|Verifies| n173
  n193 -->|Verifies| n187
  n193 -->|In| n211
  n193 -->|Depends on| n169
  n193 -->|Depends on| n185
  n193 -->|Depends on| n166
  n193 -->|Depends on| n189
  n193 -->|Depends on| n195
  n193 -->|Depends on| n207
  n197 -->|Chooses| n173
  n197 -->|In| n211
  n197 -->|Serves| n149
  n198 -->|Chooses| n172
  n198 -->|In| n211
  n198 -->|Serves| n149
  n199 -->|Chooses| n164
  n199 -->|Chooses| n165
  n199 -->|In| n211
  n199 -->|Serves| n149
  n200 -->|Serves| n149
  n200 -->|Applied by| n201
  n200 -->|Applied by| n198
  n200 -->|Applied by| n197
  n200 -->|Applied by| n210
  n200 -->|Applied by| n209
  n200 -->|Applied by| n202
  n200 -->|Applied by| n199
  n200 -->|Applied by| n206
  n200 -->|Applied by| n205
  n200 -->|Applied by| n208
  n201 -->|Chooses| n62
  n201 -->|In| n211
  n201 -->|Serves| n149
  n202 -->|In| n211
  n202 -->|Serves| n149
  n203 -->|Verifies| n59
  n203 -->|Verifies| n63
  n203 -->|Verifies| n65
  n203 -->|Verifies| n67
  n203 -->|Verifies| n62
  n203 -->|In| n211
  n203 -->|Depends on| n59
  n203 -->|Depends on| n63
  n203 -->|Depends on| n65
  n203 -->|Depends on| n67
  n203 -->|Depends on| n61
  n203 -->|Depends on| n194
  n203 -->|Depends on| n207
  n205 -->|Chooses| n183
  n205 -->|In| n211
  n205 -->|Serves| n150
  n206 -->|Chooses| n171
  n206 -->|In| n211
  n206 -->|Serves| n150
  n207 -->|Written in| n68
  n208 -->|Chooses| n141
  n208 -->|In| n211
  n208 -->|Serves| n150
  n209 -->|Chooses| n187
  n209 -->|In| n211
  n209 -->|Serves| n149
  n210 -->|Chooses| n179
  n210 -->|In| n211
  n210 -->|Serves| n149
  n212 -->|Verifies| n21
  n212 -->|In| n211
  n212 -->|Depends on| n21
  n212 -->|Depends on| n189
  n212 -->|Depends on| n138
  n212 -->|Depends on| n44
  n212 -->|Depends on| n207
  n213 -->|Verifies| n131
  n213 -->|Verifies| n141
  n213 -->|In| n211
  n213 -->|Depends on| n131
  n213 -->|Depends on| n204
  n213 -->|Depends on| n134
  n213 -->|Depends on| n43
  n213 -->|Depends on| n138
  n213 -->|Depends on| n207
  n214 -->|Verifies| n166
  n214 -->|Verifies| n180
  n214 -->|Verifies| n169
  n214 -->|Verifies| n185
  n214 -->|Verifies| n177
  n214 -->|Verifies| n172
  n214 -->|Verifies| n179
  n214 -->|Verifies| n171
  n214 -->|Verifies| n173
  n214 -->|Verifies| n187
  n214 -->|Verifies| n183
  n214 -->|Verifies| n21
  n214 -->|In| n211
  n214 -->|Depends on| n169
  n214 -->|Depends on| n185
  n214 -->|Depends on| n177
  n214 -->|Depends on| n166
  n214 -->|Depends on| n21
  n214 -->|Depends on| n190
  n214 -->|Depends on| n189
  n214 -->|Depends on| n1
  n214 -->|Depends on| n92
  n214 -->|Depends on| n138
  n214 -->|Depends on| n44
  n214 -->|Depends on| n207
  n215 -->|Serves| n149
  n216 -->|Serves| n149
  n217 -->|Serves| n149
  n217 -->|Applied by| n219
  n218 -->|Ships| n226
  n218 -->|Follows the policy| n227
  n219 -->|In| n231
  n220 -->|Serves| n149
  n222 -->|Runs elsewhere| n218
  n222 -->|Its writer's settings| n221
  n223 -->|Serves| n149
  n224 -->|Ships| n222
  n225 -->|Serves| n149
  n227 -->|Its obligations| n215
  n227 -->|Its obligations| n223
  n227 -->|Its obligations| n216
  n227 -->|Its obligations| n220
  n227 -->|Its obligations| n225
  n229 -->|Serves| n149
  n230 -->|Chooses| n62
  n230 -->|Chooses| n172
  n230 -->|Chooses| n173
  n230 -->|Chooses| n179
  n230 -->|Chooses| n187
  n230 -->|Chooses| n171
  n230 -->|Chooses| n183
  n230 -->|Chooses| n164
  n230 -->|Chooses| n165
  n230 -->|Chooses| n141
  n230 -->|Chooses| n123
  n230 -->|In| n231
  n232 -->|Chooses| n62
  n232 -->|Chooses| n19
  n232 -->|Chooses| n18
  n232 -->|Chooses| n17
  n232 -->|Chooses| n14
  n232 -->|Chooses| n16
  n232 -->|Chooses| n15
  n232 -->|Takes| n34
  n232 -->|In| n228
  n233 -->|Serves| n149
  n233 -->|Applied by| n230
  n233 -->|Applied by| n232
  n235 -->|Defined by| n242
  n235 -->|Depends on| n242
  n236 -->|Defined by| n242
  n236 -->|Depends on| n242
  n236 -->|Depends on| n238
  n236 -->|Depends on| n240
  n237 -->|Defined by| n242
  n237 -->|Depends on| n242
  n238 -->|Defined by| n242
  n238 -->|Depends on| n242
  n238 -->|Depends on| n240
  n239 -->|Defined by| n242
  n239 -->|Depends on| n242
  n239 -->|Depends on| n234
  n241 -->|Defined by| n242
  n241 -->|Depends on| n242
  n243 -->|Defined by| n242
  n243 -->|Depends on| n242
  n243 -->|Depends on| n234
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
