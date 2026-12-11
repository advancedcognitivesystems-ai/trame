# Layers

*The graph in force on 11 December 2026, ordered by distance to the goals.*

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
    n43["Compiled by the engine that plays them<br/><small>Technical choice</small>"]:::held
    n44["What the scenarios run, measured<br/><small>Scenario</small>"]:::held
    n45["trame dev serves the page<br/><small>Scenario</small>"]:::held
    n46["Files in Markdown, the terminal in text<br/><small>Technical choice</small>"]:::held
    n47["In the language libs/documents decided<br/><small>Technical choice</small>"]:::held
    n48["Figures in Mermaid and in text<br/><small>Technical choice</small>"]:::held
    n49["The small project's history, on GitHub<br/><small>Technical choice</small>"]:::held
    n50["The page, as a project makes it<br/><small>Technical choice</small>"]:::held
    n51["A page exported<br/><small>Scenario</small>"]:::held
    n52["The page's files and its reading, as on a machine<br/><small>Technical choice</small>"]:::held
    n53["The small project's page<br/><small>Decision</small>"]:::neutral
    n54["A payload of the graph<br/><small>Scenario</small>"]:::held
    n55["After a build, nothing changes<br/><small>Scenario</small>"]:::held
    n56["A plan says what a build would change<br/><small>Scenario</small>"]:::held
    n57["Without a build, a plan says so<br/><small>Scenario</small>"]:::held
    n58["A command is played on a real graph<br/><small>Architecture decision</small>"]:::held
    n59["Played on a small project<br/><small>Technical choice</small>"]:::held
    n60["Views the scenarios ask for<br/><small>Decision</small>"]:::neutral
    n61["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n62["Served<br/><small>Environment</small>"]:::neutral
    n63["The small project, served<br/><small>Technical choice</small>"]:::held
    n64["Who owns the small project<br/><small>Decision</small>"]:::neutral
    n65["The small project<br/><small>Decision</small>"]:::neutral
    n66["Where the small project is on GitHub<br/><small>Function</small>"]:::held
    n67["A snapshot writes the graph in force<br/><small>Scenario</small>"]:::held
    n68["Test<br/><small>Environment</small>"]:::neutral
    n69["Which project the scenarios compile<br/><small>Function</small>"]:::held
    n70["Where the small project is, on GitHub<br/><small>Technical choice</small>"]:::held
    n71["The small project, served<br/><small>Implementation</small>"]:::held
    n72["A view answers its document<br/><small>Scenario</small>"]:::held
    n73["Waiting as a person would<br/><small>Technical choice</small>"]:::held
    n74["A command writes documents as a project does<br/><small>Architecture decision</small>"]:::held
  end
  subgraph sdlc["Commands · SDLC"]
    n75["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n76["Its code verified<br/><small>Obligation</small>"]:::neutral
    n77["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n78["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n79["The next version<br/><small>Shipment</small>"]:::unknown
    n80["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n81["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n82["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n83["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n84["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n85["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n86["The commands of every project<br/><small>Artefact</small>"]:::unknown
    n87["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Commands · What it takes"]
    n88["Browser<br/><small>Environment</small>"]:::neutral
    n89["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n90["Local<br/><small>Environment</small>"]:::neutral
    n91["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n92["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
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
  n42 -->|Verifies| n69
  n42 -->|In| n68
  n42 -->|Depends on| n0
  n42 -->|Depends on| n3
  n42 -->|Depends on| n61
  n43 -->|In| n68
  n43 -->|Serves| n27
  n44 -->|Verifies| n4
  n44 -->|Verifies| n71
  n44 -->|Verifies| n69
  n44 -->|In| n62
  n44 -->|Depends on| n4
  n44 -->|Depends on| n64
  n44 -->|Depends on| n53
  n44 -->|Depends on| n3
  n44 -->|Depends on| n61
  n45 -->|Verifies| n5
  n45 -->|Verifies| n71
  n45 -->|Verifies| n69
  n45 -->|In| n62
  n45 -->|Depends on| n5
  n45 -->|Depends on| n53
  n45 -->|Depends on| n3
  n45 -->|Depends on| n61
  n46 -->|In| n68
  n46 -->|In| n62
  n46 -->|Serves| n27
  n47 -->|In| n68
  n47 -->|In| n62
  n47 -->|Serves| n27
  n48 -->|In| n68
  n48 -->|In| n62
  n48 -->|Serves| n27
  n49 -->|In| n62
  n49 -->|Serves| n27
  n50 -->|In| n68
  n50 -->|In| n62
  n50 -->|Serves| n27
  n51 -->|Verifies| n8
  n51 -->|Verifies| n13
  n51 -->|Verifies| n71
  n51 -->|Verifies| n69
  n51 -->|Verifies| n66
  n51 -->|In| n62
  n51 -->|Depends on| n8
  n51 -->|Depends on| n53
  n51 -->|Depends on| n3
  n51 -->|Depends on| n61
  n52 -->|In| n68
  n52 -->|In| n62
  n52 -->|Serves| n27
  n54 -->|Verifies| n10
  n54 -->|Verifies| n14
  n54 -->|Verifies| n11
  n54 -->|Verifies| n69
  n54 -->|In| n68
  n54 -->|Depends on| n10
  n54 -->|Depends on| n11
  n54 -->|Depends on| n3
  n54 -->|Depends on| n61
  n55 -->|Verifies| n12
  n55 -->|Verifies| n1
  n55 -->|In| n68
  n55 -->|Depends on| n12
  n55 -->|Depends on| n3
  n55 -->|Depends on| n61
  n56 -->|Verifies| n12
  n56 -->|Verifies| n1
  n56 -->|Verifies| n69
  n56 -->|In| n68
  n56 -->|Depends on| n12
  n56 -->|Depends on| n3
  n56 -->|Depends on| n61
  n57 -->|Verifies| n12
  n57 -->|In| n68
  n57 -->|Depends on| n12
  n57 -->|Depends on| n3
  n57 -->|Depends on| n61
  n58 -->|Serves| n27
  n58 -->|Applied by| n43
  n58 -->|Applied by| n59
  n59 -->|Chooses| n69
  n59 -->|In| n68
  n59 -->|In| n62
  n59 -->|Serves| n27
  n61 -->|Written in| n18
  n63 -->|Chooses| n71
  n63 -->|In| n62
  n63 -->|Serves| n27
  n66 -->|Serves| n27
  n66 -->|Depends on| n53
  n67 -->|Verifies| n15
  n67 -->|Verifies| n69
  n67 -->|In| n68
  n67 -->|Depends on| n15
  n67 -->|Depends on| n3
  n67 -->|Depends on| n61
  n69 -->|Depends on| n65
  n70 -->|Chooses| n66
  n70 -->|In| n62
  n70 -->|Serves| n27
  n71 -->|Depends on| n53
  n72 -->|Verifies| n16
  n72 -->|Verifies| n17
  n72 -->|Verifies| n69
  n72 -->|In| n68
  n72 -->|Depends on| n16
  n72 -->|Depends on| n17
  n72 -->|Depends on| n60
  n72 -->|Depends on| n61
  n73 -->|In| n68
  n73 -->|In| n62
  n73 -->|Serves| n27
  n74 -->|Serves| n27
  n74 -->|Applied by| n46
  n74 -->|Applied by| n48
  n74 -->|Applied by| n47
  n74 -->|Applied by| n50
  n74 -->|Applied by| n52
  n74 -->|Applied by| n73
  n74 -->|Applied by| n63
  n74 -->|Applied by| n49
  n74 -->|Applied by| n70
  n75 -->|Serves| n27
  n76 -->|Serves| n27
  n77 -->|Serves| n27
  n78 -->|Serves| n27
  n78 -->|Applied by| n80
  n79 -->|Ships| n86
  n79 -->|Follows the policy| n87
  n80 -->|In| n90
  n81 -->|Serves| n27
  n83 -->|Runs elsewhere| n79
  n83 -->|Its writer's settings| n82
  n84 -->|Serves| n27
  n85 -->|Ships| n83
  n87 -->|Its obligations| n76
  n87 -->|Its obligations| n84
  n87 -->|Its obligations| n77
  n87 -->|Its obligations| n81
  n87 -->|Its obligations| n75
  n89 -->|Chooses| n12
  n89 -->|Chooses| n0
  n89 -->|Chooses| n15
  n89 -->|Chooses| n16
  n89 -->|Chooses| n10
  n89 -->|Chooses| n8
  n89 -->|Chooses| n5
  n89 -->|Chooses| n4
  n89 -->|Takes| n19
  n89 -->|In| n90
  n91 -->|In| n88
  n92 -->|Serves| n27
  n92 -->|Applied by| n89
  n92 -->|Applied by| n91
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
