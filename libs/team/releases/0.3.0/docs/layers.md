# Layers

*The graph in force on 16 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph npm["Team · On npm"]
    n0["Our names on npm<br/><small>Decision</small>"]:::neutral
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
  end
  subgraph sdlc["Team · SDLC"]
    n11["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n12["The next version<br/><small>Shipment</small>"]:::unknown
    n13["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n14["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n15["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n16["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n17["What it states, published<br/><small>Obligation</small>"]:::neutral
    n18["The people of the repository<br/><small>Artefact</small>"]:::unknown
    n19["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Team · What it takes"]
    n20["Browser<br/><small>Environment</small>"]:::neutral
    n21["commands<br/><small>Package</small>"]:::neutral
    n22["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n23["documents<br/><small>Package</small>"]:::neutral
    n24["Local<br/><small>Environment</small>"]:::neutral
    n25["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n26["std<br/><small>Package</small>"]:::neutral
    n27["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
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
  n11 -->|Applied by| n13
  n12 -->|Ships| n18
  n12 -->|Follows the policy| n19
  n13 -->|In| n24
  n15 -->|Runs elsewhere| n12
  n15 -->|Its writer's settings| n14
  n16 -->|Ships| n15
  n17 -->|Serves| n8
  n19 -->|Its obligations| n17
  n21 -->|Serves| n8
  n22 -->|In| n24
  n23 -->|Serves| n8
  n25 -->|In| n20
  n26 -->|Serves| n8
  n27 -->|Serves| n8
  n27 -->|Applied by| n22
  n27 -->|Applied by| n25
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
