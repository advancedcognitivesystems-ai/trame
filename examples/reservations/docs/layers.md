# Layers

*The graph in force on 30 October 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph access["Reservations · Access"]
    n0["Drivers<br/><small>Audience</small>"]:::neutral
    n1["Roles<br/><small>Vocabulary</small>"]:::neutral
    n2["Station managers<br/><small>Audience</small>"]:::neutral
    n3["Support agents<br/><small>Audience</small>"]:::neutral
  end
  subgraph api["Reservations · API"]
    n4["Cancel for a driver<br/><small>Entry point</small>"]:::held
    n5["Cancel a reservation<br/><small>Entry point</small>"]:::held
    n6["End of free cancellation<br/><small>Function</small>"]:::held
    n7["Lead time of a cancellation<br/><small>Function</small>"]:::held
    n8["Read any reservation<br/><small>Entry point</small>"]:::held
    n9["Read a reservation<br/><small>Entry point</small>"]:::held
    n10["Read a reservation at one's station<br/><small>Entry point</small>"]:::held
    n11["Sign in<br/><small>Entry point</small>"]:::held
    n12["Sign up<br/><small>Entry point</small>"]:::held
  end
  subgraph architecture["Reservations · Architecture"]
    n13["Key of a cancellation's refund<br/><small>Decision</small>"]:::neutral
    n14["Cancellation records<br/><small>Port</small>"]:::neutral
    n15["Clock<br/><small>Port</small>"]:::neutral
    n16["Effects follow the request<br/><small>Architecture decision</small>"]:::held
    n17["HTTP exposure<br/><small>Port</small>"]:::neutral
    n18["HTTP port of the API<br/><small>Decision</small>"]:::neutral
    n19["Payment provider<br/><small>Port</small>"]:::neutral
    n20["Payment log<br/><small>Port</small>"]:::neutral
    n21["A read writes nothing<br/><small>Architecture rule</small>"]:::held
    n22["Reservation reading<br/><small>Port</small>"]:::neutral
    n23["Reservations API<br/><small>Component</small>"]:::neutral
    n24["Every call to a third party is verified<br/><small>Architecture rule</small>"]:::held
    n25["Utilities do not touch the world<br/><small>Architecture rule</small>"]:::held
  end
  subgraph cancellation["Reservations · Cancellation"]
    n26["How an amount is written<br/><small>Message catalog</small>"]:::neutral
    n27["Cancel without stress<br/><small>Goal</small>"]:::neutral
    n28["Free cancellation period<br/><small>Decision</small>"]:::neutral
    n29["Idempotent payment provider<br/><small>Assumption</small>"]:::unknown
    n30["Immediate refund<br/><small>Service level objective</small>"]:::unknown
    n31["Late cancellation fee<br/><small>Decision</small>"]:::neutral
    n32["Refund on cancellation<br/><small>Requirement</small>"]:::held
    n33["Refund criteria<br/><small>Acceptance criteria</small>"]:::held
    n34["Swiss francs<br/><small>Quantity</small>"]:::neutral
  end
  subgraph committee["Product committee · 15 October 2026"]
    n35["Launch of the ultra chargers<br/><small>Amendment</small>"]:::neutral
    n36["Period for ultra chargers<br/><small>Amendment</small>"]:::neutral
    n37["Approval of the ultra period<br/><small>Approval</small>"]:::neutral
  end
  subgraph consumer["Reservations · Consumer law"]
    n38["A day ahead, a full refund<br/><small>Requirement</small>"]:::held
    n39["Criteria of a full refund a day ahead<br/><small>Acceptance criteria</small>"]:::held
    n40["Notice for a full refund<br/><small>Decision</small>"]:::neutral
  end
  subgraph data["Reservations · Data"]
    n41["Chargers<br/><small>Vocabulary</small>"]:::neutral
    n42["The refund of a cancelled reservation<br/><small>Entity</small>"]:::held
    n43["A reservation<br/><small>Entity</small>"]:::held
    n44["Statuses of a reservation<br/><small>Vocabulary</small>"]:::neutral
  end
  subgraph infra["Reservations · Infrastructure"]
    n45["Backup retention<br/><small>Decision</small>"]:::neutral
    n46["The caller of each request, kept by Node<br/><small>Technical choice</small>"]:::unknown
    n47["Cancellations as records<br/><small>Function</small>"]:::held
    n48["Status of a cancelled reservation<br/><small>Decision</small>"]:::neutral
    n49["Production database address<br/><small>Decision</small>"]:::neutral
    n50["Production database name<br/><small>Decision</small>"]:::neutral
    n51["Production database size<br/><small>Decision</small>"]:::neutral
    n52["Nothing to start with in production<br/><small>Technical choice</small>"]:::unknown
    n53["Local SQLite database<br/><small>Implementation</small>"]:::unknown
    n54["The first reservations outside production<br/><small>Technical choice</small>"]:::held
    n55["Passwords hashed and tokens drawn by Node<br/><small>Technical choice</small>"]:::held
    n56["Real payment provider<br/><small>Implementation</small>"]:::unknown
    n57["Node's HTTP server<br/><small>Technical choice</small>"]:::unknown
    n58["What the service keeps, as tables<br/><small>Technical choice</small>"]:::held
    n59["Local<br/><small>Environment</small>"]:::neutral
    n60["A SQLite file on the developer's machine<br/><small>Technical choice</small>"]:::unknown
    n61["Local database file<br/><small>Decision</small>"]:::neutral
    n62["Node HTTP server<br/><small>Implementation</small>"]:::unknown
    n63["The service's sessions<br/><small>Function</small>"]:::held
    n64["Production Postgres database<br/><small>Implementation</small>"]:::unknown
    n65["Production<br/><small>Environment</small>"]:::neutral
    n66["Postgres in production<br/><small>Technical choice</small>"]:::unknown
    n67["The provider's API in production<br/><small>Technical choice</small>"]:::unknown
    n68["Payment provider address<br/><small>Decision</small>"]:::neutral
    n69["The system clock elsewhere<br/><small>Technical choice</small>"]:::unknown
    n70["Reservations and cancellations as repositories over the records<br/><small>Technical choice</small>"]:::held
    n71["Reservations as records<br/><small>Function</small>"]:::held
    n72["End of a response<br/><small>Decision</small>"]:::neutral
    n73["The rules combine as deny-overrides, on relations kept here<br/><small>Technical choice</small>"]:::held
    n74["The caller kept in memory in the scenarios<br/><small>Technical choice</small>"]:::held
    n75["A stopped clock in the scenarios<br/><small>Technical choice</small>"]:::held
    n76["A SQLite database in memory for the scenarios<br/><small>Technical choice</small>"]:::held
    n77["How long a session lasts<br/><small>Decision</small>"]:::neutral
    n78["Sessions end by the machine's clock in production<br/><small>Technical choice</small>"]:::unknown
    n79["Drivers sign in with an account the service keeps<br/><small>Technical choice</small>"]:::held
    n80["Simulated payment provider<br/><small>Function</small>"]:::held
    n81["A simulated payment provider outside production<br/><small>Technical choice</small>"]:::held
    n82["References of the simulated provider<br/><small>Decision</small>"]:::neutral
    n83["Stopped clock<br/><small>Function</small>"]:::held
    n84["System clock<br/><small>Implementation</small>"]:::unknown
    n85["Test<br/><small>Environment</small>"]:::neutral
    n86["Test instant<br/><small>Decision</small>"]:::neutral
  end
  subgraph judgment["Reservations · Judgment"]
    n87["The problems the service will not leave<br/><small>Decision</small>"]:::neutral
    n88["How the service is judged<br/><small>Technical choice</small>"]:::held
    n89["What the scenario of the judgment checks<br/><small>Message catalog</small>"]:::neutral
    n90["Judged our way<br/><small>Function</small>"]:::held
    n91["The service's problems judged<br/><small>Scenario</small>"]:::held
  end
  subgraph legal["Legal"]
    n92["Legal cap on cancellation fees<br/><small>Decision</small>"]:::neutral
    n93["The cap, decided<br/><small>Amendment</small>"]:::neutral
  end
  subgraph messages["Reservations · Messages"]
    n94["Checks of who calls<br/><small>Message catalog</small>"]:::neutral
    n95["Messages of access<br/><small>Message catalog</small>"]:::neutral
    n96["Messages of the API<br/><small>Message catalog</small>"]:::neutral
    n97["Language<br/><small>Decision</small>"]:::neutral
    n98["Checks of the rules<br/><small>Message catalog</small>"]:::neutral
    n99["Messages of the rules<br/><small>Message catalog</small>"]:::neutral
    n100["Checks of the scenarios<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph people["Reservations · People"]
    n101["Karim<br/><small>Actor</small>"]:::neutral
    n102["Léa<br/><small>Actor</small>"]:::neutral
    n103["The service's team<br/><small>Actor</small>"]:::neutral
  end
  subgraph principles["Reservations · Principles"]
    n104["The service judges itself harder than the language<br/><small>Architecture decision</small>"]:::held
    n105["What the service keeps is kept in SQL<br/><small>Architecture decision</small>"]:::unknown
    n106["Who calls is known before the body<br/><small>Architecture decision</small>"]:::unknown
    n107["A cancellation refunds once<br/><small>Architecture decision</small>"]:::held
    n108["Refunds go through the provider, simulated outside production<br/><small>Architecture decision</small>"]:::unknown
    n109["What a caller may do to a reservation is ruled before the body<br/><small>Architecture decision</small>"]:::held
    n110["The service's SDLC runs with std's tooling and commands<br/><small>Architecture decision</small>"]:::unknown
    n111["Secrets stay out of the graph<br/><small>Architecture decision</small>"]:::unknown
    n112["A table starts with reservations only outside production<br/><small>Architecture decision</small>"]:::unknown
    n113["The API is served by Node<br/><small>Architecture decision</small>"]:::unknown
    n114["The time is a port<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph rules["Reservations · Rules"]
    n115["A manager of its station<br/><small>Function</small>"]:::held
    n116["The words of the relations<br/><small>Decision</small>"]:::neutral
    n117["Not started yet<br/><small>Function</small>"]:::held
    n118["On an ultra charger<br/><small>Function</small>"]:::held
    n119["The service's relations follow its model<br/><small>Function</small>"]:::held
    n120["The service's model of relations<br/><small>Decision</small>"]:::neutral
  end
  subgraph scenarios["Reservations · Scenarios"]
    n121["Every reservation is refunded according to the rule<br/><small>Scenario</small>"]:::held
    n122["What guards a reservation<br/><small>Scenario</small>"]:::held
    n123["Read a reservation<br/><small>Scenario</small>"]:::held
    n124["A read never writes<br/><small>Scenario</small>"]:::held
    n125["Cancelling twice refunds only once<br/><small>Scenario</small>"]:::held
    n126["The scenarios' accounts<br/><small>Decision</small>"]:::neutral
    n127["The scenarios' relations<br/><small>Decision</small>"]:::neutral
    n128["Who signs in, and what they may read<br/><small>Scenario</small>"]:::held
    n129["The storage is prepared<br/><small>Scenario</small>"]:::held
    n130["Unknown reservation<br/><small>Decision</small>"]:::neutral
  end
  subgraph sdlc["Reservations · SDLC"]
    n131["Who calls, identified<br/><small>Obligation</small>"]:::neutral
    n132["The code is verified<br/><small>Obligation</small>"]:::neutral
    n133["Commands on this machine<br/><small>Technical choice</small>"]:::unknown
    n134["The decisions hold<br/><small>Obligation</small>"]:::neutral
    n135["Every check is signed<br/><small>Obligation</small>"]:::neutral
    n136["The requirements of the goal hold<br/><small>Obligation</small>"]:::neutral
    n137["Grant a role<br/><small>Entry point</small>"]:::held
    n138["How we merge<br/><small>Decision</small>"]:::neutral
    n139["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n140["What the service keeps, migrated<br/><small>Obligation</small>"]:::neutral
    n141["The program for a laptop<br/><small>Artefact</small>"]:::unknown
    n142["The way of this machine<br/><small>Policy</small>"]:::neutral
    n143["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n144["How a change merges<br/><small>Policy</small>"]:::neutral
    n145["On a laptop<br/><small>Check</small>"]:::unknown
    n146["On staging<br/><small>Check</small>"]:::unknown
    n147["On this machine<br/><small>Shipment</small>"]:::unknown
    n148["The operators<br/><small>Role</small>"]:::neutral
    n149["Our pull requests<br/><small>Function</small>"]:::unknown
    n150["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n151["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n152["Prepare the storage<br/><small>Entry point</small>"]:::held
    n153["The program for production<br/><small>Artefact</small>"]:::unknown
    n154["What people decided, published<br/><small>Obligation</small>"]:::neutral
    n155["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n156["D2, decided on 4 December: the runner records what it checks as itself, for the person who opened the pull request, never in their name<br/><small>Amendment</small>"]:::neutral
    n157["Pull requests opened by the library<br/><small>Technical choice</small>"]:::unknown
    n158["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n159["Relate<br/><small>Entry point</small>"]:::held
    n160["A release<br/><small>Shipment</small>"]:::unknown
    n161["The way of a release<br/><small>Policy</small>"]:::neutral
    n162["The service's SDLC<br/><small>Component</small>"]:::neutral
    n163["The rules hold<br/><small>Obligation</small>"]:::neutral
    n164["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n165["The service<br/><small>Artefact</small>"]:::unknown
  end
  subgraph standards["Reservations · Standards"]
    n166["API of the payment provider<br/><small>Standard</small>"]:::neutral
    n167["Paths of entry points<br/><small>Standard</small>"]:::neutral
  end
  subgraph support["Support requests"]
    n168["Ultra period requested by support<br/><small>Amendment</small>"]:::neutral
  end
  subgraph taken["Reservations · What it takes"]
    n169["Browser<br/><small>Environment</small>"]:::neutral
    n170["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::unknown
    n171["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n172["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  n0 -->|Serves| n27
  n1 -->|Serves| n27
  n2 -->|Serves| n27
  n3 -->|Serves| n27
  n4 -->|Serves| n32
  n4 -->|Part of| n23
  n4 -->|For| n3
  n4 -->|Depends on| n22
  n4 -->|Depends on| n14
  n4 -->|Depends on| n19
  n4 -->|Depends on| n7
  n4 -->|Depends on| n32
  n4 -->|Depends on| n13
  n4 -->|Depends on| n15
  n4 -->|Depends on| n96
  n5 -->|Serves| n32
  n5 -->|Part of| n23
  n5 -->|For| n0
  n5 -->|Depends on| n22
  n5 -->|Depends on| n14
  n5 -->|Depends on| n19
  n5 -->|Depends on| n7
  n5 -->|Depends on| n32
  n5 -->|Depends on| n13
  n5 -->|Depends on| n15
  n5 -->|Depends on| n96
  n6 -->|Serves| n32
  n6 -->|Depends on| n28
  n7 -->|Depends on| n15
  n8 -->|Serves| n27
  n8 -->|Part of| n23
  n8 -->|For| n3
  n8 -->|Depends on| n22
  n8 -->|Depends on| n6
  n8 -->|Depends on| n96
  n9 -->|Serves| n27
  n9 -->|Part of| n23
  n9 -->|For| n0
  n9 -->|Depends on| n22
  n9 -->|Depends on| n6
  n9 -->|Depends on| n96
  n10 -->|Serves| n27
  n10 -->|Part of| n23
  n10 -->|For| n2
  n10 -->|Depends on| n22
  n10 -->|Depends on| n6
  n10 -->|Depends on| n96
  n11 -->|Serves| n27
  n11 -->|Part of| n23
  n11 -->|Depends on| n95
  n12 -->|Serves| n27
  n12 -->|Part of| n23
  n12 -->|Depends on| n95
  n16 -->|Serves| n27
  n16 -->|Applied by| n21
  n16 -->|Applied by| n25
  n16 -->|Applied by| n24
  n23 -->|Depends on| n17
  n26 -->|Written in| n97
  n30 -->|Constrains| n32
  n31 -->|Capped by| n92
  n32 -->|Refines| n27
  n32 -->|Assumes| n29
  n32 -->|Depends on| n28
  n32 -->|Depends on| n31
  n33 -->|Accepts| n32
  n34 -->|Written with| n26
  n35 -->|Amends (not in force)| n32
  n36 -->|Amends| n28
  n37 -->|Approves| n36
  n38 -->|Refines| n27
  n38 -->|Constrains| n32
  n38 -->|Depends on| n40
  n39 -->|Accepts| n38
  n41 -->|Serves| n27
  n42 -->|Serves| n27
  n43 -->|Serves| n27
  n44 -->|Serves| n27
  n46 -->|In| n59
  n46 -->|In| n65
  n47 -->|Implements| n14
  n47 -->|Depends on| n43
  n47 -->|Depends on| n42
  n47 -->|Depends on| n48
  n52 -->|In| n65
  n53 -->|Depends on| n61
  n54 -->|In| n85
  n54 -->|In| n59
  n55 -->|In| n85
  n55 -->|In| n59
  n55 -->|In| n65
  n56 -->|Implements| n19
  n56 -->|Depends on| n68
  n56 -->|Depends on| n166
  n56 -->|Depends on| n96
  n57 -->|Chooses| n62
  n57 -->|In| n85
  n57 -->|In| n59
  n57 -->|In| n65
  n58 -->|In| n85
  n58 -->|In| n59
  n58 -->|In| n65
  n60 -->|Chooses| n53
  n60 -->|In| n59
  n62 -->|Implements| n17
  n62 -->|Depends on| n18
  n62 -->|Depends on| n167
  n62 -->|Depends on| n72
  n62 -->|Depends on| n96
  n63 -->|Depends on| n77
  n64 -->|Depends on| n96
  n64 -->|Depends on| n50
  n64 -->|Depends on| n51
  n64 -->|Depends on| n45
  n64 -->|Depends on| n49
  n66 -->|Chooses| n64
  n66 -->|In| n65
  n67 -->|Chooses| n56
  n67 -->|In| n65
  n69 -->|Chooses| n84
  n69 -->|In| n59
  n69 -->|In| n65
  n70 -->|Chooses| n71
  n70 -->|Chooses| n47
  n70 -->|In| n85
  n70 -->|In| n59
  n70 -->|In| n65
  n71 -->|Implements| n22
  n71 -->|Depends on| n43
  n73 -->|Chooses| n119
  n73 -->|In| n85
  n73 -->|In| n59
  n73 -->|In| n65
  n74 -->|In| n85
  n75 -->|Chooses| n83
  n75 -->|In| n85
  n76 -->|In| n85
  n78 -->|In| n65
  n79 -->|Chooses| n63
  n79 -->|In| n85
  n79 -->|In| n59
  n79 -->|In| n65
  n80 -->|Implements| n19
  n80 -->|Implements| n20
  n80 -->|Depends on| n82
  n81 -->|Chooses| n80
  n81 -->|In| n85
  n81 -->|In| n59
  n83 -->|Implements| n15
  n83 -->|Depends on| n86
  n84 -->|Implements| n15
  n88 -->|Chooses| n90
  n88 -->|In| n85
  n89 -->|Written in| n97
  n90 -->|Serves| n27
  n90 -->|Depends on| n87
  n91 -->|Verifies| n90
  n91 -->|In| n85
  n91 -->|Depends on| n89
  n93 -->|Amends (not in force)| n92
  n94 -->|Written in| n97
  n95 -->|Written in| n97
  n96 -->|Written in| n97
  n98 -->|Written in| n97
  n99 -->|Written in| n97
  n100 -->|Written in| n97
  n101 -->|Serves| n27
  n102 -->|Serves| n27
  n103 -->|Members| n101
  n103 -->|Members| n102
  n103 -->|Serves| n27
  n104 -->|Serves| n27
  n104 -->|Applied by| n88
  n105 -->|Serves| n27
  n105 -->|Applied by| n58
  n105 -->|Applied by| n70
  n105 -->|Applied by| n76
  n105 -->|Applied by| n60
  n105 -->|Applied by| n66
  n106 -->|Serves| n27
  n106 -->|Applied by| n79
  n106 -->|Applied by| n55
  n106 -->|Applied by| n46
  n106 -->|Applied by| n74
  n106 -->|Applied by| n78
  n107 -->|Serves| n27
  n107 -->|Applied by| n5
  n107 -->|Applied by| n13
  n107 -->|Applied by| n125
  n108 -->|Serves| n27
  n108 -->|Applied by| n67
  n108 -->|Applied by| n81
  n109 -->|Serves| n27
  n109 -->|Applied by| n73
  n110 -->|Serves| n27
  n110 -->|Applied by| n133
  n110 -->|Applied by| n157
  n111 -->|Serves| n27
  n111 -->|Applied by| n56
  n112 -->|Serves| n27
  n112 -->|Applied by| n54
  n112 -->|Applied by| n52
  n113 -->|Serves| n27
  n113 -->|Applied by| n57
  n114 -->|Serves| n27
  n114 -->|Applied by| n75
  n114 -->|Applied by| n69
  n115 -->|Serves| n27
  n115 -->|Depends on| n116
  n117 -->|Serves| n27
  n117 -->|Depends on| n22
  n117 -->|Depends on| n15
  n118 -->|Serves| n27
  n118 -->|Depends on| n22
  n119 -->|Depends on| n120
  n121 -->|Verifies| n5
  n121 -->|Verifies| n32
  n121 -->|In| n85
  n121 -->|Depends on| n5
  n121 -->|Depends on| n32
  n121 -->|Depends on| n43
  n121 -->|Depends on| n86
  n121 -->|Depends on| n100
  n122 -->|Verifies| n10
  n122 -->|Verifies| n4
  n122 -->|Verifies| n115
  n122 -->|Verifies| n117
  n122 -->|Verifies| n118
  n122 -->|Verifies| n159
  n122 -->|Verifies| n119
  n122 -->|In| n85
  n122 -->|Depends on| n12
  n122 -->|Depends on| n11
  n122 -->|Depends on| n137
  n122 -->|Depends on| n159
  n122 -->|Depends on| n2
  n122 -->|Depends on| n3
  n122 -->|Depends on| n10
  n122 -->|Depends on| n4
  n122 -->|Depends on| n115
  n122 -->|Depends on| n117
  n122 -->|Depends on| n118
  n122 -->|Depends on| n43
  n122 -->|Depends on| n126
  n122 -->|Depends on| n127
  n122 -->|Depends on| n98
  n123 -->|Verifies| n9
  n123 -->|Verifies| n6
  n123 -->|Verifies| n71
  n123 -->|In| n85
  n123 -->|Depends on| n9
  n123 -->|Depends on| n43
  n123 -->|Depends on| n28
  n123 -->|Depends on| n130
  n123 -->|Depends on| n100
  n124 -->|In| n85
  n124 -->|Depends on| n43
  n124 -->|Depends on| n48
  n124 -->|Depends on| n100
  n125 -->|Verifies| n5
  n125 -->|Verifies| n7
  n125 -->|Verifies| n47
  n125 -->|Verifies| n80
  n125 -->|Verifies| n83
  n125 -->|In| n85
  n125 -->|Depends on| n5
  n125 -->|Depends on| n20
  n125 -->|Depends on| n32
  n125 -->|Depends on| n43
  n125 -->|Depends on| n86
  n125 -->|Depends on| n100
  n128 -->|Verifies| n12
  n128 -->|Verifies| n11
  n128 -->|Verifies| n8
  n128 -->|Verifies| n137
  n128 -->|Verifies| n63
  n128 -->|In| n85
  n128 -->|Depends on| n12
  n128 -->|Depends on| n11
  n128 -->|Depends on| n9
  n128 -->|Depends on| n8
  n128 -->|Depends on| n137
  n128 -->|Depends on| n0
  n128 -->|Depends on| n3
  n128 -->|Depends on| n43
  n128 -->|Depends on| n126
  n128 -->|Depends on| n94
  n129 -->|Verifies| n152
  n129 -->|In| n85
  n129 -->|Depends on| n152
  n129 -->|Depends on| n43
  n129 -->|Depends on| n42
  n129 -->|Depends on| n100
  n131 -->|Serves| n27
  n132 -->|Serves| n27
  n133 -->|In| n59
  n134 -->|Serves| n27
  n135 -->|Serves| n27
  n136 -->|Serves| n27
  n137 -->|Serves| n27
  n137 -->|Part of| n162
  n137 -->|Depends on| n1
  n137 -->|Depends on| n95
  n139 -->|Ships| n165
  n139 -->|Follows the policy| n144
  n140 -->|Serves| n27
  n141 -->|Produced by| n23
  n141 -->|Assembled for| n59
  n142 -->|Its obligations| n132
  n142 -->|Its obligations| n163
  n142 -->|Its obligations| n140
  n143 -->|Serves| n27
  n143 -->|Applied by| n150
  n144 -->|Its obligations| n154
  n145 -->|Checks| n141
  n145 -->|Signed by| n148
  n145 -->|Verifies| n53
  n146 -->|Checks| n153
  n146 -->|Signed by| n148
  n146 -->|Verifies| n62
  n146 -->|Verifies| n64
  n146 -->|Verifies| n56
  n146 -->|Verifies| n84
  n147 -->|Ships| n141
  n147 -->|Deployed by| n152
  n147 -->|Programs assembled for| n59
  n147 -->|Follows the policy| n142
  n149 -->|Serves| n27
  n149 -->|Depends on| n138
  n150 -->|In| n59
  n151 -->|Serves| n27
  n152 -->|Serves| n27
  n152 -->|Part of| n162
  n152 -->|Depends on| n43
  n152 -->|Depends on| n42
  n152 -->|Depends on| n96
  n153 -->|Produced by| n23
  n154 -->|Serves| n27
  n156 -->|Amends (not in force)| n155
  n157 -->|Chooses| n149
  n157 -->|In| n59
  n158 -->|Runs elsewhere| n139
  n158 -->|Its writer's settings| n155
  n159 -->|Serves| n27
  n159 -->|Part of| n162
  n159 -->|Depends on| n99
  n160 -->|Ships| n153
  n160 -->|Ships| n141
  n160 -->|Programs assembled for| n65
  n160 -->|Follows the policy| n161
  n161 -->|Its obligations| n132
  n161 -->|Its obligations| n136
  n161 -->|Its obligations| n134
  n161 -->|Its obligations| n135
  n161 -->|Its obligations| n163
  n161 -->|Its obligations| n151
  n161 -->|Its obligations| n140
  n161 -->|Its obligations| n131
  n162 -->|Deployed in| n59
  n163 -->|Serves| n27
  n164 -->|Ships| n158
  n168 -->|Amends| n28
  n170 -->|In| n59
  n171 -->|In| n169
  n172 -->|Serves| n27
  n172 -->|Applied by| n170
  n172 -->|Applied by| n171
  n4 -.->|Depends on| n117
  n4 -.->|Depends on| n118
  n10 -.->|Depends on| n115
  n33 -.->|Depends on| n28
  n42 -.->|Depends on| n43
  n42 -.->|Depends on| n34
  n43 -.->|Depends on| n41
  n43 -.->|Depends on| n34
  n43 -.->|Depends on| n44
  n36 -.-|Overlaps| n168
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n35,n36,n37,n93,n156,n168 stroke-dasharray:4 3
  style n35 opacity:0.5
  style n93 opacity:0.5
  style n156 opacity:0.5
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
