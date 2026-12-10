# Layers

*The graph in force on 10 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph packages["Signatures · Packages"]
    n0["commands<br/><small>Package</small>"]:::neutral
    n1["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n2["documents<br/><small>Package</small>"]:::neutral
    n3["The judgment<br/><small>Package</small>"]:::neutral
    n4["Trame<br/><small>Package</small>"]:::neutral
    n5["The people of the repository<br/><small>Package</small>"]:::neutral
    n6["std<br/><small>Package</small>"]:::neutral
  end
  subgraph product["Signatures · Product"]
    n7["Evidence sealed as its project chooses<br/><small>Goal</small>"]:::neutral
    n8["Versions that hold<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Signatures · Releases"]
    n9["Version 0.1.0<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["Signatures · Scenarios"]
    n10["Every way checked<br/><small>Technical choice</small>"]:::held
    n11["Git's key, as the machine has it<br/><small>Scenario</small>"]:::held
    n12["Git's key, read on the machine<br/><small>Technical choice</small>"]:::held
    n13["The key at hand, in memory<br/><small>Technical choice</small>"]:::held
    n14["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n15["On the machine<br/><small>Environment</small>"]:::neutral
    n16["Played on what a project runs<br/><small>Architecture decision</small>"]:::held
    n17["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n18["Sealed as a project would<br/><small>Technical choice</small>"]:::held
    n19["Records sealed in the project's order<br/><small>Scenario</small>"]:::held
    n20["Seals of the scenarios<br/><small>Decision</small>"]:::neutral
    n21["Signatures checked by Node.js<br/><small>Scenario</small>"]:::held
    n22["Test<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Signatures · SDLC"]
    n23["Its code verified<br/><small>Obligation</small>"]:::neutral
    n24["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n25["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n26["The next version<br/><small>Shipment</small>"]:::unknown
    n27["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n28["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n29["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n30["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n31["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n32["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n33["The library of signatures<br/><small>Artefact</small>"]:::unknown
    n34["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph seals["Signatures · Seals"]
    n35["Attribution<br/><small>Implementation</small>"]:::held
    n36["Attribution, checked<br/><small>Implementation</small>"]:::held
    n37["What a seal covers<br/><small>Function</small>"]:::held
    n38["What evidence is signed for<br/><small>Decision</small>"]:::neutral
    n39["Git's signing of commits<br/><small>Standard</small>"]:::neutral
    n40["Git's key for signing<br/><small>Implementation</small>"]:::held
    n41["The key at hand, in memory<br/><small>Function</small>"]:::held
    n42["The key a scenario gives<br/><small>Port</small>"]:::neutral
    n43["The checks of seals<br/><small>Port</small>"]:::neutral
    n44["Evidence sealed as its project chooses<br/><small>Architecture decision</small>"]:::held
    n45["The ways of sealing<br/><small>Vocabulary</small>"]:::neutral
    n46["Signatures<br/><small>Port</small>"]:::neutral
    n47["The key at hand<br/><small>Port</small>"]:::neutral
    n48["SSH signatures, checked<br/><small>Implementation</small>"]:::held
    n49["SSH signatures<br/><small>Standard</small>"]:::neutral
    n50["Signed by SSH key<br/><small>Implementation</small>"]:::held
  end
  subgraph taken["Signatures · What it takes"]
    n51["Browser<br/><small>Environment</small>"]:::neutral
    n52["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n53["Local<br/><small>Environment</small>"]:::neutral
    n54["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n55["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph words["Signatures · Words"]
    n56["The language of the library's words<br/><small>Decision</small>"]:::neutral
  end
  n0 -->|Serves| n8
  n1 -->|Serves| n8
  n2 -->|Serves| n8
  n3 -->|Serves| n8
  n4 -->|Serves| n8
  n5 -->|Serves| n8
  n6 -->|Serves| n8
  n9 -->|Serves| n7
  n9 -->|Serves| n8
  n10 -->|Chooses| n36
  n10 -->|Chooses| n48
  n10 -->|In| n22
  n10 -->|Serves| n7
  n11 -->|Verifies| n40
  n11 -->|In| n15
  n11 -->|Depends on| n47
  n11 -->|Depends on| n49
  n11 -->|Depends on| n17
  n12 -->|Chooses| n40
  n12 -->|In| n15
  n12 -->|Serves| n7
  n13 -->|Chooses| n41
  n13 -->|In| n22
  n13 -->|Serves| n7
  n14 -->|In| n22
  n14 -->|Serves| n7
  n16 -->|Serves| n7
  n16 -->|Applied by| n14
  n16 -->|Applied by| n18
  n16 -->|Applied by| n10
  n16 -->|Applied by| n13
  n16 -->|Applied by| n12
  n17 -->|Written in| n56
  n18 -->|Chooses| n50
  n18 -->|Chooses| n35
  n18 -->|In| n22
  n18 -->|Serves| n7
  n19 -->|Verifies| n50
  n19 -->|Verifies| n35
  n19 -->|Verifies| n36
  n19 -->|Verifies| n37
  n19 -->|Verifies| n41
  n19 -->|In| n22
  n19 -->|Depends on| n46
  n19 -->|Depends on| n43
  n19 -->|Depends on| n42
  n19 -->|Depends on| n45
  n19 -->|Depends on| n20
  n19 -->|Depends on| n17
  n21 -->|Verifies| n48
  n21 -->|Verifies| n37
  n21 -->|In| n22
  n21 -->|Depends on| n43
  n21 -->|Depends on| n45
  n21 -->|Depends on| n20
  n21 -->|Depends on| n17
  n23 -->|Serves| n8
  n24 -->|Serves| n8
  n25 -->|Serves| n8
  n25 -->|Applied by| n27
  n26 -->|Ships| n33
  n26 -->|Follows the policy| n34
  n27 -->|In| n53
  n28 -->|Serves| n8
  n30 -->|Runs elsewhere| n26
  n30 -->|Its writer's settings| n29
  n31 -->|Serves| n8
  n32 -->|Ships| n30
  n34 -->|Its obligations| n23
  n34 -->|Its obligations| n31
  n34 -->|Its obligations| n24
  n34 -->|Its obligations| n28
  n35 -->|Implements| n46
  n35 -->|Depends on| n37
  n35 -->|Depends on| n45
  n36 -->|Implements| n43
  n36 -->|Depends on| n37
  n36 -->|Depends on| n45
  n37 -->|Serves| n7
  n39 -->|Serves| n7
  n40 -->|Implements| n47
  n40 -->|Depends on| n39
  n40 -->|Depends on| n49
  n41 -->|Serves| n7
  n41 -->|Implements| n47
  n41 -->|Implements| n42
  n44 -->|Serves| n7
  n44 -->|Applied by| n46
  n44 -->|Applied by| n43
  n44 -->|Applied by| n45
  n44 -->|Applied by| n35
  n44 -->|Applied by| n36
  n44 -->|Applied by| n47
  n44 -->|Applied by| n40
  n44 -->|Applied by| n50
  n44 -->|Applied by| n48
  n45 -->|Serves| n7
  n48 -->|Implements| n43
  n48 -->|Depends on| n37
  n48 -->|Depends on| n49
  n48 -->|Depends on| n38
  n48 -->|Depends on| n45
  n49 -->|Serves| n7
  n50 -->|Implements| n46
  n50 -->|Depends on| n37
  n50 -->|Depends on| n47
  n50 -->|Depends on| n49
  n50 -->|Depends on| n38
  n50 -->|Depends on| n45
  n52 -->|In| n53
  n54 -->|In| n51
  n55 -->|Serves| n8
  n55 -->|Applied by| n52
  n55 -->|Applied by| n54
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
