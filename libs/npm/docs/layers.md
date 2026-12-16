# Layers

*The graph in force on 16 December 2026, ordered by distance to the goals.*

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
    n8["What the publication says<br/><small>Message catalog</small>"]:::neutral
    n9["Published on npm, from a machine<br/><small>Technical choice</small>"]:::neutral
    n10["Taken whole, under Trame's names<br/><small>Repeal</small>"]:::neutral
    n11["Published from a machine, taken whole, under Trame's names<br/><small>Architecture decision</small>"]:::neutral
    n12["Published on npm<br/><small>Entry point</small>"]:::held
    n13["A library's releases<br/><small>Function</small>"]:::unknown
  end
  subgraph registry["npm · The registry"]
    n14["In the project's modules<br/><small>Architecture decision</small>"]:::neutral
    n15["Trame's names<br/><small>Function</small>"]:::unknown
    n16["npm, a source among the others<br/><small>Architecture decision</small>"]:::held
    n17["npm's command line<br/><small>Port</small>"]:::neutral
    n18["The names on npm<br/><small>Port</small>"]:::neutral
    n19["npm on the machine<br/><small>Implementation</small>"]:::neutral
    n20["npm's dev dependencies and Node's package fields<br/><small>Standard</small>"]:::neutral
    n21["Where npm's versions go, now<br/><small>Decision</small>"]:::neutral
    n22["Installed in the project's modules<br/><small>Repeal</small>"]:::neutral
    n23["Packages from npm<br/><small>Implementation</small>"]:::held
    n24["npm's command line and manifest<br/><small>Standard</small>"]:::neutral
    n25["Trame on npm<br/><small>Decision</small>"]:::neutral
  end
  subgraph releases["npm · Releases"]
    n26["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n27["Version 0.1.1<br/><small>Release</small>"]:::neutral
    n28["Version 0.2.0<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["npm · Scenarios"]
    n29["The command, on a real graph<br/><small>Technical choice</small>"]:::held
    n30["How the scenarios run<br/><small>Architecture decision</small>"]:::unknown
    n31["Names, as the scenarios decide them<br/><small>Function</small>"]:::unknown
    n32["The newest version, published once<br/><small>Scenario</small>"]:::held
    n33["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n34["npm in memory<br/><small>Function</small>"]:::unknown
    n35["npm's command line, as a scenario keeps it.<br/><small>Port</small>"]:::neutral
    n36["npm, in memory<br/><small>Technical choice</small>"]:::unknown
    n37["npm's source, the one origin of the scenarios<br/><small>Technical choice</small>"]:::held
    n38["Played on the small project<br/><small>Technical choice</small>"]:::unknown
    n39["The small project<br/><small>Decision</small>"]:::neutral
    n40["The names of the scenarios<br/><small>Decision</small>"]:::neutral
    n41["What the scenarios use<br/><small>Decision</small>"]:::neutral
    n42["npm's source answers for the names<br/><small>Scenario</small>"]:::held
    n43["Test<br/><small>Environment</small>"]:::neutral
    n44["The small project, chosen<br/><small>Function</small>"]:::unknown
    n45["A project npm does not name<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["npm · SDLC"]
    n46["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n47["The next version<br/><small>Shipment</small>"]:::unknown
    n48["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n49["The npm workflow<br/><small>Artefact</small>"]:::unknown
    n50["On npm<br/><small>Shipment</small>"]:::unknown
    n51["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n52["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n53["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n54["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n55["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n56["What it states, published<br/><small>Obligation</small>"]:::neutral
    n57["The library of npm<br/><small>Artefact</small>"]:::unknown
    n58["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["npm · What it takes"]
    n59["Browser<br/><small>Environment</small>"]:::neutral
    n60["commands<br/><small>Package</small>"]:::neutral
    n61["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n62["documents<br/><small>Package</small>"]:::neutral
    n63["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n64["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n65["Local<br/><small>Environment</small>"]:::neutral
    n66["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n67["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n68["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph words["npm · Words"]
    n69["The language of the library's words<br/><small>Decision</small>"]:::neutral
  end
  n0 -->|Serves| n5
  n1 -->|Serves| n5
  n2 -->|Serves| n5
  n3 -->|Serves| n5
  n4 -->|Serves| n5
  n8 -->|Written in| n69
  n9 -->|Chooses| n12
  n9 -->|Chooses| n23
  n9 -->|Chooses| n19
  n9 -->|Chooses| n15
  n9 -->|Chooses| n13
  n9 -->|Serves| n5
  n11 -->|Serves| n5
  n11 -->|Applied by| n9
  n12 -->|Serves| n5
  n12 -->|Part of| n7
  n12 -->|Depends on| n18
  n12 -->|Depends on| n6
  n12 -->|Depends on| n8
  n13 -->|Serves| n5
  n13 -->|Implements| n6
  n13 -->|Depends on| n21
  n14 -->|Serves| n5
  n14 -->|Applied by| n21
  n14 -->|Applied by| n19
  n14 -->|Applied by| n22
  n15 -->|Serves| n5
  n15 -->|Implements| n18
  n15 -->|Depends on| n25
  n16 -->|Serves| n5
  n16 -->|Applied by| n23
  n16 -->|Applied by| n17
  n16 -->|Applied by| n18
  n19 -->|Implements| n17
  n19 -->|Depends on| n24
  n19 -->|Depends on| n20
  n19 -->|Depends on| n21
  n20 -->|Serves| n5
  n23 -->|Depends on| n17
  n23 -->|Depends on| n18
  n23 -->|Depends on| n24
  n23 -->|Depends on| n20
  n24 -->|Serves| n5
  n26 -->|Serves| n5
  n27 -->|Serves| n5
  n28 -->|Serves| n5
  n29 -->|In| n43
  n29 -->|Serves| n5
  n30 -->|Serves| n5
  n30 -->|Applied by| n36
  n30 -->|Applied by| n37
  n30 -->|Applied by| n29
  n30 -->|Applied by| n38
  n31 -->|Serves| n5
  n31 -->|Implements| n18
  n31 -->|Depends on| n40
  n32 -->|Verifies| n12
  n32 -->|In| n43
  n32 -->|Depends on| n12
  n32 -->|Depends on| n35
  n32 -->|Depends on| n40
  n32 -->|Depends on| n41
  n32 -->|Depends on| n24
  n32 -->|Depends on| n33
  n33 -->|Written in| n69
  n34 -->|Serves| n5
  n34 -->|Implements| n17
  n34 -->|Implements| n35
  n34 -->|Depends on| n24
  n36 -->|Chooses| n34
  n36 -->|Chooses| n31
  n36 -->|Chooses| n13
  n36 -->|In| n43
  n36 -->|Serves| n5
  n37 -->|Chooses| n23
  n37 -->|In| n43
  n37 -->|Serves| n5
  n38 -->|Chooses| n44
  n38 -->|In| n43
  n38 -->|Serves| n5
  n42 -->|Verifies| n23
  n42 -->|In| n43
  n42 -->|Depends on| n35
  n42 -->|Depends on| n40
  n42 -->|Depends on| n41
  n42 -->|Depends on| n24
  n42 -->|Depends on| n20
  n42 -->|Depends on| n33
  n44 -->|Serves| n5
  n44 -->|Depends on| n39
  n45 -->|Verifies| n12
  n45 -->|In| n43
  n45 -->|Decides for itself| n40
  n45 -->|Depends on| n12
  n45 -->|Depends on| n35
  n45 -->|Depends on| n33
  n46 -->|Serves| n5
  n46 -->|Applied by| n51
  n47 -->|Ships| n57
  n47 -->|Follows the policy| n58
  n49 -->|Runs elsewhere| n50
  n49 -->|Its writer's settings| n48
  n50 -->|Ships| n57
  n50 -->|Deployed by| n12
  n50 -->|Programs assembled for| n65
  n51 -->|In| n65
  n52 -->|Serves| n5
  n54 -->|Runs elsewhere| n47
  n54 -->|Its writer's settings| n53
  n55 -->|Ships| n54
  n55 -->|Ships| n49
  n56 -->|Serves| n5
  n58 -->|Its obligations| n52
  n58 -->|Its obligations| n56
  n60 -->|Serves| n5
  n61 -->|In| n65
  n62 -->|Serves| n5
  n63 -->|Serves| n5
  n63 -->|Applied by| n64
  n64 -->|In| n43
  n64 -->|Serves| n5
  n66 -->|In| n59
  n67 -->|Chooses| n12
  n67 -->|Chooses| n23
  n67 -->|Chooses| n19
  n67 -->|Chooses| n15
  n67 -->|Chooses| n13
  n67 -->|Takes| n9
  n67 -->|In| n65
  n68 -->|Serves| n5
  n68 -->|Applied by| n61
  n68 -->|Applied by| n66
  n68 -->|Applied by| n67
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n10,n22 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
