# Layers

*The graph in force on 16 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph machine["Machine · Questions"]
    n0["Git, installed<br/><small>Implementation</small>"]:::neutral
    n1["The language the questions speak in.<br/><small>Decision</small>"]:::neutral
    n2["What the questions say<br/><small>Message catalog</small>"]:::neutral
    n3["Node's platforms<br/><small>Standard</small>"]:::neutral
    n4["Node, recent enough<br/><small>Implementation</small>"]:::neutral
    n5["The system, one the project runs on<br/><small>Implementation</small>"]:::neutral
    n6["What the machine runs<br/><small>Port</small>"]:::neutral
  end
  subgraph packages["Machine · Packages"]
    n7["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n8["The judgment<br/><small>Package</small>"]:::neutral
    n9["Trame<br/><small>Package</small>"]:::neutral
    n10["The people of the repository<br/><small>Package</small>"]:::neutral
    n11["std<br/><small>Package</small>"]:::neutral
  end
  subgraph product["Machine · Product"]
    n12["The machine is asked once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Machine · Releases"]
    n13["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n14["Version 0.1.1<br/><small>Release</small>"]:::neutral
    n15["Version 0.2.0<br/><small>Release</small>"]:::neutral
  end
  subgraph sdlc["Machine · SDLC"]
    n16["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n17["The next version<br/><small>Shipment</small>"]:::held
    n18["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n19["The npm workflow<br/><small>Artefact</small>"]:::unknown
    n20["On npm<br/><small>Shipment</small>"]:::held
    n21["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n22["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n23["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n24["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n25["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n26["What it states, published<br/><small>Obligation</small>"]:::neutral
    n27["The questions of the machine<br/><small>Artefact</small>"]:::held
    n28["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Machine · What it takes"]
    n29["Browser<br/><small>Environment</small>"]:::neutral
    n30["commands<br/><small>Package</small>"]:::neutral
    n31["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n32["documents<br/><small>Package</small>"]:::neutral
    n33["Local<br/><small>Environment</small>"]:::neutral
    n34["The company's names on npm, chosen<br/><small>Technical choice</small>"]:::unknown
    n35["Our names on npm, here<br/><small>Function</small>"]:::unknown
    n36["npm<br/><small>Package</small>"]:::neutral
    n37["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n38["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::held
    n39["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  n0 -->|Depends on| n2
  n2 -->|Written in| n1
  n3 -->|Serves| n12
  n4 -->|Depends on| n6
  n4 -->|Depends on| n2
  n5 -->|Depends on| n6
  n5 -->|Depends on| n2
  n7 -->|Serves| n12
  n8 -->|Serves| n12
  n9 -->|Serves| n12
  n10 -->|Serves| n12
  n11 -->|Serves| n12
  n13 -->|Serves| n12
  n14 -->|Serves| n12
  n15 -->|Serves| n12
  n16 -->|Serves| n12
  n16 -->|Applied by| n21
  n17 -->|Ships| n27
  n17 -->|Follows the policy| n28
  n19 -->|Runs elsewhere| n20
  n19 -->|Its writer's settings| n18
  n20 -->|Ships| n27
  n20 -->|Programs assembled for| n33
  n21 -->|In| n33
  n22 -->|Serves| n12
  n24 -->|Runs elsewhere| n17
  n24 -->|Its writer's settings| n23
  n25 -->|Ships| n24
  n25 -->|Ships| n19
  n26 -->|Serves| n12
  n28 -->|Its obligations| n22
  n28 -->|Its obligations| n26
  n30 -->|Serves| n12
  n31 -->|In| n33
  n32 -->|Serves| n12
  n34 -->|Chooses| n35
  n34 -->|In| n33
  n35 -->|Serves| n12
  n36 -->|Serves| n12
  n37 -->|In| n29
  n38 -->|In| n33
  n39 -->|Serves| n12
  n39 -->|Applied by| n31
  n39 -->|Applied by| n37
  n39 -->|Applied by| n34
  n39 -->|Applied by| n38
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
