# Layers

*The graph in force on 1 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph github["Continuous integration · GitHub Actions"]
    n0["GitHub Actions<br/><small>Standard</small>"]:::neutral
    n1["A workflow of GitHub Actions<br/><small>Syntax element</small>"]:::held
    n2["How a pull request is merged<br/><small>Vocabulary</small>"]:::neutral
    n3["The actions a workflow uses<br/><small>Decision</small>"]:::neutral
  end
  subgraph npm["Continuous integration · npm"]
    n4["npm<br/><small>Standard</small>"]:::neutral
  end
  subgraph packages["Continuous integration · Packages"]
    n5["The judgment<br/><small>Package</small>"]:::neutral
    n6["Trame<br/><small>Package</small>"]:::neutral
    n7["The people of the repository<br/><small>Package</small>"]:::neutral
  end
  subgraph product["Continuous integration · Product"]
    n8["Each place is a writer<br/><small>Goal</small>"]:::neutral
    n9["A shipment runs elsewhere as it runs here<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Continuous integration · Releases"]
    n10["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n11["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n12["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n13["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n14["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n15["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n16["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n17["Version 0.8.0<br/><small>Release</small>"]:::neutral
  end
  subgraph sdlc["Continuous integration · SDLC"]
    n18["The next version<br/><small>Shipment</small>"]:::unknown
    n19["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n20["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n21["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n22["The library of writers<br/><small>Artefact</small>"]:::unknown
  end
  subgraph shell["Continuous integration · Shell"]
    n23["Bash scripts<br/><small>Standard</small>"]:::neutral
    n24["A script of Bash<br/><small>Syntax element</small>"]:::held
  end
  subgraph taken["Continuous integration · What it takes"]
    n25["Browser<br/><small>Environment</small>"]:::neutral
    n26["commands<br/><small>Package</small>"]:::neutral
    n27["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n28["documents<br/><small>Package</small>"]:::neutral
    n29["Local<br/><small>Environment</small>"]:::neutral
    n30["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n31["std<br/><small>Package</small>"]:::neutral
    n32["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph yaml["Continuous integration · YAML"]
    n33["YAML<br/><small>Standard</small>"]:::neutral
    n34["A YAML document<br/><small>Syntax element</small>"]:::held
  end
  n0 -->|Serves| n8
  n1 -->|Defined by| n0
  n1 -->|Depends on| n0
  n1 -->|Depends on| n34
  n1 -->|Depends on| n4
  n1 -->|Depends on| n3
  n1 -->|Depends on| n2
  n2 -->|Serves| n8
  n4 -->|Serves| n8
  n5 -->|Serves| n9
  n6 -->|Serves| n9
  n7 -->|Serves| n9
  n10 -->|Serves| n8
  n10 -->|Serves| n9
  n11 -->|Serves| n8
  n11 -->|Serves| n9
  n12 -->|Serves| n8
  n12 -->|Serves| n9
  n13 -->|Serves| n8
  n13 -->|Serves| n9
  n14 -->|Serves| n8
  n14 -->|Serves| n9
  n15 -->|Serves| n8
  n15 -->|Serves| n9
  n16 -->|Serves| n8
  n16 -->|Serves| n9
  n17 -->|Serves| n8
  n17 -->|Serves| n9
  n18 -->|Ships| n22
  n18 -->|Requires| n34
  n18 -->|Requires| n24
  n18 -->|Requires| n1
  n20 -->|Produced by| n1
  n20 -->|Runs elsewhere| n18
  n20 -->|Its writer's settings| n19
  n21 -->|Ships| n20
  n23 -->|Serves| n8
  n24 -->|Defined by| n23
  n24 -->|Depends on| n23
  n24 -->|Depends on| n4
  n26 -->|Serves| n9
  n27 -->|In| n29
  n28 -->|Serves| n9
  n30 -->|In| n25
  n31 -->|Serves| n9
  n32 -->|Serves| n9
  n32 -->|Applied by| n27
  n32 -->|Applied by| n30
  n33 -->|Serves| n8
  n34 -->|Defined by| n33
  n34 -->|Depends on| n33
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
