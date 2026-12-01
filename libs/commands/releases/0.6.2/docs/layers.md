# Layers

*The graph in force on 1 December 2026, ordered by distance to the goals.*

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
  end
  subgraph scenarios["Commands · Scenarios"]
    n34["A build writes the documents and the graph<br/><small>Scenario</small>"]:::held
    n35["Compiled by the engine that plays them<br/><small>Technical choice</small>"]:::held
    n36["trame dev serves the page<br/><small>Scenario</small>"]:::held
    n37["Files in Markdown, the terminal in text<br/><small>Technical choice</small>"]:::held
    n38["In the language libs/documents decided<br/><small>Technical choice</small>"]:::held
    n39["Figures in Mermaid and in text<br/><small>Technical choice</small>"]:::held
    n40["The page, as a project makes it<br/><small>Technical choice</small>"]:::held
    n41["A page exported<br/><small>Scenario</small>"]:::held
    n42["The page's files and its reading, as on a machine<br/><small>Technical choice</small>"]:::held
    n43["The small project's page<br/><small>Decision</small>"]:::neutral
    n44["A payload of the graph<br/><small>Scenario</small>"]:::held
    n45["After a build, nothing changes<br/><small>Scenario</small>"]:::held
    n46["A plan says what a build would change<br/><small>Scenario</small>"]:::held
    n47["Without a build, a plan says so<br/><small>Scenario</small>"]:::held
    n48["A command is played on a real graph<br/><small>Architecture decision</small>"]:::held
    n49["Played on a small project<br/><small>Technical choice</small>"]:::held
    n50["Views the scenarios ask for<br/><small>Decision</small>"]:::neutral
    n51["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n52["Served<br/><small>Environment</small>"]:::neutral
    n53["The small project, served<br/><small>Technical choice</small>"]:::held
    n54["The small project<br/><small>Decision</small>"]:::neutral
    n55["A snapshot writes the graph in force<br/><small>Scenario</small>"]:::held
    n56["Test<br/><small>Environment</small>"]:::neutral
    n57["Which project the scenarios compile<br/><small>Function</small>"]:::held
    n58["The small project, served<br/><small>Implementation</small>"]:::held
    n59["A view answers its document<br/><small>Scenario</small>"]:::held
    n60["Waiting as a person would<br/><small>Technical choice</small>"]:::held
    n61["A command writes documents as a project does<br/><small>Architecture decision</small>"]:::held
  end
  subgraph sdlc["Commands · SDLC"]
    n62["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n63["Its code verified<br/><small>Obligation</small>"]:::neutral
    n64["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n65["The next version<br/><small>Shipment</small>"]:::unknown
    n66["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n67["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n68["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n69["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n70["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n71["The commands of every project<br/><small>Artefact</small>"]:::unknown
    n72["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Commands · What it takes"]
    n73["Browser<br/><small>Environment</small>"]:::neutral
    n74["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n75["Local<br/><small>Environment</small>"]:::neutral
    n76["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n77["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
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
  n34 -->|Verifies| n0
  n34 -->|Verifies| n57
  n34 -->|In| n56
  n34 -->|Depends on| n0
  n34 -->|Depends on| n3
  n34 -->|Depends on| n51
  n35 -->|In| n56
  n35 -->|Serves| n24
  n36 -->|Verifies| n4
  n36 -->|Verifies| n58
  n36 -->|Verifies| n57
  n36 -->|In| n52
  n36 -->|Depends on| n4
  n36 -->|Depends on| n43
  n36 -->|Depends on| n3
  n36 -->|Depends on| n51
  n37 -->|In| n56
  n37 -->|In| n52
  n37 -->|Serves| n24
  n38 -->|In| n56
  n38 -->|In| n52
  n38 -->|Serves| n24
  n39 -->|In| n56
  n39 -->|In| n52
  n39 -->|Serves| n24
  n40 -->|In| n56
  n40 -->|In| n52
  n40 -->|Serves| n24
  n41 -->|Verifies| n7
  n41 -->|Verifies| n58
  n41 -->|Verifies| n57
  n41 -->|In| n52
  n41 -->|Depends on| n7
  n41 -->|Depends on| n3
  n41 -->|Depends on| n51
  n42 -->|In| n56
  n42 -->|In| n52
  n42 -->|Serves| n24
  n44 -->|Verifies| n8
  n44 -->|Verifies| n11
  n44 -->|Verifies| n9
  n44 -->|Verifies| n57
  n44 -->|In| n56
  n44 -->|Depends on| n8
  n44 -->|Depends on| n9
  n44 -->|Depends on| n3
  n44 -->|Depends on| n51
  n45 -->|Verifies| n10
  n45 -->|Verifies| n1
  n45 -->|In| n56
  n45 -->|Depends on| n10
  n45 -->|Depends on| n3
  n45 -->|Depends on| n51
  n46 -->|Verifies| n10
  n46 -->|Verifies| n1
  n46 -->|Verifies| n57
  n46 -->|In| n56
  n46 -->|Depends on| n10
  n46 -->|Depends on| n3
  n46 -->|Depends on| n51
  n47 -->|Verifies| n10
  n47 -->|In| n56
  n47 -->|Depends on| n10
  n47 -->|Depends on| n3
  n47 -->|Depends on| n51
  n48 -->|Serves| n24
  n48 -->|Applied by| n35
  n48 -->|Applied by| n49
  n49 -->|Chooses| n57
  n49 -->|In| n56
  n49 -->|In| n52
  n49 -->|Serves| n24
  n51 -->|Written in| n15
  n53 -->|Chooses| n58
  n53 -->|In| n52
  n53 -->|Serves| n24
  n55 -->|Verifies| n12
  n55 -->|Verifies| n57
  n55 -->|In| n56
  n55 -->|Depends on| n12
  n55 -->|Depends on| n3
  n55 -->|Depends on| n51
  n57 -->|Depends on| n54
  n58 -->|Depends on| n43
  n59 -->|Verifies| n13
  n59 -->|Verifies| n14
  n59 -->|Verifies| n57
  n59 -->|In| n56
  n59 -->|Depends on| n13
  n59 -->|Depends on| n14
  n59 -->|Depends on| n50
  n59 -->|Depends on| n51
  n60 -->|In| n56
  n60 -->|In| n52
  n60 -->|Serves| n24
  n61 -->|Serves| n24
  n61 -->|Applied by| n37
  n61 -->|Applied by| n39
  n61 -->|Applied by| n38
  n61 -->|Applied by| n40
  n61 -->|Applied by| n42
  n61 -->|Applied by| n60
  n61 -->|Applied by| n53
  n62 -->|Serves| n24
  n63 -->|Serves| n24
  n64 -->|Serves| n24
  n65 -->|Ships| n71
  n65 -->|Follows the policy| n72
  n66 -->|Serves| n24
  n68 -->|Runs elsewhere| n65
  n68 -->|Its writer's settings| n67
  n69 -->|Serves| n24
  n70 -->|Ships| n68
  n72 -->|Its obligations| n63
  n72 -->|Its obligations| n69
  n72 -->|Its obligations| n64
  n72 -->|Its obligations| n66
  n72 -->|Its obligations| n62
  n74 -->|Chooses| n10
  n74 -->|Chooses| n0
  n74 -->|Chooses| n12
  n74 -->|Chooses| n13
  n74 -->|Chooses| n8
  n74 -->|Chooses| n7
  n74 -->|Chooses| n4
  n74 -->|Takes| n16
  n74 -->|In| n75
  n76 -->|In| n73
  n77 -->|Serves| n24
  n77 -->|Applied by| n74
  n77 -->|Applied by| n76
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
