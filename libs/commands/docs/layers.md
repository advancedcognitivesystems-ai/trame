# Layers

*The graph in force on 9 December 2026, ordered by distance to the goals.*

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
  end
  subgraph scenarios["Commands · Scenarios"]
    n37["A build writes the documents and the graph<br/><small>Scenario</small>"]:::held
    n38["Compiled by the engine that plays them<br/><small>Technical choice</small>"]:::held
    n39["What the scenarios run, measured<br/><small>Scenario</small>"]:::held
    n40["trame dev serves the page<br/><small>Scenario</small>"]:::held
    n41["Files in Markdown, the terminal in text<br/><small>Technical choice</small>"]:::held
    n42["In the language libs/documents decided<br/><small>Technical choice</small>"]:::held
    n43["Figures in Mermaid and in text<br/><small>Technical choice</small>"]:::held
    n44["The page, as a project makes it<br/><small>Technical choice</small>"]:::held
    n45["A page exported<br/><small>Scenario</small>"]:::held
    n46["The page's files and its reading, as on a machine<br/><small>Technical choice</small>"]:::held
    n47["The small project's page<br/><small>Decision</small>"]:::neutral
    n48["A payload of the graph<br/><small>Scenario</small>"]:::held
    n49["After a build, nothing changes<br/><small>Scenario</small>"]:::held
    n50["A plan says what a build would change<br/><small>Scenario</small>"]:::held
    n51["Without a build, a plan says so<br/><small>Scenario</small>"]:::held
    n52["A command is played on a real graph<br/><small>Architecture decision</small>"]:::held
    n53["Played on a small project<br/><small>Technical choice</small>"]:::held
    n54["Views the scenarios ask for<br/><small>Decision</small>"]:::neutral
    n55["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n56["Served<br/><small>Environment</small>"]:::neutral
    n57["The small project, served<br/><small>Technical choice</small>"]:::held
    n58["Who owns the small project<br/><small>Decision</small>"]:::neutral
    n59["The small project<br/><small>Decision</small>"]:::neutral
    n60["A snapshot writes the graph in force<br/><small>Scenario</small>"]:::held
    n61["Test<br/><small>Environment</small>"]:::neutral
    n62["Which project the scenarios compile<br/><small>Function</small>"]:::held
    n63["The small project, served<br/><small>Implementation</small>"]:::held
    n64["A view answers its document<br/><small>Scenario</small>"]:::held
    n65["Waiting as a person would<br/><small>Technical choice</small>"]:::held
    n66["A command writes documents as a project does<br/><small>Architecture decision</small>"]:::held
  end
  subgraph sdlc["Commands · SDLC"]
    n67["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n68["Its code verified<br/><small>Obligation</small>"]:::neutral
    n69["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n70["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n71["The next version<br/><small>Shipment</small>"]:::unknown
    n72["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n73["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n74["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n75["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n76["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n77["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n78["The commands of every project<br/><small>Artefact</small>"]:::unknown
    n79["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Commands · What it takes"]
    n80["Browser<br/><small>Environment</small>"]:::neutral
    n81["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n82["Local<br/><small>Environment</small>"]:::neutral
    n83["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n84["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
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
  n37 -->|Verifies| n0
  n37 -->|Verifies| n62
  n37 -->|In| n61
  n37 -->|Depends on| n0
  n37 -->|Depends on| n3
  n37 -->|Depends on| n55
  n38 -->|In| n61
  n38 -->|Serves| n25
  n39 -->|Verifies| n4
  n39 -->|Verifies| n62
  n39 -->|In| n61
  n39 -->|Depends on| n4
  n39 -->|Depends on| n58
  n39 -->|Depends on| n3
  n39 -->|Depends on| n55
  n40 -->|Verifies| n5
  n40 -->|Verifies| n63
  n40 -->|Verifies| n62
  n40 -->|In| n56
  n40 -->|Depends on| n5
  n40 -->|Depends on| n47
  n40 -->|Depends on| n3
  n40 -->|Depends on| n55
  n41 -->|In| n61
  n41 -->|In| n56
  n41 -->|Serves| n25
  n42 -->|In| n61
  n42 -->|In| n56
  n42 -->|Serves| n25
  n43 -->|In| n61
  n43 -->|In| n56
  n43 -->|Serves| n25
  n44 -->|In| n61
  n44 -->|In| n56
  n44 -->|Serves| n25
  n45 -->|Verifies| n8
  n45 -->|Verifies| n63
  n45 -->|Verifies| n62
  n45 -->|In| n56
  n45 -->|Depends on| n8
  n45 -->|Depends on| n3
  n45 -->|Depends on| n55
  n46 -->|In| n61
  n46 -->|In| n56
  n46 -->|Serves| n25
  n48 -->|Verifies| n9
  n48 -->|Verifies| n12
  n48 -->|Verifies| n10
  n48 -->|Verifies| n62
  n48 -->|In| n61
  n48 -->|Depends on| n9
  n48 -->|Depends on| n10
  n48 -->|Depends on| n3
  n48 -->|Depends on| n55
  n49 -->|Verifies| n11
  n49 -->|Verifies| n1
  n49 -->|In| n61
  n49 -->|Depends on| n11
  n49 -->|Depends on| n3
  n49 -->|Depends on| n55
  n50 -->|Verifies| n11
  n50 -->|Verifies| n1
  n50 -->|Verifies| n62
  n50 -->|In| n61
  n50 -->|Depends on| n11
  n50 -->|Depends on| n3
  n50 -->|Depends on| n55
  n51 -->|Verifies| n11
  n51 -->|In| n61
  n51 -->|Depends on| n11
  n51 -->|Depends on| n3
  n51 -->|Depends on| n55
  n52 -->|Serves| n25
  n52 -->|Applied by| n38
  n52 -->|Applied by| n53
  n53 -->|Chooses| n62
  n53 -->|In| n61
  n53 -->|In| n56
  n53 -->|Serves| n25
  n55 -->|Written in| n16
  n57 -->|Chooses| n63
  n57 -->|In| n56
  n57 -->|Serves| n25
  n60 -->|Verifies| n13
  n60 -->|Verifies| n62
  n60 -->|In| n61
  n60 -->|Depends on| n13
  n60 -->|Depends on| n3
  n60 -->|Depends on| n55
  n62 -->|Depends on| n59
  n63 -->|Depends on| n47
  n64 -->|Verifies| n14
  n64 -->|Verifies| n15
  n64 -->|Verifies| n62
  n64 -->|In| n61
  n64 -->|Depends on| n14
  n64 -->|Depends on| n15
  n64 -->|Depends on| n54
  n64 -->|Depends on| n55
  n65 -->|In| n61
  n65 -->|In| n56
  n65 -->|Serves| n25
  n66 -->|Serves| n25
  n66 -->|Applied by| n41
  n66 -->|Applied by| n43
  n66 -->|Applied by| n42
  n66 -->|Applied by| n44
  n66 -->|Applied by| n46
  n66 -->|Applied by| n65
  n66 -->|Applied by| n57
  n67 -->|Serves| n25
  n68 -->|Serves| n25
  n69 -->|Serves| n25
  n70 -->|Serves| n25
  n70 -->|Applied by| n72
  n71 -->|Ships| n78
  n71 -->|Follows the policy| n79
  n72 -->|In| n82
  n73 -->|Serves| n25
  n75 -->|Runs elsewhere| n71
  n75 -->|Its writer's settings| n74
  n76 -->|Serves| n25
  n77 -->|Ships| n75
  n79 -->|Its obligations| n68
  n79 -->|Its obligations| n76
  n79 -->|Its obligations| n69
  n79 -->|Its obligations| n73
  n79 -->|Its obligations| n67
  n81 -->|Chooses| n11
  n81 -->|Chooses| n0
  n81 -->|Chooses| n13
  n81 -->|Chooses| n14
  n81 -->|Chooses| n9
  n81 -->|Chooses| n8
  n81 -->|Chooses| n5
  n81 -->|Chooses| n4
  n81 -->|Takes| n17
  n81 -->|In| n82
  n83 -->|In| n80
  n84 -->|Serves| n25
  n84 -->|Applied by| n81
  n84 -->|Applied by| n83
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
