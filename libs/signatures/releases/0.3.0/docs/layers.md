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
  end
  subgraph scenarios["Signatures · Scenarios"]
    n32["Every way checked<br/><small>Technical choice</small>"]:::held
    n33["Git's key, as the machine has it<br/><small>Scenario</small>"]:::held
    n34["Git's key, read on the machine<br/><small>Technical choice</small>"]:::held
    n35["The key at hand, in memory<br/><small>Technical choice</small>"]:::held
    n36["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n37["On the machine<br/><small>Environment</small>"]:::neutral
    n38["Played on what a project runs<br/><small>Architecture decision</small>"]:::held
    n39["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n40["Sealed as a project would<br/><small>Technical choice</small>"]:::held
    n41["Records sealed in the project's order<br/><small>Scenario</small>"]:::held
    n42["Seals of the scenarios<br/><small>Decision</small>"]:::neutral
    n43["Signatures checked by Node.js<br/><small>Scenario</small>"]:::held
    n44["Test<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Signatures · SDLC"]
    n45["Its code verified<br/><small>Obligation</small>"]:::neutral
    n46["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n47["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n48["The next version<br/><small>Shipment</small>"]:::unknown
    n49["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n50["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n51["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n52["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n53["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n54["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n55["What it states, published<br/><small>Obligation</small>"]:::neutral
    n56["The library of signatures<br/><small>Artefact</small>"]:::unknown
    n57["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph seals["Signatures · Seals"]
    n58["Attribution<br/><small>Implementation</small>"]:::held
    n59["Attribution, checked<br/><small>Implementation</small>"]:::held
    n60["What a seal covers<br/><small>Function</small>"]:::held
    n61["What evidence is signed for<br/><small>Decision</small>"]:::neutral
    n62["Git's signing of commits<br/><small>Standard</small>"]:::neutral
    n63["Git's key for signing<br/><small>Implementation</small>"]:::held
    n64["The key at hand, in memory<br/><small>Function</small>"]:::held
    n65["The key a scenario gives<br/><small>Port</small>"]:::neutral
    n66["The checks of seals<br/><small>Port</small>"]:::neutral
    n67["Evidence sealed as its project chooses<br/><small>Architecture decision</small>"]:::held
    n68["The ways of sealing<br/><small>Vocabulary</small>"]:::neutral
    n69["Signatures<br/><small>Port</small>"]:::neutral
    n70["The key at hand<br/><small>Port</small>"]:::neutral
    n71["SSH signatures, checked<br/><small>Implementation</small>"]:::held
    n72["SSH signatures<br/><small>Standard</small>"]:::neutral
    n73["Signed by SSH key<br/><small>Implementation</small>"]:::held
  end
  subgraph taken["Signatures · What it takes"]
    n74["Browser<br/><small>Environment</small>"]:::neutral
    n75["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n76["The library's keys command<br/><small>Technical choice</small>"]:::held
    n77["Local<br/><small>Environment</small>"]:::neutral
    n78["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n79["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph words["Signatures · Words"]
    n80["The language of the library's words<br/><small>Decision</small>"]:::neutral
  end
  n1 -->|Verifies| n24
  n1 -->|Verifies| n7
  n1 -->|Verifies| n10
  n1 -->|In| n44
  n1 -->|Depends on| n24
  n1 -->|Depends on| n8
  n1 -->|Depends on| n25
  n1 -->|Depends on| n2
  n2 -->|Written in| n80
  n3 -->|In| n44
  n3 -->|Serves| n18
  n4 -->|Verifies| n24
  n4 -->|Verifies| n7
  n4 -->|Verifies| n10
  n4 -->|In| n44
  n4 -->|Depends on| n24
  n4 -->|Depends on| n8
  n4 -->|Depends on| n25
  n4 -->|Depends on| n2
  n5 -->|Chooses| n7
  n5 -->|In| n44
  n5 -->|Serves| n18
  n6 -->|Serves| n18
  n6 -->|Applied by| n3
  n6 -->|Applied by| n9
  n6 -->|Applied by| n5
  n7 -->|Serves| n18
  n7 -->|Implements| n26
  n7 -->|Implements| n8
  n9 -->|Chooses| n10
  n9 -->|In| n44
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
  n25 -->|Written in| n80
  n25 -->|Depends on| n80
  n28 -->|Implements| n26
  n28 -->|Depends on| n21
  n28 -->|Depends on| n72
  n29 -->|Serves| n19
  n29 -->|Serves| n20
  n30 -->|Serves| n19
  n30 -->|Serves| n20
  n31 -->|Serves| n18
  n31 -->|Serves| n19
  n31 -->|Serves| n20
  n32 -->|Chooses| n59
  n32 -->|Chooses| n71
  n32 -->|In| n44
  n32 -->|Serves| n19
  n33 -->|Verifies| n63
  n33 -->|In| n37
  n33 -->|Depends on| n70
  n33 -->|Depends on| n72
  n33 -->|Depends on| n39
  n34 -->|Chooses| n63
  n34 -->|In| n37
  n34 -->|Serves| n19
  n35 -->|Chooses| n64
  n35 -->|In| n44
  n35 -->|Serves| n19
  n36 -->|In| n44
  n36 -->|Serves| n19
  n38 -->|Serves| n19
  n38 -->|Applied by| n36
  n38 -->|Applied by| n40
  n38 -->|Applied by| n32
  n38 -->|Applied by| n35
  n38 -->|Applied by| n34
  n39 -->|Written in| n80
  n40 -->|Chooses| n73
  n40 -->|Chooses| n58
  n40 -->|In| n44
  n40 -->|Serves| n19
  n41 -->|Verifies| n73
  n41 -->|Verifies| n58
  n41 -->|Verifies| n59
  n41 -->|Verifies| n60
  n41 -->|Verifies| n64
  n41 -->|In| n44
  n41 -->|Depends on| n69
  n41 -->|Depends on| n66
  n41 -->|Depends on| n65
  n41 -->|Depends on| n68
  n41 -->|Depends on| n42
  n41 -->|Depends on| n39
  n43 -->|Verifies| n71
  n43 -->|Verifies| n60
  n43 -->|In| n44
  n43 -->|Depends on| n66
  n43 -->|Depends on| n68
  n43 -->|Depends on| n42
  n43 -->|Depends on| n39
  n45 -->|Serves| n20
  n46 -->|Serves| n20
  n47 -->|Serves| n20
  n47 -->|Applied by| n49
  n48 -->|Ships| n56
  n48 -->|Follows the policy| n57
  n49 -->|In| n77
  n50 -->|Serves| n20
  n52 -->|Runs elsewhere| n48
  n52 -->|Its writer's settings| n51
  n53 -->|Serves| n20
  n54 -->|Ships| n52
  n55 -->|Serves| n20
  n57 -->|Its obligations| n45
  n57 -->|Its obligations| n53
  n57 -->|Its obligations| n46
  n57 -->|Its obligations| n50
  n57 -->|Its obligations| n55
  n58 -->|Implements| n69
  n58 -->|Depends on| n60
  n58 -->|Depends on| n68
  n59 -->|Implements| n66
  n59 -->|Depends on| n60
  n59 -->|Depends on| n68
  n60 -->|Serves| n19
  n62 -->|Serves| n19
  n63 -->|Implements| n70
  n63 -->|Depends on| n62
  n63 -->|Depends on| n72
  n64 -->|Serves| n19
  n64 -->|Implements| n70
  n64 -->|Implements| n65
  n67 -->|Serves| n19
  n67 -->|Applied by| n69
  n67 -->|Applied by| n66
  n67 -->|Applied by| n68
  n67 -->|Applied by| n58
  n67 -->|Applied by| n59
  n67 -->|Applied by| n70
  n67 -->|Applied by| n63
  n67 -->|Applied by| n73
  n67 -->|Applied by| n71
  n68 -->|Serves| n19
  n71 -->|Implements| n66
  n71 -->|Depends on| n60
  n71 -->|Depends on| n72
  n71 -->|Depends on| n61
  n71 -->|Depends on| n68
  n72 -->|Serves| n19
  n73 -->|Implements| n69
  n73 -->|Depends on| n60
  n73 -->|Depends on| n70
  n73 -->|Depends on| n72
  n73 -->|Depends on| n61
  n73 -->|Depends on| n68
  n75 -->|In| n77
  n76 -->|Chooses| n24
  n76 -->|Takes| n22
  n76 -->|In| n77
  n76 -->|Serves| n18
  n78 -->|In| n74
  n79 -->|Serves| n20
  n79 -->|Applied by| n75
  n79 -->|Applied by| n78
  n79 -->|Applied by| n76
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
