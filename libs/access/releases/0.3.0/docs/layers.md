# Layers

*The graph in force on 10 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph accounts["Access · Accounts"]
    n0["An account<br/><small>Entity</small>"]:::held
    n1["The accounts a product keeps<br/><small>Port</small>"]:::neutral
    n2["Accounts as records<br/><small>Function</small>"]:::held
    n3["Identified by a session<br/><small>Function</small>"]:::held
    n4["The secrets of a deployment<br/><small>Port</small>"]:::neutral
    n5["The roles a person holds<br/><small>Entity</small>"]:::held
    n6["Passwords<br/><small>Port</small>"]:::neutral
    n7["Tokens drawn by Node.js<br/><small>Implementation</small>"]:::held
    n8["The root account<br/><small>Function</small>"]:::held
    n9["The root account is made at a deployment<br/><small>Architecture decision</small>"]:::held
    n10["The first administrator<br/><small>Port</small>"]:::neutral
    n11["What preparing the root account did<br/><small>Vocabulary</small>"]:::neutral
    n12["Scrypt, as OWASP says<br/><small>Standard</small>"]:::neutral
    n13["Scrypt in Node.js<br/><small>Implementation</small>"]:::held
    n14["Secrets in memory<br/><small>Function</small>"]:::held
    n15["Secrets in the environment<br/><small>Implementation</small>"]:::neutral
    n16["The secrets a scenario gives<br/><small>Port</small>"]:::neutral
    n17["A session<br/><small>Entity</small>"]:::held
    n18["How a product's sessions are<br/><small>Port</small>"]:::neutral
    n19["The tokens of sessions<br/><small>Port</small>"]:::neutral
    n20["A session's token<br/><small>Standard</small>"]:::neutral
  end
  subgraph admission["Access · Admission"]
    n21["Admitted by identity and roles<br/><small>Function</small>"]:::held
    n22["Who calls carries their attributes<br/><small>Architecture decision</small>"]:::held
    n23["The admission<br/><small>Port</small>"]:::neutral
    n24["Who calls is checked before the body<br/><small>Architecture decision</small>"]:::held
    n25["A rule that guards a call<br/><small>Port</small>"]:::neutral
  end
  subgraph attributes["Access · Attributes"]
    n26["Attribute-based access control<br/><small>Standard</small>"]:::neutral
    n27["The attributes of who calls<br/><small>Port</small>"]:::neutral
  end
  subgraph combining["Access · Combining"]
    n28["How rules combine<br/><small>Port</small>"]:::neutral
    n29["How rules combine is the product's strategy<br/><small>Architecture decision</small>"]:::held
    n30["Deny overrides<br/><small>Function</small>"]:::held
    n31["Deny unless permit<br/><small>Function</small>"]:::held
    n32["First applicable<br/><small>Function</small>"]:::held
    n33["Permit overrides<br/><small>Function</small>"]:::held
    n34["Permit unless deny<br/><small>Function</small>"]:::held
    n35["XACML 3.0<br/><small>Standard</small>"]:::neutral
  end
  subgraph identification["Access · Identification"]
    n36["The token a request carries<br/><small>Function</small>"]:::held
    n37["Who calls<br/><small>Port</small>"]:::neutral
  end
  subgraph packages["Access · Packages"]
    n38["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n39["The library of data<br/><small>Package</small>"]:::neutral
    n40["The judgment<br/><small>Package</small>"]:::neutral
    n41["Trame<br/><small>Package</small>"]:::neutral
    n42["The people of the repository<br/><small>Package</small>"]:::neutral
    n43["std<br/><small>Package</small>"]:::neutral
  end
  subgraph product["Access · Product"]
    n44["Callers known<br/><small>Goal</small>"]:::neutral
  end
  subgraph provider["Access · Provider"]
    n45["Identified by the provider<br/><small>Implementation</small>"]:::held
    n46["JSON Web Tokens, as OpenID Connect signs them<br/><small>Standard</small>"]:::neutral
    n47["The keys the provider says<br/><small>Implementation</small>"]:::neutral
    n48["The provider's keys<br/><small>Port</small>"]:::neutral
    n49["The provider a product trusts<br/><small>Port</small>"]:::neutral
  end
  subgraph relations["Access · Relations"]
    n50["OpenFGA's model<br/><small>Standard</small>"]:::neutral
    n51["Relations<br/><small>Port</small>"]:::neutral
    n52["Relations as Zanzibar keeps them<br/><small>Architecture decision</small>"]:::held
    n53["Relations checked here<br/><small>Function</small>"]:::held
    n54["A relationship<br/><small>Entity</small>"]:::held
    n55["The product's model of relations<br/><small>Port</small>"]:::neutral
    n56["Zanzibar's notation<br/><small>Standard</small>"]:::neutral
  end
  subgraph releases["Access · Releases"]
    n57["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n58["Version 0.2.0<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["Access · Scenarios"]
    n59["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n60["What the scenarios give<br/><small>Decision</small>"]:::neutral
    n61["Accounts identify their people<br/><small>Scenario</small>"]:::held
    n62["Accounts on a database in memory<br/><small>Technical choice</small>"]:::held
    n63["The attributes the scenarios keep<br/><small>Technical choice</small>"]:::held
    n64["Deny overrides, played<br/><small>Scenario</small>"]:::held
    n65["Deny unless permit, played<br/><small>Scenario</small>"]:::held
    n66["First applicable, played<br/><small>Scenario</small>"]:::held
    n67["Permit overrides, played<br/><small>Scenario</small>"]:::held
    n68["Permit unless deny, played<br/><small>Scenario</small>"]:::held
    n69["Decisions to combine<br/><small>Decision</small>"]:::neutral
    n70["Deny unless permit<br/><small>Environment</small>"]:::neutral
    n71["Deny unless permit, where it is played<br/><small>Technical choice</small>"]:::held
    n72["Every algorithm is played<br/><small>Architecture decision</small>"]:::held
    n73["First applicable, where it is played<br/><small>Technical choice</small>"]:::held
    n74["First applicable<br/><small>Environment</small>"]:::neutral
    n75["Rules that guard a call<br/><small>Scenario</small>"]:::held
    n76["Hashed and drawn for real<br/><small>Technical choice</small>"]:::held
    n77["The provider's keys, in memory<br/><small>Function</small>"]:::held
    n78["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n79["Permit overrides<br/><small>Environment</small>"]:::neutral
    n80["Each algorithm where it is played<br/><small>Technical choice</small>"]:::held
    n81["Permit unless deny<br/><small>Environment</small>"]:::neutral
    n82["Permit unless deny, where it is played<br/><small>Technical choice</small>"]:::held
    n83["Played on what a product runs<br/><small>Architecture decision</small>"]:::held
    n84["A provider identifies its people<br/><small>Scenario</small>"]:::held
    n85["A provider in memory<br/><small>Technical choice</small>"]:::held
    n86["A provider's sample<br/><small>Decision</small>"]:::neutral
    n87["A provider<br/><small>Environment</small>"]:::neutral
    n88["Relations of the scenarios<br/><small>Decision</small>"]:::neutral
    n89["Relations follow the model<br/><small>Scenario</small>"]:::held
    n90["The root account made at a deployment<br/><small>Scenario</small>"]:::held
    n91["The model of the scenarios<br/><small>Decision</small>"]:::neutral
    n92["What the scenarios keep of their people<br/><small>Function</small>"]:::held
    n93["The model the scenarios follow<br/><small>Function</small>"]:::held
    n94["The provider of the scenarios<br/><small>Function</small>"]:::held
    n95["The scenarios' first administrator<br/><small>Function</small>"]:::held
    n96["Sessions of the scenarios<br/><small>Function</small>"]:::held
    n97["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n98["Signatures checked for real<br/><small>Technical choice</small>"]:::held
    n99["Test<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Access · SDLC"]
    n100["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n101["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n102["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n103["The next version<br/><small>Shipment</small>"]:::unknown
    n104["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n105["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n106["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n107["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n108["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n109["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n110["The library of access<br/><small>Artefact</small>"]:::unknown
    n111["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Access · What it takes"]
    n112["Browser<br/><small>Environment</small>"]:::neutral
    n113["commands<br/><small>Package</small>"]:::neutral
    n114["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n115["documents<br/><small>Package</small>"]:::neutral
    n116["Local<br/><small>Environment</small>"]:::neutral
    n117["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n118["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph words["Access · Words"]
    n119["What the admission says<br/><small>Message catalog</small>"]:::neutral
    n120["The language of the library's words<br/><small>Decision</small>"]:::neutral
  end
  n0 -->|Serves| n44
  n2 -->|Serves| n44
  n2 -->|Implements| n1
  n2 -->|Depends on| n0
  n2 -->|Depends on| n17
  n2 -->|Depends on| n5
  n2 -->|Depends on| n6
  n2 -->|Depends on| n19
  n2 -->|Depends on| n18
  n3 -->|Serves| n44
  n3 -->|Implements| n37
  n3 -->|Depends on| n36
  n3 -->|Depends on| n17
  n3 -->|Depends on| n5
  n3 -->|Depends on| n19
  n5 -->|Serves| n44
  n7 -->|Implements| n19
  n7 -->|Depends on| n20
  n8 -->|Serves| n44
  n8 -->|Depends on| n1
  n8 -->|Depends on| n10
  n8 -->|Depends on| n4
  n8 -->|Depends on| n11
  n9 -->|Serves| n44
  n9 -->|Applied by| n10
  n9 -->|Applied by| n4
  n9 -->|Applied by| n15
  n9 -->|Applied by| n16
  n9 -->|Applied by| n14
  n9 -->|Applied by| n11
  n9 -->|Applied by| n8
  n11 -->|Serves| n44
  n12 -->|Serves| n44
  n13 -->|Implements| n6
  n13 -->|Depends on| n12
  n14 -->|Serves| n44
  n14 -->|Implements| n4
  n14 -->|Implements| n16
  n15 -->|Implements| n4
  n17 -->|Serves| n44
  n20 -->|Serves| n44
  n21 -->|Serves| n44
  n21 -->|Implements| n23
  n21 -->|Depends on| n37
  n21 -->|Depends on| n27
  n21 -->|Depends on| n28
  n21 -->|Depends on| n35
  n21 -->|Depends on| n119
  n22 -->|Serves| n44
  n22 -->|Applied by| n27
  n22 -->|Applied by| n21
  n24 -->|Serves| n44
  n24 -->|Applied by| n23
  n24 -->|Applied by| n21
  n24 -->|Applied by| n25
  n26 -->|Serves| n44
  n29 -->|Serves| n44
  n29 -->|Applied by| n28
  n29 -->|Applied by| n30
  n29 -->|Applied by| n33
  n29 -->|Applied by| n32
  n29 -->|Applied by| n31
  n29 -->|Applied by| n34
  n30 -->|Serves| n44
  n30 -->|Implements| n28
  n30 -->|Depends on| n35
  n31 -->|Serves| n44
  n31 -->|Implements| n28
  n31 -->|Depends on| n35
  n32 -->|Serves| n44
  n32 -->|Implements| n28
  n32 -->|Depends on| n35
  n33 -->|Serves| n44
  n33 -->|Implements| n28
  n33 -->|Depends on| n35
  n34 -->|Serves| n44
  n34 -->|Implements| n28
  n34 -->|Depends on| n35
  n35 -->|Serves| n44
  n36 -->|Serves| n44
  n38 -->|Serves| n44
  n39 -->|Serves| n44
  n40 -->|Serves| n44
  n41 -->|Serves| n44
  n42 -->|Serves| n44
  n43 -->|Serves| n44
  n45 -->|Implements| n37
  n45 -->|Depends on| n36
  n45 -->|Depends on| n48
  n45 -->|Depends on| n49
  n45 -->|Depends on| n46
  n46 -->|Serves| n44
  n47 -->|Implements| n48
  n47 -->|Depends on| n49
  n47 -->|Depends on| n46
  n50 -->|Serves| n44
  n52 -->|Serves| n44
  n52 -->|Applied by| n53
  n52 -->|Applied by| n54
  n52 -->|Applied by| n51
  n53 -->|Serves| n44
  n53 -->|Implements| n51
  n53 -->|Depends on| n54
  n53 -->|Depends on| n55
  n53 -->|Depends on| n50
  n53 -->|Depends on| n56
  n54 -->|Serves| n44
  n56 -->|Serves| n44
  n57 -->|Serves| n44
  n58 -->|Serves| n44
  n59 -->|Written in| n120
  n61 -->|Verifies| n2
  n61 -->|Verifies| n3
  n61 -->|Verifies| n36
  n61 -->|Verifies| n13
  n61 -->|Verifies| n7
  n61 -->|Verifies| n21
  n61 -->|Verifies| n96
  n61 -->|Verifies| n92
  n61 -->|In| n99
  n61 -->|Depends on| n1
  n61 -->|Depends on| n23
  n61 -->|Depends on| n60
  n61 -->|Depends on| n59
  n62 -->|Chooses| n2
  n62 -->|Chooses| n3
  n62 -->|Chooses| n21
  n62 -->|Chooses| n30
  n62 -->|Chooses| n53
  n62 -->|In| n99
  n62 -->|Serves| n44
  n63 -->|Chooses| n92
  n63 -->|In| n99
  n63 -->|Serves| n44
  n64 -->|Verifies| n30
  n64 -->|In| n99
  n64 -->|Depends on| n28
  n64 -->|Depends on| n69
  n64 -->|Depends on| n59
  n65 -->|Verifies| n31
  n65 -->|In| n70
  n65 -->|Depends on| n28
  n65 -->|Depends on| n69
  n65 -->|Depends on| n59
  n66 -->|Verifies| n32
  n66 -->|In| n74
  n66 -->|Depends on| n28
  n66 -->|Depends on| n69
  n66 -->|Depends on| n59
  n67 -->|Verifies| n33
  n67 -->|In| n79
  n67 -->|Depends on| n28
  n67 -->|Depends on| n69
  n67 -->|Depends on| n59
  n68 -->|Verifies| n34
  n68 -->|In| n81
  n68 -->|Depends on| n28
  n68 -->|Depends on| n69
  n68 -->|Depends on| n59
  n71 -->|Chooses| n31
  n71 -->|In| n70
  n71 -->|Serves| n44
  n72 -->|Serves| n44
  n72 -->|Applied by| n80
  n72 -->|Applied by| n73
  n72 -->|Applied by| n71
  n72 -->|Applied by| n82
  n73 -->|Chooses| n32
  n73 -->|In| n74
  n73 -->|Serves| n44
  n75 -->|Verifies| n21
  n75 -->|Verifies| n30
  n75 -->|In| n99
  n75 -->|Depends on| n1
  n75 -->|Depends on| n23
  n75 -->|Depends on| n60
  n75 -->|Depends on| n59
  n76 -->|Chooses| n13
  n76 -->|Chooses| n7
  n76 -->|In| n99
  n76 -->|Serves| n44
  n77 -->|Serves| n44
  n77 -->|Implements| n48
  n77 -->|Depends on| n86
  n78 -->|In| n99
  n78 -->|Serves| n44
  n80 -->|Chooses| n33
  n80 -->|In| n79
  n80 -->|Serves| n44
  n82 -->|Chooses| n34
  n82 -->|In| n81
  n82 -->|Serves| n44
  n83 -->|Serves| n44
  n83 -->|Applied by| n62
  n83 -->|Applied by| n76
  n83 -->|Applied by| n85
  n83 -->|Applied by| n98
  n83 -->|Applied by| n97
  n83 -->|Applied by| n78
  n83 -->|Applied by| n63
  n84 -->|Verifies| n45
  n84 -->|Verifies| n36
  n84 -->|Verifies| n77
  n84 -->|Verifies| n94
  n84 -->|Verifies| n21
  n84 -->|In| n87
  n84 -->|Depends on| n23
  n84 -->|Depends on| n86
  n84 -->|Depends on| n59
  n85 -->|Chooses| n77
  n85 -->|Chooses| n94
  n85 -->|Chooses| n21
  n85 -->|Chooses| n30
  n85 -->|In| n87
  n85 -->|Serves| n44
  n89 -->|Verifies| n53
  n89 -->|Verifies| n93
  n89 -->|In| n99
  n89 -->|Depends on| n51
  n89 -->|Depends on| n88
  n89 -->|Depends on| n59
  n90 -->|Verifies| n8
  n90 -->|Verifies| n95
  n90 -->|Verifies| n14
  n90 -->|Verifies| n2
  n90 -->|In| n99
  n90 -->|Depends on| n8
  n90 -->|Depends on| n1
  n90 -->|Depends on| n16
  n90 -->|Depends on| n11
  n90 -->|Depends on| n60
  n90 -->|Depends on| n59
  n92 -->|Serves| n44
  n92 -->|Implements| n27
  n92 -->|Depends on| n60
  n93 -->|Serves| n44
  n93 -->|Implements| n55
  n93 -->|Depends on| n91
  n94 -->|Serves| n44
  n94 -->|Implements| n49
  n94 -->|Depends on| n86
  n95 -->|Serves| n44
  n95 -->|Implements| n10
  n95 -->|Depends on| n60
  n96 -->|Serves| n44
  n96 -->|Implements| n18
  n96 -->|Depends on| n60
  n97 -->|Chooses| n96
  n97 -->|Chooses| n93
  n97 -->|Chooses| n95
  n97 -->|Chooses| n14
  n97 -->|In| n99
  n97 -->|Serves| n44
  n98 -->|Chooses| n45
  n98 -->|In| n87
  n98 -->|Serves| n44
  n100 -->|Serves| n44
  n101 -->|Serves| n44
  n102 -->|Serves| n44
  n102 -->|Applied by| n104
  n103 -->|Ships| n110
  n103 -->|Follows the policy| n111
  n104 -->|In| n116
  n105 -->|Serves| n44
  n107 -->|Runs elsewhere| n103
  n107 -->|Its writer's settings| n106
  n108 -->|Serves| n44
  n109 -->|Ships| n107
  n111 -->|Its obligations| n101
  n111 -->|Its obligations| n108
  n111 -->|Its obligations| n100
  n111 -->|Its obligations| n105
  n113 -->|Serves| n44
  n114 -->|In| n116
  n115 -->|Serves| n44
  n117 -->|In| n112
  n118 -->|Serves| n44
  n118 -->|Applied by| n114
  n118 -->|Applied by| n117
  n119 -->|Written in| n120
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
