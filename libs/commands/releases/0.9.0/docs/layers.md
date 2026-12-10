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
  end
  subgraph scenarios["Commands · Scenarios"]
    n41["A build writes the documents and the graph<br/><small>Scenario</small>"]:::held
    n42["Compiled by the engine that plays them<br/><small>Technical choice</small>"]:::held
    n43["What the scenarios run, measured<br/><small>Scenario</small>"]:::held
    n44["trame dev serves the page<br/><small>Scenario</small>"]:::held
    n45["Files in Markdown, the terminal in text<br/><small>Technical choice</small>"]:::held
    n46["In the language libs/documents decided<br/><small>Technical choice</small>"]:::held
    n47["Figures in Mermaid and in text<br/><small>Technical choice</small>"]:::held
    n48["The small project's history, on GitHub<br/><small>Technical choice</small>"]:::held
    n49["The page, as a project makes it<br/><small>Technical choice</small>"]:::held
    n50["A page exported<br/><small>Scenario</small>"]:::held
    n51["The page's files and its reading, as on a machine<br/><small>Technical choice</small>"]:::held
    n52["The small project's page<br/><small>Decision</small>"]:::neutral
    n53["A payload of the graph<br/><small>Scenario</small>"]:::held
    n54["After a build, nothing changes<br/><small>Scenario</small>"]:::held
    n55["A plan says what a build would change<br/><small>Scenario</small>"]:::held
    n56["Without a build, a plan says so<br/><small>Scenario</small>"]:::held
    n57["A command is played on a real graph<br/><small>Architecture decision</small>"]:::held
    n58["Played on a small project<br/><small>Technical choice</small>"]:::held
    n59["Views the scenarios ask for<br/><small>Decision</small>"]:::neutral
    n60["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n61["Served<br/><small>Environment</small>"]:::neutral
    n62["The small project, served<br/><small>Technical choice</small>"]:::held
    n63["Who owns the small project<br/><small>Decision</small>"]:::neutral
    n64["The small project<br/><small>Decision</small>"]:::neutral
    n65["Where the small project is on GitHub<br/><small>Function</small>"]:::held
    n66["A snapshot writes the graph in force<br/><small>Scenario</small>"]:::held
    n67["Test<br/><small>Environment</small>"]:::neutral
    n68["Which project the scenarios compile<br/><small>Function</small>"]:::held
    n69["Where the small project is, on GitHub<br/><small>Technical choice</small>"]:::held
    n70["The small project, served<br/><small>Implementation</small>"]:::held
    n71["A view answers its document<br/><small>Scenario</small>"]:::held
    n72["Waiting as a person would<br/><small>Technical choice</small>"]:::held
    n73["A command writes documents as a project does<br/><small>Architecture decision</small>"]:::held
  end
  subgraph sdlc["Commands · SDLC"]
    n74["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n75["Its code verified<br/><small>Obligation</small>"]:::neutral
    n76["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n77["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n78["The next version<br/><small>Shipment</small>"]:::unknown
    n79["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n80["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n81["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n82["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n83["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n84["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n85["The commands of every project<br/><small>Artefact</small>"]:::unknown
    n86["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Commands · What it takes"]
    n87["Browser<br/><small>Environment</small>"]:::neutral
    n88["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n89["Local<br/><small>Environment</small>"]:::neutral
    n90["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n91["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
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
  n41 -->|Verifies| n0
  n41 -->|Verifies| n68
  n41 -->|In| n67
  n41 -->|Depends on| n0
  n41 -->|Depends on| n3
  n41 -->|Depends on| n60
  n42 -->|In| n67
  n42 -->|Serves| n27
  n43 -->|Verifies| n4
  n43 -->|Verifies| n70
  n43 -->|Verifies| n68
  n43 -->|In| n61
  n43 -->|Depends on| n4
  n43 -->|Depends on| n63
  n43 -->|Depends on| n52
  n43 -->|Depends on| n3
  n43 -->|Depends on| n60
  n44 -->|Verifies| n5
  n44 -->|Verifies| n70
  n44 -->|Verifies| n68
  n44 -->|In| n61
  n44 -->|Depends on| n5
  n44 -->|Depends on| n52
  n44 -->|Depends on| n3
  n44 -->|Depends on| n60
  n45 -->|In| n67
  n45 -->|In| n61
  n45 -->|Serves| n27
  n46 -->|In| n67
  n46 -->|In| n61
  n46 -->|Serves| n27
  n47 -->|In| n67
  n47 -->|In| n61
  n47 -->|Serves| n27
  n48 -->|In| n61
  n48 -->|Serves| n27
  n49 -->|In| n67
  n49 -->|In| n61
  n49 -->|Serves| n27
  n50 -->|Verifies| n8
  n50 -->|Verifies| n13
  n50 -->|Verifies| n70
  n50 -->|Verifies| n68
  n50 -->|Verifies| n65
  n50 -->|In| n61
  n50 -->|Depends on| n8
  n50 -->|Depends on| n52
  n50 -->|Depends on| n3
  n50 -->|Depends on| n60
  n51 -->|In| n67
  n51 -->|In| n61
  n51 -->|Serves| n27
  n53 -->|Verifies| n10
  n53 -->|Verifies| n14
  n53 -->|Verifies| n11
  n53 -->|Verifies| n68
  n53 -->|In| n67
  n53 -->|Depends on| n10
  n53 -->|Depends on| n11
  n53 -->|Depends on| n3
  n53 -->|Depends on| n60
  n54 -->|Verifies| n12
  n54 -->|Verifies| n1
  n54 -->|In| n67
  n54 -->|Depends on| n12
  n54 -->|Depends on| n3
  n54 -->|Depends on| n60
  n55 -->|Verifies| n12
  n55 -->|Verifies| n1
  n55 -->|Verifies| n68
  n55 -->|In| n67
  n55 -->|Depends on| n12
  n55 -->|Depends on| n3
  n55 -->|Depends on| n60
  n56 -->|Verifies| n12
  n56 -->|In| n67
  n56 -->|Depends on| n12
  n56 -->|Depends on| n3
  n56 -->|Depends on| n60
  n57 -->|Serves| n27
  n57 -->|Applied by| n42
  n57 -->|Applied by| n58
  n58 -->|Chooses| n68
  n58 -->|In| n67
  n58 -->|In| n61
  n58 -->|Serves| n27
  n60 -->|Written in| n18
  n62 -->|Chooses| n70
  n62 -->|In| n61
  n62 -->|Serves| n27
  n65 -->|Serves| n27
  n65 -->|Depends on| n52
  n66 -->|Verifies| n15
  n66 -->|Verifies| n68
  n66 -->|In| n67
  n66 -->|Depends on| n15
  n66 -->|Depends on| n3
  n66 -->|Depends on| n60
  n68 -->|Depends on| n64
  n69 -->|Chooses| n65
  n69 -->|In| n61
  n69 -->|Serves| n27
  n70 -->|Depends on| n52
  n71 -->|Verifies| n16
  n71 -->|Verifies| n17
  n71 -->|Verifies| n68
  n71 -->|In| n67
  n71 -->|Depends on| n16
  n71 -->|Depends on| n17
  n71 -->|Depends on| n59
  n71 -->|Depends on| n60
  n72 -->|In| n67
  n72 -->|In| n61
  n72 -->|Serves| n27
  n73 -->|Serves| n27
  n73 -->|Applied by| n45
  n73 -->|Applied by| n47
  n73 -->|Applied by| n46
  n73 -->|Applied by| n49
  n73 -->|Applied by| n51
  n73 -->|Applied by| n72
  n73 -->|Applied by| n62
  n73 -->|Applied by| n48
  n73 -->|Applied by| n69
  n74 -->|Serves| n27
  n75 -->|Serves| n27
  n76 -->|Serves| n27
  n77 -->|Serves| n27
  n77 -->|Applied by| n79
  n78 -->|Ships| n85
  n78 -->|Follows the policy| n86
  n79 -->|In| n89
  n80 -->|Serves| n27
  n82 -->|Runs elsewhere| n78
  n82 -->|Its writer's settings| n81
  n83 -->|Serves| n27
  n84 -->|Ships| n82
  n86 -->|Its obligations| n75
  n86 -->|Its obligations| n83
  n86 -->|Its obligations| n76
  n86 -->|Its obligations| n80
  n86 -->|Its obligations| n74
  n88 -->|Chooses| n12
  n88 -->|Chooses| n0
  n88 -->|Chooses| n15
  n88 -->|Chooses| n16
  n88 -->|Chooses| n10
  n88 -->|Chooses| n8
  n88 -->|Chooses| n5
  n88 -->|Chooses| n4
  n88 -->|Takes| n19
  n88 -->|In| n89
  n90 -->|In| n87
  n91 -->|Serves| n27
  n91 -->|Applied by| n88
  n91 -->|Applied by| n90
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
