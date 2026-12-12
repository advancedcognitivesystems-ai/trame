# Layers

*The graph in force on 12 December 2026, ordered by distance to the goals.*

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
    n59["Version 0.3.0<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["Access · Scenarios"]
    n60["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n61["What the scenarios give<br/><small>Decision</small>"]:::neutral
    n62["Accounts identify their people<br/><small>Scenario</small>"]:::held
    n63["Accounts on a database in memory<br/><small>Technical choice</small>"]:::held
    n64["The attributes the scenarios keep<br/><small>Technical choice</small>"]:::held
    n65["The provider of the scenarios, for its people alone<br/><small>Function</small>"]:::held
    n66["A model as a product might read it<br/><small>Decision</small>"]:::neutral
    n67["Deny overrides, played<br/><small>Scenario</small>"]:::held
    n68["Deny unless permit, played<br/><small>Scenario</small>"]:::held
    n69["First applicable, played<br/><small>Scenario</small>"]:::held
    n70["Permit overrides, played<br/><small>Scenario</small>"]:::held
    n71["Permit unless deny, played<br/><small>Scenario</small>"]:::held
    n72["Decisions to combine<br/><small>Decision</small>"]:::neutral
    n73["Deny unless permit<br/><small>Environment</small>"]:::neutral
    n74["Deny unless permit, where it is played<br/><small>Technical choice</small>"]:::held
    n75["Every algorithm is played<br/><small>Architecture decision</small>"]:::held
    n76["First applicable, where it is played<br/><small>Technical choice</small>"]:::held
    n77["First applicable<br/><small>Environment</small>"]:::neutral
    n78["Rules that guard a call<br/><small>Scenario</small>"]:::held
    n79["Hashed and drawn for real<br/><small>Technical choice</small>"]:::held
    n80["The provider's keys, in memory<br/><small>Function</small>"]:::held
    n81["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n82["A model read from its JSON<br/><small>Environment</small>"]:::neutral
    n83["The model read from its JSON<br/><small>Function</small>"]:::held
    n84["The model read from its JSON, where it is played<br/><small>Technical choice</small>"]:::held
    n85["Relations of a model read from its JSON<br/><small>Scenario</small>"]:::held
    n86["Permit overrides<br/><small>Environment</small>"]:::neutral
    n87["Each algorithm where it is played<br/><small>Technical choice</small>"]:::held
    n88["Permit unless deny<br/><small>Environment</small>"]:::neutral
    n89["Permit unless deny, where it is played<br/><small>Technical choice</small>"]:::held
    n90["Played on what a product runs<br/><small>Architecture decision</small>"]:::held
    n91["Each way of trusting the provider where it is played<br/><small>Technical choice</small>"]:::held
    n92["The provider for its people alone, where it is played<br/><small>Technical choice</small>"]:::held
    n93["A provider identifies its people alone<br/><small>Scenario</small>"]:::held
    n94["A provider identifies its people<br/><small>Scenario</small>"]:::held
    n95["A provider in memory<br/><small>Technical choice</small>"]:::held
    n96["A provider's sample<br/><small>Decision</small>"]:::neutral
    n97["A provider<br/><small>Environment</small>"]:::neutral
    n98["A provider trusted for its people alone<br/><small>Environment</small>"]:::neutral
    n99["Relations of the scenarios<br/><small>Decision</small>"]:::neutral
    n100["Relations follow the model<br/><small>Scenario</small>"]:::held
    n101["The root account made at a deployment<br/><small>Scenario</small>"]:::held
    n102["The model of the scenarios<br/><small>Decision</small>"]:::neutral
    n103["What the scenarios keep of their people<br/><small>Function</small>"]:::held
    n104["The model the scenarios follow<br/><small>Function</small>"]:::held
    n105["The provider of the scenarios<br/><small>Function</small>"]:::held
    n106["The scenarios' first administrator<br/><small>Function</small>"]:::held
    n107["Sessions of the scenarios<br/><small>Function</small>"]:::held
    n108["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n109["Signatures checked for real<br/><small>Technical choice</small>"]:::held
    n110["Test<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Access · SDLC"]
    n111["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n112["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n113["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n114["The next version<br/><small>Shipment</small>"]:::unknown
    n115["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n116["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n117["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n118["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n119["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n120["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n121["What it states, published<br/><small>Obligation</small>"]:::neutral
    n122["The library of access<br/><small>Artefact</small>"]:::unknown
    n123["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Access · What it takes"]
    n124["Browser<br/><small>Environment</small>"]:::neutral
    n125["commands<br/><small>Package</small>"]:::neutral
    n126["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n127["documents<br/><small>Package</small>"]:::neutral
    n128["Local<br/><small>Environment</small>"]:::neutral
    n129["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n130["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph words["Access · Words"]
    n131["What the admission says<br/><small>Message catalog</small>"]:::neutral
    n132["The language of the library's words<br/><small>Decision</small>"]:::neutral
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
  n21 -->|Depends on| n131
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
  n59 -->|Serves| n44
  n60 -->|Written in| n132
  n62 -->|Verifies| n2
  n62 -->|Verifies| n3
  n62 -->|Verifies| n36
  n62 -->|Verifies| n13
  n62 -->|Verifies| n7
  n62 -->|Verifies| n21
  n62 -->|Verifies| n107
  n62 -->|Verifies| n103
  n62 -->|In| n110
  n62 -->|Depends on| n1
  n62 -->|Depends on| n23
  n62 -->|Depends on| n6
  n62 -->|Depends on| n61
  n62 -->|Depends on| n60
  n63 -->|Chooses| n2
  n63 -->|Chooses| n3
  n63 -->|Chooses| n21
  n63 -->|Chooses| n30
  n63 -->|Chooses| n53
  n63 -->|In| n110
  n63 -->|In| n82
  n63 -->|Serves| n44
  n64 -->|Chooses| n103
  n64 -->|In| n110
  n64 -->|Serves| n44
  n65 -->|Serves| n44
  n65 -->|Implements| n49
  n65 -->|Depends on| n96
  n67 -->|Verifies| n30
  n67 -->|In| n110
  n67 -->|Depends on| n28
  n67 -->|Depends on| n72
  n67 -->|Depends on| n60
  n68 -->|Verifies| n31
  n68 -->|In| n73
  n68 -->|Depends on| n28
  n68 -->|Depends on| n72
  n68 -->|Depends on| n60
  n69 -->|Verifies| n32
  n69 -->|In| n77
  n69 -->|Depends on| n28
  n69 -->|Depends on| n72
  n69 -->|Depends on| n60
  n70 -->|Verifies| n33
  n70 -->|In| n86
  n70 -->|Depends on| n28
  n70 -->|Depends on| n72
  n70 -->|Depends on| n60
  n71 -->|Verifies| n34
  n71 -->|In| n88
  n71 -->|Depends on| n28
  n71 -->|Depends on| n72
  n71 -->|Depends on| n60
  n74 -->|Chooses| n31
  n74 -->|In| n73
  n74 -->|Serves| n44
  n75 -->|Serves| n44
  n75 -->|Applied by| n87
  n75 -->|Applied by| n76
  n75 -->|Applied by| n74
  n75 -->|Applied by| n89
  n76 -->|Chooses| n32
  n76 -->|In| n77
  n76 -->|Serves| n44
  n78 -->|Verifies| n21
  n78 -->|Verifies| n30
  n78 -->|In| n110
  n78 -->|Depends on| n1
  n78 -->|Depends on| n23
  n78 -->|Depends on| n61
  n78 -->|Depends on| n60
  n79 -->|Chooses| n13
  n79 -->|Chooses| n7
  n79 -->|In| n110
  n79 -->|In| n82
  n79 -->|Serves| n44
  n80 -->|Serves| n44
  n80 -->|Implements| n48
  n80 -->|Depends on| n96
  n81 -->|In| n110
  n81 -->|Serves| n44
  n83 -->|Serves| n44
  n83 -->|Implements| n55
  n83 -->|Depends on| n66
  n84 -->|Chooses| n83
  n84 -->|In| n82
  n84 -->|Serves| n44
  n85 -->|Verifies| n53
  n85 -->|Verifies| n83
  n85 -->|In| n82
  n85 -->|Depends on| n51
  n85 -->|Depends on| n66
  n85 -->|Depends on| n60
  n87 -->|Chooses| n33
  n87 -->|In| n86
  n87 -->|Serves| n44
  n89 -->|Chooses| n34
  n89 -->|In| n88
  n89 -->|Serves| n44
  n90 -->|Serves| n44
  n90 -->|Applied by| n63
  n90 -->|Applied by| n79
  n90 -->|Applied by| n95
  n90 -->|Applied by| n109
  n90 -->|Applied by| n108
  n90 -->|Applied by| n81
  n90 -->|Applied by| n64
  n90 -->|Applied by| n91
  n90 -->|Applied by| n92
  n90 -->|Applied by| n84
  n91 -->|Chooses| n105
  n91 -->|In| n97
  n91 -->|Serves| n44
  n92 -->|Chooses| n65
  n92 -->|In| n98
  n92 -->|Serves| n44
  n93 -->|Verifies| n45
  n93 -->|Verifies| n65
  n93 -->|Verifies| n21
  n93 -->|In| n98
  n93 -->|Depends on| n23
  n93 -->|Depends on| n96
  n93 -->|Depends on| n60
  n94 -->|Verifies| n45
  n94 -->|Verifies| n36
  n94 -->|Verifies| n80
  n94 -->|Verifies| n105
  n94 -->|Verifies| n21
  n94 -->|In| n97
  n94 -->|Depends on| n23
  n94 -->|Depends on| n96
  n94 -->|Depends on| n60
  n95 -->|Chooses| n80
  n95 -->|Chooses| n21
  n95 -->|Chooses| n30
  n95 -->|In| n97
  n95 -->|In| n98
  n95 -->|Serves| n44
  n100 -->|Verifies| n53
  n100 -->|Verifies| n104
  n100 -->|In| n110
  n100 -->|Depends on| n51
  n100 -->|Depends on| n99
  n100 -->|Depends on| n60
  n101 -->|Verifies| n8
  n101 -->|Verifies| n106
  n101 -->|Verifies| n14
  n101 -->|Verifies| n2
  n101 -->|In| n110
  n101 -->|Depends on| n8
  n101 -->|Depends on| n1
  n101 -->|Depends on| n16
  n101 -->|Depends on| n11
  n101 -->|Depends on| n61
  n101 -->|Depends on| n60
  n103 -->|Serves| n44
  n103 -->|Implements| n27
  n103 -->|Depends on| n61
  n104 -->|Serves| n44
  n104 -->|Implements| n55
  n104 -->|Depends on| n102
  n105 -->|Serves| n44
  n105 -->|Implements| n49
  n105 -->|Depends on| n96
  n106 -->|Serves| n44
  n106 -->|Implements| n10
  n106 -->|Depends on| n61
  n107 -->|Serves| n44
  n107 -->|Implements| n18
  n107 -->|Depends on| n61
  n108 -->|Chooses| n107
  n108 -->|Chooses| n104
  n108 -->|Chooses| n106
  n108 -->|Chooses| n14
  n108 -->|In| n110
  n108 -->|Serves| n44
  n109 -->|Chooses| n45
  n109 -->|In| n97
  n109 -->|In| n98
  n109 -->|Serves| n44
  n111 -->|Serves| n44
  n112 -->|Serves| n44
  n113 -->|Serves| n44
  n113 -->|Applied by| n115
  n114 -->|Ships| n122
  n114 -->|Follows the policy| n123
  n115 -->|In| n128
  n116 -->|Serves| n44
  n118 -->|Runs elsewhere| n114
  n118 -->|Its writer's settings| n117
  n119 -->|Serves| n44
  n120 -->|Ships| n118
  n121 -->|Serves| n44
  n123 -->|Its obligations| n112
  n123 -->|Its obligations| n119
  n123 -->|Its obligations| n111
  n123 -->|Its obligations| n116
  n123 -->|Its obligations| n121
  n125 -->|Serves| n44
  n126 -->|In| n128
  n127 -->|Serves| n44
  n129 -->|In| n124
  n130 -->|Serves| n44
  n130 -->|Applied by| n126
  n130 -->|Applied by| n129
  n131 -->|Written in| n132
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
