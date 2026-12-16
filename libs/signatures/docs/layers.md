# Layers

*The graph in force on 16 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph keys["Signatures · Scenarios of the keys"]
    n0["The project whose people sign<br/><small>Decision</small>"]:::neutral
    n1["Keys as their people publish them<br/><small>Scenario</small>"]:::held
    n2["What the scenarios of the keys check<br/><small>Message catalog</small>"]:::neutral
    n3["Compiled by the engine that plays them<br/><small>Technical choice</small>"]:::held
    n4["Keys not as published<br/><small>Scenario</small>"]:::held
    n5["Keys published in the scenarios<br/><small>Technical choice</small>"]:::held
    n6["Played on a graph, published in memory<br/><small>Architecture decision</small>"]:::held
    n7["Keys published in memory<br/><small>Function</small>"]:::held
    n8["The keys a scenario publishes<br/><small>Port</small>"]:::neutral
    n9["Played on the project whose people sign<br/><small>Technical choice</small>"]:::held
    n10["Which project the scenarios compile<br/><small>Function</small>"]:::held
  end
  subgraph packages["Signatures · Packages"]
    n11["commands<br/><small>Package</small>"]:::neutral
    n12["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n13["documents<br/><small>Package</small>"]:::neutral
    n14["The judgment<br/><small>Package</small>"]:::neutral
    n15["Trame<br/><small>Package</small>"]:::neutral
    n16["The people of the repository<br/><small>Package</small>"]:::neutral
    n17["std<br/><small>Package</small>"]:::neutral
  end
  subgraph product["Signatures · Product"]
    n18["Keys as their people publish them<br/><small>Goal</small>"]:::neutral
    n19["Evidence sealed as its project chooses<br/><small>Goal</small>"]:::neutral
    n20["Versions that hold<br/><small>Goal</small>"]:::neutral
  end
  subgraph published["Signatures · Keys published"]
    n21["GitHub's signing keys<br/><small>Standard</small>"]:::neutral
    n22["Keys checked on a machine<br/><small>Technical choice</small>"]:::neutral
    n23["Keys checked where their people publish them<br/><small>Architecture decision</small>"]:::held
    n24["Keys<br/><small>Entry point</small>"]:::held
    n25["What the keys command says<br/><small>Message catalog</small>"]:::neutral
    n26["Where keys are published<br/><small>Port</small>"]:::neutral
    n27["The library's commands<br/><small>Component</small>"]:::neutral
    n28["Signing keys on GitHub<br/><small>Implementation</small>"]:::neutral
  end
  subgraph releases["Signatures · Releases"]
    n29["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n30["Version 0.1.1<br/><small>Release</small>"]:::neutral
    n31["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n32["Version 0.3.0<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["Signatures · Scenarios"]
    n33["Every way checked<br/><small>Technical choice</small>"]:::held
    n34["Git's key, as the machine has it<br/><small>Scenario</small>"]:::held
    n35["Git's key, read on the machine<br/><small>Technical choice</small>"]:::held
    n36["The key at hand, in memory<br/><small>Technical choice</small>"]:::held
    n37["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n38["On the machine<br/><small>Environment</small>"]:::neutral
    n39["Played on what a project runs<br/><small>Architecture decision</small>"]:::held
    n40["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n41["Sealed as a project would<br/><small>Technical choice</small>"]:::held
    n42["Records sealed in the project's order<br/><small>Scenario</small>"]:::held
    n43["Seals of the scenarios<br/><small>Decision</small>"]:::neutral
    n44["Signatures checked by Node.js<br/><small>Scenario</small>"]:::held
    n45["Test<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Signatures · SDLC"]
    n46["Its code verified<br/><small>Obligation</small>"]:::neutral
    n47["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n48["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n49["The next version<br/><small>Shipment</small>"]:::held
    n50["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n51["The npm workflow<br/><small>Artefact</small>"]:::unknown
    n52["On npm<br/><small>Shipment</small>"]:::held
    n53["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n54["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n55["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n56["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n57["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n58["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n59["What it states, published<br/><small>Obligation</small>"]:::neutral
    n60["The library of signatures<br/><small>Artefact</small>"]:::held
    n61["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph seals["Signatures · Seals"]
    n62["Attribution<br/><small>Implementation</small>"]:::held
    n63["Attribution, checked<br/><small>Implementation</small>"]:::held
    n64["What a seal covers<br/><small>Function</small>"]:::held
    n65["What evidence is signed for<br/><small>Decision</small>"]:::neutral
    n66["Git's signing of commits<br/><small>Standard</small>"]:::neutral
    n67["Git's key for signing<br/><small>Implementation</small>"]:::held
    n68["The key at hand, in memory<br/><small>Function</small>"]:::held
    n69["The key a scenario gives<br/><small>Port</small>"]:::neutral
    n70["The checks of seals<br/><small>Port</small>"]:::neutral
    n71["Evidence sealed as its project chooses<br/><small>Architecture decision</small>"]:::held
    n72["The ways of sealing<br/><small>Vocabulary</small>"]:::neutral
    n73["Signatures<br/><small>Port</small>"]:::neutral
    n74["The key at hand<br/><small>Port</small>"]:::neutral
    n75["SSH signatures, checked<br/><small>Implementation</small>"]:::held
    n76["SSH signatures<br/><small>Standard</small>"]:::neutral
    n77["Signed by SSH key<br/><small>Implementation</small>"]:::held
  end
  subgraph taken["Signatures · What it takes"]
    n78["Browser<br/><small>Environment</small>"]:::neutral
    n79["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n80["The library's keys command<br/><small>Technical choice</small>"]:::held
    n81["Local<br/><small>Environment</small>"]:::neutral
    n82["The company's names on npm, chosen<br/><small>Technical choice</small>"]:::unknown
    n83["Our names on npm, here<br/><small>Function</small>"]:::unknown
    n84["npm<br/><small>Package</small>"]:::neutral
    n85["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n86["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::held
    n87["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph words["Signatures · Words"]
    n88["The language of the library's words<br/><small>Decision</small>"]:::neutral
  end
  n1 -->|Verifies| n24
  n1 -->|Verifies| n7
  n1 -->|Verifies| n10
  n1 -->|In| n45
  n1 -->|Depends on| n24
  n1 -->|Depends on| n8
  n1 -->|Depends on| n25
  n1 -->|Depends on| n2
  n2 -->|Written in| n88
  n3 -->|In| n45
  n3 -->|Serves| n18
  n4 -->|Verifies| n24
  n4 -->|Verifies| n7
  n4 -->|Verifies| n10
  n4 -->|In| n45
  n4 -->|Depends on| n24
  n4 -->|Depends on| n8
  n4 -->|Depends on| n25
  n4 -->|Depends on| n2
  n5 -->|Chooses| n7
  n5 -->|In| n45
  n5 -->|Serves| n18
  n6 -->|Serves| n18
  n6 -->|Applied by| n3
  n6 -->|Applied by| n9
  n6 -->|Applied by| n5
  n7 -->|Serves| n18
  n7 -->|Implements| n26
  n7 -->|Implements| n8
  n9 -->|Chooses| n10
  n9 -->|In| n45
  n9 -->|Serves| n18
  n10 -->|Serves| n18
  n10 -->|Depends on| n0
  n11 -->|Serves| n20
  n12 -->|Serves| n20
  n13 -->|Serves| n20
  n14 -->|Serves| n20
  n15 -->|Serves| n20
  n16 -->|Serves| n20
  n17 -->|Serves| n20
  n21 -->|Serves| n18
  n22 -->|Chooses| n24
  n22 -->|Serves| n18
  n23 -->|Serves| n18
  n23 -->|Applied by| n26
  n23 -->|Applied by| n28
  n23 -->|Applied by| n24
  n23 -->|Applied by| n22
  n24 -->|Serves| n18
  n24 -->|Part of| n27
  n24 -->|Depends on| n26
  n24 -->|Depends on| n25
  n25 -->|Written in| n88
  n25 -->|Depends on| n88
  n28 -->|Implements| n26
  n28 -->|Depends on| n21
  n28 -->|Depends on| n76
  n29 -->|Serves| n19
  n29 -->|Serves| n20
  n30 -->|Serves| n19
  n30 -->|Serves| n20
  n31 -->|Serves| n18
  n31 -->|Serves| n19
  n31 -->|Serves| n20
  n32 -->|Serves| n18
  n32 -->|Serves| n19
  n32 -->|Serves| n20
  n33 -->|Chooses| n63
  n33 -->|Chooses| n75
  n33 -->|In| n45
  n33 -->|Serves| n19
  n34 -->|Verifies| n67
  n34 -->|In| n38
  n34 -->|Depends on| n74
  n34 -->|Depends on| n76
  n34 -->|Depends on| n40
  n35 -->|Chooses| n67
  n35 -->|In| n38
  n35 -->|Serves| n19
  n36 -->|Chooses| n68
  n36 -->|In| n45
  n36 -->|Serves| n19
  n37 -->|In| n45
  n37 -->|Serves| n19
  n39 -->|Serves| n19
  n39 -->|Applied by| n37
  n39 -->|Applied by| n41
  n39 -->|Applied by| n33
  n39 -->|Applied by| n36
  n39 -->|Applied by| n35
  n40 -->|Written in| n88
  n41 -->|Chooses| n77
  n41 -->|Chooses| n62
  n41 -->|In| n45
  n41 -->|Serves| n19
  n42 -->|Verifies| n77
  n42 -->|Verifies| n62
  n42 -->|Verifies| n63
  n42 -->|Verifies| n64
  n42 -->|Verifies| n68
  n42 -->|In| n45
  n42 -->|Depends on| n73
  n42 -->|Depends on| n70
  n42 -->|Depends on| n69
  n42 -->|Depends on| n72
  n42 -->|Depends on| n43
  n42 -->|Depends on| n40
  n44 -->|Verifies| n75
  n44 -->|Verifies| n64
  n44 -->|In| n45
  n44 -->|Depends on| n70
  n44 -->|Depends on| n72
  n44 -->|Depends on| n43
  n44 -->|Depends on| n40
  n46 -->|Serves| n20
  n47 -->|Serves| n20
  n48 -->|Serves| n20
  n48 -->|Applied by| n53
  n49 -->|Ships| n60
  n49 -->|Follows the policy| n61
  n51 -->|Runs elsewhere| n52
  n51 -->|Its writer's settings| n50
  n52 -->|Ships| n60
  n52 -->|Programs assembled for| n81
  n53 -->|In| n81
  n54 -->|Serves| n20
  n56 -->|Runs elsewhere| n49
  n56 -->|Its writer's settings| n55
  n57 -->|Serves| n20
  n58 -->|Ships| n56
  n58 -->|Ships| n51
  n59 -->|Serves| n20
  n61 -->|Its obligations| n46
  n61 -->|Its obligations| n57
  n61 -->|Its obligations| n47
  n61 -->|Its obligations| n54
  n61 -->|Its obligations| n59
  n62 -->|Implements| n73
  n62 -->|Depends on| n64
  n62 -->|Depends on| n72
  n63 -->|Implements| n70
  n63 -->|Depends on| n64
  n63 -->|Depends on| n72
  n64 -->|Serves| n19
  n66 -->|Serves| n19
  n67 -->|Implements| n74
  n67 -->|Depends on| n66
  n67 -->|Depends on| n76
  n68 -->|Serves| n19
  n68 -->|Implements| n74
  n68 -->|Implements| n69
  n71 -->|Serves| n19
  n71 -->|Applied by| n73
  n71 -->|Applied by| n70
  n71 -->|Applied by| n72
  n71 -->|Applied by| n62
  n71 -->|Applied by| n63
  n71 -->|Applied by| n74
  n71 -->|Applied by| n67
  n71 -->|Applied by| n77
  n71 -->|Applied by| n75
  n72 -->|Serves| n19
  n75 -->|Implements| n70
  n75 -->|Depends on| n64
  n75 -->|Depends on| n76
  n75 -->|Depends on| n65
  n75 -->|Depends on| n72
  n76 -->|Serves| n19
  n77 -->|Implements| n73
  n77 -->|Depends on| n64
  n77 -->|Depends on| n74
  n77 -->|Depends on| n76
  n77 -->|Depends on| n65
  n77 -->|Depends on| n72
  n79 -->|In| n81
  n80 -->|Chooses| n24
  n80 -->|Takes| n22
  n80 -->|In| n81
  n80 -->|Serves| n18
  n82 -->|Chooses| n83
  n82 -->|In| n81
  n83 -->|Serves| n20
  n84 -->|Serves| n20
  n85 -->|In| n78
  n86 -->|In| n81
  n87 -->|Serves| n20
  n87 -->|Applied by| n79
  n87 -->|Applied by| n85
  n87 -->|Applied by| n80
  n87 -->|Applied by| n82
  n87 -->|Applied by| n86
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
