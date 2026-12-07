# Layers

*The graph in force on 30 October 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph access["Reservations · Access"]
    n0["Drivers<br/><small>Audience</small>"]:::neutral
    n1["Roles<br/><small>Vocabulary</small>"]:::neutral
    n2["Support agents<br/><small>Audience</small>"]:::neutral
  end
  subgraph api["Reservations · API"]
    n3["Cancel a reservation<br/><small>Entry point</small>"]:::held
    n4["End of free cancellation<br/><small>Function</small>"]:::held
    n5["Lead time of a cancellation<br/><small>Function</small>"]:::held
    n6["Read any reservation<br/><small>Entry point</small>"]:::held
    n7["Read a reservation<br/><small>Entry point</small>"]:::held
    n8["Sign in<br/><small>Entry point</small>"]:::held
    n9["Sign up<br/><small>Entry point</small>"]:::held
  end
  subgraph architecture["Reservations · Architecture"]
    n10["Key of a cancellation's refund<br/><small>Decision</small>"]:::neutral
    n11["Cancellation records<br/><small>Port</small>"]:::neutral
    n12["Clock<br/><small>Port</small>"]:::neutral
    n13["Effects follow the request<br/><small>Architecture decision</small>"]:::held
    n14["HTTP exposure<br/><small>Port</small>"]:::neutral
    n15["HTTP port of the API<br/><small>Decision</small>"]:::neutral
    n16["Payment provider<br/><small>Port</small>"]:::neutral
    n17["Payment log<br/><small>Port</small>"]:::neutral
    n18["A read writes nothing<br/><small>Architecture rule</small>"]:::held
    n19["Reservation reading<br/><small>Port</small>"]:::neutral
    n20["Reservations API<br/><small>Component</small>"]:::neutral
    n21["Every call to a third party is verified<br/><small>Architecture rule</small>"]:::held
    n22["Utilities do not touch the world<br/><small>Architecture rule</small>"]:::held
  end
  subgraph cancellation["Reservations · Cancellation"]
    n23["How an amount is written<br/><small>Message catalog</small>"]:::neutral
    n24["Cancel without stress<br/><small>Goal</small>"]:::neutral
    n25["Free cancellation period<br/><small>Decision</small>"]:::neutral
    n26["Idempotent payment provider<br/><small>Assumption</small>"]:::unknown
    n27["Immediate refund<br/><small>Service level objective</small>"]:::unknown
    n28["Late cancellation fee<br/><small>Decision</small>"]:::neutral
    n29["Refund on cancellation<br/><small>Requirement</small>"]:::held
    n30["Refund criteria<br/><small>Acceptance criteria</small>"]:::held
    n31["Swiss francs<br/><small>Quantity</small>"]:::neutral
  end
  subgraph committee["Product committee · 15 October 2026"]
    n32["Launch of the ultra chargers<br/><small>Amendment</small>"]:::neutral
    n33["Period for ultra chargers<br/><small>Amendment</small>"]:::neutral
    n34["Approval of the ultra period<br/><small>Approval</small>"]:::neutral
  end
  subgraph consumer["Reservations · Consumer law"]
    n35["A day ahead, a full refund<br/><small>Requirement</small>"]:::held
    n36["Criteria of a full refund a day ahead<br/><small>Acceptance criteria</small>"]:::held
    n37["Notice for a full refund<br/><small>Decision</small>"]:::neutral
  end
  subgraph data["Reservations · Data"]
    n38["Chargers<br/><small>Vocabulary</small>"]:::neutral
    n39["The refund of a cancelled reservation<br/><small>Entity</small>"]:::held
    n40["A reservation<br/><small>Entity</small>"]:::held
    n41["Statuses of a reservation<br/><small>Vocabulary</small>"]:::neutral
  end
  subgraph infra["Reservations · Infrastructure"]
    n42["Backup retention<br/><small>Decision</small>"]:::neutral
    n43["The caller of each request, kept by Node<br/><small>Technical choice</small>"]:::unknown
    n44["Cancellations as records<br/><small>Function</small>"]:::held
    n45["Status of a cancelled reservation<br/><small>Decision</small>"]:::neutral
    n46["Production database address<br/><small>Decision</small>"]:::neutral
    n47["Production database name<br/><small>Decision</small>"]:::neutral
    n48["Production database size<br/><small>Decision</small>"]:::neutral
    n49["Nothing to start with in production<br/><small>Technical choice</small>"]:::unknown
    n50["Local SQLite database<br/><small>Implementation</small>"]:::unknown
    n51["The first reservations outside production<br/><small>Technical choice</small>"]:::held
    n52["Passwords hashed and tokens drawn by Node<br/><small>Technical choice</small>"]:::held
    n53["Real payment provider<br/><small>Implementation</small>"]:::unknown
    n54["Node's HTTP server<br/><small>Technical choice</small>"]:::unknown
    n55["What the service keeps, as tables<br/><small>Technical choice</small>"]:::held
    n56["Local<br/><small>Environment</small>"]:::neutral
    n57["A SQLite file on the developer's machine<br/><small>Technical choice</small>"]:::unknown
    n58["Local database file<br/><small>Decision</small>"]:::neutral
    n59["Node HTTP server<br/><small>Implementation</small>"]:::unknown
    n60["The service's sessions<br/><small>Function</small>"]:::held
    n61["Production Postgres database<br/><small>Implementation</small>"]:::unknown
    n62["Production<br/><small>Environment</small>"]:::neutral
    n63["Postgres in production<br/><small>Technical choice</small>"]:::unknown
    n64["The provider's API in production<br/><small>Technical choice</small>"]:::unknown
    n65["Payment provider address<br/><small>Decision</small>"]:::neutral
    n66["The system clock elsewhere<br/><small>Technical choice</small>"]:::unknown
    n67["Reservations and cancellations as repositories over the records<br/><small>Technical choice</small>"]:::held
    n68["Reservations as records<br/><small>Function</small>"]:::held
    n69["End of a response<br/><small>Decision</small>"]:::neutral
    n70["The caller kept in memory in the scenarios<br/><small>Technical choice</small>"]:::held
    n71["A stopped clock in the scenarios<br/><small>Technical choice</small>"]:::held
    n72["A SQLite database in memory for the scenarios<br/><small>Technical choice</small>"]:::held
    n73["How long a session lasts<br/><small>Decision</small>"]:::neutral
    n74["Sessions end by the machine's clock in production<br/><small>Technical choice</small>"]:::unknown
    n75["Drivers sign in with an account the service keeps<br/><small>Technical choice</small>"]:::held
    n76["Simulated payment provider<br/><small>Function</small>"]:::held
    n77["A simulated payment provider outside production<br/><small>Technical choice</small>"]:::held
    n78["References of the simulated provider<br/><small>Decision</small>"]:::neutral
    n79["Stopped clock<br/><small>Function</small>"]:::held
    n80["System clock<br/><small>Implementation</small>"]:::unknown
    n81["Test<br/><small>Environment</small>"]:::neutral
    n82["Test instant<br/><small>Decision</small>"]:::neutral
  end
  subgraph judgment["Reservations · Judgment"]
    n83["The problems the service will not leave<br/><small>Decision</small>"]:::neutral
    n84["How the service is judged<br/><small>Technical choice</small>"]:::held
    n85["What the scenario of the judgment checks<br/><small>Message catalog</small>"]:::neutral
    n86["Judged our way<br/><small>Function</small>"]:::held
    n87["The service's problems judged<br/><small>Scenario</small>"]:::held
  end
  subgraph legal["Legal"]
    n88["Legal cap on cancellation fees<br/><small>Decision</small>"]:::neutral
    n89["The cap, decided<br/><small>Amendment</small>"]:::neutral
  end
  subgraph messages["Reservations · Messages"]
    n90["Checks of who calls<br/><small>Message catalog</small>"]:::neutral
    n91["Messages of access<br/><small>Message catalog</small>"]:::neutral
    n92["Messages of the API<br/><small>Message catalog</small>"]:::neutral
    n93["Language<br/><small>Decision</small>"]:::neutral
    n94["Checks of the scenarios<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph people["Reservations · People"]
    n95["Karim<br/><small>Actor</small>"]:::neutral
    n96["Léa<br/><small>Actor</small>"]:::neutral
    n97["The service's team<br/><small>Actor</small>"]:::neutral
  end
  subgraph principles["Reservations · Principles"]
    n98["The service judges itself harder than the language<br/><small>Architecture decision</small>"]:::held
    n99["What the service keeps is kept in SQL<br/><small>Architecture decision</small>"]:::unknown
    n100["Who calls is known before the body<br/><small>Architecture decision</small>"]:::unknown
    n101["A cancellation refunds once<br/><small>Architecture decision</small>"]:::held
    n102["Refunds go through the provider, simulated outside production<br/><small>Architecture decision</small>"]:::unknown
    n103["The service's SDLC runs with std's tooling and commands<br/><small>Architecture decision</small>"]:::unknown
    n104["Secrets stay out of the graph<br/><small>Architecture decision</small>"]:::unknown
    n105["A table starts with reservations only outside production<br/><small>Architecture decision</small>"]:::unknown
    n106["The API is served by Node<br/><small>Architecture decision</small>"]:::unknown
    n107["The time is a port<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph scenarios["Reservations · Scenarios"]
    n108["Every reservation is refunded according to the rule<br/><small>Scenario</small>"]:::held
    n109["Read a reservation<br/><small>Scenario</small>"]:::held
    n110["A read never writes<br/><small>Scenario</small>"]:::held
    n111["Cancelling twice refunds only once<br/><small>Scenario</small>"]:::held
    n112["The scenarios' accounts<br/><small>Decision</small>"]:::neutral
    n113["Who signs in, and what they may read<br/><small>Scenario</small>"]:::held
    n114["The storage is prepared<br/><small>Scenario</small>"]:::held
    n115["Unknown reservation<br/><small>Decision</small>"]:::neutral
  end
  subgraph sdlc["Reservations · SDLC"]
    n116["Who calls, identified<br/><small>Obligation</small>"]:::neutral
    n117["The code is verified<br/><small>Obligation</small>"]:::neutral
    n118["Commands on this machine<br/><small>Technical choice</small>"]:::unknown
    n119["The decisions hold<br/><small>Obligation</small>"]:::neutral
    n120["Every check is signed<br/><small>Obligation</small>"]:::neutral
    n121["The requirements of the goal hold<br/><small>Obligation</small>"]:::neutral
    n122["Grant a role<br/><small>Entry point</small>"]:::held
    n123["How we merge<br/><small>Decision</small>"]:::neutral
    n124["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n125["What the service keeps, migrated<br/><small>Obligation</small>"]:::neutral
    n126["The program for a laptop<br/><small>Artefact</small>"]:::unknown
    n127["The way of this machine<br/><small>Policy</small>"]:::neutral
    n128["How a change merges<br/><small>Policy</small>"]:::neutral
    n129["On a laptop<br/><small>Check</small>"]:::unknown
    n130["On staging<br/><small>Check</small>"]:::unknown
    n131["On this machine<br/><small>Shipment</small>"]:::unknown
    n132["The operators<br/><small>Role</small>"]:::neutral
    n133["Our pull requests<br/><small>Function</small>"]:::unknown
    n134["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n135["Prepare the storage<br/><small>Entry point</small>"]:::held
    n136["The program for production<br/><small>Artefact</small>"]:::unknown
    n137["What people decided, published<br/><small>Obligation</small>"]:::neutral
    n138["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n139["D2, decided on 4 December: the runner records what it checks as itself, for the person who opened the pull request, never in their name<br/><small>Amendment</small>"]:::neutral
    n140["Pull requests opened by the library<br/><small>Technical choice</small>"]:::unknown
    n141["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n142["A release<br/><small>Shipment</small>"]:::unknown
    n143["The way of a release<br/><small>Policy</small>"]:::neutral
    n144["The service's SDLC<br/><small>Component</small>"]:::neutral
    n145["The rules hold<br/><small>Obligation</small>"]:::neutral
    n146["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n147["The service<br/><small>Artefact</small>"]:::unknown
  end
  subgraph standards["Reservations · Standards"]
    n148["API of the payment provider<br/><small>Standard</small>"]:::neutral
    n149["Paths of entry points<br/><small>Standard</small>"]:::neutral
  end
  subgraph support["Support requests"]
    n150["Ultra period requested by support<br/><small>Amendment</small>"]:::neutral
  end
  subgraph taken["Reservations · What it takes"]
    n151["Browser<br/><small>Environment</small>"]:::neutral
    n152["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::unknown
    n153["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n154["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  n0 -->|Serves| n24
  n1 -->|Serves| n24
  n2 -->|Serves| n24
  n3 -->|Serves| n29
  n3 -->|Part of| n20
  n3 -->|For| n0
  n3 -->|Depends on| n19
  n3 -->|Depends on| n11
  n3 -->|Depends on| n16
  n3 -->|Depends on| n5
  n3 -->|Depends on| n29
  n3 -->|Depends on| n10
  n3 -->|Depends on| n12
  n3 -->|Depends on| n92
  n4 -->|Serves| n29
  n4 -->|Depends on| n25
  n5 -->|Depends on| n12
  n6 -->|Serves| n24
  n6 -->|Part of| n20
  n6 -->|For| n2
  n6 -->|Depends on| n19
  n6 -->|Depends on| n4
  n6 -->|Depends on| n92
  n7 -->|Serves| n24
  n7 -->|Part of| n20
  n7 -->|For| n0
  n7 -->|Depends on| n19
  n7 -->|Depends on| n4
  n7 -->|Depends on| n92
  n8 -->|Serves| n24
  n8 -->|Part of| n20
  n8 -->|Depends on| n91
  n9 -->|Serves| n24
  n9 -->|Part of| n20
  n9 -->|Depends on| n91
  n13 -->|Serves| n24
  n13 -->|Applied by| n18
  n13 -->|Applied by| n22
  n13 -->|Applied by| n21
  n20 -->|Depends on| n14
  n23 -->|Written in| n93
  n27 -->|Constrains| n29
  n28 -->|Capped by| n88
  n29 -->|Refines| n24
  n29 -->|Assumes| n26
  n29 -->|Depends on| n25
  n29 -->|Depends on| n28
  n30 -->|Accepts| n29
  n31 -->|Written with| n23
  n32 -->|Amends (not in force)| n29
  n33 -->|Amends| n25
  n34 -->|Approves| n33
  n35 -->|Refines| n24
  n35 -->|Constrains| n29
  n35 -->|Depends on| n37
  n36 -->|Accepts| n35
  n38 -->|Serves| n24
  n39 -->|Serves| n24
  n40 -->|Serves| n24
  n41 -->|Serves| n24
  n43 -->|In| n56
  n43 -->|In| n62
  n44 -->|Implements| n11
  n44 -->|Depends on| n40
  n44 -->|Depends on| n39
  n44 -->|Depends on| n45
  n49 -->|In| n62
  n50 -->|Depends on| n58
  n51 -->|In| n81
  n51 -->|In| n56
  n52 -->|In| n81
  n52 -->|In| n56
  n52 -->|In| n62
  n53 -->|Implements| n16
  n53 -->|Depends on| n65
  n53 -->|Depends on| n148
  n53 -->|Depends on| n92
  n54 -->|Chooses| n59
  n54 -->|In| n81
  n54 -->|In| n56
  n54 -->|In| n62
  n55 -->|In| n81
  n55 -->|In| n56
  n55 -->|In| n62
  n57 -->|Chooses| n50
  n57 -->|In| n56
  n59 -->|Implements| n14
  n59 -->|Depends on| n15
  n59 -->|Depends on| n149
  n59 -->|Depends on| n69
  n59 -->|Depends on| n92
  n60 -->|Depends on| n73
  n61 -->|Depends on| n92
  n61 -->|Depends on| n47
  n61 -->|Depends on| n48
  n61 -->|Depends on| n42
  n61 -->|Depends on| n46
  n63 -->|Chooses| n61
  n63 -->|In| n62
  n64 -->|Chooses| n53
  n64 -->|In| n62
  n66 -->|Chooses| n80
  n66 -->|In| n56
  n66 -->|In| n62
  n67 -->|Chooses| n68
  n67 -->|Chooses| n44
  n67 -->|In| n81
  n67 -->|In| n56
  n67 -->|In| n62
  n68 -->|Implements| n19
  n68 -->|Depends on| n40
  n70 -->|In| n81
  n71 -->|Chooses| n79
  n71 -->|In| n81
  n72 -->|In| n81
  n74 -->|In| n62
  n75 -->|Chooses| n60
  n75 -->|In| n81
  n75 -->|In| n56
  n75 -->|In| n62
  n76 -->|Implements| n16
  n76 -->|Implements| n17
  n76 -->|Depends on| n78
  n77 -->|Chooses| n76
  n77 -->|In| n81
  n77 -->|In| n56
  n79 -->|Implements| n12
  n79 -->|Depends on| n82
  n80 -->|Implements| n12
  n84 -->|Chooses| n86
  n84 -->|In| n81
  n85 -->|Written in| n93
  n86 -->|Serves| n24
  n86 -->|Depends on| n83
  n87 -->|Verifies| n86
  n87 -->|In| n81
  n87 -->|Depends on| n85
  n89 -->|Amends (not in force)| n88
  n90 -->|Written in| n93
  n91 -->|Written in| n93
  n92 -->|Written in| n93
  n94 -->|Written in| n93
  n95 -->|Serves| n24
  n96 -->|Serves| n24
  n97 -->|Members| n95
  n97 -->|Members| n96
  n97 -->|Serves| n24
  n98 -->|Serves| n24
  n98 -->|Applied by| n84
  n99 -->|Serves| n24
  n99 -->|Applied by| n55
  n99 -->|Applied by| n67
  n99 -->|Applied by| n72
  n99 -->|Applied by| n57
  n99 -->|Applied by| n63
  n100 -->|Serves| n24
  n100 -->|Applied by| n75
  n100 -->|Applied by| n52
  n100 -->|Applied by| n43
  n100 -->|Applied by| n70
  n100 -->|Applied by| n74
  n101 -->|Serves| n24
  n101 -->|Applied by| n3
  n101 -->|Applied by| n10
  n101 -->|Applied by| n111
  n102 -->|Serves| n24
  n102 -->|Applied by| n64
  n102 -->|Applied by| n77
  n103 -->|Serves| n24
  n103 -->|Applied by| n118
  n103 -->|Applied by| n140
  n104 -->|Serves| n24
  n104 -->|Applied by| n53
  n105 -->|Serves| n24
  n105 -->|Applied by| n51
  n105 -->|Applied by| n49
  n106 -->|Serves| n24
  n106 -->|Applied by| n54
  n107 -->|Serves| n24
  n107 -->|Applied by| n71
  n107 -->|Applied by| n66
  n108 -->|Verifies| n3
  n108 -->|Verifies| n29
  n108 -->|In| n81
  n108 -->|Depends on| n3
  n108 -->|Depends on| n29
  n108 -->|Depends on| n40
  n108 -->|Depends on| n82
  n108 -->|Depends on| n94
  n109 -->|Verifies| n7
  n109 -->|Verifies| n4
  n109 -->|Verifies| n68
  n109 -->|In| n81
  n109 -->|Depends on| n7
  n109 -->|Depends on| n40
  n109 -->|Depends on| n25
  n109 -->|Depends on| n115
  n109 -->|Depends on| n94
  n110 -->|In| n81
  n110 -->|Depends on| n40
  n110 -->|Depends on| n45
  n110 -->|Depends on| n94
  n111 -->|Verifies| n3
  n111 -->|Verifies| n5
  n111 -->|Verifies| n44
  n111 -->|Verifies| n76
  n111 -->|Verifies| n79
  n111 -->|In| n81
  n111 -->|Depends on| n3
  n111 -->|Depends on| n17
  n111 -->|Depends on| n29
  n111 -->|Depends on| n40
  n111 -->|Depends on| n82
  n111 -->|Depends on| n94
  n113 -->|Verifies| n9
  n113 -->|Verifies| n8
  n113 -->|Verifies| n6
  n113 -->|Verifies| n122
  n113 -->|Verifies| n60
  n113 -->|In| n81
  n113 -->|Depends on| n9
  n113 -->|Depends on| n8
  n113 -->|Depends on| n7
  n113 -->|Depends on| n6
  n113 -->|Depends on| n122
  n113 -->|Depends on| n0
  n113 -->|Depends on| n2
  n113 -->|Depends on| n40
  n113 -->|Depends on| n112
  n113 -->|Depends on| n90
  n114 -->|Verifies| n135
  n114 -->|In| n81
  n114 -->|Depends on| n135
  n114 -->|Depends on| n40
  n114 -->|Depends on| n39
  n114 -->|Depends on| n94
  n116 -->|Serves| n24
  n117 -->|Serves| n24
  n118 -->|In| n56
  n119 -->|Serves| n24
  n120 -->|Serves| n24
  n121 -->|Serves| n24
  n122 -->|Serves| n24
  n122 -->|Part of| n144
  n122 -->|Depends on| n1
  n122 -->|Depends on| n91
  n124 -->|Ships| n147
  n124 -->|Follows the policy| n128
  n125 -->|Serves| n24
  n126 -->|Produced by| n20
  n126 -->|Assembled for| n56
  n127 -->|Its obligations| n117
  n127 -->|Its obligations| n145
  n127 -->|Its obligations| n125
  n128 -->|Its obligations| n137
  n129 -->|Checks| n126
  n129 -->|Signed by| n132
  n129 -->|Verifies| n50
  n130 -->|Checks| n136
  n130 -->|Signed by| n132
  n130 -->|Verifies| n59
  n130 -->|Verifies| n61
  n130 -->|Verifies| n53
  n130 -->|Verifies| n80
  n131 -->|Ships| n126
  n131 -->|Deployed by| n135
  n131 -->|Programs assembled for| n56
  n131 -->|Follows the policy| n127
  n133 -->|Serves| n24
  n133 -->|Depends on| n123
  n133 -->|Depends on| n138
  n134 -->|Serves| n24
  n135 -->|Serves| n24
  n135 -->|Part of| n144
  n135 -->|Depends on| n40
  n135 -->|Depends on| n39
  n135 -->|Depends on| n92
  n136 -->|Produced by| n20
  n137 -->|Serves| n24
  n139 -->|Amends (not in force)| n138
  n140 -->|Chooses| n133
  n140 -->|In| n56
  n141 -->|Runs elsewhere| n124
  n141 -->|Its writer's settings| n138
  n142 -->|Ships| n136
  n142 -->|Ships| n126
  n142 -->|Programs assembled for| n62
  n142 -->|Follows the policy| n143
  n143 -->|Its obligations| n117
  n143 -->|Its obligations| n121
  n143 -->|Its obligations| n119
  n143 -->|Its obligations| n120
  n143 -->|Its obligations| n145
  n143 -->|Its obligations| n134
  n143 -->|Its obligations| n125
  n143 -->|Its obligations| n116
  n144 -->|Deployed in| n56
  n145 -->|Serves| n24
  n146 -->|Ships| n141
  n150 -->|Amends| n25
  n152 -->|In| n56
  n153 -->|In| n151
  n154 -->|Serves| n24
  n154 -->|Applied by| n152
  n154 -->|Applied by| n153
  n30 -.->|Depends on| n25
  n39 -.->|Depends on| n40
  n39 -.->|Depends on| n31
  n40 -.->|Depends on| n38
  n40 -.->|Depends on| n31
  n40 -.->|Depends on| n41
  n33 -.-|Overlaps| n150
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n32,n33,n34,n89,n139,n150 stroke-dasharray:4 3
  style n32 opacity:0.5
  style n89 opacity:0.5
  style n139 opacity:0.5
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
