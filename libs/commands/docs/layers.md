# Layers

*The graph in force on 16 December 2026, ordered by distance to the goals.*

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
    n31["Version 0.10.0<br/><small>Release</small>"]:::neutral
    n32["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n33["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n34["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n35["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n36["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n37["Version 0.6.1<br/><small>Release</small>"]:::neutral
    n38["Version 0.6.2<br/><small>Release</small>"]:::neutral
    n39["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n40["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n41["Version 0.8.1<br/><small>Release</small>"]:::neutral
    n42["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["Commands · Scenarios"]
    n43["A build writes the documents and the graph<br/><small>Scenario</small>"]:::held
    n44["Compared and differed by hand<br/><small>Scenario</small>"]:::held
    n45["Compiled by the engine that plays them<br/><small>Technical choice</small>"]:::held
    n46["What the scenarios run, measured<br/><small>Scenario</small>"]:::held
    n47["trame dev serves the page<br/><small>Scenario</small>"]:::held
    n48["Files in Markdown, the terminal in text<br/><small>Technical choice</small>"]:::held
    n49["In the language libs/documents decided<br/><small>Technical choice</small>"]:::held
    n50["Figures in Mermaid and in text<br/><small>Technical choice</small>"]:::held
    n51["Builds and payloads written by hand<br/><small>Decision</small>"]:::neutral
    n52["The small project's history, on GitHub<br/><small>Technical choice</small>"]:::held
    n53["The page, as a project makes it<br/><small>Technical choice</small>"]:::held
    n54["A page exported<br/><small>Scenario</small>"]:::held
    n55["The page's files and its reading, as on a machine<br/><small>Technical choice</small>"]:::held
    n56["The small project's page<br/><small>Decision</small>"]:::neutral
    n57["A payload of the graph<br/><small>Scenario</small>"]:::held
    n58["After a build, nothing changes<br/><small>Scenario</small>"]:::held
    n59["A plan says what a build would change<br/><small>Scenario</small>"]:::held
    n60["Without a build, a plan says so<br/><small>Scenario</small>"]:::held
    n61["A command is played on a real graph<br/><small>Architecture decision</small>"]:::held
    n62["Played on a small project<br/><small>Technical choice</small>"]:::held
    n63["Views the scenarios ask for<br/><small>Decision</small>"]:::neutral
    n64["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n65["Served<br/><small>Environment</small>"]:::neutral
    n66["The small project, served<br/><small>Technical choice</small>"]:::held
    n67["Who owns the small project<br/><small>Decision</small>"]:::neutral
    n68["The small project<br/><small>Decision</small>"]:::neutral
    n69["Where the small project is on GitHub<br/><small>Function</small>"]:::held
    n70["A snapshot writes the graph in force<br/><small>Scenario</small>"]:::held
    n71["Test<br/><small>Environment</small>"]:::neutral
    n72["Which project the scenarios compile<br/><small>Function</small>"]:::held
    n73["Where the small project is, on GitHub<br/><small>Technical choice</small>"]:::held
    n74["The small project, served<br/><small>Implementation</small>"]:::held
    n75["A view answers its document<br/><small>Scenario</small>"]:::held
    n76["Waiting as a person would<br/><small>Technical choice</small>"]:::held
    n77["A command writes documents as a project does<br/><small>Architecture decision</small>"]:::held
  end
  subgraph sdlc["Commands · SDLC"]
    n78["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n79["Its code verified<br/><small>Obligation</small>"]:::neutral
    n80["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n81["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n82["The next version<br/><small>Shipment</small>"]:::held
    n83["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n84["The npm workflow<br/><small>Artefact</small>"]:::unknown
    n85["On npm<br/><small>Shipment</small>"]:::held
    n86["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n87["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n88["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n89["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n90["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n91["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n92["What it states, published<br/><small>Obligation</small>"]:::neutral
    n93["The commands of every project<br/><small>Artefact</small>"]:::held
    n94["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Commands · What it takes"]
    n95["Browser<br/><small>Environment</small>"]:::neutral
    n96["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n97["Local<br/><small>Environment</small>"]:::neutral
    n98["The company's names on npm, chosen<br/><small>Technical choice</small>"]:::unknown
    n99["Our names on npm, here<br/><small>Function</small>"]:::unknown
    n100["npm<br/><small>Package</small>"]:::neutral
    n101["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n102["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::held
    n103["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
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
  n42 -->|Serves| n27
  n43 -->|Verifies| n0
  n43 -->|Verifies| n72
  n43 -->|In| n71
  n43 -->|Depends on| n0
  n43 -->|Depends on| n3
  n43 -->|Depends on| n64
  n44 -->|Verifies| n1
  n44 -->|Verifies| n11
  n44 -->|Verifies| n17
  n44 -->|In| n71
  n44 -->|Depends on| n1
  n44 -->|Depends on| n11
  n44 -->|Depends on| n17
  n44 -->|Depends on| n51
  n44 -->|Depends on| n64
  n45 -->|In| n71
  n45 -->|Serves| n27
  n46 -->|Verifies| n4
  n46 -->|Verifies| n74
  n46 -->|Verifies| n72
  n46 -->|In| n65
  n46 -->|Depends on| n4
  n46 -->|Depends on| n67
  n46 -->|Depends on| n56
  n46 -->|Depends on| n3
  n46 -->|Depends on| n64
  n47 -->|Verifies| n5
  n47 -->|Verifies| n74
  n47 -->|Verifies| n72
  n47 -->|In| n65
  n47 -->|Depends on| n5
  n47 -->|Depends on| n56
  n47 -->|Depends on| n3
  n47 -->|Depends on| n64
  n47 -->|Depends on| n51
  n47 -->|Depends on| n7
  n48 -->|In| n71
  n48 -->|In| n65
  n48 -->|Serves| n27
  n49 -->|In| n71
  n49 -->|In| n65
  n49 -->|Serves| n27
  n50 -->|In| n71
  n50 -->|In| n65
  n50 -->|Serves| n27
  n52 -->|In| n65
  n52 -->|Serves| n27
  n53 -->|In| n71
  n53 -->|In| n65
  n53 -->|Serves| n27
  n54 -->|Verifies| n8
  n54 -->|Verifies| n13
  n54 -->|Verifies| n74
  n54 -->|Verifies| n72
  n54 -->|Verifies| n69
  n54 -->|In| n65
  n54 -->|Depends on| n8
  n54 -->|Depends on| n56
  n54 -->|Depends on| n3
  n54 -->|Depends on| n64
  n54 -->|Depends on| n51
  n55 -->|In| n71
  n55 -->|In| n65
  n55 -->|Serves| n27
  n57 -->|Verifies| n10
  n57 -->|Verifies| n14
  n57 -->|Verifies| n11
  n57 -->|Verifies| n72
  n57 -->|In| n71
  n57 -->|Depends on| n10
  n57 -->|Depends on| n11
  n57 -->|Depends on| n3
  n57 -->|Depends on| n64
  n58 -->|Verifies| n12
  n58 -->|Verifies| n1
  n58 -->|In| n71
  n58 -->|Depends on| n12
  n58 -->|Depends on| n3
  n58 -->|Depends on| n64
  n59 -->|Verifies| n12
  n59 -->|Verifies| n1
  n59 -->|Verifies| n72
  n59 -->|In| n71
  n59 -->|Depends on| n12
  n59 -->|Depends on| n3
  n59 -->|Depends on| n64
  n60 -->|Verifies| n12
  n60 -->|In| n71
  n60 -->|Depends on| n12
  n60 -->|Depends on| n3
  n60 -->|Depends on| n64
  n61 -->|Serves| n27
  n61 -->|Applied by| n45
  n61 -->|Applied by| n62
  n62 -->|Chooses| n72
  n62 -->|In| n71
  n62 -->|In| n65
  n62 -->|Serves| n27
  n64 -->|Written in| n18
  n66 -->|Chooses| n74
  n66 -->|In| n65
  n66 -->|Serves| n27
  n69 -->|Serves| n27
  n69 -->|Depends on| n56
  n70 -->|Verifies| n15
  n70 -->|Verifies| n72
  n70 -->|In| n71
  n70 -->|Depends on| n15
  n70 -->|Depends on| n3
  n70 -->|Depends on| n64
  n72 -->|Depends on| n68
  n73 -->|Chooses| n69
  n73 -->|In| n65
  n73 -->|Serves| n27
  n74 -->|Depends on| n56
  n75 -->|Verifies| n16
  n75 -->|Verifies| n17
  n75 -->|Verifies| n72
  n75 -->|In| n71
  n75 -->|Depends on| n16
  n75 -->|Depends on| n17
  n75 -->|Depends on| n63
  n75 -->|Depends on| n64
  n76 -->|In| n71
  n76 -->|In| n65
  n76 -->|Serves| n27
  n77 -->|Serves| n27
  n77 -->|Applied by| n48
  n77 -->|Applied by| n50
  n77 -->|Applied by| n49
  n77 -->|Applied by| n53
  n77 -->|Applied by| n55
  n77 -->|Applied by| n76
  n77 -->|Applied by| n66
  n77 -->|Applied by| n52
  n77 -->|Applied by| n73
  n78 -->|Serves| n27
  n79 -->|Serves| n27
  n80 -->|Serves| n27
  n81 -->|Serves| n27
  n81 -->|Applied by| n86
  n82 -->|Ships| n93
  n82 -->|Follows the policy| n94
  n84 -->|Runs elsewhere| n85
  n84 -->|Its writer's settings| n83
  n85 -->|Ships| n93
  n85 -->|Programs assembled for| n97
  n86 -->|In| n97
  n87 -->|Serves| n27
  n89 -->|Runs elsewhere| n82
  n89 -->|Its writer's settings| n88
  n90 -->|Serves| n27
  n91 -->|Ships| n89
  n91 -->|Ships| n84
  n92 -->|Serves| n27
  n94 -->|Its obligations| n79
  n94 -->|Its obligations| n90
  n94 -->|Its obligations| n80
  n94 -->|Its obligations| n87
  n94 -->|Its obligations| n78
  n94 -->|Its obligations| n92
  n96 -->|Chooses| n12
  n96 -->|Chooses| n0
  n96 -->|Chooses| n15
  n96 -->|Chooses| n16
  n96 -->|Chooses| n10
  n96 -->|Chooses| n8
  n96 -->|Chooses| n5
  n96 -->|Chooses| n4
  n96 -->|Takes| n19
  n96 -->|In| n97
  n98 -->|Chooses| n99
  n98 -->|In| n97
  n99 -->|Serves| n27
  n100 -->|Serves| n27
  n101 -->|In| n95
  n102 -->|In| n97
  n103 -->|Serves| n27
  n103 -->|Applied by| n96
  n103 -->|Applied by| n101
  n103 -->|Applied by| n98
  n103 -->|Applied by| n102
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
