# Layers

*The graph in force on 16 December 2026, ordered by distance to the goals.*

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
    n27["An entry point says who may call it<br/><small>Architecture decision</small>"]:::held
    n28["The product a shipment serves holds<br/><small>Requirement</small>"]:::held
    n29["Criteria of the product served<br/><small>Acceptance criteria</small>"]:::held
    n30["The code a shipment ships is verified<br/><small>Requirement</small>"]:::held
    n31["Criteria of the code verified<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph packages["Judgment · Packages"]
    n32["commands<br/><small>Package</small>"]:::neutral
    n33["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n34["documents<br/><small>Package</small>"]:::neutral
    n35["Trame<br/><small>Package</small>"]:::neutral
    n36["The people of the repository<br/><small>Package</small>"]:::neutral
    n37["std<br/><small>Package</small>"]:::neutral
  end
  subgraph product["Judgment · Product"]
    n38["What code may do, said once<br/><small>Goal</small>"]:::neutral
    n39["Evidence holds what it says<br/><small>Goal</small>"]:::neutral
    n40["Each project judges as hard as it wants<br/><small>Goal</small>"]:::neutral
    n41["Rules applied, not written again<br/><small>Goal</small>"]:::neutral
    n42["Versions that hold<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Judgment · Releases"]
    n43["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n44["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n45["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n46["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n47["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n48["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n49["Version 0.6.1<br/><small>Release</small>"]:::neutral
    n50["Version 0.6.2<br/><small>Release</small>"]:::neutral
    n51["Version 0.7.0<br/><small>Release</small>"]:::neutral
  end
  subgraph rules["Judgment · Rules"]
    n52["Directions<br/><small>Vocabulary</small>"]:::neutral
    n53["As many links as asked<br/><small>Requirement</small>"]:::held
    n54["Criteria of as many links as asked<br/><small>Acceptance criteria</small>"]:::held
    n55["A node never reaches what it must not<br/><small>Requirement</small>"]:::held
    n56["Criteria of a node that never reaches what it must not<br/><small>Acceptance criteria</small>"]:::held
    n57["A node reaches what it must<br/><small>Requirement</small>"]:::held
    n58["Criteria of a node that reaches what it must<br/><small>Acceptance criteria</small>"]:::held
    n59["Effects a node may not have<br/><small>Requirement</small>"]:::held
    n60["Criteria of effects a node may not have<br/><small>Acceptance criteria</small>"]:::held
    n61["Words of a vocabulary<br/><small>Requirement</small>"]:::held
    n62["Criteria of words of a vocabulary<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph scenarios["Judgment · Scenarios"]
    n63["Commands are made for each effect<br/><small>Scenario</small>"]:::held
    n64["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n65["Judged as the language says<br/><small>Scenario</small>"]:::held
    n66["Judged strictly<br/><small>Scenario</small>"]:::held
    n67["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n68["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n69["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n70["Strict<br/><small>Environment</small>"]:::neutral
    n71["Judged strictly<br/><small>Technical choice</small>"]:::held
    n72["Test<br/><small>Environment</small>"]:::neutral
    n73["The language the library speaks<br/><small>Decision</small>"]:::neutral
  end
  subgraph sdlc["Judgment · SDLC"]
    n74["Its code verified<br/><small>Obligation</small>"]:::neutral
    n75["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n76["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n77["The next version<br/><small>Shipment</small>"]:::unknown
    n78["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n79["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n80["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n81["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n82["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n83["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n84["What it states, published<br/><small>Obligation</small>"]:::neutral
    n85["The judgment<br/><small>Artefact</small>"]:::unknown
    n86["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Judgment · What it takes"]
    n87["Browser<br/><small>Environment</small>"]:::neutral
    n88["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n89["Local<br/><small>Environment</small>"]:::neutral
    n90["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n91["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  n0 -->|Serves| n38
  n0 -->|Depends on| n1
  n1 -->|Serves| n38
  n3 -->|Serves| n40
  n3 -->|Implements| n5
  n3 -->|Depends on| n7
  n4 -->|Serves| n40
  n4 -->|Implements| n5
  n4 -->|Depends on| n7
  n6 -->|Serves| n40
  n6 -->|Applied by| n7
  n6 -->|Applied by| n5
  n6 -->|Applied by| n3
  n6 -->|Applied by| n4
  n7 -->|Serves| n40
  n8 -->|Refines| n41
  n9 -->|Accepts| n8
  n10 -->|Refines| n41
  n11 -->|Accepts| n10
  n12 -->|Serves| n41
  n13 -->|Refines| n41
  n14 -->|Accepts| n13
  n15 -->|Refines| n41
  n16 -->|Accepts| n15
  n17 -->|Refines| n41
  n18 -->|Accepts| n17
  n19 -->|Refines| n41
  n19 -->|Depends on| n15
  n20 -->|Accepts| n19
  n21 -->|Refines| n41
  n22 -->|Accepts| n21
  n23 -->|Refines| n41
  n24 -->|Accepts| n23
  n25 -->|Refines| n41
  n26 -->|Accepts| n25
  n27 -->|Applied by| n13
  n28 -->|Refines| n41
  n29 -->|Accepts| n28
  n30 -->|Refines| n41
  n31 -->|Accepts| n30
  n32 -->|Serves| n42
  n33 -->|Serves| n42
  n34 -->|Serves| n42
  n35 -->|Serves| n42
  n36 -->|Serves| n42
  n37 -->|Serves| n42
  n43 -->|Serves| n38
  n43 -->|Serves| n39
  n43 -->|Serves| n40
  n43 -->|Serves| n41
  n43 -->|Serves| n42
  n44 -->|Serves| n38
  n44 -->|Serves| n39
  n44 -->|Serves| n40
  n44 -->|Serves| n41
  n44 -->|Serves| n42
  n45 -->|Serves| n38
  n45 -->|Serves| n39
  n45 -->|Serves| n40
  n45 -->|Serves| n41
  n45 -->|Serves| n42
  n46 -->|Serves| n38
  n46 -->|Serves| n39
  n46 -->|Serves| n40
  n46 -->|Serves| n41
  n46 -->|Serves| n42
  n47 -->|Serves| n38
  n47 -->|Serves| n39
  n47 -->|Serves| n40
  n47 -->|Serves| n41
  n47 -->|Serves| n42
  n48 -->|Serves| n38
  n48 -->|Serves| n39
  n48 -->|Serves| n40
  n48 -->|Serves| n41
  n48 -->|Serves| n42
  n49 -->|Serves| n38
  n49 -->|Serves| n39
  n49 -->|Serves| n40
  n49 -->|Serves| n41
  n49 -->|Serves| n42
  n50 -->|Serves| n38
  n50 -->|Serves| n39
  n50 -->|Serves| n40
  n50 -->|Serves| n41
  n50 -->|Serves| n42
  n51 -->|Serves| n38
  n51 -->|Serves| n39
  n51 -->|Serves| n40
  n51 -->|Serves| n41
  n51 -->|Serves| n42
  n52 -->|Serves| n41
  n53 -->|Refines| n41
  n54 -->|Accepts| n53
  n55 -->|Refines| n41
  n56 -->|Accepts| n55
  n57 -->|Refines| n41
  n58 -->|Accepts| n57
  n59 -->|Refines| n41
  n60 -->|Accepts| n59
  n61 -->|Refines| n41
  n62 -->|Accepts| n61
  n63 -->|Verifies| n0
  n63 -->|In| n72
  n63 -->|Depends on| n0
  n63 -->|Depends on| n1
  n63 -->|Depends on| n69
  n63 -->|Depends on| n68
  n64 -->|Serves| n40
  n64 -->|Serves| n38
  n64 -->|Applied by| n67
  n64 -->|Applied by| n71
  n65 -->|Verifies| n3
  n65 -->|In| n72
  n65 -->|Depends on| n5
  n65 -->|Depends on| n68
  n66 -->|Verifies| n4
  n66 -->|In| n70
  n66 -->|Depends on| n5
  n66 -->|Depends on| n68
  n67 -->|Chooses| n3
  n67 -->|In| n72
  n67 -->|Serves| n40
  n68 -->|Written in| n73
  n71 -->|Chooses| n4
  n71 -->|In| n70
  n71 -->|Serves| n40
  n74 -->|Applies the family| n30
  n74 -->|Serves| n42
  n75 -->|Applies the family| n8
  n75 -->|Serves| n42
  n76 -->|Serves| n42
  n76 -->|Applied by| n78
  n77 -->|Ships| n85
  n77 -->|Follows the policy| n86
  n78 -->|In| n89
  n79 -->|Applies the family| n25
  n79 -->|Serves| n42
  n81 -->|Runs elsewhere| n77
  n81 -->|Its writer's settings| n80
  n82 -->|Applies the family| n28
  n82 -->|Serves| n42
  n83 -->|Ships| n81
  n84 -->|Applies the family| n19
  n84 -->|Serves| n42
  n86 -->|Its obligations| n74
  n86 -->|Its obligations| n82
  n86 -->|Its obligations| n75
  n86 -->|Its obligations| n79
  n86 -->|Its obligations| n84
  n88 -->|In| n89
  n90 -->|In| n87
  n91 -->|Serves| n42
  n91 -->|Applied by| n88
  n91 -->|Applied by| n90
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
