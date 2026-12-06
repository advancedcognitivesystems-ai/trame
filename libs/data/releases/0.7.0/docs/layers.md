# Layers

*The graph in force on 6 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph documents["Data · Documents"]
    n0["A value of the description it is of<br/><small>Function</small>"]:::held
    n1["How a document is stored<br/><small>Decision</small>"]:::neutral
    n2["Documents<br/><small>Port</small>"]:::neutral
    n3["Documents kept in the preferences<br/><small>Function</small>"]:::held
    n4["JSON<br/><small>Standard</small>"]:::neutral
    n5["A value migrated<br/><small>Function</small>"]:::held
  end
  subgraph obligations["Data · Obligations"]
    n6["The kinds the library carries<br/><small>Vocabulary</small>"]:::neutral
    n7["What a shipment stores migrates<br/><small>Requirement</small>"]:::held
    n8["Criteria of what a shipment stores<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph packages["Data · Packages"]
    n9["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n10["The judgment<br/><small>Package</small>"]:::neutral
    n11["Trame<br/><small>Package</small>"]:::neutral
    n12["The people of the repository<br/><small>Package</small>"]:::neutral
    n13["std<br/><small>Package</small>"]:::neutral
  end
  subgraph principles["Data · Principles"]
    n14["An entity is described once<br/><small>Architecture decision</small>"]:::held
  end
  subgraph product["Data · Product"]
    n15["Data described once<br/><small>Goal</small>"]:::neutral
  end
  subgraph records["Data · Records"]
    n16["What a new table starts with<br/><small>Port</small>"]:::neutral
    n17["The store keeps each caller to their own records<br/><small>Architecture decision</small>"]:::held
    n18["PostgreSQL's tables<br/><small>Function</small>"]:::held
    n19["Records<br/><small>Port</small>"]:::neutral
    n20["Records in SQL<br/><small>Function</small>"]:::held
    n21["What the records say<br/><small>Message catalog</small>"]:::neutral
    n22["The records its entity starts with<br/><small>Function</small>"]:::held
    n23["A database of SQL<br/><small>Port</small>"]:::neutral
    n24["SQLite in memory<br/><small>Implementation</small>"]:::held
    n25["SQLite's tables<br/><small>Function</small>"]:::held
    n26["No records to start with<br/><small>Function</small>"]:::held
    n27["A dialect of SQL, for tables<br/><small>Port</small>"]:::neutral
    n28["The table of versions<br/><small>Decision</small>"]:::neutral
  end
  subgraph releases["Data · Releases"]
    n29["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n30["Version 0.1.1<br/><small>Release</small>"]:::neutral
    n31["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n32["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n33["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n34["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n35["Version 0.5.1<br/><small>Release</small>"]:::neutral
    n36["Version 0.6.0<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["Data · Scenarios"]
    n37["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n38["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n39["Documents kept in the preferences<br/><small>Scenario</small>"]:::held
    n40["Documents, in memory<br/><small>Technical choice</small>"]:::held
    n41["The library's scenarios keep what they write as a product would<br/><small>Architecture decision</small>"]:::held
    n42["PostgreSQL's dialect, read<br/><small>Technical choice</small>"]:::held
    n43["PostgreSQL's statements<br/><small>Scenario</small>"]:::held
    n44["PostgreSQL's statements<br/><small>Environment</small>"]:::neutral
    n45["Records kept in SQL<br/><small>Scenario</small>"]:::held
    n46["Each caller kept to their own records<br/><small>Scenario</small>"]:::held
    n47["Records seeded<br/><small>Scenario</small>"]:::held
    n48["Tables seeded, in memory<br/><small>Technical choice</small>"]:::held
    n49["Seeded tables<br/><small>Environment</small>"]:::neutral
    n50["SQLite, in memory<br/><small>Technical choice</small>"]:::held
    n51["Test<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Data · SDLC"]
    n52["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n53["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n54["The next version<br/><small>Shipment</small>"]:::unknown
    n55["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n56["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n57["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n58["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n59["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n60["The library of data<br/><small>Artefact</small>"]:::unknown
    n61["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph shelves["Data · Shelves"]
    n62["A book<br/><small>Entity</small>"]:::held
    n63["A loan<br/><small>Entity</small>"]:::held
    n64["Shelves<br/><small>Vocabulary</small>"]:::neutral
  end
  subgraph sql["Data · SQL"]
    n65["A column added<br/><small>Syntax element</small>"]:::held
    n66["Column definition<br/><small>Syntax element</small>"]:::held
    n67["Condition on a column<br/><small>Syntax element</small>"]:::held
    n68["A column with no value<br/><small>Syntax element</small>"]:::held
    n69["Count<br/><small>Syntax element</small>"]:::held
    n70["Counting the rows that meet a condition<br/><small>Syntax element</small>"]:::held
    n71["Table creation<br/><small>Syntax element</small>"]:::held
    n72["Deletion<br/><small>Syntax element</small>"]:::held
    n73["A column dropped<br/><small>Syntax element</small>"]:::held
    n74["Insertion<br/><small>Syntax element</small>"]:::held
    n75["PostgreSQL parameter<br/><small>Syntax element</small>"]:::held
    n76["PostgreSQL's dialect<br/><small>Standard</small>"]:::neutral
    n77["A column renamed<br/><small>Syntax element</small>"]:::held
    n78["Selection<br/><small>Syntax element</small>"]:::held
    n79["SQL<br/><small>Standard</small>"]:::neutral
    n80["SQLite<br/><small>Standard</small>"]:::neutral
    n81["SQLite parameter<br/><small>Syntax element</small>"]:::held
    n82["SQLite's dialect<br/><small>Standard</small>"]:::neutral
    n83["List<br/><small>Syntax element</small>"]:::held
    n84["Update<br/><small>Syntax element</small>"]:::held
  end
  subgraph taken["Data · What it takes"]
    n85["Browser<br/><small>Environment</small>"]:::neutral
    n86["commands<br/><small>Package</small>"]:::neutral
    n87["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n88["documents<br/><small>Package</small>"]:::neutral
    n89["Local<br/><small>Environment</small>"]:::neutral
    n90["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n91["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph words["Data · Words"]
    n92["Words of the kinds of data<br/><small>Message catalog</small>"]:::neutral
  end
  n0 -->|Serves| n15
  n3 -->|Serves| n15
  n3 -->|Implements| n2
  n3 -->|Depends on| n1
  n3 -->|Depends on| n4
  n3 -->|Depends on| n5
  n3 -->|Depends on| n0
  n4 -->|Serves| n15
  n5 -->|Serves| n15
  n6 -->|Serves| n15
  n7 -->|Refines| n15
  n7 -->|Depends on| n6
  n8 -->|Accepts| n7
  n9 -->|Serves| n15
  n10 -->|Serves| n15
  n11 -->|Serves| n15
  n12 -->|Serves| n15
  n13 -->|Serves| n15
  n14 -->|Serves| n15
  n14 -->|Applied by| n7
  n14 -->|Applied by| n5
  n14 -->|Applied by| n0
  n14 -->|Applied by| n3
  n14 -->|Applied by| n20
  n17 -->|Serves| n15
  n17 -->|Applied by| n20
  n18 -->|Serves| n15
  n18 -->|Implements| n27
  n18 -->|Depends on| n76
  n18 -->|Depends on| n75
  n18 -->|Depends on| n66
  n18 -->|Depends on| n71
  n18 -->|Depends on| n69
  n18 -->|Depends on| n70
  n18 -->|Depends on| n74
  n18 -->|Depends on| n78
  n18 -->|Depends on| n84
  n18 -->|Depends on| n72
  n18 -->|Depends on| n65
  n18 -->|Depends on| n77
  n18 -->|Depends on| n73
  n18 -->|Depends on| n67
  n18 -->|Depends on| n68
  n18 -->|Depends on| n28
  n20 -->|Serves| n15
  n20 -->|Implements| n19
  n20 -->|Depends on| n23
  n20 -->|Depends on| n27
  n20 -->|Depends on| n16
  n20 -->|Depends on| n28
  n20 -->|Depends on| n0
  n20 -->|Depends on| n21
  n22 -->|Serves| n15
  n22 -->|Implements| n16
  n24 -->|Implements| n23
  n24 -->|Depends on| n80
  n25 -->|Serves| n15
  n25 -->|Implements| n27
  n25 -->|Depends on| n82
  n25 -->|Depends on| n81
  n25 -->|Depends on| n66
  n25 -->|Depends on| n71
  n25 -->|Depends on| n69
  n25 -->|Depends on| n70
  n25 -->|Depends on| n74
  n25 -->|Depends on| n78
  n25 -->|Depends on| n84
  n25 -->|Depends on| n72
  n25 -->|Depends on| n65
  n25 -->|Depends on| n77
  n25 -->|Depends on| n73
  n25 -->|Depends on| n67
  n25 -->|Depends on| n68
  n25 -->|Depends on| n28
  n26 -->|Serves| n15
  n26 -->|Implements| n16
  n29 -->|Serves| n15
  n30 -->|Serves| n15
  n31 -->|Serves| n15
  n32 -->|Serves| n15
  n33 -->|Serves| n15
  n34 -->|Serves| n15
  n35 -->|Serves| n15
  n36 -->|Serves| n15
  n39 -->|Verifies| n3
  n39 -->|Verifies| n5
  n39 -->|Verifies| n0
  n39 -->|In| n51
  n39 -->|Depends on| n2
  n39 -->|Depends on| n62
  n39 -->|Depends on| n1
  n39 -->|Depends on| n38
  n39 -->|Depends on| n37
  n40 -->|Chooses| n3
  n40 -->|Chooses| n20
  n40 -->|Chooses| n25
  n40 -->|Chooses| n26
  n40 -->|In| n51
  n40 -->|Serves| n15
  n41 -->|Serves| n15
  n41 -->|Applied by| n40
  n41 -->|Applied by| n50
  n41 -->|Applied by| n48
  n41 -->|Applied by| n42
  n42 -->|Chooses| n18
  n42 -->|In| n44
  n42 -->|Serves| n15
  n43 -->|Verifies| n18
  n43 -->|In| n44
  n43 -->|Depends on| n27
  n43 -->|Depends on| n62
  n43 -->|Depends on| n38
  n43 -->|Depends on| n37
  n45 -->|Verifies| n20
  n45 -->|Verifies| n25
  n45 -->|Verifies| n24
  n45 -->|Verifies| n26
  n45 -->|Verifies| n0
  n45 -->|In| n51
  n45 -->|Depends on| n19
  n45 -->|Depends on| n23
  n45 -->|Depends on| n27
  n45 -->|Depends on| n28
  n45 -->|Depends on| n62
  n45 -->|Depends on| n38
  n45 -->|Depends on| n37
  n46 -->|Verifies| n20
  n46 -->|Verifies| n25
  n46 -->|In| n51
  n46 -->|Depends on| n19
  n46 -->|Depends on| n63
  n46 -->|Depends on| n38
  n46 -->|Depends on| n37
  n47 -->|Verifies| n22
  n47 -->|In| n49
  n47 -->|Depends on| n19
  n47 -->|Depends on| n62
  n47 -->|Depends on| n37
  n48 -->|Chooses| n20
  n48 -->|Chooses| n25
  n48 -->|Chooses| n22
  n48 -->|In| n49
  n48 -->|Serves| n15
  n50 -->|Chooses| n24
  n50 -->|In| n51
  n50 -->|In| n49
  n50 -->|Serves| n15
  n52 -->|Serves| n15
  n53 -->|Serves| n15
  n54 -->|Ships| n60
  n54 -->|Follows the policy| n61
  n55 -->|Serves| n15
  n57 -->|Runs elsewhere| n54
  n57 -->|Its writer's settings| n56
  n58 -->|Serves| n15
  n59 -->|Ships| n57
  n61 -->|Its obligations| n53
  n61 -->|Its obligations| n58
  n61 -->|Its obligations| n52
  n61 -->|Its obligations| n55
  n62 -->|Serves| n15
  n63 -->|Serves| n15
  n64 -->|Serves| n15
  n65 -->|Defined by| n79
  n65 -->|Depends on| n79
  n66 -->|Defined by| n79
  n66 -->|Depends on| n79
  n67 -->|Defined by| n79
  n67 -->|Depends on| n79
  n68 -->|Defined by| n79
  n68 -->|Depends on| n79
  n69 -->|Defined by| n79
  n69 -->|Depends on| n79
  n70 -->|Defined by| n79
  n70 -->|Depends on| n79
  n71 -->|Defined by| n79
  n71 -->|Depends on| n79
  n71 -->|Depends on| n83
  n72 -->|Defined by| n79
  n72 -->|Depends on| n79
  n73 -->|Defined by| n79
  n73 -->|Depends on| n79
  n74 -->|Defined by| n79
  n74 -->|Depends on| n79
  n74 -->|Depends on| n83
  n75 -->|Defined by| n76
  n75 -->|Depends on| n76
  n76 -->|Serves| n15
  n77 -->|Defined by| n79
  n77 -->|Depends on| n79
  n78 -->|Defined by| n79
  n78 -->|Depends on| n79
  n78 -->|Depends on| n83
  n79 -->|Serves| n15
  n80 -->|Serves| n15
  n81 -->|Defined by| n82
  n81 -->|Depends on| n82
  n82 -->|Serves| n15
  n83 -->|Defined by| n79
  n83 -->|Depends on| n79
  n84 -->|Defined by| n79
  n84 -->|Depends on| n79
  n84 -->|Depends on| n83
  n86 -->|Serves| n15
  n87 -->|In| n89
  n88 -->|Serves| n15
  n90 -->|In| n85
  n91 -->|Serves| n15
  n91 -->|Applied by| n87
  n91 -->|Applied by| n90
  n62 -.->|Depends on| n64
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
