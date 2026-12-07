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
    n16["A rule that guards a call<br/><small>Port</small>"]:::neutral
  end
  subgraph combining["Access · Combining"]
    n17["How rules combine<br/><small>Port</small>"]:::neutral
    n18["How rules combine is the product's strategy<br/><small>Architecture decision</small>"]:::held
    n19["Deny overrides<br/><small>Function</small>"]:::held
    n20["Deny unless permit<br/><small>Function</small>"]:::held
    n21["First applicable<br/><small>Function</small>"]:::held
    n22["Permit overrides<br/><small>Function</small>"]:::held
    n23["Permit unless deny<br/><small>Function</small>"]:::held
    n24["XACML 3.0<br/><small>Standard</small>"]:::neutral
  end
  subgraph identification["Access · Identification"]
    n25["The token a request carries<br/><small>Function</small>"]:::held
    n26["Who calls<br/><small>Port</small>"]:::neutral
  end
  subgraph packages["Access · Packages"]
    n27["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n28["The library of data<br/><small>Package</small>"]:::neutral
    n29["The judgment<br/><small>Package</small>"]:::neutral
    n30["Trame<br/><small>Package</small>"]:::neutral
    n31["The people of the repository<br/><small>Package</small>"]:::neutral
    n32["std<br/><small>Package</small>"]:::neutral
  end
  subgraph product["Access · Product"]
    n33["Callers known<br/><small>Goal</small>"]:::neutral
  end
  subgraph provider["Access · Provider"]
    n34["Identified by the provider<br/><small>Implementation</small>"]:::held
    n35["JSON Web Tokens, as OpenID Connect signs them<br/><small>Standard</small>"]:::neutral
    n36["The keys the provider says<br/><small>Implementation</small>"]:::neutral
    n37["The provider's keys<br/><small>Port</small>"]:::neutral
    n38["The provider a product trusts<br/><small>Port</small>"]:::neutral
  end
  subgraph relations["Access · Relations"]
    n39["OpenFGA's model<br/><small>Standard</small>"]:::neutral
    n40["Relations<br/><small>Port</small>"]:::neutral
    n41["Relations as Zanzibar keeps them<br/><small>Architecture decision</small>"]:::held
    n42["Relations checked here<br/><small>Function</small>"]:::held
    n43["A relationship<br/><small>Entity</small>"]:::held
    n44["The product's model of relations<br/><small>Port</small>"]:::neutral
    n45["Zanzibar's notation<br/><small>Standard</small>"]:::neutral
  end
  subgraph releases["Access · Releases"]
    n46["Version 0.1.0<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["Access · Scenarios"]
    n47["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n48["What the scenarios give<br/><small>Decision</small>"]:::neutral
    n49["Accounts identify their people<br/><small>Scenario</small>"]:::held
    n50["Accounts on a database in memory<br/><small>Technical choice</small>"]:::held
    n51["Deny overrides, played<br/><small>Scenario</small>"]:::held
    n52["Deny unless permit, played<br/><small>Scenario</small>"]:::held
    n53["First applicable, played<br/><small>Scenario</small>"]:::held
    n54["Permit overrides, played<br/><small>Scenario</small>"]:::held
    n55["Permit unless deny, played<br/><small>Scenario</small>"]:::held
    n56["Decisions to combine<br/><small>Decision</small>"]:::neutral
    n57["Deny unless permit<br/><small>Environment</small>"]:::neutral
    n58["Deny unless permit, where it is played<br/><small>Technical choice</small>"]:::held
    n59["Every algorithm is played<br/><small>Architecture decision</small>"]:::held
    n60["First applicable, where it is played<br/><small>Technical choice</small>"]:::held
    n61["First applicable<br/><small>Environment</small>"]:::neutral
    n62["Rules that guard a call<br/><small>Scenario</small>"]:::held
    n63["Hashed and drawn for real<br/><small>Technical choice</small>"]:::held
    n64["The provider's keys, in memory<br/><small>Function</small>"]:::held
    n65["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n66["Permit overrides<br/><small>Environment</small>"]:::neutral
    n67["Each algorithm where it is played<br/><small>Technical choice</small>"]:::held
    n68["Permit unless deny<br/><small>Environment</small>"]:::neutral
    n69["Permit unless deny, where it is played<br/><small>Technical choice</small>"]:::held
    n70["Played on what a product runs<br/><small>Architecture decision</small>"]:::held
    n71["A provider identifies its people<br/><small>Scenario</small>"]:::held
    n72["A provider in memory<br/><small>Technical choice</small>"]:::held
    n73["A provider's sample<br/><small>Decision</small>"]:::neutral
    n74["A provider<br/><small>Environment</small>"]:::neutral
    n75["Relations of the scenarios<br/><small>Decision</small>"]:::neutral
    n76["Relations follow the model<br/><small>Scenario</small>"]:::held
    n77["The model of the scenarios<br/><small>Decision</small>"]:::neutral
    n78["The model the scenarios follow<br/><small>Function</small>"]:::held
    n79["The provider of the scenarios<br/><small>Function</small>"]:::held
    n80["Sessions of the scenarios<br/><small>Function</small>"]:::held
    n81["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n82["Signatures checked for real<br/><small>Technical choice</small>"]:::held
    n83["Test<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Access · SDLC"]
    n84["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n85["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n86["The next version<br/><small>Shipment</small>"]:::unknown
    n87["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n88["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n89["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n90["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n91["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n92["The library of access<br/><small>Artefact</small>"]:::unknown
    n93["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Access · What it takes"]
    n94["Browser<br/><small>Environment</small>"]:::neutral
    n95["commands<br/><small>Package</small>"]:::neutral
    n96["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n97["documents<br/><small>Package</small>"]:::neutral
    n98["Local<br/><small>Environment</small>"]:::neutral
    n99["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n100["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph words["Access · Words"]
    n101["What the admission says<br/><small>Message catalog</small>"]:::neutral
    n102["The language of the library's words<br/><small>Decision</small>"]:::neutral
  end
  n0 -->|Serves| n33
  n2 -->|Serves| n33
  n2 -->|Implements| n1
  n2 -->|Depends on| n0
  n2 -->|Depends on| n9
  n2 -->|Depends on| n4
  n2 -->|Depends on| n5
  n2 -->|Depends on| n11
  n2 -->|Depends on| n10
  n3 -->|Serves| n33
  n3 -->|Implements| n26
  n3 -->|Depends on| n25
  n3 -->|Depends on| n9
  n3 -->|Depends on| n4
  n3 -->|Depends on| n11
  n4 -->|Serves| n33
  n6 -->|Implements| n11
  n6 -->|Depends on| n12
  n7 -->|Serves| n33
  n8 -->|Implements| n5
  n8 -->|Depends on| n7
  n9 -->|Serves| n33
  n12 -->|Serves| n33
  n13 -->|Serves| n33
  n13 -->|Implements| n14
  n13 -->|Depends on| n26
  n13 -->|Depends on| n17
  n13 -->|Depends on| n24
  n13 -->|Depends on| n101
  n15 -->|Serves| n33
  n15 -->|Applied by| n14
  n15 -->|Applied by| n13
  n15 -->|Applied by| n16
  n18 -->|Serves| n33
  n18 -->|Applied by| n17
  n18 -->|Applied by| n19
  n18 -->|Applied by| n22
  n18 -->|Applied by| n21
  n18 -->|Applied by| n20
  n18 -->|Applied by| n23
  n19 -->|Serves| n33
  n19 -->|Implements| n17
  n19 -->|Depends on| n24
  n20 -->|Serves| n33
  n20 -->|Implements| n17
  n20 -->|Depends on| n24
  n21 -->|Serves| n33
  n21 -->|Implements| n17
  n21 -->|Depends on| n24
  n22 -->|Serves| n33
  n22 -->|Implements| n17
  n22 -->|Depends on| n24
  n23 -->|Serves| n33
  n23 -->|Implements| n17
  n23 -->|Depends on| n24
  n24 -->|Serves| n33
  n25 -->|Serves| n33
  n27 -->|Serves| n33
  n28 -->|Serves| n33
  n29 -->|Serves| n33
  n30 -->|Serves| n33
  n31 -->|Serves| n33
  n32 -->|Serves| n33
  n34 -->|Implements| n26
  n34 -->|Depends on| n25
  n34 -->|Depends on| n37
  n34 -->|Depends on| n38
  n34 -->|Depends on| n35
  n35 -->|Serves| n33
  n36 -->|Implements| n37
  n36 -->|Depends on| n38
  n36 -->|Depends on| n35
  n39 -->|Serves| n33
  n41 -->|Serves| n33
  n41 -->|Applied by| n42
  n41 -->|Applied by| n43
  n41 -->|Applied by| n40
  n42 -->|Serves| n33
  n42 -->|Implements| n40
  n42 -->|Depends on| n43
  n42 -->|Depends on| n44
  n42 -->|Depends on| n39
  n42 -->|Depends on| n45
  n43 -->|Serves| n33
  n45 -->|Serves| n33
  n46 -->|Serves| n33
  n47 -->|Written in| n102
  n49 -->|Verifies| n2
  n49 -->|Verifies| n3
  n49 -->|Verifies| n25
  n49 -->|Verifies| n8
  n49 -->|Verifies| n6
  n49 -->|Verifies| n13
  n49 -->|Verifies| n80
  n49 -->|In| n83
  n49 -->|Depends on| n1
  n49 -->|Depends on| n14
  n49 -->|Depends on| n48
  n49 -->|Depends on| n47
  n50 -->|Chooses| n2
  n50 -->|Chooses| n3
  n50 -->|Chooses| n13
  n50 -->|Chooses| n19
  n50 -->|Chooses| n42
  n50 -->|In| n83
  n50 -->|Serves| n33
  n51 -->|Verifies| n19
  n51 -->|In| n83
  n51 -->|Depends on| n17
  n51 -->|Depends on| n56
  n51 -->|Depends on| n47
  n52 -->|Verifies| n20
  n52 -->|In| n57
  n52 -->|Depends on| n17
  n52 -->|Depends on| n56
  n52 -->|Depends on| n47
  n53 -->|Verifies| n21
  n53 -->|In| n61
  n53 -->|Depends on| n17
  n53 -->|Depends on| n56
  n53 -->|Depends on| n47
  n54 -->|Verifies| n22
  n54 -->|In| n66
  n54 -->|Depends on| n17
  n54 -->|Depends on| n56
  n54 -->|Depends on| n47
  n55 -->|Verifies| n23
  n55 -->|In| n68
  n55 -->|Depends on| n17
  n55 -->|Depends on| n56
  n55 -->|Depends on| n47
  n58 -->|Chooses| n20
  n58 -->|In| n57
  n58 -->|Serves| n33
  n59 -->|Serves| n33
  n59 -->|Applied by| n67
  n59 -->|Applied by| n60
  n59 -->|Applied by| n58
  n59 -->|Applied by| n69
  n60 -->|Chooses| n21
  n60 -->|In| n61
  n60 -->|Serves| n33
  n62 -->|Verifies| n13
  n62 -->|Verifies| n19
  n62 -->|In| n83
  n62 -->|Depends on| n1
  n62 -->|Depends on| n14
  n62 -->|Depends on| n48
  n62 -->|Depends on| n47
  n63 -->|Chooses| n8
  n63 -->|Chooses| n6
  n63 -->|In| n83
  n63 -->|Serves| n33
  n64 -->|Serves| n33
  n64 -->|Implements| n37
  n64 -->|Depends on| n73
  n65 -->|In| n83
  n65 -->|Serves| n33
  n67 -->|Chooses| n22
  n67 -->|In| n66
  n67 -->|Serves| n33
  n69 -->|Chooses| n23
  n69 -->|In| n68
  n69 -->|Serves| n33
  n70 -->|Serves| n33
  n70 -->|Applied by| n50
  n70 -->|Applied by| n63
  n70 -->|Applied by| n72
  n70 -->|Applied by| n82
  n70 -->|Applied by| n81
  n70 -->|Applied by| n65
  n71 -->|Verifies| n34
  n71 -->|Verifies| n25
  n71 -->|Verifies| n64
  n71 -->|Verifies| n79
  n71 -->|Verifies| n13
  n71 -->|In| n74
  n71 -->|Depends on| n14
  n71 -->|Depends on| n73
  n71 -->|Depends on| n47
  n72 -->|Chooses| n64
  n72 -->|Chooses| n79
  n72 -->|Chooses| n13
  n72 -->|Chooses| n19
  n72 -->|In| n74
  n72 -->|Serves| n33
  n76 -->|Verifies| n42
  n76 -->|Verifies| n78
  n76 -->|In| n83
  n76 -->|Depends on| n40
  n76 -->|Depends on| n75
  n76 -->|Depends on| n47
  n78 -->|Serves| n33
  n78 -->|Implements| n44
  n78 -->|Depends on| n77
  n79 -->|Serves| n33
  n79 -->|Implements| n38
  n79 -->|Depends on| n73
  n80 -->|Serves| n33
  n80 -->|Implements| n10
  n80 -->|Depends on| n48
  n81 -->|Chooses| n80
  n81 -->|Chooses| n78
  n81 -->|In| n83
  n81 -->|Serves| n33
  n82 -->|Chooses| n34
  n82 -->|In| n74
  n82 -->|Serves| n33
  n84 -->|Serves| n33
  n85 -->|Serves| n33
  n86 -->|Ships| n92
  n86 -->|Follows the policy| n93
  n87 -->|Serves| n33
  n89 -->|Runs elsewhere| n86
  n89 -->|Its writer's settings| n88
  n90 -->|Serves| n33
  n91 -->|Ships| n89
  n93 -->|Its obligations| n85
  n93 -->|Its obligations| n90
  n93 -->|Its obligations| n84
  n93 -->|Its obligations| n87
  n95 -->|Serves| n33
  n96 -->|In| n98
  n97 -->|Serves| n33
  n99 -->|In| n94
  n100 -->|Serves| n33
  n100 -->|Applied by| n96
  n100 -->|Applied by| n99
  n101 -->|Written in| n102
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
