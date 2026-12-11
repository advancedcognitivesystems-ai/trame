# Layers

*The graph in force on 11 December 2026, ordered by distance to the goals.*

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
  end
  subgraph sdlc["Machine · SDLC"]
    n15["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n16["The next version<br/><small>Shipment</small>"]:::unknown
    n17["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n18["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n19["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n20["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n21["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n22["The questions of the machine<br/><small>Artefact</small>"]:::unknown
    n23["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Machine · What it takes"]
    n24["Browser<br/><small>Environment</small>"]:::neutral
    n25["commands<br/><small>Package</small>"]:::neutral
    n26["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n27["documents<br/><small>Package</small>"]:::neutral
    n28["Local<br/><small>Environment</small>"]:::neutral
    n29["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n30["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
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
  n15 -->|Applied by| n17
  n16 -->|Ships| n22
  n16 -->|Follows the policy| n23
  n17 -->|In| n28
  n18 -->|Serves| n12
  n20 -->|Runs elsewhere| n16
  n20 -->|Its writer's settings| n19
  n21 -->|Ships| n20
  n23 -->|Its obligations| n18
  n25 -->|Serves| n12
  n26 -->|In| n28
  n27 -->|Serves| n12
  n29 -->|In| n24
  n30 -->|Serves| n12
  n30 -->|Applied by| n26
  n30 -->|Applied by| n29
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
