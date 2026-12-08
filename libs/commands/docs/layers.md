# Layers

*The graph in force on 8 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph commands["Commands · Commands"]
    n0["Build<br/><small>Entry point</small>"]:::held
    n1["Two builds compared<br/><small>Function</small>"]:::held
    n2["The library's commands<br/><small>Component</small>"]:::neutral
    n3["What the commands say<br/><small>Message catalog</small>"]:::neutral
    n4["Dev<br/><small>Entry point</small>"]:::held
    n5["Debouncing of saves<br/><small>Decision</small>"]:::neutral
    n6["The port of trame dev<br/><small>Decision</small>"]:::neutral
    n7["Export<br/><small>Entry point</small>"]:::held
    n8["Payload<br/><small>Entry point</small>"]:::held
    n9["What the last change changed<br/><small>Function</small>"]:::held
    n10["Plan<br/><small>Entry point</small>"]:::held
    n11["A date's documents as today's<br/><small>Function</small>"]:::held
    n12["Snapshot<br/><small>Entry point</small>"]:::held
    n13["View<br/><small>Entry point</small>"]:::held
    n14["Why a view gives no document, said<br/><small>Function</small>"]:::held
    n15["The language the commands speak<br/><small>Decision</small>"]:::neutral
  end
  subgraph compositions["Commands · Compositions"]
    n16["The commands on a machine<br/><small>Technical choice</small>"]:::neutral
    n17["The commands, taken whole<br/><small>Architecture decision</small>"]:::neutral
  end
  subgraph packages["Commands · Packages"]
    n18["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n19["The renderers of documents<br/><small>Package</small>"]:::neutral
    n20["The judgment<br/><small>Package</small>"]:::neutral
    n21["Trame<br/><small>Package</small>"]:::neutral
    n22["The people of the repository<br/><small>Package</small>"]:::neutral
    n23["std<br/><small>Package</small>"]:::neutral
  end
  subgraph product["Commands · Product"]
    n24["Commands every project runs, written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Commands · Releases"]
    n25["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n26["Version 0.1.1<br/><small>Release</small>"]:::neutral
    n27["Version 0.1.2<br/><small>Release</small>"]:::neutral
    n28["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n29["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n30["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n31["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n32["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n33["Version 0.6.1<br/><small>Release</small>"]:::neutral
    n34["Version 0.6.2<br/><small>Release</small>"]:::neutral
    n35["Version 0.7.0<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["Commands · Scenarios"]
    n36["A build writes the documents and the graph<br/><small>Scenario</small>"]:::held
    n37["Compiled by the engine that plays them<br/><small>Technical choice</small>"]:::held
    n38["trame dev serves the page<br/><small>Scenario</small>"]:::held
    n39["Files in Markdown, the terminal in text<br/><small>Technical choice</small>"]:::held
    n40["In the language libs/documents decided<br/><small>Technical choice</small>"]:::held
    n41["Figures in Mermaid and in text<br/><small>Technical choice</small>"]:::held
    n42["The page, as a project makes it<br/><small>Technical choice</small>"]:::held
    n43["A page exported<br/><small>Scenario</small>"]:::held
    n44["The page's files and its reading, as on a machine<br/><small>Technical choice</small>"]:::held
    n45["The small project's page<br/><small>Decision</small>"]:::neutral
    n46["A payload of the graph<br/><small>Scenario</small>"]:::held
    n47["After a build, nothing changes<br/><small>Scenario</small>"]:::held
    n48["A plan says what a build would change<br/><small>Scenario</small>"]:::held
    n49["Without a build, a plan says so<br/><small>Scenario</small>"]:::held
    n50["A command is played on a real graph<br/><small>Architecture decision</small>"]:::held
    n51["Played on a small project<br/><small>Technical choice</small>"]:::held
    n52["Views the scenarios ask for<br/><small>Decision</small>"]:::neutral
    n53["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n54["Served<br/><small>Environment</small>"]:::neutral
    n55["The small project, served<br/><small>Technical choice</small>"]:::held
    n56["The small project<br/><small>Decision</small>"]:::neutral
    n57["A snapshot writes the graph in force<br/><small>Scenario</small>"]:::held
    n58["Test<br/><small>Environment</small>"]:::neutral
    n59["Which project the scenarios compile<br/><small>Function</small>"]:::held
    n60["The small project, served<br/><small>Implementation</small>"]:::held
    n61["A view answers its document<br/><small>Scenario</small>"]:::held
    n62["Waiting as a person would<br/><small>Technical choice</small>"]:::held
    n63["A command writes documents as a project does<br/><small>Architecture decision</small>"]:::held
  end
  subgraph sdlc["Commands · SDLC"]
    n64["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n65["Its code verified<br/><small>Obligation</small>"]:::neutral
    n66["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n67["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n68["The next version<br/><small>Shipment</small>"]:::unknown
    n69["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n70["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n71["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n72["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n73["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n74["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n75["The commands of every project<br/><small>Artefact</small>"]:::unknown
    n76["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Commands · What it takes"]
    n77["Browser<br/><small>Environment</small>"]:::neutral
    n78["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n79["Local<br/><small>Environment</small>"]:::neutral
    n80["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n81["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  n0 -->|Serves| n24
  n0 -->|Part of| n2
  n0 -->|Depends on| n3
  n1 -->|Serves| n24
  n1 -->|Depends on| n3
  n3 -->|Written in| n15
  n3 -->|Depends on| n15
  n4 -->|Serves| n24
  n4 -->|Part of| n2
  n4 -->|Depends on| n9
  n4 -->|Depends on| n6
  n4 -->|Depends on| n5
  n4 -->|Depends on| n3
  n7 -->|Serves| n24
  n7 -->|Part of| n2
  n7 -->|Depends on| n3
  n8 -->|Serves| n24
  n8 -->|Part of| n2
  n8 -->|Depends on| n11
  n9 -->|Serves| n24
  n9 -->|Depends on| n3
  n10 -->|Serves| n24
  n10 -->|Part of| n2
  n10 -->|Depends on| n1
  n10 -->|Depends on| n3
  n11 -->|Serves| n24
  n12 -->|Serves| n24
  n12 -->|Part of| n2
  n12 -->|Depends on| n3
  n13 -->|Serves| n24
  n13 -->|Part of| n2
  n13 -->|Depends on| n14
  n14 -->|Serves| n24
  n14 -->|Depends on| n3
  n16 -->|Chooses| n10
  n16 -->|Chooses| n0
  n16 -->|Chooses| n12
  n16 -->|Chooses| n13
  n16 -->|Chooses| n8
  n16 -->|Chooses| n7
  n16 -->|Chooses| n4
  n16 -->|Serves| n24
  n17 -->|Serves| n24
  n17 -->|Applied by| n16
  n18 -->|Serves| n24
  n19 -->|Serves| n24
  n20 -->|Serves| n24
  n21 -->|Serves| n24
  n22 -->|Serves| n24
  n23 -->|Serves| n24
  n25 -->|Serves| n24
  n26 -->|Serves| n24
  n27 -->|Serves| n24
  n28 -->|Serves| n24
  n29 -->|Serves| n24
  n30 -->|Serves| n24
  n31 -->|Serves| n24
  n32 -->|Serves| n24
  n33 -->|Serves| n24
  n34 -->|Serves| n24
  n35 -->|Serves| n24
  n36 -->|Verifies| n0
  n36 -->|Verifies| n59
  n36 -->|In| n58
  n36 -->|Depends on| n0
  n36 -->|Depends on| n3
  n36 -->|Depends on| n53
  n37 -->|In| n58
  n37 -->|Serves| n24
  n38 -->|Verifies| n4
  n38 -->|Verifies| n60
  n38 -->|Verifies| n59
  n38 -->|In| n54
  n38 -->|Depends on| n4
  n38 -->|Depends on| n45
  n38 -->|Depends on| n3
  n38 -->|Depends on| n53
  n39 -->|In| n58
  n39 -->|In| n54
  n39 -->|Serves| n24
  n40 -->|In| n58
  n40 -->|In| n54
  n40 -->|Serves| n24
  n41 -->|In| n58
  n41 -->|In| n54
  n41 -->|Serves| n24
  n42 -->|In| n58
  n42 -->|In| n54
  n42 -->|Serves| n24
  n43 -->|Verifies| n7
  n43 -->|Verifies| n60
  n43 -->|Verifies| n59
  n43 -->|In| n54
  n43 -->|Depends on| n7
  n43 -->|Depends on| n3
  n43 -->|Depends on| n53
  n44 -->|In| n58
  n44 -->|In| n54
  n44 -->|Serves| n24
  n46 -->|Verifies| n8
  n46 -->|Verifies| n11
  n46 -->|Verifies| n9
  n46 -->|Verifies| n59
  n46 -->|In| n58
  n46 -->|Depends on| n8
  n46 -->|Depends on| n9
  n46 -->|Depends on| n3
  n46 -->|Depends on| n53
  n47 -->|Verifies| n10
  n47 -->|Verifies| n1
  n47 -->|In| n58
  n47 -->|Depends on| n10
  n47 -->|Depends on| n3
  n47 -->|Depends on| n53
  n48 -->|Verifies| n10
  n48 -->|Verifies| n1
  n48 -->|Verifies| n59
  n48 -->|In| n58
  n48 -->|Depends on| n10
  n48 -->|Depends on| n3
  n48 -->|Depends on| n53
  n49 -->|Verifies| n10
  n49 -->|In| n58
  n49 -->|Depends on| n10
  n49 -->|Depends on| n3
  n49 -->|Depends on| n53
  n50 -->|Serves| n24
  n50 -->|Applied by| n37
  n50 -->|Applied by| n51
  n51 -->|Chooses| n59
  n51 -->|In| n58
  n51 -->|In| n54
  n51 -->|Serves| n24
  n53 -->|Written in| n15
  n55 -->|Chooses| n60
  n55 -->|In| n54
  n55 -->|Serves| n24
  n57 -->|Verifies| n12
  n57 -->|Verifies| n59
  n57 -->|In| n58
  n57 -->|Depends on| n12
  n57 -->|Depends on| n3
  n57 -->|Depends on| n53
  n59 -->|Depends on| n56
  n60 -->|Depends on| n45
  n61 -->|Verifies| n13
  n61 -->|Verifies| n14
  n61 -->|Verifies| n59
  n61 -->|In| n58
  n61 -->|Depends on| n13
  n61 -->|Depends on| n14
  n61 -->|Depends on| n52
  n61 -->|Depends on| n53
  n62 -->|In| n58
  n62 -->|In| n54
  n62 -->|Serves| n24
  n63 -->|Serves| n24
  n63 -->|Applied by| n39
  n63 -->|Applied by| n41
  n63 -->|Applied by| n40
  n63 -->|Applied by| n42
  n63 -->|Applied by| n44
  n63 -->|Applied by| n62
  n63 -->|Applied by| n55
  n64 -->|Serves| n24
  n65 -->|Serves| n24
  n66 -->|Serves| n24
  n67 -->|Serves| n24
  n67 -->|Applied by| n69
  n68 -->|Ships| n75
  n68 -->|Follows the policy| n76
  n69 -->|In| n79
  n70 -->|Serves| n24
  n72 -->|Runs elsewhere| n68
  n72 -->|Its writer's settings| n71
  n73 -->|Serves| n24
  n74 -->|Ships| n72
  n76 -->|Its obligations| n65
  n76 -->|Its obligations| n73
  n76 -->|Its obligations| n66
  n76 -->|Its obligations| n70
  n76 -->|Its obligations| n64
  n78 -->|Chooses| n10
  n78 -->|Chooses| n0
  n78 -->|Chooses| n12
  n78 -->|Chooses| n13
  n78 -->|Chooses| n8
  n78 -->|Chooses| n7
  n78 -->|Chooses| n4
  n78 -->|Takes| n16
  n78 -->|In| n79
  n80 -->|In| n77
  n81 -->|Serves| n24
  n81 -->|Applied by| n78
  n81 -->|Applied by| n80
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
