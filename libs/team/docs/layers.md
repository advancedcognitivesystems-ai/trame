# Layers

*The graph in force on 16 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph npm["Team · On npm"]
    n0["Trame's names, published with libs/npm<br/><small>Repeal</small>"]:::neutral
  end
  subgraph packages["Team · Packages"]
    n1["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n2["The judgment<br/><small>Package</small>"]:::neutral
    n3["Trame<br/><small>Package</small>"]:::neutral
  end
  subgraph people["Team · People"]
    n4["Claude<br/><small>Actor</small>"]:::neutral
    n5["ghalaax<br/><small>Actor</small>"]:::neutral
    n6["The runner of GitHub Actions<br/><small>Actor</small>"]:::neutral
    n7["Trame's team<br/><small>Actor</small>"]:::neutral
  end
  subgraph product["Team · Product"]
    n8["Who acts is declared once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Team · Releases"]
    n9["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n10["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n11["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n12["Version 0.4.0<br/><small>Release</small>"]:::neutral
  end
  subgraph sdlc["Team · SDLC"]
    n13["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n14["The next version<br/><small>Shipment</small>"]:::unknown
    n15["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n16["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n17["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n18["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n19["What it states, published<br/><small>Obligation</small>"]:::neutral
    n20["The people of the repository<br/><small>Artefact</small>"]:::unknown
    n21["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Team · What it takes"]
    n22["Browser<br/><small>Environment</small>"]:::neutral
    n23["commands<br/><small>Package</small>"]:::neutral
    n24["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n25["documents<br/><small>Package</small>"]:::neutral
    n26["Local<br/><small>Environment</small>"]:::neutral
    n27["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n28["std<br/><small>Package</small>"]:::neutral
    n29["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  n1 -->|Serves| n8
  n2 -->|Serves| n8
  n3 -->|Serves| n8
  n4 -->|Serves| n8
  n5 -->|Serves| n8
  n6 -->|Serves| n8
  n7 -->|Members| n5
  n7 -->|Members| n4
  n7 -->|Serves| n8
  n9 -->|Serves| n8
  n10 -->|Serves| n8
  n11 -->|Serves| n8
  n12 -->|Serves| n8
  n13 -->|Serves| n8
  n13 -->|Applied by| n15
  n14 -->|Ships| n20
  n14 -->|Follows the policy| n21
  n15 -->|In| n26
  n17 -->|Runs elsewhere| n14
  n17 -->|Its writer's settings| n16
  n18 -->|Ships| n17
  n19 -->|Serves| n8
  n21 -->|Its obligations| n19
  n23 -->|Serves| n8
  n24 -->|In| n26
  n25 -->|Serves| n8
  n27 -->|In| n22
  n28 -->|Serves| n8
  n29 -->|Serves| n8
  n29 -->|Applied by| n24
  n29 -->|Applied by| n27
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n0 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
