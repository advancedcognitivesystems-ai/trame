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
  end
  subgraph scenarios["Commands · Scenarios"]
    n32["A build writes the documents and the graph<br/><small>Scenario</small>"]:::held
    n33["Compiled by the engine that plays them<br/><small>Technical choice</small>"]:::held
    n34["trame dev serves the page<br/><small>Scenario</small>"]:::held
    n35["Files in Markdown, the terminal in text<br/><small>Technical choice</small>"]:::held
    n36["In the language libs/documents decided<br/><small>Technical choice</small>"]:::held
    n37["Figures in Mermaid and in text<br/><small>Technical choice</small>"]:::held
    n38["The page, as a project makes it<br/><small>Technical choice</small>"]:::held
    n39["A page exported<br/><small>Scenario</small>"]:::held
    n40["The page's files and its reading, as on a machine<br/><small>Technical choice</small>"]:::held
    n41["The small project's page<br/><small>Decision</small>"]:::neutral
    n42["A payload of the graph<br/><small>Scenario</small>"]:::held
    n43["After a build, nothing changes<br/><small>Scenario</small>"]:::held
    n44["A plan says what a build would change<br/><small>Scenario</small>"]:::held
    n45["Without a build, a plan says so<br/><small>Scenario</small>"]:::held
    n46["A command is played on a real graph<br/><small>Architecture decision</small>"]:::held
    n47["Played on a small project<br/><small>Technical choice</small>"]:::held
    n48["Views the scenarios ask for<br/><small>Decision</small>"]:::neutral
    n49["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n50["Served<br/><small>Environment</small>"]:::neutral
    n51["The small project, served<br/><small>Technical choice</small>"]:::held
    n52["The small project<br/><small>Decision</small>"]:::neutral
    n53["A snapshot writes the graph in force<br/><small>Scenario</small>"]:::held
    n54["Test<br/><small>Environment</small>"]:::neutral
    n55["Which project the scenarios compile<br/><small>Function</small>"]:::held
    n56["The small project, served<br/><small>Implementation</small>"]:::held
    n57["A view answers its document<br/><small>Scenario</small>"]:::held
    n58["Waiting as a person would<br/><small>Technical choice</small>"]:::held
    n59["A command writes documents as a project does<br/><small>Architecture decision</small>"]:::held
  end
  subgraph sdlc["Commands · SDLC"]
    n60["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n61["Its code verified<br/><small>Obligation</small>"]:::neutral
    n62["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n63["The next version<br/><small>Shipment</small>"]:::unknown
    n64["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n65["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n66["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n67["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n68["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n69["The commands of every project<br/><small>Artefact</small>"]:::unknown
    n70["How a version is made<br/><small>Policy</small>"]:::neutral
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
  n32 -->|Verifies| n0
  n32 -->|Verifies| n55
  n32 -->|In| n54
  n32 -->|Depends on| n0
  n32 -->|Depends on| n3
  n32 -->|Depends on| n49
  n33 -->|In| n54
  n33 -->|Serves| n23
  n34 -->|Verifies| n4
  n34 -->|Verifies| n56
  n34 -->|Verifies| n55
  n34 -->|In| n50
  n34 -->|Depends on| n4
  n34 -->|Depends on| n41
  n34 -->|Depends on| n3
  n34 -->|Depends on| n49
  n35 -->|In| n54
  n35 -->|In| n50
  n35 -->|Serves| n23
  n36 -->|In| n54
  n36 -->|In| n50
  n36 -->|Serves| n23
  n37 -->|In| n54
  n37 -->|In| n50
  n37 -->|Serves| n23
  n38 -->|In| n54
  n38 -->|In| n50
  n38 -->|Serves| n23
  n39 -->|Verifies| n7
  n39 -->|Verifies| n56
  n39 -->|Verifies| n55
  n39 -->|In| n50
  n39 -->|Depends on| n7
  n39 -->|Depends on| n3
  n39 -->|Depends on| n49
  n40 -->|In| n54
  n40 -->|In| n50
  n40 -->|Serves| n23
  n42 -->|Verifies| n8
  n42 -->|Verifies| n11
  n42 -->|Verifies| n9
  n42 -->|Verifies| n55
  n42 -->|In| n54
  n42 -->|Depends on| n8
  n42 -->|Depends on| n9
  n42 -->|Depends on| n3
  n42 -->|Depends on| n49
  n43 -->|Verifies| n10
  n43 -->|Verifies| n1
  n43 -->|In| n54
  n43 -->|Depends on| n10
  n43 -->|Depends on| n3
  n43 -->|Depends on| n49
  n44 -->|Verifies| n10
  n44 -->|Verifies| n1
  n44 -->|Verifies| n55
  n44 -->|In| n54
  n44 -->|Depends on| n10
  n44 -->|Depends on| n3
  n44 -->|Depends on| n49
  n45 -->|Verifies| n10
  n45 -->|In| n54
  n45 -->|Depends on| n10
  n45 -->|Depends on| n3
  n45 -->|Depends on| n49
  n46 -->|Serves| n23
  n46 -->|Applied by| n33
  n46 -->|Applied by| n47
  n47 -->|Chooses| n55
  n47 -->|In| n54
  n47 -->|In| n50
  n47 -->|Serves| n23
  n49 -->|Written in| n15
  n51 -->|Chooses| n56
  n51 -->|In| n50
  n51 -->|Serves| n23
  n53 -->|Verifies| n12
  n53 -->|Verifies| n55
  n53 -->|In| n54
  n53 -->|Depends on| n12
  n53 -->|Depends on| n3
  n53 -->|Depends on| n49
  n55 -->|Depends on| n52
  n56 -->|Depends on| n41
  n57 -->|Verifies| n13
  n57 -->|Verifies| n14
  n57 -->|Verifies| n55
  n57 -->|In| n54
  n57 -->|Depends on| n13
  n57 -->|Depends on| n14
  n57 -->|Depends on| n48
  n57 -->|Depends on| n49
  n58 -->|In| n54
  n58 -->|In| n50
  n58 -->|Serves| n23
  n59 -->|Serves| n23
  n59 -->|Applied by| n35
  n59 -->|Applied by| n37
  n59 -->|Applied by| n36
  n59 -->|Applied by| n38
  n59 -->|Applied by| n40
  n59 -->|Applied by| n58
  n59 -->|Applied by| n51
  n60 -->|Serves| n23
  n61 -->|Serves| n23
  n62 -->|Serves| n23
  n63 -->|Ships| n69
  n63 -->|Follows the policy| n70
  n64 -->|Serves| n23
  n66 -->|Runs elsewhere| n63
  n66 -->|Its writer's settings| n65
  n67 -->|Serves| n23
  n68 -->|Ships| n66
  n70 -->|Its obligations| n61
  n70 -->|Its obligations| n67
  n70 -->|Its obligations| n62
  n70 -->|Its obligations| n64
  n70 -->|Its obligations| n60
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
