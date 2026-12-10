# Layers

*The graph in force on 30 October 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph access["Reservations · Access"]
    n0["The role that administers the service<br/><small>Vocabulary</small>"]:::neutral
    n1["Administrators<br/><small>Audience</small>"]:::neutral
    n2["Drivers<br/><small>Audience</small>"]:::neutral
    n3["People signed in<br/><small>Audience</small>"]:::neutral
    n4["Roles<br/><small>Vocabulary</small>"]:::neutral
    n5["Station managers<br/><small>Audience</small>"]:::neutral
    n6["Support agents<br/><small>Audience</small>"]:::neutral
  end
  subgraph api["Reservations · API"]
    n7["Cancel for a driver<br/><small>Entry point</small>"]:::held
    n8["Cancel a reservation<br/><small>Entry point</small>"]:::held
    n9["Change one's password<br/><small>Entry point</small>"]:::held
    n10["End of free cancellation<br/><small>Function</small>"]:::held
    n11["Grant a role<br/><small>Entry point</small>"]:::held
    n12["Lead time of a cancellation<br/><small>Function</small>"]:::held
    n13["Read any reservation<br/><small>Entry point</small>"]:::held
    n14["Read a reservation<br/><small>Entry point</small>"]:::held
    n15["Read a reservation at one's station<br/><small>Entry point</small>"]:::held
    n16["Sign in<br/><small>Entry point</small>"]:::held
    n17["Sign up<br/><small>Entry point</small>"]:::held
  end
  subgraph architecture["Reservations · Architecture"]
    n18["Key of a cancellation's refund<br/><small>Decision</small>"]:::neutral
    n19["Cancellation records<br/><small>Port</small>"]:::neutral
    n20["Clock<br/><small>Port</small>"]:::neutral
    n21["Effects follow the request<br/><small>Architecture decision</small>"]:::held
    n22["HTTP exposure<br/><small>Port</small>"]:::neutral
    n23["HTTP port of the API<br/><small>Decision</small>"]:::neutral
    n24["Payment provider<br/><small>Port</small>"]:::neutral
    n25["Payment log<br/><small>Port</small>"]:::neutral
    n26["A read writes nothing<br/><small>Architecture rule</small>"]:::held
    n27["Reservation reading<br/><small>Port</small>"]:::neutral
    n28["Reservations API<br/><small>Component</small>"]:::neutral
    n29["Every call to a third party is verified<br/><small>Architecture rule</small>"]:::held
    n30["Utilities do not touch the world<br/><small>Architecture rule</small>"]:::held
  end
  subgraph cancellation["Reservations · Cancellation"]
    n31["How an amount is written<br/><small>Message catalog</small>"]:::neutral
    n32["Cancel without stress<br/><small>Goal</small>"]:::neutral
    n33["Free cancellation period<br/><small>Decision</small>"]:::neutral
    n34["Idempotent payment provider<br/><small>Assumption</small>"]:::unknown
    n35["Immediate refund<br/><small>Service level objective</small>"]:::unknown
    n36["Late cancellation fee<br/><small>Decision</small>"]:::neutral
    n37["Refund on cancellation<br/><small>Requirement</small>"]:::held
    n38["Refund criteria<br/><small>Acceptance criteria</small>"]:::held
    n39["Swiss francs<br/><small>Quantity</small>"]:::neutral
  end
  subgraph committee["Product committee · 15 October 2026"]
    n40["Launch of the ultra chargers<br/><small>Amendment</small>"]:::neutral
    n41["Period for ultra chargers<br/><small>Amendment</small>"]:::neutral
    n42["Approval of the ultra period<br/><small>Approval</small>"]:::neutral
  end
  subgraph consumer["Reservations · Consumer law"]
    n43["A day ahead, a full refund<br/><small>Requirement</small>"]:::held
    n44["Criteria of a full refund a day ahead<br/><small>Acceptance criteria</small>"]:::held
    n45["Notice for a full refund<br/><small>Decision</small>"]:::neutral
  end
  subgraph data["Reservations · Data"]
    n46["A support agent's limit<br/><small>Entity</small>"]:::held
    n47["Chargers<br/><small>Vocabulary</small>"]:::neutral
    n48["The refund of a cancelled reservation<br/><small>Entity</small>"]:::held
    n49["A reservation<br/><small>Entity</small>"]:::held
    n50["Statuses of a reservation<br/><small>Vocabulary</small>"]:::neutral
  end
  subgraph infra["Reservations · Infrastructure"]
    n51["Who calls carries their limit<br/><small>Technical choice</small>"]:::held
    n52["Backup retention<br/><small>Decision</small>"]:::neutral
    n53["The caller of each request, kept by Node<br/><small>Technical choice</small>"]:::unknown
    n54["Cancellations as records<br/><small>Function</small>"]:::held
    n55["Status of a cancelled reservation<br/><small>Decision</small>"]:::neutral
    n56["Production database address<br/><small>Decision</small>"]:::neutral
    n57["Production database name<br/><small>Decision</small>"]:::neutral
    n58["Production database size<br/><small>Decision</small>"]:::neutral
    n59["Nothing to start with in production<br/><small>Technical choice</small>"]:::unknown
    n60["Local SQLite database<br/><small>Implementation</small>"]:::unknown
    n61["The first reservations outside production<br/><small>Technical choice</small>"]:::held
    n62["Passwords hashed and tokens drawn by Node<br/><small>Technical choice</small>"]:::held
    n63["Real payment provider<br/><small>Implementation</small>"]:::unknown
    n64["Node's HTTP server<br/><small>Technical choice</small>"]:::unknown
    n65["What the service keeps, as tables<br/><small>Technical choice</small>"]:::held
    n66["Local<br/><small>Environment</small>"]:::neutral
    n67["A SQLite file on the developer's machine<br/><small>Technical choice</small>"]:::unknown
    n68["Local database file<br/><small>Decision</small>"]:::neutral
    n69["Node HTTP server<br/><small>Implementation</small>"]:::unknown
    n70["The service's sessions<br/><small>Function</small>"]:::held
    n71["Production Postgres database<br/><small>Implementation</small>"]:::unknown
    n72["Production<br/><small>Environment</small>"]:::neutral
    n73["Postgres in production<br/><small>Technical choice</small>"]:::unknown
    n74["The provider's API in production<br/><small>Technical choice</small>"]:::unknown
    n75["Payment provider address<br/><small>Decision</small>"]:::neutral
    n76["The system clock elsewhere<br/><small>Technical choice</small>"]:::unknown
    n77["Reservations and cancellations as repositories over the records<br/><small>Technical choice</small>"]:::held
    n78["Reservations as records<br/><small>Function</small>"]:::held
    n79["End of a response<br/><small>Decision</small>"]:::neutral
    n80["The rules combine as deny-overrides, on relations kept here<br/><small>Technical choice</small>"]:::held
    n81["The caller kept in memory in the scenarios<br/><small>Technical choice</small>"]:::held
    n82["A stopped clock in the scenarios<br/><small>Technical choice</small>"]:::held
    n83["A SQLite database in memory for the scenarios<br/><small>Technical choice</small>"]:::held
    n84["How long a session lasts<br/><small>Decision</small>"]:::neutral
    n85["Sessions end by the machine's clock in production<br/><small>Technical choice</small>"]:::unknown
    n86["Drivers sign in with an account the service keeps<br/><small>Technical choice</small>"]:::held
    n87["Simulated payment provider<br/><small>Function</small>"]:::held
    n88["A simulated payment provider outside production<br/><small>Technical choice</small>"]:::held
    n89["References of the simulated provider<br/><small>Decision</small>"]:::neutral
    n90["Stopped clock<br/><small>Function</small>"]:::held
    n91["System clock<br/><small>Implementation</small>"]:::unknown
    n92["Test<br/><small>Environment</small>"]:::neutral
    n93["Test instant<br/><small>Decision</small>"]:::neutral
  end
  subgraph judgment["Reservations · Judgment"]
    n94["The problems the service will not leave<br/><small>Decision</small>"]:::neutral
    n95["How the service is judged<br/><small>Technical choice</small>"]:::held
    n96["What the scenario of the judgment checks<br/><small>Message catalog</small>"]:::neutral
    n97["Judged our way<br/><small>Function</small>"]:::held
    n98["The service's problems judged<br/><small>Scenario</small>"]:::held
  end
  subgraph legal["Legal"]
    n99["Legal cap on cancellation fees<br/><small>Decision</small>"]:::neutral
    n100["The cap, decided<br/><small>Amendment</small>"]:::neutral
  end
  subgraph messages["Reservations · Messages"]
    n101["Checks of who calls<br/><small>Message catalog</small>"]:::neutral
    n102["Messages of access<br/><small>Message catalog</small>"]:::neutral
    n103["Checks of the administration<br/><small>Message catalog</small>"]:::neutral
    n104["Messages of the administration<br/><small>Message catalog</small>"]:::neutral
    n105["Messages of the API<br/><small>Message catalog</small>"]:::neutral
    n106["Language<br/><small>Decision</small>"]:::neutral
    n107["Checks of the rules<br/><small>Message catalog</small>"]:::neutral
    n108["Messages of the rules<br/><small>Message catalog</small>"]:::neutral
    n109["Checks of the scenarios<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph people["Reservations · People"]
    n110["Karim<br/><small>Actor</small>"]:::neutral
    n111["Léa<br/><small>Actor</small>"]:::neutral
    n112["The service's team<br/><small>Actor</small>"]:::neutral
  end
  subgraph principles["Reservations · Principles"]
    n113["The service is administered through its API<br/><small>Architecture decision</small>"]:::unknown
    n114["The service judges itself harder than the language<br/><small>Architecture decision</small>"]:::held
    n115["What the service keeps is kept in SQL<br/><small>Architecture decision</small>"]:::unknown
    n116["Who calls is known before the body<br/><small>Architecture decision</small>"]:::unknown
    n117["A cancellation refunds once<br/><small>Architecture decision</small>"]:::held
    n118["Refunds go through the provider, simulated outside production<br/><small>Architecture decision</small>"]:::unknown
    n119["What a caller may do to a reservation is ruled before the body<br/><small>Architecture decision</small>"]:::held
    n120["The service's SDLC runs with std's tooling and commands<br/><small>Architecture decision</small>"]:::unknown
    n121["Secrets stay out of the graph<br/><small>Architecture decision</small>"]:::unknown
    n122["A table starts with reservations only outside production<br/><small>Architecture decision</small>"]:::unknown
    n123["The API is served by Node<br/><small>Architecture decision</small>"]:::unknown
    n124["The time is a port<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph rules["Reservations · Rules"]
    n125["Above their limit<br/><small>Function</small>"]:::held
    n126["The words of who calls<br/><small>Decision</small>"]:::neutral
    n127["An agent's limit, carried<br/><small>Function</small>"]:::held
    n128["A manager of its station<br/><small>Function</small>"]:::held
    n129["The words of the relations<br/><small>Decision</small>"]:::neutral
    n130["Not started yet<br/><small>Function</small>"]:::held
    n131["On an ultra charger<br/><small>Function</small>"]:::held
    n132["The service's relations follow its model<br/><small>Function</small>"]:::held
    n133["The service's model of relations<br/><small>Decision</small>"]:::neutral
  end
  subgraph scenarios["Reservations · Scenarios"]
    n134["Administered through the API<br/><small>Scenario</small>"]:::held
    n135["Every reservation is refunded according to the rule<br/><small>Scenario</small>"]:::held
    n136["What guards a reservation<br/><small>Scenario</small>"]:::held
    n137["Read a reservation<br/><small>Scenario</small>"]:::held
    n138["A read never writes<br/><small>Scenario</small>"]:::held
    n139["Cancelling twice refunds only once<br/><small>Scenario</small>"]:::held
    n140["The scenarios' accounts<br/><small>Decision</small>"]:::neutral
    n141["An agent's limit, in the scenarios<br/><small>Decision</small>"]:::neutral
    n142["The scenarios' relations<br/><small>Decision</small>"]:::neutral
    n143["The root account of the scenarios<br/><small>Decision</small>"]:::neutral
    n144["Who signs in, and what they may read<br/><small>Scenario</small>"]:::held
    n145["The storage is prepared<br/><small>Scenario</small>"]:::held
    n146["Unknown reservation<br/><small>Decision</small>"]:::neutral
  end
  subgraph sdlc["Reservations · SDLC"]
    n147["Who calls, identified<br/><small>Obligation</small>"]:::neutral
    n148["The code is verified<br/><small>Obligation</small>"]:::neutral
    n149["Commands on this machine<br/><small>Technical choice</small>"]:::unknown
    n150["The decisions hold<br/><small>Obligation</small>"]:::neutral
    n151["Every check is signed<br/><small>Obligation</small>"]:::neutral
    n152["The service's first administrator<br/><small>Decision</small>"]:::neutral
    n153["The requirements of the goal hold<br/><small>Obligation</small>"]:::neutral
    n154["Grant a role<br/><small>Entry point</small>"]:::held
    n155["How we merge<br/><small>Decision</small>"]:::neutral
    n156["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n157["What the service keeps, migrated<br/><small>Obligation</small>"]:::neutral
    n158["The program for a laptop<br/><small>Artefact</small>"]:::unknown
    n159["The way of this machine<br/><small>Policy</small>"]:::neutral
    n160["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n161["How a change merges<br/><small>Policy</small>"]:::neutral
    n162["On a laptop<br/><small>Check</small>"]:::unknown
    n163["On staging<br/><small>Check</small>"]:::unknown
    n164["On this machine<br/><small>Shipment</small>"]:::unknown
    n165["The operators<br/><small>Role</small>"]:::neutral
    n166["Our pull requests<br/><small>Function</small>"]:::unknown
    n167["The service's root account<br/><small>Function</small>"]:::held
    n168["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n169["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n170["Prepare the root account<br/><small>Entry point</small>"]:::held
    n171["Prepare the storage<br/><small>Entry point</small>"]:::held
    n172["The program for production<br/><small>Artefact</small>"]:::unknown
    n173["What people decided, published<br/><small>Obligation</small>"]:::neutral
    n174["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n175["D2, decided on 4 December: the runner records what it checks as itself, for the person who opened the pull request, never in their name<br/><small>Amendment</small>"]:::neutral
    n176["Pull requests opened by the library<br/><small>Technical choice</small>"]:::unknown
    n177["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n178["Relate<br/><small>Entry point</small>"]:::held
    n179["A release<br/><small>Shipment</small>"]:::unknown
    n180["The way of a release<br/><small>Policy</small>"]:::neutral
    n181["The service's SDLC<br/><small>Component</small>"]:::neutral
    n182["The root account, in the scenarios<br/><small>Technical choice</small>"]:::held
    n183["The root account, where the service is deployed<br/><small>Technical choice</small>"]:::held
    n184["The rules hold<br/><small>Obligation</small>"]:::neutral
    n185["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n186["Secrets where the service is deployed<br/><small>Technical choice</small>"]:::unknown
    n187["Set an agent's limit<br/><small>Entry point</small>"]:::held
    n188["The service<br/><small>Artefact</small>"]:::unknown
  end
  subgraph standards["Reservations · Standards"]
    n189["API of the payment provider<br/><small>Standard</small>"]:::neutral
    n190["Paths of entry points<br/><small>Standard</small>"]:::neutral
  end
  subgraph support["Support requests"]
    n191["Ultra period requested by support<br/><small>Amendment</small>"]:::neutral
  end
  subgraph taken["Reservations · What it takes"]
    n192["Browser<br/><small>Environment</small>"]:::neutral
    n193["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::unknown
    n194["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n195["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  n0 -->|Serves| n32
  n1 -->|Serves| n32
  n2 -->|Serves| n32
  n3 -->|Serves| n32
  n4 -->|Serves| n32
  n5 -->|Serves| n32
  n6 -->|Serves| n32
  n7 -->|Serves| n37
  n7 -->|Part of| n28
  n7 -->|For| n6
  n7 -->|Depends on| n27
  n7 -->|Depends on| n19
  n7 -->|Depends on| n24
  n7 -->|Depends on| n12
  n7 -->|Depends on| n37
  n7 -->|Depends on| n18
  n7 -->|Depends on| n20
  n7 -->|Depends on| n105
  n8 -->|Serves| n37
  n8 -->|Part of| n28
  n8 -->|For| n2
  n8 -->|Depends on| n27
  n8 -->|Depends on| n19
  n8 -->|Depends on| n24
  n8 -->|Depends on| n12
  n8 -->|Depends on| n37
  n8 -->|Depends on| n18
  n8 -->|Depends on| n20
  n8 -->|Depends on| n105
  n9 -->|Serves| n32
  n9 -->|Part of| n28
  n9 -->|For| n3
  n9 -->|Depends on| n104
  n10 -->|Serves| n37
  n10 -->|Depends on| n33
  n11 -->|Serves| n32
  n11 -->|Part of| n28
  n11 -->|For| n1
  n11 -->|Depends on| n4
  n11 -->|Depends on| n102
  n12 -->|Depends on| n20
  n13 -->|Serves| n32
  n13 -->|Part of| n28
  n13 -->|For| n6
  n13 -->|Depends on| n27
  n13 -->|Depends on| n10
  n13 -->|Depends on| n105
  n14 -->|Serves| n32
  n14 -->|Part of| n28
  n14 -->|For| n2
  n14 -->|Depends on| n27
  n14 -->|Depends on| n10
  n14 -->|Depends on| n105
  n15 -->|Serves| n32
  n15 -->|Part of| n28
  n15 -->|For| n5
  n15 -->|Depends on| n27
  n15 -->|Depends on| n10
  n15 -->|Depends on| n105
  n16 -->|Serves| n32
  n16 -->|Part of| n28
  n16 -->|Depends on| n102
  n17 -->|Serves| n32
  n17 -->|Part of| n28
  n17 -->|Depends on| n102
  n21 -->|Serves| n32
  n21 -->|Applied by| n26
  n21 -->|Applied by| n30
  n21 -->|Applied by| n29
  n28 -->|Depends on| n22
  n31 -->|Written in| n106
  n35 -->|Constrains| n37
  n36 -->|Capped by| n99
  n37 -->|Refines| n32
  n37 -->|Assumes| n34
  n37 -->|Depends on| n33
  n37 -->|Depends on| n36
  n38 -->|Accepts| n37
  n39 -->|Written with| n31
  n40 -->|Amends (not in force)| n37
  n41 -->|Amends| n33
  n42 -->|Approves| n41
  n43 -->|Refines| n32
  n43 -->|Constrains| n37
  n43 -->|Depends on| n45
  n44 -->|Accepts| n43
  n46 -->|Serves| n32
  n47 -->|Serves| n32
  n48 -->|Serves| n32
  n49 -->|Serves| n32
  n50 -->|Serves| n32
  n51 -->|Chooses| n127
  n51 -->|In| n92
  n51 -->|In| n66
  n51 -->|In| n72
  n53 -->|In| n66
  n53 -->|In| n72
  n54 -->|Implements| n19
  n54 -->|Depends on| n49
  n54 -->|Depends on| n48
  n54 -->|Depends on| n55
  n59 -->|In| n72
  n60 -->|Depends on| n68
  n61 -->|In| n92
  n61 -->|In| n66
  n62 -->|In| n92
  n62 -->|In| n66
  n62 -->|In| n72
  n63 -->|Implements| n24
  n63 -->|Depends on| n75
  n63 -->|Depends on| n189
  n63 -->|Depends on| n105
  n64 -->|Chooses| n69
  n64 -->|In| n92
  n64 -->|In| n66
  n64 -->|In| n72
  n65 -->|In| n92
  n65 -->|In| n66
  n65 -->|In| n72
  n67 -->|Chooses| n60
  n67 -->|In| n66
  n69 -->|Implements| n22
  n69 -->|Depends on| n23
  n69 -->|Depends on| n190
  n69 -->|Depends on| n79
  n69 -->|Depends on| n105
  n70 -->|Depends on| n84
  n71 -->|Depends on| n105
  n71 -->|Depends on| n57
  n71 -->|Depends on| n58
  n71 -->|Depends on| n52
  n71 -->|Depends on| n56
  n73 -->|Chooses| n71
  n73 -->|In| n72
  n74 -->|Chooses| n63
  n74 -->|In| n72
  n76 -->|Chooses| n91
  n76 -->|In| n66
  n76 -->|In| n72
  n77 -->|Chooses| n78
  n77 -->|Chooses| n54
  n77 -->|In| n92
  n77 -->|In| n66
  n77 -->|In| n72
  n78 -->|Implements| n27
  n78 -->|Depends on| n49
  n80 -->|Chooses| n132
  n80 -->|In| n92
  n80 -->|In| n66
  n80 -->|In| n72
  n81 -->|In| n92
  n82 -->|Chooses| n90
  n82 -->|In| n92
  n83 -->|In| n92
  n85 -->|In| n72
  n86 -->|Chooses| n70
  n86 -->|In| n92
  n86 -->|In| n66
  n86 -->|In| n72
  n87 -->|Implements| n24
  n87 -->|Implements| n25
  n87 -->|Depends on| n89
  n88 -->|Chooses| n87
  n88 -->|In| n92
  n88 -->|In| n66
  n90 -->|Implements| n20
  n90 -->|Depends on| n93
  n91 -->|Implements| n20
  n95 -->|Chooses| n97
  n95 -->|In| n92
  n96 -->|Written in| n106
  n97 -->|Serves| n32
  n97 -->|Depends on| n94
  n98 -->|Verifies| n97
  n98 -->|In| n92
  n98 -->|Depends on| n96
  n100 -->|Amends (not in force)| n99
  n101 -->|Written in| n106
  n102 -->|Written in| n106
  n103 -->|Written in| n106
  n104 -->|Written in| n106
  n105 -->|Written in| n106
  n107 -->|Written in| n106
  n108 -->|Written in| n106
  n109 -->|Written in| n106
  n110 -->|Serves| n32
  n111 -->|Serves| n32
  n112 -->|Members| n110
  n112 -->|Members| n111
  n112 -->|Serves| n32
  n113 -->|Serves| n32
  n113 -->|Applied by| n183
  n113 -->|Applied by| n186
  n113 -->|Applied by| n182
  n113 -->|Applied by| n51
  n114 -->|Serves| n32
  n114 -->|Applied by| n95
  n115 -->|Serves| n32
  n115 -->|Applied by| n65
  n115 -->|Applied by| n77
  n115 -->|Applied by| n83
  n115 -->|Applied by| n67
  n115 -->|Applied by| n73
  n116 -->|Serves| n32
  n116 -->|Applied by| n86
  n116 -->|Applied by| n62
  n116 -->|Applied by| n53
  n116 -->|Applied by| n81
  n116 -->|Applied by| n85
  n117 -->|Serves| n32
  n117 -->|Applied by| n8
  n117 -->|Applied by| n18
  n117 -->|Applied by| n139
  n118 -->|Serves| n32
  n118 -->|Applied by| n74
  n118 -->|Applied by| n88
  n119 -->|Serves| n32
  n119 -->|Applied by| n80
  n120 -->|Serves| n32
  n120 -->|Applied by| n149
  n120 -->|Applied by| n176
  n121 -->|Serves| n32
  n121 -->|Applied by| n63
  n122 -->|Serves| n32
  n122 -->|Applied by| n61
  n122 -->|Applied by| n59
  n123 -->|Serves| n32
  n123 -->|Applied by| n64
  n124 -->|Serves| n32
  n124 -->|Applied by| n82
  n124 -->|Applied by| n76
  n125 -->|Serves| n32
  n125 -->|Depends on| n27
  n125 -->|Depends on| n126
  n127 -->|Serves| n32
  n127 -->|Depends on| n46
  n127 -->|Depends on| n126
  n128 -->|Serves| n32
  n128 -->|Depends on| n129
  n130 -->|Serves| n32
  n130 -->|Depends on| n27
  n130 -->|Depends on| n20
  n131 -->|Serves| n32
  n131 -->|Depends on| n27
  n132 -->|Depends on| n133
  n134 -->|Verifies| n170
  n134 -->|Verifies| n167
  n134 -->|Verifies| n11
  n134 -->|Verifies| n9
  n134 -->|In| n92
  n134 -->|Depends on| n170
  n134 -->|Depends on| n152
  n134 -->|Depends on| n143
  n134 -->|Depends on| n140
  n134 -->|Depends on| n17
  n134 -->|Depends on| n16
  n134 -->|Depends on| n11
  n134 -->|Depends on| n9
  n134 -->|Depends on| n1
  n134 -->|Depends on| n3
  n134 -->|Depends on| n103
  n135 -->|Verifies| n8
  n135 -->|Verifies| n37
  n135 -->|In| n92
  n135 -->|Depends on| n8
  n135 -->|Depends on| n37
  n135 -->|Depends on| n49
  n135 -->|Depends on| n93
  n135 -->|Depends on| n109
  n136 -->|Verifies| n15
  n136 -->|Verifies| n7
  n136 -->|Verifies| n128
  n136 -->|Verifies| n130
  n136 -->|Verifies| n131
  n136 -->|Verifies| n125
  n136 -->|Verifies| n127
  n136 -->|Verifies| n178
  n136 -->|Verifies| n187
  n136 -->|Verifies| n132
  n136 -->|In| n92
  n136 -->|Depends on| n17
  n136 -->|Depends on| n16
  n136 -->|Depends on| n154
  n136 -->|Depends on| n178
  n136 -->|Depends on| n5
  n136 -->|Depends on| n6
  n136 -->|Depends on| n15
  n136 -->|Depends on| n7
  n136 -->|Depends on| n128
  n136 -->|Depends on| n130
  n136 -->|Depends on| n131
  n136 -->|Depends on| n125
  n136 -->|Depends on| n187
  n136 -->|Depends on| n141
  n136 -->|Depends on| n103
  n136 -->|Depends on| n49
  n136 -->|Depends on| n140
  n136 -->|Depends on| n142
  n136 -->|Depends on| n107
  n137 -->|Verifies| n14
  n137 -->|Verifies| n10
  n137 -->|Verifies| n78
  n137 -->|In| n92
  n137 -->|Depends on| n14
  n137 -->|Depends on| n49
  n137 -->|Depends on| n33
  n137 -->|Depends on| n146
  n137 -->|Depends on| n109
  n138 -->|In| n92
  n138 -->|Depends on| n49
  n138 -->|Depends on| n55
  n138 -->|Depends on| n109
  n139 -->|Verifies| n8
  n139 -->|Verifies| n12
  n139 -->|Verifies| n54
  n139 -->|Verifies| n87
  n139 -->|Verifies| n90
  n139 -->|In| n92
  n139 -->|Depends on| n8
  n139 -->|Depends on| n25
  n139 -->|Depends on| n37
  n139 -->|Depends on| n49
  n139 -->|Depends on| n93
  n139 -->|Depends on| n109
  n144 -->|Verifies| n17
  n144 -->|Verifies| n16
  n144 -->|Verifies| n13
  n144 -->|Verifies| n154
  n144 -->|Verifies| n70
  n144 -->|In| n92
  n144 -->|Depends on| n17
  n144 -->|Depends on| n16
  n144 -->|Depends on| n14
  n144 -->|Depends on| n13
  n144 -->|Depends on| n154
  n144 -->|Depends on| n2
  n144 -->|Depends on| n6
  n144 -->|Depends on| n49
  n144 -->|Depends on| n140
  n144 -->|Depends on| n101
  n145 -->|Verifies| n171
  n145 -->|In| n92
  n145 -->|Depends on| n171
  n145 -->|Depends on| n49
  n145 -->|Depends on| n48
  n145 -->|Depends on| n109
  n147 -->|Serves| n32
  n148 -->|Serves| n32
  n149 -->|In| n66
  n150 -->|Serves| n32
  n151 -->|Serves| n32
  n153 -->|Serves| n32
  n154 -->|Serves| n32
  n154 -->|Part of| n181
  n154 -->|Depends on| n4
  n154 -->|Depends on| n102
  n156 -->|Ships| n188
  n156 -->|Follows the policy| n161
  n157 -->|Serves| n32
  n158 -->|Produced by| n28
  n158 -->|Assembled for| n66
  n159 -->|Its obligations| n148
  n159 -->|Its obligations| n184
  n159 -->|Its obligations| n157
  n160 -->|Serves| n32
  n160 -->|Applied by| n168
  n161 -->|Its obligations| n173
  n162 -->|Checks| n158
  n162 -->|Signed by| n165
  n162 -->|Verifies| n60
  n163 -->|Checks| n172
  n163 -->|Signed by| n165
  n163 -->|Verifies| n69
  n163 -->|Verifies| n71
  n163 -->|Verifies| n63
  n163 -->|Verifies| n91
  n164 -->|Ships| n158
  n164 -->|Deployed by| n171
  n164 -->|Deployed by| n170
  n164 -->|Programs assembled for| n66
  n164 -->|Follows the policy| n159
  n166 -->|Serves| n32
  n166 -->|Depends on| n155
  n167 -->|Serves| n32
  n167 -->|Depends on| n152
  n168 -->|In| n66
  n169 -->|Serves| n32
  n170 -->|Serves| n32
  n170 -->|Part of| n181
  n170 -->|Depends on| n152
  n170 -->|Depends on| n104
  n171 -->|Serves| n32
  n171 -->|Part of| n181
  n171 -->|Depends on| n49
  n171 -->|Depends on| n48
  n171 -->|Depends on| n46
  n171 -->|Depends on| n105
  n172 -->|Produced by| n28
  n173 -->|Serves| n32
  n175 -->|Amends (not in force)| n174
  n176 -->|Chooses| n166
  n176 -->|In| n66
  n177 -->|Runs elsewhere| n156
  n177 -->|Its writer's settings| n174
  n178 -->|Serves| n32
  n178 -->|Part of| n181
  n178 -->|Depends on| n108
  n179 -->|Ships| n172
  n179 -->|Ships| n158
  n179 -->|Programs assembled for| n72
  n179 -->|Follows the policy| n180
  n180 -->|Its obligations| n148
  n180 -->|Its obligations| n153
  n180 -->|Its obligations| n150
  n180 -->|Its obligations| n151
  n180 -->|Its obligations| n184
  n180 -->|Its obligations| n169
  n180 -->|Its obligations| n157
  n180 -->|Its obligations| n147
  n181 -->|Deployed in| n66
  n182 -->|Chooses| n167
  n182 -->|In| n92
  n183 -->|Chooses| n167
  n183 -->|In| n66
  n183 -->|In| n72
  n184 -->|Serves| n32
  n185 -->|Ships| n177
  n186 -->|In| n66
  n186 -->|In| n72
  n187 -->|Serves| n32
  n187 -->|Part of| n181
  n187 -->|Depends on| n46
  n187 -->|Depends on| n104
  n191 -->|Amends| n33
  n193 -->|In| n66
  n194 -->|In| n192
  n195 -->|Serves| n32
  n195 -->|Applied by| n193
  n195 -->|Applied by| n194
  n7 -.->|Depends on| n130
  n7 -.->|Depends on| n131
  n7 -.->|Depends on| n125
  n15 -.->|Depends on| n128
  n38 -.->|Depends on| n33
  n46 -.->|Depends on| n39
  n48 -.->|Depends on| n49
  n48 -.->|Depends on| n39
  n49 -.->|Depends on| n47
  n49 -.->|Depends on| n39
  n49 -.->|Depends on| n50
  n41 -.-|Overlaps| n191
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n40,n41,n42,n100,n175,n191 stroke-dasharray:4 3
  style n40 opacity:0.5
  style n100 opacity:0.5
  style n175 opacity:0.5
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
