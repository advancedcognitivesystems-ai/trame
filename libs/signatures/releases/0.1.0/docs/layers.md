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
  subgraph scenarios["Signatures · Scenarios"]
    n9["Every way checked<br/><small>Technical choice</small>"]:::held
    n10["Git's key, as the machine has it<br/><small>Scenario</small>"]:::held
    n11["Git's key, read on the machine<br/><small>Technical choice</small>"]:::held
    n12["The key at hand, in memory<br/><small>Technical choice</small>"]:::held
    n13["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n14["On the machine<br/><small>Environment</small>"]:::neutral
    n15["Played on what a project runs<br/><small>Architecture decision</small>"]:::held
    n16["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n17["Sealed as a project would<br/><small>Technical choice</small>"]:::held
    n18["Records sealed in the project's order<br/><small>Scenario</small>"]:::held
    n19["Seals of the scenarios<br/><small>Decision</small>"]:::neutral
    n20["Signatures checked by Node.js<br/><small>Scenario</small>"]:::held
    n21["Test<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Signatures · SDLC"]
    n22["Its code verified<br/><small>Obligation</small>"]:::neutral
    n23["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n24["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n25["The next version<br/><small>Shipment</small>"]:::unknown
    n26["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n27["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n28["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n29["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n30["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n31["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n32["The library of signatures<br/><small>Artefact</small>"]:::unknown
    n33["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph seals["Signatures · Seals"]
    n34["Attribution<br/><small>Implementation</small>"]:::held
    n35["Attribution, checked<br/><small>Implementation</small>"]:::held
    n36["What a seal covers<br/><small>Function</small>"]:::held
    n37["What evidence is signed for<br/><small>Decision</small>"]:::neutral
    n38["Git's signing of commits<br/><small>Standard</small>"]:::neutral
    n39["Git's key for signing<br/><small>Implementation</small>"]:::held
    n40["The key at hand, in memory<br/><small>Function</small>"]:::held
    n41["The key a scenario gives<br/><small>Port</small>"]:::neutral
    n42["The checks of seals<br/><small>Port</small>"]:::neutral
    n43["Evidence sealed as its project chooses<br/><small>Architecture decision</small>"]:::held
    n44["The ways of sealing<br/><small>Vocabulary</small>"]:::neutral
    n45["Signatures<br/><small>Port</small>"]:::neutral
    n46["The key at hand<br/><small>Port</small>"]:::neutral
    n47["SSH signatures, checked<br/><small>Implementation</small>"]:::held
    n48["SSH signatures<br/><small>Standard</small>"]:::neutral
    n49["Signed by SSH key<br/><small>Implementation</small>"]:::held
  end
  subgraph taken["Signatures · What it takes"]
    n50["Browser<br/><small>Environment</small>"]:::neutral
    n51["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n52["Local<br/><small>Environment</small>"]:::neutral
    n53["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n54["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph words["Signatures · Words"]
    n55["The language of the library's words<br/><small>Decision</small>"]:::neutral
  end
  n0 -->|Serves| n8
  n1 -->|Serves| n8
  n2 -->|Serves| n8
  n3 -->|Serves| n8
  n4 -->|Serves| n8
  n5 -->|Serves| n8
  n6 -->|Serves| n8
  n9 -->|Chooses| n35
  n9 -->|Chooses| n47
  n9 -->|In| n21
  n9 -->|Serves| n7
  n10 -->|Verifies| n39
  n10 -->|In| n14
  n10 -->|Depends on| n46
  n10 -->|Depends on| n48
  n10 -->|Depends on| n16
  n11 -->|Chooses| n39
  n11 -->|In| n14
  n11 -->|Serves| n7
  n12 -->|Chooses| n40
  n12 -->|In| n21
  n12 -->|Serves| n7
  n13 -->|In| n21
  n13 -->|Serves| n7
  n15 -->|Serves| n7
  n15 -->|Applied by| n13
  n15 -->|Applied by| n17
  n15 -->|Applied by| n9
  n15 -->|Applied by| n12
  n15 -->|Applied by| n11
  n16 -->|Written in| n55
  n17 -->|Chooses| n49
  n17 -->|Chooses| n34
  n17 -->|In| n21
  n17 -->|Serves| n7
  n18 -->|Verifies| n49
  n18 -->|Verifies| n34
  n18 -->|Verifies| n35
  n18 -->|Verifies| n36
  n18 -->|Verifies| n40
  n18 -->|In| n21
  n18 -->|Depends on| n45
  n18 -->|Depends on| n42
  n18 -->|Depends on| n41
  n18 -->|Depends on| n44
  n18 -->|Depends on| n19
  n18 -->|Depends on| n16
  n20 -->|Verifies| n47
  n20 -->|Verifies| n36
  n20 -->|In| n21
  n20 -->|Depends on| n42
  n20 -->|Depends on| n44
  n20 -->|Depends on| n19
  n20 -->|Depends on| n16
  n22 -->|Serves| n8
  n23 -->|Serves| n8
  n24 -->|Serves| n8
  n24 -->|Applied by| n26
  n25 -->|Ships| n32
  n25 -->|Follows the policy| n33
  n26 -->|In| n52
  n27 -->|Serves| n8
  n29 -->|Runs elsewhere| n25
  n29 -->|Its writer's settings| n28
  n30 -->|Serves| n8
  n31 -->|Ships| n29
  n33 -->|Its obligations| n22
  n33 -->|Its obligations| n30
  n33 -->|Its obligations| n23
  n33 -->|Its obligations| n27
  n34 -->|Implements| n45
  n34 -->|Depends on| n36
  n34 -->|Depends on| n44
  n35 -->|Implements| n42
  n35 -->|Depends on| n36
  n35 -->|Depends on| n44
  n36 -->|Serves| n7
  n38 -->|Serves| n7
  n39 -->|Implements| n46
  n39 -->|Depends on| n38
  n39 -->|Depends on| n48
  n40 -->|Serves| n7
  n40 -->|Implements| n46
  n40 -->|Implements| n41
  n43 -->|Serves| n7
  n43 -->|Applied by| n45
  n43 -->|Applied by| n42
  n43 -->|Applied by| n44
  n43 -->|Applied by| n34
  n43 -->|Applied by| n35
  n43 -->|Applied by| n46
  n43 -->|Applied by| n39
  n43 -->|Applied by| n49
  n43 -->|Applied by| n47
  n44 -->|Serves| n7
  n47 -->|Implements| n42
  n47 -->|Depends on| n36
  n47 -->|Depends on| n48
  n47 -->|Depends on| n37
  n47 -->|Depends on| n44
  n48 -->|Serves| n7
  n49 -->|Implements| n45
  n49 -->|Depends on| n36
  n49 -->|Depends on| n46
  n49 -->|Depends on| n48
  n49 -->|Depends on| n37
  n49 -->|Depends on| n44
  n51 -->|In| n52
  n53 -->|In| n50
  n54 -->|Serves| n8
  n54 -->|Applied by| n51
  n54 -->|Applied by| n53
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
