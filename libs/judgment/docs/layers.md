# Layers

*The graph in force on 1 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph effects["Judgment · Effects"]
    n0["Commands<br/><small>Function</small>"]:::held
    n1["Effects<br/><small>Vocabulary</small>"]:::neutral
    n2["What the platform may do<br/><small>Decision</small>"]:::neutral
  end
  subgraph hardening["Judgment · Hardening"]
    n3["As the language says<br/><small>Function</small>"]:::held
    n4["Every warning an error<br/><small>Function</small>"]:::held
    n5["Hardening<br/><small>Port</small>"]:::neutral
    n6["A project judges harder than the language, never softer<br/><small>Architecture decision</small>"]:::held
    n7["Raising<br/><small>Algebraic structure</small>"]:::held
  end
  subgraph packages["Judgment · Packages"]
    n8["commands<br/><small>Package</small>"]:::neutral
    n9["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n10["documents<br/><small>Package</small>"]:::neutral
    n11["Trame<br/><small>Package</small>"]:::neutral
    n12["The people of the repository<br/><small>Package</small>"]:::neutral
    n13["std<br/><small>Package</small>"]:::neutral
  end
  subgraph product["Judgment · Product"]
    n14["What code may do, said once<br/><small>Goal</small>"]:::neutral
    n15["Evidence holds what it says<br/><small>Goal</small>"]:::neutral
    n16["Each project judges as hard as it wants<br/><small>Goal</small>"]:::neutral
    n17["Rules applied, not written again<br/><small>Goal</small>"]:::neutral
    n18["Versions that hold<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Judgment · Releases"]
    n19["Version 0.1.0<br/><small>Release</small>"]:::neutral
  end
  subgraph rules["Judgment · Rules"]
    n20["Directions<br/><small>Vocabulary</small>"]:::neutral
    n21["As many links as asked<br/><small>Requirement</small>"]:::held
    n22["Criteria of as many links as asked<br/><small>Acceptance criteria</small>"]:::held
    n23["A node never reaches what it must not<br/><small>Requirement</small>"]:::held
    n24["Criteria of a node that never reaches what it must not<br/><small>Acceptance criteria</small>"]:::held
    n25["A node reaches what it must<br/><small>Requirement</small>"]:::held
    n26["Criteria of a node that reaches what it must<br/><small>Acceptance criteria</small>"]:::held
    n27["Effects a node may not have<br/><small>Requirement</small>"]:::held
    n28["Criteria of effects a node may not have<br/><small>Acceptance criteria</small>"]:::held
    n29["Words of a vocabulary<br/><small>Requirement</small>"]:::held
    n30["Criteria of words of a vocabulary<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph scenarios["Judgment · Scenarios"]
    n31["Commands are made for each effect<br/><small>Scenario</small>"]:::held
    n32["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n33["Judged as the language says<br/><small>Scenario</small>"]:::held
    n34["Judged strictly<br/><small>Scenario</small>"]:::held
    n35["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n36["A record holds its seal<br/><small>Scenario</small>"]:::held
    n37["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n38["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n39["Sealed by attribution<br/><small>Technical choice</small>"]:::held
    n40["Strict<br/><small>Environment</small>"]:::neutral
    n41["Judged strictly<br/><small>Technical choice</small>"]:::held
    n42["Test<br/><small>Environment</small>"]:::neutral
    n43["The language the library speaks<br/><small>Decision</small>"]:::neutral
  end
  subgraph sdlc["Judgment · SDLC"]
    n44["Its code verified<br/><small>Obligation</small>"]:::neutral
    n45["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n46["The next version<br/><small>Shipment</small>"]:::unknown
    n47["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n48["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n49["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n50["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n51["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n52["The judgment<br/><small>Artefact</small>"]:::unknown
    n53["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph seals["Judgment · Seals"]
    n54["Attribution<br/><small>Implementation</small>"]:::held
    n55["A record is sealed with what it says<br/><small>Architecture decision</small>"]:::held
    n56["Signatures<br/><small>Port</small>"]:::neutral
  end
  subgraph taken["Judgment · What it takes"]
    n57["Browser<br/><small>Environment</small>"]:::neutral
    n58["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n59["Local<br/><small>Environment</small>"]:::neutral
    n60["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n61["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  n0 -->|Serves| n14
  n0 -->|Depends on| n1
  n1 -->|Serves| n14
  n3 -->|Serves| n16
  n3 -->|Implements| n5
  n3 -->|Depends on| n7
  n4 -->|Serves| n16
  n4 -->|Implements| n5
  n4 -->|Depends on| n7
  n6 -->|Serves| n16
  n6 -->|Applied by| n7
  n6 -->|Applied by| n5
  n6 -->|Applied by| n3
  n6 -->|Applied by| n4
  n7 -->|Serves| n16
  n8 -->|Serves| n18
  n9 -->|Serves| n18
  n10 -->|Serves| n18
  n11 -->|Serves| n18
  n12 -->|Serves| n18
  n13 -->|Serves| n18
  n19 -->|Serves| n14
  n19 -->|Serves| n15
  n19 -->|Serves| n16
  n19 -->|Serves| n17
  n19 -->|Serves| n18
  n20 -->|Serves| n17
  n21 -->|Refines| n17
  n22 -->|Accepts| n21
  n23 -->|Refines| n17
  n24 -->|Accepts| n23
  n25 -->|Refines| n17
  n26 -->|Accepts| n25
  n27 -->|Refines| n17
  n28 -->|Accepts| n27
  n29 -->|Refines| n17
  n30 -->|Accepts| n29
  n31 -->|Verifies| n0
  n31 -->|In| n42
  n31 -->|Depends on| n0
  n31 -->|Depends on| n1
  n31 -->|Depends on| n38
  n31 -->|Depends on| n37
  n32 -->|Serves| n16
  n32 -->|Serves| n14
  n32 -->|Applied by| n35
  n32 -->|Applied by| n41
  n32 -->|Applied by| n39
  n33 -->|Verifies| n3
  n33 -->|In| n42
  n33 -->|Depends on| n5
  n33 -->|Depends on| n37
  n34 -->|Verifies| n4
  n34 -->|In| n40
  n34 -->|Depends on| n5
  n34 -->|Depends on| n37
  n35 -->|Chooses| n3
  n35 -->|In| n42
  n35 -->|Serves| n16
  n36 -->|Verifies| n54
  n36 -->|In| n42
  n36 -->|Depends on| n56
  n36 -->|Depends on| n38
  n36 -->|Depends on| n37
  n37 -->|Written in| n43
  n39 -->|Chooses| n54
  n39 -->|In| n42
  n39 -->|Serves| n15
  n41 -->|Chooses| n4
  n41 -->|In| n40
  n41 -->|Serves| n16
  n44 -->|Serves| n18
  n45 -->|Serves| n18
  n46 -->|Ships| n52
  n46 -->|Follows the policy| n53
  n47 -->|Serves| n18
  n49 -->|Runs elsewhere| n46
  n49 -->|Its writer's settings| n48
  n50 -->|Serves| n18
  n51 -->|Ships| n49
  n53 -->|Its obligations| n44
  n53 -->|Its obligations| n50
  n53 -->|Its obligations| n45
  n53 -->|Its obligations| n47
  n54 -->|Implements| n56
  n55 -->|Serves| n15
  n55 -->|Applied by| n56
  n55 -->|Applied by| n54
  n58 -->|In| n59
  n60 -->|In| n57
  n61 -->|Serves| n18
  n61 -->|Applied by| n58
  n61 -->|Applied by| n60
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
