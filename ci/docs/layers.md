# Layers

*The graph in force on 5 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph github["Continuous integration · GitHub Actions"]
    n0["GitHub Actions<br/><small>Standard</small>"]:::neutral
    n1["A workflow of GitHub Actions<br/><small>Syntax element</small>"]:::held
    n2["How a pull request is merged<br/><small>Vocabulary</small>"]:::neutral
    n3["The actions that publish a site<br/><small>Decision</small>"]:::neutral
    n4["The actions a workflow uses<br/><small>Decision</small>"]:::neutral
  end
  subgraph npm["Continuous integration · npm"]
    n5["npm<br/><small>Standard</small>"]:::neutral
  end
  subgraph packages["Continuous integration · Packages"]
    n6["The judgment<br/><small>Package</small>"]:::neutral
    n7["Trame<br/><small>Package</small>"]:::neutral
    n8["The people of the repository<br/><small>Package</small>"]:::neutral
  end
  subgraph product["Continuous integration · Product"]
    n9["Each place is a writer<br/><small>Goal</small>"]:::neutral
    n10["A shipment runs elsewhere as it runs here<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Continuous integration · Releases"]
    n11["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n12["Version 0.10.0<br/><small>Release</small>"]:::neutral
    n13["Version 0.11.0<br/><small>Release</small>"]:::neutral
    n14["Version 0.12.0<br/><small>Release</small>"]:::neutral
    n15["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n16["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n17["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n18["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n19["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n20["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n21["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n22["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph sdlc["Continuous integration · SDLC"]
    n23["The next version<br/><small>Shipment</small>"]:::held
    n24["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n25["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n26["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n27["The library of writers<br/><small>Artefact</small>"]:::held
  end
  subgraph shell["Continuous integration · Shell"]
    n28["A script of Bash<br/><small>Syntax element</small>"]:::held
  end
  subgraph taken["Continuous integration · What it takes"]
    n29["Browser<br/><small>Environment</small>"]:::neutral
    n30["commands<br/><small>Package</small>"]:::neutral
    n31["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n32["documents<br/><small>Package</small>"]:::neutral
    n33["Local<br/><small>Environment</small>"]:::neutral
    n34["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n35["std<br/><small>Package</small>"]:::neutral
    n36["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph yaml["Continuous integration · YAML"]
    n37["A YAML document<br/><small>Syntax element</small>"]:::held
  end
  n0 -->|Serves| n9
  n1 -->|Defined by| n0
  n1 -->|Depends on| n0
  n1 -->|Depends on| n37
  n1 -->|Depends on| n5
  n1 -->|Depends on| n4
  n1 -->|Depends on| n2
  n1 -->|Depends on| n3
  n2 -->|Serves| n9
  n5 -->|Serves| n9
  n6 -->|Serves| n10
  n7 -->|Serves| n10
  n8 -->|Serves| n10
  n11 -->|Serves| n9
  n11 -->|Serves| n10
  n12 -->|Serves| n9
  n12 -->|Serves| n10
  n13 -->|Serves| n9
  n13 -->|Serves| n10
  n14 -->|Serves| n9
  n14 -->|Serves| n10
  n15 -->|Serves| n9
  n15 -->|Serves| n10
  n16 -->|Serves| n9
  n16 -->|Serves| n10
  n17 -->|Serves| n9
  n17 -->|Serves| n10
  n18 -->|Serves| n9
  n18 -->|Serves| n10
  n19 -->|Serves| n9
  n19 -->|Serves| n10
  n20 -->|Serves| n9
  n20 -->|Serves| n10
  n21 -->|Serves| n9
  n21 -->|Serves| n10
  n22 -->|Serves| n9
  n22 -->|Serves| n10
  n23 -->|Ships| n27
  n23 -->|Requires| n37
  n23 -->|Requires| n28
  n23 -->|Requires| n1
  n25 -->|Produced by| n1
  n25 -->|Runs elsewhere| n23
  n25 -->|Its writer's settings| n24
  n26 -->|Ships| n25
  n28 -->|Depends on| n5
  n30 -->|Serves| n10
  n31 -->|In| n33
  n32 -->|Serves| n10
  n34 -->|In| n29
  n35 -->|Serves| n10
  n36 -->|Serves| n10
  n36 -->|Applied by| n31
  n36 -->|Applied by| n34
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
