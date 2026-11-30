# Layers

*The graph in force on 29 November 2026, ordered by distance to the goals.*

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
    n20["Trame<br/><small>Package</small>"]:::neutral
    n21["The people of the repository<br/><small>Package</small>"]:::neutral
    n22["std<br/><small>Package</small>"]:::neutral
  end
  subgraph product["Commands · Product"]
    n23["Commands every project runs, written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Commands · Releases"]
    n24["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n25["Version 0.1.1<br/><small>Release</small>"]:::neutral
    n26["Version 0.1.2<br/><small>Release</small>"]:::neutral
    n27["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n28["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n29["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n30["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n31["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n32["Version 0.6.1<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["Commands · Scenarios"]
    n33["A build writes the documents and the graph<br/><small>Scenario</small>"]:::held
    n34["Compiled by the engine that plays them<br/><small>Technical choice</small>"]:::held
    n35["trame dev serves the page<br/><small>Scenario</small>"]:::held
    n36["Files in Markdown, the terminal in text<br/><small>Technical choice</small>"]:::held
    n37["In the language libs/documents decided<br/><small>Technical choice</small>"]:::held
    n38["Figures in Mermaid and in text<br/><small>Technical choice</small>"]:::held
    n39["The page, as a project makes it<br/><small>Technical choice</small>"]:::held
    n40["A page exported<br/><small>Scenario</small>"]:::held
    n41["The page's files and its reading, as on a machine<br/><small>Technical choice</small>"]:::held
    n42["The small project's page<br/><small>Decision</small>"]:::neutral
    n43["A payload of the graph<br/><small>Scenario</small>"]:::held
    n44["After a build, nothing changes<br/><small>Scenario</small>"]:::held
    n45["A plan says what a build would change<br/><small>Scenario</small>"]:::held
    n46["Without a build, a plan says so<br/><small>Scenario</small>"]:::held
    n47["A command is played on a real graph<br/><small>Architecture decision</small>"]:::held
    n48["Played on a small project<br/><small>Technical choice</small>"]:::held
    n49["Views the scenarios ask for<br/><small>Decision</small>"]:::neutral
    n50["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n51["Served<br/><small>Environment</small>"]:::neutral
    n52["The small project, served<br/><small>Technical choice</small>"]:::held
    n53["The small project<br/><small>Decision</small>"]:::neutral
    n54["A snapshot writes the graph in force<br/><small>Scenario</small>"]:::held
    n55["Test<br/><small>Environment</small>"]:::neutral
    n56["Which project the scenarios compile<br/><small>Function</small>"]:::held
    n57["The small project, served<br/><small>Implementation</small>"]:::held
    n58["A view answers its document<br/><small>Scenario</small>"]:::held
    n59["Waiting as a person would<br/><small>Technical choice</small>"]:::held
    n60["A command writes documents as a project does<br/><small>Architecture decision</small>"]:::held
  end
  subgraph sdlc["Commands · SDLC"]
    n61["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n62["Its code verified<br/><small>Obligation</small>"]:::neutral
    n63["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n64["The next version<br/><small>Shipment</small>"]:::unknown
    n65["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n66["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n67["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n68["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n69["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n70["The commands of every project<br/><small>Artefact</small>"]:::unknown
    n71["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Commands · What it takes"]
    n72["Browser<br/><small>Environment</small>"]:::neutral
    n73["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n74["Local<br/><small>Environment</small>"]:::neutral
    n75["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n76["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  n0 -->|Serves| n23
  n0 -->|Part of| n2
  n0 -->|Depends on| n3
  n1 -->|Serves| n23
  n1 -->|Depends on| n3
  n3 -->|Written in| n15
  n3 -->|Depends on| n15
  n4 -->|Serves| n23
  n4 -->|Part of| n2
  n4 -->|Depends on| n9
  n4 -->|Depends on| n6
  n4 -->|Depends on| n5
  n4 -->|Depends on| n3
  n7 -->|Serves| n23
  n7 -->|Part of| n2
  n7 -->|Depends on| n3
  n8 -->|Serves| n23
  n8 -->|Part of| n2
  n8 -->|Depends on| n11
  n9 -->|Serves| n23
  n9 -->|Depends on| n3
  n10 -->|Serves| n23
  n10 -->|Part of| n2
  n10 -->|Depends on| n1
  n10 -->|Depends on| n3
  n11 -->|Serves| n23
  n12 -->|Serves| n23
  n12 -->|Part of| n2
  n12 -->|Depends on| n3
  n13 -->|Serves| n23
  n13 -->|Part of| n2
  n13 -->|Depends on| n14
  n14 -->|Serves| n23
  n14 -->|Depends on| n3
  n16 -->|Chooses| n10
  n16 -->|Chooses| n0
  n16 -->|Chooses| n12
  n16 -->|Chooses| n13
  n16 -->|Chooses| n8
  n16 -->|Chooses| n7
  n16 -->|Chooses| n4
  n16 -->|Serves| n23
  n17 -->|Serves| n23
  n17 -->|Applied by| n16
  n18 -->|Serves| n23
  n19 -->|Serves| n23
  n20 -->|Serves| n23
  n21 -->|Serves| n23
  n22 -->|Serves| n23
  n24 -->|Serves| n23
  n25 -->|Serves| n23
  n26 -->|Serves| n23
  n27 -->|Serves| n23
  n28 -->|Serves| n23
  n29 -->|Serves| n23
  n30 -->|Serves| n23
  n31 -->|Serves| n23
  n32 -->|Serves| n23
  n33 -->|Verifies| n0
  n33 -->|Verifies| n56
  n33 -->|In| n55
  n33 -->|Depends on| n0
  n33 -->|Depends on| n3
  n33 -->|Depends on| n50
  n34 -->|In| n55
  n34 -->|Serves| n23
  n35 -->|Verifies| n4
  n35 -->|Verifies| n57
  n35 -->|Verifies| n56
  n35 -->|In| n51
  n35 -->|Depends on| n4
  n35 -->|Depends on| n42
  n35 -->|Depends on| n3
  n35 -->|Depends on| n50
  n36 -->|In| n55
  n36 -->|In| n51
  n36 -->|Serves| n23
  n37 -->|In| n55
  n37 -->|In| n51
  n37 -->|Serves| n23
  n38 -->|In| n55
  n38 -->|In| n51
  n38 -->|Serves| n23
  n39 -->|In| n55
  n39 -->|In| n51
  n39 -->|Serves| n23
  n40 -->|Verifies| n7
  n40 -->|Verifies| n57
  n40 -->|Verifies| n56
  n40 -->|In| n51
  n40 -->|Depends on| n7
  n40 -->|Depends on| n3
  n40 -->|Depends on| n50
  n41 -->|In| n55
  n41 -->|In| n51
  n41 -->|Serves| n23
  n43 -->|Verifies| n8
  n43 -->|Verifies| n11
  n43 -->|Verifies| n9
  n43 -->|Verifies| n56
  n43 -->|In| n55
  n43 -->|Depends on| n8
  n43 -->|Depends on| n9
  n43 -->|Depends on| n3
  n43 -->|Depends on| n50
  n44 -->|Verifies| n10
  n44 -->|Verifies| n1
  n44 -->|In| n55
  n44 -->|Depends on| n10
  n44 -->|Depends on| n3
  n44 -->|Depends on| n50
  n45 -->|Verifies| n10
  n45 -->|Verifies| n1
  n45 -->|Verifies| n56
  n45 -->|In| n55
  n45 -->|Depends on| n10
  n45 -->|Depends on| n3
  n45 -->|Depends on| n50
  n46 -->|Verifies| n10
  n46 -->|In| n55
  n46 -->|Depends on| n10
  n46 -->|Depends on| n3
  n46 -->|Depends on| n50
  n47 -->|Serves| n23
  n47 -->|Applied by| n34
  n47 -->|Applied by| n48
  n48 -->|Chooses| n56
  n48 -->|In| n55
  n48 -->|In| n51
  n48 -->|Serves| n23
  n50 -->|Written in| n15
  n52 -->|Chooses| n57
  n52 -->|In| n51
  n52 -->|Serves| n23
  n54 -->|Verifies| n12
  n54 -->|Verifies| n56
  n54 -->|In| n55
  n54 -->|Depends on| n12
  n54 -->|Depends on| n3
  n54 -->|Depends on| n50
  n56 -->|Depends on| n53
  n57 -->|Depends on| n42
  n58 -->|Verifies| n13
  n58 -->|Verifies| n14
  n58 -->|Verifies| n56
  n58 -->|In| n55
  n58 -->|Depends on| n13
  n58 -->|Depends on| n14
  n58 -->|Depends on| n49
  n58 -->|Depends on| n50
  n59 -->|In| n55
  n59 -->|In| n51
  n59 -->|Serves| n23
  n60 -->|Serves| n23
  n60 -->|Applied by| n36
  n60 -->|Applied by| n38
  n60 -->|Applied by| n37
  n60 -->|Applied by| n39
  n60 -->|Applied by| n41
  n60 -->|Applied by| n59
  n60 -->|Applied by| n52
  n61 -->|Serves| n23
  n62 -->|Serves| n23
  n63 -->|Serves| n23
  n64 -->|Ships| n70
  n64 -->|Follows the policy| n71
  n65 -->|Serves| n23
  n67 -->|Runs elsewhere| n64
  n67 -->|Its writer's settings| n66
  n68 -->|Serves| n23
  n69 -->|Ships| n67
  n71 -->|Its obligations| n62
  n71 -->|Its obligations| n68
  n71 -->|Its obligations| n63
  n71 -->|Its obligations| n65
  n71 -->|Its obligations| n61
  n73 -->|Chooses| n10
  n73 -->|Chooses| n0
  n73 -->|Chooses| n12
  n73 -->|Chooses| n13
  n73 -->|Chooses| n8
  n73 -->|Chooses| n7
  n73 -->|Chooses| n4
  n73 -->|Takes| n16
  n73 -->|In| n74
  n75 -->|In| n72
  n76 -->|Serves| n23
  n76 -->|Applied by| n73
  n76 -->|Applied by| n75
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
