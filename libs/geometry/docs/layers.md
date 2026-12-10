# Layers

*The graph in force on 10 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph angles["Geometry · Angles"]
    n0["Angle<br/><small>Quantity</small>"]:::neutral
    n1["How an angle is written in each of its units.<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Geometry · Packages"]
    n2["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n3["The judgment<br/><small>Package</small>"]:::neutral
    n4["Trame<br/><small>Package</small>"]:::neutral
    n5["The people of the repository<br/><small>Package</small>"]:::neutral
    n6["The standard library<br/><small>Package</small>"]:::neutral
  end
  subgraph product["Geometry · Product"]
    n7["Geometry written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Geometry · Releases"]
    n8["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n9["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n10["Version 0.2.1<br/><small>Release</small>"]:::neutral
  end
  subgraph sdlc["Geometry · SDLC"]
    n11["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n12["The next version<br/><small>Shipment</small>"]:::unknown
    n13["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n14["The library of geometry<br/><small>Artefact</small>"]:::unknown
    n15["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Geometry · What it takes"]
    n16["Browser<br/><small>Environment</small>"]:::neutral
    n17["commands<br/><small>Package</small>"]:::neutral
    n18["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n19["documents<br/><small>Package</small>"]:::neutral
    n20["Local<br/><small>Environment</small>"]:::neutral
    n21["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n22["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph vectors["Geometry · Vectors"]
    n23["The axes<br/><small>Decision</small>"]:::neutral
    n24["The tolerance<br/><small>Decision</small>"]:::neutral
    n25["Vectors<br/><small>Algebraic structure</small>"]:::held
    n26["A vector is three numbers<br/><small>Architecture decision</small>"]:::held
  end
  n0 -->|Written with| n1
  n0 -->|Serves| n7
  n2 -->|Serves| n7
  n3 -->|Serves| n7
  n4 -->|Serves| n7
  n5 -->|Serves| n7
  n6 -->|Serves| n7
  n8 -->|Serves| n7
  n9 -->|Serves| n7
  n10 -->|Serves| n7
  n11 -->|Serves| n7
  n12 -->|Ships| n14
  n12 -->|Follows the policy| n15
  n13 -->|Serves| n7
  n15 -->|Its obligations| n11
  n15 -->|Its obligations| n13
  n17 -->|Serves| n7
  n18 -->|In| n20
  n19 -->|Serves| n7
  n21 -->|In| n16
  n22 -->|Serves| n7
  n22 -->|Applied by| n18
  n22 -->|Applied by| n21
  n25 -->|Serves| n7
  n25 -->|Depends on| n23
  n25 -->|Depends on| n24
  n25 -->|Depends on| n0
  n26 -->|Serves| n7
  n26 -->|Applied by| n25
  n26 -->|Applied by| n0
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
