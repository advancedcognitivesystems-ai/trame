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
  subgraph scenarios["npm · Scenarios"]
    n18["The command, on a real graph<br/><small>Technical choice</small>"]:::held
    n19["How the scenarios run<br/><small>Architecture decision</small>"]:::unknown
    n20["Names, as the scenarios decide them<br/><small>Function</small>"]:::unknown
    n21["The newest version, published once<br/><small>Scenario</small>"]:::held
    n22["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n23["npm in memory<br/><small>Function</small>"]:::unknown
    n24["npm's command line, as a scenario keeps it.<br/><small>Port</small>"]:::neutral
    n25["npm, in memory<br/><small>Technical choice</small>"]:::unknown
    n26["npm's source, the one origin of the scenarios<br/><small>Technical choice</small>"]:::held
    n27["Played on the small project<br/><small>Technical choice</small>"]:::unknown
    n28["The small project<br/><small>Decision</small>"]:::neutral
    n29["The names of the scenarios<br/><small>Decision</small>"]:::neutral
    n30["What the scenarios use<br/><small>Decision</small>"]:::neutral
    n31["npm's source answers for the project's names<br/><small>Scenario</small>"]:::held
    n32["Test<br/><small>Environment</small>"]:::neutral
    n33["The small project, chosen<br/><small>Function</small>"]:::unknown
    n34["A project npm does not name<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["npm · SDLC"]
    n35["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n36["The next version<br/><small>Shipment</small>"]:::unknown
    n37["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n38["The npm workflow<br/><small>Artefact</small>"]:::unknown
    n39["On npm<br/><small>Shipment</small>"]:::unknown
    n40["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n41["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n42["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n43["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n44["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n45["What it states, published<br/><small>Obligation</small>"]:::neutral
    n46["The library of npm<br/><small>Artefact</small>"]:::unknown
    n47["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["npm · What it takes"]
    n48["Browser<br/><small>Environment</small>"]:::neutral
    n49["commands<br/><small>Package</small>"]:::neutral
    n50["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n51["documents<br/><small>Package</small>"]:::neutral
    n52["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n53["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n54["Local<br/><small>Environment</small>"]:::neutral
    n55["The company's names on npm, chosen<br/><small>Technical choice</small>"]:::unknown
    n56["Our names on npm, here<br/><small>Function</small>"]:::unknown
    n57["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n58["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::held
    n59["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph words["npm · Words"]
    n60["The language of the library's words<br/><small>Decision</small>"]:::neutral
  end
  n0 -->|Serves| n5
  n1 -->|Serves| n5
  n2 -->|Serves| n5
  n3 -->|Serves| n5
  n4 -->|Serves| n5
  n7 -->|Written in| n60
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
  n18 -->|In| n32
  n18 -->|Serves| n5
  n19 -->|Serves| n5
  n19 -->|Applied by| n25
  n19 -->|Applied by| n26
  n19 -->|Applied by| n18
  n19 -->|Applied by| n27
  n20 -->|Serves| n5
  n20 -->|Implements| n13
  n20 -->|Depends on| n29
  n21 -->|Verifies| n10
  n21 -->|In| n32
  n21 -->|Depends on| n10
  n21 -->|Depends on| n24
  n21 -->|Depends on| n29
  n21 -->|Depends on| n30
  n21 -->|Depends on| n17
  n21 -->|Depends on| n22
  n22 -->|Written in| n60
  n23 -->|Serves| n5
  n23 -->|Implements| n12
  n23 -->|Implements| n24
  n23 -->|Depends on| n17
  n25 -->|Chooses| n23
  n25 -->|Chooses| n20
  n25 -->|In| n32
  n25 -->|Serves| n5
  n26 -->|Chooses| n16
  n26 -->|In| n32
  n26 -->|Serves| n5
  n27 -->|Chooses| n33
  n27 -->|In| n32
  n27 -->|Serves| n5
  n31 -->|Verifies| n16
  n31 -->|In| n32
  n31 -->|Depends on| n24
  n31 -->|Depends on| n29
  n31 -->|Depends on| n30
  n31 -->|Depends on| n17
  n31 -->|Depends on| n22
  n33 -->|Serves| n5
  n33 -->|Depends on| n28
  n34 -->|Verifies| n10
  n34 -->|In| n32
  n34 -->|Decides for itself| n29
  n34 -->|Depends on| n10
  n34 -->|Depends on| n24
  n34 -->|Depends on| n22
  n35 -->|Serves| n5
  n35 -->|Applied by| n40
  n36 -->|Ships| n46
  n36 -->|Follows the policy| n47
  n38 -->|Runs elsewhere| n39
  n38 -->|Its writer's settings| n37
  n39 -->|Ships| n46
  n39 -->|Deployed by| n10
  n39 -->|Programs assembled for| n54
  n39 -->|Follows the policy| n47
  n40 -->|In| n54
  n41 -->|Serves| n5
  n43 -->|Runs elsewhere| n36
  n43 -->|Its writer's settings| n42
  n44 -->|Ships| n43
  n44 -->|Ships| n38
  n45 -->|Serves| n5
  n47 -->|Its obligations| n41
  n47 -->|Its obligations| n45
  n49 -->|Serves| n5
  n50 -->|In| n54
  n51 -->|Serves| n5
  n52 -->|Serves| n5
  n52 -->|Applied by| n53
  n53 -->|In| n32
  n53 -->|Serves| n5
  n55 -->|Chooses| n56
  n55 -->|In| n54
  n56 -->|Serves| n5
  n56 -->|Implements| n13
  n57 -->|In| n48
  n58 -->|Chooses| n10
  n58 -->|Chooses| n16
  n58 -->|Chooses| n14
  n58 -->|Takes| n8
  n58 -->|In| n54
  n59 -->|Serves| n5
  n59 -->|Applied by| n50
  n59 -->|Applied by| n57
  n59 -->|Applied by| n55
  n59 -->|Applied by| n58
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
