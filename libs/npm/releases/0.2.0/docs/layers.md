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
  end
  subgraph scenarios["npm · Scenarios"]
    n28["The command, on a real graph<br/><small>Technical choice</small>"]:::held
    n29["How the scenarios run<br/><small>Architecture decision</small>"]:::unknown
    n30["Names, as the scenarios decide them<br/><small>Function</small>"]:::unknown
    n31["The newest version, published once<br/><small>Scenario</small>"]:::held
    n32["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n33["npm in memory<br/><small>Function</small>"]:::unknown
    n34["npm's command line, as a scenario keeps it.<br/><small>Port</small>"]:::neutral
    n35["npm, in memory<br/><small>Technical choice</small>"]:::unknown
    n36["npm's source, the one origin of the scenarios<br/><small>Technical choice</small>"]:::held
    n37["Played on the small project<br/><small>Technical choice</small>"]:::unknown
    n38["The small project<br/><small>Decision</small>"]:::neutral
    n39["The names of the scenarios<br/><small>Decision</small>"]:::neutral
    n40["What the scenarios use<br/><small>Decision</small>"]:::neutral
    n41["npm's source answers for the names<br/><small>Scenario</small>"]:::held
    n42["Test<br/><small>Environment</small>"]:::neutral
    n43["The small project, chosen<br/><small>Function</small>"]:::unknown
    n44["A project npm does not name<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["npm · SDLC"]
    n45["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n46["The next version<br/><small>Shipment</small>"]:::unknown
    n47["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n48["The npm workflow<br/><small>Artefact</small>"]:::held
    n49["On npm<br/><small>Shipment</small>"]:::unknown
    n50["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n51["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n52["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n53["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n54["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n55["What it states, published<br/><small>Obligation</small>"]:::neutral
    n56["The library of npm<br/><small>Artefact</small>"]:::unknown
    n57["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["npm · What it takes"]
    n58["Browser<br/><small>Environment</small>"]:::neutral
    n59["commands<br/><small>Package</small>"]:::neutral
    n60["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n61["documents<br/><small>Package</small>"]:::neutral
    n62["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n63["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n64["Local<br/><small>Environment</small>"]:::neutral
    n65["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n66["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n67["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph words["npm · Words"]
    n68["The language of the library's words<br/><small>Decision</small>"]:::neutral
  end
  n0 -->|Serves| n5
  n1 -->|Serves| n5
  n2 -->|Serves| n5
  n3 -->|Serves| n5
  n4 -->|Serves| n5
  n8 -->|Written in| n68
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
  n28 -->|In| n42
  n28 -->|Serves| n5
  n29 -->|Serves| n5
  n29 -->|Applied by| n35
  n29 -->|Applied by| n36
  n29 -->|Applied by| n28
  n29 -->|Applied by| n37
  n30 -->|Serves| n5
  n30 -->|Implements| n18
  n30 -->|Depends on| n39
  n31 -->|Verifies| n12
  n31 -->|In| n42
  n31 -->|Depends on| n12
  n31 -->|Depends on| n34
  n31 -->|Depends on| n39
  n31 -->|Depends on| n40
  n31 -->|Depends on| n24
  n31 -->|Depends on| n32
  n32 -->|Written in| n68
  n33 -->|Serves| n5
  n33 -->|Implements| n17
  n33 -->|Implements| n34
  n33 -->|Depends on| n24
  n35 -->|Chooses| n33
  n35 -->|Chooses| n30
  n35 -->|Chooses| n13
  n35 -->|In| n42
  n35 -->|Serves| n5
  n36 -->|Chooses| n23
  n36 -->|In| n42
  n36 -->|Serves| n5
  n37 -->|Chooses| n43
  n37 -->|In| n42
  n37 -->|Serves| n5
  n41 -->|Verifies| n23
  n41 -->|In| n42
  n41 -->|Depends on| n34
  n41 -->|Depends on| n39
  n41 -->|Depends on| n40
  n41 -->|Depends on| n24
  n41 -->|Depends on| n20
  n41 -->|Depends on| n32
  n43 -->|Serves| n5
  n43 -->|Depends on| n38
  n44 -->|Verifies| n12
  n44 -->|In| n42
  n44 -->|Decides for itself| n39
  n44 -->|Depends on| n12
  n44 -->|Depends on| n34
  n44 -->|Depends on| n32
  n45 -->|Serves| n5
  n45 -->|Applied by| n50
  n46 -->|Ships| n56
  n46 -->|Follows the policy| n57
  n48 -->|Runs elsewhere| n49
  n48 -->|Its writer's settings| n47
  n49 -->|Ships| n56
  n49 -->|Deployed by| n12
  n49 -->|Programs assembled for| n64
  n50 -->|In| n64
  n51 -->|Serves| n5
  n53 -->|Runs elsewhere| n46
  n53 -->|Its writer's settings| n52
  n54 -->|Ships| n53
  n54 -->|Ships| n48
  n55 -->|Serves| n5
  n57 -->|Its obligations| n51
  n57 -->|Its obligations| n55
  n59 -->|Serves| n5
  n60 -->|In| n64
  n61 -->|Serves| n5
  n62 -->|Serves| n5
  n62 -->|Applied by| n63
  n63 -->|In| n42
  n63 -->|Serves| n5
  n65 -->|In| n58
  n66 -->|Chooses| n12
  n66 -->|Chooses| n23
  n66 -->|Chooses| n19
  n66 -->|Chooses| n15
  n66 -->|Chooses| n13
  n66 -->|Takes| n9
  n66 -->|In| n64
  n67 -->|Serves| n5
  n67 -->|Applied by| n60
  n67 -->|Applied by| n65
  n67 -->|Applied by| n66
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n10,n22 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
