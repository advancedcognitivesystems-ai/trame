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
  subgraph releases["Access · Releases"]
    n30["Version 0.1.0<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["Access · Scenarios"]
    n31["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n32["What the scenarios give<br/><small>Decision</small>"]:::neutral
    n33["Accounts identify their people<br/><small>Scenario</small>"]:::held
    n34["Accounts on a database in memory<br/><small>Technical choice</small>"]:::held
    n35["Hashed and drawn for real<br/><small>Technical choice</small>"]:::held
    n36["The provider's keys, in memory<br/><small>Function</small>"]:::held
    n37["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n38["Played on what a product runs<br/><small>Architecture decision</small>"]:::held
    n39["A provider identifies its people<br/><small>Scenario</small>"]:::held
    n40["A provider in memory<br/><small>Technical choice</small>"]:::held
    n41["A provider's sample<br/><small>Decision</small>"]:::neutral
    n42["A provider<br/><small>Environment</small>"]:::neutral
    n43["The provider of the scenarios<br/><small>Function</small>"]:::held
    n44["Sessions of the scenarios<br/><small>Function</small>"]:::held
    n45["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n46["Signatures checked for real<br/><small>Technical choice</small>"]:::held
    n47["Test<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Access · SDLC"]
    n48["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n49["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n50["The next version<br/><small>Shipment</small>"]:::unknown
    n51["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n52["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n53["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n54["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n55["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n56["The library of access<br/><small>Artefact</small>"]:::unknown
    n57["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Access · What it takes"]
    n58["Browser<br/><small>Environment</small>"]:::neutral
    n59["commands<br/><small>Package</small>"]:::neutral
    n60["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n61["documents<br/><small>Package</small>"]:::neutral
    n62["Local<br/><small>Environment</small>"]:::neutral
    n63["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n64["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph words["Access · Words"]
    n65["What the admission says<br/><small>Message catalog</small>"]:::neutral
    n66["The language of the library's words<br/><small>Decision</small>"]:::neutral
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
  n13 -->|Depends on| n65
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
  n30 -->|Serves| n24
  n31 -->|Written in| n66
  n33 -->|Verifies| n2
  n33 -->|Verifies| n3
  n33 -->|Verifies| n16
  n33 -->|Verifies| n8
  n33 -->|Verifies| n6
  n33 -->|Verifies| n13
  n33 -->|Verifies| n44
  n33 -->|In| n47
  n33 -->|Depends on| n1
  n33 -->|Depends on| n14
  n33 -->|Depends on| n32
  n33 -->|Depends on| n31
  n34 -->|Chooses| n2
  n34 -->|Chooses| n3
  n34 -->|Chooses| n13
  n34 -->|In| n47
  n34 -->|Serves| n24
  n35 -->|Chooses| n8
  n35 -->|Chooses| n6
  n35 -->|In| n47
  n35 -->|Serves| n24
  n36 -->|Serves| n24
  n36 -->|Implements| n28
  n36 -->|Depends on| n41
  n37 -->|In| n47
  n37 -->|Serves| n24
  n38 -->|Serves| n24
  n38 -->|Applied by| n34
  n38 -->|Applied by| n35
  n38 -->|Applied by| n40
  n38 -->|Applied by| n46
  n38 -->|Applied by| n45
  n38 -->|Applied by| n37
  n39 -->|Verifies| n25
  n39 -->|Verifies| n16
  n39 -->|Verifies| n36
  n39 -->|Verifies| n43
  n39 -->|Verifies| n13
  n39 -->|In| n42
  n39 -->|Depends on| n14
  n39 -->|Depends on| n41
  n39 -->|Depends on| n31
  n40 -->|Chooses| n36
  n40 -->|Chooses| n43
  n40 -->|Chooses| n13
  n40 -->|In| n42
  n40 -->|Serves| n24
  n43 -->|Serves| n24
  n43 -->|Implements| n29
  n43 -->|Depends on| n41
  n44 -->|Serves| n24
  n44 -->|Implements| n10
  n44 -->|Depends on| n32
  n45 -->|Chooses| n44
  n45 -->|In| n47
  n45 -->|Serves| n24
  n46 -->|Chooses| n25
  n46 -->|In| n42
  n46 -->|Serves| n24
  n48 -->|Serves| n24
  n49 -->|Serves| n24
  n50 -->|Ships| n56
  n50 -->|Follows the policy| n57
  n51 -->|Serves| n24
  n53 -->|Runs elsewhere| n50
  n53 -->|Its writer's settings| n52
  n54 -->|Serves| n24
  n55 -->|Ships| n53
  n57 -->|Its obligations| n49
  n57 -->|Its obligations| n54
  n57 -->|Its obligations| n48
  n57 -->|Its obligations| n51
  n59 -->|Serves| n24
  n60 -->|In| n62
  n61 -->|Serves| n24
  n63 -->|In| n58
  n64 -->|Serves| n24
  n64 -->|Applied by| n60
  n64 -->|Applied by| n63
  n65 -->|Written in| n66
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
