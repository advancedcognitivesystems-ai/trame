# Layers

*The graph in force on 8 December 2026, ordered by distance to the goals.*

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
    n47["Version 0.2.0<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["Access · Scenarios"]
    n48["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n49["What the scenarios give<br/><small>Decision</small>"]:::neutral
    n50["Accounts identify their people<br/><small>Scenario</small>"]:::held
    n51["Accounts on a database in memory<br/><small>Technical choice</small>"]:::held
    n52["Deny overrides, played<br/><small>Scenario</small>"]:::held
    n53["Deny unless permit, played<br/><small>Scenario</small>"]:::held
    n54["First applicable, played<br/><small>Scenario</small>"]:::held
    n55["Permit overrides, played<br/><small>Scenario</small>"]:::held
    n56["Permit unless deny, played<br/><small>Scenario</small>"]:::held
    n57["Decisions to combine<br/><small>Decision</small>"]:::neutral
    n58["Deny unless permit<br/><small>Environment</small>"]:::neutral
    n59["Deny unless permit, where it is played<br/><small>Technical choice</small>"]:::held
    n60["Every algorithm is played<br/><small>Architecture decision</small>"]:::held
    n61["First applicable, where it is played<br/><small>Technical choice</small>"]:::held
    n62["First applicable<br/><small>Environment</small>"]:::neutral
    n63["Rules that guard a call<br/><small>Scenario</small>"]:::held
    n64["Hashed and drawn for real<br/><small>Technical choice</small>"]:::held
    n65["The provider's keys, in memory<br/><small>Function</small>"]:::held
    n66["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n67["Permit overrides<br/><small>Environment</small>"]:::neutral
    n68["Each algorithm where it is played<br/><small>Technical choice</small>"]:::held
    n69["Permit unless deny<br/><small>Environment</small>"]:::neutral
    n70["Permit unless deny, where it is played<br/><small>Technical choice</small>"]:::held
    n71["Played on what a product runs<br/><small>Architecture decision</small>"]:::held
    n72["A provider identifies its people<br/><small>Scenario</small>"]:::held
    n73["A provider in memory<br/><small>Technical choice</small>"]:::held
    n74["A provider's sample<br/><small>Decision</small>"]:::neutral
    n75["A provider<br/><small>Environment</small>"]:::neutral
    n76["Relations of the scenarios<br/><small>Decision</small>"]:::neutral
    n77["Relations follow the model<br/><small>Scenario</small>"]:::held
    n78["The model of the scenarios<br/><small>Decision</small>"]:::neutral
    n79["The model the scenarios follow<br/><small>Function</small>"]:::held
    n80["The provider of the scenarios<br/><small>Function</small>"]:::held
    n81["Sessions of the scenarios<br/><small>Function</small>"]:::held
    n82["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n83["Signatures checked for real<br/><small>Technical choice</small>"]:::held
    n84["Test<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Access · SDLC"]
    n85["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n86["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n87["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n88["The next version<br/><small>Shipment</small>"]:::unknown
    n89["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n90["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n91["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n92["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n93["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n94["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n95["The library of access<br/><small>Artefact</small>"]:::unknown
    n96["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Access · What it takes"]
    n97["Browser<br/><small>Environment</small>"]:::neutral
    n98["commands<br/><small>Package</small>"]:::neutral
    n99["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n100["documents<br/><small>Package</small>"]:::neutral
    n101["Local<br/><small>Environment</small>"]:::neutral
    n102["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n103["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  subgraph words["Access · Words"]
    n104["What the admission says<br/><small>Message catalog</small>"]:::neutral
    n105["The language of the library's words<br/><small>Decision</small>"]:::neutral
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
  n13 -->|Depends on| n104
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
  n47 -->|Serves| n33
  n48 -->|Written in| n105
  n50 -->|Verifies| n2
  n50 -->|Verifies| n3
  n50 -->|Verifies| n25
  n50 -->|Verifies| n8
  n50 -->|Verifies| n6
  n50 -->|Verifies| n13
  n50 -->|Verifies| n81
  n50 -->|In| n84
  n50 -->|Depends on| n1
  n50 -->|Depends on| n14
  n50 -->|Depends on| n49
  n50 -->|Depends on| n48
  n51 -->|Chooses| n2
  n51 -->|Chooses| n3
  n51 -->|Chooses| n13
  n51 -->|Chooses| n19
  n51 -->|Chooses| n42
  n51 -->|In| n84
  n51 -->|Serves| n33
  n52 -->|Verifies| n19
  n52 -->|In| n84
  n52 -->|Depends on| n17
  n52 -->|Depends on| n57
  n52 -->|Depends on| n48
  n53 -->|Verifies| n20
  n53 -->|In| n58
  n53 -->|Depends on| n17
  n53 -->|Depends on| n57
  n53 -->|Depends on| n48
  n54 -->|Verifies| n21
  n54 -->|In| n62
  n54 -->|Depends on| n17
  n54 -->|Depends on| n57
  n54 -->|Depends on| n48
  n55 -->|Verifies| n22
  n55 -->|In| n67
  n55 -->|Depends on| n17
  n55 -->|Depends on| n57
  n55 -->|Depends on| n48
  n56 -->|Verifies| n23
  n56 -->|In| n69
  n56 -->|Depends on| n17
  n56 -->|Depends on| n57
  n56 -->|Depends on| n48
  n59 -->|Chooses| n20
  n59 -->|In| n58
  n59 -->|Serves| n33
  n60 -->|Serves| n33
  n60 -->|Applied by| n68
  n60 -->|Applied by| n61
  n60 -->|Applied by| n59
  n60 -->|Applied by| n70
  n61 -->|Chooses| n21
  n61 -->|In| n62
  n61 -->|Serves| n33
  n63 -->|Verifies| n13
  n63 -->|Verifies| n19
  n63 -->|In| n84
  n63 -->|Depends on| n1
  n63 -->|Depends on| n14
  n63 -->|Depends on| n49
  n63 -->|Depends on| n48
  n64 -->|Chooses| n8
  n64 -->|Chooses| n6
  n64 -->|In| n84
  n64 -->|Serves| n33
  n65 -->|Serves| n33
  n65 -->|Implements| n37
  n65 -->|Depends on| n74
  n66 -->|In| n84
  n66 -->|Serves| n33
  n68 -->|Chooses| n22
  n68 -->|In| n67
  n68 -->|Serves| n33
  n70 -->|Chooses| n23
  n70 -->|In| n69
  n70 -->|Serves| n33
  n71 -->|Serves| n33
  n71 -->|Applied by| n51
  n71 -->|Applied by| n64
  n71 -->|Applied by| n73
  n71 -->|Applied by| n83
  n71 -->|Applied by| n82
  n71 -->|Applied by| n66
  n72 -->|Verifies| n34
  n72 -->|Verifies| n25
  n72 -->|Verifies| n65
  n72 -->|Verifies| n80
  n72 -->|Verifies| n13
  n72 -->|In| n75
  n72 -->|Depends on| n14
  n72 -->|Depends on| n74
  n72 -->|Depends on| n48
  n73 -->|Chooses| n65
  n73 -->|Chooses| n80
  n73 -->|Chooses| n13
  n73 -->|Chooses| n19
  n73 -->|In| n75
  n73 -->|Serves| n33
  n77 -->|Verifies| n42
  n77 -->|Verifies| n79
  n77 -->|In| n84
  n77 -->|Depends on| n40
  n77 -->|Depends on| n76
  n77 -->|Depends on| n48
  n79 -->|Serves| n33
  n79 -->|Implements| n44
  n79 -->|Depends on| n78
  n80 -->|Serves| n33
  n80 -->|Implements| n38
  n80 -->|Depends on| n74
  n81 -->|Serves| n33
  n81 -->|Implements| n10
  n81 -->|Depends on| n49
  n82 -->|Chooses| n81
  n82 -->|Chooses| n79
  n82 -->|In| n84
  n82 -->|Serves| n33
  n83 -->|Chooses| n34
  n83 -->|In| n75
  n83 -->|Serves| n33
  n85 -->|Serves| n33
  n86 -->|Serves| n33
  n87 -->|Serves| n33
  n87 -->|Applied by| n89
  n88 -->|Ships| n95
  n88 -->|Follows the policy| n96
  n89 -->|In| n101
  n90 -->|Serves| n33
  n92 -->|Runs elsewhere| n88
  n92 -->|Its writer's settings| n91
  n93 -->|Serves| n33
  n94 -->|Ships| n92
  n96 -->|Its obligations| n86
  n96 -->|Its obligations| n93
  n96 -->|Its obligations| n85
  n96 -->|Its obligations| n90
  n98 -->|Serves| n33
  n99 -->|In| n101
  n100 -->|Serves| n33
  n102 -->|In| n97
  n103 -->|Serves| n33
  n103 -->|Applied by| n99
  n103 -->|Applied by| n102
  n104 -->|Written in| n105
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
