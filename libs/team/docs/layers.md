# Layers

*The graph in force on 1 December 2026, ordered by distance to the goals.*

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
    n9["The next version<br/><small>Shipment</small>"]:::unknown
    n10["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n11["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n12["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n13["The people of the repository<br/><small>Artefact</small>"]:::unknown
  end
  subgraph taken["Team · What it takes"]
    n14["Browser<br/><small>Environment</small>"]:::neutral
    n15["commands<br/><small>Package</small>"]:::neutral
    n16["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n17["documents<br/><small>Package</small>"]:::neutral
    n18["Local<br/><small>Environment</small>"]:::neutral
    n19["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n20["std<br/><small>Package</small>"]:::neutral
    n21["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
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
  n9 -->|Ships| n13
  n11 -->|Runs elsewhere| n9
  n11 -->|Its writer's settings| n10
  n12 -->|Ships| n11
  n15 -->|Serves| n7
  n16 -->|In| n18
  n17 -->|Serves| n7
  n19 -->|In| n14
  n20 -->|Serves| n7
  n21 -->|Serves| n7
  n21 -->|Applied by| n16
  n21 -->|Applied by| n19
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
