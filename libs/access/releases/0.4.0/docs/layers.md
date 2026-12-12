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
    n12["The cost scrypt hashes with<br/><small>Decision</small>"]:::neutral
    n13["Scrypt, as OWASP says<br/><small>Standard</small>"]:::neutral
    n14["Scrypt in Node.js<br/><small>Implementation</small>"]:::held
    n15["Secrets in memory<br/><small>Function</small>"]:::held
    n16["Secrets in the environment<br/><small>Implementation</small>"]:::neutral
    n17["The secrets a scenario gives<br/><small>Port</small>"]:::neutral
    n18["A session<br/><small>Entity</small>"]:::held
    n19["How a product's sessions are<br/><small>Port</small>"]:::neutral
    n20["The tokens of sessions<br/><small>Port</small>"]:::neutral
    n21["A session's token<br/><small>Standard</small>"]:::neutral
  end
  subgraph admission["Access · Admission"]
    n22["Admitted by identity and roles<br/><small>Function</small>"]:::held
    n23["Who calls carries their attributes<br/><small>Architecture decision</small>"]:::held
    n24["The admission<br/><small>Port</small>"]:::neutral
    n25["Who calls is checked before the body<br/><small>Architecture decision</small>"]:::held
    n26["A rule that guards a call<br/><small>Port</small>"]:::neutral
  end
  subgraph attributes["Access · Attributes"]
    n27["Attribute-based access control<br/><small>Standard</small>"]:::neutral
    n28["The attributes of who calls<br/><small>Port</small>"]:::neutral
  end
  subgraph combining["Access · Combining"]
    n29["How rules combine<br/><small>Port</small>"]:::neutral
    n30["How rules combine is the product's strategy<br/><small>Architecture decision</small>"]:::held
    n31["Deny overrides<br/><small>Function</small>"]:::held
    n32["Deny unless permit<br/><small>Function</small>"]:::held
    n33["First applicable<br/><small>Function</small>"]:::held
    n34["Permit overrides<br/><small>Function</small>"]:::held
    n35["Permit unless deny<br/><small>Function</small>"]:::held
    n36["XACML 3.0<br/><small>Standard</small>"]:::neutral
  end
  subgraph identification["Access · Identification"]
    n37["The token a request carries<br/><small>Function</small>"]:::held
    n38["Who calls<br/><small>Port</small>"]:::neutral
  end
  subgraph packages["Access · Packages"]
    n39["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n40["The library of data<br/><small>Package</small>"]:::neutral
    n41["The judgment<br/><small>Package</small>"]:::neutral
    n42["Trame<br/><small>Package</small>"]:::neutral
    n43["The people of the repository<br/><small>Package</small>"]:::neutral
    n44["std<br/><small>Package</small>"]:::neutral
  end
  subgraph product["Access · Product"]
    n45["Callers known<br/><small>Goal</small>"]:::neutral
  end
  subgraph provider["Access · Provider"]
    n46["Identified by the provider<br/><small>Implementation</small>"]:::held
    n47["JSON Web Tokens, as OpenID Connect signs them<br/><small>Standard</small>"]:::neutral
    n48["The keys the provider says<br/><small>Implementation</small>"]:::neutral
    n49["The provider's keys<br/><small>Port</small>"]:::neutral
    n50["The provider a product trusts<br/><small>Port</small>"]:::neutral
  end
  subgraph relations["Access · Relations"]
    n51["OpenFGA's model<br/><small>Standard</small>"]:::neutral
    n52["Relations<br/><small>Port</small>"]:::neutral
    n53["Relations as Zanzibar keeps them<br/><small>Architecture decision</small>"]:::held
    n54["Relations checked here<br/><small>Function</small>"]:::held
    n55["A relationship<br/><small>Entity</small>"]:::held
    n56["The product's model of relations<br/><small>Port</small>"]:::neutral
    n57["Zanzibar's notation<br/><small>Standard</small>"]:::neutral
  end
  subgraph releases["Access · Releases"]
    n58["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n59["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n60["Version 0.3.0<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["Access · Scenarios"]
    n61["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n62["What the scenarios give<br/><small>Decision</small>"]:::neutral
    n63["Accounts identify their people<br/><small>Scenario</small>"]:::held
    n64["Accounts on a database in memory<br/><small>Technical choice</small>"]:::held
    n65["The attributes the scenarios keep<br/><small>Technical choice</small>"]:::held
    n66["The provider of the scenarios, for its people alone<br/><small>Function</small>"]:::held
    n67["A model as a product might read it<br/><small>Decision</small>"]:::neutral
    n68["Deny overrides, played<br/><small>Scenario</small>"]:::held
    n69["Deny unless permit, played<br/><small>Scenario</small>"]:::held
    n70["First applicable, played<br/><small>Scenario</small>"]:::held
    n71["Permit overrides, played<br/><small>Scenario</small>"]:::held
    n72["Permit unless deny, played<br/><small>Scenario</small>"]:::held
    n73["Decisions to combine<br/><small>Decision</small>"]:::neutral
    n74["Deny unless permit<br/><small>Environment</small>"]:::neutral
    n75["Deny unless permit, where it is played<br/><small>Technical choice</small>"]:::held
    n76["Every algorithm is played<br/><small>Architecture decision</small>"]:::held
    n77["First applicable, where it is played<br/><small>Technical choice</small>"]:::held
    n78["First applicable<br/><small>Environment</small>"]:::neutral
    n79["Rules that guard a call<br/><small>Scenario</small>"]:::held
    n80["Hashed and drawn for real<br/><small>Technical choice</small>"]:::held
    n81["The provider's keys, in memory<br/><small>Function</small>"]:::held
    n82["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n83["A model read from its JSON<br/><small>Environment</small>"]:::neutral
    n84["The model read from its JSON<br/><small>Function</small>"]:::held
    n85["The model read from its JSON, where it is played<br/><small>Technical choice</small>"]:::held
    n86["Relations of a model read from its JSON<br/><small>Scenario</small>"]:::held
    n87["Permit overrides<br/><small>Environment</small>"]:::neutral
    n88["Each algorithm where it is played<br/><small>Technical choice</small>"]:::held
    n89["Permit unless deny<br/><small>Environment</small>"]:::neutral
    n90["Permit unless deny, where it is played<br/><small>Technical choice</small>"]:::held
    n91["Played on what a product runs<br/><small>Architecture decision</small>"]:::held
    n92["Each way of trusting the provider where it is played<br/><small>Technical choice</small>"]:::held
    n93["The provider for its people alone, where it is played<br/><small>Technical choice</small>"]:::held
    n94["A provider identifies its people alone<br/><small>Scenario</small>"]:::held
    n95["A provider identifies its people<br/><small>Scenario</small>"]:::held
    n96["A provider in memory<br/><small>Technical choice</small>"]:::held
    n97["A provider's sample<br/><small>Decision</small>"]:::neutral
    n98["A provider<br/><small>Environment</small>"]:::neutral
    n99["A provider trusted for its people alone<br/><small>Environment</small>"]:::neutral
    n100["Relations of the scenarios<br/><small>Decision</small>"]:::neutral
    n101["Relations follow the model<br/><small>Scenario</small>"]:::held
    n102["The root account made at a deployment<br/><small>Scenario</small>"]:::held
    n103["The model of the scenarios<br/><small>Decision</small>"]:::neutral
    n104["What the scenarios keep of their people<br/><small>Function</small>"]:::held
    n105["The model the scenarios follow<br/><small>Function</small>"]:::held
    n106["The provider of the scenarios<br/><small>Function</small>"]:::held
    n107["The scenarios' first administrator<br/><small>Function</small>"]:::held
    n108["Sessions of the scenarios<br/><small>Function</small>"]:::held
    n109["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n110["Signatures checked for real<br/><small>Technical choice</small>"]:::held
    n111["Test<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Access · SDLC"]
    n112["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n113["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n114["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n115["The next version<br/><small>Shipment</small>"]:::unknown
    n116["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n117["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n118["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n119["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n120["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n121["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n122["What it states, published<br/><small>Obligation</small>"]:::neutral
    n123["The library of access<br/><small>Artefact</small>"]:::unknown
    n124["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Access · What it takes"]
    n125["Browser<br/><small>Environment</small>"]:::neutral
    n126["commands<br/><small>Package</small>"]:::neutral
    n127["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n128["documents<br/><small>Package</small>"]:::neutral
    n129["Local<br/><small>Environment</small>"]:::neutral
    n130["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n131["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph words["Access · Words"]
    n132["What the admission says<br/><small>Message catalog</small>"]:::neutral
    n133["The language of the library's words<br/><small>Decision</small>"]:::neutral
  end
  n0 -->|Serves| n45
  n2 -->|Serves| n45
  n2 -->|Implements| n1
  n2 -->|Depends on| n0
  n2 -->|Depends on| n18
  n2 -->|Depends on| n5
  n2 -->|Depends on| n6
  n2 -->|Depends on| n20
  n2 -->|Depends on| n19
  n3 -->|Serves| n45
  n3 -->|Implements| n38
  n3 -->|Depends on| n37
  n3 -->|Depends on| n18
  n3 -->|Depends on| n5
  n3 -->|Depends on| n20
  n5 -->|Serves| n45
  n7 -->|Implements| n20
  n7 -->|Depends on| n21
  n8 -->|Serves| n45
  n8 -->|Depends on| n1
  n8 -->|Depends on| n10
  n8 -->|Depends on| n4
  n8 -->|Depends on| n11
  n9 -->|Serves| n45
  n9 -->|Applied by| n10
  n9 -->|Applied by| n4
  n9 -->|Applied by| n16
  n9 -->|Applied by| n17
  n9 -->|Applied by| n15
  n9 -->|Applied by| n11
  n9 -->|Applied by| n8
  n11 -->|Serves| n45
  n13 -->|Serves| n45
  n14 -->|Implements| n6
  n14 -->|Depends on| n13
  n14 -->|Depends on| n12
  n15 -->|Serves| n45
  n15 -->|Implements| n4
  n15 -->|Implements| n17
  n16 -->|Implements| n4
  n18 -->|Serves| n45
  n21 -->|Serves| n45
  n22 -->|Serves| n45
  n22 -->|Implements| n24
  n22 -->|Depends on| n38
  n22 -->|Depends on| n28
  n22 -->|Depends on| n29
  n22 -->|Depends on| n36
  n22 -->|Depends on| n132
  n23 -->|Serves| n45
  n23 -->|Applied by| n28
  n23 -->|Applied by| n22
  n25 -->|Serves| n45
  n25 -->|Applied by| n24
  n25 -->|Applied by| n22
  n25 -->|Applied by| n26
  n27 -->|Serves| n45
  n30 -->|Serves| n45
  n30 -->|Applied by| n29
  n30 -->|Applied by| n31
  n30 -->|Applied by| n34
  n30 -->|Applied by| n33
  n30 -->|Applied by| n32
  n30 -->|Applied by| n35
  n31 -->|Serves| n45
  n31 -->|Implements| n29
  n31 -->|Depends on| n36
  n32 -->|Serves| n45
  n32 -->|Implements| n29
  n32 -->|Depends on| n36
  n33 -->|Serves| n45
  n33 -->|Implements| n29
  n33 -->|Depends on| n36
  n34 -->|Serves| n45
  n34 -->|Implements| n29
  n34 -->|Depends on| n36
  n35 -->|Serves| n45
  n35 -->|Implements| n29
  n35 -->|Depends on| n36
  n36 -->|Serves| n45
  n37 -->|Serves| n45
  n39 -->|Serves| n45
  n40 -->|Serves| n45
  n41 -->|Serves| n45
  n42 -->|Serves| n45
  n43 -->|Serves| n45
  n44 -->|Serves| n45
  n46 -->|Implements| n38
  n46 -->|Depends on| n37
  n46 -->|Depends on| n49
  n46 -->|Depends on| n50
  n46 -->|Depends on| n47
  n47 -->|Serves| n45
  n48 -->|Implements| n49
  n48 -->|Depends on| n50
  n48 -->|Depends on| n47
  n51 -->|Serves| n45
  n53 -->|Serves| n45
  n53 -->|Applied by| n54
  n53 -->|Applied by| n55
  n53 -->|Applied by| n52
  n54 -->|Serves| n45
  n54 -->|Implements| n52
  n54 -->|Depends on| n55
  n54 -->|Depends on| n56
  n54 -->|Depends on| n51
  n54 -->|Depends on| n57
  n55 -->|Serves| n45
  n57 -->|Serves| n45
  n58 -->|Serves| n45
  n59 -->|Serves| n45
  n60 -->|Serves| n45
  n61 -->|Written in| n133
  n63 -->|Verifies| n2
  n63 -->|Verifies| n3
  n63 -->|Verifies| n37
  n63 -->|Verifies| n14
  n63 -->|Verifies| n7
  n63 -->|Verifies| n22
  n63 -->|Verifies| n108
  n63 -->|Verifies| n104
  n63 -->|In| n111
  n63 -->|Decides for itself| n12
  n63 -->|Depends on| n1
  n63 -->|Depends on| n24
  n63 -->|Depends on| n6
  n63 -->|Depends on| n62
  n63 -->|Depends on| n61
  n64 -->|Chooses| n2
  n64 -->|Chooses| n3
  n64 -->|Chooses| n22
  n64 -->|Chooses| n31
  n64 -->|Chooses| n54
  n64 -->|In| n111
  n64 -->|In| n83
  n64 -->|Serves| n45
  n65 -->|Chooses| n104
  n65 -->|In| n111
  n65 -->|Serves| n45
  n66 -->|Serves| n45
  n66 -->|Implements| n50
  n66 -->|Depends on| n97
  n68 -->|Verifies| n31
  n68 -->|In| n111
  n68 -->|Depends on| n29
  n68 -->|Depends on| n73
  n68 -->|Depends on| n61
  n69 -->|Verifies| n32
  n69 -->|In| n74
  n69 -->|Depends on| n29
  n69 -->|Depends on| n73
  n69 -->|Depends on| n61
  n70 -->|Verifies| n33
  n70 -->|In| n78
  n70 -->|Depends on| n29
  n70 -->|Depends on| n73
  n70 -->|Depends on| n61
  n71 -->|Verifies| n34
  n71 -->|In| n87
  n71 -->|Depends on| n29
  n71 -->|Depends on| n73
  n71 -->|Depends on| n61
  n72 -->|Verifies| n35
  n72 -->|In| n89
  n72 -->|Depends on| n29
  n72 -->|Depends on| n73
  n72 -->|Depends on| n61
  n75 -->|Chooses| n32
  n75 -->|In| n74
  n75 -->|Serves| n45
  n76 -->|Serves| n45
  n76 -->|Applied by| n88
  n76 -->|Applied by| n77
  n76 -->|Applied by| n75
  n76 -->|Applied by| n90
  n77 -->|Chooses| n33
  n77 -->|In| n78
  n77 -->|Serves| n45
  n79 -->|Verifies| n22
  n79 -->|Verifies| n31
  n79 -->|In| n111
  n79 -->|Decides for itself| n12
  n79 -->|Depends on| n1
  n79 -->|Depends on| n24
  n79 -->|Depends on| n62
  n79 -->|Depends on| n61
  n80 -->|Chooses| n14
  n80 -->|Chooses| n7
  n80 -->|In| n111
  n80 -->|In| n83
  n80 -->|Serves| n45
  n81 -->|Serves| n45
  n81 -->|Implements| n49
  n81 -->|Depends on| n97
  n82 -->|In| n111
  n82 -->|Serves| n45
  n84 -->|Serves| n45
  n84 -->|Implements| n56
  n84 -->|Depends on| n67
  n85 -->|Chooses| n84
  n85 -->|In| n83
  n85 -->|Serves| n45
  n86 -->|Verifies| n54
  n86 -->|Verifies| n84
  n86 -->|In| n83
  n86 -->|Depends on| n52
  n86 -->|Depends on| n67
  n86 -->|Depends on| n61
  n88 -->|Chooses| n34
  n88 -->|In| n87
  n88 -->|Serves| n45
  n90 -->|Chooses| n35
  n90 -->|In| n89
  n90 -->|Serves| n45
  n91 -->|Serves| n45
  n91 -->|Applied by| n64
  n91 -->|Applied by| n80
  n91 -->|Applied by| n96
  n91 -->|Applied by| n110
  n91 -->|Applied by| n109
  n91 -->|Applied by| n82
  n91 -->|Applied by| n65
  n91 -->|Applied by| n92
  n91 -->|Applied by| n93
  n91 -->|Applied by| n85
  n92 -->|Chooses| n106
  n92 -->|In| n98
  n92 -->|Serves| n45
  n93 -->|Chooses| n66
  n93 -->|In| n99
  n93 -->|Serves| n45
  n94 -->|Verifies| n46
  n94 -->|Verifies| n66
  n94 -->|Verifies| n22
  n94 -->|In| n99
  n94 -->|Depends on| n24
  n94 -->|Depends on| n97
  n94 -->|Depends on| n61
  n95 -->|Verifies| n46
  n95 -->|Verifies| n37
  n95 -->|Verifies| n81
  n95 -->|Verifies| n106
  n95 -->|Verifies| n22
  n95 -->|In| n98
  n95 -->|Depends on| n24
  n95 -->|Depends on| n97
  n95 -->|Depends on| n61
  n96 -->|Chooses| n81
  n96 -->|Chooses| n22
  n96 -->|Chooses| n31
  n96 -->|In| n98
  n96 -->|In| n99
  n96 -->|Serves| n45
  n101 -->|Verifies| n54
  n101 -->|Verifies| n105
  n101 -->|In| n111
  n101 -->|Depends on| n52
  n101 -->|Depends on| n100
  n101 -->|Depends on| n61
  n102 -->|Verifies| n8
  n102 -->|Verifies| n107
  n102 -->|Verifies| n15
  n102 -->|Verifies| n2
  n102 -->|In| n111
  n102 -->|Decides for itself| n12
  n102 -->|Depends on| n8
  n102 -->|Depends on| n1
  n102 -->|Depends on| n17
  n102 -->|Depends on| n11
  n102 -->|Depends on| n62
  n102 -->|Depends on| n61
  n104 -->|Serves| n45
  n104 -->|Implements| n28
  n104 -->|Depends on| n62
  n105 -->|Serves| n45
  n105 -->|Implements| n56
  n105 -->|Depends on| n103
  n106 -->|Serves| n45
  n106 -->|Implements| n50
  n106 -->|Depends on| n97
  n107 -->|Serves| n45
  n107 -->|Implements| n10
  n107 -->|Depends on| n62
  n108 -->|Serves| n45
  n108 -->|Implements| n19
  n108 -->|Depends on| n62
  n109 -->|Chooses| n108
  n109 -->|Chooses| n105
  n109 -->|Chooses| n107
  n109 -->|Chooses| n15
  n109 -->|In| n111
  n109 -->|Serves| n45
  n110 -->|Chooses| n46
  n110 -->|In| n98
  n110 -->|In| n99
  n110 -->|Serves| n45
  n112 -->|Serves| n45
  n113 -->|Serves| n45
  n114 -->|Serves| n45
  n114 -->|Applied by| n116
  n115 -->|Ships| n123
  n115 -->|Follows the policy| n124
  n116 -->|In| n129
  n117 -->|Serves| n45
  n119 -->|Runs elsewhere| n115
  n119 -->|Its writer's settings| n118
  n120 -->|Serves| n45
  n121 -->|Ships| n119
  n122 -->|Serves| n45
  n124 -->|Its obligations| n113
  n124 -->|Its obligations| n120
  n124 -->|Its obligations| n112
  n124 -->|Its obligations| n117
  n124 -->|Its obligations| n122
  n126 -->|Serves| n45
  n127 -->|In| n129
  n128 -->|Serves| n45
  n130 -->|In| n125
  n131 -->|Serves| n45
  n131 -->|Applied by| n127
  n131 -->|Applied by| n130
  n132 -->|Written in| n133
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
