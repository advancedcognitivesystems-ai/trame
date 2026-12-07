# Layers

*The graph in force on 7 December 2026, ordered by distance to the goals.*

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
    n37["Version 0.7.0<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["Data · Scenarios"]
    n38["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n39["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n40["Documents kept in the preferences<br/><small>Scenario</small>"]:::held
    n41["Documents, in memory<br/><small>Technical choice</small>"]:::held
    n42["The library's scenarios keep what they write as a product would<br/><small>Architecture decision</small>"]:::held
    n43["PostgreSQL's dialect, read<br/><small>Technical choice</small>"]:::held
    n44["PostgreSQL's statements<br/><small>Scenario</small>"]:::held
    n45["PostgreSQL's statements<br/><small>Environment</small>"]:::neutral
    n46["Records kept in SQL<br/><small>Scenario</small>"]:::held
    n47["Each caller kept to their own records<br/><small>Scenario</small>"]:::held
    n48["Records read by their fields, and removed<br/><small>Scenario</small>"]:::held
    n49["Records seeded<br/><small>Scenario</small>"]:::held
    n50["Tables seeded, in memory<br/><small>Technical choice</small>"]:::held
    n51["Seeded tables<br/><small>Environment</small>"]:::neutral
    n52["SQLite, in memory<br/><small>Technical choice</small>"]:::held
    n53["Test<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Data · SDLC"]
    n54["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n55["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n56["The next version<br/><small>Shipment</small>"]:::unknown
    n57["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n58["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n59["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n60["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n61["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n62["The library of data<br/><small>Artefact</small>"]:::unknown
    n63["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph shelves["Data · Shelves"]
    n64["A book<br/><small>Entity</small>"]:::held
    n65["A loan<br/><small>Entity</small>"]:::held
    n66["Shelves<br/><small>Vocabulary</small>"]:::neutral
  end
  subgraph sql["Data · SQL"]
    n67["A column added<br/><small>Syntax element</small>"]:::held
    n68["Conditions together<br/><small>Syntax element</small>"]:::held
    n69["Column definition<br/><small>Syntax element</small>"]:::held
    n70["Condition on a column<br/><small>Syntax element</small>"]:::held
    n71["A column with no value<br/><small>Syntax element</small>"]:::held
    n72["Count<br/><small>Syntax element</small>"]:::held
    n73["Counting the rows that meet a condition<br/><small>Syntax element</small>"]:::held
    n74["Table creation<br/><small>Syntax element</small>"]:::held
    n75["Deletion<br/><small>Syntax element</small>"]:::held
    n76["A column dropped<br/><small>Syntax element</small>"]:::held
    n77["Insertion<br/><small>Syntax element</small>"]:::held
    n78["PostgreSQL parameter<br/><small>Syntax element</small>"]:::held
    n79["PostgreSQL's dialect<br/><small>Standard</small>"]:::neutral
    n80["A column renamed<br/><small>Syntax element</small>"]:::held
    n81["Selection<br/><small>Syntax element</small>"]:::held
    n82["SQL<br/><small>Standard</small>"]:::neutral
    n83["SQLite<br/><small>Standard</small>"]:::neutral
    n84["SQLite parameter<br/><small>Syntax element</small>"]:::held
    n85["SQLite's dialect<br/><small>Standard</small>"]:::neutral
    n86["List<br/><small>Syntax element</small>"]:::held
    n87["Update<br/><small>Syntax element</small>"]:::held
  end
  subgraph taken["Data · What it takes"]
    n88["Browser<br/><small>Environment</small>"]:::neutral
    n89["commands<br/><small>Package</small>"]:::neutral
    n90["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n91["documents<br/><small>Package</small>"]:::neutral
    n92["Local<br/><small>Environment</small>"]:::neutral
    n93["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n94["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph words["Data · Words"]
    n95["Words of the kinds of data<br/><small>Message catalog</small>"]:::neutral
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
  n18 -->|Depends on| n79
  n18 -->|Depends on| n78
  n18 -->|Depends on| n69
  n18 -->|Depends on| n74
  n18 -->|Depends on| n72
  n18 -->|Depends on| n73
  n18 -->|Depends on| n68
  n18 -->|Depends on| n77
  n18 -->|Depends on| n81
  n18 -->|Depends on| n87
  n18 -->|Depends on| n75
  n18 -->|Depends on| n67
  n18 -->|Depends on| n80
  n18 -->|Depends on| n76
  n18 -->|Depends on| n70
  n18 -->|Depends on| n71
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
  n24 -->|Depends on| n83
  n25 -->|Serves| n15
  n25 -->|Implements| n27
  n25 -->|Depends on| n85
  n25 -->|Depends on| n84
  n25 -->|Depends on| n69
  n25 -->|Depends on| n74
  n25 -->|Depends on| n72
  n25 -->|Depends on| n73
  n25 -->|Depends on| n68
  n25 -->|Depends on| n77
  n25 -->|Depends on| n81
  n25 -->|Depends on| n87
  n25 -->|Depends on| n75
  n25 -->|Depends on| n67
  n25 -->|Depends on| n80
  n25 -->|Depends on| n76
  n25 -->|Depends on| n70
  n25 -->|Depends on| n71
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
  n37 -->|Serves| n15
  n40 -->|Verifies| n3
  n40 -->|Verifies| n5
  n40 -->|Verifies| n0
  n40 -->|In| n53
  n40 -->|Depends on| n2
  n40 -->|Depends on| n64
  n40 -->|Depends on| n1
  n40 -->|Depends on| n39
  n40 -->|Depends on| n38
  n41 -->|Chooses| n3
  n41 -->|Chooses| n20
  n41 -->|Chooses| n25
  n41 -->|Chooses| n26
  n41 -->|In| n53
  n41 -->|Serves| n15
  n42 -->|Serves| n15
  n42 -->|Applied by| n41
  n42 -->|Applied by| n52
  n42 -->|Applied by| n50
  n42 -->|Applied by| n43
  n43 -->|Chooses| n18
  n43 -->|In| n45
  n43 -->|Serves| n15
  n44 -->|Verifies| n18
  n44 -->|In| n45
  n44 -->|Depends on| n27
  n44 -->|Depends on| n64
  n44 -->|Depends on| n39
  n44 -->|Depends on| n38
  n46 -->|Verifies| n20
  n46 -->|Verifies| n25
  n46 -->|Verifies| n24
  n46 -->|Verifies| n26
  n46 -->|Verifies| n0
  n46 -->|In| n53
  n46 -->|Depends on| n19
  n46 -->|Depends on| n23
  n46 -->|Depends on| n27
  n46 -->|Depends on| n28
  n46 -->|Depends on| n64
  n46 -->|Depends on| n39
  n46 -->|Depends on| n38
  n47 -->|Verifies| n20
  n47 -->|Verifies| n25
  n47 -->|In| n53
  n47 -->|Depends on| n19
  n47 -->|Depends on| n65
  n47 -->|Depends on| n39
  n47 -->|Depends on| n38
  n48 -->|Verifies| n20
  n48 -->|Verifies| n25
  n48 -->|In| n53
  n48 -->|Depends on| n19
  n48 -->|Depends on| n64
  n48 -->|Depends on| n39
  n48 -->|Depends on| n38
  n49 -->|Verifies| n22
  n49 -->|In| n51
  n49 -->|Depends on| n19
  n49 -->|Depends on| n64
  n49 -->|Depends on| n38
  n50 -->|Chooses| n20
  n50 -->|Chooses| n25
  n50 -->|Chooses| n22
  n50 -->|In| n51
  n50 -->|Serves| n15
  n52 -->|Chooses| n24
  n52 -->|In| n53
  n52 -->|In| n51
  n52 -->|Serves| n15
  n54 -->|Serves| n15
  n55 -->|Serves| n15
  n56 -->|Ships| n62
  n56 -->|Follows the policy| n63
  n57 -->|Serves| n15
  n59 -->|Runs elsewhere| n56
  n59 -->|Its writer's settings| n58
  n60 -->|Serves| n15
  n61 -->|Ships| n59
  n63 -->|Its obligations| n55
  n63 -->|Its obligations| n60
  n63 -->|Its obligations| n54
  n63 -->|Its obligations| n57
  n64 -->|Serves| n15
  n65 -->|Serves| n15
  n66 -->|Serves| n15
  n67 -->|Defined by| n82
  n67 -->|Depends on| n82
  n68 -->|Defined by| n82
  n68 -->|Depends on| n82
  n69 -->|Defined by| n82
  n69 -->|Depends on| n82
  n70 -->|Defined by| n82
  n70 -->|Depends on| n82
  n71 -->|Defined by| n82
  n71 -->|Depends on| n82
  n72 -->|Defined by| n82
  n72 -->|Depends on| n82
  n73 -->|Defined by| n82
  n73 -->|Depends on| n82
  n74 -->|Defined by| n82
  n74 -->|Depends on| n82
  n74 -->|Depends on| n86
  n75 -->|Defined by| n82
  n75 -->|Depends on| n82
  n76 -->|Defined by| n82
  n76 -->|Depends on| n82
  n77 -->|Defined by| n82
  n77 -->|Depends on| n82
  n77 -->|Depends on| n86
  n78 -->|Defined by| n79
  n78 -->|Depends on| n79
  n79 -->|Serves| n15
  n80 -->|Defined by| n82
  n80 -->|Depends on| n82
  n81 -->|Defined by| n82
  n81 -->|Depends on| n82
  n81 -->|Depends on| n86
  n82 -->|Serves| n15
  n83 -->|Serves| n15
  n84 -->|Defined by| n85
  n84 -->|Depends on| n85
  n85 -->|Serves| n15
  n86 -->|Defined by| n82
  n86 -->|Depends on| n82
  n87 -->|Defined by| n82
  n87 -->|Depends on| n82
  n87 -->|Depends on| n86
  n89 -->|Serves| n15
  n90 -->|In| n92
  n91 -->|Serves| n15
  n93 -->|In| n88
  n94 -->|Serves| n15
  n94 -->|Applied by| n90
  n94 -->|Applied by| n93
  n64 -.->|Depends on| n66
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
