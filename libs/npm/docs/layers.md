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
    n19["Version 0.1.1<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["npm · Scenarios"]
    n20["The command, on a real graph<br/><small>Technical choice</small>"]:::held
    n21["How the scenarios run<br/><small>Architecture decision</small>"]:::unknown
    n22["Names, as the scenarios decide them<br/><small>Function</small>"]:::unknown
    n23["The newest version, published once<br/><small>Scenario</small>"]:::held
    n24["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n25["npm in memory<br/><small>Function</small>"]:::unknown
    n26["npm's command line, as a scenario keeps it.<br/><small>Port</small>"]:::neutral
    n27["npm, in memory<br/><small>Technical choice</small>"]:::unknown
    n28["npm's source, the one origin of the scenarios<br/><small>Technical choice</small>"]:::held
    n29["Played on the small project<br/><small>Technical choice</small>"]:::unknown
    n30["The small project<br/><small>Decision</small>"]:::neutral
    n31["The names of the scenarios<br/><small>Decision</small>"]:::neutral
    n32["What the scenarios use<br/><small>Decision</small>"]:::neutral
    n33["npm's source answers for the project's names<br/><small>Scenario</small>"]:::held
    n34["Test<br/><small>Environment</small>"]:::neutral
    n35["The small project, chosen<br/><small>Function</small>"]:::unknown
    n36["A project npm does not name<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["npm · SDLC"]
    n37["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n38["The next version<br/><small>Shipment</small>"]:::held
    n39["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n40["The npm workflow<br/><small>Artefact</small>"]:::held
    n41["On npm<br/><small>Shipment</small>"]:::held
    n42["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n43["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n44["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n45["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n46["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n47["What it states, published<br/><small>Obligation</small>"]:::neutral
    n48["The library of npm<br/><small>Artefact</small>"]:::held
    n49["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["npm · What it takes"]
    n50["Browser<br/><small>Environment</small>"]:::neutral
    n51["commands<br/><small>Package</small>"]:::neutral
    n52["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n53["documents<br/><small>Package</small>"]:::neutral
    n54["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n55["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n56["Local<br/><small>Environment</small>"]:::neutral
    n57["The company's names on npm, chosen<br/><small>Technical choice</small>"]:::unknown
    n58["Our names on npm, here<br/><small>Function</small>"]:::unknown
    n59["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n60["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::held
    n61["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph words["npm · Words"]
    n62["The language of the library's words<br/><small>Decision</small>"]:::neutral
  end
  n0 -->|Serves| n5
  n1 -->|Serves| n5
  n2 -->|Serves| n5
  n3 -->|Serves| n5
  n4 -->|Serves| n5
  n7 -->|Written in| n62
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
  n19 -->|Serves| n5
  n20 -->|In| n34
  n20 -->|Serves| n5
  n21 -->|Serves| n5
  n21 -->|Applied by| n27
  n21 -->|Applied by| n28
  n21 -->|Applied by| n20
  n21 -->|Applied by| n29
  n22 -->|Serves| n5
  n22 -->|Implements| n13
  n22 -->|Depends on| n31
  n23 -->|Verifies| n10
  n23 -->|In| n34
  n23 -->|Depends on| n10
  n23 -->|Depends on| n26
  n23 -->|Depends on| n31
  n23 -->|Depends on| n32
  n23 -->|Depends on| n17
  n23 -->|Depends on| n24
  n24 -->|Written in| n62
  n25 -->|Serves| n5
  n25 -->|Implements| n12
  n25 -->|Implements| n26
  n25 -->|Depends on| n17
  n27 -->|Chooses| n25
  n27 -->|Chooses| n22
  n27 -->|In| n34
  n27 -->|Serves| n5
  n28 -->|Chooses| n16
  n28 -->|In| n34
  n28 -->|Serves| n5
  n29 -->|Chooses| n35
  n29 -->|In| n34
  n29 -->|Serves| n5
  n33 -->|Verifies| n16
  n33 -->|In| n34
  n33 -->|Depends on| n26
  n33 -->|Depends on| n31
  n33 -->|Depends on| n32
  n33 -->|Depends on| n17
  n33 -->|Depends on| n24
  n35 -->|Serves| n5
  n35 -->|Depends on| n30
  n36 -->|Verifies| n10
  n36 -->|In| n34
  n36 -->|Decides for itself| n31
  n36 -->|Depends on| n10
  n36 -->|Depends on| n26
  n36 -->|Depends on| n24
  n37 -->|Serves| n5
  n37 -->|Applied by| n42
  n38 -->|Ships| n48
  n38 -->|Follows the policy| n49
  n40 -->|Runs elsewhere| n41
  n40 -->|Its writer's settings| n39
  n41 -->|Ships| n48
  n41 -->|Deployed by| n10
  n41 -->|Programs assembled for| n56
  n42 -->|In| n56
  n43 -->|Serves| n5
  n45 -->|Runs elsewhere| n38
  n45 -->|Its writer's settings| n44
  n46 -->|Ships| n45
  n46 -->|Ships| n40
  n47 -->|Serves| n5
  n49 -->|Its obligations| n43
  n49 -->|Its obligations| n47
  n51 -->|Serves| n5
  n52 -->|In| n56
  n53 -->|Serves| n5
  n54 -->|Serves| n5
  n54 -->|Applied by| n55
  n55 -->|In| n34
  n55 -->|Serves| n5
  n57 -->|Chooses| n58
  n57 -->|In| n56
  n58 -->|Serves| n5
  n58 -->|Implements| n13
  n59 -->|In| n50
  n60 -->|Chooses| n10
  n60 -->|Chooses| n16
  n60 -->|Chooses| n14
  n60 -->|Takes| n8
  n60 -->|In| n56
  n61 -->|Serves| n5
  n61 -->|Applied by| n52
  n61 -->|Applied by| n59
  n61 -->|Applied by| n57
  n61 -->|Applied by| n60
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
