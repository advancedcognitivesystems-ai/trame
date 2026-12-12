# Layers

*The graph in force on 12 December 2026, ordered by distance to the goals.*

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
    n15["Whether a project publishes a part<br/><small>Requirement</small>"]:::held
    n16["Criteria of the parts a project publishes<br/><small>Acceptance criteria</small>"]:::held
    n17["The artefacts a shipment ships were shipped first by those that precede it<br/><small>Requirement</small>"]:::held
    n18["Criteria of the stages<br/><small>Acceptance criteria</small>"]:::held
    n19["What people decided is published<br/><small>Requirement</small>"]:::held
    n20["Criteria of what is published<br/><small>Acceptance criteria</small>"]:::held
    n21["The data a shipment carries is reviewed<br/><small>Requirement</small>"]:::held
    n22["Criteria of the data reviewed<br/><small>Acceptance criteria</small>"]:::held
    n23["The project's rules hold<br/><small>Requirement</small>"]:::held
    n24["Criteria of the rules held<br/><small>Acceptance criteria</small>"]:::held
    n25["The packages a shipment uses are safe<br/><small>Requirement</small>"]:::held
    n26["Criteria of the packages safe<br/><small>Acceptance criteria</small>"]:::held
    n27["The product a shipment serves holds<br/><small>Requirement</small>"]:::held
    n28["Criteria of the product served<br/><small>Acceptance criteria</small>"]:::held
    n29["The code a shipment ships is verified<br/><small>Requirement</small>"]:::held
    n30["Criteria of the code verified<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph packages["Judgment · Packages"]
    n31["commands<br/><small>Package</small>"]:::neutral
    n32["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n33["documents<br/><small>Package</small>"]:::neutral
    n34["Trame<br/><small>Package</small>"]:::neutral
    n35["The people of the repository<br/><small>Package</small>"]:::neutral
    n36["std<br/><small>Package</small>"]:::neutral
  end
  subgraph product["Judgment · Product"]
    n37["What code may do, said once<br/><small>Goal</small>"]:::neutral
    n38["Evidence holds what it says<br/><small>Goal</small>"]:::neutral
    n39["Each project judges as hard as it wants<br/><small>Goal</small>"]:::neutral
    n40["Rules applied, not written again<br/><small>Goal</small>"]:::neutral
    n41["Versions that hold<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Judgment · Releases"]
    n42["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n43["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n44["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n45["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n46["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n47["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n48["Version 0.6.1<br/><small>Release</small>"]:::neutral
  end
  subgraph rules["Judgment · Rules"]
    n49["Directions<br/><small>Vocabulary</small>"]:::neutral
    n50["As many links as asked<br/><small>Requirement</small>"]:::held
    n51["Criteria of as many links as asked<br/><small>Acceptance criteria</small>"]:::held
    n52["A node never reaches what it must not<br/><small>Requirement</small>"]:::held
    n53["Criteria of a node that never reaches what it must not<br/><small>Acceptance criteria</small>"]:::held
    n54["A node reaches what it must<br/><small>Requirement</small>"]:::held
    n55["Criteria of a node that reaches what it must<br/><small>Acceptance criteria</small>"]:::held
    n56["Effects a node may not have<br/><small>Requirement</small>"]:::held
    n57["Criteria of effects a node may not have<br/><small>Acceptance criteria</small>"]:::held
    n58["Words of a vocabulary<br/><small>Requirement</small>"]:::held
    n59["Criteria of words of a vocabulary<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph scenarios["Judgment · Scenarios"]
    n60["Commands are made for each effect<br/><small>Scenario</small>"]:::held
    n61["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n62["Judged as the language says<br/><small>Scenario</small>"]:::held
    n63["Judged strictly<br/><small>Scenario</small>"]:::held
    n64["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n65["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n66["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n67["Strict<br/><small>Environment</small>"]:::neutral
    n68["Judged strictly<br/><small>Technical choice</small>"]:::held
    n69["Test<br/><small>Environment</small>"]:::neutral
    n70["The language the library speaks<br/><small>Decision</small>"]:::neutral
  end
  subgraph sdlc["Judgment · SDLC"]
    n71["Its code verified<br/><small>Obligation</small>"]:::neutral
    n72["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n73["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n74["The next version<br/><small>Shipment</small>"]:::unknown
    n75["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n76["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n77["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n78["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n79["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n80["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n81["What it states, published<br/><small>Obligation</small>"]:::neutral
    n82["The judgment<br/><small>Artefact</small>"]:::unknown
    n83["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Judgment · What it takes"]
    n84["Browser<br/><small>Environment</small>"]:::neutral
    n85["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n86["Local<br/><small>Environment</small>"]:::neutral
    n87["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n88["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  n0 -->|Serves| n37
  n0 -->|Depends on| n1
  n1 -->|Serves| n37
  n3 -->|Serves| n39
  n3 -->|Implements| n5
  n3 -->|Depends on| n7
  n4 -->|Serves| n39
  n4 -->|Implements| n5
  n4 -->|Depends on| n7
  n6 -->|Serves| n39
  n6 -->|Applied by| n7
  n6 -->|Applied by| n5
  n6 -->|Applied by| n3
  n6 -->|Applied by| n4
  n7 -->|Serves| n39
  n8 -->|Refines| n40
  n9 -->|Accepts| n8
  n10 -->|Refines| n40
  n11 -->|Accepts| n10
  n12 -->|Serves| n40
  n13 -->|Refines| n40
  n14 -->|Accepts| n13
  n15 -->|Refines| n40
  n16 -->|Accepts| n15
  n17 -->|Refines| n40
  n18 -->|Accepts| n17
  n19 -->|Refines| n40
  n19 -->|Depends on| n15
  n20 -->|Accepts| n19
  n21 -->|Refines| n40
  n22 -->|Accepts| n21
  n23 -->|Refines| n40
  n24 -->|Accepts| n23
  n25 -->|Refines| n40
  n26 -->|Accepts| n25
  n27 -->|Refines| n40
  n28 -->|Accepts| n27
  n29 -->|Refines| n40
  n30 -->|Accepts| n29
  n31 -->|Serves| n41
  n32 -->|Serves| n41
  n33 -->|Serves| n41
  n34 -->|Serves| n41
  n35 -->|Serves| n41
  n36 -->|Serves| n41
  n42 -->|Serves| n37
  n42 -->|Serves| n38
  n42 -->|Serves| n39
  n42 -->|Serves| n40
  n42 -->|Serves| n41
  n43 -->|Serves| n37
  n43 -->|Serves| n38
  n43 -->|Serves| n39
  n43 -->|Serves| n40
  n43 -->|Serves| n41
  n44 -->|Serves| n37
  n44 -->|Serves| n38
  n44 -->|Serves| n39
  n44 -->|Serves| n40
  n44 -->|Serves| n41
  n45 -->|Serves| n37
  n45 -->|Serves| n38
  n45 -->|Serves| n39
  n45 -->|Serves| n40
  n45 -->|Serves| n41
  n46 -->|Serves| n37
  n46 -->|Serves| n38
  n46 -->|Serves| n39
  n46 -->|Serves| n40
  n46 -->|Serves| n41
  n47 -->|Serves| n37
  n47 -->|Serves| n38
  n47 -->|Serves| n39
  n47 -->|Serves| n40
  n47 -->|Serves| n41
  n48 -->|Serves| n37
  n48 -->|Serves| n38
  n48 -->|Serves| n39
  n48 -->|Serves| n40
  n48 -->|Serves| n41
  n49 -->|Serves| n40
  n50 -->|Refines| n40
  n51 -->|Accepts| n50
  n52 -->|Refines| n40
  n53 -->|Accepts| n52
  n54 -->|Refines| n40
  n55 -->|Accepts| n54
  n56 -->|Refines| n40
  n57 -->|Accepts| n56
  n58 -->|Refines| n40
  n59 -->|Accepts| n58
  n60 -->|Verifies| n0
  n60 -->|In| n69
  n60 -->|Depends on| n0
  n60 -->|Depends on| n1
  n60 -->|Depends on| n66
  n60 -->|Depends on| n65
  n61 -->|Serves| n39
  n61 -->|Serves| n37
  n61 -->|Applied by| n64
  n61 -->|Applied by| n68
  n62 -->|Verifies| n3
  n62 -->|In| n69
  n62 -->|Depends on| n5
  n62 -->|Depends on| n65
  n63 -->|Verifies| n4
  n63 -->|In| n67
  n63 -->|Depends on| n5
  n63 -->|Depends on| n65
  n64 -->|Chooses| n3
  n64 -->|In| n69
  n64 -->|Serves| n39
  n65 -->|Written in| n70
  n68 -->|Chooses| n4
  n68 -->|In| n67
  n68 -->|Serves| n39
  n71 -->|Applies the family| n29
  n71 -->|Serves| n41
  n72 -->|Applies the family| n8
  n72 -->|Serves| n41
  n73 -->|Serves| n41
  n73 -->|Applied by| n75
  n74 -->|Ships| n82
  n74 -->|Follows the policy| n83
  n75 -->|In| n86
  n76 -->|Applies the family| n25
  n76 -->|Serves| n41
  n78 -->|Runs elsewhere| n74
  n78 -->|Its writer's settings| n77
  n79 -->|Applies the family| n27
  n79 -->|Serves| n41
  n80 -->|Ships| n78
  n81 -->|Applies the family| n19
  n81 -->|Serves| n41
  n83 -->|Its obligations| n71
  n83 -->|Its obligations| n79
  n83 -->|Its obligations| n72
  n83 -->|Its obligations| n76
  n83 -->|Its obligations| n81
  n85 -->|In| n86
  n87 -->|In| n84
  n88 -->|Serves| n41
  n88 -->|Applied by| n85
  n88 -->|Applied by| n87
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
