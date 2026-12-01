# Layers

*The graph in force on 1 December 2026, ordered by distance to the goals.*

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
    n17["PostgreSQL's tables<br/><small>Function</small>"]:::held
    n18["Records<br/><small>Port</small>"]:::neutral
    n19["Records in SQL<br/><small>Function</small>"]:::held
    n20["The records its entity starts with<br/><small>Function</small>"]:::held
    n21["A database of SQL<br/><small>Port</small>"]:::neutral
    n22["SQLite in memory<br/><small>Implementation</small>"]:::held
    n23["SQLite's tables<br/><small>Function</small>"]:::held
    n24["No records to start with<br/><small>Function</small>"]:::held
    n25["A dialect of SQL, for tables<br/><small>Port</small>"]:::neutral
    n26["The table of versions<br/><small>Decision</small>"]:::neutral
  end
  subgraph releases["Data · Releases"]
    n27["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n28["Version 0.1.1<br/><small>Release</small>"]:::neutral
    n29["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n30["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n31["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n32["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n33["Version 0.5.1<br/><small>Release</small>"]:::neutral
    n34["Version 0.6.0<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["Data · Scenarios"]
    n35["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n36["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n37["Documents kept in the preferences<br/><small>Scenario</small>"]:::held
    n38["Documents, in memory<br/><small>Technical choice</small>"]:::held
    n39["The library's scenarios keep what they write as a product would<br/><small>Architecture decision</small>"]:::held
    n40["PostgreSQL's dialect, read<br/><small>Technical choice</small>"]:::held
    n41["PostgreSQL's statements<br/><small>Scenario</small>"]:::held
    n42["PostgreSQL's statements<br/><small>Environment</small>"]:::neutral
    n43["Records kept in SQL<br/><small>Scenario</small>"]:::held
    n44["Records seeded<br/><small>Scenario</small>"]:::held
    n45["Tables seeded, in memory<br/><small>Technical choice</small>"]:::held
    n46["Seeded tables<br/><small>Environment</small>"]:::neutral
    n47["SQLite, in memory<br/><small>Technical choice</small>"]:::held
    n48["Test<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Data · SDLC"]
    n49["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n50["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n51["The next version<br/><small>Shipment</small>"]:::unknown
    n52["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n53["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n54["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n55["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n56["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n57["The library of data<br/><small>Artefact</small>"]:::unknown
    n58["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph shelves["Data · Shelves"]
    n59["A book<br/><small>Entity</small>"]:::held
    n60["Shelves<br/><small>Vocabulary</small>"]:::neutral
  end
  subgraph sql["Data · SQL"]
    n61["A column added<br/><small>Syntax element</small>"]:::held
    n62["Column definition<br/><small>Syntax element</small>"]:::held
    n63["Condition on a column<br/><small>Syntax element</small>"]:::held
    n64["A column with no value<br/><small>Syntax element</small>"]:::held
    n65["Count<br/><small>Syntax element</small>"]:::held
    n66["Table creation<br/><small>Syntax element</small>"]:::held
    n67["Deletion<br/><small>Syntax element</small>"]:::held
    n68["A column dropped<br/><small>Syntax element</small>"]:::held
    n69["Insertion<br/><small>Syntax element</small>"]:::held
    n70["PostgreSQL parameter<br/><small>Syntax element</small>"]:::held
    n71["PostgreSQL's dialect<br/><small>Standard</small>"]:::neutral
    n72["A column renamed<br/><small>Syntax element</small>"]:::held
    n73["Selection<br/><small>Syntax element</small>"]:::held
    n74["SQL<br/><small>Standard</small>"]:::neutral
    n75["SQLite<br/><small>Standard</small>"]:::neutral
    n76["SQLite parameter<br/><small>Syntax element</small>"]:::held
    n77["SQLite's dialect<br/><small>Standard</small>"]:::neutral
    n78["List<br/><small>Syntax element</small>"]:::held
    n79["Update<br/><small>Syntax element</small>"]:::held
  end
  subgraph taken["Data · What it takes"]
    n80["Browser<br/><small>Environment</small>"]:::neutral
    n81["commands<br/><small>Package</small>"]:::neutral
    n82["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n83["documents<br/><small>Package</small>"]:::neutral
    n84["Local<br/><small>Environment</small>"]:::neutral
    n85["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n86["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph words["Data · Words"]
    n87["Words of the kinds of data<br/><small>Message catalog</small>"]:::neutral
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
  n14 -->|Applied by| n19
  n17 -->|Serves| n15
  n17 -->|Implements| n25
  n17 -->|Depends on| n71
  n17 -->|Depends on| n70
  n17 -->|Depends on| n62
  n17 -->|Depends on| n66
  n17 -->|Depends on| n65
  n17 -->|Depends on| n69
  n17 -->|Depends on| n73
  n17 -->|Depends on| n79
  n17 -->|Depends on| n67
  n17 -->|Depends on| n61
  n17 -->|Depends on| n72
  n17 -->|Depends on| n68
  n17 -->|Depends on| n63
  n17 -->|Depends on| n64
  n17 -->|Depends on| n26
  n19 -->|Serves| n15
  n19 -->|Implements| n18
  n19 -->|Depends on| n21
  n19 -->|Depends on| n25
  n19 -->|Depends on| n16
  n19 -->|Depends on| n26
  n19 -->|Depends on| n0
  n20 -->|Serves| n15
  n20 -->|Implements| n16
  n22 -->|Implements| n21
  n22 -->|Depends on| n75
  n23 -->|Serves| n15
  n23 -->|Implements| n25
  n23 -->|Depends on| n77
  n23 -->|Depends on| n76
  n23 -->|Depends on| n62
  n23 -->|Depends on| n66
  n23 -->|Depends on| n65
  n23 -->|Depends on| n69
  n23 -->|Depends on| n73
  n23 -->|Depends on| n79
  n23 -->|Depends on| n67
  n23 -->|Depends on| n61
  n23 -->|Depends on| n72
  n23 -->|Depends on| n68
  n23 -->|Depends on| n63
  n23 -->|Depends on| n64
  n23 -->|Depends on| n26
  n24 -->|Serves| n15
  n24 -->|Implements| n16
  n27 -->|Serves| n15
  n28 -->|Serves| n15
  n29 -->|Serves| n15
  n30 -->|Serves| n15
  n31 -->|Serves| n15
  n32 -->|Serves| n15
  n33 -->|Serves| n15
  n34 -->|Serves| n15
  n37 -->|Verifies| n3
  n37 -->|Verifies| n5
  n37 -->|Verifies| n0
  n37 -->|In| n48
  n37 -->|Depends on| n2
  n37 -->|Depends on| n59
  n37 -->|Depends on| n1
  n37 -->|Depends on| n36
  n37 -->|Depends on| n35
  n38 -->|Chooses| n3
  n38 -->|Chooses| n19
  n38 -->|Chooses| n23
  n38 -->|Chooses| n24
  n38 -->|In| n48
  n38 -->|Serves| n15
  n39 -->|Serves| n15
  n39 -->|Applied by| n38
  n39 -->|Applied by| n47
  n39 -->|Applied by| n45
  n39 -->|Applied by| n40
  n40 -->|Chooses| n17
  n40 -->|In| n42
  n40 -->|Serves| n15
  n41 -->|Verifies| n17
  n41 -->|In| n42
  n41 -->|Depends on| n25
  n41 -->|Depends on| n59
  n41 -->|Depends on| n36
  n41 -->|Depends on| n35
  n43 -->|Verifies| n19
  n43 -->|Verifies| n23
  n43 -->|Verifies| n22
  n43 -->|Verifies| n24
  n43 -->|Verifies| n0
  n43 -->|In| n48
  n43 -->|Depends on| n18
  n43 -->|Depends on| n21
  n43 -->|Depends on| n25
  n43 -->|Depends on| n26
  n43 -->|Depends on| n59
  n43 -->|Depends on| n36
  n43 -->|Depends on| n35
  n44 -->|Verifies| n20
  n44 -->|In| n46
  n44 -->|Depends on| n18
  n44 -->|Depends on| n59
  n44 -->|Depends on| n35
  n45 -->|Chooses| n19
  n45 -->|Chooses| n23
  n45 -->|Chooses| n20
  n45 -->|In| n46
  n45 -->|Serves| n15
  n47 -->|Chooses| n22
  n47 -->|In| n48
  n47 -->|In| n46
  n47 -->|Serves| n15
  n49 -->|Serves| n15
  n50 -->|Serves| n15
  n51 -->|Ships| n57
  n51 -->|Follows the policy| n58
  n52 -->|Serves| n15
  n54 -->|Runs elsewhere| n51
  n54 -->|Its writer's settings| n53
  n55 -->|Serves| n15
  n56 -->|Ships| n54
  n58 -->|Its obligations| n50
  n58 -->|Its obligations| n55
  n58 -->|Its obligations| n49
  n58 -->|Its obligations| n52
  n59 -->|Serves| n15
  n60 -->|Serves| n15
  n61 -->|Defined by| n74
  n61 -->|Depends on| n74
  n62 -->|Defined by| n74
  n62 -->|Depends on| n74
  n63 -->|Defined by| n74
  n63 -->|Depends on| n74
  n64 -->|Defined by| n74
  n64 -->|Depends on| n74
  n65 -->|Defined by| n74
  n65 -->|Depends on| n74
  n66 -->|Defined by| n74
  n66 -->|Depends on| n74
  n66 -->|Depends on| n78
  n67 -->|Defined by| n74
  n67 -->|Depends on| n74
  n68 -->|Defined by| n74
  n68 -->|Depends on| n74
  n69 -->|Defined by| n74
  n69 -->|Depends on| n74
  n69 -->|Depends on| n78
  n70 -->|Defined by| n71
  n70 -->|Depends on| n71
  n71 -->|Serves| n15
  n72 -->|Defined by| n74
  n72 -->|Depends on| n74
  n73 -->|Defined by| n74
  n73 -->|Depends on| n74
  n73 -->|Depends on| n78
  n74 -->|Serves| n15
  n75 -->|Serves| n15
  n76 -->|Defined by| n77
  n76 -->|Depends on| n77
  n77 -->|Serves| n15
  n78 -->|Defined by| n74
  n78 -->|Depends on| n74
  n79 -->|Defined by| n74
  n79 -->|Depends on| n74
  n79 -->|Depends on| n78
  n81 -->|Serves| n15
  n82 -->|In| n84
  n83 -->|Serves| n15
  n85 -->|In| n80
  n86 -->|Serves| n15
  n86 -->|Applied by| n82
  n86 -->|Applied by| n85
  n59 -.->|Depends on| n60
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
