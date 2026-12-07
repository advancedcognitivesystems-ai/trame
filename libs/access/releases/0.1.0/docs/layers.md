# Layers

*The graph in force on 7 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph accounts["Access · Accounts"]
    n0["An account<br/><small>Entity</small>"]:::held
    n1["The accounts a product keeps<br/><small>Port</small>"]:::neutral
    n2["Accounts as records<br/><small>Function</small>"]:::held
    n3["Identified by a session<br/><small>Function</small>"]:::held
    n4["The roles a person holds<br/><small>Entity</small>"]:::held
    n5["Passwords<br/><small>Port</small>"]:::neutral
    n6["Tokens drawn by Node.js<br/><small>Implementation</small>"]:::held
    n7["Scrypt, as OWASP says<br/><small>Standard</small>"]:::neutral
    n8["Scrypt in Node.js<br/><small>Implementation</small>"]:::held
    n9["A session<br/><small>Entity</small>"]:::held
    n10["How a product's sessions are<br/><small>Port</small>"]:::neutral
    n11["The tokens of sessions<br/><small>Port</small>"]:::neutral
    n12["A session's token<br/><small>Standard</small>"]:::neutral
  end
  subgraph admission["Access · Admission"]
    n13["Admitted by identity and roles<br/><small>Function</small>"]:::held
    n14["The admission<br/><small>Port</small>"]:::neutral
    n15["Who calls is checked before the body<br/><small>Architecture decision</small>"]:::held
  end
  subgraph identification["Access · Identification"]
    n16["The token a request carries<br/><small>Function</small>"]:::held
    n17["Who calls<br/><small>Port</small>"]:::neutral
  end
  subgraph packages["Access · Packages"]
    n18["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n19["The library of data<br/><small>Package</small>"]:::neutral
    n20["The judgment<br/><small>Package</small>"]:::neutral
    n21["Trame<br/><small>Package</small>"]:::neutral
    n22["The people of the repository<br/><small>Package</small>"]:::neutral
    n23["std<br/><small>Package</small>"]:::neutral
  end
  subgraph product["Access · Product"]
    n24["Callers known<br/><small>Goal</small>"]:::neutral
  end
  subgraph provider["Access · Provider"]
    n25["Identified by the provider<br/><small>Implementation</small>"]:::held
    n26["JSON Web Tokens, as OpenID Connect signs them<br/><small>Standard</small>"]:::neutral
    n27["The keys the provider says<br/><small>Implementation</small>"]:::neutral
    n28["The provider's keys<br/><small>Port</small>"]:::neutral
    n29["The provider a product trusts<br/><small>Port</small>"]:::neutral
  end
  subgraph scenarios["Access · Scenarios"]
    n30["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n31["What the scenarios give<br/><small>Decision</small>"]:::neutral
    n32["Accounts identify their people<br/><small>Scenario</small>"]:::held
    n33["Accounts on a database in memory<br/><small>Technical choice</small>"]:::held
    n34["Hashed and drawn for real<br/><small>Technical choice</small>"]:::held
    n35["The provider's keys, in memory<br/><small>Function</small>"]:::held
    n36["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n37["Played on what a product runs<br/><small>Architecture decision</small>"]:::held
    n38["A provider identifies its people<br/><small>Scenario</small>"]:::held
    n39["A provider in memory<br/><small>Technical choice</small>"]:::held
    n40["A provider's sample<br/><small>Decision</small>"]:::neutral
    n41["A provider<br/><small>Environment</small>"]:::neutral
    n42["The provider of the scenarios<br/><small>Function</small>"]:::held
    n43["Sessions of the scenarios<br/><small>Function</small>"]:::held
    n44["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n45["Signatures checked for real<br/><small>Technical choice</small>"]:::held
    n46["Test<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Access · SDLC"]
    n47["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n48["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n49["The next version<br/><small>Shipment</small>"]:::unknown
    n50["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n51["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n52["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n53["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n54["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n55["The library of access<br/><small>Artefact</small>"]:::unknown
    n56["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Access · What it takes"]
    n57["Browser<br/><small>Environment</small>"]:::neutral
    n58["commands<br/><small>Package</small>"]:::neutral
    n59["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n60["documents<br/><small>Package</small>"]:::neutral
    n61["Local<br/><small>Environment</small>"]:::neutral
    n62["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n63["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph words["Access · Words"]
    n64["What the admission says<br/><small>Message catalog</small>"]:::neutral
    n65["The language of the library's words<br/><small>Decision</small>"]:::neutral
  end
  n0 -->|Serves| n24
  n2 -->|Serves| n24
  n2 -->|Implements| n1
  n2 -->|Depends on| n0
  n2 -->|Depends on| n9
  n2 -->|Depends on| n4
  n2 -->|Depends on| n5
  n2 -->|Depends on| n11
  n2 -->|Depends on| n10
  n3 -->|Serves| n24
  n3 -->|Implements| n17
  n3 -->|Depends on| n16
  n3 -->|Depends on| n9
  n3 -->|Depends on| n4
  n3 -->|Depends on| n11
  n4 -->|Serves| n24
  n6 -->|Implements| n11
  n6 -->|Depends on| n12
  n7 -->|Serves| n24
  n8 -->|Implements| n5
  n8 -->|Depends on| n7
  n9 -->|Serves| n24
  n12 -->|Serves| n24
  n13 -->|Serves| n24
  n13 -->|Implements| n14
  n13 -->|Depends on| n17
  n13 -->|Depends on| n64
  n15 -->|Serves| n24
  n15 -->|Applied by| n14
  n15 -->|Applied by| n13
  n16 -->|Serves| n24
  n18 -->|Serves| n24
  n19 -->|Serves| n24
  n20 -->|Serves| n24
  n21 -->|Serves| n24
  n22 -->|Serves| n24
  n23 -->|Serves| n24
  n25 -->|Implements| n17
  n25 -->|Depends on| n16
  n25 -->|Depends on| n28
  n25 -->|Depends on| n29
  n25 -->|Depends on| n26
  n26 -->|Serves| n24
  n27 -->|Implements| n28
  n27 -->|Depends on| n29
  n27 -->|Depends on| n26
  n30 -->|Written in| n65
  n32 -->|Verifies| n2
  n32 -->|Verifies| n3
  n32 -->|Verifies| n16
  n32 -->|Verifies| n8
  n32 -->|Verifies| n6
  n32 -->|Verifies| n13
  n32 -->|Verifies| n43
  n32 -->|In| n46
  n32 -->|Depends on| n1
  n32 -->|Depends on| n14
  n32 -->|Depends on| n31
  n32 -->|Depends on| n30
  n33 -->|Chooses| n2
  n33 -->|Chooses| n3
  n33 -->|Chooses| n13
  n33 -->|In| n46
  n33 -->|Serves| n24
  n34 -->|Chooses| n8
  n34 -->|Chooses| n6
  n34 -->|In| n46
  n34 -->|Serves| n24
  n35 -->|Serves| n24
  n35 -->|Implements| n28
  n35 -->|Depends on| n40
  n36 -->|In| n46
  n36 -->|Serves| n24
  n37 -->|Serves| n24
  n37 -->|Applied by| n33
  n37 -->|Applied by| n34
  n37 -->|Applied by| n39
  n37 -->|Applied by| n45
  n37 -->|Applied by| n44
  n37 -->|Applied by| n36
  n38 -->|Verifies| n25
  n38 -->|Verifies| n16
  n38 -->|Verifies| n35
  n38 -->|Verifies| n42
  n38 -->|Verifies| n13
  n38 -->|In| n41
  n38 -->|Depends on| n14
  n38 -->|Depends on| n40
  n38 -->|Depends on| n30
  n39 -->|Chooses| n35
  n39 -->|Chooses| n42
  n39 -->|Chooses| n13
  n39 -->|In| n41
  n39 -->|Serves| n24
  n42 -->|Serves| n24
  n42 -->|Implements| n29
  n42 -->|Depends on| n40
  n43 -->|Serves| n24
  n43 -->|Implements| n10
  n43 -->|Depends on| n31
  n44 -->|Chooses| n43
  n44 -->|In| n46
  n44 -->|Serves| n24
  n45 -->|Chooses| n25
  n45 -->|In| n41
  n45 -->|Serves| n24
  n47 -->|Serves| n24
  n48 -->|Serves| n24
  n49 -->|Ships| n55
  n49 -->|Follows the policy| n56
  n50 -->|Serves| n24
  n52 -->|Runs elsewhere| n49
  n52 -->|Its writer's settings| n51
  n53 -->|Serves| n24
  n54 -->|Ships| n52
  n56 -->|Its obligations| n48
  n56 -->|Its obligations| n53
  n56 -->|Its obligations| n47
  n56 -->|Its obligations| n50
  n58 -->|Serves| n24
  n59 -->|In| n61
  n60 -->|Serves| n24
  n62 -->|In| n57
  n63 -->|Serves| n24
  n63 -->|Applied by| n59
  n63 -->|Applied by| n62
  n64 -->|Written in| n65
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
