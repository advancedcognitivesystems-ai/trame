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
    n6["The library's commands<br/><small>Component</small>"]:::neutral
    n7["What the publication says<br/><small>Message catalog</small>"]:::neutral
    n8["Published on npm, from a machine<br/><small>Technical choice</small>"]:::neutral
    n9["Published from a machine, taken whole<br/><small>Architecture decision</small>"]:::neutral
    n10["Published on npm<br/><small>Entry point</small>"]:::held
  end
  subgraph registry["npm · The registry"]
    n11["npm, a source among the others<br/><small>Architecture decision</small>"]:::held
    n12["npm's command line<br/><small>Port</small>"]:::neutral
    n13["The names on npm<br/><small>Port</small>"]:::neutral
    n14["npm on the machine<br/><small>Implementation</small>"]:::neutral
    n15["Where npm's versions go<br/><small>Decision</small>"]:::neutral
    n16["Packages from npm<br/><small>Implementation</small>"]:::held
    n17["npm's command line and manifest<br/><small>Standard</small>"]:::neutral
  end
  subgraph releases["npm · Releases"]
    n18["Version 0.1.0<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["npm · Scenarios"]
    n19["The command, on a real graph<br/><small>Technical choice</small>"]:::held
    n20["How the scenarios run<br/><small>Architecture decision</small>"]:::unknown
    n21["Names, as the scenarios decide them<br/><small>Function</small>"]:::unknown
    n22["The newest version, published once<br/><small>Scenario</small>"]:::held
    n23["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n24["npm in memory<br/><small>Function</small>"]:::unknown
    n25["npm's command line, as a scenario keeps it.<br/><small>Port</small>"]:::neutral
    n26["npm, in memory<br/><small>Technical choice</small>"]:::unknown
    n27["npm's source, the one origin of the scenarios<br/><small>Technical choice</small>"]:::held
    n28["Played on the small project<br/><small>Technical choice</small>"]:::unknown
    n29["The small project<br/><small>Decision</small>"]:::neutral
    n30["The names of the scenarios<br/><small>Decision</small>"]:::neutral
    n31["What the scenarios use<br/><small>Decision</small>"]:::neutral
    n32["npm's source answers for the project's names<br/><small>Scenario</small>"]:::held
    n33["Test<br/><small>Environment</small>"]:::neutral
    n34["The small project, chosen<br/><small>Function</small>"]:::unknown
    n35["A project npm does not name<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["npm · SDLC"]
    n36["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n37["The next version<br/><small>Shipment</small>"]:::unknown
    n38["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n39["The npm workflow<br/><small>Artefact</small>"]:::held
    n40["On npm<br/><small>Shipment</small>"]:::unknown
    n41["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n42["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n43["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n44["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n45["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n46["What it states, published<br/><small>Obligation</small>"]:::neutral
    n47["The library of npm<br/><small>Artefact</small>"]:::unknown
    n48["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["npm · What it takes"]
    n49["Browser<br/><small>Environment</small>"]:::neutral
    n50["commands<br/><small>Package</small>"]:::neutral
    n51["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n52["documents<br/><small>Package</small>"]:::neutral
    n53["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n54["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n55["Local<br/><small>Environment</small>"]:::neutral
    n56["The company's names on npm, chosen<br/><small>Technical choice</small>"]:::unknown
    n57["Our names on npm, here<br/><small>Function</small>"]:::unknown
    n58["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n59["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::held
    n60["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph words["npm · Words"]
    n61["The language of the library's words<br/><small>Decision</small>"]:::neutral
  end
  n0 -->|Serves| n5
  n1 -->|Serves| n5
  n2 -->|Serves| n5
  n3 -->|Serves| n5
  n4 -->|Serves| n5
  n7 -->|Written in| n61
  n8 -->|Chooses| n10
  n8 -->|Chooses| n16
  n8 -->|Chooses| n14
  n8 -->|Serves| n5
  n9 -->|Serves| n5
  n9 -->|Applied by| n8
  n10 -->|Serves| n5
  n10 -->|Part of| n6
  n10 -->|Depends on| n13
  n10 -->|Depends on| n7
  n11 -->|Serves| n5
  n11 -->|Applied by| n16
  n11 -->|Applied by| n12
  n11 -->|Applied by| n13
  n14 -->|Implements| n12
  n14 -->|Depends on| n17
  n14 -->|Depends on| n15
  n16 -->|Depends on| n12
  n16 -->|Depends on| n13
  n16 -->|Depends on| n15
  n16 -->|Depends on| n17
  n17 -->|Serves| n5
  n18 -->|Serves| n5
  n19 -->|In| n33
  n19 -->|Serves| n5
  n20 -->|Serves| n5
  n20 -->|Applied by| n26
  n20 -->|Applied by| n27
  n20 -->|Applied by| n19
  n20 -->|Applied by| n28
  n21 -->|Serves| n5
  n21 -->|Implements| n13
  n21 -->|Depends on| n30
  n22 -->|Verifies| n10
  n22 -->|In| n33
  n22 -->|Depends on| n10
  n22 -->|Depends on| n25
  n22 -->|Depends on| n30
  n22 -->|Depends on| n31
  n22 -->|Depends on| n17
  n22 -->|Depends on| n23
  n23 -->|Written in| n61
  n24 -->|Serves| n5
  n24 -->|Implements| n12
  n24 -->|Implements| n25
  n24 -->|Depends on| n17
  n26 -->|Chooses| n24
  n26 -->|Chooses| n21
  n26 -->|In| n33
  n26 -->|Serves| n5
  n27 -->|Chooses| n16
  n27 -->|In| n33
  n27 -->|Serves| n5
  n28 -->|Chooses| n34
  n28 -->|In| n33
  n28 -->|Serves| n5
  n32 -->|Verifies| n16
  n32 -->|In| n33
  n32 -->|Depends on| n25
  n32 -->|Depends on| n30
  n32 -->|Depends on| n31
  n32 -->|Depends on| n17
  n32 -->|Depends on| n23
  n34 -->|Serves| n5
  n34 -->|Depends on| n29
  n35 -->|Verifies| n10
  n35 -->|In| n33
  n35 -->|Decides for itself| n30
  n35 -->|Depends on| n10
  n35 -->|Depends on| n25
  n35 -->|Depends on| n23
  n36 -->|Serves| n5
  n36 -->|Applied by| n41
  n37 -->|Ships| n47
  n37 -->|Follows the policy| n48
  n39 -->|Runs elsewhere| n40
  n39 -->|Its writer's settings| n38
  n40 -->|Ships| n47
  n40 -->|Deployed by| n10
  n40 -->|Programs assembled for| n55
  n41 -->|In| n55
  n42 -->|Serves| n5
  n44 -->|Runs elsewhere| n37
  n44 -->|Its writer's settings| n43
  n45 -->|Ships| n44
  n45 -->|Ships| n39
  n46 -->|Serves| n5
  n48 -->|Its obligations| n42
  n48 -->|Its obligations| n46
  n50 -->|Serves| n5
  n51 -->|In| n55
  n52 -->|Serves| n5
  n53 -->|Serves| n5
  n53 -->|Applied by| n54
  n54 -->|In| n33
  n54 -->|Serves| n5
  n56 -->|Chooses| n57
  n56 -->|In| n55
  n57 -->|Serves| n5
  n57 -->|Implements| n13
  n58 -->|In| n49
  n59 -->|Chooses| n10
  n59 -->|Chooses| n16
  n59 -->|Chooses| n14
  n59 -->|Takes| n8
  n59 -->|In| n55
  n60 -->|Serves| n5
  n60 -->|Applied by| n51
  n60 -->|Applied by| n58
  n60 -->|Applied by| n56
  n60 -->|Applied by| n59
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
