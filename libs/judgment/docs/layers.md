# Layers

*The graph in force on 11 December 2026, ordered by distance to the goals.*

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
    n41["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n42["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n43["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n44["Version 0.5.0<br/><small>Release</small>"]:::neutral
  end
  subgraph rules["Judgment · Rules"]
    n45["Directions<br/><small>Vocabulary</small>"]:::neutral
    n46["As many links as asked<br/><small>Requirement</small>"]:::held
    n47["Criteria of as many links as asked<br/><small>Acceptance criteria</small>"]:::held
    n48["A node never reaches what it must not<br/><small>Requirement</small>"]:::held
    n49["Criteria of a node that never reaches what it must not<br/><small>Acceptance criteria</small>"]:::held
    n50["A node reaches what it must<br/><small>Requirement</small>"]:::held
    n51["Criteria of a node that reaches what it must<br/><small>Acceptance criteria</small>"]:::held
    n52["Effects a node may not have<br/><small>Requirement</small>"]:::held
    n53["Criteria of effects a node may not have<br/><small>Acceptance criteria</small>"]:::held
    n54["Words of a vocabulary<br/><small>Requirement</small>"]:::held
    n55["Criteria of words of a vocabulary<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph scenarios["Judgment · Scenarios"]
    n56["Commands are made for each effect<br/><small>Scenario</small>"]:::held
    n57["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n58["Judged as the language says<br/><small>Scenario</small>"]:::held
    n59["Judged strictly<br/><small>Scenario</small>"]:::held
    n60["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n61["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n62["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n63["Strict<br/><small>Environment</small>"]:::neutral
    n64["Judged strictly<br/><small>Technical choice</small>"]:::held
    n65["Test<br/><small>Environment</small>"]:::neutral
    n66["The language the library speaks<br/><small>Decision</small>"]:::neutral
  end
  subgraph sdlc["Judgment · SDLC"]
    n67["Its code verified<br/><small>Obligation</small>"]:::neutral
    n68["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n69["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n70["The next version<br/><small>Shipment</small>"]:::unknown
    n71["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n72["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n73["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n74["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n75["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n76["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n77["The judgment<br/><small>Artefact</small>"]:::unknown
    n78["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Judgment · What it takes"]
    n79["Browser<br/><small>Environment</small>"]:::neutral
    n80["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n81["Local<br/><small>Environment</small>"]:::neutral
    n82["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n83["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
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
  n41 -->|Serves| n35
  n41 -->|Serves| n36
  n41 -->|Serves| n37
  n41 -->|Serves| n38
  n41 -->|Serves| n39
  n42 -->|Serves| n35
  n42 -->|Serves| n36
  n42 -->|Serves| n37
  n42 -->|Serves| n38
  n42 -->|Serves| n39
  n43 -->|Serves| n35
  n43 -->|Serves| n36
  n43 -->|Serves| n37
  n43 -->|Serves| n38
  n43 -->|Serves| n39
  n44 -->|Serves| n35
  n44 -->|Serves| n36
  n44 -->|Serves| n37
  n44 -->|Serves| n38
  n44 -->|Serves| n39
  n45 -->|Serves| n38
  n46 -->|Refines| n38
  n47 -->|Accepts| n46
  n48 -->|Refines| n38
  n49 -->|Accepts| n48
  n50 -->|Refines| n38
  n51 -->|Accepts| n50
  n52 -->|Refines| n38
  n53 -->|Accepts| n52
  n54 -->|Refines| n38
  n55 -->|Accepts| n54
  n56 -->|Verifies| n0
  n56 -->|In| n65
  n56 -->|Depends on| n0
  n56 -->|Depends on| n1
  n56 -->|Depends on| n62
  n56 -->|Depends on| n61
  n57 -->|Serves| n37
  n57 -->|Serves| n35
  n57 -->|Applied by| n60
  n57 -->|Applied by| n64
  n58 -->|Verifies| n3
  n58 -->|In| n65
  n58 -->|Depends on| n5
  n58 -->|Depends on| n61
  n59 -->|Verifies| n4
  n59 -->|In| n63
  n59 -->|Depends on| n5
  n59 -->|Depends on| n61
  n60 -->|Chooses| n3
  n60 -->|In| n65
  n60 -->|Serves| n37
  n61 -->|Written in| n66
  n64 -->|Chooses| n4
  n64 -->|In| n63
  n64 -->|Serves| n37
  n67 -->|Applies the family| n27
  n67 -->|Serves| n39
  n68 -->|Applies the family| n8
  n68 -->|Serves| n39
  n69 -->|Serves| n39
  n69 -->|Applied by| n71
  n70 -->|Ships| n77
  n70 -->|Follows the policy| n78
  n71 -->|In| n81
  n72 -->|Applies the family| n23
  n72 -->|Serves| n39
  n74 -->|Runs elsewhere| n70
  n74 -->|Its writer's settings| n73
  n75 -->|Applies the family| n25
  n75 -->|Serves| n39
  n76 -->|Ships| n74
  n78 -->|Its obligations| n67
  n78 -->|Its obligations| n75
  n78 -->|Its obligations| n68
  n78 -->|Its obligations| n72
  n80 -->|In| n81
  n82 -->|In| n79
  n83 -->|Serves| n39
  n83 -->|Applied by| n80
  n83 -->|Applied by| n82
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
