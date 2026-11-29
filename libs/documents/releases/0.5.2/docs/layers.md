# Layers

*The graph in force on 29 November 2026, ordered by distance to the goals.*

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
    n16["The globals of the page, and trame dev<br/><small>Implementation</small>"]:::neutral
    n17["Local storage<br/><small>Implementation</small>"]:::neutral
    n18["The browser's window<br/><small>Implementation</small>"]:::neutral
    n19["Decompression<br/><small>Port</small>"]:::neutral
    n20["Explorer of a graph<br/><small>Function</small>"]:::held
    n21["Feed of the graph<br/><small>Port</small>"]:::neutral
    n22["Amendments from the page<br/><small>Port</small>"]:::neutral
    n23["The page in a browser<br/><small>Component</small>"]:::neutral
    n24["Memory of the page<br/><small>Port</small>"]:::neutral
    n25["Window of the page<br/><small>Port</small>"]:::neutral
    n26["Show the graph<br/><small>Entry point</small>"]:::unknown
    n27["The page is assembled<br/><small>Architecture decision</small>"]:::held
  end
  subgraph html["Documents · HTML"]
    n28["Attribute presence<br/><small>Syntax element</small>"]:::held
    n29["Attribute selector<br/><small>Syntax element</small>"]:::held
    n30["Class selector<br/><small>Syntax element</small>"]:::held
    n31["Declaration<br/><small>Syntax element</small>"]:::held
    n32["Rule<br/><small>Syntax element</small>"]:::held
    n33["Variable<br/><small>Syntax element</small>"]:::held
    n34["Custom property<br/><small>Syntax element</small>"]:::held
    n35["DOCTYPE<br/><small>Syntax element</small>"]:::held
    n36["Escaped text<br/><small>Syntax element</small>"]:::held
    n37["Attributes<br/><small>Syntax element</small>"]:::held
    n38["Element over several lines<br/><small>Syntax element</small>"]:::held
    n39["HTML element<br/><small>Syntax element</small>"]:::held
    n40["End tag<br/><small>Syntax element</small>"]:::held
    n41["Heading of a rank<br/><small>Syntax element</small>"]:::held
    n42["Start tag<br/><small>Syntax element</small>"]:::held
    n43["JSON in a script<br/><small>Syntax element</small>"]:::held
    n44["Media feature<br/><small>Syntax element</small>"]:::held
    n45["Media rule<br/><small>Syntax element</small>"]:::held
    n46["Negation<br/><small>Syntax element</small>"]:::held
    n47["Path data<br/><small>Syntax element</small>"]:::held
    n48["Script<br/><small>Syntax element</small>"]:::held
    n49["Selector list<br/><small>Syntax element</small>"]:::held
    n50["Self-closing tag<br/><small>Syntax element</small>"]:::held
  end
  subgraph language["Documents · Language"]
    n51["Dates<br/><small>Function</small>"]:::held
    n52["The language of the documents<br/><small>Port</small>"]:::neutral
    n53["Lists<br/><small>Function</small>"]:::held
    n54["How a number is written<br/><small>Decision</small>"]:::neutral
    n55["Punctuation<br/><small>Function</small>"]:::held
    n56["Values with their units<br/><small>Function</small>"]:::held
    n57["The language of the library's words<br/><small>Decision</small>"]:::neutral
  end
  subgraph markdown["Documents · Markdown"]
    n58["Anchor<br/><small>Syntax element</small>"]:::held
    n59["Backtick string<br/><small>Syntax element</small>"]:::held
    n60["Blank line<br/><small>Syntax element</small>"]:::held
    n61["Block quote<br/><small>Syntax element</small>"]:::held
    n62["Sequence of blocks<br/><small>Syntax element</small>"]:::held
    n63["Code block<br/><small>Syntax element</small>"]:::held
    n64["Code span<br/><small>Syntax element</small>"]:::held
    n65["CommonMark<br/><small>Standard</small>"]:::neutral
    n66["Collapsible block<br/><small>Syntax element</small>"]:::held
    n67["Emphasis<br/><small>Syntax element</small>"]:::held
    n68["GitHub Flavored Markdown<br/><small>Standard</small>"]:::neutral
    n69["Heading<br/><small>Syntax element</small>"]:::held
    n70["Link<br/><small>Syntax element</small>"]:::held
    n71["List item<br/><small>Syntax element</small>"]:::held
    n72["Relative reference<br/><small>Syntax element</small>"]:::held
    n73["Small text<br/><small>Syntax element</small>"]:::held
    n74["Strong emphasis<br/><small>Syntax element</small>"]:::held
    n75["Table<br/><small>Syntax element</small>"]:::held
    n76["Table cell<br/><small>Syntax element</small>"]:::held
    n77["Delimiter row<br/><small>Syntax element</small>"]:::held
    n78["Table row<br/><small>Syntax element</small>"]:::held
  end
  subgraph markup["Documents · Documents in the page"]
    n79["Around the documents<br/><small>Decision</small>"]:::neutral
    n80["Documents in the page<br/><small>Decision</small>"]:::neutral
    n81["The explorer of a graph<br/><small>Decision</small>"]:::neutral
    n82["Figures in the page<br/><small>Decision</small>"]:::neutral
  end
  subgraph mermaid["Documents · Mermaid"]
    n83["Class definition<br/><small>Syntax element</small>"]:::held
    n84["Flowchart<br/><small>Syntax element</small>"]:::held
    n85["Gantt chart<br/><small>Syntax element</small>"]:::held
    n86["Name in a Gantt chart<br/><small>Syntax element</small>"]:::held
    n87["Section<br/><small>Syntax element</small>"]:::held
    n88["Task<br/><small>Syntax element</small>"]:::held
    n89["Mermaid<br/><small>Standard</small>"]:::neutral
    n90["Label<br/><small>Syntax element</small>"]:::held
    n91["Link<br/><small>Syntax element</small>"]:::held
    n92["Node<br/><small>Syntax element</small>"]:::held
    n93["Milestone<br/><small>Syntax element</small>"]:::held
    n94["Node style<br/><small>Syntax element</small>"]:::held
    n95["Style properties<br/><small>Syntax element</small>"]:::held
    n96["Subgraph<br/><small>Syntax element</small>"]:::held
  end
  subgraph packages["Documents · Packages"]
    n97["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n98["Trame<br/><small>Package</small>"]:::neutral
    n99["The people of the repository<br/><small>Package</small>"]:::neutral
    n100["std<br/><small>Package</small>"]:::neutral
  end
  subgraph page["Documents · The page"]
    n101["Banner<br/><small>Syntax element</small>"]:::held
    n102["Brand<br/><small>Syntax element</small>"]:::held
    n103["State of the compilation<br/><small>Syntax element</small>"]:::held
    n104["Dates<br/><small>Syntax element</small>"]:::held
    n105["What trame dev serves<br/><small>Decision</small>"]:::neutral
    n106["Head of the document<br/><small>Syntax element</small>"]:::held
    n107["Document picker<br/><small>Syntax element</small>"]:::held
    n108["Arrowheads of the figures<br/><small>Syntax element</small>"]:::held
    n109["Fonts<br/><small>Syntax element</small>"]:::held
    n110["Packing the graph<br/><small>Port</small>"]:::neutral
    n111["gzip, in base64<br/><small>Implementation</small>"]:::neutral
    n112["Logo<br/><small>Syntax element</small>"]:::held
    n113["Files for tools in the page<br/><small>Decision</small>"]:::neutral
    n114["Main area<br/><small>Syntax element</small>"]:::held
    n115["Rules of a narrow screen<br/><small>Syntax element</small>"]:::held
    n116["Style sheet of a narrow screen<br/><small>Style sheet</small>"]:::neutral
    n117["Navigation<br/><small>Syntax element</small>"]:::held
    n118["A page carries its graph compressed<br/><small>Decision</small>"]:::neutral
    n119["Page<br/><small>Function</small>"]:::held
    n120["Document of the page<br/><small>Syntax element</small>"]:::held
    n121["Regions of the page<br/><small>Decision</small>"]:::neutral
    n122["Scripts of the page<br/><small>Syntax element</small>"]:::held
    n123["Where the page's style sheets are<br/><small>Decision</small>"]:::neutral
    n124["The page's style sheets<br/><small>Port</small>"]:::neutral
    n125["Style sheet of the page<br/><small>Style sheet</small>"]:::neutral
    n126["Words of the page<br/><small>Message catalog</small>"]:::neutral
    n127["The renderings of a document<br/><small>Vocabulary</small>"]:::neutral
    n128["Choice of rendering<br/><small>Syntax element</small>"]:::held
    n129["Style sheets beside the library<br/><small>Implementation</small>"]:::held
    n130["Shell<br/><small>Syntax element</small>"]:::held
    n131["Side bar<br/><small>Syntax element</small>"]:::held
    n132["Style of the standalone document<br/><small>Decision</small>"]:::neutral
    n133["Colours of a status<br/><small>Syntax element</small>"]:::held
    n134["A style sheet writes no value<br/><small>Architecture decision</small>"]:::held
    n135["Theme<br/><small>Syntax element</small>"]:::held
    n136["The page<br/><small>Decision</small>"]:::neutral
  end
  subgraph product["Documents · Product"]
    n137["Documents rendered once, for every project<br/><small>Goal</small>"]:::neutral
    n138["A graph shown in a page, for every project<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Documents · Releases"]
    n139["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n140["Version 0.1.1<br/><small>Release</small>"]:::neutral
    n141["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n142["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n143["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n144["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n145["Version 0.5.1<br/><small>Release</small>"]:::neutral
  end
  subgraph rendering["Documents · Rendering"]
    n146["Documents at a terminal<br/><small>Function</small>"]:::held
    n147["Documents in Markdown<br/><small>Function</small>"]:::held
    n148["Common rendering<br/><small>Function</small>"]:::held
    n149["Names of the documents<br/><small>Standard</small>"]:::neutral
    n150["Figures of the documents written as files<br/><small>Port</small>"]:::neutral
    n151["Rendering of the files<br/><small>Function</small>"]:::held
    n152["Syntax of the documents written as files<br/><small>Port</small>"]:::neutral
    n153["HTML writer<br/><small>Function</small>"]:::held
    n154["Markdown writer<br/><small>Function</small>"]:::held
    n155["Mermaid diagrams<br/><small>Function</small>"]:::held
    n156["How Mermaid figures are drawn<br/><small>Decision</small>"]:::neutral
    n157["One renderer, its syntax a choice<br/><small>Architecture decision</small>"]:::held
    n158["Figures of the page<br/><small>Port</small>"]:::neutral
    n159["Rendering in the page<br/><small>Function</small>"]:::held
    n160["Syntax of the page<br/><small>Port</small>"]:::neutral
    n161["Plain text writer<br/><small>Function</small>"]:::held
    n162["The renderer<br/><small>Function</small>"]:::held
    n163["Words of the renderers<br/><small>Message catalog</small>"]:::neutral
    n164["Places in a sentence<br/><small>Decision</small>"]:::neutral
    n165["Figures in SVG<br/><small>Function</small>"]:::held
    n166["Figures of the terminal<br/><small>Port</small>"]:::neutral
    n167["Rendering in the terminal<br/><small>Function</small>"]:::held
    n168["Syntax of the terminal<br/><small>Port</small>"]:::neutral
    n169["Figures as text<br/><small>Function</small>"]:::held
    n170["Heading levels of Markdown documents<br/><small>Decision</small>"]:::neutral
  end
  subgraph samples["Documents · Samples"]
    n171["The documents the scenarios render<br/><small>Decision</small>"]:::neutral
  end
  subgraph scenarios["Documents · Scenarios"]
    n172["Answers written in their formats<br/><small>Scenario</small>"]:::held
    n173["The documents in the page<br/><small>Scenario</small>"]:::held
    n174["The documents, rendered<br/><small>Scenario</small>"]:::held
    n175["What the scenarios read and expect<br/><small>Decision</small>"]:::neutral
    n176["What the scenarios expect<br/><small>Decision</small>"]:::neutral
    n177["What the page expects<br/><small>Decision</small>"]:::neutral
    n178["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n179["Files in Markdown<br/><small>Technical choice</small>"]:::held
    n180["The formats of the answers<br/><small>Technical choice</small>"]:::held
    n181["The scenarios render as a project does<br/><small>Architecture decision</small>"]:::held
    n182["The scenarios' language<br/><small>Technical choice</small>"]:::held
    n183["Read by the engine<br/><small>Technical choice</small>"]:::held
    n184["The language of the documents, written<br/><small>Scenario</small>"]:::held
    n185["A page asked for<br/><small>Decision</small>"]:::neutral
    n186["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n187["The page in HTML<br/><small>Technical choice</small>"]:::held
    n188["The language of the scenarios<br/><small>Decision</small>"]:::neutral
    n189["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n190["Style sheets read beside the library<br/><small>Technical choice</small>"]:::held
    n191["Figures at a terminal, as text<br/><small>Technical choice</small>"]:::held
    n192["The terminal in text<br/><small>Technical choice</small>"]:::held
    n193["Test<br/><small>Environment</small>"]:::neutral
    n194["The documents speak the engine's language<br/><small>Architecture decision</small>"]:::held
    n195["The explorer of a large graph<br/><small>Scenario</small>"]:::held
    n196["A page made<br/><small>Scenario</small>"]:::held
    n197["Written in the language of the scenarios<br/><small>Function</small>"]:::held
  end
  subgraph sdlc["Documents · SDLC"]
    n198["Its code verified<br/><small>Obligation</small>"]:::neutral
    n199["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n200["The next version<br/><small>Shipment</small>"]:::unknown
    n201["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n202["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n203["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n204["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n205["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n206["The renderers of documents<br/><small>Artefact</small>"]:::unknown
    n207["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph text["Documents · Terminal text"]
    n208["Box drawing<br/><small>Standard</small>"]:::neutral
    n209["Code lines<br/><small>Syntax element</small>"]:::held
    n210["Columns<br/><small>Syntax element</small>"]:::held
    n211["Item line<br/><small>Syntax element</small>"]:::held
    n212["Padded cell<br/><small>Syntax element</small>"]:::held
    n213["Path step<br/><small>Syntax element</small>"]:::held
    n214["Columns in the terminal<br/><small>Decision</small>"]:::neutral
    n215["Lines of the terminal<br/><small>Syntax element</small>"]:::held
    n216["Terminal text<br/><small>Decision</small>"]:::neutral
    n217["Tree branch<br/><small>Syntax element</small>"]:::held
  end
  n14 -->|Implements| n22
  n14 -->|Depends on| n136
  n14 -->|Depends on| n105
  n15 -->|Implements| n19
  n15 -->|Depends on| n118
  n16 -->|Implements| n21
  n16 -->|Depends on| n136
  n16 -->|Depends on| n105
  n17 -->|Implements| n24
  n17 -->|Depends on| n136
  n18 -->|Implements| n25
  n18 -->|Depends on| n44
  n20 -->|Serves| n138
  n20 -->|Depends on| n136
  n20 -->|Depends on| n80
  n20 -->|Depends on| n82
  n20 -->|Depends on| n81
  n20 -->|Depends on| n0
  n20 -->|Depends on| n39
  n20 -->|Depends on| n42
  n20 -->|Depends on| n50
  n20 -->|Depends on| n47
  n20 -->|Depends on| n31
  n20 -->|Depends on| n36
  n20 -->|Depends on| n148
  n20 -->|Depends on| n126
  n20 -->|Depends on| n163
  n20 -->|Depends on| n55
  n26 -->|Serves| n138
  n26 -->|Part of| n23
  n26 -->|Depends on| n25
  n26 -->|Depends on| n24
  n26 -->|Depends on| n21
  n26 -->|Depends on| n19
  n26 -->|Depends on| n22
  n26 -->|Depends on| n20
  n26 -->|Depends on| n148
  n26 -->|Depends on| n136
  n26 -->|Depends on| n121
  n26 -->|Depends on| n127
  n26 -->|Depends on| n113
  n26 -->|Depends on| n80
  n26 -->|Depends on| n79
  n26 -->|Depends on| n81
  n26 -->|Depends on| n0
  n26 -->|Depends on| n149
  n26 -->|Depends on| n164
  n26 -->|Depends on| n55
  n26 -->|Depends on| n52
  n26 -->|Depends on| n39
  n26 -->|Depends on| n36
  n26 -->|Depends on| n29
  n26 -->|Depends on| n28
  n26 -->|Depends on| n49
  n26 -->|Depends on| n30
  n26 -->|Depends on| n126
  n27 -->|Serves| n138
  n27 -->|Applied by| n23
  n27 -->|Applied by| n20
  n34 -->|Depends on| n31
  n38 -->|Depends on| n42
  n38 -->|Depends on| n40
  n39 -->|Depends on| n42
  n39 -->|Depends on| n40
  n41 -->|Depends on| n39
  n42 -->|Depends on| n37
  n48 -->|Depends on| n39
  n50 -->|Depends on| n37
  n51 -->|Serves| n137
  n51 -->|Depends on| n52
  n53 -->|Serves| n137
  n53 -->|Depends on| n52
  n55 -->|Serves| n137
  n55 -->|Depends on| n52
  n56 -->|Serves| n137
  n56 -->|Depends on| n54
  n58 -->|Depends on| n39
  n59 -->|Defined by| n65
  n59 -->|Depends on| n65
  n60 -->|Defined by| n65
  n60 -->|Depends on| n65
  n61 -->|Defined by| n65
  n61 -->|Depends on| n65
  n62 -->|Defined by| n65
  n62 -->|Depends on| n65
  n62 -->|Depends on| n60
  n63 -->|Defined by| n65
  n63 -->|Depends on| n65
  n63 -->|Depends on| n59
  n64 -->|Defined by| n65
  n64 -->|Depends on| n65
  n64 -->|Depends on| n59
  n66 -->|Depends on| n42
  n66 -->|Depends on| n40
  n66 -->|Depends on| n39
  n66 -->|Depends on| n60
  n67 -->|Defined by| n65
  n67 -->|Depends on| n65
  n69 -->|Defined by| n65
  n69 -->|Depends on| n65
  n70 -->|Defined by| n65
  n70 -->|Depends on| n65
  n71 -->|Defined by| n65
  n71 -->|Depends on| n65
  n73 -->|Depends on| n39
  n74 -->|Defined by| n65
  n74 -->|Depends on| n65
  n75 -->|Defined by| n68
  n75 -->|Depends on| n68
  n75 -->|Depends on| n78
  n75 -->|Depends on| n77
  n76 -->|Defined by| n68
  n76 -->|Depends on| n68
  n76 -->|Depends on| n65
  n77 -->|Defined by| n68
  n77 -->|Depends on| n68
  n78 -->|Defined by| n68
  n78 -->|Depends on| n68
  n78 -->|Depends on| n65
  n83 -->|Defined by| n89
  n83 -->|Depends on| n89
  n83 -->|Depends on| n95
  n84 -->|Defined by| n89
  n84 -->|Depends on| n89
  n85 -->|Defined by| n89
  n85 -->|Depends on| n89
  n86 -->|Defined by| n89
  n86 -->|Depends on| n89
  n87 -->|Defined by| n89
  n87 -->|Depends on| n89
  n87 -->|Depends on| n86
  n88 -->|Defined by| n89
  n88 -->|Depends on| n89
  n88 -->|Depends on| n86
  n90 -->|Defined by| n89
  n90 -->|Depends on| n89
  n91 -->|Defined by| n89
  n91 -->|Depends on| n89
  n91 -->|Depends on| n90
  n92 -->|Defined by| n89
  n92 -->|Depends on| n89
  n92 -->|Depends on| n90
  n93 -->|Defined by| n89
  n93 -->|Depends on| n89
  n93 -->|Depends on| n88
  n94 -->|Defined by| n89
  n94 -->|Depends on| n89
  n94 -->|Depends on| n95
  n95 -->|Defined by| n89
  n95 -->|Depends on| n89
  n96 -->|Defined by| n89
  n96 -->|Depends on| n89
  n96 -->|Depends on| n90
  n97 -->|Serves| n137
  n98 -->|Serves| n137
  n99 -->|Serves| n137
  n100 -->|Serves| n137
  n101 -->|Defined by| n136
  n101 -->|Depends on| n136
  n101 -->|Depends on| n121
  n101 -->|Depends on| n39
  n102 -->|Defined by| n136
  n102 -->|Depends on| n136
  n102 -->|Depends on| n112
  n102 -->|Depends on| n38
  n102 -->|Depends on| n39
  n103 -->|Defined by| n136
  n103 -->|Depends on| n136
  n103 -->|Depends on| n121
  n103 -->|Depends on| n39
  n104 -->|Defined by| n136
  n104 -->|Depends on| n136
  n104 -->|Depends on| n121
  n104 -->|Depends on| n38
  n104 -->|Depends on| n39
  n106 -->|Defined by| n136
  n106 -->|Depends on| n136
  n106 -->|Depends on| n121
  n106 -->|Depends on| n38
  n106 -->|Depends on| n39
  n106 -->|Depends on| n128
  n107 -->|Defined by| n136
  n107 -->|Depends on| n136
  n107 -->|Depends on| n121
  n107 -->|Depends on| n38
  n107 -->|Depends on| n39
  n108 -->|Defined by| n136
  n108 -->|Depends on| n136
  n108 -->|Depends on| n82
  n108 -->|Depends on| n1
  n108 -->|Depends on| n38
  n108 -->|Depends on| n39
  n108 -->|Depends on| n50
  n108 -->|Depends on| n47
  n109 -->|Depends on| n42
  n111 -->|Implements| n110
  n111 -->|Depends on| n118
  n112 -->|Defined by| n136
  n112 -->|Depends on| n136
  n112 -->|Depends on| n7
  n112 -->|Depends on| n38
  n112 -->|Depends on| n39
  n112 -->|Depends on| n50
  n112 -->|Depends on| n33
  n114 -->|Defined by| n136
  n114 -->|Depends on| n136
  n114 -->|Depends on| n121
  n114 -->|Depends on| n38
  n114 -->|Depends on| n39
  n114 -->|Depends on| n101
  n114 -->|Depends on| n106
  n115 -->|Defined by| n136
  n115 -->|Depends on| n136
  n115 -->|Depends on| n45
  n115 -->|Depends on| n44
  n116 -->|Uses the variables of| n9
  n116 -->|Uses the variables of| n12
  n116 -->|Uses the variables of| n6
  n116 -->|Styles| n119
  n117 -->|Defined by| n136
  n117 -->|Depends on| n136
  n117 -->|Depends on| n121
  n117 -->|Depends on| n39
  n119 -->|Serves| n138
  n119 -->|Depends on| n132
  n119 -->|Depends on| n7
  n119 -->|Depends on| n13
  n119 -->|Depends on| n4
  n119 -->|Depends on| n9
  n119 -->|Depends on| n8
  n119 -->|Depends on| n12
  n119 -->|Depends on| n5
  n119 -->|Depends on| n10
  n119 -->|Depends on| n3
  n119 -->|Depends on| n6
  n119 -->|Depends on| n124
  n119 -->|Depends on| n130
  n119 -->|Depends on| n135
  n119 -->|Depends on| n133
  n119 -->|Depends on| n115
  n119 -->|Depends on| n109
  n119 -->|Depends on| n122
  n119 -->|Depends on| n120
  n119 -->|Depends on| n32
  n119 -->|Depends on| n31
  n119 -->|Depends on| n126
  n119 -->|Depends on| n52
  n120 -->|Defined by| n136
  n120 -->|Depends on| n136
  n120 -->|Depends on| n35
  n120 -->|Depends on| n42
  n120 -->|Depends on| n40
  n120 -->|Depends on| n39
  n122 -->|Defined by| n136
  n122 -->|Depends on| n136
  n122 -->|Depends on| n48
  n122 -->|Depends on| n43
  n125 -->|Uses the variables of| n7
  n125 -->|Uses the variables of| n13
  n125 -->|Uses the variables of| n9
  n125 -->|Uses the variables of| n8
  n125 -->|Uses the variables of| n12
  n125 -->|Uses the variables of| n5
  n125 -->|Uses the variables of| n10
  n125 -->|Uses the variables of| n3
  n125 -->|Uses the variables of| n6
  n125 -->|Styles| n119
  n126 -->|Written in| n57
  n126 -->|Depends on| n57
  n128 -->|Defined by| n136
  n128 -->|Depends on| n136
  n128 -->|Depends on| n127
  n128 -->|Depends on| n121
  n128 -->|Depends on| n38
  n128 -->|Depends on| n39
  n129 -->|Implements| n124
  n129 -->|Depends on| n123
  n130 -->|Defined by| n136
  n130 -->|Depends on| n136
  n130 -->|Depends on| n38
  n130 -->|Depends on| n131
  n130 -->|Depends on| n114
  n130 -->|Depends on| n108
  n131 -->|Defined by| n136
  n131 -->|Depends on| n136
  n131 -->|Depends on| n38
  n131 -->|Depends on| n102
  n131 -->|Depends on| n103
  n131 -->|Depends on| n104
  n131 -->|Depends on| n117
  n131 -->|Depends on| n107
  n133 -->|Defined by| n136
  n133 -->|Depends on| n136
  n133 -->|Depends on| n32
  n133 -->|Depends on| n31
  n133 -->|Depends on| n33
  n133 -->|Depends on| n30
  n134 -->|Serves| n138
  n134 -->|Applied by| n125
  n134 -->|Applied by| n116
  n134 -->|Applied by| n135
  n134 -->|Applied by| n115
  n134 -->|Applied by| n119
  n135 -->|Defined by| n136
  n135 -->|Depends on| n136
  n135 -->|Depends on| n32
  n135 -->|Depends on| n45
  n135 -->|Depends on| n44
  n135 -->|Depends on| n29
  n135 -->|Depends on| n46
  n135 -->|Depends on| n34
  n135 -->|Depends on| n31
  n139 -->|Serves| n137
  n140 -->|Serves| n137
  n141 -->|Serves| n137
  n142 -->|Serves| n137
  n143 -->|Serves| n137
  n144 -->|Serves| n137
  n144 -->|Serves| n138
  n145 -->|Serves| n137
  n145 -->|Serves| n138
  n146 -->|Serves| n137
  n146 -->|Depends on| n167
  n147 -->|Serves| n137
  n147 -->|Depends on| n151
  n148 -->|Serves| n137
  n148 -->|Depends on| n164
  n148 -->|Depends on| n51
  n148 -->|Depends on| n53
  n148 -->|Depends on| n163
  n148 -->|Depends on| n56
  n149 -->|Serves| n138
  n151 -->|Serves| n137
  n151 -->|Depends on| n162
  n151 -->|Depends on| n152
  n153 -->|Serves| n138
  n153 -->|Implements| n160
  n153 -->|Depends on| n158
  n153 -->|Depends on| n80
  n153 -->|Depends on| n136
  n153 -->|Depends on| n39
  n153 -->|Depends on| n41
  n153 -->|Depends on| n36
  n153 -->|Depends on| n55
  n153 -->|Depends on| n164
  n153 -->|Depends on| n163
  n154 -->|Serves| n137
  n154 -->|Implements| n152
  n154 -->|Depends on| n150
  n154 -->|Depends on| n170
  n154 -->|Depends on| n55
  n154 -->|Depends on| n62
  n154 -->|Depends on| n69
  n154 -->|Depends on| n71
  n154 -->|Depends on| n61
  n154 -->|Depends on| n63
  n154 -->|Depends on| n67
  n154 -->|Depends on| n74
  n154 -->|Depends on| n64
  n154 -->|Depends on| n70
  n154 -->|Depends on| n72
  n154 -->|Depends on| n76
  n154 -->|Depends on| n75
  n154 -->|Depends on| n58
  n154 -->|Depends on| n66
  n154 -->|Depends on| n163
  n155 -->|Serves| n137
  n155 -->|Implements| n150
  n155 -->|Depends on| n89
  n155 -->|Depends on| n156
  n155 -->|Depends on| n7
  n155 -->|Depends on| n73
  n155 -->|Depends on| n84
  n155 -->|Depends on| n92
  n155 -->|Depends on| n96
  n155 -->|Depends on| n91
  n155 -->|Depends on| n83
  n155 -->|Depends on| n94
  n155 -->|Depends on| n85
  n155 -->|Depends on| n87
  n155 -->|Depends on| n88
  n155 -->|Depends on| n93
  n155 -->|Depends on| n51
  n155 -->|Depends on| n163
  n157 -->|Serves| n137
  n157 -->|Applied by| n162
  n157 -->|Applied by| n151
  n157 -->|Applied by| n167
  n157 -->|Applied by| n159
  n157 -->|Applied by| n154
  n157 -->|Applied by| n161
  n157 -->|Applied by| n153
  n157 -->|Applied by| n155
  n157 -->|Applied by| n169
  n157 -->|Applied by| n165
  n159 -->|Serves| n138
  n159 -->|Depends on| n162
  n159 -->|Depends on| n160
  n161 -->|Serves| n137
  n161 -->|Implements| n168
  n161 -->|Depends on| n166
  n161 -->|Depends on| n216
  n161 -->|Depends on| n214
  n161 -->|Depends on| n55
  n161 -->|Depends on| n212
  n161 -->|Depends on| n210
  n161 -->|Depends on| n211
  n161 -->|Depends on| n209
  n161 -->|Depends on| n215
  n161 -->|Depends on| n163
  n162 -->|Serves| n137
  n162 -->|Depends on| n148
  n162 -->|Depends on| n163
  n163 -->|Written in| n57
  n165 -->|Serves| n138
  n165 -->|Implements| n158
  n165 -->|Depends on| n80
  n165 -->|Depends on| n82
  n165 -->|Depends on| n136
  n165 -->|Depends on| n1
  n165 -->|Depends on| n11
  n165 -->|Depends on| n2
  n165 -->|Depends on| n39
  n165 -->|Depends on| n50
  n165 -->|Depends on| n47
  n165 -->|Depends on| n31
  n165 -->|Depends on| n36
  n165 -->|Depends on| n148
  n165 -->|Depends on| n51
  n165 -->|Depends on| n126
  n165 -->|Depends on| n163
  n165 -->|Depends on| n55
  n167 -->|Serves| n137
  n167 -->|Depends on| n162
  n167 -->|Depends on| n168
  n169 -->|Serves| n137
  n169 -->|Implements| n166
  n169 -->|Depends on| n148
  n169 -->|Depends on| n214
  n169 -->|Depends on| n55
  n169 -->|Depends on| n212
  n169 -->|Depends on| n210
  n169 -->|Depends on| n217
  n169 -->|Depends on| n213
  n169 -->|Depends on| n51
  n169 -->|Depends on| n163
  n172 -->|Verifies| n146
  n172 -->|Verifies| n147
  n172 -->|In| n193
  n172 -->|Depends on| n148
  n172 -->|Depends on| n171
  n172 -->|Depends on| n176
  n172 -->|Depends on| n189
  n173 -->|Verifies| n159
  n173 -->|Verifies| n153
  n173 -->|Verifies| n165
  n173 -->|In| n193
  n173 -->|Depends on| n159
  n173 -->|Depends on| n171
  n173 -->|Depends on| n177
  n173 -->|Depends on| n189
  n174 -->|Verifies| n148
  n174 -->|Verifies| n162
  n174 -->|Verifies| n151
  n174 -->|Verifies| n167
  n174 -->|Verifies| n154
  n174 -->|Verifies| n161
  n174 -->|Verifies| n155
  n174 -->|Verifies| n169
  n174 -->|In| n193
  n174 -->|Depends on| n151
  n174 -->|Depends on| n167
  n174 -->|Depends on| n148
  n174 -->|Depends on| n171
  n174 -->|Depends on| n176
  n174 -->|Depends on| n189
  n178 -->|Chooses| n155
  n178 -->|In| n193
  n178 -->|Serves| n137
  n179 -->|Chooses| n154
  n179 -->|In| n193
  n179 -->|Serves| n137
  n180 -->|Chooses| n146
  n180 -->|Chooses| n147
  n180 -->|In| n193
  n180 -->|Serves| n137
  n181 -->|Serves| n137
  n181 -->|Applied by| n179
  n181 -->|Applied by| n178
  n181 -->|Applied by| n192
  n181 -->|Applied by| n191
  n181 -->|Applied by| n183
  n181 -->|Applied by| n180
  n181 -->|Applied by| n187
  n181 -->|Applied by| n186
  n181 -->|Applied by| n190
  n182 -->|Chooses| n197
  n182 -->|In| n193
  n182 -->|Serves| n137
  n183 -->|In| n193
  n183 -->|Serves| n137
  n184 -->|Verifies| n51
  n184 -->|Verifies| n53
  n184 -->|Verifies| n55
  n184 -->|Verifies| n56
  n184 -->|Verifies| n197
  n184 -->|In| n193
  n184 -->|Depends on| n51
  n184 -->|Depends on| n53
  n184 -->|Depends on| n55
  n184 -->|Depends on| n56
  n184 -->|Depends on| n188
  n184 -->|Depends on| n175
  n184 -->|Depends on| n189
  n186 -->|Chooses| n165
  n186 -->|In| n193
  n186 -->|Serves| n138
  n187 -->|Chooses| n153
  n187 -->|In| n193
  n187 -->|Serves| n138
  n189 -->|Written in| n57
  n190 -->|Chooses| n129
  n190 -->|In| n193
  n190 -->|Serves| n138
  n191 -->|Chooses| n169
  n191 -->|In| n193
  n191 -->|Serves| n137
  n192 -->|Chooses| n161
  n192 -->|In| n193
  n192 -->|Serves| n137
  n194 -->|Serves| n137
  n194 -->|Applied by| n51
  n194 -->|Applied by| n53
  n194 -->|Applied by| n55
  n194 -->|Applied by| n56
  n194 -->|Applied by| n182
  n195 -->|Verifies| n20
  n195 -->|In| n193
  n195 -->|Depends on| n20
  n195 -->|Depends on| n171
  n195 -->|Depends on| n126
  n195 -->|Depends on| n36
  n195 -->|Depends on| n189
  n196 -->|Verifies| n119
  n196 -->|Verifies| n129
  n196 -->|In| n193
  n196 -->|Depends on| n119
  n196 -->|Depends on| n185
  n196 -->|Depends on| n122
  n196 -->|Depends on| n35
  n196 -->|Depends on| n126
  n196 -->|Depends on| n189
  n197 -->|Implements| n52
  n197 -->|Depends on| n188
  n198 -->|Serves| n137
  n199 -->|Serves| n137
  n200 -->|Ships| n206
  n200 -->|Follows the policy| n207
  n201 -->|Serves| n137
  n203 -->|Runs elsewhere| n200
  n203 -->|Its writer's settings| n202
  n204 -->|Serves| n137
  n205 -->|Ships| n203
  n207 -->|Its obligations| n198
  n207 -->|Its obligations| n204
  n207 -->|Its obligations| n199
  n207 -->|Its obligations| n201
  n209 -->|Defined by| n216
  n209 -->|Depends on| n216
  n210 -->|Defined by| n216
  n210 -->|Depends on| n216
  n210 -->|Depends on| n212
  n210 -->|Depends on| n214
  n211 -->|Defined by| n216
  n211 -->|Depends on| n216
  n212 -->|Defined by| n216
  n212 -->|Depends on| n216
  n212 -->|Depends on| n214
  n213 -->|Defined by| n216
  n213 -->|Depends on| n216
  n213 -->|Depends on| n208
  n215 -->|Defined by| n216
  n215 -->|Depends on| n216
  n217 -->|Defined by| n216
  n217 -->|Depends on| n216
  n217 -->|Depends on| n208
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
