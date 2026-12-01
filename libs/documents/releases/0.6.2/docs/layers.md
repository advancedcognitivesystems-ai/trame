# Layers

*The graph in force on 1 December 2026, ordered by distance to the goals.*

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
    n107["The judgment<br/><small>Package</small>"]:::neutral
    n108["Trame<br/><small>Package</small>"]:::neutral
    n109["The people of the repository<br/><small>Package</small>"]:::neutral
    n110["std<br/><small>Package</small>"]:::neutral
  end
  subgraph page["Documents · The page"]
    n111["Banner<br/><small>Syntax element</small>"]:::held
    n112["Brand<br/><small>Syntax element</small>"]:::held
    n113["State of the compilation<br/><small>Syntax element</small>"]:::held
    n114["Dates<br/><small>Syntax element</small>"]:::held
    n115["What trame dev serves<br/><small>Decision</small>"]:::neutral
    n116["Head of the document<br/><small>Syntax element</small>"]:::held
    n117["Document picker<br/><small>Syntax element</small>"]:::held
    n118["Arrowheads of the figures<br/><small>Syntax element</small>"]:::held
    n119["Fonts<br/><small>Syntax element</small>"]:::held
    n120["Packing the graph<br/><small>Port</small>"]:::neutral
    n121["gzip, in base64<br/><small>Implementation</small>"]:::held
    n122["Logo<br/><small>Syntax element</small>"]:::held
    n123["Files for tools in the page<br/><small>Decision</small>"]:::neutral
    n124["Main area<br/><small>Syntax element</small>"]:::held
    n125["Rules of a narrow screen<br/><small>Syntax element</small>"]:::held
    n126["Style sheet of a narrow screen<br/><small>Style sheet</small>"]:::neutral
    n127["Navigation<br/><small>Syntax element</small>"]:::held
    n128["A page carries its graph compressed<br/><small>Decision</small>"]:::neutral
    n129["Page<br/><small>Function</small>"]:::held
    n130["Document of the page<br/><small>Syntax element</small>"]:::held
    n131["Regions of the page<br/><small>Decision</small>"]:::neutral
    n132["Scripts of the page<br/><small>Syntax element</small>"]:::held
    n133["Where the page's style sheets are<br/><small>Decision</small>"]:::neutral
    n134["The page's style sheets<br/><small>Port</small>"]:::neutral
    n135["Style sheet of the page<br/><small>Style sheet</small>"]:::neutral
    n136["Words of the page<br/><small>Message catalog</small>"]:::neutral
    n137["The renderings of a document<br/><small>Vocabulary</small>"]:::neutral
    n138["Choice of rendering<br/><small>Syntax element</small>"]:::held
    n139["Style sheets beside the library<br/><small>Implementation</small>"]:::held
    n140["Shell<br/><small>Syntax element</small>"]:::held
    n141["Side bar<br/><small>Syntax element</small>"]:::held
    n142["Style of the standalone document<br/><small>Decision</small>"]:::neutral
    n143["Colours of a status<br/><small>Syntax element</small>"]:::held
    n144["A style sheet writes no value<br/><small>Architecture decision</small>"]:::held
    n145["Theme<br/><small>Syntax element</small>"]:::held
    n146["The page<br/><small>Decision</small>"]:::neutral
  end
  subgraph product["Documents · Product"]
    n147["Documents rendered once, for every project<br/><small>Goal</small>"]:::neutral
    n148["A graph shown in a page, for every project<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Documents · Releases"]
    n149["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n150["Version 0.1.1<br/><small>Release</small>"]:::neutral
    n151["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n152["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n153["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n154["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n155["Version 0.5.1<br/><small>Release</small>"]:::neutral
    n156["Version 0.5.2<br/><small>Release</small>"]:::neutral
    n157["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n158["Version 0.6.1<br/><small>Release</small>"]:::neutral
  end
  subgraph rendering["Documents · Rendering"]
    n159["Documents at a terminal<br/><small>Function</small>"]:::held
    n160["Documents in Markdown<br/><small>Function</small>"]:::held
    n161["Common rendering<br/><small>Function</small>"]:::held
    n162["Names of the documents<br/><small>Standard</small>"]:::neutral
    n163["Figures of the documents written as files<br/><small>Port</small>"]:::neutral
    n164["Rendering of the files<br/><small>Function</small>"]:::held
    n165["Syntax of the documents written as files<br/><small>Port</small>"]:::neutral
    n166["HTML writer<br/><small>Function</small>"]:::held
    n167["Markdown writer<br/><small>Function</small>"]:::held
    n168["Mermaid diagrams<br/><small>Function</small>"]:::held
    n169["How Mermaid figures are drawn<br/><small>Decision</small>"]:::neutral
    n170["One renderer, its syntax a choice<br/><small>Architecture decision</small>"]:::held
    n171["Figures of the page<br/><small>Port</small>"]:::neutral
    n172["Rendering in the page<br/><small>Function</small>"]:::held
    n173["Syntax of the page<br/><small>Port</small>"]:::neutral
    n174["Plain text writer<br/><small>Function</small>"]:::held
    n175["The renderer<br/><small>Function</small>"]:::held
    n176["Words of the renderers<br/><small>Message catalog</small>"]:::neutral
    n177["Places in a sentence<br/><small>Decision</small>"]:::neutral
    n178["Figures in SVG<br/><small>Function</small>"]:::held
    n179["Figures of the terminal<br/><small>Port</small>"]:::neutral
    n180["Rendering in the terminal<br/><small>Function</small>"]:::held
    n181["Syntax of the terminal<br/><small>Port</small>"]:::neutral
    n182["Figures as text<br/><small>Function</small>"]:::held
    n183["Heading levels of Markdown documents<br/><small>Decision</small>"]:::neutral
  end
  subgraph samples["Documents · Samples"]
    n184["The documents the scenarios render<br/><small>Decision</small>"]:::neutral
  end
  subgraph scenarios["Documents · Scenarios"]
    n185["Answers written in their formats<br/><small>Scenario</small>"]:::held
    n186["The documents in the page<br/><small>Scenario</small>"]:::held
    n187["The documents, rendered<br/><small>Scenario</small>"]:::held
    n188["What the scenarios read and expect<br/><small>Decision</small>"]:::neutral
    n189["What the scenarios expect<br/><small>Decision</small>"]:::neutral
    n190["What the page expects<br/><small>Decision</small>"]:::neutral
    n191["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n192["Files in Markdown<br/><small>Technical choice</small>"]:::held
    n193["The formats of the answers<br/><small>Technical choice</small>"]:::held
    n194["The scenarios render as a project does<br/><small>Architecture decision</small>"]:::held
    n195["The scenarios' language<br/><small>Technical choice</small>"]:::held
    n196["Read by the engine<br/><small>Technical choice</small>"]:::held
    n197["The language of the documents, written<br/><small>Scenario</small>"]:::held
    n198["A page asked for<br/><small>Decision</small>"]:::neutral
    n199["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n200["The page in HTML<br/><small>Technical choice</small>"]:::held
    n201["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n202["Style sheets read beside the library<br/><small>Technical choice</small>"]:::held
    n203["Figures at a terminal, as text<br/><small>Technical choice</small>"]:::held
    n204["The terminal in text<br/><small>Technical choice</small>"]:::held
    n205["Test<br/><small>Environment</small>"]:::neutral
    n206["The explorer of a large graph<br/><small>Scenario</small>"]:::held
    n207["A page made<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["Documents · SDLC"]
    n208["Its code verified<br/><small>Obligation</small>"]:::neutral
    n209["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n210["The next version<br/><small>Shipment</small>"]:::unknown
    n211["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n212["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n213["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n214["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n215["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n216["The renderers of documents<br/><small>Artefact</small>"]:::unknown
    n217["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Documents · What it takes"]
    n218["Browser<br/><small>Environment</small>"]:::neutral
    n219["commands<br/><small>Package</small>"]:::neutral
    n220["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n221["Local<br/><small>Environment</small>"]:::neutral
    n222["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n223["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph text["Documents · Terminal text"]
    n224["Box drawing<br/><small>Standard</small>"]:::neutral
    n225["Code lines<br/><small>Syntax element</small>"]:::held
    n226["Columns<br/><small>Syntax element</small>"]:::held
    n227["Item line<br/><small>Syntax element</small>"]:::held
    n228["Padded cell<br/><small>Syntax element</small>"]:::held
    n229["Path step<br/><small>Syntax element</small>"]:::held
    n230["Columns in the terminal<br/><small>Decision</small>"]:::neutral
    n231["Lines of the terminal<br/><small>Syntax element</small>"]:::held
    n232["Terminal text<br/><small>Decision</small>"]:::neutral
    n233["Tree branch<br/><small>Syntax element</small>"]:::held
  end
  n14 -->|Implements| n22
  n14 -->|Depends on| n146
  n14 -->|Depends on| n115
  n15 -->|Implements| n19
  n15 -->|Depends on| n128
  n16 -->|Implements| n21
  n16 -->|Depends on| n146
  n16 -->|Depends on| n115
  n17 -->|Implements| n24
  n17 -->|Depends on| n146
  n18 -->|Implements| n25
  n18 -->|Depends on| n50
  n20 -->|Serves| n148
  n20 -->|Depends on| n146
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
  n20 -->|Depends on| n161
  n20 -->|Depends on| n136
  n20 -->|Depends on| n176
  n20 -->|Depends on| n63
  n26 -->|Serves| n148
  n26 -->|Part of| n23
  n26 -->|Depends on| n25
  n26 -->|Depends on| n24
  n26 -->|Depends on| n21
  n26 -->|Depends on| n19
  n26 -->|Depends on| n22
  n26 -->|Depends on| n20
  n26 -->|Depends on| n161
  n26 -->|Depends on| n146
  n26 -->|Depends on| n131
  n26 -->|Depends on| n137
  n26 -->|Depends on| n123
  n26 -->|Depends on| n89
  n26 -->|Depends on| n88
  n26 -->|Depends on| n90
  n26 -->|Depends on| n0
  n26 -->|Depends on| n162
  n26 -->|Depends on| n177
  n26 -->|Depends on| n63
  n26 -->|Depends on| n58
  n26 -->|Depends on| n45
  n26 -->|Depends on| n42
  n26 -->|Depends on| n35
  n26 -->|Depends on| n34
  n26 -->|Depends on| n55
  n26 -->|Depends on| n36
  n26 -->|Depends on| n136
  n27 -->|Serves| n148
  n27 -->|Applied by| n23
  n27 -->|Applied by| n20
  n28 -->|Chooses| n159
  n28 -->|Chooses| n160
  n28 -->|Serves| n147
  n29 -->|Chooses| n60
  n29 -->|Serves| n147
  n30 -->|Chooses| n60
  n30 -->|Chooses| n167
  n30 -->|Chooses| n168
  n30 -->|Chooses| n174
  n30 -->|Chooses| n182
  n30 -->|Chooses| n166
  n30 -->|Chooses| n178
  n30 -->|Takes| n29
  n30 -->|Serves| n147
  n31 -->|Serves| n147
  n31 -->|Serves| n148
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
  n32 -->|Serves| n148
  n33 -->|Chooses| n139
  n33 -->|Chooses| n121
  n33 -->|Serves| n148
  n40 -->|Depends on| n37
  n44 -->|Depends on| n48
  n44 -->|Depends on| n46
  n45 -->|Depends on| n48
  n45 -->|Depends on| n46
  n47 -->|Depends on| n45
  n48 -->|Depends on| n43
  n54 -->|Depends on| n45
  n56 -->|Depends on| n43
  n57 -->|Serves| n147
  n57 -->|Depends on| n58
  n60 -->|Serves| n147
  n60 -->|Implements| n58
  n60 -->|Depends on| n59
  n61 -->|Serves| n147
  n61 -->|Depends on| n58
  n63 -->|Serves| n147
  n63 -->|Depends on| n58
  n64 -->|Serves| n147
  n64 -->|Applied by| n57
  n64 -->|Applied by| n61
  n64 -->|Applied by| n63
  n64 -->|Applied by| n65
  n64 -->|Applied by| n60
  n65 -->|Serves| n147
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
  n106 -->|Serves| n147
  n107 -->|Serves| n147
  n108 -->|Serves| n147
  n109 -->|Serves| n147
  n110 -->|Serves| n147
  n111 -->|Defined by| n146
  n111 -->|Depends on| n146
  n111 -->|Depends on| n131
  n111 -->|Depends on| n45
  n112 -->|Defined by| n146
  n112 -->|Depends on| n146
  n112 -->|Depends on| n122
  n112 -->|Depends on| n44
  n112 -->|Depends on| n45
  n113 -->|Defined by| n146
  n113 -->|Depends on| n146
  n113 -->|Depends on| n131
  n113 -->|Depends on| n45
  n114 -->|Defined by| n146
  n114 -->|Depends on| n146
  n114 -->|Depends on| n131
  n114 -->|Depends on| n44
  n114 -->|Depends on| n45
  n116 -->|Defined by| n146
  n116 -->|Depends on| n146
  n116 -->|Depends on| n131
  n116 -->|Depends on| n44
  n116 -->|Depends on| n45
  n116 -->|Depends on| n138
  n117 -->|Defined by| n146
  n117 -->|Depends on| n146
  n117 -->|Depends on| n131
  n117 -->|Depends on| n44
  n117 -->|Depends on| n45
  n118 -->|Defined by| n146
  n118 -->|Depends on| n146
  n118 -->|Depends on| n91
  n118 -->|Depends on| n1
  n118 -->|Depends on| n44
  n118 -->|Depends on| n45
  n118 -->|Depends on| n56
  n118 -->|Depends on| n53
  n119 -->|Depends on| n48
  n121 -->|Implements| n120
  n121 -->|Depends on| n128
  n122 -->|Defined by| n146
  n122 -->|Depends on| n146
  n122 -->|Depends on| n7
  n122 -->|Depends on| n44
  n122 -->|Depends on| n45
  n122 -->|Depends on| n56
  n122 -->|Depends on| n39
  n124 -->|Defined by| n146
  n124 -->|Depends on| n146
  n124 -->|Depends on| n131
  n124 -->|Depends on| n44
  n124 -->|Depends on| n45
  n124 -->|Depends on| n111
  n124 -->|Depends on| n116
  n125 -->|Defined by| n146
  n125 -->|Depends on| n146
  n125 -->|Depends on| n51
  n125 -->|Depends on| n50
  n126 -->|Uses the variables of| n9
  n126 -->|Uses the variables of| n12
  n126 -->|Uses the variables of| n6
  n126 -->|Styles| n129
  n127 -->|Defined by| n146
  n127 -->|Depends on| n146
  n127 -->|Depends on| n131
  n127 -->|Depends on| n45
  n129 -->|Serves| n148
  n129 -->|Depends on| n142
  n129 -->|Depends on| n7
  n129 -->|Depends on| n13
  n129 -->|Depends on| n4
  n129 -->|Depends on| n9
  n129 -->|Depends on| n8
  n129 -->|Depends on| n12
  n129 -->|Depends on| n5
  n129 -->|Depends on| n10
  n129 -->|Depends on| n3
  n129 -->|Depends on| n6
  n129 -->|Depends on| n134
  n129 -->|Depends on| n140
  n129 -->|Depends on| n145
  n129 -->|Depends on| n143
  n129 -->|Depends on| n125
  n129 -->|Depends on| n119
  n129 -->|Depends on| n132
  n129 -->|Depends on| n130
  n129 -->|Depends on| n38
  n129 -->|Depends on| n37
  n129 -->|Depends on| n136
  n129 -->|Depends on| n58
  n130 -->|Defined by| n146
  n130 -->|Depends on| n146
  n130 -->|Depends on| n41
  n130 -->|Depends on| n48
  n130 -->|Depends on| n46
  n130 -->|Depends on| n45
  n132 -->|Defined by| n146
  n132 -->|Depends on| n146
  n132 -->|Depends on| n54
  n132 -->|Depends on| n49
  n135 -->|Uses the variables of| n7
  n135 -->|Uses the variables of| n13
  n135 -->|Uses the variables of| n9
  n135 -->|Uses the variables of| n8
  n135 -->|Uses the variables of| n12
  n135 -->|Uses the variables of| n5
  n135 -->|Uses the variables of| n10
  n135 -->|Uses the variables of| n3
  n135 -->|Uses the variables of| n6
  n135 -->|Styles| n129
  n136 -->|Written in| n66
  n136 -->|Depends on| n66
  n138 -->|Defined by| n146
  n138 -->|Depends on| n146
  n138 -->|Depends on| n137
  n138 -->|Depends on| n131
  n138 -->|Depends on| n44
  n138 -->|Depends on| n45
  n139 -->|Implements| n134
  n139 -->|Depends on| n133
  n140 -->|Defined by| n146
  n140 -->|Depends on| n146
  n140 -->|Depends on| n44
  n140 -->|Depends on| n141
  n140 -->|Depends on| n124
  n140 -->|Depends on| n118
  n141 -->|Defined by| n146
  n141 -->|Depends on| n146
  n141 -->|Depends on| n44
  n141 -->|Depends on| n112
  n141 -->|Depends on| n113
  n141 -->|Depends on| n114
  n141 -->|Depends on| n127
  n141 -->|Depends on| n117
  n143 -->|Defined by| n146
  n143 -->|Depends on| n146
  n143 -->|Depends on| n38
  n143 -->|Depends on| n37
  n143 -->|Depends on| n39
  n143 -->|Depends on| n36
  n144 -->|Serves| n148
  n144 -->|Applied by| n135
  n144 -->|Applied by| n126
  n144 -->|Applied by| n145
  n144 -->|Applied by| n125
  n144 -->|Applied by| n129
  n145 -->|Defined by| n146
  n145 -->|Depends on| n146
  n145 -->|Depends on| n38
  n145 -->|Depends on| n51
  n145 -->|Depends on| n50
  n145 -->|Depends on| n35
  n145 -->|Depends on| n52
  n145 -->|Depends on| n40
  n145 -->|Depends on| n37
  n149 -->|Serves| n147
  n150 -->|Serves| n147
  n151 -->|Serves| n147
  n152 -->|Serves| n147
  n153 -->|Serves| n147
  n154 -->|Serves| n147
  n154 -->|Serves| n148
  n155 -->|Serves| n147
  n155 -->|Serves| n148
  n156 -->|Serves| n147
  n156 -->|Serves| n148
  n157 -->|Serves| n147
  n157 -->|Serves| n148
  n158 -->|Serves| n147
  n158 -->|Serves| n148
  n159 -->|Serves| n147
  n159 -->|Depends on| n180
  n160 -->|Serves| n147
  n160 -->|Depends on| n164
  n161 -->|Serves| n147
  n161 -->|Depends on| n177
  n161 -->|Depends on| n57
  n161 -->|Depends on| n61
  n161 -->|Depends on| n176
  n161 -->|Depends on| n65
  n162 -->|Serves| n148
  n164 -->|Serves| n147
  n164 -->|Depends on| n175
  n164 -->|Depends on| n165
  n166 -->|Serves| n148
  n166 -->|Implements| n173
  n166 -->|Depends on| n171
  n166 -->|Depends on| n89
  n166 -->|Depends on| n146
  n166 -->|Depends on| n45
  n166 -->|Depends on| n47
  n166 -->|Depends on| n42
  n166 -->|Depends on| n63
  n166 -->|Depends on| n177
  n166 -->|Depends on| n176
  n167 -->|Serves| n147
  n167 -->|Implements| n165
  n167 -->|Depends on| n163
  n167 -->|Depends on| n183
  n167 -->|Depends on| n63
  n167 -->|Depends on| n71
  n167 -->|Depends on| n78
  n167 -->|Depends on| n80
  n167 -->|Depends on| n70
  n167 -->|Depends on| n72
  n167 -->|Depends on| n76
  n167 -->|Depends on| n83
  n167 -->|Depends on| n73
  n167 -->|Depends on| n79
  n167 -->|Depends on| n81
  n167 -->|Depends on| n85
  n167 -->|Depends on| n84
  n167 -->|Depends on| n67
  n167 -->|Depends on| n75
  n167 -->|Depends on| n176
  n168 -->|Serves| n147
  n168 -->|Implements| n163
  n168 -->|Depends on| n98
  n168 -->|Depends on| n169
  n168 -->|Depends on| n7
  n168 -->|Depends on| n82
  n168 -->|Depends on| n93
  n168 -->|Depends on| n101
  n168 -->|Depends on| n105
  n168 -->|Depends on| n100
  n168 -->|Depends on| n92
  n168 -->|Depends on| n103
  n168 -->|Depends on| n94
  n168 -->|Depends on| n96
  n168 -->|Depends on| n97
  n168 -->|Depends on| n102
  n168 -->|Depends on| n57
  n168 -->|Depends on| n176
  n170 -->|Serves| n147
  n170 -->|Applied by| n175
  n170 -->|Applied by| n164
  n170 -->|Applied by| n180
  n170 -->|Applied by| n172
  n170 -->|Applied by| n167
  n170 -->|Applied by| n174
  n170 -->|Applied by| n166
  n170 -->|Applied by| n168
  n170 -->|Applied by| n182
  n170 -->|Applied by| n178
  n172 -->|Serves| n148
  n172 -->|Depends on| n175
  n172 -->|Depends on| n173
  n174 -->|Serves| n147
  n174 -->|Implements| n181
  n174 -->|Depends on| n179
  n174 -->|Depends on| n232
  n174 -->|Depends on| n230
  n174 -->|Depends on| n63
  n174 -->|Depends on| n228
  n174 -->|Depends on| n226
  n174 -->|Depends on| n227
  n174 -->|Depends on| n225
  n174 -->|Depends on| n231
  n174 -->|Depends on| n176
  n175 -->|Serves| n147
  n175 -->|Depends on| n161
  n175 -->|Depends on| n176
  n176 -->|Written in| n66
  n178 -->|Serves| n148
  n178 -->|Implements| n171
  n178 -->|Depends on| n89
  n178 -->|Depends on| n91
  n178 -->|Depends on| n146
  n178 -->|Depends on| n1
  n178 -->|Depends on| n11
  n178 -->|Depends on| n2
  n178 -->|Depends on| n45
  n178 -->|Depends on| n56
  n178 -->|Depends on| n53
  n178 -->|Depends on| n37
  n178 -->|Depends on| n42
  n178 -->|Depends on| n161
  n178 -->|Depends on| n57
  n178 -->|Depends on| n136
  n178 -->|Depends on| n176
  n178 -->|Depends on| n63
  n180 -->|Serves| n147
  n180 -->|Depends on| n175
  n180 -->|Depends on| n181
  n182 -->|Serves| n147
  n182 -->|Implements| n179
  n182 -->|Depends on| n161
  n182 -->|Depends on| n230
  n182 -->|Depends on| n63
  n182 -->|Depends on| n228
  n182 -->|Depends on| n226
  n182 -->|Depends on| n233
  n182 -->|Depends on| n229
  n182 -->|Depends on| n57
  n182 -->|Depends on| n176
  n185 -->|Verifies| n159
  n185 -->|Verifies| n160
  n185 -->|In| n205
  n185 -->|Depends on| n161
  n185 -->|Depends on| n184
  n185 -->|Depends on| n189
  n185 -->|Depends on| n201
  n186 -->|Verifies| n172
  n186 -->|Verifies| n166
  n186 -->|Verifies| n178
  n186 -->|In| n205
  n186 -->|Depends on| n172
  n186 -->|Depends on| n184
  n186 -->|Depends on| n190
  n186 -->|Depends on| n201
  n187 -->|Verifies| n161
  n187 -->|Verifies| n175
  n187 -->|Verifies| n164
  n187 -->|Verifies| n180
  n187 -->|Verifies| n167
  n187 -->|Verifies| n174
  n187 -->|Verifies| n168
  n187 -->|Verifies| n182
  n187 -->|In| n205
  n187 -->|Depends on| n164
  n187 -->|Depends on| n180
  n187 -->|Depends on| n161
  n187 -->|Depends on| n184
  n187 -->|Depends on| n189
  n187 -->|Depends on| n201
  n191 -->|Chooses| n168
  n191 -->|In| n205
  n191 -->|Serves| n147
  n192 -->|Chooses| n167
  n192 -->|In| n205
  n192 -->|Serves| n147
  n193 -->|Chooses| n159
  n193 -->|Chooses| n160
  n193 -->|In| n205
  n193 -->|Serves| n147
  n194 -->|Serves| n147
  n194 -->|Applied by| n195
  n194 -->|Applied by| n192
  n194 -->|Applied by| n191
  n194 -->|Applied by| n204
  n194 -->|Applied by| n203
  n194 -->|Applied by| n196
  n194 -->|Applied by| n193
  n194 -->|Applied by| n200
  n194 -->|Applied by| n199
  n194 -->|Applied by| n202
  n195 -->|Chooses| n60
  n195 -->|In| n205
  n195 -->|Serves| n147
  n196 -->|In| n205
  n196 -->|Serves| n147
  n197 -->|Verifies| n57
  n197 -->|Verifies| n61
  n197 -->|Verifies| n63
  n197 -->|Verifies| n65
  n197 -->|Verifies| n60
  n197 -->|In| n205
  n197 -->|Depends on| n57
  n197 -->|Depends on| n61
  n197 -->|Depends on| n63
  n197 -->|Depends on| n65
  n197 -->|Depends on| n59
  n197 -->|Depends on| n188
  n197 -->|Depends on| n201
  n199 -->|Chooses| n178
  n199 -->|In| n205
  n199 -->|Serves| n148
  n200 -->|Chooses| n166
  n200 -->|In| n205
  n200 -->|Serves| n148
  n201 -->|Written in| n66
  n202 -->|Chooses| n139
  n202 -->|In| n205
  n202 -->|Serves| n148
  n203 -->|Chooses| n182
  n203 -->|In| n205
  n203 -->|Serves| n147
  n204 -->|Chooses| n174
  n204 -->|In| n205
  n204 -->|Serves| n147
  n206 -->|Verifies| n20
  n206 -->|In| n205
  n206 -->|Depends on| n20
  n206 -->|Depends on| n184
  n206 -->|Depends on| n136
  n206 -->|Depends on| n42
  n206 -->|Depends on| n201
  n207 -->|Verifies| n129
  n207 -->|Verifies| n139
  n207 -->|In| n205
  n207 -->|Depends on| n129
  n207 -->|Depends on| n198
  n207 -->|Depends on| n132
  n207 -->|Depends on| n41
  n207 -->|Depends on| n136
  n207 -->|Depends on| n201
  n208 -->|Serves| n147
  n209 -->|Serves| n147
  n210 -->|Ships| n216
  n210 -->|Follows the policy| n217
  n211 -->|Serves| n147
  n213 -->|Runs elsewhere| n210
  n213 -->|Its writer's settings| n212
  n214 -->|Serves| n147
  n215 -->|Ships| n213
  n217 -->|Its obligations| n208
  n217 -->|Its obligations| n214
  n217 -->|Its obligations| n209
  n217 -->|Its obligations| n211
  n219 -->|Serves| n147
  n220 -->|Chooses| n60
  n220 -->|Chooses| n167
  n220 -->|Chooses| n168
  n220 -->|Chooses| n174
  n220 -->|Chooses| n182
  n220 -->|Chooses| n166
  n220 -->|Chooses| n178
  n220 -->|Chooses| n159
  n220 -->|Chooses| n160
  n220 -->|Chooses| n139
  n220 -->|Chooses| n121
  n220 -->|In| n221
  n222 -->|Chooses| n60
  n222 -->|Chooses| n18
  n222 -->|Chooses| n17
  n222 -->|Chooses| n16
  n222 -->|Chooses| n14
  n222 -->|Chooses| n15
  n222 -->|Takes| n32
  n222 -->|In| n218
  n223 -->|Serves| n147
  n223 -->|Applied by| n220
  n223 -->|Applied by| n222
  n225 -->|Defined by| n232
  n225 -->|Depends on| n232
  n226 -->|Defined by| n232
  n226 -->|Depends on| n232
  n226 -->|Depends on| n228
  n226 -->|Depends on| n230
  n227 -->|Defined by| n232
  n227 -->|Depends on| n232
  n228 -->|Defined by| n232
  n228 -->|Depends on| n232
  n228 -->|Depends on| n230
  n229 -->|Defined by| n232
  n229 -->|Depends on| n232
  n229 -->|Depends on| n224
  n231 -->|Defined by| n232
  n231 -->|Depends on| n232
  n233 -->|Defined by| n232
  n233 -->|Depends on| n232
  n233 -->|Depends on| n224
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
