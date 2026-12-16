# Layers

*The graph in force on 16 December 2026, ordered by distance to the goals.*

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
    n9["Version 0.2.0<br/><small>Release</small>"]:::neutral
  end
  subgraph sdlc["Team · SDLC"]
    n10["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n11["The next version<br/><small>Shipment</small>"]:::held
    n12["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n13["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n14["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n15["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n16["What it states, published<br/><small>Obligation</small>"]:::neutral
    n17["The people of the repository<br/><small>Artefact</small>"]:::held
    n18["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Team · What it takes"]
    n19["Browser<br/><small>Environment</small>"]:::neutral
    n20["commands<br/><small>Package</small>"]:::neutral
    n21["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n22["documents<br/><small>Package</small>"]:::neutral
    n23["Local<br/><small>Environment</small>"]:::neutral
    n24["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n25["std<br/><small>Package</small>"]:::neutral
    n26["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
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
  n10 -->|Serves| n7
  n10 -->|Applied by| n12
  n11 -->|Ships| n17
  n11 -->|Follows the policy| n18
  n12 -->|In| n23
  n14 -->|Runs elsewhere| n11
  n14 -->|Its writer's settings| n13
  n15 -->|Ships| n14
  n16 -->|Serves| n7
  n18 -->|Its obligations| n16
  n20 -->|Serves| n7
  n21 -->|In| n23
  n22 -->|Serves| n7
  n24 -->|In| n19
  n25 -->|Serves| n7
  n26 -->|Serves| n7
  n26 -->|Applied by| n21
  n26 -->|Applied by| n24
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
