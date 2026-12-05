# Layers

*The graph in force on 4 December 2026, ordered by distance to the goals.*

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
  end
  subgraph scenarios["Commands · Scenarios"]
    n35["A build writes the documents and the graph<br/><small>Scenario</small>"]:::held
    n36["Compiled by the engine that plays them<br/><small>Technical choice</small>"]:::held
    n37["trame dev serves the page<br/><small>Scenario</small>"]:::held
    n38["Files in Markdown, the terminal in text<br/><small>Technical choice</small>"]:::held
    n39["In the language libs/documents decided<br/><small>Technical choice</small>"]:::held
    n40["Figures in Mermaid and in text<br/><small>Technical choice</small>"]:::held
    n41["The page, as a project makes it<br/><small>Technical choice</small>"]:::held
    n42["A page exported<br/><small>Scenario</small>"]:::held
    n43["The page's files and its reading, as on a machine<br/><small>Technical choice</small>"]:::held
    n44["The small project's page<br/><small>Decision</small>"]:::neutral
    n45["A payload of the graph<br/><small>Scenario</small>"]:::held
    n46["After a build, nothing changes<br/><small>Scenario</small>"]:::held
    n47["A plan says what a build would change<br/><small>Scenario</small>"]:::held
    n48["Without a build, a plan says so<br/><small>Scenario</small>"]:::held
    n49["A command is played on a real graph<br/><small>Architecture decision</small>"]:::held
    n50["Played on a small project<br/><small>Technical choice</small>"]:::held
    n51["Views the scenarios ask for<br/><small>Decision</small>"]:::neutral
    n52["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n53["Served<br/><small>Environment</small>"]:::neutral
    n54["The small project, served<br/><small>Technical choice</small>"]:::held
    n55["The small project<br/><small>Decision</small>"]:::neutral
    n56["A snapshot writes the graph in force<br/><small>Scenario</small>"]:::held
    n57["Test<br/><small>Environment</small>"]:::neutral
    n58["Which project the scenarios compile<br/><small>Function</small>"]:::held
    n59["The small project, served<br/><small>Implementation</small>"]:::held
    n60["A view answers its document<br/><small>Scenario</small>"]:::held
    n61["Waiting as a person would<br/><small>Technical choice</small>"]:::held
    n62["A command writes documents as a project does<br/><small>Architecture decision</small>"]:::held
  end
  subgraph sdlc["Commands · SDLC"]
    n63["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n64["Its code verified<br/><small>Obligation</small>"]:::neutral
    n65["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n66["The next version<br/><small>Shipment</small>"]:::unknown
    n67["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n68["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n69["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n70["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n71["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n72["The commands of every project<br/><small>Artefact</small>"]:::unknown
    n73["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Commands · What it takes"]
    n74["Browser<br/><small>Environment</small>"]:::neutral
    n75["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n76["Local<br/><small>Environment</small>"]:::neutral
    n77["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n78["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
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
  n35 -->|Verifies| n0
  n35 -->|Verifies| n58
  n35 -->|In| n57
  n35 -->|Depends on| n0
  n35 -->|Depends on| n3
  n35 -->|Depends on| n52
  n36 -->|In| n57
  n36 -->|Serves| n24
  n37 -->|Verifies| n4
  n37 -->|Verifies| n59
  n37 -->|Verifies| n58
  n37 -->|In| n53
  n37 -->|Depends on| n4
  n37 -->|Depends on| n44
  n37 -->|Depends on| n3
  n37 -->|Depends on| n52
  n38 -->|In| n57
  n38 -->|In| n53
  n38 -->|Serves| n24
  n39 -->|In| n57
  n39 -->|In| n53
  n39 -->|Serves| n24
  n40 -->|In| n57
  n40 -->|In| n53
  n40 -->|Serves| n24
  n41 -->|In| n57
  n41 -->|In| n53
  n41 -->|Serves| n24
  n42 -->|Verifies| n7
  n42 -->|Verifies| n59
  n42 -->|Verifies| n58
  n42 -->|In| n53
  n42 -->|Depends on| n7
  n42 -->|Depends on| n3
  n42 -->|Depends on| n52
  n43 -->|In| n57
  n43 -->|In| n53
  n43 -->|Serves| n24
  n45 -->|Verifies| n8
  n45 -->|Verifies| n11
  n45 -->|Verifies| n9
  n45 -->|Verifies| n58
  n45 -->|In| n57
  n45 -->|Depends on| n8
  n45 -->|Depends on| n9
  n45 -->|Depends on| n3
  n45 -->|Depends on| n52
  n46 -->|Verifies| n10
  n46 -->|Verifies| n1
  n46 -->|In| n57
  n46 -->|Depends on| n10
  n46 -->|Depends on| n3
  n46 -->|Depends on| n52
  n47 -->|Verifies| n10
  n47 -->|Verifies| n1
  n47 -->|Verifies| n58
  n47 -->|In| n57
  n47 -->|Depends on| n10
  n47 -->|Depends on| n3
  n47 -->|Depends on| n52
  n48 -->|Verifies| n10
  n48 -->|In| n57
  n48 -->|Depends on| n10
  n48 -->|Depends on| n3
  n48 -->|Depends on| n52
  n49 -->|Serves| n24
  n49 -->|Applied by| n36
  n49 -->|Applied by| n50
  n50 -->|Chooses| n58
  n50 -->|In| n57
  n50 -->|In| n53
  n50 -->|Serves| n24
  n52 -->|Written in| n15
  n54 -->|Chooses| n59
  n54 -->|In| n53
  n54 -->|Serves| n24
  n56 -->|Verifies| n12
  n56 -->|Verifies| n58
  n56 -->|In| n57
  n56 -->|Depends on| n12
  n56 -->|Depends on| n3
  n56 -->|Depends on| n52
  n58 -->|Depends on| n55
  n59 -->|Depends on| n44
  n60 -->|Verifies| n13
  n60 -->|Verifies| n14
  n60 -->|Verifies| n58
  n60 -->|In| n57
  n60 -->|Depends on| n13
  n60 -->|Depends on| n14
  n60 -->|Depends on| n51
  n60 -->|Depends on| n52
  n61 -->|In| n57
  n61 -->|In| n53
  n61 -->|Serves| n24
  n62 -->|Serves| n24
  n62 -->|Applied by| n38
  n62 -->|Applied by| n40
  n62 -->|Applied by| n39
  n62 -->|Applied by| n41
  n62 -->|Applied by| n43
  n62 -->|Applied by| n61
  n62 -->|Applied by| n54
  n63 -->|Serves| n24
  n64 -->|Serves| n24
  n65 -->|Serves| n24
  n66 -->|Ships| n72
  n66 -->|Follows the policy| n73
  n67 -->|Serves| n24
  n69 -->|Runs elsewhere| n66
  n69 -->|Its writer's settings| n68
  n70 -->|Serves| n24
  n71 -->|Ships| n69
  n73 -->|Its obligations| n64
  n73 -->|Its obligations| n70
  n73 -->|Its obligations| n65
  n73 -->|Its obligations| n67
  n73 -->|Its obligations| n63
  n75 -->|Chooses| n10
  n75 -->|Chooses| n0
  n75 -->|Chooses| n12
  n75 -->|Chooses| n13
  n75 -->|Chooses| n8
  n75 -->|Chooses| n7
  n75 -->|Chooses| n4
  n75 -->|Takes| n16
  n75 -->|In| n76
  n77 -->|In| n74
  n78 -->|Serves| n24
  n78 -->|Applied by| n75
  n78 -->|Applied by| n77
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
