# Layers

*The graph in force on 12 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph commands["Commands · Commands"]
    n0["Build<br/><small>Entry point</small>"]:::held
    n1["Two builds compared<br/><small>Function</small>"]:::held
    n2["The library's commands<br/><small>Component</small>"]:::neutral
    n3["What the commands say<br/><small>Message catalog</small>"]:::neutral
    n4["Coverage<br/><small>Entry point</small>"]:::held
    n5["Dev<br/><small>Entry point</small>"]:::held
    n6["Debouncing of saves<br/><small>Decision</small>"]:::neutral
    n7["The port of trame dev<br/><small>Decision</small>"]:::neutral
    n8["Export<br/><small>Entry point</small>"]:::held
    n9["An exported page carries its day<br/><small>Architecture decision</small>"]:::held
    n10["Payload<br/><small>Entry point</small>"]:::held
    n11["What the last change changed<br/><small>Function</small>"]:::held
    n12["Plan<br/><small>Entry point</small>"]:::held
    n13["The graph rendered for a page<br/><small>Function</small>"]:::held
    n14["A date's documents as today's<br/><small>Function</small>"]:::held
    n15["Snapshot<br/><small>Entry point</small>"]:::held
    n16["View<br/><small>Entry point</small>"]:::held
    n17["Why a view gives no document, said<br/><small>Function</small>"]:::held
    n18["The language the commands speak<br/><small>Decision</small>"]:::neutral
  end
  subgraph compositions["Commands · Compositions"]
    n19["The commands on a machine<br/><small>Technical choice</small>"]:::neutral
    n20["The commands, taken whole<br/><small>Architecture decision</small>"]:::neutral
  end
  subgraph packages["Commands · Packages"]
    n21["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n22["The renderers of documents<br/><small>Package</small>"]:::neutral
    n23["The judgment<br/><small>Package</small>"]:::neutral
    n24["Trame<br/><small>Package</small>"]:::neutral
    n25["The people of the repository<br/><small>Package</small>"]:::neutral
    n26["std<br/><small>Package</small>"]:::neutral
  end
  subgraph product["Commands · Product"]
    n27["Commands every project runs, written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Commands · Releases"]
    n28["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n29["Version 0.1.1<br/><small>Release</small>"]:::neutral
    n30["Version 0.1.2<br/><small>Release</small>"]:::neutral
    n31["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n32["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n33["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n34["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n35["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n36["Version 0.6.1<br/><small>Release</small>"]:::neutral
    n37["Version 0.6.2<br/><small>Release</small>"]:::neutral
    n38["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n39["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n40["Version 0.8.1<br/><small>Release</small>"]:::neutral
    n41["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["Commands · Scenarios"]
    n42["A build writes the documents and the graph<br/><small>Scenario</small>"]:::held
    n43["Compared and differed by hand<br/><small>Scenario</small>"]:::held
    n44["Compiled by the engine that plays them<br/><small>Technical choice</small>"]:::held
    n45["What the scenarios run, measured<br/><small>Scenario</small>"]:::held
    n46["trame dev serves the page<br/><small>Scenario</small>"]:::held
    n47["Files in Markdown, the terminal in text<br/><small>Technical choice</small>"]:::held
    n48["In the language libs/documents decided<br/><small>Technical choice</small>"]:::held
    n49["Figures in Mermaid and in text<br/><small>Technical choice</small>"]:::held
    n50["Builds and payloads written by hand<br/><small>Decision</small>"]:::neutral
    n51["The small project's history, on GitHub<br/><small>Technical choice</small>"]:::held
    n52["The page, as a project makes it<br/><small>Technical choice</small>"]:::held
    n53["A page exported<br/><small>Scenario</small>"]:::held
    n54["The page's files and its reading, as on a machine<br/><small>Technical choice</small>"]:::held
    n55["The small project's page<br/><small>Decision</small>"]:::neutral
    n56["A payload of the graph<br/><small>Scenario</small>"]:::held
    n57["After a build, nothing changes<br/><small>Scenario</small>"]:::held
    n58["A plan says what a build would change<br/><small>Scenario</small>"]:::held
    n59["Without a build, a plan says so<br/><small>Scenario</small>"]:::held
    n60["A command is played on a real graph<br/><small>Architecture decision</small>"]:::held
    n61["Played on a small project<br/><small>Technical choice</small>"]:::held
    n62["Views the scenarios ask for<br/><small>Decision</small>"]:::neutral
    n63["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n64["Served<br/><small>Environment</small>"]:::neutral
    n65["The small project, served<br/><small>Technical choice</small>"]:::held
    n66["Who owns the small project<br/><small>Decision</small>"]:::neutral
    n67["The small project<br/><small>Decision</small>"]:::neutral
    n68["Where the small project is on GitHub<br/><small>Function</small>"]:::held
    n69["A snapshot writes the graph in force<br/><small>Scenario</small>"]:::held
    n70["Test<br/><small>Environment</small>"]:::neutral
    n71["Which project the scenarios compile<br/><small>Function</small>"]:::held
    n72["Where the small project is, on GitHub<br/><small>Technical choice</small>"]:::held
    n73["The small project, served<br/><small>Implementation</small>"]:::held
    n74["A view answers its document<br/><small>Scenario</small>"]:::held
    n75["Waiting as a person would<br/><small>Technical choice</small>"]:::held
    n76["A command writes documents as a project does<br/><small>Architecture decision</small>"]:::held
  end
  subgraph sdlc["Commands · SDLC"]
    n77["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n78["Its code verified<br/><small>Obligation</small>"]:::neutral
    n79["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n80["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n81["The next version<br/><small>Shipment</small>"]:::unknown
    n82["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n83["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n84["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n85["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n86["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n87["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n88["What it states, published<br/><small>Obligation</small>"]:::neutral
    n89["The commands of every project<br/><small>Artefact</small>"]:::unknown
    n90["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Commands · What it takes"]
    n91["Browser<br/><small>Environment</small>"]:::neutral
    n92["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n93["Local<br/><small>Environment</small>"]:::neutral
    n94["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n95["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  n0 -->|Serves| n27
  n0 -->|Part of| n2
  n0 -->|Depends on| n3
  n1 -->|Serves| n27
  n1 -->|Depends on| n3
  n3 -->|Written in| n18
  n3 -->|Depends on| n18
  n4 -->|Serves| n27
  n4 -->|Part of| n2
  n4 -->|Depends on| n3
  n5 -->|Serves| n27
  n5 -->|Part of| n2
  n5 -->|Depends on| n11
  n5 -->|Depends on| n7
  n5 -->|Depends on| n6
  n5 -->|Depends on| n3
  n8 -->|Serves| n27
  n8 -->|Part of| n2
  n8 -->|Depends on| n13
  n8 -->|Depends on| n3
  n9 -->|Serves| n27
  n9 -->|Applied by| n8
  n9 -->|Applied by| n13
  n10 -->|Serves| n27
  n10 -->|Part of| n2
  n10 -->|Depends on| n13
  n10 -->|Depends on| n14
  n11 -->|Serves| n27
  n11 -->|Depends on| n3
  n12 -->|Serves| n27
  n12 -->|Part of| n2
  n12 -->|Depends on| n1
  n12 -->|Depends on| n3
  n13 -->|Serves| n27
  n14 -->|Serves| n27
  n15 -->|Serves| n27
  n15 -->|Part of| n2
  n15 -->|Depends on| n3
  n16 -->|Serves| n27
  n16 -->|Part of| n2
  n16 -->|Depends on| n17
  n17 -->|Serves| n27
  n17 -->|Depends on| n3
  n19 -->|Chooses| n12
  n19 -->|Chooses| n0
  n19 -->|Chooses| n15
  n19 -->|Chooses| n16
  n19 -->|Chooses| n10
  n19 -->|Chooses| n8
  n19 -->|Chooses| n5
  n19 -->|Chooses| n4
  n19 -->|Serves| n27
  n20 -->|Serves| n27
  n20 -->|Applied by| n19
  n21 -->|Serves| n27
  n22 -->|Serves| n27
  n23 -->|Serves| n27
  n24 -->|Serves| n27
  n25 -->|Serves| n27
  n26 -->|Serves| n27
  n28 -->|Serves| n27
  n29 -->|Serves| n27
  n30 -->|Serves| n27
  n31 -->|Serves| n27
  n32 -->|Serves| n27
  n33 -->|Serves| n27
  n34 -->|Serves| n27
  n35 -->|Serves| n27
  n36 -->|Serves| n27
  n37 -->|Serves| n27
  n38 -->|Serves| n27
  n39 -->|Serves| n27
  n40 -->|Serves| n27
  n41 -->|Serves| n27
  n42 -->|Verifies| n0
  n42 -->|Verifies| n71
  n42 -->|In| n70
  n42 -->|Depends on| n0
  n42 -->|Depends on| n3
  n42 -->|Depends on| n63
  n43 -->|Verifies| n1
  n43 -->|Verifies| n11
  n43 -->|Verifies| n17
  n43 -->|In| n70
  n43 -->|Depends on| n1
  n43 -->|Depends on| n11
  n43 -->|Depends on| n17
  n43 -->|Depends on| n50
  n43 -->|Depends on| n63
  n44 -->|In| n70
  n44 -->|Serves| n27
  n45 -->|Verifies| n4
  n45 -->|Verifies| n73
  n45 -->|Verifies| n71
  n45 -->|In| n64
  n45 -->|Depends on| n4
  n45 -->|Depends on| n66
  n45 -->|Depends on| n55
  n45 -->|Depends on| n3
  n45 -->|Depends on| n63
  n46 -->|Verifies| n5
  n46 -->|Verifies| n73
  n46 -->|Verifies| n71
  n46 -->|In| n64
  n46 -->|Depends on| n5
  n46 -->|Depends on| n55
  n46 -->|Depends on| n3
  n46 -->|Depends on| n63
  n46 -->|Depends on| n50
  n46 -->|Depends on| n7
  n47 -->|In| n70
  n47 -->|In| n64
  n47 -->|Serves| n27
  n48 -->|In| n70
  n48 -->|In| n64
  n48 -->|Serves| n27
  n49 -->|In| n70
  n49 -->|In| n64
  n49 -->|Serves| n27
  n51 -->|In| n64
  n51 -->|Serves| n27
  n52 -->|In| n70
  n52 -->|In| n64
  n52 -->|Serves| n27
  n53 -->|Verifies| n8
  n53 -->|Verifies| n13
  n53 -->|Verifies| n73
  n53 -->|Verifies| n71
  n53 -->|Verifies| n68
  n53 -->|In| n64
  n53 -->|Depends on| n8
  n53 -->|Depends on| n55
  n53 -->|Depends on| n3
  n53 -->|Depends on| n63
  n53 -->|Depends on| n50
  n54 -->|In| n70
  n54 -->|In| n64
  n54 -->|Serves| n27
  n56 -->|Verifies| n10
  n56 -->|Verifies| n14
  n56 -->|Verifies| n11
  n56 -->|Verifies| n71
  n56 -->|In| n70
  n56 -->|Depends on| n10
  n56 -->|Depends on| n11
  n56 -->|Depends on| n3
  n56 -->|Depends on| n63
  n57 -->|Verifies| n12
  n57 -->|Verifies| n1
  n57 -->|In| n70
  n57 -->|Depends on| n12
  n57 -->|Depends on| n3
  n57 -->|Depends on| n63
  n58 -->|Verifies| n12
  n58 -->|Verifies| n1
  n58 -->|Verifies| n71
  n58 -->|In| n70
  n58 -->|Depends on| n12
  n58 -->|Depends on| n3
  n58 -->|Depends on| n63
  n59 -->|Verifies| n12
  n59 -->|In| n70
  n59 -->|Depends on| n12
  n59 -->|Depends on| n3
  n59 -->|Depends on| n63
  n60 -->|Serves| n27
  n60 -->|Applied by| n44
  n60 -->|Applied by| n61
  n61 -->|Chooses| n71
  n61 -->|In| n70
  n61 -->|In| n64
  n61 -->|Serves| n27
  n63 -->|Written in| n18
  n65 -->|Chooses| n73
  n65 -->|In| n64
  n65 -->|Serves| n27
  n68 -->|Serves| n27
  n68 -->|Depends on| n55
  n69 -->|Verifies| n15
  n69 -->|Verifies| n71
  n69 -->|In| n70
  n69 -->|Depends on| n15
  n69 -->|Depends on| n3
  n69 -->|Depends on| n63
  n71 -->|Depends on| n67
  n72 -->|Chooses| n68
  n72 -->|In| n64
  n72 -->|Serves| n27
  n73 -->|Depends on| n55
  n74 -->|Verifies| n16
  n74 -->|Verifies| n17
  n74 -->|Verifies| n71
  n74 -->|In| n70
  n74 -->|Depends on| n16
  n74 -->|Depends on| n17
  n74 -->|Depends on| n62
  n74 -->|Depends on| n63
  n75 -->|In| n70
  n75 -->|In| n64
  n75 -->|Serves| n27
  n76 -->|Serves| n27
  n76 -->|Applied by| n47
  n76 -->|Applied by| n49
  n76 -->|Applied by| n48
  n76 -->|Applied by| n52
  n76 -->|Applied by| n54
  n76 -->|Applied by| n75
  n76 -->|Applied by| n65
  n76 -->|Applied by| n51
  n76 -->|Applied by| n72
  n77 -->|Serves| n27
  n78 -->|Serves| n27
  n79 -->|Serves| n27
  n80 -->|Serves| n27
  n80 -->|Applied by| n82
  n81 -->|Ships| n89
  n81 -->|Follows the policy| n90
  n82 -->|In| n93
  n83 -->|Serves| n27
  n85 -->|Runs elsewhere| n81
  n85 -->|Its writer's settings| n84
  n86 -->|Serves| n27
  n87 -->|Ships| n85
  n88 -->|Serves| n27
  n90 -->|Its obligations| n78
  n90 -->|Its obligations| n86
  n90 -->|Its obligations| n79
  n90 -->|Its obligations| n83
  n90 -->|Its obligations| n77
  n90 -->|Its obligations| n88
  n92 -->|Chooses| n12
  n92 -->|Chooses| n0
  n92 -->|Chooses| n15
  n92 -->|Chooses| n16
  n92 -->|Chooses| n10
  n92 -->|Chooses| n8
  n92 -->|Chooses| n5
  n92 -->|Chooses| n4
  n92 -->|Takes| n19
  n92 -->|In| n93
  n94 -->|In| n91
  n95 -->|Serves| n27
  n95 -->|Applied by| n92
  n95 -->|Applied by| n94
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
