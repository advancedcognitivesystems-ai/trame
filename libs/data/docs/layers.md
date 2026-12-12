# Layers

*The graph in force on 12 December 2026, ordered by distance to the goals.*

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
  end
  subgraph scenarios["Data · Scenarios"]
    n39["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n40["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n41["Documents kept in the preferences<br/><small>Scenario</small>"]:::held
    n42["Every kind of field<br/><small>Scenario</small>"]:::held
    n43["Documents, in memory<br/><small>Technical choice</small>"]:::held
    n44["The library's scenarios keep what they write as a product would<br/><small>Architecture decision</small>"]:::held
    n45["PostgreSQL's dialect, read<br/><small>Technical choice</small>"]:::held
    n46["PostgreSQL's statements<br/><small>Scenario</small>"]:::held
    n47["PostgreSQL's statements<br/><small>Environment</small>"]:::neutral
    n48["Records kept in SQL<br/><small>Scenario</small>"]:::held
    n49["Each caller kept to their own records<br/><small>Scenario</small>"]:::held
    n50["Records read by their fields, and removed<br/><small>Scenario</small>"]:::held
    n51["Records seeded<br/><small>Scenario</small>"]:::held
    n52["Tables seeded, in memory<br/><small>Technical choice</small>"]:::held
    n53["Seeded tables<br/><small>Environment</small>"]:::neutral
    n54["SQLite, in memory<br/><small>Technical choice</small>"]:::held
    n55["Test<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Data · SDLC"]
    n56["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n57["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n58["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n59["The next version<br/><small>Shipment</small>"]:::unknown
    n60["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n61["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n62["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n63["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n64["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n65["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n66["What it states, published<br/><small>Obligation</small>"]:::neutral
    n67["The library of data<br/><small>Artefact</small>"]:::unknown
    n68["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph shelves["Data · Shelves"]
    n69["A book<br/><small>Entity</small>"]:::held
    n70["A book catalogued<br/><small>Entity</small>"]:::held
    n71["A loan<br/><small>Entity</small>"]:::held
    n72["Shelves<br/><small>Vocabulary</small>"]:::neutral
  end
  subgraph sql["Data · SQL"]
    n73["A column added<br/><small>Syntax element</small>"]:::held
    n74["Conditions together<br/><small>Syntax element</small>"]:::held
    n75["Column definition<br/><small>Syntax element</small>"]:::held
    n76["Condition on a column<br/><small>Syntax element</small>"]:::held
    n77["A column with no value<br/><small>Syntax element</small>"]:::held
    n78["Count<br/><small>Syntax element</small>"]:::held
    n79["Counting the rows that meet a condition<br/><small>Syntax element</small>"]:::held
    n80["Table creation<br/><small>Syntax element</small>"]:::held
    n81["Deletion<br/><small>Syntax element</small>"]:::held
    n82["A column dropped<br/><small>Syntax element</small>"]:::held
    n83["Insertion<br/><small>Syntax element</small>"]:::held
    n84["PostgreSQL parameter<br/><small>Syntax element</small>"]:::held
    n85["PostgreSQL's dialect<br/><small>Standard</small>"]:::neutral
    n86["A column renamed<br/><small>Syntax element</small>"]:::held
    n87["Selection<br/><small>Syntax element</small>"]:::held
    n88["SQL<br/><small>Standard</small>"]:::neutral
    n89["SQLite<br/><small>Standard</small>"]:::neutral
    n90["SQLite parameter<br/><small>Syntax element</small>"]:::held
    n91["SQLite's dialect<br/><small>Standard</small>"]:::neutral
    n92["List<br/><small>Syntax element</small>"]:::held
    n93["Update<br/><small>Syntax element</small>"]:::held
  end
  subgraph taken["Data · What it takes"]
    n94["Browser<br/><small>Environment</small>"]:::neutral
    n95["commands<br/><small>Package</small>"]:::neutral
    n96["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n97["documents<br/><small>Package</small>"]:::neutral
    n98["Local<br/><small>Environment</small>"]:::neutral
    n99["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n100["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph words["Data · Words"]
    n101["Words of the kinds of data<br/><small>Message catalog</small>"]:::neutral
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
  n18 -->|Depends on| n85
  n18 -->|Depends on| n84
  n18 -->|Depends on| n75
  n18 -->|Depends on| n80
  n18 -->|Depends on| n78
  n18 -->|Depends on| n79
  n18 -->|Depends on| n74
  n18 -->|Depends on| n83
  n18 -->|Depends on| n87
  n18 -->|Depends on| n93
  n18 -->|Depends on| n81
  n18 -->|Depends on| n73
  n18 -->|Depends on| n86
  n18 -->|Depends on| n82
  n18 -->|Depends on| n76
  n18 -->|Depends on| n77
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
  n24 -->|Depends on| n89
  n25 -->|Serves| n15
  n25 -->|Implements| n27
  n25 -->|Depends on| n91
  n25 -->|Depends on| n90
  n25 -->|Depends on| n75
  n25 -->|Depends on| n80
  n25 -->|Depends on| n78
  n25 -->|Depends on| n79
  n25 -->|Depends on| n74
  n25 -->|Depends on| n83
  n25 -->|Depends on| n87
  n25 -->|Depends on| n93
  n25 -->|Depends on| n81
  n25 -->|Depends on| n73
  n25 -->|Depends on| n86
  n25 -->|Depends on| n82
  n25 -->|Depends on| n76
  n25 -->|Depends on| n77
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
  n41 -->|Verifies| n3
  n41 -->|Verifies| n5
  n41 -->|Verifies| n0
  n41 -->|In| n55
  n41 -->|Depends on| n2
  n41 -->|Depends on| n69
  n41 -->|Depends on| n1
  n41 -->|Depends on| n40
  n41 -->|Depends on| n39
  n42 -->|Verifies| n0
  n42 -->|Verifies| n5
  n42 -->|Verifies| n3
  n42 -->|Verifies| n20
  n42 -->|Verifies| n25
  n42 -->|In| n55
  n42 -->|Depends on| n0
  n42 -->|Depends on| n2
  n42 -->|Depends on| n1
  n42 -->|Depends on| n19
  n42 -->|Depends on| n23
  n42 -->|Depends on| n27
  n42 -->|Depends on| n28
  n42 -->|Depends on| n70
  n42 -->|Depends on| n69
  n42 -->|Depends on| n40
  n42 -->|Depends on| n39
  n43 -->|Chooses| n3
  n43 -->|Chooses| n20
  n43 -->|Chooses| n25
  n43 -->|Chooses| n26
  n43 -->|In| n55
  n43 -->|Serves| n15
  n44 -->|Serves| n15
  n44 -->|Applied by| n43
  n44 -->|Applied by| n54
  n44 -->|Applied by| n52
  n44 -->|Applied by| n45
  n45 -->|Chooses| n18
  n45 -->|In| n47
  n45 -->|Serves| n15
  n46 -->|Verifies| n18
  n46 -->|In| n47
  n46 -->|Depends on| n27
  n46 -->|Depends on| n69
  n46 -->|Depends on| n70
  n46 -->|Depends on| n40
  n46 -->|Depends on| n39
  n48 -->|Verifies| n20
  n48 -->|Verifies| n25
  n48 -->|Verifies| n24
  n48 -->|Verifies| n26
  n48 -->|Verifies| n0
  n48 -->|In| n55
  n48 -->|Depends on| n19
  n48 -->|Depends on| n23
  n48 -->|Depends on| n27
  n48 -->|Depends on| n28
  n48 -->|Depends on| n69
  n48 -->|Depends on| n40
  n48 -->|Depends on| n39
  n49 -->|Verifies| n20
  n49 -->|Verifies| n25
  n49 -->|In| n55
  n49 -->|Depends on| n19
  n49 -->|Depends on| n71
  n49 -->|Depends on| n40
  n49 -->|Depends on| n39
  n50 -->|Verifies| n20
  n50 -->|Verifies| n25
  n50 -->|In| n55
  n50 -->|Depends on| n19
  n50 -->|Depends on| n69
  n50 -->|Depends on| n40
  n50 -->|Depends on| n39
  n51 -->|Verifies| n22
  n51 -->|In| n53
  n51 -->|Depends on| n19
  n51 -->|Depends on| n69
  n51 -->|Depends on| n70
  n51 -->|Depends on| n39
  n52 -->|Chooses| n20
  n52 -->|Chooses| n25
  n52 -->|Chooses| n22
  n52 -->|In| n53
  n52 -->|Serves| n15
  n54 -->|Chooses| n24
  n54 -->|In| n55
  n54 -->|In| n53
  n54 -->|Serves| n15
  n56 -->|Serves| n15
  n57 -->|Serves| n15
  n58 -->|Serves| n15
  n58 -->|Applied by| n60
  n59 -->|Ships| n67
  n59 -->|Follows the policy| n68
  n60 -->|In| n98
  n61 -->|Serves| n15
  n63 -->|Runs elsewhere| n59
  n63 -->|Its writer's settings| n62
  n64 -->|Serves| n15
  n65 -->|Ships| n63
  n66 -->|Serves| n15
  n68 -->|Its obligations| n57
  n68 -->|Its obligations| n64
  n68 -->|Its obligations| n56
  n68 -->|Its obligations| n61
  n68 -->|Its obligations| n66
  n69 -->|Serves| n15
  n70 -->|Serves| n15
  n71 -->|Serves| n15
  n72 -->|Serves| n15
  n73 -->|Defined by| n88
  n73 -->|Depends on| n88
  n74 -->|Defined by| n88
  n74 -->|Depends on| n88
  n75 -->|Defined by| n88
  n75 -->|Depends on| n88
  n76 -->|Defined by| n88
  n76 -->|Depends on| n88
  n77 -->|Defined by| n88
  n77 -->|Depends on| n88
  n78 -->|Defined by| n88
  n78 -->|Depends on| n88
  n79 -->|Defined by| n88
  n79 -->|Depends on| n88
  n80 -->|Defined by| n88
  n80 -->|Depends on| n88
  n80 -->|Depends on| n92
  n81 -->|Defined by| n88
  n81 -->|Depends on| n88
  n82 -->|Defined by| n88
  n82 -->|Depends on| n88
  n83 -->|Defined by| n88
  n83 -->|Depends on| n88
  n83 -->|Depends on| n92
  n84 -->|Defined by| n85
  n84 -->|Depends on| n85
  n85 -->|Serves| n15
  n86 -->|Defined by| n88
  n86 -->|Depends on| n88
  n87 -->|Defined by| n88
  n87 -->|Depends on| n88
  n87 -->|Depends on| n92
  n88 -->|Serves| n15
  n89 -->|Serves| n15
  n90 -->|Defined by| n91
  n90 -->|Depends on| n91
  n91 -->|Serves| n15
  n92 -->|Defined by| n88
  n92 -->|Depends on| n88
  n93 -->|Defined by| n88
  n93 -->|Depends on| n88
  n93 -->|Depends on| n92
  n95 -->|Serves| n15
  n96 -->|In| n98
  n97 -->|Serves| n15
  n99 -->|In| n94
  n100 -->|Serves| n15
  n100 -->|Applied by| n96
  n100 -->|Applied by| n99
  n69 -.->|Depends on| n72
  n70 -.->|Depends on| n69
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
