# Layers

*The graph in force on 12 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph github["Continuous integration · GitHub Actions"]
    n0["GitHub Actions<br/><small>Standard</small>"]:::neutral
    n1["A workflow of GitHub Actions<br/><small>Syntax element</small>"]:::held
    n2["The actions that publish a site<br/><small>Decision</small>"]:::neutral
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
    n11["Version 0.10.0<br/><small>Release</small>"]:::neutral
    n12["Version 0.11.0<br/><small>Release</small>"]:::neutral
    n13["Version 0.12.0<br/><small>Release</small>"]:::neutral
    n14["Version 0.13.0<br/><small>Release</small>"]:::neutral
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
    n23["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n24["The next version<br/><small>Shipment</small>"]:::unknown
    n25["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n26["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n27["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n28["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n29["What it states, published<br/><small>Obligation</small>"]:::neutral
    n30["The library of writers<br/><small>Artefact</small>"]:::unknown
    n31["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph shell["Continuous integration · Shell"]
    n32["A script of Bash<br/><small>Syntax element</small>"]:::held
  end
  subgraph taken["Continuous integration · What it takes"]
    n33["Browser<br/><small>Environment</small>"]:::neutral
    n34["commands<br/><small>Package</small>"]:::neutral
    n35["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n36["documents<br/><small>Package</small>"]:::neutral
    n37["Local<br/><small>Environment</small>"]:::neutral
    n38["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n39["std<br/><small>Package</small>"]:::neutral
    n40["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph yaml["Continuous integration · YAML"]
    n41["A YAML document<br/><small>Syntax element</small>"]:::held
  end
  n0 -->|Serves| n8
  n1 -->|Defined by| n0
  n1 -->|Depends on| n0
  n1 -->|Depends on| n41
  n1 -->|Depends on| n4
  n1 -->|Depends on| n3
  n1 -->|Depends on| n2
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
  n18 -->|Serves| n8
  n18 -->|Serves| n9
  n19 -->|Serves| n8
  n19 -->|Serves| n9
  n20 -->|Serves| n8
  n20 -->|Serves| n9
  n21 -->|Serves| n8
  n21 -->|Serves| n9
  n22 -->|Serves| n8
  n22 -->|Serves| n9
  n23 -->|Serves| n9
  n23 -->|Applied by| n25
  n24 -->|Ships| n30
  n24 -->|Requires| n41
  n24 -->|Requires| n32
  n24 -->|Requires| n1
  n24 -->|Follows the policy| n31
  n25 -->|In| n37
  n27 -->|Produced by| n1
  n27 -->|Runs elsewhere| n24
  n27 -->|Its writer's settings| n26
  n28 -->|Ships| n27
  n29 -->|Serves| n9
  n31 -->|Its obligations| n29
  n32 -->|Depends on| n4
  n34 -->|Serves| n9
  n35 -->|In| n37
  n36 -->|Serves| n9
  n38 -->|In| n33
  n39 -->|Serves| n9
  n40 -->|Serves| n9
  n40 -->|Applied by| n35
  n40 -->|Applied by| n38
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
