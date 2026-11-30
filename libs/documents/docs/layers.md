# Layers

*The graph in force on 30 November 2026, ordered by distance to the goals.*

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
    n120["gzip, in base64<br/><small>Implementation</small>"]:::held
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
    n157["Version 0.6.1<br/><small>Release</small>"]:::neutral
  end
  subgraph rendering["Documents · Rendering"]
    n158["Documents at a terminal<br/><small>Function</small>"]:::held
    n159["Documents in Markdown<br/><small>Function</small>"]:::held
    n160["Common rendering<br/><small>Function</small>"]:::held
    n161["Names of the documents<br/><small>Standard</small>"]:::neutral
    n162["Figures of the documents written as files<br/><small>Port</small>"]:::neutral
    n163["Rendering of the files<br/><small>Function</small>"]:::held
    n164["Syntax of the documents written as files<br/><small>Port</small>"]:::neutral
    n165["HTML writer<br/><small>Function</small>"]:::held
    n166["Markdown writer<br/><small>Function</small>"]:::held
    n167["Mermaid diagrams<br/><small>Function</small>"]:::held
    n168["How Mermaid figures are drawn<br/><small>Decision</small>"]:::neutral
    n169["One renderer, its syntax a choice<br/><small>Architecture decision</small>"]:::held
    n170["Figures of the page<br/><small>Port</small>"]:::neutral
    n171["Rendering in the page<br/><small>Function</small>"]:::held
    n172["Syntax of the page<br/><small>Port</small>"]:::neutral
    n173["Plain text writer<br/><small>Function</small>"]:::held
    n174["The renderer<br/><small>Function</small>"]:::held
    n175["Words of the renderers<br/><small>Message catalog</small>"]:::neutral
    n176["Places in a sentence<br/><small>Decision</small>"]:::neutral
    n177["Figures in SVG<br/><small>Function</small>"]:::held
    n178["Figures of the terminal<br/><small>Port</small>"]:::neutral
    n179["Rendering in the terminal<br/><small>Function</small>"]:::held
    n180["Syntax of the terminal<br/><small>Port</small>"]:::neutral
    n181["Figures as text<br/><small>Function</small>"]:::held
    n182["Heading levels of Markdown documents<br/><small>Decision</small>"]:::neutral
  end
  subgraph samples["Documents · Samples"]
    n183["The documents the scenarios render<br/><small>Decision</small>"]:::neutral
  end
  subgraph scenarios["Documents · Scenarios"]
    n184["Answers written in their formats<br/><small>Scenario</small>"]:::held
    n185["The documents in the page<br/><small>Scenario</small>"]:::held
    n186["The documents, rendered<br/><small>Scenario</small>"]:::held
    n187["What the scenarios read and expect<br/><small>Decision</small>"]:::neutral
    n188["What the scenarios expect<br/><small>Decision</small>"]:::neutral
    n189["What the page expects<br/><small>Decision</small>"]:::neutral
    n190["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n191["Files in Markdown<br/><small>Technical choice</small>"]:::held
    n192["The formats of the answers<br/><small>Technical choice</small>"]:::held
    n193["The scenarios render as a project does<br/><small>Architecture decision</small>"]:::held
    n194["The scenarios' language<br/><small>Technical choice</small>"]:::held
    n195["Read by the engine<br/><small>Technical choice</small>"]:::held
    n196["The language of the documents, written<br/><small>Scenario</small>"]:::held
    n197["A page asked for<br/><small>Decision</small>"]:::neutral
    n198["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n199["The page in HTML<br/><small>Technical choice</small>"]:::held
    n200["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n201["Style sheets read beside the library<br/><small>Technical choice</small>"]:::held
    n202["Figures at a terminal, as text<br/><small>Technical choice</small>"]:::held
    n203["The terminal in text<br/><small>Technical choice</small>"]:::held
    n204["Test<br/><small>Environment</small>"]:::neutral
    n205["The explorer of a large graph<br/><small>Scenario</small>"]:::held
    n206["A page made<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["Documents · SDLC"]
    n207["Its code verified<br/><small>Obligation</small>"]:::neutral
    n208["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n209["The next version<br/><small>Shipment</small>"]:::unknown
    n210["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n211["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n212["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n213["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n214["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n215["The renderers of documents<br/><small>Artefact</small>"]:::unknown
    n216["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Documents · What it takes"]
    n217["Browser<br/><small>Environment</small>"]:::neutral
    n218["commands<br/><small>Package</small>"]:::neutral
    n219["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n220["Local<br/><small>Environment</small>"]:::neutral
    n221["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n222["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph text["Documents · Terminal text"]
    n223["Box drawing<br/><small>Standard</small>"]:::neutral
    n224["Code lines<br/><small>Syntax element</small>"]:::held
    n225["Columns<br/><small>Syntax element</small>"]:::held
    n226["Item line<br/><small>Syntax element</small>"]:::held
    n227["Padded cell<br/><small>Syntax element</small>"]:::held
    n228["Path step<br/><small>Syntax element</small>"]:::held
    n229["Columns in the terminal<br/><small>Decision</small>"]:::neutral
    n230["Lines of the terminal<br/><small>Syntax element</small>"]:::held
    n231["Terminal text<br/><small>Decision</small>"]:::neutral
    n232["Tree branch<br/><small>Syntax element</small>"]:::held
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
  n20 -->|Depends on| n160
  n20 -->|Depends on| n135
  n20 -->|Depends on| n175
  n20 -->|Depends on| n63
  n26 -->|Serves| n147
  n26 -->|Part of| n23
  n26 -->|Depends on| n25
  n26 -->|Depends on| n24
  n26 -->|Depends on| n21
  n26 -->|Depends on| n19
  n26 -->|Depends on| n22
  n26 -->|Depends on| n20
  n26 -->|Depends on| n160
  n26 -->|Depends on| n145
  n26 -->|Depends on| n130
  n26 -->|Depends on| n136
  n26 -->|Depends on| n122
  n26 -->|Depends on| n89
  n26 -->|Depends on| n88
  n26 -->|Depends on| n90
  n26 -->|Depends on| n0
  n26 -->|Depends on| n161
  n26 -->|Depends on| n176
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
  n28 -->|Chooses| n158
  n28 -->|Chooses| n159
  n28 -->|Serves| n146
  n29 -->|Chooses| n60
  n29 -->|Serves| n146
  n30 -->|Chooses| n60
  n30 -->|Chooses| n166
  n30 -->|Chooses| n167
  n30 -->|Chooses| n173
  n30 -->|Chooses| n181
  n30 -->|Chooses| n165
  n30 -->|Chooses| n177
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
  n157 -->|Serves| n147
  n158 -->|Serves| n146
  n158 -->|Depends on| n179
  n159 -->|Serves| n146
  n159 -->|Depends on| n163
  n160 -->|Serves| n146
  n160 -->|Depends on| n176
  n160 -->|Depends on| n57
  n160 -->|Depends on| n61
  n160 -->|Depends on| n175
  n160 -->|Depends on| n65
  n161 -->|Serves| n147
  n163 -->|Serves| n146
  n163 -->|Depends on| n174
  n163 -->|Depends on| n164
  n165 -->|Serves| n147
  n165 -->|Implements| n172
  n165 -->|Depends on| n170
  n165 -->|Depends on| n89
  n165 -->|Depends on| n145
  n165 -->|Depends on| n45
  n165 -->|Depends on| n47
  n165 -->|Depends on| n42
  n165 -->|Depends on| n63
  n165 -->|Depends on| n176
  n165 -->|Depends on| n175
  n166 -->|Serves| n146
  n166 -->|Implements| n164
  n166 -->|Depends on| n162
  n166 -->|Depends on| n182
  n166 -->|Depends on| n63
  n166 -->|Depends on| n71
  n166 -->|Depends on| n78
  n166 -->|Depends on| n80
  n166 -->|Depends on| n70
  n166 -->|Depends on| n72
  n166 -->|Depends on| n76
  n166 -->|Depends on| n83
  n166 -->|Depends on| n73
  n166 -->|Depends on| n79
  n166 -->|Depends on| n81
  n166 -->|Depends on| n85
  n166 -->|Depends on| n84
  n166 -->|Depends on| n67
  n166 -->|Depends on| n75
  n166 -->|Depends on| n175
  n167 -->|Serves| n146
  n167 -->|Implements| n162
  n167 -->|Depends on| n98
  n167 -->|Depends on| n168
  n167 -->|Depends on| n7
  n167 -->|Depends on| n82
  n167 -->|Depends on| n93
  n167 -->|Depends on| n101
  n167 -->|Depends on| n105
  n167 -->|Depends on| n100
  n167 -->|Depends on| n92
  n167 -->|Depends on| n103
  n167 -->|Depends on| n94
  n167 -->|Depends on| n96
  n167 -->|Depends on| n97
  n167 -->|Depends on| n102
  n167 -->|Depends on| n57
  n167 -->|Depends on| n175
  n169 -->|Serves| n146
  n169 -->|Applied by| n174
  n169 -->|Applied by| n163
  n169 -->|Applied by| n179
  n169 -->|Applied by| n171
  n169 -->|Applied by| n166
  n169 -->|Applied by| n173
  n169 -->|Applied by| n165
  n169 -->|Applied by| n167
  n169 -->|Applied by| n181
  n169 -->|Applied by| n177
  n171 -->|Serves| n147
  n171 -->|Depends on| n174
  n171 -->|Depends on| n172
  n173 -->|Serves| n146
  n173 -->|Implements| n180
  n173 -->|Depends on| n178
  n173 -->|Depends on| n231
  n173 -->|Depends on| n229
  n173 -->|Depends on| n63
  n173 -->|Depends on| n227
  n173 -->|Depends on| n225
  n173 -->|Depends on| n226
  n173 -->|Depends on| n224
  n173 -->|Depends on| n230
  n173 -->|Depends on| n175
  n174 -->|Serves| n146
  n174 -->|Depends on| n160
  n174 -->|Depends on| n175
  n175 -->|Written in| n66
  n177 -->|Serves| n147
  n177 -->|Implements| n170
  n177 -->|Depends on| n89
  n177 -->|Depends on| n91
  n177 -->|Depends on| n145
  n177 -->|Depends on| n1
  n177 -->|Depends on| n11
  n177 -->|Depends on| n2
  n177 -->|Depends on| n45
  n177 -->|Depends on| n56
  n177 -->|Depends on| n53
  n177 -->|Depends on| n37
  n177 -->|Depends on| n42
  n177 -->|Depends on| n160
  n177 -->|Depends on| n57
  n177 -->|Depends on| n135
  n177 -->|Depends on| n175
  n177 -->|Depends on| n63
  n179 -->|Serves| n146
  n179 -->|Depends on| n174
  n179 -->|Depends on| n180
  n181 -->|Serves| n146
  n181 -->|Implements| n178
  n181 -->|Depends on| n160
  n181 -->|Depends on| n229
  n181 -->|Depends on| n63
  n181 -->|Depends on| n227
  n181 -->|Depends on| n225
  n181 -->|Depends on| n232
  n181 -->|Depends on| n228
  n181 -->|Depends on| n57
  n181 -->|Depends on| n175
  n184 -->|Verifies| n158
  n184 -->|Verifies| n159
  n184 -->|In| n204
  n184 -->|Depends on| n160
  n184 -->|Depends on| n183
  n184 -->|Depends on| n188
  n184 -->|Depends on| n200
  n185 -->|Verifies| n171
  n185 -->|Verifies| n165
  n185 -->|Verifies| n177
  n185 -->|In| n204
  n185 -->|Depends on| n171
  n185 -->|Depends on| n183
  n185 -->|Depends on| n189
  n185 -->|Depends on| n200
  n186 -->|Verifies| n160
  n186 -->|Verifies| n174
  n186 -->|Verifies| n163
  n186 -->|Verifies| n179
  n186 -->|Verifies| n166
  n186 -->|Verifies| n173
  n186 -->|Verifies| n167
  n186 -->|Verifies| n181
  n186 -->|In| n204
  n186 -->|Depends on| n163
  n186 -->|Depends on| n179
  n186 -->|Depends on| n160
  n186 -->|Depends on| n183
  n186 -->|Depends on| n188
  n186 -->|Depends on| n200
  n190 -->|Chooses| n167
  n190 -->|In| n204
  n190 -->|Serves| n146
  n191 -->|Chooses| n166
  n191 -->|In| n204
  n191 -->|Serves| n146
  n192 -->|Chooses| n158
  n192 -->|Chooses| n159
  n192 -->|In| n204
  n192 -->|Serves| n146
  n193 -->|Serves| n146
  n193 -->|Applied by| n194
  n193 -->|Applied by| n191
  n193 -->|Applied by| n190
  n193 -->|Applied by| n203
  n193 -->|Applied by| n202
  n193 -->|Applied by| n195
  n193 -->|Applied by| n192
  n193 -->|Applied by| n199
  n193 -->|Applied by| n198
  n193 -->|Applied by| n201
  n194 -->|Chooses| n60
  n194 -->|In| n204
  n194 -->|Serves| n146
  n195 -->|In| n204
  n195 -->|Serves| n146
  n196 -->|Verifies| n57
  n196 -->|Verifies| n61
  n196 -->|Verifies| n63
  n196 -->|Verifies| n65
  n196 -->|Verifies| n60
  n196 -->|In| n204
  n196 -->|Depends on| n57
  n196 -->|Depends on| n61
  n196 -->|Depends on| n63
  n196 -->|Depends on| n65
  n196 -->|Depends on| n59
  n196 -->|Depends on| n187
  n196 -->|Depends on| n200
  n198 -->|Chooses| n177
  n198 -->|In| n204
  n198 -->|Serves| n147
  n199 -->|Chooses| n165
  n199 -->|In| n204
  n199 -->|Serves| n147
  n200 -->|Written in| n66
  n201 -->|Chooses| n138
  n201 -->|In| n204
  n201 -->|Serves| n147
  n202 -->|Chooses| n181
  n202 -->|In| n204
  n202 -->|Serves| n146
  n203 -->|Chooses| n173
  n203 -->|In| n204
  n203 -->|Serves| n146
  n205 -->|Verifies| n20
  n205 -->|In| n204
  n205 -->|Depends on| n20
  n205 -->|Depends on| n183
  n205 -->|Depends on| n135
  n205 -->|Depends on| n42
  n205 -->|Depends on| n200
  n206 -->|Verifies| n128
  n206 -->|Verifies| n138
  n206 -->|In| n204
  n206 -->|Depends on| n128
  n206 -->|Depends on| n197
  n206 -->|Depends on| n131
  n206 -->|Depends on| n41
  n206 -->|Depends on| n135
  n206 -->|Depends on| n200
  n207 -->|Serves| n146
  n208 -->|Serves| n146
  n209 -->|Ships| n215
  n209 -->|Follows the policy| n216
  n210 -->|Serves| n146
  n212 -->|Runs elsewhere| n209
  n212 -->|Its writer's settings| n211
  n213 -->|Serves| n146
  n214 -->|Ships| n212
  n216 -->|Its obligations| n207
  n216 -->|Its obligations| n213
  n216 -->|Its obligations| n208
  n216 -->|Its obligations| n210
  n218 -->|Serves| n146
  n219 -->|Chooses| n60
  n219 -->|Chooses| n166
  n219 -->|Chooses| n167
  n219 -->|Chooses| n173
  n219 -->|Chooses| n181
  n219 -->|Chooses| n165
  n219 -->|Chooses| n177
  n219 -->|Chooses| n158
  n219 -->|Chooses| n159
  n219 -->|Chooses| n138
  n219 -->|Chooses| n120
  n219 -->|In| n220
  n221 -->|Chooses| n60
  n221 -->|Chooses| n18
  n221 -->|Chooses| n17
  n221 -->|Chooses| n16
  n221 -->|Chooses| n14
  n221 -->|Chooses| n15
  n221 -->|Takes| n32
  n221 -->|In| n217
  n222 -->|Serves| n146
  n222 -->|Applied by| n219
  n222 -->|Applied by| n221
  n224 -->|Defined by| n231
  n224 -->|Depends on| n231
  n225 -->|Defined by| n231
  n225 -->|Depends on| n231
  n225 -->|Depends on| n227
  n225 -->|Depends on| n229
  n226 -->|Defined by| n231
  n226 -->|Depends on| n231
  n227 -->|Defined by| n231
  n227 -->|Depends on| n231
  n227 -->|Depends on| n229
  n228 -->|Defined by| n231
  n228 -->|Depends on| n231
  n228 -->|Depends on| n223
  n230 -->|Defined by| n231
  n230 -->|Depends on| n231
  n232 -->|Defined by| n231
  n232 -->|Depends on| n231
  n232 -->|Depends on| n223
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
