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
    n15["Version 0.14.0<br/><small>Release</small>"]:::neutral
    n16["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n17["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n18["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n19["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n20["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n21["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n22["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n23["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph sdlc["Continuous integration · SDLC"]
    n24["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n25["The next version<br/><small>Shipment</small>"]:::held
    n26["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n27["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n28["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n29["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n30["What it states, published<br/><small>Obligation</small>"]:::neutral
    n31["The library of writers<br/><small>Artefact</small>"]:::held
    n32["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph shell["Continuous integration · Shell"]
    n33["A script of Bash<br/><small>Syntax element</small>"]:::held
  end
  subgraph taken["Continuous integration · What it takes"]
    n34["Browser<br/><small>Environment</small>"]:::neutral
    n35["commands<br/><small>Package</small>"]:::neutral
    n36["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n37["documents<br/><small>Package</small>"]:::neutral
    n38["Local<br/><small>Environment</small>"]:::neutral
    n39["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n40["std<br/><small>Package</small>"]:::neutral
    n41["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph yaml["Continuous integration · YAML"]
    n42["A YAML document<br/><small>Syntax element</small>"]:::held
  end
  n0 -->|Serves| n8
  n1 -->|Defined by| n0
  n1 -->|Depends on| n0
  n1 -->|Depends on| n42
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
  n23 -->|Serves| n8
  n23 -->|Serves| n9
  n24 -->|Serves| n9
  n24 -->|Applied by| n26
  n25 -->|Ships| n31
  n25 -->|Requires| n42
  n25 -->|Requires| n33
  n25 -->|Requires| n1
  n25 -->|Follows the policy| n32
  n26 -->|In| n38
  n28 -->|Produced by| n1
  n28 -->|Runs elsewhere| n25
  n28 -->|Its writer's settings| n27
  n29 -->|Ships| n28
  n30 -->|Serves| n9
  n32 -->|Its obligations| n30
  n33 -->|Depends on| n4
  n35 -->|Serves| n9
  n36 -->|In| n38
  n37 -->|Serves| n9
  n39 -->|In| n34
  n40 -->|Serves| n9
  n41 -->|Serves| n9
  n41 -->|Applied by| n36
  n41 -->|Applied by| n39
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
