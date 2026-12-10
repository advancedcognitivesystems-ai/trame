# Layers

*The graph in force on 10 December 2026, ordered by distance to the goals.*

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
    n9["Payload<br/><small>Entry point</small>"]:::held
    n10["What the last change changed<br/><small>Function</small>"]:::held
    n11["Plan<br/><small>Entry point</small>"]:::held
    n12["A date's documents as today's<br/><small>Function</small>"]:::held
    n13["Snapshot<br/><small>Entry point</small>"]:::held
    n14["View<br/><small>Entry point</small>"]:::held
    n15["Why a view gives no document, said<br/><small>Function</small>"]:::held
    n16["The language the commands speak<br/><small>Decision</small>"]:::neutral
  end
  subgraph compositions["Commands · Compositions"]
    n17["The commands on a machine<br/><small>Technical choice</small>"]:::neutral
    n18["The commands, taken whole<br/><small>Architecture decision</small>"]:::neutral
  end
  subgraph packages["Commands · Packages"]
    n19["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n20["The renderers of documents<br/><small>Package</small>"]:::neutral
    n21["The judgment<br/><small>Package</small>"]:::neutral
    n22["Trame<br/><small>Package</small>"]:::neutral
    n23["The people of the repository<br/><small>Package</small>"]:::neutral
    n24["std<br/><small>Package</small>"]:::neutral
  end
  subgraph product["Commands · Product"]
    n25["Commands every project runs, written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Commands · Releases"]
    n26["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n27["Version 0.1.1<br/><small>Release</small>"]:::neutral
    n28["Version 0.1.2<br/><small>Release</small>"]:::neutral
    n29["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n30["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n31["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n32["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n33["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n34["Version 0.6.1<br/><small>Release</small>"]:::neutral
    n35["Version 0.6.2<br/><small>Release</small>"]:::neutral
    n36["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n37["Version 0.8.0<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["Commands · Scenarios"]
    n38["A build writes the documents and the graph<br/><small>Scenario</small>"]:::held
    n39["Compiled by the engine that plays them<br/><small>Technical choice</small>"]:::held
    n40["What the scenarios run, measured<br/><small>Scenario</small>"]:::held
    n41["trame dev serves the page<br/><small>Scenario</small>"]:::held
    n42["Files in Markdown, the terminal in text<br/><small>Technical choice</small>"]:::held
    n43["In the language libs/documents decided<br/><small>Technical choice</small>"]:::held
    n44["Figures in Mermaid and in text<br/><small>Technical choice</small>"]:::held
    n45["The page, as a project makes it<br/><small>Technical choice</small>"]:::held
    n46["A page exported<br/><small>Scenario</small>"]:::held
    n47["The page's files and its reading, as on a machine<br/><small>Technical choice</small>"]:::held
    n48["The small project's page<br/><small>Decision</small>"]:::neutral
    n49["A payload of the graph<br/><small>Scenario</small>"]:::held
    n50["After a build, nothing changes<br/><small>Scenario</small>"]:::held
    n51["A plan says what a build would change<br/><small>Scenario</small>"]:::held
    n52["Without a build, a plan says so<br/><small>Scenario</small>"]:::held
    n53["A command is played on a real graph<br/><small>Architecture decision</small>"]:::held
    n54["Played on a small project<br/><small>Technical choice</small>"]:::held
    n55["Views the scenarios ask for<br/><small>Decision</small>"]:::neutral
    n56["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n57["Served<br/><small>Environment</small>"]:::neutral
    n58["The small project, served<br/><small>Technical choice</small>"]:::held
    n59["Who owns the small project<br/><small>Decision</small>"]:::neutral
    n60["The small project<br/><small>Decision</small>"]:::neutral
    n61["A snapshot writes the graph in force<br/><small>Scenario</small>"]:::held
    n62["Test<br/><small>Environment</small>"]:::neutral
    n63["Which project the scenarios compile<br/><small>Function</small>"]:::held
    n64["The small project, served<br/><small>Implementation</small>"]:::held
    n65["A view answers its document<br/><small>Scenario</small>"]:::held
    n66["Waiting as a person would<br/><small>Technical choice</small>"]:::held
    n67["A command writes documents as a project does<br/><small>Architecture decision</small>"]:::held
  end
  subgraph sdlc["Commands · SDLC"]
    n68["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n69["Its code verified<br/><small>Obligation</small>"]:::neutral
    n70["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n71["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n72["The next version<br/><small>Shipment</small>"]:::unknown
    n73["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n74["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n75["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n76["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n77["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n78["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n79["The commands of every project<br/><small>Artefact</small>"]:::unknown
    n80["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Commands · What it takes"]
    n81["Browser<br/><small>Environment</small>"]:::neutral
    n82["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n83["Local<br/><small>Environment</small>"]:::neutral
    n84["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n85["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  n0 -->|Serves| n25
  n0 -->|Part of| n2
  n0 -->|Depends on| n3
  n1 -->|Serves| n25
  n1 -->|Depends on| n3
  n3 -->|Written in| n16
  n3 -->|Depends on| n16
  n4 -->|Serves| n25
  n4 -->|Part of| n2
  n4 -->|Depends on| n3
  n5 -->|Serves| n25
  n5 -->|Part of| n2
  n5 -->|Depends on| n10
  n5 -->|Depends on| n7
  n5 -->|Depends on| n6
  n5 -->|Depends on| n3
  n8 -->|Serves| n25
  n8 -->|Part of| n2
  n8 -->|Depends on| n3
  n9 -->|Serves| n25
  n9 -->|Part of| n2
  n9 -->|Depends on| n12
  n10 -->|Serves| n25
  n10 -->|Depends on| n3
  n11 -->|Serves| n25
  n11 -->|Part of| n2
  n11 -->|Depends on| n1
  n11 -->|Depends on| n3
  n12 -->|Serves| n25
  n13 -->|Serves| n25
  n13 -->|Part of| n2
  n13 -->|Depends on| n3
  n14 -->|Serves| n25
  n14 -->|Part of| n2
  n14 -->|Depends on| n15
  n15 -->|Serves| n25
  n15 -->|Depends on| n3
  n17 -->|Chooses| n11
  n17 -->|Chooses| n0
  n17 -->|Chooses| n13
  n17 -->|Chooses| n14
  n17 -->|Chooses| n9
  n17 -->|Chooses| n8
  n17 -->|Chooses| n5
  n17 -->|Chooses| n4
  n17 -->|Serves| n25
  n18 -->|Serves| n25
  n18 -->|Applied by| n17
  n19 -->|Serves| n25
  n20 -->|Serves| n25
  n21 -->|Serves| n25
  n22 -->|Serves| n25
  n23 -->|Serves| n25
  n24 -->|Serves| n25
  n26 -->|Serves| n25
  n27 -->|Serves| n25
  n28 -->|Serves| n25
  n29 -->|Serves| n25
  n30 -->|Serves| n25
  n31 -->|Serves| n25
  n32 -->|Serves| n25
  n33 -->|Serves| n25
  n34 -->|Serves| n25
  n35 -->|Serves| n25
  n36 -->|Serves| n25
  n37 -->|Serves| n25
  n38 -->|Verifies| n0
  n38 -->|Verifies| n63
  n38 -->|In| n62
  n38 -->|Depends on| n0
  n38 -->|Depends on| n3
  n38 -->|Depends on| n56
  n39 -->|In| n62
  n39 -->|Serves| n25
  n40 -->|Verifies| n4
  n40 -->|Verifies| n64
  n40 -->|Verifies| n63
  n40 -->|In| n57
  n40 -->|Depends on| n4
  n40 -->|Depends on| n59
  n40 -->|Depends on| n48
  n40 -->|Depends on| n3
  n40 -->|Depends on| n56
  n41 -->|Verifies| n5
  n41 -->|Verifies| n64
  n41 -->|Verifies| n63
  n41 -->|In| n57
  n41 -->|Depends on| n5
  n41 -->|Depends on| n48
  n41 -->|Depends on| n3
  n41 -->|Depends on| n56
  n42 -->|In| n62
  n42 -->|In| n57
  n42 -->|Serves| n25
  n43 -->|In| n62
  n43 -->|In| n57
  n43 -->|Serves| n25
  n44 -->|In| n62
  n44 -->|In| n57
  n44 -->|Serves| n25
  n45 -->|In| n62
  n45 -->|In| n57
  n45 -->|Serves| n25
  n46 -->|Verifies| n8
  n46 -->|Verifies| n64
  n46 -->|Verifies| n63
  n46 -->|In| n57
  n46 -->|Depends on| n8
  n46 -->|Depends on| n3
  n46 -->|Depends on| n56
  n47 -->|In| n62
  n47 -->|In| n57
  n47 -->|Serves| n25
  n49 -->|Verifies| n9
  n49 -->|Verifies| n12
  n49 -->|Verifies| n10
  n49 -->|Verifies| n63
  n49 -->|In| n62
  n49 -->|Depends on| n9
  n49 -->|Depends on| n10
  n49 -->|Depends on| n3
  n49 -->|Depends on| n56
  n50 -->|Verifies| n11
  n50 -->|Verifies| n1
  n50 -->|In| n62
  n50 -->|Depends on| n11
  n50 -->|Depends on| n3
  n50 -->|Depends on| n56
  n51 -->|Verifies| n11
  n51 -->|Verifies| n1
  n51 -->|Verifies| n63
  n51 -->|In| n62
  n51 -->|Depends on| n11
  n51 -->|Depends on| n3
  n51 -->|Depends on| n56
  n52 -->|Verifies| n11
  n52 -->|In| n62
  n52 -->|Depends on| n11
  n52 -->|Depends on| n3
  n52 -->|Depends on| n56
  n53 -->|Serves| n25
  n53 -->|Applied by| n39
  n53 -->|Applied by| n54
  n54 -->|Chooses| n63
  n54 -->|In| n62
  n54 -->|In| n57
  n54 -->|Serves| n25
  n56 -->|Written in| n16
  n58 -->|Chooses| n64
  n58 -->|In| n57
  n58 -->|Serves| n25
  n61 -->|Verifies| n13
  n61 -->|Verifies| n63
  n61 -->|In| n62
  n61 -->|Depends on| n13
  n61 -->|Depends on| n3
  n61 -->|Depends on| n56
  n63 -->|Depends on| n60
  n64 -->|Depends on| n48
  n65 -->|Verifies| n14
  n65 -->|Verifies| n15
  n65 -->|Verifies| n63
  n65 -->|In| n62
  n65 -->|Depends on| n14
  n65 -->|Depends on| n15
  n65 -->|Depends on| n55
  n65 -->|Depends on| n56
  n66 -->|In| n62
  n66 -->|In| n57
  n66 -->|Serves| n25
  n67 -->|Serves| n25
  n67 -->|Applied by| n42
  n67 -->|Applied by| n44
  n67 -->|Applied by| n43
  n67 -->|Applied by| n45
  n67 -->|Applied by| n47
  n67 -->|Applied by| n66
  n67 -->|Applied by| n58
  n68 -->|Serves| n25
  n69 -->|Serves| n25
  n70 -->|Serves| n25
  n71 -->|Serves| n25
  n71 -->|Applied by| n73
  n72 -->|Ships| n79
  n72 -->|Follows the policy| n80
  n73 -->|In| n83
  n74 -->|Serves| n25
  n76 -->|Runs elsewhere| n72
  n76 -->|Its writer's settings| n75
  n77 -->|Serves| n25
  n78 -->|Ships| n76
  n80 -->|Its obligations| n69
  n80 -->|Its obligations| n77
  n80 -->|Its obligations| n70
  n80 -->|Its obligations| n74
  n80 -->|Its obligations| n68
  n82 -->|Chooses| n11
  n82 -->|Chooses| n0
  n82 -->|Chooses| n13
  n82 -->|Chooses| n14
  n82 -->|Chooses| n9
  n82 -->|Chooses| n8
  n82 -->|Chooses| n5
  n82 -->|Chooses| n4
  n82 -->|Takes| n17
  n82 -->|In| n83
  n84 -->|In| n81
  n85 -->|Serves| n25
  n85 -->|Applied by| n82
  n85 -->|Applied by| n84
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
