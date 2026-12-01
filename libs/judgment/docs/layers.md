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
  subgraph rules["Judgment · Rules"]
    n40["Directions<br/><small>Vocabulary</small>"]:::neutral
    n41["As many links as asked<br/><small>Requirement</small>"]:::held
    n42["Criteria of as many links as asked<br/><small>Acceptance criteria</small>"]:::held
    n43["A node never reaches what it must not<br/><small>Requirement</small>"]:::held
    n44["Criteria of a node that never reaches what it must not<br/><small>Acceptance criteria</small>"]:::held
    n45["A node reaches what it must<br/><small>Requirement</small>"]:::held
    n46["Criteria of a node that reaches what it must<br/><small>Acceptance criteria</small>"]:::held
    n47["Effects a node may not have<br/><small>Requirement</small>"]:::held
    n48["Criteria of effects a node may not have<br/><small>Acceptance criteria</small>"]:::held
    n49["Words of a vocabulary<br/><small>Requirement</small>"]:::held
    n50["Criteria of words of a vocabulary<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph scenarios["Judgment · Scenarios"]
    n51["Commands are made for each effect<br/><small>Scenario</small>"]:::held
    n52["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n53["Judged as the language says<br/><small>Scenario</small>"]:::held
    n54["Judged strictly<br/><small>Scenario</small>"]:::held
    n55["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n56["A record holds its seal<br/><small>Scenario</small>"]:::held
    n57["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n58["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n59["Sealed by attribution<br/><small>Technical choice</small>"]:::held
    n60["Strict<br/><small>Environment</small>"]:::neutral
    n61["Judged strictly<br/><small>Technical choice</small>"]:::held
    n62["Test<br/><small>Environment</small>"]:::neutral
    n63["The language the library speaks<br/><small>Decision</small>"]:::neutral
  end
  subgraph sdlc["Judgment · SDLC"]
    n64["Its code verified<br/><small>Obligation</small>"]:::neutral
    n65["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n66["The next version<br/><small>Shipment</small>"]:::unknown
    n67["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n68["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n69["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n70["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n71["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n72["The judgment<br/><small>Artefact</small>"]:::unknown
    n73["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph seals["Judgment · Seals"]
    n74["Attribution<br/><small>Implementation</small>"]:::held
    n75["A record is sealed with what it says<br/><small>Architecture decision</small>"]:::held
    n76["Signatures<br/><small>Port</small>"]:::neutral
  end
  subgraph taken["Judgment · What it takes"]
    n77["Browser<br/><small>Environment</small>"]:::neutral
    n78["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n79["Local<br/><small>Environment</small>"]:::neutral
    n80["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n81["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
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
  n40 -->|Serves| n38
  n41 -->|Refines| n38
  n42 -->|Accepts| n41
  n43 -->|Refines| n38
  n44 -->|Accepts| n43
  n45 -->|Refines| n38
  n46 -->|Accepts| n45
  n47 -->|Refines| n38
  n48 -->|Accepts| n47
  n49 -->|Refines| n38
  n50 -->|Accepts| n49
  n51 -->|Verifies| n0
  n51 -->|In| n62
  n51 -->|Depends on| n0
  n51 -->|Depends on| n1
  n51 -->|Depends on| n58
  n51 -->|Depends on| n57
  n52 -->|Serves| n37
  n52 -->|Serves| n35
  n52 -->|Applied by| n55
  n52 -->|Applied by| n61
  n52 -->|Applied by| n59
  n53 -->|Verifies| n3
  n53 -->|In| n62
  n53 -->|Depends on| n5
  n53 -->|Depends on| n57
  n54 -->|Verifies| n4
  n54 -->|In| n60
  n54 -->|Depends on| n5
  n54 -->|Depends on| n57
  n55 -->|Chooses| n3
  n55 -->|In| n62
  n55 -->|Serves| n37
  n56 -->|Verifies| n74
  n56 -->|In| n62
  n56 -->|Depends on| n76
  n56 -->|Depends on| n58
  n56 -->|Depends on| n57
  n57 -->|Written in| n63
  n59 -->|Chooses| n74
  n59 -->|In| n62
  n59 -->|Serves| n36
  n61 -->|Chooses| n4
  n61 -->|In| n60
  n61 -->|Serves| n37
  n64 -->|Applies the family| n27
  n64 -->|Serves| n39
  n65 -->|Applies the family| n8
  n65 -->|Serves| n39
  n66 -->|Ships| n72
  n66 -->|Follows the policy| n73
  n67 -->|Applies the family| n23
  n67 -->|Serves| n39
  n69 -->|Runs elsewhere| n66
  n69 -->|Its writer's settings| n68
  n70 -->|Applies the family| n25
  n70 -->|Serves| n39
  n71 -->|Ships| n69
  n73 -->|Its obligations| n64
  n73 -->|Its obligations| n70
  n73 -->|Its obligations| n65
  n73 -->|Its obligations| n67
  n74 -->|Implements| n76
  n75 -->|Serves| n36
  n75 -->|Applied by| n76
  n75 -->|Applied by| n74
  n78 -->|In| n79
  n80 -->|In| n77
  n81 -->|Serves| n39
  n81 -->|Applied by| n78
  n81 -->|Applied by| n80
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
