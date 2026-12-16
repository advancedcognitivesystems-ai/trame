# Layers

*The graph in force on 16 December 2026, ordered by distance to the goals.*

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
    n11["Version 0.3.0<br/><small>Release</small>"]:::neutral
  end
  subgraph sdlc["Geometry · SDLC"]
    n12["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n13["The next version<br/><small>Shipment</small>"]:::unknown
    n14["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n15["What it states, published<br/><small>Obligation</small>"]:::neutral
    n16["The library of geometry<br/><small>Artefact</small>"]:::unknown
    n17["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Geometry · What it takes"]
    n18["Browser<br/><small>Environment</small>"]:::neutral
    n19["commands<br/><small>Package</small>"]:::neutral
    n20["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n21["documents<br/><small>Package</small>"]:::neutral
    n22["Local<br/><small>Environment</small>"]:::neutral
    n23["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n24["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph vectors["Geometry · Vectors"]
    n25["The axes<br/><small>Decision</small>"]:::neutral
    n26["The tolerance<br/><small>Decision</small>"]:::neutral
    n27["Vectors<br/><small>Algebraic structure</small>"]:::held
    n28["A vector is three numbers<br/><small>Architecture decision</small>"]:::held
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
  n12 -->|Serves| n7
  n13 -->|Ships| n16
  n13 -->|Follows the policy| n17
  n14 -->|Serves| n7
  n15 -->|Serves| n7
  n17 -->|Its obligations| n12
  n17 -->|Its obligations| n14
  n17 -->|Its obligations| n15
  n19 -->|Serves| n7
  n20 -->|In| n22
  n21 -->|Serves| n7
  n23 -->|In| n18
  n24 -->|Serves| n7
  n24 -->|Applied by| n20
  n24 -->|Applied by| n23
  n27 -->|Serves| n7
  n27 -->|Depends on| n25
  n27 -->|Depends on| n26
  n27 -->|Depends on| n0
  n28 -->|Serves| n7
  n28 -->|Applied by| n27
  n28 -->|Applied by| n0
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
