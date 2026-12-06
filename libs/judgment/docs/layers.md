# Layers

*The graph in force on 6 December 2026, ordered by distance to the goals.*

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
  subgraph obligations["Judgment · Obligations"]
    n8["The decisions a shipment applies hold<br/><small>Requirement</small>"]:::held
    n9["Criteria of the decisions applied<br/><small>Acceptance criteria</small>"]:::held
    n10["The artefacts a shipment ships are checked<br/><small>Requirement</small>"]:::held
    n11["Criteria of the artefacts checked<br/><small>Acceptance criteria</small>"]:::held
    n12["Ways of checking<br/><small>Vocabulary</small>"]:::neutral
    n13["Who calls a shipment's programs is identified<br/><small>Requirement</small>"]:::held
    n14["Criteria of who calls<br/><small>Acceptance criteria</small>"]:::held
    n15["The artefacts a shipment ships were shipped first by those that precede it<br/><small>Requirement</small>"]:::held
    n16["Criteria of the stages<br/><small>Acceptance criteria</small>"]:::held
    n17["What people decided is published<br/><small>Requirement</small>"]:::held
    n18["Criteria of what is published<br/><small>Acceptance criteria</small>"]:::held
    n19["The data a shipment carries is reviewed<br/><small>Requirement</small>"]:::held
    n20["Criteria of the data reviewed<br/><small>Acceptance criteria</small>"]:::held
    n21["The project's rules hold<br/><small>Requirement</small>"]:::held
    n22["Criteria of the rules held<br/><small>Acceptance criteria</small>"]:::held
    n23["The packages a shipment uses are safe<br/><small>Requirement</small>"]:::held
    n24["Criteria of the packages safe<br/><small>Acceptance criteria</small>"]:::held
    n25["The product a shipment serves holds<br/><small>Requirement</small>"]:::held
    n26["Criteria of the product served<br/><small>Acceptance criteria</small>"]:::held
    n27["The code a shipment ships is verified<br/><small>Requirement</small>"]:::held
    n28["Criteria of the code verified<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph packages["Judgment · Packages"]
    n29["commands<br/><small>Package</small>"]:::neutral
    n30["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n31["documents<br/><small>Package</small>"]:::neutral
    n32["Trame<br/><small>Package</small>"]:::neutral
    n33["The people of the repository<br/><small>Package</small>"]:::neutral
    n34["std<br/><small>Package</small>"]:::neutral
  end
  subgraph product["Judgment · Product"]
    n35["What code may do, said once<br/><small>Goal</small>"]:::neutral
    n36["Evidence holds what it says<br/><small>Goal</small>"]:::neutral
    n37["Each project judges as hard as it wants<br/><small>Goal</small>"]:::neutral
    n38["Rules applied, not written again<br/><small>Goal</small>"]:::neutral
    n39["Versions that hold<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Judgment · Releases"]
    n40["Version 0.1.0<br/><small>Release</small>"]:::neutral
  end
  subgraph rules["Judgment · Rules"]
    n41["Directions<br/><small>Vocabulary</small>"]:::neutral
    n42["As many links as asked<br/><small>Requirement</small>"]:::held
    n43["Criteria of as many links as asked<br/><small>Acceptance criteria</small>"]:::held
    n44["A node never reaches what it must not<br/><small>Requirement</small>"]:::held
    n45["Criteria of a node that never reaches what it must not<br/><small>Acceptance criteria</small>"]:::held
    n46["A node reaches what it must<br/><small>Requirement</small>"]:::held
    n47["Criteria of a node that reaches what it must<br/><small>Acceptance criteria</small>"]:::held
    n48["Effects a node may not have<br/><small>Requirement</small>"]:::held
    n49["Criteria of effects a node may not have<br/><small>Acceptance criteria</small>"]:::held
    n50["Words of a vocabulary<br/><small>Requirement</small>"]:::held
    n51["Criteria of words of a vocabulary<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph scenarios["Judgment · Scenarios"]
    n52["Commands are made for each effect<br/><small>Scenario</small>"]:::held
    n53["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n54["Judged as the language says<br/><small>Scenario</small>"]:::held
    n55["Judged strictly<br/><small>Scenario</small>"]:::held
    n56["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n57["A record holds its seal<br/><small>Scenario</small>"]:::held
    n58["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n59["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n60["Sealed by attribution<br/><small>Technical choice</small>"]:::held
    n61["Strict<br/><small>Environment</small>"]:::neutral
    n62["Judged strictly<br/><small>Technical choice</small>"]:::held
    n63["Test<br/><small>Environment</small>"]:::neutral
    n64["The language the library speaks<br/><small>Decision</small>"]:::neutral
  end
  subgraph sdlc["Judgment · SDLC"]
    n65["Its code verified<br/><small>Obligation</small>"]:::neutral
    n66["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n67["The next version<br/><small>Shipment</small>"]:::unknown
    n68["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n69["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n70["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n71["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n72["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n73["The judgment<br/><small>Artefact</small>"]:::unknown
    n74["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph seals["Judgment · Seals"]
    n75["Attribution<br/><small>Implementation</small>"]:::held
    n76["A record is sealed with what it says<br/><small>Architecture decision</small>"]:::held
    n77["Signatures<br/><small>Port</small>"]:::neutral
  end
  subgraph taken["Judgment · What it takes"]
    n78["Browser<br/><small>Environment</small>"]:::neutral
    n79["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n80["Local<br/><small>Environment</small>"]:::neutral
    n81["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n82["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  n0 -->|Serves| n35
  n0 -->|Depends on| n1
  n1 -->|Serves| n35
  n3 -->|Serves| n37
  n3 -->|Implements| n5
  n3 -->|Depends on| n7
  n4 -->|Serves| n37
  n4 -->|Implements| n5
  n4 -->|Depends on| n7
  n6 -->|Serves| n37
  n6 -->|Applied by| n7
  n6 -->|Applied by| n5
  n6 -->|Applied by| n3
  n6 -->|Applied by| n4
  n7 -->|Serves| n37
  n8 -->|Refines| n38
  n9 -->|Accepts| n8
  n10 -->|Refines| n38
  n11 -->|Accepts| n10
  n12 -->|Serves| n38
  n13 -->|Refines| n38
  n14 -->|Accepts| n13
  n15 -->|Refines| n38
  n16 -->|Accepts| n15
  n17 -->|Refines| n38
  n18 -->|Accepts| n17
  n19 -->|Refines| n38
  n20 -->|Accepts| n19
  n21 -->|Refines| n38
  n22 -->|Accepts| n21
  n23 -->|Refines| n38
  n24 -->|Accepts| n23
  n25 -->|Refines| n38
  n26 -->|Accepts| n25
  n27 -->|Refines| n38
  n28 -->|Accepts| n27
  n29 -->|Serves| n39
  n30 -->|Serves| n39
  n31 -->|Serves| n39
  n32 -->|Serves| n39
  n33 -->|Serves| n39
  n34 -->|Serves| n39
  n40 -->|Serves| n35
  n40 -->|Serves| n36
  n40 -->|Serves| n37
  n40 -->|Serves| n38
  n40 -->|Serves| n39
  n41 -->|Serves| n38
  n42 -->|Refines| n38
  n43 -->|Accepts| n42
  n44 -->|Refines| n38
  n45 -->|Accepts| n44
  n46 -->|Refines| n38
  n47 -->|Accepts| n46
  n48 -->|Refines| n38
  n49 -->|Accepts| n48
  n50 -->|Refines| n38
  n51 -->|Accepts| n50
  n52 -->|Verifies| n0
  n52 -->|In| n63
  n52 -->|Depends on| n0
  n52 -->|Depends on| n1
  n52 -->|Depends on| n59
  n52 -->|Depends on| n58
  n53 -->|Serves| n37
  n53 -->|Serves| n35
  n53 -->|Applied by| n56
  n53 -->|Applied by| n62
  n53 -->|Applied by| n60
  n54 -->|Verifies| n3
  n54 -->|In| n63
  n54 -->|Depends on| n5
  n54 -->|Depends on| n58
  n55 -->|Verifies| n4
  n55 -->|In| n61
  n55 -->|Depends on| n5
  n55 -->|Depends on| n58
  n56 -->|Chooses| n3
  n56 -->|In| n63
  n56 -->|Serves| n37
  n57 -->|Verifies| n75
  n57 -->|In| n63
  n57 -->|Depends on| n77
  n57 -->|Depends on| n59
  n57 -->|Depends on| n58
  n58 -->|Written in| n64
  n60 -->|Chooses| n75
  n60 -->|In| n63
  n60 -->|Serves| n36
  n62 -->|Chooses| n4
  n62 -->|In| n61
  n62 -->|Serves| n37
  n65 -->|Applies the family| n27
  n65 -->|Serves| n39
  n66 -->|Applies the family| n8
  n66 -->|Serves| n39
  n67 -->|Ships| n73
  n67 -->|Follows the policy| n74
  n68 -->|Applies the family| n23
  n68 -->|Serves| n39
  n70 -->|Runs elsewhere| n67
  n70 -->|Its writer's settings| n69
  n71 -->|Applies the family| n25
  n71 -->|Serves| n39
  n72 -->|Ships| n70
  n74 -->|Its obligations| n65
  n74 -->|Its obligations| n71
  n74 -->|Its obligations| n66
  n74 -->|Its obligations| n68
  n75 -->|Implements| n77
  n76 -->|Serves| n36
  n76 -->|Applied by| n77
  n76 -->|Applied by| n75
  n79 -->|In| n80
  n81 -->|In| n78
  n82 -->|Serves| n39
  n82 -->|Applied by| n79
  n82 -->|Applied by| n81
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
