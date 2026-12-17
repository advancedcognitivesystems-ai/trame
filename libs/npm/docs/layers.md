# Layers

*The graph in force on 17 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph packages["npm · Packages"]
    n0["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n1["The judgment<br/><small>Package</small>"]:::neutral
    n2["Trame<br/><small>Package</small>"]:::neutral
    n3["The people of the repository<br/><small>Package</small>"]:::neutral
    n4["std<br/><small>Package</small>"]:::neutral
  end
  subgraph product["npm · Product"]
    n5["Reached from npm<br/><small>Goal</small>"]:::neutral
  end
  subgraph publication["npm · Publication"]
    n6["The versions a project froze<br/><small>Port</small>"]:::neutral
    n7["The library's commands<br/><small>Component</small>"]:::neutral
    n8["The line of the library's commands<br/><small>Standard</small>"]:::neutral
    n9["What the publication says<br/><small>Message catalog</small>"]:::neutral
    n10["Every project of the repository, published on npm<br/><small>Entry point</small>"]:::held
    n11["Published on npm, from a machine<br/><small>Technical choice</small>"]:::neutral
    n12["Taken whole, under Trame's names<br/><small>Repeal</small>"]:::neutral
    n13["Published from a machine, taken whole, under Trame's names<br/><small>Architecture decision</small>"]:::neutral
    n14["Published on npm<br/><small>Entry point</small>"]:::held
    n15["A library's releases<br/><small>Function</small>"]:::unknown
  end
  subgraph registry["npm · The registry"]
    n16["In the project's modules<br/><small>Architecture decision</small>"]:::neutral
    n17["Trame's names<br/><small>Function</small>"]:::unknown
    n18["npm, a source among the others<br/><small>Architecture decision</small>"]:::held
    n19["npm's command line<br/><small>Port</small>"]:::neutral
    n20["The names on npm<br/><small>Port</small>"]:::neutral
    n21["npm on the machine<br/><small>Implementation</small>"]:::neutral
    n22["npm's dev dependencies and Node's package fields<br/><small>Standard</small>"]:::neutral
    n23["Where npm's versions go, now<br/><small>Decision</small>"]:::neutral
    n24["Installed in the project's modules<br/><small>Repeal</small>"]:::neutral
    n25["Packages from npm<br/><small>Implementation</small>"]:::held
    n26["npm's publishers of trust<br/><small>Standard</small>"]:::neutral
    n27["npm's command line and manifest<br/><small>Standard</small>"]:::neutral
    n28["Trame on npm<br/><small>Decision</small>"]:::neutral
  end
  subgraph releases["npm · Releases"]
    n29["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n30["Version 0.1.1<br/><small>Release</small>"]:::neutral
    n31["Version 0.2.0<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["npm · Scenarios"]
    n32["A project published by hand<br/><small>Scenario</small>"]:::held
    n33["The command, on a real graph<br/><small>Technical choice</small>"]:::held
    n34["How the scenarios run<br/><small>Architecture decision</small>"]:::unknown
    n35["Names, as the scenarios decide them<br/><small>Function</small>"]:::unknown
    n36["The newest version, published once<br/><small>Scenario</small>"]:::held
    n37["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n38["npm in memory<br/><small>Function</small>"]:::unknown
    n39["npm's command line, as a scenario keeps it.<br/><small>Port</small>"]:::neutral
    n40["npm, in memory<br/><small>Technical choice</small>"]:::unknown
    n41["npm's source, the one origin of the scenarios<br/><small>Technical choice</small>"]:::held
    n42["Played on the small project<br/><small>Technical choice</small>"]:::unknown
    n43["The small project<br/><small>Decision</small>"]:::neutral
    n44["The repository's projects, run in memory<br/><small>Technical choice</small>"]:::held
    n45["The scenarios' repository<br/><small>Function</small>"]:::held
    n46["The repository, published<br/><small>Scenario</small>"]:::held
    n47["The repository's programs, in memory<br/><small>Architecture decision</small>"]:::held
    n48["The names of the scenarios<br/><small>Decision</small>"]:::neutral
    n49["What the scenarios use<br/><small>Decision</small>"]:::neutral
    n50["npm's source answers for the names<br/><small>Scenario</small>"]:::held
    n51["Test<br/><small>Environment</small>"]:::neutral
    n52["The small project, chosen<br/><small>Function</small>"]:::unknown
    n53["A workflow npm refuses to attach<br/><small>Scenario</small>"]:::held
    n54["A project npm does not name<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["npm · SDLC"]
    n55["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n56["The next version<br/><small>Shipment</small>"]:::unknown
    n57["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n58["The npm workflow<br/><small>Artefact</small>"]:::unknown
    n59["On npm<br/><small>Shipment</small>"]:::unknown
    n60["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n61["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n62["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n63["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n64["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n65["What it states, published<br/><small>Obligation</small>"]:::neutral
    n66["The library of npm<br/><small>Artefact</small>"]:::unknown
    n67["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["npm · What it takes"]
    n68["Browser<br/><small>Environment</small>"]:::neutral
    n69["commands<br/><small>Package</small>"]:::neutral
    n70["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n71["documents<br/><small>Package</small>"]:::neutral
    n72["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n73["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n74["Local<br/><small>Environment</small>"]:::neutral
    n75["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n76["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n77["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph words["npm · Words"]
    n78["The language of the library's words<br/><small>Decision</small>"]:::neutral
  end
  n0 -->|Serves| n5
  n1 -->|Serves| n5
  n2 -->|Serves| n5
  n3 -->|Serves| n5
  n4 -->|Serves| n5
  n8 -->|Serves| n5
  n9 -->|Written in| n78
  n10 -->|Serves| n5
  n10 -->|Part of| n7
  n10 -->|Depends on| n20
  n10 -->|Depends on| n8
  n10 -->|Depends on| n9
  n11 -->|Chooses| n14
  n11 -->|Chooses| n25
  n11 -->|Chooses| n21
  n11 -->|Chooses| n17
  n11 -->|Chooses| n15
  n11 -->|Serves| n5
  n13 -->|Serves| n5
  n13 -->|Applied by| n11
  n14 -->|Serves| n5
  n14 -->|Part of| n7
  n14 -->|Depends on| n20
  n14 -->|Depends on| n6
  n14 -->|Depends on| n19
  n14 -->|Depends on| n9
  n15 -->|Serves| n5
  n15 -->|Implements| n6
  n15 -->|Depends on| n23
  n16 -->|Serves| n5
  n16 -->|Applied by| n23
  n16 -->|Applied by| n21
  n16 -->|Applied by| n24
  n17 -->|Serves| n5
  n17 -->|Implements| n20
  n17 -->|Depends on| n28
  n18 -->|Serves| n5
  n18 -->|Applied by| n25
  n18 -->|Applied by| n19
  n18 -->|Applied by| n20
  n21 -->|Implements| n19
  n21 -->|Depends on| n27
  n21 -->|Depends on| n22
  n21 -->|Depends on| n26
  n21 -->|Depends on| n23
  n22 -->|Serves| n5
  n25 -->|Depends on| n19
  n25 -->|Depends on| n20
  n25 -->|Depends on| n27
  n25 -->|Depends on| n22
  n26 -->|Serves| n5
  n27 -->|Serves| n5
  n29 -->|Serves| n5
  n30 -->|Serves| n5
  n31 -->|Serves| n5
  n32 -->|Verifies| n14
  n32 -->|In| n51
  n32 -->|Decides for itself| n43
  n32 -->|Depends on| n14
  n32 -->|Depends on| n39
  n32 -->|Depends on| n49
  n32 -->|Depends on| n27
  n32 -->|Depends on| n37
  n33 -->|In| n51
  n33 -->|Serves| n5
  n34 -->|Serves| n5
  n34 -->|Applied by| n40
  n34 -->|Applied by| n41
  n34 -->|Applied by| n33
  n34 -->|Applied by| n42
  n35 -->|Serves| n5
  n35 -->|Implements| n20
  n35 -->|Depends on| n48
  n36 -->|Verifies| n14
  n36 -->|In| n51
  n36 -->|Depends on| n14
  n36 -->|Depends on| n39
  n36 -->|Depends on| n48
  n36 -->|Depends on| n49
  n36 -->|Depends on| n27
  n36 -->|Depends on| n37
  n37 -->|Written in| n78
  n38 -->|Serves| n5
  n38 -->|Implements| n19
  n38 -->|Implements| n39
  n38 -->|Depends on| n27
  n40 -->|Chooses| n38
  n40 -->|Chooses| n35
  n40 -->|Chooses| n15
  n40 -->|In| n51
  n40 -->|Serves| n5
  n41 -->|Chooses| n25
  n41 -->|In| n51
  n41 -->|Serves| n5
  n42 -->|Chooses| n52
  n42 -->|In| n51
  n42 -->|Serves| n5
  n44 -->|Chooses| n45
  n44 -->|In| n51
  n44 -->|Serves| n5
  n45 -->|Serves| n5
  n45 -->|Depends on| n49
  n46 -->|Verifies| n10
  n46 -->|Verifies| n45
  n46 -->|In| n51
  n46 -->|Depends on| n10
  n46 -->|Depends on| n48
  n46 -->|Depends on| n49
  n46 -->|Depends on| n8
  n46 -->|Depends on| n9
  n46 -->|Depends on| n37
  n47 -->|Serves| n5
  n47 -->|Applied by| n44
  n50 -->|Verifies| n25
  n50 -->|In| n51
  n50 -->|Depends on| n39
  n50 -->|Depends on| n48
  n50 -->|Depends on| n49
  n50 -->|Depends on| n27
  n50 -->|Depends on| n22
  n50 -->|Depends on| n37
  n52 -->|Serves| n5
  n52 -->|Depends on| n43
  n53 -->|Verifies| n14
  n53 -->|In| n51
  n53 -->|Depends on| n14
  n53 -->|Depends on| n39
  n53 -->|Depends on| n37
  n54 -->|Verifies| n14
  n54 -->|In| n51
  n54 -->|Decides for itself| n48
  n54 -->|Depends on| n14
  n54 -->|Depends on| n39
  n54 -->|Depends on| n37
  n55 -->|Serves| n5
  n55 -->|Applied by| n60
  n56 -->|Ships| n66
  n56 -->|Follows the policy| n67
  n58 -->|Runs elsewhere| n59
  n58 -->|Its writer's settings| n57
  n59 -->|Ships| n66
  n59 -->|Deployed by| n14
  n59 -->|Programs assembled for| n74
  n60 -->|In| n74
  n61 -->|Serves| n5
  n63 -->|Runs elsewhere| n56
  n63 -->|Its writer's settings| n62
  n64 -->|Ships| n63
  n64 -->|Ships| n58
  n65 -->|Serves| n5
  n67 -->|Its obligations| n61
  n67 -->|Its obligations| n65
  n69 -->|Serves| n5
  n70 -->|In| n74
  n71 -->|Serves| n5
  n72 -->|Serves| n5
  n72 -->|Applied by| n73
  n73 -->|In| n51
  n73 -->|Serves| n5
  n75 -->|In| n68
  n76 -->|Chooses| n14
  n76 -->|Chooses| n25
  n76 -->|Chooses| n21
  n76 -->|Chooses| n17
  n76 -->|Chooses| n15
  n76 -->|Takes| n11
  n76 -->|In| n74
  n77 -->|Serves| n5
  n77 -->|Applied by| n70
  n77 -->|Applied by| n75
  n77 -->|Applied by| n76
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n12,n24 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
