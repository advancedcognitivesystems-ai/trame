# Layers

*The graph in force on 16 December 2026, ordered by distance to the goals.*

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
    n61["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n62["Version 0.5.0<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["Access · Scenarios"]
    n63["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n64["What the scenarios give<br/><small>Decision</small>"]:::neutral
    n65["Accounts identify their people<br/><small>Scenario</small>"]:::held
    n66["Accounts on a database in memory<br/><small>Technical choice</small>"]:::held
    n67["The attributes the scenarios keep<br/><small>Technical choice</small>"]:::held
    n68["The provider of the scenarios, for its people alone<br/><small>Function</small>"]:::held
    n69["A model as a product might read it<br/><small>Decision</small>"]:::neutral
    n70["Deny overrides, played<br/><small>Scenario</small>"]:::held
    n71["Deny unless permit, played<br/><small>Scenario</small>"]:::held
    n72["First applicable, played<br/><small>Scenario</small>"]:::held
    n73["Permit overrides, played<br/><small>Scenario</small>"]:::held
    n74["Permit unless deny, played<br/><small>Scenario</small>"]:::held
    n75["Decisions to combine<br/><small>Decision</small>"]:::neutral
    n76["Deny unless permit<br/><small>Environment</small>"]:::neutral
    n77["Deny unless permit, where it is played<br/><small>Technical choice</small>"]:::held
    n78["Every algorithm is played<br/><small>Architecture decision</small>"]:::held
    n79["First applicable, where it is played<br/><small>Technical choice</small>"]:::held
    n80["First applicable<br/><small>Environment</small>"]:::neutral
    n81["Rules that guard a call<br/><small>Scenario</small>"]:::held
    n82["Hashed and drawn for real<br/><small>Technical choice</small>"]:::held
    n83["The provider's keys, in memory<br/><small>Function</small>"]:::held
    n84["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n85["A model read from its JSON<br/><small>Environment</small>"]:::neutral
    n86["The model read from its JSON<br/><small>Function</small>"]:::held
    n87["The model read from its JSON, where it is played<br/><small>Technical choice</small>"]:::held
    n88["Relations of a model read from its JSON<br/><small>Scenario</small>"]:::held
    n89["Permit overrides<br/><small>Environment</small>"]:::neutral
    n90["Each algorithm where it is played<br/><small>Technical choice</small>"]:::held
    n91["Permit unless deny<br/><small>Environment</small>"]:::neutral
    n92["Permit unless deny, where it is played<br/><small>Technical choice</small>"]:::held
    n93["Played on what a product runs<br/><small>Architecture decision</small>"]:::held
    n94["Each way of trusting the provider where it is played<br/><small>Technical choice</small>"]:::held
    n95["The provider for its people alone, where it is played<br/><small>Technical choice</small>"]:::held
    n96["A provider identifies its people alone<br/><small>Scenario</small>"]:::held
    n97["A provider identifies its people<br/><small>Scenario</small>"]:::held
    n98["A provider in memory<br/><small>Technical choice</small>"]:::held
    n99["A provider's sample<br/><small>Decision</small>"]:::neutral
    n100["A provider<br/><small>Environment</small>"]:::neutral
    n101["A provider trusted for its people alone<br/><small>Environment</small>"]:::neutral
    n102["Relations of the scenarios<br/><small>Decision</small>"]:::neutral
    n103["Relations follow the model<br/><small>Scenario</small>"]:::held
    n104["The root account made at a deployment<br/><small>Scenario</small>"]:::held
    n105["The model of the scenarios<br/><small>Decision</small>"]:::neutral
    n106["What the scenarios keep of their people<br/><small>Function</small>"]:::held
    n107["The model the scenarios follow<br/><small>Function</small>"]:::held
    n108["The provider of the scenarios<br/><small>Function</small>"]:::held
    n109["The scenarios' first administrator<br/><small>Function</small>"]:::held
    n110["Sessions of the scenarios<br/><small>Function</small>"]:::held
    n111["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n112["Signatures checked for real<br/><small>Technical choice</small>"]:::held
    n113["Test<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Access · SDLC"]
    n114["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n115["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n116["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n117["The next version<br/><small>Shipment</small>"]:::held
    n118["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n119["The npm workflow<br/><small>Artefact</small>"]:::unknown
    n120["On npm<br/><small>Shipment</small>"]:::held
    n121["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n122["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n123["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n124["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n125["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n126["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n127["What it states, published<br/><small>Obligation</small>"]:::neutral
    n128["The library of access<br/><small>Artefact</small>"]:::held
    n129["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Access · What it takes"]
    n130["Browser<br/><small>Environment</small>"]:::neutral
    n131["commands<br/><small>Package</small>"]:::neutral
    n132["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n133["documents<br/><small>Package</small>"]:::neutral
    n134["Local<br/><small>Environment</small>"]:::neutral
    n135["The company's names on npm, chosen<br/><small>Technical choice</small>"]:::unknown
    n136["Our names on npm, here<br/><small>Function</small>"]:::unknown
    n137["npm<br/><small>Package</small>"]:::neutral
    n138["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n139["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::held
    n140["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph words["Access · Words"]
    n141["What the admission says<br/><small>Message catalog</small>"]:::neutral
    n142["The language of the library's words<br/><small>Decision</small>"]:::neutral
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
  n22 -->|Depends on| n141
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
  n61 -->|Serves| n45
  n62 -->|Serves| n45
  n63 -->|Written in| n142
  n65 -->|Verifies| n2
  n65 -->|Verifies| n3
  n65 -->|Verifies| n37
  n65 -->|Verifies| n14
  n65 -->|Verifies| n7
  n65 -->|Verifies| n22
  n65 -->|Verifies| n110
  n65 -->|Verifies| n106
  n65 -->|In| n113
  n65 -->|Decides for itself| n12
  n65 -->|Depends on| n1
  n65 -->|Depends on| n24
  n65 -->|Depends on| n6
  n65 -->|Depends on| n64
  n65 -->|Depends on| n63
  n66 -->|Chooses| n2
  n66 -->|Chooses| n3
  n66 -->|Chooses| n22
  n66 -->|Chooses| n31
  n66 -->|Chooses| n54
  n66 -->|In| n113
  n66 -->|In| n85
  n66 -->|Serves| n45
  n67 -->|Chooses| n106
  n67 -->|In| n113
  n67 -->|Serves| n45
  n68 -->|Serves| n45
  n68 -->|Implements| n50
  n68 -->|Depends on| n99
  n70 -->|Verifies| n31
  n70 -->|In| n113
  n70 -->|Depends on| n29
  n70 -->|Depends on| n75
  n70 -->|Depends on| n63
  n71 -->|Verifies| n32
  n71 -->|In| n76
  n71 -->|Depends on| n29
  n71 -->|Depends on| n75
  n71 -->|Depends on| n63
  n72 -->|Verifies| n33
  n72 -->|In| n80
  n72 -->|Depends on| n29
  n72 -->|Depends on| n75
  n72 -->|Depends on| n63
  n73 -->|Verifies| n34
  n73 -->|In| n89
  n73 -->|Depends on| n29
  n73 -->|Depends on| n75
  n73 -->|Depends on| n63
  n74 -->|Verifies| n35
  n74 -->|In| n91
  n74 -->|Depends on| n29
  n74 -->|Depends on| n75
  n74 -->|Depends on| n63
  n77 -->|Chooses| n32
  n77 -->|In| n76
  n77 -->|Serves| n45
  n78 -->|Serves| n45
  n78 -->|Applied by| n90
  n78 -->|Applied by| n79
  n78 -->|Applied by| n77
  n78 -->|Applied by| n92
  n79 -->|Chooses| n33
  n79 -->|In| n80
  n79 -->|Serves| n45
  n81 -->|Verifies| n22
  n81 -->|Verifies| n31
  n81 -->|In| n113
  n81 -->|Decides for itself| n12
  n81 -->|Depends on| n1
  n81 -->|Depends on| n24
  n81 -->|Depends on| n64
  n81 -->|Depends on| n63
  n82 -->|Chooses| n14
  n82 -->|Chooses| n7
  n82 -->|In| n113
  n82 -->|In| n85
  n82 -->|Serves| n45
  n83 -->|Serves| n45
  n83 -->|Implements| n49
  n83 -->|Depends on| n99
  n84 -->|In| n113
  n84 -->|Serves| n45
  n86 -->|Serves| n45
  n86 -->|Implements| n56
  n86 -->|Depends on| n69
  n87 -->|Chooses| n86
  n87 -->|In| n85
  n87 -->|Serves| n45
  n88 -->|Verifies| n54
  n88 -->|Verifies| n86
  n88 -->|In| n85
  n88 -->|Depends on| n52
  n88 -->|Depends on| n69
  n88 -->|Depends on| n63
  n90 -->|Chooses| n34
  n90 -->|In| n89
  n90 -->|Serves| n45
  n92 -->|Chooses| n35
  n92 -->|In| n91
  n92 -->|Serves| n45
  n93 -->|Serves| n45
  n93 -->|Applied by| n66
  n93 -->|Applied by| n82
  n93 -->|Applied by| n98
  n93 -->|Applied by| n112
  n93 -->|Applied by| n111
  n93 -->|Applied by| n84
  n93 -->|Applied by| n67
  n93 -->|Applied by| n94
  n93 -->|Applied by| n95
  n93 -->|Applied by| n87
  n94 -->|Chooses| n108
  n94 -->|In| n100
  n94 -->|Serves| n45
  n95 -->|Chooses| n68
  n95 -->|In| n101
  n95 -->|Serves| n45
  n96 -->|Verifies| n46
  n96 -->|Verifies| n68
  n96 -->|Verifies| n22
  n96 -->|In| n101
  n96 -->|Depends on| n24
  n96 -->|Depends on| n99
  n96 -->|Depends on| n63
  n97 -->|Verifies| n46
  n97 -->|Verifies| n37
  n97 -->|Verifies| n83
  n97 -->|Verifies| n108
  n97 -->|Verifies| n22
  n97 -->|In| n100
  n97 -->|Depends on| n24
  n97 -->|Depends on| n99
  n97 -->|Depends on| n63
  n98 -->|Chooses| n83
  n98 -->|Chooses| n22
  n98 -->|Chooses| n31
  n98 -->|In| n100
  n98 -->|In| n101
  n98 -->|Serves| n45
  n103 -->|Verifies| n54
  n103 -->|Verifies| n107
  n103 -->|In| n113
  n103 -->|Depends on| n52
  n103 -->|Depends on| n102
  n103 -->|Depends on| n63
  n104 -->|Verifies| n8
  n104 -->|Verifies| n109
  n104 -->|Verifies| n15
  n104 -->|Verifies| n2
  n104 -->|In| n113
  n104 -->|Decides for itself| n12
  n104 -->|Depends on| n8
  n104 -->|Depends on| n1
  n104 -->|Depends on| n17
  n104 -->|Depends on| n11
  n104 -->|Depends on| n64
  n104 -->|Depends on| n63
  n106 -->|Serves| n45
  n106 -->|Implements| n28
  n106 -->|Depends on| n64
  n107 -->|Serves| n45
  n107 -->|Implements| n56
  n107 -->|Depends on| n105
  n108 -->|Serves| n45
  n108 -->|Implements| n50
  n108 -->|Depends on| n99
  n109 -->|Serves| n45
  n109 -->|Implements| n10
  n109 -->|Depends on| n64
  n110 -->|Serves| n45
  n110 -->|Implements| n19
  n110 -->|Depends on| n64
  n111 -->|Chooses| n110
  n111 -->|Chooses| n107
  n111 -->|Chooses| n109
  n111 -->|Chooses| n15
  n111 -->|In| n113
  n111 -->|Serves| n45
  n112 -->|Chooses| n46
  n112 -->|In| n100
  n112 -->|In| n101
  n112 -->|Serves| n45
  n114 -->|Serves| n45
  n115 -->|Serves| n45
  n116 -->|Serves| n45
  n116 -->|Applied by| n121
  n117 -->|Ships| n128
  n117 -->|Follows the policy| n129
  n119 -->|Runs elsewhere| n120
  n119 -->|Its writer's settings| n118
  n120 -->|Ships| n128
  n120 -->|Programs assembled for| n134
  n121 -->|In| n134
  n122 -->|Serves| n45
  n124 -->|Runs elsewhere| n117
  n124 -->|Its writer's settings| n123
  n125 -->|Serves| n45
  n126 -->|Ships| n124
  n126 -->|Ships| n119
  n127 -->|Serves| n45
  n129 -->|Its obligations| n115
  n129 -->|Its obligations| n125
  n129 -->|Its obligations| n114
  n129 -->|Its obligations| n122
  n129 -->|Its obligations| n127
  n131 -->|Serves| n45
  n132 -->|In| n134
  n133 -->|Serves| n45
  n135 -->|Chooses| n136
  n135 -->|In| n134
  n136 -->|Serves| n45
  n137 -->|Serves| n45
  n138 -->|In| n130
  n139 -->|In| n134
  n140 -->|Serves| n45
  n140 -->|Applied by| n132
  n140 -->|Applied by| n138
  n140 -->|Applied by| n135
  n140 -->|Applied by| n139
  n141 -->|Written in| n142
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
