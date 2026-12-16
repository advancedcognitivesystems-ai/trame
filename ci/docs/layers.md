# Layers

*The graph in force on 16 December 2026, ordered by distance to the goals.*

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
    n16["Version 0.15.0<br/><small>Release</small>"]:::neutral
    n17["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n18["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n19["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n20["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n21["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n22["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n23["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n24["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph sdlc["Continuous integration · SDLC"]
    n25["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n26["The next version<br/><small>Shipment</small>"]:::unknown
    n27["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n28["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n29["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n30["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n31["What it states, published<br/><small>Obligation</small>"]:::neutral
    n32["The library of writers<br/><small>Artefact</small>"]:::unknown
    n33["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph shell["Continuous integration · Shell"]
    n34["A script of Bash<br/><small>Syntax element</small>"]:::held
  end
  subgraph taken["Continuous integration · What it takes"]
    n35["Browser<br/><small>Environment</small>"]:::neutral
    n36["commands<br/><small>Package</small>"]:::neutral
    n37["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n38["documents<br/><small>Package</small>"]:::neutral
    n39["Local<br/><small>Environment</small>"]:::neutral
    n40["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n41["std<br/><small>Package</small>"]:::neutral
    n42["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph yaml["Continuous integration · YAML"]
    n43["A YAML document<br/><small>Syntax element</small>"]:::held
  end
  n0 -->|Serves| n8
  n1 -->|Defined by| n0
  n1 -->|Depends on| n0
  n1 -->|Depends on| n43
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
  n24 -->|Serves| n8
  n24 -->|Serves| n9
  n25 -->|Serves| n9
  n25 -->|Applied by| n27
  n26 -->|Ships| n32
  n26 -->|Requires| n43
  n26 -->|Requires| n34
  n26 -->|Requires| n1
  n26 -->|Follows the policy| n33
  n27 -->|In| n39
  n29 -->|Produced by| n1
  n29 -->|Runs elsewhere| n26
  n29 -->|Its writer's settings| n28
  n30 -->|Ships| n29
  n31 -->|Serves| n9
  n33 -->|Its obligations| n31
  n34 -->|Depends on| n4
  n36 -->|Serves| n9
  n37 -->|In| n39
  n38 -->|Serves| n9
  n40 -->|In| n35
  n41 -->|Serves| n9
  n42 -->|Serves| n9
  n42 -->|Applied by| n37
  n42 -->|Applied by| n40
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
