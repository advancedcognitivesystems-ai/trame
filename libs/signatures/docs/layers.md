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
    n50["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n51["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n52["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n53["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n54["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n55["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n56["What it states, published<br/><small>Obligation</small>"]:::neutral
    n57["The library of signatures<br/><small>Artefact</small>"]:::held
    n58["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph seals["Signatures · Seals"]
    n59["Attribution<br/><small>Implementation</small>"]:::held
    n60["Attribution, checked<br/><small>Implementation</small>"]:::held
    n61["What a seal covers<br/><small>Function</small>"]:::held
    n62["What evidence is signed for<br/><small>Decision</small>"]:::neutral
    n63["Git's signing of commits<br/><small>Standard</small>"]:::neutral
    n64["Git's key for signing<br/><small>Implementation</small>"]:::held
    n65["The key at hand, in memory<br/><small>Function</small>"]:::held
    n66["The key a scenario gives<br/><small>Port</small>"]:::neutral
    n67["The checks of seals<br/><small>Port</small>"]:::neutral
    n68["Evidence sealed as its project chooses<br/><small>Architecture decision</small>"]:::held
    n69["The ways of sealing<br/><small>Vocabulary</small>"]:::neutral
    n70["Signatures<br/><small>Port</small>"]:::neutral
    n71["The key at hand<br/><small>Port</small>"]:::neutral
    n72["SSH signatures, checked<br/><small>Implementation</small>"]:::held
    n73["SSH signatures<br/><small>Standard</small>"]:::neutral
    n74["Signed by SSH key<br/><small>Implementation</small>"]:::held
  end
  subgraph taken["Signatures · What it takes"]
    n75["Browser<br/><small>Environment</small>"]:::neutral
    n76["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n77["The library's keys command<br/><small>Technical choice</small>"]:::held
    n78["Local<br/><small>Environment</small>"]:::neutral
    n79["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n80["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph words["Signatures · Words"]
    n81["The language of the library's words<br/><small>Decision</small>"]:::neutral
  end
  n1 -->|Verifies| n24
  n1 -->|Verifies| n7
  n1 -->|Verifies| n10
  n1 -->|In| n45
  n1 -->|Depends on| n24
  n1 -->|Depends on| n8
  n1 -->|Depends on| n25
  n1 -->|Depends on| n2
  n2 -->|Written in| n81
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
  n25 -->|Written in| n81
  n25 -->|Depends on| n81
  n28 -->|Implements| n26
  n28 -->|Depends on| n21
  n28 -->|Depends on| n73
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
  n33 -->|Chooses| n60
  n33 -->|Chooses| n72
  n33 -->|In| n45
  n33 -->|Serves| n19
  n34 -->|Verifies| n64
  n34 -->|In| n38
  n34 -->|Depends on| n71
  n34 -->|Depends on| n73
  n34 -->|Depends on| n40
  n35 -->|Chooses| n64
  n35 -->|In| n38
  n35 -->|Serves| n19
  n36 -->|Chooses| n65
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
  n40 -->|Written in| n81
  n41 -->|Chooses| n74
  n41 -->|Chooses| n59
  n41 -->|In| n45
  n41 -->|Serves| n19
  n42 -->|Verifies| n74
  n42 -->|Verifies| n59
  n42 -->|Verifies| n60
  n42 -->|Verifies| n61
  n42 -->|Verifies| n65
  n42 -->|In| n45
  n42 -->|Depends on| n70
  n42 -->|Depends on| n67
  n42 -->|Depends on| n66
  n42 -->|Depends on| n69
  n42 -->|Depends on| n43
  n42 -->|Depends on| n40
  n44 -->|Verifies| n72
  n44 -->|Verifies| n61
  n44 -->|In| n45
  n44 -->|Depends on| n67
  n44 -->|Depends on| n69
  n44 -->|Depends on| n43
  n44 -->|Depends on| n40
  n46 -->|Serves| n20
  n47 -->|Serves| n20
  n48 -->|Serves| n20
  n48 -->|Applied by| n50
  n49 -->|Ships| n57
  n49 -->|Follows the policy| n58
  n50 -->|In| n78
  n51 -->|Serves| n20
  n53 -->|Runs elsewhere| n49
  n53 -->|Its writer's settings| n52
  n54 -->|Serves| n20
  n55 -->|Ships| n53
  n56 -->|Serves| n20
  n58 -->|Its obligations| n46
  n58 -->|Its obligations| n54
  n58 -->|Its obligations| n47
  n58 -->|Its obligations| n51
  n58 -->|Its obligations| n56
  n59 -->|Implements| n70
  n59 -->|Depends on| n61
  n59 -->|Depends on| n69
  n60 -->|Implements| n67
  n60 -->|Depends on| n61
  n60 -->|Depends on| n69
  n61 -->|Serves| n19
  n63 -->|Serves| n19
  n64 -->|Implements| n71
  n64 -->|Depends on| n63
  n64 -->|Depends on| n73
  n65 -->|Serves| n19
  n65 -->|Implements| n71
  n65 -->|Implements| n66
  n68 -->|Serves| n19
  n68 -->|Applied by| n70
  n68 -->|Applied by| n67
  n68 -->|Applied by| n69
  n68 -->|Applied by| n59
  n68 -->|Applied by| n60
  n68 -->|Applied by| n71
  n68 -->|Applied by| n64
  n68 -->|Applied by| n74
  n68 -->|Applied by| n72
  n69 -->|Serves| n19
  n72 -->|Implements| n67
  n72 -->|Depends on| n61
  n72 -->|Depends on| n73
  n72 -->|Depends on| n62
  n72 -->|Depends on| n69
  n73 -->|Serves| n19
  n74 -->|Implements| n70
  n74 -->|Depends on| n61
  n74 -->|Depends on| n71
  n74 -->|Depends on| n73
  n74 -->|Depends on| n62
  n74 -->|Depends on| n69
  n76 -->|In| n78
  n77 -->|Chooses| n24
  n77 -->|Takes| n22
  n77 -->|In| n78
  n77 -->|Serves| n18
  n79 -->|In| n75
  n80 -->|Serves| n20
  n80 -->|Applied by| n76
  n80 -->|Applied by| n79
  n80 -->|Applied by| n77
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
