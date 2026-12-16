# Layers

*The graph in force on 16 December 2026, ordered by distance to the goals.*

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
    n38["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n39["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["Data · Scenarios"]
    n40["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n41["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n42["Documents kept in the preferences<br/><small>Scenario</small>"]:::held
    n43["Every kind of field<br/><small>Scenario</small>"]:::held
    n44["Documents, in memory<br/><small>Technical choice</small>"]:::held
    n45["The library's scenarios keep what they write as a product would<br/><small>Architecture decision</small>"]:::held
    n46["PostgreSQL's dialect, read<br/><small>Technical choice</small>"]:::held
    n47["PostgreSQL's statements<br/><small>Scenario</small>"]:::held
    n48["PostgreSQL's statements<br/><small>Environment</small>"]:::neutral
    n49["Records kept in SQL<br/><small>Scenario</small>"]:::held
    n50["Each caller kept to their own records<br/><small>Scenario</small>"]:::held
    n51["Records read by their fields, and removed<br/><small>Scenario</small>"]:::held
    n52["Records seeded<br/><small>Scenario</small>"]:::held
    n53["Tables seeded, in memory<br/><small>Technical choice</small>"]:::held
    n54["Seeded tables<br/><small>Environment</small>"]:::neutral
    n55["SQLite, in memory<br/><small>Technical choice</small>"]:::held
    n56["Test<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Data · SDLC"]
    n57["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n58["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n59["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n60["The next version<br/><small>Shipment</small>"]:::held
    n61["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n62["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n63["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n64["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n65["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n66["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n67["What it states, published<br/><small>Obligation</small>"]:::neutral
    n68["The library of data<br/><small>Artefact</small>"]:::held
    n69["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph shelves["Data · Shelves"]
    n70["A book<br/><small>Entity</small>"]:::held
    n71["A book catalogued<br/><small>Entity</small>"]:::held
    n72["A loan<br/><small>Entity</small>"]:::held
    n73["Shelves<br/><small>Vocabulary</small>"]:::neutral
  end
  subgraph sql["Data · SQL"]
    n74["A column added<br/><small>Syntax element</small>"]:::held
    n75["Conditions together<br/><small>Syntax element</small>"]:::held
    n76["Column definition<br/><small>Syntax element</small>"]:::held
    n77["Condition on a column<br/><small>Syntax element</small>"]:::held
    n78["A column with no value<br/><small>Syntax element</small>"]:::held
    n79["Count<br/><small>Syntax element</small>"]:::held
    n80["Counting the rows that meet a condition<br/><small>Syntax element</small>"]:::held
    n81["Table creation<br/><small>Syntax element</small>"]:::held
    n82["Deletion<br/><small>Syntax element</small>"]:::held
    n83["A column dropped<br/><small>Syntax element</small>"]:::held
    n84["Insertion<br/><small>Syntax element</small>"]:::held
    n85["PostgreSQL parameter<br/><small>Syntax element</small>"]:::held
    n86["PostgreSQL's dialect<br/><small>Standard</small>"]:::neutral
    n87["A column renamed<br/><small>Syntax element</small>"]:::held
    n88["Selection<br/><small>Syntax element</small>"]:::held
    n89["SQL<br/><small>Standard</small>"]:::neutral
    n90["SQLite<br/><small>Standard</small>"]:::neutral
    n91["SQLite parameter<br/><small>Syntax element</small>"]:::held
    n92["SQLite's dialect<br/><small>Standard</small>"]:::neutral
    n93["List<br/><small>Syntax element</small>"]:::held
    n94["Update<br/><small>Syntax element</small>"]:::held
  end
  subgraph taken["Data · What it takes"]
    n95["Browser<br/><small>Environment</small>"]:::neutral
    n96["commands<br/><small>Package</small>"]:::neutral
    n97["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n98["documents<br/><small>Package</small>"]:::neutral
    n99["Local<br/><small>Environment</small>"]:::neutral
    n100["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n101["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph words["Data · Words"]
    n102["Words of the kinds of data<br/><small>Message catalog</small>"]:::neutral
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
  n18 -->|Depends on| n86
  n18 -->|Depends on| n85
  n18 -->|Depends on| n76
  n18 -->|Depends on| n81
  n18 -->|Depends on| n79
  n18 -->|Depends on| n80
  n18 -->|Depends on| n75
  n18 -->|Depends on| n84
  n18 -->|Depends on| n88
  n18 -->|Depends on| n94
  n18 -->|Depends on| n82
  n18 -->|Depends on| n74
  n18 -->|Depends on| n87
  n18 -->|Depends on| n83
  n18 -->|Depends on| n77
  n18 -->|Depends on| n78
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
  n24 -->|Depends on| n90
  n25 -->|Serves| n15
  n25 -->|Implements| n27
  n25 -->|Depends on| n92
  n25 -->|Depends on| n91
  n25 -->|Depends on| n76
  n25 -->|Depends on| n81
  n25 -->|Depends on| n79
  n25 -->|Depends on| n80
  n25 -->|Depends on| n75
  n25 -->|Depends on| n84
  n25 -->|Depends on| n88
  n25 -->|Depends on| n94
  n25 -->|Depends on| n82
  n25 -->|Depends on| n74
  n25 -->|Depends on| n87
  n25 -->|Depends on| n83
  n25 -->|Depends on| n77
  n25 -->|Depends on| n78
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
  n38 -->|Serves| n15
  n39 -->|Serves| n15
  n42 -->|Verifies| n3
  n42 -->|Verifies| n5
  n42 -->|Verifies| n0
  n42 -->|In| n56
  n42 -->|Depends on| n2
  n42 -->|Depends on| n70
  n42 -->|Depends on| n1
  n42 -->|Depends on| n41
  n42 -->|Depends on| n40
  n43 -->|Verifies| n0
  n43 -->|Verifies| n5
  n43 -->|Verifies| n3
  n43 -->|Verifies| n20
  n43 -->|Verifies| n25
  n43 -->|In| n56
  n43 -->|Depends on| n0
  n43 -->|Depends on| n2
  n43 -->|Depends on| n1
  n43 -->|Depends on| n19
  n43 -->|Depends on| n23
  n43 -->|Depends on| n27
  n43 -->|Depends on| n28
  n43 -->|Depends on| n71
  n43 -->|Depends on| n70
  n43 -->|Depends on| n41
  n43 -->|Depends on| n40
  n44 -->|Chooses| n3
  n44 -->|Chooses| n20
  n44 -->|Chooses| n25
  n44 -->|Chooses| n26
  n44 -->|In| n56
  n44 -->|Serves| n15
  n45 -->|Serves| n15
  n45 -->|Applied by| n44
  n45 -->|Applied by| n55
  n45 -->|Applied by| n53
  n45 -->|Applied by| n46
  n46 -->|Chooses| n18
  n46 -->|In| n48
  n46 -->|Serves| n15
  n47 -->|Verifies| n18
  n47 -->|In| n48
  n47 -->|Depends on| n27
  n47 -->|Depends on| n70
  n47 -->|Depends on| n71
  n47 -->|Depends on| n41
  n47 -->|Depends on| n40
  n49 -->|Verifies| n20
  n49 -->|Verifies| n25
  n49 -->|Verifies| n24
  n49 -->|Verifies| n26
  n49 -->|Verifies| n0
  n49 -->|In| n56
  n49 -->|Depends on| n19
  n49 -->|Depends on| n23
  n49 -->|Depends on| n27
  n49 -->|Depends on| n28
  n49 -->|Depends on| n70
  n49 -->|Depends on| n41
  n49 -->|Depends on| n40
  n50 -->|Verifies| n20
  n50 -->|Verifies| n25
  n50 -->|In| n56
  n50 -->|Depends on| n19
  n50 -->|Depends on| n72
  n50 -->|Depends on| n41
  n50 -->|Depends on| n40
  n51 -->|Verifies| n20
  n51 -->|Verifies| n25
  n51 -->|In| n56
  n51 -->|Depends on| n19
  n51 -->|Depends on| n70
  n51 -->|Depends on| n41
  n51 -->|Depends on| n40
  n52 -->|Verifies| n22
  n52 -->|In| n54
  n52 -->|Depends on| n19
  n52 -->|Depends on| n70
  n52 -->|Depends on| n71
  n52 -->|Depends on| n40
  n53 -->|Chooses| n20
  n53 -->|Chooses| n25
  n53 -->|Chooses| n22
  n53 -->|In| n54
  n53 -->|Serves| n15
  n55 -->|Chooses| n24
  n55 -->|In| n56
  n55 -->|In| n54
  n55 -->|Serves| n15
  n57 -->|Serves| n15
  n58 -->|Serves| n15
  n59 -->|Serves| n15
  n59 -->|Applied by| n61
  n60 -->|Ships| n68
  n60 -->|Follows the policy| n69
  n61 -->|In| n99
  n62 -->|Serves| n15
  n64 -->|Runs elsewhere| n60
  n64 -->|Its writer's settings| n63
  n65 -->|Serves| n15
  n66 -->|Ships| n64
  n67 -->|Serves| n15
  n69 -->|Its obligations| n58
  n69 -->|Its obligations| n65
  n69 -->|Its obligations| n57
  n69 -->|Its obligations| n62
  n69 -->|Its obligations| n67
  n70 -->|Serves| n15
  n71 -->|Serves| n15
  n72 -->|Serves| n15
  n73 -->|Serves| n15
  n74 -->|Defined by| n89
  n74 -->|Depends on| n89
  n75 -->|Defined by| n89
  n75 -->|Depends on| n89
  n76 -->|Defined by| n89
  n76 -->|Depends on| n89
  n77 -->|Defined by| n89
  n77 -->|Depends on| n89
  n78 -->|Defined by| n89
  n78 -->|Depends on| n89
  n79 -->|Defined by| n89
  n79 -->|Depends on| n89
  n80 -->|Defined by| n89
  n80 -->|Depends on| n89
  n81 -->|Defined by| n89
  n81 -->|Depends on| n89
  n81 -->|Depends on| n93
  n82 -->|Defined by| n89
  n82 -->|Depends on| n89
  n83 -->|Defined by| n89
  n83 -->|Depends on| n89
  n84 -->|Defined by| n89
  n84 -->|Depends on| n89
  n84 -->|Depends on| n93
  n85 -->|Defined by| n86
  n85 -->|Depends on| n86
  n86 -->|Serves| n15
  n87 -->|Defined by| n89
  n87 -->|Depends on| n89
  n88 -->|Defined by| n89
  n88 -->|Depends on| n89
  n88 -->|Depends on| n93
  n89 -->|Serves| n15
  n90 -->|Serves| n15
  n91 -->|Defined by| n92
  n91 -->|Depends on| n92
  n92 -->|Serves| n15
  n93 -->|Defined by| n89
  n93 -->|Depends on| n89
  n94 -->|Defined by| n89
  n94 -->|Depends on| n89
  n94 -->|Depends on| n93
  n96 -->|Serves| n15
  n97 -->|In| n99
  n98 -->|Serves| n15
  n100 -->|In| n95
  n101 -->|Serves| n15
  n101 -->|Applied by| n97
  n101 -->|Applied by| n100
  n70 -.->|Depends on| n73
  n71 -.->|Depends on| n70
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
