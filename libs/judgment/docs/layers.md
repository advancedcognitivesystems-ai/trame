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
    n52["Version 0.8.0<br/><small>Release</small>"]:::neutral
  end
  subgraph rules["Judgment · Rules"]
    n53["Directions<br/><small>Vocabulary</small>"]:::neutral
    n54["As many links as asked<br/><small>Requirement</small>"]:::held
    n55["Criteria of as many links as asked<br/><small>Acceptance criteria</small>"]:::held
    n56["A node never reaches what it must not<br/><small>Requirement</small>"]:::held
    n57["Criteria of a node that never reaches what it must not<br/><small>Acceptance criteria</small>"]:::held
    n58["A node reaches what it must<br/><small>Requirement</small>"]:::held
    n59["Criteria of a node that reaches what it must<br/><small>Acceptance criteria</small>"]:::held
    n60["Effects a node may not have<br/><small>Requirement</small>"]:::held
    n61["Criteria of effects a node may not have<br/><small>Acceptance criteria</small>"]:::held
    n62["Words of a vocabulary<br/><small>Requirement</small>"]:::held
    n63["Criteria of words of a vocabulary<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph scenarios["Judgment · Scenarios"]
    n64["Commands are made for each effect<br/><small>Scenario</small>"]:::held
    n65["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n66["Judged as the language says<br/><small>Scenario</small>"]:::held
    n67["Judged strictly<br/><small>Scenario</small>"]:::held
    n68["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n69["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n70["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n71["Strict<br/><small>Environment</small>"]:::neutral
    n72["Judged strictly<br/><small>Technical choice</small>"]:::held
    n73["Test<br/><small>Environment</small>"]:::neutral
    n74["The language the library speaks<br/><small>Decision</small>"]:::neutral
  end
  subgraph sdlc["Judgment · SDLC"]
    n75["Its code verified<br/><small>Obligation</small>"]:::neutral
    n76["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n77["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n78["The next version<br/><small>Shipment</small>"]:::held
    n79["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n80["The npm workflow<br/><small>Artefact</small>"]:::unknown
    n81["On npm<br/><small>Shipment</small>"]:::held
    n82["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n83["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n84["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n85["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n86["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n87["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n88["What it states, published<br/><small>Obligation</small>"]:::neutral
    n89["The judgment<br/><small>Artefact</small>"]:::held
    n90["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Judgment · What it takes"]
    n91["Browser<br/><small>Environment</small>"]:::neutral
    n92["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n93["Local<br/><small>Environment</small>"]:::neutral
    n94["The company's names on npm, chosen<br/><small>Technical choice</small>"]:::unknown
    n95["Our names on npm, here<br/><small>Function</small>"]:::unknown
    n96["npm<br/><small>Package</small>"]:::neutral
    n97["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n98["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::held
    n99["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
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
  n52 -->|Serves| n38
  n52 -->|Serves| n39
  n52 -->|Serves| n40
  n52 -->|Serves| n41
  n52 -->|Serves| n42
  n53 -->|Serves| n41
  n54 -->|Refines| n41
  n55 -->|Accepts| n54
  n56 -->|Refines| n41
  n57 -->|Accepts| n56
  n58 -->|Refines| n41
  n59 -->|Accepts| n58
  n60 -->|Refines| n41
  n61 -->|Accepts| n60
  n62 -->|Refines| n41
  n63 -->|Accepts| n62
  n64 -->|Verifies| n0
  n64 -->|In| n73
  n64 -->|Depends on| n0
  n64 -->|Depends on| n1
  n64 -->|Depends on| n70
  n64 -->|Depends on| n69
  n65 -->|Serves| n40
  n65 -->|Serves| n38
  n65 -->|Applied by| n68
  n65 -->|Applied by| n72
  n66 -->|Verifies| n3
  n66 -->|In| n73
  n66 -->|Depends on| n5
  n66 -->|Depends on| n69
  n67 -->|Verifies| n4
  n67 -->|In| n71
  n67 -->|Depends on| n5
  n67 -->|Depends on| n69
  n68 -->|Chooses| n3
  n68 -->|In| n73
  n68 -->|Serves| n40
  n69 -->|Written in| n74
  n72 -->|Chooses| n4
  n72 -->|In| n71
  n72 -->|Serves| n40
  n75 -->|Applies the family| n30
  n75 -->|Serves| n42
  n76 -->|Applies the family| n8
  n76 -->|Serves| n42
  n77 -->|Serves| n42
  n77 -->|Applied by| n82
  n78 -->|Ships| n89
  n78 -->|Follows the policy| n90
  n80 -->|Runs elsewhere| n81
  n80 -->|Its writer's settings| n79
  n81 -->|Ships| n89
  n81 -->|Programs assembled for| n93
  n82 -->|In| n93
  n83 -->|Applies the family| n25
  n83 -->|Serves| n42
  n85 -->|Runs elsewhere| n78
  n85 -->|Its writer's settings| n84
  n86 -->|Applies the family| n28
  n86 -->|Serves| n42
  n87 -->|Ships| n85
  n87 -->|Ships| n80
  n88 -->|Applies the family| n19
  n88 -->|Serves| n42
  n90 -->|Its obligations| n75
  n90 -->|Its obligations| n86
  n90 -->|Its obligations| n76
  n90 -->|Its obligations| n83
  n90 -->|Its obligations| n88
  n92 -->|In| n93
  n94 -->|Chooses| n95
  n94 -->|In| n93
  n95 -->|Serves| n42
  n96 -->|Serves| n42
  n97 -->|In| n91
  n98 -->|In| n93
  n99 -->|Serves| n42
  n99 -->|Applied by| n92
  n99 -->|Applied by| n97
  n99 -->|Applied by| n94
  n99 -->|Applied by| n98
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
