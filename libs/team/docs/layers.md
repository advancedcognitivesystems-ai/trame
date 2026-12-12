# Layers

*The graph in force on 12 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph packages["Team · Packages"]
    n0["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n1["The judgment<br/><small>Package</small>"]:::neutral
    n2["Trame<br/><small>Package</small>"]:::neutral
  end
  subgraph people["Team · People"]
    n3["Claude<br/><small>Actor</small>"]:::neutral
    n4["ghalaax<br/><small>Actor</small>"]:::neutral
    n5["The runner of GitHub Actions<br/><small>Actor</small>"]:::neutral
    n6["Trame's team<br/><small>Actor</small>"]:::neutral
  end
  subgraph product["Team · Product"]
    n7["Who acts is declared once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Team · Releases"]
    n8["Version 0.1.0<br/><small>Release</small>"]:::neutral
  end
  subgraph sdlc["Team · SDLC"]
    n9["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n10["The next version<br/><small>Shipment</small>"]:::unknown
    n11["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n12["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n13["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n14["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n15["What it states, published<br/><small>Obligation</small>"]:::neutral
    n16["The people of the repository<br/><small>Artefact</small>"]:::unknown
    n17["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Team · What it takes"]
    n18["Browser<br/><small>Environment</small>"]:::neutral
    n19["commands<br/><small>Package</small>"]:::neutral
    n20["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n21["documents<br/><small>Package</small>"]:::neutral
    n22["Local<br/><small>Environment</small>"]:::neutral
    n23["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n24["std<br/><small>Package</small>"]:::neutral
    n25["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  n0 -->|Serves| n7
  n1 -->|Serves| n7
  n2 -->|Serves| n7
  n3 -->|Serves| n7
  n4 -->|Serves| n7
  n5 -->|Serves| n7
  n6 -->|Members| n4
  n6 -->|Members| n3
  n6 -->|Serves| n7
  n8 -->|Serves| n7
  n9 -->|Serves| n7
  n9 -->|Applied by| n11
  n10 -->|Ships| n16
  n10 -->|Follows the policy| n17
  n11 -->|In| n22
  n13 -->|Runs elsewhere| n10
  n13 -->|Its writer's settings| n12
  n14 -->|Ships| n13
  n15 -->|Serves| n7
  n17 -->|Its obligations| n15
  n19 -->|Serves| n7
  n20 -->|In| n22
  n21 -->|Serves| n7
  n23 -->|In| n18
  n24 -->|Serves| n7
  n25 -->|Serves| n7
  n25 -->|Applied by| n20
  n25 -->|Applied by| n23
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
