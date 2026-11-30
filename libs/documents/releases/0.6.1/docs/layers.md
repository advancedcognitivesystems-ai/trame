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
  subgraph compositions["Documents · Compositions"]
    n28["Answers in every format<br/><small>Technical choice</small>"]:::neutral
    n29["In the language decided<br/><small>Technical choice</small>"]:::neutral
    n30["Documents in their syntaxes<br/><small>Technical choice</small>"]:::neutral
    n31["The documents' choices, taken whole<br/><small>Architecture decision</small>"]:::neutral
    n32["The page in a browser<br/><small>Technical choice</small>"]:::neutral
    n33["The page made on a machine<br/><small>Technical choice</small>"]:::neutral
  end
  subgraph html["Documents · HTML"]
    n34["Attribute presence<br/><small>Syntax element</small>"]:::held
    n35["Attribute selector<br/><small>Syntax element</small>"]:::held
    n36["Class selector<br/><small>Syntax element</small>"]:::held
    n37["Declaration<br/><small>Syntax element</small>"]:::held
    n38["Rule<br/><small>Syntax element</small>"]:::held
    n39["Variable<br/><small>Syntax element</small>"]:::held
    n40["Custom property<br/><small>Syntax element</small>"]:::held
    n41["DOCTYPE<br/><small>Syntax element</small>"]:::held
    n42["Escaped text<br/><small>Syntax element</small>"]:::held
    n43["Attributes<br/><small>Syntax element</small>"]:::held
    n44["Element over several lines<br/><small>Syntax element</small>"]:::held
    n45["HTML element<br/><small>Syntax element</small>"]:::held
    n46["End tag<br/><small>Syntax element</small>"]:::held
    n47["Heading of a rank<br/><small>Syntax element</small>"]:::held
    n48["Start tag<br/><small>Syntax element</small>"]:::held
    n49["JSON in a script<br/><small>Syntax element</small>"]:::held
    n50["Media feature<br/><small>Syntax element</small>"]:::held
    n51["Media rule<br/><small>Syntax element</small>"]:::held
    n52["Negation<br/><small>Syntax element</small>"]:::held
    n53["Path data<br/><small>Syntax element</small>"]:::held
    n54["Script<br/><small>Syntax element</small>"]:::held
    n55["Selector list<br/><small>Syntax element</small>"]:::held
    n56["Self-closing tag<br/><small>Syntax element</small>"]:::held
  end
  subgraph language["Documents · Language"]
    n57["Dates<br/><small>Function</small>"]:::held
    n58["The language of the documents<br/><small>Port</small>"]:::neutral
    n59["The language the documents are written in<br/><small>Decision</small>"]:::neutral
    n60["In the language decided<br/><small>Function</small>"]:::held
    n61["Lists<br/><small>Function</small>"]:::held
    n62["How a number is written<br/><small>Decision</small>"]:::neutral
    n63["Punctuation<br/><small>Function</small>"]:::held
    n64["The documents speak the views' language<br/><small>Architecture decision</small>"]:::held
    n65["Values with their units<br/><small>Function</small>"]:::held
    n66["The language of the library's words<br/><small>Decision</small>"]:::neutral
  end
  subgraph markdown["Documents · Markdown"]
    n67["Anchor<br/><small>Syntax element</small>"]:::held
    n68["Backtick string<br/><small>Syntax element</small>"]:::held
    n69["Blank line<br/><small>Syntax element</small>"]:::held
    n70["Block quote<br/><small>Syntax element</small>"]:::held
    n71["Sequence of blocks<br/><small>Syntax element</small>"]:::held
    n72["Code block<br/><small>Syntax element</small>"]:::held
    n73["Code span<br/><small>Syntax element</small>"]:::held
    n74["CommonMark<br/><small>Standard</small>"]:::neutral
    n75["Collapsible block<br/><small>Syntax element</small>"]:::held
    n76["Emphasis<br/><small>Syntax element</small>"]:::held
    n77["GitHub Flavored Markdown<br/><small>Standard</small>"]:::neutral
    n78["Heading<br/><small>Syntax element</small>"]:::held
    n79["Link<br/><small>Syntax element</small>"]:::held
    n80["List item<br/><small>Syntax element</small>"]:::held
    n81["Relative reference<br/><small>Syntax element</small>"]:::held
    n82["Small text<br/><small>Syntax element</small>"]:::held
    n83["Strong emphasis<br/><small>Syntax element</small>"]:::held
    n84["Table<br/><small>Syntax element</small>"]:::held
    n85["Table cell<br/><small>Syntax element</small>"]:::held
    n86["Delimiter row<br/><small>Syntax element</small>"]:::held
    n87["Table row<br/><small>Syntax element</small>"]:::held
  end
  subgraph markup["Documents · Documents in the page"]
    n88["Around the documents<br/><small>Decision</small>"]:::neutral
    n89["Documents in the page<br/><small>Decision</small>"]:::neutral
    n90["The explorer of a graph<br/><small>Decision</small>"]:::neutral
    n91["Figures in the page<br/><small>Decision</small>"]:::neutral
  end
  subgraph mermaid["Documents · Mermaid"]
    n92["Class definition<br/><small>Syntax element</small>"]:::held
    n93["Flowchart<br/><small>Syntax element</small>"]:::held
    n94["Gantt chart<br/><small>Syntax element</small>"]:::held
    n95["Name in a Gantt chart<br/><small>Syntax element</small>"]:::held
    n96["Section<br/><small>Syntax element</small>"]:::held
    n97["Task<br/><small>Syntax element</small>"]:::held
    n98["Mermaid<br/><small>Standard</small>"]:::neutral
    n99["Label<br/><small>Syntax element</small>"]:::held
    n100["Link<br/><small>Syntax element</small>"]:::held
    n101["Node<br/><small>Syntax element</small>"]:::held
    n102["Milestone<br/><small>Syntax element</small>"]:::held
    n103["Node style<br/><small>Syntax element</small>"]:::held
    n104["Style properties<br/><small>Syntax element</small>"]:::held
    n105["Subgraph<br/><small>Syntax element</small>"]:::held
  end
  subgraph packages["Documents · Packages"]
    n106["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n107["Trame<br/><small>Package</small>"]:::neutral
    n108["The people of the repository<br/><small>Package</small>"]:::neutral
    n109["std<br/><small>Package</small>"]:::neutral
  end
  subgraph page["Documents · The page"]
    n110["Banner<br/><small>Syntax element</small>"]:::held
    n111["Brand<br/><small>Syntax element</small>"]:::held
    n112["State of the compilation<br/><small>Syntax element</small>"]:::held
    n113["Dates<br/><small>Syntax element</small>"]:::held
    n114["What trame dev serves<br/><small>Decision</small>"]:::neutral
    n115["Head of the document<br/><small>Syntax element</small>"]:::held
    n116["Document picker<br/><small>Syntax element</small>"]:::held
    n117["Arrowheads of the figures<br/><small>Syntax element</small>"]:::held
    n118["Fonts<br/><small>Syntax element</small>"]:::held
    n119["Packing the graph<br/><small>Port</small>"]:::neutral
    n120["gzip, in base64<br/><small>Implementation</small>"]:::neutral
    n121["Logo<br/><small>Syntax element</small>"]:::held
    n122["Files for tools in the page<br/><small>Decision</small>"]:::neutral
    n123["Main area<br/><small>Syntax element</small>"]:::held
    n124["Rules of a narrow screen<br/><small>Syntax element</small>"]:::held
    n125["Style sheet of a narrow screen<br/><small>Style sheet</small>"]:::neutral
    n126["Navigation<br/><small>Syntax element</small>"]:::held
    n127["A page carries its graph compressed<br/><small>Decision</small>"]:::neutral
    n128["Page<br/><small>Function</small>"]:::held
    n129["Document of the page<br/><small>Syntax element</small>"]:::held
    n130["Regions of the page<br/><small>Decision</small>"]:::neutral
    n131["Scripts of the page<br/><small>Syntax element</small>"]:::held
    n132["Where the page's style sheets are<br/><small>Decision</small>"]:::neutral
    n133["The page's style sheets<br/><small>Port</small>"]:::neutral
    n134["Style sheet of the page<br/><small>Style sheet</small>"]:::neutral
    n135["Words of the page<br/><small>Message catalog</small>"]:::neutral
    n136["The renderings of a document<br/><small>Vocabulary</small>"]:::neutral
    n137["Choice of rendering<br/><small>Syntax element</small>"]:::held
    n138["Style sheets beside the library<br/><small>Implementation</small>"]:::held
    n139["Shell<br/><small>Syntax element</small>"]:::held
    n140["Side bar<br/><small>Syntax element</small>"]:::held
    n141["Style of the standalone document<br/><small>Decision</small>"]:::neutral
    n142["Colours of a status<br/><small>Syntax element</small>"]:::held
    n143["A style sheet writes no value<br/><small>Architecture decision</small>"]:::held
    n144["Theme<br/><small>Syntax element</small>"]:::held
    n145["The page<br/><small>Decision</small>"]:::neutral
  end
  subgraph product["Documents · Product"]
    n146["Documents rendered once, for every project<br/><small>Goal</small>"]:::neutral
    n147["A graph shown in a page, for every project<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Documents · Releases"]
    n148["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n149["Version 0.1.1<br/><small>Release</small>"]:::neutral
    n150["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n151["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n152["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n153["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n154["Version 0.5.1<br/><small>Release</small>"]:::neutral
    n155["Version 0.5.2<br/><small>Release</small>"]:::neutral
    n156["Version 0.6.0<br/><small>Release</small>"]:::neutral
  end
  subgraph rendering["Documents · Rendering"]
    n157["Documents at a terminal<br/><small>Function</small>"]:::held
    n158["Documents in Markdown<br/><small>Function</small>"]:::held
    n159["Common rendering<br/><small>Function</small>"]:::held
    n160["Names of the documents<br/><small>Standard</small>"]:::neutral
    n161["Figures of the documents written as files<br/><small>Port</small>"]:::neutral
    n162["Rendering of the files<br/><small>Function</small>"]:::held
    n163["Syntax of the documents written as files<br/><small>Port</small>"]:::neutral
    n164["HTML writer<br/><small>Function</small>"]:::held
    n165["Markdown writer<br/><small>Function</small>"]:::held
    n166["Mermaid diagrams<br/><small>Function</small>"]:::held
    n167["How Mermaid figures are drawn<br/><small>Decision</small>"]:::neutral
    n168["One renderer, its syntax a choice<br/><small>Architecture decision</small>"]:::held
    n169["Figures of the page<br/><small>Port</small>"]:::neutral
    n170["Rendering in the page<br/><small>Function</small>"]:::held
    n171["Syntax of the page<br/><small>Port</small>"]:::neutral
    n172["Plain text writer<br/><small>Function</small>"]:::held
    n173["The renderer<br/><small>Function</small>"]:::held
    n174["Words of the renderers<br/><small>Message catalog</small>"]:::neutral
    n175["Places in a sentence<br/><small>Decision</small>"]:::neutral
    n176["Figures in SVG<br/><small>Function</small>"]:::held
    n177["Figures of the terminal<br/><small>Port</small>"]:::neutral
    n178["Rendering in the terminal<br/><small>Function</small>"]:::held
    n179["Syntax of the terminal<br/><small>Port</small>"]:::neutral
    n180["Figures as text<br/><small>Function</small>"]:::held
    n181["Heading levels of Markdown documents<br/><small>Decision</small>"]:::neutral
  end
  subgraph samples["Documents · Samples"]
    n182["The documents the scenarios render<br/><small>Decision</small>"]:::neutral
  end
  subgraph scenarios["Documents · Scenarios"]
    n183["Answers written in their formats<br/><small>Scenario</small>"]:::held
    n184["The documents in the page<br/><small>Scenario</small>"]:::held
    n185["The documents, rendered<br/><small>Scenario</small>"]:::held
    n186["What the scenarios read and expect<br/><small>Decision</small>"]:::neutral
    n187["What the scenarios expect<br/><small>Decision</small>"]:::neutral
    n188["What the page expects<br/><small>Decision</small>"]:::neutral
    n189["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n190["Files in Markdown<br/><small>Technical choice</small>"]:::held
    n191["The formats of the answers<br/><small>Technical choice</small>"]:::held
    n192["The scenarios render as a project does<br/><small>Architecture decision</small>"]:::held
    n193["The scenarios' language<br/><small>Technical choice</small>"]:::held
    n194["Read by the engine<br/><small>Technical choice</small>"]:::held
    n195["The language of the documents, written<br/><small>Scenario</small>"]:::held
    n196["A page asked for<br/><small>Decision</small>"]:::neutral
    n197["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n198["The page in HTML<br/><small>Technical choice</small>"]:::held
    n199["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n200["Style sheets read beside the library<br/><small>Technical choice</small>"]:::held
    n201["Figures at a terminal, as text<br/><small>Technical choice</small>"]:::held
    n202["The terminal in text<br/><small>Technical choice</small>"]:::held
    n203["Test<br/><small>Environment</small>"]:::neutral
    n204["The explorer of a large graph<br/><small>Scenario</small>"]:::held
    n205["A page made<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["Documents · SDLC"]
    n206["Its code verified<br/><small>Obligation</small>"]:::neutral
    n207["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n208["The next version<br/><small>Shipment</small>"]:::unknown
    n209["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n210["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n211["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n212["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n213["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n214["The renderers of documents<br/><small>Artefact</small>"]:::unknown
    n215["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph text["Documents · Terminal text"]
    n216["Box drawing<br/><small>Standard</small>"]:::neutral
    n217["Code lines<br/><small>Syntax element</small>"]:::held
    n218["Columns<br/><small>Syntax element</small>"]:::held
    n219["Item line<br/><small>Syntax element</small>"]:::held
    n220["Padded cell<br/><small>Syntax element</small>"]:::held
    n221["Path step<br/><small>Syntax element</small>"]:::held
    n222["Columns in the terminal<br/><small>Decision</small>"]:::neutral
    n223["Lines of the terminal<br/><small>Syntax element</small>"]:::held
    n224["Terminal text<br/><small>Decision</small>"]:::neutral
    n225["Tree branch<br/><small>Syntax element</small>"]:::held
  end
  n14 -->|Implements| n22
  n14 -->|Depends on| n145
  n14 -->|Depends on| n114
  n15 -->|Implements| n19
  n15 -->|Depends on| n127
  n16 -->|Implements| n21
  n16 -->|Depends on| n145
  n16 -->|Depends on| n114
  n17 -->|Implements| n24
  n17 -->|Depends on| n145
  n18 -->|Implements| n25
  n18 -->|Depends on| n50
  n20 -->|Serves| n147
  n20 -->|Depends on| n145
  n20 -->|Depends on| n89
  n20 -->|Depends on| n91
  n20 -->|Depends on| n90
  n20 -->|Depends on| n0
  n20 -->|Depends on| n45
  n20 -->|Depends on| n48
  n20 -->|Depends on| n56
  n20 -->|Depends on| n53
  n20 -->|Depends on| n37
  n20 -->|Depends on| n42
  n20 -->|Depends on| n159
  n20 -->|Depends on| n135
  n20 -->|Depends on| n174
  n20 -->|Depends on| n63
  n26 -->|Serves| n147
  n26 -->|Part of| n23
  n26 -->|Depends on| n25
  n26 -->|Depends on| n24
  n26 -->|Depends on| n21
  n26 -->|Depends on| n19
  n26 -->|Depends on| n22
  n26 -->|Depends on| n20
  n26 -->|Depends on| n159
  n26 -->|Depends on| n145
  n26 -->|Depends on| n130
  n26 -->|Depends on| n136
  n26 -->|Depends on| n122
  n26 -->|Depends on| n89
  n26 -->|Depends on| n88
  n26 -->|Depends on| n90
  n26 -->|Depends on| n0
  n26 -->|Depends on| n160
  n26 -->|Depends on| n175
  n26 -->|Depends on| n63
  n26 -->|Depends on| n58
  n26 -->|Depends on| n45
  n26 -->|Depends on| n42
  n26 -->|Depends on| n35
  n26 -->|Depends on| n34
  n26 -->|Depends on| n55
  n26 -->|Depends on| n36
  n26 -->|Depends on| n135
  n27 -->|Serves| n147
  n27 -->|Applied by| n23
  n27 -->|Applied by| n20
  n28 -->|Chooses| n157
  n28 -->|Chooses| n158
  n28 -->|Serves| n146
  n29 -->|Chooses| n60
  n29 -->|Serves| n146
  n30 -->|Chooses| n60
  n30 -->|Chooses| n165
  n30 -->|Chooses| n166
  n30 -->|Chooses| n172
  n30 -->|Chooses| n180
  n30 -->|Chooses| n164
  n30 -->|Chooses| n176
  n30 -->|Takes| n29
  n30 -->|Serves| n146
  n31 -->|Serves| n146
  n31 -->|Serves| n147
  n31 -->|Applied by| n29
  n31 -->|Applied by| n30
  n31 -->|Applied by| n28
  n31 -->|Applied by| n33
  n31 -->|Applied by| n32
  n32 -->|Chooses| n60
  n32 -->|Chooses| n18
  n32 -->|Chooses| n17
  n32 -->|Chooses| n16
  n32 -->|Chooses| n14
  n32 -->|Chooses| n15
  n32 -->|Takes| n29
  n32 -->|Serves| n147
  n33 -->|Chooses| n138
  n33 -->|Chooses| n120
  n33 -->|Serves| n147
  n40 -->|Depends on| n37
  n44 -->|Depends on| n48
  n44 -->|Depends on| n46
  n45 -->|Depends on| n48
  n45 -->|Depends on| n46
  n47 -->|Depends on| n45
  n48 -->|Depends on| n43
  n54 -->|Depends on| n45
  n56 -->|Depends on| n43
  n57 -->|Serves| n146
  n57 -->|Depends on| n58
  n60 -->|Serves| n146
  n60 -->|Implements| n58
  n60 -->|Depends on| n59
  n61 -->|Serves| n146
  n61 -->|Depends on| n58
  n63 -->|Serves| n146
  n63 -->|Depends on| n58
  n64 -->|Serves| n146
  n64 -->|Applied by| n57
  n64 -->|Applied by| n61
  n64 -->|Applied by| n63
  n64 -->|Applied by| n65
  n64 -->|Applied by| n60
  n65 -->|Serves| n146
  n65 -->|Depends on| n62
  n67 -->|Depends on| n45
  n68 -->|Defined by| n74
  n68 -->|Depends on| n74
  n69 -->|Defined by| n74
  n69 -->|Depends on| n74
  n70 -->|Defined by| n74
  n70 -->|Depends on| n74
  n71 -->|Defined by| n74
  n71 -->|Depends on| n74
  n71 -->|Depends on| n69
  n72 -->|Defined by| n74
  n72 -->|Depends on| n74
  n72 -->|Depends on| n68
  n73 -->|Defined by| n74
  n73 -->|Depends on| n74
  n73 -->|Depends on| n68
  n75 -->|Depends on| n48
  n75 -->|Depends on| n46
  n75 -->|Depends on| n45
  n75 -->|Depends on| n69
  n76 -->|Defined by| n74
  n76 -->|Depends on| n74
  n78 -->|Defined by| n74
  n78 -->|Depends on| n74
  n79 -->|Defined by| n74
  n79 -->|Depends on| n74
  n80 -->|Defined by| n74
  n80 -->|Depends on| n74
  n82 -->|Depends on| n45
  n83 -->|Defined by| n74
  n83 -->|Depends on| n74
  n84 -->|Defined by| n77
  n84 -->|Depends on| n77
  n84 -->|Depends on| n87
  n84 -->|Depends on| n86
  n85 -->|Defined by| n77
  n85 -->|Depends on| n77
  n85 -->|Depends on| n74
  n86 -->|Defined by| n77
  n86 -->|Depends on| n77
  n87 -->|Defined by| n77
  n87 -->|Depends on| n77
  n87 -->|Depends on| n74
  n92 -->|Defined by| n98
  n92 -->|Depends on| n98
  n92 -->|Depends on| n104
  n93 -->|Defined by| n98
  n93 -->|Depends on| n98
  n94 -->|Defined by| n98
  n94 -->|Depends on| n98
  n95 -->|Defined by| n98
  n95 -->|Depends on| n98
  n96 -->|Defined by| n98
  n96 -->|Depends on| n98
  n96 -->|Depends on| n95
  n97 -->|Defined by| n98
  n97 -->|Depends on| n98
  n97 -->|Depends on| n95
  n99 -->|Defined by| n98
  n99 -->|Depends on| n98
  n100 -->|Defined by| n98
  n100 -->|Depends on| n98
  n100 -->|Depends on| n99
  n101 -->|Defined by| n98
  n101 -->|Depends on| n98
  n101 -->|Depends on| n99
  n102 -->|Defined by| n98
  n102 -->|Depends on| n98
  n102 -->|Depends on| n97
  n103 -->|Defined by| n98
  n103 -->|Depends on| n98
  n103 -->|Depends on| n104
  n104 -->|Defined by| n98
  n104 -->|Depends on| n98
  n105 -->|Defined by| n98
  n105 -->|Depends on| n98
  n105 -->|Depends on| n99
  n106 -->|Serves| n146
  n107 -->|Serves| n146
  n108 -->|Serves| n146
  n109 -->|Serves| n146
  n110 -->|Defined by| n145
  n110 -->|Depends on| n145
  n110 -->|Depends on| n130
  n110 -->|Depends on| n45
  n111 -->|Defined by| n145
  n111 -->|Depends on| n145
  n111 -->|Depends on| n121
  n111 -->|Depends on| n44
  n111 -->|Depends on| n45
  n112 -->|Defined by| n145
  n112 -->|Depends on| n145
  n112 -->|Depends on| n130
  n112 -->|Depends on| n45
  n113 -->|Defined by| n145
  n113 -->|Depends on| n145
  n113 -->|Depends on| n130
  n113 -->|Depends on| n44
  n113 -->|Depends on| n45
  n115 -->|Defined by| n145
  n115 -->|Depends on| n145
  n115 -->|Depends on| n130
  n115 -->|Depends on| n44
  n115 -->|Depends on| n45
  n115 -->|Depends on| n137
  n116 -->|Defined by| n145
  n116 -->|Depends on| n145
  n116 -->|Depends on| n130
  n116 -->|Depends on| n44
  n116 -->|Depends on| n45
  n117 -->|Defined by| n145
  n117 -->|Depends on| n145
  n117 -->|Depends on| n91
  n117 -->|Depends on| n1
  n117 -->|Depends on| n44
  n117 -->|Depends on| n45
  n117 -->|Depends on| n56
  n117 -->|Depends on| n53
  n118 -->|Depends on| n48
  n120 -->|Implements| n119
  n120 -->|Depends on| n127
  n121 -->|Defined by| n145
  n121 -->|Depends on| n145
  n121 -->|Depends on| n7
  n121 -->|Depends on| n44
  n121 -->|Depends on| n45
  n121 -->|Depends on| n56
  n121 -->|Depends on| n39
  n123 -->|Defined by| n145
  n123 -->|Depends on| n145
  n123 -->|Depends on| n130
  n123 -->|Depends on| n44
  n123 -->|Depends on| n45
  n123 -->|Depends on| n110
  n123 -->|Depends on| n115
  n124 -->|Defined by| n145
  n124 -->|Depends on| n145
  n124 -->|Depends on| n51
  n124 -->|Depends on| n50
  n125 -->|Uses the variables of| n9
  n125 -->|Uses the variables of| n12
  n125 -->|Uses the variables of| n6
  n125 -->|Styles| n128
  n126 -->|Defined by| n145
  n126 -->|Depends on| n145
  n126 -->|Depends on| n130
  n126 -->|Depends on| n45
  n128 -->|Serves| n147
  n128 -->|Depends on| n141
  n128 -->|Depends on| n7
  n128 -->|Depends on| n13
  n128 -->|Depends on| n4
  n128 -->|Depends on| n9
  n128 -->|Depends on| n8
  n128 -->|Depends on| n12
  n128 -->|Depends on| n5
  n128 -->|Depends on| n10
  n128 -->|Depends on| n3
  n128 -->|Depends on| n6
  n128 -->|Depends on| n133
  n128 -->|Depends on| n139
  n128 -->|Depends on| n144
  n128 -->|Depends on| n142
  n128 -->|Depends on| n124
  n128 -->|Depends on| n118
  n128 -->|Depends on| n131
  n128 -->|Depends on| n129
  n128 -->|Depends on| n38
  n128 -->|Depends on| n37
  n128 -->|Depends on| n135
  n128 -->|Depends on| n58
  n129 -->|Defined by| n145
  n129 -->|Depends on| n145
  n129 -->|Depends on| n41
  n129 -->|Depends on| n48
  n129 -->|Depends on| n46
  n129 -->|Depends on| n45
  n131 -->|Defined by| n145
  n131 -->|Depends on| n145
  n131 -->|Depends on| n54
  n131 -->|Depends on| n49
  n134 -->|Uses the variables of| n7
  n134 -->|Uses the variables of| n13
  n134 -->|Uses the variables of| n9
  n134 -->|Uses the variables of| n8
  n134 -->|Uses the variables of| n12
  n134 -->|Uses the variables of| n5
  n134 -->|Uses the variables of| n10
  n134 -->|Uses the variables of| n3
  n134 -->|Uses the variables of| n6
  n134 -->|Styles| n128
  n135 -->|Written in| n66
  n135 -->|Depends on| n66
  n137 -->|Defined by| n145
  n137 -->|Depends on| n145
  n137 -->|Depends on| n136
  n137 -->|Depends on| n130
  n137 -->|Depends on| n44
  n137 -->|Depends on| n45
  n138 -->|Implements| n133
  n138 -->|Depends on| n132
  n139 -->|Defined by| n145
  n139 -->|Depends on| n145
  n139 -->|Depends on| n44
  n139 -->|Depends on| n140
  n139 -->|Depends on| n123
  n139 -->|Depends on| n117
  n140 -->|Defined by| n145
  n140 -->|Depends on| n145
  n140 -->|Depends on| n44
  n140 -->|Depends on| n111
  n140 -->|Depends on| n112
  n140 -->|Depends on| n113
  n140 -->|Depends on| n126
  n140 -->|Depends on| n116
  n142 -->|Defined by| n145
  n142 -->|Depends on| n145
  n142 -->|Depends on| n38
  n142 -->|Depends on| n37
  n142 -->|Depends on| n39
  n142 -->|Depends on| n36
  n143 -->|Serves| n147
  n143 -->|Applied by| n134
  n143 -->|Applied by| n125
  n143 -->|Applied by| n144
  n143 -->|Applied by| n124
  n143 -->|Applied by| n128
  n144 -->|Defined by| n145
  n144 -->|Depends on| n145
  n144 -->|Depends on| n38
  n144 -->|Depends on| n51
  n144 -->|Depends on| n50
  n144 -->|Depends on| n35
  n144 -->|Depends on| n52
  n144 -->|Depends on| n40
  n144 -->|Depends on| n37
  n148 -->|Serves| n146
  n149 -->|Serves| n146
  n150 -->|Serves| n146
  n151 -->|Serves| n146
  n152 -->|Serves| n146
  n153 -->|Serves| n146
  n153 -->|Serves| n147
  n154 -->|Serves| n146
  n154 -->|Serves| n147
  n155 -->|Serves| n146
  n155 -->|Serves| n147
  n156 -->|Serves| n146
  n156 -->|Serves| n147
  n157 -->|Serves| n146
  n157 -->|Depends on| n178
  n158 -->|Serves| n146
  n158 -->|Depends on| n162
  n159 -->|Serves| n146
  n159 -->|Depends on| n175
  n159 -->|Depends on| n57
  n159 -->|Depends on| n61
  n159 -->|Depends on| n174
  n159 -->|Depends on| n65
  n160 -->|Serves| n147
  n162 -->|Serves| n146
  n162 -->|Depends on| n173
  n162 -->|Depends on| n163
  n164 -->|Serves| n147
  n164 -->|Implements| n171
  n164 -->|Depends on| n169
  n164 -->|Depends on| n89
  n164 -->|Depends on| n145
  n164 -->|Depends on| n45
  n164 -->|Depends on| n47
  n164 -->|Depends on| n42
  n164 -->|Depends on| n63
  n164 -->|Depends on| n175
  n164 -->|Depends on| n174
  n165 -->|Serves| n146
  n165 -->|Implements| n163
  n165 -->|Depends on| n161
  n165 -->|Depends on| n181
  n165 -->|Depends on| n63
  n165 -->|Depends on| n71
  n165 -->|Depends on| n78
  n165 -->|Depends on| n80
  n165 -->|Depends on| n70
  n165 -->|Depends on| n72
  n165 -->|Depends on| n76
  n165 -->|Depends on| n83
  n165 -->|Depends on| n73
  n165 -->|Depends on| n79
  n165 -->|Depends on| n81
  n165 -->|Depends on| n85
  n165 -->|Depends on| n84
  n165 -->|Depends on| n67
  n165 -->|Depends on| n75
  n165 -->|Depends on| n174
  n166 -->|Serves| n146
  n166 -->|Implements| n161
  n166 -->|Depends on| n98
  n166 -->|Depends on| n167
  n166 -->|Depends on| n7
  n166 -->|Depends on| n82
  n166 -->|Depends on| n93
  n166 -->|Depends on| n101
  n166 -->|Depends on| n105
  n166 -->|Depends on| n100
  n166 -->|Depends on| n92
  n166 -->|Depends on| n103
  n166 -->|Depends on| n94
  n166 -->|Depends on| n96
  n166 -->|Depends on| n97
  n166 -->|Depends on| n102
  n166 -->|Depends on| n57
  n166 -->|Depends on| n174
  n168 -->|Serves| n146
  n168 -->|Applied by| n173
  n168 -->|Applied by| n162
  n168 -->|Applied by| n178
  n168 -->|Applied by| n170
  n168 -->|Applied by| n165
  n168 -->|Applied by| n172
  n168 -->|Applied by| n164
  n168 -->|Applied by| n166
  n168 -->|Applied by| n180
  n168 -->|Applied by| n176
  n170 -->|Serves| n147
  n170 -->|Depends on| n173
  n170 -->|Depends on| n171
  n172 -->|Serves| n146
  n172 -->|Implements| n179
  n172 -->|Depends on| n177
  n172 -->|Depends on| n224
  n172 -->|Depends on| n222
  n172 -->|Depends on| n63
  n172 -->|Depends on| n220
  n172 -->|Depends on| n218
  n172 -->|Depends on| n219
  n172 -->|Depends on| n217
  n172 -->|Depends on| n223
  n172 -->|Depends on| n174
  n173 -->|Serves| n146
  n173 -->|Depends on| n159
  n173 -->|Depends on| n174
  n174 -->|Written in| n66
  n176 -->|Serves| n147
  n176 -->|Implements| n169
  n176 -->|Depends on| n89
  n176 -->|Depends on| n91
  n176 -->|Depends on| n145
  n176 -->|Depends on| n1
  n176 -->|Depends on| n11
  n176 -->|Depends on| n2
  n176 -->|Depends on| n45
  n176 -->|Depends on| n56
  n176 -->|Depends on| n53
  n176 -->|Depends on| n37
  n176 -->|Depends on| n42
  n176 -->|Depends on| n159
  n176 -->|Depends on| n57
  n176 -->|Depends on| n135
  n176 -->|Depends on| n174
  n176 -->|Depends on| n63
  n178 -->|Serves| n146
  n178 -->|Depends on| n173
  n178 -->|Depends on| n179
  n180 -->|Serves| n146
  n180 -->|Implements| n177
  n180 -->|Depends on| n159
  n180 -->|Depends on| n222
  n180 -->|Depends on| n63
  n180 -->|Depends on| n220
  n180 -->|Depends on| n218
  n180 -->|Depends on| n225
  n180 -->|Depends on| n221
  n180 -->|Depends on| n57
  n180 -->|Depends on| n174
  n183 -->|Verifies| n157
  n183 -->|Verifies| n158
  n183 -->|In| n203
  n183 -->|Depends on| n159
  n183 -->|Depends on| n182
  n183 -->|Depends on| n187
  n183 -->|Depends on| n199
  n184 -->|Verifies| n170
  n184 -->|Verifies| n164
  n184 -->|Verifies| n176
  n184 -->|In| n203
  n184 -->|Depends on| n170
  n184 -->|Depends on| n182
  n184 -->|Depends on| n188
  n184 -->|Depends on| n199
  n185 -->|Verifies| n159
  n185 -->|Verifies| n173
  n185 -->|Verifies| n162
  n185 -->|Verifies| n178
  n185 -->|Verifies| n165
  n185 -->|Verifies| n172
  n185 -->|Verifies| n166
  n185 -->|Verifies| n180
  n185 -->|In| n203
  n185 -->|Depends on| n162
  n185 -->|Depends on| n178
  n185 -->|Depends on| n159
  n185 -->|Depends on| n182
  n185 -->|Depends on| n187
  n185 -->|Depends on| n199
  n189 -->|Chooses| n166
  n189 -->|In| n203
  n189 -->|Serves| n146
  n190 -->|Chooses| n165
  n190 -->|In| n203
  n190 -->|Serves| n146
  n191 -->|Chooses| n157
  n191 -->|Chooses| n158
  n191 -->|In| n203
  n191 -->|Serves| n146
  n192 -->|Serves| n146
  n192 -->|Applied by| n193
  n192 -->|Applied by| n190
  n192 -->|Applied by| n189
  n192 -->|Applied by| n202
  n192 -->|Applied by| n201
  n192 -->|Applied by| n194
  n192 -->|Applied by| n191
  n192 -->|Applied by| n198
  n192 -->|Applied by| n197
  n192 -->|Applied by| n200
  n193 -->|Chooses| n60
  n193 -->|In| n203
  n193 -->|Serves| n146
  n194 -->|In| n203
  n194 -->|Serves| n146
  n195 -->|Verifies| n57
  n195 -->|Verifies| n61
  n195 -->|Verifies| n63
  n195 -->|Verifies| n65
  n195 -->|Verifies| n60
  n195 -->|In| n203
  n195 -->|Depends on| n57
  n195 -->|Depends on| n61
  n195 -->|Depends on| n63
  n195 -->|Depends on| n65
  n195 -->|Depends on| n59
  n195 -->|Depends on| n186
  n195 -->|Depends on| n199
  n197 -->|Chooses| n176
  n197 -->|In| n203
  n197 -->|Serves| n147
  n198 -->|Chooses| n164
  n198 -->|In| n203
  n198 -->|Serves| n147
  n199 -->|Written in| n66
  n200 -->|Chooses| n138
  n200 -->|In| n203
  n200 -->|Serves| n147
  n201 -->|Chooses| n180
  n201 -->|In| n203
  n201 -->|Serves| n146
  n202 -->|Chooses| n172
  n202 -->|In| n203
  n202 -->|Serves| n146
  n204 -->|Verifies| n20
  n204 -->|In| n203
  n204 -->|Depends on| n20
  n204 -->|Depends on| n182
  n204 -->|Depends on| n135
  n204 -->|Depends on| n42
  n204 -->|Depends on| n199
  n205 -->|Verifies| n128
  n205 -->|Verifies| n138
  n205 -->|In| n203
  n205 -->|Depends on| n128
  n205 -->|Depends on| n196
  n205 -->|Depends on| n131
  n205 -->|Depends on| n41
  n205 -->|Depends on| n135
  n205 -->|Depends on| n199
  n206 -->|Serves| n146
  n207 -->|Serves| n146
  n208 -->|Ships| n214
  n208 -->|Follows the policy| n215
  n209 -->|Serves| n146
  n211 -->|Runs elsewhere| n208
  n211 -->|Its writer's settings| n210
  n212 -->|Serves| n146
  n213 -->|Ships| n211
  n215 -->|Its obligations| n206
  n215 -->|Its obligations| n212
  n215 -->|Its obligations| n207
  n215 -->|Its obligations| n209
  n217 -->|Defined by| n224
  n217 -->|Depends on| n224
  n218 -->|Defined by| n224
  n218 -->|Depends on| n224
  n218 -->|Depends on| n220
  n218 -->|Depends on| n222
  n219 -->|Defined by| n224
  n219 -->|Depends on| n224
  n220 -->|Defined by| n224
  n220 -->|Depends on| n224
  n220 -->|Depends on| n222
  n221 -->|Defined by| n224
  n221 -->|Depends on| n224
  n221 -->|Depends on| n216
  n223 -->|Defined by| n224
  n223 -->|Depends on| n224
  n225 -->|Defined by| n224
  n225 -->|Depends on| n224
  n225 -->|Depends on| n216
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
